// 인트로 3D 장면: 어두운 복도 끝, 쇠사슬과 자물쇠로 잠긴 문. 왼쪽 아래에서 손전등 빛이 자물쇠를 비춘다.
// 고른 탐정은 3D 가 아니라 평면 그림(js/detective.js)으로 화면 왼쪽 아래(#intro-hero)에 세운다.
window.G = window.G || {};

G.Intro3D = (() => {
  let renderer, scene, camera, spot, lock, dust, running = false;
  const LOCK_AT = new THREE.Vector3(0, 1.32, 0.42);

  function chain(T, from, to, parent) {
    const d = to.clone().sub(from), len = d.length(), n = Math.floor(len / 0.085);
    const dir = d.normalize();
    const geo = new THREE.TorusGeometry(0.045, 0.014, 8, 14);
    const mat = T.mat(0x8f96a0);
    for (let i = 0; i <= n; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.copy(from).addScaledVector(dir, i * 0.085);
      m.position.z += 0.02 * Math.sin(i * 1.7);
      m.lookAt(m.position.clone().add(dir));
      m.rotateZ(i % 2 ? Math.PI / 2 : 0);
      m.rotateY(Math.PI / 2);
      m.castShadow = true;
      parent.add(m);
    }
  }

  function refreshHero() {
    const el = document.getElementById('intro-hero');
    if (el && G.Detective) { const fig = G.Detective.svg(G.Avatar.sex()); el.innerHTML = G.Medal && G.Medal.dress ? G.Medal.dress(fig) : fig; }   // 해결한 책만큼 약장
  }

  function init() {
    const T = G.Toon;
    const cv = document.getElementById('intro-canvas');
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040509);
    scene.fog = new THREE.Fog(0x040509, 6, 15);
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);

    scene.add(new THREE.HemisphereLight(0x6c7fa6, 0x0c0e14, 0.38));
    scene.add(new THREE.AmbientLight(0x2a3142, 0.25));
    const fill = new THREE.DirectionalLight(0x8ea3d0, 0.45); fill.position.set(1.5, 3, 9); scene.add(fill);

    // 바닥, 벽
    const ft = T.floorTex('#262e3f').clone(); ft.needsUpdate = true; ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(6, 10);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 10), T.mat(0xffffff, { map: ft }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 4); floor.receiveShadow = true; scene.add(floor);
    const wt = T.wallTex('#3a404e').clone(); wt.needsUpdate = true; wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(5, 1);
    scene.add(T.box(6, 4, 0.2, 0, 0, 2, -0.1, { mat: T.mat(0xffffff, { map: wt }) }));
    const st2 = wt.clone(); st2.needsUpdate = true; st2.repeat.set(8, 1);
    scene.add(T.box(0.2, 4, 10, 0, -2.4, 2, 4, { mat: T.mat(0xffffff, { map: st2 }) }));
    scene.add(T.box(0.2, 4, 10, 0, 2.4, 2, 4, { mat: T.mat(0xffffff, { map: st2 }) }));
    scene.add(T.cyl(0.07, 0.07, 10, 0x2c313a, -2.2, 3.2, 4, { rx: Math.PI / 2 }));
    scene.add(T.cyl(0.05, 0.05, 10, 0x2c313a, -2.2, 3.0, 4, { rx: Math.PI / 2 }));

    // 문
    const door = G.Props.door(1.7, 0.3, {});
    door.scale.set(1.15, 1.15, 1.15);
    scene.add(door);
    // 문틈 빛
    const slit = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.05), new THREE.MeshBasicMaterial({ color: 0xffc46b }));
    slit.rotation.x = -Math.PI / 2; slit.position.set(0, 0.012, 0.2); scene.add(slit);
    const leak = new THREE.PointLight(0xffb44d, 0.9, 2.4); leak.position.set(0, 0.15, 0.4); scene.add(leak);

    // 쇠사슬 X
    const chains = new THREE.Group(); scene.add(chains);
    chain(T, new THREE.Vector3(-0.78, 2.25, 0.3), new THREE.Vector3(0.78, 0.35, 0.3), chains);
    chain(T, new THREE.Vector3(0.78, 2.25, 0.3), new THREE.Vector3(-0.78, 0.35, 0.3), chains);

    // 자물쇠
    lock = new THREE.Group(); lock.position.copy(LOCK_AT); scene.add(lock);
    lock.add(T.box(0.44, 0.38, 0.14, 0xf0b53c, 0, -0.08, 0, { t: 0.02 }));
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 10, 24, Math.PI), T.mat(0xd2d6dd));
    shackle.position.set(0, 0.11, 0); shackle.castShadow = true; T.ink(shackle, 0.012, false); lock.add(shackle);
    lock.add(T.cyl(0.035, 0.035, 0.1, 0xd2d6dd, -0.14, 0.08, 0, { t: 0.012, edges: false }));
    lock.add(T.cyl(0.035, 0.035, 0.1, 0xd2d6dd, 0.14, 0.08, 0, { t: 0.012, edges: false }));
    lock.add(T.cyl(0.035, 0.035, 0.02, 0x2a1d08, 0, -0.05, 0.075, { rx: Math.PI / 2, ink: false }));
    lock.add(T.box(0.03, 0.08, 0.02, 0x2a1d08, 0, -0.11, 0.075, { ink: false }));

    refreshHero();

    // 손전등 빛(앞쪽 왼편, 사람 손 높이)
    spot = new THREE.SpotLight(0xfff0c8, 2.4, 9, 0.24, 0.55, 1.2);
    const hand = new THREE.Vector3(-0.95, 1.35, 2.7);
    spot.position.copy(hand);
    spot.target.position.copy(LOCK_AT);
    spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.001;
    scene.add(spot, spot.target);
    // 빛줄기(반투명 원뿔)
    const beamLen = hand.distanceTo(LOCK_AT);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.62, beamLen, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfff1c9, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.copy(hand).lerp(LOCK_AT, 0.5);
    beam.lookAt(LOCK_AT); beam.rotateX(-Math.PI / 2);
    scene.add(beam);

    // 먼지
    const n = 140, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 3; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = Math.random() * 3.5; }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xfff1c9, size: 0.025, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(dust);

    window.addEventListener('resize', resize);
  }

  function resize() {
    if (!renderer) return;
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.8 ? 52 : 38;
    camera.updateProjectionMatrix();
  }

  function loop(t) {
    if (!running) return;
    requestAnimationFrame(loop);
    const s = t / 1000;
    const portrait = camera.aspect < 0.8;
    camera.position.set(Math.sin(s / 4) * 0.35 + (portrait ? 0.1 : 0.4), 2.25 + Math.sin(s / 3) * 0.06, portrait ? 8.2 : 6.9);
    camera.lookAt(0, portrait ? 1.5 : 1.3, 0.5);
    lock.rotation.z = Math.sin(s * 1.3) * 0.05;
    spot.intensity = 2.3 + Math.sin(s * 23) * 0.04 + (Math.random() < 0.01 ? -0.8 : 0);
    const p = dust.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let y = p.getY(i) + 0.0025; if (y > 3) y = 0;
      p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(s + i) * 0.0008);
    }
    p.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function start() {
    try { if (!renderer) init(); } catch (e) { console.warn('인트로 3D 실패', e); return; }
    refreshHero();   // 해결한 책이 늘었으면 약장도 늘어 있다
    if (running) return;
    running = true; resize(); requestAnimationFrame(loop);
  }
  function stop() { running = false; }

  return { start, stop, refreshHero };
})();
