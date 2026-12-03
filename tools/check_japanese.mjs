// 화면에 나오는 글에 일본어가 남았는지 찾는다(번역 검사).
//   node tools/check_japanese.mjs                 모든 테마 + 공통 js
//   node tools/check_japanese.mjs 04-injuu        테마 하나
//   node tools/check_japanese.mjs --sum           테마별 개수만
// 테마마다 app/themes/<테마>/*.js 와 app/js/props/<테마>.js(3D 소품 표면에 그리는 글자)를 본다.
// 찾는 것: 가나(ぁ-ゟ゠-ヿ), 한자(一-鿿), 일본식 낫표 「」, 일본 문장부호 、。・, 전각 영숫자(！-～).
// 『』(책 제목)은 한국어에서도 쓰므로 허용한다. 주석(// … 와 /* … */)은 보지 않는다.
// catalog.js 의 original(원제)·author(원어 저자명)은 표지 장식이라 허용한다. js/reactions.js 의 낱말 목록은 소품 이름 분류용(화면에 안 나옴)이라 뺀다.
// 하나라도 남으면 종료 코드 1.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const sumOnly = args.includes('--sum');
const only = args.find((a) => !a.startsWith('--'));
const RE = /[぀-ヿ一-鿿「」、。・！-～]/g;

function stripComments(src) {
  // 문자열 안의 // 는 남기고 주석만 지운다(간단한 상태 기계)
  let out = '', i = 0, q = null;
  while (i < src.length) {
    const c = src[i], d = src[i + 1];
    if (q) { out += c; if (c === '\\') { out += d || ''; i += 2; continue; } if (c === q) q = null; i++; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; out += c; i++; continue; }
    if (c === '/' && d === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') { i += 2; while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') out += '\n'; i++; } i += 2; continue; }
    out += c; i++;
  }
  return out;
}

function scan(file) {
  const lines = stripComments(fs.readFileSync(file, 'utf8')).split('\n');
  const hits = [];
  lines.forEach((l, i) => {
    let s = l;
    if (file.endsWith('catalog.js')) s = s.replace(/\b(original|author):\s*'[^']*'/g, '');
    // 소품 파일의 desc(설계 메모)·room(배치 메모)은 소품 목록 도구에서만 보인다(화면에 안 나옴)
    if (/[\\/]props[\\/]/.test(file)) s = s.replace(/\b(desc|room):\s*'(?:\\.|[^'\\])*'/g, '').replace(/\b(desc|room):\s*"(?:\\.|[^"\\])*"/g, '').replace(/\b(desc|room):\s*`(?:\\.|[^`\\])*`/g, '');
    // 세로쓰기 구두점 처리 같은 코드 속 문장부호 묶음('、。」』）' 등)은 글이 아니다
    s = s.replace(/(['"])[、。，．」』）「『（・ー〜\s]+\1/g, "''");
    const m = s.match(RE);
    if (m) hits.push({ line: i + 1, n: m.length, text: s.trim().slice(0, 160) });
  });
  return hits;
}

const themesDir = path.join(root, 'app', 'themes');
const themes = fs.readdirSync(themesDir).filter((d) => fs.statSync(path.join(themesDir, d)).isDirectory()).sort();
const targets = [];
for (const t of themes) {
  if (only && t !== only) continue;
  for (const f of fs.readdirSync(path.join(themesDir, t)).filter((x) => x.endsWith('.js')).sort()) targets.push([t, path.join(themesDir, t, f)]);
  // 그 테마의 3D 소품 그림(장부·간판·번호판 등 물체 표면 글자)
  const pf = path.join(root, 'app', 'js', 'props', t + '.js');
  if (fs.existsSync(pf)) targets.push([t, pf]);
}
if (!only) {
  for (const f of ['themes/catalog.js', 'themes/index.js']) targets.push(['(공통)', path.join(root, 'app', f)]);
  for (const f of fs.readdirSync(path.join(root, 'app', 'js')).filter((x) => x.endsWith('.js') && x !== 'reactions.js')) targets.push(['(공통)', path.join(root, 'app', 'js', f)]);
}

let total = 0; const per = {};
for (const [t, f] of targets) {
  const hits = scan(f);
  if (!hits.length) continue;
  const n = hits.reduce((a, h) => a + h.n, 0); total += n; per[t] = (per[t] || 0) + n;
  if (!sumOnly) {
    console.log(`\n${path.relative(root, f)} — ${n}자`);
    hits.forEach((h) => console.log(`  ${h.line}: ${h.text}`));
  }
}
console.log('\n[테마별 남은 글자]');
Object.entries(per).forEach(([t, n]) => console.log(`  ${t.padEnd(20)} ${n}`));
console.log(total ? `남은 일본어 글자: ${total}` : '남은 일본어 없음');
process.exit(total ? 1 : 0);
