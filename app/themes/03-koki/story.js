// 〈봉인된 갱도〉 시작 그림책 — 1937년 4월 초, 무로우곶 끝 다키구치갱(바다 밑까지 뻗은 탄광). 인물·관계·그날 아침·남은 흔적·질문·사무원, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기·결말은 그리지 않는다(막장 어둠 속의 일, 탄차, 떨어지는 물, 그 뒤의 일은 보여 주지 않는다).
G.registerStory('03-koki', (K) => {
  const { INK, PAPER, GOLD, RED, rnd, page, HEAD } = K;
  const LIGHT = '#e9dfc8', FLAME = '#ffd27a', BULB = '#ffe0a6', CLAYW = '#7b5f45', CLAYD = '#b29d7e', IRON = '#3a3937', IROND = '#262524', CONC = '#6e6b64';
  const TIMBER = '#86663f', TIMBERD = '#5e4a33', BRASS = '#b08d4a', STRAW = '#d9cfa6', BAMBOO = '#9aa364', CHALK = '#e9e4d4', WARMW = '#f4c86a';
  const n3 = (v) => Math.round(v * 1000) / 1000;
  const mix = (a, b, t) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

  // ───────── 공통 정의(같은 내용이라 장마다 다시 넣어도 된다) ─────────
  const DEF = `<defs>
    <linearGradient id="sb-kk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2234"/><stop offset=".6" stop-color="#4c5269"/><stop offset="1" stop-color="#a39ea6"/></linearGradient>
    <linearGradient id="sb-kk-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d5678"/><stop offset="1" stop-color="#16213a"/></linearGradient>
    <linearGradient id="sb-kk-soot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b0a" stop-opacity=".9"/><stop offset=".55" stop-color="#0d0b0a" stop-opacity=".15"/><stop offset="1" stop-color="#0d0b0a" stop-opacity="0"/></linearGradient>
    <radialGradient id="sb-kk-blast"><stop offset="0" stop-color="#fffbe8"/><stop offset=".1" stop-color="#ffe08a"/><stop offset=".3" stop-color="#ff8a2a" stop-opacity=".85"/><stop offset=".62" stop-color="#9a3210" stop-opacity=".35"/><stop offset="1" stop-color="#4a1406" stop-opacity="0"/></radialGradient>
    <radialGradient id="sb-kk-bulb"><stop offset="0" stop-color="#ffe0a6" stop-opacity=".75"/><stop offset=".45" stop-color="#d9b46c" stop-opacity=".22"/><stop offset="1" stop-color="#d9b46c" stop-opacity="0"/></radialGradient>
    <filter id="sb-kk-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
    <pattern id="sb-kk-brick" width="64" height="32" patternUnits="userSpaceOnUse"><rect width="64" height="32" fill="#76402d"/><path d="M0 15.5H64M0 31.5H64M20 0V16M52 16V32" stroke="#4f2b1f" stroke-width="3"/></pattern>
    <pattern id="sb-kk-board" width="72" height="200" patternUnits="userSpaceOnUse"><rect width="72" height="200" fill="#7a5434"/><path d="M70.5 0V200" stroke="#5b412b" stroke-width="3"/><path d="M24 40q7 22 0 46M48 120q-6 18 0 38" stroke="#6a4529" stroke-width="2" fill="none"/></pattern>
    <pattern id="sb-kk-mat" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="18" height="18" fill="#b39a62"/><path d="M0 9H18" stroke="#8d7848" stroke-width="3"/></pattern>
    <pattern id="sb-kk-coal" width="120" height="90" patternUnits="userSpaceOnUse"><rect width="120" height="90" fill="#1a191d"/><path d="M0 30L40 22L70 34L120 26M0 72L30 64L80 76L120 68" stroke="#28272d" stroke-width="3" fill="none"/><path d="M50 40l18-6 10 14-20 6z" fill="#232228"/></pattern>
  </defs>`;

  // ───────── 사람: 옆모습 실루엣(발끝 0, 키 1, 오른쪽을 본다). 키트의 person 과 같은 그림자 ─────────
  const ST = [[[-.025, -.24], [-.04, 0]], [[.025, -.24], [.045, 0]]];
  const POSE = {
    stand: { hip: [0, -.47], sh: [0, -.8], hd: [.012, -.915], lg: ST, ar: [[[-.03, -.63], [-.02, -.46]], [[.035, -.63], [.05, -.46]]] },
    carry: { hip: [0, -.47], sh: [0, -.8], hd: [.012, -.915], lg: ST, ar: [[[-.03, -.63], [-.01, -.47]], [[.09, -.66], [.18, -.6]]] },
    raise: { hip: [0, -.47], sh: [.01, -.8], hd: [.025, -.915], lg: ST, ar: [[[-.03, -.63], [-.02, -.46]], [[.13, -.75], [.22, -.86]]] },
    run: { hip: [0, -.45], sh: [.11, -.76], hd: [.16, -.87], lg: [[[-.1, -.28], [-.27, -.14]], [[.16, -.29], [.14, -.01]]], ar: [[[0, -.6], [-.13, -.55]], [[.22, -.68], [.31, -.8]]] },
    kneel: { hip: [-.02, -.3], sh: [.08, -.6], hd: [.135, -.705], lg: [[[.08, -.04], [-.2, -.02]], [[.12, -.05], [-.15, -.01]]], ar: [[[.18, -.52], [.29, -.49]], [[.22, -.66], [.38, -.73]]] },
    push: { hip: [0, -.47], sh: [.1, -.77], hd: [.15, -.88], lg: [[[-.1, -.24], [-.22, 0]], [[.08, -.25], [.1, 0]]], ar: [[[.2, -.7], [.32, -.7]], [[.22, -.76], [.34, -.78]]] },
    trowel: { hip: [0, -.47], sh: [.03, -.8], hd: [.06, -.915], lg: [[[-.03, -.24], [-.06, 0]], [[.06, -.25], [.08, 0]]], ar: [[[.1, -.64], [.2, -.61]], [[.15, -.83], [.27, -.93]]] },
    sit: { hip: [0, -.27], sh: [.01, -.6], hd: [.025, -.715], lg: [[[.2, -.26], [.19, 0]], [[.22, -.27], [.23, 0]]], ar: [[[.06, -.44], [.16, -.33]], [[.08, -.45], [.19, -.32]]] },
    sitold: { hip: [0, -.27], sh: [.07, -.56], hd: [.13, -.655], lg: [[[.2, -.26], [.19, 0]], [[.22, -.27], [.23, 0]]], ar: [[[.1, -.42], [.17, -.31]], [[.12, -.43], [.2, -.3]]] },
    old: { hip: [0, -.45], sh: [.07, -.74], hd: [.13, -.835], lg: [[[-.01, -.22], [-.03, 0]], [[.04, -.23], [.06, 0]]], ar: [[[.06, -.58], [.1, -.44]], [[.1, -.58], [.15, -.45]]] },
  };
  const HAT = {
    cap: '<path d="M-.072 .005C-.08 -.065-.045 -.098 0 -.098C.048 -.098.078 -.066.074 -.012L.132 -.004C.12 .006.09 .008.07 .006Z"/>',
    flat: '<path d="M-.074 .0C-.076 -.06-.04 -.086 .004 -.086C.05 -.086.08 -.06.078 -.016L.12 -.01L.07 .004Z"/>',
    scarf: '<path d="M-.082 .034C-.095 -.072-.042 -.108 .006 -.106C.06 -.104.092 -.06.083 -.006Z"/><path d="M-.072 -.016L-.16 .01L-.15 .04L-.17 .07L-.064 .036Z"/>',
    band: '<path d="M-.062 -.034L-.13 -.064L-.116 -.03L-.134 .0L-.064 -.012Z"/><path d="M-.05 -.058l.014 -.036.018 .026.02 -.036.02 .026.02 -.03.014 .044Z"/>',
    peak: '<path d="M-.068 -.018L-.084 -.098L.082 -.108L.07 -.022Z"/><path d="M.04 -.03L.13 -.014C.115 -.002.08 .0.05 -.006Z"/>',
    police: '<path d="M-.068 -.018L-.08 -.1L.078 -.106L.07 -.022Z"/><path d="M.04 -.03L.13 -.014C.115 -.002.08 .0.05 -.006Z"/><circle cx=".035" cy="-.07" r=".016" fill="#c9a24f"/>',
    fedora: '<path d="M-.06 -.03C-.066 -.115-.036 -.125 .004 -.112C.044 -.125.072 -.115.064 -.03Z"/><ellipse cy="-.034" rx=".118" ry=".02"/>',
    school: '<path d="M-.068 -.022L-.072 -.096C-.02 -.108.04 -.106.072 -.092L.07 -.022Z"/><path d="M.035 -.028L.122 -.014C.108 -.002.076 -.002.046 -.008Z"/>',
    bun: '<circle cx="-.074" cy="-.034" r=".036"/>',
    fringe: '<path d="M-.07 .02C-.08 -.02-.07 -.05-.05 -.062L-.04 .03Z"/>',
  };
  function fig(o) {
    const { x, y, h, flip = false, color = INK, woman = false, pose = 'stand', hat = '', lamp = '', tool = '', coat = false } = o;
    const J = POSE[pose], f = flip ? -1 : 1;
    const [hx, hy] = J.hip, [sx, sy] = J.sh, [ex, ey] = J.hd;
    const dx = sx - hx, dy = sy - hy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const pt = (a, b) => `${n3(a)} ${n3(b)}`;
    const ws = woman ? .1 : .112, wh = coat ? .12 : woman ? .125 : .088, ext = coat ? .3 : woman ? .2 : .04;
    const torso = `<path d="M${pt(sx + nx * ws, sy + ny * ws)}Q${pt(sx + ux * .07, sy + uy * .07)} ${pt(sx - nx * ws, sy - ny * ws)}L${pt(hx - nx * wh - ux * ext, hy - ny * wh - uy * ext)}L${pt(hx + nx * wh - ux * ext, hy + ny * wh - uy * ext)}Z"/>`;
    const legs = J.lg.map(([k, ft]) => `<path d="M${pt(hx, hy)}L${pt(k[0], k[1])}L${pt(ft[0], ft[1])}"/>`).join('');
    const feet = J.lg.map(([, ft]) => `<ellipse cx="${n3(ft[0] + .024)}" cy="${n3(ft[1] - .01)}" rx=".052" ry=".024"/>`).join('');
    const arms = J.ar.map(([el, hd]) => `<path d="M${pt(sx, sy + .02)}L${pt(el[0], el[1])}L${pt(hd[0], hd[1])}"/>`).join('');
    const ang = n3(Math.atan2(ux, -uy) * 180 / Math.PI);
    const [ax, ay] = J.ar[1][1], [bx, by] = J.ar[0][1];
    let extra = '';
    if (lamp) extra += `<path d="M${pt(ax, ay)}v.03" fill="none" stroke="${color}" stroke-width=".01"/><path d="M${pt(ax - .016, ay + .03)}h.032l.008 .03h-.048Z"/><rect x="${n3(ax - .019)}" y="${n3(ay + .06)}" width=".038" height=".05" fill="${lamp === 'off' ? '#2b2d2e' : FLAME}"/><path d="M${pt(ax - .019, ay + .06)}v.05M${pt(ax + .019, ay + .06)}v.05" stroke="${color}" stroke-width=".008"/><rect x="${n3(ax - .025)}" y="${n3(ay + .108)}" width=".05" height=".045" rx=".008"/>`;
    if (tool === 'trowel') extra += `<path d="M${pt(ax, ay)}l.02 -.02M${pt(ax + .01, ay - .03)}l.08 -.03l-.01 .045Z" stroke="${color}" stroke-width=".014"/>`;
    if (tool === 'clay') extra += `<ellipse cx="${n3(bx + .01)}" cy="${n3(by - .01)}" rx=".04" ry=".028" fill="${CLAYW}"/>`;
    if (tool === 'book') extra += `<rect x="${n3(bx - .035)}" y="${n3(by - .05)}" width=".07" height=".09" fill="${LIGHT}" transform="rotate(-8 ${n3(bx)} ${n3(by)})"/>`;
    if (tool === 'saber') extra += `<path d="M${pt(hx - .05, hy - .02)}L${pt(hx - .2, hy + .27)}" fill="none" stroke="${color}" stroke-width=".016" stroke-linecap="round"/>`;
    const glow = lamp && lamp !== 'off' ? `<circle cx="${n3(x + f * ax * h)}" cy="${n3(y + (ay + .085) * h)}" r="${n3(h * .42)}" fill="url(#sb-lamp)" opacity=".75"/>` : '';
    return `${glow}<g transform="translate(${x} ${y}) scale(${f * h} ${h})" fill="${color}" stroke="none" filter="url(#sb-cut)">
      <g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${woman ? .085 : .09}">${legs}</g>${feet}${torso}
      <path d="M${pt(sx, sy)}L${pt(ex, ey + .03)}" stroke="${color}" stroke-width=".07"/><circle cx="${n3(ex)}" cy="${n3(ey)}" r=".07"/>
      <g transform="translate(${n3(ex)} ${n3(ey)}) rotate(${ang})">${(hat || '').split(' ').map((k) => HAT[k] || '').join('')}</g>
      <g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width=".058">${arms}</g>${extra}</g>`;
  }

  // ───────── 카메오 옆얼굴(200×240 상자, 오른쪽을 본다) ─────────
  const PF = {
    iwa: `<path d="M60 240C56 212 60 190 78 176L98 240Z"/><path d="${HEAD}"/><path d="M66 96C60 58 86 36 120 34C146 34 160 44 164 60L72 80Z"/><path d="M80 46l5-12 9 8 7-12 9 9 9-11 8 9 9-7 5 12Z"/><path d="M66 70L159 52L163 66L69 86Z" stroke="${LIGHT}" stroke-width="3"/><path d="M70 74L26 58L36 78L26 96L70 88Z"/>`,
    oshina: `<path d="${HEAD}"/><path d="M60 138C46 76 80 30 128 28C156 28 172 48 170 74C150 64 126 62 108 68C92 74 82 92 80 118L86 142Z"/><path d="M66 86L26 70L36 92L24 110L64 108Z"/><path d="M108 68C126 62 150 64 170 74" stroke="${LIGHT}" stroke-width="3" fill="none"/><path d="M96 198C112 212 126 226 134 240M116 192C132 206 146 222 154 240" stroke="${LIGHT}" stroke-width="3.5" fill="none"/>`,
    mine: `<path d="${HEAD}"/><path d="M62 102C56 56 90 30 126 30C152 30 168 46 170 70L202 80C198 90 180 92 168 88L64 106Z"/><path d="M66 98L168 84" stroke="${LIGHT}" stroke-width="3" fill="none"/><path d="M98 196C116 206 132 222 140 240" stroke="${LIGHT}" stroke-width="3.5" fill="none"/>`,
    parents: `<g transform="translate(-36 36) scale(.82)" fill="#4a3d33"><path d="${HEAD}"/><path d="M64 124C56 74 84 40 120 38C146 38 160 52 164 72C140 62 110 64 94 76C82 88 76 104 78 126Z"/><circle cx="64" cy="74" r="25"/><path d="M50 62L22 52" stroke="#4a3d33" stroke-width="6"/></g>
      <g transform="translate(60 44) scale(.8) rotate(6 120 140)"><path d="${HEAD}" stroke="${LIGHT}" stroke-width="9" paint-order="stroke"/><path d="M66 128C60 104 66 90 78 84L88 134Z"/><path d="M136 164C146 186 158 204 148 220C130 210 122 188 128 168Z"/></g>`,
    kantoku: `<path d="${HEAD}"/><path d="M64 98L58 42C92 26 140 28 168 42L166 90Z"/><path d="M64 90L166 82" stroke="${LIGHT}" stroke-width="3"/><path d="M150 86L200 98C192 106 172 106 158 100Z"/><path d="M156 134C164 138 178 138 184 133C181 144 168 147 157 141Z"/><path d="M116 184L152 190L162 204" stroke="${LIGHT}" stroke-width="3.5" fill="none"/>`,
    maru: `<path d="${HEAD}"/><path d="M66 120C58 72 86 36 124 34C150 34 166 50 166 70C144 58 112 58 96 72C84 82 78 100 80 122Z"/><path d="M98 52C112 46 130 44 146 46" stroke="${LIGHT}" stroke-width="2.5" fill="none"/><circle cx="150" cy="99" r="11" fill="none" stroke="${LIGHT}" stroke-width="3"/><path d="M139 99L102 101" stroke="${LIGHT}" stroke-width="2.5"/><path d="M134 184L162 196L146 212Z" fill="${LIGHT}"/>`,
    furui: `<path d="${HEAD}"/><path d="M62 94C60 56 92 40 126 40C152 40 168 54 170 72L192 78L168 86L64 100Z"/><path d="M80 182C108 198 140 200 174 188L178 208C142 222 104 218 76 200Z" fill="${STRAW}"/><path d="M128 200L132 214" stroke="#a89e80" stroke-width="3"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = `sb-kk-c${key}${cx}`, nw = Math.max(200, name.length * 27 + 44);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LIGHT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${n3(cx - 118 * s)} ${n3(cy - 112 * s)}) scale(${s})" fill="${INK}">${PF[key]}</g></g>
      <rect x="${cx - nw / 2}" y="${n3(cy + ry + 22)}" width="${nw}" height="44" rx="4" fill="${INK}"/><text x="${cx}" y="${n3(cy + ry + 53)}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="27" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${n3(cy + ry + 98 + i * 32)}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const tie2 = (x1, y1, x2, y2, label) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, w = label.length * 23 + 34; return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="4"/><rect x="${mx - w / 2}" y="${my - 23}" width="${w}" height="46" rx="23" fill="${INK}"/><text x="${mx}" y="${my + 8}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="23" fill="${PAPER}">${label}</text>`; };
  const doubt = (d, qx, qy, text, ty) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/><circle cx="${qx}" cy="${qy}" r="34" fill="${RED}"/><text x="${qx}" y="${qy + 15}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="42" fill="${PAPER}">?</text><text x="${qx}" y="${ty}" text-anchor="middle" font-family="Nanum Pen Script" font-size="40" fill="${RED}">${text}</text>`;
  const paperBg = `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>`;

  // ───────── 1장: 땅 위의 수직갱 탑과 바다 밑으로 뻗은 갱도(단면) ─────────
  function headframe(x, gy, top) {
    const H = gy - top - 20; let br = '';
    for (let i = 0; i < 5; i++) {
      const y1 = gy - H * i / 5, y2 = gy - H * (i + 1) / 5, w1 = 62 - 34 * i / 5, w2 = 62 - 34 * (i + 1) / 5;
      br += `M${n3(x - w1)} ${n3(y1)}L${n3(x + w2)} ${n3(y2)}M${n3(x + w1)} ${n3(y1)}L${n3(x - w2)} ${n3(y2)}M${n3(x - w2)} ${n3(y2)}H${n3(x + w2)}`;
    }
    return `<g filter="url(#sb-cut)"><path d="M${x - 62} ${gy}L${x - 28} ${top + 20}M${x + 62} ${gy}L${x + 28} ${top + 20}M${x - 8} ${top + 24}L${x - 196} ${gy}M${x - 16} ${top + 90}L${x - 160} ${gy}" stroke="${INK}" stroke-width="9" fill="none"/>
      <path d="${br}" stroke="${INK}" stroke-width="4" fill="none"/><rect x="${x - 48}" y="${top + 14}" width="96" height="13" fill="${INK}"/>
      <circle cx="${x}" cy="${top}" r="38" fill="none" stroke="${INK}" stroke-width="8"/>${[0, 45, 90, 135].map((a) => `<path d="M${x - 36} ${top}H${x + 36}" stroke="${INK}" stroke-width="3.5" transform="rotate(${a} ${x} ${top})"/>`).join('')}<circle cx="${x}" cy="${top}" r="8" fill="${INK}"/></g>`;
  }
  function surface() {
    const r = rnd(31), SX = 560, GY = 430;
    const LAND = 'M-10 430H1000L1036 474L1090 540L1300 574L1610 598V910H-10Z';
    const band = (b, t, c) => `<path d="M-10 ${b}L1610 ${b + 146}L1610 ${b + 146 + t}L-10 ${b + t}Z" fill="${c}"/>`;
    const lamps = [[640, 639], [760, 639], [880, 639], [690, 790], [820, 802], [980, 816], [1130, 830], [1290, 844], [1440, 858], [960, 776], [1060, 752], [1300, 806]];
    const houses = [[30, 70], [118, 64], [196, 60]].map(([hx, w]) => `<rect x="${hx}" y="${GY - 40}" width="${w}" height="40" fill="#2a2d38"/><path d="M${hx - 8} ${GY - 40}L${hx + w / 2} ${GY - 66}L${hx + w + 8} ${GY - 40}Z" fill="#20232c"/><path d="M${hx - 4} ${GY - 42}L${hx + w / 2} ${GY - 64}L${hx + w + 4} ${GY - 42}" stroke="#d8dbe2" stroke-width="4" fill="none"/><rect x="${hx + w / 2 - 8}" y="${GY - 28}" width="16" height="14" fill="${WARMW}"/>`).join('');
    return `${DEF}<rect width="1600" height="900" fill="url(#sb-kk-sky)"/>
      ${Array.from({ length: 50 }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(140 + r() * 280)}" r="${n3(1.6 + r() * 2.2)}" fill="#f3f1ec" opacity="${n3(.35 + r() * .5)}"/>`).join('')}
      <path d="M-10 432L-10 330L90 270L170 312L300 214L420 296L520 262L640 330L760 286L900 352L1010 432Z" fill="#5c6379"/>
      <path d="M300 214L268 242L290 238L304 250L322 238L348 248ZM90 270L64 288L88 286L102 294L120 286ZM760 286L734 304L756 302L770 310L790 302Z" fill="#d8dbe2"/>
      <path d="M-10 432L-10 372L120 344L240 374L360 352L470 386L600 376L760 398L900 404L1010 432Z" fill="#3c4152"/>
      <path d="M1000 430H1610V598L1300 574L1090 540L1036 474Z" fill="url(#sb-kk-sea)"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${1040 + i * 64} 436q14 -8 28 0" stroke="#9fb1c9" stroke-width="3" fill="none"/>`).join('')}
      ${[[1120, 480, 160], [1300, 520, 200], [1460, 500, 110]].map(([wx, wy, w]) => `<path d="M${wx} ${wy}h${w}" stroke="#7f95b4" stroke-width="3" opacity=".35"/>`).join('')}
      <clipPath id="sb-kk-land"><path d="${LAND}"/></clipPath><path d="${LAND}" fill="#2b2521"/>
      <g clip-path="url(#sb-kk-land)">${band(470, 40, '#352d27')}${band(560, 26, '#3d342c')}${band(632, 20, '#30302f')}${band(700, 56, '#131216')}${band(820, 30, '#3a312a')}</g>
      <path d="M-10 432C200 424 400 436 600 428S900 434 1002 430L1002 438L-10 440Z" fill="#cfd2d8"/>
      <path d="M856 432L930 356L1004 432Z" fill="#24262e"/><path d="M906 380L930 356L954 380Z" fill="#cfd2d8" opacity=".8"/>
      <g filter="url(#sb-cut)">${houses}</g>
      <g filter="url(#sb-cut)"><rect x="252" y="${GY - 90}" width="170" height="90" fill="#262a35"/><path d="M240 ${GY - 90}L337 ${GY - 132}L434 ${GY - 90}Z" fill="#1f222b"/><rect x="268" y="200" width="26" height="160" fill="#22252f"/>
        <rect x="290" y="${GY - 60}" width="22" height="26" fill="${WARMW}"/><rect x="350" y="${GY - 60}" width="22" height="26" fill="${WARMW}"/>
        <rect x="640" y="${GY - 76}" width="220" height="76" fill="#2a2d38"/><path d="M630 ${GY - 76}L700 ${GY - 106}L870 ${GY - 76}Z" fill="#20232c"/><rect x="670" y="${GY - 54}" width="18" height="22" fill="${WARMW}"/><rect x="780" y="${GY - 54}" width="18" height="22" fill="${WARMW}"/></g>
      <path d="M244 ${GY - 92}L337 ${GY - 131}L430 ${GY - 92}M634 ${GY - 78}L700 ${GY - 105}L866 ${GY - 78}" stroke="#d8dbe2" stroke-width="5" fill="none"/>
      ${[[281, 186, 18], [296, 160, 24], [320, 132, 30], [352, 110, 34], [392, 96, 36]].map(([cx, cy, cr]) => `<circle cx="${cx}" cy="${cy}" r="${cr}" fill="#5a5f6e" opacity=".75"/>`).join('')}
      <path d="M${SX - 36} 166L400 ${GY - 62}" stroke="${INK}" stroke-width="3"/>
      ${headframe(SX, GY, 170)}
      <rect x="${SX - 17}" y="${GY}" width="34" height="372" fill="#0b0a0c"/><path d="M${SX} 208V744" stroke="#4a4744" stroke-width="2.5"/>
      <path d="M${SX + 17} 776L1530 862V884L${SX + 17} 798Z M${SX + 17} 630H930V648H${SX + 17}Z M880 796L1100 738L1104 752L888 812Z M1210 826L1420 790L1424 804L1216 840Z" fill="#0b0a0c"/>
      ${Array.from({ length: 28 }, (_, i) => { const tx = 600 + i * 33; return `<path d="M${tx} ${n3(774 + (tx - 577) * .0901)}v24" stroke="#5e4a33" stroke-width="3"/>`; }).join('')}
      ${Array.from({ length: 10 }, (_, i) => `<path d="M${600 + i * 33} 628v22" stroke="#5e4a33" stroke-width="3"/>`).join('')}
      ${lamps.map(([lx, ly]) => `<circle cx="${lx}" cy="${ly}" r="22" fill="url(#sb-lamp)"/><circle cx="${lx}" cy="${ly}" r="3.5" fill="${FLAME}"/>`).join('')}
      <circle cx="${SX}" cy="764" r="40" fill="url(#sb-lamp)"/><rect x="${SX - 14}" y="742" width="28" height="44" fill="#2a2622"/><rect x="${SX - 8}" y="750" width="16" height="16" fill="${WARMW}"/>
      ${fig({ x: 700, y: 801, h: 34, lamp: 'on', pose: 'carry', hat: 'cap' })}${fig({ x: 1000, y: 829, h: 34, lamp: 'on', pose: 'carry', hat: 'cap', flip: true })}${fig({ x: 1360, y: 861, h: 34, lamp: 'on', pose: 'carry', hat: 'scarf', woman: true })}`;
  }

  // ───────── 4장: 정면에서 본 갱도, 깊은 곳의 불길 ─────────
  function blast() {
    const VX = 800, VY = 440, F = [.1, .16, .24, .34, .47, .64, .86, 1.16], r = rnd(7);
    let s = `${DEF}<rect width="1600" height="900" fill="#0b0908"/><circle cx="${VX}" cy="${VY}" r="640" fill="url(#sb-kk-blast)"/>
      <path d="M${VX - 40} ${VY + 40}L${VX + 40} ${VY + 40}L1610 910H-10Z" fill="#1a1412" opacity=".8"/>
      <path d="M${VX - 12} ${VY + 44}L470 910M${VX + 12} ${VY + 44}L1130 910" stroke="#8e8a84" stroke-width="7" opacity=".55"/>`;
    for (let i = 1; i < F.length; i++) { const f = F[i], yy = VY + 44 + 420 * f, hw = 12 + 330 * f; s += `<rect x="${n3(VX - hw)}" y="${n3(yy)}" width="${n3(hw * 2)}" height="${n3(10 + 18 * f)}" fill="#120e0c" opacity=".8"/>`; }
    // 불길(가장 먼 곳)
    const flame = (rad, c, seed) => { const q = rnd(seed); let p = ''; for (let k = 0; k < 22; k++) { const a = k / 22 * Math.PI * 2, rr = rad * (k % 2 ? .45 + q() * .2 : .8 + q() * .5); p += `${k ? 'L' : 'M'}${n3(VX + Math.cos(a) * rr)} ${n3(VY + Math.sin(a) * rr * .8)}`; } return `<path d="${p}Z" fill="${c}"/>`; };
    s += flame(190, '#ff8a2a', 3) + flame(120, FLAME, 5) + `<circle cx="${VX}" cy="${VY}" r="48" fill="#fffbe8"/>`;
    // 동바리 틀: 먼 것은 불빛에 붉게, 가까운 것은 검게
    for (let i = 0; i < F.length; i++) {
      const f = F[i], t = Math.pow(i / (F.length - 1), .7), col = mix('#8a4a22', '#0f0b09', t);
      const px = 560 * f, fy = VY + 460 * f, cy = VY - 340 * f, pw = Math.max(6, 50 * f), ch = Math.max(5, 54 * f);
      s += `<g fill="${col}"${i > 3 ? ' filter="url(#sb-cut)"' : ''}>
        <path d="M${n3(VX - px - pw / 2)} ${n3(fy)}L${n3(VX - px * .93 - pw / 2)} ${n3(cy)}H${n3(VX - px * .93 + pw / 2)}L${n3(VX - px + pw / 2)} ${n3(fy)}Z"/>
        <path d="M${n3(VX + px + pw / 2)} ${n3(fy)}L${n3(VX + px * .93 + pw / 2)} ${n3(cy)}H${n3(VX + px * .93 - pw / 2)}L${n3(VX + px - pw / 2)} ${n3(fy)}Z"/>
        <rect x="${n3(VX - px * 1.02)}" y="${n3(cy - ch)}" width="${n3(px * 2.04)}" height="${n3(ch)}"/>
        ${Array.from({ length: 9 }, (_, k) => `<rect x="${n3(VX - px + k * px * .225)}" y="${n3(cy - ch * 2.1)}" width="${n3(px * .2)}" height="${n3(ch * 1.15)}"/>`).join('')}</g>`;
    }
    // 연기와 불똥
    s += `<g filter="url(#sb-soft)" fill="#1e1715" opacity=".8">${[[560, 230, 80], [700, 180, 100], [880, 170, 110], [1050, 220, 90], [400, 160, 120], [1220, 140, 130], [260, 80, 130], [1400, 70, 120]].map(([cx, cy, cr]) => `<circle cx="${cx}" cy="${cy}" r="${cr}"/>`).join('')}</g>`;
    s += Array.from({ length: 34 }, () => { const a = r() * Math.PI * 2, d = 120 + r() * 520; return `<circle cx="${n3(VX + Math.cos(a) * d)}" cy="${n3(VY + Math.sin(a) * d * .7)}" r="${n3(2 + r() * 4)}" fill="${r() > .5 ? FLAME : '#ff8a2a'}" opacity="${n3(.5 + r() * .5)}"/>`; }).join('');
    s += `<circle cx="600" cy="640" r="330" fill="#ff8a2a" opacity=".16" filter="url(#sb-soft)"/>`;
    s += fig({ x: 600, y: 890, h: 440, woman: true, pose: 'run', hat: 'scarf', flip: true });
    return s;
  }

  // ───────── 5·6장: 옆에서 본 편반, 7번 방화문 ─────────
  function sealScene(st) {
    const FY = 770, DX0 = 1000, DX1 = 1200, DY0 = 440;
    let s = `${DEF}<rect width="1600" height="900" fill="#100e0d"/><rect y="150" width="1600" height="${FY - 150}" fill="url(#sb-kk-coal)"/><rect width="1600" height="150" fill="#2d2a28"/>
      <rect y="${FY}" width="1600" height="${900 - FY}" fill="#26231f"/>
      ${Array.from({ length: 33 }, (_, i) => `<rect x="${i * 50 - 10}" y="${FY + 26}" width="30" height="12" fill="#463728"/>`).join('')}<path d="M0 ${FY + 24}H1600" stroke="#8e8a84" stroke-width="6"/>
      <g filter="url(#sb-cut)">${Array.from({ length: 40 }, (_, i) => `<rect x="${i * 42}" y="112" width="38" height="40" fill="#4a3a28"/>`).join('')}<rect y="150" width="1600" height="36" fill="${TIMBERD}"/>
        ${[80, 340, 600, 1440].map((px) => `<rect x="${px - 19}" y="186" width="38" height="${FY - 186}" fill="${TIMBER}"/><rect x="${px - 19}" y="186" width="10" height="${FY - 186}" fill="#6b5236"/>`).join('')}</g>
      ${[340, 640].map((lx) => `<circle cx="${lx}" cy="290" r="320" fill="url(#sb-kk-bulb)"/><g filter="url(#sb-cut)"><path d="M${lx} 226v42" stroke="${INK}" stroke-width="4"/><circle cx="${lx}" cy="286" r="16" fill="#d9b46c"/><path d="M${lx - 16} 286h32M${lx} 270v32M${lx - 12} 274l24 24M${lx + 12} 274l-24 24" stroke="${INK}" stroke-width="2.5"/></g>`).join('')}
      <g filter="url(#sb-cut)"><rect x="860" y="150" width="480" height="${FY - 150}" fill="${CONC}"/><rect x="860" y="150" width="480" height="${FY - 150}" fill="#000" opacity=".12"/>
        <rect x="${DX0}" y="${DY0}" width="${DX1 - DX0}" height="${FY - DY0}" fill="${IRON}"/></g>
      <rect x="${DX0 + 12}" y="${DY0 + 12}" width="${DX1 - DX0 - 24}" height="${FY - DY0 - 12}" fill="none" stroke="${IROND}" stroke-width="5"/>
      ${[DY0 + 26, DY0 + 110, DY0 + 200, DY0 + 290].flatMap((ry) => [DX0 + 24, DX1 - 24].map((rx) => `<circle cx="${rx}" cy="${ry}" r="6" fill="${IROND}"/>`)).join('')}
      <g filter="url(#sb-cut)"><rect x="${DX0 - 22}" y="548" width="${DX1 - DX0 + 44}" height="20" fill="${IROND}"/><rect x="${DX0 + 20}" y="538" width="16" height="40" fill="#5a5856"/><rect x="${DX1 - 36}" y="538" width="16" height="40" fill="#5a5856"/></g>`;
    // 통풍관: 5장은 이어져 있고, 6장은 잘려 철사에 매달려 있다
    s += st.cut
      ? `<g filter="url(#sb-cut)"><rect x="0" y="196" width="760" height="30" fill="#4a4846"/><rect x="752" y="188" width="16" height="46" fill="${IROND}"/><rect x="842" y="196" width="40" height="30" fill="#4a4846"/></g><path d="M760 186V196" stroke="#8a8d90" stroke-width="2"/>`
      : `<g filter="url(#sb-cut)"><rect x="0" y="196" width="880" height="30" fill="#4a4846"/>${[200, 470, 740].map((fx) => `<rect x="${fx}" y="188" width="16" height="46" fill="${IROND}"/>`).join('')}</g>`;
    // 문틈: 불빛 → 바르는 중 / 마른 점토
    const edge = `M${DX0} ${FY}V${DY0}H${DX1}V${FY}`;
    if (st.glow) s += `<ellipse cx="1100" cy="790" rx="460" ry="70" fill="#ff7a2a" opacity=".35" filter="url(#sb-soft)"/><path d="${edge}" stroke="#ff7a2a" stroke-width="18" fill="none" filter="url(#sb-kk-blur)"/><path d="${edge}" stroke="${FLAME}" stroke-width="4" fill="none"/>`;
    const blobs = (from, to, c, seed) => { const q = rnd(seed); let o = ''; for (let k = 0; k <= 1; k += 0.05) { if (k < from || k > to) continue; const per = (FY - DY0) * 2 + (DX1 - DX0), d = k * per; let bx, by; if (d < FY - DY0) { bx = DX0; by = FY - d; } else if (d < FY - DY0 + DX1 - DX0) { bx = DX0 + d - (FY - DY0); by = DY0; } else { bx = DX1; by = DY0 + d - (FY - DY0) - (DX1 - DX0); } o += `<ellipse cx="${n3(bx + (q() - .5) * 8)}" cy="${n3(by + (q() - .5) * 8)}" rx="${n3(20 + q() * 10)}" ry="${n3(18 + q() * 10)}" fill="${c}"/>`; } return o; };
    if (st.wet) s += `<g filter="url(#sb-cut)">${blobs(0, .52, CLAYW, 4)}</g>`;
    if (st.dry) s += `<path d="${edge}" stroke="${CLAYD}" stroke-width="40" fill="none" stroke-linejoin="round" filter="url(#sb-cut)"/>${blobs(0, 1, CLAYD, 9)}
      <path d="M${DX0 - 6} 720l10 -18-6 -16M${DX0 + 4} 600l-12 -14 4 -18M${DX0 - 2} 480l12 -10M1060 ${DY0 - 4}l14 10 12 -8M1150 ${DY0 + 2}l-8 -12M${DX1 + 4} 520l-10 16 6 14M${DX1 - 4} 680l12 14" stroke="#8a7658" stroke-width="3" fill="none"/>`;
    return s + (st.people || '');
  }
  const basket = (x, y) => `<g filter="url(#sb-cut)"><path d="M${x - 50} ${y - 62}L${x + 50} ${y - 62}L${x + 40} ${y}L${x - 40} ${y}Z" fill="${BAMBOO}"/><path d="M${x - 46} ${y - 44}H${x + 46}M${x - 43} ${y - 24}H${x + 43}" stroke="#6f7a44" stroke-width="4"/><ellipse cx="${x}" cy="${y - 64}" rx="46" ry="16" fill="${CLAYW}"/></g>`;
  const matBody = (x, y, w) => `<g filter="url(#sb-cut)"><path d="M${x} ${y}C${x + 6} ${y - 56} ${x + w * .25} ${y - 70} ${x + w * .45} ${y - 60}C${x + w * .65} ${y - 52} ${x + w * .85} ${y - 72} ${x + w} ${y - 40}L${x + w + 8} ${y}Z" fill="url(#sb-kk-mat)"/><path d="M${x + w * .12} ${y - 34}L${x + w * .9} ${y - 38}" stroke="#8d7848" stroke-width="5" fill="none"/></g>`;
  const lump = (x, y, s, seed) => { const q = rnd(seed); let p = ''; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, rr = s * (.7 + q() * .4); p += `${k ? 'L' : 'M'}${n3(x + Math.cos(a) * rr)} ${n3(y + Math.sin(a) * rr * .75)}`; } return `<path d="${p}Z" fill="#17161a" filter="url(#sb-cut)"/><path d="M${n3(x - s * .3)} ${n3(y - s * .3)}l${n3(s * .4)} ${n3(-s * .12)}l${n3(s * .12)} ${n3(s * .3)}Z" fill="#3b3c47"/>`; };
  function shimenawa(x1, x2, y) {
    const mid = (x1 + x2) / 2;
    let shide = ''; for (let k = 1; k < 7; k++) { const t = k / 7, sx = x1 + (x2 - x1) * t, sy = y + 4 * 46 * t * (1 - t); shide += `<path d="M${n3(sx - 8)} ${n3(sy)}h16v16h12v18h-12v-4h-16v18h12v18h-16v-18h-12v-18h16v-4h-12v-14h12Z" fill="#f3efe4"/>`; }
    return `<g filter="url(#sb-cut)"><rect x="${x1 - 7}" y="${y - 30}" width="14" height="${800 - y + 30}" fill="${BAMBOO}"/><rect x="${x2 - 7}" y="${y - 30}" width="14" height="${800 - y + 30}" fill="${BAMBOO}"/>
      <path d="M${x1} ${y}Q${mid} ${y + 92} ${x2} ${y}" stroke="${STRAW}" stroke-width="12" fill="none"/><path d="M${x1} ${y}Q${mid} ${y + 92} ${x2} ${y}" stroke="#a89e80" stroke-width="12" stroke-dasharray="6 14" fill="none"/>${shide}</g>`;
  }

  // ───────── 7장: 돋보기 속 흔적 ─────────
  function lens(x, y, i, inner, label) {
    return `<g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
      <clipPath id="sb-kk-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath><g clip-path="url(#sb-kk-lens${i})">${inner}</g>
      <text x="${x}" y="${y + 300}" text-anchor="middle" font-family="Nanum Pen Script" font-size="42" fill="${INK}">${label}</text>`;
  }
  const traceSeal = (x, y) => `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${CONC}"/><rect x="${x - 200}" y="${y - 200}" width="250" height="400" fill="${IRON}"/>
    ${[-150, -40, 70].map((ry) => `<circle cx="${x - 130}" cy="${y + ry}" r="11" fill="${IROND}"/><circle cx="${x - 134}" cy="${y + ry - 4}" r="4" fill="#5a5856"/>`).join('')}
    <path d="M${x + 50} ${y - 210}C${x + 20} ${y - 120} ${x + 70} ${y - 40} ${x + 40} ${y + 40}S${x + 70} ${y + 160} ${x + 44} ${y + 210}" stroke="${CLAYD}" stroke-width="120" fill="none"/>
    <path d="M${x + 30} ${y - 150}l22 26-8 30 26 18M${x + 60} ${y - 30}l-20 22 14 26M${x + 20} ${y + 60}l28 14 4 34-18 20M${x + 70} ${y + 140}l-24 16" stroke="#8a7658" stroke-width="5" fill="none"/>
    <rect x="${x - 210}" y="${y + 70}" width="320" height="34" fill="${IROND}"/><rect x="${x - 30}" y="${y + 56}" width="24" height="62" fill="#5a5856"/>`;
  const traceCoal = (x, y) => { const q = rnd(12); return `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#26231f"/>${Array.from({ length: 40 }, () => `<circle cx="${n3(x - 190 + q() * 380)}" cy="${n3(y - 190 + q() * 380)}" r="${n3(2 + q() * 4)}" fill="#34302a"/>`).join('')}
    <path d="M${x - 110} ${y + 30}L${x - 70} ${y - 80}L${x + 20} ${y - 110}L${x + 110} ${y - 60}L${x + 130} ${y + 40}L${x + 60} ${y + 100}L${x - 60} ${y + 96}Z" fill="#17161a" filter="url(#sb-cut)"/>
    <path d="M${x - 70} ${y - 80}L${x + 20} ${y - 110}L${x + 10} ${y - 20}Z" fill="#2c2b33"/><path d="M${x + 20} ${y - 110}L${x + 110} ${y - 60}L${x + 10} ${y - 20}Z" fill="#3b3c47"/><path d="M${x + 110} ${y - 60}L${x + 130} ${y + 40}L${x + 10} ${y - 20}Z" fill="#222127"/>
    <path d="M${x + 96} ${y + 4}C${x + 120} ${y + 20} ${x + 112} ${y + 60} ${x + 80} ${y + 74}C${x + 70} ${y + 50} ${x + 86} ${y + 30} ${x + 96} ${y + 4}Z" fill="#6a1d1a" opacity=".85"/>
    ${lump(x - 120, y + 140, 22, 3)}${lump(x + 150, y + 150, 16, 5)}`; };
  const traceLamp = (x, y) => `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#1e1c19"/><ellipse cx="${x - 120}" cy="${y - 150}" rx="190" ry="150" fill="#5e3a20"/><path d="M${x - 300} ${y - 90}Q${x - 120} ${y - 40} ${x + 60} ${y - 110}" stroke="#8a6a3a" stroke-width="16" fill="none"/>
    <ellipse cx="${x + 30}" cy="${y + 130}" rx="150" ry="22" fill="#14120f" opacity=".7"/>
    <g transform="translate(${x + 20} ${y + 40}) rotate(-62)" filter="url(#sb-cut)"><rect x="-46" y="40" width="92" height="74" rx="10" fill="${BRASS}"/><rect x="-26" y="62" width="52" height="22" fill="#86693a"/>
      <rect x="-38" y="-30" width="76" height="72" fill="#2b2d2e"/><path d="M-38 -30v72M-13 -30v72M12 -30v72M38 -30v72" stroke="#86693a" stroke-width="7"/><path d="M-30 30Q0 10 30 34" stroke="#0e0d0c" stroke-width="12" fill="none" opacity=".7"/>
      <path d="M-34 -30L-26 -110H26L34 -30Z" fill="#8a8d90"/><path d="M-30 -50H30M-28 -70H28M-27 -90H27" stroke="#5a5d60" stroke-width="4"/><path d="M-30 -110H30L18 -132H-18Z" fill="${BRASS}"/><circle cx="0" cy="-148" r="16" fill="none" stroke="${BRASS}" stroke-width="7"/></g>`;

  // ───────── 8장: 갱내 사무소 ─────────
  function office() {
    const chalk = (x, y, t) => `<text x="${x}" y="${y}" font-family="Nanum Pen Script" font-size="36" fill="${CHALK}" opacity=".9">${t}</text>`;
    const bench = `<g filter="url(#sb-cut)"><rect x="50" y="690" width="480" height="18" fill="#4a3424"/><rect x="70" y="706" width="16" height="74" fill="#4a3424"/><rect x="494" y="706" width="16" height="74" fill="#4a3424"/></g>`;
    const desk = `<g filter="url(#sb-cut)"><rect x="700" y="630" width="390" height="24" fill="#4a3424"/><rect x="716" y="654" width="358" height="126" fill="#5b412b"/><rect x="740" y="676" width="140" height="10" fill="#4a3424"/></g>
      <g filter="url(#sb-cut)"><rect x="820" y="596" width="150" height="34" fill="#3b2a1c"/><rect x="826" y="602" width="138" height="22" fill="#6a4529"/>${Array.from({ length: 13 }, (_, k) => `<path d="M${833 + k * 10.5} 602v22" stroke="#3b2a1c" stroke-width="1.6"/><circle cx="${833 + k * 10.5}" cy="${k % 3 ? 617 : 607}" r="4" fill="#1b1512"/>`).join('')}<path d="M826 611H964" stroke="#3b2a1c" stroke-width="2.5"/></g>`;
    return `${DEF}<rect width="1600" height="900" fill="url(#sb-kk-board)"/><rect width="1600" height="108" fill="#3e2c1e"/><rect y="560" width="1600" height="14" fill="#5b412b"/><rect y="780" width="1600" height="120" fill="#6a5038"/>
      <path d="M0 790H1600M0 830H1600M0 870H1600" stroke="#5a4230" stroke-width="3"/>
      <circle cx="800" cy="230" r="520" fill="url(#sb-lamp)" opacity=".42"/>
      <g filter="url(#sb-cut)"><rect x="440" y="186" width="660" height="300" fill="#5b412b"/></g><rect x="456" y="202" width="628" height="268" fill="#24302a"/>
      <path d="M740 222V452M486 286H1054" stroke="${CHALK}" stroke-width="2.5" opacity=".55"/>
      ${chalk(490, 262, '좌편반 7번 막장')}${chalk(490, 332, '10시 발화')}${chalk(490, 382, '10시 30분 봉인')}${chalk(490, 432, '마루야마 ?  후루이 ?')}
      ${chalk(770, 332, '이와타로 ?')}${chalk(940, 332, '오시나 ?')}${chalk(770, 400, '아버지 ?')}${chalk(940, 400, '어머니 ?')}
      <g filter="url(#sb-cut)"><circle cx="1180" cy="250" r="46" fill="#3e2c1e"/><circle cx="1180" cy="250" r="38" fill="${LIGHT}"/></g><path d="M1180 250V222M1180 250L1200 262" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M800 108V172" stroke="${INK}" stroke-width="4"/><path d="M764 200Q800 160 836 200Z" fill="#e8e4d8" filter="url(#sb-cut)"/><circle cx="800" cy="206" r="11" fill="${BULB}"/>
      <rect x="1210" y="230" width="250" height="560" fill="#1c1512"/><circle cx="1335" cy="560" r="230" fill="url(#sb-lamp)" opacity=".45"/>
      ${fig({ x: 1330, y: 790, h: 390, flip: true, hat: 'fedora', coat: true, pose: 'carry', lamp: 'on' })}
      <g filter="url(#sb-cut)"><path d="M1196 230H1474V790H1460V244H1210V790H1196Z" fill="#3e2c1e"/><path d="M1460 244L1560 214V816L1460 790Z" fill="#4a3424"/></g><path d="M1474 262L1546 240V500L1474 510ZM1474 530L1546 522V790L1474 780Z" fill="#c9d3d6" opacity=".35"/>
      ${fig({ x: 905, y: 780, h: 330, flip: true, pose: 'stand' })}${desk}
      ${bench}${fig({ x: 110, y: 780, h: 300, pose: 'sitold', hat: 'fringe' })}${fig({ x: 215, y: 780, h: 285, pose: 'sitold', hat: 'bun', woman: true })}${fig({ x: 325, y: 780, h: 300, pose: 'sit', hat: 'scarf', woman: true })}${fig({ x: 440, y: 780, h: 330, pose: 'sit', hat: 'band' })}
      ${fig({ x: 610, y: 784, h: 340, flip: true, hat: 'police', tool: 'saber' })}`;
  }

  // ───────── 10장: 권양장(수직갱 바닥)과 감시소 ─────────
  function landing() {
    const rack = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) { const lx = 1070 + j * 40, ly = 452 + i * 66, empty = (i === 0 && j === 4) || (i === 1 && j === 1) || (i === 2 && j === 5) || (i === 2 && j === 6); rack.push(`<path d="M${lx} ${ly - 12}v10" stroke="#2a201a" stroke-width="3"/>` + (empty ? '' : `<rect x="${lx - 8}" y="${ly - 2}" width="16" height="10" fill="#3a3937"/><rect x="${lx - 7}" y="${ly + 8}" width="14" height="16" fill="#5a5856"/><rect x="${lx - 9}" y="${ly + 24}" width="18" height="14" rx="3" fill="${BRASS}"/>`)); }
    const bracket = (bx, by) => `<circle cx="${bx}" cy="${by + 20}" r="300" fill="url(#sb-lamp)" opacity=".55"/><g filter="url(#sb-cut)"><path d="M${bx} ${by - 40}v30" stroke="${INK}" stroke-width="6"/><path d="M${bx - 34} ${by + 10}L${bx - 12} ${by - 14}H${bx + 12}L${bx + 34} ${by + 10}Z" fill="#3e5a4a"/></g><circle cx="${bx}" cy="${by + 14}" r="10" fill="${BULB}"/>`;
    return `${DEF}<rect width="1600" height="900" fill="url(#sb-kk-brick)"/><rect width="1600" height="900" fill="url(#sb-kk-soot)"/>
      <path d="M0 0H1600V440C1600 220 1250 140 800 140C350 140 0 220 0 440Z" fill="#0f0d0c"/><path d="M0 440C0 220 350 140 800 140C1250 140 1600 220 1600 440" fill="none" stroke="#553226" stroke-width="28"/>
      ${bracket(660, 300)}${bracket(1470, 320)}
      <rect y="790" width="1600" height="110" fill="#3a3631"/>
      <g filter="url(#sb-cut)"><rect x="110" y="236" width="440" height="556" fill="#55524c"/></g><rect x="150" y="256" width="360" height="534" fill="#0b0a0c"/>
      <path d="M180 256v120M478 256v160" stroke="#9fb1c9" stroke-width="2" opacity=".35"/>
      <path d="M280 256V396M380 256V396" stroke="#8a8d90" stroke-width="3"/>
      <circle cx="330" cy="600" r="210" fill="url(#sb-lamp)" opacity=".5"/>
      <g filter="url(#sb-cut)"><rect x="186" y="396" width="288" height="16" fill="#5a5856"/><rect x="186" y="396" width="14" height="394" fill="#5a5856"/><rect x="460" y="396" width="14" height="394" fill="#5a5856"/><rect x="186" y="776" width="288" height="14" fill="#5a5856"/></g>
      <rect x="200" y="412" width="260" height="364" fill="${WARMW}" opacity=".16"/>
      ${Array.from({ length: 11 }, (_, k) => `<rect x="${206 + k * 23}" y="420" width="5" height="356" fill="#8a8d90"/>`).join('')}<path d="M200 520H460M200 680H460" stroke="#8a8d90" stroke-width="5"/>
      <g filter="url(#sb-cut)"><rect x="566" y="380" width="70" height="140" fill="#7b5a3c"/><circle cx="601" cy="414" r="22" fill="${BRASS}"/><path d="M601 436V560" stroke="${INK}" stroke-width="3"/><rect x="596" y="556" width="10" height="16" fill="${INK}"/></g>
      <circle cx="850" cy="560" r="260" fill="url(#sb-lamp)" opacity=".55"/>
      <g filter="url(#sb-cut)"><rect x="700" y="440" width="300" height="350" fill="url(#sb-kk-board)"/><path d="M676 452L1024 412L1024 436L676 470Z" fill="#4a3424"/></g>
      <rect x="732" y="500" width="236" height="110" fill="${WARMW}"/>
      <g fill="${INK}"><circle cx="905" cy="560" r="20"/><path d="M872 612C874 590 888 582 905 582C922 582 936 590 938 612Z"/><path d="M884 552C886 532 924 530 926 552L938 556L884 558Z"/></g>
      <path d="M732 500H968V610H732ZM850 500V610" stroke="#5b412b" stroke-width="8" fill="none"/><rect x="722" y="608" width="256" height="16" fill="#5b412b"/>
      <path d="M752 606L800 596L848 606L800 612Z" fill="#ece6d6"/><path d="M800 596V612" stroke="#8a7658" stroke-width="2"/>
      <g filter="url(#sb-cut)"><rect x="1046" y="420" width="290" height="226" fill="#6a4529"/></g>${rack.join('')}
      <path d="M260 790L150 900M400 790L510 900" stroke="#8e8a84" stroke-width="7"/>${[810, 840, 875].map((ry, k) => `<rect x="${250 - k * 40}" y="${ry}" width="${160 + k * 80}" height="10" fill="#463728"/>`).join('')}
      ${fig({ x: 1390, y: 888, h: 480, flip: true, hat: 'school', pose: 'carry', lamp: 'on', tool: 'book' })}`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    { cap: '1937년 4월 초, 무로우곶 끝 다키구치갱. 갱도는 바다 밑까지 뻗어 있었다.', svg: () => page(surface()) },
    { cap: '채탄부 미네키치와 탄차를 미는 아내 오시나. 피붙이들도 같은 갱에서 일했다.', svg: () => page(`${DEF}${paperBg}
        ${tie2(356, 330, 524, 330, '남매')}${tie2(716, 330, 884, 330, '부부')}${tie2(1076, 330, 1244, 330, '부모와 아들')}
        ${cam(260, 330, 'iwa', '이와타로', '오시나의 오빠|하나뿐인 혈육', .92)}
        ${cam(620, 330, 'oshina', '오시나', '탄차를 미는 운반부|미네키치의 아내', .92)}
        ${cam(980, 330, 'mine', '미네키치', '좌편반 7번 막장의|채탄부', .92)}
        ${cam(1340, 330, 'parents', '미네키치의 부모', '옆 8번 막장의|늙은 채탄부 부부', .92)}
        ${doubt('M620 600Q620 680 520 712', 490, 722, '그날 아침, 막장에서 무슨 일이?', 800)}`, '#e6d9bd') },
    { cap: '갱을 맡은 사람들. 불이 나면 철문을 닫아 봉하는 것이 그들의 일이었다.', svg: () => page(`${DEF}${paperBg}
        ${cam(230, 320, 'kantoku', '아사카와 감독', '갱 안의 일을|도맡은 감독', .9)}
        ${cam(560, 320, 'maru', '마루야마 기사', '불난 갱의|가스를 재는 기사', .9)}
        ${cam(890, 320, 'furui', '후루이 공수', '철문 틈에|점토를 바르는 공수', .9)}
        <path d="M120 640V666H1000V640" stroke="${INK}" stroke-width="4" fill="none"/><rect x="380" y="644" width="360" height="46" rx="4" fill="${INK}"/><text x="560" y="676" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="25" fill="${PAPER}">7번 철문을 봉한 사람들</text>
        <ellipse cx="1330" cy="566" rx="200" ry="14" fill="#c9b892"/>
        ${fig({ x: 1190, y: 566, h: 200, pose: 'old', hat: 'fringe', flip: true })}${fig({ x: 1270, y: 566, h: 184, pose: 'old', hat: 'bun', woman: true, flip: true })}${fig({ x: 1370, y: 566, h: 236, hat: 'band', flip: true })}${fig({ x: 1460, y: 566, h: 206, hat: 'scarf', woman: true, flip: true })}
        <rect x="1180" y="590" width="300" height="46" rx="4" fill="${INK}"/><text x="1330" y="622" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="25" fill="${PAPER}">미네키치의 피붙이 넷</text>
        ${doubt('M1330 640Q1300 740 1000 690', 1180, 716, '문을 닫은 이들을 원망했을까?', 792)}`, '#e6d9bd') },
    { cap: '10시 무렵, 7번 막장 깊은 곳에서 불길이 터졌다. 오시나만 빠져나왔다.', dark: true, sfx: 'thud', svg: () => page(blast(), '#0b0908') },
    { cap: '"그이가 아직 안에 있어요!" 그러나 철문은 닫히고, 틈마다 점토가 발렸다.', dark: true, svg: () => page(sealScene({ glow: true, wet: true,
        people: basket(1400, 770) + fig({ x: 950, y: 772, h: 320, pose: 'trowel', hat: 'flat', tool: 'trowel' }) + fig({ x: 1290, y: 772, h: 330, pose: 'push', hat: 'peak', flip: true }) + fig({ x: 700, y: 772, h: 300, pose: 'kneel', hat: 'scarf', woman: true }) }), '#100e0d') },
    { cap: '봉인은 그대로인데, 그 앞에서 마루야마 기사와 후루이 공수가 잇달아 죽었다.', dark: true, sfx: 'thud', svg: () => page(sealScene({ dry: true, cut: true,
        people: `<text x="1100" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="240" fill="${LIGHT}" opacity=".16">?</text>
          ${matBody(690, 776, 230)}${matBody(1330, 776, 210)}
          <g filter="url(#sb-cut)"><g transform="rotate(-78 960 770)"><rect x="910" y="740" width="100" height="16" fill="${TIMBER}"/><rect x="918" y="756" width="12" height="60" fill="${TIMBER}"/><rect x="990" y="756" width="12" height="60" fill="${TIMBER}"/></g></g>
          <g filter="url(#sb-cut)"><rect x="1210" y="746" width="80" height="24" fill="#5b412b" transform="rotate(14 1250 758)"/><rect x="1222" y="712" width="18" height="36" fill="#9fb3b8" opacity=".8" transform="rotate(14 1250 758)"/><rect x="1252" y="722" width="18" height="30" fill="#9fb3b8" opacity=".8" transform="rotate(14 1250 758)"/></g>
          ${lump(940, 760, 20, 2)}${lump(1180, 764, 26, 6)}
          ${shimenawa(650, 1560, 560)}
          ${fig({ x: 230, y: 772, h: 330, hat: 'police', tool: 'saber' })}${fig({ x: 380, y: 772, h: 320, pose: 'raise', lamp: 'on' })}` }), '#100e0d') },
    { cap: '봉인은 손대지 않은 그대로였다. 대신 이상한 것들이 남았다.', svg: () => page(`${DEF}<rect width="1600" height="900" fill="#e6d9bd"/>
        ${lens(330, 410, 0, traceSeal(330, 410), '한 번도 뜯기지 않은 봉인')}${lens(800, 410, 1, traceCoal(800, 410), '철문 앞에 떨어진 석탄 덩이')}${lens(1270, 410, 2, traceLamp(1270, 410), '봉인 밖에 굴러 있던 꺼진 등')}`, '#e6d9bd') },
    { cap: '계장은 미네키치의 피붙이 넷을 의심했다. 다테야마갱의 기쿠치 기사도 불려 왔다.', svg: () => page(office(), '#7a5434') },
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="330" width="240" height="210" fill="${CONC}"/></g><rect x="740" y="380" width="120" height="160" fill="${IRON}"/><path d="M740 540V380H860V540" stroke="${CLAYD}" stroke-width="16" fill="none" stroke-linejoin="round"/><rect x="726" y="452" width="148" height="12" fill="${IROND}"/>
        <circle cx="800" cy="340" r="12" fill="${RED}"/>
        <text x="800" y="584" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">7번 철문</text>
        ${[[300, 230, '봉인은 그대로인데|누가 철문 앞에서?', -4], [1300, 230, '왜 하필|기사와 공수를?', 3], [300, 650, '7번 막장의 불은|어떻게 났을까?', 2], [1300, 650, '봉인 밖의 꺼진 등은|누구의 것일까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 200}" y="${y - 100}" width="400" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="50" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },
    { cap: '갱내 사무소의 젊은 사무원. 먼저 권양장 감시소에서 입갱부와 안전등부터 살펴보자.', svg: () => page(landing(), '#3a3631') },
    { cap: '이 책엔 아직 빈 페이지가 네 장 있다. 사건을 풀 때마다 한 장씩 채워진다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#1f1915"/>
        ${['7번 막장의 불', '철문 앞의 죽음', '봉인 너머', '마지막 신호'].map((t, i) => { const x = 320 + i * 320; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="572" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#1f1915') },
  ];

  return SCENES;
});

// ───────── 진상 페이지: 장을 끝낼 때마다 위 그림책 끝의 빈 페이지를 한 장씩 채운다(G.registerTruth, js/storybook.js) ─────────
// 장 0 「7번 막장의 불」(방 1~2) · 장 1 「철문 앞의 죽음」(방 3~5) · 장 2 「봉인 너머」(방 6~7) · 장 3 「마지막 신호」(방 8~9와 엔딩).
// 그 장까지 풀어낸 것만 그린다. 어둠 속 사내의 얼굴·모자·이름은 장 3 전에는 넣지 않는다(장 0의 사내는 맨머리 검은 그림자).
G.registerTruth('03-koki', (K) => {
  const { INK, GOLD, RED, rnd, page } = K;
  const LIGHT = '#e9dfc8', FLAME = '#ffd27a', CLAYW = '#7b5f45', CLAYD = '#b29d7e', IRON = '#3a3937', IROND = '#262524', CONC = '#6e6b64';
  const TIMBER = '#86663f', TIMBERD = '#5e4a33', BRASS = '#b08d4a', STRAW = '#d9cfa6', BAMBOO = '#9aa364', COAL = '#17161a';
  const n3 = (v) => Math.round(v * 1000) / 1000;
  const PEN = 'Nanum Pen Script, Gowun Dodum, cursive';
  // 손글씨 메모(줄은 | 로 나눔). 어두운 그림이 많아 기본은 밝은 글씨에 먹 테두리
  const pen = (x, y, t, o = {}) => {
    const { c = LIGHT, size = 44, r = -3, anchor = 'middle', halo = true } = o;
    const h = halo ? ` stroke="${INK}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"` : '';
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${PEN}" font-size="${size}" fill="${c}"${h} transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? n3(size * 1.08) : 0}">${l}</tspan>`).join('')}</text>`;
  };
  // 휘어진 화살표. 끝(x2, y2)이 가리키는 곳
  const arrow = (x1, y1, x2, y2, o = {}) => {
    const { c = LIGHT, bend = 0.2, w = 5, halo = true, ctrl } = o;
    const [cx, cy] = ctrl || [(x1 + x2) / 2 - (y2 - y1) * bend, (y1 + y2) / 2 + (x2 - x1) * bend];
    const a = Math.atan2(y2 - cy, x2 - cx), L = 24;
    const d = `M${n3(x1)} ${n3(y1)}Q${n3(cx)} ${n3(cy)} ${n3(x2)} ${n3(y2)}`;
    const hd = `M${n3(x2 - L * Math.cos(a - 0.5))} ${n3(y2 - L * Math.sin(a - 0.5))}L${n3(x2)} ${n3(y2)}L${n3(x2 - L * Math.cos(a + 0.5))} ${n3(y2 - L * Math.sin(a + 0.5))}`;
    const one = (col, sw) => `<g stroke="${col}" stroke-width="${sw}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/><path d="${hd}"/></g>`;
    return (halo ? one(INK, w + 6) : '') + one(c, w);
  };
  const burst = (x, y, r) => { let p = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, rr = i % 2 ? r * 0.42 : r; p += `${i ? 'L' : 'M'}${n3(x + Math.cos(a) * rr)} ${n3(y + Math.sin(a) * rr)}`; } return `<path d="${p}Z" fill="#fff4d6"/><path d="${p}Z" fill="#f08a3a" transform="translate(${x} ${y}) scale(.55) translate(${-x} ${-y})"/>`; };

  // ───────── 사람: 위 그림책의 옆모습 실루엣 그대로(발끝 0, 키 1, 오른쪽을 본다) ─────────
  const ST = [[[-.025, -.24], [-.04, 0]], [[.025, -.24], [.045, 0]]];
  const POSE = {
    stand: { hip: [0, -.47], sh: [0, -.8], hd: [.012, -.915], lg: ST, ar: [[[-.03, -.63], [-.02, -.46]], [[.035, -.63], [.05, -.46]]] },
    carry: { hip: [0, -.47], sh: [0, -.8], hd: [.012, -.915], lg: ST, ar: [[[-.03, -.63], [-.01, -.47]], [[.09, -.66], [.18, -.6]]] },
    raise: { hip: [0, -.47], sh: [.01, -.8], hd: [.025, -.915], lg: ST, ar: [[[-.03, -.63], [-.02, -.46]], [[.13, -.75], [.22, -.86]]] },
    kneel: { hip: [-.02, -.3], sh: [.08, -.6], hd: [.135, -.705], lg: [[[.08, -.04], [-.2, -.02]], [[.12, -.05], [-.15, -.01]]], ar: [[[.18, -.52], [.29, -.49]], [[.22, -.66], [.38, -.73]]] },
    push: { hip: [0, -.47], sh: [.1, -.77], hd: [.15, -.88], lg: [[[-.1, -.24], [-.22, 0]], [[.08, -.25], [.1, 0]]], ar: [[[.2, -.7], [.32, -.7]], [[.22, -.76], [.34, -.78]]] },
  };
  const HAT = {
    scarf: '<path d="M-.082 .034C-.095 -.072-.042 -.108 .006 -.106C.06 -.104.092 -.06.083 -.006Z"/><path d="M-.072 -.016L-.16 .01L-.15 .04L-.17 .07L-.064 .036Z"/>',
    peak: '<path d="M-.068 -.018L-.084 -.098L.082 -.108L.07 -.022Z"/><path d="M.04 -.03L.13 -.014C.115 -.002.08 .0.05 -.006Z"/>',
    police: '<path d="M-.068 -.018L-.08 -.1L.078 -.106L.07 -.022Z"/><path d="M.04 -.03L.13 -.014C.115 -.002.08 .0.05 -.006Z"/><circle cx=".035" cy="-.07" r=".016" fill="#c9a24f"/>',
    fedora: '<path d="M-.06 -.03C-.066 -.115-.036 -.125 .004 -.112C.044 -.125.072 -.115.064 -.03Z"/><ellipse cy="-.034" rx=".118" ry=".02"/>',
    school: '<path d="M-.068 -.022L-.072 -.096C-.02 -.108.04 -.106.072 -.092L.07 -.022Z"/><path d="M.035 -.028L.122 -.014C.108 -.002.076 -.002.046 -.008Z"/>',
  };
  function fig(o) {
    const { x, y, h, flip = false, color = INK, woman = false, pose = 'stand', hat = '', lamp = '', tool = '', coat = false } = o;
    const J = POSE[pose], f = flip ? -1 : 1;
    const [hx, hy] = J.hip, [sx, sy] = J.sh, [ex, ey] = J.hd;
    const dx = sx - hx, dy = sy - hy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const pt = (a, b) => `${n3(a)} ${n3(b)}`;
    const ws = woman ? .1 : .112, wh = coat ? .12 : woman ? .125 : .088, ext = coat ? .3 : woman ? .2 : .04;
    const torso = `<path d="M${pt(sx + nx * ws, sy + ny * ws)}Q${pt(sx + ux * .07, sy + uy * .07)} ${pt(sx - nx * ws, sy - ny * ws)}L${pt(hx - nx * wh - ux * ext, hy - ny * wh - uy * ext)}L${pt(hx + nx * wh - ux * ext, hy + ny * wh - uy * ext)}Z"/>`;
    const legs = J.lg.map(([k, ft]) => `<path d="M${pt(hx, hy)}L${pt(k[0], k[1])}L${pt(ft[0], ft[1])}"/>`).join('');
    const feet = J.lg.map(([, ft]) => `<ellipse cx="${n3(ft[0] + .024)}" cy="${n3(ft[1] - .01)}" rx=".052" ry=".024"/>`).join('');
    const arms = J.ar.map(([el, hd]) => `<path d="M${pt(sx, sy + .02)}L${pt(el[0], el[1])}L${pt(hd[0], hd[1])}"/>`).join('');
    const ang = n3(Math.atan2(ux, -uy) * 180 / Math.PI);
    const [ax, ay] = J.ar[1][1], [bx, by] = J.ar[0][1];
    let extra = '';
    if (lamp) extra += `<path d="M${pt(ax, ay)}v.03" fill="none" stroke="${color}" stroke-width=".01"/><path d="M${pt(ax - .016, ay + .03)}h.032l.008 .03h-.048Z"/><rect x="${n3(ax - .019)}" y="${n3(ay + .06)}" width=".038" height=".05" fill="${lamp === 'off' ? '#2b2d2e' : FLAME}"/><path d="M${pt(ax - .019, ay + .06)}v.05M${pt(ax + .019, ay + .06)}v.05" stroke="${color}" stroke-width=".008"/><rect x="${n3(ax - .025)}" y="${n3(ay + .108)}" width=".05" height=".045" rx=".008"/>`;
    if (tool === 'saber') extra += `<path d="M${pt(hx - .05, hy - .02)}L${pt(hx - .2, hy + .27)}" fill="none" stroke="${color}" stroke-width=".016" stroke-linecap="round"/>`;
    if (tool === 'clay') extra += `<ellipse cx="${n3(bx + .01)}" cy="${n3(by - .01)}" rx=".04" ry=".028" fill="${CLAYW}"/>`;
    const glow = lamp && lamp !== 'off' ? `<circle cx="${n3(x + f * ax * h)}" cy="${n3(y + (ay + .085) * h)}" r="${n3(h * .42)}" fill="url(#sb-lamp)" opacity=".75"/>` : '';
    return `${glow}<g transform="translate(${x} ${y}) scale(${f * h} ${h})" fill="${color}" stroke="none" filter="url(#sb-cut)">
      <g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${woman ? .085 : .09}">${legs}</g>${feet}${torso}
      <path d="M${pt(sx, sy)}L${pt(ex, ey + .03)}" stroke="${color}" stroke-width=".07"/><circle cx="${n3(ex)}" cy="${n3(ey)}" r=".07"/>
      <g transform="translate(${n3(ex)} ${n3(ey)}) rotate(${ang})">${(hat || '').split(' ').map((k) => HAT[k] || '').join('')}</g>
      <g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width=".058">${arms}</g>${extra}</g>`;
  }

  // ───────── 공통 정의(id 는 tr-kk- 로 시작해 시작 그림책과 겹치지 않게) ─────────
  const DEF = `<defs>
    <pattern id="tr-kk-coal" width="120" height="90" patternUnits="userSpaceOnUse"><rect width="120" height="90" fill="#1a191d"/><path d="M0 30L40 22L70 34L120 26M0 72L30 64L80 76L120 68" stroke="#28272d" stroke-width="3" fill="none"/><path d="M50 40l18-6 10 14-20 6z" fill="#232228"/></pattern>
    <pattern id="tr-kk-brick" width="64" height="32" patternUnits="userSpaceOnUse"><rect width="64" height="32" fill="#76402d"/><path d="M0 15.5H64M0 31.5H64M20 0V16M52 16V32" stroke="#4f2b1f" stroke-width="3"/></pattern>
    <linearGradient id="tr-kk-soot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b0a" stop-opacity=".9"/><stop offset=".55" stop-color="#0d0b0a" stop-opacity=".15"/><stop offset="1" stop-color="#0d0b0a" stop-opacity="0"/></linearGradient>
    <linearGradient id="tr-kk-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d5678"/><stop offset="1" stop-color="#16213a"/></linearGradient>
    <radialGradient id="tr-kk-bulb"><stop offset="0" stop-color="#ffe0a6" stop-opacity=".75"/><stop offset=".45" stop-color="#d9b46c" stop-opacity=".22"/><stop offset="1" stop-color="#d9b46c" stop-opacity="0"/></radialGradient>
  </defs>`;
  // 지층 띠(위에서 아래로 cols 차례)
  const strata = (y0, y1, cols, seed) => { const q = rnd(seed), n = cols.length; let s = ''; for (let i = 0; i < n; i++) { const a = y0 + (y1 - y0) * i / n, b = y0 + (y1 - y0) * (i + 1) / n + 4, w = () => n3(a + (q() - .5) * 16); s += `<path d="M-10 ${w()}C400 ${w()} 1000 ${w()} 1610 ${w()}V${n3(b)}H-10Z" fill="${cols[i]}"/>`; } return s; };
  // 레일(윗면 y), 침목
  const rails = (x1, x2, y) => `${Array.from({ length: Math.ceil((x2 - x1) / 44) }, (_, i) => `<rect x="${x1 + i * 44}" y="${y + 2}" width="28" height="10" fill="#463728"/>`).join('')}<rect x="${x1}" y="${y - 7}" width="${x2 - x1}" height="9" fill="#4b4744"/><path d="M${x1} ${y - 7}H${x2}" stroke="#8e8a84" stroke-width="2.5"/>`;
  // 울프 안전등(밑면 가운데가 (x, y), 키 약 270·s). rot 으로 눕힌다
  const wolf = (x, y, s, rot = 0, lit = true) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#sb-cut)">
    <rect x="-46" y="-74" width="92" height="74" rx="10" fill="${BRASS}"/><rect x="-26" y="-52" width="52" height="22" fill="#86693a"/>
    <rect x="-38" y="-146" width="76" height="72" fill="${lit ? FLAME : '#2b2d2e'}"/><path d="M-38 -146v72M-13 -146v72M12 -146v72M38 -146v72" stroke="#86693a" stroke-width="7"/>
    <path d="M-34 -146L-26 -226H26L34 -146Z" fill="#8a8d90"/><path d="M-30 -166H30M-28 -186H28M-27 -206H27" stroke="#5a5d60" stroke-width="4"/>
    <path d="M-30 -226H30L18 -248H-18Z" fill="${BRASS}"/><circle cx="0" cy="-264" r="16" fill="none" stroke="${BRASS}" stroke-width="7"/></g>`;
  // 옆에서 본 빈 탄차(바퀴가 레일 윗면 y 에 닿는다). 꽁무니(왼쪽) 끝보에 등 거는 못
  const tub = (x, y) => `<g filter="url(#sb-cut)"><path d="M${x - 92} ${y - 118}H${x + 92}L${x + 82} ${y - 36}H${x - 82}Z" fill="#2f2e2c"/><path d="M${x - 92} ${y - 116}H${x + 92}" stroke="#5a5856" stroke-width="7"/><rect x="${x - 88}" y="${y - 42}" width="176" height="12" fill="${IROND}"/>
    ${[-52, 52].map((d) => `<circle cx="${x + d}" cy="${y - 19}" r="20" fill="${IROND}"/><circle cx="${x + d}" cy="${y - 19}" r="6" fill="#5a5856"/>`).join('')}</g><path d="M${x - 92} ${y - 98}h-14" stroke="#5a5856" stroke-width="5" stroke-linecap="round"/>`;
  const lump = (x, y, s, seed) => { const q = rnd(seed); let p = ''; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, rr = s * (.7 + q() * .4); p += `${k ? 'L' : 'M'}${n3(x + Math.cos(a) * rr)} ${n3(y + Math.sin(a) * rr * .75)}`; } return `<path d="${p}Z" fill="${COAL}" filter="url(#sb-cut)"/><path d="M${n3(x - s * .3)} ${n3(y - s * .3)}l${n3(s * .4)} ${n3(-s * .12)}l${n3(s * .12)} ${n3(s * .3)}Z" fill="#3b3c47"/>`; };
  // 기억 속 장면(밝은 테두리의 둥근 창)
  const memory = (cx, cy, r, id, bg, inner) => `<g filter="url(#sb-cut)"><circle cx="${cx}" cy="${cy}" r="${r + 11}" fill="${LIGHT}"/></g><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
    <g clip-path="url(#${id})"><rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="${bg}"/>${inner}</g>`;

  // 장 0 「7번 막장의 불」: 7번 막장 단면. 입구 안쪽에서 오시나가 등 없는 맨머리 그림자에게 안기고, 꽁무니 못에 등(하-122)을 건 탄차가
  //   막장 가까이에서 쇳소리를 내며 등이 떨어져 탄진이 터지는 순간. 레일 위의 그것(곡괭이)은 아직 그리지 않는다.
  //   왼쪽 위 기억: 넘어져 돌아봤을 때 철문 앞엔 문을 닫는 감독뿐, 나와 문 사이엔 아무도 없었다
  const fire7 = () => {
    const TY = 330, RY = 780, H = RY + 6 - TY;
    const lookBack = (cx, cy) => `<rect x="${cx - 140}" y="${cy - 140}" width="280" height="280" fill="url(#tr-kk-coal)"/><circle cx="${cx - 80}" cy="${cy - 90}" r="190" fill="url(#tr-kk-bulb)"/>
      <rect x="${cx - 84}" y="${cy - 104}" width="168" height="176" fill="${CONC}"/><rect x="${cx - 36}" y="${cy - 40}" width="72" height="112" fill="#ff7a2a"/><rect x="${cx - 30}" y="${cy - 30}" width="20" height="102" fill="${FLAME}"/>
      <rect x="${cx - 8}" y="${cy - 40}" width="44" height="112" fill="${IRON}"/><rect x="${cx - 8}" y="${cy - 40}" width="44" height="112" fill="none" stroke="${IROND}" stroke-width="4"/>
      <rect x="${cx - 140}" y="${cy + 72}" width="280" height="80" fill="#26231f"/><path d="M${cx - 118} ${cy + 140}L${cx - 16} ${cy + 74}M${cx + 46} ${cy + 140}L${cx + 14} ${cy + 74}" stroke="#8e8a84" stroke-width="4"/>
      ${fig({ x: cx + 72, y: cy + 76, h: 150, flip: true, pose: 'push', hat: 'peak' })}`;
    return page(`${DEF}
      <radialGradient id="tr-kk-flash0" gradientUnits="userSpaceOnUse" cx="1222" cy="${RY - 20}" r="1300"><stop offset="0" stop-color="#fffbe8"/><stop offset=".04" stop-color="#ffe08a"/><stop offset=".14" stop-color="#ff8a2a" stop-opacity=".9"/><stop offset=".4" stop-color="#b4461a" stop-opacity=".6"/><stop offset=".75" stop-color="#6a2410" stop-opacity=".45"/><stop offset="1" stop-color="#3a1208" stop-opacity=".35"/></radialGradient>
      <clipPath id="tr-kk-tun0"><rect x="300" y="${TY}" width="1310" height="${H}"/></clipPath>
      <rect width="1600" height="900" fill="#0b0908"/>
      ${strata(-10, TY, ['#2b2521', '#352d27', COAL, '#3d342c', '#2a2826', COAL, '#352d27'], 3)}
      <rect y="${RY + 6}" width="1600" height="${900 - RY}" fill="#1a1714"/>${strata(RY + 44, 910, ['#221d19', COAL, '#2b2521'], 5)}
      <rect x="300" y="${TY}" width="1310" height="${H}" fill="#100e0f"/><rect x="1530" y="${TY}" width="80" height="${H}" fill="url(#tr-kk-coal)"/>
      <g clip-path="url(#tr-kk-tun0)"><rect x="300" y="${TY}" width="1310" height="${H}" fill="url(#tr-kk-flash0)"/></g>
      <rect x="0" y="${TY}" width="240" height="${H}" fill="#2a2621"/><circle cx="120" cy="${TY + 60}" r="240" fill="url(#tr-kk-bulb)"/>
      <g fill="#1b1612">${[400, 580, 760, 940, 1120, 1300, 1470].map((x) => `<rect x="${x - 9}" y="${TY}" width="18" height="${RY - TY}"/>`).join('')}<rect x="300" y="${TY}" width="1230" height="20"/></g>
      <g filter="url(#sb-cut)"><rect x="0" y="${TY - 4}" width="300" height="24" fill="${TIMBERD}"/><rect x="240" y="${TY}" width="60" height="122" fill="${CONC}"/><path d="M240 ${TY + 122}L188 ${TY + 138}V${RY - 12}L240 ${RY + 4}Z" fill="${IRON}"/></g>
      <path d="M120 ${TY + 20}v24" stroke="${INK}" stroke-width="3"/><circle cx="120" cy="${TY + 54}" r="11" fill="#d9b46c"/><path d="M109 ${TY + 54}h22M120 ${TY + 43}v22" stroke="${INK}" stroke-width="2"/>
      ${rails(0, 1530, RY)}
      ${burst(1218, RY - 8, 74)}
      ${tub(1340, RY)}
      ${wolf(1226, RY - 22, .24, -42, true)}
      <g stroke="${LIGHT}" stroke-width="4" stroke-linecap="round"><path d="M1398 ${RY - 4}l20 -26M1404 ${RY}l30 -8M1392 ${RY - 6}l4 -34"/></g>
      <text x="1462" y="${RY - 128}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="46" fill="${LIGHT}" stroke="${INK}" stroke-width="8" stroke-linejoin="round" paint-order="stroke" transform="rotate(-8 1462 ${RY - 128})">챙그랑!</text>
      ${fig({ x: 466, y: RY, h: 262, woman: true, hat: 'scarf', pose: 'carry', color: '#0a0909' })}
      ${fig({ x: 508, y: RY, h: 300, flip: true, pose: 'carry', color: '#0a0909' })}
      <g fill="${LIGHT}" opacity=".92"><circle cx="566" cy="500" r="7"/><circle cx="614" cy="484" r="10"/><circle cx="664" cy="472" r="13"/></g>
      ${memory(800, 466, 112, 'tr-kk-mem0', '#2a2621', lookBack(800, 466))}
      ${pen(800, 638, '넘어져 돌아봤을 때|철문 앞엔 감독뿐,|나와 문 사이엔 아무도', { size: 36, r: -2 })}
      ${pen(440, 860, '그 사람은 등이 없었다', { size: 44, r: -2 })}${arrow(560, 826, 524, 664, { bend: 0.2 })}
      ${pen(1150, 862, '내 등 하-122는 탄차 꽁무니 못에', { size: 42, r: 1 })}${arrow(1262, 826, 1214, 746, { bend: 0.2 })}
      ${pen(1436, 462, '쇳소리는|막장 가까이에서', { size: 42, r: 3 })}`, '#0b0908');
  };

  // 장 1 「철문 앞의 죽음」: 좌편반 단면. 왼쪽은 10시 30분 그대로인 7번 철문 봉인과 금줄(11시 2분 마루야마, 그 뒤 후루이 — 넘어진 발판·분석 기구·탄괴),
  //   오른쪽 편반 끝 물 마시는 곳의 물항아리 곁에 쓰러진 미네키치의 등 하-121과 그것을 비추는 사무원. 움·끌린 자국은 그리지 않는다
  const seal7 = () => {
    const FY = 770, DX0 = 250, DX1 = 430, DY0 = 440;
    const edge = `M${DX0} ${FY}V${DY0}H${DX1}V${FY}`, per = (FY - DY0) * 2 + (DX1 - DX0), q = rnd(9);
    const clay = Array.from({ length: 21 }, (_, i) => {
      const d = i / 20 * per; let bx, by;
      if (d < FY - DY0) { bx = DX0; by = FY - d; } else if (d < FY - DY0 + DX1 - DX0) { bx = DX0 + d - (FY - DY0); by = DY0; } else { bx = DX1; by = DY0 + d - (FY - DY0) - (DX1 - DX0); }
      return `<ellipse cx="${n3(bx + (q() - .5) * 8)}" cy="${n3(by + (q() - .5) * 8)}" rx="${n3(18 + q() * 9)}" ry="${n3(16 + q() * 9)}" fill="${CLAYD}"/>`;
    }).join('');
    const shide = (x1, x2, y) => Array.from({ length: 4 }, (_, k) => { const t = (k + 1) / 5, sx = x1 + (x2 - x1) * t, sy = y + 4 * 46 * t * (1 - t); return `<path d="M${n3(sx - 8)} ${n3(sy)}h16v16h12v18h-12v-4h-16v18h12v18h-16v-18h-12v-18h16v-4h-12v-14h12Z" fill="#f3efe4"/>`; }).join('');
    return page(`${DEF}<rect width="1600" height="900" fill="#100e0d"/><rect y="150" width="1600" height="${FY - 150}" fill="url(#tr-kk-coal)"/><rect width="1600" height="150" fill="#2d2a28"/>
      <rect y="${FY}" width="1600" height="${900 - FY}" fill="#26231f"/>
      ${rails(0, 1384, FY + 24)}<g filter="url(#sb-cut)"><rect x="1380" y="${FY + 2}" width="24" height="30" fill="${TIMBERD}"/></g>
      <g filter="url(#sb-cut)">${Array.from({ length: 40 }, (_, i) => `<rect x="${i * 42}" y="112" width="38" height="40" fill="#4a3a28"/>`).join('')}<rect y="150" width="1600" height="36" fill="${TIMBERD}"/>
        ${[960, 1180].map((px) => `<rect x="${px - 19}" y="186" width="38" height="${FY - 186}" fill="${TIMBER}"/><rect x="${px - 19}" y="186" width="10" height="${FY - 186}" fill="#6b5236"/>`).join('')}</g>
      ${[780, 1330].map((lx) => `<circle cx="${lx}" cy="250" r="260" fill="url(#tr-kk-bulb)"/><g filter="url(#sb-cut)"><path d="M${lx} 186v42" stroke="${INK}" stroke-width="4"/><circle cx="${lx}" cy="244" r="14" fill="#d9b46c"/><path d="M${lx - 14} 244h28M${lx} 230v28" stroke="${INK}" stroke-width="2.5"/></g>`).join('')}
      <path d="M1480 186L1610 150V910L1480 ${FY}Z" fill="#0c0b0d"/><path d="M1480 186L1610 150V910L1480 ${FY}Z" fill="url(#tr-kk-coal)" opacity=".45"/>
      <g filter="url(#sb-cut)"><rect x="110" y="186" width="450" height="${FY - 186}" fill="${CONC}"/><rect x="0" y="206" width="640" height="28" fill="#4a4846"/><rect x="632" y="198" width="14" height="44" fill="${IROND}"/></g>
      <rect x="110" y="186" width="450" height="${FY - 186}" fill="#000" opacity=".14"/><path d="M640 186V206" stroke="#8a8d90" stroke-width="2"/>
      <g filter="url(#sb-cut)"><rect x="${DX0}" y="${DY0}" width="${DX1 - DX0}" height="${FY - DY0}" fill="${IRON}"/></g>
      <rect x="${DX0 + 12}" y="${DY0 + 12}" width="${DX1 - DX0 - 24}" height="${FY - DY0 - 12}" fill="none" stroke="${IROND}" stroke-width="5"/>
      <path d="${edge}" stroke="${CLAYD}" stroke-width="36" fill="none" stroke-linejoin="round" filter="url(#sb-cut)"/>${clay}
      <path d="M${DX0 - 6} 720l10 -18-6 -16M${DX0 + 4} 600l-12 -14 4 -18M${DX0 - 2} 480l12 -10M300 ${DY0 - 4}l14 10 12 -8M380 ${DY0 + 2}l-8 -12M${DX1 + 4} 520l-10 16 6 14M${DX1 - 4} 680l12 14" stroke="#8a7658" stroke-width="3" fill="none"/>
      <g filter="url(#sb-cut)"><rect x="${DX0 - 22}" y="${DY0 + 108}" width="${DX1 - DX0 + 44}" height="20" fill="${IROND}"/><rect x="${DX0 + 18}" y="${DY0 + 98}" width="16" height="40" fill="#5a5856"/><rect x="${DX1 - 34}" y="${DY0 + 98}" width="16" height="40" fill="#5a5856"/></g>
      <g filter="url(#sb-cut)"><rect x="604" y="510" width="14" height="${FY - 480}" fill="${BAMBOO}"/><rect x="886" y="510" width="14" height="${FY - 480}" fill="${BAMBOO}"/>
        <path d="M611 540Q752 632 893 540" stroke="${STRAW}" stroke-width="12" fill="none"/><path d="M611 540Q752 632 893 540" stroke="#a89e80" stroke-width="12" stroke-dasharray="6 14" fill="none"/>${shide(611, 893, 540)}</g>
      <g filter="url(#sb-cut)"><g transform="rotate(-78 700 ${FY})"><rect x="650" y="${FY - 30}" width="100" height="16" fill="${TIMBER}"/><rect x="658" y="${FY - 14}" width="12" height="60" fill="${TIMBER}"/><rect x="730" y="${FY - 14}" width="12" height="60" fill="${TIMBER}"/></g></g>
      <g filter="url(#sb-cut)" transform="rotate(12 800 ${FY - 12})"><rect x="760" y="${FY - 24}" width="80" height="22" fill="#5b412b"/><rect x="772" y="${FY - 60}" width="18" height="36" fill="#9fb3b8" opacity=".8"/><rect x="802" y="${FY - 52}" width="18" height="28" fill="#9fb3b8" opacity=".8"/></g>
      ${lump(690, FY - 10, 20, 2)}${lump(860, FY - 12, 26, 6)}
      <ellipse cx="1190" cy="${FY - 4}" rx="190" ry="40" fill="url(#sb-lamp)" opacity=".6"/>
      <path d="M1480 556L1356 626" stroke="${BAMBOO}" stroke-width="12" stroke-linecap="round" filter="url(#sb-cut)"/>
      <g fill="#a9c6db">${[652, 676].map((y) => `<ellipse cx="1354" cy="${y}" rx="4" ry="7"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><path d="M1290 ${FY}C1270 ${FY - 60} 1278 ${FY - 110} 1300 ${FY - 124}H1380C1402 ${FY - 110} 1410 ${FY - 60} 1390 ${FY}Z" fill="#5e3a20"/><rect x="1294" y="${FY - 134}" width="92" height="14" rx="5" fill="#8a6a3a"/></g>
      <path d="M1286 ${FY - 70}Q1340 ${FY - 58} 1396 ${FY - 70}" stroke="#8a6a3a" stroke-width="10" fill="none"/>
      <ellipse cx="1262" cy="${FY - 5}" rx="28" ry="9" fill="#4a4641" filter="url(#sb-cut)"/>
      ${wolf(1238, FY - 16, .34, -90, false)}
      ${fig({ x: 1040, y: FY, h: 300, pose: 'carry', hat: 'school', lamp: 'on' })}
      ${pen(338, 396, '봉인은 10시 30분 그대로', { size: 42, r: -2 })}
      ${pen(752, 414, '11시 2분 마루야마,|그 뒤에 후루이', { r: 2 })}
      ${pen(1276, 432, '하-121 미네키치의 등|물 마시려고 내려놓았다', { r: -2 })}${arrow(1198, 498, 1172, 724, { bend: 0.12 })}`, '#100e0d');
  };

  // 장 2 「봉인 너머」: 바다 밑 단면. 점토를 긁어내고 연 7번 막장 안 — 뼈는 없고, 레일을 가로지른 미네키치의 곡괭이(바퀴 자국)와 그 곁에 떨어진 오시나의 등,
  //   천반의 검은 균열은 틈 안쪽까지 그을렸고(불보다 먼저 갈라짐) 그 틈으로 바닷물이 떨어진다. 기쿠치가 그 물을 손에 받는다
  const beyond = () => {
    const TY = 420, FY = 790, H = FY - TY;
    const crack = `M1172 ${TY}L1198 ${TY - 26}L1190 ${TY - 52}L1218 ${TY - 82}L1210 ${TY - 110}L1238 ${TY - 138}L1234 ${TY - 162}L1252 ${TY - 180}L1270 ${TY - 178}L1262 ${TY - 154}L1274 ${TY - 130}L1258 ${TY - 100}L1270 ${TY - 74}L1250 ${TY - 46}L1268 ${TY - 22}L1300 ${TY}Z`;
    const pick = (x, y) => `<g filter="url(#sb-cut)"><path d="M${x - 4} ${y - 4}L${x - 92} ${y + 58}" stroke="#2e2116" stroke-width="13" stroke-linecap="round"/><path d="M${x - 74} ${y - 2}Q${x} ${y - 30} ${x + 74} ${y - 2}L${x + 70} ${y + 8}Q${x} ${y - 16} ${x - 70} ${y + 8}Z" fill="${IRON}"/><rect x="${x - 12}" y="${y - 20}" width="24" height="24" fill="${IROND}"/></g>
      <path d="M${x - 40} ${y - 12}l26 -6" stroke="${LIGHT}" stroke-width="3" stroke-linecap="round"/>`;
    return page(`${DEF}
      <rect width="1600" height="260" fill="url(#tr-kk-sea)"/>
      ${[[160, 70], [520, 46], [900, 84], [1240, 58]].map(([x, y]) => `<path d="M${x} ${y}q30 -12 60 0t60 0" stroke="#6f8db3" stroke-width="3" fill="none" opacity=".5"/>`).join('')}
      <path d="M-10 244C200 230 420 250 640 238S1100 226 1300 242S1520 234 1610 240V${TY}H-10Z" fill="#4e4536"/>
      ${strata(254, TY, ['#4a4641', '#3a332c', COAL, '#2b2521', '#4a4641'], 9)}
      <rect y="${TY}" width="1600" height="${H}" fill="#3a322b"/>
      ${(() => { const r = rnd(21); return Array.from({ length: 14 }, () => `<ellipse cx="${n3(240 + r() * 1220)}" cy="${n3(TY + 40 + r() * (H - 80))}" rx="${n3(40 + r() * 70)}" ry="${n3(14 + r() * 26)}" fill="#4d453d" opacity=".5"/>`).join(''); })()}
      <rect x="1480" y="${TY}" width="130" height="${H}" fill="#2b2927"/><rect x="1480" y="${TY}" width="130" height="${H}" fill="url(#tr-kk-coal)" opacity=".5"/>
      <rect y="${FY}" width="1600" height="${900 - FY}" fill="#1a1714"/>${[[520, 18], [880, 26], [1320, 20]].map(([x, w]) => `<ellipse cx="${x}" cy="${FY + 30}" rx="${w * 4}" ry="${w / 2}" fill="#0b0908"/>`).join('')}
      <rect x="0" y="${TY}" width="150" height="${H}" fill="#2a2621"/><circle cx="70" cy="${TY + 50}" r="200" fill="url(#tr-kk-bulb)"/>
      <g fill="#1f1a15">${[360, 600, 840, 1080].map((x, i) => `<path d="M${x - 10} ${FY}L${x - 8 + (i % 2 ? 6 : -4)} ${TY}H${x + 10 + (i % 2 ? 6 : -4)}L${x + 10} ${FY}Z"/>`).join('')}<rect x="150" y="${TY}" width="1330" height="22"/><path d="M1320 ${TY + 22}L1350 ${TY + 140}L1336 ${TY + 150}L1304 ${TY + 30}Z"/><path d="M1340 ${FY}L1356 ${FY - 120}L1374 ${FY - 116}L1362 ${FY}Z"/></g>
      <path d="${crack}" fill="#050404" stroke="#5a2a14" stroke-width="7" stroke-linejoin="round"/><path d="M1176 ${TY + 2}L1130 ${TY + 10}L1096 ${TY + 6}M1296 ${TY + 2}L1350 ${TY + 12}L1392 ${TY + 8}" stroke="#050404" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M1268 ${TY - 176}L1256 ${TY - 140}L1266 ${TY - 110}L1248 ${TY - 76}L1258 ${TY - 44}L1238 ${TY}" stroke="#7fa6c4" stroke-width="3" fill="none" opacity=".8"/>
      <g fill="#a9c6db">${[TY + 22, TY + 50].map((y) => `<ellipse cx="1238" cy="${y}" rx="5" ry="8"/>`).join('')}<ellipse cx="1240" cy="${FY + 4}" rx="56" ry="8" fill="#2f4356"/></g>
      <g filter="url(#sb-cut)"><rect x="150" y="${TY}" width="60" height="112" fill="${CONC}"/><path d="M150 ${TY + 112}L100 ${TY + 128}V${FY - 12}L150 ${FY + 2}Z" fill="${IRON}"/></g>
      <g fill="${CLAYD}">${[[166, 6], [190, 10], [214, 4], [236, 12], [258, 7]].map(([x, d]) => `<ellipse cx="${x}" cy="${FY + d}" rx="11" ry="6"/>`).join('')}</g>
      ${rails(0, 1124, FY - 2)}
      <g fill="none" stroke-linecap="round"><path d="M1124 ${FY - 6}C1170 ${FY - 6} 1192 ${FY - 34} 1240 ${FY - 22}S1300 ${FY + 8} 1342 ${FY - 14}S1424 ${FY - 36} 1480 ${FY - 8}" stroke="#4b4744" stroke-width="9"/><path d="M1124 ${FY - 8}C1170 ${FY - 8} 1192 ${FY - 36} 1240 ${FY - 24}S1300 ${FY + 6} 1342 ${FY - 16}S1424 ${FY - 38} 1480 ${FY - 10}" stroke="#8e8a84" stroke-width="2.5"/></g>
      <g filter="url(#sb-cut)"><ellipse cx="1436" cy="${FY + 2}" rx="24" ry="9" fill="${IROND}"/><ellipse cx="1436" cy="${FY - 2}" rx="12" ry="4" fill="#5a5856"/></g>
      <ellipse cx="1110" cy="${FY}" rx="190" ry="44" fill="url(#sb-lamp)" opacity=".7"/>
      ${pick(1100, FY - 4)}
      ${wolf(1176, FY - 14, .3, 90, false)}
      ${fig({ x: 250, y: FY, h: 330, pose: 'carry', lamp: 'on' })}
      ${fig({ x: 990, y: FY, h: 300, pose: 'carry', hat: 'school', lamp: 'on' })}
      ${fig({ x: 1330, y: FY, h: 372, flip: true, pose: 'raise', hat: 'fedora', coat: true })}
      ${pen(1440, 150, '바다', { size: 52, r: -4 })}
      ${pen(720, 488, '틈 안쪽까지 그을렸다|불보다 먼저 갈라졌다', { size: 42, r: -2 })}${arrow(880, 470, 1168, TY + 10, { bend: -0.12 })}
      ${pen(1112, 540, '떨어지는 물은|짠 바닷물', { size: 40, r: 2 })}
      ${pen(540, 866, '미네키치의 뼈는 어디에도 없다', { size: 48, r: -1 })}
      ${pen(1310, 872, '쇳소리는 레일 위의 곡괭이', { size: 44, r: -2 })}${arrow(1170, 842, 1122, 796, { bend: -0.2 })}`, '#1e1b19');
  };

  // 장 3 「마지막 신호」: 15시 20분 광장 펌프장. 달아오른 펌프 넷, 배수로를 넘는 흙탕물, 묶인 아사카와 감독.
  //   사무원이 신호종을 3타·4타·2타로 치고 케이지가 내려온다. 왼쪽 위 기억: 그 아침 어둠 속에서 오시나를 안은 것은 감독이었다
  const signal = () => {
    const FY = 790;
    const pump = (x) => `<g filter="url(#sb-cut)"><rect x="${x - 10}" y="${FY - 40}" width="132" height="40" fill="${CONC}"/><rect x="${x}" y="${FY - 122}" width="74" height="82" rx="10" fill="#3f4a44"/>
      ${[12, 30, 48].map((d) => `<rect x="${x + d}" y="${FY - 128}" width="8" height="94" fill="#34403a"/>`).join('')}<rect x="${x + 72}" y="${FY - 110}" width="46" height="62" rx="6" fill="#50565a"/><rect x="${x + 28}" y="${FY - 200}" width="18" height="80" fill="#3f4a44"/></g>
      <circle cx="${x + 95}" cy="${FY - 80}" r="46" fill="#ff5a2a" opacity=".3" filter="url(#sb-soft)"/><circle cx="${x + 37}" cy="${FY - 162}" r="13" fill="${LIGHT}" stroke="${INK}" stroke-width="3"/><path d="M${x + 37} ${FY - 162}l10 -5" stroke="${RED}" stroke-width="3"/>`;
    const bracket = (bx, by) => `<circle cx="${bx}" cy="${by + 20}" r="280" fill="url(#sb-lamp)" opacity=".5"/><g filter="url(#sb-cut)"><path d="M${bx} ${by - 40}v30" stroke="${INK}" stroke-width="6"/><path d="M${bx - 34} ${by + 10}L${bx - 12} ${by - 14}H${bx + 12}L${bx + 34} ${by + 10}Z" fill="#3e5a4a"/></g><circle cx="${bx}" cy="${by + 14}" r="10" fill="#ffe0a6"/>`;
    const dark = (cx, cy) => `<circle cx="${cx + 96}" cy="${cy + 70}" r="60" fill="url(#sb-lamp)" opacity=".55"/><rect x="${cx + 76}" y="${cy + 66}" width="44" height="36" fill="#0b0a0c"/><circle cx="${cx + 72}" cy="${cy + 84}" r="4" fill="${FLAME}"/>
      <rect x="${cx - 150}" y="${cy + 112}" width="300" height="40" fill="#0d0c0e"/><path d="M${cx - 150} ${cy + 112}H${cx + 150}" stroke="#4b4744" stroke-width="5"/>
      <circle cx="${cx + 30}" cy="${cy + 30}" r="130" fill="url(#sb-lamp)" opacity=".42"/>${fig({ x: cx - 30, y: cy + 112, h: 180, woman: true, hat: 'scarf', pose: 'carry' })}${fig({ x: cx + 8, y: cy + 112, h: 206, flip: true, pose: 'carry', hat: 'peak' })}`;
    return page(`${DEF}<rect width="1600" height="900" fill="url(#tr-kk-brick)"/><rect width="1600" height="900" fill="url(#tr-kk-soot)"/>
      <path d="M0 0H1600V420C1600 210 1250 130 800 130C350 130 0 210 0 420Z" fill="#0f0d0c"/><path d="M0 420C0 210 350 130 800 130C1250 130 1600 210 1600 420" fill="none" stroke="#553226" stroke-width="28"/>
      ${bracket(520, 300)}${bracket(1060, 250)}
      <rect y="${FY}" width="1600" height="${900 - FY}" fill="#3a3631"/>
      <g filter="url(#sb-cut)"><rect x="70" y="${FY - 200}" width="560" height="18" fill="#3f4a44"/><rect x="612" y="160" width="18" height="${FY - 342}" fill="#3f4a44"/></g>
      ${[80, 210, 340, 470].map(pump).join('')}
      <g filter="url(#sb-cut)"><rect x="1180" y="190" width="360" height="${FY - 190}" fill="#55524c"/></g><rect x="1212" y="214" width="296" height="${FY - 214}" fill="#0b0a0c"/>
      <path d="M1290 214V420M1430 214V420" stroke="#8a8d90" stroke-width="4"/><path d="M1300 236V380M1420 240V376M1360 228V392" stroke="${LIGHT}" stroke-width="2" stroke-dasharray="12 14" opacity=".5"/>
      <rect x="1248" y="436" width="224" height="334" fill="#ffe0a6" opacity=".28"/><circle cx="1360" cy="560" r="200" fill="url(#sb-lamp)" opacity=".4"/>
      <g filter="url(#sb-cut)"><rect x="1236" y="420" width="248" height="16" fill="#5a5856"/><rect x="1236" y="420" width="12" height="360" fill="#5a5856"/><rect x="1472" y="420" width="12" height="360" fill="#5a5856"/><rect x="1236" y="768" width="248" height="14" fill="#5a5856"/></g>
      ${Array.from({ length: 10 }, (_, k) => `<rect x="${1254 + k * 22}" y="442" width="4" height="326" fill="#8a8d90"/>`).join('')}<path d="M1248 600H1472" stroke="#8a8d90" stroke-width="5"/>
      <g filter="url(#sb-cut)"><rect x="1062" y="380" width="96" height="190" fill="#7b5a3c"/><circle cx="1110" cy="440" r="32" fill="${BRASS}"/></g><circle cx="1110" cy="440" r="18" fill="none" stroke="#86693a" stroke-width="4"/>
      <g fill="none" stroke="${LIGHT}" stroke-width="4" stroke-linecap="round"><path d="M1160 410q16 30 0 60M1176 398q24 42 0 84"/></g>
      <g fill="#a39a7c" opacity=".55">${[0, 1, 2, 3].map((k) => `<rect x="${1074 + (k % 2) * 40}" y="${496 + Math.floor(k / 2) * 30}" width="28" height="6"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><rect x="860" y="410" width="62" height="112" rx="4" fill="#7b5a3c"/><circle cx="878" cy="428" r="9" fill="${BRASS}"/><circle cx="904" cy="428" r="9" fill="${BRASS}"/><rect x="872" y="458" width="38" height="8" fill="#5b412b"/><path d="M922 478h14v18" stroke="${INK}" stroke-width="4" fill="none"/><rect x="848" y="442" width="10" height="40" rx="4" fill="${INK}"/></g>
      ${fig({ x: 590, y: FY, h: 335, hat: 'police', tool: 'saber' })}
      ${fig({ x: 700, y: FY, h: 345, color: '#16120f' })}
      <g stroke="${STRAW}" stroke-width="6" stroke-linecap="round"><path d="M662 542L742 536M662 572L742 568M664 602L740 600"/><path d="M742 568Q760 590 744 630" fill="none"/></g>
      ${fig({ x: 1004, y: FY, h: 330, pose: 'raise', hat: 'school' })}
      <path d="M1076 506L1100 466" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="1090" y="450" width="24" height="16" rx="3" fill="${INK}" transform="rotate(-30 1102 458)"/>
      ${fig({ x: 1372, y: FY, h: 360, flip: true, pose: 'carry', hat: 'fedora', coat: true })}
      <path d="M-10 ${FY + 30}H1610V910H-10Z" fill="#4a3a2a"/><path d="M-10 ${FY + 2}C300 ${FY - 6} 700 ${FY + 10} 1000 ${FY}S1500 ${FY - 4} 1610 ${FY + 4}V910H-10Z" fill="#6b5a3e" opacity=".88"/>
      <g stroke="#9a8664" stroke-width="3" fill="none" opacity=".7">${[[140, 830], [420, 852], [760, 824], [1040, 860], [1300, 836], [1520, 856]].map(([x, y]) => `<path d="M${x} ${y}q30 -10 60 0t60 0"/>`).join('')}</g>
      ${memory(300, 330, 126, 'tr-kk-mem3', '#141822', dark(300, 330))}
      ${pen(300, 510, '그 아침 어둠 속의 사람은|아사카와 감독', { size: 40, r: -2 })}${arrow(452, 526, 668, 470, { bend: -0.15 })}
      ${pen(716, 382, '바다가 스민 균열을|감추려고 불을 냈다', { size: 40, r: 2 })}
      ${pen(880, 580, '13시 5분 삿포로 전화|중역들은|몇 시간 먼저 알았다', { size: 34, r: -1 })}
      ${pen(1122, 352, '3타 · 4타 · 2타', { size: 48, r: -4 })}`, '#2a1d16');
  };

  return [
    { ch: 0, title: '7번 막장의 불', cap: '캄캄한 7번 막장, 오시나는 등 없는 그 사람에게 안겼다. 꽁무니에 등을 단 탄차가 막장 가까이에서 쇳소리를 내자 불이 터졌다.', dark: true, svg: fire7 },
    { ch: 1, title: '철문 앞의 죽음', cap: '봉인은 그대로인데 그 앞에서 둘이 죽었고, 피붙이 넷은 범인이 아니었다. 미네키치의 등은 봉인 밖 물항아리 곁에 있었다.', dark: true, svg: seal7 },
    { ch: 2, title: '봉인 너머', cap: '봉인 너머엔 미네키치의 뼈가 없었다. 쇳소리는 레일 위의 곡괭이였고, 불보다 먼저 갈라진 천반에서 바닷물이 떨어졌다.', dark: true, svg: beyond },
    { ch: 3, title: '마지막 신호', cap: '어둠 속의 그 사람은 아사카와 감독이었다. 미네키치를 먼저 죽이고, 바다가 스민 균열을 감추려고 불을 냈다.', dark: true, svg: signal },
  ];
});
