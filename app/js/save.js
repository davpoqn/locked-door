// 저장: 브라우저 localStorage. 진행 데이터와 그림은 키를 나눠 저장한다.
window.G = window.G || {};

G.Save = (() => {
  const KEY = 'lockeddoor.save.v1';
  const DRAW = 'lockeddoor.draw.';
  let data = null;

  function load() {
    try {
      const raw=localStorage.getItem(KEY);
      // Decide before introSeen, defaults, or an empty shelf are written.
      // Existing profiles (even very old ones) never get a new onboarding step.
      data = raw===null ? {experience186:{pending:true}} : JSON.parse(raw)||{};
    } catch (e) { data = {}; }
    data.themes = data.themes || {};
    return data;
  }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (e) { console.warn('저장 실패', e); }
  }

  // 테마 하나 = 이어진 지도 하나(저장 판 2).
  //   테마에 하나: bag { inv, held }(가방·손에 든 것), flags(테마 깃발, 조건식에서 '$이름'), journal(조사 기록, 화면엔 안 보임),
  //               memo(플레이어가 쓰는 수첩), at(마지막 공간), told(수첩 안내를 보였나). 그림은 saveDrawing(테마, 'note', 'sketch').
  //               chapter(장 묶음이 있는 테마에서 시작 카드를 띄운 가장 먼 장, 0부터. 서재의 "n장 진행 중"과 이어하기에 쓴다).
  //   공간(방)마다 states[n]: 깃발(이름이 방끼리 겹치므로 방마다 따로), 연 것·옮긴 것(deco, dig), 자물쇠, 시각, 자리(px·py, 1인칭 yaw).
  //   판 1(방마다 가방)의 방 가방은 그 테마의 방에 들어갈 때 테마 가방으로 합친다(G.Play). 방 메모는 테마 수첩 뒤에 붙인다.
  function theme(id) {
    if (!data.themes[id]) data.themes[id] = { cleared: {}, states: {}, memo: '' };
    const t = data.themes[id];
    if (!t.v) upgrade(t);
    return t;
  }
  function upgrade(t) {
    t.cleared = t.cleared || {}; t.states = t.states || {};
    t.bag = t.bag || { inv: [], held: null };
    t.flags = t.flags || {};
    t.journal = t.journal || [];
    const notes = [];
    Object.keys(t.states).sort((a, b) => a - b).forEach((n) => {
      const s = t.states[n];
      if (s && s.memo) { notes.push(`[공간 ${n}]\n${s.memo}`); s.memo = ''; }
    });
    t.memo = [t.memo, ...notes].filter(Boolean).join('\n\n');
    t.v = 2;
  }

  // 시작 위치: 연습 사건은 {x, y}(칸), 실제 치수 방은 [x, z](m)
  function freshState(stage) {
    const s = Array.isArray(stage.start) ? { x: stage.start[0], y: stage.start[1] } : stage.start;
    // startItems: 앞 방에서 넘어오는 물건(처음부터 가방에 있다)
    const inv = (stage.startItems || []).slice();
    const flags = Object.assign({}, stage.flags || {});
    inv.forEach((id) => { flags['got_' + id] = true; });
    return {
      px: s.x, py: s.y, face: 'down',
      flags, seen: {}, inv, held: null,
      phase: stage.phases ? (stage.phase0 || stage.phases[0].id) : null,
      locks: {}, hints: 0, wrong: 0, elapsed: 0, memo: '', introShown: false,
    };
  }

  // 구매 기록(G.Shop): purchases[sku] = { at, dev?, receipt? }. 진행 지우기·저장 코드 불러오기로는 바뀌지 않는다
  // (앱에서는 스토어의 '구매 복원'이 진짜 기록을 되살린다).
  const bought = (sku) => !!(data && data.purchases && data.purchases[sku]);
  function addPurchase(sku, info) {
    data.purchases = data.purchases || {};
    data.purchases[sku] = Object.assign({ at: Date.now() }, info || {});
    persist();
  }

  // 모든 진행 지우기(그림 포함). 구매 기록은 남긴다.
  function reset() {
    const keep = data && data.purchases;
    data = { themes: {} };
    if (keep) data.purchases = keep;
    try { Object.keys(localStorage).filter((k) => k.startsWith(DRAW)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* 저장소 막힘 */ }
    persist();
  }
  // 저장 코드로 불러오기
  function replace(d) {
    if (!d || typeof d !== 'object') throw new Error('bad save');
    const keep = data && data.purchases;   // 구매 기록은 저장 코드로 옮기지 않는다(이 기기 것을 그대로)
    data = d; data.themes = data.themes || {};
    delete data.purchases; if (keep) data.purchases = keep;
    persist();
  }

  function stageState(themeId, n, stage) {
    const t = theme(themeId);
    if (!t.states[n]) t.states[n] = freshState(stage);
    return t.states[n];
  }

  // 테마 하나를 처음부터(그 테마의 공간·가방·수첩·그림을 지운다). 마지막 위치가 이 테마면 그것도 지운다.
  function resetTheme(themeId) {
    G.Experience?.complete?.(themeId);
    delete data.themes[themeId];
    if (data.last && data.last.theme === themeId) delete data.last;
    try { Object.keys(localStorage).filter((k) => k.startsWith(`${DRAW}${themeId}.`)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* 저장소 막힘 */ }
    persist();
  }

  function resetStage(themeId, n) { delete theme(themeId).states[n]; persist(); }

  function setLast(themeId, n) { data.last = { theme: themeId, stage: n }; theme(themeId).at = n; persist(); }

  function saveDrawing(themeId, n, layer, url) {
    try {
      if (url) localStorage.setItem(`${DRAW}${themeId}.${n}.${layer}`, url);
      else localStorage.removeItem(`${DRAW}${themeId}.${n}.${layer}`);
    } catch (e) { G.UI && G.UI.toast('그림을 저장할 공간이 부족합니다.'); }
  }

  function loadDrawing(themeId, n, layer) {
    try { return localStorage.getItem(`${DRAW}${themeId}.${n}.${layer}`); } catch (e) { return null; }
  }

  return { load, persist, theme, stageState, resetStage, resetTheme, setLast, saveDrawing, loadDrawing, reset, replace, bought, addPurchase, get data() { return data; } };
})();
