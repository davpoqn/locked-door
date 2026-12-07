// 앱 아이콘·첫 화면(스플래시) 그림. 평면 만화풍(굵은 먹선, 단색 면): 쇠사슬에 묶이고 자물쇠가 채워진 빨간 책,
// 그 모서리에 탐정의 중절모. 게임의 탐정 그림(app/js/detective.js)과 같은 먹색·선 굵기를 쓴다.
// tools/make_icons.mjs 가 이 그림을 Edge(헤드리스)로 찍어 안드로이드·아이폰 크기별 PNG 를 만든다.

export const INK = '#1f1b24';
export const NAVY = '#16213f';
export const NIGHT = '#0d0a08';

// 책·사슬·자물쇠·모자(1024 칸 기준 좌표). 배경은 없다.
function emblem() {
  const red = '#b8202e', redD = '#7a1218', gold = '#e6b04a', paper = '#f3ead8', tan = '#c99a52', tanD = '#8a6233', steel = '#9aa3b2';
  // 사슬: 두 점 사이에 고리를 번갈아(누운 고리, 옆에서 본 고리) 놓는다
  const chain = (x1, y1, x2, y2) => {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) * 180) / Math.PI;
    const n = Math.floor(len / 44);
    let s = '';
    for (let k = 0; k <= n; k++) {
      const t = k / n, x = x1 + dx * t, y = y1 + dy * t;
      s += k % 2
        ? `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="27" ry="7" transform="rotate(${a.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${steel}" stroke="${INK}" stroke-width="9"/>`
        : `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="29" ry="17" transform="rotate(${a.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="none" stroke="${INK}" stroke-width="22"/>
           <ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="29" ry="17" transform="rotate(${a.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="none" stroke="${steel}" stroke-width="9"/>`;
    }
    return s;
  };
  return `
  <g stroke-linejoin="round" stroke-linecap="round">
    <!-- 책장(종이) 두께: 표지 뒤로 오른쪽·아래가 보인다 -->
    <rect x="322" y="250" width="424" height="618" rx="20" fill="${paper}" stroke="${INK}" stroke-width="16"/>
    <path d="M352 856 H726 M736 282 V840" stroke="#c9b896" stroke-width="5"/>
    <path d="M352 842 H722 M722 290 V832" stroke="#c9b896" stroke-width="4"/>
    <!-- 책등 -->
    <rect x="262" y="226" width="64" height="626" rx="18" fill="${redD}" stroke="${INK}" stroke-width="16"/>
    <path d="M276 300 H312 M276 312 H312 M276 766 H312 M276 778 H312" stroke="${gold}" stroke-width="6"/>
    <!-- 앞표지 -->
    <rect x="300" y="226" width="424" height="626" rx="22" fill="${red}" stroke="${INK}" stroke-width="16"/>
    <rect x="336" y="262" width="352" height="554" rx="10" fill="none" stroke="${gold}" stroke-width="9"/>
    <rect x="354" y="280" width="316" height="518" rx="6" fill="none" stroke="${gold}" stroke-width="3" stroke-opacity=".8"/>
    <path d="M512 300 l18 18 -18 18 -18 -18z" fill="${gold}" stroke="${INK}" stroke-width="5"/>
    <path d="M512 778 l14 14 -14 14 -14 -14z" fill="${gold}" stroke="${INK}" stroke-width="5"/>
    <!-- 쇠사슬 X -->
    ${chain(318, 318, 706, 778)}
    ${chain(706, 318, 318, 778)}
    <!-- 자물쇠 -->
    <path d="M446 600 V518 a66 66 0 0 1 132 0 V600" fill="none" stroke="${INK}" stroke-width="50"/>
    <path d="M446 600 V518 a66 66 0 0 1 132 0 V600" fill="none" stroke="${steel}" stroke-width="26"/>
    <path d="M462 512 a50 50 0 0 1 34 -40" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="8"/>
    <rect x="398" y="574" width="228" height="190" rx="32" fill="${gold}" stroke="${INK}" stroke-width="16"/>
    <rect x="398" y="574" width="228" height="58" rx="32" fill="#fff1bf" fill-opacity=".55"/>
    <path d="M412 724 H612" stroke="#a8742f" stroke-width="10" stroke-opacity=".7"/>
    <circle cx="512" cy="652" r="25" fill="${INK}"/>
    <path d="M500 664 L490 716 H534 L524 664 Z" fill="${INK}"/>
    <!-- 탐정의 중절모(책 오른쪽 위 모서리에 비스듬히) -->
    <g transform="rotate(14 668 236)">
      <ellipse cx="668" cy="262" rx="158" ry="40" fill="${tan}" stroke="${INK}" stroke-width="16"/>
      <path d="M574 256 C568 180 596 128 640 130 C654 120 682 120 696 130 C740 128 768 180 762 256 Z" fill="${tan}" stroke="${INK}" stroke-width="16"/>
      <path d="M668 134 C660 160 662 186 670 204" fill="none" stroke="${tanD}" stroke-width="9"/>
      <path d="M578 222 C640 238 700 238 758 222 L760 252 C700 268 640 268 576 252 Z" fill="#4a2e1c" stroke="${INK}" stroke-width="12"/>
      <path d="M520 266 C600 286 740 286 820 262" fill="none" stroke="#e8c48a" stroke-width="6" stroke-opacity=".7"/>
    </g>
  </g>`;
}

// 아이콘(정사각형 1024). bg: 남색 배경(아이폰·옛 안드로이드), false 면 투명(안드로이드 적응형 아이콘 앞면).
// scale: 그림 크기(적응형 앞면은 가운데 안전 구역 66/108 안에 들어가게 작게).
export function iconSvg({ bg = true, scale = 0.86, size = 1024 } = {}) {
  const cx = 512, cy = 548;   // 그림(모자 포함)의 가운데쯤
  const back = bg ? `
    <defs>
      <radialGradient id="bgG" cx=".5" cy=".46" r=".72"><stop offset="0" stop-color="#2c3a6e"/><stop offset=".55" stop-color="${NAVY}"/><stop offset="1" stop-color="#0a0f1f"/></radialGradient>
      <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4f6cc0" stop-opacity=".55"/><stop offset="1" stop-color="#4f6cc0" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1024" height="1024" fill="url(#bgG)"/>
    <circle cx="512" cy="560" r="420" fill="url(#glow)"/>` : '';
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
