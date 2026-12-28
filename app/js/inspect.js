// 들여다보기: 물건 하나를 크게 띄워 돌려 보고, 손전등으로 비춰 본다. 가방 썸네일도 여기서 만든다.
window.G = window.G || {};

G.Inspect = (() => {
  const V = THREE.Vector3;
  const $ = (id) => document.getElementById(id);
  let renderer, scene, camera, holder, obj = null, spot, spotTgt, back, hemi, amb;
  let theta = 0.6, phi = 1.05, radius = 3.0, vel = 0, raf = 0, open = false, cur = null;
  let torch = true, backOn = false, fitK = 1;
  let undress, resetTouch, zoom=1, cropX=0, cropY=0;
  let observing=false, direct=false, portable=false, startTheta=0, startPhi=0;
  let returnFocus=null;
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  const observingRoom=()=>!!G.Space?.observationActive?.();
  // Keep a printed clock time together while preserving the space for copy,
  // speech and clues. Scope this to the paper copy, not puzzle controls.
  function printedTimes(root){
    for(const paper of root.querySelectorAll('.paper')){
      const next=document.createTreeWalker(paper,4),nodes=[];
      for(let n=next.nextNode();n;n=next.nextNode()){
        if(/\d시[ \t]+\d/.test(n.data)&&!n.parentElement.closest('.ko-group,button,table,svg,pre,code'))nodes.push(n);
      }
      for(const n of nodes){
        const parts=n.data.split(/(\d{1,2}시[ \t]+\d{1,2}분[가-힣]{0,4}[,.!?]?)/g);
        if(parts.length>1)n.replaceWith(...parts.map((part,i)=>{
          if(i%2===0)return part;
          const group=document.createElement('span');
          group.className='ko-group ko-unit';group.textContent=part;return group;
        }));
      }
    }
  }
  // Wide reference tables keep their cells and reading order. On a narrow
  // page, the first row supplies the labels down the left edge of each entry.
  function markTables(root){
    printedTimes(root);
    for(const table of root.querySelectorAll('table:not(.iroha):not([data-ledger])')){
      const rows=[...table.rows],titles=[...(rows[0]?.cells||[])];
      if(rows.length<2||titles.length<4||titles.some(c=>c.tagName!=='TH')||
        rows.some(row=>row.cells.length!==titles.length||[...row.cells].some(c=>c.colSpan!==1||c.rowSpan!==1)))continue;
      if(titles.length===4&&rows.slice(1).every(row=>row.cells[0].scope==='row')){
        table.dataset.ledger='comparison';
        continue;
      }
      table.dataset.ledger='true';
      rows.forEach((row,i)=>[...row.cells].forEach((cell,j)=>{
        if(i<2){
          cell.style.setProperty('--line-number',j+1);
          cell.dataset.line=i?'value':'key';
        }else{
          cell.dataset.field=titles[j].textContent.trim();
          const value=document.createElement('span');
          value.append(...cell.childNodes);cell.append(value);
        }
        if(j===0)cell.dataset.first='true';
      }));
    }
  }
  function changed(){
    $('insp-reset').hidden=!direct||(zoom===1&&theta===startTheta&&phi===startPhi);
  }
  function fitPaper(){
    const b=$('insp-body'),handle=$('insp-read');
    const wide=$('inspect').classList.contains('reading19');
    handle.hidden=!direct||!wide&&b.scrollHeight<=b.clientHeight+1;
    handle.setAttribute('aria-expanded',String(wide));
    handle.setAttribute('aria-label',wide?'물건 크게 보기':'조사 기록 넓히기');
  }
  function resetView(){
    resetTouch();stopResponse();
    theta=startTheta;phi=startPhi;vel=cropX=cropY=0;zoom=1;changed();resize();
  }
  function project(){
    camera.clearViewOffset();
    const r=renderer.domElement.getBoundingClientRect();
    if(!r.width||!r.height)return;
    const f=1/zoom;
    cropX=Math.min(1-f,Math.max(0,cropX));cropY=Math.min(1-f,Math.max(0,cropY));
    camera.setViewOffset(r.width,r.height,cropX*r.width,cropY*r.height,r.width*f,r.height*f);
  }
  const ndc = new THREE.Vector2(), ray = new THREE.Raycaster();
  const plane = new THREE.Plane();

  function setup() {
    const cv = $('inspect-canvas');
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
    hemi = new THREE.HemisphereLight(0xcfd6e6, 0x1a1510, 0.35);
    amb = new THREE.AmbientLight(0x30343e, 0.25);
    spot = new THREE.SpotLight(0xffe2b0, 1.5, 12, 0.34, 0.55, 1.2);
    spotTgt = new THREE.Object3D();
    spot.target = spotTgt;
    back = new THREE.DirectionalLight(0xfff4d6, 0);
    scene.add(hemi, amb, spot, spotTgt, back, back.target);
    holder = new THREE.Group();
    scene.add(holder);
    // 바닥 천(그림자 받기)
    const cloth = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.ShadowMaterial({ opacity: 0.35 }));
    cloth.rotation.x = -Math.PI / 2; cloth.position.y = -0.62; cloth.receiveShadow = true;
    scene.add(cloth);
    spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024);
    // The longest edge of the inspected object is normalised to 1.1.
    // Offset the receiving surface by roughly a shadow texel at arm's length.
    spot.shadow.normalBias=.0022;
    spot.shadow.bias=-.0002;
    spot.shadow.camera.far=12;
    spot.shadow.camera.updateProjectionMatrix();

    const pts = new Map();
    let last = null, pinch0 = 0, r0 = 0, px=0, py=0;
    const uv=(x,y)=>{
      const r=cv.getBoundingClientRect();
      return [(x-r.left)/Math.max(1,r.width),(y-r.top)/Math.max(1,r.height)];
    };
    // 손동작: 물건을 잡고(물건 위에서 누르고) 하는 일. 빈 곳을 끌면 예전처럼 돌린다.
    //   좌우로 끌기 = 밀기, 위로 끌기 = 들기(밑 보기), 빠르게 좌우 흔들기 = 흔들기, 꾹 누르기 = 두드리기,
    //   작게 여러 번 문지르기 = 만지기(문지르기), 휙 넘기기 = 뒤집기(책장은 훑기), 톡톡 두 번 = 열기·뒤지기·켜기
    let H = null, lastTap = 0;
    const input=G.Input.observeGesture(9);
    let contact=null;
    resetTouch=()=>{
      if(H)clearTimeout(H.long);
      H=last=contact=null;vel=lastTap=pinch0=0;input.cancel();
      const ids=[...pts.keys()];pts.clear();release();
      for(const id of ids)if(cv.hasPointerCapture?.(id))cv.releasePointerCapture(id);
    };
    // A tap magnifies the actual visible surface. This never invokes a room action.
    function detail(x,y){
      if(!contact)return;
      respond(null,x,y,contact);
      const [u,v]=uv(x,y);
      if(zoom>1.01){zoom=1;cropX=cropY=0}
      else {zoom=2.1;cropX=u-.5/zoom;cropY=v-.5/zoom}
      project();aim(x,y);changed();
    }
    function moveDetail(e){
      const m=input.move(e.pointerId,e.clientX,e.clientY);
      if(!m)return;
      const r=cv.getBoundingClientRect();
      if(!r.width||!r.height)return;
      if(m.kind==='zoom'){
        const [a,b]=pts.values(),[u,v]=uv((a.x+b.x)/2,(a.y+b.y)/2);
        zoom=clamp(zoom*m.ratio,1,3.5);cropX=px-u/zoom;cropY=py-v/zoom;
        project();
      }else if(!portable&&zoom>1){
        cropX-=m.dx/(zoom*r.width);cropY-=m.dy/(zoom*r.height);project();
      }else{
        // A door, print or piece of furniture stays fixed. Only the viewing angle shifts.
        const k=(portable?Math.PI:1.25)/Math.max(180,Math.min(r.width,r.height))/zoom;
        theta-=m.dx*k;phi=clamp(phi-m.dy*k,.10,Math.PI-.10);
        if(!portable){
          theta=clamp(theta,startTheta-.38,startTheta+.38);
          phi=clamp(phi,Math.max(.10,startPhi-.32),Math.min(1.63,startPhi+.32));
        }
      }
      changed();
    }
    cv.addEventListener('pointerdown', (e) => {
      if(!open||e.button!==0||$('inspect').classList.contains('peek'))return;
      if(direct){
        e.preventDefault();
        contact=pts.size===0?surfaceAt(e.clientX,e.clientY):null;
        input.down(e.pointerId,e.clientX,e.clientY,contact?'surface':null);
      }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { cv.setPointerCapture(e.pointerId); } catch (_) { /* 이미 뗀 손가락 */ } last = { x: e.clientX, y: e.clientY };
      if (pts.size >= 2) {
        if (H) { clearTimeout(H.long); H = null; }
        release(); last=null; vel=lastTap=0;
        const [a,b]=[...pts.values()], [u,v]=uv((a.x+b.x)/2,(a.y+b.y)/2);
        pinch0=Math.max(12,Math.hypot(a.x-b.x,a.y-b.y));r0=zoom;
        px=cropX+u/zoom;py=cropY+v/zoom;return;
      }
      if (!direct && pts.size === 1 && onObj(e.clientX, e.clientY)) {
        last = null;
        H = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false, fired: false, rev: 0, dir: 0, ax: e.clientX, amp: 0 };
        H.long = setTimeout(() => { if (H && !H.moved && !H.fired) gesture('knock', e.clientX, e.clientY); }, 520);
      }
    });
    cv.addEventListener('pointermove', (e) => {
      if(!open)return;
      if (!pts.has(e.pointerId)){if(e.pointerType==='mouse')aim(e.clientX,e.clientY);return}
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if(direct)return moveDetail(e);
      aim(e.clientX, e.clientY);
      if (pts.size === 2 && pinch0) {
        const [a,b]=[...pts.values()], [u,v]=uv((a.x+b.x)/2,(a.y+b.y)/2);
        zoom=Math.min(3.5,Math.max(1,r0*Math.hypot(a.x-b.x,a.y-b.y)/pinch0));
        cropX=px-u/zoom;cropY=py-v/zoom;project();aim((a.x+b.x)/2,(a.y+b.y)/2);return;
      }
      if (H && e.pointerId === H.id) {
        const dx = e.clientX - H.x0, dy = e.clientY - H.y0;
        if (!H.moved && Math.hypot(dx, dy) > 9) { H.moved = true; clearTimeout(H.long); }
        H.amp = Math.max(H.amp, Math.abs(dx));
        // 좌우 방향이 바뀐 횟수(10px 넘게 움직인 것만 센다)
        if (Math.abs(e.clientX - H.ax) > 10) { const d = Math.sign(e.clientX - H.ax); if (H.dir && d !== H.dir) H.rev++; H.dir = d; H.ax = e.clientX; }
        if (!H.fired && H.rev >= 3 && performance.now() - H.t0 < 1100 && H.amp > 24) { gesture('shake', e.clientX, e.clientY); H.fired = true; }
        if (!H.fired) grab(dx, dy);   // 잡은 물건이 손가락을 따라 조금 끌려온다
        return;
      }
      if (last) { const dx = e.clientX - last.x, dy = e.clientY - last.y; theta -= dx * 0.008; phi = Math.max(0.2, Math.min(Math.PI - 0.2, phi - dy * 0.008)); vel = -dx * 0.008; last = { x: e.clientX, y: e.clientY }; }
    });
    const up = (e) => {
      if(!pts.has(e.pointerId))return;
      if(direct){
        const tap=input.up(e.pointerId,e.clientX,e.clientY,'surface');
        pts.delete(e.pointerId);
        if(tap==='tap')detail(e.clientX,e.clientY);
        contact=null;
        return;
      }
      if (H && e.pointerId === H.id) {
        const h = H; H = null; clearTimeout(h.long);
        const dx = e.clientX - h.x0, dy = e.clientY - h.y0, dt = performance.now() - h.t0, dist = Math.hypot(dx, dy);
        if (!h.fired && e.type === 'pointerup') {
          if (!h.moved) {
            const now = performance.now();
            if (now - lastTap < 340) { lastTap = 0; gesture('dbl', e.clientX, e.clientY); } else { lastTap = now; respond(null,e.clientX,e.clientY); }
          } else if (h.rev >= 3) gesture('rub', e.clientX, e.clientY);
          else if (dt < 280 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) gesture('flick', e.clientX, e.clientY, Math.sign(dx));
          else if (dy < -40 && -dy > Math.abs(dx)) gesture('lift', e.clientX, e.clientY);
          else if (Math.abs(dx) > 40 && Math.abs(dx) >= Math.abs(dy)) gesture('push', e.clientX, e.clientY);
        }
        if (dist >= 0) release();
      }
      pts.delete(e.pointerId); if (pts.size < 2) pinch0 = 0; if (!pts.size) last = null;
    };
    cv.addEventListener('pointerup', up);
    for(const t of ['lostpointercapture','pointercancel'])cv.addEventListener(t,e=>{if(pts.has(e.pointerId))resetTouch()});
    window.addEventListener('blur',resetTouch);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)resetTouch()});
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();const [u,v]=uv(e.clientX,e.clientY),old=zoom;
      zoom=Math.min(3.5,Math.max(1,old*Math.exp(-e.deltaY*.0015)));
      cropX+=u*(1/old-1/zoom);cropY+=v*(1/old-1/zoom);project();aim(e.clientX,e.clientY);changed();
    }, { passive: false });
    $('insp-close').onclick = close;
    $('insp-read').onclick=()=>{
      if(!direct)return;
      resetTouch();
      $('inspect').classList.toggle('reading19');
      fitPaper();resize();
    };
    $('insp-reset').onclick = ()=>{resetView();cv.focus({preventScroll:true})};
    $('inspect').addEventListener('pointerdown', (e) => {
      if (!observing && e.target.id === 'inspect'&&!pts.size)close();
    });
    cv.addEventListener('keydown',ev=>{
      if(!direct)return;
      const k=ev.key;
      if(k==='Enter'||k===' '){zoom=zoom>1?1:2.1;cropX=cropY=(1-1/zoom)*.5;project()}
      else if(k==='Home')resetView();
      else if(k.startsWith('Arrow')){
        const x=(k==='ArrowRight')-(k==='ArrowLeft'),y=(k==='ArrowDown')-(k==='ArrowUp');
        if(!portable&&zoom>1){cropX+=x*.1;cropY+=y*.1;project()}
        else {
          theta=portable?theta+x*.22:clamp(theta+x*.1,startTheta-.38,startTheta+.38);
          phi=clamp(phi+y*.1,portable?.1:Math.max(.1,startPhi-.32),portable?Math.PI-.1:Math.min(1.63,startPhi+.32));
        }
      }else return;
      ev.preventDefault();changed();
    });
    window.addEventListener('resize', () => {if(open){resetTouch();resize()}});
    if(window.ResizeObserver){
      const watched=new ResizeObserver(()=>{if(open){resize();fitPaper()}});
      watched.observe(cv);watched.observe($('insp-body'));
    }
  }

  // ---------- 손동작 ----------
  const A = { off: new V(), want: new V(), held: false, wob: 0, bump: 0, flip: 0, t: 0 };   // 끌림·흔들림·통 튐·뒤집기
  const listeners = [];
  // Only one object is on the inspection table. Find a visible adjacent edge for
  // thin parts. The contact stays on that mesh even if the finger trembles on lift.
  function surfaceAt(x,y){
    const hit=contactAt(x,y);
    if(hit||!direct||!obj)return hit;
    for(const r of [4,10])for(let i=0;i<8;i++){
      const a=i*Math.PI/4,p=contactAt(x+r*Math.cos(a),y+r*Math.sin(a));
      if(p)return p;
    }
    return null;
  }
  function onObj(x, y) { return !!surfaceAt(x,y); }
  const surfaces=[];
  function contactAt(x, y) {
    if (!obj) return false;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // 현장과 동일한 인물 경계. 모형이 로딩되는 동안에도 드래그가 끊기지 않으며
    // 탭마다 의상·뼈대 전체의 정점을 다시 계산하지 않는다.
    const actor=obj.children[0];
    if(actor?.userData.npcPreview){
      const hull=actor.children.find(m=>m.userData.npcBox);
      if(hull)return ray.intersectObject(hull,false)[0];
    }
    // 보이는 면만(three r128 광선은 숨긴 것·투명한 것·선분도 맞힌다)
    return ray.intersectObjects(surfaces, false).find((h) => {
      for (let o = h.object; o; o = o.parent) if (!o.visible) return false; const m = h.object.material; return !(m && (m.opacity === 0 || m.visible === false)); });
  }
  // 화면에서 끈 만큼(px)을 물건이 따라오게: 카메라의 오른쪽·위 방향으로, 끈 거리의 절반쯤, 최대 0.45
  function grab(dx, dy) {
    const h = (2 * radius * fitK * Math.tan((camera.fov * Math.PI) / 360)) / (zoom*Math.max(1, renderer.domElement.clientHeight));
    const right = new V().setFromMatrixColumn(camera.matrixWorld, 0), upv = new V().setFromMatrixColumn(camera.matrixWorld, 1);
    A.want.copy(right.multiplyScalar(dx * h * 0.5)).add(upv.multiplyScalar(-dy * h * 0.5));
    if (A.want.length() > 0.45) A.want.setLength(0.45);
    A.held = true;
  }
  function release() { A.held = false; A.want.set(0, 0, 0); }
  // 손동작 → 그 물건의 행동(행동 버튼에 gesture 로 붙은 것). 없으면 몸으로 느끼는 반응만.
  const G2K = { shake: ['shake'], knock: ['knock'], rub: ['touch', 'look'], flick: ['skim'], lift: ['under'], push: ['move'], dbl: ['open', 'search', 'lit', 'close'] };
  const NAME = { shake: '흔들기', knock: '두드리기', rub: '문지르기', flick: '뒤집기', lift: '들어 보기', push: '밀기', dbl: '열어 보기' };
  const SOUND = { shake: 'rustle', knock: 'knock', rub: 'rustle', flick: 'flip', lift: 'tap', push: 'scrape', dbl: 'tap' };
  function gesture(kind, x, y, sign) {
    if (!open) return;
    const acts = [...((cur && cur.gestures) || []), ...((cur && cur.actions) || [])];
    let act = null;
    for (const k of G2K[kind] || []) { act = acts.find((a) => a.gesture === k); if (act) break; }
    // 몸 반응: 흔들면 흔들리고, 두드리면 통 튀고, 휙 넘기면 뒤집힌다
    if (kind === 'shake' || kind === 'rub') A.wob = kind === 'shake' ? 1 : 0.35;
    if (kind === 'knock' || kind === 'dbl' || kind === 'lift') A.bump = 1;
    if (kind === 'flick' && !act) A.flip += (sign || 1) * Math.PI;
    if (G.FX) G.FX.haptic(kind === 'knock' || kind === 'shake' ? 'medium' : 'light');
    tag(act ? act.label : NAME[kind], x, y);
    respond(kind,x,y);
    if (act) act.onClick();
    else if (G.Sound) G.Sound.play(SOUND[kind]);
    listeners.forEach((f) => { try { f(kind, !!act); } catch (e) { /* 연습 안내 */ } });
  }
  // 손가락 자리에 잠깐 떠오르는 동작 이름
  function tag(text, x, y) {
    const stage = document.querySelector('.insp-stage');
    if (!stage || !text) return;
    const r = stage.getBoundingClientRect();
    const t = document.createElement('span'); t.className = 'insp-tag'; t.textContent = text;
    t.style.left = `${x - r.left}px`; t.style.top = `${y - r.top}px`;
    stage.appendChild(t);
    setTimeout(() => t.remove(), 900);
  }

  // 손전등: 화살표(커서)가 가리키는 곳을 비춘다
  function aim(x, y) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new V()).negate(), new V());
    const p = new V();
    if (ray.ray.intersectPlane(plane, p)) spotTgt.position.copy(p);
  }

  function resize() {
    const c = renderer.domElement, r = c.getBoundingClientRect();
    if(!r.width||!r.height)return;
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
    camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix();
    fitK = camera.aspect < 1 ? 1 / Math.max(0.5, camera.aspect) : 1;
    project();
  }

  // 물건을 원점에 놓고 가장 긴 변이 1.1이 되게 맞춘다
  function normalize(g) {
    const bb = new THREE.Box3();
    g.updateWorldMatrix(true, true);
    // VRM의 표정용 원본 정점과 숨긴 의상은 실제 키에 포함하지 않는다.
    // 모델을 불러오는 중에도 현장에서 쓰는 자리 상자의 크기는 유효하다.
    const bounds = (g.userData.npcPreview && g.children.find(m => m.userData.npcBox)) || g;
    bounds.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    const size = bb.getSize(new V()), c = bb.getCenter(new V());
    // 키가 긴 인물은 바닥 천(y=-.62) 바로 위까지 쓴다. 기본 카메라에 살짝 비껴 서게 하고
    // 짙은 제복과 검은 배경 사이의 윤곽만 보완한다. 조명은 이 창의 그룹과 함께 제거된다.
    const portrait = !!g.userData.npcPreview;
    const s = (portrait ? 1.20 : 1.1) / Math.max(size.x, size.y, size.z, 0.01);
    const wrap = new THREE.Group();
    g.position.sub(c);
    wrap.add(g); wrap.scale.setScalar(s);
    if (portrait) {
      g.rotation.y = .42;
      const fill = new THREE.DirectionalLight(0xfff1dd, .24);
      fill.position.set(-1, 1.7, 2.5);
      wrap.add(fill, fill.target);
    }
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.castShadow = true; m.receiveShadow = true; } });
    return wrap;
  }

  let finishKit=null;
  function discard(){
    resetTouch();undress?.();undress=null;surfaces.length=0;
    finishKit?.dispose();finishKit=null;
    if(!obj)return;
    holder.remove(obj);
    G.Npc3D?.releasePreview?.(obj);
    const materials=new Set(),textures=new Set(),geometries=new Set();
    obj.traverse(m=>{
      if(m.userData.npcShared)return;
      if(m.geometry)geometries.add(m.geometry);
      const mat=m.material;
      if(mat?.userData?.fieldwork){
        materials.add(mat);
        // Canvas textures in the shared prop library are also in use in
        // the room. Only the isolated foliage generated here is private.
        if(mat.userData.sprigs&&mat.map)textures.add(mat.map);
      }
    });
    for(const item of [...materials,...textures,...geometries])item.dispose();
    obj=null;
  }
  // { model: '<테마>:<키>', opts, title, html, actions:[{label, primary, onClick}] }
  function show(o) {
    stopResponse();
    if (!renderer) setup();
    discard();
    const fresh=!open||o.model!==show.lastModel;
    if(fresh)$('inspect').classList.remove('reading19');
    if(!open)returnFocus=document.activeElement;
    if(fresh){zoom=1;cropX=cropY=0;backOn=false;show.lastModel=null}
    cur = o;
    // 뒤에서 비추면 달라지는 물건(def.backlit: 종이 속 워터마크 등)만 그 단추를 보이고, 비추면 그 모습으로 만든다
    const def = G.PropLib.get(o.model), canBack = !!(def && def.backlit);
    observing=observingRoom();
    direct=observing&&!o.gestures?.length&&!o.actions?.some(a=>a.gesture);
    portable=(o.kind||def?.kind)==='hand'||o.model==='07-kotou-no-oni:rope-coil';
    const cv=renderer.domElement;
    $('inspect').classList.toggle('observing19',observing);
    cv.tabIndex=direct?0:-1;
    if (!canBack) backOn = false;
    const g = G.PropLib.build(o.model, Object.assign({}, o.opts || {}, backOn ? { backlit: true } : {}));
    if (g) {
      const room=G.Space?.debug?.room;
      if(room&&G.Artisan&&def?.kind!=='hand'&&o.model!=='common:person'){
        const id=o.model.split(':').pop();
        const source=room.props?.find(p=>p.model===o.model||p.model===id);
        const prop=source||{model:o.model,at:[0,0]};
        // This renderer has its own uniforms. Never borrow the room's kit.
        finishKit=G.Artisan.finishes?.(room);
        G.Artisan.foliage?.(g,prop,o.opts||{});
        finishKit?.apply(g,prop);
      }
      undress=G.Macro?.dress(g,o.model);obj = normalize(g); holder.add(obj);
      obj.traverse(m=>{if(m.isMesh&&!m.userData.hull&&!m.userData.noPick)surfaces.push(m)});
    }
    // 같은 물건을 다시 띄울 때(조명 바꾸기)는 보던 각도를 그대로 둔다
    if (o.model !== show.lastModel) { theta = o.kind === "wall" ? 0.25 : 0.6; phi = o.kind === "hand" ? 0.75 : 1.1; radius = 3.0; vel = 0; A.off.set(0, 0, 0); A.want.set(0, 0, 0); A.wob = A.bump = A.flip = 0; }
    if(fresh&&direct){
      const flat=o.kind==='floor'&&def?.size?.[1]<.14;
      theta=portable?.36:flat?0:.15;
      phi=portable?.75:flat?.32:o.kind==='wall'?1.46:1.1;
      startTheta=theta;startPhi=phi;
    }
    changed();
    show.lastModel = o.model;
    $('insp-title').textContent = o.title || '';
    G.Typeset?.apply($('insp-title'));
    const tip = document.querySelector?.('.insp-tip');
    if(tip){
      const available=[...(o.gestures||[]),...(o.actions||[])].map(a=>a.gesture);
      const instructions = {
        dbl:'두 번 톡톡 누르기', lift:'위로 들어 보기', flick:'옆으로 휙 넘기기',
        shake:'좌우로 흔들기', push:'옆으로 밀기', knock:'꾹 눌러 두드리기', rub:'문지르기'
      };
      const moves=Object.keys(instructions).filter(k=>G2K[k].some(v=>available.includes(v)));
      const zoomTip=window.matchMedia?.('(pointer: coarse)').matches?'두 손가락으로 확대':'휠로 확대';
      tip.textContent=[...moves.slice(0,2).map(k=>instructions[k]),zoomTip,'빈 곳을 끌어 회전'].join(' · ');
      if(direct)tip.textContent=portable?'끌어 돌리기 · 눌러 확대':'눌러 확대 · 끌어 살피기';
      G.Typeset?.apply(tip);
      cv.setAttribute('aria-label',[o.title,tip.textContent,direct?'두 손가락으로 확대하거나 줄일 수 있습니다. 방향키로 살피고, 엔터로 확대합니다.':''].join(' '));
    }
    $('insp-body').onclick=null;
    $('insp-body').innerHTML = o.html || '';
    G.UI?.glue?.($('insp-body'));
    if(observing)markTables($('insp-body'));
    const box = $('insp-actions'); box.innerHTML = '';
    const tools = [canBack && { label: backOn ? '뒤 조명 끄기' : '뒤에서 비추기', onClick: () => { backOn = !backOn; show(cur); } }].filter(Boolean);
    [...tools, ...(o.actions || [])].forEach((a) => {
      const b = document.createElement('button');
      b.className = 'btn' + (a.primary ? ' primary' : '') + (a.tool ? ' tool' : '');
      b.textContent = a.label; b.onclick = a.onClick; box.appendChild(b);
    });
    spot.intensity = torch ? 1.5 : 0;
    hemi.intensity = torch ? 0.32 : 0.9; amb.intensity = torch ? 0.22 : 0.4;
    back.intensity = backOn ? 1.6 : 0;
    $('inspect').hidden = false; open = true;
    if(fresh){$('insp-body').scrollTop=0;box.scrollTop=0}
    fitPaper();
    if(observing){
      G.Typeset?.apply(box);
      $('insp-close').focus({preventScroll:true});
      $('screen-play').inert=true;
    }
    G.Input.clear();
    resize();
    spotTgt.position.set(0, 0, 0);
    cancelAnimationFrame(raf); loop();
  }

  function loop() {
    if (!open) return;
    if (Math.abs(vel) > 1e-4) { theta += vel; vel *= 0.92; }
    // 손동작 반응: 잡은 만큼 끌려왔다가 놓으면 제자리로(살짝 튕기며), 흔들림·통 튐은 사그라든다, 뒤집기는 돌아간다
    const now = performance.now(), dt = Math.min(0.05, (now - (A.t || now)) / 1000); A.t = now;
    A.off.lerp(A.want, A.held ? 0.35 : 0.16);
    if (Math.abs(A.flip) > 1e-3) { const s = A.flip * Math.min(1, dt * 9); theta += s; A.flip -= s; }
    if (obj) {
      obj.position.copy(A.off);
      obj.rotation.z = Math.sin(now / 32) * 0.13 * A.wob;
      obj.position.y += Math.sin(Math.PI * (1 - A.bump)) * 0.06 * (A.bump > 0 ? 1 : 0);
    }
    A.wob = Math.max(0, A.wob - dt * 1.8); A.bump = Math.max(0, A.bump - dt * 3.2);
    const R = radius * fitK;   // 세로로 좁은 화면이면 조금 물러나 물건이 옆으로 잘리지 않게
    camera.position.set(R * Math.sin(phi) * Math.sin(theta), R * Math.cos(phi), R * Math.sin(phi) * Math.cos(theta));
    camera.lookAt(0, 0, 0);
    spot.position.copy(camera.position).add(new V(0.25, 0.35, 0));
    back.position.copy(camera.position).negate().setY(0.4);
    const phase=action?(now-action.start)/Math.max(1,action.duration):1;
    if(action&&phase>=1)stopResponse();
    G.Contact194.draw(action&&!$('inspect').classList.contains('peek')?action:null,renderer,scene,camera,phase);
    raf = requestAnimationFrame(loop);
  }

  function close() {
    if (!open) return;
    open = false; stopResponse();cancelAnimationFrame(raf);
    discard();
    clearTimeout(peekT);
    $('inspect').hidden = true;
    $('inspect').classList.remove('peek');
    const f=cur?.onClose,restore=returnFocus;
    if(observing)$('screen-play').inert=false;
    cur=returnFocus=null;direct=observing=false;
    f?.();
    restoreReader?.();
    if(!open&&restore?.isConnected&&restore!==document.body&&!restore.closest('[hidden]'))restore.focus?.({preventScroll:true});
  }

  // 모델은 그대로 두고 설명 글만 바꾼다(반응 멘트)
  function say(html) {
    if (!open) return;
    const b = $('insp-body');
    b.innerHTML = html || '';
    b.scrollTop=0;
    G.UI?.glue?.(b);
    if(observing)markTables(b);
    b.classList.remove('insp-new'); void b.offsetWidth; b.classList.add('insp-new');
    fitPaper();
    if (cur) cur.html = html;
  }
  // 깜짝 장면: 물건을 잠깐 흔든다(fx 이름은 반응 모듈이 정한다)
  function fx(kind) {
    const s = document.querySelector('.insp-stage');
    if (!s || !kind) return;
    s.classList.remove('insp-fx'); void s.offsetWidth; s.classList.add('insp-fx');
    s.dataset.fx = String(kind);
  }

  // 창을 잠깐 내려 방에서 일어나는 일(손 뻗기, 밀리는 의자, 떨어지는 잎)을 보여 주고 다시 올린다
  let peekT = 0;
  function peek(ms) {
    if (!open || !ms) return;
    resetTouch();
    const el = $('inspect');
    el.classList.add('peek');
    clearTimeout(peekT);
    peekT = setTimeout(() => el.classList.remove('peek'), ms);
  }
  // The gesture and its command may fire in the same turn. Retain the
  // original point of contact and the more specific motion.
  let action=null;
  function stopResponse(){G.Contact194.end(action);action=null;}
  function respond(kind,x,y,contact) {
    if(!open||!cur||!renderer||!obj?.children[0]||!kind&&action&&performance.now()-action.start<80)return;
    const hit=contact||(Number.isFinite(x)&&Number.isFinite(y)?contactAt(x,y):null);
    stopResponse();
    action=G.Contact194.begin({model:cur.model,name:cur.title},obj.children[0],hit?.point,{detail:true,cmd:kind});
  }

  // 연습(튜토리얼)이 손동작을 지켜본다: onGesture((kind, acted) => …)
  const onGesture = (f) => { listeners.push(f); return () => { const i = listeners.indexOf(f); if (i >= 0) listeners.splice(i, 1); }; };
  // The field keeps rendering behind the record. Its second camera would
  // repaint every wall, shadow and NPC for the magnifier every frame.
  // Share the casebook's isolated, state-keyed photograph instead.
  let previewSlot=null;
  function clearPreview(){
    const slot=previewSlot;
    if(!slot)return;
    previewSlot=null;
    cancelAnimationFrame(slot.frame);
    const {lens,img}=slot;
    img.onload=img.onerror=null;
    img.remove();
    $('modal').removeAttribute('data-portrait');
    lens.removeAttribute('data-photo');
    lens.hidden=true;
  }
  // The sleeping traveller is below standing portrait height. The players
  // are animated beside the dais, outside its mesh. Photograph the actual
  // room once in these two cases without moving the player's camera.
  const scenePrints=new WeakMap();
  function sceneFrame(space,p,band){
    const {scene,entries,renderer:r}=space.debug;
    const e=entries.find(it=>it.p===p),g=e?.group;
    if(!g?.visible||!e.visible||e.behindDoor||!r||r.getContext().isContextLost())return '';
    const prior=scenePrints.get(g);
    if(prior)return prior;
    const head=g.userData.npc?.B?.head;
    if(!band&&!head)return '';
    const center=band?g.localToWorld(new V(.24,1.48,0)):head.getWorldPosition(new V());
    if(!band)center.y+=.035;
    const half=band?2.05:.335;
    const cam=new THREE.OrthographicCamera(-half,half,half,-half,band?3.9:.14,band?9:2.8);
    cam.position.copy(center).addScaledVector(g.getWorldDirection(new V()),band?6:1);
    cam.position.y+=band?1.85:.09;
    cam.lookAt(center);
    const size=448,rt=new THREE.WebGLRenderTarget(size,size);
    const previous=r.getRenderTarget(),shadows=r.shadowMap.autoUpdate,highlights=[];
    const pixels=new Uint8Array(size*size*4);
    try{
      // Keep the tap highlight on the live object, out of the photograph.
      g.traverse(m=>{
        if(m.userData.hull&&m.material===(m.userData.glow||G.Toon.glowMat)){
          highlights.push([m,m.material]);m.material=m.userData.ink||G.Toon.inkMat;
        }
      });
      r.shadowMap.autoUpdate=false;
      r.setRenderTarget(rt);r.render(scene,cam);
      r.readRenderTargetPixels(rt,0,0,size,size,pixels);
    }finally{
      for(const [m,material] of highlights)m.material=material;
      r.setRenderTarget(previous);r.shadowMap.autoUpdate=shadows;
      rt.dispose();
    }
    if(!pixels.some((n,i)=>i%4!==3&&n>30))return '';
    const pic=document.createElement('canvas');pic.width=pic.height=size;
    const ctx=pic.getContext('2d'),data=ctx.createImageData(size,size),row=size*4;
    for(let y=0;y<size;y++)data.data.set(pixels.subarray(y*row,(y+1)*row),(size-1-y)*row);
    ctx.putImageData(data,0,0);
    const url=pic.toDataURL('image/jpeg',.95);
    scenePrints.set(g,url);
    return url;
  }
  // A portrait shader may cost more than the rest of the room on its first
  // use. Take the already lit face from this frame if it is fully in front
  // of the camera. Never use another person's pixels through an obstruction.
  function portraitFrame(space,p){
    if(p.model!=='common:person'||space.near!==p)return '';
    const {entries,camera}=space.debug,canvas=space.canvas;
    const e=entries.find(it=>it.p===p),head=e?.group.userData.npc?.B?.head;
    if(!head||!e.visible||!e.group.visible||e.behindDoor)return '';
    const pos=head.getWorldPosition(new THREE.Vector3());
    const forward=e.group.getWorldDirection(new THREE.Vector3());
    if(forward.dot(camera.position.clone().sub(pos).normalize())<.45)return '';
    pos.y+=.06;
    const ndc=pos.project(camera);
    if(ndc.z<=-1||ndc.z>=1)return '';
    const x=(1+ndc.x)/2,y=(1-ndc.y)/2,r=canvas.getBoundingClientRect();
    const eye=space.pick(r.left+x*r.width,r.top+y*r.height);
    if(eye?.e!==e)return '';
    const w=canvas.width,h=canvas.height,u=x*w,v=y*h;
    // Retain headroom for hats and a little of the shoulders.
    const above=head.getWorldPosition(new THREE.Vector3());
    above.y+=.37;
    const size=Math.min(2*u,2*v,2*(w-u),2*(h-v),h*(above.project(camera).y-ndc.y));
    if(!(size>=116))return '';
    const c=document.createElement('canvas');c.width=c.height=Math.min(340,Math.round(size));
    const g=c.getContext('2d');
    g.drawImage(canvas,u-size/2,v-size/2,size,size,0,0,c.width,c.height);
    const mid=Math.floor(c.width/2);
    const pixels=g.getImageData(mid-8,mid-8,16,16).data;
    if(!pixels.some((n,i)=>i%4!==3&&n>32))return '';
    return c.toDataURL('image/jpeg',.92);
  }
  function preview(prop){
    clearPreview();
    const lens=$('lens'),scene=G.Space,room=G.Play.cur,id=prop._id;
    if(!lens||!id||!room)return;
    const img=new Image();
    const slot=previewSlot={lens,img,frame:0};
    const active=()=>slot===previewSlot&&room===G.Play.cur&&!lens.hidden&&!$('modal').hidden&&!open;
    // Reserve the answer rows immediately. Photo decoding must not move
    // the dialogue actions while someone is choosing a question.
    if(prop.model==='common:person')$('modal').setAttribute('data-portrait','waiting');
    lens.dataset.photo='waiting';
    lens.hidden=false;
    img.alt='';img.draggable=false;img.decoding='async';
    // The circular crop is narrower than the journal photograph. The first
    // print sits on its left so that the heel and the toe remain together.
    if(id==='pin'&&prop.model?.endsWith('boot-prints'))img.style.objectPosition='14% 50%';
    lens.append(img);
    const fallback=()=>{if(active())lens.dataset.photo='unavailable'};
    img.onerror=fallback;
    img.onload=()=>{
      if(!active())return;
      // A lost WebGL surface can produce a perfectly valid black JPEG.
      // The lens stays usable even if this happens between render and copy.
      try{
        const c=document.createElement('canvas');c.width=c.height=12;
        const g=c.getContext('2d');
        g.drawImage(img,0,0,12,12);
        const px=g.getImageData(0,0,12,12).data;
        if(!px.some((n,i)=>i%4!==3&&n>30))return fallback();
      }catch{return fallback()}
      lens.dataset.photo='ready';
      if(prop.model==='common:person')$('modal').setAttribute('data-portrait','ready');
    };
    // Yield a paint before any WebGL readback. A quick dismissal or opening
    // the full 3D inspection cancels this work without touching the journal.
    slot.frame=requestAnimationFrame(()=>{
      if(!active())return;
      slot.frame=requestAnimationFrame(()=>{
        if(!active())return;
        const band=room.themeId==='14-main'&&room.n===1&&id==='band';
        const seated=room.themeId==='15-tomurai'&&room.n===0&&prop.opts?.seatedDoze;
        try{
          let src;
          if(band||seated)src=sceneFrame(scene,prop,band);
          else {
            try{src=portraitFrame(scene,prop)}catch{/* fall through to the journal */}
            if(!src)src=scene.evidencePhoto?.(id);
          }
          if(src)img.src=src;else fallback();
        }catch{fallback()}
        // Retain the field's close-up finish without baking it into the
        // saved evidence photograph. Space.unfocus releases these maps.
        if(prop.model!=='common:person'&&scene.near===prop){
          const entry=scene.debug?.entries?.find(e=>e.p===prop);
          if(entry?.group)G.Macro?.apply?.(entry.group,prop.model);
        }
      });
    });
  }
  // The record already owns the exact prop, conditions and return callback.
  // The lens invokes that same command, never a name-based lookup in the room.
  function bindRecord(){
    const dialog=$('modal'),lens=$('lens'),actions=$('modal-actions');
    if(!dialog||!lens||!actions||!window.MutationObserver)return;
    const input=G.Input.observeGesture();
    let command=null,reading=null;
    // 고를 말이 칸보다 많으면 사진을 줄여 자리를 내주고, 그래도 남으면 아래에 더 있다고 알린다.
    function crowd(){
      for(const name of ['data-many','data-more'])dialog.removeAttribute(name);
      lens.classList.remove('many');
      if(!command)return;
      const many=actions.scrollHeight>actions.clientHeight+4;
      dialog.toggleAttribute('data-many',many);lens.classList.toggle('many',many);
      more();
    }
    function more(){
      dialog.toggleAttribute('data-more',!!command&&actions.scrollHeight-actions.clientHeight-actions.scrollTop>6);
    }
    actions.addEventListener('scroll',more,{passive:true});
    window.addEventListener('resize',crowd);
    function sync(){
      const canView=!dialog.hidden&&dialog.classList.contains('observe')&&
        !dialog.classList.contains('lockbox')&&!lens.hidden&&observingRoom();
      const next=canView&&[...actions.children].find(b=>!b.disabled&&!b.hidden&&
        ['들여다보기','돌려 보기'].includes(b.textContent.trim()));
      if(next===command)return;
      command=next;input.cancel();
      dialog.toggleAttribute('data-observe19',!!command);
      lens.classList.toggle('observing19',!!command);
      if(command){
        // A different record starts at its first line. An explicit close-up
        // return restores the old offsets after layout in restoreReader.
        $('modal-body').scrollTop=actions.scrollTop=0;
        lens.tabIndex=0;lens.setAttribute('role','button');
        lens.setAttribute('aria-label',$('modal-title').textContent+' 확대');
        G.Typeset?.apply($('modal-title'));
        G.Typeset?.apply(actions);
        markTables($('modal-body'));
      }else{
        lens.removeAttribute('tabindex');lens.removeAttribute('role');lens.removeAttribute('aria-label');
      }
      crowd();
    }
    const watcher=new MutationObserver(sync);
    watcher.observe(dialog,{attributes:true,attributeFilter:['class','hidden']});
    watcher.observe(lens,{attributes:true,attributeFilter:['hidden']});
    watcher.observe(actions,{childList:true});
    actions.addEventListener('click',ev=>{
      if(command&&command.contains(ev.target))reading={
        room:G.Play?.cur,title:$('modal-title').textContent,body:$('modal-body').scrollTop,
        buttons:actions.scrollTop,focus:document.activeElement===lens?'lens':'command'
      };
    },true);
    function enlarge(){
      if(!command||open||dialog.hidden||lens.hidden||!command.isConnected)return;
      command.click();
    }
    lens.addEventListener('pointerdown',e=>{
      if(!command||e.button!==0)return;
      e.preventDefault();
      input.down(e.pointerId,e.clientX,e.clientY,'lens');
      try{lens.setPointerCapture(e.pointerId)}catch{}
    });
    lens.addEventListener('pointermove',e=>input.move(e.pointerId,e.clientX,e.clientY));
    lens.addEventListener('pointerup',e=>{if(input.up(e.pointerId,e.clientX,e.clientY,'lens')==='tap')enlarge()});
    lens.addEventListener('pointercancel',input.cancel);
    window.addEventListener('blur',input.cancel);
    lens.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enlarge()}});
    lens.addEventListener('click',e=>{if(!e.detail)enlarge()});
    return ()=>{
      const prior=reading;reading=null;
      if(!prior)return;
      // Let the restored buttons, Korean line grouping and safe-area layout
      // settle before clamping the previous reading position to a new height.
      requestAnimationFrame(()=>{
        if(open||dialog.hidden||!command||prior.room!==G.Play?.cur||prior.title!==$('modal-title').textContent)return;
        const current=command,body=$('modal-body');
        (prior.focus==='lens'?lens:current).focus({preventScroll:true});
        // Rendering the ruled paper can briefly clamp the bottom line before
        // its insets settle. A fresh user action always wins over restoration.
        let frames=3,stopped=false;
        const events=['pointerdown','wheel','keydown'];
        const stop=()=>{
          stopped=true;
          for(const e of events)dialog.removeEventListener(e,stop,true);
        };
        function restore(){
          if(stopped||open||dialog.hidden||current!==command)return stop();
          body.scrollTop=prior.body;actions.scrollTop=prior.buttons;
          if(--frames)requestAnimationFrame(restore);
          else stop();
        }
        for(const e of events)dialog.addEventListener(e,stop,true);
        restore();
      });
    };
  }
  const restoreReader=bindRecord();
  return { show, close, say, fx, peek, respond, preview, clearPreview, onGesture, gesture, hitTest: onObj, get open() { return open; }, get debug() { return { obj, camera, ray }; } };
})();

// ---------- 썸네일(가방·수첩) ----------
G.Thumb = (() => {
  let r = null, scene, cam;
  const cache = {};
  function setup() {
    const cv = document.createElement('canvas'); cv.width = cv.height = 192;
    r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(192, 192, false);
    scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xfff3df, 0x2a2622, 0.95));
    const d = new THREE.DirectionalLight(0xffffff, 0.7); d.position.set(1, 2, 1.5); scene.add(d);
    cam = new THREE.PerspectiveCamera(30, 1, 0.01, 50);
  }
  function url(model, opts) {
    const key = model + JSON.stringify(opts || {});
    if (cache[key]) return cache[key];
    if (!r) setup();
    const g = G.PropLib.build(model, opts || {});
    if (!g) return '';
    scene.add(g);
    g.updateWorldMatrix(true, true);
    const bb = new THREE.Box3();
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    const c = bb.getCenter(new THREE.Vector3()), s = bb.getSize(new THREE.Vector3());
    const R = Math.max(s.x, s.y, s.z) * 0.85 + 0.01;
    cam.position.set(c.x + R * 1.1, c.y + R * 1.25, c.z + R * 1.9); cam.lookAt(c);
    r.render(scene, cam);
    cache[key] = r.domElement.toDataURL('image/png');
    scene.remove(g); g.traverse((m) => m.geometry && m.geometry.dispose());
    return cache[key];
  }
  return { url };
})();
