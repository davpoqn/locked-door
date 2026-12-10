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
    { cap: '20세기 초 어느 해 6월, 잉글랜드 남쪽 바닷가 말스톤의 별장 화이트&nbsp;게이블스.', svg: () => page(`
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

    { cap: '미국의 거물 맨더슨과 젊은 아내 메이블. 몇 달 전부터 부부 사이는 차갑게 식어 있었다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${tie(240, 380, 613, 380, '조카')}${tie(613, 380, 987, 380, '부부')}${tie(987, 380, 1360, 380, '비서')}
        ${cam(240, 360, 'cupples', '너새니얼 버턴 컵플스', '메이블의 고모부|트렌트의 오랜 친구', 0.9)}
        ${cam(613, 360, 'mabel', '메이블', '맨더슨의 젊은 아내|결혼한 지 5년', 0.9)}
        ${cam(987, 360, 'manderson', '시그스비 맨더슨', '미국의 거물 재벌|이 별장의 주인', 0.9, true)}
        ${cam(1360, 360, 'marlowe', '존 마로', '맨더슨의 비서|영국인 청년', 0.9)}
        <text x="800" y="338" text-anchor="middle" font-family="Nanum Pen Script" font-size="32" fill="${RED}">왜 차가워졌을까?</text>
        ${dash('M613 612Q987 830 1360 612')}${ask(987, 718, '부인과 비서, 둘은 어떤 사이?', 38)}`, '#e6d9bd') },

    { cap: '그 밤 집 안에는 또 한 명의 비서와 집사가 있었다. 런던 경찰의 경감도 달려왔다.', svg: () => page(`
        <rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        <path d="M985 220V830" stroke="#b8a57e" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
        ${cam(300, 360, 'bunner', '칼빈 버너', '또 한 명의 비서, 미국인|신문사에 소식을 알렸다', 0.9)}
        ${cam(690, 360, 'martin', '집사 마틴', '이 집의 집사|귀가 유난히 밝다', 0.9)}
        ${cam(1290, 360, 'murch', '머치 경감', '런던 경찰의 경감|휴가 중에 달려왔다', 0.9)}
        ${dash('M690 620V684')}${ask(690, 716, '그런데 아무 소리도 못 들었다?')}
        ${dash('M1290 620V684')}${ask(1290, 716, '떠돌이 강도의 짓일까?')}`, '#e6d9bd') },

    { cap: '일요일 밤 10시, 맨더슨은 비서 마로와 함께 달빛 속으로 차를 몰고 나갔다.', svg: () => page(`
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

    { cap: '밤 11시 15분, 집사는 서재의 주인을 보았다. 11시 반, 위층으로 오르는 발소리.', svg: () => page(library()) },

    { cap: '이튿날 아침, 맨더슨은 정원 헛간 옆에서 숨진 채 발견되었다. 집은 밤새 잠겨 있었는데.', svg: () => page(`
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

    { cap: '새벽 바닷가 절벽, 검은 상복의 부인이 바다를 향해 두 팔을 활짝 벌렸다.', svg: () => page(`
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

    { cap: '이 책엔 아직 빈 페이지가 여섯 장 있다. 사건을 풀 때마다 한 장씩 채워진다.', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['바닷가의 아침', '일요일 밤', '주인의 방', '그 밤의 행방', '부인의 이야기', '최후의 사건'].map((t, i) => { const x = 180 + i * 248; return `
          <g filter="url(#sb-cut)"><rect x="${x - 100}" y="220" width="200" height="290" rx="6" fill="#e6d9bd"/></g><rect x="${x - 86}" y="234" width="172" height="262" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="410" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="110" fill="#c9b892">?</text>
          <text x="${x}" y="562" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});

// ───────── 진상 페이지: 장을 끝낼 때마다 위 그림책 끝의 빈 페이지를 한 장씩 채운다(G.registerTruth, js/storybook.js) ─────────
// 장 0 「바닷가의 아침」(방 0~2) · 장 1 「일요일 밤」(방 3~5) · 장 2 「주인의 방」(방 6~8) · 장 3 「그 밤의 행방」(방 9~11) · 장 4 「부인의 이야기」(방 12~13) · 장 5 「최후의 사건」(방 14~16).
// 그 장까지 풀어낸 것만 그린다. 위장자의 얼굴·이름은 장 3 전에, 컵플스는 장 5 전에 넣지 않는다.
// 뒤에서 뒤집히는 해답(장 3의 "마로가 쐈다", 장 4의 "맨더슨이 자기를 쐈다")은 그리지 않는다. 시신은 그리지 않는다(모자와 총으로만).
G.registerTruth('05-trent', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, page, person } = K;
  const f = (n) => +n.toFixed(1);
  const PEN = 'Nanum Pen Script, Gowun Dodum, cursive', LITE = '#e9dfc8', LIGHT = '#fff4d6';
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
  // 손으로 친 동그라미(조금 덜 닫힌 타원)
  const ring = (cx, cy, rx, ry, c = RED, r = -6) => `<path d="M${f(cx + rx)} ${cy}A${rx} ${ry} 0 1 1 ${f(cx + rx * 0.92)} ${f(cy - ry * 0.42)}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" transform="rotate(${r} ${cx} ${cy})"/>`;
  const flat = (s) => s.replace(' filter="url(#sb-cut)"', '');   // 커튼에 비친 그림자: 오려 붙인 그늘 없이
  const stars = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('');
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 5}" fill="url(#sb-lamp)" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f3e6c4"/>`;
  // 바다의 구멍 뚫린 큰 바위
  const pierced = (x, y, s, c, hole) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><path d="M-120 0C-112 -60 -76 -112 -12 -120C50 -126 100 -82 112 0Z" fill="${c}"/><path d="M-34 0C-32 -40 -8 -60 14 -58C36 -56 46 -30 46 0Z" fill="${hole}"/></g>`;
  // 둥근 시계(시·분)
  const clock = (cx, cy, r, hh, mm) => {
    const at = (v, len) => { const a = v * Math.PI * 2 - Math.PI / 2; return `${f(cx + Math.cos(a) * len)} ${f(cy + Math.sin(a) * len)}`; };
    const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M${at(i / 12, r * 0.74)}L${at(i / 12, r * 0.92)}" stroke="${INK}" stroke-width="${i % 3 ? 2 : 4}"/>`).join('');
    return `<g filter="url(#sb-cut)"><circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="${GOLD}"/></g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f3ead3"/>${ticks}
      <path d="M${cx} ${cy}L${at(((hh % 12) + mm / 60) / 12, r * 0.5)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${cx} ${cy}L${at(mm / 60, r * 0.78)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>`;
  };
  // 투어러 자동차(오른쪽을 본다, 바닥이 y). rear=false 면 뒷자리가 비고 운전석에 한 사람. lamp: 램프를 켰나
  function car(x, y, s, o = {}) {
    const { rear = true, lamp = true } = o;
    const wheel = (cx) => `<circle cx="${cx}" cy="-46" r="46" fill="${INK}"/><circle cx="${cx}" cy="-46" r="31" fill="none" stroke="#6b6a72" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 6, c = Math.cos(a) * 31, d = Math.sin(a) * 31; return `<path d="M${f(cx + c)} ${f(-46 + d)}L${f(cx - c)} ${f(-46 - d)}" stroke="#6b6a72" stroke-width="3"/>`; }).join('')}<circle cx="${cx}" cy="-46" r="8" fill="#6b6a72"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sb-cut)" fill="${INK}">
      ${rear ? '<path d="M38 -150L38 -208Q40 -232 66 -232Q90 -230 92 -208L90 -150Z"/><circle cx="68" cy="-252" r="19"/><ellipse cx="68" cy="-264" rx="30" ry="5"/><path d="M52 -264Q54 -292 68 -292Q84 -292 86 -264Z"/>' : ''}
      <path d="M150 -150L150 -205Q152 -228 175 -228Q196 -226 196 -205L192 -150Z"/><circle cx="178" cy="-246" r="17"/>
      <path d="M186 -212L204 -182" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
      <rect x="10" y="-100" width="352" height="24" rx="6"/><path d="M10 -100V-150Q10 -172 32 -172H122L132 -100Z"/><path d="M18 -150V-196Q20 -212 40 -212H62V-150Z"/>
      <path d="M132 -100V-152H204L218 -100Z"/><rect x="134" y="-196" width="26" height="50" rx="8"/>
      <path d="M216 -100V-150H330Q354 -148 358 -124V-100Z"/><rect x="352" y="-156" width="13" height="58" rx="3"/>
      <path d="M210 -142L188 -180" stroke="${INK}" stroke-width="7"/><ellipse cx="186" cy="-182" rx="6" ry="20" transform="rotate(-30 186 -182)"/>
      <path d="M10 -72Q70 -132 132 -72M238 -72Q300 -132 362 -72" stroke="${INK}" stroke-width="11" fill="none"/><rect x="126" y="-74" width="118" height="9"/>
      <path d="M352 -150L368 -166" stroke="${INK}" stroke-width="6"/></g>
      <path d="M220 -150L230 -218H236L226 -150Z" fill="#9aa6c0" opacity=".7"/>
      <circle cx="372" cy="-170" r="14" fill="${lamp ? WARM : '#4a4b55'}"/>
      ${wheel(70)}${wheel(300)}</g>`;
  }

  // 장 0 「바닷가의 아침」: 화요일 아침, 바다가 보이는 마을 진료소. 진찰대에 펼친 소지품 —
  //   서두른 흔적(칼라·커프스·시계·구두끈, 붉은 동그라미)과 공들인 흔적(속옷 일습, 푸른 동그라미)이 한 몸에. 틀니 자리만 비었다
  const morning = () => {
    const S = '#f6f1e4', SL = '#cfc6b0', BR = '#5e4630', BRD = '#3e2e1e', NV = '#2e3a6a';
    const under = `<g transform="translate(600 556) scale(1 .78)">
        <rect x="-62" y="-30" width="124" height="74" rx="8" fill="${S}" stroke="${SL}" stroke-width="3"/><rect x="-54" y="-52" width="108" height="58" rx="8" fill="#efe8d6" stroke="${SL}" stroke-width="3"/>
        <path d="M-40 -36H40M-40 -20H40" stroke="${SL}" stroke-width="2"/>
        <path d="M-44 52Q-60 80 -36 96M-14 52Q-26 84 0 98" stroke="#6a4a6a" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="-44" y="92" width="16" height="10" rx="2" fill="#a8843e"/><rect x="-6" y="94" width="16" height="10" rx="2" fill="#a8843e"/>
        ${[30, 46, 62].map((x) => `<circle cx="${x}" cy="66" r="6" fill="${GOLD}" stroke="#8a6a2a" stroke-width="2"/>`).join('')}</g>`;
    const noTeeth = `<g transform="translate(716 506) scale(1 .78)"><path d="M-46 22Q-50 -34 0 -38Q50 -34 46 22Q30 6 0 4Q-30 6 -46 22Z" fill="#fbf7ec" stroke="${RED}" stroke-width="4" stroke-dasharray="9 8"/>
        <text y="2" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${RED}">?</text></g>`;
    const collar = `<g transform="translate(820 536) scale(1 .78)"><ellipse rx="46" ry="32" fill="none" stroke="#fbf8f0" stroke-width="15"/><ellipse rx="46" ry="32" fill="none" stroke="${SL}" stroke-width="2"/>
        <path d="M-12 28L-34 48L-6 42ZM12 28L34 48L6 42Z" fill="#fbf8f0" stroke="${SL}" stroke-width="2"/><path d="M-9 30H9L7 44H-7Z" fill="#2e4a8a"/><path d="M-7 44L-18 104L0 118L14 104L6 44Z" fill="#34589a"/></g>`;
    const jacket = `<g transform="translate(1000 552) scale(1 .78)" filter="url(#sb-cut)">
        <path d="M-70 -92L-96 -84L-136 68L-102 82L-80 -16Z" fill="${BR}"/><path d="M70 -92L96 -84L136 68L102 82L80 -16Z" fill="${BR}"/>
        <path d="M-72 -94H72L86 104H-86Z" fill="${BR}"/><path d="M-32 -94L0 -14L32 -94Z" fill="${BRD}"/><path d="M-32 -94L-6 -30L-20 -40L-44 -86ZM32 -94L6 -30L20 -40L44 -86Z" fill="#4a3624"/>
        <path d="M0 -14V104" stroke="${BRD}" stroke-width="3"/>${[20, 56].map((y) => `<circle cx="-8" cy="${y}" r="5" fill="${BRD}"/>`).join('')}
        <rect x="-70" y="40" width="44" height="8" fill="${BRD}"/><rect x="26" y="40" width="44" height="8" fill="${BRD}"/>
        <ellipse cx="-119" cy="75" rx="19" ry="9" transform="rotate(14 -119 75)" fill="#2a1e14"/><ellipse cx="119" cy="75" rx="19" ry="9" transform="rotate(-14 119 75)" fill="#2a1e14"/>
        <path d="M111 74Q119 79 127 76" stroke="#fbf8f0" stroke-width="4" fill="none"/></g>`;
    const vest = `<g transform="translate(1205 552) scale(1 .78)" filter="url(#sb-cut)">
        <path d="M-58 -82H-22L0 -30L22 -82H58L64 70L30 94L0 72L-30 94L-64 70Z" fill="${BR}"/><path d="M-22 -82L0 -30L22 -82Z" fill="${BRD}"/>
        <path d="M0 -30V72" stroke="${BRD}" stroke-width="3"/>${[-12, 12, 36, 58].map((y) => `<circle cx="0" cy="${y}" r="4.5" fill="#2a1e14"/>`).join('')}
        <rect x="-50" y="8" width="34" height="8" rx="2" fill="${BRD}"/><rect x="16" y="8" width="34" height="8" rx="2" fill="${BRD}"/><rect x="20" y="10" width="26" height="4" fill="#d8be86"/>
        <path d="M0 12C-10 16 -20 20 -30 24" stroke="${GOLD}" stroke-width="3" stroke-dasharray="5 3" fill="none"/>
        <circle cx="-33" cy="32" r="15" fill="${GOLD}"/><circle cx="-33" cy="32" r="10" fill="#f1e3b4"/><path d="M-33 32V24M-33 32L-27 35" stroke="${INK}" stroke-width="2"/></g>`;
    // 옆에서 본 갈색 구두. long: 고리 한쪽이 길게 늘어진 매듭
    const shoe = (x, y, s, long) => `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sb-cut)"><path d="M-60 0H58Q66 0 66 -8L60 -12H-52Z" fill="#2e1c10"/><rect x="-60" y="-8" width="20" height="10" fill="#2e1c10"/>
        <path d="M-60 -4C-64 -30 -50 -46 -30 -46H-6C8 -46 22 -36 40 -24C56 -16 66 -14 66 -6L-60 -4Z" fill="#6a3e22"/></g><path d="M-44 -38C-36 -42 -24 -42 -16 -40" stroke="#9a6a44" stroke-width="4" fill="none" stroke-linecap="round"/>
        <g stroke="#e3d3a8" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M-6 -44L10 -34M0 -46L16 -38"/>${long ? '<path d="M2 -44C-16 -84 -46 -70 -22 -46"/><path d="M2 -44C10 -54 18 -52 12 -44"/><path d="M2 -44L-12 -8M2 -44L8 -26"/>' : '<path d="M2 -44C-6 -60 -20 -58 -12 -46"/><path d="M2 -44C16 -62 30 -56 18 -46"/><path d="M2 -44L-4 -30M2 -44L10 -30"/>'}</g></g>`;
    return page(`
      <defs><linearGradient id="t5a-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93a9c8"/><stop offset=".7" stop-color="#e6d6b4"/><stop offset="1" stop-color="#f1e3c0"/></linearGradient></defs>
      <rect width="1600" height="900" fill="#e0d6bc"/><rect y="560" width="1600" height="200" fill="#d4c8aa"/><path d="M0 560H1600" stroke="#b8a888" stroke-width="6"/>
      <rect y="760" width="1600" height="140" fill="#7a6a52"/><g stroke="#6a5a44" stroke-width="3">${[790, 830, 875].map((y) => `<path d="M0 ${y}H1600"/>`).join('')}${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 110 + (i % 2) * 40} 760V900"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><rect x="34" y="140" width="58" height="470" fill="#7a8a6a"/><rect x="488" y="140" width="58" height="470" fill="#7a8a6a"/><rect x="92" y="132" width="396" height="486" fill="#efe9da"/></g>
      <g stroke="#62704f" stroke-width="4">${Array.from({ length: 15 }, (_, i) => `<path d="M40 ${168 + i * 29}H86M494 ${168 + i * 29}H540"/>`).join('')}</g>
      <rect x="112" y="152" width="356" height="446" fill="url(#t5a-sky)"/><circle cx="380" cy="318" r="170" fill="url(#sb-lamp)" opacity=".85"/><circle cx="380" cy="318" r="34" fill="#fff3d0"/>
      <rect x="112" y="420" width="356" height="178" fill="#7d93b4"/>${[[300, 436, 140], [330, 458, 100], [280, 482, 160], [346, 508, 80], [300, 534, 120]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="4" fill="#fff4d6" opacity=".6"/>`).join('')}
      ${pierced(196, 474, 0.45, '#4a5270', '#7d93b4')}<path d="M112 528C170 516 230 536 268 566L300 598H112Z" fill="#5d6b4a"/>
      <g stroke="#3a3d4e" stroke-width="3" fill="none" stroke-linecap="round">${[[200, 250], [240, 222], [170, 296]].map(([x, y]) => `<path d="M${x - 12} ${y}q6 -8 12 0q6 -8 12 0"/>`).join('')}</g>
      <path d="M290 152V598M112 375H468" stroke="#efe9da" stroke-width="10"/>
      <path d="M470 598L560 760H1060L620 598Z" fill="#fff1d6" opacity=".14"/><path d="M560 760L700 900H1330L1060 760Z" fill="#fff1d6" opacity=".16"/>
      <g filter="url(#sb-cut)"><rect x="1290" y="330" width="140" height="420" fill="#5b2a1c"/></g><rect x="1304" y="346" width="112" height="250" fill="#c9d3d4" opacity=".55"/>
      <g fill="#7d8a8c">${[[1316, 400, 14, 40], [1338, 410, 10, 30], [1356, 396, 16, 44], [1380, 408, 12, 32], [1320, 496, 18, 44], [1346, 504, 12, 36], [1372, 492, 20, 48]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`).join('')}</g>
      <path d="M1304 470H1416" stroke="#5b2a1c" stroke-width="6"/><rect x="1304" y="610" width="112" height="126" fill="#4a2216"/>
      <g filter="url(#sb-cut)"><path d="M560 470H1260L1310 650H510Z" fill="#4a3424"/></g>
      <path d="M574 478H1246L1294 646H526Z" fill="#f3eee0"/><path d="M526 646H1294L1290 668H530Z" fill="#e6e0cf"/>
      <g filter="url(#sb-cut)" fill="#3a2818"><rect x="510" y="666" width="800" height="22"/><rect x="530" y="688" width="22" height="100"/><rect x="1268" y="688" width="22" height="100"/><rect x="552" y="760" width="716" height="10"/></g>
      <ellipse cx="910" cy="796" rx="430" ry="14" fill="#3e3226" opacity=".35"/>
      ${under}${noTeeth}${collar}${jacket}${vest}${shoe(1150, 832, 1.15, true)}${shoe(1262, 842, 1.15, false)}
      ${person({ kind: 'man', x: 1500, y: 905, h: 520, pose: 'book', acc: 'hair', flip: true, book: true })}
      ${ring(820, 556, 64, 56)}${ring(1119, 610, 36, 24, RED, 8)}${ring(1172, 577, 30, 22, RED, -4)}${ring(1152, 786, 48, 40, RED, 4)}${ring(600, 566, 84, 64, NV, 4)}
      ${pen(760, 292, '다 챙겨 입은 사람이|틀니만 두고 나왔다', { c: RED, size: 52, r: -2 })}
      ${arrow(690, 382, 708, 470, { c: RED, bend: 0.25 })}
      ${pen(1120, 250, '서두름|칼라 · 커프스 · 시계 · 구두끈', { c: RED, size: 42, r: 2 })}
      ${pen(300, 690, '공들임|속옷 일습 · 가르마', { c: NV, size: 42, r: -3 })}
      ${arrow(420, 676, 516, 610, { c: NV, bend: -0.2 })}`);
  };

  // 장 1 「일요일 밤」: 밤 11시 15분, 문간의 마틴 등 너머로 본 서재. 정원 쪽 창이 열려 있고(창으로 들어왔다), 탁자엔 던진 외투와 반쯤 빈 디캔터,
  //   롤톱 책상 앞 회전의자엔 요란한 트위드의 등과 챙 넓은 모자 — 수화기를 귀에 댄 채. 얼굴은 보이지 않는다
  const sunday = () => {
    const sitter = `<g filter="url(#sb-cut)">
        <rect x="918" y="560" width="124" height="70" rx="10" fill="#3b2a1c"/><rect x="896" y="624" width="168" height="16" fill="#3b2a1c"/><rect x="972" y="640" width="16" height="56" fill="#3b2a1c"/>
        <path d="M918 716L980 696L1042 716" stroke="#3b2a1c" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M906 478L878 560L912 606" stroke="${INK}" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M906 478L878 560L912 606" stroke="url(#t5b-tweed)" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M898 476Q906 440 950 432H1010Q1054 440 1062 476L1048 626H912Z" fill="url(#t5b-tweed)" stroke="${INK}" stroke-width="4"/>
        <path d="M952 436Q980 448 1008 436L1004 422Q980 430 956 422Z" fill="${INK}"/><ellipse cx="980" cy="398" rx="30" ry="34" fill="${INK}"/>
        <path d="M1046 462L1088 520L1024 418" stroke="${INK}" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1046 462L1088 520L1024 418" stroke="url(#t5b-tweed)" stroke-width="29" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="1020" cy="410" r="13" fill="${INK}"/><rect x="1006" y="378" width="16" height="42" rx="6" fill="${INK}" transform="rotate(14 1014 399)"/>
        <ellipse cx="980" cy="382" rx="78" ry="15" fill="${INK}"/><path d="M942 382Q944 334 980 332Q1016 334 1018 382Z" fill="${INK}"/><path d="M958 344Q980 358 1002 344" stroke="#4a4440" stroke-width="3" fill="none"/></g>
      <path d="M1022 428Q1074 520 1112 544" stroke="${INK}" stroke-width="2.5" fill="none"/>`;
    const desk = `<g filter="url(#sb-cut)"><path d="M800 640V470Q800 410 860 404H1100Q1160 410 1160 470V640Z" fill="#7a5a36"/></g>
        <rect x="826" y="452" width="308" height="94" fill="#5e4428"/><g stroke="#7a5a36" stroke-width="4">${[878, 930, 982, 1034, 1086].map((x) => `<path d="M${x} 452V546"/>`).join('')}<path d="M826 498H1134"/></g>
        <g fill="#efe4cc" opacity=".8">${[[836, 462], [944, 506], [1046, 464], [1096, 508]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="26"/>`).join('')}</g>
        <path d="M806 470Q808 420 862 414H1098Q1152 420 1154 470" stroke="#5e4428" stroke-width="10" fill="none"/>
        <rect x="788" y="548" width="384" height="16" fill="#5e4428"/><g fill="#6a4c2e"><rect x="806" y="564" width="112" height="76"/><rect x="1042" y="564" width="112" height="76"/></g>
        <g stroke="#4e3820" stroke-width="3"><path d="M806 590H918M806 614H918M1042 590H1154M1042 614H1154"/></g>
        <g fill="${INK}"><ellipse cx="1118" cy="548" rx="18" ry="5"/><rect x="1114" y="490" width="8" height="58"/><path d="M1118 488L1140 478V500Z"/></g>`;
    const shelves = `<g filter="url(#sb-cut)"><rect x="640" y="250" width="140" height="390" fill="#4e3a24"/></g>${[0, 1, 2].map((r) => `<rect x="652" y="${272 + r * 118}" width="116" height="96" fill="#2a1f14"/>${Array.from({ length: 7 }, (_, b) => `<rect x="${656 + b * 16}" y="${280 + r * 118 + (b % 3) * 5}" width="12" height="${86 - (b % 3) * 5}" fill="${['#6e2a26', '#3f5a3a', '#7a5a36', '#2e3a5a', '#8a6a42'][(b + r) % 5]}"/>`).join('')}`).join('')}`;
    const table = `<g filter="url(#sb-cut)"><path d="M240 705H640L670 735H210Z" fill="#4e3a24"/><rect x="210" y="735" width="460" height="22" fill="#33261a"/><rect x="222" y="757" width="22" height="110" fill="#33261a"/><rect x="636" y="757" width="22" height="110" fill="#33261a"/></g>
        <g filter="url(#sb-cut)"><path d="M470 706C500 670 570 664 610 690C640 700 664 692 676 712L668 770L640 750L632 800L600 758L552 776L512 742Z" fill="#26282c"/></g>
        <path d="M520 700C560 690 600 700 640 716" stroke="#3a3c42" stroke-width="3" fill="none"/>
        <g filter="url(#sb-cut)"><rect x="252" y="640" width="30" height="66" rx="6" fill="#9ab0b8"/><rect x="258" y="618" width="18" height="24" fill="#6b6a72"/><path d="M276 624H296V632H282Z" fill="#6b6a72"/></g>
        <path d="M312 705V652Q312 630 332 622V598H344V622Q364 630 364 652V705Z" fill="#cfe0e8" opacity=".5" stroke="#f4fbff" stroke-width="3"/><path d="M315 705V672H361V705Z" fill="#c98a3a" opacity=".9"/><circle cx="338" cy="590" r="11" fill="#cfe0e8" stroke="#f4fbff" stroke-width="3"/>
        <path d="M396 668L400 705H428L432 668Z" fill="#cfe0e8" opacity=".5" stroke="#f4fbff" stroke-width="3"/><path d="M398 690L400 705H428L430 690Z" fill="#c98a3a" opacity=".8"/>`;
    return page(`
      <defs><pattern id="t5b-tweed" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#b39a6a"/><path d="M0 6H26M6 0V26" stroke="#963c28" stroke-width="3"/><path d="M0 18H26M18 0V26" stroke="#3c5a3c" stroke-width="2"/></pattern></defs>
      <rect width="1600" height="900" fill="#1e1a17"/><path d="M0 0H1600L1240 170H300Z" fill="#2c2722"/>
      <rect x="300" y="170" width="940" height="470" fill="#4e5a40"/><rect x="300" y="470" width="940" height="170" fill="#4e3a24"/><path d="M300 470H1240" stroke="#33261a" stroke-width="6"/>
      <path d="M0 0L300 170V640L0 900Z" fill="#3c4532"/><path d="M1600 0L1240 170V640L1600 900Z" fill="#3c4532"/><path d="M0 0L300 170V640L0 900ZM1600 0L1240 170V640L1600 900Z" fill="#000" opacity=".22"/>
      <path d="M300 640H1240L1600 900H0Z" fill="#5a4630"/><g stroke="#4a3824" stroke-width="3">${Array.from({ length: 9 }, (_, k) => `<path d="M${f(300 + k * 117.5)} 640L${k * 200} 900"/>`).join('')}</g>
      <path d="M430 668H1110L1250 880H290Z" fill="#6e2a26"/><path d="M462 680H1080L1196 862H346Z" fill="none" stroke="#a8843e" stroke-width="5"/>
      <circle cx="840" cy="380" r="460" fill="url(#sb-lamp)" opacity=".5"/>
      <rect x="380" y="240" width="220" height="400" fill="#16223c"/>${stars([[410, 270], [470, 300], [560, 262]])}<circle cx="528" cy="318" r="22" fill="#f3e6c4"/>
      <path d="M380 560C440 538 520 548 600 528V640H380Z" fill="#0e1622"/><rect x="380" y="612" width="220" height="28" fill="#6f6a5c"/>
      <g fill="#2a2420">${[[420, 630, 12], [452, 620, -8], [500, 632, 10], [540, 622, -6]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="12" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>
      <rect x="372" y="232" width="236" height="10" fill="#e9e4d6"/><rect x="372" y="232" width="10" height="410" fill="#e9e4d6"/><rect x="598" y="232" width="10" height="410" fill="#e9e4d6"/>
      <path d="M380 242L322 262V676L380 640Z" fill="#2a3550" opacity=".75"/><path d="M380 242L322 262V676L380 640ZM351 252V658M322 470L380 440" stroke="#e9e4d6" stroke-width="7" fill="none"/>
      <path d="M600 242L658 262V676L600 640Z" fill="#2a3550" opacity=".75"/><path d="M600 242L658 262V676L600 640ZM629 252V658M600 440L658 470" stroke="#e9e4d6" stroke-width="7" fill="none"/>
      <path d="M380 640H600L760 900H190Z" fill="#a8b8e0" opacity=".13"/>
      ${shelves}${desk}
      <path d="M770 170V250" stroke="${INK}" stroke-width="4"/><path d="M732 262Q770 238 808 262" stroke="#a8843e" stroke-width="6" fill="none"/>${[732, 770, 808].map((x) => `<circle cx="${x}" cy="270" r="9" fill="${WARM}"/>`).join('')}
      <g filter="url(#sb-cut)"><path d="M1262 470L1396 430V706L1262 668Z" fill="#33261a"/></g><path d="M1282 548L1376 522V690L1282 660Z" fill="#120d0a"/><path d="M1252 472L1406 428V442L1252 486Z" fill="#4e3a24"/>
      ${clock(1330, 410, 24, 11, 15)}
      ${sitter}${table}
      <rect x="1530" y="0" width="70" height="900" fill="#2a1f14"/><path d="M1530 0H1600V900H1530" stroke="#4e3a24" stroke-width="6" fill="none"/>
      ${person({ kind: 'man', x: 1480, y: 1046, h: 760, flip: true, color: '#0e0b09' })}
      ${pen(1182, 300, '모자를 쓴 채', { c: LIGHT, halo: true, size: 44, r: 3 })}${arrow(1116, 316, 1062, 368, { c: LIGHT, halo: true, bend: 0.2 })}
      ${pen(1330, 374, '11시 15분', { c: LIGHT, halo: true, size: 36, r: -3 })}
      ${pen(150, 330, '창으로|들어왔다', { c: LIGHT, halo: true, size: 46, r: -4 })}${arrow(196, 400, 330, 452, { c: LIGHT, halo: true, bend: 0.2 })}
      ${pen(150, 560, '위스키|반병', { c: LIGHT, halo: true, size: 46, r: 3 })}${arrow(194, 626, 300, 668, { c: LIGHT, halo: true, bend: 0.2 })}
      ${pen(940, 836, '마틴이 본 것은 등과 모자뿐', { c: LIGHT, halo: true, size: 56, r: -2 })}${arrow(1000, 786, 984, 650, { c: LIGHT, halo: true, bend: -0.15 })}`, '#1e1a17');
  };

  // 장 2 「주인의 방」: 밤의 단면. 왼쪽은 맨더슨의 "수도사의 방"(구두 선반의 에나멜 한 켤레, 침대 옆으로 옮긴 틀니 그릇, 의자에 벗어 둔 사냥 재킷),
  //   열린 연결문 너머 오른쪽은 잠든 부인의 방(베개에서 보이는 건 붙박이장 하나). 얼굴 없는 사람이 양말 바람으로 가로질러 프랑스식 창을 민다
  const master = () => {
    const pair = (x, y, patent) => patent
      ? `<path d="M${x} ${y}V${y - 15}Q${x + 7} ${y - 21} ${x + 14} ${y - 15}V${y}Z" fill="#121215"/><path d="M${x + 16} ${y}V${y - 15}Q${x + 23} ${y - 21} ${x + 30} ${y - 15}V${y}Z" fill="#121215"/><path d="M${x + 3} ${y - 14}Q${x + 7} ${y - 17} ${x + 10} ${y - 14}M${x + 19} ${y - 14}Q${x + 23} ${y - 17} ${x + 26} ${y - 14}" stroke="#8a8e98" stroke-width="2" fill="none"/>`
      : `<path d="M${x} ${y}V${y - 15}Q${x + 7} ${y - 21} ${x + 14} ${y - 15}V${y}Z" fill="#6a3e22"/><path d="M${x + 16} ${y}V${y - 15}Q${x + 23} ${y - 21} ${x + 30} ${y - 15}V${y}Z" fill="#6a3e22"/>`;
    const shelf = (y, first) => `<rect x="306" y="${y}" width="330" height="10" fill="#e2dccb" stroke="#bdb5a0" stroke-width="2"/>${Array.from({ length: 9 }, (_, i) => pair(312 + i * 36, y, first && i === 0)).join('')}`;
    const lensShoe = `<g filter="url(#sb-cut)"><path d="M-120 40H110Q128 40 128 28L118 22H-104Z" fill="#0c0c0f"/><rect x="-120" y="30" width="44" height="28" fill="#0c0c0f"/>
        <path d="M-120 34C-128 -14 -104 -50 -70 -50H-20C6 -50 32 -32 66 -8C98 10 124 18 124 30L-120 34Z" fill="#121215"/></g>
        <path d="M-96 -36C-80 -44 -50 -44 -34 -40M40 -14C70 4 96 14 112 20" stroke="#6a6e78" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M-6 -48L2 -30L-8 -18L4 -2L-4 12" stroke="#f3ead3" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M-14 -40L-4 -40M-10 -24L0 -24M-8 -6L2 -8" stroke="#f3ead3" stroke-width="2"/>
        ${[[-90, 52], [-60, 60], [-20, 50], [20, 58], [60, 52], [92, 58], [-40, 66], [40, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#a84a34"/>`).join('')}`;
    return page(`
      <defs><pattern id="t5c-tweed" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#b39a6a"/><path d="M0 5H22M5 0V22" stroke="#963c28" stroke-width="2.5"/><path d="M0 15H22M15 0V22" stroke="#3c5a3c" stroke-width="2"/></pattern>
        <clipPath id="t5c-lens"><circle cx="470" cy="330" r="98"/></clipPath></defs>
      <rect width="1600" height="900" fill="url(#sb-night)"/>${stars([[60, 90], [230, 60], [1180, 70], [1320, 110], [1420, 60]])}${moon(1530, 120, 36)}
      <rect y="790" width="1600" height="110" fill="#121a12"/>
      <g filter="url(#sb-cut)"><path d="M90 200L800 160L1510 200V792H90Z" fill="#2a2433"/></g>
      <rect x="120" y="220" width="640" height="542" fill="#ece8dc"/><rect x="120" y="762" width="640" height="14" fill="#6a4e30"/>
      <rect x="790" y="220" width="690" height="542" fill="#c4ccb8"/><rect x="790" y="762" width="690" height="14" fill="#7a8a6a"/>
      <rect x="790" y="236" width="690" height="18" fill="#8a9a7a" opacity=".6"/>${Array.from({ length: 17 }, (_, i) => `<ellipse cx="${812 + i * 40}" cy="245" rx="7" ry="10" fill="#6e7e5e"/>`).join('')}
      <rect x="760" y="220" width="30" height="250" fill="#3a3340"/><path d="M790 470L846 492V780L790 762Z" fill="#d9d3c2" stroke="#bdb5a0" stroke-width="3"/>
      <g filter="url(#sb-cut)"><rect x="150" y="300" width="130" height="200" fill="#e9e4d6"/></g><rect x="162" y="312" width="106" height="176" fill="#1c2846"/><circle cx="236" cy="350" r="14" fill="#f3e6c4"/><path d="M215 312V488M162 400H268" stroke="#e9e4d6" stroke-width="6"/>
      <g fill="#2e4a2a">${[[150, 300, 16], [176, 292, 13], [284, 304, 15], [290, 340, 12], [146, 350, 12], [286, 420, 13], [148, 470, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      ${shelf(470, true)}${shelf(560, false)}
      <g filter="url(#sb-cut)"><rect x="652" y="300" width="100" height="462" fill="#e9e4d6"/></g><path d="M702 312V750M662 312H742V750H662Z" stroke="#c9c2ae" stroke-width="3" fill="none"/><circle cx="694" cy="540" r="4" fill="#a8843e"/><circle cx="710" cy="540" r="4" fill="#a8843e"/>
      <g filter="url(#sb-cut)"><rect x="330" y="690" width="230" height="22" fill="#8a6a42"/><rect x="334" y="672" width="222" height="20" rx="4" fill="#efe8d6"/><ellipse cx="520" cy="666" rx="26" ry="9" fill="#f6f1e4"/><rect x="546" y="640" width="14" height="122" fill="#8a6a42"/><rect x="330" y="664" width="12" height="98" fill="#8a6a42"/><rect x="340" y="712" width="10" height="50" fill="#8a6a42"/></g>
      <g filter="url(#sb-cut)"><rect x="576" y="690" width="54" height="10" fill="#8a6a42"/><rect x="582" y="700" width="8" height="62" fill="#8a6a42"/><rect x="616" y="700" width="8" height="62" fill="#8a6a42"/></g>
      <path d="M588 690V668Q588 662 603 662Q618 662 618 668V690Z" fill="#cfe0e8" opacity=".7" stroke="#f4fbff" stroke-width="2"/><path d="M594 682Q603 674 612 682" stroke="#f6f0e0" stroke-width="5" fill="none"/>
      <g filter="url(#sb-cut)"><rect x="176" y="580" width="12" height="182" fill="#6b5a3a"/><rect x="176" y="672" width="110" height="12" fill="#6b5a3a"/><rect x="276" y="684" width="10" height="78" fill="#6b5a3a"/><rect x="186" y="684" width="8" height="78" fill="#6b5a3a"/></g>
      <path d="M160 604Q170 584 182 582Q196 584 204 604L214 672L262 668L268 704L210 708L198 676Z" fill="url(#t5c-tweed)" stroke="#2a2018" stroke-width="3"/><path d="M196 610L216 616L226 736L206 740Z" fill="url(#t5c-tweed)" stroke="#2a2018" stroke-width="3"/><path d="M168 596Q182 606 198 596" stroke="#2a2018" stroke-width="4" fill="none"/>
      <g filter="url(#sb-cut)"><rect x="790" y="600" width="18" height="162" fill="#e9e4d6"/><rect x="806" y="694" width="270" height="20" fill="#e9e4d6"/><rect x="1064" y="664" width="12" height="98" fill="#e9e4d6"/></g>
      <ellipse cx="846" cy="684" rx="34" ry="12" fill="#f6f1e4"/><path d="M864 696Q900 660 980 664Q1050 668 1074 696Z" fill="#9aa48a"/><path d="M864 696H1074" stroke="#7d876e" stroke-width="3"/>
      <circle cx="842" cy="668" r="17" fill="${INK}"/><circle cx="828" cy="660" r="11" fill="${INK}"/>
      <g filter="url(#sb-cut)"><rect x="1100" y="686" width="64" height="76" fill="#9aa48a"/></g><path d="M1124 686V646M1112 646H1144L1136 626H1120Z" fill="#b06a3e" stroke="#7a4426" stroke-width="3"/>
      <g filter="url(#sb-cut)"><rect x="1398" y="420" width="82" height="342" fill="#e9e4d6"/></g><rect x="1408" y="430" width="62" height="332" fill="#3a4a6a"/><path d="M1439 430V762M1408 560H1470M1408 660H1470" stroke="#e9e4d6" stroke-width="5"/>
      <path d="M1336 404H1404V770H1360Q1350 600 1336 404Z" fill="#5a6a74"/><path d="M1352 420Q1360 600 1368 760M1380 420V760" stroke="#46545e" stroke-width="3" fill="none"/>
      <rect x="1510" y="758" width="90" height="14" fill="#6f6a5c"/><path d="M1510 694H1600M1520 694V758M1546 694V758M1572 694V758M1598 694V758" stroke="#2e2c2a" stroke-width="5"/>
      <rect x="120" y="220" width="1360" height="556" fill="#0b0d16" opacity=".5"/>
      <path d="M162 312H268V488L520 776H262Z" fill="#cfe0ff" opacity=".08"/><path d="M1408 430H1470V762L1140 776Z" fill="#cfe0ff" opacity=".14"/>
      <g fill="#cfd6e2" opacity=".55">${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${f(870 + i * 52)}" cy="${770 + (i % 2) * 4}" rx="11" ry="4"/>`).join('')}</g>
      ${person({ kind: 'man', x: 1330, y: 764, h: 300, pose: 'reach', color: '#0c0a10' })}
      <circle cx="1438" cy="540" r="16" fill="${LIGHT}" opacity=".35"/><g fill="${LIGHT}" opacity=".75" transform="translate(1440 540) rotate(-10)"><ellipse rx="7" ry="10"/>${[[-7, -14], [-2, -17], [3, -16], [8, -12]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="5"/>`).join('')}</g>
      <path d="M858 664L740 530" stroke="${LIGHT}" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" opacity=".9"/>
      <g filter="url(#sb-cut)"><path d="M400 400L344 470" stroke="#5a3a1c" stroke-width="22" stroke-linecap="round"/><circle cx="470" cy="330" r="110" fill="${GOLD}"/></g>
      <g clip-path="url(#t5c-lens)"><rect x="360" y="220" width="220" height="220" fill="#8a7a62"/><g transform="translate(470 334) scale(.72)">${lensShoe}</g></g>
      ${arrow(392, 420, 330, 456, { c: LIGHT, halo: true, bend: 0.1 })}
      ${pen(680, 262, '맨더슨보다 큰 발이|신은 구두', { c: LIGHT, halo: true, size: 42, r: 3 })}
      ${pen(960, 560, '베개에서 보이는 건|붙박이장 하나', { c: LIGHT, halo: true, size: 38, r: -2 })}
      ${pen(1130, 330, '주인의 방에 든 이는|맨더슨이 아니었다', { c: LIGHT, halo: true, size: 46, r: -2 })}${arrow(1244, 400, 1318, 456, { c: LIGHT, halo: true, bend: 0.2 })}`, '#0b1222');
  };

  // 장 3 「그 밤의 행방」: 자정 무렵 달밤. 화이트 게이블스 2층 부인 방 발코니에 매달려 잔디로 내려가는 사람 — 옥스퍼드 무대 사진(The Merry Wives)의 가운데 청년, 비서 마로.
  //   잔디의 양말 발자국은 길가의 차로. 사우샘프턴까지 126마일, 6시 30분에 닿으려면 0시 12분 전에 떠나야 했다
  const whereabouts = () => {
    const soldier = (x, h, tall) => `${flat(person({ kind: 'man', x, y: 378, h, acc: 'cap', color: '#3a2a1a' }))}<path d="M${f(x - h * 0.12)} ${f(378 - h * 0.3)}l${f(h * 0.04)} ${f(h * 0.06)}l${f(h * 0.04)} ${f(-h * 0.05)}l${f(h * 0.05)} ${f(h * 0.06)}l${f(h * 0.04)} ${f(-h * 0.05)}l${f(h * 0.05)} ${f(h * 0.05)}" stroke="#3a2a1a" stroke-width="${tall ? 6 : 5}" fill="none"/>`;
    return page(`
      <defs><linearGradient id="t5d-photo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c49a"/><stop offset="1" stop-color="#a88c62"/></linearGradient>
        <clipPath id="t5d-ph"><rect x="618" y="228" width="204" height="168"/></clipPath></defs>
      <rect width="1600" height="900" fill="url(#sb-night)"/>${stars([[680, 70], [880, 110], [1050, 60], [1200, 120], [1540, 80], [100, 90]])}${moon(1390, 220, 54)}
      <rect y="470" width="1600" height="90" fill="#1c2846"/>${[[1300, 486, 170], [1340, 504, 110], [1280, 524, 200], [1350, 544, 90]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="5" fill="#f3e6c4" opacity=".5"/>`).join('')}
      <path d="M0 540C300 520 700 526 1000 544C1200 554 1400 560 1600 552V900H0Z" fill="#2c3854"/>
      <path d="M0 660C300 640 600 650 900 676L1600 720V900H0Z" fill="#26362c"/><circle cx="1080" cy="660" r="300" fill="url(#sb-lamp)" opacity=".12"/>
      <path d="M600 900C740 830 960 772 1220 716C1380 684 1500 668 1600 662V716C1480 726 1380 742 1260 770C1030 826 880 870 820 900Z" fill="#a8a28e" opacity=".85"/>
      <g fill="#101a12" filter="url(#sb-cut)">${Array.from({ length: 8 }, (_, i) => `<circle cx="${f(560 + i * 34)}" cy="${f(752 - i * 8)}" r="22"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><path d="M20 232L300 120L580 232Z" fill="#2a1c1e"/><rect x="40" y="226" width="520" height="574" fill="#5e3a34"/></g>
      <path d="M70 226L300 136L530 226Z" fill="#b9b4a8"/><path d="M52 232L300 128L548 232" stroke="#2a1c1e" stroke-width="14" fill="none" stroke-linejoin="round"/>
      <g fill="#141a2a">${[[90, 270, 80, 90], [430, 270, 80, 90], [90, 600, 90, 110], [430, 600, 90, 110]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="#b9b4a8" stroke-width="6"/>`).join('')}</g>
      <rect x="250" y="298" width="110" height="142" fill="#2a3550" stroke="#b9b4a8" stroke-width="7"/><path d="M305 298V440" stroke="#b9b4a8" stroke-width="5"/><path d="M332 310L352 300V340Z" fill="#cfe0ff" opacity=".3"/>
      <rect x="226" y="440" width="158" height="14" fill="#6f6a5c"/><path d="M226 394H384M232 394V440M384 394V440${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `M${248 + k * 16} 394V440`).join('')}" stroke="#1a1816" stroke-width="5"/>
      <rect x="250" y="600" width="110" height="200" fill="#141a2a" stroke="#b9b4a8" stroke-width="6"/>
      <path d="M40 800H560" stroke="#2a1c1e" stroke-width="6"/>
      ${person({ kind: 'man', x: 305, y: 660, h: 210, pose: 'shock', acc: 'hair' })}
      <g fill="#cfd6e2" opacity=".5">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${f(350 + i * 56)}" cy="${f(812 - i * 6 + (i % 2 ? -5 : 5))}" rx="10" ry="4"/>`).join('')}</g>
      ${car(930, 812, 0.82, { rear: false, lamp: false })}
      <g filter="url(#sb-cut)"><rect x="1474" y="640" width="12" height="170" fill="#4e3a24"/><path d="M1370 640H1560L1590 664L1560 688H1370Z" fill="#d8cfb8"/></g>
      <text x="1468" y="673" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="23" fill="${INK}">사우샘프턴 126마일</text>
      <g transform="rotate(-4 720 370)"><g filter="url(#sb-cut)"><rect x="600" y="210" width="240" height="292" fill="#e9dfc8"/></g>
        <rect x="618" y="228" width="204" height="168" fill="url(#t5d-photo)"/>
        <g clip-path="url(#t5d-ph)"><rect x="618" y="352" width="204" height="44" fill="#8a7050"/>${soldier(668, 120, false)}${soldier(720, 140, true)}${soldier(772, 118, false)}</g>
        <text x="720" y="432" text-anchor="middle" font-family="Gowun Batang" font-style="italic" font-size="21" fill="${INK}">The Merry Wives</text>
        <text x="814" y="490" text-anchor="end" font-family="Gowun Batang" font-weight="700" font-size="15" fill="#9a8a6a" letter-spacing="3">OXFORD</text>
        <circle cx="720" cy="220" r="10" fill="${RED}"/>${ring(720, 298, 26, 66, RED, 0)}</g>
      ${pen(740, 590, '그 밤의 맨더슨은|마로였다', { c: LIGHT, halo: true, size: 48, r: -3 })}${arrow(610, 600, 372, 520, { c: LIGHT, halo: true, bend: 0.12 })}
      ${pen(1180, 436, '0시 12분 전에 떠나야|6시 30분 사우샘프턴', { c: LIGHT, halo: true, size: 42, r: 2 })}${arrow(1150, 508, 1112, 572, { c: LIGHT, halo: true, bend: 0.2 })}`, '#0b1222');
  };

  // 장 4 「부인의 이야기」: 일요일 밤 9시 45분, 응접실 열린 창의 얇은 비단 커튼에 비친 그림자 — 부인이 escritoire 앞에서 지폐와 금화를 건네고,
  //   맨더슨이 처음으로 말로 거짓말을 한다("마로가 달빛 드라이브를 조른다"). 잔디의 마로가 그것을 본다. 돋보기 속은 맨더슨의 덫:
  //   장물(1000파운드·다이아몬드)을 담아 잠근 서류 지갑, 분홍 테이프 열쇠(마로의 외투로), 조지 해리스 명의 선실표. 누가 쐈는지는 그리지 않는다
  const story = () => page(`
      <defs><radialGradient id="t5e-glow" cx=".38" cy=".62" r=".7"><stop offset="0" stop-color="#ffe9b8"/><stop offset=".6" stop-color="#f1d398"/><stop offset="1" stop-color="#d9b06c"/></radialGradient>
        <clipPath id="t5e-curtain"><rect x="360" y="340" width="380" height="370"/></clipPath><clipPath id="t5e-lens"><circle cx="1330" cy="330" r="168"/></clipPath></defs>
      <rect width="1600" height="900" fill="url(#sb-night)"/>${stars([[1060, 70], [1180, 120], [1560, 200], [1000, 180]])}${moon(1540, 84, 30)}
      <path d="M960 640C1100 626 1300 636 1600 626V900H960Z" fill="#2e4032"/><ellipse cx="1120" cy="880" rx="200" ry="22" fill="#cfe0ff" opacity=".1"/>
      <g fill="#0e1626" filter="url(#sb-cut)"><path d="M1500 640C1530 560 1534 470 1514 380C1494 470 1490 560 1500 640Z"/><path d="M1560 640C1584 580 1586 500 1572 430C1556 500 1552 580 1560 640Z"/></g>
      <g filter="url(#sb-cut)"><rect x="-20" y="150" width="1000" height="28" fill="#2a1c1e"/><rect x="-20" y="176" width="980" height="660" fill="#5e3a34"/></g>
      <g stroke="#4e2e28" stroke-width="2" opacity=".6">${Array.from({ length: 20 }, (_, i) => `<path d="M0 ${208 + i * 32}H960"/>`).join('')}</g>
      <rect x="340" y="320" width="420" height="410" fill="#e9e4d6"/><rect x="360" y="340" width="380" height="370" fill="url(#t5e-glow)"/>
      <g clip-path="url(#t5e-curtain)">
        <circle cx="500" cy="560" r="260" fill="url(#sb-lamp)" opacity=".7"/>
        <path d="M392 712V604L478 572V712Z" fill="#5a4128" opacity=".55"/><rect x="398" y="604" width="10" height="108" fill="#5a4128" opacity=".55"/>
        <g opacity=".72">${flat(person({ kind: 'woman', x: 470, y: 712, h: 290, pose: 'reach', color: '#4a3424' }))}${flat(person({ kind: 'man', x: 700, y: 744, h: 400, pose: 'reach', flip: true, color: '#3a2818' }))}</g>
        <g fill="#c9a24f">${[[566, 474], [572, 490], [560, 498]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
        <g stroke="#e8c888" stroke-width="3" opacity=".5">${Array.from({ length: 9 }, (_, i) => `<path d="M${384 + i * 42} 340Q${394 + i * 42} 520 ${382 + i * 42} 710"/>`).join('')}</g></g>
      <path d="M360 525H740" stroke="#e9e4d6" stroke-width="12"/><path d="M550 340V710" stroke="#e9e4d6" stroke-width="5" opacity=".6"/>
      <rect x="330" y="726" width="440" height="16" fill="#cfc8b6" filter="url(#sb-cut)"/>
      <path d="M520 742L380 900H820L700 742Z" fill="#ffe3a0" opacity=".1"/>
      <g fill="#16241a" filter="url(#sb-cut)">${Array.from({ length: 12 }, (_, i) => `<circle cx="${40 + i * 82}" cy="${f(808 + (i % 3) * 6)}" r="${34 + (i % 2) * 8}"/>`).join('')}<rect x="0" y="808" width="960" height="92"/></g>
      ${person({ kind: 'man', x: 1090, y: 884, h: 430, flip: true, acc: 'hair' })}
      <circle cx="1030" cy="700" r="16" fill="${WARM}" opacity=".35"/><rect x="1022" y="697" width="12" height="4" fill="${LITE}"/><circle cx="1020" cy="699" r="4" fill="${WARM}"/>
      <path d="M1016 692C1000 676 1012 662 996 648C984 636 994 622 982 610M1012 690C1004 680 1016 670 1008 658" stroke="${LIGHT}" stroke-width="3" fill="none" opacity=".3" stroke-linecap="round"/>
      ${pen(1072, 446, '잔디의 마로', { c: LIGHT, halo: true, size: 34, r: -3 })}
      <g filter="url(#sb-cut)"><circle cx="1330" cy="330" r="182" fill="${GOLD}"/></g>
      <g clip-path="url(#t5e-lens)"><rect x="1160" y="160" width="340" height="340" fill="#6b4a30"/>
        <g filter="url(#sb-cut)"><rect x="1214" y="226" width="82" height="34" fill="#e9e4d6" transform="rotate(-7 1255 243)"/></g><rect x="1246" y="224" width="12" height="36" fill="${RED}" transform="rotate(-7 1255 243)"/>
        <g filter="url(#sb-cut)"><rect x="1206" y="244" width="196" height="140" rx="10" fill="#4a2e1c"/></g><path d="M1214 290H1394" stroke="#3a2214" stroke-width="4"/>
        <path d="M1304 244V302" stroke="#2e1a10" stroke-width="14"/><rect x="1292" y="298" width="24" height="22" rx="3" fill="#c9a64a"/><path d="M1296 300V290Q1304 280 1312 290V300" stroke="#c9a64a" stroke-width="4" fill="none"/><circle cx="1304" cy="310" r="3" fill="#4a2e1c"/>
        <g filter="url(#sb-cut)"><path d="M1384 420Q1360 374 1390 362L1410 356Q1438 370 1420 420Z" fill="#d8be86"/><path d="M1426 424Q1414 392 1436 384L1450 380Q1470 392 1458 424Z" fill="#c9ad74"/></g>
        <path d="M1388 372Q1400 380 1414 366" stroke="#8a6a3a" stroke-width="3" fill="none"/>${[[1396, 392], [1408, 404], [1440, 400]].map(([x, y]) => `<path d="M${x} ${y - 7}L${x + 5} ${y}L${x} ${y + 7}L${x - 5} ${y}Z" fill="#f4fbff"/>`).join('')}
        <g transform="rotate(7 1290 432)"><g filter="url(#sb-cut)"><rect x="1224" y="404" width="132" height="56" fill="#efe4cc"/></g><path d="M1234 416H1346" stroke="${RED}" stroke-width="3"/>
          <text x="1290" y="444" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="15" fill="${INK}">GEORGE HARRIS</text></g>
        <g transform="translate(1424 250) rotate(28)"><path d="M-14 0Q-34 -16 -46 0Q-34 16 -14 0" fill="#e88aa0"/><circle r="12" fill="none" stroke="#c9a64a" stroke-width="5"/><rect x="10" y="-3" width="42" height="6" fill="#c9a64a"/><rect x="42" y="3" width="6" height="9" fill="#c9a64a"/></g></g>
      ${pen(1366, 566, '잠근 지갑 속엔 장물,|열쇠는 마로의 외투에', { c: LIGHT, halo: true, size: 40, r: 2 })}
      ${pen(866, 280, '4년 만에 처음 들은|그의 거짓말', { c: LIGHT, halo: true, size: 44, r: 3 })}${arrow(808, 330, 730, 384, { c: LIGHT, halo: true, bend: 0.2 })}
      ${pen(560, 790, '“마로가 달빛 드라이브를 조른다”', { c: LIGHT, halo: true, size: 42, r: -1 })}`, '#0b1222');

  // 장 5 「최후의 사건」: 일요일 밤 10시 반 무렵, 달빛의 골프장 8번 그린. 깃대 옆 미끄러진 자국과 부드러운 검은 모자, 발치에서 먼 마로의 총.
  //   문 밖 길로 마로의 차 램프가 돌아오고, 9번 티 가시금작화 뒤에 웅크린 노신사 컵플스. 이슬 털린 자국은 담을 따라 들길로(11시 5분 호텔 필기실)
  const lastCase = () => page(`
      <rect width="1600" height="900" fill="url(#sb-night)"/>${stars([[560, 80], [700, 200], [1240, 90], [1420, 160], [1540, 70], [60, 260]])}${moon(230, 150, 50)}
      <path d="M0 470C200 440 420 458 640 450C900 436 1200 470 1600 450V560H0Z" fill="#2c3858"/>
      <rect y="534" width="1600" height="36" fill="#a8a28e" opacity=".8"/>
      <path d="M352 506L700 462V566L352 520Z" fill="#ffe3a0" opacity=".3"/>
      ${car(150, 600, 0.55, { rear: false, lamp: true })}<circle cx="355" cy="506" r="40" fill="url(#sb-lamp)"/>
      <g filter="url(#sb-cut)" fill="#0e1626"><rect x="66" y="430" width="26" height="190"/>${[[30, 420, 66], [100, 380, 74], [160, 424, 58], [60, 350, 56], [130, 336, 50]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <g filter="url(#sb-cut)"><rect x="-10" y="560" width="414" height="58" fill="#9a9284"/><rect x="566" y="560" width="1050" height="58" fill="#9a9284"/></g>
      <g stroke="#7a7466" stroke-width="3" fill="none">${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 74 + (i % 2) * 30} 562V616"/>`).join('')}<path d="M0 588H404M566 588H1600"/></g>
      <rect x="404" y="540" width="16" height="82" fill="#6b5a44"/><rect x="552" y="540" width="16" height="82" fill="#6b5a44"/>
      <g stroke="#b8a888" stroke-width="7" stroke-linecap="round" fill="none"><path d="M420 566L334 612M420 580L334 628M420 594L334 644M420 608L334 660M420 620L334 674M420 566L334 674"/></g>
      <path d="M0 618H1600V900H0Z" fill="#2a3a22"/><ellipse cx="100" cy="650" rx="170" ry="30" fill="#05080f" opacity=".55"/>
      <g stroke="#3a4c2e" stroke-width="3" opacity=".7">${Array.from({ length: 30 }, (_, i) => { const x = (i * 157) % 1600, y = 650 + ((i * 61) % 240); return `<path d="M${x} ${y}l6 -14"/>`; }).join('')}</g>
      <ellipse cx="860" cy="730" rx="330" ry="72" fill="#6f8a5a"/><ellipse cx="880" cy="722" rx="250" ry="48" fill="#7d9868" opacity=".7"/>
      <g stroke="#3e5230" stroke-width="6" fill="none" stroke-linecap="round"><path d="M856 724l40 10"/><path d="M864 712l30 4"/><path d="M880 752l36 -8"/><path d="M1028 726l34 -12"/><path d="M1036 740l40 -4"/><path d="M946 760l26 6"/><path d="M822 744l24 -10"/></g>
      <ellipse cx="931" cy="730" rx="9" ry="4" fill="#1a2414"/><rect x="928" y="556" width="6" height="174" fill="#e9e4d6"/><path d="M934 558L1004 578L934 600Z" fill="${RED}"/>
      <text x="958" y="587" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="22" fill="${PAPER}">8</text>
      <g transform="translate(990 744)" filter="url(#sb-cut)"><ellipse rx="42" ry="9" fill="${INK}"/><path d="M-24 -2Q-22 -32 0 -32Q22 -32 24 -2Z" fill="${INK}"/></g>
      <g transform="translate(760 780) rotate(-10)" fill="#a2a6a8" filter="url(#sb-cut)"><rect x="-6" y="-6" width="48" height="8" rx="2"/><rect x="-18" y="-10" width="22" height="14" rx="4"/><path d="M-18 -4L-8 -4L-12 22Q-14 28 -22 26L-26 20Z"/><path d="M-8 4Q-2 12 -10 12" stroke="#a2a6a8" stroke-width="3" fill="none"/></g>
      ${person({ kind: 'man', x: 1352, y: 806, h: 320, flip: true, rot: -10 })}
      <path d="M1312 533L1296 562L1322 548Z" fill="${INK}"/>
      <g filter="url(#sb-cut)" fill="#25331b">${[[1250, 720, 50], [1300, 690, 58], [1360, 680, 62], [1420, 694, 56], [1470, 720, 48], [1330, 740, 60], [1410, 744, 58], [1230, 760, 40], [1490, 760, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <g fill="#d8b830">${(() => { const r = K.rnd(9); return Array.from({ length: 34 }, () => `<circle cx="${f(1210 + r() * 300)}" cy="${f(650 + r() * 130)}" r="${f(3 + r() * 3)}"/>`).join(''); })()}</g>
      <path d="M1480 676Q1540 640 1600 612" stroke="${LIGHT}" stroke-width="4" stroke-dasharray="6 12" fill="none" opacity=".8"/>
      ${pen(1360, 446, '세 번째 사람, 컵플스', { c: LIGHT, halo: true, size: 46, r: -3 })}
      ${pen(500, 810, '두 손목을 붙들고 막다가|1야드 앞에서 총이 터졌다', { c: LIGHT, halo: true, size: 44, r: -2 })}${arrow(700, 784, 864, 744, { c: LIGHT, halo: true, bend: -0.2 })}
      ${pen(1400, 836, '들길로 달려|11시 5분, 호텔 필기실 창으로', { c: LIGHT, halo: true, size: 36, r: 2 })}`, '#0b1222');

  return [
    { ch: 0, title: '바닷가의 아침', cap: '맨더슨의 옷차림엔 서두른 흔적과 공들인 흔적이 한 몸에 있었다. 그 많은 것을 챙겨 입은 사람이 틀니만 침실에 두고 나왔다.', svg: morning },
    { ch: 1, title: '일요일 밤', cap: '총성은 집에서 먼 곳에서 울렸다. 11시 15분 마틴이 본 서재의 주인은 등과 모자뿐이었고, 위층에 오른 그는 계단으로 내려오지 않았다.', dark: true, svg: sunday },
    { ch: 2, title: '주인의 방', cap: '11시 반 주인의 방에 든 사람은 맨더슨이 아니었다. 그의 구두를 억지로 신은 그 사람은 잠든 부인의 방을 지나 발코니로 내려갔다.', dark: true, svg: master },
    { ch: 3, title: '그 밤의 행방', cap: '그 밤의 맨더슨은 옥스퍼드 무대에 섰던 비서 마로였다. 그는 발코니로 내려가 0시 12분 전에 사우샘프턴으로 떠났다.', dark: true, svg: whereabouts },
    { ch: 4, title: '부인의 이야기', cap: '부부를 식힌 것은 맨더슨의 근거 없는 질투였다. 그는 비서에게 도둑 누명을 씌울 덫을 놓고, 아내에게 처음 거짓말을 했다.', dark: true, svg: story },
    { ch: 5, title: '최후의 사건', cap: '그린의 세 번째 사람은 컵플스였다. 자기 가슴을 겨눈 맨더슨의 두 손목을 붙들고 막다가, 1야드 앞에서 총이 터졌다.', dark: true, svg: lastCase },
  ];
});
