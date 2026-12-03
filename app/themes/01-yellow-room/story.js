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
    { cap: '별채에서는 교수와 딸 마틸드가 함께 연구했다. 마틸드에겐 약혼자가 있었다.', svg: () => page(`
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
    { cap: '비명이 울렸다. "살려 줘요! 살인이야!" 그리고 총성 두 발.', dark: true, sfx: 'shots', svg: () => page(interior({ dark: true,
        people: person({ kind: 'man', x: 560, y: 742, h: 300, acc: 'prof', pose: 'shock' }) + person({ kind: 'man', x: 300, y: 742, h: 270, acc: 'cap', pose: 'shock' }),
        fx: burst(1160, 470, 120) + burst(1290, 380, 80) + `<g stroke="#fff4d6" stroke-width="8" fill="none" stroke-linecap="round"><path d="M1000 300l40 30-30 20 40 30"/><path d="M1020 560l-40 20 30 25-40 20"/></g>
          <text x="1110" y="300" font-family="Gowun Batang" font-weight="700" font-size="64" fill="#fff4d6" transform="rotate(-8 1110 300)">탕! 탕!</text>` })) },
    { cap: '문을 부수고 들어갔을 때, 방 안엔 쓰러진 마틸드뿐이었다.', svg: () => page(interior({ broken: true, dark: true,
        people: person({ kind: 'man', x: 760, y: 742, h: 300, acc: 'prof', pose: 'point' }) + person({ kind: 'man', x: 640, y: 742, h: 270, acc: 'cap', pose: 'shock' }),
        fx: person({ kind: 'woman', x: 1250, y: 738, h: 280, rot: -90 }) + `<text x="1210" y="380" font-family="Gowun Batang" font-weight="700" font-size="150" fill="#fff4d6" opacity=".18">?</text>` })) },
    { cap: '범인은 사라지고, 이상한 흔적만 남았다.', svg: () => page(`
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
    { cap: '이 책엔 아직 빈 페이지가 다섯 장 있다. 사건을 풀 때마다 한 장씩 채워진다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['그날 저녁', '자정의 비명', '사라진 범인', '마틸드의 비밀', '기자의 선택'].map((t, i) => { const x = 190 + i * 305; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="570" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];


  return SCENES;
});
