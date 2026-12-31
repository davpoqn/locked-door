// 〈화이트 게이블스〉 시작 그림책 — 20세기 초 6월, 잉글랜드 남쪽 바닷가 말스톤의 별장. 인물·관계·그 밤·남은 흔적·질문·탐정, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 누가·어떻게·왜는 그리지 않는다(플레이하며 채운다).
G.registerStory('05-trent', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, page, person, tie, HEAD } = K;
  const LITE = '#e9dfc8', BRICK = '#8a4a3a';

  // ───────── 옆얼굴(200×240 상자, 오른쪽을 본다) ─────────
  const P = {
    manderson: `<g transform="translate(-6 -8) scale(1.05)"><path d="${HEAD}"/>
      <path d="M64 122C56 74 82 40 122 38C148 38 164 52 166 70C150 66 132 66 116 70C96 74 82 92 78 124Z"/>
      <path d="M124 150C140 158 158 158 167 152C169 164 165 175 154 179C140 181 130 177 124 168Z"/></g>
      <path d="M130 190L162 198L152 216L132 206Z" fill="${LITE}"/><path d="M144 204l10 30-12 4-6-30Z"/>`,
    mabel: `<path d="${HEAD}"/>
      <path d="M56 160C38 92 70 32 124 30C154 30 172 52 168 84C150 76 128 76 112 86C98 96 90 118 90 152Z"/>
      <ellipse cx="66" cy="150" rx="30" ry="25"/>
      <path d="M92 78C116 56 146 56 169 76" stroke="${LITE}" stroke-width="5" fill="none"/>
      <path d="M116 176C124 168 142 168 150 176L156 204L112 204Z"/>`,
    marlowe: `<path d="${HEAD}"/>
      <path d="M66 120C56 62 90 22 134 26C160 28 174 46 170 66C152 54 128 54 110 60C92 66 80 90 78 120Z"/>
      <path d="M134 188L160 196L152 214L134 204Z" fill="${LITE}"/>`,
    cupples: `<path d="${HEAD}"/>
      <path d="M164 96L185 121L172 125Z"/>
      <path d="M68 124C60 100 68 84 84 86C80 102 82 118 90 138Z"/>
      <path d="M130 162C142 170 155 168 163 159C166 176 160 196 150 210C143 196 136 182 130 170Z"/><path d="M150 206L147 222M141 196L136 212" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M128 186L148 190" stroke="${LITE}" stroke-width="4"/>`,
    bunner: `<path d="${HEAD}"/>
      <path d="M66 118C60 70 86 38 122 36C146 36 162 50 165 66C142 58 112 60 94 72C80 82 74 100 76 120Z"/>
      <path d="M166 137L200 129L202 137L168 145Z"/><circle cx="202" cy="133" r="4.5" fill="#c8641e"/>
      <path d="M196 122C204 110 190 100 198 86C204 78 198 70 202 62" stroke="${INK}" stroke-width="3" fill="none" opacity=".45"/>
      <path d="M134 188L156 194L148 210L134 202Z" fill="${LITE}"/>`,
    martin: `<path d="${HEAD}"/>
      <path d="M68 116C62 72 86 40 122 38C148 38 164 52 165 68C140 60 112 60 94 70C80 80 74 96 76 116Z"/>
      <path d="M80 62C104 46 132 42 154 50" stroke="${LITE}" stroke-width="2.5" fill="none" opacity=".55"/>
      <path d="M130 184L164 190L158 208L132 202Z" fill="${LITE}"/><path d="M148 199l-13-9v18zm0 0l13-9v18z"/>`,
    murch: `<path d="M56 240C54 200 64 180 84 174L134 180C152 188 182 198 194 240Z"/><path d="${HEAD}"/>
      <path d="M84 62C82 16 156 10 160 58Z"/><ellipse cx="120" cy="60" rx="64" ry="10"/>
      <path d="M154 130C166 134 180 134 186 129C182 141 166 143 156 138Z"/>`,
  };
  // 카메오(이름 칸은 이름 길이에 맞춘다, 소개 글은 '|'로 두 줄). mourn = 검은 띠(고인)
  function cam(cx, cy, key, name, line, s = 1, mourn = false) {
    const rx = 92 * s, ry = 112 * s, id = `sb-trent-c${key}${cx}`, nw = Math.max(210, name.length * 25 + 40);
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LITE}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      ${mourn ? `<g transform="translate(${cx} ${cy - ry - 12})" fill="${INK}" filter="url(#sb-cut)"><path d="M0 0L-32 -17V17Z"/><path d="M0 0L32 -17V17Z"/><path d="M-4 2L-18 40L-9 42L0 8Z"/><path d="M4 2L18 40L9 42L0 8Z"/><circle r="8"/></g>` : ''}
      <rect x="${cx - nw / 2}" y="${cy + ry + 22}" width="${nw}" height="42" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 51}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="${PAPER}">${name}</text>
      ${line.split('|').map((l, i) => `<text x="${cx}" y="${cy + ry + 96 + i * 31}" text-anchor="middle" font-family="Gowun Batang" font-size="23" fill="${INK}">${l}</text>`).join('')}</g>`;
  }
  // 붉은 물음표와 손글씨 질문
  const ask = (x, y, t, fs = 36) => `<circle cx="${x}" cy="${y}" r="32" fill="${RED}"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="38" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 76}" text-anchor="middle" font-family="Nanum Pen Script" font-size="${fs}" fill="${RED}">${t}</text>`;
  const dash = (d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;

  // ───────── 화이트 게이블스: 칙칙한 붉은 벽돌 2층집, 앞으로 나온 흰 박공 둘. (x, y) = 왼쪽 아래, 폭 520·s ─────────
  function gables(x, y, s = 1, o = {}) {
    const brick = o.brick || BRICK, roof = o.roof || '#4a2c26', white = o.white || '#e9e4d6', lit = o.lit || [];
    const win = (k, wx, wy, w, h) => { const on = lit.includes(k); return `<rect x="${wx - 4}" y="${wy - 4}" width="${w + 8}" height="${h + 8}" fill="${white}"/><rect x="${wx}" y="${wy}" width="${w}" height="${h}" fill="${on ? WARM : '#2a2f44'}"/><path d="M${wx + w / 2} ${wy}V${wy + h}M${wx} ${wy + h * 0.45}H${wx + w}" stroke="${white}" stroke-width="4"/>${on ? `<circle cx="${wx + w / 2}" cy="${wy + h / 2}" r="${w * 1.3}" fill="url(#sb-lamp)" opacity=".75"/>` : ''}`; };
    return `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sb-cut)">
      <rect x="236" y="-372" width="36" height="96" fill="${brick}"/><rect x="230" y="-380" width="48" height="12" fill="${roof}"/>
      <rect x="452" y="-330" width="30" height="70" fill="${brick}"/><rect x="447" y="-338" width="40" height="10" fill="${roof}"/>
      <path d="M-8 -228L62 -296H458L528 -228Z" fill="${roof}"/>
      <rect x="0" y="-232" width="520" height="232" fill="${brick}"/>
      <path d="M8 -226L110 -356L212 -226Z" fill="${white}"/><path d="M308 -226L410 -356L512 -226Z" fill="${white}"/>
      <path d="M-4 -220L110 -366L224 -220M296 -220L410 -366L524 -220" fill="none" stroke="${roof}" stroke-width="14" stroke-linejoin="round"/>
      <path d="M222 -112L260 -136L298 -112Z" fill="${white}"/><rect x="238" y="-110" width="44" height="110" fill="#3a2418"/></g>
      ${win(0, 50, -100, 112, 70)}${win(1, 358, -100, 112, 70)}${win(2, 72, -206, 76, 60)}${win(3, 372, -206, 76, 60)}${win(4, 244, -200, 32, 50)}${win(5, 90, -310, 40, 46)}${win(6, 390, -310, 40, 46)}</g>`;
  }
  const poplar = (x, y, h, c) => `<g filter="url(#sb-cut)" fill="${c}"><rect x="${x - 5}" y="${y - h * 0.25}" width="10" height="${h * 0.25}"/><path d="M${x} ${y - h}C${x + h * 0.15} ${y - h * 0.7} ${x + h * 0.14} ${y - h * 0.32} ${x} ${y - h * 0.18}C${x - h * 0.14} ${y - h * 0.32} ${x - h * 0.15} ${y - h * 0.7} ${x} ${y - h}Z"/></g>`;
  // 바다의 구멍 뚫린 큰 바위
  const pierced = (x, y, s, c, hole) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><path d="M-120 0C-112 -60 -76 -112 -12 -120C50 -126 100 -82 112 0Z" fill="${c}"/><path d="M-34 0C-32 -40 -8 -60 14 -58C36 -56 46 -30 46 0Z" fill="${hole}"/></g>`;
  const stars = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('');

  // ───────── 투어러 자동차(오른쪽을 본다). (x, y) = 바닥 ─────────
  function car(x, y, s = 1) {
    const wheel = (cx) => `<circle cx="${cx}" cy="-46" r="46" fill="${INK}"/><circle cx="${cx}" cy="-46" r="31" fill="none" stroke="#6b6a72" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 6, c = Math.cos(a) * 31, d = Math.sin(a) * 31; return `<path d="M${(cx + c).toFixed(1)} ${(-46 + d).toFixed(1)}L${(cx - c).toFixed(1)} ${(-46 - d).toFixed(1)}" stroke="#6b6a72" stroke-width="3"/>`; }).join('')}<circle cx="${cx}" cy="-46" r="8" fill="#6b6a72"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sb-cut)" fill="${INK}">
      <path d="M38 -150L38 -208Q40 -232 66 -232Q90 -230 92 -208L90 -150Z"/><circle cx="68" cy="-252" r="19"/><ellipse cx="68" cy="-264" rx="30" ry="5"/><path d="M52 -264Q54 -292 68 -292Q84 -292 86 -264Z"/>
      <path d="M150 -150L150 -205Q152 -228 175 -228Q196 -226 196 -205L192 -150Z"/><circle cx="178" cy="-246" r="17"/><path d="M160 -252Q178 -272 196 -252L210 -250L160 -246Z"/>
      <path d="M186 -212L204 -182" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
      <rect x="10" y="-100" width="352" height="24" rx="6"/><path d="M10 -100V-150Q10 -172 32 -172H122L132 -100Z"/><path d="M18 -150V-196Q20 -212 40 -212H62V-150Z"/>
      <path d="M132 -100V-152H204L218 -100Z"/><rect x="134" y="-196" width="26" height="50" rx="8"/>
      <path d="M216 -100V-150H330Q354 -148 358 -124V-100Z"/><rect x="352" y="-156" width="13" height="58" rx="3"/>
      <path d="M210 -142L188 -180" stroke="${INK}" stroke-width="7"/><ellipse cx="186" cy="-182" rx="6" ry="20" transform="rotate(-30 186 -182)"/>
      <path d="M10 -72Q70 -132 132 -72M238 -72Q300 -132 362 -72" stroke="${INK}" stroke-width="11" fill="none"/><rect x="126" y="-74" width="118" height="9"/>
      <path d="M352 -150L368 -166" stroke="${INK}" stroke-width="6"/></g>
      <path d="M220 -150L230 -218H236L226 -150Z" fill="#9aa6c0" opacity=".7"/>
      <circle cx="372" cy="-170" r="14" fill="${WARM}"/>
      ${wheel(70)}${wheel(300)}</g>`;
  }

  // ───────── 서재(일요일 밤 11시 15분) ─────────
  function library() {
    // 롤톱 책상 앞 회전의자에 앉은 사람(왼쪽, 책상 쪽을 본다)
    const sitter = `<g fill="${INK}" filter="url(#sb-cut)">
        <path d="M770 632L812 632L806 482Q802 462 780 462L756 466Q744 478 746 502Z"/><circle cx="764" cy="438" r="28"/>
        <path d="M790 600H706V634H790Z"/><path d="M706 618L694 736" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><ellipse cx="684" cy="740" rx="24" ry="8"/>
        <path d="M796 486L808 540L780 452" stroke="${INK}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M760 492L722 560L686 580" stroke="${INK}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
      <path d="M776 470Q700 560 612 578" stroke="${INK}" stroke-width="3" fill="none"/>`;
    const chair = `<g fill="#3b2a1c" filter="url(#sb-cut)"><rect x="812" y="510" width="14" height="128"/><rect x="700" y="628" width="126" height="14"/><rect x="756" y="642" width="12" height="66"/><path d="M712 742L762 704L812 742" stroke="#3b2a1c" stroke-width="10" fill="none"/></g>`;
    const desk = `<g filter="url(#sb-cut)"><path d="M466 588V468Q466 448 488 448H540Q610 470 656 540L684 588Z" fill="#7a5a36"/>
        <g stroke="#5e4428" stroke-width="4"><path d="M486 470H556M486 500H586M486 530H612M486 560H640M520 452V588M560 462V588"/></g>
        <rect x="456" y="584" width="238" height="18" fill="#5e4428"/><rect x="466" y="602" width="58" height="140" fill="#7a5a36"/><rect x="626" y="602" width="58" height="140" fill="#7a5a36"/>
        <g fill="#5e4428"><rect x="474" y="622" width="42" height="34"/><rect x="474" y="672" width="42" height="34"/><rect x="634" y="622" width="42" height="34"/><rect x="634" y="672" width="42" height="34"/></g>
        <g fill="${INK}"><ellipse cx="606" cy="584" rx="16" ry="5"/><rect x="603" y="524" width="7" height="60"/><path d="M606 522L628 512V536Z"/></g></g>`;
    const shelves = `<g filter="url(#sb-cut)"><rect x="850" y="250" width="180" height="492" fill="#4e3a24"/>${[0, 1, 2, 3].map((r) => `<rect x="862" y="${276 + r * 112}" width="156" height="88" fill="#2a1f14"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((b) => `<rect x="${866 + b * 17}" y="${284 + r * 112 + (b % 3) * 4}" width="13" height="${78 - (b % 3) * 4}" fill="${['#6e2a26', '#3f5a3a', '#7a5a36', '#2e3a5a', '#8a6a42'][(b + r) % 5]}"/>`).join('')}`).join('')}</g>`;
    const hh = 337.5 * Math.PI / 180;
    const fire = `<g filter="url(#sb-cut)"><rect x="1060" y="526" width="190" height="216" fill="#33261a"/><rect x="1108" y="600" width="94" height="142" fill="#120d0a"/><rect x="1046" y="512" width="218" height="16" fill="#4e3a24"/>
        <path d="M1126 512V472Q1155 430 1184 472V512Z" fill="#4e3a24"/></g><circle cx="1155" cy="480" r="21" fill="${PAPER}"/>
        <path d="M1155 480L1171 480M1155 480L${(1155 + Math.sin(hh) * 12).toFixed(1)} ${(480 - Math.cos(hh) * 12).toFixed(1)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    const door = `<rect x="1300" y="420" width="104" height="322" fill="#f6dfa0" opacity=".55"/><path d="M1300 420L1270 432V748L1300 742Z" fill="#5a4330" filter="url(#sb-cut)"/><path d="M1340 742L1180 772H1460L1404 742Z" fill="#ffe3a0" opacity=".18"/>`;
    const martin = person({ kind: 'man', x: 1352, y: 742, h: 300, flip: true, pose: 'reach' }) +
      `<g filter="url(#sb-cut)"><rect x="1196" y="512" width="80" height="7" fill="#a8843e"/><path d="M1212 512V488Q1212 478 1218 474V464H1226V474Q1232 478 1232 488V512Z" fill="#c9b27a" opacity=".9"/><rect x="1244" y="492" width="16" height="20" fill="#dfe8ea" opacity=".8"/></g>`;
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>${stars([[90, 120], [300, 70], [1500, 110], [1380, 60]])}
      <g filter="url(#sb-cut)"><path d="M120 190L800 150L1480 190L1480 760L120 760Z" fill="#2a2433"/></g>
      <rect x="150" y="200" width="1300" height="550" fill="#4e5a40"/><rect x="150" y="572" width="1300" height="178" fill="#4e3a24"/><path d="M150 572H1450" stroke="#33261a" stroke-width="6"/>
      <rect x="180" y="300" width="200" height="442" fill="#16223c"/><circle cx="300" cy="380" r="26" fill="#f3e6c4"/><path d="M180 640C240 610 320 620 380 600V742H180Z" fill="#0e1622"/>
      <g fill="#e9e4d6"><rect x="172" y="292" width="216" height="10"/><rect x="276" y="300" width="8" height="442"/><rect x="180" y="420" width="200" height="6"/><rect x="180" y="560" width="200" height="6"/></g>
      <path d="M180 300L132 330V760L180 742Z" fill="#cfd6e2" opacity=".25"/>
      <path d="M200 742L380 742L620 772L240 772Z" fill="#a8b8e0" opacity=".14"/>
      <circle cx="760" cy="300" r="330" fill="url(#sb-lamp)" opacity=".75"/>
      <path d="M760 200V250" stroke="${INK}" stroke-width="4"/><path d="M724 262Q760 240 796 262" stroke="#a8843e" stroke-width="6" fill="none"/>${[724, 760, 796].map((x) => `<circle cx="${x}" cy="270" r="9" fill="${WARM}"/>`).join('')}
      ${shelves}${fire}${door}
      <rect x="150" y="742" width="1300" height="30" fill="#6b4a2e"/><rect x="420" y="742" width="520" height="12" fill="#6e2a26" opacity=".8"/>
      ${desk}${chair}${sitter}${martin}
      <rect x="150" y="200" width="1300" height="550" fill="none" stroke="${INK}" stroke-width="16"/>`;
  }

  // ───────── 남은 것들(돋보기 속) ─────────
  const lens = (x, y, i, bg, inner) => `
    <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
    <clipPath id="sb-trent-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
    <g clip-path="url(#sb-trent-lens${i})"><rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="${bg}"/><g transform="translate(${x} ${y})">${inner}</g></g>`;
  const shoe = `<g filter="url(#sb-cut)"><path d="M-150 66H136Q158 66 158 50L146 44H-130Z" fill="#2e1c10"/><rect x="-150" y="56" width="52" height="34" fill="#2e1c10"/>
      <path d="M-150 60C-162 0 -132 -46 -90 -46L-24 -46C8 -46 40 -24 84 6C124 28 156 38 156 54L-150 60Z" fill="#6a3e22"/>
      <path d="M-120 -30C-100 -40 -60 -40 -40 -36" stroke="#9a6a44" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${[[-16, -40], [4, -32], [24, -20], [44, -8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="#1b1008"/>`).join('')}
      <g stroke="#e3d3a8" stroke-width="5" fill="none" stroke-linecap="round"><path d="M-16 -40L24 -20M4 -32L44 -8M-16 -40L4 -32"/>
        <path d="M30 -30C64 -100 140 -86 100 -36C88 -22 54 -24 30 -30"/><path d="M30 -30C16 -46 2 -44 12 -30"/><path d="M30 -30C44 20 18 60 52 96"/><path d="M30 -30L20 -10"/></g></g>`;
  const teeth = (() => {
    let t = '';
    for (let k = 0; k <= 10; k++) { const u = k / 10, px = (1 - u) * (1 - u) * -78 + 2 * (1 - u) * u * 0 + u * u * 78, py = (1 - u) * (1 - u) * 70 + 2 * (1 - u) * u * -50 + u * u * 70; t += `<rect x="${(px - 8).toFixed(1)}" y="${(py - 16).toFixed(1)}" width="16" height="20" rx="5" fill="#f6f0e0" stroke="#bfb39a" stroke-width="1.5"/>`; }
    return `<path d="M-104 -10Q-104 120 0 120Q104 120 104 -10Z" fill="#cfe0e8" opacity=".5"/>
      <path d="M-62 74Q0 -14 62 74Z" fill="#c9a64a"/><path d="M-80 72Q0 -52 80 72" stroke="#c87a7a" stroke-width="16" fill="none"/>${t}
      <path d="M-104 -10Q-104 120 0 120Q104 120 104 -10" stroke="#f4fbff" stroke-width="5" fill="none"/><ellipse cy="-10" rx="104" ry="24" fill="#e8f4f8" opacity=".35" stroke="#f4fbff" stroke-width="5"/>
      <path d="M-96 30Q0 52 96 30" stroke="#f4fbff" stroke-width="3" fill="none" opacity=".7"/>`;
  })();
  const vest = `<path d="M-200 -200H-40L0 -120L40 -200H200V200H-200Z" fill="#5e4630"/><path d="M-40 -200L0 -120L40 -200Z" fill="#efe4cc"/><path d="M0 -120V200" stroke="#3e2e1e" stroke-width="5"/>
      ${[-80, -30, 20, 70, 120].map((b) => `<circle cx="0" cy="${b}" r="9" fill="#2a1e14" stroke="#8a7050" stroke-width="2"/>`).join('')}
      <rect x="-150" y="18" width="104" height="14" rx="3" fill="#3e2e1e"/><rect x="46" y="18" width="104" height="14" rx="3" fill="#3e2e1e"/><rect x="54" y="20" width="88" height="6" fill="#d8be86"/>
      <path d="M0 -30C-30 -26 -66 -40 -98 -38" stroke="#c9a64a" stroke-width="5" fill="none" stroke-dasharray="7 4"/>
      <g filter="url(#sb-cut)"><circle cx="-98" cy="2" r="32" fill="#c9a64a"/><circle cx="-98" cy="2" r="24" fill="#f1e3b4"/><rect x="-103" y="-40" width="10" height="12" rx="3" fill="#c9a64a"/></g>
      <path d="M-98 2V-14M-98 2L-86 8" stroke="${INK}" stroke-width="3"/><rect x="-156" y="26" width="116" height="44" fill="#5e4630"/><rect x="-150" y="18" width="104" height="14" rx="3" fill="#3e2e1e"/>`;

  // 바다를 향해 두 팔을 벌린 상복의 부인(오른쪽을 본다, 바람에 치맛자락이 왼쪽으로)
  const widow = (x, y, h) => `<g transform="translate(${x} ${y}) scale(${h})" fill="${INK}" filter="url(#sb-cut)">
      <path d="M-.03 -.84C-.07 -.83-.1 -.81-.1 -.77L-.055 -.58L.055 -.58L.1 -.77C.1 -.81.07 -.83.03 -.84Z"/>
      <path d="M-.06 -.6C-.14 -.44-.24 -.2-.3 0L.17 0C.15 -.2.11 -.45.06 -.6Z"/>
      <circle cy="-.91" r=".062"/><circle cx="-.05" cy="-.95" r=".04"/>
      <path d="M-.04 -.98C-.12 -.95-.17 -.84-.23 -.64C-.17 -.67-.11 -.75-.05 -.86Z"/>
      <g fill="none" stroke="${INK}" stroke-width=".04" stroke-linecap="round"><path d="M.09 -.78L.24 -.86L.38 -.98"/><path d="M-.09 -.78L-.23 -.87L-.35 -.99"/></g></g>`;

  // ───────── 장면들 ─────────
  const SCENES = [
    { cap: '별장 주인 맨더슨이 헛간 옆에서 숨진 채 발견됐다. 집사는 간밤에 그를 서재에서 봤다고 했다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>${stars([[110, 90], [330, 150], [560, 70], [760, 140], [980, 80], [1180, 150], [1500, 260]])}
        <circle cx="1410" cy="200" r="200" fill="url(#sb-lamp)" opacity=".3"/><circle cx="1410" cy="200" r="46" fill="#f3e6c4"/>
        <rect y="468" width="1600" height="432" fill="#34405f"/>${[[1300, 500, 160], [1380, 530, 110], [1330, 560, 170], [1420, 595, 90]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="4" fill="#f3e6c4" opacity=".45"/>`).join('')}
        ${pierced(1240, 540, 0.75, '#222a40', '#34405f')}<path d="M1460 470C1510 452 1560 448 1600 450V472H1460Z" fill="#283250"/>
        <path d="M0 498C220 470 520 470 760 492C880 503 960 516 1030 540L1070 590L1050 640L1100 720L1080 900H0Z" fill="#26304a"/>
        <path d="M1030 540L1070 590L1050 640L1100 720L1080 900H1170L1150 760L1104 660L1124 600L1076 548Z" fill="#46506e"/>
        ${poplar(392, 612, 300, '#1b2722')}${poplar(436, 606, 250, '#1b2722')}${poplar(936, 612, 290, '#1b2722')}${poplar(984, 612, 240, '#1b2722')}
        ${gables(440, 612, 0.92, { lit: [0, 2, 4] })}
        <path d="M0 900V686C260 664 600 656 1000 676L1060 900Z" fill="#18221a"/>
        <g fill="#22301f" filter="url(#sb-cut)">${Array.from({ length: 9 }, (_, i) => `<circle cx="${20 + i * 44}" cy="668" r="30"/>`).join('')}<rect x="0" y="664" width="400" height="34"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${780 + i * 44}" cy="672" r="28"/>`).join('')}<rect x="770" y="668" width="250" height="34"/></g>
        <g filter="url(#sb-cut)"><rect x="150" y="606" width="86" height="58" fill="#33402e"/><path d="M140 608L193 576L246 608Z" fill="#232a22"/></g>
        <path d="M230 900C330 800 520 706 650 650L712 650C620 712 486 800 430 900Z" fill="#b7a789"/>`) },

    { cap: '맨더슨과 아내 메이블은 몇 달째 사이가 서먹했다.', people: [['맨더슨', '바닷가 별장의 주인'], ['메이블', '맨더슨의 아내'], ['컵플스', '메이블의 고모부이자 내 친구'], ['존 마로', '맨더슨의 영국인 비서']], svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${tie(240, 380, 613, 380, '조카')}${tie(613, 380, 987, 380, '부부')}${tie(987, 380, 1360, 380, '비서')}
        ${cam(240, 360, 'cupples', '너새니얼 버턴 컵플스', '메이블의 고모부|트렌트의 오랜 친구', 0.9)}
        ${cam(613, 360, 'mabel', '메이블', '맨더슨의 젊은 아내|결혼한 지 5년', 0.9)}
        ${cam(987, 360, 'manderson', '시그스비 맨더슨', '미국의 거물 재벌|이 별장의 주인', 0.9, true)}
        ${cam(1360, 360, 'marlowe', '존 마로', '맨더슨의 비서|영국인 청년', 0.9)}
        <text x="800" y="338" text-anchor="middle" font-family="Nanum Pen Script" font-size="32" fill="${RED}">왜 차가워졌을까?</text>
        ${dash('M613 612Q987 830 1360 612')}${ask(987, 718, '부인과 비서, 둘은 어떤 사이?', 38)}`, '#e6d9bd') },

    { cap: '집사 마틴과 비서 버너가 있던 별장에 머치 경감이 달려왔다.', people: [['칼빈 버너', '맨더슨의 미국인 비서'], ['마틴', '귀가 밝은 집사'], ['머치', '휴가 중 달려온 경찰 경감']], svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        <path d="M985 220V830" stroke="#b8a57e" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
        ${cam(300, 360, 'bunner', '칼빈 버너', '또 한 명의 비서, 미국인|신문사에 소식을 알렸다', 0.9)}
        ${cam(690, 360, 'martin', '집사 마틴', '이 집의 집사|귀가 유난히 밝다', 0.9)}
        ${cam(1290, 360, 'murch', '머치 경감', '런던 경찰의 경감|휴가 중에 달려왔다', 0.9)}
        ${dash('M690 620V684')}${ask(690, 716, '그런데 아무 소리도 못 들었다?')}
        ${dash('M1290 620V684')}${ask(1290, 716, '떠돌이 강도의 짓일까?')}`, '#e6d9bd') },

    { cap: '6월의 어느 일요일 밤 열 시, 잉글랜드 남쪽 해안. 맨더슨은 비서 마로와 함께 별장에서 차를 몰고 나갔다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-night)"/>${stars([[80, 200], [260, 150], [520, 220], [700, 160], [950, 210], [1560, 330]])}
        <circle cx="1330" cy="250" r="300" fill="url(#sb-lamp)" opacity=".35"/><circle cx="1330" cy="250" r="72" fill="#f3e6c4"/>
        <rect y="540" width="1600" height="360" fill="#1c2846"/>${[[1250, 560, 160], [1290, 585, 90], [1230, 610, 200], [1300, 640, 120]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="5" fill="#f3e6c4" opacity=".5"/>`).join('')}
        ${pierced(1500, 570, 0.5, '#111a30', '#1c2846')}
        <path d="M0 560C240 520 520 520 760 548C900 562 1000 584 1100 614C1250 652 1450 664 1600 656V900H0Z" fill="#172036"/>
        ${poplar(110, 600, 230, '#0e1626')}${poplar(150, 596, 190, '#0e1626')}${poplar(500, 606, 240, '#0e1626')}
        ${gables(160, 606, 0.6, { lit: [0, 1, 2, 3], brick: '#5e3a34', roof: '#2a1c1e', white: '#c9c4b8' })}
        <path d="M360 610C600 640 800 700 1000 760C1200 812 1400 822 1600 816V880C1400 886 1150 872 950 832C760 790 560 700 330 622Z" fill="#8f8a78" opacity=".85"/>
        <path d="M1272 630L1600 560V780Z" fill="#ffe3a0" opacity=".22"/>
        ${car(900, 812, 1)}
        <g fill="#0a0f1c" filter="url(#sb-cut)">${Array.from({ length: 8 }, (_, i) => `<circle cx="${i * 60}" cy="880" r="46"/>`).join('')}<rect y="870" width="480" height="30"/></g>`) },

    { cap: '밤 열한 시 십오 분, 마틴은 서재에서 주인을 봤다고 했다. 잠시 뒤 위층으로 향하는 발소리를 들었다.', svg: () => page(library()) },

    { cap: '이튿날 아침, 맨더슨은 정원 헛간 옆에 쓰러져 있었다. 확인한 문은 모두 안에서 잠겨 있었다.', svg: () => page(`
        <linearGradient id="sb-trent-morn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93a9c8"/><stop offset=".7" stop-color="#e6d6b4"/><stop offset="1" stop-color="#f1e3c0"/></linearGradient>
        <rect width="1600" height="900" fill="url(#sb-trent-morn)"/><circle cx="1380" cy="300" r="260" fill="url(#sb-lamp)" opacity=".5"/>
        ${poplar(380, 600, 330, '#55704a')}${poplar(440, 600, 280, '#55704a')}${poplar(1500, 600, 320, '#55704a')}
        <g filter="url(#sb-cut)"><path d="M0 230L250 230L310 300V720H0Z" fill="${BRICK}"/><path d="M-10 230L120 150L270 230Z" fill="#e9e4d6"/><path d="M-20 236L120 142L280 236" stroke="#4a2c26" stroke-width="14" fill="none"/>
          <rect x="96" y="330" width="96" height="120" fill="#e9e4d6"/><rect x="104" y="338" width="80" height="104" fill="#2a2f44"/><path d="M144 338V442M104 384H184" stroke="#e9e4d6" stroke-width="5"/></g>
        <path d="M0 640C300 610 700 600 1000 612C1240 620 1450 612 1600 600V900H0Z" fill="#5e7a3a"/>
        <g fill="#3e5a2c" filter="url(#sb-cut)">${Array.from({ length: 14 }, (_, i) => `<circle cx="${330 + i * 92}" cy="604" r="${40 + (i % 3) * 8}"/>`).join('')}<rect x="330" y="600" width="1270" height="40"/></g>
        <path d="M860 710L1180 710L1440 760L1080 770Z" fill="#2e4226" opacity=".55"/>
        <g filter="url(#sb-cut)"><rect x="860" y="500" width="290" height="210" fill="#4e5e44"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<path d="M${896 + k * 34} 506V710" stroke="#3d4b35" stroke-width="3"/>`).join('')}
          <path d="M836 506L1005 440L1174 506Z" fill="#33362f"/><rect x="972" y="580" width="70" height="130" fill="#2c3527"/><rect x="890" y="548" width="48" height="40" fill="#1e2a22"/></g>
        ${person({ kind: 'man', x: 1440, y: 742, h: 250, rot: -90 })}
        <g filter="url(#sb-cut)"><ellipse cx="1166" cy="736" rx="34" ry="7" fill="${INK}"/><path d="M1146 736Q1148 710 1166 710Q1186 710 1188 736Z" fill="${INK}"/></g>
        <g fill="#2f4a25">${Array.from({ length: 26 }, (_, i) => { const x = 1150 + i * 13; const h = 14 + ((i * 37) % 20); return `<path d="M${x - 8} 772L${x + (i % 2 ? 5 : -5)} ${772 - h}L${x + 8} 772Z"/>`; }).join('')}</g>
        <rect y="764" width="1600" height="136" fill="#557236"/>
        ${person({ kind: 'man', x: 660, y: 800, h: 310, pose: 'shock', acc: 'cap' })}
        <path d="M560 806L760 770" stroke="#6b4a2e" stroke-width="8" stroke-linecap="round"/><path d="M748 756L774 790" stroke="#6b4a2e" stroke-width="10" stroke-linecap="round"/>
        ${[[300, 820], [480, 860], [900, 830], [1100, 880], [1360, 840], [200, 880]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f6f0d8" opacity=".8"/>`).join('')}`) },

    { cap: '평소의 맨더슨이라면 이랬을까? 그의 차림엔 어딘가 이상한 데가 있었다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/>
        ${lens(330, 430, 0, '#7a6a52', shoe)}${lens(800, 430, 1, '#8a6a42', teeth)}${lens(1270, 430, 2, '#5e4630', vest)}
        <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="330" y="722">급하게 맨 구두끈</text><text x="800" y="722">침실에 남은 틀니</text><text x="1270" y="722">엉뚱한 주머니의 금시계</text></g>`, '#e6d9bd') },

    { cap: '새벽녘 절벽 끝. 검은 상복을 입은 메이블이 바다를 향해 두 팔을 벌렸다.', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-dawn)"/><circle cx="1180" cy="540" r="300" fill="url(#sb-lamp)" opacity=".6"/>
        <rect y="530" width="1600" height="370" fill="#8592ad"/>${[[1060, 548, 240], [1100, 572, 160], [1020, 598, 300], [1120, 630, 120], [980, 670, 220]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="5" fill="#fff4d6" opacity=".55"/>`).join('')}
        ${pierced(1360, 640, 1.1, '#3a3d4e', '#8592ad')}
        <g stroke="#3a3d4e" stroke-width="5" fill="none" stroke-linecap="round">${[[1000, 300], [1080, 250], [1250, 330], [880, 380]].map(([x, y]) => `<path d="M${x - 20} ${y}Q${x - 10} ${y - 12} ${x} ${y}Q${x + 10} ${y - 12} ${x + 20} ${y}"/>`).join('')}</g>
        <path d="M0 560C200 548 480 560 720 596L880 622L866 664L930 730L896 900H0Z" fill="#2c3628"/>
        <path d="M880 622L866 664L930 730L896 900H990L1004 770L956 688L974 640Z" fill="#4a4c58"/>
        <g stroke="#3c4a32" stroke-width="4">${Array.from({ length: 16 }, (_, i) => `<path d="M${40 + i * 52} ${566 + i * 3}l${i % 2 ? 8 : -8} -20"/>`).join('')}</g>
        ${widow(770, 612, 330)}`) },

    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="680" y="340" width="240" height="190" fill="#f3ead3"/></g><rect x="694" y="354" width="212" height="162" fill="#3a3a58"/>
        <rect x="694" y="470" width="212" height="46" fill="#26304a"/>${gables(704, 506, 0.36, { lit: [0, 2] })}
        <text x="800" y="572" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">화이트 게이블스</text>
        ${[[300, 230, '침실에 든 그는|왜 다시 나갔을까?', -4], [1300, 230, '왜 아무도 총소리를|듣지 못했을까?', 3], [300, 650, '틀니는 왜|침실에 남았을까?', 2], [1300, 650, '부인과 비서는|무엇을 숨기고 있을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 190}" y="${y - 100}" width="380" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    { cap: '화가이자 신문 특파원 필립 트렌트. 먼저 시간표에서 말스톤으로 갈 열차부터 찾자.', svg: () => page(`
        <rect width="1600" height="900" fill="#3e4a3a"/><rect y="640" width="1600" height="190" fill="#5b2a1c"/><path d="M0 640H1600" stroke="#3d1b12" stroke-width="8"/><rect y="830" width="1600" height="70" fill="#6a4a2e"/>
        <linearGradient id="sb-trent-fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ea3aa"/><stop offset="1" stop-color="#c9c8c2"/></linearGradient>
        <g filter="url(#sb-cut)"><rect x="1050" y="190" width="380" height="430" fill="#e9e4d6"/></g><rect x="1068" y="208" width="344" height="394" fill="url(#sb-trent-fog)"/>
        <g fill="#6d7178"><path d="M1068 470H1130V420H1160V470H1210V440L1250 400L1290 440V470H1412V602H1068Z"/><path d="M1300 470C1300 410 1380 410 1380 470Z"/><rect x="1336" y="386" width="8" height="30"/><rect x="1150" y="400" width="14" height="24"/></g>
        <g stroke="#e9e4d6" stroke-width="10"><path d="M1240 208V602M1068 405H1412"/></g>
        <g stroke="#f4f6f8" stroke-width="2" opacity=".5">${Array.from({ length: 12 }, (_, i) => `<path d="M${1080 + i * 28} ${220 + (i % 4) * 40}l-10 34"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="1100" y="462" width="150" height="130" fill="${PAPER}" transform="rotate(-4 1175 527)"/></g>
        <text x="1175" y="518" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="34" fill="${RED}" transform="rotate(-4 1175 527)"><tspan x="1175">맨더슨</tspan><tspan x="1175" dy="42">피살!</tspan></text>
        <g filter="url(#sb-cut)"><circle cx="820" cy="300" r="68" fill="#5b2a1c"/><circle cx="820" cy="300" r="56" fill="${PAPER}"/></g>
        ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<rect x="818" y="248" width="4" height="10" fill="${INK}" transform="rotate(${i * 30} 820 300)"/>`; }).join('')}
        <path d="M820 300L${(820 + Math.sin(Math.PI / 3) * 44).toFixed(1)} ${(300 - Math.cos(Math.PI / 3) * 44).toFixed(1)}M820 300L${(820 + Math.sin(95 * Math.PI / 180) * 30).toFixed(1)} ${(300 - Math.cos(95 * Math.PI / 180) * 30).toFixed(1)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M930 180V440" stroke="${INK}" stroke-width="3"/><path d="M890 470L912 440H948L970 470Z" fill="#3f5a3a"/><circle cx="930" cy="570" r="240" fill="url(#sb-lamp)" opacity=".55"/>
        <g filter="url(#sb-cut)"><rect x="660" y="660" width="420" height="22" fill="#7a3a26"/><rect x="680" y="682" width="22" height="148" fill="#3d1b12"/><rect x="1038" y="682" width="22" height="148" fill="#3d1b12"/><rect x="670" y="654" width="400" height="10" fill="#8e1f1f"/></g>
        <g filter="url(#sb-cut)"><rect x="700" y="626" width="120" height="30" fill="#efe4cc" transform="rotate(-6 760 640)"/><rect x="852" y="630" width="110" height="26" fill="#f3e0b0" transform="rotate(5 907 643)"/>
          <g fill="${INK}"><ellipse cx="1020" cy="654" rx="18" ry="5"/><rect x="1016" y="590" width="8" height="64"/><path d="M1020 588L1000 576V600Z"/><rect x="1032" y="598" width="8" height="40" rx="3"/></g></g>
        <text x="907" y="650" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="22" fill="${INK}" transform="rotate(5 907 643)">전보</text>
        ${person({ kind: 'man', x: 430, y: 880, h: 470, pose: 'book', acc: 'hair' })}
        <g transform="translate(430 604)" filter="url(#sb-cut)"><path d="M-54 0L0 10L54 0V38L0 48L-54 38Z" fill="#d9c27a"/><path d="M0 10V48" stroke="#8a7440" stroke-width="3"/></g>`) },

    { cap: '말스톤으로 가는 기차에서 시작해 그날 밤으로 돌아오기까지, 모두 여섯 장이다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['말스톤으로', '일요일 밤의 집', '구두와 침대', '밤의 알리바이', '다시 읽은 원고', '다시 걷는 길'].map((t, i) => { const x = 180 + i * 248; return `
          <g filter="url(#sb-cut)"><rect x="${x - 100}" y="220" width="200" height="290" rx="6" fill="#e6d9bd"/></g><rect x="${x - 86}" y="234" width="172" height="262" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="410" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="110" fill="#c9b892">?</text>
          <text x="${x}" y="562" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
