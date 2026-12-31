// 〈천장 위의 산책자〉 시작 그림책 — 1925년 봄, 도쿄의 갓 지은 목조 하숙 도에이칸. 사람들·관계, 카페의 범죄 이야기, 벽장 천장판, 천장 위의 산책(낮·밤), 남은 것들, 질문, 첫 장소(아사쿠사 뒷골목), 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 스포일러 금지: 사부로가 앞으로 무엇을 하려는지(누구를, 어떻게, 왜)는 그리지 않는다. 방 0~1에서 보이는 것까지만.
G.registerStory('08-yaneura', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, tie, HEAD } = K;
  const LIGHT = '#e9dfc8', TATAMI = '#b3ad76', HERI = '#2b2a24', SUGI = '#c59a68', SUGI_D = '#a37a4f', SUNA = '#cbb48a',
    BOARD = '#c6a274', DAY = '#fff1c9', SLIT = '#ffe2a0', SHIRT = '#4a3122', TABI = '#2c3140', STONE = '#7c7a72', TIN = '#6e6c66', RUST = '#784a26', ROOF = '#2c3242';
  const n1 = (v) => Math.round(v * 10) / 10;

  // ───────── 사람: 발끝 (x, y), 키 h, 오른쪽을 본다(flip 이면 왼쪽). 키트 person 과 같은 좌표(발끝 0, 키 1) ─────────
  const fig = (o, inner) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none" filter="url(#sb-cut)">${inner}</g>`;
  const ARM = (c, d) => `<path d="${d}" fill="none" stroke="${c}" stroke-width=".045" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 사내 머리 모양(머리 중심 0, -.915)
  const HAIR = {
    mess: '<path d="M-.072 -.915Q-.074 -.995 0 -.995Q.07 -.995.08 -.935L.086 -.895L.06 -.92L.046 -.892L.028 -.928L.008 -.898L-.016 -.932L-.04 -.902L-.062 -.928Z"/>',
    shag: '<path d="M-.07 -.86L-.104 -.9L-.086 -.94L-.112 -.982L-.072 -.988L-.074 -1.032L-.032 -1.012L-.012 -1.062L.02 -1.018L.056 -1.048L.062 -1.002L.102 -1.006L.086 -.962L.112 -.93L.07 -.93L.05 -.9L.02 -.93L-.01 -.9L-.04 -.93Z"/>',
    hunt: '<path d="M-.074 -.925Q-.072 -1.008.012 -1.008Q.078 -1.004.08 -.952L.146 -.934L.076 -.92L-.074 -.916Z"/>',
    student: '<path d="M-.07 -.93L-.074 -1.006L.074 -1.006L.07 -.93Z"/><path d="M.05 -.938L.128 -.926L.06 -.918Z"/>',
    neat: '<path d="M-.07 -.925Q0 -1.0.07 -.925L.066 -.955Q0 -.998-.066 -.955Z"/>',
  };
  // 여인 머리(머리 중심 0, -.912): 틀어 올린 쪽머리 / 리본
  const headW = (hair) => `<circle cy="-.912" r=".058"/><path d="M-.062 -.915Q-.064 -.976 0 -.975Q.058 -.972.062 -.925Z"/>` + (hair === 'ribbon'
    ? `<circle cx="-.046" cy="-.948" r=".034"/><path d="M-.052 -.955L-.126 -1.0L-.12 -.918ZM-.052 -.955L-.096 -1.036L-.018 -1.012Z" fill="${RED}"/>`
    : `<ellipse cx="-.004" cy="-.986" rx=".068" ry=".036"/><ellipse cx="-.052" cy="-.922" rx=".032" ry=".03"/><path d="M-.04 -.957h.07" stroke="${GOLD}" stroke-width=".01"/>`);
  const SLV_R = '<path d="M.1 -.8L.168 -.765L.172 -.5Q.146 -.474.114 -.5Z"/>', SLV_L = '<path d="M-.1 -.8L-.168 -.765L-.172 -.5Q-.146 -.474-.114 -.5Z"/>';
  // 기모노 사내(소매에 손을 넣음 / 가리킴 / 손을 듦). hakama: 하카마 색, cape: 학생 망토
  function kimono(o) {
    const c = o.color || INK;
    const arms = {
      tuck: SLV_R + SLV_L,
      point: SLV_L + '<path d="M.1 -.795L.25 -.725L.235 -.6Q.18 -.6.13 -.665Z"/>' + ARM(c, 'M.11 -.775L.25 -.705L.34 -.665') + '<circle cx=".345" cy="-.665" r=".024"/>',
      raise: SLV_L + '<path d="M.1 -.8L.2 -.875L.235 -.77Q.2 -.735.14 -.74Z"/>' + ARM(c, 'M.11 -.78L.21 -.875L.27 -.99') + '<circle cx=".272" cy="-.995" r=".024"/>',
    }[o.pose || 'tuck'];
    const hak = o.hakama ? `<path d="M-.124 -.535L-.182 -.015L.182 -.015L.124 -.535Z" fill="${o.hakama}"/><path d="M-.05 -.5L-.07 -.03M.05 -.5L.07 -.03M0 -.24L0 -.02" stroke="${INK}" stroke-width=".008" opacity=".6"/>` : '';
    const cape = o.cape ? '<path d="M-.06 -.86L-.21 -.42Q0 -.38.21 -.42L.06 -.86Z"/>' : '';
    return fig(o, `<rect x="-.026" y="-.885" width=".052" height=".06"/><circle cy="-.915" r=".066"/>${HAIR[o.hair || 'mess']}
      <path d="M-.04 -.852C-.09 -.842-.125 -.822-.13 -.772L-.118 -.45L-.11 -.03L.11 -.03L.118 -.45L.13 -.772C.125 -.822.09 -.842.04 -.852Z"/>
      <path d="M-.032 -.85L.01 -.75L.036 -.85" fill="none" stroke="${LIGHT}" stroke-width=".012"/>
      ${hak}<rect x="-.12" y="-.535" width=".24" height=".04" fill="${o.obi || '#5a4330'}"/>${arms}${cape}
      <rect x="-.088" y="-.034" width=".074" height=".034"/><rect x=".014" y="-.034" width=".074" height=".034"/>`);
  }
  // 기모노 여인(소매에 손 / 쟁반). apron: 흰 앞치마, hakama: 여학생 하카마
  function kimonoW(o) {
    const c = o.color || INK;
    const slvR = '<path d="M.09 -.79L.152 -.758L.158 -.46Q.13 -.44.1 -.48Z"/>', slvL = '<path d="M-.09 -.79L-.152 -.758L-.158 -.46Q-.13 -.44-.1 -.48Z"/>';
    const arms = o.pose === 'tray'
      ? slvL + '<path d="M.09 -.79L.2 -.66L.17 -.56Q.13 -.58.1 -.64Z"/>' + ARM(c, 'M.1 -.77L.17 -.62L.27 -.58') + `<ellipse cx=".29" cy="-.575" rx=".085" ry=".014" fill="#b9b8b0"/><path d="M.27 -.59h.05v-.035h-.05Z" fill="${LIGHT}"/>`
      : slvR + slvL;
    return fig(o, `<rect x="-.022" y="-.87" width=".044" height=".05"/>${headW(o.hair)}
      <path d="M-.03 -.855C-.075 -.845-.105 -.825-.11 -.775L-.1 -.5L-.108 -.03L.1 -.03L.096 -.5L.11 -.775C.105 -.825.075 -.845.03 -.855Z"/>
      ${o.hakama ? `<path d="M-.104 -.64L-.168 -.015L.168 -.015L.104 -.64Z" fill="${o.hakama}"/>` : `<rect x="-.104" y="-.67" width=".208" height=".1" fill="${o.obi || '#7a5a36'}"/>`}
      ${o.apron ? `<path d="M-.1 -.81Q0 -.765.1 -.81L.116 -.33Q0 -.305-.116 -.33Z" fill="${LIGHT}"/>` : ''}
      <path d="M-.028 -.852L.008 -.76L.03 -.852" fill="none" stroke="${LIGHT}" stroke-width=".01"/>${arms}
      <ellipse cx="-.04" cy="-.01" rx=".04" ry=".014"/><ellipse cx=".04" cy="-.01" rx=".04" ry=".014"/>`);
  }
  // 걸상에 앉은 기모노 사내(엉덩이가 (x, y)). talk: 손을 들어 이야기한다, 아니면 탁자에 팔을 얹는다
  function seated(o) {
    const c = o.color || INK;
    const arm = o.pose === 'talk'
      ? '<path d="M.07 -.4L.2 -.34L.2 -.24Q.15 -.25.1 -.3Z"/>' + ARM(c, 'M.07 -.4L.2 -.33L.27 -.44') + '<circle cx=".275" cy="-.45" r=".024"/>'
      : '<path d="M.07 -.4L.18 -.27L.16 -.18Q.11 -.2.08 -.28Z"/>' + ARM(c, 'M.07 -.4L.17 -.26L.3 -.24') + '<circle cx=".305" cy="-.24" r=".024"/>';
    return fig(o, `<g transform="translate(.01 .39)"><rect x="-.026" y="-.885" width=".052" height=".06"/><circle cy="-.915" r=".066"/>${HAIR[o.hair || 'mess']}</g>
      <path d="M-.04 -.462C-.09 -.452-.125 -.432-.13 -.382L-.125 .05L.17 .05L.17 .27L.26 .27L.26 -.04L.12 -.04L.12 -.382C.118 -.432.09 -.452.04 -.462Z"/>
      ${o.hakama ? `<path d="M-.126 -.13L-.126 .05L.17 .05L.17 .27L.262 .27L.262 -.045L.12 -.045L.12 -.13Z" fill="${o.hakama}"/>` : ''}
      <rect x="-.124" y="-.17" width=".246" height=".04" fill="${o.obi || '#5a4330'}"/><path d="M-.032 -.46L.01 -.36L.036 -.46" fill="none" stroke="${LIGHT}" stroke-width=".012"/>
      ${arm}<rect x=".16" y=".25" width=".13" height=".03"/>`);
  }
  // 다다미에 무릎 꿇고 앉은 사람(바닥 0, 오른쪽을 본다). woman 이면 여인 머리
  function seiza(o) {
    const c = o.color || INK, hand = o.hand || [0.25, -0.29];
    const head = o.woman ? `<g transform="translate(.01 .37)">${headW(o.hair)}</g>` : `<g transform="translate(.01 .37)"><circle cy="-.915" r=".066"/>${HAIR[o.hair || 'neat']}</g>`;
    return fig(o, `${head}<path d="M-.03 -.49C-.08 -.48-.115 -.46-.12 -.41L-.12 -.12L.12 -.12L.11 -.41C.105 -.46.08 -.48.03 -.49Z"/>
      <path d="M-.17 0C-.18 -.08-.15 -.15-.08 -.16L.22 -.155C.285 -.145.295 -.06.275 0Z"/>${ARM(c, `M.07 -.43L.14 -.31L${hand[0]} ${hand[1]}`)}<circle cx="${hand[0]}" cy="${hand[1]}" r=".024"/>${o.extra || ''}`);
  }
  // 손과 무릎으로 기는 사람(갈색 모직 셔츠, 감색 버선). 바닥 0, 단위는 선 키
  const crawl = (o) => `<g transform="translate(${o.x} ${o.y}) scale(${o.flip ? -o.h : o.h} ${o.h})" filter="url(#sb-cut)">
      <path d="M-.12 -.27L-.1 -.035L-.33 -.03" fill="none" stroke="#2e241e" stroke-width=".075" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-.37" cy="-.03" rx=".05" ry=".024" fill="${TABI}"/>
      <path d="M.27 -.36C.2 -.405-.06 -.39-.16 -.34C-.205 -.315-.2 -.24-.14 -.225L.24 -.245C.3 -.265.305 -.33.27 -.36Z" fill="${SHIRT}"/>
      <path d="M.23 -.3L.25 -.16L.31 -.03" fill="none" stroke="${SHIRT}" stroke-width=".055" stroke-linecap="round" stroke-linejoin="round"/><circle cx=".315" cy="-.03" r=".026" fill="${INK}"/>
      <rect x=".3" y="-.06" width=".1" height=".036" rx=".01" fill="#b9b8b0" transform="rotate(-8 .3 -.04)"/>
      <g fill="${INK}" transform="translate(.35 .55)"><circle cy="-.915" r=".066"/>${HAIR.mess}</g></g>`;

  // ───────── 옆얼굴 카메오(200×240 상자, 오른쪽을 본다) ─────────
  const COLLAR = `<path d="M66 200Q108 214 150 244M78 194Q118 208 162 240" fill="none" stroke="${LIGHT}" stroke-width="5"/>`;
  const SHIRTC = `<path d="M128 182L152 190L150 206L126 198Z" fill="${LIGHT}"/>`;
  const P = {
    t08_saburo: `<path d="${HEAD}"/><path d="M66 126C54 76 82 34 124 33C150 33 168 48 172 70L176 84L162 74L160 92L148 78L140 96L130 80L118 98L110 84L96 104C88 108 82 118 80 134Z"/>${COLLAR}
      <path d="M166 147L192 154" stroke="${LIGHT}" stroke-width="5" stroke-linecap="round"/><circle cx="193" cy="154" r="4" fill="#e0612a"/><path d="M194 146C202 130 186 120 196 100C200 92 194 84 196 76" fill="none" stroke="${LIGHT}" stroke-width="3" opacity=".75"/>`,
    t08_akechi: `<path d="${HEAD}"/><path d="M62 166C42 136 36 96 50 70C40 60 44 46 58 46C56 30 70 22 84 30C88 14 108 10 118 22C128 8 150 10 156 26C172 24 184 36 178 52C190 60 188 76 174 78C158 68 134 68 116 80C102 90 94 110 92 134L86 166Z"/>
      <path d="M150 62C162 72 168 84 162 98C158 84 150 76 138 70Z"/><path d="M46 96C34 104 32 120 40 132C40 118 44 108 52 102Z"/>${COLLAR}`,
    t08_endo: `<path d="${HEAD}"/><path d="M66 120C58 74 84 38 122 36C148 36 164 50 168 68C150 58 128 58 108 66C92 74 82 92 80 120Z"/><path d="M120 39L110 64" stroke="${LIGHT}" stroke-width="3"/>
      <path d="M156 131C164 133 172 133 177 130C174 137 164 138 156 135Z"/>${SHIRTC}`,
    t08_kitamura: `<path d="${HEAD}"/><path d="M66 112C60 70 86 40 122 38C146 38 160 50 164 64C146 58 120 58 100 66C86 74 78 90 76 112Z"/>
      <circle cx="152" cy="100" r="11" fill="none" stroke="${LIGHT}" stroke-width="3"/><path d="M141 100L104 98" stroke="${LIGHT}" stroke-width="2.5"/>${SHIRTC}`,
    t08_sugimoto: `<path d="${HEAD}"/><path d="M64 96C60 50 92 26 128 28C152 30 168 46 170 70L204 80C202 86 186 88 170 86L64 100Z"/><circle cx="122" cy="27" r="5"/>
      <path d="M128 184L150 192L148 204L126 196Z" fill="${LIGHT}"/>`,
    t08_chiyoko: `<path d="${HEAD}"/><path d="M60 140C48 80 80 32 126 32C152 34 168 52 166 76C144 66 112 70 96 88C86 100 82 118 82 140Z"/><circle cx="68" cy="76" r="26"/>
      <path d="M66 60L38 42L42 86Z" fill="${RED}"/><path d="M66 60L58 24L92 30Z" fill="${RED}"/><circle cx="66" cy="60" r="7" fill="${RED}"/>${COLLAR}`,
    t08_okimi: `<path d="${HEAD}"/><path d="M60 146C46 90 70 40 120 36C150 36 166 54 166 76C144 66 112 70 96 88C86 100 82 120 82 146Z"/>
      <ellipse cx="108" cy="28" rx="42" ry="22"/><ellipse cx="62" cy="114" rx="22" ry="34"/><path d="M80 46Q108 36 136 46" fill="none" stroke="${GOLD}" stroke-width="5"/>
      <path d="M62 204Q110 222 160 246L176 246Q120 214 66 192Z" fill="${LIGHT}"/>`,
  };
  function cam(cx, cy, key, name, lines, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = `sb-yn-c${key}${cx}`, bw = Math.max(200, name.length * 30 + 44);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LIGHT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - bw / 2}" y="${cy + ry + 22}" width="${bw}" height="44" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 53}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${PAPER}">${name}</text>
      ${[].concat(lines).map((l, i) => `<text x="${cx}" y="${cy + ry + 98 + i * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="23" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  const qmark = (x, y, r = 32) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><text x="${x}" y="${y + r * 0.44}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${r * 1.2}" fill="${PAPER}">?</text>`;
  const pen = (x, y, t, size = 34, c = RED) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${c}">${t}</text>`;
  const vtext = (x, y, t, size, c, bold) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Gowun Batang" ${bold ? 'font-weight="700"' : ''} font-size="${size}" fill="${c}">${[...t].map((ch, i) => `<tspan x="${x}" dy="${i ? size * 1.08 : 0}">${ch}</tspan>`).join('')}</text>`;
  const stars = (n, seed, y0, y1) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${Math.round(r() * 1600)}" cy="${Math.round(y0 + r() * (y1 - y0))}" r="${n1(1.4 + r() * 1.8)}" fill="#fff7dd" opacity="${n1(0.5 + r() * 0.5)}"/>`).join(''); };

  // ───────── 1. 도에이칸 겉모습(2층 목조, 유리 장지 창, 기와지붕) ─────────
  function geshuku() {
    const x0 = 250, x1 = 1350;
    const win2 = (wx, i) => {
      const lit = i !== 2 && i !== 6;
      return `<rect x="${wx}" y="448" width="104" height="108" fill="${lit ? WARM : '#3a4058'}"/>${lit ? `<circle cx="${wx + 52}" cy="502" r="86" fill="url(#sb-lamp)" opacity=".55"/>` : ''}
        ${i === 4 ? `<path d="M${wx} 448h104v108c-16-6-28-64-52-64s-36 58-52 64Z" fill="#c9a77a" opacity=".9"/>` : ''}
        ${i === 1 || i === 5 || i === 7 ? `<g fill="${INK}" opacity=".85"><circle cx="${wx + (i === 5 ? 38 : 60)}" cy="510" r="15"/><path d="M${wx + (i === 5 ? 12 : 34)} 556C${wx + (i === 5 ? 12 : 34)} 530 ${wx + (i === 5 ? 22 : 44)} 526 ${wx + (i === 5 ? 38 : 60)} 526S${wx + (i === 5 ? 64 : 86)} 530 ${wx + (i === 5 ? 64 : 86)} 556Z"/></g>` : ''}
        <g stroke="${INK}" stroke-width="2" opacity=".5"><path d="M${wx} 484h104M${wx} 520h104M${wx + 26} 448v108M${wx + 78} 448v108"/></g>
        <g stroke="${SUGI_D}" stroke-width="6" fill="none"><rect x="${wx}" y="448" width="104" height="108"/><path d="M${wx + 52} 448v108"/></g>`;
    };
    const tiles = Array.from({ length: 52 }, (_, i) => { const t = (i + 0.5) / 52; return `<path d="M${n1(330 + t * 940)} 332L${n1(222 + t * 1156)} 430" stroke="#22283a" stroke-width="3"/>`; }).join('');
    const eaveTiles = Array.from({ length: 60 }, (_, i) => { const t = (i + 0.5) / 60; return `<path d="M${n1(258 + t * 1084)} 596L${n1(226 + t * 1148)} 622" stroke="#22283a" stroke-width="2.5"/>`; }).join('');
    const lattice = (lx, w) => `<rect x="${lx}" y="648" width="${w}" height="92" fill="#d19a52"/><circle cx="${lx + w / 2}" cy="694" r="${w * 0.6}" fill="url(#sb-lamp)" opacity=".4"/>${Array.from({ length: Math.floor(w / 15) }, (_, k) => `<rect x="${lx + 4 + k * 15}" y="648" width="7" height="92" fill="${INK}"/>`).join('')}<rect x="${lx}" y="644" width="${w}" height="8" fill="#3b2a1c"/>`;
    return `<path d="M330 358L404 300L1196 300L1270 358Z" fill="#262b3d"/>
      <g filter="url(#sb-cut)"><rect x="${x0}" y="410" width="${x1 - x0}" height="190" fill="#5e4532"/>
        ${Array.from({ length: 8 }, (_, i) => `<path d="M${x0} ${424 + i * 24}H${x1}" stroke="#4a3626" stroke-width="3"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><path d="M218 432L330 328L1270 328L1382 432Z" fill="${ROOF}"/>${tiles}<rect x="316" y="318" width="968" height="16" rx="5" fill="#1d2234"/></g>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => win2(285 + i * 130, i)).join('')}
      <rect x="${x0}" y="572" width="${x1 - x0}" height="7" fill="#3b2a1c"/>${Array.from({ length: 56 }, (_, k) => `<rect x="${x0 + 6 + k * 19.6}" y="560" width="4" height="14" fill="#3b2a1c"/>`).join('')}
      <g filter="url(#sb-cut)"><rect x="${x0}" y="620" width="${x1 - x0}" height="150" fill="#4e3a2a"/><path d="M222 624L258 594L1342 594L1378 624Z" fill="${ROOF}"/>${eaveTiles}</g>
      ${lattice(292, 390)}${lattice(1002, 300)}
      <g filter="url(#sb-cut)"><path d="M706 616L800 562L894 616Z" fill="${ROOF}"/><rect x="700" y="612" width="200" height="10" fill="#1d2234"/></g>
      <rect x="742" y="640" width="116" height="130" fill="${WARM}"/><circle cx="800" cy="700" r="120" fill="url(#sb-lamp)" opacity=".6"/>
      <g stroke="${INK}" stroke-width="3" opacity=".7" fill="none"><path d="M800 640v130M742 684h116M742 728h116M771 640v130M829 640v130"/></g><rect x="738" y="636" width="124" height="134" fill="none" stroke="#3b2a1c" stroke-width="8"/>
      <g filter="url(#sb-cut)"><path d="M712 640v14" stroke="${INK}" stroke-width="3"/><rect x="694" y="652" width="36" height="8" fill="${INK}"/><ellipse cx="712" cy="684" rx="22" ry="27" fill="#f6d98f"/><rect x="694" y="708" width="36" height="8" fill="${INK}"/></g>
      <circle cx="712" cy="684" r="70" fill="url(#sb-lamp)" opacity=".7"/>
      <g filter="url(#sb-cut)"><rect x="878" y="630" width="60" height="140" fill="#d8bb8a" stroke="#3b2a1c" stroke-width="4"/></g>${vtext(908, 664, '도에이칸', 28, INK, true)}`;
  }
  const sakura = (x, y, s, seed) => {
    const r = rnd(seed); let b = '';
    for (let i = 0; i < 22; i++) b += `<circle cx="${n1(x + (r() - 0.5) * 300 * s)}" cy="${n1(y - 40 * s + (r() - 0.5) * 170 * s)}" r="${n1((30 + r() * 34) * s)}" fill="${i % 3 ? '#d9a7b0' : '#ecc9cd'}"/>`;
    return `<g filter="url(#sb-cut)"><path d="M${x - 14} 780L${x - 8} ${y + 60}L${x - 70} ${y - 10}L${x - 60} ${y - 18}L${x} ${y + 30}L${x + 40} ${y - 30}L${x + 50} ${y - 22}L${x + 10} ${y + 60}L${x + 16} 780Z" fill="#2a2026"/>${b}</g>`;
  };
  const petals = (n, seed, x0, x1, y0, y1) => { const r = rnd(seed); return Array.from({ length: n }, (_, i) => { const x = n1(x0 + r() * (x1 - x0)), y = n1(y0 + r() * (y1 - y0)); return `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${i % 2 ? '#ecc9cd' : '#d9a7b0'}" transform="rotate(${Math.round(r() * 180)} ${x} ${y})"/>`; }).join(''); };
  const fence = (x, w) => `<g filter="url(#sb-cut)"><rect x="${x}" y="652" width="${w}" height="118" fill="#3b2c20"/>${Array.from({ length: Math.floor(w / 22) }, (_, k) => `<path d="M${x + 11 + k * 22} 652v118" stroke="#2a1f16" stroke-width="3"/>`).join('')}<rect x="${x - 6}" y="642" width="${w + 12}" height="14" fill="#2a1f16"/></g>`;
  const pole = (x, top) => `<g filter="url(#sb-cut)" fill="#1d1a1c"><rect x="${x - 9}" y="${top}" width="18" height="${790 - top}"/><rect x="${x - 70}" y="${top + 24}" width="140" height="10"/><rect x="${x - 54}" y="${top + 58}" width="108" height="9"/>
      ${[-60, -30, 30, 60].map((d) => `<circle cx="${x + d}" cy="${top + 20}" r="6" fill="#d9d4c6"/>`).join('')}</g>`;

  // ───────── 4. 카페 ─────────
  function cafe() {
    const checker = Array.from({ length: 40 }, (_, i) => { const row = Math.floor(i / 20), col = i % 20; return `<rect x="${col * 80}" y="${770 + row * 65}" width="80" height="65" fill="${(row + col) % 2 ? '#e2d6bb' : '#2a2018'}"/>`; }).join('');
    const chair = (x, flip) => `<g transform="translate(${x} 0) scale(${flip ? -1 : 1} 1)" fill="none" stroke="#24170f" stroke-width="9" stroke-linecap="round" filter="url(#sb-cut)"><path d="M-40 660h90M-34 664L-44 768M44 664L52 768M-6 664L0 768"/><path d="M-40 660C-60 600 -64 520 -40 490C-20 470 -8 500 -14 540L-26 660"/></g>`;
    const blossom = (x, y) => `<g fill="${PAPER}">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${n1(x + Math.cos(a * Math.PI / 180) * 11)}" cy="${n1(y + Math.sin(a * Math.PI / 180) * 11)}" r="9"/>`).join('')}<circle cx="${x}" cy="${y}" r="5" fill="${GOLD}"/></g>`;
    return `<rect width="1600" height="900" fill="#5a3e2c"/><rect y="560" width="1600" height="210" fill="#3b2a1c"/>${Array.from({ length: 16 }, (_, k) => `<rect x="${k * 100 + 8}" y="580" width="84" height="170" fill="none" stroke="#2c1f15" stroke-width="5"/>`).join('')}<rect y="552" width="1600" height="12" fill="#2c1f15"/>${checker}
      <g filter="url(#sb-cut)"><path d="M140 560V320C140 240 200 210 270 210S400 240 400 320V560Z" fill="#2c1f15"/></g>
      <path d="M160 544V322C160 258 210 232 270 232S380 258 380 322V544Z" fill="#16203a"/><circle cx="330" cy="300" r="5" fill="#fff7dd"/><circle cx="210" cy="280" r="3" fill="#fff7dd"/>
      <path d="M160 470L210 440L250 452L300 420L380 448V544H160Z" fill="#0d1322"/><circle cx="240" cy="470" r="40" fill="url(#sb-lamp)" opacity=".5"/>
      <path d="M270 232V544M160 390H380" stroke="#2c1f15" stroke-width="10"/>
      ${[620, 1120].map((x) => `<path d="M${x} 0V250" stroke="#24170f" stroke-width="4"/><circle cx="${x}" cy="300" r="280" fill="url(#sb-lamp)" opacity=".75"/><path d="M${x - 44} 290Q${x - 40} 250 ${x} 248Q${x + 40} 250 ${x + 44} 290Z" fill="#f6d98f" filter="url(#sb-cut)"/>`).join('')}
      <path d="M680 98V150M920 98V150" stroke="#24170f" stroke-width="4"/>
      <g filter="url(#sb-cut)"><rect x="620" y="146" width="360" height="78" rx="6" fill="${PAPER}" stroke="${GOLD}" stroke-width="5"/></g>
      <text x="800" y="200" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="42" fill="${INK}">카페 시라우메</text>${blossom(600, 186)}${blossom(1000, 186)}
      <g filter="url(#sb-cut)"><rect x="1330" y="620" width="150" height="150" fill="#2c1f15"/><rect x="1395" y="560" width="14" height="64" fill="#24170f"/><path d="M1402 568L1300 430Q1330 400 1380 420L1412 562Z" fill="#b08d4a"/><ellipse cx="1338" cy="424" rx="48" ry="26" fill="#8a6a34" transform="rotate(-24 1338 424)"/></g>
      ${chair(560, false)}${chair(1090, true)}
      ${kimonoW({ x: 410, y: 790, h: 330, apron: true, pose: 'tray', obi: '#8e3a2a' })}
      ${seated({ x: 580, y: 660, h: 330, hair: 'mess' })}
      ${seated({ x: 1068, y: 660, h: 340, hair: 'shag', pose: 'talk', flip: true, hakama: '#2e2a36' })}
      <g filter="url(#sb-cut)"><ellipse cx="826" cy="640" rx="200" ry="24" fill="#efe9dc"/><rect x="814" y="660" width="24" height="96" fill="#24170f"/><ellipse cx="826" cy="762" rx="70" ry="12" fill="#24170f"/></g>
      ${[[744, 620], [906, 620]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 12}" rx="30" ry="6" fill="#f6f1e6" stroke="#b9b1a0" stroke-width="2"/><path d="M${x - 18} ${y - 14}h36l-4 24h-28Z" fill="#f6f1e6" stroke="#b9b1a0" stroke-width="2"/><path d="M${x + 16} ${y - 8}q12 2 6 12" fill="none" stroke="#b9b1a0" stroke-width="3"/>
        <path d="M${x - 4} ${y - 22}c-10-14 10-22 0-38M${x + 8} ${y - 24}c-8-12 10-20 2-34" fill="none" stroke="${PAPER}" stroke-width="3" opacity=".7"/>`).join('')}
      <g filter="url(#sb-cut)"><path d="M800 290h270a26 26 0 0 1 26 26v84a26 26 0 0 1 -26 26h-30l14 34-48-34h-206a26 26 0 0 1 -26 -26v-84a26 26 0 0 1 26 -26z" fill="${PAPER}"/></g>
      <g transform="translate(860 358)"><circle r="30" fill="none" stroke="${INK}" stroke-width="8"/><path d="M21 21L44 44" stroke="${INK}" stroke-width="11" stroke-linecap="round"/></g>
      ${[[948, 386, -20], [966, 346, -20], [998, 372, -20], [1016, 332, -20]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})" fill="#5a4330"><ellipse rx="9" ry="15"/><ellipse cy="21" rx="7" ry="7"/></g>`).join('')}
      <text x="1068" y="386" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="58" fill="${RED}">?</text>`;
  }

  // ───────── 5. 사부로의 방 단면(왼쪽 창·책장·책상, 오른쪽 한 간 벽장) ─────────
  function closetRoom() {
    const futon = [0, 1, 2, 3].map((k) => `<rect x="1012" y="${567 - k * 14}" width="420" height="14" rx="5" fill="${k % 2 ? '#7a3a2c' : '#2d3a55'}"/><path d="M1020 ${574 - k * 14}h404" stroke="${k % 2 ? '#a65a44' : '#5a6a8a'}" stroke-width="2" stroke-dasharray="${k % 2 ? '22 10' : '6 8'}"/>`).join('');
    return `<rect width="1600" height="900" fill="url(#sb-dawn)"/>
      <g filter="url(#sb-cut)"><path d="M40 190L800 70L1560 190Z" fill="${ROOF}"/></g>${Array.from({ length: 40 }, (_, i) => { const t = (i + 0.5) / 40; const x = 40 + t * 1520; const y = x < 800 ? 190 - (x - 40) / 760 * 120 : 70 + (x - 800) / 760 * 120; return `<path d="M${n1(x)} ${n1(y)}V190" stroke="#22283a" stroke-width="3"/>`; }).join('')}
      <rect x="40" y="186" width="1520" height="120" fill="#22190f"/>
      ${[[200, 196], [520, 196], [880, 196], [1240, 196]].map(([x, y]) => `<path d="M${x} ${y}l-30 108" stroke="${DAY}" stroke-width="3" opacity=".55"/><ellipse cx="${x - 30}" cy="${y + 108}" rx="10" ry="3" fill="${DAY}" opacity=".8"/>`).join('')}
      <g fill="#3a2a1e"><circle cx="300" cy="250" r="26"/><circle cx="700" cy="250" r="26"/><circle cx="1100" cy="250" r="26"/><circle cx="1500" cy="250" r="26"/></g>
      <rect x="140" y="300" width="1320" height="470" fill="${SUNA}"/>
      <rect x="140" y="300" width="1320" height="14" fill="#cda97a"/>${Array.from({ length: 22 }, (_, k) => `<rect x="${150 + k * 60}" y="314" width="8" height="8" fill="${SUGI_D}"/>`).join('')}
      <rect x="140" y="376" width="860" height="14" fill="${SUGI_D}"/>
      <rect x="300" y="420" width="310" height="220" fill="#d6e4ea"/><path d="M300 576L330 546H420L450 576ZM440 560L480 524H580L610 548V640H440ZM300 640V590H470V640Z" fill="#7d8aa0"/><path d="M300 470Q450 500 610 462" stroke="#3a4058" stroke-width="2" fill="none"/>
      <g stroke="${SUGI}" stroke-width="8" fill="none"><rect x="300" y="420" width="310" height="220"/><path d="M455 420v220"/></g><g stroke="${SUGI_D}" stroke-width="2.5" opacity=".7"><path d="M300 493h310M300 566h310M377 420v220M532 420v220"/></g>
      <path d="M300 414h46c6 60-4 150 6 232h-52Z" fill="#e6dcc0" filter="url(#sb-cut)"/><rect x="290" y="408" width="330" height="8" fill="#3b2a1c"/>
      <rect x="300" y="420" width="310" height="220" fill="${DAY}" opacity=".18"/>
      <g filter="url(#sb-cut)"><rect x="160" y="560" width="110" height="210" fill="#6b4a2e"/>${[0, 1, 2].map((r) => `<rect x="168" y="${572 + r * 66}" width="94" height="56" fill="#3b2a1c"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${172 + k * 18}" y="${578 + r * 66 + (k % 2) * 6}" width="14" height="${50 - (k % 2) * 6}" fill="${['#8e3a2a', '#c9a24f', '#2d3a55', '#efe4cc', '#5a6a4a'][(k + r) % 5]}"/>`).join('')}`).join('')}</g>
      <g filter="url(#sb-cut)"><rect x="640" y="700" width="200" height="14" fill="#8a6440"/><rect x="650" y="714" width="12" height="56" fill="#6b4a2e"/><rect x="818" y="714" width="12" height="56" fill="#6b4a2e"/>
        <rect x="660" y="684" width="70" height="16" fill="#2d3a55"/><rect x="666" y="670" width="60" height="14" fill="#8e3a2a"/><path d="M770 700v-20h16v20Z" fill="${INK}"/><ellipse cx="810" cy="696" rx="18" ry="5" fill="#d9d4c6"/></g>
      <path d="M806 690c-10-14 8-22-2-40" fill="none" stroke="#efe4cc" stroke-width="3" opacity=".7"/>
      <g filter="url(#sb-cut)"><path d="M880 770V716Q880 700 900 700H980Q1000 700 1000 716V770Z" fill="#5a4330"/></g>
      <rect x="1000" y="390" width="440" height="380" fill="#d4b257"/><rect x="1000" y="390" width="440" height="14" fill="#efebe1"/>
      <rect x="996" y="576" width="448" height="18" fill="#8a6440"/>
      <g filter="url(#sb-cut)"><rect x="1050" y="692" width="200" height="78" rx="6" fill="#b49862"/><path d="M1100 692v78M1200 692v78M1050 730h200" stroke="#3a3a52" stroke-width="5"/></g>
      ${futon}<rect x="1340" y="504" width="66" height="22" rx="11" fill="${PAPER}" filter="url(#sb-cut)"/>
      ${kimono({ x: 1110, y: 497, h: 290, rot: 90, flip: true, hair: 'mess' })}
      <path d="M1333 465L1344 432L1370 404" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" filter="url(#sb-cut)"/>
      <path d="M1362 481l12-14" stroke="${LIGHT}" stroke-width="4"/><path d="M1372 456C1360 440 1300 446 1280 420C1260 398 1200 410 1170 396" fill="none" stroke="#efe4cc" stroke-width="5" opacity=".5"/>
      <rect x="1000" y="300" width="440" height="90" fill="#1a130d"/>
      <path d="M1000 300h440" stroke="#cda97a" stroke-width="6"/>
      ${[1010, 1120, 1230].map((x) => `<rect x="${x}" y="386" width="106" height="12" fill="#efebe1"/>${[x + 10, x + 96].map((nx) => `<circle cx="${nx}" cy="392" r="3" fill="#5a4330"/>`).join('')}`).join('')}
      <rect x="1342" y="386" width="98" height="12" fill="#efebe1" transform="rotate(-13 1342 392)"/><path d="M1344 398L1440 398L1438 375Z" fill="#ffe8b0" opacity=".25"/>
      <g filter="url(#sb-cut)"><circle cx="1374" cy="350" r="24" fill="${STONE}"/><ellipse cx="1366" cy="342" rx="9" ry="6" fill="#9a988f"/></g>
      <path d="M1410 340a40 40 0 0 0 -30 -26M1416 352a54 54 0 0 0 -40 -38" fill="none" stroke="${PAPER}" stroke-width="3" opacity=".7"/>
      ${pen(1170, 362, '데구루루…', 46, PAPER)}
      <g filter="url(#sb-cut)"><rect x="990" y="376" width="16" height="396" fill="#2a2420"/><rect x="1004" y="400" width="80" height="370" fill="#e4d9bd" stroke="#2a2420" stroke-width="6"/><ellipse cx="1070" cy="590" rx="6" ry="14" fill="#86693a"/></g>
      <rect x="140" y="770" width="1320" height="22" fill="${TATAMI}"/><rect x="140" y="768" width="1320" height="5" fill="${HERI}"/><rect y="792" width="1600" height="108" fill="#1c1612"/>
      <rect x="132" y="300" width="16" height="470" fill="${SUGI_D}"/><rect x="1452" y="300" width="16" height="470" fill="${SUGI_D}"/>`;
  }

  // ───────── 6. 천장 위(낮): 뱀 같은 마룻대, 갈비뼈 같은 들보, 종유동 같은 막대, 탐조등 같은 빛줄기 ─────────
  function atticDay() {
    const VX = 800, VY = 430, F = 0.12;
    const P2 = (x, y, f) => [n1(VX + (x - VX) * f), n1(VY + (y - VY) * f)];
    const pt = (a) => a.join(' ');
    const depth = Array.from({ length: 11 }, (_, k) => 1 / (1 + 0.62 * k)).filter((f) => f > F);
    const r = rnd(41);
    let ribs = '', rods = '', beams = '', seams = '';
    depth.forEach((f, k) => {
      const eL = P2(-120, 760, f), eR = P2(1720, 760, f), top = P2(800, 60, f), cL = P2(230, 340, f), cR = P2(1370, 340, f), fy = VY + (890 - VY) * f;
      if (k > 0) ribs += `<path d="M${pt(eL)}Q${pt(cL)} ${pt(top)}Q${pt(cR)} ${pt(eR)}" fill="none" stroke="#6e5034" stroke-width="${n1(34 * f + 3)}" stroke-linecap="round"/>`;
      seams += `<path d="M${pt(P2(-120, 890, f))}L${pt(P2(1720, 890, f))}" stroke="#7a5a3a" stroke-width="${n1(9 * f + 1)}"/>`;
      if (k > 0) for (let j = 0; j < 4; j++) {
        const u = 0.18 + r() * 0.6, left = j % 2 === 0;
        const a = left ? eL : eR, x = n1(a[0] + (top[0] - a[0]) * u), y = n1(a[1] + (top[1] - a[1]) * u);
        rods += `<path d="M${x} ${y}V${n1(fy)}" stroke="#5e4430" stroke-width="${n1(8 * f + 1.5)}"/>`;
      }
    });
    for (let i = 0; i <= 20; i++) { const x = -120 + i * 92; seams += `<path d="M${x} 890L${pt(P2(x, 890, F))}" stroke="#8a6a44" stroke-width="2" opacity=".6"/>`; }
    // 뱀 같은 마룻대
    const L = [], R2 = [];
    for (let i = 0; i <= 30; i++) {
      const t = 0.03 + (i / 30) * 0.97, f = 1 / (1 + 7 * t), w = 90 * f;
      const [cx, cy] = P2(800 + 110 * Math.sin(t * 11), 60 + 40 * Math.cos(t * 8), f);
      L.push(`${n1(cx - w / 2)} ${cy}`); R2.unshift(`${n1(cx + w / 2)} ${cy}`);
    }
    const ridge = `<path d="M${L.join('L')}L${R2.join('L')}Z" fill="#8a6a44" filter="url(#sb-cut)"/>`;
    // 탐조등 같은 빛줄기
    for (let i = 0; i < 9; i++) {
      const f = 0.25 + r() * 0.7, left = i % 2 === 0, u = 0.3 + r() * 0.5;
      const a = left ? P2(-120, 760, f) : P2(1720, 760, f), top = P2(800, 60, f);
      const sx = n1(a[0] + (top[0] - a[0]) * u), sy = n1(a[1] + (top[1] - a[1]) * u), fy = n1(VY + (890 - VY) * f), ex = n1(sx + (left ? 1 : -1) * 70 * f);
      beams += `<path d="M${sx} ${sy}L${ex} ${fy}" stroke="${DAY}" stroke-width="${n1(14 * f + 2)}" opacity=".16"/><path d="M${sx} ${sy}L${ex} ${fy}" stroke="${DAY}" stroke-width="${n1(3 * f + 1.2)}" opacity=".85"/><ellipse cx="${ex}" cy="${fy}" rx="${n1(26 * f + 3)}" ry="${n1(8 * f + 1)}" fill="${DAY}" opacity=".9"/><circle cx="${sx}" cy="${sy}" r="${n1(5 * f + 2)}" fill="#fffbe8"/>`;
    }
    const wire = (x0, c) => `<path d="M${x0} 900L${pt(P2(x0, 890, 0.2))}" stroke="${c}" stroke-width="5"/>${[0.95, 0.7, 0.5, 0.36, 0.27].map((f) => { const [x, y] = P2(x0, 890, f); return `<circle cx="${x}" cy="${n1(y - 4 * f)}" r="${n1(9 * f + 2)}" fill="#f1eee6"/>`; }).join('')}`;
    return `<rect width="1600" height="900" fill="#120c08"/>
      <linearGradient id="sb-yn-floor" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="0" y2="${VY}"><stop offset="0" stop-color="#d2b07c"/><stop offset=".7" stroke-opacity="1" stop-color="#7a5c3c"/><stop offset="1" stop-color="#3a2a1c"/></linearGradient>
      <linearGradient id="sb-yn-roofd" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${VY}"><stop offset="0" stop-color="#3e2c1c"/><stop offset="1" stop-color="#1e150e"/></linearGradient>
      <path d="M800 40L-120 760L${pt(P2(-120, 760, F))}L${pt(P2(800, 40, F))}Z" fill="url(#sb-yn-roofd)"/><path d="M800 40L1720 760L${pt(P2(1720, 760, F))}L${pt(P2(800, 40, F))}Z" fill="url(#sb-yn-roofd)"/>
      <path d="M-120 890L1720 890L${pt(P2(1720, 890, F))}L${pt(P2(-120, 890, F))}Z" fill="url(#sb-yn-floor)"/><path d="M-120 760L-120 890L${pt(P2(-120, 890, F))}L${pt(P2(-120, 760, F))}Z" fill="#2a1d13"/><path d="M1720 760L1720 890L${pt(P2(1720, 890, F))}L${pt(P2(1720, 760, F))}Z" fill="#2a1d13"/>
      <circle cx="${VX}" cy="${VY + 30}" r="60" fill="#0a0604" opacity=".7"/>
      ${seams}${wire(160, '#1b1512')}${wire(200, '#1b1512')}${rods}${ribs}${ridge}${beams}
      <path d="M440 900L470 806L690 806L720 900Z" fill="#070503"/><path d="M470 806L690 806L700 836L460 836Z" fill="#ffe8b0" opacity=".12"/>
      <g filter="url(#sb-cut)"><path d="M742 880L752 812L900 800L918 866Z" fill="${BOARD}"/><path d="M752 812L900 800" stroke="#8a6a44" stroke-width="3"/><ellipse cx="968" cy="846" rx="40" ry="26" fill="${STONE}"/><ellipse cx="958" cy="838" rx="14" ry="8" fill="#9a988f"/></g>
      <g fill="${INK}" filter="url(#sb-cut)"><path d="M470 900C474 836 506 806 548 800L612 800C654 806 686 836 690 900Z"/><rect x="562" y="770" width="36" height="40"/><circle cx="580" cy="742" r="46"/>
        <path d="M534 742Q530 690 580 688Q632 690 630 744L622 728L612 742L600 722L588 738L574 718L560 736L548 720Z"/>
        <path d="M512 830L470 818L440 812" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M648 830L690 818L716 812" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/></g>`;
  }

  // ───────── 7. 밤의 단면: 위는 캄캄한 천장 위, 아래는 불 켜진 방 셋 ─────────
  function nightSection() {
    const room = (x0, x1, lamp, inner) => `<rect x="${x0}" y="432" width="${x1 - x0}" height="368" fill="#a8946c"/><circle cx="${lamp}" cy="560" r="260" fill="url(#sb-lamp)" opacity=".75"/>
      <rect x="${x0}" y="500" width="${x1 - x0}" height="10" fill="#5e4430"/>${inner}
      <path d="M${lamp} 432V520" stroke="${INK}" stroke-width="3"/><path d="M${lamp - 30} 542L${lamp - 12} 520H${lamp + 12}L${lamp + 30} 542Z" fill="#efeee6"/><circle cx="${lamp}" cy="546" r="9" fill="#fff4d6"/>`;
    const r = rnd(83);
    let slits = '';
    for (let i = 0; i < 26; i++) { const x = Math.round(140 + r() * 1330), len = Math.round(18 + r() * 50); slits += `<path d="M${x} 421v-${len}" stroke="${SLIT}" stroke-width="2" opacity="${n1(0.35 + r() * 0.45)}"/><path d="M${x - 5} 421h10" stroke="#fff4d6" stroke-width="2.5"/>`; }
    const lens = `<clipPath id="sb-yn-peek"><circle cx="1370" cy="282" r="100"/></clipPath>
      <g clip-path="url(#sb-yn-peek)"><rect x="1260" y="170" width="230" height="230" fill="${TATAMI}"/>${Array.from({ length: 24 }, (_, k) => `<path d="M1260 ${176 + k * 9.5}h230" stroke="#8f8a58" stroke-width="2" opacity=".45"/>`).join('')}
        <path d="M1260 232H1490M1300 232V400M1440 232V400" stroke="${HERI}" stroke-width="9"/>
        <circle cx="1370" cy="282" r="110" fill="url(#sb-lamp)" opacity=".45"/>
        <rect x="1312" y="196" width="116" height="58" fill="#7a5a36"/><rect x="1324" y="204" width="44" height="40" fill="${LIGHT}" transform="rotate(-6 1346 224)"/><rect x="1384" y="206" width="30" height="36" fill="#e3a3b0"/>
        <rect x="1326" y="300" width="88" height="80" rx="6" fill="#7a3a2c"/>
        <path d="M1322 316L1338 262M1418 316L1400 262" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
        <ellipse cx="1370" cy="322" rx="54" ry="26" fill="${INK}"/><circle cx="1370" cy="314" r="25" fill="${INK}"/><path d="M1370 306a8 8 0 1 1 -6 10" fill="none" stroke="#5a4c40" stroke-width="3"/></g>
      <circle cx="1370" cy="282" r="104" fill="none" stroke="${GOLD}" stroke-width="12" filter="url(#sb-cut)"/><path d="M1446 210L1500 160" stroke="#5a3a1c" stroke-width="20" stroke-linecap="round" filter="url(#sb-cut)"/>
      <path d="M1318 420L1338 384" stroke="${SLIT}" stroke-width="3" stroke-dasharray="6 6"/>`;
    return `<rect width="1600" height="900" fill="#0b0a0e"/><rect width="1600" height="132" fill="url(#sb-night)"/>${stars(14, 9, 20, 110)}
      <rect y="118" width="1600" height="34" fill="${ROOF}"/>${Array.from({ length: 54 }, (_, k) => `<path d="M${k * 30} 118v34" stroke="#1d2234" stroke-width="3"/>`).join('')}
      <rect y="150" width="1600" height="272" fill="#14100f"/>
      <path d="M0 162C260 148 520 184 800 166S1320 150 1600 170V196C1320 176 1060 196 800 192S260 178 0 188Z" fill="#3a2a1e"/>
      ${[110, 370, 1000, 1240, 1520].map((x) => `<rect x="${x - 8}" y="190" width="16" height="140" fill="#2e2219"/><circle cx="${x}" cy="340" r="27" fill="#3a2a1e"/><circle cx="${x}" cy="340" r="15" fill="none" stroke="#2a1d14" stroke-width="3"/>`).join('')}
      ${Array.from({ length: 34 }, (_, k) => `<rect x="${12 + k * 47}" y="${k % 3 ? 344 : 200}" width="5" height="${k % 3 ? 70 : 214}" fill="#261c15"/>`).join('')}
      <rect y="420" width="1600" height="12" fill="#5a4430"/>
      <path d="M852 421L868 421L906 210L812 210Z" fill="${SLIT}" opacity=".2"/><ellipse cx="860" cy="421" rx="16" ry="5" fill="#fff4d6"/>
      ${slits}
      <circle cx="560" cy="350" r="230" fill="url(#sb-lamp)" opacity=".38"/>
      <path d="M622 404L790 370L812 420L640 420Z" fill="${DAY}" opacity=".3"/>
      ${crawl({ x: 520, y: 420, h: 300 })}
      ${lens}
      <rect y="432" width="1600" height="368" fill="#1a1410"/>
      ${room(130, 565, 350, `<g filter="url(#sb-cut)"><rect x="340" y="744" width="140" height="10" fill="#6b4a2e"/><rect x="348" y="754" width="10" height="46" fill="#5a4330"/><rect x="462" y="754" width="10" height="46" fill="#5a4330"/><rect x="160" y="766" width="70" height="34" rx="4" fill="#3b2a1c"/></g>
        ${seiza({ x: 270, y: 800, h: 300, hair: 'neat', hand: [0.27, -0.33] })}<rect x="342" y="690" width="38" height="28" fill="${LIGHT}" transform="rotate(-12 361 704)" filter="url(#sb-cut)"/>`)}
      ${room(585, 1020, 800, `<g filter="url(#sb-cut)" stroke="#3b2a1c" stroke-width="7" fill="none"><path d="M640 800L668 620M716 800L690 620M678 800L680 640"/></g><rect x="636" y="610" width="84" height="66" fill="${LIGHT}" filter="url(#sb-cut)"/><circle cx="660" cy="636" r="10" fill="#8e3a2a"/><circle cx="690" cy="650" r="12" fill="#5a6a4a"/>
        ${[0, 1, 2, 3, 4].map((k) => `<rect x="${770 + k * 14}" y="786" width="34" height="12" fill="${k === 3 ? '#cbb8e0' : LIGHT}" transform="rotate(${-20 + k * 10} ${787 + k * 14} 792)"/>`).join('')}
        ${seiza({ x: 900, y: 800, h: 290, woman: true, hair: 'ribbon', flip: true, hand: [0.26, -0.24] })}`)}
      ${room(1040, 1475, 1255, `<g filter="url(#sb-cut)"><rect x="1262" y="762" width="96" height="16" fill="#8e3a2a"/><rect x="1270" y="778" width="12" height="22" fill="#6b2a1e"/><rect x="1338" y="778" width="12" height="22" fill="#6b2a1e"/><ellipse cx="1290" cy="758" rx="16" ry="6" fill="#efe4cc"/><ellipse cx="1326" cy="758" rx="14" ry="5" fill="#efe4cc"/></g>
        ${seiza({ x: 1170, y: 800, h: 300, hair: 'neat', hand: [0.26, -0.36] })}<rect x="1236" y="676" width="34" height="24" fill="#e3a3b0" transform="rotate(10 1253 688)" filter="url(#sb-cut)"/>`)}
      ${[110, 565, 1020, 1475].map((x) => `<rect x="${x}" y="432" width="20" height="368" fill="${SUGI_D}"/>`).join('')}
      <rect x="0" y="800" width="1600" height="20" fill="${TATAMI}"/><rect y="798" width="1600" height="4" fill="${HERI}"/><rect y="820" width="1600" height="80" fill="#120d0a"/>`;
  }

  // ───────── 8. 남은 것들: 확대경 셋 ─────────
  function clues() {
    const spots = [[330, 430], [800, 430], [1270, 430]];
    const arrow = (x, y) => {
      const d = [0.98, -0.196], p = [0.196, 0.98], T = [x - 140, y + 40], H = [x + 110, y - 10];
      const at = (b, k, s) => [n1(b[0] + d[0] * k + p[0] * s), n1(b[1] + d[1] * k + p[1] * s)];
      const ticks = [0, 1, 2].map((k) => { const a = at(T, 14 + k * 24, -26), b = at(T, 14 + k * 24, 26); return `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`; }).join('');
      const h1 = at(H, -60, -34), h2 = at(H, -60, 34);
      return `<g stroke="#f4f1e8" stroke-width="12" stroke-linecap="round" fill="none" opacity=".92"><path d="M${T[0]} ${T[1]}L${H[0]} ${H[1]}"/><path d="M${h1[0]} ${h1[1]}L${H[0]} ${H[1]}L${h2[0]} ${h2[1]}"/>${ticks}</g>`;
    };
    const inner = [
      (x, y) => `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${TIN}"/>${Array.from({ length: 17 }, (_, k) => `<rect x="${x - 200 + k * 24}" y="${y - 200}" width="12" height="400" fill="${k % 2 ? '#5c5a55' : '#7d7b74'}"/>`).join('')}
        ${[[-150, 0.5], [-40, 0.35], [90, 0.45], [160, 0.3]].map(([dx, o]) => `<path d="M${x + dx} ${y - 200}c6 80-8 140 4 220v-220Z" fill="${RUST}" opacity="${o}"/><rect x="${x + dx - 6}" y="${y - 200}" width="14" height="${120 + dx % 60}" fill="${RUST}" opacity="${o}"/>`).join('')}${arrow(x, y)}`,
      (x, y) => `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="url(#sb-boards)"/>
        <g transform="rotate(-6 ${x} ${y})"><rect x="${x - 150}" y="${y - 118}" width="300" height="236" fill="#f3ead3" filter="url(#sb-cut)"/><path d="M${x} ${y - 118}v236" stroke="#d8ccb0" stroke-width="3"/>
          <g font-family="Gowun Batang" font-weight="700" font-size="42" fill="${INK}" text-anchor="middle"><text x="${x}" y="${y - 36}">33 · 15 · 44</text><text x="${x}" y="${y + 20}">44 · 7 · 12</text><text x="${x}" y="${y + 76}">33 · 2 · 47</text></g>
          <text x="${x + 96}" y="${y - 84}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${RED}">이로하</text></g>`,
      (x, y) => `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#1e150e"/>
        ${[0, 1, 2, 3].map((k) => `<rect x="${x - 186 + k * 94}" y="${y - 200}" width="88" height="400" fill="${BOARD}"/><path d="M${x - 170 + k * 94} ${y - 200}c10 120-8 260 6 400M${x - 130 + k * 94} ${y - 200}c-8 140 10 250-4 400" stroke="#ab8658" stroke-width="2" fill="none"/>
          ${k < 3 ? [-150, -110, 110, 150].map((dy) => `<circle cx="${x - 172 + k * 94}" cy="${y + dy}" r="5" fill="#3a2a1e"/><circle cx="${x - 112 + k * 94}" cy="${y + dy}" r="5" fill="#3a2a1e"/>`).join('') : ''}`).join('')}
        <path d="M${x + 96} ${y - 200}v400" stroke="${SLIT}" stroke-width="4" opacity=".8"/>
        <ellipse cx="${x + 140}" cy="${y + 14}" rx="64" ry="20" fill="none" stroke="#efebe1" stroke-width="5" opacity=".6"/>
        <g filter="url(#sb-cut)"><ellipse cx="${x + 138}" cy="${y - 6}" rx="52" ry="44" fill="${STONE}"/><ellipse cx="${x + 124}" cy="${y - 22}" rx="18" ry="11" fill="#9a988f"/></g>`,
    ];
    return `<rect width="1600" height="900" fill="#e6d9bd"/>
      ${spots.map(([x, y], i) => `<g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
        <clipPath id="sb-yn-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath><g clip-path="url(#sb-yn-lens${i})">${inner[i](x, y)}</g>`).join('')}
      <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="330" y="722">꼬리에 금 셋, 분필 화살표</text><text x="800" y="722">숫자만 적힌 쪽지</text><text x="1270" y="722">못 없는 판 위의 돌덩이</text></g>`;
  }

  // ───────── 10. 아사쿠사 6구 뒷골목(1924년 가을밤) ─────────
  function asakusa() {
    const r = rnd(17);
    const bulbs = (x0, x1, y) => Array.from({ length: Math.floor((x1 - x0) / 24) }, (_, k) => `<circle cx="${x0 + 12 + k * 24}" cy="${y}" r="5" fill="${WARM}" opacity="${n1(0.6 + r() * 0.4)}"/>`).join('');
    const banner = (x, y, t) => `<g filter="url(#sb-cut)"><path d="M${x - 4} ${y - 20}V${y + t.length * 32 + 60}" stroke="#2a2020" stroke-width="6"/><rect x="${x}" y="${y}" width="46" height="${t.length * 32 + 30}" fill="${RED}"/></g>${vtext(x + 23, y + 38, t, 28, PAPER, true)}`;
    const tinWall = `<g filter="url(#sb-cut)"><path d="M0 270L470 330V900H0Z" fill="${TIN}"/></g>${Array.from({ length: 20 }, (_, k) => `<path d="M${k * 24 + 6} ${270 + k * 3}V900" stroke="${k % 2 ? '#5c5a55' : '#7d7b74'}" stroke-width="12"/>`).join('')}
      ${[[60, 0.45], [210, 0.3], [380, 0.4]].map(([x, o]) => `<path d="M${x} ${282 + x / 8}c8 120-6 260 6 400" stroke="${RUST}" stroke-width="16" opacity="${o}" fill="none"/>`).join('')}
      <g transform="rotate(-3 200 600)"><rect x="70" y="520" width="250" height="170" fill="#d8c9a3" filter="url(#sb-cut)"/><path d="M320 520L280 560L300 600L270 640L320 690Z" fill="${TIN}"/>
        <text x="186" y="572" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${RED}">여도적</text><text x="186" y="614" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="34" fill="${INK}">프로테아</text><text x="186" y="660" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">대활극</text></g>
      <g stroke="#f4f1e8" stroke-width="10" stroke-linecap="round" fill="none" opacity=".95"><path d="M110 430L420 410"/><path d="M380 386L420 410L382 436"/><path d="M128 410L130 452M154 408L156 450M180 406L182 448"/></g>`;
    return `<linearGradient id="sb-yn-6gu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1222"/><stop offset=".45" stroke-opacity="1" stop-color="#3a1e30"/><stop offset=".75" stop-color="#a04a34"/><stop offset="1" stop-color="#d8823e"/></linearGradient>
      <rect width="1600" height="900" fill="url(#sb-yn-6gu)"/>${stars(10, 31, 20, 160)}
      <g filter="url(#sb-cut)" fill="#1a1418"><path d="M470 600V520L560 500L700 520V600Z"/><path d="M760 600V250H1100L1140 230V600Z"/><path d="M1100 600V310L1260 280L1380 310V600Z"/><path d="M1360 600V350H1600V600Z"/></g>
      ${bulbs(770, 1130, 244)}${bulbs(1110, 1370, 304)}${bulbs(1370, 1600, 346)}
      <g filter="url(#sb-cut)"><rect x="820" y="276" width="260" height="70" rx="4" fill="${INK}" stroke="${GOLD}" stroke-width="4"/></g><text x="950" y="324" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="36" fill="${WARM}">6구 전기관</text>
      ${banner(1140, 330, '활동사진')}${banner(1310, 360, '대활극')}
      <rect y="590" width="1600" height="310" fill="#2c261e"/><circle cx="760" cy="520" r="340" fill="url(#sb-lamp)" opacity=".6"/>
      <g filter="url(#sb-cut)"><rect x="860" y="600" width="150" height="130" fill="#4a3c2c"/><path d="M846 604L935 566L1024 604Z" fill="#2a2420"/></g>
      <g stroke="#f4f1e8" stroke-width="5" stroke-linecap="round" fill="none" opacity=".9"><path d="M890 660L980 656M966 646L980 656L966 668M900 652v14M910 652v14M920 651v14"/></g>
      ${pole(780, 400)}<g filter="url(#sb-cut)"><path d="M760 452h40l10 18h-60Z" fill="#1d1a1c"/></g><circle cx="780" cy="474" r="12" fill="#fff4d6"/>
      <g filter="url(#sb-cut)" fill="#16120e"><rect x="1464" y="560" width="26" height="220"/>${[[1477, 520, 90], [1420, 560, 70], [1530, 560, 70], [1477, 470, 60]].map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}"/>`).join('')}</g>
      <g filter="url(#sb-cut)" fill="#2a1d14"><rect x="1110" y="730" width="210" height="16"/><rect x="1110" y="700" width="210" height="12"/><rect x="1122" y="746" width="12" height="40"/><rect x="1296" y="746" width="12" height="40"/></g>
      <rect x="1210" y="722" width="16" height="12" fill="#f3ead3"/><circle cx="1218" cy="728" r="24" fill="url(#sb-lamp)" opacity=".8"/>
      ${tinWall}
      ${kimono({ x: 610, y: 900, h: 470, hair: 'hunt', pose: 'raise', flip: true, obi: '#4a3626' })}
      <path d="M482 428l-10 -8" stroke="#f4f1e8" stroke-width="6" stroke-linecap="round"/>`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    { cap: '하숙집 벽장에서 자던 사부로가 눈을 떴다. 머리 위에서 천장판이 들썩였다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>${stars(16, 5, 30, 260)}
        <path d="M1240 160a44 44 0 1 0 30 78a36 36 0 1 1 -30 -78z" fill="#f3e6c4"/>
        <g filter="url(#sb-cut)" fill="#2e3550"><path d="M0 640V560L60 530L140 560V520L220 500L260 520V640Z"/><path d="M1340 640V540L1400 510L1470 540V500L1560 480L1600 500V640Z"/><path d="M1520 500V300h14v200ZM1500 300L1527 270L1554 300Z"/></g>
        ${geshuku()}
        <path d="M0 300Q700 350 1460 290M0 320Q720 370 1460 316" fill="none" stroke="#151215" stroke-width="2.5"/>
        ${fence(30, 210)}${fence(1360, 210)}${sakura(120, 470, 1, 3)}${pole(1460, 260)}
        <rect y="770" width="1600" height="130" fill="#2a221c"/><path d="M0 800H1600V900H0Z" fill="#352c24"/>${petals(24, 7, 0, 700, 560, 880)}
        ${kimonoW({ x: 470, y: 852, h: 200, obi: '#8e3a2a' })}${kimono({ x: 1180, y: 862, h: 230, hair: 'student', hakama: '#2e2a36', cape: true, flip: true })}`) },
    { cap: '뭐든 금세 싫증을 내는 사부로도 친구 아케치의 범죄 이야기는 즐겨 들었다.', people: [['고다 사부로', '쉽게 싫증을 내는 청년'], ['아케치 고고로', '범죄 이야기를 들려주는 친구']], svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${tie(630, 400, 970, 400, '카페 친구')}
        <path d="M1212 430Q1300 440 1388 462" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(1420, 470)}${pen(1420, 548, '무엇을 하는 사람일까?')}
        ${cam(500, 390, 't08_saburo', '고다 사부로', '무엇을 해도 재미가 없는 스물다섯', 1.15)}
        ${cam(1100, 390, 't08_akechi', '아케치 고고로', '실제 범죄 이야기를 들려준 사람', 1.15)}
        <g filter="url(#sb-cut)">${[['오락 백과전서', '#2d3a55', 0], ['탐정소설', '#8e3a2a', 8], ['범죄학', '#5a4330', -6]].map(([t, c, dx], i) => `<rect x="${110 + dx}" y="${780 - i * 52}" width="250" height="48" rx="4" fill="${c}"/><text x="${235 + dx}" y="${813 - i * 52}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">${t}</text>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="1250" y="742" width="230" height="78" rx="6" fill="${PAPER}" stroke="${RED}" stroke-width="4"/></g><text x="1365" y="792" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${RED}">카페 시라우메</text>
        <g filter="url(#sb-cut)"><ellipse cx="1160" cy="806" rx="48" ry="10" fill="#f6f1e6" stroke="#b9b1a0" stroke-width="2"/><path d="M1132 768h56l-6 34h-44Z" fill="#f6f1e6" stroke="#b9b1a0" stroke-width="2"/></g>`, '#e6d9bd') },
    { cap: '정원을 둘러싼 방에 누가 살았을까?', people: [['엔도', '말이 많은 옆방의 치과 조수'], ['기타무라', '엔도와 고향이 같은 회사원'], ['오키미', '아침상을 나르는 하녀'], ['스기모토와 지요코', '야구 선수와 미술 학생']], svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        <path d="M1150 318Q1250 196 1350 318" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(1250, 258, 30)}${pen(1250, 200, '복도의 소문은 참일까?')}
        ${tie(286, 410, 414, 410, '옆방')}
        ${cam(200, 410, 't08_endo', '엔도', ['치과 조수', '말이 많은 하숙인'], 0.8)}
        ${cam(500, 410, 't08_kitamura', '기타무라', ['엔도의 옆방', '고향이 같은 회사원'], 0.8)}
        ${cam(800, 410, 't08_okimi', '오키미', ['도에이칸의 하녀', '아침상을 날라 온다'], 0.8)}
        ${cam(1100, 410, 't08_sugimoto', '스기모토', ['대학 야구 선수', '여드름투성이 투수'], 0.8)}
        ${cam(1400, 410, 't08_chiyoko', '지요코', ['미술 학생', '2층의 단 한 사람의 여자'], 0.8)}
        <g filter="url(#sb-cut)"><rect x="610" y="694" width="380" height="146" fill="#8a6440"/></g><rect x="664" y="726" width="272" height="82" fill="#6f7c5a"/>
        <g stroke="#5a4330" stroke-width="3">${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${664 + k * 54.4} 694v32M${664 + k * 54.4} 808v32"/>`).join('')}<path d="M610 767h54M936 767h54"/></g>
        <circle cx="720" cy="752" r="16" fill="#45573d"/><rect x="890" y="776" width="12" height="20" fill="#9c9a92"/><path d="M884 778h24l-12-10Z" fill="#9c9a92"/>
        <text x="800" y="776" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">정원</text>`, '#e6d9bd') },
    { cap: '카페에서 아케치의 이야기를 듣고부터 사부로는 혼자 범죄 흉내를 내기 시작했다.', svg: () => page(cafe()) },
    { cap: '1925년 4월 16일 아침, 도쿄의 하숙집 도에이칸. 벽장 위 칸에서 눈을 뜬 사부로가 머리 위의 판을 밀어 보았다.', sfx: 'thud', svg: () => page(closetRoom()) },
    { cap: '천장 너머로 햇살이 비쳤다. 저 위로 기어가면 어디까지 갈 수 있을까?', svg: () => page(atticDay()) },
    { cap: '밤마다 그는 천장판 틈으로 남의 방을 내려다보았다. 아직 누구와도 눈이 마주치지 않았다.', dark: true, svg: () => page(nightSection()) },
    { cap: '아사쿠사의 골목과 벽장 천장에, 이상한 것들이 남아 있었다.', svg: () => page(clues(), '#e6d9bd') },
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="350" width="240" height="180" fill="#5e4532"/><path d="M664 374L710 330H890L936 374Z" fill="${ROOF}"/>
          ${[0, 1, 2, 3].map((k) => `<rect x="${698 + k * 54}" y="390" width="40" height="44" fill="${k === 2 ? '#3a4058' : WARM}"/>`).join('')}<rect x="676" y="446" width="248" height="10" fill="${ROOF}"/>
          ${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${700 + k * 30}" y="470" width="14" height="44" fill="#d19a52"/>`).join('')}</g>
        <text x="800" y="572" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">도에이칸</text>
        ${[[300, 230, '천장 위에선|무엇이 보일까?', -4], [1300, 230, '왜 이 판에만|못이 없을까?', 3], [300, 650, '하숙인들은 저마다|무엇을 숨기나?', 2], [1300, 650, '흉내는 언제까지|흉내일까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },
    { cap: '시간을 조금 거슬러, 1924년 가을밤의 아사쿠사. 사부로가 그려 둔 화살표를 찾아보자.', dark: true, svg: () => page(asakusa()) },
    { cap: '골목에서 하숙집까지, 사부로의 산책을 네 장에 담았다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['범죄 흉내', '천장 위의 산책', '나흘 밤', '현장 검증'].map((t, i) => { const x = 230 + i * 380; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="572" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
