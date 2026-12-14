// 키보드 단축키와 이동. 화면의 탭과 끌기는 공간 엔진이 처리한다.
window.G = window.G || {};

G.Input = (() => {
  const keys = new Set();
  const handlers = {};
  // WASD 와 방향키를 따로 둔다: 1인칭에서 A·D 는 옆걸음, ← → 는 몸 돌리기
  const DIRS = {
    KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right',
    ArrowUp: 'aup', ArrowDown: 'adown', ArrowLeft: 'aleft', ArrowRight: 'aright',
  };
  const SHORTCUTS = { KeyE: 'act', Space: 'act', Enter: 'act', KeyI: 'bag', KeyM: 'memo', KeyP: 'pen', KeyJ: 'map', KeyV: 'view', Escape: 'escape' };

  function on(name, fn) { handlers[name] = fn; }
  function emit(name, ...a) { if (handlers[name]) handlers[name](...a); }

  document.addEventListener('keydown', (e) => {
    if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;
    const typing = e.target.isContentEditable||e.target.matches?.('input, textarea, select');
    if((e.code==='Enter'||e.code==='Space')&&e.target.closest?.('button,a[href]'))return;
    if (typing) { if (e.code === 'Escape') emit('escape'); return; }
    if (DIRS[e.code]) { if(G.UI?.blocking?.())return; keys.add(DIRS[e.code]); e.preventDefault(); return; }
    const s = SHORTCUTS[e.code];
    if (s && !e.repeat) {
      // 창이 열려 있을 때 엔터·스페이스는 버튼 동작에 맡긴다
      if (s === 'act' && G.UI && G.UI.blocking()) return;
      emit(s); e.preventDefault();
    }
  });
  document.addEventListener('keyup', (e) => { if (DIRS[e.code]) keys.delete(DIRS[e.code]); });
  window.addEventListener('blur', clear);

  const has = k => keys.has(k);
  function dir() {
    let x = 0, y = 0;
    if (has('left') || has('aleft')) x -= 1;
    if (has('right') || has('aright')) x += 1;
    if (has('up') || has('aup')) y -= 1;
    if (has('down') || has('adown')) y += 1;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    return { x, y };
  }
  // 1인칭: x 옆걸음(A·D), y 앞뒤(W·S·↑↓, 음수가 앞), turn 몸 돌리기(← →)
  function fp() {
    let x = 0, y = 0, turn = 0;
    if (has('left')) x -= 1;
    if (has('right')) x += 1;
    if (has('up') || has('aup')) y -= 1;
    if (has('down') || has('adown')) y += 1;
    if (has('aleft')) turn -= 1;
    if (has('aright')) turn += 1;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    return { x, y, turn };
  }

  function clear() { keys.clear(); }

  return { on, dir, fp, clear };
})();
