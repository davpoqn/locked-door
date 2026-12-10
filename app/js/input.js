// 입력: 키보드(WASD, 방향키, 단축키)와 휴대폰 토글(조이스틱).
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
  const stick = { x: 0, y: 0 };

  function on(name, fn) { handlers[name] = fn; }
  function emit(name, ...a) { if (handlers[name]) handlers[name](...a); }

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

  // ---------- 토글(조이스틱) ----------
  // 화면 왼쪽 아래 아무 곳에 엄지를 대면 그 자리에 토글이 생기고, 민 쪽·민 만큼 걷는다. 손을 떼면 제자리로.
  // 그 자리에서 밀지 않고 짧게 떼면 그냥 화면을 누른 것으로 넘긴다(물건 조사·그 자리로 걷기).
  const JR = 46;   // 손잡이가 움직이는 반지름(px)
  let joy = null, knob = null, J = null;
  function bindPad() {
    joy = document.getElementById('joy');
    knob = joy && joy.querySelector('i');
    const act = document.getElementById('btn-act');
    act.addEventListener('pointerdown', (e) => { e.preventDefault(); emit('act'); });
    if (!joy) return;
    document.addEventListener('pointerdown', (e) => {
      if (J || e.pointerType === 'mouse') return;
      const cv = G.Space && G.Space.canvas;
      const onJoy = e.target === joy || e.target === knob;
      if (!cv || (e.target !== cv && !onJoy) || !cv.offsetParent) return;
      if ((G.UI && G.UI.blocking()) || (G.Space.magOn)) return;
      if (G.Space.mode !== 'fp') return;   // 조감(야외 등)은 토글이 없다: 끌면 지도가 밀리고, 누른 곳으로 걷는다(2026-12-08)
      if (G.Space.outdoor) return;   // 야외 1인칭도 토글 없이 누른 곳으로 걷는다(2026-12-09)
      const r = cv.getBoundingClientRect();
      if (!onJoy && (e.clientX - r.left > r.width * 0.42 || e.clientY - r.top < r.height * 0.3)) return;
      e.stopPropagation(); e.preventDefault();
      // 토글 받침이 화면 밖으로 나가지 않게
      const cx = Math.max(r.left + JR + 14, Math.min(r.left + r.width * 0.42, e.clientX));
      const cy = Math.max(r.top + JR + 14, Math.min(r.bottom - JR - 14, e.clientY));
      J = { id: e.pointerId, cx, cy, x0: e.clientX, y0: e.clientY, t: performance.now(), moved: false };
      document.body.classList.remove('joy-hint');   // 처음 1인칭 걷기 안내는 토글을 한 번 쓰면 걷는다
      joy.classList.add('on');
      joy.style.left = `${cx}px`; joy.style.top = `${cy}px`;
      move(e.clientX, e.clientY);
    }, true);
    const mv = (e) => { if (!J || e.pointerId !== J.id) return; e.stopPropagation(); move(e.clientX, e.clientY); };
    const end = (e) => {
      if (!J || e.pointerId !== J.id) return;
      e.stopPropagation();
      const tap = !J.moved && performance.now() - J.t < 350;
      const x = J.x0, y = J.y0;
      release();
      if (tap && e.type === 'pointerup') emit('tap', x, y);
    };
    document.addEventListener('pointermove', mv, true);
    document.addEventListener('pointerup', end, true);
    document.addEventListener('pointercancel', end, true);
  }
  function move(x, y) {
    let dx = x - J.cx, dy = y - J.cy;
    if (Math.hypot(x - J.x0, y - J.y0) > 10) J.moved = true;
    const l = Math.hypot(dx, dy);
    if (l > JR) { dx *= JR / l; dy *= JR / l; }
    if (knob) knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const m = Math.min(1, l / JR);
    // 가운데 조금(15%)은 쉬고, 그 바깥은 민 만큼 빨라진다
    const k = m < 0.15 ? 0 : (m - 0.15) / 0.85 / Math.max(m, 1e-6);
    stick.x = (dx / JR) * k; stick.y = (dy / JR) * k;
  }
  function release() {
    J = null; stick.x = 0; stick.y = 0;
    if (joy) { joy.classList.remove('on'); joy.style.left = joy.style.top = ''; }
    if (knob) knob.style.transform = '';
  }

  const has = (k) => keys.has(k);
  // 조감: 화면 위·아래·왼쪽·오른쪽으로 걷는다(WASD·방향키·토글 모두)
  function dir() {
    let x = 0, y = 0;
    if (has('left') || has('aleft')) x -= 1;
    if (has('right') || has('aright')) x += 1;
    if (has('up') || has('aup')) y -= 1;
    if (has('down') || has('adown')) y += 1;
    x += stick.x; y += stick.y;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    return { x, y };
  }
  // 1인칭: x 옆걸음(A·D·토글), y 앞뒤(W·S·↑↓·토글, 음수가 앞), turn 몸 돌리기(← →)
  function fp() {
    let x = stick.x, y = stick.y, turn = 0;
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

  function clear() { keys.clear(); if (J) release(); }

  return { on, dir, fp, clear, bindPad };
})();
