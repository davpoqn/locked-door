// 〈음수〉 시작 그림책 — 1927~1928년 도쿄. 스미다강 가 아사쿠사의 오야마다 저택(일본관·서양관), 인물·관계, 협박장, 천장 위의 소리,
// 아즈마바시 기선 발착소의 아침, 남은 흔적, 사라진 작가의 빈집, 질문, 탐정(우에노 제실박물관), 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기·결말은 그리지 않는다
// (협박장을 쓴 손, 천장 위에 있던 사람, 강에서 떠오른 이의 이름과 모습도 보여 주지 않는다).
G.registerStory('04-injuu', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, HEAD } = K;
  const LIGHT = '#e9dfc8', SAND = '#c2ab84', SHOJI = '#eee8d8', KI = '#8c6b2e', KID = '#5e4720', BG = '#e6d9bd';
  let seq = 0; const uid = (p) => `sb-ij-${p}${++seq}`;
  const n3 = (v) => Math.round(v * 1000) / 1000;
  const L = (a, b, t) => a + (b - a) * t;

  // ───────── 사람: 키트의 person 과 같은 좌표(발끝 0, 키 1, 오른쪽을 본다) ─────────
  const wear = (o, inner, cut) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none"${cut ? ' filter="url(#sb-cut)"' : ''}>${inner}</g>`;
  const FEDORA = '<path d="M-.065 -.955C-.07 -1.035-.04 -1.045 0 -1.032C.04 -1.045.07 -1.035.065 -.955Z"/><ellipse cy="-.955" rx=".11" ry=".018"/>';
  const BOWLER = '<path d="M-.064 -.952C-.068 -1.045.068 -1.045.064 -.952Z"/><ellipse cy="-.952" rx=".092" ry=".016"/>';
  const HUNT = '<path d="M-.072 -.93C-.08 -.995-.02 -1.012.035 -.998C.075 -.99.1 -.97.14 -.945L.06 -.932Z"/>';
  const KASA = '<path d="M-.17 -.95L0 -1.07L.17 -.95Z"/>';
  // 기모노 여인: 둥근 쪽머리(비녀·빗), 오비와 뒤로 부푼 매듭, 늘어진 소매. sit=정좌. pose: stand|point|fear|read(앉아서 편지)
  function kimonoW(o) {
    const { x, y, h, flip = false, pose = 'stand', sit = false, rot = 0 } = o;
    const c = o.color || INK, obi = o.obi || '#2a1d14', d = sit ? 0.36 : 0, Y = (v) => n3(v + d), id = uid('kw');
    const S = (p) => p.replace(/\{(-?[\d.]+)\}/g, (_, v) => Y(+v));
    const body = sit
      ? 'M.035 -.49C.08 -.482.108 -.462.11 -.42L.104 -.26C.16 -.245.235 -.2.255 -.12C.268 -.05.258 0 .225 0L-.135 0C-.158 0-.168 -.04-.158 -.1L-.116 -.4C-.116 -.452-.098 -.482-.06 -.49Z'
      : 'M.035 -.85C.08 -.842.108 -.822.11 -.78L.102 -.6L.098 -.3C.1 -.14.11 -.05.124 0L-.1 0C-.102 -.1-.104 -.25-.106 -.4L-.116 -.76C-.116 -.812-.098 -.842-.06 -.85Z';
    const ob = sit ? -0.28 : -0.64;
    const check = o.check ? `<clipPath id="${id}" clipPathUnits="userSpaceOnUse"><path d="${body}"/></clipPath><g clip-path="url(#${id})" stroke="${o.check}" stroke-width=".008" opacity=".75">${[-0.09, -0.05, -0.01, 0.03, 0.07, 0.11, 0.15, 0.19, 0.23].map((v) => `<path d="M${v} -1V0"/>`).join('')}${[-0.82, -0.76, -0.7, -0.46, -0.4, -0.34, -0.28, -0.22, -0.16, -0.1, -0.04].map((v) => `<path d="M-.2 ${Y(v)}H.3"/>`).join('')}</g>` : '';
    const sl = 'stroke="rgba(0,0,0,.4)" stroke-width=".005"';
    const arms = {
      stand: `<path d="${S('M.02 {-.8}L.1 {-.79}L.12 {-.56}Q.112 {-.5}.06 {-.5}L.02 {-.53}Z')}" fill="${c}" ${sl}/><circle cx=".135" cy="${Y(-0.6)}" r=".017" fill="${INK}"/>`,
      point: `<path d="${S('M.05 {-.8}L.16 {-.9}L.215 {-1.0}')}" stroke="${c}" stroke-width=".04" fill="none" stroke-linecap="round"/><path d="${S('M.04 {-.79}L.165 {-.915}L.175 {-.82}Q.16 {-.69}.1 {-.68}L.04 {-.72}Z')}" fill="${c}" ${sl}/><circle cx=".218" cy="${Y(-1.005)}" r=".016" fill="${INK}"/><path d="${S('M.222 {-1.01}L.238 {-1.048}')}" stroke="${INK}" stroke-width=".012" stroke-linecap="round"/>`,
      fear: `<path d="${S('M.12 {-.76}L.08 {-.87}')}" stroke="${c}" stroke-width=".035" stroke-linecap="round"/><path d="${S('M.03 {-.8}L.13 {-.79}L.142 {-.6}Q.12 {-.55}.07 {-.6}L.04 {-.66}Z')}" fill="${c}" ${sl}/><circle cx=".075" cy="${Y(-0.88)}" r=".017" fill="${INK}"/>`,
      read: `<path d="M.03 -.44L.13 -.43L.18 -.33L.15 -.2L.05 -.22Z" fill="${c}" ${sl}/><circle cx=".19" cy="-.355" r=".016" fill="${INK}"/>`,
    }[pose] || '';
    const obiP = `<path d="M-.114 ${ob}L.106 ${ob}L.104 ${n3(ob + 0.14)}L-.11 ${n3(ob + 0.14)}Z" fill="${obi}"/><path d="M-.11 ${n3(ob - 0.02)}L-.172 ${n3(ob - 0.012)}C-.184 ${n3(ob + 0.06)}-.182 ${n3(ob + 0.15)}-.168 ${n3(ob + 0.21)}L-.106 ${n3(ob + 0.2)}Z" fill="${obi}"/><path d="M-.112 ${n3(ob + 0.075)}L.105 ${n3(ob + 0.075)}" stroke="#b0473a" stroke-width=".01"/>`;
    const head = `<g fill="${INK}"><rect x="-.028" y="${Y(-0.88)}" width=".05" height=".045"/><circle cy="${Y(-0.912)}" r=".056"/><ellipse cx="-.008" cy="${Y(-0.932)}" rx=".058" ry=".04"/><ellipse cx="-.016" cy="${Y(-0.984)}" rx=".05" ry=".032"/><ellipse cx=".03" cy="${Y(-0.962)}" rx=".03" ry=".02"/><ellipse cx="-.062" cy="${Y(-0.892)}" rx=".03" ry=".034"/></g><path d="${S('M-.066 {-.99}L.03 {-1.014}')}" stroke="${GOLD}" stroke-width=".008"/><circle cx="-.068" cy="${Y(-0.99)}" r=".009" fill="${GOLD}"/>`;
    const feet = sit ? '' : `<ellipse cx=".03" cy="0" rx=".07" ry=".013" fill="${INK}"/><ellipse cx=".1" cy="-.006" rx=".022" ry=".009" fill="${LIGHT}"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -h : h} ${h})"${o.flat ? '' : ' filter="url(#sb-cut)"'}><path d="${body}" fill="${c}"/>${check}${obiP}<path d="M.004 ${Y(-0.85)}L.088 ${n3(ob)}" stroke="${LIGHT}" stroke-width=".012"/>${feet}${arms}${head}</g>`;
  }
  // 기모노 사내: 팔짱 낀 소매, 게다. hat: bowler|hunt|kasa
  const kimonoM = (o) => wear(o, `<path d="M.035 -.84C.08 -.83.118 -.82.122 -.77L.116 -.3L.108 -.05L-.1 -.05L-.11 -.3L-.122 -.77C-.118 -.82-.08 -.83-.035 -.84Z"/>
      <rect x="-.05" y="-.72" width=".2" height=".14" rx=".04"/><path d="M0 -.84L.07 -.62" stroke="${LIGHT}" stroke-width=".01"/>
      <g fill="${INK}"><rect x="-.026" y="-.875" width=".05" height=".04"/><circle cy="-.915" r=".066"/>${{ bowler: BOWLER, hunt: HUNT, kasa: KASA }[o.hat] || ''}<rect x="-.07" y="-.05" width=".17" height=".018"/><rect x="-.06" y="-.034" width=".03" height=".034"/><rect x=".05" y="-.034" width=".03" height=".034"/></g>`, true);
  // 양복 사내들
  const writer = (o) => person({ ...o, kind: 'man', pose: o.pose || 'book', book: !o.pose || o.pose === 'book' }) + wear(o, FEDORA);
  const bowlerMan = (o) => person({ ...o, kind: 'man' }) + wear(o, BOWLER);
  const huntMan = (o) => person({ ...o, kind: 'man' }) + wear(o, HUNT);
  const police = (o) => person({ ...o, kind: 'man', acc: 'cap' }) + wear(o, '<path d="M-.1 -.46L-.19 -.1" stroke="#b9b8b0" stroke-width=".018"/><rect x="-.074" y="-.958" width=".15" height=".016" fill="#b9b8b0"/>');

  // ───────── 옆얼굴 카메오(200×240 상자, 오른쪽을 본다) ─────────
  const SUIT = `<path d="M24 240C34 212 62 198 86 194L136 188C162 198 186 214 196 240Z"/><path d="M126 184L150 190L140 214Z" fill="${LIGHT}"/>`;
  const P = {
    // 사무카와: 중절모
    samu: `<g transform="translate(6 14) scale(.94)"><path d="${HEAD}"/>${SUIT}<path d="M74 58C70 34 86 18 108 22C120 14 140 14 152 24C162 34 164 48 160 58Z"/><path d="M30 64Q110 48 198 56Q196 68 150 70Q100 74 30 64Z"/><path d="M76 54L160 52" stroke="#5a4a3e" stroke-width="7"/></g>`,
    // 시즈코: 둥근 쪽머리, 비녀, 빗, 기모노 깃
    shiz: `<g transform="translate(12 30) scale(.86)"><path d="M14 240C26 214 58 198 84 192L134 186C160 196 186 214 198 240Z"/><path d="${HEAD}"/>
      <ellipse cx="96" cy="94" rx="36" ry="32"/><ellipse cx="62" cy="144" rx="24" ry="26"/><ellipse cx="104" cy="22" rx="46" ry="28"/><ellipse cx="146" cy="50" rx="28" ry="18"/>
      <path d="M40 32L164 6" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="32" r="8" fill="${GOLD}"/><path d="M118 44Q140 28 164 38" stroke="${GOLD}" stroke-width="6" fill="none"/>
      <path d="M86 190C104 204 122 222 134 240" stroke="${LIGHT}" stroke-width="7" fill="none"/><path d="M98 188C116 202 136 222 150 240" stroke="${KI}" stroke-width="10" fill="none"/></g>`,
    // 로쿠로: 둥근 중산모, 콧수염
    roku: `<g transform="translate(6 16) scale(.94)"><path d="${HEAD}"/>${SUIT}<path d="M78 60C74 22 98 8 120 8C146 8 166 24 162 60Z"/><path d="M40 64Q118 50 196 62Q192 72 118 70Q56 72 40 64Z"/><path d="M80 56L162 56" stroke="#5a4a3e" stroke-width="6"/><path d="M158 126C168 121 181 124 188 131C180 138 168 138 157 133Z"/></g>`,
    // 히라타 이치로: 숱 많은 머리, 학생복 깃
    hira: `<g transform="translate(8 18) scale(.92)"><path d="M20 240C30 214 60 200 82 198L140 194C166 204 188 220 198 240Z"/><path d="${HEAD}"/>
      <path d="M62 132C40 90 52 34 108 22C146 14 178 34 180 64C172 60 164 60 158 64C164 72 162 80 154 84C146 70 128 66 112 70C98 76 90 96 90 130Z"/><path d="M60 72L42 58L66 60ZM86 30L76 10L100 24ZM128 18L134 0L146 20Z"/>
      <path d="M80 176L136 170L140 204L82 210Z"/><path d="M82 178L136 172" stroke="${LIGHT}" stroke-width="3"/><circle cx="152" cy="224" r="6" fill="${GOLD}"/></g>`,
    // 오에 슌데이: 얼굴을 모른다
    shun: `<g transform="translate(8 18) scale(.92)" fill="#463b46"><path d="M24 240C34 212 62 198 86 194L136 188C162 198 186 214 196 240Z"/><path d="${HEAD}"/></g>`,
    // 혼다: 헌팅캡, 귀에 꽂은 연필
    honda: `<g transform="translate(6 18) scale(.94)"><path d="${HEAD}"/>${SUIT}<path d="M64 74C58 40 96 22 138 28C160 32 174 46 174 60L200 70C192 78 170 78 150 76L64 86Z"/><path d="M84 100L122 88" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/></g>`,
  };
  function cam(cx, cy, prof, name, line, s = 1, o = {}) {
    const rx = 92 * s, ry = 112 * s, id = uid('cam');
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${o.bg || LIGHT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${prof}</g>${o.over || ''}</g>
      <rect x="${cx - 125}" y="${cy + ry + 22}" width="250" height="46" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 54}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="28" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${cy + ry + 100 + i * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const link = (x1, y1, x2, y2, label, dashed) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, w = label.length * 24 + 40;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${dashed ? RED : INK}" stroke-width="4" ${dashed ? 'stroke-dasharray="14 12"' : ''}/>
      <rect x="${mx - w / 2}" y="${my - 25}" width="${w}" height="48" rx="24" fill="${dashed ? RED : INK}"/><text x="${mx}" y="${my + 8}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">${label}</text>`;
  };
  const qnote = (x, y1, y2, text) => `<path d="M${x} ${y1}L${x} ${y2 - 34}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12"/><circle cx="${x}" cy="${y2}" r="32" fill="${RED}"/><text x="${x}" y="${y2 + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y2 + 76}" text-anchor="middle" font-family="Nanum Pen Script" font-size="40" fill="${RED}">${text}</text>`;
  const paperBg = () => `<rect width="1600" height="900" fill="${BG}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/><rect x="60" y="60" width="1480" height="780" fill="none" stroke="#bba77c" stroke-width="3"/>`;

  // ───────── 풍경 조각 ─────────
  const stars = (n, seed, ymax) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(130 + r() * ymax)}" r="${(1.2 + r() * 1.8).toFixed(1)}" fill="#fff7dd" opacity="${(0.4 + r() * 0.5).toFixed(2)}"/>`).join(''); };
  function cityline(x0, x1, base, c, seed) {
    const r = rnd(seed); let g = '', x = x0;
    while (x < x1) { const w = 50 + r() * 70, h = 24 + r() * 44, t = 10 + r() * 10; g += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${(w + 2).toFixed(0)}" height="${h.toFixed(0)}"/><path d="M${(x - 6).toFixed(0)} ${(base - h).toFixed(0)}L${(x + 8).toFixed(0)} ${(base - h - t).toFixed(0)}L${(x + w - 8).toFixed(0)} ${(base - h - t).toFixed(0)}L${(x + w + 6).toFixed(0)} ${(base - h).toFixed(0)}Z"/>`; x += w; }
    return `<g fill="${c}">${g}</g>`;
  }
  // 2층 목조 상가 줄(지붕·차양, 몇 집은 불 켜진 창)
  function rowHouses(x0, x1, base, c, seed, lit = 0.4) {
    const r = rnd(seed); let g = '', w2 = '', x = x0;
    while (x < x1 - 40) {
      const w = Math.min(90 + r() * 60, x1 - x), h = 96 + r() * 40;
      g += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/><path d="M${(x - 8).toFixed(0)} ${(base - h + 4).toFixed(0)}L${(x + 12).toFixed(0)} ${(base - h - 20).toFixed(0)}L${(x + w - 12).toFixed(0)} ${(base - h - 20).toFixed(0)}L${(x + w + 8).toFixed(0)} ${(base - h + 4).toFixed(0)}Z"/><rect x="${(x - 6).toFixed(0)}" y="${(base - h * 0.48).toFixed(0)}" width="${(w + 12).toFixed(0)}" height="8"/>`;
      if (r() < lit) w2 += `<rect x="${(x + w * 0.22).toFixed(0)}" y="${(base - h + 16).toFixed(0)}" width="${(w * 0.56).toFixed(0)}" height="${(h * 0.24).toFixed(0)}" fill="${WARM}" opacity=".7"/>`;
      x += w + 4;
    }
    return `<g fill="${c}" filter="url(#sb-cut)">${g}</g>${w2}`;
  }
  // 아사쿠사 오층탑과 본당
  function pagoda(x, base, s, c) {
    let g = `<rect x="${x - 3 * s}" y="${base - 330 * s}" width="${6 * s}" height="${84 * s}"/>`;
    for (let r = 0; r < 7; r++) g += `<ellipse cx="${x}" cy="${base - 316 * s + r * 9 * s}" rx="${9 * s}" ry="${2.6 * s}"/>`;
    for (let k = 0; k < 5; k++) {
      const th = 50 * s, y0 = base - k * th, w = (150 - k * 14) * s, bw = w * 0.42, ry = y0 - th + 8 * s;
      g += `<rect x="${x - bw / 2}" y="${y0 - th}" width="${bw}" height="${th}"/><path d="M${x - w / 2} ${ry - 12 * s}Q${x - w * 0.3} ${ry - 2 * s} ${x - bw * 0.5} ${ry - 20 * s}L${x + bw * 0.5} ${ry - 20 * s}Q${x + w * 0.3} ${ry - 2 * s} ${x + w / 2} ${ry - 12 * s}L${x + w / 2 - 8 * s} ${ry}L${x - w / 2 + 8 * s} ${ry}Z"/>`;
    }
    return `<g fill="${c}">${g}</g>`;
  }
  const temple = (x, base, c) => `<g fill="${c}"><rect x="${x - 110}" y="${base - 60}" width="220" height="60"/><path d="M${x - 170} ${base - 50}Q${x - 130} ${base - 56} ${x - 100} ${base - 120}L${x + 100} ${base - 120}Q${x + 130} ${base - 56} ${x + 170} ${base - 50}L${x + 150} ${base - 44}L${x - 150} ${base - 44}Z"/><path d="M${x - 60} ${base - 120}L${x} ${base - 150}L${x + 60} ${base - 120}Z"/></g>`;
  function pine(x, y, s, c) {
    return `<g fill="${c}"><path d="M${x - 6 * s} ${y}C${x - 10 * s} ${y - 40 * s} ${x + 14 * s} ${y - 70 * s} ${x - 4 * s} ${y - 110 * s}L${x + 6 * s} ${y - 112 * s}C${x + 24 * s} ${y - 70 * s} ${x + 2 * s} ${y - 40 * s} ${x + 8 * s} ${y}Z"/>
      ${[[-30, -110, 46, 14], [26, -92, 40, 12], [-6, -134, 36, 12], [40, -126, 28, 10], [-48, -84, 30, 10]].map(([a, b, rx, ry]) => `<ellipse cx="${x + a * s}" cy="${y + b * s}" rx="${rx * s}" ry="${ry * s}"/>`).join('')}</g>`;
  }
  // 버드나무 가지(강가)
  function willow(x0, x1, top, seed, c) {
    const r = rnd(seed); let g = '';
    for (let x = x0; x < x1; x += 14 + r() * 12) {
      const len = 160 + r() * 180, sw = (r() - 0.5) * 30;
      const d = `M${x.toFixed(0)} ${top}C${(x + 16).toFixed(0)} ${(top + len * 0.3).toFixed(0)} ${(x + sw).toFixed(0)} ${(top + len * 0.7).toFixed(0)} ${(x + sw * 0.6).toFixed(0)} ${(top + len).toFixed(0)}`;
      g += `<path d="${d}" stroke="${c}" stroke-width="2.5" fill="none"/><path d="${d}" stroke="${c}" stroke-width="9" fill="none" stroke-dasharray="7 9" stroke-linecap="round"/>`;
    }
    return `<g filter="url(#sb-cut)">${g}</g>`;
  }
  // 옛 아즈마바시: 활 모양 철 트러스 세 경간. (x0,y0)→(x1,y1) 상판, 아치 높이 h0→h1
  function bridge(x0, y0, x1, y1, h0, h1, c, lit = true) {
    let g = '', lamps = '';
    g += `<path d="M${x0} ${y0}L${x1} ${y1}L${x1} ${y1 + L(16, 7, 1)}L${x0} ${y0 + 16}Z"/><path d="M${x0} ${y0 - 14}L${x1} ${y1 - 6}" stroke="${c}" stroke-width="3" fill="none"/>`;
    for (let i = 0; i < 3; i++) {
      const t0 = i / 3, t1 = (i + 1) / 3, ax = L(x0, x1, t0), ay = L(y0, y1, t0), bx = L(x0, x1, t1), by = L(y0, y1, t1), hh = L(h0, h1, (t0 + t1) / 2), cy = (ay + by) / 2 - 2 * hh, sw = L(9, 4, (t0 + t1) / 2);
      g += `<path d="M${ax} ${ay}Q${(ax + bx) / 2} ${cy} ${bx} ${by}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
      for (let j = 1; j < 10; j++) { const t = j / 10, px = L(ax, bx, t), py = L(ay, by, t), qy = (1 - t) ** 2 * ay + 2 * t * (1 - t) * cy + t * t * by; g += `<path d="M${px} ${py}L${px} ${qy}" stroke="${c}" stroke-width="${sw * 0.35}"/>`; if (j % 2) { const t2 = (j + 1) / 10, px2 = L(ax, bx, t2), qy2 = (1 - t2) ** 2 * ay + 2 * t2 * (1 - t2) * cy + t2 * t2 * by; g += `<path d="M${px} ${py}L${px2} ${qy2}" stroke="${c}" stroke-width="${sw * 0.25}"/>`; } }
      const pw = L(30, 12, t0);
      g += `<rect x="${ax - pw / 2}" y="${ay}" width="${pw}" height="${L(70, 28, t0)}"/>`;
      if (lit) lamps += `<path d="M${ax} ${ay}L${ax} ${ay - L(46, 20, t0)}" stroke="${c}" stroke-width="${L(4, 2, t0)}"/><circle cx="${ax}" cy="${ay - L(46, 20, t0)}" r="${L(6, 3, t0)}" fill="${WARM}"/><circle cx="${ax}" cy="${ay - L(46, 20, t0)}" r="${L(46, 22, t0)}" fill="url(#sb-lamp)" opacity=".6"/>`;
    }
    return `<g fill="${c}" stroke-linecap="round" filter="url(#sb-cut)">${g}</g>${lamps}`;
  }
  // 스미다강 합승 기선(오른쪽으로 간다)
  const steamer = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      ${[[-30, -112, 16], [-54, -136, 22], [-88, -150, 28], [-130, -158, 32]].map(([a, b, r], i) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#d9d2c4" opacity="${(0.5 - i * 0.1).toFixed(2)}"/>`).join('')}
      <g filter="url(#sb-cut)"><path d="M-130 0L140 -8L120 24L-112 24Z" fill="#161b22"/><rect x="-100" y="-40" width="160" height="40" fill="#2a2f38"/><rect x="-108" y="-46" width="176" height="8" fill="#161b22"/>
      ${[-86, -56, -26, 4, 34].map((wx) => `<rect x="${wx}" y="-32" width="18" height="16" fill="${WARM}"/>`).join('')}
      <rect x="-34" y="-94" width="20" height="50" fill="#161b22"/><rect x="-34" y="-86" width="20" height="6" fill="${RED}"/></g>
      <path d="M-130 12Q-180 18 -240 34M-112 22Q-160 34 -200 52" stroke="#9fb0b4" stroke-width="3" fill="none" opacity=".45"/></g>`;
  // 아치 창(박물관)
  const archWin = (cx, top, w, h) => `<g filter="url(#sb-cut)"><path d="M${cx - w / 2 - 14} ${top + w / 2}A${w / 2 + 14} ${w / 2 + 14} 0 0 1 ${cx + w / 2 + 14} ${top + w / 2}L${cx + w / 2 + 14} ${top + h + 14}L${cx - w / 2 - 14} ${top + h + 14}Z" fill="#6a5846"/></g>
      <path d="M${cx - w / 2} ${top + w / 2}A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${top + w / 2}L${cx + w / 2} ${top + h}L${cx - w / 2} ${top + h}Z" fill="#aab6c4"/>
      <path d="M${cx - w / 2} ${top + h * 0.62}H${cx + w / 2}V${top + h}H${cx - w / 2}Z" fill="#c9d0d6"/>
      <g stroke="#6a5846" stroke-width="7"><path d="M${cx} ${top}V${top + h}"/><path d="M${cx - w / 2} ${top + w / 2}H${cx + w / 2}"/><path d="M${cx - w / 2} ${top + h * 0.62}H${cx + w / 2}"/><path d="M${cx - w / 2} ${top + h * 0.81}H${cx + w / 2}"/></g>`;
  // 목조 보살 입상(연화좌, 광배, 시무외인)
  const bosatsu = (x, base, s, c) => `<g fill="${c}">
      <circle cx="${x}" cy="${base - 236 * s}" r="${40 * s}" fill="none" stroke="${c}" stroke-width="${6 * s}"/><circle cx="${x}" cy="${base - 236 * s}" r="${30 * s}" fill="none" stroke="${c}" stroke-width="${2 * s}"/>
      <ellipse cx="${x}" cy="${base - 8 * s}" rx="${54 * s}" ry="${10 * s}"/><rect x="${x - 44 * s}" y="${base - 28 * s}" width="${88 * s}" height="${20 * s}"/>
      ${[-36, -18, 0, 18, 36].map((a) => `<path d="M${x + a * s - 12 * s} ${base - 28 * s}Q${x + a * s} ${base - 58 * s} ${x + a * s + 12 * s} ${base - 28 * s}Z"/>`).join('')}
      <path d="M${x - 22 * s} ${base - 40 * s}L${x - 26 * s} ${base - 196 * s}Q${x} ${base - 214 * s} ${x + 26 * s} ${base - 196 * s}L${x + 22 * s} ${base - 40 * s}Z"/>
      <circle cx="${x}" cy="${base - 230 * s}" r="${17 * s}"/><ellipse cx="${x}" cy="${base - 252 * s}" rx="${9 * s}" ry="${11 * s}"/>
      <path d="M${x + 22 * s} ${base - 190 * s}L${x + 36 * s} ${base - 150 * s}L${x + 34 * s} ${base - 176 * s}" stroke="${c}" stroke-width="${8 * s}" fill="none" stroke-linecap="round"/>
      <path d="M${x - 24 * s} ${base - 190 * s}C${x - 46 * s} ${base - 150 * s} ${x - 30 * s} ${base - 100 * s} ${x - 44 * s} ${base - 50 * s}" stroke="${c}" stroke-width="${5 * s}" fill="none"/>
      <path d="M${x + 24 * s} ${base - 150 * s}C${x + 46 * s} ${base - 120 * s} ${x + 30 * s} ${base - 90 * s} ${x + 44 * s} ${base - 50 * s}" stroke="${c}" stroke-width="${5 * s}" fill="none"/></g>`;
  // 봉투(세로, 일본식)
  const envelope = (x, y, w, h, r, mark) => `<g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="#efe4cc"/>
      <rect x="${x + w / 2 - 34}" y="${y - h / 2 + 12}" width="24" height="30" fill="#b0473a"/>${mark ? `<circle cx="${x + w / 2 - 34}" cy="${y - h / 2 + 40}" r="18" fill="none" stroke="#7a2a2a" stroke-width="3"/>` : ''}
      <path d="M${x} ${y - h / 2 + 50}V${y + h / 2 - 26}M${x - 18} ${y - h / 2 + 70}V${y + h / 2 - 60}" stroke="#8a7a66" stroke-width="4" stroke-linecap="round"/></g>`;

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1 때와 곳: 해 질 녘 스미다강, 건너편 둑 위의 오야마다 저택(일본관 + 덧지은 서양관), 아즈마바시, 오층탑, 기선
    { cap: '시즈코에게 협박장이 왔다. 그날 밤 집 안에서 한 일이 분 단위로 적혀 있었다.', svg: () => page(`
        <defs><linearGradient id="sb-ij-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55607a"/><stop offset=".35" stop-color="#323d48"/><stop offset="1" stop-color="#1b2326"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>${stars(24, 7, 260)}
        <path d="M1420 120a40 40 0 1 0 26 70a33 33 0 1 1 -26 -70z" fill="#f3e6c4"/>
        ${cityline(0, 1600, 556, '#3a4160', 11)}${pagoda(360, 556, 0.82, '#2d3352')}${temple(530, 556, '#2d3352')}
        <rect y="580" width="1600" height="320" fill="url(#sb-ij-river)"/>
        ${rowHouses(0, 770, 548, '#262a3e', 3, 0.45)}${rowHouses(1330, 1640, 548, '#262a3e', 9, 0.5)}
        <g filter="url(#sb-cut)">
          <rect x="1080" y="336" width="228" height="170" fill="#7c7880"/><rect x="1070" y="324" width="248" height="16" fill="#55525c"/><rect x="1086" y="316" width="216" height="10" fill="#55525c"/>
          <path d="M766 476Q774 466 790 462L832 412L1044 412L1086 462Q1100 466 1106 476Z" fill="#23263a"/><rect x="832" y="402" width="212" height="12" fill="#1a1c2c"/><path d="M826 402l-10 -10 18 4zM1050 402l10 -10 -18 4z" fill="#1a1c2c"/>
        </g>
        ${[[1110, 360], [1218, 360]].map(([wx, wy]) => `<rect x="${wx}" y="${wy}" width="48" height="74" fill="${WARM}"/><path d="M${wx + 24} ${wy}V${wy + 74}M${wx} ${wy + 37}H${wx + 48}" stroke="#55525c" stroke-width="4"/><circle cx="${wx + 24}" cy="${wy + 37}" r="80" fill="url(#sb-lamp)" opacity=".5"/>`).join('')}
        <rect x="792" y="476" width="290" height="30" fill="#d2ae6a"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${800 + i * 29}" y="476" width="3" height="30" fill="#6b5232"/>`).join('')}
        ${pine(1060, 500, 1.1, '#1b2422')}
        <g filter="url(#sb-cut)"><rect x="770" y="500" width="560" height="50" fill="#6f6c68"/><rect x="766" y="496" width="568" height="8" fill="#8d8a84"/></g>
        ${Array.from({ length: 40 }, (_, i) => `<path d="M${772 + i * 14} 496l4 -7 4 7z" fill="${i % 3 ? '#4f6a46' : '#7a5a34'}"/>`).join('')}
        <rect y="548" width="1600" height="40" fill="#45434c"/>${Array.from({ length: 27 }, (_, i) => `<path d="M${i * 62 + (i % 2) * 20} 548v40" stroke="#34323a" stroke-width="3"/>`).join('')}<path d="M0 568H1600" stroke="#34323a" stroke-width="3"/>
        ${[1134, 1242, 960, 640, 300].map((rx, i) => `<path d="M${rx} 600V${740 - i * 20}" stroke="${WARM}" stroke-width="${i < 2 ? 12 : 6}" stroke-dasharray="18 14" opacity=".28"/>`).join('')}
        ${Array.from({ length: 9 }, (_, i) => `<path d="M${(i * 197) % 1500} ${620 + i * 30}h${60 + (i % 3) * 40}" stroke="#7d8da0" stroke-width="3" opacity=".35"/>`).join('')}
        ${bridge(-80, 720, 650, 576, 130, 46, '#151a2a')}
        ${steamer(560, 770, 1, false)}<text x="596" y="706" font-family="Gowun Batang" font-weight="700" font-size="30" fill="#efe4cc" opacity=".75">통 통</text>
        <path d="M1150 836L1530 830L1510 858L1170 860Z" fill="#11161a" filter="url(#sb-cut)"/>
        ${kimonoM({ x: 1420, y: 832, h: 160, hat: 'kasa', flip: true })}<path d="M1380 660L1330 890" stroke="${INK}" stroke-width="5"/>
        ${willow(-20, 240, -10, 5, '#1c2a20')}`) },

    // 2 사람들(1): 사무카와 ― 시즈코 ― 로쿠로
    { cap: '도쿄의 박물관에서 내 독자 시즈코를 만났다.', people: [['사무카와', '탐정소설을 쓰는 나'], ['오야마다 시즈코', '내 소설의 독자'], ['오야마다 로쿠로', '시즈코의 남편인 사업가']], svg: () => page(`
        ${paperBg()}
        ${link(330, 330, 800, 330, '애독자')}${link(800, 330, 1270, 330, '부부')}
        ${cam(330, 330, P.samu, '사무카와', '밝은 작풍의 탐정소설가|이 이야기의 ‘나’')}
        ${cam(800, 330, P.shiz, '오야마다 시즈코', '실업가의 젊은 아내|협박장에 떨고 있다')}
        ${cam(1270, 330, P.roku, '오야마다 로쿠로', '로쿠로쿠 상회의 실업가|아내보다 열 살 넘게 위')}
        ${qnote(800, 600, 690, '옷깃 사이로 보인 붉은 자국?')}`, BG) },

    // 3 사람들(2): 시즈코 ? 히라타 이치로 ? 오에 슌데이 ― 혼다
    { cap: '시즈코는 옛 연인이 보낸 편지라고 했다.', people: [['히라타 이치로', '시즈코의 옛 연인'], ['오에 슌데이', '좀처럼 모습을 보이지 않는 작가'], ['혼다', '작가를 찾아다니는 잡지사 기자']], svg: () => page(`
        ${paperBg()}
        ${link(250, 330, 640, 330, '옛 연인', true)}${link(640, 330, 1010, 330, '같은 사람?', true)}${link(1010, 330, 1380, 330, '담당 기자')}
        ${cam(250, 330, P.shiz, '시즈코', '오야마다 부인', 0.8)}
        ${cam(640, 330, P.hira, '히라타 이치로', '고향 시즈오카 시절의 청년|편지 속의 ‘복수자’')}
        ${cam(1010, 330, P.shun, '오에 슌데이', '음산한 괴기 탐정소설가|사람을 피해 숨어 산다', 1, { bg: '#2a2230', over: `<text x="1010" y="378" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="140" fill="${PAPER}" opacity=".85">?</text>` })}
        ${cam(1380, 330, P.honda, '혼다', '하쿠분칸 잡지사의|외근 기자', 0.85)}
        ${qnote(445, 356, 690, '남편에겐 숨긴 옛일')}`, BG) },

    // 4 협박장: 밤, 일본관 침실. 편지는 그녀의 그 밤을 분 단위로 알고 있다
    { cap: '처음 만난 건 1927년 가을이었다. 이듬해 2월에 받았다는 편지를 읽고 나는 한 작가를 떠올렸다.', dark: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2320"/>
        <rect width="1600" height="100" fill="#4a3a2c"/>${Array.from({ length: 17 }, (_, i) => `<rect x="${i * 100}" y="0" width="5" height="100" fill="#33281e"/>`).join('')}<rect y="96" width="1600" height="22" fill="#2f241b"/>
        <rect y="118" width="1600" height="566" fill="#6a5c48"/>
        <g filter="url(#sb-cut)"><rect x="100" y="130" width="440" height="554" fill="#4a3a2a"/></g><rect x="114" y="144" width="412" height="500" fill="#8c95a6"/>
        <path d="M150 300C220 280 260 330 330 300S440 260 520 290M200 300l-20 -40M260 300l10 -46M380 296l-16 -40M450 286l18 -38" stroke="#5d6578" stroke-width="10" fill="none" opacity=".55"/>
        <g stroke="#4a3a2a" stroke-width="4">${[1, 2, 3, 4, 5, 6, 7].map((k) => `<path d="M${114 + k * 51.5} 144V644"/>`).join('')}${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<path d="M114 ${144 + k * 50}H526"/>`).join('')}<path d="M320 144V644" stroke-width="10"/></g>
        <rect x="114" y="644" width="412" height="40" fill="#4a3a2a"/>
        <g filter="url(#sb-cut)"><rect x="1300" y="130" width="280" height="554" fill="#1f1915"/></g><rect x="1312" y="142" width="256" height="530" fill="#8a7c62"/><path d="M1440 142V672" stroke="#1f1915" stroke-width="6"/><ellipse cx="1418" cy="420" rx="9" ry="14" fill="#1f1915"/><ellipse cx="1462" cy="420" rx="9" ry="14" fill="#1f1915"/>
        <g filter="url(#sb-cut)"><path d="M1010 196l42 17 17 42 -17 42 -42 17 -42 -17 -17 -42 17 -42z" fill="#3a2a1c"/><rect x="975" y="310" width="70" height="160" fill="#3a2a1c"/></g>
        <circle cx="1010" cy="255" r="46" fill="#e6dac0"/>${Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2; return `<circle cx="${(1010 + Math.sin(a) * 38).toFixed(1)}" cy="${(255 - Math.cos(a) * 38).toFixed(1)}" r="3" fill="${INK}"/>`; }).join('')}
        <path d="M1010 255L996 231M1010 255L1010 219" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><rect x="988" y="326" width="44" height="130" fill="#6e5a3a"/><path d="M1010 326V430" stroke="${GOLD}" stroke-width="3"/><circle cx="1010" cy="438" r="12" fill="${GOLD}"/>
        <rect y="684" width="1600" height="216" fill="#77694a"/><rect y="684" width="1600" height="9" fill="#2b2722"/><path d="M0 780H1600M0 880H1600" stroke="#2b2722" stroke-width="8"/><path d="M420 693L380 780M1100 693L1130 780M720 780L700 880" stroke="#2b2722" stroke-width="7"/>
        <circle cx="660" cy="430" r="380" fill="url(#sb-lamp)" opacity=".55"/>
        <path d="M660 118V250" stroke="${INK}" stroke-width="3"/><path d="M618 296Q660 236 702 296Z" fill="#f6ecd2"/><circle cx="660" cy="290" r="10" fill="#fff4d6"/>
        <g filter="url(#sb-cut)"><rect x="690" y="700" width="200" height="16" fill="#86592f"/><rect x="700" y="716" width="14" height="60" fill="#5a3c22"/><rect x="866" y="716" width="14" height="60" fill="#5a3c22"/></g>
        ${kimonoW({ x: 540, y: 790, h: 360, sit: true, pose: 'read', color: KI, check: KID })}
        <g transform="rotate(-12 610 660)" filter="url(#sb-cut)"><rect x="596" y="632" width="54" height="40" fill="#efe4cc"/></g>
        ${envelope(300, 812, 70, 150, 74, true)}${envelope(400, 840, 70, 150, 98, true)}
        <g transform="rotate(-4 1180 660)" filter="url(#sb-cut)"><rect x="900" y="470" width="560" height="380" fill="#efe4cc"/>
          ${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M930 ${540 + k * 50}H1430" stroke="#c9a9a0" stroke-width="2"/>`).join('')}
          <g font-family="Nanum Pen Script" font-size="40" fill="${INK}"><text x="934" y="532">이를테면 나는 사흘 전,</text><text x="934" y="582">즉 1월 31일 밤…</text><text x="934" y="632">…… ……</text><text x="934" y="682">그대 집의 늦은 괘종시계가</text><text x="934" y="732">11시를 알렸다.</text></g>
          <text x="1430" y="812" text-anchor="end" font-family="Nanum Pen Script" font-size="44" fill="${RED}">복수자로부터</text></g>`, '#2a2320') },

    // 5 천장 위의 소리: 일본관 단면. 아래는 시즈코의 거실, 위는 어두운 천장 속(아무도 그리지 않는다)
    { cap: '시즈코는 그날 밤 옷장 위 천장에서 시계 소리를 들었다고 했다.', svg: () => page(`
        <defs><linearGradient id="sb-ij-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aabbf"/><stop offset="1" stop-color="#e3d6ba"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#sb-ij-day)"/>
        <rect y="812" width="1600" height="88" fill="#5d5346"/>
        <g filter="url(#sb-cut)"><path d="M62 352L800 126L1538 352L1500 366L800 154L100 366Z" fill="#34323e"/></g>
        ${Array.from({ length: 24 }, (_, i) => { const t = (i + 0.5) / 24, x = L(70, 1530, t), y = t < 0.5 ? L(352, 126, t * 2) : L(126, 352, (t - 0.5) * 2); return `<circle cx="${x.toFixed(0)}" cy="${(y - 4).toFixed(0)}" r="9" fill="#2a2832"/>`; }).join('')}
        <path d="M130 352L800 158L1470 352Z" fill="#17141b"/>
        <rect x="330" y="282" width="940" height="18" rx="9" fill="#4e3f31"/><path d="M340 288H1260" stroke="#62503e" stroke-width="3"/>
        <g fill="#3e3228"><rect x="554" y="220" width="14" height="64"/><rect x="793" y="160" width="14" height="124"/><rect x="1032" y="220" width="14" height="64"/>${[450, 650, 950, 1150].map((x) => `<rect x="${x}" y="300" width="9" height="34"/>`).join('')}</g>
        <path d="M150 346Q200 330 240 344M150 346L196 300M1450 346Q1400 330 1360 344M1450 346L1404 300M800 170Q760 200 740 230M800 170Q840 200 862 230" stroke="#9a9286" stroke-width="1.5" fill="none" opacity=".45"/>
        <rect x="140" y="334" width="1320" height="10" fill="#5e5852"/><rect x="140" y="342" width="1320" height="12" fill="#a57b52"/>
        <path d="M1118 344Q1160 330 1204 344L1216 302L1106 302Z" fill="#ffe3a0" opacity=".25"/><path d="M1120 345Q1160 334 1202 345" stroke="#ffe9b0" stroke-width="5" fill="none"/>
        <text x="610" y="320" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="${PAPER}" opacity=".14">?</text>
        <g font-family="Nanum Pen Script" font-size="46" fill="${WARM}"><text x="900" y="272" transform="rotate(-6 900 272)">딸깍,</text><text x="1010" y="270" transform="rotate(5 1010 270)">딸깍</text></g>
        <path d="M1096 296q-12 -14 0 -28M1080 300q-20 -20 0 -40" stroke="${WARM}" stroke-width="3" fill="none" opacity=".6"/>
        <rect x="150" y="354" width="1300" height="436" fill="${SAND}"/><rect x="150" y="402" width="1300" height="12" fill="#6b4f34"/>
        <g filter="url(#sb-cut)"><rect x="176" y="414" width="330" height="376" fill="#d4b88c"/></g><rect x="188" y="424" width="306" height="300" fill="${SHOJI}"/><rect x="188" y="724" width="306" height="56" fill="#b89a6c"/>
        <g stroke="#c8a77c" stroke-width="4">${[1, 2, 3, 4, 5].map((k) => `<path d="M${188 + k * 51} 424V724"/>`).join('')}${[1, 2, 3, 4, 5].map((k) => `<path d="M188 ${424 + k * 50}H494"/>`).join('')}<path d="M341 424V780" stroke="#b18e60" stroke-width="8"/></g>
        <g filter="url(#sb-cut)"><rect x="560" y="414" width="340" height="376" fill="#1f1915"/></g><rect x="570" y="424" width="156" height="356" fill="#e2d6b8"/><rect x="734" y="424" width="156" height="356" fill="#e2d6b8"/>
        <ellipse cx="712" cy="610" rx="7" ry="11" fill="#1f1915"/><ellipse cx="748" cy="610" rx="7" ry="11" fill="#1f1915"/>
        <g filter="url(#sb-cut)"><rect x="1090" y="528" width="176" height="262" fill="#d6c39c"/></g>
        <g stroke="#a8916a" stroke-width="3">${[0, 1, 2, 3, 4].map((k) => `<path d="M1090 ${578 + k * 46}H1266"/>`).join('')}<path d="M1178 528V578"/></g>
        ${[[1134, 553], [1222, 553], [1178, 601], [1178, 647], [1178, 693], [1178, 739]].map(([hx, hy]) => `<path d="M${hx - 12} ${hy}a12 12 0 0 0 24 0" stroke="#34312d" stroke-width="5" fill="none"/>`).join('')}
        <path d="M1104 352Q1160 362 1226 352" stroke="#17141b" stroke-width="5" fill="none"/>
        <rect x="150" y="790" width="1300" height="22" fill="#c4b27c"/><rect x="150" y="790" width="1300" height="4" fill="#2b2722"/>
        <rect x="136" y="346" width="16" height="466" fill="${INK}"/><rect x="1448" y="346" width="16" height="466" fill="${INK}"/>
        ${person({ kind: 'man', x: 760, y: 790, h: 330, acc: 'hair' })}
        ${kimonoW({ x: 975, y: 790, h: 300, pose: 'point', color: KI, check: KID })}`) },

    // 6 아즈마바시 기선 발착소의 아침(무엇이 떠올랐는지는 그리지 않는다)
    { cap: '3월 20일 아침, 아즈마바시 아래 기선 발착소. 강물이 무언가를 싣고 왔다.', sfx: 'thud', svg: () => page(`
        <defs><linearGradient id="sb-ij-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a96a8"/><stop offset=".55" stop-color="#c7c5bb"/><stop offset="1" stop-color="#d9d2c2"/></linearGradient>
          <linearGradient id="sb-ij-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78857f"/><stop offset="1" stop-color="#34433d"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#sb-ij-mist)"/>
        ${cityline(0, 1600, 482, '#959aa6', 21)}<g fill="#8b909c"><rect x="1150" y="356" width="18" height="126"/><rect x="1214" y="380" width="14" height="102"/><rect x="280" y="396" width="14" height="86"/></g>
        ${[[1159, 340, 22], [1180, 312, 28], [1210, 290, 34]].map(([a, b, r], i) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#e4e0d6" opacity="${0.5 - i * 0.12}"/>`).join('')}
        <rect y="480" width="1600" height="420" fill="url(#sb-ij-water)"/>
        ${bridge(-60, 438, 1660, 438, 104, 104, '#4c5262', false)}
        ${[[300, 438], [340, 438], [760, 438], [1300, 438], [1330, 438]].map(([px, py], i) => person({ kind: i === 2 ? 'woman' : 'man', x: px, y: py, h: 34, color: '#4c5262', flip: i % 2 === 1 })).join('')}
        ${steamer(1500, 520, 0.42, true)}
        ${Array.from({ length: 10 }, (_, i) => `<path d="M${(i * 173) % 1500} ${520 + i * 34}h${70 + (i % 3) * 40}" stroke="#dfe4df" stroke-width="3" opacity=".35"/>`).join('')}
        <g filter="url(#sb-cut)"><path d="M0 510H236V900H0Z" fill="#6f6a62"/></g>${[560, 620, 680, 740, 800, 860].map((y, i) => `<path d="M0 ${y}H236" stroke="#5a564f" stroke-width="3"/><path d="M${40 + (i % 2) * 60} ${y - 60}v60M${150 + (i % 2) * 40} ${y - 60}v60" stroke="#5a564f" stroke-width="3"/>`).join('')}
        <path d="M0 504H240" stroke="#3a3632" stroke-width="6"/>${[20, 80, 140, 200].map((x) => `<rect x="${x}" y="474" width="8" height="32" fill="#3a3632"/>`).join('')}<path d="M0 484H240" stroke="#3a3632" stroke-width="4"/>
        <g filter="url(#sb-cut)"><path d="M226 560L310 636L322 630L238 552Z" fill="#6a553e"/></g><path d="M232 532L316 612" stroke="#3a3632" stroke-width="4"/>
        <rect x="240" y="690" width="1260" height="40" fill="#1f2826" opacity=".35"/>
        <g filter="url(#sb-cut)"><rect x="250" y="640" width="1240" height="54" fill="#3a2f27"/><rect x="250" y="630" width="1240" height="14" fill="#8a7458"/></g>
        <g filter="url(#sb-cut)"><path d="M424 520H900L884 540H440Z" fill="#2f2a28"/>${[452, 662, 872].map((x) => `<rect x="${x - 6}" y="538" width="12" height="94" fill="#3a2f27"/>`).join('')}<rect x="480" y="596" width="340" height="10" fill="#5a4632"/><rect x="490" y="606" width="8" height="26" fill="#5a4632"/><rect x="800" y="606" width="8" height="26" fill="#5a4632"/></g>
        <g filter="url(#sb-cut)"><rect x="328" y="490" width="10" height="142" fill="#3a2f27"/><rect x="250" y="452" width="168" height="46" fill="#e8dcc0" stroke="#3a2f27" stroke-width="4"/></g>
        <text x="334" y="485" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${INK}">기선 발착소</text>
        <g filter="url(#sb-cut)"><rect x="918" y="546" width="110" height="86" fill="#6b5442"/><path d="M908 548L973 518L1038 548Z" fill="#2f2a28"/><rect x="936" y="566" width="74" height="36" fill="#2a2320"/></g>
        <rect x="930" y="604" width="86" height="30" fill="#e8dcc0"/><text x="973" y="627" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="22" fill="${INK}">매표소</text>
        <g filter="url(#sb-cut)"><rect x="1300" y="552" width="120" height="80" fill="#5a4632"/><path d="M1290 556L1360 528L1430 556Z" fill="#2f2a28"/><rect x="1342" y="568" width="40" height="64" fill="#2a2320"/></g>
        ${person({ kind: 'man', x: 1052, y: 632, h: 118, acc: 'boy', pose: 'point' })}
        ${bowlerMan({ x: 1104, y: 632, h: 196, pose: 'point' })}
        ${kimonoM({ x: 1166, y: 632, h: 188, hat: 'hunt' })}
        ${person({ kind: 'woman', x: 1224, y: 632, h: 176, pose: 'shock', acc: 'shawl' })}
        ${police({ x: 1272, y: 632, h: 206, pose: 'reach', flip: true })}
        <g fill="none" stroke="#dfe4df" opacity=".55">${[[60, 10], [110, 18], [160, 26]].map(([rx, ry], i) => `<ellipse cx="1360" cy="762" rx="${rx}" ry="${ry}" stroke-width="${3 - i * 0.6}"/>`).join('')}</g>
        <ellipse cx="1360" cy="764" rx="54" ry="10" fill="#1e2726" opacity=".45"/>
        <g filter="url(#sb-cut)"><path d="M1418 770L1580 766L1566 792L1430 794Z" fill="#2a2320"/></g>
        ${kimonoM({ x: 1500, y: 770, h: 130, hat: 'kasa', flip: true })}<path d="M1468 690L1384 778" stroke="${INK}" stroke-width="5"/>`) },

    // 7 남은 것들
    { cap: '소리를 들었다는 곳과 편지 봉투를 수첩에 그렸다. 내가 직접 본 것은 어디까지일까?', svg: () => page(`
        <rect width="1600" height="900" fill="${BG}"/>
        ${[[330, 420, 'dust'], [800, 420, 'button'], [1270, 420, 'mail']].map(([x, y, k], i) => `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="sb-ij-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#sb-ij-lens${i})">${k === 'dust' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#7a5c3e"/>${[-120, -20, 80, 180].map((v) => `<rect x="${x - 200}" y="${y + v}" width="400" height="5" fill="#4e3a26"/>`).join('')}
              <rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#9a9286" opacity=".9"/>
              ${[[-130, 140, 34, 18, -32], [-76, 84, 30, 15, -40], [-20, 30, 36, 18, -36], [40, -26, 30, 15, -40], [96, -84, 34, 18, -32], [150, -140, 30, 15, -38], [-104, 116, 16, 9, -18], [10, 2, 15, 8, -54], [124, -112, 14, 8, -20]].map(([a, b, rx, ry, r]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x + a} ${y + b})" fill="#6e5236" opacity=".85"/>`).join('')}
              <rect x="${x - 200}" y="${y - 196}" width="400" height="46" fill="#5b4632"/><rect x="${x - 200}" y="${y - 154}" width="400" height="6" fill="#3a2c20"/>`
            : k === 'button' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#8f877b"/>${[-130, -20, 90].map((v) => `<rect x="${x - 200}" y="${y + v}" width="400" height="3" fill="#6f675c"/>`).join('')}
              <rect x="${x - 168}" y="${y - 200}" width="58" height="250" fill="#5b4632"/><rect x="${x - 176}" y="${y + 42}" width="74" height="14" fill="#4a3826"/>
              <ellipse cx="${x + 30}" cy="${y + 62}" rx="74" ry="20" fill="#3a332c" opacity=".35"/>
              <circle cx="${x + 24}" cy="${y + 34}" r="68" fill="#7c7e7f" stroke="#4f5152" stroke-width="6"/><circle cx="${x + 24}" cy="${y + 34}" r="44" fill="none" stroke="#9a9c9c" stroke-width="3"/>
              ${Array.from({ length: 18 }, (_, k2) => { const a = k2 / 18 * Math.PI * 2; return `<circle cx="${(x + 24 + Math.cos(a) * 56).toFixed(1)}" cy="${(y + 34 + Math.sin(a) * 56).toFixed(1)}" r="3" fill="#5c5e5f"/>`; }).join('')}
              <circle cx="${x + 8}" cy="${y + 16}" r="12" fill="#b4b6b6" opacity=".6"/>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#74482a"/>${[-150, -50, 50, 150].map((v) => `<path d="M${x - 200} ${y + v}H${x + 200}" stroke="#5e3a22" stroke-width="3"/>`).join('')}
              ${[['니혼바시', -112, 6, -8], ['교바시', 0, -6, 3], ['시타야', 112, 8, 10]].map(([t, a, b, r]) => `<g transform="rotate(${r} ${x + a} ${y + b})" filter="url(#sb-cut)">
                <rect x="${x + a - 54}" y="${y + b - 120}" width="108" height="236" fill="#efe4cc"/><rect x="${x + a + 14}" y="${y + b - 110}" width="28" height="34" fill="#b0473a"/>
                <circle cx="${x + a}" cy="${y + b - 52}" r="50" fill="none" stroke="#7a2a2a" stroke-width="4"/><path d="M${x + a - 40} ${y + b - 84}H${x + a + 40}M${x + a - 40} ${y + b - 20}H${x + a + 40}" stroke="#7a2a2a" stroke-width="3"/>
                <text x="${x + a}" y="${y + b - 44}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="22" fill="#7a2a2a">${t}</text>
                <path d="M${x + a} ${y + b + 10}V${y + b + 96}M${x + a - 22} ${y + b + 26}V${y + b + 76}" stroke="#8a7a66" stroke-width="5" stroke-linecap="round"/></g>`).join('')}`}</g>`).join('')}
        <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="720">천장 위 먼지 속의 자국</text><text x="800" y="720">천장 위에 떨어진 쥐색 단추</text><text x="1270" y="720">소인이 매번 다른 봉투</text></g>`, BG) },

    // 8 수상한 움직임: 슌데이가 마지막으로 살았다는 셋집. 문에는 팻말만
    { cap: '기자 혼다가 찾아갔던 셋집은 일곱 군데. 그가 아는 마지막 집에는 팻말만 남았다.', dark: true, svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>${stars(14, 31, 120)}
        <path d="M0 210Q400 250 800 200T1600 220" stroke="#11141f" stroke-width="3" fill="none"/><path d="M0 236Q500 280 900 226T1600 250" stroke="#11141f" stroke-width="2" fill="none"/>
        ${rowHouses(-20, 330, 790, '#1d2030', 41, 0.6)}${rowHouses(1290, 1640, 790, '#1d2030', 43, 0.3)}
        <circle cx="230" cy="420" r="320" fill="url(#sb-lamp)" opacity=".55"/>
        <g filter="url(#sb-cut)"><path d="M300 272L364 208L1236 208L1300 272Z" fill="#24232c"/><rect x="340" y="270" width="920" height="210" fill="#4e4238"/>
          <path d="M310 520L340 480L1260 480L1290 520Z" fill="#24232c"/><rect x="340" y="518" width="920" height="272" fill="#4e4238"/></g>
        ${Array.from({ length: 23 }, (_, i) => `<path d="M${360 + i * 40} 290V470" stroke="#3a312a" stroke-width="4"/>`).join('')}<rect x="340" y="284" width="920" height="8" fill="#3a312a"/><rect x="340" y="462" width="920" height="8" fill="#3a312a"/>
        ${[[370, 640], [940, 1230]].map(([a, b]) => `<rect x="${a}" y="560" width="${b - a}" height="190" fill="#14121a"/>${Array.from({ length: Math.floor((b - a) / 18) }, (_, i) => `<rect x="${a + 6 + i * 18}" y="560" width="8" height="190" fill="#6b5a48"/>`).join('')}<rect x="${a}" y="552" width="${b - a}" height="10" fill="#6b5a48"/>`).join('')}
        <rect x="690" y="540" width="220" height="250" fill="#14121a"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${694 + i * 18}" y="540" width="8" height="250" fill="#7a6650"/>`).join('')}<rect x="690" y="536" width="220" height="10" fill="#7a6650"/><rect x="798" y="540" width="6" height="250" fill="#5a4a3a"/>
        <rect x="748" y="490" width="104" height="30" fill="#6a5a4a" opacity=".7"/><rect x="752" y="494" width="96" height="22" fill="none" stroke="#8a7864" stroke-width="2" stroke-dasharray="6 5"/>
        ${[['병중 면회 사절', 576, 250], ['여행 중', 642, 150], ['원고 의뢰는 편지로', 708, 270]].map(([t, y, w]) => `<path d="M800 ${y - 22}L${800 - w / 2 + 16} ${y}M800 ${y - 22}L${800 + w / 2 - 16} ${y}" stroke="#2a2018" stroke-width="2.5"/><circle cx="800" cy="${y - 22}" r="4" fill="#2a2018"/>
          <g filter="url(#sb-cut)"><rect x="${800 - w / 2}" y="${y}" width="${w}" height="44" fill="#dcc9a0" stroke="#8a6a48" stroke-width="3"/></g><text x="800" y="${y + 32}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${INK}">${t}</text>`).join('')}
        <rect y="790" width="1600" height="110" fill="#262220"/><rect x="330" y="790" width="940" height="16" fill="#3a3230"/>${Array.from({ length: 24 }, (_, i) => `<path d="M${330 + i * 40} 790v16" stroke="#262220" stroke-width="3"/>`).join('')}
        <g filter="url(#sb-cut)"><rect x="112" y="150" width="16" height="660" fill="#16131a"/><rect x="80" y="190" width="80" height="8" fill="#16131a"/><path d="M128 300h40v12h-40z" fill="#16131a"/></g><circle cx="176" cy="320" r="12" fill="${WARM}"/>
        <g filter="url(#sb-cut)"><rect x="1346" y="660" width="64" height="130" rx="6" fill="#8e2a22"/><path d="M1340 662Q1378 630 1416 662Z" fill="#6e1f1a"/><rect x="1358" y="690" width="40" height="8" fill="#2a1210"/></g>
        <g transform="translate(1160 790)" fill="${INK}" filter="url(#sb-cut)"><ellipse cx="0" cy="-26" rx="22" ry="28"/><circle cx="6" cy="-62" r="15"/><path d="M-4 -74l4 -16 7 12zM10 -74l6 -16 4 15z"/><path d="M-20 -10Q-50 -6 -46 -40" stroke="${INK}" stroke-width="6" fill="none"/></g>
        <circle cx="1162" cy="728" r="3.5" fill="${WARM}"/><circle cx="1174" cy="728" r="3.5" fill="${WARM}"/>
        ${writer({ x: 290, y: 820, h: 340 })}
        ${huntMan({ x: 470, y: 820, h: 330, pose: 'point' })}`) },

    // 9 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="730" y="300" width="140" height="270" fill="#efe4cc"/><rect x="826" y="314" width="28" height="34" fill="#b0473a"/></g><circle cx="800" cy="300" r="12" fill="${RED}"/>
        <g font-family="Gowun Batang" font-weight="700" font-size="28" fill="${INK}" text-anchor="middle">${[...'복수자로부터'].map((ch, i) => `<text x="790" y="${362 + i * 34}">${ch}</text>`).join('')}</g>
        <text x="800" y="612" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">협박장</text>
        ${[[300, 230, '편지는 그 밤을|어떻게 다 알았을까?', -4], [1300, 230, '오에 슌데이는|어디에 숨었을까?', 3], [300, 650, '천장 위의 소리는|무엇이었을까?', 2], [1300, 650, '남편은 정말|아무것도 모를까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 10 탐정: 우에노 제실박물관 진열실. 진열장 유리에 등 뒤의 여인이 비친다
    { cap: '탐정소설가 사무카와. 먼저 진열장 유리에 비친 그 여인의 인상부터 수첩에 적자.', svg: () => page(`
        <rect width="1600" height="900" fill="#cdc6b6"/><rect width="1600" height="74" fill="#e0d9ca"/><rect y="74" width="1600" height="12" fill="#b2aa9a"/>
        ${archWin(230, 170, 200, 420)}${archWin(1370, 170, 200, 420)}
        <path d="M130 590L330 590L560 900L60 900Z" fill="#fff" opacity=".08"/><path d="M1270 590L1470 590L1600 900L1100 900Z" fill="#fff" opacity=".08"/>
        <rect y="610" width="1600" height="150" fill="#3a2a20"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${30 + i * 200}" y="630" width="170" height="110" fill="none" stroke="#2a1d16" stroke-width="5"/>`).join('')}
        <rect y="760" width="1600" height="140" fill="#5e4234"/><path d="M0 800H1600M0 850H1600" stroke="#6b4c3c" stroke-width="3"/>
        <ellipse cx="800" cy="820" rx="260" ry="26" fill="#000" opacity=".18"/>
        <g filter="url(#sb-cut)"><rect x="626" y="640" width="348" height="140" fill="#4a2a1c"/><rect x="626" y="214" width="348" height="20" fill="#4a2a1c"/><rect x="626" y="214" width="14" height="430" fill="#4a2a1c"/><rect x="960" y="214" width="14" height="430" fill="#4a2a1c"/></g>
        <rect x="640" y="234" width="320" height="406" fill="#e4ecee" opacity=".22"/>
        ${bosatsu(800, 636, 1.4, '#6e5236')}
        <rect x="770" y="612" width="60" height="22" fill="#efe4cc"/>
        <clipPath id="sb-ij-glass"><rect x="640" y="234" width="320" height="406"/></clipPath>
        <g clip-path="url(#sb-ij-glass)" opacity=".26">${kimonoW({ x: 890, y: 650, h: 300, flip: true, color: INK, flat: true })}</g>
        <path d="M660 234L720 234L640 360L640 300ZM930 234L960 234L960 290L860 640L820 640Z" fill="#fff" opacity=".22"/>
        ${writer({ x: 470, y: 872, h: 500 })}
        ${kimonoW({ x: 1236, y: 884, h: 470, flip: true, color: KI, check: KID })}`) },

    // 11 빈 진상 페이지
    { cap: '다섯 장의 수첩을 펼친다. 시즈코가 한 말과 내가 직접 본 것을 가려 적어야겠다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['수첩 속의 인상', '집 안의 눈', '천장 위의 자국', '의견서를 쓰기까지', '다시 세는 증거'].map((t, i) => { const x = 190 + i * 305; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="572" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
