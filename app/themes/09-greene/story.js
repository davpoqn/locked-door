// 〈그린 저택〉 시작 그림책 — 1928년 겨울 뉴욕 동 53번가. 유언에 묶인 가족, 눈 그친 밤의 총성 두 발, 남은 흔적·질문·탐정, 그리고 빈 진상 페이지 넷.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기는 그리지 않는다(보이는 그대로의 사건만).
G.registerStory('09-greene', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, tie, PROFILE, HEAD } = K;
  const LT = '#e9dfc8', BG = '#e6d9bd', SNOW = '#e6eaf0';
  const F = 'font-family="Gowun Batang"', PEN = 'font-family="Nanum Pen Script"';

  // ───────── 이 책만의 정의(ID는 sb-gr-) ─────────
  const DEF = `<defs>
    <linearGradient id="sb-gr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141b2e"/><stop offset=".55" stop-color="#3b4560"/><stop offset=".85" stop-color="#857f93"/><stop offset="1" stop-color="#b3a5a6"/></linearGradient>
    <linearGradient id="sb-gr-gray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#77818f"/><stop offset=".7" stop-color="#bfc2c2"/><stop offset="1" stop-color="#d8d4cb"/></linearGradient>
    <linearGradient id="sb-gr-mirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4e9ee"/><stop offset=".5" stop-color="#a2afbc"/><stop offset="1" stop-color="#6d7a8a"/></linearGradient>
    <linearGradient id="sb-gr-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f6"/><stop offset="1" stop-color="#b9c4d0"/></linearGradient>
    <pattern id="sb-gr-damask" width="60" height="70" patternUnits="userSpaceOnUse"><rect width="60" height="70" fill="#d8ccaa"/><path d="M30 10C40 22 40 34 30 46C20 34 20 22 30 10Z" fill="#c4b48c" opacity=".75"/><circle cx="30" cy="57" r="3" fill="#c4b48c"/><circle cx="0" cy="35" r="3" fill="#c4b48c"/><circle cx="60" cy="35" r="3" fill="#c4b48c"/></pattern>
    <pattern id="sb-gr-flower" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#b7c2c4"/><g fill="#93a2a8"><circle cx="11" cy="11" r="3.2"/><circle cx="33" cy="33" r="3.2"/></g><g fill="#dfe4e1"><circle cx="11" cy="5.5" r="1.7"/><circle cx="33" cy="27.5" r="1.7"/></g></pattern>
    <filter id="sb-gr-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5"/></filter>
  </defs>`;

  // ───────── 작은 도구들 ─────────
  const flakes = (n, seed, x0 = 0, x1 = 1600, y0 = 120, y1 = 900, rr = 3.5, col = '#f4f6fa') => {
    const r = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${(x0 + r() * (x1 - x0)).toFixed(0)}" cy="${(y0 + r() * (y1 - y0)).toFixed(0)}" r="${(1.4 + r() * rr).toFixed(1)}"/>`;
    return `<g fill="${col}" opacity=".85">${s}</g>`;
  };
  const burst = (x, y, r) => { let p = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, rr = i % 2 ? r * 0.42 : r; p += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; } return `<path d="${p}Z" fill="#fff4d6"/><path d="${p}Z" fill="#f08a3a" transform="translate(${x} ${y}) scale(.55) translate(${-x} ${-y})"/>`; };
  const chip = (x, y, t, red) => { const w = t.length * 24 + 34; return `<rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="22" fill="${red ? RED : INK}"/><text x="${x}" y="${y + 8}" text-anchor="middle" ${F} font-weight="700" font-size="23" fill="${PAPER}">${t}</text>`; };
  const qmark = (x, y, r = 32) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><text x="${x}" y="${(y + r * 0.42).toFixed(0)}" text-anchor="middle" ${F} font-weight="700" font-size="${(r * 1.2).toFixed(0)}" fill="${PAPER}">?</text>`;
  const pen = (x, y, t, size = 36, anchor = 'middle', col = RED) => `<text x="${x}" y="${y}" text-anchor="${anchor}" ${PEN} font-size="${size}" fill="${col}">${t}</text>`;
  const prints = (pts, col, blur) => `<g fill="${col}"${blur ? ' filter="url(#sb-gr-blur)"' : ''}>${pts.map(([x, y, a, sc]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sc || 1})"><ellipse rx="10" ry="17"/><ellipse cy="25" rx="8" ry="8"/></g>`).join('')}</g>`;

  // 잎 진 겨울나무(씨앗 난수로 늘 같은 가지)
  function bare(x, y, h, seed, col) {
    const r = rnd(seed); let d = '';
    const br = (x0, y0, len, ang, w, k) => {
      const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
      d += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`;
      if (k > 0) { const n = r() < 0.35 ? 3 : 2; for (let i = 0; i < n; i++) br(x1, y1, len * (0.6 + r() * 0.2), ang + (i - (n - 1) / 2) * 0.55 + (r() - 0.5) * 0.4, Math.max(1.6, w * 0.62), k - 1); }
    };
    br(x, y, h * 0.36, -Math.PI / 2 + (r() - 0.5) * 0.12, h * 0.045, 5);
    return `<g stroke="${col}" stroke-linecap="round" fill="none">${d}</g>`;
  }
  // 맨해튼 빌딩 숲
  function skyline(x0, x1, base, col, seed) {
    const r = rnd(seed); let s = '', w = '';
    for (let x = x0; x < x1;) {
      const bw = 40 + r() * 70, bh = 110 + r() * 250;
      s += `<rect x="${x.toFixed(0)}" y="${(base - bh).toFixed(0)}" width="${bw.toFixed(0)}" height="${bh.toFixed(0)}"/>`;
      if (r() < 0.45) s += `<rect x="${(x + bw * 0.25).toFixed(0)}" y="${(base - bh - 40).toFixed(0)}" width="${(bw * 0.5).toFixed(0)}" height="42"/>`;
      for (let k = 0; k < 7; k++) if (r() < 0.5) w += `<rect x="${(x + 6 + r() * (bw - 14)).toFixed(0)}" y="${(base - bh + 14 + r() * (bh - 30)).toFixed(0)}" width="5" height="7"/>`;
      x += bw + 4;
    }
    return `<g fill="${col}">${s}</g><g fill="${WARM}" opacity=".7">${w}</g>`;
  }
  // 강 건너는 다리(멀리)
  const bridge = (col) => `<g stroke="${col}" fill="none" stroke-width="6"><path d="M-20 556H440"/><path d="M-20 556L50 500L130 556L210 494L290 556L360 506L440 556"/></g>
    <g fill="${col}">${[50, 210, 360].map((px) => `<rect x="${px - 10}" y="470" width="20" height="96"/><path d="M${px - 10} 470l10 -24 10 24z"/>`).join('')}</g>`;
  // 1920년대 자동차
  const car = (x, y, s, c = INK) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><path d="M0 -40V-78H70L92 -150H250L270 -86H370C386 -86 394 -76 394 -62V-40Z" fill="${c}"/>
    <rect x="104" y="-138" width="62" height="44" fill="#7d8696"/><rect x="176" y="-138" width="62" height="44" fill="#7d8696"/><path d="M-6 -30H404" stroke="${c}" stroke-width="8"/>
    <circle cx="74" cy="-22" r="36" fill="${c}"/><circle cx="320" cy="-22" r="36" fill="${c}"/><circle cx="74" cy="-22" r="12" fill="#8a8a8a"/><circle cx="320" cy="-22" r="12" fill="#8a8a8a"/><circle cx="384" cy="-72" r="10" fill="#d9d4c8"/></g>`;
  const crow = (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" fill="${INK}"><ellipse cy="-14" rx="18" ry="11"/><circle cx="15" cy="-25" r="8"/><path d="M21 -27L33 -24L21 -21Z"/><path d="M-15 -15L-36 -7L-31 -18Z"/><path d="M-3 -4V5M4 -4V5" stroke="${INK}" stroke-width="2.5"/></g>`;

  // 남자 실루엣 + 외투·모자·실내 가운·시가(사람과 같은 좌표: 발끝 0, 키 1, 오른쪽을 본다)
  function man(o) {
    const ex = [];
    if (o.coat) ex.push('<path d="M-.128 -.78C-.14 -.6-.158 -.4-.168 -.2L.168 -.2C.158 -.4.14 -.6.128 -.78Z"/>');
    if (o.robe) ex.push('<path d="M-.128 -.78C-.15 -.55-.17 -.3-.165 -.1L.165 -.1C.17 -.3.15 -.55.128 -.78Z"/><path d="M-.13 -.5L.13 -.49" stroke="#5a4a3a" stroke-width=".014"/>');
    if (o.hat === 'bowler') ex.push('<ellipse cy="-.955" rx=".105" ry=".02"/><path d="M-.07 -.96C-.072 -1.065.072 -1.065.07 -.96Z"/>');
    if (o.hat === 'fedora') ex.push('<ellipse cx=".012" cy="-.955" rx=".135" ry=".022"/><path d="M-.072 -.958C-.072 -1.055-.02 -1.045 0 -1.03C.02 -1.045.072 -1.055.072 -.958Z"/>');
    if (o.cig) ex.push(`<path d="M.055 -.9L.13 -.906" stroke="${INK}" stroke-width=".013"/><circle cx=".132" cy="-.906" r=".007" fill="${WARM}"/><path d="M.135 -.92C.16 -.95.125 -.98.155 -1.02C.17 -1.04.15 -1.06.165 -1.08" stroke="#cfc8bb" stroke-width=".007" fill="none" opacity=".75"/>`);
    const under = ex.length ? `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none" filter="url(#sb-cut)">${ex.join('')}</g>` : '';
    return under + person({ kind: 'man', x: o.x, y: o.y, h: o.h, pose: o.pose, flip: o.flip, rot: o.rot, color: o.color, cane: o.cane, acc: o.acc });
  }

  // ───────── 저택: 회색 석회암 샤토풍(정면 왼쪽 아래가 원점, s 배율) ─────────
  // 창 번호: 2층 0~6, 1층 7~13, 서쪽 날개 2층 14·1층 15
  function mansion(x, y, s, o = {}) {
    const c = o.c || '#3b3f4a', rf = o.roof || '#262a33', dk = o.win || '#1d2230', lit = o.lit || [], snow = o.snow !== false;
    const win = (wx, wy, w, h, i) => {
      const on = lit.includes(i);
      return `${on ? `<circle cx="${wx + w / 2}" cy="${wy + h / 2}" r="${h * 1.4}" fill="url(#sb-lamp)"/>` : ''}<path d="M${wx} ${wy + h}V${wy}L${wx + w / 2} ${wy - 16}L${wx + w} ${wy}V${wy + h}Z" fill="${on ? WARM : dk}"/>
        <rect x="${wx + w / 2 - 2}" y="${wy}" width="4" height="${h}" fill="${c}"/><rect x="${wx}" y="${wy + h * 0.45}" width="${w}" height="4" fill="${c}"/>${snow ? `<rect x="${wx - 6}" y="${wy + h}" width="${w + 12}" height="7" rx="3" fill="${SNOW}"/>` : ''}`;
    };
    const gab = [[150, -490], [380, -560], [610, -490]];
    const snowLine = (d, w = 9) => snow ? `<path d="${d}" stroke="${SNOW}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` : '';
    let g = `<g filter="url(#sb-cut)">
      <rect x="-100" y="-470" width="110" height="470" fill="${c}"/><path d="M-122 -470L-45 -630L32 -470Z" fill="${rf}"/><path d="M-45 -630V-668" stroke="${rf}" stroke-width="6"/>
      ${[258, 288, 470, 500].map((cx, i) => `<rect x="${cx}" y="${-500 + (i % 2) * 14}" width="24" height="${130 - (i % 2) * 14}" fill="${rf}"/><rect x="${cx - 4}" y="${-506 + (i % 2) * 14}" width="32" height="10" fill="${rf}"/>`).join('')}
      <path d="M-14 -330L44 -440H716L774 -330Z" fill="${rf}"/>
      ${gab.map(([gx, top]) => `<path d="M${gx - 64} -330L${gx} ${top}L${gx + 64} -330Z" fill="${c}"/><path d="M${gx} ${top}V${top - 34}" stroke="${rf}" stroke-width="6"/>`).join('')}
      <rect x="760" y="-300" width="170" height="300" fill="${c}"/><path d="M748 -300L845 -380L942 -300Z" fill="${rf}"/>
      <rect x="0" y="-330" width="760" height="330" fill="${c}"/><rect x="0" y="-172" width="942" height="9" fill="${rf}" opacity=".45"/>
      <path d="M350 0V-96Q380 -136 410 -96V0Z" fill="${lit.includes('door') ? WARM : '#2a1e16'}"/><rect x="330" y="-8" width="100" height="10" fill="${rf}"/></g>
      ${snowLine('M-14 -330L44 -440H716L774 -330')}${snowLine('M-122 -470L-45 -630L32 -470')}${snowLine('M748 -300L845 -380L942 -300')}
      ${gab.map(([gx, top]) => snowLine(`M${gx - 64} -330L${gx} ${top}L${gx + 64} -330`, 7)).join('')}
      ${snow ? [258, 288, 470, 500].map((cx, i) => `<rect x="${cx - 4}" y="${-512 + (i % 2) * 14}" width="32" height="7" rx="3" fill="${SNOW}"/>`).join('') : ''}
      ${[-70, 70, 180, 290, 430, 540, 650].map((wx, i) => win(wx, -270, 46, 80, i)).join('')}
      ${[-70, 70, 180, 290, 450, 540, 650].map((wx, i) => win(wx, -140, 46, 80, i + 7)).join('')}
      ${win(820, -262, 50, 82, 14)}${win(820, -140, 50, 82, 15)}
      ${gab.map(([gx, top], k) => win(gx - 16, top + 100, 32, 46, 'a' + k)).join('')}`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  }
  // 저택을 두른 높은 석벽과 이중 철문(gx = 문 가운데, y = 땅)
  function wall(y, gx, o = {}) {
    const c = o.c || '#262a34', h = o.h || 120, gw = 190, L = gx - gw / 2, R = gx + gw / 2, sn = o.snow !== false;
    const seg = (a, b) => `<rect x="${a}" y="${y - h}" width="${b - a}" height="${h}" fill="${c}"/><rect x="${a}" y="${y - h - 10}" width="${b - a}" height="12" fill="${c}"/>${sn ? `<rect x="${a}" y="${y - h - 17}" width="${b - a}" height="9" rx="4" fill="${SNOW}"/>` : ''}`;
    const pier = (px) => `<rect x="${px - 22}" y="${y - h - 60}" width="44" height="${h + 60}" fill="${c}"/><rect x="${px - 28}" y="${y - h - 72}" width="56" height="14" fill="${c}"/><circle cx="${px}" cy="${y - h - 88}" r="16" fill="${c}"/>${sn ? `<rect x="${px - 28}" y="${y - h - 78}" width="56" height="8" rx="3" fill="${SNOW}"/>` : ''}`;
    let bars = ''; for (let bx = L + 26; bx < R - 26; bx += 15) bars += `<rect x="${bx}" y="${y - h - 34}" width="5" height="${h + 34}"/><path d="M${bx - 3} ${y - h - 34}l5.5 -14 5.5 14z"/>`;
    return `<g filter="url(#sb-cut)">${seg(-10, L - 22)}${seg(R + 22, 1610)}</g><g fill="#14161c">${bars}<rect x="${L}" y="${y - h + 8}" width="${gw}" height="6"/><rect x="${L}" y="${y - 34}" width="${gw}" height="6"/></g><g filter="url(#sb-cut)">${pier(L)}${pier(R)}</g>`;
  }

  // ───────── 방 단면(밤, 창밖엔 눈) ─────────
  function room(wallFill, inner) {
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>
      <g filter="url(#sb-cut)"><path d="M120 182L800 142L1480 182L1480 772L120 772Z" fill="#26222f"/></g>
      <rect x="150" y="200" width="1300" height="550" fill="${wallFill}"/><rect x="150" y="728" width="1300" height="14" fill="#efe9da" opacity=".55"/>
      <rect x="150" y="742" width="1300" height="30" fill="#5e4128"/>
      <clipPath id="sb-gr-room"><rect x="150" y="200" width="1300" height="560"/></clipPath><g clip-path="url(#sb-gr-room)">${inner}</g>
      <rect x="150" y="200" width="1300" height="550" fill="none" stroke="${INK}" stroke-width="16"/>`;
  }
  const nightWin = (x, y, w, h, curtain) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#141b2e"/>${flakes(12, x + y, x + 6, x + w - 6, y + 6, y + h - 6, 2)}
    <rect x="${x}" y="${y + h * 0.48}" width="${w}" height="6" fill="#efe9da"/><rect x="${x + w / 2 - 3}" y="${y}" width="6" height="${h}" fill="#efe9da"/><rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" fill="none" stroke="#efe9da" stroke-width="8"/>
    ${curtain ? `<g filter="url(#sb-cut)"><path d="M${x - 30} ${y - 22}H${x + 22}C${x + 8} ${y + h * 0.5} ${x + 16} ${y + h * 0.8} ${x + 24} ${y + h + 34}H${x - 30}Z" fill="${curtain}"/><path d="M${x + w + 30} ${y - 22}H${x + w - 22}C${x + w - 8} ${y + h * 0.5} ${x + w - 16} ${y + h * 0.8} ${x + w - 24} ${y + h + 34}H${x + w + 30}Z" fill="${curtain}"/><rect x="${x - 36}" y="${y - 30}" width="${w + 72}" height="12" fill="#6e5a2c"/></g>` : ''}`;

  // ───────── 옆얼굴(200×240 상자, 오른쪽을 본다). 머리칼·모자는 머리 윤곽 밖으로 나와야 보인다 ─────────
  const PF = Object.assign({}, PROFILE, {
    t09_tobias: `<path d="${HEAD}"/><path d="M64 126C56 100 60 78 76 66C74 90 80 110 94 128Z"/><path d="M100 128C110 152 134 160 156 156C164 155 170 152 173 148C178 172 170 202 150 216C126 226 100 212 92 188C88 168 92 146 100 128Z"/><path d="M146 136C158 132 172 134 180 140C170 146 156 146 146 142Z"/><path d="M84 56C104 44 132 40 156 48" fill="none" stroke="${LT}" stroke-width="3" opacity=".35"/>`,
    t09_mother: `<path d="${HEAD}"/><circle cx="70" cy="110" r="26"/><path d="M70 82C60 42 104 14 136 20C160 26 172 44 168 64C150 52 112 50 92 66C82 74 76 80 70 82Z"/><path d="M78 74C96 52 136 44 168 60" fill="none" stroke="${LT}" stroke-width="4" stroke-dasharray="7 6"/><path d="M40 240C46 204 66 188 92 182C112 196 140 204 164 208C180 216 190 228 194 240Z"/><path d="M62 222C96 214 132 218 168 230" fill="none" stroke="${LT}" stroke-width="3" opacity=".7"/>`,
    t09_julia: `<path d="${HEAD}"/><path d="M64 124C54 76 84 36 124 34C150 34 166 50 166 70C146 60 114 62 96 80C84 94 78 108 78 126Z"/><circle cx="98" cy="30" r="22"/><path d="M90 184H134M86 194H140M84 204H146" stroke="${LT}" stroke-width="3"/>`,
    t09_chester: `<path d="${HEAD}"/><path d="M62 114C56 74 84 38 124 36C150 36 166 50 166 68C142 58 110 60 92 74C78 86 72 100 72 116Z"/><path d="M84 66C108 50 140 46 162 56" fill="none" stroke="${LT}" stroke-width="3" opacity=".6"/><path d="M126 158C138 176 154 182 170 172C166 190 146 196 126 190Z"/><path d="M168 141L200 129" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M198 129.8L212 124.5" stroke="${LT}" stroke-width="6"/>`,
    t09_sibella: `<path d="${HEAD}"/><path d="M52 160C38 92 70 26 126 26C158 26 174 52 168 80C152 70 132 68 120 72C114 96 104 120 102 160C88 166 64 166 52 160Z"/><path d="M112 128V150" stroke="${LT}" stroke-width="3"/><circle cx="112" cy="156" r="6" fill="${LT}"/>`,
    t09_rex: `<path d="${HEAD}"/><path d="M64 122C52 72 86 26 128 28C154 29 170 44 170 64C150 52 120 52 104 62C88 74 80 94 80 120Z"/><path d="M96 34L84 10L108 26L114 4L126 26L142 12L138 34Z"/><circle cx="152" cy="99" r="11" fill="none" stroke="${LT}" stroke-width="3"/><path d="M141 99L102 96" stroke="${LT}" stroke-width="2.5"/>`,
    t09_ada: `<path d="${HEAD}"/><path d="M52 186C34 112 62 30 124 30C156 30 172 54 166 80C146 68 116 70 100 86C88 100 86 128 92 162C96 180 82 194 68 192C60 190 54 188 52 186Z"/><path d="M62 82L30 58L32 108Z"/><path d="M62 82L38 118L74 110Z"/><circle cx="62" cy="84" r="9"/><path d="M84 58C104 42 134 38 156 48" fill="none" stroke="${LT}" stroke-width="3" opacity=".55"/>`,
    t09_sproot: `<path d="${HEAD}"/><path d="M66 130C56 104 60 84 74 72C74 92 80 112 94 130Z" fill="#a49c90"/><path d="M118 184L152 190L178 240H124Z" fill="${LT}"/><path d="M146 202L128 192V212Z"/><path d="M146 202L164 192V212Z"/><circle cx="146" cy="202" r="5"/>`,
    t09_cook: `<path d="${HEAD}"/><circle cx="64" cy="114" r="20"/><path d="M58 100C36 60 72 12 124 16C164 20 182 46 172 74C150 60 110 58 86 80C76 88 66 96 58 100Z" fill="#d9cfb8" stroke="${INK}" stroke-width="4"/><path d="M64 96C92 70 132 62 170 72" fill="none" stroke="${INK}" stroke-width="6"/><path d="M140 204H178L186 240H136Z" fill="${LT}"/>`,
    t09_vonblon: `<path d="${HEAD}"/><path d="M64 116C58 72 86 38 124 36C148 36 164 48 166 66C142 58 112 58 94 70C80 80 74 96 76 118Z"/><path d="M98 62C116 52 138 48 160 54" fill="none" stroke="${LT}" stroke-width="3" opacity=".55"/><circle cx="157" cy="101" r="8" fill="none" stroke="${LT}" stroke-width="3"/><path d="M151 108C136 130 124 160 132 196" fill="none" stroke="${LT}" stroke-width="2"/><path d="M124 186L150 192L158 210L132 204Z" fill="${LT}"/>`,
  });
  // 카메오(글자는 휴대폰에서도 읽히게 크게). line 은 '|'로 두 줄
  function cam(cx, cy, key, name, line, s = 1, o = {}) {
    const rx = 92 * s, ry = 112 * s, id = `sb-gr-c${key}${cx}x${cy}`;
    const ny = cy + ry + 24, w = Math.max(150, name.length * 27 + 34);
    const lines = (line || '').split('|').filter(Boolean);
    const rib = o.mourn ? `<path d="M${(cx + rx * 0.15).toFixed(0)} ${(cy - ry - 18).toFixed(0)}L${(cx + rx + 18).toFixed(0)} ${(cy - ry * 0.15).toFixed(0)}" stroke="#111" stroke-width="18"/>` : '';
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${o.mourn ? '#2b2420' : GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${PF[key]}</g></g>${rib}
      <rect x="${cx - w / 2}" y="${ny}" width="${w}" height="44" rx="4" fill="${INK}"/><text x="${cx}" y="${ny + 31}" text-anchor="middle" ${F} font-weight="700" font-size="26" fill="${PAPER}">${name}</text>
      ${lines.map((l, i) => `<text x="${cx}" y="${ny + 76 + i * 30}" text-anchor="middle" ${F} font-size="23" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const band = `<rect width="1600" height="900" fill="${BG}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>`;

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳
    { cap: '눈이 그친 밤, 그린 저택에서 총성이 두 번 울렸다. 총에 맞은 건 두 자매였다.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-gr-sky)"/>
        ${skyline(1170, 1610, 680, '#262c42', 11)}
        <path d="M0 586H470C440 610 420 640 400 690H0Z" fill="#2a3352"/><path d="M0 578H460V590H0Z" fill="#1f2539"/>
        ${bridge('#262d45')}
        ${bare(330, 712, 300, 3, '#1c2130')}${bare(1300, 712, 360, 7, '#1c2130')}${bare(1500, 720, 260, 13, '#1c2130')}
        ${mansion(430, 712, 0.78, { lit: [1, 3, 5, 9, 14] })}
        <path d="M0 788C300 778 700 790 1000 782S1400 786 1600 778V900H0Z" fill="${SNOW}"/>
        ${wall(800, 430 + 380 * 0.78, { h: 112, c: '#20242e' })}
        <path d="M0 836C400 826 900 842 1600 830V900H0Z" fill="#b9c1cd"/><path d="M0 862C500 856 1000 868 1600 858" stroke="#a2abb9" stroke-width="6" fill="none"/>
        <g filter="url(#sb-cut)" fill="${INK}"><rect x="1414" y="560" width="12" height="270"/><rect x="1398" y="520" width="44" height="44" fill="${WARM}"/><path d="M1394 522l26 -22 26 22z"/><rect x="1404" y="826" width="32" height="10"/></g><circle cx="1420" cy="545" r="150" fill="url(#sb-lamp)"/>
        ${flakes(150, 21, 0, 1600, 130, 900)}`) },

    // 2. 사람들(1): 유언에 묶인 그린 가
    { cap: '맏딸 줄리아와 막내 에이다였다.', people: [['그린 부인', '몸이 불편한 어머니'], ['줄리아와 체스터', '맏딸과 맏아들'], ['시벨라와 렉스', '둘째 딸과 막내아들'], ['에이다', '어머니를 돌보는 막내딸']], svg: () => page(`${band}
        ${tie(510, 270, 710, 270, '부부')}
        ${cam(420, 270, 't09_tobias', '토바이어스 그린', '12년 전 세상을 떠났다', 0.78, { mourn: true })}
        ${cam(800, 270, 't09_mother', '그린 부인', '걷지 못하는 어머니', 0.82)}
        <g transform="rotate(3 1230 280)"><g filter="url(#sb-cut)"><rect x="1080" y="150" width="300" height="270" fill="#f6eedb"/></g>
          <rect x="1094" y="164" width="272" height="242" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="1230" y="212" text-anchor="middle" ${F} font-weight="700" font-size="34" fill="${INK}">유언장</text>
          <text x="1230" y="262" text-anchor="middle" ${F} font-size="26" fill="${INK}">스물다섯 해 동안</text>
          <text x="1230" y="298" text-anchor="middle" ${F} font-size="26" fill="${INK}">이 집에서 살 것</text>
          ${pen(1210, 360, '토바이어스 그린', 34, 'middle', INK)}
          <circle cx="1330" cy="380" r="24" fill="${RED}"/><path d="M1318 400l-8 26 14-8M1342 400l8 26-14-8" fill="${RED}"/></g>
        <g stroke="${INK}" stroke-width="4" fill="none"><path d="M800 494V522M200 522H1400"/>${[200, 500, 800, 1100, 1400].map((x) => `<path d="M${x} 522V560"/>`).join('')}</g>
        ${chip(650, 522, '다섯 남매')}
        <path d="M1236 428V448M1236 500V522" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8" fill="none"/>${qmark(1236, 474, 26)}
        ${pen(1274, 486, '유산은 누구에게?', 36, 'start')}
        ${cam(200, 640, 't09_julia', '줄리아', '맏딸|늘 문을 잠그고 잔다', 0.6)}
        ${cam(500, 640, 't09_chester', '체스터', '맏아들|사건을 검사에게 가져왔다', 0.6)}
        ${cam(800, 640, 't09_sibella', '시벨라', '둘째 딸|거침없이 말한다', 0.6)}
        ${cam(1100, 640, 't09_rex', '렉스', '막내아들|책에 파묻혀 산다', 0.6)}
        ${cam(1400, 640, 't09_ada', '에이다', '입양한 막내딸|어머니 곁을 지킨다', 0.6)}`, BG) },

    // 3. 사람들(2): 집안의 다른 사람들
    { cap: '아버지의 유언대로 다섯 남매는 한집에 살았다. 곁에는 오래 일한 이들이 있었다.', people: [['스프루트', '삼십 년을 일한 집사'], ['만하임 부인', '말수 적은 요리사'], ['폰 블론', '그린 집안을 돌보는 의사']], svg: () => page(`${band}
        ${cam(270, 350, 't09_sproot', '스프루트', '서른 해를 일한|늙은 집사', 0.9)}
        ${cam(620, 350, 't09_cook', '만하임 부인', '말수 적은|요리사', 0.9)}
        ${cam(990, 350, 't09_vonblon', '폰 블론 의사', '그린 가의 주치의|늘 상냥하다', 0.9)}
        ${cam(1370, 350, 't09_sibella', '시벨라', '그린 가의 둘째 딸', 0.72)}
        ${tie(1090, 330, 1290, 330, '?', true, RED)}
        ${pen(1190, 410, '둘은', 38)}${pen(1190, 450, '무슨 사이?', 38)}
        <path d="M620 628V690" stroke="${RED}" stroke-width="4" stroke-dasharray="12 10"/>${qmark(620, 724, 32)}
        ${pen(620, 806, '무엇을 알고 있을까?', 38)}`, BG) },

    // 4. 그날 밤: 총성 두 발
    { cap: '11월 8일 밤 열한 시 반, 뉴욕 동 53번가. 강가의 저택에서 첫 총성이 울렸다.', dark: true, svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-night)"/>
        ${[[90, 160], [300, 230], [760, 170], [1240, 150], [1420, 260], [1530, 140], [980, 240]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('')}
        ${bare(1400, 800, 560, 9, '#0c111d')}${bare(70, 800, 420, 5, '#0c111d')}
        ${mansion(250, 800, 1.0, { c: '#363b49', roof: '#1b1f29', win: '#11141d', lit: [1, 14] })}
        ${burst(343, 548, 105)}${burst(1095, 560, 88)}
        <g stroke="#fff4d6" stroke-width="8" fill="none" stroke-linecap="round"><path d="M200 470l40 26-30 22 40 26"/><path d="M1230 470l-40 26 30 22-40 26"/></g>
        <text x="300" y="270" ${F} font-weight="700" font-size="66" fill="#fff4d6" transform="rotate(-8 300 270)">탕!</text>
        <text x="1200" y="420" ${F} font-weight="700" font-size="60" fill="#fff4d6" transform="rotate(6 1200 420)">탕!</text>
        ${wall(905, 630, { h: 122, c: '#1a1e28' })}`) },

    // 5. 그날 밤: 줄리아의 방
    { cap: '맏아들 체스터가 누나 줄리아의 방으로 달려갔다. 불이 켜진 방에서 누나는 이미 숨져 있었다.', svg: () => page(`${DEF}${room('url(#sb-gr-damask)', `
        ${nightWin(620, 280, 120, 230, '#77866a')}
        <circle cx="800" cy="300" r="420" fill="url(#sb-lamp)" opacity=".75"/>
        <rect x="200" y="400" width="104" height="342" fill="#3a3226"/><rect x="194" y="392" width="116" height="10" fill="#3d1b12"/>
        <g filter="url(#sb-cut)"><rect x="318" y="410" width="150" height="332" fill="#e3dccb"/><path d="M310 410H476L466 392H318Z" fill="#d9d2bf"/><rect x="332" y="430" width="122" height="200" fill="none" stroke="#b8923e" stroke-width="4"/><rect x="332" y="646" width="122" height="80" fill="none" stroke="#b8923e" stroke-width="4"/></g>
        ${man({ x: 560, y: 742, h: 300, pose: 'shock', robe: true })}
        <g filter="url(#sb-cut)"><rect x="960" y="716" width="460" height="26" fill="#7a5a38"/>
          <rect x="1000" y="384" width="14" height="332" fill="#d9d2bf"/><rect x="1392" y="384" width="14" height="332" fill="#d9d2bf"/>
          <path d="M984 368H1422V402Q1400 418 1378 402Q1356 418 1334 402Q1312 418 1290 402Q1268 418 1246 402Q1224 418 1202 402Q1180 418 1158 402Q1136 418 1114 402Q1092 418 1070 402Q1048 418 1026 402Q1004 418 984 402Z" fill="#77866a"/>
          <path d="M1380 402C1360 500 1372 600 1390 700H1420V402Z" fill="#9aa98a"/>
          <rect x="1358" y="520" width="38" height="196" fill="#d9d2bf"/><rect x="1012" y="640" width="380" height="50" fill="#efe9da"/><rect x="1012" y="690" width="380" height="26" fill="#5b2a1c"/></g>
        <ellipse cx="1320" cy="610" rx="40" ry="28" fill="#f6f1e4"/><ellipse cx="1336" cy="580" rx="34" ry="26" fill="#f6f1e4"/>
        <g fill="${INK}" filter="url(#sb-cut)"><path d="M1232 648C1232 606 1250 578 1276 566C1296 558 1314 566 1318 586L1324 648Z"/><circle cx="1290" cy="530" r="25"/><circle cx="1312" cy="514" r="12"/><path d="M1280 552L1296 552L1294 568L1282 568Z"/>
          <path d="M1262 580L1238 616L1222 640" stroke="${INK}" stroke-width="12" stroke-linecap="round" fill="none"/></g>
        <path d="M1024 632C1080 618 1160 616 1240 628C1280 634 1300 640 1300 660V690H1024Z" fill="#9aa98a" filter="url(#sb-cut)"/>
        <g fill="#b8923e"><rect x="797" y="200" width="6" height="40"/><path d="M742 244H858L830 292H770Z"/></g>
        <g fill="#fff4d6">${[752, 778, 800, 822, 848].map((x, i) => `<ellipse cx="${x}" cy="${i % 2 ? 300 : 284}" rx="5" ry="10"/>`).join('')}<circle cx="752" cy="240" r="9" fill="${WARM}"/><circle cx="800" cy="234" r="9" fill="${WARM}"/><circle cx="848" cy="240" r="9" fill="${WARM}"/></g>`)}`) },

    // 6. 그날 밤: 몇 분 뒤 에이다의 방
    { cap: '두 번째 총성에 사람들이 막내의 방으로 달려갔다. 등을 다친 에이다는 목숨을 건졌다.', svg: () => page(`${DEF}${room('url(#sb-gr-flower)', `
        <circle cx="760" cy="290" r="400" fill="url(#sb-lamp)" opacity=".7"/>
        ${nightWin(1362, 300, 70, 250, '#6f8a5a')}
        <rect x="180" y="400" width="104" height="342" fill="#3a3226"/><rect x="174" y="392" width="116" height="10" fill="#3d1b12"/>
        <g filter="url(#sb-cut)"><rect x="560" y="560" width="22" height="182" fill="#5b2a1c"/><rect x="836" y="620" width="20" height="122" fill="#5b2a1c"/><rect x="578" y="640" width="262" height="40" fill="#efe9da"/><path d="M640 636H842V690H640Z" fill="#4a5a7a"/><rect x="580" y="680" width="260" height="24" fill="#5b2a1c"/><ellipse cx="612" cy="628" rx="30" ry="16" fill="#f6f1e4"/></g>
        <g filter="url(#sb-cut)"><rect x="1150" y="600" width="190" height="24" fill="#5b2a1c"/><rect x="1160" y="624" width="60" height="70" fill="#5b2a1c"/><rect x="1270" y="624" width="60" height="70" fill="#5b2a1c"/><rect x="1162" y="694" width="12" height="48" fill="#5b2a1c"/><rect x="1316" y="694" width="12" height="48" fill="#5b2a1c"/>
          <rect x="1236" y="560" width="18" height="44" fill="#5b2a1c"/><ellipse cx="1245" cy="455" rx="74" ry="110" fill="#5b2a1c"/><ellipse cx="1245" cy="455" rx="60" ry="96" fill="url(#sb-gr-mirror)"/></g>
        <path d="M1205 400Q1230 380 1262 392" stroke="#fff" stroke-width="6" opacity=".6" fill="none"/>
        <rect x="880" y="734" width="360" height="12" rx="5" fill="#c08a3e"/>
        <g fill="${INK}" filter="url(#sb-cut)"><circle cx="914" cy="718" r="22"/><circle cx="894" cy="708" r="11"/><path d="M932 708C962 700 1000 702 1036 706L1150 716L1156 742H932Z"/><path d="M946 720L904 738L866 740" stroke="${INK}" stroke-width="11" fill="none" stroke-linecap="round"/></g>
        ${man({ x: 320, y: 742, h: 262, pose: 'point', rot: 2 })}
        ${man({ x: 500, y: 742, h: 296, pose: 'shock', robe: true })}
        <g fill="#b8923e"><rect x="757" y="200" width="6" height="30"/></g><g fill="#f2ede0"><ellipse cx="736" cy="242" rx="20" ry="13"/><ellipse cx="760" cy="248" rx="20" ry="13"/><ellipse cx="784" cy="242" rx="20" ry="13"/></g>`)}`) },

    // 7. 남은 것들
    { cap: '도둑이 남긴 흔적일까? 현장에는 이상한 것들이 남아 있었다.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="${BG}"/>
        ${[[330, 430], [800, 430], [1270, 430]].map(([x, y], i) => `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="sb-gr-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#sb-gr-lens${i})">${i === 0 ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="url(#sb-gr-damask)"/>
              <rect x="${x - 200}" y="${y - 200}" width="196" height="400" fill="#e6dfcf"/><rect x="${x - 40}" y="${y - 200}" width="14" height="400" fill="#b8923e"/><rect x="${x - 180}" y="${y - 150}" width="120" height="300" fill="none" stroke="#b8923e" stroke-width="5"/>
              <rect x="${x - 4}" y="${y - 200}" width="22" height="400" fill="#000" opacity=".22"/>
              <g filter="url(#sb-cut)"><rect x="${x + 30}" y="${y - 90}" width="80" height="170" rx="8" fill="#a8843e" stroke="#6e5a2c" stroke-width="4"/></g>
              <circle cx="${x + 70}" cy="${y - 36}" r="19" fill="#e8e4da" stroke="#6e5a2c" stroke-width="3"/><circle cx="${x + 70}" cy="${y + 28}" r="19" fill="${INK}"/>`
            : i === 1 ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#5b2a1c"/><rect x="${x - 170}" y="${y - 200}" width="120" height="400" fill="none" stroke="#3d1b12" stroke-width="10"/><rect x="${x + 70}" y="${y - 200}" width="120" height="400" fill="none" stroke="#3d1b12" stroke-width="10"/>
              <g filter="url(#sb-cut)"><rect x="${x - 34}" y="${y - 150}" width="68" height="260" rx="30" fill="#a8843e"/><circle cx="${x}" cy="${y - 80}" r="34" fill="#c9a24f"/></g>
              <path d="M${x - 8} ${y + 30}h16l-4 34h-8z" fill="${INK}"/>
              <g filter="url(#sb-cut)"><rect x="${x - 7}" y="${y - 6}" width="14" height="44" fill="#c2bfb6"/><circle cx="${x}" cy="${y - 34}" r="26" fill="none" stroke="#c2bfb6" stroke-width="12"/></g>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#eef1f5"/><path d="M${x - 200} ${y + 60}C${x - 60} ${y + 30} ${x + 60} ${y + 90} ${x + 200} ${y + 50}V${y + 200}H${x - 200}Z" fill="#d9dfe8"/>
              ${prints([[-70, 150, 6], [-50, 70, 4], [-74, -10, 6], [-54, -90, 4], [-72, -170, 6]].map(([a, b, r]) => [x + a, y + b, r, 1.05]), '#93a0b4', true)}
              ${prints([[62, -160, 184], [80, -80, 178], [58, 0, 184], [78, 80, 178], [60, 160, 184]].map(([a, b, r]) => [x + a, y + b, r, 1.05]), '#93a0b4', true)}`}</g>`).join('')}
        <g ${PEN} font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="720">장롱 뒤에 숨은 스위치</text><text x="800" y="720">안쪽에 꽂힌 열쇠</text><text x="1270" y="720">현관까지 왔다 간 발자국</text></g>`, BG) },

    // 8. 사건을 맡은 사람들
    { cap: '지방검사 마크햄과 히스 경사는 강도 짓이라 했다. 그러나 그 밤은 시작일 뿐이었다.', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-gr-gray)"/>
        ${bare(250, 640, 330, 17, '#4b4a4c')}${bare(1330, 640, 380, 19, '#4b4a4c')}
        ${mansion(480, 640, 0.7, { c: '#8f8b83', roof: '#55514b', win: '#3b404c' })}
        ${crow(560, 330, 1.1)}${crow(1030, 400, 1, -1)}
        <path d="M0 712C400 704 900 716 1600 706V900H0Z" fill="${SNOW}"/>
        ${wall(722, 480 + 380 * 0.7, { h: 110, c: '#6d6962' })}
        ${crow(1160, 588, 1.1, -1)}${crow(1290, 588, 1)}
        <path d="M0 790C500 780 1100 796 1600 784V900H0Z" fill="#dfe3ea"/>
        ${car(70, 850, 1.0, '#24262c')}
        ${man({ x: 660, y: 872, h: 430, coat: true, acc: 'tophat', pose: 'cane', cane: true })}
        ${man({ x: 920, y: 872, h: 410, coat: true, hat: 'bowler', cig: true, flip: true })}
        <g filter="url(#sb-cut)"><path d="M1010 330h290a28 28 0 0 1 28 28v52a28 28 0 0 1 -28 28h-226l-44 40 10-40h-30a28 28 0 0 1 -28 -28v-52a28 28 0 0 1 28 -28z" fill="${PAPER}"/></g>
        <text x="1160" y="397" text-anchor="middle" ${F} font-weight="700" font-size="38" fill="${INK}">도둑 짓이오.</text>`) },

    // 9. 물음표
    { cap: '', svg: () => page(`${DEF}
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="336" width="240" height="196" fill="#2c3346"/></g>
        ${mansion(723, 506, 0.18, { lit: [1, 14] })}<rect x="680" y="504" width="240" height="28" fill="${SNOW}"/>
        <rect x="720" y="542" width="160" height="44" rx="4" fill="${INK}"/><text x="800" y="574" text-anchor="middle" ${F} font-weight="700" font-size="28" fill="${PAPER}">그린 저택</text>
        ${[[300, 230, '범인은 정말|밖에서 왔을까?', -4], [1300, 230, '불은 누가|켰을까?', 3], [300, 650, '왜 줄리아와|에이다였을까?', 2], [1300, 650, '이 가족은 무엇을|숨기고 있을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" ${PEN} font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 10. 탐정: 2층 복도, 문패 없는 여섯 방
    { cap: '나는 탐정 파일로 밴스. 친구 반 다인과 함께 2층 복도 양쪽으로 늘어선 여섯 방을 살펴보자.', svg: () => {
      const yc = (x) => 250 * x / 620, yf = (x) => 900 - 310 * x / 620, yt = (x) => yf(x) - 0.7 * (yf(x) - yc(x));
      const door = (a, b, right) => {
        const X = (v) => right ? 1600 - v : v, cx = X((a + b) / 2), cy = (yt(a) + yf(b)) / 2 + 10, fs = Math.max(34, (yf(a) - yt(a)) * 0.2);
        return `<path d="M${X(a)} ${yt(a).toFixed(0)}L${X(b)} ${yt(b).toFixed(0)}L${X(b)} ${yf(b).toFixed(0)}L${X(a)} ${yf(a).toFixed(0)}Z" fill="#5b2a1c" stroke="#3d1b12" stroke-width="8"/>
          <circle cx="${X(b - (b - a) * 0.16)}" cy="${((yt(b) + yf(b)) / 2 + 10).toFixed(0)}" r="${Math.max(4, (b - a) * 0.05).toFixed(0)}" fill="#c9a24f"/>
          <text x="${cx}" y="${cy.toFixed(0)}" text-anchor="middle" ${F} font-weight="700" font-size="${fs.toFixed(0)}" fill="#e6d9bd" opacity=".55">?</text>`;
      };
      const D = [[50, 220], [300, 400], [480, 545]];
      return page(`${DEF}
        <rect width="1600" height="900" fill="#cfc6b0"/>
        <path d="M0 0H1600L980 250H620Z" fill="#b5ab94"/>
        <path d="M0 0L620 250V590L0 900Z" fill="#cbc2ab"/><path d="M1600 0L980 250V590L1600 900Z" fill="#bfb69f"/>
        <rect x="620" y="250" width="360" height="340" fill="#d6cfbb"/>
        ${[650, 760, 870].map((x) => `<rect x="${x}" y="290" width="80" height="240" fill="url(#sb-gr-win)"/><rect x="${x - 4}" y="286" width="88" height="248" fill="none" stroke="#efe9da" stroke-width="6"/><rect x="${x}" y="402" width="80" height="5" fill="#efe9da"/>`).join('')}
        <circle cx="800" cy="420" r="260" fill="#fff8e6" opacity=".35" filter="url(#sb-soft)"/>
        <path d="M0 900L620 590H980L1600 900Z" fill="#6b4a2e"/><path d="M520 900L760 590H840L1080 900Z" fill="#6e2f2a"/>
        <path d="M0 900L620 590M1600 900L980 590" stroke="#3d1b12" stroke-width="10"/>
        ${D.map(([a, b]) => door(a, b, false) + door(a, b, true)).join('')}
        <g fill="#f2ede0"><ellipse cx="800" cy="130" rx="26" ry="18"/><ellipse cx="800" cy="214" rx="16" ry="11"/></g><rect x="798" y="88" width="4" height="26" fill="#a8843e"/>
        ${man({ x: 720, y: 905, h: 560, coat: true, hat: 'fedora', cig: true, pose: 'cane', cane: true })}`, '#cfc6b0');
    } },

    // 11. 빈 진상 페이지
    { cap: '발자국은 저택 앞에서 멎었다. 그날 밤의 기록은 위층 복도에서 시작한다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['두 발의 총성', '눈 위의 자국', '잠긴 문 너머', '한 장의 그림'].map((t, i) => { const x = 305 + i * 330; return `
          <g filter="url(#sb-cut)"><rect x="${x - 130}" y="190" width="260" height="340" rx="6" fill="#e6d9bd"/></g><rect x="${x - 114}" y="206" width="228" height="308" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" ${F} font-weight="700" font-size="130" fill="#c9b892">?</text>
          <text x="${x}" y="584" text-anchor="middle" ${F} font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
