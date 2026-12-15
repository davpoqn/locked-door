// 들여다보기: 물건 하나를 크게 띄워 돌려 보고, 손전등으로 비춰 본다. 가방 썸네일도 여기서 만든다.
window.G = window.G || {};

G.Inspect = (() => {
  const V = THREE.Vector3;
  const $ = (id) => document.getElementById(id);
  let renderer, scene, camera, holder, obj = null, spot, spotTgt, back, hemi, amb;
  let theta = 0.6, phi = 1.05, radius = 3.0, vel = 0, raf = 0, open = false, cur = null;
  let torch = true, backOn = false, fitK = 1;
  let undress, resetTouch, zoom=1, cropX=0, cropY=0;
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
    resetTouch=()=>{if(H)clearTimeout(H.long);H=last=null;lastTap=pinch0=0;pts.clear();release()};
    cv.addEventListener('pointerdown', (e) => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { cv.setPointerCapture(e.pointerId); } catch (_) { /* 이미 뗀 손가락 */ } last = { x: e.clientX, y: e.clientY };
      if (pts.size >= 2) {
        if (H) { clearTimeout(H.long); H = null; }
        release(); last=null; vel=lastTap=0;
        const [a,b]=[...pts.values()], [u,v]=uv((a.x+b.x)/2,(a.y+b.y)/2);
        pinch0=Math.max(12,Math.hypot(a.x-b.x,a.y-b.y));r0=zoom;
        px=cropX+u/zoom;py=cropY+v/zoom;return;
      }
      if (pts.size === 1 && onObj(e.clientX, e.clientY)) {
        last = null;
        H = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false, fired: false, rev: 0, dir: 0, ax: e.clientX, amp: 0 };
        H.long = setTimeout(() => { if (H && !H.moved && !H.fired) gesture('knock', e.clientX, e.clientY); }, 520);
      }
    });
    cv.addEventListener('pointermove', (e) => {
      aim(e.clientX, e.clientY);
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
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
      if (H && e.pointerId === H.id) {
        const h = H; H = null; clearTimeout(h.long);
        const dx = e.clientX - h.x0, dy = e.clientY - h.y0, dt = performance.now() - h.t0, dist = Math.hypot(dx, dy);
        if (!h.fired && e.type === 'pointerup') {
          if (!h.moved) {
            const now = performance.now();
            if (now - lastTap < 340) { lastTap = 0; gesture('dbl', e.clientX, e.clientY); } else lastTap = now;
          } else if (h.rev >= 3) gesture('rub', e.clientX, e.clientY);
          else if (dt < 280 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) gesture('flick', e.clientX, e.clientY, Math.sign(dx));
          else if (dy < -40 && -dy > Math.abs(dx)) gesture('lift', e.clientX, e.clientY);
          else if (Math.abs(dx) > 40 && Math.abs(dx) >= Math.abs(dy)) gesture('push', e.clientX, e.clientY);
        }
        if (dist >= 0) release();
      }
      pts.delete(e.pointerId); if (pts.size < 2) pinch0 = 0; if (!pts.size) last = null;
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();const [u,v]=uv(e.clientX,e.clientY),old=zoom;
      zoom=Math.min(3.5,Math.max(1,old*Math.exp(-e.deltaY*.0015)));
      cropX+=u*(1/old-1/zoom);cropY+=v*(1/old-1/zoom);project();aim(e.clientX,e.clientY);
    }, { passive: false });
    $('insp-close').onclick = close;
    $('inspect').addEventListener('pointerdown', (e) => { if (e.target.id === 'inspect') close(); });
    window.addEventListener('resize', () => open && resize());
  }

  // ---------- 손동작 ----------
  const A = { off: new V(), want: new V(), held: false, wob: 0, bump: 0, flip: 0, t: 0 };   // 끌림·흔들림·통 튐·뒤집기
  const listeners = [];
  function onObj(x, y) {
    if (!obj) return false;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // 보이는 면만(three r128 광선은 숨긴 것·투명한 것·선분도 맞힌다)
    return ray.intersectObject(obj, true).some((h) => { if (!h.object.isMesh) return false;   // 먹선(선분)은 광선이 1 m 두께로 잡아서 뺀다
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
    hand(kind,x,y);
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
    const c = renderer.domElement, r = c.parentElement.getBoundingClientRect();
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
    resetTouch();undress?.();undress=null;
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
    action=null;
    if (!renderer) setup();
    discard();
    if(!open||o.model!==show.lastModel){zoom=1;cropX=cropY=0;backOn=false;show.lastModel=null}
    cur = o;
    // 뒤에서 비추면 달라지는 물건(def.backlit: 종이 속 워터마크 등)만 그 단추를 보이고, 비추면 그 모습으로 만든다
    const def = G.PropLib.get(o.model), canBack = !!(def && def.backlit);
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
    }
    // 같은 물건을 다시 띄울 때(조명 바꾸기)는 보던 각도를 그대로 둔다
    if (o.model !== show.lastModel) { theta = o.kind === "wall" ? 0.25 : 0.6; phi = o.kind === "hand" ? 0.75 : 1.1; radius = 3.0; vel = 0; A.off.set(0, 0, 0); A.want.set(0, 0, 0); A.wob = A.bump = A.flip = 0; }
    show.lastModel = o.model;
    $('insp-title').textContent = o.title || '';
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
    }
    $('insp-body').innerHTML = o.html || '';
    G.UI?.glue?.($('insp-body'));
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
    renderer.render(scene, camera);
    if(action){
      const phase=(now-action.start)/action.duration;
      if(phase>=1)action=null;
      else if(!$('inspect').classList.contains('peek'))
        G.FieldHands.render(renderer,action,phase,camera.aspect,torch?'night':'lamp');
    }
    raf = requestAnimationFrame(loop);
  }

  function close() {
    if (!open) return;
    open = false; action=null;cancelAnimationFrame(raf);
    discard();
    $('inspect').hidden = true;
    $('inspect').classList.remove('peek');
    if (cur && cur.onClose) { const f = cur.onClose; cur = null; f(); }
  }

  // 모델은 그대로 두고 설명 글만 바꾼다(반응 멘트)
  function say(html) {
    if (!open) return;
    const b = $('insp-body');
    b.innerHTML = html || '';
    G.UI?.glue?.(b);
    b.classList.remove('insp-new'); void b.offsetWidth; b.classList.add('insp-new');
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
    const el = $('inspect');
    el.classList.add('peek');
    clearTimeout(peekT);
    peekT = setTimeout(() => el.classList.remove('peek'), ms);
  }
  // The gesture and its command may fire in the same turn. Retain the
  // original point of contact and the more specific motion.
  let action=null;
  function hand(kind,x,y) {
    if(!open||!cur||!renderer||!kind&&action&&performance.now()-action.start<80)return;
    const r=renderer.domElement.getBoundingClientRect();
    const u=Number.isFinite(x)&&r.width?(x-r.left)/r.width:.5;
    const v=Number.isFinite(y)&&r.height?(y-r.top)/r.height:.55;
    action=G.FieldHands.begin({model:cur.model,name:cur.title},u,v,false);
    action.duration=520;
    const style={push:'push',shake:'shake',lift:'lift',flick:'page',rub:'rub',knock:'knock',dbl:'slide'}[kind];
    if(style)action.style=style;
  }

  // 연습(튜토리얼)이 손동작을 지켜본다: onGesture((kind, acted) => …)
  const onGesture = (f) => { listeners.push(f); return () => { const i = listeners.indexOf(f); if (i >= 0) listeners.splice(i, 1); }; };
  return { show, close, say, fx, peek, hand, onGesture, gesture, hitTest: onObj, get open() { return open; }, get debug() { return { obj, camera, ray }; } };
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
