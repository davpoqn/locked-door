// 소품 갤러리: 테마별 소품을 썸네일로 보여 주고, 하나를 골라 돌려 볼 수 있다.
// 검수용: window.__gallery.errors 에 만들다 실패한 소품과 에러가 쌓인다.
(() => {
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  window.__gallery = { errors: [], ready: false };

  // ---------- 공용 장면 ----------
  function makeScene(withWall) {
    const s = new THREE.Scene();
    s.background = new THREE.Color(0x1b2130);
    s.add(new THREE.HemisphereLight(0xc9d6ee, 0x20242e, 0.75));
    const key = new THREE.DirectionalLight(0xfff1dc, 0.9); key.position.set(3, 6, 5); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    const sc = key.shadow.camera; sc.left = -4; sc.right = 4; sc.top = 4; sc.bottom = -4; sc.near = 0.5; sc.far = 20;
    s.add(key);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshToonMaterial({ color: 0x2c3446 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
    const grid = new THREE.GridHelper(20, 20, 0x45506a, 0x39425a); grid.position.y = 0.001; s.add(grid);
    if (withWall) {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), new THREE.MeshToonMaterial({ color: 0x8d929c }));
      wall.position.set(0, 4, -0.001); wall.receiveShadow = true; s.add(wall);
    }
    return s;
  }

  function fitCamera(cam, obj, aspect) {
    const bb = new THREE.Box3().setFromObject(obj);
    const size = bb.getSize(new THREE.Vector3()), center = bb.getCenter(new THREE.Vector3());
    const r = Math.max(size.x, size.y, size.z, 0.05) * 0.75 + 0.05;
    const dist = r / Math.tan((cam.fov * Math.PI) / 360) * (aspect < 1 ? 1.3 : 1.05);
    const dir = new THREE.Vector3(0.75, 0.55, 1).normalize();
    cam.position.copy(center).addScaledVector(dir, dist);
    cam.near = Math.max(0.01, dist / 100); cam.far = dist * 20;
    cam.lookAt(center); cam.updateProjectionMatrix();
    return { center, dist };
  }

  // ---------- 썸네일 ----------
  const thumbR = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  thumbR.setSize(256, 256); thumbR.shadowMap.enabled = true;
  const thumbCam = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
  const sceneFloor = makeScene(false), sceneWall = makeScene(true);

  function thumb(def, canvas) {
    let obj;
    try { obj = def.build({}); }
    catch (e) {
      window.__gallery.errors.push({ id: `${def.themeId}:${def.key}`, error: String(e && e.stack || e) });
      return false;
    }
    const scene = def.kind === 'wall' ? sceneWall : sceneFloor;
    obj.traverse((m) => { if (m.isMesh) { m.castShadow = true; } });
    scene.add(obj);
    fitCamera(thumbCam, obj, 1);
    thumbR.render(scene, thumbCam);
    canvas.width = 256; canvas.height = 256;
    canvas.getContext('2d').drawImage(thumbR.domElement, 0, 0);
    scene.remove(obj);
    return true;
  }

  // ---------- 목록 ----------
  let current = null;
  function renderThemes() {
    const box = $('theme-list');
    box.innerHTML = '';
    G.PROP_THEMES.forEach((t) => {
      const n = G.PropLib.list(t).length;
      const info = G.PropLib.info(t);
      const b = document.createElement('button');
      b.className = 'theme' + (t === current ? ' on' : '') + (n ? '' : ' empty');
      b.innerHTML = `<b>${info.title || t}</b><span>${n}</span>`;
      b.onclick = () => showTheme(t);
      box.appendChild(b);
    });
  }

  function showTheme(t) {
    current = t;
    const info = G.PropLib.info(t);
    $('theme-title').textContent = info.title || t;
    $('theme-desc').textContent = info.desc || '';
    const grid = $('grid');
    grid.innerHTML = '';
    G.PropLib.list(t).forEach((def) => {
      const card = document.createElement('div');
      card.className = 'card';
      const cv = document.createElement('canvas');
      const ok = thumb(def, cv);
      if (!ok) card.classList.add('err');
      const sz = def.size ? def.size.map((v) => v.toFixed(2)).join(' × ') + ' m' : '';
      card.innerHTML = `<div class="t"><b>${def.name || def.key}</b><small>${def.room || ''}${sz ? ' · ' + sz : ''}</small>${ok ? '' : '<div class="err-msg">만들기 실패</div>'}</div>`;
      card.prepend(cv);
      card.onclick = () => openViewer(def);
      grid.appendChild(card);
    });
    renderThemes();
    history.replaceState(null, '', `?theme=${t}`);
  }

  // ---------- 크게 보기 ----------
  const viewR = new THREE.WebGLRenderer({ canvas: $('view-canvas'), antialias: true });
  viewR.shadowMap.enabled = true;
  viewR.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const viewCam = new THREE.PerspectiveCamera(32, 1, 0.01, 200);
  let viewScene = null, viewObj = null, person = null, showPerson = true;
  let yaw = 0.6, pitch = 0.45, dist = 3, target = new THREE.Vector3(), running = false;

  function openViewer(def) {
    viewScene = makeScene(def.kind === 'wall');
    try { viewObj = def.build({}); }
    catch (e) { $('v-desc').textContent = String(e); return; }
    viewObj.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    viewScene.add(viewObj);
    person = G.Avatar ? G.Avatar.build(G.Avatar.DEFAULT) : null;
    if (person) {
      const bb = new THREE.Box3().setFromObject(viewObj);
      person.position.set(bb.max.x + 0.5, 0, def.kind === 'wall' ? 0.6 : 0);
      person.visible = showPerson;
      viewScene.add(person);
    }
    $('v-name').textContent = def.name || def.key;
    const sz = def.size ? def.size.map((v) => v.toFixed(2)).join(' × ') + ' m (가로 × 높이 × 깊이)' : '';
    $('v-meta').textContent = `${def.themeId}:${def.key} · ${def.kind}${def.room ? ' · ' + def.room : ''}${sz ? ' · ' + sz : ''}`;
    $('v-desc').textContent = def.desc || '';
    $('viewer').classList.add('on');
    resizeViewer();
    const f = fitCamera(viewCam, viewObj, viewCam.aspect);
    target.copy(f.center); dist = f.dist;
    history.replaceState(null, '', `?theme=${def.themeId}&prop=${def.key}`);
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function closeViewer() { $('viewer').classList.remove('on'); running = false; history.replaceState(null, '', `?theme=${current}`); }
  function resizeViewer() {
    const c = $('view-canvas'), r = c.getBoundingClientRect();
    viewR.setSize(r.width, r.height, false);
    viewCam.aspect = r.width / Math.max(1, r.height); viewCam.updateProjectionMatrix();
  }
  function loop() {
    if (!running) return;
    requestAnimationFrame(loop);
    viewCam.position.set(
      target.x + dist * Math.cos(pitch) * Math.sin(yaw),
      target.y + dist * Math.sin(pitch),
      target.z + dist * Math.cos(pitch) * Math.cos(yaw));
    viewCam.lookAt(target);
    viewR.render(viewScene, viewCam);
  }
  const vc = $('view-canvas');
  let drag = null;
  vc.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw, pitch }; vc.setPointerCapture(e.pointerId); });
  vc.addEventListener('pointermove', (e) => {
    if (!drag) return;
    yaw = drag.yaw - (e.clientX - drag.x) / 200;
    pitch = Math.max(-0.1, Math.min(1.45, drag.pitch + (e.clientY - drag.y) / 200));
  });
  vc.addEventListener('pointerup', () => { drag = null; });
  vc.addEventListener('wheel', (e) => { e.preventDefault(); dist = Math.max(0.1, dist * (1 + e.deltaY * 0.001)); }, { passive: false });
  window.addEventListener('resize', () => { if (running) resizeViewer(); });
  $('v-close').onclick = closeViewer;
  $('v-scale').onclick = () => { showPerson = !showPerson; if (person) person.visible = showPerson; };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeViewer(); });

  // ---------- 시작 ----------
  G.loadPropThemes('', () => {
    window.__gallery.ready = true;
    const t = params.get('theme') || G.PropLib.themes()[0] || G.PROP_THEMES[0];
    showTheme(t);
    const p = params.get('prop');
    if (p) { const d = G.PropLib.get(`${t}:${p}`); if (d) openViewer(d); }
  });
})();
