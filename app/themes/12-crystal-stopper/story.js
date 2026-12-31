// 〈수정 마개〉 시작 그림책 — 1911년 9월 말 앙기앵 호숫가. 뤼팽 일당·별장 주인 쪽 인물, 그날 밤의 빈 별장, 이튿날 아침 잠긴 방에서 사라진 마개, 남은 흔적·질문·첫 할 일, 그리고 빈 진상 페이지(장 다섯).
// 그림 도구는 js/storybook.js 의 G.StoryKit. 스포일러 금지: 마개의 정체, 명단, 넷째 손의 정체, 결말은 그리지 않는다.
G.registerStory('12-crystal-stopper', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, page, person } = K;
  const GAS = '#e4efd6', SAND = '#e6d9bd';

  // ───────── 이 테마의 정의(그라디언트 id 는 sb-t12-) ─────────
  const DEFS = `<defs>
    <linearGradient id="sb-t12-fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd6e4" stop-opacity="0"/><stop offset=".5" stop-color="#cfd6e4" stop-opacity=".42"/><stop offset="1" stop-color="#cfd6e4" stop-opacity="0"/></linearGradient>
    <radialGradient id="sb-t12-gas"><stop offset="0" stop-color="#f4fbe9" stop-opacity=".95"/><stop offset=".45" stop-color="#d9ecc6" stop-opacity=".35"/><stop offset="1" stop-color="#d9ecc6" stop-opacity="0"/></radialGradient>
    <linearGradient id="sb-t12-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4868"/><stop offset="1" stop-color="#151c30"/></linearGradient>
    <linearGradient id="sb-t12-morn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d3df"/><stop offset="1" stop-color="#e9ecef"/></linearGradient>
  </defs>`;

  // ───────── 옆얼굴(200×240 상자, 오른쪽을 본다) ─────────
  const H = K.HEAD, L = '#e9dfc8';
  const P = {
    // 아르센 뤼팽: 실크해트, 외눈 안경, 망토 깃, 흰 셔츠 앞섶
    t12_lupin: `<g transform="translate(0 16)"><path d="M38 240C44 204 58 180 76 164L96 190C84 204 80 222 82 240Z"/><path d="${H}"/><path d="M68 72C62 92 64 112 72 124L88 120C82 102 82 86 86 66Z"/>
      <path d="M86 52L90 -2H150L154 52Z"/><path d="M60 54C88 46 150 46 180 52C160 60 86 62 60 54Z"/><rect x="88" y="38" width="64" height="7" fill="#4a3c34"/>
      <circle cx="150" cy="100" r="12" fill="none" stroke="${L}" stroke-width="3.5"/><path d="M144 111C138 140 124 164 112 196" stroke="${L}" stroke-width="2" fill="none"/>
      <path d="M146 196L178 210L176 240H140Z" fill="${L}"/><path d="M148 198L160 206L150 212Z"/></g>`,
    // 질베르: 납작 모자, 젊은 얼굴, 목수건
    t12_gilbert: `<path d="${H}"/><path d="M64 88C60 48 94 30 128 32C156 34 170 50 172 66L200 78C186 84 160 82 134 78C110 74 84 78 64 94Z"/><path d="M66 90C58 102 60 116 70 124C68 110 72 100 80 94Z"/>
      <path d="M86 186C110 198 140 198 156 190L160 206C132 216 102 212 82 202Z" fill="none" stroke="${L}" stroke-width="3"/>`,
    // 보슈레: 중산모, 덥수룩한 수염
    t12_vaucheray: `<path d="${H}"/><path d="M76 64C72 16 164 12 164 62Z"/><ellipse cx="120" cy="63" rx="62" ry="9"/>
      <path d="M94 116C96 160 118 200 150 210C174 206 186 184 182 152L170 142C160 158 142 162 128 160C116 148 108 130 106 114Z"/>`,
    // 알렉시 도브레크: 벗어진 머리, 굵은 목, 처진 콧수염
    t12_daubrecq: `<path d="M80 150C74 190 66 214 56 240H198C194 214 186 198 176 188C180 176 174 166 158 160L100 150Z"/><path d="${H}"/>
      <path d="M68 124C58 96 62 72 80 58C76 80 80 102 92 120Z"/><path d="M150 128C162 134 178 138 188 132C186 146 168 150 152 142Z"/>`,
    // 레오나르: 단정히 빗은 머리, 흰 깃과 나비넥타이
    t12_leonard: `<path d="${H}"/><path d="M66 118C60 70 88 38 124 38C148 38 162 52 166 70C142 60 112 62 94 76C82 86 76 100 78 120Z"/>
      <path d="M100 198L152 190L158 208L104 216Z" fill="${L}"/><path d="M150 200L174 190L172 214Z"/>`,
    // 프라스빌: 뾰족한 턱수염, 콧수염, 빳빳한 깃
    t12_prasville: `<path d="${H}"/><path d="M68 112C62 70 90 40 126 40C150 40 164 54 166 72C150 64 120 62 100 70C84 80 76 96 76 114Z"/>
      <path d="M120 160C140 170 160 168 168 160C174 182 166 206 150 226C140 208 126 188 120 172Z"/><path d="M154 128C166 133 178 133 186 128C184 138 170 142 156 138Z"/>
      <path d="M94 200L146 194L150 210L98 218Z" fill="${L}"/>`,
  };
  function cam(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s, id = `sb-t12-c${key}${cx}`;
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${L}"/>
      <clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - 130}" y="${cy + ry + 22}" width="260" height="48" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 56}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="28" fill="${PAPER}">${name}</text>
      <text x="${cx}" y="${cy + ry + 104}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${line}</text></g>`;
  }
  const tie2 = (x1, y1, x2, y2, label, dashed) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, w = 40 + label.length * 25;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${dashed ? RED : INK}" stroke-width="5" ${dashed ? 'stroke-dasharray="14 12"' : ''}/>
      <rect x="${mx - w / 2}" y="${my - 25}" width="${w}" height="50" rx="25" fill="${dashed ? RED : INK}"/><text x="${mx}" y="${my + 9}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="25" fill="${PAPER}">${label}</text>`;
  };
  const qmark = (x, y, r = 34) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}"/><text x="${x}" y="${y + r * 0.42}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${r * 1.18}" fill="${PAPER}">?</text>`;
  const pen = (x, y, t, size = 36, color = RED, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Nanum Pen Script" font-size="${size}" fill="${color}">${t}</text>`;

  // ───────── 사람 실루엣 + 이 테마의 옷차림(망토·베일·자루·등불) ─────────
  const fig = (o, extra = '') => {
    const { x, y, h, flip = false, rot = 0, color = INK } = o;
    return person(o) + (extra ? `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -h : h} ${h})" fill="${color}" stroke="none" filter="url(#sb-cut)">${extra}</g>` : '');
  };
  const CAPE = '<path d="M-.06 -.86C-.15 -.84-.2 -.76-.23 -.56L-.27 -.36C-.12 -.34.04 -.37.17 -.43L.15 -.7C.13 -.8.1 -.85.05 -.86Z"/>';
  const VEIL = '<path d="M0 -1.07C-.07 -1.07-.11 -1.0-.12 -.92C-.14 -.82-.17 -.72-.2 -.6L.2 -.6C.17 -.72.14 -.82.12 -.92C.11 -1.0.07 -1.07 0 -1.07Z"/>';
  const SACK = '<path d="M-.1 -.8C-.24 -.92-.3 -.78-.28 -.66C-.24 -.56-.12 -.6-.08 -.7Z"/><path d="M-.1 -.8L-.06 -.9" stroke-width=".03"/>';
  const lupin = (o) => fig(Object.assign({ kind: 'man', acc: 'tophat' }, o), CAPE + (o.lantern ? `<rect x=".31" y="-.75" width=".09" height=".13" rx=".012"/><rect x=".33" y="-.72" width=".05" height=".07" fill="${WARM}"/>` : ''));

  // ───────── 수정 마개(줄기 끝이 바닥 0) ─────────
  const stopper = (x, y, s = 1, ghost) => {
    const g = ghost ? `fill="none" stroke="${GOLD}" stroke-width="3" stroke-dasharray="7 6"` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})">${ghost ? `<path d="M-9 0L-11 -38L-16 -38L-12 -46L-18 -46L-30 -60L-22 -84L0 -96L22 -84L30 -60L18 -46L12 -46L16 -38L11 -38L9 0Z" ${g}/>` : `
      <path d="M-9 0L-11 -38L11 -38L9 0Z" fill="#dfe9ec" stroke="#7e949c" stroke-width="2"/><path d="M-5 -4L-6 -34" stroke="#fff" stroke-width="2.5" opacity=".8"/>
      <path d="M-16 -38L16 -38L12 -46L-12 -46Z" fill="#a8893f"/>
      <path d="M-18 -46L-30 -60L-22 -84L0 -96L22 -84L30 -60L18 -46Z" fill="#c9a44a" stroke="#7a6028" stroke-width="2"/>
      <path d="M-18 -46L-10 -70L0 -96M18 -46L10 -70L0 -96M-30 -60L-10 -70L10 -70L30 -60M-22 -84L-10 -70M22 -84L10 -70" stroke="#7a6028" stroke-width="2" fill="none"/>
      <path d="M-16 -78L-8 -88" stroke="#fff4d6" stroke-width="3.5" stroke-linecap="round"/>`}</g>`;
  };

  // ───────── 나무 한 그루(높이 약 200·s) ─────────
  const tree = (x, y, s, c) => `<g fill="${c}"><rect x="${x - 8 * s}" y="${y - 70 * s}" width="${16 * s}" height="${70 * s}"/>${[[-34, -100, 46], [24, -112, 50], [-4, -150, 48], [40, -78, 36], [-44, -70, 32], [0, -96, 44]].map(([dx, dy, r]) => `<circle cx="${(x + dx * s).toFixed(1)}" cy="${(y + dy * s).toFixed(1)}" r="${(r * s).toFixed(1)}"/>`).join('')}</g>`;
  const trees = (list, c) => `<g filter="url(#sb-cut)">${list.map(([x, y, s]) => tree(x, y, s, c)).join('')}</g>`;

  // ───────── 망사르드 지붕 집(앙기앵 빌라 = 2층, 파리 저택 = 3층). x 왼쪽, y 땅, s 배율 ─────────
  function villa(x, y, s, o = {}) {
    const wall = o.wall || '#cdbf9f', roof = o.roof || '#3e4352', dark = '#363c52', F = o.floors || 2, T = -105 * F;
    const wins = [30, 120, 250, 340];
    const shut = (wx, wy) => `<rect x="${wx}" y="${wy}" width="40" height="68" fill="${dark}"/>${[1, 2, 3, 4, 5].map((k) => `<rect x="${wx}" y="${wy + k * 11.3}" width="40" height="2.4" fill="#23283a"/>`).join('')}`;
    const ground = wins.map((wx, i) => i === o.lit ? `<rect x="${wx}" y="-92" width="40" height="70" fill="${GAS}"/><rect x="${wx + 18}" y="-92" width="4" height="70" fill="${INK}"/><rect x="${wx}" y="-60" width="40" height="4" fill="${INK}"/>` : shut(wx, -92)).join('');
    const upper = Array.from({ length: F - 1 }, (_, f) => { const wy = -92 - 105 * (f + 1); return `<rect x="-6" y="${wy - 22}" width="412" height="9" fill="#a8997a"/>${wins.map((wx) => shut(wx, wy) + (o.balcony ? `<rect x="${wx - 5}" y="${wy + 62}" width="50" height="5" fill="#23283a"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${wx - 3 + k * 11}" y="${wy + 48}" width="3" height="16" fill="#23283a"/>`).join('')}<rect x="${wx - 5}" y="${wy + 46}" width="50" height="4" fill="#23283a"/>` : '')).join('')}`; }).join('');
    const glow = o.lit !== undefined ? `<circle cx="${x + (wins[o.lit] + 20) * s}" cy="${y - 57 * s}" r="${150 * s}" fill="url(#sb-t12-gas)"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)">
      <rect x="56" y="${T - 142}" width="26" height="64" fill="${roof}"/><rect x="318" y="${T - 142}" width="26" height="64" fill="${roof}"/>
      <path d="M-16 ${T + 2}L416 ${T + 2}L386 ${T - 90}L14 ${T - 90}Z" fill="${roof}"/><rect x="10" y="${T - 100}" width="380" height="12" fill="${roof}"/>
      ${[70, 178, 286].map((dx) => `<rect x="${dx}" y="${T - 76}" width="44" height="48" fill="${wall}"/><path d="M${dx - 6} ${T - 76}L${dx + 22} ${T - 100}L${dx + 50} ${T - 76}Z" fill="${wall}"/><rect x="${dx + 10}" y="${T - 66}" width="24" height="34" fill="${dark}"/>`).join('')}
      <rect x="0" y="${T}" width="400" height="${-T}" fill="${wall}"/>
      ${upper}${ground}
      <rect x="176" y="-100" width="48" height="100" fill="#4e3524"/><path d="M164 0L236 0L244 14L156 14Z" fill="#a8997a"/><path d="M172 -104h56l-28-18z" fill="#a8997a"/>
    </g>${glow}`;
  }
  // 맞은편 기슭의 카지노(불 켜진 창들)
  const casino = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)"><g fill="#222b44"><rect x="0" y="-56" width="320" height="56"/><rect x="120" y="-96" width="80" height="42"/><path d="M118 -96Q160 -150 202 -96Z"/><rect x="156" y="-170" width="8" height="34"/><rect x="-10" y="-60" width="340" height="8"/></g>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${12 + i * 26}" y="-40" width="12" height="20" fill="${WARM}"/>`).join('')}${[132, 152, 172].map((wx) => `<rect x="${wx}" y="-84" width="12" height="20" fill="${WARM}"/>`).join('')}</g>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${x + (14 + i * 26) * s}" y="${y + 14}" width="${8 * s}" height="${60 + (i % 3) * 22}" fill="${WARM}" opacity=".28"/>`).join('')}`;
  // 노 젓는 배. crew: [[dx, hat]] (top | cap | bowler)
  const HATS = { top: '<rect x="-9" y="-94" width="18" height="26"/><rect x="-15" y="-71" width="30" height="4"/>', cap: '<path d="M-12 -64Q0 -82 13 -66L24 -63Z"/>', bowler: '<path d="M-11 -66Q0 -86 11 -66Z"/><rect x="-16" y="-69" width="32" height="5"/>' };
  const boat = (x, y, s, crew, oar) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)" fill="#16131a">
    ${crew.map(([dx, hat]) => `<g transform="translate(${dx} -14)"><path d="M-18 0L-14 -46Q0 -54 14 -46L18 0Z"/><circle cy="-60" r="12"/>${HATS[hat] || ''}</g>`).join('')}
    ${oar ? `<path d="M${oar - 10} -50L${oar + 90} 26" stroke="#16131a" stroke-width="5"/><path d="M${oar + 10} -50L${oar - 90} 26" stroke="#16131a" stroke-width="5"/>` : ''}
    <path d="M-120 -18L124 -24Q110 8 66 14L-76 14Q-110 8-120 -18Z"/></g>
    <path d="M${x - 150 * s} ${y + 22 * s}q${40 * s} -8 ${80 * s} 0t${80 * s} 0t${80 * s} 0t${80 * s} 0" stroke="#8a9abd" stroke-width="3" fill="none" opacity=".55"/>`;
  const fog = (y, h, o = 1, x = 0, w = 1600) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sb-t12-fog)" opacity="${o}"/>`;
  // 호숫가 작은 보트 창고(썩은 지붕) 아래 돌계단
  const boathouse = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#sb-cut)">
    <path d="M8 -112L150 -78V0H8Z" fill="#2e281f"/>${[30, 56, 82, 108, 132].map((px) => `<path d="M${px} ${-106 + (px - 8) * 0.24}V0" stroke="#3e3529" stroke-width="3"/>`).join('')}<rect x="66" y="-60" width="34" height="60" fill="#14110d"/>
    <path d="M-12 -114L90 -96L104 -84L172 -76L170 -66L96 -74L84 -86L-10 -102Z" fill="#4a3f30"/>
    <rect x="20" y="-4" width="124" height="14" fill="#7a7466"/><rect x="34" y="10" width="110" height="14" fill="#6a6458"/><rect x="48" y="24" width="96" height="12" fill="#57524a"/></g>`;

  // ───────── 앙기앵 빌라 1층 단면(배선실 | 식당 | 현관홀) ─────────
  function villaInside(people) {
    const tile = Array.from({ length: 12 }, (_, i) => `<path d="M${160 + i * 40} 520V742" stroke="#cfc9bb" stroke-width="2"/>`).join('') + [560, 600, 640, 680, 720].map((yy) => `<path d="M156 ${yy}H640" stroke="#cfc9bb" stroke-width="2"/>`).join('');
    const stripes = Array.from({ length: 16 },(_, i) => `<rect x="${1066 + i * 24}" y="200" width="8" height="400" fill="#a88a5a" opacity=".6"/>`).join('');
    return `<rect width="1600" height="900" fill="url(#sb-night)"/>
      <g filter="url(#sb-cut)"><path d="M110 190L800 132L1490 190L1490 772L110 772Z" fill="#2a2433"/></g>
      <rect x="150" y="200" width="490" height="550" fill="#d9d3c4"/><rect x="150" y="520" width="490" height="222" fill="#e6e2d6"/>${tile}
      <rect x="656" y="200" width="384" height="550" fill="#6a4a2e"/><rect x="656" y="600" width="384" height="142" fill="#4e3524"/>
      <rect x="1056" y="200" width="394" height="550" fill="#b89a6a"/>${stripes}<rect x="1056" y="600" width="394" height="142" fill="#5e4126"/>
      <rect x="150" y="742" width="490" height="30" fill="#b8a890"/><rect x="656" y="742" width="384" height="30" fill="#7c5a36"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${1056 + i * 40}" y="742" width="40" height="30" fill="${i % 2 ? '#1e1a1a' : '#e8e2d2'}"/>`).join('')}
      <!-- 배선실: 큰 자물쇠 벽장, 벽 전화, 넘어진 의자 -->
      <g filter="url(#sb-cut)"><rect x="176" y="300" width="200" height="442" fill="#5e4126"/><rect x="174" y="292" width="204" height="14" fill="#4a321c"/>
        <rect x="190" y="320" width="80" height="400" fill="none" stroke="#7c5a36" stroke-width="5"/><rect x="282" y="320" width="80" height="400" fill="none" stroke="#7c5a36" stroke-width="5"/>
        <rect x="300" y="492" width="46" height="58" rx="3" fill="#2a2a2c"/><circle cx="323" cy="514" r="6" fill="${GOLD}"/><rect x="320" y="516" width="6" height="16" fill="${GOLD}"/></g>
      <g filter="url(#sb-cut)"><rect x="540" y="330" width="62" height="104" rx="4" fill="#4e3524"/><circle cx="554" cy="324" r="11" fill="#a4a8aa"/><circle cx="588" cy="324" r="11" fill="#a4a8aa"/><path d="M602 380h16v26" stroke="#2a2a2c" stroke-width="6" fill="none"/></g>
      <g filter="url(#sb-cut)" fill="#4a321c" transform="translate(596 742) rotate(-80)"><rect x="0" y="-140" width="12" height="140"/><rect x="0" y="-136" width="18" height="64" fill="#6a4a2e"/><rect x="0" y="-62" width="72" height="12"/><rect x="60" y="-62" width="12" height="62"/></g>
      <path d="M556 430C536 520 600 590 586 650C578 690 600 724 618 730" stroke="#1e1a1a" stroke-width="4" fill="none"/>
      <g filter="url(#sb-cut)" fill="#2a2a2c"><path d="M612 724L654 712L658 734L616 742Z"/><circle cx="656" cy="722" r="13"/></g>
      <!-- 식당: 식지 않은 저녁상 -->
      <circle cx="850" cy="560" r="230" fill="url(#sb-lamp)"/>
      <g filter="url(#sb-cut)"><rect x="700" y="600" width="300" height="22" fill="#3b2a1c"/><rect x="714" y="618" width="16" height="124" fill="#3b2a1c"/><rect x="970" y="618" width="16" height="124" fill="#3b2a1c"/><path d="M700 600h150v52h-150z" fill="#efe4cc"/>
        <path d="M850 600l-22-40h44z" fill="#7a5a36"/><circle cx="850" cy="552" r="16" fill="${WARM}"/>
        <ellipse cx="760" cy="596" rx="38" ry="8" fill="#efe4cc" stroke="#8a7a60" stroke-width="2"/><rect x="920" y="540" width="16" height="58" rx="5" fill="#2c3a2a"/><rect x="924" y="526" width="8" height="18" fill="#2c3a2a"/><ellipse cx="895" cy="592" rx="24" ry="10" fill="#c49a5a"/></g>
      <g stroke="#efe4cc" stroke-width="4" fill="none" opacity=".75" stroke-linecap="round"><path d="M748 584c-10-14 10-22 0-36"/><path d="M770 584c-10-14 10-22 0-36"/></g>
      <!-- 현관홀: 가스등, 창 너머 안개 -->
      <rect x="1200" y="240" width="140" height="150" fill="#3a4766"/>${fog(250, 130, 1.4, 1200, 140)}
      ${[[1236, 340], [1270, 352], [1306, 332]].map(([lx, ly]) => `<circle cx="${lx}" cy="${ly}" r="16" fill="url(#sb-lamp)"/><circle cx="${lx}" cy="${ly}" r="4" fill="${WARM}"/>`).join('')}
      <rect x="1200" y="240" width="140" height="150" fill="none" stroke="${INK}" stroke-width="8"/><rect x="1266" y="240" width="8" height="150" fill="${INK}"/>
      <circle cx="1090" cy="420" r="210" fill="url(#sb-t12-gas)"/><g filter="url(#sb-cut)"><path d="M1056 430h30v-8" stroke="#a8843e" stroke-width="6" fill="none"/><path d="M1076 418Q1090 390 1104 418Z" fill="${GAS}"/></g>
      <g filter="url(#sb-cut)"><rect x="1380" y="440" width="66" height="302" fill="#4e3524"/><rect x="1390" y="456" width="46" height="120" fill="#6a7a96"/><path d="M1398 456v120M1413 456v120M1428 456v120" stroke="${INK}" stroke-width="4"/></g>
      ${people || ''}
      <rect x="150" y="200" width="1300" height="550" fill="none" stroke="${INK}" stroke-width="16"/><rect x="640" y="200" width="16" height="240" fill="${INK}"/><rect x="1040" y="200" width="16" height="240" fill="${INK}"/>`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳
    { cap: '빈집이라던 별장에 불이 켜져 있었다. 오늘 밤 나와 두 부하가 털기로 한 집이었다.', svg: () => page(`${DEFS}
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>${[[120, 70], [380, 130], [640, 50], [980, 110], [1180, 60], [1500, 120], [820, 160], [260, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd"/>`).join('')}
        <path d="M1380 130a46 46 0 1 0 30 80a38 38 0 1 1 -30 -80z" fill="#f3e6c4"/>
        <path d="M0 482C200 468 420 470 640 476S900 482 1060 486V520H0Z" fill="#2a3450"/>${trees([[60, 488, 0.5], [620, 486, 0.55], [720, 488, 0.45], [880, 490, 0.55]], '#26304a')}${casino(180, 490, 1)}
        <rect y="488" width="1600" height="412" fill="url(#sb-t12-lake)"/>
        ${[[220, 580, 260], [640, 640, 200], [400, 720, 320], [160, 820, 240], [620, 860, 200]].map(([x, y, w]) => `<path d="M${x} ${y}h${w}" stroke="#7d8db0" stroke-width="3" opacity=".45"/>`).join('')}
        <path d="M860 900C880 780 940 660 1060 616C1200 572 1400 566 1600 552V900Z" fill="#1f2b1c"/>
        ${trees([[1000, 620, 1.15], [1480, 600, 1.45], [1580, 640, 1.1]], '#22301f')}${villa(1040, 616, 0.95, { wall: '#d3c4a1', lit: 1 })}
        <path d="M1230 630C1180 700 1080 750 1000 790" stroke="#b7a789" stroke-width="14" fill="none"/>
        ${boathouse(890, 800, 0.9)}
        ${fog(530, 110)}${fog(660, 160, 0.8)}
        <ellipse cx="420" cy="620" rx="420" ry="40" fill="#d6dbe6" opacity=".22" filter="url(#sb-soft)"/><ellipse cx="1200" cy="660" rx="380" ry="34" fill="#d6dbe6" opacity=".2" filter="url(#sb-soft)"/>
        <g fill="#0f140e" filter="url(#sb-cut)">${Array.from({ length: 16 }, (_, i) => `<path d="M${20 + i * 22} 900Q${14 + i * 22} ${820 - (i % 4) * 26} ${30 + i * 22 + (i % 2 ? 10 : -6)} ${760 - (i % 3) * 30}Q${26 + i * 22} ${830 - (i % 4) * 20} ${36 + i * 22} 900Z"/>`).join('')}</g>`) },

    // 2. 사람들(1) — 뤼팽 일당
    { cap: '나는 아르센 뤼팽이다. 부하 질베르가 작은 마개 하나만은 꼭 챙겨 달라고 했다.', people: [['아르센 뤼팽', '두 사람을 이끄는 나'], ['질베르', '내가 아끼는 젊은 부하'], ['보슈레', '성미가 거친 부하']], svg: () => page(`
        <rect width="1600" height="900" fill="${SAND}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${tie2(380, 330, 800, 330, '부하')}${tie2(800, 330, 1220, 330, '부하')}
        ${cam(380, 330, 't12_gilbert', '질베르', '뤼팽이 아끼는 젊은 부하')}
        ${cam(800, 320, 't12_lupin', '아르센 뤼팽', '신사 강도. 이 밤 일의 두목', 1.08)}
        ${cam(1220, 330, 't12_vaucheray', '보슈레', '거칠고 사나운 부하')}
        <path d="M380 600Q390 720 540 748" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(574, 752)}
        ${stopper(660, 806, 0.95)}
        ${pen(720, 770, '질베르는 따로 찾는 것이 있다?', 40, RED, 'start')}`, SAND) },

    // 3. 사람들(2) — 별장의 주인 쪽
    { cap: '별장 주인 도브레크 의원은 시종 레오나르와 함께 파리에 가 있을 터였다.', people: [['도브레크', '별장을 소유한 하원의원'], ['레오나르', '의원의 시종'], ['프라스빌', '파리 경찰청 사무총장']], svg: () => page(`
        <rect width="1600" height="900" fill="${SAND}"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>
        ${tie2(330, 330, 800, 330, '주인과 시종')}
        ${cam(330, 330, 't12_leonard', '레오나르', '도브레크의 시종', 0.95)}
        ${cam(800, 320, 't12_daubrecq', '알렉시 도브레크', '하원의원. 앙기앵 별장의 주인', 1.08)}
        ${cam(1270, 330, 't12_prasville', '프라스빌', '파리 경찰청 사무총장', 0.95)}
        <path d="M800 610Q820 760 1035 760Q1250 760 1270 600" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/>${qmark(1035, 760)}
        ${pen(1035, 836, '경찰은 왜 의원을 지켜볼까?', 38)}`, SAND) },

    // 4. 그날 밤(1) — 빈 별장의 불빛
    { cap: '1911년 9월 말, 파리 북쪽 앙기앵 호숫가. 별장에 다가가니 창 너머로 가스등이 보였다.', svg: () => page(`${DEFS}
        <rect width="1600" height="900" fill="url(#sb-night)"/>${[[140, 90], [420, 160], [700, 70], [1000, 130], [1300, 80], [1520, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff7dd" opacity=".7"/>`).join('')}
        <path d="M0 560C300 540 600 548 900 552V600H0Z" fill="#1c2338"/>${casino(40, 572, 0.6)}
        <rect y="580" width="1600" height="320" fill="url(#sb-t12-lake)"/>
        <path d="M720 900C760 760 800 680 900 650C1100 600 1400 600 1600 590V900Z" fill="#141c12"/>
        ${trees([[300, 586, 0.45], [520, 588, 0.4]], '#1c2338')}
        ${trees([[880, 664, 1.25], [1500, 650, 1.7]], '#1a2418')}${villa(920, 650, 1.25, { wall: '#b3a68a', roof: '#2e3240', lit: 1 })}
        ${boathouse(720, 790, 1.05)}
        ${fog(600, 140, 1.2)}${fog(700, 120, 0.7)}
        ${boat(470, 780, 1.05, [[-60, 'cap'], [10, 'bowler'], [80, 'top']], 10)}${boat(170, 850, 0.8, [[0, '']], -10)}
        <ellipse cx="600" cy="700" rx="520" ry="40" fill="#d6dbe6" opacity=".18" filter="url(#sb-soft)"/>`) },

    // 5. 그날 밤(2) — 빈집이어야 할 집 안
    { cap: '저녁상은 아직 따뜻했다. 의자는 넘어져 있고 수화기가 늘어져 있었다. 누군가 경찰을 불렀다.', svg: () => page(`${DEFS}${villaInside(
        fig({ kind: 'man', x: 410, y: 742, h: 270, acc: 'boy', pose: 'reach', flip: true })
        + lupin({ x: 1150, y: 742, h: 300, pose: 'point', flip: true })
        + fig({ kind: 'man', x: 1300, y: 742, h: 285, acc: 'brim' }, SACK))}
        <g filter="url(#sb-cut)"><path d="M470 560h180a20 20 0 0 1 20 20v30a20 20 0 0 1 -20 20h-6l2 60-36-60h-140a20 20 0 0 1 -20 -20v-30a20 20 0 0 1 20 -20z" fill="${PAPER}"/></g>
        <text x="560" y="606" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${INK}">여보세요?…</text>`) },

    // 6. 이튿날 아침 — 잠긴 방에서 사라진 마개
    { cap: '이튿날 아침, 이번엔 내 침실에서 물건이 사라졌다. 파리의 그 방은 여전히 잠겨 있었다.', svg: () => page(`${DEFS}
        <rect width="1600" height="900" fill="url(#sb-dawn)"/><rect width="1600" height="900" fill="#2a2433" opacity=".55"/>
        <g filter="url(#sb-cut)"><path d="M100 160L800 110L1500 160L1500 790L100 790Z" fill="#2a2433"/></g>
        <rect x="140" y="170" width="1320" height="580" fill="#b8b4a8"/>${Array.from({ length: 33 }, (_, i) => `<rect x="${150 + i * 40}" y="170" width="10" height="580" fill="#a9a598"/>`).join('')}
        <rect x="140" y="742" width="1320" height="30" fill="#7c5a36"/><rect x="140" y="726" width="1320" height="18" fill="#e8e4da"/>
        <!-- 창과 아침 빛 -->
        <rect x="790" y="250" width="170" height="260" fill="url(#sb-t12-morn)"/><path d="M790 380h170M875 250v260" stroke="${INK}" stroke-width="8"/><rect x="790" y="250" width="170" height="260" fill="none" stroke="${INK}" stroke-width="12"/>
        <path d="M790 510L960 510L1250 742L620 742Z" fill="#eef2f6" opacity=".22"/>
        <!-- 연결문(패널 여섯) -->
        <g filter="url(#sb-cut)"><rect x="170" y="400" width="130" height="342" fill="#8a7e6a"/>${[0, 1, 2].map((r) => [0, 1].map((c) => `<rect x="${184 + c * 56}" y="${416 + r * 106}" width="46" height="92" fill="none" stroke="#6a604e" stroke-width="5"/>`).join('')).join('')}<rect x="176" y="452" width="22" height="9" fill="#a8843e"/><rect x="176" y="700" width="22" height="9" fill="#a8843e"/></g>
        <!-- 침대 -->
        <g filter="url(#sb-cut)"><path d="M330 742V610Q330 560 296 548Q350 540 362 610H580Q592 540 646 548Q612 560 612 610V742Z" fill="#4e3524"/><rect x="362" y="600" width="218" height="40" fill="#efe4cc"/><rect x="366" y="584" width="70" height="24" rx="10" fill="#f6efe0"/></g>
        <!-- 층계참 문: 열쇠와 빗장 그대로 -->
        <g filter="url(#sb-cut)"><rect x="650" y="400" width="110" height="342" fill="#8a7e6a"/><rect x="662" y="414" width="86" height="140" fill="none" stroke="#6a604e" stroke-width="5"/><rect x="662" y="570" width="86" height="156" fill="none" stroke="#6a604e" stroke-width="5"/></g>
        <rect x="726" y="560" width="26" height="40" rx="3" fill="#a8843e"/><rect x="734" y="572" width="10" height="24" fill="#2a2a2c"/><circle cx="739" cy="574" r="7" fill="#c9a44a"/><rect x="700" y="500" width="54" height="10" fill="${GOLD}"/><rect x="742" y="494" width="12" height="22" fill="${GOLD}"/>
        <!-- 벽난로 선반: 지갑, 열쇠 꾸러미, 그리고 빈 자리 -->
        <g filter="url(#sb-cut)"><rect x="1100" y="500" width="320" height="242" fill="#8a8680"/><rect x="1084" y="486" width="352" height="22" fill="#9a968e"/><rect x="1160" y="580" width="200" height="162" fill="#2a2426"/></g>
        <g filter="url(#sb-cut)"><rect x="1112" y="452" width="74" height="34" rx="6" fill="#3b2a1c"/><path d="M1112 466h74" stroke="#5a4330" stroke-width="3"/></g>
        <g fill="none" stroke="#c9a44a" stroke-width="5" stroke-linecap="round"><circle cx="1232" cy="466" r="15"/><path d="M1240 478l14 8M1224 480l-6 8M1232 481v8"/></g>
        <circle cx="1350" cy="436" r="96" fill="url(#sb-lamp)" opacity=".75"/>${stopper(1350, 486, 0.95, true)}
        <text x="1350" y="372" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="76" fill="${RED}">?</text>
        ${fig({ kind: 'man', x: 1000, y: 742, h: 300, acc: 'hair', pose: 'point' })}
        <rect x="140" y="170" width="1320" height="580" fill="none" stroke="${INK}" stroke-width="16"/>`) },

    // 7. 남은 것들
    { cap: '창은 닫힌 채였다. 연결문을 사이에 둔 두 방에는 어떤 흔적이 남았을까?', svg: () => page(`
        <rect width="1600" height="900" fill="${SAND}"/>
        ${[[330, 430, 'stopper'], [800, 430, 'phone'], [1270, 430, 'door']].map(([x, y, k], i) => `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="sb-t12-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#sb-t12-lens${i})">${k === 'stopper' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#5a1e24"/><ellipse cx="${x}" cy="${y + 110}" rx="150" ry="40" fill="#43161b"/>${stopper(x, y + 110, 2.3)}`
            : k === 'phone' ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#e6e2d6"/>${[-160, -80, 0, 80, 160].map((d) => `<path d="M${x + d} ${y - 200}V${y + 200}M${x - 200} ${y + d}H${x + 200}" stroke="#cfc9bb" stroke-width="3"/>`).join('')}
              <rect x="${x - 200}" y="${y + 120}" width="400" height="80" fill="#b8a890"/>
              <path d="M${x - 40} ${y - 200}C${x - 90} ${y - 100} ${x + 40} ${y - 60} ${x - 10} ${y + 20}C${x - 40} ${y + 80} ${x + 10} ${y + 120} ${x + 30} ${y + 126}" stroke="#1e1a1a" stroke-width="7" fill="none"/>
              <g transform="translate(${x + 30} ${y + 126}) rotate(-18)" filter="url(#sb-cut)" fill="#2a2a2c"><path d="M0 -12L90 -26L94 14L0 12Z"/><circle cx="94" cy="-6" r="28"/><circle cx="94" cy="-6" r="16" fill="#4a4a4e"/></g>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#8a7e6a"/><rect x="${x - 170}" y="${y - 170}" width="200" height="340" fill="none" stroke="#6a604e" stroke-width="8"/>
              <rect x="${x + 40}" y="${y - 20}" width="80" height="130" rx="6" fill="#a8843e" filter="url(#sb-cut)"/><rect x="${x + 66}" y="${y + 20}" width="28" height="70" fill="#2a2a2c"/>
              <g fill="#c9a44a" filter="url(#sb-cut)"><rect x="${x + 72}" y="${y + 6}" width="16" height="44"/><circle cx="${x + 80}" cy="${y}" r="24"/><circle cx="${x + 80}" cy="${y}" r="10" fill="#8a7e6a"/></g>
              <g filter="url(#sb-cut)"><rect x="${x - 60}" y="${y - 130}" width="230" height="30" fill="${GOLD}"/><rect x="${x + 130}" y="${y - 150}" width="40" height="70" fill="${GOLD}"/><rect x="${x - 10}" y="${y - 150}" width="22" height="70" fill="#a8843e"/></g>`}</g>`).join('')}
        <g font-family="Nanum Pen Script" font-size="40" fill="${INK}" text-anchor="middle"><text x="330" y="720">금박 머리의 작은 수정 마개</text><text x="800" y="720">줄 끝에 늘어진 수화기</text><text x="1270" y="720">안에서 잠긴 그대로의 문</text></g>`, SAND) },

    // 8. 수상한 움직임 — 파리 라마르틴 광장
    { cap: '의원의 파리 저택을 엿보는 건 나만이 아니었다. 경찰도, 낯선 여인도 있었다.', svg: () => page(`${DEFS}
        <rect width="1600" height="900" fill="url(#sb-night)"/>
        <g fill="#141b2e" filter="url(#sb-cut)"><path d="M0 520V400h120l20-40h120l20 40h100v-60h40v60h120l24-50h160l24 50h80V300h30v100h120l30-60h200l30 60h100v-40h40v40h200V520Z"/></g>
        <circle cx="560" cy="470" r="260" fill="url(#sb-lamp)" opacity=".75"/>
        ${trees([[1300, 620, 1.2], [1470, 600, 1.4], [1580, 630, 1.1]], '#18231a')}
        ${villa(760, 760, 1.08, { floors: 3, wall: '#bdb299', roof: '#2a2f3e', lit: 2, balcony: true })}
        <g filter="url(#sb-cut)" fill="${INK}"><circle cx="1052" cy="688" r="13"/><path d="M1028 722Q1032 700 1052 700Q1072 700 1078 722Z"/></g>
        <g filter="url(#sb-cut)" fill="#0d1018">${Array.from({ length: 13 }, (_, i) => `<rect x="${1220 + i * 28}" y="580" width="9" height="180"/><path d="M${1216 + i * 28} 580l8.5-22 8.5 22z"/>`).join('')}<rect x="1210" y="616" width="390" height="9"/><rect x="1210" y="736" width="390" height="9"/></g>
        <rect y="760" width="1600" height="140" fill="#20242e"/><rect y="760" width="1600" height="10" fill="#3a3f4c"/>
        <g filter="url(#sb-cut)" fill="${INK}"><rect x="552" y="470" width="16" height="292"/><rect x="530" y="438" width="60" height="44" fill="${WARM}"/><path d="M526 440l34-28 34 28z"/></g>
        ${fig({ kind: 'man', x: 450, y: 830, h: 300, acc: 'tophat', pose: 'cane', cane: true })}
        ${fig({ kind: 'man', x: 360, y: 836, h: 280, acc: 'brim' })}${fig({ kind: 'man', x: 640, y: 836, h: 280, acc: 'brim', pose: 'point' })}
        <rect x="378" y="456" width="150" height="46" rx="23" fill="${INK}"/><text x="453" y="488" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="25" fill="${PAPER}">경찰청</text>
        <g filter="url(#sb-cut)" fill="#0b0e14"><rect x="60" y="300" width="40" height="560"/><circle cx="90" cy="300" r="150"/><circle cx="20" cy="380" r="110"/><circle cx="190" cy="360" r="100"/></g>
        ${fig({ kind: 'woman', x: 200, y: 850, h: 320, color: '#07090e' }, VEIL)}
        ${qmark(250, 470, 30)}${pen(250, 540, '누구?', 40, '#e8b0a0')}`) },

    // 9. 물음표
    { cap: '', svg: () => page(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="690" y="330" width="220" height="210" fill="#5a1e24"/></g>${stopper(800, 500, 1.4)}<circle cx="800" cy="342" r="12" fill="${RED}"/>
        <text x="800" y="584" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">수정 마개</text>
        ${[[300, 230, '질베르는 왜|이 마개를 노렸을까?', -4], [1300, 230, '잠긴 방에서|마개를 가져간 손은?', 3], [300, 650, '도브레크 의원은|무엇을 숨기고 있을까?', 2], [1300, 650, '작은 마개 하나에|무엇이 걸려 있을까?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 200}" y="${y - 100}" width="400" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 10. 탐정(플레이어) — 첫 공간에서 할 일
    { cap: '오늘 밤 나는 아르센 뤼팽이다. 별장 안, 그릇을 두는 방에 커다란 자물쇠가 보인다.', svg: () => page(`${DEFS}
        <rect width="1600" height="900" fill="#1c1820"/>
        <rect x="0" y="0" width="1600" height="900" fill="#b89a6a" opacity=".32"/>${Array.from({ length: 34 }, (_, i) => `<rect x="${i * 48}" y="0" width="14" height="760" fill="#6a5434" opacity=".25"/>`).join('')}
        <rect x="0" y="760" width="1600" height="140" fill="#14110f"/>
        <circle cx="200" cy="330" r="300" fill="url(#sb-t12-gas)" opacity=".8"/><g filter="url(#sb-cut)"><path d="M150 340h40v-10" stroke="#a8843e" stroke-width="8" fill="none"/><path d="M174 326Q190 290 206 326Z" fill="${GAS}"/></g>
        <!-- 배선실 문 너머 -->
        <rect x="820" y="210" width="460" height="550" fill="#d9d3c4"/><rect x="820" y="520" width="460" height="240" fill="#e6e2d6"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<path d="M${830 + i * 40} 520V760" stroke="#cfc9bb" stroke-width="2"/>`).join('')}${[560, 600, 640, 680, 720].map((yy) => `<path d="M820 ${yy}H1280" stroke="#cfc9bb" stroke-width="2"/>`).join('')}
        <path d="M690 520L930 300L1180 300L1180 760L860 760Z" fill="#ffe3a0" opacity=".16"/>
        <g filter="url(#sb-cut)"><rect x="930" y="300" width="240" height="460" fill="#5e4126"/><rect x="926" y="290" width="248" height="16" fill="#4a321c"/>
          <rect x="946" y="320" width="96" height="420" fill="none" stroke="#7c5a36" stroke-width="5"/><rect x="1058" y="320" width="96" height="420" fill="none" stroke="#7c5a36" stroke-width="5"/>
          <rect x="1076" y="500" width="56" height="70" rx="4" fill="#2a2a2c"/><circle cx="1104" cy="526" r="7" fill="${GOLD}"/><rect x="1100" y="528" width="8" height="20" fill="${GOLD}"/></g>
        <circle cx="1104" cy="535" r="62" fill="none" stroke="${GOLD}" stroke-width="5" stroke-dasharray="12 10"/>
        <rect x="800" y="190" width="500" height="20" fill="#3b2a1c"/><rect x="800" y="190" width="20" height="570" fill="#3b2a1c"/><rect x="1280" y="190" width="20" height="570" fill="#3b2a1c"/>
        <circle cx="700" cy="530" r="200" fill="url(#sb-lamp)"/>
        ${lupin({ x: 450, y: 890, h: 560, pose: 'reach', lantern: true })}`) },

    // 11. 빈 진상 페이지 — 장 다섯
    { cap: '별장에서 사라진 것과 내 방에서 사라진 것. 그 사이에 무슨 일이 있었을까?', last: true, svg: () => page(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['호숫가의 밤', '라마르틴 광장의 집', '밤의 침실', '두 연인의 탑', '마지막 싸움'].map((t, i) => { const x = 190 + i * 305; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="572" text-anchor="middle" font-family="Gowun Batang" font-size="26" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
