// 배경음악 만들기: design/music/src/<id>.* (위키미디어 공용 원본) → app/music/<id>.m4a
//   FFMPEG=<ffmpeg.exe> node tools/make_music.mjs [id ...]
// 곡마다
//  1) 앞뒤 무음을 자른다(처음 소리 조금 앞, 마지막 여운 조금 뒤). 박수·말소리·잘라 쓸 곳은 CUT 에 손으로 적는다.
//  2) 낮은 웅웅거림(35Hz 아래)을 깎고, 오래된 음반은 지글거리는 높은 잡음을 깎는다.
//  3) 곡마다 크기를 -20 LUFS 로 맞춘다: 재서 곡 전체를 같은 만큼 올리고 내린다(셈여림은 그대로). 그러다 넘치는 순간의 봉우리만 리미터로 누른다.
//  4) 모노 AAC 64kbps(.m4a)로 줄인다. 배경에 깔리는 소리라 이 정도로 충분하다.
// 끝과 처음의 이음새는 게임이 겹쳐 넘기며 만든다(app/js/music.js). 원본 출처·라이선스: design/music/sources.json, 크레딧: app/js/credits.js
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'design', 'music', 'src');
const OUT = path.join(root, 'app', 'music');
const FF = process.env.FFMPEG || 'ffmpeg';
const ff = (a) => spawnSync(FF, ['-hide_banner', '-nostats', '-y', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });

// 손으로 정한 것: start/end(초, 원본 기준), lp(높은 잡음 깎기 Hz). 없으면 소리 크기로 찾는다.
const CUT = {
  '02': { start: 1.7, end: 455.5 },   // 실황: 끝의 박수(456초~)를 뺀다
  '03': { end: 184.5 },               // 끝난 뒤 몇 초 쉬고 짧은 소리가 한 번 더 붙어 있다 → 뺀다
  '07': { end: 316.5 },               // 마지막 음 뒤의 방 잡음
  '09': { end: 328.0 },               // 실황: 끝의 박수(329초~, 고르게 큰 소리)를 뺀다
  '10': { lp: 8000 },                 // 1930년대 SP 음반의 지글거림
  '13': { end: 345.0 },               // 14분 47초 파사칼리아에서 조용한 변주(340초 무렵)까지만 → 처음의 페달 주제로 이어진다
  '16': { lp: 7000 },                 // 1920년 음반의 지글거림
};

// 0.5초마다 크기(dB)
function envelope(file) {
  const out = ff(['-i', file, '-ac', '1', '-af', 'aresample=16000,asetnsamples=8000,astats=metadata=1:reset=1,ametadata=print:file=-', '-f', 'null', '-']).stdout;
  const rows = [];
  for (const line of out.split('\n')) {
    let m;
    if ((m = /pts_time:([\d.]+)/.exec(line))) rows.push({ t: +m[1], db: -120 });
    else if (rows.length && (m = /Overall\.RMS_level=(-?[\d.]+|-inf)/.exec(line))) rows[rows.length - 1].db = m[1] === '-inf' ? -120 : +m[1];
  }
  return rows;
}
// 소리가 시작·끝나는 곳: 곡의 큰 부분(상위 5%)보다 35dB 아래(최소 -58dB)를 넘는 첫·마지막 칸
function bounds(rows) {
  const loud = rows.map((r) => r.db).sort((a, b) => b - a)[Math.floor(rows.length * 0.05)] || -20;
  const th = Math.max(-58, loud - 35);
  const first = rows.find((r) => r.db > th), last = [...rows].reverse().find((r) => r.db > th);
  return { start: first ? Math.max(0, first.t - 0.25) : 0, end: last ? last.t + 0.75 : rows.length * 0.5 };
}

const TARGET = -20;   // LUFS
const only = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
let total = 0;
for (const f of fs.readdirSync(SRC).sort()) {
  const id = f.replace(/\.[^.]+$/, '');
  if (only.length && !only.includes(id)) continue;
  const file = path.join(SRC, f), c = CUT[id] || {};
  const b = bounds(envelope(file));
  const start = c.start ?? b.start, end = c.end ?? b.end, len = end - start;
  const pre = [`atrim=start=${start.toFixed(2)}:end=${end.toFixed(2)}`, 'asetpts=PTS-STARTPTS', 'aformat=channel_layouts=mono', 'highpass=f=35',
    c.lp ? `lowpass=f=${c.lp}` : null, 'afade=t=in:d=0.03', `afade=t=out:st=${Math.max(0, len - 0.4).toFixed(2)}:d=0.4`].filter(Boolean).join(',');
  const err = ff(['-i', file, '-af', pre + ',loudnorm=I=-20:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-']).stderr;
  const m = JSON.parse(err.slice(err.lastIndexOf('{'), err.lastIndexOf('}') + 1));
  const gain = TARGET - +m.input_i;
  const norm = `volume=${gain.toFixed(2)}dB,alimiter=limit=0.84:attack=4:release=60:level=false`;
  const dest = path.join(OUT, id + '.m4a');
  const r = ff(['-i', file, '-vn', '-af', `${pre},${norm},aresample=44100`, '-ac', '1', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', '-map_metadata', '-1', dest]);
  if (r.status !== 0) { console.log(id, '실패', r.stderr.slice(-400)); continue; }
  const size = fs.statSync(dest).size; total += size;
  console.log(id.padEnd(8), `${start.toFixed(1)}~${end.toFixed(1)}s (${(Math.round(len) / 60) | 0}:${String(Math.round(len) % 60).padStart(2, '0')})`, `원본 ${m.input_i} LUFS, 봉우리 ${m.input_tp} → ${gain >= 0 ? '+' : ''}${gain.toFixed(1)}dB, 봉우리 ${(+m.input_tp + gain).toFixed(1)}`, `${(size / 1e6).toFixed(2)}MB`);
}
console.log('합계', (total / 1e6).toFixed(1) + 'MB');
