// 도구: 가방, 수첩(추리 노트: 메모·그리기), 펜. 계산기는 일부러 넣지 않는다.
// 추리 노트는 가방 맨 앞에도 늘 들어 있고(누르면 수첩을 편다), 서재의 책갈피에도 끼워져 있다(같은 노트).
window.G = window.G || {};

// ---------- 가방 ----------
// 실제 치수 방의 가방은 테마에 하나다(다른 공간에서 얻은 물건도 들고 다닌다). 물건 정의는 G.Play.item 이 찾는다.
G.Bag = (() => {
  // 3D 소품이 있는 물건은 썸네일로, 없는 물건(연습 사건)은 그림 문자로 보여 준다
  const icon = (it) => (it.model ? `<img src="${G.Thumb.url(G.Play.itemModel(it))}" alt="">` : `<span class="em">${it.icon || '📦'}</span>`);

  function open(combineFrom) {
    const { st } = G.Play.cur;
    const items = st.inv.map((id) => G.Play.item(id));
    const grid='<div class="bag-grid">'+st.inv.map((id,i)=>{
      const it=items[i],key=G.UI.esc(id),title=G.UI.esc(it.name);
      const contents='<div class="ic">'+icon(it)+'</div><div class="nm">'+title+'</div>';
      const tile='<button type="button" class="bag-item'+(id===combineFrom?' on':'')+(id===st.held?' held':'')+'" data-item="'+key+'" aria-label="'+title+(combineFrom?' 선택':id===st.held?' 내려놓기':' 들기')+'">'+contents+'</button>';
      return combineFrom?tile:'<div class="bag-cell">'+tile+'<button type="button" class="bag-inspect" data-examine="'+key+'" aria-label="'+title+' 살펴보기">살펴보기</button></div>';
    }).join('')+'</div>'+(st.inv.length?'':'<div class="bag-empty">가방이 비어 있다.</div>');
    const head = combineFrom ? `<p><b>${G.Play.item(combineFrom).name}</b>${G.UI.josa(G.Play.item(combineFrom).name, '과', '와')} 합칠 물건을 고르세요.</p>` : st.inv.length ? '<p>물건을 누르면 손에 듭니다.</p>' : '';
    const cur = G.Play.cur;
    const cards = !combineFrom && G.Cards && cur.metric && hasCards(cur.themeId) ? G.Cards.bagHtml(cur.themeId, cur.n) : '';
    G.UI.modal({
      title: combineFrom ? '조합하기' : '가방',
      cls: 'bag',
      html: head + grid + (cards&&G.Cards.list(cur.themeId).length?'<details><summary>모은 단서</summary>'+cards+'</details>':''),
      actions: combineFrom ? [{ label: '취소', onClick: () => open() }] : [G.Hands?.returnAction?.(cur)].filter(Boolean),
      after: (body) => {
        body.querySelectorAll('[data-item]').forEach((b) => {
          b.onclick = () => {
            const id=b.dataset.item;
            if(combineFrom)return combine(combineFrom,id);
            if(cur!==G.Play.cur||!st.inv.includes(id))return;
            st.held=st.held===id?null:id;
            G.UI.hide();G.Save.persist();G.Play.refresh();
          };
        });
        body.querySelectorAll('.card-mini[data-card]').forEach((b) => { b.onclick = () => G.Cards.detail(G.Play.cur.themeId, b.dataset.card, () => open()); });
        body.querySelectorAll('[data-examine]').forEach(b=>b.onclick=()=>detail(b.dataset.examine));
      },
    });
  }

  // 단서 카드를 쓰는 테마(방 데이터에 cards 가 있는 테마)만 가방에 카드 칸을 둔다
  const hasCards = (themeId) => Object.values((G.ROOMS && G.ROOMS[themeId]) || {}).some((r) => r && r.cards && r.cards.length);

  function detail(id) {
    const { stage, st } = G.Play.cur;
    const it = G.Play.item(id);
    const body = it.model ? `${G.Play.thumbHtml(it)}${it.look ? (/^\s*</.test(it.look) ? it.look : `<p>${it.look}</p>`) : ''}` : it.desc;
    // 물건 자체를 쓰는 행동(시계 바늘 돌리기 등)은 그 물건을 정의한 공간에서만(행동이 그 방의 시각·깃발을 바꾸므로)
    const here = !!(stage.items && stage.items[id]);
    G.UI.modal({
      title: it.model ? it.name : `${it.icon} ${it.name}`,
      html: body,
      actions: [
        { label: '가방으로', onClick: () => open() },
        ...(here ? (it.actions || []).filter((a) => !a.if || G.Play.cond(a.if)).map((a) => ({ label: a.label, onClick: () => G.Play.itemAct(id, a) })) : []),
        ...(it.model ? [{ label: '들여다보기', onClick: () => G.Play.inspectItem(id) }] : []),
        ...(st.inv.length > 1 ? [{ label: '조합하기', onClick: () => open(id) }] : []),
        { label: '손에 들기', primary: true, onClick: () => { st.held = id; G.Save.persist(); G.Play.refresh(); G.UI.toast(`${it.name}${G.UI.josa(it.name)} 손에 들었다. 쓸 곳을 누르면 대 본다. 다른 곳에 여러 번 대 봐도 손에서 놓지 않는다.`, 3600); } },
      ],
    });
  }

  function combine(a, b) {
    const { st } = G.Play.cur;
    if (a === b) return open(a);
    const c = G.Play.combos().find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));
    if (!c) { G.UI.toast('둘은 맞지 않는 것 같다.'); return open(); }
    st.inv = st.inv.filter((x) => x !== a && x !== b);
    if (!st.inv.includes(c.result)) st.inv.push(c.result);
    if (st.held === a || st.held === b) st.held = null;
    G.Save.persist(); G.Play.refresh();
    G.UI.modal({ title: '조합', html: `${c.text}<p>🎒 <b>${G.Play.item(c.result).name}</b>${G.UI.josa(G.Play.item(c.result).name)} 얻었다.</p>`, actions: [{ label: '가방으로', onClick: () => open() }] });
  }

  return { open };
})();

// ---------- 수첩: 플레이어가 직접 쓰는 공책(테마마다 하나, 적는 대로 저장, 저장 버튼 없음) ----------
// 메모(글)와 그리기(배치 스케치). 조사 문구가 자동으로 쌓이는 기록(journal)은 수첩에 보이지 않는다(결제하면 '탐정의 기록', 아래 G.Record).
G.Memo = (() => {
  const $ = (id) => document.getElementById(id);
  let tab = 'text', timer = null;

  function setup() {
    $('memo-text').addEventListener('input', () => {
      const cur = G.Play.cur;
      if (!cur) return;
      G.Save.theme(cur.themeId).memo = $('memo-text').value;
      clearTimeout(timer); timer = setTimeout(G.Save.persist, 400);
    });
    document.querySelectorAll('[data-memo]').forEach((b) => { b.onclick = () => { if (tab === 'sketch') G.Sketch.store(); tab = b.dataset.memo; fill(); }; });
    document.querySelector('[data-close="memo"]').onclick = hide;
    if ($('btn-record')) $('btn-record').onclick = () => G.Record.open();
    G.Sketch.setup();
  }

  function fill() {
    const cur = G.Play.cur;
    document.querySelectorAll('[data-memo]').forEach((b) => b.classList.toggle('on', b.dataset.memo === tab));
    const sk = tab === 'sketch';
    $('memo-text').hidden = sk; $('memo-sketch').hidden = !sk;
    // 탐정의 기록(결제)은 새 방식 테마만(연습 사건은 기록을 쌓지 않는다). 2026-12-10 시험: 첫 팁대로 노트를 열자 옆 탭이 결제 창이었다 →
    // 그 테마의 첫 장을 마치기 전에는 보이지 않는다(save.chapter 는 지금 들어와 있는 장의 번호, 0 = 1장)
    if ($('btn-record')) {
      const key='record:'+cur.themeId;
      $('btn-record').hidden = !cur.metric || !((G.Save.theme(cur.themeId).chapter || 0) >= 1) ||
        !(G.Shop.has(key)||G.Shop.offerPrice(key));
    }
    if (sk) G.Sketch.load(cur.themeId);
    else $('memo-text').value = G.Save.theme(cur.themeId).memo || '';
  }

  function show() { if (!G.Play.cur) return; fill(); $('memo').hidden = false; G.Input.clear(); if (tab === 'text') $('memo-text').focus(); }
  function hide() { if (tab === 'sketch') G.Sketch.store(); G.Save.persist(); $('memo').hidden = true; }
  const toggle = () => ($('memo').hidden ? show() : hide());

  return { setup, show, hide, toggle, get open() { return !$('memo').hidden; } };
})();

// ---------- 탐정의 기록(유료, record:<테마>): 엔진이 몰래 쌓아 둔 조사 기록(save.journal)을 탐정의 일지로 펼친다 ----------
// 장 시작·공간에 들어섬·푼 관문·결론을 이정표로 세우고, 그 사이에 살펴본 것을 적는다. design/09 7절.
// 풀지 않은 관문의 답은 담지 않는다: 아직 안 푼 자물쇠의 답 글자는 가리고, 결론·관문 문구는 푼 것만 쓴다.
G.Record = (() => {
  const esc = (s) => G.UI.esc(s);
  const sku = (id) => 'record:' + id;
  // 을/를: 끝 글자의 받침으로(괄호 꼬리는 떼고 본다)
  const obj = (w) => {
    let s = String(w).trim();
    while (/\s*\([^()]*\)$/.test(s)) s = s.replace(/\s*\([^()]*\)$/, '');
    const c = s.charCodeAt(s.length - 1);
    return c >= 0xac00 && c <= 0xd7a3 ? ((c - 0xac00) % 28 ? '을' : '를') : '을(를)';
  };
  const list = (v) => (!v ? [] : Array.isArray(v) ? v : String(v).split(',').map((x) => x.trim()).filter(Boolean));
  const nameOf = (p) => (G.Space && G.Space.nameOf ? G.Space.nameOf(p) : p.name || p.id || '');

  // 테마 안에서 아직 풀지 않은 자물쇠의 답(글자로 된 것만. 선택형은 보기 글자가 단서에 늘 나오므로 가리지 않는다)
  function secrets(themeId, save) {
    const out = [];
    Object.entries(G.ROOMS[themeId] || {}).forEach(([n, d]) => {
      const fl = (save.states[n] && save.states[n].flags) || {};
      (d.props || []).forEach((p) => {
        const L = p.lock;
        if (!L || fl[`${L.id}_open`] || Array.isArray(L.answer)) return;
        const a = String(L.answer || '');
        if (a.length >= 2) out.push(a);
      });
    });
    return out.sort((a, b) => b.length - a.length);
  }
  function mask(text, secret) {
    let s = String(text);
    secret.forEach((a) => { s = s.split(new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')).join('▢'.repeat(a.length)); });
    return s;
  }

  function build(themeId) {
    const t = G.Themes.get(themeId), save = G.Save.theme(themeId);
    const J = (save.journal || []).filter((e) => e && e.text);
    const by = {}; J.forEach((e) => { (by[e.n] = by[e.n] || []).push(e); });
    const secret = secrets(themeId, save);
    const entered = (n) => !!(save.states[n] || by[n] || save.cleared[n]);
    const ch = G.Themes.stages(themeId) || [{ title: '', rooms: t.rooms.map((r) => r.n) }];
    const chapters = ch.map((c, k) => ({ c, k, rooms: t.rooms.filter((r) => (c.rooms || []).includes(r.n) && entered(r.n)) })).filter((g) => g.rooms.length);
    if (!chapters.length) return '<p class="rec-empty">아직 적어 둔 것이 없다.</p>';
    const named = !!G.Themes.stages(themeId);
    return chapters.map(({ c, k, rooms }) => rooms.map((r, i) => {
      const d = G.Themes.roomData(themeId, r.n) || {}, st = save.states[r.n] || {}, fl = st.flags || {};
      const place = d.place || d.title || r.title;
      const head = i === 0 && named
        ? `<div class="rec-mile ch"><b>제${k + 1}장 · ${esc(c.title || '')}</b> — ${esc(place)}에 들어섰다.</div>`
        : `<div class="rec-mile">${esc(place)}에 들어섰다.</div>`;
      const phases = d.phases || [];
      const seen = (by[r.n] || []).map((e) => {
        let nm = e.name || '', ph = '';
        const hit = phases.find((x) => x.label && nm.endsWith(` (${x.label})`));
        if (hit) { nm = nm.slice(0, -(hit.label.length + 3)); ph = `<small class="rec-ph">${esc(hit.label)}</small> `; }
        return `<li>${ph}<b>${esc(nm)}</b>${obj(nm)} 살폈다. ${esc(mask(e.text, secret))}</li>`;
      }).join('');
      // 푼 관문: 자물쇠의 then.say(푼 뒤 적은 말), 없으면 "풀었다"
      const gates = (d.props || []).filter((p) => p.lock && fl[`${p.lock.id}_open`]).map((p) => {
        // 탐정 일지 문구(lock.log)가 있으면 그것을, 없으면 then.say 를 쓴다. 보여 줄 때 지금 방 데이터에서 찾으므로 이미 쌓인 기록에도 맞는다.
        const say = p.lock.log || (p.lock.then && p.lock.then.say);
        const nm = nameOf(p);
        return `<li class="rec-gate"><b>${esc(nm)}</b> — ${say ? esc(String(say).replace(/<[^>]+>/g, '')) : `${esc(nm)}${obj(nm)} 풀었다.`}</li>`;
      }).join('');
      const f = d.fragment;
      const end = save.cleared[r.n] ? `<div class="rec-mile end">결론 · ${esc((f && f.title) || '풀었다')}</div>` : '';
      return head + (seen || gates ? `<ul class="rec-list">${seen}${gates}</ul>` : '') + end;
    }).join('')).join('');
  }

  function show(themeId) {
    const t = G.Themes.get(themeId);
    G.UI.modal({ title: '탐정의 기록', cls: 'record', html: `<p class="rec-sub">〈${esc(t.title)}〉 — 지금까지 내가 본 것과 풀어 낸 것.</p>${build(themeId)}`, actions: [{ label: '닫기', primary: true }] });
  }

  // 열기: 산 테마면 바로, 아니면 안내 뒤 결제(G.Shop.buy). 방 파일을 아직 안 불러왔으면 불러와서.
  function open(themeId) {
    themeId = themeId || (G.Play.cur && G.Play.cur.themeId) || G.Screens.themeId;
    const t = themeId && G.Themes.get(themeId);
    if (!t || t.legacy) return;
    if (G.Memo.open) G.Memo.hide();   // 수첩(패널)이 창보다 위에 있다
    if (!G.ROOMS[themeId] && !open.wait) { open.wait = true; return G.loadRooms(themeId, () => { open.wait = false; open(themeId); }); }
    if (G.Shop.has(sku(themeId))) return show(themeId);
    const shown=G.Shop.offerPrice(sku(themeId));
    if(!shown)return;
    G.UI.modal({
      title: '탐정의 기록', cls: 'shop',
      html: `<p>사건을 따라가며 탐정이 적어 둔 일지입니다. 어디까지 했는지 까먹었을 때 펼쳐 보세요.</p>
        <p class="shop-note">이 사건의 조사 기록을 계속 볼 수 있어요. 풀지 않은 관문의 답은 없어요.</p>`,
      actions: [{ label: '닫기', quiet: true }, { label: G.UI.esc(shown)+' 결제', primary: true, onClick: () => G.Shop.buy(sku(themeId), (ok) => { if (ok) show(themeId); },shown) }],
    });
  }

  return { open, show, build };
})();

// ---------- 수첩 그리기: 손가락·마우스로 선, 빨간 펜, 지우개, 모두 지우기. 테마마다 그림 하나를 자동 저장 ----------
// 그림판은 고정 크기(800×1000)로 그리고 화면에는 맞춰 줄여 보여 준다(화면 크기가 바뀌어도 비율이 그대로).
G.Sketch = (() => {
  const $ = (id) => document.getElementById(id);
  let cv, ctx, theme = null, color = '#2b2620', erase = false, last = null, down = false, dirty = false, saveT = null, armT = null;

  function setup() {
    cv = $('sketch');
    if (!cv) return;
    ctx = cv.getContext('2d');
    const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * cv.width, y: ((e.clientY - r.top) / r.height) * cv.height }; };
    const pen = () => {
      ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
      ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = erase ? 34 : 4; ctx.lineCap = ctx.lineJoin = 'round';
    };
    cv.addEventListener('pointerdown', (e) => {
      e.preventDefault(); down = true; last = pt(e);
      try { cv.setPointerCapture(e.pointerId); } catch (_) { /* 이미 놓음 */ }
      pen(); ctx.beginPath(); ctx.arc(last.x, last.y, ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fill(); dirty = true;
    });
    cv.addEventListener('pointermove', (e) => { if (!down) return; const p = pt(e); pen(); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; dirty = true; });
    const end = () => { if (!down) return; down = false; clearTimeout(saveT); saveT = setTimeout(store, 300); };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    document.querySelectorAll('[data-sk]').forEach((b) => { b.onclick = () => tool(b.dataset.sk, b); });
  }
  function tool(k, b) {
    if (k === 'clear') {
      // 실수로 지우지 않게 두 번 눌러야 지운다
      if (!b.classList.contains('arm')) {
        b.classList.add('arm'); b.textContent = '한 번 더 누르면 지움';
        clearTimeout(armT); armT = setTimeout(() => { b.classList.remove('arm'); b.textContent = '모두 지우기'; }, 2500);
        return;
      }
      b.classList.remove('arm'); b.textContent = '모두 지우기';
      ctx.clearRect(0, 0, cv.width, cv.height); dirty = true; store();
      return;
    }
    erase = k === 'erase';
    if (!erase) color = k === 'red' ? '#c0392b' : '#2b2620';
    document.querySelectorAll('[data-sk]').forEach((x) => { if (x.dataset.sk !== 'clear') x.classList.toggle('on', x === b); });
  }
  function load(themeId) {
    if (!cv || (theme === themeId && !dirty)) return;
    if (theme && theme !== themeId) store();
    theme = themeId; dirty = false;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, cv.width, cv.height);
    const url = G.Save.loadDrawing(themeId, 'note', 'sketch');
    if (url) { const img = new Image(); img.onload = () => { ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(img, 0, 0, cv.width, cv.height); }; img.src = url; }
  }
  function store() {
    if (!cv || !theme || !dirty) return;
    dirty = false;
    // 아무것도 없으면 저장도 지운다
    const px = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let any = false;
    for (let i = 3; i < px.length; i += 32) if (px[i]) { any = true; break; }
    G.Save.saveDrawing(theme, 'note', 'sketch', any ? cv.toDataURL('image/png') : null);
  }
  return { setup, load, store };
})();

// ---------- 펜 ----------
G.Pen = (() => {
  const $ = (id) => document.getElementById(id);
  let cv, ctx, layer = 'scene', color = '#ff5a5a', size = 3, erase = false, last = null, down = false;

  function setup() {
    cv = $('pad'); ctx = cv.getContext('2d');
    cv.addEventListener('pointerdown', (e) => { down = true; last = pt(e); cv.setPointerCapture(e.pointerId); dot(last); });
    cv.addEventListener('pointermove', (e) => { if (!down) return; const p = pt(e); line(last, p); last = p; });
    const end = () => { if (down) { down = false; store(); } };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    window.addEventListener('resize', () => { if (!cv.hidden) { store(); size_(); restore(); } });
    document.querySelectorAll('#pen-bar [data-color]').forEach((b) => b.onclick = () => {
      color = b.dataset.color; erase = false; mark('[data-color]', b); $('pen-bar').querySelector('[data-pen=erase]').classList.remove('on');
    });
    document.querySelectorAll('#pen-bar [data-size]').forEach((b) => b.onclick = () => { size = +b.dataset.size; mark('[data-size]', b); });
    document.querySelectorAll('#pen-bar [data-pen]').forEach((b) => b.onclick = () => action(b.dataset.pen, b));
  }

  function mark(sel, b) { document.querySelectorAll('#pen-bar ' + sel).forEach((x) => x.classList.toggle('on', x === b)); }
  function pt(e) { return { x: e.clientX, y: e.clientY }; }

  function stroke() {
    ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    ctx.strokeStyle = ctx.fillStyle = layer === 'paper' && color === '#ffd84a' ? '#c98a00' : color;
    ctx.lineWidth = erase ? size * 5 : size;
    ctx.lineCap = ctx.lineJoin = 'round';
  }
  function dot(p) { stroke(); ctx.beginPath(); ctx.arc(p.x, p.y, ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fill(); }
  function line(a, b) { stroke(); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }

  function size_() {
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function key() { const c = G.Play.cur; return c ? [c.themeId, c.n] : null; }
  function store() { const k = key(); if (k) G.Save.saveDrawing(k[0], k[1], layer, cv.toDataURL('image/png')); }
  function restore() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const k = key(); if (!k) return;
    const url = G.Save.loadDrawing(k[0], k[1], layer);
    if (url) { const img = new Image(); img.onload = () => { ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(img, 0, 0, innerWidth, innerHeight); }; img.src = url; }
  }

  function action(a, b) {
    if (a === 'erase') { erase = !erase; b.classList.toggle('on', erase); }
    else if (a === 'clear') { ctx.clearRect(0, 0, innerWidth, innerHeight); const k = key(); if (k) G.Save.saveDrawing(k[0], k[1], layer, null); }
    else if (a === 'paper') {
      store(); layer = layer === 'paper' ? 'scene' : 'paper';
      cv.classList.toggle('paper', layer === 'paper');
      b.textContent = layer === 'paper' ? '화면 위에 쓰기' : '연습장';
      restore();
    } else if (a === 'done') hide();
  }

  function show() {
    if (!G.Play.cur) return;
    cv.hidden = false; $('pen-bar').hidden = false;
    G.Input.clear(); size_(); restore();
  }
  function hide() {
    if (cv.hidden) return;
    store(); cv.hidden = true; $('pen-bar').hidden = true;
    if (layer === 'paper') { layer = 'scene'; cv.classList.remove('paper'); $('pen-bar').querySelector('[data-pen=paper]').textContent = '연습장'; }
  }
  const toggle = () => (cv.hidden ? show() : hide());

  return { setup, show, hide, toggle, get open() { return !cv.hidden; } };
})();
