// 화면 전환(처음 → 서재 → 방), 공용 창(UI), 방 진행(Play).
// 사건 파일 화면은 없앴다(2026-12-02): 공간 지도는 게임 안 지도 단추, 지나온 기록(이야기 조각)은 서재의 책 넘겨 보기,
// 작품 정보는 마지막 장·사건 기록 카드. 게임에서 나가면 책이 덮이며 서재로 돌아간다.
// 방은 두 종류다: 실제 치수 방(G.ROOMS, space.js)과 칸 좌표 연습 사건(G.STAGES, room.js).
window.G = window.G || {};

// ---------- 공용 창 ----------
G.UI = (() => {
  const $ = (id) => document.getElementById(id);
  let onClose = null, onBack = null;
  const eng = () => (G.Play && G.Play.engine) || G.R3D;

  // 한 줄에 들어가는 짧은 문장은 한 덩어리로 둔다. 긴 문장은 CSS에서 어절로 줄을 바꾼다.
  function glue(root) {
    if(!root?.querySelectorAll)return;
    const prose='#insp-body,p,.say,.pcap,.cap,.paper,.lines,.return-place,blockquote';
    const list=[...root.querySelectorAll(prose)];
    if(root.matches?.(prose))list.push(root);
    for(const el of list){
      if(el.closest('button,pre,code,.lock-row,.fw-work,svg')||el.childElementCount)continue;
      const text=el.textContent;
      if(/[\r\n\t]/.test(text)||el.matches(".paper,.lines"))continue;
      if(!/[가-힣]/.test(text))continue;
      const parts=G.Typeset.sentences(text);
      if(parts.length===1)continue;
      const frag=document.createDocumentFragment();
      for(let i=0;i<parts.length;i+=3){
        const phrase=parts[i]+(parts[i+1]||'');
        if(phrase){
          const span=document.createElement('span');
          span.className='ko-sentence';span.textContent=phrase;frag.append(span);
        }
        if(parts[i+2])frag.append(parts[i+2]);
      }
      el.replaceChildren(frag);
    }
    G.Typeset?.apply(root);
  }

  // ---------- 조사 기록 넘기기 ----------
  // 같은 물건의 조사 기록 창(focus)은 한 권의 수첩처럼 장을 넘긴다. 첫 장은 그 물건의 조사 글,
  // 그다음 장부터는 행동 버튼을 누를 때마다 나온 결과(say). 버튼을 누르면 창과 버튼 줄은 그대로 두고
  // 위쪽 기록만 책장 소리와 함께 스르륵 넘어간다. 좌우로 밀거나 아래 ‹ › 로 앞뒤 장을 본다.
  // 다른 물건 창이 열리면 새 수첩이 된다.
  let book = null;      // { focus, pages: [html], at }
  let turning = null;   // 버튼을 누른 그 순간의 수첩 주인. 그 버튼이 같은 물건 창을 다시 열면 장을 넘긴다
  let stash = null;     // 자물쇠 창처럼 같은 물건(_id)에 딸린 창이 열린 동안 맡겨 둔 그 물건의 수첩. 풀고 돌아오면 이어서 넘긴다
  let turningH = 0;     // 그때의 수첩 높이. 넘기는 동안 수첩이 줄어들지 않게(글이 짧은 장이어도 크기 그대로)
  // Keep the page steady while turning, but let its height follow the new
  // available column when the device rotates in the middle of a conversation.
  let heldHeight = 0;
  const hold = (h) => {
    heldHeight = h ? Math.max(heldHeight,h) : 0;
    $('modal').querySelector('.modal-box').style.minHeight = h ? 'min('+heldHeight+'px,var(--record-cap,100vh))' : '';
  };
  const MAX_PAGES = 12;
  function pager() {
    let pg = $('modal-pager');
    if (!pg) {
      pg = document.createElement('div');
      pg.id = 'modal-pager'; pg.className = 'modal-pager';
      pg.innerHTML = '<button type="button" class="pg-prev" aria-label="앞 장">‹</button><span class="pg-at"></span><button type="button" class="pg-next" aria-label="다음 장">›</button>';
      $('modal-actions').before(pg);
      pg.querySelector('.pg-prev').onclick = () => flip(-1);
      pg.querySelector('.pg-next').onclick = () => flip(1);
      // 기록 칸을 좌우로 밀어 넘기기(세로로 미는 것은 글 스크롤)
      let sx = 0, sy = 0, on = false;
      const body = $('modal-body');
      body.addEventListener('pointerdown', (e) => { on = !!book && book.pages.length > 1 && !e.target.closest?.('.ko-strip'); sx = e.clientX; sy = e.clientY; });
      body.addEventListener('pointerup', (e) => {
        if (!on) return; on = false;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) flip(dx < 0 ? 1 : -1);
      });
      body.addEventListener('pointercancel', () => { on = false; });
    }
    const n = book ? book.pages.length : 0;
    pg.hidden = n < 2;
    if (n >= 2) {
      pg.querySelector('.pg-at').textContent = `${book.at + 1} / ${n}`;
      pg.querySelector('.pg-prev').disabled = book.at === 0;
      pg.querySelector('.pg-next').disabled = book.at === n - 1;
    }
  }
  function paint() {
    const body = $('modal-body');
    body.innerHTML = book.pages[book.at] || '';
    glue(body);
    body.scrollTop = 0;
    pager();
  }
  // 장 넘기기. dir 1: 다음 장(지금 장이 왼쪽으로 넘어가며 다음 장이 드러난다), -1: 앞 장(앞 장이 왼쪽에서 덮어 온다)
  function flip(dir, to) {
    if (!book) return;
    const next = to != null ? to : book.at + dir;
    if (next < 0 || next >= book.pages.length || next === book.at) return;
    const body = $('modal-body'), boxEl = body.parentElement;
    hold(boxEl.offsetHeight);
    const leaf = document.createElement('div');
    leaf.className = 'modal-body page-leaf ' + (dir > 0 ? 'fwd' : 'back');
    Object.assign(leaf.style, { top: body.offsetTop + 'px', left: body.offsetLeft + 'px', width: body.offsetWidth + 'px', height: body.offsetHeight + 'px' });
    if (dir > 0) { leaf.innerHTML = body.innerHTML; boxEl.appendChild(leaf); leaf.scrollTop = body.scrollTop; book.at = next; paint(); }
    else { book.at = next; leaf.innerHTML = book.pages[next] || ''; glue(leaf); boxEl.appendChild(leaf); pager(); }
    const done = () => { window.removeEventListener('resize',done); if (!leaf.isConnected) return; leaf.remove(); if (dir < 0 && book) paint(); };
    window.addEventListener('resize',done,{once:true});
    leaf.addEventListener('animationend', done);
    setTimeout(done, 700);
    if (G.Sound) G.Sound.play('page');
  }

  function modal({ title, html, say, actions = [], after, close, back, focus, cls, desk }) {
    if(G.Experience?.asking())return;
    G.Lesson?.detach?.();
    G.Hands?.detach?.();
    liftVeil();
    if (focus || cls === 'print-lab' || html?.includes?.('hon-result') || html?.includes?.('fw-work')) { clearTimeout(toastTimer); $('toast').hidden=true; }
    if (onClose) { const f = onClose; onClose = null; f(); }
    G.Inspect?.clearPreview?.();
    eng().unfocus();
    $('modal').className = 'modal' + (focus ? ' observe' : '') + (cls ? ' ' + cls : '');
    $('modal-title').textContent = title || '';
    document.querySelectorAll('#modal .modal-head .stamp').forEach((s) => s.remove());   // 앞 창의 "단서" 도장을 지운다
    document.querySelectorAll('#modal .page-leaf').forEach((s) => s.remove());
    // 조사 기록 수첩: 같은 물건이면 이어 쓰고(첫 장은 새 조사 글로), 행동 결과(say)는 새 장으로
    let turnNow = false;
    if (focus) {
      let same = book && book.focus === focus, back = false;
      const nowH = $('modal').hidden ? 0 : $('modal').querySelector('.modal-box').offsetHeight;
      if (!same && stash && stash.focus === focus) { book = stash; stash = null; same = back = true; }   // 자물쇠를 풀고 그 물건으로 돌아옴
      else if (!same && book && book.focus && focus._id && book.focus._id === focus._id) { stash = book; book = null; }   // 그 물건의 자물쇠 창이 열림
      if (!same) book = { focus, pages: [html || ''], at: 0 };
      else book.pages[0] = html || '';
      if (say) {
        if (same && turning === focus) turnNow = true;   // 버튼으로 이어진 결과: 넘기는 모습으로
        if (back) { turnNow = true; turningH = nowH; }   // 자물쇠 창이 넘어가며 푼 결과가 나온다
        book.pages.push(say);
        if (book.pages.length > MAX_PAGES) book.pages.splice(1, book.pages.length - MAX_PAGES);
        if (!turnNow) book.at = book.pages.length - 1;
      } else book.at = 0;
      hold(turnNow ? turningH : 0);
      if (!turnNow) paint(); else pager();   // 넘길 때는 쪽수 줄만 먼저(창 크기를 재기 전에 자리를 잡게)
    } else {
      book = null;
      hold(0);
      $('modal-body').innerHTML = (say || '') + (html || '');
      glue($('modal-body'));
      $('modal-body').scrollTop = 0;
      pager();
    }
    const box = $('modal-actions');
    box.innerHTML = '';
    actions.forEach((a) => {
      const b = document.createElement('button');
      b.className = 'btn' + (a.primary ? ' primary' : '') + (a.quiet ? ' quiet' : '');
      b.innerHTML = a.label;
      b.onclick = () => {
        turning = book && book.focus;
        turningH = turning ? $('modal').querySelector('.modal-box').offsetHeight : 0;
        try { if (!a.keep) hide(); if (a.onClick) a.onClick(); } finally { turning = null; }
      };
      box.appendChild(b);
    });
    onClose = close || null;
    onBack = back || null;
    if(focus)G.Hands?.attach?.(focus,desk);
    $('modal').hidden = false;
    // A hidden scrollport ignores scrollTop in WebViews. Start a fresh
    // sheet at its heading, before any caller restores a saved position.
    // While turning a page, flip() still needs the outgoing page's offset.
    if (!turnNow) $('modal-body').scrollTop = 0;
    box.scrollTop = 0;
    // 조사 기록 창에 버튼이 많아 다 안 들어가면(버튼 줄이 넘치거나 창이 넘침) body.obs-tall:
    // 버튼 줄 높이 제한을 풀고 창을 키운다(세로 화면은 위쪽 돋보기 원을 접는다). style.css 참고
    const roomy = $('modal').querySelector('.modal-box');
    document.body.classList.toggle('obs-tall', !!focus && (box.scrollHeight > box.clientHeight + 1 || roomy.scrollHeight > roomy.clientHeight + 1));
    if (turnNow) flip(1, book.pages.length - 1);
    G.Input.clear();
    if (focus) {
      const scene=eng();
      if (scene===G.Space&&scene.observationActive?.()&&G.Inspect?.preview) {
        // A puzzle occupies the entire sheet. Never render a hidden lens.
        if (!desk&&!$('modal').classList.contains('lockbox')) G.Inspect.preview(focus);
      } else scene.focus(focus);
    }
    if (after) after($('modal-body'));
  }

  function dismiss(){if(G.Experience?.asking()||G.Lesson?.fold?.()||G.Hands?.fold?.())return; const back=onBack; hide(); if(back)back()}
  function hide() {
    G.Lesson?.detach?.();
    G.Hands?.detach?.();
    onBack=null;
    $('modal').hidden = true;
    $('modal').className = 'modal';
    document.body.classList.remove('obs-tall');
    // 사용자가 창을 닫으면 그 수첩도 덮는다(다음에 열면 첫 장부터). 버튼으로 이어지는 중(turning)이면 그대로
    if (!turning) { book = null; stash = null; }
    G.Inspect?.clearPreview?.();
    eng().unfocus();
    if (onClose) { const f = onClose; onClose = null; f(); }
  }

  const isOpen = () => !!G.Experience?.asking() || !$('modal').hidden;
  const blocking = () => isOpen() || !$('memo').hidden || !$('pad').hidden || (G.Inspect && G.Inspect.open) || ($('chapter-card') && !$('chapter-card').hidden);

  let toastTimer = null, toastAt = 0;
  function toast(msg, ms = 2400) {
    const t = $('toast');
    t.innerHTML = msg; t.hidden = false; toastAt = performance.now();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, ms);
    placeToast(); requestAnimationFrame(placeToast);
  }
  // 수첩(창)이 떠 있으면 안내가 수첩과 겹치지 않게 수첩 바로 위에 띄운다(2026-12-11). 위가 좁으면 화면 맨 위로.
  function placeToast() {
    const t = $('toast'), m = $('modal');
    if (!t || t.hidden) return;
    const box = m && !m.hidden && m.querySelector('.modal-box');
    if (!box) { t.style.top = t.style.bottom = ''; return; }
    const r = box.getBoundingClientRect(), h = t.offsetHeight;
    const safe = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat')) || 0;
    const top = Math.max(safe + 8, r.top - 10 - h);
    t.style.bottom = 'auto'; t.style.top = top + 'px';
  }
  { const m = $('modal'); if (m) new MutationObserver(() => requestAnimationFrame(placeToast)).observe(m, { attributes: true, attributeFilter: ['hidden', 'class'] }); }
  window.addEventListener('resize', () => requestAnimationFrame(placeToast));
  // 안내는 화면 어디든 한 번 누르면 사라진다(누른 동작은 그대로 게임에 간다)
  document.addEventListener('pointerdown', () => {
    const t = $('toast');
    if (t && !t.hidden && performance.now() - toastAt > 300) { t.hidden = true; clearTimeout(toastTimer); }
  }, true);

  // 수첩 줄 맞추기: 글줄이 언제나 종이 줄 위에 오게, 글이 아닌 덩어리(표·쪽지·버튼 줄) 다음 것의 위 여백을
  // 줄 간격의 배수가 되게 늘린다. 글이 바뀌거나 창 폭이 바뀌면 다시 맞춘다.
  function ruled(body) {
    let queued = false;
    const snap = () => {
      queued = false;
      if (!body.offsetParent) return;
      // 설정 화면은 종이 줄이 없는 묶음 칸이라 맞추지 않는다(앞 창이 남긴 여백만 지운다)
      if (body.closest('.modal.settings,.modal.return-case,.modal.taste-result')) { for (const c of body.children) c.style.marginTop = ''; return; }
      const cs = getComputedStyle(body), rule = parseFloat(cs.lineHeight), pad = parseFloat(cs.paddingTop) || 0;
      if (!(rule > 4)) return;
      for (const c of body.children) {
        c.style.marginTop = '';
        const m = parseFloat(getComputedStyle(c).marginTop) || 0;
        const off = (((c.offsetTop - pad) % rule) + rule) % rule;
        if (off > 0.5 && rule - off > 0.5) c.style.marginTop = `${m + rule - off}px`;
      }
    };
    const later = () => { if (!queued) { queued = true; requestAnimationFrame(snap); } };
    new MutationObserver(later).observe(body, { childList: true, subtree: true, characterData: true });
    if (window.ResizeObserver) new ResizeObserver(later).observe(body);
    body.addEventListener('load', later, true);   // 썸네일 그림이 늦게 들어와 높이가 바뀔 때
    return later;
  }
  ['modal-body', 'insp-body'].forEach((id) => { const b = $(id); if (b) ruled(b); });

  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  // 받침에 맞는 조사: josa('본') → '을', josa('힌트 3', '은', '는') → '은'. 태그·끝의 괄호 풀이·닫는 괄호·따옴표는 떼고 본다.
  // 숫자는 읽는 소리로(영·일·삼·육·칠·팔은 받침 있음). '으로/로'는 ㄹ 받침도 '로'. 한글·숫자가 아니면 "을(를)"처럼 둘 다.
  const NUM_BAT = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0], NUM_RIEUL = [0, 1, 0, 0, 0, 0, 0, 1, 1, 0];
  function josa(w, a = '을', b = '를') {
    let s = String(w == null ? '' : w).replace(/<[^>]*>/g, '').trim();
    while (/\s*\([^()]*\)$/.test(s)) s = s.replace(/\s*\([^()]*\)$/, '');
    s = s.replace(/[\s〉》』」’”'")\]]+$/, '');
    const c = s.charCodeAt(s.length - 1), ro = a === '으로';
    if (c >= 0xac00 && c <= 0xd7a3) { const j = (c - 0xac00) % 28; return j && !(ro && j === 8) ? a : b; }
    if (c >= 48 && c <= 57) return NUM_BAT[c - 48] && !(ro && NUM_RIEUL[c - 48]) ? a : b;
    return `${a}(${b})`;
  }

  // 그림책 → 방 사이의 어두운 덮개(storybook.js 가 씌움, #warp-veil.dark)를 걷는다. 화면이 바뀌거나 창이 뜰 때
  let veilT = 0;
  function liftVeil(ms = 0) {
    const v = $('warp-veil');
    if (!v || v.hidden || !v.classList.contains('dark')) return;
    clearTimeout(veilT);
    veilT = setTimeout(() => { v.classList.add('fade'); v.style.opacity = 0; setTimeout(() => { if (v.style.opacity === '0') { v.hidden = true; v.classList.remove('dark'); } }, 700); }, ms);
  }

  return { glue, modal, hide, dismiss, isOpen, blocking, toast, esc, josa, liftVeil };
})();

// ---------- 테마 공통 정보(원작 테마 + 연습 사건) ----------
G.Themes = (() => {
  const ACT4 = (n, len) => (n <= Math.ceil(len * 0.25) ? '기' : n <= Math.ceil(len * 0.55) ? '승' : n <= Math.ceil(len * 0.8) ? '전' : '결');
  function get(id) {
    const c = G.catalog(id);
    if (c) return c;
    const t = (G.THEMES || []).find((x) => x.id === id && !x.soon);
    if (!t) return null;
    return {
      id: t.id, title: t.title, original: '13동, 마지막 밤', author: '연습 사건', authorKo: '자체 이야기', year: 2026, country: 'kr', script: 'kr',
      diff: 2, icon: 'building', cover: { bg: '#232634', ink: '#e8e4da', accent: '#f2b544' }, legacy: true,
      era: '대정전의 밤, 13동 아파트', hook: t.desc, intro: t.intro, ending: t.ending,
      rooms: t.stages.map((s) => ({ n: s.n, act: ACT4(s.n, t.stages.length), title: s.title, diff: s.diff })),
    };
  }
  // 서재에 꽂히는 책: 원작 19편. 맨 처음 시안의 연습 사건(apartment13, 옛 2D 엔진)은 새 기능이 안 들어가 2026-12-07 서재에서 뺐다(조작 연습 〈첫 출근〉이 대신한다).
  const all = () => G.CATALOG.filter((t) => !t.tutorial);
  const roomData = (id, n) => (G.ROOMS[id] && G.ROOMS[id][n]) || (G.STAGES[id] && G.STAGES[id][n]) || null;
  // 장(스테이지) 묶음: themes/<테마>/index.js 의 G.themeStages. 없는 테마는 null(장 없이 방 하나씩 돈다).
  const stages = (id) => { const s = G.THEME_STAGES && G.THEME_STAGES[id]; return Array.isArray(s) && s.length ? s : null; };
  // 방 n 이 든 장의 번호(0부터), 없으면 -1
  const chapterOf = (id, n) => { const s = stages(id); return s ? s.findIndex((c) => (c.rooms || []).includes(n)) : -1; };
  // 지금 진행 중인 장(0부터): 저장해 둔 가장 먼 장과 마지막 공간의 장 중 큰 것. 시작 전이면 -1
  const chapterNow = (id) => {
    const save = G.Save.theme(id);
    return Math.max(typeof save.chapter === 'number' ? save.chapter : -1, save.at !== undefined ? chapterOf(id, save.at) : -1);
  };
  // 해결: 모든 공간을 열었다. solvedInfo 는 { at(해결 시각), by(도장에 찍힌 탐정 이름, 아직이면 '') } 또는 null.
  // 예전 저장(해결 기록 solved 가 없는)은 마지막으로 연 공간의 시각을 쓴다.
  const solved = (id) => { const t = get(id); if (!t || !t.rooms.length) return false; const s = G.Save.theme(id); return t.rooms.every((r) => s.cleared[r.n]); };
  const solvedInfo = (id) => {
    if (!solved(id)) return null;
    const s = G.Save.theme(id);
    const last = Math.max(0, ...Object.values(s.cleared).map((c) => (c && c.at) || 0));
    return { at: (s.solved && s.solved.at) || last || Date.now(), by: (s.solved && s.solved.by) || '' };
  };
  // 무료로 고른 미해결 사건은 세 편까지 유지한다.
  // 시험 중 방문 기록과 구판 books는 진행 데이터로만 남긴다. 판본마다 직접 확정한 목록만 사용.
  const TIER = 3;
  const order = () => all().map(t => t.id);
  const shelfKey = () => order().sort().join('|');
  const chosen = () => {
    const ids = G.Save.data.shelvesV2?.[shelfKey()];
    const valid = order();
    return Array.isArray(ids) ? [...new Set(ids.filter(id => valid.includes(id)))] : [];
  };
  const owned = id => !!G.Shop?.owns?.(id);
  const picksLeft = () => {
    const c = chosen();
    return Math.max(0, Math.min(TIER - c.filter(id=>!solved(id)).length, order().filter(id=>!c.includes(id) && !owned(id)).length));
  };
  const choose = ids => {
    const c = chosen(), valid = order();
    if(G.Experience?.asking())return false;
    if (!Array.isArray(ids) || !ids.length || (c.length ? ids.length > picksLeft() : ids.length !== picksLeft()) ||
        new Set(ids).size !== ids.length || ids.some(id => !valid.includes(id) || c.includes(id) || owned(id))) return false;
    const d = G.Save.data;
    d.shelvesV2 = d.shelvesV2 || {};
    d.shelvesV2[shelfKey()] = c.concat(ids);
    if(!c.length)G.Experience?.seal?.(shelfKey(),ids);
    G.Save.persist();
    return true;
  };
  const locked = id => !G.catalog(id)?.tutorial && !owned(id) && !chosen().includes(id);
  // 더 고르려면 해결해야 할 책들: 고른 책 가운데 아직 못 푼 것
  const needFor = () => chosen().filter((x) => !solved(x));
  return { get, all, roomData, stages, chapterOf, chapterNow, solved, solvedInfo, locked, needFor, chosen, picksLeft, choose };
})();

// ---------- 화면 ----------
G.Screens = (() => {
  const $ = (id) => document.getElementById(id);
  const ALIAS = { themes: 'library', stages: 'library', case: 'library', ending: 'library' };   // 예전 화면 이름은 서재로
  let themeId = null, current = 'intro';

  function show(name) {
    if (G.Menu) G.Menu.close();
    name = ALIAS[name] || name;
    const prev = current; current = name;
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === 'screen-' + name));
    if (G.Library3D) G.Library3D.screen(name);
    G.Input.clear();
    if (name !== 'play') { G.Room.stop(); G.Space.stop(); const pn = $('place-name'); if (pn) pn.hidden = true; document.body.classList.remove('view-fp'); }
    if (name === 'intro') G.Intro3D.start(); else G.Intro3D.stop();
    if (name !== 'avatar' && G.Customize) G.Customize.close();
    if (name === 'library') renderLibrary(prev);
    if (G.Music) G.Music.scene(name === 'play' ? themeId : name === 'intro' ? null : 'library');   // 서재 곡 ↔ 테마 곡(처음 화면은 문이 열릴 때 서재 곡을 튼다)
    G.UI.liftVeil(name === 'play' ? 120 : 0);   // 그림책 → 방 사이의 어두운 덮개는 다음 화면이 준비되어 바뀔 때 걷는다
  }

// 열쇠로 들어온 경우에만 제안한다. 플레이 중 서재로 나온 경우에는 띄우지 않는다.
  let returning = false;
  function lastCase() {
    const last = G.Save.data.last;
    const t = last && G.Themes.all().find(x => x.id === last.theme);
    if (!t || t.tutorial || G.Themes.locked(t.id) || G.Themes.solved(t.id)) return null;
    const save = G.Save.theme(t.id);
    const r = t.rooms.find(x => x.n === (save.at ?? last.stage));
    if (!r || !save.states?.[r.n]) return null;
    return {t, r, save};
  }

  function afterDoor() {
    const last = lastCase();
    returning = !!last;
    api.walkNext = !last;
    show('library');
    returning = false;
    if (!last) return;
    const {t, r, save} = last, esc = G.UI.esc;
    const done = t.rooms.filter(x => save.cleared[x.n]).length;
    const chapter=G.Themes.chapterOf(t.id,r.n);
    const book=esc(t.title)+(chapter>=0?' · 제'+(chapter+1)+'장':'');
    const state=save.states[r.n];
    // A partial entry belongs to the player. Never read a solution, a prop
    // name from an unopened lock, or the contents of the draft on this card.
    const hasDraft=Object.entries(state.locks||{}).some(([key,l])=>
      !state.flags?.[key+'_open']&&[l?.hand,l?.draft,l?.letters].some(a=>
        Array.isArray(a)&&a.some(x=>typeof x==='string'&&x.trim())));
    const info = '<div class="return-heading"><small>'+book+'</small><div class="return-place">'+
      esc(r.title)+'</div><div class="return-status">공간 '+t.rooms.length+'곳 중 '+done+
      '곳 해결'+(hasDraft?' <strong>작성 중인 답이 있어요</strong>':'')+'</div></div>';
    const clip=text=>{
      const plain=String(text||'').replace(/\s+/g,' ').trim();
      if(plain.length<=98)return esc(plain);
      const cut=plain.lastIndexOf(' ',96);
      return esc(cut>0?plain.slice(0,cut)+'…':plain);
    };
    const entries=(save.journal||[]).filter(e=>{
      if(!e?.name||!e.text||!e.k||!t.rooms.some(x=>x.n===e.n))return false;
      const parts=e.k.split(':');
      const id=parts.length>2?parts.slice(1,-1).join(':'):parts[1];
      const saved=save.states[e.n];
      return saved&&(!saved.seen||saved.seen[id]||saved.astra?.[id]?.seen);
    });
    const roomEntries=entries.filter(e=>e.n===r.n);
    // A newly entered room has no log yet. Keep the last actual observation
    // with its original location rather than resetting to the opening hook.
    const time=e=>Number(e?.updatedAt||e?.at)||0;
    const recent=(roomEntries.length?roomEntries:entries).reduce((last,e)=>time(e)>=time(last)?e:last,null);
    const block=(tag,text)=>'<p><small>'+tag+'</small><br>'+text+'</p>';
    const source=recent&&recent.n!==r.n?t.rooms.find(x=>x.n===recent.n):null;
    const label=source?'직전 기록 · '+esc(source.title):'마지막 조사';
    const recordTitle=recent?clip(recent.name):'';
    const update=recent?.updatedAt?String(recent.text).trim().split('\n').pop():recent?.text;
    const recap=recent?'<p class="return-last"><small>'+label+'</small><span class="return-source">'+
        recordTitle+'</span>'+clip(update)+'</p>':
      block('사건의 발단',clip(t.hook)||'물건에 다가가서 조사하면 기록이 남아요.');
    let button,extra;
    G.UI.modal({
      cls:'return-case',title:'여기서 이어갈까요?',
      html:info+recap+
        '<details hidden><summary>사건 요약 다시 보기</summary><div></div></details>',
      actions:[{label:'서재로',quiet:true},{label:'이어하기',primary:true,keep:true,onClick:()=>{
        if(button.disabled)return;
        G.UI.hide();G.Play.start(t.id,r.n);
      }}],
      after:body=>{
        button=$('modal-actions').querySelector('.primary');
        button.disabled=true;button.textContent='기록 확인 중…';
        extra=body.querySelector('details');
      }
    });
    G.loadRooms(t.id,()=>{
      if(!button?.isConnected||!G.UI.isOpen()||current!=='library')return;
      if(!G.Themes.roomData(t.id,r.n)||G.Themes.locked(t.id)){
        G.UI.hide();G.UI.toast('이 공간을 열 수 없어요. 서재에서 다시 선택해 주세요.');return;
      }
      button.disabled=false;button.textContent='이어하기';
      const facts = [];
      for (const room of t.rooms) {
        const st = save.states[room.n];
        if (!st) continue;
        const stage = G.Themes.roomData(t.id, room.n);
        if (!stage || (!st.deductions && !st.interview)) continue;
        const ctx = {themeId:t.id, n:room.n, st, metric:true, stage};
        for (const [key,,fact] of G.Inquiry.rules(ctx)) {
          if (st.deductions?.[key] && fact && G.Inquiry.canRead(ctx,key)) facts.push({n:room.n, fact});
        }
        const voice = G.caseData?.[t.id.slice(0,2) + '.' + room.n]?.voice;
        if (st.interview && voice?.[5]) facts.push({n:room.n,fact:voice[5]});
      }
      const fact = (facts.filter(x => x.n === r.n).pop() || facts.pop())?.fact;
      const detail=(recent&&t.hook?block('사건의 발단',clip(t.hook)):'')+
        (fact&&fact!==recent?.text?block('밝혀낸 사실',clip(fact)):'');
      if(detail){extra.querySelector('div').innerHTML=detail;extra.hidden=false;}
    });
  }


  // 이어하기 지점: 마지막으로 있던 공간(없으면 null)
  function resumeAt(t) {
    const save = G.Save.theme(t.id);
    const r = save.at !== undefined ? t.rooms.find((x) => x.n === save.at) : null;
    return r && (G.Themes.roomData(t.id, r.n) || (G.ROOM_INDEX[t.id] || []).includes(r.n)) ? r : null;
  }
  function stateLine(t) {
    const save = G.Save.theme(t.id);
    if (t.rooms.length && t.rooms.every((r) => save.cleared[r.n])) return '사건 해결';
    if (G.Themes.stages(t.id)) { const k = G.Themes.chapterNow(t.id); return k >= 0 ? `${k + 1}장 진행 중` : ''; }
    const i = save.at !== undefined ? t.rooms.findIndex((r) => r.n === save.at) : -1;
    return i >= 0 ? `${i + 1}번째 공간 진행 중` : '';
  }

  // ----- 서재: 3D 책장(js/library3d.js) -----
  // 처음 화면에서 "서재로 들어가기"로 오면 탐정이 걸어 들어오는 장면부터, 일반 진입은 책장과 의상실을 먼저 보여 준다.
  // 앞에 세울 책: 지금 테마 → 마지막으로 한 테마.
  function renderLibrary(prev) {
    if (!renderLibrary.indexed) { renderLibrary.indexed = true; G.loadAllRoomIndexes(() => {}); }
    const open = api.openNext; api.openNext = null;   // 처음 화면의 "이어하기": 그 책을 바로 펼친다
    const clear = api.clearNext; api.clearNext = null;   // 방금 해결한 사건: 책에서 튕겨 나오는 장면
    const close = api.closeNext; api.closeNext = null;   // 게임에서 나왔다: 펼친 책이 덮이며 둘러선다
    const walk = !returning && !open && !clear && !close && (api.walkNext || prev === 'intro');
    api.walkNext = false;
    const last = G.Save.data.last;
    const focus = [themeId, last?.theme].find(id => id && !G.Themes.locked(id)) || G.Themes.chosen()[0];
    G.Library3D.onPick = enter;
    const afterPractice=!!api.afterPractice; api.afterPractice=false;
    // 첫 연습을 끝내면 서재 안에서 곧장 고른다. 이후에는 선택권이 남아도 자동으로 목록을 띄우지 않는다.
    const firstChoice=!G.Themes.chosen().length && G.Themes.picksLeft()>0;
    const picked=api.browseTo; api.browseTo=null;
    const browse=!firstChoice && (afterPractice || !!picked || prev==='library' && G.Library3D.phase==='ring');
    G.Library3D.show({ walk, browse, fanOut:!!picked, focus: clear || close || open || picked || focus || null, open: !!open, clear, close });
    if(firstChoice && afterPractice)pickBooks();
  }
  // 책을 고르면(회오리 연출 뒤) 이어할 공간으로 바로 들어간다.
  // 이어할 곳: 마지막에 있던 공간 → 지금 도전할 공간. (다 푼 책은 서재에서 사건 기록 카드를 보여 주므로 여기로 오지 않는다)
  function enter(id) {
    const t = G.Themes.get(id);
    if (!t) return show('library');
    if (G.Themes.locked(id)) { G.UI.toast('아직 고르지 않은 책입니다. 서재에서 책을 고르세요.', 3000); return show('library'); }
    themeId = id;
    if (G.Music) G.Music.scene(id);   // 그림책을 펼칠 때부터 그 테마의 곡
    const go = () => {
      const r = resumeAt(t) || t.rooms.find((x) => ['current', 'demo'].includes(roomStatus(t, x))) || t.rooms.find((x) => roomStatus(t, x) === 'cleared');
      if (!r) { G.UI.toast('이 사건의 공간은 아직 만들고 있습니다.', 3200); return show('library'); }
      G.Play.start(id, r.n);
    };
    // 시작 그림책(인물·관계·그곳에서 벌어진 일)을 넘겨 보고 책 속으로 들어간다. 방은 그동안 불러 둔다.
    //  처음: 마지막 장의 "조사 시작". 중간에 나갔다 다시 오면: 그림책을 다시 넘겨 보고(건너뛰기 가능) "여기서부터 이어하기" 또는 "처음부터 다시하기".
    //  그림책이 아직 없는 테마는 중간일 때만 같은 두 갈래를 창으로 묻는다.
    const ready = new Promise((res) => (t.legacy ? res() : G.loadRooms(id, res)));
    const save = G.Save.theme(id);
    const begun = save.at !== undefined || Object.keys(save.cleared || {}).length > 0;
    const mark = () => { G.Save.theme(id).story = 1; try { G.Save.persist(); } catch (e) { /* 저장소 막힘 */ } };
    const after = (choice) => {
      if (choice === 'library') {   // 그림책에서 "서재로": 들어가지 않고 서재로(그 책이 앞에 오게)
        const v = $('warp-veil'); if (v && !v.hidden) { v.classList.add('fade'); v.style.opacity = 0; setTimeout(() => { if (v.style.opacity === '0') v.hidden = true; }, 700); }
        if (G.Music) G.Music.scene('library');
        return show('library');
      }
      if (choice === 'restart') G.Save.resetTheme(id);
      mark(); ready.then(go);
    };
    if (!G.Storybook) return ready.then(go);
    G.Storybook.has(id, (yes) => {
      if (yes) return G.Storybook.open(id, after, { resume: begun, veil: true });   // veil: 방이 준비될 때까지 어두운 덮개(서재가 비치지 않게)
      if (!begun) return after();
      G.UI.modal({
        title: t.title, html: '<p>지난번에 멈춘 곳에서 이어 갈까요, 처음부터 다시 할까요?</p>',
        actions: [{ label: '처음부터 다시하기', onClick: () => G.UI.modal({ title: '처음부터 다시하기', html: '<p>이 사건의 진행(가방·수첩·푼 공간)이 지워집니다.</p>',
          actions: [{ label: '그만두기', onClick: () => show('library') }, { label: '지우고 처음부터', primary: true, onClick: () => after('restart') }] }) },
        { label: '여기서부터 이어하기', primary: true, onClick: () => after('resume') }],
      });
    });
  }

  // ----- 공간 상태(지도) -----
  function roomStatus(t, r) {
    if (!G.Sampler.canEnter(t.id,r.n)) return 'locked';
    const save = G.Save.theme(t.id);
    const data = G.Themes.roomData(t.id, r.n);
    if (save.cleared[r.n]) return 'cleared';
    if (!data) return 'designed';
    if (data.demo) return 'demo';
    const idx = t.rooms.indexOf(r);
    const prevDone = idx === 0 || save.cleared[t.rooms[idx - 1].n];
    return prevDone || G.FREE ? 'current' : 'locked';   // 자유 탐색(시험): 만든 공간은 모두 열려 있다
  }

  // 새 방식 테마에서 공간마다 머문 시간의 합(플레이 화면에는 시간을 띄우지 않는다)
  function spent(t) {
    if (t.legacy) return 0;
    const sv = G.Save.theme(t.id);
    return Object.values(sv.states || {}).reduce((a, s) => a + ((s && s.elapsed) || 0), 0);
  }

  // The last open investigation is unique in a normal sequential playthrough.
  // Derive it from visits, never a recommendation or a newly unlocked destination.
  function mapReturn(t, save) {
    const here = G.Play.cur;
    if (G.FREE || here?.themeId !== t.id || !save.cleared[here.n]) return null;
    const open=t.rooms.filter(r => save.states[r.n] && roomStatus(t,r)==='current');
    return open.length===1 ? open[0] : null;
  }
  function mapHtml(t) {
    const save=G.Save.theme(t.id),esc=G.UI.esc,score=G.Honors.summary(t);
    const back=mapReturn(t,save);
    const jump=back? `<button type="button" class="map-return" data-room="${back.n}"><span>조사하던 곳으로</span><strong>${esc(back.title)}</strong></button>` : '';
    const head=`${jump}<div class="map-note">${G.Honors.level(t)}<span>현재 ${score.score}점 · 힌트 ${score.hints}개</span></div>`;
    const ch=G.Themes.stages(t.id);
    const groups=ch||[{rooms:t.rooms.map(r=>r.n)}];
    let count=0;
    const pages=groups.map((c,k)=>{
      const rows=t.rooms.filter(r=>c.rooms?.includes(r.n)).map(r=>mapRow(t,r)).join('');
      if(!rows)return '';
      count++;
      return `<section class="map-ch">${ch?`<h5>제${k+1}장 · ${esc(c.title||'')}</h5>`:''}<div class="map-path">${rows}</div></section>`;
    }).join('');
    if(!pages)return '';
    const left=groups.length-count;
    return `<div class="space-map map-atlas">${head}${pages}${left?`<div class="map-more">아직 열리지 않은 장 ${left}</div>`:''}</div>`;
  }
  // Door positions use the recorded measurements. Each plan has its own scale,
  // since physical adjacency between rooms is unknown. Label text stays in HTML.
  const DOOR = 0.9;
  function doorsOf(d, W, D) {
    if (!d || !d.props) return [];
    return d.props.filter((p) => p.at && (/door|gate|fusuma|shoji/i.test(p.model || '') || /문$/.test(p.name || ''))).map((p) => {
      const [x, z] = p.at, dist = [z, D - z, x, W - x], k = dist.indexOf(Math.min(...dist));
      return { side: ['n', 's', 'w', 'e'][k], x: Math.max(0.6, Math.min(W - 0.6, x)), z: Math.max(0.6, Math.min(D - 0.6, z)) };
    });
  }
  function doorSvg(it, dr) {
    const h = DOOR / 2;
    if (dr.side === 'n' || dr.side === 's') {
      const px = it.x + dr.x * it.sx, wy = dr.side === 'n' ? it.y : it.y + it.h, dir = dr.side === 'n' ? 1 : -1;
      return `<line class="gap" x1="${px - h}" y1="${wy}" x2="${px + h}" y2="${wy}"/><path class="swing" d="M${px - h} ${wy} L${px - h} ${wy + dir * DOOR} A${DOOR} ${DOOR} 0 0 ${dir > 0 ? 0 : 1} ${px + h} ${wy}"/>`;
    }
    const pz = it.y + dr.z * it.sz, wx = dr.side === 'w' ? it.x : it.x + it.w, dir = dr.side === 'w' ? 1 : -1;
    return `<line class="gap" x1="${wx}" y1="${pz - h}" x2="${wx}" y2="${pz + h}"/><path class="swing" d="M${wx} ${pz - h} L${wx + dir * DOOR} ${pz - h} A${DOOR} ${DOOR} 0 0 ${dir > 0 ? 1 : 0} ${wx} ${pz + h}"/>`;
  }
  function mapRow(t,r) {
    const st=roomStatus(t,r);
    if (!['cleared','current','demo'].includes(st)) return '';
    const d=G.Themes.roomData(t.id,r.n),[w,h]=d?.size||[6,5];
    const here=G.Play.cur?.themeId===t.id && G.Play.cur.n===r.n;
    const it={x:0,y:0,sx:1,sz:1,w,h};
    const cls='plan-room '+st+(here?' here':'')+(d?.outdoor?' out':'');
    const tag=here?'지금 여기':st==='cleared'?'지나온 곳':'';
    const plan=`<svg viewBox="-0.4 -0.4 ${w+.8} ${h+.8}" aria-hidden="true" focusable="false"><rect class="fl" width="${w}" height="${h}"/><rect class="wall" width="${w}" height="${h}" vector-effect="non-scaling-stroke"/>${doorsOf(d,w,h).map(dr=>doorSvg(it,dr)).join('')}</svg>`;
    return `<button type="button" class="${cls}" data-room="${r.n}"${here?' aria-current="location" disabled':''}><span class="map-plan">${plan}</span><span class="map-name">${G.UI.esc(r.title)}${tag?`<small>${tag}</small>`:''}</span></button>`;
  }

  function fragmentsHtml(t) {
    const save = G.Save.theme(t.id);
    const parts = t.rooms.filter((r) => save.cleared[r.n]).map((r) => {
      const d = G.Themes.roomData(t.id, r.n);
      const f = d && d.fragment;
      return f ? `<div class="fragment"><h4>${r.n}. ${f.title}</h4><p>${f.text}</p></div>` : '';
    }).join('');
    return parts || '<p class="empty">방을 열 때마다 이야기 조각이 하나씩 쌓입니다.</p>';
  }

  function showArchive() { const t = G.Themes.get(themeId); G.UI.modal({ title: '지나온 기록', cls: 'story', html: fragmentsHtml(t), actions: [{ label: '공간 지도', onClick: mapModal }, { label: '닫기', primary: true }] }); }
  // 게임 안 지도 단추: 지금까지 연 공간을 지도로 보여 주고, 누르면 그 공간으로 간다(사건 파일의 공간 지도를 옮겼다)
  function mapModal() {
    const cur = G.Play.cur; if (!cur) return;
    const t = G.Themes.get(cur.themeId); if (!t) return;
    if (G.Post.isCase(cur)) return G.Post.help(cur);
    const map = mapHtml(t) || '<p class="empty">아직 지도에 그릴 공간이 없습니다.</p>';
    G.UI.modal({
      title: '공간 지도', cls: 'map',
      html: map,
      actions: [...(G.STORIES && G.STORIES[t.id] ? [{ label: '그림책', onClick: () => { if (G.Music) G.Music.scene(t.id); G.Storybook.open(t.id, () => G.Music && G.Music.scene('library'), { again: true }); } }] : []), { label: '지나온 기록', onClick: showArchive }, { label: '닫기', primary: true }],
      after: (body) => body.querySelectorAll('[data-room]').forEach((b) => {
        const go = () => {
          if (G.Play.cur !== cur || !b.isConnected) return;
          const n = +b.dataset.room, r = t.rooms.find((x) => x.n === n), st = r ? roomStatus(t, r) : '';
          if (n === cur.n) { G.UI.hide(); return G.UI.toast('지금 이 공간에 있습니다.'); }
          if (st === 'designed') return G.UI.toast('아직 만들고 있는 공간입니다.');
          if (st === 'locked') return G.UI.toast('앞 공간을 먼저 열어야 합니다.');
          G.UI.hide(); G.Save.persist(); G.Play.start(t.id, n);
        };
        b.onclick = go;

      }),
    });
  }
  // 서재의 "지나온 기록"(책 넘겨 보기): 방 데이터를 불러와 연 공간의 이야기 조각을 순서대로 넘긴다
  function fragmentsOf(id, cb) {
    const t = G.Themes.get(id);
    if (!t) return cb([]);
    const list = () => {
      const save = G.Save.theme(id);
      cb(t.rooms.filter((r) => save.cleared[r.n]).map((r, k) => {
        const d = G.Themes.roomData(id, r.n), f = d && d.fragment;
        return f && (f.title || f.text) ? { n: r.n, k: k + 1, place: r.title, title: f.title || '', text: f.text || '' } : null;
      }).filter(Boolean));
    };
    if (t.legacy) list(); else G.loadRooms(id, list);
  }
  // 게임에서 나가기: 펼친 책이 덮이며 서재로(하던 책에는 책갈피가 꽂힌다)
  function leaveTo(id) {
    themeId = id || themeId;
    const tt = $('toast'); if (tt) tt.hidden = true;   // 게임 안 안내가 서재까지 따라오지 않게
    const veil = $('warp-veil');
    if (veil) { veil.classList.remove('fade', 'dark'); veil.style.opacity = 1; veil.hidden = false; const sp = veil.querySelector('span'); if (sp) sp.textContent = '서재로'; }
    api.closeNext = themeId;
    show('library');
    setTimeout(() => {
      if (!veil || veil.hidden || current !== 'library') return;
      veil.classList.add('fade'); veil.style.opacity = 0;
      setTimeout(() => { if (veil.style.opacity === '0') veil.hidden = true; }, 700);
    }, 3000);
  }
  const spentOf = (id) => { const t = G.Themes.get(id); return t ? spent(t) : 0; };

  // 엔딩 글: 카탈로그 항목의 ending, 없으면 방 데이터 중 ending 이 있는 마지막 방
  function endingNow(t) {
    const fromRoom = t.rooms.map((r) => G.Themes.roomData(t.id, r.n)).filter((d) => d && d.ending).pop();
    return t.ending || (fromRoom && fromRoom.ending) || { title: '사건의 전모', text: '(엔딩은 모든 방이 완성되면 채워집니다.)' };
  }
  // 방 데이터를 불러온 뒤 엔딩 글을 넘긴다(서재의 "마지막 장")
  function endingOf(id, cb) {
    const t = G.Themes.get(id);
    if (!t) return cb(null);
    if (t.legacy) cb(endingNow(t)); else G.loadRooms(id, () => cb(endingNow(t)));
  }
  // 사건 해결: 해결 기록을 남기고 서재에서 "책에서 튕겨 나오는" 장면으로(마지막 장 → 원작 공개 → 도장)
  function finish(id) {
    const save = G.Save.theme(id);
    if (!save.solved) save.solved = { at: Date.now(), by: '' };
    G.Atelier.awarded();
    G.Save.persist();
    themeId = id;
    const veil = $('warp-veil');
    if (veil) { veil.classList.remove('fade', 'dark'); veil.style.opacity = 1; veil.hidden = false; const sp = veil.querySelector('span'); if (sp) sp.textContent = '책 밖으로'; }
    api.clearNext = id;
    show('library');
  }
  const playerName = () => (G.Save.data && G.Save.data.name) || '무명 탐정';

  // 첫 선택은 세 권을 모두 고른다. 이후에는 남은 선택권 중 일부만 써도 된다.
  // 확정하기 전에는 저장 파일을 바꾸지 않는다.
  function pickBooks(pre) {
    if(G.Experience?.asking())return;
    const limit=G.Themes.picksLeft();
    if(!limit || G.Tutorial?.offer())return;
    const initial=!G.Themes.chosen().length;
    const list = G.Themes.all().filter(t => !t.legacy && G.Themes.locked(t.id));
    const sel = new Set();
    const ready = () => initial ? sel.size===limit : sel.size>0;
    const heading = () => (initial?'무료로 책 고르기':'무료로 더 고르기')+'　'+sel.size+' / '+limit;
    const nextLabel = () => ready()?sel.size+'권 선택 확인':initial?(limit-sel.size)+'권 더 고르기':'선택 확인';
    const fromRecord=G.Library3D.phase==='record';
    const backLabel=initial?'‹ 서재로':fromRecord?'‹ 기록으로':'‹ 책장으로';
    const note=initial?'별이 적을수록 쉬워요.':limit===1?'새 책을 한 권 고를 수 있어요.':'최대 '+limit+'권까지 고를 수 있어요. 남은 선택권은 다음에 써도 돼요.';
    let scroll=0, focusIndex=list.findIndex(t=>t.id===pre);
    // The list, a book detail and the reading test share one unsaved selection.
    const taste=G.BookTaste?.create({
      list,sel,limit,mark,detail,
      leave:()=>{
        grid();
        $('modal-body').querySelector('[data-taste]')?.focus({preventScroll:true});
      }
    });
    function mark(t) {
      if (sel.has(t.id)) sel.delete(t.id);
      else if (!G.Themes.locked(t.id)) {G.UI.toast('이미 읽을 수 있는 책이에요.');return false;}
      else if (sel.size < limit) sel.add(t.id);
      else {G.UI.toast('먼저 체크한 책을 한 권 해제해 주세요.');return false;}
      G.FX?.tick();
      return true;
    }
    function toggle(t, tick) {
      if(!mark(t))return;
      // 목록에서는 누른 책만 갱신해 스크롤과 키보드 초점을 그대로 둔다.
      tick.setAttribute('aria-pressed', String(sel.has(t.id)));
      $('modal-title').textContent = heading();
      const next = $('modal-actions').querySelector('.primary');
      next.textContent = nextLabel();
      next.disabled = !ready();
    }
    function detail(t,back=grid) {
      G.UI.modal({ title:t.title, cls:'book-choice',back,
        html:G.Bindings.synopsis(t),
        actions:[{label:back===grid?'‹ 목록':'‹ 추천',onClick:back},
          {label:'삽화로 보기', onClick:()=>G.Storybook.open(t.id,()=>detail(t,back),{again:true,preview:true})},
          {label:sel.has(t.id)?'선택 해제':'선택하기',primary:true,keep:true,onClick:()=>{if(mark(t))back();}}] });
    }
    function confirm() {
      if(!ready())return;
      const books = [...sel].map(id=>G.Themes.get(id));
      const more = list.length>books.length;
      const remaining=limit-books.length;
      G.UI.modal({title:'이대로 확정할까요?', cls:'book-choice',back:grid,
        html:'<div class="book-slip">'+books.map(G.Bindings.slip).join('')+'</div><p>확정한 책은 다른 책으로 바꿀 수 없어요.</p>'+
          (remaining?'<p>남은 <b>'+remaining+'권</b>은 나중에 고를 수 있어요.</p>':'')+
          (more?'<p>무료로 고른 사건을 <b>하나 해결할 때마다</b> 한 권 더 고를 수 있어요. 열어 둔 책은 그대로예요.</p>':'<p>이제 서재의 모든 책이 열려요.</p>'),
        actions:[{label:'다시 고르기',onClick:grid},{label:books.length+'권 확정하기',primary:true,onClick:()=>{
          if(G.Save.data.postLesson!=='done' && G.Tutorial?.offer()) return;
          if(!G.Themes.choose([...sel])){
            G.UI.toast('읽을 수 있는 책이 바뀌었어요. 다시 골라 주세요.');
            if(G.Themes.picksLeft())pickBooks();
            return;
          }
          G.FX?.noted(null);
          api.browseTo=[...sel][0];
          show('library');
          G.UI.toast('책 '+books.length+'권을 열었어요.',1800);
        }}] });
    }
    function grid() {
      // 첫 선택은 서재, 추가 선택은 방금 보던 책장 또는 해결 기록 위에서 열린다.
      $('toast').hidden = true;
      const cancel=initial ? ()=>G.Library3D.returnStudy() : null;
      G.UI.modal({title:heading(),cls:'book-choice book-picker',back:cancel,
        html:'<div class="binding-list"><div class="pick-intro"><p class="book-note"><span>표지를 눌러 읽고 왼쪽 위 원으로 골라요.</span> <span>'+note+'</span></p>'+
          (taste?.entry()||'')+'</div><div class="pick-books">'+
          list.map((t,i)=>G.Bindings.card(t,i,sel.has(t.id))).join('')+'</div></div>',
        actions:[{label:backLabel,onClick:cancel},{label:nextLabel(),primary:true,onClick:confirm}],
        after:body=>{
          $('modal-actions').querySelector('.primary').disabled=!ready();
          const test=body.querySelector('[data-taste]');
          if(test)test.onclick=()=>{scroll=body.scrollTop;taste.open();};
          body.scrollTop=scroll;
          if(focusIndex>=0){
            body.querySelector('[data-read="'+focusIndex+'"]')?.scrollIntoView({block:'center'});
            focusIndex=-1;
          }
          body.querySelectorAll('[data-pick],[data-read]').forEach(b=>b.onclick=()=>{
            scroll=body.scrollTop;
            if(b.dataset.pick!==undefined)toggle(list[b.dataset.pick], b);
            else detail(list[b.dataset.read]);
          });
        }});
    }
    // Consume only the invitation, before the first answer. Closing the
    // app mid-question must not repeat the offer or claim any books.
    const profile=G.Save.data;
    if(initial&&limit===3&&taste&&!profile.bookTasteSeen&&
       !Object.values(profile.shelvesV2||{}).some(ids=>Array.isArray(ids)&&ids.length)){
      profile.bookTasteSeen=true;
      G.Save.persist();
      taste.open();
    }else grid();
  }


  // ----- 설정(12-09 개편): 소리 줄·음소거 단추, 진동, 화면 방향, 조작 연습, 탐정 이름, 기기 옮기기, 진행 지우기, 문의, 출처, 버전 -----
  const CONTACT = 'contact@whatsurthoughtindepth.fyi';
  const ICON = {
    spk: '<svg class="i-on" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    off: '<svg class="i-off" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
    chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    mail: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  };
  // 버전: 앱·시험판은 tools/build_web.mjs 가 G.BUILD 를 넣는다(앱 버전·빌드 번호·만든 날)
  function versionLine() {
    const b = G.BUILD;
    if (!b) return '탐정의 서재 · 개발판';
    return `탐정의 서재 · ${b.ver ? `버전 ${b.ver}` : '시험판'}${b.run ? ` (빌드 ${b.run})` : ''}${b.date ? ` · ${b.date}` : ''}`;
  }
  // 설정 창(2026-12-11): 탭으로 나눈다. 서재에서도, 게임 안 메뉴에서도 연다(게임 안에서는 조작 연습·자유 탐색을 감춘다).
  const PRIVACY_URL = 'https://detective.whatsurthoughtindepth.fyi/privacy';
  let setTab = 'sound';
  function settings() {
    const picked=G.Themes.chosen().length>=3;
    const existing=G.Themes.all().some(t=>G.Shop?.owns(t.id))||G.Shop?.adFree();
    const esc = G.UI.esc, d = G.Save.data || {};
    const inGame = !!($('screen-play') && $('screen-play').classList.contains('active') && G.Play && G.Play.cur);
    const TABS = [['sound', '소리'], ['screen', '화면'], ['hero', '탐정'], ['save', '진행'], ['info', '개인정보']];
    const M = G.Music, S = G.Sound;
    const volRow = (k, name, v, muted, note) => `<div class="set-row set-vol" data-k="${k}">
        <div class="set-line"><label for="set-${k}">${name}</label><span class="set-val">${muted ? '음소거' : v}</span></div>
        <div class="set-ctl"><button type="button" class="set-mute${muted ? ' on' : ''}" aria-label="${name} 음소거" aria-pressed="${muted}">${ICON.spk}${ICON.off}</button>
        <input id="set-${k}" class="set-range${muted ? ' dim' : ''}" type="range" min="0" max="100" step="5" value="${v}" style="--p:${v}%"></div>
        ${note ? `<p class="set-note">${note}</p>` : ''}</div>`;
    const sw = (k, name, on, note, tag) => `<div class="set-row set-sw"><div class="set-txt"><b>${name}${tag ? ` <small class="set-tag">${tag}</small>` : ''}</b>${note ? `<span class="set-note">${note}</span>` : ''}</div>
        <button type="button" class="set-switch${on ? ' on' : ''}" role="switch" aria-checked="${on}" aria-label="${name}" data-k="${k}"><i></i></button></div>`;
    const link = (k, name, note, cls) => `<button type="button" class="set-row set-link${cls ? ' ' + cls : ''}" data-k="${k}"><span class="set-txt"><b>${name}</b>${note ? `<span class="set-note">${note}</span>` : ''}</span>${cls ? '' : ICON.chev}</button>`;
    const orient = G.Orient ? G.Orient.mode : 'auto';
    const seg = [['auto', '자동'], ['portrait', '세로'], ['landscape', '가로']].map(([m, n]) => `<button type="button" data-o="${m}" aria-pressed="${orient === m}"${orient === m ? ' class="on"' : ''}>${n}</button>`).join('');
    G.UI.modal({
      title: '설정',
      cls: 'settings',
      html: `<div class="set-tabs" role="tablist" aria-label="설정 고르기">${TABS.map(([k, n]) => `<button type="button" role="tab" data-tab="${k}">${n}</button>`).join('')}</div>
        <section class="set-sec" data-tab="sound"><h4>소리</h4><div class="set-card">
          ${volRow('music', '배경음악', M ? M.volume : 70, M ? M.muted : false)}
          ${sw('score', '사건별 창작 음악', !d.classicMusic, '끄면 기존 고전 연주곡을 듣습니다. 서재 음악은 그대로예요.')}
          ${volRow('sfx', '효과음', S ? S.volume : 80, S ? S.muted : false, '발소리, 문소리, 빗소리 같은 주변 소리도 함께 조절합니다.')}
          ${sw('vib', '진동', !d.noHaptic, '누르거나 맞힐 때 짧게 떨립니다.')}
        </div></section>
        <section class="set-sec" data-tab="screen"><h4>화면과 조작</h4><div class="set-card">
          <div class="set-row"><div class="set-line"><b>화면 방향</b></div><div class="set-seg" role="group" aria-label="화면 방향">${seg}</div></div>
          ${inGame ? '' : link('post', '추리 연습 · 마지막 우편마차') + link('tutorial', '조작 연습 · 첫 출근')}
        </div></section>
        <section class="set-sec" data-tab="hero"><h4>탐정</h4><div class="set-card">
          ${!inGame && picked ? link('wardrobe','탐정의 옷장','전신거울에서 옷을 고르고 6시간 체험하세요.') : ''}
          <div class="set-row"><div class="set-line"><b>탐정</b></div><div class="set-seg set-hero" role="group" aria-label="탐정">${[['m', '한결'], ['f', '윤설']].map(([s, n]) => { const on = (G.Avatar ? G.Avatar.sex() : 'm') === s; return `<button type="button" data-hero="${s}" aria-pressed="${on}"${on ? ' class="on"' : ''}>${n}</button>`; }).join('')}</div></div>
          <div class="set-row">
          <label for="set-name" class="set-line"><b>탐정 이름</b></label>
          <input id="set-name" class="set-input" maxlength="10" autocomplete="off" placeholder="무명 탐정" value="${esc(d.name || '')}">
          <p class="set-note">사건을 해결하면 도장에 찍힙니다. 이미 찍힌 도장은 그대로입니다.</p>
        </div></div></section>
        <section class="set-sec" data-tab="save"><h4>진행</h4><div class="set-card">
          ${(picked||existing) && G.KR19?.holdings ? link('kr19', '내 책과 이용 내역', '지금 읽을 수 있는 책을 확인합니다.') : ''}
          ${link('transfer', '다른 기기로 옮기기', '저장 코드를 복사하거나 붙여 넣습니다.')}
          ${G.Shop?.restore ? link('restore', picked ? '구매 복원' : '이전 기기 이용 내역 복원', '앱을 다시 설치하거나 기기를 바꿨을 때 이용 내역을 확인합니다.') : ''}
          ${link('reset', '모든 진행 지우기', '', 'danger')}
        </div></section>
        <section class="set-sec" data-tab="info"><h4>개인정보</h4><div class="set-card">
          <a class="set-row set-link" href="${PRIVACY_URL}" target="_blank" rel="noopener"><span class="set-txt"><b>개인정보처리방침</b><span class="set-note">어떤 정보를 누가 어디에 쓰는지 봅니다(웹 페이지가 열립니다).</span></span></a>
          ${G.Store?.privacyRequired ? link('adprivacy', '광고 개인정보 설정', '맞춤 광고 동의를 바꿉니다.') : ''}
          ${picked ? `<div class="set-row"><span class="set-txt"><b>광고 추적</b><span class="set-note">아이폰은 설정 › 개인정보 보호 및 보안 › 추적에서, 안드로이드는 설정 › 개인정보 보호 › 광고에서 바꿉니다. 허용하지 않아도 광고는 나오고, 맞춤형이 아닐 뿐입니다.</span></span></div>` : ''}
          <div class="set-row"><span class="set-txt"><b>저장되는 곳</b><span class="set-note">진행, 메모, 설정은 이 기기 안에만 저장됩니다. 회원가입이 없고 개발자에게 보내지 않습니다.</span></span></div>
        </div></section>
        <section class="set-sec" data-tab="info"><h4>도움말</h4><div class="set-card">
          <a class="set-row set-link set-mail" href="mailto:${CONTACT}?subject=${encodeURIComponent('[탐정의 서재] 문의')}">${ICON.mail}<span class="set-txt"><b>문의하기</b><span class="set-note">${CONTACT}</span></span></a>
          ${link('credits', '출처와 저작권')}
        </div></section>
        <p class="set-ver">${esc(versionLine())}</p>`,
      after: (body) => {
        // 탭: 고른 탭의 절만 보인다(마지막에 본 탭을 기억)
        const tabs = body.querySelectorAll('.set-tabs [data-tab]');
        const pick = (t) => {
          if (!TABS.some(([k]) => k === t)) t = 'sound';
          setTab = t;
          tabs.forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
          body.querySelectorAll('.set-sec[data-tab]').forEach((x) => { x.hidden = x.dataset.tab !== t; });
          const ver = body.querySelector('.set-ver'); if (ver) ver.hidden = t !== 'info';
          const sc = body.closest('.modal-body') || body; sc.scrollTop = 0;
        };
        tabs.forEach((b) => { b.onclick = () => { pick(b.dataset.tab); if (G.FX) G.FX.tick(); }; });
        pick(setTab);
        // 소리 줄: 끄는 동안 바로 들리게(저장은 손을 뗄 때), 음소거 단추는 한 번 누르면 끄고 다시 누르면 켠다
        const api = { music: M, sfx: S };
        const paint = (k) => {
          const A = api[k]; if (!A) return;
          const row = body.querySelector(`.set-vol[data-k="${k}"]`), r = row.querySelector('input'), b = row.querySelector('.set-mute');
          const v = A.volume, muted = A.muted;
          r.value = v; r.style.setProperty('--p', v + '%'); r.classList.toggle('dim', muted);
          b.classList.toggle('on', muted); b.setAttribute('aria-pressed', String(muted));
          row.querySelector('.set-val').textContent = muted ? '음소거' : String(v);
        };
        const setVol = (k, v, save) => { const A = api[k]; if (!A) return; A.setVolume(v, save); paint(k); };
        body.querySelectorAll('.set-vol').forEach((row) => {
          const k = row.dataset.k, r = row.querySelector('input');
          r.addEventListener('input', () => setVol(k, r.value, false));
          r.addEventListener('change', () => { setVol(k, r.value, true); if (k === 'sfx' && S) S.play('click'); });
          row.querySelector('.set-mute').onclick = () => {
            const A = api[k]; if (!A) return;
            if (k === 'music') A.setMuted(!A.muted); else A.setMute(!A.muted);
            paint(k);
            if (k === 'sfx' && !A.muted) A.play('click');
          };
        });
        body.querySelectorAll('.set-switch').forEach((b) => { b.onclick = () => {
          const k = b.dataset.k;
          if (k === 'score') {
            M?.useClassic(!d.classicMusic);
            b.classList.toggle('on', !d.classicMusic); b.setAttribute('aria-checked', String(!d.classicMusic));
          }
          if (k === 'vib') {
            d.noHaptic = !d.noHaptic; G.Save.persist();
            b.classList.toggle('on', !d.noHaptic); b.setAttribute('aria-checked', String(!d.noHaptic));
            if (!d.noHaptic && G.FX) G.FX.tick();
          }
        }; });
        body.querySelectorAll('.set-seg button[data-o]').forEach((b) => { b.onclick = () => {
          if (!G.Orient) return;
          for (let i = 0; i < 3 && G.Orient.mode !== b.dataset.o; i++) G.Orient.next();
          body.querySelectorAll('.set-seg button[data-o]').forEach((x) => { const on = x.dataset.o === G.Orient.mode; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
          if (G.FX) G.FX.tick();
        }; });
        // 탐정 고르기: 남·여 3D 모델을 바꿔 낀다(아직 못 불러온 쪽은 불러오는 동안 그림으로 보인다)
        body.querySelectorAll('.set-seg button[data-hero]').forEach((b) => { b.onclick = () => {
          const s = b.dataset.hero;
          if (!G.Avatar || (G.Avatar.saved() && G.Avatar.sex() === s)) return;
          G.Avatar.save(s);
          body.querySelectorAll('.set-seg button[data-hero]').forEach((x) => { const on = x.dataset.hero === s; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
          const redraw = () => { if (G.R3D && G.R3D.refreshPlayer) G.R3D.refreshPlayer(); if (G.Space && G.Space.refreshPlayer) G.Space.refreshPlayer(); if (G.Intro3D && G.Intro3D.refreshHero) G.Intro3D.refreshHero(); if (G.Library3D && G.Library3D.refreshHero) G.Library3D.refreshHero(); };
          redraw();
          if (G.Hero3D) G.Hero3D.load().then(redraw);
          if (G.FX) G.FX.tick();
        }; });
        const go = {
          post: () => { G.UI.hide(); if(!G.Tutorial.offer()) G.Post.start(); },
          tutorial: () => { G.UI.hide(); if (G.Tutorial) G.Tutorial.start(); },
          wardrobe: () => { G.UI.hide(); G.Atelier.open(); },
          kr19: () => G.KR19.holdings(),
          transfer: () => transfer(),
          restore: () => G.Shop.restore(() => settings()),
          adprivacy: () => { G.UI.hide(); G.Store.privacyForm(); },
          credits: () => { G.UI.hide(); if (G.Credits) G.Credits.show(); },
          reset: () => G.UI.modal({ title: '모든 진행 지우기', html: '<p>모든 테마의 진행과 메모가 지워집니다. 되돌릴 수 없습니다. 지울까요?</p>', actions: [
            { label: '취소', quiet: true, keep: true, onClick: () => settings() },
            { label: '지우기', primary: true, keep: true, onClick: () => { G.Save.reset(); G.UI.hide(); show('library'); G.UI.toast('진행 기록을 지웠습니다.'); } },
          ] }),
        };
        body.querySelectorAll('.set-link[data-k]').forEach((b) => { b.onclick = () => go[b.dataset.k] && go[b.dataset.k](); });
        const n = body.querySelector('#set-name');
        if (n) n.addEventListener('change', () => { const v = [...n.value.trim()].slice(0, 10).join(''); G.Save.data.name = v; G.Save.persist(); G.UI.toast(v ? `탐정 이름: ${esc(v)}` : '탐정 이름을 비웠습니다(무명 탐정).'); });
      },
    });
  }
  // 다른 기기로 옮기기: 저장 코드 복사·붙여 넣기(예전 설정 화면에 있던 것)
  function transfer() {
    G.UI.modal({
      title: '다른 기기로 옮기기',
      html: `<p>진행 기록은 이 기기에 저장됩니다. 다른 기기로 옮기려면 아래 글자를 복사해 그 기기의 불러오기 칸에 붙여 넣으세요.</p>
        <textarea id="save-code" class="code" rows="5" readonly>${G.UI.esc(btoa(unescape(encodeURIComponent(JSON.stringify(G.Save.data)))))}</textarea>
        <p><b>불러오기</b></p><textarea id="load-code" class="code" rows="3" placeholder="저장 코드를 붙여 넣으세요"></textarea>`,
      actions: [
        { label: '‹ 설정', quiet: true, keep: true, onClick: () => settings() },
        { label: '복사', keep: true, onClick: () => { const t = $('save-code'); t.select(); try { navigator.clipboard.writeText(t.value); } catch (e) { document.execCommand('copy'); } G.UI.toast('저장 코드를 복사했습니다.'); } },
        { label: '불러오기', primary: true, keep: true, onClick: () => {
          try { const dd = JSON.parse(decodeURIComponent(escape(atob($('load-code').value.trim())))); G.Save.replace(dd); G.UI.hide(); show('library'); G.UI.toast('불러왔습니다.'); }
          catch (e) { G.UI.toast('저장 코드가 올바르지 않습니다.'); }
        } },
      ],
    });
  }

  function fmtTime(sec) {
    sec = Math.floor(sec || 0);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  }

  const api = { show, afterDoor, pickBooks, showArchive, mapModal, fragmentsOf, leaveTo, spentOf, endingOf, finish, playerName, settings, fmtTime, stateLine, enter, walkNext: false, openNext: null, clearNext: null, closeNext: null, set themeId(v) { themeId = v; }, get themeId() { return themeId; } };
  return api;
})();

// ---------- 방 진행 ----------
G.Play = (() => {
  const $ = (id) => document.getElementById(id);
  let cur = null, engine = null, saveTimer = 0;

  // 조건식: 'flag', '!flag', '@시각', 'has:물건', '$테마깃발', a&b, a|b
  // 깃발은 공간(방)마다 따로다. 테마 전체에 걸치는 깃발은 '$'를 붙인다(같은 테마의 어느 방에서나 읽고 켠다).
  function cond(expr) {
    if (!cur || !expr) return false;
    const { st } = cur;
    return String(expr).split('|').some((any) => any.split('&').every((tok) => {
      tok = tok.trim();
      if (!tok) return true;
      const neg = tok[0] === '!'; if (neg) tok = tok.slice(1);
      let v;
      if (tok[0] === '@') v = st.phase === tok.slice(1);
      else if (tok.startsWith('has:')) v = st.inv.includes(tok.slice(4));
      else if (tok[0] === '$') v = !!G.Save.theme(cur.themeId).flags[tok.slice(1)];
      else v = !!st.flags[tok];
      return neg ? !v : v;
    }));
  }
  const flagBox = (f) => (f[0] === '$' ? [G.Save.theme(cur.themeId).flags, f.slice(1)] : [cur.st.flags, f]);
  // 자물쇠가 지금 보이는가: lock.if(조건식)가 없으면 늘 보이고, 있으면 그 조건이 참일 때만(조사 화면·결론 자물쇠 고르기)
  const lockOn = (p) => !!(p && p.lock) && (!p.lock.if || cond(p.lock.if));
  // 말 걸기와 실제로 들은 증언을 구분한다. 상태를 되돌려도 관찰은 남는다.
  // 이전 저장은 대화별 기록이 없어 그때 본 대상까지 인정한다. 새로 보기만 하면 false.
  const observedKey = lock => 'observed:' + lock.id;
  function noteObservation(p, action) {
    const { stage, st } = cur;
    for (const source of stage.props || []) {
      const lock = source.lock, trace = lock?.need?.observe;
      if (!trace || trace.at !== p._id) continue;
      const key = observedKey(lock);
      if (action && p.actions?.[trace.action] === action) st.flags[key] = true;
      else if (!st.seen[p._id] && !(key in st.flags)) st.flags[key] = false;
    }
  }
  // 자물쇠의 need: { seen: [소품 id…], n, say } — 이 단서들 가운데 n 개(없으면 전부)를 살펴본 뒤에야 조사 화면에 문제(자물쇠)가 뜬다.
  // 그 전에는 물건을 보통처럼 살펴보고 say 를 덧붙인다(〈노란 방〉 방 1 현관문: 밖의 자국부터 보고 오라는 다르작, 2026-12-08 사용자 요청).
  // 이미 푼 자물쇠, 한 번이라도 문제를 열어 본 자물쇠(st.locks 기록)는 막지 않는다. 마지막 관문 목록은 별도로 계산한다.
  function needMet(p) {
    const nd = p.lock && p.lock.need;
    if (!nd) return true;
    if(nd.requireCards){
      const found=new Set(G.Cards.list(cur.themeId).map(x=>x.id));
      const garden=p.lock.id==='route'&&G.Guidance?.garden?.(cur);
      return p.lock.cards.every(id=>found.has(id)) && (!nd.proof || (garden?garden.matched:!!cur.st.flags[nd.proof]));
    }
    const { st } = cur;
    if (st.flags[`${p.lock.id}_open`]) return true;
    // A saved attempt predating the attic evidence rule is only a draft.
    const attic = cur.themeId==='08-yaneura' && cur.n===6 && p.lock.id==='night6';
    if (!attic && st.locks?.[p.lock.id]) return true;
    // Check existing actions and permanent inventory before a new deduction.
    // A time-specific trace must be seen in the right phase. One-shot items
    // already in older saves still count even if no cards were recorded then.
    if (nd.observe) {
      const { at, or, alsoSeen } = nd.observe;
      const observed = st.flags[observedKey(p.lock)] ?? st.seen[at];
      if (!observed && !(or && cond(or)) && !(alsoSeen && st.seen[alsoSeen])) return false;
    }
    if (nd.proof && !cond(nd.proof)) return false;
    if (nd.card && !G.Cards.list(cur.themeId).some(c => c.id === nd.card)) return false;
    if (nd.after) return !!st.flags[nd.after + '_open'];
    // 최소 관찰은 질문을 허용할 뿐, 모든 근거를 찾았다는 할 일 안내를 띄우지 않는다.
    // 같은 사실을 증언과 기록 어느 쪽으로 먼저 확인해도 인정한다.
    if (nd.anySeen && !nd.anySeen.some(id => st.seen[id]) && !(nd.orProof && cond(nd.orProof))) return false;
    const ids = nd.seen || [];
    return ids.filter((id) => st.seen[id]).length >= (nd.n || ids.length);
  }

  // Only the reminder changes. Keep the authored first visit and let
  // needMet alone decide when the deduction is available. In particular
  // an alternate proof is not another item the reader has to collect.
  function remainingObservation(lock) {
    const { flags, seen } = cur.st;
    const { say, proof } = lock.need;
    if (!proof) return say;
    const pair = (a, b, left, right) => {
      const first = cond(a), second = cond(b);
      return first === second ? say : first ? right : left;
    };
    switch (cur.themeId.slice(0,2) + '.' + cur.n + '.' + lock.id) {
      case '01.5.jacq': return pair('com.open','slip.read',
        '서랍 안을 살펴보자.', '전표 꽂이를 살피고 영감과 전표를 맞춰 보자.');
      case '02.6.paper': return pair('q.lines','q.recount',
        '램프에 원고 용지를 비춰 보자.', '원고 용지의 장수를 다시 세어 보자.');
      case '03.8.argument':
        return flags.rA || flags.rB ? '다른 탄차도 밀어 보자. 그 자리에서 얼굴이 보일까?' : say;
      case '04.12.accuse': return pair('map.center','henso_open',
        '지도에 원을 그려 보자.', '변장이 가능했는지 따져 보자.');
      case '05.13.trap':
        return cond('has:flashA|has:flashB|has:flashC') ? '마로의 이야기가 아직 남았다. 끝까지 듣자.' : say;
      case '05.15.who': return pair('has:bellbook','has:waiter',
        '벨 장부에서 시각을 확인하자.', '웨이터가 본 장면을 들어 보자.');
      case '06.8.heard': return pair('talk1','talk2',
        '톰이 기억하는 말을 들어 보자.', '크롤 씨가 기억하는 말을 들어 보자.');
      case '06.12.judge': {
        const left = ['rp.aunt','rp.me','rp.grod'].filter(k => !flags[k]);
        if (left.length===3) return say;
        return '가방에서 그 아침의 기억을 다시 펼치자. ' +
          (left.length===2 ? '두 자리가 남았다.' : '한 자리가 남았다.');
      }
      case '09.3.report': return pair('in.look','m.done',
        '현관 안쪽을 살피자.', '앞길에 남은 자국을 재자.');
      case '09.4.chester': return pair('g.dry','h.talk',
        '불을 켜고 옷장 안의 물건을 뒤집어 보자.', '히스에게 검시 결과를 묻자.');
      case '09.8.two':
        return flags['d.ada'] || flags['d.mrs'] ? '다른 방의 문도 살펴보자. 문 너머로 발소리가 들렸을까?' : say;
      case '09.9.name': return pair('pages_open|pages_ok','s.win',
        '장식장 위의 연표를 맞추자.', '집사에게 첫날 밤 창을 본 일을 물어보자.');
      case '10.4.origin':
        return flags.t_top ? '다른 자리의 돌도 직접 만져 보자.' :
          cond('t_low|t_rub|t_peb|t_barn|t_beach') ? '높은 곳의 돌도 직접 만져 보자.' : say;
      case '12.6.word': return pair('has:note6','has:invoice',
        '버린 종이도 살펴보자.', '태우다 남은 종이도 살펴보자.');
      case '14.18.drift':
        return cond('cutd|cut_open') ? '점원에게 지금 풍선이 어떤지 묻자.' : seen.clerk ? '윈치에 남은 줄을 대조하자.' : say;
      case '17.1.amount': return pair('payrollRead','has:denpyo',
        '탁자에서 봉투 채우기 장부를 펼치자.', '주임에게 출금표를 받자.');
      default: return say;
    }
  }

  const isRoom = (stage) => !!(stage && stage.size);
  const itemModel = (it) => (it.model.includes(':') ? it.model : `${cur.themeId}:${it.model}`);

  // 물건 정의: 지금 방의 items, 없으면 같은 테마의 다른 방(가방은 테마에 하나라 다른 방에서 얻은 물건도 들고 다닌다)
  function item(id) {
    if (!cur) return null;
    if (cur.stage.items && cur.stage.items[id]) return cur.stage.items[id];
    const rooms = (cur.metric ? G.ROOMS : G.STAGES)[cur.themeId] || {};
    for (const n of Object.keys(rooms)) { const it = rooms[n].items && rooms[n].items[id]; if (it) return it; }
    return { name: id, icon: '📦', look: '' };
  }
  // 조합식: 지금 방 것 먼저, 그다음 같은 테마의 다른 방 것
  function combos() {
    const rooms = (cur.metric ? G.ROOMS : G.STAGES)[cur.themeId] || {};
    return [...(cur.stage.combos || []), ...Object.values(rooms).filter((r) => r !== cur.stage).flatMap((r) => r.combos || [])];
  }

  // 테마 가방: 방 상태의 st.inv·st.held 를 읽고 쓰면 테마 가방(save.themes[id].bag)을 읽고 쓴다(저장 JSON에는 방 쪽에 안 남는다).
  // 방에 처음 들어오면 새 방 상태의 startItems 가 여기서 "아직 없으면 넣어 준다"로 합쳐진다. 판 1 저장의 방 가방도 같은 길로 합친다.
  function linkBag(themeId) {
    const t = G.Save.theme(themeId);
    Object.values(t.states).forEach((s) => {
      if (!s) return;
      const own = Object.getOwnPropertyDescriptor(s, 'inv');
      if (own && !('value' in own)) return;   // 이미 이어 둠
      (s.inv || []).forEach((id) => { if (!t.bag.inv.includes(id)) t.bag.inv.push(id); });
      if (s.held && !t.bag.held && t.bag.inv.includes(s.held)) t.bag.held = s.held;
      delete s.inv; delete s.held;
      ['inv', 'held'].forEach((k) => Object.defineProperty(s, k, { get: () => t.bag[k], set: (v) => { t.bag[k] = v; }, enumerable: false, configurable: true }));
    });
    return t;
  }

  // Loading a borrowed prop library can finish after another room was requested.
  // Only the current entry may commit the room or update the loading message.
  let entryTicket = 0;
  function start(themeId, n, tried = false) {
    if (!G.Sampler.canEnter(themeId,n)) { G.UI.toast('서재에서 고른 책만 열 수 있습니다.'); return; }
    const ticket = ++entryTicket;
    let stage = G.Themes.roomData(themeId, n);
    if (!stage && G.catalog(themeId) && !tried) {
      // 방 파일을 아직 안 불러왔으면 불러와서 다시 시도(이어하기 등)
      return G.loadRooms(themeId, () => { if (ticket === entryTicket) start(themeId, n, true); });
    }
    if (!stage) return G.UI.toast('아직 만들고 있는 방입니다.');
    const metric = isRoom(stage);
    // 실제 치수 방은 그 테마(와 빌려 쓰는 테마)의 소품 파일을 먼저 불러온다
    if (metric && !start.ready) {
      const need = [...new Set([themeId, ...(stage.props || []).map((p) => p.model).filter((m) => m.includes(':')).map((m) => m.split(':')[0])])];
      let left = need.length;
      const loading=setTimeout(()=>{if (ticket===entryTicket) G.UI.toast('방을 준비하고 있어요.',1500)},650);
      need.forEach((id) => G.loadPropTheme(id, () => {
        if (--left !== 0) return;
        clearTimeout(loading);
        if (ticket !== entryTicket) return;
        if($('toast').textContent==='방을 준비하고 있어요.')$('toast').hidden=true;
        start.ready = true;
        try { start(themeId, n); } finally { start.ready = false; }
      }));
      return;
    }
    if (metric) stage.theme = stage.theme || themeId;
    const st = G.Save.stageState(themeId, n, stage);
    if (metric) linkBag(themeId);   // 연습 사건(13동)은 예전처럼 방마다 가방
    cur = { themeId, n, stage, st, metric };
    engine = metric ? G.Space : G.R3D;
    G.Screens.themeId = themeId;
    if (themeId !== G.Tutorial.id && !G.Themes.locked(themeId)) G.Save.setLast(themeId, n);
    G.Screens.show('play');
    $('room').hidden = metric; $('space').hidden = !metric;
    const meta = G.Themes.get(themeId);
    const r = meta && meta.rooms.find((x) => x.n === n);
    $('play-title').textContent = `${n}. ${stage.title || (r && r.title) || ''}`;
    // 새 방식 공간은 위 가운데의 방 번호·제목·시간 칩을 두지 않는다(장소 이름은 들어올 때만 떴다 사라진다. 들인 시간은 사건 기록 카드에).
    const hc = document.querySelector('.hud-center'); if (hc) hc.classList.toggle('metric', metric);
    if (metric) { G.Space.resize(); G.Space.start(stage, st, examine, cond); } else G.Room.start(stage, st, examine);
    const fp = viewUi(metric);
    const mb = $('btn-mag'); if (mb) mb.hidden = !(G.FREE && metric);   // 자유 탐색(시험)의 돋보기
    refresh();
    // 장의 첫 공간에 처음 들어왔으면(테마 첫 시작 포함) "제n장 · 제목" 카드를 장소 이름·소개 글보다 먼저 짧게
    const save = G.Save.theme(themeId), k = metric ? G.Themes.chapterOf(themeId, n) : -1;
    if (k >= 0 && k > (typeof save.chapter === 'number' ? save.chapter : -1)) {
      save.chapter = k; G.Save.persist();
      // 첫 장은 삽화 직후 별도 장막을 띄우지 않고 도입부에 장 제목을 함께 싣는다.
      const first = k===0 && !st.introShown && themeId!==G.Tutorial.id && G.Themes.stages(themeId)?.[0];
      if (first) begin(first.title);
      else chapterCard(themeId, k, () => { if (cur && cur.st === st) begin(); });
    } else begin();
    function begin(chapter) {
    if (G.Post.isCase(cur) && n===3) st.introShown=true;
    if (!st.introShown) {
      st.introShown = true; G.Save.persist();
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const how = metric ? '' : fp
        ? (coarse
          ? '좌우로 밀어 방향을 바꾸고, 물건을 누르면 바로 조사합니다.'
          : '<b>← →</b>(또는 A·D)를 누르거나 좌우로 끌어 방향을 바꾸고, 물건을 클릭하면 바로 조사합니다.<br>가방 <b>I</b> · 수첩 <b>M</b> · 펜 <b>P</b>')
        : (coarse
          ? '먼 곳을 누르면 걸어가요. 가까이서 <b>물건이나 이름</b>을 누르면 조사해요.'
          : '<b>WASD</b> 또는 방향키로 움직이고, 물건 가까이에서 <b>E</b>(또는 스페이스)로 조사합니다. 물건을 클릭해도 되고, 휠로 확대합니다.<br>가방 <b>I</b> · 수첩 <b>M</b> · 펜 <b>P</b>');
      G.UI.modal({
        title: metric ? (stage.place || stage.title || '') : `${n}. ${stage.title || ''}`,
        html: `${chapter ? `<small>제1장 · ${G.UI.esc(chapter)}</small>` : ""}${stage.intro ? `<p>${stage.intro}</p>` : ''}${stage.demo ? '<p class="demo-note">시범 방입니다. 퍼즐 없이 물건을 마음껏 조사해 볼 수 있습니다.</p>' : ''}${how ? `<p style="color:var(--dim);font-size:14px">${how}</p>` : ''}`,
        actions: [{ label: metric ? '조사 시작' : '시작', primary: true }],
        close: metric ? () => entered() : null,
      });
    } else if (metric) setTimeout(entered, 300);
    }
  }

  // 시점에 따라 바뀌는 화면 단추·몸 표시. 1인칭이면 true
  function viewUi(metric) {
    const fp = metric && G.Space.mode === 'fp';
    const zb = document.querySelector('[data-tool=zoom]'); if (zb) zb.hidden = fp;   // 관찰 모드는 핀치와 휠로 확대
    const vb = $('btn-view');   // 시점 바꾸기: 조감이 기본인 실내에서만
    if (vb) { vb.hidden = !(metric && G.Space.canSwitch); vb.setAttribute('aria-pressed', fp ? 'true' : 'false'); }
    document.body.classList.toggle('view-fp', fp);
    document.body.classList.toggle('view-top', metric && !fp);
    document.body.classList.toggle('view-out', fp && G.Space.outdoor);
    return fp;
  }
  // 이전 이동 안내를 본 사람에게도 새 조작법은 한 번 안내한다.
  function fieldHelp(coarse) {
    if (G.Space.observationActive?.()) {
      const zoom = coarse ? '두&nbsp;손가락을 벌려 확대해요.' : '휠을 굴려 확대해요.';
      return {key:'walkYellow', ms:6000, html:
        '<small class="observe-guide">'+(coarse?'왼쪽 스틱으로':'WASD로')+' 걷고 화면을 끌어 둘러봐요.<br>가까운 물건이나 이름을 눌러 조사해요.<br>'+zoom+'</small>'};
    }
    return {key:'field192', ms:3500, html:
      '<small>'+(coarse ? '왼쪽 스틱으로 걷고' : 'WASD로 걷고')+' 화면을 끌어 둘러보세요.<br>물건이나 이름을 누르면 조사해요.</small>'};
  }
  // 시점 바꾸기(단추, V): 조감이 기본인 실내에서 조감 ↔ 1인칭. 고른 시점은 그 방 상태에 남는다(G.Space.switchView)
  function switchView() {
    if (!cur || !cur.metric || !G.Space.canSwitch || G.UI.blocking() || (G.Pen && G.Pen.open)) return;
    if (G.Space.magOn) G.Space.mag(false);
    const m = G.Space.switchView();
    if (!m) return;
    const fp = viewUi(true);
    refresh();
    const told = (G.Save.data.how2 = G.Save.data.how2 || {});
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const help = fieldHelp(coarse);
    if (fp && !told[help.key]) {
      told[help.key] = true; G.Save.persist();
      G.UI.toast(help.html, help.ms);
    } else G.UI.toast(`<small>${fp ? '1인칭으로 봅니다' : '위에서 내려다봅니다'}${coarse ? '' : ' · V'}</small>`, 1400);
  }

  // 장 시작 카드: 화면을 덮고 "제n장 / 제목"을 2~3초 보였다가 걷힌다. 누르면 바로 걷힌다. 걷히면 done().
  function chapterCard(themeId, k, done) {
    const el = $('chapter-card'), c = (G.Themes.stages(themeId) || [])[k];
    if (!el || !c) return done();
    const pn = $('place-name'); if (pn) { clearTimeout(showPlace.t); pn.hidden = true; pn.classList.remove('show'); }   // 앞 공간의 장소 이름은 걷는다
    el.innerHTML = `<small>제${k + 1}장</small><b>${G.UI.esc(c.title || '')}</b>`;
    el.setAttribute('aria-label', `제${k + 1}장 · ${c.title || ''}`);
    el.hidden = false;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    let over = false;
    const end = () => { if (over) return; over = true; clearTimeout(chapterCard.t); el.hidden = true; el.classList.remove('show'); el.onclick = null; done(); };
    el.onclick = end;
    clearTimeout(chapterCard.t);
    chapterCard.t = setTimeout(end, 2800);
  }

  // 공간에 들어온 뒤: 장소 이름. 조작법은 이야기 글과 떼어, 테마에서 그 시점(조감·1인칭)을 처음 만날 때 한 번만 작은 안내로.
  // 테마를 처음 시작했으면 이어서 수첩 안내(이야기 속 말 두 줄 이내)와 수첩 버튼 반짝임 한 번.
  function entered() {
    showPlace();
    if (!cur || !cur.metric) return;
    if (G.Tutorial && cur.themeId === G.Tutorial.id) return;   // 연습 방은 연습 안내 카드가 맡는다
    const view = G.Space.mode;
    const entered=cur;
    const live = () => cur===entered && !entered.beganSearch && !G.Space.exploring && !G.UI.blocking() && !G.Menu?.isOpen && $('screen-play').classList.contains('active');
    let at = 3600;   // 장소 이름이 사라진 뒤
    // 조작 안내는 게임 전체에서 시점마다 한 번만(테마마다 다시 띄우지 않는다). 화면을 누르면 바로 사라진다.
    const told = (G.Save.data.how2 = G.Save.data.how2 || {});
    if (G.FREE && !told.free) {
      setTimeout(() => { if (!live()) return; told.free=true; G.Save.persist(); G.UI.toast('<small>문은 모두 열려 있습니다. 오른쪽 위 메뉴의 돋보기로 어디든 확대해 볼 수 있어요.</small>', 4500); }, at);
      at += 4800;
    }
    const help = fieldHelp(window.matchMedia('(pointer: coarse)').matches);
    if (!told[help.key]) {
      setTimeout(() => { if (!live() || told[help.key] || G.Space.mode!==view) return; told[help.key]=true; G.Save.persist(); G.UI.toast(help.html, help.ms); }, at);
      at += help.ms + 300;
    }
    // 조감이 기본인 실내: 게임 전체에서 한 번, 1인칭으로도 볼 수 있다고 알려 주고 시점 단추를 반짝인다
    const cs = cur.st;
    if (G.Space.canSwitch && !told.switchView) {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      setTimeout(() => {
        if (!live() || cur.st !== cs || !G.Space.canSwitch || told.switchView) return;
        told.switchView=true; G.Save.persist();
        G.UI.toast(`<small>이 방은 ${G.Space.mode === 'fp' ? '위에서 내려다볼 수도' : '1인칭으로도 볼 수'} 있어요 · 오른쪽 위 <b>메뉴</b>의 시점 바꾸기${coarse ? '' : '(V)'}</small>`, 3200);
        const b = $('btn-view');
        if (b) { b.classList.remove('blink'); void b.offsetWidth; b.classList.add('blink'); setTimeout(() => b.classList.remove('blink'), 2600); }
        if (G.Menu) G.Menu.blink();
      }, at);
      at += 3500;
    }
  }

  // ---------- 장소 이름: 들어올 때 화면 가운데 위에 떴다가 사라진다. 시각이 바뀌면 아래 줄에 작게. ----------
  function showPlace(sub) {
    if (G.Post?.isCase(cur)) return;
    const el = $('place-name');
    if (!el || !cur || !$('screen-play').classList.contains('active')) return;
    const name = cur.stage.place || cur.stage.title || '';
    if (!name && !sub) return;
    if(!sub&&G.Casebook?.active(cur)){
      const chapter=G.Themes.chapterOf(cur.themeId,cur.n);
      const p=G.Casebook.progress(cur);
      sub=(chapter>=0?(chapter+1)+'장 · ':'')+p.done+'/'+p.total+'곳 해결';
    }
    el.innerHTML = `<b>${G.UI.esc(name)}</b>${sub ? `<small>${G.UI.esc(sub)}</small>` : ''}`;
    el.hidden = false;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(showPlace.t);
    showPlace.t = setTimeout(() => { el.hidden = true; el.classList.remove('show'); }, 3700);
  }
  const phaseLabel = (id) => { const ph = cur && cur.stage.phases && cur.stage.phases.find((x) => x.id === id); return ph ? ph.label : ''; };

  function refresh() {
    if (!cur) return;
    const { stage, st } = cur;
    $('bag-count').textContent = st.inv.length || '';
    const held = $('held');
    if (st.held && st.inv.includes(st.held)) {
      const it = item(st.held);
      const ic = it.model ? `<img src="${G.Thumb.url(itemModel(it))}" alt="">` : it.icon;
      held.innerHTML = `<span>손에 든 것</span>${ic}<b>${it.name}</b><button title="내려놓기">✕</button>`;
      held.hidden = false;
      held.querySelector('button').onclick = () => { st.held = null; G.Save.persist(); refresh(); };
    } else held.hidden = true;
    const ph = $('play-phase');
    if (cur.metric && stage.phases && stage.phaseHud) {
      const p = stage.phases.find((x) => x.id === st.phase) || stage.phases[0];
      ph.hidden = false;
      ph.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>${p.label}`;
    } else ph.hidden = true;
  }

  // 시각 바꾸기(같은 방의 다른 시각)
  function cyclePhase() {
    const { stage, st } = cur;
    const i = stage.phases.findIndex((x) => x.id === st.phase);
    setPhase(stage.phases[(i + 1) % stage.phases.length].id);
  }
  function setPhase(id) {
    const { stage, st } = cur;
    st.phase = id;
    const p = stage.phases.find((x) => x.id === id);
    const wrap = $('stage-wrap');
    wrap.classList.remove('phase-flash'); void wrap.offsetWidth; wrap.classList.add('phase-flash');
    setTimeout(() => G.Space.refresh(), 180);
    G.Save.persist(); refresh();
    G.UI.toast(`<b>${p.label}</b> ${p.note || ''}`);
    showPlace(p.label);
  }

  // ---------- 실제 치수 방: 조사 ----------
  // 을/를: 이름 끝 글자(끝의 괄호 풀이는 빼고)에 받침이 있으면 앞(을), 없으면 뒤(를). 한글이 아니면 둘 다
  const josa = (w, a, b) => G.UI.josa(w, a, b);
  const asHtml = (t) => (!t ? '' : /^\s*</.test(t) ? t : `<p>${t}</p>`);
  const plain = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };

  function lookOf(p, record = false) {
    // 조사창에 실제로 열리는 문단만 기록한다. 미리보기와 소품 정의 자체는 기록하지 않는다.
    const visible = [asHtml(typeof p.look === 'function' ? p.look(cur.st) : p.look)];
    (p.looks || []).forEach((l) => { if (!l.if || cond(l.if)) visible.push(asHtml(l.text)); });
    if (record) journal(p, visible);
    return visible.join('') || '<p>특별히 눈에 띄는 것은 없다.</p>';
  }

  function journal(p, visible) {
    const { themeId, n } = cur;
    const save = G.Save.theme(themeId);
    save.journal = save.journal || [];
    const k = `${n}:${p._id}:${cur.st.phase || ''}`;
    const lines = visible.filter(Boolean).map(plain).filter(s => s && s !== '특별히 눈에 띄는 것은 없다.');
    if (!lines.length) return;
    const previous = save.journal.find(x => x.k === k);
    if (previous) {
      // Re-reading an edited, static observation must not append the earlier
      // wording as a second witness statement. Preserve evolving observations.
      if (/^(05|06|09|10|15|17)-/.test(themeId) && typeof p.look === 'string' &&
          !p.looks?.length && lines.length===1 && !previous.text?.includes('\n')) {
        if (previous.text!==lines[0]) {
          previous.text=lines[0];
          previous.updatedAt=Date.now();
        }
        return;
      }
      // 판 181 이전의 잘린 기록도 복구한다. 상태가 바뀌어 사라진 옛 증언은 지우지 않는다.
      let text = previous.text || '';
      if (text.endsWith('…')) {
        const full = plain(visible.join(''));
        if (full.startsWith(text.slice(0,-1))) text = full;
      }
      for (const line of lines) {
        if (!text.includes(line)) text += (text ? '\n' : '') + line;
      }
      if(previous.text!==text){
        previous.text=text;
        previous.updatedAt=Date.now();
      }
      return;
    }
    const text = lines.join('\n');
    save.journal.push({ k, n, name: G.Space.nameOf(p) + (cur.st.phase && cur.stage.phases ? ` (${(cur.stage.phases.find((x) => x.id === cur.st.phase) || {}).label})` : ''), text, at: Date.now() });
  }

  // say: 행동의 결과 글(있으면 조사 기록의 새 장으로), label: 그 행동 이름(새 장 맨 위에 적는다)
  function sceneTools(p,actions) {
    if(cur.themeId!=='01-yellow-room'||!p.use)return;
    const {st}=cur, owner=cur, garden=G.Guidance.garden(cur);
    for(const id of Object.keys(p.use)){
      if(!st.inv.includes(id))continue;
      let label=item(id).name+' 사용하기';
      if(garden){
        if(garden.matched)continue;
        if(id==='paper'){
          if(garden.copied)continue;
          label='종이로 본뜨기';
        }else if(id==='tpl_boot'){
          if(!garden.copied||p.id===st.flags.bootSource||(p.id==='bush'&&!st.flags['bush.open']))continue;
          label='발자국 본과 대조하기';
        }
      }
      actions.push({label,primary:!actions.some(a=>a.primary),onClick:()=>{if(cur===owner)tryItem(p,id)}});
    }
  }
  function examine(o, say, label, extra, returning=false) {
    if (!cur.metric) return examineLegacy(o);
    if (!cur.beganSearch) {
      cur.beganSearch=true;
      const hints=G.Save.data.how2;
      if (hints && cur.themeId!==G.Tutorial.id && !G.Space.observationActive?.()) hints.field192=true;
    }
    if (!returning&&!say&&!cur.st.held) G.Direction?.inspect(cur,o);
    if (o.trace) return G.traceExamine(cur, o, refresh);
    const p = o, { st } = cur;
    const sketch = () => G.VisualEvidence?.clue(cur,p) || '';
    const sayPage = (got) => (say ? `${label ? `<h4 class="page-act">${G.UI.esc(plain(label))}</h4>` : ''}<div class="say">${asHtml(say)}</div>${sketch()}${extra || ''}${got}` : null);
    if (cur.themeId!=='01-yellow-room' && !returning && st.held && !say && st.inv.includes(st.held) && useItem(p)) return;
    if (p._clue === false && !say) return poke(p);   // 조사 문구가 없는 장식 소품: 들여다보기 + 반응 멘트
    const found = () => {};   // 처음 본 것만으로는 쿵이 없다(단서인지 알려 주지 않는다). 쿵은 행동으로 무엇을 해냈을 때(act·useItem)
    noteObservation(p);
    const waiting = lockOn(p) && !st.flags[`${p.lock.id}_open`] && !needMet(p);   // 문제가 아직 뜨지 않는다(단서를 더 보고 와야)
    if (lockOn(p) && !st.flags[`${p.lock.id}_open`] && !waiting) {
      const openLock = () => G.Locks.open({ id: p._id, _id: p._id, model:p.model, name: G.Space.nameOf(p), lock: p.lock });
      // 묘사가 있는 자물쇠 물건은 먼저 살펴보고, 버튼으로 자물쇠를 연다
      if (!p.look && !p.looks) return openLock();
      st.seen[p._id] = true;
      const look = lookOf(p, true);
      if (G.Cards) G.Cards.seen(cur, p, cond);
      const got = G.Cards ? G.Cards.takeHtml() : '';
      const study=G.Studies186?.info(G.Instruments186.key(cur,p.lock));
      const acts = [{ label: study && cur.themeId!=='01-yellow-room'?'관찰 대조하기':p.lock.button || '자물쇠 풀기', primary: true, onClick: openLock }];
      const available=(p.actions || []).filter((a) => (!a.if || cond(a.if)) && (a.revisit==null || canRevisit(a.revisit)));
      available.forEach((a) => acts.push({ label: a.label, onClick: () => act(p, a) }));
      // Show a fresh observation first without gating the desk.
      const next=study?available.findIndex(a=>a.set&&!st.flags[a.set]):-1;
      if(next>=0){
        acts[0].primary=false;
        acts[next+1].primary=true;
        acts.unshift(...acts.splice(next+1,1));
      }
      if (isDoor(p)&&!p.lock.need?.requireCards) acts.push({ label: DOOR_LABEL, onClick: () => openDoor(p) });
      sceneTools(p,acts);
      G.Casebook?.actions(cur,p,acts);
      acts.push({ label: '들여다보기', quiet: true, onClick: () => inspectProp(p) });
      G.Save.persist(); refresh();
      const step=G.Guidance.recheck(cur,p.lock.id);
      const describe=p.lock.id==='route'&&G.Guidance.garden(cur)?.name==='explain';
      const nextLine=step?.line||(describe?'다르작에게 말을 거세요. 약도에 길을 짚어 주세요.':'');
      const guide=nextLine?'<div class="say">'+asHtml(nextLine)+'</div>':'';
      G.UI.modal({ title: G.Space.nameOf(p), html: guide+sketch() + look + (say ? '' : got), say: sayPage(got), actions: acts, focus: p });
      return found();
    }
    st.seen[p._id] = true;
    const look = lookOf(p, true);
    if (G.Cards) G.Cards.seen(cur, p, cond);
    const got = G.Cards ? G.Cards.takeHtml() : '';
    const actions = [];
    if (G.Post.isCase(cur) && G.Post.interact(cur,p,solve)) return;
    if (p.take && !st.flags['got_' + p.take]) actions.push({ label: '가져가기', primary: true, onClick: () => take(p) });
    (p.actions || []).filter((a) => (!a.if || cond(a.if)) && (a.revisit==null || canRevisit(a.revisit))).forEach((a) => actions.push({ label: a.label, primary: !!a.primary, onClick: () => act(p, a) }));
    // 자유 탐색(시험)은 모든 문이 열려 있다. 다만 단서를 더 보고 오라는 문 앞에서는 앞세우지 않는다
    if (isDoor(p)&&!(waiting&&p.lock.need.requireCards)) actions.push({ label: DOOR_LABEL, primary: !waiting && !actions.some((a) => a.primary), onClick: () => openDoor(p) });
    sceneTools(p,actions);
    G.Casebook?.actions(cur,p,actions);
    actions.push({ label: '들여다보기', quiet: true, onClick: () => inspectProp(p) });
    if(actions.length===1&&!G.Post.isCase(cur))actions.push({label:'계속 조사'});
    G.Save.persist(); refresh();
    if(waiting&&p.lock.need.requireCards){
      const cards=G.Cards.list(cur.themeId).filter(x=>p.lock.cards.includes(x.id));
      const progress = '<p class="trace-count">확인한 흔적　<b>'+cards.length+' / '+p.lock.cards.length+'</b></p>';
      const garden=G.Guidance.garden(cur);
      const detail='<div class="say">'+asHtml(garden?.line||p.lock.need.say)+'</div>';
      return G.UI.modal({title:G.Space.nameOf(p),html:detail+progress+sketch()+look,actions,focus:p});
    }
    const wait = waiting && p.lock.need.say ? `<div class="say">${asHtml(remainingObservation(p.lock))}</div>` : '';
    // On short screens a long observation can push the entire clue below the fold.
    const step=G.Guidance.garden(cur);
    let advice='';
    if(step && !say){
      if(step.name==='rub'&&p.use?.paper)advice='종이로 본을 떠요. 수첩 고정은 선택이에요.';
      else if(step.name==='compare'&&p.id===st.flags.bootSource)advice='여기서 본을 떴어요. '+step.line;
      else if(step.name==='compare'&&p.use?.tpl_boot&&(p.id!=='bush'||st.flags['bush.open']))advice='이 자국에 본을 포개고 뒤축을 맞춰 보세요.';
      else if(step.name==='explain'&&cur.stage.cards.some(card=>card.at===p.id))advice=step.line;
    }
    if(say&&p.id==='bush'&&step?.name==='explain'&&!say.includes(step.line))say+=' '+step.line;
    if(say&&cur.themeId==='16-d-zaka'&&cur.n===9&&['suzuri','hanshi0','hanshi1'].includes(p.id)&&!st.flags.accused){
      const task=G.Guidance.recheck(cur,'accuse');
      if(p.id!=='hanshi0')say+=' '+(task?.line||'유카타를 다시 조사해 추리를 이어 가세요.');
    }
    const note = wait && !p.lock.need.after ? wait + sketch() + look : (advice?'<div class="say">'+asHtml(advice)+'</div>':'')+sketch()+look+wait;
    G.UI.modal({ title: G.Space.nameOf(p), html: note + (say ? '' : got), say: sayPage(got), actions, focus: p });
    found();
  }

  // ---------- 자유 탐색(시험, G.FREE): 문을 열고 이웃 공간으로(design/14) ----------
  // 문 같은 소품: 모델 이름이 …-door·…-gate(열쇠 door-key 등은 아님), 또는 이름(괄호 뺀)이 "…문"·"…현관"으로 끝나는 것.
  // 갈 곳은 테마 순서의 앞뒤 공간. 문 이름의 낱말이 한쪽 공간의 제목·장소와만 겹치면 그쪽으로 바로, 아니면 두 공간 이름을 고르게 한다.
  const DOOR_LABEL = '문을 열고 들어간다';
  const DOOR_MODEL = /(?:^|[-_])(door|doors|gate|gates|doorway|entrance)$/i;
  function isDoor(p) {
    if (!G.FREE || !cur || !cur.metric || !p || !p.model || p.noDoor) return false;   // noDoor: 방 데이터가 직접 다루는 문(연습 방)
    if (DOOR_MODEL.test(p.model.split(':').pop())) return true;
    const nm = String(p.name || '').replace(/\([^)]*\)/g, '').trim();
    return /(문|현관)$/.test(nm) && !/(key|letter|paper|note|template)/i.test(p.model);
  }
  function doorWays() {
    const { themeId, n } = cur;
    const t = G.Themes.get(themeId);
    if (!t) return [];
    const i = t.rooms.findIndex((r) => r.n === n);
    const made = (r) => !!r && ((G.ROOM_INDEX[themeId] || []).includes(r.n) || !!G.Themes.roomData(themeId, r.n));
    return [t.rooms[i - 1], t.rooms[i + 1]].map((r, k) => (made(r) ? { r, back: k === 0, data: G.Themes.roomData(themeId, r.n) } : null)).filter(Boolean);
  }
  const placeText = (r, d) => `${r ? r.title : ''} ${d ? `${d.title || ''} ${d.place || ''}` : ''}`;
  const doorWords = (s) => String(s || '').replace(/[()\uFF08\uFF09·,.]/g, ' ').split(/\s+/).map((w) => w.replace(/(문|쪽|의|과|와|으로|로)$/, '')).filter((w) => w.length >= 2);
  function pickWay(p, ways) {
    if (ways.length === 1) return ways[0];
    const here = placeText(G.Themes.get(cur.themeId).rooms.find((r) => r.n === cur.n), cur.stage);
    const words = doorWords(p.name).filter((w) => !here.includes(w));
    const score = ways.map((w) => words.filter((x) => placeText(w.r, w.data).includes(x)).length);
    // 현관·바깥으로 나가는 문: 실내에서, 이웃 중 바깥 공간이 하나뿐이면 그쪽
    if (/현관|대문|정문|바깥|밖/.test(p.name || '') && !cur.stage.outdoor) {
      const outs = ways.map((w) => !!(w.data && w.data.outdoor));
      if (outs.filter(Boolean).length === 1) score[outs.indexOf(true)] += 1;
    }
    if (score[0] !== score[1]) return ways[score[0] > score[1] ? 0 : 1];
    return null;
  }
  function openDoor(p) {
    const ways = doorWays();
    if (!ways.length) return G.UI.toast('문을 열어 보았지만, 이어진 공간은 아직 만들고 있다.');
    const w = pickWay(p, ways);
    if (w) return goThrough(w.r.n);
    const esc = G.UI.esc;
    G.UI.modal({
      title: G.Space.nameOf(p), html: '<p>문 너머로 어디로 갈까?</p>',
      actions: ways.map((x) => ({ label: x.back ? `← ${esc(x.r.title)}` : `${esc(x.r.title)} →`, primary: !x.back, onClick: () => goThrough(x.r.n) })),
    });
  }
  // 문 열기 연출(시안): 삐걱 소리와 함께 화면이 어두워졌다가 다음 공간에서 밝아진다
  function goThrough(n) {
    if (!cur) return;
    const themeId = cur.themeId;
    const ticket = entryTicket;
    sfx('creak');
    G.Save.persist();
    let v = $('door-veil');
    if (!v) { v = document.createElement('div'); v.id = 'door-veil'; v.hidden = true; document.body.appendChild(v); }
    v.hidden = false; v.classList.remove('out'); void v.offsetWidth; v.classList.add('in');
    setTimeout(() => {
      if (ticket === entryTicket) start(themeId, n);
      v.classList.remove('in'); v.classList.add('out');
      setTimeout(() => { v.hidden = true; v.classList.remove('out'); }, 560);
    }, 380);
  }

  // ---------- 장식 소품: 들여다보기 창 + 반응 멘트(G.Reactions, 없으면 기본 멘트) ----------
  const DEFAULT_LINE = '특별한 것은 없다.';
  let pokeSeq = 0;
  const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  function react(fn, ...args) {
    const R = window.G && G.Reactions;
    if (!R || typeof R[fn] !== 'function') return null;
    try { return R[fn](...args); } catch (e) { console.warn('반응 멘트 오류:', e); return null; }
  }
  // 열기·켜기는 상태 버튼이 맡으므로, 같은 뜻의 행동 버튼은 빼고 그 멘트만 빌려 쓴다
  const TOGGLE_VERB = { open: /^(open|close|openclose)$|열|닫/, lit: /^(light|lit|switch|on|off|lamp)$|켜|끄/ };
  // 행동 종류: 반응 라이브러리의 행동 id(맞는 것이 없으면 버튼 이름)로 엔진이 할 일을 고른다. 앞에 있는 것이 먼저.
  const KINDS = [
    ['search', /^(search|rummage|dig)$|뒤지/], ['skim', /^(skim|browse|flip|scan)$|훑/], ['move', /^(move|push|shift)$|옮기|옮겨|밀어/],
    ['under', /^(under|beneath)$|밑/], ['shake', /^shake$|흔들/], ['knock', /^(knock|tap)$|두드/], ['break', /^(break|smash)$|깨|부수/],
    ['touch', /^(touch|feel)$|만지/], ['talk', /^talk$|말 걸/], ['look', /^(look|zoom|magnify)$|돋보기/],
  ];
  const kindOf = (v) => { const k = KINDS.find(([, re]) => re.test(v.id)) || KINDS.find(([, re]) => re.test(v.label)); return k ? k[0] : 'other'; };
  const SOUND_OF = { search: 'rustle', skim: 'flip', move: 'scrape', under: 'rustle', shake: 'rustle', knock: 'knock', break: 'tap', touch: 'tap', other: 'tap' };
  const sfx = (n) => { if (n && G.Sound) G.Sound.play(n); };
  // 깜짝 장면은 테마당 두 번까지만(테마 상태에 센다)
  function surpriseOf(cat, verbId) {
    const t = G.Save.theme(cur.themeId);
    if (!cat || (t.surprises || 0) >= 2) return null;
    const s = react('surprise', cat, verbId);
    if (!s || !s.line) return null;
    t.surprises = (t.surprises || 0) + 1; G.Save.persist();
    return s;
  }
  let skimRun = null;

  // 뒤지기: 그 물건에서 나오는 것(반응 라이브러리 contents). 처음 뒤질 때 한 번 정해 방 저장(st.dig)에 둔다.
  function digOf(p, cat) {
    const st = cur.st;
    st.dig = st.dig || {};
    const d = (st.dig[p._id] = st.dig[p._id] || {});
    if (!d.items || !d.items.length) {
      const c = G.catalog(cur.themeId) || {};
      const got = cat ? react('contents', cat, { country: c.country, era: c.era, year: c.year, theme: cur.themeId, seed: `${cur.themeId}:${p._id}` }) : null;   // 같은 가구는 늘 같은 내용물
      d.items = (Array.isArray(got) ? got : []).filter((it) => it && it.name).slice(0, 14).map((it) => ({ name: String(it.name), line: String(it.line || '') }));
      d.seen = d.seen || [];
    }
    return d;
  }

  function poke(p, said) {
    const id = p.model.includes(':') ? p.model : `${cur.themeId}:${p.model}`;
    const def = G.PropLib.get(id);
    const cat = react('category', id, def);
    let verbs = cat ? react('verbs', cat) : null;
    if (!Array.isArray(verbs)) verbs = cat ? [] : [{ id: 'touch', label: '만지기' }];
    verbs = verbs.filter((v) => v && v.id && v.label);
    const tg = G.Space.toggles(p), tgVerb = {};
    Object.keys(tg).forEach((k) => { const v = verbs.find((x) => TOGGLE_VERB[k].test(x.id) || TOGGLE_VERB[k].test(x.label)); if (v) tgVerb[k] = v.id; });
    verbs = verbs.filter((v) => !Object.values(tgVerb).includes(v.id));
    const esc = G.UI.esc;
    const lineOf = (verb) => { const s = cat ? react('line', cat, verb, hash(p._id + verb) + ++pokeSeq) : null; return s ? String(s).trim() : ''; };
    const html = (t) => `<p class="react-line">${esc(t || DEFAULT_LINE)}</p>`;
    const say = (t) => G.Inspect.say(html(t));
    // 꺼낸 것 카드 목록(이미 본 것은 흐리게)
    const digHtml = (top, d, hi) => `<p class="react-line">${top}</p><div class="dig-list">${d.items.map((it, i) =>
      `<button class="dig-card${d.seen.includes(i) ? ' seen' : ''}${i === hi ? ' on' : ''}" data-dig="${i}">${esc(it.name)}</button>`).join('')}</div>`;
    const openItem = (i) => {
      const d = digOf(p, cat), it = d.items[i];
      if (!it) return;
      skimRun = null;
      if (!d.seen.includes(i)) d.seen.push(i);
      G.Save.persist();
      sfx('rustle'); G.Inspect.respond();
      G.Inspect.say(digHtml(`<b>${esc(it.name)}</b> ${esc(it.line || '별다른 것은 없다.')}`, d, i));
    };
    const openDig = (v) => {
      const d = digOf(p, cat);
      if (!d.items.length) return say(lineOf(v.id) || '뒤져 보았지만 아무것도 나오지 않았다.');
      G.Inspect.say(digHtml(esc(lineOf(v.id) || '하나씩 꺼내 본다.'), d));
    };
    // 책장: 칸을 빠르게 넘기며 제목만 훑는다. 눈에 띄는 것은 카드를 눌러 펼친다.
    const runSkim = (v) => {
      const d = digOf(p, cat);
      if (!d.items.length) return say((v && lineOf(v.id)) || '꽂힌 것이 없다.');
      const run = (skimRun = {});
      let i = 0;
      const step = () => {
        if (skimRun !== run || !G.Inspect.open) return;
        if (i >= d.items.length) { skimRun = null; G.Save.persist(); G.Inspect.say(digHtml('칸을 다 훑었다. 눈에 띄는 것을 눌러 펼쳐 본다.', d)); return; }
        if (!d.seen.includes(i)) d.seen.push(i);
        sfx('flip');
        G.Inspect.say(digHtml(`<b>${esc(d.items[i].name)}</b>`, d, i));
        i++; setTimeout(step, 420);
      };
      step();
    };
    const doVerb = (v) => {
      const kind = kindOf(v);
      skimRun = null;
      G.Inspect.respond();
      // 깜짝 장면(테마당 한두 번): 그 효과를 방에서 보여 주고 멘트를 바꾼다
      const s = kind === 'skim' ? null : surpriseOf(cat, v.id);
      if (s && s.line) {
        if (kind === 'shake') G.Space.shake(p, s.fx || null);
        else { if (kind === 'move') G.Space.nudge(p); if (s.fx) G.Space.fx(s.fx, p); G.Space.reach(p,kind==='move'?'push':null); }
        sfx('surprise'); sfx({ mouse: 'squeak', bird: 'flap', leaves: 'rustle', bug: 'rustle' }[s.fx]);
        say(s.line); G.Inspect.fx(s.fx || 'shake'); G.Inspect.peek(1500);
        return;
      }
      sfx(SOUND_OF[kind]);
      if (kind === 'search') return openDig(v);
      if (kind === 'skim') return runSkim(v);
      if (kind === 'move') {
        const ok = G.Space.nudge(p);
        say(ok ? lineOf(v.id) || '조금 밀어 보았다. 밑에는 먼지뿐.' : G.Space.canMove(p) ? '더 밀 자리가 없다.' : lineOf(v.id) || '꿈쩍도 하지 않는다.');
        if (ok) G.Inspect.peek(1000);
        return;
      }
      if (kind === 'under') { const ms = G.Space.under(p, 1500); say(lineOf(v.id)); if (ms) G.Inspect.peek(ms + 150); return; }
      if (kind === 'shake') { G.Space.shake(p, null); say(lineOf(v.id)); G.Inspect.peek(1300); return; }
      if (kind === 'break') return say(lineOf(v.id) || '탐정은 증거를 부수지 않는다. …아마도.');   // 아무것도 부수지 않는다
      say(lineOf(v.id));
    };
    // 반응 행동은 들여다보기의 손동작이 부른다(버튼 없음). 말 걸기만 버튼으로 남기고, 깨기는 뺀다.
    const gOf = (v) => { const k = kindOf(v); return k !== 'other' ? k : /^open$/.test(v.id) ? 'open' : /^(light|lit)$/.test(v.id) ? 'lit' : 'touch'; };
    const gestures = verbs.filter((v) => !['talk', 'break'].includes(kindOf(v))).map((v) => ({ label: v.label, gesture: gOf(v), onClick: () => doVerb(v) }));
    const actions = verbs.filter((v) => kindOf(v) === 'talk').map((v) => ({ label: v.label, onClick: () => doVerb(v) }));
    // 책장은 뒤지기만 있어도 "칸 훑어보기"를 붙인다
    if (!verbs.some((v) => kindOf(v) === 'skim') && verbs.some((v) => kindOf(v) === 'search') && /book|책/i.test(String(cat)))   // 반응 라이브러리의 'bookcase'(유리장 'shelf'는 아님)
      gestures.push({ label: '칸 훑어보기', gesture: 'skim', onClick: () => { G.Inspect.respond(); runSkim(null); } });
    const LBL = { open: ['열기', '닫기'], lit: ['켜기', '끄기'] };
    const FALL = { open: ['열었다.', '닫았다.'], lit: ['불을 켰다.', '불을 껐다.'] };
    Object.keys(tg).forEach((k) => actions.push({ label: LBL[k][tg[k] ? 1 : 0], primary: true, gesture: k === 'open' ? (tg[k] ? 'close' : 'open') : 'lit', onClick: () => {
      const on = !tg[k];
      skimRun = null;
      G.Space.setLocal(p, k, on);   // 모델을 바꾸고, 등불이면 그 자리의 빛도 켜고 끈다
      G.Space.reach(p);
      G.Save.persist();
      sfx(k === 'open' ? 'creak' : 'click');
      const s = on ? surpriseOf(cat, tgVerb[k] || (k === 'open' ? 'open' : 'light')) : null;   // 장롱을 열자 먼지가 풀썩 등
      if (s) { G.Space.fx(s.fx, p); sfx('surprise'); sfx({ mouse: 'squeak', bird: 'flap' }[s.fx]); }
      poke(p, s ? s.line : (tgVerb[k] && lineOf(tgVerb[k])) || FALL[k][on ? 0 : 1]);   // 바뀐 모양으로 다시 띄운다(보던 각도는 그대로)
      if (s) G.Inspect.fx(s.fx || 'shake');
      G.Inspect.peek(900);
    } }));
    if (isDoor(p)) actions.push({ label: DOOR_LABEL, primary: true, onClick: () => { G.Inspect.close(); openDoor(p); } });   // 자유 탐색(시험)
    G.Inspect.show({ model: id, kind: def && def.kind, opts: inspectOptions(p,id), title: G.Space.nameOf(p), html: html(said || lineOf('look')), actions, gestures });
    $('insp-body').onclick = (ev) => { const b = ev.target.closest && ev.target.closest('[data-dig]'); if (b) openItem(+b.dataset.dig); };
  }

  const list = (v) => (!v ? [] : Array.isArray(v) ? v : String(v).split(',').map((s) => s.trim()).filter(Boolean));
  function apply(a) {
    const { st, stage } = cur;
    const phase0 = st.phase;
    list(a.set).forEach((f) => { const [o, k] = flagBox(f); o[k] = true; });
    list(a.unset).forEach((f) => { const [o, k] = flagBox(f); delete o[k]; });
    list(a.toggle).forEach((f) => { const [o, k] = flagBox(f); o[k] = !o[k]; });
    list(a.give).forEach(give);
    list(a.drop).forEach((id) => { st.inv = st.inv.filter((x) => x !== id); if (st.held === id) st.held = null; });
    if (a.phase) st.phase = a.phase;
    if (a.solve) { const owner=cur; setTimeout(() => { if(cur===owner)solve() }, 300); }
    G.Space.refresh();
    G.Save.persist(); refresh();
    if (stage.onChange) stage.onChange(st);
    if (a.phase && st.phase !== phase0) showPlace(phaseLabel(st.phase));
  }
  function give(id) {
    const { st, stage } = cur;
    st.flags['got_' + id] = true;
    if (!st.inv.includes(id)) st.inv.push(id);
    if (G.Cards && cur.metric) G.Cards.got(cur, id);
    const it = item(id);
    if (it) G.UI.toast(`가방에 넣었다: <b>${it.name}</b>`);
    if (G.FX) G.FX.item();
  }
  const achieved = (a) => !!(a && (a.set || a.give || a.toggle)) && !a.solve;
  function canRevisit(n) {
    if(!cur || !Number.isInteger(n) || n===cur.n)return false;
    const save=G.Save.theme(cur.themeId);
    return !!(save.cleared?.[n]||save.states?.[n]) && G.Sampler.canEnter(cur.themeId,n);
  }
  function act(p, a) {
    if(a.revisit!=null){
      if(!canRevisit(a.revisit))return;
      G.UI.hide(); G.Save.persist(); return G.Play.start(cur.themeId,a.revisit);
    }
    noteObservation(p, a);
    G.Direction?.act(cur,p,a);apply(a); if (G.Cards) G.Cards.acted(cur, p, a); examine(p, a.say || '<p>…</p>', a.label); if (achieved(a) && !a.give && G.FX) G.FX.found(); }   // 물건을 얻으면 give 가 퐁을 낸다
  // 가방 속 물건을 직접 쓰는 행동
  function itemAct(id, a) {
    const it = item(id);
    apply(a);
    if (a.phase && cur.stage.phases) {
      const ph = cur.stage.phases.find((x) => x.id === a.phase);
      const wrap = $('stage-wrap'); wrap.classList.remove('phase-flash'); void wrap.offsetWidth; wrap.classList.add('phase-flash');
      if (ph) G.UI.toast(`<b>${ph.label}</b> ${ph.note || ''}`);
    }
    const lit=id==='dentou'&&a.set==='lit'&&cur.themeId==='04-injuu'&&cur.n===5&&cur.st.locks?.trail&&!cur.st.flags.noted;
    const message=lit?'들린 천장판을 다시 조사해 기록을 이어 가세요.':'';
    G.UI.modal({ title: it.name, html: `${a.say ? `<div class="say">${asHtml(a.say+(message?' '+message:''))}</div>` : ''}${thumbHtml(it)}${asHtml(it.look)}`, actions: [{ label: '가방으로', onClick: () => G.Bag.open() }, { label: '닫기', primary: true }] });
  }
  function take(p) {
    const it = item(p.take);
    apply({ give: p.take });
    // 가져가기도 조사 기록의 한 장: 물건 창과 버튼 줄은 그대로, 위쪽만 넘어가며 가방에 넣은 물건(그림·설명)을 보여 준다
    if (it) examine(p, `<p>🎒 <b>${it.name}</b>${josa(it.name)} 가방에 넣었다.</p>`, '가져가기', `${thumbHtml(it)}${asHtml(it.look)}`);
  }
  // 손에 든 물건을 소품에 쓴다. 2026-12-10 시험: 한 번 쓰면 손에서 내려가 발자국 본을 세 곳에 대려면 매번 가방 → 본 → 들기를 반복했다.
  // → 다 써 없어지는(consume) 것이 아니면 계속 손에 든다. 맞지 않는 곳에서는 알림만 띄우고 보통 조사로 이어간다(든 채로 다른 것도 살핀다).
  // 쓴 결과로 새 물건 하나가 생겼고 그것이 이 공간 어딘가에 대 보는 물건이면(종이 → 발자국 본) 새 물건을 손에 쥐여 준다.
  const usableHere = (id) => (cur.stage.props || []).some((q) => q.use && q.use[id]);
  // Do not select a tool for the player. An unsuccessful trial leaves the
  // original hand, page, and inventory untouched.
  function tryItem(p,id) {
    if(!cur?.metric||!cur.stage.props.includes(p)||!cur.st.inv.includes(id))return false;
    const old=cur.st.held;
    cur.st.held=id;
    if(useItem(p))return true;
    cur.st.held=old;
    return false;
  }
  function useItem(p, compared = false) {
    const { st } = cur;
    const id = st.held, u = p.use && p.use[id];
    if (!u) return false;
    if(id==='tpl_boot' && p.id==='bush' && !st.flags['bush.open']) return false;
    const garden = cur.themeId === '01-yellow-room' && cur.n === 1;
    const here = p.id || p._id;
    // A legacy self-comparison is not a match. Let the player replace it
    // when they actually start a new tracing, not when inspecting a hint.
    if(garden&&!compared&&(id==='paper'||id==='tpl_boot')&&st.flags.bootPair&&!G.Guidance.garden(cur).matched)delete st.flags.bootPair;
    // Older saves have the paper but no provenance. The player can make a new rubbing.
    if(garden && id==='tpl_boot' && here===st.flags.bootSource) {
      examine(p,'이 자국에서 뜬 본이다. 다른 곳에 남은 자국과 비교해 보자.','본을 뜬 자리');
      return true;
    }
    if (!compared && id === 'tpl_boot' && cur.themeId === '01-yellow-room' && cur.n === 1 && G.Fieldwork) {
      const owner = cur;
      G.Fieldwork.comparePrint(p, () => { if (owner === cur && st.held === id) useItem(p, true); }, () => {
        // Record the match when the paper lands, even if the player closes the close-up.
        if (owner!==cur || st.held!==id || !st.flags.bootSource || st.flags.bootPair ||
          !['pin','pout','bush','hedge'].includes(here) || here===st.flags.bootSource) return;
        st.flags.bootPair=st.flags.bootSource+'-'+here;
        G.Sound?.yellowCue?.('match');
        G.Save.persist(); refresh();
        G.FX?.found?.();
      },()=>{if(owner===cur){if(st.held===id)st.held=null;G.Save.persist();refresh();examine(p,null,null,null,true)}});
      return true;
    }
    if(garden && !compared && id==='paper' && u.give==='tpl_boot' && G.Fieldwork?.rubPrint){
      const owner=cur;
      const live=()=>owner===cur&&st.held===id&&st.inv.includes(id)&&!st.flags.bootPair;
      G.Fieldwork.rubPrint(p,()=>{
        if(live())useItem(p,true);
      },()=>{
        if(!live())return;
        st.held=null;G.Save.persist();refresh();examine(p,null,null,null,true);
      });
      return true;
    }
    if(garden && id==='paper' && u.give==='tpl_boot'){
      st.flags.bootSource=here;
      G.Sound?.yellowCue?.('rub');
      if(st.inv.includes('tpl_boot'))st.held='tpl_boot';
    }
    const match = garden && compared && id==='tpl_boot' && ['pin','pout','hedge','bush'].includes(here);
    if (u.consume) st.inv = st.inv.filter((x) => x !== id);
    const fresh = list(u.give).filter((g) => !st.flags['got_' + g] ||
      (garden&&g==='tpl_boot'&&id==='paper'&&!st.inv.includes(g)));
    apply(Object.assign({}, u, { give: fresh }));
    if (!st.inv.includes(id)) st.held = null;
    if (fresh.length === 1 && usableHere(fresh[0])) st.held = fresh[0];
    if(cur.themeId==='01-yellow-room')st.held=null;
    G.Save.persist(); refresh();
    if (G.Cards) G.Cards.used(cur, p, id);
    const extra = st.held && st.held !== id ? `<p class="held-note">✋ <b>${item(st.held).name}</b>${josa(item(st.held).name)} 손에 들었다. 쓸 곳을 누르면 대 본다.</p>` : '';
    const report = match && !st.flags.bootSource ? '어디서 뜬 본인지 기록이 없다. 종이와 가위로 새 본을 뜨자.' :
      match ? '오른쪽 뒤축에 징 하나가 비었다. 두 자국은 같은 장화다. '+G.Guidance.garden(cur).line :
      garden && id==='paper' ? '본을 떴다. '+G.Guidance.garden(cur).line : u.say;
    examine(p, report||'물건을 대 보았다.', `${item(id).name}${josa(item(id).name)} 썼다`, extra);
    if (achieved(u) && !u.give && G.FX) G.FX.found();
    return true;
  }
  function unlocked(obj) {
    const p = cur.stage.props.find((x) => x._id === obj._id);
    cur.st.flags[`${p.lock.id}_open`] = true;
    G.Breakthrough.record(cur,p.lock);
    apply(p.lock.then || {});
    const extra=G.Breakthrough.valid(cur)?G.Breakthrough.intermediate(cur,p.lock):'';
    const reaction=p.lock.then?.sayWhen?.find(row=>cond(row.if));
    examine(p, reaction?.text || p.lock.then?.say || '잠금이 풀렸다.', '단서를 확인했다', extra);
  }

  const thumbHtml = (it) => (it && it.model ? `<img class="thumb-lg" src="${G.Thumb.url(itemModel(it))}" alt="">` : '');

  function inspectOptions(p,id) {
    const opts=G.Space.optsOf(p);
    if (id !== 'common:person') return opts;
    return { ...opts, _who:{ theme:cur.themeId, id:p.id, name:p.name }, _npcPreview:true };
  }
  function inspectProp(p) {
    const id = p.model.includes(':') ? p.model : `${cur.themeId}:${p.model}`;
    const def = G.PropLib.get(id);
    const owner=cur;
    G.Inspect.show({ model: id, kind: def && def.kind, opts: inspectOptions(p,id), title: G.Space.nameOf(p), html: lookOf(p), onClose: () => {
      if(owner===cur)examine(p,null,null,null,true);
    } });
  }
  function inspectItem(id) {
    const it = item(id);
    if (!it || !it.model) return;
    const def = G.PropLib.get(itemModel(it));
    G.Inspect.show({ model: itemModel(it), kind: def && def.kind, opts: it.opts, title: it.name, html: asHtml(it.look), onClose: () => G.Bag.open() });
  }

  // ---------- 칸 좌표 연습 사건 ----------
  const itemName = (id) => item(id).name;
  function gain(o, parts) {
    const { st } = cur;
    if (!o.gives) return;
    const key = 'got_' + o.gives.item;
    if (st.flags[key]) { if (o.emptyText) parts.splice(0, parts.length, o.emptyText); return; }
    st.flags[key] = true;
    st.inv.push(o.gives.item);
    if (o.gives.text) parts.push(o.gives.text);
    parts.push(`<p>🎒 <b>${itemName(o.gives.item)}</b>${josa(itemName(o.gives.item))} 가방에 넣었다.</p>`);
  }
  function examineLegacy(o) {
    const { st } = cur;
    if (o.lock) {
      if (st.held) G.UI.toast('자물쇠에는 물건이 아니라 답이 필요하다.');
      return G.Locks.open(o);
    }
    if (st.held && useLegacy(o)) return;
    const parts = [];
    const opened = !o.needs || st.flags[o.needs.flag];
    if (!opened) parts.push(o.needs.lockedText);
    else { parts.push(o.needs && o.textAfter ? o.textAfter : (o.text || '')); gain(o, parts); }
    st.seen[o.id] = true;
    G.Save.persist(); refresh();
    G.UI.modal({ title: o.name, html: parts.join(''), focus: o });
  }
  function useLegacy(o) {
    const { st } = cur;
    const id = st.held;
    if (o.needs && o.needs.item === id && !st.flags[o.needs.flag]) {
      st.flags[o.needs.flag] = true;
      if (o.needs.consume) st.inv = st.inv.filter((x) => x !== id);
      st.held = null;
      const parts = [`<p>${o.needs.doneText}</p>`, o.textAfter || o.text || ''];
      gain(o, parts);
      st.seen[o.id] = true;
      G.Save.persist(); refresh();
      G.UI.modal({ title: o.name, html: parts.join(''), focus: o });
      return true;
    }
    G.UI.toast(`${itemName(id)}${josa(itemName(id), '은', '는')} 여기에 맞지 않는 것 같다.`);
    return false;
  }

  // ---------- 공통: 해결, 나가기, 힌트, 시간 ----------
  function stars(st, stage) {
    return G.Honors.points(stage.freeHints ? 0 : (st.hints||0));
  }

  // 결론 자물쇠를 풀면: 이야기 조각을 짧게 보여 주고 다음 공간으로 바로 넘어간다(장소 이름과 함께). 마지막 공간이면 엔딩.
  // 푼 공간의 상태는 지우지 않는다. 지나온 곳은 게임 안 지도 단추(공간 지도)에서 언제든 다시 간다.
  function solve(obj) {
    const { themeId, n, stage, st } = cur;
    if (stage.demo) return;
    if (G.Post.isCase(cur)) { cur = engine = null; return G.Post.exit(true); }
    if (G.Tutorial && themeId === G.Tutorial.id) return G.Tutorial.finish();   // 조작 연습을 마쳤다
    if (G.FX) G.FX.solve(G.Direction?.conclude(cur,obj));
    const save = G.Save.theme(themeId);
    const result = { stars: stars(st, stage), time: st.elapsed, wrong: st.wrong, hints: st.hints, at: Date.now() };
    const prev = save.cleared[n];
    if(prev && typeof prev==='object' && Number.isFinite(prev.hints))prev.stars=G.Honors.points(prev.hints);
    if (!prev || result.stars > prev.stars || (result.stars === prev.stars && result.time < prev.time)) save.cleared[n] = result;
    G.Experience?.complete?.(themeId);
    if(cur.metric)G.Atelier?.chapterDone?.();
    if (obj && obj.lock) st.flags[`${obj.lock.id}_open`] = true;   // 다시 와도 풀린 채로
    if(cur.themeId==='01-yellow-room'&&cur.n===1&&obj?.lock)G.Sound?.yellowCue?.('door');
    if(obj?.lock)G.Breakthrough.record(cur,obj.lock);
    if (cur.metric) {
      if (!prev && G.Casebook?.active(cur)) {
        const p=G.Casebook.progress(cur);
        if(!stage.fragment?.title&&!stage.fragment?.text)G.UI.toast(p.done+'/'+p.total+'곳 해결 · '+G.Honors.summary(G.Themes.get(themeId)).score+'점',2100);
      }
      return moveOn(themeId, n, stage, !prev, obj?.lock);
    }
    delete save.states[n];
    G.Save.persist();
    const t = G.Themes.get(themeId);
    const idx = t.rooms.findIndex((r) => r.n === n);
    const next = t.rooms[idx + 1];
    const nextMade = next && G.Themes.roomData(themeId, next.n);
    const allDone = t.rooms.every((r) => save.cleared[r.n]);
    const actions = [{ label: '서재로', onClick: leave }];
    if (allDone) actions.push({ label: '사건 해결', primary: true, onClick: () => { cur = null; G.Screens.finish(themeId); } });
    else if (nextMade) actions.push({ label: '다음 방', primary: true, onClick: () => start(themeId, next.n) });
    const f = stage.fragment || { title: '', text: '' };
    G.UI.modal({
      title: '문이 열렸다',
      html: `<p class="result-stars">${G.Honors.stars(result.stars)}</p>
        <p class="result-line">시간 ${G.Screens.fmtTime(result.time)} · 오답 ${result.wrong}회 · 힌트 ${result.hints}개</p>
        ${f.title ? `<div class="fragment"><h4>기록 ${n}. ${f.title}</h4><p>${f.text}</p></div>` : ''}
        ${next && !nextMade ? '<p style="color:var(--dim)">다음 방은 아직 만들고 있습니다.</p>' : ''}`,
      actions,
    });
  }

  function moveOn(themeId, n, stage, first, finalLock) {
    G.Save.persist();
    // A late chapter card, illustration or ad callback belongs to one visit.
    const visit = cur, ticket = entryTicket;
    const active = () => visit === cur && ticket === entryTicket;
    const t = G.Themes.get(themeId);
    const idx = t.rooms.findIndex((r) => r.n === n);
    const next = t.rooms[idx + 1];
    const made = next && ((G.ROOM_INDEX[themeId] || []).includes(next.n) || G.Themes.roomData(themeId, next.n));
    // 장 묶음: 같은 장 안이면 다음 공간으로 바로(이야기 조각은 가벼운 카드로), 장 끝이면 이야기 조각 → 상점 훅 → 다음 장 카드(start 가 띄운다)
    const ch = G.Themes.stages(themeId);
    const from = ch ? G.Themes.chapterOf(themeId, n) : -1, to = ch && next ? G.Themes.chapterOf(themeId, next.n) : -1;
    const inside = from >= 0 && from === to;
    const go = () => {
      if (!active()) return;
      if (!next) { cur = null; engine = null; G.Screens.finish(themeId); return; }
      if (!made) { leave(); G.UI.toast('다음 공간은 아직 만들고 있습니다.', 3200); return; }
      if (G.Sampler.inside(themeId,n) && !G.Sampler.inside(themeId,next.n)) {
        const save=G.Save.theme(themeId);
        if(save.at===undefined || from===G.Themes.chapterOf(themeId,save.at))save.at=next.n;
        G.Save.persist();
        return G.Sampler.end(leave);
      }
      if (first && ch && from >= 0 && to > from) return G.Shop.betweenStages(themeId, from, to, () => {
        if (active()) start(themeId, next.n);
      });
      start(themeId, next.n);
    };
    // 장 끝(처음 풀었을 때): 이야기 조각 뒤에 그 장의 진상 페이지(그림책 빈 페이지 한 장)를 펼친다
    const after = !inside && first && from >= 0 && G.Storybook && G.Storybook.truth ? () => {
      if (active()) G.Storybook.truth(themeId, from, go, next ? '이어서 조사' : '사건의 끝으로');
    } : go;
    const mark = first ? G.Honors.result(t,n)+G.Breakthrough.book(t,n,finalLock) : "";
    const f = stage.fragment;
    const record=f?.brief ? '<p>'+G.UI.esc(f.brief)+'</p><details><summary>기록 더 보기</summary><p>'+(f.text||'')+'</p></details>' : '<p>'+(f?.text||'')+'</p>';
    const page=(title)=>{
      const fragment='<div class="fragment">'+(title?'<h4>'+title+'</h4>':'')+record+'</div>';
      return f?.brief?fragment+mark:mark+fragment;
    };
    if (first && f && (f.title || f.text) && inside) {
      G.UI.modal({
        title: '사건 기록', cls: 'story light',
        html: page(f.title),
        actions: [{ label: '계속', primary: true }],
        after: (body) => { const x = body.querySelector('.fragment'); if (x && !f.brief) x.onclick = () => G.UI.hide(); },
        close: go,
      });
    } else if (first && f && (f.title || f.text)) {
      G.UI.modal({
        title: f.title || '', cls: 'story',
        html: page(),
        actions: [{ label: !next ? '사건의 끝으로' : !made ? '서재로' : ch ? '다음 장으로' : '다음 공간으로', primary: true }],
        close: after,   // 버튼·닫기·바깥 누르기 모두 다음으로(장 끝이면 진상 페이지를 거쳐)
      });
    } else if (inside) go();
    else after();
  }

  function leave() {
    ++entryTicket;
    if (G.Post.isCase(cur)) { cur = engine = null; return G.Post.exit(false); }
    if (cur?.themeId===G.Tutorial?.id&&G.Tutorial.active) G.Tutorial.stop();
    if (cur) G.Save.persist();
    const id = cur && cur.themeId;
    cur = null; engine = null;
    G.Screens.leaveTo(id);
  }

  // 이용한 단계 수는 방 단위로 유지한다. 장치를 옮겨도 같은 단계에 재과금하지 않는다.
  const FREE_HINTS = 1;
  // 이 공간의 결론 자물쇠: then 없이 바로 공간을 끝내는 자물쇠. 없으면 solve 행동의 조건에 걸린 자물쇠(then.set 깃발), 그것도 없으면 모든 자물쇠.
  // lock.if 가 거짓인(아직 나타나지 않은) 자물쇠는 처음부터 후보에서 뺀다.
  function conclusionLocks(stage) {
    const all = (stage.props || []).filter((p) => p.lock && p.lock.id && lockOn(p));
    const direct = all.filter((p) => !p.lock.then);
    if (direct.length) return direct;
    const finals = (stage.props || []).flatMap((p) => [...(p.actions || []), ...Object.values(p.use || {})]).filter((a) => a && a.solve);
    const toks = new Set(finals.flatMap((a) => String(a.if || '').split(/[&|]/).map((x) => x.trim().replace(/^!/, ''))).filter(Boolean));
    const via = all.filter((p) => list(p.lock.then.set).some((f) => toks.has(f)));
    return via.length ? via : all;
  }
  function answerHtml(L) {
    const sol = cur && cur.stage && cur.stage.solution ? `<div class="solution"><h4>풀이</h4><p>${cur.stage.solution}</p></div>` : '';
    if (Array.isArray(L.answer)) return `<table>${L.answer.map((a, i) => `<tr><td>${(L.labels || [])[i] || i + 1}</td><td><b>${G.UI.esc(a)}</b></td></tr>`).join('')}</table>${sol}`;
    return `<p class="answer-big">${G.UI.esc(L.answer)}</p>${sol}`;
  }
  function showAnswer(p) {
    G.UI.modal({
      title: `정답 · ${G.Space.nameOf(p)}`, cls: 'shop',
      html: answerHtml(p.lock),
      actions: [{ label: '힌트로', quiet: true, onClick: hint }, { label: '닫기', primary: true }],
    });
  }
  // 기존에 따로 구입한 기록만 명시적 확인을 거쳐 열 수 있다.
  function legacyAnswer(owner, p, sku) {
    if (cur !== owner || !G.Shop.has(sku)) return;
    G.UI.modal({
      title: '이전에 구입한 풀이',
      html: '<p>이 기록에는 정답이 적혀 있어요. 열어 볼까요?</p>',
      actions: [
        { label: '풀이 열기', quiet: true, onClick: () => { if (cur === owner && G.Shop.has(sku)) showAnswer(p); } },
        { label: '힌트로', primary: true, onClick: hint },
      ],
    });
  }
  const HINT_KIND = ['살필 곳', '단서 대조', '가설 검증'];
  function hint() {
    if (G.Post.isCase(cur)) return G.Post.help(cur);
    if (!cur) return;
    if (!cur.metric) return hintLegacy();
    const { themeId, n, stage, st } = cur;
    const hs = G.Guidance.forRoom(cur);
    const gates = stage.demo ? [] : conclusionLocks(stage);
    if (!hs.length && !gates.length) return G.UI.modal({ title: '힌트', html: `<p>${stage.demo ? '시범 방에는 풀어야 할 퍼즐이 없습니다. 마음껏 조사해 보세요.' : '이 방에는 힌트가 없습니다.'}</p>` });
    st.hints = Math.min(st.hints || 0, hs.length);
    // Route directions and the practice plate to the same lock as the prose.
    // A later lock, or one behind an unmet story condition, must stay hidden.
    const target = G.Guidance.target(cur);
    const focus = !stage.demo && target && (stage.props || []).find(p =>
      p.lock?.id === target && lockOn(p) && (!p.if || cond(p.if)));
    // Keep the investigation hints while the route and device demo are premature.
    const shut = focus && !st.flags[target + '_open'] && needMet(focus) && !G.Guidance.recheck(cur,target) ? [focus] : [];
    // A place, object or witness can itself be a candidate. Neither the label nor
    // a walk-to action should settle an identification question.
    const place = shut.length ? G.Guidance.place(cur, focus) : '';
    const namedTarget = !!place && place === G.Space.nameOf(focus);
    const where = namedTarget && st.hints>=2 ? `<p class="hint-where"><b>${G.UI.esc(place)}</b> 가까이에서 사물이나 이름표를 누르세요.</p>` : '';
    let html = hs.slice(0, st.hints).map((h, i) => `<div class="fragment"><h4>힌트 ${i + 1} · ${HINT_KIND[i] || '가설 검증'}</h4><p>${h}</p>${i === 1 ? where : ''}</div>`).join('')
      || `<p>아직 본 힌트가 없습니다.</p><p class="shop-note">먼저 살필 곳을 짚고, 단서를 비교한 뒤, 내 추리가 맞는지 확인할 방법을 알려드려요.</p>`;
    const actions = [];
    html = G.Honors.hint(cur)+html;
    const shown=st.hints;
    const open = () => { if(cur?.st!==st || st.hints!==shown || shown>=hs.length)return; st.hints=shown+1; G.Save.persist(); hint(); };
    if (st.hints < hs.length) {
      const k = st.hints + 1, sku = `hint:${themeId}:${n}:${k}`;
      if (k <= FREE_HINTS || G.Shop.adFree(themeId) || G.Shop.has(sku)) {
        if (k > FREE_HINTS) html += '<p class="shop-note">이미 이용할 수 있어 광고 없이 열립니다.</p>';
        actions.push({ label: `힌트 ${k} 보기 · ${HINT_KIND[k - 1] || '가설 검증'}`, primary: true, onClick: open });
      } else {
        const amount=G.Shop.offerPrice(sku);
        html += '<p class="shop-note">힌트 '+k+' · '+(HINT_KIND[k-1]||'가설 검증')+'<br>광고를 끝까지 보면 열려요. 중간에 닫아도 평점은 그대로예요.</p>';
        if(amount)actions.push({ label:G.UI.esc(amount)+' 결제', quiet: true, onClick: () => G.Shop.buy(sku, (ok) => (ok ? open() : hint()),amount) });
        actions.push({ label: `광고 보고 힌트 ${k} 보기`, primary: true, onClick: () => G.Shop.showAd('hint', (ok,closed) => !closed && (ok ? open() : hint()),themeId) });
      }
    } else {
      const owner = cur;
      gates.forEach(p => {
        const sku = `answer:${themeId}:${n}:${p.lock.id}`;
        if (G.Shop.has(sku)) actions.push({
          label: '구입한 풀이 · ' + G.UI.esc(G.Guidance.place(owner,p)), quiet: true,
          onClick: () => legacyAnswer(owner,p,sku),
        });
      });
    }
    if (shut.length && (st.hints>=1 || st.locks?.[target]) && !stage.demo && themeId!==G.Tutorial.id) {
      const gate=shut[0];
      html+='<p class="shop-note">장치 조작은 무료로 연습할 수 있어요. 힌트 횟수와 평점은 그대로예요.</p>';
      actions.push(G.Sampler.demo(cur,gate,hint));
    }
    G.UI.modal({ title: '힌트', html, actions });
  }

  // 옛 연습 사건도 같은 검증용 힌트를 쓴다.
  function hintLegacy() {
    const { stage, st } = cur;
    const hs = G.Guidance.forRoom(cur);
    if (!hs.length) return G.UI.modal({ title: '힌트', html: `<p>${stage.demo ? '시범 방에는 풀어야 할 퍼즐이 없습니다. 마음껏 조사해 보세요.' : '이 방에는 힌트가 없습니다.'}</p>` });
    const shown = hs.slice(0, st.hints).map((h, i) => `<div class="fragment"><h4>힌트 ${i + 1}</h4><p>${h}</p></div>`).join('');
    const more = st.hints < hs.length;
    const warn = stage.freeHints ? '이 방은 힌트를 써도 별점이 줄지 않습니다.' : '힌트를 쓰면 별점이 내려갑니다.';
    G.UI.modal({
      title: '힌트',
      html: (shown || '<p>아직 본 힌트가 없습니다.</p>') + (more ? `<p style="color:var(--dim);font-size:14px">${warn}</p>` : ''),
      actions: more ? [{ label: `힌트 ${st.hints + 1} 보기`, primary: true, onClick: () => { st.hints++; G.Save.persist(); hintLegacy(); } }] : [],
    });
  }

  // ---------- 지금 할 일(2026-12-10 매니아 시험): 자물쇠에 답할 단서가 모이면 화면 위에 한 줄. 누르면 그 자물쇠로 걸어간다 ----------
  // 모였다 = 자물쇠의 need 를 채웠고, 자물쇠에 쓰이는 단서 카드(lock.cards)를 다 모았다(카드가 없는 자물쇠는 need·todo 가 있을 때만).
  // 글은 방 데이터 lock.todo, 없으면 "단서가 모였다. ○○로(사람이면 ○○에게) 가 보자." lock.todoIf(조건식)가 있으면 그것도 참일 때만.
  const lockReady = (p) => !!(cur && cur.metric && p && p.lock && lockOn(p) && !cur.st.flags[`${p.lock.id}_open`] && needMet(p));
  function todoOf() {
    if (!cur || !cur.metric || G.FREE || (G.Tutorial && cur.themeId === G.Tutorial.id)) return null;
    const got = new Set(((G.Cards && G.Cards.list(cur.themeId)) || []).map((c) => c.id));
    for (const p of cur.stage.props || []) {
      if (!p.lock || !p.lock.id || (p.if && !cond(p.if)) || !lockReady(p)) continue;
      if (p.lock.todoIf && !cond(p.lock.todoIf)) continue;   // 방 데이터가 정한 때(쪽지를 얻은 뒤 등)
      const cards = p.lock.cards || [];
      if (cards.length ? !cards.every((id) => got.has(id)) : !(p.lock.need?.seen || p.lock.todo)) continue;
      const nm = G.Space.nameOf(p), who = /(^|:)person$/.test(p.model || '');   // 사람에게 답하는 자물쇠는 "○○에게"
      if(G.Guidance.recheck(cur,p.lock.id))continue;
      return { p, text: G.Guidance.garden(cur)?.line || p.lock.todo || `단서가 모였다. ${nm}${who ? '에게' : josa(nm, '으로', '로')} 가 보자.` };
    }
    return null;
  }
  function drawTodo() {
    const book=document.querySelector('[data-tool="inquiry"] span');
    if(book){
      const label='추리 수첩';
      if(book.textContent!==label) book.textContent=label;
    }
    const el = $('todo');
    if (!el) return;
    const t = cur?.st?.hints>0 ? todoOf() : null;
    if (!t) { el.hidden = true; el.dataset.k = ''; return; }
    const k = `${cur.themeId}:${cur.n}:${t.p._id}:${t.text}`;
    if (el.dataset.k !== k) {
      el.dataset.k = k;
      clearTimeout(el.foldTimer);
      el.classList.remove('folded');
      el.foldTimer=setTimeout(()=>{if(el.dataset.k===k)el.classList.add('folded')},4600);
      el.innerHTML = `<small>지금 할 일</small><span>${G.UI.esc(t.text)}</span><i>›</i>`;
      el.classList.remove('new'); void el.offsetWidth; el.classList.add('new');
    }
    el.onclick = () => {
      if(todoOf()?.p!==t.p)return;
      if(el.classList.contains('folded')){
        el.classList.remove('folded');
        el.foldTimer=setTimeout(()=>el.classList.add('folded'),4600);
      }else G.Space.goTo(t.p);
    };
    el.hidden = false;
  }

  let todoTimer = 0;
  function tick(dt) {
    if (!cur) return;
    if (G.Post.isCase(cur)) G.Post.tick(cur);
    else if (G.Tutorial?.active) G.Tutorial.tick(cur);
    cur.st.elapsed += dt;
    $('play-timer').textContent = G.Screens.fmtTime(cur.st.elapsed);
    saveTimer += dt;
    if (saveTimer > 5) { saveTimer = 0; G.Save.persist(); }
    todoTimer += dt;
    if (todoTimer > 0.5) { todoTimer = 0; drawTodo(); }
  }

  // 지금 엔진(실제 치수 방은 G.Space, 연습 사건은 G.Room이 이동을 맡고 G.R3D가 그린다)
  const moveEngine = () => (cur && cur.metric ? G.Space : G.Room);

  // 시점 바꾸기 단추와 V 키
  { const vb = $('btn-view'); if (vb) vb.onclick = () => switchView(); }
  if (G.Input) G.Input.on('view', () => { if ($('screen-play').classList.contains('active')) switchView(); });

  return {
    start, examine, tryItem, solve, leave, hint, tick, refresh, unlocked, cyclePhase, setPhase, cond, inspectItem, thumbHtml, itemModel, itemAct, item, combos, lockReady, switchView,
    get cur() { return cur; }, get engine() { return engine; }, get move() { return moveEngine(); },
  };
})();
