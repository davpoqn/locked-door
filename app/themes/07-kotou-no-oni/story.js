// 〈외딴섬의 귀신〉 시작 그림책 — 다이쇼 말 도쿄. 마루노우치의 무역 상회, 타이피스트 하쓰요와 그녀가 맡긴 계보, 스가모 연립 셋집의 입구 없는 방.
// 인물·관계·그날 밤·남은 흔적·질문·탐정, 그리고 빈 진상 페이지. 그림 도구는 js/storybook.js 의 G.StoryKit.
// 범인·트릭·동기·결말은 그리지 않는다(마루 밑과 옆집, 꽃병, 기억 속 창고의 자리, 지팡이 노인의 정체는 보여 주지 않는다).
G.registerStory('07-kotou-no-oni', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, person, tie, HEAD } = K;
  const LIGHT = '#e9dfc8', SAND = '#b39874', POST = '#6d4b30', TATAMI = '#bba56b', FUSUMA = '#cbbd98', NAVYB = '#2a3048';
  let seq = 0; const uid = (p) => `sb-ko-${p}${++seq}`;
  const n1 = (v) => +v.toFixed(1);

  // ───────── 사람: 키트의 person 과 같은 좌표(발끝 0, 키 1)로 옷·모자를 그린다 ─────────
  const wear = (o, inner) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none" filter="url(#sb-cut)">${inner}</g>`;
  const HAT = {
    bowler: '<path d="M-.066 -.95C-.07 -1.05.07 -1.05.066 -.95Z"/><ellipse cy="-.952" rx=".098" ry=".016"/>',
    boater: `<rect x="-.07" y="-1.0" width=".14" height=".052" rx=".006"/><ellipse cy="-.95" rx=".12" ry=".014"/><rect x="-.07" y="-.977" width=".14" height=".013" fill="${PAPER}"/>`,
    fedora: '<path d="M-.065 -.955C-.07 -1.035-.04 -1.045 0 -1.032C.04 -1.045.07 -1.035.065 -.955Z"/><ellipse cy="-.955" rx=".11" ry=".018"/>',
    police: `<path d="M-.07 -.95L-.074 -1.025Q0 -1.04.074 -1.025L.07 -.95Z"/><path d="M.03 -.955L.135 -.948L.075 -.93Z"/><rect x="-.072" y="-.99" width=".144" height=".012" fill="${GOLD}"/>`,
    student: '<path d="M-.07 -.95L-.074 -1.005L.074 -1.005L.07 -.95Z"/><path d="M.03 -.955L.13 -.945L.07 -.93Z"/>',
    straw: '<ellipse cy="-.965" rx=".15" ry=".03"/><path d="M-.07 -.97Q0 -1.04.07 -.97Z"/>',
  };
  // 양복 신사(모자는 hat)
  const suit = (o) => person({ ...o, kind: 'man', acc: o.hat ? '' : 'hair' }) + (o.hat ? wear(o, HAT[o.hat]) : '');
  // 하카마 차림의 서생
  const shosei = (o) => person({ ...o, kind: 'man' }) + wear(o, `${HAT.student}<path d="M-.12 -.52L-.17 -.02L.17 -.02L.12 -.52Z"/>`);
  // 순사: 모자, 허리띠, 칼
  const police = (o) => person({ ...o, kind: 'man' }) + wear(o, `${HAT.police}<rect x="-.125" y="-.5" width=".25" height=".026" fill="#3a3024"/>
      <path d="M-.11 -.48L-.2 -.12" stroke="${o.color || INK}" stroke-width=".024" stroke-linecap="round"/><path d="M-.105 -.49L-.13 -.515" stroke="${GOLD}" stroke-width=".02"/>
      ${[-0.74, -0.66, -0.58].map((y) => `<circle cy="${y}" r=".011" fill="${GOLD}"/>`).join('')}`);
  // 기모노 여인: 올린 머리, 오비와 등 뒤 매듭, 늘어진 소매 / pose: stand, give(앞으로 내밂), shock(손을 입가로)
  function kimono(o) {
    const c = o.color || INK, obi = o.obi || '#7b3b3b', p = o.pose || 'stand';
    const back = '<path d="M-.096 -.79L-.148 -.7L-.158 -.5Q-.152 -.46-.114 -.47L-.096 -.55Z"/>';
    const front = {
      stand: '<path d="M.096 -.79L.148 -.7L.158 -.5Q.152 -.46.114 -.47L.096 -.55Z"/>',
      give: `<path d="M.09 -.77L.2 -.68L.3 -.68" stroke="${c}" stroke-width=".045" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M.096 -.78L.215 -.68L.225 -.56Q.2 -.51.15 -.55L.096 -.62Z"/>`,
      shock: `<path d="M.09 -.78L.16 -.69L.07 -.87" stroke="${c}" stroke-width=".04" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M.096 -.78L.17 -.69L.18 -.56Q.16 -.52.12 -.56L.1 -.66Z"/>`,
    }[p];
    const hair = o.old
      ? '<path d="M-.062 -.9C-.07 -.97-.03 -.99.02 -.985C.06 -.98.07 -.95.062 -.93C.03 -.95-.02 -.95-.045 -.915Z"/><ellipse cx="-.035" cy="-.985" rx=".055" ry=".036"/>'
      : '<path d="M-.064 -.9C-.08 -.995-.01 -1.02.042 -1.0C.074 -.985.08 -.95.066 -.928C.03 -.958-.02 -.958-.046 -.918Z"/><circle cx="-.068" cy="-.945" r=".04"/>';
    return wear(o, `<path d="M-.034 -.85C-.075 -.845-.1 -.83-.104 -.79L-.098 -.5L-.096 -.07Q-.1 -.02-.118 0L.098 0Q.09 -.03.092 -.07L.098 -.5L.104 -.79C.1 -.83.075 -.845.034 -.85Z"/>
      <circle cy="-.912" r=".06"/>${hair}${back}${front}
      <rect x="-.1" y="-.64" width=".2" height=".11" fill="${obi}"/><path d="M-.098 -.655L-.16 -.672L-.164 -.5L-.098 -.515Z" fill="${obi}"/>
      <path d="M0 -.85L.05 -.77L.072 -.81Z" fill="${LIGHT}" opacity=".8"/>
      <ellipse cx=".02" cy="-.004" rx=".06" ry=".012"/>${o.item || ''}`);
  }
  // 하오리 차림의 남자(모자, 지팡이)
  function haori(o) {
    const c = o.color || INK;
    return wear(o, `<path d="M-.034 -.85C-.08 -.84-.11 -.82-.115 -.78L-.104 -.06L-.112 0L.112 0L.104 -.06L.115 -.78C.11 -.82.08 -.84.034 -.85Z"/>
      <path d="M-.12 -.8L-.145 -.4L.145 -.4L.12 -.8Z"/><circle cy="-.915" r=".066"/>${o.hat === 'none' ? '' : HAT[o.hat || 'fedora']}
      <path d="M.11 -.77L.15 -.6L.165 -.46" stroke="${c}" stroke-width=".05" fill="none" stroke-linecap="round"/>
      <path d="M-.11 -.77L-.145 -.6L-.14 -.45" stroke="${c}" stroke-width=".05" fill="none" stroke-linecap="round"/>
      ${o.cane ? `<path d="M.165 -.46L.24 0" stroke="${c}" stroke-width=".02"/>` : ''}
      <ellipse cx="-.04" cy="0" rx=".05" ry=".014"/><ellipse cx=".04" cy="0" rx=".05" ry=".014"/>`);
  }
  // 미야마기: 덩치 큰 몸, 칼라 없는 구겨진 양복, 흐트러진 긴 머리
  const miyamagi = (o) => wear(o, `<path d="M-.04 -.85C-.1 -.84-.15 -.82-.155 -.76L-.15 -.28L.15 -.28L.155 -.76C.15 -.82.1 -.84.04 -.85Z"/>
      <path d="M-.08 -.3L-.07 0L-.015 0L0 -.22L.015 0L.07 0L.08 -.3Z"/><ellipse cx="-.045" cy="0" rx=".05" ry=".018"/><ellipse cx=".045" cy="0" rx=".05" ry=".018"/>
      <path d="M.15 -.76L.205 -.6L.085 -.85" stroke="${INK}" stroke-width=".06" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-.15 -.76L-.178 -.58L-.168 -.42" stroke="${INK}" stroke-width=".06" fill="none" stroke-linecap="round"/>      <circle cy="-.915" r=".072"/>
      <path d="M.078 -.955C.06 -1.0.0 -1.03-.06 -1.0C-.1 -.98-.122 -.93-.122 -.88L-.14 -.79L-.112 -.83L-.124 -.76L-.096 -.81L-.092 -.75L-.072 -.82L-.052 -.86C-.03 -.92.0 -.95.04 -.94L.058 -.915Z"/>`);
  // 의자에 앉아 타자를 치는 여인(오른쪽을 본다)
  const typist = (o) => wear(o, `<path d="M-.15 -.3H.08V-.27H-.15Z" fill="#3a2a1c"/><path d="M-.14 -.28L-.15 0M.07 -.28L.08 0" stroke="#3a2a1c" stroke-width=".02"/><path d="M-.15 -.3L-.17 -.62" stroke="#3a2a1c" stroke-width=".025"/>
      <path d="M-.1 -.3L-.085 -.6Q-.07 -.79.0 -.82L.055 -.8Q.09 -.7.07 -.55L.06 -.4L.06 -.31Z"/>
      <path d="M-.11 -.37L.23 -.38L.24 -.28L-.11 -.27Z"/><path d="M.16 -.34L.235 -.34L.22 -.02L.16 -.02Z"/><ellipse cx=".22" cy="-.012" rx=".045" ry=".013"/>
      <circle cx=".06" cy="-.9" r=".06"/><path d="M.0 -.89C-.015 -.98.05 -1.0.1 -.98C.13 -.965.13 -.935.12 -.92C.09 -.95.04 -.95.02 -.91Z"/><circle cx="-.005" cy="-.925" r=".038"/>
      <path d="M.03 -.78L.1 -.6L.24 -.52" stroke="${INK}" stroke-width=".04" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  // ───────── 카메오(이 테마의 옆얼굴, 글자를 조금 크게) ─────────
  const COLLAR = (c) => `<path d="M98 240L132 184L142 189L112 240Z" fill="${c}"/>`;
  const P = {
    minoura: `<path d="${HEAD}"/><path d="M68 112C62 72 88 40 122 38C146 38 160 50 164 66C142 58 112 58 96 70C84 80 78 96 80 114Z"/>
      <path d="M122 190L150 196L162 240L116 240Z" fill="${LIGHT}"/><path d="M137 198L147 200L152 240L139 240Z"/>
      <ellipse cx="116" cy="54" rx="84" ry="10"/><rect x="64" y="16" width="104" height="40" rx="4"/><rect x="64" y="38" width="104" height="9" fill="${LIGHT}"/>`,
    hatsuyo: `<path d="${HEAD}"/><path d="M64 132C44 84 70 28 124 24C156 22 174 44 170 72C150 58 118 60 100 76C88 88 82 108 84 134Z"/><circle cx="58" cy="96" r="31"/><circle cx="76" cy="54" r="7" fill="${GOLD}"/>${COLLAR(LIGHT)}`,
    mother: `<path d="${HEAD}"/><path d="M62 130C50 86 74 42 120 38C150 38 166 54 166 72C146 62 116 64 100 80C90 92 86 110 86 132Z"/><ellipse cx="86" cy="44" rx="40" ry="27"/><path d="M50 50L122 38" stroke="#8a7a5a" stroke-width="7"/>
      <path d="M92 66C110 54 136 52 156 60M86 84C96 74 108 70 120 70" stroke="#9b9384" stroke-width="3" fill="none"/>${COLLAR('#9b9384')}`,
    moroto: `<path d="${HEAD}"/><path d="M66 120C58 74 84 34 126 32C154 32 170 48 172 70C150 62 128 60 110 64C96 68 84 82 80 100C78 108 78 114 80 122Z"/>
      <path d="M120 184L150 190L148 206L122 200Z" fill="${LIGHT}"/><path d="M122 200L148 206L160 240L114 240Z" fill="${LIGHT}"/><path d="M138 214L124 206V222ZM138 214L152 206V222Z"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = uid('c'), nw = Math.max(200, name.length * 30 + 50);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LIGHT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - nw / 2}" y="${cy + ry + 24}" width="${nw}" height="46" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 57}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="28" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${cy + ry + 104 + i * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const qmark = (x, y, text, size = 38) => `<circle cx="${x}" cy="${y}" r="33" fill="${RED}"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 80}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${RED}">${text}</text>`;
  const dash = (d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;
  const sheet = (inner) => `<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>${inner}`;
  const chip = (x, y, t, bg = INK, fg = GOLD) => { const w = t.length * 26 + 34; return `<rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="42" rx="21" fill="${bg}"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${fg}">${t}</text>`; };

  // ───────── 배경 조각: 비, 격자, 기와 ─────────
  const rain = (n, seed, x0, x1, y0, y1, op = 0.22) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `M${n1(x0 + r() * (x1 - x0))} ${n1(y0 + r() * (y1 - y0))}l-10 34`; return `<path d="${s}" stroke="#b9c6dc" stroke-width="2" opacity="${op}" fill="none"/>`; };
  const lattice = (x, y, w, h, step, c, sw = 4) => { let s = ''; for (let k = x + step; k < x + w - 1; k += step) s += `M${k} ${y}V${y + h}`; return `<path d="${s}" stroke="${c}" stroke-width="${sw}"/>`; };
  const hlines = (x, y, w, h, step, c, sw = 2) => { let s = ''; for (let k = y + step; k < y + h; k += step) s += `M${x} ${k}H${x + w}`; return `<path d="${s}" stroke="${c}" stroke-width="${sw}"/>`; };
  const stars = (n, seed, ymax) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(20 + r() * ymax)}" r="${n1(1.2 + r() * 1.6)}" fill="#fff7dd" opacity="${n1(0.4 + r() * 0.5)}"/>`).join(''); };

  // ───────── 1. 마루노우치: 도쿄역 지붕, 마루노우치 빌딩, 붉은 벽돌 거리, 노면전차, 인력거 ─────────
  function marunouchi() {
    const r = rnd(7); let win = '';
    for (let row = 0; row < 8; row++) for (let col = 0; col < 15; col++) { const lit = r() < 0.55; win += `<rect x="${724 + col * 34}" y="${304 + row * 38}" width="18" height="22" fill="${lit ? WARM : '#1a2030'}" opacity="${lit ? 0.88 : 1}"/>`; }
    let brick = ''; for (let row = 0; row < 4; row++) for (let col = 0; col < 7; col++) if (r() < 0.6) brick += `<rect x="${1292 + col * 44}" y="${440 + row * 42}" width="20" height="26" fill="${WARM}" opacity=".8"/>`;
    let sta = ''; for (let col = 0; col < 22; col++) if (r() < 0.5) sta += `<rect x="${150 + col * 17}" y="${490 + (col % 2) * 30}" width="8" height="14" fill="${WARM}" opacity=".7"/>`;
    const spokes = Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI; return `M${n1(1290 + Math.cos(a) * 64)} ${n1(810 + Math.sin(a) * 64)}L${n1(1290 - Math.cos(a) * 64)} ${n1(810 - Math.sin(a) * 64)}`; }).join('');
    return `<rect width="1600" height="900" fill="url(#sb-dusk)"/>${stars(16, 3, 200)}
      <path d="M1440 110a40 40 0 1 0 26 70a33 33 0 1 1 -26 -70z" fill="#f3e6c4"/>
      <g fill="#2b3350" filter="url(#sb-cut)"><rect x="30" y="470" width="600" height="140"/><rect x="40" y="420" width="96" height="70"/><path d="M30 424Q88 340 146 424Z"/><rect x="85" y="350" width="6" height="18"/>
        <rect x="524" y="420" width="96" height="70"/><path d="M514 424Q572 340 630 424Z"/><rect x="569" y="350" width="6" height="18"/><path d="M250 470L330 418L410 470Z"/></g>${sta}
      <g filter="url(#sb-cut)"><rect x="700" y="270" width="540" height="350" fill="#232a40"/><rect x="690" y="262" width="560" height="16" fill="#1c2236"/><rect x="700" y="296" width="540" height="6" fill="#1c2236"/></g>${win}
      <g fill="#3b2a2a" filter="url(#sb-cut)"><rect x="1270" y="420" width="330" height="200"/><path d="M1262 422L1330 352L1398 422Z"/><path d="M1398 422L1470 340L1542 422Z"/><rect x="1540" y="384" width="60" height="40"/></g>${brick}
      <rect y="600" width="1600" height="300" fill="#26232b"/><rect y="600" width="1600" height="24" fill="#3a3540"/>
      <path d="M0 738H1600M0 756H1600M0 792H1600M0 810H1600" stroke="#6f6656" stroke-width="4"/>
      <g fill="#15151c">${[120, 760, 1180].map((x) => `<rect x="${x - 5}" y="400" width="10" height="226"/><rect x="${x - 40}" y="408" width="80" height="6"/>`).join('')}</g>
      <path d="M0 418H1600M0 432H1600" stroke="#15151c" stroke-width="2.5"/>
      <circle cx="700" cy="490" r="110" fill="url(#sb-lamp)" opacity=".7"/><g fill="#15151c"><rect x="697" y="490" width="7" height="134"/></g><circle cx="700" cy="486" r="10" fill="#ffe3a0"/>
      <g filter="url(#sb-cut)"><path d="M200 604Q200 578 232 574H600Q632 578 632 604V716H200Z" fill="#35493b"/><path d="M262 574L272 558H560L570 574Z" fill="#22302a"/>
        <rect x="196" y="692" width="440" height="24" fill="#22302a"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${222 + i * 50}" y="614" width="36" height="50" fill="${WARM}"/>`).join('')}
        ${[0, 2, 3, 5, 7].map((i) => `<circle cx="${240 + i * 50}" cy="${646}" r="9" fill="#2a2a2a"/><rect x="${231 + i * 50}" y="652" width="18" height="12" fill="#2a2a2a"/>`).join('')}
        <circle cx="262" cy="728" r="20" fill="#111"/><circle cx="570" cy="728" r="20" fill="#111"/><path d="M524 560L606 432" stroke="#15151c" stroke-width="6"/></g>
      <path d="M606 432l-14 -10 8 14-16 2 16 6-6 14 12 -12 8 12 0 -14 14 2z" fill="#dff1ff"/><circle cx="606" cy="432" r="30" fill="url(#sb-lamp)" opacity=".6"/>
      <circle cx="634" cy="650" r="9" fill="#ffe3a0"/><circle cx="640" cy="650" r="60" fill="url(#sb-lamp)" opacity=".5"/>
      <rect y="852" width="1600" height="48" fill="#1b1a20"/>
      ${suit({ x: 820, y: 880, h: 250, pose: 'cane', cane: true, hat: 'bowler' })}
      ${kimono({ x: 950, y: 880, h: 222, obi: '#8a6a3a' })}
      ${shosei({ x: 1080, y: 880, h: 240, pose: 'book', book: true })}
      <g transform="translate(-50 0)"><g filter="url(#sb-cut)" fill="${INK}"><circle cx="1290" cy="810" r="66" fill="none" stroke="${INK}" stroke-width="9"/><path d="${spokes}" stroke="${INK}" stroke-width="3"/>
        <path d="M1220 760L1330 760L1346 820L1214 820Z"/><path d="M1214 770C1190 690 1210 650 1260 640L1268 660C1236 670 1226 700 1236 766Z"/>
        <path d="M1330 790L1490 770" stroke="${INK}" stroke-width="9"/><circle cx="1280" cy="690" r="17"/><path d="M1252 706Q1280 700 1306 712L1316 764H1250Z"/><path d="M1300 740L1340 744L1346 800" stroke="${INK}" stroke-width="16" fill="none"/></g>
      ${person({ kind: 'man', x: 1520, y: 880, h: 230, pose: 'reach', rot: 10 })}${wear({ x: 1520, y: 880, h: 230, rot: 10 }, HAT.straw)}</g>`;
  }

  // ───────── 3. 호텔 방과 기억 속 바닷가 저택 ─────────
  function hotel() {
    return `<rect width="1600" height="900" fill="#4e4234"/>
      <pattern id="sb-ko-vine" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M10 72C10 42 40 42 40 22M40 22C40 10 54 8 58 18M50 80C50 62 70 60 72 46" stroke="#655440" stroke-width="4" fill="none"/><circle cx="58" cy="18" r="5" fill="#655440"/></pattern>
      <rect width="1600" height="760" fill="url(#sb-ko-vine)"/>
      <g fill="#2f261d" opacity=".28"><ellipse cx="420" cy="170" rx="140" ry="40"/><ellipse cx="1480" cy="680" rx="150" ry="80"/></g>
      <g filter="url(#sb-cut)"><rect x="70" y="190" width="230" height="330" fill="#101a30"/></g>
      <circle cx="120" cy="250" r="3" fill="#fff7dd"/><circle cx="210" cy="230" r="2.5" fill="#fff7dd"/><circle cx="250" cy="300" r="2" fill="#fff7dd"/>
      <g fill="${WARM}" opacity=".75"><rect x="96" y="420" width="12" height="16"/><rect x="130" y="400" width="12" height="16"/><rect x="230" y="430" width="12" height="16"/></g><path d="M70 470H300V520H70Z" fill="#1a2238"/>
      <path d="M185 190V520M70 350H300" stroke="#3a2a1c" stroke-width="10"/><rect x="62" y="182" width="246" height="346" fill="none" stroke="#3a2a1c" stroke-width="14"/>
      <g filter="url(#sb-cut)" fill="#6e3a32"><path d="M40 160H110V560Q80 540 40 560Z"/><path d="M260 160H330V560Q300 540 260 560Z"/></g>
      <rect y="760" width="1600" height="140" fill="url(#sb-boards)"/><path d="M180 790H1100L1180 880H100Z" fill="#5e2f2a" opacity=".8"/>
      <circle cx="430" cy="380" r="330" fill="url(#sb-lamp)" opacity=".45"/>
      <g filter="url(#sb-cut)"><ellipse cx="1350" cy="660" rx="130" ry="18" fill="#5a3a22"/><rect x="1342" y="666" width="16" height="104" fill="#3a2a1c"/><path d="M1290 770L1350 750L1410 770" stroke="#3a2a1c" stroke-width="10" fill="none"/>
        <rect x="1280" y="630" width="90" height="16" rx="4" fill="#7a5a36"/><path d="M1298 610H1328L1324 630H1302Z" fill="${LIGHT}"/><path d="M1334 612H1360L1357 630H1337Z" fill="${LIGHT}"/><path d="M1386 640L1430 650" stroke="${GOLD}" stroke-width="6"/><circle cx="1384" cy="639" r="7" fill="none" stroke="${GOLD}" stroke-width="4"/></g>`;
  }
  function memory() {
    const id = uid('m');
    return `<g filter="url(#sb-cut)"><ellipse cx="1090" cy="350" rx="444" ry="239" fill="${GOLD}"/></g>
      <clipPath id="${id}"><ellipse cx="1090" cy="350" rx="430" ry="225"/></clipPath>
      <g clip-path="url(#${id})">
        <rect x="650" y="120" width="900" height="470" fill="url(#sb-dawn)"/>
        <circle cx="1000" cy="334" r="150" fill="url(#sb-lamp)"/><circle cx="1000" cy="334" r="34" fill="#ffe9b8"/>
        <rect x="650" y="334" width="900" height="90" fill="#5b7f9c"/><path d="M650 600V420C760 410 860 404 960 408C1100 412 1250 402 1550 414V600Z" fill="#6f6a4e"/><g fill="#f6e2b0" opacity=".7">${[350, 368, 388, 410, 434].map((y, i) => `<rect x="${985 - i * 6}" y="${y}" width="${30 + i * 12}" height="4"/>`).join('')}</g>
        <path d="M1236 335C1254 314 1280 308 1298 316C1320 302 1374 300 1412 314C1442 318 1464 326 1484 335Z" fill="#7a6f92"/>
        <g filter="url(#sb-cut)">
          <path d="M880 438C870 400 900 384 920 396C930 370 970 372 972 398C990 390 1004 412 990 438Z" fill="#2c3b2a"/><rect x="928" y="420" width="10" height="34" fill="#2c3b2a"/>
          <rect x="1010" y="402" width="250" height="48" fill="#3b332c"/>
          <path d="M950 414Q1036 404 1066 376L1194 376Q1224 404 1310 414L1300 424Q1220 416 1130 416Q1040 416 960 424Z" fill="#3e4146"/><path d="M1078 376L1130 344L1182 376Z" fill="#3e4146"/><path d="M1066 376H1194" stroke="#2a2c30" stroke-width="6"/>
          <path d="M1330 440C1322 404 1350 392 1368 402C1378 380 1414 384 1414 408C1430 404 1440 424 1430 440Z" fill="#2c3b2a"/><rect x="1372" y="424" width="10" height="30" fill="#2c3b2a"/>
          <rect x="740" y="450" width="740" height="28" fill="#ece6d6"/><path d="M732 452L744 438H1476L1488 452Z" fill="#4a4d52"/><path d="M740 452L780 416H792L756 452Z" fill="#ece6d6"/><path d="M1480 452L1440 416H1428L1464 452Z" fill="#ece6d6"/>
        </g>
        <path d="M650 600V506C720 494 780 474 840 488C890 472 940 496 990 520C1050 534 1100 566 1170 600Z" fill="#5e5850"/><path d="M1130 600C1240 548 1360 528 1540 536V600Z" fill="#46413a"/>
        <path d="M720 520L780 500L812 530M900 520L950 536M1300 560L1380 546L1420 566" stroke="#857d70" stroke-width="5" fill="none"/>
        <ellipse cx="1090" cy="350" rx="430" ry="225" fill="none" stroke="${LIGHT}" stroke-width="40" opacity=".35" filter="url(#sb-soft)"/>
      </g>
      ${[[582, 452, 9], [606, 420, 13], [634, 388, 17]].map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${LIGHT}" stroke="${GOLD}" stroke-width="4"/>`).join('')}`;
  }

  // ───────── 4·8. 연립 셋집의 앞면(격자문, 격자창, 처마 등) ─────────
  function rowFront(st) {
    const night = !!st.night;
    const wall = night ? '#3a3531' : '#7d7166', line = night ? '#2c2825' : '#6a6058', roof = night ? '#23262b' : '#4a4d52', slat = night ? '#4e3c2e' : '#8a6a48';
    const glow = night ? '#f1d79a' : '#ebe5d2';
    return `<g filter="url(#sb-cut)"><path d="M110 404L180 300H1420L1490 404Z" fill="${roof}"/><rect x="170" y="286" width="1260" height="18" fill="${roof}"/></g>
      ${lattice(180, 304, 1240, 96, 28, night ? '#1a1c20' : '#3c3f44', 3)}
      <rect x="170" y="404" width="1260" height="356" fill="${wall}"/>${hlines(170, 404, 1260, 356, 24, line, 3)}
      <rect x="170" y="404" width="1260" height="20" fill="#000" opacity=".3"/>
      <g fill="${POST}">${[170, 900, 1414].map((x) => `<rect x="${x}" y="404" width="16" height="356"/>`).join('')}</g>
      <rect x="250" y="470" width="190" height="290" fill="${night ? '#1c1612' : '#3a2e24'}"/>${lattice(250, 470, 190, 290, 14, slat, 5)}<rect x="250" y="470" width="190" height="290" fill="none" stroke="#3a2a1c" stroke-width="10"/><path d="M345 470V760" stroke="#3a2a1c" stroke-width="8"/>
      <rect x="540" y="470" width="320" height="180" fill="${glow}"/>${st.shadow || ''}${lattice(540, 470, 320, 180, 18, '#3a2a1c', 6)}<rect x="540" y="470" width="320" height="180" fill="none" stroke="#3a2a1c" stroke-width="10"/><rect x="530" y="650" width="340" height="14" fill="#3a2a1c"/>
      ${night ? '<circle cx="700" cy="560" r="230" fill="url(#sb-lamp)" opacity=".35"/>' : ''}
      <rect x="960" y="460" width="420" height="300" fill="${night ? '#2e2824' : '#5f554c'}"/>${lattice(960, 460, 420, 300, 70, night ? '#1c1814' : '#463e36', 5)}${lattice(960, 460, 420, 300, 14, night ? '#26211d' : '#554b42', 2)}<rect x="950" y="450" width="440" height="12" fill="${POST}"/>
      <g filter="url(#sb-cut)"><path d="M495 424V446" stroke="#1b1512" stroke-width="6"/><rect x="468" y="446" width="54" height="62" rx="4" fill="${night ? '#ffe3a0' : '#e8e0cc'}" stroke="#1b1512" stroke-width="6"/><path d="M462 446H528L495 430Z" fill="#1b1512"/></g>
      ${night ? '<circle cx="495" cy="478" r="200" fill="url(#sb-lamp)" opacity=".9"/>' : ''}
      <rect y="760" width="1600" height="140" fill="${night ? '#141a24' : '#6f6a62'}"/>`;
  }

  // ───────── 5·6. 기자키의 집 단면(토간·현관방·거실·안방) ─────────
  const futon = (x, y, w, quilt, who) => `<g filter="url(#sb-cut)"><rect x="${x}" y="${y - 16}" width="${w}" height="16" rx="4" fill="#e8e0cc"/>
      ${who ? `<rect x="${x + 6}" y="${y - 32}" width="46" height="17" rx="7" fill="#d8cbb0"/><circle cx="${x + 34}" cy="${y - 44}" r="17" fill="${INK}"/><circle cx="${x + 17}" cy="${y - 52}" r="11" fill="${INK}"/>` : ''}
      <path d="M${x + 54} ${y - 16}C${x + 62} ${y - 64} ${x + w - 40} ${y - 68} ${x + w} ${y - 16}Z" fill="${quilt}"/></g>`;
  function house(st) {
    const dawn = !!st.dawn, open = !!st.open;
    const hand = (deg, len, w) => { const a = (deg - 90) * Math.PI / 180; return `<path d="M830 470L${n1(830 + Math.cos(a) * len)} ${n1(470 + Math.sin(a) * len)}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`; };
    const fus = (x) => `<rect x="${x}" y="356" width="40" height="334" fill="${FUSUMA}" stroke="#231d1a" stroke-width="5"/><circle cx="${x + 20}" cy="530" r="7" fill="#231d1a"/>`;
    const clip = uid('h');
    return `<rect width="1600" height="900" fill="url(#${dawn ? 'sb-dawn' : 'sb-night'})"/>${dawn ? '' : rain(160, 5, 0, 1640, 0, 900, 0.25)}
      <rect y="786" width="1600" height="114" fill="${dawn ? '#5a5048' : '#121820'}"/><clipPath id="${clip}"><rect x="116" y="356" width="1368" height="434"/></clipPath>
      <g filter="url(#sb-cut)"><path d="M40 344L800 172L1560 344Z" fill="#2e3034"/><rect x="34" y="336" width="1532" height="18" fill="#23252a"/></g>
      <path d="M200 312L800 186L1400 312" stroke="#3c3f44" stroke-width="4" fill="none"/><path d="M380 300L800 210L1220 300" stroke="#3c3f44" stroke-width="4" fill="none"/>
      <rect x="100" y="352" width="1400" height="440" fill="#2a221c"/>
      <rect x="116" y="356" width="1368" height="334" fill="${SAND}"/><rect x="116" y="356" width="184" height="404" fill="#a68b68"/>
      <rect x="116" y="410" width="1368" height="10" fill="${POST}"/>
      <rect x="140" y="470" width="140" height="290" fill="#3a2e24"/>${lattice(140, 470, 140, 290, 14, '#8a6a48', 5)}<rect x="140" y="470" width="140" height="290" fill="none" stroke="#3a2a1c" stroke-width="9"/>
      <rect x="196" y="596" width="74" height="14" fill="${GOLD}"/>
      <rect x="116" y="760" width="184" height="30" fill="#77726a"/>
      <rect x="300" y="690" width="1184" height="16" fill="${TATAMI}"/><g fill="#2c2a27">${[300, 480, 660, 840, 1020, 1200, 1380].map((x) => `<rect x="${x}" y="690" width="6" height="16"/>`).join('')}</g>
      <rect x="290" y="690" width="16" height="70" fill="#80522f"/><rect x="306" y="706" width="1178" height="84" fill="#3a3029"/>
      <rect x="1064" y="398" width="406" height="292" fill="#4a3a2c"/>${lattice(1064, 398, 406, 292, 135, '#2e241a', 6)}${lattice(1064, 398, 406, 292, 27, '#3e3024', 2)}
      <g fill="${GOLD}">${[1110, 1245, 1380].map((x) => `<rect x="${x}" y="672" width="26" height="12"/>`).join('')}</g>
      <g fill="${POST}"><rect x="294" y="356" width="14" height="334"/><rect x="1470" y="356" width="14" height="334"/></g>
      ${fus(610)}${open ? `<rect x="1050" y="356" width="18" height="334" fill="${FUSUMA}" stroke="#231d1a" stroke-width="4"/>` : fus(1010)}
      <g filter="url(#sb-cut)"><rect x="790" y="420" width="80" height="140" rx="6" fill="#5a3a22"/><circle cx="830" cy="470" r="30" fill="${LIGHT}"/><rect x="812" y="510" width="36" height="40" fill="#2e1f14"/><path d="M830 512V540" stroke="${GOLD}" stroke-width="3"/><circle cx="830" cy="542" r="7" fill="${GOLD}"/></g>
      ${hand(dawn ? 180 : 90, 18, 5)}${hand(0, 25, 3.5)}
      <g filter="url(#sb-cut)"><ellipse cx="830" cy="640" rx="96" ry="12" fill="#5a3a22"/><rect x="760" y="646" width="12" height="44" fill="#3a2a1c"/><rect x="888" y="646" width="12" height="44" fill="#3a2a1c"/></g>
      ${st.mother === 'sleep' ? futon(330, 690, 250, '#4a5a6a', true) : futon(330, 690, 250, '#4a5a6a', false)}
      ${futon(1100, 690, 230, '#6a4d6e', true)}
      <g filter="url(#sb-cut)"><rect x="1350" y="636" width="110" height="12" fill="#3a2a1c"/><rect x="1356" y="648" width="10" height="42" fill="#3a2a1c"/><rect x="1444" y="648" width="10" height="42" fill="#3a2a1c"/>
        <ellipse cx="1405" cy="634" rx="24" ry="6" fill="#86693a"/><rect x="1402" y="590" width="6" height="44" fill="#86693a"/></g>
      <rect x="116" y="356" width="1368" height="434" fill="#0b0d16" opacity="${dawn ? 0.3 : 0.62}"/>
      <g clip-path="url(#${clip})"><circle cx="1405" cy="600" r="${dawn ? 200 : 290}" fill="url(#sb-lamp)"/></g><path d="M1378 600Q1382 566 1405 564Q1428 566 1432 600Z" fill="#fff1c8"/>
      <rect x="196" y="596" width="74" height="14" fill="${GOLD}"/><g fill="${GOLD}">${[1110, 1245, 1380].map((x) => `<rect x="${x}" y="672" width="26" height="12"/>`).join('')}</g>
      ${dawn ? `<g fill="#fff3d0"><rect x="1197" y="398" width="5" height="292"/><rect x="1332" y="398" width="5" height="292"/></g><path d="M1197 400L1202 400L1180 690L1080 690Z" fill="#fff3d0" opacity=".16"/><path d="M1332 400L1337 400L1300 690L1220 690Z" fill="#fff3d0" opacity=".16"/>` : ''}
      ${chip(210, 444, '격자문 잠김')}${chip(1267, 376, '덧문 잠김')}
      <g font-family="Gowun Batang" font-weight="700" font-size="26" fill="${PAPER}" text-anchor="middle"><text x="458" y="760">현관방</text><text x="830" y="760">거실</text><text x="1267" y="760">안방</text></g>
      ${st.people || ''}${st.fx || ''}`;
  }

  // ───────── 7. 돋보기 ─────────
  function lens(x, y, inner) {
    const id = uid('l');
    return `<g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
      <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  }
  const foil = (x, y, rot, s) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#sb-cut)"><path d="M-34 -22L-12 -30L-2 -20L14 -32L36 -18L28 -2L40 14L18 22L8 34L-10 24L-30 30L-26 10L-40 -4Z" fill="#c9cdd0" stroke="#8f9497" stroke-width="3"/><path d="M-22 -14L-2 -20L10 -4M-28 6L-6 2L14 14M18 -20L22 0" stroke="#f4f6f7" stroke-width="3" fill="none"/><path d="M-6 2L-10 24M10 -4L28 -2" stroke="#8f9497" stroke-width="2.5" fill="none"/></g>`;
  function hexes(x0, y0, w, h) { let s = ''; for (let yy = y0; yy < y0 + h; yy += 26) for (let xx = x0 + ((yy - y0) / 26 % 2) * 15; xx < x0 + w; xx += 30) s += `M${xx} ${yy - 9}l8 4.5v9l-8 4.5-8-4.5v-9z`; return `<path d="${s}" fill="none" stroke="rgba(190,160,90,.75)" stroke-width="2"/>`; }
  function traces() {
    const L1 = [330, 420], L2 = [800, 420], L3 = [1270, 420];
    const [ax, ay] = L1, [bx, by] = L2, [cx, cy] = L3;
    const tree = `<g stroke="${RED}" stroke-width="3" fill="none"><path d="M${cx - 92} ${cy - 52}V${cy - 20}H${cx - 140}V${cy + 10}M${cx - 92} ${cy - 20}H${cx - 40}V${cy + 10}M${cx - 140} ${cy + 66}V${cy + 90}M${cx + 70} ${cy - 70}V${cy - 30}H${cx + 40}V${cy}M${cx + 70} ${cy - 30}H${cx + 120}V${cy}M${cx + 40} ${cy + 56}V${cy + 80}"/></g>
      <g fill="#2a2420">${[[-98, -104], [-146, 14], [-46, 14], [-146, 94], [64, -122], [34, 4], [114, 4], [34, 84]].map(([a, b]) => `<rect x="${cx + a}" y="${cy + b}" width="12" height="50" rx="2"/>`).join('')}</g>`;
    return `<rect width="1600" height="900" fill="#e6d9bd"/>
      ${lens(ax, ay, `<rect x="${ax - 200}" y="${ay - 200}" width="400" height="400" fill="${TATAMI}"/>${hlines(ax - 200, ay - 200, 400, 400, 9, '#a8925a', 2)}<rect x="${ax - 200}" y="${ay + 130}" width="400" height="30" fill="#2c2a27"/>
        <rect x="${ax - 230}" y="${ay - 230}" width="190" height="100" rx="34" fill="#d8cbb0" filter="url(#sb-cut)"/>
        ${foil(ax - 70, ay - 20, 10, 1.1)}${foil(ax + 10, ay + 40, -30, 0.9)}${foil(ax - 40, ay + 80, 50, 0.8)}${foil(ax - 120, ay + 50, -10, 0.75)}
        <rect x="${ax + 40}" y="${ay - 150}" width="120" height="84" rx="10" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="14 10"/><text x="${ax + 100}" y="${ay - 92}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="50" fill="${RED}">?</text>`)}
      ${lens(bx, by, `<rect x="${bx - 200}" y="${by - 200}" width="400" height="400" fill="#2a2430"/><rect x="${bx - 200}" y="${by - 200}" width="400" height="290" fill="#5a4a3a"/>
        <circle cx="${bx}" cy="${by - 40}" r="230" fill="url(#sb-lamp)"/><rect x="${bx - 200}" y="${by + 90}" width="400" height="30" fill="#3a2a1c"/><rect x="${bx - 200}" y="${by + 120}" width="400" height="80" fill="#2a1d12"/>
        <g filter="url(#sb-cut)"><ellipse cx="${bx}" cy="${by + 88}" rx="56" ry="13" fill="#b08d4a"/><rect x="${bx - 7}" y="${by - 24}" width="14" height="112" fill="#86693a"/><path d="M${bx - 74} ${by - 20}Q${bx - 64} ${by - 116} ${bx} ${by - 118}Q${bx + 64} ${by - 116} ${bx + 74} ${by - 20}Z" fill="#f8ecc8"/></g>
        <circle cx="${bx}" cy="${by - 40}" r="34" fill="#fffbe8" opacity=".9"/>`)}
      ${lens(cx, cy, `<rect x="${cx - 200}" y="${cy - 200}" width="400" height="400" fill="#3a3026"/>
        <g filter="url(#sb-cut)"><rect x="${cx - 186}" y="${cy - 140}" width="372" height="280" rx="6" fill="${NAVYB}"/></g>${hexes(cx - 186, cy - 140, 372, 280)}
        <rect x="${cx - 172}" y="${cy - 126}" width="168" height="252" fill="#efe6cf"/><rect x="${cx + 4}" y="${cy - 126}" width="168" height="252" fill="#efe6cf"/><rect x="${cx - 6}" y="${cy - 126}" width="12" height="252" fill="#c9b892"/>${tree}`)}
      <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="${ax}" y="${ay + 300}">은박지는 있는데, 깡통이 없다</text><text x="${bx}" y="${by + 300}">아침까지 켜져 있던 전등</text><text x="${cx}" y="${cy + 300}">그녀가 맡긴 낡은 계보</text></g>`;
  }

  // ───────── 9. 사무실(창가의 타자기, 내 책상의 주판) ─────────
  function office() {
    const r = rnd(21); let city = '';
    for (let i = 0; i < 26; i++) if (r() < 0.6) city += `<rect x="${n1(150 + r() * 220)}" y="${n1(330 + r() * 120)}" width="10" height="12" fill="${WARM}"/>`;
    let city2 = ''; for (let i = 0; i < 26; i++) if (r() < 0.6) city2 += `<rect x="${n1(1150 + r() * 220)}" y="${n1(330 + r() * 120)}" width="10" height="12" fill="${WARM}"/>`;
    const win = (x, c) => `<rect x="${x}" y="190" width="260" height="330" fill="url(#sb-dusk)"/><path d="M${x} 520V360H${x + 40}V320H${x + 90}V380H${x + 140}V300H${x + 200}V350H${x + 260}V520Z" fill="#232a40"/>${c}
      <path d="M${x} 355H${x + 260}M${x + 130} 190V520" stroke="#5a4532" stroke-width="10"/><rect x="${x - 8}" y="182" width="276" height="346" fill="none" stroke="#5a4532" stroke-width="16"/><rect x="${x - 20}" y="524" width="300" height="16" fill="#5a4532"/>`;
    let beads = ''; for (let k = 0; k < 11; k++) { const xx = 780 + k * 17, up = k % 4; beads += `<path d="M${xx} 652V700" stroke="#2a1d12" stroke-width="2"/><ellipse cx="${xx}" cy="${k % 3 ? 658 : 667}" rx="7" ry="5" fill="#2a1d12"/>${[0, 1, 2].map((j) => `<ellipse cx="${xx}" cy="${j < up ? 682 + j * 7 : 690 + j * 3}" rx="7" ry="4" fill="#2a1d12"/>`).join('')}`; }
    return `<rect width="1600" height="900" fill="#d8d0bc"/><rect y="560" width="1600" height="160" fill="#5a4532"/><rect y="556" width="1600" height="8" fill="#3a2a1c"/>
      <rect y="720" width="1600" height="180" fill="#6a5a48"/>${lattice(0, 720, 1600, 180, 90, '#5a4a3a', 3)}
      ${win(140, city)}${win(1140, city2)}
      <g filter="url(#sb-cut)"><path d="M560 0V96M1040 0V96" stroke="#3a2a1c" stroke-width="4"/><path d="M520 120Q560 84 600 120Z" fill="#f3ecdc"/><path d="M1000 120Q1040 84 1080 120Z" fill="#f3ecdc"/></g>
      <circle cx="560" cy="130" r="170" fill="url(#sb-lamp)" opacity=".55"/><circle cx="1040" cy="130" r="170" fill="url(#sb-lamp)" opacity=".55"/>
      ${typist({ x: 300, y: 720, h: 330 })}
      <g filter="url(#sb-cut)"><rect x="340" y="574" width="270" height="14" fill="#8b6a40"/><rect x="560" y="588" width="44" height="132" fill="#6a4f30"/><rect x="346" y="588" width="10" height="132" fill="#6a4f30"/>
        <path d="M384 574L396 540H494L506 574Z" fill="#2a2420"/><rect x="378" y="526" width="132" height="16" rx="7" fill="#1b1512"/><rect x="404" y="468" width="80" height="62" fill="#f6f0e0"/>
        <g fill="#8a8070"><rect x="412" y="480" width="64" height="3"/><rect x="412" y="490" width="64" height="3"/><rect x="412" y="500" width="64" height="3"/><rect x="412" y="510" width="40" height="3"/></g></g>
      ${dash('M486 470L600 352')}
      <g transform="rotate(-3 820 280)" filter="url(#sb-cut)"><rect x="580" y="196" width="480" height="168" fill="#f6f0e0"/></g>
      <g transform="rotate(-3 820 280)" font-family="Courier New, monospace" font-weight="700" font-size="40" fill="#2a2420"><text x="604" y="258">___  ___  ___</text><text x="604" y="314">___   …</text></g>
      <circle cx="1060" cy="208" r="30" fill="${RED}"/><text x="1060" y="222" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="38" fill="${PAPER}">?</text>
      <g filter="url(#sb-cut)"><rect x="700" y="700" width="420" height="18" fill="#8b6a40"/><rect x="710" y="718" width="20" height="182" fill="#6a4f30"/><rect x="1090" y="718" width="20" height="182" fill="#6a4f30"/>
        <rect x="764" y="646" width="206" height="58" rx="4" fill="none" stroke="#3a2a1c" stroke-width="8"/><path d="M764 674H970" stroke="#3a2a1c" stroke-width="5"/>
        <path d="M990 700L1000 664L1060 660L1104 664L1110 700Z" fill="${LIGHT}"/><path d="M1052 662V700" stroke="#a89878" stroke-width="3"/></g>${beads}
      ${person({ kind: 'man', x: 1300, y: 900, h: 540, flip: true, pose: 'book', book: true, acc: 'hair' })}`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳 — 다이쇼 13년 가을 저녁, 마루노우치
    { cap: '잠긴 집에서 약혼녀 하쓰요가 숨졌다. 내게는 그녀가 맡긴 책 한 권이 남았다.', svg: () => page(marunouchi()) },

    // 2. 사람들 — 어머니·하쓰요·나·모로토
    { cap: '1924년 가을엔 하쓰요에게 말도 못 걸었다.', people: [['미노우라', '나. 상회에서 회계를 맡는다'], ['기자키 하쓰요', '어머니와 사는 견습 타자수'], ['모로토 미치오', '나를 오래 아껴 온 벗']], svg: () => page(sheet(`
        ${tie(250, 330, 620, 330, '모녀')}${tie(620, 330, 990, 330, '동료')}${tie(990, 330, 1360, 330, '오랜 벗')}
        ${dash('M1360 600Q990 790 640 600')}${dash('M600 600L420 690')}
        ${cam(250, 330, 'mother', '하쓰요의 어머니', '스가모 집에서|딸과 함께 산다', 0.85)}
        ${cam(620, 330, 'hatsuyo', '기자키 하쓰요', 'S·K 상회의|견습 타이피스트', 0.85)}
        ${cam(990, 330, 'minoura', '미노우라', '나. 스물다섯 살|회계원', 0.85)}
        ${cam(1360, 330, 'moroto', '모로토 미치오', '나를 오래|아껴 온 사람', 0.85)}
        <circle cx="1000" cy="695" r="30" fill="${RED}"/><text x="1000" y="708" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="36" fill="${PAPER}">?</text>
        <text x="1000" y="775" text-anchor="middle" font-family="Nanum Pen Script" font-size="40" fill="${RED}">미치오는 하쓰요를 어떻게 알까?</text>
        <g transform="rotate(-4 330 715)" filter="url(#sb-cut)"><rect x="200" y="680" width="260" height="70" fill="#f6f0e0"/></g>
        <text x="330" y="728" transform="rotate(-4 330 715)" text-anchor="middle" font-family="Courier New, monospace" font-weight="700" font-size="34" fill="#2a2420">· · ·    …</text>
        <text x="330" y="805" text-anchor="middle" font-family="Nanum Pen Script" font-size="40" fill="${RED}">멈추지 않는 타자기</text>`), '#e6d9bd') },

    // 3. 사람들 — 호텔 방, 기억 속 바닷가 저택과 계보 한 권
    { cap: '도쿄에서 함께 일하던 우리는 차츰 가까워졌다. 하쓰요는 바닷가 저택 이야기를 하며 내게 낡은 계보를 맡겼다.', svg: () => page(`${hotel()}${memory()}
        ${person({ kind: 'man', x: 300, y: 800, h: 380, pose: 'point', acc: 'hair' })}
        ${kimono({ x: 520, y: 800, h: 345, flip: true, pose: 'give', obi: '#8a5a7a', item: `<rect x=".25" y="-.74" width=".12" height=".085" fill="${NAVYB}" stroke="${GOLD}" stroke-width=".008"/>` })}`) },

    // 4. 그날 전 — 처마 등 아래의 지팡이 노인
    { cap: '죽기 며칠 전, 하쓰요는 밤마다 낯선 노인이 창 앞에 선다고 했다.', dark: true, svg: () => page(`<rect width="1600" height="900" fill="url(#sb-night)"/>${rain(140, 8, 0, 1640, 0, 900, 0.2)}
        ${rowFront({ night: true, shadow: `<g fill="#7a5a34" opacity=".55"><circle cx="760" cy="560" r="30"/><circle cx="732" cy="540" r="18"/><path d="M712 650Q716 596 760 592Q804 596 808 650Z"/></g>` })}
        <ellipse cx="600" cy="866" rx="150" ry="16" fill="#000" opacity=".5"/><path d="M600 866L300 900H520Z" fill="#000" opacity=".3"/>
        ${haori({ x: 600, y: 864, h: 360, cane: true })}`) },

    // 5. 그날 밤 — 새벽 3시, 안에서 잠긴 집
    { cap: '이듬해 6월, 장마철 새벽 세 시. 앞뒤 문과 덧문은 모두 안에서 잠겨 있었다.', dark: true, svg: () => page(house({ mother: 'sleep' })) },

    // 6. 그날 아침 — 6시, 맹장지를 연 어머니
    { cap: '아침 여섯 시, 어머니가 옆방 미닫이를 열었다. 하쓰요는 잠든 모습 그대로 숨져 있었다.', sfx: 'thud', svg: () => page(house({ dawn: true, open: true,
        people: kimono({ x: 1010, y: 690, h: 215, pose: 'shock', old: true, obi: '#4a4a3a' }),
        fx: `<text x="1220" y="590" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="170" fill="#fff4d6" opacity=".2">?</text>` })) },

    // 7. 남은 것들
    { cap: '월급이 든 손가방이 사라졌다. 그런데 초콜릿 깡통은 왜 가져갔을까?', svg: () => page(traces(), '#e6d9bd') },

    // 8. 사건을 맡은 사람들 — 경찰과 탐정 미야마기
    { cap: '경찰은 범인이 드나든 길을 찾지 못했다. 나는 괴짜 탐정 미야마기를 찾아갔다.', svg: () => page(`
        <linearGradient id="sb-ko-grey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8794"/><stop offset="1" stop-color="#b9b6ac"/></linearGradient>
        <rect width="1600" height="900" fill="url(#sb-ko-grey)"/>${rain(70, 12, 0, 1640, 0, 760, 0.18)}
        ${rowFront({})}
        ${police({ x: 470, y: 790, h: 290, flip: true })}
        ${kimono({ x: 640, y: 800, h: 250, obi: '#6a5a3a' })}${haori({ x: 740, y: 806, h: 270, hat: 'none', flip: true })}${kimono({ x: 840, y: 800, h: 240, old: true, obi: '#5a4a5a', flip: true })}
        ${suit({ x: 1060, y: 900, h: 440, flip: true, hat: 'boater' })}
        ${miyamagi({ x: 1310, y: 920, h: 600, flip: true })}`) },

    // 9. 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="330" width="240" height="200" fill="#e8e0cc"/><path d="M670 400L700 350H900L930 400Z" fill="#4a4d52"/><rect x="690" y="400" width="220" height="120" fill="#7d7166"/>
          <rect x="712" y="420" width="70" height="100" fill="#3a2e24"/><path d="M726 420V520M740 420V520M754 420V520M768 420V520" stroke="#8a6a48" stroke-width="4"/><rect x="730" y="464" width="44" height="9" fill="${GOLD}"/>
          <rect x="808" y="424" width="84" height="54" fill="#f1d79a"/><path d="M822 424V478M836 424V478M850 424V478M864 424V478M878 424V478" stroke="#3a2a1c" stroke-width="4"/></g>
        <text x="800" y="570" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">기자키의 집</text>
        ${[[300, 230, '잠긴 집에 범인은|어떻게 들어왔을까?', -4], [1300, 230, '도둑은 왜|초콜릿 깡통을?', 3], [300, 650, '창을 엿보던|노인은 누구일까?', 2], [1300, 650, '계보에는 무엇이|숨어 있을까?', -3]].map(([x, y, t, rr]) => `
          <g transform="rotate(${rr} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${rr} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 10. 탐정 — 나, 미노우라. 첫 공간(회사 사무실)
    { cap: '스물다섯 살 회사원, 나 미노우라. 먼저 그날 저녁 사무실, 그녀의 타자기부터.', svg: () => page(office()) },

    // 11. 빈 진상 페이지(장 여섯)
    { cap: '하쓰요가 내게 맡긴 책을 펼친다. 첫 장은 우리가 처음 말을 나눈 저녁이다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['타자기 앞에서', '들어오지 않은 도둑', '가마쿠라의 협박장', '탐정본부', '바위섬 사흘', '네 줄의 끝'].map((t, i) => { const x = 175 + i * 250; return `
          <g filter="url(#sb-cut)"><rect x="${x - 100}" y="210" width="200" height="290" rx="6" fill="#e6d9bd"/></g><rect x="${x - 86}" y="224" width="172" height="262" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="398" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="110" fill="#c9b892">?</text>
          <text x="${x}" y="556" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
