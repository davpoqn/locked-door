// 〈외딴섬의 귀신〉 소품 — 원작: 孤島の鬼 (江戸川乱歩, 1929~30). 근거: research/originals/07-kotou-no-oni.md, design/themes/07-kotou-no-oni.md
// 무대: 大正13~14년(1924~25). 東京(丸の内·巣鴨·鎌倉·池袋·神田) → 紀州 남단 앞바다의 岩屋島(가공). 섬에는 전기가 없다.
// 원작에 치수가 없는 것은 다이쇼 말~쇼와 초기 일본의 실제 건축·생활 도구 치수로 정했다(설계서의 "고증 추정").
// 수위 원칙: 사람(피해자·丈五郎 부부·쌍둥이·저택에 갇힌 사람들)과 시신·학대 장면은 소품으로 만들지 않는다.
(() => {
  const T = G.Toon;
  const ID = '07-kotou-no-oni';
  G.PropLib.theme(ID, { title: '외딴섬의 귀신', desc: '大正14년(1925) 여름. 巣鴨의 입구 없는 방과 정오의 해변에서 시작해, 紀州 앞바다 岩屋島의 흰 土蔵과 그 아래 종유동 미로로 내려간다.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(실제 재료 색) ----------
  const K = {
    paper: 0xece5d2, paperY: 0xe0d3b2, washi: 0xe9e2cc, kraft: 0xa9865a,
    hinoki: 0xc8a676, hinokiO: 0xa8885e, sugi: 0x9a6d47, sugiD: 0x6d4b30, sugiG: 0x7d7166, keyaki: 0x80522f,
    oak: 0x8b6a40, oakD: 0x6a4f30, oldW: 0x6a5440, darkW: 0x4a3828, yaki: 0x2b2622, lacq: 0x231d1a, lacqR: 0x6a2a20,
    tatami: 0xbba56b, tatamiR: 0xa8845a, heri: 0x2c2a27,
    shojiF: 0xc9ad7f, fusumaF: 0x2d2420,
    juraku: 0xb39874, kabe: 0x9c8462, arakabe: 0x7a6345, shikkui: 0xe8e5dc, shikkuiO: 0xd5cfbf, kuro: 0x3a3836,
    kawara: 0x5a5d61, kawaraD: 0x404246,
    iron: 0x3a3937, ironD: 0x262524, rust: 0x6d4a33, brass: 0xb08d4a, brassD: 0x86693a, nickel: 0xaeb1b2, silver: 0xc4c3bd, steel: 0xb4b7ba,
    granite: 0x9d978c, graniteD: 0x7a756b, moss: 0x55603d, mossD: 0x3d4630,
    rock: 0x5e5850, rockD: 0x46413a, rockL: 0x7a7266,
    lime: 0xd2cbb8, limeD: 0xa9a08a, flow: 0xddd2b4, mud: 0x5f5446, water: 0x24343a,
    sand: 0xd6c7a1, sandD: 0xb9a881, soil: 0x5d4a37, soilD: 0x463728,
    gold: 0xcaa545, goldD: 0x9a7a2c,
    plaster: 0xebe7db, bronze: 0x584a33,
    straw: 0xc9b47a, strawD: 0xa48f58, bamboo: 0xa79a5c, bambooD: 0x857a45,
    glass: 0xbfd0cc, black: 0x1b1a1e, white: 0xe9e6dc,
    indigo: 0x2e3b52, indigoL: 0x52627a, beni: 0x8a3a32,
    blueP: 0x52738c, blueP2: 0x7a95a6, leaf: 0x34482e, leafD: 0x27381f, bark: 0x4e4236,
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
  const torus = (R0, r, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(R0, r, o.rs || 8, o.ts || 28, o.arc || PI * 2), c, x, y, z, Object.assign({ edges: false, t: Math.min(0.005, r * 0.5) }, o));
  function tube(pts, r, c, o = {}) {
    const v = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = v.length === 2 ? new THREE.LineCurve3(v[0], v[1]) : new THREE.CatmullRomCurve3(v);
    return M(new THREE.TubeGeometry(curve, o.ts || Math.max(2, (pts.length - 1) * 8), r, o.rs || 6, false), c, 0, 0, 0, Object.assign({ edges: false, t: Math.min(0.004, r * 0.5) }, o));
  }
  function shape(pts) { const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath(); return s; }
  const ext = (shp, depth, c, x, y, z, o = {}) => M(new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: false, curveSegments: o.cs || 8 }), c, x, y, z, Object.assign({ edges: true }, o));
  // 울퉁불퉁한 덩어리(돌·흙·천). 크기(sx,sy,sz)를 정확히 맞춘다.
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
  const lmat = (c) => MC['l' + c] || (MC['l' + c] = new THREE.MeshBasicMaterial({ color: c }));
  const lump = (sx, sy, sz, c, x, y, z, seed, o = {}) => M(lumpGeo(sx, sy, sz, seed, o.detail || 0, o.amp), c, x, y, z,
    Object.assign({ edges: false, t: tk(sx, sy, sz) * 0.7 }, o));
  const S = (w, h, t, x, y, z, o = {}) => T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));
  const flat = (w, d, t, x, y, z, o = {}) => S(w, d, t, x, y, z, Object.assign({ rx: -PI / 2 }, o));   // 바닥에 눕힌 종이(텍스처 위쪽 = 뒤 -z)
  const disc = (r, c, x, y, z, o = {}) => M(new THREE.CircleGeometry(r, o.seg || 28), c, x, y, z, Object.assign({ rx: -PI / 2, ink: false }, o));
  const glow = (c, w, h, d, x, y, z) => T.glow(c, w, h, d, x, y, z);
  const glowBall = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), lmat(c)); m.position.set(x, y, z); return m; };
  function raw(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = true; return m; }
  function bbOf(g) {
    g.updateWorldMatrix(true, true);
    const bb = new THREE.Box3();
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    return bb;
  }
  function centerXZ(g) {
    const bb = bbOf(g), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
    g.children.forEach((c) => { c.position.x -= cx; c.position.z -= cz; });
    return g;
  }
  function groundY(g) {   // 맨 아래를 y=0 에 맞춘다
    const bb = bbOf(g);
    g.children.forEach((c) => { c.position.y -= bb.min.y; });
    return g;
  }

  // ---------- 텍스처 ----------
  const FM = '"Gowun Batang",serif';   // 한글 명조(표면 글자가 모두 한국어)
  const FG = '"Gowun Dodum",sans-serif';
  const FB = '"Gowun Batang",serif';   // 붓글씨 자리(한글은 바탕체로)
  const FE = '"Courier New",Courier,monospace';
  const FS = 'Georgia,"Times New Roman",serif';
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  const bmatT = (key, w, h, draw) => MC['bt' + key] || (MC['bt' + key] = new THREE.MeshBasicMaterial({ map: tex(key, w, h, draw) }));   // 스스로 밝은 면(불 켠 종이·창밖 풍경)
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  function paperBG(x, w, h, col, seed, o = {}) {
    x.fillStyle = col; x.fillRect(0, 0, w, h);
    speck(x, w, h, Math.round(w * h / 900), o.speck || '#8c7d5e', 1.6, seed, 0.04, 0.14);
    const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(90,70,40,${o.age || 0.22})`);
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
      x.save(); x.translate(cx + dx, y + dy); x.rotate(rot + (ch === 'ー' ? PI / 2 : 0)); x.scale(sc, sc); x.fillText(ch, 0, 0); x.restore();
      y += size * gap * ((ch === '、' || ch === '。') ? 0.7 : 1);
    }
    return y;
  }
  // 긴 글을 세로 단으로 나눠 오른쪽에서 왼쪽으로 쓴다
  function vblock(x, s, right, top, size, perCol, colGap, o = {}) {
    const cols = [];
    for (let i = 0; i < s.length; i += perCol) cols.push(s.slice(i, i + perCol));
    cols.forEach((c, i) => vtext(x, c, right - i * colGap, top, size, Object.assign({}, o, { seed: (o.seed || 3) + i * 17 })));
    return cols.length;
  }
  function scribble(x, cx, y0, y1, size, seed, col = 'rgba(30,25,20,.55)') {   // 읽히지 않는 흐린 글씨 한 줄
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, size * 0.08);
    for (let y = y0; y < y1; y += size * (0.9 + r() * 0.4)) {
      x.beginPath(); x.moveTo(cx - size * 0.35 + r() * size * 0.2, y);
      for (let k = 0; k < 3; k++) x.lineTo(cx + (r() - 0.5) * size * 0.8, y + r() * size * 0.7);
      x.stroke();
    }
  }
  function grainLines(x, x0, w, h, n, seed, col = 'rgba(40,25,10,.22)') {
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = 1;
    for (let k = 0; k < n; k++) { const gx = x0 + 2 + r() * (w - 4); x.beginPath(); x.moveTo(gx, 0); x.bezierCurveTo(gx + 4, h * 0.3, gx - 4, h * 0.6, gx + 1, h); x.stroke(); }
  }
  // 판재(세로 널). o.horiz 면 가로 널(下見板)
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
      if (o.nails) { x.fillStyle = '#2a2420'; [0.1, 0.9].forEach((f) => { x.beginPath(); x.arc(i * pw + pw / 2, f * h, 2.2, 0, 7); x.fill(); }); }
      if (o.lap) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(i * pw + pw - 5, 0, 5, h); }
    }
    x.restore();
    if (o.weather) speck(x, w, h, 260, '#2f2a25', 2.4, n + 5, 0.05, 0.22);
    if (o.peel) {   // 벗겨진 칠
      x.fillStyle = o.peel;
      for (let i = 0; i < 40; i++) { const px = r() * w, py = r() * h; x.globalAlpha = 0.7; x.beginPath(); x.ellipse(px, py, 3 + r() * 14, 2 + r() * 6, r() * 3, 0, 7); x.fill(); }
      x.globalAlpha = 1;
    }
  });
  const woodMat = (key, base, seed = 3) => tmat('wood-' + key, 128, 128, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 14, seed); speck(x, w, h, 40, '#1d140c', 1.2, seed, 0.05, 0.15);
  });
  const plasterMat = (key, base, peel, seed, o = {}) => tmat('plaster-' + key, 512, 512, (x, w, h) => {
    const r = rng(seed); x.fillStyle = base; x.fillRect(0, 0, w, h);
    speck(x, w, h, 500, '#8e877b', 1.4, seed, 0.04, 0.12);
    for (let i = 0; i < 22; i++) {   // 빗물 줄 얼룩
      const gx = r() * w, gr = x.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(80,76,68,0)'); gr.addColorStop(0.25, `rgba(80,76,68,${0.08 + r() * 0.14})`); gr.addColorStop(1, 'rgba(80,76,68,0)');
      x.fillStyle = gr; x.fillRect(gx, 0, 3 + r() * 16, h);
    }
    for (let i = 0; i < peel; i++) {   // 벗겨진 자리 — 거친 흙벽(荒壁)이 드러난다
      const cx = r() * w, cy = r() * h, rr = 10 + r() * 46;
      x.fillStyle = o.under || '#7d6648'; x.beginPath();
      for (let k = 0; k < 11; k++) { const a = k / 11 * PI * 2, q = rr * (0.55 + r() * 0.7); x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q * 0.8); }
      x.closePath(); x.fill(); x.strokeStyle = 'rgba(70,55,38,.7)'; x.lineWidth = 2; x.stroke();
      x.strokeStyle = 'rgba(160,140,100,.4)'; x.lineWidth = 1;
      for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(cx - rr * 0.5, cy - rr * 0.3 + k * rr * 0.2); x.lineTo(cx + rr * 0.5, cy - rr * 0.25 + k * rr * 0.2); x.stroke(); }   // 짚여물 자국
    }
    if (o.stain) {   // 큰 빗물 샌 얼룩(神田 셋방)
      for (let i = 0; i < 3; i++) {
        const cx = w * (0.3 + r() * 0.4), cy = h * (0.1 + r() * 0.3), rr = 90 + r() * 80;
        const g = x.createRadialGradient(cx, cy, rr * 0.2, cx, cy, rr);
        g.addColorStop(0, 'rgba(110,80,45,.28)'); g.addColorStop(0.85, 'rgba(110,80,45,.16)'); g.addColorStop(1, 'rgba(90,60,30,.45)');
        x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rr, rr * 1.3, 0.2, 0, 7); x.fill();
      }
    }
  });
  const tileMat = (key, rows, cols, seed = 4) => tmat('tile-' + key, 256, 256, (x, w, h) => {
    const r = rng(seed); x.fillStyle = '#4a4d51'; x.fillRect(0, 0, w, h);
    const rh = h / rows, cw = w / cols;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const v = r();
      if (v < 0.03) { x.fillStyle = '#2a2622'; x.fillRect(j * cw, i * rh, cw, rh); continue; }   // 빠진 기와 자리
      const g = x.createLinearGradient(j * cw, 0, j * cw + cw, 0);
      const base = v < 0.3 ? 88 : v < 0.7 ? 96 : 104;
      g.addColorStop(0, `rgb(${base - 24},${base - 22},${base - 18})`); g.addColorStop(0.5, `rgb(${base + 12},${base + 14},${base + 18})`); g.addColorStop(1, `rgb(${base - 30},${base - 28},${base - 24})`);
      x.fillStyle = g; x.fillRect(j * cw + 1, i * rh + 1, cw - 2, rh - 3);
      x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(j * cw, i * rh + rh - 3, cw, 3);
    }
    speck(x, w, h, 90, '#a8a46a', 3, seed + 1, 0.1, 0.35);   // 이끼·지의류
  });
  const stoneMat = (key, base, seed, moss, side) => tmat('stone-' + key + (side ? '-d' : ''), 256, 256, (x, w, h) => {
    const r = rng(seed); x.fillStyle = '#2c2a26'; x.fillRect(0, 0, w, h);
    let y = 0;
    while (y < h) {
      const rh = 22 + r() * 26; let xx = -r() * 30;
      while (xx < w) {
        const cw = 30 + r() * 46, v = (r() - 0.5) * 30;
        const c = new THREE.Color(base); const R0 = Math.max(0, Math.min(255, c.r * 255 + v)), G0 = Math.max(0, Math.min(255, c.g * 255 + v)), B0 = Math.max(0, Math.min(255, c.b * 255 + v));
        x.fillStyle = `rgb(${R0 | 0},${G0 | 0},${B0 | 0})`;
        x.beginPath(); x.moveTo(xx + 3, y + 2 + r() * 3); x.lineTo(xx + cw - 2, y + 2 + r() * 4); x.lineTo(xx + cw - 3 - r() * 4, y + rh - 2); x.lineTo(xx + 2 + r() * 4, y + rh - 3); x.closePath(); x.fill();
        xx += cw;
      }
      y += rh;
    }
    speck(x, w, h, 200, '#1a1916', 1.6, seed + 2, 0.08, 0.25);
    if (moss) { speck(x, w, h, 120, '#4f5d36', 9, seed + 3, 0.25, 0.6); speck(x, w, h, 80, '#6b7a44', 4, seed + 4, 0.3, 0.6); }
  }, side ? { side: THREE.DoubleSide } : undefined);
  const limeMat = (key, seed, side) => tmat('lime-' + key, 512, 512, (x, w, h) => {   // 석회암 동굴 벽: 희고 울퉁불퉁, 젖은 줄
    const r = rng(seed); x.fillStyle = '#cfc8b5'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { const v = r(); x.fillStyle = v < 0.5 ? 'rgba(236,230,214,.55)' : 'rgba(150,140,120,.25)'; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 40, 4 + r() * 18, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 30; i++) { const gx = r() * w; x.fillStyle = `rgba(90,82,66,${0.1 + r() * 0.2})`; x.fillRect(gx, 0, 2 + r() * 8, h); }   // 물 흐른 자국
    x.strokeStyle = 'rgba(240,232,210,.45)'; x.lineWidth = 2;
    for (let i = 0; i < 40; i++) { const y = r() * h; x.beginPath(); x.moveTo(0, y); for (let k = 0; k <= 8; k++) x.lineTo(k * w / 8, y + Math.sin(k + i) * 6); x.stroke(); }   // 흐름돌(유석) 주름
    speck(x, w, h, 400, '#5f584a', 1.5, seed + 1, 0.08, 0.3);
    if(key==='cave'){
      // Overlapping flows in the cave keep the paper-white trail legible.
      x.fillStyle='#2c2925b8';x.fillRect(0,0,w,h);
      for(let i=0;i<65;i++){
        const px=r()*w,py=r()*h;
        x.beginPath();x.moveTo(px,py);
        for(let j=1;j<8;j++)x.lineTo(px+j*3+r()*7,py+j*4+r()*3);
        x.strokeStyle=i%3?'#211e1a52':'#b6a78b44';x.lineWidth=.5+r()*2;x.stroke();
      }
    }
  }, side ? { side: THREE.DoubleSide } : undefined);
  const mudMat = (key, base, seed, wet) => tmat('mud-' + key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    speck(x, w, h, 500, '#2e2820', 2.2, seed, 0.1, 0.35); speck(x, w, h, 200, '#a49478', 1.6, seed + 1, 0.08, 0.25);
    if (wet) { const r = rng(seed + 2); for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(30,40,42,.35)'; x.beginPath(); x.ellipse(r() * w, r() * h, 8 + r() * 30, 5 + r() * 14, r() * 3, 0, 7); x.fill(); } }
  });
  const sandMat = () => tmat('sand', 256, 256, (x, w, h) => {
    x.fillStyle = '#d6c7a1'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 900, '#8c7c5a', 1.2, 61, 0.1, 0.35); speck(x, w, h, 300, '#f2e8cc', 1.2, 62, 0.2, 0.5);
  });
  const strawMat = (key, seed) => tmat('straw-' + key, 128, 128, (x, w, h) => {
    x.fillStyle = '#c3ad72'; x.fillRect(0, 0, w, h);
    const r = rng(seed); x.lineWidth = 1;
    for (let i = 0; i < 160; i++) { x.strokeStyle = r() < 0.5 ? 'rgba(120,96,50,.5)' : 'rgba(235,220,170,.5)'; const y = r() * h; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + (r() - 0.5) * 6); x.stroke(); }
  });
  const tatamiMat = (faded) => tmat(faded ? 'tatami-red' : 'tatami', 256, 512, (x, w, h) => {
    x.fillStyle = faded ? '#987854' : '#ab995e'; x.fillRect(0, 0, w, h);
    // Uneven bundles are still readable at the small top-down scale.
    const weft=rng(172);
    for(let x0=0;x0<w;x0+=16){
      x.fillStyle=weft()<.5?'#6a703f48':'#dbc67d42';x.fillRect(x0,0,16,h);
      for(let v=0;v<h;v+=6){
        x.fillStyle=weft()<.5?'#53462255':'#fff2b544';x.fillRect(x0+1,v,13,1.3);
      }
    }
    const bloom=x.createRadialGradient(w*.54,h*.53,9,w*.54,h*.53,h*.52);
    bloom.addColorStop(0,'#f5d49439');bloom.addColorStop(.64,'#c9b48110');
    bloom.addColorStop(.99,'#413c298a');x.fillStyle=bloom;x.fillRect(0,0,w,h);
    // Light catches the rush bundle on one side of each warp thread.
    for(let j=0;j<h;j+=3)for(let a=0;a<w;a+=16){
      x.fillStyle=(j/3+a/16)%2?'#f0db9966':'#3c321d3d';
      x.fillRect(a,j,14.5,1.1);
      x.fillStyle='#382e1e48';x.fillRect(a+14,j,2,.9);
    }
    const edge=x.createLinearGradient(0,0,w,0);
    for(const [at,c] of [[0,'#392a1cad'],[.09,'#2f271018'],[.63,'#fbda9b18'],[.96,'#3b311a39'],[1,'#312212a7']])edge.addColorStop(at,c);
    x.fillStyle=edge;x.fillRect(0,0,w,h);
    for (let y = 0; y < h; y += 4) { x.fillStyle = (y / 4) % 2 ? 'rgba(0,0,0,.07)' : 'rgba(255,245,210,.07)'; x.fillRect(0, y, w, 4); }
    x.strokeStyle = 'rgba(70,55,30,.25)'; x.lineWidth = 1;
    for (let xx = 8; xx < w; xx += 16) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); }
    if (faded) { speck(x, w, h, 120, '#6a4a2a', 3, 9, 0.08, 0.2); const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(60,40,20,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  });

  // ---------- 일본 가옥 부재 ----------
  // 障子 한 짝: 框 + 종이(살 무늬는 텍스처). o.koshi 면 아래 60cm가 널(腰高障子)
  const shojiPaper = (torn) => tmat(torn ? 'shoji-torn' : 'shoji', 128, 256, (x, w, h) => {
    x.fillStyle = '#ebe5d2'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 60, '#a89c80', 2, torn ? 5 : 4, 0.05, 0.14);
    x.fillStyle = '#b89a6c';
    for (let i = 1; i < 4; i++) x.fillRect(i * w / 4 - 1.5, 0, 3, h);
    for (let i = 1; i < 10; i++) x.fillRect(0, i * h / 10 - 1.5, w, 3);
    if (torn) { x.fillStyle = 'rgba(40,30,20,.85)'; x.beginPath(); x.ellipse(w * 0.3, h * 0.72, 9, 6, 0.4, 0, 7); x.fill(); }
  });
  function shojiLeaf(w, h, o = {}) {
    const g = grp(), fw = 0.03, d = 0.03, kh = o.koshi ? 0.6 : 0.06;
    [-1, 1].forEach((s) => g.add(B(fw, h, d, K.shojiF, s * (w / 2 - fw / 2), h / 2, 0)));
    g.add(B(w - 2 * fw, 0.035, d, K.shojiF, 0, h - 0.0175, 0));
    if (o.koshi) {
      g.add(B(w - 2 * fw, kh - 0.03, 0.012, 0xffffff, 0, (kh - 0.03) / 2 + 0.015, 0, { mat: boardMat('koshi', '#8a6a46', 3, { weather: true }) }));
      g.add(B(w - 2 * fw, 0.03, d, K.shojiF, 0, kh, 0)); g.add(B(w - 2 * fw, 0.03, d, K.shojiF, 0, 0.015, 0));
    } else g.add(B(w - 2 * fw, kh, d, K.shojiF, 0, kh / 2, 0));
    const ph = h - 0.035 - kh;
    g.add(B(w - 2 * fw, ph, 0.003, 0xffffff, 0, kh + ph / 2, 0, { mat: shojiPaper(o.torn), t: 0.001, edges: false }));
    return g;
  }
  const fusumaPaper = () => tmat('fusuma', 128, 256, (x, w, h) => {
    x.fillStyle = '#cbbd98'; x.fillRect(0, 0, w, h);
    const r = rng(17); x.strokeStyle = 'rgba(150,130,90,.35)'; x.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const cx = r() * w, cy = r() * h; x.beginPath(); x.arc(cx, cy, 10, PI, 0); x.arc(cx + 18, cy, 8, PI, 0); x.stroke(); }   // 엷은 구름무늬
    speck(x, w, h, 120, '#8a7a5a', 2, 18, 0.05, 0.15);
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(70,50,30,.15)'); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(70,50,30,.2)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  function fusumaLeaf(w, h, hand = 1) {
    const g = grp(), f = 0.02, d = 0.02;
    g.add(B(w - 2 * f, h - 2 * f, d * 0.8, 0xffffff, 0, h / 2, 0, { mat: fusumaPaper() }));
    [-1, 1].forEach((s) => g.add(B(f, h, d, K.fusumaF, s * (w / 2 - f / 2), h / 2, 0)));
    [f / 2, h - f / 2].forEach((y) => g.add(B(w - 2 * f, f, d, K.fusumaF, 0, y, 0)));
    [-1, 1].forEach((s) => g.add(C(0.028, 0.028, 0.006, K.brassD, hand * (w / 2 - 0.09), 0.86, s * 0.011, { rx: PI / 2, seg: 16, t: 0.002 })));   // 引手
    return g;
  }
  // 敷居·鴨居와 두 짝 미닫이. leaf(w,h) 는 한 짝을 돌려주는 함수
  function slidingPair(leaf, o = {}) {
    const g = grp(), W = 1.82, H = 1.73, lw = 0.93;
    g.add(B(W, 0.045, 0.105, K.hinokiO, 0, 0.0225, 0.0525));
    g.add(B(W, 0.045, 0.105, K.hinokiO, 0, 0.045 + H + 0.0225, 0.0525));
    [0.032, 0.073].forEach((z) => g.add(B(W, 0.002, 0.006, 0x5a4630, 0, 0.0455, z - 0.02, { ink: false })));
    const a = leaf(lw, H, -1), b = leaf(lw, H, 1);
    a.position.set(-W / 2 + lw / 2, 0.045, 0.032);
    b.position.set(o.open ? -W / 2 + lw / 2 + 0.04 : W / 2 - lw / 2, 0.045, 0.073);
    g.add(a, b);
    return g;
  }
  const amadoMat = () => boardMat('amado', '#7a6b5c', 6, { weather: true });
  function amadoLeaf(w, h) {
    const g = grp();
    g.add(B(w, h, 0.02, 0xffffff, 0, h / 2, 0, { mat: amadoMat() }));
    [0.12, h / 2, h - 0.12].forEach((y) => g.add(B(w - 0.04, 0.035, 0.014, K.sugiD, 0, y, -0.017)));   // 안쪽 띠장(桟)
    g.add(B(0.022, 0.07, 0.016, K.hinokiO, w / 2 - 0.06, 0.08, -0.028));   // クルル(落とし)
    return g;
  }

  // ======================================================================
  // 0. 丸の内 S・K商会 사무실 (1924 가을)
  // ======================================================================
  R('typist-desk', {
    name: '타이피스트 책상', room: '0 S・K商会 사무실', kind: 'floor', size: [1.07, 0.71, 0.66],
    desc: '初代가 「少し猫背になって」 앉던 견습 타이피스트 자리(思出の一夜). 원작에 생김새는 없다 — 1920년대 사무용 골든오크 한쪽 서랍장 책상, 타자기 때문에 보통 책상(74cm)보다 낮은 71cm(고증 추정). 오른쪽 서랍 셋, 놋쇠 손잡이.',
    build: () => {
      const g = grp(), top = 0.71, om = woodMat('oak', '#8b6a40', 5);
      g.add(B(1.07, 0.03, 0.66, 0xffffff, 0, top - 0.015, 0, { mat: om }));
      g.add(B(0.42, 0.62, 0.6, 0xffffff, 0.305, 0.36, 0, { mat: om }));
      for (let i = 0; i < 3; i++) {
        const y = 0.16 + i * 0.19;
        g.add(B(0.38, 0.17, 0.015, K.oakD, 0.305, y, 0.3075));
        g.add(B(0.07, 0.016, 0.02, K.brass, 0.305, y + 0.03, 0.323, { t: 0.003 }));
      }
      g.add(B(0.44, 0.05, 0.62, K.darkW, 0.305, 0.025, 0));
      [-0.28, 0.28].forEach((z) => g.add(B(0.05, top - 0.03, 0.05, K.oakD, -0.5, (top - 0.03) / 2, z)));
      g.add(B(0.05, 0.05, 0.56, K.oakD, -0.5, 0.12, 0));
      g.add(B(0.6, 0.32, 0.02, K.oakD, -0.2, 0.5, -0.29));
      return at(g, -0.15, top, 0.05);
    },
  });

  const higuchiTex = () => tex('higuchi', 512, 662, (x, w, h) => {
    paperBG(x, w, h, '#f1ede2', 5, { age: 0.08 });
    x.fillStyle = '#2b2733'; x.font = `bold 15px ${FE}`; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const r = rng(8);
    for (let i = 0; i < 12; i++) {
      const s = i < 11 ? 'HIGUCHI HIGUCHI HIGUCHI HIGUCHI HIGUCHI' : 'HIGUCHI HIGUCHI HIGU';
      for (let k = 0; k < s.length; k++) { x.globalAlpha = 0.6 + r() * 0.4; x.fillText(s[k], 40 + k * 10.6, 90 + i * 26 + (r() - 0.5) * 1.2); }
    }
    x.globalAlpha = 1;
  });
  R('typewriter', {
    name: '영문 타자기', room: '0 S・K商会 사무실', kind: 'floor', size: [0.47, 0.41, 0.33],
    desc: '初代가 「HIGUCHI」를 무늬처럼 쳐 둔 타자기(思出の一夜). 1920년대 사무실 표준인 앞치기식 4단 자판 타자기(고증 추정): 검은 칠 무쇠 몸통, 흰 자판 42개, 고무 플래튼, 리본 스풀 둘, 니켈 줄바꿈 레버. 상호명은 넣지 않았다. 상태: o.cover 이면 퇴근 뒤 덮개를 씌운 모습(사건 다음 날 「タイプライタアの覆いもとれていなかった」), 아니면 HIGUCHI 종이가 끼워져 있다.',
    build: (o = {}) => {
      const g = grp(), bk = K.black;
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(C(0.012, 0.012, 0.01, 0x2a2a2a, sx * 0.13, 0.005, sz * 0.13, { seg: 8 }))));
      g.add(B(0.3, 0.025, 0.3, bk, 0, 0.0225, 0));
      g.add(B(0.3, 0.13, 0.2, bk, 0, 0.1, -0.05));
      g.add(B(0.3, 0.05, 0.12, bk, 0, 0.06, 0.1, { rx: 0.35 }));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 11 - (r === 3 ? 1 : 0); c++) {
        g.add(C(0.0075, 0.0075, 0.006, 0xe6e0cf, -0.13 + c * 0.026 + r * 0.006, 0.074 + r * 0.012, 0.15 - r * 0.026, { seg: 10, t: 0.0015 }));
      }
      g.add(B(0.2, 0.012, 0.02, 0x2a2a2a, 0, 0.05, 0.172));
      g.add(B(0.4, 0.04, 0.07, bk, 0, 0.205, -0.08));
      g.add(C(0.024, 0.024, 0.4, 0x1c1c1c, 0, 0.235, -0.07, { rz: PI / 2 }));
      [-1, 1].forEach((s) => g.add(C(0.02, 0.02, 0.025, 0x2a2a2a, s * 0.2125, 0.235, -0.07, { rz: PI / 2 })));
      g.add(tube([[-0.2, 0.24, -0.04], [-0.235, 0.27, 0.0], [-0.22, 0.29, 0.05]], 0.005, K.nickel));
      [-1, 1].forEach((s) => { g.add(C(0.032, 0.032, 0.01, 0x2a2a2a, s * 0.1, 0.17, 0.0)); g.add(C(0.026, 0.026, 0.012, 0x3a2036, s * 0.1, 0.171, 0)); });
      g.add(B(0.3, 0.01, 0.004, 0x9c7a32, 0, 0.12, 0.051, { ink: false }));
      g.add(B(0.16, 0.05, 0.03, 0x2a2a2a, 0, 0.18, 0.03));   // 활자 가이드
      if (o.cover) g.add(lump(0.46, 0.3, 0.36, 0x26262a, 0, 0.16, 0, 77, { amp: 0.12 }));
      else g.add(S(0.216, 0.16, higuchiTex(), 0, 0.33, -0.095, { rx: -0.25 }));
      return g;
    },
  });
  R('higuchi-letterpaper', {
    name: 'HIGUCHI를 친 레터페이퍼', room: '0 S・K商会 사무실', kind: 'hand', size: [0.216, 0.002, 0.279],
    desc: '思出の一夜 「HIGUCHI, HIGUCHI, HIGUCHI……と模様みたいに」 타자한 레터용지(레터 판 216×279mm, 고증 추정). 첫 단서 — 初代의 진짜 성은 樋口. 상태: o.crumpled 이면 初代가 얼굴을 붉히며 뽑아 구겨 버린 공 모양.',
    build: (o = {}) => {
      const g = grp();
      if (o.crumpled) g.add(lump(0.075, 0.06, 0.07, 0xf1ede2, 0, 0.03, 0, 15, { detail: 1, amp: 0.5 }));
      else g.add(flat(0.216, 0.279, higuchiTex(), 0, 0.001, 0));
      return g;
    },
  });
  R('soroban', {
    name: '주판(17자리)', room: '0 S・K商会 사무실', kind: 'hand', size: [0.32, 0.022, 0.092],
    desc: '회계 클러크인 화자의 주판. 古道具屋の客 — 주판에 놓던 어떤 숫자에서 칠보 꽃병 한 쌍의 기억이 떠오른다. 다이쇼 시대 표준인 윗알 1·아랫알 5의 五つ玉(4알식은 1938년 이후), 17자리, 흑단색 틀, 대나무 살(고증 추정).',
    build: () => {
      const g = grp(), L = 0.32, D = 0.092, n = 17, pitch = 0.0176, beam = -0.014;
      for (const sign of [-1, 1]) {
        g.add(B(L, .02, .008, K.lacq, 0, .011, sign * (D/2-.004)));
        g.add(B(.01, .02, D-.016, K.lacq, sign * (L/2-.005), .011, 0));
      }
      g.add(B(L-.02, .016, .006, K.lacq, 0, .011, beam));
      // Five lower beads must fit between the beam and the frame even when
      // none are engaged. Use the four journal columns, not printed figures.
      const lower = [1, 0, 2, 3], upper = [false, true, false, true];
      const profile = [[0,-.0036],[.0032,-.0036],[.0075,-.0006],[.0075,.0006],[.0032,.0036],[0,.0036]];
      const beads = [0x653821, 0xb36c30].map(color =>
        lathe(profile, color, 0, 0, 0, { rx: PI/2, seg: 12, ink: false }));
      for (let i=0; i<n; i++) {
        const x=(i-8)*pitch, j=i-(n-4), on=lower[j] || 0;
        g.add(C(.0012, .0012, D-.016, K.bamboo, x, .011, 0, {rx:PI/2, seg:6, ink:false}));
        const bead=(z,active)=>{
          const b=beads[active?1:0].clone();
          b.position.set(x,.011,z); g.add(b);
        };
        bead(upper[j] ? -.02065 : -.0338, upper[j]);
        for(let k=0;k<5;k++) {
          bead(k<on ? -.00735 + k*.0074 : .03425-(4-k)*.0074, k<on);
        }
      }
      g.add(C(.0025,.0025,.001,0xf8e6b6,8*pitch,.0195,beam,{ink:false,seg:14}));
      // Only the recentered inspection copy needs to face the hand camera.
      g.addEventListener('added', function facePage() {
        g.removeEventListener('added', facePage);
        if (g.userData.spaceEntry || !g.userData.propDef) return;
        g.rotation.set(0.695, 0.355, 0, 'YXZ');
        g.position.applyEuler(g.rotation);
      });
      return g;
    },
  });

  // ======================================================================
  // 1. 변두리 호텔 방 (1924~25, 첫날밤의 스케치)
  // ======================================================================
  R('hotel-bed', {
    name: '호텔의 넓은 침대', room: '1 변두리 호텔 방', kind: 'floor', size: [1.42, 1.19, 1.99],
    desc: '「広いベッド」에 둘이 걸터앉아 다리만 흔들며 한 시간 가까이 말이 없었다(思出の一夜). 다이쇼 시대 일본 양식 호텔의 검은 칠 무쇠 파이프 더블 침대(폭 4자 반), 놋쇠 꼭지, 흰 시트와 회갈색 담요(고증 추정).',
    build: () => {
      const g = grp(), W = 1.37, L = 1.95;
      [[-1, -1, 1.15], [1, -1, 1.15], [-1, 1, 0.85], [1, 1, 0.85]].forEach(([sx, sz, h]) => {
        g.add(C(0.02, 0.02, h, K.black, sx * W / 2, h / 2, sz * L / 2, { seg: 10 }));
        g.add(BL(0.03, K.brass, sx * W / 2, h + 0.02, sz * L / 2));
      });
      [[-1, 1.12, 0.72], [1, 0.82, 0.55]].forEach(([sz, y1, y2]) => {
        [y1, y2].forEach((y) => g.add(C(0.014, 0.014, W, K.black, 0, y, sz * L / 2, { rz: PI / 2, seg: 8 })));
        for (let i = 1; i < 7; i++) g.add(C(0.008, 0.008, y1 - y2, K.black, -W / 2 + i * W / 7, (y1 + y2) / 2, sz * L / 2, { seg: 6 }));
      });
      [-1, 1].forEach((s) => g.add(B(0.03, 0.06, L, K.black, s * (W / 2 - 0.01), 0.38, 0)));
      g.add(B(W - 0.05, 0.17, L - 0.06, 0xd8d2c0, 0, 0.495, 0));
      g.add(B(W - 0.02, 0.03, L - 0.5, 0x8a7a68, 0, 0.59, 0.2));
      g.add(B(W - 0.02, 0.006, 0.35, 0xeeeae0, 0, 0.607, -0.12));
      [-0.33, 0.33].forEach((x) => g.add(lump(0.55, 0.14, 0.36, 0xf0ece2, x, 0.65, -0.74, 31 + x * 10, { amp: 0.15 })));
      return g;
    },
  });
  R('hotel-wall-window', {
    name: '얼룩진 벽지와 내리닫이 창', room: '1 변두리 호텔 방', kind: 'wall', size: [2.4, 2.6, 0.18],
    desc: '「壁紙にしみのある陰気な部屋」(思出の一夜). 폭 2.4m 벽 한 칸: 칙칙한 갈색 덩굴무늬 벽지에 물 얼룩, 허리널(징두리)과 그림걸이 몰딩, 가운데 내리닫이 창(0.9×1.4m, 창턱 0.85m), 바랜 붉은 벨벳 커튼(고증 추정). 창밖은 밤.',
    build: () => {
      const g = grp();
      const wp = tmat('hotel-paper', 256, 256, (x, w, h) => {
        x.fillStyle = '#8f7d62'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(70,58,40,.5)'; x.lineWidth = 3;
        for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(i * 64 + 32, k * 64 + 32, 18, 0.2, 2.8); x.stroke(); x.beginPath(); x.arc(i * 64 + 32, k * 64 + 10, 8, 3, 6); x.stroke(); }
        const r = rng(44);
        for (let i = 0; i < 3; i++) { const cx = r() * w, cy = r() * h * 0.6, g2 = x.createRadialGradient(cx, cy, 5, cx, cy, 50); g2.addColorStop(0, 'rgba(70,50,25,.3)'); g2.addColorStop(1, 'rgba(70,50,25,0)'); x.fillStyle = g2; x.fillRect(0, 0, w, h); }
      });
      const ww = 0.9, wh = 1.4, sill = 0.85;
      g.add(B((2.4 - ww) / 2, 2.6, 0.04, 0xffffff, -(ww / 2 + (2.4 - ww) / 4), 1.3, 0.02, { mat: wp }));
      g.add(B((2.4 - ww) / 2, 2.6, 0.04, 0xffffff, (ww / 2 + (2.4 - ww) / 4), 1.3, 0.02, { mat: wp }));
      g.add(B(ww, sill, 0.04, 0xffffff, 0, sill / 2, 0.02, { mat: wp }));
      g.add(B(ww, 2.6 - sill - wh, 0.04, 0xffffff, 0, sill + wh + (2.6 - sill - wh) / 2, 0.02, { mat: wp }));
      g.add(B(2.4, 0.9, 0.02, 0x5a4532, 0, 0.45, 0.05));
      g.add(B(2.4, 0.04, 0.03, 0x4a3828, 0, 0.92, 0.06));
      g.add(B(2.4, 0.03, 0.03, 0x4a3828, 0, 2.3, 0.055));
      g.add(B(ww, wh, 0.01, 0x1c2430, 0, sill + wh / 2, 0.01, { ink: false }));
      [[-ww / 2 - 0.04, 0.08, wh + 0.08], [ww / 2 + 0.04, 0.08, wh + 0.08]].forEach(([x, w, h]) => g.add(B(w, h, 0.05, 0xcfc6b0, x, sill + wh / 2, 0.065)));
      g.add(B(ww + 0.16, 0.08, 0.05, 0xcfc6b0, 0, sill + wh + 0.04, 0.065));
      g.add(B(ww + 0.2, 0.04, 0.12, 0xcfc6b0, 0, sill - 0.02, 0.08));
      [sill + wh * 0.25, sill + wh * 0.75].forEach((y, k) => {
        g.add(B(ww - 0.04, 0.04, 0.03, 0xcfc6b0, 0, y + wh * 0.25 - 0.02, 0.04 + k * 0.03));
        g.add(B(ww - 0.04, 0.04, 0.03, 0xcfc6b0, 0, y - wh * 0.25 + 0.02, 0.04 + k * 0.03));
        g.add(B(0.025, wh / 2 - 0.04, 0.025, 0xcfc6b0, 0, y, 0.04 + k * 0.03));
      });
      [-1, 1].forEach((s) => {
        for (let i = 0; i < 4; i++) g.add(C(0.04, 0.05, 2.0, 0x6e2e2c, s * (ww / 2 + 0.12 + i * 0.07), 1.25, 0.14, { seg: 8 }));
      });
      g.add(C(0.012, 0.012, 1.6, K.brassD, 0, 2.27, 0.15, { rz: PI / 2 }));
      return g;
    },
  });
  R('hotel-table', {
    name: '둥근 탁자', room: '1 변두리 호텔 방', kind: 'floor', size: [0.6, 0.7, 0.6],
    desc: '보이가 문 열쇠와 渋茶를 놓고 나간 탁자(思出の一夜). 지름 60cm 마호가니 외다리 탁자(고증 추정). 위에 hotel-tea-tray, hotel-key, hotel-inkstand 를 올린다.',
    build: () => {
      const g = grp(), mh = woodMat('mahog', '#5b2f22', 7);
      g.add(C(0.3, 0.3, 0.025, 0xffffff, 0, 0.6875, 0, { mat: mh, seg: 32 }));
      g.add(C(0.26, 0.26, 0.05, 0x4a2418, 0, 0.65, 0, { seg: 32 }));
      g.add(lathe([[0.04, 0], [0.05, 0.05], [0.03, 0.15], [0.045, 0.3], [0.03, 0.45], [0.04, 0.6], [0.0, 0.62]], 0x4a2418, 0, 0.0, 0));
      for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; g.add(B(0.05, 0.05, 0.26, 0x4a2418, Math.sin(a) * 0.13, 0.04, Math.cos(a) * 0.13, { ry: a, rx: 0.1 })); }
      return at(g, 0, 0.7, 0);
    },
  });
  R('hotel-tea-tray', {
    name: '쟁반의 떫은 엽차(질주전자와 찻잔)', room: '1 변두리 호텔 방', kind: 'hand', size: [0.3, 0.2, 0.3],
    desc: '「ボーイがドアの鍵と渋茶を置いて行ってしまうと」(思出の一夜). 검은 칠 둥근 쟁반, 대나무 손잡이 土瓶, 진한 엽차가 담긴 湯呑 둘(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.15, 0.145, 0.015, K.lacq, 0, 0.0075, 0, { seg: 28 }));
      g.add(lathe([[0, 0], [0.06, 0.005], [0.075, 0.04], [0.07, 0.08], [0.045, 0.1], [0.03, 0.11], [0, 0.112]], 0x7a5a3e, -0.04, 0.015, -0.03));
      g.add(C(0.006, 0.01, 0.06, 0x7a5a3e, 0.03, 0.08, -0.03, { rz: -1.0, seg: 8 }));
      g.add(torus(0.06, 0.004, K.bamboo, -0.04, 0.15, -0.03, { arc: PI, rx: 0, ry: PI / 2 }));
      [[0.06, 0.06], [0.07, -0.06]].forEach(([x, z]) => {
        g.add(lathe([[0, 0], [0.028, 0], [0.034, 0.07], [0.03, 0.07], [0.024, 0.005], [0, 0.005]], 0xd8cfb6, x, 0.015, z, { mat: dmat(0xd8cfb6) }));
        g.add(disc(0.029, 0x5c6a2e, x, 0.07, z));
      });
      return g;
    },
  });
  R('hotel-key', {
    name: '호텔 방 열쇠', room: '1 변두리 호텔 방', kind: 'hand', size: [0.16, 0.008, 0.04],
    desc: '보이가 탁자에 두고 간 문 열쇠(思出の一夜). 놋쇠 막대열쇠에 타원형 번호패(번호 「七號」는 고증 추정 — 원작에 방 번호 없음).',
    build: () => {
      const g = grp();
      const tag = tex('keytag', 128, 72, (x, w, h) => { x.fillStyle = '#b08d4a'; x.fillRect(0, 0, w, h); x.fillStyle = '#4a3a1a'; x.font = `bold 34px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('7호', w / 2, h / 2 + 2); });
      g.add(C(0.003, 0.003, 0.07, K.brass, -0.015, 0.004, 0, { rz: PI / 2, seg: 8 }));
      g.add(torus(0.009, 0.0025, K.brass, -0.056, 0.004, 0, { rx: PI / 2 }));
      g.add(B(0.012, 0.004, 0.01, K.brass, 0.017, 0.004, 0.007));
      g.add(torus(0.006, 0.0012, K.brassD, -0.068, 0.004, 0, { rx: PI / 2 }));
      const plate = M(new THREE.CircleGeometry(0.02, 24), K.brass, 0.035, 0.004, -0.0, { rx: -PI / 2, ink: false, mat: T.mat(0xffffff, { map: tag }) });
      plate.scale.x = 2.0; g.add(plate);
      return centerXZ(g);
    },
  });
  R('hotel-inkstand', {
    name: '비치 펜과 잉크스탠드', room: '1 변두리 호텔 방', kind: 'hand', size: [0.22, 0.07, 0.1],
    desc: '화자가 「ホテルの用箋と備えつけのペン」으로 해안 풍경을 그린 펜(思出の一夜). 나무 받침의 각진 유리 잉크병과 펜대(쇠 펜촉)(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.18, 0.018, 0.1, K.oakD, 0, 0.009, 0));
      g.add(B(0.05, 0.045, 0.05, 0x9fb0ac, -0.05, 0.0405, 0, { mat: gmat(0x9fb0ac, 0.6) }));
      g.add(B(0.044, 0.02, 0.044, 0x1a1a30, -0.05, 0.029, 0, { ink: false }));
      g.add(C(0.012, 0.012, 0.012, 0x2a2a2a, -0.05, 0.068, 0));
      g.add(C(0.004, 0.0035, 0.15, 0x3a2a20, 0.04, 0.024, 0.02, { rz: PI / 2, ry: 0.1, seg: 8 }));
      g.add(C(0.0035, 0.001, 0.02, K.steel, 0.124, 0.024, 0.011, { rz: PI / 2, ry: 0.1, seg: 6 }));
      return g;
    },
  });
  const coastTex = (pencil) => tex(pencil ? 'coast-pencil' : 'coast-pen', 400, 560, (x, w, h) => {
    paperBG(x, w, h, pencil ? '#efe9da' : '#f2eee3', pencil ? 21 : 22, { age: 0.12, folds: pencil ? null : [[0.5, 0, 0.5, 1], [0, 0.5, 1, 0.5]] });
    if (!pencil) { x.strokeStyle = '#8a7a5a'; x.lineWidth = 1; x.beginPath(); x.moveTo(30, 40); x.lineTo(w - 30, 40); x.stroke(); x.beginPath(); x.moveTo(30, 44); x.lineTo(w - 30, 44); x.stroke(); }
    x.strokeStyle = pencil ? 'rgba(70,70,74,.85)' : '#24263a'; x.lineWidth = pencil ? 1.4 : 1.8; x.lineCap = 'round';
    const L = (pts) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
    L([[30, 300], [w - 30, 300]]);   // 수평선
    L([[40, 270], [80, 252], [120, 246], [160, 252], [190, 262], [215, 270], [240, 276]]);   // 소가 엎드린 모양의 곶
    L([[60, 262], [70, 250], [84, 247]]);
    for (let i = 0; i < 6; i++) L([[50 + i * 30, 285 + (i % 2) * 4], [70 + i * 30, 285 + (i % 2) * 4]]);
    L([[40, 380], [w - 40, 372]]); L([[40, 396], [w - 40, 388]]);   // 토담(만리장성처럼 길게)
    for (let k = 0; k < 18; k++) L([[44 + k * 18, 380 - k * 0.45], [44 + k * 18, 396 - k * 0.45]]);
    L([[120, 360], [175, 330], [230, 322], [285, 330], [340, 360]]);   // 새가 날개를 편 듯한 母屋 지붕
    L([[150, 345], [150, 372]]); L([[310, 345], [310, 372]]);
    x.strokeRect(255, 300, 70, 70); L([[250, 300], [290, 282], [330, 300]]);   // 흰 큰 土蔵
    x.strokeRect(272, 318, 12, 10);
    for (let i = 0; i < 9; i++) L([[20 + i * 44, h - 40], [44 + i * 44, h - 92 - (i % 3) * 18], [64 + i * 44, h - 40]]);   // 앞쪽 바위산 중턱
    if (pencil) { x.fillStyle = 'rgba(60,60,64,.8)'; x.font = `16px ${FG}`; x.textAlign = 'left'; x.fillText('소', 110, 236); }
  });
  R('coast-sketch', {
    name: '호텔 용전의 해안 스케치', room: '1 변두리 호텔 방 / 4 鎌倉 洋館', kind: 'hand', size: [0.18, 0.002, 0.26],
    desc: '初代의 기억을 화자가 「ホテルの用箋に…備えつけのペンで」 그린 그림(思出の一夜). 바위산 중턱에서 본 경치: 만리장성 같은 토담, 큰 새가 날개를 편 듯한 母屋 지붕, 흰 큰 土蔵, 바다 저편 「牛の臥た形」의 곶. 용전 180×260mm, 잉크 펜 선(고증 추정). 深山木에게 건너간 뒤 행방불명 — 섬의 岩屋島 실경과 맞춰 보는 열쇠. 상태: o.folded 이면 안주머니에 넣으려 네 겹으로 접은 모습.',
    build: (o = {}) => {
      const g = grp();
      if (o.folded) { for (let i = 0; i < 4; i++) g.add(B(0.09, 0.0006, 0.13, 0xf2eee3, 0.002 * i, 0.0004 + i * 0.0007, 0.002 * i, { t: 0.0005 })); g.add(flat(0.09, 0.13, coastTex(false), 0.006, 0.0032, 0.006)); }
      else g.add(flat(0.18, 0.26, coastTex(false), 0, 0.001, 0));
      return g;
    },
  });
  R('tourmaline-ring', {
    name: '전기석 반지', room: '1 변두리 호텔 방 / 2 木崎家', kind: 'hand', size: [0.021, 0.027, 0.007],
    desc: '화자가 한 달 월급을 털어 산, 初代의 탄생석 電気石(토르말린) 반지(異様なる恋). 日比谷公園 벤치에서 끼워 줬다. 가는 금 고리에 분홍 토르말린 하나(색은 고증 추정).',
    build: () => {
      const g = grp();
      g.add(torus(0.0095, 0.0011, K.gold, 0, 0.0105, 0, { rs: 6, ts: 32 }));
      g.add(C(0.003, 0.0025, 0.002, K.gold, 0, 0.021, 0, { seg: 8, ink: false }));
      g.add(lump(0.0065, 0.005, 0.0065, 0xc7708a, 0, 0.0245, 0, 3, { ink: false, amp: 0.1 }));
      return g;
    },
  });
  R('tesage-bag', {
    name: '하쓰요의 손가방', room: '1 변두리 호텔 방 / 2 木崎家', kind: 'hand', size: [0.25, 0.27, 0.08],
    desc: '初代가 늘 들고 다니며 「命から二番目に大切な」 系図帳을 넣어 두던 手提袋(異様なる恋). 사건 밤 월급이 든 채 책상 위에 있다가 범인이 가져갔다(入口のない部屋). 1920년대 양장·화장 겸용의 놋쇠 틀 입맞춤 잠금 가방, 갈색 가죽(고증 추정).',
    build: () => {
      const g = grp();
      g.add(lump(0.25, 0.17, 0.075, 0x5a3a26, 0, 0.085, 0, 12, { amp: 0.06 }));
      g.add(B(0.2, 0.012, 0.02, K.brass, 0, 0.17, 0));
      [-1, 1].forEach((s) => g.add(BL(0.007, K.brass, s * 0.006, 0.183, 0, { t: 0.001 })));
      g.add(torus(0.07, 0.005, 0x4a2e1e, 0, 0.18, 0, { arc: PI }));
      return g;
    },
  });

  // ======================================================================
  // 2. 巣鴨宮仲 木崎家 — 입구 없는 방 (1925.6.25 새벽)
  // ======================================================================
  const pillarMat = () => woodMat('sugi-pillar', '#8e6440', 9);
  R('shinkabe-wall', {
    name: '기둥이 드러난 흙벽 한 칸 모듈', room: '2 木崎家 / 7 神田 探偵本部 / 8 諸戸屋敷', kind: 'wall', size: [1.925, 2.42, 0.155],
    desc: '기둥이 드러나는 일본식 真壁 벽 한 칸(기둥 중심 간격 1間=1.82m, 3寸5分 기둥, 천장고 2.42m, 長押 1.87m, 고증 추정). 聚楽풍 모래벽, 畳寄せ, 回り縁, 長押의 놋쇠 釘隠し. 원작: 木崎家 「壁は完全だし」(入口のない部屋), 神田 셋방 「大きな雨漏りのしみのある壁」(乃木将軍の秘密). 상태: o.stain 이면 빗물 샌 큰 얼룩(神田), o.old 면 벗겨진 자리가 있는 낡은 벽(諸戸屋敷), o.nageshi = false 면 長押 없음(부엌·뒷방).',
    build: (o = {}) => {
      const g = grp(), H = 2.42;
      const wm = plasterMat(o.stain ? 'juraku-stain' : (o.old ? 'juraku-old' : 'juraku'), o.stain ? '#a89070' : '#b39874', o.old ? 6 : 0, o.stain ? 71 : 72, { stain: !!o.stain, under: '#6d5638' });
      [-1, 1].forEach((s) => g.add(B(0.105, H, 0.105, 0xffffff, s * 0.91, H / 2, 0.0525, { mat: pillarMat() })));
      g.add(B(1.715, H - 0.09, 0.06, 0xffffff, 0, 0.04 + (H - 0.09) / 2, 0.045, { mat: wm }));
      g.add(B(1.715, 0.04, 0.02, K.sugiD, 0, 0.02, 0.085));
      if (o.nageshi !== false) {
        g.add(B(1.925, 0.09, 0.04, K.sugi, 0, 1.87, 0.125));
        [-1, 1].forEach((s) => g.add(C(0.02, 0.02, 0.01, K.brassD, s * 0.91, 1.87, 0.15, { rx: PI / 2, seg: 12, t: 0.002 })));
      }
      g.add(B(1.925, 0.05, 0.05, K.sugiD, 0, H - 0.025, 0.08));
      return g;
    },
  });
  R('tatami-mat', {
    name: '다다미 한 장', room: '2 木崎家 / 7 神田 / 9 土蔵 위층', kind: 'floor', size: [0.88, 0.056, 1.76],
    desc: '도쿄의 江戸間 다다미(0.88×1.76m, 두께 5.5cm, 고증 추정), 검은 무명 縁. 玄関 4畳半·茶の間 6畳·奥の間 6畳(入口のない部屋), 神田 셋방의 「赤茶けた畳」, 土蔵 위층 「畳が十枚」(人外境便り)를 이것으로 깐다. 상태: o.faded 이면 붉게 바랜 다다미.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.88, 0.055, 1.76, 0xffffff, 0, 0.0275, 0, { mat: tatamiMat(!!o.faded) }));
      const edge=tmat('indigo-hemp',32,512,(c,w,h)=>{
        c.fillStyle='#202329';c.fillRect(0,0,w,h);
        for(const i of [2,6,25,29]){c.fillStyle=i===6||i===25?'#766246':'#b9a379';c.fillRect(i,0,1.5,h)}
        for(let y=0;y<h;y+=20){
          c.strokeStyle='#645c4c';c.lineWidth=1.5;c.beginPath();c.moveTo(8,y);
          c.lineTo(16,y+9);c.lineTo(24,y);c.stroke();
        }
      });
      [-1,1].forEach(s=>g.add(B(.032,.056,1.76,0xffffff,s*(.44-.016),.028,0,{mat:edge})));
      return g;
    },
  });
  R('kizaki-front', {
    name: '기자키 집 앞면(격자문·격자창·처마 등)', room: '2 木崎家', kind: 'wall', size: [2.95, 2.72, 0.69],
    desc: '巣鴨宮仲, 이웃 古道具屋와 한 동(一棟)을 나눠 쓰는 단층 長屋의 木崎家 쪽 앞면 1間半. 원작: 드나드는 곳은 「表の格子戸」, 그 밖엔 「厳重に釘づけになった格子窓」, 처마 軒燈 불빛 아래 낯선 노인이 서서 안을 엿보았다(怪老人·入口のない部屋 — 노인의 외모는 단서로 쓰지 않는다). 두 짝 格子戸(폭 1間, 높이 1.7m), 내민 격자창(出格子) 살 7개와 못 머리, 판자 차양 위 기와, 문기둥 표찰과 軒燈 유리의 「木崎」는 고증 추정. 상태: o.open 이면 격자문 한 짝을 연다, o.lit 이면 軒燈이 켜진다.',
    build: (o = {}) => {
      const g = grp(), H = 2.55;
      const pm = woodMat('kizaki-pillar', '#6a5038', 11), wall = plasterMat('nagaya', '#c4b9a2', 2, 23);
      g.add(B(2.835, 0.1, 0.12, K.darkW, 0, 0.05, 0.06));
      [-1.365, 0.455, 1.365].forEach((x) => g.add(B(0.105, H, 0.105, 0xffffff, x, H / 2, 0.0525, { mat: pm })));
      const lat = tmat('koshido', 128, 256, (x, w, h) => { x.fillStyle = '#1d1915'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a5c3e'; for (let i = 0; i < 12; i++) x.fillRect(4 + i * 10.4, 0, 5, h); x.fillStyle = '#6a4e34'; [0.33, 0.66].forEach((f) => x.fillRect(0, f * h - 3, w, 6)); });
      const door = (w, h) => {
        const d = grp();
        d.add(B(w - 0.06, h - 0.1, 0.018, 0xffffff, 0, h / 2, 0, { mat: lat }));
        [-1, 1].forEach((s) => d.add(B(0.03, h, 0.03, K.sugiD, s * (w / 2 - 0.015), h / 2, 0)));
        d.add(B(w - 0.06, 0.05, 0.03, K.sugiD, 0, 0.025, 0)); d.add(B(w - 0.06, 0.05, 0.03, K.sugiD, 0, h - 0.025, 0));
        return d;
      };
      const dw = 0.93, dh = 1.7, d1 = door(dw, dh), d2 = door(dw, dh);
      d1.position.set(o.open ? -0.0625 - 0.03 : -0.8475, 0.1, 0.035); d2.position.set(-0.0625, 0.1, 0.072);
      g.add(d1, d2);
      g.add(B(1.715, 0.06, 0.1, K.sugiD, -0.455, 1.83, 0.055));
      g.add(B(1.715, 0.69, 0.05, 0xffffff, -0.455, 2.205, 0.04, { mat: wall }));
      g.add(B(0.805, 0.75, 0.03, 0xffffff, 0.91, 0.475, 0.03, { mat: boardMat('shitami', '#6f6152', 6, { horiz: true, weather: true, lap: true }) }));
      g.add(B(0.805, 0.92, 0.01, 0x2e2a24, 0.91, 1.31, 0.02, { ink: false }));
      g.add(B(0.86, 0.04, 0.2, K.sugiD, 0.91, 0.87, 0.1)); g.add(B(0.86, 0.04, 0.2, K.sugiD, 0.91, 1.77, 0.1));
      for (let i = 0; i < 7; i++) {
        const x = 0.58 + i * 0.11;
        g.add(B(0.03, 0.86, 0.03, K.sugiD, x, 1.32, 0.18));
        [0.87, 1.77].forEach((y) => g.add(B(0.008, 0.008, 0.004, K.ironD, x, y, 0.2015, { ink: false })));
      }
      g.add(B(0.805, 0.76, 0.05, 0xffffff, 0.91, 2.17, 0.04, { mat: wall }));
      g.add(B(2.95, 0.035, 0.62, K.sugiD, 0, 2.58, 0.32, { rx: 0.2 }));
      g.add(B(2.95, 0.05, 0.6, 0xffffff, 0, 2.625, 0.32, { rx: 0.2, mat: tileMat('kizaki', 6, 16, 5) }));
      [-1.3, 1.3].forEach((x) => g.add(B(0.06, 0.08, 0.55, K.sugiD, x, 2.5, 0.3)));
      const plate = tex('hyosatsu', 64, 192, (x, w, h) => { x.fillStyle = '#d6c6a0'; x.fillRect(0, 0, w, h); speck(x, w, h, 40, '#6a5a3a', 1.5, 3); x.fillStyle = '#222'; x.font = `bold 46px ${FM}`; vtext(x, '기자키', w / 2, 52, 46); });
      g.add(B(0.07, 0.21, 0.012, 0xffffff, 0.455, 1.5, 0.111, { mat: T.mat(0xffffff, { map: plate }) }));
      const lanT = (lit) => (lit ? bmatT : tmat)(lit ? 'kento-lit' : 'kento', 128, 160, (x, w, h) => { x.fillStyle = lit ? '#f4dc9a' : '#d9d3c0'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2018'; x.font = `bold 42px ${FM}`; vtext(x, '기자키', w / 2, 36, 42); });
      g.add(tube([[-0.455, 2.4, 0.105], [-0.455, 2.42, 0.25], [-0.455, 2.38, 0.38]], 0.007, K.ironD));
      g.add(B(0.18, 0.24, 0.18, 0xffffff, -0.455, 2.2, 0.38, { mat: lanT(!!o.lit) }));
      g.add(C(0.02, 0.15, 0.06, K.ironD, -0.455, 2.35, 0.38, { seg: 4, ry: PI / 4 }));
      g.add(B(0.2, 0.02, 0.2, K.ironD, -0.455, 2.07, 0.38));
      return g;
    },
  });
  R('genkan-step', {
    name: '현관 흙바닥과 마루 턱', room: '2 木崎家', kind: 'floor', size: [1.82, 0.43, 1.22],
    desc: '格子戸 안쪽 三和土 土間과 4畳半으로 오르는 높이 42cm의 上がり框. 원작: 마루 밑이 밖으로 드러난 곳 하나가 「玄関の靴脱ぎの所」이고 「厚い板でふさいであって」 뗀 흔적이 없다(入口のない部屋). 그 두꺼운 蹴込み板에 못 머리, 靴脱ぎ石 위에 나막신 한 켤레(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(1.82, 0.02, 0.6, 0x77726a, 0, 0.01, 0.3));
      g.add(lump(0.62, 0.18, 0.38, K.granite, 0.15, 0.09 + 0.02, 0.26, 41, { amp: 0.12 }));
      g.add(B(1.82, 0.12, 0.12, 0xffffff, 0, 0.36, -0.06, { mat: woodMat('keyaki', '#7a4a28', 31) }));
      g.add(B(1.82, 0.28, 0.04, 0xffffff, 0, 0.16, -0.04, { mat: boardMat('kekomi', '#5a4430', 4, { nails: true, horiz: true }) }));
      g.add(B(1.82, 0.03, 0.5, 0xffffff, 0, 0.405, -0.37, { mat: boardMat('toritsugi', '#a8885e', 5, { horiz: true }) }));
      [-0.06, 0.06].forEach((dx) => {
        g.add(B(0.1, 0.02, 0.22, 0xa8885e, 0.15 + dx, 0.235, 0.26));
        [-0.06, 0.06].forEach((dz) => g.add(B(0.09, 0.035, 0.015, 0x8a6a44, 0.15 + dx, 0.21, 0.26 + dz)));
        g.add(tube([[0.15 + dx - 0.03, 0.246, 0.3], [0.15 + dx, 0.262, 0.2], [0.15 + dx + 0.03, 0.246, 0.3]], 0.004, 0x6a2a2a));
      });
      return g;
    },
  });
  R('shoji-pair', {
    name: '장지문 두 짝(문지방·상인방)', room: '2 木崎家 茶の間↔台所', kind: 'wall', size: [1.82, 1.82, 0.105],
    desc: '茶の間와 부엌 사이 「障子一重」(入口のない部屋). 1間 폭에 두 짝, 안목 높이 5尺7寸(1.73m), 가로살이 촘촘한 横繁 障子(고증 추정). 상태: o.open 이면 한 짝을 열어 겹친다, o.torn 이면 종이에 구멍.',
    build: (o = {}) => slidingPair((w, h) => shojiLeaf(w, h, { torn: o.torn }), o),
  });
  R('katteguchi', {
    name: '부엌문 장지문 두 짝과 버팀막대', room: '2 木崎家 台所', kind: 'wall', size: [1.82, 1.82, 0.47],
    desc: '부엌 뒤쪽 「二枚の障子の勝手口」(入口のない部屋). 아래 60cm가 널인 腰高障子 두 짝. 문단속은 당시 長屋 관행대로 버팀막대(心張り棒)를 질렀다(고증 추정) — 사건 아침 「表口も裏口も中から締りがしてあった」. 상태: o.open 이면 막대를 치우고 한 짝을 연다.',
    build: (o = {}) => {
      const g = slidingPair((w, h) => shojiLeaf(w, h, { koshi: true }), o);
      if (!o.open) g.add(tube([[0.3, 0.02, 0.45], [0.3, 0.8, 0.095]], 0.014, 0x8a6a44));
      return g;
    },
  });
  R('fusuma-pair', {
    name: '맹장지 두 짝', room: '2 木崎家 茶の間↔奥の間', kind: 'wall', size: [1.82, 1.82, 0.105],
    desc: '어머니가 6시에 열고 初代의 침실을 들여다본 「茶の間の襖」(入口のない部屋). 엷은 구름무늬 鳥の子 종이, 검은 칠 縁, 둥근 놋쇠 引手(고증 추정). 상태: o.open 이면 한 짝을 연다.',
    build: (o = {}) => slidingPair((w, h, s) => fusumaLeaf(w, h, s), o),
  });
  R('engawa-amado', {
    name: '툇마루와 덧문·나무 빗장·두껍닫이', room: '2 木崎家 奥の間', kind: 'floor', size: [3.79, 1.89, 0.94],
    desc: '初代의 방(奥の間 6畳)이 안뜰에 면한 縁側. 원작: 「雨戸は一枚一枚クルルがあって中途ではずせない」, 이웃 2~3명이 열 때도 잠겨 있었다(入口のない部屋). 縁板 1間半(2.73m)×폭 3尺, 바깥 두 줄 敷居에 덧문 석 장(각 0.92×1.73m), 안쪽 띠장마다 아래쪽에 クルル(落とし), 끝에 戸袋(고증 추정). 상태: o.open 이면 덧문을 모두 戸袋에 넣는다(아침 6시 「雨戸のすき間」의 빛은 조명으로).',
    build: (o = {}) => {
      const g = grp(), run = 2.73, H = 1.73, lw = 0.92;
      g.add(B(run, 0.03, 0.9, 0xffffff, 0, 0.015, 0, { mat: boardMat('engawa', '#a8885e', 7, { horiz: true }) }));
      g.add(B(run + 0.95, 0.04, 0.1, K.hinokiO, 0.475, 0.05, 0.4));
      g.add(B(run + 0.95, 0.06, 0.1, K.hinokiO, 0.475, 0.07 + H + 0.03, 0.4));
      g.add(B(0.95, 1.85, 0.13, 0xffffff, run / 2 + 0.475, 0.965, 0.42, { mat: amadoMat() }));
      if (!o.open) for (let i = 0; i < 3; i++) { const lf = amadoLeaf(lw, H); lf.position.set(-run / 2 + lw / 2 + i * 0.905, 0.07, 0.4); g.add(lf); }
      g.add(B(0.105, 1.89, 0.105, K.sugiD, -run / 2 - 0.0525, 0.945, 0.4));
      return g;
    },
  });
  const wireMat = () => tmat('kanaami', 256, 64, (x, w, h) => {
    x.fillStyle = '#0d0b09'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#8a8a86'; x.lineWidth = 1.2;
    for (let i = -h; i < w + h; i += 9) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i + h, 0); x.lineTo(i, h); x.stroke(); }
  });
  R('engawa-wire-skirt', {
    name: '툇마루 밑의 철망', room: '2 木崎家 안뜰 쪽', kind: 'wall', size: [1.82, 0.5, 0.1],
    desc: '縁側 밑을 안뜰에서 본 모습(높이는 안뜰 땅 기준). 원작: 「縁側の下は犬猫の入らぬ様に一面に金網が張ってある」, 최근 뗀 흔적 없음(入口のない部屋). 縁框, 床束 둘과 束石, 마름모 철망(고증 추정). 안뜰 흙은 축축하고 발자국이 없다.',
    build: () => {
      const g = grp(), wire = wireMat();
      g.add(B(1.82, 0.1, 0.1, K.sugiD, 0, 0.45, 0.05));
      [-0.6, 0.6].forEach((x, k) => { g.add(B(0.08, 0.36, 0.08, K.sugiD, x, 0.22, 0.05)); g.add(lump(0.18, 0.08, 0.09, K.granite, x, 0.04, 0.05, 50 + k)); });
      g.add(B(1.82, 0.4, 0.004, 0xffffff, 0, 0.2, 0.098, { mat: wire, edges: false }));
      return g;
    },
  });
  R('kururu-latch', {
    name: '덧문의 나무 빗장(확대)', room: '2 木崎家 奥の間', kind: 'hand', size: [0.16, 0.2, 0.06],
    desc: '덧문 아래 모서리와 敷居 한 토막. 띠장에 박은 못을 축으로 나무 빗장이 돌아 내려가 敷居 구멍에 꽂힌다(「クルル」, 고증 추정의 구조). 밖에서는 손이 닿지 않아 덧문을 중간에서 뗄 수 없다. 상태: o.open 이면 빗장을 돌려 올린 상태(기본은 잠김).',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.16, 0.04, 0.06, K.hinoki, 0, 0.02, 0));
      g.add(C(0.007, 0.007, 0.002, 0x0a0806, 0.04, 0.0405, 0.012, { ink: false, seg: 10 }));
      g.add(B(0.16, 0.16, 0.02, 0xffffff, 0, 0.12, -0.012, { mat: amadoMat() }));
      g.add(B(0.16, 0.025, 0.012, K.sugiD, 0, 0.17, 0.004));
      const p = piv(g, 0.04, 0.13, 0.012, { rz: o.open ? PI / 2 : 0 });
      p.add(B(0.02, 0.09, 0.012, K.hinokiO, 0, -0.045, 0));
      g.add(C(0.004, 0.004, 0.012, K.iron, 0.04, 0.13, 0.016, { rx: PI / 2, seg: 8 }));
      return g;
    },
  });
  R('cleanout-hatch', {
    name: '변소 퍼내는 구멍(5치 각)', room: '2 木崎家 縁側 바깥', kind: 'wall', size: [0.91, 0.75, 0.1],
    desc: '初代 방 縁側 쪽 변소의 분뇨 퍼내는 구멍. 원작: 「用心深い家主が近頃取りかえたばかりの、やっと五寸角程の小さなもの」(入口のない部屋) — 15cm 각, 사람은 못 지나간다. 낡은 下見板 바깥벽에 새 나무 틀과 작은 여닫이, 옛 큰 구멍을 메운 자국(고증 추정). 상태: o.open 이면 뚜껑이 열린다.',
    build: (o = {}) => {
      const g = grp(), nw = 0xc19a68;
      g.add(B(0.91, 0.75, 0.03, 0xffffff, 0, 0.375, 0.015, { mat: boardMat('shitami', '#6f6152', 6, { horiz: true, weather: true, lap: true }) }));
      g.add(B(0.36, 0.32, 0.004, 0x7a6e5e, 0, 0.3, 0.032, { ink: false }));
      [0.211, 0.389].forEach((y) => g.add(B(0.21, 0.03, 0.02, nw, 0, y, 0.04)));
      [-1, 1].forEach((s) => g.add(B(0.03, 0.15, 0.02, nw, s * 0.09, 0.3, 0.04)));
      g.add(B(0.15, 0.15, 0.005, 0x0a0806, 0, 0.3, 0.034, { ink: false }));
      const p = piv(g, -0.076, 0.3, 0.06, { ry: o.open ? -1.6 : 0 });
      p.add(B(0.152, 0.152, 0.018, nw, 0.076, 0, 0));
      [-0.05, 0.05].forEach((y) => g.add(B(0.02, 0.025, 0.006, K.iron, -0.076, 0.3 + y, 0.07)));
      g.add(B(0.012, 0.03, 0.008, K.iron, 0.07, 0.3, 0.072));
      return g;
    },
  });
  R('akaritori-cord', {
    name: '부엌 채광창과 가는 끈·ㄱ자 못', room: '2 木崎家 台所', kind: 'wall', size: [0.66, 2.5, 0.95],
    desc: '부엌 지붕의 채광창. 원작: 「台所の屋根の明り取りの戸は、開閉する細引きが、折釘にくくりつけたままになっていた」(入口のない部屋). 기둥의 ㄱ자 못(折釘)에 8자로 감아 묶은 가는 삼끈이 천장의 0.6m 각 突き上げ戸까지 올라간다(구조는 고증 추정). 상태: o.open 이면 창을 밀어 올린 상태(기본은 닫혀 묶인 그대로).',
    build: (o = {}) => {
      const g = grp(), cord = 0xcdbf9a;
      g.add(B(0.105, 2.42, 0.105, 0xffffff, 0.25, 1.21, 0.0525, { mat: pillarMat() }));
      g.add(B(0.5, 2.42, 0.03, 0xffffff, -0.05, 1.21, 0.015, { mat: plasterMat('kitchen', '#8e7a5c', 3, 24) }));
      g.add(B(0.006, 0.006, 0.035, K.iron, 0.25, 1.35, 0.1225, { t: 0.001 }));
      g.add(B(0.006, 0.028, 0.006, K.iron, 0.25, 1.361, 0.137, { t: 0.001 }));
      [1.348, 1.358].forEach((y) => g.add(torus(0.007, 0.0022, cord, 0.25, y, 0.13, { rx: PI / 2 })));
      g.add(tube([[0.25, 1.355, 0.135], [0.22, 1.8, 0.27], [0.16, 2.43, 0.33]], 0.0025, cord));
      [0.315, 0.925].forEach((z) => g.add(B(0.66, 0.05, 0.05, K.sugiD, 0, 2.445, z)));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.05, 0.56, K.sugiD, s * 0.305, 2.445, 0.62)));
      g.add(B(0.56, 0.004, 0.56, 0xd8dcd2, 0, 2.468, 0.62, { mat: lmat(0xd8dcd2), ink: false }));
      const p = piv(g, 0, 2.48, 0.3, { rx: o.open ? -0.7 : 0 });
      p.add(B(0.64, 0.02, 0.64, K.sugiD, 0, 0.0, 0.32));
      return g;
    },
  });
  R('ageita-floor', {
    name: '부엌 마루방과 마루 뚜껑(3자 사방)', room: '2 木崎家 台所 / 3 古道具屋 台所', kind: 'floor', size: [1.82, 0.03, 0.91],
    desc: '밀실의 진짜 출입구. 원작: 「台所の板の間に、三尺四方位、上げ板になった所がある」 — 숯·장작을 넣는 곳이고 그 밑은 칸막이 없이 두 집 공통의 마루 밑으로 이어진다(盲点の作用). 3畳 부엌의 土間 앞 半間 폭 板の間(1.82×0.91m)에 폭 전체를 차지하는 0.91m 각 들어 올리는 판, 손가락 홈(배치 고증 추정). 古道具屋 부엌에도 같은 것이 있다. 상태: o.open 이면 판을 세워 열고 숯가마니·장작과 캄캄한 마루 밑이 보인다.',
    build: (o = {}) => {
      const g = grp(), bm = boardMat('itanoma', '#9c7a52', 8, { horiz: true }), hx = 0.2, hz = 0, s = 0.91;
      const L = -0.91, Rr = 0.91, x0 = hx - s / 2, x1 = hx + s / 2, z0 = -0.455;
      g.add(B(x0 - L, 0.03, 0.91, 0xffffff, (L + x0) / 2, 0.015, 0, { mat: bm }));
      g.add(B(Rr - x1, 0.03, 0.91, 0xffffff, (x1 + Rr) / 2, 0.015, 0, { mat: bm }));
      g.add(B(s - 0.01, 0.002, s - 0.01, 0x070605, hx, 0.001, hz, { ink: false }));
      const p = piv(g, hx, 0.03, z0, { rx: o.open ? -1.25 : 0 });
      p.add(B(s - 0.01, 0.03, s - 0.01, 0xffffff, 0, -0.015, (s - 0.01) / 2, { mat: bm }));
      p.add(B(0.1, 0.004, 0.025, 0x1c140e, 0, 0.0005, s - 0.03, { ink: false }));
      if (o.open) {
        g.add(lump(0.45, 0.02, 0.35, K.straw, hx - 0.15, 0.006, hz + 0.1, 5, { amp: 0.2 }));
        for (let i = 0; i < 4; i++) g.add(C(0.03, 0.03, 0.35, 0x6a4a30, hx + 0.25, 0.008, hz - 0.2 + i * 0.07, { rz: PI / 2, seg: 7 }));
      }
      return g;
    },
  });
  R('kamado', {
    name: '부뚜막(아궁이 두 개)', room: '2 木崎家 台所', kind: 'floor', size: [1.24, 0.75, 0.66],
    desc: '어머니가 6시에 일어나 「前の晩から用意してある竈」에 불을 붙였다(入口のない部屋). 도쿄 長屋의 黒漆喰 두 구 へっつい: 왼쪽에 鍔 달린 羽釜와 나무 뚜껑, 오른쪽에 냄비, 앞에 아치형 焚口 둘, 위에 火吹き竹(고증 추정). 상태: o.lit 이면 焚口에 불빛.',
    build: (o = {}) => {
      const g = grp(), km = plasterMat('kamado', '#3e3b38', 2, 26, { under: '#6a5a48' });
      g.add(B(1.2, 0.55, 0.62, 0xffffff, 0, 0.275, 0, { mat: km }));
      g.add(B(1.24, 0.05, 0.66, 0x2e2c2a, 0, 0.575, 0));
      [-0.3, 0.3].forEach((x) => {
        g.add(B(0.22, 0.2, 0.02, 0x0a0806, x, 0.16, 0.311, { ink: false }));
        g.add(B(0.28, 0.05, 0.03, 0x2a2826, x, 0.285, 0.315));
        if (o.lit) g.add(glow(0xff8a3a, 0.18, 0.1, 0.01, x, 0.12, 0.322));
      });
      g.add(lathe([[0, 0], [0.14, 0.02], [0.18, 0.1], [0.19, 0.14], [0.24, 0.15], [0.24, 0.165], [0.185, 0.17], [0.16, 0.24], [0.15, 0.25]], K.ironD, -0.3, 0.45, 0));
      g.add(C(0.16, 0.16, 0.025, K.sugi, -0.3, 0.7125, 0, { seg: 24 }));
      g.add(B(0.2, 0.025, 0.03, K.sugiD, -0.3, 0.7375, 0));
      g.add(lathe([[0, 0], [0.12, 0.01], [0.14, 0.1], [0.135, 0.11]], K.iron, 0.3, 0.55, 0));
      [-1, 1].forEach((s) => g.add(B(0.04, 0.02, 0.02, K.iron, 0.3 + s * 0.15, 0.645, 0)));
      g.add(C(0.13, 0.13, 0.015, K.sugi, 0.3, 0.6675, 0, { seg: 24 }));
      g.add(C(0.016, 0.016, 0.45, K.bamboo, 0.0, 0.616, -0.27, { rz: PI / 2, seg: 8 }));
      return g;
    },
  });
  R('fuzukue', {
    name: '하쓰요의 앉은뱅이책상과 문갑', room: '2 木崎家 奥の間', kind: 'floor', size: [0.9, 0.47, 0.5],
    desc: '奥の間의 初代 책상. 원작: 「机の上の置電燈」이 켜진 채였고 월급 든 手提袋가 책상 위에 있었다, 그 전에 어머니가 「机の抽斗や手文庫を調べる」 듯 서랍 안이 흐트러져 있었다(入口のない部屋·怪老人). 다다미방의 앉은뱅이 책상(폭 3尺, 높이 36cm), 오른쪽 서랍 하나, 왼쪽에 검은 칠 手文庫(고증 추정). 상태: o.open 이면 서랍이 빠져 종이가 흐트러지고 手文庫 뚜껑이 어긋난다.',
    build: (o = {}) => {
      const g = grp(), km = woodMat('sakura', '#6e4430', 13), dz = o.open ? 0.2 : 0;
      g.add(B(0.9, 0.03, 0.5, 0xffffff, 0, 0.345, 0, { mat: km }));
      [-1, 1].forEach((s) => { g.add(B(0.03, 0.31, 0.46, 0xffffff, s * 0.42, 0.175, 0, { mat: km })); g.add(B(0.04, 0.02, 0.5, K.darkW, s * 0.42, 0.01, 0)); });
      g.add(B(0.38, 0.1, 0.44, 0xffffff, 0.2, 0.28, -0.01, { mat: km }));
      g.add(B(0.37, 0.085, 0.015, 0x5a3626, 0.2, 0.28, 0.2225 + dz));
      g.add(torus(0.012, 0.002, K.brassD, 0.2, 0.28, 0.232 + dz));
      if (o.open) {
        g.add(B(0.35, 0.06, 0.38, 0xffffff, 0.2, 0.265, 0.03 + dz, { mat: km }));
        for (let i = 0; i < 3; i++) g.add(B(0.18, 0.002, 0.25, K.paper, 0.18 + i * 0.03, 0.3 + i * 0.003, 0.05 + dz, { ry: (i - 1) * 0.4, t: 0.001 }));
      }
      g.add(B(0.26, 0.09, 0.19, K.lacq, -0.25, 0.405, -0.08));
      g.add(B(0.27, 0.02, 0.2, K.lacq, -0.25 + (o.open ? 0.03 : 0), 0.46, -0.08 + (o.open ? 0.04 : 0), { ry: o.open ? 0.25 : 0 }));
      return at(g, 0.1, 0.36, 0.05);
    },
  });
  R('oki-dento', {
    name: '탁상 전등', room: '2 木崎家 奥の間', kind: 'floor', size: [0.22, 0.38, 0.22],
    desc: '사건 아침까지 켜져 있던 「机の上の置電燈」(入口のない部屋). 다이쇼 시대 가정용 탁상 전등: 무쇠 받침, 놋쇠 기둥과 비틀어 켜는 소켓, 젖빛 유리 갓, 탄소·텅스텐 전구(고증 추정). 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.065, 0], [0.065, 0.012], [0.05, 0.025], [0.015, 0.035], [0, 0.036]], K.black, 0, 0, 0));
      g.add(C(0.008, 0.008, 0.24, K.brass, 0, 0.155, 0, { seg: 10 }));
      g.add(C(0.016, 0.016, 0.035, K.brass, 0, 0.29, 0, { seg: 12 }));
      g.add(B(0.02, 0.008, 0.008, K.brassD, 0.022, 0.29, 0));
      g.add(o.lit ? glowBall(0.028, 0xfff2c0, 0, 0.33, 0) : BL(0.028, 0xe8e4d4, 0, 0.33, 0));
      g.add(lathe([[0.11, 0.285], [0.105, 0.283], [0.085, 0.31], [0.055, 0.34], [0.028, 0.352], [0.03, 0.36], [0.06, 0.35], [0.09, 0.32], [0.11, 0.29]], 0xefeee4, 0, 0, 0, { mat: o.lit ? lmat(0xfff0c8) : dmat(0xefeee4) }));
      g.add(C(0.012, 0.012, 0.015, K.brass, 0, 0.367, 0, { seg: 10 }));
      g.add(tube([[0.05, 0.01, 0], [0.09, 0.006, 0.03], [0.11, 0.004, 0.08]], 0.003, 0x2a2420));
      return g;
    },
  });
  const futonMats = () => ({
    shiki: tmat('shikibuton', 128, 256, (x, w, h) => { x.fillStyle = '#e6e0d0'; x.fillRect(0, 0, w, h); speck(x, w, h, 80, '#9c927a', 2, 33, 0.05, 0.12); x.strokeStyle = 'rgba(120,110,90,.3)'; x.lineWidth = 1; [0.33, 0.66].forEach((f) => { x.beginPath(); x.moveTo(f * w, 0); x.lineTo(f * w, h); x.stroke(); }); }),
    kake: tmat('kakebuton', 256, 256, (x, w, h) => {
      x.fillStyle = '#7a3a30'; x.fillRect(0, 0, w, h);
      const r = rng(34);
      for (let i = 0; i < 40; i++) { const cx = r() * w, cy = r() * h; x.fillStyle = r() < 0.5 ? 'rgba(220,190,130,.55)' : 'rgba(60,90,80,.55)'; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + Math.cos(k * 1.256) * 7, cy + Math.sin(k * 1.256) * 7, 5, 3, k * 1.256, 0, 7); x.fill(); } }
      speck(x, w, h, 100, '#2a1a14', 2, 35, 0.05, 0.15);
    }),
  });
  R('futon-set', {
    name: '이불(요·덮는 이불·베개)', room: '2 木崎家 奥の間 / 9 土蔵 위층', kind: 'floor', size: [1.26, 0.225, 1.95],
    desc: '初代가 누워 초콜릿을 몇 개 먹은 잠자리(入口のない部屋). 흰 홑청 敷布団(1.0×1.95m), 더러워진 붉은 更紗 무늬 掛布団과 흰 襟, 메밀껍질 括り枕와 枕紙(고증 추정). 사람은 놓지 않는다. 상태: o.turned 이면 掛布団이 발치로 젖혀진 모습(발견 당시 「蒲団がはねのけられて」), o.stack 이면 土蔵 위층 구석에 개어 쌓은 이불(人外境便り 「隅に積み重ねた蒲団」).',
    build: (o = {}) => {
      const g = grp(), m = futonMats();
      if (o.stack) {
        for (let i = 0; i < 3; i++) g.add(B(1.0, 0.18, 0.66, 0xffffff, 0, 0.09 + i * 0.18, 0, { mat: i % 2 ? m.shiki : m.kake }));
        g.add(C(0.07, 0.07, 0.36, K.indigo, 0, 0.61, -0.1, { rz: PI / 2, seg: 12 }));
        return g;
      }
      g.add(B(1.0, 0.08, 1.95, 0xffffff, 0, 0.04, 0, { mat: m.shiki }));
      if (o.turned) {
        g.add(B(1.25, 0.1, 0.8, 0xffffff, 0, 0.13, 0.55, { mat: m.kake }));
        g.add(B(1.25, 0.09, 0.78, 0xffffff, 0, 0.225, 0.55, { mat: m.kake }));
      } else {
        g.add(B(1.25, 0.1, 1.6, 0xffffff, 0, 0.13, 0.15, { mat: m.kake }));
        g.add(B(1.26, 0.102, 0.12, 0xece6d6, 0, 0.13, -0.6));
      }
      g.add(C(0.07, 0.07, 0.36, K.indigo, 0, 0.15, -0.8, { rz: PI / 2, seg: 12 }));
      g.add(B(0.3, 0.004, 0.1, 0xf0ece2, 0, 0.222, -0.8, { t: 0.001 }));
      return g;
    },
  });
  R('foil-wrappers', {
    name: '머리맡의 초콜릿 은박지', room: '2 木崎家 奥の間', kind: 'hand', size: [0.26, 0.015, 0.2],
    desc: '「枕元にチョコレートの銀紙が散らばっていた」(入口のない部屋) — 初代가 누워서 몇 개 먹은 흔적. 그런데 깡통은 어디에도 없다. 구겨진 은박지 여섯과 펴진 한 장.',
    build: () => {
      const g = grp(), r = rng(71);
      [[-0.11, -0.08], [-0.05, 0.03], [0.0, -0.06], [0.06, 0.02], [-0.09, 0.07], [0.1, -0.07]].forEach(([x, z], i) => { const s = 0.02 + r() * 0.018, hh = 0.008 + r() * 0.007; g.add(lump(s, hh, s * 0.8, 0xc9c9c2, x, hh / 2, z, 70 + i, { amp: 0.6, ink: false })); });
      g.add(B(0.035, 0.0008, 0.035, 0xd2d2cc, 0.1, 0.0004, 0.07, { ry: 0.5, ink: false }));
      return g;
    },
  });
  R('tanto-shirasaya', {
    name: '흰 칼집의 단도', room: '2 木崎家 / 5 鎌倉 해안', kind: 'hand', size: [0.29, 0.025, 0.025],
    desc: '初代와 深山木를 찌른 흉기와 같은 종류. 원작: 「小型の白鞘の短刀」, 「どこの金物店にでも売っている様な、玩具みたいな安物」, 지문 없음(入口のない部屋·理外の理). 흰 朴나무 칼집과 자루, 날 15cm(고증 추정). 피는 표현하지 않는다. 상태: o.drawn 이면 칼집에서 뺀 모습.',
    build: (o = {}) => {
      const g = grp(), wm = woodMat('hoo', '#d9cfae', 19);
      g.add(C(0.012, 0.0115, 0.105, 0xffffff, -0.0925, 0.0125, 0, { rz: PI / 2, mat: wm, seg: 12 }));
      g.add(C(0.002, 0.002, 0.001, 0x3a2a1a, -0.08, 0.025, 0, { ink: false, seg: 6 }));
      if (o.drawn) {
        g.add(ext(shape([[0, -0.0095], [0.14, -0.006], [0.158, 0.003], [0.15, 0.0095], [0, 0.0095]]), 0.004, K.steel, -0.04, 0.0145, 0, { rx: PI / 2, t: 0.001 }));
        g.add(C(0.0125, 0.0125, 0.185, 0xffffff, 0.0525, 0.0125, 0.045, { rz: PI / 2, mat: wm, seg: 12 }));
      } else {
        g.add(C(0.0125, 0.0125, 0.185, 0xffffff, 0.0525, 0.0125, 0, { rz: PI / 2, mat: wm, seg: 12 }));
        g.add(C(0.0128, 0.0128, 0.002, 0x8a7a5a, -0.04, 0.0125, 0, { rz: PI / 2, ink: false, seg: 12 }));
      }
      return g;
    },
  });
  R('tenjo-board', {
    name: '떼어 낸 천장판(위쪽 먼지)', room: '2 木崎家', kind: 'hand', size: [0.9, 0.012, 0.36],
    desc: '형사가 「天井板のはずれる所から、天井裏へ上って見たが」 두꺼운 먼지에 흔적이 없었다(入口のない部屋). 杉 천장판 한 장(0.9×0.36m), 윗면에 손대지 않은 회색 먼지 층. 천장 경로를 지우는 단서.',
    build: () => {
      const g = grp();
      const dust = tmat('dust', 256, 128, (x, w, h) => { x.fillStyle = '#8c8578'; x.fillRect(0, 0, w, h); speck(x, w, h, 900, '#5d574c', 1.4, 91, 0.1, 0.4); speck(x, w, h, 300, '#b5ad9c', 2, 92, 0.1, 0.35); });
      g.add(B(0.9, 0.009, 0.36, 0xffffff, 0, 0.0045, 0, { mat: woodMat('tenjo', '#9a7450', 23) }));
      g.add(B(0.9, 0.003, 0.36, 0xffffff, 0, 0.0105, 0, { mat: dust, edges: false }));
      return g;
    },
  });
  R('chabudai', {
    name: '밥상', room: '2 木崎家 茶の間', kind: 'floor', size: [0.75, 0.333, 0.75],
    desc: '「横に長い六畳の茶の間」의 둥근 접이식 밥상(지름 2尺5寸, 고증 추정). 茶の間는 부엌과 障子 한 겹이라 어둡고 눅눅하다.',
    build: () => {
      const g = grp();
      g.add(C(0.375, 0.375, 0.025, 0xffffff, 0, 0.3205, 0, { mat: woodMat('chabudai', '#7a4a2a', 37), seg: 32 }));
      g.add(C(0.33, 0.33, 0.04, K.darkW, 0, 0.288, 0, { seg: 32 }));
      [0.785, 2.356, 3.927, 5.498].forEach((a) => g.add(B(0.035, 0.27, 0.035, K.darkW, Math.cos(a) * 0.24, 0.135, Math.sin(a) * 0.24)));
      return g;
    },
  });
  R('kaichu-dento', {
    name: '손전등', room: '2 木崎家(현장 조사) / 11 古井戸(게임 도구)', kind: 'hand', size: [0.21, 0.054, 0.054],
    desc: '원작의 섬 장면에는 양초·성냥·行燈·提灯뿐이고 손전등은 나오지 않는다. 게임에서 플레이어가 천장 속·마루 밑을 비춰 보는 도구로 넣었다(게임 추가). 다이쇼 시대의 니켈 도금 원통형 건전지 손전등, 나팔형 머리와 볼록 렌즈, 밀어 켜는 스위치(고증 추정). 상태: o.lit 이면 렌즈가 빛난다.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.017, 0.017, 0.15, K.nickel, -0.01, 0.027, 0, { rz: PI / 2, seg: 16 }));
      g.add(lathe([[0.017, 0], [0.026, 0.035], [0.027, 0.048], [0.024, 0.048]], K.nickel, 0.065, 0.027, 0, { rz: -PI / 2, mat: dmat(K.nickel) }));
      g.add(C(0.024, 0.024, 0.003, 0xffffff, 0.112, 0.027, 0, { rz: PI / 2, mat: o.lit ? lmat(0xfff6d0) : gmat(K.glass, 0.7), seg: 20 }));
      g.add(C(0.018, 0.018, 0.012, K.nickel, -0.091, 0.027, 0, { rz: PI / 2, seg: 16 }));
      g.add(B(0.025, 0.006, 0.01, 0x2a2a2a, 0.02, 0.0445, 0));
      return g;
    },
  });

  // ======================================================================
  // 3. 古道具屋 — 같은 동의 다른 반쪽, 七宝 꽃병 한 쌍
  // ======================================================================
  R('shop-front', {
    name: '골동품상 가게 앞(유리 미닫이)', room: '3 古道具屋', kind: 'wall', size: [3.9, 2.78, 0.75],
    desc: '初代 집과 한 지붕을 쓰는 이웃 古道具屋(入口のない部屋). 2間 폭 가게 앞에 유리 미닫이 넉 장(아래 腰板), 欄間 널, 판자 차양과 기와, 기둥에 세로 간판 「古道具」(간판 글씨와 유리문은 다이쇼 시대 도쿄 소매점의 고증 추정). 사건 아침 구경꾼의 「休憩所」가 됐다. 상태: o.open 이면 한 짝을 연다.',
    build: (o = {}) => {
      const g = grp(), pm = woodMat('kizaki-pillar', '#6a5038', 11);
      g.add(B(3.75, 0.1, 0.12, K.darkW, 0, 0.05, 0.06));
      [-1.82, 0, 1.82].forEach((x) => g.add(B(0.12, 2.6, 0.12, 0xffffff, x, 1.3, 0.06, { mat: pm })));
      const glassM = tmat('shopglass', 64, 128, (x, w, h) => { x.fillStyle = '#4c5a5e'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(220,235,235,.25)'; x.beginPath(); x.moveTo(8, 0); x.lineTo(22, 0); x.lineTo(4, h); x.lineTo(-10, h); x.fill(); });
      const leaf = (w, h) => {
        const d = grp();
        [-1, 1].forEach((s) => d.add(B(0.035, h, 0.035, K.sugiD, s * (w / 2 - 0.0175), h / 2, 0)));
        [0.02, 0.45, h * 0.72, h - 0.025].forEach((y) => d.add(B(w - 0.07, 0.04, 0.035, K.sugiD, 0, y, 0)));
        d.add(B(w - 0.07, 0.4, 0.015, 0xffffff, 0, 0.24, 0, { mat: boardMat('koshi', '#8a6a46', 3, { weather: true }) }));
        d.add(B(w - 0.07, h * 0.72 - 0.47, 0.004, 0xffffff, 0, (0.47 + h * 0.72) / 2, 0, { mat: glassM, edges: false }));
        d.add(B(w - 0.07, h * 0.28 - 0.045, 0.004, 0xffffff, 0, (h * 0.72 + h - 0.045) / 2, 0, { mat: glassM, edges: false }));
        return d;
      };
      for (let i = 0; i < 4; i++) {
        const lf = leaf(0.92, 1.75);
        const x = -1.82 + 0.06 + 0.46 + i * 0.88 + (o.open && i === 1 ? 0.8 : 0);
        lf.position.set(x, 0.1, i % 2 ? 0.075 : 0.035); g.add(lf);
      }
      g.add(B(3.64, 0.35, 0.04, 0xffffff, 0, 2.025, 0.05, { mat: boardMat('ranma', '#5a4430', 12) }));
      g.add(B(3.64, 0.4, 0.05, 0xffffff, 0, 2.4, 0.04, { mat: plasterMat('nagaya', '#c4b9a2', 2, 23) }));
      g.add(B(3.9, 0.035, 0.66, K.sugiD, 0, 2.62, 0.34, { rx: 0.2 }));
      g.add(B(3.9, 0.05, 0.64, 0xffffff, 0, 2.665, 0.34, { rx: 0.2, mat: tileMat('kizaki', 6, 16, 5) }));
      const sign = tex('furudougu', 96, 360, (x, w, h) => { x.fillStyle = '#3a2a1c'; x.fillRect(0, 0, w, h); speck(x, w, h, 80, '#000', 2, 7, 0.05, 0.2); x.strokeStyle = 'rgba(0,0,0,.6)'; x.lineWidth = 5; x.strokeRect(3, 3, w - 6, h - 6); x.fillStyle = '#e8dfc6'; x.font = `bold 72px ${FM}`; vtext(x, '골동품', w / 2, 70, 72, { gap: 1.25 }); });
      g.add(B(0.28, 1.05, 0.035, 0xffffff, 1.6, 1.55, 0.16, { mat: T.mat(0xffffff, { map: sign }) }));
      g.add(B(0.02, 0.1, 0.02, K.ironD, 1.6, 2.12, 0.15));
      return g;
    },
  });
  R('curio-shelf', {
    name: '골동품 진열 선반', room: '3 古道具屋', kind: 'floor', size: [1.8, 1.55, 0.46],
    desc: '허름한 고물상의 잡동사니 선반(고증 추정): 아래 칸 화로·쇠주전자·벽시계, 가운데 칸 찻잔 더미·청동 거울·놋 장식물·말아 둔 족자, 윗칸 작은 항아리·담배합·벼루상자, 값 쪽지. 칠보 꽃병 한 쌍은 「この見すぼらしい店には惜しい様な」 물건이었다(古道具屋の客).',
    build: () => {
      const g = grp(), sw = woodMat('shelf', '#5e4632', 41);
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.04, 1.55, 0.04, K.darkW, sx * 0.88, 0.775, sz * 0.2))));
      [0.05, 0.55, 1.05, 1.53].forEach((y) => g.add(B(1.8, 0.025, 0.45, 0xffffff, 0, y, 0, { mat: sw })));
      g.add(B(1.76, 1.5, 0.015, 0xffffff, 0, 0.77, -0.215, { mat: sw }));
      let y = 0.0625;
      g.add(lathe([[0, 0], [0.12, 0.01], [0.17, 0.08], [0.18, 0.18], [0.16, 0.2], [0.155, 0.19]], 0x5a4030, -0.55, y, 0, { mat: dmat(0x5a4030) }));
      g.add(lump(0.16, 0.13, 0.15, K.ironD, 0.1, y + 0.065, 0, 45, { amp: 0.1 }));
      g.add(C(0.006, 0.01, 0.07, K.ironD, 0.19, y + 0.1, 0, { rz: -0.9 }));
      g.add(torus(0.06, 0.004, K.ironD, 0.1, y + 0.15, 0, { arc: PI }));
      g.add(B(0.22, 0.32, 0.1, 0x4a3020, 0.6, y + 0.16, 0));
      g.add(C(0.075, 0.075, 0.01, 0xe8e0c8, 0.6, y + 0.21, 0.055, { rx: PI / 2, seg: 20 }));
      y = 0.5625;
      for (let i = 0; i < 3; i++) g.add(C(0.06, 0.035, 0.05, i % 2 ? 0x8a7a5a : 0x5a6a6a, -0.6, y + 0.025 + i * 0.05, 0, { seg: 14 }));
      g.add(C(0.09, 0.09, 0.012, 0x4a5a40, -0.2, y + 0.12, 0, { rx: PI / 2 - 0.2, seg: 24 }));
      g.add(B(0.08, 0.03, 0.06, K.darkW, -0.2, y + 0.015, 0.02));
      g.add(lump(0.14, 0.2, 0.12, 0x7a6a3a, 0.2, y + 0.1, 0, 47, { amp: 0.3 }));
      g.add(C(0.022, 0.022, 0.42, 0xc8b88a, 0.62, y + 0.022, 0, { rz: PI / 2, seg: 10 }));
      y = 1.0625;
      g.add(lathe([[0, 0], [0.06, 0.01], [0.09, 0.08], [0.07, 0.16], [0.04, 0.19], [0.045, 0.21]], 0x6a4a34, -0.5, y, 0));
      g.add(B(0.24, 0.12, 0.17, 0x3a2418, 0.0, y + 0.06, 0));
      g.add(B(0.22, 0.05, 0.26, K.lacq, 0.5, y + 0.025, 0));
      [[-0.55, 0.5], [0.1, 0.26], [0.6, 0.5], [-0.2, 0.59], [0.5, 1.12]].forEach(([x, yy]) => g.add(B(0.03, 0.05, 0.002, K.paper, x + 0.08, yy, 0.226, { t: 0.001 })));
      return g;
    },
  });
  function butterfly(x, cx, cy, s, a) {
    x.save(); x.translate(cx, cy); x.rotate(a);
    x.fillStyle = '#2c2620'; x.strokeStyle = '#d6d4ca'; x.lineWidth = 1.4;
    [-1, 1].forEach((sd) => {
      x.beginPath(); x.moveTo(0, -2); x.bezierCurveTo(sd * s * 0.9, -s * 0.9, sd * s * 1.1, -s * 0.1, sd * s * 0.2, 0); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(0, 1); x.bezierCurveTo(sd * s * 0.7, s * 0.2, sd * s * 0.6, s * 0.8, sd * s * 0.15, s * 0.5); x.lineTo(sd * s * 0.25, s * 1.0); x.lineTo(sd * s * 0.05, s * 0.45); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#c8a85a'; x.beginPath(); x.arc(sd * s * 0.45, -s * 0.4, s * 0.08, 0, 7); x.stroke(); x.strokeStyle = '#d6d4ca';
    });
    x.fillStyle = '#1a1612'; x.fillRect(-1.5, -s * 0.3, 3, s * 0.8);
    x.restore();
  }
  const shippoMat = () => tmat('shippo', 512, 384, (x, w, h) => {
    x.fillStyle = '#ad9346'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 400, '#6e5a26', 2, 81, 0.05, 0.18);
    const band = (y0, y1) => { x.fillStyle = '#3e3a2a'; x.fillRect(0, y0, w, y1 - y0); x.strokeStyle = '#d8d6cc'; x.lineWidth = 1.5; x.strokeRect(-2, y0, w + 4, y1 - y0); for (let i = 0; i < w; i += 24) { x.beginPath(); x.arc(i + 12, (y0 + y1) / 2, (y1 - y0) * 0.3, 0, 7); x.stroke(); } };
    band(0, h * 0.06); band(h * 0.2, h * 0.24); band(h * 0.94, h);
    const r = rng(82);
    for (let i = 0; i < 18; i++) {
      const cx = r() * w, cy = h * 0.3 + r() * h * 0.58, s = 13 + r() * 12, a = (r() - 0.5) * 1.6;
      butterfly(x, cx, cy, s, a); if (cx < 40) butterfly(x, cx + w, cy, s, a); if (cx > w - 40) butterfly(x, cx - w, cy, s, a);
    }
  }, { side: THREE.DoubleSide });
  const karakusaMat = () => tmat('karakusa', 256, 256, (x, w, h) => {
    x.fillStyle = '#3d6a4c'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#dfe6d8'; x.lineWidth = 3.5; x.lineCap = 'round';
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const cx = i * 64 + (j % 2) * 32, cy = j * 64 + 32;
      x.beginPath(); for (let t = 0; t < 4.5 * PI; t += 0.2) { const rr = 2 + t * 2.1; x.lineTo(cx + Math.cos(t) * rr, cy + Math.sin(t) * rr); } x.stroke();
    }
    speck(x, w, h, 120, '#1e3324', 2, 83, 0.05, 0.2);
  });
  R('shippo-vase', {
    name: '칠보 꽃병(호랑나비 무늬)', room: '3 古道具屋 / 6 池袋 諸戸 응접실', kind: 'floor', size: [0.32, 0.754, 0.32],
    desc: '「魔法の壺」. 원작 실측: 「高さはせいぜい二尺四五寸、さし渡しも広い所で一尺余り」, 입구는 어른 머리가 안 들어간다(魔法の壺). 「燗徳利を大きくした様な」 모양, 나팔꽃형(朝顔形) 입구, 「くすんだ黄色の地に…銀線でふちをとった黒っぽい揚羽の蝶」가 흩어진 무늬(古道具屋の客·七宝の花瓶). 높이 75cm, 최대 지름 32cm, 목 안지름 약 16cm, 놋쇠 覆輪. 한 쌍 중 하나는 6월 25일 낮 보자기째 반출, 하나는 諸戸가 사서 池袋 응접실에 둠 — 두 개 배치. 상태: o.wrapped 이면 唐草 大風呂敷로 싼 모습(매듭의 늘어진 틈으로 아이가 드나들었다). 아이는 만들지 않는다.',
    build: (o = {}) => {
      const g = grp();
      if (o.wrapped) {
        g.add(lump(0.44, 0.7, 0.44, 0xffffff, 0, 0.35, 0, 91, { detail: 1, amp: 0.1, mat: karakusaMat() }));
        [-1, 1].forEach((s) => g.add(lump(0.15, 0.1, 0.08, 0xffffff, s * 0.07, 0.76, 0, 92 + s, { mat: karakusaMat(), amp: 0.2 })));
        g.add(lump(0.08, 0.07, 0.08, 0xffffff, 0, 0.72, 0, 94, { mat: karakusaMat(), amp: 0.2 }));
        g.add(B(0.09, 0.045, 0.01, 0x101410, 0.02, 0.66, 0.205, { ink: false, rz: 0.2 }));
        return g;
      }
      const pts = [[0.0, 0], [0.1, 0], [0.11, 0.015], [0.135, 0.06], [0.155, 0.14], [0.16, 0.24], [0.155, 0.33], [0.135, 0.43], [0.105, 0.52], [0.088, 0.59], [0.082, 0.63], [0.093, 0.68], [0.108, 0.72], [0.12, 0.75]];
      g.add(lathe(pts, 0xffffff, 0, 0.004, 0, { mat: shippoMat(), seg: 32 }));
      g.add(disc(0.128, 0x0e0c0a, 0, 0.45, 0));
      g.add(C(0.1, 0.1, 0.012, 0x7a6236, 0, 0.006, 0, { seg: 28 }));
      g.add(torus(0.12, 0.004, K.brass, 0, 0.75, 0, { rx: PI / 2, ts: 40 }));
      return g;
    },
  });
  const ledgerTex = (side) => tex('daifuku-' + side, 200, 560, (x, w, h) => {
    paperBG(x, w, h, '#e4d9bc', side === 'cover' ? 61 : side === 'r' ? 62 : 63, { age: 0.25 });
    x.fillStyle = '#1f1b16';
    if (side === 'cover') {
      x.fillStyle = '#c9b78a'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#6a5a3a', 2, 64, 0.05, 0.2);
      x.fillStyle = '#e8dfc6'; x.fillRect(w / 2 - 40, 40, 80, 300); x.fillStyle = '#1f1b16';
      x.font = `bold 54px ${FM}`; vtext(x, '판매장부', w / 2, 88, 54, { gap: 1.15 });
      x.font = `20px ${FM}`; vtext(x, '다이쇼 14년', w / 2, 380, 20);
      return;
    }
    x.strokeStyle = 'rgba(160,60,50,.45)'; x.lineWidth = 1;
    for (let i = 0; i <= 5; i++) { x.beginPath(); x.moveTo(w - 12 - i * 35, 14); x.lineTo(w - 12 - i * 35, h - 14); x.stroke(); }
    x.font = `22px ${FB}`;
    const cols = side === 'r'
      ? ['6월 24일 밤', '칠보 꽃병 한 개', ' 대금 받음 보자기에 싸서 맡아 둠', '6월 25일 낮', ' 위 물건 심부름꾼이 찾아감']
      : ['위와 같음', '칠보 꽃병 한 개', ' 양복 입은 젊은 신사', ' 인력거로 이케부쿠로까지'];
    cols.forEach((c, i) => vtext(x, c, w - 30 - i * 35, 34, 22, { jit: 0.15, seed: 7 + i }));
  });
  R('sales-ledger', {
    name: '골동품상의 판매 장부', room: '3 古道具屋', kind: 'hand', size: [0.165, 0.04, 0.47],
    desc: '원작에서 꽃병 판매 경위는 수다쟁이 노주인 부부의 말로만 나온다(古道具屋の客): 한 쌍 중 하나는 상인풍 남자가 전날 밤(6/24) 돈을 치르고 보자기에 싸 맡겨 두었다가 「二十五日でした。丁度お隣に騒動のあった日」 낮에 심부름꾼이 짊어지고 갔고, 하나는 오른뺨에 점 있는 양복 신사가 인력거로 池袋까지 가져갔다. 그 증언을 장부 기재로 옮긴 것은 게임 추가. 세로 長帳, 상단 매다는 끈. 상태: o.open 이면 펼친 두 쪽.',
    build: (o = {}) => {
      const g = grp();
      if (o.open) {
        g.add(B(0.33, 0.012, 0.45, K.paperY, 0, 0.006, 0));
        g.add(flat(0.165, 0.45, ledgerTex('l'), -0.0825, 0.0125, 0));
        g.add(flat(0.165, 0.45, ledgerTex('r'), 0.0825, 0.0125, 0));
        return g;
      }
      g.add(B(0.16, 0.036, 0.44, K.paperY, 0, 0.019, 0));
      g.add(B(0.165, 0.002, 0.45, 0xc9b78a, 0, 0.001, 0));
      g.add(flat(0.165, 0.45, ledgerTex('cover'), 0, 0.0375, 0));
      g.add(torus(0.012, 0.0025, 0xd8cfb0, 0, 0.02, -0.235, { rx: PI / 2 }));
      return g;
    },
  });
  R('crawlspace-module', {
    name: '두 집 공통의 마루 밑(한 칸 구간)', room: '3 古道具屋 ↔ 2 木崎家 마루 밑', kind: 'floor', size: [1.82, 0.5, 1.82],
    desc: '「一棟の家は天井裏も縁の下も共通」 — 칸막이가 없다(盲点の作用). 높이 50cm(1尺5寸 남짓)의 마루 밑 한 칸: 축축한 흙바닥, 束石 위 床束, 大引과 根太, 마루판 아랫면(구조 치수 고증 추정). 友之助가 「物音も立てず」 기어 오간 길. 이어 붙여 古道具屋 부엌 上げ板에서 木崎家 부엌 上げ板까지 잇는다. 상태: o.mesh 이면 바깥쪽 면에 철망.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(1.82, 0.03, 1.82, 0xffffff, 0, 0.015, 0, { mat: mudMat('engashita', '#4a3c2c', 93, true) }));
      for (let i = 0; i < 3; i++) g.add(lump(0.18 + i * 0.05, 0.04, 0.14, K.soilD, -0.5 + i * 0.5, 0.04, 0.3 - i * 0.3, 95 + i));
      [-0.455, 0.455].forEach((x) => [-0.455, 0.455].forEach((z) => {
        g.add(lump(0.2, 0.12, 0.2, K.granite, x, 0.09, z, 99 + x * 7 + z * 3, { amp: 0.15 }));
        g.add(B(0.09, 0.2, 0.09, K.sugiD, x, 0.25, z));
      }));
      [-0.455, 0.455].forEach((z) => g.add(B(1.82, 0.09, 0.09, K.sugiD, 0, 0.395, z)));
      for (let i = 0; i < 7; i++) g.add(B(0.045, 0.045, 1.82, K.oldW, -0.9 + 0.0225 + i * 0.296, 0.4625, 0));
      g.add(B(1.82, 0.015, 1.82, 0xffffff, 0, 0.4925, 0, { mat: boardMat('yukaura', '#4e3c2c', 9) }));
      if (o.mesh) g.add(B(1.82, 0.45, 0.004, 0xffffff, 0, 0.255, 0.9, { mat: wireMat(), edges: false }));
      return g;
    },
  });

  // ======================================================================
  // 4. 鎌倉 深山木幸吉의 洋館 (7월 5일 아침)
  // ======================================================================
  R('miyamagi-porch', {
    name: '미야마기의 파란 칠 서양관 현관', room: '4 鎌倉 深山木 洋館', kind: 'floor', size: [2.4, 3.0, 0.78],
    desc: '「粗末な青ペンキ塗りの木造洋館」. 현관을 열어젖히고 돌계단에 아이 4~5명이 앉고 그는 「一段高い敷居の所に」 책상다리를 하고 유행가를 불렀다(奇妙な友人). 폭 2.4m 바깥벽 한 칸: 벗겨진 파란 칠 下見板, 흰 칠 문틀, 4판 문(0.86×1.98m), 높이 12cm 문지방, 화강암 돌계단 두 단(치수 고증 추정). 상태: o.open 이면 문을 바깥으로 활짝 연다.',
    build: (o = {}) => {
      const g = grp(), bm = boardMat('bluepaint', '#56778d', 10, { horiz: true, lap: true, peel: '#8a7a64' });
      const sh = 0.42, dw = 0.9, dh = 2.0, sm = stoneMat('granite-step', K.granite, 7);
      g.add(B(2.4, 0.3, 0.1, 0x7c776c, 0, 0.15, -0.05));
      [-1, 1].forEach((s) => g.add(B((2.4 - dw) / 2, 2.7, 0.06, 0xffffff, s * (dw / 2 + (2.4 - dw) / 4), 1.65, -0.03, { mat: bm })));
      g.add(B(dw, 3.0 - sh - dh, 0.06, 0xffffff, 0, sh + dh + (3.0 - sh - dh) / 2, -0.03, { mat: bm }));
      [-1, 1].forEach((s) => g.add(B(0.08, dh + 0.08, 0.08, 0xcfc8b4, s * (dw / 2 + 0.04), sh + (dh + 0.08) / 2, -0.01)));
      g.add(B(dw + 0.16, 0.08, 0.08, 0xcfc8b4, 0, sh + dh + 0.04, -0.01));
      g.add(B(dw, dh, 0.01, 0x15130f, 0, sh + dh / 2, -0.055, { ink: false }));
      g.add(B(1.0, 0.12, 0.14, K.darkW, 0, 0.36, -0.03));
      g.add(B(1.4, 0.15, 0.35, 0xffffff, 0, 0.075, 0.5, { mat: sm }));
      g.add(B(1.3, 0.15, 0.32, 0xffffff, 0, 0.225, 0.2, { mat: sm }));
      const p = piv(g, -dw / 2 + 0.01, sh, -0.035, { ry: o.open ? -1.75 : 0 });
      p.add(B(0.86, 1.98, 0.045, 0xffffff, 0.43, 0.99, 0, { mat: boardMat('bluedoor', '#4a6a80', 2, { peel: '#9a8a70' }) }));
      [0.5, 1.45].forEach((y) => [0.22, 0.64].forEach((x) => p.add(B(0.3, 0.72, 0.012, 0x41606f, x, y, 0.028))));
      p.add(BL(0.025, K.brass, 0.78, 1.0, 0.045));
      return g;
    },
  });
  R('book-heap', {
    name: '헌책방 이삿짐 같은 책더미', room: '4 鎌倉 深山木 洋館', kind: 'floor', size: [1.05, 0.24, 0.73],
    desc: '「古本屋の引越しみたいに書物が」 어지럽게 쌓인 홀(奇妙な友人). 잡학자 深山木의 화본(남색 표지)과 양장본 더미 여섯(고증 추정). 상태: o.scattered 이면 살해 당일 「嵐の跡の様に」 뒤집힌 모습(理外の理).',
    build: (o = {}) => {
      const g = grp(), r = rng(o.scattered ? 202 : 201), cols = [0x34405a, 0x6a2e2a, 0x5a5a38, 0x5a3e2a, 0x8a7a5a, 0x2e4a3e, 0xb8a888];
      [[-0.4, -0.22], [-0.03, -0.24], [0.36, -0.2], [-0.3, 0.17], [0.08, 0.2], [0.4, 0.18]].forEach(([sx, sz], si) => {
        let y = 0; const n = 4 + ((si * 5) % 4);
        for (let i = 0; i < n; i++) {
          const w = 0.15 + r() * 0.08, d = 0.2 + r() * 0.06, h = 0.02 + r() * 0.03, c = cols[(si * 3 + i) % cols.length];
          if (o.scattered) g.add(B(w, h, d, c, sx * 1.7 + (r() - 0.5) * 0.4, h / 2 + (r() < 0.3 ? 0.03 : 0), sz * 2 + (r() - 0.5) * 0.3, { ry: r() * 3 }));
          else { g.add(B(w, h, d, c, sx + (r() - 0.5) * 0.03, y + h / 2, sz + (r() - 0.5) * 0.03, { ry: (r() - 0.5) * 0.3 })); y += h; }
        }
      });
      return centerXZ(g);
    },
  });
  R('old-wooden-bed', {
    name: '때 묻은 시트의 낡은 목제 침대', room: '4 鎌倉 深山木 洋館', kind: 'floor', size: [0.98, 0.92, 2.02],
    desc: '책더미 사이의 「古ぼけた木製の寝台」, 深山木는 「よごれたシーツの上に」 책상다리로 앉았다(奇妙な友人). 홑 침대(0.9×1.9m), 바랜 니스의 머리판·발판, 줄무늬 매트리스와 구겨진 회색 시트(고증 추정).',
    build: () => {
      const g = grp(), wd = woodMat('bed4', '#6a4a30', 53);
      [[-0.975, 0.92, 0.45, 0.6], [0.975, 0.65, 0.3, 0.45]].forEach(([z, ph, bh, by]) => {
        [-1, 1].forEach((s) => g.add(B(0.07, ph, 0.07, 0xffffff, s * 0.455, ph / 2, z, { mat: wd })));
        g.add(B(0.84, bh, 0.025, 0xffffff, 0, by, z, { mat: wd }));
        g.add(B(0.98, 0.05, 0.08, K.darkW, 0, ph - 0.025, z));
      });
      [-1, 1].forEach((s) => g.add(B(0.04, 0.15, 1.88, 0xffffff, s * 0.455, 0.35, 0, { mat: wd })));
      g.add(B(0.86, 0.15, 1.88, 0xb8ab90, 0, 0.475, 0));
      g.add(lump(0.9, 0.1, 1.5, 0xb9b2a0, 0, 0.59, 0.15, 211, { amp: 0.3 }));
      g.add(lump(0.5, 0.12, 0.32, 0xcfc6b0, -0.1, 0.61, -0.75, 212, { amp: 0.2 }));
      return g;
    },
  });
  R('cluttered-table', {
    name: '식기와 통조림이 널린 식탁', room: '4 鎌倉 深山木 洋館', kind: 'floor', size: [1.2, 1.0, 0.75],
    desc: '홀 하나가 서재·거실·침실·식당을 겸한다 — 책 사이에 「食卓、雑多な食器、罐詰」(奇妙な友人). 협박장도 이 「汚れたテーブル」 위에 있었다(明正午限り). 니스 벗겨진 식탁(1.2×0.75m), 흰 접시·찻잔, 통조림 셋, 갈색 병, 신문(고증 추정).',
    build: () => {
      const g = grp(), top = 0.75;
      g.add(B(1.2, 0.035, 0.75, 0xffffff, 0, top - 0.0175, 0, { mat: woodMat('table4', '#5e4a36', 51) }));
      g.add(B(1.1, 0.08, 0.65, K.darkW, 0, top - 0.075, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(C(0.03, 0.025, top - 0.035, K.darkW, sx * 0.54, (top - 0.035) / 2, sz * 0.31, { seg: 10 }))));
      [[-0.4, -0.1], [-0.12, 0.16]].forEach(([x, z]) => g.add(C(0.1, 0.075, 0.015, 0xe6e2d8, x, top + 0.0075, z, { seg: 24 })));
      g.add(lathe([[0, 0], [0.03, 0], [0.04, 0.07], [0.036, 0.07], [0.027, 0.004], [0, 0.004]], 0xe6e2d8, -0.4, top + 0.015, -0.1, { mat: dmat(0xe6e2d8) }));
      const can = tmat('can', 128, 64, (x, w, h) => { x.fillStyle = '#b8b4a8'; x.fillRect(0, 0, w, h); x.fillStyle = '#9a3a2e'; x.fillRect(0, 12, w, 40); x.fillStyle = '#f0e8d0'; x.font = `bold 22px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('통조림', w / 2, h / 2); });
      [[0.2, -0.15, 0], [0.32, -0.04, 0]].forEach(([x, z]) => g.add(C(0.037, 0.037, 0.1, 0xffffff, x, top + 0.05, z, { mat: can, seg: 16 })));
      g.add(C(0.037, 0.037, 0.1, 0xffffff, 0.24, top + 0.037, 0.14, { mat: can, seg: 16, rz: PI / 2, ry: 0.4 }));
      g.add(lathe([[0, 0], [0.035, 0], [0.036, 0.15], [0.016, 0.2], [0.013, 0.25], [0, 0.25]], 0x4a3018, 0.46, top, -0.22));
      g.add(flat(0.42, 0.3, tex('newsp4', 128, 96, (x, w, h) => { paperBG(x, w, h, '#d9d2c0', 213); x.fillStyle = 'rgba(40,40,40,.6)'; for (let c = 0; c < 10; c++) for (let k = 0; k < 9; k++) x.fillRect(w - 10 - c * 12, 8 + k * 9, 8, 6); }), -0.2, top + 0.001, 0.08, { rz: 0.3 }));
      [-0.02, 0.0].forEach((dz) => g.add(B(0.21, 0.006, 0.006, 0x8a6a44, 0.0, top + 0.003, -0.24 + dz, { ry: 0.2, t: 0.001 })));
      return g;
    },
  });
  R('okamochi', {
    name: '소바집 배달통', room: '4 鎌倉 深山木 洋館', kind: 'floor', size: [0.42, 0.52, 0.28],
    desc: '홀에 흩어진 살림 중 「蕎麦屋の岡持」(奇妙な友人) — 독신자의 배달 음식. 붉은 칠이 닳은 나무 배달통, 앞 미닫이판에 「御蕎麥」, 손잡이 막대(글씨는 고증 추정).',
    build: () => {
      const g = grp();
      const fr = tex('okamochi', 128, 128, (x, w, h) => { x.fillStyle = '#6a2a20'; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#2a1410', 3, 5, 0.1, 0.35); x.fillStyle = '#e8d8b0'; x.font = `bold 26px ${FM}`; vtext(x, '소바', w / 2, 24, 26, { gap: 1.12 }); });
      g.add(B(0.4, 0.36, 0.26, K.lacqR, 0, 0.18, 0));
      g.add(B(0.36, 0.32, 0.008, 0xffffff, 0, 0.18, 0.134, { mat: T.mat(0xffffff, { map: fr }) }));
      g.add(B(0.42, 0.02, 0.28, K.darkW, 0, 0.37, 0));
      [-1, 1].forEach((s) => g.add(B(0.03, 0.14, 0.03, K.darkW, s * 0.17, 0.45, 0)));
      g.add(C(0.012, 0.012, 0.4, K.darkW, 0, 0.51, 0, { rz: PI / 2, seg: 10 }));
      return g;
    },
  });
  R('threat-letter', {
    name: '연필로 쓴 협박장과 찢은 봉투', room: '4 鎌倉 深山木 洋館', kind: 'hand', size: [0.33, 0.003, 0.27],
    desc: '전날 밤 창으로 던져 넣은 협박장, 「鉛筆の非常に下手な字」(明正午限り). 첫 문장은 원문 그대로 「貴様はもう生かして置けぬ。明正午限り貴様の命はないものと思え。」 — 나머지(품물을 정오까지 書留小包로 돌려보내라, 경찰에 알려도 소용없다)는 원문 문장을 확인하지 못해 번진 연필 자국으로만 그렸다. 싸구려 붉은 괘지(180×250mm)와 찢어 연 봉투(고증 추정).',
    build: () => {
      const g = grp();
      const t = tex('kyouhaku', 360, 500, (x, w, h) => {
        paperBG(x, w, h, '#ece5d0', 221, { folds: [[0, 0.5, 1, 0.5]] });
        x.strokeStyle = 'rgba(170,70,60,.5)'; x.lineWidth = 1;
        for (let i = 0; i <= 10; i++) { x.beginPath(); x.moveTo(w - 20 - i * 32, 20); x.lineTo(w - 20 - i * 32, h - 20); x.stroke(); }
        x.fillStyle = 'rgba(55,55,60,.92)'; x.font = `26px ${FG}`;
        vtext(x, '네놈을 더는 살려 둘 수 없다', w - 36, 46, 26, { jit: 0.35, seed: 31 });
        vtext(x, '내일 정오를 끝으로', w - 68, 46, 26, { jit: 0.35, seed: 32 });
        vtext(x, '네 목숨은 없는 줄 알아라', w - 100, 46, 26, { jit: 0.35, seed: 33 });
        for (let i = 0; i < 6; i++) scribble(x, w - 132 - i * 32, 46, h - 40 - (i % 3) * 60, 24, 40 + i, 'rgba(55,55,60,.5)');
      });
      g.add(flat(0.18, 0.25, t, -0.065, 0.001, 0));
      g.add(B(0.09, 0.0015, 0.19, 0xd8cdb0, 0.105, 0.002, 0.02, { ry: 0.18, t: 0.0008 }));
      g.add(lump(0.05, 0.002, 0.02, 0xcfc3a4, 0.115, 0.003, -0.08, 223, { amp: 0.5, ink: false }));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 5. 鎌倉 해안 — 7월 5일(일요일) 정오, 그해 첫 피서객
  // ======================================================================
  R('sand-pit', {
    name: '물가의 모래 구덩이와 둔덕', room: '5 鎌倉 해안', kind: 'floor', size: [2.5, 0.38, 1.7],
    desc: '아이들이 深山木를 「渚近くに大きな穴を掘って」 묻고 모래를 덮던 자리(理外の理). 시신은 만들지 않는다 — 수습 뒤의 파헤쳐진 젖은 구덩이와 사방에 긁어모은 모래 둔덕, 아이들의 나무 삽과 양철 양동이(장난감은 고증 추정). 1間 거리에 부인 둘의 자리(newspaper-parasols), 2~3間 거리에 화자가 앉은 작은 모래언덕.',
    build: () => {
      const g = grp(), sm = sandMat();
      const pit = disc(1.0, 0xa89670, 0, 0.004, 0, { seg: 28 }); pit.scale.set(0.9, 1, 0.45); g.add(pit);
      [[-1.0, 0, 0.5, 0.3, 0.6], [1.0, 0.05, 0.45, 0.26, 0.55], [-0.5, -0.55, 0.6, 0.34, 0.4], [0.45, -0.58, 0.55, 0.3, 0.42], [-0.35, 0.6, 0.5, 0.24, 0.42], [0.5, 0.58, 0.6, 0.38, 0.45], [0.05, -0.62, 0.4, 0.2, 0.36]].forEach(([x, z, sx, sy, sz], i) => g.add(lump(sx, sy, sz, 0xffffff, x, sy / 2 - 0.008, z, 230 + i, { detail: 1, amp: 0.25, mat: sm })));
      g.add(B(0.08, 0.008, 0.1, K.oak, 0.85, 0.06, -0.35, { rz: 0.1 }));
      g.add(C(0.008, 0.008, 0.24, K.oak, 0.85, 0.06, -0.18, { rx: PI / 2 + 0.1, seg: 6 }));
      g.add(lathe([[0, 0], [0.065, 0], [0.085, 0.13], [0.08, 0.13], [0.06, 0.005], [0, 0.005]], 0x9aa0a4, -0.95, 0.0, -0.45, { mat: dmat(0x9aa0a4) }));
      g.add(torus(0.085, 0.002, K.iron, -0.95, 0.15, -0.45, { arc: PI }));
      return g;
    },
  });
  R('diving-tower', {
    name: '해수욕장 다이빙대', room: '5 鎌倉 해안', kind: 'floor', size: [1.86, 5.4, 3.3],
    desc: '「飛込台からは、次々と美しい肉体が、空中に弧を描いて」(明正午限り) — 화자는 이걸 보느라 深山木에게서 잠시 눈을 뗐다. 다이쇼 말 湘南 해수욕장의 물속 목조 다이빙대(고증 추정): 통나무 기둥 넷, 높이 3.6m 판대, 세 면 난간, 앞으로 내민 흰 칠 도움판, 뒤쪽 사다리, 깃대. y=0은 바닥 모래, 물높이는 약 1.2m로 둔다.',
    build: () => {
      const g = grp(), wd = woodMat('drift', '#8a8172', 57), H = 3.6;
      [-0.85, 0.85].forEach((x) => [-0.85, 0.85].forEach((z) => g.add(C(0.07, 0.08, 4.4, 0xffffff, x, 2.2, z, { mat: wd, seg: 10 }))));
      g.add(B(1.9, 0.06, 1.9, 0xffffff, 0, H - 0.03, 0, { mat: boardMat('tobikomi', '#9a9080', 8, { weather: true, horiz: true }) }));
      [[0, -0.85, 1.7, 0.08], [0, 0.85, 1.7, 0.08]].forEach(([x, z, w, d]) => g.add(B(w, 0.14, d, 0xffffff, x, H - 0.13, z, { mat: wd })));
      [4.0, 4.35].forEach((y) => { g.add(B(1.7, 0.05, 0.05, 0xffffff, 0, y, -0.85, { mat: wd })); [-1, 1].forEach((s) => g.add(B(0.05, 0.05, 1.7, 0xffffff, s * 0.85, y, 0, { mat: wd }))); });
      [-1, 1].forEach((s) => g.add(B(0.06, 3.7, 0.06, 0xffffff, s * 0.85, 1.75, 0, { mat: wd, rx: s * 0.43 })));
      g.add(B(0.45, 0.05, 1.5, 0xe0dccf, 0, H + 0.025, 1.5));
      g.add(B(0.4, 0.08, 0.1, K.darkW, 0, H + 0.0, 0.85));
      [-0.25, 0.25].forEach((x) => g.add(B(0.05, 3.7, 0.05, 0xffffff, x, 1.85, -1.0, { mat: wd })));
      for (let i = 0; i < 12; i++) g.add(C(0.015, 0.015, 0.5, K.oldW, 0, 0.35 + i * 0.28, -1.0, { rz: PI / 2, seg: 6 }));
      g.add(C(0.015, 0.015, 1.0, 0xe0dccf, -0.85, 4.9, -0.85, { seg: 6 }));
      g.add(S(0.5, 0.32, tex('beachflag', 64, 40, (x, w, h) => { x.fillStyle = '#e8e2d0'; x.fillRect(0, 0, w, h); x.fillStyle = '#a8302a'; x.fillRect(0, 0, w, 7); x.fillRect(0, h - 7, w, 7); }), -0.59, 5.2, -0.85));
      return g;
    },
  });
  R('ice-cream-stall', {
    name: '아이스크림 노점', room: '5 鎌倉 해안', kind: 'floor', size: [1.6, 2.6, 1.75],
    desc: '深山木 집 앞 빈터, 「アイスクリームの露店が新しい旗を立てて」(明正午限り). 바퀴 둘 달린 흰 칠 손수레, 얼음 채운 나무통과 양철 통, 유리 그릇, 줄무늬 차양 우산, 대나무 장대의 새 깃발 「アイスクリーム」(모양·글씨는 고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(1.1, 0.6, 0.55, 0xd9d4c4, 0, 0.65, 0));
      g.add(B(1.12, 0.04, 0.57, 0x8a6a44, 0, 0.97, 0));
      [-1, 1].forEach((s) => { g.add(C(0.3, 0.3, 0.04, K.darkW, s * 0.6, 0.3, 0, { rz: PI / 2, seg: 20 })); g.add(C(0.03, 0.03, 0.06, K.iron, s * 0.6, 0.3, 0, { rz: PI / 2 })); });
      [-0.35, 0.35].forEach((x) => g.add(B(0.04, 0.04, 0.8, K.darkW, x, 0.6, -0.65)));
      g.add(C(0.18, 0.16, 0.3, 0x8a6a44, -0.25, 1.14, 0, { seg: 16 }));
      [1.06, 1.24].forEach((y) => g.add(torus(0.175, 0.006, K.bamboo, -0.25, y, 0, { rx: PI / 2 })));
      g.add(C(0.09, 0.09, 0.05, K.nickel, -0.25, 1.315, 0, { seg: 16 }));
      [[0.15, 0.1], [0.27, 0.05], [0.2, -0.1]].forEach(([x, z]) => g.add(lathe([[0, 0], [0.02, 0], [0.035, 0.05], [0.033, 0.05], [0.018, 0.004], [0, 0.004]], 0xcfe0dc, x, 0.99, z, { mat: gmat(0xcfe0dc, 0.55) })));
      g.add(C(0.015, 0.015, 1.4, K.darkW, 0.0, 1.7, -0.15, { seg: 6 }));
      g.add(C(0.04, 0.8, 0.3, 0xffffff, 0.0, 2.45, -0.15, { seg: 16, mat: tmat('stripe', 128, 32, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#e8e2d0' : '#b0443a'; x.fillRect(i * 8, 0, 8, h); } }) }));
      g.add(C(0.012, 0.015, 2.5, K.bamboo, 0.68, 1.25, 0.25, { seg: 6 }));
      const ban = tex('icecream-nobori', 64, 300, (x, w, h) => { x.fillStyle = '#efe9d8'; x.fillRect(0, 0, w, h); x.fillStyle = '#b0302a'; x.fillRect(0, 0, w, 10); x.font = `bold 34px ${FG}`; vtext(x, '아이스크림', w / 2, 38, 34, { gap: 1.12 }); });
      g.add(S(0.28, 1.3, ban, 0.53, 1.8, 0.25));
      return centerXZ(g);
    },
  });
  R('newspaper-parasols', {
    name: '신문지와 양산(부인 둘의 자리)', room: '5 鎌倉 해안', kind: 'floor', size: [1.73, 0.9, 1.57],
    desc: '深山木 구덩이에서 「一間程の所に、新聞紙を敷いて、日傘をさした、和服の婦人が二人」(理外の理) — 가장 가까운 목격자. 사람은 두지 않고 모래 위에 펼친 신문 두 장, 모래에 꽂아 기울인 흰 양산과 접은 양산, 草履 한 켤레만 놓는다(고증 추정). 신문 이름은 넣지 않았다.',
    build: () => {
      const g = grp();
      const np = tex('newsp5', 160, 112, (x, w, h) => { paperBG(x, w, h, '#ddd6c2', 241); x.fillStyle = 'rgba(40,40,40,.55)'; x.fillRect(w - 34, 6, 26, 40); for (let c = 0; c < 12; c++) for (let k = 0; k < 10; k++) if (!(c < 3 && k < 4)) x.fillRect(w - 10 - c * 12.5, 6 + k * 10, 9, 7); });
      g.add(flat(0.8, 0.55, np, -0.35, 0.002, 0.2, { rz: 0.15 }));
      g.add(flat(0.8, 0.55, np, 0.4, 0.003, 0.3, { rz: -0.2 }));
      const pp = piv(g, 0.3, 0.0, -0.2, { rx: -0.4 });
      pp.add(C(0.006, 0.006, 0.75, K.darkW, 0, 0.375, 0, { seg: 6 }));
      pp.add(C(0.02, 0.45, 0.16, 0xece6da, 0, 0.7, 0, { seg: 16, mat: dmat(0xece6da) }));
      g.add(C(0.02, 0.02, 0.8, 0x6a5a6a, -0.5, 0.025, -0.35, { rz: PI / 2, ry: 0.3, seg: 8 }));
      [-0.04, 0.04].forEach((dx) => g.add(B(0.08, 0.015, 0.22, 0xd8cfb0, -0.1 + dx, 0.0075, -0.15, { ry: 0.2 })));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 6. 池袋 諸戸道雄 저택 응접실 (7월 중순, 무더운 밤)
  // ======================================================================
  R('easy-chair', {
    name: '푹신한 큰 안락의자', room: '6 池袋 諸戸 응접실', kind: 'floor', size: [0.86, 0.9, 0.86],
    desc: '「壁紙、調度など調和よく」 꾸민 응접실의 「ふっくらとした大椅子」(再び怪老人). 諸戸가 이 의자에 화자와 함께 걸터앉았다(意外な素人探偵). 1920년대 짙은 녹색 벨벳 클럽 체어(고증 추정).',
    build: () => {
      const g = grp(), vm = tmat('velvet', 128, 128, (x, w, h) => { x.fillStyle = '#3c4a3a'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#22301f', 3, 251, 0.1, 0.3); x.fillStyle = 'rgba(20,28,18,.6)'; for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(16 + i * 32, 16 + k * 32, 2.5, 0, 7); x.fill(); } });
      g.add(B(0.84, 0.28, 0.8, 0xffffff, 0, 0.2, 0, { mat: vm }));
      g.add(B(0.6, 0.14, 0.62, 0xffffff, 0, 0.41, 0.06, { mat: vm }));
      g.add(B(0.84, 0.56, 0.2, 0xffffff, 0, 0.62, -0.31, { mat: vm, rx: -0.12 }));
      [-1, 1].forEach((s) => { g.add(B(0.13, 0.26, 0.78, 0xffffff, s * 0.355, 0.47, 0.0, { mat: vm })); g.add(C(0.075, 0.075, 0.78, 0xffffff, s * 0.355, 0.6, 0.0, { rx: PI / 2, mat: vm, seg: 14 })); });
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(C(0.025, 0.02, 0.06, K.darkW, sx * 0.36, 0.03, sz * 0.34, { seg: 8 }))));
      return g;
    },
  });
  function sash(w, h) {
    const s = grp(), f = 0.04, wf = 0xd8d0bc;
    [-1, 1].forEach((k) => s.add(B(f, h, 0.035, wf, k * (w / 2 - f / 2), 0, 0)));
    [-1, 1].forEach((k) => s.add(B(w - 2 * f, f, 0.035, wf, 0, k * (h / 2 - f / 2), 0)));
    s.add(B(0.02, h - 2 * f, 0.025, wf, 0, 0, 0));
    s.add(B(w - 2 * f, h - 2 * f, 0.004, 0x8fa3a8, 0, 0, 0, { mat: gmat(0x8fa3a8, 0.3), edges: false }));
    return s;
  }
  R('parlor-window', {
    name: '조금 열어 둔 응접실 창', room: '6 池袋 諸戸 응접실', kind: 'wall', size: [1.3, 1.81, 0.2],
    desc: '바람 한 점 없는 밤, 「窓は皆少しずつ開いてあったけれど」 바깥 어둠은 「厚さの知れぬ黒い壁」 같았다(魔法の壺) — 이 틈으로 저격이 왔다(少年軽業師). 洋館의 흰 칠 내리닫이 창(0.9×1.5m, 창턱 0.8m), 레이스 커튼과 놋쇠 막대(고증 추정). 상태: o.open = false 면 닫힌 창(기본은 아래 창을 18cm 올린 상태).',
    build: (o = {}) => {
      const g = grp(), ww = 0.9, wh = 1.5, sill = 0.8, op = o.open === false ? 0 : 0.18, wf = 0xd8d0bc;
      g.add(B(ww, wh, 0.01, 0x06070a, 0, sill + wh / 2, 0.005, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.1, wh + 0.12, 0.06, wf, s * (ww / 2 + 0.05), sill + wh / 2, 0.03)));
      g.add(B(ww + 0.2, 0.12, 0.07, wf, 0, sill + wh + 0.06, 0.035));
      g.add(B(ww + 0.24, 0.04, 0.2, wf, 0, sill - 0.02, 0.1));
      g.add(B(ww + 0.1, 0.1, 0.03, wf, 0, sill - 0.09, 0.015));
      const up = sash(ww - 0.02, wh / 2); up.position.set(0, sill + wh * 0.75, 0.03); g.add(up);
      const lo = sash(ww - 0.02, wh / 2); lo.position.set(0, sill + wh * 0.25 + op, 0.065); g.add(lo);
      g.add(B(0.55, 1.65, 0.004, 0xffffff, -0.3, sill + 0.78, 0.15, { mat: gmat(0xf2efe6, 0.45), edges: false }));
      g.add(C(0.01, 0.01, 1.3, K.brass, 0, sill + wh + 0.16, 0.16, { rz: PI / 2, seg: 8 }));
      return g;
    },
  });
  R('window-side-table', {
    name: '창가의 작은 탁자', room: '6 池袋 諸戸 응접실', kind: 'floor', size: [0.5, 0.65, 0.5],
    desc: '「窓際の小卓」 위의 종이 꾸러미에 아름다운 초콜릿 깡통과 종이상자가 서너 개(魔法の壺). 지름 50cm 마호가니 삼발 탁자(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.25, 0.25, 0.025, 0xffffff, 0, 0.6375, 0, { mat: woodMat('mahog', '#5b2f22', 7), seg: 28 }));
      g.add(lathe([[0.03, 0.08], [0.04, 0.12], [0.025, 0.3], [0.035, 0.5], [0.03, 0.625], [0, 0.625]], 0x4a2418, 0, 0, 0));
      for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; g.add(B(0.035, 0.03, 0.24, 0x4a2418, Math.sin(a) * 0.11, 0.05, Math.cos(a) * 0.11, { ry: a, rx: 0.35 })); }
      return at(g, 0, 0.65, 0);
    },
  });
  const jewelLid = () => tex('choco-lid', 256, 256, (x, w, h) => {
    x.fillStyle = '#1e2c5a'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#c9a545'; x.lineWidth = 4; x.beginPath(); x.arc(w / 2, h / 2, 118, 0, 7); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, 74, 0, 7); x.stroke();
    const gem = (cx, cy, r, c) => { x.fillStyle = '#c9a545'; x.beginPath(); x.arc(cx, cy, r + 3, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.arc(cx - r * 0.35, cy - r * 0.35, r * 0.3, 0, 7); x.fill(); };
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; gem(w / 2 + Math.cos(a) * 96, h / 2 + Math.sin(a) * 96, 9, ['#a8182a', '#1d6a3a', '#2a4aa8'][i % 3]); }
    gem(w / 2, h / 2, 26, '#a8182a');
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + 0.2; gem(w / 2 + Math.cos(a) * 50, h / 2 + Math.sin(a) * 50, 6, '#e8e0c8'); }
  });
  function chocoPieces(g, n, x0, y, z0, pitch) { for (let i = 0; i < n; i++) g.add(lump(0.022, 0.012, 0.022, 0xc9c9c2, x0 + (i % 3) * pitch, y, z0 + Math.floor(i / 3) * pitch, 260 + i, { amp: 0.25, ink: false })); }
  R('chocolate-tin', {
    name: '긴자에서 산 초콜릿 깡통', room: '2 木崎家(사라진 물건) / 6 池袋 응접실', kind: 'hand', size: [0.096, 0.028, 0.096],
    desc: '6월 24일 밤 화자가 銀座 과자점 유리 진열장에서 산 것: 「丸く平べったい、掌に入る程の小さな」 깡통, 「宝石みたいに色々の模様」, 1円도 안 된다(入口のない部屋). 지름 9.5cm, 높이 2.5cm, 짙은 남색 바탕에 금테와 붉은·녹색·청색 보석 무늬, 안에 은박 초콜릿 아홉 개(치수·색은 고증 추정). 사건 뒤 손가방과 함께 사라졌다 — 범인이 아이라는 증거. 상태: o.open 이면 뚜껑을 옆에 둔다.',
    build: (o = {}) => {
      const g = grp(), lidM = T.mat(0xffffff, { map: jewelLid() });
      g.add(C(0.0465, 0.0465, 0.022, 0xb9b6ad, 0, 0.011, 0, { seg: 32 }));
      const lx = o.open ? 0.1 : 0, ly = o.open ? 0 : 0.016;
      g.add(C(0.048, 0.048, 0.008, K.gold, lx, ly + 0.004, 0, { seg: 32 }));
      g.add(disc(0.046, 0xffffff, lx, ly + 0.0082, 0, { mat: lidM, seg: 32 }));
      if (o.open) chocoPieces(g, 9, -0.025, 0.026, -0.025, 0.025);
      return o.open ? centerXZ(g) : g;
    },
  });
  R('gold-chocolate-tin', {
    name: '가장 아름다운 금색 깡통', room: '6 池袋 응접실', kind: 'hand', size: [0.14, 0.035, 0.09],
    desc: '諸戸가 友之助의 자백을 끌어낸 미끼: 소년의 눈이 「一番美しい金色の罐」을 아쉬운 듯 따라갔다(少年軽業師). 모양은 원작에 없다 — 14×9cm 직사각 양철에 금도금, 덩굴 돋을무늬(고증 추정). 상태: o.open 이면 뚜껑을 젖힌다.',
    build: (o = {}) => {
      const g = grp(), gm = tmat('goldlid', 256, 160, (x, w, h) => { x.fillStyle = '#c9a545'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a6a22'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 2; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(40 + i * 36, h / 2, 16, 0.5, 5.8); x.stroke(); } x.fillStyle = 'rgba(255,240,190,.4)'; x.fillRect(0, 0, w, h * 0.3); });
      g.add(B(0.136, 0.026, 0.086, K.gold, 0, 0.013, 0));
      const p = piv(g, 0, 0.026, -0.045, { rx: o.open ? -1.9 : 0 });
      p.add(B(0.14, 0.009, 0.09, 0xffffff, 0, 0.0045, 0.045, { mat: gm }));
      if (o.open) chocoPieces(g, 6, -0.04, 0.03, -0.02, 0.03);
      return g;
    },
  });
  R('chocolate-bundle', {
    name: '종이 꾸러미 속 초콜릿들', room: '6 池袋 응접실', kind: 'hand', size: [0.42, 0.06, 0.34],
    desc: '「美しいチョコレートの罐や紙箱が三つ四つ」 든 종이 꾸러미(魔法の壺) — 소년에게 약속한 상. 펼친 갈색 포장지 위에 종이상자 둘, 둥근 깡통, 네모 깡통(상자 글씨 「チヨコレート」는 당시 표기를 따른 고증 추정, 상표는 넣지 않았다). 금색 깡통은 따로 gold-chocolate-tin.',
    build: () => {
      const g = grp();
      g.add(B(0.4, 0.002, 0.32, K.kraft, 0, 0.001, 0, { t: 0.001 }));
      [[0, 0.17, 0.4, 0.04, 0.5], [0, -0.17, 0.4, 0.04, -0.5]].forEach(([x, z, w, d, r]) => g.add(B(w, 0.002, d, K.kraft, x, 0.012, z, { rx: r, t: 0.001 })));
      const lab = tmat('choco-box', 192, 120, (x, w, h) => { x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a2a24'; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 18, w, 18); x.fillStyle = '#3a2418'; x.font = `bold 30px ${FG}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('초콜릿', w / 2, 60); x.font = `14px ${FS}`; x.fillText('CHOCOLATE', w / 2, 88); });
      g.add(B(0.16, 0.035, 0.1, 0xffffff, -0.08, 0.0195, -0.05, { mat: lab, ry: 0.15 }));
      g.add(B(0.12, 0.03, 0.08, 0x3a4a6a, 0.1, 0.017, -0.07, { ry: -0.2 }));
      g.add(C(0.04, 0.04, 0.03, 0xa8302a, 0.08, 0.017, 0.08, { seg: 24 }));
      g.add(B(0.07, 0.025, 0.07, 0x6a8a6a, -0.1, 0.0145, 0.08, { ry: 0.5 }));
      g.add(tube([[-0.2, 0.004, 0.12], [-0.05, 0.006, 0.15], [0.1, 0.004, 0.12]], 0.0015, 0xd8cfb0));
      return g;
    },
  });
  const chochinMat = (lit) => (lit ? bmatT : tmat)(lit ? 'chochin-lit' : 'chochin', 128, 128, (x, w, h) => { x.fillStyle = lit ? '#f6d48a' : '#e6dcc4'; x.fillRect(0, 0, w, h); x.strokeStyle = lit ? 'rgba(150,90,30,.6)' : 'rgba(110,90,60,.6)'; x.lineWidth = 2; for (let y = 4; y < h; y += 8) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } });
  R('chochin', {
    name: '활대 초롱', room: '6 池袋 諸戸 저택 뜰 / 8 諸戸屋敷 / 10 섬의 밤길', kind: 'hand', size: [0.24, 0.75, 0.2],
    desc: '저격 직후 諸戸가 書生에게 켜 오게 한 「提灯」 두 개로 문밖과 뜰을 뒤졌다(乃木将軍の秘密). 섬에는 전등이 없어 밤길에도 쓴다. 대나무 활대에 매단 종이 등(지름 20cm, 높이 32cm), 검은 칠 위아래 뚜껑(고증 추정, 문장 없음). 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = grp(), cm = chochinMat(!!o.lit);
      g.add(C(0.1, 0.1, 0.32, 0xffffff, 0, 0.42, 0, { mat: cm, seg: 18 }));
      [0.25, 0.59].forEach((y) => g.add(C(0.07, 0.07, 0.03, K.lacq, 0, y, 0, { seg: 16 })));
      g.add(C(0.007, 0.007, 0.75, K.bamboo, -0.14, 0.375, 0, { seg: 6 }));
      [0.62, 0.23].forEach((y) => g.add(B(0.14, 0.012, 0.012, K.bambooD, -0.07, y, 0)));
      if (o.lit) g.add(glowBall(0.02, 0xffd890, 0, 0.36, 0));
      return g;
    },
  });

  // ======================================================================
  // 7. 神田 探偵本部 — 西洋料理屋 2층 6畳 셋방 (7월 하순)
  // ======================================================================
  R('ladder-stair', {
    name: '가파른 사다리 계단', room: '7 神田 探偵本部', kind: 'floor', size: [0.8, 2.76, 1.4],
    desc: '아래층 서양요리점에서 2층 셋방으로 오르는 「急な梯子段」(乃木将軍の秘密). 기울기 약 65°, 디딤판 11단(폭 68cm), 가운데가 닳아 검다(고증 추정). 뒤(-z)로 올라간다.',
    build: () => {
      const g = grp(), Ht = 2.7, run = 1.25, L = Math.hypot(Ht, run), th = Math.atan2(run, Ht);
      [-0.37, 0.37].forEach((x) => g.add(B(0.06, L, 0.14, 0xffffff, x, Ht / 2 + 0.03, 0, { mat: woodMat('hashigo', '#6a4e34', 61), rx: -th })));
      for (let i = 1; i <= 11; i++) {
        const y = i * 0.245 - 0.015, z = run / 2 - y * run / Ht;
        g.add(B(0.68, 0.03, 0.2, K.hinokiO, 0, y, z));
        g.add(B(0.3, 0.031, 0.12, 0x5a4430, 0, y, z + 0.02, { ink: false }));
      }
      return g;
    },
  });
  R('nageshi-frame', {
    name: '인방에 걸린 낡은 액자', room: '7 神田 探偵本部', kind: 'wall', size: [1.1, 0.5, 0.16],
    desc: '화자가 두 권(系図帳·잡기장)을 숨긴 곳: 「長押にかけてあった古い額の、裏の表装の破れ目に」 밀어 넣었다(北川刑事と一寸法師) — 그리고 도둑맞았다(岩屋島). 長押 한 토막, 앞으로 기울여 건 검은 테의 扁額(0.9×0.36m), 바랜 裂地 표장, 글씨 「温故知新」(오른쪽에서 왼쪽으로)은 고증 추정. 오른쪽 아래 찢어진 틈. 상태: o.hidden 이면 틈에서 두 권의 모서리가 비어져 나온다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(1.1, 0.09, 0.045, K.sugi, 0, 1.87, 0.0225));
      const art = tex('gaku', 360, 144, (x, w, h) => {
        x.fillStyle = '#6a5a46'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#3a2e22', 2, 271, 0.05, 0.2);
        x.fillStyle = '#e2d8be'; x.fillRect(24, 20, w - 48, h - 40); speck(x, w, h, 80, '#8a7a5a', 2, 272, 0.04, 0.12);
        x.fillStyle = '#1f1a16'; x.font = `bold 62px ${FB}`; x.textAlign = 'center'; x.textBaseline = 'middle';
        ['신', '지', '고', '온'].forEach((c, i) => x.fillText(c, 70 + i * 74, h / 2 + 2));
        x.fillStyle = '#a83a2a'; x.fillRect(w - 50, 30, 14, 14);
        x.strokeStyle = '#1a1410'; x.lineWidth = 3; x.beginPath(); x.moveTo(w - 70, h - 22); x.lineTo(w - 26, h - 34); x.stroke();
      });
      const p = piv(g, 0, 1.82, 0.05, { rx: -0.27 });
      p.add(B(0.84, 0.3, 0.01, 0xffffff, 0, -0.18, 0.0, { mat: T.mat(0xffffff, { map: art }) }));
      [[0, -0.015, 0.9, 0.03], [0, -0.345, 0.9, 0.03]].forEach(([x, y, w, h]) => p.add(B(w, h, 0.03, K.lacq, x, y, 0.005)));
      [-1, 1].forEach((s) => p.add(B(0.03, 0.36, 0.03, K.lacq, s * 0.435, -0.18, 0.005)));
      if (o.hidden) { p.add(B(0.1, 0.008, 0.06, 0x2a3048, 0.33, -0.31, 0.012, { rz: 0.15 })); p.add(B(0.09, 0.01, 0.05, 0x8a8a70, 0.36, -0.3, 0.02, { rz: 0.1 })); }
      [-0.35, 0.35].forEach((x) => g.add(B(0.012, 0.05, 0.03, K.ironD, x, 1.83, 0.05)));
      return g;
    },
  });
  const bronzeMat = () => tmat('nogi-bronze', 256, 256, (x, w, h) => {
    x.fillStyle = '#5a4a32'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 300, '#3a3020', 3, 281, 0.1, 0.3); speck(x, w, h, 120, '#7a6a40', 2, 282, 0.1, 0.3);
    const r = rng(283); x.fillStyle = '#e8e4d8';
    for (let i = 0; i < 26; i++) { x.globalAlpha = 0.85; x.beginPath(); x.ellipse(r() * w, r() * h, 3 + r() * 12, 2 + r() * 7, r() * 3, 0, 7); x.fill(); }   // 물감이 벗겨져 드러난 흰 석고
    x.globalAlpha = 1;
  });
  R('nogi-bust', {
    name: '코 떨어진 노기 대장 석고 흉상', room: '7 神田 探偵本部', kind: 'hand', size: [0.26, 0.36, 0.17],
    desc: '深山木가 등기소포로 보낸 「品物」. 원작: 석고에 물감을 칠해 청동처럼 보이게 한 乃木大将 반신상, 「肖像屋の店先に…ころがっている」 흔한 물건, 오래돼 물감이 벗겨지고 「鼻が欠けて」 있다(鼻欠けの乃木大将). 한 번 둘로 쪼갰다가 새 석고로 붙인 가는 선이 손끝에 침을 묻혀 문지르면 보인다, 속엔 솜(乃木将軍の秘密·「弥陀の利益」). 높이 36cm, 군복 깃과 훈장, 수염(치수 고증 추정). 상태: o.broken 이면 기둥에 부딪쳐 깬 뒤 — 조각, 솜, 그 속의 系図帳과 잡기장.',
    build: (o = {}) => {
      const g = grp(), bm = bronzeMat(), seam = 0xd6d0c0;
      if (o.broken) {
        const r = rng(291);
        for (let i = 0; i < 7; i++) { const s = 0.04 + r() * 0.07; g.add(lump(s, s * 0.6, s * 0.8, 0xffffff, -0.18 + r() * 0.36, s * 0.3, -0.12 + r() * 0.24, 292 + i, { mat: bm, amp: 0.4 })); }
        for (let i = 0; i < 5; i++) g.add(lump(0.08 + r() * 0.05, 0.04, 0.07, 0xf4f2ec, -0.08 + r() * 0.16, 0.02 + i * 0.012, -0.05 + r() * 0.1, 300 + i, { amp: 0.5, ink: false }));
        g.add(B(0.165, 0.012, 0.245, 0x2a3048, -0.03, 0.006, 0.05, { ry: 0.3 }));
        g.add(B(0.15, 0.012, 0.21, 0x8a8a70, 0.08, 0.018, 0.04, { ry: -0.2 }));
        return centerXZ(g);
      }
      g.add(B(0.17, 0.04, 0.13, 0xffffff, 0, 0.02, 0, { mat: bm }));
      const chest = C(0.115, 0.13, 0.13, 0xffffff, 0, 0.105, 0, { mat: bm, seg: 20 }); chest.scale.z = 0.62; g.add(chest);
      const sh = BL(0.13, 0xffffff, 0, 0.17, 0, { mat: bm }); sh.scale.set(1.0, 0.32, 0.6); g.add(sh);
      g.add(C(0.045, 0.05, 0.035, 0xffffff, 0, 0.21, 0.005, { mat: bm, seg: 14 }));
      const hd = BL(0.072, 0xffffff, 0, 0.285, 0.005, { mat: bm }); hd.scale.set(0.95, 1.1, 1.0); g.add(hd);
      g.add(lump(0.075, 0.06, 0.05, 0xffffff, 0, 0.235, 0.05, 293, { mat: bm, amp: 0.3 }));
      g.add(B(0.05, 0.012, 0.02, 0xffffff, 0, 0.262, 0.07, { mat: bm }));
      [-1, 1].forEach((s) => g.add(lump(0.018, 0.035, 0.02, 0xffffff, s * 0.068, 0.285, 0.0, 294 + s, { mat: bm, amp: 0.2 })));
      g.add(B(0.07, 0.012, 0.02, 0xffffff, 0, 0.31, 0.058, { mat: bm }));
      g.add(B(0.018, 0.02, 0.004, 0xe8e4d8, 0, 0.285, 0.079, { t: 0.001 }));   // 코가 떨어져 드러난 흰 석고
      [-0.03, 0, 0.03].forEach((x, i) => g.add(C(0.009, 0.009, 0.004, i === 1 ? K.gold : 0xb9b6ad, x - 0.02, 0.13, 0.078, { rx: PI / 2, seg: 10, t: 0.001 })));
      g.add(B(0.002, 0.18, 0.002, seam, 0, 0.1, 0.081, { ink: false }));
      g.add(B(0.002, 0.2, 0.002, seam, 0, 0.18, -0.081, { ink: false }));
      g.add(B(0.002, 0.002, 0.12, seam, 0, 0.364, 0.0, { ink: false }));
      return g;
    },
  });
  const brocade = () => tmat('keizu-cover', 256, 384, (x, w, h) => {
    x.fillStyle = '#2a3048'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(190,160,90,.55)'; x.lineWidth = 2;
    const s = 20;
    for (let j = 0; j < h / (s * 1.5) + 1; j++) for (let i = 0; i < w / (s * 1.73) + 1; i++) {
      const cx = i * s * 1.73 + (j % 2) * s * 0.866, cy = j * s * 1.5;
      x.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2 + PI / 6; x.lineTo(cx + Math.cos(a) * s * 0.9, cy + Math.sin(a) * s * 0.9); } x.closePath(); x.stroke();
    }
    speck(x, w, h, 160, '#5a5a6a', 6, 301, 0.08, 0.25);
    x.fillStyle = '#d6ccb0'; x.fillRect(w - 60, 20, 36, 150); speck(x, w, h, 20, '#8a7a5a', 2, 302);
  });
  const keizuPage = (side) => tex('keizu-' + side, 256, 384, (x, w, h) => {
    paperBG(x, w, h, '#e6dcc0', side === 'r' ? 311 : 312, { age: 0.3 });
    x.strokeStyle = '#b03a2e'; x.lineWidth = 3;
    if (side === 'r') {
      x.fillStyle = '#8a7a5a';
      x.beginPath(); x.moveTo(w, 0); for (let y = 0; y <= h; y += 12) x.lineTo(w - 6 - (y * 7 % 11), y); x.lineTo(w, h); x.fill();   // 앞부분이 찢겨 나간 자리
      scribble(x, w - 34, 30, 200, 20, 313, 'rgba(40,30,20,.4)');
      x.beginPath(); x.moveTo(w - 90, 0); x.lineTo(w - 90, 40); x.stroke();
      x.fillStyle = '#1f1a16'; x.font = `bold 30px ${FM}`;
      vtext(x, '9대', w - 90, 56, 26); x.font = `bold 22px ${FM}`; vtext(x, '하루노부', w - 90, 114, 22);
      x.font = `15px ${FM}`;
      ['아명 마타시로', '교와 3년 가독 상속', '녹봉 200석', '분세이 12년 3월 21일', '사망'].forEach((c, i) => vtext(x, c, w - 128 - i * 26, 60, 15));
      x.strokeStyle = '#b03a2e'; x.beginPath(); x.moveTo(w - 90, 200); x.lineTo(w - 90, 300); x.lineTo(0, 300); x.stroke();
    } else {
      x.beginPath(); x.moveTo(w, 300); x.lineTo(30, 300); x.stroke();
      [w - 60, 130, 40].forEach((cx, i) => { x.beginPath(); x.moveTo(cx, 300); x.lineTo(cx, 320); x.stroke(); scribble(x, cx, 30 + i * 20, 260, 22, 314 + i, 'rgba(40,30,20,.55)'); x.fillStyle = 'rgba(60,40,30,.25)'; x.beginPath(); x.ellipse(cx, 120 + i * 30, 18, 40, 0, 0, 7); x.fill(); });
    }
  });
  const hogoTex = () => tex('hogo', 256, 384, (x, w, h) => {
    paperBG(x, w, h, '#d9ccaa', 321, { age: 0.35 });
    for (let i = 0; i < 8; i++) scribble(x, w - 20 - i * 30, 20, h - 30, 18, 322 + i, 'rgba(60,50,40,.18)');   // 비쳐 보이는 반고의 옛 글씨
    x.fillStyle = 'rgba(200,170,90,.25)'; x.fillRect(0, 0, w, 14); x.fillRect(0, h - 14, w, 14);   // 풀 자국
    x.fillStyle = '#16120e'; x.font = `bold 24px ${FB}`;
    ['신과 부처가 만나거든', '손방의 귀신을 쳐부수고', '미타의 이익을 찾을지어다', '육도의 갈림길에서 헤매지 마라'].forEach((c, i) => vtext(x, c, w - 44 - i * 52, 26, 23, { jit: 0.12, seed: 330 + i, gap: 1.02 }));
  });
  R('keizucho', {
    name: '히구치 집안의 계보책', room: '1 호텔(맡김) / 7 神田 探偵本部', kind: 'hand', size: [0.165, 0.013, 0.245],
    desc: '세 살 初代의 보자기에 들어 있던 계보첩, 初代가 「命から二番目に大切な」 것이라며 화자에게 맡겼다. 「古風な織物の表紙」, 무사풍 이름들이 「朱線」으로 이어질 뿐, 앞부분이 찢겨 藩·주소가 없다. 기재 예 「九代、春延、幼名又四郎、享和三年家督、賜二百石、文政十二年三月二十一日没」(異様なる恋·「弥陀の利益」). 남색 亀甲 무늬 직물 표지, 오른쪽 철, 16.5×24.5cm(치수 고증 추정). 春延 외의 이름은 원문에 없어 번진 먹으로 둔다. 상태: o.open 이면 펼친 두 쪽, o.peeled 면 深山木가 벗긴 표지 — 겉 직물과 심지 사이 덧댄 반고의 주문이 드러난다.',
    build: (o = {}) => {
      const g = grp();
      if (o.open) {
        g.add(B(0.33, 0.008, 0.245, K.paperY, 0, 0.004, 0));
        g.add(flat(0.165, 0.245, keizuPage('l'), -0.0825, 0.0085, 0));
        g.add(flat(0.165, 0.245, keizuPage('r'), 0.0825, 0.0085, 0));
        return g;
      }
      g.add(B(0.16, 0.01, 0.24, K.paperY, 0, 0.006, 0));
      g.add(B(0.165, 0.001, 0.245, 0x2a3048, 0, 0.0005, 0));
      [-0.09, -0.03, 0.03, 0.09].forEach((z) => g.add(B(0.012, 0.0125, 0.002, 0xd8cfb0, 0.074, 0.006, z, { t: 0.0005 })));
      if (o.peeled) {
        g.add(flat(0.16, 0.24, tex('shinshi', 64, 96, (x, w, h) => { x.fillStyle = '#9a8a6a'; x.fillRect(0, 0, w, h); speck(x, w, h, 60, '#5a4a3a', 1.5, 9); }), 0, 0.0115, 0));
        const p = piv(g, 0.0825, 0.012, 0, { rz: -2.2 });
        p.add(M(new THREE.PlaneGeometry(0.165, 0.245), 0xffffff, -0.0825, 0.0005, 0, { rx: -PI / 2, ink: false, mat: brocade() }));
        p.add(M(new THREE.PlaneGeometry(0.16, 0.24), 0xffffff, -0.0825, -0.0005, 0, { rx: PI / 2, ink: false, mat: T.mat(0xffffff, { map: hogoTex() }) }));
      } else g.add(M(new THREE.PlaneGeometry(0.165, 0.245), 0xffffff, 0, 0.0115, 0, { rx: -PI / 2, ink: false, mat: brocade() }));
      return g;
    },
  });
  R('ango-hogo', {
    name: '표지 속 파지(주문 4행)', room: '7 神田 探偵本部', kind: 'hand', size: [0.155, 0.002, 0.235],
    desc: '系図帳 표지의 직물 뒤에 덧댄(裏打ち) 반고에 쓴 검은 글씨(「弥陀の利益」). 원문 그대로 「神と仏がおうたなら／巽の鬼をうちやぶり／弥陀の利益をさぐるべし／六道の辻に迷うなよ」, お家流를 흉내 낸 교양 없는 노인의 서툰 붓글씨. 반고라 옛 글씨가 희미하게 비치고 가장자리에 풀 자국. 春雄의 조부가 썼다(大団円).',
    build: () => grp(flat(0.155, 0.235, hogoTex(), 0, 0.001, 0)),
  });
  const zakkiTex = (side) => tex('zakki-' + side, 256, 360, (x, w, h) => {
    if (side === 'cover') {
      x.fillStyle = '#7d8670'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#3a4030', 3, 341, 0.1, 0.3);
      x.strokeStyle = '#2e3226'; x.lineWidth = 3; x.strokeRect(16, 16, w - 32, h - 32); x.lineWidth = 1; x.strokeRect(22, 22, w - 44, h - 44);
      x.fillStyle = '#e2dcc8'; x.fillRect(w / 2 - 30, 60, 60, 170); x.fillStyle = '#2a2a24'; x.font = `bold 42px ${FM}`; vtext(x, '잡기장', w / 2, 98, 42, { gap: 1.12 });
      x.fillStyle = 'rgba(30,26,20,.5)'; [[0, 0], [w, 0], [0, h], [w, h]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 26, 0, 7); x.fill(); });
      return;
    }
    paperBG(x, w, h, '#ddd5bc', side === 'r' ? 342 : 343, { age: 0.3 });
    x.strokeStyle = 'rgba(80,100,140,.25)'; x.lineWidth = 1; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(w - 16 - i * 20, 10); x.lineTo(w - 16 - i * 20, h - 10); x.stroke(); }
    const n = side === 'r' ? 11 : 6;
    for (let i = 0; i < n; i++) scribble(x, w - 26 - i * 20, 20, h - 20 - (i * 37 % 60), 14, 350 + i + (side === 'r' ? 0 : 20), 'rgba(70,70,76,.55)');
    if (side === 'l') { x.fillStyle = 'rgba(60,60,66,.85)'; x.font = `17px ${FG}`; vblock(x, '부디 그 사람이 한번 더 와 주시기를', w - 26 - 6 * 20, 22, 16, 10, 20, { jit: 0.3, seed: 361 }); }
  });
  R('zakki-cho', {
    name: '쌍둥이 수기(연필 잡기장)', room: '7 神田 探偵本部', kind: 'hand', size: [0.15, 0.012, 0.21],
    desc: '석고상의 솜 밑에서 나온 둘째 권: 「殆ど全頁鉛筆の細字で埋まった古い雑記帳」(「弥陀の利益」), 원본은 가나와 취음자투성이, 사투리, 「満足に字の形をなしていない」(奇妙な通信). 秀가 노래 선생에게 졸라 얻은 공책에 吉이 자는 사이 썼다. 회녹색 종이 표지에 인쇄된 「雜記帳」, 닳은 모서리(표지는 고증 추정). 상태: o.open 이면 마지막 장 — 원문 마지막 줄 「どうかもう一度、あの人が来て下さいますように。」. 다른 줄은 흐린 연필 자국이다(화자가 옮겨 쓴 본문을 재현하지 않는다).',
    build: (o = {}) => {
      const g = grp();
      if (o.open) {
        g.add(B(0.3, 0.006, 0.21, K.paperY, 0, 0.003, 0));
        g.add(flat(0.15, 0.21, zakkiTex('l'), -0.075, 0.0065, 0));
        g.add(flat(0.15, 0.21, zakkiTex('r'), 0.075, 0.0065, 0));
        return g;
      }
      g.add(B(0.148, 0.01, 0.208, K.paperY, 0, 0.006, 0));
      g.add(B(0.15, 0.001, 0.21, 0x7d8670, 0, 0.0005, 0));
      g.add(flat(0.15, 0.21, zakkiTex('cover'), 0, 0.0115, 0));
      return g;
    },
  });
  const techoTex = (side) => tex('techo-' + side, 180, 300, (x, w, h) => {
    paperBG(x, w, h, '#ebe4cf', side.length * 13, { age: 0.15 });
    x.strokeStyle = 'rgba(120,140,170,.3)'; x.lineWidth = 1; for (let y = 20; y < h; y += 16) { x.beginPath(); x.moveTo(8, y); x.lineTo(w - 8, y); x.stroke(); }
    x.strokeStyle = 'rgba(60,60,66,.9)'; x.fillStyle = 'rgba(60,60,66,.9)'; x.lineWidth = 1.6;
    const P = (a, b, s) => { x.beginPath(); x.arc(a, b, 3, 0, 7); x.fill(); x.font = `15px ${FG}`; x.textAlign = 'left'; x.fillText(s, a + 6, b - 4); };
    if (side === 'tri-r') {   // 鳥居–地蔵–그림자 삼각형 縮図(三角形の頂点)
      P(40, 60, '도리이'); P(140, 230, '지장'); P(110, 240, '그림자');
      x.beginPath(); x.moveTo(40, 60); x.lineTo(140, 230); x.moveTo(40, 60); x.lineTo(110, 240); x.stroke();
      x.beginPath(); x.moveTo(110, 240); x.lineTo(140, 230); x.stroke();
      x.font = `14px ${FG}`; x.fillText('두 칸', 112, 262); x.fillText('5시 25분', 20, 285);
      x.beginPath(); x.arc(40, 60, 40, 1.0, 1.17); x.stroke();
    } else if (side === 'tri-l') {   // 이튿날: 土蔵 용마루 그림자 + 鬼瓦 2尺 보정 → 제3 꼭짓점
      P(40, 50, '창고 용마루'); P(120, 220, '그림자'); P(150, 205, '우물');
      x.beginPath(); x.moveTo(40, 50); x.lineTo(120, 220); x.moveTo(40, 50); x.lineTo(150, 205); x.stroke();
      x.font = `14px ${FG}`; x.fillText('귀면와 약 2자', 16, 270); x.fillText('5시 25분', 16, 290);
    } else {   // 기억으로 다시 그린 상상도(奇妙な通信)
      x.beginPath(); x.moveTo(10, 120); x.lineTo(w - 10, 120); x.stroke();
      x.beginPath(); x.moveTo(15, 110); x.quadraticCurveTo(60, 88, 110, 112); x.stroke();
      x.strokeRect(110, 140, 40, 40); x.beginPath(); x.moveTo(20, 200); x.lineTo(w - 10, 196); x.stroke();
      x.beginPath(); x.moveTo(30, 170); x.quadraticCurveTo(70, 140, 105, 170); x.stroke();
      x.font = `14px ${FG}`; x.textAlign = 'left'; x.fillText('소', 50, 84);
    }
  });
  R('techo-notebook', {
    name: '화자의 수첩과 연필', room: '7 神田 / 10 서쪽 해안 / 11 古井戸', kind: 'hand', size: [0.105, 0.016, 0.15],
    desc: '화자가 「手帳に鉛筆で」 기억 속 해안을 다시 그려 諸戸에게 보였고(奇妙な通信), 섬에서는 鳥居–地蔵–그림자 세 점의 「縮図」를 그리고 시각 5시 25분을 적었다(三角形の頂点). 갈색 가죽 표지 수첩(9×15cm)과 연필(고증 추정). 수첩에 적힌 것 가운데 「二間」 「五時二十五分」 「約二尺」만 원작 수치이고 그림은 그 내용을 따른 재현. 상태: o.page = \'sketch\'(상상도) 또는 \'triangle\'(삼각형 두 쪽)이면 펼친다.',
    build: (o = {}) => {
      const g = grp();
      if (o.page) {
        const tri = o.page === 'triangle';
        g.add(B(0.18, 0.006, 0.15, K.paperY, 0, 0.003, 0));
        g.add(flat(0.09, 0.15, techoTex(tri ? 'tri-l' : 'blank'), -0.045, 0.0065, 0));
        g.add(flat(0.09, 0.15, techoTex(tri ? 'tri-r' : 'sketch'), 0.045, 0.0065, 0));
        g.add(C(0.0035, 0.0035, 0.13, 0x3a6a3a, 0.105, 0.0035, 0, { rx: PI / 2, seg: 6 }));
        return centerXZ(g);
      }
      g.add(B(0.09, 0.014, 0.15, 0x5a3a26, 0, 0.007, 0));
      g.add(B(0.084, 0.012, 0.004, K.paperY, 0.002, 0.007, 0.075));
      g.add(C(0.0035, 0.0035, 0.13, 0x3a6a3a, 0.051, 0.0035, 0, { rx: PI / 2, seg: 6 }));
      return centerXZ(g);
    },
  });
  R('yanagi-gori', {
    name: '버들고리', room: '7 神田(가져온 짐) / 화자의 방 押入', kind: 'floor', size: [0.76, 0.33, 0.46],
    desc: '화자가 乃木 석고상을 깊이 숨긴 「押入れの中の、がらくた道具を入れた行李」(鼻欠けの乃木大将) — 방이 두 번 뒤져졌지만 무사했다. 버들가지 엮음 몸통에 깊은 뚜껑, 두 줄로 묶은 삼끈(2尺5寸×1尺5寸, 고증 추정). 상태: o.open 이면 뚜껑을 옆에 세우고 헌 신문에 싼 덩어리와 잡동사니가 보인다.',
    build: (o = {}) => {
      const g = grp(), wm = tmat('yanagi', 128, 128, (x, w, h) => { x.fillStyle = '#b8a070'; x.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 5) { x.fillStyle = (y / 5) % 2 ? 'rgba(90,70,40,.35)' : 'rgba(240,225,180,.3)'; x.fillRect(0, y, w, 4); } x.strokeStyle = 'rgba(90,70,40,.4)'; for (let xx = 0; xx < w; xx += 12) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); } });
      g.add(B(0.74, 0.28, 0.44, 0xffffff, 0, 0.14, 0, { mat: wm }));
      if (o.open) {
        g.add(B(0.76, 0.12, 0.46, 0xffffff, 0.55, 0.23, 0, { mat: wm, rz: PI / 2 - 0.2 }));
        g.add(lump(0.3, 0.2, 0.22, 0xd9d2c0, -0.15, 0.2, 0, 371, { amp: 0.25 }));
        g.add(lump(0.25, 0.1, 0.2, K.indigo, 0.18, 0.22, 0.05, 372, { amp: 0.3 }));
        return centerXZ(g);
      }
      g.add(B(0.76, 0.12, 0.46, 0xffffff, 0, 0.27, 0, { mat: wm }));
      [-0.2, 0.2].forEach((x) => { g.add(B(0.012, 0.004, 0.465, 0xcdbf9a, x, 0.332, 0)); g.add(B(0.012, 0.33, 0.004, 0xcdbf9a, x, 0.165, 0.232)); });
      return g;
    },
  });

  // ======================================================================
  // 8. 岩屋島 諸戸屋敷 — 무너진 토담, 파헤쳐진 뜰, 객실, 긴 다다미 복도
  // ======================================================================
  const kawaraLichen = () => tmat('kawara-oni', 128, 128, (x, w, h) => { x.fillStyle = '#5a5d61'; x.fillRect(0, 0, w, h); speck(x, w, h, 160, '#2e3034', 2, 421, 0.1, 0.3); speck(x, w, h, 70, '#a8a46a', 4, 422, 0.2, 0.5); });
  const dozoWall = () => plasterMat('dozo', '#e3dfd4', 14, 401, { under: '#7d6648' });
  R('rotten-gate', {
    name: '모로토 저택의 썩은 표문', room: '8 諸戸屋敷 앞', kind: 'floor', size: [3.2, 3.12, 1.3],
    desc: '멀리서는 성곽 같은 큰 지붕이었지만 가까이 가면 「崩れた土塀、腐った門」(諸戸屋敷). 문 안은 경계 없이 곧장 뒤뜰. 기와 얹은 腕木門(폭 2.4m, 기둥 7寸 각), 빠진 기와, 한 짝은 조금 열리고 한 짝은 경첩이 빠져 비스듬히 처진 널문, 발치의 무너진 흙덩이(형식·치수 고증 추정).',
    build: () => {
      const g = grp(), wd = woodMat('rotten', '#5f554a', 411), tm = tileMat('gate', 5, 14, 412);
      [-1.2, 1.2].forEach((x) => { g.add(B(0.21, 2.6, 0.21, 0xffffff, x, 1.3, 0, { mat: wd })); g.add(B(0.12, 0.12, 1.1, 0xffffff, x, 2.63, 0, { mat: wd })); });
      g.add(B(2.8, 0.24, 0.24, 0xffffff, 0, 2.45, 0, { mat: wd }));
      [-1, 1].forEach((s) => g.add(B(3.2, 0.06, 0.75, 0xffffff, 0, 2.88, s * 0.33, { rx: s * 0.5, mat: tm })));
      g.add(B(3.2, 0.12, 0.14, K.kawaraD, 0, 3.06, 0));
      const dm = boardMat('rottendoor', '#5a5048', 6, { weather: true, nails: true });
      g.add(B(1.08, 2.1, 0.05, 0xffffff, -0.56, 1.08, 0.02, { mat: dm, ry: 0.15 }));
      g.add(B(1.08, 2.05, 0.05, 0xffffff, 0.72, 1.12, 0.32, { mat: dm, ry: -0.6, rz: 0.1 }));
      [[-1.0, 0.5], [0.3, 0.55], [1.4, -0.4]].forEach(([x, z], i) => g.add(lump(0.35, 0.18, 0.3, K.arakabe, x, 0.09, z, 413 + i)));
      return centerXZ(g);
    },
  });
  R('dobei-wall', {
    name: '기와 얹은 토담 한 칸 구간', room: '8 諸戸屋敷 / 9 土蔵 담 밖', kind: 'floor', size: [1.9, 2.45, 0.62],
    desc: '初代의 기억에 「万里の長城の様に」 위엄 있던 토담(思出の一夜), 지금은 무너지고 벗겨졌다(諸戸屋敷). 土蔵이 이 담에 바짝 붙어 서 있어 담 밖 길에서 창을 올려다볼 수 있다(諸戸屋敷·三日間). 막돌 기단 위 높이 1.85m 흙벽(두께 42cm)에 흰 회반죽이 벗겨져 荒壁이 드러나고, 위에 맞배 기와(치수 고증 추정). 상태: o.collapsed 이면 한가운데가 무너져 내린 구간.',
    build: (o = {}) => {
      const g = grp(), pm = plasterMat('dobei', '#d6d0c0', 10, 431, { under: '#7d6648' }), tm = tileMat('dobei', 4, 12, 432);
      g.add(B(1.82, 0.3, 0.6, 0xffffff, 0, 0.15, 0, { mat: stoneMat('dobei-base', K.graniteD, 433, true) }));
      if (o.collapsed) {
        [-1, 1].forEach((s) => g.add(B(0.5, 1.85, 0.42, 0xffffff, s * 0.66, 1.225, 0, { mat: pm })));
        g.add(B(0.82, 0.7, 0.42, 0xffffff, 0, 0.65, 0, { mat: pm }));
        for (let i = 0; i < 6; i++) g.add(lump(0.3 + (i % 3) * 0.1, 0.18, 0.28, i % 2 ? K.arakabe : K.shikkuiO, -0.5 + i * 0.2, 0.09, 0.45 - (i % 2) * 0.9, 434 + i));
        [-1, 1].forEach((s) => g.add(B(0.6, 0.05, 0.42, 0xffffff, s * 0.66, 2.24, s * 0.0 + 0.1, { rx: 0.45, mat: tm })));
        return g;
      }
      g.add(B(1.82, 1.85, 0.42, 0xffffff, 0, 1.225, 0, { mat: pm }));
      [-1, 1].forEach((s) => g.add(B(1.9, 0.05, 0.36, 0xffffff, 0, 2.27, s * 0.16, { rx: s * 0.45, mat: tm })));
      g.add(B(1.9, 0.1, 0.12, K.kawaraD, 0, 2.4, 0));
      return g;
    },
  });
  R('dug-garden', {
    name: '파헤쳐진 뒤뜰', room: '8 諸戸屋敷 뜰', kind: 'floor', size: [3.0, 0.54, 3.0],
    desc: '「庭全体が、まるで耕しでもした様に掘り返され」, 몇 안 되는 나무도 쓰러지거나 뿌리째 뽑혀 내던져져 있다(諸戸屋敷). 丈五郎의 보물찾기 흔적 — 본인은 「六めの仕業だよ」라 둘러댄다. 3×3m 구간: 구덩이 다섯, 흙더미, 뿌리째 뽑힌 해송, 버려진 괭이(고증 추정).',
    build: () => {
      const g = grp(), mm = mudMat('garden', '#6a5640', 441, false);
      g.add(B(3.0, 0.02, 3.0, 0xffffff, 0, 0.01, 0, { mat: mm }));
      [[-0.9, -0.8, 0.35], [0.5, -0.9, 0.3], [-0.2, 0.3, 0.4], [0.95, 0.6, 0.28], [-1.0, 0.95, 0.25]].forEach(([x, z, r]) => g.add(C(r, r, 0.004, 0x2a2016, x, 0.022, z, { ink: false, seg: 16 })));
      [[-0.45, -0.7], [0.95, -0.45], [0.2, 0.75], [-0.75, 0.3], [0.45, 0.15], [1.2, 1.2], [-1.25, -0.2], [0.0, -1.25]].forEach(([x, z], i) => g.add(lump(0.4 + (i % 3) * 0.1, 0.12 + (i % 2) * 0.08, 0.35, 0xffffff, x, 0.1, z, 442 + i, { mat: mm, amp: 0.4 })));
      g.add(C(0.07, 0.09, 1.8, K.bark, -0.2, 0.12, -0.05, { rz: PI / 2 - 0.05, ry: 0.6, seg: 8 }));
      g.add(lump(0.55, 0.5, 0.5, 0x5a4636, -0.95, 0.27, 0.55, 451, { amp: 0.5 }));
      for (let i = 0; i < 4; i++) g.add(tube([[-0.95, 0.3, 0.55], [-0.95 + Math.cos(i * 1.6) * 0.35, 0.15 + i * 0.08, 0.55 + Math.sin(i * 1.6) * 0.35], [-0.95 + Math.cos(i * 1.6) * 0.55, 0.05, 0.55 + Math.sin(i * 1.6) * 0.5]], 0.018, 0x4a3a2c));
      [[0.6, 0.45, 0.32], [0.9, -0.3, 0.25]].forEach(([x, z, s], i) => { const br = lump(0.06 + s * 0.1, 0.4 + s, 0.06 + s * 0.1, K.leafD, x, 0.12, z, 452 + i, { amp: 0.2 }); br.rotation.z = 1.4; g.add(br); });
      g.add(C(0.016, 0.016, 1.1, K.oak, 0.6, 0.03, -0.55, { rz: PI / 2, ry: 0.3, seg: 6 }));
      g.add(B(0.18, 0.012, 0.22, K.iron, 1.12, 0.03, -0.38, { ry: 0.3 }));
      return g;
    },
  });
  R('garden-shrine', {
    name: '뜰의 사당', room: '8 諸戸屋敷 뜰', kind: 'floor', size: [1.2, 1.75, 1.2],
    desc: '넓은 뜰 안에 「何を祭ったのか、可成立派なお社がある」(神と仏) — 주문의 「神」으로는 쓰이지 않는 함정. 화강암 두 단 기단 위 맞배지붕 목조 祠(폭 0.6m), 격자 문, 지붕 위 鰹木 셋(형식 고증 추정).',
    build: () => {
      const g = grp(), sm = stoneMat('shrine', K.granite, 461, true), wd = woodMat('shrine', '#8a7656', 462);
      g.add(B(1.2, 0.25, 1.2, 0xffffff, 0, 0.125, 0, { mat: sm }));
      g.add(B(0.95, 0.25, 0.95, 0xffffff, 0, 0.375, 0, { mat: sm }));
      g.add(B(0.6, 0.55, 0.5, 0xffffff, 0, 0.775, 0, { mat: wd }));
      g.add(B(0.4, 0.42, 0.01, 0xffffff, 0, 0.77, 0.255, { mat: tmat('kousi', 64, 64, (x, w, h) => { x.fillStyle = '#1a1410'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a7656'; for (let i = 0; i < 6; i++) { x.fillRect(i * 11 + 2, 0, 4, h); x.fillRect(0, i * 11 + 2, w, 4); } }) }));
      [-1, 1].forEach((s) => g.add(B(0.95, 0.04, 0.5, 0x5a5048, 0, 1.2, s * 0.21, { rx: s * 0.55 })));
      g.add(B(0.98, 0.06, 0.08, K.darkW, 0, 1.33, 0));
      [-0.3, 0, 0.3].forEach((x) => g.add(C(0.03, 0.03, 0.22, K.darkW, x, 1.39, 0, { rx: PI / 2, seg: 8 })));
      [-1, 1].forEach((s) => g.add(B(0.04, 0.35, 0.04, K.darkW, s * 0.18, 1.55, 0, { rz: s * 0.5 })));
      return g;
    },
  });
  const andonPaper = (lit) => (lit ? bmatT : tmat)(lit ? 'andon-lit' : 'andon', 64, 128, (x, w, h) => { x.fillStyle = lit ? '#f0b870' : '#e2d8bc'; x.fillRect(0, 0, w, h); speck(x, w, h, 30, lit ? '#a06030' : '#8a7a5a', 2, 471, 0.1, 0.3); x.fillStyle = lit ? 'rgba(120,60,20,.5)' : 'rgba(80,60,40,.4)'; x.fillRect(0, h / 2 - 1, w, 2); });
  R('andon', {
    name: '사방등', room: '8 諸戸屋敷 객실', kind: 'floor', size: [0.3, 0.8, 0.3],
    desc: '섬에는 전기가 없다. お高가 「部屋の隅の行燈」을 둘 사이에 놓고 불을 켜자 붉은 빛 속에 丈五郎의 얼굴이 떠올랐다(諸戸屋敷). 검은 칠 置き行燈(높이 80cm, 한 변 30cm), 종이 네 면, 안쪽 기름 접시와 등심, 위 손잡이(고증 추정). 사람은 만들지 않는다. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = grp(), pm = andonPaper(!!o.lit);
      g.add(B(0.3, 0.03, 0.3, K.lacq, 0, 0.015, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.02, 0.75, 0.02, K.lacq, sx * 0.13, 0.405, sz * 0.13))));
      [[0, 0.13, 0], [0, -0.13, 0], [0.13, 0, PI / 2], [-0.13, 0, PI / 2]].forEach(([x, z, ry]) => g.add(B(0.24, 0.5, 0.004, 0xffffff, x, 0.39, z, { mat: pm, ry, edges: false })));
      [0.14, 0.64].forEach((y) => { [-1, 1].forEach((s) => { g.add(B(0.28, 0.02, 0.02, K.lacq, 0, y, s * 0.13)); g.add(B(0.02, 0.02, 0.28, K.lacq, s * 0.13, y, 0)); }); });
      g.add(B(0.24, 0.01, 0.24, K.darkW, 0, 0.2, 0));
      g.add(C(0.04, 0.03, 0.012, 0x6a5a40, 0, 0.211, 0, { seg: 14 }));
      if (o.lit) g.add(glowBall(0.012, 0xffc060, 0.02, 0.23, 0));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.12, 0.02, K.lacq, s * 0.13, 0.72, 0)));
      g.add(B(0.28, 0.02, 0.02, K.lacq, 0, 0.79, 0));
      return g;
    },
  });
  R('tokonoma', {
    name: '객실의 큰 벽감', room: '8 諸戸屋敷 객실', kind: 'wall', size: [2.95, 2.42, 0.78],
    desc: '뜰에 면한 객실, 丈五郎가 「大きな床の間を背にして」 앉았다(諸戸屋敷). 폭 1間半의 床の間: 검은 칠 床框(높이 12cm), 床板, 껍질 벗긴 통나무 床柱, 落とし掛け, 곰팡이 얼룩 진 聚楽 벽, 바랜 산수 족자(족자 그림은 고증 추정). 외관에 비해 안은 손질됐지만 폐허 같다.',
    build: () => {
      const g = grp(), wm = plasterMat('toko', '#a89070', 4, 481, { under: '#6d5638' });
      g.add(B(2.73, 0.12, 0.09, K.lacq, 0, 0.06, 0.72));
      g.add(B(2.73, 0.03, 0.68, 0xffffff, 0, 0.105, 0.37, { mat: woodMat('tokoita', '#7a5634', 482) }));
      g.add(B(2.73, 2.3, 0.04, 0xffffff, 0, 1.27, 0.02, { mat: wm }));
      g.add(C(0.06, 0.068, 2.42, 0x8a6a4a, -1.41, 1.21, 0.72, { seg: 12 }));
      g.add(B(0.105, 2.42, 0.105, 0xffffff, 1.42, 1.21, 0.72, { mat: pillarMat() }));
      g.add(B(2.73, 0.06, 0.06, K.sugiD, 0, 1.85, 0.72));
      g.add(B(2.73, 0.54, 0.03, 0xffffff, 0, 2.15, 0.73, { mat: wm }));
      [-1, 1].forEach((s) => g.add(B(0.04, 2.3, 0.68, 0xffffff, s * 1.345, 1.27, 0.38, { mat: wm })));
      const scroll = tex('kakejiku', 120, 360, (x, w, h) => {
        x.fillStyle = '#6a5a3a'; x.fillRect(0, 0, w, h); x.fillStyle = '#d6ccb0'; x.fillRect(12, 50, w - 24, h - 110); speck(x, w, h, 100, '#8a7a5a', 2, 483, 0.05, 0.2);
        x.strokeStyle = 'rgba(40,40,40,.55)'; x.lineWidth = 2;
        x.beginPath(); x.moveTo(20, 200); x.lineTo(45, 120); x.lineTo(60, 160); x.lineTo(80, 95); x.lineTo(100, 190); x.stroke();
        x.beginPath(); x.moveTo(15, 250); x.quadraticCurveTo(60, 235, 105, 255); x.stroke();
        x.fillStyle = 'rgba(40,30,20,.25)'; for (let i = 0; i < 6; i++) x.fillRect(12, 80 + i * 40, w - 24, 1);
      });
      g.add(S(0.5, 1.5, scroll, 0, 1.3, 0.045));
      g.add(C(0.012, 0.012, 0.6, K.lacq, 0, 0.55, 0.05, { rz: PI / 2, seg: 8 }));
      [-0.08, 0.08].forEach((x) => g.add(B(0.03, 0.28, 0.003, 0x6a5a3a, x, 1.92, 0.05, { ink: false })));
      return g;
    },
  });
  R('tatami-corridor', {
    name: '붉게 바랜 다다미 복도(한 칸 구간)', room: '8 諸戸屋敷 긴 복도', kind: 'floor', size: [1.82, 0.056, 1.82],
    desc: '모퉁이를 돌면 「十間もある長い廊下」, 폭은 1間 이상, 옛날식으로 「赤茶けた畳が敷いてある」, 처마가 깊고 창이 적어 저녁처럼 어둡다(片輪者の群). 1間 폭 복도에 다다미 두 장을 가로로 깐 구간, 가운데가 걸어 닳았다. 열 개를 이어 10間을 만든다.',
    build: () => {
      const g = grp(), tm = tatamiMat(true);
      [-0.455, 0.455].forEach((z) => {
        g.add(B(1.82, 0.055, 0.91, 0xffffff, 0, 0.0275, z, { mat: tm }));
        [-1, 1].forEach((s) => g.add(B(1.82, 0.056, 0.03, K.heri, 0, 0.028, z + s * 0.44)));
      });
      g.add(B(0.5, 0.001, 1.82, 0x7a5a3a, 0, 0.0565, 0, { mat: gmat(0x6a4a2a, 0.25), ink: false }));
      return g;
    },
  });
  const ebiLock = (g, x, y, z) => {
    g.add(C(0.02, 0.02, 0.14, K.rust, x, y, z, { rz: PI / 2, seg: 10 }));
    g.add(torus(0.035, 0.005, K.ironD, x - 0.02, y + 0.02, z, { arc: PI }));
    g.add(C(0.012, 0.012, 0.03, K.ironD, x + 0.075, y, z, { rz: PI / 2, seg: 8 }));
  };
  R('akazu-door', {
    name: '열리지 않는 방의 널문과 자물통', room: '8 諸戸屋敷 긴 복도', kind: 'wall', size: [2.03, 2.3, 0.16],
    desc: '土蔵 말고도 「入口の板戸に、古風な錠前のおろしてある部屋」가 여기저기 있고, 한 방에선 신음이, 한 방에선 무언가 계속 덜컹거리는 소리가 났다(三日間). 안에 갇힌 사람들은 피해자이며 소품으로 만들지 않는다 — 문과 소리만. 杉 널문 두 짝, 쇠고리(掛金)에 녹슨 海老錠(형식 고증 추정). 상태: o.open 이면 자물쇠를 풀고 한 짝을 연다(片輪者の群의 해방).',
    build: (o = {}) => {
      const g = grp(), dm = boardMat('itado', '#6a5038', 5, { weather: true });
      [-1, 1].forEach((s) => g.add(B(0.105, 2.3, 0.105, 0xffffff, s * 0.96, 1.15, 0.0525, { mat: pillarMat() })));
      g.add(B(1.82, 0.045, 0.105, K.hinokiO, 0, 0.0225, 0.0525));
      g.add(B(1.82, 0.05, 0.105, K.hinokiO, 0, 1.8, 0.0525));
      g.add(B(1.82, 0.47, 0.04, 0xffffff, 0, 2.06, 0.04, { mat: plasterMat('juraku-old', '#b39874', 6, 72, { under: '#6d5638' }) }));
      const leaf = (x, z) => { const d = grp(); d.add(B(0.92, 1.73, 0.03, 0xffffff, 0, 0.865, 0, { mat: dm })); [0.25, 0.86, 1.5].forEach((y) => d.add(B(0.88, 0.04, 0.015, K.sugiD, 0, y, 0.022))); d.position.set(x, 0.045, z); return d; };
      g.add(leaf(-0.455, 0.035));
      g.add(leaf(o.open ? -0.42 : 0.455, 0.075));
      if (!o.open) { [-0.04, 0.04].forEach((x) => g.add(B(0.02, 0.06, 0.04, K.ironD, x, 0.95, 0.11))); ebiLock(g, 0, 0.9, 0.14); }
      else { ebiLock(g, -0.6, 0.02, 0.3); }
      return g;
    },
  });

  // ======================================================================
  // 9. 土蔵 — 쌍둥이가 17년 갇혀 지낸 곳(외관·담 밖·내부 2층)
  // ======================================================================
  function oniGroup(o = {}) {
    const g = grp(), km = kawaraLichen();
    if (o.broken) {
      const L = shape([[-0.3, 0], [-0.3, 0.3], [-0.33, 0.5], [-0.2, 0.6], [0, 0.66], [0.02, 0.4], [-0.05, 0.14], [-0.11, 0.14], [-0.11, 0]]);
      const Rr = shape([[0.3, 0], [0.11, 0], [0.11, 0.14], [-0.05, 0.14], [0.02, 0.4], [0, 0.66], [0.2, 0.6], [0.33, 0.5], [0.3, 0.3]]);
      g.add(ext(L, 0.1, 0xffffff, -0.25, 0.1, 0.1, { rx: -PI / 2, mat: km }));
      g.add(ext(Rr, 0.1, 0xffffff, 0.2, 0.1, -0.15, { rx: -PI / 2, ry: 0.6, mat: km }));
      for (let i = 0; i < 5; i++) g.add(lump(0.05 + i * 0.01, 0.03, 0.04, 0xffffff, -0.3 + i * 0.15, 0.015, 0.35 - (i % 2) * 0.2, 490 + i, { mat: km }));
      return groundY(g);
    }
    g.add(ext(shape([[-0.3, 0], [-0.3, 0.3], [-0.28, 0.42], [-0.33, 0.5], [-0.27, 0.56], [-0.2, 0.6], [-0.1, 0.64], [0, 0.66], [0.1, 0.64], [0.2, 0.6], [0.27, 0.56], [0.33, 0.5], [0.28, 0.42], [0.3, 0.3], [0.3, 0], [0.11, 0], [0.11, 0.14], [-0.11, 0.14], [-0.11, 0]]), 0.1, 0xffffff, 0, 0, -0.05, { mat: km }));
    [-1, 1].forEach((s) => {
      g.add(lump(0.13, 0.05, 0.06, 0xffffff, s * 0.09, 0.43, 0.08, 495 + s, { mat: km }));
      g.add(BL(0.035, 0xffffff, s * 0.085, 0.36, 0.075, { mat: km }));
      g.add(C(0.0, 0.03, 0.14, 0xffffff, s * 0.13, 0.55, 0.06, { rz: -s * 0.4, mat: km, seg: 8 }));
      g.add(C(0.0, 0.014, 0.045, 0xf0ece0, s * 0.06, 0.205, 0.07, { seg: 6 }));
      g.add(torus(0.04, 0.012, 0xffffff, s * 0.21, 0.28, 0.06, { mat: km }));
    });
    g.add(lump(0.08, 0.07, 0.06, 0xffffff, 0, 0.29, 0.085, 497, { mat: km }));
    g.add(B(0.18, 0.05, 0.02, 0x16130f, 0, 0.2, 0.06, { ink: false }));
    return g;
  }
  R('onigawara', {
    name: '흙벽 창고 용마루의 귀면와', room: '9 土蔵 지붕 / 10 그림자 측량', kind: 'floor', size: [0.66, 0.66, 0.16],
    desc: '土蔵 용마루 양 끝의 큰 귀면 기와, 「東京などでは滅多に見られない古風な珍らしい形」, 丈五郎가 새벽 안개 속에 떼어 간 것은 「二尺以上もある大きな瓦」(屋上の怪老人). 동남쪽(巽) 끝의 것이 주문의 「巽の鬼」 — 답은 기와가 아니라 그 그림자다(三角形の頂点). 높이 66cm(2尺 남짓), 두께 10cm 판에 뿔·눈·송곳니·구름 소용돌이를 붙인 いぶし 기와, 지의류 얼룩(얼굴 형태 고증 추정). 상태: o.broken 이면 丈五郎가 깨 본 뒤 — 속엔 아무것도 없다.',
    build: (o = {}) => oniGroup(o),
  });
  function dozoWin(g, x, y, z, ry) {
    const w = piv(g, x, y, z, { ry }), pm = dozoWall();
    w.add(B(0.95, 0.85, 0.12, 0xffffff, 0, 0, 0.06, { mat: pm }));
    w.add(B(0.7, 0.6, 0.02, 0x141210, 0, 0, 0.125, { ink: false }));
    for (let i = 0; i < 5; i++) w.add(C(0.0125, 0.0125, 0.6, K.ironD, -0.28 + i * 0.14, 0, 0.14, { seg: 8 }));
    [-1, 1].forEach((s) => w.add(B(0.36, 0.62, 0.08, 0xffffff, s * 0.68, 0, 0.04, { mat: pm })));
    w.add(B(1.15, 0.05, 0.35, 0xffffff, 0, 0.5, 0.17, { rx: 0.25, mat: tileMat('dozo', 6, 18, 404) }));
  }
  R('dozo-exterior', {
    name: '흰 흙벽 창고 외관(2층, 귀면와)', room: '9 土蔵 / 8 諸戸屋敷 뜰 / 10 그림자 측량', kind: 'floor', size: [7.23, 8.12, 7.54],
    desc: '初代의 기억 속 「白い大きな土蔵」, 지금은 흰 벽이 군데군데 벗겨져 해 질 녘엔 쥐색으로 흐려진다(岩屋島). 토담에 바짝 붙어 서고, 2층 뒤쪽(담 밖 쪽)에 굵은 쇠막대 박힌 작은 창(諸戸屋敷). 수기: 창은 위층 둘·아래층 둘, 각각 쇠막대 다섯, 문은 늘 밖에서 잠기는 「厚い壁の様な扉」(人外境便り). 바닥 6×6m(안쪽 약 3間 사방), 처마 5.9m, 용마루 꼭대기 7.52m, 鬼瓦 꼭대기 8.12m — 용마루보다 2尺(0.6m) 높아 「約二尺丈け余計に」 보정과 맞춘다(치수 고증 추정), 막돌 기단, 아래 1.5m는 焼杉 널, 처마 밑 두꺼운 鉢巻, 맞배 いぶし 기와, 정면 観音開き 土扉와 차양. 용마루는 x축, +x 끝을 동남(巽)으로 놓는다. 상태: o.oni = \'missing\' 이면 +x(巽) 끝 鬼瓦가 없다(屋上の怪老人 이후).',
    build: (o = {}) => {
      const g = grp(), pm = dozoWall(), tm = tileMat('dozo', 6, 18, 404);
      g.add(B(6.2, 0.4, 6.2, 0xffffff, 0, 0.2, 0, { mat: stoneMat('dozo-base', K.granite, 402, true) }));
      g.add(B(6.0, 5.0, 6.0, 0xffffff, 0, 2.9, 0, { mat: pm }));
      const ym = boardMat('yakisugi', '#2b2622', 20, { weather: true });
      [-1, 1].forEach((s) => { g.add(B(6.04, 1.5, 0.03, 0xffffff, 0, 1.15, s * 3.015, { mat: ym })); g.add(B(0.03, 1.5, 6.04, 0xffffff, s * 3.015, 1.15, 0, { mat: ym })); });
      g.add(B(6.4, 0.5, 6.4, 0xffffff, 0, 5.65, 0, { mat: pm }));
      g.add(M(new THREE.ExtrudeGeometry(shape([[-3.2, 0], [3.2, 0], [0, 1.3]]), { depth: 6.0, bevelEnabled: false }), 0xffffff, -3.0, 5.9, 0, { ry: PI / 2, mat: pm }));
      const th = Math.atan2(1.35, 3.45), Lr = Math.hypot(1.35, 3.45);
      [-1, 1].forEach((s) => { g.add(B(6.9, 0.14, Lr, 0xffffff, 0, 6.625 + 0.07, s * 1.725, { rx: s * th, mat: tm })); g.add(B(6.9, 0.08, 0.1, K.kawaraD, 0, 5.93, s * 3.44)); });
      g.add(B(7.0, 0.32, 0.36, K.kawaraD, 0, 7.36, 0));
      [-1, 1].forEach((s) => {
        if (s > 0 && o.oni === 'missing') return;
        const p = piv(g, s * 3.5, 7.46, 0, { ry: s * PI / 2 }); p.add(oniGroup());
      });
      g.add(B(1.9, 2.6, 0.25, 0xffffff, 0, 1.7, 3.125, { mat: pm }));
      [-1, 1].forEach((s) => { g.add(B(0.62, 1.95, 0.08, 0xcfc9ba, s * 0.31, 1.475, 3.29)); g.add(B(0.56, 1.85, 0.03, 0xdcd6c8, s * 0.31, 1.475, 3.345)); });
      g.add(B(0.12, 0.04, 0.03, K.rust, 0, 1.5, 3.375));
      g.add(B(2.4, 0.08, 0.9, 0xffffff, 0, 3.3, 3.6, { rx: 0.25, mat: tm }));
      g.add(B(1.6, 0.2, 0.5, 0xffffff, 0, 0.1, 3.4, { mat: stoneMat('dozo-base', K.granite, 402, true) }));
      dozoWin(g, 1.0, 4.3, -3.0, PI);
      dozoWin(g, 3.0, 4.3, 0.6, PI / 2);
      dozoWin(g, -1.2, 2.3, -3.0, PI);
      dozoWin(g, -3.0, 2.3, -0.8, -PI / 2);
      return g;
    },
  });
  R('dozo-door', {
    name: '흙벽 창고의 두꺼운 양쪽 여닫이 흙문', room: '9 土蔵', kind: 'wall', size: [1.9, 2.6, 0.42],
    desc: '「厚い壁の様な扉」, 늘 밖에서 잠긴다(人外境便り). 후반에 丈五郎 부부를 가둘 땐 「土蔵の扉は決して開かぬこと、食事は庭に面した窓から」(三角形の頂点), 吉이 이 문을 열어 준다(刑事来る). 두께 18cm 회반죽 문짝 두 장에 계단식 턱(段), 쇠 경첩 띠, 녹슨 자물쇠, 안쪽 격자 미닫이(구조 고증 추정). 상태: o.open 이면 문짝을 좌우로 연다.',
    build: (o = {}) => {
      const g = grp(), pm = dozoWall();
      [-1, 1].forEach((s) => g.add(B(0.3, 2.6, 0.3, 0xffffff, s * 0.8, 1.3, 0.15, { mat: pm })));
      g.add(B(1.9, 0.5, 0.3, 0xffffff, 0, 2.35, 0.15, { mat: pm }));
      g.add(B(1.3, 0.06, 0.06, 0xd2ccbc, 0, 2.12, 0.32));
      g.add(B(1.3, 2.1, 0.01, 0x0e0c0a, 0, 1.05, 0.005, { ink: false }));
      if (o.open) g.add(B(1.24, 2.04, 0.03, 0xffffff, 0, 1.02, 0.03, { mat: MC.tkousi || tmat('kousi', 64, 64, (x, w, h) => { x.fillStyle = '#1a1410'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a7656'; for (let i = 0; i < 6; i++) { x.fillRect(i * 11 + 2, 0, 4, h); x.fillRect(0, i * 11 + 2, w, 4); } }) }));
      [-1, 1].forEach((s) => {
        const p = piv(g, s * 0.65, 0, 0.3, { ry: o.open ? s * 1.8 : 0 });
        p.add(B(0.65, 2.08, 0.18, 0xffffff, -s * 0.325, 1.04, -0.09, { mat: pm }));
        p.add(B(0.58, 1.98, 0.05, 0xcfc9ba, -s * 0.33, 1.04, 0.025));
        [0.35, 1.04, 1.73].forEach((y) => p.add(B(0.32, 0.05, 0.012, K.ironD, -s * 0.16, y, 0.056)));
      });
      if (!o.open) { g.add(B(0.05, 0.08, 0.05, K.ironD, 0, 1.1, 0.37)); g.add(C(0.025, 0.025, 0.14, K.rust, 0, 1.06, 0.4, { rz: PI / 2, seg: 10 })); }
      return g;
    },
  });
  R('dozo-window', {
    name: '흙벽 창고 창(안쪽, 쇠막대 다섯)', room: '9 土蔵 위층', kind: 'wall', size: [1.4, 1.4, 0.3],
    desc: '수기: 창은 「からだの半分位の大きさ」, 「太い鉄の棒が五本ずつ」 흰 흙에 박혀 있다 — 쌍둥이가 손끝에서 피가 날 때까지 교대로 파서 한 개의 한쪽 끝을 빼낸 적이 있다(人外境便り·奇妙な通信). 창으로 보이는 것: 산, 바다, 바람에 풀이 흔들리는 들판, 바다 저편 「牛の寝た形」의 곶. 안쪽에서 본 두께 30cm 벽, 0.7×0.6m 창, 지름 2.5cm 쇠막대 다섯, 창턱의 손톱 자국(치수 고증 추정). 紙つぶて가 오가는 창. 상태: o.loose 이면 가운데 막대의 아래 끝이 회반죽에서 빠져 있다.',
    build: (o = {}) => {
      const g = grp(), pm = plasterMat('dozo-in', '#d8d2c2', 3, 405, { under: '#7d6648' });
      g.add(B(1.4, 0.4, 0.3, 0xffffff, 0, 1.0, 0.15, { mat: pm }));
      g.add(B(1.4, 0.4, 0.3, 0xffffff, 0, 2.0, 0.15, { mat: pm }));
      [-1, 1].forEach((s) => g.add(B(0.35, 0.6, 0.3, 0xffffff, s * 0.525, 1.5, 0.15, { mat: pm })));
      const view = bmatT('dozo-view', 280, 240, (x, w, h) => {
        const sky = x.createLinearGradient(0, 0, 0, h * 0.5); sky.addColorStop(0, '#8fb2c8'); sky.addColorStop(1, '#d8e2e0'); x.fillStyle = sky; x.fillRect(0, 0, w, h * 0.5);
        x.fillStyle = '#9a8aa8'; x.beginPath(); x.moveTo(90, h * 0.47); x.quadraticCurveTo(150, h * 0.36, 210, h * 0.44); x.lineTo(250, h * 0.47); x.fill();   // 소가 누운 곶
        x.fillStyle = '#3e6a86'; x.fillRect(0, h * 0.47, w, h * 0.16); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 10; i++) x.fillRect(i * 30, h * 0.52 + (i % 3) * 6, 18, 2);
        x.fillStyle = '#6a6a58'; x.beginPath(); x.moveTo(0, h * 0.2); x.lineTo(60, h * 0.32); x.lineTo(70, h * 0.63); x.lineTo(0, h * 0.63); x.fill();   // 岩山
        x.fillStyle = '#8a8a5a'; x.fillRect(0, h * 0.63, w, h * 0.37); x.strokeStyle = 'rgba(60,70,40,.6)'; for (let i = 0; i < 40; i++) { x.beginPath(); x.moveTo(i * 7, h); x.lineTo(i * 7 + 4, h * 0.72); x.stroke(); }
      });
      g.add(B(0.7, 0.6, 0.004, 0xffffff, 0, 1.5, 0.004, { mat: view, ink: false }));
      for (let i = 0; i < 5; i++) {
        const loose = o.loose && i === 2;
        g.add(C(0.0125, 0.0125, 0.7, K.ironD, -0.28 + i * 0.14 + (loose ? 0.025 : 0), 1.5 + (loose ? 0.04 : 0), 0.15, { seg: 8, rz: loose ? -0.08 : 0 }));
      }
      g.add(B(0.62, 0.003, 0.2, 0xffffff, 0, 1.201, 0.16, { mat: tmat('tsume', 128, 48, (x, w, h) => { x.fillStyle = '#d8d2c2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(110,80,60,.6)'; x.lineWidth = 1.5; for (let i = 0; i < 26; i++) { const xx = 20 + (i * 37) % 90; x.beginPath(); x.moveTo(xx, 6 + (i % 5) * 7); x.lineTo(xx + 6, 14 + (i % 5) * 7); x.stroke(); } }), ink: false }));
      if (o.loose) g.add(lump(0.06, 0.03, 0.05, 0x7d6648, 0.0, 1.205, 0.15, 406, { amp: 0.4 }));
      return g;
    },
  });
  R('dozo-ladder', {
    name: '흙벽 창고 안 사다리', room: '9 土蔵', kind: 'floor', size: [0.5, 2.86, 1.06],
    desc: '위층 판자 밑의 「もう一つの四角な所」로 「梯子で降りる」(人外境便り) — 두 사람이 붙은 몸이라 하루 대여섯 번 보통 사람의 배로 힘들게 오르내렸다. 杉 사다리, 길이 3m, 기울기 약 70°, 발판 간격 27cm(고증 추정).',
    build: () => {
      const g = grp(), L = 3.0, th = 0.33;
      [-0.22, 0.22].forEach((x) => g.add(B(0.06, L, 0.09, 0xffffff, x, L / 2 * Math.cos(th) + 0.045 * Math.sin(th), 0, { mat: woodMat('hashigo', '#6a4e34', 61), rx: -th })));
      for (let i = 1; i <= 10; i++) { const t = i * 0.27, y = t * Math.cos(th), z = L / 2 * Math.sin(th) - t * Math.sin(th); g.add(C(0.018, 0.018, 0.44, K.sugiD, 0, y, z, { rz: PI / 2, seg: 8 })); }
      return g;
    },
  });
  R('toy-box', {
    name: '장난감 상자(뚜껑이 책상)', room: '9 土蔵 위층', kind: 'floor', size: [0.62, 0.345, 0.42],
    desc: '위층 다다미방의 「玩具の箱」, 秀는 「その蓋の上で」 이 글을 쓴다(人外境便り). 장난감은 「石ころや貝殻や木切れ」. 杉 상자(0.6×0.32×0.4m), 뚜껑 윗면에 연필 자국(고증 추정). 상태: o.open 이면 뚜껑을 뒤로 젖히고 돌·조개·나뭇조각이 보인다.',
    build: (o = {}) => {
      const g = grp(), wd = woodMat('toybox', '#8a6a46', 501);
      [-1, 1].forEach((s) => { g.add(B(0.6, 0.32, 0.02, 0xffffff, 0, 0.16, s * 0.19, { mat: wd })); g.add(B(0.02, 0.32, 0.36, 0xffffff, s * 0.29, 0.16, 0, { mat: wd })); });
      g.add(B(0.56, 0.02, 0.36, 0xffffff, 0, 0.01, 0, { mat: wd }));
      const r = rng(502);
      for (let i = 0; i < 6; i++) g.add(lump(0.06 + r() * 0.04, 0.04, 0.05, i % 2 ? 0x8a867a : 0x5e5a52, -0.2 + i * 0.08, 0.04, -0.08 + r() * 0.16, 503 + i));
      for (let i = 0; i < 5; i++) { const sh = BL(0.025, i % 2 ? 0xe8dcd0 : 0xd8b8a8, -0.18 + i * 0.09, 0.07, 0.1 - r() * 0.05); sh.scale.set(1, 0.4, 0.8); g.add(sh); }
      for (let i = 0; i < 3; i++) g.add(B(0.1, 0.02, 0.03, 0x9a7a52, -0.1 + i * 0.1, 0.09, -0.12, { ry: i }));
      const lid = tmat('toylid', 128, 96, (x, w, h) => { x.fillStyle = '#8a6a46'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 10, 504); x.strokeStyle = 'rgba(60,60,66,.5)'; x.lineWidth = 1; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(110 - i * 11, 10); x.lineTo(108 - i * 11, 86); x.stroke(); } });
      const p = piv(g, 0, 0.32, -0.2, { rx: o.open ? -1.75 : 0 });
      p.add(B(0.62, 0.025, 0.42, 0xffffff, 0, 0.0125, 0.2, { mat: lid }));
      return g;
    },
  });
  R('shamisen-hung', {
    name: '벽 못에 걸린 샤미센', room: '9 土蔵 위층', kind: 'wall', size: [0.19, 1.02, 0.1],
    desc: '「壁の釘にかけた三味線」(人外境便り). 늙은 노래 선생 助八가 쌍둥이에게 노래와 三味線을 가르쳤고 秀가 잘 탄다. 길이 약 98cm 細棹 三味線, 검은 天神과 상아색 줄감개 셋, 닳은 가죽의 胴(고증 추정). 天神을 못에 걸어 胴이 아래로 늘어진다.',
    build: () => {
      const g = grp();
      g.add(B(0.01, 0.01, 0.04, K.iron, 0, 1.88, 0.02, { t: 0.001 }));
      g.add(B(0.035, 0.14, 0.025, 0x2a1a16, 0, 1.79, 0.035));
      [1.76, 1.8, 1.84].forEach((y, i) => g.add(C(0.006, 0.007, 0.09, 0xe0d6c0, (i - 1) * 0.004, y, 0.035, { rz: PI / 2, seg: 8 })));
      g.add(B(0.026, 0.62, 0.02, 0x4a2418, 0, 1.41, 0.035));
      g.add(B(0.19, 0.21, 0.085, 0x5a3424, 0, 1.0, 0.0475));
      const skin = tmat('shami-skin', 64, 64, (x, w, h) => { x.fillStyle = '#e4dcc6'; x.fillRect(0, 0, w, h); speck(x, w, h, 40, '#9a8a6a', 3, 511, 0.08, 0.25); });
      g.add(B(0.18, 0.2, 0.004, 0xffffff, 0, 1.0, 0.091, { mat: skin, edges: false }));
      [-0.006, 0, 0.006].forEach((x) => g.add(B(0.0012, 0.84, 0.0012, 0xe8e2d0, x, 1.33, 0.096, { ink: false })));
      g.add(B(0.02, 0.03, 0.02, 0x2a1a16, 0, 0.88, 0.05));
      return g;
    },
  });
  R('glass-pane-mirror', {
    name: '거울 대용 유리판', room: '9 土蔵 위층', kind: 'floor', size: [0.32, 0.43, 0.1],
    desc: '助八가 거울이 없다며 대신 가져다준 「ガラス」 — 벽에 세워 비춰 보니 물보다 훨씬 또렷했다, 秀는 이것으로 머리 묶는 법을 혼자 익혔다(鋸と鏡). 30×40cm 맑은 판유리를 나무토막에 받쳐 벽에 기댄다(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.32, 0.03, 0.05, K.sugiD, 0, 0.015, 0.02));
      g.add(B(0.3, 0.4, 0.003, 0xcfdcd8, 0, 0.225, -0.01, { mat: gmat(0xcfdcd8, 0.35), rx: -0.15, edges: false }));
      g.add(B(0.05, 0.36, 0.0035, 0xffffff, 0.06, 0.225, -0.008, { mat: gmat(0xffffff, 0.25), rx: -0.15, rz: 0.2, ink: false }));
      return centerXZ(g);
    },
  });
  R('dozo-tansu', {
    name: '아래층 옷장', room: '9 土蔵 아래층', kind: 'floor', size: [0.95, 1.0, 0.45],
    desc: '아래층엔 여러 모양의 상자와 「着物を入れた箪笥」, 변기(人外境便り). 검게 탄 杉 箪笥(0.95×1.0m), 작은 서랍 둘과 긴 서랍 셋, 쇠 고리 손잡이와 모서리 쇠(고증 추정). 상태: o.open 이면 가운데 서랍이 빠져 낡은 옷이 보인다.',
    build: (o = {}) => {
      const g = grp(), wd = woodMat('tansu', '#5e4430', 521);
      g.add(B(0.95, 1.0, 0.42, 0xffffff, 0, 0.5, 0, { mat: wd }));
      const rows = [[0.88, 2], [0.66, 1], [0.42, 1], [0.17, 1]];
      rows.forEach(([y, n], ri) => {
        for (let k = 0; k < n; k++) {
          const w = n === 2 ? 0.43 : 0.88, x = n === 2 ? (k ? 0.225 : -0.225) : 0, h = ri === 0 ? 0.16 : 0.21, dz = o.open && ri === 2 ? 0.25 : 0;
          g.add(B(w, h, 0.02, 0x4a3424, x, y, 0.22 + dz));
          [-1, 1].forEach((s) => { if (n === 1 || s < 0) g.add(torus(0.022, 0.004, K.ironD, x + (n === 1 ? s * 0.22 : 0), y, 0.24 + dz)); });
          if (dz) { g.add(B(0.86, 0.18, 0.4, 0xffffff, 0, y - 0.01, 0.02 + dz, { mat: wd })); g.add(lump(0.6, 0.08, 0.3, K.indigoL, 0, y + 0.06, 0.04 + dz, 523, { amp: 0.3 })); }
        }
      });
      [-1, 1].forEach((sx) => [0.03, 0.97].forEach((y) => g.add(B(0.06, 0.06, 0.012, K.ironD, sx * 0.445, y, 0.215))));
      return g;
    },
  });
  R('tarai', {
    name: '나무 대야', room: '9 土蔵 아래층', kind: 'floor', size: [0.61, 0.22, 0.61],
    desc: '「一と月に一度位、おとしさんが…盥にお湯を入れて」 아래층 마루로 가져와 몸을 씻었다(鋸と鏡). 지름 60cm 杉 판재 대야, 대나무 테 둘(고증 추정). 상태: o.water 이면 물이 담긴다.',
    build: (o = {}) => {
      const g = grp(), sm = tmat('tarai', 256, 64, (x, w, h) => { x.fillStyle = '#9c7a50'; x.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { x.fillStyle = 'rgba(40,25,10,.4)'; x.fillRect(i * w / 24, 0, 1.5, h); } grainLines(x, 0, w, h, 30, 531); }, { side: THREE.DoubleSide });
      g.add(lathe([[0, 0], [0.28, 0], [0.3, 0.22], [0.285, 0.22], [0.268, 0.03], [0, 0.03]], 0xffffff, 0, 0, 0, { mat: sm, seg: 28 }));
      [0.05, 0.17].forEach((y) => g.add(torus(0.283 + y * 0.09, 0.007, K.bamboo, 0, y, 0, { rx: PI / 2, ts: 36 })));
      if (o.water) g.add(disc(0.29, 0xffffff, 0, 0.15, 0, { mat: gmat(0x6a8a8a, 0.55) }));
      return g;
    },
  });
  const bookCover = (kind) => tex('book-' + kind, 160, 230, (x, w, h) => {
    if (kind === 'kodomo') {
      x.fillStyle = '#d9c9a0'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8402e'; x.fillRect(0, 0, w, 46);
      x.fillStyle = '#f2e8cc'; x.font = `bold 24px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('어린이 세계', w / 2, 24);
      x.fillStyle = '#e8a040'; x.beginPath(); x.arc(110, 110, 30, 0, 7); x.fill(); x.strokeStyle = '#3a5a8a'; x.lineWidth = 3; x.beginPath(); x.moveTo(20, 200); x.lineTo(60, 120); x.lineTo(90, 200); x.stroke();
      x.fillStyle = '#5a8a5a'; x.fillRect(0, 190, w, 40);
    } else if (kind === 'taiyo') {
      x.fillStyle = '#c9b88a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a3a2a'; x.lineWidth = 4; x.strokeRect(10, 10, w - 20, h - 20);
      x.fillStyle = '#a83a2a'; x.beginPath(); x.arc(w / 2, 130, 34, 0, 7); x.fill();
      x.fillStyle = '#2a1a14'; x.font = `bold 40px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('태양', w / 2, 52);
    } else {
      x.fillStyle = '#4a5a6a'; x.fillRect(0, 0, w, h); x.fillStyle = '#e2d8be'; x.fillRect(w - 50, 20, 32, 130);
      x.fillStyle = '#2a2420'; x.font = `bold 20px ${FM}`; vtext(x, '추억의기록', w - 34, 40, 20, { gap: 1.08 });
    }
    speck(x, w, h, 120, '#3a3020', 3, kind.length * 31, 0.06, 0.2);
    x.fillStyle = 'rgba(40,30,20,.3)'; [[0, 0], [w, h]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 24, 0, 7); x.fill(); });
  });
  R('three-books', {
    name: '『어린이 세계』 『태양』 『추억의 기록』', room: '9 土蔵 위층', kind: 'hand', size: [0.165, 0.045, 0.235],
    desc: '助八가 자기 고리짝에서 꺼내 열두 살쯤의 秀에게 준 세 권 — 그림 많은 「子供世界」, 여러 글이 늘어선 「太陽」, 가장 좋아한 「思出の記」(鋸と鏡). 秀가 세상과 글을 배운 유일한 창. 아동잡지·종합잡지·소설책을 쌓은 모습, 표지 그림은 고증 추정(가로 제목은 전쟁 전 관행대로 오른쪽부터).',
    build: () => {
      const g = grp();
      g.add(B(0.152, 0.012, 0.222, 0xc9b88a, 0, 0.006, 0)); g.add(flat(0.152, 0.222, bookCover('taiyo'), 0, 0.0122, 0));
      g.add(B(0.15, 0.006, 0.22, 0xd9c9a0, 0.004, 0.0152, 0.003, { ry: 0.05 })); g.add(flat(0.15, 0.22, bookCover('kodomo'), 0.004, 0.0184, 0.003, { rz: 0.05 }));
      g.add(B(0.13, 0.025, 0.19, 0x4a5a6a, -0.006, 0.0312, 0.006, { ry: -0.12 })); g.add(flat(0.13, 0.19, bookCover('omoide'), -0.006, 0.0441, 0.006, { rz: -0.12 }));
      return g;
    },
  });
  const noteTex = (from) => tex('kamitsubute-' + from, 260, 360, (x, w, h) => {
    paperBG(x, w, h, '#e6dfca', from === 'moroto' ? 541 : 542, { age: 0.2, folds: [[0.1, 0.2, 0.9, 0.35], [0.2, 0.9, 0.7, 0.1], [0.05, 0.6, 0.95, 0.62]] });
    x.fillStyle = 'rgba(60,60,66,.9)';
    if (from === 'moroto') { x.font = `34px ${FG}`; vblock(x, '지금은 아무것도 생각할 수 없네.내일 한 번 더 와 주게.', w - 40, 40, 32, 9, 46, { jit: 0.15, seed: 543 }); }
    else { x.font = `21px ${FG}`; vblock(x, '저의 일은 책을 주운 사람에게 물어 주세요. 그리고 저를 여기서 꺼내 주세요. 당신은 고운 분, 영리한 분이니까 꼭 구해 주실 거예요.', w - 24, 26, 20, 15, 25, { jit: 0.4, seed: 544 }); }
  });
  R('kamitsubute', {
    name: '종이 팔매(흙벽 창고 창의 쪽지)', room: '9 土蔵 담 밖', kind: 'hand', size: [0.13, 0.004, 0.18],
    desc: '土蔵 창과 담 밖 바위 사이를 오간 종이 뭉치. 기본은 秀의 첫 쪽지, 연필 가타카나 원문 그대로 「ワタシノコトワ、本ヲヒロウタ人ニキイテ下サイ、サウシテワタシヲ此所カラダシテ下サイ、アナタワ、キレイデ、カシコイ人デスカラ、キツト助ケテ下サイマス。」(三日間). o.from = \'moroto\' 면 諸戸의 큰 글씨 답장 「今は何も考えられぬ。明日もう一度来て下さい」(屋上の怪老人). 수첩을 찢은 13×18cm 종이에 구김 자국. 상태: o.crumpled 이면 던지기 전 뭉친 공(o.from 이 moroto 면 작은 돌을 싸서 던졌다 — 神と仏).',
    build: (o = {}) => {
      const g = grp();
      if (o.crumpled) { g.add(lump(0.055, 0.045, 0.05, 0xe6dfca, 0, 0.0225, 0, 545, { detail: 1, amp: 0.45 })); return g; }
      const t = noteTex(o.from === 'moroto' ? 'moroto' : 'hide');
      g.add(flat(0.13, 0.18, t, 0, 0.002, 0, { rz: 0.04 }));
      return g;
    },
  });
  R('hiding-rock', {
    name: '담 밖의 바위(숨는 자리)', room: '9 土蔵 담 밖', kind: 'floor', size: [1.45, 1.1, 1.1],
    desc: '土蔵 창 아래 담 밖, 화자가 몸을 숨기던 「土塀の側にある一つの岩」(屋上の怪老人), 이튿날 5시 25분의 그림자도 이 그늘에서 기다렸다(古井戸の底). 섬은 전체가 바위라 거무스름한 사암 덩어리에 지의류(암질 고증 추정).',
    build: () => {
      const g = grp(), rm = stoneMat('rock-dark', K.rock, 551, true);
      g.add(lump(1.3, 1.1, 1.0, 0xffffff, 0, 0.55, 0, 552, { detail: 1, mat: rm }));
      g.add(lump(0.45, 0.35, 0.4, 0xffffff, 0.55, 0.175, 0.4, 553, { mat: rm }));
      return centerXZ(g);
    },
  });
  R('wooden-crate', {
    name: '둘이 메고 가는 큰 나무상자', room: '9 諸戸屋敷 → 선착장', kind: 'floor', size: [2.4, 0.86, 0.72],
    desc: '助八와 저택의 굳센 남자 둘이 「大きな木箱を担いで」 선착장으로 가 帆前船에 싣고 떠났다(片輪者の群). 그 목적은 뒤에 사람을 팔아넘기는 범죄로 밝혀진다(復讐鬼) — 이 소품은 닫힌 상자만 만들고 안은 표현하지 않는다. 거친 杉 널 상자(1.05×0.75×0.7m), 띠장, 열십자로 묶은 새끼줄, 그 고리에 꿴 멜대(고증 추정).',
    build: () => {
      const g = grp(), bm = boardMat('crate', '#8a7050', 6, { weather: true, nails: true, horiz: true });
      g.add(B(1.05, 0.75, 0.7, 0xffffff, 0, 0.375, 0, { mat: bm }));
      [-0.45, 0.45].forEach((x) => { g.add(B(0.06, 0.76, 0.71, K.sugiD, x, 0.375, 0)); });
      [-0.25, 0.25].forEach((x) => { g.add(B(0.02, 0.012, 0.72, 0xb8a070, x, 0.756, 0)); g.add(B(0.02, 0.76, 0.012, 0xb8a070, x, 0.375, 0.356)); g.add(torus(0.05, 0.008, 0xb8a070, x, 0.8, 0)); });
      g.add(C(0.03, 0.03, 2.4, K.bambooD, 0, 0.83, 0, { rz: PI / 2, seg: 10 }));
      return g;
    },
  });

  // ======================================================================
  // 10. 徳さん의 오두막 → 서쪽 해안(烏帽子岩의 石の鳥居와 石地蔵) — 그림자 측량
  // ======================================================================
  R('nikyoku-byobu', {
    name: '2폭 병풍', room: '10 徳さん의 오두막', kind: 'floor', size: [1.54, 1.45, 0.3],
    desc: '찾아오는 어부에겐 아프다며 「部屋の隅の暗い所へ、二枚屏風を立てて」 얼굴을 숨겼다(殺人遠景). 낡은 二曲屏風(한 폭 0.82×1.45m), 검은 칠 테, 바랜 물결 그림에 찢긴 구멍(그림 고증 추정). 140°로 펼쳐 세운다.',
    build: () => {
      const g = grp();
      const paint = tmat('byobu', 160, 280, (x, w, h) => {
        x.fillStyle = '#c9b98e'; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#7a6a4a', 3, 721, 0.05, 0.2);
        x.fillStyle = 'rgba(200,170,90,.35)'; x.fillRect(0, 0, w, 60);
        x.strokeStyle = 'rgba(50,70,90,.55)'; x.lineWidth = 3;
        for (let k = 0; k < 6; k++) { x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo(i * w / 8, 150 + k * 20 + Math.sin(i * 1.3 + k) * 8); x.stroke(); }
        x.fillStyle = '#2a2018'; x.beginPath(); x.ellipse(w * 0.6, 110, 10, 16, 0.4, 0, 7); x.fill();
      });
      [-1, 1].forEach((s) => {
        const p = piv(g, 0, 0, 0, { ry: -s * 0.35 });
        p.add(B(0.78, 1.41, 0.012, 0xffffff, s * 0.41, 0.725, 0, { mat: paint }));
        [0.012, 1.438].forEach((y) => p.add(B(0.82, 0.025, 0.02, K.lacq, s * 0.41, y, 0)));
        [0.0125, 0.8075].forEach((x) => p.add(B(0.025, 1.45, 0.02, K.lacq, s * x, 0.725, 0)));
      });
      return centerXZ(g);
    },
  });
  R('hut-stores', {
    name: '쌀·보리·된장·땔감 비축', room: '10 徳さん의 오두막', kind: 'floor', size: [1.76, 0.47, 1.05],
    desc: '불편한 섬이라 오두막엔 「米、麦、味噌、薪など」가 넉넉히 비축되어 있었고, 화자는 말린 생선을 씹고 된장을 핥으며 지냈다(屋上の怪老人). 새끼줄 감은 쌀가마 둘, 보리 담은 거적 자루, 나무 된장통, 땔감 단 둘(고증 추정).',
    build: () => {
      const g = grp(), sm = strawMat('tawara', 731);
      [-0.25, 0.22].forEach((z, i) => {
        g.add(C(0.22, 0.22, 0.75, 0xffffff, -0.5, 0.22, z, { rz: PI / 2, mat: sm, seg: 14 }));
        [-0.25, 0, 0.25].forEach((dx) => g.add(torus(0.222, 0.01, K.strawD, -0.5 + dx, 0.22, z, { ry: PI / 2 })));
      });
      g.add(lump(0.55, 0.42, 0.42, 0xffffff, 0.25, 0.21, -0.2, 732, { mat: strawMat('kamasu', 733), amp: 0.15 }));
      g.add(C(0.19, 0.17, 0.4, 0x8a6a44, 0.3, 0.2, 0.25, { seg: 16 }));
      [0.06, 0.34].forEach((y) => g.add(torus(0.185, 0.008, K.bamboo, 0.3, y, 0.25, { rx: PI / 2 })));
      g.add(C(0.18, 0.18, 0.025, K.sugi, 0.3, 0.4125, 0.25, { seg: 16 }));
      [[0.75, -0.25], [0.75, 0.2]].forEach(([x, z]) => {
        for (let i = 0; i < 7; i++) g.add(C(0.045, 0.05, 0.6, i % 2 ? 0x6a5038 : 0x5a4430, x - 0.08 + (i % 3) * 0.08, 0.05 + Math.floor(i / 3) * 0.085, z, { rx: PI / 2, seg: 7 }));
        g.add(torus(0.13, 0.008, K.strawD, x, 0.12, z, {}));
      });
      return centerXZ(g);
    },
  });
  R('irori-hearth', {
    name: '바닥 화덕과 솥걸이 갈고리', room: '10 徳さん의 오두막', kind: 'floor', size: [1.0, 2.07, 0.9],
    desc: '천장판이 없어 지붕 안쪽이 그대로 보이는 오두막(屋上の怪老人)의 화덕 — 원작엔 불 피우는 곳이 적혀 있지 않아 紀州 어촌의 囲炉裏로 정했다(고증 추정). 炉縁(0.9m 각), 재와 숯, 그을린 들보에서 내린 대나무 自在鉤, 물고기 모양 横木, 무쇠 냄비. 상태: o.lit 이면 숯불이 붉다.',
    build: (o = {}) => {
      const g = grp();
      [-1, 1].forEach((s) => { g.add(B(0.9, 0.06, 0.08, 0x3a2a1e, 0, 0.03, s * 0.41)); g.add(B(0.08, 0.06, 0.74, 0x3a2a1e, s * 0.41, 0.03, 0)); });
      g.add(B(0.74, 0.02, 0.74, 0xb5aea0, 0, 0.01, 0));
      for (let i = 0; i < 4; i++) g.add(lump(0.07, 0.04, 0.06, o.lit ? 0xc04a20 : 0x1c1a18, -0.1 + i * 0.07, 0.03, 0.05 - (i % 2) * 0.1, 741 + i, { amp: 0.3 }));
      if (o.lit) g.add(glow(0xff7a2a, 0.2, 0.02, 0.12, 0, 0.035, 0));
      g.add(B(1.0, 0.12, 0.12, 0x2a2018, 0, 2.0, 0));
      g.add(C(0.02, 0.02, 1.2, K.bambooD, 0, 1.34, 0, { seg: 8 }));
      g.add(ext(shape([[-0.13, 0], [-0.08, 0.04], [0.06, 0.04], [0.13, 0.0], [0.06, -0.04], [-0.08, -0.04]]), 0.03, 0x4a3424, 0, 1.2, -0.015, {}));
      g.add(torus(0.025, 0.004, K.ironD, 0, 0.72, 0, { arc: PI, rz: PI }));
      g.add(torus(0.15, 0.004, K.ironD, 0, 0.55, 0, { arc: PI }));
      g.add(lathe([[0, 0], [0.12, 0.01], [0.15, 0.08], [0.15, 0.14], [0.14, 0.14]], K.ironD, 0, 0.42, 0, { mat: dmat(K.ironD) }));
      return g;
    },
  });
  R('sekiyu-lamp', {
    name: '석유 램프', room: '10 徳さん의 오두막', kind: 'floor', size: [0.14, 0.44, 0.14],
    desc: '섬엔 전등이 없다(屋上の怪老人). 원작은 行燈·提灯·양초만 적지만, 다이쇼 시대 전기 없는 어촌의 밤 조명으로 흔했던 놋쇠 버너의 탁상 석유 램프를 오두막에 둔다(고증 추정): 연녹색 유리 기름통, 심지 조절 손잡이, 유리 등피(ホヤ). 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.07, 0], [0.07, 0.01], [0.03, 0.04], [0.025, 0.1], [0.06, 0.13], [0.065, 0.17], [0.05, 0.2], [0.02, 0.21], [0, 0.21]], 0x9fb8a4, 0, 0, 0));
      g.add(C(0.022, 0.025, 0.03, K.brass, 0, 0.225, 0, { seg: 14 }));
      g.add(C(0.006, 0.006, 0.02, K.brassD, 0.03, 0.225, 0, { rz: PI / 2, seg: 8 }));
      g.add(lathe([[0.022, 0.24], [0.035, 0.27], [0.04, 0.3], [0.025, 0.36], [0.02, 0.44]], 0xffffff, 0, 0, 0, { mat: o.lit ? lmat(0xfff0c0) : gmat(0xf2f2ee, 0.35), seg: 18 }));
      if (o.lit) { g.add(glowBall(0.012, 0xffc860, 0, 0.27, 0)); g.add(C(0.0, 0.008, 0.03, 0xffffff, 0, 0.29, 0, { mat: lmat(0xffe080), ink: false, seg: 8 })); }
      return g;
    },
  });
  R('boro-nunoko', {
    name: '도쿠 영감 아들의 누더기 솜옷과 머리 수건', room: '10 徳さん의 오두막', kind: 'hand', size: [0.56, 0.13, 0.42],
    desc: '화자의 변장: 「潮臭いボロ布子」를 입고(殺人遠景), 「頬冠り」를 깊이 쓰고 손발에 진흙을 발랐다(神と仏). 기운 자국투성이의 남색 무명 솜옷을 갠 것과 흰 바탕 남색 무늬 手拭い(고증 추정).',
    build: () => {
      const g = grp(), pm = tmat('boro', 128, 128, (x, w, h) => { x.fillStyle = '#2e3b52'; x.fillRect(0, 0, w, h); const r = rng(751); for (let i = 0; i < 12; i++) { x.fillStyle = ['#4a5a72', '#3a3428', '#5a6a5a', '#2a2a36'][i % 4]; x.fillRect(r() * w, r() * h, 14 + r() * 26, 10 + r() * 20); } speck(x, w, h, 200, '#c8c0a8', 1.5, 752, 0.05, 0.2); });
      g.add(lump(0.55, 0.1, 0.4, 0xffffff, 0, 0.05, 0, 753, { mat: pm, amp: 0.12 }));
      g.add(B(0.32, 0.015, 0.1, 0xe8e4da, 0.05, 0.11, 0.05, { ry: 0.2, mat: tmat('tenugui', 64, 32, (x, w, h) => { x.fillStyle = '#e8e4da'; x.fillRect(0, 0, w, h); x.fillStyle = '#34506e'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(6 + i * 11, h / 2, 3, 0, 7); x.fill(); } }) }));
      return g;
    },
  });
  const dialTex = (hh, mm) => tex(`dial-${hh}-${mm}`, 128, 128, (x, w, h) => {
    x.fillStyle = '#ebe5d2'; x.beginPath(); x.arc(w / 2, h / 2, 62, 0, 7); x.fill();
    x.fillStyle = '#1e1c1a'; x.font = `bold 15px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * PI * 2 - PI / 2; x.fillStyle = i === 12 ? '#a8302a' : '#1e1c1a'; x.fillText(String(i), w / 2 + Math.cos(a) * 48, h / 2 + Math.sin(a) * 48); }
    const hand = (ang, len, wid) => { x.save(); x.translate(w / 2, h / 2); x.rotate(ang); x.fillStyle = '#1e1c1a'; x.fillRect(-wid / 2, -len, wid, len); x.fillStyle = 'rgba(190,200,140,.9)'; x.fillRect(-wid / 2 + 1, -len + 4, wid - 2, len * 0.5); x.restore(); };
    hand(((hh % 12) + mm / 60) / 12 * PI * 2, 30, 5); hand(mm / 60 * PI * 2, 44, 3.5);
    x.beginPath(); x.arc(w / 2, h / 2, 4, 0, 7); x.fill();
  });
  R('wristwatch', {
    name: '화자의 손목시계', room: '10 서쪽 해안 / 9 土蔵 담 밖', kind: 'hand', size: [0.234, 0.012, 0.036],
    desc: '諸戸가 「君は時計を持っているか、時間は合っているか」 묻자 화자는 「腕の奥深く隠していた腕時計」를 걷어 보였다 — 태엽은 꼬박꼬박 감아 두었다(片輪者の群). 이틀 연속 같은 시각 「五時二十五分」을 재는 기준(三角形の頂点). 1920년대 남성용 원형 니켈 케이스, 철사 러그, 야광 아라비아 숫자, 가죽 줄(고증 추정). 상태: o.time = \'H:MM\'(기본 \'5:25\').',
    build: (o = {}) => {
      const g = grp(), [hh, mm] = String(o.time || '5:25').split(':').map(Number);
      g.add(C(0.017, 0.017, 0.009, K.nickel, 0, 0.0065, 0, { seg: 28 }));
      g.add(disc(0.0155, 0xffffff, 0, 0.0111, 0, { mat: T.mat(0xffffff, { map: dialTex(hh, mm || 0) }), seg: 28 }));
      g.add(C(0.0158, 0.0158, 0.0012, 0xffffff, 0, 0.0117, 0, { mat: gmat(0xdde6e4, 0.25), ink: false, seg: 28 }));
      g.add(C(0.0022, 0.0022, 0.004, K.nickel, 0.019, 0.0065, 0, { rz: PI / 2, seg: 8 }));
      [-1, 1].forEach((s) => {
        [-0.008, 0.008].forEach((z) => g.add(B(0.006, 0.0015, 0.0015, K.nickel, s * 0.019, 0.006, z, { t: 0.0005 })));
        g.add(B(0.1, 0.0028, 0.018, 0x5a3a24, s * 0.067, 0.0024, 0));
      });
      g.add(torus(0.008, 0.0012, K.nickel, -0.1, 0.004, 0, { rx: PI / 2 }));
      return g;
    },
  });
  R('cloth-tape', {
    name: '가죽 케이스의 천 줄자(자 눈금)', room: '3 古道具屋(꽃병 재기) / 10 서쪽 해안', kind: 'hand', size: [0.38, 0.023, 0.075],
    desc: '원작은 鳥居–地蔵 거리와 그림자 간격을 「正確に測って」 수첩에 縮図를 그렸다고만 하고 도구는 적지 않는다(三角形の頂点). 게임에서 꽃병 실측(2尺4~5寸)과 그림자 측량에 쓰는 도구로 넣었다(게임 추가). 다이쇼 시대 尺 눈금 천 줄자, 둥근 가죽 케이스와 놋쇠 손잡이, 30cm쯤 당겨 뺀 모습(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.0375, 0.0375, 0.022, 0x5a3a24, 0, 0.011, 0, { seg: 28 }));
      g.add(C(0.0378, 0.0378, 0.003, K.brass, 0, 0.0215, 0, { seg: 28 }));
      g.add(B(0.03, 0.004, 0.008, K.brass, 0.01, 0.024, 0, { ry: 0.6 }));
      g.add(C(0.004, 0.004, 0.006, 0x2a1a14, 0.022, 0.027, 0.012, { seg: 8 }));
      const tape = tex('kanejaku', 512, 24, (x, w, h) => { x.fillStyle = '#e6dcc0'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2420'; const px = w / 9.9; for (let i = 0; i <= 99; i++) { const m = i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6; x.fillRect(i * px / 10 * 1, 0, 1, m); } x.font = `11px ${FM}`; ['1', '2', '3', '4', '5', '6', '7', '8', '9'].forEach((c, i) => x.fillText(c, (i + 1) * px - 5, 21)); });
      g.add(flat(0.3, 0.016, tape, 0.0375 + 0.15, 0.002, 0.02));
      g.add(B(0.006, 0.01, 0.018, K.brass, 0.34, 0.005, 0.02));
      return centerXZ(g);
    },
  });
  R('eboshi-iwa', {
    name: '에보시바위와 꼭대기의 돌 도리이', room: '10 서쪽 해안', kind: 'floor', size: [3.4, 6.3, 2.8],
    desc: '주문의 「神」. 섬 서쪽 해안(저택과는 중앙 岩山 반대편), 기암 가운데 두드러진 「烏帽子の形をした大きな岩」 꼭대기에 「二見ヶ浦の夫婦岩の様に」 돌로 깎은 작은 鳥居, 御影石이 거무스름한 이끼에 덮여 바위의 일부로 보인다(神と仏). 높이 5.6m 바위(앞으로 굽은 관모 모양)와 높이 0.75m 鳥居(치수 고증 추정 — 그림자 계산을 위해 정함). 이 鳥居의 그림자가 石地蔵에 닿는 시각을 잰다.',
    build: () => {
      const g = grp(), rm = stoneMat('eboshi', K.rock, 701, true), tm = stoneMat('torii', K.graniteD, 706, true);
      g.add(lump(3.4, 1.8, 2.8, 0xffffff, 0, 0.9, 0, 702, { detail: 1, mat: rm, amp: 0.25 }));
      g.add(lump(2.6, 2.0, 2.1, 0xffffff, 0.15, 2.5, -0.1, 703, { detail: 1, mat: rm, amp: 0.25 }));
      g.add(lump(1.9, 1.7, 1.6, 0xffffff, 0.35, 4.1, -0.15, 704, { detail: 1, mat: rm, amp: 0.25 }));
      g.add(lump(1.2, 0.9, 1.1, 0xffffff, 0.6, 5.15, -0.2, 705, { detail: 1, mat: rm, amp: 0.2 }));
      const tx = 0.6, tz = -0.2, ty = 5.5;
      [-0.3, 0.3].forEach((dx) => g.add(C(0.045, 0.05, 0.72, 0xffffff, tx + dx, ty + 0.36, tz, { mat: tm, seg: 10 })));
      g.add(B(0.92, 0.07, 0.11, 0xffffff, tx, ty + 0.76, tz, { mat: tm }));
      g.add(B(0.8, 0.05, 0.08, 0xffffff, tx, ty + 0.7, tz, { mat: tm }));
      g.add(B(0.74, 0.045, 0.05, 0xffffff, tx, ty + 0.5, tz, { mat: tm }));
      g.add(B(0.04, 0.15, 0.04, 0xffffff, tx, ty + 0.6, tz, { mat: tm }));
      [[-1.2, 0.6, 1.0], [0.9, 1.6, 0.85], [-0.6, 3.0, -0.9]].forEach(([x, y, z], i) => g.add(lump(0.6, 0.12, 0.5, K.mossD, x, y, z, 707 + i, { amp: 0.4 })));
      return g;
    },
  });
  R('ishi-jizo', {
    name: '눈코입이 닳은 돌 지장보살', room: '10 서쪽 해안 언덕', kind: 'floor', size: [0.56, 1.31, 0.5],
    desc: '주문의 「仏」. 烏帽子岩과 마주 보는 약간 높은 언덕, 섬을 일주하던 옛 사람길 가에 이정표처럼 섰다. 공양물 없이 눈·코·입이 닳아 「のっぺらぼう」, 넘어지지 않게 대좌에 꽤 큰 돌을 썼다(神と仏). 큰 막돌 대좌 두 단과 연화좌, 높이 0.75m 몸(전체 1.3m), 寶珠를 든 손 자리(치수 고증 추정 — 그림자가 「石地蔵と肩を並べる」 높이를 재는 기준).',
    build: () => {
      const g = grp(), pm = stoneMat('jizo', K.granite, 711, true);
      g.add(B(0.56, 0.3, 0.5, 0xffffff, 0, 0.15, 0, { mat: pm }));
      g.add(B(0.44, 0.15, 0.4, 0xffffff, 0, 0.375, 0, { mat: pm }));
      g.add(C(0.2, 0.22, 0.12, 0xffffff, 0, 0.51, 0, { mat: pm, seg: 16 }));
      g.add(lathe([[0, 0], [0.15, 0], [0.16, 0.1], [0.15, 0.35], [0.13, 0.5], [0.1, 0.56], [0, 0.57]], 0xffffff, 0, 0.57, 0, { mat: pm, seg: 20 }));
      const hd = BL(0.1, 0xffffff, 0, 1.2, 0, { mat: pm }); hd.scale.y = 1.1; g.add(hd);
      g.add(lump(0.1, 0.08, 0.06, 0xffffff, 0, 0.95, 0.13, 712, { mat: pm, amp: 0.3 }));
      g.add(lump(0.25, 0.04, 0.2, K.mossD, -0.1, 0.31, 0.1, 713, { amp: 0.5 }));
      return g;
    },
  });

  // ======================================================================
  // 11. 古井戸 — 숲 속의 이끼 낀 돌 井桁, 바닥의 横穴(「打破り」)
  // ======================================================================
  const darkInside = () => MC.darkIn || (MC.darkIn = T.mat(0x0c0b0a, { side: THREE.BackSide }));
  R('old-well', {
    name: '오래된 우물(이끼 낀 돌 우물틀)', room: '11 古井戸 / 9 土蔵 뒤 숲', kind: 'floor', size: [1.4, 0.86, 1.4],
    desc: '표문에서 土蔵 뒤로 도는 길 중간, 「沙漠のオアシス」처럼 우거진 작은 숲 한가운데 「苔むした石の井桁」, 이 섬엔 과분할 만큼 훌륭한 古井戸(諸戸屋敷). 들여다보면 캄캄한 땅속에서 냉기가 오른다(古井戸の底). 이튿날 5시 25분 그림자 삼각형의 제3 꼭짓점. 돌 쌓은 井筒(바깥지름 1.2m, 높이 0.5m) 위에 화강암 들보 넷을 井자로 엇걸었다(형식 고증 추정). 상태: o.rope 이면 諸戸가 「井桁の石に一巻き」 감아 화자를 내린 어구용 밧줄.',
    build: (o = {}) => {
      const g = grp(), sm = stoneMat('well', K.graniteD, 601, true, true), bm = stoneMat('igeta', K.granite, 602, true);
      g.add(lathe([[0.42, 0], [0.6, 0], [0.6, 0.5], [0.42, 0.5], [0.42, 0]], 0xffffff, 0, 0, 0, { mat: sm, seg: 28 }));
      g.add(C(0.415, 0.415, 0.48, 0xffffff, 0, 0.25, 0, { mat: darkInside(), ink: false, seg: 24 }));
      g.add(disc(0.42, 0x060505, 0, 0.02, 0));
      [-0.5, 0.5].forEach((z) => g.add(B(1.4, 0.18, 0.18, 0xffffff, 0, 0.59, z, { mat: bm })));
      [-0.5, 0.5].forEach((x) => g.add(B(0.18, 0.18, 1.4, 0xffffff, x, 0.77, 0, { mat: bm })));
      if (o.rope) {
        g.add(tube([[0.7, 0.01, 0.3], [0.62, 0.7, 0.05], [0.5, 0.88, 0.0], [0.38, 0.75, 0.0], [0.15, 0.1, 0.0]], 0.012, 0xa89060));
        g.add(torus(0.13, 0.012, 0xa89060, 0.5, 0.77, 0.06));
      }
      return g;
    },
  });
  R('well-grove', {
    name: '우물을 둘러싼 오아시스 같은 숲', room: '11 古井戸', kind: 'floor', size: [6.2, 3.6, 6.2],
    desc: '나무 없는 「焼野原の様な」 바위땅에 한 곳만 둥글게 우거진 작은 숲, 가지를 헤치면 한가운데 古井戸(諸戸屋敷). 사방을 가지가 감싸 축축하고 어둑하다(古井戸の底). 紀州 해안의 상록 활엽수 — 우바메가시·동백·타부나무(수종 고증 추정) — 여덟 그루와 덤불, 낙엽 깔린 땅. 가운데 지름 2m를 비워 old-well 을 놓는다.',
    build: () => {
      const g = grp(), r = rng(611);
      g.add(disc(2.9, 0x3a3024, 0, 0.003, 0, { seg: 32 }));
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * PI * 2 + 0.2, rr = 2.2 + r() * 0.3, x = Math.cos(a) * rr, z = Math.sin(a) * rr, h = 1.5 + r() * 0.8;
        g.add(C(0.06, 0.1, h, K.bark, x, h / 2, z, { seg: 8, rz: (r() - 0.5) * 0.2 }));
        for (let k = 0; k < 2; k++) g.add(BL(0.55 + r() * 0.2, k ? K.leaf : K.leafD, x + (r() - 0.5) * 0.4, h + 0.1 + k * 0.4, z + (r() - 0.5) * 0.4, { t: 0.01 }));
      }
      for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, x = Math.cos(a) * 1.55, z = Math.sin(a) * 1.55; g.add(lump(0.7, 0.55, 0.6, K.leafD, x, 0.275, z, 620 + i, { amp: 0.3 })); }
      return centerXZ(g);
    },
  });
  R('well-shaft', {
    name: '우물 속 돌벽 구간(2.4m)', room: '11 古井戸', kind: 'floor', size: [1.44, 2.4, 1.44],
    desc: '「底の方まで、でこぼこの石畳になって」 전면에 이끼라 발이 미끄러진다. 1間 내려가 성냥을 켜도 바닥이 안 보이고, 버린 성냥은 1丈 남짓 아래 물에서 꺼졌다(古井戸の底). 안지름 0.9m 막돌 쌓기 원통 한 토막(두께 0.27m), 안쪽으로 튀어나온 돌과 젖은 이끼. 우물 깊이는 원문에 없어 지상 井筒 0.5m + 이 토막 하나 + well-bottom 1.8m, 井筒 테두리에서 바닥까지 약 4.7m로 둔다(고증 추정).',
    build: () => {
      const g = grp(), sm = stoneMat('well', K.graniteD, 601, true, true), r = rng(631);
      g.add(lathe([[0.45, 0], [0.72, 0], [0.72, 2.4], [0.45, 2.4], [0.45, 0]], 0xffffff, 0, 0, 0, { mat: sm, seg: 28 }));
      for (let i = 0; i < 12; i++) { const a = r() * PI * 2, y = 0.2 + r() * 2.0; g.add(lump(0.16, 0.12, 0.08, i % 3 ? K.graniteD : K.moss, Math.sin(a) * 0.43, y, Math.cos(a) * 0.43, 632 + i, { amp: 0.3 })); }
      return g;
    },
  });
  R('well-bottom', {
    name: '우물 바닥과 깨진 옆굴', room: '11 古井戸', kind: 'floor', size: [1.44, 1.8, 2.12],
    desc: '「打破り」의 실물. 바닥 물은 「やっと踝を没する程」 얼음처럼 차갑고, 「底から二三尺の所に、二尺四方位」 돌벽이 깨진 캄캄한 옆굴이 있다 — 주변 돌이 헐겁고 빼냈다 다시 끼운 자리도 있으며, 물속에 「楔形の石塊」 서너 개(古井戸の底·八幡の藪知らず). 10년 전 그 남자가 깬 것. 옆에서 바람이 불어와 성냥이 꺼진다. 바닥 높이 1.8m 토막, 0.6m 각 横穴(바닥에서 0.65~1.25m)과 1m 길이 굴 입구, 물 깊이 9cm.',
    build: () => {
      const g = grp(), sm = stoneMat('well', K.graniteD, 601, true, true), gap = 0.68;
      g.add(lathe([[0.45, 0], [0.72, 0], [0.72, 0.65], [0.45, 0.65], [0.45, 0]], 0xffffff, 0, 0, 0, { mat: sm, seg: 28 }));
      g.add(lathe([[0.45, 0.65], [0.72, 0.65], [0.72, 1.25], [0.45, 1.25], [0.45, 0.65]], 0xffffff, 0, 0, 0, { mat: sm, seg: 24, phi0: gap, phiL: PI * 2 - 2 * gap }));
      g.add(lathe([[0.45, 1.25], [0.72, 1.25], [0.72, 1.8], [0.45, 1.8], [0.45, 1.25]], 0xffffff, 0, 0, 0, { mat: sm, seg: 28 }));
      const lm = limeMat('crawl', 641, true);
      g.add(raw(archGeo(1.0, 0.62, 0.58, 642, { amp: 0.1 }), lm, 0, 0.65, 0.92));
      g.add(B(0.62, 0.02, 1.0, 0xffffff, 0, 0.66, 0.92, { mat: mudMat('cave', '#5f5446', 643, true) }));
      [[-0.3, 0.75], [0.31, 0.9], [-0.28, 1.2], [0.3, 1.22]].forEach(([x, y], i) => g.add(lump(0.15, 0.12, 0.12, K.graniteD, x, y, 0.47, 644 + i, { amp: 0.3 })));
      g.add(disc(0.45, 0xffffff, 0, 0.004, 0, { mat: mudMat('wellfloor', '#3a3430', 648, true) }));
      [[-0.15, 0.1], [0.12, 0.18], [0.05, -0.15], [-0.2, -0.12]].forEach(([x, z], i) => { const w = lump(0.13, 0.11, 0.08, K.graniteD, x, 0.088, z, 650 + i, { amp: 0.2 }); w.rotation.z = 0.5 + i; g.add(w); });
      g.add(disc(0.45, 0xffffff, 0, 0.09, 0, { mat: gmat(0x2e3e40, 0.6) }));
      return g;
    },
  });
  R('rope-coil', {
    name: '어구용 긴 밧줄', room: '11 古井戸', kind: 'floor', size: [0.45, 0.13, 0.45],
    desc: '諸戸가 저택에서 가져온 「漁具に使う丈夫な長い綱」(古井戸の底) — 우물을 오르내리는 데 쓴다. 굵기 2.4cm 삼밧줄을 다섯 겹 사린 더미와 풀린 끝(고증 추정).',
    build: () => {
      const g = grp();
      for (let i = 0; i < 5; i++) g.add(torus(0.2 - (i % 2) * 0.01, 0.012, 0xa89060, 0, 0.012 + i * 0.023, 0, { rx: PI / 2, ts: 36 }));
      g.add(tube([[0.19, 0.11, 0], [0.22, 0.06, 0.1], [0.2, 0.012, 0.2]], 0.012, 0xa89060));
      return centerXZ(g);
    },
  });
  R('matchbox', {
    name: '성냥갑', room: '11 古井戸 / 12 종유동', kind: 'hand', size: [0.076, 0.017, 0.036],
    desc: '화자는 성냥을 품고 우물에 내려가 1間마다 켜서 바닥과 바람을 쟀다(古井戸の底). 미로에선 밀물에 「マッチがしめってしまっている」(暗中の水泳) — 그 뒤로는 칠흑. 당시 수출용 안전성냥 소갑(5.6×3.6cm), 라벨 「安全燐寸」과 닻 그림(라벨 도안은 고증 추정), 빠져나온 속갑과 붉은 성냥머리. 상태: o.wet 이면 젖어 검게 번진 상태.',
    build: (o = {}) => {
      const g = grp(), wet = !!o.wet;
      const lab = tex(wet ? 'match-wet' : 'match', 112, 72, (x, w, h) => {
        x.fillStyle = wet ? '#6a5a40' : '#d8b04a'; x.fillRect(0, 0, w, h); x.fillStyle = wet ? '#3a2a20' : '#9a2a22'; x.fillRect(6, 6, w - 12, h - 12); x.fillStyle = wet ? '#8a7a5a' : '#f0e4c0';
        x.font = `bold 14px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('안전성냥', w / 2, 18);
        x.strokeStyle = x.fillStyle; x.lineWidth = 3; x.beginPath(); x.moveTo(w / 2, 28); x.lineTo(w / 2, 58); x.moveTo(w / 2 - 14, 46); x.quadraticCurveTo(w / 2, 62, w / 2 + 14, 46); x.moveTo(w / 2 - 8, 32); x.lineTo(w / 2 + 8, 32); x.stroke();
        if (wet) speck(x, w, h, 60, '#1a1410', 6, 661, 0.2, 0.5);
      });
      g.add(B(0.056, 0.016, 0.036, wet ? 0x8a7a5a : 0xd8cfb0, -0.01, 0.008, 0));
      g.add(flat(0.054, 0.034, lab, -0.01, 0.0162, 0));
      g.add(B(0.052, 0.012, 0.034, 0xc8b890, 0.012, 0.007, 0));
      for (let i = 0; i < 6; i++) { g.add(B(0.044, 0.002, 0.002, 0xd8c8a0, 0.014, 0.012, -0.012 + i * 0.005, { t: 0.0004 })); g.add(B(0.005, 0.003, 0.003, wet ? 0x3a2a24 : 0x9a2a22, 0.037, 0.012, -0.012 + i * 0.005, { t: 0.0004 })); }
      return centerXZ(g);
    },
  });
  R('candle', {
    name: '양초', room: '11 古井戸 / 12 종유동', kind: 'hand', size: [0.022, 0.172, 0.022],
    desc: '「蝋燭数本、マッチ」를 챙겨 미로로(八幡の藪知らず). 빛은 「わずかに一間四方」, 아래서 비추니 諸戸의 얼굴이 딴사람 같았다, 큰 박쥐가 여러 번 불을 껐다(麻縄の切口). 지름 2.2cm 흰 파라핀 서양 양초(고증 추정). 상태: o.lit 이면 불꽃, o.bundle 이면 종이띠로 묶은 다섯 자루.',
    build: (o = {}) => {
      const g = grp();
      if (o.bundle) {
        for (let i = 0; i < 5; i++) g.add(C(0.011, 0.011, 0.17, 0xece6d4, 0, 0.011 + (i % 2) * 0.019, -0.04 + i * 0.02, { rz: PI / 2, seg: 10 }));
        g.add(B(0.03, 0.045, 0.11, K.paper, 0, 0.022, 0));
        return centerXZ(g);
      }
      g.add(C(0.011, 0.011, 0.165, 0xece6d4, 0, 0.0825, 0, { seg: 12 }));
      g.add(C(0.0012, 0.0012, 0.008, 0x1a1410, 0, 0.169, 0, { seg: 4, ink: false }));
      [[0.008, 0.15], [-0.009, 0.12]].forEach(([x, y]) => g.add(lump(0.006, 0.025, 0.006, 0xf2ecdc, x, y, 0.004, 670 + y * 100, { ink: false })));
      if (o.lit) { g.add(C(0.0, 0.006, 0.025, 0xffffff, 0, 0.185, 0, { mat: lmat(0xffd070), ink: false, seg: 8 })); g.add(glowBall(0.004, 0xffffff, 0, 0.176, 0)); }
      return g;
    },
  });
  R('fishing-knife', {
    name: '어업용 큰 칼', room: '11 古井戸 / 12 종유동', kind: 'hand', size: [0.33, 0.032, 0.06],
    desc: '미로 장비 「漁業用の大ナイフ」(八幡の藪知らず), 丈五郎에게 다가갈 땐 「ポケットのナイフ」를 쥐었다(狂える悪魔). 紀州 어부의 날 넓은 出刃형 칼과 나무 칼집(형태 고증 추정). 상태: o.drawn 이면 칼집에서 뺀다.',
    build: (o = {}) => {
      const g = grp(), wm = woodMat('hoo', '#d9cfae', 19);
      g.add(B(0.11, 0.024, 0.03, 0x5a3a26, -0.11, 0.012, 0));
      g.add(C(0.016, 0.016, 0.012, K.brassD, -0.05, 0.012, 0, { rz: PI / 2, seg: 10 }));
      if (o.drawn) g.add(ext(shape([[0, -0.02], [0.17, -0.012], [0.2, 0.01], [0.18, 0.026], [0, 0.026]]), 0.005, K.steel, -0.045, 0.0145, 0, { rx: PI / 2, t: 0.001 }));
      else g.add(B(0.22, 0.03, 0.055, 0xffffff, 0.055, 0.015, 0.003, { mat: wm }));
      return centerXZ(g);
    },
  });
  R('westminster-cigs', {
    name: '웨스트민스터 한 갑', room: '12 종유동 막다른 단', kind: 'hand', size: [0.085, 0.021, 0.065],
    desc: '諸戸가 「トランクに用意していたウェストミンスタア」 한 갑을 품고 왔다 — 성냥을 아끼려 첫 개비 불로 다음 개비를 붙였고, 던진 꽁초가 「ジュッ」 하고 꺼져 밀물을 알렸다(八幡の藪知らず·魔の淵の主). 영국제 궐련 20개비 판지 갑(도안은 상표를 흉내 내지 않은 고증 추정). 상태: o.open 이면 뚜껑을 열어 궐련 끝이 보인다.',
    build: (o = {}) => {
      const g = grp();
      const lab = tex('westminster', 170, 130, (x, w, h) => { x.fillStyle = '#d9cfb6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a2a2a'; x.lineWidth = 4; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#6a2a2a'; x.font = `bold 17px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('WESTMINSTER', w / 2, 46); x.font = `12px ${FS}`; x.fillText('CIGARETTES', w / 2, 72); x.beginPath(); x.arc(w / 2, 98, 10, 0, 7); x.stroke(); });
      g.add(B(0.085, 0.02, 0.065, 0xd9cfb6, 0, 0.01, 0));
      const p = piv(g, 0, 0.02, -0.0325, { rx: o.open ? -1.6 : 0 });
      p.add(B(0.085, 0.001, 0.065, 0xffffff, 0, 0.0005, 0.0325, { mat: T.mat(0xffffff, { map: lab }) }));
      if (o.open) for (let i = 0; i < 6; i++) g.add(C(0.0042, 0.0042, 0.001, 0xf0ece0, -0.03 + i * 0.012, 0.0205, 0.01, { seg: 8, ink: false }));
      return g;
    },
  });

  // ======================================================================
  // 12. 섬 아래 종유동 미로(六道の辻) — 원작대로 석회암 동굴, 魔の淵과 이어진다
  // ======================================================================
  // 반타원 아치 단면을 z로 늘인 동굴 껍질. 바닥 가장자리와 두 끝은 흔들지 않아 모듈끼리 이어진다.
  function archGeo(len, w, h, seed, o = {}) {
    const nz = o.nz || Math.max(6, Math.round(len * 5)), na = o.na || 16, r = rng(seed), amp = o.amp == null ? 0.16 : o.amp, wig = o.wiggle || 0, bends = o.bends || 1;
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= nz; i++) {
      const f = i / nz, z = -len / 2 + len * f, off = wig * Math.sin(PI * f * bends), endFix = i === 0 || i === nz;
      for (let j = 0; j <= na; j++) {
        const a = PI * j / na, n = endFix || j === 0 || j === na ? 1 : 1 - amp / 2 + r() * amp;
        pos.push(Math.cos(a) * w / 2 * n + off, Math.sin(a) * h * n, z); uv.push(j / na * 2, f * len / 1.5);
      }
    }
    for (let i = 0; i < nz; i++) for (let j = 0; j < na; j++) {
      if (o.skip && o.skip((i + 0.5) / nz, (j + 0.5) / na)) continue;
      const a0 = i * (na + 1) + j, a1 = a0 + 1, b0 = a0 + na + 1, b1 = b0 + 1;
      idx.push(a0, b0, a1, a1, b0, b1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }
  // 둥근 방(広間) 또는 원뿔 천장 주머니. holes: [{ phi, hw, tmax }] — 벽 아래쪽에 굴 입구를 낸다(phi=PI/2 가 +z)
  function domeGeo(rx, rz, h, seed, o = {}) {
    const np = o.np || 32, nt = o.nt || 10, r = rng(seed), amp = o.amp == null ? 0.14 : o.amp, holes = o.holes || [];
    const nz = []; for (let i = 0; i <= nt; i++) { nz.push([]); for (let j = 0; j < np; j++) nz[i].push(i === 0 || i === nt ? 1 : 1 - amp / 2 + r() * amp); }
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= nt; i++) {
      const t = i / nt, cr = o.cone ? 1 - t : Math.cos(t * PI / 2), sy = o.cone ? t : Math.sin(t * PI / 2);
      for (let j = 0; j <= np; j++) { const p = j / np * PI * 2, n = nz[i][j % np]; pos.push(Math.cos(p) * rx * cr * n, h * sy * n, Math.sin(p) * rz * cr * n); uv.push(j / np * 5, t * 2); }
    }
    for (let i = 0; i < nt; i++) for (let j = 0; j < np; j++) {
      const t = (i + 0.5) / nt, p = (j + 0.5) / np * PI * 2;
      if (holes.some((hh) => t < hh.tmax && Math.abs(Math.atan2(Math.sin(p - hh.phi), Math.cos(p - hh.phi))) < hh.hw)) continue;
      const a0 = i * (np + 1) + j, a1 = a0 + 1, b0 = a0 + np + 1, b1 = b0 + 1;
      idx.push(a0, a1, b0, a1, b1, b0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }
  function caveFloor(w, d, seed, amp = 0.05) {
    const geo = new THREE.PlaneGeometry(w, d, 10, 10); geo.rotateX(-PI / 2);
    const p = geo.attributes.position, r = rng(seed);
    for (let i = 0; i < p.count; i++) p.setY(i, r() * amp);
    geo.computeVertexNormals();
    return raw(geo, mudMat('cave', '#5f5446', 643, true));
  }
  const caveLime = () => limeMat('cave', 801, true);
  function stal(g, x, ceil, z, len, r) { g.add(C(r, 0.002, len, K.flow, x, ceil - len / 2, z, { seg: 7, t: 0.003 })); }
  function puddle(g, x, z, rx, rz) { const d = disc(1, 0xffffff, x, 0.012, z, { mat: gmat(0x2a3a3c, 0.75) }); d.scale.set(rx, 1, rz); g.add(d); }
  function tunnelStub(g, phi, R0, len, w, h, seed) {
    const s = raw(archGeo(len, w, h, seed, { amp: 0.12 }), caveLime());
    const d = R0 + len / 2 - 0.15;
    s.position.set(Math.cos(phi) * d, 0, Math.sin(phi) * d); s.rotation.y = PI / 2 - phi; g.add(s);
    const f = caveFloor(w, len, seed + 1, 0.03); f.position.copy(s.position); f.rotation.y = s.rotation.y; g.add(f);
  }
  const ellR = (rx, rz, p) => 1 / Math.sqrt((Math.cos(p) / rx) ** 2 + (Math.sin(p) / rz) ** 2);

  R('cave-crawlway', {
    name: '옆굴에서 기어가는 굴(2m)', room: '12 종유동 미로 입구', kind: 'floor', size: [0.9, 0.67, 2.0],
    desc: '横穴에서 「五六間」은 기어서 간다 — 諸戸가 양초를 들고 앞서 기고 화자가 실타래를 들고 뒤따랐다(八幡の藪知らず). 폭 0.72m, 높이 0.62m의 낮은 석회암 굴 2m 구간, 젖은 진흙 바닥(치수 고증 추정). 이어 붙여 쓴다.',
    build: () => {
      const g = grp();
      g.add(raw(archGeo(2.0, 0.72, 0.62, 811, { amp: 0.12, wiggle: 0.05 }), caveLime()));
      g.add(caveFloor(0.76, 2.0, 812, 0.03));
      return g;
    },
  });
  R('cave-passage', {
    name: '뱀처럼 굽은 종유동 통로(2m)', room: '12 종유동 미로', kind: 'floor', size: [1.72, 1.58, 2.0],
    desc: '조금 넓어져 허리를 굽혀 걸을 수 있는 통로. 길은 「もがき苦しむ蛇の様に」 좌우·상하로 굽고, 낮은 곳엔 얕은 늪처럼 물이 고였다. 천장은 「真白でデコボコ」, 튀어나온 곳에서 물방울이 떨어진다 — 「一種の鍾乳洞」(八幡の藪知らず). 폭 1.3m, 높이 1.45m 구간, 종유석 다섯, 물웅덩이. 메아리가 심하다.',
    build: () => {
      const g = grp();
      g.add(raw(archGeo(2.0, 1.3, 1.45, 821, { amp: 0.18, wiggle: 0.15, bends: 2 }), caveLime()));
      g.add(caveFloor(1.34, 2.0, 822));
      [[-0.15, 0.5, 0.25, 0.03], [0.2, -0.3, 0.18, 0.025], [0.05, -0.7, 0.3, 0.035], [-0.25, 0.1, 0.12, 0.02], [0.3, 0.75, 0.15, 0.02]].forEach(([x, z, l, r]) => stal(g, x, 1.45 * Math.sqrt(1 - (2 * x / 1.3) ** 2) * 1.06, z, l, r));
      puddle(g, 0.1, 0.3, 0.4, 0.25);
      return g;
    },
  });
  R('cave-fork', {
    name: '갈림길(곁굴이 좌우로 열린 구간)', room: '12 종유동 미로', kind: 'floor', size: [3.5, 1.58, 2.4],
    desc: '「洞窟の横腹に、又別の洞穴が口を開いて」 — 2間마다 하나꼴로 枝道가 나타나 셀 수 없다(八幡の藪知らず). 본 통로(폭 1.3m) 가운데에서 좌우로 폭 0.9m, 높이 1.05m의 곁굴이 갈라지는 구간. 줄 없이 들어서면 온 길을 잃는다.',
    build: () => {
      const g = grp();
      g.add(raw(archGeo(2.4, 1.3, 1.45, 831, { amp: 0.16, skip: (fz, fa) => fz > 0.3 && fz < 0.7 && (fa < 0.32 || fa > 0.68) }), caveLime()));
      g.add(caveFloor(1.34, 2.4, 832));
      [-1, 1].forEach((s) => {
        const st = raw(archGeo(1.2, 0.9, 1.05, 833 + s, { amp: 0.12 }), caveLime()); st.position.set(s * 1.15, 0, 0); st.rotation.y = PI / 2; g.add(st);
        const f = caveFloor(0.92, 1.2, 835 + s, 0.03); f.position.set(s * 1.15, 0, 0); f.rotation.y = PI / 2; g.add(f);
      });
      stal(g, 0.1, 1.5, -0.8, 0.25, 0.03);
      return g;
    },
  });
  R('cave-hall', {
    name: '거미발 굴방', room: '12 종유동 미로', kind: 'floor', size: [8.37, 3.21, 8.15],
    desc: '갑자기 나타나는 아주 큰 「広間」, 「五つも六つもの洞穴が四方から集まって」 거미발 같다(八幡の藪知らず). 바닥엔 곳곳에 「二尺程低くなった段」이 있어 둘이 겹쳐 넘어지며 실타래를 놓쳤다. 지름 약 6.4×5.6m, 천장 3m의 둥근 방, 굴 입구 다섯과 짧은 굴, 높이 0.6m 단(이 단 아래가 줄을 잃은 자리), 종유석·석순(규모 고증 추정). 큰 박쥐가 산다.',
    build: () => {
      const g = grp(), rx = 3.2, rz = 2.8, H = 3.0, phis = [0.3, 1.5, 2.6, 3.7, 5.0];
      g.add(raw(domeGeo(rx, rz, H, 841, { holes: phis.map((p) => ({ phi: p, hw: 0.2, tmax: 0.42 })) }), caveLime()));
      g.add(caveFloor(6.4, 5.6, 842));
      phis.forEach((p, i) => tunnelStub(g, p, ellR(rx, rz, p), 1.4, 1.1, 1.3, 843 + i * 3));
      g.add(B(2.4, 0.6, 1.5, 0xffffff, 1.1, 0.3, -1.25, { mat: limeMat('ledge', 844) }));
      for (let i = 0; i < 4; i++) g.add(lump(0.5, 0.55, 0.4, 0xffffff, 0.2 + i * 0.6, 0.27, -0.5, 845 + i, { mat: limeMat('ledge', 844), amp: 0.3 }));
      const r = rng(850);
      for (let i = 0; i < 10; i++) { const a = r() * PI * 2, q = r() * 0.6, x = Math.cos(a) * rx * q, z = Math.sin(a) * rz * q; stal(g, x, H * Math.sqrt(1 - q * q) * 1.07, z, 0.2 + r() * 0.4, 0.03 + r() * 0.03); }
      [[-1.8, 0.9], [-1.2, 1.5], [1.9, 1.0], [-2.2, -0.6]].forEach(([x, z], i) => g.add(C(0.0, 0.07 + i * 0.01, 0.3 + i * 0.1, K.flow, x, 0.15 + i * 0.05, z, { seg: 7 })));
      puddle(g, -0.6, 0.8, 0.7, 0.4);
      return g;
    },
  });
  R('cave-step', {
    name: '두 자 높이 단이 있는 넓은 굴(3m)', room: '12 종유동 미로', kind: 'floor', size: [2.6, 2.15, 3.0],
    desc: '넓은 洞窟 바닥이 갑자기 「二尺程低くなった段」(八幡の藪知らず). 어둠 속에서 헛디뎌 諸戸와 화자가 겹쳐 넘어지고, 그때 오른손의 실타래가 사라졌다. 폭 2.2m, 높이 2m 굴의 뒤쪽 절반이 0.6m 높은 단(가장자리 울퉁불퉁).',
    build: () => {
      const g = grp(), lm = limeMat('ledge', 844);
      g.add(raw(archGeo(3.0, 2.2, 2.0, 861, { amp: 0.15 }), caveLime()));
      g.add(caveFloor(2.24, 3.0, 862));
      g.add(B(2.24, 0.6, 1.5, 0xffffff, 0, 0.3, -0.75, { mat: lm }));
      for (let i = 0; i < 4; i++) g.add(lump(0.6, 0.6, 0.3, 0xffffff, -0.8 + i * 0.53, 0.3, 0.0, 863 + i, { mat: lm, amp: 0.3 }));
      return g;
    },
  });
  R('cave-crevice', {
    name: '세로로 가늘게 갈라진 틈(2m)', room: '12 종유동 미로', kind: 'floor', size: [0.66, 2.45, 2.0],
    desc: '「岩の裂け目みたいに縦に細長く割れた所」(八幡の藪知らず) — 사람이 만든 갱도와 달리 몸을 모로 세워야 지나간다. 폭 0.5m, 높이 2.3m의 좁은 틈 2m 구간.',
    build: () => {
      const g = grp();
      g.add(raw(archGeo(2.0, 0.5, 2.3, 871, { amp: 0.26, wiggle: 0.05 }), caveLime()));
      g.add(caveFloor(0.52, 2.0, 872, 0.03));
      return g;
    },
  });
  R('cave-pocket', {
    name: '원뿔 천장의 막다른 주머니(밀물)', room: '12 종유동 미로 — 魔の淵의 주인', kind: 'floor', size: [4.7, 3.0, 5.4],
    desc: '긴 내리막 끝, 해수면보다 낮은 「寒暖計の水銀溜りみたいな袋小路」. 가운데부터 오르막, 작은 단 위가 막다른 벽(麻縄の切口). 「ゴボッゴボッ」 — 魔の淵의 물이 썰물 때만 드러나는 높은 바위틈으로 한꺼번에 쏟아져 들어와 목까지 찼지만, 천장이 「上に行く程狭くなった不規則な円錐形」이라 갇힌 공기의 압력으로 멈췄다. 썰물엔 바닥의 수많은 틈으로 빠진다(魔の淵の主·暗中の水泳). 바닥 지름 약 4.4m, 꼭대기 3m의 원뿔 방, 앞쪽 낮은 입구, 뒤쪽 0.5m 단, 바닥 틈(치수 고증 추정). 상태: o.flood = 0~1(수위 비율, 0.85면 목까지).',
    build: (o = {}) => {
      const g = grp(), rx = 2.2, rz = 2.0, H = 3.0;
      g.add(raw(domeGeo(rx, rz, H, 881, { cone: true, amp: 0.12, holes: [{ phi: PI / 2, hw: 0.32, tmax: 0.36 }] }), caveLime()));
      g.add(caveFloor(4.4, 4.0, 882));
      tunnelStub(g, PI / 2, rz, 1.6, 1.0, 1.1, 883);
      g.add(lump(1.6, 0.5, 1.0, 0xffffff, 0, 0.25, -1.1, 884, { mat: limeMat('ledge', 844), amp: 0.2 }));
      [[-0.6, 0.4, 0.5], [0.4, 0.8, -0.4], [0.9, -0.2, 0.9], [-1.0, -0.4, -0.6]].forEach(([x, z, ry]) => g.add(B(0.6, 0.004, 0.02, 0x0a0908, x, 0.05, z, { ry, ink: false })));
      const f = Math.max(0, Math.min(1, o.flood || 0));
      if (f > 0) { const y = f * H, k = 1 - y / H; const w = disc(1, 0xffffff, 0, y, 0, { mat: gmat(0x2a4044, 0.7) }); w.scale.set(rx * k * 0.98, 1, rz * k * 0.98); g.add(w); }
      return g;
    },
  });
  R('cave-loop', {
    name: '떨어진 섬(바깥 벽과 이어지지 않은 바위 기둥)', room: '12 종유동 미로 — 絶望', kind: 'floor', size: [9.4, 2.1, 6.4],
    desc: '벽 짚기가 실패한 이유. 미로 속에 「突当りのない、つまり完全な輪になった道」 — 벽이 바깥 벽과 이어지지 않은 「離れ島」가 있어, 오른손을 벽에서 떼지 않고 걸어도 약 1시간마다 손끝에 「同じ恰好の岩」가 돌아왔다(絶望). 낮고 넓은 방(7.2×6m, 높이 1.9m) 가운데에 천장까지 닿는 바위 기둥이 서고 그 둘레가 고리 통로가 된다. 좌우 두 출구. 기둥 앞면 손 높이의 혹 세 개가 「같은 바위」 촉감 단서(게임 추가).',
    build: () => {
      const g = grp(), rx = 3.6, rz = 3.0, H = 1.9;
      g.add(raw(domeGeo(rx, rz, H, 891, { amp: 0.1, holes: [{ phi: 0, hw: 0.18, tmax: 0.6 }, { phi: PI, hw: 0.18, tmax: 0.6 }] }), caveLime()));
      g.add(caveFloor(7.2, 6.0, 892));
      [0, PI].forEach((p, i) => tunnelStub(g, p, rx, 1.2, 1.0, 1.2, 893 + i * 3));
      g.add(lump(2.2, 2.1, 1.8, 0xffffff, 0, 1.05, 0, 894, { detail: 1, mat: limeMat('pillar', 895), amp: 0.2 }));
      [[0.1, 1.0], [0.22, 1.08], [0.3, 0.95]].forEach(([x, y], i) => g.add(BL(0.05 + i * 0.01, 0xcfc2a0, x, y, 0.82 - i * 0.03)));
      return g;
    },
  });
  const twineMat = () => tmat('twine', 128, 128, (x, w, h) => { x.fillStyle = '#b8a070'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(90,70,40,.55)'; x.lineWidth = 2; for (let i = -h; i < w; i += 6) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } x.strokeStyle = 'rgba(230,210,160,.4)'; for (let i = 0; i < w; i += 10) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h * 0.6, 0); x.stroke(); } });
  R('asanawa-ball', {
    name: '삼끈 실타래', room: '12 종유동 미로', kind: 'hand', size: [0.39, 0.18, 0.19],
    desc: '「即興詩人」의 카타콤을 흉내 낸 길잡이: 「網に使う細い麻縄を、出来るだけ長くつなぎ合わせて、玉にした」 것, 끝은 横穴 입구의 돌에 묶었다(八幡の藪知らず). 지름 18cm 실타래(고증 추정)와 풀려 나간 끝. 단에서 넘어지며 놓쳤다. 상태: o.small 이면 거의 다 풀려 지름 7cm.',
    build: (o = {}) => {
      const g = grp(), r0 = o.small ? 0.035 : 0.09, tm = twineMat();
      g.add(BL(r0, 0xffffff, 0, r0, 0, { mat: tm }));
      [[0.3, 0], [1.2, 0.5], [-0.6, 1.1]].forEach(([a, b]) => g.add(torus(r0 * 1.0, 0.0022, 0xb8a070, 0, r0, 0, { rx: a, ry: b, ts: 32 })));
      g.add(tube([[r0 * 0.8, r0 * 0.5, 0.02], [r0 + 0.08, 0.01, 0.06], [r0 + 0.21, 0.003, 0.05]], 0.0025, 0xb8a070));
      return centerXZ(g);
    },
  });
  R('rope-cut-end', {
    name: '삼끈의 잘린 단면(확대)', room: '12 종유동 미로 — 麻縄の切口', kind: 'hand', size: [0.245, 0.007, 0.026],
    desc: '1시간 넘게 찾은 줄 끝은 당길수록 계속 끌려왔다. 諸戸: 「この切口は決して岩角で擦り切れたものじゃない。鋭利な刃物で切断した跡だ」, 위치는 입구 근처 — 다시 감으니 실타래가 원래 크기 그대로였다(麻縄の切口). 굵기 6mm 삼끈 한 토막, 날붙이로 자른 납작하고 깨끗한 단면. 상태: o.frayed 이면 바위 모서리에 쓸려 끊긴 경우의 비교용 — 섬유가 부스스 풀린 끝.',
    build: (o = {}) => {
      const g = grp(), c = 0xb8a070;
      g.add(tube([[-0.12, 0.0035, 0], [-0.04, 0.0035, 0.01], [0.04, 0.0035, -0.008], [0.118, 0.0035, 0.0]], 0.003, c, { mat: twineMat() }));
      if (o.frayed) for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; g.add(tube([[0.116, 0.0035, 0], [0.122, 0.0035 + Math.sin(a) * 0.002, Math.cos(a) * 0.003], [0.13, 0.0035 + Math.sin(a) * 0.003, Math.cos(a) * 0.008]], 0.0006, 0xc8b080)); }
      else g.add(C(0.003, 0.003, 0.0008, 0xd8c8a0, 0.1184, 0.0035, 0, { rz: PI / 2, ink: false, seg: 10 }));
      return g;
    },
  });
  R('thick-rope-trail', {
    name: '조고로가 깔아 둔 굵은 삼끈(2m)', room: '12 종유동 미로 — 狂える悪魔', kind: 'floor', size: [0.26, 0.018, 2.02],
    desc: '몇 번째 잠에서 깬 徳さん: 「紐がある。紐がある」 — 그러나 「僕達のよりも太い」(狂える悪魔). 뒤따라 들어와 우리 줄을 자른 丈五郎가 따로 깐 탈출로, 경찰은 금화를 꺼내려 이 줄을 남겨 두었다(刑事来る). 굵기 1.8cm 삼끈이 동굴 바닥을 구불구불 2m(굵기 고증 추정).',
    build: () => {
      const pts = []; for (let i = 0; i <= 8; i++) pts.push([Math.sin(i * 1.1) * 0.11, 0.009, -1 + i * 0.25]);
      return grp(tube(pts, 0.009, 0x9a8458, { ts: 48, mat: twineMat() }));
    },
  });
  const coinMat = () => tmat('gold-coins', 128, 128, (x, w, h) => { x.fillStyle = '#b8902e'; x.fillRect(0, 0, w, h); const r = rng(901); for (let i = 0; i < 60; i++) { const cx = r() * w, cy = r() * h; x.fillStyle = r() < 0.5 ? '#e0c060' : '#9a7424'; x.beginPath(); x.arc(cx, cy, 6, 0, 7); x.fill(); x.strokeStyle = 'rgba(80,60,20,.6)'; x.stroke(); } });
  R('treasure-jars', {
    name: '금화 항아리와 흩어진 금화', room: '12 종유동 미로 — 보물실', kind: 'floor', size: [2.0, 0.73, 1.62],
    desc: '양초 빛 속, 洞窟 한구석의 「幾つかの甕」에서 금화를 움켜쥐어 뿌리면 「チャリンチャリン」, 발밑은 「銀杏の落葉の様に一面の金色」(狂える悪魔). 倭寇 선조의 재보, 시가 100만 円 가까이(大団円). 높이 70cm의 재유약 흘러내린 갈색 큰 독 다섯(하나는 쓰러짐), 썩은 나무 뚜껑, 바닥의 금화(독의 산지·금화 모양은 원문에 없어 고증 추정). 미쳐 춤추는 丈五郎는 만들지 않는다.',
    build: () => {
      const g = grp(), jm = tmat('kame', 256, 128, (x, w, h) => { x.fillStyle = '#5e4028'; x.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(110,120,80,${0.2 + (i % 3) * 0.1})`; x.fillRect(i * 9, 0, 4, 30 + (i * 13) % 50); } speck(x, w, h, 200, '#2a1a10', 2, 911, 0.1, 0.3); }, { side: THREE.DoubleSide }), cm = coinMat();
      const prof = [[0, 0], [0.16, 0], [0.2, 0.04], [0.29, 0.28], [0.3, 0.38], [0.26, 0.52], [0.18, 0.62], [0.15, 0.66], [0.17, 0.7], [0.15, 0.7], [0.13, 0.66]];
      [[-0.65, -0.45, 1], [0.05, -0.5, 1], [0.7, -0.3, 0], [-0.7, 0.4, 1]].forEach(([x, z, open], i) => {
        g.add(lathe(prof, 0xffffff, x, 0, z, { mat: jm, seg: 24 }));
        if (open) g.add(disc(0.17, 0xffffff, x, 0.6, z, { mat: cm }));
        else g.add(C(0.17, 0.17, 0.03, K.oldW, x, 0.715, z, { seg: 16 }));
      });
      const tj = lathe(prof, 0xffffff, 0, 0, 0, { mat: jm, seg: 24 }); const tp = piv(piv(g, 0.15, 0.3, 0.35, { ry: 0.6 }), 0, 0, 0, { rx: PI / 2 }); tj.position.y -= 0.35; tp.add(tj);
      g.add(lump(0.5, 0.08, 0.4, 0xffffff, 0.45, 0.04, 0.6, 912, { mat: cm, amp: 0.4 }));
      const r = rng(913);
      for (let i = 0; i < 40; i++) g.add(C(0.016, 0.016, 0.003, K.gold, -0.4 + r() * 1.3, 0.0015 + (i % 3) * 0.003, -0.1 + r() * 0.95, { seg: 12, t: 0.0008, rx: (r() - 0.5) * 0.3 }));
      return centerXZ(g);
    },
  });
  R('giant-crab', {
    name: '동굴의 큰 게', room: '12 종유동 미로', kind: 'hand', size: [0.53, 0.12, 0.38],
    desc: '물에 쫓겨 단 위로 기어오른 「巨大な蟹」 대여섯(魔の淵の主). 徳さん은 이것을 바위에 쳐서 등딱지를 깨 날로 먹으며 살아남았다 — 차갑고 걸쭉한, 짠 우뭇가사리 같은 맛(意外な人物). 등딱지 폭 20cm, 다리 벌린 폭 50cm의 붉은 갈색 바위게(종은 원문에 없어 고증 추정).',
    build: () => {
      const g = grp(), c = 0x7a3a28;
      g.add(lump(0.2, 0.07, 0.16, c, 0, 0.075, 0, 921, { amp: 0.15 }));
      [-1, 1].forEach((s) => {
        g.add(BL(0.008, 0x1a1410, s * 0.025, 0.115, 0.075, { t: 0.001 }));
        g.add(tube([[s * 0.06, 0.07, 0.06], [s * 0.12, 0.08, 0.13], [s * 0.14, 0.06, 0.17]], 0.012, c));
        g.add(lump(0.08, 0.045, 0.06, 0x8a4430, s * 0.15, 0.05, 0.2, 922 + s, { amp: 0.2 }));
        for (let k = 0; k < 4; k++) { const z = 0.04 - k * 0.045; g.add(tube([[s * 0.08, 0.07, z], [s * 0.19, 0.095, z * 1.4 - 0.01], [s * 0.255, 0.008, z * 1.7 - 0.03]], 0.0075, c)); }
      });
      return centerXZ(g);
    },
  });
  R('big-bat', {
    name: '큰 박쥐', room: '12 종유동 미로', kind: 'hand', size: [0.4, 0.04, 0.12],
    desc: '동굴에 사는 「大蝙蝠」가 털북숭이 몸을 양초와 얼굴에 부딪쳐 불을 여러 번 껐다(麻縄の切口). 날개 편 폭 40cm의 관박쥐류(종은 고증 추정), 갈색 털 몸과 얇은 날개막. 날아가는 자세 — 천장 가까이 매달거나 날린다.',
    build: () => {
      const g = grp(), mm = MC.batWing || (MC.batWing = T.mat(0x3a2c24, { side: THREE.DoubleSide }));
      g.add(lump(0.04, 0.03, 0.08, 0x5a4232, 0, 0.02, 0, 931, { amp: 0.2 }));
      g.add(BL(0.016, 0x5a4232, 0, 0.024, 0.048));
      [-1, 1].forEach((s) => {
        g.add(C(0.0, 0.006, 0.02, 0x4a3428, s * 0.008, 0.042, 0.048, { seg: 5, rz: -s * 0.3 }));
        const wing = ext(shape([[0, 0.03], [0.06, 0.06], [0.13, 0.065], [0.2, 0.045], [0.19, 0.0], [0.15, -0.02], [0.12, 0.0], [0.09, -0.03], [0.06, -0.01], [0.03, -0.04], [0, -0.02]].map(([a, b]) => [s * a, b])), 0.002, 0xffffff, 0, 0.02, 0, { rx: -PI / 2, mat: mm, edges: false, t: 0.001 });
        wing.rotation.z = s * 0.15; g.add(wing);
      });
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 에필로그 — 片瀬의 바닷가, 道雄 아버지의 편지
  // ======================================================================
  R('final-letter', {
    name: '미치오 아버지의 편지(두루마리)와 봉투', room: '에필로그 片瀬', kind: 'hand', size: [0.6, 0.036, 0.22],
    desc: '道雄는 30년 만에 친가(紀州 新宮 근처의 豪農)로 돌아가 한 달도 못 돼 병으로 죽었다. 그 아버지의 사망 통지 한 구절이 소설의 마지막 문장이다: 「道雄は最後の息を引取る間際まで、父の名も母の名も呼ばず、ただあなた様の御手紙を抱きしめ、あなた様のお名前のみ呼び続け申候」(大団円). 붓으로 쓴 候文 巻紙(높이 18cm)를 펼친 모습 — 앞부분은 원문이 없어 흐린 먹 자국으로 두고 끝 구절만 원문 그대로. 봉투 앞면 「蓑浦様」(봉투는 고증 추정).',
    build: () => {
      const g = grp();
      const lt = tex('final-letter', 840, 360, (x, w, h) => {
        paperBG(x, w, h, '#ece4cc', 941, { age: 0.12 });
        for (let i = 0; i < 12; i++) scribble(x, w - 30 - i * 34, 26, h - 40 - (i % 4) * 30, 24, 942 + i, 'rgba(30,26,22,.35)');
        x.fillStyle = '#1c1814'; x.font = `26px ${FB}`;
        vblock(x, '미치오는 숨을 거두는 마지막 순간까지 아비의 이름도 어미의 이름도 부르지 않고 오직 귀하의 편지를 끌어안은 채 귀하의 이름만을 불렀사옵니다', w - 30 - 12 * 34, 28, 25, 12, 34, { jit: 0.12, seed: 960 });
      });
      g.add(flat(0.42, 0.18, lt, -0.02, 0.001, 0));
      g.add(C(0.018, 0.018, 0.18, 0xe6dcc2, -0.248, 0.018, 0, { rx: PI / 2, seg: 16 }));
      const env = tex('envelope', 90, 200, (x, w, h) => { paperBG(x, w, h, '#e8dcc0', 951); x.fillStyle = '#1c1814'; x.font = `bold 24px ${FB}`; vtext(x, '미노우라 님', w / 2, 34, 24, { gap: 1.1 }); x.font = `16px ${FB}`; vtext(x, '친전', w / 2 - 28, 150, 16); });
      g.add(B(0.09, 0.002, 0.2, 0xe8dcc0, 0.29, 0.003, 0.0, { ry: 0.15, t: 0.0008 }));
      g.add(flat(0.09, 0.2, env, 0.29, 0.0042, 0.0, { rz: 0.15 }));
      return centerXZ(g);
    },
  });
})();
