// 들여다보기: 물건 하나를 크게 띄워 돌려 보고, 손전등으로 비춰 본다. 가방 썸네일도 여기서 만든다.
window.G = window.G || {};

G.Inspect = (() => {
  const V = THREE.Vector3;
  const $ = (id) => document.getElementById(id);
  let renderer, scene, camera, holder, obj = null, spot, spotTgt, back, hemi, amb;
  let theta = 0.6, phi = 1.05, radius = 3.0, vel = 0, raf = 0, open = false, cur = null;
  let torch = true, backOn = false;
  const ndc = new THREE.Vector2(), ray = new THREE.Raycaster();
  const plane = new THREE.Plane();

  function setup() {
    const cv = $('inspect-canvas');
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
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

    const pts = new Map();
    let last = null, pinch0 = 0, r0 = 0;
    cv.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); cv.setPointerCapture(e.pointerId); last = { x: e.clientX, y: e.clientY };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); r0 = radius; } });
    cv.addEventListener('pointermove', (e) => {
      aim(e.clientX, e.clientY);
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && pinch0) { const [a, b] = [...pts.values()]; radius = clampR(r0 * pinch0 / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y))); return; }
      if (last) { const dx = e.clientX - last.x, dy = e.clientY - last.y; theta -= dx * 0.008; phi = Math.max(0.2, Math.min(Math.PI - 0.2, phi - dy * 0.008)); vel = -dx * 0.008; last = { x: e.clientX, y: e.clientY }; }
    });
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch0 = 0; if (!pts.size) last = null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); radius = clampR(radius * (1 + e.deltaY * 0.0012)); }, { passive: false });
    $('insp-close').onclick = close;
    $('inspect').addEventListener('pointerdown', (e) => { if (e.target.id === 'inspect') close(); });
    window.addEventListener('resize', () => open && resize());
  }
  const clampR = (r) => Math.max(0.9, Math.min(5, r));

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
  }

  // 물건을 원점에 놓고 가장 긴 변이 1.1이 되게 맞춘다
  function normalize(g) {
    const bb = new THREE.Box3();
    g.updateWorldMatrix(true, true);
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    const size = bb.getSize(new V()), c = bb.getCenter(new V());
    const s = 1.1 / Math.max(size.x, size.y, size.z, 0.01);
    const wrap = new THREE.Group();
    g.position.sub(c);
    wrap.add(g); wrap.scale.setScalar(s);
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.castShadow = true; m.receiveShadow = true; } });
    return wrap;
  }

  // { model: '<테마>:<키>', opts, title, html, actions:[{label, primary, onClick}] }
  function show(o) {
    if (!renderer) setup();
    cur = o;
    if (obj) { holder.remove(obj); obj.traverse((m) => m.geometry && m.geometry.dispose()); obj = null; }
    // 뒤에서 비추면 달라지는 물건(def.backlit: 종이 속 워터마크 등)만 그 단추를 보이고, 비추면 그 모습으로 만든다
    const def = G.PropLib.get(o.model), canBack = !!(def && def.backlit);
    if (!canBack) backOn = false;
    const g = G.PropLib.build(o.model, Object.assign({}, o.opts || {}, backOn ? { backlit: true } : {}));
    if (g) { obj = normalize(g); holder.add(obj); }
    // 같은 물건을 다시 띄울 때(조명 바꾸기)는 보던 각도를 그대로 둔다
    if (o.model !== show.lastModel) { theta = o.kind === "wall" ? 0.25 : 0.6; phi = o.kind === "hand" ? 0.75 : 1.1; radius = 3.0; vel = 0; }
    show.lastModel = o.model;
    $('insp-title').textContent = o.title || '';
    $('insp-body').innerHTML = o.html || '';
    const box = $('insp-actions'); box.innerHTML = '';
    const tools = [
      { label: torch ? '손전등 끄기' : '손전등 켜기', onClick: () => { torch = !torch; show(cur); } },
      canBack && { label: backOn ? '뒤 조명 끄기' : '뒤에서 비추기', onClick: () => { backOn = !backOn; show(cur); } },
      { label: "처음 자세", onClick: () => { theta = 0.6; phi = 1.05; radius = 3.0; } },
    ].filter(Boolean);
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
    camera.position.set(radius * Math.sin(phi) * Math.sin(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.cos(theta));
    camera.lookAt(0, 0, 0);
    spot.position.copy(camera.position).add(new V(0.25, 0.35, 0));
    back.position.copy(camera.position).negate().setY(0.4);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }

  function close() {
    if (!open) return;
    open = false; cancelAnimationFrame(raf);
    $('inspect').hidden = true;
    $('inspect').classList.remove('peek');
    if (cur && cur.onClose) { const f = cur.onClose; cur = null; f(); }
  }

  // 모델은 그대로 두고 설명 글만 바꾼다(반응 멘트)
  function say(html) {
    if (!open) return;
    const b = $('insp-body');
    b.innerHTML = html || '';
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
  // 창 안의 작은 손: 행동 버튼을 누르면 물건 쪽으로 뻗었다 돌아간다
  function hand() {
    const stage = document.querySelector('.insp-stage');
    if (!stage) return;
    let h = stage.querySelector('.insp-hand');
    if (!h) { h = document.createElement('canvas'); h.className = 'insp-hand'; h.width = 176; h.height = 220; stage.appendChild(h); }
    if (G.Space && G.Space.paintHand) G.Space.paintHand(h);
    h.classList.remove('reach'); void h.offsetWidth; h.classList.add('reach');
  }

  return { show, close, say, fx, peek, hand, get open() { return open; } };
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
