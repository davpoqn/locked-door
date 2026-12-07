// 배경음악 원본 살펴보기: 0.5초마다 소리 크기(RMS dB)와 소리의 '잡음스러움'(스펙트럼 평탄도)을 재서
// 앞뒤 무음, 끝의 박수·말소리(평탄도가 높고 고르다)를 찾는다.
//   FFMPEG=<ffmpeg.exe> node tools/music_scan.mjs <원본 폴더> [id ...]   → 곡마다 앞 10초·뒤 30초 표
//   --all 을 붙이면 처음부터 끝까지 2초 간격으로(잘라 쓸 곳 찾기)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const all = args.includes('--all');
const [dir, ...only] = args.filter((a) => a !== '--all');
const ff = (a) => execFileSync(process.env.FFMPEG || 'ffmpeg', ['-hide_banner', '-nostats', ...a], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });

function scan(file) {
  const meta = (af) => ff(['-i', file, '-ac', '1', '-af', 'aresample=16000,' + af + ',ametadata=print:file=-', '-f', 'null', '-']).split('\n');
  const rows = [];
  let cur = null;
  for (const line of meta('asetnsamples=8000,astats=metadata=1:reset=1')) {   // 0.5초마다 크기
    let m;
    if ((m = /pts_time:([\d.]+)/.exec(line))) { cur = { t: +m[1], db: -120, fl: 0 }; rows.push(cur); }
    else if (cur && (m = /Overall\.RMS_level=(-?[\d.]+|-inf)/.exec(line))) cur.db = m[1] === '-inf' ? -120 : +m[1];
  }
  let t = 0;
  for (const line of meta('aspectralstats=measure=flatness:win_size=8192:overlap=0')) {   // 0.512초마다 평탄도
    let m;
    if ((m = /pts_time:([\d.]+)/.exec(line))) t = +m[1];
    else if ((m = /aspectralstats\.1\.flatness=([\d.e+-]+)/.exec(line))) { const r = rows[Math.min(rows.length - 1, Math.round(t / 0.5))]; if (r) r.fl = +m[1]; }
  }
  return rows;
}

const fmt = (r) => `${r.t.toFixed(1).padStart(6)} ${String(Math.round(r.db)).padStart(4)}dB ${'#'.repeat(Math.max(0, Math.round((r.db + 70) / 2.5))).padEnd(28)} fl ${(r.fl || 0).toFixed(3)}`;
for (const f of fs.readdirSync(dir).sort()) {
  const id = f.replace(/\.[^.]+$/, '');
  if (only.length && !only.includes(id)) continue;
  const rows = scan(path.join(dir, f));
  const dur = rows.length ? rows[rows.length - 1].t + 0.5 : 0;
  console.log(`\n=== ${id}  ${Math.floor(dur / 60)}:${String(Math.round(dur % 60)).padStart(2, '0')} (${dur.toFixed(1)}s)`);
  if (all) { console.log(rows.filter((r, i) => i % 4 === 0).map(fmt).join('\n')); continue; }
  console.log(rows.filter((r) => r.t < 10).map(fmt).join('\n'));
  console.log('   …');
  console.log(rows.filter((r) => r.t > dur - 30).map(fmt).join('\n'));
}
