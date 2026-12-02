// 플레이어 탐정 그림: 평면 만화풍(굵은 테두리 + 단색 면 + 한쪽 그늘). 남자·여자 두 사람.
// 트렌치코트, 중절모, 붉은 넥타이. 한 손은 코트 주머니에, 한 손은 돋보기를 어깨높이로 든다.
//   G.Detective.svg(sex)      → <svg> 문자열(viewBox 0 0 220 440)
//   G.Detective.backSvg(sex)  → 같은 크기의 뒷모습(서재로 걸어갈 때)
//   G.Detective.sprite(sex)   → three.js 에 세우는 종이 인형(항상 카메라를 본다). 3D 연습 사건 방에서 쓴다.
window.G = window.G || {};

G.Detective = (() => {
  const INK = '#1f1b24';
  const C = {
    coat: '#d4a256', coatShade: '#b9863f', coatDark: '#a8742f', lapel: '#c4903f',
    hat: '#c99a52', hatShade: '#a97c38', band: '#4a2f1c',
    tie: '#d23a33', glove: '#3b2a22', handle: '#5a3a22', rim: '#d8a63a', glass: '#cfe8f4',
    skin: '#f6cfae', skinShade: '#e3ae8a', cheek: '#f19b8c', shoe: '#1d1b22',
  };
  const LOOK = {
    m: { hair: '#3a2a22', shirt: '#cfe3f0', legs: '#2b3152', name: '남자 탐정' },
    f: { hair: '#6a3a24', shirt: '#f3ece0', legs: '#3a3340', skirt: '#4a3a4e', name: '여자 탐정' },
  };

  // 공통: 돋보기를 든 오른팔(그림의 오른쪽)
  const lensArm = `
    <path d="M140 150 Q158 152 164 176 L176 212 Q168 226 154 218 L144 190 Z" fill="${C.coat}"/>
    <path d="M146 160 Q156 166 160 180 L170 210 Q164 216 158 214 L150 194 Z" fill="${C.coatShade}" stroke="none"/>
    <path d="M154 218 Q166 232 178 216 L190 184 L172 176 Z" fill="${C.coat}"/>
    <path d="M171 177 L190 185 L187 194 L168 186 Z" fill="${C.coatDark}"/>
    <path d="M180 170 L185 142 L191 143 L187 171 Z" fill="${C.handle}"/>
    <circle cx="190" cy="118" r="24" fill="${C.glass}" fill-opacity=".55" stroke="${C.rim}" stroke-width="7"/>
    <circle cx="190" cy="118" r="27.5" fill="none"/>
    <circle cx="190" cy="118" r="20.5" fill="none" stroke-width="2"/>
    <path d="M177 110 Q181 100 191 98" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-opacity=".85"/>
    <path d="M171 179 Q168 165 180 163 Q192 162 193 174 Q193 185 183 187 Q173 187 171 179 Z" fill="${C.glove}"/>
    <path d="M175 170 L189 169 M175 176 L190 175" fill="none" stroke="#6b5040" stroke-width="2"/>`;

  // 공통: 중절모
  const hat = `
    <path d="M66 78 L70 46 Q74 31 100 33 Q126 31 130 46 L134 78 Z" fill="${C.hat}"/>
    <path d="M113 34 Q126 33 130 46 L133 66 L118 66 Z" fill="${C.hatShade}" stroke="none"/>
    <path d="M88 35 Q100 45 112 35" fill="none" stroke-width="2.5"/>
    <path d="M67 64 L133 64 L134 78 L66 78 Z" fill="${C.band}"/>
    <path d="M38 82 Q100 66 162 82 Q170 88 158 91 Q100 80 42 91 Q30 88 38 82 Z" fill="${C.hat}"/>
    <path d="M112 79 Q140 80 160 85 Q164 88 158 90 Q136 85 112 84 Z" fill="${C.hatShade}" stroke="none"/>`;

  // 공통: 눈(흰자·눈동자·반짝임)
  const eyes = (lash) => [[89, 1], [111, -1]].map(([x, s]) => `
    <ellipse cx="${x}" cy="98" rx="7.5" ry="9" fill="#ffffff"/>
    <circle cx="${x + 1}" cy="100" r="4.2" fill="${INK}" stroke="none"/>
    <circle cx="${x + 2.4}" cy="98.2" r="1.4" fill="#ffffff" stroke="none"/>
    ${lash ? `<path d="M${x - s * 7} 92 L${x - s * 11} 88 M${x - s * 4} 90 L${x - s * 7} 85" fill="none" stroke-width="2.4"/>` : ''}`).join('');

  function male() {
    const L = LOOK.m;
    return `
    <path d="M76 330 L96 330 L95 404 L77 404 Z" fill="${L.legs}"/>
    <path d="M104 330 L124 330 L123 404 L105 404 Z" fill="${L.legs}"/>
    <path d="M112 334 L123 334 L122 403 L114 403 Z" fill="#1f2440" stroke="none"/>
    <path d="M74 401 L97 401 L97 415 Q97 421 91 421 L64 421 Q58 421 61 414 Q65 405 74 401 Z" fill="${C.shoe}"/>
    <path d="M103 401 L126 401 Q135 405 139 414 Q142 421 136 421 L109 421 Q103 421 103 415 Z" fill="${C.shoe}"/>
    <path d="M86 138 Q60 140 54 152 L58 184 L64 222 L48 344 Q100 353 152 344 L136 222 L142 184 L146 152 Q140 140 114 138 Z" fill="${C.coat}"/>
    <path d="M124 147 Q140 146 145 153 L141 184 L135 222 L151 343 Q140 347 126 348 L120 222 L124 186 Z" fill="${C.coatShade}" stroke="none"/>
    <path d="M100 188 L104 348" fill="none"/>
    <path d="M96 348 L100 326 L104 348" fill="${C.coatShade}" stroke-width="2.5"/>
    <path d="M64 262 L85 257 L87 266 L66 271 Z" fill="${C.coatDark}"/>
    <path d="M62 215 L138 215 L138 230 L61 230 Z" fill="${C.coatDark}"/>
    <rect x="91" y="212" width="18" height="21" rx="2" fill="none" stroke-width="3"/>
    <path d="M110 230 L116 262 L123 260 L117 230 Z" fill="${C.coatDark}"/>
    ${[[89, 192], [111, 192], [89, 205], [111, 205], [89, 245], [111, 245]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${C.band}" stroke-width="2"/>`).join('')}
    <path d="M58 150 L80 145 L81 152 L59 157 Z" fill="${C.coatDark}"/>
    <path d="M142 150 L120 145 L119 152 L141 157 Z" fill="${C.coatDark}"/>
    <path d="M59 150 Q45 158 44 196 L46 248 Q56 257 71 252 L69 196 Q67 170 64 160 Z" fill="${C.coat}"/>
    <path d="M45 236 L69 234 L70 243 L46 246 Z" fill="${C.coatDark}"/>
    <path d="M92 122 L108 122 L108 142 L92 142 Z" fill="${C.skinShade}"/>
    <path d="M88 140 L112 140 L100 186 Z" fill="${L.shirt}"/>
    <path d="M95 141 L105 141 L103 150 L97 150 Z" fill="${C.tie}"/>
    <path d="M97 150 L103 150 L107 176 L100 186 L93 176 Z" fill="${C.tie}"/>
    <path d="M88 139 L72 150 L80 158 L74 166 L100 189 Z" fill="${C.lapel}"/>
    <path d="M112 139 L128 150 L120 158 L126 166 L100 189 Z" fill="${C.coatShade}"/>
    <path d="M86 141 L80 122 L94 131 Z" fill="${C.coat}"/>
    <path d="M114 141 L120 122 L106 131 Z" fill="${C.coatShade}"/>
    <g transform="translate(100 136) scale(1.22) translate(-100 -136)">
    <ellipse cx="70" cy="101" rx="6" ry="9" fill="${C.skin}"/>
    <ellipse cx="130" cy="101" rx="6" ry="9" fill="${C.skinShade}"/>
    <path d="M71 80 Q69 128 100 134 Q131 128 129 80 Z" fill="${C.skin}"/>
    <path d="M118 84 L129 82 Q130 118 112 130 Q122 112 118 84 Z" fill="${C.skinShade}" stroke="none"/>
    ${eyes(false)}
    <path d="M81 86 Q89 82 96 85" fill="none" stroke-width="3.4"/>
    <path d="M104 85 Q111 82 119 86" fill="none" stroke-width="3.4"/>
    <path d="M98 101 Q108 109 100 114" fill="${C.skinShade}" stroke-width="2.5"/>
    <circle cx="79" cy="111" r="5" fill="${C.cheek}" fill-opacity=".7" stroke="none"/>
    <circle cx="121" cy="111" r="5" fill="${C.cheek}" fill-opacity=".7" stroke="none"/>
    <path d="M100 116 Q92 111 82 118 Q90 122 100 119 Q110 122 118 118 Q108 111 100 116 Z" fill="${L.hair}" stroke-width="2.5"/>
    <path d="M95 125 Q100 128 105 125" fill="none" stroke-width="2.4"/>
    ${hat}</g>
    ${lensArm}`;
  }

  function female() {
    const L = LOOK.f;
    return `
    <path d="M81 336 L94 336 L93 400 L82 400 Z" fill="${L.legs}"/>
    <path d="M106 336 L119 336 L118 400 L107 400 Z" fill="${L.legs}"/>
    <path d="M78 396 L95 396 L95 416 L72 417 Q66 417 68 410 Q71 402 78 396 Z" fill="${C.shoe}"/>
    <path d="M105 396 L122 396 Q129 402 132 410 Q134 417 128 417 L105 416 Z" fill="${C.shoe}"/>
    <path d="M66 322 L134 322 L130 346 L70 346 Z" fill="${L.skirt}"/>
    <path d="M88 139 Q64 141 59 152 L62 184 L68 220 L52 336 Q100 345 148 336 L132 220 L138 184 L141 152 Q136 141 112 139 Z" fill="${C.coat}"/>
    <path d="M122 147 Q136 146 140 153 L137 184 L131 220 L147 335 Q137 339 124 340 L118 220 L122 186 Z" fill="${C.coatShade}" stroke="none"/>
    <path d="M100 188 L103 340" fill="none"/>
    <path d="M96 340 L100 320 L103 340" fill="${C.coatShade}" stroke-width="2.5"/>
    <path d="M68 258 L87 253 L89 262 L70 267 Z" fill="${C.coatDark}"/>
    <path d="M66 210 L134 210 L134 224 L66 224 Z" fill="${C.coatDark}"/>
    <rect x="91" y="207" width="18" height="20" rx="2" fill="none" stroke-width="3"/>
    <path d="M110 224 L115 254 L122 252 L117 224 Z" fill="${C.coatDark}"/>
    ${[[90, 190], [110, 190], [90, 201], [110, 201], [90, 240], [110, 240]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.3" fill="${C.band}" stroke-width="2"/>`).join('')}
    <path d="M63 150 L82 146 L83 152 L64 157 Z" fill="${C.coatDark}"/>
    <path d="M137 150 L118 146 L117 152 L136 157 Z" fill="${C.coatDark}"/>
    <path d="M63 150 Q50 158 49 194 L51 244 Q60 252 74 248 L72 194 Q70 170 67 160 Z" fill="${C.coat}"/>
    <path d="M50 232 L72 230 L73 239 L51 242 Z" fill="${C.coatDark}"/>
    <path d="M93 122 L107 122 L107 142 L93 142 Z" fill="${C.skinShade}"/>
    <path d="M89 140 L111 140 L100 184 Z" fill="${L.shirt}"/>
    <path d="M96 141 L104 141 L102 149 L98 149 Z" fill="${C.tie}"/>
    <path d="M98 149 L102 149 L105 173 L100 181 L95 173 Z" fill="${C.tie}"/>
    <path d="M89 139 L74 150 L81 158 L76 165 L100 187 Z" fill="${C.lapel}"/>
    <path d="M111 139 L126 150 L119 158 L124 165 L100 187 Z" fill="${C.coatShade}"/>
    <path d="M87 141 L82 123 L95 131 Z" fill="${C.coat}"/>
    <path d="M113 141 L118 123 L105 131 Z" fill="${C.coatShade}"/>
    <g transform="translate(100 136) scale(1.22) translate(-100 -136)">
    <path d="M64 82 Q58 120 66 140 L86 138 L82 92 L118 92 L114 138 L134 140 Q142 120 136 82 Z" fill="${L.hair}"/>
    <path d="M73 80 Q71 125 100 132 Q129 125 127 80 Z" fill="${C.skin}"/>
    <path d="M117 84 L127 82 Q128 116 111 128 Q121 110 117 84 Z" fill="${C.skinShade}" stroke="none"/>
    <path d="M70 82 Q64 108 72 134 L82 132 Q76 108 81 84 Z" fill="${L.hair}"/>
    <path d="M130 82 Q136 108 128 134 L118 132 Q124 108 119 84 Z" fill="${L.hair}"/>
    ${eyes(true)}
    <path d="M82 86 Q89 82 96 85" fill="none" stroke-width="2.6"/>
    <path d="M104 85 Q111 82 118 86" fill="none" stroke-width="2.6"/>
    <path d="M99 102 Q106 109 100 113" fill="none" stroke-width="2.3"/>
    <circle cx="80" cy="111" r="5" fill="${C.cheek}" fill-opacity=".75" stroke="none"/>
    <circle cx="120" cy="111" r="5" fill="${C.cheek}" fill-opacity=".75" stroke="none"/>
    <path d="M93 120 Q100 116 107 120 Q100 127 93 120 Z" fill="#cf3f49" stroke-width="2"/>
    <g transform="rotate(-6 100 70)">${hat}</g></g>
    ${lensArm}`;
  }

  function svg(sex, attrs = '') {
    const body = sex === 'f' ? female() : male();
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 440" ${attrs}>`
      + `<ellipse cx="100" cy="424" rx="62" ry="8" fill="#000000" fill-opacity=".28"/>`
      + `<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  }

  // 뒷모습: 등판 덧단, 허리띠, 뒤트임, 양팔은 내리고 장갑 낀 손. 남자는 뒤통수 머리, 여자는 단발.
  function backSvg(sex) {
    const f = sex === 'f', L = LOOK[f ? 'f' : 'm'];
    const coat = f
      ? 'M88 139 Q64 141 59 152 L62 184 L68 220 L52 336 Q100 345 148 336 L132 220 L138 184 L141 152 Q136 141 112 139 Z'
      : 'M86 138 Q60 140 54 152 L58 184 L64 222 L48 344 Q100 353 152 344 L136 222 L142 184 L146 152 Q140 140 114 138 Z';
    const hem = f ? 336 : 344, belt = f ? 210 : 215, sx = f ? 4 : 0;
    const legs = f
      ? `<path d="M81 330 L94 330 L93 400 L82 400 Z" fill="${L.legs}"/><path d="M106 330 L119 330 L118 400 L107 400 Z" fill="${L.legs}"/>
         <path d="M80 396 L95 396 L95 418 L80 418 Z" fill="${C.shoe}"/><path d="M105 396 L120 396 L120 418 L105 418 Z" fill="${C.shoe}"/>
         <path d="M66 322 L134 322 L130 346 L70 346 Z" fill="${L.skirt}"/>`
      : `<path d="M76 330 L96 330 L95 404 L77 404 Z" fill="${L.legs}"/><path d="M104 330 L124 330 L123 404 L105 404 Z" fill="${L.legs}"/>
         <path d="M75 402 L96 402 L96 420 L75 420 Z" fill="${C.shoe}"/><path d="M104 402 L125 402 L125 420 L104 420 Z" fill="${C.shoe}"/>`;
    const head = f
      ? `<path d="M64 82 Q58 122 66 142 Q100 152 134 142 Q142 122 136 82 Z" fill="${L.hair}"/>
         <path d="M84 96 Q86 124 82 140 M100 92 L100 146 M116 96 Q114 124 118 140" fill="none" stroke="#3e2214" stroke-width="2"/>`
      : `<ellipse cx="70" cy="101" rx="6" ry="9" fill="${C.skin}"/><ellipse cx="130" cy="101" rx="6" ry="9" fill="${C.skinShade}"/>
         <path d="M71 80 Q69 128 100 134 Q131 128 129 80 Z" fill="${L.hair}"/>
         <path d="M80 122 Q100 130 120 122" fill="none" stroke="#24180f" stroke-width="2"/>`;
    const body = `
      ${legs}
      <path d="${coat}" fill="${C.coat}"/>
      <path d="M${124 - sx} 147 Q${140 - sx} 146 ${145 - sx} 153 L${141 - sx} 184 L${135 - sx} 222 L${151 - sx * 1.5} ${hem - 1} Q${140 - sx} ${hem + 3} 126 ${hem + 4} L120 222 L124 186 Z" fill="${C.coatShade}" stroke="none"/>
      <path d="M100 ${belt + 50} L100 ${hem + 6}" fill="none"/>
      <path d="M${58 + sx} 153 Q100 174 ${142 - sx} 153 L${143 - sx} 178 Q100 196 ${57 + sx} 178 Z" fill="${C.coat}"/>
      <path d="M${62 + sx} ${belt} L${138 - sx} ${belt} L${138 - sx} ${belt + 15} L${61 + sx} ${belt + 15} Z" fill="${C.coatDark}"/>
      <path d="M${59 + sx} 150 Q${45 + sx} 158 ${44 + sx} 196 L${46 + sx} 252 L${69 + sx} 254 L${69 + sx} 196 Q${67 + sx} 170 ${64 + sx} 160 Z" fill="${C.coat}"/>
      <path d="M${141 - sx} 150 Q${155 - sx} 158 ${156 - sx} 196 L${154 - sx} 252 L${131 - sx} 254 L${131 - sx} 196 Q${133 - sx} 170 ${136 - sx} 160 Z" fill="${C.coatShade}"/>
      <path d="M${45 + sx} 238 L${69 + sx} 236 L${69 + sx} 245 L${46 + sx} 247 Z" fill="${C.coatDark}"/>
      <path d="M${131 - sx} 236 L${155 - sx} 238 L${154 - sx} 247 L${131 - sx} 245 Z" fill="${C.coatDark}"/>
      <ellipse cx="${57 + sx}" cy="262" rx="10" ry="12" fill="${C.glove}"/><ellipse cx="${143 - sx}" cy="262" rx="10" ry="12" fill="${C.glove}"/>
      <path d="M93 122 L107 122 L107 142 L93 142 Z" fill="${C.skinShade}"/>
      <path d="M84 142 Q100 128 116 142 L115 152 Q100 143 85 152 Z" fill="${C.coat}"/>
      <g transform="translate(100 136) scale(1.22) translate(-100 -136)">${head}${f ? `<g transform="rotate(-6 100 70)">${hat}</g>` : hat}</g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 440">`
      + `<ellipse cx="100" cy="424" rx="62" ry="8" fill="#000000" fill-opacity=".28"/>`
      + `<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  }

  // three.js 종이 인형: 키 1.75 m, 발이 바닥에 닿는다.
  function sprite(sex) {
    const cv = document.createElement('canvas'); cv.width = 330; cv.height = 660;
    const tex = new THREE.CanvasTexture(cv);
    const img = new Image();
    img.onload = () => { cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); tex.needsUpdate = true; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(sex));
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, alphaTest: 0.05 }));
    const H = 1.75 * 440 / 400;   // 그림 아래위 여백을 넣은 높이
    sp.scale.set(H / 2, H, 1);
    sp.center.set(100 / 220, 1 - 424 / 440);   // 발 밑(그림자 가운데)이 기준점
    const g = new THREE.Group(); g.add(sp);
    // r3d 가 부르는 걷기: 걸을 때 살짝 통통 튄다
    g.userData.animate = (t, amp) => { sp.position.y = Math.abs(Math.sin(t)) * 0.05 * amp; };
    g.userData.pose = () => null;
    return g;
  }

  return { svg, backSvg, sprite, LOOK };
})();
