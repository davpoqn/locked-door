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
    if (G.Inspect?.open && e.code!=='Escape') return;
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
    if(G.Inspect?.open)return {x:0,y:0,turn:0};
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
  // 방과 확대창은 별도의 제스처 상태를 쓴다. 실제 포인터 등록은 각 화면이 맡는다.
  function observeGesture(slop=12) {
    const points=new Map();
    let mode='idle', distance=0;
    const gap=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)};
    const cancel=()=>{points.clear();mode='idle';distance=0};
    function down(id,x,y,target) {
      if(points.has(id)){mode='blocked';return}
      points.set(id,{x,y,x0:x,y0:y,target});
      if(points.size===1)mode='pending';
      else if(points.size===2&&mode!=='blocked'){mode='pinch';distance=gap()}
      else mode='blocked';
    }
    function move(id,x,y,samples) {
      const p=points.get(id);
      if(!p||mode==='blocked')return null;
      if(!Number.isFinite(x)||!Number.isFinite(y)){mode='blocked';return null}
      // 손떨림은 끌기로 세지 않아도 두 번째 손가락이 닿을 때의 간격에는 포함한다.
      const dx=x-(mode==='pending'?p.x0:p.x),dy=y-(mode==='pending'?p.y0:p.y);
      p.x=x;p.y=y;
      if(mode==='pending'&&Math.hypot(dx,dy)<slop){
        // 한 프레임 안에 손이 나갔다 돌아온 경우에도 드래그를 탭으로 바꾸지 않는다.
        if(!samples?.some(s=>s.pointerId===id&&Math.hypot(s.clientX-p.x0,s.clientY-p.y0)>=slop))return null;
        mode='look';return {kind:'look',dx,dy};
      }
      if(mode==='pinch'){
        const prev=distance;
        distance=gap();
        if(prev<2||distance<2||distance===prev)return null;
        return {kind:'zoom',ratio:distance/prev};
      }
      mode='look';
      return dx||dy?{kind:'look',dx,dy}:null;
    }
    function up(id,x,y,target) {
      const p=points.get(id);
      if(!p)return null;
      const tap=mode==='pending'&&typeof target==='string'&&target.length>0&&
        target===p.target&&Math.hypot(x-p.x0,y-p.y0)<slop;
      points.delete(id);
      // 핀치에서 손가락 하나만 떼도 나머지가 시점을 돌리거나 조사할 수 없다.
      if(points.size)mode='blocked';else cancel();
      return tap?'tap':null;
    }
    // 다른 손으로 걷기 시작한 경우, 먼저 짚고 있던 화면을 놓아도
    // 조사하지 않는다. 그 손으로 계속 끌어 시선을 바꿀 수는 있다.
    function suppressTap(){for(const p of points.values())p.target=null}
    return {down,move,up,cancel,suppressTap};
  }
  let owner = null, sx=0, sy=0;
  function release() {
    if(owner===null)return;
    const id=owner;
    owner=null; sx=sy=0;
    stick.classList.remove('held');
    stick.firstElementChild.style.transform='';
    // A cancelled iOS contact can disappear between the two capture calls.
    try{if(stick.hasPointerCapture?.(id))stick.releasePointerCapture(id)}catch{}
  }
  function steer(ev){
    if(owner!==ev.pointerId)return;
    if(G.UI?.blocking?.() || G.Menu?.isOpen || G.Inspect?.open || !stick.offsetWidth)return release();
    const r=stick.getBoundingClientRect(),radius=r.width*.315;
    let x=ev.clientX-r.left-r.width/2,y=ev.clientY-r.top-r.height/2;
    const len=Math.hypot(x,y)||1, fraction=Math.min(1,len/radius);
    const t=Math.max(0,(fraction-.14)/.86);
    const magnitude=t*(.52+.48*t); // 좁은 통로에서는 조금씩, 바깥 고리에서는 정상 보폭.
    x/=len; y/=len;
    sx=x*magnitude;sy=y*magnitude;
    stick.firstElementChild.style.transform='translate3d('+(x*fraction*radius)+'px,'+(y*fraction*radius)+'px,0)';
  }
  if(stick){
    stick.addEventListener('pointerdown',ev=>{
      if(owner!==null||ev.button!==0||G.UI?.blocking?.()||G.Menu?.isOpen||G.Inspect?.open)return;
      ev.preventDefault();
      // 한 손으로 걷는 도중 다른 손의 시점 끌기와 핀치를 그대로 둔다.
      G.Space?.steerStart?.();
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
    // Rotation can be reported long before the viewport resizes. A page
    // restored from the back/forward cache must start with neutral axes.
    window.addEventListener('orientationchange',clear);
    window.screen?.orientation?.addEventListener?.('change',clear);
    window.addEventListener('pagehide',clear);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
  }
  function clear() { keys.clear();release(); }

  // 스틱 한가운데 손끝을 둬도 두 손으로 조작 중이다. 속도가
  // 0인 상태와 스틱에서 완전히 손을 뗀 상태를 구분한다.
  return { on, dir, fp, clear, observeGesture, stickHeld:()=>owner!==null };
})();
