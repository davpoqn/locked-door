// 〈레번워스 저택〉 시작 그림책 — 1876년 3월 뉴욕 5번가 모퉁이 저택. 인물·관계·그 밤·남은 흔적·질문·탐정, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·방법·동기는 보여 주지 않는다(설계: design/13-intro-cutscenes.md).
G.registerStory('02-leavenworth', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, tie, HEAD } = K;
  const BG = '#e6d9bd', OVAL = '#e9dfc8', WALNUT = '#4b3223', WALNUT_D = '#2f1e15', OLIVE = '#4f4a32', BAIZE = '#36593b',
    CRIMSON = '#8b2027', HALL = '#6a2a24', BRASS = '#b38f4c', LEATHER = '#4c2a22', BLOND = '#d6bc74';

  // ───────── 옆얼굴(200×240 상자, 오른쪽을 본다) ─────────
  const PR = {
    // 호레이쇼 레번워스: 벗어진 머리, 짧은 턱수염, 흰 깃
    horatio: `<path d="${HEAD}"/><path d="M68 128C54 116 56 94 68 84C70 100 76 114 88 126Z"/><path d="M114 140C112 176 132 200 162 200C174 196 176 176 170 150C160 158 140 158 114 140Z"/><path d="M146 206L166 208L154 224Z" fill="${OVAL}"/>`,
    // 메리: 아주 연한 금발을 높이 올리고 뒤로 늘어뜨린 곱슬
    mary: `<path d="${HEAD}"/><g fill="${BLOND}" stroke="${INK}" stroke-width="3"><path d="M74 132C62 152 70 170 60 188C54 202 64 216 56 232L72 232C80 214 70 200 80 186C88 170 80 152 88 140Z"/><circle cx="74" cy="52" r="20"/><circle cx="96" cy="34" r="21"/><circle cx="122" cy="28" r="16"/><path d="M164 76C160 46 136 30 108 34C80 38 62 62 64 100C66 122 72 134 84 146C88 120 98 98 116 88C132 80 150 78 164 76Z"/></g><circle cx="122" cy="142" r="6" fill="${OVAL}"/><path d="M90 186C104 194 120 196 134 192L136 206C120 210 104 208 88 200Z" fill="${OVAL}"/>`,
    // 엘리너: 짙은 머리를 매끈하게 빗어 목덜미에 낮게 틀어 올림
    eleanore: `<path d="${HEAD}"/><circle cx="66" cy="150" r="27"/><path d="M60 130C48 80 78 36 124 34C150 34 166 50 166 72C146 62 116 62 98 78C86 90 80 108 82 128Z"/><path d="M160 72C140 62 112 64 96 82C86 94 82 112 84 132" fill="none" stroke="${OVAL}" stroke-width="3"/><ellipse cx="120" cy="146" rx="4" ry="9" fill="${OVAL}"/><path d="M92 190C106 196 122 198 134 194L134 204C120 208 104 206 90 200Z" fill="${OVAL}"/>`,
    // 트루먼 하웰: 단정히 빗어 올린 앞머리, 흰 깃
    howell: `<path d="${HEAD}"/><path d="M64 114C56 66 86 32 126 32C152 32 170 46 172 64C160 58 146 56 132 58C110 60 90 74 80 100Z"/><path d="M138 196L164 204L148 218Z" fill="${OVAL}"/>`,
    // 집사 토머스: 벗어진 정수리, 흰 셔츠와 나비넥타이
    thomas: `<path d="${HEAD}"/><path d="M68 126C54 112 58 90 70 84C72 100 78 114 90 126Z"/><path d="M140 204L164 206L178 236L148 236Z" fill="${OVAL}"/><path d="M146 196L168 186L166 208Z"/>`,
    // 한나: 흰 주름 모자, 빨강·초록 담요 숄
    hannah: `<path d="${HEAD}"/><circle cx="72" cy="104" r="24"/><path d="M60 240C58 208 72 186 92 180C112 188 132 192 152 198C170 208 182 222 188 240Z" fill="#6e2a26"/><path d="M80 196L96 240M110 190L124 240M142 196L154 240M76 216L176 222" stroke="#3e5a3e" stroke-width="5" fill="none"/><path d="M66 100C58 56 92 28 130 32C150 34 162 46 166 60C142 52 112 56 96 72C84 84 78 96 76 108Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><path d="M166 60C160 68 152 62 146 68C140 62 132 66 126 62" fill="none" stroke="${INK}" stroke-width="2"/>`,
    // 로빈스: 높은 모자, 콧수염
    robbins: `<path d="${HEAD}"/><path d="M84 62L88 4H156L158 62Z"/><path d="M54 64C80 54 160 54 186 64C172 72 68 72 54 64Z"/><path d="M158 126C168 129 182 129 190 122C188 136 172 140 158 135Z"/><path d="M138 196L164 204L148 218Z" fill="${OVAL}"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = `sb-lw-c${key}${cx}`, nw = name.length * 27 + 44;
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${OVAL}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${PR[key]}</g></g>
      <rect x="${cx - nw / 2}" y="${cy + ry + 22}" width="${nw}" height="46" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 54}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="27" fill="${PAPER}">${name}</text>
      <text x="${cx}" y="${cy + ry + 100}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${line}</text></g>`;
  }
  const qmark = (x, y, t) => `<circle cx="${x}" cy="${y}" r="34" fill="${RED}"/><text x="${x}" y="${y + 15}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 84}" text-anchor="middle" font-family="Nanum Pen Script" font-size="40" fill="${RED}">${t}</text>`;

  // ───────── 사람: 키트의 실루엣 + 같은 좌표계의 덧그림(중절모·배·버슬) ─────────
  const fig = (o, extra = '') => person(o) + (extra ? `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" filter="url(#sb-cut)">${extra}</g>` : '');
  const BOWLER = '<path d="M-.068 -.95C-.07 -1.045.07 -1.045.068 -.95Z"/><ellipse cy="-.95" rx=".1" ry=".016"/>';
  const BELLY = '<ellipse cx=".03" cy="-.57" rx=".15" ry=".2"/>';
  const BUSTLE = '<path d="M-.05 -.62C-.2 -.58-.24 -.4-.16 -.2L-.1 -.3C-.1 -.45-.06 -.55-.02 -.58Z"/>';
  // 앉은 사람(발끝 0, 선 키 1). slump = 탁자에 엎드림
  function seated(x, y, h, flip, slump) {
    const legs = '<path d="M-.1 -.3H.2V-.22H-.1Z"/><path d="M.14 -.26H.21V0H.14Z"/><ellipse cx=".2" cy="0" rx=".05" ry=".018"/>';
    const body = slump
      ? `<path d="M-.1 -.24L-.04 -.5C.02 -.58.14 -.58.2 -.5L.14 -.34L.1 -.24Z"/><circle cx=".25" cy="-.5" r=".066"/><path d="M.12 -.5L.28 -.45L.38 -.45" fill="none" stroke="${INK}" stroke-width=".05" stroke-linecap="round"/>`
      : `<path d="M-.1 -.24L-.09 -.58C-.07 -.64.07 -.66.11 -.6L.12 -.42L.1 -.24Z"/><circle cx=".06" cy="-.71" r=".068"/><path d="M.08 -.6L.17 -.48L.32 -.46" fill="none" stroke="${INK}" stroke-width=".05" stroke-linecap="round"/>`;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -h : h} ${h})" fill="${INK}" filter="url(#sb-cut)">${legs}${body}</g>`;
  }
  const armchair = (x, y, h, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -h : h} ${h})" fill="${LEATHER}" filter="url(#sb-cut)">
    <path d="M-.21 -.68C-.23 -.73-.16 -.75-.13 -.7L-.11 -.26H-.19Z"/><path d="M-.18 -.3H.15V-.22H-.18Z"/><path d="M-.17 -.42H.1V-.37H-.17Z"/><path d="M.08 -.42H.12V-.22H.08Z"/>
    <path d="M-.17 -.22H-.13V0H-.17ZM.1 -.22H.14V0H.1Z" fill="${WALNUT_D}"/></g>`;

  // ───────── 소품 ─────────
  const stars = (n, seed, maxY = 300) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(r() * maxY).toFixed(0)}" r="${(1.5 + r() * 2).toFixed(1)}" fill="#fff7dd" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`).join(''); };
  const moon = (x, y) => `<path d="M${x} ${y}a46 46 0 1 0 30 80a38 38 0 1 1 -30 -80z" fill="#f3e6c4"/>`;
  function skyline(seed, y0, color) {
    const r = rnd(seed); let x = -20, out = '', lit = '';
    while (x < 1620) {
      const w = 70 + r() * 90, h = 220 + r() * 200;
      out += `<rect x="${x.toFixed(0)}" y="${(y0 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/>`;
      if (r() > 0.5) out += `<rect x="${(x + w * 0.3).toFixed(0)}" y="${(y0 - h - 26).toFixed(0)}" width="16" height="26"/>`;
      if (r() > 0.55) lit += `<rect x="${(x + 14 + r() * (w - 40)).toFixed(0)}" y="${(y0 - h + 30 + r() * (h - 80)).toFixed(0)}" width="12" height="18"/>`;
      x += w;
    }
    return `<g fill="${color}">${out}</g><g fill="${WARM}" opacity=".45">${lit}</g>`;
  }
  const streetLamp = (x, y, h = 260, sign) => `<circle cx="${x}" cy="${y - h + 20}" r="200" fill="url(#sb-lamp)" opacity=".85"/>
    <g filter="url(#sb-cut)" fill="${INK}"><rect x="${x - 6}" y="${y - h + 40}" width="12" height="${h - 40}"/><rect x="${x - 14}" y="${y - 20}" width="28" height="20"/>
      <path d="M${x - 22} ${y - h + 42}h44l-8 -44h-28z" fill="${WARM}"/><path d="M${x - 26} ${y - h}h52l-26 -22z"/><rect x="${x - 26}" y="${y - h + 40}" width="52" height="6"/>
      ${sign ? `<rect x="${x + 6}" y="${y - 170}" width="112" height="40" fill="#1f3b2a"/>` : ''}</g>
    ${sign ? `<text x="${x + 62}" y="${y - 141}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">${sign}</text>` : ''}`;
  function horseCab(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="${INK}" filter="url(#sb-cut)">
      <path d="M0 -70V-170C0 -186 12 -196 28 -196H120C140 -196 150 -180 150 -160V-120L176 -112V-70Z"/><rect x="36" y="-172" width="58" height="46" fill="#4a3d26"/>
      <rect x="132" y="-214" width="54" height="12"/><path d="M150 -212L154 -262H180L184 -212Z"/><circle cx="168" cy="-274" r="12"/><rect x="159" y="-306" width="18" height="24"/><rect x="153" y="-284" width="30" height="5"/>
      <path d="M184 -252L250 -318" stroke="${INK}" stroke-width="3" fill="none"/><path d="M172 -104L262 -112" stroke="${INK}" stroke-width="7" fill="none"/>
      <circle cx="40" cy="-50" r="48" fill="none" stroke="${INK}" stroke-width="9"/><path d="M40 -98V-2M-8 -50H88M6 -84L74 -16M6 -16L74 -84" stroke="${INK}" stroke-width="4"/>
      <circle cx="150" cy="-36" r="34" fill="none" stroke="${INK}" stroke-width="8"/><path d="M150 -70V-2M116 -36H184" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="300" cy="-110" rx="64" ry="28"/><path d="M336 -124L370 -178L384 -182L392 -172L418 -146L412 -136L388 -146L362 -110Z"/><path d="M372 -180L374 -196L380 -182Z"/>
      <path d="M238 -114C220 -104 216 -76 222 -56L230 -58C226 -76 230 -96 244 -104Z"/>
      <path d="M254 -96L248 -50L256 0H266L260 -50L268 -92Z"/><path d="M272 -94L280 -50L274 0H284L292 -50L284 -94Z"/><path d="M326 -96L322 -50L330 0H340L334 -50L340 -94Z"/><path d="M342 -94L356 -52L352 0H362L368 -52L354 -96Z"/></g>`;
  }
  // 5번가 모퉁이 저택(왼쪽이 5번가 정면, 오른쪽으로 옆길을 따라 깊이 뻗는다). 2층 뒤쪽 서재 창 둘에만 불이 켜져 있다.
  function mansion() {
    const F = '#4a362d', S = '#36271f', TRIM = '#5f483b', DARK = '#121827', SEP = '#2a1f19';
    const wnd = (x, y, w, h, lit) => `<rect x="${x - 6}" y="${y - 16}" width="${w + 12}" height="12" fill="${TRIM}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? WARM : DARK}"/><rect x="${x + w / 2 - 2}" y="${y}" width="4" height="${h}" fill="${SEP}"/><rect x="${x}" y="${y + h * 0.5 - 2}" width="${w}" height="4" fill="${SEP}"/><rect x="${x - 4}" y="${y + h}" width="${w + 8}" height="6" fill="${TRIM}"/>`;
    const rows = [[300, 80], [420, 100], [562, 112]];
    let win = '', glow = '';
    rows.forEach(([y, h], ri) => {
      [470, 560].forEach((x) => { win += wnd(x, y, 54, h, false); });
      [690, 782, 874, 966, 1058, 1150, 1242].forEach((x, k) => { const lit = ri === 1 && k >= 5; win += wnd(x, y, 50, h, lit); if (lit) glow += `<circle cx="${x + 25}" cy="${y + h / 2}" r="110" fill="url(#sb-lamp)"/>`; });
    });
    [690, 782, 874, 966, 1058, 1150, 1242].forEach((x) => { win += `<rect x="${x}" y="712" width="50" height="34" fill="${DARK}"/>`; });
    [372, 474, 576, 690, 820, 950, 1080, 1210].forEach((x) => { win += `<rect x="${x}" y="232" width="34" height="22" fill="${DARK}"/>`; });
    let br = ''; for (let x = 336; x < 1330; x += 44) br += `<path d="M${x} 222h12v16l-6 6-6 -6z"/>`;
    let rail = ''; for (let x = 646; x < 1330; x += 14) rail += `<rect x="${x}" y="722" width="4" height="38"/>`;
    return `<g filter="url(#sb-cut)" fill="#241a15"><rect x="410" y="150" width="44" height="60"/><rect x="820" y="156" width="44" height="54"/><rect x="1180" y="150" width="44" height="60"/></g>
      <g fill="none" stroke="#7a819c" stroke-width="10" opacity=".35" stroke-linecap="round"><path d="M432 146c-24 -30 26 -44 0 -84"/><path d="M1202 146c-24 -30 26 -44 0 -84"/></g>
      <g filter="url(#sb-cut)"><rect x="330" y="220" width="310" height="540" fill="${F}"/><rect x="640" y="220" width="690" height="540" fill="${S}"/><rect x="318" y="196" width="1024" height="26" fill="#241a15"/></g>
      <g fill="#241a15">${br}</g>${[404, 546, 692].map((y) => `<rect x="330" y="${y}" width="1000" height="6" fill="${SEP}"/>`).join('')}
      <rect x="638" y="220" width="4" height="540" fill="${SEP}"/>
      ${win}${glow}
      <rect x="358" y="560" width="74" height="130" fill="#2b1c14"/><rect x="392" y="566" width="6" height="118" fill="#1a110c"/><circle cx="384" cy="632" r="4" fill="${BRASS}"/><circle cx="406" cy="632" r="4" fill="${BRASS}"/>
      <path d="M350 562a45 32 0 0 1 90 0z" fill="${TRIM}"/>
      <g filter="url(#sb-cut)">${[0, 1, 2, 3, 4].map((i) => `<rect x="${350 - i * 7}" y="${690 + i * 14}" width="${90 + i * 14}" height="14" fill="${i % 2 ? '#4f3c33' : '#45352c'}"/>`).join('')}
        <path d="M334 652h12l-22 108h-14zM444 652h12l24 108h-14z" fill="${INK}"/></g>
      <g fill="${INK}">${rail}<rect x="640" y="720" width="690" height="5"/></g>`;
  }
  function gasolier(cx, top, y, lit, w = 120) {
    const xs = [-w, -w / 3, w / 3, w];
    return `${lit ? `<circle cx="${cx}" cy="${y}" r="380" fill="url(#sb-lamp)" opacity=".85"/>` : ''}<g filter="url(#sb-cut)" fill="#7e6334"><rect x="${cx - 4}" y="${top}" width="8" height="${y - top + 24}"/><rect x="${cx - w}" y="${y - 4}" width="${w * 2}" height="8"/><circle cx="${cx}" cy="${y + 30}" r="14"/>
      ${xs.map((dx) => `<rect x="${cx + dx - 5}" y="${y - 22}" width="10" height="22"/><path d="M${cx + dx - 16} ${y - 22}h32l-7 -30h-18z" fill="#efe4cc" opacity=".85"/>${lit ? `<ellipse cx="${cx + dx}" cy="${y - 38}" rx="7" ry="11" fill="${WARM}"/>` : ''}`).join('')}</g>`;
  }
  const nightWin = (x, y, w, h, sky = '#0e1424') => `<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" fill="${WALNUT_D}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/><path d="M${x + w / 2 - 3} ${y}h6v${h}h-6zM${x} ${y + h * 0.48}h${w}v6h-${w}z" fill="${WALNUT_D}"/>
    <g filter="url(#sb-cut)" fill="${CRIMSON}"><path d="M${x - 34} ${y - 24}h50c-12 ${h * 0.4} -4 ${h * 0.8} 6 ${h + 34}h-56z"/><path d="M${x + w + 34} ${y - 24}h-50c12 ${h * 0.4} 4 ${h * 0.8} -6 ${h + 34}h56z"/></g>`;
  function bookcase(x, y, w, h, seed) {
    const r = rnd(seed), cols = ['#6e2a26', '#34503a', '#7a5a36', '#2a313a', '#8a6a3a', '#4a3a5a'], shelves = 5, sh = (h - 30) / shelves;
    let books = '';
    for (let s = 0; s < shelves; s++) {
      let bx = x + 14; const by = y + 16 + s * sh + sh - 8;
      while (bx < x + w - 24) { const bw = Math.min(10 + r() * 12, x + w - 12 - bx), bh = sh * (0.55 + r() * 0.3); books += `<rect x="${bx.toFixed(1)}" y="${(by - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${cols[Math.floor(r() * cols.length)]}"/>`; bx += bw + 2; }
      books += `<rect x="${x + 8}" y="${by}" width="${w - 16}" height="8" fill="${WALNUT}"/>`;
    }
    return `<g filter="url(#sb-cut)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${WALNUT}"/><rect x="${x + 8}" y="${y + 12}" width="${w - 16}" height="${h - 24}" fill="${WALNUT_D}"/>${books}</g>`;
  }
  const mantel = (x, floor, w, coal) => `<g filter="url(#sb-cut)"><rect x="${x}" y="${floor - 190}" width="${w}" height="190" fill="#272422"/><rect x="${x - 16}" y="${floor - 206}" width="${w + 32}" height="18" fill="#3a3532"/><rect x="${x + 40}" y="${floor - 130}" width="${w - 80}" height="130" fill="#0d0b0a"/></g>
    ${coal ? `<path d="M${x + 60} ${floor - 12}q${(w - 120) / 2} -36 ${w - 120} 0z" fill="#d2552a"/><rect x="${x + 50}" y="${floor - 14}" width="${w - 100}" height="8" fill="#1c1c1f"/><circle cx="${x + w / 2}" cy="${floor - 40}" r="100" fill="url(#sb-lamp)" opacity=".5"/>` : ''}`;
  const clockFace = (cx, cy, r, hh, mm) => `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${BRASS}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${PAPER}"/>
    <g stroke="${INK}" stroke-linecap="round"><path d="M${cx} ${cy}v${-r * 0.5}" stroke-width="${r * 0.14}" transform="rotate(${((hh % 12) + mm / 60) * 30} ${cx} ${cy})"/><path d="M${cx} ${cy}v${-r * 0.8}" stroke-width="${r * 0.09}" transform="rotate(${mm * 6} ${cx} ${cy})"/></g>`;
  const bed = (x, fy, w, who) => `<g filter="url(#sb-cut)"><rect x="${x}" y="${fy - 62}" width="12" height="62" fill="${WALNUT_D}"/><rect x="${x + w - 10}" y="${fy - 40}" width="10" height="40" fill="${WALNUT_D}"/><rect x="${x}" y="${fy - 34}" width="${w}" height="16" fill="${WALNUT}"/><rect x="${x + 10}" y="${fy - 44}" width="${w - 14}" height="12" fill="#cfc4ac"/>
    ${who ? `<ellipse cx="${x + 30}" cy="${fy - 54}" rx="14" ry="12" fill="${INK}"/><path d="M${x + 44} ${fy - 44}q${(w - 54) / 2} -30 ${w - 54} 0z" fill="#8f8068"/>` : ''}</g>`;
  const zz = (x, y) => `<text x="${x}" y="${y}" font-family="Nanum Pen Script" font-size="30" fill="${PAPER}" opacity=".7">z z</text>`;
  // 서재 단면(밤의 가스등 아래 / 아침의 부서진 문)
  function library(st) {
    const r = rnd(5); let dots = '';
    for (let i = 0; i < 90; i++) dots += `<path d="M${(170 + r() * 1260).toFixed(0)} ${(250 + r() * 340).toFixed(0)}l7 12 -7 12 -7 -12z"/>`;
    return `<rect width="1600" height="900" fill="${st.sky || 'url(#sb-night)'}"/>
      <g filter="url(#sb-cut)"><path d="M120 190L800 150L1480 190L1480 770L120 770Z" fill="#2a2433"/></g>
      <rect x="150" y="200" width="1300" height="550" fill="${OLIVE}"/><g fill="#9a8a50" opacity=".28">${dots}</g>
      <rect x="150" y="200" width="1300" height="44" fill="#6a5a3a"/><rect x="150" y="604" width="1300" height="146" fill="${WALNUT}"/><rect x="150" y="598" width="1300" height="8" fill="${WALNUT_D}"/>
      <clipPath id="sb-lw-room${st.n}"><rect x="150" y="200" width="1300" height="550"/></clipPath>
      <g clip-path="url(#sb-lw-room${st.n})">${st.back || ''}</g>
      <rect x="150" y="742" width="1300" height="30" fill="#6b4a2e"/>
      <g clip-path="url(#sb-lw-room${st.n})">${st.people || ''}${st.fx || ''}</g>
      <rect x="150" y="200" width="1300" height="550" fill="none" stroke="${INK}" stroke-width="16"/>`;
  }
  const table = (x1, x2, top) => `<g filter="url(#sb-cut)"><rect x="${x1}" y="${top}" width="${x2 - x1}" height="16" fill="${BAIZE}"/><rect x="${x1 + 6}" y="${top + 16}" width="${x2 - x1 - 12}" height="20" fill="${WALNUT}"/><rect x="${x1 + 16}" y="${top + 36}" width="16" height="${750 - top - 36}" fill="${WALNUT}"/><rect x="${x2 - 32}" y="${top + 36}" width="16" height="${750 - top - 36}" fill="${WALNUT}"/></g>`;

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳
    { cap: '레번워스 씨가 서재에서 총에 맞아 숨졌다. 서재 문은 잠겨 있었다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${stars(40, 11, 330)}${moon(1440, 92)}
        ${skyline(23, 770, '#1b2440')}
        <rect y="760" width="1600" height="44" fill="#2a2f3f"/><rect y="804" width="1600" height="96" fill="#151a26"/>
        ${mansion()}
        ${streetLamp(236, 790, 270, '5번가')}
        ${horseCab(1120, 882, 0.86)}
        <g fill="#232838">${Array.from({ length: 22 }, (_, i) => `<rect x="${i * 76 + (i % 2) * 30}" y="${830 + (i % 3) * 22}" width="40" height="6" rx="3"/>`).join('')}</g>`) },

    // 2. 사람들(1) — 고인과 두 조카딸
    { cap: '두 조카딸은 이 저택에서 삼촌과 함께 살았다.', people: [['레번워스', '두 사촌을 돌보는 삼촌'], ['메리', '금발의 조카딸'], ['엘리너', '말수가 적은 메리의 사촌']], svg: () => page(`
        <rect width="1600" height="900" fill="${BG}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${tie(800, 300, 330, 370, '조카')}${tie(800, 300, 1270, 370, '조카')}
        ${cam(800, 290, 'horatio', '호레이쇼 레번워스', '부호. 중국에 관한 책을 쓰는 중', 1.05)}
        ${cam(330, 370, 'mary', '메리 레번워스', '금발의 조카딸')}
        ${cam(1270, 370, 'eleanore', '엘리너 레번워스', '짙은 머리. 말수가 적다')}
        <path d="M380 640Q800 840 1220 640" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>
        ${qmark(800, 728, '두 사촌 사이엔 말 못 할 무엇이?')}`, BG) },

    // 3. 사람들(2) — 집안 사람들과 그 밤의 손님
    { cap: '그날 밤, 로빈스라는 낯선 신사가 명함을 남겼다.', people: [['하웰', '주인의 글을 받아쓰는 비서'], ['한나', '두 조카딸의 시중을 드는 하녀'], ['토머스', '문단속을 맡은 집사'], ['로빈스', '명함을 남긴 손님']], svg: () => page(`
        <rect width="1600" height="900" fill="${BG}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="560" y="186">이 집에 사는 사람들</text><text x="1310" y="186">그 밤의 손님</text></g>
        <path d="M150 204H970M1170 204H1450" stroke="${INK}" stroke-width="3"/><path d="M150 204v18M970 204v18M1170 204v18M1450 204v18" stroke="${INK}" stroke-width="3"/>
        ${tie(890, 360, 1310, 360, '명함 전달')}
        ${cam(230, 360, 'howell', '트루먼 하웰', '비서. 밤마다 받아쓰기를 했다', 0.9)}
        ${cam(560, 360, 'hannah', '한나', '아가씨들의 몸종', 0.9)}
        ${cam(890, 360, 'thomas', '토머스', '집사. 문단속을 맡는다', 0.9)}
        ${cam(1310, 360, 'robbins', '로빈스', '명함만 남긴 신사', 0.9)}
        <path d="M1320 596Q1330 720 1206 742" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>
        ${qmark(1170, 742, '누구를 만나러 왔을까?')}`, BG) },

    // 4. 그 밤(1) — 서재의 가스등 아래
    { cap: '1876년 3월 4일 밤, 뉴욕 5번가. 레번워스 씨는 늘 그렇듯 2층 서재에서 늦도록 글을 썼다.', svg: () => page(library({ n: 4,
        back: `${nightWin(540, 300, 130, 250)}${mantel(196, 750, 210, true)}${clockFace(300, 512, 26, 10, 30)}${bookcase(1270, 290, 160, 460, 7)}`,
        people: `${gasolier(800, 200, 380, true)}${armchair(1130, 750, 300, true)}${seated(1130, 750, 300, true)}
          ${table(470, 1050, 618)}
          <g filter="url(#sb-cut)"><rect x="560" y="596" width="90" height="22" fill="#6e2a26"/><rect x="566" y="580" width="78" height="16" fill="#34503a"/>
            <rect x="760" y="602" width="96" height="16" fill="#eee5cd"/><rect x="766" y="594" width="86" height="8" fill="#e0d1a9"/>
            <path d="M902 618v-26c0 -10 -12 -14 -12 -26 0 -8 6 -12 12 -12v-12h12v12c6 0 12 4 12 12 0 12 -12 16 -12 26v26z" fill="#a8742f" opacity=".9"/>
            <path d="M944 618h16l-5 -4v-14l9 -14h-24l9 14v14z" fill="#d8cfb8" opacity=".85"/>
            <rect x="976" y="604" width="26" height="14" fill="#1c1c1f"/><rect x="1010" y="613" width="44" height="5" fill="#eee5cd"/></g>` })) },

    // 5. 그 밤(2) — 한 지붕 아래, 아무도 듣지 못했다
    { cap: '간밤에 총소리를 들었다는 사람은 집 안에 한 명도 없었다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${stars(30, 41, 140)}${moon(170, 70)}
        <rect y="790" width="1600" height="110" fill="#141a26"/>
        <g filter="url(#sb-cut)" fill="#241a15"><rect x="420" y="70" width="44" height="60"/><rect x="1150" y="66" width="44" height="64"/></g>
        <g filter="url(#sb-cut)"><path d="M300 790V150H330L350 120H1250L1270 150H1300V790Z" fill="#2e221c"/></g>
        <rect x="330" y="160" width="940" height="110" fill="#262a3c"/><rect x="330" y="282" width="940" height="140" fill="#262a3c"/><rect x="330" y="434" width="940" height="160" fill="#262a3c"/><rect x="330" y="606" width="940" height="170" fill="#262a3c"/>
        <g fill="#2e221c"><rect x="860" y="160" width="10" height="110"/><rect x="430" y="282" width="10" height="312"/><rect x="720" y="282" width="10" height="140"/><rect x="1000" y="282" width="10" height="140"/><rect x="900" y="434" width="10" height="160"/><rect x="960" y="434" width="10" height="160"/><rect x="430" y="606" width="10" height="170"/><rect x="640" y="606" width="10" height="170"/></g>
        <g stroke="#3a4058" stroke-width="8" fill="none"><path d="M340 594L420 440M340 776L420 612M340 422L420 290"/></g>
        ${bed(360, 270, 130, true)}${bed(520, 270, 130, true)}${bed(690, 270, 130, false)}${zz(370, 200)}${zz(530, 200)}
        <circle cx="1070" cy="215" r="26" fill="#121827"/>
        ${bed(470, 422, 150, true)}${bed(760, 422, 150, true)}${bed(1050, 422, 140, true)}${zz(800, 340)}${zz(1090, 340)}
        <path d="M440 300L520 422H440Z" fill="#ffe3a0" opacity=".22"/><rect x="660" y="384" width="28" height="38" fill="${WALNUT}"/><ellipse cx="674" cy="376" rx="8" ry="10" fill="${WARM}"/><circle cx="674" cy="376" r="70" fill="url(#sb-lamp)" opacity=".6"/>
        <rect x="440" y="434" width="460" height="160" fill="${OLIVE}"/><circle cx="660" cy="480" r="200" fill="url(#sb-lamp)" opacity=".7"/>
        ${armchair(800, 594, 130, true)}${seated(800, 594, 130, true)}
        <g filter="url(#sb-cut)"><rect x="560" y="532" width="210" height="8" fill="${BAIZE}"/><rect x="568" y="540" width="8" height="54" fill="${WALNUT}"/><rect x="754" y="540" width="8" height="54" fill="${WALNUT}"/></g>
        <rect x="652" y="434" width="4" height="40" fill="#7e6334"/><ellipse cx="654" cy="478" rx="6" ry="8" fill="${WARM}"/>
        <g filter="url(#sb-cut)"><rect x="1010" y="470" width="10" height="124" fill="${WALNUT_D}"/><rect x="1210" y="470" width="10" height="124" fill="${WALNUT_D}"/><rect x="1004" y="464" width="222" height="16" fill="#5f151b"/></g>${bed(1010, 594, 210, false)}
        <g filter="url(#sb-cut)"><rect x="520" y="626" width="70" height="150" fill="${WALNUT_D}"/></g>${clockFace(555, 668, 22, 11, 0)}
        <g filter="url(#sb-cut)" fill="#1b1f2e"><rect x="760" y="716" width="260" height="40"/><rect x="760" y="690" width="40" height="66"/><rect x="980" y="690" width="40" height="66"/></g>
        <g font-family="Nanum Pen Script" font-size="34" fill="${PAPER}"><text x="1316" y="226">꼭대기층</text><text x="1316" y="262">하녀들</text><text x="1316" y="356">3층</text><text x="1316" y="392">조카딸과 비서</text><text x="1316" y="524">2층 서재</text><text x="1316" y="700">1층</text></g>`) },

    // 6. 그날 아침 — 부순 서재 문
    { cap: '아침 여덟 시, 비서와 집사가 서재 문을 부쉈다. 레번워스 씨는 탁자에 엎드려 있었다.', dark: true, sfx: 'thud', svg: () => page(library({ n: 6,
        sky: '#151826',
        back: `<rect x="150" y="200" width="560" height="550" fill="${HALL}"/><rect x="150" y="604" width="560" height="146" fill="${WALNUT_D}"/>
          <path d="M150 200H560L300 750H150Z" fill="#cfd6e6" opacity=".12"/>
          <g filter="url(#sb-cut)" fill="${BRASS}"><rect x="250" y="380" width="10" height="40"/><path d="M238 380h34l-5 -36h-24z" fill="#8f8a7a"/></g>
          <rect x="716" y="200" width="734" height="550" fill="#0b0d16" opacity=".55"/>
          ${[880, 1060].map((x) => `<rect x="${x}" y="300" width="130" height="250" fill="${WALNUT_D}"/><path d="M${x + 64} 300v250" stroke="#0e0a08" stroke-width="4"/>${[0, 1, 2].map((k) => `<rect x="${x + 8}" y="${330 + k * 80}" width="114" height="3" fill="#cfd6e6" opacity=".5"/>`).join('')}`).join('')}
          <g filter="url(#sb-cut)"><rect x="1250" y="560" width="190" height="40" fill="${WALNUT}"/><rect x="1262" y="600" width="166" height="150" fill="${WALNUT_D}"/></g>`,
        people: `<rect x="700" y="200" width="16" height="190" fill="${INK}"/>
          <path d="M716 390L1360 750H716Z" fill="#ffe3a0" opacity=".2"/>
          ${table(880, 1250, 618)}
          ${armchair(1300, 750, 300, true)}${seated(1300, 750, 300, true, true)}
          <g filter="url(#sb-cut)"><path d="M716 390L790 418V742L716 750Z" fill="#5a4330"/><path d="M820 744L930 700L948 744Z" fill="#5a4330"/><path d="M716 392l-12 40 14 34 -16 44 14 40 -12 50 14 44 -10 60 8 46" fill="none" stroke="#c4a978" stroke-width="6"/></g>
          ${fig({ kind: 'woman', x: 330, y: 750, h: 290, pose: 'shock' }, BUSTLE)}
          ${person({ kind: 'man', x: 500, y: 750, h: 300, pose: 'shock' })}
          ${person({ kind: 'man', x: 630, y: 750, h: 300, pose: 'point' })}`,
        fx: `<text x="1250" y="470" font-family="Gowun Batang" font-weight="700" font-size="150" fill="#fff4d6" opacity=".14">?</text>` })) },

    // 7. 사라진 하녀
    { cap: '아침 종이 울렸는데도 몸종 한나는 오지 않았다. 마차 마당 풀밭에 양초가 뒹굴었다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${stars(30, 63, 260)}${moon(560, 80)}
        <g filter="url(#sb-cut)"><rect x="780" y="110" width="820" height="690" fill="#36271f"/><rect x="770" y="96" width="840" height="20" fill="#241a15"/></g>
        ${[[830, 300], [980, 300], [1130, 300], [1280, 300], [1430, 300], [830, 460], [1130, 460], [1280, 460], [1430, 460]].map(([x, y]) => `<rect x="${x}" y="${y}" width="56" height="96" fill="#121827"/><rect x="${x - 6}" y="${y - 14}" width="68" height="10" fill="#5f483b"/>`).join('')}
        ${[830, 980, 1130, 1430].map((x) => `<rect x="${x + 6}" y="150" width="44" height="56" fill="#121827"/>`).join('')}
        <rect x="1286" y="150" width="44" height="56" fill="#0a0d16"/><path d="M1330 152C1360 170 1350 196 1376 214C1352 214 1340 194 1330 190Z" fill="${PAPER}" opacity=".85"/>
        <rect x="1170" y="700" width="90" height="44" fill="#121827"/>
        <g filter="url(#sb-cut)"><rect x="980" y="620" width="90" height="144" fill="#2b1c14"/><path d="M1070 620L1040 630V756L1070 764Z" fill="#4a3426"/>${[0, 1, 2].map((k) => `<rect x="${964 - k * 10}" y="${764 + k * 12}" width="${122 + k * 20}" height="12" fill="${k % 2 ? '#4f3c33' : '#45352c'}"/>`).join('')}</g>
        <rect x="992" y="630" width="44" height="126" fill="#0a0806"/>
        <g filter="url(#sb-cut)"><rect x="0" y="560" width="250" height="240" fill="#4a2e26"/><rect x="470" y="560" width="310" height="240" fill="#4a2e26"/><rect x="236" y="540" width="24" height="260" fill="#3a241e"/><rect x="460" y="540" width="24" height="260" fill="#3a241e"/></g>
        <g stroke="#3a241e" stroke-width="3">${[590, 620, 650, 680, 710, 740, 770].map((y) => `<path d="M0 ${y}H250M470 ${y}H780"/>`).join('')}</g>
        <g filter="url(#sb-cut)" fill="${INK}"><path d="M260 596L380 640V820L260 800Z" fill="none" stroke="${INK}" stroke-width="6"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M${272 + k * 24} ${600 + k * 9}V${802 + k * 4}" stroke="${INK}" stroke-width="5"/>`).join('')}</g>
        <g transform="rotate(-3 640 680)"><g filter="url(#sb-cut)"><rect x="540" y="582" width="200" height="196" fill="#e6dcc4"/></g><circle cx="640" cy="592" r="7" fill="${RED}"/>
          <text x="640" y="626" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${INK}">사람을 찾습니다</text>
          <ellipse cx="640" cy="690" rx="44" ry="50" fill="${OVAL}" stroke="${INK}" stroke-width="3"/><clipPath id="sb-lw-poster"><ellipse cx="640" cy="690" rx="44" ry="50"/></clipPath>
          <g clip-path="url(#sb-lw-poster)"><g transform="translate(588 640) scale(.44)" fill="${INK}">${PR.hannah}</g></g>
          <text x="640" y="768" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${INK}">한나</text></g>
        <rect y="800" width="1600" height="100" fill="#26301f"/>
        <g fill="#3c4a32">${Array.from({ length: 26 }, (_, i) => `<path d="M${i * 64 + 10} 820l8 -24 6 24 8 -18 4 18z"/>`).join('')}</g>
        <ellipse cx="580" cy="846" rx="130" ry="50" fill="#e8e2d0" opacity=".14"/>
        <g transform="rotate(-12 580 842)" filter="url(#sb-cut)"><rect x="536" y="834" width="96" height="18" rx="4" fill="#f1ede3"/><path d="M632 836q8 6 0 14" fill="#e0d6bf"/><path d="M536 843h-12" stroke="${INK}" stroke-width="3"/></g>`) },

    // 8. 남은 것들
    { cap: '시계도 지갑도 그대로였다. 대신 이상한 것들이 남았다.', svg: () => page(`
        <rect width="1600" height="900" fill="${BG}"/>
        ${[[330, 420, 'hanky'], [800, 420, 'door'], [1270, 420, 'pen']].map(([x, y, k], i) => `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="sb-lw-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#sb-lw-lens${i})">${k === 'hanky' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${LEATHER}"/>
              ${[-150, -50, 50, 150].map((a) => [-150, -50, 50, 150].map((b) => `<circle cx="${x + a}" cy="${y + b}" r="7" fill="#2e1712"/>`).join('')).join('')}
              <g transform="translate(${x} ${y}) rotate(-10)" filter="url(#sb-cut)"><rect x="-130" y="-100" width="260" height="200" fill="#f1ede3"/><path d="M0 -100V100M-130 0H130" stroke="#d2c9b4" stroke-width="3"/>
                <path d="M-104 -66C-50 -30 10 -14 112 38" stroke="#1c1c1f" stroke-width="26" stroke-linecap="round" opacity=".72"/><path d="M-90 -40C-40 -10 0 0 60 20" stroke="#1c1c1f" stroke-width="8" stroke-linecap="round" opacity=".45"/>
                <text x="70" y="78" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-style="italic" font-size="40" fill="#c9c1ad" stroke="#8e8572" stroke-width="1">E. L.</text></g>`
            : k === 'door' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${WALNUT}"/><rect x="${x - 170}" y="${y - 170}" width="200" height="340" fill="none" stroke="${WALNUT_D}" stroke-width="12"/>
              <path d="M${x + 90} ${y - 200}V${y + 200}H${x + 200}V${y - 200}Z" fill="#6b4831"/><path d="M${x + 90} ${y - 200}l-16 40 18 30 -22 40 20 34 -18 50 16 36 -20 44 22 126" fill="none" stroke="#c4a978" stroke-width="8"/>
              <g filter="url(#sb-cut)"><rect x="${x - 40}" y="${y - 110}" width="84" height="220" rx="12" fill="${BRASS}"/><circle cx="${x + 2}" cy="${y - 60}" r="26" fill="#d4b06a"/></g>
              <circle cx="${x + 2}" cy="${y + 20}" r="16" fill="#0a0806"/><path d="M${x - 6} ${y + 26}h16l6 46h-28z" fill="#0a0806"/>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${BAIZE}"/>
              <rect x="${x - 120}" y="${y - 40}" width="170" height="130" fill="none" stroke="#e9dfc8" stroke-width="5" stroke-dasharray="16 12"/><text x="${x - 35}" y="${y + 50}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="80" fill="#e9dfc8" opacity=".75">?</text>
              <g filter="url(#sb-cut)"><rect x="${x + 70}" y="${y - 150}" width="80" height="70" rx="10" fill="#1c1c1f"/><rect x="${x + 90}" y="${y - 166}" width="40" height="18" fill="${BRASS}"/><path d="M${x + 132} ${y - 166}l40 -20 6 10 -40 16z" fill="${BRASS}"/></g>
              <g transform="translate(${x + 60} ${y + 20}) rotate(-38)" filter="url(#sb-cut)"><rect x="-150" y="-7" width="200" height="14" rx="6" fill="#1c1c1f"/><path d="M50 -7l38 7 -38 7z" fill="#c8c6be"/><circle cx="82" cy="0" r="5" fill="#0a0806"/></g>`}</g>`).join('')}
        <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="716">‘E. L.’ 수가 놓인 손수건</text><text x="800" y="716">열쇠가 사라진 서재 문</text><text x="1270" y="716">펜은 있는데, 쓰던 종이가 없다</text></g>`, BG) },

    // 9. 사건을 맡은 사람들 — 검시 심리
    { cap: '시경의 그라이스 형사가 왔다. 심리에서 엘리너는 한 물음에만 입을 다물었다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e2d6b8"/>
        <g fill="#c4a35e" opacity=".35">${Array.from({ length: 13 }, (_, i) => Array.from({ length: 6 }, (__, j) => `<path d="M${60 + i * 125 + (j % 2) * 62} ${150 + j * 100}l9 16 -9 16 -9 -16z"/>`).join('')).join('')}</g>
        <rect width="1600" height="70" fill="#d1c3a0"/><rect y="66" width="1600" height="10" fill="#c4a35e"/>
        <rect x="1060" y="200" width="170" height="350" fill="#cfd8e0"/><path d="M1145 200v350M1060 375h170" stroke="#efe4cc" stroke-width="8"/>
        <g filter="url(#sb-cut)" fill="${CRIMSON}"><path d="M1010 170h70c-16 140 -6 300 10 420h-80z"/><path d="M1280 170h-70c16 140 6 300 -10 420h80z"/><rect x="1000" y="160" width="290" height="22" fill="#c4a35e"/></g>
        ${gasolier(800, 76, 250, false, 110)}${[-110, -37, 37, 110].map((dx) => `<path d="M${800 + dx} 262l-6 16 6 10 6 -10z" fill="#efe4cc"/>`).join('')}
        <rect y="752" width="1600" height="148" fill="${CRIMSON}"/><g fill="#e2c9a0" opacity=".3">${Array.from({ length: 16 }, (_, i) => `<path d="M${40 + i * 104} 868l12 12 -12 12 -12 -12z"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="120" y="250" width="200" height="502" fill="${WALNUT}"/><rect x="138" y="270" width="74" height="210" fill="${WALNUT_D}"/><rect x="228" y="270" width="74" height="210" fill="${WALNUT_D}"/><rect x="138" y="520" width="74" height="210" fill="${WALNUT_D}"/><rect x="228" y="520" width="74" height="210" fill="${WALNUT_D}"/><rect x="106" y="236" width="228" height="18" fill="#6b4831"/></g>
        <circle cx="300" cy="500" r="40" fill="url(#sb-lamp)"/><circle cx="300" cy="500" r="9" fill="${BRASS}"/>
        <path d="M455 456L310 500" stroke="${INK}" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/>
        ${fig({ kind: 'man', x: 480, y: 770, h: 340, flip: true }, BOWLER + BELLY)}
        ${person({ kind: 'man', x: 800, y: 770, h: 300, acc: 'prof' })}
        <g filter="url(#sb-cut)"><ellipse cx="800" cy="612" rx="160" ry="22" fill="#e7e2d7"/><rect x="785" y="624" width="30" height="120" fill="#d2c9ba"/><ellipse cx="800" cy="752" rx="70" ry="14" fill="#d2c9ba"/></g>
        <g filter="url(#sb-cut)"><rect x="700" y="584" width="14" height="30" fill="#f1ede3"/><rect x="760" y="602" width="44" height="10" fill="#efe4cc"/><circle cx="860" cy="606" r="6" fill="#7e6334"/><rect x="884" y="598" width="40" height="14" fill="#f1ede3"/></g>
        ${fig({ kind: 'woman', x: 1180, y: 770, h: 330, flip: true }, BUSTLE)}
        <g filter="url(#sb-cut)"><path d="M1110 330h150a26 26 0 0 1 26 26v40a26 26 0 0 1 -26 26h-50l-26 30 4 -30h-78a26 26 0 0 1 -26 -26v-40a26 26 0 0 1 26 -26z" fill="${PAPER}"/></g>
        <text x="1185" y="392" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="44" fill="${INK}">…</text>
        <g font-family="Nanum Pen Script" font-size="40" fill="${PAPER}" text-anchor="middle"><text x="480" y="830">그라이스 형사</text><text x="1180" y="830">엘리너</text></g>`, '#e2d6b8') },

    // 10. 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="690" y="340" width="220" height="190" fill="#4a362d"/><rect x="680" y="326" width="240" height="18" fill="#241a15"/>
          ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${712 + c * 66}" y="${360 + r * 56}" width="40" height="38" fill="${r === 1 && c === 2 ? WARM : '#121827'}"/>`).join('')).join('')}</g>
        <text x="800" y="572" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">레번워스 저택</text>
        ${[[300, 230, '서재 열쇠는|어디로 갔을까?', -4], [1300, 230, '엘리너는 무엇을|숨기고 있을까?', 3], [300, 650, '한나는 왜|사라졌을까?', 2], [1300, 650, '로빈스라는 신사는|누구일까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 11. 탐정
    { cap: '젊은 변호사 에버렛 레이먼드. 먼저 2층 서재에서 범인이 쏜 자리와 나간 길을 찾자.', svg: () => page(`
        <rect width="1600" height="900" fill="${HALL}"/>
        <g fill="#c4a35e" opacity=".22">${Array.from({ length: 14 }, (_, i) => Array.from({ length: 5 }, (__, j) => `<circle cx="${50 + i * 115 + (j % 2) * 57}" cy="${140 + j * 100}" r="7"/>`).join('')).join('')}</g>
        <path d="M0 0H700L300 900H0Z" fill="#cfd6e6" opacity=".1"/>
        <rect y="640" width="1600" height="150" fill="${WALNUT_D}"/><rect y="634" width="1600" height="8" fill="#1e130d"/>
        <rect x="840" y="250" width="340" height="540" fill="#2a2a22"/>
        <rect x="840" y="250" width="340" height="540" fill="${OLIVE}" opacity=".6"/><rect x="840" y="640" width="340" height="150" fill="${WALNUT_D}" opacity=".8"/><rect x="840" y="762" width="340" height="28" fill="#5a3f2a"/>
        <rect x="900" y="310" width="110" height="200" fill="${WALNUT_D}"/><path d="M955 310v200" stroke="#0e0a08" stroke-width="4"/>${[0, 1, 2].map((k) => `<rect x="906" y="${336 + k * 64}" width="98" height="3" fill="#cfd6e6" opacity=".55"/>`).join('')}
        <g filter="url(#sb-cut)"><rect x="870" y="660" width="170" height="12" fill="${BAIZE}"/><rect x="876" y="672" width="160" height="12" fill="${WALNUT}"/><rect x="880" y="684" width="10" height="78" fill="${WALNUT}"/><rect x="1022" y="684" width="10" height="78" fill="${WALNUT}"/></g>
        ${armchair(1090, 762, 220, true)}
        <text x="1092" y="600" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="110" fill="#fff4d6" opacity=".22">?</text>
        <g filter="url(#sb-cut)"><path d="M820 230H1200V790H1180V250H840V790H820Z" fill="#6b4831"/><path d="M840 250L866 262V780L840 790Z" fill="#5a4330"/><path d="M1180 250L1160 262V778L1180 790Z" fill="#5a4330"/></g>
        <path d="M1192 300l-7 36 8 30 -8 40 8 36 -7 44 8 40 -6 50 4 40" fill="none" stroke="#c4a978" stroke-width="5"/>
        <g filter="url(#sb-cut)" fill="${BRASS}"><rect x="600" y="380" width="10" height="44"/><path d="M587 380h36l-5 -38h-26z" fill="#8f8a7a"/></g>
        <rect y="790" width="1600" height="110" fill="#3a2a1e"/><rect y="808" width="1600" height="60" fill="${CRIMSON}" opacity=".7"/>
        ${fig({ kind: 'man', x: 1340, y: 800, h: 320, flip: true }, BOWLER + BELLY)}
        ${person({ kind: 'man', x: 470, y: 900, h: 480, acc: 'tophat', pose: 'book', book: true })}`, HALL) },

    // 12. 빈 진상 페이지
    { cap: '레번워스 씨의 마지막 밤을 세 장에 걸쳐 되짚는다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['어젯밤의 서재', '타다 남은 띠', '지워진 줄'].map((t, i) => { const x = 500 + i * 300; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="574" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
