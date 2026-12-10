// 단서 카드(2026-12-09 시범: 노란 방): 핵심 단서 원문을 카드로 모아 가방에 넣고, 답을 넣는 화면에서 바로 꺼내 본다.
// 답을 맞히면 그 답에 쓰인 카드가 가운데로 모여 맞붙고 "여긴 이런 거였다" 한 줄이 뜬다.
//
// 방 데이터: cards: [{ id, title, text, at: '<소품 id>', act?: '<행동 이름>', use?: '<물건 id>', if?: '<조건>', item?: '<물건 id>' }]
//   at 만 있으면 그 소품을 조사할 때(if 가 있으면 그 조건일 때), act 가 있으면 그 행동을 할 때, use 면 그 물건을 손에 들고 그 소품에 쓸 때,
//   item 이면 그 물건을 얻을 때 들어온다.
// 자물쇠: lock.cards: ['카드 id', …](답에 쓰인 카드, 다른 방 카드도 된다), lock.aha: '한두 문장 풀이'
// 모은 카드는 테마 저장(save.themes[id].cards)에 원문째 남는다(다른 방에 가도 그대로 보인다).
window.G = window.G || {};

G.Cards = (() => {
  const esc = (s) => (G.UI && G.UI.esc ? G.UI.esc(s) : String(s));
  // 태그는 떼고 줄바꿈은 살린다(시간표·명단 같은 표 모양 카드)
  const plain = (h) => String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/[ \t\f\v]+/g, ' ').replace(/ *\n */g, '\n').trim();
  const box = (themeId) => { const t = G.Save.theme(themeId); return (t.cards = t.cards || []); };
  let pending = [], pendTimer = null;

  // 테마의 모든 방 데이터에서 카드 정의 찾기(아직 못 모은 카드도 보여 줄 때: 답 맞힌 뒤 맞붙기)
  function defOf(themeId, id) {
    const got = box(themeId).find((c) => c.id === id);
    if (got) return got;
    const rooms = (G.ROOMS && G.ROOMS[themeId]) || {};
    for (const [n, r] of Object.entries(rooms)) {
      const c = (r.cards || []).find((x) => x.id === id);
      if (c) return { id: c.id, title: c.title, text: plain(c.text), n: +n, place: r.place || r.title || '' };
    }
    return null;
  }

  function add(cur, c) {
    const list = box(cur.themeId);
    if (list.some((x) => x.id === c.id)) return false;
    const rec = { id: c.id, title: c.title, text: plain(c.text), n: cur.n, place: cur.stage.place || cur.stage.title || '', at: Date.now() };
    list.push(rec);
    G.Save.persist();
    pending.push(rec);
    clearTimeout(pendTimer);
    pendTimer = setTimeout(flushToast, 500);   // 조사 창이 받아 가지 않았으면(물건 얻기 등) 알림으로
    const b = document.querySelector('[data-tool=bag]') || document.getElementById('btn-bag');
    if (b) { b.classList.remove('blink'); void b.offsetWidth; b.classList.add('blink'); setTimeout(() => b.classList.remove('blink'), 2600); }
    return true;
  }
  function flushToast() {
    if (!pending.length) return;
    const t = pending.map((c) => `<b>${esc(c.title)}</b>`).join(', ');
    pending = [];
    if (G.UI && G.UI.toast) G.UI.toast(`단서 카드를 가방에 넣었다: ${t}`, 3200);
  }
  // 조사 창에 붙일 "카드를 넣었다" 줄(받아 가면 알림은 띄우지 않는다)
  function takeHtml() {
    if (!pending.length) return '';
    clearTimeout(pendTimer);
    const h = pending.map((c) => `<div class="card-got"><i></i><span>단서 카드</span><b>${esc(c.title)}</b></div>`).join('');
    pending = [];
    if (G.Sound) G.Sound.play('page');
    return h;
  }

  const cardsHere = (cur) => (cur && cur.metric && cur.stage.cards) || [];
  // 소품을 조사했을 때
  function seen(cur, p, cond) {
    cardsHere(cur).forEach((c) => { if (c.at === p._id && !c.act && !c.item && !c.use && (!c.if || cond(c.if))) add(cur, c); });
  }
  // 소품의 행동을 했을 때
  function acted(cur, p, a) {
    cardsHere(cur).forEach((c) => { if (c.at === p._id && c.act && c.act === a.label) add(cur, c); });
  }
  // 손에 든 물건을 소품에 썼을 때(방 데이터: at + use: '<물건 id>')
  function used(cur, p, itemId) {
    cardsHere(cur).forEach((c) => { if (c.at === p._id && c.use === itemId) add(cur, c); });
  }
  // 공간에 들어올 때: 이미 가방에 있는 물건(시작 물건·앞 공간에서 얻은 것)의 카드를 넣는다
  function owned(cur) {
    const inv = (cur && cur.st && cur.st.inv) || [];
    cardsHere(cur).forEach((c) => { if (c.item && inv.includes(c.item)) add(cur, c); });
  }
  // 물건을 얻었을 때
  function got(cur, id) {
    cardsHere(cur).forEach((c) => { if (c.item === id) add(cur, c); });
  }

  const cardHtml = (c, cls = '') => `<div class="clue-card${cls}" data-card="${esc(c.id)}"><b>${esc(c.title)}</b><p>${esc(c.text)}</p><small>${c.n ? `${c.n}. ` : ''}${esc(c.place || '')}</small></div>`;

  // 모은 카드: 지금 방 것 먼저, 그다음 최근 것부터
  function ordered(themeId, n) {
    const list = box(themeId).slice();
    return list.sort((a, b) => ((b.n === n) - (a.n === n)) || (b.at || 0) - (a.at || 0));
  }

  // 가방: 단서 카드 칸
  function bagHtml(themeId, n) {
    const list = ordered(themeId, n);
    if (!list.length) return '<div class="bag-cards-head">단서 카드</div><div class="bag-empty">핵심 단서를 보면 여기에 카드로 들어온다.</div>';
    return `<div class="bag-cards-head">단서 카드 <em>${list.length}</em></div><div class="bag-cards">${list.map((c) => `<button class="card-mini" data-card="${esc(c.id)}"><b>${esc(c.title)}</b><small>${c.n ? `${c.n}. ` : ''}${esc(c.place || '')}</small></button>`).join('')}</div>`;
  }
  function detail(themeId, id, back) {
    const c = defOf(themeId, id);
    if (!c) return;
    G.UI.modal({ title: '단서 카드', html: cardHtml(c, ' big'), actions: [{ label: '가방으로', primary: true, onClick: back }] });
  }

  // 답 넣는 화면: "단서 카드 꺼내기"를 누르면 화면 위쪽(돋보기 그림 자리)에 카드 띠가 펼쳐진다.
  // 아래 자물쇠 창은 그대로 보여 넣던 칸을 보며 카드를 옆으로 넘겨 볼 수 있다. 다시 누르거나 창을 닫으면 접힌다.
  function stripHtml(themeId, n) {
    const list = ordered(themeId, n);
    if (!list.length) return '';
    return `<div class="lock-cards"><button class="lock-cards-tab" type="button">단서 카드 꺼내기 <em>${list.length}</em></button><template class="lock-cards-src">${list.map((c) => cardHtml(c)).join('')}</template></div>`;
  }
  function popEl() {
    let pop = document.getElementById('lock-cards-pop');
    if (!pop) { pop = document.createElement('div'); pop.id = 'lock-cards-pop'; pop.hidden = true; document.body.appendChild(pop); }
    return pop;
  }
  function bindStrip(body) {
    const tab = body.querySelector('.lock-cards-tab'), src = body.querySelector('.lock-cards-src');
    if (!tab || !src) return;
    const pop = popEl();
    pop.innerHTML = `<div class="lcp-row">${src.innerHTML}</div><button class="lcp-close" type="button" aria-label="카드 접기">접기</button>`;
    pop.hidden = true;
    const row = pop.querySelector('.lcp-row');
    const set = (on) => { pop.hidden = !on; tab.classList.toggle('on', on); tab.firstChild.textContent = on ? '단서 카드 넣기 ' : '단서 카드 꺼내기 '; if (on) row.scrollLeft = 0; };
    tab.onclick = () => set(pop.hidden);
    pop.querySelector('.lcp-close').onclick = () => set(false);
    row.querySelectorAll('.clue-card').forEach((el) => { el.onclick = () => { row.querySelectorAll('.clue-card.pick').forEach((x) => { if (x !== el) x.classList.remove('pick'); }); el.classList.toggle('pick'); }; });
  }
  function closeStrip() { const pop = document.getElementById('lock-cards-pop'); if (pop) { pop.hidden = true; pop.innerHTML = ''; } }

  // 답을 맞힌 뒤: 쓰인 카드가 양옆에서 모여 겹치고, "여긴 이런 거였다" 한 줄. 누르면 done().
  function reveal(themeId, L, done) {
    closeStrip();
    const ids = (L.cards || []).filter(Boolean);
    const cs = ids.map((id) => defOf(themeId, id)).filter(Boolean);
    if (!cs.length && !L.aha) return done();
    let el = document.getElementById('card-reveal');
    if (!el) { el = document.createElement('div'); el.id = 'card-reveal'; document.body.appendChild(el); }
    const k = cs.length, mid = (k - 1) / 2;
    el.innerHTML = `<div class="cr-stack" style="--n:${k}">${cs.map((c, i) => `<div class="cr-card" style="--k:${i};--i:${i - mid};--s:${i % 2 ? 1 : -1}">${cardHtml(c)}</div>`).join('')}</div>`
      + `${L.aha ? `<div class="cr-aha"><small>여긴 이런 거였다</small><p>${esc(L.aha)}</p></div>` : ''}<div class="cr-tap">누르면 계속</div>`;
    if (G.UI && G.UI.glue) G.UI.glue(el);
    el.hidden = false;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    if (G.Sound) setTimeout(() => G.Sound.play('page'), 380);
    let over = false;
    const end = () => { if (over) return; over = true; el.classList.remove('show'); el.classList.add('hide'); setTimeout(() => { el.hidden = true; el.classList.remove('hide'); el.innerHTML = ''; done(); }, 260); };
    setTimeout(() => { el.onclick = end; }, 700);   // 맞붙는 동안은 넘기지 않는다
  }

  return { seen, acted, used, got, owned, takeHtml, bagHtml, detail, stripHtml, bindStrip, closeStrip, reveal, defOf, list: box };
})();
