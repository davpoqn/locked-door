// 〈흑사관〉 시작 그림책 — 쇼와 7년 1월, 가나가와 분지 바닥의 고딕 성관. 가문과 네 악사, 열지 않는 방의 빛나는 밤, 깨어나는 종·시계·갑옷, 남은 흔적·질문·탐정, 그리고 빈 진상 페이지 넷.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기는 그리지 않는다(보이는 그대로의 사건만).
G.registerStory('13-kokushikan', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, oaks, person, PROFILE, HEAD } = K;
  const LT = '#e9dfc8', BG = '#e6d9bd';
  const F = 'font-family="Gowun Batang"', PEN = 'font-family="Nanum Pen Script"';
  const OAKD = '#3a2a1a', MAHO = '#5b2a1c', BRASS = '#b08d3c', SILVER = '#8d867a';
  const GLASS = ['#2a4a8a', '#9a2a2a', '#c8a030', '#3a6a3a', '#5a3a6a'];
  const f1 = (n) => +n.toFixed(1);

  // ───────── 이 책만의 정의(ID는 sb-kk-) ─────────
  const DEF = `<defs>
    <radialGradient id="sb-kk-glow"><stop offset="0" stop-color="#f2faff" stop-opacity=".95"/><stop offset=".4" stop-color="#a8d6f2" stop-opacity=".55"/><stop offset="1" stop-color="#7ab8e0" stop-opacity="0"/></radialGradient>
    <radialGradient id="sb-kk-amber"><stop offset="0" stop-color="#e0a050" stop-opacity=".8"/><stop offset=".5" stop-color="#b8743a" stop-opacity=".28"/><stop offset="1" stop-color="#b8743a" stop-opacity="0"/></radialGradient>
    <linearGradient id="sb-kk-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a93ad" stop-opacity="0"/><stop offset=".6" stop-color="#a39cb5" stop-opacity=".35"/><stop offset="1" stop-color="#a39cb5" stop-opacity="0"/></linearGradient>
    <linearGradient id="sb-kk-gray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c7383"/><stop offset=".7" stop-color="#b2b4b2"/><stop offset="1" stop-color="#cdc9be"/></linearGradient>
    <linearGradient id="sb-kk-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2540"/><stop offset="1" stop-color="#4a5878"/></linearGradient>
    <pattern id="sb-kk-mosaic" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#6e2a2e"/><path d="M24 4L44 24L24 44L4 24Z" fill="#a493b0"/><path d="M24 14L34 24L24 34L14 24Z" fill="#6e2a2e"/></pattern>
    <filter id="sb-kk-blur" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="sb-kk-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
  </defs>`;

  // ───────── 작은 도구들 ─────────
  const chip = (x, y, t, red, fs = 23) => { const w = t.length * (fs + 1) + 34; return `<rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="22" fill="${red ? RED : INK}"/><text x="${x}" y="${y + 8}" text-anchor="middle" ${F} font-weight="700" font-size="${fs}" fill="${PAPER}">${t}</text>`; };
  const qmark = (x, y, r = 32) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><text x="${x}" y="${(y + r * 0.42).toFixed(0)}" text-anchor="middle" ${F} font-weight="700" font-size="${(r * 1.2).toFixed(0)}" fill="${PAPER}">?</text>`;
  const pen = (x, y, t, size = 36, col = RED, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" ${PEN} font-size="${size}" fill="${col}">${t}</text>`;
  const tie = (x1, y1, x2, y2, label) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="4"/>${chip((x1 + x2) / 2, (y1 + y2) / 2, label)}`;
  const band = `<rect width="1600" height="900" fill="${BG}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>`;
  const birds = (pts, col = '#0d0c12') => `<g fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round">${pts.map(([x, y, s = 1]) => `<path d="M${x - 14 * s} ${y}q${7 * s} ${-8 * s} ${14 * s} 0q${7 * s} ${-8 * s} ${14 * s} 0"/>`).join('')}</g>`;
  const stars = (n, seed, y1 = 330) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(30 + r() * (y1 - 30)).toFixed(0)}" r="${(1.5 + r() * 2).toFixed(1)}"/>`; return `<g fill="#fff7dd" opacity=".8">${s}</g>`; };
  // 사람 실루엣과 같은 좌표(발끝 0, 키 1)에 덧그리는 장신구
  const over = (x, y, h, flip, svg, col = INK) => `<g transform="translate(${x} ${y}) scale(${flip ? -h : h} ${h})" fill="${col}">${svg}</g>`;
  const BOWLER = '<path d="M-.068 -.95Q-.068 -1.045 0 -1.045Q.068 -1.045.068 -.95Z"/><ellipse cy="-.952" rx=".1" ry=".018"/>';
  const COAT = '<path d="M-.125 -.78L-.175 -.22L.175 -.22L.125 -.78Z"/>';
  const SHAWL = '<path d="M-.1 -.84Q0 -.8.1 -.84L.13 -.66Q0 -.6-.13 -.66Z"/>';

  // 12궁 장미창
  function rose(cx, cy, r, o = {}) {
    const Pn = (a, rr) => [f1(cx + Math.cos(a) * rr), f1(cy + Math.sin(a) * rr)];
    const P = (a, rr) => Pn(a, rr).join(' ');
    let s = '', lead = '';
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2 - Math.PI / 2 - Math.PI / 12, a1 = a0 + Math.PI / 6, ri = r * 0.4, ro = r * 0.9, [mx, my] = Pn((a0 + a1) / 2, r * 0.65);
      s += `<path d="M${P(a0, ri)}L${P(a0, ro)}A${f1(ro)} ${f1(ro)} 0 0 1 ${P(a1, ro)}L${P(a1, ri)}A${f1(ri)} ${f1(ri)} 0 0 0 ${P(a0, ri)}Z" fill="${GLASS[(i * 2) % 5]}"/><circle cx="${mx}" cy="${my}" r="${f1(r * 0.12)}" fill="${GLASS[(i * 2 + 2) % 5]}"/>`;
      lead += `M${P(a0, ri)}L${P(a0, r * 0.97)}`;
    }
    return `<g opacity="${o.op ?? 1}">${o.glow ? `<circle cx="${cx}" cy="${cy}" r="${f1(r * 2.3)}" fill="url(#sb-lamp)" opacity="${o.glow}"/>` : ''}
      <circle cx="${cx}" cy="${cy}" r="${f1(r * 1.06)}" fill="#24201e"/>${s}<circle cx="${cx}" cy="${cy}" r="${f1(r * 0.36)}" fill="${GLASS[2]}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.15)}" fill="${GLASS[1]}"/>
      <g fill="none" stroke="#24201e" stroke-width="${f1(r * 0.05)}"><path d="${lead}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.4)}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.9)}"/></g></g>`;
  }
  const lancet = (x, y, w, h, fill) => `<path d="M${f1(x - w / 2)} ${y + h}V${y}L${x} ${f1(y - w * 0.6)}L${f1(x + w / 2)} ${y}V${y + h}Z" fill="${fill}"/>`;

  // 고딕 성관(가운데 아래가 원점): 양 끝 탑, 가파른 지붕, 장밋빛 예배당 정면, 그 뒤 종루와 첨탑
  function castle(cx, base, s, o = {}) {
    const c = o.c || '#211e2a', c2 = o.c2 || '#3b2d35', dim = o.dim || '#363a50', r = rnd(o.seed || 13), lit = o.lit ?? 0.5;
    let wins = '';
    for (const [y, h] of [[-200, 56], [-105, 72]]) for (const m of [-1, 1]) for (const k of [211, 276, 341, 406]) {
      if (y === -105 && m === -1 && k === 211) continue; // 현관 자리
      wins += lancet(m * k, y, 28, h, r() < lit ? WARM : dim);
    }
    for (const m of [-1, 1]) wins += lancet(m * 505, -255, 22, 46, r() < lit ? WARM : dim) + lancet(m * 505, -140, 22, 52, dim);
    return `<g transform="translate(${cx} ${base}) scale(${s})">
      <g fill="${c}" filter="url(#sb-cut)">
        <path d="M-72 -640L0 -880L72 -640Z"/><rect x="-3" y="-918" width="6" height="44"/><rect x="-15" y="-904" width="30" height="6"/>
        <rect x="-56" y="-645" width="112" height="210"/><path d="M-64 -645l10 -44 10 44zM44 -645l10 -44 10 44z"/>
        <path d="M-492 -235L-430 -340H430L492 -235Z"/><rect x="-470" y="-236" width="940" height="236"/>
        ${[-380, 380].map((x) => `<rect x="${x - 13}" y="-388" width="26" height="62"/>`).join('')}
        ${[-310, -220, 220, 310].map((x) => `<path d="M${x - 22} -262V-292L${x} -318L${x + 22} -292V-262Z"/>`).join('')}
        ${[-1, 1].map((m) => `<rect x="${m > 0 ? 445 : -565}" y="-330" width="120" height="330"/><rect x="${m > 0 ? 437 : -573}" y="-346" width="136" height="18"/><path d="M${m * 505 - 80} -346L${m * 505} -505L${m * 505 + 80} -346Z"/><rect x="${m * 505 - 2}" y="-535" width="4" height="36"/>`).join('')}
      </g>
      ${[-22, 22].map((x) => lancet(x, -600, 22, 62, o.bell ? '#6a5a3a' : dim)).join('')}
      <g fill="${c2}" filter="url(#sb-cut)"><rect x="-140" y="-400" width="280" height="400"/><path d="M-162 -398L0 -525L162 -398Z"/>${[-150, 150].map((x) => `<path d="M${x - 12} -398l12 -64 12 64z"/>`).join('')}</g>
      ${wins}${[-80, 80].map((x) => lancet(x, -180, 30, 130, '#4a3e62')).join('')}
      <path d="M-40 0V-90L0 -126L40 -90V0Z" fill="#160f0c"/><path d="M-233 0V-72Q-233 -96 -211 -102Q-189 -96 -189 -72V0Z" fill="#160f0c"/>
      ${rose(0, -300, 84, { glow: o.roseGlow })}
    </g>`;
  }
  // 성벽과 망루 문
  function rampart(cx, base, s, c = '#2a2633') {
    let cren = ''; for (let x = -640; x <= 620; x += 44) if (Math.abs(x + 12) > 100) cren += `<rect x="${x}" y="-88" width="24" height="20"/>`;
    return `<g transform="translate(${cx} ${base}) scale(${s})"><g fill="${c}" filter="url(#sb-cut)">
      <rect x="-650" y="-70" width="1300" height="70"/>${cren}
      <rect x="-80" y="-175" width="160" height="175"/>${[-80, -40, 0, 40].map((x) => `<rect x="${x}" y="-197" width="24" height="24"/>`).join('')}
      ${[-1, 1].map((m) => `<rect x="${m * 650 - 34}" y="-130" width="68" height="130"/><path d="M${m * 650 - 44} -130L${m * 650} -205L${m * 650 + 44} -130Z"/>`).join('')}</g>
      <path d="M-36 0V-82L0 -116L36 -82V0Z" fill="#0d0c10"/><g stroke="${c}" stroke-width="5">${[-24, -12, 0, 12, 24].map((x) => `<path d="M${x} 0V-104"/>`).join('')}</g></g>`;
  }

  // 일본식 갑옷(발끝 0, 키 1). hang 이면 천장 끈
  function yoroi(x, y, h, cord, o = {}) {
    const C = o.c || '#1c1916';
    return `<g transform="translate(${x} ${y}) scale(${h})" filter="url(#sb-cut)">
      ${o.hang ? '<path d="M-.1 -.79L-.13 -1.7M.1 -.79L.13 -1.7" stroke="#7a6a50" stroke-width=".01"/>' : ''}
      <g fill="${C}"><path d="M-.105 -.875Q-.105 -.985 0 -.985Q.105 -.985.105 -.875Z"/><path d="M-.12 -.88L-.2 -.785L.2 -.785L.12 -.88Z"/><rect x="-.05" y="-.875" width=".1" height=".075"/>
        <path d="M-.23 -.78L-.12 -.785L-.125 -.585L-.25 -.6Z"/><path d="M.23 -.78L.12 -.785L.125 -.585L.25 -.6Z"/><path d="M-.12 -.79H.12L.105 -.5H-.105Z"/>
        ${[-.118, -.058, 0, .058].map((k) => `<rect x="${k}" y="-.5" width=".055" height=".16"/>`).join('')}
        <rect x="-.09" y="-.35" width=".07" height=".29"/><rect x=".02" y="-.35" width=".07" height=".29"/><path d="M-.1 -.07H-.01V0H-.12Z"/><path d="M.01 -.07H.1L.12 0H.01Z"/></g>
      <path d="M-.025 -.96L-.11 -1.13L-.088 -1.135L0 -.99L.088 -1.135L.11 -1.13L.025 -.96Z" fill="${GOLD}"/>
      <g stroke="${cord}" stroke-width=".013" fill="none">${[-.74, -.68, -.62, -.56].map((k) => `<path d="M-.11 ${k}H.11"/>`).join('')}${[-.74, -.69, -.64].map((k) => `<path d="M-.235 ${k}L-.124 ${k}M.235 ${k}L.124 ${k}"/>`).join('')}${[-.46, -.4].map((k) => `<path d="M-.118 ${k}H.115"/>`).join('')}</g></g>`;
  }
  // 서양 갑옷 무사(깃대는 +x 쪽)
  function knight(x, y, h, flip, flag) {
    const S = '#41444e';
    return `<g transform="translate(${x} ${y}) scale(${flip ? -h : h} ${h})" filter="url(#sb-cut)">
      <path d="M.13 -1.22V0" stroke="#2a2420" stroke-width=".018"/><path d="M.122 -1.18L.17 -1.15L.165 -.86L.138 -.84Z" fill="${flag}"/>
      <g fill="${S}"><path d="M-.062 -.86V-.97Q0 -1.03.062 -.97V-.86Z"/><path d="M-.02 -1.0Q-.1 -1.06 -.15 -.96Q-.07 -.99 -.04 -.97Z" fill="#7a2a2a"/>
        <ellipse cx="-.11" cy="-.8" rx=".062" ry=".046"/><ellipse cx=".11" cy="-.8" rx=".062" ry=".046"/><path d="M-.1 -.84H.1L.085 -.56H-.085Z"/><path d="M-.095 -.56H.095L.12 -.42H-.12Z"/>
        <rect x="-.075" y="-.42" width=".055" height=".4"/><rect x=".02" y="-.42" width=".055" height=".4"/><path d="M-.08 -.03H-.015V0H-.1Z"/><path d="M.015 -.03H.08L.1 0H.015Z"/></g>
      <path d="M-.045 -.925H.045" stroke="#0e0d10" stroke-width=".014"/>
      <g fill="none" stroke="${S}" stroke-width=".05" stroke-linecap="round"><path d="M.12 -.78L.14 -.62L.13 -.58"/><path d="M-.12 -.78L-.145 -.6L-.135 -.46"/></g>
      <path d="M-.06 -.8V-.6M.02 -.82V-.58" stroke="#9a9ea8" stroke-width=".009" opacity=".7"/></g>`;
  }

  // ───────── 옆얼굴(200×240, 오른쪽을 본다) ─────────
  const PF = Object.assign({}, PROFILE, {
    t13_santetsu: `<path d="${HEAD}"/><path d="M70 130C60 104 66 84 82 76C84 96 90 114 98 134Z" fill="${SILVER}"/>
      <path d="M104 136C112 152 130 160 152 156C160 152 166 150 170 150C178 170 174 198 162 224C154 240 140 252 124 258L94 258C104 226 100 176 104 136Z" fill="${SILVER}"/><path d="M148 146C160 140 174 142 178 150C166 154 156 154 148 150Z" fill="${SILVER}"/>`,
    t13_hatataro: `<path d="${HEAD}"/><path d="M64 120C54 70 82 36 120 34C130 22 168 20 182 50C168 46 150 46 140 56C124 58 102 62 92 74C82 86 78 102 80 120Z"/><path d="M132 186L152 198L136 210Z" fill="${LT}"/><path d="M150 196L166 190L166 206Z" fill="${LT}"/>`,
    t13_nobuko: `<path d="${HEAD}"/><path d="M58 162C38 110 52 50 104 34C138 26 166 42 170 70C156 62 140 60 126 66C130 74 124 82 112 82C102 92 96 98 92 110C88 124 92 144 96 164C84 172 66 172 58 162Z"/>
      <path d="M74 70C88 60 98 66 110 58M68 100C82 90 90 96 102 88M66 132C78 124 84 130 92 122" stroke="${LT}" stroke-width="3" fill="none" opacity=".55"/><path d="M152 160C158 172 150 182 136 184L132 170Z"/><path d="M118 214C140 204 170 206 188 224V246H114Z" fill="#5e3a5c"/>`,
    t13_dannenberg: `<path d="${HEAD}"/><path d="M64 134C54 80 84 38 124 36C150 36 166 50 168 70C142 62 110 64 96 80C86 92 82 112 84 134Z" fill="${SILVER}"/><circle cx="66" cy="134" r="25" fill="${SILVER}"/>
      <path d="M170 110C180 122 178 134 168 136L164 124Z"/><circle cx="150" cy="99" r="11" fill="none" stroke="${LT}" stroke-width="3"/><path d="M139 99L104 97" stroke="${LT}" stroke-width="2.5"/>`,
    t13_serena: `<path d="${HEAD}"/><path d="M46 246C38 190 38 120 54 80C72 36 120 20 152 38C166 46 174 58 174 68L160 66C150 52 130 46 112 52C96 58 88 76 90 96C92 130 104 162 122 188L132 246Z" fill="#f3ead3" stroke="${INK}" stroke-width="3"/>
      <path d="M126 198C146 192 170 198 188 216L190 232C170 218 148 212 128 216Z" fill="#f3ead3" stroke="${INK}" stroke-width="2.5"/>`,
    t13_krivov: `<path d="${HEAD}"/><g fill="#8a2e1c"><circle cx="80" cy="70" r="30"/><circle cx="112" cy="44" r="27"/><circle cx="146" cy="46" r="20"/><circle cx="62" cy="106" r="27"/><circle cx="66" cy="146" r="23"/><circle cx="88" cy="40" r="20"/></g>
      <path d="M164 76C178 88 186 106 181 122L170 116Z"/><path d="M48 246C52 210 64 190 80 178L94 174L88 246Z" fill="#3e2a48"/>`,
    t13_revez: `<path d="${HEAD}"/><path d="M26 246C36 204 68 188 96 184L172 196C192 204 202 222 206 246Z"/><path d="M64 124C56 74 88 40 126 40C150 40 164 54 166 70C140 64 112 66 98 80C86 96 86 136 98 188C84 196 66 184 62 160Z" fill="${SILVER}"/>
      <path d="M124 156C142 176 160 176 166 160C170 182 154 198 128 196Z"/><path d="M132 190L164 196L150 216Z" fill="${LT}"/>`,
  });
  // 카메오(글자는 휴대폰에서도 읽히게 크게). line 은 '|'로 두 줄. mourn = 검은 액자와 상장 띠
  function cam(cx, cy, key, name, line, s = 1, o = {}) {
    const rx = 92 * s, ry = 112 * s, id = `sb-kk-c${key}${cx}x${cy}`;
    const ny = cy + ry + 24, w = Math.max(150, name.length * 27 + 34);
    const lines = (line || '').split('|').filter(Boolean);
    const rib = o.mourn ? `<path d="M${f1(cx + rx * 0.2)} ${f1(cy - ry - 16)}L${f1(cx + rx + 16)} ${f1(cy - ry * 0.2)}" stroke="#111" stroke-width="18"/>` : '';
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${f1(rx + 12)}" ry="${f1(ry + 12)}" fill="${o.mourn ? '#2b2420' : GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${LT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${f1(rx)}" ry="${f1(ry)}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${f1(cx - 118 * s)} ${f1(cy - 112 * s)}) scale(${s})" fill="${INK}">${PF[key]}</g></g>${rib}
      <rect x="${cx - w / 2}" y="${f1(ny)}" width="${w}" height="44" rx="4" fill="${INK}"/><text x="${cx}" y="${f1(ny + 31)}" text-anchor="middle" ${F} font-weight="700" font-size="26" fill="${PAPER}">${name}</text>
      ${lines.map((l, i) => `<text x="${cx}" y="${f1(ny + 76 + i * 30)}" text-anchor="middle" ${F} font-size="23" fill="${INK}">${l}</text>`).join('')}</g>`;
  }

  // ───────── 열지 않는 방 단면(왼쪽 앞방, 가운데 휘장, 오른쪽 침소) ─────────
  function room(st) {
    const curtain = st.open
      ? `<path d="M832 200H880C872 330 886 470 872 742H836C846 600 826 400 832 200Z" fill="#151214"/><path d="M846 220C842 380 852 560 846 730M862 220C866 400 858 560 864 730" stroke="#2c262a" stroke-width="5" fill="none"/>`
      : `<path d="M832 200H990C978 360 1000 560 984 742H836C846 600 826 400 832 200Z" fill="#151214"/><path d="M870 220C864 400 878 560 872 730M920 220C928 380 914 560 924 730M960 220C954 400 968 560 962 730" stroke="#2c262a" stroke-width="6" fill="none"/>`;
    const lamp = `<circle cx="1395" cy="590" r="${st.dark ? 110 : 160}" fill="url(#sb-kk-amber)"/><path d="M1374 600L1380 574H1410L1416 600Z" fill="#c49a5a"/><rect x="1392" y="600" width="6" height="12" fill="${BRASS}"/>`;
    return `<rect width="1600" height="900" fill="${st.dawn ? 'url(#sb-kk-dawn)' : 'url(#sb-night)'}"/>${st.dawn ? '' : stars(26, 7, 170)}
      <g filter="url(#sb-cut)"><path d="M120 190L800 145L1480 190V772H120Z" fill="#2a2433"/></g>
      <rect x="150" y="200" width="680" height="550" fill="${OAKD}"/>
      <g fill="#4a3624" stroke="#2e2116" stroke-width="4">${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${166 + k * 110}" y="572" width="94" height="160"/>`).join('')}</g>
      <rect x="830" y="200" width="620" height="550" fill="#8a8780"/><g stroke="#9c988f" stroke-width="5" opacity=".6">${[900, 980, 1100, 1210, 1300, 1420].map((x, i) => `<path d="M${x} 205V${300 + (i % 3) * 60}"/>`).join('')}</g>
      <rect x="1376" y="268" width="52" height="64" fill="${st.dawn ? '#8fa0c4' : '#0e1424'}"/><path d="M1402 268V332M1376 300H1428" stroke="${INK}" stroke-width="5"/>
      <rect x="150" y="742" width="1300" height="30" fill="#6b4a2e"/><g fill="#c9bfae">${Array.from({ length: 13 }, (_, k) => `<rect x="${160 + k * 52}" y="748" width="26" height="8"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><rect x="172" y="432" width="112" height="310" fill="#5a4330"/><rect x="186" y="452" width="84" height="130" fill="#6e5640"/><rect x="186" y="600" width="84" height="120" fill="#6e5640"/>
        <path d="M206 572V500a10 10 0 0 1 20 0V572ZM234 572V506a9 9 0 0 1 18 0V572Z" fill="#4a3624"/></g>
      <circle cx="216" cy="496" r="3.5" fill="#0b0a0a"/><circle cx="243" cy="501" r="3.5" fill="#0b0a0a"/><rect x="270" y="522" width="16" height="10" fill="${GOLD}"/>
      <g filter="url(#sb-cut)"><path d="M352 742V600H372V586H548V600H568V742Z" fill="#57534d"/><path d="M394 742V650Q460 610 526 650V742Z" fill="#141210"/>
        ${[[372, 606], [418, 606], [464, 606], [510, 606], [364, 660], [530, 660], [364, 704], [530, 704]].map(([x, y]) => `<circle cx="${x + 10}" cy="${y + 12}" r="7" fill="none" stroke="#6e6a62" stroke-width="2.5"/>`).join('')}</g>
      <g filter="url(#sb-cut)" fill="#2a201c">${[0, 1, 2].map((k) => `<rect x="${622 + k * 58}" y="548" width="54" height="194"/>`).join('')}</g><g fill="none" stroke="${GOLD}" stroke-width="3" opacity=".7">${[0, 1, 2].map((k) => `<rect x="${630 + k * 58}" y="558" width="38" height="174"/>`).join('')}</g>
      <g filter="url(#sb-cut)" fill="${MAHO}">
        <rect x="1030" y="470" width="14" height="272"/><rect x="1316" y="470" width="14" height="272"/><rect x="1020" y="452" width="320" height="26"/>
        ${[1037, 1323].map((x) => `<ellipse cx="${x}" cy="440" rx="11" ry="16"/>`).join('')}
        <rect x="1300" y="560" width="30" height="140"/><rect x="1044" y="652" width="272" height="48"/><rect x="1050" y="700" width="14" height="42"/><rect x="1296" y="700" width="14" height="42"/></g>
      <path d="M1020 478${Array.from({ length: 10 }, (_, k) => `a16 14 0 0 0 32 0`).join('')}Z" fill="#e8e0d0"/>
      <rect x="1044" y="632" width="256" height="22" fill="#e6e0d2"/><ellipse cx="1272" cy="628" rx="30" ry="13" fill="#efe9dc"/>
      <g filter="url(#sb-cut)"><path d="M1366 742V640Q1366 604 1395 604Q1424 604 1424 640V742Z" fill="#4a2418"/></g>
      ${st.dark ? '' : lamp}${st.people || ''}${curtain}
      ${st.dark ? `<rect x="150" y="200" width="1300" height="550" fill="#0b0d16" opacity=".6"/>${lamp}` : ''}
      ${st.fx || ''}
      <rect x="150" y="200" width="1300" height="550" fill="none" stroke="${INK}" stroke-width="16"/>`;
  }

  // ───────── 세 갈래 뾰족 아치 창(종·시계·갑옷) ─────────
  const archPath = (cx, top, w, h) => { const l = cx - w / 2, rr = cx + w / 2, sp = top + w * 0.5; return `M${l} ${top + h}V${sp}Q${l} ${top} ${cx} ${top - 20}Q${rr} ${top} ${rr} ${sp}V${top + h}Z`; };
  const bell = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -60V-34" stroke="#2a2420" stroke-width="5"/><path d="M-22 0C-22 -12 -18 -36 0 -38C18 -36 22 -12 22 0L28 8H-28Z" fill="#7a5a2a"/><path d="M-10 -30C-14 -20 -15 -8 -14 2" stroke="#c49a4a" stroke-width="4" fill="none"/><circle cy="13" r="6" fill="#4a3418"/></g>`;
  function triptych() {
    const P = [300, 800, 1300], TOP = 175, W = 400, H = 585;
    const inner = [
      // 종루: 장미창 아래 흔들리는 카리용
      `<rect x="100" y="140" width="400" height="640" fill="#18203a"/>${rose(300, 330, 120, { glow: 0.55 })}${birds([[220, 260, 1.2], [370, 230, 1], [330, 300, 0.9], [180, 330, 0.8]])}
        <rect x="110" y="520" width="380" height="14" fill="#2a2420"/>${[[150, 590, 0.9, 14], [222, 600, 1.15, -10], [300, 612, 1.4, 6], [378, 600, 1.15, 12], [450, 590, 0.9, -8]].map(([x, y, s, r]) => bell(x, y, s, r)).join('')}
        <g stroke="#efe4cc" stroke-width="5" fill="none" stroke-linecap="round"><path d="M118 560q-10 22 0 44"/><path d="M482 556q10 22 0 44"/><path d="M262 640q14 12 30 10"/></g>
        <rect x="100" y="700" width="400" height="80" fill="#8a6a44"/><g stroke="#6e5232" stroke-width="3">${[130, 200, 270, 340, 410, 480].map((x) => `<path d="M${x} 700V780"/>`).join('')}</g>`,
      // 고대 시계실: 돌계단 위 인형 시계, 열린 철책문
      `<rect x="600" y="140" width="400" height="640" fill="#1e1a16"/><circle cx="800" cy="430" r="260" fill="url(#sb-lamp)" opacity=".45"/>
        <rect x="640" y="690" width="320" height="24" fill="#57534d"/><rect x="620" y="714" width="360" height="24" fill="#4a4744"/><rect x="600" y="738" width="400" height="42" fill="#3e3d3b"/>
        <g filter="url(#sb-cut)"><rect x="732" y="420" width="136" height="270" fill="#3a2418"/><rect x="718" y="300" width="164" height="124" fill="#2e1c12"/><rect x="706" y="288" width="188" height="14" fill="${BRASS}"/>
          <circle cx="800" cy="362" r="54" fill="${BRASS}"/><circle cx="800" cy="362" r="44" fill="#efe4cc"/>
          <rect x="766" y="460" width="68" height="190" fill="#140f0b"/></g>
        <g stroke="${INK}" stroke-width="4" stroke-linecap="round">${Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2; return `<path d="M${f1(800 + Math.cos(a) * 36)} ${f1(362 + Math.sin(a) * 36)}L${f1(800 + Math.cos(a) * 42)} ${f1(362 + Math.sin(a) * 42)}"/>`; }).join('')}<path d="M800 362L800 332M800 362L822 374"/></g>
        <path d="M800 470V600" stroke="${BRASS}" stroke-width="4"/><circle cx="800" cy="610" r="18" fill="${BRASS}"/>
        <path d="M800 288V262" stroke="${BRASS}" stroke-width="5"/><path d="M784 268Q784 246 800 244Q816 246 816 268Z" fill="${BRASS}"/>
        ${person({ kind: 'man', x: 748, y: 288, h: 92, color: '#2a1a10', pose: 'reach' })}${person({ kind: 'man', x: 852, y: 288, h: 92, color: '#2a1a10', pose: 'reach', flip: true })}
        <g fill="#141210" filter="url(#sb-cut)">${[612, 640, 668].map((x) => `<rect x="${x}" y="380" width="8" height="310"/><path d="M${x - 4} 380l8 -22 8 22z"/>`).join('')}<rect x="604" y="420" width="76" height="8"/><rect x="604" y="640" width="76" height="8"/></g>`,
      // 갑옷 회랑: 매달린 일본 갑옷, 여섯 잎 벽등
      `<rect x="1100" y="140" width="400" height="640" fill="#2a2530"/><path d="M1100 400H1500" stroke="#b0553a" stroke-width="6"/><rect x="1100" y="200" width="400" height="16" fill="#1a1612"/>
        <circle cx="1300" cy="300" r="150" fill="url(#sb-lamp)" opacity=".55"/><g fill="#d8b870">${[0, 1, 2, 3, 4, 5].map((k) => `<ellipse cx="${f1(1300 + Math.cos(k * Math.PI / 3) * 12)}" cy="${f1(290 + Math.sin(k * Math.PI / 3) * 12)}" rx="9" ry="9"/>`).join('')}</g>
        ${yoroi(1180, 650, 340, '#a8322a', { hang: true })}${yoroi(1300, 660, 360, '#8a9a3a', { hang: true })}${yoroi(1420, 650, 340, '#c8a030', { hang: true })}
        <rect x="1100" y="720" width="400" height="60" fill="#3a2a1a"/>`,
    ];
    return `<rect width="1600" height="900" fill="#17141c"/><g stroke="#221e28" stroke-width="4">${Array.from({ length: 12 }, (_, k) => `<path d="M0 ${k * 76}H1600"/>`).join('')}</g>
      ${P.map((cx, i) => `<clipPath id="sb-kk-arch${i}"><path d="${archPath(cx, TOP, W, H)}"/></clipPath>
        <g filter="url(#sb-cut)"><path d="${archPath(cx, TOP - 14, W + 28, H + 14)}" fill="${GOLD}"/></g><g clip-path="url(#sb-kk-arch${i})">${inner[i]}</g>`).join('')}
      ${chip(300, 820, '종루', false, 25)}${chip(800, 820, '고대 시계실', false, 25)}${chip(1300, 820, '갑옷 회랑', false, 25)}`;
  }

  // ───────── 대계단(말굽 계단, 계단 위 회랑의 그림 셋) ─────────
  const bz = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); };
  function stairLeg(m) {
    const X = (p) => [m < 0 ? p[0] : 1600 - p[0], p[1]];
    const O = [[100, 880], [170, 700], [360, 500], [560, 452]].map(X), I = [[330, 880], [360, 720], [450, 540], [600, 470]].map(X);
    let d = `M${O[0].join(' ')}C${O[1].join(' ')} ${O[2].join(' ')} ${O[3].join(' ')}L${I[3].join(' ')}C${I[2].join(' ')} ${I[1].join(' ')} ${I[0].join(' ')}Z`, steps = '', rail = '', posts = '';
    for (let i = 1; i < 18; i++) { const a = bz(...O, i / 18), b = bz(...I, i / 18); steps += `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`; }
    for (let i = 0; i <= 12; i++) { const a = bz(...O, i / 12); rail += `${i ? 'L' : 'M'}${f1(a[0])} ${f1(a[1] - 54)}`; posts += `M${f1(a[0])} ${f1(a[1])}V${f1(a[1] - 54)}`; }
    return `<g filter="url(#sb-cut)"><path d="${d}" fill="#5a4028"/><path d="${steps}" stroke="#3a2a1a" stroke-width="4"/></g><path d="${posts}" stroke="#2e2116" stroke-width="5"/><path d="${rail}" stroke="#2e2116" stroke-width="10" fill="none" stroke-linejoin="round"/>`;
  }
  const ghost = (x, y) => `<g fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8"><circle cx="${x}" cy="${y - 182}" r="17"/><path d="M${x - 30} ${y}V${y - 150}Q${x} ${y - 168} ${x + 30} ${y - 150}V${y}Z"/></g>`;

  // ───────── 장면들 ─────────
  const SCENES = [
    { cap: '흑사관의 잠긴 방에서 바이올린 연주자가 숨졌다. 시신에서 푸른빛이 났다고 한다.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>${stars(30, 3)}<path d="M200 120a46 46 0 1 0 30 80a38 38 0 1 1 -30 -80z" fill="#f3e6c4"/>
        <g fill="#1b2136" opacity=".7"><ellipse cx="330" cy="250" rx="280" ry="20"/><ellipse cx="560" cy="282" rx="200" ry="14"/><ellipse cx="1180" cy="240" rx="320" ry="20"/><ellipse cx="1390" cy="285" rx="190" ry="13"/></g>
        <path d="M0 470L420 482C520 500 600 590 800 612C1000 590 1080 500 1180 482L1600 470V900H0Z" fill="#2b2a3a"/>${oaks(486, '#1c1d2b', 26, 44, 5, [380, 1220])}
        <path d="M0 640C300 650 520 700 800 712C1080 700 1300 650 1600 640V900H0Z" fill="#3a3846"/><rect y="560" width="1600" height="220" fill="url(#sb-kk-mist)"/>
        ${castle(800, 706, 0.6, { roseGlow: 0.6, lit: 0.5 })}${rampart(800, 760, 0.6)}
        <path d="M708 900C770 860 850 830 786 762L814 762C890 832 830 868 892 900Z" fill="#7d7468" opacity=".85"/>
        <path d="M0 900V650C170 670 330 744 470 822C540 862 580 884 602 900Z" fill="#15141c"/><path d="M1600 900V650C1430 670 1270 744 1130 822C1060 862 1020 884 998 900Z" fill="#15141c"/>
        ${oaks(800, '#0f0e14', 11, 118, 21, [340, 1260])}
        ${birds([[880, 250, 1.1], [930, 214, 0.9], [700, 236, 1], [1010, 280, 0.8], [760, 196, 0.7]])}`) },

    { cap: '산테쓰가 죽고 열일곱 살 소년이 성을 물려받았다.', people: [['후리야기 산테쓰', '성의 주인이던 의학자'], ['하타타로', '열일곱 살 새 주인'], ['가미타니 노부코', '산테쓰의 비서였던 하프 연주자']], svg: () => page(`${band}
        ${tie(430, 360, 690, 330, '상속자')}${tie(910, 330, 1170, 360, '비서')}
        ${cam(800, 325, 't13_santetsu', '후리야기 산테쓰', '지난해 세상을 떠난 당주|의학자, 이 성관의 주인', 1, { mourn: true })}
        ${cam(320, 355, 't13_hatataro', '후리야기 하타타로', '열일곱 살 새 당주|바이올린을 켠다', 0.9)}
        ${cam(1280, 355, 't13_nobuko', '가미타니 노부코', '산테쓰의 비서였다|하프를 켠다', 0.9)}
        <path d="M800 590V640" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12"/>${qmark(800, 676)}${pen(800, 752, '유산은 누구에게 갔을까?', 38)}`, BG) },

    { cap: '산테쓰가 데려온 아기 넷은 악사로 자랐다. 숨진 단네베르크 부인도 그중 한 사람이었다.', people: [['단네베르크', '제1바이올린'], ['세레나', '제2바이올린'], ['크리보프', '비올라'], ['레베즈', '첼로']], svg: () => page(`${band}
        <path d="M230 246V206H1370V246M610 206V246M990 206V246" stroke="${INK}" stroke-width="4" fill="none"/>${chip(800, 206, '현악 4중주단')}
        ${cam(230, 365, 't13_dannenberg', '그레테 단네베르크', '제1바이올린|은발에 대모갑 안경', 0.9)}
        ${cam(610, 365, 't13_serena', '가리발다 세레나', '제2바이올린|흰 두건, 순한 눈', 0.9)}
        ${cam(990, 365, 't13_krivov', '올가 크리보프', '비올라|붉은 머리, 매서운 말투', 0.9)}
        ${cam(1370, 365, 't13_revez', '오토카르 레베즈', '첼로|바위 같은 거구', 0.9)}
        <path d="M1370 612Q1370 660 1290 690" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(1262, 700)}${pen(1262, 778, '누구를 마음에 두었나?', 36)}`, BG) },

    { cap: '1932년 1월 27일 밤, 가나가와. 부인은 ‘열지 않는 방’에 들어가 손수 문을 잠갔다.', dark: true, svg: () => page(DEF + room({
        people: person({ kind: 'woman', x: 360, y: 742, h: 290, pose: 'reach', flip: true, color: '#221c24' }) + over(360, 742, 290, true, '<circle cx=".055" cy="-.93" r=".038"/>', SILVER),
        fx: `<circle cx="266" cy="527" r="7" fill="#fff1c0"/>${pen(490, 290, '30년 동안 세 번 열렸고,', 38, PAPER)}${pen(490, 340, '세 번 다 사람이 죽은 방', 38, PAPER)}` })) },

    { cap: '새벽에 휘장 너머로 푸른빛이 비쳤다. 침대에 누운 부인은 이미 숨을 거둔 뒤였다.', dark: true, sfx: 'thud', svg: () => page(DEF + room({ dawn: true, open: true, dark: true,
        people: person({ kind: 'woman', x: 770, y: 742, h: 280, pose: 'shock', color: '#16121a' }) + person({ kind: 'man', x: 940, y: 742, h: 215, pose: 'shock', color: '#16121a' }),
        fx: `<ellipse cx="1170" cy="600" rx="260" ry="110" fill="url(#sb-kk-glow)" opacity=".85"/>
          <rect x="1044" y="632" width="256" height="22" fill="#c9d6dc"/><ellipse cx="1272" cy="628" rx="30" ry="13" fill="#d8e2e6"/>
          ${person({ kind: 'woman', x: 1062, y: 612, h: 245, rot: 90, color: '#141018' })}<rect x="1048" y="616" width="170" height="30" rx="8" fill="#b8c8d0"/>
          <ellipse cx="1175" cy="584" rx="150" ry="16" fill="#dff2ff" opacity=".8" filter="url(#sb-kk-blur)"/>` })) },

    { cap: '그 뒤로도 성관에서는 누구의 손도 닿지 않은 듯한 일들이 잇따랐다.', dark: true, svg: () => page(DEF + triptych()) },

    { cap: '남은 것은 이상한 흔적들. 관자놀이의 무늬, 오렌지 하나, 쪽지 한 장.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="${BG}"/>
        ${[[330, 420], [800, 420], [1270, 420]].map(([x, y], i) => `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="sb-kk-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#sb-kk-lens${i})">${i === 0 ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#c9a184"/>
              <path d="M${x - 200} ${y - 200}H${x + 40}C${x - 20} ${y - 150} ${x - 120} ${y - 120} ${x - 200} ${y - 40}Z" fill="${SILVER}"/><path d="M${x - 190} ${y - 90}C${x - 120} ${y - 150} ${x - 40} ${y - 170} ${x + 20} ${y - 196}" stroke="#a39c90" stroke-width="5" fill="none"/>
              <g filter="url(#sb-kk-soft)" opacity=".45"><circle cx="${x + 20}" cy="${y + 30}" r="92" fill="none" stroke="#8a3a2a" stroke-width="12"/></g>
              <g stroke="#7a2a1c" stroke-width="9" stroke-linecap="round">${Array.from({ length: 28 }, (_, k) => { const a = k / 28 * Math.PI * 2 - Math.PI / 2, crisp = a >= -Math.PI / 2 && a < 0.01; return `<path d="M${f1(x + 20 + Math.cos(a) * 92)} ${f1(y + 30 + Math.sin(a) * 92)}L${f1(x + 20 + Math.cos(a) * 122)} ${f1(y + 30 + Math.sin(a) * 122)}"${crisp ? '' : ' opacity=".3" filter="url(#sb-kk-soft)"'}/>`; }).join('')}</g>
              <path d="M${x + 20} ${y - 62}A92 92 0 0 1 ${x + 112} ${y + 30}" stroke="#7a2a1c" stroke-width="12" fill="none"/>`
            : i === 1 ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#7a7670"/>
              <ellipse cx="${x}" cy="${y + 70}" rx="170" ry="44" fill="#a9a59c"/><path d="M${x - 170} ${y + 70}Q${x} ${y + 170} ${x + 170} ${y + 70}Z" fill="#c0bdb4"/>
              ${[[-110, 20, 'p'], [-40, -10, 'o'], [40, 0, 'p'], [100, 30, 'o'], [-70, 50, 'o'], [10, 40, 'p']].map(([dx, dy, k]) => k === 'p'
                ? `<path d="M${x + dx} ${y + dy - 56}C${x + dx + 16} ${y + dy - 56} ${x + dx + 14} ${y + dy - 26} ${x + dx + 30} ${y + dy}C${x + dx + 40} ${y + dy + 26} ${x + dx - 40} ${y + dy + 26} ${x + dx - 30} ${y + dy}C${x + dx - 14} ${y + dy - 26} ${x + dx - 16} ${y + dy - 56} ${x + dx} ${y + dy - 56}Z" fill="#c8b060"/>`
                : `<circle cx="${x + dx}" cy="${y + dy}" r="36" fill="#d8862a"/>`).join('')}
              <g filter="url(#sb-cut)"><circle cx="${x + 20}" cy="${y + 96}" r="46" fill="#8a2a1a"/><circle cx="${x + 20}" cy="${y + 96}" r="38" fill="#b0402a"/>${Array.from({ length: 8 }, (_, k) => { const a = k / 8 * Math.PI * 2; return `<path d="M${x + 20} ${y + 96}L${f1(x + 20 + Math.cos(a) * 38)} ${f1(y + 96 + Math.sin(a) * 38)}" stroke="#e08a6a" stroke-width="3"/>`; }).join('')}
                <path d="M${x + 52} ${y + 66}a20 20 0 0 1 14 34a18 18 0 0 0 -14 -34Z" fill="#7a7670"/></g>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#8a8780"/><g stroke="#9a968e" stroke-width="3">${[-150, -90, -30, 30, 90, 150].map((d) => `<path d="M${x - 200} ${y + d}H${x + 200}"/>`).join('')}</g>
              <g transform="rotate(-9 ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 120}" y="${y - 80}" width="240" height="160" fill="#f3ead3"/></g>
              <g transform="rotate(-9 ${x} ${y})" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"><path d="M${x - 86} ${y - 30}c10 -30 22 -24 18 6s-12 36 4 18c12 -16 18 -10 22 4c6 18 14 8 22 -2c10 -12 14 2 20 10c8 10 16 -2 24 -10"/><path d="M${x - 60} ${y + 30}c16 -6 30 4 46 0s30 6 50 2" opacity=".5"/></g>
              <path d="M${x - 84} ${y - 46}l-12 -16" stroke="#6a6660" stroke-width="4" transform="rotate(-9 ${x} ${y})"/>`}</g>`).join('')}
        <g ${PEN} font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="715">관자놀이의 고리 무늬</text><text x="800" y="715">단 하나 먹힌 블러드 오렌지</text><text x="1270" y="715">침대 밑의 ‘테레즈’ 쪽지</text></g>`, BG) },

    { cap: '늙은 집사는 말했다. 계단 발치의 갑옷 두 기가 밤사이 위로 올라가 있었다고.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="#a89a82"/><rect width="1600" height="200" fill="#5e5446" opacity=".6"/>
        <circle cx="800" cy="300" r="380" fill="url(#sb-lamp)" opacity=".55"/>
        <g filter="url(#sb-cut)"><rect x="672" y="180" width="256" height="226" fill="${GOLD}"/><rect x="548" y="240" width="112" height="150" fill="${GOLD}"/><rect x="940" y="240" width="112" height="150" fill="${GOLD}"/></g>
        <rect x="686" y="194" width="228" height="198" fill="#3a2a1e"/><rect x="560" y="252" width="88" height="126" fill="#4a2a22"/><rect x="952" y="252" width="88" height="126" fill="#2e3030"/>
        <rect x="706" y="320" width="188" height="40" fill="#cfc4ae" opacity=".55"/><g fill="#22180f">${[730, 790, 850].map((x) => `<path d="M${x} 360V300a14 14 0 0 1 28 0V360Z"/>`).join('')}</g>
        <rect x="500" y="440" width="600" height="34" fill="#4a3424"/><g stroke="#2e2116" stroke-width="5">${Array.from({ length: 16 }, (_, k) => `<path d="M${512 + k * 38} 474V500"/>`).join('')}</g><rect x="500" y="496" width="600" height="10" fill="#2e2116"/>
        ${stairLeg(-1)}${stairLeg(1)}
        <rect x="0" y="842" width="1600" height="58" fill="url(#sb-kk-mosaic)"/>
        ${knight(705, 442, 215, false, '#8e1f1f')}${knight(895, 442, 215, true, '#2a4a7a')}
        ${ghost(455, 850)}${ghost(1145, 850)}
        ${pen(505, 830, '일곱 시', 42, RED, 'start')}${pen(1095, 830, '일곱 시', 42, RED, 'end')}${pen(604, 226, '여덟 시', 42)}${pen(996, 226, '여덟 시', 42)}
        <path d="M462 640Q500 560 570 482" stroke="${RED}" stroke-width="4" stroke-dasharray="12 10" fill="none"/><path d="M1138 640Q1100 560 1030 482" stroke="${RED}" stroke-width="4" stroke-dasharray="12 10" fill="none"/>
        ${person({ kind: 'man', x: 800, y: 860, h: 270, color: '#1c1714' })}${over(800, 860, 270, false, '<path d="M-.075 -.93Q0 -1.0.075 -.93L.07 -.96Q0 -1.0-.07 -.96Z"/>', '#d8d4cc')}
        <g filter="url(#sb-cut)"><path d="M626 500h348a26 26 0 0 1 26 26v36a26 26 0 0 1 -26 26h-154l-24 28 2 -28h-172a26 26 0 0 1 -26 -26v-36a26 26 0 0 1 26 -26z" fill="${PAPER}"/></g>
        <text x="800" y="556" text-anchor="middle" ${F} font-weight="700" font-size="30" fill="${INK}">아무도 옮기지 않았는데…</text>`) },

    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="340" width="240" height="190" fill="#1a1f33"/></g>${castle(800, 522, 0.15, { lit: 0.6, roseGlow: 0.5 })}
        <rect x="740" y="550" width="120" height="40" rx="4" fill="${INK}"/><text x="800" y="579" text-anchor="middle" ${F} font-weight="700" font-size="26" fill="${PAPER}">흑사관</text>
        ${[[300, 230, '오렌지는 왜 하나만|사라졌을까?', -4], [1300, 230, '잠긴 문은|어떻게 열렸을까?', 3], [300, 650, '갑옷 두 기는|왜 계단을 올랐나?', 2], [1300, 650, '이 성관은 무엇을|숨기고 있을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" ${PEN} font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    { cap: '탐정 노리미즈 린타로. 먼저 앞뜰에서, 상처와 같은 무늬를 찾아보자.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-kk-gray)"/>
        <g filter="url(#sb-cut)"><path d="M-20 300L70 175H1530L1620 300Z" fill="#3a3c40"/><rect x="0" y="298" width="1600" height="360" fill="#4a4846"/></g>
        <g fill="#3e3d3b">${Array.from({ length: 9 }, (_, k) => `<path d="M0 ${330 + k * 38}H1600" stroke="#424140" stroke-width="3"/>`).join('')}</g>
        ${[110, 250, 1350, 1490].map((x) => `<rect x="${x - 34}" y="390" width="68" height="170" fill="#22252c"/><path d="M${x} 390V560M${x - 34} 475H${x + 34}" stroke="#4a4846" stroke-width="6"/>`).join('')}
        <g filter="url(#sb-cut)"><path d="M600 272L800 158L1000 272V658H600Z" fill="#b98a7a"/></g><g stroke="#cbbba5" stroke-width="3" opacity=".6">${Array.from({ length: 10 }, (_, k) => `<path d="M604 ${300 + k * 36}H996"/>`).join('')}</g>
        ${rose(800, 340, 82)}${[700, 900].map((x) => lancet(x, 470, 34, 150, '#3e3650')).join('')}
        <path d="M410 658V520Q410 474 455 466Q500 474 500 520V658Z" fill="#3a2418"/><circle cx="455" cy="580" r="9" fill="none" stroke="${BRASS}" stroke-width="4"/>
        <g filter="url(#sb-cut)"><path d="M0 610H720V690H0Z" fill="#2f3a2c"/><path d="M880 610H1600V690H880Z" fill="#2f3a2c"/></g>
        <rect x="0" y="690" width="1600" height="210" fill="#5e5346"/><path d="M700 900L760 690H840L900 900Z" fill="#8a4a3a"/><g stroke="#6e3a2e" stroke-width="3" opacity=".7">${Array.from({ length: 7 }, (_, k) => `<path d="M${714 - k * 3} ${720 + k * 28}H${886 + k * 3}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><ellipse cx="800" cy="762" rx="210" ry="36" fill="#6a6660"/><ellipse cx="800" cy="754" rx="190" ry="26" fill="#8fa3ad"/><rect x="786" y="660" width="28" height="96" fill="#57534d"/>
          <path d="M770 664Q800 612 830 664Z" fill="#8a6a2e"/>${[[612, 772], [988, 772], [800, 806], [800, 728]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="8" fill="#8a8478"/>`).join('')}</g>
        <g fill="none" stroke="#dcecf2" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M800 630Q790 560 730 600"/><path d="M800 630Q812 556 872 598"/><path d="M800 626V560"/></g>
        ${person({ kind: 'man', x: 1120, y: 862, h: 390, pose: 'book', book: true, flip: true, color: '#1e1c1c' })}${over(1120, 862, 390, true, BOWLER + COAT, '#1e1c1c')}<circle cx="1094" cy="508" r="5" fill="none" stroke="#cfc8b8" stroke-width="2"/>
        ${person({ kind: 'man', x: 1410, y: 880, h: 420, flip: true, color: '#1a1818' })}${over(1410, 880, 420, true, BOWLER + '<path d="M-.15 -.8L-.2 -.2L.2 -.2L.15 -.8Z"/>', '#1a1818')}
        ${chip(1120, 440, '하제쿠라 검사')}${chip(1410, 418, '구마시로 수사국장')}
        ${person({ kind: 'man', x: 400, y: 900, h: 540, pose: 'book', book: true, acc: 'hair', color: '#171313' })}${over(400, 900, 540, false, COAT, '#171313')}
        <path d="M438 410L462 404" stroke="#efe4cc" stroke-width="4"/><path d="M466 400C480 380 456 366 472 344C486 326 470 310 484 292" stroke="#e6e2da" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
        <circle cx="300" cy="352" r="9" fill="${PAPER}"/><circle cx="268" cy="318" r="14" fill="${PAPER}"/>
        <g filter="url(#sb-cut)"><circle cx="200" cy="240" r="84" fill="${PAPER}"/></g>
        <g stroke="#7a2a1c" stroke-width="6" stroke-linecap="round">${Array.from({ length: 28 }, (_, k) => { const a = k / 28 * Math.PI * 2; return `<path d="M${f1(200 + Math.cos(a) * 42)} ${f1(240 + Math.sin(a) * 42)}L${f1(200 + Math.cos(a) * 60)} ${f1(240 + Math.sin(a) * 60)}"/>`; }).join('')}</g><circle cx="200" cy="240" r="42" fill="none" stroke="#7a2a1c" stroke-width="7"/>
        ${pen(200, 254, '?', 50, RED)}`) },

    { cap: '네 장에 걸친 흑사관의 기록. 성문 앞에서부터 기묘한 무늬가 눈에 들어온다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['분지의 성관', '울리는 것들', '시계와 햇빛', '마지막 연주회'].map((t, i) => { const x = 335 + i * 310; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" ${F} font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="572" text-anchor="middle" ${F} font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
