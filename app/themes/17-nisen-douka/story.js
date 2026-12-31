// 〈2전 동화〉 시작 그림책 — 다이쇼 11년(1922) 봄 도쿄. 시바구 전기 공장의 급료일, 신문기자라던 신사와 사라진 5만 엔, 이레 뒤 여관 앞, 몇 주 뒤 변두리 게다 가게 2층의 조금 가벼운 2전 동화. 남은 흔적·질문·첫 할 일, 그리고 빈 진상 페이지 넷.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 스포일러 금지: 암호의 내용, 동전을 꾸민 사람, 돈을 들고 나간 방법, 돈이 있는 곳은 그리지 않는다.
G.registerStory('17-nisen-douka', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, HEAD } = K;
  const LIGHT = '#e9dfc8', COPPER = '#9a6440', COPPERD = '#5e3a22', PLASTER = '#ddd3bd', OAK = '#7b5634', OAKD = '#4f3524', LINO = '#6b4a3a',
    MUD = '#b8a07a', KRAFT = '#b08a5a', NEWS = '#d8d1bd', ROOF = '#2c2c34', SASH = '#5e4128', GLASS = '#a9bccb', OBI = '#3d3026';
  let seq = 0; const uid = (p) => `sb-nd-${p}${++seq}`;
  const n1 = (v) => Math.round(v * 10) / 10;
  const grad = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;

  // ───────── 사람: 키트의 person 과 같은 좌표(발끝 0, 키 1)로 옷·모자를 덧그린다 ─────────
  const wear = (o, inner, cut = true) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none"${cut ? ' filter="url(#sb-cut)"' : ''}>${inner}</g>`;
  const stroke = (o, d, w = 0.05) => `<path d="${d}" stroke="${o.color || INK}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const BOWLER = '<path d="M-.062 -.955C-.066 -1.045.066 -1.045.062 -.955Z"/><ellipse cy="-.953" rx=".098" ry=".016"/>';
  const FEDORA = '<path d="M-.065 -.955C-.07 -1.035-.04 -1.045 0 -1.032C.04 -1.045.07 -1.035.065 -.955Z"/><ellipse cy="-.955" rx=".11" ry=".018"/>';
  const PEAK = '<path d="M-.066 -.94L-.074 -1.005L.07 -1.005L.066 -.94Z"/><path d="M.02 -.948L.13 -.932L.03 -.926Z"/>';
  const specs = (cx, cy, r = 0.022) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${LIGHT}" stroke-width=".009"/>`;
  // 신문기자라던 신사: 중산모, 큰 대모테 안경, 멋진 콧수염, 검은 모닝코트(꼬리), 흰 깃, 서류 가방
  const gent = (o) => person({ ...o, kind: 'man' }) + wear(o, `${BOWLER}<path d="M-.11 -.46L-.18 -.13L-.1 -.17L-.05 -.42Z"/>${specs(0.045, -0.925, 0.026)}
      <path d="M.03 -.886C.06 -.894.095 -.888.108 -.874C.09 -.866.056 -.868.03 -.874Z"/><path d="M-.025 -.842L.025 -.842L0 -.79Z" fill="${LIGHT}"/>
      ${o.bag ? `<rect x=".07" y="-.45" width=".17" height=".12" rx=".012"/><path d="M.12 -.45Q.155 -.49.19 -.45" stroke="${INK}" stroke-width=".014" fill="none"/>` : ''}`);
  // 형사: 중절모, 긴 외투, 수첩
  const keiji = (o) => person({ ...o, kind: 'man' }) + wear(o, `${FEDORA}<path d="M-.125 -.77L-.155 -.13L.155 -.13L.125 -.77Z"/>${o.note ? `<rect x=".03" y="-.6" width=".09" height=".11" fill="${LIGHT}" transform="rotate(-12 .07 -.55)"/>` : ''}`);
  // 순사: 차양 달린 모자, 띠, 칼
  const police = (o) => person({ ...o, kind: 'man' }) + wear(o, `${PEAK}<rect x="-.125" y="-.5" width=".25" height=".028" fill="#6a5a44"/>${stroke(o, 'M-.1 -.48L-.22 -.08', 0.024)}${[-0.72, -0.63, -0.54].map((yy) => `<circle cx=".03" cy="${yy}" r=".011" fill="${GOLD}"/>`).join('')}`);
  // 양복 차림(지배인·회계 주임): 안경
  const suit = (o) => person({ ...o, kind: 'man' }) + wear(o, `${specs(0.04, -0.925)}<path d="M-.025 -.842L.025 -.842L0 -.79Z" fill="${LIGHT}"/>${o.arm ? `<rect x="-.15" y="-.66" width=".05" height=".12" rx=".02" fill="#2b2420"/>` : ''}`);
  // 의자에 앉은 사람(오른쪽을 본다)
  function sit(o, extra = '') {
    const arm = o.arm || 'M.08 -.57L.15 -.44L.3 -.42';
    return wear(o, `<path d="M-.03 -.63C-.08 -.62-.12 -.6-.122 -.55L-.11 -.24L.1 -.24L.112 -.55C.11 -.6.08 -.62.03 -.63Z"/><path d="M-.1 -.33L.27 -.33L.28 -.22L-.1 -.22Z"/><path d="M.2 -.27L.28 -.27L.285 -.012L.21 -.012Z"/><ellipse cx=".29" cy="-.01" rx=".055" ry=".018"/>
      <circle cx=".01" cy="-.705" r=".068"/>${stroke(o, arm)}<path d="M-.015 -.632L.035 -.632L.01 -.585Z" fill="${LIGHT}"/>${extra}`);
  }
  // 머리 모양(머리 가운데 0,0 · 반지름 .066 · 오른쪽을 본다)
  const HAIR = {
    mop: '<path d="M-.076 .014C-.092 -.05-.064 -.088-.012 -.094C.04 -.1.082 -.072.082 -.024C.07 -.044.05 -.05.034 -.042C.026 -.06.006 -.064-.008 -.054C-.024 -.068-.05 -.064-.058 -.044C-.07 -.036-.076 -.016-.076 .014Z"/><circle cx="-.052" cy="-.068" r=".028"/><circle cx="-.012" cy="-.09" r=".028"/><circle cx=".032" cy="-.084" r=".025"/><circle cx="-.078" cy="-.026" r=".024"/><circle cx="-.07" cy=".02" r=".02"/>',
    crop: '<path d="M-.07 -.004C-.072 -.052-.04 -.078 0 -.078C.04 -.078.07 -.054.07 -.006Z"/>',
    mage: `<ellipse cx="-.006" cy="-.074" rx=".062" ry=".038"/><circle cx="-.064" cy="-.002" r=".036"/><path d="M-.044 -.05Q0 -.074.048 -.05" stroke="${GOLD}" stroke-width=".014" fill="none"/>`,
  };
  const GETA = '<rect x="-.078" y="-.04" width=".068" height=".016"/><rect x=".01" y="-.04" width=".068" height=".016"/>' + [-0.072, -0.03, 0.016, 0.058].map((a) => `<rect x="${a}" y="-.026" width=".013" height=".026"/>`).join('');
  // 기모노(남녀): 넓은 소매, 띠, 흰 속깃, 게다
  function kimono(o) {
    const w = o.kind === 'woman';
    const robe = w ? 'M-.03 -.85C-.08 -.84-.112 -.82-.112 -.77L-.1 -.3L-.084 -.04L.09 -.04L.1 -.3L.112 -.77C.112 -.82.08 -.84.03 -.85Z'
      : 'M-.035 -.85C-.09 -.84-.126 -.82-.13 -.77L-.124 -.3L-.11 -.04L.11 -.04L.124 -.3L.13 -.77C.126 -.82.09 -.84.035 -.85Z';
    const sl = (s) => `<path d="M${s * 0.08} -.8L${s * 0.19} -.775L${s * 0.192} -.575Q${s * 0.19} -.54 ${s * 0.155} -.54L${s * 0.09} -.56Z"/>`;
    const arms = { reach: 'M.16 -.64L.32 -.6', point: 'M.16 -.64L.33 -.68', trumpet: 'M.16 -.66L.2 -.8L.1 -.86' }[o.pose] || '';
    const obi = w ? `<rect x="-.114" y="-.63" width=".228" height=".11" fill="${OBI}"/><path d="M-.11 -.64L-.18 -.62L-.18 -.47L-.11 -.5Z"/>` : `<rect x="-.128" y="-.56" width=".256" height=".045" fill="${OBI}"/>`;
    return wear(o, `${sl(-1)}<path d="${robe}"/>${sl(1)}${obi}
      ${o.apron ? '<path d="M.03 -.62L.118 -.62L.108 -.16L.04 -.16Z" fill="#3a4560"/>' : ''}
      <path d="M-.03 -.85L.012 -.72L.042 -.85" stroke="${LIGHT}" stroke-width=".014" fill="none" opacity=".8"/>
      <g transform="translate(0 -.915)"><circle r="${w ? 0.06 : 0.066}"/>${HAIR[o.hair || (w ? 'mage' : 'mop')]}</g>${GETA}
      ${arms ? stroke(o, arms, 0.045) : ''}${o.towel ? `<path d="M-.07 -.84L-.01 -.858L-.03 -.6L-.088 -.62Z" fill="${LIGHT}"/>` : ''}${o.extra || ''}`);
  }
  // 무릎 꿇고 앉은 서생(정좌). lean: 앞으로 숙인 각도
  function kneel(o) {
    const sl = (s) => `<path d="M${s * 0.08} -.53L${s * 0.19} -.505L${s * 0.192} -.31Q${s * 0.19} -.275 ${s * 0.155} -.275L${s * 0.09} -.295Z"/>`;
    return wear(o, `<path d="M-.13 0C-.14 -.08-.1 -.17-.02 -.19L.18 -.18C.24 -.17.25 -.08.24 0Z"/>
      <g transform="rotate(${o.lean || 0} 0 -.2)">${sl(-1)}<path d="M-.035 -.58C-.09 -.57-.126 -.55-.13 -.5L-.12 -.17L.11 -.17L.13 -.5C.126 -.55.09 -.57.035 -.58Z"/>${sl(1)}
        <rect x="-.128" y="-.29" width=".256" height=".045" fill="${OBI}"/><path d="M-.03 -.58L.012 -.45L.042 -.58" stroke="${LIGHT}" stroke-width=".014" fill="none" opacity=".8"/>
        <g transform="translate(0 -.645)"><circle r=".066"/>${HAIR[o.hair || 'mop']}</g>${stroke(o, o.arm || 'M.16 -.36L.3 -.3', 0.045)}</g>`);
  }

  // ───────── 카메오(이 테마의 옆얼굴) ─────────
  const COLLAR = `<path d="M88 184L134 180L137 196L90 200Z" fill="${LIGHT}"/>`;
  const KCOLLAR = `<path d="M88 182C104 188 120 198 134 216L148 240L136 240L124 220C112 206 100 198 86 194Z" fill="${LIGHT}"/>`;
  const P = {
    gent: `<path d="${HEAD}"/><path d="M68 114C62 88 66 70 76 62L94 62C86 78 84 98 86 118Z"/><path d="M74 62C70 8 166 6 164 62Z"/><ellipse cx="118" cy="62" rx="74" ry="11"/>
      <circle cx="152" cy="101" r="15" fill="none" stroke="${LIGHT}" stroke-width="5"/><path d="M137 100L98 98" stroke="${LIGHT}" stroke-width="4"/>
      <path d="M148 127C160 121 174 122 180 127C186 127 193 123 196 116C198 130 188 138 173 136C162 135 154 133 148 131Z"/>${COLLAR}<path d="M134 196L144 196L140 214Z" fill="${LIGHT}"/>`,
    shihainin: `<path d="${HEAD}"/><path d="M76 98C84 90 94 92 98 102M74 110C82 104 92 106 96 114M78 84C86 78 96 80 100 88" stroke="#a39a8c" stroke-width="4" fill="none"/>
      <circle cx="151" cy="100" r="11" fill="none" stroke="${LIGHT}" stroke-width="3"/><path d="M140 100L102 101" stroke="${LIGHT}" stroke-width="2.5"/>
      <path d="M156 126L178 125L176 134L158 133Z"/>${COLLAR}<path d="M134 196L143 196L148 228L137 236L130 228Z" fill="#5a2a22"/>`,
    kaikei: `<path d="${HEAD}"/><path d="M66 114C58 70 84 36 122 34C148 34 164 50 166 70C150 56 120 52 100 60L104 46C92 56 82 72 78 92C76 100 76 108 78 116Z"/>
      <circle cx="151" cy="100" r="11" fill="none" stroke="${LIGHT}" stroke-width="3"/><path d="M140 100L102 101" stroke="${LIGHT}" stroke-width="2.5"/>
      <path d="M70 80L124 112" stroke="${LIGHT}" stroke-width="6" stroke-linecap="round"/><path d="M120 110L130 116" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>${COLLAR}<path d="M134 196L143 196L146 222L137 228L131 222Z" fill="#2b2420"/>`,
    matsumura: `<path d="${HEAD}"/><path d="M62 124C48 84 64 40 104 30C132 22 160 34 170 58C176 70 174 80 168 84C162 70 150 64 140 66C146 58 140 52 132 56C124 50 112 54 104 62C92 70 84 90 84 120Z"/>
      <circle cx="74" cy="62" r="22"/><circle cx="98" cy="38" r="24"/><circle cx="130" cy="30" r="22"/><circle cx="158" cy="44" r="18"/><circle cx="62" cy="96" r="20"/><circle cx="66" cy="128" r="16"/><path d="M150 58C166 66 174 80 170 94C164 84 156 76 144 72Z"/>${KCOLLAR}`,
    tomo: `<path d="${HEAD}"/><path d="M66 118C58 70 84 34 120 32C150 30 168 50 168 74C156 62 140 58 124 60C106 62 92 72 84 90C80 100 78 110 80 120Z"/>
      <path d="M168 136L192 141" stroke="${LIGHT}" stroke-width="6" stroke-linecap="round"/><path d="M192 132C186 118 196 108 190 94C186 84 194 74 190 62" stroke="#a39a8c" stroke-width="3" fill="none"/>${KCOLLAR}`,
    okami: `<path d="${HEAD}"/><ellipse cx="108" cy="36" rx="46" ry="28"/><path d="M70 96C64 60 96 36 136 42C154 46 166 58 166 72C150 64 126 64 106 76C92 84 84 100 84 116Z"/>
      <path d="M72 90C38 98 32 152 66 168C78 152 78 120 78 100Z"/><path d="M80 58Q112 42 146 56L142 64Q112 52 84 66Z" fill="${GOLD}"/><path d="M60 32L152 14" stroke="${LIGHT}" stroke-width="3"/><circle cx="152" cy="14" r="6" fill="${RED}"/>${KCOLLAR}`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = uid('c'), nw = Math.max(190, name.length * 30 + 56);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e9dfc8"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - nw / 2}" y="${cy + ry + 24}" width="${nw}" height="48" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 58}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="29" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${cy + ry + 106 + i * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="25" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const link = (x1, y1, x2, y2, label) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, w = Math.max(120, label.length * 25 + 44);
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="4"/><rect x="${mx - w / 2}" y="${my - 24}" width="${w}" height="46" rx="23" fill="${INK}"/><text x="${mx}" y="${my + 8}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">${label}</text>`;
  };
  const qmark = (x, y, text, size = 40) => `<circle cx="${x}" cy="${y}" r="33" fill="${RED}"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 82}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${RED}">${text}</text>`;
  const dash = (d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;
  const sheet = (inner) => `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/><rect x="56" y="64" width="1488" height="772" fill="none" stroke="#b79c5e" stroke-width="2"/>${inner}`;
  // 세로 글씨(한 글자씩)
  const vtext = (x, y, str, size, fill = INK, weight = 400) => { let yy = y; return Array.from(str).map((c) => { if (c === ' ') { yy += size * 0.45; return ''; } const t = `<text x="${x}" y="${n1(yy)}" text-anchor="middle" font-family="Gowun Batang" font-weight="${weight}" font-size="${size}" fill="${fill}">${c}</text>`; yy += size * 1.06; return t; }).join(''); };

  // ───────── 소품 ─────────
  // 2전 동화(정면): 테두리, 점 테, 잎 고리, 가운데 "2전"
  function coin(cx, cy, r, glow) {
    const leaves = [-1, 1].map((s) => Array.from({ length: 6 }, (_, i) => { const a = (s > 0 ? -0.5 : Math.PI + 0.5) + s * i * 0.34, x = n1(cx + Math.cos(a) * r * 0.66), y = n1(cy + r * 0.08 + Math.sin(a) * r * 0.66); return `<ellipse cx="${x}" cy="${y}" rx="${n1(r * 0.05)}" ry="${n1(r * 0.12)}" transform="rotate(${n1(a * 180 / Math.PI)} ${x} ${y})" fill="${COPPERD}" opacity=".75"/>`; }).join('')).join('');
    return `${glow ? `<circle cx="${cx}" cy="${cy}" r="${r * 2.2}" fill="url(#sb-lamp)" opacity=".7"/>` : ''}<g filter="url(#sb-cut)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${COPPER}"/></g>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.9}" fill="none" stroke="${COPPERD}" stroke-width="${n1(r * 0.05)}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.82}" fill="none" stroke="${COPPERD}" stroke-width="${n1(r * 0.03)}" stroke-dasharray="${n1(r * 0.03)} ${n1(r * 0.06)}"/>
      ${leaves}<text x="${cx}" y="${n1(cy + r * 0.2)}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${n1(r * 0.62)}" fill="${COPPERD}">2전</text>
      <path d="M${n1(cx - r * 0.5)} ${n1(cy - r * 0.62)}A${r * 0.8} ${r * 0.8} 0 0 1 ${n1(cx + r * 0.3)} ${n1(cy - r * 0.76)}" stroke="#e2b48a" stroke-width="${n1(r * 0.06)}" fill="none" opacity=".6" stroke-linecap="round"/>`;
  }
  const sparkle = (x, y, s) => `<path d="M${x} ${y - s}L${x + s * 0.22} ${y - s * 0.22}L${x + s} ${y}L${x + s * 0.22} ${y + s * 0.22}L${x} ${y + s}L${x - s * 0.22} ${y + s * 0.22}L${x - s} ${y}L${x - s * 0.22} ${y - s * 0.22}Z" fill="#fff4d6"/>`;
  // 탁상 공전식 전화(촛대형)
  const phone = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${INK}" filter="url(#sb-cut)"><ellipse cx="0" cy="-4" rx="24" ry="7"/><rect x="-5" y="-78" width="10" height="74"/><path d="M-14 -96L14 -96L8 -78L-8 -78Z"/><rect x="10" y="-76" width="6" height="14"/><rect x="14" y="-86" width="10" height="40" rx="4"/></g>`;
  const ashtray = (x, y, smoke) => `<g filter="url(#sb-cut)"><path d="M${x - 26} ${y - 12}L${x + 26} ${y - 12}L${x + 20} ${y}L${x - 20} ${y}Z" fill="#8a8d88"/><rect x="${x + 22}" y="${y - 34}" width="12" height="22" fill="#b08d4a"/></g>
    ${smoke ? `<path d="M${x - 4} ${y - 16}C${x - 18} ${y - 50} ${x + 14} ${y - 70} ${x - 2} ${y - 104}C${x - 14} ${y - 130} ${x + 16} ${y - 146} ${x + 4} ${y - 176}" stroke="#d9dde3" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>` : ''}`;
  // 신문(기울인 한 장)
  function newspaper(x, y, w, h, rot, heads, photo) {
    const lines = Array.from({ length: 9 }, (_, i) => `<rect x="${x + 24}" y="${y + h - 150 + i * 14}" width="${w * (photo ? 0.52 : 0.86) - (i % 3) * 18}" height="5" fill="#9b937f"/>`).join('');
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><g filter="url(#sb-cut)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${NEWS}"/></g>
      <rect x="${x + 16}" y="${y + 14}" width="${w - 32}" height="6" fill="#4a4438"/>
      ${heads.map(([t, sz, dy, wt], i) => `<text x="${x + 24}" y="${y + dy}" font-family="Gowun Batang" font-weight="${wt || 700}" font-size="${sz}" fill="${i ? '#3a342a' : INK}">${t}</text>`).join('')}
      ${photo ? `<rect x="${x + w - 150}" y="${y + h - 168}" width="126" height="150" fill="#bdb49c"/><g transform="translate(${x + w - 150} ${y + h - 168}) scale(.63)" fill="#3a342a">${P.gent}</g><rect x="${x + w - 150}" y="${y + h - 168}" width="126" height="150" fill="none" stroke="#4a4438" stroke-width="3"/>` : ''}${lines}</g>`;
  }

  // ───────── 공장과 거리 ─────────
  function sawtooth(x0, x1, base, top, c, glass) {
    let s = `<rect x="${x0}" y="${top + 58}" width="${x1 - x0}" height="${base - top - 58}" fill="${c}"/>`;
    for (let x = x0; x < x1; x += 80) s += `<path d="M${x} ${top + 60}L${x + 80} ${top}L${x + 80} ${top + 60}Z" fill="${c}"/><rect x="${x + 70}" y="${top + 9}" width="8" height="49" fill="${glass}"/>`;
    return `<g filter="url(#sb-cut)">${s}</g>`;
  }
  const chimney = (x, top, base, w) => `<g filter="url(#sb-cut)"><path d="M${x - w / 2} ${base}L${x - w * 0.34} ${top}L${x + w * 0.34} ${top}L${x + w / 2} ${base}Z" fill="#6e4232"/><rect x="${x - w * 0.4}" y="${top}" width="${w * 0.8}" height="12" fill="#3f251c"/>
    ${[0.22, 0.48].map((t) => `<rect x="${n1(x - w * 0.42)}" y="${n1(top + (base - top) * t)}" width="${n1(w * 0.84)}" height="7" fill="#3f251c"/>`).join('')}</g>`;
  const smoke = (x, y, seed, n = 7) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${n1(x + i * 40 + r() * 16)}" cy="${n1(y - i * 12 - r() * 10)}" r="${n1(18 + i * 7 + r() * 8)}" fill="#8f8a86" opacity="${n1(0.6 - i * 0.07)}"/>`; return s; };
  function officeBldg(x, y, w) {
    const h = 290, cols = Math.floor((w - 40) / 82);
    let s = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#e6dcc6"/>`;
    for (let k = 1; k < 19; k++) s += `<rect x="${x}" y="${y - h + k * 15}" width="${w}" height="2" fill="#cbbfa6"/>`;
    s += `<path d="M${x - 26} ${y - h + 4}L${x + 50} ${y - h - 66}L${x + w - 50} ${y - h - 66}L${x + w + 26} ${y - h + 4}Z" fill="#3a3d48"/>`;
    for (let r = 0; r < 2; r++) for (let c = 0; c < cols; c++) {
      const wx = x + 30 + c * 82, wy = y - h + 34 + r * 130, door = r === 1 && c === Math.floor(cols / 2);
      if (door) continue;
      s += `<rect x="${wx}" y="${wy}" width="46" height="86" fill="${GLASS}"/><rect x="${wx}" y="${wy + 40}" width="46" height="6" fill="${SASH}"/><rect x="${wx + 20}" y="${wy}" width="5" height="86" fill="${SASH}"/><rect x="${wx - 5}" y="${wy - 6}" width="56" height="8" fill="#f3ece0"/><rect x="${wx - 5}" y="${wy + 86}" width="56" height="8" fill="#f3ece0"/>`;
    }
    const dx = x + 30 + Math.floor(cols / 2) * 82;
    s += `<rect x="${dx - 6}" y="${y - 120}" width="58" height="120" fill="${OAKD}"/><path d="M${dx - 30} ${y - 128}L${dx + 23} ${y - 168}L${dx + 76} ${y - 128}Z" fill="#3a3d48"/><rect x="${dx - 26}" y="${y - 128}" width="10" height="128" fill="#f3ece0"/><rect x="${dx + 62}" y="${y - 128}" width="10" height="128" fill="#f3ece0"/>`;
    return `<g filter="url(#sb-cut)">${s}</g>`;
  }
  function sakura(x, y, s, seed) {
    const r = rnd(seed); let b = '';
    for (let i = 0; i < 16; i++) b += `<circle cx="${n1(x + (r() - 0.5) * s * 1.3)}" cy="${n1(y - s * 0.95 - r() * s * 0.6)}" r="${n1(s * (0.18 + r() * 0.14))}" fill="${i % 3 ? '#e8b6b2' : '#f4d6d1'}"/>`;
    return `<g filter="url(#sb-cut)"><path d="M${x - 9} ${y}L${x - 5} ${y - s * 0.8}L${x + 5} ${y - s * 0.8}L${x + 9} ${y}Z" fill="#3b2a22"/><path d="M${x} ${y - s * 0.66}L${x - s * 0.42} ${y - s * 1.08}M${x} ${y - s * 0.76}L${x + s * 0.44} ${y - s * 1.16}" stroke="#3b2a22" stroke-width="${n1(s * 0.06)}"/>${b}</g>`;
  }
  const petals = (n, seed, y0, y1) => { const r = rnd(seed); return Array.from({ length: n }, () => { const x = n1(r() * 1600), y = n1(y0 + r() * (y1 - y0)); return `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.5" fill="#f1cfca" transform="rotate(${Math.round(r() * 180)} ${x} ${y})"/>`; }).join(''); };
  const pole = (x, y, h, c = '#2a221c') => `<g filter="url(#sb-cut)" fill="${c}"><rect x="${x - 6}" y="${y - h}" width="12" height="${h}"/><rect x="${x - 52}" y="${y - h + 18}" width="104" height="8"/><rect x="${x - 40}" y="${y - h + 48}" width="80" height="7"/>
    ${[-46, -20, 20, 46].map((d) => `<rect x="${x + d - 4}" y="${y - h + 6}" width="8" height="13" fill="#d9d1bd"/>`).join('')}</g>`;
  const streetLamp = (x, y, lit) => `${lit ? `<circle cx="${x + 34}" cy="${y + 26}" r="120" fill="url(#sb-lamp)" opacity=".85"/>` : ''}<g filter="url(#sb-cut)"><path d="M${x} ${y}L${x + 34} ${y}L${x + 34} ${y + 10}" stroke="#2a221c" stroke-width="6" fill="none"/><path d="M${x + 12} ${y + 22}L${x + 56} ${y + 22}L${x + 44} ${y + 8}L${x + 24} ${y + 8}Z" fill="#e8e6de"/></g>${lit ? `<circle cx="${x + 34}" cy="${y + 26}" r="7" fill="${WARM}"/>` : ''}`;
  function tram(x, y) {
    let w = '';
    for (let i = 0; i < 6; i++) w += `<rect x="${x + 22 + i * 44}" y="${y - 104}" width="30" height="36" fill="#cfd8d6"/>`;
    return `<path d="M${x + 150} ${y - 134}L${x + 236} ${y - 236}" stroke="#222" stroke-width="5"/><g filter="url(#sb-cut)"><rect x="${x - 8}" y="${y - 136}" width="316" height="18" rx="7" fill="#2a2a30"/><rect x="${x}" y="${y - 120}" width="300" height="100" rx="8" fill="#3f5a4a"/>${w}
      <rect x="${x}" y="${y - 58}" width="300" height="6" fill="#d9b13b"/><rect x="${x + 10}" y="${y - 22}" width="280" height="10" fill="#1d1d22"/><circle cx="${x + 60}" cy="${y - 8}" r="14" fill="#1d1d22"/><circle cx="${x + 240}" cy="${y - 8}" r="14" fill="#1d1d22"/></g>`;
  }

  // ───────── 공장 사무소 단면(왼쪽 지배인실 · 가운데 판문 · 오른쪽 임시 계산실) ─────────
  function office(st) {
    const sky = uid('day');
    const env = (x) => `<rect x="${x}" y="300" width="${150}" height="200" fill="url(#${sky})"/>${[0, 1].map((k) => `<path d="M${x + k * 75} 470L${x + 75 + k * 75} 430L${x + 75 + k * 75} 470Z" fill="#59606c"/>`).join('')}<rect x="${x}" y="470" width="150" height="30" fill="#59606c"/><path d="M${x + 104} 470L${x + 110} 330L${x + 124} 330L${x + 130} 470Z" fill="#6e4232"/><circle cx="${x + 124}" cy="318" r="12" fill="#8f8a86" opacity=".6"/><circle cx="${x + 136}" cy="306" r="9" fill="#8f8a86" opacity=".45"/>`;
    const bag = st.robbed
      ? `<g filter="url(#sb-cut)"><path d="M1318 652L1336 586L1452 586L1444 652Z" fill="#5a2e19"/><rect x="1310" y="648" width="140" height="94" rx="8" fill="#6e3b22"/></g><path d="M1322 652L1438 652L1432 668L1328 668Z" fill="#1e120b"/>
         <rect x="1328" y="636" width="34" height="18" fill="#ced6dc"/><rect x="1330" y="622" width="34" height="16" fill="#b8c4cc"/>
         <rect x="1318" y="676" width="12" height="20" fill="${GOLD}"/><rect x="1430" y="676" width="12" height="20" fill="${GOLD}"/>
         <g fill="${LIGHT}"><rect x="1240" y="736" width="40" height="6" transform="rotate(-14 1260 739)"/><rect x="1200" y="738" width="34" height="5" transform="rotate(10 1217 740)"/></g>`
      : `<g filter="url(#sb-cut)"><rect x="1310" y="640" width="140" height="102" rx="8" fill="#6e3b22"/><path d="M1350 640Q1380 610 1410 640" stroke="#3b1f12" stroke-width="8" fill="none"/></g><rect x="1310" y="664" width="140" height="5" fill="#3b1f12"/><rect x="1318" y="660" width="12" height="20" fill="${GOLD}"/><rect x="1430" y="660" width="12" height="20" fill="${GOLD}"/>`;
    const envelopes = [920, 980, 1040, 1100, 1160].map((x, i) => `<rect x="${x}" y="${612 - (14 + (i % 3) * 10)}" width="44" height="${14 + (i % 3) * 10}" fill="${KRAFT}"/>${[1, 2, 3].map((k) => `<rect x="${x}" y="${612 - k * 7}" width="44" height="1.5" fill="#7d5f3c"/>`).join('')}`).join('');
    const chairs = [[940, false], [1060, true], [1180, false]].map(([x, f]) => `<g fill="${OAKD}" filter="url(#sb-cut)"><rect x="${x - 26}" y="676" width="52" height="10"/><rect x="${f ? x + 22 : x - 30}" y="590" width="8" height="152"/><rect x="${f ? x - 28 : x + 20}" y="686" width="7" height="56"/></g>`).join('');
    return `${grad(sky, '#9fb3c8', '#dcd6c4', '#eee0c2')}<rect width="1600" height="900" fill="#cfc2a6"/><rect width="1600" height="160" fill="url(#${sky})"/>
      <g filter="url(#sb-cut)"><path d="M110 196L800 160L1490 196L1490 772L110 772Z" fill="#3a3330"/></g>
      <rect x="140" y="210" width="630" height="540" fill="${PLASTER}"/><rect x="800" y="210" width="650" height="540" fill="${PLASTER}"/>
      <g fill="#cbbd9f" opacity=".55"><ellipse cx="1360" cy="440" rx="60" ry="80"/><ellipse cx="930" cy="470" rx="40" ry="60"/><ellipse cx="1220" cy="250" rx="70" ry="22"/></g>
      <rect x="140" y="600" width="630" height="150" fill="${OAK}"/><rect x="800" y="600" width="650" height="150" fill="${OAK}"/>${[200, 330, 460, 590, 860, 990, 1120, 1250, 1380].map((x) => `<rect x="${x}" y="618" width="100" height="114" fill="none" stroke="${OAKD}" stroke-width="4"/>`).join('')}
      <rect x="140" y="600" width="1310" height="8" fill="${OAKD}"/><rect x="140" y="742" width="1310" height="30" fill="${LINO}"/>
      <g>${env(440)}<rect x="440" y="300" width="150" height="200" fill="none" stroke="${SASH}" stroke-width="10"/><rect x="440" y="396" width="150" height="8" fill="${SASH}"/><rect x="511" y="300" width="8" height="200" fill="${SASH}"/><rect x="428" y="496" width="174" height="12" fill="#f3ece0"/></g>
      <g>${env(1010)}<rect x="1010" y="300" width="150" height="200" fill="none" stroke="${SASH}" stroke-width="10"/><rect x="1010" y="396" width="150" height="8" fill="${SASH}"/><rect x="1081" y="300" width="8" height="200" fill="${SASH}"/><rect x="998" y="496" width="174" height="12" fill="#f3ece0"/></g>
      <g filter="url(#sb-cut)"><rect x="170" y="400" width="84" height="342" fill="${OAKD}"/></g><rect x="182" y="414" width="60" height="120" fill="#8d6a48"/><circle cx="244" cy="590" r="6" fill="${GOLD}"/>
      ${[920, 1300].map((x) => `<rect x="${x - 1.5}" y="210" width="3" height="90" fill="${INK}"/><ellipse cx="${x}" cy="312" rx="26" ry="20" fill="#f0ece0" filter="url(#sb-cut)"/>`).join('')}
      <rect x="659" y="210" width="3" height="80" fill="${INK}"/><ellipse cx="660" cy="300" rx="24" ry="18" fill="#f0ece0" filter="url(#sb-cut)"/>
      <g filter="url(#sb-cut)"><rect x="804" y="430" width="56" height="312" fill="#8d6a48"/></g><rect x="814" y="446" width="36" height="110" fill="none" stroke="${OAKD}" stroke-width="3"/><rect x="848" y="586" width="10" height="16" fill="${GOLD}"/>
      <g filter="url(#sb-cut)" fill="${OAKD}"><rect x="372" y="676" width="64" height="10"/><rect x="372" y="590" width="8" height="152"/><rect x="428" y="686" width="7" height="56"/></g>
      <g filter="url(#sb-cut)" fill="${OAKD}"><rect x="676" y="676" width="64" height="10"/><rect x="732" y="584" width="10" height="102"/><rect x="704" y="686" width="8" height="46"/><rect x="682" y="732" width="52" height="10"/></g>
      ${st.people || ''}
      <g filter="url(#sb-cut)"><rect x="452" y="604" width="250" height="20" fill="${OAKD}"/><rect x="462" y="624" width="66" height="118" fill="${OAK}"/><rect x="626" y="624" width="66" height="118" fill="${OAK}"/></g>
      ${[650, 680, 710].map((y) => `<rect x="474" y="${y}" width="42" height="4" fill="${OAKD}"/><rect x="638" y="${y}" width="42" height="4" fill="${OAKD}"/>`).join('')}
      ${phone(492, 604)}${st.desk || ''}
      <g filter="url(#sb-cut)"><rect x="880" y="612" width="420" height="20" fill="${OAKD}"/><rect x="892" y="632" width="12" height="110" fill="${OAKD}"/><rect x="1276" y="632" width="12" height="110" fill="${OAKD}"/></g>${envelopes}
      <g filter="url(#sb-cut)"><rect x="1220" y="590" width="64" height="22" fill="${OAKD}"/></g>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${1228 + k * 12}" cy="601" r="4" fill="#d9c9a4"/>`).join('')}
      ${chairs}${bag}${st.fx || ''}
      <rect x="140" y="210" width="1310" height="540" fill="none" stroke="${INK}" stroke-width="14"/><rect x="770" y="210" width="30" height="540" fill="#3a3330"/>`;
  }

  // ───────── 여관(목조 2층) ─────────
  function inn(x, y, w) {
    const lat = (x0, y0, ww, hh, light) => `<rect x="${x0}" y="${y0}" width="${ww}" height="${hh}" fill="${light}"/>${Array.from({ length: Math.floor(ww / 13) }, (_, i) => `<rect x="${x0 + 6 + i * 13}" y="${y0}" width="5" height="${hh}" fill="#2b1d14"/>`).join('')}<rect x="${x0}" y="${y0}" width="${ww}" height="${hh}" fill="none" stroke="#2b1d14" stroke-width="6"/>`;
    const shoji = (x0, y0, ww, hh) => `<rect x="${x0}" y="${y0}" width="${ww}" height="${hh}" fill="#f1d8a0"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${x0 + (i + 1) * ww / 6 - 1.5}" y="${y0}" width="3" height="${hh}" fill="#6e5238"/>`).join('')}${[1, 2, 3].map((k) => `<rect x="${x0}" y="${y0 + k * hh / 4 - 1.5}" width="${ww}" height="3" fill="#6e5238"/>`).join('')}`;
    const ex = x + w * 0.4, ew = w * 0.2;
    return `<g filter="url(#sb-cut)"><rect x="${x}" y="${y - 400}" width="${w}" height="400" fill="#3b2a1e"/>
        <path d="M${x - 40} ${y - 400}L${x + 30} ${y - 470}L${x + w - 30} ${y - 470}L${x + w + 40} ${y - 400}Z" fill="${ROOF}"/>
        <path d="M${x - 30} ${y - 200}L${x + w + 30} ${y - 200}L${x + w + 10} ${y - 226}L${x - 10} ${y - 226}Z" fill="${ROOF}"/></g>
      ${Array.from({ length: Math.floor(w / 24) }, (_, i) => `<rect x="${x - 20 + i * 24}" y="${y - 466}" width="4" height="60" fill="#3d3d47"/>`).join('')}
      ${shoji(x + 40, y - 370, w * 0.36, 130)}${shoji(x + w * 0.56, y - 370, w * 0.36, 130)}
      <rect x="${x + 20}" y="${y - 250}" width="${w - 40}" height="8" fill="#2b1d14"/>${Array.from({ length: Math.floor((w - 40) / 30) }, (_, i) => `<rect x="${x + 30 + i * 30}" y="${y - 250}" width="5" height="34" fill="#2b1d14"/>`).join('')}
      ${lat(x + 30, y - 180, ex - x - 60, 150, '#e9b866')}${lat(ex + ew + 30, y - 180, x + w - ex - ew - 60, 150, '#e9b866')}
      <rect x="${ex}" y="${y - 190}" width="${ew}" height="190" fill="#f6dfa0"/><rect x="${ex}" y="${y - 40}" width="${ew}" height="40" fill="#c9a26a"/><rect x="${ex + ew * 0.1}" y="${y - 110}" width="${ew * 0.5}" height="50" fill="#7a5638"/>
      <path d="M${ex} ${y}L${ex + ew} ${y}L${ex + ew + 160} ${y + 120}L${ex - 160} ${y + 120}Z" fill="#ffe3a0" opacity=".22"/>`;
  }
  const lantern = (x, y) => `<circle cx="${x}" cy="${y + 100}" r="140" fill="url(#sb-lamp)" opacity=".8"/><rect x="${x - 3}" y="${y - 30}" width="6" height="30" fill="#2b1d14"/><g filter="url(#sb-cut)"><rect x="${x - 40}" y="${y}" width="80" height="214" rx="6" fill="#f4e3b8"/></g>
    <rect x="${x - 40}" y="${y}" width="80" height="12" fill="#2b1d14"/><rect x="${x - 40}" y="${y + 202}" width="80" height="12" fill="#2b1d14"/>${vtext(x, y + 46, '여관', 24, '#5a2a1a', 700)}${vtext(x, y + 112, '마쓰바야', 24, INK, 700)}`;

  // ───────── 게다 가게 거리 ─────────
  function machiya(x, y, w, o = {}) {
    const ROOFC = '#262630', WALL = o.wall || '#4a3a2c';
    let s = `<g filter="url(#sb-cut)"><rect x="${x}" y="${y - 360}" width="${w}" height="360" fill="${WALL}"/>
      <path d="M${x - 24} ${y - 360}L${x + 10} ${y - 410}L${x + w - 10} ${y - 410}L${x + w + 24} ${y - 360}Z" fill="${ROOFC}"/>
      <path d="M${x - 20} ${y - 196}L${x + w + 20} ${y - 196}L${x + w + 4} ${y - 220}L${x - 4} ${y - 220}Z" fill="${ROOFC}"/></g>`;
    s += Array.from({ length: Math.floor(w / 22) }, (_, i) => `<rect x="${x - 10 + i * 22}" y="${y - 406}" width="3" height="44" fill="#3a3a46"/>`).join('');
    return s + (o.inner || '');
  }

  // ───────── 2층 다다미 여섯 장 방 단면 ─────────
  function sixMat(st) {
    const sky = uid('aft');
    return `${grad(sky, '#c98e5d', '#e7b884', '#f1d6a8')}<rect width="1600" height="900" fill="url(#sb-dusk)"/>
      <g filter="url(#sb-cut)"><path d="M60 190L220 96L1380 96L1540 190Z" fill="#262630"/><rect x="110" y="176" width="1380" height="724" fill="#4a3a2c"/></g>${Array.from({ length: 52 }, (_, i) => `<rect x="${170 + i * 24}" y="102" width="4" height="80" fill="#3a3a46"/>`).join('')}
      <rect x="140" y="776" width="1320" height="124" fill="#e9c27a"/><circle cx="800" cy="900" r="300" fill="url(#sb-lamp)" opacity=".6"/>
      ${[0, 1].map((r) => Array.from({ length: 14 }, (_, i) => `<g fill="#5a3a24"><rect x="${200 + i * 60}" y="${812 + r * 34}" width="34" height="10" rx="4"/><rect x="${204 + i * 60}" y="${822 + r * 34}" width="5" height="8"/><rect x="${225 + i * 60}" y="${822 + r * 34}" width="5" height="8"/></g>`).join('')).join('')}
      <rect x="140" y="190" width="1320" height="530" fill="${MUD}"/>
      <g fill="#a68e68" opacity=".75"><ellipse cx="960" cy="250" rx="60" ry="26"/><path d="M1000 260C1010 300 990 330 1004 380" stroke="#a68e68" stroke-width="10" fill="none"/></g>
      <g transform="rotate(-3 1000 330)"><rect x="940" y="300" width="96" height="70" fill="${NEWS}"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="950" y="${312 + k * 11}" width="${76 - (k % 2) * 20}" height="4" fill="#9b937f"/>`).join('')}</g>
      <rect x="140" y="190" width="1320" height="22" fill="${OAKD}"/>${[300, 520, 740, 960, 1180, 1400].map((x) => `<rect x="${x}" y="190" width="6" height="22" fill="#3b2a1c"/>`).join('')}
      <g filter="url(#sb-cut)"><rect x="160" y="250" width="320" height="470" fill="#1f1915"/></g><rect x="170" y="260" width="146" height="450" fill="#cdbf9c"/><rect x="324" y="260" width="146" height="450" fill="#c6b793"/><circle cx="300" cy="490" r="8" fill="#1f1915"/><circle cx="340" cy="490" r="8" fill="#1f1915"/>
      <g opacity=".35" fill="#9c8a64"><ellipse cx="230" cy="600" rx="34" ry="22"/><ellipse cx="410" cy="360" rx="24" ry="30"/></g>
      <rect x="1080" y="270" width="320" height="260" fill="url(#${sky})"/>
      <g fill="#3a3030"><path d="M1080 470L1110 446L1200 446L1230 470L1240 470L1262 452L1340 452L1362 470L1400 470L1400 530L1080 530Z"/><rect x="1168" y="330" width="6" height="140"/><rect x="1144" y="344" width="54" height="5"/></g><path d="M1080 360Q1170 372 1260 352Q1330 366 1400 356" stroke="#3a3030" stroke-width="2" fill="none"/>
      <rect x="1080" y="270" width="320" height="260" fill="none" stroke="#3b2a1c" stroke-width="14"/><rect x="1236" y="270" width="10" height="260" fill="#3b2a1c"/><rect x="1080" y="398" width="320" height="6" fill="#3b2a1c"/>
      <rect x="1066" y="526" width="348" height="12" fill="#3b2a1c"/>
      <path d="M1084 300L1236 300L1236 530L1084 530Z" fill="#fff0c8" opacity=".25"/>
      <path d="M1084 300L1236 300L860 720L470 720Z" fill="#ffe3a0" opacity=".2"/>
      ${st.people || ''}
      <g filter="url(#sb-cut)"><rect x="560" y="656" width="210" height="18" fill="#5a3424"/><rect x="568" y="674" width="12" height="46" fill="#3e2418"/><rect x="750" y="674" width="12" height="46" fill="#3e2418"/></g>
      <g filter="url(#sb-cut)"><rect x="810" y="656" width="210" height="18" fill="#4b2c1e"/><rect x="818" y="674" width="12" height="46" fill="#3e2418"/><rect x="1000" y="674" width="12" height="46" fill="#3e2418"/></g>
      <rect x="598" y="644" width="22" height="12" fill="#1f1915"/><rect x="604" y="636" width="10" height="8" fill="#1f1915"/>
      <g filter="url(#sb-cut)"><rect x="840" y="630" width="90" height="12" fill="#7a3a2a"/><rect x="846" y="642" width="86" height="14" fill="#c9a26a"/><path d="M960 656L1000 656L994 646L966 646Z" fill="#8a8d88"/></g>
      ${st.desk || ''}
      <rect x="140" y="718" width="1320" height="44" fill="#b5a06a"/>${[360, 620, 880, 1140].map((x) => `<rect x="${x}" y="718" width="8" height="44" fill="#3a3128"/>`).join('')}<rect x="140" y="718" width="1320" height="5" fill="#8a7a50"/>
      ${st.stair || ''}
      <rect x="140" y="190" width="1320" height="572" fill="none" stroke="${INK}" stroke-width="14"/>`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳 — 시바구의 큰 전기 공장: 톱날 지붕, 굴뚝, 목조 양풍 사무소, 시내 전차, 벚꽃
    { cap: '공장 직공들의 급료 5만 엔이 사라졌다. 도둑은 잡혔는데 돈은 한 푼도 나오지 않았다.', svg: () => { const sky = uid('sky'); return page(`
        ${grad(sky, '#93a9c2', '#d9d4c2', '#f0e2c3')}<rect width="1600" height="900" fill="url(#${sky})"/>
        <rect y="420" width="1600" height="40" fill="#a9b6bc"/><g fill="#6d7580" filter="url(#sb-cut)"><path d="M1260 424L1400 424L1384 438L1270 438Z"/><rect x="1300" y="404" width="12" height="20"/><rect x="1330" y="398" width="12" height="26"/></g>
        ${smoke(900, 160, 7)}${smoke(1236, 220, 11, 6)}
        ${chimney(900, 170, 560, 46)}${chimney(1236, 230, 560, 40)}
        ${sawtooth(620, 1600, 640, 420, '#4a4c56', '#c9d2d6')}${sawtooth(760, 1560, 600, 470, '#3a3c46', '#b9c4ca')}
        <rect x="0" y="640" width="1600" height="60" fill="#5d4a3c"/>
        ${officeBldg(120, 690, 520)}
        <g filter="url(#sb-cut)"><rect x="640" y="640" width="980" height="56" fill="#7a4a36"/>${Array.from({ length: 24 }, (_, i) => `<rect x="${650 + i * 40}" y="${648 + (i % 2) * 14}" width="30" height="4" fill="#5e3628"/>`).join('')}
          <rect x="680" y="560" width="40" height="140" fill="#9a958d"/><rect x="840" y="560" width="40" height="140" fill="#9a958d"/></g>
        <rect x="688" y="580" width="24" height="96" fill="#efe4cc"/>${vtext(700, 604, '전기공장', 21, INK, 700)}
        <rect y="696" width="1600" height="204" fill="#b7a789"/><rect y="696" width="1600" height="8" fill="#8a7a5c"/>
        <path d="M0 790L1600 790M0 812L1600 812" stroke="#6a5a44" stroke-width="5"/><path d="M0 548L1600 540" stroke="#222" stroke-width="2.5"/>
        ${pole(980, 720, 300)}${pole(80, 720, 300)}<path d="M0 438Q520 470 980 432Q1300 468 1600 440" stroke="#222" stroke-width="2" fill="none"/>
        ${tram(1180, 800)}
        ${sakura(600, 690, 150, 5)}
        ${[[760, 0], [800, 1], [728, 2], [880, 3], [930, 4]].map(([x, i]) => person({ kind: 'man', x, y: 700 + (i % 2) * 6, h: 92 + (i % 3) * 6, acc: 'cap', flip: i % 2 === 0 })).join('')}
        ${petals(26, 3, 150, 880)}`); } },

    // 2. 사람들(1) — 회계 주임, 지배인, 신문기자라던 신사
    { cap: '급료일에 기자라는 신사가 지배인을 찾아왔다.', people: [['회계 주임', '직공들의 급료를 맡은 사람'], ['지배인', '손님과 반 시간 이야기를 나눴다'], ['신사', '신문기자라고 밝힌 손님']], svg: () => page(sheet(`
        ${link(320, 330, 800, 330, '같은 공장')}${link(800, 330, 1280, 330, '30분 대담')}
        ${dash('M1280 630V680')}
        ${cam(320, 330, 'kaikei', '회계 주임', '직공 급료를|셈하고 맡는 사람', 0.95)}
        ${cam(800, 330, 'shihainin', '지배인', '전기 공장 지배인|기자 다루는 솜씨가 자랑', 1)}
        ${cam(1280, 330, 'gent', '신문기자라던 신사', '큰 대모테 안경, 멋진 콧수염|검은 모닝코트', 1)}
        ${qmark(1280, 712, '정말 신문기자였을까?')}`), '#e6d9bd') },

    // 3. 그날(1) — 30분 이야기 끝에 "잠깐 실례"
    { cap: '1922년 봄, 도쿄 시바구의 전기 공장. 신사는 반 시간 동안 이것저것 묻더니 잠깐 실례하겠다며 방을 나갔다.', svg: () => page(office({
        people: sit({ x: 700, y: 742, h: 300, flip: true }, `${specs(0.06, -0.715)}<path d="M.06 -.67L.085 -.668L.08 -.658L.06 -.66Z"/>`)
          + gent({ x: 290, y: 742, h: 310, flip: true, bag: true }),
        desk: ashtray(586, 604, true),
        fx: `<g filter="url(#sb-cut)"><path d="M190 276H420a22 22 0 0 1 22 22v52a22 22 0 0 1 -22 22H340l-30 34 6-34H190a22 22 0 0 1 -22 -22v-52a22 22 0 0 1 22 -22z" fill="${PAPER}"/></g>
          <text x="305" y="338" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="36" fill="${INK}">잠깐 실례.</text>` })) },

    // 4. 그날(2) — 점심시간, 옆방의 가죽 가방이 비었다
    { cap: '점심때 옆방은 비어 있었다. 급료를 넣어 둔 가죽 가방이 입을 벌리고 있었다.', sfx: 'thud', svg: () => page(office({ robbed: true,
        people: sit({ x: 700, y: 742, h: 300, flip: true, arm: 'M.08 -.57L.16 -.46L.1 -.66' }, `${specs(0.06, -0.715)}<path d="M.1 -.66L.14 -.74" stroke="${LIGHT}" stroke-width=".012"/>`)
          + suit({ x: 1190, y: 742, h: 290, pose: 'shock', arm: true }),
        desk: `${ashtray(560, 604, false)}<ellipse cx="626" cy="602" rx="40" ry="7" fill="#f3ece0" filter="url(#sb-cut)"/><ellipse cx="618" cy="597" rx="18" ry="5" fill="#5a321e"/>`,
        fx: `<text x="1370" y="520" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="150" fill="${RED}" opacity=".32">?</text>` })) },

    // 5. 그날(3) — 이레 뒤 여관 앞, 체포. 그러나 5만 엔은 없다
    { cap: '이레 만에 신사는 잡혔다. 그사이 돈은 어디로 간 걸까?', dark: true, svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${(() => { const r = rnd(9); return Array.from({ length: 30 }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(150 + r() * 200)}" r="${n1(1.2 + r() * 1.6)}" fill="#fff7dd" opacity="${n1(0.4 + r() * 0.5)}"/>`).join(''); })()}
        ${inn(110, 770, 900)}${lantern(410, 520)}
        <rect y="770" width="1600" height="130" fill="#2c2620"/><rect x="420" y="780" width="420" height="26" fill="#75716b"/><rect x="420" y="806" width="420" height="10" fill="#1a1612"/>
        ${pole(1100, 790, 560, '#141010')}${streetLamp(1094, 300, true)}
        ${police({ x: 470, y: 800, h: 250 })}
        ${person({ kind: 'man', x: 580, y: 800, h: 244, pose: 'book', acc: 'hair', rot: 3 })}
        <path d="M600 662Q650 680 690 670" stroke="${LIGHT}" stroke-width="3" fill="none"/>
        ${police({ x: 690, y: 800, h: 250, pose: 'reach' })}
        ${keiji({ x: 860, y: 806, h: 262, note: true })}
        ${kimono({ kind: 'woman', x: 1000, y: 790, h: 150, flip: true, color: '#1e1a18' })}${kimono({ x: 1050, y: 790, h: 162, flip: true, hair: 'crop', color: '#1e1a18' })}
        ${newspaper(1170, 190, 360, 470, 4, [['5만 엔의 행방', 50, 90], ['범인 끝내 자백 않아', 30, 146, 400], ['찾는 이에게 5천 엔', 30, 194, 400]], true)}`) },

    // 6. 때와 곳(2) — 몇 주 뒤, 변두리 게다 가게와 2층 셋방
    { cap: '몇 주 뒤, 변두리의 초라한 게다 가게. 그 2층 단칸방엔 가난한 서생 둘이 살았다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>
        <path d="M0 470L80 440L200 452L320 420L420 446L540 430L620 450L1000 440L1120 420L1260 446L1400 428L1600 448V560H0Z" fill="#3c3a48"/>
        <path d="M0 268Q400 300 800 262Q1200 296 1600 266" stroke="#1a1a20" stroke-width="2.5" fill="none"/><path d="M0 300Q400 336 800 296Q1200 330 1600 300" stroke="#1a1a20" stroke-width="2" fill="none"/>
        ${machiya(40, 740, 470, { inner: `<rect x="80" y="560" width="390" height="180" fill="#e9c27a"/>${[0, 1, 2, 3].map((k) => `<rect x="${80 + k * 98}" y="560" width="6" height="180" fill="#2b1d14"/>`).join('')}<rect x="120" y="560" width="300" height="62" fill="#2e3a5a"/><rect x="200" y="560" width="4" height="62" fill="#e9dfc8"/><rect x="300" y="560" width="4" height="62" fill="#e9dfc8"/><text x="240" y="604" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">밥집</text>
            <rect x="90" y="400" width="160" height="96" fill="#5b4a3a"/><rect x="290" y="400" width="160" height="96" fill="#5b4a3a"/>` })}
        ${machiya(510, 740, 560, { wall: '#56422f', inner: `
            <rect x="540" y="400" width="210" height="108" fill="#f4c86a"/><circle cx="645" cy="450" r="150" fill="url(#sb-lamp)" opacity=".6"/><rect x="820" y="400" width="210" height="108" fill="#cbb88e"/>
            ${[540, 610, 680].map((x) => `<rect x="${x + 68}" y="400" width="4" height="108" fill="#3b2a1c"/>`).join('')}${[820, 890, 960].map((x) => `<rect x="${x + 68}" y="400" width="4" height="108" fill="#3b2a1c"/>`).join('')}
            ${kimono({ x: 610, y: 560, h: 150, hair: 'mop' })}${kimono({ x: 690, y: 566, h: 150, hair: 'crop', flip: true })}
            <rect x="526" y="482" width="530" height="10" fill="#2b1d14"/>${Array.from({ length: 18 }, (_, i) => `<rect x="${532 + i * 30}" y="492" width="5" height="34" fill="#2b1d14"/>`).join('')}<rect x="526" y="522" width="530" height="8" fill="#2b1d14"/>
            <rect x="560" y="566" width="460" height="174" fill="#f2cf86"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${556 + k * 115}" y="566" width="8" height="174" fill="#2b1d14"/>`).join('')}<rect x="560" y="650" width="460" height="6" fill="#2b1d14"/>
            ${[0, 1, 2].map((r) => Array.from({ length: 9 }, (_, i) => `<g fill="#5a3a24"><rect x="${600 + i * 44}" y="${588 + r * 22}" width="26" height="8" rx="3"/><rect x="${603 + i * 44}" y="${596 + r * 22}" width="4" height="6"/><rect x="${619 + i * 44}" y="${596 + r * 22}" width="4" height="6"/></g>`).join('')).join('')}
            <rect x="524" y="560" width="22" height="180" fill="#2b1d14"/><rect x="528" y="580" width="16" height="96" fill="#efe4cc"/>${vtext(536, 606, '게다', 22, INK, 700)}
            <g transform="translate(1040 560)" filter="url(#sb-cut)"><rect x="-2" y="-6" width="4" height="22" fill="#2b1d14"/><rect x="-34" y="14" width="68" height="120" rx="16" fill="#d8c29a"/><rect x="-28" y="36" width="56" height="14" fill="#2b1d14"/><rect x="-28" y="96" width="56" height="14" fill="#2b1d14"/><path d="M0 22L-18 46M0 22L18 46" stroke="${RED}" stroke-width="6"/></g>
            ${kimono({ kind: 'woman', x: 760, y: 740, h: 160, apron: true })}` })}
        ${machiya(1070, 740, 500, { inner: `${Array.from({ length: 10 }, (_, i) => `<rect x="${1090 + i * 46}" y="560" width="42" height="180" fill="#5b4632"/><rect x="${1090 + i * 46}" y="560" width="42" height="180" fill="none" stroke="#3b2a1c" stroke-width="3"/>`).join('')}
            <rect x="1110" y="400" width="180" height="96" fill="#5b4a3a"/><rect x="1340" y="400" width="180" height="96" fill="#5b4a3a"/>` })}
        <rect y="740" width="1600" height="160" fill="#6d5e4a"/><rect y="740" width="1600" height="10" fill="#4e4234"/><path d="M0 764L1600 764" stroke="#3e3428" stroke-width="6"/>
        ${pole(1260, 760, 520)}${streetLamp(1254, 330, true)}
        ${kimono({ x: 1400, y: 860, h: 190, flip: true, pose: 'trumpet', hair: 'crop', extra: `<path d="M.2 -.86L.4 -.84" stroke="${INK}" stroke-width=".018"/><path d="M-.36 -.7L.3 -.7" stroke="#5a3a24" stroke-width=".03"/><rect x="-.4" y="-.6" width=".14" height=".16" rx=".03" fill="#5a3a24"/><path d="M-.37 -.7L-.4 -.6M-.29 -.7L-.26 -.6" stroke="${INK}" stroke-width=".01"/>` })}
        ${kimono({ x: 300, y: 850, h: 110, pose: 'point', hair: 'crop' })}`) },

    // 7. 사람들(2) — 마쓰무라 다케시, 친구, 아래층 안주인. 둘의 날마다의 화제
    { cap: '단칸방에선 날마다 현상금 이야기가 오갔다.', people: [['마쓰무라', '일자리를 찾는 가난한 서생'], ['친구', '방을 함께 쓰는 이야기꾼'], ['안주인', '아래층 나막신 가게 주인']], svg: () => page(sheet(`
        ${link(240, 330, 600, 330, '셋집 주인')}${link(600, 330, 980, 330, '한 방 친구')}${link(980, 330, 1350, 330, '날마다 화제')}
        ${cam(240, 330, 'okami', '안주인', '게다 가게 안주인|아래층에 산다', 0.9)}
        ${cam(600, 330, 'matsumura', '마쓰무라 다케시', '가난한 서생|일자리도 돈도 없다', 1)}
        ${cam(980, 330, 'tomo', '친구', '같은 방의 서생|야담책을 즐겨 읽는다', 1)}
        ${newspaper(1240, 210, 220, 250, -4, [['신사 도둑', 36, 60], ['5만 엔은 어디에', 22, 96, 400]], false)}
        <text x="1350" y="520" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="27" fill="${INK}">신사 도둑 사건</text>
        ${dash('M1350 545V610')}${qmark(1350, 642, '현상금 5천 엔…?', 38)}`), '#e6d9bd') },

    // 8. 그날(4) — 책상 위에 아침엔 없던 2전 동화
    { cap: '어느 봄날 오후, 마쓰무라의 책상 위에 아침엔 없던 2전 동화가 놓여 있었다.', sfx: 'thud', svg: () => { const clip = uid('st'); return page(sixMat({
        people: kneel({ x: 470, y: 718, h: 300, lean: 18, arm: 'M.16 -.38L.32 -.33', hair: 'mop' }),
        desk: `<circle cx="690" cy="652" r="70" fill="url(#sb-lamp)"/><ellipse cx="690" cy="652" rx="18" ry="6" fill="${COPPER}" filter="url(#sb-cut)"/><ellipse cx="687" cy="650" rx="9" ry="2.5" fill="#d9a070"/>${sparkle(704, 634, 16)}`,
        stair: `<rect x="1170" y="718" width="200" height="58" fill="#120e0c"/><clipPath id="${clip}"><rect x="1100" y="0" width="340" height="724"/></clipPath>
          <g clip-path="url(#${clip})">${kimono({ x: 1270, y: 850, h: 300, flip: true, hair: 'crop', towel: true })}</g>
          <g fill="#6e5238"><rect x="1180" y="690" width="10" height="86"/><rect x="1350" y="690" width="10" height="86"/><rect x="1180" y="738" width="180" height="7" opacity=".8"/><rect x="1180" y="764" width="180" height="7" opacity=".8"/></g>
          <text x="1100" y="640" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="#6e5238" opacity=".85" transform="rotate(-6 1100 640)">삐걱, 삐걱</text>` })); } },

    // 9. 남은 것들 — 신사의 명함, 반쯤 빈 가죽 가방, 조금 가벼운 2전 동화
    { cap: '남은 것은 신사의 명함과 반쯤 빈 가죽 가방, 그리고 이상하게 가벼운 동전 한 닢.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/>
        ${[[330, 430, 'card'], [800, 430, 'bag'], [1270, 430, 'coin']].map(([x, y, k]) => { const id = uid('lens'); return `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#${id})">${k === 'card' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${OAK}"/><rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="url(#sb-boards)" opacity=".35"/>
              <g transform="rotate(-7 ${x} ${y})"><g filter="url(#sb-cut)"><rect x="${x - 92}" y="${y - 168}" width="184" height="330" fill="#f1ede2"/></g>
                ${vtext(x + 56, y - 126, '도쿄 아사히 신문', 22)}${vtext(x + 24, y - 100, '사회부 기자', 22)}${vtext(x - 36, y - 84, '사와다 신키치', 36, INK, 700)}</g>`
            : k === 'bag' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${LINO}"/>
              <g filter="url(#sb-cut)"><rect x="${x - 160}" y="${y - 120}" width="320" height="230" rx="18" fill="#6e3b22"/></g><rect x="${x - 136}" y="${y - 96}" width="272" height="182" rx="8" fill="#1e120b"/>
              ${[[-120, -80], [-120, -36], [-64, -80]].map(([a, b]) => `<rect x="${x + a}" y="${y + b}" width="50" height="38" fill="#ced6dc"/><rect x="${x + a + 18}" y="${y + b}" width="12" height="38" fill="${LIGHT}"/>`).join('')}
              <rect x="${x + 10}" y="${y + 20}" width="70" height="10" fill="${LIGHT}" transform="rotate(-18 ${x + 45} ${y + 25})"/><rect x="${x - 30}" y="${y + 50}" width="60" height="9" fill="${LIGHT}" transform="rotate(12 ${x} ${y + 54})"/>
              <rect x="${x - 20}" y="${y - 132}" width="40" height="16" fill="${GOLD}"/>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#d8c9a6"/>
              <g filter="url(#sb-cut)" fill="${OAKD}"><rect x="${x - 8}" y="${y - 120}" width="16" height="250"/><rect x="${x - 70}" y="${y + 124}" width="140" height="18" rx="6"/><circle cx="${x}" cy="${y - 124}" r="12"/></g>
              <g transform="rotate(-9 ${x} ${y - 120})"><rect x="${x - 150}" y="${y - 126}" width="300" height="12" rx="6" fill="${OAKD}"/>
                <path d="M${x - 140} ${y - 120}L${x - 180} ${y - 40}M${x - 140} ${y - 120}L${x - 100} ${y - 40}M${x + 140} ${y - 120}L${x + 100} ${y - 40}M${x + 140} ${y - 120}L${x + 180} ${y - 40}" stroke="${INK}" stroke-width="3"/>
                <path d="M${x - 190} ${y - 40}Q${x - 140} ${y - 10} ${x - 90} ${y - 40}Z" fill="#8a8d88"/><path d="M${x + 90} ${y - 40}Q${x + 140} ${y - 10} ${x + 190} ${y - 40}Z" fill="#8a8d88"/>
                <ellipse cx="${x - 140}" cy="${y - 46}" rx="30" ry="9" fill="${COPPER}"/><ellipse cx="${x + 140}" cy="${y - 46}" rx="30" ry="9" fill="${COPPER}"/>${sparkle(x + 160, y - 64, 12)}</g>
              <text x="${x - 130}" y="${y + 70}" text-anchor="middle" font-family="Nanum Pen Script" font-size="34" fill="${INK}">내 동전</text><text x="${x + 120}" y="${y + 20}" text-anchor="middle" font-family="Nanum Pen Script" font-size="34" fill="${RED}">책상 위의 것</text>`}</g>`; }).join('')}
        <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="330" y="722">신문기자라던 신사의 명함</text><text x="800" y="722">반쯤 빈 가죽 가방</text><text x="1270" y="722">조금 가벼운 2전 동화</text></g>`, '#e6d9bd') },

    // 10. 물음표 — 코르크 판
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 240], [1300, 240], [300, 660], [1300, 660]].map(([x, y]) => `<path d="M800 450L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="330" width="240" height="250" fill="#f3ead3" transform="rotate(2 800 455)"/></g>${coin(800, 440, 82, false)}<circle cx="800" cy="344" r="12" fill="${RED}"/>
        <text x="800" y="562" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${INK}">2전 동화</text>
        ${[[300, 240, '5만 엔은|어디에 숨었을까?', -4], [1300, 240, '신사는 그 돈을|어떻게 들고 나갔나?', 3], [300, 660, '동전은 왜|조금 가벼울까?', 2], [1300, 660, '누가 책상 위에|동전을 놓았을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 200}" y="${y - 100}" width="400" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 11. 탐정 — 형사가 되어 지배인실부터
    { cap: '먼저 형사가 되어 사건을 쫓는다. 신사가 30분 머문 지배인실부터 살펴보자.', svg: () => { const sky = uid('win'); return page(`
        ${grad(sky, '#9fb3c8', '#dcd6c4', '#eee0c2')}<rect width="1600" height="900" fill="${PLASTER}"/>
        <rect y="560" width="1600" height="200" fill="${OAK}"/>${[60, 300, 540, 780, 1020, 1260].map((x) => `<rect x="${x}" y="580" width="200" height="160" fill="none" stroke="${OAKD}" stroke-width="5"/>`).join('')}<rect y="556" width="1600" height="10" fill="${OAKD}"/>
        <rect y="760" width="1600" height="140" fill="${LINO}"/>
        <rect x="1060" y="190" width="300" height="320" fill="url(#${sky})"/>${[0, 1, 2].map((k) => `<path d="M${1060 + k * 100} 440L${1160 + k * 100} 390L${1160 + k * 100} 440Z" fill="#59606c"/>`).join('')}<rect x="1060" y="440" width="300" height="70" fill="#59606c"/><path d="M1280 440L1288 260L1306 260L1314 440Z" fill="#6e4232"/><circle cx="1304" cy="246" r="16" fill="#8f8a86" opacity=".6"/><circle cx="1326" cy="228" r="13" fill="#8f8a86" opacity=".45"/>
        <rect x="1060" y="190" width="300" height="320" fill="none" stroke="${SASH}" stroke-width="14"/><rect x="1060" y="346" width="300" height="10" fill="${SASH}"/><rect x="1205" y="190" width="10" height="320" fill="${SASH}"/><rect x="1044" y="506" width="332" height="16" fill="#f3ece0"/>
        <rect x="748" y="150" width="4" height="120" fill="${INK}"/><ellipse cx="750" cy="284" rx="40" ry="28" fill="#f0ece0" filter="url(#sb-cut)"/>
        <g filter="url(#sb-cut)"><path d="M520 600L1000 600L1040 660L480 660Z" fill="#6a4a2e"/><rect x="480" y="660" width="560" height="22" fill="${OAKD}"/><rect x="500" y="682" width="110" height="200" fill="${OAK}"/><rect x="910" y="682" width="110" height="200" fill="${OAK}"/></g>
        ${[720, 760, 800].map((y) => `<rect x="526" y="${y}" width="58" height="5" fill="${OAKD}"/><rect x="936" y="${y}" width="58" height="5" fill="${OAKD}"/>`).join('')}
        <circle cx="640" cy="626" r="70" fill="url(#sb-lamp)" opacity=".75"/><circle cx="790" cy="632" r="60" fill="url(#sb-lamp)" opacity=".75"/><circle cx="930" cy="600" r="80" fill="url(#sb-lamp)" opacity=".75"/>
        ${ashtray(640, 640, false)}<rect x="770" y="626" width="44" height="22" fill="#f1ede2" transform="rotate(-8 792 637)" filter="url(#sb-cut)"/>${phone(930, 640, 1.25)}
        <ellipse cx="560" cy="636" rx="44" ry="9" fill="#f3ece0" filter="url(#sb-cut)"/>
        <g filter="url(#sb-cut)" fill="${OAKD}"><rect x="720" y="760" width="110" height="16"/><rect x="726" y="776" width="10" height="124"/><rect x="814" y="776" width="10" height="124"/><rect x="720" y="610" width="12" height="166"/><rect x="818" y="610" width="12" height="166"/><rect x="720" y="610" width="110" height="14"/></g>
        ${suit({ x: 1240, y: 800, h: 330, flip: true })}
        ${keiji({ x: 250, y: 990, h: 690, note: true })}`); } },

    // 12. 빈 진상 페이지 — 장 넷
    { cap: '도둑의 돈과 책상 위의 동전. 두 이야기는 어디서 만날까?', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['신사 도둑', '거스름돈 한 닢', '잿날 밤', '이튿날 아침'].map((t, i) => { const x = 290 + i * 340; return `
          <g filter="url(#sb-cut)"><rect x="${x - 130}" y="190" width="260" height="340" rx="6" fill="#e6d9bd"/></g><rect x="${x - 114}" y="206" width="228" height="308" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="584" text-anchor="middle" font-family="Gowun Batang" font-size="30" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
