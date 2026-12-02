// 입력: 키보드(WASD, 방향키, 단축키)와 휴대폰 방향 패드.
window.G = window.G || {};

G.Input = (() => {
  const keys = new Set();
  const pads = new Set();
  const handlers = {};
  const DIRS = {
    KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down',
    KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  };
  const SHORTCUTS = { KeyE: 'act', Space: 'act', Enter: 'act', KeyI: 'bag', KeyM: 'memo', KeyP: 'pen', KeyJ: 'map', Escape: 'escape' };

  function on(name, fn) { handlers[name] = fn; }
  function emit(name) { if (handlers[name]) handlers[name](); }

  document.addEventListener('keydown', (e) => {
    const typing = e.target.matches && e.target.matches('input, textarea');
    if (typing) { if (e.code === 'Escape') emit('escape'); return; }
    if (DIRS[e.code]) { keys.add(DIRS[e.code]); e.preventDefault(); return; }
    const s = SHORTCUTS[e.code];
    if (s && !e.repeat) {
      // 창이 열려 있을 때 엔터·스페이스는 버튼 동작에 맡긴다
      if (s === 'act' && G.UI && G.UI.blocking()) return;
      emit(s); e.preventDefault();
    }
  });
  document.addEventListener('keyup', (e) => { if (DIRS[e.code]) keys.delete(DIRS[e.code]); });
  window.addEventListener('blur', clear);

  function bindPad() {
    document.querySelectorAll('.dpad button').forEach((b) => {
      const d = b.dataset.dir;
      const down = (e) => { e.preventDefault(); pads.add(d); b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (_) {} };
      const up = () => { pads.delete(d); b.classList.remove('on'); };
      b.addEventListener('pointerdown', down);
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('lostpointercapture', up);
    });
    const act = document.getElementById('btn-act');
    act.addEventListener('pointerdown', (e) => { e.preventDefault(); emit('act'); });
  }

  function dir() {
    const s = new Set([...keys, ...pads]);
    let x = 0, y = 0;
    if (s.has('left')) x -= 1;
    if (s.has('right')) x += 1;
    if (s.has('up')) y -= 1;
    if (s.has('down')) y += 1;
    return { x, y };
  }

  function clear() { keys.clear(); pads.clear(); document.querySelectorAll('.dpad .on').forEach((b) => b.classList.remove('on')); }

  return { on, dir, clear, bindPad };
})();
