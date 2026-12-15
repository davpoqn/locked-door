// 시작 그림책(컷씬): 사건 파일(테마)을 처음 열 때, 책장이 넘어가며 그 책의 인물·관계·그곳에서 벌어진 일을 실루엣 삽화로 보여 준다.
// 왜·어떻게는 보여 주지 않는다. 플레이하며 알아낸다(설계: design/13-intro-cutscenes.md).
//   G.registerStory('<테마>', (K) => [{ cap, svg: () => K.page(...), dark?(글 띠 어둡게), sfx?('shots'|'thud'), last? }, …])   ← themes/<테마>/story.js
//   G.Storybook.open('<테마>', done)   그림책이 없으면 바로 done()
//   G.Storybook.has('<테마>', cb)      cb(true|false)
// 그림 도구(G.StoryKit): 종이 결·오려 붙인 그림자 정의, 떡갈나무·성·별채, 사람 실루엣, 카메오 옆얼굴, 관계선.
window.G = window.G || {};
G.STORIES = G.STORIES || {};
G.registerStory = (id, build) => { G.STORIES[id] = build; };
// 진상 페이지(2026-12-09 시범: 노란 방): 시작 그림책의 빈 페이지를 장이 끝날 때마다 한 장씩 채운다.
//   G.registerTruth('<테마>', (K) => [{ ch: 장 번호(0부터), title, cap, svg: () => K.page(...), dark? }, …])   ← 같은 story.js 안에
//   G.Storybook.truth('<테마>', 장 번호, done)   그 장의 진상 페이지를 펼친다(없으면 바로 done())
G.TRUTHS = G.TRUTHS || {};
G.registerTruth = (id, build) => { G.TRUTHS[id] = build; };

G.StoryKit = (() => {
  const INK = '#1b1512', PAPER = '#efe4cc', CREAM = '#e6dac0', NAVY = '#16203a', GOLD = '#c9a24f', YEL = '#d9b13b', RED = '#8e1f1f', WARM = '#f4c86a';
  // 같은 그림이 늘 같게(씨앗 난수)
  const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ───────── 공통 정의: 종이 결, 오려 붙인 그림자, 하늘 ─────────
  const DEFS = `<defs>
    <filter id="sb-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .07  0 0 0 0 .04  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <filter id="sb-cut" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#000" flood-opacity=".38"/></filter>
    <filter id="sb-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>
    <radialGradient id="sb-lamp"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".5" stop-color="#f4c86a" stop-opacity=".35"/><stop offset="1" stop-color="#f4c86a" stop-opacity="0"/></radialGradient>
    <linearGradient id="sb-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18233f"/><stop offset=".55" stop-color="#4a4561"/><stop offset=".85" stop-color="#c98e5d"/><stop offset="1" stop-color="#e2b07a"/></linearGradient>
    <linearGradient id="sb-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1222"/><stop offset="1" stop-color="#1f2b47"/></linearGradient>
    <linearGradient id="sb-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6f99"/><stop offset=".6" stop-color="#d8a98c"/><stop offset="1" stop-color="#f1d6a8"/></linearGradient>
    <pattern id="sb-wall" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${YEL}"/><path d="M20 6l6 14-6 14-6-14z" fill="#c99d2c" opacity=".55"/></pattern>
    <pattern id="sb-boards" width="160" height="34" patternUnits="userSpaceOnUse"><rect width="160" height="34" fill="#8a6440"/><path d="M0 33h160M70 0v34" stroke="#5e4128" stroke-width="3"/></pattern>
    <pattern id="sb-cork" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#a98256"/><circle cx="12" cy="14" r="2" fill="#8d6a43"/><circle cx="40" cy="30" r="1.6" fill="#c19a6b"/><circle cx="25" cy="48" r="2.2" fill="#8d6a43"/></pattern>
  </defs>`;
  const page = (inner, bg = PAPER) => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${DEFS}<rect width="1600" height="900" fill="${bg}"/>${inner}<rect width="1600" height="900" filter="url(#sb-grain)" opacity=".5"/></svg>`;

  // ───────── 떡갈나무·성·별채 ─────────
  function oaks(y, color, n, size, seed, skip) {
    const r = rnd(seed); let out = '';
    for (let i = 0; i < n; i++) {
      const x = -60 + (1720 / (n - 1)) * i + (r() - 0.5) * 60;
      if (skip && x > skip[0] && x < skip[1]) continue;
      const s = size * (0.8 + r() * 0.45);
      out += `<rect x="${x - s * 0.06}" y="${y - s * 0.4}" width="${s * 0.12}" height="${s * 0.9}" fill="${color}"/>`;
      for (let k = 0; k < 6; k++) out += `<circle cx="${x + (r() - 0.5) * s * 1.1}" cy="${y - s * 0.55 - r() * s * 0.6}" r="${s * (0.32 + r() * 0.22)}" fill="${color}"/>`;
    }
    return `<g filter="url(#sb-cut)">${out}</g>`;
  }
  const chateau = (x, y, c) => `<g fill="${c}" filter="url(#sb-cut)">
    <rect x="${x}" y="${y - 120}" width="260" height="120"/><rect x="${x - 40}" y="${y - 170}" width="60" height="170"/><path d="M${x - 50} ${y - 170}l40-70 40 70z"/>
    <rect x="${x + 230}" y="${y - 190}" width="70" height="190"/><path d="M${x + 220} ${y - 190}l45-80 45 80z"/><path d="M${x - 10} ${y - 120}l135-60 135 60z"/>
    <rect x="${x + 110}" y="${y - 230}" width="40" height="70"/><path d="M${x + 104} ${y - 230}l26-40 26 40z"/></g>`;
  function pavilion(x, y, opts = {}) {
    const w = 360, h = 150, win = (wx, lit, bars) => `<rect x="${x + wx}" y="${y - 112}" width="46" height="62" fill="${lit ? WARM : '#3a4058'}"/>${bars ? [1, 2, 3].map((k) => `<rect x="${x + wx + k * 11.5 - 2}" y="${y - 112}" width="4" height="62" fill="${INK}"/>`).join('') : ''}${lit ? `<circle cx="${x + wx + 23}" cy="${y - 80}" r="70" fill="url(#sb-lamp)"/>` : ''}`;
    return `<g filter="url(#sb-cut)"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#ece3cf"/><path d="M${x - 18} ${y - h}l40-46h${w - 44}l40 46z" fill="#6f7480"/>
      <rect x="${x + 155}" y="${y - 95}" width="50" height="95" fill="#5a4330"/></g>
      ${win(40, opts.lab !== false, false)}${win(95, opts.lab !== false, false)}${win(255, opts.yellow !== false, true)}${win(305, false, false)}`;
  }

  // ───────── 사람 실루엣(발끝이 0, 키 1) ─────────
  function person(o) {
    const { kind = 'man', x, y, h, pose = 'stand', flip = false, color = INK, rot = 0 } = o;
    const arms = {
      stand: ['M.11 -.77L.135 -.58L.13 -.43', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
      shock: ['M.11 -.77L.2 -.88L.19 -1.02', 'M-.11 -.77L-.2 -.88L-.19 -1.02'],
      reach: ['M.11 -.77L.25 -.73L.36 -.75', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
      point: ['M.11 -.77L.24 -.7L.34 -.66', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
      book: ['M.11 -.77L.16 -.6L.06 -.55', 'M-.11 -.77L-.16 -.6L-.06 -.55'],
      cane: ['M.11 -.77L.14 -.6L.15 -.45', 'M-.11 -.77L-.135 -.58L-.13 -.43'],
    }[pose];
    let body;
    if (kind === 'woman') {
      body = `<path d="M-.03 -.84C-.07 -.83-.1 -.81-.1 -.77L-.055 -.58L.055 -.58L.1 -.77C.1 -.81.07 -.83.03 -.84Z"/><path d="M-.06 -.6C-.12 -.45-.17 -.2-.19 0L.19 0C.17 -.2.12 -.45.06 -.6Z"/>
        <circle cy="-.91" r=".062"/><circle cy="-.99" r=".04"/><path d="M-.065 -.93C-.08 -.86-.07 -.84-.05 -.84L-.03 -.9Z"/>`;
    } else {
      body = `<path d="M-.035 -.84C-.08 -.83-.12 -.82-.125 -.77L-.11 -.42L-.125 -.3L.125 -.3L.11 -.42L.125 -.77C.12 -.82.08 -.83.035 -.84Z"/>
        <path d="M-.075 -.32L-.065 0L-.015 0L0 -.24L.015 0L.065 0L.075 -.32Z"/><ellipse cx="-.04" cy="0" rx=".045" ry=".018"/><ellipse cx=".04" cy="0" rx=".045" ry=".018"/>
        <circle cy="-.915" r=".068"/>`;
    }
    const acc = {
      prof: '<path d="M-.05 -.9Q0 -.74.05 -.9Z"/>',
      tophat: '<rect x="-.058" y="-1.12" width=".116" height=".15"/><rect x="-.09" y="-.98" width=".18" height=".022"/>',
      cap: '<path d="M-.075 -.94Q0 -1.03.08 -.95L.12 -.94L-.075 -.92Z"/>',
      brim: '<ellipse cy="-.955" rx=".14" ry=".025"/><path d="M-.06 -.96Q0 -1.06.06 -.96Z"/>',
      boy: '<path d="M-.072 -.93Q0 -1.04.075 -.93Z"/><ellipse cx=".03" cy="-.93" rx=".09" ry=".018"/>',
      shawl: '<path d="M-.1 -.8Q0 -.66.1 -.8L.12 -.7Q0 -.6-.12 -.7Z"/>',
      hair: '<path d="M-.07 -.93Q0 -1.01.07 -.93L.065 -.96Q0 -1.0-.065 -.96Z"/>',
    }[o.acc] || '';
    const extra = (o.cane ? '<path d="M.15 -.45L.22 0" stroke="' + color + '" stroke-width=".018" fill="none"/>' : '') + (o.book ? '<rect x="-.07" y="-.6" width=".13" height=".09" fill="#efe4cc" stroke="none" transform="rotate(-10)"/>' : '') + (o.rifle ? '<path d="M-.14 -.82L.16 -1.02" stroke="' + color + '" stroke-width=".02" fill="none"/>' : '');
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -h : h} ${h})" fill="${color}" stroke="none" filter="url(#sb-cut)">
      ${body}${acc}<g fill="none" stroke="${color}" stroke-width="${kind === 'woman' ? .04 : .05}" stroke-linecap="round" stroke-linejoin="round"><path d="${arms[0]}"/><path d="${arms[1]}"/></g>${extra}</g>`;
  }

  // ───────── 옆얼굴 카메오(200×240 상자, 오른쪽을 본다) ─────────
  const HEAD = 'M60 240C60 200 70 185 85 178C80 160 70 140 68 118C64 80 80 45 115 40C140 37 158 50 163 72C166 84 164 92 166 98L178 118C180 121 178 124 172 125L169 132C173 134 172 138 168 139C171 142 170 146 166 147C167 152 166 158 160 162C152 166 140 166 132 168L132 182C150 190 175 200 185 240Z';
  const PROFILE = {
    prof: `<path d="${HEAD}"/><path d="M118 140C138 150 158 152 168 149C172 168 166 192 148 206C132 212 118 200 113 184Z"/><path d="M68 120C64 100 72 92 84 96C80 110 82 124 90 140Z"/><circle cx="150" cy="99" r="10" fill="none" stroke="#e9dfc8" stroke-width="3"/><path d="M140 99L104 100" stroke="#e9dfc8" stroke-width="2.5"/>`,
    woman: `<path d="${HEAD}"/><path d="M62 132C48 70 84 28 126 32C152 34 168 54 166 76C142 66 112 70 96 88C86 100 80 116 80 134Z"/><circle cx="72" cy="66" r="27"/><path d="M118 176C126 168 140 168 148 176L150 196L116 196Z"/><circle cx="118" cy="128" r="4" fill="#e9dfc8"/>`,
    darzac: `<path d="${HEAD}"/><path d="M66 118C60 70 86 38 122 36C146 36 162 50 165 68C140 60 110 62 92 74C80 84 74 100 76 120Z"/><path d="M158 128C166 132 176 134 182 131C178 138 168 139 158 135Z"/>`,
    jacques: `<path d="${HEAD}"/><path d="M60 78C68 40 140 26 170 56L192 64C176 70 150 66 128 64C106 62 80 68 60 82Z"/><path d="M134 92L160 88" stroke="#e9dfc8" stroke-width="3"/><path d="M150 158C156 164 158 170 152 176" stroke="#1b1512" stroke-width="6" fill="none"/>`,
    concierge: `<path d="${HEAD}"/><path d="M62 74C70 44 136 32 166 58L184 64L62 84Z"/>`,
    concierge2: `<path d="${HEAD}"/><path d="M56 150C40 80 80 26 130 30C160 34 172 58 168 80C146 64 112 64 96 82C84 98 84 130 90 160Z"/>`,
    forester: `<path d="${HEAD}"/><ellipse cx="116" cy="62" rx="92" ry="12"/><path d="M76 60C80 22 148 20 156 60Z"/>`,
    larsan: `<path d="${HEAD}"/><rect x="74" y="-8" width="86" height="58"/><ellipse cx="118" cy="50" rx="70" ry="9"/><path d="M158 128C168 131 180 132 186 128C182 138 168 140 158 135Z"/>`,
  };
  // 그린 인물 이름·한 줄 설명을 모아 둔다(세로 화면에서는 그림이 작아 그림 속 글이 안 읽혀, 그림 아래 글로 다시 보여 준다)
  let cast = null;
  function cameo(cx, cy, key, name, line, s = 1) {
    if (cast) cast.push({ name, line });
    const rx = 92 * s, ry = 112 * s;
    return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx + 12}" ry="${ry + 12}" fill="${GOLD}" filter="url(#sb-cut)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e9dfc8"/>
      <clipPath id="sb-c${key}${cx}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <g clip-path="url(#sb-c${key}${cx})"><g transform="translate(${cx - 118 * s} ${cy - 112 * s}) scale(${s})" fill="${INK}">${PROFILE[key]}</g></g>
      <rect x="${cx - 110}" y="${cy + ry + 22}" width="220" height="40" rx="4" fill="${INK}"/><text x="${cx}" y="${cy + ry + 50}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="24" fill="${PAPER}">${name}</text>
      <text x="${cx}" y="${cy + ry + 90}" text-anchor="middle" font-family="Gowun Batang" font-size="21" fill="${INK}">${line}</text></g>`;
  }
  const tie = (x1, y1, x2, y2, label, dashed, color = INK) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="4" ${dashed ? 'stroke-dasharray="14 12"' : ''}/>
      <rect x="${mx - 58}" y="${my - 24}" width="116" height="44" rx="22" fill="${dashed ? RED : INK}"/><text x="${mx}" y="${my + 7}" text-anchor="middle" font-family="Gowun Batang" font-weight="700" font-size="22" fill="${PAPER}">${label}</text>`;
  };


  // 장면 그림을 그리며 그 안의 인물(cameo)을 함께 돌려준다
  const svgWithCast = (fn) => { cast = []; try { return { svg: fn(), cast }; } finally { cast = null; } };
  return { INK, PAPER, CREAM, NAVY, GOLD, YEL, RED, WARM, rnd, page, oaks, chateau, pavilion, person, cameo, tie, PROFILE, HEAD, svgWithCast };
})();

G.Storybook = (() => {
  const $ = (id) => document.getElementById(id);
  const loaded = {};
  function load(id, done) {
    if (G.STORIES[id] || loaded[id] === 'none') return done();
    const s = document.createElement('script');
    s.src = `themes/${id}/story.js?v=191`;
    s.onload = () => done(); s.onerror = () => { loaded[id] = 'none'; done(); };
    document.head.appendChild(s);
  }
  const has = (id, cb) => load(id, () => cb(!!G.STORIES[id]));
  // 그림책 문구만 다룬다. 어절 사이의 실제 공백은 복사·낭독을 위해 남겨 둔다.
  function captionText(el, text) {
    if (!el) return;
    if (text != null) el.innerHTML = text;
    if (!el.textContent) return;
    if (el.childElementCount) {
      // 진상 쪽의 제목과 줄바꿈은 두고 본문에만 같은 규칙을 적용한다.
      const tail=el.lastChild;
      if (tail?.nodeType===3 && tail.previousSibling?.localName==='br') {
        const body=document.createElement('span');
        body.textContent=tail.data;
        tail.replaceWith(body);
        captionText(body);
      }
      return;
    }
    // 짧은 문장은 한 줄로, 긴 문장은 아래 구절을 보존해 나눈다.
    const sentence = /([.!?。！？]+[”’」』"]*)([ \t]+)/;
    const unit = /(?:^|[ \t])([“‘"「『]?(?:(?:그|이|저|한|두|세|네|몇|첫|다섯|일곱|열|다른|같은|새|지난|어느|다음|작은|낡은|붉은|젊은|늙은|검은|흰|유일한|가장) [가-힣0-9]{1,8}|(?:오전|오후|밤|아침|새벽|낮) (?:[가-힣0-9]{1,4} 시|[0-9]+시)(?: [가-힣0-9]{1,4} 분| 반)?|[0-9]+(?:년|월) [0-9]+(?:월|일)|[가-힣]{1,7} (?:씨|부인|교수|박사|경부|형사|영감|장수|경사|소장|군|양|선생|아가씨|시절|직후|무렵|사이|근처|앞|위|밖|옆|곁|밑|안|뒤|때)(?:이|가|은|는|도|의|에|을|를|부터|까지|에서|에게|으로|로|이다|였다)?)["”’」』.,!?…]*)(?=[ \t]|$)/gu;
    const parts = el.textContent.split(sentence);
    const frag = document.createDocumentFragment();
    for (let i=0;i<parts.length;i+=3) {
      const line = document.createElement('span');
      line.className='sb-sentence';
      const s=parts[i]+(parts[i+1]||'');
      let pos=0;
      for (const m of (G.Typeset?.matches?.(s,unit) ?? s.matchAll(unit))) {
        const at=m.index+m[0].length-m[1].length;
        const group=document.createElement('span');
        group.className=m.unit?'ko-group ko-unit':'ko-group'; group.textContent=m[1];
        line.append(s.slice(pos,at),group);
        pos=at+m[1].length;
      }
      line.append(s.slice(pos));frag.append(line,parts[i+2]||'');
    }
    el.replaceChildren(frag);
  }
  function portraitCaption(pc,scene) {
    const text=document.createElement('span');
    text.className='sb-caption';
    captionText(text,scene?.cap);
    pc.replaceChildren(text);
    if(scene?.cast?.length) {
      const list=document.createElement('span');
      list.className='pcast';
      for(const {name,line} of scene.cast) {
        const row=document.createElement('span'),who=document.createElement('b'),role=document.createElement('span');
        row.className='cast-person';who.className='cast-name';role.className='cast-role';
        who.textContent=name;role.textContent=line;
        row.append(who,' ',role);list.append(row);
      }
      pc.append(list);
    }
    pc.classList.toggle('with-cast',!!scene?.cast?.length);
    pc.scrollTop=0;
    pc.classList.toggle('dark',!!scene?.dark);
    pc.classList.remove('on');void pc.offsetWidth;pc.classList.add('on');
  }
  // 인물 관계도는 작품마다 초상 크기가 다르다. 세대가 다른 줄은 별도로 둔다.
  // SVG 원래 좌표계에서 같은 줄 초상의 중심과 명패·설명 기준선만 맞춘다.
  function alignPortraits(pg) {
    pg.querySelector('.cap')?.classList.add('with-cast');
    const portraits=[];
    for(const plate of pg.querySelectorAll('svg g > rect[rx="4"]')) {
      const name=plate.nextElementSibling;
      if(name?.localName!=='text')continue;
      const x=+name.getAttribute('x'),y=+name.getAttribute('y');
      const head=Array.from(plate.parentElement.children).find(p=>p.localName==='ellipse'&&+p.getAttribute('cx')===x&&+p.getAttribute('ry')>50);
      if(!head)continue;
      const cy=+head.getAttribute('cy');
      if(y<=cy||y-cy>220)continue;
      // 고운바탕 한글은 전각이다. 긴 이름에만 명패 양쪽 여유를 둔다.
      const room=+plate.getAttribute('width')-12;
      const length=[...name.textContent].reduce((w,ch)=>w+(/[가-힣]/.test(ch)?1:/\s/.test(ch) ? 0.3 : 0.65),0);
      if(length*(+name.getAttribute('font-size'))>room) {
        name.setAttribute('textLength',room);
        name.setAttribute('lengthAdjust','spacingAndGlyphs');
      }
      portraits.push({plate,name,cy,y});
    }
    const rows=[];
    for(const p of portraits.sort((a,b)=>a.cy-b.cy)){
      const row=rows[rows.length-1];
      if(!row||p.cy-row[0].cy>32)rows.push([p]);else row.push(p);
    }
    rows.forEach((row,i)=>{
      const center=row[0].cy;
      const baseline=center+Math.max(...row.map(p=>p.y-p.cy));
      for(const p of row){
        const group=p.plate.parentElement;
        group.setAttribute('data-sb-row',i);
        const dy=center-p.cy,shift=baseline-p.y-dy;
        if(dy)group.setAttribute('transform','translate(0 '+dy+') '+(group.getAttribute('transform')||''));
        if(Math.abs(shift)<.01)continue;
        for(let tag=p.plate;tag&&(tag===p.plate||tag.localName==='text');tag=tag.nextElementSibling){
          if(tag.hasAttribute('y'))tag.setAttribute('y',+tag.getAttribute('y')+shift);
        }
      }
    });
  }

  let css = false;
  function addCss() {
    if (css) return; css = true;
    const st = document.createElement('style');
    st.textContent = `
#sb.truth .tolib, #sb.truth .ui { display: none; }
#sb { position: fixed; inset: 0; z-index: 80; background: radial-gradient(ellipse at 50% 40%, #2a1e14, #17110c 70%); color: #efe4cc; font-family: "Gowun Batang", serif;
  word-break: keep-all; overflow-wrap: anywhere; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; opacity: 0; transition: opacity .6s; }
#sb.in { opacity: 1; }
#sb .book { position: absolute; left: 50%; top: 50%; width: min(94vw, calc(90vh * 16 / 9)); aspect-ratio: 16 / 9; transform: translate(-50%, -50%); perspective: 2600px; transition: transform 1.3s cubic-bezier(.5,0,.3,1), opacity 1.3s; }
#sb .book::before { content: ""; position: absolute; inset: -1.2%; border-radius: 1.2% / 2%; background: linear-gradient(90deg, #4a2c18, #6b4122 3%, #5a3519 97%, #3c2414); box-shadow: 0 18px 50px rgba(0,0,0,.6); }
#sb.dive .book { transform: translate(-50%, -50%) scale(3.2); opacity: 0; }
#sb .pg { position: absolute; inset: 0; transform-origin: 0 50%; transition: transform 1s cubic-bezier(.55,.05,.35,1); background: #efe4cc; border-radius: .4% / .7%; overflow: hidden; backface-visibility: hidden; }
#sb .pg svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
#sb .pg.turned { transform: rotateY(-178deg); }
#sb .pg:not(.now) { pointer-events: none; }
#sb .pg .shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(0,0,0,.25), rgba(0,0,0,0) 12%, rgba(0,0,0,0) 88%, rgba(0,0,0,.12)); }
#sb .cap { position: absolute; left: 50%; top: 4.5%; transform: translateX(-50%); max-width: 88%; padding: .5em 1.2em; border-radius: 3px; background: rgba(239,228,204,.92); color: #1b1512;
  font-size: clamp(13px, 2.05vw, 24px); line-height: 1.45; text-align: center; text-wrap: balance; box-shadow: 0 2px 0 rgba(0,0,0,.25); opacity: 0; transition: opacity .6s .5s; }
#sb .pg.now .cap { opacity: 1; }
#sb .cap.dark { background: rgba(20,16,14,.78); color: #efe4cc; }
#sb .ui { position: absolute; z-index: 5; top: max(10px, env(safe-area-inset-top, 0px)); right: max(12px, env(safe-area-inset-right, 0px)); display: flex; gap: 8px; }
#sb .ui button { border: 1px solid rgba(201,162,79,.6); background: rgba(20,14,10,.6); color: #efe4cc; border-radius: 999px; padding: 8px 16px; min-height: 40px; font: inherit; font-size: 14px; cursor: pointer; }
#sb .dots { position: absolute; left: 50%; bottom: max(8px, env(safe-area-inset-bottom, 0px)); transform: translateX(-50%); display: flex; gap: 6px; }
#sb .dots i { width: 8px; height: 8px; border-radius: 50%; background: rgba(239,228,204,.25); }
#sb .dots i.on { background: #c9a24f; }
#sb > .gos[hidden], #sb .gos [hidden], #sb.sb-last .skip[hidden], #sb.sb-last .back, #sb.sb-last .turnhint, #sb.sb-last .pg .cap { display:none !important; }
/* The last leaf is an illustration, never a clipping mask for the controls.
   The caption can scroll on short screens. Both choices stay on the paper's
   safe side of the home indicator and outside the page-turn hit region. */
#sb.sb-last {
  --sb-head:calc(max(10px,env(safe-area-inset-top,0px)) + 54px);
  --sb-foot:calc(max(8px,env(safe-area-inset-bottom,0px)) + clamp(26px,40vh - 210px,180px));
  box-sizing:border-box;display:grid;justify-items:center;align-content:end;
  grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,max-content) auto;
  gap:clamp(10px,2vh,20px);
  padding:var(--sb-head) max(12px,env(safe-area-inset-right,0px)) var(--sb-foot) max(12px,env(safe-area-inset-left,0px));
}
#sb.sb-last.truth { --sb-head:max(12px,env(safe-area-inset-top,0px)) }
#sb.sb-last :is(.skip,.tolib) { min-height:44px }
#sb.sb-last > div.book {
  position:relative;grid-area:1/1;justify-self:start;align-self:start;top:50%;left:50%;
  width:min(97%,65vh);width:min(97%,65dvh)
}
#sb.sb-last > .pcap.on {
  display:block;grid-area:2/1;position:static;transform:none;animation:none;opacity:1;
  min-width:0;min-height:0;max-height:none;width:min(100%,520px);box-sizing:border-box;padding-block:2px;
  overflow-y:auto;overscroll-behavior:contain;
  scrollbar-width:thin;word-break:keep-all;overflow-wrap:normal
}
#sb.sb-last > section.gos {
  grid-area:3/1;display:grid;gap:8px;position:relative;z-index:7;
  width:min(100%,310px);max-width:100%;grid-template-columns:minmax(0,1fr);
  text-align:center;white-space:normal;word-break:keep-all;overflow-wrap:normal
}
#sb.sb-last > .gos .go {
  box-sizing:border-box;min-height:46px;width:100%;margin:0;
  font:700 clamp(16px,2vw,19px)/1.35 "Gowun Batang",serif;white-space:normal;
  word-break:keep-all;overflow-wrap:normal;touch-action:manipulation
}
#sb.sb-last > .gos .go:focus-visible { outline:2px solid #fff0ce;outline-offset:2px }
#sb.sb-last > .gos .go[data-choice=erase] { background:#632f21;color:#ffead3;box-shadow:inset 0 0 0 1.5px #e2a07d }
#sb.sb-last > .gos .warn { color:#ffdbb5;font-weight:700;font-size:16px;line-height:1.35;margin:0 }
#sb.sb-last.dive > .gos { visibility:hidden }
@media (orientation:portrait) and (max-height:660px){
  #sb.sb-last {
    grid-template-rows:minmax(0,1fr) auto auto;gap:7px;
  }
  #sb.sb-last > div.book {
    height:min(100%,calc((100vw - 24px) * .545));width:auto;aspect-ratio:16/9;
  }
  #sb.sb-last > .pcap.on {
    line-height:1.34;max-height:min(28vh,calc(100vh - var(--sb-head) - var(--sb-foot) - 245px));
  }
}
@media (orientation:landscape) and (min-width:510px){
  #sb.sb-last {
    grid-template-columns:minmax(0,53fr) minmax(0,47fr);
    grid-template-rows:minmax(0,1fr) auto;gap:10px 16px;align-content:stretch;
  }
  #sb.sb-last > div.book {grid-area:1/1/3/2;width:97%;max-width:calc((100vh - var(--sb-head) - var(--sb-foot) - 8px) * 16 / 9)}
  #sb.sb-last > .pcap.on {grid-area:1/2;text-align:center;line-height:1.48;align-self:end;max-height:100%}
  #sb.sb-last > section.gos {grid-area:2/2}
}
@media (orientation:landscape) and (min-width:510px) and (max-height:360px){
  #sb.sb-last:not(.truth){padding-top:max(10px,env(safe-area-inset-top,0px));grid-template-columns:minmax(0,49fr) minmax(0,51fr);row-gap:6px}
  #sb.sb-last > .pcap.on{line-height:1.34}
  #sb.sb-last:not(.truth) > .ui{right:50%}
  #sb.sb-last:not(.truth) > div.book{top:calc(50% + 27px)}
}
#sb .go.alt { background: rgba(20,14,10,.75); color: #efe4cc; box-shadow: 0 0 0 1.5px #c9a24f inset; }
#sb .go { border: 0; border-radius: 999px; background: linear-gradient(#e7c06a, #c9973a); color: #2a1a06; font: inherit; font-weight: 700;
  padding: .6em 1.8em; font-size: clamp(14px, 2vw, 22px); box-shadow: 0 3px 0 #6e4d17; cursor: pointer; }
#sb .tip { position: absolute; z-index: 6; left: 50%; bottom: calc(max(8px, env(safe-area-inset-bottom, 0px)) + 22px); transform: translateX(-50%); padding: 6px 16px; border-radius: 999px;
  background: rgba(20,14,10,.75); color: #efe4cc; font-size: 14px; white-space: nowrap; opacity: 0; transition: opacity .5s; pointer-events: none; }
#sb .tip.on { opacity: 1; }
#sb .back { position: absolute; z-index: 6; left: max(4px, env(safe-area-inset-left, 0px)); top: 50%; transform: translateY(-50%); width: 34px; height: 66px; display: grid; place-items: center;
  font-size: 34px; color: rgba(239,228,204,.6); background: rgba(20,14,10,.4); border-radius: 0 12px 12px 0; pointer-events: none; opacity: 0; transition: opacity .3s; }
#sb .back.on { opacity: 1; }
#sb { touch-action: pan-y pinch-zoom; }
#sb .fold { position:absolute; z-index:100; right:0; bottom:0; height:52px; width:52px; min-height:0; min-width:0; padding:0; margin:0; border:0; border-radius:0; background:none; box-shadow:none; cursor:pointer; appearance:none; }
#sb .fold::before, #sb .fold::after { content:""; position:absolute; bottom:0; right:0; width:clamp(26px,5vw,38px); aspect-ratio:1; }
#sb .fold::before { background:linear-gradient(135deg,#684627 42%,#281708 100%); clip-path:polygon(100% 0,100% 100%,0 100%); }
#sb .fold::after { background:linear-gradient(135deg,#967143,#ffefd1 24%,#f5e2bc 36%,#b59768 50%); border-radius:7% 1% 0 1%; clip-path:polygon(0 0,100% 0,0 100%); box-shadow:inset 1px 1px #fff6d9; }
#sb .fold:active::after { transform:scale(1.12); transform-origin:bottom right; }
#sb .turnhint { position:absolute;z-index:101;top:calc(100% + 6px);right:0;color:#ebd6ad;font:400 clamp(12px,1.6vw,15px)/1.4 'Gowun Batang',serif;pointer-events:none;white-space:nowrap;opacity:1;transition:opacity 1.1s; }
#sb .turnhint.fade { opacity:0 }
#sb .turnhint[hidden], #sb .fold[hidden] { display:none }
@media (orientation:portrait) {
  #sb.guided .pcap { --caption-gap:36px; }
}
@media (orientation:landscape) {
  #sb.guided .book { width:min(94vw,calc((100vh - 98px) * 16 / 9)); }
  #sb.guided .turnhint { top:calc(100% + 5px) }
}
#sb .tolib { position: absolute; z-index: 5; top: max(10px, env(safe-area-inset-top, 0px)); left: max(12px, env(safe-area-inset-left, 0px)); border: 1px solid rgba(201,162,79,.6); background: rgba(20,14,10,.6); color: #efe4cc; border-radius: 999px; padding: 8px 16px; min-height: 40px; font: inherit; font-size: 14px; cursor: pointer; }
#sb .pcap { display: none; }
#sb .sb-sentence { display:inline-block; vertical-align:top; max-width:100%; word-break:keep-all; overflow-wrap:normal; text-wrap:balance; }
#sb .sb-sentence .ko-group { display:inline-block; white-space:nowrap; }
@media (orientation: landscape) {
  #sb .cap { box-sizing:border-box; width:max-content; max-width:min(90%,calc(100vw - 242px)); padding:.25em .6em; line-height:1.3; }
  #sb .cap.with-cast { top:1.2%; max-width:min(97%,calc(100vw - 214px)); padding:.12em .38em; line-height:1.2; }
  #sb.guided .cap.with-cast .sb-sentence { display:inline; }
}
@media (orientation: portrait) {
  #sb .pg .cap { display: none; }
  #sb .book { top: 40%; }
  #sb .pcap { display:block; position:absolute; left:50%; top:calc(40% + 94vw * 9 / 32 + var(--caption-gap,22px)); transform:translateX(-50%);
    width:min(90vw,520px); max-height:calc(60% - 94vw * 9 / 32 - var(--caption-gap,22px) - max(8px,env(safe-area-inset-bottom,0px)) - 18px);
    overflow-y:auto; overscroll-behavior:contain; touch-action:pan-y pinch-zoom; text-align:center; font-size:clamp(17px,5.2vw,19px); line-height:1.4; color:#efe4cc; text-wrap:balance; opacity:0; }
  #sb .pcap.on { animation: sb-pcap .7s ease .35s forwards; }
  #sb .sb-caption { display:block; }
  /* 이름과 설명은 각각 한 열을 공유한다. 설명이 두 줄일 때에도 이름은 첫 줄에 맞춘다. */
  #sb .pcast { display:grid; grid-template-columns:max-content minmax(0,1fr); align-items:baseline; gap:.26em 1em;
    margin:.75em auto 0; width:max-content; max-width:100%; font-size:14px; line-height:1.4; text-align:left; }
  #sb .cast-person { display:contents; }
  #sb .cast-name { white-space:nowrap; color:#f3d08a; }
  #sb .cast-role { min-width:0; word-break:keep-all; overflow-wrap:normal; text-wrap:balance; }
}
@media (orientation: portrait) and (max-height:620px) {
  #sb .pcap.with-cast { --caption-gap:13px; width:94vw; line-height:1.28; }
  #sb.guided .pcap.with-cast { transition:top .5s .65s, max-height .5s .65s; }
  #sb .pcast { margin-top:.45em; gap:.14em .66em; line-height:1.26; }
  #sb .cast-name { max-width:6.6em; white-space:normal; overflow-wrap:normal; text-wrap:balance; }
}
/* 키가 작은 전화에서는 그림 위 여백에 문단을, 아래에는 인물 표 전체를 놓는다. */
@media (orientation:portrait) and (min-height:540px) and (max-height:620px) and (max-aspect-ratio:2/3) {
  #sb .pcap.with-cast, #sb.guided .pcap.with-cast { overflow:visible; transition:none; }
  #sb .pcap.with-cast .sb-caption { position:absolute; left:0; right:0; bottom:calc(100% + 94vw * 9 / 16 + var(--caption-gap) + 6px);
    max-height:calc(40vh - 94vw * 9 / 32 - max(10px,env(safe-area-inset-top,0px)) - 54px); line-height:1.15; padding-bottom:4px; box-sizing:border-box; overflow-y:auto; }
  #sb .pcast { max-height:inherit; overflow-y:auto; margin-top:0; }
}
@media (orientation: portrait) and (max-width:299px) {
  #sb .pcast { display:block; width:100%; }
  #sb .cast-person, #sb .cast-role { display:block; }
  #sb .cast-person + .cast-person { margin-top:.5em; }
}
@keyframes sb-pcap { from { opacity: 0; transform: translate(-50%, 6px); } to { opacity: 1; transform: translate(-50%, 0); } }
@media (prefers-reduced-motion: reduce) { #sb .pg, #sb .book { transition: none; } }`;
    document.head.appendChild(st);
  }
  // 소리: 책장 넘기는 소리, 어두운 장(비명·총성)엔 낮은 쿵과 총성 두 발. 소리 끄기를 따른다.
  let ac = null;
  function sound(sc) {
    if (G.Save && G.Save.data && G.Save.data.mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime, noise = (dur, f, q, peak, at = 0) => {
        const b = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate), d = b.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
        const s = ac.createBufferSource(); s.buffer = b; const fl = ac.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = q; const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t + at); g.gain.linearRampToValueAtTime(peak, t + at + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + at + dur); s.connect(fl).connect(g).connect(ac.destination); s.start(t + at); };
      noise(0.45, 2400, 0.8, 0.12);
      // 장의 효과음: sfx 'shots'(낮은 쿵 + 총성 두 발) · 'thud'(낮은 쿵만). dark 는 글 띠를 어둡게만 한다
      if (sc && (sc.sfx === 'shots' || sc.sfx === 'thud')) {
        const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(70, t + 0.5); o.frequency.exponentialRampToValueAtTime(38, t + 1.6);
        g.gain.setValueAtTime(0.0001, t + 0.5); g.gain.exponentialRampToValueAtTime(0.5, t + 0.52); g.gain.exponentialRampToValueAtTime(0.001, t + 1.8); o.connect(g).connect(ac.destination); o.start(t + 0.5); o.stop(t + 1.9);
        if (sc.sfx === 'shots') { noise(0.35, 900, 0.6, 0.5, 0.9); noise(0.35, 900, 0.6, 0.45, 1.35); }
      }
    } catch (e) { /* 소리 없음 */ }
  }
  function lastActions(root,opts){
    const bar=document.createElement('section');
    bar.className='gos';bar.hidden=true;
    bar.setAttribute('aria-label','마지막 장');
    root.append(bar);
    const add=(choice,title,alt=false)=>{
      const b=document.createElement('button');
      b.type='button';b.className=alt?'go alt':'go';b.dataset.choice=choice;
      b.textContent=title;bar.append(b);return b;
    };
    let pending=false,ask=()=>{};
    if(opts.truth||opts.again)add('close',opts.truth?(opts.truthLabel||'이어서 조사'):'덮기');
    else if(!opts.resume)add('start','조사 시작');
    else{
      const resume=add('resume','여기서부터 이어하기'),restart=add('restart','처음부터 다시하기',true);
      const warning=document.createElement('p');
      warning.id='sb-erase-warning';warning.className='warn';warning.setAttribute('role','alert');
      warning.textContent='진행 기록이 지워집니다';bar.append(warning);
      const erase=add('erase','지우고 다시 시작'),cancel=add('cancel','취소',true);
      erase.setAttribute('aria-describedby',warning.id);
      // Cancel occupies the restart position. A repeated tap or key must
      // never turn the request for a warning into permission to erase.
      ask=(on,focus=false)=>{
        pending=on;
        resume.hidden=restart.hidden=on;
        warning.hidden=erase.hidden=cancel.hidden=!on;
        if(focus)(on?cancel:restart).focus({preventScroll:true});
      };
      ask(false);
    }
    return {
      show(on){
        if(pending)ask(false);
        root.classList.toggle('sb-last',on);bar.hidden=!on;
      },
      cancel(){if(!pending)return false;ask(false,true);return true},
      choose(button,finish){
        if(bar.hidden||button.hidden||!bar.contains(button))return;
        const choice=button.dataset.choice;
        if(choice==='restart'||choice==='cancel')return ask(choice==='restart',true);
        if(choice==='erase'){if(pending)finish('restart');return}
        if(!pending)finish(choice);
      }
    };
  }

  // 그림책을 펼친다. 마지막 장의 "조사 시작"(또는 건너뛰기 뒤 그 단추)을 누르면 책 속으로 들어가며 done().
  function open(id, done, opts = {}) {
    load(id, () => {
      const build = opts.scenes ? null : G.STORIES[id];
      if (!opts.scenes && !build) return done && done();
      addCss();
      const scenes = opts.scenes || build(G.StoryKit);
      const root = document.createElement('div'); root.id = 'sb';
      if (opts.truth) root.classList.add('truth');
      root.innerHTML = '<div class="book"><button type="button" class="fold" aria-label="다음 삽화"></button><div class="turnhint"></div></div><div class="pcap"></div><button class="tolib">‹ 서재로</button><div class="ui"><button class="skip">건너뛰기 ›</button></div><div class="back">‹</div><div class="tip"></div><div class="dots"></div>';
      document.body.appendChild(root);
      const book = root.querySelector('.book'), dots = root.querySelector('.dots');
      const pages = scenes.map((s, i) => {
        const el = document.createElement('div'); el.className = 'pg'; el.style.zIndex = scenes.length - i;
        const drawn = G.StoryKit.svgWithCast(s.svg); s.cast = s.people ? s.people.map(([name,line]) => ({name,line})) : drawn.cast;
        el.innerHTML = drawn.svg + (s.cap ? `<div class="cap${s.dark ? ' dark' : ''}">${s.cap}</div>` : '') + '<div class="shade"></div>';
        if (s.cap) captionText(el.querySelector('.cap'));
        if (s.cast.length) alignPortraits(el);
        book.appendChild(el); dots.appendChild(document.createElement('i'));
        return el;
      });
      const actions=lastActions(root,opts),skip=root.querySelector('.skip');
      const backEl = root.querySelector('.back'), hintEl = root.querySelector('.turnhint');
      let at = 0, timer = 0, auto = false, closed = false;
      // All previews and storybooks share one flag. A single picture cannot be turned.
      const fold = root.querySelector('.fold');
      const fadeHint = () => hintEl.classList.add('fade');
      hintEl.hidden=true;
      if (pages.length>1 && !G.Save.data.storyTurnSeen) {
        root.classList.add('guided');
        hintEl.textContent='접힌 모서리를 누르거나 왼쪽으로 밀어 보세요';
        setTimeout(fadeHint, 3600);
        hintEl.hidden=false;
        G.Save.data.storyTurnSeen=true;
        G.Save.persist();
      }
      const show = (hold) => {
        const ending=at===pages.length-1;
        actions.show(ending);
        skip.hidden=pages.length===1;
        skip.textContent=ending?'‹ 이전 장':'건너뛰기 ›';
        if(ending)root.querySelector('.pcap').scrollTop=0;
        pages.forEach((p, i) => { p.classList.toggle('now', i === at); p.classList.toggle('turned', i < at); });
        [...dots.children].forEach((d, i) => d.classList.toggle('on', i === at));
        // 세로 화면: 그림 속 글 띠 대신 그림 아래에 크게(.pcap)
        portraitCaption(root.querySelector('.pcap'),scenes[at]);
        backEl.classList.toggle('on', at > 0);
        fold.hidden=at>=pages.length-1;
        if(at>0)fadeHint();
        if (G.UI && G.UI.glue) {G.UI.glue(root.querySelector('.pcap'));G.UI.glue(root.querySelector('.pg.now .cap'));}
        clearTimeout(timer);
        if (at < pages.length - 1 && auto) timer = setTimeout(next, hold || 3000);
      };
      const turn = () => { if (G.Sound) G.Sound.play('page'); };   // 종이 한 장 넘기는 소리
      const next = () => { if (at >= pages.length - 1) return; turn(); sound(scenes[at + 1]); at++; show(); };
      const prev = () => { if (at > 0) { turn(); at--; show(6000); } };
      const finish = (choice) => {
        if (closed) return; closed = true; clearTimeout(timer);
        if (choice === 'library') {   // 책을 잘못 골랐다: 들어가지 않고 서재로
          root.classList.remove('in');
          setTimeout(() => { root.remove(); removeEventListener('keydown', key); if (done) done('library'); }, 450);
          return;
        }
        root.classList.add('dive');   // 책 속으로
        // 방으로 들어갈 때(opts.veil): 그림책을 걷은 뒤 방이 다 불러와질 때까지 서재가 비치지 않게 어두운 덮개를 씌운다.
        // 덮개는 다음 화면이 뜰 때(G.Screens.show) 걷힌다. 2026-12-10 시험: '조사 시작' 뒤 서재가 잠깐 보였다
        if (!opts.veil) setTimeout(() => { root.classList.remove('in'); }, 700);
        setTimeout(() => {
          if (opts.veil) {
            const v = document.getElementById('warp-veil');
            if (v) { v.classList.remove('fade'); v.classList.add('dark'); const sp = v.querySelector('span'); if (sp) sp.textContent = '사건 속으로'; v.style.opacity = 1; v.hidden = false;
              setTimeout(() => { if (v.classList.contains('dark') && !v.hidden) { v.classList.add('fade'); v.style.opacity = 0; setTimeout(() => { v.hidden = true; v.classList.remove('dark'); }, 700); } }, 15000); }   // 들어가지 못했어도 갇히지 않게
          }
          root.remove(); removeEventListener('keydown', key); if (done) done(choice);
        }, 1300);
      };
      const key = (e) => {
        if(closed)return;
        if(e.target?.closest?.('.gos')&&(e.key===' '||e.key==='Enter')){
          if(e.repeat)e.preventDefault();
          return;
        }
        if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();next()}
        if(e.key==='ArrowLeft')prev();
        if(e.key==='Escape'&&!actions.cancel()){at=pages.length-1;show()}
      };
      addEventListener('keydown', key);
      // 한 번 민 뒤 iOS가 합성하는 click은 페이지를 또 넘기지 않는다.
      let start = null, blockClick = false;
      root.addEventListener('pointerdown', e => {
        blockClick=false;
        if(!e.isPrimary || e.button!==0 || e.target.closest('.ui,.gos,.tolib')) { start=null; return; }
        start={x:e.clientX,y:e.clientY,id:e.pointerId};
      });
      root.addEventListener('pointercancel', () => {start=null;blockClick=true});
      root.addEventListener('pointerup', e => {
        if(!start || start.id!==e.pointerId)return;
        const dx=e.clientX-start.x,dy=e.clientY-start.y;
        start=null;
        blockClick=Math.hypot(dx,dy)>12;
        if(!closed && Math.abs(dx)>=Math.min(innerWidth*.115,54) && Math.abs(dx)>Math.abs(dy)*1.4){
          if(dx>0)prev();else next();
        }
      });
      root.addEventListener('click', e => {
        if(blockClick && e.detail){e.preventDefault();e.stopPropagation()}
      },true);
      root.addEventListener('click', (e) => {
        if (closed || e.target.closest('.ui, .tolib')) return;
        if (e.target.closest('.fold')) return next();
        const btn = e.target.closest('.go');
        if(btn)return actions.choose(btn,finish);
        if(e.target.closest('.gos'))return;
        if (e.clientX < innerWidth * 0.3) prev(); else next();
      });
      skip.onclick=()=>{if(closed)return;if(at===pages.length-1)return prev();at=pages.length-1;show()};
      if(opts.preview)root.querySelector('.tolib').textContent='‹ 줄거리로';
      root.querySelector('.tolib').onclick = () => finish('library');
      requestAnimationFrame(() => root.classList.add('in'));
      show();
    });
  }
  // 장이 끝났다: 그 장의 진상 페이지를 펼치고, 테마 저장에 채운 장을 남긴다
  function truth(id, k, done, label) {
    load(id, () => {
      const tb = G.TRUTHS[id];
      const list = tb ? tb(G.StoryKit).filter((p) => p.ch === k) : [];
      if (!list.length) return done && done();
      try { const sv = G.Save.theme(id); sv.truth = Object.assign({}, sv.truth, { [k]: Date.now() }); G.Save.persist(); } catch (e) { /* 저장소 막힘 */ }
      const scenes = list.map((p, i) => ({ cap: `<b>진상 · ${p.title}</b><br>${p.cap || ''}`, dark: p.dark, sfx: p.sfx, svg: p.svg, last: i === list.length - 1 }));
      open(id, () => done && done(), { scenes, truth: true, truthLabel: label, veil: true });
    });
  }
  const hasTruth = (id) => !!G.TRUTHS[id];
  return { open, has, load, truth, hasTruth };
})();
