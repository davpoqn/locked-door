// 앱 아이콘·첫 화면(스플래시) 그림. 평면 만화풍(굵은 먹선, 단색 면): 낡은 가죽 장정의 고전 소설책 한 권(2026-12-07).
// 바랜 종이 책장, 금박 두 줄 테두리와 모서리 꽃장식, 책등의 돋을띠, 닳은 모서리와 긁힌 자국, 아래로 늘어진 리본 갈피,
// 표지 가운데 타원 메달 속 탐정 초상(옛 사진처럼 살짝 갈색, tools/icon_portrait.png — 게임의 3D 탐정을 찍은 것). 바탕은 서재의 어두운 호두나무색.
// 초상 그림이 없으면 예전처럼 열쇠 구멍.
// tools/make_icons.mjs 가 이 그림을 Edge(헤드리스)로 찍어 안드로이드·아이폰 크기별 PNG 를 만든다.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const INK = '#1f1b24';
const PORTRAIT_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'icon_portrait.png');
const PORTRAIT = fs.existsSync(PORTRAIT_FILE) ? 'data:image/png;base64,' + fs.readFileSync(PORTRAIT_FILE).toString('base64') : null;
export const NAVY = '#2a1a12';   // 아이콘 바탕(예전 이름 그대로 둔다: 짙은 호두나무색)
export const NIGHT = '#0d0a08';

// 책(1024 칸 기준 좌표). 배경은 없다.
function emblem() {
  const lea = '#6e2b1f', leaD = '#47190f', leaL = '#94442f', gold = '#d6a645', goldL = '#f4d991', paper = '#ead9ae', paperD = '#bfa673', ribbon = '#a3202a';
  // 금박 모서리 꽃장식: (x, y) 안쪽 모서리, (sx, sy) 방향
  const curl = (x, y, sx, sy) => `<path d="M${x} ${y + sy * 54} q0 ${-sy * 54} ${sx * 54} ${-sy * 54} M${x + sx * 16} ${y + sy * 16} q${sx * 22} ${sy * 4} ${sx * 18} ${sy * 26} q${-sx * 6} ${sy * 10} ${-sx * 14} ${sy * 2}" fill="none" stroke="${gold}" stroke-width="6"/>
    <circle cx="${x + sx * 12}" cy="${y + sy * 12}" r="7" fill="${gold}"/>`;
  const rib = (y) => `<rect x="240" y="${y}" width="86" height="22" rx="11" fill="${lea}" stroke="${INK}" stroke-width="9"/><path d="M252 ${y + 4} H314 M252 ${y + 18} H314" stroke="${gold}" stroke-width="3"/>`;
  return `
  <g stroke-linejoin="round" stroke-linecap="round">
    <!-- 책장: 누렇게 바랜 종이, 오른쪽과 아래로 두께가 보인다 -->
    <path d="M320 232 H752 a20 20 0 0 1 20 20 V860 a20 20 0 0 1 -20 20 H320 Z" fill="${paper}" stroke="${INK}" stroke-width="16"/>
    <path d="M738 262 V846 M752 270 V838" stroke="${paperD}" stroke-width="5"/>
    <path d="M340 864 H732 M350 874 H724" stroke="${paperD}" stroke-width="4"/>
    <!-- 리본 갈피(아래로 늘어진 붉은 비단) -->
    <path d="M592 862 L586 972 L616 948 L648 974 L646 862 Z" fill="${ribbon}" stroke="${INK}" stroke-width="12"/>
    <path d="M604 878 L600 950" stroke="#d9535c" stroke-width="5" stroke-opacity=".7"/>
    <!-- 앞표지: 닳은 소가죽 -->
    <rect x="292" y="204" width="448" height="658" rx="22" fill="${lea}" stroke="${INK}" stroke-width="16"/>
    <!-- 닳은 모서리(가죽이 해져 밝아짐)와 긁힌 자국 -->
    <path d="M300 268 Q300 214 354 212 L392 212 Q330 226 316 286 Z" fill="${leaL}" fill-opacity=".75"/>
    <path d="M732 800 Q732 854 678 856 L640 856 Q704 842 718 782 Z" fill="${leaD}" fill-opacity=".9"/>
    <path d="M372 610 q34 -12 60 6 M618 268 q26 10 40 32 M402 760 q20 6 34 -4" fill="none" stroke="${leaL}" stroke-width="5" stroke-opacity=".55"/>
    <!-- 금박 테두리 두 줄 + 모서리 꽃장식 -->
    <rect x="334" y="248" width="364" height="570" rx="10" fill="none" stroke="${gold}" stroke-width="8"/>
    <rect x="352" y="266" width="328" height="534" rx="5" fill="none" stroke="${gold}" stroke-width="3" stroke-opacity=".85"/>
    ${curl(360, 272, 1, 1)}${curl(672, 272, -1, 1)}${curl(360, 794, 1, -1)}${curl(672, 794, -1, -1)}
    <!-- 제목 자리(글씨 대신 금줄) -->
    <path d="M430 330 H594" stroke="${gold}" stroke-width="8"/>
    <path d="M454 352 H570" stroke="${gold}" stroke-width="4" stroke-opacity=".85"/>
    <path d="M454 714 H570" stroke="${gold}" stroke-width="4" stroke-opacity=".85"/>
    <path d="M512 734 l10 10 -10 10 -10 -10z" fill="${gold}"/>
    <!-- 가운데 타원 메달: 탐정 초상(없으면 열쇠 구멍) -->
    <ellipse cx="516" cy="528" rx="104" ry="132" fill="${leaD}" stroke="${INK}" stroke-width="12"/>
    ${PORTRAIT ? `<image x="424" y="408" width="184" height="240" href="${PORTRAIT}"/>
    <ellipse cx="516" cy="528" rx="96" ry="124" fill="none" stroke="${gold}" stroke-width="10"/>` : `<ellipse cx="516" cy="528" rx="96" ry="124" fill="none" stroke="${gold}" stroke-width="10"/>
    <ellipse cx="516" cy="528" rx="76" ry="102" fill="none" stroke="${gold}" stroke-width="3" stroke-opacity=".8"/>
    <path d="M516 404 l10 12 -10 12 -10 -12z M516 628 l10 12 -10 12 -10 -12z" fill="${goldL}"/>
    <circle cx="516" cy="500" r="30" fill="${goldL}" stroke="${INK}" stroke-width="8"/>
    <path d="M500 516 L486 594 H546 L532 516 Z" fill="${goldL}" stroke="${INK}" stroke-width="8"/>
    <circle cx="516" cy="500" r="13" fill="${INK}"/>
    <path d="M509 508 L503 578 H529 L523 508 Z" fill="${INK}"/>`}
    <!-- 책등: 더 짙은 가죽에 돋을띠 다섯 -->
    <rect x="246" y="198" width="74" height="670" rx="18" fill="${leaD}" stroke="${INK}" stroke-width="16"/>
    ${[268, 392, 516, 640, 764].map(rib).join('')}
    <path d="M262 318 V376 M262 442 V500 M262 566 V624 M262 690 V748" stroke="${leaL}" stroke-width="5" stroke-opacity=".5"/>
  </g>`;
}

// 아이콘(정사각형 1024). bg: 호두나무색 바탕(아이폰·옛 안드로이드), false 면 투명(안드로이드 적응형 아이콘 앞면).
// scale: 그림 크기(적응형 앞면은 가운데 안전 구역 66/108 안에 들어가게 작게).
export function iconSvg({ bg = true, scale = 0.86, size = 1024 } = {}) {
  const cx = 508, cy = 586;   // 그림(리본 포함)의 가운데쯤
  const back = bg ? `
    <defs>
      <radialGradient id="bgG" cx=".5" cy=".44" r=".74"><stop offset="0" stop-color="#5a3a24"/><stop offset=".55" stop-color="${NAVY}"/><stop offset="1" stop-color="#120a06"/></radialGradient>
      <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f0b860" stop-opacity=".35"/><stop offset="1" stop-color="#f0b860" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1024" height="1024" fill="url(#bgG)"/>
    <circle cx="512" cy="540" r="430" fill="url(#glow)"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="${size}" height="${size}">${back}
  <g transform="translate(512 512) scale(${scale}) translate(${-cx} ${-cy})">${emblem()}</g></svg>`;
}

// 첫 화면(스플래시): 어두운 서재색 바탕, 가운데에 그림과 제목. 화면 비율이 달라도 가운데가 보이게(아이폰은 가득 채워 자른다).
export function splashHtml(w, h, fontUrl) {
  const m = Math.min(w, h);
  const art = Math.round(m * (w > h ? 0.4 : 0.52));
  const title = Math.round(art * 0.2);
  // fontUrl: 고운바탕 굵게 TTF 파일 주소. 없으면 Google Fonts(시안 페이지)
  const font = fontUrl ? `<style>@font-face { font-family: "Gowun Batang"; font-weight: 700; src: url("${fontUrl}") format("truetype"); }</style>`
    : '<link href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@700&display=swap" rel="stylesheet">';
  return `<!doctype html><html><head><meta charset="utf-8">${font}<style>
    html, body { margin: 0; width: ${w}px; height: ${h}px; overflow: hidden; }
    body { background: radial-gradient(ellipse at 50% 46%, #2a2016 0%, ${NIGHT} 62%); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${Math.round(art * 0.06)}px; }
    .art { width: ${art}px; height: ${art}px; }
    .art svg { width: 100%; height: 100%; display: block; }
    h1 { margin: 0; font: 700 ${title}px/1.1 "Gowun Batang", serif; letter-spacing: ${Math.round(title * 0.16)}px; color: #f3ead8; text-shadow: 0 ${Math.round(title * 0.06)}px ${Math.round(title * 0.3)}px rgba(0,0,0,.6); padding-left: ${Math.round(title * 0.16)}px; }
    p { margin: 0; font: 700 ${Math.round(title * 0.3)}px/1 "Gowun Batang", serif; letter-spacing: ${Math.round(title * 0.12)}px; color: #e6b04a; opacity: .85; }
  </style></head><body>
    <div class="art">${iconSvg({ bg: false, scale: 0.92, size: art })}</div>
    <h1>탐정의 서재</h1><p>ESCAPE · DEDUCTION</p>
  </body></html>`;
}
