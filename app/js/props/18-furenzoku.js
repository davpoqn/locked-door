// 〈불연속〉 소품 — 원작: 不連続殺人事件 (坂口安吾, 1947~48). 근거: research/originals/18-furenzoku.md, design/themes/18-furenzoku.md
// 무대: 昭和22년(1947) 7~8월, 本州 산골 N村의 酒造家 歌川家(약 150년 된 母屋 + 1932년 무렵의 라이트식 철근콘크리트 洋館 離れ).
// 원작 평면도(5장 삽화)를 보지 못해 방 배치는 본문 서술로 다시 짰다(설계서 1-2). 치수가 원작에 없는 것은 1947년 일본의 실제 물건 치수로 정했다.
// 수위: 사람·시신·피·독을 마시는 장면은 만들지 않는다. 독은 ‘흰 가루 흔적’까지만 둔다. 멸칭은 소품 글자에 쓰지 않는다.
(() => {
  const T = G.Toon;
  const ID = '18-furenzoku';
  G.PropLib.theme(ID, { title: '불연속', desc: '昭和22년(1947) 여름, 산골 酒造家 歌川家의 라이트식 洋館. 초대받지 않은 손님, 침대 밑의 방울, 이 빠진 커피잔, 그리고 8월 9일.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(실제 재료 색) ----------
  const K = {
    oya: 0xa7a48c, oyaD: 0x85836c, miso: 0x6e5a3e,
    stucco: 0xd6cdb6, scratch: 0x8a5b3d, plaster: 0xe4dcc8, plasterO: 0xd3c9b0, tileW: 0xe8e6dc, terrazzo: 0x8d8a80,
    nara: 0x74522f, naraL: 0x9a7448, parquet: 0x8a6440, parquetD: 0x6f4e30, walnut: 0x4f3826, walnutD: 0x3a2818,
    enji: 0x6e2f2a, enjiL: 0x8a4a3a, leather: 0x5a3b2a, cushion: 0x6b6a45, linen: 0xd9cfb6, sheetW: 0xece8dc, blanket: 0x7a6e5e,
    sugi: 0x9a6d47, sugiD: 0x6d4b30, sugiG: 0x7d7166, hinoki: 0xc8a676, hinokiO: 0xa8885e, keyaki: 0x80522f,
    lacq: 0x231d1a, shu: 0xa33b2c, shuD: 0x7a2a20,
    tatami: 0xbba56b, tatamiO: 0xa8845a, heri: 0x2c2a27, juraku: 0xb39874, shoji: 0xebe5d2, fusuma: 0xcbbd98,
    kawara: 0x5a5d61, kawaraD: 0x404246, shikkui: 0xe3dfd4, yakisugi: 0x2b2622,
    alumite: 0xc9b27c, alu: 0xb8bcbf, brass: 0xb08d4a, brassD: 0x86693a, iron: 0x3a3937, ironD: 0x262524, nickel: 0xaeb1b2, copper: 0x8a5a3a, rust: 0x6d4a33, tin: 0x9ea3a4,
    porcelain: 0xeeeae0, chipFace: 0xd8d0bd, gold: 0xc3a24e,
    kon: 0x1f2a44, granite: 0x9d978c, graniteD: 0x7a756b, concrete: 0x9a978d, moss: 0x55603d, mossD: 0x3d4630,
    buna: 0x8f8f86, leaf: 0x4a6a3a, leafD: 0x34482e, sasa: 0x3e5a2e, soil: 0x5d4a37, soilD: 0x463728, path: 0x7a6a52,
    water: 0x2f5a55, waterD: 0x1f3d3a, spray: 0xdfe8e6, kosen: 0xd8d8cc,
    paper: 0xece5d2, paperY: 0xe0d3b2, kraft: 0xa9865a, glass: 0xbfd0cc, black: 0x1b1a1e, white: 0xe9e6dc,
    flame: 0xf2c27a, flameHot: 0xffe3a0, coffee: 0x3a2416, brownGlass: 0x5a3416, felt: 0x2f5e45, red: 0x9a3a32,
  };

  // ---------- 도우미 ----------
  const tk = (...d) => Math.max(0.0015, Math.min(0.016, Math.min(...d) * 0.2));   // 크기에 맞춘 외곽선 두께
  const B = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => T.box(w, h, d, c, x, y, z, Object.assign({ t: tk(w, h, d) }, o));
  const C = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: tk(2 * Math.max(rt, rb), h) }, o));
  const BL = (r, c, x = 0, y = 0, z = 0, o = {}) => T.ball(r, c, x, y, z, Object.assign({ t: tk(2 * r) }, o));
  const grp = (...a) => { const g = new THREE.Group(); a.forEach((c) => g.add(c)); return g; };
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  const piv = (parent, x, y, z, o = {}) => { const p = new THREE.Group(); p.position.set(x, y, z); if (o.rx) p.rotation.x = o.rx; if (o.ry) p.rotation.y = o.ry; if (o.rz) p.rotation.z = o.rz; parent.add(p); return p; };
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  // 임의 지오메트리: 회전은 지오메트리 원점 기준, (x,y,z)는 원래 원점의 자리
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
  const lathe = (pts, c, x, y, z, o = {}) => M(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), o.seg || 24, o.phi0 || 0, o.phiL || PI * 2), c, x, y, z, Object.assign({ edges: false }, o));
  const torus = (R0, r, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(R0, r, o.rs || 8, o.ts || 28, o.arc || PI * 2), c, x, y, z, Object.assign({ edges: false, t: Math.min(0.004, r * 0.5) }, o));
  function tube(pts, r, c, o = {}) {
    const v = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = v.length === 2 ? new THREE.LineCurve3(v[0], v[1]) : new THREE.CatmullRomCurve3(v);
    return M(new THREE.TubeGeometry(curve, o.ts || Math.max(2, (pts.length - 1) * 8), r, o.rs || 6, false), c, 0, 0, 0, Object.assign({ edges: false, t: Math.min(0.004, r * 0.5) }, o));
  }
  function shape(pts) { const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath(); return s; }
  const ext = (shp, depth, c, x, y, z, o = {}) => M(new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: false, curveSegments: o.cs || 8 }), c, x, y, z, Object.assign({ edges: true }, o));
  // 울퉁불퉁한 덩어리(돌·흙·천·덤불). 크기(sx,sy,sz)를 정확히 맞춘다.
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
  const lump = (sx, sy, sz, c, x, y, z, seed, o = {}) => M(lumpGeo(sx, sy, sz, seed, o.detail || 0, o.amp), c, x, y, z, Object.assign({ edges: false, t: tk(sx, sy, sz) * 0.7 }, o));
  const MC = {};
  const gmat = (c, op) => MC['g' + c + '-' + op] || (MC['g' + c + '-' + op] = T.mat(c, { transparent: true, opacity: op, depthWrite: false }));
  const dmat = (c) => MC['d' + c] || (MC['d' + c] = T.mat(c, { side: THREE.DoubleSide }));
  const lmat = (c) => MC['l' + c] || (MC['l' + c] = new THREE.MeshBasicMaterial({ color: c }));
  const S = (w, h, t, x, y, z, o = {}) => T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));
  const flat = (w, d, t, x, y, z, o = {}) => S(w, d, t, x, y, z, Object.assign({ rx: -PI / 2 }, o));   // 바닥에 눕힌 종이(텍스처 위쪽 = 뒤 -z)
  const disc = (r, c, x, y, z, o = {}) => M(new THREE.CircleGeometry(r, o.seg || 28), c, x, y, z, Object.assign({ rx: -PI / 2, ink: false }, o));
  const glow = (c, w, h, d, x, y, z) => T.glow(c, w, h, d, x, y, z);
  const glowBall = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), lmat(c)); m.position.set(x, y, z); return m; };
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
  function groundY(g) {   // 맨 아래를 y=0 에 맞춘다
    const bb = bbOf(g);
    g.children.forEach((c) => { c.position.y -= bb.min.y; });
    return g;
  }
  const settle = (g) => groundY(centerXZ(g));

  // ---------- 텍스처 ----------
  const FM = '"Gowun Batang","AppleMyungjo","Batang",serif';   // 글자를 한국어로 옮겨 한글 글꼴로(12-03)
  const FG = '"Gowun Dodum","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  const FB = '"Gowun Batang","AppleMyungjo","Batang",serif';   // 붓·펜 손글씨 자리(한글 글꼴)
  const FE = '"Courier New",Courier,monospace';
  const FS = 'Georgia,"Times New Roman",serif';
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  const bmatT = (key, w, h, draw) => MC['bt' + key] || (MC['bt' + key] = new THREE.MeshBasicMaterial({ map: tex(key, w, h, draw) }));   // 스스로 밝은 면(창밖 풍경·불 켠 종이)
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  function paperBG(x, w, h, col, seed, o = {}) {
    x.fillStyle = col; x.fillRect(0, 0, w, h);
    speck(x, w, h, Math.round(w * h / 900), o.speck || '#8c7d5e', 1.6, seed, 0.04, 0.14);
    const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(90,70,40,${o.age || 0.2})`);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (o.folds) { x.strokeStyle = 'rgba(80,65,45,.28)'; x.lineWidth = 1.5; o.folds.forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a * w, b * h); x.lineTo(c * w, d * h); x.stroke(); }); }
  }
  // 세로쓰기 한 줄. 손글씨는 o.jit 으로 흔들린다.
  function vtext(x, s, cx, y0, size, o = {}) {
    const gap = o.gap || 1.08, r = o.jit ? rng(o.seed || s.length * 7 + 1) : null;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    let y = y0;
    for (const ch of s) {
      if (ch === ' ' || ch === '　') { y += size * gap * 0.7; continue; }
      let dx = 0, dy = 0, rot = 0, sc = 1;
      if (r) { dx = (r() - 0.5) * size * o.jit; dy = (r() - 0.5) * size * o.jit * 0.5; rot = (r() - 0.5) * o.jit * 0.7; sc = 1 + (r() - 0.5) * o.jit * 0.6; }
      if (ch === '、' || ch === '。') { dx += size * 0.36; dy -= size * 0.36; }
      x.save(); x.translate(cx + dx, y + dy); x.rotate(rot + (ch === 'ー' || ch === '…' ? PI / 2 : 0)); x.scale(sc, sc); x.fillText(ch, 0, 0); x.restore();
      y += size * gap * ((ch === '、' || ch === '。') ? 0.7 : 1);
    }
    return y;
  }
  function scribble(x, cx, y0, y1, size, seed, col = 'rgba(30,25,20,.55)') {   // 읽히지 않는 세로 손글씨 한 줄
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, size * 0.08);
    for (let y = y0; y < y1; y += size * (0.9 + r() * 0.4)) {
      x.beginPath(); x.moveTo(cx - size * 0.35 + r() * size * 0.2, y);
      for (let k = 0; k < 3; k++) x.lineTo(cx + (r() - 0.5) * size * 0.8, y + r() * size * 0.7);
      x.stroke();
    }
  }
  function hscribble(x, x0, x1, cy, size, seed, col = 'rgba(30,25,20,.55)') {   // 읽히지 않는 가로 손글씨 한 줄
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, size * 0.08);
    for (let xx = x0; xx < x1; xx += size * (0.8 + r() * 0.4)) {
      x.beginPath(); x.moveTo(xx, cy - size * 0.3 + r() * size * 0.2);
      for (let k = 0; k < 3; k++) x.lineTo(xx + r() * size * 0.7, cy + (r() - 0.5) * size * 0.8);
      x.stroke();
    }
  }
  function grainLines(x, x0, w, h, n, seed, col = 'rgba(40,25,10,.22)') {
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = 1;
    for (let k = 0; k < n; k++) { const gx = x0 + 2 + r() * (w - 4); x.beginPath(); x.moveTo(gx, 0); x.bezierCurveTo(gx + 4, h * 0.3, gx - 4, h * 0.6, gx + 1, h); x.stroke(); }
  }
  const woodMat = (key, base, seed = 3) => tmat('wood-' + key, 128, 128, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 14, seed); speck(x, w, h, 40, '#1d140c', 1.2, seed, 0.05, 0.15);
  });
  // 판재(세로 널). o.horiz 면 가로 널
  const boardMat = (key, base, n, o = {}) => tmat('board-' + key, 256, 256, (x, w, h) => {
    const r = rng(n * 13 + key.length * 7);
    x.save();
    if (o.horiz) { x.translate(w / 2, h / 2); x.rotate(PI / 2); x.translate(-w / 2, -h / 2); }
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const pw = w / n;
    for (let i = 0; i < n; i++) {
      x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,240,220'},${0.04 + r() * 0.1})`; x.fillRect(i * pw, 0, pw, h);
      grainLines(x, i * pw, pw, h, 5, i * 31 + n);
      x.fillStyle = 'rgba(20,12,6,.5)'; x.fillRect(i * pw, 0, 2, h);
    }
    x.restore();
    if (o.weather) speck(x, w, h, 260, '#2f2a25', 2.4, n + 5, 0.05, 0.22);
  });
  const plasterMat = (key, base, seed, o = {}) => tmat('plaster-' + key, 256, 256, (x, w, h) => {
    const r = rng(seed); x.fillStyle = base; x.fillRect(0, 0, w, h);
    speck(x, w, h, 320, '#8e877b', 1.4, seed, 0.03, 0.1);
    for (let i = 0; i < (o.streak || 0); i++) {
      const gx = r() * w, gr = x.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(80,76,68,0)'); gr.addColorStop(0.3, `rgba(80,76,68,${0.06 + r() * 0.1})`); gr.addColorStop(1, 'rgba(80,76,68,0)');
      x.fillStyle = gr; x.fillRect(gx, 0, 3 + r() * 12, h);
    }
  });
  // 大谷石: 녹회색 바탕에 갈색 구멍(ミソ)이 박힌 응회암
  const oyaMat = () => tmat('oya', 256, 256, (x, w, h) => {
    x.fillStyle = '#a7a48c'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 500, '#c4c1a8', 2, 21, 0.1, 0.35); speck(x, w, h, 300, '#7e7c66', 1.6, 22, 0.1, 0.3);
    const r = rng(23);
    for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(110,90,62,${0.5 + r() * 0.4})`; x.beginPath(); x.ellipse(r() * w, r() * h, 2 + r() * 7, 1.5 + r() * 5, r() * 3, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(70,68,55,.35)'; x.lineWidth = 2; for (let y = 0; y < h; y += 64) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  });
  const parquetMat = () => tmat('parquet', 256, 256, (x, w, h) => {   // 寄木(헤링본에 가까운 바구니 짜기)
    const s = 32, r = rng(31);
    for (let i = 0; i < w / s; i++) for (let j = 0; j < h / s; j++) {
      const v = 120 + r() * 26; x.fillStyle = `rgb(${v + 18 | 0},${v - 14 | 0},${v - 52 | 0})`; x.fillRect(i * s, j * s, s, s);
      x.strokeStyle = 'rgba(40,24,10,.45)'; x.lineWidth = 1;
      for (let k = 1; k < 4; k++) { x.beginPath(); if ((i + j) % 2) { x.moveTo(i * s + k * s / 4, j * s); x.lineTo(i * s + k * s / 4, j * s + s); } else { x.moveTo(i * s, j * s + k * s / 4); x.lineTo(i * s + s, j * s + k * s / 4); } x.stroke(); }
    }
  });

  // ======================================================================
  // 0. N村 버스 정류장과 鎮守様 아래 산길 (7/16 아침)
  // ======================================================================
  // 시각표: 본문에서 복원한 값(10:30 N町着, 10:40·12:40 N村発, 12:30·14:30 N町着, 10:50·12:20 F町行, N町発 14:30·17:00)과
  // 그 사이를 맞춘 추정값. 원작 삽화(19장)를 보지 못했다(설계서 1-2·3).
  const TT = { n: ['8.40', '10.40', '12.40', '15.00'], nArr: ['10.30', '12.30', '14.30', '16.50'], f: ['9.10', '10.50', '12.20', '16.20', '18.50'], fromN: ['7.20', '9.00', '10.30', '14.30', '17.00'] };
  const stopSignTex = () => tex('stop-sign', 256, 160, (x, w, h) => {
    x.fillStyle = '#e6e1d2'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 120, '#6b5a40', 2.5, 41, 0.08, 0.3);
    x.strokeStyle = '#2c3a55'; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = '#22304a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 66px ${FM}`; x.fillText('N무라', w / 2, 62);
    x.font = `bold 30px ${FM}`; x.fillText('정류장', w / 2, 120);
    x.fillStyle = 'rgba(110,70,40,.45)'; for (let i = 0; i < 6; i++) x.fillRect(20 + i * 40, h - 14 - (i % 2) * 4, 10, 10);   // 녹 자국
  });
  const stopTableTex = () => tex('stop-table', 256, 340, (x, w, h) => {
    paperBG(x, w, h, '#e9e2cc', 43, { age: 0.3 });
    x.fillStyle = '#1e1a16'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 30px ${FM}`; x.fillText('시각표', w / 2, 26);
    x.strokeStyle = '#3a332a'; x.lineWidth = 2; x.strokeRect(12, 48, w - 24, h - 62); x.beginPath(); x.moveTo(w / 2, 48); x.lineTo(w / 2, h - 14); x.moveTo(12, 86); x.lineTo(w - 12, 86); x.stroke();
    x.font = `bold 22px ${FM}`; x.fillText('N마치행', w / 4 + 6, 67); x.fillText('F마치행', w * 3 / 4 - 6, 67);
    x.font = `bold 24px ${FE}`;
    TT.n.forEach((t, i) => x.fillText(t, w / 4 + 6, 112 + i * 44));
    TT.f.forEach((t, i) => x.fillText(t, w * 3 / 4 - 6, 112 + i * 44));
    speck(x, w, h, 60, '#5a4630', 3, 44, 0.05, 0.2);
  });
  R('bus-stop-post', {
    name: 'N무라 버스 정류장 표지와 시각표판', room: '0 N村 버스 정류장', kind: 'floor', size: [0.56, 2.45, 0.36],
    desc: 'N町↔F町 왕복 버스의 한가운데 정류장(二·十八·十九). 버스는 어느 쪽이든 2시간이 채 안 걸리고 30분 지연이 흔하다. 원작에 표지 모양은 없다 — 1940년대 시골 정류장의 콘크리트 받침, 바랜 杉 기둥, 녹슨 양철 표지판 「Ｎ村 停留所」, 작은 차양 밑의 종이 시각표판(고증 추정). 시각표의 숫자는 본문에서 복원한 값과 추정값을 섞었다(설계서 참고).',
    build: () => {
      const g = grp();
      g.add(B(0.36, 0.3, 0.36, K.concrete, 0, 0.15, 0));
      g.add(B(0.1, 2.15, 0.1, 0xffffff, 0, 1.375, 0, { mat: woodMat('post-g', '#7d7166', 4) }));
      g.add(B(0.56, 0.34, 0.03, 0xd8d2c0, 0, 2.28, 0.065));
      g.add(S(0.54, 0.32, stopSignTex(), 0, 2.28, 0.0815));
      g.add(S(0.54, 0.32, stopSignTex(), 0, 2.28, 0.0485, { ry: PI }));
      [2.1, 2.43].forEach((y) => g.add(B(0.04, 0.03, 0.05, K.iron, 0, y, 0.035)));   // 띠쇠
      g.add(B(0.46, 0.6, 0.03, K.sugiD, 0, 1.45, 0.065));
      g.add(S(0.42, 0.56, stopTableTex(), 0, 1.45, 0.0815));
      g.add(B(0.52, 0.02, 0.12, K.tin, 0, 1.775, 0.11, { rx: 0.18 }));
      g.add(B(0.48, 0.015, 0.02, K.rust, 0, 1.16, 0.085));   // 아래 홈
      return g;
    },
  });
  const policeTableTex = () => tex('police-table', 364, 514, (x, w, h) => {
    paperBG(x, w, h, '#ede6d2', 45, { age: 0.16, folds: [[0, 0.5, 1, 0.5]] });
    x.fillStyle = '#1e1a16'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 26px ${FM}`; x.fillText('시각표', w / 2, 30);
    const col = [70, 150, 230, 310], top = 64, rh = 34;
    x.strokeStyle = '#4a3f30'; x.lineWidth = 1.5;
    const block = (y0, title, a, b, la, lb) => {
      x.font = `bold 18px ${FM}`; x.textAlign = 'left'; x.fillText(title, 18, y0); x.textAlign = 'center';
      x.font = `15px ${FM}`; x.fillText(la, col[1], y0 + 26); x.fillText(lb, col[2] + 20, y0 + 26);
      a.forEach((t, i) => {
        const y = y0 + 56 + i * rh;
        x.font = `15px ${FM}`; x.fillText(`${i + 1}`, col[0] - 20, y);
        x.font = `bold 18px ${FE}`; x.fillText(t, col[1], y); x.fillText(b[i] || '', col[2] + 20, y);
        x.beginPath(); x.moveTo(24, y + rh / 2); x.lineTo(w - 24, y + rh / 2); x.stroke();
      });
      x.strokeRect(24, y0 + 12, w - 48, 30 + a.length * rh);
    };
    block(top, 'N무라 발 → N마치', TT.n, TT.nArr, 'N무라 발', 'N마치 착');
    block(top + 210, 'N마치 발 → N무라(F마치행)', TT.fromN, TT.f, 'N마치 발', 'N무라 발');
    x.fillStyle = 'rgba(30,26,22,.5)'; x.font = `italic 14px ${FB}`; x.fillText('…', w - 40, h - 20);
  });
  R('bus-timetable', {
    name: '버스 시각표(경부가 꺼낸 표)', room: '0 N村 버스 정류장', kind: 'hand', size: [0.182, 0.002, 0.257],
    desc: '「アリバイくらべ」(十九)에서 平野警部가 꺼낸 시각표(원문 삽화 ③, 보지 못함). 丹後(10:50이라 주장, 실은 12:20), 木ベエ(첫차라 했으나 12:40), 海老塚(「僕は三番です」), 諸井(2번 → 2:30 발) 알리바이를 가리는 퍼즐 도구. B5 갱지에 등사한 표(고증 추정). 숫자: N村発 N町行 8.40·10.40·12.40·15.00(N町着 10.30·12.30·14.30·16.50), N町発 7.20·9.00·10.30·14.30·17.00(N村 9.10·10.50·12.20·16.20·18.50). 굵게 확인되는 값은 본문 복원, 나머지는 추정.',
    build: () => grp(flat(0.182, 0.257, policeTableTex(), 0, 0.001, 0)),
  });
  R('waiting-shed', {
    name: '정류장 대합실 판잣집', room: '0 N村 버스 정류장', kind: 'floor', size: [2.1, 2.25, 1.3],
    desc: '원작에 없음. 1940년대 산골 정류장에 흔하던, 비를 피하는 片流れ 지붕의 판잣집(고증 추정): 杉 기둥 넷, 비바람에 바랜 뒷벽 널, 허리 높이 옆벽, 긴 나무 의자, 杉皮를 누른 띠장 지붕. 목탄 버스가 30분씩 늦는 동안 앉아 기다리는 곳.',
    build: () => {
      const g = grp(), pw = woodMat('shed-post', '#7d7166', 6), bw = boardMat('shed-back', '#7a6e60', 8, { weather: true });
      [[-0.88, 0.45, 2.2], [0.88, 0.45, 2.2], [-0.88, -0.45, 1.98], [0.88, -0.45, 1.98]].forEach(([x, z, h]) => g.add(B(0.09, h, 0.09, 0xffffff, x, h / 2, z, { mat: pw })));
      g.add(B(1.76, 1.9, 0.02, 0xffffff, 0, 0.95, -0.47, { mat: bw }));
      [-1, 1].forEach((s) => g.add(B(0.02, 1.0, 0.86, 0xffffff, s * 0.88, 0.5, 0, { mat: bw })));
      g.add(B(1.6, 0.04, 0.36, K.sugiG, 0, 0.42, -0.25));
      [-0.7, 0, 0.7].forEach((x) => g.add(B(0.05, 0.4, 0.05, K.sugiD, x, 0.2, -0.25)));
      g.add(B(1.82, 0.06, 0.06, K.sugiD, 0, 2.17, 0.45)); g.add(B(1.82, 0.06, 0.06, K.sugiD, 0, 1.95, -0.45));
      g.add(B(2.1, 0.03, 1.3, 0xffffff, 0, 2.105, 0, { rx: -0.19, mat: boardMat('shed-roof', '#5e5446', 10, { weather: true }) }));
      [-0.7, 0, 0.7].forEach((x) => g.add(B(0.04, 0.03, 1.3, K.sugiD, x, 2.13, 0, { rx: -0.19 })));
      return g;
    },
  });
  R('shoiko-luggage', {
    name: '머슴이 지고 온 등짐(지게와 트렁크)', room: '0 N村 버스 정류장', kind: 'floor', size: [0.62, 0.95, 0.69],
    desc: '‘버스에서 내리니 젊은 下男이 짐을 나르러 마중’(二). 마을엔 자동차도 인력거도 없다. 산골 운반 도구 背負子(나무 틀, 아래 받침, 새끼 멜빵)에 손님의 화이버 트렁크와 보자기 짐을 묶고 버팀막대로 세워 둔 모습(고증 추정).',
    build: () => {
      const g = grp(), fw = woodMat('shoiko', '#8a6a48', 7);
      [-0.2, 0.2].forEach((x) => g.add(B(0.04, 0.95, 0.04, 0xffffff, x, 0.475, -0.12, { mat: fw })));
      [0.12, 0.45, 0.8].forEach((y) => g.add(B(0.44, 0.035, 0.03, 0xffffff, 0, y, -0.12, { mat: fw })));
      g.add(B(0.46, 0.04, 0.28, 0xffffff, 0, 0.14, 0.02, { mat: fw }));
      [-0.12, 0.12].forEach((x) => g.add(tube([[x, 0.88, -0.14], [x, 0.7, -0.22], [x, 0.4, -0.22], [x, 0.18, -0.14]], 0.008, 0xb8a070)));
      g.add(B(0.6, 0.38, 0.22, 0x6a4a34, 0, 0.35, 0.03));   // 화이버 트렁크
      [-0.22, 0.22].forEach((x) => g.add(B(0.03, 0.385, 0.225, 0x3a2a20, x, 0.35, 0.03)));
      g.add(B(0.1, 0.03, 0.015, K.brass, 0, 0.47, 0.145));
      g.add(B(0.62, 0.02, 0.24, 0xb8a070, 0, 0.3, 0.03));   // 묶은 새끼
      g.add(lump(0.42, 0.22, 0.24, K.kon, 0, 0.64, 0.0, 51, { amp: 0.25 }));   // 보자기 짐
      g.add(C(0.015, 0.015, 0.9, K.sugiD, 0, 0.44, -0.33, { rx: -0.42 }));   // 버팀막대
      return settle(g);
    },
  });
  const ticketTex = (i) => tex('ticket-' + i, 230, 122, (x, w, h) => {
    x.fillStyle = i === 2 ? '#c9b7d6' : '#d6c99a'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(60,50,30,.35)'; x.lineWidth = 1; for (let k = 0; k < w; k += 6) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + 20, h); x.stroke(); }   // 지문(地紋)
    x.fillStyle = '#1e1a16'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 30px ${FM}`; x.fillText('도쿄→N마치', w / 2, 46);
    x.font = `bold 20px ${FM}`; x.fillText('3등', w / 2 - 50, 92); x.font = `18px ${FE}`; x.fillText(`0${3 + i}21`, w / 2 + 52, 92);
    x.fillStyle = 'rgba(160,40,30,.7)'; x.beginPath(); x.arc(w - 30, 30, 15, 0, 7); x.fill();   // 날짜 각인 대신 붉은 도장
  });
  R('tourist-tickets', {
    name: '투어리스트 뷰로가 배달한 기차표 석 장', room: '0 N村 버스 정류장', kind: 'hand', size: [0.09, 0.003, 0.07],
    desc: '「三枚の切符のうち一枚は巨勢博士のもの」(二). 7월 15일 오후 ツーリストビュロオ 직원이 배달한 표. 그런데 一馬는 ‘나’ 부부 표만 의뢰했었다(三) — 위조 편지를 받은 다른 손님에게도 같은 방식으로 표가 갔다. 硬券(57.5×30.5mm 판지 표) 석 장, 「東京→Ｎ町」「三等」(표기는 고증 추정).',
    build: () => {
      const g = grp();
      [[-0.012, -0.006, 0.25], [0.004, 0.0, 0.05], [0.016, 0.01, -0.2]].forEach(([x, z, r], i) => {
        g.add(B(0.0575, 0.0006, 0.0305, 0xd6c99a, x, 0.0004 + i * 0.0007, z, { ry: r, t: 0.0004 }));
        g.add(flat(0.0565, 0.0298, ticketTex(i), x, 0.0008 + i * 0.0007, z, { rz: r }));
      });
      return settle(g);
    },
  });
  R('chinju-torii', {
    name: '마을 수호신사의 돌 도리이와 돌계단', room: '0 N村 버스 정류장', kind: 'floor', size: [3.5, 3.3, 2.4],
    desc: '「鎮守様の下」에서 あやか와 宇津木秋子가 마중 나와 있었고, あやか는 ピカ一를 보자 막대처럼 굳었다가 「悪党！」 하고 달아난다(二) — 첫인상 ‘앙숙’. 마을 수호신 사당 입구의 화강암 明神鳥居(기둥 높이 3m, 笠木 3.4m)와 그 뒤로 올라가는 다섯 단 돌계단(고증 추정).',
    build: () => {
      const g = grp(), gm = tmat('granite', 128, 128, (x, w, h) => { x.fillStyle = '#9d978c'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#5e5a52', 1.2, 61, 0.1, 0.4); speck(x, w, h, 200, '#d6d2c8', 1, 62, 0.1, 0.4); speck(x, w, h, 40, '#55603d', 6, 63, 0.15, 0.4); });
      [-1.2, 1.2].forEach((x) => {
        g.add(C(0.18, 0.2, 0.22, 0xffffff, x, 0.11, 0, { mat: gm }));
        g.add(C(0.135, 0.15, 2.9, 0xffffff, x, 0.22 + 1.45, 0, { mat: gm }));
      });
      g.add(B(2.9, 0.18, 0.2, 0xffffff, 0, 2.55, 0, { mat: gm }));   // 貫
      g.add(B(0.2, 0.42, 0.16, 0xffffff, 0, 2.86, 0, { mat: gm }));   // 額束
      g.add(B(3.1, 0.18, 0.26, 0xffffff, 0, 3.1, 0, { mat: gm }));   // 島木
      g.add(B(3.2, 0.14, 0.3, 0xffffff, 0, 3.23, 0, { mat: gm }));   // 笠木
      [-1, 1].forEach((s) => g.add(B(0.18, 0.14, 0.3, 0xffffff, s * 1.66, 3.26, 0, { rz: -s * 0.25, mat: gm })));
      for (let i = 0; i < 5; i++) g.add(B(2.0, 0.18, 0.4 + (4 - i) * 0.35, 0xffffff, 0, 0.09 + i * 0.18, -0.35 - (0.4 + (4 - i) * 0.35) / 2 - i * 0.0, { mat: gm }));
      g.add(lump(0.6, 0.3, 0.5, K.moss, 1.4, 0.15, -1.6, 64, { amp: 0.3 }));
      return settle(g);
    },
  });

  // ======================================================================
  // 공용: 라이트식 洋館의 부재와 가구 (방 1·3·8·12 등에서 같이 쓴다)
  // ======================================================================
  const viewTex = (night) => tex('view-' + (night ? 'night' : 'day'), 256, 256, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h);
    if (night) { gr.addColorStop(0, '#0c1220'); gr.addColorStop(1, '#1a2230'); } else { gr.addColorStop(0, '#9fb6c4'); gr.addColorStop(0.6, '#cfd6d2'); gr.addColorStop(1, '#a7b39f'); }
    x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = night ? '#070a10' : '#5d6e58';
    x.beginPath(); x.moveTo(0, h * 0.62); x.quadraticCurveTo(w * 0.25, h * 0.28, w * 0.5, h * 0.45); x.quadraticCurveTo(w * 0.78, h * 0.2, w, h * 0.5); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    x.fillStyle = night ? '#0a0f15' : '#3f5238';
    const r = rng(night ? 71 : 72); for (let i = 0; i < 40; i++) { const cx = r() * w, cy = h * 0.55 + r() * h * 0.4; x.beginPath(); x.ellipse(cx, cy, 10 + r() * 16, 14 + r() * 20, 0, 0, 7); x.fill(); }   // 너도밤나무 숲
    x.fillStyle = night ? 'rgba(200,215,220,.18)' : 'rgba(240,244,240,.55)'; x.fillRect(w * 0.62, h * 0.32, 8, h * 0.4);   // 먼 폭포 물보라
    if (!night) { x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(0, h * 0.56, w, 14); }   // 골짜기 안개
  });
  const viewMat = (night) => MC['view' + !!night] || (MC['view' + !!night] = new THREE.MeshBasicMaterial({ map: viewTex(night) }));
  function viewPlane(w, h, night, x, y, z) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), viewMat(night)); m.position.set(x, y, z); return m; }
  R('yokan-window', {
    name: '양관의 여닫이 유리창(오야석 창대)', room: '공용 洋館', kind: 'wall', size: [2.3, 1.78, 0.16],
    desc: '「ライト式」 鉄筋コンクリ 洋館(五)의 객실 창. 원작에 생김새는 없다 — 라이트 양식을 따라 폭 1.6m·높이 1.5m 안여닫이 두 짝, 위쪽이 작은 칸으로 나뉜 기하학 창살, 楢 창틀, 녹회색 大谷石 창대, 무명 커튼(고증 추정). 창턱 0.8m. 상태: o.open 열림(王仁 방 ‘발치 쪽 창은 열려 있었다’), o.broken 아래 유리 한 장이 깨짐(二十三, 사다리로 들어감), o.night 창밖이 밤.',
    build: (o = {}) => {
      const g = grp(), sill = 0.8, W = 1.6, H = 1.5, nm = woodMat('nara', '#74522f', 8);
      g.add(viewPlane(W, H, o.night, 0, sill + H / 2, 0.004));
      [-1, 1].forEach((s) => g.add(B(0.08, H + 0.08, 0.05, 0xffffff, s * (W / 2 + 0.04), sill + H / 2 + 0.04, 0.025, { mat: nm })));
      g.add(B(W + 0.16, 0.08, 0.05, 0xffffff, 0, sill + H + 0.04, 0.025, { mat: nm }));
      g.add(B(W + 0.24, 0.06, 0.14, 0xffffff, 0, sill - 0.03, 0.07, { mat: oyaMat() }));
      g.add(B(W + 0.08, 0.08, 0.025, 0xffffff, 0, sill - 0.1, 0.0125, { mat: nm }));
      g.add(B(W + 0.16, 0.035, 0.03, K.naraL, 0, sill + H - 0.42, 0.06));   // 라이트풍 가로 띠
      const leaf = (sx) => {
        const p = piv(g, sx * W / 2, sill, 0.035);
        const lw = W / 2, lx = -sx * lw / 2, f = 0.05;
        [-1, 1].forEach((k) => p.add(B(f, H, 0.04, 0xffffff, lx + k * (lw / 2 - f / 2), H / 2, 0, { mat: nm })));
        [f / 2, H - f / 2, H - 0.36].forEach((y) => p.add(B(lw - 2 * f, y === H - 0.36 ? 0.025 : f, 0.04, 0xffffff, lx, y, 0, { mat: nm })));
        [-0.12, 0.12].forEach((dx) => p.add(B(0.02, 0.33, 0.03, K.nara, lx + dx, H - 0.19, 0)));
        const broken = o.broken && sx > 0;
        if (!broken) p.add(B(lw - 2 * f, H - 0.43, 0.004, K.glass, lx, 0.05 + (H - 0.43) / 2, 0, { mat: gmat(K.glass, 0.22), ink: false }));
        else {
          [[-0.15, 0.25, 0.3, 0.18, 0.4], [0.18, 0.7, 0.2, 0.3, -0.3], [-0.1, 0.95, 0.4, 0.12, 0.1]].forEach(([dx, y, w2, h2, r]) => p.add(B(w2, h2, 0.004, K.glass, lx + dx, y, 0, { rz: r, mat: gmat(K.glass, 0.3), ink: false })));
        }
        p.add(B(lw - 2 * f, 0.29, 0.004, K.glass, lx, H - 0.19, 0, { mat: gmat(K.glass, 0.22), ink: false }));
        p.add(B(0.02, 0.1, 0.03, K.brass, lx + sx * (lw / 2 - 0.06), H / 2, 0.03, { t: 0.003 }));
        if (o.open) p.rotation.y = sx * 1.25;
        return p;
      };
      leaf(-1); leaf(1);
      if (o.broken) for (let i = 0; i < 5; i++) g.add(B(0.05 + i * 0.01, 0.003, 0.03, K.glass, 0.2 + i * 0.09, sill + 0.002, 0.08 + (i % 2) * 0.03, { ry: i, mat: gmat(K.glass, 0.4), ink: false }));
      g.add(C(0.012, 0.012, 2.3, K.brassD, 0, sill + H + 0.13, 0.1, { rz: PI / 2 }));
      [-1, 1].forEach((s) => g.add(B(0.34, H + 0.22, 0.05, 0xffffff, s * (W / 2 + 0.16 - (o.open ? 0.04 : 0)), sill + H / 2 - 0.0, 0.135, { mat: tmat('curtain', 64, 128, (x, w, h) => { x.fillStyle = '#d9cfb6'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 8) { x.fillStyle = 'rgba(80,70,50,.18)'; x.fillRect(i, 0, 3, h); } }) })));
      return g;
    },
  });
  // 문짝 하나(경첩 피벗 포함). 공용 문과 연결문이 같이 쓴다.
  function doorLeaf(g, w, h, o = {}) {
    const p = piv(g, -w / 2, 0, 0.01), dm = woodMat('door-nara', '#74522f', 9);
    p.add(B(w, h, 0.04, 0xffffff, w / 2, h / 2, 0.02, { mat: dm }));
    [0.16, w - 0.16].forEach((x) => p.add(B(0.025, h - 0.5, 0.006, K.walnut, x, h / 2 + 0.05, 0.043, { ink: false })));   // 기하학 상감 띠
    [[w / 2, h - 0.32], [w / 2, 0.42]].forEach(([x, y]) => { p.add(B(0.16, 0.16, 0.006, K.walnut, x, y, 0.043, { ink: false })); p.add(B(0.08, 0.08, 0.008, K.naraL, x, y, 0.045, { ink: false })); });
    if (!o.noKnob) { p.add(C(0.026, 0.026, 0.012, K.brassD, w - 0.09, 0.95, 0.046, { rx: PI / 2, t: 0.002 })); p.add(BL(0.026, K.brass, w - 0.09, 0.95, 0.07)); }
    p.add(B(0.036, 0.11, 0.006, K.brassD, w - 0.09, 0.84, 0.044, { t: 0.002 }));
    p.add(B(0.008, 0.018, 0.004, K.black, w - 0.09, 0.83, 0.048, { ink: false }));
    if (o.key) { p.add(C(0.003, 0.003, 0.03, K.iron, w - 0.09, 0.83, 0.06, { rx: PI / 2, seg: 6, t: 0.001 })); p.add(torus(0.011, 0.003, K.iron, w - 0.09, 0.83, 0.078, {})); }
    if (o.open) p.rotation.y = -1.35;
    return p;
  }
  R('yokan-door', {
    name: '양관 객실 문(졸참나무, 열쇠 구멍)', room: '공용 洋館', kind: 'wall', size: [1.01, 2.08, 0.1],
    desc: '洋館 방문. ‘방마다 다르지만 안팎 하나로 쓰는 열쇠’, 같은 열쇠 3벌(손님·広間 デスク 서랍 묶음·금고 묶음)(五). 시골이라 아무도 잠그지 않지만 「夜這い」는 있다. 楢 문짝 0.85×2.0m, 호두나무 기하학 상감, 놋쇠 손잡이와 열쇠 구멍판(고증 추정). 상태: o.open 열림, o.key 안쪽에 열쇠가 꽂힘(あやか의 습관 「自分の部屋の鍵を内側にさしこんだまま」, 十一·二十六), o.sealed 駐在 순사의 「封印の紙」가 붙음(四).',
    build: (o = {}) => {
      const g = grp(), cm = woodMat('casing', '#5f4226', 10), w = 0.85, h = 2.0;
      [-1, 1].forEach((s) => g.add(B(0.08, h + 0.08, 0.03, 0xffffff, s * (w / 2 + 0.04), (h + 0.08) / 2, 0.015, { mat: cm })));
      g.add(B(w + 0.16, 0.08, 0.035, 0xffffff, 0, h + 0.04, 0.0175, { mat: cm }));
      doorLeaf(g, w, h, o);
      if (o.sealed) {
        const st = tex('seal', 256, 40, (x, W, H) => { paperBG(x, W, H, '#efe9da', 81, { age: 0.05 }); x.fillStyle = '#1e1a16'; x.font = `bold 24px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('봉  인', W / 2 - 40, H / 2); x.fillStyle = 'rgba(180,40,30,.85)'; x.beginPath(); x.arc(W / 2 + 60, H / 2, 15, 0, 7); x.fill(); });
        g.add(S(0.5, 0.075, st, w / 2 - 0.02, 1.2, 0.05, { rz: 0.0 }));
      }
      return g;
    },
  });
  R('chigaidana', {
    name: '객실의 장식 선반 벽감', room: '공용 洋館', kind: 'wall', size: [1.26, 1.8, 0.35],
    desc: '王仁의 양실에도 「違い棚」가 있고 거기 모기향 사기그릇이 있었다(五) — 라이트식 洋館이지만 객실마다 작은 일본식 벽감을 둔 和洋折衷. 폭 1.2m: 위는 襖 두 짝의 天袋, 가운데 높낮이가 엇갈린 두 선반과 海老束, 아래는 地板(고증 추정).',
    build: () => {
      const g = grp(), hm = woodMat('hinoki', '#c8a676', 11);
      g.add(B(1.2, 1.8, 0.01, 0xffffff, 0, 0.9, 0.005, { mat: plasterMat('juraku', '#b39874', 12) }));
      [-1, 1].forEach((s) => g.add(B(0.06, 1.8, 0.06, 0xffffff, s * 0.6, 0.9, 0.3, { mat: hm })));
      g.add(B(1.2, 0.12, 0.33, 0xffffff, 0, 0.06, 0.175, { mat: woodMat('keyaki', '#80522f', 12) }));
      g.add(B(1.16, 0.33, 0.3, 0xffffff, 0, 1.62, 0.16, { mat: hm }));
      [-0.29, 0.29].forEach((x) => g.add(B(0.56, 0.27, 0.01, K.fusuma, x, 1.6, 0.315)));
      [-0.29, 0.29].forEach((x) => g.add(C(0.012, 0.012, 0.006, K.brassD, x + (x < 0 ? 0.22 : -0.22), 1.6, 0.322, { rx: PI / 2, seg: 10, t: 0.001 })));
      g.add(B(0.56, 0.025, 0.28, 0xffffff, -0.3, 0.95, 0.16, { mat: hm }));
      g.add(B(0.56, 0.025, 0.28, 0xffffff, 0.3, 1.12, 0.16, { mat: hm }));
      g.add(B(0.025, 0.17, 0.025, K.lacq, 0.02, 1.035, 0.2));   // 海老束
      g.add(B(0.02, 0.03, 0.28, K.hinokiO, -0.58, 0.977, 0.16));   // 筆返し
      return g;
    },
  });
  R('katori-ki', {
    name: '모기향 사기그릇', room: '공용 洋館', kind: 'hand', size: [0.16, 0.12, 0.16],
    desc: '「違い棚」의 「蚊とり線香をいぶす瀬戸物の容器」 — 王仁 방의 것에는 선향 재가 없었다(五). 산중 「ヤブ蚊の名所」인데 모기향을 안 피웠다? 해결편에서 끝내 언급되지 않는 단서. 구멍 뚫린 뚜껑의 둥근 瀬戸物 그릇과 안의 渦巻 모기향(고증 추정). 상태: o.open 뚜껑을 벗김, o.ash 재가 있음.',
    build: (o = {}) => {
      const g = grp(), gl = tmat('seto', 128, 64, (x, w, h) => { x.fillStyle = '#e6e4d6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3f5a7a'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, h * 0.3); x.lineTo(w, h * 0.3); x.stroke(); for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(i * 16 + 8, h * 0.62, 5, 0, 7); x.stroke(); } });
      g.add(lathe([[0, 0], [0.055, 0], [0.06, 0.008], [0.078, 0.045], [0.074, 0.075], [0.068, 0.08], [0.064, 0.078]], 0xffffff, 0, 0, 0, { mat: gl, t: 0.002 }));
      g.add(disc(0.06, 0x7a5a3a, 0, 0.012, 0));
      if (o.ash) g.add(lump(0.07, 0.006, 0.07, 0x9a968c, 0, 0.016, 0, 91, { amp: 0.4, ink: false }));
      const coil = []; for (let i = 0; i < 60; i++) { const a = i * 0.33, rr = 0.012 + i * 0.0007; coil.push([Math.cos(a) * rr, 0.03, Math.sin(a) * rr]); }
      g.add(tube(coil, 0.0022, 0x3d5a32, { ts: 120 }));
      const lid = lathe([[0.068, 0], [0.066, 0.012], [0.05, 0.03], [0.025, 0.04], [0, 0.042]], 0xffffff, 0, 0, 0, { mat: gl, t: 0.002 });
      const lg = grp(lid); for (let i = 0; i < 8; i++) lg.add(C(0.005, 0.005, 0.004, K.black, Math.cos(i * PI / 4) * 0.042, 0.026, Math.sin(i * PI / 4) * 0.042, { ink: false, seg: 8, rx: Math.cos(i * PI / 4) * 0.6, rz: -Math.sin(i * PI / 4) * 0.6 }));
      if (o.open) { lg.position.set(0.12, 0, 0.02); lg.rotation.x = PI; lg.position.y = 0.042; } else lg.position.y = 0.078;
      g.add(lg);
      return settle(g);
    },
  });
  R('guest-bed', {
    name: '양관 객실 침대', room: '공용 洋館', kind: 'floor', size: [0.95, 1.0, 2.0],
    desc: '王仁·内海·一馬 방의 「寝台」. 범인은 王仁의 침대 밑에 숨어 있었다(八·二十五) — 그래서 침대 밑에 사람이 누울 30cm 넘는 틈을 두었다. 1930년대 일본 양관의 楢 싱글 침대: 기하학 창살 머리판(1.0m), 낮은 발판, 사방 레일, 흰 시트와 회갈색 모포(고증 추정). 상태: o.double 폭 1.4m(一馬 방), o.turned 모포를 걷어 젖힘(빈 침대).',
    build: (o = {}) => {
      const g = grp(), W = o.double ? 1.4 : 0.95, L = 2.0, nm = woodMat('bed-nara', '#74522f', 13);
      [[-1, -1, 1.0], [1, -1, 1.0], [-1, 1, 0.66], [1, 1, 0.66]].forEach(([sx, sz, h]) => g.add(B(0.06, h, 0.06, 0xffffff, sx * (W / 2 - 0.03), h / 2, sz * (L / 2 - 0.03), { mat: nm })));
      g.add(B(W - 0.12, 0.42, 0.025, 0xffffff, 0, 0.74, -L / 2 + 0.03, { mat: nm }));
      for (let i = 0; i < 5; i++) g.add(B(0.03, 0.3, 0.012, K.walnut, -W / 2 + 0.16 + i * (W - 0.32) / 4, 0.74, -L / 2 + 0.048, { ink: false }));
      g.add(B(W - 0.12, 0.05, 0.035, K.naraL, 0, 0.97, -L / 2 + 0.03));
      g.add(B(W - 0.12, 0.2, 0.025, 0xffffff, 0, 0.5, L / 2 - 0.03, { mat: nm }));
      [-1, 1].forEach((s) => g.add(B(0.035, 0.12, L - 0.12, 0xffffff, s * (W / 2 - 0.03), 0.36, 0, { mat: nm })));
      g.add(B(W - 0.1, 0.02, L - 0.1, K.walnutD, 0, 0.41, 0));
      g.add(B(W - 0.08, 0.16, L - 0.12, 0xe6e0d0, 0, 0.5, 0));
      if (o.turned) {
        g.add(B(W - 0.06, 0.012, L - 0.16, K.sheetW, 0, 0.586, 0));
        g.add(lump(W - 0.04, 0.09, 0.4, K.blanket, 0, 0.63, L / 2 - 0.3, 101, { amp: 0.2 }));
      } else {
        g.add(B(W - 0.06, 0.012, L - 0.16, K.sheetW, 0, 0.586, 0));
        g.add(B(W + 0.02, 0.03, 1.35, K.blanket, 0, 0.605, 0.25));
        [-1, 1].forEach((s) => g.add(B(0.012, 0.2, 1.35, K.blanket, s * (W / 2 + 0.006), 0.5, 0.25)));
        g.add(B(W + 0.02, 0.035, 0.18, K.sheetW, 0, 0.62, -0.42));
      }
      g.add(lump(Math.min(0.6, W - 0.2), 0.12, 0.34, 0xf0ece2, 0, 0.64, -L / 2 + 0.28, 102, { amp: 0.15 }));
      return at(g, 0, 0.62, 0);
    },
  });
  R('nightstand', {
    name: '머리맡 탁자', room: '공용 洋館', kind: 'floor', size: [0.42, 0.6, 0.38],
    desc: '王仁 머리맡의 「デスク」·탁자 — 「フラスコとコップ」, 재떨이, ダンヒル 라이터가 놓였다(四·五). 楢 서랍 하나와 아래 열린 칸의 작은 탁자(고증 추정).',
    build: () => {
      const g = grp(), nm = woodMat('ns-nara', '#74522f', 14);
      g.add(B(0.42, 0.025, 0.38, 0xffffff, 0, 0.5875, 0, { mat: nm }));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.575, 0.36, 0xffffff, s * 0.2, 0.2875, 0, { mat: nm })));
      g.add(B(0.38, 0.02, 0.36, K.walnut, 0, 0.06, 0)); g.add(B(0.38, 0.02, 0.36, K.walnut, 0, 0.42, 0));
      g.add(B(0.38, 0.55, 0.01, K.walnut, 0, 0.3, -0.175));
      g.add(B(0.37, 0.13, 0.02, 0xffffff, 0, 0.5, 0.18, { mat: nm }));
      g.add(B(0.07, 0.015, 0.018, K.brass, 0, 0.5, 0.2, { t: 0.002 }));
      return at(g, 0, 0.6, 0);
    },
  });
  R('writing-desk', {
    name: '객실 책상(호두나무)', room: '공용 洋館', kind: 'floor', size: [1.1, 0.74, 0.6],
    desc: '王仁의 책상(원고 50장과 원고지 500장, 五), 一馬가 새벽까지 「書いては消し」 하던 책상(二十三), 그리고 ‘나’의 책상. 胡桃 상판, 오른쪽 서랍 셋, 가운데 얕은 서랍, 사각 다리(고증 추정).',
    build: () => {
      const g = grp(), top = 0.74, wm = woodMat('walnut', '#4f3826', 15);
      g.add(B(1.1, 0.03, 0.6, 0xffffff, 0, top - 0.015, 0, { mat: wm }));
      g.add(B(0.4, 0.66, 0.56, 0xffffff, 0.33, 0.37, 0, { mat: wm }));
      for (let i = 0; i < 3; i++) { const y = 0.14 + i * 0.2; g.add(B(0.36, 0.17, 0.015, K.walnutD, 0.33, y, 0.2875)); g.add(B(0.07, 0.014, 0.02, K.brass, 0.33, y + 0.02, 0.3, { t: 0.002 })); }
      [-0.26, 0.26].forEach((z) => g.add(B(0.05, top - 0.03, 0.05, K.walnutD, -0.51, (top - 0.03) / 2, z)));
      g.add(B(0.6, 0.09, 0.56, K.walnut, -0.2, top - 0.075, 0));
      g.add(B(0.5, 0.07, 0.012, K.walnutD, -0.2, top - 0.075, 0.286)); g.add(B(0.06, 0.012, 0.016, K.brass, -0.2, top - 0.075, 0.296, { t: 0.002 }));
      g.add(B(0.6, 0.3, 0.015, K.walnutD, -0.2, 0.5, -0.27));
      return at(g, -0.15, top, 0.05);
    },
  });
  R('desk-chair', {
    name: '책상 의자(라이트풍 등받이)', room: '공용 洋館', kind: 'floor', size: [0.44, 0.95, 0.46],
    desc: '라이트 양식 특유의 곧은 세로 살 등받이 의자(고증 추정). 楢, 가죽 좌판.',
    build: () => {
      const g = grp(), nm = woodMat('chair-nara', '#74522f', 16);
      g.add(B(0.44, 0.04, 0.44, 0xffffff, 0, 0.44, 0.01, { mat: nm }));
      g.add(B(0.4, 0.02, 0.4, K.leather, 0, 0.47, 0.01));
      [[-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.035, 0.42, 0.035, 0xffffff, sx * 0.2, 0.21, sz * 0.2, { mat: nm })));
      [-1, 1].forEach((sx) => g.add(B(0.035, 0.95, 0.035, 0xffffff, sx * 0.2, 0.475, -0.21, { mat: nm })));
      [0.6, 0.9].forEach((y) => g.add(B(0.4, 0.04, 0.025, 0xffffff, 0, y, -0.21, { mat: nm })));
      [-0.09, 0, 0.09].forEach((x) => g.add(B(0.03, 0.28, 0.015, K.walnut, x, 0.75, -0.21)));
      [-1, 1].forEach((sx) => g.add(B(0.02, 0.02, 0.4, K.walnut, sx * 0.2, 0.12, 0)));
      return at(g, 0, 0.48, 0.02);
    },
  });
  R('oil-lamp', {
    name: '석유 램프(정전 대비)', room: '공용 洋館', kind: 'floor', size: [0.13, 0.42, 0.13],
    desc: '원작에 없음. 1946~48년 전력 부족으로 정전이 잦았고 등유도 배급이었다 — 전등이 있는 집도 방마다 석유 램프와 양초를 두었다(고증 추정). 유리 기름통, 놋쇠 버너와 심지 손잡이, 유리 등피(ホヤ). 상태: o.lit 불을 켬.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.065, 0], [0.06, 0.02], [0.035, 0.04], [0.03, 0.05]], K.brassD, 0, 0, 0, { t: 0.002 }));
      g.add(lathe([[0.03, 0], [0.055, 0.03], [0.058, 0.06], [0.045, 0.09], [0.02, 0.1]], K.glass, 0, 0.05, 0, { mat: gmat(0x9fb59a, 0.55), t: 0.002 }));
      g.add(C(0.015, 0.015, 0.07, 0x7a6a40, 0, 0.1, 0, { mat: gmat(0x7a6a40, 0.5), ink: false }));
      g.add(C(0.028, 0.032, 0.035, K.brass, 0, 0.165, 0));
      g.add(C(0.006, 0.006, 0.03, K.brass, 0.04, 0.17, 0, { rz: PI / 2 })); g.add(C(0.012, 0.012, 0.006, K.brass, 0.058, 0.17, 0, { rz: PI / 2 }));
      g.add(lathe([[0.025, 0], [0.04, 0.04], [0.036, 0.08], [0.022, 0.13], [0.021, 0.24]], K.glass, 0, 0.18, 0, { mat: o.lit ? gmat(0xfff2c8, 0.5) : gmat(K.glass, 0.25), t: 0.0015 }));
      if (o.lit) { g.add(glowBall(0.012, K.flameHot, 0, 0.215, 0)); g.add(glow(K.flame, 0.012, 0.03, 0.004, 0, 0.235, 0)); }
      return g;
    },
  });
  R('candle-stand', {
    name: '놋쇠 손촛대와 양초', room: '공용 洋館', kind: 'hand', size: [0.16, 0.17, 0.13],
    desc: '원작에 없음. 정전 대비(고증 추정). 접시형 놋쇠 촛대(고리 손잡이)와 흰 양초 한 자루. 상태: o.lit 불을 켬.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.065, 0], [0.066, 0.006], [0.06, 0.012], [0.02, 0.012], [0.016, 0.03]], K.brass, 0, 0, 0, { t: 0.002 }));
      g.add(C(0.016, 0.014, 0.02, K.brassD, 0, 0.03, 0));
      g.add(torus(0.016, 0.004, K.brass, 0.078, 0.01, 0, { rx: PI / 2 }));
      g.add(C(0.011, 0.011, 0.13, 0xf2efe4, 0, 0.105, 0, { seg: 12 }));
      g.add(C(0.0015, 0.0015, 0.01, K.black, 0, 0.175, 0, { ink: false, seg: 5 }));
      if (o.lit) { g.add(glowBall(0.006, K.flameHot, 0, 0.182, 0)); g.add(glow(K.flame, 0.006, 0.014, 0.004, 0, 0.19, 0)); }
      return settle(g);
    },
  });
  R('wright-pendant', {
    name: '라이트풍 각등 펜던트 전등', room: '공용 洋館', kind: 'floor', size: [0.32, 0.88, 0.32],
    desc: '帝国ホテル 이후 일본 라이트 양식 건물에 흔한, 나무 살로 짠 네모 갓 펜던트(고증 추정). 바닥(y=0)이 갓 아래쪽이니 매달 때는 (천장 높이 − 0.88m)만큼 올린다. 전등은 원작에 있다(23:15 「電燈を消した」, 三). 상태: o.lit 켬(정전 때는 끈다).',
    build: (o = {}) => {
      const g = grp(), nm = woodMat('pend', '#74522f', 17);
      g.add(C(0.06, 0.06, 0.03, K.naraL, 0, 0.865, 0));
      g.add(C(0.005, 0.005, 0.55, K.black, 0, 0.575, 0, { seg: 6 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.025, 0.3, 0.025, 0xffffff, sx * 0.1475, 0.15, sz * 0.1475, { mat: nm })));
      [0.0125, 0.2875].forEach((y) => { [-1, 1].forEach((s) => { g.add(B(0.32, 0.025, 0.02, 0xffffff, 0, y, s * 0.15, { mat: nm })); g.add(B(0.02, 0.025, 0.32, 0xffffff, s * 0.15, y, 0, { mat: nm })); }); });
      const pm = o.lit ? lmat(0xf6e2b0) : T.mat(0xe2dccb);
      [-1, 1].forEach((s) => { g.add(B(0.27, 0.26, 0.004, 0xffffff, 0, 0.15, s * 0.14, { mat: pm, ink: false })); g.add(B(0.004, 0.26, 0.27, 0xffffff, s * 0.14, 0.15, 0, { mat: pm, ink: false })); });
      [-1, 1].forEach((s) => { g.add(B(0.3, 0.015, 0.006, K.walnut, 0, 0.2, s * 0.155, { ink: false })); g.add(B(0.006, 0.015, 0.3, K.walnut, s * 0.155, 0.2, 0, { ink: false })); });
      g.add(B(0.3, 0.012, 0.3, K.naraL, 0, 0.3, 0));
      if (o.lit) g.add(glowBall(0.05, 0xfff0c8, 0, 0.15, 0));
      return g;
    },
  });
  R('kaichu-dento', {
    name: '손전등', room: '공용 洋館', kind: 'hand', size: [0.2, 0.056, 0.056],
    desc: '千草가 「戸棚のヒキダシから懐中電燈」을 꺼내 内海와 정원으로 나갔다(五). 23장에선 꺼진 방을 손전등으로 비춘다. 1940년대 니켈 도금 원통형 손전등: 앞이 벌어진 머리, 렌즈, 미끄럼 스위치, 끈 고리(고증 추정). 침대 밑 조사 도구. 상태: o.lit 켬.',
    build: (o = {}) => {
      const g = grp(), y = 0.028;
      g.add(C(0.017, 0.017, 0.14, K.nickel, -0.02, y, 0, { rz: PI / 2 }));
      g.add(lathe([[0.017, 0], [0.026, 0.035], [0.028, 0.05]], K.nickel, 0.05, y, 0, { rz: -PI / 2, t: 0.002 }));
      g.add(C(0.025, 0.025, 0.004, 0xfff4d0, 0.1, y, 0, { rz: PI / 2, mat: o.lit ? lmat(0xfff4d0) : gmat(0xe8eef0, 0.6), ink: false }));
      g.add(B(0.03, 0.006, 0.012, K.black, -0.01, y + 0.018, 0, { t: 0.001 }));
      g.add(C(0.018, 0.018, 0.012, K.nickel, -0.094, y, 0, { rz: PI / 2 }));
      g.add(torus(0.007, 0.0015, K.nickel, -0.1, y, 0, { ry: PI / 2 }));
      if (o.lit) g.add(glow(0xfff1c0, 0.003, 0.04, 0.04, 0.103, y, 0));
      return settle(g);
    },
  });

  // ======================================================================
  // 1. 洋館 2층 북향 객실(矢代 부부의 방) — 위조 편지와 협박장
  // ======================================================================
  R('wristwatch', {
    name: '나의 손목시계', room: '1 洋館 2층 矢代 부부의 방', kind: 'hand', size: [0.23, 0.012, 0.032],
    desc: '「十一時十五分」 — 珠緒가 샹송을 부르며 계단을 뛰어 내려갔을 때 ‘나’가 본 시각(三). 화장터 귀로 날엔 ‘책상에 두고 나갔다’고 アタピン에게 지적당한다(十一). 1940년대 국산 30mm 크롬 케이스, 흰 문자판, 가죽 줄(고증 추정, 상표 없음). 상태: o.h, o.m 바늘(기본 11:15).',
    build: (o = {}) => {
      const g = grp(), h = o.h != null ? o.h : 11, m = o.m != null ? o.m : 15;
      [-1, 1].forEach((s) => { g.add(B(0.095, 0.003, 0.018, 0x5a3a24, s * 0.068, 0.0015, 0)); g.add(B(0.01, 0.003, 0.02, K.nickel, s * 0.019, 0.004, 0, { t: 0.001 })); });
      g.add(B(0.012, 0.004, 0.022, K.nickel, 0.115, 0.002, 0, { t: 0.001 }));
      g.add(C(0.016, 0.016, 0.008, K.nickel, 0, 0.006, 0, { seg: 24, t: 0.001 }));
      const dial = tex('watch-dial', 64, 64, (x, w, hh) => { x.fillStyle = '#ece6d6'; x.fillRect(0, 0, w, hh); x.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; x.fillRect(w / 2 + Math.sin(a) * 26 - 1.5, hh / 2 - Math.cos(a) * 26 - 1.5, 3, 3); } });
      g.add(flat(0.028, 0.028, dial, 0, 0.0102, 0));
      const ha = -((h % 12) + m / 60) / 12 * PI * 2, ma = -m / 60 * PI * 2;
      g.add(B(0.0016, 0.0006, 0.008, K.black, Math.sin(-ha) * 0.004, 0.0108, -Math.cos(-ha) * 0.004, { ry: ha, ink: false }));
      g.add(B(0.0012, 0.0006, 0.012, K.black, Math.sin(-ma) * 0.006, 0.0112, -Math.cos(-ma) * 0.006, { ry: ma, ink: false }));
      g.add(C(0.015, 0.015, 0.0015, K.glass, 0, 0.0115, 0, { mat: gmat(0xffffff, 0.2), ink: false, seg: 24 }));
      g.add(C(0.002, 0.002, 0.005, K.nickel, 0.018, 0.006, 0, { rz: PI / 2, seg: 8, t: 0.0008 }));
      return settle(g);
    },
  });
  // 歌川家 用箋: 붉은 세로 괘선 20행, 왼쪽 아래 「歌川」 (원작 「うちの用箋」, 이름이 든 用箋)
  function yosenBase(x, w, h, seed) {
    paperBG(x, w, h, '#efe9d8', seed, { age: 0.1 });
    x.strokeStyle = 'rgba(170,60,50,.55)'; x.lineWidth = 1.2;
    x.strokeRect(w * 0.06, h * 0.07, w * 0.88, h * 0.84);
    for (let i = 1; i < 20; i++) { const xx = w * 0.06 + i * w * 0.88 / 20; x.beginPath(); x.moveTo(xx, h * 0.07); x.lineTo(xx, h * 0.91); x.stroke(); }
    x.fillStyle = 'rgba(170,60,50,.75)'; x.font = `bold ${Math.round(w * 0.045)}px ${FM}`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('우타가와', w * 0.07, h * 0.95);
  }
  const forgedTex = (k, marked) => tex('forged-' + k + (marked ? '-m' : ''), 364, 514, (x, w, h) => {
    yosenBase(x, w, h, 120 + k);
    const step = w * 0.88 / 20;
    for (let i = 0; i < 17; i++) scribble(x, w * 0.94 - step * (i + 0.5), h * 0.1, h * (k === 1 && i > 11 ? 0.5 : 0.88), step * 0.62, 200 + k * 31 + i, 'rgba(25,28,45,.7)');
    if (marked) {   // 대조 퍼즐에서 플레이어가 그어 넣는 붉은 연필 표시(『』 가필 / （） 삭제)
      x.strokeStyle = 'rgba(200,40,30,.9)'; x.lineWidth = 3; x.fillStyle = 'rgba(200,40,30,.9)'; x.font = `bold 26px ${FM}`; x.textAlign = 'center';
      const mk = (col, y0, y1, s0, s1) => { const cx = w * 0.94 - step * (col + 0.5); x.fillText(s0, cx + step * 0.5, y0); x.fillText(s1, cx - step * 0.5, y1); };
      if (k === 0) { mk(3, h * 0.2, h * 0.62, '『', '』'); mk(9, h * 0.34, h * 0.44, '（', '）'); }
      else { mk(2, h * 0.12, h * 0.3, '『', '』'); }
    }
  });
  const envTex = (k) => tex('env-' + k, 240, 470, (x, w, h) => {
    paperBG(x, w, h, k === 'threat' ? '#e4dcc6' : '#d9c9a4', 130 + k.length, { age: 0.18 });
    x.strokeStyle = 'rgba(180,60,40,.9)'; x.lineWidth = 2; x.strokeRect(w - 70, 14, 52, 60);
    x.fillStyle = 'rgba(160,70,50,.75)'; x.fillRect(w - 66, 18, 44, 52);   // 우표
    x.strokeStyle = 'rgba(30,30,40,.75)'; x.lineWidth = 2.5; x.beginPath(); x.arc(w - 66, 74, 30, 0, 7); x.stroke();
    x.fillStyle = 'rgba(30,30,40,.8)'; x.font = `bold 16px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('N마치', w - 66, 66); x.font = `12px ${FE}`; x.fillText('22.--.--', w - 66, 84);
    for (let i = 0; i < 2; i++) scribble(x, w * 0.5 - i * 40, 110, h - 60, 24, 140 + i + k.length, 'rgba(25,25,35,.75)');
  });
  R('forged-letter', {
    name: '가즈마 명의의 위조 편지와 봉투', room: '1 洋館 2층 矢代 부부의 방', kind: 'hand', size: [0.33, 0.003, 0.28],
    desc: '7월 10일 아침 도착한 一馬의 편지(二). 필적은 一馬 것 같지만 자세히 보면 「念入りに筆をまねた形跡」 — 원문을 한 번 뜯어 그대로 옮겨 쓰고 두 구절을 덧붙이고 「お京さんを」를 뺐다(三). 종이는 広間 デスク의 「うちの用箋」. 편지 본문은 저작권 때문에 읽히지 않는 필적으로 두고, 게임 UI가 요약을 보여 준다. 歌川家 用箋 두 장(붉은 세로 괘선)과 長形 봉투(고증 추정). 상태: o.marked 대조 퍼즐 뒤 붉은 연필로 가필 『』·삭제 （） 자리를 표시한 모습.',
    build: (o = {}) => {
      const g = grp();
      g.add(flat(0.182, 0.257, forgedTex(1, o.marked), -0.06, 0.001, 0.005, { rz: 0.08 }));
      g.add(flat(0.182, 0.257, forgedTex(0, o.marked), -0.03, 0.0018, 0.0, { rz: -0.03 }));
      g.add(flat(0.12, 0.235, envTex('forged'), 0.1, 0.0012, 0.01, { rz: 0.12 }));
      return settle(g);
    },
  });
  const threatTex = () => tex('threat', 420, 540, (x, w, h) => {
    paperBG(x, w, h, '#f1ede2', 150, { age: 0.12, folds: [[0, 0.33, 1, 0.33], [0, 0.66, 1, 0.66]] });
    x.strokeStyle = 'rgba(90,120,170,.45)'; x.lineWidth = 1; for (let y = 70; y < h - 30; y += 26) { x.beginPath(); x.moveTo(30, y); x.lineTo(w - 30, y); x.stroke(); }
    x.strokeStyle = 'rgba(200,90,90,.4)'; x.beginPath(); x.moveTo(60, 40); x.lineTo(60, h - 20); x.stroke();
    x.fillStyle = 'rgba(24,26,52,.88)'; x.font = `22px ${FB}`; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const r = rng(151), line = '오카지 님은 누가 죽였나.';
    let xx = 70; for (const ch of line) { x.save(); x.translate(xx, 112 + (r() - 0.5) * 6); x.rotate((r() - 0.5) * 0.2); x.fillText(ch, 0, 0); x.restore(); xx += 21 + r() * 3; }
    hscribble(x, 70, w - 60, 164, 22, 152, 'rgba(24,26,52,.8)'); hscribble(x, 70, w - 120, 216, 22, 153, 'rgba(24,26,52,.8)');
    for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(30,32,70,${0.35 + r() * 0.4})`; x.beginPath(); x.ellipse(80 + r() * (w - 160), 140 + r() * 110, 4 + r() * 16, 3 + r() * 9, r() * 3, 0, 7); x.fill(); }   // 싸구려 잉크 얼룩
  });
  R('threat-letter', {
    name: '오카지 협박장과 N마치 소인 봉투', room: '1 洋館 2층 矢代 부부의 방', kind: 'hand', size: [0.34, 0.003, 0.28],
    desc: '一馬가 ツボ平에서 꺼내 보인 봉서(一). 흔한 「レターペーパア」에 필적을 감춘 서툰 글씨, 싸구려 잉크 얼룩투성이, 소인은 가까운 N町. 첫 줄만 원문대로 읽힌다: 「お梶さまは誰に殺されたか。」 나머지 두 줄은 얼룩으로 번졌다(원문 인용 제한). 진상: あやか가 보낸 무대장치(二十四). 가로 괘선 레터페이퍼(세 번 접힌 자국)와 洋封筒(고증 추정). 상태: o.envelope=false 봉투 없이.',
    build: (o = {}) => {
      const g = grp();
      g.add(flat(0.21, 0.27, threatTex(), -0.05, 0.001, 0, { rz: -0.05 }));
      if (o.envelope !== false) g.add(flat(0.09, 0.175, envTex('threat'), 0.12, 0.0016, 0.03, { rz: 0.3 }));
      return settle(g);
    },
  });
  // ======================================================================
  // 2. 洋館 1층 広間 블록(広間·談話室·撞球室) — 허브
  // ======================================================================
  const shukumeiTex = () => tex('shukumei', 364, 514, (x, w, h) => {
    yosenBase(x, w, h, 160);
    x.fillStyle = 'rgba(20,22,40,.92)'; x.font = `bold 46px ${FB}`;
    const step = w * 0.88 / 20;
    vtext(x, '8월 9일', w * 0.94 - step * 6.5, h * 0.16, 46, { jit: 0.12, seed: 161, gap: 1.12 });
    vtext(x, '숙명의 날', w * 0.94 - step * 10.5, h * 0.24, 46, { jit: 0.12, seed: 162, gap: 1.12 });
  });
  R('shukumei-paper', {
    name: '‘8월 9일, 숙명의 날’ 쪽지', room: '2 広間 블록', kind: 'hand', size: [0.182, 0.008, 0.257],
    desc: '歌川家 用箋에 펜으로 쓴 예고. 첫 장은 8월 4일 잠그고 나간 一馬 부부 방 책상 위(二十), 둘째 장은 8월 8일 밤 広間 「中央柱」(二十二). 둘째 장은 平野警部가 범인을 흔들려고 직접 붙인 심리 공작이었다(二十三) — 범인은 그것을 결행 신호로 썼다. 상태: o.pin 압정을 꽂은 모습(기둥에 붙인 것).',
    build: (o = {}) => {
      const g = grp(flat(0.182, 0.257, shukumeiTex(), 0, 0.001, 0));
      if (o.pin) { g.add(C(0.006, 0.006, 0.002, K.brass, 0, 0.003, -0.11, { t: 0.001 })); g.add(C(0.001, 0.001, 0.006, K.nickel, 0, 0.005, -0.11, { ink: false, seg: 5 })); }
      return settle(g);
    },
  });
  R('central-pillar', {
    name: '홀의 가운데 기둥', room: '2 広間 블록', kind: 'floor', size: [0.6, 3.3, 0.6],
    desc: '「広間の中央柱」에 「八月九日、宿命の日」 벽보가 붙는다(二十二). 23장의 あやか는 「玄関の柱」, 28장은 「広間の柱」라 해 원작 안에서도 흔들린다 — 이 테마는 22장을 따른다. 2층 복도 남쪽 벽을 받치는 RC 기둥(0.45m 각, 회반죽), 밑동 1m는 大谷石, 楢 기하학 띠(고증 추정). 상태: o.poster 벽보가 붙음.',
    build: (o = {}) => {
      const g = grp(), nm = woodMat('pillar-nara', '#74522f', 18);
      g.add(B(0.6, 1.0, 0.6, 0xffffff, 0, 0.5, 0, { mat: oyaMat() }));
      g.add(B(0.62, 0.05, 0.62, 0xffffff, 0, 1.0, 0, { mat: nm }));
      g.add(B(0.45, 2.27, 0.45, 0xffffff, 0, 1.0 + 2.27 / 2, 0, { mat: plasterMat('pl', '#e4dcc8', 19) }));
      g.add(B(0.53, 0.06, 0.53, 0xffffff, 0, 2.45, 0, { mat: nm }));
      g.add(B(0.6, 0.04, 0.6, 0xffffff, 0, 3.28, 0, { mat: nm }));
      [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([sx, sz]) => [-0.12, 0.12].forEach((d) => {
        const x = sx ? sx * 0.228 : d, z = sz ? sz * 0.228 : d;
        g.add(B(sx ? 0.006 : 0.025, 0.95, sz ? 0.006 : 0.025, K.nara, x, 1.95, z, { ink: false }));
      }));
      if (o.poster) { const p = S(0.182, 0.257, shukumeiTex(), 0, 1.55, 0.2265); g.add(p); g.add(BL(0.006, K.brass, 0, 1.665, 0.229)); }
      return g;
    },
  });
  R('hall-hearth', {
    name: '홀의 오야석 벽난로', room: '2 広間 블록', kind: 'wall', size: [2.0, 2.4, 0.95],
    desc: '원작에 없음. 라이트 양식 주택의 중심은 거의 언제나 大谷石 벽난로다(帝国ホテル·自由学園明日館 계열, 고증 추정). 여름 산장이라 불은 없고, 선반에 정전 대비 램프를 올려 둔다. 아래 1.3m 大谷石, 楢 선반, 위는 회벽과 楢 기하학 틀, 앞에 大谷石 바닥판, 무쇠 장작받침과 장작. 상태: o.lit 불을 피움.',
    build: (o = {}) => {
      const g = grp(), om = oyaMat(), nm = woodMat('hearth-nara', '#74522f', 20);
      [-1, 1].forEach((s) => g.add(B(0.55, 1.3, 0.45, 0xffffff, s * 0.675, 0.65, 0.225, { mat: om })));
      g.add(B(0.8, 0.55, 0.45, 0xffffff, 0, 1.025, 0.225, { mat: om }));
      g.add(B(0.8, 0.75, 0.3, 0x18140f, 0, 0.375, 0.15, { ink: false }));
      g.add(B(2.0, 0.07, 0.5, 0xffffff, 0, 1.335, 0.25, { mat: nm }));
      g.add(B(1.6, 1.0, 0.35, 0xffffff, 0, 1.87, 0.175, { mat: plasterMat('pl2', '#e4dcc8', 21) }));
      [[-0.8, 1.87, 0.04, 1.0], [0.8, 1.87, 0.04, 1.0]].forEach(([x, y, w2, h2]) => g.add(B(w2, h2, 0.36, 0xffffff, x, y, 0.18, { mat: nm })));
      g.add(B(1.64, 0.05, 0.37, 0xffffff, 0, 2.375, 0.185, { mat: nm }));
      g.add(B(0.5, 0.5, 0.008, K.nara, 0, 1.87, 0.354, { ink: false })); g.add(B(0.36, 0.36, 0.01, K.naraL, 0, 1.87, 0.356, { ink: false })); g.add(B(0.16, 0.16, 0.012, K.walnut, 0, 1.87, 0.358, { ink: false }));
      g.add(B(1.9, 0.04, 0.5, 0xffffff, 0, 0.02, 0.7, { mat: om }));
      [-0.22, 0.22].forEach((x) => { g.add(B(0.03, 0.03, 0.26, K.iron, x, 0.06, 0.18)); g.add(B(0.03, 0.18, 0.03, K.iron, x, 0.12, 0.32)); });
      [[-0.05, 0.1, 0.16], [0.08, 0.1, 0.2], [0.0, 0.17, 0.18]].forEach(([x, y, z], i) => g.add(C(0.04, 0.045, 0.55, 0x6a4a30, x, y, z, { rz: PI / 2 + (i - 1) * 0.15 })));
      if (o.lit) { const f = G.PropLib.fire({ w: 0.55, d: 0.08, h: 0.45, kind: 'wood', spread: 0.3, back: 0.025, gw: 0.75, gh: 0.7, seed: 18 }); f.position.set(0, 0.08, 0.335); g.add(f); }   // 화구 어둠(상자) 바로 앞
      return g;
    },
  });
  R('hall-sofa', {
    name: '홀의 가죽 소파', room: '2 広間 블록', kind: 'floor', size: [1.9, 0.85, 0.85],
    desc: '「広間」의 「ソファー」 — 첫날 밤 王仁이 珠緒를 끌어안고 앉은 곳(三). 라이트풍의 낮고 각진 楢 틀에 다갈색 가죽 쿠션을 얹은 3인용(고증 추정). 談話室에도 같은 것을 하나 둔다.',
    build: () => {
      const g = grp(), nm = woodMat('sofa-nara', '#74522f', 22);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.07, 0.1, 0.07, K.walnutD, sx * 0.88, 0.05, sz * 0.38)));
      g.add(B(1.9, 0.12, 0.85, 0xffffff, 0, 0.16, 0, { mat: nm }));
      [-0.535, 0, 0.535].forEach((x) => g.add(B(0.52, 0.13, 0.66, K.leather, x, 0.285, 0.06)));
      [-0.535, 0, 0.535].forEach((x) => g.add(B(0.52, 0.4, 0.16, K.leather, x, 0.55, -0.31, { rx: -0.08 })));
      [-1, 1].forEach((s) => g.add(B(0.16, 0.48, 0.85, 0xffffff, s * 0.87, 0.46, 0, { mat: nm })));
      g.add(B(1.9, 0.1, 0.12, 0xffffff, 0, 0.8, -0.365, { mat: nm }));
      [-1, 1].forEach((s) => g.add(B(0.18, 0.02, 0.87, K.naraL, s * 0.87, 0.71, 0)));
      g.add(lump(0.36, 0.3, 0.12, K.cushion, -0.55, 0.52, -0.18, 221, { amp: 0.15, rz: 0.2 }));
      return at(g, 0, 0.36, 0.1);
    },
  });
  // 커피잔: 몸통은 한 면 lathe, 입술 띠는 위아래 두 겹으로 나눠 큰 이(두 겹)·작은 이(윗겹)를 뺄 수 있게 만든다
  const CHIPS = { pika: { big: [0.7], small: [3.3] }, kayo: { big: [0.5, 2.7], small: [1.7, 4.6] } };
  function arcsWithout(gaps) {   // gaps: [중심각, 폭] → 남는 호 목록 [시작, 길이]
    if (!gaps.length) return [[0, PI * 2]];
    const g = gaps.map(([c, w]) => [c - w / 2, c + w / 2]).sort((a, b) => a[0] - b[0]), out = [];
    for (let i = 0; i < g.length; i++) { const e = g[i][1], s = (i + 1 < g.length ? g[i + 1][0] : g[0][0] + PI * 2); if (s > e) out.push([e, s - e]); }
    return out;
  }
  function coffeeCup(o = {}) {
    const g = grp(), pm = dmat(K.porcelain), ch = CHIPS[o.chipped] || { big: [], small: [] };
    if (o.saucer !== false) {
      g.add(lathe([[0.03, 0], [0.032, 0.003], [0.045, 0.004], [0.062, 0.012], [0.0675, 0.015]], 0xffffff, 0, 0, 0, { mat: pm, t: 0.0012 }));
      g.add(torus(0.064, 0.0008, K.gold, 0, 0.0135, 0, { rx: PI / 2, ink: false, ts: 40 }));
    }
    const y0 = o.saucer !== false ? 0.006 : 0;
    g.add(lathe([[0.019, 0], [0.021, 0.004], [0.02, 0.005], [0.03, 0.012], [0.036, 0.025], [0.038, 0.04], [0.0385, 0.047]], 0xffffff, 0, y0, 0, { mat: pm, t: 0.0012 }));
    const big = ch.big.map((a) => [a, 0.36]), small = ch.small.map((a) => [a, 0.15]);
    arcsWithout(big).forEach(([s, l]) => g.add(M(new THREE.LatheGeometry([new THREE.Vector2(0.0385, 0.047), new THREE.Vector2(0.039, 0.051)], Math.max(3, Math.round(l * 8)), s, l), 0xffffff, 0, y0, 0, { mat: pm, t: 0.0008 })));
    arcsWithout(big.concat(small)).forEach(([s, l]) => g.add(M(new THREE.LatheGeometry([new THREE.Vector2(0.039, 0.051), new THREE.Vector2(0.039, 0.055)], Math.max(3, Math.round(l * 8)), s, l), 0xffffff, 0, y0, 0, { mat: pm, t: 0.0008 })));
    big.concat(small).forEach(([a, w], i) => {   // 깨진 단면(유약 없는 흰 바탕)
      const deep = i < big.length, yy = y0 + (deep ? 0.047 : 0.051);
      g.add(B(0.004, 0.0012, 0.0045, K.chipFace, Math.sin(a) * 0.0388, yy, Math.cos(a) * 0.0388, { ry: a, ink: false }));
    });
    g.add(torus(0.0382, 0.0007, K.gold, 0, y0 + 0.041, 0, { rx: PI / 2, ink: false, ts: 40 }));
    g.add(torus(0.013, 0.003, K.porcelain, 0.046, y0 + 0.03, 0, { arc: PI * 1.1, rz: -PI * 0.55, mat: pm }));
    if (o.full) g.add(disc(0.0355, K.coffee, 0, y0 + 0.044, 0));
    return g;
  }
  R('coffee-cup', {
    name: '커피잔과 받침(이 빠진 잔·성한 잔)', room: '2 広間 블록', kind: 'hand', size: [0.135, 0.061, 0.135],
    desc: '7월 26일 만찬의 커피(十四·十五). ピカ一가 난동 때 탁자를 뒤집어 한 다스 넘게 이가 빠진 뒤로, 잔이 모자라 그에게 늘 이 빠진 잔이 돌아간다. ピカ一 전용은 ‘큰 이 하나·작은 이 하나’, 加代子에게 간 잔은 ‘큰 이 둘·작은 이 둘’, 다른 잔은 성하다. 이 빠진 정도를 아는 사람은 잔을 다루는 사람들뿐이다. 1930년대 국산 양식기 백자에 금선 두 줄(고증 추정, 상표 없음). 상태: o.chipped=\'pika\'|\'kayo\' 이 빠진 잔, o.full 커피가 담김, o.saucer=false 받침 없이.',
    build: (o = {}) => coffeeCup(o),
  });
  R('side-table', {
    name: '소파 옆 긴 탁자(커피를 늘어놓는 곳)', room: '2 広間 블록', kind: 'floor', size: [1.0, 0.55, 0.6],
    desc: '「広間のそこのテーブルの上」 — 커피는 調理場에서 설탕·우유까지 넣어 이 탁자에 늘어놓았다가 食堂으로 날랐다(十五). あやか는 변소에서 돌아오는 길에 그것을 확인하고 ‘정원의 인영’ 소동을 일으켜 남자 대여섯이 이 탁자 곁을 지나게 만든다(二十七). 楢 상판과 아래 선반(고증 추정). 상태: o.cups 숫자만큼 커피잔을 늘어놓음(앞줄 끝 두 개는 이 빠진 잔).',
    build: (o = {}) => {
      const g = grp(), nm = woodMat('st-nara', '#74522f', 23);
      g.add(B(1.0, 0.03, 0.6, 0xffffff, 0, 0.535, 0, { mat: nm }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, 0.52, 0.05, 0xffffff, sx * 0.46, 0.26, sz * 0.26, { mat: nm })));
      g.add(B(0.92, 0.02, 0.52, K.walnut, 0, 0.15, 0));
      [-1, 1].forEach((s) => g.add(B(0.9, 0.06, 0.02, K.walnut, 0, 0.49, s * 0.27)));
      const n = Math.min(o.cups || 0, 18);
      for (let i = 0; i < n; i++) {
        const c = coffeeCup({ full: true, chipped: i === n - 1 ? 'kayo' : i === n - 2 ? 'pika' : null });
        c.position.set(-0.41 + (i % 6) * 0.165, 0.55, -0.2 + Math.floor(i / 6) * 0.17); g.add(c);
      }
      return at(g, 0, 0.56, 0);
    },
  });
  const yosenBlankTex = () => tex('yosen-blank', 182, 257, (x, w, h) => yosenBase(x, w, h, 170));
  const genkoTex = (written, seed = 0) => tex('genko-' + (written ? 'w' : 'b') + seed, 256, 182, (x, w, h) => {
    paperBG(x, w, h, '#efe8d4', 180 + seed, { age: 0.08 });
    x.strokeStyle = 'rgba(160,70,50,.6)'; x.lineWidth = 1;
    const cw = w * 0.9 / 21, ch = h * 0.84 / 20, x0 = w * 0.05, y0 = h * 0.08;
    for (let c = 0; c < 21; c++) if (c !== 10) for (let r = 0; r < 20; r++) x.strokeRect(x0 + c * cw + 0.5, y0 + r * ch + 0.5, cw - 1, ch - 1);
    if (written) for (let c = 0; c < 21; c++) if (c !== 10 && c % 1 === 0) scribble(x, x0 + (20 - c) * cw + cw / 2, y0 + 2, y0 + h * (0.4 + ((c * 7 + seed) % 5) * 0.1), cw * 0.8, 190 + c + seed * 23, 'rgba(25,25,40,.75)');
  });
  R('hall-desk', {
    name: '홀 구석의 책상(서랍)', room: '2 広間 블록', kind: 'floor', size: [1.2, 0.75, 0.65],
    desc: '「広間の隅のデスク」 — 歌川家 用箋·봉투·원고지, 잉크와 펜이 늘 비치되어 손님이 마음대로 꺼내 쓴다(三·五). 가운데 「ヒキダシ」에 있던 洋館 열쇠 한 묶음이 통째로 사라졌다(五). 위조 편지도 이 用箋으로 썼다. 胡桃 양수 책상(고증 추정). 상태: o.open 가운데 서랍을 당겨 用箋 묶음·봉투·원고지와 빈 열쇠 상자가 보임.',
    build: (o = {}) => {
      const g = grp(), top = 0.75, wm = woodMat('hd-walnut', '#4f3826', 24);
      g.add(B(1.2, 0.035, 0.65, 0xffffff, 0, top - 0.0175, 0, { mat: wm }));
      g.add(B(1.1, 0.004, 0.5, 0x3d4a3a, 0, top + 0.002, 0.02, { ink: false }));   // 책상 깔개
      [-1, 1].forEach((s) => {
        g.add(B(0.34, 0.69, 0.6, 0xffffff, s * 0.42, 0.345, 0, { mat: wm }));
        for (let i = 0; i < 3; i++) { const y = 0.13 + i * 0.2; g.add(B(0.3, 0.17, 0.015, K.walnutD, s * 0.42, y, 0.3075)); g.add(B(0.07, 0.014, 0.02, K.brass, s * 0.42, y + 0.02, 0.32, { t: 0.002 })); }
      });
      g.add(B(0.5, 0.2, 0.012, K.walnutD, 0, 0.5, -0.29));
      const dz = o.open ? 0.32 : 0, dr = piv(g, 0, top - 0.08, dz);
      dr.add(B(0.48, 0.08, 0.012, K.walnutD, 0, 0, 0.3)); dr.add(B(0.07, 0.014, 0.02, K.brass, 0, 0, 0.312, { t: 0.002 }));
      if (o.open) {
        dr.add(B(0.46, 0.01, 0.56, K.walnut, 0, -0.035, 0.02)); [-1, 1].forEach((s) => dr.add(B(0.01, 0.07, 0.56, K.walnut, s * 0.225, 0, 0.02)));
        dr.add(B(0.182, 0.02, 0.257, 0xefe9d8, -0.12, -0.02, -0.05)); dr.add(flat(0.182, 0.257, yosenBlankTex(), -0.12, -0.0095, -0.05));
        dr.add(B(0.12, 0.012, 0.235, 0xd9c9a4, 0.07, -0.024, -0.06, { ry: 0.1 }));
        dr.add(B(0.18, 0.015, 0.13, 0xefe8d4, 0.12, -0.022, 0.18)); dr.add(flat(0.18, 0.13, genkoTex(false), 0.12, -0.0145, 0.18));
        dr.add(B(0.1, 0.03, 0.07, K.kraft, -0.15, -0.015, 0.2)); dr.add(B(0.088, 0.002, 0.058, 0x5a4630, -0.15, 0.0005, 0.2, { ink: false }));   // 비어 있는 열쇠 상자
      }
      return at(g, 0, top, 0.05);
    },
  });
  R('utagawa-yosen', {
    name: '우타가와 집안 편지지 묶음과 봉투', room: '2 広間 블록', kind: 'hand', size: [0.3, 0.012, 0.26],
    desc: '「うちの用箋」(三) — 붉은 세로 괘선, 왼쪽 아래에 「歌川」. 위조 편지(二), 「八月九日、宿命の日」 쪽지(二十)가 모두 이 종이다. 누구나 デスク에서 꺼낼 수 있었다는 것이 핵심. 用箋 한 묶음과 長形 봉투 셋(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.182, 0.01, 0.257, 0xefe9d8, -0.05, 0.005, 0));
      g.add(flat(0.182, 0.257, yosenBlankTex(), -0.05, 0.0102, 0));
      [0, 1, 2].forEach((i) => g.add(B(0.12, 0.0015, 0.235, 0xd9c9a4, 0.09 + i * 0.012, 0.001 + i * 0.0016, 0.005, { ry: 0.1 - i * 0.05, t: 0.0005 })));
      return settle(g);
    },
  });
  R('inkstand-pen', {
    name: '잉크병과 펜대', room: '2 広間 블록', kind: 'hand', size: [0.2, 0.09, 0.1],
    desc: '用箋 옆에 늘 비치된 잉크와 펜(三). 각진 유리 잉크병(검은 베이클라이트 뚜껑), 나무 펜 접시, 강철 펜촉의 펜대(고증 추정, 상표 없음).',
    build: () => {
      const g = grp();
      g.add(B(0.2, 0.015, 0.1, 0xffffff, 0, 0.0075, 0, { mat: woodMat('pen-tray', '#5a4030', 25) }));
      g.add(B(0.17, 0.004, 0.025, K.walnutD, 0, 0.016, 0.025, { ink: false }));
      g.add(B(0.045, 0.05, 0.045, K.glass, -0.05, 0.04, -0.015, { mat: gmat(0x8fa0a8, 0.55) }));
      g.add(B(0.04, 0.03, 0.04, 0x161a3a, -0.05, 0.032, -0.015, { ink: false }));
      g.add(C(0.011, 0.011, 0.008, K.glass, -0.05, 0.069, -0.015, { mat: gmat(0x8fa0a8, 0.55) }));
      g.add(C(0.013, 0.013, 0.018, K.black, -0.05, 0.082, -0.015));
      g.add(C(0.0042, 0.0035, 0.15, 0x3a2a20, 0.02, 0.022, 0.025, { rz: PI / 2, seg: 10 }));
      g.add(B(0.022, 0.002, 0.006, K.steel || 0xb4b7ba, 0.105, 0.021, 0.025, { t: 0.0008 }));
      return settle(g);
    },
  });
  function bitKey(len = 0.075, c = K.iron) {   // 1930년대 장식 자물쇠용 막대 열쇠
    const k = grp();
    k.add(torus(0.009, 0.0022, c, -len / 2 + 0.009, 0, 0, { rx: PI / 2 }));
    k.add(C(0.0024, 0.0024, len - 0.02, c, 0.004, 0, 0, { rz: PI / 2, seg: 8, t: 0.0008 }));
    k.add(B(0.012, 0.0028, 0.009, c, len / 2 - 0.008, 0, 0.0055, { t: 0.0008 }));
    return k;
  }
  R('key-ring', {
    name: '양관 열쇠 한 묶음(사라진 것)', room: '2 広間 블록', kind: 'hand', size: [0.23, 0.007, 0.23],
    desc: '같은 열쇠 3벌 중 「広間のデスクのヒキダシ」에 있던 묶음 — 전부 사라졌고 끝내 나오지 않는다(五·十一). 王仁·丹後 사이 연결문 열쇠도 여기 들어 있었다. 진상: あやか가 빼내 ピカ一 방에 두는 식으로 넘겼다(二十五). 무쇠 고리에 막대 열쇠 열두 개, 몇 개에 놋쇠 꼬리표(고증 추정, 사건 재연·회상용).',
    build: () => {
      const g = grp();
      g.add(torus(0.035, 0.0025, K.ironD, 0, 0.0025, 0, { rx: PI / 2 }));
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * PI * 2 + (i % 3) * 0.05, k = bitKey(0.072 + (i % 3) * 0.006, i % 4 === 0 ? K.brassD : K.iron);
        k.position.set(Math.cos(a) * (0.035 + 0.036), 0.0025 + (i % 2) * 0.002, Math.sin(a) * (0.035 + 0.036)); k.rotation.y = -a; g.add(k);
        if (i % 3 === 1) g.add(C(0.009, 0.009, 0.0015, K.brass, Math.cos(a + 0.12) * 0.05, 0.005, Math.sin(a + 0.12) * 0.05, { seg: 12, t: 0.0008 }));
      }
      return settle(g);
    },
  });
  R('room-key', {
    name: '객실 열쇠 하나(놋쇠 꼬리표)', room: '2 広間 블록', kind: 'hand', size: [0.12, 0.006, 0.04],
    desc: '王仁의 열쇠는 우연히 秋子가 맡고 있었다 — 1시경 그녀가 갔을 때 문이 잠겨 있었고, 그 열쇠로 열고 들어갔다가 잠그고 나왔다(五). 안팎 공용 막대 열쇠와 타원 놋쇠 꼬리표(번호는 원작에 없어 새기지 않음, 고증 추정).',
    build: () => {
      const g = grp(), k = bitKey(0.08); k.position.set(0.015, 0.003, 0); g.add(k);
      g.add(torus(0.008, 0.0015, K.brassD, -0.03, 0.003, 0, { rx: PI / 2 }));
      const tag = M(new THREE.CylinderGeometry(0.02, 0.02, 0.002, 20), K.brass, -0.052, 0.002, 0, { t: 0.0008 }); tag.scale.set(1, 1, 0.6); g.add(tag);
      return settle(g);
    },
  });
  const dialTex = () => tex('cuckoo-dial', 128, 128, (x, w, h) => {
    x.fillStyle = '#efe6cc'; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 2, 0, 7); x.fill();
    x.fillStyle = '#2a2018'; x.font = `bold 13px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i / 12 * PI * 2; x.fillText(s, w / 2 + Math.sin(a) * 48, h / 2 - Math.cos(a) * 48); });
  });
  R('hato-dokei', {
    name: '홀의 뻐꾸기시계(4분 늦음)', room: '2 広間 블록', kind: 'wall', size: [0.4, 0.97, 0.17],
    desc: '「広間の鳩時計は四分おくれている」(十五). 7월 26일 海老塚가 奥田을 데려왔을 때 마침 7시를 울렸다(十四) — 실제 시각은 7시 4분. 神山의 Movado와 대조해 보정하는 시각 퍼즐 장치. 독일 흑림풍 조각 鳩時計: 집 모양 몸통, 잎 조각과 새, 로마 숫자판, 진자, 솔방울 추 둘(고증 추정). 상태: o.h·o.m 바늘(기본 7:00), o.cuckoo 뻐꾸기가 나옴.',
    build: (o = {}) => {
      const g = grp(), wm = woodMat('cuckoo', '#4a3220', 26), cy = 1.98, h = o.h != null ? o.h : 7, m = o.m != null ? o.m : 0;
      g.add(B(0.28, 0.3, 0.13, 0xffffff, 0, cy, 0.065, { mat: wm }));
      [-1, 1].forEach((s) => g.add(B(0.2, 0.014, 0.17, 0xffffff, s * 0.08, cy + 0.19, 0.085, { rz: -s * 0.62, mat: wm })));
      [[-0.15, cy - 0.05, 0.11], [0.15, cy - 0.05, 0.11], [0, cy - 0.17, 0.12], [-0.12, cy + 0.12, 0.1], [0.12, cy + 0.12, 0.1]].forEach(([x, y, s], i) => g.add(lump(s, s * 0.9, 0.05, 0x3a2616, x, y, 0.11, 271 + i, { amp: 0.45 })));
      g.add(lump(0.07, 0.05, 0.04, 0x3a2616, 0, cy + 0.27, 0.09, 276, { amp: 0.3 }));
      g.add(M(new THREE.CircleGeometry(0.07, 28), 0xffffff, 0, cy - 0.02, 0.1315, { mat: T.mat(0xffffff, { map: dialTex() }), ink: false }));
      const ha = -((h % 12) + m / 60) / 12 * PI * 2, ma = -m / 60 * PI * 2;
      g.add(B(0.006, 0.04, 0.003, K.black, -Math.sin(ha) * 0.018, cy - 0.02 + Math.cos(ha) * 0.018, 0.134, { rz: ha, ink: false }));
      g.add(B(0.004, 0.058, 0.003, K.black, -Math.sin(ma) * 0.027, cy - 0.02 + Math.cos(ma) * 0.027, 0.136, { rz: ma, ink: false }));
      g.add(B(0.05, 0.05, 0.01, 0x2a1a10, 0, cy + 0.09, 0.135));
      if (o.cuckoo) { g.add(lump(0.05, 0.03, 0.03, 0x6a5a3a, 0, cy + 0.09, 0.16, 277, { amp: 0.2 })); }
      g.add(C(0.002, 0.002, 0.26, K.brassD, 0, cy - 0.28, 0.06, { seg: 6, ink: false }));
      g.add(M(new THREE.CircleGeometry(0.035, 6), K.brass, 0, cy - 0.42, 0.064, { ink: false }));
      [-0.06, 0.06].forEach((x, i) => {
        g.add(C(0.0015, 0.0015, i ? 0.45 : 0.32, K.brassD, x, cy - 0.15 - (i ? 0.225 : 0.16), 0.05, { seg: 5, ink: false }));
        g.add(lathe([[0, 0], [0.017, 0.02], [0.02, 0.06], [0.014, 0.1], [0, 0.11]], 0x4a3a28, x, cy - 0.15 - (i ? 0.56 : 0.43), 0.05, { t: 0.002 }));
      });
      return g;
    },
  });
  const gobanTex = () => tex('goban', 256, 274, (x, w, h) => {
    x.fillStyle = '#d8b46a'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 30, 281, 'rgba(120,80,30,.18)');
    x.strokeStyle = '#1e1810'; x.lineWidth = 1.4; const m = 14, sx = (w - 2 * m) / 18, sy = (h - 2 * m) / 18;
    for (let i = 0; i < 19; i++) { x.beginPath(); x.moveTo(m + i * sx, m); x.lineTo(m + i * sx, h - m); x.stroke(); x.beginPath(); x.moveTo(m, m + i * sy); x.lineTo(w - m, m + i * sy); x.stroke(); }
    x.fillStyle = '#1e1810'; [3, 9, 15].forEach((a) => [3, 9, 15].forEach((b) => { x.beginPath(); x.arc(m + a * sx, m + b * sy, 3, 0, 7); x.fill(); }));
  });
  const stoneGeo = () => { const g = new THREE.SphereGeometry(0.011, 16, 8); g.scale(1, 0.4, 1); return g; };
  R('go-ban', {
    name: '다리 달린 바둑판과 바둑통 한 쌍', room: '2 広間 블록', kind: 'floor', size: [0.8, 0.28, 0.46],
    desc: '広間의 「碁盤」(十五). 7월 26일 밤 あやか가 「指の魔術使い」라 고발하자 ピカ一는 옆 碁盤의 바둑돌을 집어 손가락 사이로 내고 감추는 묘기로 응수한다 — 巨勢가 ‘격투의 부재’를 깨닫는 계기(二十七). 多門도 매일 바둑을 둔다. 榧 판(1尺5寸×1尺4寸, 두께 5寸)에 くちなし 다리, 桑 碁笥 둘(고증 추정). 상태: o.stones 판 위 돌 개수(기본 14).',
    build: (o = {}) => {
      const g = grp(), kaya = woodMat('kaya', '#d8b46a', 27), bw = 0.424, bd = 0.455, bh = 0.16, lh = 0.11;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0, 0], [0.04, 0], [0.045, 0.03], [0.03, 0.07], [0.04, lh]], 0xffffff, sx * 0.14, 0, sz * 0.15, { mat: kaya, t: 0.002 })));
      g.add(B(bw, bh, bd, 0xffffff, 0, lh + bh / 2, 0, { mat: kaya }));
      g.add(flat(bw - 0.01, bd - 0.01, gobanTex(), 0, lh + bh + 0.0005, 0));
      const n = o.stones != null ? o.stones : 14, r = rng(282), sg = stoneGeo();
      for (let i = 0; i < n; i++) {
        const ix = 3 + Math.floor(r() * 13), iz = 3 + Math.floor(r() * 13);
        const m = new THREE.Mesh(sg, T.mat(i % 2 ? 0xf2efe6 : 0x161616)); m.position.set(-bw / 2 + 0.012 + ix * (bw - 0.024) / 18, lh + bh + 0.004, -bd / 2 + 0.012 + iz * (bd - 0.024) / 18); g.add(m);
      }
      [-1, 1].forEach((s) => {
        g.add(lathe([[0, 0], [0.05, 0], [0.065, 0.03], [0.063, 0.07], [0.055, 0.075]], 0x6a4528, s * 0.34, 0, 0.08, { t: 0.002 }));
        g.add(lathe([[0.058, 0], [0.06, 0.012], [0.04, 0.03], [0, 0.032]], 0x6a4528, s * 0.34, 0.075, 0.08, { t: 0.002 }));
      });
      return at(g, 0, lh + bh, 0);
    },
  });
  R('go-stone', {
    name: '바둑돌 흑백 한 알씩', room: '2 広間 블록', kind: 'hand', size: [0.05, 0.009, 0.022],
    desc: 'ピカ一가 손가락 사이로 내고 감추던 바둑돌(十五 「東西東西…黒白夢幻の恋の巻」). 그 손재주가 加代子의 잔에 독을 넣은 수법과 같다(二十七). 那智黒 흑돌과 대합조개 백돌(지름 22mm, 고증 추정).',
    build: () => {
      const g = grp(), sg = stoneGeo();
      [[-0.013, 0x161616], [0.013, 0xf2efe6]].forEach(([x, c]) => { const m = new THREE.Mesh(sg, T.mat(c)); m.position.set(x, 0.0045, 0); T.ink(m, 0.0008, false); g.add(m); });
      return g;
    },
  });
  const sometsukeTex = () => tex('sometsuke', 256, 128, (x, w, h) => {
    x.fillStyle = '#eceae2'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#2f4a78'; x.fillStyle = 'rgba(47,74,120,.75)'; x.lineWidth = 3;
    for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(0, 12 + i * 4); x.lineTo(w, 12 + i * 4); x.stroke(); }
    const r = rng(291); for (let i = 0; i < 6; i++) { const cx = i * 44 + 20; x.beginPath(); x.moveTo(cx, 100); x.quadraticCurveTo(cx + 10, 50, cx + 30, 40); x.stroke(); x.beginPath(); x.ellipse(cx + 30, 40, 9, 5, 0.5, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx + 12 + r() * 6, 70, 7, 4, -0.6, 0, 7); x.fill(); }
    x.beginPath(); x.moveTo(0, h - 10); x.lineTo(w, h - 10); x.stroke();
  });
  R('big-vase', {
    name: '홀의 큰 꽃병(산나리)', room: '2 広間 블록', kind: 'floor', size: [0.3, 1.03, 0.3],
    desc: '「大きな花瓶」 — 7월 18일 밤 ピカ一가 あやか에게 치켜들었다가 人見小六이 매달려 바닥에 박살 났다(十). 그 ‘하찮은 말다툼’의 격투가 둘의 打合せ였다(二十六). 높이 55cm 染付 꽃병에 한여름 산의 山百合 세 줄기(고증 추정). 상태: o.broken 깨진 조각이 흩어짐.',
    build: (o = {}) => {
      const g = grp(), vm = T.mat(0xffffff, { map: sometsukeTex() });
      if (o.broken) {
        g.add(lathe([[0, 0], [0.09, 0], [0.12, 0.05], [0.13, 0.08]], 0xffffff, 0, 0, 0, { mat: vm, t: 0.002 }));
        const r = rng(292); for (let i = 0; i < 9; i++) g.add(lump(0.05 + r() * 0.09, 0.012 + r() * 0.02, 0.04 + r() * 0.07, 0xeceae2, (r() - 0.5) * 0.7, 0.01, (r() - 0.5) * 0.6, 293 + i, { amp: 0.6, mat: vm }));
        for (let i = 0; i < 2; i++) g.add(tube([[-0.1 + i * 0.25, 0.01, 0.1], [0.05 + i * 0.2, 0.02, 0.22], [0.2 + i * 0.1, 0.01, 0.3]], 0.004, 0x4f6a35));
        return settle(g);
      }
      g.add(lathe([[0, 0], [0.09, 0], [0.12, 0.06], [0.15, 0.22], [0.13, 0.36], [0.07, 0.46], [0.06, 0.5], [0.085, 0.55], [0.075, 0.55]], 0xffffff, 0, 0, 0, { mat: vm, t: 0.003, seg: 28 }));
      [[-0.06, 0.95, 0.03], [0.07, 1.0, -0.02], [0.0, 0.88, -0.07]].forEach(([x, y, z], i) => {
        g.add(tube([[0, 0.5, 0], [x * 0.5, 0.7, z * 0.5], [x, y - 0.05, z]], 0.004, 0x4f6a35));
        g.add(lathe([[0.004, 0], [0.02, 0.03], [0.045, 0.07], [0.06, 0.08]], 0xf2eee0, x, y - 0.06, z, { rx: -0.5 + i * 0.3, t: 0.0015 }));
        g.add(lump(0.05, 0.012, 0.02, 0x4f6a35, x * 0.7, 0.72 + i * 0.04, z * 0.7, 295 + i, { amp: 0.2, ry: i }));
      });
      return settle(g);
    },
  });
  R('gramophone', {
    name: '탁상 축음기와 레코드 선반', room: '2 広間 블록', kind: 'floor', size: [0.58, 1.22, 0.5],
    desc: '원작에 축음기는 없다. 첫날 밤 広間의 춤과 샹송(三), ピカ一의 「エロダンス」, 珠緒의 프랑스 샹송을 받칠 소리의 출처로 넣었다(고증 추정): 1930년대 국산 卓上 태엽 축음기(뚜껑을 연 호두나무 상자, 턴테이블, 톤암, 사운드박스, 태엽 손잡이)를 楢 받침대에 올리고 아래 선반에 SP판 봉투를 세움.',
    build: () => {
      const g = grp(), nm = woodMat('gram-nara', '#74522f', 28), wm = woodMat('gram-walnut', '#4f3826', 29);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.04, 0.62, 0.04, 0xffffff, sx * 0.23, 0.31, sz * 0.2, { mat: nm })));
      g.add(B(0.5, 0.03, 0.45, 0xffffff, 0, 0.605, 0, { mat: nm })); g.add(B(0.46, 0.02, 0.41, 0xffffff, 0, 0.12, 0, { mat: nm }));
      for (let i = 0; i < 8; i++) g.add(B(0.006, 0.27, 0.27, i % 3 ? 0x8a7a5a : 0x5a4a36, -0.18 + i * 0.04, 0.265, 0, { t: 0.0015 }));
      g.add(B(0.42, 0.17, 0.42, 0xffffff, 0, 0.705, 0, { mat: wm }));
      const lid = piv(g, 0, 0.79, -0.21, { rx: -1.35 }); lid.add(B(0.42, 0.02, 0.42, 0xffffff, 0, 0.01, 0.21, { mat: wm }));
      g.add(C(0.15, 0.15, 0.012, K.felt, -0.03, 0.796, 0.02, { seg: 32 })); g.add(C(0.13, 0.13, 0.004, K.black, -0.03, 0.804, 0.02, { seg: 32 })); g.add(C(0.04, 0.04, 0.005, 0x9a3a32, -0.03, 0.805, 0.02, { seg: 20, ink: false }));
      g.add(tube([[0.16, 0.81, -0.14], [0.15, 0.83, -0.02], [0.06, 0.83, 0.06]], 0.006, K.nickel));
      g.add(C(0.026, 0.026, 0.012, K.nickel, 0.05, 0.825, 0.07, { rx: PI / 2 }));
      g.add(C(0.006, 0.006, 0.06, K.nickel, 0.24, 0.7, 0.05, { rz: PI / 2 })); g.add(B(0.012, 0.08, 0.012, K.black, 0.275, 0.67, 0.05));
      return settle(g);
    },
  });
  const beerLabelMat = () => tmat('beer-label', 256, 96, (x, w, h) => {
    x.fillStyle = '#e8dfc2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a2a22'; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8);
    x.fillStyle = '#8a2a22'; x.font = `bold 44px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('맥주', w / 2, h / 2 + 2);
    speck(x, w, h, 50, '#6a5a40', 2, 301, 0.05, 0.2);
  });
  function beerBottle() {
    const b = grp();
    b.add(lathe([[0, 0], [0.0385, 0], [0.0385, 0.18], [0.031, 0.21], [0.015, 0.25], [0.0135, 0.283], [0.015, 0.29], [0.012, 0.29]], K.brownGlass, 0, 0, 0, { mat: gmat(K.brownGlass, 0.85), t: 0.002 }));
    b.add(M(new THREE.CylinderGeometry(0.0388, 0.0388, 0.075, 24, 1, true), 0xffffff, 0, 0.09, 0, { mat: beerLabelMat(), ink: false }));
    return b;
  }
  R('beer-bottles', {
    name: '맥주 빈병 둘(‘맥주’ 통제 라벨)', room: '2 広間 블록', kind: 'hand', size: [0.33, 0.29, 0.16],
    desc: '人見小六이 「ビールの空瓶」을 쥐고 일어섰고, ピカ一는 맥주 두 병을 양손에 들고 나팔 불며 정원으로 나갔다(五). 1943~49년 맥주는 상표가 폐지되어 모든 회사가 같은 「麥酒」 통제 라벨을 붙였다 — 633ml 갈색 대병(고증 추정). 한 병은 서 있고 한 병은 누워 있다.',
    build: () => {
      const g = grp(), a = beerBottle(); a.position.set(-0.1, 0, 0); g.add(a);
      const b = beerBottle(); b.rotation.z = PI / 2; b.position.set(0.18, 0.0385, 0.03); b.rotation.y = 0.2; g.add(b);
      return settle(g);
    },
  });
  const golfTex = () => tex('golf', 64, 64, (x, w, h) => { x.fillStyle = '#ecebe4'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,120,110,.45)'; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { x.beginPath(); x.arc(i * 6.4 + (j % 2) * 3.2 + 2, j * 6.4 + 2, 1.4, 0, 7); x.fill(); } });
  R('golf-balls', {
    name: '골프공 넷(아야카의 공 놀이)', room: '2 広間 블록', kind: 'hand', size: [0.12, 0.043, 0.07],
    desc: 'あやか가 「お手玉」 하며 놀던 「ゴルフボール」 몇 개를 ピカ一에게 던져 머리와 어깨에 맞혔다(五) — 앙숙 연기의 한 장면. 1940년대 흰 페인트칠 골프공(지름 42.7mm, 고증 추정).',
    build: () => {
      const g = grp(), gm = T.mat(0xffffff, { map: golfTex() });
      [[-0.038, 0.012], [0.0, -0.01], [0.04, 0.014], [0.012, 0.03]].forEach(([x, z]) => g.add(BL(0.0214, 0xffffff, x, 0.0214, z, { mat: gm })));
      return settle(g);
    },
  });
  const planTex = () => tex('room-plan', 720, 470, (x, w, h) => {
    paperBG(x, w, h, '#ece6d4', 310, { age: 0.14, folds: [[0.5, 0, 0.5, 1]] });
    x.strokeStyle = '#2a2520'; x.lineWidth = 2; x.fillStyle = '#1e1a16'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 20px ${FM}`; x.fillText('양관 2층', w / 2, 24);
    const x0 = 18, y0 = 64, cw = (w - 36) / 9, rh = 144, cy = 52;
    const north = ['계단', '변소', '야시로', '빈방', '', '히토미', '계단', '고세'], south = ['', '', '우쓰기', '미야케', '가미야마', '단고', '모치즈키', '우타가와'];
    for (let i = 0; i < 8; i++) { x.strokeRect(x0 + i * cw, y0, cw, rh); x.strokeRect(x0 + i * cw, y0 + rh + cy, cw, rh); }
    x.strokeRect(x0 + 8 * cw, y0, cw, rh * 2 + cy);
    x.font = `bold 15px ${FB}`;
    north.forEach((s, i) => s && x.fillText(s, x0 + i * cw + cw / 2, y0 + rh / 2));
    south.forEach((s, i) => s && x.fillText(s, x0 + i * cw + cw / 2, y0 + rh + cy + rh / 2));
    x.fillText('아야카', x0 + 8 * cw + cw / 2, y0 + rh + cy / 2);
    x.font = `14px ${FM}`; x.fillText('복  도', x0 + 4 * cw, y0 + rh + cy / 2);
    x.strokeStyle = 'rgba(30,26,22,.6)'; x.beginPath(); x.moveTo(x0 + 6 * cw - 4, y0 + rh + cy + 30); x.lineTo(x0 + 6 * cw + 4, y0 + rh + cy + 30); x.stroke();   // 연결문 표시
    x.fillStyle = 'rgba(160,40,30,.8)'; x.beginPath(); x.arc(x0 + 6.5 * cw, y0 + rh + cy + rh - 16, 6, 0, 7); x.fill();
  });
  R('room-plan', {
    name: '경부의 도면(양관 2층 방 배치)', room: '2 広間 블록', kind: 'hand', size: [0.364, 0.002, 0.257],
    desc: '「警部が各自の部屋の位置を書きこんだ図面をひろげた」(五) — 원작 평면도(삽화 ①)는 보지 못했다. 이 도면은 본문(二十 神山의 설명, 五·八·十一)으로 다시 짠 2층 배치를 경부가 연필로 그린 것으로 만든 게임 도구다. 이름만 적고, 원작에 없는 칸(納戸·세면소)은 비워 두었다. 王仁 칸의 붉은 점과 丹後 칸 사이의 연결문 표시.',
    build: () => {
      const g=grp(flat(.364,.257,planTex(),0,.001,0));
      // Only the recentered inspection copy needs to face the hand camera.
      g.addEventListener('added', function facePage() {
        g.removeEventListener('added', facePage);
        if (g.userData.spaceEntry || !g.userData.propDef) return;
        g.rotation.set(0.69, 0.355, 0, 'YXZ');
        g.position.applyEuler(g.rotation);
      });
      return g;
    },
  });
  // 장식 단도 한 자루(칼집에 든 모습)
  function sayaDagger(kind = 0) {
    const d = grp(), sc = [K.lacq, 0x5a2a20, 0x2a2a30][kind % 3], fit = kind % 3 === 1 ? K.brass : K.nickel;
    d.add(B(0.19, 0.02, 0.014, sc, 0.045, 0, 0, { t: 0.002 }));
    d.add(B(0.1, 0.022, 0.016, 0xffffff, -0.1, 0, 0, { mat: tmat('tsuka-' + kind, 64, 16, (x, w, h) => { x.fillStyle = kind % 3 === 1 ? '#6a4a30' : '#ece6d4'; x.fillRect(0, 0, w, h); x.strokeStyle = kind % 3 === 1 ? '#3a2818' : '#22262e'; x.lineWidth = 3; for (let i = 0; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 6, h); x.stroke(); } }) }));
    [-0.15, -0.05, 0.14].forEach((x) => d.add(B(0.008, 0.024, 0.018, fit, x, 0, 0, { t: 0.001 })));
    return d;
  }
  R('dagger-shelf', {
    name: '담화실의 단도 장식장', room: '2 広間 블록', kind: 'wall', size: [1.4, 0.95, 0.18],
    desc: '王仁을 찌른 단도는 「談話室の棚に飾られていた」 것이고(五), 内海를 난자한 단도도 「談話室の飾り棚」 단도 중 하나다(十一). 정계 거물 多門이 북경·파리에서 모은 단도들을 걸어 둔 호두나무 벽 장식장(3단, 단마다 두 자루 받침, 고증 추정). 상태: o.missing 빈 받침 수(0~2) — 빈자리엔 먼지 없는 자국이 남는다.',
    build: (o = {}) => {
      const g = grp(), wm = woodMat('ds-walnut', '#4f3826', 30), y0 = 0.95, miss = o.missing || 0;
      g.add(B(1.4, 0.95, 0.02, 0xffffff, 0, y0 + 0.475, 0.01, { mat: wm }));
      g.add(B(1.3, 0.85, 0.006, 0x5a2e2a, 0, y0 + 0.475, 0.023, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.04, 0.95, 0.18, 0xffffff, s * 0.68, y0 + 0.475, 0.09, { mat: wm })));
      [0, 0.95].forEach((dy) => g.add(B(1.4, 0.04, 0.18, 0xffffff, 0, y0 + dy + (dy ? -0.02 : 0.02), 0.09, { mat: wm })));
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
        const slot = r * 2 + c, x = c ? 0.33 : -0.33, y = y0 + 0.2 + r * 0.28;
        [-0.12, 0.12].forEach((dx) => g.add(B(0.02, 0.05, 0.05, K.brassD, x + dx, y - 0.025, 0.05, { t: 0.002 })));
        if (slot >= 6 - miss) g.add(B(0.3, 0.012, 0.004, 0x7a4a40, x, y + 0.01, 0.027, { ink: false }));
        else { const d = sayaDagger(slot); d.position.set(x, y + 0.01, 0.06); g.add(d); }
      }
      return g;
    },
  });
  R('dagger', {
    name: '장식 단도(씻긴 한 자루)', room: '2 広間 블록', kind: 'hand', size: [0.31, 0.024, 0.03],
    desc: '談話室 장식장의 단도. 内海 사건의 단도는 씻겨서 「化粧台」 위에 놓여 있었다 — 범인이 손발까지 씻었다(十一). 칼날 20cm의 合口 短刀: 검은 칠 칼집, 흰 끈을 감은 자루, 니켈 장식(고증 추정). 사람에게 쓰인 모습이나 혈흔은 만들지 않는다. 상태: o.drawn 칼집에서 뺌, o.wet 물기(씻긴 뒤).',
    build: (o = {}) => {
      const g = grp();
      if (!o.drawn) { const d = sayaDagger(0); d.position.y = 0.012; g.add(d); }
      else {
        const d = sayaDagger(0); d.children[0].visible = false; d.remove(d.children[0]); d.position.y = 0.012; g.add(d);
        const bl = ext(shape([[0, -0.009], [0.19, -0.004], [0.205, 0.0], [0.19, 0.006], [0, 0.009]]), 0.004, 0xc6c9cc, 0.0, 0.012, -0.002, { t: 0.001 });
        bl.rotation.x = 0; g.add(bl);
        g.add(B(0.19, 0.02, 0.014, K.lacq, 0.05, 0.01, 0.05, { t: 0.002 }));
      }
      if (o.wet) { const r = rng(311); for (let i = 0; i < 7; i++) g.add(BL(0.0025 + r() * 0.002, 0xdfe8ea, -0.1 + r() * 0.28, 0.024, (r() - 0.5) * 0.012, { mat: gmat(0xdfe8ea, 0.6), ink: false })); }
      return settle(g);
    },
  });
  R('billiard-table', {
    name: '당구실의 4구 당구대', room: '2 広間 블록', kind: 'floor', size: [1.55, 0.84, 2.8],
    desc: '8월 3일 ピカ一·神山(둘 다 300점 실력)과 巨勢가 아침부터 저녁까지 내기 「撞球」를 쳤다 — 그날 秋子 사건에서 ピカ一에게 완전한 알리바이를 준다(十八·十九). 巨勢는 「タマツキの賭なんかに夢中になっちゃって」 자책한다(二十). 당구실 위치는 원작에 없다. 1940년대 일본 당구장의 주류인 포켓 없는 四つ球(캐롬) 당구대: 녹색 나사, 호두나무 레일과 자개 점, 굵은 돌림 다리 여섯, 붉은 공 둘·흰 공 둘(고증 추정).',
    build: () => {
      const g = grp(), wm = woodMat('bt-walnut', '#4f3826', 31), W = 1.55, L = 2.8, top = 0.76;
      [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0, 0], [0.07, 0], [0.06, 0.06], [0.08, 0.2], [0.05, 0.4], [0.065, 0.52]], 0xffffff, sx * (W / 2 - 0.12), 0, sz * (L / 2 - 0.15), { mat: wm, t: 0.003 })));
      g.add(B(W, 0.2, L, 0xffffff, 0, 0.62, 0, { mat: wm }));
      g.add(B(W - 0.24, 0.02, L - 0.24, K.felt, 0, top - 0.01, 0));
      [-1, 1].forEach((s) => { g.add(B(0.12, 0.07, L, 0xffffff, s * (W / 2 - 0.06), top + 0.025, 0, { mat: wm })); g.add(B(W - 0.24, 0.07, 0.12, 0xffffff, 0, top + 0.025, s * (L / 2 - 0.06), { mat: wm })); });
      [-1, 1].forEach((s) => { g.add(B(0.03, 0.04, L - 0.24, K.felt, s * (W / 2 - 0.135), top + 0.02, 0)); g.add(B(W - 0.24, 0.04, 0.03, K.felt, 0, top + 0.02, s * (L / 2 - 0.135))); });
      for (let i = 1; i < 8; i++) [-1, 1].forEach((s) => g.add(B(0.012, 0.003, 0.012, 0xe8e4d8, s * (W / 2 - 0.06), top + 0.061, -L / 2 + i * L / 8, { ink: false })));
      for (let i = 1; i < 4; i++) [-1, 1].forEach((s) => g.add(B(0.012, 0.003, 0.012, 0xe8e4d8, -W / 2 + i * W / 4, top + 0.061, s * (L / 2 - 0.06), { ink: false })));
      [[0.2, 0.5, K.red], [-0.25, -0.4, K.red], [0.1, -0.9, 0xeeeae0], [-0.3, 0.8, 0xeeeae0]].forEach(([x, z, c]) => g.add(BL(0.0305, c, x, top + 0.0305, z)));
      return at(g, 0, top + 0.03, 0);
    },
  });
  R('cue-rack', {
    name: '큐 걸이와 알 세는 득점판', room: '2 広間 블록', kind: 'wall', size: [1.1, 1.84, 0.12],
    desc: '당구실 벽의 호두나무 큐 걸이(큐 여섯 자루)와 그 위의 득점판 — 줄에 꿴 알을 밀어 점수를 세는 일본 당구장 득점기(고증 추정).',
    build: () => {
      const g = grp(), wm = woodMat('cr-walnut', '#4f3826', 32);
      g.add(B(1.1, 1.3, 0.02, 0xffffff, 0, 0.75, 0.01, { mat: wm }));
      g.add(B(1.0, 0.05, 0.1, 0xffffff, 0, 0.11, 0.06, { mat: wm })); g.add(B(1.0, 0.05, 0.08, 0xffffff, 0, 1.3, 0.05, { mat: wm }));
      for (let i = 0; i < 6; i++) g.add(C(0.0055, 0.0145, 1.42, i % 2 ? 0xc8a676 : 0x8a6440, -0.4 + i * 0.16, 0.85, 0.06, { seg: 10, t: 0.002 }));
      g.add(B(1.1, 0.26, 0.03, 0xffffff, 0, 1.75, 0.015, { mat: wm }));
      [1.7, 1.8].forEach((y, r) => { g.add(C(0.002, 0.002, 1.0, K.brassD, 0, y, 0.04, { rz: PI / 2, seg: 5, ink: false })); for (let i = 0; i < 10; i++) g.add(C(0.012, 0.012, 0.018, r ? 0xeeeae0 : 0x9a3a32, -0.48 + i * 0.03 + (i > 6 ? 0.6 : 0), y, 0.04, { rz: PI / 2, seg: 10, t: 0.001 })); });
      return g;
    },
  });
  // ======================================================================
  // 3. 洋館 2층 복도와 王仁의 방 — 침대 밑의 방울
  // ======================================================================
  R('connecting-door', {
    name: '오진·단고 방 사이의 연결문', room: '3 2층 복도와 王仁의 방', kind: 'wall', size: [0.91, 2.04, 0.08],
    desc: '王仁 방과 옆방(丹後) 사이에 「連結の扉」가 있고 늘 잠겨 있으며 열쇠는 손님에게 주지 않는다 — 사라진 デスク 서랍 묶음에 그 열쇠도 있었다(五). 丹後를 최대의 붉은 청어로 만드는 문. 손잡이 없이 열쇠 구멍만 있는 楢 문(0.75×1.95m, 고증 추정). 상태: o.open 열림.',
    build: (o = {}) => {
      const g = grp(), cm = woodMat('casing', '#5f4226', 10), w = 0.75, h = 1.95;
      [-1, 1].forEach((s) => g.add(B(0.08, h + 0.09, 0.03, 0xffffff, s * (w / 2 + 0.04), (h + 0.09) / 2, 0.015, { mat: cm })));
      g.add(B(w + 0.16, 0.08, 0.035, 0xffffff, 0, h + 0.05, 0.0175, { mat: cm }));
      doorLeaf(g, w, h, { noKnob: true, open: o.open });
      return g;
    },
  });
  const dustTex = (wiped) => tex('dust-' + (wiped ? 'w' : 'n'), 256, 512, (x, w, h) => {
    const s = 32, r = rng(321);
    for (let i = 0; i < w / s; i++) for (let j = 0; j < h / s; j++) { const v = 112 + r() * 22; x.fillStyle = `rgb(${v + 16 | 0},${v - 14 | 0},${v - 48 | 0})`; x.fillRect(i * s, j * s, s, s); }
    x.fillStyle = 'rgba(150,146,138,.72)'; x.fillRect(0, 0, w, h);   // 먼지 층
    speck(x, w, h, 900, '#b8b4aa', 1.6, 322, 0.15, 0.5); speck(x, w, h, 120, '#d8d4cc', 4, 323, 0.2, 0.55);   // 솜먼지
    if (wiped) {   // 상의로 닦아 낸 자리: 사람 하나 누울 만한 긴 사각형, 가장자리에 걸레 자국
      const x0 = w * 0.2, y0 = h * 0.12, ww = w * 0.58, hh = h * 0.72;
      x.save(); x.beginPath(); x.rect(x0, y0, ww, hh); x.clip();
      for (let i = 0; i < w / s; i++) for (let j = 0; j < h / s; j++) { const v = 118 + ((i * 7 + j * 3) % 5) * 4; x.fillStyle = `rgb(${v + 16},${v - 14},${v - 48})`; x.fillRect(i * s, j * s, s, s); }
      x.strokeStyle = 'rgba(160,156,148,.4)'; x.lineWidth = 6;
      for (let k = 0; k < 9; k++) { x.beginPath(); x.arc(x0 + ww / 2, y0 + k * hh / 8, ww * 0.6, 0.3, PI - 0.3); x.stroke(); }
      x.restore();
      x.strokeStyle = 'rgba(190,186,176,.8)'; x.lineWidth = 5; x.strokeRect(x0, y0, ww, hh);
    }
  });
  function catBell() {
    const b = grp();
    b.add(BL(0.007, K.brass, 0, 0.007, 0, { t: 0.0006 }));
    b.add(B(0.0105, 0.0012, 0.0016, K.black, 0, 0.0035, 0.0062, { ink: false }));
    b.add(BL(0.0012, K.black, 0, 0.0035, -0.0058, { ink: false }));
    b.add(torus(0.0025, 0.0007, K.brassD, 0, 0.0155, 0, {}));
    return b;
  }
  R('cat-bell', {
    name: '침대 밑의 놋쇠 방울', room: '3 2층 복도와 王仁의 방', kind: 'hand', size: [0.016, 0.019, 0.014],
    desc: '八丁鼻가 王仁 침대 밑에서 주운 「真鍮の小さな鈴」 — 고양이 목에 다는 싸구려(五). あやか의 パントウッフル에서 빠진 것. 巨勢 「猫だって、鈴をぶらさげて鼠をとりに行きませんよ」. 22장에서 警部가 밝힌다: 침대 밑은 상의로 깨끗이 닦여 있었고, 방울은 그 위에 하나 놓여 있었다. 진의는 一馬 살해의 준비(二十五). 지름 14mm, 십자 대신 한 줄 틈, 고리(고증 추정).',
    build: () => catBell(),
  });
  R('bed-dust', {
    name: '침대 밑 먼지와 닦인 자리', room: '3 2층 복도와 王仁의 방', kind: 'floor', size: [0.9, 0.016, 1.9],
    desc: '침대 밑에 「洋服の上衣」로 닦은 흔적 — 피도 물도 없는데 바닥을 닦았다(五). 먼지 위에 누운 사람의 체격이 남을까 봐 지운 것이다(二十五). 방울은 닦은 자리 위에 놓여 있었다(二十二) — ‘닦음 → 놓음’의 순서가 이 사건의 핵심. 寄木 마루 위 회색 솜먼지 층, 사람 크기의 닦인 사각형과 걸레질 자국(고증 추정). 상태: o.wiped=false 닦기 전(고른 먼지), o.bell=false 방울 없이.',
    build: (o = {}) => {
      const g = grp(flat(0.9, 1.9, dustTex(o.wiped !== false), 0, 0.001, 0));
      if (o.bell !== false) { const b = catBell(); b.position.set(0.05, 0.002, 0.15); g.add(b); }
      return g;
    },
  });
  R('ojin-jacket', {
    name: '오진의 양복 상의(먼지 묻음)', room: '3 2층 복도와 王仁의 방', kind: 'hand', size: [0.55, 0.12, 0.45],
    desc: '침대 밑에서 나온 피해자의 「洋服の上衣」 — 한 군데에 먼지가 걸레처럼 묻어 있었다(五). 범인이 침대 밑 먼지를 닦은 걸레. 거한(王仁)의 짙은 회색 서지 상의를 뭉쳐 둔 모습, 등판에 회색 먼지 얼룩(고증 추정).',
    build: () => {
      const g = grp(), jm = tmat('jacket', 128, 128, (x, w, h) => { x.fillStyle = '#3a3c42'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < w; i += 4) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - 20, h); x.stroke(); } const gr = x.createRadialGradient(w * 0.6, h * 0.4, 4, w * 0.6, h * 0.4, 46); gr.addColorStop(0, 'rgba(170,166,156,.85)'); gr.addColorStop(1, 'rgba(170,166,156,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#b8b4aa', 2, 331, 0.2, 0.5); });
      g.add(lump(0.55, 0.1, 0.42, 0xffffff, 0, 0.05, 0, 332, { detail: 1, amp: 0.35, mat: jm }));
      g.add(lump(0.18, 0.06, 0.32, 0x34363c, -0.2, 0.07, 0.05, 333, { amp: 0.3, ry: 0.4 }));
      [[0.05, 0.1], [0.07, 0.03]].forEach(([dx, dz]) => g.add(C(0.009, 0.009, 0.004, 0x1c1c1e, dx, 0.1, dz, { seg: 10, t: 0.001 })));
      return settle(g);
    },
  });
  R('flask', {
    name: '머리맡 플라스크(이질풀 달인 물)', room: '3 2층 복도와 王仁의 방', kind: 'hand', size: [0.12, 0.21, 0.12],
    desc: '王仁은 위가 나빠 차 대신 날마다 「ゲンノショウコ」를 들이켰다. 머리맡 「フラスコ」에는 「暗い褐色の液体」가 아주 조금 남았고, 지문은 피해자·珠緒·秋子(五). 수면제는 플라스크가 아니라 調理場에서 달이던 ヤカン에 들어갔다(六). 평바닥 유리 물병(고증 추정). 상태: o.level 남은 양 0~1(기본 0.08).',
    build: (o = {}) => {
      const g = grp(), lv = o.level != null ? o.level : 0.08;
      g.add(lathe([[0, 0], [0.058, 0], [0.06, 0.04], [0.052, 0.1], [0.022, 0.15], [0.017, 0.2], [0.02, 0.21]], K.glass, 0, 0, 0, { mat: gmat(K.glass, 0.3), t: 0.0015, seg: 28 }));
      if (lv > 0) { const hh = Math.max(0.006, lv * 0.14); g.add(C(0.056, 0.056, hh, 0x5a3416, 0, hh / 2 + 0.002, 0, { mat: gmat(0x5a3416, 0.75), ink: false, seg: 24 })); }
      return g;
    },
  });
  R('water-glass', {
    name: '유리 컵', room: '3 2층 복도와 王仁의 방', kind: 'hand', size: [0.07, 0.1, 0.07],
    desc: '王仁 머리맡의 「コップ」(五), 珠緒 쟁반의 컵 — 하녀가 떠날 때 「八分目」였고 그대로였다(七), 一馬 책상 위 「飲みかけのコップの水」(二十三). 1940년대 압착 유리 컵(높이 10cm). 독은 이름 없이 ‘흰 침전’까지만 보여 준다. 상태: o.level 물 높이 0~1(기본 0.8), o.residue 바닥에 희미한 흰 침전, o.tint=\'brown\' 갈색 물.',
    build: (o = {}) => {
      const g = grp(), lv = o.level != null ? o.level : 0.8;
      g.add(lathe([[0, 0], [0.03, 0], [0.032, 0.006], [0.035, 0.1]], K.glass, 0, 0, 0, { mat: gmat(K.glass, 0.28), t: 0.0012, seg: 24 }));
      g.add(C(0.03, 0.03, 0.006, K.glass, 0, 0.003, 0, { mat: gmat(0xd8e4e4, 0.5), ink: false }));
      if (lv > 0) { const hh = lv * 0.09; g.add(C(0.032 + lv * 0.002, 0.031, hh, 0, 0, 0.006 + hh / 2, 0, { mat: gmat(o.tint === 'brown' ? 0x6a4420 : 0xcfe2e6, o.tint === 'brown' ? 0.7 : 0.32), ink: false, seg: 24 })); }
      if (o.residue) g.add(lump(0.04, 0.003, 0.035, 0xf4f2ec, 0.003, 0.0075, 0, 341, { amp: 0.5, ink: false }));
      return g;
    },
  });
  R('ashtray-butt', {
    name: '재떨이와 립스틱 묻은 꽁초', room: '3 2층 복도와 王仁의 방', kind: 'hand', size: [0.12, 0.03, 0.12],
    desc: '머리맡 デスク의 재떨이에 「口紅のついたシガレットの吸いさし」(四). 珠緒는 담배를 안 피운다 — 秋子가 1시경 와서 한 대 피우고 일부러 두고 간 ‘항의 표시’(五). 두꺼운 유리 재떨이와 붉은 루주 자국의 꽁초(국산 양절 담배, 고증 추정).',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.058, 0], [0.06, 0.012], [0.057, 0.028], [0.04, 0.03], [0.036, 0.012], [0, 0.012]], K.glass, 0, 0, 0, { mat: gmat(0xa8bcbc, 0.55), t: 0.0015, seg: 6 }));
      g.add(disc(0.034, 0x8a8478, 0, 0.0125, 0));
      const butt = grp(C(0.004, 0.004, 0.042, 0xece8dc, 0, 0, 0, { rz: PI / 2, seg: 10, t: 0.0008 }), C(0.0042, 0.0042, 0.009, 0xb23a36, 0.02, 0, 0, { rz: PI / 2, seg: 10, t: 0.0006 }), C(0.004, 0.004, 0.004, 0x4a4440, -0.022, 0, 0, { rz: PI / 2, seg: 10, ink: false }));
      butt.position.set(0.01, 0.019, 0.005); butt.rotation.y = 0.5; butt.rotation.z = 0.25; g.add(butt);
      return g;
    },
  });
  R('dunhill-lighter', {
    name: '던힐 라이터', room: '3 2층 복도와 王仁의 방', kind: 'hand', size: [0.05, 0.065, 0.02],
    desc: '王仁 머리맡 デスク의 「ダンヒル」 라이터 — 珠緒는 「私が昨夜あの部屋を立去るまでは、こんなものはなかった」며 秋子를 지목한다(四). 秋子가 누군가 잠근 문에 대한 항의로 일부러 두고 왔다(五). 1930~40년대 Dunhill 「Unique」형: 은도금 사각 몸통, 엄지 레버, 부싯돌 바퀴, 아래에 새긴 「dunhill」(고증 추정).',
    build: () => {
      const g = grp(), lt = tmat('dunhill', 64, 80, (x, w, h) => { x.fillStyle = '#c9c9c4'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,80,80,.4)'; for (let i = 0; i < w; i += 3) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } x.fillStyle = '#4a4a48'; x.font = `italic 11px ${FS}`; x.textAlign = 'center'; x.fillText('dunhill', w / 2, h - 10); });
      g.add(B(0.046, 0.048, 0.018, 0xffffff, 0, 0.024, 0, { mat: lt, t: 0.001 }));
      g.add(B(0.03, 0.012, 0.016, K.nickel, -0.007, 0.054, 0, { t: 0.001 }));
      g.add(C(0.005, 0.005, 0.004, 0x8a8a86, 0.011, 0.055, 0, { rx: PI / 2, seg: 10, t: 0.0008 }));
      g.add(B(0.006, 0.018, 0.014, K.nickel, 0.022, 0.05, 0, { rz: -0.3, t: 0.0008 }));
      g.add(C(0.0012, 0.0012, 0.008, 0x2a2420, -0.014, 0.064, 0, { ink: false, seg: 5 }));
      return g;
    },
  });
  R('genko-stack', {
    name: '원고지 묶음(400자 원고지)', room: '3 2층 복도와 王仁의 방', kind: 'hand', size: [0.364, 0.006, 0.257],
    desc: '王仁 책상 위 「原稿五十枚ほど」와 「原稿紙五百枚」 — 정돈되어 손댄 흔적이 없다, 물색이 아니다(五). 広間 デスク에도 원고지가 비치되어 있다(三). 一馬가 밤새 쓰다 지운 원고도 이 종이다. 붉은 괘선 B4 400자 원고지(고증 추정). 상태: o.count 장수(기본 50), o.blank 빈 원고지.',
    build: (o = {}) => {
      const g = grp(), n = o.count || 50, th = Math.max(0.002, n * 0.00009);
      g.add(B(0.364, th, 0.257, 0xefe8d4, 0, th / 2, 0, { t: 0.0008 }));
      g.add(flat(0.364, 0.257, genkoTex(!o.blank, o.blank ? 0 : 1), 0, th + 0.0004, 0));
      return g;
    },
  });
  const runnerMat = () => tmat('runner', 128, 256, (x, w, h) => {
    x.fillStyle = '#6e2f2a'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#a8784a'; x.lineWidth = 4; x.strokeRect(8, -4, w - 16, h + 8);
    x.strokeStyle = 'rgba(160,110,70,.6)'; x.lineWidth = 2;
    for (let y = 32; y < h; y += 64) { x.strokeRect(w / 2 - 16, y - 16, 32, 32); x.beginPath(); x.moveTo(20, y); x.lineTo(w / 2 - 16, y); x.moveTo(w / 2 + 16, y); x.lineTo(w - 20, y); x.stroke(); }
    speck(x, w, h, 200, '#3a1a16', 1.5, 351, 0.1, 0.3);
  });
  R('corridor-runner', {
    name: '2층 복도 한 칸(쪽나무 마루와 검붉은 러너)', room: '3 2층 복도와 王仁의 방', kind: 'floor', size: [1.82, 0.026, 1.82],
    desc: '洋館 2층 복도 한 칸(1.82m). 7월 18일 밤 ピカ一는 あやか 방 문 앞에 서서, 11시쯤부터는 문에 등을 대고 주저앉아 0시 18분까지 고함쳤다 — 그 자리에서 복도 전체가 내려다보인다(十一). 발소리를 죽이는 臙脂 러너가 깔린 寄木 마루(고증 추정). 복도 길이 25.5m는 14칸을 이어 깐다.',
    build: () => {
      const g = grp();
      g.add(B(1.82, 0.02, 1.82, 0xffffff, 0, 0.01, 0, { mat: parquetMat() }));
      g.add(B(1.82, 0.006, 0.92, 0xffffff, 0, 0.023, 0, { mat: runnerMat(), t: 0.001 }));
      return g;
    },
  });
  R('corridor-sconce', {
    name: '복도 벽등', room: '3 2층 복도와 王仁의 방', kind: 'wall', size: [0.16, 0.26, 0.14],
    desc: '2층 복도 남쪽 벽에 3.64m마다 다는 작은 각등 벽등(고증 추정). 라이트풍 나무 살과 젖빛 유리. 상태: o.lit 켬.',
    build: (o = {}) => {
      const g = grp(), nm = woodMat('sconce', '#74522f', 36);
      g.add(B(0.12, 0.26, 0.02, 0xffffff, 0, 1.8, 0.01, { mat: nm }));
      g.add(B(0.03, 0.03, 0.05, K.brassD, 0, 1.82, 0.045));
      g.add(B(0.16, 0.14, 0.12, 0xffffff, 0, 1.78, 0.08, { mat: o.lit ? lmat(0xf6e2b0) : T.mat(0xe2dccb) }));
      [-1, 1].forEach((s) => g.add(B(0.165, 0.015, 0.125, 0xffffff, 0, 1.78 + s * 0.07, 0.08, { mat: nm })));
      g.add(B(0.014, 0.14, 0.125, 0xffffff, 0, 1.78, 0.08, { mat: nm }));
      return g;
    },
  });
  R('yokan-stair', {
    name: '양관 꺾인 계단(한 층)', room: '3 2층 복도와 王仁의 방', kind: 'floor', size: [2.0, 4.15, 3.0],
    desc: '「廊下の出入口からはいって階段を登る、登ったところにあるのが望月さんの部屋」(五). 2층 복도 양 끝에 계단이 있고(「二階の両端の階段の降り口」, 二十一), 서쪽 계단은 2층 변소 옆이라 「便所へ行くと見せかけて、階段を下りることができる」(二十). 7월 18일 밤 ピカ一는 계단에서 ‘넘어져’ あやか에게 거리를 내주었다(十). 층고 3.3m, 18단, 폭 0.95m 두 줄의 꺾인 계단과 층계참, 楢 디딤판·난간·세로 살(고증 추정). 앞(+z)에서 올라가 뒤 층계참에서 꺾여 다시 앞으로 오른다.',
    build: () => {
      const g = grp(), r = 3.3 / 18, t = 0.25, fw = 0.95, pm = plasterMat('stair', '#e4dcc8', 37), nm = woodMat('stair-nara', '#74522f', 38);
      for (let i = 0; i < 9; i++) {
        const y = (i + 1) * r, z = 1.5 - t / 2 - i * t;
        g.add(B(fw, y - 0.03, t, 0xffffff, 0.525, (y - 0.03) / 2, z, { mat: pm }));
        g.add(B(fw + 0.02, 0.03, t + 0.02, 0xffffff, 0.525, y - 0.015, z, { mat: nm }));
      }
      g.add(B(2.0, 9 * r - 0.03, 0.75, 0xffffff, 0, (9 * r - 0.03) / 2, -1.125, { mat: pm }));
      g.add(B(2.0, 0.03, 0.75, 0xffffff, 0, 9 * r - 0.015, -1.125, { mat: nm }));
      for (let j = 0; j < 9; j++) {
        const y = 9 * r + (j + 1) * r, z = -0.75 + t / 2 + j * t;
        g.add(B(fw, y - 0.03, t, 0xffffff, -0.525, (y - 0.03) / 2, z, { mat: pm }));
        g.add(B(fw + 0.02, 0.03, t + 0.02, 0xffffff, -0.525, y - 0.015, z, { mat: nm }));
        g.add(B(0.03, 0.85, 0.03, 0xffffff, -0.03, y + 0.425, z, { mat: nm }));
      }
      g.add(tube([[0.98, r + 0.85, 1.45], [0.98, 9 * r + 0.85, -0.75]], 0.025, K.nara));
      g.add(tube([[-0.03, 9 * r + 0.85, -0.75], [-0.03, 18 * r + 0.85, 1.375]], 0.025, K.nara));
      g.add(tube([[-0.98, 9 * r + 0.85, -1.45], [-0.98, 18 * r + 0.85, 1.4]], 0.025, K.nara));
      [[0.98, 1.45, 0], [0.98, -0.75, 9 * r], [-0.03, -0.75, 9 * r]].forEach(([x, z, y0]) => g.add(B(0.09, 1.0, 0.09, 0xffffff, x, y0 + 0.5, z, { mat: nm })));
      return g;
    },
  });

  // ======================================================================
  // 4. 洋館 1층 調理場 — 뱀 소동과 투약, 설탕 단지
  // ======================================================================
  R('kitchen-window', {
    name: '주방의 미닫이 유리창', room: '4 調理場', kind: 'wall', size: [1.08, 1.27, 0.1],
    desc: '사람들이 모여 소바를 치던 「窓のところ」(六). 7월 16일 그 창 밖으로 ピカ一가 닭을 삼킨 「一間ぐらいの青大将」을 들고 지나가며 「腹をさいて晩メシのオカズを出してやるから庖丁もってこい」 — 모두 창으로 몰리고 ツボ平는 「窓からとび降りて」 나갔다(六·二十五). 그 순간이 투약 기회. 1층 높이라 뛰어내릴 수 있다. 크림색 칠 나무틀 引き違い 유리창 0.9×1.1m, 창턱 1.0m(고증 추정). 상태: o.open 한 짝을 밀어 엶.',
    build: (o = {}) => {
      const g = grp(), sill = 1.0, W = 0.9, H = 1.1, fm = T.mat(0xd8d0b8);
      g.add(viewPlane(W, H, false, 0, sill + H / 2, 0.004));
      [-1, 1].forEach((s) => g.add(B(0.06, H + 0.12, 0.06, 0xffffff, s * (W / 2 + 0.03), sill + H / 2, 0.03, { mat: fm })));
      [sill - 0.03, sill + H + 0.03].forEach((y) => g.add(B(W + 0.18, 0.06, 0.08, 0xffffff, 0, y, 0.04, { mat: fm })));
      [[-W / 4, 0.02], [W / 4 - (o.open ? W / 2 - 0.04 : 0), 0.05]].forEach(([x, z]) => {
        [-1, 1].forEach((s) => g.add(B(0.035, H, 0.03, 0xffffff, x + s * (W / 4 - 0.0175), sill + H / 2, z, { mat: fm })));
        [0.0175, H - 0.0175, H / 2].forEach((y) => g.add(B(W / 2 - 0.07, 0.03, 0.03, 0xffffff, x, sill + y, z, { mat: fm })));
        g.add(B(W / 2 - 0.07, H - 0.06, 0.004, K.glass, x, sill + H / 2, z, { mat: gmat(K.glass, 0.22), ink: false }));
      });
      return g;
    },
  });
  R('shimizu-sink', {
    name: '청수 낙수구와 돌 개수대', room: '4 調理場', kind: 'floor', size: [1.8, 1.15, 0.6],
    desc: '「調理場は冷めたい清水が流れている」(六) — 丹後가 찬물을 마시러, 内海가 「雪」을 얻으러 드나든다. 珠緒는 달인 ゲンノショウコ를 「清水の落ち口」에서 식혀 フラスコ에 옮겼다. 뒷산 샘물을 쇠 관으로 끌어와 밤낮 흘려보내는 인조석 갈기 개수대(길이 1.8m, 높이 0.75m), 떨어지는 물줄기, 바닥 배수 홈(고증 추정). 상태: o.pot 낙수구 밑에 식히는 냄비.',
    build: (o = {}) => {
      const g = grp(), tm = tmat('terrazzo', 128, 128, (x, w, h) => { x.fillStyle = '#8d8a80'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#d8d4c8', 1.6, 361, 0.2, 0.6); speck(x, w, h, 300, '#3a3830', 1.4, 362, 0.2, 0.5); });
      g.add(B(1.8, 0.62, 0.6, 0xffffff, 0, 0.31, 0, { mat: tm }));
      g.add(B(1.8, 0.13, 0.08, 0xffffff, 0, 0.685, 0.26, { mat: tm })); g.add(B(1.8, 0.13, 0.08, 0xffffff, 0, 0.685, -0.26, { mat: tm }));
      [-1, 1].forEach((s) => g.add(B(0.08, 0.13, 0.44, 0xffffff, s * 0.86, 0.685, 0, { mat: tm })));
      g.add(B(1.64, 0.02, 0.44, K.water, 0, 0.7, 0, { mat: gmat(0x6a8a8a, 0.6), ink: false }));
      g.add(B(0.3, 0.12, 0.44, 0xffffff, 0.15, 0.68, 0, { mat: tm }));   // 칸막이(위쪽은 식히는 칸)
      g.add(C(0.02, 0.02, 0.25, K.iron, -0.6, 1.1, -0.17, { rx: PI / 2 }));
      g.add(C(0.02, 0.02, 0.06, K.rust, -0.6, 1.08, -0.04));
      g.add(C(0.012, 0.016, 0.36, 0xd8e8ea, -0.6, 0.88, -0.04, { mat: gmat(0xd8e8ea, 0.45), ink: false }));
      g.add(B(0.14, 0.02, 0.12, 0x5a5850, 0.84, 0.01, 0.3, { ink: false }));
      if (o.pot) { g.add(lathe([[0, 0], [0.11, 0], [0.12, 0.1], [0.125, 0.12]], K.alumite, -0.6, 0.71, -0.04, { mat: dmat(K.alumite), t: 0.002 })); }
      return at(g, -0.6, 0.72, 0);
    },
  });
  const kTileMat = () => tmat('kitchen-tile', 128, 128, (x, w, h) => { x.fillStyle = '#e8e6dc'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,116,100,.6)'; x.lineWidth = 2; for (let i = 0; i <= w; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } speck(x, w, h, 60, '#7a6a50', 2, 371, 0.05, 0.2); });
  R('tile-kamado', {
    name: '타일 붙인 두 구멍 부뚜막', room: '4 調理場', kind: 'floor', size: [1.2, 1.3, 0.65],
    desc: '원작에 부뚜막은 없지만 「コンロ」가 모자라 珠緒에게 내려도 되냐고 물으러 갔다(六)는 대목으로 보아 불자리가 여럿이다. 1930년대 주방 개량에 널리 퍼진 흰 타일 改良かまど(두 아궁이, 무쇠 고리와 羽釜·솥, 무쇠 아궁이문, 뒤쪽 연통, 고증 추정). 상태: o.lit 아궁이에 불.',
    build: (o = {}) => {
      const g = grp(), tl = kTileMat();
      g.add(B(1.2, 0.75, 0.65, 0xffffff, 0, 0.375, 0, { mat: tl }));
      g.add(B(1.22, 0.04, 0.67, 0x3a3836, 0, 0.77, 0));
      [-0.3, 0.3].forEach((x, i) => {
        g.add(torus(0.17, 0.02, K.ironD, x, 0.795, 0.02, { rx: PI / 2 }));
        if (i) g.add(lathe([[0, 0], [0.12, 0], [0.18, 0.08], [0.2, 0.1], [0.17, 0.12], [0.16, 0.2]], K.ironD, x, 0.78, 0.02, { t: 0.003 }));
        else g.add(lathe([[0, 0], [0.15, 0], [0.17, 0.16]], K.alumite, x, 0.78, 0.02, { mat: dmat(K.alumite), t: 0.002 }));
        g.add(B(0.24, 0.2, 0.02, K.ironD, x, 0.3, 0.335));
        if (o.lit) g.add(glow(0xe07a30, 0.16, 0.1, 0.01, x, 0.28, 0.346));
        g.add(B(0.05, 0.02, 0.03, K.iron, x, 0.42, 0.35));
      });
      g.add(B(0.18, 0.55, 0.18, 0x5a5650, 0, 1.025, -0.22));
      g.add(C(0.06, 0.06, 0.03, K.ironD, 0, 1.3 - 0.015, -0.22));
      return at(g, 0.3, 0.95, 0.02);
    },
  });
  R('kitchen-worktable', {
    name: '창가의 조리대(소바를 치던 곳)', room: '4 調理場', kind: 'floor', size: [1.8, 0.8, 0.9],
    desc: '그날 調理場은 「オソバを打った」 소바 만들기 구경으로 붐볐다 — ツボ平 부부·秋子·千草가 창 쪽, あやか만 혼자 떨어진 곳에서 「肉パイ」(六·二十五). 두꺼운 朴 상판의 큰 조리대, 아래 선반에 소쿠리와 대바구니(고증 추정).',
    build: () => {
      const g = grp(), wm = woodMat('worktop', '#b49a70', 39);
      g.add(B(1.8, 0.06, 0.9, 0xffffff, 0, 0.77, 0, { mat: wm }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.07, 0.74, 0.07, 0xffffff, sx * 0.84, 0.37, sz * 0.39, { mat: woodMat('worktable-leg', '#8a6a48', 40) })));
      g.add(B(1.7, 0.025, 0.8, K.sugiD, 0, 0.18, 0));
      g.add(lathe([[0, 0], [0.16, 0], [0.2, 0.08]], 0xb8a070, -0.4, 0.19, 0, { mat: dmat(0xb8a070), t: 0.002 }));
      g.add(lathe([[0, 0], [0.13, 0], [0.16, 0.12]], 0xa89060, 0.35, 0.19, 0.1, { mat: dmat(0xa89060), t: 0.002 }));
      return at(g, 0, 0.8, 0);
    },
  });
  R('soba-tools', {
    name: '소바 치는 도구(반죽판·밀대·칼)', room: '4 調理場', kind: 'hand', size: [0.92, 0.06, 0.62],
    desc: '「オソバを打った」(六) — 사람들이 몰려 있던 창가 쪽 작업. 메밀가루가 뿌려진 のし板(0.9×0.6m), 麺棒, こま板, 네모난 そば切り包丁, 반죽 한 덩이(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.9, 0.025, 0.6, 0xffffff, 0, 0.0125, 0, { mat: tmat('noshi', 128, 96, (x, w, h) => { x.fillStyle = '#d2b88a'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 12, 381); speck(x, w, h, 300, '#efe8d6', 1.6, 382, 0.3, 0.7); }) }));
      g.add(C(0.016, 0.016, 0.9, 0xc8a676, 0, 0.041, -0.2, { rz: PI / 2, seg: 12 }));
      g.add(lump(0.32, 0.025, 0.28, 0xc9b896, 0.1, 0.038, 0.06, 383, { amp: 0.15 }));
      g.add(B(0.24, 0.006, 0.12, 0xb49a70, -0.3, 0.028, 0.15));
      g.add(B(0.26, 0.004, 0.1, 0xc4c7ca, 0.32, 0.027, 0.2, { t: 0.001 }));
      g.add(B(0.26, 0.02, 0.025, K.lacq, 0.32, 0.037, 0.14));
      return settle(g);
    },
  });
  R('konro-stand', {
    name: '‘문 가까운 구석’의 곤로 받침대', room: '4 調理場', kind: 'floor', size: [0.6, 0.72, 0.45],
    desc: 'ゲンノショウコ를 달이는 「電気コンロ」는 「扉に近い隅」에 있었고, 사람들이 떠들던 창가와는 떨어져 있었다 — 그 구석에는 あやか만 있었다(六). 杉 받침대 0.6×0.72m, 아래 칸에 말린 약초(고증 추정).',
    build: () => {
      const g = grp(), sm = woodMat('konro-stand', '#9a6d47', 41);
      g.add(B(0.6, 0.03, 0.45, 0xffffff, 0, 0.705, 0, { mat: sm }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.045, 0.69, 0.045, 0xffffff, sx * 0.275, 0.345, sz * 0.2, { mat: sm })));
      g.add(B(0.55, 0.02, 0.4, 0xffffff, 0, 0.2, 0, { mat: sm }));
      g.add(B(0.58, 0.004, 0.43, 0x9aa0a4, 0, 0.722, 0, { ink: false }));   // 함석 덧판
      return at(g, 0, 0.73, 0);
    },
  });
  R('electric-konro', {
    name: '전기 곤로', room: '4 調理場', kind: 'hand', size: [0.24, 0.09, 0.22],
    desc: '원작의 「電気コンロ」(六) — 그 위에서 ゲンノショウコ를 달였다. 1940년대 국산 전열 곤로: 둥근 내열 도기 받침의 나선 홈에 니크롬선, 함석 테두리, 천 감은 전선(고증 추정). 상태: o.lit 전열선이 붉게 달아오름.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.1, 0], [0.105, 0.01], [0.1, 0.06], [0.095, 0.075], [0, 0.075]], 0xd8ccb0, 0, 0, 0, { t: 0.002 }));
      g.add(torus(0.1, 0.006, K.tin, 0, 0.072, 0, { rx: PI / 2 }));
      const coil = []; for (let i = 0; i < 90; i++) { const a = i * 0.42, rr = 0.012 + i * 0.00085; coil.push([Math.cos(a) * rr, 0.077, Math.sin(a) * rr]); }
      g.add(tube(coil, 0.002, o.lit ? 0xff6a2a : 0x6a5a50, { ts: 200, mat: o.lit ? lmat(0xff6a2a) : undefined }));
      [0, 1, 2].forEach((i) => g.add(B(0.02, 0.014, 0.012, K.tin, Math.cos(i * 2.1) * 0.098, 0.007, Math.sin(i * 2.1) * 0.098, { ry: -i * 2.1 })));
      g.add(tube([[0.1, 0.03, 0], [0.12, 0.02, 0.04], [0.13, 0.008, 0.1]], 0.004, 0x3a3228));
      return settle(g);
    },
  });
  R('yakan', {
    name: '양은 주전자(이질풀을 달이던 것)', room: '4 調理場', kind: 'hand', size: [0.28, 0.24, 0.2],
    desc: '수면제는 フラスコ가 아니라 달이는 중이던 「ヤカン」에 들어갔다 — 아침에 「ハキダメ」에 버린 찌꺼기 잎을 조사해서 판명(六). 이 사실이 공개되자 千草가 「どうも、変ね」 하며 냄비 곁에 있던 또 한 사람을 떠올린다(二十五). 珠緒 침실 쟁반에도 같은 薬缶이 있다(七). 누런 アルマイト 주전자(지름 20cm), 휜 꼭지, 뚜껑, 활 손잡이(고증 추정). 상태: o.open 뚜껑을 들어 달이는 약초가 보임.',
    build: (o = {}) => {
      const g = grp(), am = dmat(K.alumite);
      g.add(lathe([[0, 0], [0.09, 0], [0.1, 0.02], [0.1, 0.07], [0.085, 0.11], [0.05, 0.13], [0.045, 0.135]], 0xffffff, 0, 0, 0, { mat: am, t: 0.002, seg: 28 }));
      g.add(tube([[0.085, 0.05, 0], [0.12, 0.09, 0], [0.14, 0.13, 0]], 0.011, K.alumite));
      [-1, 1].forEach((s) => g.add(B(0.012, 0.02, 0.012, K.alumite, 0, 0.13, s * 0.07)));
      g.add(tube([[0, 0.14, -0.07], [0, 0.215, -0.045], [0, 0.235, 0], [0, 0.215, 0.045], [0, 0.14, 0.07]], 0.0045, K.alumite, { ts: 24 }));
      g.add(C(0.022, 0.022, 0.012, 0x2a2420, 0, 0.226, 0, { rx: PI / 2, seg: 12 }));
      const lid = grp(lathe([[0.047, 0], [0.04, 0.012], [0.008, 0.018], [0.009, 0.03], [0, 0.032]], 0xffffff, 0, 0, 0, { mat: am, t: 0.0015 }));
      if (o.open) { lid.position.set(-0.17, 0, 0.0); g.add(disc(0.048, 0x5a4a28, 0, 0.128, 0)); g.add(lump(0.07, 0.01, 0.06, 0x5a5a30, 0, 0.13, 0, 391, { amp: 0.4 })); }
      else lid.position.y = 0.133;
      g.add(lid);
      return settle(g);
    },
  });
  R('gennosho-bundle', {
    name: '말린 이질풀 다발', room: '4 調理場', kind: 'hand', size: [0.3, 0.06, 0.12],
    desc: '「ゲンノショウコ」(이질풀) — 일본 민간 정장제. 王仁은 위장병으로 아침저녁 이것만 마셨다(五·六). 달이면 「マッコーくさい」 냄새가 나서 あやか가 투덜댄다. 꽃 필 때 베어 말린 줄기 다발을 짚으로 묶은 모습(고증 추정).',
    build: () => {
      const g = grp(), r = rng(401);
      for (let i = 0; i < 9; i++) g.add(tube([[-0.14, 0.02 + r() * 0.02, (r() - 0.5) * 0.04], [0, 0.025 + r() * 0.02, (r() - 0.5) * 0.06], [0.14, 0.02 + r() * 0.03, (r() - 0.5) * 0.1]], 0.0025, 0x6a5a34));
      for (let i = 0; i < 6; i++) g.add(lump(0.05, 0.02, 0.04, i % 2 ? 0x6a6a3a : 0x5a5030, 0.06 + r() * 0.08, 0.035, (r() - 0.5) * 0.08, 402 + i, { amp: 0.5 }));
      for (let i = 0; i < 5; i++) g.add(BL(0.004, 0xc89aa6, 0.1 + r() * 0.05, 0.045, (r() - 0.5) * 0.08, { ink: false }));
      g.add(C(0.024, 0.024, 0.02, 0xc8b47a, -0.07, 0.025, 0, { rz: PI / 2 }));
      return settle(g);
    },
  });
  R('shichirin', {
    name: '숯 풍로', room: '4 調理場', kind: 'floor', size: [0.28, 0.26, 0.28],
    desc: '「コンロ」가 모자랐다(六) — 전기 곤로 외에 숯을 피우는 珪藻土 七輪(지름 27cm, 바람구멍 문, 함석 띠, 쇠 석쇠, 고증 추정). 상태: o.lit 숯불.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.12, 0], [0.135, 0.06], [0.14, 0.2], [0.13, 0.24], [0.1, 0.24], [0.1, 0.22]], 0xc8b494, 0, 0, 0, { t: 0.002 }));
      [0.05, 0.19].forEach((y) => g.add(torus(0.139, 0.004, K.tin, 0, y, 0, { rx: PI / 2 })));
      g.add(B(0.08, 0.07, 0.02, 0x3a2a20, 0, 0.06, 0.13));
      g.add(B(0.07, 0.06, 0.006, K.tin, 0.03, 0.06, 0.142));
      g.add(torus(0.1, 0.003, K.iron, 0, 0.245, 0, { rx: PI / 2 }));
      for (let i = -3; i <= 3; i++) g.add(C(0.0018, 0.0018, Math.sqrt(0.01 - (i * 0.028) ** 2) * 2, K.iron, i * 0.028, 0.246, 0, { rx: PI / 2, seg: 5, ink: false }));
      if (o.lit) g.add(glow(0xe0602a, 0.12, 0.02, 0.12, 0, 0.225, 0));
      return settle(g);
    },
  });
  R('ice-box', {
    name: '나무 얼음냉장고', room: '4 調理場', kind: 'floor', size: [0.7, 1.2, 0.55],
    desc: '원작의 「冷蔵庫」(十五) — 전기식인지 얼음식인지 원작에 없다. 1947년 산골이고 内海가 날마다 「雪」을 얻으러 온다(六) — 겨울 눈을 저장한 雪室의 눈덩이로 식히는 2단 나무 얼음냉장고로 정했다(고증 추정). 위 칸 눈·얼음, 아래 칸 식품: 2시경 諸井가 넣은 「鮎」, 4시경 あやか가 만든 프린. 아연 내장, 니켈 걸쇠. 상태: o.open 문을 엶(눈덩이·鮎 접시·빈 프린 틀).',
    build: (o = {}) => {
      const g = grp(), om = woodMat('icebox-oak', '#8a6a44', 42);
      g.add(B(0.7, 1.12, 0.55, 0xffffff, 0, 0.6, 0, { mat: om }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, 0.06, 0.05, K.walnutD, sx * 0.32, 0.03, sz * 0.24)));
      g.add(B(0.72, 0.03, 0.57, K.walnut, 0, 1.175, 0));
      const doors = [[0.97, 0.3], [0.5, 0.6]];
      doors.forEach(([y, h], i) => {
        const p = piv(g, -0.33, y, 0.276);
        p.add(B(0.62, h, 0.04, 0xffffff, 0.33, 0, 0.02, { mat: om }));
        p.add(B(0.5, h - 0.1, 0.006, K.naraL, 0.33, 0, 0.042, { ink: false }));
        p.add(B(0.03, 0.08, 0.03, K.nickel, 0.6, 0, 0.05, { t: 0.002 }));
        [-1, 1].forEach((s) => p.add(B(0.02, 0.05, 0.02, K.nickel, 0.0, s * (h / 2 - 0.06), 0.03, { t: 0.002 })));
        if (o.open) p.rotation.y = -1.6;
      });
      if (o.open) {
        g.add(B(0.6, 0.27, 0.46, 0x9aa4a8, 0, 0.97, 0.02, { mat: dmat(0x9aa4a8) }));
        g.add(lump(0.4, 0.18, 0.32, 0xeef2f2, 0, 0.93, 0.02, 411, { amp: 0.2 }));
        g.add(B(0.6, 0.57, 0.46, 0x9aa4a8, 0, 0.5, 0.02, { mat: dmat(0x9aa4a8) }));
        g.add(C(0.13, 0.12, 0.02, K.porcelain, -0.08, 0.53, 0.05, { seg: 24 }));
        [-0.06, 0.0, 0.06].forEach((dz, i) => g.add(lump(0.2, 0.025, 0.04, 0x8a9098, -0.08, 0.55, 0.05 + dz, 412 + i, { amp: 0.25 })));
        [0.13, 0.2].forEach((x) => g.add(lathe([[0, 0], [0.025, 0], [0.037, 0.045]], K.alu, x, 0.24, 0.04, { mat: dmat(K.alu), t: 0.0015 })));
      }
      return g;
    },
  });
  R('kitchen-shelf', {
    name: '그릇 선반(벽)', room: '4 調理場', kind: 'wall', size: [1.2, 0.9, 0.35],
    desc: '多門 전용 설탕 단지가 놓인 선반(고증 추정 — 원작은 단지의 자리를 말하지 않는다). 杉 3단 벽 선반, 접시 더미와 사발, 양념 단지들, 가운데 칸의 빈자리(사탕 단지 자리).',
    build: () => {
      const g = grp(), sm = woodMat('kshelf', '#9a6d47', 43);
      [-1, 1].forEach((s) => g.add(B(0.03, 0.9, 0.35, 0xffffff, s * 0.585, 1.35, 0.175, { mat: sm })));
      [0.92, 1.22, 1.52, 1.78].forEach((y) => g.add(B(1.17, 0.025, 0.35, 0xffffff, 0, y, 0.175, { mat: sm })));
      for (let i = 0; i < 3; i++) g.add(C(0.1, 0.09, 0.05, K.porcelain, -0.4 + i * 0.12, 0.96, 0.18, { seg: 20 }));
      for (let i = 0; i < 4; i++) g.add(lathe([[0, 0], [0.03, 0], [0.06, 0.05]], 0xd8d2c0, 0.25 + (i % 2) * 0.14, 0.933 + Math.floor(i / 2) * 0.03, 0.17, { mat: dmat(0xd8d2c0), t: 0.0015 }));
      [[-0.42, 0x8a6a40], [-0.3, 0x5a4a36], [0.36, 0x6a5040], [0.46, 0xb8a070]].forEach(([x, c], i) => g.add(lathe([[0, 0], [0.04, 0], [0.045, 0.08], [0.03, 0.1], [0.032, 0.12]], c, x, 1.533, 0.17, { t: 0.0015 })));
      for (let i = 0; i < 5; i++) g.add(C(0.04, 0.04, 0.012, K.porcelain, -0.4 + i * 0.012, 1.802 + i * 0.012, 0.17, { seg: 16 }));
      return g;
    },
  });
  R('sugar-jar', {
    name: '다몬 전용 설탕 단지(한 관들이 유리, 사탕무 설탕)', room: '4 調理場', kind: 'hand', size: [0.19, 0.29, 0.19],
    desc: '多門은 몸에 해롭다며 보통 설탕을 안 먹고 「ビート糖」을 썼다. 그의 음식에만 쓰는 「特別の砂糖壺」 = 「一貫入りのガラス壺」, 설탕은 절반 남았고 이날까지 이상 없었다(十五). 12시 20분(점심 홍차 완성) 뒤, 아마 1시 반~3시 調理場 무인 시간에 모르핀이 섞였다 — 독은 보이지 않는다. 1貫(3.75kg)이 드는 넓은 입 유리 단지와 유리 뚜껑, 누르스름한 사탕무 설탕, 손글씨 종이 라벨 「ビート糖」(라벨은 고증 추정). 상태: o.level 남은 양(기본 0.5), o.open 뚜껑을 엶.',
    build: (o = {}) => {
      const g = grp(), lv = o.level != null ? o.level : 0.5;
      g.add(lathe([[0, 0], [0.085, 0], [0.093, 0.015], [0.095, 0.22], [0.08, 0.245], [0.075, 0.255]], K.glass, 0, 0, 0, { mat: gmat(K.glass, 0.3), t: 0.0015, seg: 28 }));
      if (lv > 0) { const hh = 0.23 * lv; g.add(C(0.09, 0.085, hh, 0xd9c79a, 0, hh / 2 + 0.003, 0, { mat: tmat('beet', 64, 64, (x, w, h) => { x.fillStyle = '#d9c79a'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#f2e6c4', 1, 421, 0.3, 0.8); speck(x, w, h, 200, '#a8905a', 1, 422, 0.2, 0.5); }), ink: false, seg: 24 })); }
      const lid = grp(lathe([[0.08, 0], [0.082, 0.008], [0.06, 0.02], [0.015, 0.025], [0.014, 0.035], [0.02, 0.04], [0, 0.042]], K.glass, 0, 0, 0, { mat: gmat(K.glass, 0.35), t: 0.0015 }));
      if (o.open) { lid.position.set(0.17, 0, 0); } else lid.position.y = 0.25;
      g.add(lid);
      const lb = tex('beet-label', 120, 64, (x, w, h) => { paperBG(x, w, h, '#ece4cc', 423, { age: 0.2 }); x.fillStyle = '#1e1a16'; x.font = `bold 16px ${FB}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('사탕무 설탕', w / 2, h / 2); });
      g.add(S(0.075, 0.05, lb, 0, 0.17, 0.0955));
      return settle(g);
    },
  });
  R('coffee-service', {
    name: '커피 준비 쟁반(포트·우유·설탕)', room: '4 調理場', kind: 'hand', size: [0.5, 0.25, 0.35],
    desc: '만찬 끝 커피는 調理場에서 ‘설탕·우유까지 넣어’ 広間 탁자에 늘어놓았다가 食堂으로 날랐다(十五). 1947년 생두 수입은 막혀 있었다 — 진주군 물자의 암거래품으로 본다(고증 추정, 원작은 출처를 말하지 않음). 흰 법랑 커피 포트, 우유 주전자, 손님용 설탕 그릇(多門의 단지와 다른 것), 나무 쟁반.',
    build: () => {
      const g = grp();
      g.add(B(0.5, 0.02, 0.35, 0xffffff, 0, 0.01, 0, { mat: woodMat('tray', '#6a4a30', 44) }));
      [-1, 1].forEach((s) => g.add(B(0.5, 0.03, 0.012, K.walnut, 0, 0.035, s * 0.169))); [-1, 1].forEach((s) => g.add(B(0.012, 0.03, 0.35, K.walnut, s * 0.244, 0.035, 0)));
      g.add(lathe([[0, 0], [0.07, 0], [0.075, 0.04], [0.06, 0.16], [0.045, 0.19], [0.05, 0.2]], 0xf0eee6, -0.12, 0.02, 0, { t: 0.002 }));
      g.add(tube([[-0.06, 0.07, 0], [-0.02, 0.15, 0], [0.0, 0.19, 0]], 0.008, 0xf0eee6));
      g.add(torus(0.035, 0.006, 0x2a2a30, -0.2, 0.13, 0, { arc: PI, rz: PI / 2 }));
      g.add(lathe([[0, 0.205], [0.03, 0.2], [0.012, 0.225], [0.008, 0.23]], 0x2a2a30, -0.12, 0.02, 0, { t: 0.0015 }));
      g.add(lathe([[0, 0], [0.035, 0], [0.04, 0.05], [0.032, 0.08], [0.04, 0.1]], K.porcelain, 0.08, 0.02, -0.05, { mat: dmat(K.porcelain), t: 0.0015 }));
      g.add(lathe([[0, 0], [0.04, 0], [0.045, 0.045]], K.porcelain, 0.18, 0.02, 0.07, { mat: dmat(K.porcelain), t: 0.0015 }));
      g.add(disc(0.042, 0xefe8d8, 0.18, 0.055, 0.07));
      return settle(g);
    },
  });
  R('pudding-molds', {
    name: '알루미늄 프린 틀(빈 것)', room: '4 調理場', kind: 'hand', size: [0.17, 0.05, 0.17],
    desc: '多門의 저녁 디저트 「プリン」과 점심 「ゼリー」는 올봄부터 あやか가 만들었다(十五). 모르핀은 프린에 직접 넣은 것이 아니라 설탕 단지를 거쳐 들어갔다(二十七). 독이 든 음식은 만들지 않고 씻어 엎어 둔 빈 틀 넷만 둔다 — 윗지름 7.5cm 알루미늄 프린 틀(고증 추정).',
    build: () => {
      const g = grp(), am = dmat(K.alu);
      [[-0.045, -0.045, 0], [0.045, -0.045, 0], [-0.045, 0.045, 1], [0.045, 0.045, 0]].forEach(([x, z, up]) => {
        const m = lathe([[0, 0], [0.025, 0], [0.037, 0.045], [0.039, 0.047]], 0xffffff, 0, 0, 0, { mat: am, t: 0.0012 });
        const p = grp(m); p.position.set(x, up ? 0 : 0.047, z); if (!up) p.rotation.x = PI; g.add(p);
      });
      return settle(g);
    },
  });
  R('hakidame', {
    name: '뒷마당 쓰레기장', room: '4 調理場', kind: 'floor', size: [1.0, 0.3, 0.8],
    desc: '아침에 「ハキダメ」에 버린 달인 찌꺼기 잎을 조사해서, 약은 フラスコ가 아니라 달이던 ヤカン에 들어갔음이 밝혀졌다(六). 調理場 창 밖 뒷마당의 杉 널 틀 쓰레기 구덩이: 젖은 약초 찌꺼기, 채소 껍질, 재(고증 추정).',
    build: () => {
      const g = grp(), bm = boardMat('hakidame', '#6a5a46', 4, { weather: true });
      [-1, 1].forEach((s) => { g.add(B(1.0, 0.3, 0.03, 0xffffff, 0, 0.15, s * 0.385, { mat: bm })); g.add(B(0.03, 0.3, 0.74, 0xffffff, s * 0.485, 0.15, 0, { mat: bm })); });
      g.add(lump(0.9, 0.12, 0.7, 0x4a3c2c, 0, 0.1, 0, 431, { amp: 0.3 }));
      g.add(lump(0.3, 0.08, 0.25, 0x4a4428, -0.2, 0.19, -0.1, 432, { amp: 0.5 }));
      g.add(lump(0.25, 0.06, 0.2, 0x8a8a6a, 0.22, 0.17, 0.12, 433, { amp: 0.5 }));
      g.add(lump(0.2, 0.05, 0.18, 0x8e8a82, 0.1, 0.16, -0.18, 434, { amp: 0.4 }));
      return g;
    },
  });
  // ======================================================================
  // 공용: 母屋와 日本間의 일본식 부재
  // ======================================================================
  const tatamiMat = (faded) => tmat(faded ? 'tatami-o' : 'tatami', 128, 256, (x, w, h) => {
    x.fillStyle = faded ? '#a8845a' : '#bba56b'; x.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) { x.fillStyle = (y / 4) % 2 ? 'rgba(0,0,0,.07)' : 'rgba(255,245,210,.07)'; x.fillRect(0, y, w, 4); }
    x.strokeStyle = 'rgba(70,55,30,.25)'; x.lineWidth = 1; for (let xx = 8; xx < w; xx += 16) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); }
    if (faded) speck(x, w, h, 120, '#6a4a2a', 3, 9, 0.08, 0.2);
  });
  R('tatami-mat', {
    name: '다다미 한 장(에도마 규격)', room: '공용 母屋·日本間', kind: 'floor', size: [0.88, 0.055, 1.76],
    desc: '母屋 각 방, 洋館의 日本間(ピカ一), 釣殿의 다다미방. 江戸間 0.88×1.76m, 두께 5.5cm, 긴 변에 검은 縁(고증 추정). 상태: o.faded 붉게 바랜 것.',
    build: (o = {}) => {
      const g = grp(B(0.88, 0.055, 1.76, 0xffffff, 0, 0.0275, 0, { mat: tatamiMat(o.faded), t: 0.002 }));
      [-1, 1].forEach((s) => g.add(B(0.03, 0.057, 1.76, K.heri, s * 0.425, 0.0285, 0, { t: 0.001 })));
      return g;
    },
  });
  R('shinkabe-wall', {
    name: '기둥이 드러난 흙벽 한 칸', room: '공용 母屋·日本間', kind: 'wall', size: [1.925, 2.6, 0.15],
    desc: '150년 된 母屋의 방벽 한 칸(1.82m): 杉 기둥(3寸5分 각), 기둥보다 들어간 聚楽 흙벽, 長押(높이 1.8m), 천장 돌림띠, 걸레받이 畳寄せ(고증 추정). 높이 2.6m(8尺5寸).',
    build: () => {
      const g = grp(), pm = woodMat('hashira', '#9a6d47', 51);
      [-1, 1].forEach((s) => g.add(B(0.105, 2.6, 0.105, 0xffffff, s * 0.91, 1.3, 0.0525, { mat: pm })));
      g.add(B(1.715, 2.6, 0.03, 0xffffff, 0, 1.3, 0.04, { mat: plasterMat('juraku-w', '#b39874', 52, { streak: 4 }) }));
      g.add(B(1.925, 0.1, 0.06, 0xffffff, 0, 1.85, 0.105, { mat: pm }));
      g.add(B(1.925, 0.04, 0.05, K.sugiD, 0, 2.58, 0.08));
      g.add(B(1.715, 0.04, 0.03, K.sugiD, 0, 0.02, 0.07));
      return g;
    },
  });
  function fusumaLeaf(w, h) {
    const g = grp(), f = 0.02;
    g.add(B(w - 2 * f, h - 2 * f, 0.016, 0xffffff, 0, h / 2, 0, { mat: tmat('fusuma', 128, 256, (x, W, H) => { x.fillStyle = '#cbbd98'; x.fillRect(0, 0, W, H); const r = rng(53); x.strokeStyle = 'rgba(150,130,90,.35)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { const cx = r() * W, cy = r() * H; x.beginPath(); x.arc(cx, cy, 10, PI, 0); x.arc(cx + 18, cy, 8, PI, 0); x.stroke(); } speck(x, W, H, 120, '#8a7a5a', 2, 54, 0.05, 0.15); }) }));
    [-1, 1].forEach((s) => g.add(B(f, h, 0.02, K.lacq, s * (w / 2 - f / 2), h / 2, 0)));
    [f / 2, h - f / 2].forEach((y) => g.add(B(w - 2 * f, f, 0.02, K.lacq, 0, y, 0)));
    g.add(C(0.026, 0.026, 0.005, K.brassD, w / 2 - 0.09, 0.86, 0.01, { rx: PI / 2, seg: 14, t: 0.0015 }));
    return g;
  }
  R('fusuma-pair', {
    name: '맹장지 두 짝(자물쇠 없음)', room: '공용 母屋·日本間', kind: 'wall', size: [1.82, 1.82, 0.1],
    desc: '日本間의 ピカ一는 「鍵がない」 — 일본식 방이라 자물쇠가 없어 3야 연속 살인 뒤에도 문을 잠그지 못하고 낮잠으로 때웠다(十二). 母屋 방들도 襖로 나뉜다. 鳥の子 종이 襖 두 짝(검은 칠 테, 놋쇠 引手), 檜 敷居·鴨居(고증 추정). 상태: o.open 한 짝을 밀어 엶.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 1.73, lw = 0.93;
      g.add(B(W, 0.045, 0.1, K.hinokiO, 0, 0.0225, 0.05)); g.add(B(W, 0.045, 0.1, K.hinokiO, 0, 0.045 + H + 0.0225, 0.05));
      const a = fusumaLeaf(lw, H), b = fusumaLeaf(lw, H);
      a.position.set(-W / 2 + lw / 2, 0.045, 0.03); b.position.set(o.open ? -W / 2 + lw / 2 + 0.04 : W / 2 - lw / 2, 0.045, 0.07); b.rotation.y = PI;
      g.add(a, b);
      return g;
    },
  });
  R('amado-run', {
    name: '툇마루의 덧문 넉 장과 두껍닫이·빗장', room: '공용 母屋·日本間', kind: 'wall', size: [4.6, 1.95, 0.14],
    desc: '산중이라 한여름에도 밤엔 「雨戸」를 닫는다. 珠緒 침실의 복도 쪽 雨戸는 닫혀 있었고 「閂」도 걸려 있었지만, 시골 습관상 단속은 늘 허술해서 洋館에서도 母屋에서도 숨어들기 쉬웠다(七). 비바람에 바랜 杉 덧문 넉 장(0.91×1.75m), 서쪽 끝 戸袋, 안쪽의 나무 빗장(고증 추정). 상태: o.open 덧문을 戸袋에 넣음(빗장 풀림).',
    build: (o = {}) => {
      const g = grp(), am = boardMat('amado', '#7a6b5c', 6, { weather: true }), x0 = -4.6 / 2 + 0.96;
      g.add(B(3.64, 0.05, 0.1, K.hinokiO, x0 + 1.82, 0.025, 0.05)); g.add(B(3.64, 0.06, 0.1, K.hinokiO, x0 + 1.82, 1.83, 0.05));
      g.add(B(0.96, 1.95, 0.14, 0xffffff, x0 - 0.48, 0.975, 0.07, { mat: boardMat('tobukuro', '#6a5c4e', 4, { weather: true }) }));
      if (!o.open) {
        for (let i = 0; i < 4; i++) {
          const x = x0 + 0.455 + i * 0.91;
          g.add(B(0.91, 1.75, 0.022, 0xffffff, x, 0.925, 0.04, { mat: am }));
          [0.15, 0.93, 1.7].forEach((y) => g.add(B(0.87, 0.035, 0.016, K.sugiD, x, y, 0.06)));
        }
        [x0 + 2.4, x0 + 3.3].forEach((x) => g.add(B(0.05, 0.1, 0.05, K.sugiD, x, 1.0, 0.08)));
        g.add(B(1.2, 0.05, 0.035, K.sugi, x0 + 2.85, 1.0, 0.105));
      }
      return g;
    },
  });
  R('tokonoma', {
    name: '벽감', room: '공용 母屋·日本間', kind: 'wall', size: [1.9, 2.6, 0.9],
    desc: '表座敷·多門의 書斎·日本間의 床の間. 원작에 생김새는 없다 — 통나무 床柱, 검은 칠 床框, 欅 床板, 落とし掛け와 위 小壁(고증 추정). 書斎에는 八大山人 小品(七)을 건다.',
    build: () => {
      const g = grp(), W = 1.82, D = 0.85;
      g.add(B(W, 2.6, 0.03, 0xffffff, 0, 1.3, 0.015, { mat: plasterMat('toko', '#c2a882', 55) }));
      g.add(C(0.06, 0.065, 2.6, 0x8a6a48, W / 2 + 0.01, 1.3, D - 0.06, { seg: 14, mat: woodMat('tokobashira', '#8a6a48', 56) }));
      g.add(B(W, 0.12, 0.1, K.lacq, 0, 0.06, D - 0.05));
      g.add(B(W, 0.03, D - 0.1, 0xffffff, 0, 0.135, (D - 0.1) / 2, { mat: woodMat('tokoita', '#80522f', 57) }));
      g.add(B(W, 0.08, 0.06, K.sugiD, 0, 1.92, D - 0.03));
      g.add(B(W, 0.6, 0.03, 0xffffff, 0, 2.28, D - 0.03, { mat: plasterMat('toko2', '#b39874', 58) }));
      [-1, 1].forEach((s) => g.add(B(0.03, 2.6, D, 0xffffff, -s * (W / 2 + 0.015) - (s > 0 ? 0 : 0), 1.3, D / 2, { mat: plasterMat('toko-side', '#b39874', 59) })));
      g.add(B(0.012, 0.03, 0.012, K.brassD, 0, 1.85, 0.04));
      return g;
    },
  });

  // ======================================================================
  // 5. 渡り廊下(변소)와 母屋 裏屋敷 珠緒의 침실
  // ======================================================================
  const tileRoofMat = () => tmat('kawara', 256, 256, (x, w, h) => {
    x.fillStyle = '#4a4d51'; x.fillRect(0, 0, w, h);
    const r = rng(61), rows = 8, cols = 8;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const v = 88 + r() * 16; const gr = x.createLinearGradient(j * 32, 0, j * 32 + 32, 0); gr.addColorStop(0, `rgb(${v - 24},${v - 22},${v - 18})`); gr.addColorStop(0.5, `rgb(${v + 12},${v + 14},${v + 18})`); gr.addColorStop(1, `rgb(${v - 30},${v - 28},${v - 24})`); x.fillStyle = gr; x.fillRect(j * 32 + 1, i * 32 + 1, 30, 29); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(j * 32, i * 32 + 29, 32, 3); }
    speck(x, w, h, 60, '#a8a46a', 3, 62, 0.1, 0.3);
  });
  R('watari-roka', {
    name: '연결 복도 한 칸', room: '5 渡り廊下와 珠緒의 침실', kind: 'floor', size: [1.82, 3.0, 2.5],
    desc: '「母屋と洋館をつなぐ廊下」(十四) — 洋館 玄関ホール에서 母屋 裏屋敷의 縁側까지 8間. 7월 26일 만찬 중 あやか가 京子를 데리고 이 복도 가운데 변소에 다녀와 ‘정원의 인영’을 말한다. 복도 밖 表座敷 쪽 인영은 경계 중이던 読ミスギ 형사였다. 檜 縁板 바닥, 杉 기둥, 腰板 위 유리 미닫이, 기와 맞배지붕(고증 추정). x 방향으로 1.82m씩 이어 놓는다.',
    build: () => {
      const g = grp(), pm = woodMat('roka-post', '#9a6d47', 63), gm = gmat(K.glass, 0.2);
      g.add(B(1.82, 0.05, 1.82, 0xffffff, 0, 0.025, 0, { mat: boardMat('roka-floor', '#c8a676', 5, { horiz: true }) }));
      [-1, 1].forEach((s) => {
        g.add(B(0.105, 2.3, 0.105, 0xffffff, -0.86, 1.15, s * 0.86, { mat: pm }));
        g.add(B(1.82, 0.7, 0.025, 0xffffff, 0, 0.4, s * 0.88, { mat: boardMat('roka-koshi', '#8a6a46', 4) }));
        g.add(B(1.82, 0.04, 0.08, K.sugiD, 0, 0.77, s * 0.88)); g.add(B(1.82, 0.05, 0.08, K.sugiD, 0, 1.84, s * 0.88));
        [-0.455, 0.455].forEach((x, i) => {
          g.add(B(0.88, 1.0, 0.004, K.glass, x, 1.3, s * (0.86 + i * 0.03), { mat: gm, ink: false }));
          [-0.43, 0.43].forEach((dx) => g.add(B(0.025, 1.04, 0.025, K.sugiD, x + dx, 1.3, s * (0.86 + i * 0.03))));
        });
        g.add(B(1.82, 0.42, 0.02, 0xffffff, 0, 2.08, s * 0.89, { mat: plasterMat('roka-kokabe', '#d8cfb8', 64) }));
      });
      [-1, 1].forEach((s) => g.add(B(1.9, 0.04, 1.4, 0xffffff, 0, 2.62, s * 0.6, { rx: s * 0.42, mat: tileRoofMat() })));
      g.add(B(1.9, 0.12, 0.16, K.kawaraD, 0, 2.93, 0));
      [-0.6, 0, 0.6].forEach((x) => [-1, 1].forEach((s) => g.add(B(0.04, 0.05, 1.3, K.sugiD, x, 2.55, s * 0.6, { rx: s * 0.42 }))));
      return g;
    },
  });
  const nightGardenTex = () => tex('night-garden', 256, 192, (x, w, h) => {
    x.fillStyle = '#0b0f16'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#05070b'; x.beginPath(); x.moveTo(0, h * 0.5); x.quadraticCurveTo(w * 0.4, h * 0.05, w, h * 0.35); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    [[w * 0.62, h * 0.32, 26], [w * 0.28, h * 0.66, 20], [w * 0.74, h * 0.74, 18]].forEach(([cx, cy, rr]) => { const gr = x.createRadialGradient(cx, cy, 1, cx, cy, rr * 2.4); gr.addColorStop(0, 'rgba(255,200,120,.95)'); gr.addColorStop(0.2, 'rgba(220,150,70,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    x.fillStyle = 'rgba(220,230,235,.12)'; x.fillRect(w * 0.45, h * 0.1, 6, h * 0.5);   // 폭포
  });
  R('roka-benjo', {
    name: '연결 복도 가운데의 변소', room: '5 渡り廊下와 珠緒의 침실', kind: 'floor', size: [1.82, 2.48, 1.82],
    desc: '洋館 1층 변소는 内海 방 옆이라 여자들이 피하고 이 변소를 쓴다(十四). あやか는 이 변소 창으로 「滝のうしろの山」에 사람 그림자를 봤다고 한다 — 거기엔 「アズマヤに一ヶ所、そのほか燈籠に二ヶ所ほど灯」이 있어 어스름과 어둠이 얼룩졌다(十五). 1.82m 사방, 腰板과 회벽, 북쪽 벽에 竪格子 낀 작은 창(창턱 1.1m), 흰 和式 便器와 朝顔, 문간의 吊り手洗い, 片流れ 지붕(고증 추정). 창밖은 밤의 정원 뒤 산(불빛 셋). 남쪽(+z)이 복도 쪽 출입구.',
    build: () => {
      const g = grp(), km = boardMat('benjo-koshi', '#8a6a46', 4), pl = plasterMat('benjo', '#d8cfb8', 65);
      g.add(B(1.82, 0.05, 1.82, 0xffffff, 0, 0.025, 0, { mat: boardMat('benjo-floor', '#a8885e', 5, { horiz: true }) }));
      g.add(B(1.82, 0.9, 0.03, 0xffffff, 0, 0.5, -0.895, { mat: km })); g.add(B(1.82, 1.3, 0.03, 0xffffff, 0, 1.6, -0.895, { mat: pl }));
      [-1, 1].forEach((s) => { g.add(B(0.03, 0.9, 1.82, 0xffffff, s * 0.895, 0.5, 0, { mat: km })); g.add(B(0.03, 1.3, 1.82, 0xffffff, s * 0.895, 1.6, 0, { mat: pl })); g.add(B(0.1, 2.3, 0.1, K.sugi, s * 0.86, 1.15, -0.86)); });
      const win = M(new THREE.PlaneGeometry(0.6, 0.45), 0xffffff, 0, 1.33, -0.875, { mat: new THREE.MeshBasicMaterial({ map: nightGardenTex() }), ink: false }); g.add(win);
      for (let i = 0; i < 6; i++) g.add(B(0.02, 0.47, 0.02, K.sugiD, -0.25 + i * 0.1, 1.33, -0.86));
      g.add(B(0.68, 0.04, 0.06, K.sugiD, 0, 1.1, -0.86)); g.add(B(0.68, 0.04, 0.06, K.sugiD, 0, 1.57, -0.86));
      g.add(B(0.62, 0.08, 0.36, 0xa8885e, 0.3, 0.09, -0.4));
      g.add(lathe([[0, 0], [0.12, 0], [0.13, 0.02]], 0xeeeae0, 0.3, 0.13, -0.4, { mat: dmat(K.porcelain), t: 0.0015 }));
      g.add(B(0.26, 0.18, 0.03, K.porcelain, 0.3, 0.22, -0.6));
      g.add(lathe([[0.02, 0], [0.06, 0.08], [0.11, 0.2], [0.12, 0.22]], K.porcelain, -0.6, 0.6, -0.8, { mat: dmat(K.porcelain), t: 0.0015, rx: -0.3 }));
      g.add(C(0.07, 0.06, 0.16, K.tin, 0.6, 1.25, 0.8));
      g.add(C(0.005, 0.005, 0.05, K.brass, 0.6, 1.15, 0.8, { seg: 6 }));
      g.add(B(1.95, 0.04, 2.0, 0xffffff, 0, 2.42, 0, { rx: -0.08, mat: tileRoofMat() }));
      return g;
    },
  });
  R('tamao-shelf', {
    name: '다마오 침실의 벽 선반', room: '5 渡り廊下와 珠緒의 침실', kind: 'wall', size: [0.9, 0.3, 0.3],
    desc: '珠緒를 교살한 「アイロン用のコード」는 「その寝室の棚にあったもの」(七) — 범인이 즉석에서 쓴 흉기. 높이 1.5m 杉 吊り棚와 까치발 둘, 반짇고리와 작은 화장 상자, 아이롱 자리(고증 추정).',
    build: () => {
      const g = grp(), sm = woodMat('tshelf', '#9a6d47', 66);
      g.add(B(0.9, 0.025, 0.3, 0xffffff, 0, 1.5, 0.15, { mat: sm }));
      [-0.35, 0.35].forEach((x) => g.add(ext(shape([[0, 0], [0.22, 0], [0, -0.2]]), 0.025, K.sugiD, x - 0.0125, 1.4875, 0.0, { ry: -PI / 2, t: 0.002 })));
      g.add(B(0.26, 0.09, 0.18, 0x6a2a20, -0.25, 1.558, 0.15)); g.add(B(0.27, 0.012, 0.19, K.lacq, -0.25, 1.608, 0.15));
      g.add(B(0.16, 0.07, 0.12, 0x2c3a5a, 0.3, 1.548, 0.15));
      return g;
    },
  });
  R('kaya', {
    name: '모기장', room: '5 渡り廊下와 珠緒의 침실', kind: 'floor', size: [2.6, 1.85, 2.2],
    desc: '珠緒의 방은 「蚊帳」도 쳐진 그대로였다(七) — 범인은 모기장을 걷고 들어가 다시 반듯하게 해 두었다. 6畳用 萌黄色 삼베 모기장(2.6×2.2m, 높이 1.75m), 위 테두리의 붉은 천, 네 귀의 끈을 鴨居 고리에 건다(고증 추정).',
    build: () => {
      const g = grp(), nm = MC.net || (MC.net = T.mat(0x5e7a50, { transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false })), W = 2.6, D = 2.2, H = 1.75;
      const pl = (w, h, x, y, z, ry, rx) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), nm); m.position.set(x, y, z); if (ry) m.rotation.y = ry; if (rx) m.rotation.x = rx; g.add(m); };
      pl(W, H, 0, H / 2, -D / 2); pl(W, H, 0, H / 2, D / 2); pl(D, H, -W / 2, H / 2, 0, PI / 2); pl(D, H, W / 2, H / 2, 0, PI / 2); pl(W, D, 0, H, 0, 0, -PI / 2);
      [-1, 1].forEach((s) => { g.add(B(W, 0.06, 0.006, K.shu, 0, H - 0.03, s * D / 2, { ink: false })); g.add(B(0.006, 0.06, D, K.shu, s * W / 2, H - 0.03, 0, { ink: false })); });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { g.add(tube([[sx * W / 2, H, sz * D / 2], [sx * (W / 2 + 0.02), H + 0.1, sz * (D / 2 + 0.02)]], 0.004, K.shu)); g.add(torus(0.012, 0.0025, K.brassD, sx * (W / 2 + 0.02), H + 0.09, sz * (D / 2 + 0.02), {})); });
      return g;
    },
  });
  const sarasaMat = () => tmat('sarasa', 128, 128, (x, w, h) => { x.fillStyle = '#d8d2c0'; x.fillRect(0, 0, w, h); const r = rng(67); for (let i = 0; i < 26; i++) { x.fillStyle = r() < 0.5 ? 'rgba(160,60,50,.55)' : 'rgba(60,80,110,.5)'; x.beginPath(); x.arc(r() * w, r() * h, 3 + r() * 6, 0, 7); x.fill(); } });
  R('tamao-futon', {
    name: '다마오의 이불(빈 이불)', room: '5 渡り廊下와 珠緒의 침실', kind: 'floor', size: [1.02, 0.18, 2.0],
    desc: '폭행·저항 흔적 없음, 「胸から下の蒲団もキチンと」(七). 사람은 만들지 않는다 — 수습 뒤 반듯하게 남은 이불만. 흰 홑청의 敷布団, 여름용 更紗 夏掛け, 메밀껍질 베개(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(1.0, 0.08, 2.0, K.sheetW, 0, 0.04, 0));
      g.add(B(1.02, 0.05, 1.55, 0xffffff, 0, 0.105, 0.22, { mat: sarasaMat() }));
      g.add(B(1.02, 0.052, 0.12, K.sheetW, 0, 0.106, -0.5));
      g.add(lump(0.42, 0.1, 0.2, 0x2c3a5a, 0, 0.13, -0.82, 68, { amp: 0.15 }));
      return g;
    },
  });
  R('andon-stand', {
    name: '행등형 붉은 옻칠 전기 스탠드', room: '5 渡り廊下와 珠緒의 침실', kind: 'floor', size: [0.26, 0.5, 0.26],
    desc: '珠緒 머리맡의 「アンドン型の朱塗りのスタンド」 — 하녀는 켜 둔 채 잤을 거라는데 꺼져 있었다. 범인이 끄고 나갔다(七·二十六). 行燈 모양 朱漆 틀에 和紙를 바르고 안에 전구를 넣은 1930년대 전기 스탠드, 천 감은 전선(고증 추정). 상태: o.lit 켬.',
    build: (o = {}) => {
      const g = grp(), sm = T.mat(K.shu);
      g.add(B(0.26, 0.03, 0.26, 0xffffff, 0, 0.015, 0, { mat: sm }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.02, 0.46, 0.02, 0xffffff, sx * 0.115, 0.26, sz * 0.115, { mat: sm })));
      [0.06, 0.44].forEach((y) => [-1, 1].forEach((s) => { g.add(B(0.25, 0.015, 0.015, 0xffffff, 0, y, s * 0.115, { mat: sm })); g.add(B(0.015, 0.015, 0.25, 0xffffff, s * 0.115, y, 0, { mat: sm })); }));
      const pm = o.lit ? lmat(0xf4c890) : T.mat(0xe8e0cc);
      [-1, 1].forEach((s) => { g.add(B(0.21, 0.37, 0.003, 0xffffff, 0, 0.25, s * 0.112, { mat: pm, ink: false })); g.add(B(0.003, 0.37, 0.21, 0xffffff, s * 0.112, 0.25, 0, { mat: pm, ink: false })); });
      g.add(B(0.22, 0.012, 0.02, K.shuD, 0, 0.5, 0));
      if (o.lit) g.add(glowBall(0.04, 0xffe0a8, 0, 0.24, 0));
      g.add(tube([[0.1, 0.02, 0.05], [0.125, 0.005, 0.08], [0.115, 0.005, 0.125]], 0.003, 0x3a3228));
      return g;
    },
  });
  const newsTex = () => tex('newsprint', 128, 128, (x, w, h) => { x.fillStyle = '#d8d2c0'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(40,40,40,.45)'; for (let c = 0; c < 8; c++) for (let r = 0; r < 30; r++) if ((c * 7 + r) % 11) x.fillRect(w - 12 - c * 15, 4 + r * 4, 10, 2); x.fillStyle = 'rgba(30,30,30,.7)'; x.fillRect(10, 8, 30, 50); });
  R('wash-basin', {
    name: '신문지 깐 세숫대야', room: '5 渡り廊下와 珠緒의 침실', kind: 'hand', size: [0.34, 0.09, 0.34],
    desc: '만취한 珠緒가 토하자 하녀 八重가 洗面器를 들고 달려갔고, 諸井가 「洗面器が汚物でいっぱいだから、とりかえて差上げなさい」 — 새 洗面器에 신문지를 깔아 머리맡에 두었다(七). 흰 법랑 세숫대야(지름 33cm, 남색 테), 구겨 깐 신문지(고증 추정).',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.11, 0], [0.14, 0.04], [0.16, 0.08], [0.17, 0.088]], 0xece8de, 0, 0, 0, { mat: dmat(0xece8de), t: 0.002, seg: 32 }));
      g.add(torus(0.168, 0.004, 0x2c3a5a, 0, 0.088, 0, { rx: PI / 2 }));
      g.add(lump(0.26, 0.04, 0.24, 0xffffff, 0, 0.04, 0, 69, { amp: 0.4, mat: T.mat(0xffffff, { map: newsTex() }) }));
      return g;
    },
  });
  R('tamao-tray', {
    name: '머리맡 쟁반(주전자·컵·흰 가루)', room: '5 渡り廊下와 珠緒의 침실', kind: 'hand', size: [0.36, 0.2, 0.36],
    desc: '머리맡 쟁반 위 「薬鑵」와 「コップ」 — 둘 다에 「モルヒネの粉末」, 쟁반에 흰 가루가 조금 흘려져 있고 컵 바닥에 희미한 흰 침전(七). 八重가 떠날 때 컵은 「八分目」였고 그대로 — 珠緒는 마시지 않았다. 범인이 흘린 이유는 巨勢도 「正確な意味は、私にも推定はできません」(二十六). 이 테마는 약 이름 없이 흰 가루 흔적만 보여 준다. 검은 칠 둥근 쟁반(지름 36cm), 작은 アルマイト 주전자, 유리 컵(고증 추정). 상태: o.powder=false 가루 없이.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.17, 0], [0.18, 0.02], [0.175, 0.024], [0.165, 0.008], [0, 0.008]], K.lacq, 0, 0, 0, { t: 0.002, seg: 36 }));
      g.add(disc(0.164, 0x6a2a20, 0, 0.0085, 0));
      const k = G.PropLib.build(ID + ':yakan', {}); k.scale.setScalar(0.72); k.position.set(-0.06, 0.009, -0.03); g.add(k);
      const cg = G.PropLib.build(ID + ':water-glass', { level: 0.8, residue: o.powder !== false }); cg.position.set(0.1, 0.009, 0.06); g.add(cg);
      if (o.powder !== false) [[0.03, 0.09], [0.06, 0.12], [0.01, 0.13]].forEach(([x, z], i) => g.add(lump(0.025 - i * 0.006, 0.002, 0.02 - i * 0.005, 0xf4f2ec, x, 0.0095, z, 70 + i, { amp: 0.6, ink: false })));
      return g;
    },
  });
  R('bucket-rag', {
    name: '양철 양동이와 걸레', room: '5 渡り廊下와 珠緒의 침실', kind: 'hand', size: [0.3, 0.28, 0.3],
    desc: '八重는 맹물로 바꿔 올 때 「バケツ」와 「雑巾」도 가져와 오물을 닦았다(七). 함석 양동이(지름 27cm)와 활 손잡이, 테에 걸친 무명 걸레(고증 추정).',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.11, 0], [0.112, 0.01], [0.135, 0.25], [0.138, 0.252]], K.tin, 0, 0, 0, { mat: dmat(K.tin), t: 0.002, seg: 28 }));
      [0.06, 0.2].forEach((y) => g.add(torus(0.115 + y * 0.09, 0.003, 0x8a8f90, 0, y, 0, { rx: PI / 2 })));
      g.add(tube([[-0.135, 0.22, 0], [-0.08, 0.3, 0.06], [0, 0.32, 0.08], [0.08, 0.3, 0.06], [0.135, 0.22, 0]], 0.003, K.iron, { ts: 24 }));
      g.add(lump(0.12, 0.08, 0.06, 0xbab4a2, 0.12, 0.23, 0.02, 71, { amp: 0.4 }));
      return settle(g);
    },
  });
  function ironBody(o = {}) {
    const g = grp(), sole = shape([[-0.1, -0.05], [0.04, -0.05], [0.1, 0], [0.04, 0.05], [-0.1, 0.05]]), top = shape([[-0.09, -0.042], [0.035, -0.042], [0.085, 0], [0.035, 0.042], [-0.09, 0.042]]);
    g.add(ext(sole, 0.012, 0xc4c7ca, 0, 0.006, 0, { rx: -PI / 2, t: 0.0015 }));
    g.add(ext(top, 0.03, 0xb4b7ba, 0, 0.027, 0, { rx: -PI / 2, t: 0.0015 }));
    g.add(tube([[-0.07, 0.042, 0], [-0.065, 0.11, 0], [0.03, 0.11, 0], [0.045, 0.045, 0]], 0.012, 0x1e1a18, { ts: 30 }));
    g.add(B(0.03, 0.03, 0.04, 0x1e1a18, -0.105, 0.04, 0));
    [-1, 1].forEach((s) => g.add(C(0.002, 0.002, 0.012, K.nickel, -0.124, 0.04, s * 0.008, { rz: PI / 2, seg: 5, ink: false })));
    if (o.cord) g.add(tube([[-0.12, 0.04, 0], [-0.2, 0.03, 0.05], [-0.25, 0.005, 0.12]], 0.004, 0x5a4a3a));
    return g;
  }
  R('iron', {
    name: '전기 아이롱(코드가 빠진 것)', room: '5 渡り廊下와 珠緒의 침실', kind: 'hand', size: [0.2, 0.13, 0.1],
    desc: '1940년대 국산 전기 다리미: 크롬 바닥판, 검은 베이클라이트 손잡이, 뒤쪽 2핀 꽂개(고증 추정, 상표 없음). 珠緒 침실 선반에 있었고 「アイロン用のコード」만 빠져 흉기가 되었다(七). 상태: o.cord 코드가 꽂혀 있음(사건 전).',
    build: (o = {}) => settle(ironBody(o)),
  });
  R('iron-cord', {
    name: '아이롱 코드(경찰 증거품)', room: '5 渡り廊下와 珠緒의 침실', kind: 'hand', size: [0.25, 0.03, 0.2],
    desc: '珠緒의 목에 두 겹으로 감겨 있던 「アイロン用のコード」(七). 사람에게 쓰인 모습은 만들지 않고, 감아서 증거 꼬리표를 단 모습만 둔다. 천 감은 2심 코드, 베이클라이트 플러그, 아이롱 쪽 소켓(고증 추정).',
    build: () => {
      const g = grp(), pts = [];
      for (let i = 0; i <= 80; i++) { const a = i / 80 * PI * 2 * 3, rr = 0.07 + (i % 27) * 0.0005; pts.push([Math.cos(a) * rr, 0.006 + (i / 80) * 0.01, Math.sin(a) * rr * 0.8]); }
      g.add(tube(pts, 0.0035, 0x6a5a48, { ts: 240 }));
      g.add(B(0.035, 0.018, 0.025, 0x1e1a18, 0.1, 0.009, 0.04)); [-1, 1].forEach((s) => g.add(B(0.012, 0.003, 0.003, K.brass, 0.124, 0.009, 0.04 + s * 0.006, { t: 0.0008 })));
      g.add(C(0.012, 0.012, 0.04, 0x1e1a18, -0.1, 0.012, -0.04, { rz: PI / 2 }));
      g.add(flat(0.05, 0.03, tex('evid-tag', 64, 40, (x, w, h) => { paperBG(x, w, h, '#e8dfc8', 72, { age: 0.1 }); x.strokeStyle = '#6a5a48'; x.strokeRect(3, 3, w - 6, h - 6); x.beginPath(); x.arc(10, h / 2, 3, 0, 7); x.stroke(); }), 0.05, 0.022, 0.07, { rz: 0.4 }));
      return settle(g);
    },
  });

  // ======================================================================
  // 6. 母屋 표쪽: 玄関(桐の箱)·表座敷·多門의 書斎
  // ======================================================================
  R('genkan-shikidai', {
    name: '안채 현관의 흙바닥과 디딤마루', room: '6 母屋 玄関·表座敷·書斎', kind: 'floor', size: [2.73, 0.45, 2.73],
    desc: '150년 된 酒造家 母屋의 격식 있는 玄関(고증 추정): 앞쪽 三和土 土間, 한 단 낮은 檜 式台, 欅 上がり框(높이 45cm), 안쪽 板の間. 「桐の箱」 우편함이 여기 놓인다(三). 앞(+z)이 바깥 格子戸 쪽.',
    build: () => {
      const g = grp(), tat = tmat('tataki', 128, 128, (x, w, h) => { x.fillStyle = '#77726a'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#4a4640', 1.4, 81, 0.1, 0.4); speck(x, w, h, 200, '#a8a296', 1.2, 82, 0.1, 0.3); });
      g.add(B(2.73, 0.04, 1.43, 0xffffff, 0, 0.02, 0.65, { mat: tat }));
      g.add(B(2.0, 0.2, 0.38, 0xffffff, 0, 0.1, -0.24, { mat: woodMat('shikidai', '#c8a676', 83) }));
      g.add(B(2.73, 0.45, 0.94, 0xffffff, 0, 0.225, -0.9, { mat: boardMat('itanoma', '#a8885e', 6) }));
      g.add(B(2.73, 0.12, 0.13, 0xffffff, 0, 0.39, -0.495, { mat: woodMat('kamachi', '#80522f', 84) }));
      g.add(lump(0.5, 0.15, 0.35, K.granite, -0.9, 0.075, 0.9, 85, { amp: 0.2 }));   // 沓脱石
      return at(g, 0.85, 0.45, -0.95);
    },
  });
  R('kiri-box', {
    name: '현관의 오동나무 상자(우편함)', room: '6 母屋 玄関·表座敷·書斎', kind: 'hand', size: [0.36, 0.22, 0.26],
    desc: '예전엔 1里를 걸어 투함했지만 지금은 우체부가 배달하면서 거두어 간다. 그래서 玄関에 「桐の箱」를 두고 각자 넣는다 → 누구나 바꿔칠 기회가 있다(三). あやか는 一馬의 편지를 여기서 빼내 고쳐 썼다(二十四). 자물쇠 없는 오동나무 뚜껑 상자, 놋쇠 작은 손잡이(고증 추정). 상태: o.open 뚜껑을 열어 편지 몇 통이 보임.',
    build: (o = {}) => {
      const g = grp(), km = tmat('kiri', 128, 128, (x, w, h) => { x.fillStyle = '#d8c8a8'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 24, 86, 'rgba(120,90,50,.18)'); });
      g.add(B(0.36, 0.2, 0.26, 0xffffff, 0, 0.1, 0, { mat: km }));
      g.add(B(0.33, 0.004, 0.23, 0x3a2a1a, 0, 0.199, 0, { ink: false }));
      const lid = piv(g, 0, 0.2, -0.13); lid.add(B(0.37, 0.02, 0.27, 0xffffff, 0, 0.01, 0.13, { mat: km })); lid.add(B(0.05, 0.012, 0.012, K.brass, 0, 0.026, 0.22, { t: 0.001 }));
      if (o.open) { lid.rotation.x = -1.2; [0, 1, 2].forEach((i) => g.add(B(0.12, 0.004, 0.235, i === 1 ? 0xe4dcc6 : 0xd9c9a4, -0.08 + i * 0.08, 0.16 + i * 0.006, 0, { rz: (i - 1) * 0.2, t: 0.0006 }))); }
      return settle(g);
    },
  });
  R('kuromaku', {
    name: '앞 객실의 검은 장례 휘장', room: '6 母屋 玄関·表座敷·書斎', kind: 'wall', size: [3.7, 2.15, 0.12],
    desc: '「表座敷」에 「黒幕」을 쳐 장례식장을 꾸몄다(八). 王仁의 독경·분향 뒤 大八車에 관을 싣고 화장터로(九). 관은 만들지 않는다. 長押 위 대나무 장대에 건 검은 무명 휘장 2間(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.02, 0.02, 3.7, 0xb8a070, 0, 2.12, 0.06, { rz: PI / 2 }));
      for (let i = 0; i < 18; i++) g.add(B(0.21, 2.0, 0.012, 0x161414, -1.8 + 0.105 + i * 0.2, 1.08, 0.04 + (i % 2) * 0.05, { ry: (i % 2 ? 0.35 : -0.35), t: 0.002 }));
      [-1.2, 0, 1.2].forEach((x) => g.add(B(0.08, 0.12, 0.02, 0xe8e4d8, x, 2.05, 0.1)));
      return g;
    },
  });
  const fishTex = () => tex('hachidai', 160, 300, (x, w, h) => {
    paperBG(x, w, h, '#e6dcc2', 91, { age: 0.28 });
    x.strokeStyle = '#1a1814'; x.fillStyle = '#1a1814'; x.lineWidth = 4;
    x.beginPath(); x.ellipse(w * 0.5, h * 0.55, 46, 20, -0.25, 0, 7); x.stroke();   // 물고기 몸
    x.beginPath(); x.moveTo(w * 0.22, h * 0.6); x.lineTo(w * 0.08, h * 0.5); x.lineTo(w * 0.1, h * 0.68); x.closePath(); x.fill();   // 꼬리
    x.lineWidth = 2; x.beginPath(); x.arc(w * 0.72, h * 0.5, 7, 0, 7); x.stroke(); x.beginPath(); x.arc(w * 0.73, h * 0.49, 2, 0, 7); x.fill();   // 위를 노려보는 흰자 눈
    x.fillStyle = 'rgba(26,24,20,.35)'; x.fillRect(w * 0.15, h * 0.85, w * 0.6, 3);
    x.fillStyle = 'rgba(160,40,30,.8)'; x.fillRect(w * 0.78, h * 0.1, 12, 14); x.fillRect(w * 0.78, h * 0.16, 12, 12);   // 낙관(글자 없음)
  });
  R('hachidai-scroll', {
    name: '팔대산인 소품 족자', room: '6 母屋 玄関·表座敷·書斎', kind: 'wall', size: [0.5, 1.61, 0.03],
    desc: '多門이 ‘나’에게 준 북경에서 산 「八大山人の小品」(七) — 本筋과 무관한 장식, 노정객의 평정을 보여 주는 소품. 흰자위로 위를 노려보는 물고기 한 마리의 수묵 소품(八大山人 화풍, 낙관은 글자 없이), 표구 천과 검은 축(고증 추정). 床の間에 걸면 아래 끝이 높이 0.25m.',
    build: () => {
      const g = grp();
      g.add(B(0.42, 1.5, 0.006, 0x6a6048, 0, 1.0, 0.006, { mat: tmat('hyogu', 64, 128, (x, w, h) => { x.fillStyle = '#6a6048'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#8a7e5e', 1.5, 92, 0.2, 0.5); }) }));
      g.add(S(0.32, 0.6, fishTex(), 0, 1.05, 0.01));
      g.add(B(0.34, 0.02, 0.008, 0xb89a5a, 0, 0.73, 0.01)); g.add(B(0.34, 0.02, 0.008, 0xb89a5a, 0, 1.37, 0.01));
      g.add(C(0.012, 0.012, 0.5, K.lacq, 0, 0.255, 0.012, { rz: PI / 2 }));
      g.add(B(0.43, 0.015, 0.012, K.sugiD, 0, 1.745, 0.01));
      g.add(tube([[-0.1, 1.745, 0.01], [0, 1.85, 0.008], [0.1, 1.745, 0.01]], 0.002, 0x8a6a40));
      return g;
    },
  });
  const spineTex = (row) => tex('spines-' + row, 512, 166, (x, w, h) => {
    const rows = [
      [['암굴왕', '#5a2a24'], ['아아무정', '#2a3a4a'], ['철가면', '#3a3a2a'], ['루이코집', '#4a3020'], ['몽테크리스토', '#2a2a3a'], ['레미제라블', '#5a4a2a'], ['바람과함께사라지다', '#6a2a2a']],
      [['반다인', '#2c3a2c'], ['비숍살인사건', '#3a2c2c'], ['그린가살인사건', '#2a3a48'], ['크리스티', '#5a3a28'], ['탐정소설전집', '#3a3a40'], ['', '#4a4030']],
      [['CROFTS', '#3a2a20'], ['THE RED REDMAYNES', '#5a2420'], ['ZIGOMAR', '#2a2a2a'], ['R. A. FREEMAN', '#2a3a2a'], ['A. CHRISTIE', '#4a3020'], ['', '#3a3a3a']],
      [['일본외사', '#4a3a24'], ['대일본사', '#3a2a1e'], ['사기', '#2a2a2a'], ['자치통감', '#4a2a20'], ['십팔사략', '#3a3020'], ['', '#5a4a30']],
    ][row];
    let xx = 0; const r = rng(100 + row);
    rows.forEach(([t, c]) => {
      const bw = 50 + r() * 30; x.fillStyle = c; x.fillRect(xx, 0, bw, h); x.fillStyle = 'rgba(200,170,100,.75)'; x.fillRect(xx, 8, bw, 3); x.fillRect(xx, h - 11, bw, 3);
      if (t) {
        x.fillStyle = '#d8c08a';
        if (/^[A-Z]/.test(t)) {
          x.save(); x.translate(xx + bw / 2, h / 2); x.rotate(-PI / 2);
          x.font = `bold 11px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
          const parts=[];
          for(const word of t.split(' ')){
            const i=parts.length-1, together=parts[i]+' '+word;
            if(i<0 || x.measureText(together).width>h-22) parts.push(word);
            else parts[i]=together;
          }
          parts.forEach((part,i)=>x.fillText(part,0,(i-(parts.length-1)/2)*14));
          x.restore();
        } else {
          x.font = `bold 14px ${FM}`;
          vtext(x,t,xx+bw/2,h/2-(t.length-1)*7.5,14,{gap:15/14});
        }
      }
      xx += bw + 2;
    });
  });
  R('tamon-bookcase', {
    name: '다몬 서재의 유리문 서가', room: '6 母屋 玄関·表座敷·書斎', kind: 'floor', size: [1.2, 1.8, 0.4],
    desc: '역사서가 주인데 소설의 절반이 번역 탐정소설 — 涙香, ヴァン・ダイン, 「モンテクリスト」「レ・ミゼラブル」「風と共に去りぬ」, 쌓아 둔 원서 クロフツ·「赤毛のレドメン」·「ジゴマ」·フリイマン. 좋아하는 작가는 「アガサ・クリスチイ」(七). 欅 유리문 서가 4단(고증 추정). 책등은 원작의 저자·제목과 그 시대 실제 번역 제목(涙香의 巌窟王·噫無情 등)이고, 역사서 칸은 고증 추정.',
    build: () => {
      const g = grp(), km = woodMat('bookcase', '#80522f', 87);
      [-1, 1].forEach((s) => g.add(B(0.03, 1.8, 0.4, 0xffffff, s * 0.585, 0.9, 0, { mat: km })));
      g.add(B(1.2, 0.04, 0.42, 0xffffff, 0, 1.78, 0, { mat: km })); g.add(B(1.2, 0.08, 0.4, 0xffffff, 0, 0.04, 0, { mat: km }));
      g.add(B(1.14, 1.7, 0.01, K.walnutD, 0, 0.9, -0.195));
      for (let r = 0; r < 4; r++) {
        const y = 0.1 + r * 0.42;
        g.add(B(1.14, 0.02, 0.38, 0xffffff, 0, y, 0, { mat: km }));
        g.add(B(1.12, 0.3, 0.24, 0x3a2a20, 0, y + 0.16, -0.05));
        g.add(S(1.12, 0.3, spineTex(3 - r), 0, y + 0.16, 0.071));
      }
      [-0.29, 0.29].forEach((x) => { g.add(B(0.56, 1.66, 0.004, K.glass, x, 0.92, 0.19, { mat: gmat(K.glass, 0.18), ink: false })); [-0.27, 0.27].forEach((dx) => g.add(B(0.025, 1.66, 0.02, 0xffffff, x + dx, 0.92, 0.19, { mat: km }))); g.add(B(0.02, 0.04, 0.02, K.brass, x + (x < 0 ? 0.25 : -0.25), 0.95, 0.205, { t: 0.001 })); });
      return g;
    },
  });
  R('kinko', {
    name: '다몬의 금고', room: '6 母屋 玄関·表座敷·書斎', kind: 'floor', size: [0.6, 0.9, 0.58],
    desc: '「金庫」 — 洋館 열쇠의 셋째 묶음(五), 一馬가 상경 때마다 쥐고 나오는 「七八万円」 다발(一), 그리고 多門의 유언장(十六). 1930년대 국산 내화 금고: 짙은 녹흑색 철판에 금선, 다이얼과 열쇠 구멍 둘, 놋쇠 손잡이, 바퀴(고증 추정, 상표 없음). 상태: o.open 문을 열어 유언장 봉투·百円札 다발·열쇠 묶음이 보임.',
    build: (o = {}) => {
      const g = grp(), km = tmat('kinko', 128, 128, (x, w, h) => { x.fillStyle = '#23302a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(200,170,90,.8)'; x.lineWidth = 2; x.strokeRect(8, 8, w - 16, h - 16); x.strokeRect(14, 14, w - 28, h - 28); });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(C(0.025, 0.025, 0.03, K.ironD, sx * 0.25, 0.025, sz * 0.22, { rx: PI / 2, seg: 12 })));
      g.add(B(0.6, 0.85, 0.55, 0xffffff, 0, 0.475, 0, { mat: km }));
      const door = piv(g, -0.27, 0.475, 0.275);
      door.add(B(0.54, 0.74, 0.04, 0xffffff, 0.27, 0, 0.02, { mat: km }));
      door.add(C(0.05, 0.05, 0.02, K.nickel, 0.27, 0.1, 0.05, { rx: PI / 2, seg: 24 }));
      door.add(B(0.006, 0.02, 0.004, K.black, 0.27, 0.14, 0.061, { ink: false }));
      [-0.06, -0.16].forEach((y) => { door.add(B(0.03, 0.05, 0.006, K.brass, 0.27, y, 0.043, { t: 0.001 })); door.add(B(0.006, 0.018, 0.004, K.black, 0.27, y, 0.047, { ink: false })); });
      door.add(tube([[0.42, 0.05, 0.045], [0.45, 0.0, 0.07], [0.42, -0.05, 0.045]], 0.008, K.brass));
      door.add(B(0.12, 0.04, 0.004, K.brass, 0.27, 0.27, 0.043, { t: 0.001 }));
      if (o.open) {
        door.rotation.y = -1.7;
        g.add(B(0.52, 0.72, 0.46, 0x5a4a3a, 0, 0.475, 0.02, { mat: dmat(0x5a4a3a) })); g.add(B(0.5, 0.015, 0.44, K.walnut, 0, 0.55, 0.02));
        g.add(B(0.12, 0.01, 0.235, 0xe4dcc6, -0.1, 0.565, 0.04, { ry: 0.1 }));
        for (let i = 0; i < 4; i++) g.add(B(0.16, 0.03, 0.08, 0x8a7a8a, 0.12, 0.27 + i * 0.03, 0.02 + (i % 2) * 0.02, { t: 0.001 }));
        g.add(torus(0.03, 0.002, K.ironD, -0.12, 0.31, 0.05, { rx: PI / 2 }));
      }
      return g;
    },
  });
  const willTex = () => tex('will', 364, 514, (x, w, h) => {
    paperBG(x, w, h, '#ede4cc', 95, { age: 0.12, folds: [[0.5, 0, 0.5, 1]] });
    x.strokeStyle = 'rgba(120,100,70,.35)'; x.lineWidth = 1; for (let i = 1; i < 14; i++) { const xx = w * 0.06 + i * w * 0.88 / 14; x.beginPath(); x.moveTo(xx, h * 0.06); x.lineTo(xx, h * 0.94); x.stroke(); }
    const step = w * 0.88 / 14;
    for (let i = 0; i < 9; i++) scribble(x, w * 0.94 - step * (i + 0.5), h * 0.08, h * (0.6 + (i % 3) * 0.1), step * 0.6, 96 + i, 'rgba(20,18,16,.8)');
    x.fillStyle = 'rgba(20,18,16,.92)'; x.font = `bold 20px ${FB}`;
    vtext(x, '쇼와 22년 7월 24일', w * 0.94 - step * 10.5, h * 0.12, 20, { jit: 0.08, seed: 97 });
    x.font = `bold 30px ${FB}`; vtext(x, '우타가와 다몬', w * 0.94 - step * 12.3, h * 0.5, 30, { jit: 0.1, seed: 98 });
  });
  R('will-paper', {
    name: '다몬의 유언장(서명만 있는 것)', room: '6 母屋 玄関·表座敷·書斎', kind: 'hand', size: [0.3, 0.003, 0.27],
    desc: '금고에서 간단히 나온, 공식 유언이 아닌 서명뿐인 유언장 — 「昭和二十二年七月二十四日」, 살해 이틀 전(十六). 加代子가 유일한 딸임을 고백하고 유산을 一馬와 加代子가 반분, 그에 앞서 お由良와 片倉에게 각 20만 엔. 경찰의 관심을 유산 축으로 끄는 ‘가짜 동기’. 본문은 읽히지 않는 필적, 날짜와 서명 「歌川多門」만 읽힌다. 和紙 便箋과 무지 봉투(고증 추정).',
    build: () => {
      const g = grp(flat(0.182, 0.257, willTex(), -0.05, 0.001, 0, { rz: 0.04 }));
      g.add(B(0.1, 0.0015, 0.2, 0xe4dcc6, 0.1, 0.0008, 0.02, { ry: -0.15, t: 0.0005 }));
      return settle(g);
    },
  });
  R('diamond-pin', {
    name: '18캐럿 다이아 넥타이핀(상자)', room: '6 母屋 玄関·表座敷·書斎', kind: 'hand', size: [0.07, 0.05, 0.06],
    desc: '多門이 京子에게 준 파리의 「ネクタイピン」 — 18캐럿 다이아인데 아무도 믿지 않고 유리알로 여긴다(七). 작가 附記의 농담 소재(十). 本筋 무관 장식. 붉은 가죽 상자(뚜껑 열림), 흰 벨벳, 금 핀과 다이아(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.07, 0.022, 0.045, 0x7a2a26, 0, 0.011, 0.008));
      g.add(B(0.064, 0.004, 0.04, 0xeeeae0, 0, 0.022, 0.008, { ink: false }));
      const lid = piv(g, 0, 0.022, -0.0145, { rx: -1.6 }); lid.add(B(0.07, 0.012, 0.045, 0x7a2a26, 0, 0.006, 0.0225));
      g.add(C(0.0008, 0.0008, 0.055, K.gold, 0, 0.0255, 0.008, { rz: PI / 2, seg: 6, ink: false }));
      g.add(M(new THREE.OctahedronGeometry(0.0035), 0xf4f8ff, 0.026, 0.027, 0.008, { mat: T.mat(0xf4f8ff, { emissive: 0x404858 }), t: 0.0005 }));
      return settle(g);
    },
  });

  // ======================================================================
  // 7. 화장터 → 間道 → 三輪神社 뒤 (7/18 18:06~19:00)
  // ======================================================================
  R('pyre-stack', {
    name: '화장터의 장작더미', room: '7 화장터·間道·三輪神社', kind: 'floor', size: [2.0, 0.82, 1.2],
    desc: '마을엔 隠坊(화장 인부)는 있지만 화장장이 없어 들판에 장작을 쌓아 꼬박 하룻밤 태운다(八·九). 관은 만들지 않는다 — 우물 정자로 쌓은 쪼갠 장작 여덟 켜와 밑불용 짚(고증 추정). 상태: o.burnt 다 탄 뒤의 재와 숯 토막.',
    build: (o = {}) => {
      const g = grp(), r = rng(111);
      if (o.burnt) {
        g.add(lump(1.8, 0.25, 1.1, 0x5a5650, 0, 0.125, 0, 112, { amp: 0.3 }));
        for (let i = 0; i < 8; i++) g.add(C(0.04, 0.04, 0.4 + r() * 0.5, 0x1e1a16, (r() - 0.5) * 1.4, 0.2 + r() * 0.08, (r() - 0.5) * 0.8, { rz: PI / 2, ry: r() * 3 }));
        return settle(g);
      }
      for (let k = 0; k < 8; k++) {
        const along = k % 2 === 0, n = along ? 6 : 9;
        for (let i = 0; i < n; i++) {
          const L = along ? 2.0 : 1.2, off = -((n - 1) / 2) + i, c = r() < 0.5 ? 0x8a6a48 : 0x7a5a3a;
          if (along) g.add(C(0.05, 0.05, L, c, 0, 0.05 + k * 0.1, off * 0.19, { rz: PI / 2, seg: 7 }));
          else g.add(C(0.05, 0.05, L, c, off * 0.22, 0.05 + k * 0.1, 0, { rx: PI / 2, seg: 7 }));
        }
      }
      g.add(lump(0.6, 0.12, 0.5, 0xc3ad72, 0.75, 0.06, 0.45, 113, { amp: 0.5 }));
      return settle(g);
    },
  });
  R('onbo-hut', {
    name: '화장터지기의 밤샘 오두막', room: '7 화장터·間道·三輪神社', kind: 'floor', size: [2.6, 2.3, 2.2],
    desc: '화장터 장작더미 옆의 「隠坊の夜番小屋」(九) — 밤새 불을 지키는 인부의 오두막. 기둥 넷에 짚을 인 맞배지붕, 뒤와 옆은 거친 널과 거적, 앞은 트였고 안에 거적 바닥과 쇠 냄비(고증 추정).',
    build: () => {
      const g = grp(), sm = tmat('thatch', 128, 128, (x, w, h) => { x.fillStyle = '#9a8656'; x.fillRect(0, 0, w, h); const r = rng(114); x.lineWidth = 1; for (let i = 0; i < 220; i++) { x.strokeStyle = r() < 0.5 ? 'rgba(80,64,36,.6)' : 'rgba(200,180,120,.5)'; const xx = r() * w; x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx + (r() - 0.5) * 8, h); x.stroke(); } }), bm = boardMat('hut', '#6a5a46', 7, { weather: true });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(C(0.05, 0.06, 1.6, 0x6a5a46, sx * 1.1, 0.8, sz * 0.9, { seg: 8 })));
      g.add(B(2.2, 1.5, 0.03, 0xffffff, 0, 0.75, -0.9, { mat: bm }));
      [-1, 1].forEach((s) => g.add(B(0.03, 1.4, 1.8, 0xffffff, s * 1.1, 0.7, 0, { mat: bm })));
      [-1, 1].forEach((s) => g.add(B(2.6, 0.18, 1.35, 0xffffff, 0, 1.92, s * 0.55, { rx: s * 0.62, mat: sm })));
      g.add(C(0.04, 0.04, 2.6, 0x5a4a36, 0, 2.27, 0, { rz: PI / 2 }));
      g.add(B(1.6, 0.03, 1.2, 0xb8a070, 0, 0.015, -0.2));
      g.add(lathe([[0, 0], [0.12, 0], [0.15, 0.08], [0.15, 0.12]], K.ironD, 0.5, 0.03, 0.3, { mat: dmat(K.ironD), t: 0.002 }));
      return settle(g);
    },
  });
  function wheel(R0) {
    const w = grp();
    w.add(torus(R0, 0.03, 0x6a4a30, 0, 0, 0, { rs: 6, ts: 32 }));
    w.add(torus(R0 + 0.025, 0.012, K.ironD, 0, 0, 0, { rs: 6, ts: 32 }));
    w.add(C(0.08, 0.08, 0.16, 0x5a3e28, 0, 0, 0, { rx: PI / 2 }));
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; w.add(B(0.03, R0 - 0.08, 0.04, 0x7a5a3a, Math.sin(a) * (R0 / 2 + 0.04), Math.cos(a) * (R0 / 2 + 0.04), 0, { rz: -a })); }
    return w;
  }
  R('daihachi-guruma', {
    name: '짐수레(빈 수레)', room: '7 화장터·間道·三輪神社', kind: 'floor', size: [1.3, 1.0, 3.4],
    desc: '관을 싣고 화장터로 갔다가 빈 채로 돌아온 「大八車」(九). 지친 内海가 타고, 마을 젊은이 和三郎·清이 끌고 ピカ一가 뒤에서 밀어 맹렬한 속도로 앞서 사라졌다. 内海는 三輪山 갈림길 30間 위에서 내렸고, ピカ一는 골짜기를 다 오르기 전 4~5町만 밀고 그만두었다(十一) — 그 틈에 間道로 질주(二十六). 길이 8尺 짐칸, 지름 0.95m 나무바퀴 둘(쇠 테), 앞으로 뻗은 梶棒와 가로대, 받침목(고증 추정).',
    build: () => {
      const g = grp(), wm = woodMat('daihachi', '#8a6a48', 115);
      [-1, 1].forEach((s) => g.add(B(0.07, 0.07, 3.4, 0xffffff, s * 0.42, 0.62, -0.1, { mat: wm })));
      for (let i = 0; i < 9; i++) g.add(B(0.92, 0.03, 0.12, 0xffffff, 0, 0.67, -1.0 + i * 0.27, { mat: wm }));
      [-1.15, 0, 1.15].forEach((z) => g.add(B(0.9, 0.05, 0.06, K.sugiD, 0, 0.6, z)));
      g.add(B(0.98, 0.06, 0.06, 0xffffff, 0, 0.62, 1.6, { mat: wm }));
      g.add(C(0.025, 0.025, 1.3, K.ironD, 0, 0.475, 0.0, { rz: PI / 2 }));
      [-1, 1].forEach((s) => { const w = wheel(0.45); w.position.set(s * 0.58, 0.475, 0.0); w.rotation.y = PI / 2; g.add(w); });
      g.add(B(0.3, 0.6, 0.1, 0x6a5a46, 0, 0.3, 1.55));
      return settle(g);
    },
  });
  const forestFloorMat = () => tmat('forest-floor', 256, 256, (x, w, h) => { x.fillStyle = '#4e4232'; x.fillRect(0, 0, w, h); speck(x, w, h, 700, '#7a6040', 3, 121, 0.2, 0.6); speck(x, w, h, 300, '#3a4a28', 3, 122, 0.2, 0.5); speck(x, w, h, 120, '#9a7a4a', 5, 123, 0.2, 0.5); });
  R('kando-path', {
    name: '샛길(폭 한 자 소로와 개울 디딤돌)', room: '7 화장터·間道·三輪神社', kind: 'floor', size: [4.0, 0.6, 6.0],
    desc: '巨勢가 스톱워치로 찾은 지름길: 화장터~裏門 길 중간쯤 「谷川沿い」에서 「一尺」 남짓, 풀이 조금 낮게 밟힌 정도의 소로가 골짜기 바닥으로 내려가 돌을 디뎌 건너고 밀림 속으로 꺾여 三輪神社 옆으로 나온다(十二·二十). 鉱泉 쪽에서도 이 길로 滝壺에 갈 수 있다(二十七). 4×6m 구역: 폭 30cm로 눌린 풀 길, 폭 1.5m 개울과 디딤돌 넷, 양옆 풀숲(고증 추정). 길은 z 방향(앞뒤)으로 지나고 개울은 x 방향으로 흐른다.',
    build: () => {
      const g = grp(), fm = forestFloorMat(), r = rng(124);
      [-1, 1].forEach((s) => g.add(B(4.0, 0.15, 2.25, 0xffffff, 0, 0.075, s * 1.875, { mat: fm })));
      g.add(B(4.0, 0.04, 1.5, 0x4a4438, 0, 0.02, 0));
      g.add(B(4.0, 0.015, 1.5, K.water, 0, 0.06, 0, { mat: gmat(0x3a6a64, 0.7), ink: false }));
      [[0.05, -0.55], [-0.08, -0.18], [0.1, 0.2], [-0.02, 0.56]].forEach(([x, z], i) => g.add(lump(0.36, 0.16, 0.3, 0x6a675e, x, 0.08, z, 125 + i, { amp: 0.3 })));
      [-1, 1].forEach((s) => g.add(flat(0.32, 2.2, tex('trodden', 32, 128, (x, w, h) => { x.fillStyle = '#6a6040'; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#8a7a50', 2, 126, 0.3, 0.6); }), 0, 0.152, s * 1.86)));
      for (let i = 0; i < 26; i++) {
        const side = i % 2 ? 1 : -1, x = side * (0.3 + r() * 1.6), z = (r() < 0.5 ? -1 : 1) * (0.85 + r() * 2.0);
        g.add(lump(0.3 + r() * 0.3, 0.25 + r() * 0.3, 0.3 + r() * 0.2, r() < 0.5 ? K.sasa : 0x4e6a34, x, 0.15 + 0.15, z, 127 + i, { amp: 0.5 }));
      }
      return settle(g);
    },
  });
  R('miwa-shrine', {
    name: '미와 신사의 작은 사당', room: '7 화장터·間道·三輪神社', kind: 'floor', size: [1.0, 1.3, 0.85],
    desc: '「三輪山」의 인적 없는 산중, 나라조 이래의 氏神이라는데 남은 건 거목 밀림뿐이고 사당은 「玩具のように小さい」(四). 그 뒤 밀림이 千草 사건 현장이다(十一). 이끼 낀 2단 돌 기단 위의 板葺 지붕 작은 祠, 격자문, 낡은 注連縄과 紙垂(고증 추정).',
    build: () => {
      const g = grp(), wm = boardMat('hokora', '#6a5e50', 4, { weather: true });
      g.add(B(1.0, 0.25, 0.85, K.granite, 0, 0.125, 0)); g.add(B(0.78, 0.2, 0.65, K.graniteD, 0, 0.35, 0));
      g.add(lump(0.5, 0.06, 0.3, K.moss, -0.25, 0.26, 0.25, 131, { amp: 0.4 }));
      g.add(B(0.46, 0.42, 0.38, 0xffffff, 0, 0.66, 0, { mat: wm }));
      for (let i = 0; i < 5; i++) g.add(B(0.015, 0.36, 0.015, K.sugiD, -0.16 + i * 0.08, 0.66, 0.195));
      [-1, 1].forEach((s) => g.add(B(0.62, 0.025, 0.56, 0xffffff, s * 0.17, 0.98, 0, { rz: -s * 0.55, mat: boardMat('hokora-roof', '#4e463c', 6, { weather: true }) })));
      g.add(B(0.06, 0.05, 0.6, K.sugiD, 0, 1.13, 0));
      g.add(tube([[-0.3, 0.84, 0.2], [0, 0.8, 0.23], [0.3, 0.84, 0.2]], 0.012, 0xb8a878));
      [-0.15, 0.15].forEach((x) => g.add(B(0.03, 0.08, 0.003, 0xeeeae0, x, 0.76, 0.225, { ink: false })));
      return g;
    },
  });
  R('kumazasa-thicket', {
    name: '조릿대 덤불', room: '7 화장터·間道·三輪神社', kind: 'floor', size: [2.0, 0.9, 2.0],
    desc: '三輪神社 뒤 밀림은 「熊笹がはびこり、雑草が、蔓が、絡みもつれて」 어둡고 고요하다(十一). 짓밟힌 풀이 실제 살해 장소였다. 키 90cm 熊笹 덤불 2m 사방(고증 추정). 상태: o.trampled 가운데 한 줄이 짓밟혀 누움.',
    build: (o = {}) => {
      const g = grp(), r = rng(o.trampled ? 141 : 142);
      for (let i = 0; i < 34; i++) {
        const x = (r() - 0.5) * 1.8, z = (r() - 0.5) * 1.8, tr = o.trampled && Math.abs(x) < 0.35;
        const hh = tr ? 0.1 : 0.5 + r() * 0.35;
        g.add(lump(0.3 + r() * 0.15, hh, 0.22 + r() * 0.1, r() < 0.3 ? 0x4e6a34 : K.sasa, x, hh / 2, z, 143 + i, { amp: 0.45, ry: r() * 3 }));
      }
      return settle(g);
    },
  });
  R('big-tree-root', {
    name: '큰 나무 뿌리 그늘(빈자리)', room: '7 화장터·間道·三輪神社', kind: 'floor', size: [3.2, 2.6, 3.2],
    desc: '짓밟힌 풀에서 10걸음쯤 안쪽 「大きな木の根の陰」(十一). 시신은 만들지 않는다 — 뿌리 사이의 빈 그늘만. 판뿌리가 퍼진 너도밤나무 거목 밑동(줄기 높이 2.6m에서 자름), 이끼, 낙엽(고증 추정).',
    build: () => {
      const g = grp(), bm = tmat('buna-bark', 128, 256, (x, w, h) => { x.fillStyle = '#8f8f86'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#b8b8ae', 4, 151, 0.2, 0.5); speck(x, w, h, 200, '#5a6048', 5, 152, 0.15, 0.45); });
      g.add(lathe([[0, 0], [0.95, 0], [0.75, 0.3], [0.6, 0.8], [0.55, 2.6], [0, 2.6]], 0xffffff, 0, 0, 0, { mat: bm, seg: 18, t: 0.01 }));
      for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + 0.3; g.add(lump(1.0, 0.4, 0.35, 0x86867c, Math.cos(a) * 1.05, 0.15, Math.sin(a) * 1.05, 153 + i, { amp: 0.3, ry: -a, mat: bm })); }
      g.add(disc(0.45, 0x1e1a14, 0.9, 0.01, 0.9));
      g.add(lump(0.6, 0.05, 0.4, 0x6a5030, 1.2, 0.025, 1.1, 160, { amp: 0.5 }));
      return settle(g);
    },
  });
  R('rouge', {
    name: '떨어진 루주', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.08, 0.016, 0.03],
    desc: '神山이 땅에서 주운 「御婦人のルージュ」 — 그 앞이 짓밟힌 풀, 5~6걸음에 쏟아진 핸드백(十一). 범인이 핸드백을 뒤져 쪽지를 꺼낼 때 흘러 떨어졌다(二十六). 1940년대 놋쇠 립스틱 통(뚜껑 따로), 비스듬히 깎인 붉은 심(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.0075, 0.0075, 0.045, K.brass, -0.01, 0.0075, 0, { rz: PI / 2, seg: 14, t: 0.0008 }));
      g.add(C(0.0055, 0.0055, 0.015, 0xa82a2a, 0.02, 0.0075, 0, { rz: PI / 2, seg: 12, t: 0.0008 }));
      g.add(C(0.0082, 0.0082, 0.03, K.brassD, 0.02, 0.0082, 0.02, { rz: PI / 2 + 0.3, ry: 0.4, seg: 14, t: 0.0008 }));
      return settle(g);
    },
  });
  R('handbag-spilled', {
    name: '쏟아진 핸드백', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.55, 0.12, 0.4],
    desc: '「ハンドバッグ」가 버려져 내용물이 흩어져 있었다(十一) — 범인이 위조 밀회 쪽지를 되찾아 간 흔적. 쪽지는 끝내 나오지 않는다(十二). 1940년대 가죽 손잡이 핸드백(놋쇠 입틀), 분첩, 손수건, 빗, 동전 지갑(고증 추정). 상태: o.spilled=false 닫힌 채.',
    build: (o = {}) => {
      const g = grp(), lm = tmat('bag-leather', 64, 64, (x, w, h) => { x.fillStyle = '#4a2e24'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#2a1a14', 1.4, 161, 0.2, 0.5); });
      if (o.spilled === false) { g.add(lump(0.28, 0.2, 0.08, 0xffffff, 0, 0.1, 0, 162, { amp: 0.1, mat: lm })); g.add(torus(0.07, 0.006, 0x3a2418, 0, 0.24, 0, { arc: PI })); return settle(g); }
      g.add(lump(0.28, 0.08, 0.2, 0xffffff, -0.1, 0.04, -0.05, 163, { amp: 0.12, mat: lm, ry: 0.4 }));
      g.add(torus(0.12, 0.004, K.brass, -0.03, 0.06, 0.02, { rx: PI / 2 - 0.3, arc: PI }));
      g.add(C(0.034, 0.034, 0.01, K.brass, 0.15, 0.005, 0.08, { seg: 24 }));
      g.add(lump(0.14, 0.015, 0.12, 0xeeeae0, 0.08, 0.008, -0.12, 164, { amp: 0.4 }));
      g.add(B(0.09, 0.004, 0.03, 0x3a2a20, 0.2, 0.002, -0.05, { ry: 0.6 }));
      g.add(lump(0.06, 0.03, 0.05, 0x8a3a30, 0.22, 0.015, 0.14, 165, { amp: 0.2 }));
      return settle(g);
    },
  });
  R('furoshiki', {
    name: '짙은 남색 보자기', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.7, 0.006, 0.36],
    desc: '千草 자신의 소지품인 「濃紺のフロシキ」를 「三角巾型」으로 접어 이마에서 뒤로 돌려 묶게 했다 — 「カクレンボ」 핑계로 스스로 눈을 가리게 한 것(二十二·二十六). 사람에게 쓰인 모습은 만들지 않고, 증거품으로 삼각으로 접힌 천만 둔다. 짙은 남색 무명 보자기 70cm 사방(고증 추정). 상태: o.fold=\'flat\' 펼친 정사각형.',
    build: (o = {}) => {
      const g = grp(), fm = tmat('furoshiki', 128, 128, (x, w, h) => { x.fillStyle = '#1f2a44'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,140,170,.18)'; for (let i = 0; i < w; i += 3) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } });
      if (o.fold === 'flat') g.add(B(0.7, 0.003, 0.7, 0xffffff, 0, 0.0015, 0, { mat: fm, t: 0.001 }));
      else { g.add(ext(shape([[-0.35, 0], [0.35, 0], [0, 0.36]]), 0.004, 0xffffff, 0, 0.002, 0, { rx: -PI / 2, mat: fm, t: 0.001 })); g.add(ext(shape([[-0.33, 0], [0.33, 0], [0, 0.34]]), 0.002, 0xffffff, 0.0, 0.005, -0.005, { rx: -PI / 2, mat: fm, t: 0.0008 })); }
      return settle(g);
    },
  });
  R('koshihimo', {
    name: '허리끈(증거품)', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.22, 0.02, 0.16],
    desc: '「女の腰紐のようなもので締め殺されていた」(十一). 증거품으로 둥글게 감아 둔 분홍 무명 腰紐(폭 4cm, 고증 추정). 사람에게 쓰인 모습은 만들지 않는다.',
    build: () => {
      const g = grp(), pts = [];
      for (let i = 0; i <= 60; i++) { const a = i / 60 * PI * 4, rr = 0.06 + i * 0.0006; pts.push([Math.cos(a) * rr, 0.005 + i * 0.00015, Math.sin(a) * rr * 0.75]); }
      g.add(tube(pts, 0.006, 0xc4848a, { ts: 160, rs: 4 }));
      g.add(tube([[0.09, 0.005, 0], [0.12, 0.004, 0.04], [0.11, 0.003, 0.07]], 0.006, 0xc4848a, { rs: 4 }));
      return settle(g);
    },
  });
  const swDialTex = () => tex('stopwatch-dial', 128, 128, (x, w, h) => {
    x.fillStyle = '#f0ece0'; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 2, 0, 7); x.fill();
    x.strokeStyle = '#1e1a16'; for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, r0 = i % 5 ? 54 : 48; x.lineWidth = i % 5 ? 1 : 2; x.beginPath(); x.moveTo(w / 2 + Math.sin(a) * r0, h / 2 - Math.cos(a) * r0); x.lineTo(w / 2 + Math.sin(a) * 60, h / 2 - Math.cos(a) * 60); x.stroke(); }
    x.fillStyle = '#1e1a16'; x.font = `bold 11px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle'; [60, 15, 30, 45].forEach((n, i) => x.fillText(String(n), w / 2 + Math.sin(i * PI / 2) * 38, h / 2 - Math.cos(i * PI / 2) * 38));
    x.strokeStyle = '#1e1a16'; x.lineWidth = 1; x.beginPath(); x.arc(w / 2, h / 2 + 20, 12, 0, 7); x.stroke();
  });
  R('stopwatch', {
    name: '고세의 스톱워치', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.052, 0.012, 0.068],
    desc: '巨勢는 「ストップウォッチ」를 들고 닷새 동안 화장터~裏門 길을 오가며 보통 걸음 40~45분을 재다가 間道를 찾았다(十二). 1940년대 니켈 케이스 회중형 스톱워치: 60초 눈금, 30분 작은 판, 용두와 고리(고증 추정, 상표 없음).',
    build: () => {
      const g = grp();
      g.add(C(0.025, 0.025, 0.011, K.nickel, 0, 0.0055, 0, { seg: 28, t: 0.001 }));
      g.add(M(new THREE.CircleGeometry(0.022, 28), 0xffffff, 0, 0.0112, 0, { rx: -PI / 2, mat: T.mat(0xffffff, { map: swDialTex() }), ink: false }));
      g.add(B(0.0015, 0.0006, 0.019, K.black, 0, 0.0118, -0.008, { ink: false }));
      g.add(C(0.0035, 0.0035, 0.006, K.nickel, 0, 0.0055, -0.028, { rx: PI / 2, seg: 10, t: 0.0008 }));
      g.add(torus(0.0075, 0.0012, K.nickel, 0, 0.0055, -0.0365, { rx: PI / 2 }));
      return settle(g);
    },
  });
  const movadoDial = () => tex('movado-dial', 64, 80, (x, w, h) => { x.fillStyle = '#e8e2d0'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2420'; x.font = `bold 8px ${FS}`; x.textAlign = 'center'; x.fillText('MOVADO', w / 2, 22); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; x.fillRect(w / 2 + Math.sin(a) * 24 - 1, h / 2 - Math.cos(a) * 30 - 1.5, 2, 3); } });
  R('movado-watch', {
    name: '가미야마의 Movado 손목시계', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.23, 0.012, 0.034],
    desc: '神山東洋의 「一秒の十分の一と狂いのない」 「モバード」 — 화장터 출발 6시 6분(一馬 시계는 6시 9분), 고함이 끝난 0시 18분, 加代子 「八時十四分」의 시각 기준(十一·十四). 「十万円なら、売ってもいい」. 1940년대 스위스 Movado 사각 스틸 케이스, 크림 문자판, 가죽 줄(고증 추정). 상태: o.h·o.m 바늘(기본 6:06).',
    build: (o = {}) => {
      const g = grp(), h = o.h != null ? o.h : 6, m = o.m != null ? o.m : 6;
      [-1, 1].forEach((s) => g.add(B(0.095, 0.003, 0.018, 0x2a1e18, s * 0.07, 0.0015, 0)));
      g.add(B(0.028, 0.008, 0.034, K.nickel, 0, 0.006, 0, { t: 0.001 }));
      g.add(flat(0.022, 0.028, movadoDial(), 0, 0.0102, 0));
      const ha = -((h % 12) + m / 60) / 12 * PI * 2, ma = -m / 60 * PI * 2;
      g.add(B(0.0016, 0.0006, 0.007, K.black, Math.sin(-ha) * 0.0035, 0.0108, -Math.cos(-ha) * 0.0035, { ry: ha, ink: false }));
      g.add(B(0.0012, 0.0006, 0.011, K.black, Math.sin(-ma) * 0.0055, 0.0112, -Math.cos(-ma) * 0.0055, { ry: ma, ink: false }));
      g.add(B(0.024, 0.0012, 0.03, K.glass, 0, 0.0114, 0, { mat: gmat(0xffffff, 0.2), ink: false }));
      return settle(g);
    },
  });
  const noteTex = () => tex('rendezvous', 182, 257, (x, w, h) => {
    yosenBase(x, w, h, 171);
    x.fillStyle = 'rgba(24,24,40,.9)';
    const step = w * 0.88 / 20, lines = ['오늘 6시 반부터', '7시쯤', '미와 신사 뒤'];
    lines.forEach((s, i) => { x.font = `bold 15px ${FB}`; vtext(x, s, w * 0.94 - step * (8.5 + i * 2.4), h * 0.12, 15, { jit: 0.1, seed: 172 + i }); });
  });
  R('rendezvous-note', {
    name: '우쓰미 명의의 밀회 쪽지(접힌 것)', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.13, 0.004, 0.18],
    desc: '諸井가 본 쪽지: 千草가 6시경 「ヒラヒラふり廻して」 보여 주고 裏門으로 나갔다(十·十一). あやか가 「内海さんからことづかった」며 건넨 위조품이고, 범인이 千草의 핸드백에서 되찾아 가 끝내 나오지 않는다(十二·二十六). 첫 줄에는 멸칭이 있어 접어서 가렸다 — 보이는 것은 시간과 장소 줄 「本日、六時半より七時ごろ、三輪神社裏。」뿐. 歌川家 用箋을 반으로 접은 것(종이는 고증 추정). 재연·회상용.',
    build: () => {
      const g = grp(flat(0.13, 0.18, noteTex(), 0, 0.001, 0));
      g.add(B(0.052, 0.0012, 0.18, 0xe4dcc6, 0.039, 0.0025, 0, { t: 0.0005 }));
      return settle(g);
    },
  });
  R('utsumi-stick', {
    name: '우쓰미의 지팡이', room: '7 화장터·間道·三輪神社', kind: 'hand', size: [0.92, 0.05, 0.08],
    desc: '화장터로 갈 때 内海는 「森の妖婆の杖みたいなもの」를 짚었다(九) — 千草는 「カジモドさん」이라 놀린다. 옹이투성이 산 나무 지팡이(길이 92cm, 손잡이 혹, 고증 추정).',
    build: () => {
      const g = grp(), r = rng(181), pts = [];
      for (let i = 0; i <= 10; i++) pts.push([-0.44 + i * 0.088, 0.018 + (r() - 0.5) * 0.008, (r() - 0.5) * 0.02 + (i > 8 ? 0.02 : 0)]);
      g.add(tube(pts, 0.014, 0x5a4a34, { ts: 40 }));
      g.add(lump(0.06, 0.05, 0.06, 0x4a3a28, 0.45, 0.025, 0.03, 182, { amp: 0.4 }));
      [0.2, 0.5, 0.7].forEach((f, i) => g.add(lump(0.025, 0.03, 0.025, 0x4a3a28, -0.44 + f * 0.88, 0.02, 0.0, 183 + i, { amp: 0.4 })));
      return settle(g);
    },
  });

  // ======================================================================
  // 8. 洋館 1층 안쪽: 内海의 방·1층 변소·욕실·日本間
  // ======================================================================
  R('kesho-dai', {
    name: '우쓰미 방의 화장대', room: '8 洋館 1층 안쪽', kind: 'floor', size: [0.92, 1.81, 0.49],
    desc: '内海를 난자한 단도는 씻겨서 「化粧台」 위에 놓여 있었다 — 범인은 손도 씻었다(十一). 다음 날 아침 あやか가 ‘발견’해 지문이 남아도 핑계가 서게 했다(二十四). 1930년대 양관 객실의 호두나무 경대: 서랍 둘 달린 낮은 장, 위쪽 끝이 둥근 거울과 지지대(고증 추정). 상태: o.dagger 위에 씻긴 단도, o.wet 상판에 물 자국.',
    build: (o = {}) => {
      const g = grp(), wm = woodMat('kesho', '#4f3826', 191);
      g.add(B(0.9, 0.7, 0.45, 0xffffff, 0, 0.37, 0, { mat: wm }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, 0.04, 0.05, K.walnutD, sx * 0.4, 0.01, sz * 0.18)));
      g.add(B(0.92, 0.03, 0.47, K.walnutD, 0, 0.735, 0));
      [-0.22, 0.22].forEach((x) => { g.add(B(0.4, 0.28, 0.015, K.walnutD, x, 0.5, 0.2325)); g.add(B(0.06, 0.012, 0.02, K.brass, x, 0.52, 0.245, { t: 0.001 })); });
      g.add(B(0.86, 0.26, 0.015, K.walnutD, 0, 0.18, 0.2325));
      [-1, 1].forEach((s) => g.add(B(0.04, 0.86, 0.04, 0xffffff, s * 0.34, 1.18, -0.17, { mat: wm })));
      g.add(B(0.6, 0.78, 0.02, 0xffffff, 0, 1.17, -0.17, { mat: wm }));
      g.add(B(0.54, 0.7, 0.005, 0xb8c4c8, 0, 1.16, -0.157, { mat: T.mat(0xb8c4c8, { emissive: 0x1a2024 }), ink: false }));
      g.add(C(0.3, 0.3, 0.02, 0xffffff, 0, 1.5, -0.17, { rx: PI / 2, mat: wm, seg: 24 }));
      if (o.wet) g.add(lump(0.16, 0.002, 0.06, 0x9ab0b8, 0.05, 0.751, 0.08, 192, { amp: 0.5, mat: gmat(0x9ab0b8, 0.5), ink: false }));
      if (o.dagger) { const d = G.PropLib.build(ID + ':dagger', { wet: true }); d.position.set(0.05, 0.75, 0.08); d.rotation.y = 0.2; g.add(d); }
      return at(g, 0.05, 0.75, 0.08);
    },
  });
  R('kiken-book', {
    name: '엎어 둔 『위험한 관계』', room: '8 洋館 1층 안쪽', kind: 'hand', size: [0.27, 0.04, 0.19],
    desc: '内海는 침대에서 ラクロ 「危険な関係」를 읽다가 책을 엎어 두고 내려와 살해되었다(十一) — 범인을 방에 들였거나 변소에서 돌아온 직후, 「たぶん顔見知りの仲」. 1930~40년대 국판 번역서(크림색 표지, 책등 제목), 펼쳐 엎은 모양(고증 추정).',
    build: () => {
      const g = grp(), cm = tmat('kiken-cover', 128, 96, (x, w, h) => { x.fillStyle = '#d6cdb2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a3a30'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); speck(x, w, h, 60, '#8a7a5a', 2, 193, 0.05, 0.2); });
      [-1, 1].forEach((s) => g.add(B(0.135, 0.003, 0.19, 0xffffff, s * 0.068, 0.018, 0, { rz: s * 0.18, mat: cm, t: 0.001 })));
      [-1, 1].forEach((s) => g.add(B(0.128, 0.012, 0.182, 0xf0ead8, s * 0.066, 0.01, 0, { rz: s * 0.18, t: 0.001 })));
      g.add(B(0.012, 0.016, 0.19, 0xffffff, 0, 0.032, 0, { mat: tmat('kiken-spine', 16, 128, (x, w, h) => { x.fillStyle = '#7a3a30'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8dcc0'; x.font = `bold 11px ${FM}`; vtext(x, '위험한 관계', w / 2, 14, 11, { gap: 1.0 }); }), t: 0.001 }));
      return settle(g);
    },
  });
  function slipper(c, o = {}) {
    const s = grp(), sole = shape([[-0.045, -0.12], [0.045, -0.12], [0.05, 0.05], [0.035, 0.12], [-0.035, 0.12], [-0.05, 0.05]]);
    s.add(ext(sole, 0.016, o.sole || 0x3a2a20, 0, 0.008, 0, { rx: -PI / 2, t: 0.0015 }));
    s.add(lump(0.1, 0.045, 0.11, c, 0, 0.035, -0.06, o.seed || 201, { amp: 0.12, mat: o.mat }));
    return s;
  }
  R('benjo-slippers', {
    name: '1층 변소의 슬리퍼(벗어 둔 것)', room: '8 洋館 1층 안쪽', kind: 'hand', size: [0.22, 0.06, 0.25],
    desc: '内海 방 문 옆에 범인이 벗어 둔 슬리퍼 = 「内海の寝室の隣りの便所のスリッパ」(十一). あやか는 변소 슬리퍼를 신고 와서 벗어 두었다(二十四). 1930년대 양관 변소용 갈색 가죽 슬리퍼 한 켤레를 가지런히(고증 추정).',
    build: () => {
      const g = grp();
      [-0.055, 0.055].forEach((x, i) => { const s = slipper(0x6a4a30, { seed: 202 + i }); s.position.x = x; g.add(s); });
      return settle(g);
    },
  });
  R('room-slippers', {
    name: '우쓰미의 실내 슬리퍼', room: '8 洋館 1층 안쪽', kind: 'hand', size: [0.22, 0.06, 0.25],
    desc: '内海의 슬리퍼는 발에서 「二尺」 떨어져 있었다(十一) — 시신은 만들지 않고 흩어진 슬리퍼만. 회청색 펠트 실내화(고증 추정). 상태: o.scattered 한 짝이 60cm 떨어져 뒤집힘.',
    build: (o = {}) => {
      const g = grp(), a = slipper(0x4a5a6a, { seed: 204 }), b = slipper(0x4a5a6a, { seed: 205 });
      a.position.x = -0.055; g.add(a);
      if (o.scattered) { b.position.set(0.55, 0.024, 0.25); b.rotation.set(PI, 1.1, 0); } else b.position.x = 0.055;
      g.add(b);
      return settle(g);
    },
  });
  R('pantoufle', {
    name: '아야카의 방울 달린 실내화', room: '8 洋館 1층 안쪽', kind: 'hand', size: [0.23, 0.09, 0.26],
    desc: 'あやか는 「このパントウッフル」 같은 장난감 같은 화려한 실내화를 좋아해 비슷한 게 일곱 켤레 더 있지만 「鈴のついてるのは、これだけ」(五). 방울 하나가 빠진 걸 그날 아침 신을 때 알았다고 한다. 그 밤 복도엔 방울 소리(五). 분홍 공단, 솜털 방울 장식, 발등의 놋쇠 방울 넷(고증 추정). 상태: o.bellMissing 방울 하나가 빠짐(王仁 사건 뒤).',
    build: (o = {}) => {
      const g = grp(), sm = tmat('satin', 64, 64, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e2a8b4'); gr.addColorStop(0.5, '#f4ccd4'); gr.addColorStop(1, '#d898a6'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
      [-0.058, 0.058].forEach((x, i) => {
        const s = slipper(0xffffff, { mat: sm, sole: 0xc8a676, seed: 206 + i }); s.position.x = x; g.add(s);
        g.add(BL(0.022, 0xf8f0f2, x, 0.065, -0.075, { mat: T.mat(0xf8f0f2), t: 0.001 }));
        [-0.018, 0.018].forEach((dx, k) => { if (!(o.bellMissing && i === 1 && k === 1)) { const b = catBell(); b.position.set(x + dx, 0.055, -0.04); g.add(b); } });
      });
      return settle(g);
    },
  });
  R('toilet-wa', {
    name: '1층 변소 칸(쪼그려 앉는 수세식 변기)', room: '8 洋館 1층 안쪽', kind: 'floor', size: [0.9, 2.1, 1.4],
    desc: '内海 방 바로 옆의 1층 변소(五·十一). 1932년 무렵 부잣집 양관답게 흰 도기 和式 便器와 높은 물탱크(ハイタンク)·당김 사슬의 수세식으로 정했다 — 뒷산 샘물이 늘 흐르는 집이다(고증 추정). 한 단 높인 타일 바닥. 앞(+z)이 칸 출입구.',
    build: () => {
      const g = grp(), tl = kTileMat();
      g.add(B(0.9, 0.12, 1.4, 0xffffff, 0, 0.06, 0, { mat: tl }));
      const bowl = lathe([[0, 0], [0.13, 0], [0.15, 0.05], [0.16, 0.06]], K.porcelain, 0, 0.065, -0.05, { mat: dmat(K.porcelain), t: 0.0015 }); bowl.scale.set(1, 1, 1.7); g.add(bowl);
      g.add(lathe([[0.15, 0], [0.16, 0.02], [0.12, 0.12], [0.02, 0.16]], K.porcelain, 0, 0.12, -0.33, { mat: dmat(K.porcelain), t: 0.0015, phi0: -PI / 2, phiL: PI }));
      g.add(B(0.45, 0.25, 0.2, 0xe6e2d6, 0, 1.95, -0.6));
      [-1, 1].forEach((s) => g.add(B(0.03, 0.12, 0.12, K.iron, s * 0.18, 1.78, -0.64)));
      g.add(C(0.016, 0.016, 1.65, K.nickel, 0.1, 1.0, -0.62));
      g.add(tube([[0.1, 0.2, -0.62], [0.08, 0.13, -0.45]], 0.016, K.nickel));
      g.add(C(0.002, 0.002, 0.5, K.nickel, -0.18, 1.6, -0.52, { seg: 5, ink: false }));
      g.add(C(0.012, 0.012, 0.06, K.porcelain, -0.18, 1.33, -0.52, { seg: 10 }));
      return g;
    },
  });
  R('bath-tub', {
    name: '양관 욕실의 타일 욕조', room: '8 洋館 1층 안쪽', kind: 'floor', size: [1.6, 0.66, 1.3],
    desc: '도착 날 ‘나’는 먼저 목욕부터 했다(二). 원작에 욕실의 생김새는 없다 — 1930년대 양관의 연청색 모자이크 타일 욕조(깊은 일본식, 1.2×0.8m), 바깥 장작 風呂釜로 데우는 순환 구멍 둘, 杉 風呂蓋 세 장, 씻는 자리의 나무 의자와 手桶(고증 추정). 연료가 귀해 물을 아껴 데운다. 상태: o.lid=false 뚜껑 없이(김), o.water=false 빈 욕조.',
    build: (o = {}) => {
      const g = grp(), mt = tmat('mosaic', 128, 128, (x, w, h) => { const r = rng(211); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const v = r(); x.fillStyle = v < 0.5 ? '#9ec4c0' : v < 0.8 ? '#b4d4cc' : '#e0e8e0'; x.fillRect(i * 8 + 0.5, j * 8 + 0.5, 7, 7); } x.fillStyle = 'rgba(80,90,90,.4)'; });
      g.add(B(1.6, 0.03, 1.3, 0xffffff, 0, 0.015, 0, { mat: mt }));
      const tx = -0.2, tz = -0.25;
      [[0, -0.37, 1.2, 0.06], [0, 0.37, 1.2, 0.06]].forEach(([x, z, w, d]) => g.add(B(w, 0.6, d, 0xffffff, tx + x, 0.33, tz + z, { mat: mt })));
      [-0.57, 0.57].forEach((x) => g.add(B(0.06, 0.6, 0.68, 0xffffff, tx + x, 0.33, tz, { mat: mt })));
      g.add(B(1.08, 0.02, 0.68, 0x6a8a8a, tx, 0.06, tz));
      if (o.water !== false) g.add(B(1.08, 0.01, 0.68, 0x6a9a9a, tx, 0.5, tz, { mat: gmat(0x8ab4b4, 0.55), ink: false }));
      [-0.12, 0.12].forEach((dz) => g.add(C(0.035, 0.035, 0.01, K.brassD, tx - 0.535, 0.3, tz + dz, { rz: PI / 2, seg: 16, t: 0.001 })));
      if (o.lid !== false) for (let i = 0; i < 3; i++) g.add(B(0.4, 0.025, 0.8, 0xffffff, tx - 0.4 + i * 0.41, 0.645, tz, { mat: woodMat('furobuta', '#c8a676', 212) }));
      g.add(B(0.3, 0.2, 0.2, 0xffffff, 0.55, 0.13, 0.4, { mat: woodMat('furoisu', '#c8a676', 213) }));
      g.add(lathe([[0, 0], [0.12, 0], [0.13, 0.16]], 0xc8a676, 0.2, 0.03, 0.42, { mat: dmat(0xc8a676), t: 0.0015 }));
      g.add(torus(0.13, 0.006, 0x3a3a3a, 0.2, 0.18, 0.42, { rx: PI / 2 }));
      return g;
    },
  });
  // ======================================================================
  // 9. 정원의 밤 — 釣殿·夢殿·アズマヤ·松·燈籠·폭포, 裏庭·酒倉
  // ======================================================================
  const graniteMat = () => tmat('granite', 128, 128, (x, w, h) => { x.fillStyle = '#9d978c'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#5e5a52', 1.2, 61, 0.1, 0.4); speck(x, w, h, 200, '#d6d2c8', 1, 62, 0.1, 0.4); speck(x, w, h, 40, '#55603d', 6, 63, 0.15, 0.4); });
  const rockMat = () => tmat('rock', 128, 128, (x, w, h) => { x.fillStyle = '#5e5a50'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#3a3830', 2, 221, 0.2, 0.5); speck(x, w, h, 200, '#8a867a', 1.6, 222, 0.15, 0.4); speck(x, w, h, 60, '#4a5a34', 6, 223, 0.2, 0.5); });
  const waterMat = () => MC.water || (MC.water = T.mat(0x2f5a55, { transparent: true, opacity: 0.85 }));
  const fallMat = () => MC.fall || (MC.fall = T.mat(0xdfe8e6, { transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, map: tex('fall', 64, 256, (x, w, h) => { x.fillStyle = '#c8d4d4'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 3) { x.fillStyle = `rgba(255,255,255,${0.3 + ((i * 7) % 5) * 0.12})`; x.fillRect(i, 0, 2, h); } }) }));
  R('ishi-doro', {
    name: '정원의 석등', room: '9 정원·酒倉', kind: 'floor', size: [0.75, 1.8, 0.75],
    desc: '밤 정원에 불이 켜진 곳은 「アズマヤに一ヶ所、そのほか燈籠に二ヶ所」(十五) — 그 빛과 어둠의 경계에서 あやか가 말한 ‘인영’이 사라졌다. 화강암 春日形 石燈籠(높이 1.8m): 육각 기초·기둥·中台·火袋·笠·宝珠, 火袋 안에 종이 바른 나무 창(고증 추정). 상태: o.lit 불을 켬.',
    build: (o = {}) => {
      const g = grp(), gm = graniteMat();
      g.add(C(0.34, 0.37, 0.18, 0xffffff, 0, 0.09, 0, { seg: 6, mat: gm }));
      g.add(C(0.1, 0.12, 0.62, 0xffffff, 0, 0.49, 0, { seg: 12, mat: gm }));
      g.add(C(0.27, 0.16, 0.16, 0xffffff, 0, 0.88, 0, { seg: 6, mat: gm }));
      g.add(C(0.19, 0.19, 0.32, 0xffffff, 0, 1.12, 0, { seg: 6, mat: gm }));
      [0, 2, 4].forEach((i) => { const a = i / 6 * PI * 2 + PI / 6; g.add(B(0.14, 0.18, 0.02, 0xffffff, Math.sin(a) * 0.165, 1.13, Math.cos(a) * 0.165, { ry: a, mat: o.lit ? lmat(0xf2c27a) : T.mat(0x2a2620), ink: false })); });
      g.add(C(0.06, 0.37, 0.2, 0xffffff, 0, 1.38, 0, { seg: 6, mat: gm }));
      g.add(C(0.07, 0.07, 0.08, 0xffffff, 0, 1.52, 0, { seg: 12, mat: gm }));
      g.add(lathe([[0, 0], [0.07, 0.02], [0.08, 0.1], [0.04, 0.2], [0, 0.24]], 0xffffff, 0, 1.56, 0, { mat: gm, t: 0.004 }));
      g.add(lump(0.3, 0.06, 0.2, K.moss, 0.12, 1.42, 0.1, 224, { amp: 0.4 }));
      if (o.lit) g.add(glowBall(0.06, K.flame, 0, 1.12, 0));
      return g;
    },
  });
  R('azumaya', {
    name: '비탈 위의 정자', room: '9 정원·酒倉', kind: 'floor', size: [3.4, 3.2, 3.4],
    desc: '정원 비탈 위의 「アズマヤ」 — 밤에 불이 하나 켜진다(八·十五). ‘나’는 夢殿을 지나 이쪽으로 가려다 「滝壺の上」에 섰다. 2.7m 사방 네 기둥의 杉皮葺 모임지붕 정자, 두 변의 걸상, 처마에 건 吊り灯籠(고증 추정). 상태: o.lit 등을 켬.',
    build: (o = {}) => {
      const g = grp(), pm = woodMat('azumaya', '#7a5a3a', 225), roof = tmat('sugikawa', 128, 128, (x, w, h) => { x.fillStyle = '#5a4634'; x.fillRect(0, 0, w, h); const r = rng(226); for (let i = 0; i < 160; i++) { x.strokeStyle = r() < 0.5 ? 'rgba(40,30,20,.6)' : 'rgba(140,110,80,.4)'; const y = r() * h; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + (r() - 0.5) * 6); x.stroke(); } });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(C(0.07, 0.08, 2.3, 0xffffff, sx * 1.3, 1.15, sz * 1.3, { seg: 10, mat: pm })));
      g.add(B(2.7, 0.08, 2.7, K.sugiD, 0, 2.3, 0));
      g.add(M(new THREE.ConeGeometry(2.4, 0.85, 4, 1), 0xffffff, 0, 2.77, 0, { ry: PI / 4, mat: roof }));
      g.add(lathe([[0, 0], [0.09, 0], [0.06, 0.12], [0, 0.16]], K.copper, 0, 3.12, 0, { t: 0.003 }));
      [[0, -1.15, 2.4, 0.4], [-1.15, 0, 0.4, 2.4]].forEach(([x, z, w, d]) => { g.add(B(w, 0.05, d, 0xffffff, x, 0.45, z, { mat: pm })); g.add(B(Math.min(w, d) * 0.5, 0.43, Math.min(w, d) * 0.5, K.sugiD, x, 0.215, z)); });
      g.add(C(0.006, 0.006, 0.35, K.black, 0.9, 2.08, 0.9, { seg: 5, ink: false }));
      g.add(B(0.18, 0.26, 0.18, 0xffffff, 0.9, 1.78, 0.9, { mat: o.lit ? lmat(0xf2c27a) : T.mat(0xe0d6bc) }));
      [-1, 1].forEach((s) => g.add(B(0.22, 0.03, 0.22, K.lacq, 0.9, 1.78 + s * 0.14, 0.9)));
      if (o.lit) g.add(glowBall(0.05, K.flame, 0.9, 1.78, 0.9));
      return settle(g);
    },
  });
  R('tsuridono', {
    name: '연못가의 연못 정자(다실)', room: '9 정원·酒倉', kind: 'floor', size: [6.4, 4.0, 4.6],
    desc: '池 가의 「釣殿」 — 大和의 어느 堂을 본뜬 茶室로 안에 다다미방 하나와 중국풍 탁자·의자 방 하나(八). 海老塚가 거의 매일 밤 묵고, 千草가 밤마다 찾아가며, 下枝 습격 현장이기도 하다(八·十九). 원작엔 생김새가 없다 — 물 위로 내민 한 단 높은 마루, 서쪽 4畳半 다다미방과 동쪽 마루방, 앞(+z, 연못 쪽)의 障子와 툇마루, 杮葺 지붕(고증 추정). 상태: o.lit 안에 불(障子가 밝음).',
    build: (o = {}) => {
      const g = grp(), pm = woodMat('tsuri', '#7a5a3a', 227), W = 5.46, D = 3.64, fy = 0.5;
      [-W / 2, -W / 6, W / 6, W / 2].forEach((x) => [-D / 2, D / 2 + 0.7].forEach((z) => g.add(C(0.07, 0.07, z > 0 ? fy : 2.7, 0xffffff, x, (z > 0 ? fy : 2.7) / 2, z, { seg: 10, mat: pm }))));
      g.add(B(W, 0.08, D, 0xffffff, 0, fy, 0, { mat: boardMat('tsuri-floor', '#9a7a52', 8, { horiz: true }) }));
      g.add(B(W, 0.05, 0.7, 0xffffff, 0, fy - 0.02, D / 2 + 0.35, { mat: boardMat('tsuri-en', '#8a6a46', 10, { horiz: true }) }));
      g.add(flat(2.66, 2.66, tatamiMat(false), -W / 4 - 0.02, fy + 0.045, 0));
      g.add(B(W, 2.15, 0.06, 0xffffff, 0, fy + 1.12, -D / 2, { mat: plasterMat('tsuri-wall', '#b39874', 228) }));
      g.add(M(new THREE.CircleGeometry(0.35, 20), 0xffffff, -W / 4, fy + 1.3, -D / 2 + 0.035, { mat: o.lit ? lmat(0xf4d49a) : T.mat(0xd8cca8), ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.06, 2.15, D, 0xffffff, s * W / 2, fy + 1.12, 0, { mat: plasterMat('tsuri-wall', '#b39874', 228) })));
      g.add(B(0.05, 2.15, D, 0xffffff, 0, fy + 1.12, 0, { mat: fusumaMatT() }));
      for (let i = 0; i < 6; i++) g.add(B(W / 6 - 0.02, 1.75, 0.03, 0xffffff, -W / 2 + W / 12 + i * W / 6, fy + 0.95, D / 2, { mat: o.lit ? MC.shojiLit || (MC.shojiLit = new THREE.MeshBasicMaterial({ map: shojiTex() })) : T.mat(0xffffff, { map: shojiTex() }) }));
      g.add(B(W, 0.06, 0.1, K.sugiD, 0, fy + 1.85, D / 2)); g.add(B(W, 0.35, 0.04, 0xffffff, 0, fy + 2.05, D / 2, { mat: plasterMat('tsuri-wall', '#b39874', 228) }));
      const rm = tmat('kokera', 128, 128, (x, w, h) => { x.fillStyle = '#6a6056'; x.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { x.fillStyle = y % 16 ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.06)'; x.fillRect(0, y, w, 3); } speck(x, w, h, 80, '#4a5a34', 3, 229, 0.1, 0.3); });
      [-1, 1].forEach((s) => g.add(B(W + 1.0, 0.1, 2.75, 0xffffff, 0, fy + 2.75, s * 1.18 + 0.25, { rx: s * 0.5, mat: rm })));
      g.add(B(W + 1.0, 0.16, 0.2, K.kawaraD, 0, fy + 3.36, 0.25));
      return settle(g);
    },
  });
  const shojiTex = () => tex('shoji', 64, 128, (x, w, h) => { x.fillStyle = '#ebe5d2'; x.fillRect(0, 0, w, h); x.fillStyle = '#b89a6c'; for (let i = 1; i < 3; i++) x.fillRect(i * w / 3 - 1, 0, 2, h); for (let i = 1; i < 8; i++) x.fillRect(0, i * h / 8 - 1, w, 2); });
  const fusumaMatT = () => tmat('fusuma', 128, 256, (x, W, H) => { x.fillStyle = '#cbbd98'; x.fillRect(0, 0, W, H); const r = rng(53); x.strokeStyle = 'rgba(150,130,90,.35)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { const cx = r() * W, cy = r() * H; x.beginPath(); x.arc(cx, cy, 10, PI, 0); x.arc(cx + 18, cy, 8, PI, 0); x.stroke(); } speck(x, W, H, 120, '#8a7a5a', 2, 54, 0.05, 0.15); });
  R('chinese-table-set', {
    name: '연못 정자의 중국풍 탁자와 북 모양 걸상', room: '9 정원·酒倉', kind: 'floor', size: [1.6, 0.8, 1.6],
    desc: '釣殿의 둘째 방은 「支那風のテーブルと椅子」의 방(八). 정계 거물 多門의 북경 취미로 보고 紫檀색 둥근 탁자(지름 0.9m)와 북 모양 걸상(鼓凳) 넷을 놓았다(고증 추정).',
    build: () => {
      const g = grp(), sm = woodMat('shitan', '#3a1e16', 231);
      g.add(C(0.45, 0.45, 0.04, 0xffffff, 0, 0.76, 0, { seg: 32, mat: sm }));
      g.add(C(0.42, 0.42, 0.06, 0xffffff, 0, 0.71, 0, { seg: 32, mat: sm }));
      [0, 1, 2, 3].forEach((i) => { const a = i * PI / 2 + PI / 4; g.add(B(0.05, 0.68, 0.05, 0xffffff, Math.cos(a) * 0.33, 0.34, Math.sin(a) * 0.33, { mat: sm })); });
      [0, 1, 2, 3].forEach((i) => { const a = i * PI / 2; g.add(lathe([[0, 0], [0.15, 0], [0.18, 0.22], [0.15, 0.44], [0, 0.45]], 0xffffff, Math.cos(a) * 0.65, 0, Math.sin(a) * 0.65, { mat: sm, t: 0.003 })); g.add(torus(0.17, 0.008, K.brassD, Math.cos(a) * 0.65, 0.22, Math.sin(a) * 0.65, { rx: PI / 2 })); });
      return at(g, 0, 0.78, 0);
    },
  });
  R('yumedono', {
    name: '정원 중턱의 유메도노(축소 모형)', room: '9 정원·酒倉', kind: 'floor', size: [2.7, 3.5, 2.7],
    desc: '「夢殿」 = 多門이 聖徳太子의 夢殿을 본떠 축소해 지은 것, 정원 중턱(八). ‘나’는 池를 돌아 여기를 지나 アズマヤ 쪽으로 올라갔다. 法隆寺 夢殿의 팔각원당을 지름 2.6m로 줄인 모형: 팔각 돌 기단, 붉은 기둥과 흰 벽, 문 넷, 팔각 지붕, 露盤과 宝珠(고증 추정).',
    build: () => {
      const g = grp(), gm = graniteMat();
      g.add(C(1.3, 1.35, 0.4, 0xffffff, 0, 0.2, 0, { seg: 8, mat: gm }));
      g.add(C(0.92, 0.92, 1.5, 0xe8e2d2, 0, 1.15, 0, { seg: 8 }));
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8; g.add(B(0.07, 1.5, 0.07, 0xa04a32, Math.sin(a) * 0.9, 1.15, Math.cos(a) * 0.9)); }
      [0, 2, 4, 6].forEach((i) => { const a = i / 8 * PI * 2; g.add(B(0.45, 1.05, 0.03, 0x6a3a26, Math.sin(a) * 0.86, 1.0, Math.cos(a) * 0.86, { ry: a })); });
      g.add(C(1.3, 1.3, 0.08, 0x5a5d61, 0, 1.94, 0, { seg: 8 }));
      g.add(M(new THREE.ConeGeometry(1.3, 0.85, 8, 1), 0xffffff, 0, 2.4, 0, { mat: tileRoofMat() }));
      g.add(C(0.18, 0.22, 0.15, K.copper, 0, 2.86, 0, { seg: 8 }));
      g.add(lathe([[0, 0], [0.08, 0.02], [0.13, 0.15], [0.08, 0.3], [0, 0.42]], 0x9a7a3a, 0, 2.93, 0, { t: 0.003 }));
      return g;
    },
  });
  R('garden-pine', {
    name: '정원의 소나무', room: '9 정원·酒倉', kind: 'floor', size: [4.45, 4.54, 2.7],
    desc: '7월 18일 밤 あやか는 食堂에서 정원으로 달아나 「庭の松の木」에 몰려 맞았다 — 남자들이 떼어 놓자 다시 달려들고, 그 짧은 틈에 둘은 귀엣말로 打合せ를 했다(十·二十六). 편인 남자 여섯이 있는 방이 아니라 아무도 없는 어둠 쪽으로 달아났다는 것이 ‘심리의 발자국 ①’(二十七). 손질한 정원 흑송(높이 4.6m, 구름 모양으로 다듬은 가지 다발, 고증 추정).',
    build: () => {
      const g=grp(), bm=tmat('pine-bark',192,64,(c,w,h)=>{
        const r=rng(1831); c.fillStyle='#49392f'; c.fillRect(0,0,w,h);
        for(let i=0;i<148;i++){
          const x=r()*w, y=r()*h, width=1+r()*2;
          c.lineWidth=width;c.strokeStyle=i%3?'rgba(38,24,18,.42)':'rgba(177,148,117,.29)';
          c.beginPath(); c.moveTo(x,y);
          c.lineTo(x+5,y+r()*3-1.5); c.lineTo(x+9+r()*12,y+r()*3-1.5); c.stroke();
        }
      });
      const trunk=[[0,0,0],[.35,1.1,.1],[-.2,2.3,-.05],[.25,3.4,-.15],[.05,4.1,0]];
      const pine=new THREE.CatmullRomCurve3(trunk.map(p=>new THREE.Vector3(...p)));
      g.add(tube(trunk,.17,0xffffff,{mat:bm,ts:40,rs:10}));
      g.add(lump(.7,.3,.6,0x4a3a2e,0,.12,0,232,{amp:.28,detail:2}));
      const pads=[[1.4,2,.6,1.6],[-1.5,2.6,-.3,1.5],[1,3.4,-.9,1.3],[-.6,3.8,.8,1.2],[.1,4.25,0,1.1],[-1.4,1.7,.9,1.1]];
      const foliage=[], r=rng(740);
      pads.forEach(([x,y,z,s],i)=>{
        // Attach to the curved trunk, not its vertical centre line.
        const joint=pine.getPoint((y-.43)/4.12);
        g.add(tube([joint.toArray(),[(joint.x+x)/2,y-.16,(joint.z+z)/2],[x,y,z]],.06,0xffffff,{mat:bm,rs:8}));
        const crown=lump(s,.38,s*.75,i%2?0x263f2a:0x2c492c,x,y+.05,z,233+i,{amp:.24,detail:3,ink:false});
        g.add(crown);
        // Needle clusters share one mesh inside the old crown extents.
        for(let k=0;k<48;k++){
          const a=k*2.4, f=Math.sqrt(r())*.379, px=x+Math.cos(a)*s*f, pz=z+Math.sin(a)*s*.73*f;
          const base=y+.025+r()*.055;
          for(let t=0;t<5;t++){
            const b=a+1.26*t;
            foliage.push(px-.036,base,pz,px+.036,base+.014,pz+.028,
              px+Math.cos(b)*.099,base+.047+r()*.088,pz+Math.sin(b)*.073);
          }
        }
      });
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(foliage,3));geo.computeVertexNormals();
      const needles=MC.pineTips||(MC.pineTips=T.mat(0x405832,{side:THREE.DoubleSide}));
      g.add(M(geo,0xffffff,0,0,0,{mat:needles,ink:false}));
      return settle(g);
    },
  });
  R('pond-edge', {
    name: '연못 물가 한 칸(경석·자갈 물가)', room: '9 정원·酒倉', kind: 'floor', size: [4.0, 0.6, 3.0],
    desc: '정원의 「池」(八) — 海老塚는 釣殿에서 나와 연못물에 손을 씻고 손수건으로 닦았다. 짙은 碧 물, 물가의 景石 셋, 자갈 州浜(고증 추정). 4m 칸을 이어 연못 둘레(약 20×10m)를 만든다. 앞(+z)이 물 쪽.',
    build: () => {
      const g = grp(), rm = rockMat();
      g.add(B(4.0, 0.12, 1.2, 0x5d4a37, 0, 0.06, -0.9));
      g.add(B(4.0, 0.06, 1.0, 0x8a8478, 0, 0.03, 0.2, { mat: tmat('pebbles', 128, 64, (x, w, h) => { x.fillStyle = '#7a756a'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#c8c2b4', 2.5, 241, 0.4, 0.9); speck(x, w, h, 200, '#4a463e', 2, 242, 0.3, 0.6); }) }));
      g.add(B(4.0, 0.04, 1.0, 0xffffff, 0, 0.04, 1.0, { mat: waterMat(), ink: false }));
      [[-1.2, -0.6, 0.9, 0.55], [0.3, -0.4, 0.7, 0.4], [1.4, -0.2, 0.6, 0.35]].forEach(([x, z, s, h], i) => g.add(lump(s, h, s * 0.8, 0xffffff, x, h / 2, z, 243 + i, { amp: 0.35, mat: rm })));
      g.add(lump(0.8, 0.1, 0.4, K.moss, -0.6, 0.13, -1.1, 246, { amp: 0.4 }));
      return settle(g);
    },
  });
  R('waterfall', {
    name: '정원의 폭포(열 자 / 3단 예순 자)', room: '9 정원·酒倉', kind: 'floor', size: [4.76, 3.31, 2.5],
    desc: '정원의 폭포 둘: 하나는 「一丈」(약 3m), 하나는 3단으로 합계 「六十尺」(약 18m)의 「飛瀑」(七). 밤이면 「ピストルの音でも分らぬ」 굉음이고, 母屋 裏屋敷(珠緒 침실)는 바로 아래라 소리가 가득하다. 그 속에서도 열쇠 꽂는 소리 정도의 큰 소리는 들린다(八). 바위 벽과 떨어지는 물줄기, 아래 물보라와 소(고증 추정). 상태: o.tall 3단 六十尺(폭 6m, 높이 18.5m).',
    build: (o = {}) => {
      const g = grp(), rm = rockMat();
      const tier = (y0, h, w, z0, seed) => {
        g.add(lump(w, h, 1.4, 0xffffff, 0, y0 + h / 2, z0 - 0.7, seed, { amp: 0.25, mat: rm }));
        [-1, 1].forEach((s) => g.add(lump(w * 0.35, h * 0.9, 1.0, 0xffffff, s * w * 0.42, y0 + h * 0.45, z0 - 0.1, seed + s, { amp: 0.3, mat: rm })));
        const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.22, h), fallMat()); sh.position.set(0, y0 + h / 2, z0 + 0.05); g.add(sh);
        g.add(lump(w * 0.35, 0.25, 0.5, 0xeef4f4, 0, y0 + 0.12, z0 + 0.3, seed + 5, { amp: 0.4, mat: gmat(0xeef4f4, 0.7) }));
        g.add(B(w * 0.7, 0.04, 1.0, 0xffffff, 0, y0 + 0.02, z0 + 0.6, { mat: waterMat(), ink: false }));
      };
      if (o.tall) { tier(0, 6.2, 6.0, 1.2, 251); tier(6.0, 6.2, 5.0, 0.0, 261); tier(12.0, 6.4, 4.2, -1.2, 271); }
      else tier(0, 3.3, 4.0, 0.6, 281);
      return settle(g);
    },
  });
  R('footprints', {
    name: '젖은 흙의 발자국(격투 동선)', room: '9 정원·酒倉', kind: 'floor', size: [0.6, 0.003, 2.0],
    desc: '게임 추가: 증언 카드로 7월 18일 밤 격투 동선(広間 → 食堂 → 바깥 어둠 → 松)을 바닥에 다시 깔 때 쓰는 발자국 2m 한 토막. 실내화로 달아나는 작은 발자국(あやか)과 그 뒤를 쫓는 큰 구두 자국(ピカ一). 원작은 발자국을 말하지 않는다 — 8월 3일 저녁~4일 새벽의 비가 滝壺 쪽 발자국을 모두 지웠다(十九). 상태: o.kind=\'zori\' 草履 자국 한 줄(秋子의 외출), \'slipper\'·\'shoe\' 한 줄씩.',
    build: (o = {}) => {
      const kind=o.kind || 'both', shoe=kind==='shoe';
      const trail=tex('wet-step-'+kind,288,960,(c,w,h)=>{
        c.translate(w/2,h/2); c.scale(w/.6,h/2);
        const r=rng(633), upper=new Path2D('M -.047 -.036 C -.060 -.139 .054 -.139 .047 -.046 L .033 .028 Q .008 .040 -.035 .028 Z');
        const heel=new Path2D('M -.04 .066 L .04 .066 L .04 .124 Q 0 .16 -.04 .124 Z');
        const cloth=new Path2D('M -.042 -.046 Q -.044 -.109 .004 -.11 Q .047 -.11 .044 -.033 L .031 .077 Q .022 .117 -.025 .097 Z');
        function press(path,boot){
          c.lineJoin='round'; c.lineWidth=.018; c.strokeStyle='rgba(211,166,110,.5)';c.stroke(path);
          c.lineWidth=.007;c.strokeStyle='#926d4b';c.stroke(path);
          c.fillStyle=boot?'#221914':'#57402b';c.fill(path);
          c.save();c.clip(path);
          c.fillStyle=boot?'#753f24':'#8c7052';
          for(let n=0;n<8;n++)c.fillRect(-.048,(path===heel ? .074:-.097)+n*(path===heel ? .015:.019),.096,.004);
          c.restore();
          for(let j=0;j<36;j++){
            const side=r()>.5?1:-1, len=path===heel ? .076:.18;
            c.fillStyle=j%2?'rgba(26,17,12,.65)':'rgba(177,123,80,.74)';
            c.fillRect(side*(.046+r()*.025),(path===heel ? .065:-.10)+r()*len,.002+r()*.005,.004+r()*.004);
          }
        }
        function mark(x,z,boot,i){
          c.save(); c.translate(x,z); c.rotate(i%2 ? .085:-.085);
          if(boot){press(upper,true);press(heel,true);}
          else press(cloth,false);
          c.restore();
        }
        if(kind==='both'||kind==='zori'){
          for(let i=0;i<3;i++){
            mark(kind==='both'?-.15:0,i*.64-.65,false,i);
            if(kind==='both')mark(.15,i*.64-.78,true,i);
          }
          return;
        }
        // The two actual object centres differ by (0.4464,0.0268) in
        // track coordinates. Only two heels cut into the earlier toe marks.
        for(let i=0;i<3;i++){
          const x=i%2 ? .035 : .219, z=-.625+i*.705;
          if(shoe){
            if(i!==1)mark(x-.4464,z-.0268,false,i);
            mark(i%2?-.073:x-.4064,z-.228,true,i);
          }else mark(x,z,false,i);
        }
      });
      const leaf=flat(.6,2,trail,0,shoe ? .003:.0018,0);
      Object.assign(leaf.material,{transparent:true,depthWrite:false,alphaTest:.04,
        polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
      leaf.renderOrder=shoe?3:2;
      return grp(leaf);
    },
  });
  R('ura-kido', {
    name: '뒤 쪽문과 대나무 울타리', room: '9 정원·酒倉', kind: 'floor', size: [3.03, 2.23, 0.4],
    desc: '‘나’는 「食堂の戸口」로 나가 ブナの森에 가려다 「裏木戸」에서 마음을 바꿔 정원으로 들어섰다(八). 杉 기둥 둘, 작은 맞배 차양, 판자 여닫이 쪽문, 양옆의 四ツ目垣 대울타리(고증 추정). 상태: o.open 쪽문이 열림.',
    build: (o = {}) => {
      const g = grp(), pm = woodMat('kido', '#6a5a46', 291);
      [-0.45, 0.45].forEach((x) => g.add(B(0.1, 1.95, 0.1, 0xffffff, x, 0.975, 0, { mat: pm })));
      [-1, 1].forEach((s) => g.add(B(1.2, 0.03, 0.4, 0xffffff, s * 0.25, 1.98, 0, { rz: -s * 0.4, mat: boardMat('kido-roof', '#5a4a3a', 5, { weather: true }) })));
      const leaf = piv(g, -0.4, 0, 0.02); leaf.add(B(0.8, 1.6, 0.03, 0xffffff, 0.4, 0.85, 0, { mat: boardMat('kido-door', '#7a6a56', 5, { weather: true }) }));
      [0.3, 1.4].forEach((y) => leaf.add(B(0.78, 0.05, 0.02, K.sugiD, 0.4, y, 0.025)));
      if (o.open) leaf.rotation.y = -1.2;
      [-1, 1].forEach((s) => {
        [0.6, 1.0].forEach((d) => g.add(C(0.02, 0.02, 1.3, 0xa79a5c, s * (0.5 + d), 0.65, 0, { seg: 6 })));
        [0.35, 0.75, 1.15].forEach((y) => g.add(C(0.012, 0.012, 0.8, 0xa79a5c, s * 0.9, y, 0, { rz: PI / 2, seg: 6 })));
      });
      return settle(g);
    },
  });
  R('sakagura', {
    name: '술 곳간(흙벽 광 양조 창고)', room: '9 정원·酒倉', kind: 'floor', size: [9.2, 7.8, 18.8],
    desc: '아침 산책에서 「裏門」으로 들어와 「酒倉」를 따라 「表門」으로 돌아간다(四) — 酒造家 歌川家의 양조 창고. 원작엔 생김새가 없다. 土蔵造り 2층: 화강암 굽, 아래 2m 焼杉 널, 위 흰 漆喰와 두꺼운 鉢巻, 기와 맞배지붕, 높은 곳의 쇠창살 작은 창, 남쪽 박공의 漆喰 戸前과 차양, 그 아래 매단 杉玉(새 술이 나는 겨울에 걸어 여름엔 갈색으로 바램)(고증 추정). 폭 8m × 길이 18m(설계서 배치의 30m 가운데 한 동).',
    build: () => {
      const g = grp(), W = 8, L = 18, wm = plasterMat('kura', '#e3dfd4', 301, { streak: 10 }), ym = boardMat('kura-yaki', '#2b2622', 10, { weather: true });
      g.add(B(W + 0.2, 0.4, L + 0.2, 0xffffff, 0, 0.2, 0, { mat: graniteMat() }));
      g.add(B(W, 2.0, L, 0xffffff, 0, 1.4, 0, { mat: ym }));
      g.add(B(W - 0.04, 3.1, L - 0.04, 0xffffff, 0, 3.95, 0, { mat: wm }));
      g.add(B(W + 0.3, 0.35, L + 0.3, 0xffffff, 0, 5.4, 0, { mat: wm }));
      [-1, 1].forEach((s) => g.add(ext(shape([[-W / 2, 0], [W / 2, 0], [0, 1.85]]), 0.04, 0xffffff, 0, 5.55, s * (L / 2) - 0.02, { mat: wm })));
      [-1, 1].forEach((s) => g.add(B(5.1, 0.16, L + 1.0, 0xffffff, s * 2.25, 6.55, 0, { rz: -s * 0.43, mat: tileRoofMat() })));
      g.add(B(0.45, 0.32, L + 1.0, K.kawaraD, 0, 7.55, 0));
      const winM = tmat('kura-win', 64, 64, (x, w, h) => { x.fillStyle = '#141210'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a3937'; for (let i = 1; i < 4; i++) x.fillRect(i * w / 4 - 2, 0, 4, h); });
      [-1, 1].forEach((s) => [-6, -2, 2, 6].forEach((z) => { g.add(B(0.06, 0.7, 0.7, 0xffffff, s * (W / 2 + 0.01), 4.4, z, { mat: winM })); g.add(B(0.14, 0.9, 0.9, 0xffffff, s * (W / 2 + 0.03), 4.4, z, { mat: wm })); }));
      g.add(B(2.0, 2.6, 0.35, 0xffffff, 0, 1.7, L / 2 + 0.15, { mat: wm }));
      g.add(B(1.6, 2.2, 0.06, 0x2a2622, 0, 1.5, L / 2 + 0.33));
      g.add(B(2.6, 0.1, 0.9, 0xffffff, 0, 3.2, L / 2 + 0.45, { rx: -0.2, mat: tileRoofMat() }));
      g.add(C(0.008, 0.008, 0.4, 0xb8a070, 1.0, 2.85, L / 2 + 0.7, { seg: 5, ink: false }));
      g.add(BL(0.32, 0x7a6a42, 1.0, 2.5, L / 2 + 0.7, { mat: tmat('sugidama', 64, 64, (x, w, h) => { x.fillStyle = '#7a6a42'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#4a3e26', 2, 302, 0.3, 0.7); speck(x, w, h, 120, '#9a8a5a', 2, 303, 0.3, 0.6); }) }));
      return settle(g);
    },
  });
  R('shikomi-oke', {
    name: '술 곳간 안의 담금 통', room: '9 정원·酒倉', kind: 'floor', size: [2.1, 2.05, 2.1],
    desc: '酒造家의 양조 창고 안(고증 추정, 원작은 酒倉 안을 말하지 않는다). 지름 2m 杉 널의 큰 담금통, 대나무 테 다섯, 반쯤 덮은 널뚜껑. 한여름엔 술을 담그지 않아 비어 있고 누룩 냄새만 남았다.',
    build: () => {
      const g = grp(), sm = tmat('oke', 128, 128, (x, w, h) => { x.fillStyle = '#a8845a'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 8) { x.fillStyle = `rgba(${(i * 13) % 2 ? '0,0,0' : '255,240,220'},.1)`; x.fillRect(i, 0, 8, h); x.fillStyle = 'rgba(40,24,10,.5)'; x.fillRect(i, 0, 1, h); } }, { side: THREE.DoubleSide });
      g.add(lathe([[0, 0], [0.95, 0], [0.98, 0.1], [1.02, 1.95], [1.0, 2.0]], 0xffffff, 0, 0, 0, { mat: sm, seg: 32, t: 0.006 }));
      [0.15, 0.55, 1.0, 1.45, 1.85].forEach((y) => g.add(torus(0.985 + y * 0.018, 0.025, 0xa79a5c, 0, y, 0, { rx: PI / 2, ts: 40 })));
      [-0.3, 0.3].forEach((x) => g.add(B(0.55, 0.05, 1.8, 0xffffff, x, 2.02, -0.1, { mat: woodMat('oke-lid', '#9a7a52', 304) })));
      return settle(g);
    },
  });
  R('komodaru', {
    name: '거적 싼 술통', room: '9 정원·酒倉', kind: 'floor', size: [0.6, 0.6, 0.6],
    desc: '酒造家의 술(고증 추정). 1947년 술은 원료 쌀 통제로 생산이 묶였지만, 歌川家는 산골 양조가라 손님 술상에 일본주가 끊이지 않는다(一·十四). 거적으로 싸고 새끼로 묶은 4斗 杉 술통(지름 0.55m), 뚜껑 판(상표 없음).',
    build: () => {
      const g = grp(), km = tmat('komo', 64, 64, (x, w, h) => { x.fillStyle = '#c3ad72'; x.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { x.fillStyle = y % 6 ? 'rgba(120,96,50,.4)' : 'rgba(235,220,170,.4)'; x.fillRect(0, y, w, 2); } });
      g.add(lathe([[0, 0], [0.25, 0], [0.29, 0.15], [0.3, 0.3], [0.29, 0.45], [0.25, 0.6], [0, 0.6]], 0xffffff, 0, 0, 0, { mat: km, seg: 24, t: 0.003 }));
      [0.12, 0.3, 0.48].forEach((y) => g.add(torus(y === 0.3 ? 0.302 : 0.285, 0.008, 0x8a7448, 0, y, 0, { rx: PI / 2 })));
      for (let i = 0; i < 4; i++) { const a = i / 4 * PI; g.add(tube([[Math.cos(a) * 0.25, 0.6, Math.sin(a) * 0.25], [Math.cos(a) * 0.3, 0.3, Math.sin(a) * 0.3], [Math.cos(a) * 0.25, 0.0, Math.sin(a) * 0.25]], 0.007, 0x8a7448)); }
      g.add(C(0.22, 0.22, 0.01, 0xc8a676, 0, 0.6, 0, { seg: 24 }));
      return g;
    },
  });
  R('shimizu-stream', {
    name: '뒤뜰의 샘물 도랑과 대 홈통', room: '9 정원·酒倉', kind: 'floor', size: [3.0, 0.9, 1.2],
    desc: '아침 7시 반, 「猿又一つ」의 海老塚가 「裏庭の清水の流れ」에 몸을 닦으며 체조 중이었다 — 그가 간밤 저택에 묵었다는 표지(四). 같은 샘물이 洋館 調理場으로 흘러든다(六). 갈래진 막대 위의 대나무 筧에서 떨어지는 물, 돌을 깐 좁은 도랑 3m(고증 추정).',
    build: () => {
      const g = grp(), rm = rockMat(), fm = forestFloorMat();
      [-1, 1].forEach((s) => g.add(B(3.0, 0.1, 0.4, 0xffffff, 0, 0.05, s * 0.4, { mat: fm })));
      g.add(B(3.0, 0.03, 0.4, 0x4a4438, 0, 0.015, 0));
      g.add(B(3.0, 0.01, 0.38, 0xffffff, 0, 0.04, 0, { mat: waterMat(), ink: false }));
      for (let i = 0; i < 7; i++) g.add(lump(0.18, 0.08, 0.14, 0xffffff, -1.3 + i * 0.42, 0.06, (i % 2 ? 0.17 : -0.17), 311 + i, { amp: 0.4, mat: rm }));
      g.add(C(0.04, 0.04, 1.6, 0x8a9a4a, -0.6, 0.78, 0, { rz: PI / 2 + 0.06, seg: 10 }));
      [-1.2, -0.3].forEach((x) => { g.add(C(0.02, 0.02, 0.75, 0x6a5a40, x, 0.375, 0, { seg: 6 })); g.add(C(0.012, 0.012, 0.15, 0x6a5a40, x + 0.04, 0.78, 0, { rz: -0.5, seg: 5 })); });
      g.add(C(0.012, 0.02, 0.7, 0xd8e8ea, 0.21, 0.4, 0, { mat: gmat(0xd8e8ea, 0.45), ink: false }));
      return settle(g);
    },
  });
  // ======================================================================
  // 10. 洋館 1층 食堂 — 「最後の晩餐」
  // ======================================================================
  R('dining-door', {
    name: '식당에서 정원으로 나가는 유리문', room: '10 食堂', kind: 'wall', size: [1.5, 2.25, 0.08],
    desc: '「食堂の出入口から外へ」 — 千草와 内海의 산책(五), 7월 18일 밤 あやか의 도주와 되돌아옴(十), 奥田을 「食堂の扉から外へ」 밀어냄(十四), 秋子가 「お草履のまま、食堂の方から外へ」(十八), 巨勢의 귀환(二十三). 라이트풍 기하학 창살의 楢 유리 양여닫이문(폭 1.3m), 놋쇠 레버 손잡이(고증 추정). 상태: o.open 안쪽으로 열림.',
    build: (o = {}) => {
      const g = grp(), nm = woodMat('ddoor', '#74522f', 321), W = 1.3, H = 2.1;
      g.add(viewPlane(W, H, o.night !== false, 0, H / 2, 0.003));
      [-1, 1].forEach((s) => g.add(B(0.1, H + 0.1, 0.04, 0xffffff, s * (W / 2 + 0.05), (H + 0.1) / 2, 0.02, { mat: nm })));
      g.add(B(W + 0.2, 0.1, 0.045, 0xffffff, 0, H + 0.1, 0.0225, { mat: nm }));
      [-1, 1].forEach((sx) => {
        const p = piv(g, sx * W / 2, 0, 0.03), lw = W / 2, lx = -sx * lw / 2;
        [-1, 1].forEach((k) => p.add(B(0.06, H, 0.04, 0xffffff, lx + k * (lw / 2 - 0.03), H / 2, 0, { mat: nm })));
        [0.1, 0.95, H - 0.03].forEach((y) => p.add(B(lw - 0.12, y === 0.1 ? 0.2 : 0.06, 0.04, 0xffffff, lx, y, 0, { mat: nm })));
        p.add(B(lw - 0.12, 0.72, 0.004, K.glass, lx, 0.56, 0, { mat: gmat(K.glass, 0.22), ink: false }));
        p.add(B(lw - 0.12, 1.08, 0.004, K.glass, lx, 1.52, 0, { mat: gmat(K.glass, 0.22), ink: false }));
        [-0.08, 0.08].forEach((dx) => p.add(B(0.018, 1.08, 0.03, K.nara, lx + dx, 1.52, 0)));
        [1.75, 1.85].forEach((y) => p.add(B(lw - 0.12, 0.018, 0.03, K.nara, lx, y, 0)));
        p.add(B(0.1, 0.018, 0.02, K.brass, lx + sx * (lw / 2 - 0.1), 1.0, 0.035, { t: 0.001 }));
        if (o.open) p.rotation.y = sx * 1.3;
      });
      return g;
    },
  });
  R('dining-table', {
    name: '식당의 긴 식탁(흰 식탁보)', room: '10 食堂', kind: 'floor', size: [4.8, 0.76, 1.1],
    desc: '18~20명이 앉는 긴 식탁. 7월 26일 一馬 생일 만찬: ピカ一가 加代子에게 의자를 권하고 그 옆에 앉아 京子와 떨어뜨렸다. 커피가 돌자 이 빠진 잔을 맞바꿨고 加代子는 「四つン這い」로 엎어졌다(十四) — 이 장면은 만들지 않는다. ピカ一 「テーブルの上のものを動かすな」. 라이트풍 楢 식탁(다리 여섯, 아래 띠장), 생일 만찬의 흰 식탁보(고증 추정). 상태: o.cloth=false 식탁보 없이.',
    build: (o = {}) => {
      const g = grp(), nm = woodMat('dtable', '#74522f', 322), L = 4.8, D = 1.1, top = 0.74;
      g.add(B(L, 0.04, D, 0xffffff, 0, top - 0.02, 0, { mat: nm }));
      [-1, 0, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.08, top - 0.04, 0.08, 0xffffff, sx * (L / 2 - 0.15), (top - 0.04) / 2, sz * (D / 2 - 0.1), { mat: nm }))));
      g.add(B(L - 0.3, 0.05, 0.06, K.walnut, 0, 0.15, 0));
      [-1, 1].forEach((s) => g.add(B(L - 0.2, 0.09, 0.03, K.walnut, 0, top - 0.085, s * (D / 2 - 0.06))));
      if (o.cloth !== false) {
        g.add(B(L + 0.06, 0.006, D + 0.06, 0xf0ece0, 0, top + 0.003, 0, { t: 0.001 }));
        [-1, 1].forEach((s) => { g.add(B(L + 0.06, 0.2, 0.004, 0xf0ece0, 0, top - 0.1, s * (D / 2 + 0.03), { t: 0.001 })); g.add(B(0.004, 0.2, D + 0.06, 0xf0ece0, s * (L / 2 + 0.03), top - 0.1, 0, { t: 0.001 })); });
      }
      return at(g, 0, top + 0.01, 0);
    },
  });
  R('dining-chair', {
    name: '라이트풍 높은 등받이 식탁 의자', room: '10 食堂', kind: 'floor', size: [0.45, 1.2, 0.48],
    desc: '라이트가 설계한 집의 상징 같은 곧은 세로 살 높은 등받이 식탁 의자(높이 1.2m, 고증 추정). 식탁 둘레에 열여덟 개. 28장에서 あやか는 「椅子を倒して」 일어선다 — 쓰러진 의자는 o.fallen.',
    build: (o = {}) => {
      const g = grp(), nm = woodMat('dchair', '#74522f', 323);
      g.add(B(0.45, 0.04, 0.44, 0xffffff, 0, 0.45, 0.02, { mat: nm }));
      g.add(B(0.4, 0.02, 0.38, K.leather, 0, 0.48, 0.03));
      [-1, 1].forEach((sx) => { g.add(B(0.04, 0.43, 0.04, 0xffffff, sx * 0.2, 0.215, 0.21, { mat: nm })); g.add(B(0.04, 1.2, 0.04, 0xffffff, sx * 0.2, 0.6, -0.22, { mat: nm })); });
      [0.5, 1.17].forEach((y) => g.add(B(0.44, 0.05, 0.03, 0xffffff, 0, y, -0.22, { mat: nm })));
      for (let i = 0; i < 6; i++) g.add(B(0.02, 0.62, 0.015, K.walnut, -0.125 + i * 0.05, 0.84, -0.22));
      [-1, 1].forEach((sx) => g.add(B(0.02, 0.02, 0.42, K.walnut, sx * 0.2, 0.12, 0)));
      if (o.fallen) { const h = grp(...g.children.slice()); h.rotation.x = -PI / 2; h.position.set(0, 0.24, 0.5); const r = grp(h); return settle(r); }
      return at(g, 0, 0.5, 0.03);
    },
  });
  R('place-setting', {
    name: '한 사람 몫의 식기', room: '10 食堂', kind: 'hand', size: [0.42, 0.12, 0.3],
    desc: '생일 만찬 손님 자리 하나: 백자 접시(금선), 은도금 나이프·포크·스푼, 물 컵, 접은 냅킨(고증 추정). 多門의 담백식(鮎の塩焼·鯉のアライ 등)은 母屋 상이라 여기에는 손님용 양식 차림.',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.07, 0], [0.09, 0.008], [0.125, 0.016], [0.13, 0.02]], K.porcelain, 0, 0, 0, { mat: dmat(K.porcelain), t: 0.0012, seg: 32 }));
      g.add(torus(0.122, 0.001, K.gold, 0, 0.018, 0, { rx: PI / 2, ink: false, ts: 40 }));
      [[-0.17, 0x9aa0a4], [-0.2, 0x9aa0a4]].forEach(([x, c], i) => g.add(B(0.018, 0.004, 0.2, c, x, 0.002, 0, { t: 0.0008 })));
      g.add(B(0.016, 0.004, 0.21, 0x9aa0a4, 0.165, 0.002, 0, { t: 0.0008 })); g.add(B(0.02, 0.006, 0.05, 0x9aa0a4, 0.19, 0.003, -0.07, { t: 0.0008 }));
      const cg = G.PropLib.build(ID + ':water-glass', { level: 0.6 }); cg.position.set(0.15, 0, -0.12); g.add(cg);
      g.add(B(0.1, 0.02, 0.1, 0xf0ece0, -0.12, 0.022, -0.12, { ry: 0.6 }));
      return settle(g);
    },
  });
  R('todana', {
    name: '식당의 찬장(서랍에 손전등)', room: '10 食堂', kind: 'floor', size: [1.2, 1.8, 0.45],
    desc: '千草가 「戸棚のヒキダシから懐中電燈」을 꺼내 内海를 데리고 정원으로 나갔다(五). 위는 유리문 식기장(접시·잔), 가운데 서랍 둘, 아래 판자문의 胡桃 食器戸棚(고증 추정). 상태: o.open 서랍 하나를 당겨 손전등이 보임.',
    build: (o = {}) => {
      const g = grp(), wm = woodMat('todana', '#4f3826', 324);
      g.add(B(1.2, 1.8, 0.45, 0xffffff, 0, 0.9, 0, { mat: wm }));
      [-0.3, 0.3].forEach((x) => { g.add(B(0.56, 0.78, 0.004, K.glass, x, 1.35, 0.227, { mat: gmat(K.glass, 0.22), ink: false })); g.add(B(0.02, 0.06, 0.02, K.brass, x + (x < 0 ? 0.25 : -0.25), 1.3, 0.24, { t: 0.001 })); });
      for (let i = 0; i < 4; i++) g.add(C(0.1, 0.09, 0.03, K.porcelain, -0.35 + i * 0.012, 1.0 + i * 0.03, 0.05, { seg: 20 }));
      for (let i = 0; i < 5; i++) g.add(lathe([[0, 0], [0.03, 0], [0.038, 0.05]], K.porcelain, 0.12 + (i % 3) * 0.12, 1.4 + Math.floor(i / 3) * 0.25, 0.05, { mat: dmat(K.porcelain), t: 0.001 }));
      [-0.3, 0.3].forEach((x, i) => {
        const dz = o.open && i === 0 ? 0.3 : 0, d = piv(g, x, 0.82, dz);
        d.add(B(0.56, 0.14, 0.02, K.walnutD, 0, 0, 0.225)); d.add(B(0.08, 0.016, 0.02, K.brass, 0, 0, 0.243, { t: 0.001 }));
        if (o.open && i === 0) { d.add(B(0.52, 0.01, 0.4, K.walnut, 0, -0.06, 0.02)); const fl = G.PropLib.build(ID + ':kaichu-dento', {}); fl.position.set(0, -0.055, 0.05); d.add(fl); }
      });
      [-0.3, 0.3].forEach((x) => { g.add(B(0.56, 0.64, 0.02, K.walnutD, x, 0.38, 0.225)); g.add(B(0.02, 0.06, 0.02, K.brass, x + (x < 0 ? 0.25 : -0.25), 0.5, 0.24, { t: 0.001 })); });
      return g;
    },
  });
  const notebookTex = () => tex('kamiyama-note', 444, 260, (x, w, h) => {
    paperBG(x, w, h, '#ece6d2', 331, { age: 0.1 });
    x.strokeStyle = 'rgba(80,110,150,.35)'; x.lineWidth = 1; for (let y = 30; y < h; y += 22) { x.beginPath(); x.moveTo(10, y); x.lineTo(w - 10, y); x.stroke(); }
    x.strokeStyle = 'rgba(60,50,40,.4)'; x.beginPath(); x.moveTo(w*.60, 0); x.lineTo(w*.60, h); x.stroke();
    x.fillStyle = 'rgba(25,25,45,.88)'; x.textAlign = 'left'; x.textBaseline = 'middle';
    const rows = [['지구사', '도이 우쓰미 가즈마 야시로 미야케 단고'], ['우쓰미', '단고 히토미 가미야마 우쓰기 미야케 야시로'], ['가요코', '도이 쓰보타 가미야마 미야케 우타가와 야시로 고세 에비즈카'], ['우쓰기', '단고 아야카 야시로 미야케 에비즈카']];
    rows.forEach(([a,b],i) => {
      x.font = `bold 15px ${FB}`; x.fillText(a, 16, 42+i*54);
      x.font = `13px ${FB}`;
      let dx=16, y=60+i*54;
      for(const name of b.split(' ')){
        const width=x.measureText(name).width;
        if(dx+width>w*.60-6){ dx=16; y+=17; }
        x.fillText(name,dx,y); dx+=width+7;
      }
    });
    x.font = `bold 15px ${FB}`; x.fillText('야시로 미야케', w*.60+17,60); x.fillText('에비즈카 단고', w*.60+17,100);
    x.strokeStyle = 'rgba(180,40,30,.8)'; x.lineWidth = 2; x.beginPath(); x.ellipse(w*.60+68, 60, 63, 14, 0, 0, 7); x.stroke();
  });
  R('kamiyama-notebook', {
    name: '가미야마의 수첩(혐의자 표)', room: '10 食堂', kind: 'hand', size: [0.2, 0.012, 0.13],
    desc: '神山東洋이 아침 식탁에서 연 ‘배심 재판’의 수첩(二十). 사건마다 가능했던 사람: 千草 — 土居·内海·一馬·矢代·三宅·丹後 / 内海 — 丹後·人見 부부·神山 부부·宇津木·三宅·矢代 부부·母屋 거주자 / 加代子 — 土居·ツボ平 부부·神山 부부·三宅·一馬 부부·矢代 부부·巨勢·海老塚 / 宇津木 — 丹後·あやか·矢代·三宅·海老塚. 넷 다 가능 = 矢代·三宅, 셋 = 海老塚·丹後. 소거법의 함정: 완전 알리바이를 가진 진범 둘이 가장 먼저 지워진다(작가 후기). 검은 가죽 수첩 펼친 면, 이름만 적었다(고증 추정).',
    build: () => {
      const g = grp();
      [-1, 1].forEach((s) => g.add(B(0.1, 0.006, 0.13, 0x1e1a18, s * 0.05, 0.003, 0, { t: 0.001 })));
      g.add(B(0.196, 0.005, 0.126, 0xece6d2, 0, 0.0085, 0, { t: 0.0008 }));
      g.add(flat(0.196, 0.126, notebookTex(), 0, 0.0112, 0));
      // Only the recentered inspection copy needs to face the hand camera.
      g.addEventListener('added', function facePage() {
        g.removeEventListener('added', facePage);
        if (g.userData.spaceEntry || !g.userData.propDef) return;
        g.rotation.set(0.69, 0.355, 0, 'YXZ');
        g.position.applyEuler(g.rotation);
      });
      g.add(C(0.002, 0.002, 0.13, 0x8a2a22, 0.020, 0.0115, 0, { rx: PI / 2, seg: 10, ink: false }));
      return g;
    },
  });

  // ======================================================================
  // 11. 鉱泉宿 離れ·湯·약 선반과 滝壺 (8/3 일요일)
  // ======================================================================
  const streamTex = () => tex('stream-view', 256, 192, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a8b8b0'); gr.addColorStop(0.4, '#5d6e58'); gr.addColorStop(1, '#3a4a40'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = '#7a6e5a'; x.fillRect(0, h * 0.42, w, 18);   // 창밖 길
    x.fillStyle = '#4a7a7a'; x.beginPath(); x.moveTo(0, h * 0.8); x.quadraticCurveTo(w * 0.5, h * 0.62, w, h * 0.78); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    speck(x, w, h * 0.3, 40, '#e8f0f0', 4, 341, 0.3, 0.6); const r = rng(342); for (let i = 0; i < 9; i++) { x.fillStyle = '#5a5850'; x.beginPath(); x.ellipse(r() * w, h * (0.8 + r() * 0.15), 10 + r() * 14, 6 + r() * 6, 0, 0, 7); x.fill(); }
  });
  R('hanare-window', {
    name: '광천 여관 별채의 창(창 밖이 길, 아래가 계류)', room: '11 鉱泉宿·滝壺', kind: 'wall', size: [1.82, 2.16, 0.1],
    desc: '‘나’의 작업실 「はなれのこの部屋」 — 창 아래가 곧 계류, 창 밖이 길이라 산 어부가 인사하며 지나가고, 거기서 골짜기로 내려가는 길과 굴지의 낚시터 소가 있다(十八). 「ハナレの窓から渓流へでて」 間道로 滝壺까지 걸을 수 있다(二十一). 시골 여관의 腰板 위 유리 미닫이 두 짝(창턱 0.7m), 창밖 계류 풍경(고증 추정). 상태: o.open 한 짝을 엶.',
    build: (o = {}) => {
      const g = grp(), sill = 0.7, W = 1.7, H = 0.9;
      const v = M(new THREE.PlaneGeometry(W, H), 0xffffff, 0, sill + H / 2, 0.003, { mat: new THREE.MeshBasicMaterial({ map: streamTex() }), ink: false }); g.add(v);
      g.add(B(1.82, sill, 0.03, 0xffffff, 0, sill / 2, 0.015, { mat: boardMat('hanare-koshi', '#7a6046', 5, { weather: true }) }));
      g.add(B(1.82, 0.06, 0.1, K.sugiD, 0, sill, 0.05)); g.add(B(1.82, 0.06, 0.1, K.sugiD, 0, sill + H + 0.03, 0.05));
      [-1, 1].forEach((s) => g.add(B(0.06, H, 0.1, K.sugiD, s * 0.88, sill + H / 2, 0.05)));
      [[-0.43, 0.03], [0.43 - (o.open ? 0.82 : 0), 0.07]].forEach(([x, z]) => {
        [-1, 1].forEach((s) => g.add(B(0.03, H, 0.03, K.sugi, x + s * 0.41, sill + H / 2, z)));
        g.add(B(0.82, 0.004, 0.004, K.sugi, x, sill + H / 2, z, { ink: false }));
        g.add(B(0.8, H - 0.04, 0.004, K.glass, x, sill + H / 2, z, { mat: gmat(K.glass, 0.2), ink: false }));
      });
      g.add(B(1.82, 0.5, 0.03, 0xffffff, 0, sill + H + 0.31, 0.015, { mat: plasterMat('hanare', '#b39874', 343) }));
      return g;
    },
  });
  R('low-desk', {
    name: '별채의 앉은뱅이책상과 방석', room: '11 鉱泉宿·滝壺', kind: 'floor', size: [0.9, 0.33, 1.05],
    desc: '요즘 ‘나’는 낮엔 鉱泉宿 離れ에서 집필한다(十八) — 宿 사람도 잘 안 오는 곳이라 ‘낚시하는 척 三輪山에 갔다 올 수 있다’(十九). 낡은 杉 文机(0.9×0.5m)와 원고지, 짜부라진 방석(고증 추정).',
    build: () => {
      const g = grp(), sm = woodMat('fuzukue', '#9a7a52', 351);
      g.add(B(0.9, 0.03, 0.5, 0xffffff, 0, 0.315, -0.25, { mat: sm }));
      [-1, 1].forEach((s) => g.add(B(0.03, 0.3, 0.46, 0xffffff, s * 0.42, 0.15, -0.25, { mat: sm })));
      g.add(B(0.364, 0.003, 0.257, 0xefe8d4, -0.1, 0.332, -0.25)); g.add(flat(0.364, 0.257, genkoTex(true, 2), -0.1, 0.3345, -0.25));
      g.add(B(0.55, 0.08, 0.55, 0x6a4a3a, 0, 0.04, 0.25));
      return at(g, 0.2, 0.33, -0.25);
    },
  });
  R('fishing-rod', {
    name: '최하급 낚싯대(이음 낚싯대)', room: '11 鉱泉宿·滝壺', kind: 'hand', size: [1.12, 0.03, 0.08],
    desc: '‘나’는 宿에서 파는 최하급 낚싯대를 샀다 — 鮎·ヤマベ·イワナ 낚시터가 창 아래에 있다(十八). 세 토막으로 접은 대나무 継ぎ竿(펴면 약 3m), 감은 낚싯줄, 붉은 찌(고증 추정).',
    build: () => {
      const g = grp();
      [[0.012, 0.0, -0.012], [0.009, 0.0, 0.0], [0.006, 0.0, 0.012]].forEach(([r, y, z], i) => g.add(C(r * 0.7, r, 1.1 - i * 0.04, 0xb8a060, 0, 0.012, z, { rz: PI / 2, seg: 8, t: 0.001 })));
      [-0.3, 0.1, 0.4].forEach((x) => g.add(C(0.014, 0.014, 0.01, 0x6a4a2a, x, 0.012, -0.012, { rz: PI / 2, seg: 8, ink: false })));
      g.add(C(0.02, 0.02, 0.012, 0xc8b898, 0.2, 0.014, 0.035, { rx: PI / 2, seg: 14 }));
      g.add(lathe([[0, 0], [0.006, 0.01], [0.004, 0.03], [0.001, 0.05]], 0xc0402e, -0.3, 0.006, 0.035, { rz: PI / 2, t: 0.0008 }));
      return settle(g);
    },
  });
  R('kosen-yubune', {
    name: '광천 여관의 탕(흰 탁수)', room: '11 鉱泉宿·滝壺', kind: 'floor', size: [2.4, 0.89, 2.0],
    desc: '鉱泉宿는 사실상 부락 공동탕, 남녀혼탕(九·十八). 8월 3일 あやか는 30분 가까이 탕에서 놀았다 — 「燃料節約で、とてもぬるい湯」, 泉質은 「白く濁っている」, 희미한 특이 냄새, 상처에 좋다는 말, 근처엔 모기가 없다(十九). 杉 널 湯船(2.0×1.6m, 깊이 0.6m), 대나무 湯口, 젖은 널 洗い場(고증 추정). 상태: o.steam 김.',
    build: (o = {}) => {
      const g = grp(), wm = boardMat('yubune', '#8a7458', 8), fm = boardMat('araiba', '#7a6a54', 10, { horiz: true, weather: true });
      g.add(B(2.4, 0.06, 2.0, 0xffffff, 0, 0.03, 0, { mat: fm }));
      [-1, 1].forEach((s) => { g.add(B(2.0, 0.66, 0.06, 0xffffff, -0.1, 0.39, -0.1 + s * 0.77, { mat: wm })); g.add(B(0.06, 0.66, 1.6, 0xffffff, -0.1 + s * 0.97, 0.39, -0.1, { mat: wm })); });
      [-1, 1].forEach((s) => { g.add(B(2.08, 0.04, 0.1, K.sugiD, -0.1, 0.74, -0.1 + s * 0.77)); g.add(B(0.1, 0.04, 1.6, K.sugiD, -0.1 + s * 0.97, 0.74, -0.1)); });
      g.add(B(1.88, 0.02, 1.48, 0xffffff, -0.1, 0.62, -0.1, { mat: MC.kosen || (MC.kosen = T.mat(0xd8d8cc, { transparent: true, opacity: 0.92 })), ink: false }));
      g.add(C(0.035, 0.035, 0.6, 0x8a9a4a, -1.1, 0.86, -0.6, { rx: PI / 2, seg: 10 }));
      g.add(C(0.008, 0.012, 0.2, 0xe8eeec, -1.1, 0.72, -0.3, { mat: gmat(0xe8eeec, 0.5), ink: false }));
      if (o.steam) [[-0.4, 0.2], [0.3, -0.3], [0.1, 0.4]].forEach(([x, z], i) => g.add(lump(0.5, 0.25, 0.4, 0xf4f4f0, x, 0.85 + i * 0.1, z, 361 + i, { amp: 0.4, mat: gmat(0xf4f4f0, 0.25), ink: false })));
      return settle(g);
    },
  });
  R('medicine-shelf', {
    name: '광천 여관 계산대의 약 선반', room: '11 鉱泉宿·滝壺', kind: 'wall', size: [1.2, 1.5, 0.35],
    desc: '부락 공동탕을 겸한 鉱泉宿는 잡화와 売薬도 판다. 선반 구석의 「ボール箱」에 옛 약 — 전쟁 전 재고 「カルモチン」은 이미 없다. 주인: 「なんでも百倍だから」, 「三月ほど前に…お由良婆さまさ…ねむり薬もあったそうな」(九). 그러나 お由良는 「カルモチン？　いいえ、そんな薬は」 하고 부인한다(十七) — 끝내 붉은 청어. 杉 3단 벽 선반, 유리 약병과 판지 상자들, 빈자리 하나(고증 추정).',
    build: () => {
      const g = grp(), sm = woodMat('kshelf2', '#8a6a48', 371), r = rng(372);
      [-1, 1].forEach((s) => g.add(B(0.03, 1.5, 0.35, 0xffffff, s * 0.585, 1.15, 0.175, { mat: sm })));
      [0.42, 0.9, 1.38, 1.88].forEach((y) => g.add(B(1.17, 0.025, 0.35, 0xffffff, 0, y, 0.175, { mat: sm })));
      g.add(B(1.17, 1.5, 0.01, K.sugiD, 0, 1.15, 0.005));
      [0.433, 0.913, 1.393].forEach((y, row) => {
        let x = -0.52;
        while (x < 0.5) {
          const kind = r(), wdt = 0.07 + r() * 0.1;
          if (row === 1 && x > 0.05 && x < 0.22) { x += 0.17; continue; }   // 빈자리(カルモチン)
          if (kind < 0.45) g.add(B(wdt, 0.08 + r() * 0.1, 0.12, [0xb8a070, 0xa89070, 0xc8b890, 0x8a7a5a][Math.floor(r() * 4)], x + wdt / 2, y + 0.06, 0.15, { t: 0.001 }));
          else g.add(lathe([[0, 0], [0.025, 0], [0.026, 0.08], [0.012, 0.1], [0.01, 0.12]], kind < 0.75 ? 0x6a4a2a : 0x6a8a7a, x + 0.03, y, 0.15, { mat: gmat(kind < 0.75 ? 0x6a4a2a : 0x6a8a7a, 0.75), t: 0.001 }));
          x += wdt + 0.02;
        }
      });
      g.add(lump(0.2, 0.04, 0.2, 0x8a8270, 0.13, 0.94, 0.15, 373, { amp: 0.1, mat: gmat(0x8a8270, 0.25), ink: false }));
      return g;
    },
  });
  R('old-medicine-box', {
    name: '판지 상자의 옛 약', room: '11 鉱泉宿·滝壺', kind: 'hand', size: [0.2, 0.2, 0.19],
    desc: '「棚の隅のボール箱」에 남은 전쟁 전 매약(九). 미안해진 ‘나’는 위장약과 구충제 따위를 샀다. 뚜껑을 연 판지 상자 안의 약 봉투와 작은 갈색 병, 바랜 상자 글씨 「胃腸藥」(글씨는 고증 추정).',
    build: () => {
      const g = grp(), bm = tmat('ballbox', 128, 64, (x, w, h) => { x.fillStyle = '#b8a07a'; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#7a6a4a', 2, 381, 0.1, 0.3); x.fillStyle = 'rgba(80,40,30,.7)'; x.font = `bold 20px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('위장약', w / 2, h / 2); });
      g.add(B(0.2, 0.07, 0.14, 0xffffff, 0, 0.035, 0, { mat: bm, t: 0.0015 }));
      const lid = piv(g, 0, 0.07, -0.07, { rx: -1.9 }); lid.add(B(0.2, 0.004, 0.14, 0xb8a07a, 0, 0.002, 0.07));
      [-0.06, -0.02, 0.02].forEach((x, i) => g.add(B(0.035, 0.06, 0.1, 0xe4dcc6, x, 0.045, 0.0, { rz: (i - 1) * 0.15, t: 0.0008 })));
      g.add(lathe([[0, 0], [0.016, 0], [0.016, 0.04], [0.008, 0.05], [0.008, 0.06]], 0x6a4a2a, 0.06, 0.004, 0.02, { mat: gmat(0x6a4a2a, 0.8), t: 0.001 }));
      return settle(g);
    },
  });
  R('powder-packet', {
    name: '약포지에 싼 가루약(용량 표시 없음)', room: '11 鉱泉宿·滝壺', kind: 'hand', size: [0.07, 0.004, 0.07],
    desc: '가루약은 薬包紙에 접어 팔고 건넸다 — 용량을 적은 라벨이 없는 봉지가 흔했다(고증 추정). 원작의 수면제는 종류도 출처도 적혀 있지 않고(六·十一절), 一馬가 ‘수면제’로 믿고 마신 것은 청산가리였다(二十八). 이 테마는 약 이름을 쓰지 않는다: 글자 없는 흰 薬包紙. 상태: o.open 펼쳐서 흰 가루가 보임(一馬 책상 위에 흩어진 흰 가루 장면).',
    build: (o = {}) => {
      const g = grp(), pm = T.mat(0xf2f0ea);
      if (o.open) {
        g.add(B(0.1, 0.0008, 0.1, 0xffffff, 0, 0.0004, 0, { mat: pm, ry: 0.3, t: 0.0004 }));
        [[-0.035, 0], [0.035, 0]].forEach(([x], i) => g.add(B(0.03, 0.0008, 0.1, 0xffffff, x, 0.003, 0, { mat: pm, rz: (i ? -1 : 1) * 0.25, ry: 0.3, t: 0.0004 })));
        g.add(lump(0.035, 0.006, 0.03, 0xfaf8f4, 0, 0.004, 0, 391, { amp: 0.5, ink: false }));
        g.add(lump(0.02, 0.002, 0.015, 0xfaf8f4, 0.05, 0.001, 0.05, 392, { amp: 0.6, ink: false }));
      } else {
        g.add(ext(shape([[-0.035, -0.02], [0.035, -0.02], [0.035, 0.02], [0.0, 0.035], [-0.035, 0.02]]), 0.003, 0xf2f0ea, 0, 0.0015, 0, { rx: -PI / 2, mat: pm, t: 0.0005 }));
        g.add(B(0.05, 0.0005, 0.002, 0xc8c4b8, 0, 0.0032, 0.0, { ink: false }));
      }
      return settle(g);
    },
  });
  R('takitsubo-cliff', {
    name: '미와산의 폭포 웅덩이(빈 수면)', room: '11 鉱泉宿·滝壺', kind: 'floor', size: [20.1, 6.8, 19.5],
    desc: '三輪神社 앞 계류가 골짜기 바닥에서 폭포가 되어 「百坪ぐらいの深いトロ」를 만든다. 사방이 깎아지른 바위, 햇빛이 드물게 들 만큼 깊이 패어 「碧の色」, 고요해 보이나 소용돌이가 여럿이라 수영도 낚시도 못 한다(十九). 秋子는 벼랑 위에서 떠밀렸다 — 시신은 만들지 않고 빈 수면과 소용돌이만. 비가 발자국을 지웠다. 18m 사방, 높이 6~7m 바위벽, 한쪽의 작은 폭포(고증 추정).',
    build: () => {
      const g = grp(), rm = rockMat(), r = rng(401);
      g.add(B(14, 0.05, 14, 0xffffff, 0, 0.025, 0, { mat: MC.deep || (MC.deep = T.mat(0x1f3d3a, { transparent: true, opacity: 0.92 })), ink: false }));
      for (let i = 0; i < 14; i++) {
        const a = i / 14 * PI * 2, rr = 7.6 + r() * 0.6, h = 5 + r() * 2;
        g.add(lump(4.2, h, 2.6, 0xffffff, Math.cos(a) * rr, h / 2, Math.sin(a) * rr, 402 + i, { amp: 0.3, ry: -a, mat: rm }));
      }
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 5.5), fallMat()); sh.position.set(0, 3.0, -6.4); g.add(sh);
      g.add(lump(1.6, 0.3, 0.9, 0xeef4f4, 0, 0.15, -5.9, 420, { amp: 0.4, mat: gmat(0xeef4f4, 0.7) }));
      [[1.5, 1.0, 1.2], [-2.5, -1.5, 0.9], [0.5, 3.0, 0.7]].forEach(([x, z, s]) => g.add(torus(s, 0.03, 0x6a8a86, x, 0.06, z, { rx: PI / 2, mat: gmat(0x8aaaa6, 0.5), ink: false, arc: PI * 1.6 })));
      [-2, 3].forEach((x, i) => g.add(lump(1.2, 0.5, 0.8, 0xffffff, x, 0.25, 5.8 - i, 421 + i, { amp: 0.3, mat: rm })));
      return settle(g);
    },
  });

  // ======================================================================
  // 12. 洋館 2층 一馬·あやか 부부의 방 — 결말
  // ======================================================================
  R('light-switch', {
    name: '전등 스위치(드러난 배선)', room: '12 一馬·あやか 부부의 방', kind: 'wall', size: [0.1, 0.5, 0.05],
    desc: '방 문 옆의 전등 스위치(원작 2-4 「電燈のスイッチ」). 새벽 4시 경찰이 창으로 들어왔을 때 전등은 꺼져 있어 손전등으로 비췄다(二十三) — あやか가 一馬를 죽인 뒤 껐다(二十八). 1930년대 둥근 도기 텀블러 스위치를 나무 받침에 달고, 천 감은 전선을 애자로 벽에 따라 올린 노출 배선(고증 추정). 높이 1.3m. 상태: o.on 켬.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.045, 0.045, 0.012, 0xffffff, 0, 1.3, 0.006, { rx: PI / 2, seg: 20, mat: woodMat('sw-base', '#5f4226', 411) }));
      g.add(C(0.032, 0.035, 0.025, 0xeeeae0, 0, 1.3, 0.025, { rx: PI / 2, seg: 20 }));
      g.add(B(0.01, 0.022, 0.012, 0x2a2420, 0, 1.3 + (o.on ? 0.006 : -0.006), 0.042, { rx: o.on ? -0.4 : 0.4, t: 0.001 }));
      g.add(C(0.0035, 0.0035, 0.45, 0x3a3228, 0, 1.55, 0.01, { seg: 6 }));
      [1.45, 1.7].forEach((y) => g.add(C(0.01, 0.01, 0.018, 0xeeeae0, 0, y, 0.009, { rx: PI / 2, seg: 10 })));
      return g;
    },
  });
  R('naisen-phone', {
    name: '내선 벽전화', room: '12 一馬·あやか 부부의 방', kind: 'wall', size: [0.3, 0.42, 0.15],
    desc: '一馬는 「室内電話」로 하녀를 불렀다 — 八重 대신 諸井가 왔다(八). 母屋의 하인 방과 이어진 1930년대 나무 상자 벽전화: 종 둘, 검은 수화기와 걸이, 호출 단추(고증 추정). 높이 1.4m.',
    build: () => {
      const g = grp(), wm = woodMat('phone-oak', '#6a4a2e', 421);
      g.add(B(0.22, 0.32, 0.1, 0xffffff, 0, 1.4, 0.05, { mat: wm }));
      [-0.05, 0.05].forEach((x) => g.add(lathe([[0, 0], [0.035, 0], [0.032, 0.02], [0, 0.03]], K.nickel, x, 1.6, 0.06, { rx: PI / 2, t: 0.001 })));
      g.add(C(0.012, 0.012, 0.012, K.black, 0, 1.3, 0.106, { rx: PI / 2, seg: 12 }));
      g.add(B(0.03, 0.04, 0.03, K.nickel, 0.12, 1.47, 0.06));
      g.add(tube([[0.135, 1.5, 0.08], [0.15, 1.42, 0.1], [0.14, 1.33, 0.09]], 0.014, K.black));
      g.add(C(0.024, 0.02, 0.03, K.black, 0.14, 1.53, 0.09)); g.add(C(0.024, 0.02, 0.03, K.black, 0.14, 1.3, 0.09));
      g.add(lathe([[0, 0], [0.025, 0], [0.03, 0.04], [0.022, 0.05]], K.black, 0, 1.47, 0.1, { rx: PI / 2, t: 0.001 }));
      return g;
    },
  });
  const erasedTex = () => tex('erased', 256, 182, (x, w, h) => {
    paperBG(x, w, h, '#efe8d4', 431, { age: 0.1, folds: [[0.2, 0.1, 0.8, 0.9]] });
    x.strokeStyle = 'rgba(160,70,50,.6)'; x.lineWidth = 1;
    const cw = w * 0.9 / 21, ch = h * 0.84 / 20, x0 = w * 0.05, y0 = h * 0.08;
    for (let c = 0; c < 21; c++) if (c !== 10) for (let r = 0; r < 20; r++) x.strokeRect(x0 + c * cw + 0.5, y0 + r * ch + 0.5, cw - 1, ch - 1);
    for (let c = 0; c < 9; c++) { scribble(x, x0 + (20 - c) * cw + cw / 2, y0, y0 + h * (0.3 + (c % 3) * 0.15), cw * 0.8, 432 + c, 'rgba(60,60,70,.35)'); x.strokeStyle = 'rgba(25,25,40,.8)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(x0 + (20 - c) * cw + cw * 0.2, y0); for (let k = 0; k < 8; k++) x.lineTo(x0 + (20 - c) * cw + cw * (k % 2 ? 0.8 : 0.2), y0 + k * h * 0.05); x.stroke(); }
    x.fillStyle = 'rgba(200,190,170,.5)'; speck(x, w, h, 30, '#d8d0c0', 3, 441, 0.3, 0.6);
  });
  R('erased-manuscript', {
    name: '가즈마가 쓰다 지운 원고', room: '12 一馬·あやか 부부의 방', kind: 'hand', size: [0.37, 0.012, 0.27],
    desc: '유서는 없었다. 一馬가 밤새 「書いては消し、書いては消した」 것은 판독 불가, 감식 중(二十三) — 원작도 그 내용을 말하지 않는다. 지우개로 문지르고 줄을 그어 지운 원고지 몇 장, 지우개 가루, 몽당연필(고증 추정).',
    build: () => {
      const g = grp();
      [[0, 0, 0.05], [-0.01, 0.0015, -0.04], [0.006, 0.003, 0.0]].forEach(([x, y, r], i) => g.add(flat(0.364, 0.257, i === 2 ? erasedTex() : genkoTex(false, 3), x, 0.001 + y, 0, { rz: r })));
      g.add(C(0.0035, 0.0035, 0.07, 0x3a5a3a, 0.12, 0.008, 0.08, { rz: PI / 2, ry: 0.5, seg: 6 }));
      g.add(B(0.03, 0.012, 0.018, 0xe8e0d0, -0.1, 0.01, 0.1, { ry: 0.3 }));
      return settle(g);
    },
  });
  R('torn-button', {
    name: '떨어진 파자마 단추', room: '12 一馬·あやか 부부의 방', kind: 'hand', size: [0.02, 0.004, 0.017],
    desc: '一馬의 시신엔 あやか가 할퀸 상처, 찢어진 파자마, 떨어진 가슴 단추(二十三) — 동반자살을 강요당한 격투처럼 꾸민 연출이었다(二十八). 흰 자개 네 구멍 단추(지름 15mm)와 끊긴 실(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.0075, 0.0075, 0.0025, 0xeeeae0, 0, 0.00125, 0, { seg: 20, t: 0.0005, mat: T.mat(0xeeeae0, { emissive: 0x18181a }) }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(C(0.0009, 0.0009, 0.003, 0x3a3a3a, a * 0.0018, 0.0013, b * 0.0018, { seg: 6, ink: false })));
      g.add(tube([[0.0, 0.003, 0.0], [0.006, 0.003, 0.004], [0.011, 0.002, 0.007]], 0.0005, 0xe8e4dc));
      return settle(g);
    },
  });
  R('emergency-ladder', {
    name: '비상용 사다리(창에 걸친 나무 사다리)', room: '12 一馬·あやか 부부의 방', kind: 'floor', size: [0.5, 5.25, 1.4],
    desc: '8월 8일 밤 아래층에선 警部와 南川 순사가 「非常用のハシゴ」를 준비해 정원을 감시했다. 새벽 4시 문이 잠겨 있자 八丁鼻가 내려가 사다리를 걸고 警部와 함께 「外から窓を叩きわって」 들어갔다(二十三). 길이 5.4m 杉 사다리(가로대 15), 2층 창턱에 기대 세운 모습(고증 추정). 뒤(−z)가 벽 쪽.',
    build: () => {
      const g = grp(), sm = woodMat('ladder', '#9a7a52', 451), L = 5.4, a = Math.atan2(1.3, 5.2);
      const p = piv(g, 0, 0, 0.65, { rx: -a });
      [-0.21, 0.21].forEach((x) => p.add(B(0.06, L, 0.08, 0xffffff, x, L / 2, 0, { mat: sm })));
      for (let i = 0; i < 15; i++) p.add(C(0.017, 0.017, 0.42, K.sugiD, 0, 0.3 + i * 0.34, 0, { rz: PI / 2, seg: 8 }));
      return settle(g);
    },
  });
  R('nightgown-hanger', {
    name: '아야카의 중국옷풍 잠옷(옷걸이)', room: '12 一馬·あやか 부부의 방', kind: 'wall', size: [0.55, 1.35, 0.1],
    desc: 'あやか의 잠옷은 「支那服に西洋風な加工をほどこした」 극도로 공들인 옷으로 열너댓 벌, 같은 것을 이틀 연속 입지 않고 하루 세 번 옷·머리·목걸이를 바꾼다(五). 벽 고리에 건 나무 옷걸이와 光沢 있는 비취색 공단 긴 잠옷(차이나 깃, 매듭단추, 수 놓은 꽃무늬, 고증 추정).',
    build: () => {
      const g = grp(), sm = tmat('qipao', 128, 256, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#2f6a5e'); gr.addColorStop(0.5, '#4a8a7a'); gr.addColorStop(1, '#2f6a5e'); x.fillStyle = gr; x.fillRect(0, 0, w, h); const r = rng(461); for (let i = 0; i < 14; i++) { const cx = r() * w, cy = r() * h; x.fillStyle = 'rgba(230,200,140,.7)'; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + Math.cos(k * 1.26) * 6, cy + Math.sin(k * 1.26) * 6, 4, 2, k * 1.26, 0, 7); x.fill(); } } });
      g.add(B(0.03, 0.03, 0.06, K.brassD, 0, 1.92, 0.03));
      g.add(tube([[-0.22, 1.82, 0.05], [0, 1.88, 0.05], [0.22, 1.82, 0.05]], 0.01, 0x8a6440));
      g.add(ext(shape([[-0.24, 0], [0.24, 0], [0.2, -0.3], [0.16, -0.5], [0.2, -1.25], [-0.2, -1.25], [-0.16, -0.5], [-0.2, -0.3]]), 0.04, 0xffffff, 0, 1.84, 0.05, { mat: sm, t: 0.002 }));
      g.add(B(0.1, 0.05, 0.05, 0x2f6a5e, 0, 1.85, 0.055));
      [1.72, 1.62, 1.52].forEach((y) => g.add(BL(0.007, 0xe6c88a, 0.06, y, 0.075)));
      return g;
    },
  });
  const telegramTex = () => tex('telegram', 364, 256, (x, w, h) => {
    paperBG(x, w, h, '#e8dfc6', 471, { age: 0.12 });
    x.strokeStyle = 'rgba(170,50,40,.85)'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 1; x.strokeRect(16, 16, w - 32, h - 32);
    x.fillStyle = 'rgba(170,50,40,.9)'; x.font = `bold 28px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('전  보', w / 2, 40);
    x.strokeStyle = 'rgba(170,50,40,.5)'; for (let y = 70; y < h - 30; y += 30) { x.beginPath(); x.moveTo(26, y); x.lineTo(w - 26, y); x.stroke(); }
    x.fillStyle = 'rgba(20,20,30,.9)'; x.font = `bold 21px ${FB}`; x.textAlign = 'left';
    ['세미마루 여주인 하녀', '예정대로', '첫차 출발'].forEach((s, i) => x.fillText(s, 34, 88 + i * 30));
  });
  R('telegram', {
    name: '‘세미마루’ 전보', room: '12 一馬·あやか 부부의 방', kind: 'hand', size: [0.182, 0.002, 0.128],
    desc: '巨勢의 친구가 보낸 전보: 「セミマルノオカミトジョチュウ、ヨテイノトオリ、イチバンニテタツ」(二十八). 「セミマル」(蝉丸)는 두 사람이 결혼 뒤 월 1~2회 반나절씩 만나던 도쿄 근교의 待合 이름 — 유일한 물증. 女将와 女中가 첫차로 출발해 저녁 5시에 도착한다는 이 전보가 범인의 자백을 대신한다. 붉은 테 電報 送達紙에 가타카나 손글씨(양식은 고증 추정).',
    build: () => grp(flat(0.182, 0.128, telegramTex(), 0, 0.001, 0)),
  });
  // @@END@@
})();
