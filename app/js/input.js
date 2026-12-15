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
    let x = sx, y = sy, turn = 0;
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

  const stick = document.getElementById('field-stick');
  let owner = null, sx=0, sy=0;
  function release() {
    if(owner===null)return;
    const id=owner;
    owner=null; sx=sy=0;
    stick.classList.remove('held');
    stick.firstElementChild.style.transform='';
    if(stick.hasPointerCapture?.(id))stick.releasePointerCapture(id);
  }
  function steer(ev){
    if(owner!==ev.pointerId)return;
    if(G.UI?.blocking?.() || G.Menu?.isOpen || !stick.offsetWidth)return release();
    const r=stick.getBoundingClientRect(),radius=r.width*.315;
    let x=ev.clientX-r.left-r.width/2,y=ev.clientY-r.top-r.height/2;
    const len=Math.hypot(x,y)||1, fraction=Math.min(1,len/radius);
    const magnitude=Math.max(0,(fraction-.14)/.86);
    x/=len; y/=len;
    sx=x*magnitude;sy=y*magnitude;
    stick.firstElementChild.style.transform='translate3d('+(x*fraction*radius)+'px,'+(y*fraction*radius)+'px,0)';
  }
  if(stick){
    stick.addEventListener('pointerdown',ev=>{
      if(owner!==null||ev.button!==0||G.UI?.blocking?.())return;
      ev.preventDefault();
      owner=ev.pointerId;
      try{stick.setPointerCapture(owner)}catch{}
      stick.classList.add('held');
      steer(ev);
    });
    window.addEventListener('pointermove',steer,true);
    for(const type of ['pointercancel','lostpointercapture','pointerup']){
      window.addEventListener(type,ev=>{if(ev.pointerId===owner)release()},true);
    }
    window.addEventListener('resize',release);
    window.addEventListener('pagehide',clear);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
  }
  function clear() { keys.clear();release(); }

  return { on, dir, fp, clear };
})();
