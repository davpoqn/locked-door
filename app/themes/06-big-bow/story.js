// 〈글로버 가 11번지〉 시작 그림책 — 1888년 12월, 런던 보우의 안개 낀 하숙집. 사람들·관계, 그날 아침의 잠긴 방, 남은 흔적, 질문, 그리고 빈 진상 페이지.
// 그림 도구는 js/storybook.js 의 G.StoryKit. 범인·트릭·동기는 그리지 않는다(design/13-intro-cutscenes.md).
G.registerStory('06-big-bow', (K) => {
  const { INK, PAPER, GOLD, RED, WARM, page, person, tie, PROFILE, HEAD } = K;
  const LITE = '#e9dfc8';

  // ───────── 이 책만의 정의(안개, 벽지, 자갈) ─────────
  const DEF = `<defs>
    <linearGradient id="sb-bb-fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3ad9c" stop-opacity="0"/><stop offset=".5" stop-color="#b3ad9c" stop-opacity=".62"/><stop offset="1" stop-color="#b3ad9c" stop-opacity="0"/></linearGradient>
    <linearGradient id="sb-bb-sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10162a"/><stop offset=".55" stop-color="#2b2f43"/><stop offset="1" stop-color="#6b6559"/></linearGradient>
    <linearGradient id="sb-bb-sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d5266"/><stop offset=".6" stop-color="#8e897c"/><stop offset="1" stop-color="#b8ae97"/></linearGradient>
    <linearGradient id="sb-bb-pane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f8790"/><stop offset="1" stop-color="#b9bcb6"/></linearGradient>
    <pattern id="sb-bb-granite" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#6e5a40"/><circle cx="6" cy="8" r="2" fill="#5a4833"/><circle cx="22" cy="18" r="1.6" fill="#86704f"/><circle cx="14" cy="30" r="2.2" fill="#5a4833"/><circle cx="30" cy="4" r="1.4" fill="#86704f"/></pattern>
    <pattern id="sb-bb-sprig" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#c8b68c"/>${[[14, 16], [42, 44]].map(([x, y]) => `<path d="M${x - 4} ${y + 8}C${x - 2} ${y + 2} ${x + 2} ${y} ${x + 5} ${y - 2}M${x - 2} ${y + 4}l-6 -2" stroke="#5f6a44" stroke-width="2" fill="none"/><circle cx="${x + 5}" cy="${y - 3}" r="3.4" fill="#8a4e3a"/>`).join('')}</pattern>
    <pattern id="sb-bb-cobble" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" fill="#29292e"/><rect x="2" y="2" width="20" height="9" rx="3" fill="#36363c"/><rect x="26" y="2" width="20" height="9" rx="3" fill="#323238"/><rect x="-10" y="13" width="20" height="9" rx="3" fill="#323238"/><rect x="14" y="13" width="20" height="9" rx="3" fill="#36363c"/><rect x="38" y="13" width="20" height="9" rx="3" fill="#36363c"/></pattern>
  </defs>`;
  const pg = (inner, bg) => page(DEF + inner, bg);
  const fog = (y, h, o = 1) => `<rect x="-20" y="${y}" width="1640" height="${h}" fill="url(#sb-bb-fog)" opacity="${o}"/>`;
  const smoke = (x, y, s = 1) => `<g fill="#9d978a" opacity=".28" filter="url(#sb-soft)"><ellipse cx="${x}" cy="${y}" rx="${50 * s}" ry="${34 * s}"/><ellipse cx="${x + 40 * s}" cy="${y - 60 * s}" rx="${70 * s}" ry="${40 * s}"/></g>`;

  // ───────── 런던 셋집 정면(x 왼쪽, y 보도, 폭 w, 높이 h) ─────────
  function terrace(x, y, w, h, num, o = {}) {
    const top = y - h, dk = o.dk || '#11151f', bar = o.bar || '#25222b', sill = o.sill || '#5c5862', arch = o.arch || '#3f3136';
    const win = (wx, wy, ww, wh, st) => {
      const fill = st === 'lit' ? WARM : st === 'blind' ? '#9c8560' : st === 'shut' ? '#3b2c22' : st === 'open' ? '#c79f5e' : dk;
      let s = `<rect x="${wx - 6}" y="${wy - 14}" width="${ww + 12}" height="14" fill="${arch}"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="${fill}"/>`;
      if (st === 'lit') s += `<circle cx="${wx + ww / 2}" cy="${wy + wh / 2}" r="${ww * 1.1}" fill="url(#sb-lamp)" opacity=".75"/>`;
      if (st === 'shut') s += [1, 2, 3].map((k) => `<rect x="${wx + ww * k / 4 - 2}" y="${wy}" width="4" height="${wh}" fill="${bar}"/>`).join('');
      else if (st === 'open') s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh * 0.5}" fill="${dk}"/><path d="M${wx + ww / 2} ${wy}v${wh * 0.5}M${wx} ${wy + wh * 0.5}h${ww}" stroke="${bar}" stroke-width="${Math.max(3, ww / 30)}"/>`;
      else if (st !== 'blind') s += `<path d="M${wx + ww / 2} ${wy}v${wh}M${wx} ${wy + wh / 2}h${ww}" stroke="${bar}" stroke-width="${Math.max(3, ww / 30)}"/>`;
      return s + `<rect x="${wx - 8}" y="${wy + wh}" width="${ww + 16}" height="10" fill="${sill}"/>`;
    };
    const dx = x + w * 0.07, dw = w * 0.22, dh = h * 0.42, dTop = y - 26 - dh, fh = h * 0.08;
    return `<g filter="url(#sb-cut)"><path d="M${x - 4} ${top + 2}L${x + 26} ${top - h * 0.12}L${x + w - 26} ${top - h * 0.12}L${x + w + 4} ${top + 2}Z" fill="${o.roof || '#22232d'}"/><rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${o.c || '#33303a'}"/><rect x="${x}" y="${top}" width="${w}" height="${h * 0.035}" fill="${sill}"/></g>
      ${win(x + w * 0.1, top + h * 0.15, w * 0.3, h * 0.27, o.u1)}${win(x + w * 0.6, top + h * 0.15, w * 0.3, h * 0.27, o.u2)}${win(x + w * 0.45, top + h * 0.56, w * 0.45, h * 0.26, o.d1)}
      <rect x="${dx - 6}" y="${dTop - fh - 8}" width="${dw + 12}" height="${dh + fh + 8}" fill="${arch}"/>
      <rect x="${dx}" y="${dTop - fh - 2}" width="${dw}" height="${fh}" fill="${o.fan ? WARM : dk}"/>
      <rect x="${dx}" y="${dTop}" width="${dw}" height="${dh}" fill="${o.door || '#24180f'}"/><circle cx="${dx + dw * 0.8}" cy="${dTop + dh * 0.55}" r="${Math.max(3, w * 0.012)}" fill="${GOLD}"/>
      ${num ? `<text x="${dx + dw / 2}" y="${dTop - fh * 0.24}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${Math.max(22, fh * 0.82).toFixed(0)}" fill="${o.fan ? INK : '#d8c9a4'}">${num}</text>` : ''}
      <rect x="${dx - 14}" y="${y - 26}" width="${dw + 28}" height="13" fill="#6d6a68"/><rect x="${dx - 24}" y="${y - 13}" width="${dw + 48}" height="13" fill="#7c7976"/>`;
  }
  const stack = (cx, top, c = '#22232d') => `<g fill="${c}" filter="url(#sb-cut)"><rect x="${cx - 30}" y="${top - 70}" width="60" height="80"/><rect x="${cx - 36}" y="${top - 78}" width="72" height="12"/><rect x="${cx - 24}" y="${top - 100}" width="13" height="24"/><rect x="${cx - 4}" y="${top - 96}" width="13" height="20"/><rect x="${cx + 14}" y="${top - 102}" width="13" height="26"/></g>`;
  const lamp = (x, y, h, glow = 1) => `<circle cx="${x}" cy="${y - h + 20}" r="${210 * glow}" fill="url(#sb-lamp)" opacity=".85"/>
    <g filter="url(#sb-cut)" fill="${INK}"><rect x="${x - 7}" y="${y - h + 40}" width="14" height="${h - 40}"/><rect x="${x - 16}" y="${y - 16}" width="32" height="16"/><rect x="${x - 30}" y="${y - h + 52}" width="60" height="7"/>
      <path d="M${x - 24} ${y - h + 44}L${x - 30} ${y - h}L${x + 30} ${y - h}L${x + 24} ${y - h + 44}Z" fill="${WARM}"/><path d="M${x - 34} ${y - h}L${x} ${y - h - 24}L${x + 34} ${y - h}Z"/></g>`;

  // ───────── 사람(키트의 person에 덧붙임) ─────────
  const fig = (o, extra) => person(o) + (extra ? `<g transform="translate(${o.x} ${o.y}) rotate(${o.rot || 0}) scale(${o.flip ? -o.h : o.h} ${o.h})" fill="${o.color || INK}" filter="url(#sb-cut)">${extra}</g>` : '');
  const BELLY = '<path d="M-.13 -.74C-.2 -.62-.19 -.42-.13 -.32L.14 -.32C.2 -.44.2 -.62.13 -.74Z"/>';
  const BOWLER = '<ellipse cy="-.965" rx=".1" ry=".018"/><path d="M-.066 -.965C-.066 -1.07.066 -1.07.066 -.965Z"/>';
  const HELMET = '<path d="M-.068 -.94C-.075 -1.04-.04 -1.1 0 -1.11C.04 -1.1.075 -1.04.068 -.94Z"/><ellipse cy="-.94" rx=".085" ry=".016"/><circle cy="-1.115" r=".013"/>';
  const BUN = '<circle cx="-.06" cy="-.94" r=".035"/>';
  const aunt = (x, y, h, pose = 'stand', flip = false) => fig({ kind: 'woman', x, y, h, pose, flip, acc: 'shawl' }, BUN);
  const nephew = (x, y, h, pose = 'stand', flip = false) => person({ kind: 'man', x, y, h, pose, flip, acc: 'boy' });
  const grodman = (x, y, h, pose = 'stand', flip = false, hat = true) => fig({ kind: 'man', x, y, h, pose, flip, cane: pose === 'cane' }, BELLY + (hat ? BOWLER : '<path d="M-.07 -.93Q-.02 -1.0.05 -.97L.02 -.94Z" opacity=".9"/>'));
  const candle = (x, y, lit = true) => `${lit ? `<circle cx="${x}" cy="${y - 46}" r="150" fill="url(#sb-lamp)"/>` : ''}<g filter="url(#sb-cut)"><ellipse cx="${x}" cy="${y}" rx="28" ry="7" fill="#e8e2d2"/><rect x="${x - 6}" y="${y - 40}" width="12" height="40" fill="#f3ead3"/>${lit ? `<path d="M${x} ${y - 66}C${x + 9} ${y - 52} ${x + 6} ${y - 42} ${x} ${y - 42}C${x - 6} ${y - 42} ${x - 9} ${y - 52} ${x} ${y - 66}Z" fill="#ffd68a"/>` : ''}</g>`;
  const bubble = (x, y, w, text, tx, ty, fs = 32) => `<g filter="url(#sb-cut)"><path d="M${x - w / 2 + 26} ${y - 34}h${w - 52}a26 26 0 0 1 26 26v16a26 26 0 0 1 -26 26h${-(w / 2 - 60)}L${tx} ${ty}L${x - 10} ${y + 34}h${-(w / 2 - 36)}a26 26 0 0 1 -26 -26v-16a26 26 0 0 1 26 -26z" fill="${PAPER}"/></g>
    <text x="${x}" y="${y + fs * 0.36}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="${fs}" fill="${INK}">${text}</text>`;

  // ───────── 옆얼굴(200×240 상자, 오른쪽을 본다). 키는 t06_ 로 ─────────
  const P = Object.assign({}, PROFILE, {
    t06_aunt: `<path d="${HEAD}"/><path d="M66 120C58 74 84 36 122 34C148 33 164 50 166 72C148 62 120 58 100 66C86 74 78 92 78 120Z"/><circle cx="62" cy="84" r="20"/>
      <path d="M88 54C106 45 130 43 152 50" stroke="${LITE}" stroke-width="2.5" fill="none"/><path d="M84 64C100 56 120 54 140 58" stroke="${LITE}" stroke-width="2" fill="none"/>
      <path d="M40 240C44 200 62 178 88 172C104 190 130 200 160 202C182 210 196 226 200 240Z"/><path d="M90 180C108 198 136 206 168 206" stroke="${LITE}" stroke-width="3" fill="none"/>`,
    t06_constant: `<path d="${HEAD}"/><path d="M66 118C60 70 86 38 122 36C146 36 162 50 165 68C140 60 110 62 92 74C80 84 74 100 76 120Z"/>
      <path d="M98 124C108 158 138 168 168 150C180 166 180 190 164 206C142 216 112 200 98 172Z"/><path d="M158 128C166 132 178 134 184 130C180 139 168 140 158 135Z"/>
      <path d="M112 206C130 214 150 216 170 212L162 240M150 214L140 240" stroke="${LITE}" stroke-width="4" fill="none"/>`,
    t06_mortlake: `<path d="${HEAD}"/><path d="M54 140C34 96 52 28 118 24C150 22 172 38 172 60C152 52 130 50 112 56C94 64 84 86 82 118Z"/>
      <path d="M58 116C38 128 32 160 44 188C56 178 68 172 82 170Z"/><path d="M124 180C138 188 152 192 162 198L146 212Z" fill="${LITE}"/>`,
    t06_jessie: `<path d="${HEAD}"/><path d="M64 128C50 72 84 32 124 32C150 33 166 50 167 72C150 66 132 64 118 70C100 78 86 98 82 128Z"/>
      <ellipse cx="96" cy="30" rx="34" ry="20"/><circle cx="152" cy="58" r="9"/><circle cx="162" cy="67" r="7"/>
      <path d="M118 174C126 166 142 166 150 172L156 204L114 204Z"/><circle cx="134" cy="210" r="7" fill="${LITE}"/><circle cx="110" cy="132" r="4" fill="${LITE}"/>`,
    t06_grodman: `<path d="${HEAD}"/><path d="M66 122C60 96 66 76 82 66C90 70 96 80 98 92C92 100 90 112 92 126Z"/>
      <path d="M96 104C112 108 126 122 132 142C136 156 134 168 126 174C112 166 98 146 94 124Z"/><path d="M128 166C142 172 160 174 168 168C170 182 158 190 140 190L128 184Z"/>
      <rect x="166" y="136" width="42" height="10" rx="4" transform="rotate(10 166 136)"/><circle cx="205" cy="151" r="4.5" fill="#d9783a"/>`,
    t06_wimp: `<path d="${HEAD}"/><path d="M163 80C172 88 180 104 183 120L170 122Z"/><path d="M66 70C62 90 66 108 72 122L84 118C80 100 80 84 86 70Z"/>
      <rect x="78" y="-6" width="84" height="56"/><ellipse cx="120" cy="50" rx="68" ry="9"/><rect x="78" y="36" width="84" height="7" fill="#6a5640"/>
      <path d="M158 128C166 131 178 132 184 128C181 137 168 139 158 135Z"/><path d="M128 184L148 196L136 220M148 196L168 206" stroke="${LITE}" stroke-width="4" fill="none"/>`,
    t06_denzil: `<path d="${HEAD}"/><path d="M70 80C54 104 52 150 62 190L84 184C76 150 76 116 86 92Z"/>
      <ellipse cx="114" cy="62" rx="86" ry="11" transform="rotate(-8 114 62)"/><path d="M76 64C72 30 98 16 124 18C148 20 158 38 156 58Z"/><path d="M80 58C100 50 130 46 154 46" stroke="${LITE}" stroke-width="3" fill="none"/>
      <path d="M138 158C152 166 162 166 168 156C176 170 184 188 190 204C172 200 152 188 136 172Z"/><path d="M158 128C166 131 178 132 184 128C181 137 168 139 158 135Z"/>
      <path d="M120 214l24 8-6 18zM144 222l22-10-2 22z" fill="${LITE}"/>`,
  });
  // 카메오(키트의 cameo와 같은 꼴, 글자만 크게). line 은 '|' 로 두 줄.
  function bust(cx, cy, key, name, line, s = 1) {
    const rx = 92 * s, ry = 112 * s;
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${LITE}"/>
      <clipPath id="sb-bb-c${key}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#sb-bb-c${key})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${P[key]}</g></g>
      <rect x="${cx - 124}" y="${cy + ry + 22}" width="248" height="46" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 54}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="27" fill="${PAPER}">${name}</text>
      <text x="${cx}" y="${cy + ry + 100}" text-anchor="middle" font-family="Gowun Batang" font-size="24" fill="${INK}">${line.split('|').map((l, i) => `<tspan x="${cx}" dy="${i ? 32 : 0}">${l}</tspan>`).join('')}</text></g>`;
  }
  const ask = (x, y, text, d) => `<path d="${d}" stroke="${RED}" stroke-width="4" stroke-dasharray="14 12" fill="none"/><circle cx="${x}" cy="${y}" r="34" fill="${RED}"/>
    <text x="${x}" y="${y + 14}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="40" fill="${PAPER}">?</text>
    <text x="${x}" y="${y + 80}" text-anchor="middle" font-family="Nanum Pen Script" font-size="40" fill="${RED}">${text}</text>`;
  const sheet = (inner) => pg(`<rect width="1600" height="900" fill="#e6d9bd"/><path d="M0 0h1600v40H0zM0 860h1600v40H0z" fill="#c9b892"/>${inner}`, '#e6d9bd');

  // ───────── 2층 단면(왼쪽 층계참 복도, 가운데 침실 문, 오른쪽 침실) ─────────
  function upstairs(st) {
    const bedroom = `<rect x="860" y="200" width="590" height="550" fill="url(#sb-bb-sprig)"/>
      ${[[990, 280], [1290, 280]].map(([x, y]) => `<rect x="${x - 8}" y="${y - 8}" width="136" height="196" fill="#b5a88a"/><rect x="${x}" y="${y}" width="120" height="180" fill="url(#sb-bb-pane)"/><path d="M${x + 60} ${y}v180M${x} ${y + 90}h120" stroke="#8d8270" stroke-width="7"/><rect x="${x + 46}" y="${y + 84}" width="28" height="12" fill="#b08b3e"/><rect x="${x - 14}" y="${y + 180}" width="148" height="12" fill="#8d8270"/>`).join('')}
      <path d="M990 470L1110 470L1060 742L900 742Z" fill="#f3f0e6" opacity=".16"/><path d="M1290 470L1410 470L1440 742L1220 742Z" fill="#f3f0e6" opacity=".16"/>
      <g filter="url(#sb-cut)"><rect x="872" y="420" width="96" height="322" fill="#4e3420"/><rect x="882" y="436" width="76" height="140" fill="#5f4128"/><rect x="882" y="590" width="76" height="140" fill="#5f4128"/></g>
      <g filter="url(#sb-cut)"><rect x="986" y="636" width="128" height="16" fill="#5a2e1e"/><rect x="994" y="652" width="12" height="90" fill="#5a2e1e"/><rect x="1094" y="652" width="12" height="90" fill="#5a2e1e"/>
        <rect x="1004" y="608" width="58" height="28" fill="#3a2418" transform="rotate(-4 1033 622)"/><ellipse cx="1088" cy="630" rx="18" ry="8" fill="#6b4a2e"/><circle cx="1086" cy="626" r="5" fill="${GOLD}"/><circle cx="1096" cy="628" r="5" fill="${GOLD}"/></g>
      <g filter="url(#sb-cut)"><g stroke="#2a2730" stroke-width="6" fill="none"><path d="M1150 742V560M1150 566H1200M1434 742V620M1434 626H1400"/>${[1162, 1174, 1186].map((x) => `<path d="M${x} 566V650"/>`).join('')}</g>
        <rect x="1150" y="650" width="290" height="40" fill="#e8e2d2"/><rect x="1150" y="690" width="290" height="12" fill="#2a2730"/></g>`;
    const door = st.broken
      ? `<path d="M808 742L812 430L862 420L860 742Z" fill="#0b0d16" opacity=".6"/><g filter="url(#sb-cut)"><path d="M862 742L990 690L1004 742Z" fill="#6b4a2e"/><path d="M846 470l22 14-16 10 20 12" stroke="#c9b892" stroke-width="5" fill="none"/></g><path d="M860 440L860 742L470 742Z" fill="#e6e8e4" opacity=".1"/>`
      : `<rect x="802" y="420" width="56" height="322" fill="#6b4a2e" filter="url(#sb-cut)"/><rect x="848" y="430" width="22" height="10" fill="${GOLD}"/><rect x="850" y="580" width="14" height="18" fill="${GOLD}"/>`;
    return `<rect width="1600" height="900" fill="#0d1120"/>
      <g filter="url(#sb-cut)"><path d="M120 190L800 150L1480 190L1480 760L120 760Z" fill="#2a2433"/></g>
      <rect x="150" y="200" width="650" height="550" fill="url(#sb-bb-granite)"/><rect x="150" y="600" width="650" height="142" fill="#4a3426"/><rect x="150" y="594" width="650" height="10" fill="#3a281c"/>
      ${bedroom}${st.dark ? '<rect x="860" y="200" width="590" height="550" fill="#05060c" opacity=".86"/>' : ''}
      <rect x="150" y="742" width="1300" height="30" fill="#6b4a2e"/>
      <g filter="url(#sb-cut)" fill="#3a281c"><rect x="170" y="560" width="300" height="14"/>${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${186 + k * 46}" y="574" width="10" height="168"/>`).join('')}<rect x="456" y="540" width="28" height="202"/><circle cx="470" cy="534" r="16"/></g>
      ${st.people || ''}${door}
      <rect x="150" y="200" width="1300" height="550" fill="none" stroke="${INK}" stroke-width="16"/><rect x="792" y="200" width="16" height="220" fill="${INK}"/><rect x="852" y="200" width="16" height="220" fill="${INK}"/>
      ${st.fx || ''}`;
  }

  // ───────── 장면들 ─────────
  const SCENES = [
    // 1. 때와 곳
    { cap: '깨워 달라던 하숙인이 대답하지 않았다. 방문은 안에서 잠겨 있었다.', svg: () => pg(`
        <rect width="1600" height="900" fill="url(#sb-bb-sky1)"/>
        <g fill="#232638" filter="url(#sb-cut)"><path d="M0 420V330h80v-40h30v40h120v-24h160v24h90v-50h30v50h140v-30h170v30h110v-46h30v46h150V420Z"/><rect x="1082" y="196" width="66" height="224"/><path d="M1072 200L1115 60L1158 200Z"/><rect x="1068" y="190" width="94" height="12"/><rect x="1104" y="216" width="22" height="34" fill="#3a3a4a"/></g>
        ${smoke(240, 270, 1.1)}${smoke(820, 250)}${smoke(1460, 260, 1.2)}
        ${fog(300, 220, 0.9)}
        ${[20, 332, 644, 956, 1268, 1580].map((x) => stack(x, 320 - 380 * 0.12 + 6)).join('')}
        ${terrace(20, 700, 312, 380, '7', {})}${terrace(332, 700, 312, 380, '9', {})}${terrace(644, 700, 312, 380, '11', { fan: true, c: '#3a3640' })}${terrace(956, 700, 312, 380, '13', {})}${terrace(1268, 700, 312, 380, '15', { u2: 'lit' })}
        <circle cx="725" cy="490" r="120" fill="url(#sb-lamp)" opacity=".55"/>
        <rect x="0" y="700" width="1600" height="30" fill="#4b4a4e"/><rect x="0" y="728" width="1600" height="8" fill="#77767a"/><rect x="0" y="736" width="1600" height="164" fill="url(#sb-bb-cobble)"/>
        ${fog(560, 260, 0.75)}
        ${fig({ kind: 'man', x: 1130, y: 790, h: 230, flip: true }, HELMET)}<circle cx="1102" cy="640" r="60" fill="url(#sb-lamp)" opacity=".6"/><rect x="1092" y="632" width="18" height="18" fill="${WARM}" filter="url(#sb-cut)"/>
        ${lamp(300, 880, 430)}
        <g filter="url(#sb-cut)"><rect x="312" y="590" width="176" height="52" rx="4" fill="#e3d9c2"/><rect x="306" y="606" width="12" height="20" fill="${INK}"/></g>
        <text x="400" y="626" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="28" fill="${INK}">글로버 가</text>
        ${fog(800, 140, 0.6)}`) },

    // 2. 사람들 — 11번지
    { cap: '이모네 위층에 세 든 콘스턴트 씨였다.', people: [['드랩덤프 부인', '하숙집 주인인 이모'], ['콘스턴트', '위층에 사는 하숙인'], ['모틀레이크', '아래층에 사는 노동 지도자'], ['제시', '모틀레이크의 약혼녀']], svg: () => sheet(`
        ${tie(220, 330, 610, 330, '하숙인')}${tie(610, 330, 1000, 330, '동지')}${tie(1000, 330, 1390, 330, '약혼')}
        ${bust(220, 330, 't06_aunt', '드랩덤프 부인', '하숙집 주인|나의 이모')}
        ${bust(610, 330, 't06_constant', '아서 콘스턴트', '2층 하숙인|노동자 편에 선 젊은 신사')}
        ${bust(1000, 330, 't06_mortlake', '톰 모틀레이크', '1층 하숙인|이름난 노동 지도자')}
        ${bust(1390, 330, 't06_jessie', '제시 다이먼드', '모틀레이크의 약혼녀|솜씨 좋은 재봉사')}
        ${ask(1000, 712, '콘스턴트 씨와 제시는 어떤 사이?', 'M610 612C630 712 880 712 966 712M1034 712C1120 712 1370 712 1390 612')}`) },

    // 3. 사람들 — 길 건너와 그 둘레
    { cap: '길 건너에는 은퇴한 형사 그로드먼 씨가 살았다.', people: [['그로드먼', '길 건너 사는 전직 형사'], ['윔프', '그로드먼의 맞수인 현직 형사'], ['덴질', '그날 아침 거리에 있던 시인']], svg: () => sheet(`
        ${tie(330, 330, 800, 330, '맞수')}${tie(800, 330, 1270, 330, '?', true, RED)}
        ${bust(330, 330, 't06_wimp', '에드워드 윔프', '스코틀랜드 야드의|젊은 형사')}
        ${bust(800, 330, 't06_grodman', '조지 그로드먼', '은퇴한 명형사|길 건너 46번지에 산다')}
        ${bust(1270, 330, 't06_denzil', '덴질 캔터콧', '가난한 시인|그날 아침 이 거리에 있었다')}
        ${ask(1035, 700, '덴질은 무엇을 숨길까?', 'M1035 356L1035 666')}`) },

    // 4. 그날 아침(1) — 대답 없는 문
    { cap: '1888년 12월 4일 아침, 런던 글로버 가 11번지. 평소엔 한 번만 두드려도 대답하던 사람이었다.', dark: true, svg: () => pg(`
        <rect width="1600" height="900" fill="url(#sb-bb-granite)"/><rect width="1600" height="900" fill="#0a0806" opacity=".55"/>
        <rect x="0" y="600" width="1600" height="180" fill="#2c1f15"/><rect x="0" y="780" width="1600" height="120" fill="#3a2818"/><path d="M0 812h1600M0 850h1600" stroke="#2a1d12" stroke-width="3"/>
        <circle cx="560" cy="470" r="380" fill="url(#sb-lamp)" opacity=".55"/>
        <g filter="url(#sb-cut)"><rect x="596" y="176" width="368" height="604" fill="#3a2818"/><rect x="620" y="200" width="320" height="580" fill="#6b4a2e"/></g>
        <g fill="#5a3d25"><rect x="648" y="230" width="116" height="220"/><rect x="796" y="230" width="116" height="220"/><rect x="648" y="500" width="116" height="250"/><rect x="796" y="500" width="116" height="250"/></g>
        <g fill="none" stroke="#7d5a3a" stroke-width="4"><rect x="656" y="238" width="100" height="204"/><rect x="804" y="238" width="100" height="204"/><rect x="656" y="508" width="100" height="234"/><rect x="804" y="508" width="100" height="234"/></g>
        <circle cx="900" cy="470" r="17" fill="${GOLD}" filter="url(#sb-cut)"/><rect x="890" y="496" width="20" height="44" rx="4" fill="#b08b3e"/><circle cx="900" cy="510" r="5" fill="${INK}"/><rect x="897" y="510" width="6" height="18" fill="${INK}"/>
        <rect x="620" y="772" width="320" height="10" fill="#050403"/><rect x="700" y="764" width="78" height="26" fill="#efe4cc" transform="rotate(-6 739 777)" filter="url(#sb-cut)"/>
        <g filter="url(#sb-cut)" fill="#2a1d12"><rect x="0" y="560" width="440" height="16"/>${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${18 + k * 58}" y="576" width="12" height="204"/>`).join('')}<rect x="420" y="530" width="32" height="250"/><circle cx="436" cy="522" r="18"/></g>
        ${nephew(500, 800, 320, 'book')}${candle(500, 624)}
        ${aunt(1110, 800, 380, 'reach', true)}
        <g font-family="Nanum Pen Script" font-size="58" fill="#f3e6c4"><text x="964" y="380" transform="rotate(-10 964 380)">똑!</text><text x="985" y="450" transform="rotate(6 985 450)">똑!</text><text x="960" y="530" transform="rotate(-4 960 530)">똑!</text></g>
        ${bubble(1250, 250, 440, '콘스턴트 씨, 일곱 시예요!', 1150, 360, 32)}`, '#0d0a08') },

    // 5. 그날 아침(2) — 길 건너 46번지
    { cap: '여덟 시 반이 넘도록 기척이 없자 우리는 길 건너 46번지에서 그로드먼 씨를 불러왔다.', svg: () => pg(`
        <rect width="1600" height="900" fill="url(#sb-bb-sky2)"/>
        <g fill="#7c786f" opacity=".7"><path d="M300 520V380h120v-30h40v30h160v-20h120v20h140v140Z"/><path d="M1380 520V360h60v-30h40v30h140v160Z"/></g>
        ${fog(330, 220, 0.9)}
        ${stack(820, 220 - 480 * 0.12 + 6, '#3b3a42')}${stack(1320, 220 - 480 * 0.12 + 6, '#3b3a42')}
        ${terrace(820, 700, 500, 480, '46', { c: '#4a4650', roof: '#3b3a42', u1: 'open', u2: 'blind', d1: 'shut', sill: '#77737c', arch: '#57484a' })}
        <g filter="url(#sb-cut)" fill="${INK}"><path d="M884 422C886 396 912 388 945 388C978 388 1004 396 1006 422Z"/><circle cx="945" cy="368" r="25"/><path d="M922 364l-12 9 11 4Z"/>
          <path d="M920 366C918 338 938 328 956 330C978 332 992 346 998 368L989 370C984 358 976 352 969 354L972 370Z" fill="${PAPER}"/><circle cx="997" cy="373" r="8" fill="${PAPER}"/></g><rect x="862" y="420" width="166" height="11" fill="#77737c"/>
        ${bubble(720, 262, 300, '무슨 일이냐?', 905, 352, 34)}
        <rect x="0" y="700" width="1600" height="24" fill="#6e6a62"/><rect x="0" y="724" width="1600" height="176" fill="url(#sb-bb-cobble)"/>
        ${lamp(1480, 712, 380)}
        ${fog(560, 220, 0.8)}
        <g filter="url(#sb-cut)"><rect x="-10" y="120" width="290" height="720" fill="#3a3640"/><rect x="118" y="430" width="132" height="380" fill="#3f3136"/><rect x="128" y="476" width="112" height="334" fill="${WARM}"/><rect x="128" y="440" width="112" height="30" fill="#11151f"/>
          <rect x="20" y="210" width="80" height="150" fill="#11151f"/><rect x="100" y="800" width="170" height="20" fill="#6d6a68"/><rect x="84" y="820" width="200" height="20" fill="#7c7976"/></g>
        <text x="184" y="464" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="26" fill="#d8c9a4">11</text>
        <circle cx="184" cy="640" r="190" fill="url(#sb-lamp)" opacity=".5"/>
        ${aunt(184, 800, 300, 'shock')}
        ${nephew(640, 850, 250, 'reach')}
        ${fog(780, 120, 0.5)}`) },

    // 6. 그날 아침(3) — 부서진 문
    { cap: '문이 부서졌다. 이모가 비명을 질렀다. 다시 고개를 드니 침대에 누운 콘스턴트 씨가 보였다. 흉기는 눈에 띄지 않았다.', dark: true, svg: () => pg(upstairs({ broken: true,
        people: nephew(380, 742, 250, 'shock') + aunt(560, 742, 300, 'shock') + grodman(730, 742, 320, 'shock', false, false),
        fx: `<g filter="url(#sb-cut)">${person({ kind: 'man', x: 1424, y: 630, h: 250, rot: -90 })}</g><path d="M1250 662C1250 606 1290 592 1340 594C1400 596 1436 604 1442 626L1442 662Z" fill="#e2dccd" filter="url(#sb-cut)"/><path d="M1262 640C1320 630 1390 632 1440 640" stroke="#c9c1ae" stroke-width="3" fill="none"/>
          <text x="1300" y="520" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="170" fill="#fff4d6" opacity=".22">?</text>` })) },

    // 7. 남은 것들
    { cap: '문도 창도 안에서 잠겨 있었고, 지갑의 금화는 그대로였다. 범인은 어디로 갔을까?', svg: () => sheet(`
        ${[[330, 420, 'door'], [800, 420, 'window'], [1270, 420, 'gold']].map(([x, y, k], i) => `
          <g filter="url(#sb-cut)"><path d="M${x + 150} ${y + 150}L${x + 240} ${y + 260}" stroke="#5a3a1c" stroke-width="34" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="215" fill="${GOLD}"/></g>
          <clipPath id="sb-bb-lens${i}"><circle cx="${x}" cy="${y}" r="196"/></clipPath>
          <g clip-path="url(#sb-bb-lens${i})">${k === 'door'
            ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#6b4a2e"/><rect x="${x - 200}" y="${y - 200}" width="400" height="44" fill="#4e3420"/>${[-150, -90, -20, 40, 110].map((d) => `<path d="M${x + d} ${y - 156}C${x + d + 14} ${y - 40} ${x + d - 10} ${y + 80} ${x + d + 6} ${y + 200}" stroke="#5e4128" stroke-width="3" fill="none"/>`).join('')}
              <rect x="${x + 150}" y="${y - 200}" width="50" height="400" fill="#4e3420"/>
              <g filter="url(#sb-cut)"><rect x="${x + 34}" y="${y - 140}" width="46" height="90" rx="4" fill="#b08b3e"/><rect x="${x + 48}" y="${y - 198}" width="18" height="96" fill="#d9b85a"/><rect x="${x + 36}" y="${y - 186}" width="42" height="22" fill="#7a8086"/></g>
              <g filter="url(#sb-cut)"><rect x="${x + 40}" y="${y + 10}" width="60" height="120" rx="6" fill="#b08b3e"/><rect x="${x + 64}" y="${y + 50}" width="12" height="44" fill="#7a8086"/><circle cx="${x + 70}" cy="${y + 120}" r="24" fill="none" stroke="#7a8086" stroke-width="10"/></g>`
            : k === 'window'
            ? `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#b5a88a"/><rect x="${x - 170}" y="${y - 200}" width="340" height="180" fill="url(#sb-bb-pane)"/><rect x="${x - 170}" y="${y + 14}" width="340" height="190" fill="url(#sb-bb-pane)"/>
              <rect x="${x - 200}" y="${y - 24}" width="400" height="40" fill="#8d8270"/><rect x="${x - 8}" y="${y - 200}" width="16" height="180" fill="#8d8270"/><rect x="${x - 8}" y="${y + 14}" width="16" height="190" fill="#8d8270"/>
              <g filter="url(#sb-cut)"><rect x="${x - 70}" y="${y - 10}" width="56" height="20" rx="4" fill="#b08b3e"/><rect x="${x + 20}" y="${y - 6}" width="44" height="18" rx="4" fill="#b08b3e"/><rect x="${x - 50}" y="${y - 16}" width="100" height="14" rx="7" fill="#d9b85a" transform="rotate(4 ${x} ${y})"/><circle cx="${x - 44}" cy="${y}" r="10" fill="#7a6a3a"/></g>
              <g fill="#efece4" opacity=".35" filter="url(#sb-soft)"><ellipse cx="${x - 60}" cy="${y - 120}" rx="120" ry="40"/><ellipse cx="${x + 60}" cy="${y + 110}" rx="120" ry="40"/></g>`
            : `<rect x="${x - 200}" y="${y - 200}" width="400" height="400" fill="#5a2e1e"/><path d="M${x - 200} ${y - 60}h400" stroke="#4a2416" stroke-width="4"/>
              <g filter="url(#sb-cut)" transform="rotate(-10 ${x - 60} ${y - 40})"><rect x="${x - 170}" y="${y - 120}" width="190" height="140" fill="#3b2a1c"/><rect x="${x - 162}" y="${y - 112}" width="174" height="124" fill="none" stroke="${GOLD}" stroke-width="3"/></g>
              <g filter="url(#sb-cut)"><path d="M${x + 10} ${y + 10}C${x + 10} ${y - 40} ${x + 120} ${y - 40} ${x + 120} ${y + 10}L${x + 120} ${y + 70}L${x + 10} ${y + 70}Z" fill="#6b4a2e"/><rect x="${x + 50}" y="${y - 36}" width="30" height="14" rx="4" fill="#b08b3e"/></g>
              ${[[-40, 90], [0, 120], [40, 96], [-80, 130], [80, 140], [130, 110], [-10, 160]].map(([a, b]) => `<g filter="url(#sb-cut)"><circle cx="${x + a}" cy="${y + b}" r="22" fill="#d9b13b"/><circle cx="${x + a}" cy="${y + b}" r="15" fill="none" stroke="#a37f26" stroke-width="3"/></g>`).join('')}`}</g>`).join('')}
        <g font-family="Nanum Pen Script" font-size="42" fill="${INK}" text-anchor="middle"><text x="330" y="720">안쪽에 꽂힌 열쇠, 걸린 빗장</text><text x="800" y="720">꽉 걸린 창 걸쇠</text><text x="1270" y="720">손대지 않은 금화 지갑</text></g>`) },

    // 8. 사건을 맡은 사람들
    { cap: '온 런던이 ‘보우의 수수께끼’로 들끓었다. 두 명형사, 그로드먼과 윔프도 나섰다.', svg: () => pg(`
        <rect width="1600" height="900" fill="url(#sb-dusk)"/>
        <g fill="#2a2b3c" filter="url(#sb-cut)"><path d="M0 560V400h90v-50h28v50h150v-30h180v30h100v-60h28v60h170v-36h160v36h120v-50h28v50h150v-30h190V560Z"/></g>
        ${smoke(150, 330)}${smoke(960, 310, 1.2)}
        ${fog(380, 240, 0.85)}
        <rect x="0" y="800" width="1600" height="100" fill="#1c1a1e"/><rect x="0" y="796" width="1600" height="8" fill="#55525a"/>
        ${lamp(1200, 812, 420, 1.2)}
        ${person({ kind: 'man', x: 170, y: 820, h: 270, acc: 'cap', pose: 'point' })}
        <g filter="url(#sb-cut)"><path d="M250 820L290 520H520L560 820" stroke="${INK}" stroke-width="10" fill="none"/><rect x="262" y="530" width="286" height="230" fill="${PAPER}"/></g>
        <text x="405" y="600" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="42" fill="${INK}">보우의</text>
        <text x="405" y="660" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="50" fill="${INK}">수수께끼</text>
        <text x="405" y="728" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="34" fill="${RED}">잠긴 방의 살인!</text>
        ${person({ kind: 'man', x: 680, y: 816, h: 290, acc: 'brim', pose: 'book' })}<rect x="640" y="588" width="88" height="60" fill="#d9cfb6" transform="rotate(-6 684 618)" filter="url(#sb-cut)"/>
        ${person({ kind: 'woman', x: 790, y: 816, h: 270, acc: 'shawl', flip: true })}
        ${grodman(1040, 830, 390, 'cane', true)}
        ${person({ kind: 'man', x: 1360, y: 830, h: 400, acc: 'tophat', pose: 'cane', cane: true })}
        <g filter="url(#sb-cut)"><rect x="964" y="842" width="152" height="40" rx="4" fill="${INK}"/><rect x="1300" y="842" width="120" height="40" rx="4" fill="${INK}"/></g>
        <g font-family="Gowun Batang" font-weight="700" font-size="25" fill="${PAPER}" text-anchor="middle"><text x="1040" y="870">그로드먼</text><text x="1360" y="870">윔프</text></g>`) },

    // 9. 물음표
    { cap: '', svg: () => pg(`
        <rect width="1600" height="900" fill="url(#sb-cork)"/><rect width="1600" height="900" fill="none" stroke="#5a3a1c" stroke-width="40"/>
        <g stroke="${RED}" stroke-width="5">${[[300, 230], [1300, 230], [300, 650], [1300, 650]].map(([x, y]) => `<path d="M800 440L${x} ${y}"/>`).join('')}</g>
        <g filter="url(#sb-cut)"><rect x="716" y="320" width="168" height="230" fill="#6b4a2e"/><rect x="732" y="336" width="62" height="90" fill="#5a3d25"/><rect x="806" y="336" width="62" height="90" fill="#5a3d25"/><rect x="732" y="440" width="62" height="96" fill="#5a3d25"/><rect x="806" y="440" width="62" height="96" fill="#5a3d25"/>
          <circle cx="862" cy="432" r="9" fill="${GOLD}"/><rect x="842" y="322" width="30" height="10" fill="${GOLD}"/></g>
        <text x="800" y="596" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="30" fill="${PAPER}">11번지 2층</text>
        ${[[300, 230, '잠긴 방에서 범인은|어디로 사라졌을까?', -4], [1300, 230, '흉기는 어디로|갔을까?', 3], [300, 650, '모틀레이크 씨는 왜|새벽에 떠났을까?', 2], [1300, 650, '누가, 왜|콘스턴트 씨를?', -3]].map(([x, y, t, r]) => `
          <g transform="rotate(${r} ${x} ${y})" filter="url(#sb-cut)"><rect x="${x - 200}" y="${y - 100}" width="400" height="200" fill="#f3ead3"/></g>
          <circle cx="${x}" cy="${y - 92}" r="12" fill="${RED}"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-family="Nanum Pen Script" font-size="52" fill="${INK}" transform="rotate(${r} ${x} ${y})">${t.split('|').map((l, i) => `<tspan x="${x}" dy="${i ? 56 : 0}">${l}</tspan>`).join('')}</text>`).join('')}`) },

    // 10. 탐정 — 나, 그리고 첫 공간(부엌)
    { cap: '나는 이모의 열여섯 살 조카. 그 새벽 부엌으로 돌아가, 시계부터 살펴보자.', svg: () => pg(`
        <rect width="1600" height="900" fill="#b9ab8a"/><rect y="560" width="1600" height="160" fill="#4a3426"/><rect y="552" width="1600" height="10" fill="#3a281c"/>
        <rect y="720" width="1600" height="180" fill="#6f6a5e"/><path d="M0 780h1600M0 845h1600M220 720l-30 180M620 720l-10 180M1020 720l10 180M1420 720l30 180" stroke="#5c574c" stroke-width="3"/>
        <rect width="1600" height="900" fill="#140e08" opacity=".42"/>
        <g filter="url(#sb-cut)"><rect x="1220" y="250" width="200" height="280" fill="#b5a88a"/><rect x="1236" y="266" width="168" height="248" fill="#232b40"/><path d="M1320 266v248M1236 390h168" stroke="#8d8270" stroke-width="8"/><rect x="1206" y="530" width="228" height="14" fill="#8d8270"/></g>
        <g fill="#8d8a80" opacity=".3" filter="url(#sb-soft)"><ellipse cx="1300" cy="460" rx="90" ry="40"/></g>
        <g filter="url(#sb-cut)"><rect x="110" y="200" width="440" height="520" fill="#3a3029"/><rect x="92" y="410" width="476" height="22" fill="#4e3420"/></g>
        <circle cx="330" cy="610" r="320" fill="url(#sb-lamp)" opacity=".75"/>
        <g filter="url(#sb-cut)"><rect x="150" y="500" width="360" height="220" fill="#232427"/><rect x="140" y="494" width="380" height="16" fill="#2e2f33"/>
          <rect x="270" y="560" width="120" height="84" fill="#ff7a2a"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${270 + k * 26}" y="560" width="6" height="84" fill="#232427"/>`).join('')}<rect x="270" y="600" width="120" height="6" fill="#232427"/>
          <rect x="168" y="560" width="84" height="120" fill="#2e2f33"/><rect x="408" y="560" width="84" height="120" fill="#2e2f33"/><circle cx="240" cy="620" r="6" fill="#8a8d90"/><circle cx="420" cy="620" r="6" fill="#8a8d90"/>
          <path d="M190 494C188 456 250 450 256 494Z" fill="#1c1d20"/><path d="M254 470l30-14" stroke="#1c1d20" stroke-width="8"/></g>
        <g filter="url(#sb-cut)"><path d="M262 410V300L320 254L378 300V410Z" fill="#5a2e1e"/><circle cx="320" cy="336" r="40" fill="#efe4cc"/></g>
        ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<rect x="318.5" y="${300}" width="3" height="${i % 3 ? 5 : 9}" fill="${INK}" transform="rotate(${i * 30} 320 336)"/>`; }).join('')}
        <path d="M320 336L289 336" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M320 336L311.6 356.3" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="320" cy="336" r="4" fill="${INK}"/>
        <g filter="url(#sb-cut)"><rect x="410" y="372" width="34" height="38" fill="#8e1f1f"/><rect x="452" y="378" width="30" height="32" fill="#8e1f1f"/></g>
        <circle cx="900" cy="560" r="230" fill="url(#sb-lamp)" opacity=".7"/>
        <g filter="url(#sb-cut)"><rect x="700" y="610" width="400" height="20" fill="#c8b48c"/><rect x="716" y="630" width="16" height="90" fill="#a8946c"/><rect x="1068" y="630" width="16" height="90" fill="#a8946c"/>
          <rect x="880" y="590" width="40" height="20" fill="#6d6a68"/><path d="M886 590C880 560 920 560 914 590Z" fill="#f6efd8" opacity=".9"/><rect x="750" y="590" width="34" height="20" rx="4" fill="#e8e2d2"/></g>
        ${aunt(620, 742, 380, 'stand', true)}
        ${bubble(870, 230, 470, '내가 몇 시에 일어난 거니?', 700, 330, 32)}
        ${nephew(1180, 890, 440, 'book', true)}${candle(1180, 650, false)}`, '#b9ab8a') },

    // 11. 빈 진상 페이지
    { cap: '안개가 채 걷히지 않은 골목. 네 장의 이야기는 이모의 부엌에서 시작한다.', last: true, svg: () => pg(`
        <rect width="1600" height="900" fill="#2a2018"/>
        ${['이모의 아침', '안개 낀 거리', '그로드먼의 부탁', '불 꺼진 클럽'].map((t, i) => { const x = 350 + i * 300; return `
          <g filter="url(#sb-cut)"><rect x="${x - 120}" y="200" width="240" height="320" rx="6" fill="#e6d9bd"/></g><rect x="${x - 104}" y="216" width="208" height="288" fill="none" stroke="${GOLD}" stroke-width="3"/>
          <text x="${x}" y="400" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="120" fill="#c9b892">?</text>
          <text x="${x}" y="575" text-anchor="middle" font-family="Gowun Batang" font-size="28" fill="${PAPER}">${t}</text>`; }).join('')}`, '#2a2018') },
  ];

  return SCENES;
});
