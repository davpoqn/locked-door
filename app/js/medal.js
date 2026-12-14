// 명탐정 훈장과 약장 그림(SVG 문자열). 시안: design/prototypes/medal.src.html
//   G.Medal.svg(attrs)                 훈장 전체(viewBox 0 0 400 650): 걸쇠·리본·별·십자·가운데 메달·명탐정 띠
//   G.Medal.ribbon(book, attrs)        책 하나의 약장(viewBox 0 0 60 20). book = { bg, accent, ink, diff } 또는 'season'
//   G.Medal.rack(books, earned, season) 약장 판 그룹(4개씩 다섯 줄, 맨 앞은 시즌 약장). 같은 문서에 defs() 가 있어야 한다.
//   G.Medal.wear(figureSvg, opts)      탐정 그림(앞모습)에 약장(왼쪽 가슴)과 훈장(목)을 단다. 한 장으로 완결된 SVG를 돌려준다.
//   G.Medal.progress()                 지금 진행: { books, earned(i), season, count, total, key }(원작 19권, 연습 사건 빼고)
//   G.Medal.dress(figureSvg)           지금 진행만큼 약장·훈장을 단 탐정 그림
// 색: 표지 색은 catalog.js 의 cover {bg, ink, accent}.
window.G = window.G || {};

G.Medal = (() => {
  const INK = '#1f1b24';
  // id 앞머리: 그림 하나마다 새로 붙인다. 같은 문서에 같은 id 가 여럿이면 숨겨진 쪽 정의를 가져다 써서 검게 칠해진다.
  let P = 'md-', seq = 0;
  const fresh = () => { P = `md${++seq}-`; };
  const defs = () => `<defs>
    <linearGradient id="${P}gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff1bf"/><stop offset=".22" stop-color="#f0c766"/><stop offset=".45" stop-color="#b98634"/>
      <stop offset=".62" stop-color="#f6d98a"/><stop offset=".85" stop-color="#a8742f"/><stop offset="1" stop-color="#e9bd5c"/></linearGradient>
    <linearGradient id="${P}goldL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4c8"/><stop offset="1" stop-color="#e8b955"/></linearGradient>
    <linearGradient id="${P}goldD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99240"/><stop offset="1" stop-color="#8a5a1e"/></linearGradient>
    <radialGradient id="${P}red" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e2473d"/><stop offset=".6" stop-color="#a3202a"/><stop offset="1" stop-color="#5e0d14"/></radialGradient>
    <radialGradient id="${P}navy" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#34497f"/><stop offset="1" stop-color="#0e1630"/></radialGradient>
    <radialGradient id="${P}glass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#bfe3f5"/><stop offset="1" stop-color="#6aa5c4"/></radialGradient>
    <linearGradient id="${P}ivory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf5e6"/><stop offset="1" stop-color="#e3d6b8"/></linearGradient>
    <linearGradient id="${P}shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="${P}fold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <linearGradient id="${P}sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".2" stop-color="#fff" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <pattern id="${P}weave" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h3M0 1.5h3" stroke="#000" stroke-opacity=".07" stroke-width=".6"/><path d="M1 0v3" stroke="#fff" stroke-opacity=".05" stroke-width=".5"/></pattern>
  </defs>`;
  const u = (id) => `url(#${P}${id})`;
  const SEASON = [['#16213f', 30], ['#d9a84a', 6], ['#a3202a', 24], ['#f3ead8', 20], ['#a3202a', 24], ['#d9a84a', 6], ['#16213f', 30]];
  const bookStripes = (b) => [[b.bg, 30], [b.accent, 7], [b.bg, 6], [b.ink, 14], [b.bg, 6], [b.accent, 7], [b.bg, 30]];
  function stripes(list, x, y, w, h) {
    const total = list.reduce((a, [, n]) => a + n, 0); let cx = x;
    return list.map(([c, n]) => { const sw = w * n / total; const r = `<rect x="${cx.toFixed(2)}" y="${y}" width="${(sw + 0.3).toFixed(2)}" height="${h}" fill="${c}"/>`; cx += sw; return r; }).join('');
  }

  // ───────── 펜던트: (0,0) 중심 ─────────
  function star() {
    let s = '';
    const p = (q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
    for (let k = 0; k < 16; k++) {
      const R = k % 2 === 0 ? 150 : 112, r0 = 50, a = (-90 + k * 22.5) * Math.PI / 180, h = 11.25 * Math.PI / 180;
      const tip = [R * Math.cos(a), R * Math.sin(a)], bl = [r0 * Math.cos(a - h), r0 * Math.sin(a - h)], br = [r0 * Math.cos(a + h), r0 * Math.sin(a + h)];
      s += `<path d="M0 0 L${p(bl)} L${p(tip)} Z" fill="${u('goldL')}"/><path d="M0 0 L${p(tip)} L${p(br)} Z" fill="${u('goldD')}"/>`
        + `<path d="M${p(bl)} L${p(tip)} L${p(br)}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    }
    return s;
  }
  const ARM = 'M-17 -50 L-46 -116 Q0 -100 46 -116 L17 -50 Z';
  function cross() {
    let s = '';
    for (let k = 0; k < 4; k++) {
      const t = `rotate(${k * 90})`;
      s += `<path d="${ARM}" transform="${t}" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>`
        + `<path d="${ARM}" transform="${t}" fill="${u('red')}" stroke="${u('gold')}" stroke-width="7" stroke-linejoin="round"/>`
        + `<path d="M-9 -58 L-30 -104 M9 -58 L30 -104" transform="${t}" stroke="#ff8a7a" stroke-opacity=".45" stroke-width="2.5" stroke-linecap="round"/>`
        + `<circle cx="0" cy="-104" r="5" transform="${t}" fill="${u('goldL')}" stroke="${INK}" stroke-width="2"/>`;
    }
    return s;
  }
  function center(textOn) {
    const text = textOn ? `<path id="${P}arcTop" d="M-47 0 A47 47 0 0 1 47 0" fill="none"/>
      <path id="${P}arcBot" d="M-53 0 A53 53 0 0 0 53 0" fill="none"/>
      <text font-family="Gowun Batang, serif" font-weight="700" font-size="11.5" fill="#5e0d14" letter-spacing=".6"><textPath href="#${P}arcTop" startOffset="50%" text-anchor="middle">찍어서는 열리지 않는다</textPath></text>
      <text font-family="Cormorant Garamond, Georgia, serif" font-weight="600" font-size="11" fill="#16213f" letter-spacing="3"><textPath href="#${P}arcBot" startOffset="50%" text-anchor="middle">✦ SEASON I ✦</textPath></text>` : '';
    return `<circle r="66" fill="${INK}"/><circle r="63" fill="${u('gold')}"/>
      <circle r="57" fill="${u('ivory')}" stroke="${INK}" stroke-width="2.5"/>${text}
      <circle r="40" fill="${u('navy')}" stroke="${INK}" stroke-width="3"/>
      <circle r="36" fill="none" stroke="${u('gold')}" stroke-width="2.5"/>
      <g transform="translate(0 2)">
        <path d="M8 8 L24 24" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
        <path d="M8 8 L24 24" stroke="${u('gold')}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="-6" cy="-6" r="19" fill="${INK}"/><circle cx="-6" cy="-6" r="17" fill="${u('gold')}"/>
        <circle cx="-6" cy="-6" r="12.5" fill="${u('glass')}" stroke="${INK}" stroke-width="2"/>
        <circle cx="-6" cy="-9" r="5" fill="#0e1630"/><path d="M-9 -6 L-11 6 L-1 6 L-3 -6 Z" fill="#0e1630"/>
        <path d="M-14 -11 Q-11 -16 -5 -16" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>`;
  }
  const pendant = (textOn = true) => `${star()}${cross()}${center(textOn)}`;
  function laurel(side) {
    let s = '';
    for (let i = 0; i < 6; i++) {
      const t = i / 5, x = side * (38 + t * 46), y = -6 - Math.sin(t * Math.PI * 0.9) * 22 + t * 4, rot = side * (-35 - t * 40);
      s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="4.6" transform="rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${u('goldL')}" stroke="${INK}" stroke-width="2"/>`;
    }
    return s;
  }

  // ───────── 훈장 전체 ─────────
  function body(animated) {
    const rib = { x: 130, y: 44, w: 140, h: 168, v: 46 }, pc = 412;
    const ribPath = `M${rib.x} ${rib.y} H${rib.x + rib.w} V${rib.y + rib.h} L200 ${rib.y + rib.h + rib.v} L${rib.x} ${rib.y + rib.h} Z`;
    const ry = rib.y + rib.h + rib.v;
    return `${defs()}
      <clipPath id="${P}ribClip"><path d="${ribPath}"/></clipPath>
      <g clip-path="url(#${P}ribClip)">
        ${stripes(SEASON, rib.x, rib.y, rib.w, rib.h + rib.v)}
        <rect x="${rib.x}" y="${rib.y}" width="${rib.w}" height="${rib.h + rib.v}" fill="${u('weave')}"/>
        <rect x="${rib.x}" y="${rib.y}" width="${rib.w}" height="${rib.h + rib.v}" fill="${u('sheen')}"/>
        <rect x="${rib.x}" y="${rib.y}" width="${rib.w}" height="${rib.h + rib.v}" fill="${u('fold')}"/>
        <path d="M${rib.x} ${rib.y + rib.h} L200 ${ry} L${rib.x + 30} ${rib.y + rib.h - 6} Z" fill="#000" fill-opacity=".18"/>
        <path d="M${rib.x + rib.w} ${rib.y + rib.h} L200 ${ry} L${rib.x + rib.w - 30} ${rib.y + rib.h - 6} Z" fill="#000" fill-opacity=".28"/>
      </g>
      <path d="${ribPath}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="112" y="16" width="176" height="38" rx="9" fill="${INK}"/>
      <rect x="116" y="20" width="168" height="30" rx="6" fill="${u('gold')}"/>
      <rect x="124" y="25" width="152" height="20" rx="4" fill="none" stroke="#8a5a1e" stroke-width="1.5"/>
      <circle cx="130" cy="35" r="3.2" fill="#8a5a1e"/><circle cx="270" cy="35" r="3.2" fill="#8a5a1e"/>
      <text x="200" y="41.5" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-weight="600" font-size="17" letter-spacing="5" fill="#5a3a12">SEASON I</text>
      <circle cx="200" cy="${ry + 12}" r="12" fill="none" stroke="${INK}" stroke-width="9"/>
      <circle cx="200" cy="${ry + 12}" r="12" fill="none" stroke="${u('gold')}" stroke-width="5"/>
      <rect x="191" y="${ry + 20}" width="18" height="26" rx="5" fill="${u('goldD')}" stroke="${INK}" stroke-width="3"/>
      <g transform="translate(200 ${pc})">${pendant(true)}</g>
      ${animated ? `<clipPath id="${P}pendClip"><circle cx="200" cy="${pc}" r="150"/></clipPath>
      <g clip-path="url(#${P}pendClip)" opacity=".9">
        <rect x="-120" y="${pc - 160}" width="90" height="320" fill="${u('shine')}" transform="rotate(20 200 ${pc})">
          <animate attributeName="x" values="-160;520;520" keyTimes="0;.45;1" dur="5s" repeatCount="indefinite"/>
        </rect>
      </g>` : ''}
      <g transform="translate(200 600)">
        ${laurel(-1)}${laurel(1)}
        <path d="M-96 -18 L-70 -18 L-70 18 L-96 18 L-84 0 Z" fill="#7a1218" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M96 -18 L70 -18 L70 18 L96 18 L84 0 Z" fill="#7a1218" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="-72" y="-22" width="144" height="40" rx="4" fill="${u('navy')}" stroke="${INK}" stroke-width="3"/>
        <rect x="-66" y="-17" width="132" height="30" rx="3" fill="none" stroke="${u('gold')}" stroke-width="2"/>
        <text x="0" y="8" text-anchor="middle" font-family="Gowun Batang, serif" font-weight="700" font-size="25" letter-spacing="8" fill="${u('goldL')}" stroke="#5a3a12" stroke-width=".6">명탐정</text>
      </g>`;
  }
  const svg = (attrs = '', animated = true) => { fresh(); return svgBody(attrs, animated); };
  const svgBody = (attrs, animated) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" ${attrs}>${body(animated)}</svg>`;

  // ───────── 약장 ─────────
  function starDevice(x, y, r, fill) {
    let d = '';
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; d += `${k ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(2)} ${(y + rr * Math.sin(a)).toFixed(2)} `; }
    return `<path d="${d}Z" fill="${fill}" stroke="${INK}" stroke-width=".9" stroke-linejoin="round"/>`;
  }
  const deviceFor = (b, x, y) => (b === 'season' ? starDevice(x + 30, y + 10, 6.5, u('goldL'))
    : b.diff >= 5 ? starDevice(x + 30, y + 10, 5.5, u('goldL')) : b.diff === 4 ? starDevice(x + 30, y + 10, 5.5, '#dfe4ea') : '');
  let clipN = 0;
  function ribbonAt(x, y, b, earned) {
    if (!earned) return `<rect x="${x + 1}" y="${y + 1}" width="58" height="18" rx="2" fill="#000" fill-opacity=".12" stroke="#5a3a12" stroke-opacity=".5" stroke-dasharray="3 2"/>`;
    if(b.id&&G.Insignia)return G.Insignia.svg(b,`x="${x}" y="${y-3}" width="60" height="26"`);
    const id = `${P}rc${clipN++}`;
    return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="60" height="20" rx="2"/></clipPath>
      <g clip-path="url(#${id})">${stripes(b === 'season' ? SEASON : bookStripes(b), x, y, 60, 20)}
        <rect x="${x}" y="${y}" width="60" height="20" fill="${u('weave')}"/>
        <rect x="${x}" y="${y}" width="60" height="10" fill="#fff" fill-opacity=".10"/>
        <rect x="${x}" y="${y + 14}" width="60" height="6" fill="#000" fill-opacity=".14"/></g>
      <rect class="hl" x="${x}" y="${y}" width="60" height="20" rx="2" fill="none" stroke="${INK}" stroke-width="1.6"/>
      ${deviceFor(b, x, y)}`;
  }
  const ribbon = (b, attrs = '') => { if(b.id&&G.Insignia)return G.Insignia.svg(b,attrs); fresh(); return ribbonBody(b, attrs); };
  const ribbonBody = (b, attrs) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 62 22" ${attrs}>${defs()}${ribbonAt(0, 0, b, true)}</svg>`;
  // books: 책 목록(표지 색·난이도), earned(i): 해결했는가, season: 시즌 훈장을 받았는가. 판 크기 280×150.
  function rack(books, earned, season) {
    const items = ['season', ...books];
    return items.map((b, i) => {
      const x = 12 + (i % 4) * 64, y = 12 + Math.floor(i / 4) * 23;
      return ribbonAt(x, y, b, i === 0 ? !!season : !!earned(i - 1));
    }).join('');
  }
  // 탐정 앞모습(viewBox 0 0 220 440)에 약장(그림의 오른쪽 가슴)과 훈장(목)을 단다
  function wear(figure, { books, earned, season }) {
    fresh();
    const anyRibbon = season || books.some((b, i) => earned(i));
    const rackG = anyRibbon ? `<g transform="translate(114 170) scale(.1)">${rack(books, earned, season)}</g>` : '';
    const neck = season ? `<path d="M91 136 L99 160 L101 160 L109 136 L104 136 L100 150 L96 136 Z" fill="#16213f" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M95 136 L100 152 L105 136" fill="none" stroke="#a3202a" stroke-width="2"/>
      <g transform="translate(100 171) scale(.08)">${pendant(false)}</g>` : '';
    return figure.replace(/^(<svg[^>]*>)/, `$1${defs()}`).replace(/<\/g><\/svg>$/, `${rackG}${neck}</g></svg>`);
  }

  // 지금 진행으로 본 약장: 원작 19권(연습 사건은 빼고). 해결한 책마다 약장 하나, 다 모으면 시즌 1 명탐정 훈장.
  function progress() {
    const list = (G.CATALOG || []).filter((t) => !t.legacy && !t.tutorial);
    const books = list.map((t) => Object.assign({}, t.cover, { diff: t.diff, id:t.id }));
    const done = list.map((t) => !!(G.Themes && G.Themes.solved && G.Themes.solved(t.id)));
    const season = list.length>0 && done.every(Boolean) && !!(G.Save && G.Save.data && G.Save.data.medal && G.Save.data.medal.s1);
    return { books, earned: (i) => done[i], season, count: done.filter(Boolean).length, total: list.length, key: done.map((d) => (d ? 1 : 0)).join('') + (season ? 'M' : '') };
  }
  // 탐정 앞모습에 지금 진행만큼 약장·훈장을 달아 준다
  const dress = (figure) => { const p = progress(); return wear(figure, p); };

  return { svg, ribbon, rack, wear, defs, bookStripes, SEASON, progress, dress };
})();
