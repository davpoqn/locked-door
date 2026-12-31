// 〈등대의 귀신〉 시작 그림책 — 쇼와 10년 6월, 해무 낀 시오마키곶의 등대와 만 건너 임해 시험소. 인물·관계·소문·그날 밤·남은 흔적·질문·탐정, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·바위를 올린 장치·유령의 정체는 보여 주지 않는다(유령은 가자마가 말한 모습 그대로만).
G.registerStory('10-toudaiki', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, tie, HEAD } = K;
  const F = 'font-family="Gowun Batang"', PEN = 'font-family="Nanum Pen Script"';
  const LT = '#e9dfc8', BG = '#e6d9bd', IRON = '#262a31';

  // ───────── 이 책의 하늘·바다·빛다발·촛불 ─────────
  const DEF = `<defs>
    <linearGradient id="sb-td-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1220"/><stop offset=".55" stop-color="#1f2b42"/><stop offset="1" stop-color="#3d4962"/></linearGradient>
    <linearGradient id="sb-td-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3650"/><stop offset="1" stop-color="#0c121d"/></linearGradient>
    <linearGradient id="sb-td-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d2" stop-opacity=".95"/><stop offset=".35" stop-color="#ffeab0" stop-opacity=".45"/><stop offset="1" stop-color="#ffeab0" stop-opacity="0"/></linearGradient>
    <linearGradient id="sb-td-fan" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d2" stop-opacity=".95"/><stop offset=".55" stop-color="#ffeab0" stop-opacity=".35"/><stop offset="1" stop-color="#ffeab0" stop-opacity=".05"/></linearGradient>
    <radialGradient id="sb-td-glare"><stop offset="0" stop-color="#fffbe8" stop-opacity="1"/><stop offset=".22" stop-color="#ffeeb8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></radialGradient>
    <radialGradient id="sb-td-candle"><stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/><stop offset=".45" stop-color="#e9a94a" stop-opacity=".3"/><stop offset="1" stop-color="#e9a94a" stop-opacity="0"/></radialGradient>
    <linearGradient id="sb-td-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8794ae"/><stop offset="1" stop-color="#3a465e"/></linearGradient>
  </defs>`;
  const fog = (seed, y0, y1, n, op = 0.2, col = '#c3cbdb') => {
    const r = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = -100 + (1800 / n) * i + r() * 120, y = y0 + r() * (y1 - y0);
      s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(200 + r() * 240).toFixed(0)}" ry="${(22 + r() * 34).toFixed(0)}"/>`;
    }
    return `<g fill="${col}" opacity="${op}" filter="url(#sb-soft)">${s}</g>`;
  };
  const waves = (seed, y0, y1, n, col = '#43517099') => {
    const r = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) { const x = r() * 1600, y = y0 + r() * (y1 - y0), w = 20 + r() * 30 + (y - y0) * 0.25; s += `M${x.toFixed(0)} ${y.toFixed(0)}q${(w / 2).toFixed(0)} -6 ${w.toFixed(0)} 0`; }
    return `<path d="${s}" stroke="${col}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  };
  const beam = (x, y, ang, len, spread, op = 1) => `<g transform="translate(${x} ${y}) rotate(${ang})" opacity="${op}"><path d="M0 -5L${len} ${-spread}L${len} ${spread}L0 5Z" fill="url(#sb-td-beam)"/></g>`;
  const glow = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sb-td-candle)"/>`;
  const candle = (x, y, s = 1) => `<g filter="url(#sb-cut)"><ellipse cx="${x}" cy="${y}" rx="${17 * s}" ry="${5 * s}" fill="${GOLD}"/><rect x="${x - 5 * s}" y="${y - 30 * s}" width="${10 * s}" height="${30 * s}" fill="#f3ead3"/></g>
    <path d="M${x} ${y - 52 * s}C${x + 7 * s} ${y - 42 * s} ${x + 6 * s} ${y - 33 * s} ${x} ${y - 31 * s}C${x - 6 * s} ${y - 33 * s} ${x - 7 * s} ${y - 42 * s} ${x} ${y - 52 * s}Z" fill="#ffd36a"/>`;
  const chip = (x, y, t, o = {}) => { const w = t.length * 25 + 36; return `<g filter="url(#sb-cut)"><rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="4" fill="${o.bg || PAPER}"/></g><text x="${x}" y="${y + 9}" text-anchor="middle" ${F} font-weight="700" font-size="25" fill="${o.fg || INK}">${t}</text>`; };
  const pen = (x, y, t, size = 36, col = RED, gap) => `<text x="${x}" y="${y}" text-anchor="middle" ${PEN} font-size="${size}" fill="${col}">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? (gap || size * 1.1) : 0}">${l}</tspan>`).join('')}</text>`;
  const qmark = (x, y, r = 32) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><text x="${x}" y="${y + r * 0.42}" text-anchor="middle" ${F} font-weight="700" font-size="${r * 1.2}" fill="${PAPER}">?</text>`;

  // ───────── 백탑(밑동 가운데가 x,y. h=등실 지붕까지의 높이) ─────────
  function tower(x, y, h, o = {}) {
    const u = h / 100, X = (v) => (x + v * u).toFixed(1), Y = (v) => (y - v * u).toFixed(1), d = (v) => (v * u).toFixed(1);
    const glass = o.lit ? '#ffe9ad' : '#141b28';
    let posts = ''; for (let k = -20; k <= 20; k += 4) posts += `M${X(k)} ${Y(74)}V${Y(79)}`;
    let mull = ''; for (let k = -5.5; k <= 5.5; k += 5.5) mull += `M${X(k)} ${Y(78)}V${Y(90)}`;
    return `<g filter="url(#sb-cut)">
      <path d="M${X(-25)} ${Y(0)}V${Y(4)}L${X(-22)} ${Y(7)}H${X(22)}L${X(25)} ${Y(4)}V${Y(0)}Z" fill="#8d8a84"/>
      <path d="M${X(-19)} ${Y(7)}L${X(-13.5)} ${Y(72)}H${X(13.5)}L${X(19)} ${Y(7)}Z" fill="#ebe5d5"/>
      <path d="M${X(5)} ${Y(7)}L${X(4)} ${Y(72)}H${X(13.5)}L${X(19)} ${Y(7)}Z" fill="#c4bdab"/>
      <rect x="${X(-21)}" y="${Y(74)}" width="${d(42)}" height="${d(2.4)}" fill="${IRON}"/>
      <rect x="${X(-12)}" y="${Y(78)}" width="${d(24)}" height="${d(4.5)}" fill="#353a43"/>
      <rect x="${X(-11)}" y="${Y(90)}" width="${d(22)}" height="${d(12)}" fill="${glass}"/>
      <path d="M${X(-13.5)} ${Y(90)}Q${X(0)} ${Y(102)} ${X(13.5)} ${Y(90)}Z" fill="${IRON}"/><circle cx="${x}" cy="${Y(101.5)}" r="${d(1.8)}" fill="${IRON}"/>
    </g>
    <path d="${mull}M${X(-11)} ${Y(84)}H${X(11)}" stroke="${IRON}" stroke-width="${d(0.7)}"/>
    <path d="${posts}M${X(-21)} ${Y(79)}H${X(21)}" stroke="${IRON}" stroke-width="${d(0.55)}" fill="none"/>
    ${[22, 40, 58].map((v) => `<rect x="${X(-1.4)}" y="${Y(v + 4)}" width="${d(2.8)}" height="${d(4)}" fill="#2b3142"/>`).join('')}
    <rect x="${X(-3.5)}" y="${Y(15)}" width="${d(7)}" height="${d(8)}" fill="#2f5546"/>
    ${o.lit ? `<circle cx="${x}" cy="${Y(84)}" r="${d(26)}" fill="url(#sb-lamp)"/>` : ''}`;
  }
  // 관사(일본식 목조 단층, 기와지붕). o.door==='open' 이면 현관이 열려 불빛이 흘러나온다
  function house(x, y, w, o = {}) {
    const h = w * 0.4, r = w * 0.3, wall = o.wall || '#4f3d2c', roof = o.roof || '#2a2d33', f = (v) => v.toFixed(1);
    const wx = x + w * 0.1, ww = w * 0.36, wy = y - h * 0.78, wh = h * 0.48;
    let grid = ''; for (let k = 1; k < 4; k++) grid += `M${f(wx + ww * k / 4)} ${f(wy)}v${f(wh)}`; grid += `M${f(wx)} ${f(wy + wh / 2)}h${f(ww)}`;
    const dx = x + w * 0.62, dw = w * 0.24, dh = h * 0.82;
    const door = o.door === 'open'
      ? `<rect x="${f(dx)}" y="${f(y - dh)}" width="${f(dw)}" height="${f(dh)}" fill="#ffe3a0"/><path d="M${f(dx)} ${y}H${f(dx + dw)}L${f(dx + dw + w * 0.32)} ${y + 70}H${f(dx - w * 0.12)}Z" fill="#ffe3a0" opacity=".3"/><circle cx="${f(dx + dw / 2)}" cy="${f(y - dh / 2)}" r="${f(w * 0.4)}" fill="url(#sb-lamp)" opacity=".55"/>`
      : `<rect x="${f(dx)}" y="${f(y - dh)}" width="${f(dw)}" height="${f(dh)}" fill="#1a1512"/>`;
    return `<g filter="url(#sb-cut)"><rect x="${x}" y="${f(y - h)}" width="${w}" height="${f(h)}" fill="${wall}"/>
      <path d="M${f(x - w * 0.09)} ${f(y - h + 2)}Q${f(x + w * 0.1)} ${f(y - h - r * 0.45)} ${f(x + w * 0.2)} ${f(y - h - r)}H${f(x + w * 0.8)}Q${f(x + w * 0.9)} ${f(y - h - r * 0.45)} ${f(x + w * 1.09)} ${f(y - h + 2)}Z" fill="${roof}"/>
      <rect x="${f(x + w * 0.17)}" y="${f(y - h - r - w * 0.035)}" width="${f(w * 0.66)}" height="${f(w * 0.045)}" fill="${roof}"/></g>
      <rect x="${f(wx)}" y="${f(wy)}" width="${f(ww)}" height="${f(wh)}" fill="${o.lit === false ? '#2a3040' : WARM}"/><path d="${grid}" stroke="${wall}" stroke-width="${Math.max(1.5, w * 0.01).toFixed(1)}"/>
      ${door}${o.lit !== false ? `<circle cx="${f(wx + ww / 2)}" cy="${f(wy + wh / 2)}" r="${f(w * 0.3)}" fill="url(#sb-lamp)" opacity=".5"/>` : ''}
      ${o.name ? (() => { const px = (wx + ww + dx) / 2, n = [...o.name]; return `<rect x="${f(px - 26)}" y="${f(y - dh + 4)}" width="52" height="${n.length * 30 + 18}" fill="#e8dcc0"/><text x="${f(px)}" y="${f(y - dh + 4)}" text-anchor="middle" ${F} font-weight="700" font-size="26" fill="${INK}">${n.map((c, i) => `<tspan x="${f(px)}" dy="${i ? 30 : 34}">${c}</tspan>`).join('')}</text>`; })() : ''}`;
  }
  const radioHut = (x, y, w) => { const h = w * 0.55; return `<g filter="url(#sb-cut)"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#d9d4c6"/><rect x="${x - 4}" y="${y - h - 8}" width="${w + 8}" height="9" fill="#8d8a84"/></g><rect x="${x + w * 0.14}" y="${y - h * 0.72}" width="${w * 0.32}" height="${h * 0.38}" fill="${WARM}"/><rect x="${x + w * 0.62}" y="${y - h * 0.8}" width="${w * 0.22}" height="${h * 0.8}" fill="#3a3029"/><circle cx="${x + w * 0.3}" cy="${y - h * 0.5}" r="${w * 0.5}" fill="url(#sb-lamp)" opacity=".45"/>`; };
  const mast = (x, y, h, c = '#0f141e') => `<g stroke="${c}" fill="none"><path d="M${x} ${y}V${y - h}" stroke-width="6"/><path d="M${x - 18} ${y - h + 18}H${x + 18}M${x - 12} ${y - h * 0.55}H${x + 12}" stroke-width="4"/><path d="M${x} ${y - h + 10}L${x - h * 0.3} ${y}M${x} ${y - h + 10}L${x + h * 0.22} ${y}" stroke-width="1.5" opacity=".6"/></g>`;
  // 임해 시험소(이층 목조). 위층 오른쪽 창이 등대를 마주 보는 연구실
  function lab(x, y, w) {
    const h = w * 0.5, r = w * 0.17;
    let win = '';
    [[0, 0.1, 1], [0, 0.32, 0], [0, 0.54, 1], [1, 0.1, 0], [1, 0.32, 1], [1, 0.54, 0], [1, 0.76, 0]].forEach(([row, fx, lit]) => {
      win += `<rect x="${(x + w * fx).toFixed(0)}" y="${(y - h * (row ? 0.42 : 0.88)).toFixed(0)}" width="${(w * 0.12).toFixed(0)}" height="${(h * 0.3).toFixed(0)}" fill="${lit ? WARM : '#2a3142'}"/>`;
    });
    const lx = x + w * 0.74, ly = y - h * 0.9, lw = w * 0.18, lh = h * 0.36;
    return `<g filter="url(#sb-cut)"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#171c28"/><path d="M${x - 16} ${y - h}L${x + w * 0.16} ${y - h - r}H${x + w * 0.84}L${x + w + 16} ${y - h}Z" fill="#10141e"/><rect x="${x + w * 0.66}" y="${y - h - r - 26}" width="20" height="34" fill="#10141e"/></g>${win}
      <rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" fill="${WARM}"/><circle cx="${lx + lw / 2}" cy="${ly + lh / 2}" r="${w * 0.22}" fill="url(#sb-lamp)" opacity=".7"/>
      ${person({ kind: 'man', x: lx + lw * 0.6, y: ly + lh + 4, h: lh * 0.95, acc: 'hair', pose: 'reach' })}`;
  }
  // 화물선(물에 잠긴 선 가운데가 x,y)
  function ship(x, y, s, rot) {
    const c = '#0d121b';
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#sb-cut)">
      <path d="M-300 0L-292 -62H250L318 -98L300 -40L286 0Q0 22 -300 0Z" fill="${c}"/>
      <rect x="-70" y="-128" width="160" height="66" fill="#2c3342"/><rect x="-50" y="-168" width="110" height="42" fill="#353d4f"/>
      <rect x="10" y="-238" width="44" height="80" fill="${c}"/><rect x="10" y="-222" width="44" height="12" fill="#5e2a22"/>
      <path d="M-210 -62V-300M200 -62V-290" stroke="${c}" stroke-width="7"/>
      <path d="M-210 -300L-298 -62M-210 -300L-60 -168M200 -290L318 -98M200 -290L60 -168" stroke="${c}" stroke-width="2.5" fill="none"/>
      <path d="M-240 -110H-180M170 -110H230" stroke="${c}" stroke-width="5"/>
      ${[-40, -10, 20, 50].map((k) => `<circle cx="${k}" cy="-95" r="6" fill="#151b28"/>`).join('')}
    </g>`;
  }
  // 가자마가 말한 '유령' — 큰 삶은 문어 같은, 빨갛고 흐물흐물한 것
  const ghost = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <g filter="url(#sb-cut)"><path d="M-58 -20C-70 -78 -20 -108 18 -100C62 -92 82 -54 66 -10C60 8 52 18 46 28C60 50 76 64 74 92C72 104 62 106 58 98C64 84 52 66 34 52C38 76 34 104 22 124C16 132 6 128 10 118C18 100 20 80 18 60C10 84 0 110 -10 130C-16 138 -26 132 -20 122C-10 104 -4 84 -2 62C-12 84 -30 104 -44 112C-54 116 -58 106 -50 100C-36 90 -24 74 -20 56C-34 70 -56 78 -72 74C-82 70 -80 60 -70 60C-54 60 -40 50 -34 36C-48 20 -56 0 -58 -20Z" fill="#b5422c"/></g>
    <path d="M-40 -24C-46 -62 -14 -88 16 -86C-6 -74 -24 -52 -26 -20Z" fill="#efa088" opacity=".6"/><path d="M30 20C48 10 62 -8 64 -30C70 -2 58 22 36 32Z" fill="#7e2618" opacity=".55"/>
    <g stroke="#f2b7a2" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"><path d="M-30 50C-24 40 -14 36 -6 38"/><path d="M22 70C26 80 26 92 22 102"/><path d="M50 60C58 68 62 76 62 86"/></g>
    ${[[-6, 158, 7], [22, 146, 6], [66, 122, 5], [-46, 132, 5]].map(([a, b, r]) => `<path d="M${a} ${b - r * 2.4}C${a + r} ${b - r} ${a + r} ${b + r * 0.8} ${a} ${b + r * 0.8}C${a - r} ${b + r * 0.8} ${a - r} ${b - r} ${a} ${b - r * 2.4}Z" fill="#b5422c"/>`).join('')}</g>`;

  // ───────── 옆얼굴(200×240 상자, 오른쪽을 본다). 모자·머리칼은 머리 윤곽 밖으로 나와야 보인다 ─────────
  const KEPI = `<path d="M70 94C66 72 70 52 77 34C102 22 142 20 165 31C169 48 169 68 167 86C140 78 100 82 70 94Z"/><path d="M148 82C168 80 186 84 198 94C184 99 164 97 148 92Z"/><path d="M72 88C102 76 140 72 166 80" fill="none" stroke="${LT}" stroke-width="3" opacity=".55"/><circle cx="152" cy="58" r="7" fill="${LT}"/>`;
  const GLASS = `<circle cx="152" cy="100" r="11" fill="none" stroke="${LT}" stroke-width="3"/><path d="M141 100L104 97" stroke="${LT}" stroke-width="2.5"/>`;
  const KIMONO = `<path d="M96 240L134 196L146 204L114 240Z" fill="${LT}"/><path d="M122 240L150 208" stroke="${LT}" stroke-width="3"/>`;
  const PF = {
    // 늙은 등대지기: 제모, 희끗한 수염, 셔츠 깃
    t10_kazama: `<path d="${HEAD}"/>${KEPI}<g fill="#b9b1a2"><path d="M70 100C64 114 66 130 74 142L84 138C78 126 78 112 82 100Z"/><path d="M150 140C160 135 172 137 180 146C170 151 158 151 150 148Z"/><path d="M116 150C122 186 138 212 158 212C174 206 176 180 168 152C150 160 132 160 116 150Z"/></g><path d="M100 240L126 204L142 220L134 240Z" fill="${LT}"/>`,
    // 당직 등대지기: 제모, 목까지 채우는 깃
    t10_tomoda: `<path d="${HEAD}"/>${KEPI}<path d="M72 100C66 114 68 128 76 138L86 132C80 122 80 110 84 100Z"/><path d="M84 194L134 188L142 212" fill="none" stroke="${LT}" stroke-width="3.5"/><circle cx="156" cy="222" r="5" fill="${LT}"/><circle cx="166" cy="238" r="5" fill="${LT}"/>`,
    // 젊은 딸: 목덜미에 쪽, 비녀, 기모노 깃
    t10_midori: `<path d="${HEAD}"/><path d="M64 140C50 84 82 32 128 30C155 31 171 50 168 74C150 64 122 64 104 78C92 88 86 110 88 140Z"/><ellipse cx="68" cy="152" rx="27" ry="22"/><path d="M46 142L94 160" stroke="${LT}" stroke-width="3"/><path d="M98 120C94 142 98 162 106 174" fill="none" stroke="${INK}" stroke-width="5"/>${KIMONO}`,
    // 도모다의 아내: 정수리에 둥근 쪽, 빗
    t10_aki: `<path d="${HEAD}"/><path d="M62 132C46 86 74 40 120 36C150 34 168 50 168 72C146 62 116 64 98 80C86 92 82 110 84 132Z"/><ellipse cx="86" cy="38" rx="36" ry="25"/><rect x="66" y="12" width="40" height="7" rx="3" fill="${LT}"/>${KIMONO}`,
    // 시험소 소장: 헌팅캡, 안경, 세운 외투 깃
    t10_azumaya: `<path d="${HEAD}"/><path d="M68 90C64 60 86 34 122 30C152 28 174 44 178 66L200 77C184 86 150 86 120 86C100 86 84 88 68 90Z"/>${GLASS}<path d="M64 240L72 172L100 194L106 240Z"/><path d="M148 198L178 178L192 240H158Z"/><path d="M72 172L100 194M178 178L158 240" stroke="${LT}" stroke-width="2.5" fill="none" opacity=".7"/>`,
    // 무전 기사: 헤드폰, 안경, 가르마 머리
    t10_mitamura: `<path d="${HEAD}"/><path d="M66 112C58 70 86 38 124 36C150 36 166 50 167 68C142 60 112 62 94 74C80 84 74 98 76 114Z"/><path d="M100 104C94 72 96 46 114 30" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M100 104C94 72 96 46 114 30" fill="none" stroke="${LT}" stroke-width="3"/><ellipse cx="102" cy="122" rx="20" ry="25" stroke="${LT}" stroke-width="4"/>${GLASS}<path d="M102 147C98 182 106 212 122 240" fill="none" stroke="${LT}" stroke-width="3"/>`,
    // 소사: 작은 몸집, 머리띠
    t10_sano: `<g transform="translate(16 26) scale(.9)"><path d="${HEAD}"/><path d="M70 90C100 76 140 70 166 76L167 90C140 84 100 90 72 104Z" fill="${LT}"/><path d="M72 96L44 82L50 110Z" fill="${LT}"/><path d="M104 108C94 110 94 130 106 132" fill="none" stroke="${LT}" stroke-width="3"/></g>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = `sb-td-c${key}${cx}`;
    const ny = cy + ry + 24, w = Math.max(150, name.length * 27 + 34);
    const lines = (line || '').split('|').filter(Boolean);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${PF[key]}</g></g>
      <rect x="${cx - w / 2}" y="${ny}" width="${w}" height="44" rx="4" fill="${INK}"/><text x="${cx}" y="${ny + 31}" text-anchor="middle" ${F} font-weight="700" font-size="26" fill="${PAPER}">${name}</text>
      ${lines.map((l, i) => `<text x="${cx}" y="${ny + 76 + i * 30}" text-anchor="middle" ${F} font-size="23" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const band = `<rect width="1600" height="900" fill="${BG}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>`;

  // ───────── 곶 전경(1장·5장이 함께 쓴다). beam: 'sweep' 바다를 쓰는 빛, 'stopped' 이쪽을 향해 멈춘 빛 ─────────
  function capeScene(st = {}) {
    const TX = 1000, TY = 596, TH = 380, LY = TY - 84 * TH / 100;
    const b = st.beam === 'sweep' ? beam(TX, LY, 172, 1050, 100) + beam(TX, LY, -10, 640, 55, 0.35)
      : `<path d="M${TX} ${LY - 6}L-120 470L420 1000L${TX + 8} ${LY + 8}Z" fill="url(#sb-td-fan)" opacity=".8"/><circle cx="${TX}" cy="${LY}" r="260" fill="url(#sb-td-glare)"/>`;
    return `${DEF}<rect width="1600" height="900" fill="url(#sb-td-sky)"/>
      ${fog(3, 170, 470, 12, 0.16)}
      <rect y="500" width="1600" height="400" fill="url(#sb-td-sea)"/>${waves(5, 520, 880, 46)}
      ${b}
      <path d="M1600 548L1600 724L828 724C846 696 872 658 902 626L936 600C1020 594 1120 586 1240 578Z" fill="#141b29" filter="url(#sb-cut)"/>
      <path d="M936 600C1020 594 1120 586 1240 578L1600 548V562L1240 592C1120 600 1020 606 944 612Z" fill="#28324a"/>
      ${house(1110, 588, 96)}${house(1225, 580, 96)}${house(1340, 571, 96)}${radioHut(1452, 562, 84)}${mast(1562, 554, 236)}
      <path d="M1562 330Q1300 300 1080 305" stroke="#0f141e" stroke-width="2" fill="none"/>
      ${tower(TX, TY, TH, { lit: true })}
      ${fog(9, 560, 760, 9, 0.2)}
      <path d="M0 728C180 704 420 716 620 752C690 774 712 836 696 900H0Z" fill="#0c111a" filter="url(#sb-cut)"/>
      ${lab(80, 790, 340)}
      ${chip(1000, 668, '시오마키 등대')}${chip(250, 838, '임해 시험소')}
      ${st.extra || ''}`;
  }

  // ───────── 등실 안(깨진 창, 기운 렌즈, 젖은 바위, 쓰러진 도모다) ─────────
  function lampRoom() {
    const hole = 'M1186 302L1236 268L1268 296L1322 270L1360 318L1398 346L1374 404L1404 452L1338 498L1286 478L1240 506L1204 462L1172 410L1196 362Z';
    const cracks = [[1186, 302, 1090, 240], [1236, 268, 1240, 214], [1322, 270, 1380, 214], [1398, 346, 1468, 320], [1404, 452, 1468, 500], [1338, 498, 1360, 606], [1240, 506, 1210, 606], [1172, 410, 1090, 430], [1204, 462, 1120, 560]];
    const shards = rnd(77); let sh = '';
    for (let i = 0; i < 22; i++) { const x = 990 + shards() * 480, y = 752 + shards() * 14, s = 6 + shards() * 12; sh += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${s.toFixed(0)} ${(-s * 0.5).toFixed(0)}l${(s * 0.4).toFixed(0)} ${(s * 0.8).toFixed(0)}Z"/>`; }
    return `${DEF}<rect width="1600" height="900" fill="#0a0e16"/>
      <g filter="url(#sb-cut)"><path d="M100 196L800 150L1500 196V800H100Z" fill="#1b202c"/></g>
      <rect x="130" y="210" width="1340" height="400" fill="url(#sb-td-mist)"/>${fog(21, 250, 560, 10, 0.3, '#dfe5ee')}
      <g stroke="#0d1119" stroke-width="7"><path d="M130 540H1470M130 572H1470"/>${Array.from({ length: 23 }, (_, k) => `<path d="M${150 + k * 60} 540V610"/>`).join('')}</g>
      <path fill-rule="evenodd" d="M130 210H1470V610H130Z${hole}" fill="#c9d8e4" opacity=".22"/>
      <path d="${hole}" fill="none" stroke="#e8f0f4" stroke-width="5"/>
      <g stroke="#e8f0f4" stroke-width="2.5" opacity=".85">${cracks.map(([a, b, c, d]) => `<path d="M${a} ${b}L${(a + c) / 2 + 8} ${(b + d) / 2 - 6}L${c} ${d}"/>`).join('')}</g>
      <g fill="#0d1119"><rect x="126" y="210" width="12" height="400"/><rect x="316" y="210" width="12" height="400"/><rect x="506" y="210" width="12" height="400"/><rect x="696" y="210" width="12" height="400"/><rect x="886" y="210" width="12" height="400"/><rect x="1076" y="210" width="12" height="400"/><rect x="1272" y="210" width="12" height="54"/><rect x="1272" y="506" width="12" height="104"/><rect x="1462" y="210" width="12" height="400"/>
        <rect x="130" y="404" width="1040" height="9"/></g>
      <g filter="url(#sb-soft)" fill="#eef2f6" opacity=".35"><ellipse cx="1180" cy="400" rx="160" ry="40"/><ellipse cx="1050" cy="460" rx="200" ry="34"/><ellipse cx="1290" cy="380" rx="90" ry="60"/></g>
      <rect x="130" y="610" width="1340" height="150" fill="#2a303c"/><path d="M130 610H1470" stroke="#3e4552" stroke-width="6"/>
      <rect x="100" y="760" width="1400" height="40" fill="#4b3a2c"/>
      <path d="M1172 410L1404 452L1490 800H1060Z" fill="#cfdce8" opacity=".2"/><ellipse cx="1290" cy="730" rx="230" ry="70" fill="#cfdce8" opacity=".14"/>
      ${glow(470, 500, 480)}${glow(540, 500, 200)}
      <g filter="url(#sb-cut)"><rect x="770" y="636" width="170" height="124" fill="#1a1d23"/><rect x="700" y="616" width="310" height="24" fill="#3a3f48"/>${Array.from({ length: 16 }, (_, k) => `<rect x="${704 + k * 19}" y="608" width="9" height="9" fill="#3a3f48"/>`).join('')}</g>
      <g transform="rotate(7 855 616)"><g filter="url(#sb-cut)"><rect x="716" y="296" width="278" height="320" fill="#b7cdd0" opacity=".3"/></g>
        <rect x="716" y="296" width="278" height="320" fill="none" stroke="#b08d3e" stroke-width="9"/>
        <g fill="none" stroke="#eef3ec" opacity=".55" stroke-width="5">${[30, 60, 90, 118].map((r) => `<circle cx="855" cy="456" r="${r}"/>`).join('')}</g>
        <path d="M716 330H994M716 360H994M716 552H994M716 582H994" stroke="#eef3ec" stroke-width="3" opacity=".4"/><path d="M855 296V616" stroke="#b08d3e" stroke-width="5"/>
        <path d="M934 296H994V372L968 346L952 372L940 330Z" fill="#0a0e16"/><path d="M940 330L900 380M952 372L930 430" stroke="#eef3ec" stroke-width="2.5"/></g>
      ${person({ kind: 'man', x: 1452, y: 726, h: 310, rot: -90, acc: 'cap' })}
      <g filter="url(#sb-cut)"><path d="M1196 762L1178 690L1216 620L1300 592L1384 622L1412 700L1394 762Z" fill="#2b2e35" stroke="#6a7380" stroke-width="3"/></g>
      <path d="M1216 620L1300 592L1322 654L1236 676Z" fill="#454a54"/><path d="M1384 622L1412 700L1352 690Z" fill="#383c45"/>
      <g stroke="#e6eef6" stroke-width="4.5" stroke-linecap="round" fill="none" opacity=".8"><path d="M1232 636Q1262 620 1294 622"/><path d="M1366 650Q1384 666 1392 692"/><path d="M1202 712Q1212 696 1232 692"/></g>
      ${[[1230, 776], [1300, 778], [1380, 774]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="5" fill="#6d8396" opacity=".55"/>`).join('')}
      <g fill="#dfe9f0" opacity=".8">${sh}</g>
      <g filter="url(#sb-cut)"><rect x="140" y="742" width="210" height="18" fill="#0d0f13"/><path d="M150 742V660H340V742" stroke="#3a3f48" stroke-width="7" fill="none"/></g>
      ${person({ kind: 'man', x: 250, y: 760, h: 290, acc: 'cap', flip: true })}
      ${person({ kind: 'man', x: 430, y: 760, h: 300, acc: 'hair', pose: 'reach' })}${candle(538, 540, 1.1)}
      ${person({ kind: 'man', x: 610, y: 760, h: 318, acc: 'cap', pose: 'point' })}
      <rect x="100" y="196" width="1400" height="604" fill="none" stroke="#0d1119" stroke-width="16"/>`;
  }

  // ───────── 탑 밑동 안(초 하나, 녹색 문, 추 원통) + 가자마가 말한 장면 ─────────
  function towerBase() {
    const cloud = [[810, 380, 380, 120], [470, 330, 92], [600, 270, 104], [760, 246, 112], [930, 252, 108], [1080, 284, 98], [1170, 350, 86], [1110, 442, 90], [950, 482, 92], [780, 490, 92], [620, 478, 92], [490, 430, 90]];
    const shapes = (pad) => cloud.map(([x, y, a, b]) => (b ? `<ellipse cx="${x}" cy="${y}" rx="${a + pad}" ry="${b + pad}"/>` : `<circle cx="${x}" cy="${y}" r="${a + pad}"/>`)).join('');
    return `${DEF}<rect width="1600" height="900" fill="#14110e"/>
      <path d="M0 0H1600V840H0Z" fill="#2e2720"/><path d="M0 0C300 60 1300 60 1600 0V840H0Z" fill="#4a3f34"/>
      <g fill="#2a241e">${Array.from({ length: 9 }, (_, k) => `<path d="M${1000 + k * 64} ${720 - k * 66}h120v16h-120z"/>`).join('')}</g>
      ${glow(430, 600, 360)}
      <g filter="url(#sb-cut)"><rect x="760" y="0" width="92" height="840" fill="#2b2e35"/></g>${Array.from({ length: 12 }, (_, k) => `<circle cx="770" cy="${30 + k * 68}" r="4" fill="#41454e"/><circle cx="842" cy="${30 + k * 68}" r="4" fill="#41454e"/>`).join('')}
      <g filter="url(#sb-cut)"><rect x="70" y="520" width="190" height="320" fill="#1d1a16"/><rect x="86" y="536" width="158" height="304" fill="#2f5546"/></g><circle cx="230" cy="700" r="8" fill="${GOLD}"/>
      <rect y="836" width="1600" height="64" fill="#100d0b"/>
      ${person({ kind: 'man', x: 330, y: 846, h: 300, acc: 'cap', pose: 'reach' })}${candle(438, 622, 1.1)}
      ${person({ kind: 'man', x: 1190, y: 846, h: 318, acc: 'cap', flip: true })}${person({ kind: 'man', x: 1340, y: 846, h: 298, acc: 'hair', flip: true })}
      <circle cx="368" cy="548" r="9" fill="${LT}" filter="url(#sb-cut)"/><circle cx="392" cy="518" r="14" fill="${LT}" filter="url(#sb-cut)"/>
      <g fill="${LT}" filter="url(#sb-cut)">${shapes(12)}</g>
      <clipPath id="sb-td-dream">${shapes(0)}</clipPath>
      <g clip-path="url(#sb-td-dream)">
        <rect x="300" y="120" width="1000" height="480" fill="url(#sb-td-mist)"/>${fog(41, 200, 520, 8, 0.35, '#e6ebf2')}
        <rect x="300" y="120" width="240" height="300" fill="#141b28"/><path d="M300 120H540V420H300Z" fill="none" stroke="#0d1119" stroke-width="10"/><path d="M420 120V420M300 270H540" stroke="#0d1119" stroke-width="7"/>
        <path d="M470 210L510 236L488 270L524 300L500 330" stroke="#e8f0f4" stroke-width="3" fill="none"/>
        <rect x="300" y="420" width="1000" height="200" fill="#1d2433"/>
        <g stroke="#0d1119" stroke-width="9"><path d="M300 420H1300M300 452H1300"/>${Array.from({ length: 16 }, (_, k) => `<path d="M${330 + k * 62} 420V520"/>`).join('')}</g>
        ${ghost(930, 370, 1.25, 14)}<path d="M300 420H1300" stroke="#0d1119" stroke-width="9"/>
        <g stroke="#f2e6d2" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M820 300l-50 -20M810 340l-60 -6M832 262l-40 -34"/></g>
      </g>`;
  }

  // ───────── 남은 것들(돋보기 속 클로즈업) ─────────
  function lens(x, y, i, inner) {
    return `<g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
      <clipPath id="sb-td-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath><g clip-path="url(#sb-td-lens${i})">${inner}</g>`;
  }
  const clueMatches = (x, y) => {
    const r = rnd(19); let grit = '', sticks = '';
    for (let i = 0; i < 70; i++) grit += `<circle cx="${(x - 200 + r() * 400).toFixed(0)}" cy="${(y - 200 + r() * 400).toFixed(0)}" r="${(2 + r() * 4).toFixed(1)}" fill="${r() > 0.5 ? '#4a443a' : '#77705f'}"/>`;
    [[-120, 70, 30], [-60, 120, -50], [10, 140, 80], [90, 95, 10], [130, 30, -70], [-140, -30, 110], [60, -130, 40]].forEach(([a, b, rot]) => {
      sticks += `<g transform="translate(${x + a} ${y + b}) rotate(${rot})"><rect x="-4" y="-38" width="8" height="70" rx="2" fill="#e2cfa3"/><path d="M-6 -38C-6 -52 6 -52 6 -38Z" fill="#1b1512"/><rect x="-4" y="-38" width="8" height="18" fill="#2b241c"/></g>`;
    });
    return `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#5d564a"/>${grit}
      <g transform="translate(${x - 10} ${y - 30}) rotate(-14)" filter="url(#sb-cut)"><rect x="-80" y="-52" width="160" height="104" fill="#d9c79c"/><rect x="-80" y="-52" width="160" height="22" fill="#8e3a24"/><rect x="-80" y="30" width="160" height="22" fill="#8e3a24"/><rect x="-56" y="-22" width="112" height="44" fill="#efe4cc"/><path d="M-42 -8H42M-42 4H30M-42 14H36" stroke="#5a4a36" stroke-width="4"/></g>${sticks}`;
  };
  const clueStairs = (x, y) => {
    let s = `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#16181d"/>`;
    for (let k = 0; k < 4; k++) {
      const tx = x - 230 + k * 120, ty = y + 90 - k * 100;
      s += `<path d="M${tx} ${ty}h170l30 -20h-170z" fill="#6a717d"/><rect x="${tx}" y="${ty}" width="170" height="100" fill="#3b4049"/><path d="M${tx} ${ty}h170" stroke="#8a919c" stroke-width="3"/>`;
      for (let j = 0; j < 5; j++) s += `<path d="M${tx + 22 + j * 30} ${ty - 5}l10 -10" stroke="#8a919c" stroke-width="3"/>`;
    }
    s += `<path d="M${x - 60} ${y - 112}c40 -10 110 -6 150 4c-20 14 -110 18 -150 -4z" fill="#5e0f0f"/>
      <path d="M${x - 10} ${y - 110}c-6 30 4 60 -2 96c-2 12 10 12 10 0c-2 -30 6 -60 6 -96z" fill="#7a1414"/>
      <path d="M${x + 50} ${y - 108}c-4 20 2 40 -2 62c-1 9 8 9 8 0c-1 -20 4 -40 4 -62z" fill="#7a1414"/>
      ${[[x - 6, y + 4, 9], [x - 8, y + 70, 8], [x + 54, y - 14, 7], [x + 50, y + 60, 6]].map(([a, b, r]) => `<path d="M${a} ${b - r * 2.2}C${a + r} ${b - r} ${a + r} ${b + r * 0.8} ${a} ${b + r * 0.8}C${a - r} ${b + r * 0.8} ${a - r} ${b - r} ${a} ${b - r * 2.2}Z" fill="#7a1414"/>`).join('')}
      <ellipse cx="${x - 20}" cy="${y + 96}" rx="46" ry="9" fill="#5e0f0f"/>`;
    return s;
  };
  const clueRock = (x, y) => `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#3b4252"/><path d="M${x - 200} ${y + 120}H${x + 200}V${y + 200}H${x - 200}Z" fill="#2a303c"/>
    <g filter="url(#sb-cut)"><path d="M${x - 150} ${y + 120}L${x - 168} ${y + 20}L${x - 100} ${y - 92}L${x + 10} ${y - 130}L${x + 120} ${y - 86}L${x + 166} ${y + 10}L${x + 140} ${y + 120}Z" fill="#2a2d33"/></g>
    <path d="M${x - 100} ${y - 92}L${x + 10} ${y - 130}L${x + 30} ${y - 40}L${x - 70} ${y - 10}Z" fill="#454a54"/><path d="M${x + 120} ${y - 86}L${x + 166} ${y + 10}L${x + 70} ${y + 4}Z" fill="#383c45"/>
    <g stroke="#eef4fa" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"><path d="M${x - 70} ${y - 70}Q${x - 30} ${y - 96} ${x} ${y - 100}"/><path d="M${x + 90} ${y - 50}Q${x + 120} ${y - 30} ${x + 134} ${y}"/><path d="M${x - 140} ${y + 40}Q${x - 130} ${y + 10} ${x - 110} ${y}"/></g>
    ${[[x - 40, y + 140], [x + 60, y + 150], [x + 130, y + 138]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="30" ry="6" fill="#7f93a6" opacity=".6"/>`).join('')}
    ${[[x - 20, y + 40], [x + 60, y + 70], [x - 90, y + 80]].map(([a, b]) => `<path d="M${a} ${b - 16}C${a + 7} ${b - 6} ${a + 7} ${b + 6} ${a} ${b + 6}C${a - 7} ${b + 6} ${a - 7} ${b - 6} ${a} ${b - 16}Z" fill="#cfe0ec" opacity=".85"/>`).join('')}`;

  // ───────── 회중시계(11시 51분 무렵) ─────────
  function watch(cx, cy, r) {
    const hand = (deg, len, w, c) => { const a = deg * Math.PI / 180; return `<path d="M${cx} ${cy}L${(cx + Math.sin(a) * len).toFixed(1)} ${(cy - Math.cos(a) * len).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    let ticks = ''; for (let k = 0; k < 12; k++) { const a = k * 30 * Math.PI / 180, r1 = r * 0.8, r2 = r * (k % 3 ? 0.88 : 0.92); ticks += `<path d="M${(cx + Math.sin(a) * r1).toFixed(1)} ${(cy - Math.cos(a) * r1).toFixed(1)}L${(cx + Math.sin(a) * r2).toFixed(1)} ${(cy - Math.cos(a) * r2).toFixed(1)}" stroke="${INK}" stroke-width="${k % 3 ? 3 : 6}"/>`; }
    return `<g filter="url(#sb-cut)"><circle cx="${cx}" cy="${cy - r - 18}" r="${r * 0.14}" fill="none" stroke="${GOLD}" stroke-width="${r * 0.07}"/><rect x="${cx - r * 0.07}" y="${cy - r - 12}" width="${r * 0.14}" height="16" fill="${GOLD}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${GOLD}"/></g>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.9}" fill="#f6efdf"/>${ticks}
      <circle cx="${cx}" cy="${cy + r * 0.45}" r="${r * 0.2}" fill="none" stroke="${INK}" stroke-width="2"/><path d="M${cx} ${cy + r * 0.45}l${r * 0.12} ${-r * 0.1}" stroke="${RED}" stroke-width="2.5"/>
      ${hand(355.5, r * 0.45, 7, INK)}${hand(306, r * 0.72, 4.5, INK)}<circle cx="${cx}" cy="${cy}" r="6" fill="${INK}"/>`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳
    { cap: '한밤중에 등댓불이 꺼졌다. 당직을 서던 등대지기 도모다는 불러도 대답이 없었다.', svg: () => page(capeScene({ beam: 'sweep' })) },
    // 2. 사람들 — 등대지기 두 집
    { cap: '시오마키곶의 등대는 두 집이 번갈아 지켰다.', people: [['가자마', '그날 밤 비번이던 등대지기'], ['미도리', '가자마의 딸'], ['도모다', '그날 밤 당직이던 등대지기'], ['아키', '도모다의 아내']], svg: () => page(`${band}
        ${tie(260, 330, 620, 330, '부녀')}${tie(620, 330, 980, 330, '동료')}${tie(980, 330, 1340, 330, '부부')}
        ${cam(260, 330, 't10_midori', '미도리', '가자마의 딸|몸이 아파 누워 있었다고', 0.9)}
        ${cam(620, 330, 't10_kazama', '가자마 조로쿠', '늙은 등대지기|그 밤은 비번', 0.9)}
        ${cam(980, 330, 't10_tomoda', '도모다', '등대지기|그 밤의 당직', 0.9)}
        ${cam(1340, 330, 't10_aki', '아키', '도모다의 아내|집에서 바느질을 했다', 0.9)}
        <path d="M620 598Q626 700 760 716" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(794, 716)}
        ${pen(794, 784, '그는 무엇을|숨기고 있을까?', 36)}`, BG) },
    // 3. 사람들 — 구내의 무전 기사·소사, 만 건너 시험소의 소장
    { cap: '나는 만 건너 시험소에서 당직을 섰다. 안개 너머로 등대가 보였다.', people: [['아즈마야', '내가 일하는 시험소의 소장'], ['미타무라', '등대 무전 기사'], ['사노', '기사의 관사에 사는 심부름꾼']], svg: () => page(`${band}
        <g fill="none" stroke="#9fb0c0" stroke-width="6" stroke-linecap="round" opacity=".8">${[530, 566, 602].map((x) => `<path d="M${x} 90${Array.from({ length: 12 }, (_, k) => `q${k % 2 ? -16 : 16} 32 0 64`).join('')}"/>`).join('')}</g>
        ${cam(290, 330, 't10_azumaya', '아즈마야 소장', '임해 시험소 소장|바다 생물이라면 훤하다', 0.95)}
        ${tie(880, 330, 1260, 330, '한 관사')}
        ${cam(880, 330, 't10_mitamura', '미타무라', '무전 기사|그때 무전실에 있었다', 0.95)}
        ${cam(1260, 330, 't10_sano', '사노', '소사|기사의 관사 골방에 산다', 0.95)}
        <path d="M880 610Q890 706 1030 716" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(1064, 716)}
        ${pen(1064, 784, '무전은 왜 하필|그때 끊겼을까?', 36)}`, BG) },
    // 4. 소문
    { cap: '안개 낀 밤이면 저 등대가 다른 등대처럼 빛난다는 소문이 돌았다.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-td-sky)"/>${fog(51, 180, 520, 14, 0.2)}
        <rect y="480" width="1600" height="420" fill="url(#sb-td-sea)"/>${waves(53, 500, 880, 50)}
        <path d="M1240 500C1320 470 1500 460 1600 452V520H1240Z" fill="#141b29"/>
        ${beam(1430, 500 - 84 * 1.7, 186, 900, 70, 0.8)}${tower(1430, 500, 170, { lit: true })}
        ${ship(600, 690, 0.95, 9)}
        <g fill="#0d121b" filter="url(#sb-cut)"><path d="M300 760L340 718L390 740L430 706L470 760Z"/><path d="M760 742L800 712L850 728L880 704L930 744Z"/></g>
        <g fill="#e8eef4" opacity=".6"><path d="M250 760q40 -26 80 -6q30 -24 70 0q40 -20 80 4q-60 20 -230 2z"/><path d="M740 746q40 -22 80 -4q40 -22 90 2q-80 16 -170 2z"/></g>
        ${fog(57, 600, 840, 9, 0.22)}
        <path d="M1428 357Q1150 330 900 470" stroke="${RED}" stroke-width="5" stroke-dasharray="16 12" fill="none"/>${qmark(1160, 372, 34)}
        <g transform="rotate(-3 1170 500)" filter="url(#sb-cut)"><rect x="960" y="440" width="420" height="124" fill="#f3ead3"/></g>
        ${pen(1170, 490, '안개 밤의 불빛과|암초에 걸린 배?', 40)}
        <circle cx="1170" cy="446" r="10" fill="${RED}"/>`) },
    // 5. 그날 밤(1) — 멈춘 불빛
    { cap: '1935년 6월, 자정 무렵이었다. 바다를 훑던 불빛이 시험소 쪽에서 멈췄다. 이내 사방이 캄캄해졌다.', svg: () => page(capeScene({ beam: 'stopped', extra: watch(1380, 760, 104) })) },
    // 6. 그날 밤(2) — 캄캄한 탑, 유리 깨지는 소리
    { cap: '가자마는 유리 깨지는 소리에 잠을 깼다고 했다. “도모다 군!” 대답이 없었다.', dark: true, svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-td-sky)"/>${fog(31, 200, 600, 12, 0.2)}
        ${tower(1180, 830, 560)}
        <g fill="#e8f0f4">${(() => { const r = rnd(61); let s = ''; for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 70 + r() * 150, x = 1180 + Math.cos(a) * d, y = 360 + Math.sin(a) * d * 0.8, z = 6 + r() * 12; s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${z.toFixed(0)} ${(-z * 0.6).toFixed(0)}l${(z * 0.3).toFixed(0)} ${z.toFixed(0)}Z" transform="rotate(${(r() * 90).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; } return s; })()}</g>
        <g stroke="#fff4d6" stroke-width="7" fill="none" stroke-linecap="round"><path d="M1270 330l40 -16M1268 372l46 6M1090 330l-40 -16M1092 372l-46 6"/></g>
        <text x="1300" y="270" ${F} font-weight="700" font-size="58" fill="#fff4d6" transform="rotate(8 1300 270)">쨍그랑!</text>
        <path d="M0 826H1600V900H0Z" fill="#17191e"/>
        ${house(70, 830, 470, { door: 'open', name: '가자마' })}
        ${person({ kind: 'man', x: 740, y: 846, h: 310, pose: 'shock', acc: 'cap' })}
        <g filter="url(#sb-cut)"><path d="M640 410h240a26 26 0 0 1 26 26v44a26 26 0 0 1 -26 26h-130l-30 34 4-34h-84a26 26 0 0 1 -26 -26v-44a26 26 0 0 1 26 -26z" fill="${PAPER}"/></g>
        <text x="760" y="472" text-anchor="middle" ${F} font-weight="700" font-size="42" fill="${INK}">도모다 군!</text>
        ${fog(37, 700, 840, 8, 0.22)}`) },
    // 7. 그날 밤(3) — 등실
    { cap: '등실에 도모다가 쓰러져 있었다. 창은 깨져 있었고 바닷물에 젖은 큰 바위가 놓여 있었다.', svg: () => page(lampRoom()) },
    // 8. 수상한 이야기 — 가자마의 유령
    { cap: '가자마는 자신이 탑에서 본 것을 이렇게 불렀다. "저는 태어나서 처음으로 유령을 보았습니다."', svg: () => page(towerBase()) },
    // 9. 남은 것들
    { cap: '탑 안팎에는 이상한 흔적들이 남아 있었다.', svg: () => page(`
        <rect width="1600" height="900" fill="${BG}"/>
        ${lens(330, 420, 0, clueMatches(330, 420))}${lens(800, 420, 1, clueStairs(800, 420))}${lens(1270, 420, 2, clueRock(1270, 420))}
        <g ${PEN} font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="716">흙바닥에 그어 버린 성냥 일곱</text><text x="800" y="716">꼭대기 계단의 핏방울</text><text x="1270" y="716">따개비 하나 없는 젖은 바위</text></g>`, BG) },
    // 10. 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[310, 230], [1290, 230], [310, 650], [1290, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="320" width="240" height="230" fill="#1f2a40"/></g>${beam(800, 391, 170, 110, 26, 0.9)}${beam(800, 391, 10, 110, 26, 0.9)}${tower(800, 532, 150, { lit: true })}
        <text x="800" y="590" text-anchor="middle" ${F} font-weight="700" font-size="30" fill="${PAPER}">시오마키 등대</text>
        ${[[310, 230, '바위는 어떻게|30 m 위로 올라왔을까?', -4], [1290, 230, '가자마가 본|유령의 정체는?', 3], [310, 650, '누가 도모다를|해쳤을까?', 2], [1290, 650, '안개 밤의 소문은|정말일까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 210}" y="${y - 100}" width="420" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" ${PEN} font-size="50" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },
    // 11. 탐정 — 시험소 연구실의 나
    { cap: '그 밤 시험소 당번은 나. 먼저 회중시계로 맞은편 등대의 섬광을 재어 보자.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="#14110e"/>
        <g filter="url(#sb-cut)"><path d="M120 184L800 144L1480 184V786H120Z" fill="#2a2433"/></g>
        <rect x="150" y="196" width="1300" height="560" fill="#d8d3c4"/><rect x="150" y="744" width="1300" height="36" fill="url(#sb-boards)"/>
        <clipPath id="sb-td-win"><rect x="990" y="262" width="370" height="330"/></clipPath>
        <g clip-path="url(#sb-td-win)"><rect x="990" y="262" width="370" height="330" fill="url(#sb-td-sky)"/><rect x="990" y="500" width="370" height="92" fill="url(#sb-td-sea)"/>
          <path d="M1180 520C1250 500 1320 496 1360 494V540H1180Z" fill="#141b29"/>${beam(1290, 522 - 84 * 1.4, 188, 300, 34)}${tower(1290, 522, 140, { lit: true })}${fog(71, 300, 580, 6, 0.3)}</g>
        <g fill="#efe9da"><rect x="974" y="246" width="402" height="16"/><rect x="974" y="592" width="402" height="18"/><rect x="974" y="246" width="16" height="364"/><rect x="1360" y="246" width="16" height="364"/><rect x="1167" y="262" width="10" height="330"/><rect x="990" y="420" width="370" height="10"/></g>
        <g fill="#cfc6b0">${[[200, 330], [200, 430], [200, 530]].map(([x, y]) => `<rect x="${x}" y="${y}" width="230" height="10"/>`).join('')}</g>
        <g fill="#8fa89a" opacity=".75" stroke="${INK}" stroke-width="3">${[[214, 270, 40, 60], [270, 282, 34, 48], [320, 262, 44, 68], [380, 286, 30, 44], [220, 380, 36, 50], [276, 366, 46, 64], [340, 384, 34, 46], [230, 476, 44, 54], [300, 488, 30, 42], [350, 470, 50, 60]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join('')}</g>
        <line x1="640" y1="196" x2="640" y2="330" stroke="${INK}" stroke-width="4"/><circle cx="640" cy="420" r="300" fill="url(#sb-lamp)" opacity=".7"/><path d="M596 360L610 330H670L684 360Z" fill="#3b4a3a" filter="url(#sb-cut)"/><circle cx="640" cy="366" r="10" fill="${WARM}"/>
        <g filter="url(#sb-cut)"><rect x="450" y="600" width="420" height="26" fill="#1f1a17"/><rect x="466" y="626" width="20" height="120" fill="#1f1a17"/><rect x="834" y="626" width="20" height="120" fill="#1f1a17"/>
          <path d="M540 600V588H600V600ZM560 588L556 520L600 474L612 486L578 524L590 588ZM592 470L616 446L634 464L610 488Z" fill="#1f1a17"/></g>
        <g filter="url(#sb-cut)"><path d="M660 600L668 574H800L808 600Z" fill="#f3ead3"/></g><path d="M676 586H726M676 594H720M744 586H794M744 594H790" stroke="#9a8f78" stroke-width="2"/>
        ${[[480, 594], [520, 596]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="5" fill="#cfe0dc" stroke="${INK}" stroke-width="2"/>`).join('')}
        ${person({ kind: 'man', x: 960, y: 760, h: 400, pose: 'reach', acc: 'hair' })}
        <path d="M1030 520Q1070 520 1094 466" stroke="${GOLD}" stroke-width="3" fill="none"/>
        <g filter="url(#sb-cut)"><circle cx="1104" cy="452" r="22" fill="${GOLD}"/></g><circle cx="1104" cy="452" r="17" fill="#f6efdf"/><path d="M1104 452V440M1104 452l-8 -6" stroke="${INK}" stroke-width="3"/>`) },
    // 12. 빈 진상 페이지
    { cap: '시험소에서 탑 꼭대기까지. 그날 밤의 불빛을 세 장에 걸쳐 좇는다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['안개 속의 불빛', '탑을 오르다', '끊어진 밧줄'].map((t, i) => { const x = 500 + i * 300; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" ${F} font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="572" text-anchor="middle" ${F} font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
