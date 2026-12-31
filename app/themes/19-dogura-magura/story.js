// 〈도구라 마구라〉 시작 그림책 — 다이쇼 15년 가을, 후쿠오카 규슈 제국대학 정신병과. 이름 없는 각성, 두 박사와 구레 집안, 혼례 전날 새벽의 흙벽 창고, 두루마리, 그 밤의 해부실, 교수실, 남은 것들, 질문, 7호실, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 화자의 이름, 두루마리를 건넨 사람, 해부실에서 있었던 일, 오늘의 날짜는 그리지도 쓰지도 않는다.
// 수위(design/themes/19-dogura-magura.md 0절): 시신·환자의 모습은 그리지 않는다. 6호실은 칸막이와 목소리만, 두루마리는 형상 없는 색면만, 해부대는 비어 있다.
G.registerStory('19-dogura-magura', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, tie, HEAD } = K;
  const LIGHT = '#e9dfc8', CONC = '#56605f', CONC2 = '#3f4847', STONE = '#8d8a82', DOOR = '#46677a', DOOR2 = '#34505f', BRASS = '#b08d4a', MOON = '#f3e6c4';
  let seq = 0; const uid = (p) => `sb-dm-${p}${++seq}`;
  const f = (v) => +v.toFixed(1);
  const R = (seed, n, fn) => { const r = rnd(seed); return Array.from({ length: n }, (_, i) => fn(r, i)).join(''); };
  const stars = (n, seed, ymax) => R(seed, n, (r) => `<circle cx="${f(r() * 1600)}" cy="${f(130 + r() * ymax)}" r="${f(1.2 + r() * 1.8)}" fill="#fff7dd" opacity="${f(0.4 + r() * 0.5)}"/>`);
  const vig = (op = 0.8) => { const id = uid('v'); return `<radialGradient id="${id}" cx=".5" cy=".52" r=".72"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${op}"/></radialGradient><rect width="1600" height="900" fill="url(#${id})"/>`; };
  // 글자가 곡선을 따라 흐르는 소리(괘종)
  const hum = (d, text, size = 50, op = 0.85) => { const id = uid('p'); return `<path id="${id}" d="${d}" fill="none"/><text font-family="Gowun Batang" font-weight="700" font-size="${size}" fill="${MOON}" opacity="${op}" letter-spacing="3"><textPath href="#${id}">${text}</textPath></text>`; };
  const ripples = (x, y, rs, op = 0.3) => rs.map((r, i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${MOON}" stroke-width="3" opacity="${f(op * (1 - i / rs.length))}"/>`).join('');

  // ───────── 배경 건물: 곰솔, 붉은 벽돌 굴뚝, 청색 목조 본관, 콘크리트 병동 ─────────
  function pine(x, y, s, c, seed) {
    const r = rnd(seed), lean = (r() - 0.5) * 140 * s, H = 330 * s, tx = (t) => x + lean * t * t;
    let d = `<path d="M${f(x - 12 * s)} ${y}Q${f(x - 8 * s + lean * 0.2)} ${f(y - H * 0.55)} ${f(tx(1) - 4 * s)} ${f(y - H)}L${f(tx(1) + 5 * s)} ${f(y - H)}Q${f(x + 10 * s + lean * 0.25)} ${f(y - H * 0.5)} ${f(x + 14 * s)} ${y}Z"/>`;
    for (let k = 0; k < 5; k++) {
      const t = 0.42 + k * 0.13, by = y - H * t, bx = tx(t), dir = k % 2 ? 1 : -1;
      const cx = bx + dir * (34 + r() * 60) * s * (1.1 - t * 0.5), cy = by - (10 + r() * 15) * s, w = (60 + r() * 50) * s * (1.2 - t * 0.6), hh = (16 + r() * 8) * s;
      d += `<path d="M${f(bx)} ${f(by)}L${f(cx)} ${f(cy + hh * 0.3)}" stroke="${c}" stroke-width="${f(6 * s)}"/>`;
      d += `<path d="M${f(cx - w)} ${f(cy + hh * 0.4)}C${f(cx - w * 0.8)} ${f(cy - hh * 1.2)} ${f(cx + w * 0.8)} ${f(cy - hh * 1.4)} ${f(cx + w)} ${f(cy + hh * 0.4)}C${f(cx + w * 0.4)} ${f(cy + hh)} ${f(cx - w * 0.4)} ${f(cy + hh)} ${f(cx - w)} ${f(cy + hh * 0.4)}Z"/>`;
    }
    const cx0 = tx(1), cy0 = y - H;
    d += `<path d="M${f(cx0 - 80 * s)} ${f(cy0 + 10 * s)}C${f(cx0 - 60 * s)} ${f(cy0 - 30 * s)} ${f(cx0 + 60 * s)} ${f(cy0 - 34 * s)} ${f(cx0 + 84 * s)} ${f(cy0 + 10 * s)}C${f(cx0 + 30 * s)} ${f(cy0 + 22 * s)} ${f(cx0 - 30 * s)} ${f(cy0 + 22 * s)} ${f(cx0 - 80 * s)} ${f(cy0 + 10 * s)}Z"/>`;
    return `<g fill="${c}" filter="url(#sb-cut)">${d}</g>`;
  }
  const chimney = (x, top, base, w = 46) => `<g filter="url(#sb-cut)"><rect x="${x}" y="${top}" width="${w}" height="${base - top}" fill="#5a3326"/><rect x="${x - 6}" y="${top}" width="${w + 12}" height="14" fill="#43261d"/>
    ${Array.from({ length: Math.floor((base - top - 20) / 22) }, (_, i) => `<path d="M${x} ${top + 30 + i * 22}H${x + w}" stroke="#46281e" stroke-width="2"/>`).join('')}</g>`;
  function honkan(x, y, w) {
    const h = 240;
    let s = `<g filter="url(#sb-cut)"><path d="M${x - 24} ${y - h}L${x + 50} ${y - h - 74}L${x + w - 50} ${y - h - 74}L${x + w + 24} ${y - h}Z" fill="#1f2630"/><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#3a5363"/></g>`;
    for (let yy = y - h + 14; yy < y; yy += 14) s += `<path d="M${x} ${yy}H${x + w}" stroke="#2f4553" stroke-width="2"/>`;
    const n = Math.floor(w / 70);
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      const wx = x + 30 + i * ((w - 60) / n) + 10, wy = y - h + 30 + j * 116;
      s += `<rect x="${f(wx)}" y="${wy}" width="34" height="70" fill="#141b26" stroke="#a8a497" stroke-width="4"/><path d="M${f(wx)} ${wy + 35}H${f(wx + 34)}" stroke="#a8a497" stroke-width="3"/>`;
    }
    return s + `<g filter="url(#sb-cut)"><path d="M${x + w / 2 - 70} ${y - 92}L${x + w / 2} ${y - 128}L${x + w / 2 + 70} ${y - 92}Z" fill="#1f2630"/><rect x="${x + w / 2 - 50}" y="${y - 92}" width="100" height="92" fill="#2d4250"/><rect x="${x + w / 2 - 26}" y="${y - 74}" width="52" height="74" fill="#121820"/></g>`;
  }
  function ward(x, y, w) {
    const h = 120, n = 9;
    let s = `<g filter="url(#sb-cut)"><rect x="${x - 10}" y="${y - h - 14}" width="${w + 20}" height="16" fill="#2b3130"/><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#424a49"/></g>`;
    for (let i = 0; i < n; i++) {
      const wx = f(x + 30 + i * ((w - 60) / (n - 1)) - 13), on = i === n - 1;
      s += `<rect x="${wx}" y="${y - h + 26}" width="26" height="62" fill="${on ? '#f6c46a' : '#1c2222'}"/>${[1, 2].map((k) => `<rect x="${f(wx + k * 8.7 - 1.5)}" y="${y - h + 26}" width="3" height="62" fill="#111"/>`).join('')}`;
      if (on) s += `<circle cx="${f(wx + 13)}" cy="${y - h + 56}" r="110" fill="url(#sb-lamp)" opacity=".8"/>`;
    }
    return s;
  }

  // ───────── 사람: 걸터앉아 앞이마를 짚은 사람, 위에서 본 대자로 누운 사람, 외투 ─────────
  const sitter = (x, y, h) => `<g transform="translate(${x} ${y}) scale(${h})" fill="${INK}" filter="url(#sb-cut)">
      <path d="M-.07 -.36L.26 -.345Q.31 -.31.28 -.25L-.05 -.245Z"/><path d="M.2 -.3L.29 -.3L.27 -.03L.21 -.03Z"/><ellipse cx=".27" cy="-.014" rx=".058" ry=".018"/>
      <path d="M-.09 -.34C-.11 -.48-.09 -.6-.03 -.65L.09 -.65C.13 -.58.12 -.45.1 -.33Z"/><circle cx=".07" cy="-.73" r=".068"/>
      <g fill="none" stroke="${INK}" stroke-width=".05" stroke-linecap="round" stroke-linejoin="round"><path d="M.07 -.62L.2 -.53L.13 -.75"/><path d="M-.03 -.61L-.09 -.45L-.1 -.31"/></g></g>`;
  const sprawl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${INK}" filter="url(#sb-cut)">
      <path d="M-.14 -.33C-.15 -.2-.13 -.04-.11 .07L.11 .07C.13 -.04.15 -.2.14 -.33C.08 -.38-.08 -.38-.14 -.33Z"/><circle cy="-.445" r=".078"/><path d="M-.035 -.38L-.03 -.36L.03 -.36L.035 -.38Z"/>
      <g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><path d="M-.12 -.3L-.27 -.35L-.42 -.46" stroke-width=".078"/><path d="M.12 -.3L.27 -.34L.41 -.43" stroke-width=".078"/>
        <path d="M-.06 .04L-.16 .27L-.24 .48" stroke-width=".105"/><path d="M.06 .04L.15 .28L.26 .47" stroke-width=".105"/></g>
      <ellipse cx="-.46" cy="-.49" rx=".045" ry=".035" transform="rotate(-35 -.46 -.49)"/><ellipse cx=".45" cy="-.46" rx=".045" ry=".035" transform="rotate(30 .45 -.46)"/>
      <ellipse cx="-.26" cy=".52" rx=".04" ry=".06" transform="rotate(20 -.26 .52)"/><ellipse cx=".28" cy=".51" rx=".04" ry=".06" transform="rotate(-20 .28 .51)"/></g>`;
  const wear = (o, inner) => `<g transform="translate(${o.x} ${o.y}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" filter="url(#sb-cut)">${inner}</g>`;
  const COAT = '<path d="M-.13 -.8L-.17 -.24L.17 -.24L.13 -.8Z"/>';

  // ───────── 카메오(이 테마의 옆얼굴, 글자를 조금 크게) ─────────
  const P = {
    // 와카바야시: 넘겨 빗은 머리, 높은 깃, 흰 셔츠 앞섶
    waka: `<path d="${HEAD}"/><path d="M64 122C56 66 84 28 124 28C150 28 164 46 166 66C140 56 108 58 90 72C78 84 72 102 74 124Z"/><path d="M84 64C104 50 132 46 158 52M78 86C96 68 120 62 146 62" stroke="#6f675c" stroke-width="3" fill="none"/>
      <path d="M104 186L134 180L150 192L140 204L108 202Z" fill="${LIGHT}"/><path d="M134 204L154 200L174 240L146 240Z" fill="${LIGHT}"/><path d="M146 206L154 240" stroke="${INK}" stroke-width="5"/>`,
    // 마사키: 민머리, 둥근 안경, 엽궐련과 연기
    masaki: `<path d="${HEAD}"/><path d="M68 124C62 108 66 98 76 96C74 108 76 118 84 130Z"/><circle cx="150" cy="99" r="12" fill="none" stroke="${LIGHT}" stroke-width="3.5"/><path d="M138 99L102 102" stroke="${LIGHT}" stroke-width="2.5"/>
      <path d="M166 143L202 134L204 141L169 150Z"/><circle cx="203" cy="137" r="4" fill="#e0703a"/><path d="M200 128C210 110 188 98 196 80C202 66 186 56 190 40" stroke="${LIGHT}" stroke-width="3" fill="none" opacity=".75"/>
      <path d="M120 198L140 240M152 204L144 240" stroke="${LIGHT}" stroke-width="3"/>`,
    // 구레 이치로: 짧게 깎은 머리, 선 깃
    ichiro: `<path d="${HEAD}"/><path d="M64 124C58 72 84 36 120 34C146 34 160 46 164 64C150 58 134 58 120 62C102 68 90 84 84 102C80 110 80 118 82 126Z"/><path d="M88 202L136 192" stroke="${LIGHT}" stroke-width="3"/><path d="M90 228L144 218" stroke="${LIGHT}" stroke-width="2"/><circle cx="160" cy="232" r="5" fill="${GOLD}"/>`,
    // 구레 모요코: 신부의 시마다 머리, 산호 빗과 비취 구슬, 겹친 깃
    moyoko: `<path d="${HEAD}"/><path d="M62 134C48 72 84 30 126 32C152 34 168 54 166 76C142 66 112 70 96 88C86 100 80 118 80 136Z"/><ellipse cx="80" cy="108" rx="26" ry="34"/>
      <ellipse cx="50" cy="130" rx="30" ry="18" transform="rotate(-20 50 130)"/><ellipse cx="142" cy="42" rx="30" ry="16" transform="rotate(12 142 42)"/><path d="M70 34C76 6 120 0 132 22C124 34 104 30 96 40C88 44 76 44 70 34Z"/>
      <rect x="92" y="16" width="12" height="24" fill="${LIGHT}" transform="rotate(-12 98 28)"/><path d="M116 42Q134 26 154 38" stroke="${RED}" stroke-width="7" fill="none"/><path d="M68 24L94 34" stroke="${GOLD}" stroke-width="3"/><circle cx="66" cy="23" r="7" fill="#4f7d62"/>
      <path d="M100 194L146 240" stroke="${LIGHT}" stroke-width="6"/><path d="M114 190L160 240" stroke="${RED}" stroke-width="4"/>`,
    // 지요코: 둥근 쪽머리, 깃
    chiyoko: `<path d="${HEAD}"/><path d="M62 134C48 72 84 30 126 32C152 34 168 54 166 76C142 66 112 70 96 88C86 100 80 118 80 136Z"/><ellipse cx="80" cy="110" rx="20" ry="28"/>
      <ellipse cx="56" cy="128" rx="22" ry="15" transform="rotate(-15 56 128)"/><ellipse cx="100" cy="30" rx="34" ry="22"/><path d="M70 40Q100 52 132 40" stroke="#6b3030" stroke-width="6" fill="none"/>
      <path d="M100 194L146 240" stroke="${LIGHT}" stroke-width="6"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1, o = {}) {
    const rx = 92 * s, ry = 112 * s, id = uid('c'), nw = Math.max(190, name.length * 30 + 56);
    const face = o.blank
      ? `<rect x="${cx - rx}" y="${cy - ry}" width="${rx * 2}" height="${ry * 2}" fill="#2e2926"/><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})"><path d="${HEAD}" fill="none" stroke="${LIGHT}" stroke-width="3" stroke-dasharray="10 8" opacity=".6"/></g>
        <text x="${cx + 8}" y="${cy + 40}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${120 * s}" fill="${GOLD}">?</text>`
      : `<g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g>`;
    const mourn = o.mourn ? `<path d="M${cx - rx - 14} ${cy - ry * 0.28}L${cx - rx * 0.28} ${cy - ry - 14}L${cx - rx * 0.06} ${cy - ry - 2}L${cx - rx + 2} ${cy - ry * 0.04}Z" fill="#141010"/>` : '';
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e9dfc8"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#${id})">${face}</g>${mourn}
      <rect x="${cx - nw / 2}" y="${cy + ry + 24}" width="${nw}" height="48" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 58}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="29" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${cy + ry + 106 + i * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="25" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const qmark = (x, y, text, size = 38) => `<circle cx="${x}" cy="${y}" r="33" fill="${RED}"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    ${text.split('|').map((l, i) => `<text x="${x}" y="${y + 80 + i * (size + 4)}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${RED}">${l}</text>`).join('')}`;
  const dash = (d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;
  const sheet = (inner) => `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/><rect x="56" y="64" width="1488" height="772" fill="none" stroke="#b79c5e" stroke-width="2"/>${inner}`;

  // ───────── 7호실: 위에서 본 바닥(깨어남) ─────────
  function cellTop() {
    const X = 450, Y = 150, S = 700, T = 40, r = rnd(19);
    let dots = '';
    for (let i = 0; i < 260; i++) dots += `<circle cx="${f(X + r() * S)}" cy="${f(Y + r() * S)}" r="${f(1 + r() * 2.2)}" fill="${r() < 0.5 ? '#5d5b55' : '#c9c5ba'}" opacity=".7"/>`;
    const glass = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8fa2ae"/>${w > h ? [1, 2, 3, 4].map((k) => `<rect x="${x + k * w / 5 - 2}" y="${y}" width="4" height="${h}" fill="#1c2222"/>`).join('') : [1, 2, 3, 4].map((k) => `<rect x="${x}" y="${y + k * h / 5 - 2}" width="${w}" height="4" fill="#1c2222"/>`).join('')}`;
    return `<rect width="1600" height="900" fill="#0d0d10"/>
      <rect x="${X - T}" y="${Y - T}" width="${S + 2 * T}" height="${S + 2 * T}" fill="${CONC2}" filter="url(#sb-cut)"/>
      <rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="${STONE}"/>${dots}
      <path d="M${X + S / 2} ${Y}V${Y + S}M${X} ${Y + S / 2}H${X + S}" stroke="${BRASS}" stroke-width="4"/>
      ${glass(X + 480, Y - T, 120, T)}${glass(X + S, Y + 90, T, 120)}${glass(X + 480, Y + S, 120, T)}
      <rect x="${X + 110}" y="${Y + S}" width="100" height="${T}" fill="${DOOR}"/><rect x="${X + 30}" y="${Y + S}" width="46" height="${T / 2}" fill="#232323"/>
      <g filter="url(#sb-cut)"><rect x="${X + 8}" y="${Y + 100}" width="150" height="400" fill="#2b2b2d"/><rect x="${X + 16}" y="${Y + 108}" width="134" height="384" fill="#d9d6cc"/><rect x="${X + 26}" y="${Y + 420}" width="114" height="60" rx="12" fill="#efece4"/></g>
      <path d="M${X + 16} ${Y + 250}H${X + 150}M${X + 16} ${Y + 330}H${X + 150}" stroke="#bdb8ab" stroke-width="3"/>
      <circle cx="800" cy="540" r="440" fill="url(#sb-lamp)" opacity=".7"/>
      ${sprawl(800, 610, 400)}
      <path d="M800 0V292" stroke="#111" stroke-width="5"/><rect x="789" y="286" width="22" height="20" fill="#3a3a3a"/><ellipse cx="800" cy="326" rx="22" ry="27" fill="#fff1c8"/><circle cx="800" cy="326" r="90" fill="url(#sb-lamp)"/>
      <ellipse cx="834" cy="314" rx="6" ry="3.5" fill="#1b1512"/>
      ${vig(0.85)}
      ${ripples(1600, 900, [180, 300, 420, 540, 660], 0.4)}
      ${hum('M980 880C1180 830 1380 720 1580 540', '…………부우우――웅………', 54, 0.9)}`;
  }

  // ───────── 메이노하마 흙벽 창고 ─────────
  function kura(x, base, w, h, o = {}) {
    const top = base - h, low = base - h * 0.34, plaster = o.far ? '#8a877f' : '#b6b1a6', win = top + h * 0.2;
    let s = `<g filter="url(#sb-cut)"><rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${plaster}"/><rect x="${x}" y="${top + 6}" width="${w}" height="10" fill="${o.far ? '#77746c' : '#a39e92'}"/>
      <rect x="${x}" y="${low}" width="${w}" height="${base - low}" fill="#231f1c"/>${Array.from({ length: Math.floor(w / 22) }, (_, i) => `<path d="M${x + 11 + i * 22} ${low}V${base}" stroke="#151210" stroke-width="2"/>`).join('')}
      <path d="M${x - 28} ${top + 8}L${x + 12} ${top - 48}L${x + w - 12} ${top - 48}L${x + w + 28} ${top + 8}Z" fill="#34373c"/><rect x="${x - 4}" y="${top - 62}" width="${w + 8}" height="16" fill="#25282c"/>
      <path d="M${x - 4} ${top - 62}l-18 -16 6 32zM${x + w + 4} ${top - 62}l18 -16 -6 32z" fill="#25282c"/>
      <rect x="${x + w * 0.5 - 26}" y="${win}" width="52" height="52" fill="${o.lit ? '#ffcf80' : '#151515'}"/>
      <rect x="${x + w * 0.5 + 28}" y="${win - 4}" width="28" height="60" fill="#5f8a78"/><rect x="${x + w * 0.5 - 30}" y="${win - 6}" width="60" height="6" fill="#4a4440"/></g>`;
    if (!o.far) s += `<g filter="url(#sb-cut)"><rect x="${x + w * 0.5 - 44}" y="${low + 18}" width="88" height="${base - low - 18}" fill="#3a2e24"/><rect x="${x + w * 0.5 - 52}" y="${low + 10}" width="104" height="10" fill="#1a1512"/></g>`;
    if (o.lit) s += `<circle cx="${x + w * 0.5}" cy="${win + 26}" r="170" fill="url(#sb-lamp)" opacity=".85"/>`;
    return s;
  }
  const lantern = (x, y) => `<path d="M${x} ${y - 44}V${y - 30}" stroke="${INK}" stroke-width="3"/>
    <rect x="${x - 11}" y="${y - 34}" width="22" height="6" fill="#222"/><ellipse cx="${x}" cy="${y}" rx="20" ry="28" fill="#f0a050"/><path d="M${x - 19} ${y - 9}H${x + 19}M${x - 19} ${y + 9}H${x + 19}" stroke="#c0702a" stroke-width="2"/><rect x="${x - 11}" y="${y + 26}" width="22" height="6" fill="#222"/>`;

  // ───────── 두루마리(형상 없는 색면 여섯) ─────────
  function scroll() {
    const cyf = (x) => 610 - (x - 160) * 0.2 + 26 * Math.sin((x - 160) / 170), hh = (x) => 120 * (1 - ((x - 160) / 1440) * 0.72);
    const quad = (a, b) => `M${f(a)} ${f(cyf(a) - hh(a))}L${f(b)} ${f(cyf(b) - hh(b))}L${f(b)} ${f(cyf(b) + hh(b))}L${f(a)} ${f(cyf(a) + hh(a))}Z`;
    const clip = (a, b, inner) => { const id = uid('k'); return `<clipPath id="${id}"><path d="${quad(a, b)}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
    const COL = ['#efe7dc', '#d8c3d4', '#8a6a94', '#2c3546', '#6a4e36', '#d6c9ab'];
    const B = [420, 560, 690, 810, 920, 1020, 1110];
    let band = `<path d="${quad(170, 300)}" fill="#3a2638"/>` + clip(170, 300, R(23, 40, (r) => `<circle cx="${f(170 + r() * 130)}" cy="${f(470 + r() * 280)}" r="${f(3 + r() * 4)}" fill="${GOLD}" opacity=".8"/>`));
    band += `<path d="${quad(300, 420)}" fill="#2e1f2e"/>` + clip(300, 420, [0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M290 ${430 + k * 40}q20 -16 40 0t40 0t40 0t40 0" stroke="${GOLD}" stroke-width="3" fill="none"/>`).join(''));
    for (let i = 0; i < 6; i++) {
      const a = B[i], b = B[i + 1], m = (a + b) / 2;
      band += `<path d="${quad(a, b)}" fill="#e6dcc6"/>` + clip(a, b, `<ellipse cx="${f(m)}" cy="${f(cyf(m))}" rx="${f((b - a) * 0.36)}" ry="${f(hh(m) * 0.62)}" fill="${COL[i]}" filter="url(#sb-dm-blur)"/>`);
    }
    band += `<path d="${quad(1110, 1220)}" fill="#e8dfc8"/>` + clip(1110, 1220, Array.from({ length: 7 }, (_, c) => Array.from({ length: 14 }, (_, k) => `<rect x="${1122 + c * 14}" y="${f(cyf(1122 + c * 14) - hh(1122 + c * 14) + 14 + k * 14)}" width="3" height="8" fill="${INK}" opacity=".5"/>`).join('')).join(''));
    for (let a = 1220; a < 1640; a += 60) band += `<path d="${quad(a, a + 62)}" fill="#f1ebde" opacity="${f(1 - (a - 1220) / 520)}"/>`;
    band += [170, 300, ...B, 1220].map((x) => `<path d="M${f(x)} ${f(cyf(x) - hh(x))}V${f(cyf(x) + hh(x))}" stroke="#9c8f78" stroke-width="2"/>`).join('');
    const ry = cyf(160) - hh(160) - 24;
    return `<filter id="sb-dm-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
      <g filter="url(#sb-cut)">${band}</g>
      <g filter="url(#sb-cut)"><rect x="146" y="${f(ry)}" width="28" height="${f(hh(160) * 2 + 48)}" rx="6" fill="#4f7d62"/><rect x="152" y="${f(ry)}" width="6" height="${f(hh(160) * 2 + 48)}" fill="#3e6650"/><rect x="164" y="${f(ry)}" width="4" height="${f(hh(160) * 2 + 48)}" fill="#6a9a7e"/></g>`;
  }

  // ───────── 해부실 ─────────
  function autopsy() {
    const lamp = (x) => `<path d="M${x} 210V300" stroke="#111" stroke-width="4"/><path d="M${x - 34} 330L${x - 14} 300H${x + 14}L${x + 34} 330Z" fill="#2b2b2d"/><ellipse cx="${x}" cy="333" rx="15" ry="8" fill="#fff1c8"/>`;
    const cone = (x) => `<path d="M${x - 34} 330L${x - 170} 590H${x + 170}L${x + 34} 330Z" fill="#ffe3a0" opacity=".13"/>`;
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>
      <pattern id="sb-dm-tile" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#d4d2ca"/><path d="M0 39H40M39 0V40" stroke="#b7b4aa" stroke-width="2"/></pattern>
      <g filter="url(#sb-cut)"><rect x="110" y="140" width="1380" height="650" fill="#262a30"/></g>
      <rect x="140" y="210" width="1320" height="540" fill="url(#sb-dm-tile)"/><rect x="140" y="740" width="1320" height="40" fill="#6d6d69"/>
      <g filter="url(#sb-cut)"><rect x="1230" y="250" width="170" height="220" fill="#1c1f24"/>${Array.from({ length: 11 }, (_, i) => `<rect x="1244" y="${262 + i * 18}" width="142" height="5" fill="#8fa6c8"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><rect x="180" y="320" width="250" height="10" fill="#4a3a2a"/>${['#b03030', '#2f4f9a', '#6a3f8a', '#b03030', '#2f4f9a'].map((c, i) => `<path d="M${200 + i * 46} 320v-44q0 -10 8 -14v-14h12v14q8 4 8 14v44z" fill="${c}"/>`).join('')}</g>
      <rect x="140" y="210" width="1320" height="570" fill="#0b0d16" opacity=".45"/>
      <rect x="110" y="140" width="1380" height="70" fill="#1c1f24"/>
      <path d="M770 140L800 178L830 140H846L808 188V210H792V188L754 140Z" fill="#000"/>
      <circle cx="792" cy="162" r="5.5" fill="none" stroke="#cfd8e0" stroke-width="2"/><circle cx="808" cy="162" r="5.5" fill="none" stroke="#cfd8e0" stroke-width="2"/><path d="M797.5 162h5" stroke="#cfd8e0" stroke-width="1.5"/>
      ${[540, 690, 910, 1060].map(cone).join('')}${[540, 690, 910, 1060].map(lamp).join('')}
      <g filter="url(#sb-cut)"><rect x="210" y="650" width="10" height="90" fill="#2b2b2d"/><rect x="330" y="650" width="10" height="90" fill="#2b2b2d"/><rect x="196" y="560" width="158" height="92" rx="8" fill="#9ea1a2"/><rect x="190" y="552" width="170" height="14" rx="5" fill="#c2c5c6"/></g>
      <path d="M262 548C250 520 284 506 270 480M300 548C312 524 290 506 304 486" stroke="#e6e8ea" stroke-width="5" fill="none" opacity=".45"/>
      <text x="290" y="456" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${MOON}" opacity=".75">쉬이――잉</text>
      <g filter="url(#sb-cut)"><ellipse cx="800" cy="584" rx="262" ry="30" fill="#a9a08a"/><ellipse cx="800" cy="566" rx="262" ry="30" fill="#ddd6c4"/><ellipse cx="800" cy="566" rx="16" ry="5" fill="#7a7466"/><path d="M724 598L704 740H896L876 598Z" fill="#b9b09a"/></g>
      <g filter="url(#sb-cut)"><rect x="1130" y="640" width="12" height="100" fill="#3a2e24"/><rect x="1360" y="640" width="12" height="100" fill="#3a2e24"/><rect x="1114" y="580" width="276" height="64" fill="#b8a47e"/>
        <path d="M1104 566Q1250 548 1400 566L1408 650Q1370 640 1340 656Q1300 642 1250 658Q1200 642 1160 656Q1130 642 1098 652Z" fill="#e9e4d8"/><path d="M1160 566L1150 650M1250 560V656M1340 566L1346 652" stroke="#c9c2b0" stroke-width="3"/></g>
      ${vig(0.6)}`;
  }

  // ───────── 교수실(아침) ─────────
  function profRoom() {
    const W = [420, 640, 880, 1180];
    return `<rect width="1600" height="900" fill="#ddd3b8"/>
      <rect y="700" width="1600" height="200" fill="#7a6550"/>${[732, 772, 822, 882].map((y) => `<path d="M0 ${y}H1600" stroke="#5e4d3d" stroke-width="3"/>`).join('')}<rect y="690" width="1600" height="16" fill="#5a4130"/>
      ${W.map((x) => `<g filter="url(#sb-cut)"><rect x="${x - 8}" y="172" width="136" height="396" fill="#e2ded2"/><rect x="${x}" y="180" width="120" height="380" fill="#d6e6f0"/><path d="M${x} 370H${x + 120}M${x + 60} 180V560" stroke="#e2ded2" stroke-width="8"/></g>`).join('')}
      ${W.map((x) => `<path d="M${x} 560H${x + 120}L${x - 40} 900H${x - 220}Z" fill="#fff6e0" opacity=".35"/>`).join('')}
      <g filter="url(#sb-cut)"><rect x="60" y="250" width="280" height="450" fill="#5a4130"/><rect x="74" y="264" width="252" height="422" fill="#b9c4c2"/>
        ${[380, 500, 620].map((y) => `<rect x="74" y="${y}" width="252" height="8" fill="#5a4130"/>`).join('')}
        ${[[110, 380], [180, 380], [250, 380], [130, 500], [210, 500], [290, 500], [110, 620], [200, 620], [280, 620]].map(([x, y]) => `<rect x="${x - 22}" y="${y - 70}" width="44" height="70" rx="10" fill="#d0c9b4" opacity=".9"/><path d="M${x - 26} ${y - 74}Q${x} ${y - 90} ${x + 26} ${y - 74}L${x + 24} ${y - 40}L${x - 24} ${y - 40}Z" fill="#ece6d6"/>`).join('')}
        <rect x="74" y="264" width="252" height="422" fill="#e9f1f3" opacity=".18"/></g>
      <g filter="url(#sb-cut)"><path d="M440 592H980L1012 620H408Z" fill="#3e5a3c"/><rect x="408" y="620" width="604" height="22" fill="#4a3524"/><rect x="424" y="642" width="18" height="60" fill="#4a3524"/><rect x="978" y="642" width="18" height="60" fill="#4a3524"/></g>
      <g filter="url(#sb-cut)"><path d="M520 596Q510 566 540 560Q560 548 580 560Q610 566 600 596Z" fill="#3d5a8a"/><path d="M552 560l-10 -16 16 8 16 -8 -10 16z" fill="#2e4670"/>
        <rect x="660" y="548" width="26" height="46" rx="5" fill="#7a5a2a" opacity=".85"/><rect x="666" y="536" width="14" height="14" fill="#5a4120"/>
        <ellipse cx="900" cy="578" rx="26" ry="20" fill="#a8322a"/><circle cx="900" cy="556" r="15" fill="#a8322a"/><circle cx="902" cy="556" r="7" fill="#c9a64a"/></g>
      <path d="M914 566L950 560" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round"/><circle cx="951" cy="560" r="3.5" fill="#e0703a"/>
      <path d="M952 552C966 520 940 500 956 470C972 440 948 410 966 380C980 352 960 320 974 290" stroke="#9a978e" stroke-width="4" fill="none" opacity=".75"/>
      <g filter="url(#sb-cut)" fill="#3b2a1c"><path d="M1030 530Q1030 470 1080 470Q1130 470 1130 530L1124 620H1036Z"/><rect x="1020" y="610" width="120" height="26" rx="8"/><rect x="1074" y="636" width="12" height="50"/><path d="M1040 700L1080 684L1120 700Z"/></g>
      ${person({ kind: 'man', x: 1240, y: 712, h: 520, acc: 'hair', flip: true })}${wear({ x: 1240, y: 712, h: 520, flip: true }, COAT)}
      <g filter="url(#sb-cut)"><rect x="1400" y="580" width="150" height="122" rx="14" fill="#2b2b2d"/><rect x="1418" y="600" width="114" height="40" rx="6" fill="#1c1c1e"/><rect x="1466" y="470" width="18" height="112" fill="#2b2b2d"/></g>
      <g filter="url(#sb-cut)"><circle cx="1475" cy="400" r="44" fill="#2b2b2d"/><circle cx="1475" cy="400" r="36" fill="#f3efe4"/></g><path d="M1475 400L1456 414M1475 400L1442 410" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <g filter="url(#sb-cut)"><rect x="1420" y="200" width="110" height="140" fill="#1e1c1a"/><rect x="1432" y="212" width="86" height="116" fill="#cfc6b0"/><path d="M1446 328C1446 300 1456 290 1468 286C1460 276 1458 260 1466 250C1474 240 1490 242 1494 256C1498 266 1494 278 1486 286C1500 290 1508 302 1508 328Z" fill="${INK}"/></g>`;
  }

  // ───────── 7호실 단면(탐정 장) ─────────
  function cellSide() {
    return `<rect width="1600" height="900" fill="#0e1018"/>
      <g filter="url(#sb-cut)"><rect x="50" y="146" width="1500" height="640" fill="#2b3130"/></g>
      <rect x="64" y="172" width="266" height="570" fill="#232828"/><circle cx="205" cy="560" r="170" fill="url(#sb-lamp)" opacity=".22"/>
      <g filter="url(#sb-cut)"><path d="M112 722V486L200 470V730Z" fill="#a9a497" opacity=".92"/><path d="M200 470L298 486V722L200 730Z" fill="#c4bfb2" opacity=".92"/>
        <path d="M112 486L200 470L298 486M112 722L200 730L298 722M112 486V742M200 470V742M298 486V742" stroke="#4a3a2a" stroke-width="6" fill="none"/></g>
      <rect x="392" y="172" width="1086" height="570" fill="${CONC}"/>${[260, 360, 460, 560, 660].map((y) => `<path d="M392 ${y}H1478" stroke="#4d5655" stroke-width="2"/>`).join('')}
      <rect x="392" y="172" width="1086" height="28" fill="#bdbab0"/>
      <rect x="64" y="740" width="1414" height="24" fill="${STONE}"/><path d="M500 740v24M935 740v24M1370 740v24" stroke="${BRASS}" stroke-width="3"/>
      <rect x="330" y="160" width="62" height="604" fill="${CONC2}"/>
      <g filter="url(#sb-cut)"><rect x="1080" y="270" width="124" height="260" fill="#7f93a6"/>${[1, 2, 3].map((k) => `<rect x="${1080 + k * 31 - 2}" y="270" width="5" height="260" fill="#1c2222"/>`).join('')}<rect x="1072" y="530" width="140" height="10" fill="#3f4847"/></g>
      <g filter="url(#sb-cut)"><rect x="1294" y="414" width="132" height="328" fill="${DOOR2}"/><rect x="1304" y="424" width="112" height="318" fill="${DOOR}"/><rect x="1236" y="706" width="44" height="36" fill="#1a1a1a"/></g>
      <circle cx="980" cy="350" r="430" fill="url(#sb-lamp)" opacity=".8"/>
      <g filter="url(#sb-cut)"><rect x="402" y="560" width="12" height="182" fill="#2b2b2d"/><rect x="746" y="600" width="12" height="142" fill="#2b2b2d"/><rect x="402" y="636" width="356" height="16" fill="#2b2b2d"/><rect x="414" y="612" width="332" height="26" fill="#e4e2da"/><rect x="420" y="596" width="70" height="20" rx="8" fill="#efece4"/><rect x="420" y="652" width="12" height="90" fill="#2b2b2d"/><rect x="726" y="652" width="12" height="90" fill="#2b2b2d"/></g>
      ${sitter(660, 742, 380)}
      <path d="M980 200V300" stroke="#111" stroke-width="4"/><rect x="971" y="296" width="18" height="16" fill="#3a3a3a"/><ellipse cx="980" cy="330" rx="19" ry="24" fill="#fff1c8"/><circle cx="980" cy="330" r="80" fill="url(#sb-lamp)"/>
      <text x="230" y="350" text-anchor="middle" font-family="Nanum Pen Script" font-size="54" fill="${LIGHT}" transform="rotate(-6 230 350)">오라버니……</text>
      <g stroke="${LIGHT}" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M398 470l22 -10M398 486l26 0M398 502l22 10"/><path d="M398 540l22 -10M398 556l26 0M398 572l22 10"/></g>
      <text x="470" y="526" font-family="Nanum Pen Script" font-size="40" fill="${LIGHT}" opacity=".85">똑, 똑</text>
      ${hum('M1222 400C1300 368 1420 358 1540 368', '부웅…… 부웅……', 40, 0.8)}
      ${vig(0.55)}`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳 — 소나무 숲 속의 정신병과 본관과 병동, 불 켜진 창 하나
    { cap: '낯선 병실 바닥에서 눈을 떴다. 아무리 애를 써도 내 이름이 떠오르지 않았다.', dark: true, svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${stars(46, 7, 300)}
        <circle cx="1250" cy="210" r="170" fill="url(#sb-lamp)" opacity=".22"/><path d="M1250 160a52 52 0 1 0 36 90a44 44 0 1 1 -36 -90z" fill="${MOON}"/>
        <path d="M1110 262q50 -30 120 -10q60 -30 130 -2q40 2 70 22H1100z" fill="#24304d"/><path d="M1180 196q40 -18 90 -4q30 -10 60 4z" fill="#24304d" opacity=".85"/>
        <rect y="470" width="1600" height="90" fill="#16203a"/>${R(5, 14, (r, i) => `<rect x="${f(1150 + r() * 200)}" y="${f(480 + i * 4.5)}" width="${f(20 + r() * 60)}" height="2.5" fill="${MOON}" opacity="${f(0.5 - i * 0.03)}"/>`)}
        <path d="M0 540C160 500 300 490 460 512C640 536 800 508 980 520C1200 534 1400 500 1600 516V600H0Z" fill="#0f1620"/>
        ${pine(760, 640, 0.75, '#121b18', 3)}${pine(1490, 650, 0.8, '#121b18', 5)}${pine(110, 620, 0.7, '#121b18', 9)}
        ${chimney(296, 150, 600)}${chimney(392, 200, 600)}
        <path d="M319 150C330 110 380 96 400 60C420 30 470 20 520 30" stroke="#2c3550" stroke-width="16" fill="none" opacity=".55" stroke-linecap="round"/>
        ${honkan(170, 640, 540)}
        <g filter="url(#sb-cut)"><rect x="706" y="598" width="150" height="12" fill="#232a2a"/>${[720, 770, 820].map((x) => `<rect x="${x}" y="608" width="7" height="50" fill="#2b3232"/>`).join('')}</g>
        ${ward(850, 660, 560)}
        <path d="M0 650L1600 660V900H0Z" fill="#101512"/><path d="M760 900C800 800 840 720 900 664H960C930 730 920 800 940 900Z" fill="#232927"/>
        ${pine(70, 900, 1.55, '#080c0a', 7)}${pine(1540, 900, 1.45, '#080c0a', 11)}`) },

    // 2. 깨어남 — 맨 전구 아래 대자로 누운 나, 복도 끝에서 밀려오는 괘종 소리
    { cap: '“…………부우우――웅………” 1926년 가을, 후쿠오카의 대학 병원에 종소리가 울렸다.', dark: true, sfx: 'thud', svg: () => page(cellTop(), '#0d0d10') },

    // 3. 사람들(1) — 두 박사와 이름 없는 나
    { cap: '내 앞에 선 와카바야시 교수는 내 이름을 알면서도 가르쳐 주지 않았다.', people: [['와카바야시', '내 앞에 선 법의학 교수'], ['마사키', '한 달 전 죽었다는 정신의학 교수']], svg: () => page(sheet(`
        ${tie(330, 330, 1270, 330, '?', true, RED)}${tie(330, 330, 800, 520, '?', true, RED)}
        <text x="800" y="290" text-anchor="middle" font-family="Nanum Pen Script" font-size="38" fill="${RED}">친구일까, 맞수일까?</text>
        ${cam(330, 330, 'waka', '와카바야시 교타로', '법의학 교수이자|의학부장')}
        ${cam(1270, 330, 'masaki', '마사키 게이시', '정신병과 교수.|한 달 전에 죽었다는데…')}
        ${cam(800, 520, null, '이름 없는 나', '7호실에서 깨어났다', 1, { blank: true })}
        ${dash('M565 448V610')}${qmark(540, 645, '법의학 교수가|왜 나를 찾아왔을까?', 36)}`)) },

    // 4. 사람들(2) — 메이노하마의 구레 집안
    { cap: '이치로와 모요코는 혼례를 앞두고 있었다.', people: [['구레 이치로', '혼례 전날 신부 곁에 있던 청년'], ['모요코', '이치로의 사촌이자 약혼녀'], ['지요코', '두 해 전 숨진 이치로의 어머니']], svg: () => page(sheet(`
        ${tie(330, 340, 800, 340, '모자')}${tie(800, 340, 1270, 340, '정혼')}
        ${cam(330, 340, 'chiyoko', '지요코', '이치로의 어머니.|두 해 전 숨진 채 발견')}
        ${cam(800, 340, 'ichiro', '구레 이치로', '혼례 전날 밤|신부 곁에 있던 청년')}
        ${cam(1270, 340, 'moyoko', '구레 모요코', '이치로의 사촌 누이.|혼례를 앞둔 신부')}
        ${dash('M800 612V694')}${qmark(800, 728, '그 청년은 지금 어디에?')}`)) },

    // 5. 그날(1) — 가랑비 내리는 새벽, 3번 흙벽 창고의 촛불 창과 사다리, 등불 든 사람들
    { cap: '그해 4월, 혼례 전날 새벽. 신부 모요코가 흙벽 창고에 쓰러져 있었다고 한다.', dark: true, sfx: 'thud', svg: () => page(`
        <linearGradient id="sb-dm-rain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151b29"/><stop offset=".6" stop-color="#36405a"/><stop offset="1" stop-color="#5d6478"/></linearGradient>
        <rect width="1600" height="900" fill="url(#sb-dm-rain)"/>
        <path d="M0 520C200 430 420 420 600 470S1000 500 1600 440V660H0Z" fill="#20283a"/>
        <g fill="#161c28" filter="url(#sb-cut)"><rect x="300" y="430" width="70" height="30"/><path d="M270 436Q335 404 400 436L392 442Q335 418 278 442Z"/></g>
        <g filter="url(#sb-cut)"><path d="M30 650L120 516H430L520 650Z" fill="#2a2622"/><rect x="70" y="610" width="410" height="60" fill="#1d1a18"/></g>
        ${kura(560, 650, 180, 200, { far: true })}${kura(790, 664, 200, 236, { far: true })}
        <rect y="640" width="1600" height="260" fill="#171a1f"/>
        ${kura(1060, 760, 330, 420, { lit: true })}
        <g filter="url(#sb-cut)" stroke="#4a3a2a" stroke-width="9" fill="none"><path d="M1168 762L1206 470M1214 762L1246 470"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const t = k / 8 + 0.06; return `<path d="M${f(1168 + 38 * t)} ${f(762 - 292 * t)}L${f(1214 + 32 * t)} ${f(762 - 292 * t)}"/>`; }).join('')}</g>
        ${person({ kind: 'man', x: 1214, y: 652, h: 200, pose: 'reach', acc: 'cap' })}
        <ellipse cx="1225" cy="836" rx="140" ry="14" fill="#ffcf80" opacity=".22"/>
        <circle cx="330" cy="700" r="230" fill="url(#sb-lamp)" opacity=".5"/><ellipse cx="320" cy="826" rx="200" ry="22" fill="#f0a050" opacity=".18"/>
        ${person({ kind: 'man', x: 230, y: 826, h: 250, pose: 'point' })}<path d="M315 660L360 640" stroke="${INK}" stroke-width="4"/>
        ${person({ kind: 'woman', x: 410, y: 820, h: 230, acc: 'shawl', pose: 'point' })}<path d="M488 668L530 650" stroke="${INK}" stroke-width="4"/>
        <circle cx="362" cy="690" r="90" fill="url(#sb-lamp)" opacity=".6"/><circle cx="532" cy="700" r="90" fill="url(#sb-lamp)" opacity=".6"/>${lantern(362, 690)}${lantern(532, 700)}
        <g stroke="#c9d3e0" stroke-width="1.6" opacity=".28">${R(31, 150, (r) => { const x = r() * 1700, y = r() * 900; return `<path d="M${f(x)} ${f(y)}l-10 40"/>`; })}</g>`) },

    // 6. 그날(2) — 형상 없는 색면 여섯과 끝없이 이어지는 흰 종이
    { cap: '이치로의 어머니 지요코는 두 해 전에 숨졌다. 두 여인의 기록에 같은 두루마리가 등장한다.', dark: true, svg: () => page(`
        <radialGradient id="sb-dm-dream" cx=".55" cy=".6" r=".8"><stop offset="0" stop-color="#3a2a40"/><stop offset="1" stop-color="#100b14"/></radialGradient>
        <rect width="1600" height="900" fill="url(#sb-dm-dream)"/><circle cx="760" cy="540" r="560" fill="url(#sb-lamp)" opacity=".16"/>
        ${R(41, 26, (r) => `<rect x="${f(900 + r() * 700)}" y="${f(200 + r() * 600)}" width="${f(8 + r() * 14)}" height="${f(5 + r() * 8)}" fill="${LIGHT}" opacity="${f(0.15 + r() * 0.35)}" transform="rotate(${f(r() * 90)} 0 0)"/>`)}
        ${scroll()}
        <g filter="url(#sb-cut)" transform="rotate(-14 300 800)"><rect x="220" y="770" width="170" height="64" fill="#d9c39a"/><rect x="226" y="776" width="158" height="52" fill="#c4ad84"/></g>
        <g filter="url(#sb-cut)"><path d="M420 840C460 790 540 800 600 770C640 790 700 780 740 812C700 840 620 830 560 860C510 850 460 860 420 840Z" fill="#c99a2e"/><path d="M470 836C520 812 580 818 640 800" stroke="#a8801f" stroke-width="3" fill="none"/></g>`, '#100b14') },

    // 7. 그날(3) — 같은 밤 대학의 해부실, 빈 대리석 대와 흰 비단 덮인 관, 천장의 구멍
    { cap: '그날 밤, 신부를 대학 해부실로 옮겼다고 기록은 전한다.', dark: true, svg: () => page(autopsy()) },

    // 8. 수상한 움직임 — 죽었다는 박사의 교수실, 빈 회전의자 위 엽궐련 연기, 말없이 지켜보는 와카바야시
    { cap: '한 달 전 죽었다는 마사키 박사의 교수실. 와카바야시는 말없이 나를 지켜본다.', svg: () => page(profRoom(), '#ddd3b8') },

    // 9. 남은 것들 — 이름 칸 없는 표찰, 가려 둔 거울, 끈 색이 다른 원고
    { cap: '병동과 본관 곳곳엔, 이상한 것들이 남아 있었다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/>
        ${[[330, 430, 'plate'], [800, 430, 'mirror'], [1270, 430, 'papers']].map(([x, y, k]) => { const id = uid('lens'); return `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#${id})">${k === 'plate' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${CONC}"/>${[-160, -110, -60, -10, 40, 90, 140].map((d) => `<path d="M${x - 200} ${y + d}H${x + 200}" stroke="#4d5655" stroke-width="3"/>`).join('')}
              <g transform="rotate(-3 ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 160}" y="${y - 84}" width="320" height="168" fill="#e4e2da"/><circle cx="${x - 140}" cy="${y - 66}" r="5" fill="#777"/><circle cx="${x + 140}" cy="${y - 66}" r="5" fill="#777"/>
                <text x="${x}" y="${y - 20}" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${INK}">정신과 동 제1병동</text><text x="${x}" y="${y + 52}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="58" fill="${INK}">제7호실</text></g>`
            : k === 'mirror' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#e9e7e1"/>${[-150, -100, -50, 0, 50, 100, 150].map((d) => `<path d="M${x - 200} ${y + d}H${x + 200}M${x + d} ${y - 200}V${y + 200}" stroke="#cfccc3" stroke-width="2"/>`).join('')}
              <g filter="url(#sb-cut)"><rect x="${x - 92}" y="${y - 176}" width="184" height="380" fill="#5a4330"/><rect x="${x - 76}" y="${y - 160}" width="152" height="350" fill="#c9d2d6"/></g>
              <g filter="url(#sb-cut)"><path d="M${x - 150} ${y - 182}H${x + 150}L${x + 140} ${y - 60}L${x + 104} ${y - 64}L${x + 112} ${y + 70}Q${x + 60} ${y + 96} ${x + 20} ${y + 74}Q${x - 30} ${y + 104} ${x - 80} ${y + 70}L${x - 108} ${y + 84}L${x - 104} ${y - 64}L${x - 140} ${y - 60}Z" fill="#2e3f66"/>
                ${R(53, 22, (r) => `<circle cx="${f(x - 90 + r() * 180)}" cy="${f(y - 160 + r() * 220)}" r="${f(5 + r() * 4)}" fill="none" stroke="#e9e4d8" stroke-width="3"/>`)}<path d="M${x - 30} ${y - 182}L${x} ${y - 120}L${x + 30} ${y - 182}" stroke="#e9e4d8" stroke-width="6" fill="none"/></g>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#3e5a3c"/>
              ${[['#f4f1ea', -9, -26, 30], ['#2f4f9a', 6, 20, 14], ['#c9a24f', -4, -14, 0], ['#1b1512', 7, 16, -14], ['#b03030', -2, 0, -30]].map(([c, rot, dx, dy]) => `<g transform="translate(${x + dx} ${y + dy}) rotate(${rot})" filter="url(#sb-cut)"><rect x="-120" y="-140" width="240" height="290" fill="#efe8d6"/><path d="M0 -140V150M-120 10H120" stroke="${c}" stroke-width="7"/>${c === '#f4f1ea' ? '<path d="M-3 -140V150M3 -140V150" stroke="#b9b2a0" stroke-width="1.5"/>' : ''}</g>`).join('')}
              <g transform="translate(${x} ${y - 30}) rotate(-2)"><rect x="-96" y="-82" width="192" height="58" fill="#efe8d6"/><text y="-40" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="34" fill="${INK}">도구라 마구라</text></g>`}</g>`; }).join('')}
        <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="330" y="722">병실 문 앞의 표찰</text><text x="800" y="722">유카타로 가려 둔 거울</text><text x="1270" y="722">끈 색이 다른 원고 다섯 권</text></g>`, '#e6d9bd') },

    // 10. 물음표 — 7호실 문과 네 가지 질문
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="710" y="320" width="180" height="240" fill="${DOOR2}"/><rect x="720" y="330" width="160" height="230" fill="${DOOR}"/><rect x="760" y="356" width="80" height="26" fill="#e4e2da"/><rect x="664" y="530" width="34" height="30" fill="#1a1a1a"/><rect x="640" y="560" width="320" height="10" fill="#3f4847"/></g>
        <rect x="720" y="588" width="160" height="44" rx="4" fill="${INK}"/><text x="800" y="620" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">7호실</text>
        ${[[300, 230, '나는|누구일까?', -4], [1300, 230, '벽 너머의 목소리는|누구를 부를까?', 3], [300, 650, '두루마리 속|그림은 무엇일까?', 2], [1300, 650, '마사키 박사는|정말 죽었을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 200}" y="${y - 100}" width="400" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 11. 탐정 — 이름 없는 나, 7호실 침대 끝에서. 벽 너머 목소리와 복도의 종소리
    { cap: '여기는 7호실. 벽 너머 소리에 귀를 기울인다. 내 이름도 어딘가에 적혀 있을까?', dark: true, svg: () => page(cellSide(), '#0e1018') },

    // 12. 빈 진상 페이지 — 네 장(이름 없는 새벽, 남향 창의 아침, 4월의 두 밤, 만월의 밤)
    { cap: '이름이 없는 내게 네 장의 기록이 남았다. 처음 눈을 뜬 순간으로 돌아간다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['이름 없는 새벽', '남향 창의 아침', '4월의 두 밤', '만월의 밤'].map((t, i) => { const x = 290 + i * 340; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="572" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
