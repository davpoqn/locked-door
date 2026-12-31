// 〈불연속〉 시작 그림책 — 1947년 7월 16일, 산골 N무라. 목탄 버스, 양관과 안채, 우타가와 집안과 여름 손님들, 부르지 않은 손님, 협박장, 폭포 소리의 밤, 첫 아침, 남은 흔적, 물음표, 탐정, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·수법·동기·결말은 그리지 않는다(손님을 부른 사람, 방울의 주인, 열쇠의 행방도 보여 주지 않는다).
G.registerStory('18-furenzoku', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, rnd, page, tie, HEAD } = K;
  const LIGHT = '#e9dfc8', OYA = '#a7a48c', OYAD = '#85836c', PLAS = '#d6cdb6', OAK = '#74522f', TILE = '#4a4d52', SNOW = '#f3ecdc', WALNUT = '#4f3826', SEPIA = '#e6d9bd', BRASS = '#b08d4a';
  let seq = 0; const uid = (p) => `sb-fz-${p}${++seq}`;
  const n1 = (v) => Math.round(v * 10) / 10;

  // ───────── 사람: 발끝 0, 키 1, 오른쪽을 본다. 1947년 옷(양복·사냥모·기모노·원피스·앞치마) ─────────
  const wear = (o, inner) => `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" stroke="none" filter="url(#sb-cut)">${inner}</g>`;
  const ARM = {
    stand: ['M.11 -.77L.135 -.58L.13 -.43', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
    shock: ['M.11 -.77L.2 -.88L.19 -1.02', 'M-.11 -.77L-.2 -.88L-.19 -1.02'],
    reach: ['M.11 -.77L.25 -.73L.36 -.75', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
    point: ['M.11 -.77L.24 -.7L.34 -.66', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
    book: ['M.11 -.77L.16 -.6L.06 -.55', 'M-.11 -.77L-.16 -.6L-.06 -.55'],
    cane: ['M.11 -.77L.14 -.6L.15 -.45', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
    face: ['M.1 -.77L.17 -.8L.08 -.89', 'M-.1 -.77L-.02 -.79L.05 -.87'],
    wave: ['M.11 -.77L.2 -.9L.27 -1.05', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
  };
  const HAND = { stand: [.13, -.43], shock: [.19, -1.02], reach: [.36, -.75], point: [.34, -.66], book: [0, -.56], cane: [.15, -.45], face: [.08, -.89], wave: [.27, -1.07] };
  const TORSO = '<path d="M-.035 -.84C-.08 -.83-.12 -.82-.125 -.77L-.11 -.42L-.125 -.3L.125 -.3L.11 -.42L.125 -.77C.12 -.82.08 -.83.035 -.84Z"/>';
  const LEGS = '<path d="M-.075 -.32L-.065 0L-.015 0L0 -.24L.015 0L.065 0L.075 -.32Z"/><ellipse cx="-.04" cy="0" rx=".045" ry=".018"/><ellipse cx=".04" cy="0" rx=".045" ry=".018"/>';
  const HEADM = '<circle cy="-.915" r=".068"/>';
  const KIMONO_W = (o) => `<path d="M-.03 -.84C-.08 -.835-.105 -.81-.105 -.77L-.1 -.08L-.112 0L.108 0L.1 -.08L.105 -.77C.105 -.81.08 -.835.03 -.84Z"/>${(o.pose || 'stand') === 'stand' ? '<path d="M-.1 -.76L-.155 -.62L-.155 -.46L-.1 -.48ZM.1 -.76L.155 -.62L.155 -.46L.1 -.48Z"/>' : ''}
    <rect x="-.106" y="-.64" width=".212" height=".085" fill="${o.obi || '#4e3d30'}"/><path d="M-.105 -.66L-.15 -.65L-.15 -.55L-.105 -.56Z" fill="${o.obi || '#4e3d30'}"/><rect x="-.106" y="-.603" width=".212" height=".012" fill="${o.cord || '#b0503c'}"/>
    <path d="M.045 -.86L.005 -.78L.05 -.8Z" fill="${LIGHT}" opacity=".8"/><circle cx=".005" cy="-.912" r=".06"/><ellipse cx="-.03" cy="0" rx=".05" ry=".013"/><ellipse cx=".05" cy="0" rx=".05" ry=".013"/>`;
  const BODY = {
    suit: () => TORSO + LEGS + HEADM + `<path d="M.035 -.835L.075 -.82L.045 -.72Z" fill="${LIGHT}" opacity=".75"/>`,
    shirt: () => TORSO + LEGS + HEADM + `<path d="M-.01 -.84L.085 -.83L.04 -.74Z" fill="${LIGHT}" opacity=".85"/>`,
    knick: () => TORSO + HEADM + `<path d="M-.085 -.32C-.105 -.22-.1 -.15-.072 -.13L-.016 -.13L0 -.22L.016 -.13L.072 -.13C.1 -.15.105 -.22.085 -.32Z"/><path d="M-.064 -.135L-.058 -.012L-.026 -.012L-.022 -.135ZM.022 -.135L.026 -.012L.058 -.012L.064 -.135Z" fill="#8a7a5e"/><ellipse cx="-.04" cy="0" rx=".045" ry=".018"/><ellipse cx=".045" cy="0" rx=".045" ry=".018"/>`,
    smock: () => `<path d="M-.035 -.84C-.09 -.83-.13 -.82-.14 -.77L-.17 -.24L.17 -.24L.14 -.77C.13 -.82.09 -.83.035 -.84Z"/>` + LEGS + HEADM + `<path d="M.0 -.84L.085 -.81L.045 -.75Z" fill="${RED}"/>`,
    robe: (o) => `<path d="M-.035 -.84C-.09 -.83-.125 -.81-.13 -.76L-.115 -.05L-.12 0L.12 0L.115 -.05L.13 -.76C.125 -.81.09 -.83.035 -.84Z"/><path d="M-.12 -.76L-.17 -.6L-.17 -.44L-.12 -.46ZM.12 -.76L.17 -.6L.17 -.44L.12 -.46Z"/><rect x="-.122" y="-.5" width=".244" height=".03" fill="${o.obi || '#6a5a48'}"/><path d="M.05 -.86L0 -.74L.055 -.78Z" fill="${LIGHT}" opacity=".6"/>` + HEADM,
    kimono: KIMONO_W,
    maid: (o) => KIMONO_W(o) + `<path d="M-.07 -.76L.07 -.76L.085 -.14L-.085 -.14Z" fill="${SNOW}" opacity=".92"/>`,
    cook: () => TORSO + LEGS + HEADM + `<path d="M-.08 -.74L.08 -.74L.1 -.18L-.1 -.18Z" fill="${SNOW}" opacity=".92"/>`,
    dress: (o) => `<path d="M-.05 -.3L-.045 -.025L-.025 -.025L-.02 -.3ZM.02 -.3L.025 -.025L.045 -.025L.05 -.3Z"/><path d="M-.052 -.028L-.008 -.028L-.006 0L-.06 0ZM.022 -.028L.066 -.028L.072 0L.018 0Z"/>
      ${o.coat ? '<path d="M-.03 -.84C-.09 -.83-.115 -.81-.115 -.76L-.14 -.22L.14 -.22L.115 -.76C.115 -.81.09 -.83.03 -.84Z"/>' : '<path d="M-.03 -.84C-.09 -.83-.115 -.81-.11 -.76L-.07 -.57L.07 -.57L.11 -.76C.115 -.81.09 -.83.03 -.84Z"/><path d="M-.072 -.59C-.1 -.5-.13 -.4-.15 -.27L.15 -.27C.13 -.4.1 -.5.072 -.59Z"/>'}
      <circle cx="-.098" cy="-.785" r=".03"/><circle cx=".098" cy="-.785" r=".03"/><circle cy="-.91" r=".058"/>${o.belt ? `<rect x="-.075" y="-.6" width=".15" height=".022" fill="${o.belt}"/>` : ''}`,
  };
  const TOP = {
    fedora: '<path d="M-.065 -.955C-.07 -1.035-.04 -1.045 0 -1.032C.04 -1.045.07 -1.035.065 -.955Z"/><ellipse cy="-.955" rx=".11" ry=".018"/>',
    hunt: '<path d="M-.074 -.93C-.078 -1.0-.02 -1.025.035 -1.012C.075 -1.0.085 -.97.078 -.945L.14 -.935L.13 -.922L-.074 -.918Z"/>',
    beret: '<path d="M-.088 -.955C-.098 -1.0-.04 -1.034.025 -1.026C.078 -1.018.104 -.99.094 -.962Z"/><rect x="-.004" y="-1.048" width=".01" height=".026"/><circle cx="-.078" cy="-.925" r=".032"/><circle cx="-.082" cy="-.885" r=".027"/>',
    police: `<path d="M-.07 -.95L-.076 -1.005C-.04 -1.03.04 -1.03.076 -1.005L.07 -.95Z"/><path d="M.02 -.955L.125 -.94L.115 -.93L.02 -.935Z"/><circle cx=".03" cy="-.99" r=".013" fill="${GOLD}"/>`,
    band: `<rect x="-.07" y="-.958" width=".14" height=".028" fill="${SNOW}"/><path d="M-.068 -.95L-.118 -.912L-.106 -.9L-.066 -.93Z" fill="${SNOW}"/>`,
    hair: '<path d="M-.072 -.9C-.078 -.975-.03 -1.0.012 -.995C.052 -.99.076 -.968.07 -.94L.02 -.952L-.035 -.94Z"/>',
    bald: '<path d="M-.066 -.93C-.08 -.9-.07 -.87-.05 -.862L-.046 -.9Z"/>',
    cap: '<path d="M-.072 -.93Q0 -1.04.075 -.93Z"/><path d="M.03 -.94L.125 -.93L.03 -.924Z"/>',
    perm: '<path d="M-.072 -.88C-.085 -.97-.04 -1.0.005 -.99C.05 -.99.07 -.965.064 -.935L.03 -.95L-.01 -.945L-.035 -.92L-.05 -.85Z"/><circle cx="-.066" cy="-.875" r=".03"/><circle cx="-.062" cy="-.93" r=".03"/><circle cx="-.025" cy="-.972" r=".028"/>',
    bun: '<circle cx="-.035" cy="-.972" r=".04"/><path d="M-.058 -.94C-.1 -.91-.095 -.87-.06 -.86L-.02 -.9Z"/>',
    bob: `<path d="M-.068 -.85C-.082 -.95-.05 -.99 0 -.99C.05 -.99.072 -.96.068 -.93L.03 -.935L-.01 -.925L-.03 -.85Z"/><path d="M-.03 -.982L-.066 -1.02L-.07 -.975ZM-.03 -.982L.002 -1.022L.008 -.978Z" fill="${RED}"/>`,
    low: '<circle cx="-.064" cy="-.872" r=".03"/><path d="M-.06 -.9C-.07 -.96-.03 -.985.01 -.98C.04 -.975.06 -.96.06 -.94L.02 -.95Z"/>',
  };
  const GLS = `<circle cx=".048" cy="-.926" r=".019" fill="none" stroke="${LIGHT}" stroke-width=".008"/><path d="M.029 -.926L-.03 -.93" stroke="${LIGHT}" stroke-width=".006"/>`;
  const ENV = (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect x="-.07" y="-.05" width=".14" height=".088" fill="#eadcb4"/><path d="M-.07 -.05L0 -.006L.07 -.05" stroke="#8a7550" stroke-width=".01" fill="none"/><rect x="-.05" y=".012" width=".06" height=".012" fill="${RED}"/></g>`;
  const LETTER = (x, y) => `<g transform="translate(${x} ${y}) rotate(8)"><rect x="-.03" y="-.15" width=".11" height=".16" fill="${SNOW}"/>${[0, 1, 2].map((k) => `<path d="M${(-.01 + k * .03).toFixed(3)} -.14V-.005" stroke="#b0503c" stroke-width=".006"/>`).join('')}</g>`;
  const JIGE = `<path d="M-.12 -1.02L-.15 -.02M-.2 -1.02L-.215 -.02" stroke="#5a4430" stroke-width=".022" fill="none"/><path d="M-.12 -.55H-.2M-.12 -.76H-.2" stroke="#5a4430" stroke-width=".018"/>
    <rect x="-.4" y="-.99" width=".26" height=".18" fill="#6b5236"/><rect x="-.38" y="-.81" width=".24" height=".16" fill="#806648"/><ellipse cx="-.28" cy="-1.04" rx=".11" ry=".065" fill="#3a4a5e"/><rect x="-.32" y="-.93" width=".06" height=".04" fill="${SNOW}"/><rect x="-.3" y="-.75" width=".06" height=".04" fill="${SNOW}"/>`;
  function fig(o) {
    const pose = o.pose || 'stand', c = o.color || INK, fem = ['kimono', 'maid', 'dress'].includes(o.body);
    const a = ARM[pose], [hx, hy] = HAND[pose];
    const arms = (o.body === 'kimono' || o.body === 'maid') && pose === 'stand' ? '' : `<g fill="none" stroke="${c}" stroke-width="${fem ? .042 : .05}" stroke-linecap="round" stroke-linejoin="round"><path d="${a[0]}"/><path d="${a[1]}"/></g>`;
    const hold = o.hold === 'env' ? ENV(hx, hy) : o.hold === 'letter' ? LETTER(hx, hy) : o.hold === 'tele' ? `<rect x="-.08" y="-.63" width=".17" height=".11" fill="${SNOW}" transform="rotate(-8)"/>` : o.hold === 'cane' ? `<path d="M${hx} ${hy}L${hx + .06} 0" stroke="${c}" stroke-width=".018"/>` : '';
    return wear(o, (o.jige ? JIGE : '') + BODY[o.body || 'suit'](o) + (TOP[o.top] || '') + (o.glasses ? GLS : '') + arms + hold + (o.extra || ''));
  }

  // ───────── 풍경: 산줄기, 삼나무, 도리이, 초가, 폭포, 소나무, 석등 ─────────
  function ridge(base, amp, color, seed, n) {
    const r = rnd(seed), step = 1700 / n; let d = `M-50 ${base}`, py = base;
    for (let i = 0; i < n; i++) {
      const x0 = -50 + i * step, pk = base - amp * (0.5 + r() * 0.5), px = x0 + step * (0.35 + r() * 0.3), end = base - amp * r() * 0.3;
      d += `C${n1(x0 + step * 0.12)} ${n1(py - amp * 0.1)} ${n1(px - step * 0.22)} ${n1(pk)} ${n1(px)} ${n1(pk)}C${n1(px + step * 0.22)} ${n1(pk)} ${n1(x0 + step * 0.88)} ${n1(end)} ${n1(x0 + step)} ${n1(end)}`; py = end;
    }
    return `<path d="${d}V900H-50Z" fill="${color}"/>`;
  }
  function cedars(x0, x1, y, h, c, seed) {
    const r = rnd(seed); let s = '';
    for (let x = x0; x < x1; x += h * (0.22 + r() * 0.12)) { const hh = h * (0.75 + r() * 0.5), w = hh * 0.17, yy = y + (r() - 0.5) * 14; s += `<path d="M${n1(x)} ${n1(yy - hh)}L${n1(x + w)} ${n1(yy - hh * 0.05)}L${n1(x - w)} ${n1(yy - hh * 0.05)}Z"/><rect x="${n1(x - 2)}" y="${n1(yy - hh * 0.08)}" width="4" height="${n1(hh * 0.1)}"/>`; }
    return `<g fill="${c}" filter="url(#sb-cut)">${s}</g>`;
  }
  const torii = (x, y, h, c = '#6f6c64') => `<g fill="${c}" filter="url(#sb-cut)"><rect x="${x - h * 0.36}" y="${y - h * 0.9}" width="${h * 0.08}" height="${h * 0.9}"/><rect x="${x + h * 0.28}" y="${y - h * 0.9}" width="${h * 0.08}" height="${h * 0.9}"/>
    <path d="M${x - h * 0.6} ${y - h * 0.95}Q${x} ${y - h * 1.02} ${x + h * 0.6} ${y - h * 0.95}L${x + h * 0.52} ${y - h * 0.86}H${x - h * 0.52}Z"/><rect x="${x - h * 0.46}" y="${y - h * 0.74}" width="${h * 0.92}" height="${h * 0.06}"/></g>`;
  const farm = (x, y, w) => `<g filter="url(#sb-cut)"><rect x="${x + w * 0.1}" y="${y - w * 0.28}" width="${w * 0.8}" height="${w * 0.28}" fill="#3a3226"/><path d="M${x} ${y - w * 0.26}L${x + w * 0.2} ${y - w * 0.72}H${x + w * 0.8}L${x + w} ${y - w * 0.26}Z" fill="#7d6b4a"/><rect x="${x + w * 0.42}" y="${y - w * 0.2}" width="${w * 0.14}" height="${w * 0.2}" fill="#f2c27a" opacity=".55"/></g>`;
  function fall(x, y0, y1, w, rock = '#2e3d31') {
    const m = (y0 + y1) / 2, a = w * 0.42, b = w * 0.62;
    return `<path d="M${x - a} ${y0}H${x + a}C${x + a + 2} ${m} ${x + b - 4} ${y1 - 40} ${x + b} ${y1}H${x - b}C${x - b + 4} ${y1 - 40} ${x - a - 2} ${m} ${x - a} ${y0}Z" fill="#dfe8e6" opacity=".9"/>
      ${[-0.6, -0.2, 0.2, 0.6].map((k) => `<path d="M${n1(x + a * k)} ${y0 + 8}C${n1(x + a * k)} ${n1(m)} ${n1(x + b * k)} ${n1(m + 40)} ${n1(x + b * k)} ${y1 - 10}" stroke="#a9bcc0" stroke-width="3" fill="none" opacity=".75"/>`).join('')}
      <path d="M${x - a - 30} ${y0 + 8}Q${x - a} ${y0 - 18} ${x} ${y0 - 8}Q${x + a + 10} ${y0 - 20} ${x + a + 32} ${y0 + 8}L${x + a + 20} ${y0 + 16}Q${x} ${y0 + 2} ${x - a - 18} ${y0 + 16}Z" fill="${rock}"/>
      <ellipse cx="${x}" cy="${y1}" rx="${w * 1.7}" ry="${w * 0.55}" fill="#eef3f1" opacity=".75" filter="url(#sb-fz-haze)"/>`;
  }
  const pine = (x, y, s, c = '#1b261b') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" filter="url(#sb-cut)">
      <path d="M-10 0C-6 -60-20 -120 10 -180C30 -220 60 -240 90 -250L94 -242C66 -230 40 -210 26 -176C4 -120 16 -60 12 0Z"/>
      <ellipse cx="90" cy="-262" rx="110" ry="28"/><ellipse cx="-10" cy="-200" rx="90" ry="24"/><ellipse cx="60" cy="-150" rx="80" ry="20"/><ellipse cx="150" cy="-205" rx="70" ry="19"/><ellipse cx="20" cy="-292" rx="60" ry="20"/></g>`;
  const toro = (x, y, s, lit, c = '#2a2c28') => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><g fill="${c}">
      <rect x="-34" y="-16" width="68" height="16"/><rect x="-12" y="-110" width="24" height="96"/><rect x="-30" y="-126" width="60" height="18"/><rect x="-24" y="-176" width="48" height="52"/>
      <path d="M-60 -176L-40 -198H40L60 -176Z"/><path d="M-40 -198L0 -216L40 -198Z"/><circle cy="-224" r="9"/></g><rect x="-12" y="-166" width="24" height="30" fill="${lit ? WARM : '#3a3c38'}"/></g>
      ${lit ? `<circle cx="${x}" cy="${n1(y - 151 * s)}" r="${n1(90 * s)}" fill="url(#sb-lamp)" opacity=".75"/>` : ''}`;
  const haze = '<filter id="sb-fz-haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>';

  // ───────── 목탄 버스(앞이 오른쪽). (x, y) = 뒤쪽 바닥 ─────────
  function bus(x, y, s) {
    const smoke = [[2, -320, 18, .55], [-18, -362, 26, .45], [-52, -414, 34, .35], [-98, -470, 42, .25]].map(([a, b, r, op]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#d8d0bf" opacity="${op}"/>`).join('');
    const wins = Array.from({ length: 6 }, (_, i) => `<rect x="${68 + i * 66}" y="-262" width="50" height="56" rx="4" fill="#283038"/>`).join('');
    const wheel = (cx) => `<circle cx="${cx}" cy="-46" r="46" fill="#1a1a1a"/><circle cx="${cx}" cy="-46" r="18" fill="#8a8a84"/><circle cx="${cx}" cy="-46" r="6" fill="#1a1a1a"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${smoke}<g filter="url(#sb-cut)">
      <rect x="-14" y="-286" width="44" height="226" rx="12" fill="#3a3937"/>${[-250, -190, -130].map((b) => `<rect x="-16" y="${b}" width="48" height="8" fill="#5a5854"/>`).join('')}<path d="M8 -286V-312H40" stroke="#3a3937" stroke-width="10" fill="none"/><rect x="18" y="-120" width="26" height="10" fill="#3a3937"/>
      <path d="M40 -80V-272Q40 -300 68 -300H472Q498 -300 500 -272L516 -180H640C658 -180 668 -168 668 -150V-96H40Z" fill="#3f5a55"/>
      <path d="M40 -272Q40 -300 68 -300H472Q498 -300 500 -272L510 -196H40Z" fill="#e2d6b8"/><path d="M40 -280Q40 -300 68 -300H472Q498 -300 500 -280Z" fill="#2f3f3c"/>
      <rect x="40" y="-198" width="476" height="7" fill="${GOLD}"/>${wins}<path d="M476 -262H496L506 -206H476Z" fill="#283038"/>
      <path d="M418 -262H466V-84H418Z" fill="#1d2428"/><rect x="414" y="-92" width="56" height="8" fill="#2a2a2a"/>
      <circle cx="${68 + 2 * 66 + 25}" cy="-228" r="12" fill="#151a1e"/><path d="M${68 + 2 * 66 + 9} -206Q${68 + 2 * 66 + 25} -222 ${68 + 2 * 66 + 41} -206Z" fill="#151a1e"/>
      <path d="M80 -96C86 -150 214 -150 220 -96Z" fill="#26302e"/><path d="M528 -96C536 -152 634 -152 642 -96Z" fill="#26302e"/>
      ${wheel(150)}${wheel(585)}
      <path d="M654 -168V-104" stroke="#26302e" stroke-width="10"/><circle cx="668" cy="-142" r="13" fill="#d8cfb8"/><rect x="636" y="-104" width="48" height="10" fill="#26302e"/>
      <path d="M90 -300V-312H300V-300" stroke="#26302e" stroke-width="4" fill="none"/><rect x="96" y="-342" width="72" height="32" fill="#6b5236"/><ellipse cx="226" cy="-326" rx="44" ry="18" fill="#3a4a5e"/>
      <rect x="338" y="-336" width="140" height="34" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><path d="M360 -302V-300M456 -302V-300" stroke="${INK}" stroke-width="4"/></g>
      <text x="408" y="-310" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${INK}">F마치행</text></g>`;
  }

  // ───────── 건물: 라이트풍 양관, 150년 된 안채, 술 창고, 연결 복도 ─────────
  function yokan(x, y, s, o = {}) {
    const W = 640, H1 = 125, H2 = 110, top = -(H1 + H2), lit = o.lit || [];
    let w = '', glow = '';
    for (let i = 0; i < 9; i++) { const wx = 34 + i * 66, on = lit.includes(i); w += `<rect x="${wx}" y="${top + 32}" width="40" height="58" fill="${on ? WARM : '#39405a'}"/><path d="M${wx + 20} ${top + 32}v58M${wx} ${top + 52}h40" stroke="${OAK}" stroke-width="3"/>`; if (on) glow += `<circle cx="${wx + 20}" cy="${top + 60}" r="60" fill="url(#sb-lamp)" opacity=".55"/>`; }
    for (let i = 0; i < 7; i++) { const wx = 38 + i * 70, on = lit.includes(10 + i); w += `<rect x="${wx}" y="${-H1 + 24}" width="44" height="66" fill="${on ? WARM : '#39405a'}"/><path d="M${wx + 22} ${-H1 + 24}v66M${wx} ${-H1 + 46}h44" stroke="${OAK}" stroke-width="3"/>`; if (on) glow += `<circle cx="${wx + 22}" cy="${-H1 + 56}" r="64" fill="url(#sb-lamp)" opacity=".55"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sb-cut)">
      <rect x="${W * 0.2}" y="${top - 46}" width="${W * 0.3}" height="30" fill="${PLAS}"/><rect x="${W * 0.2 - 16}" y="${top - 58}" width="${W * 0.3 + 32}" height="14" fill="#5b5246"/>
      <rect x="${W * 0.58}" y="${top - 70}" width="44" height="54" fill="${OYA}"/><rect x="${W * 0.58 - 6}" y="${top - 76}" width="56" height="10" fill="${OYAD}"/>
      <rect x="0" y="${top}" width="${W}" height="${H1 + H2}" fill="${PLAS}"/><rect x="0" y="${top}" width="${W}" height="12" fill="${OAK}"/>
      ${Array.from({ length: 32 }, (_, i) => `<rect x="${8 + i * 20}" y="${top + 3}" width="6" height="6" fill="${LIGHT}" opacity=".6"/>`).join('')}
      <rect x="-42" y="${top - 20}" width="${W + 84}" height="20" fill="#5b5246"/>
      <rect x="-18" y="${-H1 - 12}" width="${W + 36}" height="16" fill="${OYA}"/><rect x="-18" y="${-H1 + 3}" width="${W + 36}" height="4" fill="${OYAD}"/>
      <rect x="-8" y="-30" width="${W + 16}" height="30" fill="${OYA}"/>
      ${w}
      <rect x="${W - 4}" y="${-H1 + 10}" width="70" height="${H1 - 10}" fill="${OYA}"/><rect x="${W - 14}" y="${-H1 - 2}" width="96" height="16" fill="#5b5246"/><rect x="${W + 14}" y="-84" width="34" height="84" fill="#5a4330"/></g>${glow}</g>`;
  }
  function omoya(x, y, s, o = {}) {
    const W = 460, WH = 118;
    let posts = '', sho = '';
    for (let i = 0; i <= 8; i++) posts += `<rect x="${i * W / 8 - 4}" y="${-WH}" width="8" height="${WH}" fill="#3b2d20"/>`;
    for (let i = 0; i < 8; i++) { const on = (o.lit || []).includes(i); sho += `<rect x="${i * W / 8 + 8}" y="${-WH + 14}" width="${W / 8 - 16}" height="${WH - 52}" fill="${on ? WARM : '#cbbd98'}"/>${[1, 2].map((k) => `<path d="M${n1(i * W / 8 + 8 + k * (W / 8 - 16) / 3)} ${-WH + 14}v${WH - 52}" stroke="#8a6a44" stroke-width="2"/>`).join('')}<path d="M${i * W / 8 + 8} ${-WH + 46}h${W / 8 - 16}" stroke="#8a6a44" stroke-width="2"/>`; }
    const tiles = (y0, y1, x0, x1, dx) => Array.from({ length: 5 }, (_, k) => { const t = (k + 1) / 6, yy = y0 + (y1 - y0) * t; return `<path d="M${n1(x0 - dx * t)} ${n1(yy)}H${n1(x1 + dx * t)}" stroke="#63666b" stroke-width="3"/>`; }).join('');
    return `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sb-cut)">
      <rect x="0" y="${-WH}" width="${W}" height="${WH}" fill="#e3dfd4"/>${sho}<rect x="0" y="-34" width="${W}" height="34" fill="#3b2d20"/>${posts}<rect x="-20" y="-10" width="${W + 40}" height="10" fill="#80522f"/>
      <path d="M-64 ${-WH}L28 ${-WH - 84}H${W - 28}L${W + 64} ${-WH}Z" fill="${TILE}"/>${tiles(-WH - 84, -WH, 28, W - 28, 92)}
      <path d="M70 ${-WH - 84}L128 ${-WH - 152}H${W - 128}L${W - 70} ${-WH - 84}Z" fill="#3f4247"/>${tiles(-WH - 152, -WH - 84, 128, W - 128, 58)}
      <rect x="116" y="${-WH - 164}" width="${W - 232}" height="14" fill="#2c2e31"/><path d="M108 ${-WH - 150}L110 ${-WH - 178}L130 ${-WH - 164}ZM${W - 108} ${-WH - 150}L${W - 110} ${-WH - 178}L${W - 130} ${-WH - 164}Z" fill="#2c2e31"/>
      <path d="M-64 ${-WH}H${W + 64}" stroke="#c9c3b4" stroke-width="3"/></g>
      ${(o.lit || []).map((i) => `<circle cx="${i * W / 8 + W / 16}" cy="${-WH + 50}" r="56" fill="url(#sb-lamp)" opacity=".55"/>`).join('')}</g>`;
  }
  const kura = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><rect x="0" y="-150" width="170" height="150" fill="#e3dfd4"/><rect x="0" y="-60" width="170" height="60" fill="#2b2622"/>
      ${[1, 2, 3, 4, 5, 6].map((k) => `<path d="M${k * 24} -60v60" stroke="#4a403a" stroke-width="2"/>`).join('')}<rect x="69" y="-128" width="32" height="26" fill="#2b2622"/>
      <path d="M-20 -150L18 -196H152L190 -150Z" fill="${TILE}"/><rect x="14" y="-204" width="142" height="12" fill="#2c2e31"/></g>`;
  const watari = (x1, x2, y) => `<g filter="url(#sb-cut)"><path d="M${x1 - 10} ${y - 70}L${x1 + 8} ${y - 92}H${x2 - 8}L${x2 + 10} ${y - 70}Z" fill="${TILE}"/>${Array.from({ length: Math.floor((x2 - x1) / 36) + 1 }, (_, k) => `<rect x="${x1 + 4 + k * 36}" y="${y - 70}" width="6" height="62" fill="#3b2d20"/>`).join('')}<rect x="${x1}" y="${y - 12}" width="${x2 - x1}" height="12" fill="#80522f"/></g>`;

  // ───────── 카메오(이 테마의 옆얼굴) ─────────
  const COL = (y = 184) => `<path d="M92 ${y}C108 ${y + 12} 126 ${y + 30} 136 240" stroke="${LIGHT}" stroke-width="6" fill="none"/>`;
  const P = {
    tamon: `<path d="${HEAD}"/><path d="M98 50Q124 40 150 54" stroke="#5c5048" stroke-width="5" fill="none"/><path d="M66 128C58 106 62 92 76 88C74 104 76 118 86 132Z"/><path d="M148 125C162 119 184 123 192 135C180 143 162 140 150 136Z"/>${COL()}<path d="M60 240L80 196L96 188L132 240Z" fill="#2a2320"/>`,
    kazuma: `<path d="${HEAD}"/><path d="M64 120C56 72 86 36 124 34C150 34 166 50 166 70C146 60 118 58 100 70L94 58C84 72 78 90 78 118Z"/><circle cx="151" cy="100" r="12" fill="none" stroke="${LIGHT}" stroke-width="3.5"/><path d="M139 100L100 102" stroke="${LIGHT}" stroke-width="2.5"/><path d="M106 196L134 184L148 214Z" fill="${LIGHT}"/>`,
    ayaka: `<path d="${HEAD}"/><path d="M62 150C42 96 66 34 122 30C154 30 170 52 168 78C146 64 116 66 100 84C88 98 86 118 90 146Z"/>${[[62, 148, 22], [50, 118, 22], [54, 86, 24], [76, 56, 26], [112, 36, 22], [146, 44, 18]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}<circle cx="116" cy="136" r="7" fill="${GOLD}"/>${[[94, 192], [104, 197], [114, 200], [124, 201], [134, 200]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="${LIGHT}"/>`).join('')}`,
    tamao: `<path d="${HEAD}"/><path d="M64 164C46 96 74 34 126 32C156 32 170 52 168 82L156 84C150 72 132 66 114 70C100 74 90 90 88 112C86 130 88 148 92 164Z"/><path d="M86 40L60 20L56 56ZM86 40L108 18L114 54Z" fill="${RED}"/><circle cx="86" cy="40" r="9" fill="${RED}"/><path d="M96 196C110 210 132 210 146 200L150 210C132 222 108 220 92 206Z" fill="${LIGHT}"/>`,
    okaji: `<path d="${HEAD}"/><path d="M66 132C50 90 66 50 100 40C120 34 140 38 152 46C130 44 110 52 98 70C86 86 82 108 84 132Z"/><path d="M98 54C120 30 160 36 165 66C150 56 130 54 110 60Z"/><ellipse cx="96" cy="30" rx="36" ry="24"/><path d="M72 100C40 104 34 140 56 158C72 162 84 150 88 140Z"/><path d="M52 24L132 42" stroke="${GOLD}" stroke-width="4"/>${COL()}`,
    kayoko: `<path d="${HEAD}"/><path d="M64 132C50 76 84 32 126 32C152 34 168 52 166 74C142 64 112 68 96 86C86 98 80 116 80 134Z"/><circle cx="62" cy="150" r="24"/>${COL()}`,
    ojin: `<path d="${HEAD}"/><path d="M116 160C140 178 160 180 170 170L178 200C150 208 126 198 112 186Z"/><path d="M66 114C58 66 92 36 130 38C152 40 166 54 166 70C146 60 114 60 96 72C84 82 78 98 78 116Z"/><path d="M92 64C110 50 134 46 154 52M86 82C100 68 118 62 138 62" stroke="#5c524a" stroke-width="4" fill="none"/><path d="M168 150L204 142" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><circle cx="206" cy="141" r="4.5" fill="${WARM}"/><path d="M100 204L132 198L120 240Z" fill="${LIGHT}"/>`,
    akiko: `<path d="${HEAD}"/><path d="M62 132C48 70 84 28 126 32C152 34 168 54 166 76C142 66 112 70 96 88C86 100 80 116 80 134Z"/><circle cx="66" cy="70" r="28"/><path d="M164 150L214 134" stroke="${INK}" stroke-width="4"/><path d="M198 139L214 134" stroke="${LIGHT}" stroke-width="5"/><path d="M214 128C206 112 220 100 210 84" stroke="${LIGHT}" stroke-width="2.5" fill="none" opacity=".8"/>${COL()}`,
    pika: `<path d="${HEAD}"/>${[[70, 66, 22], [58, 94, 22], [60, 124, 20], [76, 142, 16]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}<path d="M62 60C56 30 96 12 138 18C166 22 180 40 174 56C140 46 98 48 62 60Z"/><rect x="114" y="4" width="8" height="16"/><path d="M110 150C114 190 142 210 168 198C178 188 180 170 174 158C162 166 146 166 132 160Z"/><path d="M100 204L142 196L128 226Z" fill="${RED}"/>`,
    kamiyama: `<path d="${HEAD}"/><path d="M62 80C64 40 120 26 158 44C168 50 172 58 170 66L200 72C192 78 170 78 150 76L62 90Z"/><path d="M150 128C160 124 174 126 181 131C172 137 160 136 150 134Z"/><path d="M126 162C146 170 162 168 168 160L170 180C150 188 132 184 122 178Z"/><path d="M108 196L134 186L146 212Z" fill="${LIGHT}"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1, o = {}) {
    const rx = 92 * s, ry = 112 * s, id = uid('c'), nw = Math.max(140, name.length * 29 + 44), tone = o.tone || INK;
    const ribbon = o.ribbon ? `<path d="M${cx - rx - 14} ${cy - ry * 0.45}L${cx - rx * 0.45} ${cy - ry - 14}L${cx - rx * 0.2} ${cy - ry - 6}L${cx - rx - 6} ${cy - ry * 0.2}Z" fill="#1a1716"/><path d="M${cx + rx + 14} ${cy - ry * 0.45}L${cx + rx * 0.45} ${cy - ry - 14}L${cx + rx * 0.2} ${cy - ry - 6}L${cx + rx + 6} ${cy - ry * 0.2}Z" fill="#1a1716"/>` : '';
    const lines = line ? line.split('|') : [];
    const txt = o.side
      ? `<rect x="${cx + rx + 26}" y="${cy - 62}" width="${nw}" height="46" rx="4" fill="${INK}"/><text x="${cx + rx + 26 + nw / 2}" y="${cy - 29}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="27" fill="${PAPER}">${name}</text>
        ${lines.map((l, i) => `<text x="${cx + rx + 28}" y="${cy + 22 + i * 31}" font-family="Gowun Batang" font-size="24" fill="${INK}">${l}</text>`).join('')}`
      : `<rect x="${cx - nw / 2}" y="${cy + ry + 24}" width="${nw}" height="46" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 57}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="28" fill="${PAPER}">${name}</text>
        ${lines.map((l, i) => `<text x="${cx}" y="${cy + ry + 102 + i * 31}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${l}</text>`).join('')}`;
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${o.ring || GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${o.bg || LIGHT}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${tone}">${P[key]}</g></g>${ribbon}${txt}</g>`;
  }
  const stamp = (x, y, t, r = -10) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - t.length * 13 - 16}" y="${y - 24}" width="${t.length * 26 + 32}" height="46" rx="5" fill="${PAPER}" opacity=".9" stroke="${RED}" stroke-width="4"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="25" fill="${RED}">${t}</text></g>`;
  const qmark = (x, y, text, size = 36) => `<circle cx="${x}" cy="${y}" r="32" fill="${RED}"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 78}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${size}" fill="${RED}">${text}</text>`;
  const dash = (d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;
  const sheet = (inner) => `<rect width="1600" height="900" fill="${SEPIA}"/><path d="M0 0h1600v36H0zM0 864h1600v36H0z" fill="#c9b892"/><rect x="40" y="52" width="1520" height="796" fill="none" stroke="#b79c5e" stroke-width="2"/>${inner}`;
  const label = (x, y, t) => `<rect x="${x - t.length * 13 - 18}" y="${y - 26}" width="${t.length * 26 + 36}" height="40" rx="20" fill="${INK}" opacity=".82"/><text x="${x}" y="${y + 3}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">${t}</text>`;
  const note = (x, y, s, c = WARM) => `<g transform="translate(${x} ${y}) rotate(-12) scale(${s})" fill="${c}"><ellipse rx="10" ry="7" transform="rotate(-20)"/><rect x="6" y="-40" width="3.5" height="40"/><path d="M9.5 -40C20 -33 24 -24 17 -13C19 -24 15 -29 9.5 -31Z"/></g>`;

  // 홀 실내(라이트풍: 회벽, 오야석 허리띠, 기하학 나무 띠, 쪽마루)
  const hall = (inner) => `<rect width="1600" height="900" fill="#e4dcc8"/><rect y="0" width="1600" height="70" fill="#5a4330"/>${[200, 600, 1000, 1400].map((x) => `<rect x="${x}" y="0" width="34" height="90" fill="#4a3526"/>`).join('')}
      <rect y="250" width="1600" height="14" fill="${OAK}"/>${Array.from({ length: 40 }, (_, i) => `<rect x="${12 + i * 40}" y="270" width="12" height="12" fill="${OAK}" opacity=".8"/>`).join('')}
      <rect y="560" width="1600" height="190" fill="${OYA}"/>${Array.from({ length: 26 }, (_, i) => `<ellipse cx="${30 + i * 62}" cy="${600 + (i % 3) * 45}" rx="9" ry="6" fill="#6e5a3e" opacity=".55"/>`).join('')}<rect y="552" width="1600" height="10" fill="${OYAD}"/>
      <rect y="750" width="1600" height="150" fill="url(#sb-boards)"/><rect y="746" width="1600" height="6" fill="#3b2a1c"/>${inner}`;

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳 — 목탄 버스가 산골 정류장에 선다
    { cap: '시인 가즈마의 저택에 낯선 손님들이 왔다. 가즈마는 그들을 초대한 적이 없다고 했다.', svg: () => page(`
        <defs><linearGradient id="sb-fz-morn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa6bd"/><stop offset=".55" stop-color="#d9d3bd"/><stop offset="1" stop-color="#eedfb9"/></linearGradient>${haze}</defs>
        <rect width="1600" height="900" fill="url(#sb-fz-morn)"/><circle cx="1160" cy="250" r="230" fill="url(#sb-lamp)" opacity=".45"/><circle cx="1160" cy="250" r="44" fill="#f7e9c6"/>
        ${ridge(380, 150, '#8b9aab', 3, 6)}${ridge(450, 120, '#6f8183', 11, 8)}<rect y="440" width="1600" height="70" fill="#eee6d2" opacity=".35"/>${ridge(545, 90, '#56684c', 17, 9)}
        ${farm(820, 548, 66)}${farm(910, 552, 54)}${farm(1010, 546, 62)}${cedars(-20, 560, 560, 130, '#34452f', 5)}
        <path d="M1130 610C1250 520 1400 470 1620 450V640H1130Z" fill="#46583b"/>${cedars(1250, 1620, 470, 120, '#2c3a27', 9)}${torii(1448, 486, 96)}
        ${[0, 1, 2, 3, 4].map((k) => `<rect x="${1400 - k * 34}" y="${494 + k * 18}" width="110" height="9" fill="#8a867a"/>`).join('')}
        <path d="M0 640C300 615 700 640 1000 625S1400 610 1600 628V900H0Z" fill="#6c7a4c"/>
        <path d="M0 712C400 700 1000 712 1600 700V808C1000 822 400 808 0 822Z" fill="#b39d74"/><path d="M0 760C500 752 1100 762 1600 750" stroke="#9a845e" stroke-width="5" fill="none"/>
        <path d="M0 820C400 806 1000 822 1600 806V900H0Z" fill="#3b4a2c"/>${[[90, 860], [400, 880], [760, 850], [1120, 872], [1480, 852]].map(([x, y]) => `<path d="M${x} ${y}l-30-46 34 30 4-52 14 50 30-40-16 58Z" fill="#2c3a20"/>`).join('')}
        <g filter="url(#sb-cut)"><path d="M1340 600L1572 568L1578 588L1346 620Z" fill="#4a3a2a"/><rect x="1362" y="610" width="196" height="186" fill="#5e4a34"/>${[1, 2, 3, 4, 5].map((k) => `<path d="M${1362 + k * 33} 612v184" stroke="#4a3a28" stroke-width="3"/>`).join('')}
          <rect x="1356" y="604" width="12" height="194" fill="#3b2d20"/><rect x="1546" y="590" width="12" height="208" fill="#3b2d20"/><rect x="1386" y="722" width="150" height="14" fill="#7a6040"/><rect x="1396" y="736" width="8" height="58" fill="#3b2d20"/><rect x="1520" y="736" width="8" height="58" fill="#3b2d20"/></g>
        <g filter="url(#sb-cut)"><rect x="1282" y="520" width="9" height="282" fill="${INK}"/><circle cx="1286" cy="510" r="48" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><rect x="1294" y="580" width="80" height="104" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>${[0, 1, 2, 3].map((k) => `<path d="M1306 ${628 + k * 14}h56" stroke="#8a7a60" stroke-width="3"/>`).join('')}</g>
        <text x="1286" y="519" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="25" fill="${INK}">N무라</text><text x="1334" y="612" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="22" fill="${INK}">시각표</text>
        ${bus(72, 790, 1)}
        ${fig({ x: 780, y: 800, h: 168, body: 'kimono', top: 'bun' })}${fig({ x: 840, y: 802, h: 186, body: 'suit', top: 'fedora', pose: 'book', hold: 'tele' })}
        ${fig({ x: 940, y: 804, h: 212, body: 'knick', top: 'hunt', pose: 'cane', hold: 'cane' })}${fig({ x: 1006, y: 800, h: 166, body: 'dress', coat: true, top: 'bun' })}
        ${fig({ x: 1100, y: 806, h: 224, body: 'smock', top: 'beret', pose: 'shock' })}${fig({ x: 1214, y: 804, h: 178, body: 'shirt', top: 'cap', flip: true, jige: true })}`) },

    // 2. 때와 곳 — 1리 산길 끝의 양관과 안채, 뒷산의 두 폭포
    { cap: '1947년 7월 16일, N무라. 산길을 1리 가자 150년 된 안채와 흰 양관이 보였다. 뒷산에는 폭포가 둘이었다.', svg: () => page(`
        <defs>${haze}</defs><rect width="1600" height="900" fill="url(#sb-dusk)"/>${[[120, 90], [420, 150], [980, 110], [1300, 70], [1500, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('')}
        <path d="M-20 900V420C120 330 300 250 470 230C560 220 640 200 720 170C800 140 860 150 940 190C1040 240 1160 250 1280 300C1420 360 1520 380 1620 380V900Z" fill="#243127"/>
        <path d="M650 230L680 214L720 204L770 218L800 250L860 246L910 228L960 236L1000 270L1010 420H640Z" fill="#1a241c"/>
        ${fall(722, 212, 410, 56)}${fall(934, 234, 410, 48)}${cedars(-20, 620, 440, 120, '#1a2419', 21)}${cedars(1060, 1620, 450, 110, '#1a2419', 23)}
        <rect y="560" width="1600" height="340" fill="#2a3324"/>
        ${kura(70, 640, 0.95)}${yokan(300, 640, 1, { lit: [1, 2, 5, 7, 11, 12, 15] })}${watari(1006, 1100, 640)}${omoya(1110, 640, 0.95, { lit: [1, 2, 5, 6] })}
        <path d="M0 900V690C300 670 700 690 1000 672C1200 662 1400 670 1600 660V900Z" fill="#161d14"/><path d="M760 690C720 760 640 840 560 900H700C760 840 810 760 820 690Z" fill="#8f8468"/>
        ${pine(40, 900, 0.85)}${toro(1440, 860, 0.9, true)}
        ${label(620, 742, '양관')}${label(1330, 742, '안채')}${label(829, 250, '두 폭포')}`) },

    // 3. 사람들(1) — 우타가와 집안
    { cap: '가즈마의 집에는 두 세대가 함께 살았다.', people: [['다몬', '가즈마와 다마오의 아버지'], ['가즈마', '여름 손님을 초대한 시인'], ['아야카', '가즈마의 새 아내'], ['다마오', '가즈마의 이복동생']], svg: () => page(sheet(`
        ${tie(250, 290, 630, 290, '부녀')}${tie(630, 290, 1010, 290, '부자')}${tie(1010, 290, 1390, 290, '부부')}
        ${cam(250, 290, 'tamao', '다마오', '가즈마의 이복동생|스물두 살', 0.82)}
        ${cam(630, 290, 'tamon', '다몬', '당주. 물러난 노정객|탐정소설을 즐긴다', 0.82)}
        ${cam(1010, 290, 'kazuma', '가즈마', '집주인, 마흔의 시인|여름 손님을 불렀다', 0.86)}
        ${cam(1390, 290, 'ayaka', '아야카', '가즈마의 새 아내|빼어난 미인', 0.82)}
        ${cam(170, 700, 'okaji', '오카지', '다몬의 후처, 다마오의 어머니|작년 여름 세상을 떠났다', 0.5, { side: true, tone: '#3d3532', bg: '#d6cdb9', ring: '#8a7a5a', ribbon: true })}
        ${cam(1010, 700, 'kayoko', '가요코', '안채에서 아랫사람처럼|조용히 지내는 아가씨', 0.5, { side: true })}
        ${dash('M630 560C640 640 700 690 760 704')}${dash('M836 704C880 700 920 700 950 700')}${qmark(800, 704, '다몬과는 무슨 사이?', 34)}`), SEPIA) },

    // 4. 사람들(2) — 여름 손님들, 그리고 부르지 않은 얼굴
    { cap: '오진은 다마오가 초대했다.', people: [['오진', '다마오가 초대한 인기 작가'], ['아키코', '극작가 미야케의 아내이자 작가'], ['피카이치', '화가 도이 고이치의 별명'], ['가미야마', '아내 기소노와 함께 온 변호사']], svg: () => page(sheet(`
        ${tie(250, 270, 630, 270, '?', true, RED)}
        <text x="440" y="214" text-anchor="middle" font-family="Nanum Pen Script" font-size="36" fill="${RED}">그 밤, 둘은?</text>
        ${cam(250, 270, 'ojin', '모치즈키 오진', '이름난 유행작가|다마오가 부른 손님', 0.82)}
        ${cam(630, 270, 'akiko', '우쓰기 아키코', '여류 작가|미야케의 아내', 0.82)}
        ${cam(1010, 270, 'pika', '피카이치', '거구의 화가|본명 도이 고이치', 0.82)}
        ${cam(1390, 270, 'kamiyama', '가미야마 도요', '변호사|아내 기소노와 함께', 0.82)}
        ${stamp(1040, 192, '부르지 않은 손님', -8)}${stamp(1400, 192, '부르지 않은 손님', 6)}
        <path d="M80 568H1520" stroke="#b79c5e" stroke-width="2" stroke-dasharray="6 8"/>
        ${label(470, 600, '그 밖의 손님')}${label(1230, 600, '집안 사람')}
        ${fig({ x: 150, y: 772, h: 140, body: 'suit', top: 'fedora', pose: 'cane', hold: 'cane' })}${fig({ x: 295, y: 772, h: 134, body: 'shirt', top: 'hair', pose: 'book', hold: 'tele' })}
        ${fig({ x: 440, y: 772, h: 140, body: 'suit', top: 'hair', glasses: true })}${fig({ x: 585, y: 772, h: 142, body: 'shirt', top: 'hair' })}${fig({ x: 648, y: 772, h: 126, body: 'dress', top: 'perm', flip: true })}
        ${fig({ x: 800, y: 772, h: 130, body: 'dress', coat: true, top: 'bun' })}
        ${fig({ x: 1080, y: 772, h: 130, body: 'dress', top: 'low', belt: '#6a5a48' })}${fig({ x: 1230, y: 772, h: 130, body: 'maid', top: 'bun' })}${fig({ x: 1385, y: 772, h: 140, body: 'cook', top: 'band' })}
        <g font-family="Gowun Batang" text-anchor="middle" fill="${INK}"><g font-weight="700" font-size="24">${[[150, '단고'], [295, '우쓰미'], [440, '미야케'], [616, '히토미 부부'], [800, '기소노'], [1080, '지구사'], [1230, '야에'], [1385, '쓰보헤이']].map(([x, t]) => `<text x="${x}" y="806">${t}</text>`).join('')}</g>
          <g font-size="22" fill="#4a3b2c">${[[150, '소설가'], [295, '시인'], [616, '극작가와 아내'], [800, '가미야마의 아내'], [1230, '하녀'], [1385, '요리사']].map(([x, t]) => `<text x="${x}" y="836">${t}</text>`).join('')}</g></g>`), SEPIA) },

    // 5. 그날 일어난 일(1) — 같은 봉투를 들고 온 손님들
    { cap: '가즈마의 편지에 없던 손님 몇이 차표를 꺼냈다. 봉투에는 똑같이 ‘우타가와 님 의뢰’라고 적혀 있었다.', svg: () => page(hall(`
        <g filter="url(#sb-cut)"><rect x="660" y="330" width="280" height="420" fill="${OYA}"/><rect x="640" y="316" width="320" height="22" fill="${OYAD}"/><rect x="720" y="560" width="160" height="190" fill="#2a2420"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${672 + k * 54}" y="${352 + (k % 2) * 20}" width="40" height="14" fill="${OYAD}" opacity=".7"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="300" y="300" width="90" height="120" fill="#5a4330"/><path d="M286 306L345 256L404 306Z" fill="#4a3526"/><circle cx="345" cy="362" r="30" fill="${PAPER}"/><path d="M345 362V340M345 362L362 370" stroke="${INK}" stroke-width="4"/><path d="M340 420v60M352 420v74" stroke="#4a3526" stroke-width="3"/></g>
        <circle cx="800" cy="140" r="260" fill="url(#sb-lamp)" opacity=".55"/><path d="M800 70V120" stroke="${INK}" stroke-width="4"/><path d="M770 120H830L815 150H785Z" fill="${WARM}"/>
        ${fig({ x: 250, y: 790, h: 380, body: 'suit', top: 'hair', glasses: true, pose: 'reach', hold: 'letter' })}
        ${fig({ x: 930, y: 792, h: 410, body: 'knick', top: 'hunt', pose: 'wave', hold: 'env', flip: true })}${fig({ x: 1150, y: 788, h: 330, body: 'dress', coat: true, top: 'bun', pose: 'reach', hold: 'env', flip: true })}
        ${fig({ x: 1330, y: 796, h: 450, body: 'smock', top: 'beret', pose: 'wave', hold: 'env', flip: true })}
        <g fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8"><circle cx="819" cy="348" r="48"/><circle cx="1031" cy="536" r="42"/><circle cx="1208" cy="308" r="50"/></g>
        <text x="1010" y="250" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${RED}">같은 봉투!</text>
        <g filter="url(#sb-cut)"><path d="M150 230h320a24 24 0 0 1 24 24v60a24 24 0 0 1 -24 24h-220l-30 34 4-34h-74a24 24 0 0 1 -24 -24v-60a24 24 0 0 1 24 -24z" fill="${PAPER}"/></g>
        <text x="310" y="296" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${INK}">"부른 적이 없는데…"</text>`)) },

    // 6. 그날 일어난 일(2) — 협박장
    { cap: '“무서운 범죄가 일어나려 하고 있네.” 가즈마는 봄에 온 협박장을 꺼냈다.', dark: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a221e"/><circle cx="260" cy="470" r="420" fill="url(#sb-lamp)" opacity=".6"/>
        ${fig({ x: 1420, y: 1060, h: 1000, body: 'suit', top: 'hair', glasses: true, flip: true, color: '#17110e' })}
        <path d="M0 900L120 560H1480L1600 900Z" fill="${WALNUT}"/><path d="M120 560H1480" stroke="#6b4c34" stroke-width="6"/>
        <g filter="url(#sb-cut)"><ellipse cx="250" cy="640" rx="70" ry="16" fill="#3a3937"/><path d="M224 640L236 560H264L276 640Z" fill="#8a7a60"/><path d="M232 560C214 520 220 470 250 456C280 470 286 520 268 560Z" fill="#f4e6c0" opacity=".85"/><path d="M250 540C240 524 244 506 250 498C256 506 260 524 250 540Z" fill="#f08a3a"/></g>
        <g transform="rotate(-7 560 640)" filter="url(#sb-cut)"><rect x="380" y="470" width="350" height="400" fill="#f1e8d2"/>${Array.from({ length: 11 }, (_, k) => `<path d="M${404 + k * 30} 486V854" stroke="#c0604a" stroke-width="2" opacity=".75"/>`).join('')}
          <text x="555" y="590" text-anchor="middle" font-family="Nanum Pen Script" font-size="46" fill="${INK}">무서운 범죄가</text><text x="555" y="646" text-anchor="middle" font-family="Nanum Pen Script" font-size="46" fill="${INK}">일어나려 하고 있네.</text><text x="680" y="830" text-anchor="end" font-family="Nanum Pen Script" font-size="36" fill="${INK}">가즈마</text></g>
        <g transform="rotate(5 1060 640)" filter="url(#sb-cut)"><rect x="1040" y="660" width="380" height="200" fill="#d9c8a0"/><circle cx="1350" cy="720" r="44" fill="none" stroke="#9a3a2a" stroke-width="4"/><text x="1350" y="728" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="22" fill="#9a3a2a">N마치</text>
          <rect x="820" y="400" width="440" height="380" fill="#f6f0e0"/>${Array.from({ length: 8 }, (_, k) => `<path d="M836 ${470 + k * 40}H1244" stroke="#8ea0b4" stroke-width="2"/>`).join('')}
          <text x="1040" y="458" text-anchor="middle" font-family="Nanum Pen Script" font-size="54" fill="${INK}">오카지 님은 누가 죽였나.</text>
          ${[[900, 520, 70], [1010, 530, 90], [1140, 522, 60], [880, 600, 50], [990, 610, 110], [1170, 600, 70], [940, 690, 90], [1100, 690, 80]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="13" fill="#24304a" opacity=".55"/>`).join('')}</g>`, '#2a221e') },

    // 7. 그날 일어난 일(3) — 폭포 소리의 밤, 11시 15분
    { cap: '밤 열한 시 십오 분, 계단 쪽에서 샹송과 뛰어 내려오는 발소리가 들렸다. 이내 폭포 소리뿐이었다.', dark: true, svg: () => page(`
        <defs>${haze}</defs><rect width="1600" height="900" fill="url(#sb-night)"/>${[[200, 160], [520, 110], [700, 210], [1480, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff7dd"/>`).join('')}
        <path d="M600 900V330C760 250 860 150 1000 120C1160 90 1300 140 1420 220C1500 270 1560 280 1620 280V900Z" fill="#1b2738"/>
        <path d="M980 180L1010 160L1050 150L1120 166L1150 210L1180 214L1240 200L1330 214L1380 260L1400 590H960Z" fill="#131c29"/>
        ${fall(1060, 172, 590, 64, '#26344a')}${fall(1296, 222, 590, 54, '#26344a')}
        <path d="M940 590C1100 570 1300 570 1500 600L1480 650C1300 640 1100 640 960 650Z" fill="#1d3a3a"/>
        <g fill="none" stroke="#dfe8e6" stroke-width="5" opacity=".45" stroke-linecap="round">${[60, 110, 160].map((r) => `<path d="M${1060 - r * 1.6} ${520 - r * 0.6}Q${1060 - r * 2} ${520} ${1060 - r * 1.6} ${520 + r * 0.6}"/>`).join('')}</g>
        <text x="1180" y="726" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="72" fill="#dfe8e6" opacity=".6" transform="rotate(-4 1180 726)">쏴아아아</text>
        ${yokan(40, 760, 1.08, { lit: [2, 6] })}
        ${note(600, 360, 1.5)}${note(660, 300, 1.2)}${note(560, 280, 1.1)}${note(700, 240, 0.9)}
        ${toro(860, 820, 0.7, true)}${pine(1430, 900, 0.95, '#0b120c')}
        <path d="M0 760H1600V900H0Z" fill="#0b120c"/>
        <g filter="url(#sb-cut)"><circle cx="190" cy="250" r="96" fill="${GOLD}"/><circle cx="190" cy="250" r="82" fill="${PAPER}"/></g>
        ${Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2; return `<rect x="${n1(190 + Math.sin(a) * 68 - 3)}" y="${n1(250 - Math.cos(a) * 68 - 6)}" width="6" height="12" fill="${INK}" transform="rotate(${k * 30} ${n1(190 + Math.sin(a) * 68)} ${n1(250 - Math.cos(a) * 68)})"/>`; }).join('')}
        <path d="M190 250L178 210" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M190 250L252 250" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="190" cy="250" r="7" fill="${RED}"/>`) },

    // 8. 그날 일어난 일(4) — 이튿날 아침, 봉인된 문
    { cap: '이튿날 아침, 다마오의 비명. 오진이 제 방에서 죽어 있었고, 문엔 봉인이 붙었다.', sfx: 'thud', svg: () => page(`
        <rect width="1600" height="900" fill="#e4dcc8"/><rect width="1600" height="60" fill="#5a4330"/><rect y="230" width="1600" height="12" fill="${OAK}"/>${Array.from({ length: 40 }, (_, i) => `<rect x="${12 + i * 40}" y="248" width="12" height="12" fill="${OAK}" opacity=".8"/>`).join('')}
        <rect y="660" width="1600" height="90" fill="#d3c9b0"/><rect y="650" width="1600" height="12" fill="${OAK}"/><rect y="750" width="1600" height="150" fill="url(#sb-boards)"/><path d="M0 770H1600V850H0Z" fill="#6e2f2a"/><path d="M0 778H1600M0 842H1600" stroke="#8a4a3a" stroke-width="4"/>
        <rect x="40" y="290" width="150" height="330" fill="#f6ecd2"/><path d="M115 290V620M40 455H190" stroke="${OAK}" stroke-width="6"/><path d="M190 300L760 760H190Z" fill="#fff4d6" opacity=".35"/>
        ${[[330, 0], [1340, 0]].map(([x]) => `<g filter="url(#sb-cut)"><rect x="${x}" y="330" width="130" height="420" fill="${OAK}"/><rect x="${x + 14}" y="346" width="102" height="180" fill="#9a7448"/><rect x="${x + 14}" y="540" width="102" height="194" fill="#9a7448"/><circle cx="${x + 110}" cy="550" r="8" fill="${BRASS}"/></g>`).join('')}
        <g filter="url(#sb-cut)"><rect x="740" y="320" width="150" height="430" fill="${OAK}"/><rect x="756" y="336" width="118" height="190" fill="#9a7448"/><rect x="756" y="540" width="118" height="196" fill="#9a7448"/><circle cx="870" cy="560" r="9" fill="${BRASS}"/></g>
        <g filter="url(#sb-cut)"><rect x="700" y="510" width="230" height="40" fill="${SNOW}" transform="rotate(-28 815 530)"/><rect x="700" y="510" width="230" height="40" fill="${SNOW}" transform="rotate(28 815 530)"/></g>
        <circle cx="815" cy="530" r="26" fill="none" stroke="${RED}" stroke-width="5"/><text x="815" y="539" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${RED}">봉</text>
        <text x="815" y="470" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="200" fill="#5a4330" opacity=".15">?</text>
        ${fig({ x: 970, y: 790, h: 360, body: 'suit', top: 'police', pose: 'reach', flip: true })}
        ${fig({ x: 590, y: 792, h: 330, body: 'dress', top: 'bob', pose: 'face', belt: '#8a6a44' })}
        ${fig({ x: 1110, y: 796, h: 350, body: 'suit', top: 'hair', glasses: true, flip: true, pose: 'shock' })}${fig({ x: 1210, y: 790, h: 320, body: 'kimono', top: 'bun', flip: true, obi: '#5a6a7a' })}
        ${fig({ x: 1480, y: 800, h: 420, body: 'smock', top: 'beret', flip: true })}${fig({ x: 450, y: 788, h: 350, body: 'suit', top: 'hair', flip: true, pose: 'point' })}`) },

    // 9. 남은 것들 — 같은 봉투, 빈 서랍, 먼지 위의 방울
    { cap: '그날부터 이상한 것들이 하나씩 눈에 띄기 시작했다.', svg: () => page(`
        <rect width="1600" height="900" fill="${SEPIA}"/>
        ${[[330, 430, 'env'], [800, 430, 'drawer'], [1270, 430, 'bell']].map(([x, y, k]) => { const id = uid('lens'); return `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="${id}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#${id})">${k === 'env' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#7a5a3a"/>
              <g transform="rotate(-8 ${x} ${y})"><rect x="${x - 40}" y="${y - 150}" width="120" height="70" fill="#e8dcc0" transform="rotate(16 ${x} ${y})"/><rect x="${x - 70}" y="${y - 130}" width="120" height="70" fill="#efe4cc" transform="rotate(-6 ${x} ${y})"/>
                <rect x="${x - 160}" y="${y - 80}" width="320" height="200" fill="#d9c8a0"/><text x="${x - 140}" y="${y - 44}" font-family="Gowun Batang" font-size="22" fill="#5a4a36">투어리스트 뷰로</text>
                <text x="${x}" y="${y + 40}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="34" fill="${INK}">우타가와 님 의뢰</text><rect x="${x - 140}" y="${y + 80}" width="280" height="8" fill="${RED}" opacity=".7"/></g>`
            : k === 'drawer' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${WALNUT}"/><rect x="${x - 170}" y="${y - 150}" width="340" height="300" fill="#2e2018"/><rect x="${x - 150}" y="${y - 130}" width="300" height="260" fill="#5e4430"/>
              <rect x="${x - 130}" y="${y - 110}" width="140" height="190" fill="#f1e8d2" transform="rotate(-5 ${x} ${y})"/>${[0, 1, 2, 3].map((k2) => `<path d="M${x - 110 + k2 * 30} ${y - 104}V${y + 76}" stroke="#c0604a" stroke-width="2" transform="rotate(-5 ${x} ${y})"/>`).join('')}
              <circle cx="${x + 70}" cy="${y + 10}" r="46" fill="none" stroke="${PAPER}" stroke-width="5" stroke-dasharray="10 9"/>${[[100, -30], [118, 40], [40, 60]].map(([a, b]) => `<path d="M${x + 70} ${y + 10}L${x + a} ${y + b}" stroke="${PAPER}" stroke-width="5" stroke-dasharray="8 8" opacity=".8"/>`).join('')}
              <text x="${x + 70}" y="${y + 24}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#4a3a2c"/>${Array.from({ length: 60 }, (_, i) => { const r = rnd(40 + i); return `<circle cx="${n1(x - 190 + r() * 380)}" cy="${n1(y - 190 + r() * 380)}" r="${n1(2 + r() * 3)}" fill="#9a8a72" opacity=".55"/>`; }).join('')}
              <path d="M${x - 180} ${y + 40}C${x - 60} ${y - 10} ${x + 60} ${y + 10} ${x + 180} ${y - 40}" stroke="#2e241a" stroke-width="70" fill="none" opacity=".75"/>
              <g filter="url(#sb-cut)"><circle cx="${x}" cy="${y}" r="44" fill="${BRASS}"/><path d="M${x - 40} ${y + 6}H${x + 40}" stroke="#6a5222" stroke-width="6"/><circle cx="${x}" cy="${y + 20}" r="7" fill="#3a2a12"/><path d="M${x} ${y + 20}V${y + 40}" stroke="#3a2a12" stroke-width="5"/><path d="M${x - 10} ${y - 42}A10 10 0 1 1 ${x + 10} ${y - 42}" stroke="${BRASS}" stroke-width="6" fill="none"/></g><circle cx="${x - 16}" cy="${y - 16}" r="10" fill="#f0dca0" opacity=".7"/>`}</g>`; }).join('')}
        <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="720">같은 봉투, 이어진 표 번호</text><text x="800" y="720">서랍에서 사라진 열쇠 묶음</text><text x="1270" y="720">침대 밑 먼지 위의 작은 방울</text></g>`, SEPIA) },

    // 10. 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="650" y="330" width="300" height="220" fill="#f3ead3"/><rect x="666" y="346" width="268" height="160" fill="#3a3a52"/></g>
        <g transform="translate(666 346)"><rect width="268" height="160" fill="#4a4561"/>${yokan(40, 140, 0.3, { lit: [1, 5, 12] })}</g>
        <rect x="666" y="486" width="268" height="20" fill="#1d2a1e"/>
        <circle cx="800" cy="338" r="12" fill="${RED}"/><text x="800" y="536" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${INK}">우타가와 댁</text>
        ${[[300, 230, '누가 가즈마의 이름으로|손님들을 불렀을까?', -4], [1300, 230, '사라진 열쇠 묶음은|누구 손에?', 3], [300, 650, '왜 하필|오진이었을까?', 2], [1300, 650, '죽음들은 정말|서로 이어지지 않을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 200}" y="${y - 100}" width="400" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="50" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 11. 탐정 — 소설가 야시로와 정류장 시각표판
    { cap: '소설가 야시로. 탐정 고세 박사는 내일 온다. 먼저 정류장 시각표판부터 보자.', svg: () => page(`
        <defs><linearGradient id="sb-fz-morn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb2c4"/><stop offset=".6" stop-color="#e0d6bc"/><stop offset="1" stop-color="#efe0bc"/></linearGradient>${haze}</defs>
        <rect width="1600" height="900" fill="url(#sb-fz-morn2)"/>${ridge(420, 150, '#8b9aab', 7, 5)}${ridge(520, 110, '#61745a', 13, 7)}
        <path d="M0 640C400 620 1000 640 1600 620V900H0Z" fill="#b39d74"/><path d="M0 760C500 740 1100 770 1600 740V900H0Z" fill="#6c7a4c"/>
        ${bus(1260, 650, 0.42)}
        <g filter="url(#sb-cut)"><rect x="1036" y="300" width="12" height="470" fill="${INK}"/><circle cx="1042" cy="290" r="66" fill="${PAPER}" stroke="${INK}" stroke-width="7"/><rect x="1056" y="380" width="250" height="300" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="1046" y="370" width="270" height="18" fill="#4a3a2a"/></g>
        <text x="1042" y="302" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="34" fill="${INK}">N무라</text>
        <text x="1181" y="430" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${INK}">여름 시각표</text>${[0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M1080 ${466 + k * 28}H${1180 + (k % 3) * 40}" stroke="#8a7a60" stroke-width="5" stroke-dasharray="${k % 2 ? '30 12' : '46 10'}"/>`).join('')}
        <circle cx="1181" cy="530" r="190" fill="none" stroke="${GOLD}" stroke-width="10" stroke-dasharray="4 14" opacity=".9"/>
        ${fig({ x: 520, y: 900, h: 470, body: 'suit', top: 'fedora', pose: 'book', hold: 'tele' })}${fig({ x: 380, y: 880, h: 400, body: 'kimono', top: 'bun' })}
        ${fig({ x: 820, y: 800, h: 250, body: 'shirt', top: 'cap', flip: true, jige: true })}
        <g transform="rotate(-6 640 300)" filter="url(#sb-cut)"><rect x="470" y="220" width="370" height="140" fill="#f3ecdc"/><rect x="470" y="220" width="370" height="30" fill="#c9b892"/></g>
        <g transform="rotate(-6 640 300)" font-family="Gowun Batang" fill="${INK}"><text x="490" y="243" font-size="22" font-weight="700">전보  도쿄 발</text><text x="655" y="310" text-anchor="middle" font-size="30" font-weight="700">내일 10시 N마치 도착</text><text x="820" y="346" text-anchor="end" font-size="28" font-weight="700">고세</text></g>`) },

    // 12. 빈 진상 페이지
    { cap: '첫 장에 적힌 것은 저택으로 향하던 손님들의 이름이다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['초대받지 않은|손님', '고양이 방울', '폭포 소리', '그 밤의 고함', '8월 9일'].map((t, i) => { const x = 190 + i * 305; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="180" width="240" height="320" rx="6" fill="${SEPIA}"/></g><rect x="${x - 104}" y="196" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="380" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          ${t.split('|').map((l, k) => `<text x="${x}" y="${552 + k * 32}" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${l}</text>`).join('')}`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
