// 툰 셰이딩 + 잉크 외곽선 도우미와 소품(가구) 모델 라이브러리.
// 모든 모델은 코드로 만든다. 나중에 아티스트 모델(GLB)로 바꿀 수 있게 소품 이름으로만 연결한다.
window.G = window.G || {};

G.Toon = (() => {
  const INK = 0x0e1016;
  const gradient = (() => {
    const c = document.createElement('canvas'); c.width = 3; c.height = 1;
    const x = c.getContext('2d');
    ['#6a6a6a', '#c4c4c4', '#ffffff'].forEach((v, i) => { x.fillStyle = v; x.fillRect(i, 0, 1, 1); });
    const t = new THREE.CanvasTexture(c);
    t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false;
    return t;
  })();
  const cache = {};
  function mat(color, extra) {
    if (extra) return new THREE.MeshToonMaterial(Object.assign({ color, gradientMap: gradient }, extra));
    const k = String(color);
    return cache[k] || (cache[k] = new THREE.MeshToonMaterial({ color, gradientMap: gradient }));
  }
  const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xf2b544, side: THREE.BackSide });
  const lineMat = new THREE.LineBasicMaterial({ color: INK });

  // 뒷면을 살짝 키운 검은 껍질(실루엣) + 모서리 선(안쪽 접힘)
  function ink(mesh, t = 0.018, edges = true) {
    const g = mesh.geometry;
    g.computeBoundingBox();
    const s = new THREE.Vector3(); g.boundingBox.getSize(s);
    if (Math.min(s.x, s.y, s.z) > 1e-4) {
      const hull = new THREE.Mesh(g, inkMat);
      hull.scale.set((s.x + 2 * t) / s.x, (s.y + 2 * t) / s.y, (s.z + 2 * t) / s.z);
      hull.userData.hull = true;
      mesh.add(hull);
    }
    if (edges) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(g, 35), lineMat); e.userData.ink = true; mesh.add(e); }
    return mesh;
  }

  function finish(m, o) {
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) ink(m, o.t, o.edges !== false);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  // 위치는 모두 '중심' 좌표
  function box(w, h, d, color, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), o.mat || mat(color));
    m.position.set(x, y, z); return finish(m, o);
  }
  function cyl(rt, rb, h, color, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, o.seg || 18), o.mat || mat(color));
    m.position.set(x, y, z); return finish(m, o);
  }
  function ball(r, color, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), o.mat || mat(color));
    m.position.set(x, y, z); return finish(m, Object.assign({ edges: false }, o));
  }
  function sheet(w, h, tex, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshToonMaterial({ map: tex, gradientMap: gradient, side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.receiveShadow = true;
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.ink !== false) ink(m, 0, true);
    return m;
  }
  function glow(color, w, h, d, x, y, z) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color }));
    m.position.set(x, y, z); return m;
  }

  // ---------- 캔버스 텍스처 ----------
  const texCache = {};
  function canvasTex(key, w, h, draw) {
    if (key && texCache[key]) return texCache[key];
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
    if (key) texCache[key] = t;
    return t;
  }
  function paper(kind = 'text') {
    return canvasTex('paper-' + kind, 128, 168, (x, w, h) => {
      x.fillStyle = '#efece3'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#7d7a72'; x.lineWidth = 3;
      if (kind === 'table') {
        for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(12, 24 + i * 20); x.lineTo(w - 12, 24 + i * 20); x.stroke(); }
        x.beginPath(); x.moveTo(52, 24); x.lineTo(52, 144); x.stroke();
      } else if (kind === 'diagram') {
        x.beginPath(); x.arc(44, 60, 22, 0, 7); x.stroke(); x.strokeRect(74, 30, 38, 30); x.beginPath(); x.moveTo(44, 82); x.lineTo(44, 130); x.lineTo(100, 130); x.stroke();
        for (let i = 0; i < 2; i++) { x.beginPath(); x.moveTo(74, 80 + i * 14); x.lineTo(112, 80 + i * 14); x.stroke(); }
      } else if (kind === 'calendar') {
        x.fillStyle = '#c0453c'; x.fillRect(0, 0, w, 28);
        x.strokeStyle = '#9a968c'; x.lineWidth = 2;
        for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) x.strokeRect(8 + c * 16, 40 + r * 24, 16, 24);
        x.strokeStyle = '#d33'; x.lineWidth = 3; x.beginPath(); x.arc(8 + 3 * 16 + 8, 40 + 2 * 24 + 12, 10, 0, 7); x.stroke();
      } else if (kind === 'notice') {
        x.fillStyle = '#d6453c'; x.fillRect(14, 14, w - 28, 22);
        for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(14, 56 + i * 16); x.lineTo(w - 14 - (i % 3) * 14, 56 + i * 16); x.stroke(); }
      } else {
        for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(14, 22 + i * 17); x.lineTo(w - 14 - (i % 3) * 18, 22 + i * 17); x.stroke(); }
      }
    });
  }
  function label(text, bg = '#d9dde4', fg = '#1b1f27') {
    return canvasTex('label-' + text + bg, 128, 56, (x, w, h) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      x.fillStyle = fg; x.font = 'bold 34px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(text, w / 2, h / 2 + 2);
    });
  }
  function screenTex(text) {
    return canvasTex('screen-' + text, 256, 160, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5f8fc4'); g.addColorStop(1, '#2d4f7a');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < h; i += 6) x.fillRect(0, i, w, 2);
      x.fillStyle = '#e6f0ff'; x.font = 'bold 26px sans-serif'; x.textAlign = 'center'; x.fillText(text, w / 2, h / 2 + 9);
    });
  }
  function floorTex(color) {
    return canvasTex('floor-' + color, 256, 256, (x, w, h) => {
      x.fillStyle = color; x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
      x.strokeStyle = 'rgba(255,255,255,.07)'; x.lineWidth = 3; x.strokeRect(14, 14, w - 28, h - 28);
    });
  }
  function wallTex(color) {
    return canvasTex('wall-' + color, 256, 256, (x, w, h) => {
      x.fillStyle = color; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, 0, 3, h);
      x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(3, 0, 2, h);
    });
  }

  function picture(i = 0) {
    return canvasTex('picture-' + (i % 3), 160, 120, (x, w, h) => {
      const skies = [['#2d4a6b', '#7aa0c4'], ['#3b2f4a', '#c48a6a'], ['#1f3a3a', '#6fa38f']][i % 3];
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, skies[0]); g.addColorStop(1, skies[1]);
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(15,20,28,.85)';
      x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.62); x.lineTo(w * 0.3, h * 0.38); x.lineTo(w * 0.52, h * 0.6); x.lineTo(w * 0.75, h * 0.42); x.lineTo(w, h * 0.66); x.lineTo(w, h); x.fill();
      x.fillStyle = 'rgba(255,240,200,.8)'; x.beginPath(); x.arc(w * 0.78, h * 0.22, 9, 0, 7); x.fill();
    });
  }

  // ---------- 나무(종류별) ----------
  // 풍선처럼 보이지 않게: 뿌리 퍼짐 + 굵은 줄기 + 갈라지는 큰 가지 + 가지 끝마다 울퉁불퉁한 잎 뭉치(사이로 가지가 보인다).
  // 잎 뭉치 메시는 userData.canopy = true — 방 엔진이 캐릭터를 가릴 때 잎만 반투명하게 한다.
  // tree({ species: 'oak'|'ginkgo'|'evergreen'|'paulownia'|'pine', height, width, depth, seed, bare, leaves:[색…], bark })
  // 잎 뭉치는 삼각형마다 꼭짓점이 따로라(비색인 기하) 법선이 면마다 달라 저절로 각진 잎 덩어리로 보인다
  const leafMat = (color) => mat(color);
  function seeded(seed) { let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function limb(a, b, r1, r2, color) {
    const d = new THREE.Vector3().subVectors(b, a), len = Math.max(0.01, d.length());
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 7), mat(color));
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; m.receiveShadow = true;
    return ink(m, Math.min(0.035, r2 * 0.5 + 0.01), false);
  }
  function puff(r, color, p, sq, rnd) {
    const geo = new THREE.IcosahedronGeometry(r, 1);
    const a = rnd() * 6, b = rnd() * 6, c = rnd() * 6, pos = geo.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i); const n = v.clone().normalize();
      // 같은 방향의 꼭짓점은 같은 만큼 밀어 틈이 생기지 않게
      const k = 1 + 0.17 * Math.sin(n.x * 4.7 + a) * Math.cos(n.y * 3.9 + b) + 0.11 * Math.sin(n.z * 6.1 + c) + 0.07 * Math.sin((n.x + n.z) * 9.3 + a);
      pos.setXYZ(i, v.x * k, v.y * k, v.z * k);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, leafMat(color));
    m.scale.set(1, sq, 1); m.position.copy(p); m.rotation.y = rnd() * 6;
    m.castShadow = true; m.receiveShadow = true; m.userData.canopy = true;
    return ink(m, Math.min(0.04, r * 0.05 + 0.012), false);
  }
  const SPECIES = {
    oak:       { fork: 0.3, spread: 0.95, trunk: 0.05, limbs: 6, lo: 0.42, hi: 0.78, puffR: 0.105, per: 5, cap: 5, sq: 0.78, bark: '#4a3d30', leaves: ['#626632', '#70612c', '#7c5327', '#525c2f', '#857136'] },
    ginkgo:    { fork: 0.2, spread: 0.58, trunk: 0.04, limbs: 8, lo: 0.42, hi: 0.95, puffR: 0.075, per: 4, cap: 4, sq: 0.95, bark: '#5c5046', leaves: ['#d6aa3c', '#e0ba4c', '#c99a30', '#bb8c2c'] },
    evergreen: { fork: 0.26, spread: 0.72, trunk: 0.05, limbs: 6, lo: 0.5, hi: 0.85, puffR: 0.11, per: 5, cap: 5, sq: 0.85, bark: '#4b4237', leaves: ['#2f4a2c', '#3a5733', '#294026', '#45613a'] },
    paulownia: { fork: 0.4, spread: 0.78, trunk: 0.042, limbs: 5, lo: 0.62, hi: 0.86, puffR: 0.12, per: 4, cap: 3, sq: 0.7, bark: '#8a877d', leaves: ['#5d7c3a', '#6e8b44', '#54703a'] },
    pine:      { fork: 0.45, spread: 0.7, trunk: 0.04, bark: '#6a4b37', leaves: ['#2c4a2a', '#355a31', '#26402a', '#3d6236'] },
  };
  function tree(o = {}) {
    const sp = SPECIES[o.species] ? o.species : 'oak';
    const P = SPECIES[sp], H = o.height || 8, rnd = seeded(o.seed || 7);
    const bark = o.bark || P.bark, leaves = o.leaves || P.leaves;
    const pick = (lowish) => leaves[lowish ? Math.floor(rnd() * Math.min(2, leaves.length)) + (leaves.length > 2 ? leaves.length - 2 : 0) : Math.floor(rnd() * leaves.length)];
    const g = new THREE.Group();
    const V = THREE.Vector3, R0 = H * P.trunk, forkY = H * P.fork, spread = H * P.spread;
    // 뿌리 퍼짐
    for (let i = 0; i < 5; i++) {
      const a = i * 1.257 + rnd() * 0.5;
      g.add(limb(new V(Math.cos(a) * R0 * 0.3, R0 * 1.1, Math.sin(a) * R0 * 0.3), new V(Math.cos(a) * R0 * 2.4, 0.02, Math.sin(a) * R0 * 2.4), R0 * 0.55, R0 * 0.1, bark));
    }
    if (sp === 'pine') {
      // 소나무: 굽은 줄기, 층층이 수평 가지, 가지 끝의 납작한 솔잎 방석
      const bend = (rnd() - 0.5) * 0.18 * H, pts = [];
      for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(new V(Math.sin(t * 2.6 + rnd()) * bend * t, t * H * 0.97, Math.cos(t * 1.8) * bend * 0.4 * t)); }
      for (let i = 0; i < 6; i++) g.add(limb(pts[i], pts[i + 1], R0 * (1.25 - i * 0.17), R0 * (1.08 - i * 0.17), i < 3 ? (o.bark || '#4e4640') : bark));
      const tiers = 5 + Math.floor(rnd() * 2);
      for (let k = 0; k < tiers; k++) {
        const t = P.fork + (0.97 - P.fork) * (k / (tiers - 1)), base = pts[Math.min(6, Math.round(t * 6))].clone(); base.y = t * H;
        const n = k === tiers - 1 ? 1 : 1 + Math.floor(rnd() * 2);
        for (let j = 0; j < n; j++) {
          const a = rnd() * Math.PI * 2, reach = spread * 0.5 * (k === tiers - 1 ? 0.25 : 0.45 + rnd() * 0.55) * (1 - t * 0.35);
          const end = base.clone().add(new V(Math.cos(a) * reach, -H * 0.02 + rnd() * H * 0.03, Math.sin(a) * reach));
          g.add(limb(base, end, R0 * 0.32, R0 * 0.12, bark));
          for (let q = 0; q < 4; q++) {
            const pr = H * (0.075 + rnd() * 0.04);
            g.add(puff(pr, leaves[Math.floor(rnd() * leaves.length)], end.clone().add(new V((rnd() - 0.5) * pr * 1.6, pr * 0.15 + rnd() * pr * 0.3, (rnd() - 0.5) * pr * 1.6)), 0.36, rnd));
          }
        }
      }
    } else {
      // 활엽수: 굵은 줄기(돌림체) → 큰 가지 → 잔가지 → 잎 뭉치
      const prof = [[R0 * 1.3, 0], [R0 * 1.05, R0 * 0.9], [R0, forkY * 0.55], [R0 * 0.86, forkY], [R0 * 0.55, forkY + H * 0.07], [0.001, forkY + H * 0.1]];
      const trunk = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 12), mat(bark));
      trunk.castShadow = true; trunk.receiveShadow = true; trunk.rotation.z = (rnd() - 0.5) * 0.06;
      g.add(ink(trunk, 0.03, false));
      // 줄기 껍질 골(세로 줄)
      for (let i = 0; i < 4; i++) { const a = i * 1.57 + rnd(); g.add(limb(new V(Math.cos(a) * R0 * 0.98, R0, Math.sin(a) * R0 * 0.98), new V(Math.cos(a) * R0 * 0.82, forkY * 0.95, Math.sin(a) * R0 * 0.82), R0 * 0.14, R0 * 0.1, o.barkDk || '#2f261e')); }
      const ends = [];
      for (let i = 0; i < P.limbs; i++) {
        const a = (i / P.limbs) * Math.PI * 2 + rnd() * 0.6, reach = spread * 0.5 * (0.62 + rnd() * 0.38);
        const endY = H * (P.lo + rnd() * (P.hi - P.lo));
        const start = new V(Math.cos(a) * R0 * 0.35, forkY - H * 0.01, Math.sin(a) * R0 * 0.35);
        const mid = new V(Math.cos(a + 0.25) * reach * 0.42, forkY + (endY - forkY) * (0.4 + rnd() * 0.2), Math.sin(a + 0.25) * reach * 0.42);
        const end = new V(Math.cos(a) * reach, endY, Math.sin(a) * reach);
        g.add(limb(start, mid, R0 * 0.58, R0 * 0.36, bark));
        g.add(limb(mid, end, R0 * 0.36, R0 * 0.14, bark));
        for (let t = 0; t < 2; t++) {
          const b = a + (t ? 0.6 : -0.6);
          g.add(limb(mid.clone().lerp(end, 0.6), end.clone().add(new V(Math.cos(b) * H * 0.08, H * 0.06, Math.sin(b) * H * 0.08)), R0 * 0.14, R0 * 0.05, bark));
        }
        ends.push(end);
      }
      if (!o.bare) {
        ends.forEach((e) => {
          for (let k = 0; k < P.per; k++) {
            const pr = H * P.puffR * (0.7 + rnd() * 0.55);
            const p = e.clone().add(new V((rnd() - 0.5) * pr * 2.2, (rnd() - 0.3) * pr * 1.4, (rnd() - 0.5) * pr * 2.2));
            g.add(puff(pr, pick(p.y < H * 0.55), p, P.sq, rnd));
          }
        });
        for (let k = 0; k < P.cap; k++) {   // 꼭대기를 덮는 뭉치(가운데는 비워 줄기가 비친다)
          const a = rnd() * Math.PI * 2, rr = k === 0 ? 0 : spread * 0.2 * (0.3 + rnd() * 0.7), pr = H * P.puffR * (0.8 + rnd() * 0.4);
          g.add(puff(pr, pick(false), new V(Math.cos(a) * rr, H - pr * 0.95, Math.sin(a) * rr), P.sq, rnd));
        }
      } else {
        ends.forEach((e) => { for (let t = 0; t < 3; t++) { const b = rnd() * Math.PI * 2; g.add(limb(e, e.clone().add(new V(Math.cos(b) * H * 0.07, H * 0.07 + rnd() * H * 0.05, Math.sin(b) * H * 0.07)), R0 * 0.06, R0 * 0.02, bark)); } });
      }
    }
    // 원하는 크기(가로·높이·깊이)에 맞춘다
    g.updateWorldMatrix(true, true);
    const bb = new THREE.Box3();
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    const s = bb.getSize(new V()), c = bb.getCenter(new V());
    const wrap = new THREE.Group();
    g.position.set(-c.x, -bb.min.y, -c.z);
    wrap.add(g);
    wrap.scale.set(o.width ? o.width / s.x : 1, H / s.y, o.depth ? o.depth / s.z : 1);
    const out = new THREE.Group(); out.add(wrap);
    // 수관을 가운데로 옮겼기 때문에 줄기 밑동은 소품 원점과 다르다.
    out.userData.trunk = { x: -c.x * wrap.scale.x, z: -c.z * wrap.scale.z,
      radius: R0 * 1.15 * Math.max(wrap.scale.x, wrap.scale.z) };
    return out;
  }

  // 덤불·관목용 잎 뭉치 하나(울퉁불퉁, 각진 면): leafClump(반지름, 색, x, y, z, 납작함, 씨앗)
  function leafClump(r, color, x, y, z, sq = 0.85, seed = 1) { return puff(r, color, new THREE.Vector3(x, y, z), sq, seeded(seed)); }

  return { mat, ink, box, cyl, ball, sheet, glow, paper, label, screenTex, floorTex, wallTex, canvasTex, picture, inkMat, glowMat, INK, tree, leafClump };
})();

// ---------- 소품 ----------
// 바닥 소품: (w, d) 칸 크기의 바닥 위, 중심이 원점. 벽 소품: 폭 w, 등이 z=0, 방 안쪽(+z)을 바라본다.
// 반환한 그룹의 userData.itemAt 에 물건이 놓일 자리를 적으면, 엔진이 '얻을 물건' 표시를 놓는다.
G.Props = (() => {
  const T = G.Toon;
  const P = {};
  const grp = (...parts) => { const g = new THREE.Group(); parts.forEach((p) => g.add(p)); return g; };
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };

  // 바닥 소품
  P.desk = (w, d) => {
    const top = 0.78, tw = w * 0.94, td = d * 0.86;
    const g = grp(T.box(tw, 0.07, td, 0x55667f, 0, top, 0));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(T.box(0.07, top, 0.07, 0x2c313b, sx * (tw / 2 - 0.08), top / 2, sz * (td / 2 - 0.08))));
    const kinds = ['diagram', 'text', 'table'];
    for (let i = 0; i < 3; i++) g.add(T.sheet(0.3, 0.38, T.paper(kinds[i]), -tw * 0.25 + i * 0.22, top + 0.04 + i * 0.002, 0.05 * (i - 1), { rx: -Math.PI / 2, rz: (i - 1) * 0.3 }));
    g.add(T.cyl(0.055, 0.05, 0.12, 0xeeeeee, tw * 0.32, top + 0.1, -td * 0.2));
    g.add(T.cyl(0.04, 0.04, 0.16, 0xd8d3c6, tw * 0.38, top + 0.12, td * 0.18, { seg: 10 }));
    return at(g, tw * 0.15, top + 0.06, td * 0.12);
  };
  P.cabinet = (w, d) => {
    const bw = w * 0.9, bd = Math.min(d * 0.8, 0.6), h = 0.72;
    const g = grp(T.box(bw, h, bd, 0xc9c4b6, 0, h / 2, 0));
    for (let i = 0; i < 2; i++) {
      g.add(T.box(bw * 0.92, 0.012, 0.01, 0x3a3a3a, 0, 0.26 + i * 0.26, bd / 2 + 0.006, { ink: false }));
      g.add(T.box(0.18, 0.035, 0.03, 0x6b6f76, 0, 0.16 + i * 0.27, bd / 2 + 0.02, { t: 0.01 }));
    }
    return at(g, 0, h + 0.03, 0);
  };
  P.locker = (w, d) => {
    const lw = w * 0.86, ld = Math.min(d * 0.7, 0.6), h = 1.95;
    const g = grp(T.box(lw, h, ld, 0x4d6a47, 0, h / 2, 0));
    g.add(T.box(0.012, h * 0.94, 0.01, 0x22301f, 0, h / 2, ld / 2 + 0.006, { ink: false }));
    for (let i = 0; i < 3; i++) g.add(T.box(lw * 0.3, 0.02, 0.01, 0x22301f, -lw * 0.22, h - 0.25 - i * 0.06, ld / 2 + 0.006, { ink: false }));
    g.add(T.box(0.04, 0.16, 0.04, 0x9aa0a8, 0.08, h * 0.52, ld / 2 + 0.02, { t: 0.01 }));
    return g;
  };
  P.bin = () => {
    const g = grp(T.cyl(0.25, 0.2, 0.5, 0x6d7480, 0, 0.25, 0));
    g.add(T.cyl(0.22, 0.22, 0.01, 0x1c1f25, 0, 0.5, 0, { ink: false }));
    return at(g, 0, 0.52, 0);
  };
  P.sofa = (w, d) => {
    const sw = w * 0.95, sd = Math.min(d * 0.8, 0.85), c = 0x6e4a5c;
    const g = grp(T.box(sw, 0.38, sd, c, 0, 0.24, 0));
    g.add(T.box(sw, 0.5, 0.2, c, 0, 0.6, -sd / 2 + 0.1));
    g.add(T.box(0.18, 0.58, sd, c, -sw / 2 + 0.09, 0.32, 0));
    g.add(T.box(0.18, 0.58, sd, c, sw / 2 - 0.09, 0.32, 0));
    return g;
  };
  P.plant = () => {
    const g = grp(T.cyl(0.2, 0.15, 0.36, 0xa15a3b, 0, 0.18, 0));
    [[0, 0.7, 0, 0.26], [0.15, 0.58, 0.08, 0.2], [-0.14, 0.6, -0.06, 0.2], [0.02, 0.9, -0.05, 0.18]].forEach(([x, y, z, r]) => g.add(T.ball(r, 0x3f7a46, x, y, z)));
    return g;
  };
  P.chair = () => {
    const g = grp(T.box(0.5, 0.05, 0.48, 0xb98b4f, 0, 0.47, 0));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(T.box(0.04, 0.46, 0.04, 0xa4aab2, sx * 0.21, 0.23, sz * 0.2, { t: 0.01 })));
    g.add(T.box(0.5, 0.3, 0.05, 0xb98b4f, 0, 0.82, -0.22));
    g.add(T.box(0.04, 0.35, 0.04, 0xa4aab2, -0.21, 0.64, -0.22, { t: 0.01 }));
    g.add(T.box(0.04, 0.35, 0.04, 0xa4aab2, 0.21, 0.64, -0.22, { t: 0.01 }));
    return at(g, 0, 0.5, 0.05);
  };
  P.crate = (w, d) => {
    const g = grp(T.box(Math.min(w * 0.75, 0.8), 0.5, Math.min(d * 0.7, 0.6), 0xb48a58, 0, 0.25, 0));
    g.add(T.box(Math.min(w * 0.75, 0.8) + 0.004, 0.012, 0.12, 0xd8c08f, 0, 0.502, 0, { ink: false }));
    return at(g, 0, 0.52, 0);
  };
  P.toolbox = () => {
    const g = grp(T.box(0.62, 0.3, 0.32, 0xb03a37, 0, 0.15, 0));
    g.add(T.box(0.64, 0.015, 0.34, 0x5a1d1c, 0, 0.24, 0, { ink: false }));
    g.add(T.box(0.3, 0.03, 0.04, 0x2b2b2b, 0, 0.36, 0, { t: 0.01 }));
    g.add(T.box(0.03, 0.08, 0.04, 0x2b2b2b, -0.14, 0.33, 0, { t: 0.01 }));
    g.add(T.box(0.03, 0.08, 0.04, 0x2b2b2b, 0.14, 0.33, 0, { t: 0.01 }));
    return at(g, 0.1, 0.32, 0.08);
  };
  P.cooler = () => {
    const g = grp(T.box(0.42, 1.0, 0.42, 0xe4e7ec, 0, 0.5, 0));
    g.add(T.cyl(0.16, 0.16, 0.42, 0x7fb3e0, 0, 1.22, 0));
    g.add(T.box(0.12, 0.06, 0.05, 0x3a6fb0, -0.08, 0.72, 0.23, { t: 0.01 }));
    return g;
  };
  P.bench = (w) => {
    const bw = w * 0.9;
    const g = grp();
    for (let i = 0; i < 3; i++) g.add(T.box(bw, 0.05, 0.12, 0x9b7448, 0, 0.45, -0.14 + i * 0.14));
    [-1, 1].forEach((s) => g.add(T.box(0.05, 0.44, 0.4, 0x3a3f48, s * (bw / 2 - 0.1), 0.22, 0)));
    return g;
  };
  P.umbrella = () => {
    const g = grp(T.cyl(0.16, 0.14, 0.45, 0x4d5b6b, 0, 0.225, 0));
    const u = T.cyl(0.02, 0.09, 0.75, 0x3b6ea5, 0.03, 0.62, 0, { rz: 0.12 });
    g.add(u);
    g.add(T.cyl(0.015, 0.015, 0.12, 0x2a1f1a, 0.07, 1.02, 0, { rz: 0.12, t: 0.008 }));
    return g;
  };

  // 벽 소품
  P.door = (w) => {
    const dw = Math.min(w * 0.75, 1.15);
    const g = grp(T.box(dw + 0.16, 2.24, 0.08, 0x2f333b, 0, 1.12, 0.04));
    g.add(T.box(dw, 2.12, 0.07, 0x6e5338, 0, 1.06, 0.09));
    g.add(T.box(dw * 0.7, 0.7, 0.01, 0x5d462f, 0, 1.55, 0.13, { ink: false }));
    g.add(T.box(dw * 0.7, 0.7, 0.01, 0x5d462f, 0, 0.62, 0.13, { ink: false }));
    g.add(T.cyl(0.035, 0.035, 0.12, 0xc8a24a, dw / 2 - 0.12, 1.05, 0.16, { rx: Math.PI / 2, t: 0.008 }));
    const kp = T.box(0.17, 0.26, 0.05, 0x1f232b, dw / 2 + 0.24, 1.3, 0.03);
    g.add(kp);
    const led = T.glow(0xff3b3b, 0.05, 0.02, 0.02, dw / 2 + 0.24, 1.4, 0.06);
    led.userData.lockLed = true; g.add(led);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g.add(T.glow(0x6b7380, 0.03, 0.025, 0.01, dw / 2 + 0.19 + c * 0.05, 1.32 - r * 0.045, 0.06));
    return g;
  };
  P.elevator = (w) => {
    const ew = Math.min(w * 0.85, 1.6);
    const g = grp(T.box(ew + 0.2, 2.3, 0.08, 0x5d646e, 0, 1.15, 0.04));
    g.add(T.box(ew / 2 - 0.02, 2.1, 0.05, 0xa7afb9, -ew / 4, 1.05, 0.1));
    g.add(T.box(ew / 2 - 0.02, 2.1, 0.05, 0xa7afb9, ew / 4, 1.05, 0.1));
    g.add(T.box(ew + 0.2, 0.18, 0.05, 0x2c3038, 0, 2.38, 0.06));
    g.add(T.glow(0xff7a3d, 0.24, 0.08, 0.01, 0, 2.38, 0.09));
    return g;
  };
  P.poster = (w, d, o) => {
    const g = grp(T.sheet(0.56, 0.72, T.paper(o.paper || 'table'), 0, 1.5, 0.012));
    g.add(T.ball(0.025, 0xd23b3b, 0, 1.83, 0.03, { ink: false }));
    return g;
  };
  P.calendar = () => grp(T.sheet(0.42, 0.56, T.paper('calendar'), 0, 1.55, 0.012));
  P.board = (w) => {
    const bw = Math.min(w * 0.85, 1.6);
    const g = grp(T.box(bw, 1.0, 0.05, 0x9b7653, 0, 1.5, 0.03));
    g.add(T.sheet(0.34, 0.44, T.paper('notice'), -bw * 0.2, 1.55, 0.06, { rz: 0.04 }));
    g.add(T.sheet(0.3, 0.38, T.paper('text'), bw * 0.22, 1.45, 0.06, { rz: -0.08 }));
    g.add(T.sheet(0.26, 0.3, T.paper('diagram'), bw * 0.05, 1.2, 0.058, { rz: 0.12 }));
    return g;
  };
  P.keybox = () => {
    const g = grp(T.box(0.52, 0.62, 0.12, 0x7d8590, 0, 1.5, 0.06));
    g.add(T.box(0.44, 0.52, 0.01, 0x2d3440, 0, 1.5, 0.125, { ink: false }));
    for (let i = 0; i < 4; i++) g.add(T.glow(0xb9bec6, 0.02, 0.05, 0.02, -0.15 + i * 0.1, 1.62, 0.13));
    return g;
  };
  P.panel = () => {
    const g = grp(T.box(0.62, 0.92, 0.18, 0x8b919a, 0, 1.3, 0.09));
    g.add(T.box(0.2, 0.08, 0.01, 0xf2c12e, 0, 1.6, 0.185, { ink: false }));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => g.add(T.glow(0x3c4048, 0.025, 0.025, 0.01, sx * 0.26, 1.3 + sy * 0.4, 0.185)));
    return g;
  };
  P.charger = () => {
    const g = grp(T.box(0.52, 0.3, 0.16, 0x3c4450, 0, 1.12, 0.08));
    g.add(T.box(0.16, 0.18, 0.02, 0x14171c, -0.12, 1.12, 0.165, { ink: false }));
    g.add(T.box(0.16, 0.18, 0.02, 0x14171c, 0.12, 1.12, 0.165, { ink: false }));
    g.add(T.glow(0x6cff9a, 0.03, 0.03, 0.01, 0.22, 1.24, 0.17));
    return g;
  };
  P.screen = (w, d, o) => {
    const sw = Math.min(w * 0.8, 1.4);
    const g = grp(T.box(sw, 0.62, 0.08, 0x1d2128, 0, 1.75, 0.08));
    const s = new THREE.Mesh(new THREE.PlaneGeometry(sw - 0.1, 0.52), new THREE.MeshBasicMaterial({ map: G.Toon.screenTex(o.screenText || 'NO SIGNAL') }));
    s.position.set(0, 1.75, 0.125); g.add(s);
    g.add(T.box(0.06, 0.3, 0.06, 0x2a2e36, 0, 2.15, 0.05));
    return g;
  };
  P.mailbox = (w, d, o) => {
    const g = grp(T.box(0.82, 0.56, 0.3, 0x5b687b, 0, 1.25, 0.15));
    g.add(T.box(0.5, 0.04, 0.01, 0x14171c, 0, 1.4, 0.305, { ink: false }));
    g.add(T.sheet(0.34, 0.15, G.Toon.label(o.label || ''), 0, 1.16, 0.306, { ink: false }));
    g.add(T.box(0.82, 0.56, 0.3, 0x5b687b, 0, 0.66, 0.15));
    return g;
  };
  // 무전 콘솔: 책상 위 무전기, 다이얼, 마이크
  P.radio = (w, d) => {
    const g = P.desk(w, d);
    g.children.filter((c) => c.isMesh && c.geometry.type === 'PlaneGeometry').forEach((c) => g.remove(c));
    const top = 0.82;
    g.add(T.box(0.8, 0.36, 0.42, 0x4a5a52, -0.2, top + 0.18, -0.1));
    g.add(T.box(0.34, 0.2, 0.02, 0x1a2420, -0.36, top + 0.22, 0.115, { ink: false }));
    for (let i = 0; i < 3; i++) g.add(T.cyl(0.045, 0.045, 0.04, 0xd9d4c4, -0.06 + i * 0.12, top + 0.2, 0.13, { rx: Math.PI / 2, t: 0.008 }));
    g.add(T.glow(0x6cff9a, 0.03, 0.03, 0.01, 0.15, top + 0.3, 0.125));
    g.add(T.cyl(0.02, 0.02, 0.28, 0x2b2b2b, 0.42, top + 0.14, 0.08, { rz: 0.35, t: 0.008 }));
    g.add(T.ball(0.06, 0x2b2b2b, 0.47, top + 0.3, 0.08));
    g.add(T.box(0.5, 0.3, 0.3, 0x3c4450, 0.45, top + 0.15, -0.25));
    return g;
  };
  // 책장(벽)
  P.shelf = (w) => {
    const sw = Math.min(w * 0.85, 1.5), h = 1.9, d = 0.36;
    const g = grp(T.box(sw, h, 0.04, 0x3b2c20, 0, h / 2, 0.02));
    [-1, 1].forEach((s) => g.add(T.box(0.05, h, d, 0x5a422f, s * (sw / 2 - 0.025), h / 2, d / 2)));
    const cols2 = [0x9c3b34, 0x2f5d8a, 0xc9a24a, 0x3f7a4d, 0x6b4b8a, 0xd8d0c0];
    for (let r = 0; r < 4; r++) {
      const y = 0.08 + r * 0.46;
      g.add(T.box(sw - 0.1, 0.04, d, 0x5a422f, 0, y, d / 2));
      let x = -sw / 2 + 0.1;
      let k = r * 2;
      while (x < sw / 2 - 0.16) {
        const bw = 0.05 + ((k * 7) % 5) * 0.012, bh = 0.26 + ((k * 3) % 4) * 0.03;
        g.add(T.box(bw, bh, 0.24, cols2[k % cols2.length], x + bw / 2, y + 0.02 + bh / 2, d / 2 + 0.02, { t: 0.008, edges: false }));
        x += bw + 0.012; k++;
        if (k % 5 === 0) x += 0.12;
      }
    }
    return at(g, 0, 0.98, d / 2 + 0.05);
  };
  // 신호 램프판(벽): 램프 5개, o.lit 에 켜진 램프 번호
  P.lamps = (w, d, o) => {
    const pw = Math.min(w * 0.85, 1.5);
    const g = grp(T.box(pw, 0.42, 0.08, 0x23272f, 0, 1.75, 0.05));
    const lit = o.lit || [];
    for (let i = 0; i < 5; i++) {
      const x = -pw / 2 + pw * (i + 0.5) / 5;
      g.add(T.cyl(0.085, 0.085, 0.04, 0x15181d, x, 1.77, 0.1, { rx: Math.PI / 2, t: 0.01, edges: false }));
      g.add(T.glow(lit.includes(i + 1) ? 0xffb03a : 0x3a3f48, 0.1, 0.1, 0.02, x, 1.77, 0.125));
      g.add(T.sheet(0.12, 0.07, G.Toon.label(String(i + 1), '#23272f', '#c9cdd4'), x, 1.6, 0.092, { ink: false }));
    }
    return g;
  };
  P.boxdefault = (w, d) => P.crate(w, d);
  return P;
})();
