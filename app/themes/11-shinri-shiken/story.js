// 〈심리시험〉 시작 그림책 — 다이쇼 13년 11월, 도쿄 야마노테 저택가의 노파 집. 인물·관계·그날 오후·붙잡힌 하숙생·남은 흔적·주운 지갑·판사의 시험·질문·서생, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기·결말은 그리지 않는다(누가 소리 없이 드나들었는지, 돈이 어떻게 나뉘었는지, 병풍이 언제 들어왔는지는 보여 주지 않는다).
G.registerStory('11-shinri-shiken', (K) => {
  const { INK, PAPER, GOLD, RED, rnd, page, person, HEAD } = K;
  const LIGHT = '#e9dfc8';
  const TAT = '#c2ae78', HERI = '#2b2722', SAND = '#b9a17a', CED = '#9a7650', CEDD = '#7a5a3c', CEDL = '#c8a77c', FUS = '#e4d9bf', SHO = '#eee8d8', LAQ = '#1f1a17';
  const GLD = '#b8974a', GLDD = '#8a6e36', PINE = '#3c5638', PINED = '#2b3f2b', TRUNK = '#5a4634', POTW = '#e8e4d8', POTB = '#2f4a78', OIL = '#b98f4b';
  const CON = '#8f8b83', COND = '#6f6b63', HEDGE = '#2f4a33', SAZ = '#d77a8a', EARTH = '#a08a66', PLAS = '#e3dccb', WAIN = '#6a4a30', ROOF = '#4a4e57', SIDING = '#5b4937';
  let seq = 0; const uid = (p) => `sb-ss-${p}${++seq}`;
  const n1 = (v) => Math.round(v * 10) / 10;

  // ───────── 글자 ─────────
  const pen = (x, y, t, size = 36, color = INK, rot = 0) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${color}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${t}</text>`;
  const bat = (x, y, t, size = 30, color = INK, weight = 700, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Gowun Batang" font-weight="${weight}" font-size="${size}" fill="${color}">${t}</text>`;
  const vgrad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const note = (x, y, s, c = INK) => `<g transform="translate(${x} ${y}) rotate(-12) scale(${s})" fill="${c}"><ellipse rx="10" ry="7" transform="rotate(-20)"/><rect x="6" y="-40" width="3.5" height="40"/><path d="M9.5 -40C20 -33 24 -24 17 -13C19 -24 15 -29 9.5 -31Z"/></g>`;

  // ───────── 사람: 발끝 0, 키 1 좌표로 그린다 ─────────
  const wear = (o, inner) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none" filter="url(#sb-cut)">${inner}</g>`;
  const limb = (d, w = 0.05, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 둥근 학생모(흰 줄), 사각모
  const CAP_R = `<path d="M-.068 -.95L-.073 -1.0Q0 -1.03.075 -1.0L.07 -.95Z"/><path d="M.03 -.958Q.1 -.962.135 -.94L.05 -.935Z"/><path d="M-.07 -.968H.072" stroke="${LIGHT}" stroke-width=".009"/><circle cx=".015" cy="-.99" r=".009" fill="${GOLD}"/>`;
  const CAP_S = `<path d="M-.066 -.95L-.068 -.992H.068L.066 -.95Z"/><path d="M-.125 -.994L0 -1.03L.125 -.994L0 -.962Z"/><path d="M.03 -.958Q.1 -.962.135 -.94L.05 -.935Z"/>`;
  // 기모노 소매(늘어진 소맷자락)와 팔
  const SLV = {
    stand: [['M.11 -.78L.135 -.6L.13 -.47', 'M.1 -.79L.2 -.75L.215 -.56L.13 -.55Z'], ['M-.11 -.78L-.135 -.6L-.13 -.47', 'M-.1 -.79L-.2 -.75L-.215 -.56L-.13 -.55Z']],
    shock: [['M.11 -.78L.21 -.88L.2 -1.02', 'M.1 -.8L.21 -.9L.27 -.79L.19 -.7Z'], ['M-.11 -.78L-.21 -.88L-.2 -1.02', 'M-.1 -.8L-.21 -.9L-.27 -.79L-.19 -.7Z']],
    hold: [['M.11 -.78L.17 -.63L.07 -.58', 'M.1 -.79L.19 -.75L.2 -.56L.12 -.57Z'], ['M-.11 -.78L-.17 -.63L-.07 -.58', 'M-.1 -.79L-.19 -.75L-.2 -.56L-.12 -.57Z']],
    point: [['M.11 -.78L.24 -.71L.36 -.68', 'M.12 -.79L.3 -.72L.29 -.61L.18 -.63Z'], ['M-.11 -.78L-.135 -.6L-.13 -.47', 'M-.1 -.79L-.2 -.75L-.215 -.56L-.13 -.55Z']],
  };
  // 기모노 + 하카마(학생·서생). cap: 'r' 둥근 학생모 / 's' 사각모, bow: 고개 숙임
  function hakama(o) {
    const [a, b] = SLV[o.pose || 'stand'], hy = o.bow ? -0.9 : -0.915, hx = o.bow ? 0.03 : 0;
    const cap = o.cap === 'r' ? CAP_R : o.cap === 's' ? CAP_S : '<path d="M-.064 -.935Q0 -.995.066 -.935L.06 -.955Q0 -.985-.06 -.955Z"/>';
    return wear(o, `<path d="M-.12 -.53L-.2 -.012L-.025 -.012L0 -.15L.025 -.012L.2 -.012L.12 -.53Z"/>
      <path d="M-.06 -.5L-.11 -.03M.06 -.5L.11 -.03" stroke="#4a403a" stroke-width=".009" fill="none"/>
      <rect x="-.14" y="-.016" width=".11" height=".02" rx=".006"/><rect x=".03" y="-.016" width=".11" height=".02" rx=".006"/>
      <path d="${a[1]}"/><path d="${b[1]}"/>
      <path d="M-.035 -.845C-.085 -.835-.125 -.82-.13 -.77L-.12 -.51L.12 -.51L.13 -.77C.125 -.82.085 -.835.035 -.845Z"/>
      <path d="M-.05 -.838L.035 -.7M.05 -.838L.014 -.77" stroke="${LIGHT}" stroke-width=".011" fill="none"/>
      <circle cx="${hx}" cy="${hy}" r=".066"/>${limb(a[0])}${limb(b[0])}
      <g transform="translate(${hx} ${hy + 0.915})">${cap}</g>
      ${o.pose === 'hold' ? `<rect x="-.075" y="-.64" width=".15" height=".1" fill="${LIGHT}" transform="rotate(-8 0 -.59)"/>` : ''}${o.extra || ''}`);
  }
  // 아무개 학생: 깃 세운 제복(망토 없음), 둥근 학생모, 조금 다부진 몸. 지갑을 내민다 — 누구인지 가리키지 않는다
  const uniform = (o) => wear(o, `<path d="M-.075 -.32L-.07 0L-.018 0L0 -.22L.018 0L.07 0L.075 -.32Z"/><ellipse cx="-.045" cy="0" rx=".05" ry=".018"/><ellipse cx=".045" cy="0" rx=".05" ry=".018"/>
      <path d="M-.04 -.85C-.1 -.84-.145 -.82-.15 -.76L-.14 -.42L-.15 -.3L.15 -.3L.14 -.42L.15 -.76C.145 -.82.1 -.84.04 -.85Z"/>
      <path d="M-.04 -.852H.04" stroke="${LIGHT}" stroke-width=".01"/>${[-0.76, -0.66, -0.56, -0.46].map((y) => `<circle cx=".0" cy="${y}" r=".011" fill="${GOLD}"/>`).join('')}
      <circle cy="-.915" r=".07"/>${CAP_R}${limb('M-.13 -.78L-.16 -.6L-.15 -.45', 0.055)}
      <path d="M.1 -.82L-.15 -.47" stroke="#8a6a48" stroke-width=".018"/><rect x="-.22" y="-.5" width=".13" height=".11" rx=".015" fill="#7a5a3c"/><path d="M-.22 -.47H-.09" stroke="#5a4330" stroke-width=".008"/>
      ${limb('M.13 -.78L.24 -.68L.33 -.665', 0.055)}<g transform="rotate(-6 .36 -.67)"><rect x=".3" y="-.708" width=".14" height=".08" rx=".016" fill="#6b4026"/><path d="M.3 -.668H.44" stroke="#4a2a18" stroke-width=".007"/><circle cx=".425" cy="-.668" r=".011" fill="${GOLD}"/></g>`);
  // 순사: 둥근 모자, 허리의 칼
  const police = (o) => person({ ...o, kind: 'man', acc: 'cap' }) + wear(o, `<path d="M-.12 -.44L-.168 -.06" stroke="#b9b8b0" stroke-width=".018"/><rect x="-.152" y="-.462" width=".05" height=".022" fill="#b9b8b0"/><path d="M-.12 -.44H.12" stroke="#3b3638" stroke-width=".022"/>${[-0.72, -0.64, -0.56].map((y) => `<circle cy="${y}" r=".009" fill="${GOLD}"/>`).join('')}`);
  // 의자에 앉은 옆모습(오른쪽을 본다)
  const seated = (o) => wear(o, `<path d="M-.17 -.66L-.14 -.66L-.14 0L-.17 0Z" fill="#3b2a1c"/><path d="M-.17 -.27H.13V-.24H-.17Z" fill="#3b2a1c"/><path d="M.1 -.24H.13V0H.1Z" fill="#3b2a1c"/>
      <path d="M-.09 -.645L.05 -.645Q.1 -.63.1 -.57L.1 -.3L-.11 -.27L-.12 -.57Q-.12 -.635-.09 -.645Z"/>
      <path d="M-.11 -.335L.21 -.335L.22 -.255L-.11 -.255Z"/><path d="M.15 -.28L.22 -.28L.21 -.02L.15 -.02Z"/><path d="M.13 -.03H.27L.27 0H.13Z"/>
      <circle cx=".01" cy="-.715" r=".066"/>${o.inner || ''}${limb(o.arm || 'M0 -.6L.07 -.43L.25 -.42')}`);
  // 쓰러진 노파(기모노, 쪽 찐 머리) — 얼굴도 상처도 그리지 않는다
  const lying = (x, y, h) => `<g transform="translate(${x} ${y}) scale(${h})" filter="url(#sb-cut)" fill="${INK}">
      <path d="M-.44 0C-.46 -.07-.41 -.12-.3 -.125L.2 -.13C.3 -.13.37 -.1.37 -.05L.37 0Z"/><path d="M-.12 -.125L-.06 -.01M-.02 -.13L.04 -.01" stroke="#3a302b" stroke-width=".02"/>
      <circle cx="-.5" cy="-.07" r=".058"/><circle cx="-.56" cy="-.11" r=".034"/><path d="M.37 -.05L.44 -.02L.37 0Z"/></g>`;
  // 툇마루에 무릎 꿇고 거문고를 타는 옆집 딸(오른쪽을 본다)과 거문고
  const kotoGirl = (x, y, h) => `<g transform="translate(${x} ${y}) scale(${h})" filter="url(#sb-cut)" fill="${INK}">
      <path d="M.06 -.1C.4 -.13.8 -.13 1.1 -.1L1.1 -.02C.8 -.04.4 -.04.06 -.02Z" fill="#6b4a2e"/><path d="M.08 -.105C.4 -.135.8 -.135 1.09 -.105" stroke="${LIGHT}" stroke-width=".005" fill="none"/>${[0.32, 0.43, 0.53, 0.62, 0.7, 0.78, 0.86, 0.94].map((u, i) => `<path d="M${u} -.122l.016 ${-0.04 - (i % 3) * 0.01}l.016 ${0.04 + (i % 3) * 0.01}Z" fill="${LIGHT}"/>`).join('')}
      <path d="M-.16 0C-.2 -.03-.19 -.1-.13 -.13L-.1 -.15L-.1 -.44C-.1 -.53-.06 -.58 0 -.59C.06 -.58.08 -.53.08 -.46L.08 -.2C.14 -.17.18 -.1.17 0Z"/>
      <path d="M-.1 -.38H.08V-.3H-.1Z" fill="#7a3a3a"/><path d="M-.1 -.36L-.2 -.33L-.19 -.43L-.1 -.42Z" fill="#7a3a3a"/>
      <path d="M.02 -.54L.13 -.42L.11 -.3L.02 -.37Z"/>${limb('M.03 -.52L.15 -.36L.3 -.15', 0.04)}
      <circle cx=".03" cy="-.66" r=".06"/><ellipse cx="-.01" cy="-.73" rx=".055" ry=".035"/><circle cx="-.04" cy="-.65" r=".036"/></g>`;

  // ───────── 소품 ─────────
  // 세토 청화 큰 화분과 소나무(바닥 가운데가 0)
  const potPine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)">
      <path d="M0 -100C-10 -140-52 -160-42 -202C-34 -232 8 -238 18 -266" stroke="${TRUNK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-30 -170L40 -168M-36 -214L-80 -226M10 -248L64 -246" stroke="${TRUNK}" stroke-width="8" stroke-linecap="round"/>
      ${[[-70, -222, 52, 20], [40, -166, 56, 20], [70, -244, 54, 20], [10, -282, 48, 18], [-34, -176, 34, 14]].map(([a, b, rx, ry]) => `<ellipse cx="${a}" cy="${b + 6}" rx="${rx}" ry="${ry}" fill="${PINED}"/><ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${ry}" fill="${PINE}"/>`).join('')}
      <rect x="-104" y="-106" width="208" height="14" rx="5" fill="${POTW}"/><path d="M-96 -94L96 -94L86 -10Q80 0 70 0L-70 0Q-80 0-86 -10Z" fill="${POTW}"/>
      <path d="M-94 -80H94M-88 -26H88" stroke="${POTB}" stroke-width="7"/><path d="M-62 -54Q-46 -40-30 -54T2 -54T34 -54T66 -54" stroke="${POTB}" stroke-width="5" fill="none"/></g>`;
  // 두 폭 금병풍(여섯 가인). (x, y) 왼쪽 아래, 폭 w, 높이 h
  const poet = (x, y, s, k, robe) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-40 0C-44 -30-30 -52-10 -58L12 -58C30 -52 44 -30 40 0Z" fill="${robe}"/><path d="M-8 -58L12 -58L4 -36Z" fill="${LIGHT}" opacity=".7"/>
      ${k === 'f' ? `<path d="M-6 -78C-16 -56-20 -26-26 -2L-12 -2C-10 -30-6 -56 2 -80Z" fill="${INK}"/>` : ''}<circle cx="2" cy="-70" r="11" fill="#efe3c8"/>
      ${k === 'm' ? `<path d="M-6 -78L-4 -104L10 -100L11 -78Z" fill="${INK}"/>` : k === 'f' ? `<path d="M-9 -74Q2 -88 14 -74L12 -82Q2 -90-10 -80Z" fill="${INK}"/>` : `<path d="M-9 -76Q2 -84 13 -76" stroke="#efe3c8" stroke-width="2" fill="none"/>`}
      <rect x="22" y="-104" width="16" height="34" fill="#efe9da" opacity=".8"/></g>`;
  function byobu(x, y, w, h) {
    const hw = w / 2, panel = (inner) => `<rect width="${hw}" height="${h}" fill="${GLD}"/>${Array.from({ length: Math.floor(h / 48) }, (_, i) => `<path d="M0 ${i * 48}H${hw}" stroke="${GLDD}" stroke-width="1.5" opacity=".6"/>`).join('')}${Array.from({ length: Math.floor(hw / 48) }, (_, i) => `<path d="M${i * 48} 0V${h}" stroke="${GLDD}" stroke-width="1.5" opacity=".6"/>`).join('')}
        <path d="M0 ${h * 0.55}C${hw * 0.3} ${h * 0.5} ${hw * 0.6} ${h * 0.62} ${hw} ${h * 0.56}V${h * 0.66}C${hw * 0.6} ${h * 0.72} ${hw * 0.3} ${h * 0.6} 0 ${h * 0.66}Z" fill="#d8c27a" opacity=".5"/>${inner}<rect width="${hw}" height="${h}" fill="none" stroke="${LAQ}" stroke-width="9"/>`;
    const sc = h / 330;
    return `<g filter="url(#sb-cut)"><g transform="translate(${x} ${y - h})">${panel(poet(hw * 0.32, h * 0.36, sc, 'm', '#8e2f25') + poet(hw * 0.7, h * 0.62, sc, 'p', '#3c5638') + poet(hw * 0.34, h * 0.93, sc, 'f', '#a2473a'))}</g>
      <g transform="matrix(.84 .05 0 1 ${x + hw} ${y - h})">${panel(poet(hw * 0.36, h * 0.38, sc, 'm', '#e8e0cc') + poet(hw * 0.68, h * 0.66, sc, 'm', '#2f4a78') + poet(hw * 0.32, h * 0.94, sc, 'm', '#5a3a6a'))}<rect width="${hw}" height="${h}" fill="#000" opacity=".22"/></g></g>`;
  }
  // 거리의 생울타리 한 줄(정면), 애기동백 꽃
  function hedgeFront(x0, x1, top, bottom, seed) {
    const r = rnd(seed); let d = `M${x0} ${bottom}L${x0} ${top + 20}`;
    for (let x = x0; x < x1; x += 46) d += `Q${x + 23} ${top - 18 + r() * 14} ${Math.min(x + 46, x1)} ${top + r() * 12}`;
    d += `L${x1} ${bottom}Z`;
    let s = `<g filter="url(#sb-cut)"><path d="${d}" fill="${HEDGE}"/></g>`;
    for (let i = 0; i < (x1 - x0) / 9; i++) s += `<ellipse cx="${n1(x0 + r() * (x1 - x0))}" cy="${n1(top + 18 + r() * (bottom - top - 26))}" rx="${n1(9 + r() * 8)}" ry="${n1(5 + r() * 4)}" fill="${r() > 0.5 ? '#3d5c40' : '#253b29'}"/>`;
    for (let i = 0; i < (x1 - x0) / 22; i++) s += `<circle cx="${n1(x0 + r() * (x1 - x0))}" cy="${n1(top + 12 + r() * (bottom - top - 40))}" r="${n1(4 + r() * 3)}" fill="${SAZ}"/>`;
    return s;
  }
  // 노파 집 앞모습(격자문 가운데가 cx). 오른쪽 끝은 화면 밖까지 잇는다
  function oldFront(cx, gy) {
    const L0 = cx - 360, d = cx - 110;
    let s = `<g filter="url(#sb-cut)"><path d="M${L0 - 40} ${gy - 425}L${L0 + 170} ${gy - 590}H1700V${gy - 425}Z" fill="${ROOF}"/>`;
    for (let x = L0 - 14; x < 1700; x += 26) s += `<path d="M${x} ${gy - 425}V${n1(x < L0 + 170 ? gy - 425 - (x - L0 + 40) * (165 / 210) : gy - 590)}" stroke="#3a3d45" stroke-width="3"/>`;
    s += `<rect x="${L0 + 160}" y="${gy - 604}" width="1600" height="18" fill="#2f323a"/><path d="M${L0 + 150} ${gy - 612}q14 -26 34 -8v22h-34Z" fill="#2f323a"/>
      <rect x="${L0 - 44}" y="${gy - 430}" width="1800" height="14" fill="#2f323a"/></g>
      <rect x="${L0}" y="${gy - 416}" width="1800" height="416" fill="${SIDING}"/>${Array.from({ length: 18 }, (_, i) => `<path d="M${L0} ${gy - 400 + i * 22}H1700" stroke="#3f3226" stroke-width="2"/>`).join('')}
      ${[L0, d - 26, d + 236, cx + 420].map((x) => `<rect x="${x}" y="${gy - 416}" width="22" height="416" fill="#3f3226"/>`).join('')}`;
    // 격자문(미닫이 두 짝), 위 교창, 차양
    s += `<rect x="${d - 6}" y="${gy - 300}" width="232" height="300" fill="#3a2a1c"/><rect x="${d}" y="${gy - 296}" width="220" height="56" fill="#cfc6ae"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${d + 8 + i * 20}" y="${gy - 296}" width="4" height="56" fill="#6b4f34"/>`).join('')}
      ${[0, 110].map((o) => `<rect x="${d + o}" y="${gy - 236}" width="110" height="236" fill="#8a6a48"/><rect x="${d + o + 8}" y="${gy - 228}" width="94" height="160" fill="#ddd8c8"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${d + o + 12 + i * 10}" y="${gy - 228}" width="3" height="160" fill="#6b4f34"/>`).join('')}<rect x="${d + o + 8}" y="${gy - 62}" width="94" height="54" fill="#6b4f34"/>`).join('')}
      <g filter="url(#sb-cut)"><path d="M${d - 40} ${gy - 300}H${d + 260}L${d + 284} ${gy - 274}H${d - 64}Z" fill="${ROOF}"/></g>
      <rect x="${cx + 190}" y="${gy - 330}" width="170" height="150" fill="${SHO}"/>${[1, 2, 3, 4, 5, 6].map((k) => `<rect x="${cx + 190 + k * 24}" y="${gy - 330}" width="5" height="150" fill="#5a4330"/>`).join('')}<rect x="${cx + 184}" y="${gy - 336}" width="182" height="10" fill="#3f3226"/><rect x="${cx + 184}" y="${gy - 182}" width="182" height="10" fill="#3f3226"/>`;
    return s;
  }

  // ───────── 카메오(옆얼굴, 200×240 상자, 오른쪽을 본다) ─────────
  const KIMONO = `<path d="M96 184C112 200 130 220 144 240" stroke="${LIGHT}" stroke-width="5" fill="none"/>`;
  const P = {
    noba: `<path d="${HEAD}"/><path d="M62 132C48 70 84 30 124 32C150 34 166 52 166 74C142 64 112 68 96 86C86 98 80 114 80 132Z"/><ellipse cx="68" cy="74" rx="27" ry="23"/><path d="M48 70Q68 56 90 68" stroke="#8d8578" stroke-width="4" fill="none"/><path d="M92 52C112 42 138 44 156 58M86 72C100 62 120 60 138 64" stroke="#8d8578" stroke-width="3" fill="none"/>${KIMONO}`,
    otake: `<path d="${HEAD}"/><path d="M64 130C50 72 84 32 124 34C150 36 166 54 166 74C142 64 112 68 96 86C86 98 80 114 80 130Z"/><ellipse cx="92" cy="32" rx="34" ry="20"/><path d="M60 92C44 104 46 128 62 136C66 120 72 108 78 100Z"/><path d="M68 26Q92 12 118 24" stroke="${LIGHT}" stroke-width="3.5" fill="none"/>${KIMONO}<path d="M66 240C80 222 96 212 112 208" stroke="${RED}" stroke-width="8" fill="none"/>`,
    saito: `<path d="${HEAD}"/><path d="M66 118C60 72 86 44 120 42C146 42 160 54 164 70C142 64 112 66 94 78C82 88 76 102 78 120Z"/><path d="M70 74L72 32Q116 18 162 32L162 72Z"/><path d="M150 62Q180 64 198 76L150 80Z"/><rect x="72" y="50" width="90" height="8" fill="${LIGHT}"/><circle cx="138" cy="38" r="7" fill="${GOLD}"/>${KIMONO}`,
    fukiya: `<path d="${HEAD}"/><path d="M66 118C60 72 86 44 120 42C146 42 160 54 164 70C142 64 112 66 94 78C82 88 76 102 78 120Z"/><path d="M72 74L74 42L160 42L160 72Z"/><path d="M42 40L114 18L190 36L120 58Z"/><path d="M150 62Q180 64 198 76L150 80Z"/><path d="M86 190Q118 182 150 192" stroke="${LIGHT}" stroke-width="4" fill="none"/><circle cx="160" cy="222" r="6" fill="${GOLD}"/><path d="M56 240C66 218 80 206 98 200" stroke="#3b3638" stroke-width="5" fill="none"/>`,
    kasa: `<path d="${HEAD}"/><path d="M66 116C58 70 86 40 122 38C148 38 162 52 165 70C146 58 118 58 98 68L94 60C86 70 80 86 78 116Z"/><path d="M74 98C70 86 72 76 78 70" stroke="#8d8578" stroke-width="4" fill="none"/><path d="M156 128C166 132 178 134 184 131C180 139 168 141 156 136Z"/><circle cx="150" cy="99" r="11" fill="none" stroke="${LIGHT}" stroke-width="3"/><path d="M139 99L102 101" stroke="${LIGHT}" stroke-width="2.5"/><path d="M128 184L158 192L144 208Z" fill="${LIGHT}"/><path d="M146 202L156 202L160 240L146 240Z" fill="#4a3a30"/>`,
    akechi: `<path d="${HEAD}"/><path d="M58 132C40 116 42 92 54 80C44 62 56 40 76 36C80 18 104 10 120 20C134 8 160 14 166 32C180 38 184 56 172 66C176 76 170 84 162 80C146 70 118 70 100 86C88 98 82 116 84 136Z"/><path d="M60 50C50 36 54 24 64 20M160 22C172 10 186 14 188 26M44 96C34 92 30 82 34 74" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>${KIMONO}`,
    me: `<path d="${HEAD}"/><path d="M68 112C62 74 86 46 118 44C144 44 158 56 162 70C142 66 116 68 98 78C86 86 78 98 80 114Z"/><path d="M84 58L96 52M102 50L114 47M120 46L132 46" stroke="#4a403a" stroke-width="2.5"/>${KIMONO}<path d="M60 240C74 226 92 218 110 216" stroke="#4a403a" stroke-width="5" fill="none"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = uid('c'), nw = Math.max(170, name.length * 30 + 52);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LIGHT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - nw / 2}" y="${cy + ry + 24}" width="${nw}" height="48" rx="4" fill="${INK}"/>${bat(cx, cy + ry + 58, name, 28, PAPER)}
      ${line.split('|').map((l, i) => bat(cx, cy + ry + 104 + i * 32, l, 24, INK, 400)).join('')}</g>`;
  }
  const tie = (x1, y1, x2, y2, label, dashed) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, w = Math.max(92, label.length * 26 + 40);
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${dashed ? RED : INK}" stroke-width="4"${dashed ? ' stroke-dasharray="14 12"' : ''}/>
      <rect x="${mx - w / 2}" y="${my - 24}" width="${w}" height="46" rx="23" fill="${dashed ? RED : INK}"/>${bat(mx, my + 8, label, 24, PAPER)}`;
  };
  const qmark = (x, y, text, size = 38) => `<circle cx="${x}" cy="${y}" r="33" fill="${RED}"/>${bat(x, y + 14, '?', 40, PAPER)}${pen(x, y + 80, text, size, RED)}`;
  const dash = (d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;
  const sheet = (inner) => `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/><rect x="56" y="64" width="1488" height="772" fill="none" stroke="#b79c5e" stroke-width="2"/>${inner}`;
  const stopwatch = (x, y, r) => `<g filter="url(#sb-cut)"><rect x="${x - r * 0.14}" y="${y - r * 1.32}" width="${r * 0.28}" height="${r * 0.3}" rx="3" fill="#8f8e86"/><circle cx="${x}" cy="${y - r * 1.36}" r="${r * 0.12}" fill="none" stroke="#8f8e86" stroke-width="${r * 0.06}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#b9b8b0"/><circle cx="${x}" cy="${y}" r="${r * 0.84}" fill="#f3eee2"/></g>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${n1(x + Math.sin(a) * r * 0.7)} ${n1(y - Math.cos(a) * r * 0.7)}L${n1(x + Math.sin(a) * r * 0.8)} ${n1(y - Math.cos(a) * r * 0.8)}" stroke="${INK}" stroke-width="${r * 0.04}"/>`; }).join('')}
      <path d="M${x} ${y}L${n1(x + r * 0.5)} ${n1(y - r * 0.45)}" stroke="${RED}" stroke-width="${r * 0.05}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r * 0.07}" fill="${INK}"/>`;

  // ───────── 1. 야마노테 저택가(한 점 투시: 왼쪽 콘크리트 담, 오른쪽 생울타리와 노파의 집) ─────────
  function street() {
    const VX = 700, VY = 468, F = 880, EYE = 1.6;
    const pp = (X, Y, Z) => [n1(VX + F * X / Z), n1(VY + F * (EYE - Y) / Z)];
    const pt = (X, Y, Z) => pp(X, Y, Z).join(' ');
    const P3 = (...pts) => 'M' + pts.map((p) => pt(...p)).join('L') + 'Z';
    const L3 = (...pts) => 'M' + pts.map((p) => pt(...p)).join('L');
    const r = rnd(11), sky = uid('sky'), sun = uid('sun');
    let s = `${vgrad(sky, [[0, '#7d97b4'], [0.55, '#c3c2b4'], [1, '#ead3a4']])}<radialGradient id="${sun}"><stop offset="0" stop-color="#fff1cc" stop-opacity=".9"/><stop offset="1" stop-color="#fff1cc" stop-opacity="0"/></radialGradient>
      <rect width="1600" height="900" fill="url(#${sky})"/><circle cx="1050" cy="300" r="360" fill="url(#${sun})" opacity=".55"/>
      ${[[330, 200, 170], [1240, 150, 200], [900, 250, 110]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.11}" fill="#f3e9d2" opacity=".55"/><ellipse cx="${x + w * 0.3}" cy="${y - w * 0.07}" rx="${w * 0.5}" ry="${w * 0.1}" fill="#f3e9d2" opacity=".5"/>`).join('')}
      <path d="M560 474C570 430 600 418 625 430C640 404 680 404 695 420C715 398 760 402 770 424C790 412 830 416 842 440C860 434 880 444 886 474Z" fill="#62705f" opacity=".8"/>`;
    // 부호 저택(담 너머 양관과 큰 나무)
    const mX = -12;
    s += `<g filter="url(#sb-cut)"><path d="${P3([mX, 7, 26], [mX, 10.6, 34], [-24, 10.6, 34], [-24, 7, 26])}" fill="#4b5263"/>
      <path d="${P3([mX, 0, 24], [mX, 7, 24], [mX, 7, 44], [mX, 0, 44])}" fill="#b5a68c"/><path d="${P3([mX, 7, 25], [mX, 10.4, 34], [mX, 7, 43])}" fill="#c4b69c"/>
      <path d="${L3([mX, 7, 24.6], [mX, 10.6, 34], [mX, 7, 43.4])}" stroke="#3b4152" stroke-width="5" fill="none"/>
      ${[26, 29.5, 33, 36.5, 40].map((z) => `<path d="${P3([mX, 4.2, z], [mX, 6.2, z], [mX, 6.2, z + 1.1], [mX, 4.2, z + 1.1])}" fill="#2c3140"/>`).join('')}
      <path d="${P3([-16, 9.5, 28], [-16, 12.4, 28], [-16, 12.4, 29.4], [-16, 9.5, 29.4])}" fill="#3b4152"/></g>`;
    for (const [X, Z, H, R, c] of [[-8, 40, 7, 2.6, '#3d5040'], [-6, 27, 6.5, 2.4, '#33463a'], [-7.5, 18, 7.4, 2.8, '#3d5040'], [-6.5, 12, 6.2, 2.3, '#2f4433']]) {
      const [tx, ty] = pp(X, H * 0.5, Z), rr = R * F / Z; let g = `<rect x="${n1(tx - rr * 0.08)}" y="${ty}" width="${n1(rr * 0.16)}" height="${n1(rr * 2)}" fill="#2a2a22"/>`;
      for (let k = 0; k < 7; k++) { const [bx, by] = pp(X + (r() - 0.5) * R * 1.4, H - r() * R, Z); g += `<circle cx="${bx}" cy="${by}" r="${n1(rr * (0.45 + r() * 0.3))}" fill="${c}"/>`; }
      s += `<g filter="url(#sb-cut)">${g}</g>`;
    }
    // 콘크리트 담: 이음매, 빗물 얼룩, 갓돌
    const WX = -3.2, WH = 2.8;
    s += `<g filter="url(#sb-cut)"><path d="${P3([WX, 0, 1.6], [WX, WH, 1.6], [WX, WH, 160], [WX, 0, 160])}" fill="${CON}"/></g>`;
    for (let i = 0; i < 18; i++) { const z = 3.4 + r() * 36, w = 0.3 + r() * 0.6, len = 0.6 + r() * 1.5; s += `<path d="${P3([WX, WH, z], [WX, WH - len, z + w * 0.3], [WX, WH - len * 0.6, z + w], [WX, WH, z + w])}" fill="${COND}" opacity=".45"/>`; }
    for (let z = 4; z < 80; z += 2.6) s += `<path d="${L3([WX, 0, z], [WX, WH, z])}" stroke="#7a766e" stroke-width="${n1(Math.max(1, 70 / z))}"/>`;
    s += `<path d="${P3([WX + 0.06, WH, 1.6], [WX + 0.06, WH + 0.16, 1.6], [WX + 0.06, WH + 0.16, 160], [WX + 0.06, WH, 160])}" fill="#77736b"/>`;
    // 길: 마른 흙, 바퀴 자국, 오른쪽 도랑
    s += `<path d="${P3([WX, 0, 1.2], [WX, 0, 200], [3.3, 0, 200], [3.3, 0, 1.2])}" fill="${EARTH}"/>
      <path d="${P3([WX, 0, 1.6], [WX + 0.9, 0, 1.6], [WX + 0.3, 0, 160], [WX, 0, 160])}" fill="#000" opacity=".12"/>
      ${[[-1.2, -0.75], [0.75, 1.2]].map(([a, b]) => `<path d="${P3([a, 0, 1.4], [b, 0, 1.4], [b, 0, 140], [a, 0, 140])}" fill="#b9a47f" opacity=".5"/>`).join('')}
      <path d="${P3([2.7, 0, 1.2], [3.3, 0, 1.2], [3.3, 0, 200], [2.7, 0, 200])}" fill="#6e5f4c"/><path d="${L3([2.7, 0, 1.3], [2.7, 0, 200])}" stroke="#cbbd9e" stroke-width="3" fill="none"/>`;
    // 오른쪽 집들(먼 데서 가까운 데로)
    function house(xf, z0, z1, o = {}) {
      const ex = xf - 0.8, ey = 2.95, ez0 = z0 - 0.7, ez1 = z1 + 0.7, run = 3.6, rx = ex + run, ry = ey + run * 0.55;
      const rz0 = Math.min(ez0 + run, (ez0 + ez1) / 2), rz1 = Math.max(ez1 - run, (ez0 + ez1) / 2);
      let h = `<g filter="url(#sb-cut)"><path d="${P3([xf, 0, z0], [xf, 2.9, z0], [xf + 7, 2.9, z0], [xf + 7, 0, z0])}" fill="#463628"/>
        <path d="${P3([xf, 0, z0], [xf, 2.9, z0], [xf, 2.9, z1], [xf, 0, z1])}" fill="${o.wall || SIDING}"/>`;
      for (let y = 0.3; y < 2.9; y += 0.24) h += `<path d="${L3([xf, y, z0], [xf, y, z1])}" stroke="#3f3226" stroke-width="${n1(Math.max(0.8, 14 / z0))}" fill="none"/>`;
      for (const [za, zb] of o.win || []) h += `<path d="${P3([xf, 1.5, za], [xf, 2.45, za], [xf, 2.45, zb], [xf, 1.5, zb])}" fill="#e4dcc6"/>${[0.25, 0.5, 0.75].map((t) => `<path d="${L3([xf, 1.5, za + (zb - za) * t], [xf, 2.45, za + (zb - za) * t])}" stroke="#5a4330" stroke-width="${n1(Math.max(1, 20 / za))}"/>`).join('')}`;
      if (o.door) h += `<path d="${P3([xf, 2.15, o.door[0] - 0.3], [xf - 0.65, 1.95, o.door[0] - 0.3], [xf - 0.65, 1.95, o.door[1] + 0.3], [xf, 2.15, o.door[1] + 0.3])}" fill="${ROOF}"/>`;
      h += `<path d="${P3([ex, ey, ez0], [rx, ry, rz0], [ex + 2 * run, ey, ez0])}" fill="#3a3d45"/><path d="${P3([ex, ey, ez0], [ex, ey, ez1], [rx, ry, rz1], [rx, ry, rz0])}" fill="${ROOF}"/>`;
      for (let z = ez0 + 0.3; z < ez1; z += 0.34) { const k = Math.min(1, (z - ez0) / run, (ez1 - z) / run); h += `<path d="${L3([ex, ey, z], [ex + run * k, ey + run * 0.55 * k, z])}" stroke="#33363e" stroke-width="${n1(Math.max(0.7, 22 / z))}" fill="none"/>`; }
      h += `<path d="${L3([ex, ey, ez0], [ex, ey, ez1])}" stroke="#2a2c33" stroke-width="${n1(Math.max(1.5, 60 / z0))}" fill="none"/><path d="${L3([rx, ry, rz0], [rx, ry, rz1])}" stroke="#2a2c33" stroke-width="${n1(Math.max(1.5, 60 / z0))}" fill="none"/></g>`;
      return h;
    }
    s += house(5.4, 44, 58, { win: [[48, 51]] }) + house(5.2, 30, 41, { win: [[34, 36]] }) + house(5.2, 15, 27, { win: [[20, 22.5]], door: [17, 18.4] });
    // 노파 집 뒤뜰의 소나무 끝
    { const [px, py] = pp(9, 6.2, 9.5), u = F / 9.5; s += `<g filter="url(#sb-cut)">${[[0, 0, 1.4, 0.45], [-0.9, -0.9, 1.1, 0.4], [0.8, -1.2, 1.0, 0.35]].map(([a, b, w, hh]) => `<ellipse cx="${n1(px + a * u)}" cy="${n1(py - b * u)}" rx="${n1(w * u)}" ry="${n1(hh * u)}" fill="${PINE}"/>`).join('')}</g>`; }
    s += house(5.2, 6.0, 12.5, { win: [[9.6, 11.4]], door: [7.0, 8.2] });
    // 생울타리(먼 데서 가까운 데로) — 노파 집 나무 쪽문 자리(Z 7.2~8.1)는 비운다
    function hedge(z0, z1, seed) {
      const rr = rnd(seed), top = [], n = Math.max(2, Math.ceil((z1 - z0) / 0.35));
      for (let i = 0; i <= n; i++) top.push([3.3, 1.72 + rr() * 0.13, z0 + (z1 - z0) * i / n]);
      let h = `<g filter="url(#sb-cut)"><path d="M${pt(3.3, 0, z0)}L${top.map((p) => pt(...p)).join('L')}L${pt(3.3, 0, z1)}Z" fill="${HEDGE}"/></g>`;
      for (let i = 0; i < (z1 - z0) * 9; i++) { const z = z0 + rr() * (z1 - z0), [x, y] = pp(3.3, 0.15 + rr() * 1.5, z); h += `<ellipse cx="${x}" cy="${y}" rx="${n1(0.13 * F / z)}" ry="${n1(0.07 * F / z)}" fill="${rr() > 0.5 ? '#3d5c40' : '#253b29'}"/>`; }
      for (let i = 0; i < (z1 - z0) * 5; i++) { const z = z0 + rr() * (z1 - z0), [x, y] = pp(3.3, 0.3 + rr() * 1.3, z); h += `<circle cx="${x}" cy="${y}" r="${n1(0.05 * F / z)}" fill="${SAZ}"/>`; }
      return h;
    }
    s += hedge(44, 120, 3) + hedge(14.2, 44, 5) + hedge(8.1, 14.2, 7);
    // 나무 쪽문(기둥, 갓 나무, 살문)
    s += `<g filter="url(#sb-cut)">${[7.2, 8.0].map((z) => `<path d="${P3([3.3, 0, z], [3.3, 2.05, z], [3.3, 2.05, z + 0.12], [3.3, 0, z + 0.12])}" fill="#4a3826"/>`).join('')}
      <path d="${P3([3.25, 2.02, 7.0], [3.25, 2.16, 7.0], [3.25, 2.16, 8.35], [3.25, 2.02, 8.35])}" fill="#3b2c1e"/>
      <path d="${P3([3.3, 0.08, 7.32], [3.3, 1.62, 7.32], [3.3, 1.62, 8.0], [3.3, 0.08, 8.0])}" fill="#8a6a48"/>
      ${[7.42, 7.54, 7.66, 7.78, 7.9].map((z) => `<path d="${L3([3.3, 0.1, z], [3.3, 1.6, z])}" stroke="#5a4330" stroke-width="4"/>`).join('')}
      <path d="${P3([3.3, 1.35, 7.21], [3.3, 1.62, 7.21], [3.3, 1.62, 7.31], [3.3, 1.35, 7.31])}" fill="#d8cdb0"/></g>`;
    s += hedge(1.5, 7.2, 9);
    // 전봇대와 전깃줄, 쇠갓 가로등, 까마귀
    const poles = [[-2.6, 5.5], [-2.6, 26], [-2.6, 52]];
    s += `<g filter="url(#sb-cut)" fill="#3a2e24">${poles.map(([X, Z]) => `<path d="${P3([X - 0.14, 0, Z], [X - 0.14, 9, Z], [X + 0.14, 9, Z], [X + 0.14, 0, Z])}"/><path d="${P3([X - 0.9, 8.2, Z], [X - 0.9, 8.35, Z], [X + 0.9, 8.35, Z], [X + 0.9, 8.2, Z])}"/>`).join('')}
      <path d="${L3([-2.5, 3.5, 5.5], [-1.9, 3.5, 5.5])}" stroke="#3a2e24" stroke-width="6" fill="none"/><path d="M${pt(-2.08, 3.42, 5.5)}L${pt(-1.72, 3.42, 5.5)}L${pt(-1.82, 3.56, 5.5)}L${pt(-1.98, 3.56, 5.5)}Z"/></g>`;
    for (const dx of [-0.7, 0, 0.7]) { const a = pp(-2.6 + dx, 8.3, 5.5), b = pp(-2.6 + dx, 8.3, 26), c = pp(-2.6 + dx, 8.3, 52); s += `<path d="M${a[0]} ${a[1]}Q${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2 + 40)} ${b[0]} ${b[1]}Q${n1((b[0] + c[0]) / 2)} ${n1((b[1] + c[1]) / 2 + 10)} ${c[0]} ${c[1]}" stroke="#2a2420" stroke-width="2" fill="none"/>`; }
    { const [cx0, cy0] = pp(-1.9, 8.3, 16); s += `<g transform="translate(${cx0} ${cy0 + 14}) scale(1.1)" fill="${INK}"><ellipse cx="0" cy="-8" rx="11" ry="7"/><circle cx="9" cy="-14" r="5"/><path d="M13 -14l7 2-7 2z"/><path d="M-10 -6l-12 6 4-8z"/><path d="M-1 -2V4M3 -2V4" stroke="${INK}" stroke-width="1.5"/></g>`; }
    // 낙엽, 떨어진 꽃잎
    for (let i = 0; i < 26; i++) { const x = n1(r() * 1600), y = n1(740 + r() * 160); s += `<ellipse cx="${x}" cy="${y}" rx="${n1(6 + r() * 6)}" ry="${n1(3 + r() * 2)}" fill="${['#c46a2b', '#d99a3a', '#8a5a2a', SAZ][i % 4]}" transform="rotate(${Math.round(r() * 180)} ${x} ${y})" opacity=".85"/>`; }
    // 노파의 집 표시
    s += `${pen(1150, 190, '노파의 집', 44, INK, -4)}<path d="M1170 205Q1200 230 1196 268" stroke="${INK}" stroke-width="4" fill="none"/><path d="M1184 258L1196 280L1208 258" stroke="${INK}" stroke-width="4" fill="none"/>`;
    return s;
  }

  // ───────── 4. 한낮: 옆집 툇마루의 거문고, 조용한 격자문 ─────────
  function noonKoto() {
    const sky = uid('noon'), r = rnd(21);
    let s = `${vgrad(sky, [[0, '#9db4c9'], [0.7, '#dcd6c2'], [1, '#eadcbc']])}<rect width="1600" height="900" fill="url(#${sky})"/>
      <circle cx="745" cy="250" r="220" fill="url(#sb-lamp)" opacity=".5"/><circle cx="745" cy="250" r="40" fill="#fff3d6"/>
      <rect y="760" width="1600" height="140" fill="#9c8a68"/>${Array.from({ length: 14 }, () => `<ellipse cx="${n1(r() * 1600)}" cy="${n1(780 + r() * 110)}" rx="${n1(30 + r() * 50)}" ry="${n1(6 + r() * 6)}" fill="#7d7a52" opacity=".45"/>`).join('')}`;
    // 옆집 툇마루와 처마
    s += `<g filter="url(#sb-cut)"><rect x="-20" y="262" width="660" height="330" fill="#3a2e24"/>
      ${[-10, 140, 290].map((x) => `<rect x="${x}" y="276" width="146" height="312" fill="${SHO}"/>${[1, 2, 3].map((k) => `<rect x="${x + k * 36.5}" y="276" width="4" height="312" fill="#8a6a48"/>`).join('')}${[1, 2, 3, 4, 5].map((k) => `<rect x="${x}" y="${276 + k * 52}" width="146" height="4" fill="#8a6a48"/>`).join('')}<rect x="${x}" y="276" width="146" height="312" fill="none" stroke="#6b4f34" stroke-width="6"/>`).join('')}
      <rect x="-20" y="584" width="680" height="20" fill="#a07a52"/><rect x="-20" y="604" width="680" height="12" fill="#6b4f34"/><rect x="-20" y="616" width="680" height="144" fill="#2a2119"/>
      ${[30, 330, 628].map((x) => `<rect x="${x - 11}" y="236" width="22" height="${x === 628 ? 524 : 352}" fill="${CED}"/>`).join('')}
      <path d="M-40 236L690 236L660 186L-40 186Z" fill="${ROOF}"/>${Array.from({ length: 28 }, (_, i) => `<path d="M${-30 + i * 26} 236L${-30 + i * 26 + 4} 188" stroke="#3a3d45" stroke-width="3"/>`).join('')}<rect x="-40" y="232" width="730" height="12" fill="#2f323a"/></g>
      <g filter="url(#sb-cut)"><ellipse cx="430" cy="770" rx="96" ry="20" fill="#8e8a82"/><rect x="398" y="752" width="26" height="9" rx="3" fill="#6b4f34"/><rect x="432" y="752" width="26" height="9" rx="3" fill="#6b4f34"/></g>`;
    s += kotoGirl(170, 588, 360);
    s += `${note(600, 470, 1.3)}${note(700, 410, 1.1)}${note(820, 380, 1.0)}${note(950, 390, 0.85)}${note(1060, 420, 0.7)}${pen(470, 455, '둥, 도로롱…', 40, INK, -6)}`;
    // 노파 집 앞모습(격자문 닫힘)
    s += oldFront(1190, 760);
    s += `<g filter="url(#sb-cut)"><ellipse cx="1190" cy="782" rx="130" ry="18" fill="#8e8a82"/><ellipse cx="1150" cy="840" rx="70" ry="14" fill="#8e8a82"/><ellipse cx="1230" cy="884" rx="74" ry="14" fill="#8e8a82"/></g>`;
    // 사이의 생울타리
    s += hedgeFront(620, 830, 430, 778, 31);
    // 고요한 문 — 말풍선은 비어 있다
    s += `<g filter="url(#sb-cut)"><path d="M1120 378a70 46 0 1 1 52 44l-14 30-4-30a70 46 0 0 1 -34 -44z" fill="${PAPER}" opacity=".92"/></g>${bat(1190, 392, '……', 40, INK)}`;
    return s;
  }

  // ───────── 5. 네 시, 안방(정면 단면) ─────────
  function zashiki() {
    let s = `<rect width="1600" height="900" fill="${SAND}"/><rect width="1600" height="150" fill="${CEDL}"/>${Array.from({ length: 21 }, (_, i) => `<rect x="${i * 80 - 2}" y="0" width="5" height="150" fill="${CED}"/>`).join('')}<rect y="140" width="1600" height="12" fill="${CEDD}"/>
      <rect y="210" width="1600" height="18" fill="${CED}"/><rect y="290" width="1600" height="12" fill="${CED}"/>`;
    // 다실 쪽 맹장지와 살 교창
    s += `<rect x="114" y="228" width="446" height="62" fill="#3b2a1c"/>${Array.from({ length: 55 }, (_, i) => `<rect x="${118 + i * 8}" y="232" width="3" height="54" fill="${CEDL}"/>`).join('')}
      ${[114, 337].map((x, i) => `<rect x="${x}" y="302" width="223" height="358" fill="${LAQ}"/><rect x="${x + 9}" y="311" width="205" height="340" fill="${FUS}"/>${[[60, 380], [150, 470], [90, 580]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="18" fill="none" stroke="#d6c9a8" stroke-width="4"/>`).join('')}<ellipse cx="${i ? x + 28 : x + 195}" cy="490" rx="7" ry="11" fill="${LAQ}"/>`).join('')}`;
    // 벽감과 족자, 벽감 옆 칸
    s += `<rect x="1074" y="228" width="276" height="432" fill="#a8916b"/><rect x="1074" y="228" width="276" height="24" fill="${CED}"/>
      <rect x="1170" y="262" width="96" height="290" fill="#6b5a3e"/><rect x="1180" y="286" width="76" height="236" fill="#ece4cf"/><path d="M1186 470L1206 420L1220 446L1236 400L1252 470" stroke="#6a625a" stroke-width="4" fill="none"/><circle cx="1238" cy="330" r="12" fill="#c9a24f" opacity=".6"/><rect x="1164" y="548" width="108" height="10" rx="5" fill="#3b2a1c"/>
      <rect x="1074" y="600" width="276" height="16" fill="${CEDL}"/><rect x="1074" y="616" width="276" height="44" fill="${LAQ}"/>
      <path d="M1350 152C1358 300 1346 480 1356 660H1378C1370 480 1382 300 1374 152Z" fill="${CEDD}"/>
      <rect x="1378" y="228" width="98" height="72" fill="${LAQ}"/><rect x="1384" y="234" width="42" height="60" fill="${FUS}"/><rect x="1430" y="234" width="40" height="60" fill="${FUS}"/>
      <rect x="1384" y="456" width="56" height="10" fill="${CEDD}"/><rect x="1420" y="490" width="56" height="10" fill="${CEDD}"/><rect x="1430" y="466" width="6" height="24" fill="${CEDD}"/>
      <rect x="1378" y="592" width="98" height="68" fill="${LAQ}"/><rect x="1384" y="598" width="86" height="56" fill="${FUS}"/>`;
    s += potPine(1218, 604, 0.78);
    // 기둥
    s += [100, 560, 1060, 1490].map((x) => `<rect x="${x - 14}" y="150" width="28" height="512" fill="${CED}"/>`).join('');
    // 다다미
    s += `<rect y="660" width="1600" height="240" fill="${TAT}"/><rect y="656" width="1600" height="10" fill="${CEDD}"/>
      <path d="M0 760H1600" stroke="${HERI}" stroke-width="9"/>${[260, 800, 1340].map((x) => `<path d="M${x} 662L${n1(800 + (x - 800) * 1.33)} 760" stroke="${HERI}" stroke-width="7"/>`).join('')}${[530, 1070].map((x) => `<path d="M${n1(800 + (x - 800) * 1.33)} 760L${n1(800 + (x - 800) * 1.8)} 900" stroke="${HERI}" stroke-width="10"/>`).join('')}
      ${Array.from({ length: 30 }, (_, i) => `<path d="M0 ${672 + i * 8}H1600" stroke="#ad9a66" stroke-width="1.5" opacity=".5"/>`).join('')}`;
    // 금병풍(다실 쪽 맹장지 곁에 세워 둔)
    s += byobu(572, 704, 330, 330);
    // 방석, 화로와 쇠주전자
    s += `<g filter="url(#sb-cut)"><path d="M1200 770L1320 756L1360 800L1236 816Z" fill="#3b4a6a"/><path d="M790 806L910 790L950 836L826 852Z" fill="#6a3a32"/>
      <path d="M1040 736h120v52a60 12 0 0 1 -120 0Z" fill="#d6c39c"/><ellipse cx="1100" cy="736" rx="60" ry="12" fill="#8a7a62"/><ellipse cx="1100" cy="734" rx="48" ry="8" fill="#4a4038"/>
      <path d="M1070 728C1070 694 1130 694 1130 728Z" fill="#34312d"/><path d="M1076 700Q1100 670 1124 700" stroke="#34312d" stroke-width="5" fill="none"/><path d="M1130 714l26 -12" stroke="#34312d" stroke-width="6"/></g>`;
    // 천장 전등(꺼짐)
    s += `<path d="M800 0V112" stroke="${INK}" stroke-width="3"/><path d="M770 132L830 132L816 110L784 110Z" fill="#efe7d6"/><ellipse cx="800" cy="138" rx="10" ry="12" fill="#d6d0c0"/>`;
    // 사람: 쓰러진 노파, 놀라 굳은 사이토
    s += lying(320, 728, 340);
    s += hakama({ x: 1000, y: 885, h: 410, pose: 'point', cap: 'r', flip: true });
    // 해 질 녘의 어둑함, 툇마루 쪽 장지문에서 드는 빛
    s += `<rect width="1600" height="900" fill="#0b0d16" opacity=".38"/><path d="M1600 180L1600 900L560 900Z" fill="#ffd9a0" opacity=".16"/><circle cx="740" cy="520" r="160" fill="url(#sb-lamp)" opacity=".25"/>`;
    return s;
  }

  // ───────── 6. 이튿날 아침 신문 ─────────
  function news() {
    const clip = uid('nw'), r = rnd(5);
    const lines = (x, y, w, n, gap = 26) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${n1(w * (i === n - 1 ? 0.55 : 0.88 + r() * 0.12))}" height="8" fill="#8d8472"/>`).join('');
    return `<rect width="1600" height="900" fill="#3a2a1e"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${40 + i * 78}Q800 ${20 + i * 78 + (i % 2 ? 30 : -20)} 1600 ${46 + i * 78}" stroke="#2c1f15" stroke-width="5" fill="none"/>`).join('')}
      <g transform="rotate(-2.2 800 520)"><g filter="url(#sb-cut)"><rect x="210" y="160" width="1180" height="710" fill="#e9e0c8"/></g>
        <rect x="236" y="186" width="1128" height="658" fill="none" stroke="#8d8472" stroke-width="2"/>
        ${bat(262, 226, '다이쇼 13년 11월 6일 조간', 24, '#4a4238', 700, 'start')}<path d="M262 244H1340" stroke="#4a4238" stroke-width="3"/>
        ${bat(262, 336, '야마노테 노파 살해', 84, INK, 700, 'start')}
        ${bat(262, 420, '그 집 하숙생 구인', 54, INK, 700, 'start')}
        <rect x="258" y="446" width="360" height="74" fill="${INK}"/>${bat(438, 500, '복대에 거금', 50, '#e9e0c8')}
        ${lines(262, 552, 330, 10)}${lines(630, 552, 330, 10)}<path d="M612 548V810" stroke="#8d8472" stroke-width="2"/>
        <clipPath id="${clip}"><rect x="990" y="270" width="350" height="410"/></clipPath>
        <rect x="990" y="270" width="350" height="410" fill="#d9cfb6"/>
        <g clip-path="url(#${clip})"><rect x="990" y="270" width="350" height="410" fill="#cfc4a8"/>${hedgeFront(985, 1345, 470, 640, 44)}<rect x="985" y="630" width="360" height="60" fill="#a89878"/>
          ${police({ x: 1066, y: 662, h: 270, pose: 'reach' })}${hakama({ x: 1166, y: 662, h: 262, bow: true, cap: 'r' })}${police({ x: 1262, y: 662, h: 270, flip: true })}</g>
        <rect x="990" y="270" width="350" height="410" fill="none" stroke="${INK}" stroke-width="3"/>
        ${bat(1165, 716, '끌려가는 하숙생', 26, '#4a4238', 400)}${lines(990, 748, 350, 3)}</g>`;
  }

  // ───────── 7. 남은 흔적(돋보기 셋) ─────────
  function traces() {
    return `<rect width="1600" height="900" fill="#e6d9bd"/>
      ${[[330, 430, 'byobu'], [800, 430, 'oil'], [1270, 430, 'zabuton']].map(([x, y, k]) => { const id = uid('lens'); return `
        <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
        <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
        <g clip-path="url(#${id})">${k === 'byobu' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${GLD}"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${x - 200 + i * 66} ${y - 200}V${y + 200}M${x - 200} ${y - 200 + i * 66}H${x + 200}" stroke="${GLDD}" stroke-width="2" opacity=".6"/>`).join('')}
            <path d="M${x - 200} ${y + 120}C${x - 100} ${y + 90} ${x} ${y + 150} ${x + 200} ${y + 110}V${y + 200}H${x - 200}Z" fill="#d8c27a" opacity=".55"/>
            <path d="M${x - 150} ${y + 200}C${x - 160} ${y + 90} ${x - 90} ${y + 20} ${x - 20} ${y + 6}L${x + 50} ${y + 6}C${x + 120} ${y + 24} ${x + 160} ${y + 100} ${x + 150} ${y + 200}Z" fill="#8e2f25"/><path d="M${x - 40} ${y + 8}L${x + 40} ${y + 8}L${x + 4} ${y + 80}Z" fill="#3c5638"/><path d="M${x - 22} ${y + 8}L${x + 24} ${y + 8}L${x + 2} ${y + 50}Z" fill="${LIGHT}"/>
            <path d="M${x - 40} ${y - 110}C${x - 80} ${y - 50} ${x - 100} ${y + 40} ${x - 120} ${y + 160}L${x - 60} ${y + 160}C${x - 50} ${y + 60} ${x - 30} ${y - 40} ${x + 10} ${y - 110}Z" fill="${INK}"/>
            <path d="M${x - 42} ${y - 96}Q${x + 4} ${y - 152} ${x + 54} ${y - 90}L${x + 50} ${y - 120}Q${x + 4} ${y - 166} ${x - 46} ${y - 118}Z" fill="${INK}"/>
            <path d="M${x - 34} ${y - 100}L${x - 6} ${y - 118}L${x + 10} ${y - 98}L${x + 34} ${y - 112}L${x + 52} ${y - 84}L${x + 40} ${y - 56}L${x + 56} ${y - 30}L${x + 22} ${y - 12}L${x + 2} ${y - 24}L${x - 26} ${y - 6}L${x - 30} ${y - 40}L${x - 44} ${y - 62}Z" fill="#4a3524" stroke="#efe3c8" stroke-width="5" stroke-linejoin="round"/>
            <path d="M${x + 40} ${y - 56}L${x + 74} ${y - 70}L${x + 66} ${y - 36}Z" fill="#d8bf6a" filter="url(#sb-cut)"/>`
          : k === 'oil' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#4a3a2a"/>${Array.from({ length: 26 }, (_, i) => { const rr = rnd(60 + i); return `<circle cx="${n1(x - 190 + rr() * 380)}" cy="${n1(y - 190 + rr() * 380)}" r="${n1(3 + rr() * 6)}" fill="${rr() > 0.5 ? '#6b5640' : '#3a2c20'}"/>`; }).join('')}
            <path d="M${x - 210} ${y - 120}L${x + 60} ${y - 210}L${x + 200} ${y - 210}L${x + 210} ${y - 190}L${x - 210} ${y - 40}Z" fill="${POTW}" filter="url(#sb-cut)"/><path d="M${x - 210} ${y - 92}L${x + 210} ${y - 230}" stroke="${POTB}" stroke-width="10"/>
            <g transform="rotate(-10 ${x} ${y + 60})" filter="url(#sb-cut)"><path d="M${x - 130} ${y - 20}L${x + 120} ${y - 34}L${x + 136} ${y + 130}L${x - 116} ${y + 148}Z" fill="${OIL}" opacity=".92"/>
              <path d="M${x - 4} ${y - 26}L${x + 8} ${y + 138}M${x - 124} ${y + 62}L${x + 128} ${y + 46}" stroke="#8a6a34" stroke-width="3"/><path d="M${x + 120} ${y - 34}L${x + 90} ${y - 6}L${x + 124} ${y + 4}Z" fill="#d3ad6a"/></g>`
          : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${TAT}"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${x - 200} ${y - 200 + i * 14}H${x + 200}" stroke="#ad9a66" stroke-width="2"/>`).join('')}<path d="M${x - 200} ${y + 150}H${x + 200}" stroke="${HERI}" stroke-width="18"/>
            <g transform="rotate(16 ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 140}" y="${y - 130}" width="280" height="260" rx="26" fill="#3b4a6a"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${x - 130} ${y - 110 + i * 36}h40m30 0h60m30 0h40" stroke="#6a7a9a" stroke-width="8" stroke-linecap="round"/>`).join('')}
              ${[[-140, -130], [140, -130], [-140, 130], [140, 130]].map(([a, b]) => `<path d="M${x + a} ${y + b}l${a > 0 ? 14 : -14} ${b > 0 ? 14 : -14}" stroke="#2a3048" stroke-width="7"/>`).join('')}<circle cx="${x}" cy="${y}" r="7" fill="#2a3048"/>
              <ellipse cx="${x + 40}" cy="${y + 30}" rx="40" ry="26" fill="#5a3a2a" opacity=".35"/><path d="M${x + 18} ${y + 38}L${x + 62} ${y + 20}" stroke="#0e0a08" stroke-width="7" stroke-linecap="round"/></g>`}</g>`; }).join('')}
      <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="720">얼굴이 찢겨 나간 병풍 그림</text><text x="800" y="720">화분 밑바닥의 빈 기름종이</text><text x="1270" y="720">칼 구멍 하나 난 방석</text></g>`;
  }

  // ───────── 8. 경찰서 유실물계 창구 ─────────
  function counter() {
    const ha = (4 + 10 / 60) * 30 * Math.PI / 180, ma = 60 * Math.PI / 180;
    return `<rect width="1600" height="900" fill="${PLAS}"/><rect y="0" width="1600" height="16" fill="#cfc6b0"/>
      <rect y="540" width="1600" height="220" fill="${WAIN}"/><rect y="532" width="1600" height="10" fill="#4a3220"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${30 + i * 200}" y="560" width="170" height="180" fill="none" stroke="#5a3d26" stroke-width="5"/>`).join('')}
      <rect y="760" width="1600" height="140" fill="#7a5a3c"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${770 + i * 24}H1600" stroke="#5e4128" stroke-width="3"/>`).join('')}
      <g filter="url(#sb-cut)"><rect x="80" y="140" width="260" height="370" fill="#5a4330"/><rect x="96" y="156" width="228" height="338" fill="#f2e6c8"/><rect x="96" y="318" width="228" height="10" fill="#5a4330"/><rect x="205" y="156" width="10" height="338" fill="#5a4330"/></g>
      <path d="M96 494L324 494L560 900L170 900Z" fill="#fff1d0" opacity=".25"/>
      <g filter="url(#sb-cut)"><path d="M470 160h100l30 30v120l-30 30h-100l-30 -30v-120z" fill="#6a4a30"/><circle cx="520" cy="250" r="56" fill="#f3eee2"/><rect x="490" y="352" width="60" height="90" fill="#6a4a30"/><path d="M520 360V420" stroke="${GOLD}" stroke-width="4"/><circle cx="520" cy="424" r="12" fill="${GOLD}"/></g>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${n1(520 + Math.sin(a) * 46)}" cy="${n1(250 - Math.cos(a) * 46)}" r="3" fill="${INK}"/>`; }).join('')}
      <path d="M520 250L${n1(520 + Math.sin(ha) * 30)} ${n1(250 - Math.cos(ha) * 30)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M520 250L${n1(520 + Math.sin(ma) * 44)} ${n1(250 - Math.cos(ma) * 44)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <g filter="url(#sb-cut)"><rect x="940" y="170" width="240" height="66" fill="#6a4a30"/></g>${bat(1060, 214, '유실물계', 32, PAPER)}
      <path d="M800 0V96" stroke="${INK}" stroke-width="3"/><circle cx="800" cy="120" r="30" fill="#f6efdf"/><rect x="788" y="88" width="24" height="10" fill="#8f8e86"/>
      ${person({ kind: 'man', x: 690, y: 820, h: 420, acc: 'cap', pose: 'book', book: true })}
      <g filter="url(#sb-cut)"><rect x="340" y="560" width="960" height="22" fill="#8a6440"/><rect x="352" y="582" width="936" height="220" fill="#6a4a30"/>${[0, 1, 2, 3].map((i) => `<rect x="${376 + i * 230}" y="604" width="200" height="170" fill="none" stroke="#4e3420" stroke-width="5"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><path d="M560 556L690 546L700 560L566 570Z" fill="#efe9da"/><path d="M690 546L820 552L816 566L700 560Z" fill="#e4dcc8"/></g><path d="M580 558L680 551M582 563L680 556M712 556L806 560" stroke="#a39a86" stroke-width="2"/>
      <circle cx="920" cy="540" r="90" fill="url(#sb-lamp)" opacity=".6"/>
      ${uniform({ x: 1075, y: 905, h: 520, flip: true })}
      <g filter="url(#sb-cut)"><rect x="1330" y="700" width="250" height="26" fill="#5a3d26"/><rect x="1344" y="726" width="14" height="70" fill="#4e3420"/><rect x="1552" y="726" width="14" height="70" fill="#4e3420"/><rect x="1330" y="640" width="250" height="16" fill="#5a3d26"/></g>`;
  }

  // ───────── 9. 판사의 심리시험(지방재판소의 작은 방) ─────────
  function testRoom() {
    return `<rect width="1600" height="900" fill="${PLAS}"/><rect y="0" width="1600" height="20" fill="#cfc6b0"/><rect y="20" width="1600" height="8" fill="#b9ae96"/>
      <rect y="600" width="1600" height="110" fill="${WAIN}"/><rect y="594" width="1600" height="10" fill="#4a3220"/><rect y="710" width="1600" height="190" fill="#7b5634"/>${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${722 + i * 26}H1600" stroke="#5e4128" stroke-width="3"/>`).join('')}
      <g filter="url(#sb-cut)"><rect x="70" y="120" width="250" height="450" fill="#5a4330"/><rect x="86" y="136" width="218" height="418" fill="#e6ecef"/><rect x="86" y="340" width="218" height="12" fill="#5a4330"/><rect x="190" y="136" width="10" height="418" fill="#5a4330"/></g>
      <path d="M86 554L304 554L560 900L130 900Z" fill="#f4f7f8" opacity=".2"/>
      <g filter="url(#sb-cut)"><rect x="1290" y="220" width="250" height="490" fill="#4a2a1c"/>${[0, 1].map((i) => `<rect x="${1306 + i * 114}" y="240" width="102" height="250" fill="#2a1a12"/>`).join('')}<rect x="1306" y="510" width="218" height="180" fill="#3b2116"/></g>
      ${[[1330, 340, 18], [1380, 300, 12], [1450, 360, 20], [1490, 290, 10], [1340, 450, 14], [1470, 440, 16]].map(([a, b, c]) => `<rect x="${a - c / 2}" y="${b}" width="${c}" height="${c * 1.6}" fill="${GOLD}" opacity=".8"/>`).join('')}
      <circle cx="800" cy="160" r="300" fill="url(#sb-lamp)" opacity=".55"/><path d="M800 0V112" stroke="${INK}" stroke-width="3"/><circle cx="800" cy="138" r="32" fill="#fff6df"/>
      ${hakama({ x: 800, y: 712, h: 400, pose: 'hold' })}
      <g filter="url(#sb-cut)"><rect x="520" y="668" width="560" height="22" fill="#8a6440"/><rect x="540" y="690" width="20" height="180" fill="#6a4a30"/><rect x="1040" y="690" width="20" height="180" fill="#6a4a30"/>
        <rect x="738" y="590" width="124" height="80" fill="#3b2a1c"/><rect x="730" y="660" width="140" height="10" fill="#b08d4a"/><circle cx="800" cy="626" r="27" fill="#f3eee2"/><path d="M800 626L812 608M800 626L784 630" stroke="${INK}" stroke-width="3"/>
        <rect x="580" y="640" width="80" height="28" rx="4" fill="#151413"/><path d="M586 654q8 -10 16 0t16 0t16 0t16 0" stroke="#e8e4da" stroke-width="2" fill="none"/><rect x="600" y="620" width="6" height="20" fill="#b08d4a"/>
        <rect x="900" y="652" width="44" height="14" fill="#34312d"/><path d="M944 658q20 -10 30 4" stroke="#34312d" stroke-width="3" fill="none"/>
        ${[[680, 664, -6], [700, 664, 4]].map(([a, b, c]) => `<rect x="${a}" y="${b - 6}" width="44" height="8" fill="#efe9da" transform="rotate(${c} ${a} ${b})"/>`).join('')}</g>
      ${pen(950, 590, '지이—', 40, INK, -6)}
      ${seated({ x: 420, y: 870, h: 470, inner: `<circle cx=".055" cy="-.725" r=".017" fill="none" stroke="${LIGHT}" stroke-width=".006"/><path d="M.03 -.645L.08 -.645L.055 -.6Z" fill="${LIGHT}"/>`, arm: 'M0 -.6L.07 -.43L.26 -.42' })}
      ${seated({ x: 1180, y: 870, h: 460, flip: true, inner: `<path d="M-.03 -.648H.05" stroke="${LIGHT}" stroke-width=".01"/>${[-0.6, -0.52, -0.44].map((y) => `<circle cx=".085" cy="${y}" r=".008" fill="${GOLD}"/>`).join('')}`, arm: 'M0 -.6L.06 -.44L.2 -.43' })}
      <g filter="url(#sb-cut)"><path d="M250 340h170a24 24 0 0 1 24 24v50a24 24 0 0 1 -24 24h-60l18 44-52 -44h-76a24 24 0 0 1 -24 -24v-50a24 24 0 0 1 24 -24z" fill="${PAPER}"/></g>${bat(335, 408, '“머리.”', 44, INK)}
      <g filter="url(#sb-cut)"><path d="M1180 340h170a24 24 0 0 1 24 24v50a24 24 0 0 1 -24 24h-76l-52 44 18 -44h-60a24 24 0 0 1 -24 -24v-50a24 24 0 0 1 24 -24z" fill="${PAPER}"/></g>${bat(1265, 408, '“……”', 44, INK)}`;
  }

  // ───────── 11. 서생, 노파 집 앞에 서다 ─────────
  function detective() {
    const sky = uid('day');
    return `${vgrad(sky, [[0, '#a7bccd'], [0.75, '#e2dac4'], [1, '#eadcbc']])}<rect width="1600" height="900" fill="url(#${sky})"/>
      ${hedgeFront(-30, 600, 470, 790, 51)}
      ${oldFront(1010, 770)}
      <g filter="url(#sb-cut)"><ellipse cx="1010" cy="790" rx="120" ry="16" fill="#8e8a82"/><ellipse cx="1000" cy="840" rx="64" ry="12" fill="#8e8a82"/></g>
      ${hedgeFront(560, 930, 560, 800, 52)}${hedgeFront(1090, 1640, 560, 800, 53)}
      <g filter="url(#sb-cut)"><rect x="918" y="520" width="20" height="290" fill="#4a3826"/><rect x="1084" y="520" width="20" height="290" fill="#4a3826"/><rect x="900" y="508" width="222" height="16" fill="#3b2c1e"/><path d="M1104 540L1150 556V800L1104 790Z" fill="#8a6a48"/>${[1116, 1128, 1140].map((x) => `<path d="M${x} 546V796" stroke="#5a4330" stroke-width="4"/>`).join('')}<rect x="922" y="580" width="12" height="40" fill="#d8cdb0"/></g>
      <rect y="800" width="1600" height="100" fill="${EARTH}"/>
      <g filter="url(#sb-cut)" fill="#3a2e24"><rect x="1440" y="0" width="30" height="820"/><path d="M1440 300H1380" stroke="#3a2e24" stroke-width="7"/><path d="M1362 296h44l-8 18h-28z"/></g>
      ${police({ x: 1240, y: 826, h: 330, pose: 'stand' })}
      <ellipse cx="1010" cy="640" rx="150" ry="168" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="16 12"/><g filter="url(#sb-cut)"><rect x="935" y="404" width="150" height="54" rx="6" fill="#f3ead3" transform="rotate(-3 1010 431)"/></g>${pen(1010, 445, '격자문', 46, RED, -3)}
      ${hakama({ x: 380, y: 960, h: 640, pose: 'hold' })}
      <g filter="url(#sb-cut)"><rect x="70" y="150" width="520" height="150" rx="6" fill="#f3ead3" transform="rotate(-2 330 225)"/></g>
      ${bat(330, 208, '“노파의 집에 가서 그날의 출입을', 27, INK, 400)}${bat(330, 248, '다시 한번 보고 오게.”', 27, INK, 400)}${pen(470, 288, '— 가사모리', 32, INK)}`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    { cap: '하숙집 노파가 숨졌다. 경찰은 그 집에 세 든 학생 사이토를 붙잡았다.', svg: () => page(street()) },
    { cap: '노파는 집에 큰돈을 숨겨 두었다. 누가 그 사실을 알았을까?', people: [['사이토 이사무', '일 년째 세 든 하숙생'], ['후키야 세이이치로', '사이토의 친구인 고학생'], ['오타케', '심부름을 나갔던 하녀']], svg: () => page(sheet(`
        ${tie(230, 330, 610, 330, '하녀')}${tie(610, 330, 990, 330, '하숙')}${tie(990, 330, 1370, 330, '벗')}
        ${cam(230, 330, 'otake', '오타케', '노파 집 하녀|그날은 심부름을 나갔다', 0.88)}
        ${cam(610, 330, 'noba', '노파', '관리였던 남편을 잃고|돈만 믿고 홀로 산다', 0.96)}
        ${cam(990, 330, 'saito', '사이토 이사무', '1년째 세 든 하숙생|겁이 많고 여리다', 0.92)}
        ${cam(1370, 330, 'fukiya', '후키야 세이이치로', '사이토의 벗|머리 좋은 고학생', 0.92)}
        ${dash('M610 600Q610 700 740 720')}${potPine(520, 818, 0.4)}${qmark(800, 700, '숨겨 둔 돈, 누가 알고 있었을까?')}`), '#e6d9bd') },
    { cap: '나는 가사모리 판사 댁에서 심부름을 한다.', people: [['가사모리', '심리학에 밝은 예심 판사'], ['아케치 고고로', '판사가 아는 젊은 탐정']], svg: () => page(sheet(`
        ${tie(330, 330, 800, 330, '주인과 서생')}${tie(800, 330, 1270, 330, '아는 사이')}
        ${cam(330, 330, 'me', '나', '판사 집에 사는 서생|선생의 심부름을 다닌다', 0.92)}
        ${cam(800, 330, 'kasa', '가사모리 판사', '예심 판사|심리학에 밝다', 1.04)}
        ${cam(1270, 330, 'akechi', '아케치 고고로', '판사가 아는 젊은 탐정|긴 머리를 헤집는 버릇', 0.92)}
        ${stopwatch(640, 760, 46)}${pen(860, 772, '판사의 장기: 마음을 재는 시험', 40, INK)}`), '#e6d9bd') },
    { cap: '1924년 11월 5일 한낮, 도쿄 야마노테. 옆집에서 거문고 소리가 들려왔다. 노파의 집은 잠잠했다.', svg: () => page(noonKoto()) },
    { cap: '오후 네 시, 학교에서 돌아온 사이토가 격자문을 열었다. 안방에 노파가 쓰러져 있었다.', dark: true, sfx: 'thud', svg: () => page(zashiki()) },
    { cap: '경찰이 눈여겨본 건 사이토가 허리에 찬 돈주머니였다.', svg: () => page(news(), '#3a2a1e') },
    { cap: '봉인된 안방에는 이상한 흔적들이 남아 있었다.', svg: () => page(traces(), '#e6d9bd') },
    { cap: '그런데 그날 오후, 거액이 든 지갑을 ‘주웠다’며 경찰서에 낸 학생이 하나 더 있었다.', svg: () => page(counter()) },
    { cap: '가사모리 판사는 심리시험을 믿었다. 낱말 하나에 대답 하나, 그 짧은 틈을 잰다.', svg: () => page(testRoom()) },
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="300" width="240" height="250" fill="#f3ead3" transform="rotate(2 800 425)"/></g>${potPine(800, 500, 0.6)}<circle cx="800" cy="306" r="12" fill="${RED}"/>
        ${bat(800, 590, '노파의 안방', 30, PAPER)}
        ${[[300, 230, '격자문은 왜|울리지 않았을까?', -4], [1300, 230, '사이토는 정말|노파를 죽였을까?', 3], [300, 650, '주운 지갑은|누구의 돈일까?', 2], [1300, 650, '마음을 재는 시험은|거짓을 가려낼까?', -3]].map(([x, y, t, rt]) => `
          <g transform="rotate(${rt} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${rt} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },
    { cap: '판사의 서생인 나는 노파의 집으로 갔다. 먼저 격자문부터, 그날의 출입을 다시 보자.', svg: () => page(detective()) },
    { cap: '판사의 심부름은 노파의 집에서 시작된다. 그 집에 드나든 사람부터 살펴보자.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['그날 오후의 집', '화분 밑의 돈', '반응 시간'].map((t, i) => { const x = 500 + i * 300; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="570" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];
  return SCENES;
});
