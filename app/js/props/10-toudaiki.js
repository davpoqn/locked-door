// 〈등대의 귀신〉 소품 — 원작: 灯台鬼 (大阪圭吉, 쇼와 초기). 근거: research/originals/10-toudaiki.md, design/themes/10-toudaiki.md
// 무대: 쇼와 초기 초여름의 해무 밤, 逓信省灯台局 직할 三等灯台 「汐巻灯台」(가공). 30m 백탑, 3면 프레넬 렌즈, 추 구동 회전기.
// 원작에 치수가 없는 것은 쇼와 초기 일본 등대의 실제 설비를 기준으로 정했다(설계서 "고증 추정").
// 탑 관련 소품(lighthouse-tower, tower-wall, spiral-stair, weight-tube, lantern-room, gallery-deck, lamp-apparatus)은
// 모두 탑 중심축이 원점이고 +z가 바다(남), −z가 육지(북, 입구 쪽), +x가 동쪽(무전실·鉄柱 쪽)이다. 회전 0°로 겹쳐 놓으면 맞물린다.
(() => {
  const T = G.Toon;
  const ID = '10-toudaiki';
  G.PropLib.theme(ID, { title: '등대의 귀신', desc: '쇼와 초기 초여름의 짙은 해무 밤, 汐巻灯台. 15초 섬광이 고정광으로 바뀌었다가 꺼지고, 30m 백탑 꼭대기 등실에서 당직 看守가 바위에 깔려 죽어 있다.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(실제 재료 색) ----------
  const K = {
    towerW: 0xe6e3da, towerG: 0xb9b6ad, plaster: 0xd8d3c4, plasterD: 0xa9a495, conc: 0x8d8a82, concD: 0x6e6b64,
    iron: 0x3d4440, ironD: 0x262a28, ironL: 0x5f6663, pedestal: 0x33443c, rust: 0x7a4e33, doorG: 0x34483f,
    brass: 0xa88a4a, brassD: 0x7d6634, copper: 0x4a5a52, verdi: 0x6f9a8a,
    glass: 0xcfe3dc, prism: 0xb9d8cf, lino: 0x7a5a3e, linoD: 0x5e4630, cream: 0xd8d2c0, white: 0xe9e6dc,
    rock: 0x4b4a48, rockW: 0x2f302f, rockHi: 0x6b6a66, barn: 0xcfc8b8, amagai: 0x4a4a3a, weed: 0x3d4a2a,
    manila: 0xb59b6a, manilaW: 0x7d6a48, tar: 0x3a2e22, cord: 0xc9b88e, cordW: 0x9a8a66,
    blood: 0x3b0d0b, fluid: 0x6b6248,
    wood: 0x7b5a3c, woodD: 0x5b412b, varnish: 0x6a4529, oak: 0x9a7a52, siding: 0x4f3d2c, tile: 0x4e5257,
    tatami: 0xc8b87a, tsuchi: 0xb49a72, hinoki: 0x9a7a55, fusuma: 0xd8cfb8, shoji: 0xece6d6,
    paper: 0xece6d6, paperY: 0xe2d6b8, navy: 0x1f2633, wax: 0xefe8d2, flame: 0xffd27a, mantle: 0xfff2d0,
    black: 0x1c1c1e, enamel: 0xe8e4d8, sand: 0x9a8c70,
  };

  // ---------- 도우미 ----------
  const tk = (...d) => Math.max(0.0025, Math.min(0.016, Math.min(...d) * 0.2));   // 크기에 맞춘 외곽선 두께
  const B = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => T.box(w, h, d, c, x, y, z, Object.assign({ t: tk(w, h, d) }, o));
  const C = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: tk(2 * Math.max(rt, rb), h) }, o));
  const grp = (...a) => { const g = new THREE.Group(); a.forEach((c) => g.add(c)); return g; };
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  // 임의 지오메트리: 회전은 지오메트리 원점 기준, 외곽선은 실제 경계 상자 기준. 지오메트리의 절대 위치를 그대로 살린다.
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    if (o.rz) geo.rotateZ(o.rz); if (o.ry) geo.rotateY(o.ry); if (o.rx) geo.rotateX(o.rx);
    geo.computeBoundingBox();
    const c0 = new THREE.Vector3(), s = new THREE.Vector3();
    geo.boundingBox.getCenter(c0); geo.boundingBox.getSize(s);
    geo.translate(-c0.x, -c0.y, -c0.z);
    const m = new THREE.Mesh(geo, o.mat || T.mat(c));
    m.position.set(x + c0.x, y + c0.y, z + c0.z);
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t != null ? o.t : tk(s.x || 1, s.y || 1, s.z || 1), o.edges === true);
    return m;
  }
  const lathe = (pts, c, x = 0, y = 0, z = 0, o = {}) => M(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), o.seg || 24), c, x, y, z, Object.assign({ edges: false }, o));
  const torus = (R0, r, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(R0, r, o.rs || 8, o.ts || 28, o.arc || PI * 2), c, x, y, z, Object.assign({ edges: false, t: Math.min(0.006, r * 0.5) }, o));
  function tube(pts, r, c, o = {}) {
    const v = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = v.length === 2 ? new THREE.LineCurve3(v[0], v[1]) : new THREE.CatmullRomCurve3(v);
    return M(new THREE.TubeGeometry(curve, o.ts || Math.max(2, (pts.length - 1) * 8), r, o.rs || 6, false), c, 0, 0, 0, Object.assign({ edges: false, t: Math.min(0.005, r * 0.5) }, o));
  }
  const ext = (shape, depth, c, x, y, z, o = {}) => M(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: o.cs || 8 }), c, x, y, z, Object.assign({ edges: true }, o));
  // 울퉁불퉁한 덩어리(바위·천 뭉치). 크기(sx,sy,sz)를 정확히 맞춘다.
  function lumpGeo(sx, sy, sz, seed, detail = 0, amp = 0.34) {
    const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, r = rng(seed), memo = {};
    for (let i = 0; i < p.count; i++) {
      const k = Math.round(p.getX(i) * 997) + ',' + Math.round(p.getY(i) * 997) + ',' + Math.round(p.getZ(i) * 997);
      if (memo[k] == null) memo[k] = 1 - amp / 2 + r() * amp;
      p.setXYZ(i, p.getX(i) * memo[k], p.getY(i) * memo[k], p.getZ(i) * memo[k]);
    }
    g.computeBoundingBox();
    const s = new THREE.Vector3(), c0 = new THREE.Vector3(); g.boundingBox.getSize(s); g.boundingBox.getCenter(c0);
    g.translate(-c0.x, -c0.y, -c0.z); g.scale(sx / s.x, sy / s.y, sz / s.z);
    g.computeVertexNormals();
    return g;
  }
  const MC = {};
  const gmat = (c, op) => MC['g' + c + '-' + op] || (MC['g' + c + '-' + op] = T.mat(c, { transparent: true, opacity: op, depthWrite: false }));
  const dmat = (c) => MC['d' + c] || (MC['d' + c] = T.mat(c, { side: THREE.DoubleSide }));
  const bmat = (c) => MC['b' + c] || (MC['b' + c] = T.mat(c, { side: THREE.BackSide }));
  const lmat = (c) => MC['l' + c] || (MC['l' + c] = new THREE.MeshBasicMaterial({ color: c }));
  const lump = (sx, sy, sz, c, x, y, z, seed, o = {}) => M(lumpGeo(sx, sy, sz, seed, o.detail || 0, o.amp), c, x, y, z,
    Object.assign({ mat: o.mat || T.mat(c), edges: Math.min(sx, sy, sz) > 0.12, t: tk(sx, sy, sz) * 0.7 }, o));
  const glowBall = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), lmat(c)); m.position.set(x, y, z); return m; };
  const S = (w, h, t, x, y, z, o = {}) => T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));
  // 투명 데칼(금 간 유리, 얼룩): 캔버스의 투명 부분이 비친다
  function decal(w, h, t, x, y, z, o = {}) {
    const k = 'dc' + t.uuid + (o.basic ? 'b' : '');
    const mat = MC[k] || (MC[k] = o.basic ? new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide })
      : T.mat(0xffffff, { map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  function bbOf(g) {
    g.updateWorldMatrix(true, true);
    const bb = new THREE.Box3();
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    return bb;
  }
  function centerXZ(g) {
    const bb = bbOf(g), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
    g.children.forEach((c) => { c.position.x -= cx; c.position.z -= cz; });
    if (g.userData.itemAt) { g.userData.itemAt.x -= cx; g.userData.itemAt.z -= cz; }
    return g;
  }
  // 극좌표: a는 −z(북)에서 +x(동) 쪽으로 잰 각. 반환 [x, z]
  const pol = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];
  // 부채꼴 판(계단 디딤판, 바닥): ExtrudeGeometry를 눕혀 y0~y0+th 두께로 만든다
  function sectorShape(r0, r1, a0, a1, n = 8) {
    const s = new THREE.Shape();
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; i ? s.lineTo(r1 * Math.sin(a), r1 * Math.cos(a)) : s.moveTo(r1 * Math.sin(a), r1 * Math.cos(a)); }
    for (let i = n; i >= 0; i--) { const a = a0 + (a1 - a0) * i / n; s.lineTo(r0 * Math.sin(a), r0 * Math.cos(a)); }
    s.closePath(); return s;
  }
  const slab = (shape, th, c, y0, o = {}) => M(new THREE.ExtrudeGeometry(shape, { depth: th, bevelEnabled: false, curveSegments: 6 }), c, 0, y0, 0, Object.assign({ rx: -PI / 2, edges: false }, o));
  // 각도 구간의 여집합(원통 벽의 구멍 제외)
  function complement(gaps) {
    const TAU = PI * 2;
    if (!gaps.length) return [[0, TAU]];
    const gs = gaps.map(([s, e]) => { const s0 = ((s % TAU) + TAU) % TAU; return [s0, s0 + (e - s)]; }).sort((p, q) => p[0] - q[0]);
    const out = [];
    for (let i = 0; i < gs.length; i++) {
      const end = gs[i][1], next = i + 1 < gs.length ? gs[i + 1][0] : gs[0][0] + TAU;
      if (next - end > 1e-3) out.push([end, next]);
    }
    return out;
  }
  // 구멍 뚫린 원통 벽: 안쪽 반지름 ri(곧은 면), 바깥 rb(아래)~rt(위). holes: [{a, w, y0, y1}] — a는 pol()과 같은 각
  function ringWall(g, ri, rb, rt, H, holes, mi, mo) {
    const ys = [0, H]; holes.forEach((h) => ys.push(h.y0, h.y1));
    const yy = [...new Set(ys.map((v) => +Math.min(H, Math.max(0, v)).toFixed(4)))].sort((a, b) => a - b);
    const rAt = (y) => rb + (rt - rb) * y / H;
    for (let k = 0; k < yy.length - 1; k++) {
      const y0 = yy[k], y1 = yy[k + 1], ym = (y0 + y1) / 2;
      if (y1 - y0 < 1e-4) continue;
      const act = holes.filter((h) => h.y0 <= ym && h.y1 >= ym);
      [[ri, ri, mi], [rAt(y1), rAt(y0), mo]].forEach(([r1, r0, mat]) => {
        if (!mat) return;
        const rm = (r0 + r1) / 2;
        const gaps = act.map((h) => { const half = Math.asin(Math.min(0.99, h.w / 2 / rm)); const th = PI - h.a; return [th - half, th + half]; });
        complement(gaps).forEach(([t0, t1]) => {
          const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, Math.max(2, Math.ceil((t1 - t0) / (2 * PI) * 48)), 1, true, t0, t1 - t0), mat);
          m.position.y = ym; m.receiveShadow = true; m.castShadow = true; g.add(m);
        });
      });
    }
  }
  // 구멍의 옆·위·아래 두께면
  function reveal(g, h, ri, ro, mat) {
    const a = h.a, rm = (ri + ro) / 2, d = ro - ri, tx = -Math.cos(a), tz = -Math.sin(a), [cx, cz] = pol(rm, a), ry = PI - a, hh = h.y1 - h.y0;
    [-1, 1].forEach((s) => g.add(B(0.03, hh, d, 0, cx + s * (h.w / 2 + 0.015) * tx, (h.y0 + h.y1) / 2, cz + s * (h.w / 2 + 0.015) * tz, { ry, mat, ink: false })));
    if (h.y0 > 0.01) g.add(B(h.w + 0.06, 0.03, d, 0, cx, h.y0 - 0.015, cz, { ry, mat, ink: false }));
    g.add(B(h.w + 0.06, 0.03, d, 0, cx, h.y1 + 0.015, cz, { ry, mat, ink: false }));
  }

  // ---------- 텍스처 ----------
  const FM = '"Gowun Batang","AppleMyungjo","Batang",serif';
  const FG = '"Gowun Dodum","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  function vt(x, s, cx, y0, size, gap = 1.12) { for (let i = 0; i < s.length; i++) x.fillText(s[i], cx, y0 + i * size * gap); }
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  function streaks(x, w, h, n, col, seed, a0 = 0.05, a1 = 0.18) {   // 빗물·녹물이 흘러내린 세로 줄
    const r = rng(seed); x.strokeStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.lineWidth = 1 + r() * 4; const x0 = r() * w, y0 = r() * h * 0.6; x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo(x0 + 2, y0 + h * 0.2, x0 - 3, y0 + h * 0.3, x0 + (r() - 0.5) * 6, y0 + h * (0.2 + r() * 0.5)); x.stroke(); }
    x.globalAlpha = 1;
  }
  const towerMat = () => tmat('tower-out', 512, 1024, (x, w, h) => {   // 흰 페인트 칠한 콘크리트, 해풍에 바랜 회색 줄
    x.fillStyle = '#e6e3da'; x.fillRect(0, 0, w, h);
    streaks(x, w, h, 90, '#8f8c84', 3);
    speck(x, w, h, 400, '#a9a59c', 2, 4, 0.05, 0.2);
    x.fillStyle = 'rgba(120,118,110,.12)'; for (let i = 1; i < 10; i++) x.fillRect(0, i * h / 10, w, 2);   // 거푸집 이음
  });
  const plasterMat = (key, base, side) => tmat(key, 512, 512, (x, w, h) => {   // 회칠한 탑 안벽, 습기 얼룩
    x.fillStyle = base || '#d8d3c4'; x.fillRect(0, 0, w, h);
    const r = rng(key.length * 13);
    for (let i = 0; i < 14; i++) { x.globalAlpha = 0.06 + r() * 0.08; x.fillStyle = '#6f6a5a'; x.beginPath(); x.ellipse(r() * w, r() * h, 20 + r() * 60, 30 + r() * 90, 0, 0, 7); x.fill(); }
    x.globalAlpha = 1;
    streaks(x, w, h, 40, '#7a7466', 9);
    speck(x, w, h, 300, '#9a9484', 1.6, 5, 0.08, 0.25);
  }, side ? { side } : null);
  const concMat = (key, base) => tmat(key, 256, 256, (x, w, h) => {
    x.fillStyle = base || '#8d8a82'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 500, '#4e4c47', 1.5, 12);
    x.strokeStyle = 'rgba(0,0,0,.16)'; x.lineWidth = 2;
    for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, i * h / 5); x.lineTo(w, i * h / 5); x.stroke(); }
  });
  const crackTex = () => tex('crack', 256, 256, (x, w, h) => {   // 거미줄처럼 금 간 유리와 큰 구멍(투명 배경)
    const r = rng(77), cx = w * 0.5, cy = h * 0.62;
    x.fillStyle = 'rgba(10,14,16,.92)'; x.beginPath();
    for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, rr = 34 + r() * 30; i ? x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9) : x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9); }
    x.closePath(); x.fill();
    x.strokeStyle = 'rgba(235,242,240,.85)'; x.lineWidth = 1.6;
    for (let i = 0; i < 18; i++) { const a = r() * PI * 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40); let px = cx + Math.cos(a) * 40, py = cy + Math.sin(a) * 40; for (let k = 0; k < 5; k++) { px += Math.cos(a + (r() - 0.5) * 0.5) * 24; py += Math.sin(a + (r() - 0.5) * 0.5) * 24; x.lineTo(px, py); } x.stroke(); }
    x.lineWidth = 1;
    for (let k = 1; k < 4; k++) { x.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * PI * 2, rr = 40 + k * 26 + r() * 8; i ? x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.stroke(); }
  });
  const glazeTex = (lit) => tex(lit ? 'glaze-lit' : 'glaze', 512, 128, (x, w, h) => {   // 등롱실 유리창 띠(원경용)
    const g = x.createLinearGradient(0, 0, 0, h);
    if (lit) { g.addColorStop(0, '#d9c48c'); g.addColorStop(0.5, '#fff1c8'); g.addColorStop(1, '#cdb57a'); } else { g.addColorStop(0, '#1d2629'); g.addColorStop(0.5, '#33403f'); g.addColorStop(1, '#1a2224'); }
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = lit ? '#5a4a2a' : '#0e1214';
    for (let i = 0; i < 16; i++) x.fillRect(i * w / 16, 0, 4, h);
    x.fillRect(0, h / 2 - 2, w, 4);
  });
  const chequerMat = () => MC.cheq || (MC.cheq = (() => {   // 주철 계단 디딤판의 미끄럼막이 무늬
    const t = tex('cheq', 128, 128, (x, w, h) => {
      x.fillStyle = '#3d4440'; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(160,170,160,.32)';
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.save(); x.translate(i * 16 + 8, j * 16 + 8); x.rotate((i + j) % 2 ? 0.8 : -0.8); x.fillRect(-5, -1.5, 10, 3); x.restore(); }
      speck(x, w, h, 70, '#1a1c1b', 2, 7);
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
    return T.mat(0xffffff, { map: t });
  })());
  const markTex = (key, ch, bg, fg) => tex('mark-' + key, 64, 64, (x, w, h) => {   // 주물 양각 마크(〒 = 逓信省)
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.strokeStyle = fg; x.lineWidth = 4; x.beginPath(); x.arc(32, 32, 27, 0, 7); x.stroke();
    x.fillStyle = fg; x.font = `bold 38px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 32, 34);
  });
  function signTex(key, text, o = {}) {
    const vert = !!o.vert, fs = o.fs || 60;
    const w = o.w || (vert ? fs + 36 : fs * text.length + 40), h = o.h || (vert ? Math.round(fs * 1.15 * text.length + 36) : fs + 36);
    return tex('sign-' + key, w, h, (x) => {
      x.fillStyle = o.bg || '#3a2a1c'; x.fillRect(0, 0, w, h);
      if (o.grain !== false) speck(x, w, h, 60, '#000', 2, text.length, 0.05, 0.2);
      if (o.border !== false) { x.strokeStyle = o.edge || 'rgba(0,0,0,.55)'; x.lineWidth = 5; x.strokeRect(3, 3, w - 6, h - 6); }
      x.fillStyle = o.fg || '#efe6cf'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = `bold ${fs}px ${o.font || FM}`;
      if (vert) vt(x, text, w / 2, 18 + fs / 2, fs, 1.15); else x.fillText(text, w / 2, h / 2 + 2);
      if (o.after) o.after(x, w, h);
    });
  }

  // ======================================================================
  // 등탑: 전경, 벽 한 층, 나선계단, 중심 원통(分銅筒), 추
  // ======================================================================
  const towerR = (h) => 2.2 - 0.4 * h / 30;   // 탑 바닥에서 높이 h(m)의 바깥 반지름: 밑동 지름 4.4m → 꼭대기 3.6m(고증 추정)
  const RI = 1.5;                              // 탑 안 반지름(안지름 3.0m, 높이 내내 같다)

  R('lighthouse-tower', {
    name: '시오마키 등대 백탑(전경)', room: '0 시험소 창밖(원경) / 1 구내 / 4 물보라 바위', kind: 'floor', size: [6.6, 35.85, 6.6],
    desc: '1절 「三十メートルの巨大な白塔」, 2절 「女角力の腹のようにボンヤリと浮き上った」. 逓信省灯台局 직할 三等灯台. 철근콘크리트 백탑(밑동 지름 4.4m → 꼭대기 3.6m, 고증 추정), 3단 8각 기단(0.45m), 등실 바닥까지 탑 안 바닥에서 30m(3절 東屋). 위에 바깥으로 내민 데키와 난간, 흰 철판 허리벽 위 16면 원통 유리창(등롱), 녹청 낀 동판 지붕, 환기구 공, 피뢰침. 입구 문은 −z(육지 쪽), 바다는 +z. 3개 층의 작은 창. ' +
      '상태: o.lit = 등이 켜짐(렌즈 빛이 유리창을 채움; 섬광·고정광 구분은 엔진 조명으로), o.broken = 바다 쪽 유리창에 바위가 뚫은 구멍과 거미줄 금(2절 ‘큰 구멍이 뚫리고, 거미줄 같은 금이 사방으로’).',
    build: (o = {}) => {
      const g = grp(), H0 = 0.45, lit = !!o.lit, Y = (h) => H0 + h;
      [[3.3, 0, 0.15], [3.15, 0.15, 0.3], [3.0, 0.3, 0.45]].forEach(([r, y0, y1]) => g.add(M(new THREE.CylinderGeometry(r, r, y1 - y0, 8), 0, 0, (y0 + y1) / 2, 0, { mat: concMat('plinth', '#8a877f'), edges: true })));
      g.add(M(new THREE.CylinderGeometry(towerR(29.4), towerR(0), 29.4, 40, 1, true), 0, 0, Y(14.7), 0, { mat: towerMat(), ink: false }));
      g.add(lathe([[towerR(29.4), Y(29.4)], [1.9, Y(29.55)], [2.2, Y(29.75)], [2.62, Y(29.9)], [2.62, Y(30)], [0.5, Y(30)]], K.towerW, 0, 0, 0, { seg: 40, t: 0.012 }));
      for (let i = 0; i < 24; i++) { const [x, z] = pol(2.56, i * PI / 12); g.add(B(0.03, 1.0, 0.03, K.ironD, x, Y(30.5), z, { ink: false })); }
      [31.0, 30.5].forEach((h) => g.add(torus(2.56, 0.018, K.ironD, 0, Y(h), 0, { rx: PI / 2, ts: 48 })));
      g.add(C(1.76, 1.76, 1.0, K.white, 0, Y(30.5), 0, { seg: 16, edges: false }));
      g.add(torus(1.79, 0.03, K.copper, 0, Y(31.0), 0, { rx: PI / 2, ts: 32 }));
      const gl = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 1.8, 16, 1, true), lit ? (MC.glL || (MC.glL = new THREE.MeshBasicMaterial({ map: glazeTex(true) }))) : (MC.glD || (MC.glD = T.mat(0xffffff, { map: glazeTex(false) }))));
      gl.position.y = Y(31.9); g.add(gl);
      if (lit) g.add(glowBall(0.45, K.mantle, 0, Y(31.85), 0));
      if (o.broken) g.add(decal(0.66, 0.95, crackTex(), 0, Y(31.55), 1.765));
      g.add(C(1.86, 1.86, 0.15, K.copper, 0, Y(32.875), 0, { seg: 16 }));
      g.add(C(0.28, 1.95, 1.0, K.copper, 0, Y(33.45), 0, { seg: 16, edges: false }));
      g.add(C(0.2, 0.24, 0.25, K.copper, 0, Y(34.075), 0, { seg: 12 }));
      g.add(T.ball(0.25, K.verdi, 0, Y(34.43), 0, { t: 0.01 }));
      g.add(C(0.012, 0.02, 0.72, K.ironD, 0, Y(35.04), 0, { seg: 6, ink: false }));
      g.add(B(0.05, 1.75, 0.62, K.doorG, 1.775, Y(30.9), 0, { ry: 0 }));   // 데키로 나가는 문(동쪽)
      // 입구(−z): 콘크리트 문틀, 차양, 문짝, 명판
      const rz = -towerR(1.2);
      g.add(B(1.5, 2.7, 0.3, K.conc, 0, Y(1.35), rz - 0.02));
      g.add(B(0.88, 2.02, 0.05, K.doorG, 0, Y(1.01), rz - 0.19));
      [0.5, 1.5].forEach((h) => g.add(B(0.4, 0.05, 0.01, K.ironD, -0.2, Y(h), rz - 0.22, { ink: false })));
      g.add(C(0.025, 0.025, 0.06, K.brass, 0.32, Y(1.0), rz - 0.24, { rx: PI / 2, ink: false }));
      g.add(B(1.8, 0.1, 0.7, K.conc, 0, Y(2.75), rz - 0.33));
      g.add(S(0.5, 0.14, signTex('plate-tower', '시오마키 등대', { fs: 38, w: 264, bg: '#d9d4c4', fg: '#2a2a2a', grain: false }), 0, Y(2.45), rz - 0.175, { ry: PI }));
      // 작은 창(남·북, 세 층)
      [7.5, 16.5, 25.5].forEach((h) => [0, PI].forEach((a) => { const [x, z] = pol(towerR(h) + 0.01, a); g.add(B(0.45, 0.85, 0.05, 0x20282a, x, Y(h), z, { ry: -a, t: 0.006 })); }));
      return g;
    },
  });

  R('tower-wall', {
    name: '등탑 벽 한 층(높이 3m)', room: '2 계단실·나선계단', kind: 'floor', size: [4.4, 3, 4.4],
    desc: '「うす暗い階段室」(2절)을 이루는 탑 벽을 3m씩 쌓는 구간. 탑 중심축이 원점. 안지름 3.0m(회칠, 습기 얼룩), 바깥은 흰 칠 콘크리트, 벽 두께는 밑동 0.7m에서 꼭대기 0.3m로 얇아진다(고증 추정). 10층(o.level 0~9)을 y=0,3,…,27에 쌓으면 등실 바닥 30m. ' +
      '상태: o.level(0~9, 기본 0: 바깥 반지름이 높이에 맞게 줄어든다), o.door(기본: level 0에만 −z쪽 입구 문 폭 1.0×높이 2.1m — 2절 ‘등대 입구 문’), o.open(문을 안쪽으로 연 상태), o.window(기본: level 2·5·8에 남북 작은 창 0.45×0.9m), o.top(기본: level 9 — 천장 슬래브와 등실로 올라가는 바닥 구멍).',
    build: (o = {}) => {
      const g = grp(), L = Math.max(0, Math.min(9, o.level | 0)), H = 3, rb = towerR(3 * L), rt = towerR(3 * L + 3);
      const holes = [];
      const door = o.door != null ? !!o.door : L === 0;
      const win = o.window != null ? !!o.window : [2, 5, 8].includes(L);
      if (door) holes.push({ a: 0, w: 1.0, y0: 0, y1: 2.1 });
      if (win) [0, PI].forEach((a) => holes.push({ a, w: 0.45, y0: 1.3, y1: 2.2 }));
      const mi = plasterMat('tower-in', '#837f77', THREE.BackSide), mo = towerMat(), mr = plasterMat('tower-rev', '#90897b');
      ringWall(g, RI, rb, rt, H, holes, mi, mo);
      holes.forEach((h) => reveal(g, h, RI, towerR(3 * L + (h.y0 + h.y1) / 2), mr));
      if (L === 0) {
        g.add(M(new THREE.CylinderGeometry(RI, RI, 0.02, 40), 0, 0, 0.01, 0, { mat: concMat('tower-floor', '#77746c'), ink: false }));
        g.add(M(new THREE.CylinderGeometry(RI - 0.004, RI - 0.004, 0.16, 48, 1, true), 0, 0, 0.1, 0, { mat: bmat(0x5f6a60), ink: false }));   // 굽도리
      }
      if (win) [0, PI].forEach((a) => {   // 창: 바깥쪽에 붙은 오르내리창, 유리는 해무에 흐리다
        const ro = towerR(3 * L + 1.75), [cx, cz] = pol(ro - 0.07, a), ry = PI - a, tx = -Math.cos(a), tz = -Math.sin(a);
        g.add(B(0.43, 0.88, 0.008, 0, cx, 1.75, cz, { ry, mat: gmat(0x9fb0b0, 0.45), ink: false }));
        g.add(B(0.45, 0.04, 0.04, K.doorG, cx, 1.75, cz, { ry }));
        g.add(B(0.03, 0.9, 0.04, K.doorG, cx, 1.75, cz, { ry }));
        [-1, 1].forEach((s) => g.add(B(0.03, 0.9, 0.05, K.doorG, cx + s * 0.21 * tx, 1.75, cz + s * 0.21 * tz, { ry })));
        const [sx, sz] = pol(RI + 0.04, a); g.add(B(0.5, 0.04, 0.12, K.plasterD, sx, 1.29, sz, { ry }));   // 안쪽 창턱
      });
      if (door) {   // 입구 문짝: 녹색 칠 두꺼운 나무문, 띠쇠 경첩 둘, 빗장
        const [hx, hz] = pol(RI + 0.1, 0), tx = -1, tz = 0;
        const leaf = new THREE.Group(); leaf.position.set(hx + 0.44 * tx, 0, hz + 0.0); g.add(leaf);
        leaf.add(B(0.88, 2.06, 0.06, K.doorG, 0.44, 1.04, 0));
        [0.55, 1.5].forEach((y) => leaf.add(B(0.38, 0.62, 0.012, 0x2c3d35, 0.44, y, 0.036)));
        [0.3, 1.8].forEach((y) => leaf.add(B(0.5, 0.05, 0.012, K.ironD, 0.25, y, 0.037)));
        leaf.add(B(0.12, 0.04, 0.05, K.ironD, 0.78, 1.05, 0.05));
        leaf.add(C(0.022, 0.022, 0.05, K.brass, 0.8, 0.95, 0.055, { rx: PI / 2, ink: false }));
        leaf.rotation.y = o.open ? -1.35 : 0;
        g.add(B(1.06, 0.06, 0.12, K.concD, 0, 0.03, -RI - 0.08));   // 문턱
      }
      if (o.top != null ? o.top : L === 9) {   // 천장(등실 바닥 밑면)과 계단 구멍(a −40°~30°, r 0.95~1.5)
        const cm = concMat('ceil', '#9a978e');
        g.add(slab(sectorShape(0.37, RI, PI / 6, PI * 2 - PI * 2 / 9, 40), 0.12, 0, H - 0.12, { mat: cm, ink: false }));
        g.add(slab(sectorShape(0.37, 0.95, -PI * 2 / 9, PI / 6, 10), 0.12, 0, H - 0.12, { mat: cm, ink: false }));
      }
      return g;
    },
  });

  const STEPS = 15, RISE = 0.2, R_IN = 0.37, R_OUT = 1.48;   // 한 바퀴 15단, 챌면 20cm(고증 추정: 「急な」 계단)
  R('spiral-stair', {
    name: '주철 나선계단 한 바퀴(3m)', room: '2 계단실·나선계단', kind: 'floor', size: [2.96, 4.02, 2.96],
    desc: '2절 「暗い急な螺旋階段」. 탑 벽에서 중심 원통(分銅筒)까지 걸친 주철 디딤판(미끄럼막이 무늬) 15단이 한 바퀴에 3m를 오른다. 디딤판 길이 1.11m, 챌면 높이 20cm, 디딤판마다 챌판(蹴上げ)과 아래 보강 리브, 벽 쪽에 쇠파이프 손잡이(나선)와 받침쇠. 북쪽(입구 오른쪽) a=30°에서 시작해 시계 방향으로 오른다. 10개를 y=0,3,…,27에 쌓는다. ' +
      '상태: o.blood 이면 2절 ‘계단 디딤판에 고인 검붉은 피가 챌판을 타고 뚝뚝’ — 위쪽 디딤판에 고인 검붉은 피와 챌판을 타고 흐른 줄(탑 꼭대기 층에만 쓴다). o.start = 시작 각(라디안).',
    build: (o = {}) => {
      const g = grp(), a0 = o.start != null ? o.start : PI / 6, da = 2 * PI / STEPS, cm = chequerMat();
      for (let i = 0; i < STEPS; i++) {
        const a = a0 + i * da, yt = (i + 1) * RISE, am = a + da / 2;
        g.add(slab(sectorShape(R_IN, R_OUT, a - 0.01, a + da, 6), 0.025, 0, yt - 0.025, { mat: cm, t: 0.004 }));
        const [rx, rz] = pol((R_IN + R_OUT) / 2, a);
        g.add(B(R_OUT - R_IN, RISE, 0.008, K.iron, rx, yt - RISE / 2, rz, { ry: PI / 2 - a, t: 0.003 }));
        const [bx, bz] = pol((R_IN + R_OUT) / 2, am);
        g.add(B(R_OUT - R_IN - 0.05, 0.05, 0.02, K.ironD, bx, yt - 0.05, bz, { ry: PI / 2 - am, ink: false }));
        if (o.blood && i >= 8) {
          const [px, pz] = pol(0.95 + (i % 3) * 0.08, am - 0.06);
          g.add(M(new THREE.CylinderGeometry(0.09 + (i % 2) * 0.05, 0.09 + (i % 2) * 0.05, 0.003, 14), 0, px, yt + 0.0015, pz, { mat: T.mat(K.blood), ink: false }));
          const ux = Math.cos(a), uz = Math.sin(a);
          [0.85, 0.98, 1.1].forEach((rr, k) => { const [qx, qz] = pol(rr, a); const len = 0.05 + ((i + k) % 3) * 0.05; g.add(B(0.014, len, 0.004, K.blood, qx - 0.006 * ux, yt - len / 2, qz - 0.006 * uz, { ry: PI / 2 - a, ink: false })); });
        }
      }
      const pts = []; for (let k = 0; k <= 16; k++) { const a = a0 + k * 2 * PI / 16, [x, z] = pol(1.4, a); pts.push([x, 1.0 + k / 16 * 3.0, z]); }
      g.add(tube(pts, 0.022, K.ironD, { ts: 96 }));
      for (let k = 0; k < 6; k++) { const a = a0 + (k + 0.5) * 2 * PI / 6, [x, z] = pol(1.45, a); g.add(B(0.1, 0.03, 0.025, K.ironD, x, 1.0 + (k + 0.5) / 6 * 3.0 - 0.03, z, { ry: PI / 2 - a, ink: false })); }
      return g;
    },
  });

  // 추(分銅): 주철 원반, 「大きな石臼みたい」
  function weightBody(g, y0 = 0) {
    const prof = [[0, 0], [0.235, 0], [0.25, 0.015], [0.25, 0.115], [0.242, 0.125], [0.25, 0.135], [0.25, 0.245], [0.235, 0.26], [0.08, 0.26], [0.075, 0.3], [0, 0.3]];
    g.add(lathe(prof.map(([r, h]) => [r, h + y0]), K.ironD, 0, 0, 0, { seg: 28, t: 0.006 }));
    g.add(S(0.1, 0.1, markTex('teishin', '〒', '#262a28', '#5f6663'), 0.15, y0 + 0.262, 0, { rx: -PI / 2 }));
    g.add(C(0.018, 0.018, 0.06, K.iron, 0, y0 + 0.32, 0, { seg: 10 }));
    g.add(torus(0.07, 0.014, K.iron, 0, y0 + 0.35, 0, { arc: PI }));
    return y0 + 0.434;
  }
  // 굵은 밧줄로 묶은 풀매듭(かたわな結び): 감은 고리 둘, 매듭, 짧은 끝의 고리(bight), 거기 꼰 가는 끈
  function slipKnot(g, x, y, z, o = {}) {
    const col = o.wet ? K.manilaW : K.manila, r = 0.012, s = o.scale || 1;
    g.add(torus(0.045 * s, r, col, x, y, z, { ry: PI / 2, rs: 6, ts: 18 }));
    g.add(torus(0.045 * s, r, col, x + 0.03, y, z, { ry: PI / 2, rs: 6, ts: 18 }));
    g.add(lump(0.05, 0.045, 0.06, col, x + 0.06, y - 0.03, z + 0.01, 5, { edges: false }));
    g.add(tube([[x + 0.07, y - 0.04, z + 0.02], [x + 0.11, y - 0.09, z + 0.05], [x + 0.08, y - 0.15, z + 0.04], [x + 0.06, y - 0.1, z + 0.015]], 0.01, col, { ts: 20 }));   // 고리(당기면 풀리는 쪽)
    return [x + 0.09, y - 0.13, z + 0.045];
  }

  R('weight', {
    name: '회전기 추', room: '2 계단실(分銅筒 바닥) / 3 등실(선회기 뚜껑 아래)', kind: 'floor', size: [0.5, 0.86, 0.5],
    desc: '3절 三田村 「八十貫は充分ありましょう……大きな石臼みたいですよ」, 4절 화자 「百貫近いその分銅」. 렌즈를 돌리는 동력. 지름 50cm·높이 26cm 주철 원반(약 350kg ≈ 94貫, 고증 치수: 80貫 이상과 「百貫近い」 사이), 맷돌처럼 가운데 띠 홈, 윗면에 逓信省 〒 마크 양각, 아이볼트와 반원 손잡이(把手). 회전기 윈치의 타르 먹인 麻 로프(지름 18mm)가 손잡이에 매여 위로 올라간다. 전날 오후에 감아 올려 그날 밤엔 원통 꼭대기 근처에 있었다(3절). ' +
      '상태: o.rope = \'wire\'(기본: 윈치 로프가 위로 이어짐) / \'cut\'(손도끼로 끊긴 로프 토막이 늘어짐 — 원통 바닥에 떨어진 뒤의 모습) / false. o.knot 이면 4절 가설 — 손잡이에 굵은 밧줄을 풀매듭으로 묶고 매듭의 짧은 끝에 가는 끈을 꼰 상태.',
    build: (o = {}) => {
      const g = grp(), top = weightBody(g, 0), mode = o.rope === undefined ? 'wire' : o.rope;
      if (mode === 'wire') g.add(tube([[0, top - 0.01, 0], [0.005, top + 0.2, 0.004], [0, 0.86, 0]], 0.009, K.tar));
      if (mode === 'cut') {
        g.add(tube([[0, top - 0.01, 0], [0.06, top + 0.03, 0.02], [0.2, 0.27, 0.06], [0.27, 0.12, 0.1], [0.32, 0.02, 0.14]], 0.009, K.tar, { ts: 30 }));
        [-0.5, 0, 0.5].forEach((d) => g.add(tube([[0.32, 0.02, 0.14], [0.34 + d * 0.02, 0.012, 0.16 + d * 0.02]], 0.003, 0x6a5a44)));
      }
      if (o.knot) {
        const e = slipKnot(g, -0.03, top - 0.04, 0.0);
        g.add(tube([[-0.03, top - 0.02, 0], [-0.08, top + 0.15, -0.02], [-0.1, 0.86, -0.03]], 0.012, K.manila));
        g.add(tube([e, [e[0] + 0.05, e[1] - 0.05, e[2] + 0.08], [e[0] + 0.02, 0.03, e[2] + 0.2]], 0.003, K.cord));
      }
      return g;
    },
  });

  R('weight-tube', {
    name: '중심 원통(추 원통) 3m 구간', room: '2 계단실·나선계단 / 3 등실(바닥 밑)', kind: 'floor', size: [0.8, 3, 0.8],
    desc: '2절 「この塔の中心を上下に貫いている三十メートルの円筒」. 추가 오르내리는 리벳 이음 강판 원통(바깥지름 72cm, 두께 6mm, 회녹색 칠), 3m마다 플랜지. 나선계단 디딤판의 안쪽 끝이 여기에 볼트로 붙는다. 10개를 쌓아 30m. ' +
      '상태: o.base 이면 맨 아래 구간 — −z쪽(입구 쪽)에 점검구 문(0.44×0.72m, ‘추 원통 점검구’ 스텐실), 바닥에 추를 받는 완충 모래. o.open 이면 점검구를 연 상태, o.weight 이면 바닥까지 떨어진 추(끊긴 로프 토막)가 모래에 박혀 있다(2절 ‘큰 땅울림’의 흔적).',
    build: (o = {}) => {
      const g = grp(), r = 0.36, H = 3, holes = o.base ? [{ a: 0, w: 0.44, y0: 0.15, y1: 0.87 }] : [];
      const mo = tmat('tube-paint', 256, 512, (x, w, h) => {
        x.fillStyle = '#4b5650'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#2c3330'; for (let i = 0; i < 4; i++) x.fillRect(i * w / 4, 0, 3, h);
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) for (let k = 0; k < 18; k++) x.fillRect(i * w / 4 + 7, k * h / 18 + 6, 3, 3);   // 리벳 줄
        streaks(x, w, h, 26, '#6d4a33', 4, 0.08, 0.25);
      });
      ringWall(g, r - 0.006, r, r, H, holes, bmat(0x1e2422), mo);
      [0.02, H - 0.02].forEach((y) => g.add(C(0.4, 0.4, 0.04, K.iron, 0, y, 0, { seg: 24 })));
      if (o.base) {
        holes.forEach((h) => reveal(g, h, r - 0.006, r + 0.012, T.mat(K.ironD)));
        g.add(C(r - 0.01, r - 0.01, 0.15, K.sand, 0, 0.075, 0, { seg: 20, ink: false }));
        const leaf = new THREE.Group(); leaf.position.set(-0.22, 0, -r - 0.012); g.add(leaf);
        leaf.add(B(0.46, 0.74, 0.008, K.iron, 0.23, 0.51, 0));
        leaf.add(S(0.3, 0.07, signTex('tube-door', '추 원통 점검구', { fs: 30, bg: '#3d4440', fg: '#e8e2cf', border: false }), 0.23, 0.72, -0.006, { ry: PI }));
        leaf.add(B(0.05, 0.1, 0.03, K.ironD, 0.42, 0.5, -0.015));
        [0.28, 0.74].forEach((y) => leaf.add(C(0.012, 0.012, 0.06, K.ironD, 0, y, 0, { seg: 8 })));
        leaf.rotation.y = o.open ? 1.6 : 0;
        if (o.weight) {
          const w = grp(); weightBody(w, 0); w.position.set(0.03, 0.12, 0.02); w.rotation.set(0.06, 0.4, -0.04); g.add(w);
          g.add(tube([[0.03, 0.55, 0.02], [0.12, 0.5, 0.1], [0.2, 0.3, 0.15], [0.22, 0.16, 0.08]], 0.009, K.tar, { ts: 24 }));
          [-0.5, 0, 0.5].forEach((d) => g.add(tube([[0.22, 0.16, 0.08], [0.23 + d * 0.02, 0.152, 0.06 + d * 0.02]], 0.003, 0x6a5a44)));
        }
      }
      return g;
    },
  });

  // ======================================================================
  // 등실(ランプ室兼当直室)·데키·회전 등명기
  // ======================================================================
  const linoMat = () => MC.lino || (MC.lino = (() => {   // 갈색 리놀륨(쟈스페 무늬), 이음선
    const t = tex('lino', 256, 256, (x, w, h) => {
      x.fillStyle = '#7a5a3e'; x.fillRect(0, 0, w, h);
      const r = rng(31);
      for (let i = 0; i < 120; i++) { x.globalAlpha = 0.08 + r() * 0.12; x.fillStyle = r() < 0.5 ? '#5e4630' : '#957252'; x.fillRect(0, r() * h, w, 1 + r() * 3); }
      x.globalAlpha = 1; x.fillStyle = 'rgba(30,20,12,.5)'; x.fillRect(0, 0, w, 2); x.fillRect(0, h / 2, w, 1);
      speck(x, w, h, 120, '#3a2a1c', 2, 6, 0.08, 0.3);
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.8, 0.8);
    return T.mat(0xffffff, { map: t });
  })());
  const deckMat = () => MC.deck || (MC.deck = (() => {   // 데키 철판: 회녹색 칠, 녹물, 물웅덩이
    const t = tex('deck', 256, 256, (x, w, h) => {
      x.fillStyle = '#56605a'; x.fillRect(0, 0, w, h);
      speck(x, w, h, 260, '#6d4a33', 3, 8, 0.1, 0.35);
      x.strokeStyle = 'rgba(20,24,22,.6)'; x.lineWidth = 2; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); }
      for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) { x.fillStyle = '#2a302d'; x.fillRect(j * w / 4 + 4, i * h / 12 + 4, 3, 3); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.6, 0.6);
    return T.mat(0xffffff, { map: t });
  })());
  // A different impact on the prismatic lens. Keep its broken ring,
  // edge splinters and empty centre distinct from the outer window.
  const lensImpact=()=>tex('lens-impact',512,384,(x,w,h)=>{
    const r=rng(618),cx=w*.49,cy=h*.62;
    const rim=Array.from({length:19},(_,j)=>{
      const a=j*2*PI/19,rad=70+r()*37;
      return [cx+Math.cos(a)*rad,cy+Math.sin(a)*rad*.79];
    });
    x.fillStyle='#6f989a47';x.fillRect(0,0,w,h);
    x.beginPath();rim.forEach(([u,v],j)=>j?x.lineTo(u,v):x.moveTo(u,v));x.closePath();
    x.globalCompositeOperation='destination-out';x.fill();x.globalCompositeOperation='source-over';
    x.lineWidth=2.2;x.strokeStyle='#b9d9dba8';x.stroke();
    rim.forEach(([a,b],i)=>{
      const [c,d]=rim[(i+1)%rim.length],axis=Math.atan2(b-cy,a-cx);
      const dist=i%3===1?90+r()*135:15+r()*57;
      const u=a+dist*Math.cos(axis),v=b+dist*Math.sin(axis);
      x.fillStyle=i%2?'#202f4155':'#c3e4e945';
      x.beginPath();x.moveTo(c,d);x.lineTo(a,b);x.lineTo(u,v);x.closePath();x.fill();
      x.strokeStyle=i%4?'#c0e3e19c':'#e8f5fbcd';x.lineWidth=i%3===1?1.3:.85;
      x.beginPath();x.moveTo(a,b);x.lineTo((a+u)/2+4*r(),(b+v)/2+4*r());x.lineTo(u,v);x.stroke();
    });
    x.strokeStyle='#b3ced67a';x.lineWidth=2;
    for(let j=0;j<4;j++){x.beginPath();x.arc(w/2,h/2,78+22*j,3.5+.06*j,5.33-.16*j);x.stroke()}
  });
  const crackPaneTex = () => tex('crack-pane', 256, 512, (x, w, h) => {   // 등실 유리 한 장: 구멍은 완전히 비고 금은 흰 줄
    x.fillStyle = 'rgba(200,226,220,.18)'; x.fillRect(0, 0, w, h);
    const r = rng(78), cx = w * 0.5, cy = h * 0.7;
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, rr = 70 + r() * 45; i ? x.lineTo(cx + Math.cos(a) * rr * 0.9, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr * 0.9, cy + Math.sin(a) * rr); }
    x.closePath(); x.fill(); x.globalCompositeOperation = 'source-over';
    x.strokeStyle = 'rgba(200,226,234,.58)'; x.lineWidth = 1.45;
    for (let i = 0; i < 22; i++) { const a = r() * PI * 2; let px = cx + Math.cos(a) * 80, py = cy + Math.sin(a) * 90; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 7; k++) { px += Math.cos(a + (r() - 0.5) * 0.6) * 30; py += Math.sin(a + (r() - 0.5) * 0.6) * 34; x.lineTo(px, py); } x.stroke(); }
    x.lineWidth = .9;x.strokeStyle='#c0d5e468';
    for (let k = 1; k < 5; k++) { x.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * PI * 2, rr = 90 + k * 34 + r() * 10; i ? x.lineTo(cx + Math.cos(a) * rr * 0.9, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr * 0.9, cy + Math.sin(a) * rr); } x.stroke(); }
  });
  function ringShape(r0, r1) { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, PI * 2, true); s.holes.push(h); return s; }
  function gearShape(rRoot, rTip, n, rHole, gap) {   // 바깥 톱니. gap = [a0, a1](이 각도 범위의 이가 부러짐, 셰이프 좌표의 각)
    const s = new THREE.Shape(), da = 2 * PI / n;
    for (let i = 0; i < n; i++) {
      const a = i * da, miss = gap && a >= gap[0] && a <= gap[1], rt = miss ? rRoot + (rTip - rRoot) * 0.2 : rTip;
      [[rRoot, a], [rt, a + da * 0.22], [rt, a + da * 0.5], [rRoot, a + da * 0.72]].forEach(([r, aa], k) => (i === 0 && k === 0 ? s.moveTo(r * Math.cos(aa), r * Math.sin(aa)) : s.lineTo(r * Math.cos(aa), r * Math.sin(aa))));
    }
    s.closePath();
    if (rHole) { const h = new THREE.Path(); h.absarc(0, 0, rHole, 0, PI * 2, true); s.holes.push(h); }
    return s;
  }
  const ringSlab = (r0, r1, th, c, y0, o = {}) => slab(ringShape(r0, r1), th, c, y0, o);
  const openCyl = (r, h, mat, y, t0 = 0, tl = PI * 2, seg = 32) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg, 1, true, t0, tl), mat); m.position.y = y; return m; };
  const LR = 1.75, PANE = 16;   // 등롱 유리면 반지름, 유리 면 수

  R('lantern-room', {
    name: '등롱실(램프실 겸 당직실)', room: '3 등실 / 7 데키(바깥에서 봄)', kind: 'floor', size: [3.9, 5.2, 3.9],
    desc: '2절 「この頂上のランプ室兼当直室」 「小さな円い室」 「円筒形にランプ室の周囲を取り巻いた大きなガラス窓」 「リノリウムを敷き詰めた床」, 4절 「玻璃窓の下の小さな通風孔」. 안지름 3.5m의 둥근 방: 갈색 리놀륨 바닥, 높이 1.0m 흰 철판 허리벽(안쪽 크림색 칠)에 통풍공 7개(놋쇠 미닫이 덮개, 바깥에 빗물막이 갓), 그 위 16면 원통 유리창(높이 1.8m, 가운데 가로살), 동판 살대, 녹청 낀 동판 원뿔 지붕(안쪽 크림색), 환기구 공과 피뢰침. 동쪽(+x)에 데키로 나가는 철문(위쪽 유리), 북쪽(−z) 바닥에 나선계단이 올라오는 구멍(a −40°~30°)과 난간. 바다 쪽(+z) 유리 아래 통풍공이 두레박 가설의 「通風孔」(고증 치수 22×12cm). ' +
      '상태: o.broken = 바다 쪽 유리 한 장에 큰 구멍과 거미줄 금(2절). o.door = 데키 문을 바깥으로 연 상태(5절 끝 ‘조용히 문이 삐걱이는 소리’). o.vent = 바다 쪽 통풍공 덮개를 연 상태. o.rope = 4절 가설 재현: 통풍공에서 바닥을 가로질러 선회기 뚜껑 안으로 들어간 굵은 밧줄.',
    build: (o = {}) => {
      const g = grp(), lm = linoMat();
      g.add(slab(sectorShape(0.001, 1.74, PI / 6, 2 * PI - 2 * PI / 9, 48), 0.03, 0, 0, { mat: lm, ink: false }));
      g.add(slab(sectorShape(0.001, 0.95, -2 * PI / 9, PI / 6, 10), 0.03, 0, 0, { mat: lm, ink: false }));
      // 계단 구멍 난간
      [[0.95, -2 * PI / 9], [0.95, -0.05], [0.95, PI / 6 - 0.03], [1.3, -2 * PI / 9], [1.65, -2 * PI / 9]].forEach(([r, a]) => { const [x, z] = pol(r, a); g.add(C(0.014, 0.014, 0.92, K.ironD, x, 0.49, z, { seg: 8, ink: false })); });
      const arc = []; for (let k = 0; k <= 8; k++) { const a = -2 * PI / 9 + k / 8 * (PI / 6 - 0.03 + 2 * PI / 9), [x, z] = pol(0.95, a); arc.push([x, 0.95, z]); }
      g.add(tube(arc, 0.018, K.ironD, { ts: 40 }));
      const [h1x, h1z] = pol(0.95, -2 * PI / 9), [h2x, h2z] = pol(1.68, -2 * PI / 9);
      g.add(tube([[h1x, 0.95, h1z], [h2x, 0.95, h2z]], 0.018, K.ironD));
      // 허리벽과 데키 문 자리
      const da = PI * 2 / PANE, doorA = PI / 2, dw = 0.66;
      ringWall(g, 1.735, 1.765, 1.765, 1.0, [{ a: doorA, w: dw, y0: 0, y1: 1.8 }], bmat(K.cream), T.mat(K.white));
      const half = Math.asin((dw / 2 + 0.04) / 1.77);
      g.add(openCyl(1.775, 0.06, dmat(K.copper), 1.0, PI - doorA + half, PI * 2 - 2 * half, 48));   // 창턱
      g.add(openCyl(1.725, 0.035, dmat(K.copper), 1.9, 0, PI * 2, 48));                            // 가로살
      g.add(openCyl(1.79, 0.15, dmat(K.copper), 2.875, 0, PI * 2, 48));                             // 윗테
      // 유리(16면)와 살대
      const ap = LR * Math.cos(da / 2), pw = 2 * LR * Math.sin(da / 2) - 0.03, gm = gmat(K.glass, 0.16);
      for (let k = 0; k < PANE; k++) {
        const a = k * da, [x, z] = pol(ap, a), ry = PI - a;
        if (k === 4) { g.add(B(pw, 0.95, 0.008, 0, x, 2.325, z, { ry, mat: gm, ink: false })); continue; }
        if (k === 8 && o.broken) { g.add(decal(pw, 1.78, crackPaneTex(), x, 1.9, z, { ry })); continue; }
        g.add(B(pw, 1.78, 0.008, 0, x, 1.9, z, { ry, mat: gm, ink: false }));
      }
      for (let k = 0; k < PANE; k++) { const a = (k + 0.5) * da, [x, z] = pol(LR, a); g.add(B(0.045, 1.8, 0.07, K.copper, x, 1.9, z, { ry: -a, t: 0.004 })); }
      // 지붕: 바깥 동판, 안쪽 크림색 칠, 처마 밑
      g.add(M(new THREE.CylinderGeometry(0.28, 1.95, 1.0, 16, 1, true), 0, 0, 3.45, 0, { mat: T.mat(K.copper), ink: false }));
      g.add(M(new THREE.CylinderGeometry(0.26, 1.79, 0.98, 16, 1, true), 0, 0, 3.44, 0, { mat: bmat(K.cream), ink: false }));
      g.add(ringSlab(1.79, 1.95, 0.02, K.copper, 2.94, { ink: false }));
      g.add(C(0.2, 0.24, 0.3, K.copper, 0, 4.1, 0, { seg: 12 }));
      g.add(T.ball(0.25, K.verdi, 0, 4.45, 0, { t: 0.01 }));
      g.add(C(0.012, 0.02, 0.5, K.ironD, 0, 4.95, 0, { seg: 6, ink: false }));
      // 통풍공(문 자리 제외 7곳). 바다 쪽(a=π)이 밧줄 구멍
      [0, 1, 3, 4, 5, 6, 7].forEach((k) => {
        const a = k * PI / 4, ry = PI - a, [ix, iz] = pol(1.728, a), [ox, oz] = pol(1.79, a), sea = k === 4, opn = sea && (o.vent || o.rope);
        g.add(B(0.26, 0.13, 0.012, K.brassD, ix, 0.85, iz, { ry, t: 0.003 }));
        g.add(B(opn ? 0.22 : 0.2, opn ? 0.1 : 0.03, 0.004, 0x0c0f10, pol(1.72, a)[0], opn ? 0.85 : 0.82, pol(1.72, a)[1], { ry, ink: false }));
        if (!opn) for (let j = 0; j < 3; j++) g.add(B(0.2, 0.012, 0.006, 0x0c0f10, pol(1.721, a)[0], 0.86 + j * 0.025, pol(1.721, a)[1], { ry, ink: false }));
        g.add(B(0.28, 0.1, 0.05, K.white, ox, 0.9, oz, { ry, t: 0.004 }));
      });
      // 데키 문(동쪽): 철문, 위쪽 유리, 북쪽 경첩, 바깥으로 연다
      const hinge = new THREE.Group(); const [hx, hz] = pol(1.75, doorA); hinge.position.set(hx, 0, hz - dw / 2); hinge.rotation.y = PI - doorA; g.add(hinge);
      const leaf = new THREE.Group(); leaf.rotation.y = o.door ? 1.25 : 0; hinge.add(leaf);
      leaf.add(B(0.62, 1.78, 0.035, K.doorG, -0.32, 0.9, 0.02));
      leaf.add(B(0.4, 0.55, 0.006, 0, -0.32, 1.4, 0.04, { mat: gmat(K.glass, 0.3), ink: false }));
      leaf.add(B(0.46, 0.04, 0.01, K.ironD, -0.32, 1.1, 0.04, { ink: false }));
      leaf.add(B(0.06, 0.12, 0.05, K.brassD, -0.56, 0.95, 0.05));
      [0.3, 1.5].forEach((y) => leaf.add(C(0.014, 0.014, 0.1, K.ironD, 0, y, 0.02, { seg: 8 })));
      [-1, 1].forEach((s) => { const [x, z] = pol(1.75, doorA); g.add(B(0.05, 1.84, 0.07, K.copper, x, 0.92, z + s * (dw / 2 + 0.02))); });
      g.add(B(0.07, 0.06, dw + 0.1, K.copper, hx, 1.83, hz));
      if (o.rope) {   // 4절: 통풍공 → 바닥 → 선회기 뚜껑 안
        const p = (r, a, y) => { const [x, z] = pol(r, a); return [x, y, z]; };
        g.add(tube([p(1.8, PI, 0.85), p(1.7, PI, 0.84), p(1.62, PI + 0.02, 0.08), p(1.2, PI + 0.04, 0.045), p(0.7, PI + 0.06, 0.045), p(0.46, PI + 0.04, 0.3), p(0.36, PI, 0.5)], 0.012, K.manila, { ts: 60 }));
      }
      return at(g, 0.9, 0.03, -0.9);
    },
  });

  R('gallery-deck', {
    name: '데키(난간 회랑)', room: '7 데키 / 3 등실(창밖)', kind: 'floor', size: [5.68, 1.06, 5.24],
    desc: '4절 「玻璃窓の外側の危な気なデッキ」 「わたし達の立っているデッキから三十メートル真下の岩鼻」. 등롱 둘레를 도는 폭 0.85m 철판 데키(회녹색 칠, 녹물), 높이 1.0m 난간(쇠기둥 24개, 가로대 둘 — 낮고 성기다). 동쪽 난간에 「むこうの鉄柱からこの玻璃窓の前の手すりへはったアンテナ」의 끝을 잡는 사기 애자(碍子)와 인장 철사. ' +
      '상태: o.antenna = \'ok\'(기본: 철사가 철주 쪽으로 뻗음) / \'cut\'(바위에 끊겨 짧은 끝이 늘어짐, 3절) / \'fixed\'(새 철사로 이어 감은 자리, 4절 수리 뒤). o.knot = 4절 가설: 바다 쪽 난간에 굵은 밧줄을 풀매듭으로 매고 바깥으로 늘어뜨림(짧은 끝에 가는 끈). o.bent = 바다 쪽 난간이 바위에 받혀 바깥으로 휘고 데키에 긁힌 자국(게임 해석: 바위가 난간을 넘어 유리창으로 들어온 경로).',
    build: (o = {}) => {
      const g = grp(), R1 = 2.62, RP = 2.56, ant = o.antenna || 'ok', bent = !!o.bent;
      g.add(slab(ringShape(1.765, R1), 0.06, 0, 0, { mat: deckMat(), t: 0.006 }));
      g.add(openCyl(R1, 0.08, dmat(K.ironD), 0.04, 0, PI * 2, 48));   // 데키 가장자리 테
      const inBent = (a) => bent && Math.abs(((a - PI) + PI * 3) % (PI * 2) - PI) < 0.26;
      for (let i = 0; i < 24; i++) {
        const a = i * PI / 12, [x, z] = pol(RP, a);
        if (inBent(a)) { const [bx, bz] = pol(RP + 0.18, a); g.add(B(0.03, 1.0, 0.03, K.ironD, (x + bx) / 2, 0.5, (z + bz) / 2, { rx: -Math.cos(a) * 0.35, rz: -Math.sin(a) * 0.35, ink: false })); continue; }
        g.add(B(0.03, 1.0, 0.03, K.ironD, x, 0.53, z, { ink: false }));
      }
      [1.03, 0.58].forEach((y) => {
        if (!bent) { g.add(torus(RP, 0.018, K.ironD, 0, y, 0, { rx: PI / 2, ts: 64 })); return; }
        const pts = []; for (let k = 0; k <= 40; k++) { const a = PI + 0.26 + k / 40 * (PI * 2 - 0.52), [x, z] = pol(RP, a); pts.push([x, y, z]); }
        g.add(tube(pts, 0.018, K.ironD, { ts: 160 }));
        const bp = []; for (let k = 0; k <= 6; k++) { const a = PI - 0.26 + k / 6 * 0.52, d = Math.sin(k / 6 * PI), [x, z] = pol(RP + d * 0.32, a); bp.push([x, y - d * 0.18, z]); }
        g.add(tube(bp, 0.018, K.ironD, { ts: 30 }));
      });
      if (bent) g.add(decal(0.5, 0.7, tex('scrape', 128, 160, (x, w, h) => { x.strokeStyle = 'rgba(190,186,170,.8)'; x.lineWidth = 2; const r = rng(4); for (let i = 0; i < 14; i++) { const x0 = 20 + r() * 90; x.beginPath(); x.moveTo(x0, 10); x.lineTo(x0 + (r() - 0.5) * 20, h - 10); x.stroke(); } }), 0, 0.062, 2.2, { rx: -PI / 2 }));
      // 안테나 애자(동쪽 난간)
      const [ax, az] = pol(RP, PI / 2);
      g.add(B(0.18, 0.025, 0.025, K.ironD, ax + 0.08, 0.98, az));
      g.add(lathe([[0, -0.04], [0.022, -0.03], [0.028, 0], [0.022, 0.03], [0, 0.04]], 0x8a5a3a, ax + 0.2, 0.98, az, { rz: PI / 2, seg: 14 }));
      const wire = 0x8c8f8c;
      if (ant === 'ok' || ant === 'fixed') g.add(tube([[ax + 0.24, 0.98, az], [ax + 0.4, 0.95, az + 0.02], [ax + 0.5, 0.93, az + 0.03]], 0.0035, wire, { ink: false }));
      if (ant === 'fixed') [0.3, 0.36].forEach((dx) => g.add(C(0.008, 0.008, 0.035, 0xb0b2ae, ax + dx, 0.96, az + 0.01, { rz: PI / 2, ink: false, seg: 8 })));
      if (ant === 'cut') {
        g.add(tube([[ax + 0.24, 0.98, az], [ax + 0.3, 0.8, az + 0.04], [ax + 0.27, 0.5, az + 0.06], [ax + 0.3, 0.3, az + 0.03]], 0.0035, wire, { ink: false, ts: 30 }));
        [-1, 1].forEach((s) => g.add(tube([[ax + 0.3, 0.3, az + 0.03], [ax + 0.3 + s * 0.015, 0.27, az + 0.04]], 0.0015, wire, { ink: false })));
      }
      if (o.knot) {   // 바다 쪽 난간의 풀매듭과 바깥으로 늘어진 밧줄
        const [kx, kz] = pol(RP, PI);
        const e = slipKnot(g, kx - 0.03, 1.03, kz, { scale: 0.6 });
        g.add(tube([[kx, 1.0, kz], [kx, 0.6, kz + 0.25], [kx + 0.02, 0.1, kz + 0.35], [kx + 0.02, -1.2, kz + 0.4]], 0.012, K.manila, { ts: 40 }));
        g.add(tube([e, [e[0], 0.5, e[2] + 0.3], [e[0] + 0.05, -1.2, e[2] + 0.42]], 0.003, K.cord, { ts: 30 }));
      }
      return g;
    },
  });

  // ---------- 회전 등명기 ----------
  const triShape = (r) => { const s = new THREE.Shape(); [0, 1, 2].forEach((i) => { const a = i * 2 * PI / 3; i ? s.lineTo(r * Math.sin(a), r * Math.cos(a)) : s.moveTo(r * Math.sin(a), r * Math.cos(a)); }); s.closePath(); return s; };
  R('lamp-apparatus', {
    name: '회전 등명기(3면 프레넬 렌즈·수은조·선회기)', room: '3 등실(중앙)', kind: 'floor', size: [2.2, 3.95, 2.06],
    desc: '2절 「小さな円い室の中央にドッシリと据えられた、大きなフレネル・レンズのはまった三角筒の大ランプ」 「大きなカップ状の水銀槽」 「回転式灯台特有の大きな歯車」 「精巧な旋回装置」, 3절 「一トンはあるでしょう」, 4절 「旋回機の蓋」. 아래에서 위로: 8각 주철 받침, 선회기 기둥(회녹색 주철, 바다 쪽에 뚜껑, 안에 윈치 드럼과 추 로프, 옆에 감아올림 손잡이, 위에 날개 조속기), 컵 모양 수은조와 떠 있는 받침틀(台枠), 받침틀 테두리의 큰 톱니바퀴(지름 2.06m, 이 72개)와 동쪽의 구동 피니언, 그 위 3면 섬광 렌즈(三等: 초점거리 50cm, 각 면 폭 1.7m·높이 1.3m 불스아이와 동심 프리즘 고리, 놋쇠 틀), 가운데 석유 증기 백열 버너(맨틀, 유리 등피, 증발관), 연기 갓과 연통. 1회전 45초 → 15초마다 섬광 1회(1절). 회전축이 원점(分銅筒 바로 위). ' +
      '상태: o.lit(맨틀 점등), o.open(선회기 뚜껑 열림 — 윈치 드럼과 원통으로 내려가는 로프가 보인다, 4절), o.cut(윈치 로프가 날붙이로 끊긴 단면, 2절 ‘맥없이 내리쳐 끊겨 있었다’), o.broken(2절 현장: 바다 쪽 렌즈 한 면 대파, 톱니 이 빠짐, 뚜껑이 떨어져 찌그러짐, 등피와 맨틀 파손, 증발관이 꺾여 석유가스가 샘 — 소리 ‘쉬이익’은 엔진). userData.rotor = 도는 부분(받침틀·톱니·렌즈).',
    build: (o = {}) => {
      const g = grp(), br = !!o.broken, open = !!o.open || br, cut = !!o.cut || br, lit = !!o.lit && !br;
      const cu = 0x9a5f3a;
      g.add(M(new THREE.CylinderGeometry(0.5, 0.52, 0.08, 8), K.pedestal, 0, 0.04, 0, { edges: true, ry: PI / 8 }));
      // 선회기 기둥(앞면 한 칸이 뚜껑 자리)
      g.add(M(new THREE.CylinderGeometry(0.4, 0.42, 0.77, 7, 1, true, PI / 8, PI * 7 / 4), 0, 0, 0.465, 0, { mat: dmat(K.pedestal), ink: false }));
      g.add(M(new THREE.CylinderGeometry(0.39, 0.41, 0.76, 8, 1, true), 0, 0, 0.465, 0, { mat: bmat(0x101412), ink: false, ry: PI / 8 }));
      g.add(M(new THREE.CylinderGeometry(0.41, 0.4, 0.03, 8), K.pedestal, 0, 0.865, 0, { ry: PI / 8 }));
      [0.2, 0.72].forEach((y) => g.add(M(new THREE.CylinderGeometry(0.425, 0.425, 0.025, 8, 1, true, PI / 8, PI * 7 / 4), 0, 0, y, 0, { mat: dmat(K.ironD), ink: false })));
      g.add(S(0.22, 0.07, signTex('lamp-plate', '제3등 등명기', { fs: 30, w: 208, bg: '#a88a4a', fg: '#2a2214', grain: false }), 0, 0.62, -0.386, { ry: PI }));
      // 뚜껑
      if (!open) g.add(B(0.31, 0.74, 0.014, K.pedestal, 0, 0.465, 0.388, { t: 0.004 }));
      else if (!br) { const h = new THREE.Group(); h.position.set(-0.155, 0, 0.39); h.rotation.y = -1.8; h.add(B(0.31, 0.74, 0.014, K.pedestal, 0.155, 0.465, 0, { t: 0.004 })); h.add(B(0.04, 0.06, 0.03, K.ironD, 0.28, 0.5, 0.015)); g.add(h); }
      else g.add(B(0.31, 0.014, 0.74, K.pedestal, 0.72, 0.007, 0.55, { ry: 0.6, rz: 0.04, t: 0.004 }));   // 떨어져 찌그러진 뚜껑
      // 안: 윈치 드럼, 톱니, 원통으로 내려가는 로프
      g.add(C(0.075, 0.075, 0.24, K.ironL, 0, 0.6, 0.16, { rz: PI / 2, seg: 16 }));
      [-1, 1].forEach((s) => g.add(C(0.1, 0.1, 0.012, K.ironD, s * 0.125, 0.6, 0.16, { rz: PI / 2, seg: 16 })));
      g.add(C(0.078, 0.078, 0.16, K.tar, 0, 0.6, 0.16, { rz: PI / 2, seg: 16, ink: false }));
      g.add(ext(gearShape(0.11, 0.13, 20, 0.02), 0.015, K.brassD, -0.2, 0.42, 0.1, { ry: PI / 2 }));
      g.add(C(0.14, 0.14, 0.004, 0x050606, 0, 0.082, 0, { ink: false, seg: 20 }));   // 分銅筒으로 뚫린 구멍
      if (!cut) g.add(tube([[0, 0.53, 0.16], [0, 0.3, 0.08], [0, 0.084, 0.02]], 0.009, K.tar));
      else {
        g.add(tube([[0, 0.53, 0.17], [0.02, 0.44, 0.2], [0.03, 0.37, 0.21]], 0.009, K.tar));
        [-0.5, 0, 0.5].forEach((d) => g.add(tube([[0.03, 0.37, 0.21], [0.03 + d * 0.02, 0.35, 0.22 + d * 0.01]], 0.003, 0x6a5a44, { ink: false })));
      }
      // 감아올림 손잡이(서쪽)와 날개 조속기(위)
      g.add(B(0.05, 0.05, 0.06, K.ironD, -0.4, 0.55, 0));
      g.add(B(0.02, 0.24, 0.03, K.ironL, -0.44, 0.45, 0.06));
      g.add(C(0.016, 0.016, 0.1, K.wood, -0.47, 0.34, 0.06, { rz: PI / 2, seg: 8 }));
      g.add(C(0.008, 0.008, 0.16, K.ironL, -0.22, 0.96, -0.12, { seg: 6 }));
      [0, PI / 2].forEach((r) => g.add(B(0.16, 0.06, 0.004, K.ironL, -0.22, 1.0, -0.12, { ry: r, t: 0.002 })));
      // 수은조와 뜨개
      g.add(lathe([[0.18, 0.88], [0.6, 0.88], [0.645, 0.9], [0.645, 1.06], [0.625, 1.07], [0.605, 1.04], [0.605, 0.92], [0.24, 0.92], [0.18, 0.96]], K.ironD, 0, 0, 0, { seg: 40, t: 0.006 }));
      g.add(ringSlab(0.555, 0.603, 0.005, 0, 1.0, { mat: T.mat(0xc9ccce), ink: false }));
      g.add(C(0.55, 0.55, 0.1, K.ironL, 0, 0.99, 0, { seg: 40, ink: false }));
      // 도는 부분
      const rot = grp(); g.add(rot); g.userData.rotor = rot;
      rot.add(ringSlab(0.3, 0.93, 0.05, K.pedestal, 1.07, { t: 0.006 }));
      rot.add(C(0.3, 0.3, 0.06, K.pedestal, 0, 1.1, 0, { seg: 24 }));
      for (let i = 0; i < 6; i++) { const a = i * PI / 3, [x, z] = pol(0.62, a); rot.add(B(0.62, 0.04, 0.05, K.pedestal, x, 1.05, z, { ry: PI / 2 - a, ink: false })); }
      rot.add(slab(gearShape(0.985, 1.03, 72, 0.92, br ? [3.6, 4.3] : null), 0.05, 0, 1.07, { mat: T.mat(K.brassD), t: 0.005 }));
      // 구동 피니언(동쪽)
      g.add(C(0.02, 0.02, 0.69, K.iron, 0.745, 0.95, 0, { rz: PI / 2, seg: 10 }));
      g.add(B(0.11, 0.11, 0.11, K.pedestal, 1.09, 0.95, 0));
      g.add(C(0.012, 0.012, 0.12, K.iron, 1.09, 1.06, 0, { seg: 8 }));
      g.add(slab(gearShape(0.055, 0.075, 12, 0.01), 0.05, 0, 1.07, { mat: T.mat(K.brassD), t: 0.003 }).translateX(1.09));
      // 3면 렌즈: 면의 법선 a = 180°(바다), 300°, 60°
      [PI, PI + 2 * PI / 3, PI - 2 * PI / 3].forEach((an, idx) => {
        const p = new THREE.Group(), [cx, cz] = pol(0.49, an); p.position.set(cx, 1.8, cz); p.rotation.y = PI - an; rot.add(p);
        const smash = br && idx === 0, pm = gmat(K.prism, 0.42);
        if (!smash) {
          p.add(B(1.64, 1.26, 0.01, 0, 0, 0, -0.005, { mat: gmat(K.prism, 0.12), ink: false }));
          p.add(lathe([[0, 0.055], [0.1, 0.045], [0.17, 0.02], [0.185, 0]], 0, 0, 0, 0, { mat: pm, rx: PI / 2, ink: false, seg: 20 }));
          [0.25, 0.33, 0.41, 0.5, 0.58].forEach((r) => p.add(torus(r, 0.026, 0, 0, 0, 0.01, { mat: pm, ink: false, rs: 5, ts: 40 })));
        } else {
          p.add(decal(1.64, 1.26, lensImpact(), 0, 0, -0.005));
          [[0.5, 3.6], [0.58, 2.9]].forEach(([r, arcA]) => p.add(torus(r, 0.026, 0, 0, 0, 0.01, { mat: pm, ink: false, rs: 5, ts: 30, arc: arcA, rz: 0.4 })));
        }
        p.add(B(1.69, 0.045, 0.05, K.brass, 0, 0.65, 0, smash ? { rz: 0.1 } : {}));
        p.add(B(1.69, 0.045, 0.05, K.brass, 0, -0.65, 0));
      });
      [0, 2 * PI / 3, 4 * PI / 3].forEach((a, i) => { const [x, z] = pol(0.98, a); rot.add(C(0.02, 0.02, 1.32, K.brass, x, 1.8, z, { seg: 8, rz: br && i === 2 ? 0.08 : 0 })); });
      rot.add(slab(triShape(0.99), 0.03, K.brass, 1.13, { ink: false }));
      rot.add(slab(triShape(0.99), 0.03, K.brass, 2.45, { t: 0.004 }));
      if (br) for (let i = 0; i < 5; i++) { const r0 = rng(60 + i); rot.add(lump(0.05 + r0() * 0.05, 0.02, 0.04 + r0() * 0.04, 0, -0.3 + i * 0.15, 1.13, 0.55 + r0() * 0.2, 70 + i, { mat: gmat(K.prism, 0.5), ink: false })); }
      // 버너: 연료관, 버너 컵, 증발관, 맨틀, 유리 등피
      g.add(C(0.012, 0.012, 0.56, cu, 0, 1.42, 0, { seg: 8, ink: false }));
      g.add(C(0.05, 0.04, 0.08, K.brass, 0, 1.72, 0, { seg: 14 }));
      g.add(tube(br ? [[0.03, 1.74, 0], [0.06, 1.86, 0.02], [0.02, 1.9, 0.09], [-0.03, 1.86, 0.12]] : [[0.03, 1.74, 0], [0.05, 1.96, 0], [0, 2.0, 0], [-0.05, 1.96, 0], [-0.03, 1.78, 0]], 0.006, cu, { ts: 30 }));
      if (!br) {
        g.add(C(0.025, 0.032, 0.075, 0, 0, 1.8, 0, { mat: lit ? lmat(K.mantle) : T.mat(0xd9d2c0), ink: false, seg: 12 }));
        g.add(openCyl(0.042, 0.26, gmat(K.glass, 0.25), 1.89, 0, PI * 2, 16));
        if (lit) g.add(glowBall(0.09, 0xfff6dc, 0, 1.8, 0));
      } else g.add(lump(0.05, 0.03, 0.04, 0x8a8478, 0.01, 1.775, 0.01, 81, { edges: false }));
      // 연기 갓과 연통
      g.add(lathe([[0.26, 2.48], [0.24, 2.52], [0.1, 2.66], [0.075, 2.7]], 0, 0, 0, 0, { mat: dmat(K.ironD), seg: 20, t: 0.004 }));
      g.add(C(0.07, 0.07, 1.25, K.ironD, 0, 3.325, 0, { seg: 12 }));
      // 석유 증기관(서쪽 바닥에서 기둥을 타고 오른다)
      g.add(tube([[-1.0, 0.016, 0.2], [-0.55, 0.016, 0.2], [-0.43, 0.08, 0.17], [-0.415, 0.75, 0.14], [-0.3, 0.86, 0.08]], 0.008, cu, { ts: 40, ink: false }));
      return g;
    },
  });

  R('vapour-tank', {
    name: '석유 탱크와 공기 펌프(석유 증발 백열등)', room: '3 등실(서쪽)', kind: 'floor', size: [0.48, 0.73, 0.35],
    desc: '2절 「暗黒のその火口からは、石油ガスが漏れているらしく、シューシューとかすかな音」. 쇼와 초기 유인 등대의 석유 증기 백열등(고증 추정): 석유를 공기 압력으로 버너에 밀어 올려 증발관에서 기화시켜 맨틀을 태운다. 리벳 이음 철제 탱크(지름 32cm), 세 다리 받침, 압력계 「壓力」, 손 공기 펌프(T자 손잡이), 주입구 마개, 밸브 핸들, 등명기로 가는 구리관. 놋쇠 명판 「石油」.',
    build: () => {
      const g = grp(), cu = 0x9a5f3a;
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + 0.3, [x, z] = pol(0.13, a); g.add(C(0.012, 0.014, 0.14, K.ironD, x, 0.07, z, { seg: 8 })); }
      g.add(lathe([[0, 0.12], [0.12, 0.125], [0.16, 0.16], [0.16, 0.64], [0.12, 0.69], [0, 0.7]], K.pedestal, 0, 0, 0, { seg: 24, t: 0.006 }));
      [0.25, 0.55].forEach((y) => g.add(torus(0.162, 0.006, K.ironD, 0, y, 0, { rx: PI / 2 })));
      g.add(C(0.04, 0.04, 0.03, K.brass, 0, 0.71, 0, { seg: 12 }));
      g.add(C(0.055, 0.055, 0.03, K.brass, 0.0, 0.6, 0.17, { rx: PI / 2, seg: 20 }));
      g.add(S(0.085, 0.085, tex('gauge', 128, 128, (x, w, h) => {
        x.fillStyle = '#efe8d6'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill();
        x.strokeStyle = '#2a2420'; x.lineWidth = 2; for (let i = 0; i <= 10; i++) { const a = PI * 0.75 + i / 10 * PI * 1.5; x.beginPath(); x.moveTo(64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); x.lineTo(64 + Math.cos(a) * 56, 64 + Math.sin(a) * 56); x.stroke(); }
        x.fillStyle = '#2a2420'; x.font = `bold 18px ${FM}`; x.textAlign = 'center'; x.fillText('압력', 64, 92);
        x.strokeStyle = '#8a1e14'; x.lineWidth = 3; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.cos(PI * 1.6) * 44, 64 + Math.sin(PI * 1.6) * 44); x.stroke();
      }), 0, 0.6, 0.187));
      g.add(C(0.025, 0.025, 0.46, K.ironL, 0.21, 0.37, 0.0, { seg: 10 }));
      [0.25, 0.5].forEach((y) => g.add(B(0.06, 0.02, 0.03, K.ironD, 0.18, y, 0)));
      g.add(C(0.006, 0.006, 0.12, K.ironL, 0.21, 0.66, 0, { seg: 6, ink: false }));
      g.add(C(0.012, 0.012, 0.16, K.wood, 0.21, 0.72, 0, { rz: PI / 2, seg: 8 }));
      g.add(torus(0.03, 0.005, 0x8a1e14, 0.14, 0.2, 0.12, { ry: 0.6 }));
      g.add(tube([[0.12, 0.2, 0.1], [0.22, 0.05, 0.14], [0.31, 0.012, 0.15]], 0.008, cu, { ink: false }));
      g.add(S(0.09, 0.04, signTex('oil-plate', '석유', { fs: 30, bg: '#a88a4a', fg: '#2a2214', grain: false }), -0.08, 0.42, 0.137, { ry: -0.5 }));
      return centerXZ(g);
    },
  });

  R('duty-desk', {
    name: '당직 책상', room: '3 등실(북서쪽 벽) / 6 무전실(o.bare)', kind: 'floor', size: [0.8, 0.82, 0.45],
    desc: '「ランプ室兼当直室」(2절)의 당직 자리(생김새 고증 추정). 니스 칠 소나무 책상(0.8×0.45m, 높이 0.72m), 서랍 하나, 위에 잉크병 둘과 펜, 예비 맨틀 상자 「マントル」, 기름 주전자, 그을음 닦는 헝겊. 당직일지(duty-log)를 펼쳐 둘 자리. 상태: o.bare 이면 위가 빈 책상(무전실 탁자 등).',
    build: (o = {}) => {
      const g = grp(), v = K.varnish;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(C(0.02, 0.015, 0.69, v, sx * 0.36, 0.345, sz * 0.19, { seg: 8 })));
      [-1, 1].forEach((sz) => g.add(B(0.72, 0.08, 0.02, v, 0, 0.64, sz * 0.19)));
      [-1, 1].forEach((sx) => g.add(B(0.02, 0.08, 0.36, v, sx * 0.36, 0.64, 0)));
      g.add(B(0.8, 0.03, 0.45, v, 0, 0.705, 0));
      g.add(B(0.44, 0.07, 0.012, 0x7a5232, 0, 0.64, 0.2));
      g.add(C(0.012, 0.012, 0.02, K.brass, 0, 0.64, 0.212, { rx: PI / 2, ink: false }));
      if (!o.bare) {
        g.add(B(0.16, 0.015, 0.07, 0x2a1e14, 0.27, 0.728, -0.14));
        [0.23, 0.31].forEach((x, i) => g.add(C(0.022, 0.026, 0.05, i ? 0x6a1e1a : 0x1e2a3a, x, 0.76, -0.14, { seg: 10 })));
        g.add(C(0.004, 0.004, 0.16, 0x1a1a1a, 0.18, 0.724, -0.08, { rz: PI / 2, ry: 0.4, ink: false, seg: 6 }));
        g.add(B(0.1, 0.06, 0.07, K.paperY, -0.3, 0.75, -0.13));
        g.add(S(0.09, 0.03, signTex('mantle-box', '맨틀', { fs: 28, w: 192, bg: '#e2d6b8', fg: '#7a2a1c', grain: false }), -0.3, 0.76, -0.094));
        g.add(lathe([[0, 0], [0.05, 0.005], [0.055, 0.04], [0.02, 0.07], [0.012, 0.09], [0, 0.09]], K.brassD, -0.33, 0.72, 0.1, { seg: 14 }));
        g.add(tube([[-0.29, 0.76, 0.1], [-0.24, 0.8, 0.1], [-0.21, 0.81, 0.1]], 0.004, K.brassD));
        g.add(lump(0.14, 0.02, 0.1, 0x3a3630, -0.12, 0.73, 0.14, 12, { edges: false }));
      }
      return at(g, 0.05, 0.72, 0.03);
    },
  });

  R('bentwood-chair', {
    name: '곡목 의자', room: '0 시험소 / 3 등실 / 6 무전실', kind: 'floor', size: [0.43, 0.88, 0.47],
    desc: '4절 무전실에서 東屋이 문을 닫고 담배를 피우며 가설을 말하는 자리(의자 자체는 고증 추정). 쇼와 초기 관청·연구소에 흔한 토넷식 곡목 의자: 둥근 등나무 엮음 좌판(지름 42cm, 높이 46cm), 휜 너도밤나무 다리 넷과 다리 고리, 뒷다리가 그대로 올라가 등받이 고리가 된다. 짙은 호두색 칠.',
    build: () => {
      const g = grp(), w = 0x4a3020;
      g.add(C(0.205, 0.205, 0.02, 0, 0, 0.455, 0, { mat: tmat('cane', 128, 128, (x, wd, h) => { x.fillStyle = '#b89a62'; x.fillRect(0, 0, wd, h); x.strokeStyle = 'rgba(90,64,30,.6)'; x.lineWidth = 1; for (let i = -h; i < wd; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i + h, 0); x.lineTo(i, h); x.stroke(); } }), seg: 24 }));
      g.add(torus(0.205, 0.013, w, 0, 0.455, 0, { rx: PI / 2 }));
      [[0.15, 0.13], [-0.15, 0.13]].forEach(([x, z]) => g.add(tube([[x, 0.45, z], [x * 1.08, 0.22, z * 1.1], [x * 1.15, 0, z * 1.2]], 0.014, w)));
      [-1, 1].forEach((s) => g.add(tube([[s * 0.15, 0, -0.2], [s * 0.15, 0.25, -0.16], [s * 0.15, 0.46, -0.15], [s * 0.15, 0.7, -0.19], [s * 0.13, 0.86, -0.22]], 0.014, w, { ts: 40 })));
      g.add(tube([[-0.13, 0.86, -0.22], [-0.07, 0.88, -0.235], [0, 0.885, -0.24], [0.07, 0.88, -0.235], [0.13, 0.86, -0.22]], 0.013, w, { ts: 30 }));
      g.add(tube([[-0.15, 0.62, -0.17], [0, 0.68, -0.2], [0.15, 0.62, -0.17]], 0.01, w, { ts: 20 }));
      g.add(torus(0.17, 0.008, w, 0, 0.2, -0.01, { rx: PI / 2 }));
      return at(g, 0, 0.47, 0);
    },
  });

  // ---------- 세로쓰기 장부 ----------
  function ledger(x, w, h, cols, o = {}) {
    x.fillStyle = o.bg || '#e9e1cc'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 90, '#9c8f74', 2, o.seed || 3, 0.05, 0.18);
    const cw = o.cw || 34, fs = o.fs || 20;
    if (o.grid) {
      x.strokeStyle = 'rgba(150,60,50,.5)'; x.lineWidth = 1;
      for (let i = 0; i <= Math.floor((w - 28) / cw); i++) { const cx = w - 14 - i * cw; x.beginPath(); x.moveTo(cx, 14); x.lineTo(cx, h - 14); x.stroke(); }
      x.strokeRect(14, 14, w - 28, h - 28);
    }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    cols.forEach((c, i) => {
      if (!c) return;
      const cx = w - 14 - cw / 2 - i * cw;
      (Array.isArray(c) ? c : [[c, 30]]).forEach(([s, y0, col, size, font]) => { x.fillStyle = col || '#2a2520'; x.font = `${size || fs}px ${font || FM}`; vt(x, s, cx, y0, size || fs, 1.08); });
    });
    if (o.after) o.after(x, w, h);
  }
  function openBook(pw, ph, tR, tL, cover) {
    const g = grp();
    g.add(B(pw * 2 + 0.02, 0.006, ph + 0.016, cover, 0, 0.003, 0, { t: 0.002 }));
    [[1, tR], [-1, tL]].forEach(([s, t]) => {
      g.add(B(pw, 0.012, ph, K.paper, s * (pw / 2 + 0.002), 0.012, 0, { t: 0.0015 }));
      g.add(S(pw - 0.006, ph - 0.006, t, s * (pw / 2 + 0.002), 0.0185, 0, { rx: -PI / 2 }));
    });
    g.add(B(0.006, 0.014, ph, 0x8a8070, 0, 0.012, 0, { ink: false }));
    return g;
  }
  const L4 = (s, y, col, size) => [s, y, col, size];

  R('duty-log', {
    name: '등대 당직일지', room: '3 등실(당직 책상 위)', kind: 'hand', size: [0.42, 0.02, 0.3],
    desc: '게임 창작 장치(원작에는 일지가 나오지 않는다. 내용은 원작 사실에 맞췄다). 검은 천 표지 장부를 펼친 상태, 세로쓰기 펜글씨. 오른쪽 면(전날): 「六月十九日　天候　濃霧」 「點燈　午後七時十分」 「分銅捲揚　午後三時」 「霧笛吹鳴　午後八時ヨリ」 「燈質異狀ナシ」, 붉은 글씨 「本省ヨリ燈質ニ關シ嚴重注意アリ」(1절의 본성 경고). 왼쪽 면(사건 당일): 「六月二十日　濃霧　北東ノ風」 「分銅捲揚　午後三時」(3절 三田村 「昨日の午後です」와 맞춤), 「點燈　午後七時十二分」 「當直　友田」 「十時　燈質異狀ナシ」 다음이 빈칸, 펜이 미끄러진 줄과 잉크 번짐. 날짜는 게임 설정.',
    build: () => {
      const tR = tex('log-R', 360, 500, (x, w, h) => ledger(x, w, h, [
        [L4('등대 당직일지', 34, '#1d1a16', 24)],
        [L4('시오마키 등대', 34, '#2a2520', 18)],
        [L4('6월 19일 날씨 짙은 안개', 30)],
        [L4('점등 오후 7시 10분', 30)],
        [L4('추 감아올림 오후 3시 가자마', 30)],
        [L4('안개 경적 오후 8시부터', 30)],
        [L4('등질 이상 없음', 30)],
        [L4('체신성에서 등질에 관해 엄중 주의 있음', 30, '#8a2a1e', 17)],
      ], { grid: true, cw: 40, fs: 18, seed: 41 }));
      const tL = tex('log-L', 360, 500, (x, w, h) => ledger(x, w, h, [
        [L4('6월 20일 짙은 안개 북동풍', 30)],
        [L4('추 감아올림 오후 3시 가자마', 30)],
        [L4('점등 오후 7시 12분', 30)],
        [L4('안개 경적 오후 8시 30분부터', 30)],
        [L4('당직 도모다', 30)],
        [L4('10시 등질 이상 없음', 30)],
        [L4('12시', 30)],
      ], { grid: true, cw: 40, fs: 18, seed: 42, after: (x) => {
        x.strokeStyle = 'rgba(30,25,40,.7)'; x.lineWidth = 2; x.beginPath(); x.moveTo(94, 96); x.bezierCurveTo(90, 160, 104, 230, 84, 300); x.stroke();
        x.fillStyle = 'rgba(30,30,60,.45)'; x.beginPath(); x.ellipse(86, 310, 14, 9, 0.4, 0, 7); x.fill();
      } }));
      const g = openBook(0.2, 0.29, tR, tL, 0x1e1e22);
      g.add(C(0.004, 0.004, 0.15, 0x1a1a1a, -0.1, 0.022, 0.06, { rz: PI / 2, ry: 0.5, ink: false, seg: 6 }));
      return g;
    },
  });

  // ---------- 현장 단서 ----------
  function shardsGeo(n, w, d, seed, smin, smax) {   // 깨진 유리 조각: 삼각형 여러 장을 한 지오메트리로
    const r = rng(seed), pos = [];
    for (let i = 0; i < n; i++) {
      const cx = (r() - 0.5) * w, cz = (r() - 0.5) * d, s = smin + r() * (smax - smin), a = r() * PI * 2, y = 0.002 + r() * 0.003;
      for (let k = 0; k < 3; k++) { const aa = a + k * 2.1 + (r() - 0.5) * 0.8, rr = s * (0.5 + r() * 0.6); pos.push(cx + Math.cos(aa) * rr, y + (k === 1 ? r() * 0.008 : 0), cz + Math.sin(aa) * rr); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
  }
  const stainTex = (key, col, n, seed, sheen) => tex(key, 256, 256, (x, w, h) => {   // 투명 바탕 얼룩
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = 0.35 + r() * 0.45; x.beginPath(); x.ellipse(w / 2 + (r() - 0.5) * w * 0.7, h / 2 + (r() - 0.5) * h * 0.7, 6 + r() * 38, 4 + r() * 26, r() * 3, 0, 7); x.fill(); }
    x.globalAlpha = 1;
    if (sheen) { x.strokeStyle = 'rgba(230,226,200,.35)'; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(w / 2 + (r() - 0.5) * w * 0.5, h / 2 + (r() - 0.5) * h * 0.5, 4 + r() * 10, 3.6, 5.2); x.stroke(); } }
  });
  R('glass-shards', {
    name: '깨진 유리 조각과 바닥 얼룩', room: '3 등실(바다 쪽 바닥)', kind: 'floor', size: [1.4, 0.03, 0.9],
    desc: '2절 「点々としておびただしいガラスのかけや血海のほかに、なんとなくぬらぬらした穢らしい色の液体が、ところかまわずベタベタと」. 리놀륨 위에 흩어진 창유리 조각(얇고 푸르스름함)과 렌즈 프리즘 덩어리(두껍다), 끈적하고 탁한 누런 잿빛 액체 자국(번들거림), 짙은 핏자국 몇 군데(시신은 만들지 않는다 — 설계서 참조). 액체는 5절에서 양수로 다시 읽힌다. 냄새 「生臭いような臭気」는 엔진 텍스트. 상태: o.stains === false 이면 유리만.',
    build: (o = {}) => {
      const g=grp(),r=rng(19);
      // Transparent groups need an explicit order. A free camera otherwise
      // reverses the dark stain and the film on the pane when it orbits.
      const layer=(m,n)=>{m.renderOrder=n;m.castShadow=false;g.add(m);};
      if(o.stains!==false){
        layer(decal(.64,.42,stainTex('dry-below','#521813',24,7),.115,.0016,.035,{rx:-PI/2}),1);
        layer(decal(.27,.17,stainTex('dry-specks','#491b19',12,9),-.32,.002,-.12,{rx:-PI/2}),1);
      }
      const mat=MC.shard||(MC.shard=T.mat(K.glass,{transparent:true,opacity:.58,side:THREE.DoubleSide,depthWrite:false}));
      layer(M(shardsGeo(56,1.30,.78,11,.012,.05),0,0,.001,0,{mat,ink:false}),2);
      for(let i=0;i<6;i++){
        const z=(i%2?1:-1)*(.19+r()*.14);
        layer(lump(.03+r()*.05,.012+r()*.02,.025+r()*.04,0,(r()-.5)*1.2,.012,z,120+i,{mat:gmat(K.prism,.56),ink:false}),2);
      }
      // A single broad shard crosses the stain. Broken edges and highlights
      // stop at its outline. Only the upper liquid covers the fracture.
      const shard=tex('flat-shard',512,320,(x,w,h)=>{
        const edge=new Path2D('M 30 185 L 128 41 L 261 58 L 492 14 L 394 244 L 309 222 L 205 301Z');
        const glass=x.createLinearGradient(52,75,452,227);
        glass.addColorStop(0,'rgba(145,197,204,.6)');glass.addColorStop(.49,'rgba(173,214,223,.26)');
        glass.addColorStop(.55,'rgba(222,248,255,.47)');glass.addColorStop(1,'rgba(97,161,178,.42)');
        x.fillStyle=glass;x.fill(edge);x.strokeStyle='#436673';x.lineWidth=7;x.stroke(edge);
        x.clip(edge);x.strokeStyle='#e1f2f5';x.lineWidth=6;x.stroke(edge);
        x.strokeStyle='rgba(237,255,254,.7)';x.lineWidth=2.7;
        x.stroke(new Path2D('M 260 58 L 252 103 L 223 144 L 225 194 M 252 103 L 307 136 M 52 185 L 201 281'));
      });
      layer(decal(.54,.33,shard,.045,.009,.016,{rx:-PI/2}),3);
      if(o.stains!==false){
        const film=tex('upper-film',384,256,(x,w,h)=>{
          const shape=new Path2D('M 24 139 Q 60 62 128 112 T 209 93 C 224 22 351 71 322 116 Q 290 119 257 164 T 165 160 Q 127 151 87 174 Q 35 191 24 139Z');
          const smear=x.createLinearGradient(48,70,68,167);
          smear.addColorStop(0,'rgba(167,156,116,.86)');smear.addColorStop(.51,'rgba(151,136,81,.55)');
          smear.addColorStop(1,'rgba(133,119,83,.96)');
          x.fillStyle=smear;x.fill(shape);x.strokeStyle='rgba(90,79,51,.75)';x.lineWidth=2.5;x.stroke(shape);
          x.strokeStyle='rgba(255,236,172,.88)';x.lineWidth=4;
          x.stroke(new Path2D('M 40 130 Q 61 94 108 111 M 223 89 Q 240 63 281 77 M 202 173 Q 229 184 246 159'));
          for(let i=0;i<20;i++){
            const cx=12+r()*350,cy=18+r()*210;
            x.beginPath();x.ellipse(cx,cy,2+7*r(),2+4*r(),r(),0,7);x.fill();
          }
        });
        // Keep the liquid off Mitamura's shoes at the edge of the landing.
        layer(decal(.395,.246,film,-.018,.011,-.048,{rx:-PI/2}),4);
        layer(decal(.18,.15,stainTex('film-drops','#8c7e53',13,6,true),.39,.007,-.21,{rx:-PI/2}),4);
      }
      return g;
    },
  });

  R('hand-axe', {
    name: '피 묻은 무딘 손도끼', room: '3 등실(어두운 구석)', kind: 'hand', size: [0.44, 0.035, 0.14],
    desc: '3절 「一丁のなまくらな手斧を、室内のうす暗い片隅から拾い上げた。しかもそのにぶい刃先には、なんと赤黒い血がこびりついていた」. 등대 잡일용 손도끼(머리 길이 14cm, 날 폭 14cm, 떡갈나무 자루 38cm, 고증 치수): 날이 이가 빠져 무디고, 날끝에 검붉게 굳은 피, 자루 눈에 쐐기, 손때 탄 자루 끝. 友田의 오른쪽 귀 위 치명상을 낸 진짜 흉기이자 윈치 로프를 끊은 날붙이(4절 가설). 바닥에 옆으로 눕힌 상태.',
    build: () => {
      const g = grp(), st = 0x5a5c5e;
      const s = new THREE.Shape();
      s.moveTo(0.31, 0.03); s.lineTo(0.365, 0.03); s.lineTo(0.37, -0.02); s.lineTo(0.4, -0.095);
      // Two chips, 30 mm apart, match the two fibres on the severed end.
      s.quadraticCurveTo(.383,-.102,.351,-.107);s.lineTo(.347,-.098);s.lineTo(.342,-.108);
      s.lineTo(.321,-.109);s.lineTo(.317,-.101);s.lineTo(.312,-.109);
      s.quadraticCurveTo(.28,-.108,.26,-.1);s.lineTo(.30,-.02);s.closePath();
      g.add(ext(s, 0.03, st, 0, 0.002, 0, { rx: -PI / 2, t: 0.003 }));
      g.add(C(0.0145, 0.0135, 0.38, K.oak, 0.15, 0.016, -0.005, { rz: PI / 2, seg: 10, t: 0.003 }));
      g.add(C(0.016, 0.016, 0.03, 0x6a5232, -0.035, 0.016, -0.005, { rz: PI / 2, seg: 10, t: 0.003 }));
      g.add(B(0.012, 0.004, 0.03, 0x3a2a1a, 0.338, 0.0335, 0.0, { ink: false }));
      const blade=tex('axe-edge',560,180,(x)=>{
        x.scale(4000,4000);x.translate(-.26,-.065);
        const path=new Path2D('M .26 .100 Q .28 .108 .312 .109 L .317 .101 L .321 .109 L .342 .108 L .347 .098 L .351 .107 Q .383 .102 .400 .095 L .390 .071 L .272 .077 Z');
        x.clip(path);x.fillStyle='#969592';x.fill(path);
        x.lineWidth=.003;x.strokeStyle='#d5d0bc';x.stroke(path);
        const r=rng(88);x.fillStyle='rgba(72,19,12,.82)';
        for(let i=0;i<58;i++){x.beginPath();x.ellipse(.27+r()*.115,.089+r()*.025,.001+r()*.006,.001+r()*.004,r(),0,7);x.fill();}
        for(const u of [.317,.347]){
          x.beginPath();x.moveTo(u-.005,.110);x.lineTo(u,.098);x.lineTo(u+.005,.110);
          x.strokeStyle='#261d18';x.lineWidth=.002;x.stroke();
        }
      });
      g.add(decal(.14,.045,blade,.33,.0326,.0875,{rx:-PI/2}));
      return centerXZ(g);
    },
  });

  R('cut-rope', {
    name: '끊긴 추 로프(윈치 쪽 끝)', room: '3 등실(선회기 옆)', kind: 'hand', size: [0.74, 0.02, 0.18],
    desc: '2절 「…につるしているはずのロープは、もろくも叩き切られていた」. 선회기 윈치에 감겨 추를 매달던 타르 먹인 麻 로프(지름 18mm, 고증 추정) 가운데 드럼에 남은 쪽을 70cm 풀어낸 것(나머지는 추와 함께 원통 바닥으로 떨어졌다). 끝이 비스듬히 내리친 단면: 세 가닥이 벌어지고 섬유가 뭉개졌으며 날이 두 번 들어간 홈이 있다(무딘 날로 여러 번 쳤다). 드럼 쪽 끝은 실로 감친 자리(ウィッピング). 손도끼와 짝 맞추는 단서.',
    build: () => {
      const g = grp();
      g.add(tube([[-0.33, 0.012, -0.06], [-0.15, 0.012, 0.05], [0.05, 0.012, -0.03], [0.22, 0.012, 0.06], [0.3, 0.012, 0.04]], 0.009, K.tar, { ts: 50 }));
      g.add(C(0.0105, 0.0105, 0.03, 0xd8cfb0, -0.335, 0.012, -0.06, { rz: PI / 2, ry: 0.5, seg: 10, ink: false }));
      [[-1, 0.02], [0, 0], [1, -0.02]].forEach(([d, dz]) => g.add(tube([[0.3, 0.012, 0.04], [0.33, 0.013 + d * 0.004, 0.045 + dz], [0.36, 0.01, 0.05 + dz * 2.5]], 0.004, 0x5a4632, { ts: 10 })));
      for (let i = 0; i < 6; i++) g.add(tube([[0.35, 0.01, 0.05], [0.37 + (i % 3) * 0.006, 0.008, 0.03 + i * 0.008]], 0.0012, 0x8a7656, { ink: false }));
      // Two raised ridges at the same spacing as the axe. The frayed
      // strands splay apart at the very end, rather than at the winch.
      for(const sign of [-1,1]){
        g.add(tube([[.315,.014,.042+sign*.009],[.325,.017,.046+sign*.015],[.342,.014,.05+sign*.015]],
          .0024,0xd0aa74,{ts:6,rs:6,ink:false}));
      }
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 바위·밧줄·끈 — 두레박 장치의 단서
  // ======================================================================
  const rockMat = (key, o = {}) => MC['rk' + key] || (MC['rk' + key] = (() => {   // 젖은 안산암: 짙은 바탕, 밝은 결정 알갱이, 소금기 줄; o.barn = 아래쪽 따개비 띠
    const t = tex('rock-' + key, 512, 512, (x, w, h) => {
      x.fillStyle = o.wet === false ? '#5d5b57' : '#3a3b3a'; x.fillRect(0, 0, w, h);
      speck(x, w, h, 900, '#7a7872', 1.5, key.length * 7, 0.15, 0.5);
      speck(x, w, h, 260, '#1c1d1d', 3, key.length * 3, 0.2, 0.5);
      streaks(x, w, h, 50, '#c9c6bc', key.length + 5, 0.06, 0.2);
      if (o.barn) {   // 만조선 아래: 따개비와 해초
        const r = rng(91); x.fillStyle = '#cfc8b8';
        for (let i = 0; i < 500; i++) { const px = r() * w, py = h * (0.55 + r() * 0.45); x.globalAlpha = 0.6; x.beginPath(); x.arc(px, py, 2 + r() * 3, 0, 7); x.fill(); x.fillStyle = '#4a4438'; x.beginPath(); x.arc(px, py, 1, 0, 7); x.fill(); x.fillStyle = '#cfc8b8'; }
        x.globalAlpha = 0.5; x.fillStyle = '#3d4a2a'; for (let i = 0; i < 60; i++) x.fillRect(r() * w, h * (0.8 + r() * 0.2), 3 + r() * 10, 2 + r() * 14);
        x.globalAlpha = 1;
      }
    });
    return T.mat(0xffffff, { map: t });
  })());

  R('rock-fragment', {
    name: '날아든 바위 조각', room: '3 등실(선회기 옆)', kind: 'floor', size: [0.76, 0.4, 0.5],
    desc: '2절 「ひどく湿りをおびた巨大な岩片」, 三田村 「四、五十貫はありますね」, 3절 東屋 「フジツボやアマガイのような岩礁生物が、少しもついていない」. 탑 밑 물보라 바위에서 떨어져 나온 안산암 조각(0.62×0.4×0.5m, 약 155kg ≈ 41貫, 고증 치수). 물보라에 젖어 짙고, 모서리에 새로 깨진 밝은 면, 따개비·アマガイ는 하나도 없다(만조선 위 → 물보라 지대 출신). 시신은 만들지 않으므로 바위는 선회기 옆 바닥에 「내려놓은」 상태로 둔다(설계서). 상태: o.roped = 4절 가설 재현 — 굵은 밧줄로 두 번 감아 묶은 상태, o.dry = 말라서 밝은 회색.',
    build: (o = {}) => {
      const g = grp(), m = rockMat(o.dry ? 'dry' : 'wet', { wet: !o.dry });
      g.add(lump(0.62, 0.4, 0.5, 0, 0, 0.2, 0, 17, { mat: m, detail: 1, amp: 0.3, edges: true }));
      g.add(lump(0.2, 0.14, 0.12, K.rockHi, 0.2, 0.3, 0.17, 18, { amp: 0.2 }));
      g.add(lump(0.07, 0.04, 0.06, 0, 0.36, 0.02, 0.2, 19, { mat: m }));
      g.add(lump(0.05, 0.03, 0.05, 0, -0.34, 0.015, -0.18, 20, { mat: m }));
      if (o.roped) {
        [-0.08, 0.08].forEach((x) => g.add(torus(0.2, 0.012, K.manilaW, x, 0.213, 0, { ry: PI / 2, rs: 6, ts: 24 })));
        g.add(lump(0.06, 0.05, 0.06, K.manilaW, 0, 0.41, 0.0, 21, { edges: false }));
        g.add(tube([[0, 0.42, 0], [0.02, 0.6, 0.02], [0.03, 0.8, 0.0]], 0.012, K.manilaW));
      }
      return g;
    },
  });

  R('barnacle-rock', {
    name: '따개비·갈고둥 붙은 바위(비교용)', room: '4 물보라 바위(물가)', kind: 'hand', size: [0.26, 0.17, 0.2],
    desc: '3절 東屋 「この辺の海岸にはいくらでもいるフジツボやアマガイのような岩礁生物」. 만조선 아래 물가에서 주운 머리만 한 바위(게임 비교 장치: 원작에서는 東屋의 지식으로만 나온다). 흰 따개비(フジツボ) 열 개, 검은 올리브색 고둥 アマガイ 둘, 갈색 해초 가닥. 등실의 바위 조각(rock-fragment)과 나란히 보면 출처의 차이가 드러난다.',
    build: () => {
      const g = grp(), m = rockMat('wet');
      g.add(lump(0.26, 0.15, 0.2, 0, 0, 0.075, 0, 23, { mat: m, detail: 1, amp: 0.28 }));
      const r = rng(24), surf = (x, z) => 0.075 + 0.07 * Math.sqrt(Math.max(0, 1 - (x / 0.13) ** 2 - (z / 0.1) ** 2));
      for (let i = 0; i < 10; i++) {
        const x = (r() - 0.5) * 0.17, z = (r() - 0.5) * 0.13, s = 0.7 + r() * 0.6;
        g.add(lathe([[0.013 * s, 0], [0.011 * s, 0.006 * s], [0.006 * s, 0.011 * s], [0.004 * s, 0.011 * s], [0.003 * s, 0.008 * s], [0, 0.008 * s]], K.barn, x, surf(x, z) - 0.003, z, { seg: 6, t: 0.0015 }));
      }
      [[0.05, -0.03], [-0.06, 0.04]].forEach(([x, z]) => { const sh = lathe([[0.011, 0], [0.011, 0.002], [0.008, 0.006], [0, 0.008]], K.amagai, x, surf(x, z) - 0.002, z, { seg: 12, t: 0.0015 }); g.add(sh); });
      [[0.1, 0.05, 0.4], [-0.09, -0.06, 1.8]].forEach(([x, z, ry]) => g.add(B(0.07, 0.003, 0.016, K.weed, x, 0.03, z, { ry, rz: 0.6, ink: false })));
      return g;
    },
  });

  R('spray-rock', {
    name: '탑 밑동의 물보라 바위(높은 바위)', room: '4 물보라 바위', kind: 'floor', size: [5.4, 5.5, 5.1],
    desc: '3절 「塔の根元の一番烈しい波打ち際の一段高くそびえた岩」 「岩の裂け目をクネクネと伝わって、一本の太い綱が、波打ち際から海の中へ」, 4절 「塔の根元よりは五、六メートルも高い岩」. 탑 밑동 바다 쪽 물가에서 솟은 안산암 덩어리(밑 5.4×4.4m, 꼭대기 5.5m — 데키에서 약 24.5m 아래). 꼭대기는 비교적 평평한 턱(3.0×2.4m)에 갈라진 틈(裂け目)이 바다 쪽으로 나 있고, 아래 1.2m는 만조선 아래라 따개비와 해초가 덮였다 — 위쪽은 젖었을 뿐 생물이 없다(3절 추리의 근거). 육지 쪽(−z)에 디딜 만한 바위 턱 셋. ' +
      '상태: o.rope(기본 켜짐) = 꼭대기 틈에서 바다 쪽 벽을 타고 물속으로 들어간 굵은 밧줄(화자가 끌어올리기 전). o.rope === false 이면 끌어올린 뒤.',
    build: (o = {}) => {
      const g = grp(), m = rockMat('spray'), mb = rockMat('tidal', { barn: true });
      g.add(lump(5.4, 1.4, 4.4, 0, 0, 0.7, 0, 31, { mat: mb, detail: 1, amp: 0.22, edges: true }));
      g.add(lump(4.8, 4.6, 4.0, 0, -0.1, 3.0, -0.1, 32, { mat: m, detail: 2, amp: 0.26, edges: true }));
      g.add(lump(3.0, 0.6, 2.4, 0, 0.0, 5.2, 0.2, 33, { mat: m, detail: 1, amp: 0.2, edges: true }));
      [[-1.3, 0.9, -2.15, 1.2], [-0.9, 2.0, -2.05, 1.0], [-0.5, 3.1, -1.95, 0.9], [-0.2, 4.2, -1.75, 0.8]].forEach(([x, y, z, s], i) => g.add(lump(s, 0.5, 0.6, 0, x, y, z, 40 + i, { mat: m, edges: true })));
      g.add(B(0.14, 0.04, 1.4, 0x141515, 0.55, 5.5, 0.75, { ry: 0.2, ink: false }));   // 꼭대기의 갈라진 틈
      for (let i = 0; i < 6; i++) g.add(B(0.4, 0.02, 0.12, K.weed, -2.2 + i * 0.8, 0.25 + (i % 2) * 0.3, 2.21, { rz: 0.3 * (i % 3 - 1), ink: false }));
      if (o.rope !== false) g.add(tube([[0.3, 5.48, 0.2], [0.5, 5.48, 0.7], [0.65, 5.42, 1.35], [0.85, 5.1, 2.05], [1.0, 4.2, 2.25], [1.05, 2.6, 2.32], [1.2, 1.4, 2.4], [1.35, 0.6, 2.5], [1.5, 0.05, 2.55]], 0.012, K.manilaW, { ts: 120 }));
      return g;
    },
  });

  R('rock-shards', {
    name: '물보라에 젖은 바위 조각들', room: '4 물보라 바위(꼭대기)', kind: 'floor', size: [1.65, 0.3, 1.44],
    desc: '3절 「おなじような岩片が飛沫にぬれていくつも転がっているのを、ほとんど手さぐりで発見した」. 물보라 바위 꼭대기(y 5.5m)에 놓는 같은 종류의 안산암 조각 다섯과 부스러기들 — 등실의 바위와 같은 결, 같은 젖음, 생물 없음. 하나는 밑이 갓 떨어져 나간 밝은 자리(이웃 조각이 없어진 흔적, 게임 연출).',
    build: () => {
      const g = grp(), m = rockMat('spray'), r = rng(51);
      [[0.45, 0.3, 0.38, -0.55, -0.3], [0.36, 0.22, 0.3, 0.4, -0.45], [0.3, 0.2, 0.26, 0.6, 0.3], [0.26, 0.15, 0.2, -0.2, 0.5], [0.2, 0.12, 0.18, -0.8, 0.45]].forEach(([sx, sy, sz, x, z], i) => g.add(lump(sx, sy, sz, 0, x, sy / 2, z, 52 + i, { mat: m, detail: 1, amp: 0.3 })));
      for (let i = 0; i < 9; i++) { const s = 0.04 + r() * 0.06; g.add(lump(s * 1.3, s * 0.7, s, 0, (r() - 0.5) * 1.9, s * 0.35, (r() - 0.5) * 1.5, 60 + i, { mat: m })); }
      g.add(C(0.2, 0.22, 0.004, 0x6b6a66, 0.05, 0.002, 0.0, { ink: false, seg: 10 }));
      return g;
    },
  });

  R('shore-boulders', {
    name: '바위 해안의 큰 돌무더기', room: '1 浜道 / 4 물보라 바위', kind: 'floor', size: [3.05, 1.2, 2.03],
    desc: '1절 「海中に半浬ほども突き出した岩鼻」, 3절 「磯波の飛沫」. 곶의 바위 해안과 해변길 가에 놓는 둥근 안산암 덩어리 넷(지름 0.6~1.4m), 아래쪽은 따개비와 해초, 위는 소금기 줄(고증 추정). 바다 쪽 가장자리와 浜道 경계에 쓴다.',
    build: () => {
      const g = grp(), mb = rockMat('tidal', { barn: true });
      [[1.4, 1.2, 1.2, -0.8, -0.3], [1.0, 0.8, 0.9, 0.45, 0.4], [0.7, 0.55, 0.6, 1.2, -0.5], [0.6, 0.4, 0.55, -0.2, 0.85]].forEach(([sx, sy, sz, x, z], i) => g.add(lump(sx, sy, sz, 0, x, sy / 2, z, 70 + i, { mat: mb, detail: 1, amp: 0.25, edges: true })));
      return centerXZ(g);
    },
  });

  R('rope-and-cord', {
    name: '굵은 밧줄과 꼬아 이은 가는 끈', room: '4 물보라 바위 → 5 창고(측정)', kind: 'hand', size: [1.22, 0.12, 0.56],
    desc: '3절 「一本の太い綱」 「その先端がきたかと思うと、妙なことに、そこにはまた別の、今度はずっと細い紐の先がしっかり撚りつけてある」, 三田村 「倉庫にいくらも入れてあるやつです」 「綱も紐も、両方とも二十六メートルずつあります」. 등대 창고의 마닐라 밧줄(지름 24mm, 26m)을 사려 놓은 고리와, 그 끝 가닥 사이에 꼬아 넣어 단단히 이은 麻 끈(지름 6mm, 26m)의 작은 고리. 바닷물에 젖어 짙고 해초 부스러기가 붙었다(치수 고증 추정). 상태: o.dry 이면 창고에 있을 때의 밝은 색.',
    build: (o = {}) => {
      const g = grp(), rc = o.dry ? K.manila : K.manilaW, cc = o.dry ? K.cord : K.cordW;
      [0.27, 0.25, 0.23, 0.26, 0.24].forEach((r, k) => g.add(torus(r, 0.012, rc, -0.18 + (k % 2) * 0.02, 0.012 + k * 0.021, (k % 3) * 0.015, { rx: PI / 2, rs: 6, ts: 36 })));
      g.add(tube([[0.06, 0.1, 0.0], [0.15, 0.05, 0.08], [0.22, 0.012, 0.14], [0.3, 0.012, 0.16]], 0.012, rc, { ts: 24 }));
      [0, 1, 2].forEach((k) => g.add(torus(0.016, 0.0035, cc, 0.31 + k * 0.022, 0.012, 0.16, { ry: PI / 2, rs: 4, ts: 12 })));   // 끈을 꼬아 넣은 이음
      g.add(tube([[0.37, 0.012, 0.16], [0.42, 0.006, 0.14], [0.47, 0.004, 0.12]], 0.003, cc));
      [0.15, 0.14, 0.13, 0.145, 0.135, 0.14].forEach((r, k) => g.add(torus(r, 0.003, cc, 0.6 + (k % 2) * 0.01, 0.004 + k * 0.006, 0.08 + (k % 3) * 0.008, { rx: PI / 2, rs: 4, ts: 30 })));
      if (!o.dry) [[-0.1, 0.11, 0.15], [0.2, 0.03, 0.12]].forEach(([x, y, z], i) => g.add(B(0.05, 0.003, 0.012, K.weed, x, y, z, { ry: i * 1.3, ink: false })));
      return centerXZ(g);
    },
  });

  R('katawana-knot', {
    name: '풀매듭 견본', room: '7 데키 / 6 무전실(가설 설명)', kind: 'hand', size: [0.5, 0.3, 0.16],
    desc: '4절 東屋 「かたわな結びというかひっとき結びというか、とにかくそれで縛りつけ、そのちょっと引っ張ると解けるひっとき結びの短い一端へ、この細紐を」, 「デッキの手すりへおなじように綱をひっとき結びにして」. 데키 난간 토막(쇠파이프 지름 36mm, 기둥 둘)에 굵은 밧줄을 두 번 감아 풀매듭으로 맨 견본: 감은 고리 둘, 매듭, 짧은 끝으로 만든 고리(이것을 당기면 풀린다), 고리 끝에 꼰 가는 끈, 아래로 늘어지는 긴 끝. 추의 손잡이에도 같은 매듭이 쓰였다(가설). 게임에서 플레이어가 직접 매고 끈을 당겨 푸는 장치.',
    build: () => {
      const g = grp();
      g.add(C(0.018, 0.018, 0.5, K.ironD, 0, 0.26, 0, { rz: PI / 2, seg: 12 }));
      [-0.22, 0.22].forEach((x) => g.add(B(0.03, 0.26, 0.03, K.ironD, x, 0.13, 0)));
      const e = slipKnot(g, -0.03, 0.26, 0, { scale: 0.65 });
      g.add(tube([[0.0, 0.245, 0.01], [0.02, 0.15, 0.05], [0.03, 0.05, 0.08], [0.06, 0.012, 0.11]], 0.012, K.manila, { ts: 30 }));
      g.add(tube([e, [e[0] + 0.03, 0.08, e[2] + 0.04], [e[0] + 0.08, 0.003, e[2] + 0.06]], 0.003, K.cord));
      return centerXZ(g);
    },
  });

  R('tape-measure', {
    name: '미타무라의 가죽 줄자', room: '5 창고 앞', kind: 'hand', size: [0.5, 0.04, 0.13],
    desc: '3절 「三田村技手は、手もとの巻尺ではかり始めた」. 쇼와 초기 측량용 가죽 케이스 천 줄자(30m, 고증 추정): 지름 13cm 갈색 가죽 원반 케이스, 놋쇠 테와 접는 감개 손잡이, 표지 「巻尺　三十米」, 끌어낸 누런 아마포 줄(폭 16mm)에 10cm 눈금과 붉은 미터 숫자, 끝의 놋쇠 고리.',
    build: () => {
      const g = grp();
      g.add(C(0.065, 0.065, 0.034, 0x5a3a22, -0.18, 0.017, 0, { seg: 28 }));
      g.add(torus(0.065, 0.004, K.brass, -0.18, 0.034, 0, { rx: PI / 2 }));
      g.add(S(0.1, 0.1, tex('tape-face', 128, 128, (x, w, h) => {
        x.fillStyle = '#5a3a22'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a88a4a'; x.lineWidth = 3; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.stroke();
        x.fillStyle = '#e8d9b0'; x.textAlign = 'center'; x.font = `bold 26px ${FM}`; x.fillText('줄자', 64, 56); x.font = `18px ${FM}`; x.fillText('30 m', 64, 86);
      }), -0.18, 0.0345, 0, { rx: -PI / 2 }));
      g.add(B(0.006, 0.006, 0.05, K.brass, -0.18, 0.04, 0.0, { ink: false }));
      g.add(C(0.006, 0.006, 0.02, K.brass, -0.18, 0.045, 0.025, { seg: 8, ink: false }));
      g.add(B(0.33, 0.0015, 0.016, 0, 0.065, 0.001, 0.02, { mat: tmat('tape-strip', 512, 32, (x, w, h) => {
        x.fillStyle = '#d9c88e'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1a1a';
        for (let i = 0; i < 100; i++) x.fillRect(i * w / 100, 0, 1, i % 10 ? 8 : 16);
        x.fillStyle = '#9a1e14'; x.font = 'bold 14px serif'; for (let i = 1; i < 4; i++) x.fillText(String(i), i * w / 3.3, 28);
      }), t: 0.001 }));
      g.add(torus(0.012, 0.0025, K.brass, 0.245, 0.003, 0.02, { rx: PI / 2 }));
      return centerXZ(g);
    },
  });

  R('wire-bundle', {
    name: '안테나용 철사 묶음과 애자', room: '5 창고 앞 / 7 데키(수리)', kind: 'hand', size: [0.58, 0.06, 0.52],
    desc: '3절 「倉庫の前で三田村技手が、針金の束を引っ張り出して」, 4절 아연 도금 철사로 끊긴 안테나를 다시 잇는 공사. 지름 3.2mm 아연 철선 사리(지름 46cm, 고증 추정), 철사 끈 세 군데, 풀린 끝, 옆에 갈색 유약 사기 애자(碍子) 둘.',
    build: () => {
      const g = grp(), wc = 0x9a9d9a;
      for (let k = 0; k < 8; k++) g.add(torus(0.22 + (k % 3) * 0.006, 0.0025, wc, (k % 2) * 0.006, 0.004 + k * 0.004, (k % 3) * 0.004, { rx: PI / 2, rs: 4, ts: 40, ink: false }));
      [0, 2.1, 4.2].forEach((a) => g.add(torus(0.012, 0.0018, 0x6a6d6a, Math.cos(a) * 0.222, 0.018, Math.sin(a) * 0.222, { ry: -a, rs: 4, ts: 10, ink: false })));
      g.add(tube([[0.22, 0.03, 0.0], [0.27, 0.03, 0.05], [0.3, 0.01, 0.12]], 0.0025, wc, { ink: false }));
      [[0.12, 0.2], [0.2, 0.17]].forEach(([x, z], i) => g.add(lathe([[0, -0.04], [0.022, -0.03], [0.028, 0], [0.022, 0.03], [0, 0.04]], 0x8a5a3a, x, 0.028, z, { rz: PI / 2, ry: i * 0.8, seg: 14 })));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 손에 드는 단서: 촛대, 성냥, 시계, 등대표, 두레박 모형, 윗도리
  // ======================================================================
  R('hand-candle', {
    name: '가자마의 손촛대와 양초', room: '2 계단실 / 3 등실', kind: 'hand', size: [0.24, 0.21, 0.15],
    desc: '2절 「風間老看守は、手燭の蝋燭に火をつけようとするのだが、手がふるえて火が消えるので」, 「危なげな蝋燭の火がジジッと焦立つ」. 탑 안의 유일한 불빛. 놋쇠 접시(지름 14cm)에 받침굽, 고리 달린 납작한 손잡이, 초꽂이 통, 반쯤 탄 흰 양초(지름 2.2cm)와 흘러내린 촛농. 상태: o.lit(기본 켜짐; false면 꺼진 심지), o.short(많이 타서 짧아진 초).',
    build: (o = {}) => {
      const g = grp(), lit = o.lit !== false, ch = o.short ? 0.07 : 0.14;
      g.add(lathe([[0, 0], [0.035, 0], [0.04, 0.008], [0.03, 0.014], [0.068, 0.02], [0.072, 0.03], [0.066, 0.03], [0.03, 0.022], [0, 0.022]], K.brass, 0, 0, 0, { seg: 24, t: 0.002 }));
      g.add(B(0.1, 0.004, 0.022, K.brass, 0.115, 0.026, 0, { t: 0.0015 }));
      g.add(torus(0.016, 0.0035, K.brass, 0.175, 0.026, 0, { rx: PI / 2 }));
      g.add(C(0.016, 0.018, 0.03, K.brassD, 0, 0.037, 0, { seg: 14 }));
      g.add(C(0.011, 0.011, ch, K.wax, 0, 0.052 + ch / 2, 0, { seg: 14, t: 0.002 }));
      [[0.01, 0.3], [-0.008, 2.4]].forEach(([dx, a]) => g.add(lump(0.008, 0.03, 0.006, K.wax, Math.cos(a) * 0.011, 0.052 + ch - 0.02, Math.sin(a) * 0.011 + dx * 0, 85 + Math.round(a), { edges: false })));
      g.add(C(0.0012, 0.0012, 0.012, 0x1a1410, 0, 0.052 + ch + 0.005, 0, { ink: false, seg: 4 }));
      if (lit) {
        g.add(lathe([[0, 0], [0.006, 0.006], [0.007, 0.014], [0.004, 0.024], [0, 0.034]], 0, 0, 0.052 + ch + 0.006, 0, { mat: lmat(K.flame), ink: false, seg: 10 }));
        g.add(glowBall(0.003, 0x6a8aff, 0, 0.052 + ch + 0.008, 0));
      }
      return centerXZ(g);
    },
  });

  R('matchbox', {
    name: '성냥갑과 그어 버린 성냥개비', room: '1 구내(탑 입구 앞) / 6 무전실', kind: 'hand', size: [0.2, 0.017, 0.12],
    desc: '2절 「何度も何度もマッチをすりつづけた」. 쇼와 초기 안전성냥 갑(5.6×3.6×1.6cm, 서랍 반쯤 열림): 갑옷 상표 그림과 「安全燐寸」 「SAFETY MATCHES」(당시 수출·내수 상표의 흔한 꼴, 고증 추정), 옆면 갈색 마찰면에 여러 번 그은 자국, 발치에 타다 만 성냥개비 일곱. 風間의 떨리는 손의 증거.',
    build: () => {
      const g = grp();
      g.add(B(0.036, 0.016, 0.056, 0, -0.04, 0.008, 0, { mat: tmat('matchbox', 128, 200, (x, w, h) => {
        x.fillStyle = '#e8d6a0'; x.fillRect(0, 0, w, h); x.fillStyle = '#9a2a1e'; x.fillRect(6, 6, w - 12, h - 12); x.fillStyle = '#e8d6a0'; x.fillRect(14, 14, w - 28, h - 28);
        x.fillStyle = '#1e3a5a'; x.beginPath(); x.arc(64, 90, 30, 0, 7); x.fill(); x.fillStyle = '#e8d6a0'; x.beginPath(); x.moveTo(64, 64); x.lineTo(84, 104); x.lineTo(44, 104); x.closePath(); x.fill();
        x.fillStyle = '#9a2a1e'; x.font = `bold 20px ${FM}`; x.textAlign = 'center'; x.fillText('안전성냥', 64, 40); x.font = 'bold 11px serif'; x.fillText('SAFETY MATCHES', 64, 150);
      }), t: 0.002 }));
      g.add(B(0.032, 0.012, 0.03, 0xd9cfb0, -0.04, 0.008, 0.035, { t: 0.0015 }));
      for (let i = 0; i < 5; i++) g.add(C(0.0012, 0.0012, 0.028, 0xc9a36a, -0.052 + i * 0.006, 0.012, 0.035, { rx: PI / 2, ink: false, seg: 4 }));
      g.add(B(0.002, 0.012, 0.05, 0x5a3a22, -0.059, 0.008, 0, { ink: false }));
      const r = rng(88);
      for (let i = 0; i < 7; i++) { const x = r() * 0.12, z = (r() - 0.5) * 0.1, a = r() * PI; g.add(C(0.0012, 0.0012, 0.045, 0xc9a36a, x, 0.0015, z, { rx: PI / 2, ry: a, ink: false, seg: 4 })); g.add(T.ball(0.0022, 0x1a1410, x + Math.sin(a) * 0.022, 0.0018, z + Math.cos(a) * 0.022, { ink: false })); }
      return centerXZ(g);
    },
  });

  R('pocket-watch', {
    name: '화자의 회중시계', room: '0 시험소(프롤로그) / 전 구간', kind: 'hand', size: [0.2, 0.015, 0.07],
    desc: '게임 장치(원작에 시계는 나오지 않는다): 프롤로그에서 맞은편 등대의 섬광 주기(1절 「十五秒ごとに一閃光」)와 고정광이 남은 「二秒ほど」를 재는 데 쓰는 시험소 연구원의 니켈 회중시계(지름 5cm, 고증 추정). 흰 법랑 문자판, 아라비아 숫자, 6시 자리의 초침 작은 판, 용두와 고리, 은빛 줄. 상태: o.time = \'HH:MM\'(기본 \'23:52\': 불이 꺼진 무렵, 게임 설정), o.sec = 초침 위치(0~59).',
    build: (o = {}) => {
      const g = grp(), [hh, mm] = String(o.time || '23:52').split(':').map(Number), sec = o.sec != null ? o.sec : 15;
      g.add(C(0.025, 0.025, 0.012, 0xb9bcbc, -0.06, 0.006, 0, { seg: 28, t: 0.0015 }));
      g.add(S(0.044, 0.044, tex('watch-face', 256, 256, (x, w, h) => {
        x.fillStyle = '#b9bcbc'; x.fillRect(0, 0, w, h); x.fillStyle = '#f2efe6'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
        x.fillStyle = '#1d1a16'; x.font = 'bold 30px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        for (let i = 1; i <= 12; i++) { const a = i * PI / 6; x.fillText(String(i), 128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96); }
        x.strokeStyle = '#1d1a16'; x.lineWidth = 2; for (let i = 0; i < 60; i++) { const a = i * PI / 30; x.beginPath(); x.moveTo(128 + Math.sin(a) * 114, 128 - Math.cos(a) * 114); x.lineTo(128 + Math.sin(a) * 120, 128 - Math.cos(a) * 120); x.stroke(); }
        x.beginPath(); x.arc(128, 180, 26, 0, 7); x.stroke();
      }), -0.06, 0.0122, 0, { rx: -PI / 2 }));
      const hand = (len, wd, ang, cx = -0.06, cz = 0) => { const p = new THREE.Group(); p.position.set(cx, 0.0128, cz); p.rotation.y = -ang; p.add(B(wd, 0.0006, len, 0x14110e, 0, 0, -len / 2 + 0.002, { ink: false })); return p; };
      g.add(hand(0.012, 0.0018, ((hh % 12) + mm / 60) * PI / 6));
      g.add(hand(0.017, 0.0012, mm * PI / 30));
      g.add(hand(0.004, 0.0008, sec * PI / 30, -0.06, 0.0082));
      g.add(C(0.0035, 0.0035, 0.006, 0xb9bcbc, -0.06, 0.006, -0.027, { rx: PI / 2, ink: false, seg: 10 }));
      g.add(torus(0.008, 0.0015, 0xb9bcbc, -0.06, 0.003, -0.036, { rx: PI / 2 }));
      g.add(tube([[-0.06, 0.002, -0.044], [-0.02, 0.002, -0.03], [0.03, 0.002, -0.02], [0.08, 0.002, 0.01], [0.13, 0.002, 0.0]], 0.0012, 0xb0b2b0, { ts: 40, ink: false }));
      g.add(B(0.01, 0.003, 0.016, 0xb0b2b0, 0.135, 0.0015, 0.0, { ink: false }));
      return centerXZ(g);
    },
  });

  R('light-list', {
    name: '등대표', room: '0 시험소(실험대 위)', kind: 'hand', size: [0.36, 0.02, 0.25],
    desc: '1절 「明らかに犬吠灯台のそれ」 — 30초 섬광이 犬吠의 灯質이라는 것을 확인하는 책(게임 장치. 水路部가 펴낸 「燈臺表」 형식을 본뜬 고증 추정). 펼친 면에 가로쓰기 표: 번호·명칭·燈質·燈高·光達距離. 「汐巻埼燈臺　閃白光　每十五秒ニ一閃光」, 「犬吠埼燈臺　閃白光　每三十秒ニ一閃光」(작중 설정: 실제 灯質과 다를 수 있다), 나머지 줄은 흐린 활자. 汐巻埼 줄에 연필 밑줄, 여백에 「15″」 메모.',
    build: () => {
      const page = (key, rows, after) => tex(key, 300, 420, (x, w, h) => {
        x.fillStyle = '#ebe3cf'; x.fillRect(0, 0, w, h); speck(x, w, h, 60, '#9c8f74', 2, key.length, 0.05, 0.15);
        x.strokeStyle = '#4a4036'; x.lineWidth = 1; x.strokeRect(14, 30, w - 28, h - 50);
        [60, 120, 180, 230].forEach((cx) => { x.beginPath(); x.moveTo(cx, 30); x.lineTo(cx, h - 20); x.stroke(); });
        x.fillStyle = '#2a2520'; x.textAlign = 'left';
        const fit = (s, k, base, bold) => { let f = base; do { x.font = `${bold ? 'bold ' : ''}${f}px ${FM}`; } while (x.measureText(s).width > [40, 54, 54, 44, 50][k] && --f > 8); };   // 칸 폭에 맞춰 글자 크기를 줄인다
        ['번호', '명칭', '등질', '등고', '광달거리'].forEach((s, i) => { fit(s, i, 13, true); x.fillText(s, [18, 64, 124, 184, 234][i], 48); });
        x.beginPath(); x.moveTo(14, 56); x.lineTo(w - 14, 56); x.stroke();
        rows.forEach((r, i) => {
          const y = 80 + i * 34;
          if (!r) { x.fillStyle = 'rgba(60,52,44,.35)'; [18, 64, 124, 184, 234].forEach((cx, k) => x.fillRect(cx, y - 8, [30, 50, 50, 36, 36][k], 6)); return; }
          x.fillStyle = '#2a2520'; r.forEach((s, k) => { fit(s, k, 12, false); x.fillText(s, [18, 64, 124, 184, 234][k], y); });
        });
        if (after) after(x, w, h);
      });
      const tR = page('list-R', [null, null, ['314', '시오마키곶', '백색 섬광', '40 m', '18해리'], ['', '', '15초마다', '', ''], ['', '', '섬광 1회', '', ''], null, null, null, null, null], (x) => {
        x.strokeStyle = 'rgba(40,40,40,.7)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(60, 150); x.lineTo(230, 152); x.stroke();
        x.fillStyle = '#3a3a3a'; x.font = 'italic 16px serif'; x.fillText('15″', 240, 175);
      });
      const tL = page('list-L', [null, null, null, null, ['327', '이누보곶', '백색 섬광', '52 m', '19해리'], ['', '', '30초마다', '', ''], ['', '', '섬광 1회', '', ''], null, null, null]);
      const g = openBook(0.17, 0.24, tR, tL, 0x2a3a4a);
      return g;
    },
  });

  R('tsurube-model', {
    name: '두레박 장치 재현 모형(게임 창작)', room: '6 무전실(탁자 위)', kind: 'hand', size: [0.6, 0.57, 0.22],
    desc: '4절 화자 「ああつまり釣瓶みたいだ」를 손으로 확인하는 퍼즐 장치(게임 창작). 나무 받침에 유리관(分銅筒, 높이 0.5m), 그 위 판(등실 바닥)과 왼쪽 기둥, 판 가장자리의 홈(통풍공), 왼쪽 아래 작은 받침돌(물보라 바위)에 놓인 조약돌(바위 조각), 실(밧줄)과 유리관 속 납 추, 추 고리의 풀매듭과 거기 이은 무명실(가는 끈). 유리관 옆에 「30」, 실 옆 꼬리표 「26」. ' +
      '상태: o.stage = 0(기본: 추가 위, 돌은 아래), 1(윈치 로프를 끊은 뒤: 돌이 판 끝까지 올라오고 추는 바닥보다 ‘4’만큼 위에 매달림), 2(끈을 당겨 매듭을 푼 뒤: 추가 바닥에 떨어지고 실이 늘어짐).',
    build: (o = {}) => {
      const g = grp(), st = o.stage | 0, tx = 0.19, top = 0.53;
      g.add(B(0.6, 0.025, 0.22, K.oak, 0, 0.0125, 0));
      g.add(openCyl(0.032, 0.5, gmat(K.glass, 0.3), 0.275, 0, PI * 2, 20).translateX(tx));
      g.add(C(0.04, 0.04, 0.012, K.brass, tx, 0.031, 0, { seg: 16 }));
      g.add(B(0.4, 0.012, 0.12, K.wood, 0.0, top + 0.006, 0));
      g.add(B(0.02, top - 0.025, 0.02, K.wood, -0.19, 0.025 + (top - 0.025) / 2, 0.04));
      g.add(B(0.02, 0.012, 0.02, 0x2a1e14, -0.2, top + 0.006, 0, { ink: false }));   // 판 가장자리 홈
      g.add(lump(0.1, 0.06, 0.08, 0x4b4a48, -0.24, 0.055, -0.03, 90));
      const wy = st === 0 ? 0.47 : st === 1 ? 0.11 : 0.05, py = st === 0 ? 0.1 : top + 0.02, px = st === 0 ? -0.24 : -0.205;
      g.add(C(0.018, 0.018, 0.04, 0x5a5c5e, tx, wy, 0, { seg: 12 }));
      g.add(torus(0.008, 0.002, 0x5a5c5e, tx, wy + 0.026, 0, {}));
      g.add(lump(0.035, 0.025, 0.03, 0x3a3b3a, px, py, -0.03, 91));
      const sc = 0xd8cfb0;
      if (st < 2) g.add(tube([[px, py + 0.01, -0.03], [-0.205, top + 0.015, -0.01], [0.05, top + 0.016, 0], [tx, top + 0.018, 0], [tx, wy + 0.035, 0]], 0.0015, sc, { ink: false, ts: 30 }));
      else g.add(tube([[px, py + 0.01, -0.03], [-0.205, top + 0.015, -0.01], [0.05, top + 0.016, 0.02], [tx - 0.01, top + 0.01, 0.01], [tx, 0.2, 0.01], [tx + 0.01, 0.08, 0.0]], 0.0015, sc, { ink: false, ts: 40 }));
      g.add(tube(st < 2 ? [[tx + 0.005, wy + 0.03, 0.004], [tx + 0.01, top - 0.05, 0.01], [0.1, top + 0.02, 0.04]] : [[0.12, top + 0.02, 0.04], [0.05, top + 0.014, 0.05]], 0.0008, 0xf2eee2, { ink: false }));
      g.add(S(0.04, 0.025, signTex('model-30', '30', { fs: 30, bg: '#e8e0c8', fg: '#2a2520', grain: false }), tx + 0.06, 0.45, 0.034));
      g.add(S(0.04, 0.025, signTex('model-26', '26', { fs: 30, bg: '#e8e0c8', fg: '#8a2a1e', grain: false }), -0.12, top + 0.03, 0.062));
      return g;
    },
  });

  R('kazama-jacket', {
    name: '가자마의 제복 윗도리', room: '8 風間 관사(茶の間)', kind: 'hand', size: [0.64, 0.1, 0.5],
    desc: '5절 三田村 「洋服の上着を脱いで、こう、右手に持っていられました」. 逓信省 등대 看守의 짙은 감색 모직 쓰메에리(詰襟) 제복 윗도리(고증 추정), 놋쇠 단추 다섯, 가슴 주머니 둘. 둥글게 감싸 쥐었던 모양대로 구겨져 다다미 위에 놓였다(무언가를 감쌌다는 흔적 — 아기는 소품으로 만들지 않는다, 설계서). 상태: o.wet = 안쪽 안감에 번진 축축한 얼룩과 바닷물 소금기(5절 재해석의 보조 단서).',
    build: (o = {}) => {
      const g = grp(), nv = K.navy;
      g.add(lump(0.42, 0.08, 0.36, nv, 0, 0.04, 0.02, 101, { amp: 0.3, edges: false }));
      g.add(lump(0.26, 0.06, 0.3, 0x262e3d, 0.08, 0.07, -0.02, 102, { amp: 0.35, edges: false }));
      [[-1, 0.3], [1, -0.5]].forEach(([s, a]) => g.add(tube([[s * 0.17, 0.04, -0.08], [s * 0.26, 0.035, 0.02], [s * 0.27, 0.03, 0.15], [s * 0.22 + a * 0.05, 0.03, 0.22]], 0.04, nv, { ts: 24, rs: 8 })));
      g.add(torus(0.07, 0.016, nv, -0.02, 0.07, -0.15, { rx: PI / 2, arc: PI * 1.4, rz: 0.4 }));
      for (let i = 0; i < 5; i++) g.add(C(0.009, 0.009, 0.004, K.brass, -0.06 + i * 0.012, 0.083 - i * 0.004, -0.08 + i * 0.05, { seg: 10, ink: false }));
      [[-0.1, 0.05], [0.07, 0.06]].forEach(([x, z]) => g.add(B(0.08, 0.004, 0.05, 0x1a2130, x, 0.081, z, { ry: 0.2, ink: false })));
      if (o.wet) g.add(decal(0.3, 0.24, stainTex('jacket-wet', '#0e121a', 16, 9, true), 0.06, 0.101, 0.0, { rx: -PI / 2 }));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 구내: 콘크리트 문, 관사, 무전실, 창고, 鉄柱, 霧笛, 우물, 구내등
  // ======================================================================
  const sidingMat = (key, base) => tmat(key, 256, 256, (x, w, h) => {   // 下見板: 기름칠한 가로 판자와 세로 누름대
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, i * h / 16 + h / 16 - 3, w, 3); x.fillStyle = 'rgba(255,240,220,.05)'; x.fillRect(0, i * h / 16, w, 2); }
    x.fillStyle = 'rgba(20,12,6,.55)'; [0, w / 2].forEach((px) => x.fillRect(px, 0, 6, h));
    speck(x, w, h, 120, '#1a120a', 1.5, key.length, 0.1, 0.3);
  });
  const tileMat = () => tmat('kawara', 256, 256, (x, w, h) => {   // 桟瓦 지붕
    x.fillStyle = '#4e5257'; x.fillRect(0, 0, w, h);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { x.fillStyle = (i + j) % 3 ? '#575b60' : '#464a4f'; x.fillRect(i * 32 + 2, j * 32 + 2, 28, 26); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(i * 32, j * 32 + 28, 32, 4); }
  });
  const winTex = (key, lit, cols, rows) => tex('win-' + key + (lit ? '-lit' : ''), 128, 96, (x, w, h) => {   // 유리문·창의 살(밤에 켜지면 노란 빛)
    x.fillStyle = lit ? '#f2d690' : '#26302f'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#3a2c1e'; x.lineWidth = 3;
    for (let i = 0; i <= cols; i++) x.fillRect(i * (w - 4) / cols, 0, 4, h);
    for (let j = 0; j <= rows; j++) x.fillRect(0, j * (h - 4) / rows, w, 4);
  });
  const winMat = (key, lit, cols = 4, rows = 3) => { const k = 'w' + key + lit; return MC[k] || (MC[k] = lit ? new THREE.MeshBasicMaterial({ map: winTex(key, true, cols, rows) }) : T.mat(0xffffff, { map: winTex(key, false, cols, rows) })); };

  R('concrete-gate', {
    name: '등대 구내 콘크리트 문', room: '1 浜道·구내 입구', kind: 'floor', size: [6.49, 2.53, 2.21],
    desc: '2절 「やがてわたし達は、コンクリートの門をくぐって明るい灯台の構内へ入った」. 콘크리트 문기둥 둘(0.45m 각, 높이 2.1m, 갓돌), 양옆 낮은 담 1m씩, 쇠파이프 문짝 두 짝(안쪽으로 열림), 문기둥의 세로 나무 문패 「汐巻燈臺」 「遞信省燈臺局」(고증 추정, 전쟁 전 정자체), 문기둥 위 법랑 갓 문등. 앞(+z)이 浜道 쪽 바깥면. 상태: o.closed = 문짝을 닫은 상태, o.lit === false = 문등 끔.',
    build: (o = {}) => {
      const g = grp(), cm = concMat('gate', '#8f8c84');
      [-2.0, 2.0].forEach((x) => { g.add(B(0.45, 2.1, 0.45, 0, x, 1.05, 0, { mat: cm })); g.add(B(0.56, 0.12, 0.56, K.concD, x, 2.16, 0)); });
      [-2.725, 2.725].forEach((x) => { g.add(B(1.0, 1.2, 0.2, 0, x, 0.6, 0, { mat: cm })); g.add(B(1.04, 0.06, 0.24, K.concD, x, 1.23, 0)); });
      g.add(S(0.16, 0.7, tex('gate-plate', 96, 400, (x, w, h) => {
        x.fillStyle = '#e4ddc8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a5a40'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4);
        x.fillStyle = '#1a1612'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 40px ${FM}`; vt(x, '시오마키 등대', w / 2 - 10, 50, 40, 1.2);
        x.font = `18px ${FM}`; vt(x, '체신성 등대국', w - 14, 60, 18, 1.2);
      }), 2.0, 1.3, 0.231));
      [-1, 1].forEach((s) => {
        const leaf = new THREE.Group(); leaf.position.set(s * 1.76, 0, 0); leaf.rotation.y = o.closed ? 0 : -s * 1.45; g.add(leaf);
        const L = 1.72, dx = -s;
        leaf.add(B(L, 0.04, 0.04, K.ironD, dx * L / 2, 1.2, 0)); leaf.add(B(L, 0.04, 0.04, K.ironD, dx * L / 2, 0.15, 0));
        leaf.add(B(0.05, 1.12, 0.05, K.ironD, 0, 0.66, 0)); leaf.add(B(0.04, 1.08, 0.04, K.ironD, dx * L, 0.67, 0));
        for (let i = 1; i < 8; i++) leaf.add(C(0.01, 0.01, 1.02, K.ironD, dx * i * L / 8, 0.68, 0, { seg: 6, ink: false }));
      });
      g.add(B(0.05, 0.3, 0.05, K.ironD, 2.0, 2.37, 0));
      g.add(B(0.05, 0.05, 0.35, K.ironD, 2.0, 2.5, 0.15));
      g.add(lathe([[0.03, 0.06], [0.1, 0.03], [0.16, 0]], 0, 2.0, 2.36, 0.32, { mat: dmat(0x3e5a4a), seg: 16 }));
      if (o.lit !== false) g.add(glowBall(0.04, 0xffe0a6, 2.0, 2.37, 0.32));
      return g;
    },
  });

  R('kansha-house', {
    name: '등대지기 관사 한 동', room: '1 구내(오른쪽 = 서쪽, 3동)', kind: 'floor', size: [6.65, 4.6, 6.52],
    desc: '2절 「向って右側に並んだ小さな三棟の官舎…には、明るい灯がともっている」, 4절 「そのお隣の風間さんの官舎」, 2절 風間이 관사 현관에 나가 캄캄한 등실을 올려다봄. 단층 목조 관사(바닥 6.0×4.8m, 고증 추정): 콘크리트 줄기초, 기름칠한 갈색 下見板 벽, 회색 桟瓦 맞배지붕(물매 4.5치), 앞(+z)으로 내민 현관(유리 격자 미닫이, 작은 지붕, 문패), 앞 창 둘과 옆 창, 부엌 연통. 상태: o.lit(기본 켜짐: 유리창에 전등 빛), o.name = 문패 글자(기본 \'風間\', 옆집 \'友田\').',
    build: (o = {}) => {
      const g = grp(), lit = o.lit !== false, sm = sidingMat('siding', '#4f3d2c'), W = 6.0, D = 4.8, H0 = 0.45, H = 2.5;
      g.add(B(W, H0, D, 0, 0, H0 / 2, 0, { mat: concMat('kiso', '#7d7a72') }));
      g.add(B(W - 0.1, H, D - 0.1, 0, 0, H0 + H / 2, 0, { mat: sm }));
      [-1, 1].forEach((s) => g.add(B(0.12, H, 0.12, K.woodD, s * (W / 2 - 0.05), H0 + H / 2, D / 2 - 0.05)));
      [[0.4, 1.7], [2.0, 1.2]].forEach(([x, w]) => { g.add(B(w, 1.0, 0.05, 0, x, H0 + 1.25, D / 2 - 0.02, { mat: winMat('kansha', lit, 4, 2) })); g.add(B(w + 0.1, 0.06, 0.12, K.woodD, x, H0 + 0.72, D / 2 + 0.02)); });
      [-1, 1].forEach((s) => g.add(B(0.05, 0.9, 1.2, 0, s * (W / 2 - 0.02), H0 + 1.3, -0.6, { mat: winMat('kansha', lit, 4, 2) })));
      // 현관(앞 왼쪽)
      const gx = -1.9, gz = D / 2 + 0.45;
      g.add(B(1.7, 0.3, 0.9, K.concD, gx, 0.15, gz));
      g.add(B(1.7, 2.3, 0.9, 0, gx, H0 + 1.15, gz, { mat: sm }));
      g.add(B(1.3, 1.85, 0.05, 0, gx, 0.3 + 0.95, gz + 0.43, { mat: winMat('genkan', lit, 3, 5) }));
      g.add(B(0.6, 0.05, 1.3, 0, gx, 2.9, gz + 0.15, { mat: tileMat(), rx: 0, rz: 0 }));
      g.add(B(2.0, 0.06, 1.25, 0, gx, 2.88, gz + 0.12, { mat: tileMat(), rx: 0.18 }));
      g.add(S(0.1, 0.3, signTex('hyosatsu-' + (o.name || '가자마'), o.name || '가자마', { vert: true, fs: 40, bg: '#d9cfb4', fg: '#1a1612', grain: false }), gx + 0.75, 1.8, gz + 0.455));
      // 맞배지붕(용마루가 x 방향)
      const half = D / 2 + 0.45, rise = half * Math.tan(0.42), L = W + 0.6, rl = half / Math.cos(0.42), yt = H0 + H;
      [-1, 1].forEach((s) => g.add(B(L, 0.08, rl, 0, 0, yt + rise / 2, s * half / 2, { mat: tileMat(), rx: s * 0.42 })));
      g.add(B(L + 0.05, 0.16, 0.22, 0x3e4247, 0, yt + rise + 0.04, 0));
      const tri = new THREE.Shape(); tri.moveTo(-D / 2 + 0.05, 0); tri.lineTo(D / 2 - 0.05, 0); tri.lineTo(0, rise - 0.08); tri.closePath();
      [-1, 1].forEach((s) => g.add(ext(tri, 0.05, 0, s * (W / 2 - 0.05) - 0.025, yt, 0, { mat: sm, ry: PI / 2, edges: false })));
      g.add(C(0.07, 0.07, 1.4, K.ironD, 1.9, yt + 0.9, -1.4, { seg: 10 }));
      g.add(C(0.12, 0.12, 0.06, K.ironD, 1.9, yt + 1.62, -1.4, { seg: 10 }));
      return centerXZ(g);
    },
  });

  function hut(o) {   // 작은 건물(무전실·창고)
    const g = grp(), { W, D, H } = o, wm = o.wood ? sidingMat('soko-wall', '#5a4834') : concMat('hut-' + o.key, '#c9c4b8');
    g.add(B(W, 0.2, D, K.concD, 0, 0.1, 0));
    g.add(B(W - 0.1, H, D - 0.1, 0, 0, 0.2 + H / 2, 0, { mat: wm }));
    return g;
  }
  R('radio-hut', {
    name: '무전실 바깥', room: '1 구내(왼쪽 = 동쪽)', kind: 'floor', size: [4.3, 3.96, 3.95],
    desc: '2절 「左側の無電室には、明るい灯がともっている」, 4절 「この無電室でちょっと一服」 「ドアをしめて」. 흰 회벽 콘크리트 단층(4.2×3.8m, 평지붕과 낮은 난간, 고증 추정), 앞(+z) 문(나무 문, 문패 「無電室」)과 불 켜진 창 둘, 지붕의 인입 애자와 안테나 인입선, 환기구. 상태: o.lit(기본 켜짐), o.open(문 열림).',
    build: (o = {}) => {
      const lit = o.lit !== false, g = hut({ key: 'radio', W: 4.2, D: 3.8, H: 3.0 });
      g.add(B(4.3, 0.25, 3.9, K.conc, 0, 3.32, 0));
      const leaf = new THREE.Group(); leaf.position.set(-0.4, 0.2, 1.9); leaf.rotation.y = o.open ? -1.4 : 0; g.add(leaf);
      leaf.add(B(0.85, 2.0, 0.05, K.doorG, 0.425, 1.0, 0.02));
      leaf.add(B(0.4, 0.5, 0.01, 0, 0.425, 1.45, 0.05, { mat: winMat('radio-door', lit, 2, 2) }));
      leaf.add(C(0.025, 0.025, 0.05, K.brass, 0.75, 1.0, 0.07, { rx: PI / 2, ink: false }));
      g.add(S(0.5, 0.15, signTex('plate-radio', '무전실', { fs: 44, bg: '#e4ddc8', fg: '#1a1612', grain: false }), 0.0, 2.55, 1.9));
      [1.1, -1.4].forEach((x, i) => g.add(B(i ? 0.9 : 1.2, 0.9, 0.05, 0, x + (i ? 0 : 0.4), 1.6, 1.9, { mat: winMat('radio', lit, 3, 2) })));
      g.add(B(0.9, 0.9, 0.05, 0, 2.1, 1.6, -0.4, { mat: winMat('radio', lit, 3, 2), ry: PI / 2 }));
      g.add(C(0.05, 0.05, 0.4, 0xe6e2d6, 1.4, 3.65, -1.0, { seg: 10 }));
      g.add(lathe([[0, -0.06], [0.035, -0.04], [0.045, 0], [0.035, 0.04], [0, 0.06]], 0x8a5a3a, 1.4, 3.9, -1.0, { seg: 14 }));
      g.add(tube([[1.4, 3.95, -1.0], [1.2, 3.6, -1.3], [0.9, 3.42, -1.5]], 0.004, 0x8c8f8c, { ink: false }));
      g.add(C(0.15, 0.15, 0.3, K.ironD, -1.5, 3.6, -1.2, { seg: 12 }));
      return centerXZ(g);
    },
  });

  R('storehouse', {
    name: '창고 바깥', room: '1 구내(무전실 옆)', kind: 'floor', size: [4.9, 3.72, 4.02],
    desc: '3절 「構内へ戻ると、ちょうど倉庫の前で三田村技手が、針金の束を引っ張り出して」, 三田村 「倉庫にいくらも入れてあるやつです」. 판자벽 목조 창고(4.6×3.8m, 처마 높이 2.6m, 고증 추정): 녹슨 함석 맞배지붕, 앞(+z) 큰 미닫이 판자문 1.8m(레일과 바퀴), 작은 채광창, 문패 「倉庫」. 상태: o.open(문을 연 상태 — 안이 어둡게 보인다).',
    build: (o = {}) => {
      const g = hut({ key: 'soko', W: 4.6, D: 3.8, H: 2.6, wood: true }), half = 2.0, rise = 0.9;
      const tm = tmat('totan', 256, 256, (x, w, h) => { x.fillStyle = '#6a5a50'; x.fillRect(0, 0, w, h); for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? 'rgba(0,0,0,.25)' : 'rgba(255,255,255,.08)'; x.fillRect(i * 8, 0, 4, h); } streaks(x, w, h, 40, '#7a4e33', 2, 0.15, 0.4); });
      [-1, 1].forEach((s) => g.add(B(4.9, 0.04, Math.hypot(half, rise), 0, 0, 2.8 + rise / 2, s * half / 2, { mat: tm, rx: s * Math.atan2(rise, half) })));
      const tri = new THREE.Shape(); tri.moveTo(-1.85, 0); tri.lineTo(1.85, 0); tri.lineTo(0, rise - 0.06); tri.closePath();
      [-1, 1].forEach((s) => g.add(ext(tri, 0.05, 0, s * 2.25 - 0.025, 2.8, 0, { mat: sidingMat('soko-wall', '#5a4834'), ry: PI / 2, edges: false })));
      g.add(B(2.2, 0.06, 0.08, K.ironD, 0.2, 2.45, 1.94));
      if (!o.open) g.add(B(1.8, 2.2, 0.05, 0, 0.0, 1.32, 1.96, { mat: sidingMat('soko-door', '#4a3a28') }));
      else { g.add(B(1.8, 2.2, 0.05, 0, 1.6, 1.32, 2.0, { mat: sidingMat('soko-door', '#4a3a28') })); g.add(B(1.7, 2.15, 0.02, 0x0c0b0a, 0, 1.3, 1.9, { ink: false })); }
      g.add(B(0.6, 0.4, 0.04, 0, -1.6, 2.1, 1.92, { mat: winMat('soko', false, 2, 1) }));
      g.add(S(0.4, 0.14, signTex('plate-soko', '창고', { fs: 44, bg: '#d9cfb4', fg: '#1a1612', grain: false }), -1.2, 2.45, 1.93));
      return centerXZ(g);
    },
  });

  R('antenna-mast', {
    name: '무선 안테나 철주', room: '1 구내(무전실 뒤)', kind: 'floor', size: [6.0, 18.3, 6.88],
    desc: '3절 「むこうの鉄柱からこの玻璃窓の前の手すりへはったアンテナが、大石のために切れてしまった」. 무전실 옆의 강관 안테나 기둥(높이 18m, 지름 30cm→15cm 3단 이음, 고증 추정): 콘크리트 기초, 오름용 발판 볼트, 꼭대기 가로대와 사기 애자, 탑 쪽(−x)으로 가는 안테나 끝(엔진이 등실 데키 동쪽 애자까지 잇는다)과 무전실로 내려가는 인입선 토막, 세 방향 버팀줄(턴버클). ',
    build: () => {
      const g = grp();
      g.add(B(0.8, 0.3, 0.8, 0, 0, 0.15, 0, { mat: concMat('mast-base', '#8a877f') }));
      [[0.15, 0.13, 0, 6], [0.12, 0.1, 6, 12], [0.09, 0.075, 12, 18]].forEach(([rb, rt, y0, y1]) => { g.add(C(rt, rb, y1 - y0, K.ironL, 0, 0.3 + (y0 + y1) / 2, 0, { seg: 14 })); g.add(C(rb + 0.03, rb + 0.03, 0.08, K.ironD, 0, 0.3 + y0 + 0.04, 0, { seg: 14 })); });
      for (let i = 0; i < 16; i++) g.add(B(0.2, 0.02, 0.02, K.ironD, 0.1 * (i % 2 ? 1 : -1) + (i % 2 ? 0.05 : -0.05), 2.0 + i * 0.9, 0, { ink: false }));
      g.add(B(1.6, 0.08, 0.08, K.ironD, 0, 18.1, 0));
      [-0.75, 0.75].forEach((x) => g.add(lathe([[0, -0.06], [0.03, -0.04], [0.04, 0], [0.03, 0.04], [0, 0.06]], 0x8a5a3a, x, 18.0, 0, { seg: 12 })));
      g.add(tube([[-0.75, 17.95, 0], [-1.6, 18.0, 0.05], [-2.4, 18.05, 0.1]], 0.004, 0x8c8f8c, { ink: false }));
      g.add(tube([[0.75, 17.95, 0], [0.8, 16.0, 0.3], [0.9, 13.0, 0.6]], 0.004, 0x8c8f8c, { ink: false }));
      [0, 2 * PI / 3, 4 * PI / 3].forEach((a) => {
        const [x, z] = pol(3.8, a + PI / 6);
        g.add(tube([[0, 12.3, 0], [x * 0.5, 6.4, z * 0.5], [x, 0.3, z]], 0.006, 0x6a6d6a, { ink: false }));
        g.add(B(0.3, 0.3, 0.3, K.concD, x, 0.15, z));
        g.add(C(0.015, 0.015, 0.25, K.ironD, x * 0.95, 0.6, z * 0.95, { seg: 6 }));
      });
      return centerXZ(g);
    },
  });

  R('fog-horn', {
    name: '안개 경적(공기 사이렌)과 공기 탱크', room: '1 구내(탑 옆 바다 쪽)', kind: 'floor', size: [1.2, 2.06, 2.33],
    desc: '1절 「ただ、救いを求めるような霧笛だけが、ときどき低く重く、潮鳴の絶え間絶え間に」. 쇼와 초기 일본 등대의 공기 사이렌식 霧笛(고증 추정): 석유 발동기가 돌리는 압축기의 공기를 가로 탱크(지름 60cm)에 모아 사이렌 머리로 보내고, 바다(+z)를 향한 주철 나팔(길이 1.6m, 입 지름 0.9m)로 낮게 운다. 쇠 받침대, 콘크리트 기초, 밸브와 압력계. 소리 주기는 게임 설정(30초마다 5초).',
    build: () => {
      const g = grp();
      g.add(B(1.2, 0.2, 2.3, 0, 0, 0.1, 0, { mat: concMat('horn-base', '#8a877f') }));
      [[-0.4, -0.6], [0.4, -0.6], [-0.4, 0.2], [0.4, 0.2]].forEach(([x, z]) => g.add(B(0.06, 1.0, 0.06, K.ironD, x, 0.7, z)));
      g.add(B(0.9, 0.05, 0.9, K.ironD, 0, 1.22, -0.2));
      g.add(B(0.36, 0.36, 0.4, K.pedestal, 0, 1.43, -0.6));
      g.add(lathe([[0.07, 0], [0.09, 0.4], [0.14, 0.8], [0.24, 1.15], [0.38, 1.42], [0.45, 1.55], [0.46, 1.6]], 0, 0, 0, 0, { mat: dmat(0x3a3d3b), rx: PI / 2, seg: 24, t: 0.006 }).translateY(1.6).translateZ(-0.42));
      g.add(C(0.3, 0.3, 1.1, K.pedestal, 0, 0.5, 0.0, { rz: 0, rx: PI / 2, seg: 18 }));
      [-0.4, 0.4].forEach((z) => g.add(B(0.5, 0.2, 0.08, K.ironD, 0, 0.3, z)));
      g.add(tube([[0, 0.8, -0.3], [0, 1.1, -0.5], [0, 1.3, -0.6]], 0.03, K.ironD));
      g.add(C(0.05, 0.05, 0.03, K.brass, 0.31, 0.6, 0.0, { rz: PI / 2, seg: 14 }));
      g.add(torus(0.06, 0.008, 0x8a1e14, 0, 1.0, -0.42, { ry: 0 }));
      return centerXZ(g);
    },
  });

  R('well-tsurube', {
    name: '관사 뒤 우물과 두레박', room: '1 구내(관사 뒤)', kind: 'floor', size: [1.3, 2.4, 1.0],
    desc: '4절 화자 「ああつまり釣瓶みたいだ」의 비유를 몸으로 보여 주는 구내의 실물(우물 자체는 원작에 없는 고증 추정 — 외딴 관사의 생활 용수). 콘크리트 井戸側(바깥지름 1.0m, 높이 0.7m), 반쪽 나무 뚜껑, 나무 기둥 둘과 들보, 쇠틀에 매단 나무 도르래(滑車), 도르래를 넘는 麻 밧줄 양 끝의 나무 두레박 통 둘(테 두 줄, 손잡이) — 하나가 올라오면 하나가 내려간다. 상태: o.swap = 두레박 위치를 바꾼 상태.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.42, 0], [0.5, 0], [0.5, 0.68], [0.48, 0.7], [0.42, 0.7], [0.42, 0]], 0, 0, 0, 0, { mat: concMat('well', '#8d8a82'), seg: 28, t: 0.008 }));
      g.add(C(0.42, 0.42, 0.01, 0x101418, 0, 0.35, 0, { seg: 24, ink: false }));
      g.add(slab(sectorShape(0.0, 0.5, PI / 2, PI * 1.5, 12), 0.03, K.wood, 0.7));
      [-0.6, 0.6].forEach((x) => g.add(B(0.09, 2.3, 0.09, K.woodD, x, 1.15, 0)));
      g.add(B(1.3, 0.1, 0.1, K.woodD, 0, 2.35, 0));
      g.add(B(0.03, 0.18, 0.12, K.ironD, 0, 2.21, 0));
      g.add(C(0.1, 0.1, 0.05, K.oak, 0, 2.14, 0, { rx: PI / 2, seg: 18 }));
      const bucket = (x, y) => {
        const b = grp(); b.position.set(x, y, 0);
        b.add(lathe([[0, 0], [0.12, 0], [0.15, 0.28], [0.14, 0.28], [0.11, 0.015], [0, 0.015]], K.oak, 0, 0, 0, { seg: 16, t: 0.004 }));
        [0.06, 0.22].forEach((yy) => b.add(torus(0.125 + yy * 0.1, 0.006, K.ironD, 0, yy, 0, { rx: PI / 2 })));
        b.add(torus(0.15, 0.008, K.wood, 0, 0.28, 0, { arc: PI }));
        return b;
      };
      const up = o.swap ? -0.1 : 0.1;
      g.add(bucket(up, 1.05)); g.add(bucket(-up, 0.72));
      g.add(tube([[up, 1.48, 0], [up, 1.9, 0], [up * 0.9, 2.14, 0.0]], 0.008, K.manila));
      g.add(tube([[-up * 0.9, 2.14, 0], [-up, 1.6, 0], [-up, 1.15, 0]], 0.008, K.manila));
      return g;
    },
  });

  R('yard-lamp', {
    name: '구내 전등 기둥', room: '1 구내', kind: 'floor', size: [1.1, 4.52, 0.38],
    desc: '2절 「明るい灯台の構内」. 관사·무전실 사이를 밝히는 나무 전주(지름 15cm, 높이 4.5m, 고증 추정)와 녹색 법랑 갓 브래킷 전등, 애자 둘과 전선 토막. 인적 드문 곳이라 등대 자가 발전(석유 발동기)으로 켠다고 본다. 상태: o.lit === false = 끔.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.07, 0.085, 4.5, 0x5a4632, 0, 2.25, 0, { seg: 10 }));
      g.add(B(0.6, 0.06, 0.06, K.ironD, 0.3, 4.1, 0));
      g.add(lathe([[0.03, 0.08], [0.12, 0.04], [0.19, 0]], 0, 0.6, 3.98, 0, { mat: dmat(0x3e5a4a), seg: 16 }));
      if (o.lit !== false) g.add(glowBall(0.045, 0xffe0a6, 0.6, 3.98, 0));
      [-0.12, 0.12].forEach((x) => g.add(lathe([[0, 0], [0.025, 0.01], [0.03, 0.05], [0.015, 0.07], [0, 0.07]], K.white, x, 4.45, 0, { seg: 10 })));
      g.add(tube([[-0.12, 4.52, 0], [-0.3, 4.5, 0.1], [-0.3, 4.48, 0.14]], 0.004, 0x2a2a2a, { ink: false }));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 0 시험소 연구실(프롤로그)
  // ======================================================================
  R('lab-bench', {
    name: '임해 시험소 실험대와 현미경', room: '0 시험소 연구실', kind: 'floor', size: [1.8, 1.17, 0.85],
    desc: '1절 「毎日顕微鏡と首っ引きで、魚の卵や昆布の葉質と睨めッくらをしているような味気ないわたし達」(쇼와 초기 수산시험소의 설비, 고증 추정). 검은 칠 상판의 나무 실험대(1.8×0.85×0.8m), 서랍 넷과 놋쇠 손잡이. 위에 말굽 받침 단안 현미경(놋쇠 경통, 반사경, 재물대), 물고기 알을 담은 유리 샬레 셋, 펼쳐 둔 다시마 잎 둘, 포르말린 표본병 둘(라벨 「魚卵」 「昆布葉質」), 관찰 노트와 연필, 프레파라트 상자.',
    build: () => {
      const g = grp(), v = K.varnish, top = 0.8;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.06, top - 0.04, 0.06, v, sx * 0.85, (top - 0.04) / 2, sz * 0.38)));
      g.add(B(1.76, 0.12, 0.8, v, 0, top - 0.1, 0));
      g.add(B(1.8, 0.04, 0.85, 0x22231f, 0, top - 0.02, 0));
      [-0.6, -0.2, 0.2, 0.6].forEach((x) => { g.add(B(0.36, 0.09, 0.012, 0x7a5232, x, top - 0.1, 0.406)); g.add(B(0.07, 0.015, 0.02, K.brass, x, top - 0.1, 0.415, { ink: false })); });
      g.add(B(1.7, 0.03, 0.74, v, 0, 0.12, 0));
      // 현미경(왼쪽)
      const mx = -0.5, mz = -0.05;
      g.add(ext((() => { const s = new THREE.Shape(); s.moveTo(-0.06, -0.06); s.lineTo(0.06, -0.06); s.lineTo(0.04, 0.07); s.lineTo(0.0, 0.03); s.lineTo(-0.04, 0.07); s.closePath(); return s; })(), 0.02, 0x1a1a1a, mx, top, mz, { rx: -PI / 2 }));
      g.add(C(0.015, 0.015, 0.09, 0x1a1a1a, mx, top + 0.065, mz - 0.02, { seg: 8 }));
      g.add(B(0.1, 0.008, 0.1, 0x1a1a1a, mx, top + 0.12, mz + 0.01));
      g.add(C(0.02, 0.02, 0.004, 0xd0d4d4, mx, top + 0.07, mz + 0.03, { rx: 0.6, seg: 12, ink: false }));
      g.add(B(0.03, 0.18, 0.03, 0x1a1a1a, mx, top + 0.2, mz - 0.05, { rx: 0.2 }));
      g.add(C(0.018, 0.018, 0.16, K.brass, mx, top + 0.26, mz + 0.01, { rx: 0.2, seg: 12 }));
      g.add(C(0.012, 0.012, 0.03, 0x1a1a1a, mx, top + 0.355, mz - 0.01, { rx: 0.2, seg: 10 }));
      g.add(C(0.01, 0.006, 0.03, K.brass, mx, top + 0.16, mz + 0.03, { seg: 10 }));
      // 샬레, 다시마, 표본병, 노트
      const eggs = tex('eggs', 64, 64, (x, w, h) => { x.fillStyle = '#c8d6d4'; x.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 60; i++) { x.fillStyle = r() < 0.5 ? '#e8a060' : '#f0c080'; x.beginPath(); x.arc(r() * w, r() * h, 2, 0, 7); x.fill(); } });
      [[-0.15, 0.15], [-0.02, 0.2], [-0.2, 0.28]].forEach(([x, z]) => { g.add(C(0.045, 0.045, 0.012, 0, x, top + 0.006, z, { mat: gmat(K.glass, 0.4), seg: 18, ink: false })); g.add(S(0.08, 0.08, eggs, x, top + 0.004, z, { rx: -PI / 2 })); });
      [[0.2, 0.1, 0.3], [0.3, 0.05, -0.2]].forEach(([x, z, ry]) => g.add(B(0.5, 0.004, 0.09, 0x4a4a2a, x, top + 0.003, z, { ry, ink: false })));
      [[0.65, -0.25, '어란'], [0.78, -0.25, '다시마']].forEach(([x, z, lbl]) => {
        g.add(lathe([[0, 0], [0.045, 0], [0.05, 0.02], [0.05, 0.18], [0.03, 0.2], [0.03, 0.22], [0, 0.22]], 0, x, top, z, { mat: gmat(0xd8e4d0, 0.45), seg: 16, ink: false }));
        g.add(C(0.034, 0.034, 0.025, 0x2a2a2a, x, top + 0.232, z, { seg: 14 }));
        g.add(S(0.06, 0.05, signTex('jar-' + lbl, lbl, { fs: 22, bg: '#ece6d6', fg: '#2a2520', grain: false, w: lbl.length * 24 + 20 }), x, top + 0.1, z + 0.052));
      });
      g.add(B(0.21, 0.012, 0.15, 0x2a3a4a, 0.45, top + 0.006, 0.22, { ry: -0.15 }));
      g.add(S(0.2, 0.14, T.paper('text'), 0.45, top + 0.013, 0.22, { rx: -PI / 2, rz: 0.15 }));
      g.add(B(0.12, 0.02, 0.06, 0x5a3a22, 0.0, top + 0.01, -0.28));
      return at(g, 0.3, top + 0.01, 0.15);
    },
  });

  R('lab-window', {
    name: '시험소 연구실 창(맞은편 등대가 보인다)', room: '0 시험소 연구실(남벽)', kind: 'wall', size: [1.9, 1.31, 0.18],
    desc: '1절 「臨海試験所のちょうど真向いに見える汐巻灯台の灯」 「小さな入り海をへだてて」. 쇼와 초기 목조 연구소의 나무 미닫이 유리창(引違い窓): 폭 1.8m·높이 1.2m, 창턱 높이 0.85m, 미닫이 두 짝에 각 6칸 유리, 안쪽 창턱 널(폭 15cm) 위에 쌍안경 한 개. 창밖 원경에 lighthouse-tower를 둔다. 상태: o.open = 오른쪽 짝을 열어 해무가 들어온다.',
    build: (o = {}) => {
      const g = grp(), y0 = 0.85, W = 1.8, H = 1.2, wc = 0x6a4a30;
      g.add(B(W + 0.1, 0.06, 0.12, wc, 0, y0 + H + 0.03, 0.06)); g.add(B(W + 0.1, 0.05, 0.18, wc, 0, y0 - 0.025, 0.09));
      [-1, 1].forEach((s) => g.add(B(0.05, H, 0.12, wc, s * (W / 2 + 0.025), y0 + H / 2, 0.06)));
      const sash = (x, z) => {
        const sg = grp(); sg.position.set(x, 0, z);
        sg.add(B(W / 2 + 0.03, H - 0.02, 0.008, 0, 0, y0 + H / 2, 0, { mat: gmat(K.glass, 0.2), ink: false }));
        [[W / 2 + 0.03, 0.04, 0, y0 + 0.02], [W / 2 + 0.03, 0.04, 0, y0 + H - 0.03], [0.035, H, -(W / 4 + 0.0), y0 + H / 2], [0.035, H, W / 4, y0 + H / 2]].forEach(([w, h, xx, yy]) => sg.add(B(w, h, 0.035, wc, xx, yy, 0)));
        [y0 + H / 3, y0 + 2 * H / 3].forEach((yy) => sg.add(B(W / 2, 0.018, 0.025, wc, 0, yy, 0, { ink: false })));
        sg.add(B(0.018, H, 0.025, wc, 0, y0 + H / 2, 0, { ink: false }));
        return sg;
      };
      g.add(sash(-W / 4, 0.05)); g.add(sash(o.open ? -W / 4 + 0.02 : W / 4, 0.09));
      g.add(C(0.02, 0.022, 0.1, 0x1a1a1a, 0.5, y0 + 0.02, 0.12, { rz: PI / 2, seg: 10 }));
      g.add(C(0.02, 0.022, 0.1, 0x1a1a1a, 0.5, y0 + 0.02, 0.08, { rz: PI / 2, seg: 10 }));
      return g;
    },
  });

  // ======================================================================
  // 5 창고 · 6 무전실
  // ======================================================================
  const oilCan = (g, x, z, y = 0) => {   // 一斗缶(18L 석유통)
    g.add(B(0.24, 0.35, 0.24, 0, x, y + 0.175, z, { mat: tmat('ittokan', 128, 192, (c, w, h) => { c.fillStyle = '#9a9a92'; c.fillRect(0, 0, w, h); streaks(c, w, h, 20, '#6d4a33', 4, 0.15, 0.4); c.fillStyle = '#8a2a1e'; c.fillRect(14, 60, w - 28, 70); c.fillStyle = '#e8dcc0'; c.font = `bold 30px ${FM}`; c.textAlign = 'center'; c.fillText('석유', w / 2, 108); }), t: 0.004 }));
    g.add(C(0.025, 0.025, 0.02, 0x6a6a64, x + 0.07, y + 0.36, z + 0.07, { seg: 10, ink: false }));
  };
  const ropeCoil = (g, x, y, z, r, rc, n = 4) => { for (let k = 0; k < n; k++) g.add(torus(r - (k % 2) * 0.015, 0.012, rc, x + (k % 2) * 0.01, y + 0.012 + k * 0.022, z, { rx: PI / 2, rs: 6, ts: 30 })); };
  R('rope-rack', {
    name: '창고 선반(밧줄·석유통·등 소모품)', room: '5 창고(북벽)', kind: 'floor', size: [2.45, 2.0, 0.69],
    desc: '3절 「倉庫にいくらも入れてあるやつです」. 등대 창고의 삼나무 선반(2.4×2.0×0.6m, 고증 추정): 맨 위에 사려 둔 마닐라 밧줄 고리들, 가운데 칸에 밧줄 하나와 麻 끈 타래들, 예비 등피 상자 「ホヤ」와 맨틀 상자, 아래 칸에 一斗缶 석유통 셋 「石油」. 옆 기둥 갈고리에 걸린 밧줄. 상태: o.gap(기본 켜짐) = 가운데 칸 밧줄 하나가 빠져 먼지 위에 둥근 자국만 남은 자리(게임 단서: 26m 밧줄의 출처), o.gap === false 이면 꽉 찬 선반.',
    build: (o = {}) => {
      const g = grp(), w = 0x7a5a3c, W = 2.4, D = 0.6, gap = o.gap !== false;
      [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1]].forEach(([sx, sz]) => g.add(B(0.06, 2.0, 0.06, w, sx * (W / 2 - 0.03), 1.0, sz * (D / 2 - 0.03))));
      [0.08, 0.75, 1.4, 1.98].forEach((y) => g.add(B(W, 0.03, D, w, 0, y, 0)));
      ropeCoil(g, -0.7, 1.415, 0, 0.24, K.manila); ropeCoil(g, -0.05, 1.415, 0, 0.22, K.manila, 3); ropeCoil(g, 0.65, 1.415, 0, 0.25, K.manila);
      ropeCoil(g, -0.65, 0.765, 0, 0.24, K.manila);
      if (gap) g.add(decal(0.5, 0.5, tex('dust-ring', 128, 128, (x, wd, h) => { x.strokeStyle = 'rgba(40,30,20,.0)'; x.fillStyle = 'rgba(150,140,120,.55)'; x.fillRect(0, 0, wd, h); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(64, 64, 52, 0, 7); x.lineWidth = 12; x.stroke(); x.fill(); }), 0.0, 0.768, 0, { rx: -PI / 2 }));
      else ropeCoil(g, 0.0, 0.765, 0, 0.24, K.manila);
      [0.45, 0.6].forEach((x, i) => g.add(lathe([[0.05, 0], [0.06, 0.01], [0.06, 0.13], [0.05, 0.14]], K.cord, x, 0.765, 0.05 - i * 0.1, { seg: 12 })));
      g.add(B(0.3, 0.2, 0.25, K.paperY, 0.95, 0.865, 0.0));
      g.add(S(0.14, 0.06, signTex('hoya-box', '등피', { fs: 30, bg: '#e2d6b8', fg: '#7a2a1c', grain: false }), 0.95, 0.88, 0.126));
      [-0.8, -0.45, -0.1].forEach((x) => oilCan(g, x, 0, 0.095));
      g.add(C(0.15, 0.13, 0.25, 0x6a6d6a, 0.6, 0.22, 0.0, { seg: 14 }));
      g.add(B(0.04, 0.06, 0.04, K.ironD, W / 2 + 0.02, 1.7, 0.2));
      g.add(torus(0.18, 0.012, K.manila, W / 2 + 0.04, 1.52, 0.2, { ry: PI / 2, rs: 6 }));
      return at(g, -0.65, 0.8, 0.05);
    },
  });

  R('spare-lamp', {
    name: '예비등', room: '5 창고 → 3 등실', kind: 'floor', size: [0.36, 0.74, 0.36],
    desc: '3절 東屋 「早速予備灯の支度をなさってはいかがですか。海は、真っ暗ですよ」, 4절 風間 「まだこれから、掃除をしなければなりません」. 주등이 고장 났을 때 등실에 내다 거는 비상등(고증 추정): 놋쇠 석유 심지등 위에 작은 원통 프레넬 렌즈(지름 30cm, 6등급 상당), 위 환기 갓과 들손, 바닥 기름통. 상태: o.lit(점등), o.dirty(기본 켜짐: 오래 안 써서 렌즈가 그을음과 먼지로 흐림 — 「掃除をしなければ」), o.dirty === false 이면 닦은 상태.',
    build: (o = {}) => {
      const g = grp(), dirty = o.dirty !== false, lit = !!o.lit;
      g.add(lathe([[0, 0], [0.16, 0], [0.17, 0.02], [0.16, 0.12], [0.1, 0.15], [0, 0.15]], K.brassD, 0, 0, 0, { seg: 24 }));
      g.add(C(0.02, 0.02, 0.04, K.brass, 0.1, 0.17, 0.0, { seg: 8 }));
      g.add(C(0.18, 0.18, 0.02, K.brass, 0, 0.16, 0, { seg: 24 }));
      const lm = dirty ? gmat(0x8a8670, 0.6) : gmat(K.prism, 0.4);
      g.add(openCyl(0.15, 0.3, lm, 0.32, 0, PI * 2, 20));
      [0.2, 0.26, 0.38, 0.44].forEach((y) => g.add(torus(0.152, 0.008, 0, 0, y, 0, { mat: lm, rx: PI / 2, ink: false, rs: 4 })));
      [0, 1, 2, 3].forEach((i) => { const [x, z] = pol(0.17, i * PI / 2 + PI / 4); g.add(C(0.008, 0.008, 0.32, K.brass, x, 0.32, z, { seg: 6 })); });
      g.add(C(0.022, 0.03, 0.12, 0, 0, 0.27, 0, { mat: gmat(K.glass, 0.3), seg: 12, ink: false }));
      if (lit) { g.add(glowBall(0.03, K.flame, 0, 0.27, 0)); }
      g.add(C(0.18, 0.18, 0.02, K.brass, 0, 0.48, 0, { seg: 24 }));
      g.add(lathe([[0.17, 0.49], [0.1, 0.56], [0.05, 0.6], [0.05, 0.63]], 0, 0, 0, 0, { mat: dmat(K.brassD), seg: 20 }));
      g.add(C(0.07, 0.07, 0.02, K.brassD, 0, 0.64, 0, { seg: 16 }));
      g.add(torus(0.07, 0.007, K.brass, 0, 0.66, 0, { arc: PI }));
      return g;
    },
  });

  R('radio-set', {
    name: '무선전신 송수신기 책상', room: '6 무전실(동벽)', kind: 'floor', size: [1.2, 1.36, 0.7],
    desc: '1절 「数十分にわたる救難信号の中で、汐巻灯台の怪異を繰り返し繰り返し報告しながら」, 3절 무전 불통(안테나 절단), 三田村 「無電技手」. 쇼와 초기 등대 무전실의 설비(고증 추정): 니스 칠 책상, 검은 에보나이트 판의 송신기 함(전류계 둘, 다이얼 셋, 나이프 스위치), 수신기 상자(동조 다이얼, 진공관 창), 놋쇠 전건(電鍵), 헤드폰, 무선 일지, 책상 밑 유리 축전지 둘, 위로 올라가는 안테나 인입선과 피뢰 스위치. 상태: o.on(수신기 진공관 불빛 — 안테나가 끊겨 잡음만 들린다).',
    build: (o = {}) => {
      const g = grp(), v = K.varnish, top = 0.75;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, top - 0.03, 0.05, v, sx * 0.56, (top - 0.03) / 2, sz * 0.31)));
      g.add(B(1.2, 0.03, 0.7, v, 0, top - 0.015, 0));
      g.add(B(0.5, 0.55, 0.32, 0x2a2420, -0.3, top + 0.275, -0.17));
      g.add(S(0.46, 0.5, tex('tx-panel', 256, 280, (x, w, h) => {
        x.fillStyle = '#141414'; x.fillRect(0, 0, w, h);
        [[70, 60], [186, 60]].forEach(([cx, cy]) => { x.fillStyle = '#e8e2d0'; x.beginPath(); x.arc(cx, cy, 36, PI, 0); x.fill(); x.strokeStyle = '#1a1a1a'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 20, cy - 26); x.stroke(); });
        [[60, 160], [128, 160], [196, 160]].forEach(([cx, cy]) => { x.fillStyle = '#2a2a2a'; x.beginPath(); x.arc(cx, cy, 24, 0, 7); x.fill(); x.strokeStyle = '#c9b48a'; x.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26); x.lineTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30); x.stroke(); } });
        x.fillStyle = '#c9b48a'; x.fillRect(100, 220, 56, 10); x.fillStyle = '#e8e2d0'; x.font = `14px ${FG}`; x.textAlign = 'center'; x.fillText('송신', 128, 258);
      }), -0.3, top + 0.275, -0.007));
      g.add(B(0.4, 0.25, 0.28, 0x3a2e24, 0.3, top + 0.125, -0.19));
      g.add(B(0.34, 0.14, 0.01, 0x141414, 0.3, top + 0.14, -0.048));
      g.add(C(0.04, 0.04, 0.02, 0x2a2a2a, 0.22, top + 0.14, -0.04, { rx: PI / 2, seg: 14 }));
      g.add(B(0.06, 0.05, 0.01, o.on ? 0xffa040 : 0x3a2a1a, 0.38, top + 0.16, -0.04, { ink: false, mat: o.on ? lmat(0xffa040) : undefined }));
      g.add(B(0.14, 0.02, 0.08, 0x3a2414, 0.05, top + 0.01, 0.15));
      g.add(B(0.09, 0.008, 0.012, K.brass, 0.05, top + 0.035, 0.15, { rx: -0.08 }));
      g.add(C(0.012, 0.012, 0.012, 0x1a1a1a, 0.095, top + 0.045, 0.15, { seg: 10 }));
      [-0.06, 0.06].forEach((dx) => g.add(C(0.035, 0.035, 0.03, 0x1a1a1a, 0.4 + dx, top + 0.03, 0.17, { seg: 14 })));
      g.add(torus(0.07, 0.006, 0x1a1a1a, 0.4, top + 0.045, 0.17, { arc: PI, ry: 0 }));
      g.add(B(0.22, 0.012, 0.16, 0x4a2a1a, -0.3, top + 0.006, 0.16, { ry: 0.1 }));
      g.add(S(0.2, 0.14, T.paper('table'), -0.3, top + 0.013, 0.16, { rx: -PI / 2, rz: -0.1 }));
      [-0.3, 0.1].forEach((x) => { g.add(B(0.2, 0.28, 0.2, 0, x, 0.14 + 0.03, -0.05, { mat: gmat(0xb8c8c0, 0.45), ink: false })); g.add(B(0.18, 0.14, 0.18, 0x5a4a30, x, 0.1, -0.05, { ink: false })); });
      g.add(tube([[-0.3, top + 0.55, -0.3], [-0.3, 1.1, -0.33], [-0.2, 1.36, -0.33]], 0.004, 0x8c8f8c, { ink: false }));
      g.add(B(0.1, 0.14, 0.04, K.cream, -0.5, 1.2, -0.33));
      return at(g, 0.05, top + 0.02, 0.15);
    },
  });

  R('tower-plan', {
    name: '등대 단면도·장치 무게표(게시물)', room: '6 무전실(서벽)', kind: 'wall', size: [0.66, 0.9, 0.03],
    desc: '게임 장치(원작에서는 三田村이 말로 알려 준다: 3절 「一トンはあるでしょう」 「八十貫は充分」, 東屋 「三十メートル」). 나무 액자에 넣은 청사진풍 「汐巻燈臺縱斷面圖」: 탑 단면과 나선계단, 가운데 分銅筒, 등실과 데키, 치수 「三〇米」, 아래 표 「燈器及臺枠　約一噸」 「分銅　八十貫以上」 「分銅捲揚　一日一回」. 중심 높이 1.55m.',
    build: () => {
      const g = grp(), cy = 1.55;
      g.add(B(0.66, 0.9, 0.025, K.woodD, 0, cy, 0.0125));
      g.add(S(0.6, 0.84, tex('plan', 300, 420, (x, w, h) => {
        x.fillStyle = '#e9e2cf'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#1e2a44'; x.font = `bold 20px ${FM}`; x.textAlign = 'center'; x.fillText('시오마키 등대 종단면도', w / 2, 30);
        x.strokeStyle = '#1e2a44'; x.lineWidth = 2;
        x.beginPath(); x.moveTo(110, 330); x.lineTo(122, 90); x.moveTo(190, 330); x.lineTo(178, 90); x.stroke();
        x.strokeRect(120, 60, 60, 30); x.beginPath(); x.moveTo(100, 90); x.lineTo(200, 90); x.stroke();
        x.beginPath(); x.moveTo(150, 92); x.lineTo(150, 330); x.stroke();
        x.lineWidth = 1; for (let i = 0; i < 20; i++) { const y = 320 - i * 12; x.beginPath(); x.moveTo(126, y); x.lineTo(174, y - 6); x.stroke(); }
        x.fillStyle = '#1e2a44'; x.fillRect(146, 100, 8, 8);
        x.beginPath(); x.moveTo(220, 90); x.lineTo(220, 330); x.stroke(); x.font = `14px ${FM}`; x.save(); x.translate(236, 210); x.fillText('30 m', 0, 0); x.restore();
        x.font = `12px ${FM}`; x.fillText('추 원통', 80, 200); x.fillText('등실', 80, 75);
        x.textAlign = 'left'; x.font = `13px ${FM}`;
        ['등명기와 받침틀  약 1톤', '추  80관 이상', '추 감아올림  하루 1회'].forEach((s, i) => x.fillText(s, 40, 360 + i * 20));
      }), 0, cy, 0.027));
      g.add(B(0.62, 0.86, 0.004, 0, 0, cy, 0.031, { mat: gmat(K.glass, 0.12), ink: false }));
      return g;
    },
  });

  // ======================================================================
  // 8 風間 관사(안): 현관, 다다미, 맹장지·장지, 벽장, 살림
  // ======================================================================
  const tatamiTex = (vert) => tex(vert ? 'tatami-v' : 'tatami-h', 128, 256, (x, w, h) => {   // 바랜 골풀 다다미와 검은 무명 테두리(긴 변)
    x.fillStyle = '#c8b87a'; x.fillRect(0, 0, w, h);
    const r = rng(vert ? 5 : 6);
    for (let i = 0; i < 64; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '90,80,40' : '230,220,170'},${0.08 + r() * 0.1})`; if (vert) x.fillRect(0, i * h / 64, w, 2); else x.fillRect(i * w / 64, 0, 1, h); }
    x.fillStyle = '#2a2a2a'; if (vert) { x.fillRect(0, 0, 8, h); x.fillRect(w - 8, 0, 8, h); } else { x.fillRect(0, 0, w, 8); x.fillRect(0, h - 8, w, 8); }
    speck(x, w, h, 40, '#6a5a30', 2, 9, 0.05, 0.2);
  });
  const tsuchiMat = () => tmat('tsuchi', 256, 128, (x, w, h) => { x.fillStyle = '#b49a72'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#8a7250', 1.2, 3, 0.15, 0.4); });
  const fusumaMat = () => tmat('fusuma', 128, 256, (x, w, h) => { x.fillStyle = '#d8cfb8'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,130,90,.35)'; x.lineWidth = 2; for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(16 + i * 32, 16 + j * 32, 10, 0, 7); x.stroke(); } speck(x, w, h, 60, '#8a7a5a', 2, 4, 0.05, 0.2); });
  R('tatami-6jo', {
    name: '다다미 6첩 바닥', room: '8 風間 관사(茶の間 / ミドリの部屋)', kind: 'floor', size: [3.52, 0.055, 2.64],
    desc: '4절 「どこの部屋にもいやしなかった」 — 風間 관사의 방들(원작에 생김새 없음, 쇼와 초기 관사의 江戸間 6첩, 고증 추정). 다다미 여섯 장(한 장 1.76×0.88m, 두께 5.5cm)을 네 귀가 한 점에 모이지 않게 깔았다: 바랜 골풀 결과 검은 무명 테두리(畳縁).',
    build: () => {
      const g = grp(), th = 0.055;
      const mh = MC.tth || (MC.tth = T.mat(0xffffff, { map: tatamiTex(false) })), mv = MC.ttv || (MC.ttv = T.mat(0xffffff, { map: tatamiTex(true) }));
      [[0, 0, 1], [1.76, 0, 1], [0.88, 0.88, 1], [0.88, 1.76, 1], [0, 0.88, 0], [2.64, 0.88, 0]].forEach(([x0, z0, hz]) => {
        const w = hz ? 1.76 : 0.88, d = hz ? 0.88 : 1.76;
        g.add(B(w - 0.004, th, d - 0.004, 0, x0 + w / 2 - 1.76, th / 2, z0 + d / 2 - 1.32, { mat: hz ? mh : mv, t: 0.002 }));
      });
      return g;
    },
  });

  R('fusuma-wall', {
    name: '맹장지·장지 칸막이 한 칸 반(3.52m)', room: '8 風間 관사(방 사이 / 남쪽 창)', kind: 'wall', size: [3.73, 2.4, 0.11],
    desc: '茶の間와 ミドリの部屋 사이의 맹장지 네 짝(한 짝 0.88×1.74m), 위아래 敷居·鴨居, 長押, 위의 흙벽(小壁, 聚楽색), 양끝 기둥 10.5cm 각(고증 추정). 맹장지는 바랜 唐紙 무늬에 검은 옻칠 테와 둥근 손잡이. 상태: o.shoji = 남쪽 창의 장지(격자에 창호지)로 바꿈, o.open = 둘째 짝을 첫째 짝 위로 밀어 연 상태(틈 너머 옆방).',
    build: (o = {}) => {
      const g = grp(), W = 3.52, ph = 1.74, pw = 0.88;
      [-1, 1].forEach((s) => g.add(B(0.105, 2.4, 0.105, K.hinoki, s * (W / 2 + 0.0525), 1.2, 0.06)));
      g.add(B(W, 0.04, 0.105, K.hinoki, 0, 0.02, 0.06)); g.add(B(W, 0.06, 0.105, K.hinoki, 0, 1.79, 0.06));
      g.add(B(W, 0.1, 0.03, K.hinoki, 0, 1.92, 0.105));
      g.add(B(W, 0.58, 0.06, 0, 0, 2.11, 0.04, { mat: tsuchiMat() }));
      const fm = fusumaMat();
      const sm = tmat('shoji', 128, 256, (x, w, h) => { x.fillStyle = '#ece6d6'; x.fillRect(0, 0, w, h); x.fillStyle = '#9a7a55'; for (let i = 0; i <= 3; i++) x.fillRect(i * (w - 4) / 3, 0, 4, h); for (let j = 0; j <= 8; j++) x.fillRect(0, j * (h - 4) / 8, w, 4); });
      for (let i = 0; i < 4; i++) {
        let x = -W / 2 + pw / 2 + i * pw; const z = i % 2 ? 0.035 : 0.08;
        if (o.open && i === 1) x -= pw * 0.85;
        g.add(B(pw - 0.01, ph, 0.02, 0, x, 0.04 + ph / 2, z, { mat: o.shoji ? sm : fm, t: 0.003 }));
        if (!o.shoji) {
          [[pw, 0.02, 0, ph / 2 - 0.01], [pw, 0.02, 0, -ph / 2 + 0.01], [0.02, ph, -pw / 2 + 0.01, 0], [0.02, ph, pw / 2 - 0.01, 0]].forEach(([w, h, dx, dy]) => g.add(B(w, h, 0.024, 0x1a1414, x + dx, 0.04 + ph / 2 + dy, z, { ink: false })));
          g.add(C(0.03, 0.03, 0.006, 0x3a3020, x + (i % 2 ? -1 : 1) * (pw / 2 - 0.09), 0.9, z + 0.013, { rx: PI / 2, seg: 14, ink: false }));
        }
      }
      return g;
    },
  });

  R('oshiire', {
    name: '벽장과 이불·짐', room: '8 風間 관사(ミドリの部屋 북벽)', kind: 'wall', size: [1.97, 2.4, 0.85],
    desc: 'ミドリの部屋의 한 칸 벽장(폭 1.76m, 깊이 0.8m, 고증 추정): 맹장지 두 짝, 가운데 선반(中段) 위에 갠 이불 셋(줄무늬 무명, 붉은 격자 여자 이불, 흰 홑청), 아래에 버들고리(柳行李)와 보자기 꾸러미 — 横浜에서 돌아올 때 들고 온 짐(게임 창작, 정독 노트 10-2). 상태: o.open = 오른쪽 짝을 왼쪽으로 밀어 연 상태.',
    build: (o = {}) => {
      const g = grp(), W = 1.76, D = 0.8, w = 0x9a7a55;
      [-1, 1].forEach((s) => g.add(B(0.105, 2.4, 0.105, K.hinoki, s * (W / 2 + 0.0525), 1.2, D - 0.0525)));
      g.add(B(W, 0.02, D, w, 0, 0.01, D / 2)); g.add(B(W, 0.03, D, w, 0, 0.75, D / 2)); g.add(B(W, 0.02, D, w, 0, 1.79, D / 2));
      g.add(B(W, 1.8, 0.02, 0xb8a27a, 0, 0.9, 0.01)); [-1, 1].forEach((s) => g.add(B(0.02, 1.8, D, 0xb8a27a, s * (W / 2 - 0.01), 0.9, D / 2)));
      g.add(B(W, 0.06, 0.105, K.hinoki, 0, 1.79, D - 0.0525));
      g.add(B(W + 0.21, 0.6, 0.06, 0, 0, 2.1, D - 0.04, { mat: tsuchiMat() }));
      [[0x2c3a5a, 0.0, 0.16], [0x8a2a2a, 0.0, 0.14], [0xe6e2d6, 0.0, 0.1]].forEach(([c, x, h], k) => g.add(lump(1.1, h, 0.62, c, -0.25 + x, 0.765 + 0.08 + k * 0.15, 0.42, 130 + k, { amp: 0.12, edges: false })));
      g.add(B(0.6, 0.3, 0.42, 0xb89a62, 0.45, 0.17, 0.4, { mat: tmat('kori', 128, 128, (x, wd, h) => { x.fillStyle = '#b89a62'; x.fillRect(0, 0, wd, h); x.strokeStyle = 'rgba(90,64,30,.5)'; for (let i = 0; i < wd; i += 4) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } }) }));
      g.add(lump(0.45, 0.25, 0.35, 0x5a3a5a, -0.4, 0.145, 0.45, 135, { amp: 0.25, edges: false }));
      g.add(B(0.06, 0.03, 0.2, 0x5a3a5a, -0.4, 0.27, 0.45, { ry: 0.6, ink: false }));
      const fm = fusumaMat();
      [[-W / 4, D + 0.0], [o.open ? -W / 4 + 0.05 : W / 4, D + 0.04]].forEach(([x, z]) => { g.add(B(W / 2, 1.72, 0.02, 0, x, 0.03 + 0.86, z, { mat: fm, t: 0.003 })); g.add(C(0.028, 0.028, 0.006, 0x3a3020, x + 0.32 * Math.sign(x || 1), 0.9, z + 0.013, { rx: PI / 2, seg: 14, ink: false })); });
      return g;
    },
  });

  R('genkan', {
    name: '관사 현관', room: '8 風間 관사(북서 모서리)', kind: 'floor', size: [1.8, 2.06, 1.66],
    desc: '2절 風間이 관사 현관에 나가 탑 꼭대기를 올려다본 곳, 4절 東屋 「お隣の風間さんの官舎へ、ちょっと失礼して上らしてもらったんだ」. 쇼와 초기 관사 현관(고증 추정): 앞(+z)의 유리 격자 미닫이 두 짝, 씻어낸 자갈 콘크리트 토방(土間, 1.8×1.0m), 한 단 디딤판(式台, 높이 22cm), 마루 높이 45cm의 上がり框, 오른쪽 신발장. 토방에 급히 벗어 던진 남자 구두(모래 묻음)와 마당 게다. 상태: o.open = 한 짝을 연 상태.',
    build: (o = {}) => {
      const g = grp(), w = K.hinoki;
      g.add(B(1.8, 0.05, 1.0, 0, 0, 0.025, 0.3, { mat: concMat('doma', '#8a8478') }));
      g.add(B(1.8, 0.22, 0.3, w, 0, 0.11, -0.35));
      g.add(B(1.8, 0.45, 0.3, 0xa08060, 0, 0.225, -0.65));
      g.add(B(1.8, 0.04, 0.06, 0x6a4a30, 0, 0.45, -0.52));
      g.add(B(0.4, 0.9, 0.34, K.varnish, 0.7, 0.5, 0.25));
      [0.18, 0.62].forEach((y) => g.add(B(0.38, 0.4, 0.01, 0x5a3a22, 0.7, 0.05 + y + 0.2 - 0.2, 0.425, { ink: false })));
      [-1, 1].forEach((s) => g.add(B(0.08, 2.0, 0.08, w, s * 0.9 - s * 0.04, 1.0, 0.8)));
      g.add(B(1.8, 0.06, 0.08, w, 0, 2.03, 0.8)); g.add(B(1.8, 0.03, 0.08, w, 0, 0.065, 0.8));
      [[-0.43, 0.78], [o.open ? -0.38 : 0.43, 0.83]].forEach(([x, z]) => g.add(B(0.86, 1.92, 0.03, 0, x, 1.04, z, { mat: winMat('genkan', false, 3, 5) })));
      [[-0.3, 0.45, 0.4], [-0.15, 0.55, -0.5]].forEach(([x, z, ry]) => { g.add(B(0.1, 0.07, 0.27, 0x1a1412, x, 0.085, z, { ry })); g.add(B(0.1, 0.03, 0.1, 0x1a1412, x, 0.065, z + 0.12 * Math.cos(ry), { ry })); });
      [-0.05, 0.05].forEach((dx) => g.add(B(0.09, 0.03, 0.22, 0xa08060, 0.2 + dx * 1.2, 0.065, 0.55)));
      return centerXZ(g);
    },
  });

  R('chabudai', {
    name: '둥근 밥상과 찻그릇', room: '8 風間 관사(茶の間)', kind: 'floor', size: [0.75, 0.42, 0.75],
    desc: '茶の間의 접이식 둥근 밥상(지름 75cm, 높이 33cm, 고증 추정): 느티나무 상판, 다리 넷과 앞치마 테. 위에 식은 차가 남은 흙빛 찻주전자(急須), 찻잔 둘(하나는 엎어짐), 차통. 風間이 딸과 마주 앉던 자리.',
    build: () => {
      const g = grp(), w = 0x7a5232;
      g.add(C(0.375, 0.375, 0.025, w, 0, 0.32, 0, { seg: 32 }));
      g.add(openCyl(0.3, 0.06, dmat(w), 0.277, 0, PI * 2, 24));
      [0, 1, 2, 3].forEach((i) => { const [x, z] = pol(0.27, i * PI / 2 + PI / 4); g.add(B(0.035, 0.26, 0.035, w, x, 0.13, z)); });
      g.add(lathe([[0, 0], [0.04, 0.0], [0.055, 0.03], [0.05, 0.06], [0.03, 0.07], [0, 0.07]], 0x6a4a3a, -0.08, 0.333, 0.05, { seg: 16 }));
      g.add(tube([[-0.03, 0.37, 0.05], [0.0, 0.38, 0.06], [0.01, 0.395, 0.06]], 0.006, 0x6a4a3a));
      g.add(C(0.008, 0.008, 0.08, 0x6a4a3a, -0.08, 0.36, -0.01, { rx: PI / 2, ry: 0.4, seg: 6 }));
      g.add(lathe([[0, 0], [0.025, 0], [0.033, 0.06], [0.03, 0.06], [0.022, 0.006], [0, 0.006]], 0xd8d0c0, 0.12, 0.333, -0.08, { seg: 14 }));
      g.add(lathe([[0, 0], [0.025, 0], [0.033, 0.06], [0, 0.06]], 0xd8d0c0, 0.16, 0.36, 0.12, { seg: 14, rz: PI / 2 }));
      g.add(C(0.03, 0.03, 0.09, 0x2a3a2a, -0.2, 0.378, -0.15, { seg: 14 }));
      return at(g, 0.05, 0.34, 0.1);
    },
  });

  R('hibachi', {
    name: '둥근 화로와 쇠 주전자', room: '8 風間 관사(茶の間)', kind: 'floor', size: [0.42, 0.53, 0.42],
    desc: '茶の間의 瀬戸 도자기 둥근 화로(지름 42cm, 높이 30cm, 남색 그림, 고증 추정): 재, 숯불, 쇠 삼발이(五徳) 위의 무쇠 주전자(鉄瓶), 꽂아 둔 부젓가락(火箸). 초여름이지만 해무의 밤은 차다. 상태: o.lit(기본 켜짐: 숯불이 붉게 빛남).',
    build: (o = {}) => {
      const g = grp(), lit = o.lit !== false;
      g.add(lathe([[0, 0], [0.17, 0], [0.2, 0.04], [0.21, 0.2], [0.2, 0.28], [0.18, 0.3], [0.17, 0.29], [0.18, 0.27], [0.19, 0.2], [0.18, 0.06], [0, 0.06]], 0, 0, 0, 0, { mat: tmat('seto', 256, 64, (x, w, h) => { x.fillStyle = '#e6e2d6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a3a6a'; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(16 + i * 32, 34, 10, 0, 7); x.stroke(); x.beginPath(); x.moveTo(i * 32, 54); x.lineTo(i * 32 + 32, 54); x.stroke(); } }), seg: 28, t: 0.005 }));
      g.add(C(0.175, 0.175, 0.01, 0x8a8680, 0, 0.24, 0, { seg: 24, ink: false }));
      [[0.03, 0.02], [-0.04, 0.03], [0.0, -0.04]].forEach(([x, z], i) => g.add(lump(0.05, 0.03, 0.04, lit ? 0xa8401e : 0x1e1a18, x, 0.255, z, 140 + i, { mat: lit ? lmat(0xa8401e) : undefined, edges: false })));
      [0, 1, 2].forEach((i) => { const [x, z] = pol(0.1, i * 2 * PI / 3); g.add(C(0.006, 0.006, 0.08, K.ironD, x, 0.28, z, { seg: 6, ink: false })); });
      g.add(torus(0.1, 0.006, K.ironD, 0, 0.32, 0, { rx: PI / 2 }));
      g.add(lathe([[0, 0], [0.08, 0.0], [0.11, 0.04], [0.105, 0.09], [0.06, 0.12], [0.03, 0.12], [0.03, 0.13], [0, 0.13]], 0x2a2624, 0, 0.32, 0, { seg: 20 }));
      g.add(tube([[0.09, 0.39, 0], [0.13, 0.42, 0], [0.15, 0.45, 0]], 0.01, 0x2a2624));
      g.add(torus(0.08, 0.006, 0x2a2624, 0, 0.45, 0, { arc: PI }));
      [-0.01, 0.01].forEach((dz) => g.add(C(0.004, 0.003, 0.3, 0x5a5c5e, -0.13, 0.38, -0.08 + dz, { rz: 0.35, seg: 6, ink: false })));
      return g;
    },
  });

  R('kyodai', {
    name: '미도리의 경대', room: '8 風間 관사(ミドリの部屋)', kind: 'floor', size: [0.5, 0.85, 0.37],
    desc: 'ミドリの部屋의 작은 경대(고증 추정: 쇼와 초기 서민 집의 서랍 둘 달린 경대). 오동나무 서랍함(0.5×0.3×0.35m), 두 기둥 사이 축에 걸린 둥근 거울, 거울을 덮은 무늬 천(鏡掛け), 위에 분갑과 화장수 병, 빗. 거울 테에 그림엽서(yokohama-postcard)를 꽂을 자리. 상태: o.covered === false 이면 덮개를 걷은 거울, o.open = 아래 서랍을 연 상태(안에 반짇고리 실패).',
    build: (o = {}) => {
      const g = grp(), w = 0xb08a60;
      g.add(B(0.5, 0.3, 0.35, w, 0, 0.15, 0));
      [0.08, 0.22].forEach((y, i) => { const dz = o.open && i === 0 ? 0.15 : 0; g.add(B(0.46, 0.12, 0.012, 0x9a7650, 0, y, 0.176 + dz)); g.add(C(0.012, 0.012, 0.02, K.brass, 0, y, 0.19 + dz, { rx: PI / 2, ink: false })); if (dz) g.add(B(0.44, 0.1, 0.15, 0x9a7650, 0, y - 0.005, 0.1)); });
      [-0.17, 0.17].forEach((x) => g.add(B(0.03, 0.55, 0.03, w, x, 0.575, -0.05)));
      g.add(M(new THREE.CylinderGeometry(0.15, 0.15, 0.025, 28), 0, 0, 0.62, -0.05, { mat: T.mat(w), rx: PI / 2 + 0.1 }));
      g.add(M(new THREE.CylinderGeometry(0.13, 0.13, 0.005, 28), 0, 0, 0.62, -0.035, { mat: T.mat(0xb8c4c8), rx: PI / 2 + 0.1, ink: false }));
      if (o.covered !== false) g.add(B(0.34, 0.5, 0.01, 0, 0, 0.6, -0.02, { mat: tmat('kyo-cover', 128, 192, (x, wd, h) => { x.fillStyle = '#8a2a3a'; x.fillRect(0, 0, wd, h); x.fillStyle = 'rgba(240,220,200,.7)'; for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(16 + i * 32 + (j % 2) * 16, 16 + j * 32, 7, 0, 7); x.fill(); } }), rx: 0.08, t: 0.003 }));
      g.add(C(0.035, 0.035, 0.03, 0xe8d8c8, 0.15, 0.315, 0.08, { seg: 14 }));
      g.add(lathe([[0, 0], [0.02, 0], [0.02, 0.06], [0.008, 0.075], [0.008, 0.09], [0, 0.09]], 0, -0.16, 0.3, 0.1, { mat: gmat(0xc8e0d8, 0.6), seg: 12, ink: false }));
      g.add(B(0.09, 0.008, 0.035, 0x3a2a1a, 0.02, 0.304, 0.12, { ry: 0.3 }));
      return at(g, 0.0, 0.31, 0.06);
    },
  });

  R('futon', {
    name: '걷힌 채 빈 잠자리', room: '8 風間 관사(ミドリの部屋)', kind: 'floor', size: [1.36, 0.32, 1.96],
    desc: '2절 風間 「今夜はわたしの横着娘が少しばかり加減が悪いので」, 4절 東屋 「どこの部屋にもいやしなかった」. 깔아 둔 요(흰 홑청, 1.0×1.9m)와 반쯤 걷어 젖힌 銘仙 무늬 이불, 메밀껍질 베개(括り枕) — 몸이 안 좋다며 누웠던 자리가 비어 있다(게임 연출, 고증 추정). 상태: o.empty === false 이면 이불을 반듯이 덮은 상태.',
    build: (o = {}) => {
      const g = grp(), empty = o.empty !== false;
      g.add(B(1.0, 0.08, 1.9, 0xe6e2d6, 0, 0.04, 0, { t: 0.004 }));
      const km = tmat('meisen', 128, 256, (x, w, h) => { x.fillStyle = '#7a2a4a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(230,190,120,.6)'; for (let j = 0; j < 10; j++) for (let i = 0; i < 4; i++) { x.save(); x.translate(16 + i * 32 + (j % 2) * 16, 12 + j * 26); x.rotate(0.6); x.fillRect(-8, -3, 16, 6); x.restore(); } });
      if (empty) {
        g.add(B(1.3, 0.1, 0.95, 0, 0.1, 0.13, 0.5, { mat: km, ry: 0.06, t: 0.004 }));
        g.add(B(1.3, 0.1, 0.5, 0, 0.12, 0.2, 0.1, { mat: km, rx: -0.25, ry: 0.06, t: 0.004 }));
      } else g.add(B(1.3, 0.12, 1.5, 0, 0, 0.14, 0.2, { mat: km, t: 0.004 }));
      g.add(C(0.07, 0.07, 0.38, 0xd8d0b8, 0, 0.15, -0.8, { rz: PI / 2, seg: 14 }));
      g.add(B(0.25, 0.005, 0.12, 0xe8e2d0, 0, 0.222, -0.8, { ink: false }));
      if (empty) g.add(decal(0.4, 0.5, stainTex('futon-dent', '#bdb6a6', 6, 3), -0.05, 0.082, -0.35, { rx: -PI / 2 }));
      return g;
    },
  });

  R('sewing-box', {
    name: '반짇고리와 짓다 만 배냇저고리', room: '8 風間 관사(ミドリの部屋)', kind: 'hand', size: [0.72, 0.28, 0.33],
    desc: '5절 三田村 「子供は孕む、情夫には捨てられたということになって、半年ほど前に」 돌아온 ミドリ의 사정을 말없이 보여 주는 게임 단서(원작에 없는 창작): 서랍 셋 달린 오동나무 반짇고리(위에 바늘꽂이), 옆에 펼쳐 둔 흰 무명 배냇저고리(産着) — 아기 옷에 쓰던 삼잎(麻の葉) 무늬, 꿰매다 만 소매에 바늘과 실, 손가위(握り鋏). 출산을 직접 보여 주지 않고 「곧 태어날 아이가 있었다」는 것만 알린다. 상태: o.open = 위 서랍을 연 상태(실패와 단추).',
    build: (o = {}) => {
      const g = grp(), w = 0xb89a72;
      g.add(B(0.32, 0.2, 0.24, w, -0.15, 0.1, 0));
      [0.04, 0.1, 0.16].forEach((y, i) => { const dz = o.open && i === 2 ? 0.1 : 0; g.add(B(0.3, 0.05, 0.01, 0xa0825a, -0.15, y, 0.122 + dz)); g.add(C(0.008, 0.008, 0.012, K.brass, -0.15, y, 0.13 + dz, { rx: PI / 2, ink: false })); });
      g.add(lump(0.1, 0.05, 0.08, 0x8a2a2a, -0.2, 0.225, 0.0, 150, { amp: 0.15, edges: false }));
      [0, 1, 2].forEach((i) => g.add(C(0.0008, 0.0008, 0.04, 0xd0d0d0, -0.22 + i * 0.02, 0.26, 0.01, { rz: 0.3, ink: false, seg: 4 })));
      const asa = tmat('asanoha', 256, 256, (x, wd, h) => {   // 삼잎 무늬: 육각 별을 이어 그린 선
        x.fillStyle = '#f2efe6'; x.fillRect(0, 0, wd, h); x.strokeStyle = 'rgba(90,120,160,.55)'; x.lineWidth = 1.5;
        const s = 32, hh = s * Math.sqrt(3) / 2;
        for (let j = -1; j < h / hh + 1; j++) for (let i = -1; i < wd / s + 1; i++) { const cx = i * s + (j % 2) * s / 2, cy = j * hh; for (let k = 0; k < 6; k++) { const a = k * PI / 3; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * s / 2, cy + Math.sin(a) * s / 2); x.stroke(); } }
      });
      g.add(B(0.26, 0.006, 0.3, 0, 0.17, 0.003, 0.0, { mat: asa, t: 0.002 }));
      g.add(B(0.48, 0.006, 0.12, 0, 0.17, 0.006, -0.08, { mat: asa, t: 0.002 }));
      g.add(tube([[0.33, 0.01, -0.06], [0.36, 0.03, -0.03], [0.38, 0.012, 0.03], [0.34, 0.01, 0.08]], 0.0008, 0xc8b8a0, { ink: false }));
      g.add(C(0.0007, 0.0007, 0.04, 0xd0d0d0, 0.33, 0.011, -0.06, { rx: PI / 2, ry: 0.7, ink: false, seg: 4 }));
      g.add(tube([[0.0, 0.004, 0.14], [0.02, 0.004, 0.18], [0.05, 0.004, 0.14], [0.03, 0.004, 0.1]], 0.003, 0x5a5c5e, { ink: false }));
      return centerXZ(g);
    },
  });

  R('yokohama-postcard', {
    name: '요코하마 그림엽서(보내지 않은 것)', room: '8 風間 관사(경대 거울 테)', kind: 'hand', size: [0.14, 0.002, 0.09],
    desc: '5절 三田村 「なんでもその後、横浜あたりでどうにかやっていたそうですが」(ミドリ의 과거)를 보여 주는 게임 창작 단서. 쇼와 초기 채색 그림엽서: 앞면 「(横濱名所)山下公園ヨリ港ヲ望ム」 — 부두와 굴뚝 하나의 화물선, 손으로 칠한 하늘. 뒷면 「郵便はかき」(전쟁 전 표기), 우표 없이 보내지 않은 채, 연필로 쓴 배 이름 「北洋丸」을 몇 번이고 그어 지웠다(배 이름은 게임 설정 — 화물선 機関士의 배). 상태: o.back = 뒷면이 위.',
    build: (o = {}) => {
      const g = grp();
      const front = tex('pc-front', 280, 180, (x, w, h) => {
        const sky = x.createLinearGradient(0, 0, 0, h * 0.55); sky.addColorStop(0, '#c9a98a'); sky.addColorStop(1, '#e8d8b8'); x.fillStyle = sky; x.fillRect(0, 0, w, h);
        x.fillStyle = '#6a8a8a'; x.fillRect(0, h * 0.55, w, h * 0.45);
        x.fillStyle = '#3a3a3a'; x.fillRect(150, h * 0.42, 100, 22); x.fillRect(190, h * 0.3, 14, 22); x.fillStyle = '#8a2a1e'; x.fillRect(190, h * 0.3, 14, 5);
        x.fillStyle = '#5a4a3a'; x.fillRect(0, h * 0.62, 130, 14); for (let i = 0; i < 6; i++) x.fillRect(10 + i * 22, h * 0.55, 4, 20);
        x.fillStyle = '#2a2520'; { const cap = '(요코하마 명소) 야마시타 공원에서 바라본 항구'; let f = 13; do { x.font = `${f}px ${FM}`; } while (x.measureText(cap).width > w - 20 && --f > 8); x.fillText(cap, 10, h - 10); }
        x.strokeStyle = '#efe8d6'; x.lineWidth = 6; x.strokeRect(0, 0, w, h);
      });
      const back = tex('pc-back', 280, 180, (x, w, h) => {
        x.fillStyle = '#ece4cf'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a2a1e'; x.font = `bold 16px ${FM}`; x.textAlign = 'center'; x.fillText('우편엽서', w / 2, 22);
        x.strokeStyle = '#7a2a1e'; x.strokeRect(w - 54, 10, 40, 48); x.beginPath(); x.moveTo(14, h * 0.45); x.lineTo(w - 14, h * 0.45); x.stroke();
        x.fillStyle = '#4a4a4a'; x.font = `14px ${FM}`; vt(x, '호쿠요마루', 80, 86, 14, 1.05);
        x.strokeStyle = 'rgba(40,40,40,.8)'; x.lineWidth = 2; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(66 + i * 2, 80 + i * 3); x.lineTo(96 - i * 2, 150 - i * 2); x.stroke(); }
      });
      g.add(B(0.14, 0.0015, 0.09, K.paper, 0, 0.00075, 0, { t: 0.0008 }));
      g.add(S(0.139, 0.089, o.back ? back : front, 0, 0.0017, 0, { rx: -PI / 2 }));
      g.add(S(0.139, 0.089, o.back ? front : back, 0, -0.0002 + 0.0001, 0, { rx: PI / 2 }));
      return g;
    },
  });

  R('hanging-lamp', {
    name: '젖빛 유리갓 매단 전등', room: '0 시험소 / 8 風間 관사', kind: 'floor', size: [0.34, 0.6, 0.34],
    desc: '쇼와 초기 집과 연구소의 천장 전등(고증 추정): 천장 받침(ローゼット), 꼬인 무명 피복 전선 45cm, 乳白 유리 갓(지름 34cm), 백열전구(40W 상당, 따뜻한 빛 #ffe2a8). 천장 높이 2.4m 기준으로 바닥에서 1.8~2.4m 사이에 떠 있다(o.ceil로 천장 높이 변경). 상태: o.lit(기본 켜짐).',
    build: (o = {}) => {
      const g = grp(), top = o.ceil || 2.4, lit = o.lit !== false;
      g.add(C(0.05, 0.06, 0.03, 0xe6e2d6, 0, top - 0.015, 0, { seg: 14 }));
      g.add(C(0.004, 0.004, 0.45, 0x3a3020, 0, top - 0.255, 0, { seg: 6, ink: false }));
      g.add(C(0.02, 0.02, 0.05, K.brassD, 0, top - 0.5, 0, { seg: 10 }));
      g.add(lathe([[0.03, 0.06], [0.08, 0.05], [0.14, 0.02], [0.17, 0]], 0, 0, top - 0.6, 0, { mat: lit ? MC.shadeL || (MC.shadeL = new THREE.MeshBasicMaterial({ color: 0xf4ead2, side: THREE.DoubleSide })) : dmat(0xe8e4d8), seg: 24 }));
      if (lit) g.add(glowBall(0.03, 0xffe2a8, 0, top - 0.56, 0)); else g.add(T.ball(0.03, 0xd8d4c4, 0, top - 0.56, 0, { ink: false }));
      return g;
    },
  });
})();
