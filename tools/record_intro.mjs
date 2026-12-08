// 처음 화면(로딩바 → 문 → 서재)을 휴대폰 화면 크기 mp4 로 찍는다. 아티팩트를 못 보는 휴대폰에 영상으로 보내려고.
//   node tools/record_intro.mjs [--url http://localhost:8766/] [--out mobile/intro-preview.mp4] [--sec 20] [--w 390 --h 844 --dpr 2]
// 크롬(헤드리스)을 띄워 페이지의 시계(requestAnimationFrame·setTimeout·performance.now·Date.now)를 가짜 시계로 바꿔 두고,
// 1/30초씩 넘기며 한 장씩 찍는다(느린 컴퓨터여도 영상은 고르게 30fps). 찍은 그림은 같은 크롬의 WebCodecs(H.264)로 묶고,
// mp4 상자는 여기서 직접 짠다(ffmpeg 없이).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const URL0 = arg('url', 'http://localhost:8766/');
const OUT = path.resolve(arg('out', 'mobile/intro-preview.mp4'));
const SEC = +arg('sec', 20), W = +arg('w', 390), H = +arg('h', 844), DPR = +arg('dpr', 2), FPS = 30;
const CHROME = arg('chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe');
const PORT = 9300 + Math.floor(Math.random() * 400);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'rec-intro-'));

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check',
  '--hide-scrollbars', '--mute-audio', '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bye = (code) => { try { chrome.kill(); } catch (e) { /* 이미 꺼짐 */ } setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { /* 남겨 둔다 */ } process.exit(code); }, 800); };

// ---------- CDP ----------
let ws, seq = 0;
const pending = new Map(), waiters = [];
function send(method, params = {}) {
  const id = ++seq;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((res, rej) => pending.set(id, { res, rej, method }));
}
const once = (method) => new Promise((res) => waiters.push({ method, res }));
async function evaluate(expr, awaitPromise = true) {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 60)}… → ${JSON.stringify(r.exceptionDetails).slice(0, 400)}`);
  return r.result.value;
}

// 페이지 시계를 가짜로: __vt.step(ms) 가 시간을 넘기고 타이머·rAF 를 돌린다
const VT = `(() => {
  let now = 0, rid = 0, tid = 0;
  const raf = new Map(), timers = new Map(), D0 = Date.now(), realST = window.setTimeout.bind(window);
  const realRaf = window.requestAnimationFrame.bind(window), keep = () => realRaf(keep); realRaf(keep);   // 진짜 화면 갱신은 계속 돌린다(안 돌면 찍기가 한 장에 1초씩 걸린다)
  performance.now = () => now;
  Date.now = () => D0 + now;
  window.requestAnimationFrame = (cb) => { raf.set(++rid, cb); return rid; };
  window.cancelAnimationFrame = (id) => { raf.delete(id); };
  window.setTimeout = (fn, ms, ...a) => { timers.set(++tid, { due: now + Math.max(0, +ms || 0), fn, a }); return tid; };
  window.clearTimeout = (id) => { timers.delete(id); };
  window.setInterval = (fn, ms, ...a) => { const e = Math.max(1, +ms || 0); timers.set(++tid, { due: now + e, fn, a, e }); return tid; };
  window.clearInterval = window.clearTimeout;
  const run = (fn, a) => { try { typeof fn === 'function' ? fn(...a) : (0, eval)(fn); } catch (e) { console.error(e); } };
  window.__vt = {
    real: { setTimeout: realST, raf: realRaf },
    step(ms) {
      const end = now + ms;
      for (let guard = 0; guard < 500; guard++) {
        let id = 0, best = null;
        for (const [k, t] of timers) if (t.due <= end && (!best || t.due < best.due)) { best = t; id = k; }
        if (!best) break;
        now = Math.max(now, best.due);
        if (best.e) best.due += best.e; else timers.delete(id);
        run(best.fn, best.a);
      }
      now = end;
      const q = [...raf.values()]; raf.clear();
      q.forEach((cb) => run(cb, [now]));
      return now;
    },
  };
})();`;

// ---------- mp4 상자 ----------
const u32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n >>> 0); return b; };
const u16 = (n) => { const b = Buffer.alloc(2); b.writeUInt16BE(n & 0xffff); return b; };
const box = (type, ...p) => { const body = Buffer.concat(p); return Buffer.concat([u32(8 + body.length), Buffer.from(type, 'latin1'), body]); };
const full = (type, v, f, ...p) => box(type, u32((v << 24) | f), ...p);
const MATRIX = Buffer.concat([0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000].map(u32));
function mp4(avcC, samples, w, h) {
  const n = samples.length, dur = Math.round((n * 1000) / FPS);
  const sizes = samples.map((s) => s.data.length), keys = samples.map((s, i) => (s.key ? i + 1 : 0)).filter(Boolean);
  const moov = (off) => box('moov',
    full('mvhd', 0, 0, u32(0), u32(0), u32(1000), u32(dur), u32(0x10000), u16(0x100), Buffer.alloc(10), MATRIX, Buffer.alloc(24), u32(2)),
    box('trak',
      full('tkhd', 0, 3, u32(0), u32(0), u32(1), u32(0), u32(dur), Buffer.alloc(8), u16(0), u16(0), u16(0), u16(0), MATRIX, u32(w << 16), u32(h << 16)),
      box('mdia',
        full('mdhd', 0, 0, u32(0), u32(0), u32(FPS * 1000), u32(n * 1000), u16(0x55c4), u16(0)),
        full('hdlr', 0, 0, u32(0), Buffer.from('vide'), Buffer.alloc(12), Buffer.from('VideoHandler\0')),
        box('minf',
          full('vmhd', 0, 1, Buffer.alloc(8)),
          box('dinf', full('dref', 0, 0, u32(1), full('url ', 0, 1))),
          box('stbl',
            full('stsd', 0, 0, u32(1), box('avc1', Buffer.alloc(6), u16(1), Buffer.alloc(16), u16(w), u16(h), u32(0x480000), u32(0x480000), u32(0), u16(1),
              Buffer.alloc(32), u16(0x18), u16(0xffff), box('avcC', avcC))),
            full('stts', 0, 0, u32(1), u32(n), u32(1000)),
            full('stss', 0, 0, u32(keys.length), ...keys.map(u32)),
            full('stsc', 0, 0, u32(1), u32(1), u32(n), u32(1)),
            full('stsz', 0, 0, u32(0), u32(n), ...sizes.map(u32)),
            full('stco', 0, 0, u32(1), u32(off)))))));
  const ftyp = box('ftyp', Buffer.from('isom'), u32(512), Buffer.from('isomiso2avc1mp41'));
  const off = ftyp.length + moov(0).length + 8;
  return Buffer.concat([ftyp, moov(off), box('mdat', ...samples.map((s) => s.data))]);
}

(async () => {
  // 크롬이 뜰 때까지
  let page = null;
  for (let i = 0; i < 60 && !page; i++) {
    await sleep(250);
    try { page = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((t) => t.type === 'page'); } catch (e) { /* 아직 */ }
  }
  if (!page) { console.error('크롬 디버그 포트에 붙지 못했습니다'); return bye(1); }
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(`${p.method}: ${m.error.message}`)) : p.res(m.result); }
    else if (m.method) { for (let i = waiters.length - 1; i >= 0; i--) if (waiters[i].method === m.method) { waiters[i].res(m.params); waiters.splice(i, 1); } }
    if (m.method === 'Runtime.exceptionThrown') console.error('페이지 오류:', m.params.exceptionDetails.text, m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description);
  };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: DPR, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: VT });
  const loaded = once('Page.loadEventFired');
  await send('Page.navigate', { url: URL0 });
  await loaded;
  console.log('WebGL:', await evaluate(`(() => { const c = document.createElement('canvas').getContext('webgl'); const d = c && c.getExtension('WEBGL_debug_renderer_info'); return d ? c.getParameter(d.UNMASKED_RENDERER_WEBGL) : String(!!c); })()`));
  // 탐정 모델·글꼴을 실제로 다 불러올 때까지(가짜 시계는 멈춰 있다)
  for (let i = 0; i < 120; i++) {
    if (await evaluate(`!!(window.G && G.Hero3D && G.Hero3D.ready && document.fonts.status === 'loaded')`)) break;
    await sleep(250);
  }
  await sleep(300);
  const N = Math.round(SEC * FPS), frames = [];
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    await evaluate(`__vt.step(${1000 / FPS})`, false);
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90, optimizeForSpeed: true });
    frames.push(shot.data);
    if (i % 60 === 0) console.log(`찍는 중 ${i}/${N} (${((Date.now() - t0) / 1000).toFixed(0)}초)`);
  }
  const dump = arg('frames', '');   // --frames 폴더: 찍은 그림 몇 장을 jpg 로도 남긴다(확인용)
  if (dump) { fs.mkdirSync(dump, { recursive: true }); frames.forEach((d, i) => { if (i % 15 === 0) fs.writeFileSync(path.join(dump, `f${String(i).padStart(4, '0')}.jpg`), Buffer.from(d, 'base64')); }); }
  // 묶기(같은 페이지의 WebCodecs)
  const PW = W * DPR, PH = H * DPR;
  const codec = await evaluate(`(async () => {
    for (const c of ['avc1.640033', 'avc1.4d0033', 'avc1.420033']) {
      const s = await VideoEncoder.isConfigSupported({ codec: c, width: ${PW}, height: ${PH}, bitrate: 5e6, framerate: ${FPS}, avc: { format: 'avc' } });
      if (s.supported) return c;
    }
    return null;
  })()`);
  if (!codec) { console.error('이 크롬은 H.264 로 묶지 못합니다'); return bye(1); }
  console.log('코덱:', codec);
  await evaluate(`(() => {
    const E = window.__enc = { chunks: [], avcC: null, err: null, i: 0 };
    E.enc = new VideoEncoder({
      output: (ch, meta) => { const b = new Uint8Array(ch.byteLength); ch.copyTo(b); E.chunks.push({ b, k: ch.type === 'key' });
        const d = meta && meta.decoderConfig && meta.decoderConfig.description; if (!E.avcC && d) E.avcC = (ArrayBuffer.isView(d) ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength) : new Uint8Array(d)).slice(); },
      error: (e) => { E.err = String(e); },
    });
    E.enc.configure({ codec: '${codec}', width: ${PW}, height: ${PH}, bitrate: 5e6, framerate: ${FPS}, avc: { format: 'avc' } });
    const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
    E.add = async (data) => {
      const blob = await (await fetch('data:image/jpeg;base64,' + data)).blob();
      const bmp = await createImageBitmap(blob);
      const vf = new VideoFrame(bmp, { timestamp: Math.round(E.i * 1e6 / ${FPS}), duration: Math.round(1e6 / ${FPS}) });
      E.enc.encode(vf, { keyFrame: E.i % 60 === 0 }); vf.close(); bmp.close(); E.i++;
      while (E.enc.encodeQueueSize > 6) await new Promise((r) => E.enc.addEventListener('dequeue', r, { once: true }));
      return E.err;
    };
    E.done = async () => { await E.enc.flush(); return { err: E.err, avcC: E.avcC && b64(E.avcC), chunks: E.chunks.map((c) => ({ d: b64(c.b), k: c.k })) }; };
    return true;
  })()`);
  for (let i = 0; i < frames.length; i++) {
    const err = await evaluate(`__enc.add('${frames[i]}')`);
    if (err) { console.error('묶다가 오류:', err); return bye(1); }
    if (i % 120 === 0) console.log(`묶는 중 ${i}/${frames.length}`);
  }
  const res = await evaluate(`__enc.done()`);
  if (res.err || !res.avcC) { console.error('묶기 실패:', res.err || 'avcC 없음'); return bye(1); }
  const buf = mp4(Buffer.from(res.avcC, 'base64'), res.chunks.map((c) => ({ data: Buffer.from(c.d, 'base64'), key: c.k })), PW, PH);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, buf);
  // 확인: 만든 mp4 를 같은 크롬에서 재생해 가운데 장면이 실제로 그려지는지(검은 화면이 아닌지)
  const check = await evaluate(`(async () => {
    const bin = atob('${buf.toString('base64')}'), u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    const v = document.createElement('video'); v.muted = true; v.src = URL.createObjectURL(new Blob([u8], { type: 'video/mp4' }));
    const ok = await new Promise((r) => { v.onloadeddata = () => r(true); v.onerror = () => r(false); });
    if (!ok) return { ok, err: v.error && v.error.code };
    v.currentTime = v.duration / 2; await new Promise((r) => { v.onseeked = r; });
    await new Promise((r) => __vt.real.setTimeout(r, 300));
    const c = document.createElement('canvas'); c.width = 48; c.height = 96; const x = c.getContext('2d'); x.drawImage(v, 0, 0, 48, 96);
    const d = x.getImageData(0, 0, 48, 96).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] + d[i + 1] + d[i + 2];
    return { ok, dur: v.duration, w: v.videoWidth, h: v.videoHeight, bright: Math.round(s / (48 * 96 * 3)) };
  })()`);
  console.log('재생 확인:', JSON.stringify(check));
  console.log(`완성: ${OUT} (${(buf.length / 1048576).toFixed(1)} MB, ${frames.length}장, ${(frames.length / FPS).toFixed(1)}초, 걸린 시간 ${((Date.now() - t0) / 1000).toFixed(0)}초)`);
  bye(0);
})().catch((e) => { console.error(e); bye(1); });
