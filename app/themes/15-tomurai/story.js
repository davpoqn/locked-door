// 〈장례 기관차〉 시작 그림책 — 1936년 3월 18일 H시로 가는 3등 객실의 노인, 그리고 2년 전 겨울의 철도 도시 H시.
// 444호 화물·육교 밑 커브·부채꼴 기관고·짓포샤·말없는 신호·일요일 새벽의 돼지·흔적·질문·탐정, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·수법·동기·결말·노인의 정체는 그리지 않는다
// (돼지를 묶은 새끼, 미끼 과자, 장지 너머의 딸, 노인의 품속 봉투는 보이지 않는다).
G.registerStory('15-tomurai', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, HEAD } = K;
  const LIGHT = '#e9dfc8', LOCO = '#141416', STEEL = '#7d7f80', SMOKE = '#cfd2d8', COACH = '#4a2a22', BOARD = '#3b2c20', TILE = '#24232a',
    FLOWER = '#eeeadf', LEAF = '#4f7a4a', TEAK = '#6a4529', MOQ = '#3d5a6a', NAVYC = '#22305a';
  let seq = 0; const uid = (p) => `sb-tm-${p}${++seq}`;
  const n1 = (v) => Math.round(v * 10) / 10;
  const r3 = (v) => Math.round(v * 1000) / 1000;

  // ───────── 공통: 별, 연기, 곡선 ─────────
  const stars = (n, seed, h, y0 = 110) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(y0 + r() * h)}" r="${n1(1.2 + r() * 1.8)}" fill="#fff7dd" opacity="${n1(0.4 + r() * 0.5)}"/>`).join(''); };
  function plume(x0, y0, x1, y1, n, r0, r1, seed, c = SMOKE, op = 0.6) {
    const r = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) { const t = i / (n - 1), w = 50 * t; s += `<circle cx="${n1(x0 + (x1 - x0) * t + (r() - 0.5) * w)}" cy="${n1(y0 + (y1 - y0) * t + (r() - 0.5) * w)}" r="${n1((r0 + (r1 - r0) * t) * (0.8 + r() * 0.4))}"/>`; }
    return `<g fill="${c}" opacity="${op}">${s}</g>`;
  }
  const cub = (P, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]); };
  const yAt = (P, x) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (cub(P, m)[0] < x) lo = m; else hi = m; } return cub(P, lo)[1]; };
  const dstr = (P) => `M${P[0][0]} ${P[0][1]}C${P[1].join(' ')} ${P[2].join(' ')} ${P[3].join(' ')}`;
  const band = (A, B) => `${dstr(A)}L${B[3].join(' ')}C${B[2].join(' ')} ${B[1].join(' ')} ${B[0].join(' ')}Z`;

  // ───────── 사람: 옷·모자 덧그리기, 팔을 마음대로 그리는 사내, 앉은 사람 ─────────
  const wear = (o, inner) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none" filter="url(#sb-cut)">${inner}</g>`;
  const BOWLER = '<path d="M-.066 -.95C-.07 -1.05.07 -1.05.066 -.95Z"/><ellipse cy="-.95" rx=".1" ry=".016"/>';
  const STOUT = '<path d="M-.12 -.8C-.21 -.62-.2 -.42-.15 -.24L.15 -.24C.2 -.42.21 -.62.12 -.8Z"/>';
  const POINTY = '<path d="M-.05 -.965L0 -1.035L.05 -.965Z"/>';
  const MAN = '<path d="M-.035 -.84C-.08 -.83-.12 -.82-.125 -.77L-.11 -.42L-.125 -.3L.125 -.3L.11 -.42L.125 -.77C.12 -.82.08 -.83.035 -.84Z"/><path d="M-.075 -.32L-.065 0L-.015 0L0 -.24L.015 0L.065 0L.075 -.32Z"/><ellipse cx="-.04" cy="0" rx=".045" ry=".018"/><ellipse cx=".04" cy="0" rx=".045" ry=".018"/><circle cy="-.915" r=".068"/>';
  const CAP = '<path d="M-.075 -.94Q0 -1.03.08 -.95L.12 -.94L-.075 -.92Z"/>';
  const man = (o, arms, extra = '') => wear(o, `${MAN}${extra}<g fill="none" stroke="${o.color || INK}" stroke-width=".05" stroke-linecap="round" stroke-linejoin="round">${arms.map((d) => `<path d="${d}"/>`).join('')}</g>`);
  const oldMan = (o) => person({ ...o, kind: 'man' }) + wear(o, BOWLER + STOUT);
  const railman = (o) => person({ ...o, kind: 'man', acc: 'cap' });
  // 앉은 사람(오른쪽을 본다, 발바닥이 0, 서 있을 때 키가 1)
  function sitter(o, extra = '') {
    const arm = o.arm || 'M.1 -.71L.16 -.5L.27 -.4';
    return wear(o, `<path d="M-.035 -.79C-.08 -.78-.12 -.77-.125 -.72L-.11 -.36L-.1 -.27L.1 -.27L.11 -.36L.125 -.72C.12 -.77.08 -.78.035 -.79Z"/>
      <path d="M-.1 -.33H.27L.29 -.22H-.1Z"/><path d="M.2 -.25L.28 -.25L.31 0L.22 0Z"/><ellipse cx=".3" cy="0" rx=".065" ry=".02"/>
      <circle cy="-.865" r=".068"/>${extra}<path d="${arm}" fill="none" stroke="${o.color || INK}" stroke-width=".05" stroke-linecap="round" stroke-linejoin="round"/>`);
  }
  const SEAT_BOWLER = '<g transform="translate(0 .05)"><path d="M-.066 -.95C-.07 -1.05.07 -1.05.066 -.95Z"/><ellipse cy="-.95" rx=".1" ry=".016"/></g>';
  const SEAT_STOUT = '<path d="M-.12 -.74C-.2 -.58-.19 -.42-.13 -.3L.15 -.3C.21 -.42.2 -.58.12 -.74Z"/>';
  const SEAT_BOY = '<path d="M-.072 -.88Q0 -.99.075 -.88Z"/><ellipse cx=".03" cy="-.88" rx=".09" ry=".018"/>';

  // ───────── 기관차(D50, 왼쪽을 보고 달린다: 앞이 x, 레일 윗면이 y) ─────────
  function wheel(cx, r) {
    const sp = [0, 45, 90, 135].map((a) => { const c = Math.cos(a * Math.PI / 180) * r * 0.78, s = Math.sin(a * Math.PI / 180) * r * 0.78; return `M${n1(cx - c)} ${n1(-r - s)}L${n1(cx + c)} ${n1(-r + s)}`; }).join('');
    return `<circle cx="${cx}" cy="${-r}" r="${r}"/><path d="${sp}" stroke="#3a3a40" stroke-width="${n1(r * 0.07)}"/><circle cx="${cx}" cy="${-r}" r="${n1(r * 0.8)}" fill="none" stroke="#3a3a40" stroke-width="${n1(r * 0.06)}"/><circle cx="${cx}" cy="${-r}" r="${n1(r * 0.2)}" fill="#55585b"/>`;
  }
  function loco(x, y, s, o = {}) {
    const lit = o.lit !== false, sx = o.sx || s;
    return `<g transform="translate(${n1(x)} ${n1(y)}) skewY(${n1(o.skew || 0)}) scale(${r3(o.flip ? -sx : sx)} ${r3(s)})" fill="${LOCO}" filter="url(#sb-cut)">
      <rect x="-30" y="-94" width="26" height="14"/><path d="M-8 -72H52L68 -14H8Z"/>
      <rect x="28" y="-142" width="660" height="46"/><rect x="68" y="-166" width="124" height="74" rx="14"/>
      <rect x="34" y="-302" width="164" height="158"/><rect x="186" y="-292" width="520" height="142"/>
      <path d="M96 -300V-338H90V-352H148V-338H142V-300Z"/><path d="M298 -290C298 -330 366 -330 366 -290Z"/><path d="M446 -290C446 -320 500 -320 500 -290Z"/><rect x="568" y="-308" width="14" height="20"/>
      <rect x="18" y="-160" width="690" height="12" fill="#2a2a30"/>
      <path d="M676 -146V-324H654V-342H886V-324H874V-110H676Z"/>
      <rect x="708" y="-304" width="76" height="72" fill="${lit ? '#f0a040' : '#2a2f40'}"/><rect x="800" y="-304" width="52" height="72" fill="${lit ? '#d9823a' : '#2a2f40'}"/>
      <rect x="872" y="-126" width="34" height="14"/>
      <rect x="902" y="-278" width="330" height="178"/><path d="M906 -278Q982 -312 1062 -292Q1142 -308 1228 -278Z" fill="#26252b"/><rect x="906" y="-106" width="322" height="22"/>
      <rect x="-8" y="-104" width="60" height="32" fill="${RED}"/><ellipse cx="34" cy="-224" rx="12" ry="76" fill="#2a2a30"/>
      ${wheel(66, 32)}${wheel(236, 66)}${wheel(378, 66)}${wheel(520, 66)}${wheel(662, 66)}${wheel(790, 36)}${[948, 1016, 1142, 1210].map((c) => wheel(c, 32)).join('')}
      <g stroke="${STEEL}" stroke-linecap="round" fill="none"><path d="M258 -46H684" stroke-width="10"/><path d="M192 -128L542 -46" stroke-width="11"/><path d="M150 -128H192" stroke-width="8"/></g>
      <rect x="46" y="-336" width="46" height="36" rx="6"/><circle cx="42" cy="-318" r="12" fill="${lit ? '#fff4d6' : '#3a3a40'}"/>
      ${o.crew ? `<g transform="translate(746 -232)">${o.crew}</g>` : ''}</g>`;
  }
  // 전조등 자리(기관차 좌표 42,-318)를 화면 좌표로
  const lampAt = (x, y, s, o = {}) => { const sx = o.sx || s, t = Math.tan((o.skew || 0) * Math.PI / 180); return [x + 42 * sx, y - 318 * s + 42 * sx * t]; };
  const beam = (hx, hy, tx, ty, spread, op = 0.3) => `<path d="M${n1(hx)} ${n1(hy)}L${tx} ${ty - spread}L${tx} ${ty + spread}Z" fill="#ffe9b0" opacity="${op}"/><circle cx="${n1(hx)}" cy="${n1(hy)}" r="${spread * 0.55}" fill="url(#sb-lamp)"/><circle cx="${n1(hx)}" cy="${n1(hy)}" r="7" fill="#fffaf0"/>`;
  function wagon(x, y, sx, sy, skew = 0) {
    return `<g transform="translate(${n1(x)} ${n1(y)}) skewY(${n1(skew)}) scale(${r3(sx)} ${r3(sy)})" fill="#221c18" filter="url(#sb-cut)"><g transform="translate(18 0)">
      <rect x="0" y="-236" width="320" height="172"/><path d="M-8 -236Q160 -264 328 -236Z"/><rect x="-18" y="-98" width="18" height="12"/><rect x="320" y="-98" width="18" height="12"/>
      <rect x="10" y="-66" width="300" height="18"/><circle cx="80" cy="-30" r="30"/><circle cx="240" cy="-30" r="30"/>
      <rect x="112" y="-222" width="96" height="146" fill="none" stroke="#3e342c" stroke-width="5"/><path d="M0 -226H320" stroke="#3e342c" stroke-width="4"/></g></g>`;
  }
  const gondola = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#221c18" filter="url(#sb-cut)"><path d="M20 -150Q60 -196 110 -160Q160 -200 210 -162Q260 -194 300 -150Z" fill="#3a3129"/><rect x="0" y="-152" width="320" height="88"/><rect x="-18" y="-98" width="18" height="12"/><rect x="320" y="-98" width="18" height="12"/><rect x="10" y="-66" width="300" height="18"/><circle cx="80" cy="-30" r="30"/><circle cx="240" cy="-30" r="30"/></g>`;

  // ───────── 화환·돼지·소나무·지붕들 ─────────
  function wreath(cx, cy, r) {
    let f = '', lv = '';
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; f += `<circle cx="${n1(cx + Math.cos(a) * r)}" cy="${n1(cy + Math.sin(a) * r)}" r="${n1(r * 0.27)}"/>`; }
    for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * Math.PI * 2, ex = n1(cx + Math.cos(a) * r * 0.66), ey = n1(cy + Math.sin(a) * r * 0.66); lv += `<ellipse cx="${ex}" cy="${ey}" rx="${n1(r * 0.2)}" ry="${n1(r * 0.1)}" transform="rotate(${n1(a * 180 / Math.PI + 90)} ${ex} ${ey})"/>`; }
    return `<g filter="url(#sb-cut)"><path d="M${n1(cx - r * 0.3)} ${n1(cy + r * 0.8)}L${n1(cx - r * 0.5)} ${n1(cy + r * 1.9)}L${n1(cx - r * 0.3)} ${n1(cy + r * 1.84)}L${n1(cx - r * 0.08)} ${n1(cy + r * 0.9)}ZM${n1(cx + r * 0.3)} ${n1(cy + r * 0.8)}L${n1(cx + r * 0.5)} ${n1(cy + r * 1.9)}L${n1(cx + r * 0.3)} ${n1(cy + r * 1.84)}L${n1(cx + r * 0.08)} ${n1(cy + r * 0.9)}Z" fill="${FLOWER}"/>
      <circle cx="${cx}" cy="${cy}" r="${n1(r * 0.85)}" fill="none" stroke="${LEAF}" stroke-width="${n1(r * 0.42)}"/><g fill="#3d6238">${lv}</g><g fill="${FLOWER}" stroke="#9a9282" stroke-width="${n1(r * 0.03)}">${f}</g></g>`;
  }
  const PIG = 'M-.42 -.36C-.44 -.5-.3 -.58-.1 -.58C.12 -.58.3 -.54.38 -.44L.48 -.43C.53 -.41.53 -.32.48 -.3L.4 -.29C.36 -.21.31 -.18.26 -.18L.25 0H.18L.16 -.16H-.2L-.22 0H-.29L-.31 -.18C-.4 -.22-.42 -.28-.42 -.36Z';
  const EAR = 'M.24 -.55L.33 -.68L.37 -.52Z';
  const pig = (x, y, h, rim) => `<g transform="translate(${x} ${y}) scale(${h})" filter="url(#sb-cut)">${rim ? `<g fill="${rim}" transform="translate(.03 -.025)"><path d="${PIG}"/><path d="${EAR}"/></g>` : ''}<g fill="${INK}"><path d="${PIG}"/><path d="${EAR}"/></g><path d="M-.42 -.4C-.5 -.42-.51 -.5-.46 -.51" fill="none" stroke="${INK}" stroke-width=".03" stroke-linecap="round"/></g>`;
  function pine(x, y, h, seed) {
    const r = rnd(seed), lean = (r() - 0.5) * 0.3 * h;
    let s = `<path d="M${n1(x - h * 0.03)} ${y}C${n1(x - h * 0.02)} ${n1(y - h * 0.4)} ${n1(x + lean * 0.5)} ${n1(y - h * 0.7)} ${n1(x + lean)} ${n1(y - h)}L${n1(x + lean + h * 0.025)} ${n1(y - h)}C${n1(x + lean * 0.5 + h * 0.035)} ${n1(y - h * 0.7)} ${n1(x + h * 0.035)} ${n1(y - h * 0.4)} ${n1(x + h * 0.03)} ${y}Z"/>`;
    for (let i = 0; i < 4; i++) { const t = 0.42 + i * 0.18; s += `<ellipse cx="${n1(x + lean * t + (r() - 0.5) * h * 0.3)}" cy="${n1(y - h * t)}" rx="${n1(h * (0.3 - i * 0.045) * (0.8 + r() * 0.4))}" ry="${n1(h * 0.075)}"/>`; }
    return s;
  }
  function roofs(y, x0, x1, seed, c) {
    const r = rnd(seed); let s = '', win = '', x = x0;
    while (x < x1) { const w = 50 + r() * 70, h = 26 + r() * 46; s += `<rect x="${n1(x)}" y="${n1(y - h)}" width="${n1(w)}" height="${n1(h + 4)}"/><path d="M${n1(x - 8)} ${n1(y - h + 2)}L${n1(x + w * 0.5)} ${n1(y - h - 16 - r() * 10)}L${n1(x + w + 8)} ${n1(y - h + 2)}Z"/>`; if (r() < 0.3) win += `<rect x="${n1(x + w * 0.35)}" y="${n1(y - h * 0.6)}" width="10" height="8" fill="${WARM}" opacity=".8"/>`; x += w + 4 + r() * 12; }
    return `<g fill="${c}">${s}</g>${win}`;
  }

  // ───────── 카메오(이 테마의 옆얼굴) ─────────
  const P = {
    osada: `<path d="${HEAD}"/><path d="M84 176C80 204 70 224 60 240H190C178 206 156 190 140 178Z"/><path d="M62 92C58 58 86 36 124 34C150 34 166 46 170 64L172 80L62 96Z"/><path d="M150 74L200 80C203 86 198 92 190 91L150 86Z"/><circle cx="138" cy="56" r="7" fill="${GOLD}"/><path d="M156 126C166 128 178 128 186 123C184 134 172 139 158 135Z"/><path d="M92 210Q126 198 152 202" stroke="${LIGHT}" stroke-width="3" fill="none"/>`,
    sugimoto: `<path d="${HEAD}"/><path d="M60 100C54 66 80 40 116 36C142 34 160 44 166 58L168 72L62 104Z"/><path d="M146 64L188 62C192 68 188 74 180 74L146 74Z"/><circle cx="130" cy="52" r="6" fill="${GOLD}"/><path d="M170 141L198 135" stroke="${LIGHT}" stroke-width="6" stroke-linecap="round"/><circle cx="199" cy="134" r="4.5" fill="#e0703a"/><path d="M201 126C209 114 197 106 205 94" stroke="#a39a8c" stroke-width="3" fill="none"/>`,
    katayama: `<path d="${HEAD}"/><path d="M66 96L68 38C96 26 142 26 166 36L168 84Z"/><path d="M150 76L198 84C200 90 194 94 186 93L150 88Z"/><path d="M67 78L168 70" stroke="${GOLD}" stroke-width="7"/><circle cx="150" cy="52" r="7" fill="${GOLD}"/><path d="M90 206Q124 196 148 198" stroke="${GOLD}" stroke-width="3" fill="none"/>`,
    yoshioka: `<path d="${HEAD}"/><path d="M60 92C56 60 86 40 124 40C152 40 168 52 174 66L194 72C194 80 184 84 170 82L60 100Z"/><path d="M80 178C102 192 132 192 150 180L158 206C134 218 100 218 74 206Z" fill="#7a3a2a"/><path d="M88 206L80 240H104L108 210Z" fill="#7a3a2a"/>`,
    ando: `<path d="${HEAD}"/><path d="M68 94L66 44C94 34 144 34 168 44L170 86Z"/><path d="M152 78L196 86C198 92 192 96 184 95L152 90Z"/><path d="M68 82L170 74" stroke="${GOLD}" stroke-width="4"/><path d="M146 50l6 10l11 1l-8 7l3 11l-10-6l-10 6l3-11l-8-7l11-1z" fill="${GOLD}"/><path d="M158 126C170 132 186 130 194 118C200 110 198 100 191 99C193 108 188 116 180 120C172 123 164 122 156 120Z"/><path d="M90 206Q124 196 148 198" stroke="${GOLD}" stroke-width="3" fill="none"/>`,
    owner: `<path d="${HEAD}"/><path d="M86 58C96 38 108 20 114 16C122 24 136 40 150 58Z"/><path d="M80 172C76 200 66 222 58 240H192C180 210 162 192 142 176Z"/><path d="M100 46Q112 30 126 36" stroke="${LIGHT}" stroke-width="3" fill="none" opacity=".55"/><path d="M84 198C108 208 130 222 146 240" stroke="${LIGHT}" stroke-width="5" fill="none"/><path d="M100 192C122 204 146 220 164 240" stroke="${LIGHT}" stroke-width="3" fill="none"/>`,
    oldman: `<path d="${HEAD}"/><path d="M66 84C52 100 54 122 66 132C70 116 74 100 84 90Z" fill="#b8b4ac"/><path d="M76 80C74 28 162 24 162 78Z"/><path d="M48 82C80 70 152 66 192 76C186 86 150 88 120 88C90 88 64 90 48 86Z"/><path d="M128 164C140 178 156 182 168 176C162 192 140 196 124 184Z"/><path d="M66 166L100 172L114 240H54Z"/><path d="M100 172L114 240" stroke="${LIGHT}" stroke-width="3" opacity=".5"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = uid('c'), nw = Math.max(184, name.length * 30 + 64);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LIGHT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${n1(cx - 118 * s)} ${n1(cy - 112 * s)}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - nw / 2}" y="${cy + ry + 24}" width="${nw}" height="48" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 58}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="29" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${cy + ry + 106 + i * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="25" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const link = (x1, y1, x2, y2, label, dashed) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, w = Math.max(96, label.length * 26 + 40), c = dashed ? RED : INK;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="4" ${dashed ? 'stroke-dasharray="14 12"' : ''}/><rect x="${mx - w / 2}" y="${my - 24}" width="${w}" height="46" rx="23" fill="${c}"/><text x="${mx}" y="${my + 8}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">${label}</text>`; };
  const chip = (x, y, t, fs = 24, bg = '#c9b892', fg = INK) => { const w = t.length * fs * 0.95 + 40; return `<rect x="${n1(x - w / 2)}" y="${y - fs * 0.95}" width="${n1(w)}" height="${n1(fs * 1.5)}" rx="${n1(fs * 0.75)}" fill="${bg}"/><text x="${x}" y="${n1(y + fs * 0.12)}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${fs}" fill="${fg}">${t}</text>`; };
  const qmark = (x, y, text, size = 40) => `<circle cx="${x}" cy="${y}" r="33" fill="${RED}"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 84}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${RED}">${text}</text>`;
  const sheet = (inner) => `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/><rect x="56" y="64" width="1488" height="772" fill="none" stroke="#b79c5e" stroke-width="2"/>${inner}`;
  const bubble = (x, y, w, h, tx, ty, text, fs = 36) => `<g filter="url(#sb-cut)"><path d="M${x + w * 0.2} ${y + h - 4}L${tx} ${ty}L${x + w * 0.42} ${y + h - 4}Z" fill="${PAPER}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${PAPER}"/></g><text x="${x + w / 2}" y="${n1(y + h / 2 + fs * 0.36)}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${fs}" fill="${INK}">${text}</text>`;

  // ───────── 1. 액자: 1936년 3월 18일 아침, H시로 가는 3등 객차 ─────────
  function coachOutside() {
    const g = uid('morn'), w = uid('win');
    const bays = [190, 440, 690, 940, 1190];
    const win = (x, i) => `<rect x="${x}" y="384" width="210" height="118" fill="${i === 2 ? '#efe2c4' : '#d9cdb2'}"/><rect x="${x}" y="446" width="18" height="56" fill="${MOQ}"/><rect x="${x + 192}" y="446" width="18" height="56" fill="${MOQ}"/>`;
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ea3c0"/><stop offset=".6" stop-color="#d8d3c3"/><stop offset="1" stop-color="#eee0c0"/></linearGradient>
      <clipPath id="${w}"><rect x="690" y="384" width="210" height="118"/></clipPath><clipPath id="${w}b"><rect x="440" y="384" width="210" height="118"/></clipPath></defs>
      <rect width="1600" height="900" fill="url(#${g})"/>
      <circle cx="1360" cy="190" r="200" fill="url(#sb-lamp)" opacity=".45"/><circle cx="1360" cy="190" r="52" fill="#fff4dc"/>
      <path d="M0 330C140 280 300 300 430 266S700 292 860 256S1180 286 1320 262S1520 278 1600 268V600H0Z" fill="#8b96ab"/>
      ${plume(1680, 270, 240, 170, 24, 34, 64, 4, '#f7f3ea', 0.55)}
      <rect y="560" width="1600" height="340" fill="#a39b78"/>
      ${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M0 ${740 + k * 28}C400 ${730 + k * 28} 1200 ${750 + k * 28} 1600 ${736 + k * 28}" stroke="#e8e1cf" stroke-width="${6 - k * 0.6}" fill="none" opacity=".7"/>`).join('')}
      <g filter="url(#sb-cut)" fill="#2a1712"><rect x="70" y="338" width="1460" height="12"/><path d="M70 344Q800 288 1530 344Z" fill="#2b2a2c"/>
        <rect x="80" y="344" width="1440" height="296" fill="${COACH}"/></g>
      ${bays.map(win).join('')}
      <rect x="1426" y="384" width="56" height="96" fill="#d9cdb2"/>
      <g clip-path="url(#${w})">
        ${person({ kind: 'man', x: 752, y: 704, h: 300, acc: 'boy' })}
        ${oldMan({ x: 846, y: 718, h: 312, flip: true, pose: 'point' })}
      </g>
      ${bays.map((x) => `<rect x="${x}" y="384" width="210" height="118" fill="none" stroke="#2a1712" stroke-width="9"/>`).join('')}
      <rect x="1426" y="384" width="56" height="96" fill="none" stroke="#2a1712" stroke-width="7"/><rect x="1412" y="364" width="84" height="270" fill="none" stroke="#2a1712" stroke-width="4"/>
      <rect x="80" y="520" width="1440" height="14" fill="#a3382a"/>
      <g clip-path="url(#${w}b)">${person({ kind: 'man', x: 570, y: 690, h: 280, acc: 'cap', rot: 9 })}</g>
      <g filter="url(#sb-cut)" fill="${INK}"><rect x="110" y="640" width="1380" height="22"/>
        ${[300, 1300].map((c) => `<rect x="${c - 110}" y="654" width="220" height="26"/>`).join('')}</g>
      <g fill="${INK}">${[[225, 0], [375, 0], [1225, 0], [1375, 0]].map(([c]) => `<circle cx="${c}" cy="690" r="28"/><circle cx="${c}" cy="690" r="9" fill="#55585b"/>`).join('')}</g>
      <rect y="718" width="1600" height="8" fill="#4b4744"/>
      <path d="M0 726H1600V760C1200 770 400 770 0 756Z" fill="#7d776d"/>
      <g filter="url(#sb-cut)"><path d="M40 900C60 840 90 800 150 770C200 750 240 720 260 690M150 770C120 740 110 710 120 680M200 748C230 760 280 760 320 744" stroke="#2c211a" stroke-width="14" fill="none" stroke-linecap="round"/></g>
      <g>${[[262, 688], [120, 680], [322, 742], [205, 726], [160, 700], [290, 716], [100, 720], [240, 760]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${10 + (i % 3) * 3}" fill="${i % 2 ? '#f3d3da' : '#fff6f2'}"/>`).join('')}</g>
      ${bubble(912, 196, 540, 88, 872, 418, '‘장례 기관차’를 아시오?', 38)}`;
  }

  // ───────── 2. 때와 곳: 2년 전 겨울 밤의 H시 — 444호 화물, 육교 밑 커브, 부채꼴 기관고 ─────────
  function townNight() {
    const C = [[840, 826], [1070, 826], [1190, 690], [1300, 610]];
    const pts = Array.from({ length: 401 }, (_, i) => cub(C, i / 400));
    const sc = (y) => 0.56 * (y - 572) / (826 - 572);
    const cars = []; let k = 0;
    while (k < 400) {
      const p = pts[k], s = sc(p[1]); if (s < 0.09) break;
      let j = k; while (j < 400 && Math.hypot(pts[j][0] - p[0], pts[j][1] - p[1]) < 356 * s) j++;
      const q = pts[j]; cars.push(wagon(p[0], p[1], (q[0] - p[0]) / 356, s, Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI));
      let g = j; while (g < 400 && Math.hypot(pts[g][0] - q[0], pts[g][1] - q[1]) < 8 * s) g++; k = g;
    }
    const [hx, hy] = lampAt(150, 826, 0.56);
    const doors = Array.from({ length: 6 }, (_, i) => { const x = 410 + i * 76, lit = [1, 2, 4].includes(i); return `<path d="M${x} 592V542Q${x + 28} 516 ${x + 56} 542V592Z" fill="${lit ? '#f4c86a' : '#0c101b'}"/>${lit ? `<circle cx="${x + 28}" cy="570" r="70" fill="url(#sb-lamp)" opacity=".55"/>` : ''}`; }).join('');
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>${stars(60, 3, 330)}
      <circle cx="1340" cy="560" r="360" fill="url(#sb-lamp)" opacity=".2"/>
      <path d="M0 520C200 486 400 500 600 488S1000 474 1200 492S1500 474 1600 482V600H0Z" fill="#1a2236"/>
      ${roofs(586, -20, 1620, 9, '#141a29')}
      <g filter="url(#sb-cut)" fill="#1e2536"><rect x="330" y="300" width="30" height="292"/><rect x="324" y="296" width="42" height="12"/>
        <path d="M380 592V504Q620 474 880 504V592Z"/><path d="M366 506Q620 462 894 506L880 490Q620 448 380 490Z" fill="#141a28"/>
        ${[430, 520, 610, 700, 790].map((x) => `<rect x="${x}" y="${470 - (x === 610 ? 12 : 4)}" width="18" height="30"/><rect x="${x - 6}" y="${466 - (x === 610 ? 12 : 4)}" width="30" height="8"/>`).join('')}</g>
      ${doors}
      ${plume(348, 290, 300, 150, 8, 14, 40, 6, '#aab0bc', 0.35)}${plume(619, 452, 700, 330, 6, 10, 30, 8, '#aab0bc', 0.3)}
      <g filter="url(#sb-cut)" fill="#151b29"><rect x="1190" y="548" width="420" height="14"/>${[1220, 1340, 1460, 1580].map((x) => `<rect x="${x}" y="560" width="8" height="36"/>`).join('')}</g>
      ${[1260, 1400, 1530].map((x) => `<circle cx="${x}" cy="572" r="54" fill="url(#sb-lamp)" opacity=".7"/><circle cx="${x}" cy="566" r="5" fill="#fff4d6"/>`).join('')}
      <g filter="url(#sb-cut)" fill="#0e131e">
        <rect x="960" y="444" width="610" height="26"/><rect x="960" y="412" width="610" height="7"/>
        ${Array.from({ length: 24 }, (_, i) => `<rect x="${964 + i * 26}" y="418" width="4" height="28"/>`).join('')}
        <path d="M960 444H992L926 606H894Z"/><path d="M960 412L896 590" stroke="#0e131e" stroke-width="4"/>
        <rect x="1060" y="468" width="14" height="140"/><rect x="1470" y="468" width="14" height="140"/></g>
      <path d="M0 586H1600V900H0Z" fill="#1b2131"/>
      <path d="${band([[-20, 744], [700, 744], [1110, 680], [1290, 600]], [[-20, 784], [700, 784], [1130, 692], [1296, 602]])}" fill="#252a37"/>
      <g fill="none" stroke="#6f747e"><path d="${dstr([[-20, 752], [700, 752], [1112, 682], [1286, 600]])}L1600 592" stroke-width="3"/><path d="${dstr([[-20, 774], [700, 774], [1126, 688], [1292, 601]])}L1600 594" stroke-width="3.5"/></g>
      <path d="M-20 784H840C1060 784 1170 676 1280 602L1310 612C1200 700 1080 846 840 846H-20Z" fill="#2a2f3c"/>
      ${Array.from({ length: 26 }, (_, i) => `<rect x="${i * 34 - 6}" y="796" width="12" height="38" fill="#171a22"/>`).join('')}
      <g fill="none" stroke="#9aa0aa"><path d="M-20 798H840C1056 798 1176 684 1290 606L1600 598" stroke-width="3.5"/><path d="M-20 826H840" stroke-width="5"/><path d="${dstr(C)}L1600 602" stroke-width="5"/></g>
      <g filter="url(#sb-cut)" fill="#0e131e"><rect x="1018" y="520" width="6" height="110"/><rect x="1000" y="526" width="42" height="10"/></g><circle cx="1021" cy="516" r="7" fill="#e0503a"/><circle cx="1021" cy="516" r="22" fill="#e0503a" opacity=".25"/>
      ${cars.reverse().join('')}
      ${plume(218, 612, 500, 230, 16, 22, 78, 2, '#c9cdd6', 0.55)}${plume(240, 600, 640, 330, 10, 18, 60, 5, '#e2e4ea', 0.35)}
      ${plume(140, 808, -30, 800, 6, 14, 34, 7, '#d9dce2', 0.4)}
      ${loco(150, 826, 0.56)}
      ${beam(hx, hy, -20, 690, 120, 0.3)}<ellipse cx="70" cy="830" rx="150" ry="16" fill="#ffe9b0" opacity=".3"/>
      <path d="M0 860C300 852 800 866 1600 850V900H0Z" fill="#121722"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 1600}" cy="${868 + (i * 37) % 28}" r="2" fill="#dfe6f0" opacity=".5"/>`).join('')}`;
  }

  // ───────── 3. 장례 기관차: 기관고 뒤 짓포샤의 화환 → 444호 운전실 천장 ─────────
  function legend() {
    const L = uid('L'), R = uid('R'), F = uid('F');
    const lattice = [...Array.from({ length: 9 }, (_, i) => `M${232 + i * 31} 332V444`), ...Array.from({ length: 3 }, (_, i) => `M198 ${362 + i * 28}H512`)].join('');
    return `<defs><radialGradient id="${F}" cx=".45" cy="1" r=".95"><stop offset="0" stop-color="#ffb347"/><stop offset=".45" stop-color="#a24a1c"/><stop offset="1" stop-color="#160d09"/></radialGradient>
      <clipPath id="${L}"><rect x="60" y="120" width="580" height="670"/></clipPath><clipPath id="${R}"><rect x="680" y="120" width="860" height="670"/></clipPath></defs>
      <rect width="1600" height="900" fill="#1c1613"/>
      <g clip-path="url(#${L})">
        <rect x="60" y="120" width="580" height="670" fill="url(#sb-dusk)"/>
        <path d="M60 300L110 262H200L230 244H420L440 262H560L600 240H640V420H60Z" fill="#2a2730"/>
        <rect x="60" y="290" width="60" height="420" fill="#221b17"/><rect x="590" y="290" width="50" height="420" fill="#221b17"/>
        <g filter="url(#sb-cut)"><path d="M96 268H604L630 304H70Z" fill="${TILE}"/><rect x="120" y="304" width="470" height="170" fill="${BOARD}"/></g>
        ${Array.from({ length: 21 }, (_, i) => `<rect x="${126 + i * 22}" y="304" width="2" height="170" fill="#2c2118"/>`).join('')}
        <rect x="196" y="330" width="318" height="116" fill="#f2d9a0"/><path d="${lattice}" stroke="#8a6a48" stroke-width="3"/><rect x="196" y="330" width="318" height="116" fill="none" stroke="#2c2118" stroke-width="6"/>
        <circle cx="355" cy="388" r="190" fill="url(#sb-lamp)" opacity=".35"/>
        <g filter="url(#sb-cut)"><path d="M92 470H608L634 506H66Z" fill="${TILE}"/></g>
        <rect x="120" y="506" width="470" height="194" fill="${BOARD}"/><rect x="170" y="522" width="370" height="178" fill="#e3b263"/>
        <circle cx="355" cy="566" r="170" fill="url(#sb-lamp)" opacity=".6"/>
        <g fill="#8a5f34"><rect x="186" y="566" width="110" height="8"/><rect x="186" y="610" width="110" height="8"/><rect x="200" y="546" width="24" height="20"/><rect x="236" y="552" width="40" height="14"/><rect x="196" y="592" width="34" height="18"/></g>
        <path d="M446 700L478 586L506 592L474 700Z" fill="#d9c7a5"/><path d="M486 700L514 596L536 600L510 700Z" fill="#c9ad84"/>
        <path d="M355 506V538" stroke="${INK}" stroke-width="2"/><circle cx="355" cy="544" r="8" fill="#fff4d6"/>
        ${man({ x: 330, y: 700, h: 150 }, ['M.11 -.77L.2 -.62L.31 -.6', 'M-.11 -.77L-.02 -.62L.2 -.6'], POINTY)}
        <g filter="url(#sb-cut)" fill="#4a3424"><rect x="240" y="640" width="210" height="60"/></g>
        <g fill="${INK}"><path d="M372 640L384 628H426L438 640Z"/><circle cx="404" cy="622" r="11"/><path d="M380 616L428 628" stroke="${INK}" stroke-width="4"/></g>
        <rect x="60" y="700" width="580" height="90" fill="#2a231d"/>
        <g filter="url(#sb-cut)"><rect x="132" y="514" width="52" height="170" fill="#d9c7a5" stroke="${INK}" stroke-width="3"/></g>
        <g font-family="Gowun Batang" font-weight="700" font-size="34" fill="${INK}" text-anchor="middle"><text x="158" y="560">짓</text><text x="158" y="606">포</text><text x="158" y="652">샤</text></g>
        <g stroke="#2c2118" stroke-width="5">${[[512, 604, 42], [590, 640, 34]].map(([x, y, r]) => `<path d="M${x} ${y}L${x - 34} 772M${x} ${y}L${x + 34} 772M${x} ${y}V778"/>`).join('')}</g>
        ${wreath(512, 604, 42)}${wreath(590, 640, 34)}
      </g>
      <rect x="60" y="120" width="580" height="670" fill="none" stroke="${GOLD}" stroke-width="6"/>
      <g clip-path="url(#${R})">
        <rect x="680" y="120" width="860" height="670" fill="url(#sb-night)"/>${stars(26, 21, 150, 130)}
        <g filter="url(#sb-cut)" fill="${LOCO}"><rect x="660" y="330" width="130" height="300" fill="#1b1b1f"/><rect x="660" y="372" width="130" height="8" fill="#2c2c32"/><rect x="660" y="560" width="130" height="8" fill="#2c2c32"/>
          <path d="M740 188H1560V226H740Z"/><rect x="772" y="222" width="800" height="568"/></g>
        <rect x="880" y="268" width="420" height="292" fill="url(#${F})"/>
        <g stroke="#9c5a36" stroke-width="8" fill="none"><path d="M880 300H1060Q1080 300 1080 320V360"/><path d="M1300 330H1240V430"/></g>
        <circle cx="950" cy="344" r="28" fill="#1b1512" stroke="${GOLD}" stroke-width="6"/><path d="M950 344L966 328" stroke="${LIGHT}" stroke-width="3"/><circle cx="1012" cy="330" r="19" fill="#1b1512" stroke="${GOLD}" stroke-width="5"/>
        <rect x="1030" y="496" width="120" height="64" fill="#2a1a10"/><rect x="1042" y="516" width="96" height="12" fill="#ffd27a"/><circle cx="1090" cy="540" r="90" fill="url(#sb-lamp)" opacity=".55"/>
        <path d="M1180 268V318" stroke="${LIGHT}" stroke-width="3"/>${wreath(1180, 372, 54)}
        <rect x="880" y="268" width="420" height="292" fill="none" stroke="#2c2c30" stroke-width="14"/>
        <g fill="#2c2c32">${Array.from({ length: 30 }, (_, i) => `<circle cx="${790 + i * 26}" cy="240" r="4"/><circle cx="${790 + i * 26}" cy="770" r="4"/>`).join('')}</g>
        <rect x="920" y="606" width="340" height="86" rx="6" fill="#0c0c0e" stroke="${GOLD}" stroke-width="5"/><text x="1090" y="668" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="56" fill="${GOLD}">D50 444</text>
        <path d="M812 262V760" stroke="${STEEL}" stroke-width="8"/><path d="M1360 262V760" stroke="${STEEL}" stroke-width="8"/>
        ${plume(700, 790, 1560, 770, 14, 30, 50, 13, '#dfe2e8', 0.3)}
      </g>
      <rect x="680" y="120" width="860" height="670" fill="none" stroke="${GOLD}" stroke-width="6"/>
      <path d="M548 566C640 460 860 330 1106 360" stroke="${GOLD}" stroke-width="5" stroke-dasharray="14 10" fill="none"/><path d="M1118 362L1090 344L1094 378Z" fill="${GOLD}"/>
      ${chip(800, 846, '그래서 ‘장례 기관차’', 34, PAPER, INK)}`;
  }

  // ───────── 6. 1934년 2월 11일 새벽 5시 30분, H역 화물 홈 ─────────
  function platform() {
    const cs = 0.62, w = uid('cw');
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>${stars(30, 11, 170)}
      <defs><clipPath id="${w}"><rect x="${n1(110 + 708 * cs)}" y="${n1(800 - 304 * cs)}" width="${n1(76 * cs)}" height="${n1(72 * cs)}"/></clipPath></defs>
      ${roofs(600, 840, 1620, 17, '#121827')}
      <rect x="760" y="610" width="840" height="190" fill="#45423e"/><rect x="760" y="598" width="840" height="16" fill="#bdb9b0"/>
      <g filter="url(#sb-cut)" fill="#151a26"><path d="M740 334H1600V360H760Z"/>${[840, 1100, 1360].map((x) => `<rect x="${x}" y="358" width="12" height="242"/>`).join('')}</g>
      ${[970, 1230, 1500].map((x) => `<circle cx="${x}" cy="392" r="150" fill="url(#sb-lamp)" opacity=".65"/><path d="M${x} 360V374" stroke="${INK}" stroke-width="2"/><path d="M${x - 20} 386L${x + 20} 386L${x + 12} 374H${x - 12}Z" fill="#2a3040"/><circle cx="${x}" cy="390" r="6" fill="#fff4d6"/>`).join('')}
      ${railman({ x: 1210, y: 600, h: 168, pose: 'reach' })}
      <g filter="url(#sb-cut)"><rect x="1263" y="460" width="18" height="26" fill="#2a2420"/></g><circle cx="1272" cy="476" r="60" fill="url(#sb-lamp)" opacity=".9"/><rect x="1266" y="466" width="12" height="16" fill="#fff0c8"/>
      <rect y="770" width="1600" height="130" fill="#1a2030"/>
      ${Array.from({ length: 48 }, (_, i) => `<rect x="${i * 34}" y="790" width="12" height="20" fill="#121620"/>`).join('')}<rect y="796" width="1600" height="5" fill="#8d929c"/>
      ${gondola(884, 800, cs)}${gondola(1114, 800, cs)}${gondola(1344, 800, cs)}
      ${plume(240, 790, 900, 780, 14, 16, 50, 19, '#e3e6ec', 0.45)}
      ${loco(110, 800, cs)}
      <g clip-path="url(#${w})">${railman({ x: n1(110 + 744 * cs), y: 700, h: 76, flip: true })}</g>
      ${beam(...lampAt(110, 800, cs), -20, 600, 90, 0.25)}
      ${plume(620, 700, 760, 620, 6, 10, 26, 23, '#eef0f4', 0.5)}
      <g filter="url(#sb-cut)" fill="#10141e"><rect x="806" y="440" width="10" height="444"/><path d="M790 440H832L824 426H798Z"/></g><circle cx="811" cy="446" r="7" fill="#fff4d6"/>
      <circle cx="760" cy="620" r="230" fill="url(#sb-lamp)" opacity=".75"/>
      ${man({ x: 700, y: 884, h: 290 }, ['M.11 -.77L.19 -.66L.06 -.9', 'M-.11 -.77L-.15 -.58L-.15 -.46'], '<path d="M-.22 -.45Q-.15 -.53-.08 -.45L-.06 -.43H-.24Z"/>')}
      <g fill="#eef0f4" opacity=".8"><circle cx="736" cy="606" r="8"/><circle cx="752" cy="592" r="11"/><circle cx="770" cy="576" r="13"/></g>
      ${bubble(560, 470, 170, 70, 676, 596, '……', 40)}
      <text x="645" y="450" text-anchor="middle" font-family="Nanum Pen Script" font-size="42" fill="${WARM}">말없는 신호</text>
      ${Array.from({ length: 36 }, (_, i) => `<circle cx="${(i * 89) % 1600}" cy="${830 + (i * 41) % 60}" r="2" fill="#dfe6f0" opacity=".5"/>`).join('')}`;
  }

  // ───────── 7. 일요일 새벽마다, 같은 커브 — 소나무 숲에 가린 커브, 전조등 속의 돼지 ─────────
  function curve() {
    const A = [[-40, 872], [520, 866], [1000, 720], [1640, 600]], B = [[-40, 834], [520, 830], [990, 700], [1640, 592]];
    const C = [[-40, 770], [500, 768], [970, 664], [1640, 582]], D = [[-40, 746], [490, 744], [960, 650], [1640, 577]];
    const sleepers = Array.from({ length: 40 }, (_, i) => { const t = i / 40, a = cub(A, t), b = cub(B, t), w = Math.max(1.5, 9 * (a[1] - 570) / 300); return `<path d="M${n1(a[0])} ${n1(a[1] + 4)}L${n1(b[0])} ${n1(b[1] - 3)}" stroke="#2a241e" stroke-width="${n1(w)}"/>`; }).join('');
    const x0 = 1010, y0 = yAt(A, x0), s = 0.62 * (y0 - 575) / (872 - 575), x1 = x0 + 1240 * s * 0.92, y1 = yAt(A, x1);
    const lo = { sx: (x1 - x0) / 1240, skew: Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI };
    const [hx, hy] = lampAt(x0, y0, s, lo);
    const r = rnd(31);
    const shrubs = Array.from({ length: 5 }, (_, row) => Array.from({ length: 12 }, (_, i) => { const t = (i + 0.5) / 12, x = 640 + t * 960 + row * 30, y = 900 - row * 30 - (1 - t) * 0 - t * (150 - row * 18), sz = 16 + (1 - t) * 10 + row * 3; return `<ellipse cx="${n1(x + (r() - 0.5) * 20)}" cy="${n1(y)}" rx="${n1(sz * 1.3)}" ry="${n1(sz)}"/>`; }).join('')).join('');
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>${stars(80, 27, 380)}
      <path d="M0 590C220 560 420 576 640 560S1100 548 1300 566S1520 556 1600 560V640H0Z" fill="#161d2d"/>
      <g filter="url(#sb-cut)" fill="#0f1611">${[[60, 700, 330, 1], [190, 690, 280, 2], [300, 706, 360, 3], [430, 684, 270, 4], [540, 700, 320, 5], [660, 676, 240, 6], [760, 672, 200, 7], [860, 660, 170, 8], [950, 650, 130, 9], [-30, 720, 300, 10]].map(([x, y, h, sd]) => pine(x, y, h, sd)).join('')}</g>
      <path d="M0 690C300 700 700 690 1000 640C1200 610 1450 590 1600 586V900H0Z" fill="#1a2018"/>
      <path d="${band([[-40, 736], [490, 734], [955, 642], [1640, 574]], [[-40, 782], [505, 780], [975, 672], [1640, 584]])}" fill="#2a2d33"/>
      <g fill="none" stroke="#7d828c" stroke-width="3"><path d="${dstr(C)}"/><path d="${dstr(D)}"/></g>
      <path d="${band([[-40, 822], [520, 818], [985, 692], [1640, 588]], [[-40, 890], [522, 884], [1006, 730], [1640, 604]])}" fill="#30333a"/>
      ${sleepers}
      <g fill="none" stroke="#a3a8b2"><path d="${dstr(B)}" stroke-width="4"/><path d="${dstr(A)}" stroke-width="5"/></g>
      <g filter="url(#sb-cut)" fill="#121a14">${shrubs}</g>
      ${plume(x0 + 70 * s, y0 - 360 * s, x0 + 600 * s, y0 - 900 * s, 10, 14, 48, 33, '#c9cdd6', 0.45)}
      ${loco(x0, y0, s, lo)}
      <path d="M${n1(hx)} ${n1(hy)}L60 760L240 940Z" fill="#ffe9b0" opacity=".26"/><path d="M${n1(hx)} ${n1(hy)}L200 800L300 900Z" fill="#fff2cc" opacity=".2"/>
      <circle cx="${n1(hx)}" cy="${n1(hy)}" r="70" fill="url(#sb-lamp)"/><circle cx="${n1(hx)}" cy="${n1(hy)}" r="8" fill="#fffaf0"/>
      <ellipse cx="350" cy="856" rx="150" ry="26" fill="#ffe9b0" opacity=".3"/>
      <g filter="url(#sb-cut)"><path d="M474 826V770L482 760H508L516 770V826Z" fill="#c9c4b8"/><path d="M474 770L482 760H508L516 770Z" fill="#e6e1d4"/></g>
      ${pig(340, 856, 185, '#f3dfae')}`;
  }

  // ───────── 10. 탐정: 다시 객실 — 학생인 나와 맞은편 노인, 승차권과 보따리 ─────────
  function coachInside() {
    const g = uid('sky'), w1 = uid('w');
    const view = `<rect x="380" y="220" width="840" height="300" fill="url(#${g})"/><path d="M380 420C520 396 700 410 860 392S1120 404 1220 396V520H380Z" fill="#8b96ab"/><path d="M380 460C600 446 900 470 1220 452V520H380Z" fill="#a39b78"/>${[0, 1, 2].map((k) => `<path d="M380 ${484 + k * 14}C700 ${478 + k * 14} 900 ${490 + k * 14} 1220 ${482 + k * 14}" stroke="#e8e1cf" stroke-width="3" fill="none" opacity=".8"/>`).join('')}<rect x="640" y="300" width="6" height="200" fill="#4a3f34"/><rect x="620" y="306" width="46" height="5" fill="#4a3f34"/>`;
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb2cc"/><stop offset="1" stop-color="#efe3c6"/></linearGradient><clipPath id="${w1}"><rect x="380" y="220" width="840" height="300"/></clipPath></defs>
      <rect width="1600" height="900" fill="${TEAK}"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 120 + 40}" y="110" width="3" height="680" fill="#5a3a22"/>`).join('')}
      <path d="M0 0H1600V112Q800 64 0 112Z" fill="#e6dcc0"/><circle cx="800" cy="80" r="200" fill="url(#sb-lamp)" opacity=".45"/><circle cx="800" cy="72" r="18" fill="#fff4d6"/>
      <g fill="${STEEL}"><rect x="90" y="164" width="560" height="7"/><rect x="90" y="184" width="560" height="5"/><rect x="950" y="164" width="560" height="7"/><rect x="950" y="184" width="560" height="5"/></g>
      <g clip-path="url(#${w1})">${view}</g>
      <g fill="#4e321d" filter="url(#sb-cut)"><rect x="366" y="206" width="868" height="16"/><rect x="366" y="206" width="16" height="320"/><rect x="1218" y="206" width="16" height="320"/><rect x="790" y="206" width="20" height="320"/><rect x="380" y="372" width="410" height="10"/><rect x="810" y="372" width="410" height="10"/>
        <rect x="350" y="518" width="900" height="24"/></g>
      <g filter="url(#sb-cut)"><rect x="236" y="300" width="84" height="480" fill="${MOQ}"/><rect x="228" y="288" width="100" height="18" fill="#4e321d"/><rect x="320" y="650" width="250" height="52" fill="${MOQ}"/><rect x="320" y="700" width="250" height="80" fill="#2f4652"/>
        <rect x="1280" y="300" width="84" height="480" fill="${MOQ}"/><rect x="1272" y="288" width="100" height="18" fill="#4e321d"/><rect x="1030" y="650" width="250" height="52" fill="${MOQ}"/><rect x="1030" y="700" width="250" height="80" fill="#2f4652"/></g>
      <rect y="780" width="1600" height="120" fill="#5a4632"/>${Array.from({ length: 5 }, (_, i) => `<rect y="${800 + i * 22}" width="1600" height="2" fill="#4a3826"/>`).join('')}
      ${sitter({ x: 440, y: 786, h: 440 }, SEAT_BOY)}
      ${sitter({ x: 1170, y: 786, h: 460, flip: true }, SEAT_BOWLER + SEAT_STOUT)}
      <g filter="url(#sb-cut)"><g transform="rotate(-8 690 508)"><rect x="652" y="494" width="76" height="34" fill="#e9dcb0"/><rect x="652" y="506" width="76" height="9" fill="${RED}"/></g>
        <rect x="560" y="492" width="54" height="28" fill="#c9ad84"/><rect x="556" y="486" width="62" height="8" fill="#a88a62"/>
        <path d="M992 520C988 488 1004 468 1046 466C1088 468 1104 488 1100 520Z" fill="${NAVYC}"/><path d="M1032 470L1022 446L1044 462ZM1060 470L1072 446L1050 462Z" fill="${NAVYC}"/></g>
      <path d="M1010 500c10 -14 24 -14 30 -2s22 10 26 -4M1018 486c8 -8 16 -6 18 2" stroke="#c9c4d8" stroke-width="3" fill="none"/>
      <g fill="none" stroke="${GOLD}" stroke-width="5" stroke-dasharray="12 9"><circle cx="690" cy="506" r="62"/><circle cx="1046" cy="494" r="76"/></g>
      <g font-family="Nanum Pen Script" font-size="44" fill="${INK}" text-anchor="middle">${[[690, 300, '승차권'], [1046, 286, '보따리']].map(([x, y, t]) => `<g filter="url(#sb-cut)"><rect x="${x - 78}" y="${y - 40}" width="156" height="56" fill="${PAPER}"/></g><text x="${x}" y="${y + 2}">${t}</text>`).join('')}</g>
      <path d="M690 318V440M1046 304V414" stroke="${GOLD}" stroke-width="4"/>`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 액자 — 1936년 3월 18일 아침의 3등 객차, 창 안의 학생과 노인
    { cap: '1936년 3월 18일 아침, 달리는 열차 안. 맞은편 노인이 내게 말을 걸었다.', svg: () => page(coachOutside()) },

    // 2. 때와 곳 — 2년 전 겨울 새벽, 육교 밑 커브를 도는 444호 화물과 부채꼴 기관고
    { cap: '두 해 전 겨울, 철도 도시 H시. 사고가 유난히 잦은 기관차 444호가 있었다.', dark: true, svg: () => page(townNight()) },

    // 3. 장례 기관차 — 칠 때마다 장의사에서 사 와 운전실 천장에 단 화환
    { cap: '사고가 날 때마다 기관사는 장의사에서 화환을 사다 운전실에 마흔아흐레씩 달았다.', dark: true, svg: () => page(legend(), '#1c1613') },

    // 4. 사람들(1) — H 기관고
    { cap: '444호의 운전실에는 두 사람이 탔다.', people: [['오사다 센조', '기관사'], ['스기모토', '기관사와 함께 타는 조수'], ['가타야마', '사고를 조사하는 젊은 철도원'], ['요시오카', '가타야마와 함께 움직이는 직원']], svg: () => page(sheet(`
        <path d="M220 214V196H1380V214M600 196V214M1000 196V214" stroke="${INK}" stroke-width="3" fill="none"/>${chip(800, 204, 'H 기관고', 26, INK, PAPER)}
        ${link(315, 350, 505, 350, '함께 조사')}${link(1095, 350, 1285, 350, '한 운전실')}
        ${cam(220, 350, 'katayama', '가타야마', 'H 기관고의|젊은 조역', 0.9)}
        ${cam(600, 350, 'yoshioka', '요시오카', '기관고 직원.|조역을 따라다닌다', 0.9)}
        ${cam(1000, 350, 'osada', '오사다 센조', '444호를 모는|기관사', 0.9)}
        ${cam(1380, 350, 'sugimoto', '스기모토 후쿠타로', '444호 조수.|서른이 안 된 사내', 0.9)}`), '#e6d9bd') },

    // 5. 사람들(2) — 장의사 주인, B읍 순사, 이야기를 들려주는 노인
    { cap: '노인의 이야기 속엔 철길 밖 사람들도 있었다.', people: [['짓포샤 주인', '화환을 파는 장의사'], ['안도', 'B읍 파출소 순사'], ['맞은편 노인', '이야기를 들려주는 옛 철도원']], svg: () => page(sheet(`
        ${chip(320, 196, 'H시 기관고 뒤', 24)}${chip(780, 196, 'B읍', 24)}${chip(1270, 196, '2년 뒤, 열차 안', 24)}
        ${cam(320, 350, 'owner', '짓포샤 주인', '기관고 뒤 장의사.|444호의 화환을 판다', 0.9)}
        ${cam(780, 350, 'ando', '안도 순사', 'B읍 파출소의|팔자수염 순사', 0.9)}
        ${cam(1270, 350, 'oldman', '맞은편 노인', '옛 철도원|두 해 전 퇴직', 0.9)}
        <path d="M1170 420C1080 520 1080 600 1110 660" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>
        ${qmark(1110, 694, '철도를 그만둔 까닭은?', 38)}`), '#e6d9bd') },

    // 6. 그날 새벽 — 화물 홈, 바퀴를 보고 온 조수의 말없는 신호
    { cap: '1934년 2월 11일 새벽, 바퀴를 보고 온 조수 스기모토가 말없이 그을음을 닦았다.', dark: true, sfx: 'thud', svg: () => page(platform()) },

    // 7. 일요일마다 — 같은 커브, 전조등 속의 돼지
    { cap: '몇 주째 같은 커브에서 이상한 일이 잇따랐다. 철도원들은 사고 기록부를 다시 폈다.', dark: true, svg: () => page(curve()) },

    // 8. 남은 것들 — 재 구덩이의 털, 비어 있는 화환 칸, 같은 이정표
    { cap: '재 구덩이엔 옷가지 하나 없었다. 남은 건 이상한 흔적뿐.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/>
        ${[[330, 420, 'hair'], [800, 420, 'log'], [1270, 420, 'post']].map(([x, y, k]) => { const id = uid('lens'); return `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#${id})">${k === 'hair' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#3a3836"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${x - 190 + (i * 53) % 380}" cy="${y - 190 + (i * 97) % 380}" r="${6 + (i % 4) * 4}" fill="${i % 3 ? '#4d4a46' : '#26241f'}"/>`).join('')}
              <ellipse cx="${x}" cy="${y + 10}" rx="150" ry="110" fill="#8d877c"/>
              <g stroke="#141110" stroke-width="7" stroke-linecap="round" fill="none">${(() => { const r = rnd(41); return Array.from({ length: 15 }, () => { const a = (-30 - r() * 120) * Math.PI / 180, L = 90 + r() * 90, bx = x - 20 + (r() - 0.5) * 90, by = y + 40 + (r() - 0.5) * 60, ex = bx + Math.cos(a) * L, ey = by + Math.sin(a) * L, cx = (bx + ex) / 2 + (r() - 0.5) * 40, cy = (by + ey) / 2 + (r() - 0.5) * 40, fa = Math.atan2(ey - cy, ex - cx); return `<path d="M${n1(bx)} ${n1(by)}Q${n1(cx)} ${n1(cy)} ${n1(ex)} ${n1(ey)}"/><path d="M${n1(ex)} ${n1(ey)}l${n1(Math.cos(fa - 0.5) * 20)} ${n1(Math.sin(fa - 0.5) * 20)}M${n1(ex)} ${n1(ey)}l${n1(Math.cos(fa + 0.5) * 20)} ${n1(Math.sin(fa + 0.5) * 20)}" stroke-width="4"/>`; }).join(''); })()}</g>`
            : k === 'log' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#ece6d6"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${x - 200}" y="${y - 150 + i * 50}" width="400" height="2" fill="#b9ae95"/>`).join('')}<rect x="${x - 150}" y="${y - 200}" width="3" height="400" fill="#c98a7a"/>
              <g font-family="Nanum Pen Script" font-size="40" fill="${INK}"><text x="${x - 130}" y="${y - 60}">2월 11일 상행 화물 444</text><text x="${x - 130}" y="${y - 10}">화환 단 날 2월 11일</text><text x="${x - 130}" y="${y + 40}">내릴 날 __월 __일</text></g>
              <ellipse cx="${x + 30}" cy="${y + 28}" rx="110" ry="36" fill="none" stroke="${RED}" stroke-width="4"/>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#5f5a52"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${x - 196 + (i * 67) % 392}" cy="${y - 196 + (i * 41) % 392}" r="${5 + (i % 3) * 3}" fill="${i % 2 ? '#7d776d' : '#4a463f'}"/>`).join('')}
              <path d="M${x - 200} ${y + 130}L${x + 200} ${y + 60}V${y + 92}L${x - 200} ${y + 162}Z" fill="#3a3632"/><path d="M${x - 200} ${y + 124}L${x + 200} ${y + 54}V${y + 66}L${x - 200} ${y + 136}Z" fill="#a8a49c"/>
              <g filter="url(#sb-cut)"><path d="M${x - 70} ${y + 110}V${y - 120}L${x - 50} ${y - 150}H${x + 50}L${x + 70} ${y - 120}V${y + 80}Z" fill="#d6d1c5"/><path d="M${x - 70} ${y - 120}L${x - 50} ${y - 150}H${x + 50}L${x + 70} ${y - 120}Z" fill="#ece8dd"/></g>
              <text x="${x}" y="${y - 20}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="70" fill="${INK}">237</text>`}</g>`; }).join('')}
        <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="720">옷 대신, 굵고 뻣뻣한 털</text><text x="800" y="720">비어 있는 화환 칸</text><text x="1270" y="720">네 번 모두 이 이정표 앞</text></g>`, '#e6d9bd') },

    // 9. 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="670" y="340" width="260" height="200" fill="${PAPER}"/></g><circle cx="800" cy="350" r="12" fill="${RED}"/>
        ${loco(700, 476, 0.165)}<path d="M829 406V414" stroke="${INK}" stroke-width="2"/>
        <text x="800" y="522" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="32" fill="${INK}">444호</text>
        ${[[300, 230, '왜 늘 일요일 새벽,|같은 커브일까?', -4], [1300, 230, '왜 하필|444호일까?', 3], [300, 650, '돼지는 어떻게|선로까지 갔을까?', 2], [1300, 650, '노인은 해마다 오늘|어디로 향할까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 10. 탐정 — 학생인 나는 이야기 속 조역 가타야마가 된다
    { cap: '열차에 탄 나는 학생이다. 이야기에 들어가기 전에 노인의 승차권과 보따리를 살펴보자.', svg: () => page(coachInside(), TEAK) },

    // 11. 빈 진상 페이지
    { cap: '노인의 이야기는 여기서부터 두 해 전, 서리 내린 아침으로 돌아간다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['서리 내린 새벽', 'B읍의 커브', '별빛 잠복', '뒷골목의 가게', '3월 18일'].map((t, i) => { const x = 190 + i * 305; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="574" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];
  return SCENES;
});
