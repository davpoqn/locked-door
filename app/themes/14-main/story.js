// 〈마인〉 시작 그림책 — 1938년 3월 15일 밤, 한강 건너 명수대 공작부인의 생일 가장무도회. 인물·관계·그날 밤·남은 흔적·붉은 봉투·질문·탐정, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기·결말은 그리지 않는다(광대가 드나든 문, 그때 부인이 있던 곳도 보여 주지 않는다).
G.registerStory('14-main', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, tie, HEAD } = K;
  const VERM = '#b8412c', TEAL = '#24524f', LIGHT = '#e9dfc8', SNOW = '#f3ecdc', BLOOD = '#a8382e';
  let seq = 0; const uid = (p) => `sb-mn-${p}${++seq}`;
  const n1 = (v) => +v.toFixed(2);
  const r3 = (v) => Math.round(v * 1000) / 1000;

  // ───────── 공통: 별, 음표, 공작 깃 ─────────
  const stars = (n, seed, ymax) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(140 + r() * ymax)}" r="${n1(1.2 + r() * 1.8)}" fill="#fff7dd" opacity="${n1(0.45 + r() * 0.5)}"/>`).join(''); };
  const note = (x, y, s, c = GOLD) => `<g transform="translate(${x} ${y}) rotate(-12) scale(${s})" fill="${c}"><ellipse rx="10" ry="7" transform="rotate(-20)"/><rect x="6" y="-40" width="3.5" height="40"/><path d="M9.5 -40C20 -33 24 -24 17 -13C19 -24 15 -29 9.5 -31Z"/></g>`;
  // 공작 관: (cx, cy)에서 위로 부채처럼 펼친 깃
  function fan(cx, cy, R, n = 9, sw) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = (-162 + 144 * i / (n - 1)) * Math.PI / 180, x2 = r3(cx + Math.cos(a) * R), y2 = r3(cy + Math.sin(a) * R), d = n1(a * 180 / Math.PI + 90);
      s += `<path d="M${cx} ${cy}L${x2} ${y2}" stroke="${TEAL}" stroke-width="${sw || R * 0.05}" fill="none"/><ellipse cx="${x2}" cy="${y2}" rx="${R * 0.15}" ry="${R * 0.23}" transform="rotate(${d} ${x2} ${y2})" fill="${TEAL}"/><circle cx="${x2}" cy="${y2}" r="${R * 0.075}" fill="${GOLD}"/>`;
    }
    return s;
  }

  // ───────── 사람: 키트의 person 위에 같은 좌표(발끝 0, 키 1)로 옷·모자를 덧그린다 ─────────
  const wear = (o, inner, cut) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none"${cut ? ' filter="url(#sb-cut)"' : ''}>${inner}</g>`;
  const FEDORA = '<path d="M-.065 -.955C-.07 -1.035-.04 -1.045 0 -1.032C.04 -1.045.07 -1.035.065 -.955Z"/><ellipse cy="-.955" rx=".11" ry=".018"/>';
  // 공작부인: 흰 바탕 금실 야회복, 꼬리를 편 공작 관
  const peacock = (o) => person({ ...o, kind: 'woman', color: SNOW }) + wear(o, `<path d="M-.19 0C-.24 -.03-.33 -.02-.38 0Z" fill="${SNOW}"/>${[[-.06, -.4], [.07, -.3], [-.1, -.18], [.12, -.1], [0, -.5]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r=".012" fill="${GOLD}"/>`).join('')}${fan(0, -0.975, 0.13, 9, 0.007)}`);
  // 백영호: 러시아 귀족(네프류도프 공작) — 털모자, 긴 웃옷, 붉은 띠
  const noble = (o) => person({ ...o, kind: 'man' }) + wear(o, `<path d="M-.084 -.95L-.09 -1.03Q0 -1.05.09 -1.03L.084 -.95Z"/><ellipse cy="-.95" rx=".09" ry=".014"/><path d="M-.125 -.45L-.17 -.13L.17 -.13L.125 -.45Z"/><path d="M-.1 -.81L.1 -.5" stroke="${RED}" stroke-width=".03" fill="none"/>`);
  // 화가 이선배(= 뤼팽 가장): 실크햇, 연미복 꼬리, 턱수염, 흰 셔츠 앞섶
  const lupin = (o) => person({ ...o, kind: 'man', acc: 'tophat' }) + wear(o, `<path d="M-.11 -.46L-.17 -.15L-.1 -.19L-.06 -.42Z"/><path d="M.03 -.88C.08 -.87.085 -.825.05 -.805L0 -.83Z"/><path d="M0 -.83L.05 -.825L.028 -.63Z" fill="${LIGHT}"/>`);
  // 주홍 어릿광대: 큰 깃, 붉은 수건, 흰 분칠 얼굴, 반달처럼 찢어진 입
  function clown(o) {
    let ruff = 'M'; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, rx = i % 2 ? 0.075 : 0.125, ry = i % 2 ? 0.026 : 0.048; ruff += `${r3(Math.cos(a) * rx)} ${r3(-0.835 + Math.sin(a) * ry)}L`; }
    ruff = ruff.slice(0, -1) + 'Z';
    const c = { ...o, kind: 'man', color: VERM };
    return person(c) + wear(c, `<path d="M-.115 -.33L-.16 -.02L-.02 -.02L0 -.17L.02 -.02L.16 -.02L.115 -.33Z"/>
      <path d="${ruff}" fill="${SNOW}"/><circle cy="-.915" r=".066" fill="${SNOW}"/>
      <path d="M-.072 -.93Q0 -1.02.072 -.93Q0 -.955-.072 -.93Z"/><path d="M-.06 -.95L-.135 -.915L-.115 -.985Z"/>
      <path d="M-.015 -.892Q.025 -.862.062 -.905" stroke="${RED}" stroke-width=".012" fill="none" stroke-linecap="round"/>
      ${[-0.72, -0.62, -0.52].map((yy) => `<circle cy="${yy}" r=".022" fill="${SNOW}"/>`).join('')}
      ${o.pose === 'shock' ? `<ellipse cx=".19" cy="-1.035" rx=".03" ry=".02" fill="${INK}"/><ellipse cx="-.19" cy="-1.035" rx=".03" ry=".02" fill="${INK}"/>` : ''}`);
  }
  // 무도회 손님들
  const knight = (o) => person({ ...o, kind: 'man' }) + wear(o, '<path d="M-.072 -.86L-.078 -.96Q0 -1.04.078 -.96L.072 -.86Z"/><path d="M0 -1.0C-.05 -1.11-.15 -1.09-.17 -1.02C-.1 -1.05-.05 -1.03 0 -.99Z"/>');
  const courtLady = (o) => person({ ...o, kind: 'woman' }) + wear(o, '<path d="M-.06 -.6C-.2 -.5-.27 -.2-.29 0L.29 0C.27 -.2.2 -.5.06 -.6Z"/><ellipse cy="-1.0" rx=".05" ry=".06"/>');
  const toreador = (o) => person({ ...o, kind: 'man' }) + wear(o, `<path d="M-.09 -.95C-.09 -1.0-.05 -1.02 0 -1.0C.05 -1.02.09 -1.0.09 -.95Z"/><circle cx="-.09" cy="-.955" r=".026"/><circle cx=".09" cy="-.955" r=".026"/><path d="M.13 -.5Q.22 -.3.16 -.1L.07 -.12Q.11 -.3.1 -.5Z" fill="${RED}"/>`);
  const carmen = (o) => person({ ...o, kind: 'woman' }) + wear(o, `<path d="M-.21 0Q-.18 -.06-.14 0Q-.1 -.06-.06 0Q-.02 -.06.02 0Q.06 -.06.1 0Q.14 -.06.18 0Q.2 -.05.22 0Z"/><path d="M-.03 -1.0L-.05 -1.07Q0 -1.1.04 -1.06L.03 -1.0Z"/><circle cx="-.05" cy="-.95" r=".026" fill="${RED}"/>`);
  const robe = (o) => person({ ...o, kind: 'man' }) + wear(o, `<path d="M-.125 -.77L-.15 -.04L.15 -.04L.125 -.77Z"/><path d="M-.04 -.85L.04 -.85L.04 -.82L-.04 -.82Z" fill="${LIGHT}"/>`);
  // 경성 거리 사람들: 치마저고리, 흰 두루마기, 모던 걸, 양복 신사, 호외 소년
  const hanbokW = (o) => wear(o, `<circle cy="-.915" r=".062" fill="${INK}"/><circle cx="-.072" cy="-.895" r=".036" fill="${INK}"/>
      <path d="M-.1 -.73C-.16 -.5-.2 -.24-.21 0L.21 0C.2 -.24.16 -.5.1 -.73Z" fill="#3b3550"/>
      <path d="M-.035 -.85C-.09 -.84-.12 -.8-.12 -.76L-.1 -.7L.1 -.7L.12 -.76C.12 -.8.09 -.84.035 -.85Z" fill="${SNOW}"/>
      <path d="M.1 -.78L.15 -.62L.13 -.52" stroke="${SNOW}" stroke-width=".05" fill="none" stroke-linecap="round"/><path d="M.02 -.74L.08 -.6" stroke="${RED}" stroke-width=".018"/>
      <rect x=".08" y="-.54" width=".12" height=".1" rx=".02" fill="#7a5a36"/>`, true);
  const durumagi = (o) => wear(o, `<path d="M-.075 -.32L-.065 0L-.015 0L0 -.24L.015 0L.065 0L.075 -.32Z" fill="#d9d1bf"/><ellipse cx="-.04" cy="0" rx=".045" ry=".018" fill="${INK}"/><ellipse cx=".04" cy="0" rx=".045" ry=".018" fill="${INK}"/>
      <path d="M-.035 -.84C-.08 -.83-.12 -.82-.125 -.77L-.16 -.1L.16 -.1L.125 -.77C.12 -.82.08 -.83.035 -.84Z" fill="#e8e0cc"/>
      <path d="M.11 -.77L.14 -.6L.13 -.45" stroke="#e8e0cc" stroke-width=".05" fill="none" stroke-linecap="round"/>
      <circle cy="-.915" r=".068" fill="${INK}"/><g fill="${INK}">${FEDORA}</g><path d="M.13 -.45L.2 0" stroke="${INK}" stroke-width=".018"/>`, true);
  const modernGirl = (o) => wear(o, `<path d="M-.05 -.3L-.045 -.02L-.026 -.02L-.02 -.3ZM.02 -.3L.026 -.02L.045 -.02L.05 -.3Z"/><path d="M-.05 -.025L-.005 -.025L-.005 0L-.06 0ZM.025 -.025L.07 -.025L.075 0L.02 0Z"/>
      <path d="M-.035 -.84C-.09 -.83-.11 -.8-.11 -.76L-.08 -.55L-.14 -.3L.14 -.3L.08 -.55L.11 -.76C.11 -.8.09 -.83.035 -.84Z"/>
      <circle cy="-.91" r=".06"/><path d="M-.075 -.885C-.085 -.99-.03 -1.01 0 -1.0C.05 -1.0.09 -.97.078 -.885L.105 -.87L-.09 -.87Z"/>
      <path d="M.1 -.77L.13 -.6L.12 -.48" stroke="${INK}" stroke-width=".04" fill="none" stroke-linecap="round"/><path d="M-.1 -.77L-.13 -.6L-.12 -.5" stroke="${INK}" stroke-width=".04" fill="none" stroke-linecap="round"/>
      <rect x="-.17" y="-.52" width=".09" height=".07" rx=".015" fill="${RED}"/>`, true);
  const suitMan = (o) => person({ ...o, kind: 'man', pose: 'book' }) + wear(o, `${FEDORA}<path d="M-.11 -.66L.13 -.68L.12 -.5L-.1 -.48Z" fill="#ddd5c2"/><path d="M-.07 -.63H.08M-.07 -.6H.08M-.07 -.57H.04" stroke="#8a8172" stroke-width=".008"/>`);
  const newsboy = (o) => person({ ...o, kind: 'man', pose: 'point', acc: 'boy' }) + wear(o, `<path d="M.3 -.69L.36 -.76L.4 -.7Z" fill="${GOLD}"/><circle cx=".36" cy="-.67" r=".02" fill="${GOLD}"/><rect x="-.2" y="-.62" width=".14" height=".2" fill="#ddd5c2" transform="rotate(-8)"/>`);
  const policeman = (o) => person({ ...o, kind: 'man', acc: 'cap' }) + wear(o, '<path d="M-.12 -.45L-.2 -.05" stroke="#9a9a9a" stroke-width=".018"/>');

  // ───────── 건물·풍경 ─────────
  // 명수대 양옥(2층, 박공 지붕, 밤에 불 켜진 창)
  function mansion(x, y, s) {
    const wall = '#2a3044', roof = '#161b27';
    const win = (wx, wy, w, h) => `<rect x="${wx}" y="${wy}" width="${w}" height="${h}" fill="${WARM}"/><path d="M${wx + w / 2} ${wy}V${wy + h}M${wx} ${wy + h * 0.45}H${wx + w}" stroke="${wall}" stroke-width="3"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="150" cy="-70" r="260" fill="url(#sb-lamp)" opacity=".5"/>
      <g filter="url(#sb-cut)" fill="${wall}"><rect x="0" y="-200" width="300" height="200"/><rect x="300" y="-236" width="112" height="236"/><rect x="212" y="-292" width="24" height="70" fill="${roof}"/>
        <path d="M-18 -198L36 -258H264L318 -198Z" fill="${roof}"/><path d="M290 -234L356 -302L422 -234Z" fill="${roof}"/><rect x="-74" y="-80" width="74" height="80"/><path d="M-84 -80H6V-90H-84Z" fill="${roof}"/></g>
      ${[22, 82, 142, 202, 258].map((wx) => win(wx, -172, 28, 46)).join('')}${[18, 82, 146, 210].map((wx) => win(wx, -104, 40, 86)).join('')}${win(-60, -66, 46, 50)}${win(332, -206, 48, 52)}
      <path d="M336 0V-74Q356 -98 376 -74V0Z" fill="${WARM}"/><path d="M-84 -92H6" stroke="${roof}" stroke-width="4"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${-80 + i * 10}" y="-110" width="4" height="20" fill="${roof}"/>`).join('')}<rect x="-84" y="-112" width="90" height="5" fill="${roof}"/></g>`;
  }
  function willow(x, y, s, c = '#121a15') {
    const r = rnd(11); let strands = '';
    for (let i = 0; i < 34; i++) { const sx = n1(-110 + r() * 220), sy = n1(-250 + r() * 30), len = n1(90 + r() * 150), b = n1(sx * 0.35 + (r() - 0.5) * 20); strands += `<path d="M${sx} ${sy}Q${n1(sx + b)} ${n1(sy + len * 0.3)} ${n1(sx + b * 0.8)} ${n1(sy + len)}" stroke="${c}" stroke-width="${n1(3 + r() * 3)}" fill="none" stroke-linecap="round"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><path d="M-9 0L-6 -150Q-4 -200 -40 -240L-32 -246Q2 -214 4 -190Q14 -230 46 -250L52 -243Q14 -210 10 -150L12 0Z" fill="${c}"/><ellipse cx="-30" cy="-252" rx="80" ry="30" fill="${c}"/><ellipse cx="40" cy="-246" rx="78" ry="28" fill="${c}"/><ellipse cx="4" cy="-270" rx="60" ry="24" fill="${c}"/>${strands}</g>`;
  }
  // 남대문(멀리 보이는 성문)
  const gate = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-70 0V-40H70V0H14V-18Q0 -32 -14 -18V0Z"/><rect x="-50" y="-56" width="100" height="16"/><path d="M-80 -40Q-66 -44 -60 -58H60Q66 -44 80 -40Z"/><rect x="-38" y="-72" width="76" height="14"/><path d="M-68 -64Q-55 -69 -48 -86H48Q55 -69 68 -64Z"/></g>`;
  // 강 건너 경성 시가(기와지붕·양옥·탑, 불빛과 네온)
  function skyline(yb, seed, c = '#1a2135') {
    const r = rnd(seed); let s = '', lit = '', x = -20;
    const neon = ['#e86a6a', '#6fd0c0', '#f0a0d0', WARM, WARM, WARM];
    while (x < 1620) {
      const t = r();
      if (x > 360 && x < 470) { s += gate(420, yb, 0.75, c); x = 490; continue; }
      if (t < 0.5) { const w = n1(40 + r() * 50), h = n1(12 + r() * 8); s += `<rect x="${x}" y="${yb - h}" width="${w}" height="${h}"/><path d="M${x - 8} ${n1(yb - h + 2)}Q${n1(x + w * 0.2)} ${n1(yb - h - 4)} ${x + 6} ${n1(yb - h - 14)}H${n1(x + w - 6)}Q${n1(x + w * 0.8)} ${n1(yb - h - 4)} ${n1(x + w + 8)} ${n1(yb - h + 2)}Z"/>`; if (r() < 0.5) lit += `<rect x="${n1(x + w * 0.4)}" y="${n1(yb - h * 0.7)}" width="5" height="5" fill="${WARM}" opacity=".8"/>`; x = n1(x + w + 6); }
      else if (t < 0.86) { const w = n1(30 + r() * 50), h = n1(30 + r() * 70); s += `<rect x="${x}" y="${yb - h}" width="${w}" height="${h}"/>`; for (let k = 0; k < 4; k++) if (r() < 0.6) lit += `<rect x="${n1(x + 5 + r() * (w - 12))}" y="${n1(yb - h + 6 + r() * (h - 14))}" width="4" height="5" fill="${neon[Math.floor(r() * neon.length)]}" opacity=".85"/>`; x = n1(x + w + 4); }
      else { const w = n1(16 + r() * 10), h = n1(80 + r() * 50); s += `<rect x="${x}" y="${yb - h}" width="${w}" height="${h}"/><path d="M${x - 3} ${yb - h}L${n1(x + w / 2)} ${n1(yb - h - 24)}L${n1(x + w + 3)} ${yb - h}Z"/>`; lit += `<circle cx="${n1(x + w / 2)}" cy="${n1(yb - h - 26)}" r="3" fill="#e86a6a"/>`; x = n1(x + w + 10); }
    }
    return `<g fill="${c}">${s}</g>${lit}`;
  }
  // 한강인도교(옆에서 본 쇠다리)
  function bridge(x0, x1, y, h, n, c = '#10151f', cars = []) {
    const w = (x1 - x0) / n; let s = '';
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = 8, pts = Array.from({ length: m + 1 }, (_, k) => [n1(a + w * k / m), n1(y - 10 - h * Math.sin(Math.PI * k / m))]);
      s += `<path d="M${pts.map((p) => p.join(' ')).join('L')}" stroke="${c}" stroke-width="5" fill="none"/>`;
      pts.forEach(([px, py], k) => { s += `<path d="M${px} ${y}L${px} ${py}" stroke="${c}" stroke-width="2.5"/>`; if (k < m) s += `<path d="M${px} ${y}L${pts[k + 1][0]} ${pts[k + 1][1]}" stroke="${c}" stroke-width="2"/>`; });
      s += `<rect x="${n1(a - 9)}" y="${y}" width="18" height="70" fill="${c}"/>`;
    }
    return `<g filter="url(#sb-cut)">${s}<rect x="${x0 - 9}" y="${y}" width="18" height="70" fill="${c}"/><rect x="${x1 - 9}" y="${y}" width="18" height="70" fill="${c}"/><rect x="${x0}" y="${y - 6}" width="${x1 - x0}" height="12" fill="${c}"/></g>
      ${cars.map(([cx, dir]) => `<rect x="${cx}" y="${y - 16}" width="26" height="11" rx="3" fill="${c}"/><circle cx="${dir < 0 ? cx : cx + 26}" cy="${y - 10}" r="3.5" fill="${WARM}"/><circle cx="${dir < 0 ? cx : cx + 26}" cy="${y - 10}" r="16" fill="url(#sb-lamp)"/>`).join('')}`;
  }
  // 기와집 한 채(가게 앞 포렴 포함)
  function hanok(x, y, w, h, o = {}) {
    const wall = o.wall || '#cfc3a6', roof = o.roof || '#3b3d40', T = y - h;
    let tiles = ''; for (let k = 1; k < w / 14; k++) tiles += `<path d="M${x + k * 14} ${T - 6}V${T - 30}" stroke="#2c2e31" stroke-width="3"/>`;
    return `<g filter="url(#sb-cut)"><rect x="${x}" y="${T}" width="${w}" height="${h}" fill="${wall}"/>${Array.from({ length: Math.floor(w / 60) }, (_, k) => `<rect x="${x + 14 + k * 60}" y="${T + 16}" width="38" height="${h - 30}" fill="${o.door || '#6b5236'}"/><path d="M${x + 33 + k * 60} ${T + 16}V${y - 14}" stroke="#4a3822" stroke-width="2"/>`).join('')}
      <path d="M${x - 34} ${T - 4}Q${x - 6} ${T + 4} ${x + 8} ${T - 34}H${x + w - 8}Q${x + w + 6} ${T + 4} ${x + w + 34} ${T - 4}Q${x + w / 2} ${T + 12} ${x - 34} ${T - 4}Z" fill="${roof}"/>${tiles}
      <path d="M${x - 2} ${T - 36}H${x + w + 2}" stroke="${roof}" stroke-width="9" stroke-linecap="round"/></g>
      ${o.sign ? `<rect x="${x + w / 2 - 50}" y="${T + 6}" width="100" height="26" fill="${o.sign}"/>` : ''}`;
  }
  // 백화점(5층, 옥탑, 세로 간판)
  function store(x, y, w, h) {
    let win = ''; for (let f = 0; f < 5; f++) for (let k = 0; k < 6; k++) win += `<rect x="${x + 16 + k * (w - 32) / 6}" y="${y - h + 36 + f * (h - 120) / 5}" width="${(w - 32) / 6 - 12}" height="${(h - 120) / 5 - 20}" fill="#5d6a72"/>`;
    return `<g filter="url(#sb-cut)"><rect x="${x + w * 0.22}" y="${y - h - 56}" width="${w * 0.56}" height="60" fill="#b0a387"/><rect x="${x + w * 0.3}" y="${y - h - 96}" width="${w * 0.4}" height="40" fill="#e9dfc8" stroke="#8c7f64" stroke-width="4"/>
      <rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#c4b79c"/><rect x="${x - 8}" y="${y - h}" width="${w + 16}" height="16" fill="#9c8f74"/>${win}
      ${Array.from({ length: 6 }, (_, k) => `<path d="M${x + 10 + k * (w - 20) / 6} ${y - 76}h${(w - 20) / 6 - 6}l-10 26h${-(w - 20) / 6 + 26}z" fill="${k % 2 ? RED : SNOW}"/>`).join('')}<rect x="${x + 10}" y="${y - 50}" width="${w - 20}" height="50" fill="#3a3f46"/>
      <rect x="${x + w - 6}" y="${y - h + 30}" width="56" height="190" fill="${INK}"/></g>
      <text x="${x + w + 22}" y="${y - h + 30}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="38" fill="${WARM}">${['백', '화', '점'].map((c, i) => `<tspan x="${x + w + 22}" dy="${i ? 56 : 52}">${c}</tspan>`).join('')}</text>`;
  }
  // 전차(옆모습, 지붕 위 트롤리 장대)
  const tram = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M268 -170L170 -300" stroke="${INK}" stroke-width="5"/><circle cx="170" cy="-300" r="6" fill="${INK}"/>
    <g filter="url(#sb-cut)"><rect x="20" y="-192" width="360" height="26" rx="8" fill="#2c3f36"/><rect x="0" y="-170" width="400" height="148" rx="16" fill="#3d5a4c"/><rect x="0" y="-150" width="400" height="58" fill="#e3d6b8"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${18 + i * 47}" y="-144" width="36" height="46" rx="4" fill="#8fa3a6"/>`).join('')}<rect x="168" y="-188" width="64" height="20" fill="${PAPER}"/><rect x="0" y="-30" width="400" height="12" fill="#1b2420"/>
      ${[66, 106, 294, 334].map((wx) => `<circle cx="${wx}" cy="-12" r="13" fill="${INK}"/>`).join('')}</g>
    <text x="200" y="-172" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="17" fill="${INK}">종로</text></g>`;
  const pole = (x, y, h) => `<g filter="url(#sb-cut)" fill="#3a2e24"><rect x="${x - 6}" y="${y - h}" width="12" height="${h}"/><rect x="${x - 40}" y="${y - h + 24}" width="80" height="8"/><rect x="${x - 30}" y="${y - h + 50}" width="60" height="7"/></g>`;
  // 1930년대 택시(왼쪽으로 달린다)
  const taxi = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M6 -52L-260 -110V12Z" fill="#ffe3a0" opacity=".2"/>
    <g filter="url(#sb-cut)"><path d="M0 -30C0 -46 10 -54 40 -56L112 -60L132 -98C136 -104 142 -106 152 -106H240C252 -106 258 -100 262 -92L282 -60C296 -58 304 -50 304 -36V-18H0Z" fill="#151515"/>
      <path d="M140 -94H186V-62H124ZM194 -94H246L264 -62H194Z" fill="#6a7088"/><rect x="214" y="-94" width="15" height="12" fill="${INK}"/><rect x="207" y="-83" width="29" height="3" fill="${INK}"/><circle cx="221" cy="-72" r="7" fill="${INK}"/><path d="M212 -66h20v6h-20z" fill="${INK}"/>
      <circle cx="44" cy="-14" r="24" fill="${INK}"/><circle cx="250" cy="-14" r="24" fill="${INK}"/><circle cx="44" cy="-14" r="7" fill="#8a8a8a"/><circle cx="250" cy="-14" r="7" fill="#8a8a8a"/>
      <rect x="150" y="-118" width="54" height="14" rx="3" fill="${WARM}"/></g><circle cx="8" cy="-46" r="8" fill="${WARM}"/></g>`;
  // 경찰 오토바이와 순사(왼쪽으로 달린다)
  const moto = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M2 -92L-200 -140V-40Z" fill="#ffe3a0" opacity=".16"/>
    <g filter="url(#sb-cut)" fill="${INK}"><circle cx="0" cy="-30" r="30" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="150" cy="-30" r="30" fill="none" stroke="${INK}" stroke-width="11"/>
      <path d="M18 -42L48 -80Q92 -96 132 -78L158 -40L132 -32H44Z"/><rect x="58" y="-64" width="54" height="34" rx="6"/><path d="M22 -46L6 -100" stroke="${INK}" stroke-width="9"/><path d="M-6 -102H18" stroke="${INK}" stroke-width="6"/>
      <path d="M98 -84L128 -86L104 -156L80 -150Z"/><circle cx="90" cy="-172" r="16"/><path d="M74 -178Q90 -196 106 -180V-174H74Z"/><path d="M76 -177H54V-172H76Z"/>
      <path d="M92 -146L50 -122L12 -102" stroke="${INK}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M114 -84L70 -74L84 -40" stroke="${INK}" stroke-width="15" fill="none" stroke-linecap="round"/></g>
    <path d="M112 -98L172 -66" stroke="#a9a9a9" stroke-width="4"/><circle cx="2" cy="-96" r="8" fill="${WARM}"/></g>`;
  const streetLamp = (x, y, h) => `<circle cx="${x}" cy="${y - h}" r="120" fill="url(#sb-lamp)" opacity=".7"/><g filter="url(#sb-cut)"><rect x="${x - 5}" y="${y - h}" width="10" height="${h}" fill="${INK}"/><rect x="${x - 14}" y="${y - 30}" width="28" height="30" fill="${INK}"/></g><circle cx="${x}" cy="${y - h - 14}" r="20" fill="#f5ecd6"/>`;

  // ───────── 무도회 홀 ─────────
  const HALLDEF = `<pattern id="sb-mn-damask" width="64" height="84" patternUnits="userSpaceOnUse"><rect width="64" height="84" fill="#cdbf98"/><path d="M32 8C44 22 44 34 32 42C20 34 20 22 32 8ZM32 42C44 50 44 62 32 76C20 62 20 50 32 42Z" fill="#b5a372" opacity=".55"/><circle cx="0" cy="42" r="5" fill="#b5a372" opacity=".5"/><circle cx="64" cy="42" r="5" fill="#b5a372" opacity=".5"/></pattern>
    <radialGradient id="sb-mn-vig" cx=".5" cy=".45" r=".78"><stop offset=".5" stop-color="#140d08" stop-opacity="0"/><stop offset="1" stop-color="#140d08" stop-opacity=".62"/></radialGradient>`;
  const hallBg = () => `${HALLDEF}<rect width="1600" height="900" fill="url(#sb-mn-damask)"/>
    <rect y="520" width="1600" height="130" fill="#5e4128"/><path d="M0 522H1600" stroke="#3f2a1c" stroke-width="8"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 100 + 12}" y="542" width="76" height="90" fill="none" stroke="#4a3220" stroke-width="4"/>`).join('')}
    <rect y="650" width="1600" height="250" fill="url(#sb-boards)"/><rect y="650" width="1600" height="250" fill="#2a1a10" opacity=".22"/>`;
  const vignette = '<rect width="1600" height="900" fill="url(#sb-mn-vig)"/>';
  function chand(x, y, s = 1) {
    const arms = [-110, -70, -34, 0, 34, 70, 110];
    return `<circle cx="${x}" cy="${y}" r="${230 * s}" fill="url(#sb-lamp)" opacity=".75"/><path d="M${x} 0V${y - 40 * s}" stroke="#7a6232" stroke-width="4"/>
      <g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><path d="M-110 0Q0 52 110 0" stroke="#b08d4a" stroke-width="8" fill="none"/><path d="M-70 -14Q0 26 70 -14" stroke="#b08d4a" stroke-width="6" fill="none"/>
        <path d="M-8 -42H8L16 -6H-16Z" fill="#b08d4a"/><path d="M0 -6V44" stroke="#b08d4a" stroke-width="6"/><circle cy="50" r="10" fill="#b08d4a"/>
        ${arms.map((dx) => { const dy = Math.abs(dx) > 90 ? -6 : Math.abs(dx) > 50 ? (Math.abs(dx) > 60 ? -20 : 0) : 14; return `<rect x="${dx - 4}" y="${dy - 22}" width="8" height="18" fill="#efe4cc"/><circle cx="${dx}" cy="${dy - 28}" r="8" fill="${WARM}"/>`; }).join('')}</g>`;
  }
  function palm(x, y, s, c = '#2f3a26') {
    let leaves = ''; for (let i = 0; i < 9; i++) { const a = -168 + i * 19.5; leaves += `<ellipse cx="0" cy="0" rx="92" ry="15" transform="translate(0 -200) rotate(${a}) translate(92 0)"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><g fill="${c}"><path d="M-7 -64L-4 -200H4L7 -64Z"/>${leaves}</g><path d="M-48 -66H48L38 0H-38Z" fill="#7a5a36"/><rect x="-54" y="-72" width="108" height="12" fill="#5e4128"/></g>`;
  }
  // 발코니로 나가는 유리 쌍문(밤하늘과 달)
  const fdoor = (x, y, w, h, moon) => `<g filter="url(#sb-cut)"><rect x="${x - 16}" y="${y - 16}" width="${w + 32}" height="${h + 16}" fill="#5e4128"/></g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c2a44"/>
    ${moon ? `<circle cx="${x + w * 0.66}" cy="${y + 70}" r="26" fill="#f3e6c4"/>` : ''}${stars(5, x, 1).replace(/cy="(\d+)"/g, (m, v) => `cy="${y + 20 + (+v % 120)}"`).replace(/cx="(\d+)"/g, (m, v) => `cx="${x + 10 + (+v % (w - 20))}"`)}
    <path d="M${x + w / 2} ${y}V${y + h}${[1, 2, 3, 4].map((k) => `M${x} ${y + h * k / 5}H${x + w}`).join('')}" stroke="#5e4128" stroke-width="6"/>
    <path d="M${x - 20} ${y - 20}C${x + 10} ${y + h * 0.3} ${x - 10} ${y + h * 0.7} ${x + 6} ${y + h}H${x - 26}Z" fill="#6b1f1f"/><path d="M${x + w + 20} ${y - 20}C${x + w - 10} ${y + h * 0.3} ${x + w + 10} ${y + h * 0.7} ${x + w - 6} ${y + h}H${x + w + 26}Z" fill="#6b1f1f"/>`;
  // 밴드 무대(피아노, 드럼, 색소폰, 트럼펫)
  function band(x0, top, front) {
    return `<g filter="url(#sb-cut)"><rect x="${x0}" y="${top}" width="${1600 - x0}" height="${front - top}" fill="#4a2a1c"/><rect x="${x0}" y="${top - 12}" width="${1600 - x0}" height="16" fill="#6b4a2e"/></g>
      ${person({ kind: 'man', x: x0 + 110, y: top, h: 230 })}
      <g filter="url(#sb-cut)" fill="${INK}"><path d="M${x0 + 20} ${top - 70}L${x0 + 20} ${top - 110}H${x0 + 210}C${x0 + 210} ${top - 140} ${x0 + 170} ${top - 170} ${x0 + 110} ${top - 170}H${x0 + 40}Z"/><path d="M${x0 + 26} ${top - 110}L${x0 + 170} ${top - 220}L${x0 + 180} ${top - 208}L${x0 + 40} ${top - 104}Z"/><rect x="${x0 + 30}" y="${top - 72}" width="12" height="72"/><rect x="${x0 + 190}" y="${top - 72}" width="12" height="72"/></g>
      ${person({ kind: 'man', x: x0 + 360, y: top, h: 220 })}
      <g filter="url(#sb-cut)"><circle cx="${x0 + 330}" cy="${top - 56}" r="56" fill="#efe4cc" stroke="${INK}" stroke-width="10"/><ellipse cx="${x0 + 420}" cy="${top - 170}" rx="44" ry="8" fill="${GOLD}"/><path d="M${x0 + 420} ${top - 170}V${top}" stroke="${INK}" stroke-width="5"/><ellipse cx="${x0 + 260}" cy="${top - 96}" rx="34" ry="12" fill="${INK}"/><path d="M${x0 + 260} ${top - 96}V${top}" stroke="${INK}" stroke-width="5"/></g>
      ${person({ kind: 'man', x: x0 + 560, y: top, h: 250, flip: true })}<path d="M${x0 + 556} ${top - 200}C${x0 + 540} ${top - 150} ${x0 + 530} ${top - 120} ${x0 + 546} ${top - 104}C${x0 + 560} ${top - 96} ${x0 + 572} ${top - 112} ${x0 + 566} ${top - 126}" stroke="${GOLD}" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${person({ kind: 'man', x: x0 + 700, y: top, h: 250, flip: true, pose: 'reach' })}<path d="M${x0 + 676} ${top - 220}L${x0 + 610} ${top - 214}" stroke="${GOLD}" stroke-width="9"/><path d="M${x0 + 610} ${top - 214}l-16 -12v24z" fill="${GOLD}"/>
      <g fill="${INK}" filter="url(#sb-cut)"><path d="M${x0 + 470} ${top}V${top - 130}M${x0 + 800} ${top}V${top - 130}" stroke="${INK}" stroke-width="5"/><rect x="${x0 + 445}" y="${top - 150}" width="50" height="34" transform="rotate(-10 ${x0 + 470} ${top - 133})"/><rect x="${x0 + 775}" y="${top - 150}" width="50" height="34" transform="rotate(-10 ${x0 + 800} ${top - 133})"/></g>`;
  }

  // ───────── 화장실(삼면경과 열린 들창) ─────────
  function dressing(fx) {
    return `<rect width="1600" height="900" fill="#e7d6cc"/><rect y="560" width="1600" height="100" fill="#8a6440"/><path d="M0 560H1600" stroke="#5e4128" stroke-width="8"/><rect y="660" width="1600" height="240" fill="url(#sb-boards)"/>
      <rect x="80" y="230" width="210" height="430" fill="#f6dfa0"/><circle cx="185" cy="500" r="200" fill="url(#sb-lamp)"/><g filter="url(#sb-cut)"><rect x="64" y="214" width="16" height="446" fill="#5e4128"/><rect x="290" y="214" width="16" height="446" fill="#5e4128"/><rect x="64" y="214" width="242" height="16" fill="#5e4128"/><path d="M306 230L390 260V690L306 660Z" fill="#7a5838"/></g>
      ${noble({ x: 120, y: 660, h: 300, pose: 'reach' })}${lupin({ x: 220, y: 664, h: 320, pose: 'reach' })}
      <rect x="1100" y="190" width="380" height="380" fill="#1c2a44"/><circle cx="1360" cy="270" r="40" fill="#f3e6c4"/><circle cx="1360" cy="270" r="120" fill="url(#sb-lamp)" opacity=".4"/>
      <path d="M1100 470C1180 430 1240 450 1300 420S1420 430 1480 400V570H1100Z" fill="#142018"/><path d="M1160 470C1160 380 1220 360 1250 420C1270 360 1330 380 1320 450Z" fill="#101a13"/>
      <g filter="url(#sb-cut)"><rect x="1084" y="174" width="412" height="16" fill="#5e4128"/><rect x="1084" y="570" width="412" height="22" fill="#5e4128"/><rect x="1084" y="174" width="16" height="410" fill="#5e4128"/><rect x="1480" y="174" width="16" height="410" fill="#5e4128"/>
        <path d="M1100 190L1010 150V610L1100 570Z" fill="#8fa3b6" stroke="#5e4128" stroke-width="10"/><path d="M1480 190L1570 150V610L1480 570Z" fill="#8fa3b6" stroke="#5e4128" stroke-width="10"/></g>
      <path d="M1100 210C1060 300 1100 380 1050 470C1030 520 1060 560 1040 600" stroke="#fff8ea" stroke-width="26" fill="none" opacity=".7" stroke-linecap="round"/><path d="M1480 210C1520 290 1470 380 1530 460" stroke="#fff8ea" stroke-width="22" fill="none" opacity=".6" stroke-linecap="round"/>
      <g stroke="#9fb0c8" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"><path d="M980 300q-40 10-70 -4"/><path d="M990 360q-50 14-90 -2"/></g>
      <path d="M1100 592L1480 592L1420 900L860 900Z" fill="#c8d6ea" opacity=".2"/>
      <circle cx="560" cy="290" r="150" fill="url(#sb-lamp)" opacity=".8"/><circle cx="800" cy="290" r="150" fill="url(#sb-lamp)" opacity=".8"/>
      <g filter="url(#sb-cut)"><path d="M610 520V300Q680 230 750 300V520Z" fill="#a9b8be" stroke="#7a5838" stroke-width="12"/><path d="M604 520L540 500V310L604 300Z" fill="#9aaab0" stroke="#7a5838" stroke-width="10"/><path d="M756 520L820 500V310L756 300Z" fill="#9aaab0" stroke="#7a5838" stroke-width="10"/>
        <rect x="520" y="520" width="320" height="34" fill="#7a5838"/><rect x="530" y="554" width="20" height="150" fill="#5e4128"/><rect x="810" y="554" width="20" height="150" fill="#5e4128"/><rect x="560" y="554" width="240" height="40" fill="#6b4a2e"/>
        <rect x="560" y="294" width="12" height="40" fill="#b08d4a"/><rect x="788" y="294" width="12" height="40" fill="#b08d4a"/></g>
      <path d="M640 330L700 470M670 310L730 440" stroke="#e9f1f3" stroke-width="6" opacity=".55"/>
      ${fx || ''}`;
  }
  // 바닥에 주저앉아 들창을 가리키는 공작부인(흰 야회복, 비뚤어진 공작 관)
  const fallen = (x, y, h) => `<g transform="translate(${x} ${y}) scale(${h})" filter="url(#sb-cut)" fill="${SNOW}">
      <path d="M-.44 0C-.42 -.12-.3 -.24-.09 -.28L.12 -.28C.27 -.22.37 -.1.42 0Z"/><path d="M-.1 -.27C-.14 -.4-.12 -.5-.07 -.57L.05 -.58C.09 -.5.08 -.38.07 -.27Z"/><circle cx="-.01" cy="-.65" r=".064"/>
      <g transform="rotate(-16 -.01 -.7)">${fan(-0.01, -0.705, 0.13, 9, 0.007)}</g>
      <path d="M.03 -.54L.18 -.6L.33 -.67" stroke="${SNOW}" stroke-width=".042" fill="none" stroke-linecap="round"/><path d="M-.07 -.53L-.07 -.44L.02 -.52" stroke="#d2c6ad" stroke-width=".04" fill="none" stroke-linecap="round"/>
      <circle cx=".035" cy="-.535" r=".024" fill="${RED}"/></g>`;

  // ───────── 카메오(이 테마의 옆얼굴, 글자를 조금 크게) ─────────
  const P = {
    eunmong: `<g transform="translate(16 44) scale(.84)"><path d="${HEAD}"/><path d="M62 132C48 70 84 28 126 32C152 34 168 54 166 76C142 66 112 70 96 88C86 100 80 116 80 134Z"/><path d="M62 118C46 142 54 168 78 174C88 156 86 138 80 128Z"/><circle cx="104" cy="156" r="7" fill="${GOLD}"/></g>${fan(112, 76, 70, 9, 3)}<path d="M88 82Q112 64 136 82L132 90Q112 76 92 90Z" fill="${GOLD}"/>`,
    baek: `<path d="${HEAD}"/><path d="M66 118C60 70 86 38 122 36C146 36 162 50 165 68C140 60 110 62 92 74C80 84 74 100 76 120Z"/><path d="M82 80C98 62 124 52 152 56M74 100C88 80 110 70 134 68" stroke="#a39a8c" stroke-width="4" fill="none"/><path d="M148 128C160 123 175 125 181 131C174 138 160 137 148 134Z"/><path d="M60 240L74 212L150 200L190 240Z" fill="${INK}"/><path d="M76 212L150 200" stroke="${GOLD}" stroke-width="5"/><path d="M70 240L184 204" stroke="${RED}" stroke-width="12"/>`,
    iseon: `<path d="${HEAD}"/><rect x="72" y="-30" width="88" height="82" rx="3"/><ellipse cx="116" cy="52" rx="76" ry="10"/><path d="M96 120C98 152 118 180 146 188C162 188 172 178 172 162C160 166 150 164 140 158Z"/><circle cx="151" cy="99" r="11" fill="none" stroke="${LIGHT}" stroke-width="3"/><path d="M144 108Q130 150 118 198" stroke="${LIGHT}" stroke-width="1.8" fill="none"/><path d="M152 204L130 192V216ZM152 204L174 192V216Z" fill="${LIGHT}"/>`,
    namsu: `<path d="${HEAD}"/><path d="M64 112C58 66 88 36 124 36C150 38 164 54 165 72C140 64 112 64 94 76C82 86 76 100 78 116Z"/><path d="M92 84L170 82C179 90 177 104 169 110L96 112Z"/><path d="M72 90C50 90 34 104 24 122C40 114 56 108 76 104ZM72 100C56 110 46 126 44 148C56 130 66 120 80 112Z"/><path d="M140 95Q151 89 162 95Q151 101 140 98Z" fill="${LIGHT}"/>`,
    jeongran: `<path d="${HEAD}"/><path d="M62 132C48 70 84 28 126 32C152 34 168 54 166 76C142 66 112 70 96 88C86 100 80 116 80 134Z"/><circle cx="68" cy="84" r="28"/><path d="M58 60C54 18 108 0 142 22C120 20 96 30 84 56Z"/><circle cx="86" cy="58" r="18" fill="${RED}"/><path d="M78 56Q86 46 95 56Q86 64 80 60" stroke="#5a1212" stroke-width="2.5" fill="none"/><circle cx="104" cy="162" r="12" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    haksu: `<path d="${HEAD}"/><path d="M66 110C60 70 86 40 122 38C146 38 160 50 164 66C140 60 112 62 94 74C82 84 76 98 78 112Z"/><path d="M56 62C58 28 92 16 118 24C144 16 178 28 178 62C158 50 136 46 118 50C100 46 76 50 56 62Z"/><circle cx="56" cy="64" r="17"/><circle cx="178" cy="64" r="17"/><path d="M128 196L150 188L176 214L140 232Z" fill="${RED}"/>`,
    oh: `<path d="${HEAD}"/><path d="M66 116C58 68 88 38 124 36C150 36 164 52 166 70C150 58 126 56 108 62L104 52C96 60 86 74 80 92C76 100 76 108 78 118Z"/><circle cx="150" cy="99" r="11" fill="none" stroke="${GOLD}" stroke-width="3.5"/><path d="M139 99L102 101" stroke="${GOLD}" stroke-width="2.5"/><path d="M84 196L148 190L156 214L80 220Z" fill="#2b2420"/><path d="M84 196L148 190" stroke="${LIGHT}" stroke-width="2.5"/><path d="M106 228h18M104 238h20" stroke="${LIGHT}" stroke-width="3.5"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = uid('c'), nw = Math.max(190, name.length * 32 + 56);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e9dfc8"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - nw / 2}" y="${cy + ry + 24}" width="${nw}" height="48" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 58}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="29" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${cy + ry + 106 + i * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="25" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  // 빨간 물음표와 손글씨 물음
  const qmark = (x, y, text, size = 38) => `<circle cx="${x}" cy="${y}" r="33" fill="${RED}"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 80}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${RED}">${text}</text>`;
  const dash = (d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;
  const sheet = (inner) => `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/><rect x="56" y="64" width="1488" height="772" fill="none" stroke="#b79c5e" stroke-width="2"/>${inner}`;

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳 — 한강 건너 명수대의 양옥, 쇠다리와 강 건너 경성의 불빛
    { cap: '생일 무도회에 초대받지 않은 광대가 나타났다. 광대가 사라지고 얼마 뒤 비명이 들렸다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${stars(40, 5, 260)}
        <circle cx="330" cy="200" r="190" fill="url(#sb-lamp)" opacity=".35"/><circle cx="330" cy="200" r="54" fill="#f3e6c4"/>
        <path d="M0 430C140 360 260 336 380 372S600 320 720 352S900 400 1040 374S1350 340 1600 392V500H0Z" fill="#222b43"/>
        ${skyline(480, 7)}
        <rect y="478" width="1600" height="330" fill="#2b3a4a"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="${330 - 60 + (k % 3) * 22}" y="${500 + k * 26}" width="${120 - (k % 3) * 40}" height="4" fill="#f3e6c4" opacity="${0.55 - k * 0.05}"/>`).join('')}
        ${bridge(-40, 660, 552, 50, 5, '#10151f', [[120, -1], [430, 1]])}
        <path d="M660 900C640 800 610 690 640 572C676 556 700 552 720 552C860 550 940 530 1040 528C1220 524 1400 508 1600 500V900Z" fill="#18201c"/>
        ${willow(905, 548, 0.95)}${mansion(1080, 532, 0.95)}
        <path d="M660 556C820 556 900 560 1000 556C1120 552 1260 544 1418 534" stroke="#6f6656" stroke-width="12" fill="none"/>
        <g filter="url(#sb-cut)" fill="#0d0f14"><rect x="760" y="537" width="44" height="17" rx="5"/><rect x="884" y="539" width="44" height="17" rx="5"/></g><circle cx="760" cy="546" r="4" fill="${WARM}"/><circle cx="928" cy="548" r="4" fill="${WARM}"/>
        ${person({ kind: 'man', x: 1430, y: 534, h: 46, acc: 'tophat' })}${person({ kind: 'woman', x: 1452, y: 534, h: 42, flip: true })}
        ${note(1180, 320, 1.3)}${note(1250, 270, 1)}${note(1120, 260, 0.9)}
        <path d="M0 900V760C260 740 460 772 640 748L680 900Z" fill="#0f150f"/><path d="M1600 900V700C1400 730 1200 760 1000 780C900 790 800 820 700 900Z" fill="#0c120d"/>`) },

    // 2. 사람들(1) — 공작부인과 늙은 약혼자, 그리고 낯선 화가
    { cap: '무용가 주은몽의 생일이었다. 낯선 화가 하나가 다른 손님 대신 왔다고 했다.', people: [['주은몽', '공작부인으로 불리는 무용가'], ['백영호', '은몽과 약혼한 조각가'], ['이선배', '김수일 대신 왔다는 화가']], svg: () => page(sheet(`
        ${tie(800, 360, 1280, 360, '약혼')}${tie(320, 360, 800, 360, '?', true, RED)}
        ${dash('M1040 384V640')}${dash('M560 384V640')}
        ${cam(320, 360, 'iseon', '화가 이선배', '김수일 대신 왔다는|낯선 손님', 1)}
        ${cam(800, 360, 'eunmong', '주은몽', '공작부인이라 불리는|세계적인 무용가', 1.12)}
        ${cam(1280, 360, 'baek', '백영호', '백만장자 조각가|쉰다섯 살', 1)}
        ${qmark(560, 678, '오늘 처음 만난 사이?')}${qmark(1040, 678, '사랑일까, 백만 원일까?')}`), '#e6d9bd') },

    // 3. 사람들(2) — 백씨 집안의 남매, 정란의 약혼자, 고문변호사
    { cap: '백영호의 두 자녀도 무도회에 왔다.', people: [['백남수', '백영호의 아들인 탐정소설가'], ['백정란', '백영호의 딸인 피아니스트'], ['문학수', '정란의 약혼자'], ['오상억', '백씨 집안의 변호사']], svg: () => page(sheet(`
        ${tie(230, 330, 610, 330, '남매')}${tie(610, 330, 990, 330, '약혼')}
        ${dash('M1370 620Q1370 700 1180 700H800Q610 700 610 620')}
        ${cam(230, 330, 'namsu', '백남수', '백영호의 아들|탐정소설가', 0.92)}
        ${cam(610, 330, 'jeongran', '백정란', '백영호의 딸|피아니스트', 0.92)}
        ${cam(990, 330, 'haksu', '문학수', '의학박사|정란의 약혼자', 0.92)}
        ${cam(1370, 330, 'oh', '오상억', '백씨 집|고문변호사', 0.92)}
        ${qmark(990, 700, '아버지가 밀던 사윗감?')}`), '#e6d9bd') },

    // 4. 그날 밤(1) — 샹들리에 아래 가장무도회
    { cap: '1938년 3월 15일 밤, 한강 건너 명수대. 공작 관을 쓴 은몽은 약혼자 백영호와 춤을 추었다.', svg: () => page(`${hallBg()}
        ${fdoor(170, 150, 160, 370, true)}${fdoor(1270, 150, 160, 370, false)}
        ${chand(560, 170, 0.9)}${chand(1040, 170, 0.9)}
        <circle cx="790" cy="560" r="300" fill="url(#sb-lamp)" opacity=".7"/><ellipse cx="790" cy="800" rx="260" ry="34" fill="#ffe3a0" opacity=".25"/>
        ${palm(70, 700, 1.1)}${lupin({ x: 150, y: 800, h: 330, pose: 'cane', cane: true })}
        ${knight({ x: 360, y: 770, h: 300 })}${courtLady({ x: 440, y: 770, h: 280, flip: true, pose: 'reach' })}
        ${noble({ x: 735, y: 800, h: 345, pose: 'reach' })}${peacock({ x: 830, y: 800, h: 325, flip: true, pose: 'reach' })}
        ${toreador({ x: 1150, y: 770, h: 300, pose: 'reach' })}${carmen({ x: 1228, y: 770, h: 280, flip: true, pose: 'reach' })}
        ${robe({ x: 1490, y: 800, h: 335, flip: true })}<circle cx="1452" cy="545" r="6" fill="${WARM}"/>
        ${note(620, 330, 1.2)}${note(980, 300, 1)}${note(700, 250, 0.8)}${vignette}`) },

    // 5. 그날 밤(2) — 밴드 옆의 주홍 어릿광대
    { cap: '밴드 옆에 주홍빛 어릿광대가 잠깐 모습을 드러냈다. 손님 명단에는 없는 사람이었다.', svg: () => page(`${hallBg()}
        ${chand(980, 150, 0.8)}
        ${band(620, 560, 650)}
        <path d="M1040 0H1170L1300 760H900Z" fill="#ffe3a0" opacity=".2"/><ellipse cx="1110" cy="760" rx="170" ry="30" fill="#ffe3a0" opacity=".35"/>
        ${clown({ x: 1110, y: 760, h: 360, pose: 'shock' })}
        ${note(1240, 330, 1.4, VERM)}${note(980, 300, 1.1, VERM)}
        ${palm(70, 690, 1.2)}
        ${courtLady({ x: 250, y: 960, h: 560, flip: false })}${knight({ x: 470, y: 950, h: 600, pose: 'point' })}
        ${vignette}`) },

    // 6. 그날 밤(3) — 화장실의 비명, 열린 들창
    { cap: '오 분 뒤, 화장실에서 비명이 났다. 은몽이 어깨를 감싸 쥔 채 열린 들창을 가리켰다.', svg: () => page(dressing(`
        ${fallen(860, 720, 300)}
        <g transform="translate(740 730) rotate(-18)" filter="url(#sb-cut)"><path d="M0 -6L90 -2L104 0L90 2L0 6Z" fill="#d7dde0"/><rect x="-34" y="-7" width="34" height="14" rx="4" fill="${INK}"/><rect x="-4" y="-16" width="8" height="32" fill="${GOLD}"/></g>
        <g transform="translate(560 744) rotate(80)" filter="url(#sb-cut)"><rect x="-40" y="-14" width="80" height="18" rx="6" fill="#7a5838"/><rect x="-36" y="0" width="10" height="60" fill="#5e4128"/><rect x="26" y="0" width="10" height="60" fill="#5e4128"/></g>
        <g filter="url(#sb-cut)"><path d="M880 330h220a24 24 0 0 1 24 24v44a24 24 0 0 1 -24 24h-150l-60 40 18 -40h-28a24 24 0 0 1 -24 -24v-44a24 24 0 0 1 24 -24z" fill="${PAPER}"/></g>
        <text x="990" y="390" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="38" fill="${INK}">들창으로……!</text>`)) },

    // 7. 남은 것들 — 돋보기 셋
    { cap: '광대는 간데없고, 이상한 흔적들만 남았다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/>
        ${[[330, 430, 'knife'], [800, 430, 'powder'], [1270, 430, 'cast']].map(([x, y, k]) => { const id = uid('lens'); return `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#${id})">${k === 'knife' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#4a2a1c"/><rect x="${x - 140}" y="${y - 120}" width="280" height="250" fill="#f1eee6" transform="rotate(12 ${x} ${y})"/><path d="M${x - 130} ${y - 110}h270" stroke="#d8cfbe" stroke-width="6" transform="rotate(12 ${x} ${y})"/>
              <g transform="translate(${x - 40} ${y + 10}) rotate(-28)" filter="url(#sb-cut)"><path d="M0 -14L190 -6L222 0L190 6L0 14Z" fill="#c9cfd2"/><path d="M10 0H200" stroke="#eef2f4" stroke-width="3"/><rect x="-96" y="-15" width="96" height="30" rx="8" fill="${INK}"/><rect x="-10" y="-38" width="16" height="76" rx="4" fill="${GOLD}"/></g>`
            : k === 'powder' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#4a2a1c"/><path d="M${x - 200} ${y - 70}Q${x} ${y - 120} ${x + 200} ${y - 70}V${y + 200}H${x - 200}Z" fill="#6b2430"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${x - 170 + i * 42}" cy="${y - 64 - Math.sin(i / 8 * Math.PI) * 30}" r="6" fill="${GOLD}"/>`).join('')}
              <g fill="${SNOW}" opacity=".9" transform="translate(${x - 30} ${y + 10}) rotate(16)"><rect x="-10" y="0" width="110" height="120" rx="30"/>${[[-4, -70, 22, 80], [30, -95, 22, 100], [62, -88, 22, 95], [92, -60, 20, 70], [-38, 10, 20, 70]].map(([a, b, w, h], j) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="11" transform="rotate(${j === 4 ? -40 : 0} ${a} ${b + h})"/>`).join('')}</g>
              ${Array.from({ length: 22 }, (_, i) => { const r = rnd(40 + i); return `<circle cx="${n1(x - 150 + r() * 300)}" cy="${n1(y - 40 + r() * 220)}" r="${n1(2 + r() * 4)}" fill="${SNOW}" opacity=".8"/>`; }).join('')}`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="url(#sb-boards)"/>${[[x - 70, y + 10, -20], [x + 70, y - 20, 30]].map(([a, b, r]) => `<g transform="translate(${a} ${b}) rotate(${r})" filter="url(#sb-cut)"><ellipse rx="66" ry="80" fill="#3b2114"/><ellipse rx="50" ry="62" fill="#5a3320"/><ellipse cy="-6" rx="22" ry="26" fill="#2a170d"/><path d="M-10 -78Q0 -120 10 -78" stroke="${RED}" stroke-width="6" fill="none"/></g>`).join('')}`}</g>`; }).join('')}
        <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="330" y="720">지문 하나 없는 비수</text><text x="800" y="720">팔걸이에 묻은 흰 분가루</text><text x="1270" y="720">엎어진 캐스터네츠</text></g>`, '#e6d9bd') },

    // 8. 수상한 움직임 — 사라진 화가와 뒤쫓는 순사들
    { cap: '임경부의 취조를 앞두고 화가 이선배가 빠져나갔다. 순사들이 그 뒤를 쫓았다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${stars(30, 9, 200)}
        <path d="M0 400C200 370 420 360 640 380S1100 360 1600 380V450H0Z" fill="#1b2338"/>${skyline(438, 21, '#151b2b')}
        <rect y="436" width="1600" height="150" fill="#25334a"/>
        ${bridge(180, 1640, 470, 58, 6, '#0e131d', [[520, -1], [980, 1]])}
        <rect y="590" width="1600" height="50" fill="#1a1d22"/><rect y="636" width="1600" height="264" fill="#2c2c30"/><path d="M0 640H1600" stroke="#55534e" stroke-width="6"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="${k * 220 - 40}" y="768" width="120" height="8" fill="#6a665e" opacity=".6"/>`).join('')}
        ${streetLamp(150, 640, 300)}${streetLamp(780, 640, 300)}${streetLamp(1410, 640, 300)}
        <g stroke="#f5ecd6" stroke-width="6" opacity=".5" stroke-linecap="round"><path d="M640 720H760"/><path d="M660 760H820"/><path d="M640 800H740"/></g>
        ${taxi(300, 840, 1.15)}
        ${moto(1260, 872, 1.1)}${moto(920, 832, 1.05)}
        <text x="1160" y="600" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="46" fill="#f5ecd6" transform="rotate(-4 1160 600)">채칵 채칵</text>`) },

    // 9. 수상한 움직임 — 경성 거리, 정란에게 날아든 붉은 봉투
    { cap: '결혼식을 앞둔 정란에게 붉은 봉투가 날아들었다. 보낸 이의 이름은 없었다.', svg: () => page(`
        <linearGradient id="sb-mn-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c6c4"/><stop offset="1" stop-color="#efe2c4"/></linearGradient>
        <rect width="1600" height="900" fill="url(#sb-mn-day)"/>
        <path d="M480 420C560 330 640 300 720 330C780 250 880 230 960 300C1040 280 1120 320 1180 380C1300 360 1420 380 1600 420V700H480Z" fill="#8f9a8e"/>
        ${hanok(560, 700, 300, 120, { sign: RED })}${hanok(920, 700, 260, 110)}${hanok(1240, 700, 300, 120, { sign: '#2f4a3a' })}
        ${store(40, 700, 380, 470)}
        <rect y="700" width="1600" height="200" fill="#a89c84"/><path d="M0 760H1600M0 776H1600" stroke="#6f6656" stroke-width="5"/>
        <path d="M0 404H1600" stroke="${INK}" stroke-width="3"/><path d="M0 250Q800 290 1600 250M0 270Q800 310 1600 270" stroke="${INK}" stroke-width="2" fill="none"/>
        ${pole(470, 700, 470)}${pole(1220, 700, 470)}
        ${tram(470, 772, 0.95)}
        ${newsboy({ x: 90, y: 880, h: 250 })}${hanbokW({ x: 250, y: 885, h: 320 })}${durumagi({ x: 380, y: 885, h: 345, flip: true })}${modernGirl({ x: 880, y: 885, h: 320 })}${suitMan({ x: 985, y: 885, h: 345, flip: true })}
        <g transform="rotate(6 1340 330)" filter="url(#sb-cut)"><rect x="1150" y="220" width="380" height="230" fill="${BLOOD}"/><circle cx="1470" cy="270" r="30" fill="none" stroke="#e9c9b8" stroke-width="3" opacity=".7"/><path d="M1446 262h48M1446 278h48" stroke="#e9c9b8" stroke-width="2" opacity=".7"/></g>
        <text x="1320" y="300" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="36" fill="${PAPER}" transform="rotate(6 1340 330)">백정란 앞</text>
        <g transform="rotate(-5 1200 520)" filter="url(#sb-cut)"><rect x="1010" y="400" width="390" height="330" fill="${BLOOD}"/><rect x="1028" y="418" width="354" height="294" fill="none" stroke="#e9c9b8" stroke-width="2" opacity=".6"/></g>
        <g transform="rotate(-5 1200 520)" font-family="Nanum Pen Script" fill="${PAPER}" text-anchor="middle"><text x="1205" y="478" font-size="44">결혼식 날 퇴장 때는</text><text x="1205" y="538" font-size="54">장송행진곡을</text><text x="1205" y="598" font-size="54">쳐라.</text><text x="1330" y="680" font-size="36" text-anchor="end">─ 도화역자로부터</text></g>`) },

    // 10. 물음표 — 코르크 판
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="300" width="240" height="290" fill="#efe9da"/></g><circle cx="800" cy="312" r="12" fill="${RED}"/>
        ${clown({ x: 800, y: 550, h: 200, pose: 'shock' })}
        <text x="800" y="630" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">주홍 어릿광대</text>
        ${[[300, 230, '초대받지 않은|광대는 누구일까?', -4], [1300, 230, '광대는 어디로|사라졌을까?', 3], [300, 650, '왜 하필|공작부인을?', 2], [1300, 650, '붉은 봉투는|누가 보냈을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 11. 탐정 — 화가 이선배로 꾸민 유불란, 첫 공간(무도회 홀)에서 할 일
    { cap: '광대가 나타났을 때 무슨 곡이 흐르고 있었을까? 무도회장으로 돌아가 보자.', svg: () => page(`${hallBg()}
        ${chand(1000, 150, 0.8)}
        ${band(760, 560, 650)}
        <circle cx="1250" cy="600" r="120" fill="url(#sb-lamp)"/><g filter="url(#sb-cut)"><path d="M1250 750V630M1250 750l-30 12M1250 750l30 12" stroke="${INK}" stroke-width="6"/><rect x="1196" y="556" width="108" height="82" fill="#f3ead3" transform="rotate(-10 1250 597)"/></g>
        <path d="M1210 578h70M1210 596h70M1210 614h50" stroke="#8a8172" stroke-width="4" transform="rotate(-10 1250 597)"/>
        <g stroke="${RED}" stroke-width="5" fill="none"><circle cx="1250" cy="597" r="80" stroke-dasharray="10 9"/></g>
        ${palm(820, 700, 0.9)}<g filter="url(#sb-cut)"><rect x="880" y="610" width="260" height="70" rx="14" fill="#8a6a3a"/><rect x="870" y="560" width="34" height="120" rx="12" fill="#7a5a30"/><rect x="1118" y="560" width="34" height="120" rx="12" fill="#7a5a30"/><rect x="890" y="680" width="14" height="30" fill="#4a2a1c"/><rect x="1118" y="680" width="14" height="30" fill="#4a2a1c"/></g>
        ${lupin({ x: 400, y: 920, h: 640, pose: 'book', book: true })}
        <g transform="translate(400 920) scale(640)"><rect x="-.07" y="-.6" width=".13" height=".09" fill="#f3ead3" transform="rotate(-10)"/><path d="M-.03 -.585L.02 -.59" stroke="${GOLD}" stroke-width=".006" transform="rotate(-10)"/></g>
        ${vignette}`) },

    // 12. 빈 진상 페이지 — 장마다 한 장
    { cap: '광대가 홀연히 사라진 밤부터, 일곱 장에 걸쳐 가면 뒤의 얼굴을 좇는다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['가장무도회', '장송행진곡', '엿보는 눈', '사진 속의 처녀', '대동강 벼랑', '최후의 밤', '가면 아래'].map((t, i) => { const x = 170 + i * 210; return `
          <g filter="url(#sb-cut)"><rect x="${x - 88}" y="210" width="176" height="270" rx="6" fill="#e6d9bd"/></g><rect x="${x - 76}" y="222" width="152" height="246" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="385" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="100" fill="#c9b892">?</text>
          <text x="${x}" y="532" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
