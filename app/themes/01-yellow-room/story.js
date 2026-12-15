// 〈노란 방〉 시작 그림책 — 1892년 글랑디에 성의 별채. 인물·관계·그날 밤·남은 흔적·질문·탐정, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 시안: design/prototypes/storybook.src.html
G.registerStory('01-yellow-room', (K) => {
  const { INK, PAPER, CREAM, NAVY, GOLD, YEL, RED, WARM, rnd, page, oaks, chateau, pavilion, person, cameo, tie, PROFILE } = K;
  // ───────── 별채 단면(왼쪽 실험실, 가운데 문, 오른쪽 노란 방) ─────────
  function interior(st) {
    const dark = st.dark ? '<rect x="830" y="190" width="620" height="560" fill="#0b0d16" opacity=".72"/>' : '';
    const door = st.broken
      ? `<path d="M832 742L940 690L960 742Z" fill="#5a4330" filter="url(#sb-cut)"/><rect x="800" y="420" width="60" height="320" fill="#f6dfa0" opacity=".25"/>`
      : `<rect x="802" y="420" width="56" height="322" fill="#5a4330" filter="url(#sb-cut)"/><rect x="848" y="560" width="22" height="10" fill="${st.bolt ? GOLD : '#2a1d12'}"/>`;
    const light = st.broken ? '<path d="M860 420L1300 742L860 742Z" fill="#ffe3a0" opacity=".28"/>' : '';
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>
      <g filter="url(#sb-cut)"><path d="M120 190L800 150L1480 190L1480 760L120 760Z" fill="#2a2433"/></g>
      <rect x="150" y="200" width="650" height="550" fill="#d9cfb9"/><rect x="860" y="200" width="590" height="550" fill="url(#sb-wall)"/>
      <rect x="150" y="742" width="1300" height="30" fill="#6b4a2e"/>
      <g fill="#a99b82"><rect x="190" y="260" width="200" height="12"/><rect x="190" y="340" width="200" height="12"/><rect x="205" y="226" width="22" height="34"/><rect x="240" y="236" width="16" height="24"/><rect x="300" y="306" width="30" height="34"/></g>
      <circle cx="520" cy="560" r="230" fill="url(#sb-lamp)"/>
      <g fill="${INK}"><rect x="1240" y="260" width="140" height="170" fill="#0e1424"/>${[1, 2, 3, 4].map((k) => `<rect x="${1240 + k * 28 - 3}" y="260" width="6" height="170"/>`).join('')}<rect x="1232" y="252" width="156" height="12"/></g>
      <g fill="#3b2a1c" filter="url(#sb-cut)"><rect x="1060" y="610" width="330" height="70"/><rect x="1060" y="560" width="40" height="182"/><rect x="1380" y="590" width="20" height="152"/><rect x="1080" y="590" width="300" height="34" fill="#efe4cc"/></g>
      ${st.people || ''}
      <g filter="url(#sb-cut)"><rect x="380" y="600" width="300" height="24" fill="#3b2a1c"/><rect x="395" y="620" width="18" height="122" fill="#3b2a1c"/><rect x="648" y="620" width="18" height="122" fill="#3b2a1c"/>
        <path d="M520 600l-22-40h44z" fill="#7a5a36"/><circle cx="520" cy="552" r="16" fill="${WARM}"/></g>
      ${dark}${light}${door}
      <rect x="150" y="200" width="1300" height="550" fill="none" stroke="${INK}" stroke-width="16"/><rect x="792" y="200" width="16" height="220" fill="${INK}"/>
      ${st.fx || ''}`;
  }
  const burst = (x, y, r) => { let p = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, rr = i % 2 ? r * 0.42 : r; p += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; } return `<path d="${p}Z" fill="#fff4d6"/><path d="${p}Z" fill="#f08a3a" transform="translate(${x} ${y}) scale(.55) translate(${-x} ${-y})"/>`; };

  // ───────── 장면들 ─────────
  const SCENES = [
    { cap: '1892년 가을, 파리 근교 글랑디에&nbsp;성. 숲 끝에 하얀 별채가 있었다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>${[[120, 80], [380, 140], [640, 60], [980, 120], [1260, 70], [1480, 160], [820, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('')}
        <path d="M1320 120a46 46 0 1 0 30 80a38 38 0 1 1 -30 -80z" fill="#f3e6c4"/>
        <path d="M0 560C200 470 420 450 640 500S1100 540 1600 470V900H0Z" fill="#2b3656"/>${chateau(260, 500, '#25304b')}
        ${oaks(640, '#2c3b2a', 15, 120, 11)}${pavilion(880, 760)}${oaks(800, '#1f2b1c', 11, 150, 29, [820, 1300])}
        <path d="M0 900V790C300 760 600 800 820 770C860 765 980 762 1040 760L1090 760C1040 800 900 850 700 900Z" fill="#141c12"/><path d="M1030 760C990 800 880 860 760 900H880C960 860 1060 800 1080 760Z" fill="#b7a789"/>
        <path d="M1600 900V780C1400 790 1250 800 1120 770L1600 760Z" fill="#141c12"/>
        ${[[300, 860], [560, 830], [1180, 850], [1420, 820], [980, 880]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="${i % 2 ? '#c46a2b' : '#d99a3a'}" transform="rotate(${i * 40} ${x} ${y})"/>`).join('')}`) },
    { cap: '스탕제르송 교수와 딸 마틸드는 별채에서 함께 연구했다. 다르작은 마틸드의 약혼자다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${tie(420, 380, 800, 380, '부녀')}${tie(800, 380, 1180, 380, '약혼')}
        ${cameo(400, 360, 'prof', '스탕제르송 교수', '늙은 과학자. 별채 실험실의 주인')}
        ${cameo(800, 360, 'woman', '마틸드', '교수의 딸이자 조수')}
        ${cameo(1200, 360, 'darzac', '로베르 다르작', '소르본의 교수. 곧 결혼한다')}
        <path d="M800 610Q800 690 640 720" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/><circle cx="610" cy="730" r="34" fill="${RED}"/><text x="610" y="745" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
        <text x="610" y="800" text-anchor="middle" font-family="Nanum Pen Script" font-size="34" fill="${RED}">미국에서 보낸 젊은 시절?</text>`, '#e6d9bd') },
    { cap: '별채를 돌보는 사람들. 누구나 그 밤 무엇인가를 보았거나 들었다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${cameo(300, 340, 'jacques', '자크 영감', '오래 일한 늙은 하인', 0.95)}
        ${cameo(700, 340, 'concierge', '베르니에', '성 문지기', 0.85)}${cameo(960, 340, 'concierge2', '베르니에 부인', '문지기의 아내', 0.85)}
        ${tie(700, 560, 960, 560, '부부')}
        ${cameo(1330, 340, 'forester', '산지기', '숲을 지키는 사내', 0.95)}
        <path d="M1330 600Q1150 720 960 650" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/><circle cx="1150" cy="700" r="32" fill="${RED}"/><text x="1150" y="714" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="38" fill="${PAPER}">?</text>
        <text x="1150" y="775" text-anchor="middle" font-family="Nanum Pen Script" font-size="32" fill="${RED}">누구와 사이가 나쁘다?</text>`, '#e6d9bd') },
    { cap: '자정 무렵, 마틸드는 노란 방에 들어가 문을 잠그고 빗장까지 걸었다.', svg: () => page(interior({ bolt: true,
        people: person({ kind: 'man', x: 520, y: 742, h: 300, acc: 'prof' }) + person({ kind: 'man', x: 270, y: 742, h: 270, acc: 'cap' }) + person({ kind: 'woman', x: 900, y: 742, h: 300, pose: 'reach', flip: true }) })) },
    { cap: '“살려 줘요!” 문밖에 있던 두 사람은 비명 뒤에 총성을 두 번 들었다고 했다.', dark: true, sfx: 'shots', svg: () => page(interior({ dark: true,
        people: person({ kind: 'man', x: 560, y: 742, h: 300, acc: 'prof', pose: 'shock' }) + person({ kind: 'man', x: 300, y: 742, h: 270, acc: 'cap', pose: 'shock' }),
        fx: burst(1160, 470, 120) + burst(1290, 380, 80) + `<g stroke="#fff4d6" stroke-width="8" fill="none" stroke-linecap="round"><path d="M1000 300l40 30-30 20 40 30"/><path d="M1020 560l-40 20 30 25-40 20"/></g>
          <text x="1110" y="300" font-family="Gowun Batang" font-weight="700" font-size="64" fill="#fff4d6" transform="rotate(-8 1110 300)">탕! 탕!</text>` })) },
    { cap: '문을 부수고 들어갔을 때, 방 안엔 쓰러진 마틸드뿐이었다.', svg: () => page(interior({ broken: true, dark: true,
        people: person({ kind: 'man', x: 760, y: 742, h: 300, acc: 'prof', pose: 'point' }) + person({ kind: 'man', x: 640, y: 742, h: 270, acc: 'cap', pose: 'shock' }),
        fx: person({ kind: 'woman', x: 1250, y: 738, h: 280, rot: -90 }) + `<text x="1210" y="380" font-family="Gowun Batang" font-weight="700" font-size="150" fill="#fff4d6" opacity=".18">?</text>` })) },
    { cap: '문밖의 두 사람이 방 안을 살폈다. 사내의 모습은 보이지 않았다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/>
        ${[[330, 430, 'wall'], [800, 430, 'boards'], [1270, 430, 'earth']].map(([x, y, k], i) => `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="sb-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#sb-lens${i})">${k === 'wall' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="url(#sb-wall)"/>
              <g fill="${RED}" opacity=".85" transform="translate(${x - 40} ${y - 10}) rotate(-12)"><rect x="-10" y="0" width="110" height="120" rx="30"/>${[[-4, -70, 22, 80], [30, -95, 22, 100], [62, -88, 22, 95], [92, -60, 20, 70], [-38, 10, 20, 70]].map(([a, b, w, h], j) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="11" transform="rotate(${j === 4 ? -40 : 0} ${a} ${b + h})"/>`).join('')}</g>`
            : k === 'boards' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="url(#sb-boards)"/>
              <g fill="#efe4cc" transform="translate(${x} ${y}) rotate(-24)" filter="url(#sb-cut)"><rect x="-90" y="-14" width="180" height="28" rx="12"/><circle cx="-96" cy="-16" r="20"/><circle cx="-96" cy="16" r="20"/><circle cx="96" cy="-16" r="20"/><circle cx="96" cy="16" r="20"/></g>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#7d6a4f"/>${[[-100, 110, -20], [-30, 40, -20], [40, -30, -20], [110, -100, -20]].map(([a, b, r]) => `<g transform="translate(${x + a} ${y + b}) rotate(${r})" fill="#3f3122"><ellipse rx="22" ry="40"/><ellipse cy="58" rx="16" ry="16"/></g>`).join('')}`}</g>`).join('')}
        <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="720">벽의 커다란 피 묻은 손자국</text><text x="800" y="720">바닥에 떨어진 양 뼈</text><text x="1270" y="720">정원의 이상한 발자국</text></g>`, '#e6d9bd') },
    { cap: '파리 경찰청의 명형사 라르상이 도착했다. 다르작은 무언가를 알면서도 입을 다물었다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/><linearGradient id="sb-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8db0" stop-opacity="0"/><stop offset=".6" stop-color="#8f9dbd" stop-opacity=".55"/><stop offset="1" stop-color="#8f9dbd" stop-opacity=".15"/></linearGradient><rect y="380" width="1600" height="380" fill="url(#sb-mist)"/><circle cx="1180" cy="330" r="300" fill="url(#sb-lamp)"/><circle cx="760" cy="560" r="260" fill="url(#sb-lamp)" opacity=".55"/>
        <g filter="url(#sb-cut)" fill="${INK}"><rect x="1172" y="330" width="16" height="420"/><rect x="1150" y="300" width="60" height="44" fill="${WARM}"/><path d="M1146 300l34-26 34 26z"/></g>
        <g filter="url(#sb-cut)" fill="#0d1018">${Array.from({ length: 14 }, (_, i) => `<rect x="${380 + i * 46}" y="380" width="10" height="370"/><path d="M${375 + i * 46} 380l10-26 10 26z"/>`).join('')}<rect x="370" y="460" width="660" height="10"/><rect x="370" y="700" width="660" height="10"/></g>
        <rect x="0" y="748" width="1600" height="152" fill="#141c12"/>
        ${person({ kind: 'man', x: 760, y: 760, h: 330, acc: 'tophat', pose: 'cane', cane: true })}
        ${person({ kind: 'man', x: 1380, y: 900, h: 560, acc: 'hair', flip: true })}
        <g filter="url(#sb-cut)"><path d="M1130 300h150a26 26 0 0 1 26 26v40a26 26 0 0 1 -26 26h-90l-26 30 4-30h-34a26 26 0 0 1 -26 -26v-40a26 26 0 0 1 26 -26z" fill="${PAPER}"/></g>
        <text x="1205" y="362" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="44" fill="${INK}">…</text>`) },
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="690" y="350" width="220" height="180" fill="${YEL}"/><rect x="720" y="440" width="160" height="50" fill="#3b2a1c"/><rect x="725" y="425" width="150" height="22" fill="${PAPER}"/><rect x="820" y="370" width="60" height="50" fill="#0e1424"/></g>
        <text x="800" y="570" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">노란 방</text>
        ${[[300, 230, '잠긴 방에서 범인은|어떻게 나갔을까?', -4], [1300, 230, '왜 하필|마틸드를?', 3], [300, 650, '다르작은 왜|말하지 않을까?', 2], [1300, 650, '마틸드는 무엇을|숨기고 있을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },
    { cap: '열여덟 살 신문기자 루르타비유. 먼저 정원의 발자국부터 따라가 보자.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-dawn)"/>
        <path d="M0 600C300 560 600 590 900 570S1400 560 1600 580V900H0Z" fill="#6f7c5a"/>${oaks(600, '#45573d', 12, 110, 7, [780, 1240])}${pavilion(820, 640, { lab: false, yellow: false })}
        <path d="M0 900V700C300 690 700 700 1000 650L1060 640C1000 720 820 820 700 900Z" fill="#4c5a3c"/><path d="M1000 642C940 720 800 820 660 900H820C900 820 1020 720 1060 642Z" fill="#cdbb95"/>
        <path d="M1600 900V660C1300 670 1150 660 1080 640L1600 600Z" fill="#4c5a3c"/>
        ${[[860, 780], [900, 740], [940, 705], [975, 675]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${-50 + i * 4}) scale(${1 - i * 0.12})" fill="#7d6a4f"><ellipse rx="10" ry="18"/><ellipse cy="26" rx="8" ry="8"/></g>`).join('')}
        ${person({ kind: 'man', x: 560, y: 880, h: 420, acc: 'boy', pose: 'book', book: true })}`) },
    { cap: '네 장의 사건 기록이 다섯 쪽의 삽화로 남는다. 마지막 장에는 두 쪽이 채워진다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['그날 저녁', '자정의 비명', '사라진 범인', '마틸드의 비밀', '기자의 선택'].map((t, i) => { const x = 190 + i * 305; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="570" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];


  return SCENES;
});

// ───────── 진상 페이지: 장을 끝낼 때마다 위 그림책 끝의 빈 페이지를 한 장씩 채운다(G.registerTruth, js/storybook.js) ─────────
// 장 0 「그날 저녁」(방 1~3) · 장 1 「자정의 비명」(방 4~5) · 장 2 「사라진 범인」(방 6~7) · 장 3 「마틸드의 비밀」「기자의 선택」(방 8~10과 엔딩).
// 그 장까지 풀어낸 것만 그린다. 범인의 얼굴·이름·차림은 장 3 전에는 넣지 않는다(장 2의 사내도 맨머리 실루엣).
G.registerTruth('01-yellow-room', (K) => {
  const { INK, PAPER, CREAM, NAVY, GOLD, YEL, RED, WARM, rnd, page, oaks, chateau, pavilion, person, cameo, tie, PROFILE } = K;
  const f = (n) => +n.toFixed(1);
  const PEN = 'Nanum Pen Script, Gowun Dodum, cursive', LIGHT = '#fff4d6', MUD = '#241b13';
  // 손글씨 메모(줄은 | 로 나눔). halo: 어두운 그림 위에서 글자 둘레에 먹 테두리
  const pen = (x, y, t, o = {}) => {
    const { c = RED, size = 46, r = -3, anchor = 'middle', halo = false } = o;
    const h = halo ? ` stroke="${INK}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"` : '';
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${PEN}" font-size="${size}" fill="${c}"${h} transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? f(size * 1.08) : 0}">${l}</tspan>`).join('')}</text>`;
  };
  // 휘어진 화살표. 끝(x2, y2)이 가리키는 곳. ctrl 을 주면 그 점으로 휜다
  const arrow = (x1, y1, x2, y2, o = {}) => {
    const { c = RED, bend = 0.2, w = 5, halo = false, ctrl } = o;
    const [cx, cy] = ctrl || [(x1 + x2) / 2 - (y2 - y1) * bend, (y1 + y2) / 2 + (x2 - x1) * bend];
    const a = Math.atan2(y2 - cy, x2 - cx), L = 24;
    const d = `M${f(x1)} ${f(y1)}Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}`;
    const hd = `M${f(x2 - L * Math.cos(a - 0.5))} ${f(y2 - L * Math.sin(a - 0.5))}L${f(x2)} ${f(y2)}L${f(x2 - L * Math.cos(a + 0.5))} ${f(y2 - L * Math.sin(a + 0.5))}`;
    const one = (col, sw) => `<g stroke="${col}" stroke-width="${sw}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/><path d="${hd}"/></g>`;
    return (halo ? one(INK, w + 6) : '') + one(c, w);
  };
  const flat = (s) => s.replace(' filter="url(#sb-cut)"', '');   // 그림자·꿈 속 인물: 오려 붙인 그늘 없이
  const burst = (x, y, r) => { let p = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, rr = i % 2 ? r * 0.42 : r; p += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}`; } return `<path d="${p}Z" fill="#fff4d6"/><path d="${p}Z" fill="#f08a3a" transform="translate(${x} ${y}) scale(.55) translate(${-x} ${-y})"/>`; };
  // 옆에서 본 장화 한 짝(발끝이 오른쪽), 위에서 본 장화 자국·뾰족 구두 자국(앞이 위, rot 으로 돌림)
  const boot = (x, y, s, c = '#2a2119') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0V-92Q0 -98 6 -98H32Q38 -98 38 -92V-34L72 -26Q88 -22 88 -8V0Z" fill="${c}"/>`;
  const bootPrint = (x, y, rot, c = MUD) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})" fill="${c}"><ellipse cy="-8" rx="12" ry="22"/><ellipse cy="24" rx="10" ry="10"/></g>`;
  const shoePrint = (x, y, rot, c = MUD) => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 -32Q10 -12 9 6Q8 22 0 26Q-8 22 -9 6Q-10 -12 0 -32Z" fill="${c}"/>`;
  // 부인 모자(person 과 같은 좌표: 발끝 y, 키 h)
  const bonnet = (x, y, h) => { const b = y - 0.975 * h; return `<g fill="${INK}"><ellipse cx="${x}" cy="${f(b)}" rx="${f(0.12 * h)}" ry="${f(0.02 * h)}"/><path d="M${f(x - 0.06 * h)} ${f(b)}Q${x} ${f(b - 0.09 * h)} ${f(x + 0.06 * h)} ${f(b)}Z"/><path d="M${f(x + 0.04 * h)} ${f(b - 0.04 * h)}q${f(0.05 * h)} ${f(-0.06 * h)} ${f(0.1 * h)} ${f(-0.03 * h)}" stroke="${INK}" stroke-width="${f(0.012 * h)}" fill="none"/></g>`; };
  // 벽시계(시·분)
  const clock = (cx, cy, r, hh, mm) => {
    const at = (v, len) => { const a = v * Math.PI * 2 - Math.PI / 2; return `${f(cx + Math.cos(a) * len)} ${f(cy + Math.sin(a) * len)}`; };
    const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M${at(i / 12, r * 0.76)}L${at(i / 12, r * 0.92)}" stroke="${INK}" stroke-width="${i % 3 ? 3 : 6}"/>`).join('');
    return `<g filter="url(#sb-cut)"><circle cx="${cx}" cy="${cy}" r="${r + 12}" fill="${GOLD}"/></g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f3ead3"/>${ticks}
      <path d="M${cx} ${cy}L${at(((hh % 12) + mm / 60) / 12, r * 0.5)}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${cx} ${cy}L${at(mm / 60, r * 0.78)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="${INK}"/>`;
  };

  // 장 0 「그날 저녁」: 6시, 산지기가 교수를 별채 앞에 붙잡아 둔 사이 마틸드가 혼자 먼저 들어간다.
  //   돋보기 속(현관 창 너머 세면실): 범인은 이미 안에 — 나란히 벗어 둔 장화, 끈 두 줄 꾸러미, 양말 차림의 두 다리
  const evening = () => page(`
    <rect width="1600" height="900" fill="url(#sb-dusk)"/>${[[120, 70], [430, 130], [760, 50], [1190, 90], [1480, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('')}
    <path d="M0 610C300 560 600 580 900 600S1350 570 1600 560V900H0Z" fill="#2b3656"/>${oaks(660, '#26331f', 14, 130, 23)}
    <rect y="830" width="1600" height="70" fill="#1d2716"/><path d="M885 838C760 858 600 880 470 900H800C880 880 980 858 1115 838Z" fill="#9c8f75"/>
    <g filter="url(#sb-cut)"><path d="M520 444L640 330H1240L1360 444Z" fill="#6f7480"/><rect x="560" y="440" width="760" height="362" fill="#ece3cf"/><rect x="550" y="800" width="780" height="36" fill="#b0a794"/></g>
    <g fill="#4a4b4d" filter="url(#sb-cut)"><rect x="610" y="546" width="38" height="174"/><rect x="762" y="546" width="38" height="174"/></g>
    <rect x="648" y="546" width="114" height="174" fill="#d9d2c2"/><rect x="658" y="556" width="94" height="154" fill="#2c3247"/><path d="M705 556V710M658 633H752" stroke="#d9d2c2" stroke-width="6"/>
    <rect x="940" y="578" width="120" height="224" fill="#5a4330"/><rect x="948" y="586" width="104" height="216" fill="${WARM}"/><circle cx="1000" cy="690" r="150" fill="url(#sb-lamp)"/>
    <path d="M1052 586L1094 572V816L1052 802Z" fill="#5a4330" filter="url(#sb-cut)"/>
    <g fill="#b0a794" filter="url(#sb-cut)"><rect x="915" y="802" width="170" height="12"/><rect x="900" y="814" width="200" height="12"/><rect x="885" y="826" width="230" height="12"/></g>
    ${person({ kind: 'woman', x: 1000, y: 802, h: 200 })}${bonnet(1000, 802, 200)}
    ${person({ kind: 'man', x: 1215, y: 872, h: 320, acc: 'prof', pose: 'cane', cane: true })}
    ${person({ kind: 'man', x: 1420, y: 878, h: 345, acc: 'brim', pose: 'point', flip: true, rifle: true })}
    <path d="M548 600L658 580M548 664L658 690" stroke="${LIGHT}" stroke-width="3" stroke-dasharray="10 10" opacity=".7"/>
    <g filter="url(#sb-cut)"><path d="M205 708L128 800" stroke="#5a3a1c" stroke-width="36" stroke-linecap="round"/><circle cx="345" cy="560" r="206" fill="${GOLD}"/></g>
    <clipPath id="tr-lens"><circle cx="345" cy="560" r="188"/></clipPath>
    <g clip-path="url(#tr-lens)">
      <rect x="150" y="360" width="400" height="250" fill="#b9ad96"/><rect x="150" y="360" width="400" height="250" fill="#2a2433" opacity=".35"/><rect x="452" y="370" width="16" height="240" fill="#3b2a1c"/><rect x="468" y="380" width="80" height="230" fill="#9fb0c8" opacity=".45"/>
      <rect x="150" y="604" width="400" height="200" fill="#9a4b33"/><path d="M150 642H550M150 690H550M150 745H550M210 604L190 804M300 604L290 804M390 604L392 804M480 604L494 804" stroke="#5e3a2a" stroke-width="3"/>
      <ellipse cx="370" cy="688" rx="120" ry="30" fill="#cdbf9f" opacity=".45"/>
      <g fill="${INK}" filter="url(#sb-cut)"><path d="M206 360H298L304 484H200Z"/><path d="M223 480H249V650H223ZM256 480H282V650H256Z"/></g>
      <g fill="#a39a8e"><path d="M223 640H249V682Q249 694 237 694H223Z"/><path d="M256 640H282V682Q282 694 270 694H256Z"/><path d="M230 680Q262 678 270 690Q262 698 230 696Z"/><path d="M263 680Q295 678 303 690Q295 698 263 696Z"/></g>
      ${[[318, 726], [352, 740], [392, 722]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="7" fill="${INK}" opacity=".55"/>`).join('')}
      <g filter="url(#sb-cut)">${boot(316, 694, 0.86)}${boot(346, 700, 0.86, '#1f1812')}<rect x="422" y="642" width="52" height="52" fill="#7a5a36"/><path d="M438 642V694M458 642V694" stroke="#e9dfc8" stroke-width="4"/></g>
    </g>
    ${pen(380, 830, '벗어 둔 장화와|꾸러미 한 개', { c: LIGHT, halo: true, size: 44, r: -2 })}
    ${pen(1400, 452, '산지기가 교수를|붙잡아 둔 15분', { c: LIGHT, halo: true, size: 44, r: 3 })}`);

  // 장 1 「자정의 비명」: 0시 30분, 안에서 잠긴 노란 방(빗장·열쇠 그대로)엔 마틸드 혼자. 꿈(6시 5분)에 협탁을 엎고,
  //   떨어진 권총이 곧게 위로 천장을 쏜다. 벽의 손자국(엄지 자리 없음)·벽 총알·바닥의 양 뼈는 이미 저녁의 것
  const midnight = () => page(`
    <radialGradient id="tr-dim" cx=".56" cy=".6" r=".72"><stop offset="0" stop-color="#0b0d16" stop-opacity=".1"/><stop offset=".5" stop-color="#0b0d16" stop-opacity=".45"/><stop offset="1" stop-color="#0b0d16" stop-opacity=".85"/></radialGradient>
    <path d="M0 0H1600L1460 330H140Z" fill="#d6ccb4"/>
    <rect x="140" y="330" width="1320" height="440" fill="url(#sb-wall)"/>
    <path d="M0 0L140 330V770L0 900ZM1600 0L1460 330V770L1600 900Z" fill="url(#sb-wall)"/><path d="M0 0L140 330V770L0 900ZM1600 0L1460 330V770L1600 900Z" fill="#000" opacity=".25"/>
    <path d="M140 770H1460L1600 900H0Z" fill="url(#sb-boards)"/><path d="M330 800H1150L1190 870H290Z" fill="#c4a35e"/><path d="M140 330H1460" stroke="#5c4229" stroke-width="10"/>
    <g filter="url(#sb-cut)"><rect x="196" y="376" width="168" height="218" fill="#5c4229"/></g><rect x="206" y="386" width="148" height="198" fill="#2f3031"/><path d="M280 386V584" stroke="${INK}" stroke-width="4"/>${[1, 2, 3, 4].map((k) => `<rect x="${f(206 + k * 29.6 - 3)}" y="386" width="6" height="198" fill="${INK}"/>`).join('')}
    <g filter="url(#sb-cut)"><rect x="1272" y="412" width="156" height="358" fill="#3f2c1b"/><rect x="1282" y="422" width="136" height="348" fill="#5c4229"/></g>
    ${[500, 600, 700].map((y) => `<path d="M1350 ${y - 34}L1394 ${y}L1350 ${y + 34}L1306 ${y}Z" fill="#4a3220"/>`).join('')}
    <rect x="1290" y="580" width="48" height="12" fill="${GOLD}"/><rect x="1284" y="570" width="10" height="32" fill="${GOLD}"/><circle cx="1300" cy="640" r="9" fill="${GOLD}"/><rect x="1296" y="640" width="8" height="22" fill="${GOLD}"/>
    <g transform="translate(1168 540) rotate(-8) scale(.5)" fill="${RED}" opacity=".85"><rect x="-10" y="0" width="110" height="120" rx="30"/>${[[-4, -70, 22, 80], [30, -95, 22, 100], [62, -88, 22, 95], [92, -60, 20, 70]].map(([a, b, w, h]) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="11"/>`).join('')}<path d="M10 110V190M40 115V210M70 110V170" stroke="${RED}" stroke-width="10" stroke-linecap="round"/></g>
    <circle cx="1252" cy="478" r="8" fill="${INK}"/><path d="M1252 478l-14-10M1252 478l16-6M1252 478l4 16" stroke="${INK}" stroke-width="2"/>
    <g transform="translate(1150 835) rotate(-14) scale(.5)" fill="#efe4cc" filter="url(#sb-cut)"><rect x="-90" y="-14" width="180" height="28" rx="12"/><circle cx="-96" cy="-16" r="20"/><circle cx="-96" cy="16" r="20"/><circle cx="96" cy="-16" r="20"/><circle cx="96" cy="16" r="20"/></g>
    <g filter="url(#sb-cut)"><rect x="410" y="560" width="14" height="210" fill="#2f3031"/><rect x="410" y="560" width="66" height="10" fill="#2f3031"/>${[436, 452].map((x) => `<rect x="${x}" y="570" width="6" height="92" fill="#2f3031"/>`).join('')}
      <rect x="420" y="660" width="360" height="48" fill="#efe4cc"/><ellipse cx="478" cy="652" rx="44" ry="16" fill="#f6efe0"/><path d="M600 656H790Q812 700 792 766L764 766Q774 704 742 682Z" fill="#c9b892"/>
      <rect x="420" y="706" width="362" height="12" fill="#2f3031"/><rect x="420" y="706" width="12" height="64" fill="#2f3031"/><rect x="770" y="640" width="12" height="130" fill="#2f3031"/></g>
    <g transform="translate(905 772) rotate(34)" filter="url(#sb-cut)"><rect x="-96" y="-118" width="92" height="118" fill="#6a3523"/><rect x="-104" y="-134" width="108" height="18" fill="#e2ddd2"/><rect x="-80" y="-96" width="60" height="8" fill="#4a2418"/></g>
    ${person({ kind: 'woman', x: 790, y: 712, h: 250, pose: 'shock', rot: 26 })}
    <g transform="translate(990 792)" fill="${INK}"><rect x="-6" y="-52" width="12" height="44"/><path d="M-6 -10L22 -4L22 8L-6 2Z"/><circle cy="-14" r="9"/></g>
    <rect width="1600" height="900" fill="url(#tr-dim)"/>
    <circle cx="955" cy="760" r="140" fill="url(#sb-lamp)" opacity=".7"/>
    <path d="M990 700V316" stroke="${LIGHT}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" opacity=".85"/>${burst(990, 728, 46)}
    <circle cx="990" cy="298" r="20" fill="${LIGHT}" opacity=".35"/><circle cx="990" cy="298" r="9" fill="${INK}"/><path d="M990 298l-22-8M990 298l20-12M990 298l6 20" stroke="${INK}" stroke-width="2.5"/>
    <g fill="${LIGHT}" opacity=".92"><circle cx="884" cy="440" r="8"/><circle cx="834" cy="418" r="12"/><circle cx="762" cy="414" r="17"/></g>
    <g filter="url(#sb-cut)"><circle cx="575" cy="440" r="118" fill="${LIGHT}"/></g>
    <clipPath id="tr-dream"><circle cx="575" cy="440" r="108"/></clipPath>
    <g clip-path="url(#tr-dream)"><rect x="460" y="330" width="240" height="240" fill="url(#sb-wall)" opacity=".5"/>
      ${flat(person({ kind: 'man', x: 650, y: 560, h: 190, pose: 'reach', flip: true, color: '#3b2a1c' }))}${flat(person({ kind: 'woman', x: 526, y: 560, h: 160, pose: 'shock', color: '#3b2a1c' }))}${burst(560, 470, 20)}</g>
    ${pen(575, 378, '6시 5분', { c: RED, size: 38, r: -4 })}
    ${arrow(1072, 370, 1008, 304, { c: LIGHT, halo: true, bend: 0.2 })}
    ${pen(1185, 398, '떨어진 권총이|천장을 쏜 한 발', { c: LIGHT, halo: true, size: 42, r: -2 })}
    ${arrow(1176, 684, 1190, 646, { c: LIGHT, halo: true, bend: 0 })}
    ${pen(1170, 726, '이 손자국은|6시 5분의 흔적', { c: LIGHT, halo: true, size: 42, r: 2 })}`, '#0b0d16');

  // 장 2 「사라진 범인」: 연못가. 산울타리에서 온 장화 자국은 돌 앞에서 끝나고, 거기서 뾰족 구두 자국이 시작된다.
  //   다르작의 발과 똑같은 구두로 갈아 신은 사내(맨머리 실루엣)가 돌에 묶은 장화를 가라앉힌다. 늘어뜨린 손에서 피, 옆엔 자전거
  const pond = () => page(`
    <linearGradient id="tr-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b2c4" stop-opacity="0"/><stop offset=".6" stop-color="#a9b2c4" stop-opacity=".42"/><stop offset="1" stop-color="#a9b2c4" stop-opacity=".08"/></linearGradient>
    <rect width="1600" height="900" fill="url(#sb-dusk)"/>${[[150, 80], [480, 150], [820, 60], [1120, 140], [1450, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('')}
    <path d="M1380 170a40 40 0 1 0 26 70a33 33 0 1 1 -26 -70z" fill="#f3e6c4"/>${oaks(610, '#2c3b2a', 13, 150, 41)}<rect y="360" width="1600" height="300" fill="url(#tr-mist)"/>
    <path d="M0 612C400 592 900 618 1600 598V900H0Z" fill="#3d3227"/>
    <g filter="url(#sb-cut)" fill="#1f2b1c"><rect x="0" y="560" width="190" height="230"/>${[[20, 560, 46], [80, 540, 50], [140, 556, 44], [182, 590, 34]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <g filter="url(#sb-cut)"><ellipse cx="590" cy="700" rx="420" ry="104" fill="#2f3d36"/></g>
    <path d="M300 664Q520 640 760 662" stroke="#7f9893" stroke-width="3" fill="none" opacity=".35"/><path d="M380 700Q560 684 700 698" stroke="#7f9893" stroke-width="3" fill="none" opacity=".25"/>
    <path d="M0 806C400 816 900 832 1600 806V900H0Z" fill="#4a3a2a"/>
    ${Array.from({ length: 8 }, (_, i) => bootPrint(250 + i * 74, 878 - i * 4 + (i % 2 ? -11 : 11), 88 + (i % 2 ? -5 : 5))).join('')}
    <g filter="url(#sb-cut)"><ellipse cx="880" cy="826" rx="56" ry="30" fill="#7a7367"/></g>${bootPrint(858, 866, 180, '#17110c')}${bootPrint(896, 868, 180, '#17110c')}
    ${shoePrint(950, 858, 72)}${shoePrint(992, 850, 104)}
    <g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#sb-cut)"><circle cx="1290" cy="790" r="50"/><circle cx="1430" cy="790" r="50"/>
      <path d="M1290 790L1345 790L1318 728H1405L1430 790M1345 790L1405 728M1318 728L1310 708M1296 706H1328M1405 728L1398 696L1424 690"/></g>
    <path d="M${f(1040 - 36)} 536L${f(1040 + 36)} 536L${f(1040 + 52)} 762L${f(1040 - 52)} 762Z" fill="${INK}" filter="url(#sb-cut)"/>
    ${person({ kind: 'man', x: 1040, y: 838, h: 360, pose: 'reach', flip: true })}
    <g fill="${INK}">${[1026, 1054].map((x) => `<path d="M${x - 8} 833Q${x - 34} 835 ${x - 44} 841Q${x - 26} 845 ${x} 844Z"/>`).join('')}</g>
    <path d="M910 568Q916 620 910 662" stroke="#c9b892" stroke-width="4" fill="none"/>
    <g filter="url(#sb-cut)">${boot(876, 700, 0.46)}${boot(900, 704, 0.46, '#1f1812')}<ellipse cx="910" cy="708" rx="30" ry="18" fill="#7a7367"/></g><path d="M880 676L944 680" stroke="#c9b892" stroke-width="4"/>
    <ellipse cx="910" cy="718" rx="40" ry="8" fill="#2f3d36" opacity=".9"/>
    <g fill="none" stroke="#c8d4d0" stroke-width="3"><ellipse cx="910" cy="720" rx="62" ry="12" opacity=".55"/><ellipse cx="910" cy="722" rx="98" ry="19" opacity=".3"/></g>
    ${[[1090, 706], [1093, 748], [1088, 790]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="7" fill="${RED}"/>`).join('')}
    ${arrow(700, 566, 878, 664, { c: LIGHT, halo: true, bend: -0.15 })}
    ${pen(560, 500, '장화는 돌에 묶어|연못 속으로', { c: LIGHT, halo: true, size: 46, r: -3 })}
    ${arrow(1256, 498, 1004, 860, { c: LIGHT, halo: true, ctrl: [1232, 884] })}
    ${pen(1300, 420, '다르작의 발과|똑같은 구두', { c: LIGHT, halo: true, size: 46, r: 3 })}`);

  // 장 3 「마틸드의 비밀」: 열다섯 해 전 미국 루이빌, 작은 집("사제관") 앞의 스무 살 마틸드와 장 루셀.
  //   낮은 해가 벽에 던진 그의 그림자는 중산모와 지팡이 — 신사 강도 발메예르, 지금의 라르상
  const secret = () => page(`
    <linearGradient id="tr-sepia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3bd8a"/><stop offset=".62" stop-color="#f1d6a8"/><stop offset="1" stop-color="#e2b07a"/></linearGradient>
    <rect width="1600" height="900" fill="url(#tr-sepia)"/><circle cx="200" cy="440" r="170" fill="url(#sb-lamp)"/><circle cx="200" cy="440" r="60" fill="#fff3d0"/>
    ${[[520, 300, 1], [1330, 220, 0.8], [880, 150, 0.7]].map(([x, y, s]) => `<g fill="#f6e4c2" opacity=".8" transform="translate(${x} ${y}) scale(${s})"><ellipse rx="120" ry="26"/><circle cx="-40" cy="-18" r="34"/><circle cx="18" cy="-26" r="42"/><circle cx="66" cy="-10" r="28"/></g>`).join('')}
    <g stroke="#6b4a30" stroke-width="4" fill="none" stroke-linecap="round">${[[640, 400], [690, 380], [1180, 330]].map(([x, y]) => `<path d="M${x - 16} ${y}q8 -9 16 0q8 -9 16 0"/>`).join('')}</g>
    <path d="M0 650C300 610 700 630 1000 612S1400 600 1600 620V900H0Z" fill="#d3a978"/><rect y="784" width="1600" height="116" fill="#b88d5e"/>
    <clipPath id="tr-house"><path d="M760 790V480L1040 318L1320 480V790Z"/></clipPath>
    <g filter="url(#sb-cut)"><path d="M722 488L1040 302L1358 488Z" fill="#8c4a35"/><rect x="760" y="480" width="560" height="310" fill="#f3ead3"/></g>
    ${[826, 1150].map((x) => `<rect x="${x}" y="556" width="104" height="116" fill="#5c4229"/><rect x="${x + 8}" y="564" width="88" height="100" fill="#7d8aa6"/><path d="M${x + 52} 564V664M${x + 8} 612H${x + 96}" stroke="#5c4229" stroke-width="6"/><rect x="${x - 6}" y="672" width="116" height="16" fill="#8a6440"/>${[14, 38, 62, 86].map((d, i) => `<circle cx="${x + d}" cy="668" r="9" fill="${i % 2 ? GOLD : RED}"/>`).join('')}`).join('')}
    <rect x="996" y="604" width="88" height="186" fill="#5c4229"/><circle cx="1070" cy="700" r="6" fill="${GOLD}"/>
    <path d="M606 818L676 810L1056 790L966 792Z" fill="#3a2414" opacity=".38"/>
    <g clip-path="url(#tr-house)" opacity=".42">${flat(person({ kind: 'man', x: 1012, y: 792, h: 380, acc: 'tophat', pose: 'cane', cane: true, flip: true, color: '#3a2414' }))}</g>
    <g filter="url(#sb-cut)" fill="#f3ead3"><rect x="20" y="726" width="720" height="10"/><rect x="20" y="764" width="720" height="10"/>${Array.from({ length: 18 }, (_, i) => { const x = 30 + i * 40; return `<path d="M${x} 800V716L${x + 9} 700L${x + 18} 716V800Z"/>`; }).join('')}</g>
    <g filter="url(#sb-cut)"><rect x="236" y="560" width="16" height="240" fill="#5a4330"/><rect x="150" y="566" width="188" height="60" rx="4" fill="#8a6440"/></g>
    <text x="244" y="608" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="34" fill="${PAPER}">루이빌</text>
    ${(() => { const r = rnd(5); return Array.from({ length: 26 }, () => `<circle cx="${f(30 + r() * 720)}" cy="${f(800 + r() * 30)}" r="${f(6 + r() * 6)}" fill="${[RED, GOLD, '#f3ead3', '#c46a2b'][Math.floor(r() * 4)]}"/>`).join(''); })()}
    ${person({ kind: 'woman', x: 520, y: 812, h: 290, pose: 'book' })}
    <path d="M512 526Q470 548 448 730L474 734Q486 616 528 534Z" fill="#fbf6ea" opacity=".9"/><g fill="#f3ead3"><circle cx="508" cy="522" r="5"/><circle cx="520" cy="518" r="5"/><circle cx="532" cy="522" r="5"/></g>
    <path d="M520 646L514 690M524 646L528 690" stroke="#4c5a3c" stroke-width="4"/>${[[-10, -6, RED], [4, -12, '#f3ead3'], [14, -2, GOLD], [0, 4, '#f3ead3'], [-8, -18, GOLD], [10, -20, RED]].map(([dx, dy, c]) => `<circle cx="${522 + dx}" cy="${640 + dy}" r="9" fill="${c}"/>`).join('')}
    ${person({ kind: 'man', x: 640, y: 812, h: 330, flip: true, acc: 'hair' })}
    ${arrow(1384, 618, 1062, 540, { c: RED, bend: -0.12 })}
    ${pen(1462, 545, '그림자의 이름은|프레데릭 라르상', { c: RED, size: 44, r: 3 })}
    ${pen(1040, 868, '« 사제관은 그 매력을, 정원은 그 빛을 조금도 잃지 않았다 »', { c: INK, size: 40, r: -1 })}`, '#f1d6a8');

  // 장 3 「기자의 선택」: 1893년 1월 15일 저녁 6시 30분, 베르사유 중죄재판소. 루르타비유가 이름을 말할 때
  //   라르상의 자리는 이미 비었다(4시에 나가 4시 17분 기차). 창밖 멀리 기차 한 대
  const verdict = () => page(`
    <rect width="1600" height="900" fill="#6e4f35"/><rect width="1600" height="340" fill="#9c7b58"/>
    <circle cx="470" cy="290" r="210" fill="url(#sb-lamp)" opacity=".55"/><circle cx="1140" cy="290" r="210" fill="url(#sb-lamp)" opacity=".55"/>
    <rect y="334" width="1600" height="14" fill="#4a3220"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${30 + i * 200}" y="362" width="170" height="246" fill="#7d5c3f" stroke="#4a3220" stroke-width="6"/>`).join('')}
    <circle cx="420" cy="560" r="240" fill="url(#sb-lamp)" opacity=".4"/>
    <g filter="url(#sb-cut)"><path d="M140 572V300Q220 216 300 300V572Z" fill="#5c4229"/></g><path d="M152 562V304Q220 232 288 304V562Z" fill="#16203a"/>
    ${[[180, 300], [250, 330], [200, 380], [262, 430]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff7dd"/>`).join('')}
    <g fill="#8f9dbd" opacity=".45"><circle cx="198" cy="506" r="8"/><circle cx="186" cy="490" r="11"/><circle cx="170" cy="470" r="14"/></g>
    <g fill="#0b0d16"><rect x="168" y="528" width="44" height="18" rx="3"/><rect x="214" y="532" width="30" height="14"/><rect x="246" y="532" width="30" height="14"/><rect x="198" y="514" width="8" height="14"/><rect x="152" y="546" width="136" height="16"/></g>
    <g fill="${WARM}">${[220, 232, 252, 264].map((x) => `<rect x="${x}" y="535" width="6" height="5"/>`).join('')}</g><path d="M220 236V562M152 400H288" stroke="#5c4229" stroke-width="6"/>
    ${[720, 850, 980].map((x) => `<g fill="${INK}" filter="url(#sb-cut)"><path d="M${x - 64} 450Q${x - 60} 400 ${x} 398Q${x + 60} 400 ${x + 64} 450Z"/><circle cx="${x}" cy="372" r="27"/><rect x="${x - 25}" y="334" width="50" height="22" rx="4"/></g>`).join('')}
    <rect y="630" width="1600" height="270" fill="#4a3424"/><path d="M0 630H1600" stroke="#2a1d12" stroke-width="6"/>
    <g filter="url(#sb-cut)"><rect x="600" y="440" width="500" height="190" fill="#3b2a1c"/><rect x="584" y="428" width="532" height="20" fill="#6b4a30"/></g><circle cx="850" cy="535" r="34" fill="none" stroke="${GOLD}" stroke-width="5"/><path d="M850 512V556M826 524H874M826 524l-8 16h16zM874 524l-8 16h16z" stroke="${GOLD}" stroke-width="3" fill="none"/>
    ${clock(1250, 420, 60, 6, 30)}
    <ellipse cx="1190" cy="802" rx="150" ry="30" fill="${WARM}" opacity=".18"/><circle cx="1190" cy="700" r="170" fill="url(#sb-lamp)" opacity=".35"/>
    <g filter="url(#sb-cut)"><rect x="1222" y="560" width="18" height="240" fill="#4e3424"/><rect x="1228" y="580" width="8" height="100" fill="#6a2a2a"/><rect x="1130" y="694" width="110" height="20" fill="#6a2a2a"/><rect x="1136" y="712" width="12" height="88" fill="#4e3424"/><rect x="1226" y="712" width="12" height="88" fill="#4e3424"/></g>
    ${person({ kind: 'man', x: 470, y: 800, h: 400, acc: 'boy', pose: 'point' })}
    <g filter="url(#sb-cut)" fill="#5c4229"><rect x="330" y="640" width="300" height="16"/><rect x="330" y="756" width="300" height="12"/>${[340, 400, 460, 520, 580, 616].map((x) => `<rect x="${x}" y="656" width="10" height="100"/>`).join('')}</g>
    <path d="M444 560Q432 600 418 618" stroke="${GOLD}" stroke-width="3" fill="none"/><circle cx="416" cy="628" r="15" fill="${GOLD}"/><circle cx="416" cy="628" r="9" fill="#f3ead3"/>
    ${person({ kind: 'man', x: 84, y: 1010, h: 430, pose: 'shock' })}${person({ kind: 'woman', x: 214, y: 1000, h: 380, pose: 'shock' })}
    ${pen(1395, 440, '6시 30분', { c: LIGHT, halo: true, size: 52, r: -3 })}
    ${arrow(1330, 676, 1246, 706, { c: LIGHT, halo: true, bend: 0.25 })}
    ${pen(1432, 612, '4시에 나간 빈자리|4시 17분 기차로', { c: LIGHT, halo: true, size: 44, r: 3 })}`, '#3a281b');

  return [
    { ch: 0, title: '그날 저녁', cap: '여섯 시, 산지기가 교수를 붙들었다. 마틸드 혼자 별채 안에 있던 시간은 열다섯 분.', svg: evening },
    { ch: 1, title: '자정의 비명', cap: '자정 뒤 잠긴 방엔 마틸드 혼자였다. 비명은 악몽이었고, 쓰러진 협탁에서 떨어진 권총이 천장을 쏘았다.', dark: true, svg: midnight },
    { ch: 2, title: '사라진 범인', cap: '범인은 연못가에서 다르작의 발과 똑같은 구두로 갈아 신고, 장화는 돌에 묶어 가라앉힌 뒤 자전거를 끌고 갔다.', svg: pond },
    { ch: 3, title: '마틸드의 비밀', cap: '스무 살의 마틸드는 미국에서 장 루셀과 몰래 결혼했다. 그는 신사 강도 발메예르, 지금의 라르상이었다.', svg: secret },
    { ch: 3, title: '기자의 선택', cap: '6시 30분, 루르타비유는 법정에서 범인의 이름을 말했다. 그가 미리 시간을 주어, 라르상은 이미 떠난 뒤였다.', dark: true, svg: verdict },
  ];
});
