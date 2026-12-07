// 앱 아이콘·첫 화면 PNG 만들기. 그림은 tools/icon_art.mjs(SVG), 찍기는 이 컴퓨터의 Microsoft Edge(헤드리스).
//   node tools/make_icons.mjs --preview   시안 페이지(design/prototypes/app-icon.html)만 만든다
//   node tools/make_icons.mjs             안드로이드(mipmap·splash)·아이폰(AppIcon·Splash) PNG 를 만들어 넣는다
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { iconSvg, splashHtml, NAVY, NIGHT } from './icon_art.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FONT = pathToFileURL(path.join(ROOT, 'app/vendor/fonts/GowunBatang-Bold.ttf')).href;
const RES = path.join(ROOT, 'mobile/android/app/src/main/res');
const IOS = path.join(ROOT, 'mobile/ios/App/App/Assets.xcassets');
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));

// 적응형 아이콘(안드로이드 8+): 앞면은 투명 바탕에 그림만, 가운데 66/108 안전 구역에 들어가게
const FG_SCALE = 0.64;
// 아이폰·옛 안드로이드: 남색 바탕을 가득 채운 정사각형
const FULL_SCALE = 0.92;

if (process.argv.includes('--preview')) {
  const out = path.join(ROOT, 'design/prototypes/app-icon.html');
  const full = iconSvg({ bg: true, scale: FULL_SCALE, size: 1024 });
  const fg = iconSvg({ bg: false, scale: FG_SCALE, size: 1024 });
  const at = (svg, px) => svg.replace(/width="1024" height="1024"/, `width="${px}" height="${px}"`);
  const splash = (w, h) => splashHtml(w, h, null);
  fs.writeFileSync(out, `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>앱 아이콘과 첫 화면</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Gowun+Dodum&display=swap" rel="stylesheet">
<style>
:root { --night: ${NIGHT}; --card: #17120e; --line: #3a2d22; --paper: #f3ead8; --dim: #a89a82; --brass: #e6b04a; color-scheme: dark; }
html { background: var(--night); }
body { margin: 0; background: var(--night); color: var(--paper); font: 15px/1.7 "Gowun Dodum", sans-serif; }
.wrap { max-width: 1100px; margin: 0 auto; padding-block: 32px 60px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }
h1 { margin: 0; font: 700 clamp(28px, 5vw, 40px)/1.2 "Gowun Batang", serif; }
h2 { margin: 36px 0 12px; font: 700 22px "Gowun Batang", serif; color: var(--brass); }
p.lead { color: var(--dim); max-width: 64ch; }
.row { display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-end; }
.cell { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--dim); font-size: 13px; }
.cell svg { display: block; }
.ios svg { border-radius: 22.5%; box-shadow: 0 10px 30px rgba(0,0,0,.5); }
.mask { position: relative; overflow: hidden; background: ${NAVY}; box-shadow: 0 10px 30px rgba(0,0,0,.5); }
.mask svg { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }
.circle { border-radius: 50%; } .squircle { border-radius: 30%; }
.home { display: grid; grid-template-columns: repeat(4, 64px); gap: 18px 14px; padding: 18px; border-radius: 26px; background: linear-gradient(160deg, #3b4a6b, #1e2436); width: max-content; }
.home .app { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 11px; color: #fff; }
.home .app span.fake { width: 56px; height: 56px; border-radius: 13px; background: rgba(255,255,255,.18); display: block; }
.home .app svg { border-radius: 13px; }
.frames { display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start; }
iframe { border: 0; border-radius: 18px; box-shadow: 0 10px 30px rgba(0,0,0,.5); background: var(--night); }
.phone { width: 180px; aspect-ratio: 360 / 780; } .land { width: min(390px, 100%); aspect-ratio: 780 / 360; }
</style>
<div class="wrap">
  <h1>앱 아이콘과 첫 화면</h1>
  <p class="lead">평면 만화풍(굵은 먹선, 단색 면)입니다. 쇠사슬에 묶이고 자물쇠가 채워진 빨간 책 위에 탐정의 중절모를 얹었습니다. 게임 안 탐정 그림과 같은 먹색·선 굵기입니다.</p>
  <h2>아이폰 · 앱스토어</h2>
  <div class="row">
    <div class="cell ios">${at(full, 240)}<span>앱스토어 1024</span></div>
    <div class="cell ios">${at(full, 120)}<span>홈 화면</span></div>
    <div class="cell ios">${at(full, 60)}<span>설정·알림</span></div>
    <div class="cell ios">${at(full, 40)}<span>가장 작게</span></div>
  </div>
  <h2>안드로이드(적응형: 기기마다 모양이 다르다)</h2>
  <div class="row">
    <div class="cell"><div class="mask circle" style="width:160px;height:160px">${at(fg, 240)}</div><span>원</span></div>
    <div class="cell"><div class="mask squircle" style="width:160px;height:160px">${at(fg, 240)}</div><span>둥근 네모</span></div>
    <div class="cell"><div class="mask circle" style="width:48px;height:48px">${at(fg, 72)}</div><span>작게</span></div>
  </div>
  <h2>홈 화면에서</h2>
  <div class="home">
    ${['메모', '사진', '지도'].map((n) => `<div class="app"><span class="fake"></span>${n}</div>`).join('')}
    <div class="app">${at(full, 56)}탐정의 서재</div>
    ${['날씨', '음악', '시계', '파일'].map((n) => `<div class="app"><span class="fake"></span>${n}</div>`).join('')}
  </div>
  <h2>첫 화면(앱을 여는 동안)</h2>
  <div class="frames">
    <iframe class="phone" data-w="360" title="세로 첫 화면" srcdoc="${splash(360, 780).replace(/"/g, '&quot;')}" scrolling="no"></iframe>
    <iframe class="land" data-w="780" title="가로 첫 화면" srcdoc="${splash(780, 360).replace(/"/g, '&quot;')}" scrolling="no"></iframe>
  </div>
</div>
<script>
// 첫 화면 미리보기는 실제 크기(360×780, 780×360)로 그려 틀 너비에 맞춰 줄여 보여 준다
const fit = (f) => { const d = f.contentDocument; if (!d) return; d.documentElement.style.transformOrigin = '0 0'; d.documentElement.style.transform = 'scale(' + (f.clientWidth / +f.dataset.w) + ')'; };
document.querySelectorAll('iframe').forEach((f) => { f.addEventListener('load', () => fit(f)); });
addEventListener('resize', () => document.querySelectorAll('iframe').forEach(fit));
</script>
`);
  console.log('시안:', path.relative(ROOT, out));
  process.exit(0);
}

if (!EDGE) { console.error('Microsoft Edge 를 찾지 못했습니다.'); process.exit(1); }
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ld-icons-'));
let n = 0;
// html 을 w×h 로 찍어 dest 에 PNG 로. transparent: 바탕 투명
function shoot(html, w, h, dest, transparent) {
  const page = path.join(TMP, `p${n++}.html`);
  fs.writeFileSync(page, html);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.rmSync(dest, { force: true });   // 옛 파일이 남아 크기 검사를 속이지 않게
  // Edge 가 어떤 폴더(아이폰 Assets.xcassets 등)에는 바로 쓰지 못해, 임시 폴더에 찍은 뒤 옮긴다
  const shot = path.join(TMP, `s${n}.png`);
  const args = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`, `--screenshot=${shot}`];
  if (transparent) args.push('--default-background-color=00000000');
  args.push(pathToFileURL(page).href);
  execFileSync(EDGE, args, { stdio: 'ignore', timeout: 60000 });
  // Edge 실행 파일은 그림을 다 쓰기 전에 끝날 수 있다: 파일이 생기고 크기가 멈출 때까지 기다린다(최대 30초)
  const nap = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  let last = -1;
  for (let k = 0; k < 300; k++) {
    const sz = fs.existsSync(shot) ? fs.statSync(shot).size : -1;
    if (sz > 0 && sz === last) break;
    last = sz; nap(100);
  }
  if (fs.existsSync(shot)) fs.copyFileSync(shot, dest);
  if (!fs.existsSync(dest)) throw new Error(`${path.relative(ROOT, dest)}: Edge 가 그림을 만들지 못했습니다`);
  const b = fs.readFileSync(dest);
  const W = b.readUInt32BE(16), H = b.readUInt32BE(20);
  if (W !== w || H !== h) throw new Error(`${path.relative(ROOT, dest)}: ${W}×${H} (원한 크기 ${w}×${h})`);
  console.log(`${path.relative(ROOT, dest)}  ${w}×${h}`);
}
const svgPage = (svg, px, round) => `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;width:${px}px;height:${px}px;overflow:hidden;background:transparent}svg{display:block;width:${px}px;height:${px}px${round ? ';border-radius:50%' : ''}}</style></head><body>${svg}</body></html>`;

// 안드로이드 아이콘
const DENS = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [d, k] of Object.entries(DENS)) {
  const px = Math.round(48 * k), fpx = Math.round(108 * k);
  shoot(svgPage(iconSvg({ bg: true, scale: FULL_SCALE }), px), px, px, path.join(RES, `mipmap-${d}/ic_launcher.png`), true);
  shoot(svgPage(iconSvg({ bg: true, scale: FULL_SCALE }), px, true), px, px, path.join(RES, `mipmap-${d}/ic_launcher_round.png`), true);
  shoot(svgPage(iconSvg({ bg: false, scale: FG_SCALE }), fpx), fpx, fpx, path.join(RES, `mipmap-${d}/ic_launcher_foreground.png`), true);
}
// 안드로이드 첫 화면(세로·가로)
const SPL = { mdpi: [320, 480], hdpi: [480, 800], xhdpi: [720, 1280], xxhdpi: [960, 1600], xxxhdpi: [1280, 1920] };
for (const [d, [w, h]] of Object.entries(SPL)) {
  shoot(splashHtml(w, h, FONT), w, h, path.join(RES, `drawable-port-${d}/splash.png`));
  shoot(splashHtml(h, w, FONT), h, w, path.join(RES, `drawable-land-${d}/splash.png`));
}
shoot(splashHtml(480, 320, FONT), 480, 320, path.join(RES, 'drawable/splash.png'));
// 아이폰: 앱 아이콘 1024(투명 없음), 첫 화면 2732 정사각형(화면에 맞춰 가운데를 자른다)
shoot(svgPage(iconSvg({ bg: true, scale: FULL_SCALE }), 1024), 1024, 1024, path.join(IOS, 'AppIcon.appiconset/AppIcon-512@2x.png'));
for (const f of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) shoot(splashHtml(2732, 2732, FONT), 2732, 2732, path.join(IOS, 'Splash.imageset', f));
// 웹(파비콘)
fs.writeFileSync(path.join(ROOT, 'app/icon.svg'), iconSvg({ bg: true, scale: FULL_SCALE, size: 512 }).replace(' width="512" height="512"', ''));
fs.rmSync(TMP, { recursive: true, force: true });
console.log('끝');
