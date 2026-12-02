// 3D 방 렌더러: 잘라 낸 벽(컷어웨이) 방, 툰 셰이딩, 캐릭터, 탭 선택, 돋보기(확대 원).
// 방의 논리(이동, 충돌, 조사 판정)는 room.js 가 칸 좌표로 계산하고, 여기서는 그리기만 한다.
// 칸 좌표 (x, y) -> 월드 좌표 (x, 0, y). 1칸 = 1m.
window.G = window.G || {};

G.R3D = (() => {
  const WALL_H = 2.6, WALL_T = 0.16;
  const V = THREE.Vector3;
  let renderer, scene, camera, canvas, root, player, floorMesh, keyLight;
  let stage = null, st = null, cols = 0, rows = 0;
  let props = [];
  let zoom = 0.3, first = true;
  const camPos = new V(), camTgt = new V();
  let lastX = 0, lastZ = 0, walkT = 0, walkAmp = 0;
  let hiProp = null;
  let tapCb = null;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  // 돋보기
  let lensRenderer = null, lensCam, focusP = null;
  const $ = (id) => document.getElementById(id);

  function init(cv) {
    canvas = cv;
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05060a);
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
    scene.add(new THREE.HemisphereLight(0x8fa4cc, 0x10131b, 0.5));
    scene.add(new THREE.AmbientLight(0x2c3446, 0.22));
    keyLight = new THREE.DirectionalLight(0xffeccc, 1.05);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight, keyLight.target);
    root = new THREE.Group();
    scene.add(root);
    player = makePlayer();
    scene.add(player);

    lensCam = new THREE.PerspectiveCamera(30, 1, 0.05, 60);
    const lc = $('lens-canvas');
    if (lc) {
      lensRenderer = new THREE.WebGLRenderer({ canvas: lc, antialias: true });
      lensRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      lensRenderer.shadowMap.enabled = true;
    }
    bindPointer();
  }

  // ---------- 입력: 탭, 휠 확대, 두 손가락 확대 ----------
  function bindPointer() {
    const pts = new Map();
    let pinch0 = 0, zoom0 = 0, downAt = null;
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = clamp(zoom + e.deltaY * 0.0011, 0, 1); }, { passive: false });
    canvas.addEventListener('pointerdown', (e) => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoom; downAt = null; }
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && pinch0) { const [a, b] = [...pts.values()]; zoom = clamp(zoom0 - (Math.hypot(a.x - b.x, a.y - b.y) - pinch0) / 400, 0, 1); }
    });
    const up = (e) => {
      if (downAt && pts.size === 1 && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 10 && performance.now() - downAt.t < 500 && tapCb) tapCb(pick(e.clientX, e.clientY));
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch0 = 0;
      if (!pts.size) downAt = null;
    };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', (e) => { pts.delete(e.pointerId); downAt = null; });
  }
  const onTap = (cb) => { tapCb = cb; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  function zoomBy(d) { zoom = clamp(zoom + d, 0, 1); }

  // ---------- 캐릭터 ----------
  // 꾸미기 설정(G.Avatar)으로 사람 캐릭터를 만든다.
  // 플레이어: 고른 탐정의 평면 그림을 세운 종이 인형(js/detective.js)
  function makePlayer() { return G.Detective.sprite(G.Avatar.sex()); }
  function refreshPlayer() {
    if (!scene) return;
    const p = makePlayer();
    p.position.copy(player.position); p.rotation.copy(player.rotation);
    scene.remove(player); player = p; scene.add(player);
  }

  // ---------- 방 만들기 ----------
  function clear() {
    while (root.children.length) root.remove(root.children[0]);
    props = []; hiProp = null; focusP = null; stage = null;
  }

  function wallSide(o) {
    const w = o.w || 1, h = o.h || 1;
    if (o.y === 0) return 'n';
    if (o.x === 0) return 'w';
    if (o.x + w === cols) return 'e';
    if (o.y + h === rows) return 's';
    return null;
  }

  function build(stg, state) {
    clear();
    stage = stg; st = state;
    cols = stg.map[0].length; rows = stg.map.length;
    first = true;
    zoom = canvas.clientWidth > 900 ? 0.62 : 0.28;
    const T = G.Toon;
    const fw = cols - 2, fd = rows - 2, cx = cols / 2, cz = rows / 2;

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(cols + 60, rows + 60), new THREE.MeshBasicMaterial({ color: 0x05060a }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(cx, -0.03, cz);
    root.add(ground);

    const ft = T.floorTex(stg.floor3d || '#2c3850').clone();
    ft.needsUpdate = true; ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(fw, fd);
    floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(fw, fd), T.mat(0xffffff, { map: ft }));
    floorMesh.rotation.x = -Math.PI / 2; floorMesh.position.set(cx, 0, cz);
    floorMesh.receiveShadow = true; floorMesh.userData.floor = true;
    root.add(floorMesh);

    const wt = T.wallTex(stg.wall3d || '#8d929c').clone();
    wt.needsUpdate = true; wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
    const wallMat = (len) => { const t = wt.clone(); t.needsUpdate = true; t.repeat.set(len, 1); return T.mat(0xffffff, { map: t }); };
    const walls = [
      T.box(fw + WALL_T * 2, WALL_H, WALL_T, 0, cx, WALL_H / 2, 1 - WALL_T / 2, { mat: wallMat(fw) }),
      T.box(WALL_T, WALL_H, fd, 0, 1 - WALL_T / 2, WALL_H / 2, cz, { mat: wallMat(fd) }),
      T.box(WALL_T, WALL_H, fd, 0, cols - 1 + WALL_T / 2, WALL_H / 2, cz, { mat: wallMat(fd) }),
      T.box(fw + WALL_T * 2, 0.24, WALL_T, 0x2a2e37, cx, 0.12, rows - 1 + WALL_T / 2),
    ];
    walls.forEach((m) => { m.userData.wall = true; root.add(m); });
    // 벽 윗면, 걸레받이, 배관
    root.add(T.box(fw + WALL_T * 2, 0.04, WALL_T + 0.02, 0x161920, cx, WALL_H + 0.02, 1 - WALL_T / 2, { edges: false }));
    root.add(T.box(WALL_T + 0.02, 0.04, fd, 0x161920, 1 - WALL_T / 2, WALL_H + 0.02, cz, { edges: false }));
    root.add(T.box(WALL_T + 0.02, 0.04, fd, 0x161920, cols - 1 + WALL_T / 2, WALL_H + 0.02, cz, { edges: false }));
    root.add(T.box(fw, 0.12, 0.03, 0x2a2e37, cx, 0.06, 1 + 0.015, { edges: false }));
    root.add(T.box(0.03, 0.12, fd, 0x2a2e37, 1 + 0.015, 0.06, cz, { edges: false }));
    root.add(T.box(0.03, 0.12, fd, 0x2a2e37, cols - 1 - 0.015, 0.06, cz, { edges: false }));
    root.add(T.cyl(0.06, 0.06, fw, 0x3b404a, cx, 2.3, 1 + 0.12, { rz: Math.PI / 2 }));
    root.add(T.cyl(0.06, 0.06, fd, 0x3b404a, 1 + 0.12, 2.3, cz, { rx: Math.PI / 2 }));

    stg.objects.forEach(addProp);
    dress(stg);

    keyLight.position.set(cx - 6, 9, cz + 5);
    keyLight.target.position.set(cx, 0, cz);
    const sc = keyLight.shadow.camera, s = Math.max(cols, rows) * 0.8;
    sc.left = -s; sc.right = s; sc.top = s; sc.bottom = -s; sc.near = 1; sc.far = 45;
    sc.updateProjectionMatrix();

    lastX = st.px; lastZ = st.py;
    resize();
  }

  // 꾸밈 소품: 퍼즐과 무관한 장식. 충돌·조사 대상이 아니고, 방 이름으로 정해진 난수라 매번 같은 자리에 놓인다.
  function dress(stg) {
    if (stg.dress === false) return;
    const T = G.Toon;
    let seed = [...stg.title].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    const busy = (x, y, pad = 0.25) => stg.objects.some((o) => x > o.x - pad && x < o.x + (o.w || 1) + pad && y > o.y - pad && y < o.y + (o.h || 1) + pad)
      || Math.hypot(x - stg.start.x, y - stg.start.y) < 1.1;
    const spot = (margin) => { for (let k = 0; k < 20; k++) { const x = 1 + margin + rnd() * (cols - 2 - margin * 2), y = 1 + margin + rnd() * (rows - 2 - margin * 2); if (!busy(x, y)) return [x, y]; } return null; };
    const kinds = ['text', 'diagram', 'table'];
    const n = Math.round((cols * rows) / 22);
    for (let i = 0; i < n; i++) {
      const p = spot(0.4); if (!p) continue;
      root.add(T.sheet(0.27, 0.35, T.paper(kinds[i % 3]), p[0], 0.004 + i * 0.0004, p[1], { rx: -Math.PI / 2, rz: rnd() * 6.28 }));
    }
    for (let i = 0; i < 2; i++) {
      const p = spot(0.6); if (!p) continue;
      const can = T.cyl(0.05, 0.05, 0.15, i ? 0xd8d8d8 : 0xc4433b, p[0], 0.05, p[1], { rz: Math.PI / 2, t: 0.01 });
      can.rotation.y = rnd() * 6.28; root.add(can);
    }
    // 벽 쪽 상자 더미
    for (let i = 0; i < 3; i++) {
      const wallX = rnd() < 0.5;
      const x = wallX ? (rnd() < 0.5 ? 1.45 : cols - 1.45) : 1.6 + rnd() * (cols - 3.2);
      const y = wallX ? 1.6 + rnd() * (rows - 3.2) : 1.45;
      if (busy(x, y, 0.5)) continue;
      const s = 0.45 + rnd() * 0.2;
      root.add(T.box(s, s * 0.75, s * 0.8, 0xa98252, x, s * 0.375, y, { ry: rnd() * 0.6 - 0.3 }));
      if (rnd() < 0.5) root.add(T.box(s * 0.7, s * 0.5, s * 0.6, 0xb8915f, x + 0.03, s * 0.75 + s * 0.25, y, { ry: rnd() }));
    }
    // 빈 벽에 액자
    let pi = 0;
    for (let x = 2; x < cols - 2; x += 3) {
      const cxp = x + 0.5;
      if (stg.objects.some((o) => o.y === 0 && cxp > o.x - 0.6 && cxp < o.x + (o.w || 1) + 0.6)) continue;
      if (rnd() < 0.4) continue;
      root.add(T.box(0.74, 0.56, 0.05, 0x2a2420, cxp, 1.62, 1.03));
      root.add(T.sheet(0.62, 0.44, T.picture(pi++), cxp, 1.62, 1.058, { ink: false }));
    }
  }

  function addProp(o) {
    const T = G.Toon;
    const w = o.w || 1, h = o.h || 1;
    const sd = wallSide(o);
    const model = o.model || (sd ? 'poster' : 'crate');
    // 'model' 이 '<테마>:<소품키>' 형식이면 테마 소품 라이브러리에서 만든다(실제 크기, m 단위).
    const libDef = model.includes(':') && G.PropLib ? G.PropLib.get(model) : null;
    const fn = libDef ? ((sw, sd, oo) => libDef.build(oo)) : (G.Props[model] || G.Props.crate);
    let g, normal;
    if (sd) {
      const span = (sd === 'n' || sd === 's') ? w : h;
      g = fn(span, 0.3, o);
      if (sd === 'n') { g.position.set(o.x + w / 2, 0, 1); normal = new V(0, 0, 1); }
      if (sd === 'w') { g.position.set(1, 0, o.y + h / 2); g.rotation.y = Math.PI / 2; normal = new V(1, 0, 0); }
      if (sd === 'e') { g.position.set(cols - 1, 0, o.y + h / 2); g.rotation.y = -Math.PI / 2; normal = new V(-1, 0, 0); }
      if (sd === 's') { g.position.set(o.x + w / 2, 0, rows - 1); g.rotation.y = Math.PI; normal = new V(0, 0, -1); }
    } else {
      g = fn(w, h, o);
      g.position.set(o.x + w / 2, 0, o.y + h / 2);
      if (o.rot) g.rotation.y = o.rot;
      normal = null;
    }
    g.userData.propObj = o;
    root.add(g);
    let item = null;
    if (o.gives && g.userData.itemAt) {
      item = new THREE.Group();
      item.add(T.box(0.16, 0.025, 0.12, 0xf4ead0, 0, 0.012, 0, { t: 0.008 }));
      item.add(T.glow(0xffd36b, 0.05, 0.05, 0.05, 0, 0.06, 0));
      item.position.copy(g.userData.itemAt);
      g.add(item);
    }
    g.updateWorldMatrix(true, true);
    const bb = new THREE.Box3().setFromObject(g);
    const center = bb.getCenter(new V()), size = bb.getSize(new V());
    let sparkle = null;
    if (!o.deco) {
      sparkle = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkleTex(), depthTest: false, transparent: true }));
      sparkle.scale.set(0.32, 0.32, 1);
      sparkle.position.set(center.x, bb.max.y + 0.3, center.z);
      sparkle.renderOrder = 5;
      root.add(sparkle);
    }
    props.push({ obj: o, group: g, center, size, top: bb.max.y, normal, item, sparkle });
  }

  let _spark = null;
  function sparkleTex() {
    if (_spark) return _spark;
    _spark = G.Toon.canvasTex('sparkle', 64, 64, (x, w, h) => {
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 30);
      g.addColorStop(0, 'rgba(255,230,150,1)'); g.addColorStop(0.35, 'rgba(255,200,90,.6)'); g.addColorStop(1, 'rgba(255,200,90,0)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#fff6d8';
      x.beginPath(); x.moveTo(32, 4); x.lineTo(36, 28); x.lineTo(60, 32); x.lineTo(36, 36); x.lineTo(32, 60); x.lineTo(28, 36); x.lineTo(4, 32); x.lineTo(28, 28); x.closePath(); x.fill();
    });
    return _spark;
  }

  function resize() {
    if (!renderer) return;
    const r = canvas.parentElement.getBoundingClientRect();
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
    camera.aspect = r.width / Math.max(1, r.height);
    camera.updateProjectionMatrix();
    resizeLens();
  }

  // ---------- 선택 ----------
  function propOf(m) {
    while (m) { if (m.userData && m.userData.propObj) return m.userData.propObj; m = m.parent; }
    return null;
  }
  function pick(clientX, clientY) {
    if (!stage) return {};
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(root.children, true);
    for (const h of hits) {
      const m = h.object;
      if (m.userData.hull || m.isLine || m.isLineSegments || m.isSprite) continue;
      const o = propOf(m);
      if (o) { if (o.deco) return {}; return { obj: o }; }
      if (m === floorMesh) return { x: h.point.x, y: h.point.z };
    }
    return {};
  }

  function project(v) {
    const p = v.clone().project(camera);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height, behind: p.z > 1 };
  }

  function setHighlight(p, on) {
    if (!p) return;
    p.group.traverse((m) => { if (m.userData.hull) m.material = on ? G.Toon.glowMat : G.Toon.inkMat; });
  }

  // ---------- 매 프레임 ----------
  function render(time, near) {
    if (!stage || !renderer) return;
    const ud = player.userData;
    const dx = st.px - lastX, dz = st.py - lastZ, step = Math.hypot(dx, dz);
    player.position.set(st.px, 0, st.py);
    if (step > 1e-4) {
      const want = Math.atan2(dx, dz);
      let d = want - player.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
      player.rotation.y += d * 0.35;
      walkT += step * 6.5; walkAmp = Math.min(1, walkAmp + 0.2);
    } else walkAmp *= 0.8;
    if (ud.animate) ud.animate(walkT, walkAmp);
    lastX = st.px; lastZ = st.py;

    // 카메라: 가까이(캐릭터 따라가기) ~ 멀리(방 전체)
    const center = new V(cols / 2, 0, rows / 2 + 0.3);
    const tgt = new V(st.px, 0, st.py).lerp(center, zoom); tgt.y = 0.7;
    // 방 전체가 화면에 들어오는 거리(가로·세로 시야각 모두 고려)
    const vh = Math.tan((camera.fov * Math.PI) / 360), hh = vh * camera.aspect;
    const fit = Math.max((cols / 2 + 0.6) / hh, (rows / 2 + 1.2) / vh * 0.9) + 1.5;
    const dist = lerp(7, Math.max(7, fit), zoom);
    const dir = new V(0.14, 1.08, 1).normalize();
    const want = tgt.clone().addScaledVector(dir, dist);
    if (first) { camPos.copy(want); camTgt.copy(tgt); first = false; }
    else { camPos.lerp(want, 0.12); camTgt.lerp(tgt, 0.12); }
    camera.position.copy(camPos); camera.lookAt(camTgt);

    const nearP = near ? props.find((p) => p.obj === near) : null;
    if (nearP !== hiProp) { setHighlight(hiProp, false); setHighlight(nearP, true); hiProp = nearP; }

    for (const p of props) {
      if (p.item) { p.item.visible = !st.flags['got_' + p.obj.gives.item]; p.item.rotation.y = time / 700; }
      if (p.sparkle) {
        p.sparkle.visible = !st.seen[p.obj.id];
        p.sparkle.position.y = p.top + 0.3 + Math.sin(time / 300 + p.center.x) * 0.06;
        const s = 0.28 + Math.sin(time / 180 + p.center.z) * 0.05; p.sparkle.scale.set(s, s, 1);
      }
    }
    renderer.render(scene, camera);

    const lab = $('obj-label');
    if (lab) {
      if (nearP && !focusP) {
        const s = project(new V(nearP.center.x, nearP.top + 0.15, nearP.center.z));
        lab.textContent = nearP.obj.name; lab.hidden = false;
        lab.style.left = s.x + 'px'; lab.style.top = s.y + 'px';
      } else lab.hidden = true;
    }
    if (focusP) renderLens();
  }

  // ---------- 돋보기 ----------
  function resizeLens() {
    if (!lensRenderer) return;
    const c = $('lens-canvas');
    const s = c.clientWidth || 300;
    lensRenderer.setSize(s, s, false);
  }
  function focus(o) {
    const p = props.find((x) => x.obj === o);
    if (!p || !lensRenderer) return;
    focusP = p;
    $('lens').hidden = false; $('lens-line').hidden = false;
    resizeLens();
    const s = Math.max(p.size.x, p.size.y * 0.9, p.size.z);
    const dist = 0.9 + s * 1.45;
    const dir = p.normal ? p.normal.clone().add(new V(0.08, 0.32, 0)).normalize() : new V(0.12, 1.0, 0.95).normalize();
    lensCam.position.copy(p.center).addScaledVector(dir, dist);
    lensCam.lookAt(p.center);
  }
  function unfocus() {
    focusP = null;
    if ($('lens')) { $('lens').hidden = true; $('lens-line').hidden = true; }
  }
  function renderLens() {
    lensRenderer.render(scene, lensCam);
    const lens = $('lens').getBoundingClientRect();
    const cxl = lens.left + lens.width / 2, cyl = lens.top + lens.height / 2, r = lens.width / 2;
    const tp = project(focusP.center);
    const ang = Math.atan2(tp.y - cyl, tp.x - cxl);
    const ex = cxl + Math.cos(ang) * r, ey = cyl + Math.sin(ang) * r;
    const line = $('lens-line');
    const far = Math.hypot(tp.x - cxl, tp.y - cyl) > r + 6;
    line.querySelector('line').setAttribute('x1', ex); line.querySelector('line').setAttribute('y1', ey);
    line.querySelector('line').setAttribute('x2', tp.x); line.querySelector('line').setAttribute('y2', tp.y);
    line.querySelector('circle').setAttribute('cx', tp.x); line.querySelector('circle').setAttribute('cy', tp.y);
    line.style.opacity = far ? 1 : 0;
  }

  return { init, build, clear, resize, render, pick, onTap, focus, unfocus, zoomBy, makePlayer, refreshPlayer, get zoom() { return zoom; } };
})();
