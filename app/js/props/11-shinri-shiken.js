// 〈심리시험〉 소품 — 원작: 心理試験 (江戸川乱歩, 1925). 근거: research/originals/11-shinri-shiken.md, design/themes/11-shinri-shiken.md
// 무대: 大正13(1924)년 11~12월, 도쿄 山の手(연도·월은 설계서의 고증 추정). 단위 m, 실제 치수.
// 바닥·손 소품은 밑면 y=0·가로깊이 중심 원점·앞면 +z, 벽 소품은 등이 z=0·y=0은 바닥 높이.
// 일본 집은 江戸間 1間=1.82m, 다다미 1.76×0.88×0.055m, 内法 1.76m, 敷居 윗면 = 다다미 윗면(y 0.055).
// 다다미 방의 다른 바닥 소품은 y=0.055(다다미 윗면)에 올린다. 매다는 전등은 밑면 y=0으로 만들고 설계서 높이에 단다.
// 글자는 원문 표기 그대로(旧字体 포함). 원작에 없는 글자(장부·신문·수령증의 문구)는 설계서에 "게임 창작"으로 적었다.
(() => {
  const T = G.Toon;
  const ID = '11-shinri-shiken';
  G.PropLib.theme(ID, { title: '심리시험', desc: '다이쇼 13년 늦가을 도쿄 山の手. 노파의 奥座敷 床の間 화분 밑에서 돈이 반만 사라지고, 연상 진단 기록표의 0.1초와 六歌仙 金屏風 하나가 범인을 가린다.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, HP = PI / 2;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const K = {
    tatami: 0xc2ae78, heri: 0x2b2722, suna: 0xb9a17a, shikkui: 0xe8e1cf, plaster: 0xe3dccb,
    hashira: 0x9a7650, sugiL: 0xc8a77c, sugiD: 0x7a5a3c, sugiE: 0xa07a52, fuchi: 0x1f1a17,
    doma: 0xa39b8e, keyaki: 0x74482a, keyakiD: 0x5a3720, kiri: 0xd6c39c, urushi: 0x1f1915, shu: 0x8e2f24,
    kin: 0xb8974a, kinD: 0x8a6e36, byobuF: 0x1c1714,
    matsu: 0x3c5638, matsuD: 0x2b3f2b, bark: 0x5a4634, barkD: 0x3e3024, soil: 0x3a2d22, moss: 0x5d6b3e,
    seto: 0xe8e4d8, gosu: 0x2f4a78, abura: 0xb98f4b,
    conc: 0x8f8b83, concD: 0x6f6b63, hedge: 0x2f4a33, hedgeD: 0x243a28, sazan: 0xd77a8a,
    stone: 0x8e8a82, stoneD: 0x6e6a63, iron: 0x34312d, brass: 0xb08d4a, brassD: 0x7a6232, nickel: 0xb9b8b0, copper: 0x9a5f3c,
    oak: 0x7b5634, oakD: 0x5a3c24, mahog: 0x4a2a1c, leather: 0x6b4026, hyaku: 0x8f9a7e, juu: 0xa8957a,
    wool: 0x1d1d20, cap: 0x18181b, paper: 0xefe9da, washi: 0xece4cf, smoke: 0x151413,
    bamboo: 0xb59a5e, bambooG: 0x8a9a5a, rattan: 0xc49a5c, felt: 0x3d5a40, ebon: 0x1c1a19, white: 0xf1eee6, porcelain: 0xf2efe8,
    dirt: 0xa08a66, rubber: 0x5a3a2a,
  };

  // ---------- 도우미 ----------
  const tk = (...d) => Math.max(0.0015, Math.min(0.014, Math.min(...d) * 0.2));   // 크기에 맞춘 외곽선 두께
  const B = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => T.box(w, h, d, c, x, y, z, Object.assign({ t: tk(w, h, d) }, o));
  const Cy = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: tk(2 * Math.max(rt, rb), h) }, o));
  const Ba = (r, c, x = 0, y = 0, z = 0, o = {}) => T.ball(r, c, x, y, z, Object.assign({ t: Math.min(0.006, r * 0.15) }, o));
  const add = (g, ...ps) => { ps.forEach((p) => p && g.add(p)); return g; };
  const grp = (...ps) => add(new THREE.Group(), ...ps);
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  // 임의 지오메트리: 회전은 지오메트리에 굽고, 원래 좌표를 (x,y,z)만큼 옮긴다
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    if (o.rz) geo.rotateZ(o.rz); if (o.ry) geo.rotateY(o.ry); if (o.rx) geo.rotateX(o.rx);
    if (o.s) geo.scale(o.s[0], o.s[1], o.s[2]);
    geo.computeBoundingBox();
    const c0 = new THREE.Vector3(), s = new THREE.Vector3();
    geo.boundingBox.getCenter(c0); geo.boundingBox.getSize(s);
    geo.translate(-c0.x, -c0.y, -c0.z);
    const m = new THREE.Mesh(geo, c && c.isMaterial ? c : (o.mat || T.mat(c)));
    m.position.set(x + c0.x, y + c0.y, z + c0.z);
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t != null ? o.t : tk(s.x || 1, s.y || 1, s.z || 1), o.edges === true);
    return m;
  }
  const lathe = (pts, c, x = 0, y = 0, z = 0, o = {}) => M(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(Math.max(0, r), h)), o.seg || 24), c, x, y, z, o);
  const torus = (R0, r, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(R0, r, o.rs || 8, o.ts || 24, o.arc || PI * 2), c, x, y, z, Object.assign({ t: Math.min(0.004, r * 0.5) }, o));
  function rod(a, b, r, c, o = {}) {      // a→b 를 잇는 원기둥
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const d = Bv.clone().sub(A), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 != null ? o.r2 : r, r, len, o.seg || 8), c && c.isMaterial ? c : T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t != null ? o.t : Math.min(0.004, r * 0.5), false);
    return m;
  }
  function tube(pts, r, c, o = {}) {
    const v = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = v.length === 2 ? new THREE.LineCurve3(v[0], v[1]) : new THREE.CatmullRomCurve3(v);
    return M(new THREE.TubeGeometry(curve, o.ts || Math.max(4, (pts.length - 1) * 8), r, o.rs || 7, !!o.closed), c, 0, 0, 0, Object.assign({ t: Math.min(0.004, r * 0.5) }, o));
  }
  const ext = (shape, depth, c, x, y, z, o = {}) => M(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: o.cs || 10 }), c, x, y, z, Object.assign({ edges: true }, o));
  function lumpGeo(sx, sy, sz, seed, detail = 0, amp = 0.34) {     // 울퉁불퉁한 덩어리(돌·흙·잎뭉치), 크기를 정확히 맞춘다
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
  const lump = (sx, sy, sz, c, x, y, z, seed, o = {}) => M(lumpGeo(sx, sy, sz, seed, o.detail || 0, o.amp), c, x, y, z,
    Object.assign({ edges: false, t: tk(sx, sy, sz) * 0.7 }, o));
  const MC = {};
  const gmat = (c, op) => MC['g' + c + '-' + op] || (MC['g' + c + '-' + op] = T.mat(c, { transparent: true, opacity: op, depthWrite: false }));
  const lmat = (c) => MC['l' + c] || (MC['l' + c] = new THREE.MeshBasicMaterial({ color: c }));
  const dmat = (c) => MC['d' + c] || (MC['d' + c] = T.mat(c, { side: THREE.DoubleSide }));
  const GLASS = gmat(0xc9dadb, 0.22), FROST = gmat(0xe2e6e2, 0.62);
  const DARK = lmat(0x0b0a09);
  const glowBall = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), lmat(c)); m.position.set(x, y, z); return m; };
  function bbOf(g) {
    g.updateWorldMatrix(true, true);
    const bb = new THREE.Box3();
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    return bb;
  }
  function centerXZ(g) {      // 바닥·손 소품: 가로·깊이 중심을 원점에, 밑면을 y=0에
    const bb = bbOf(g), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, y0 = bb.min.y;
    g.children.forEach((c) => { c.position.x -= cx; c.position.z -= cz; c.position.y -= y0; });
    if (g.userData.itemAt) { g.userData.itemAt.x -= cx; g.userData.itemAt.z -= cz; g.userData.itemAt.y -= y0; }
    return g;
  }

  // ---------- 텍스처·글자 ----------
  const FM = '"Gowun Batang","AppleMyungjo","Batang",serif';   // 표면 글자를 한국어로 옮겨 한글 글꼴로(12-03)
  const FG = '"Gowun Dodum","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  const FR = '"Times New Roman","Georgia",serif';
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  const S = (w, h, t, x, y, z, o = {}) => T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));             // 세운 면(+z를 봄)
  const F = (w, d, t, x, y, z, o = {}) => T.sheet(w, d, t, x, y, z, Object.assign({ ink: false, rx: -HP }, o));    // 눕힌 면(+y를 봄), 글 윗변이 -z
  function aSheet(w, h, t, x, y, z, o = {}) {      // 투명 부분이 있는 면(欄間·잎)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), T.mat(0xffffff, { map: t, transparent: true, alphaTest: 0.45, side: THREE.DoubleSide }));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  function agePaper(x, w, h, base, seed, n = 6, tone = '120,90,40') {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${tone},${0.03 + r() * 0.05})`; x.beginPath(); x.arc(r() * w, r() * h, 6 + r() * w * 0.14, 0, 7); x.fill(); }
  }
  // 세로쓰기: cols 를 오른쪽(o.right)부터 왼쪽으로. 、。는 오른쪽 위, 장음·괄호는 90° 돌린다.
  function vwrite(x, cols, o) {
    const s = o.size, lh = s * (o.lh || 1.08), step = o.step || s * 1.45, r = rng(o.seed || 7);
    x.fillStyle = o.color || '#1d1a17';
    x.font = `${o.weight || ''} ${s}px ${o.font || FM}`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    cols.forEach((line, i) => {
      const cx = o.right - i * step;
      let y = (o.top || 0) + s / 2;
      for (const ch of line) {
        if (ch === ' ' || ch === '　') { y += lh; continue; }
        const j = o.hand ? (r() - 0.5) * s * 0.12 : 0;
        if ('、。，．'.includes(ch)) x.fillText(ch, cx + s * 0.32, y - s * 0.3);
        else if ('\u30fc\u2015\u2026\u300c\u300d\u300e\u300f\uff08\uff09\u301c\uff1a-'.includes(ch)) { x.save(); x.translate(cx + j, y); x.rotate(HP); x.fillText(ch, 0, 0); x.restore(); }
        else if ('\u3083\u3085\u3087\u3063\u3041\u3043\u3045\u3047\u3049\u30e3\u30e5\u30e7\u30c3\u30a1\u30a3\u30a5\u30a7\u30a9'.includes(ch)) x.fillText(ch, cx + s * 0.12, y - s * 0.1);
        else if (o.hand) { x.save(); x.translate(cx + j, y); x.rotate((r() - 0.5) * 0.12); x.fillText(ch, 0, 0); x.restore(); }
        else x.fillText(ch, cx, y);
        y += lh;
      }
    });
  }
  function scribbleV(x, x0, y0, len, seed, color = 'rgba(30,26,22,.7)', lw = 1.2) {   // 읽을 수 없는 잔글씨 한 줄(세로)
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = lw;
    let y = y0; x.beginPath(); x.moveTo(x0, y);
    while (y < y0 + len) { y += 2 + r() * 3; x.lineTo(x0 + (r() - 0.5) * 5, y); }
    x.stroke();
  }
  function scribbleH(x, x0, y0, len, seed, color = 'rgba(30,26,22,.7)', lw = 1.1) {   // 가로 잔글씨 한 줄
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = lw;
    let px = x0; x.beginPath(); x.moveTo(px, y0);
    while (px < x0 + len) { px += 2 + r() * 3; x.lineTo(px, y0 + (r() - 0.5) * 4); if (r() < 0.08) { px += 6; x.moveTo(px, y0); } }
    x.stroke();
  }
  function grainTex(k, base, line, o = {}) {      // 나뭇결 판
    return tex('grain-' + k, 256, 256, (x, w, h) => {
      x.fillStyle = base; x.fillRect(0, 0, w, h);
      const r = rng(o.seed || 9); x.strokeStyle = line; x.lineWidth = 1;
      for (let i = 0; i < (o.n || 26); i++) {
        const y0 = r() * h; x.globalAlpha = 0.25 + r() * 0.4; x.beginPath(); x.moveTo(0, y0);
        for (let px = 0; px <= w; px += 32) x.lineTo(px, y0 + Math.sin(px / 40 + i) * (o.wave || 3));
        x.stroke();
      }
      x.globalAlpha = 1;
      if (o.seams) { x.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 1; i < o.seams; i++) x.fillRect(0, (h / o.seams) * i - 1, w, 2); }
    });
  }
  const grainMat = (k, base, line, o) => MC['gr' + k] || (MC['gr' + k] = T.mat(0xffffff, { map: grainTex(k, base, line, o) }));
  // 책등이 늘어선 면
  function spinesTex(k, seed, pal, o = {}) {
    return tex('spines-' + k, 512, 128, (x, w, h) => {
      const r = rng(seed); x.fillStyle = '#16110d'; x.fillRect(0, 0, w, h);
      let px = 2;
      while (px < w - 4) {
        const bw = 10 + Math.floor(r() * 20), bh = h * (0.68 + r() * 0.32), c = pal[Math.floor(r() * pal.length)];
        x.fillStyle = c; x.fillRect(px, h - bh, bw - 1, bh);
        x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(px + bw - 3, h - bh, 2, bh);
        if (o.gold !== false && r() > 0.35) { x.fillStyle = 'rgba(206,172,90,.85)'; x.fillRect(px + 1, h - bh + 8, bw - 3, 2); x.fillRect(px + 1, h - 12, bw - 3, 2); }
        if (r() > 0.45) { x.fillStyle = 'rgba(230,220,190,.75)'; x.fillRect(px + bw / 2 - 2, h - bh + 16, 3, bh * 0.4); }
        px += bw + (r() > 0.85 ? 4 : 0);
      }
      if (o.after) o.after(x, w, h);
    });
  }

  // ---------- 벽면 재질 ----------
  const sunaMat = (old) => tmat(old ? 'suna-old' : 'suna', 256, 256, (x, w, h) => {
    x.fillStyle = old ? '#ad9670' : '#b9a17a'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 900, old ? '#7d6a4c' : '#8d7754', 1.2, 31, 0.15, 0.45);
    speck(x, w, h, 300, '#e0d0aa', 1, 32, 0.1, 0.3);
    if (old) { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(60,45,25,.2)'); g.addColorStop(1, 'rgba(60,45,25,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); speck(x, w, h, 6, '#6a5434', 30, 33, 0.05, 0.12); }
  });
  const shitamiMat = () => tmat('shitami', 256, 512, (x, w, h) => {     // 下見板(겹쳐 댄 바깥 널)
    x.fillStyle = '#5e4630'; x.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) { x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, y, w, 3); x.fillStyle = 'rgba(255,230,190,.07)'; x.fillRect(0, y + 3, w, 6); }
    for (let xx = 0; xx < w; xx += 64) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(xx, 0, 5, h); }   // 押縁
    speck(x, w, h, 200, '#2a1e14', 2, 41, 0.1, 0.3);
  });
  const plasterMat = () => tmat('plaster', 256, 256, (x, w, h) => { x.fillStyle = '#e3dccb'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#b8ad96', 1.5, 51, 0.05, 0.2); });

  // ======================================================================
  // 0. 일본 집의 공통 구조: 다다미, 벽, 천장, 襖·障子·硝子戸, 押入れ, 床の間, 床脇, 전등, 縁側
  // ======================================================================
  const tatamiTex = () => tex('tatami', 256, 128, (x, w, h) => {
    x.fillStyle = '#c2ae78'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 3) { x.fillStyle = i % 6 ? 'rgba(90,80,40,.13)' : 'rgba(255,250,220,.1)'; x.fillRect(i, 0, 1.5, h); }   // い草(짧은 변 방향)
    x.fillStyle = 'rgba(110,90,40,.1)'; [0.3, 0.7].forEach((f) => x.fillRect(0, h * f, w, 1.2));                                       // 経糸
    speck(x, w, h, 40, '#6a5a30', 2, 4, 0.05, 0.15);
  });
  function tatamiFloor(cells) {     // cells: [cx, cz, 'h'(가로 1.76) | 'v'(세로 1.76) | 'q'(半畳)]
    const g = new THREE.Group(), tx = tatamiTex(), th = 0.055;
    cells.forEach(([cx, cz, k]) => {
      const v = k === 'v', q = k === 'q', w = v || q ? 0.88 : 1.76, d = v ? 1.76 : 0.88;
      g.add(B(w - 0.004, th, d - 0.004, K.tatami, cx, th / 2, cz, { t: 0.002, edges: false }));
      g.add(F(q ? 0.87 : 1.75, 0.87, tx, cx, th + 0.0006, cz, v ? { rz: HP } : {}));
      if (v) [-1, 1].forEach((s) => g.add(B(0.03, th + 0.002, d - 0.004, K.heri, cx + s * 0.425, th / 2 + 0.001, cz, { t: 0.001, edges: false })));
      else [-1, 1].forEach((s) => g.add(B(w - 0.004, th + 0.002, 0.03, K.heri, cx, th / 2 + 0.001, cz + s * 0.425, { t: 0.001, edges: false })));
    });
    return g;
  }
  R('tatami-8', {
    name: '다다미 8장 방', room: '2 奥座敷 / 9 판사 서재', kind: 'floor', size: [3.52, 0.057, 3.52],
    desc: '江戸間 다다미(1.76×0.88×0.055m) 8장을 네 귀가 한 점에 모이지 않게 깐 八畳, 검은 무명 畳縁. 오래 써서 누렇게 바랬다. 원작에 다다미 수는 없음(노트 2-1 추정 8~10畳) — 고증 추정. 상태 없음.',
    build: () => tatamiFloor([[-0.88, -1.32, 'h'], [0.88, -1.32, 'h'], [-1.32, 0, 'v'], [0, -0.44, 'h'], [0, 0.44, 'h'], [1.32, 0, 'v'], [-0.88, 1.32, 'h'], [0.88, 1.32, 'h']]),
  });
  R('tatami-6', {
    name: '다다미 6장 방', room: '2 茶の間 / 4 斎藤의 방 / 9 次の間', kind: 'floor', size: [3.52, 0.057, 2.64],
    desc: '六畳(3.52×2.64m). 가로 2間 방향이 x. 茶の間·次の間처럼 세로로 긴 방은 90° 돌려 놓는다. 고증 추정. 상태 없음.',
    build: () => tatamiFloor([[-0.88, -0.88, 'h'], [0.88, -0.88, 'h'], [-1.32, 0.44, 'v'], [0, 0, 'h'], [1.32, 0.44, 'v'], [0, 0.88, 'h']]),
  });
  R('tatami-4han', {
    name: '다다미 4장 반 방', room: '7 蕗屋의 하숙', kind: 'floor', size: [2.64, 0.057, 2.64],
    desc: '하숙 학생의 四畳半(2.64m 사방): 半畳 하나를 가운데 두고 네 장이 돌아가며 깔린다. 가장 바랬고 가장자리가 해졌다. 고증 추정. 상태 없음.',
    build: () => tatamiFloor([[-0.44, -0.88, 'h'], [0.88, -0.44, 'v'], [0.44, 0.88, 'h'], [-0.88, 0.44, 'v'], [0, 0, 'q']]),
  });

  // 벽 한 칸: 반쪽 기둥 둘(이웃 칸과 합쳐 10.5cm 柱 하나), 모래벽, 長押, 回り縁, 畳寄せ. o.outer 면 바깥 下見板 벽.
  function kabeUnit(o = {}) {
    const W = o.w || 1.82, H = o.h || (o.outer ? 3.1 : 2.6), g = new THREE.Group(), hp = 0.0525;
    if (o.outer) {
      add(g, B(W, 0.45, 0.16, 0xffffff, 0, 0.225, 0.08, { mat: tmat('conc-base', 128, 64, (x, w, h) => { x.fillStyle = '#8f8b83'; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#55524c', 1.5, 61); }), t: 0.004 }));
      add(g, B(W, 0.06, 0.12, K.sugiD, 0, 0.48, 0.07), B(W, H - 0.51, 0.08, 0xffffff, 0, 0.51 + (H - 0.51) / 2, 0.04, { mat: shitamiMat(), t: 0.004, edges: false }));
      add(g, B(W, 0.12, 0.12, K.sugiD, 0, H - 0.06, 0.06, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(hp, H - 0.45, 0.1, K.sugiD, s * (W / 2 - hp / 2), 0.45 + (H - 0.45) / 2, 0.05, { t: 0.003, edges: false })));
      return g;
    }
    add(g, B(W - 2 * hp, H, 0.06, 0xffffff, 0, H / 2, 0.03, { mat: sunaMat(o.old), t: 0.003, edges: false }));
    [-1, 1].forEach((s) => g.add(B(hp, H, 0.105, K.hashira, s * (W / 2 - hp / 2), H / 2, 0.0525, { t: 0.003, edges: false })));
    add(g, B(W - 2 * hp, 0.09, 0.035, K.hashira, 0, 1.905, 0.0775, { t: 0.003 }), B(W, 0.045, 0.035, K.hashira, 0, H - 0.0225, 0.0775, { t: 0.003 }));
    g.add(B(W - 2 * hp, 0.055, 0.03, K.sugiD, 0, 0.0275, 0.075, { t: 0.002, edges: false }));
    return g;
  }
  R('kabe', {
    name: '모래벽 한 칸(1.82m)', room: '1·2·3·4·7·9 일본 방 공통', kind: 'wall', size: [1.82, 2.6, 0.105],
    desc: '聚楽 모래벽(真壁): 양 끝에 반쪽 기둥(이웃 칸과 합쳐 10.5cm 柱), 높이 1.86~1.95m의 長押, 천장 回り縁, 바닥 畳寄せ. 고증 추정. 상태: o.w 폭(기본 1.82, 半間은 0.91), o.h 천장 높이(기본 2.6), o.old 바래고 얼룩진 벽(하숙), o.outer 이면 바깥벽(콘크리트 기초 0.45m + 土台 + 下見板, 높이 3.1m).',
    build: (o = {}) => kabeUnit(o),
  });
  const saoTex = () => grainTex('sugi-masa', '#c8a77c', '#8a6a48', { n: 40, wave: 1 });
  R('tenjo', {
    name: '살대 천장 한 칸(1.82m 사방)', room: '일본 방 공통', kind: 'floor', size: [1.82, 0.05, 1.82],
    desc: '삼나무 柾目 천장판을 竿縁(@455mm) 위에 겹쳐 깐 천장 한 칸. 밑면 y=0 = 竿縁 밑, 천장 높이 H면 H−0.05에 단다. 고증 추정. 상태: o.dark 이면 그을린 판(하숙).',
    build: (o = {}) => {
      const g = new THREE.Group(), tx = saoTex(), c = o.dark ? 0x9c7e58 : K.sugiL;
      for (let i = 0; i < 6; i++) {
        const x = -0.91 + 0.3033 * (i + 0.5);
        add(g, B(0.31, 0.009, 1.82, c, x, 0.045, 0, { t: 0.002, edges: false }), F(0.3, 1.8, tx, x, 0.0404, 0, { rx: HP }));
      }
      [-0.68, -0.23, 0.23, 0.68].forEach((z) => g.add(B(1.82, 0.034, 0.03, 0x9c7a52, 0, 0.023, z, { t: 0.002 })));
      return g;
    },
  });

  // ---- 引違い 두 짝(襖·障子·硝子戸·格子戸) ----
  const fusumaMat = (pat) => tmat('fusuma-' + (pat || 'a'), 256, 512, (x, w, h) => {
    x.fillStyle = '#e4d9bf'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 260, '#c9b994', 1.2, 71, 0.08, 0.25);
    if (pat === 'b') {        // 무지에 霞 한 줄
      x.fillStyle = 'rgba(180,160,120,.18)'; x.beginPath(); x.ellipse(w * 0.5, h * 0.3, w * 0.6, 20, 0, 0, 7); x.fill();
    } else {                  // 雲母摺り 七宝(엷게)
      x.strokeStyle = 'rgba(200,190,160,.5)'; x.lineWidth = 2;
      for (let yy = 0; yy < h + 40; yy += 40) for (let xx = 0; xx < w + 40; xx += 40) { x.beginPath(); x.arc(xx + ((yy / 40) % 2) * 20, yy, 20, 0, 7); x.stroke(); }
    }
    const g = x.createLinearGradient(0, h * 0.7, 0, h); g.addColorStop(0, 'rgba(90,70,40,0)'); g.addColorStop(1, 'rgba(90,70,40,.16)'); x.fillStyle = g; x.fillRect(0, 0, w, h);   // 아래쪽 손때
  });
  const shojiMat = (lit) => tmat(lit ? 'shoji-lit' : 'shoji', 256, 512, (x, w, h) => {
    x.fillStyle = '#eee8d8'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 80, '#cfc3a6', 1, 72, 0.05, 0.2);
    // Paper stays opaque. Give daylight a soft winter gradient and a
    // feathered shadow from the eaves, without hiding the patched panel.
    const sky=x.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#50443479');sky.addColorStop(.19,'#83899248');
    sky.addColorStop(.43,'#f8e7bb15');sky.addColorStop(.77,'#56607345');sky.addColorStop(1,'#4a3c3579');
    x.fillStyle=sky;x.fillRect(0,0,w,h);
    const rr=rng(112);x.strokeStyle='#604a3730';x.lineWidth=.7;
    for(let j=0;j<700;j++){
      const u=rr()*w,v=rr()*h;
      x.beginPath();x.moveTo(u,v);x.lineTo(u+1+rr()*7,v+rr()*3-1.5);x.stroke();
    }
    x.fillStyle = '#a88a5e';
    for (let i = 1; i < 4; i++) x.fillRect(i * w / 4 - 3, 0, 6, h);       // 組子 세로 3
    for (let i = 1; i < 8; i++) x.fillRect(0, i * h / 8 - 3, w, 6);       // 가로 7
    x.fillStyle = 'rgba(140,120,80,.08)'; x.fillRect(w * 0.25, h * 0.375, w * 0.25, h * 0.125);   // 다시 바른 칸
  }, lit ? { emissive: 0x382f22,color:0xe4ded8 } : null);
  const ranmaTex = () => tex('ranma-osa', 512, 128, (x, w, h) => {       // 筬欄間(가는 살이 촘촘한 欄間), 틈은 투명
    x.clearRect(0, 0, w, h); x.fillStyle = '#8d6a46';
    for (let xx = 2; xx < w; xx += 7) x.fillRect(xx, 0, 3, h);
    x.fillRect(0, h * 0.48, w, 6);
  });
  function panel(kind, pw, ph, o) {
    const p = new THREE.Group(), wood = o.wood || K.sugiL;
    if (kind === 'fusuma') {
      const f = 0.018, t = 0.02;
      add(p, B(pw - 2 * f, ph - 2 * f, t * 0.8, 0xffffff, 0, 0, 0, { mat: fusumaMat(o.pat), t: 0.0015, edges: false }),
        B(pw, f, t, K.fuchi, 0, ph / 2 - f / 2, 0, { t: 0.0015 }), B(pw, f, t, K.fuchi, 0, -ph / 2 + f / 2, 0, { t: 0.0015 }),
        B(f, ph - 2 * f, t, K.fuchi, -pw / 2 + f / 2, 0, 0, { t: 0.0015 }), B(f, ph - 2 * f, t, K.fuchi, pw / 2 - f / 2, 0, 0, { t: 0.0015 }));
      p.userData.pull = Cy(0.03, 0.03, t + 0.008, K.brassD, 0, -0.03, 0, { rx: HP, seg: 16, t: 0.0015 });
      return p;
    }
    if (kind === 'shoji') {
      const f = 0.03, t = 0.03, kb = o.koshi ? 0.3 : 0.06;
      add(p, B(f, ph, t, wood, -pw / 2 + f / 2, 0, 0, { t: 0.0015 }), B(f, ph, t, wood, pw / 2 - f / 2, 0, 0, { t: 0.0015 }),
        B(pw - 2 * f, 0.03, t, wood, 0, ph / 2 - 0.015, 0, { t: 0.0015 }), B(pw - 2 * f, kb, t, wood, 0, -ph / 2 + kb / 2, 0, { t: 0.0015 }));
      p.add(B(pw - 2 * f, ph - 0.03 - kb, 0.006, 0xffffff, 0, (0.03 - kb) / -2 + 0, 0, { mat: shojiMat(o.lit), t: 0.001, edges: false }));
      p.children[4].position.y = -ph / 2 + kb + (ph - 0.03 - kb) / 2;
      return p;
    }
    if (kind === 'glass') {
      const f = 0.035, t = 0.032, kb = o.koshi != null ? o.koshi : 0.25;
      add(p, B(f, ph, t, wood, -pw / 2 + f / 2, 0, 0, { t: 0.0015 }), B(f, ph, t, wood, pw / 2 - f / 2, 0, 0, { t: 0.0015 }),
        B(pw - 2 * f, f, t, wood, 0, ph / 2 - f / 2, 0, { t: 0.0015 }), B(pw - 2 * f, kb, t * 0.8, wood, 0, -ph / 2 + kb / 2, 0, { t: 0.0015 }));
      const g0 = -ph / 2 + kb, gh = ph - kb - f;
      p.add(B(pw - 2 * f, gh, 0.004, 0, 0, g0 + gh / 2, 0, { mat: GLASS, ink: false, shadow: false }));
      for (let i = 1; i < 4; i++) p.add(B(pw - 2 * f, 0.018, t * 0.7, wood, 0, g0 + (gh * i) / 4, 0, { t: 0.001 }));
      return p;
    }
    // koushi: 玄関 格子戸
    const f = 0.04, t = 0.038, kb = 0.36;
    add(p, B(f, ph, t, wood, -pw / 2 + f / 2, 0, 0, { t: 0.0015 }), B(f, ph, t, wood, pw / 2 - f / 2, 0, 0, { t: 0.0015 }),
      B(pw - 2 * f, f, t, wood, 0, ph / 2 - f / 2, 0, { t: 0.0015 }), B(pw - 2 * f, kb, 0.02, wood, 0, -ph / 2 + kb / 2, 0, { t: 0.0015 }),
      B(pw - 2 * f, 0.03, t, wood, 0, -ph / 2 + kb + 0.015, 0, { t: 0.0015 }));
    const gy0 = -ph / 2 + kb + 0.03, gh = ph - kb - 0.03 - f;
    p.add(B(pw - 2 * f, gh, 0.004, 0, 0, gy0 + gh / 2, -0.012, { mat: FROST, ink: false, shadow: false }));
    const n = Math.floor((pw - 2 * f) / 0.046);
    for (let i = 0; i < n; i++) p.add(B(0.016, gh, 0.022, wood, -pw / 2 + f + 0.023 + i * ((pw - 2 * f - 0.046) / (n - 1)), gy0 + gh / 2, 0.006, { t: 0.001, edges: false }));
    p.add(B(pw - 2 * f, 0.02, 0.026, wood, 0, gy0 + gh * 0.5, 0.008, { t: 0.001 }));
    return p;
  }
  function slider(kind, o = {}) {
    const W = o.w || 1.82, y0 = o.sill != null ? o.sill : (o.y0 != null ? o.y0 : 0.055), IH = o.ih || (o.sill ? 1.81 - o.sill : 1.76);
    const top = y0 + IH, H = o.h != null ? o.h : 2.6, D = 0.105, g = new THREE.Group(), hp = 0.0525;
    const pt = { fusuma: 0.02, shoji: 0.03, glass: 0.032, koushi: 0.038 }[kind];
    const pw = (W - 2 * hp) / 2 + 0.02, zb = 0.022 + pt / 2, zf = zb + pt + 0.008;
    add(g, B(W - 2 * hp, 0.045, D, K.hashira, 0, y0 - 0.0225, D / 2, { t: 0.003 }), B(W - 2 * hp, 0.045, D, K.hashira, 0, top + 0.0225, D / 2, { t: 0.003 }));
    if (o.rail) g.add(B(W - 2 * hp, 0.006, 0.012, K.iron, 0, y0 + 0.003, zf, { t: 0.001 }));
    if (o.posts !== false) [-1, 1].forEach((s) => g.add(B(hp, H, D, o.postC || K.hashira, s * (W / 2 - hp / 2), H / 2, D / 2, { t: 0.003, edges: false })));
    if (o.sill && o.sill > 0.1) {      // 창 아래 腰壁
      add(g, B(W - 2 * hp, o.sill - 0.045, 0.06, 0xffffff, 0, (o.sill - 0.045) / 2, 0.03, { mat: sunaMat(o.old), t: 0.003, edges: false }), B(W - 2 * hp, 0.055, 0.03, K.sugiD, 0, 0.0275, 0.075, { t: 0.002, edges: false }));
    }
    const wTop = top + 0.045;
    if (H > wTop + 0.02) {
      if (o.ranma) {
        const rh = H - 0.045 - (wTop + 0.09);
        add(g, B(W - 2 * hp, 0.03, 0.05, K.hashira, 0, H - 0.06, D / 2, { t: 0.002 }), aSheet(W - 2 * hp, rh - 0.03, ranmaTex(), 0, wTop + 0.09 + (rh - 0.03) / 2, D / 2));
      } else g.add(B(W - 2 * hp, H - wTop, 0.06, 0xffffff, 0, (H + wTop) / 2, 0.03, { mat: sunaMat(o.old), t: 0.003, edges: false }));
      if (o.nageshi !== false) add(g, B(W - 2 * hp, 0.09, 0.035, K.hashira, 0, wTop + 0.045, D + 0.0175, { t: 0.003 }));
      if (!o.ranma) g.add(B(W - 2 * hp, 0.045, 0.035, K.hashira, 0, H - 0.0225, 0.0775, { t: 0.003 }));
    }
    const f = o.open === true ? 1 : (+o.open || 0);
    const P1 = panel(kind, pw, IH, o), P2 = panel(kind, pw, IH, o);
    P1.position.set(-(W - 2 * hp) / 2 + pw / 2, y0 + IH / 2, zb);
    P2.position.set((W - 2 * hp) / 2 - pw / 2 - f * ((W - 2 * hp) - pw), y0 + IH / 2, zf);
    [[P1, -1], [P2, 1]].forEach(([P, s]) => { if (P.userData.pull) { const pl = P.userData.pull; pl.position.x = s * (pw / 2 - 0.08); P.add(pl); } });
    add(g, P1, P2);
    return g;
  }
  R('fusuma', {
    name: '맹장지 두 짝(한 칸)', room: '1·2·4·7·9 일본 방 공통', kind: 'wall', size: [1.82, 2.6, 0.14],
    desc: '鳥の子 종이(엷은 雲母摺り 七宝)에 검은 칠 테, 놋쇠 引手. 敷居·鴨居·長押, 위는 모래벽 小壁. 원작 2절: 노파가 차를 끓이러 「襖」를 열려고 몸을 굽힌 순간, 蕗屋는 나갈 때 「襖のしまり」를 잊지 않음. 6절: 次の間과 襖로 이어지고 마지막에 열린다. 상태: o.open(true 또는 0~1) 앞 짝이 왼쪽으로 열림, o.ranma 이면 小壁 대신 筬欄間(옆방 불빛이 샌다), o.pat \'b\' 무지 종이, o.h 천장 높이.',
    build: (o = {}) => slider('fusuma', o),
  });
  R('shoji', {
    name: '장지문 두 짝(한 칸)', room: '2 奥座敷 / 4·7 창', kind: 'wall', size: [1.82, 2.6, 0.14],
    desc: '삼나무 框에 美濃紙, 組子 4×8칸, 한 칸은 다시 바른 자국. 奥座敷와 縁側 사이(낮의 부드러운 빛)와 하숙방 창. 고증 추정. 상태: o.open(0~1), o.lit 이면 종이가 밝다(바깥 해), o.koshi 이면 腰板 0.3m, o.sill 창턱 높이(예: 0.75 → 腰高 창, 아래는 모래벽).',
    build: (o = {}) => slider('shoji', o),
  });

  R('oshiire', {
    name: '벽장 한 칸', room: '2 奥座敷 / 4 斎藤의 방', kind: 'wall', size: [1.82, 2.6, 0.91],
    desc: '폭 1間·깊이 半間의 押入れ: 中段 선반 위에 이부자리와 고리짝, 아래에 柳行李와 상자. 들어간 칸을 방 쪽으로 내밀어 만들었다(앞면 z≈0.9가 방 벽선). 원작에 묘사 없음 — 고증 추정. 상태: o.open 이면 앞 襖 한 짝이 열린다, o.h 천장 높이, o.empty 면 속이 빈다(가택수색 뒤).',
    build: (o = {}) => {
      const g = new THREE.Group(), H = o.h || 2.6, D = 0.8, W = 1.82, w = K.sugiL, inH = 1.86;
      add(g, B(W, inH, 0.02, w, 0, inH / 2, 0.01), B(0.02, inH, D, w, -W / 2 + 0.01, inH / 2, D / 2), B(0.02, inH, D, w, W / 2 - 0.01, inH / 2, D / 2),
        B(W - 0.04, 0.02, D, w, 0, 0.045, D / 2), B(W - 0.04, 0.012, D, w, 0, inH - 0.006, D / 2));
      add(g, B(W - 0.04, 0.03, D - 0.02, K.sugiE, 0, 0.8, D / 2 - 0.01), B(W - 0.04, 0.05, 0.03, K.sugiE, 0, 0.79, D - 0.03));
      if (!o.empty) {
        [[0x7a4e3c, 0.875], [0xd8cfbc, 0.995], [0x3a3448, 1.115], [0x8a6a50, 1.22]].forEach(([c, y], i) => g.add(B(0.95, 0.11, 0.66, c, -0.35 + i * 0.015, y, 0.38, { t: 0.004 })));
        add(g, B(0.66, 0.24, 0.44, 0xa88a5a, 0.45, 0.94, 0.3, { t: 0.004 }), B(0.68, 0.05, 0.46, 0x9a7c4c, 0.45, 1.08, 0.3, { t: 0.003 }));
        add(g, B(0.7, 0.3, 0.45, 0xb49a62, -0.42, 0.21, 0.3, { t: 0.004 }), B(0.5, 0.36, 0.4, 0x6e5236, 0.45, 0.24, 0.32, { t: 0.004 }));
      }
      const fr = slider('fusuma', { open: o.open, pat: 'b', h: H }); fr.position.z = D; g.add(fr);
      return at(g, -0.47, 0.83, 0.5);
    },
  });

  function kakejikuTex(kind) {
    return tex('kakejiku-' + kind, 128, 384, (x, w, h) => {
      x.fillStyle = '#4d4636'; x.fillRect(0, 0, w, h); x.fillStyle = '#a8986e'; x.fillRect(10, 36, w - 20, h - 80);
      agePaper(x, w - 36, h - 120, '#e2d8bf', 81, 4); x.save(); x.translate(18, 56); x.fillStyle = '#e2d8bf'; x.fillRect(0, 0, w - 36, h - 130);
      x.strokeStyle = 'rgba(40,36,30,.8)'; x.lineWidth = 2;   // 水墨 산수: 먼 산, 소나무, 정자
      x.beginPath(); x.moveTo(4, 120); x.quadraticCurveTo(30, 40, 50, 90); x.quadraticCurveTo(70, 50, 88, 110); x.stroke();
      x.fillStyle = 'rgba(40,36,30,.3)'; x.beginPath(); x.moveTo(0, 170); x.quadraticCurveTo(46, 130, 92, 180); x.lineTo(92, 250); x.lineTo(0, 250); x.fill();
      x.fillStyle = 'rgba(30,28,24,.7)'; x.fillRect(20, 150, 3, 40); x.beginPath(); x.ellipse(22, 148, 14, 5, 0, 0, 7); x.fill();
      x.restore();
      x.fillStyle = 'rgba(160,50,40,.8)'; x.fillRect(86, 290, 9, 9); x.fillRect(86, 302, 9, 9);
    });
  }
  R('tokonoma', {
    name: '벽감 한 칸', room: '2 奥座敷 / 4 斎藤의 방(踏込床)', kind: 'wall', size: [1.82, 2.6, 0.9],
    desc: '원작 1절 「床の間」: 노파가 「大きな植木鉢」 밑바닥에 돈을 숨긴 자리. 북산 삼나무 床柱(왼쪽), 검은 칠 床框(높이 0.15m), 느티 床板(윗면 y 0.205), 落とし掛け와 小壁, 水墨 산수 족자. 깊이 半間을 방 쪽으로 내밀어 만들었다. 꾸밈은 고증 추정. 상태: o.simple 이면 하숙방용 踏込床(床框 없음, 각진 기둥, 一輪挿し), o.post \'right\' 床柱를 오른쪽에, o.h 천장 높이. userData.itemAt = 床板 윗면 가운데(화분 자리).',
    build: (o = {}) => {
      const g = new THREE.Group(), H = o.h || 2.6, D = 0.85, W = 1.82, simple = !!o.simple, ps = o.post === 'right' ? 1 : -1;
      const top = simple ? 0.075 : 0.205;
      add(g, B(W, H, 0.03, 0xffffff, 0, H / 2, 0.015, { mat: sunaMat(simple), t: 0.003, edges: false }),
        B(0.03, H, D, 0xffffff, -W / 2 + 0.015, H / 2, D / 2, { mat: sunaMat(simple), t: 0.003, edges: false }), B(0.03, H, D, 0xffffff, W / 2 - 0.015, H / 2, D / 2, { mat: sunaMat(simple), t: 0.003, edges: false }));
      add(g, B(W - 0.06, 0.03, D - 0.06, simple ? K.sugiE : K.keyaki, 0, top - 0.015, (D - 0.06) / 2 + 0.03, { t: 0.003 }));
      if (!simple) add(g, B(W - 0.06, top, 0.08, K.urushi, 0, top / 2, D - 0.04, { t: 0.004 }));
      else g.add(B(W - 0.06, top - 0.03, D - 0.06, K.sugiD, 0, (top - 0.03) / 2, (D - 0.06) / 2 + 0.03, { t: 0.003, edges: false }));
      if (simple) g.add(B(0.1, H, 0.1, K.hashira, ps * (W / 2 - 0.08), H / 2, D - 0.05, { t: 0.004 }));
      else g.add(Cy(0.055, 0.06, H, 0xc9a172, ps * (W / 2 - 0.08), H / 2, D - 0.05, { seg: 14 }));
      add(g, B(W - 0.06, 0.06, 0.06, K.sugiD, 0, 1.98, D - 0.03), B(W, H - 2.01, 0.04, 0xffffff, 0, 2.01 + (H - 2.01) / 2, D, { mat: sunaMat(simple), t: 0.003, edges: false }));
      g.add(B(W - 0.06, 0.02, D - 0.03, K.sugiL, 0, H - 0.03, D / 2, { t: 0.002 }));
      if (!simple) {
        add(g, S(0.46, 1.38, kakejikuTex('sansui'), 0.1, 1.13, 0.034), Cy(0.012, 0.012, 0.54, K.urushi, 0.1, 0.43, 0.042, { rz: HP, seg: 8 }), Cy(0.007, 0.007, 0.48, K.sugiD, 0.1, 1.83, 0.036, { rz: HP, seg: 6 }));
        g.add(rod([0.02, 1.83, 0.036], [0.1, 1.9, 0.031], 0.0015, 0x2a2420)); g.add(rod([0.18, 1.83, 0.036], [0.1, 1.9, 0.031], 0.0015, 0x2a2420));
      } else {
        g.add(lathe([[0.025, 0], [0.032, 0.03], [0.028, 0.12], [0.012, 0.18], [0.016, 0.2], [0, 0.2]], 0x6c7d6a, 0.3, top, 0.3, { t: 0.002 }));
        add(g, rod([0.3, top + 0.18, 0.3], [0.27, top + 0.34, 0.31], 0.002, 0x4a6a3a), Ba(0.022, 0xe8d8a8, 0.27, top + 0.35, 0.31), rod([0.3, top + 0.2, 0.3], [0.34, top + 0.3, 0.3], 0.002, 0x4a6a3a), Ba(0.016, 0xd9c08a, 0.34, top + 0.31, 0.3));
      }
      return at(g, 0, top, D / 2);
    },
  });
  R('tokowaki', {
    name: '벽감 옆 칸(엇갈린 선반·붙박이장) 한 칸', room: '2 奥座敷', kind: 'wall', size: [1.82, 2.6, 0.9],
    desc: '床の間 옆 칸: 아래 地袋(작은 襖 두 짝), 가운데 엇갈린 違い棚 두 장(海老束·筆返し), 위 天袋. 아래 선반에 노파의 貸金帳(게임 창작)을 둔다. 고증 추정. 상태: o.open 이면 地袋가 열린다, o.h 천장 높이. userData.itemAt = 아래 선반 위.',
    build: (o = {}) => {
      const g = new THREE.Group(), H = o.h || 2.6, D = 0.85, W = 1.82, sm = sunaMat(false), dp = 0.36;
      add(g, B(W, H, 0.03, 0xffffff, 0, H / 2, 0.015, { mat: sm, t: 0.003, edges: false }),
        B(0.03, H, D, 0xffffff, -W / 2 + 0.015, H / 2, D / 2, { mat: sm, t: 0.003, edges: false }), B(0.03, H, D, 0xffffff, W / 2 - 0.015, H / 2, D / 2, { mat: sm, t: 0.003, edges: false }));
      add(g, B(W - 0.06, 0.025, D - 0.05, K.keyaki, 0, 0.0675, (D - 0.05) / 2 + 0.02));
      const fb = (x0, w0, y0, h0, z0, open) => {      // 작은 襖 두 짝의 상자
        add(g, B(w0, h0, dp, K.sugiL, x0, y0 + h0 / 2, z0 - dp / 2 - 0.02, { t: 0.003 }));
        [-1, 1].forEach((s) => {
          const pw = w0 / 2 + 0.01, px = x0 + s * (w0 / 4) - (s > 0 && open ? w0 / 2 - 0.01 : 0);
          add(g, B(pw, h0 - 0.02, 0.016, K.fuchi, px, y0 + h0 / 2, z0 - 0.008 + (s > 0 ? 0.017 : 0), { t: 0.0015 }), B(pw - 0.03, h0 - 0.05, 0.004, 0xffffff, px, y0 + h0 / 2, z0 + 0.002 + (s > 0 ? 0.017 : 0), { mat: fusumaMat('a'), ink: false }));
        });
      };
      fb(0, W - 0.06, 0.08, 0.34, D - 0.04, !!o.open);
      fb(0, W - 0.06, 1.66, 0.3, D - 0.04, false);
      add(g, B(W - 0.06, 0.02, dp + 0.02, K.keyaki, 0, 1.65, D - 0.04 - dp / 2));
      const sh = (x0, y0) => { add(g, B(0.95, 0.03, 0.34, K.keyaki, x0, y0, 0.2), B(0.02, 0.025, 0.34, K.keyaki, x0 + Math.sign(x0) * 0.465, y0 + 0.027, 0.2, { t: 0.002 })); };
      sh(-0.42, 1.2); sh(0.42, 1.0);
      g.add(B(0.03, 0.17, 0.03, K.keyaki, 0, 1.1, 0.2, { t: 0.002 }));
      add(g, B(0.3, 0.07, 0.22, K.urushi, -0.5, 1.25, 0.2, { t: 0.003 }), B(0.06, 0.004, 0.22, 0x9a7a3a, -0.5, 1.287, 0.2, { ink: false }));
      g.add(lathe([[0.04, 0], [0.05, 0.02], [0.045, 0.05], [0.03, 0.06], [0, 0.06]], 0x6a5a48, 0.55, 1.015, 0.2, { t: 0.002 }));
      g.add(B(W, H - 1.98, 0.04, 0xffffff, 0, 1.98 + (H - 1.98) / 2, D, { mat: sm, t: 0.003, edges: false }));
      g.add(B(W - 0.06, 0.04, 0.05, K.sugiD, 0, 1.96, D - 0.025));
      return at(g, 0.3, 1.02, 0.2);
    },
  });

  // ---- 매다는 전등 ----
  R('denki-kasa', {
    name: '천장 백열전등(코드에 매단)', room: '전 방 공통', kind: 'floor', size: [0.32, 0.62, 0.32],
    desc: '다이쇼의 定額燈: 천장 꽃받침(사기)에서 무명 코드로 늘어뜨린 놋쇠 소켓, 乳白 유리 朝顔形 갓, 끝에 배기 꼭지가 남은 서양배꼴 전구(16燭光 ≈ 20W 상당). 밑면 y=0, 천장 높이 H면 H−0.62에 단다. 고증 추정. 상태: o.lit 이면 전구와 갓이 빛난다(`#ffd9a0`), o.style \'globe\' 면 관청·경찰서용 둥근 乳白 유리구(높이 0.75m, 60W 상당).',
    build: (o = {}) => {
      const g = new THREE.Group(), lit = !!o.lit;
      if (o.style === 'globe') {
        add(g, Ba(0.13, 0, 0, 0.14, 0, { mat: lit ? lmat(0xfff0d0) : T.mat(0xe9e6dc), edges: false }), Cy(0.055, 0.06, 0.05, K.brass, 0, 0.29, 0, { seg: 14 }), Cy(0.03, 0.045, 0.03, K.brass, 0, 0.33, 0, { seg: 14 }));
        add(g, Cy(0.008, 0.008, 0.36, K.brassD, 0, 0.525, 0, { seg: 8 }), Cy(0.06, 0.07, 0.04, K.white, 0, 0.73, 0, { seg: 16 }));
        if (lit) g.add(glowBall(0.04, 0xfff6e0, 0, 0.14, 0));
        g.scale.set(1, 1, 1);
        return g;
      }
      const shade = lathe([[0.16, 0.0], [0.155, 0.012], [0.11, 0.04], [0.06, 0.075], [0.035, 0.1], [0.03, 0.1]], 0, 0, 0.0, 0, { mat: lit ? lmat(0xf6e8c8) : dmat(0xe9e6dc), t: 0.003, seg: 28 });
      add(g, shade, lathe([[0, -0.0], [0.012, 0.004], [0.028, 0.03], [0.03, 0.05], [0.018, 0.075], [0.012, 0.09], [0, 0.09]], 0, 0, 0.0, 0, { mat: lit ? lmat(0xffe9b8) : gmat(0xf2ede0, 0.7), ink: false, seg: 14 }));
      add(g, Cy(0.002, 0.004, 0.01, 0xd8d0b8, 0, 0.002, 0, { ink: false, seg: 6 }));
      add(g, Cy(0.02, 0.022, 0.05, K.brass, 0, 0.12, 0, { seg: 12 }), Cy(0.0035, 0.0035, 0.45, 0x3a3228, 0, 0.37, 0, { seg: 6, t: 0.001 }), Cy(0.045, 0.05, 0.025, K.porcelain, 0, 0.6075, 0, { seg: 16 }));
      if (lit) g.add(glowBall(0.03, 0xfff2c8, 0, 0.04, 0));
      return g;
    },
  });

  R('engawa', {
    name: '툇마루 한 칸과 유리문', room: '3 縁側과 정원', kind: 'floor', size: [1.82, 2.75, 0.93],
    desc: '奥座敷 남쪽의 縁側 1間 구간: 지면 위 0.45m의 삼나무 縁甲板(닳아 윤이 남), 縁框, 束과 束石, 바깥쪽 硝子戸 두 짝(가로 살 셋, 아래 腰板), 鴨居와 小壁, 반쪽 기둥 둘. 지면 y=0 기준, 뒤(z=0)가 방 2의 障子 敷居 선. 縁側의 존재 자체가 원작에 없음(노트 11절) — 고증 추정. 상태: o.open(0~1) 硝子戸가 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.82, FL = 0.45, D = 0.9;
      for (let i = 0; i < 5; i++) g.add(B(W, 0.025, 0.176, K.sugiE, 0, FL - 0.0125, 0.09 + i * 0.178, { t: 0.002, mat: grainMat('engawa', '#a07a52', '#6e5236', { n: 18, wave: 2 }) }));
      add(g, B(W, 0.1, 0.1, K.sugiD, 0, FL - 0.075, D - 0.05), B(W, 0.09, 0.09, K.sugiD, 0, FL - 0.07, 0.05));
      [-0.6, 0.6].forEach((x) => [0.12, D - 0.06].forEach((z) => add(g, B(0.08, FL - 0.18, 0.08, K.sugiD, x, 0.06 + (FL - 0.18) / 2 + 0.02, z, { t: 0.003 }), lump(0.18, 0.1, 0.18, K.stone, x, 0.05, z, 91 + x * 10 + z * 3))));
      const sl = slider('glass', { y0: FL, ih: 1.76, h: 2.75, open: o.open, nageshi: false, wood: K.sugiE, postC: K.sugiD }); sl.position.z = D - 0.105; g.add(sl);
      return g;
    },
  });

  // ======================================================================
  // 1. 屋敷町의 길과 노파 집 玄関 — 二절
  // ======================================================================
  const concMat = () => tmat('conc-hei', 256, 512, (x, w, h) => {
    x.fillStyle = '#8f8b83'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 700, '#5f5b54', 1.3, 101, 0.1, 0.35);
    x.strokeStyle = 'rgba(40,38,34,.25)'; x.lineWidth = 2;
    for (let y = 40; y < h; y += 56) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }   // 거푸집 널 자국
    const r = rng(102);
    for (let i = 0; i < 26; i++) {      // 笠木 밑에서 흘러내린 빗물 얼룩
      const x0 = r() * w, len = 60 + r() * 260, g = x.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, 'rgba(50,48,44,.45)'); g.addColorStop(1, 'rgba(50,48,44,0)'); x.fillStyle = g; x.fillRect(x0, 0, 3 + r() * 8, len);
    }
  });
  R('concrete-hei', {
    name: '부호 저택의 높은 콘크리트 담(2m 구간)', room: '1 屋敷町의 길', kind: 'wall', size: [2.04, 2.72, 0.32],
    desc: '원작 2절: 노파 집 맞은편, 어느 부호 저택의 높은 콘크리트 담이 1町이나 이어져 낮에도 인적이 없다. 높이 2.72m, 두께 0.2m, 2m마다 控え柱, 기초 턱과 笠木, 거푸집 자국과 빗물 얼룩. 담 너머 정원수가 비친다. 치수·꾸밈은 고증 추정. 상태: o.tree=false 면 담 너머 나무를 뺀다. 여러 개를 이어 쓴다.',
    build: (o = {}) => {
      const g = new THREE.Group(), cm = concMat();
      add(g, B(2.0, 0.25, 0.3, K.concD, 0, 0.125, 0.15, { t: 0.005 }), B(2.0, 2.37, 0.2, 0xffffff, 0, 0.25 + 1.185, 0.1, { mat: cm, t: 0.005, edges: false }));
      add(g, B(2.04, 0.1, 0.28, K.conc, 0, 2.67, 0.14, { t: 0.005 }), B(0.3, 2.37, 0.32, 0xffffff, -0.85, 1.435, 0.16, { mat: cm, t: 0.005 }), B(0.34, 0.08, 0.34, K.conc, -0.85, 2.66, 0.17, { t: 0.004 }));
      if (o.tree !== false) [[0.3, 0.06, 0.7], [-0.4, 0.04, 0.5]].forEach(([x0, z0, s], i) => g.add(lump(0.7 * s + 0.3, 0.3, 0.12, K.matsuD, x0, 2.62, z0, 111 + i, { detail: 1, amp: 0.4 })));
      return g;
    },
  });

  R('ikegaki', {
    name: '애기동백 생울타리 한 칸', room: '1 길 / 3 정원', kind: 'floor', size: [1.82, 1.55, 0.55],
    desc: '원작 2절: 노파의 집은 양옆과 「生垣」로 경계한 一軒建ち. 수종은 원문에 없어, 11월에 꽃이 피는 山茶花(분홍)로 정했다(고증 추정). 높이 1.5m로 위를 평평하게 깎았고, 속에 푸른 대나무 立子와 胴縁을 棕櫚縄으로 묶었다. 상태: o.flowers=false 면 꽃을 뺀다(봄·여름).',
    build: (o = {}) => {
      const g = new THREE.Group(), r = rng(121);
      [-0.86, 0.86].forEach((x) => g.add(Cy(0.016, 0.018, 1.45, K.bambooG, x, 0.725, 0, { seg: 8 })));
      [0.35, 0.8, 1.25].forEach((y) => g.add(Cy(0.012, 0.012, 1.8, K.bamboo, 0, y, 0.2, { rz: HP, seg: 8 })));
      for (let i = 0; i < 4; i++) g.add(Cy(0.02, 0.025, 0.35, K.barkD, -0.6 + i * 0.4, 0.175, (r() - 0.5) * 0.2, { seg: 6 }));
      g.add(lump(1.82, 1.18, 0.5, K.hedgeD, 0, 0.32 + 0.59, 0, 122, { detail: 1, amp: 0.16 }));
      for (let i = 0; i < 6; i++) g.add(lump(0.42 + r() * 0.2, 0.36, 0.55, K.hedge, -0.68 + i * 0.27, 0.35 + r() * 0.95, 0, 123 + i, { detail: 1, amp: 0.3 }));
      g.add(B(1.74, 0.06, 0.46, K.hedge, 0, 1.52, 0, { t: 0.004, edges: false }));
      if (o.flowers !== false) for (let i = 0; i < 12; i++) g.add(Ba(0.028, i % 4 ? K.sazan : 0xe9d6d8, -0.8 + r() * 1.6, 0.5 + r() * 0.98, (r() < 0.5 ? -1 : 1) * 0.27, { edges: false }));
      return g;
    },
  });

  R('kido', {
    name: '생울타리의 나무 쪽문', room: '1 屋敷町의 길', kind: 'floor', size: [1.86, 2.02, 0.17],
    desc: '生垣 사이의 간소한 冠木門: 檜 각기둥 둘, 위에 가로지른 冠木, 竪子를 댄 두 짝 板戸와 나무 閂. 왼쪽 기둥에 비바람에 바래 글자를 읽을 수 없는 表札. 원작은 格子戸만 말한다 — 문은 고증 추정. 상태: o.open 이면 두 짝이 안쪽(−z)으로 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), wd = 0x8a7258, wdD = 0x6a5640;
      [-0.82, 0.82].forEach((x) => g.add(B(0.12, 1.95, 0.12, wd, x, 0.975, 0, { t: 0.005 })));
      add(g, B(1.86, 0.11, 0.13, wd, 0, 1.965, 0, { t: 0.005 }), B(1.52, 0.06, 0.06, wdD, 0, 1.7, 0, { t: 0.003 }));
      const leaf = (s) => {
        const L = new THREE.Group(), lw = 0.75;
        add(L, B(lw, 0.05, 0.035, wdD, s * lw / 2, 1.42, 0), B(lw, 0.05, 0.035, wdD, s * lw / 2, 0.12, 0), B(lw, 0.05, 0.035, wdD, s * lw / 2, 0.78, 0));
        for (let i = 0; i < 9; i++) L.add(B(0.05, 1.36, 0.02, wd, s * (0.04 + i * 0.084), 0.77, 0.018, { t: 0.0015, edges: false }));
        L.position.set(-s * 0.76, 0, 0); L.rotation.y = o.open ? s * 1.2 : 0;
        return L;
      };
      add(g, leaf(1), leaf(-1));
      if (!o.open) g.add(B(0.4, 0.05, 0.04, wdD, 0, 0.9, -0.04, { t: 0.002 }));
      const plate = tex('hyosatsu', 64, 192, (x, w, h) => { x.fillStyle = '#9b8a6c'; x.fillRect(0, 0, w, h); speck(x, w, h, 80, '#5a4a36', 2, 125, 0.1, 0.35); scribbleV(x, w / 2, 20, h - 50, 126, 'rgba(40,32,22,.25)', 3); });
      add(g, B(0.08, 0.26, 0.015, 0x9b8a6c, -0.82, 1.45, 0.068, { t: 0.0015 }), S(0.07, 0.24, plate, -0.82, 1.45, 0.0761));
      return g;
    },
  });

  R('denchu', {
    name: '나무 전봇대와 가로등', room: '1 길 / 5 神社 石垣길', kind: 'floor', size: [1.4, 8.0, 1.05],
    desc: '다이쇼 도쿄의 크레오소트 칠 삼나무 전봇대(높이 8m): 腕木 둘에 흰 사기 애자 여덟, 발판 못, 법랑 번호판 「電燈 第四七號」(게임 설정), 4.5m 높이에 굽은 쇠 팔과 법랑 갓 가로등. 원작에 없음 — 고증 추정. 상태: o.lit 이면 가로등이 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), pole = 0x3a2c22;
      g.add(Cy(0.1, 0.13, 8.0, pole, 0, 4.0, 0, { seg: 12 }));
      [7.45, 6.95].forEach((y, k) => {
        add(g, B(1.4, 0.09, 0.09, 0x4a3a2c, 0, y, 0.12), rod([-0.5, y - 0.04, 0.12], [0, y - 0.45, 0.1], 0.012, K.iron), rod([0.5, y - 0.04, 0.12], [0, y - 0.45, 0.1], 0.012, K.iron));
        [-0.62, -0.25, 0.25, 0.62].forEach((x) => add(g, Cy(0.006, 0.006, 0.08, K.iron, x, y + 0.08, 0.12, { seg: 6 }), lathe([[0.035, 0], [0.04, 0.02], [0.03, 0.04], [0.036, 0.06], [0.02, 0.08], [0, 0.08]], K.porcelain, x, y + 0.1, 0.12, { seg: 12, t: 0.002 })));
      });
      for (let i = 0; i < 9; i++) g.add(Cy(0.008, 0.008, 0.2, K.iron, (i % 2 ? 1 : -1) * 0.18, 2.1 + i * 0.5, 0, { rz: HP, seg: 6 }));
      const plt = tex('denchu-plate', 96, 160, (x, w, h) => { x.fillStyle = '#e8e4d8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2f4a78'; x.lineWidth = 5; x.strokeRect(5, 5, w - 10, h - 10); vwrite(x, ['전등', '제47호'], { right: 64, top: 18, size: 22, step: 32, color: '#2f4a78', font: FG, weight: 'bold' }); });
      add(g, B(0.12, 0.2, 0.006, 0xe8e4d8, 0, 1.8, 0.128, { t: 0.0015 }), S(0.11, 0.19, plt, 0, 1.8, 0.1312));
      add(g, tube([[0, 4.6, 0.1], [0, 4.75, 0.4], [0, 4.62, 0.72]], 0.016, K.iron, { ts: 16 }));
      add(g, lathe([[0.2, 0], [0.18, 0.02], [0.09, 0.09], [0.03, 0.12], [0, 0.12]], 0, 0, 4.42, 0.72, { mat: dmat(0x3e5a4a), t: 0.003, seg: 20 }), Cy(0.02, 0.022, 0.05, K.brass, 0, 4.55, 0.72, { seg: 10 }));
      g.add(o.lit ? glowBall(0.035, 0xfff0c8, 0, 4.42, 0.72) : Ba(0.03, 0xe8e2d0, 0, 4.43, 0.72, { ink: false }));
      return g;
    },
  });

  R('koushido', {
    name: '현관 격자문(방울과 쇠바퀴)', room: '1 노파 집 玄関', kind: 'wall', size: [1.82, 2.4, 0.15],
    desc: '원작 2절: 보통으로 열면 「馬鹿にひどい金属性の音」이 나는 格子戸 — 蕗屋는 ソロリソロリ 소리 없이 여닫았다. 소리의 원인은 원문에 없어, 쇠 레일 위의 戸車와 문짝 위 鴨居에 매단 놋쇠 방울(鈴)로 정했다(고증 추정). 가는 格子 뒤에 간유리, 아래 腰板. 앞면(+z)이 土間 쪽(방울이 안쪽). 상태: o.open(0~1) 오른쪽 짝이 왼쪽으로 열림, o.ring 이면 방울이 흔들린 자세.',
    build: (o = {}) => {
      const g = slider('koushi', { y0: 0.05, ih: 1.76, h: 2.4, rail: true, open: o.open, wood: 0x8a6a48, postC: K.sugiD, nageshi: false });
      const kids = g.children, P1 = kids[kids.length - 2], P2 = kids[kids.length - 1], pw = (1.82 - 0.105) / 2 + 0.02;
      [P1, P2].forEach((P) => [-1, 1].forEach((s) => P.add(Cy(0.014, 0.014, 0.008, K.iron, s * (pw / 2 - 0.09), -0.88 - 0.005, 0, { rx: HP, seg: 10, t: 0.001 }))));
      const bell = new THREE.Group(), sw = o.ring ? 0.5 : 0;
      add(bell, rod([0, 0, 0], [0, -0.07, 0], 0.0015, K.iron), Ba(0.02, K.brass, 0, -0.088, 0), B(0.03, 0.003, 0.004, 0x2a2018, 0, -0.096, 0.017, { ink: false }), torus(0.006, 0.0015, K.brass, 0, -0.066, 0, { ts: 10 }));
      bell.position.set(0.05, 1.81, 0.13); bell.rotation.z = sw; g.add(bell);
      g.add(B(0.05, 0.02, 0.03, K.iron, 0.05, 1.815, 0.12, { t: 0.001 }));
      return g;
    },
  });

  const domaMat = () => tmat('doma', 256, 256, (x, w, h) => {
    x.fillStyle = '#a39b8e'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#7c7568', 1, 131, 0.1, 0.3);
    x.strokeStyle = 'rgba(255,255,255,.08)'; x.lineWidth = 6; const r = rng(132);
    for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(r() * w, r() * h, 30 + r() * 40, r() * 6, r() * 6 + 1.4); x.stroke(); }   // 흙손 자국
  });
  function geta(c = 0xc9a880, strap = 0x2a2a3a, sz = 1) {
    const p = new THREE.Group(), L = 0.22 * sz, Wd = 0.09 * sz;
    add(p, B(Wd, 0.018, L, c, 0, 0.046, 0, { t: 0.0015 }), B(Wd * 0.9, 0.035, 0.022, c, 0, 0.0185, L * 0.28, { t: 0.0015 }), B(Wd * 0.9, 0.035, 0.022, c, 0, 0.0185, -L * 0.28, { t: 0.0015 }));
    add(p, tube([[-Wd * 0.38, 0.056, -L * 0.15], [0, 0.075, L * 0.3], [Wd * 0.38, 0.056, -L * 0.15]], 0.004, strap, { ts: 10 }));
    return p;
  }
  R('genkan', {
    name: '현관 봉당·디딤마루·마루 귀틀', room: '1 노파 집 玄関', kind: 'floor', size: [1.82, 0.45, 1.8],
    desc: '원작 2절: 玄関の土間은 단단한 「漆喰」(발자국이 남지 않음), 蕗屋는 여기서 아주 낮은 목소리로 案内を乞い, 나올 때 구두끈을 맸다. 1間 폭의 漆喰 叩き 土間(깊이 1.35m), 느티 式台, 높이 0.45m의 느티 上がり框, 玄関の間 마루. 土間에 노파의 下駄 한 켤레. 앞(+z)이 土間, 뒤가 마루. 치수는 고증 추정. 상태: o.geta=false 면 下駄를 뺀다, o.shoes 이면 손님 구두 한 켤레(사건 당일 회상).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(1.82, 0.03, 1.35, 0xffffff, 0, 0.015, 0.225, { mat: domaMat(), t: 0.003, edges: false }));
      add(g, B(1.82, 0.15, 0.12, K.keyaki, 0, 0.375, -0.51, { t: 0.004 }), B(1.82, 0.3, 0.02, K.sugiD, 0, 0.15, -0.46, { t: 0.003 }));
      add(g, B(1.82, 0.03, 0.39, 0xffffff, 0, 0.435, -0.705, { mat: grainMat('genkan-ita', '#8a6a48', '#5e4630', { n: 20, seams: 3 }), t: 0.003 }), B(1.82, 0.42, 0.02, K.sugiD, 0, 0.21, -0.89, { t: 0.002, edges: false }));
      add(g, B(1.5, 0.05, 0.3, K.keyaki, 0, 0.215, -0.3, { t: 0.003 }), B(1.4, 0.16, 0.2, K.keyakiD, 0, 0.11, -0.32, { t: 0.003 }));
      if (o.geta !== false) { const a = geta(), b = geta(); a.position.set(0.25, 0.03, 0.35); b.position.set(0.36, 0.03, 0.37); a.rotation.y = b.rotation.y = PI + 0.08; add(g, a, b); }
      if (o.shoes) [-0.08, 0.06].forEach((x) => add(g, B(0.1, 0.07, 0.27, 0x1e1a18, -0.4 + x, 0.065, 0.1, { t: 0.002 }), B(0.1, 0.02, 0.27, 0x2a2420, -0.4 + x, 0.04, 0.1, { t: 0.001 })));
      return g;
    },
  });

  R('getabako', {
    name: '신발장', room: '1 노파 집 玄関', kind: 'floor', size: [0.9, 0.97, 0.36],
    desc: '土間 옆의 삼나무 下駄箱: 위아래 판과 받침, 桟을 댄 板戸 두 짝, 안에 선반 셋(노파의 下駄·草履, 女中의 下駄), 위에 一輪挿し. 고증 추정. 상태: o.open 이면 왼쪽 문이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0xa07a52;
      add(g, B(0.86, 0.06, 0.34, K.sugiD, 0, 0.03, 0), B(0.86, 0.86, 0.02, w, 0, 0.49, -0.16), B(0.02, 0.86, 0.34, w, -0.42, 0.49, 0), B(0.02, 0.86, 0.34, w, 0.42, 0.49, 0), B(0.9, 0.03, 0.36, K.sugiD, 0, 0.935, 0));
      [0.3, 0.58].forEach((y) => g.add(B(0.82, 0.015, 0.3, w, 0, y, 0)));
      [-1, 1].forEach((s) => {
        const D = new THREE.Group();
        add(D, B(0.41, 0.84, 0.018, w, s * 0.205, 0, 0, { t: 0.002 }));
        [-0.3, 0, 0.3].forEach((y) => D.add(B(0.38, 0.025, 0.01, K.sugiD, s * 0.205, y, 0.013, { t: 0.001 })));
        D.add(B(0.02, 0.07, 0.015, K.iron, s * 0.37, 0, 0.018, { t: 0.001 }));
        D.position.set(-s * 0.41, 0.49, 0.17); if (o.open && s > 0) D.rotation.y = -1.6;
        g.add(D);
      });
      const a = geta(), b = geta(0xb89870, 0x6a2a2a); a.position.set(-0.22, 0.31, 0); b.position.set(-0.1, 0.31, 0); add(g, a, b);
      g.add(lathe([[0.025, 0], [0.03, 0.04], [0.02, 0.12], [0.012, 0.16], [0, 0.16]], 0x5a4a6a, 0.25, 0.95, 0, { t: 0.002 }));
      return g;
    },
  });

  // ======================================================================
  // 2. 奥座敷(현장)과 茶の間 — 一·二·六절
  // ======================================================================
  // 소나무(분재와 정원수 공용): 줄기 S자, 가지마다 납작한 잎뭉치(맨 위는 둥근 머리)
  function pineTree(Hh, Sp, seed, o = {}) {
    const g = new THREE.Group(), r = rng(seed), r0 = o.r0 || Hh * 0.045;
    const fol = o.fol || K.matsu, folD = o.folD || K.matsuD, bark = o.bark || K.bark;
    const P = [[0, 0, 0], [Sp * 0.14, Hh * 0.22, Sp * 0.03], [-Sp * 0.1, Hh * 0.48, -Sp * 0.04], [Sp * 0.07, Hh * 0.72, Sp * 0.02], [0, Hh * 0.9, 0]];
    const tAt = (y) => { for (let i = 1; i < P.length; i++) if (y <= P[i][1]) { const f = (y - P[i - 1][1]) / (P[i][1] - P[i - 1][1]); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, y, P[i - 1][2] + (P[i][2] - P[i - 1][2]) * f]; } return P[P.length - 1]; };
    g.add(tube(P, r0, bark, { rs: 8, ts: 24 }));
    g.add(tube(P.slice(0, 3), r0 * 1.35, o.barkD || K.barkD, { rs: 8, ts: 14 }));
    const lv = o.levels || 4;
    for (let i = 0; i < lv; i++) {
      const f = (i + 0.5) / lv, y = Hh * (0.34 + 0.5 * f), side = i % 2 ? 1 : -1, len = Sp * (0.5 - 0.22 * f) * (0.85 + r() * 0.3);
      const a = tAt(y), e = [a[0] + side * len, y - Hh * 0.03, a[2] + (r() - 0.5) * Sp * 0.35];
      g.add(tube([a, [a[0] + side * len * 0.5, y + Hh * 0.02, (a[2] + e[2]) / 2], e], r0 * 0.45, bark, { rs: 6, ts: 10 }));
      const pw = len * 1.05, ph = Hh * (o.round ? 0.14 : 0.08), pd = len * 0.8;
      add(g, lump(pw, ph, pd, folD, e[0] - side * pw * 0.15, e[1], e[2], seed * 13 + i, { detail: 1, amp: 0.3 }), lump(pw * 0.8, ph * 0.7, pd * 0.75, fol, e[0] - side * pw * 0.15, e[1] + ph * 0.45, e[2], seed * 17 + i, { detail: 1, amp: 0.3 }));
      if (i < lv - 1) { const b2 = [a[0] - side * len * 0.45, y + Hh * 0.05, a[2] - (r() - 0.5) * Sp * 0.2]; g.add(lump(pw * 0.55, ph * 0.9, pd * 0.6, fol, b2[0], b2[1], b2[2], seed * 19 + i, { detail: 1, amp: 0.3 })); }
    }
    add(g, lump(Sp * 0.36, Hh * 0.13, Sp * 0.3, folD, P[4][0], Hh * 0.92, P[4][2], seed * 23, { detail: 1, amp: 0.3 }), lump(Sp * 0.26, Hh * 0.09, Sp * 0.22, fol, P[4][0], Hh * 0.98, P[4][2], seed * 29, { detail: 1, amp: 0.3 }));
    return g;
  }
  const setoMat = () => tmat('sometsuke', 512, 256, (x, w, h) => {     // 瀬戸 染付: 몸통에 唐草, 위아래 띠
    x.fillStyle = '#e8e4d8'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2f4a78'; x.fillRect(0, h * 0.5, w, 5); x.fillRect(0, h * 0.86, w, 4); x.fillRect(0, h * 0.13, w, 8);
    x.strokeStyle = '#2f4a78'; x.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const cx = i * w / 8 + 32;
      x.beginPath(); x.moveTo(cx - 32, h * 0.68); x.bezierCurveTo(cx - 16, h * 0.55, cx + 16, h * 0.82, cx + 32, h * 0.68); x.stroke();
      x.beginPath(); x.arc(cx - 8, h * 0.62, 7, 0, 5.5); x.stroke(); x.beginPath(); x.arc(cx + 12, h * 0.75, 6, 2, 7.5); x.stroke();
      x.fillStyle = 'rgba(47,74,120,.7)'; x.beginPath(); x.ellipse(cx + 2, h * 0.66, 5, 2.5, 0.6, 0, 7); x.fill();
    }
    speck(x, w, h, 40, '#8a8270', 1.5, 141, 0.05, 0.2);
  });
  function potShell(g, rimR, H) {      // 두꺼운 벽의 화분(속이 빈 몸통)
    g.add(lathe([[rimR * 0.62, 0], [rimR * 0.66, H * 0.07], [rimR * 0.88, H * 0.4], [rimR * 0.98, H * 0.8], [rimR, H * 0.97], [rimR * 0.9, H], [rimR * 0.84, H * 0.75], [rimR * 0.6, H * 0.28], [0, H * 0.28]], 0, 0, 0, 0, { mat: setoMat(), t: 0.003, seg: 32 }));
  }
  R('uekibachi', {
    name: '벽감의 큰 화분과 소나무', room: '2 奥座敷', kind: 'floor', size: [0.74, 0.95, 0.46],
    desc: '원작 1절: 「床の間」의 「大きな植木鉢」, 반년 전엔 紅葉, 사건 무렵엔 松으로 바꿔 심음. 2절: 蕗屋가 소나무 밑동을 잡고 흙째 쑥 뽑자 밑바닥에 油紙 꾸러미. 재질은 원문에 없음(연상 예시 「瀬戸物」「土」) → 瀬戸 染付 화분(지름 0.46m, 높이 0.32m)과 盆栽 黒松(높이 0.65m)으로 정함(고증 추정). 床の間 床板(y 0.205) 위에 놓는다. 상태: o.pulled 이면 소나무를 뿌리흙째 뽑아 옆에 눕히고 밑바닥이 보인다, o.cash(\'half\' 기본 / \'full\' / \'empty\' / false) 밑바닥 油紙의 상태, o.momiji 이면 소나무 대신 紅葉(\'spring\' 푸른 잎 = 반년 전, true 붉은 잎).',
    build: (o = {}) => {
      const g = new THREE.Group(), rimR = 0.23, H = 0.32;
      potShell(g, rimR, H);
      const tree = o.momiji ? pineTree(0.6, 0.55, 37, { fol: o.momiji === 'spring' ? 0x6a8a3a : 0xa8452c, folD: o.momiji === 'spring' ? 0x4f6e2e : 0x7e3424, bark: 0x6a5a4a, barkD: 0x4e4236, round: true, r0: 0.02, levels: 5 })
        : pineTree(0.65, 0.62, 31, { r0: 0.026 });
      const ball = lump(0.3, 0.16, 0.3, K.soil, 0, -0.07, 0, 143, { detail: 1, amp: 0.2 });
      const T0 = grp(tree, ball);
      if (o.pulled) {
        T0.position.set(0.42, 0.12, 0.05); T0.rotation.z = -1.25;
        add(g, Cy(rimR * 0.82, rimR * 0.62, 0.012, K.soil, 0, H * 0.3, 0, { seg: 24, ink: false }));
        const cs = o.cash === undefined ? 'half' : o.cash;
        if (cs) { const p = aburagamiBundle(cs); p.scale.set(0.9, 1, 0.9); p.position.set(0, H * 0.3 + 0.006, 0); p.rotation.y = 0.3; g.add(p); }
      } else {
        T0.position.set(0, H * 0.88, 0);
        add(g, Cy(rimR * 0.88, rimR * 0.88, 0.014, K.soil, 0, H * 0.88, 0, { seg: 28, ink: false }));
        [[0.08, 0.06], [-0.1, -0.05], [0.02, -0.12]].forEach(([x, z], i) => g.add(lump(0.09, 0.025, 0.08, K.moss, x, H * 0.9, z, 147 + i, { detail: 1 })));
      }
      g.add(T0);
      return centerXZ(at(g, 0, H, 0));
    },
  });

  // 油紙 꾸러미: 지폐 묶음을 기름 먹인 종이로 싸고 麻紐를 십자로 걸었다
  const aburaMat = () => tmat('aburagami', 256, 256, (x, w, h) => {
    x.fillStyle = '#b98f4b'; x.fillRect(0, 0, w, h);
    const r = rng(151);
    for (let i = 0; i < 14; i++) { x.strokeStyle = `rgba(${r() < 0.5 ? '90,60,20' : '240,210,150'},${0.25 + r() * 0.2})`; x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(r() * w, r() * h); x.lineTo(r() * w, r() * h); x.stroke(); }   // 접힌 주름
    speck(x, w, h, 60, '#7a5a28', 4, 152, 0.06, 0.2);
    x.fillStyle = 'rgba(255,230,170,.18)'; x.fillRect(w * 0.3, 0, w * 0.18, h);   // 기름 번들거림
  });
  function billTex(kind) {
    const hy = kind !== 'juu', W = hy ? 400 : 330, H = hy ? 240 : 200, ink = hy ? '#4f5e48' : '#6a5038';
    return tex('bill-' + (hy ? 'hyaku' : 'juu'), W, H, (x, w, h) => {
      agePaper(x, w, h, '#e6e0c8', hy ? 161 : 162, 5);
      x.strokeStyle = ink; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); x.lineWidth = 1.5; x.strokeRect(14, 14, w - 28, h - 28);
      x.fillStyle = ink; for (let i = 0; i < (w + h) * 2 / 10; i++) { const p = i * 10; const [px, py] = p < w ? [p, 10] : p < w + h ? [w - 10, p - w] : p < 2 * w + h ? [2 * w + h - p, h - 10] : [10, 2 * w + 2 * h - p]; x.beginPath(); x.arc(px, py, 2.4, 0, 7); x.fill(); }
      x.globalAlpha = 0.25; x.beginPath(); x.ellipse(w * 0.24, h * 0.5, w * 0.12, h * 0.3, 0, 0, 7); x.fill(); x.globalAlpha = 0.55;   // 초상 자리(실루엣)
      x.beginPath(); x.arc(w * 0.24, h * 0.42, h * 0.1, 0, 7); x.fill(); x.beginPath(); x.ellipse(w * 0.24, h * 0.7, h * 0.16, h * 0.12, 0, PI, 0); x.fill(); x.globalAlpha = 1;
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold ${Math.round(h * 0.1)}px ${FM}`; x.fillText('일본은행 태환권', w * 0.6, h * 0.17);
      x.font = `bold ${Math.round(h * 0.26)}px ${FM}`; x.fillText(hy ? '백엔' : '십엔', w * 0.6, h * 0.48);
      x.font = `${Math.round(h * 0.055)}px ${FM}`; x.fillText(hy ? '이 권과 금화 백 엔을 바꿔 드림' : '이 권과 금화 십 엔을 바꿔 드림', w * 0.6, h * 0.72); x.fillText('일본은행', w * 0.6, h * 0.82);
      x.strokeStyle = ink; x.lineWidth = 3; x.beginPath(); x.arc(w * 0.88, h * 0.5, h * 0.13, 0, 7); x.stroke(); x.font = `bold ${Math.round(h * 0.15)}px ${FM}`; x.fillText(hy ? '백' : '십', w * 0.88, h * 0.5);
      x.fillStyle = '#b4352c'; x.fillRect(w * 0.42, h * 0.62, h * 0.09, h * 0.09); x.fillRect(w * 0.74, h * 0.62, h * 0.09, h * 0.09);
      x.font = `${Math.round(h * 0.07)}px ${FM}`; x.fillText(hy ? '제73조' : '제214조', w * 0.86, h * 0.2);
    });
  }
  function billStack(kind, n, o = {}) {      // 지폐 n장 묶음(0.11mm/장), 맨 위 한 장에 도안
    const hy = kind !== 'juu', w = hy ? 0.16 : 0.132, d = hy ? 0.096 : 0.08, th = Math.max(0.0015, n * 0.00011), g = new THREE.Group();
    add(g, B(w - 0.002, th, d - 0.002, hy ? 0xd9d3bc : 0xd8cdb4, 0, th / 2, 0, { t: 0.0008, edges: false }), F(w, d, billTex(kind), 0, th + 0.0004, 0));
    if (o.loose) for (let i = 0; i < 3; i++) g.add(F(w, d, billTex(kind), 0.008 * (i + 1), th + 0.0008 + i * 0.0004, -0.005 * (i + 1), { rz: 0.08 * (i + 1) }));
    return g;
  }
  function aburagamiBundle(state) {
    const g = new THREE.Group(), am = aburaMat();
    if (state === 'empty') {      // 펼쳐진 채 구겨진 빈 종이
      add(g, M(lumpGeo(0.3, 0.02, 0.24, 155, 1, 0.12), 0, 0, 0.01, 0, { mat: am, t: 0.0015 }));
      return g;
    }
    const full = state === 'full', th = full ? 0.034 : 0.019, w = 0.19, d = 0.12;
    add(g, B(w, th, d, 0xffffff, 0, th / 2, 0, { mat: am, t: 0.0015 }), B(w * 0.5, 0.003, d + 0.002, 0xa88040, -w * 0.15, th + 0.0015, 0, { ink: false }));
    add(g, B(w + 0.004, th + 0.004, 0.006, 0xc9b48a, 0, th / 2, 0.02, { t: 0.0008 }), B(0.006, th + 0.004, d + 0.004, 0xc9b48a, 0.04, th / 2, 0, { t: 0.0008 }), Ba(0.008, 0xc9b48a, 0.04, th + 0.004, 0.02, { ink: false }));
    return g;
  }
  R('aburagami', {
    name: '기름종이 꾸러미(지폐 묶음)', room: '2 奥座敷(화분 밑바닥)', kind: 'hand', size: [0.19, 0.04, 0.13],
    desc: '원작 2절: 화분 밑바닥에 「油紙」로 싼 것. 蕗屋가 풀어 지폐 반(「十分五千円」)을 새 지갑에 넣고 나머지를 다시 싸서 넣었고, 그 나머지는 斎藤가 꺼내 腹巻에 넣었다. 총액은 원문에 없음(약 1만 엔 추정). 지폐 100장 남짓은 두께 1~3cm뿐이다. 麻紐 십자 묶음. 상태: o.state \'half\'(기본, 반만 남음) / \'full\'(사건 전, 약 1만 엔) / \'empty\'(빈 油紙만 남음 — 斎藤 이후, 게임 설정) / \'open\'(종이를 펼쳐 지폐가 보임).',
    build: (o = {}) => {
      const st = o.state || 'half';
      if (st !== 'open') return aburagamiBundle(st);
      const g = new THREE.Group();
      add(g, M(lumpGeo(0.32, 0.012, 0.26, 156, 1, 0.08), 0, 0, 0.006, 0, { mat: aburaMat(), t: 0.0015 }));
      const s1 = billStack('hyaku', 48, { loose: true }), s2 = billStack('juu', 44); s1.position.set(-0.03, 0.012, -0.02); s2.position.set(0.05, 0.012, 0.05); s2.rotation.y = 0.2; add(g, s1, s2);
      return g;
    },
  });

  // ---- 六歌仙 金屏風 ----
  const KASEN = [      // [이름, 종류, 겉옷색, 안쪽색, 패널(0=오른쪽,1=왼쪽), u, v(얼굴 높이 비율), 크기]
    ['헨조', 'priest', '#8e3428', '#c9a44a', 0, 0.74, 0.5, 1.0], ['나리히라', 'courtier', '#1e1c22', '#7a2a24', 0, 0.36, 0.66, 1.05], ['야스히데', 'courtier', '#3e5a3a', '#c9b48a', 0, 0.44, 0.3, 0.95],
    ['기센', 'priest', '#6a5a48', '#4a4038', 1, 0.7, 0.66, 0.95], ['구로누시', 'courtier', '#4a3a5a', '#a88a4a', 1, 0.62, 0.3, 1.0], ['고마치', 'woman', '#9a3028', '#5a3a6a', 1, 0.3, 0.58, 1.05],
  ];
  const KOMACHI = KASEN[5];
  function drawKasen(x, w, h, k) {
    const [name, kind, c1, c2, , u, v, s0] = k, s = s0 * w / 512, cx = u * w, fy = (1 - v) * h;   // fy = 얼굴 중심 y
    x.lineJoin = 'round'; x.strokeStyle = 'rgba(30,22,14,.85)'; x.lineWidth = 2.2 * s;
    const body = (col, dx, top, bot, half0, half1) => {
      x.fillStyle = col; x.beginPath(); x.moveTo(cx - half0 + dx, fy + top); x.lineTo(cx + half0 + dx, fy + top);
      x.quadraticCurveTo(cx + half1 * 1.05 + dx, fy + (top + bot) / 2, cx + half1 + dx, fy + bot); x.quadraticCurveTo(cx + dx, fy + bot + 18 * s, cx - half1 + dx, fy + bot);
      x.quadraticCurveTo(cx - half1 * 1.05 + dx, fy + (top + bot) / 2, cx - half0 + dx, fy + top); x.closePath(); x.fill(); x.stroke();
    };
    if (kind === 'woman') {
      x.fillStyle = '#121012'; x.beginPath(); x.moveTo(cx - 14 * s, fy - 20 * s); x.quadraticCurveTo(cx - 70 * s, fy + 60 * s, cx - 120 * s, fy + 150 * s); x.lineTo(cx - 90 * s, fy + 158 * s); x.quadraticCurveTo(cx - 30 * s, fy + 60 * s, cx + 10 * s, fy - 10 * s); x.fill();   // 흘러내린 긴 머리
      [['#c9a44a', 16], ['#4a6a3a', 10], ['#5a3a6a', 5], [c1, 0]].forEach(([col, off]) => body(col, off * s * 0.6, 24 * s, 150 * s + off * s, 30 * s + off * s, 104 * s + off * s));
      x.fillStyle = '#c9a44a'; x.beginPath(); x.moveTo(cx + 18 * s, fy + 60 * s); x.lineTo(cx + 62 * s, fy + 40 * s); x.lineTo(cx + 66 * s, fy + 64 * s); x.closePath(); x.fill(); x.stroke();   // 檜扇
      x.fillStyle = '#efe4cc'; x.beginPath(); x.ellipse(cx, fy, 17 * s, 21 * s, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#121012'; x.beginPath(); x.ellipse(cx - 2 * s, fy - 14 * s, 19 * s, 12 * s, 0, PI, 0); x.fill();
      x.fillRect(cx - 8 * s, fy - 6 * s, 5 * s, 1.6 * s); x.fillRect(cx + 4 * s, fy - 6 * s, 5 * s, 1.6 * s); x.fillStyle = '#a8352c'; x.fillRect(cx - 2 * s, fy + 10 * s, 4 * s, 2 * s);
    } else {
      body(c2, 0, 32 * s, 140 * s, 34 * s, 92 * s); body(c1, 0, 26 * s, 128 * s, 30 * s, 84 * s);
      if (kind === 'priest') { x.fillStyle = 'rgba(201,164,74,.9)'; x.beginPath(); x.moveTo(cx - 30 * s, fy + 30 * s); x.lineTo(cx - 14 * s, fy + 30 * s); x.lineTo(cx + 60 * s, fy + 120 * s); x.lineTo(cx + 40 * s, fy + 126 * s); x.closePath(); x.fill(); }
      x.fillStyle = '#efe0c2'; x.beginPath(); x.ellipse(cx, fy, 19 * s, 22 * s, 0, 0, 7); x.fill(); x.stroke();
      if (kind === 'courtier') {
        x.fillStyle = '#121012'; x.fillRect(cx - 15 * s, fy - 44 * s, 30 * s, 26 * s); x.beginPath(); x.ellipse(cx, fy - 20 * s, 18 * s, 6 * s, 0, 0, 7); x.fill();
        x.lineWidth = 5 * s; x.strokeStyle = '#121012'; x.beginPath(); x.moveTo(cx + 8 * s, fy - 40 * s); x.quadraticCurveTo(cx + 40 * s, fy - 50 * s, cx + 52 * s, fy - 20 * s); x.stroke();   // 纓
        x.lineWidth = 4 * s; x.strokeStyle = '#e2d4b0'; x.beginPath(); x.moveTo(cx + 6 * s, fy + 50 * s); x.lineTo(cx + 20 * s, fy + 96 * s); x.stroke();         // 笏
        if (name === '구로누시') { x.strokeStyle = '#3a3030'; x.lineWidth = 1.5 * s; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(cx + i * 3 * s, fy + 14 * s); x.lineTo(cx + i * 3.5 * s, fy + 26 * s); x.stroke(); } }
      } else { x.fillStyle = 'rgba(120,110,100,.45)'; x.beginPath(); x.ellipse(cx, fy - 8 * s, 19 * s, 13 * s, 0, PI, 0); x.fill(); x.fillStyle = '#3a2a1e'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(cx - 26 * s + i * 4 * s, fy + 70 * s + Math.sin(i) * 3 * s, 2.4 * s, 0, 7); x.fill(); } }
      x.fillStyle = '#2a2420'; x.fillRect(cx - 9 * s, fy - 3 * s, 6 * s, 1.6 * s); x.fillRect(cx + 4 * s, fy - 3 * s, 6 * s, 1.6 * s);
    }
    const sx = cx + (u > 0.5 ? -110 : 60) * s, sy = fy - 120 * s;     // 色紙形에 이름
    x.fillStyle = '#e8dcc0'; x.fillRect(sx, sy, 44 * s, 96 * s); x.strokeStyle = 'rgba(120,90,30,.8)'; x.lineWidth = 2; x.strokeRect(sx, sy, 44 * s, 96 * s);
    vwrite(x, [name], { right: sx + 22 * s, top: sy + 6 * s, size: 20 * s, lh: 1.05, color: '#1e1a16' });
  }
  function byobuTex(panelNo, torn) {
    return tex('byobu-' + panelNo + (panelNo===1&&torn ? '-t' : ''),768,1470,x=>{
      x.scale(1.5,1.5);const w=512,h=980;
      const r = rng(171 + panelNo);
      x.fillStyle = '#b8974a'; x.fillRect(0, 0, w, h);
      for (let yy = 0; yy < h; yy += 62) for (let xx = 0; xx < w; xx += 62) { x.fillStyle = `rgba(${r() < 0.5 ? '255,240,190' : '90,70,30'},${0.04 + r() * 0.08})`; x.fillRect(xx, yy, 62, 62); }
      x.strokeStyle = 'rgba(110,85,35,.35)'; x.lineWidth = 1; for (let yy = 0; yy < h; yy += 62) { x.beginPath(); x.moveTo(0, yy); x.lineTo(w, yy); x.stroke(); } for (let xx = 0; xx < w; xx += 62) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); }   // 箔足
      [[0.18, 0.12], [0.42, 0.18], [0.78, 0.1]].forEach(([fy, f], i) => {      // すやり霞
        x.fillStyle = 'rgba(232,206,130,.55)'; x.strokeStyle = 'rgba(140,105,40,.5)'; x.lineWidth = 2;
        const y = fy * h, x0 = (i % 2 ? -0.1 : 0.15) * w, x1 = x0 + w * (0.7 + f);
        x.beginPath(); x.moveTo(x0 + 30, y - 22); x.lineTo(x1 - 30, y - 22); x.arc(x1 - 30, y, 22, -HP, HP); x.lineTo(x0 + 30, y + 22); x.arc(x0 + 30, y, 22, HP, 3 * HP); x.fill(); x.stroke();
      });
      x.fillStyle = 'rgba(78,92,58,.85)'; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.9); x.quadraticCurveTo(w * 0.3, h * 0.86, w * 0.55, h * 0.92); x.quadraticCurveTo(w * 0.8, h * 0.88, w, h * 0.91); x.lineTo(w, h); x.fill();   // 土坡
      KASEN.filter((k) => k[4] === panelNo).forEach((k) => drawKasen(x, w, h, k));
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(50,36,18,.22)'); g.addColorStop(0.5, 'rgba(50,36,18,.08)'); g.addColorStop(1, 'rgba(50,36,18,.28)'); x.fillStyle = g; x.fillRect(0, 0, w, h);   // 時代のついた くすみ
      speck(x, w, h, 26, '#5a4220', 26, 181 + panelNo, 0.04, 0.12); speck(x, w, h, 500, '#3a2a14', 1.2, 182 + panelNo, 0.1, 0.35);
      x.fillStyle = '#5a2a22'; x.fillRect(0, 0, w, 14); x.fillRect(0, h - 14, w, 14); x.fillRect(0, 0, 14, h); x.fillRect(w - 14, 0, 14, h);   // 縁裂(錦)
      x.fillStyle = 'rgba(201,164,74,.6)'; for (let i = 0; i < h; i += 18) { x.fillRect(4, i, 6, 6); x.fillRect(w - 10, i + 9, 6, 6); }
      if (torn && panelNo === 1) {      // 小町 얼굴의 一寸 찢어짐
        const cx = KOMACHI[5] * w, cy = (1 - KOMACHI[6]) * h;
        x.save();x.translate(cx,cy);x.rotate(.57);
        const rag=[[-14,-1],[-7,-2],[-5,-5],[-1,-1],[4,-3],[7,1],[14,1],[8,2],[3,1],[0,4],[-6,1]];
        x.fillStyle='#382114';x.beginPath();rag.forEach(([u,v])=>x.lineTo(u,v));x.fill();
        x.strokeStyle='#f8ebc5';x.lineWidth=1.7;x.beginPath();rag.slice(6).forEach(([u,v])=>x.lineTo(u,v));x.stroke();
        for(let i=0;i<14;i++){
          const u=r()*19-10;x.strokeStyle=i%2?'#795635':'#efe8d3';x.lineWidth=.6;
          x.beginPath();x.moveTo(u,1.1);x.lineTo(u+2,-r()*3);x.stroke();
        }
        x.restore();
      }
    });
  }
  const byobuBackTex = () => tex('byobu-ura', 256, 490, (x, w, h) => { agePaper(x, w, h, '#cfc6ae', 191, 8); x.strokeStyle = 'rgba(120,100,60,.25)'; x.lineWidth = 2; for (let yy = 20; yy < h; yy += 30) for (let xx = 15; xx < w; xx += 30) { x.beginPath(); x.arc(xx + (yy % 60 ? 15 : 0), yy, 6, 0, 7); x.stroke(); } });
  R('byobu-rokkasen', {
    name: '두 폭 육가선 금병풍', room: '2 奥座敷', kind: 'floor', size: [1.65, 1.66, 0.33],
    desc: '원작 2절: 襖 근처에 「立ててあった」 「二枚折」의 「時代のついた」 金屏風, 「極彩色」의 「六歌仙」, 노파가 허공을 움켜쥔 손끝이 닿아 「その丁度小野の小町の顔の所が、無惨にも一寸許り破れた」. 6절: 노파 것이 아니라 貸金の抵当으로 맡은 물건, 사건 전날(4일) 저녁에야 반입. 크기·배치는 고증 추정: 한 짝 0.87×1.66m(中屏風), 검은 칠 縁과 놋쇠 귀 장식, 錦 縁裂, 箔足이 보이는 바랜 금박에 すやり霞, 오른쪽 짝 僧正遍昭·在原業平·文屋康秀, 왼쪽 짝 喜撰法師·大友黒主·小野小町, 가인마다 이름을 적은 色紙形. 뒷면에 맡은 날짜 쪽지(게임 창작). 상태: o.torn=false 면 찢어지기 전(4일 저녁), o.fold 두 짝 사이 안쪽 각도(기본 140°).',
    build: (o = {}) => {
      const g = new THREE.Group(), PW = 0.87, PH = 1.66, t = 0.022, f = 0.024, torn = o.torn !== false;
      const a = (PI - (o.fold || 140) * PI / 180) / 2;
      [[1, 0], [-1, 1]].forEach(([side, no]) => {      // side 1 = 오른쪽 짝(+x)
        const P = new THREE.Group();
        add(P, B(PW - 2 * f, PH - 2 * f, t * 0.57, 0xcfc6ae, 0, 0, 0, { ink:false }), S(PW - 2 * f, PH - 2 * f, byobuTex(no, torn), 0, 0, t * 0.35 + 0.0006), S(PW - 2 * f, PH - 2 * f, byobuBackTex(), 0, 0, -t * 0.35 - 0.0006, { ry: PI }));
        add(P, B(PW, f, t, K.byobuF, 0, PH / 2 - f / 2, 0, { t: 0.0015 }), B(PW, f, t, K.byobuF, 0, -PH / 2 + f / 2, 0, { t: 0.0015 }), B(f, PH - 2 * f, t, K.byobuF, -PW / 2 + f / 2, 0, 0, { t: 0.0015 }), B(f, PH - 2 * f, t, K.byobuF, PW / 2 - f / 2, 0, 0, { t: 0.0015 }));
        [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sy]) => P.add(B(0.045, 0.045, t + 0.004, K.brassD, sx * (PW / 2 - 0.0225), sy * (PH / 2 - 0.0225), 0, { t: 0.001 })));
        if (no === 0) { const tag = tex('byobu-tag', 64, 128, (x, w, h) => { agePaper(x, w, h, '#e9dfc6', 193, 3); vwrite(x, ['11월 4일', '맡음'], { right: 44, top: 8, size: 15, step: 22, hand: true }); }); P.add(S(0.04, 0.08, tag, -PW / 2 + 0.08, -PH / 2 + 0.12, -t / 2 - 0.0012, { ry: PI })); }
        if (no === 1 && torn) {      // 찢어져 들뜬 종이 조각
          const fx = (KOMACHI[5] - 0.5) * (PW - 2 * f), fy = (KOMACHI[6] - 0.5) * (PH - 2 * f);
          // Keep one edge attached to the printed layer. The other edge
          // curls away only a couple of millimetres, following the tear.
          const curl=new THREE.BufferGeometry();
          curl.setAttribute('position',new THREE.Float32BufferAttribute([
            -.014,.007,0,-.005,.001,0,.004,-.004,0,.012,-.009,0,
            -.012,.003,.001,-.008,-.004,.003,.002,-.008,.002,.008,-.009,.0006
          ],3));
          curl.setIndex([0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3]);curl.computeVertexNormals();
          const fl=new THREE.Mesh(curl,dmat(0xe1cd9e));fl.position.set(fx,fy,t*.35+.0007);P.add(fl);
        }
        P.position.set(side * (PW / 2) * Math.cos(a), PH / 2, (PW / 2) * Math.sin(a)); P.rotation.y = -side * a;
        g.add(P);
      });
      const screen=centerXZ(g);
      screen.addEventListener('added',function compareFaces(){
        screen.removeEventListener('added',compareFaces);
        if(screen.userData.spaceEntry||!screen.userData.propDef)return;
        // Show all six equally. Each sample is taken from its current
        // panel, so an intact screen cannot reveal the later damage.
        const faces=tex('portraits-'+Number(torn),1200,210,(x,w,h)=>{
          x.fillStyle='#432f1a';x.fillRect(0,0,w,h);
          [5,3,4,2,1,0].forEach((id,i)=>{
            const k=KASEN[id],img=byobuTex(k[4],torn).image;
            const u=k[5]*img.width,v=(1-k[6])*img.height;
            x.drawImage(img,u-57,v-58,114,114,9+199*i,10,187,187);
            x.strokeStyle='#c6a669';x.lineWidth=2;x.strokeRect(8+199*i,9,189,189);
          });
        });
        screen.add(S(1.64,.287,faces,0,-.183,.09));
        screen.scale.setScalar(.83);screen.position.y+=.27;
      });
      return screen;
    },
  });

  const zabutonTex = (c,pierced)=>tex('zabuton-'+c+(pierced?'-p':''),768,768,x=>{
    const w=256,h=256;x.scale(3,3);
    if (c === 'b') { x.fillStyle = '#6a4a36'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 16) { x.fillStyle = i % 32 ? 'rgba(30,20,14,.5)' : 'rgba(200,170,120,.35)'; x.fillRect(i, 0, 5, h); } }   // 茶 縞 木綿
    else {      // 紫 銘仙 矢絣
      x.fillStyle = '#4e3550'; x.fillRect(0, 0, w, h);
      for (let yy = 0; yy < h; yy += 32) for (let xx = 0; xx < w; xx += 32) { x.fillStyle = (xx / 32 + yy / 32) % 2 ? '#d8c8b8' : '#6e4a6a'; x.beginPath(); x.moveTo(xx + 4, yy); x.lineTo(xx + 16, yy + 10); x.lineTo(xx + 28, yy); x.lineTo(xx + 28, yy + 20); x.lineTo(xx + 16, yy + 30); x.lineTo(xx + 4, yy + 20); x.closePath(); x.fill(); }
    }
    speck(x, w, h, 60, '#1a1214', 2, 201, 0.05, 0.15);
    // Thin silk weft and tension from the corner ties.
    for(let i=0;i<512;i++){
      x.fillStyle=i%3?'#34233228':'#fff7ee24';x.fillRect(i/2,0,.17,h);
    }
    const shade=x.createRadialGradient(118,107,40,130,128,174);
    shade.addColorStop(0,'#f2cd950f');shade.addColorStop(.68,'#26102a1c');shade.addColorStop(1,'#1d0d28aa');
    x.fillStyle=shade;x.fillRect(0,0,w,h);
    if(pierced){
      const r=rng(209);x.save();x.translate(137,119);x.rotate(.34);
      for(let j=0;j<230;j++){
        const u=r()*PI*2,d=Math.sqrt(r());
        x.fillStyle=j%3?'#381c19a0':'#49251b84';x.beginPath();
        x.ellipse(26*d*Math.cos(u),14*d*Math.sin(u),1+r()*7,.3+r()*3,r()*.3,0,2*PI);x.fill();
      }
      x.fillStyle='#140f13';x.beginPath();x.moveTo(-9.5,0);x.quadraticCurveTo(-.8,-4.1,10.4,0);
      x.quadraticCurveTo(1.1,3.4,-9.5,0);x.fill();
      x.lineWidth=.72;x.strokeStyle='#e6c8ae';x.stroke();
      for(let i=0;i<21;i++){
        const u=r()*13-7;x.lineWidth=.3;x.beginPath();x.moveTo(u,1.5);
        x.lineTo(u+r()*1.5,r()*2+1.5);x.stroke();
      }
      x.restore();
    }
  });
  R('zabuton', {
    name: '방석', room: '2 奥座敷', kind: 'hand', size: [0.6, 0.07, 0.64],
    desc: '원작 2절: 蕗屋가 그 방의 「座蒲団」을 둥글게 말아 노파 가슴에 대고 칼을 찔렀고, 그 천으로 칼날을 닦았다. 八端判(59×63cm), 두께 7cm, 네 귀와 가운데 綴じ 술. 손님용은 紫 銘仙 矢絣, 노파 것은 茶 縞 木綿(고증 추정). 상태: o.color \'a\'(기본, 손님용) / \'b\'(노파 것), o.pierced 이면 칼 구멍 하나와 마른 흑갈색 얼룩(수위: 작게, 시신 없음).',
    build: (o = {}) => {
      const g = new THREE.Group(), c = o.color === 'b' ? 'b' : 'a', col = c === 'b' ? 0x6a4a36 : 0x4e3550, W = 0.59, D = 0.63;
      add(g, B(W - 0.04, 0.06, D - 0.04, col, 0, 0.034, 0, { t: 0.002, edges: false }), F(W - 0.05, D - 0.05, zabutonTex(c, !!o.pierced), 0, 0.0645, 0));
      [[0, -1], [0, 1]].forEach(([, s]) => g.add(Cy(0.03, 0.03, W - 0.04, col, 0, 0.032, s * (D / 2 - 0.03), { rz: HP, seg: 10, t: 0.002 })));
      [-1, 1].forEach((s) => g.add(Cy(0.03, 0.03, D - 0.04, col, s * (W / 2 - 0.03), 0.032, 0, { rx: HP, seg: 10, t: 0.002 })));
      [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => g.add(Ba(0.012, 0xc9a44a, sx * (W / 2 - 0.02), 0.05, sz * (D / 2 - 0.02), { ink: false })));
      const tie=Ba(.007,0xc9a44a,0,.066,0,{ink:false});tie.scale.y=.45;g.add(tie);
      return g;
    },
  });

  function kettle(g, x0, y0, z0, s = 1) {      // 南部 鉄瓶
    add(g, lathe([[0.04 * s, 0], [0.085 * s, 0.02 * s], [0.095 * s, 0.07 * s], [0.08 * s, 0.11 * s], [0.04 * s, 0.13 * s], [0.035 * s, 0.135 * s]], K.iron, x0, y0, z0, { t: 0.003, seg: 20 }));
    add(g, Cy(0.035 * s, 0.035 * s, 0.012 * s, K.iron, x0, y0 + 0.14 * s, z0, { seg: 14 }), Ba(0.01 * s, K.iron, x0, y0 + 0.152 * s, z0, { ink: false }));
    add(g, rod([x0 + 0.08 * s, y0 + 0.06 * s, z0], [x0 + 0.13 * s, y0 + 0.12 * s, z0], 0.008 * s, K.iron, { r2: 0.005 * s }));
    add(g, torus(0.08 * s, 0.005 * s, 0x2a2622, x0, y0 + 0.14 * s, z0, { arc: PI, ts: 14 }));
  }
  function fireBed(g, x0, y0, z0, rr, lit) {      // 재·숯·五徳·火箸
    add(g, Cy(rr, rr, 0.01, 0x8a857c, x0, y0, z0, { seg: 20, ink: false }));
    for (let i = 0; i < 4; i++) g.add(lump(0.05, 0.03, 0.04, lit ? 0x2a1a14 : 0x1e1c1a, x0 + Math.cos(i * 1.7) * rr * 0.35, y0 + 0.012, z0 + Math.sin(i * 1.7) * rr * 0.35, 211 + i));
    if (lit) [0, 2].forEach((i) => g.add(glowBall(0.012, 0xff7a30, x0 + Math.cos(i * 1.7) * rr * 0.35, y0 + 0.03, z0 + Math.sin(i * 1.7) * rr * 0.35)));
    add(g, torus(rr * 0.6, 0.004, K.iron, x0, y0 + 0.06, z0, { rx: HP, ts: 18 }));
    [0, 2.1, 4.2].forEach((a) => g.add(rod([x0 + Math.cos(a) * rr * 0.62, y0 + 0.06, z0 + Math.sin(a) * rr * 0.62], [x0 + Math.cos(a) * rr * 0.68, y0, z0 + Math.sin(a) * rr * 0.68], 0.004, K.iron)));
    add(g, rod([x0 + rr * 0.7, y0, z0 - rr * 0.3], [x0 + rr * 0.95, y0 + 0.2, z0 - rr * 0.45], 0.0035, 0x5a5650), rod([x0 + rr * 0.72, y0, z0 - rr * 0.2], [x0 + rr * 1.0, y0 + 0.2, z0 - rr * 0.32], 0.0035, 0x5a5650));
  }
  R('hibachi', {
    name: '오동나무 둥근 화로와 쇠주전자', room: '2 奥座敷 / 7 하숙 / 9 서재', kind: 'floor', size: [0.4, 0.55, 0.4],
    desc: '11월의 奥座敷에 놓인 오동나무 통 火鉢(지름 0.4m, 높이 0.3m): 구리 落とし, 재와 숯, 무쇠 五徳 위에 南部 鉄瓶, 火箸 한 쌍. 원작에 없음 — 고증 추정. 상태: o.lit 이면 숯불이 빨갛다, o.kettle=false 면 鉄瓶을 뺀다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, lathe([[0.17, 0], [0.19, 0.03], [0.2, 0.15], [0.19, 0.28], [0.18, 0.3], [0.165, 0.3], [0.165, 0.29], [0, 0.29]], 0, 0, 0, 0, { mat: grainMat('kiri-round', '#cdb890', '#9a845e', { n: 30, wave: 6 }), t: 0.004, seg: 28 }));
      add(g, Cy(0.168, 0.16, 0.03, K.copper, 0, 0.29, 0, { seg: 24, t: 0.002 }));
      fireBed(g, 0, 0.3, 0, 0.15, !!o.lit);
      if (o.kettle !== false) kettle(g, 0, 0.36, 0, 1.05);
      return g;
    },
  });
  R('nagahibachi', {
    name: '느티나무 긴 화로(다실)', room: '2 茶の間', kind: 'floor', size: [0.9, 0.53, 0.5],
    desc: '茶の間의 느티나무 長火鉢: 오른쪽에 구리를 댄 화로(재·숯·五徳·鉄瓶), 그 옆에 뚜껑 달린 銅壺, 왼쪽 위에 猫板(찻그릇을 놓는 판), 앞에 작은 서랍 셋. 노파가 「あいにく女中が居りませんので」 하며 차를 끓이러 가던 곳(고증 추정 — 원문은 차를 끓이러 襖를 열었다고만 함). 상태: o.lit 이면 숯불, o.kettle=false 면 鉄瓶을 뺀다. userData.itemAt = 猫板 위.',
    build: (o = {}) => {
      const g = new THREE.Group(), kz = K.keyaki, top = 0.36;
      add(g, B(0.9, top - 0.04, 0.5, kz, 0, (top - 0.04) / 2, 0, { t: 0.004, mat: grainMat('keyaki', '#74482a', '#4a2a16', { n: 30, wave: 5 }) }));
      add(g, B(0.9, 0.04, 0.06, K.keyakiD, 0, top - 0.02, 0.22), B(0.9, 0.04, 0.06, K.keyakiD, 0, top - 0.02, -0.22), B(0.06, 0.04, 0.38, K.keyakiD, 0.42, top - 0.02, 0), B(0.06, 0.04, 0.38, K.keyakiD, -0.42, top - 0.02, 0));
      add(g, B(0.4, 0.02, 0.38, kz, -0.19, top - 0.01, 0, { t: 0.002 }), B(0.1, 0.25, 0.012, K.copper, 0.07, top - 0.13, 0, { t: 0.0015 }));
      add(g, Cy(0.07, 0.07, 0.02, K.copper, 0.03, top - 0.005, 0.1, { seg: 18 }), Ba(0.012, K.copper, 0.03, top + 0.012, 0.1, { ink: false }));
      fireBed(g, 0.27, top - 0.03, 0, 0.12, !!o.lit);
      if (o.kettle !== false) kettle(g, 0.27, top + 0.03, 0, 0.95);
      [[-0.32, 0.22], [-0.13, 0.22], [-0.225, 0.09]].forEach(([x, y], i) => add(g, B(i < 2 ? 0.17 : 0.36, 0.1, 0.01, 0x8a5a34, x + (i === 2 ? 0.0 : 0), y, 0.252, { t: 0.0015 }), Ba(0.008, K.brass, x, y, 0.26, { ink: false })));
      return at(g, -0.19, top + 0.01, 0);
    },
  });
  R('chadansu', {
    name: '찻장', room: '2 茶の間', kind: 'floor', size: [0.9, 1.05, 0.38],
    desc: '桑 무늬목 茶箪笥(폭 0.9 × 높이 0.97m): 위 작은 引き戸 두 짝, 열린 선반(찻잎 통·과자 그릇), 서랍 둘(고리 손잡이), 아래 여닫이 두 짝. 고증 추정. 상태: o.open 이면 아래 왼쪽 문이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x7a5032, cD = 0x5a3a24, D = 0.36;
      add(g, B(0.86, 0.05, D, cD, 0, 0.025, 0), B(0.86, 0.9, 0.015, c, 0, 0.5, -D / 2 + 0.008), B(0.015, 0.9, D, c, -0.4225, 0.5, 0), B(0.015, 0.9, D, c, 0.4225, 0.5, 0), B(0.9, 0.025, 0.38, cD, 0, 0.9575, 0));
      [0.36, 0.5, 0.72].forEach((y) => g.add(B(0.83, 0.015, D - 0.02, c, 0, y, 0)));
      [-1, 1].forEach((s) => g.add(B(0.42, 0.18, 0.012, 0x8a5a38, s * 0.205, 0.82, D / 2 - 0.01 - (s > 0 ? 0 : 0.014), { t: 0.0015 })));
      [-1, 1].forEach((s) => add(g, B(0.4, 0.12, 0.012, 0x8a5a38, s * 0.21, 0.43, D / 2, { t: 0.0015 }), torus(0.015, 0.003, K.iron, s * 0.21, 0.42, D / 2 + 0.01, { arc: PI, rz: PI, ts: 10 })));
      [-1, 1].forEach((s) => {
        const Dr = new THREE.Group(); Dr.add(B(0.41, 0.29, 0.014, 0x8a5a38, s * 0.205, 0, 0, { t: 0.0015 })); Dr.add(Ba(0.009, K.brass, s * 0.37, 0.02, 0.012, { ink: false }));
        Dr.position.set(-s * 0.41, 0.2, D / 2); if (o.open && s > 0) Dr.rotation.y = -1.4; g.add(Dr);
      });
      add(g, Cy(0.04, 0.04, 0.12, 0x7a4a30, -0.2, 0.585, 0, { seg: 14 }), lathe([[0.04, 0], [0.09, 0.05], [0.1, 0.07], [0, 0.07]], 0xd8d0c0, 0.15, 0.51, 0, { t: 0.002 }));
      add(g, Cy(0.035, 0.035, 0.08, 0x9a7a5a, 0.3, 1.01, 0, { seg: 12 }));
      return g;
    },
  });
  R('butsudan', {
    name: '흑단 불단(죽은 남편의)', room: '2 茶の間', kind: 'floor', size: [0.6, 1.3, 0.74],
    desc: '官吏의 미망인이 茶の間에 모신 黒檀 仏壇(폭 0.6 × 높이 1.3m): 아래 서랍 받침, 観音開き 문, 안쪽 금박 벽과 金 欄間, 계단 단에 검은 칠 位牌(글씨는 금빛 잔글씨), 놋쇠 香炉·燭台 한 쌍·花立, 방석 위 りん. 원작에 없음(노트 1: 官吏의 미망인, 자식 없음) — 고증 추정. 상태: o.open=false 면 문을 닫는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), e = K.ebon, D = 0.48, open = o.open !== false;
      add(g, B(0.6, 0.35, D, e, 0, 0.175, 0, { t: 0.004 }), B(0.5, 0.1, 0.01, 0x2a2420, 0, 0.27, D / 2, { t: 0.0015 }), B(0.5, 0.1, 0.01, 0x2a2420, 0, 0.14, D / 2, { t: 0.0015 }));
      [0.27, 0.14].forEach((y) => g.add(Ba(0.009, K.brass, 0, y, D / 2 + 0.008, { ink: false })));
      add(g, B(0.6, 0.9, 0.03, e, 0, 0.8, -D / 2 + 0.015), B(0.03, 0.9, D, e, -0.285, 0.8, 0), B(0.03, 0.9, D, e, 0.285, 0.8, 0), B(0.62, 0.06, D + 0.02, e, 0, 1.27, 0));
      add(g, B(0.54, 0.86, 0.005, K.kin, 0, 0.8, -D / 2 + 0.033, { t: 0.001 }), B(0.54, 0.1, 0.02, K.kinD, 0, 1.16, D / 2 - 0.05, { t: 0.0015 }));
      add(g, B(0.4, 0.06, 0.2, e, 0, 0.6, -0.08), B(0.28, 0.06, 0.14, e, 0, 0.66, -0.12));
      const ihai = tex('ihai', 64, 192, (x, w, h) => { x.fillStyle = '#16120f'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8974a'; for (let i = 0; i < 7; i++) x.fillRect(w / 2 - 6, 30 + i * 18, 12, 10); x.strokeStyle = '#b8974a'; x.lineWidth = 2; x.strokeRect(6, 8, w - 12, h - 16); });
      add(g, B(0.08, 0.04, 0.05, e, 0, 0.71, -0.14), B(0.06, 0.2, 0.012, e, 0, 0.83, -0.14, { t: 0.0015 }), S(0.05, 0.17, ihai, 0, 0.83, -0.1334));
      add(g, lathe([[0.035, 0], [0.045, 0.03], [0.04, 0.05], [0, 0.05]], K.brass, 0, 0.63, 0.05, { t: 0.002 }), Cy(0.006, 0.01, 0.12, K.brass, -0.16, 0.69, 0.04, { seg: 8 }), Cy(0.006, 0.01, 0.12, K.brass, 0.16, 0.69, 0.04, { seg: 8 }));
      add(g, Cy(0.014, 0.014, 0.04, K.white, -0.16, 0.77, 0.04, { seg: 8 }), Cy(0.014, 0.014, 0.04, K.white, 0.16, 0.77, 0.04, { seg: 8 }));
      add(g, B(0.09, 0.02, 0.09, 0x8a2a2a, 0.16, 0.36, 0.14), lathe([[0.02, 0], [0.04, 0.02], [0.045, 0.045], [0.04, 0.045], [0, 0.01]], K.brass, 0.16, 0.37, 0.14, { t: 0.002 }));
      [-1, 1].forEach((s) => {
        const Dr = new THREE.Group(); add(Dr, B(0.29, 0.86, 0.02, e, -s * 0.145, 0, 0, { t: 0.002 }), B(0.22, 0.6, 0.004, K.kinD, -s * 0.145, 0.05, 0.012, { t: 0.001 }));
        Dr.position.set(s * 0.29, 0.8, D / 2 + 0.01); if (open) Dr.rotation.y = s * 1.57; g.add(Dr);
      });
      return at(g, 0, 0.63, 0.05);
    },
  });
  R('chaki-bon', {
    name: '찻그릇 쟁반(찻주전자·찻잔 둘)', room: '2 茶の間', kind: 'hand', size: [0.36, 0.12, 0.36],
    desc: '長火鉢 猫板 위의 느티 丸盆: 常滑 朱泥 急須(옆 손잡이), 흰 湯呑 두 개와 나무 茶托, 桜皮 茶筒. 손님과 마실 차를 끓이려다 만 흔적(원작 2절 「あいにく女中が居りませんので」의 장면). 고증 추정. 상태: o.used 이면 한 잔에 찻물이 남아 있다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Cy(0.17, 0.17, 0.012, K.keyaki, 0, 0.006, 0, { seg: 28 }), torus(0.17, 0.008, K.keyakiD, 0, 0.014, 0, { rx: HP, ts: 28 }));
      add(g, lathe([[0.03, 0], [0.055, 0.015], [0.06, 0.045], [0.045, 0.07], [0.03, 0.075], [0, 0.075]], 0x9a4a30, -0.05, 0.012, -0.03, { t: 0.002 }));
      add(g, Cy(0.024, 0.026, 0.01, 0x9a4a30, -0.05, 0.092, -0.03, { seg: 14 }), Ba(0.007, 0x9a4a30, -0.05, 0.1, -0.03, { ink: false }));
      add(g, rod([-0.005, 0.04, -0.03], [0.02, 0.07, -0.03], 0.007, 0x9a4a30, { r2: 0.004 }), rod([-0.05, 0.05, -0.085], [-0.05, 0.06, -0.15], 0.012, 0x9a4a30, { r2: 0.01 }));
      [[0.07, 0.06], [0.07, -0.07]].forEach(([x, z], i) => {
        add(g, Cy(0.05, 0.05, 0.008, 0x6a4a30, x, 0.016, z, { seg: 16 }), lathe([[0.025, 0], [0.035, 0.01], [0.04, 0.07], [0.036, 0.07], [0.03, 0.012], [0, 0.012]], 0xece6d6, x, 0.02, z, { t: 0.002 }));
        if (o.used && i === 0) g.add(Cy(0.033, 0.033, 0.002, 0x8a7a3a, x, 0.07, z, { seg: 14, ink: false }));
      });
      g.add(Cy(0.035, 0.035, 0.1, 0x7a4a30, -0.1, 0.062, 0.08, { seg: 14 }));
      return g;
    },
  });

  R('kashikin-cho', {
    name: '노파의 대금 장부(펼친 장부)', room: '2 奥座敷(床脇)', kind: 'hand', size: [0.25, 0.014, 0.24],
    desc: '원작 1절: 노파는 확실한 지인에게 小金을 빌려주고 저금을 불리는 것이 낙. 6절: 六歌仙 屏風은 貸金の抵当이고 4일 저녁까지는 원래 주인에게 있었다(판사 확인). 이 장부는 그 사실을 플레이어가 찾을 수 있게 만든 **게임 창작**: 和綴じ 縦帳, 渋紙 표지, 왼쪽 면에 「十一月四日夕 一 金參百圓也 抵當 金屏風二曲一隻（六歌仙）」. 금액·차주 표기는 창작(차주 이름은 「――」). 상태: o.open=false 면 덮인 표지 「大正十三年 貸金帳」.',
    build: (o = {}) => {
      const g = new THREE.Group();
      if (o.open === false) {
        const cv = tex('kashikin-cover', 128, 256, (x, w, h) => { agePaper(x, w, h, '#8a6a42', 221, 6, '40,25,10'); x.fillStyle = '#ece4cf'; x.fillRect(34, 18, 60, 170); vwrite(x, ['대금장부'], { right: 64, top: 30, size: 34, lh: 1.1 }); vwrite(x, ['다이쇼 십삼 년'], { right: 104, top: 24, size: 14, lh: 1.05 }); });
        add(g, B(0.12, 0.012, 0.24, 0x8a6a42, 0, 0.006, 0, { t: 0.0015 }), F(0.118, 0.238, cv, 0, 0.0125, 0));
        return g;
      }
      const R0 = tex('kashikin-r', 240, 480, (x, w, h) => {
        agePaper(x, w, h, '#ebe2c8', 223, 5);
        ['시월 이십팔일 금 오십 엔정 증서 ――님', '십일월 일일 금 이십 엔정 갚음 ――님', '십일월 이일 금 백 엔정 저당 옷가지 ――님'].forEach((s, i) => vwrite(x, [s], { right: 200 - i * 62, top: 20, size: 17, lh: 1.04, hand: true, seed: 224 + i }));
        x.strokeStyle = 'rgba(150,50,40,.5)'; x.lineWidth = 1; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(228 - i * 62, 10); x.lineTo(228 - i * 62, h - 10); x.stroke(); }
      });
      const L0 = tex('kashikin-l', 240, 480, (x, w, h) => {
        agePaper(x, w, h, '#ebe2c8', 225, 5);
        vwrite(x, ['십일월 사일 저녁 금 삼백 엔정', '저당 금병풍 두 폭 한 짝 · 육가선', '――님에게서 맡음 기한 십이월 말일'], { right: 206, top: 20, size: 18, lh: 1.03, step: 34, hand: true, seed: 226 });
        x.strokeStyle = 'rgba(150,50,40,.5)'; x.lineWidth = 1; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(228 - i * 102, 10); x.lineTo(228 - i * 102, h - 10); x.stroke(); }
        x.strokeStyle = 'rgba(160,40,30,.7)'; x.lineWidth = 2; x.beginPath(); x.arc(200, 40, 16, 0, 7); x.stroke();     // 노파의 확인 동그라미
      });
      add(g, B(0.25, 0.008, 0.24, 0x8a6a42, 0, 0.004, 0, { t: 0.0015 }), B(0.12, 0.005, 0.235, 0xebe2c8, 0.062, 0.0105, 0, { t: 0.001 }), B(0.12, 0.005, 0.235, 0xebe2c8, -0.062, 0.0105, 0, { t: 0.001 }));
      add(g, F(0.118, 0.232, R0, 0.062, 0.0132, 0), F(0.118, 0.232, L0, -0.062, 0.0132, 0));
      return g;
    },
  });

  R('kensho-zu', {
    name: '경찰의 검증 약도', room: '2 奥座敷', kind: 'hand', size: [0.27, 0.002, 0.39],
    desc: '**게임 창작**(수위 처리): 시신을 보여 주지 않는 대신, 현장 검증 때 경찰이 그린 奥座敷 약도를 남긴다. 美濃紙에 먹선 평면도 — 北, 床ノ間·床脇·押入, 障子, 茶の間 쪽 襖, 屏風(V자), 植木鉢(○), 座蒲團, 火鉢, 그리고 노파가 쓰러져 있던 자리를 점선 동그라미와 「×印 被害者倒臥ノ位置」로만 적었다. 날짜 「大正十三年十一月五日」, 붉은 署印. 상태 없음.',
    build: () => {
      const t = tex('kensho', 540, 780, (x, w, h) => {
        agePaper(x, w, h, '#ece4cf', 231, 6);
        x.fillStyle = '#1d1a17'; x.textAlign = 'center'; x.textBaseline = 'middle';
        vwrite(x, ['검증 약도'], { right: w - 40, top: 30, size: 30, lh: 1.15, weight: 'bold' });
        vwrite(x, ['다이쇼 십삼 년 십일월 오일'], { right: w - 80, top: 34, size: 16, lh: 1.05 });
        const ox = 70, oy = 160, S0 = 82;          // 1間 = 82px (北が上)
        x.strokeStyle = '#1d1a17'; x.lineWidth = 3; x.strokeRect(ox, oy, S0 * 2, S0 * 2);
        x.lineWidth = 2; x.strokeRect(ox + S0 * 2, oy, S0 * 0.5, S0); x.strokeRect(ox + S0 * 2, oy + S0, S0 * 0.5, S0); x.strokeRect(ox + S0, oy - S0 * 0.5, S0, S0 * 0.5);
        x.setLineDash([6, 5]); x.beginPath(); x.moveTo(ox, oy + S0 * 2); x.lineTo(ox + S0 * 2, oy + S0 * 2); x.stroke(); x.setLineDash([]);
        x.lineWidth = 5; x.beginPath(); x.moveTo(ox, oy + S0); x.lineTo(ox, oy + S0 * 2); x.stroke();
        x.lineWidth = 3; x.beginPath(); x.moveTo(ox + 10, oy + 12); x.lineTo(ox + 24, oy + S0 * 0.5); x.lineTo(ox + 10, oy + S0 - 10); x.stroke();
        x.lineWidth = 2; x.beginPath(); x.arc(ox + S0 * 2.25, oy + S0 * 1.5, 14, 0, 7); x.stroke();
        x.strokeRect(ox + S0 * 1.55, oy + S0 * 1.55, 24, 26); x.strokeRect(ox + S0 * 0.95, oy + S0 * 1.35, 24, 26); x.strokeRect(ox + S0 * 0.18, oy + S0 * 1.68, 24, 26);
        x.beginPath(); x.arc(ox + S0 * 1.45, oy + S0 * 1.2, 12, 0, 7); x.stroke();
        x.strokeStyle = '#8a2a20'; x.lineWidth = 3; const bx = ox + 26, by = oy + S0 * 1.45;
        x.beginPath(); x.moveTo(bx - 10, by - 10); x.lineTo(bx + 10, by + 10); x.moveTo(bx + 10, by - 10); x.lineTo(bx - 10, by + 10); x.stroke();
        x.setLineDash([4, 4]); x.lineWidth = 1.5; x.beginPath(); x.ellipse(bx + 14, by + 6, 30, 22, 0.3, 0, 7); x.stroke(); x.setLineDash([]);
        x.font = `15px ${FM}`; x.fillStyle = '#1d1a17';
        [['벽감', ox + S0 * 2.25, oy + S0 * 1.1], ['옆 칸', ox + S0 * 2.25, oy + S0 * 0.35], ['벽장', ox + S0 * 1.5, oy - S0 * 0.25], ['장지', ox + S0, oy + S0 * 2 + 16], ['병풍', ox + 46, oy + S0 * 0.3], ['화분', ox + S0 * 2.25, oy + S0 * 1.72], ['화로', ox + S0 * 1.45, oy + S0 * 0.98], ['방석', ox + S0 * 1.1, oy + S0 * 1.95]].forEach(([s, px, py]) => x.fillText(s, px, py));
        vwrite(x, ['맹장지'], { right: ox - 16, top: oy + S0 * 1.5 - 24, size: 15, lh: 1.05 });     // 왼쪽 벽 바깥에 세로로(가로로 쓰면 벽선에 걸린다)
        x.font = `bold 20px ${FM}`; x.fillText('북', ox + S0 + 20, oy - S0 * 0.5 - 40); x.lineWidth = 2; x.strokeStyle = '#1d1a17'; x.beginPath(); x.moveTo(ox + S0 + 20, oy - S0 * 0.5 - 22); x.lineTo(ox + S0 + 20, oy - S0 * 0.5 - 4); x.stroke();
        vwrite(x, ['×표 피해자가 쓰러진 자리', '다실로 통하는 맹장지 앞'], { right: 130, top: oy + S0 * 2 + 60, size: 17, lh: 1.04, step: 28, color: '#3a2420', hand: true, seed: 232 });
        x.fillStyle = 'rgba(180,50,40,.75)'; x.fillRect(w - 110, h - 110, 56, 56); x.fillStyle = '#ece4cf'; x.font = `bold 16px ${FM}`; x.fillText('서', w - 82, h - 92); x.fillText('인', w - 82, h - 70);
      });
      return grp(B(0.27, 0.0012, 0.39, K.washi, 0, 0.0006, 0, { t: 0.0006, edges: false }), F(0.27, 0.39, t, 0, 0.0014, 0));
    },
  });

  // ======================================================================
  // 3. 縁側과 정원 — 고증 추정(원작 1절의 紅葉→松을 정원으로 옮김)
  // ======================================================================
  const stoneMat = () => MC.stoneM || (MC.stoneM = T.mat(K.stone));
  R('kutsunugi', {
    name: '댓돌과 뜰 게다', room: '3 縁側과 정원', kind: 'floor', size: [0.76, 0.36, 0.46],
    desc: '縁側 앞 지면에 놓은 넓적한 화강암 沓脱石(0.75×0.3m), 위에 삼나무 庭下駄 한 켤레(검은 鼻緒). 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, lump(0.76, 0.3, 0.46, K.stone, 0, 0.15, 0, 301, { detail: 1, amp: 0.12 }), lump(0.3, 0.03, 0.2, K.moss, -0.24, 0.02, 0.18, 302, { detail: 1 }));
      const a = geta(0xb89a70, 0x1e1e24, 1.05), b = geta(0xb89a70, 0x1e1e24, 1.05); a.position.set(-0.07, 0.29, 0); b.position.set(0.07, 0.29, 0.01); add(g, a, b);
      return g;
    },
  });
  R('chozubachi', {
    name: '툇마루 끝 돌 물확과 물바가지', room: '3 縁側과 정원', kind: 'floor', size: [0.5, 0.79, 0.5],
    desc: '縁側 끝에서 손을 씻는 鉄鉢形 화강암 手水鉢(지름 0.5m)을 台石 위에 올렸다. 물이 고여 있고, 위에 대나무 柄杓, 둘레에 이끼. 고증 추정. 상태: o.dry 이면 물이 마른다.',
    build: (o = {}) => {
      const g = new THREE.Group(), y0 = 0.42;
      add(g, lump(0.4, y0 + 0.02, 0.38, K.stoneD, 0, y0 / 2, 0, 311, { detail: 1, amp: 0.14 }));
      add(g, lathe([[0.15, 0], [0.22, 0.05], [0.25, 0.17], [0.24, 0.29], [0.2, 0.31], [0.17, 0.27], [0.13, 0.19], [0, 0.19]], 0, 0, y0, 0, { mat: stoneMat(), t: 0.004, seg: 22 }));
      if (!o.dry) g.add(Cy(0.19, 0.19, 0.004, 0, 0, y0 + 0.27, 0, { mat: gmat(0x3a4a48, 0.8), ink: false, seg: 20 }));
      add(g, rod([-0.2, y0 + 0.33, 0.06], [0.24, y0 + 0.315, -0.05], 0.006, K.bamboo), Cy(0.03, 0.03, 0.05, K.bamboo, 0.24, y0 + 0.345, -0.05, { seg: 10 }));
      [[0.2, 0.18], [-0.18, -0.15], [0.12, -0.2]].forEach(([x, z], i) => g.add(lump(0.12, 0.03, 0.1, K.moss, x, 0.015, z, 313 + i, { detail: 1 })));
      return g;
    },
  });
  R('ishidoro', {
    name: '가스가식 석등', room: '3 정원', kind: 'floor', size: [0.66, 1.47, 0.58],
    desc: '정원의 화강암 春日形 灯籠(높이 1.47m): 六角 基礎, 節이 있는 竿, 中台, 창을 뚫은 火袋, 끝이 말린 蕨手 笠, 宝珠. 북쪽 면에 이끼. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), sm = stoneMat();
      add(g, Cy(0.26, 0.29, 0.14, 0, 0, 0.07, 0, { mat: sm, seg: 6 }), Cy(0.13, 0.22, 0.06, 0, 0, 0.17, 0, { mat: sm, seg: 6 }));
      add(g, Cy(0.08, 0.09, 0.5, 0, 0, 0.45, 0, { mat: sm, seg: 16 }), torus(0.085, 0.014, K.stone, 0, 0.45, 0, { rx: HP, ts: 16 }));
      add(g, Cy(0.22, 0.14, 0.12, 0, 0, 0.76, 0, { mat: sm, seg: 6 }), Cy(0.15, 0.15, 0.24, 0, 0, 0.94, 0, { mat: sm, seg: 6 }));
      [0, PI].forEach((a) => g.add(B(0.1, 0.12, 0.02, 0, Math.sin(a) * 0.12, 0.95, Math.cos(a) * 0.12, { mat: DARK, ink: false, ry: a })));
      add(g, Cy(0.05, 0.32, 0.17, 0, 0, 1.145, 0, { mat: sm, seg: 6 }));
      for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; g.add(Ba(0.025, K.stone, Math.cos(a) * 0.3, 1.09, Math.sin(a) * 0.3)); }
      add(g, Cy(0.06, 0.07, 0.05, 0, 0, 1.255, 0, { mat: sm, seg: 12 }), lathe([[0.06, 0], [0.07, 0.04], [0.05, 0.11], [0.02, 0.17], [0, 0.19]], 0, 0, 1.28, 0, { mat: sm, t: 0.003, seg: 14 }));
      [[0, 1.2, -0.18], [-0.1, 0.18, -0.2], [0.12, 0.8, -0.16]].forEach(([x, y, z], i) => g.add(lump(0.14, 0.05, 0.06, K.moss, x, y, z, 321 + i, { detail: 1 })));
      return g;
    },
  });
  function bonsaiPot(g, x, y, z, c, r0 = 0.12, h0 = 0.12) {
    add(g, lathe([[r0 * 0.75, 0], [r0, h0 * 0.15], [r0, h0 * 0.9], [r0 * 1.05, h0], [r0 * 0.9, h0], [r0 * 0.85, h0 * 0.4], [0, h0 * 0.4]], c, x, y, z, { t: 0.002, seg: 18 }), Cy(r0 * 0.88, r0 * 0.88, 0.008, K.soil, x, y + h0 * 0.86, z, { seg: 16, ink: false }));
  }
  R('uekidana', {
    name: '화분 선반(단풍 분재·국화·만년청)', room: '3 정원', kind: 'floor', size: [1.8, 1.48, 0.46],
    desc: '生垣 앞의 삼나무 2단 植木棚(1.8×0.9m). 위 칸에 **紅葉 분재**(가을이라 붉음) — 반년 전 床の間 화분에 있던 紅葉를 노파가 松으로 바꿔 심고 이쪽으로 내린 것(원작 1절의 紅葉→松을 공간으로 옮긴 게임 창작), 노란 국화 두 분, 万年青. 아래 칸에 빈 화분과 함석 물뿌리개. 상태: o.momiji=false 면 紅葉 분재 자리가 빈다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0x8a6a48;
      [[-0.85, -0.18], [-0.85, 0.18], [0.85, -0.18], [0.85, 0.18]].forEach(([x, z]) => g.add(B(0.05, 0.9, 0.05, w, x, 0.45, z)));
      [0.42, 0.88].forEach((y) => { add(g, B(1.8, 0.03, 0.42, w, 0, y, 0)); });
      if (o.momiji !== false) { bonsaiPot(g, -0.5, 0.895, 0, 0x5a3a28, 0.16, 0.1); const t = pineTree(0.48, 0.5, 333, { fol: 0xa8452c, folD: 0x7e3424, bark: 0x6a5a4a, barkD: 0x4e4236, round: true, r0: 0.018, levels: 5 }); t.position.set(-0.5, 0.98, 0); g.add(t); }
      [0.05, 0.4].forEach((x, i) => {
        bonsaiPot(g, x, 0.895, 0, 0x8a5a3a, 0.09, 0.13);
        g.add(rod([x, 1.0, 0], [x + 0.02, 1.25, 0.01], 0.004, 0x4a6a3a));
        for (let k = 0; k < 4; k++) g.add(Ba(0.035, i ? 0xd9b23a : 0xe0c24a, x + Math.cos(k * 1.6) * 0.06, 1.26 + (k % 2) * 0.04, Math.sin(k * 1.6) * 0.05, { ink: false }));
        g.add(lump(0.16, 0.08, 0.14, 0x4a6a3a, x, 1.1, 0, 335 + i, { detail: 1 }));
      });
      bonsaiPot(g, 0.72, 0.895, 0, 0x2f3a4a, 0.08, 0.11);
      for (let k = 0; k < 6; k++) { const a = k * 1.05; g.add(rod([0.72, 1.0, 0], [0.72 + Math.cos(a) * 0.1, 1.24, Math.sin(a) * 0.08], 0.008, 0x2f5a2a, { r2: 0.012 })); }
      add(g, Cy(0.1, 0.08, 0.12, 0x8a5a3a, -0.5, 0.495, 0, { seg: 14 }), Cy(0.1, 0.08, 0.12, 0x8a5a3a, -0.5, 0.6, 0, { seg: 14 }));
      add(g, Cy(0.09, 0.1, 0.2, K.nickel, 0.4, 0.535, 0, { seg: 14 }), rod([0.48, 0.5, 0], [0.62, 0.66, 0], 0.012, K.nickel), torus(0.06, 0.008, K.nickel, 0.4, 0.66, 0, { arc: PI, ts: 12 }));
      return g;
    },
  });
  R('niwa-matsu', {
    name: '정원 흑송', room: '3 정원', kind: 'floor', size: [1.9, 2.7, 0.99],
    desc: '정원 한가운데의 손질한 黒松(높이 약 2.7m): S자 줄기, 층층이 납작하게 다듬은 잎뭉치, 기울어진 가지를 받친 푸른 대나무 支柱 둘, 밑동의 이끼. 고증 추정. 상태 없음.',
    build: () => {
      const g = pineTree(2.6, 1.6, 51, { r0: 0.07, levels: 5 });
      add(g, rod([0.55, 0, 0.3], [0.5, 1.35, 0.12], 0.018, K.bambooG), rod([-0.5, 0, -0.35], [-0.42, 1.1, -0.2], 0.018, K.bambooG));
      [[0.2, 0.3], [-0.25, 0.2], [0.05, -0.3]].forEach(([x, z], i) => g.add(lump(0.35, 0.04, 0.3, K.moss, x, 0.02, z, 341 + i, { detail: 1 })));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 4. 斎藤의 셋방 / 7. 蕗屋의 하숙 — 책상·本箱·이부자리
  // ======================================================================
  function bookObj(w, h, d, c, o = {}) {      // 책 한 권(눕힘): 표지 상자 + 흰 면(책장)
    const g = new THREE.Group();
    add(g, B(w, h, d, c, 0, h / 2, 0, { t: 0.0012 }), B(w - 0.006, h * 0.8, d - 0.004, o.page || 0xe8e0c8, 0.004, h / 2, 0, { t: 0.0008, edges: false }));
    if (o.label) g.add(F(w * 0.6, d * 0.35, o.label, 0, h + 0.0005, 0));
    return g;
  }
  const photoTex = () => tex('imouto-photo', 96, 128, (x, w, h) => {
    const g0 = x.createLinearGradient(0, 0, 0, h); g0.addColorStop(0, '#b9a582'); g0.addColorStop(1, '#8a7656'); x.fillStyle = g0; x.fillRect(0, 0, w, h);
    x.fillStyle = '#3a2e22'; x.beginPath(); x.ellipse(w / 2, h * 0.32, 18, 20, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(w / 2, h * 0.2, 22, 14, 0, PI, 0); x.fill();
    x.fillStyle = '#d8c8a8'; x.beginPath(); x.ellipse(w / 2, h * 0.36, 12, 15, 0, 0, 7); x.fill();
    x.fillStyle = '#5a4a3a'; x.beginPath(); x.moveTo(w * 0.2, h); x.quadraticCurveTo(w / 2, h * 0.48, w * 0.8, h); x.fill();
    x.fillStyle = '#e8dcc0'; x.beginPath(); x.moveTo(w * 0.42, h * 0.54); x.lineTo(w * 0.5, h * 0.7); x.lineTo(w * 0.58, h * 0.54); x.fill();
  });
  const marzenTex = () => tex('maruzen-label', 128, 64, (x, w, h) => { x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a3a5a'; x.lineWidth = 3; x.strokeRect(4, 4, w - 8, h - 8); x.fillStyle = '#2a3a5a'; x.font = `bold 24px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('마루젠', w / 2, h / 2 - 8); x.font = `bold 13px ${FR}`; x.fillText('MARUZEN', w / 2, h / 2 + 16); });
  function lowDesk(o) {
    const g = new THREE.Group(), w = o.wood || 0x8a6a48, top = 0.34;
    add(g, B(0.9, 0.025, 0.45, w, 0, top - 0.0125, 0, { mat: grainMat('desk-' + (o.k || 'a'), o.k === 'b' ? '#6e5236' : '#8a6a48', '#4e3a26', { n: 22, wave: 2 }) }));
    [-1, 1].forEach((s) => add(g, B(0.025, top - 0.025, 0.42, w, s * 0.42, (top - 0.025) / 2, 0), B(0.03, 0.04, 0.45, K.sugiD, s * 0.42, 0.02, 0)));
    add(g, B(0.82, 0.02, 0.42, w, 0, 0.06, 0, { t: 0.002 }), B(0.4, 0.07, 0.42, w, -0.2, top - 0.06, -0.01, { t: 0.002 }), B(0.38, 0.06, 0.012, 0x7a5a3a, -0.2, top - 0.06, 0.205, { t: 0.0012 }), Ba(0.007, K.brass, -0.2, top - 0.06, 0.214, { ink: false }));
    return { g, top };
  }
  R('tsukue-saito', {
    name: '사이토의 앉은뱅이책상과 책상 위', room: '4 斎藤의 셋방', kind: 'floor', size: [0.9, 0.5, 0.45],
    desc: '하숙 학생의 낮은 座り机(0.9×0.45, 높이 0.34m, 서랍 하나). 책상 위: 소설 두 권(하나는 펼침), 「丸善」 라벨을 붙인 갈색 종이 꾸러미(기록표 21번 「本→丸善」), 누이의 사진(기록표 28번 「女→妹」), 잉크병과 펜. 사진·꾸러미는 연상 답에서 따온 **게임 창작**. 상태 없음.',
    build: () => {
      const { g, top } = lowDesk({ k: 'a' });
      const b1 = bookObj(0.13, 0.025, 0.19, 0x8a3a3a); b1.position.set(0.25, top, -0.08); b1.rotation.y = 0.15;
      const b2 = bookObj(0.14, 0.02, 0.2, 0x3a5a4a); b2.position.set(0.26, top + 0.025, -0.08); b2.rotation.y = 0.05;
      add(g, b1, b2);
      const op = tex('novel-open', 256, 192, (x, w, h) => { agePaper(x, w, h, '#ece4cf', 401, 3); for (let i = 0; i < 9; i++) { scribbleV(x, 236 - i * 13, 14, 160, 402 + i, 'rgba(30,26,22,.55)', 1); scribbleV(x, 112 - i * 13, 14, 160, 412 + i, 'rgba(30,26,22,.55)', 1); } x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(w / 2 - 1, 0, 2, h); });
      add(g, B(0.27, 0.012, 0.2, 0x5a4a6a, -0.05, top + 0.006, 0.06, { t: 0.001 }), F(0.26, 0.19, op, -0.05, top + 0.0125, 0.06));
      const pk = bookObj(0.16, 0.035, 0.22, 0xa88a5a, { page: 0xa88a5a, label: marzenTex() }); pk.position.set(-0.3, top, -0.1); pk.rotation.y = -0.2; g.add(pk);
      const fr = new THREE.Group(); add(fr, B(0.1, 0.13, 0.012, 0x3a2a1e, 0, 0.065, 0, { t: 0.0012 }), S(0.08, 0.105, photoTex(), 0, 0.066, 0.0065), rod([0, 0.04, -0.005], [0, 0.0, -0.05], 0.003, 0x3a2a1e));
      fr.position.set(0.05, top, -0.16); fr.rotation.y = -0.25; g.add(fr);
      add(g, lathe([[0.022, 0], [0.024, 0.04], [0.012, 0.05], [0.01, 0.06], [0, 0.06]], gmat(0x3a4a5a, 0.85), 0.36, top, 0.12, { t: 0.0015 }), rod([0.3, top + 0.006, 0.15], [0.42, top + 0.006, 0.17], 0.004, 0x1a1a1a));
      return g;
    },
  });
  R('tsukue-fukiya', {
    name: '후키야의 앉은뱅이책상과 책상 위', room: '7 蕗屋의 하숙', kind: 'floor', size: [0.9, 0.42, 0.45],
    desc: '蕗屋의 座り机(斎藤와 같은 꼴, 짙은 나무). 책상 위: 쌓아 둔 洋書 셋, 강의 노트, 잉크병과 펜, 몽당연필, 글씨 없는 원고용지 한 묶음(단어 목록은 남기지 않았다 — 원작 3절 가택수색 무소득). 『辞林』과 Münsterberg 洋書는 따로 둔다(`jirin`, `yosho`). 고증 추정. 상태 없음. userData.itemAt = 책상 가운데.',
    build: () => {
      const { g, top } = lowDesk({ k: 'b', wood: 0x6e5236 });
      [[0x2a2a3a, 0.024], [0x5a2a22, 0.03], [0x2a3a2a, 0.022]].forEach(([c, h], i) => { const b = bookObj(0.15, h, 0.22, c); b.position.set(0.3, top + [0, 0.024, 0.054][i], -0.06); b.rotation.y = (i - 1) * 0.08; g.add(b); });
      const nb = tex('note', 192, 256, (x, w, h) => { agePaper(x, w, h, '#efe9da', 421, 2); x.strokeStyle = 'rgba(80,100,150,.4)'; x.lineWidth = 1; for (let y = 30; y < h; y += 14) { x.beginPath(); x.moveTo(10, y); x.lineTo(w - 10, y); x.stroke(); } for (let i = 0; i < 9; i++) scribbleH(x, 16, 28 + i * 14, 120 + (i % 3) * 30, 422 + i, 'rgba(30,30,50,.55)', 1); });
      add(g, B(0.17, 0.008, 0.22, 0x3a3a4a, -0.15, top + 0.004, 0.05, { t: 0.001 }), F(0.165, 0.215, nb, -0.15, top + 0.0085, 0.05));
      add(g, B(0.25, 0.012, 0.35, 0xe6dcc0, -0.32, top + 0.006, -0.04, { t: 0.001, ry: 0.08 }));
      add(g, lathe([[0.022, 0], [0.024, 0.04], [0.012, 0.05], [0.01, 0.06], [0, 0.06]], gmat(0x2a2a3a, 0.85), 0.05, top, -0.15, { t: 0.0015 }), rod([0.0, top + 0.005, 0.15], [0.13, top + 0.005, 0.16], 0.004, 0x1a1a1a), rod([0.1, top + 0.004, 0.19], [0.16, top + 0.004, 0.18], 0.003, 0xb08d4a));
      return at(g, 0, top + 0.01, 0.05);
    },
  });
  R('honbako', {
    name: '포개는 책장(2단)', room: '4 斎藤의 방 / 7 蕗屋의 하숙', kind: 'floor', size: [0.62, 0.92, 0.3],
    desc: '학생의 오동나무 重ね本箱 두 단(한 단 0.6×0.45×0.28m), 옆에 쇠 손잡이. 앞이 트여 책등이 보인다. 고증 추정. 상태: o.owner \'saito\'(기본: 소설·화집 등 색이 고운 책, 위에 丸善 꾸러미) / \'fukiya\'(짙은 학술서와 洋書, 위에 잉크 얼룩).',
    build: (o = {}) => {
      const g = new THREE.Group(), fk = o.owner === 'fukiya', w = K.kiri;
      const pal = fk ? ['#2a2a3a', '#4a2a22', '#2a3a2a', '#3a3028', '#6a5a48', '#1e1e24'] : ['#8a3a3a', '#3a5a4a', '#c9a44a', '#5a4a6a', '#d8c8a8', '#6a8aa0'];
      [0, 0.45].forEach((y0, k) => {
        add(g, B(0.6, 0.02, 0.28, w, 0, y0 + 0.01, 0), B(0.6, 0.02, 0.28, w, 0, y0 + 0.44, 0), B(0.02, 0.43, 0.28, w, -0.29, y0 + 0.225, 0), B(0.02, 0.43, 0.28, w, 0.29, y0 + 0.225, 0), B(0.56, 0.43, 0.01, w, 0, y0 + 0.225, -0.135));
        add(g, B(0.56, 0.012, 0.26, w, 0, y0 + 0.225, 0), S(0.56, 0.2, spinesTex('hon-' + (fk ? 'f' : 's') + k, 431 + k * 7 + (fk ? 3 : 0), pal), 0, y0 + 0.125, 0.1), S(0.56, 0.2, spinesTex('hon-' + (fk ? 'f' : 's') + k + 'b', 433 + k * 5 + (fk ? 2 : 0), pal), 0, y0 + 0.335, 0.1));
        [-1, 1].forEach((s) => g.add(torus(0.025, 0.004, K.iron, s * 0.305, y0 + 0.3, 0, { ry: HP, arc: PI, rz: PI, ts: 10 })));
      });
      if (!fk) { const pk = bookObj(0.16, 0.03, 0.22, 0xa88a5a, { page: 0xa88a5a, label: marzenTex() }); pk.position.set(0.1, 0.9, 0); g.add(pk); }
      else g.add(F(0.12, 0.08, tex('ink-stain', 64, 48, (x, w, h) => { x.fillStyle = '#d6c39c'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(28,28,52,.75)'; x.beginPath(); x.ellipse(30, 24, 14, 9, 0.4, 0, 7); x.fill(); x.beginPath(); x.arc(46, 30, 3, 0, 7); x.fill(); }), 0.15, 0.9005, 0.05));
      return g;
    },
  });
  const weaveTex = (k, base, line) => tex('weave-' + k, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); x.strokeStyle = line; x.lineWidth = 2;
    for (let y = 0; y < h; y += 8) for (let xx = 0; xx < w; xx += 16) { x.beginPath(); x.moveTo(xx + ((y / 8) % 2) * 8, y); x.lineTo(xx + 8 + ((y / 8) % 2) * 8, y + 8); x.stroke(); }
    speck(x, w, h, 60, '#3a2a18', 2, k.length * 7, 0.05, 0.2);
  });
  R('yanagigori', {
    name: '버들고리', room: '4 斎藤의 셋방', kind: 'floor', size: [0.77, 0.32, 0.47],
    desc: '고리버들로 엮은 하숙생의 짐 상자(0.75×0.28×0.45m): 몸통에 뚜껑을 덮어씌우고 麻縄을 십자로 맸다. 가택수색 뒤 押入れ에서 끌어내 놓은 자리(게임 설정). 고증 추정. 상태: o.open 이면 뚜껑을 옆에 기대 두고 속에 개킨 옷이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), m = T.mat(0xffffff, { map: weaveTex('kori', '#b49a62', 'rgba(90,70,40,.5)') });
      g.add(B(0.75, 0.28, 0.45, 0xffffff, 0, 0.14, 0, { mat: m, t: 0.003 }));
      if (o.open) {
        add(g, B(0.68, 0.06, 0.38, 0x3a3448, 0, 0.27, 0, { t: 0.002 }), B(0.6, 0.05, 0.3, 0xd8cfbc, 0.02, 0.3, 0.01, { t: 0.002 }));
        const lid = B(0.77, 0.12, 0.47, 0xffffff, 0, 0, 0, { mat: m, t: 0.003 }); lid.position.set(0, 0.24, -0.3); lid.rotation.x = -1.2; g.add(lid);
      } else {
        add(g, B(0.77, 0.12, 0.47, 0xffffff, 0, 0.26, 0, { mat: m, t: 0.003 }), B(0.78, 0.13, 0.02, 0xc9b48a, 0, 0.26, 0, { t: 0.001 }), B(0.02, 0.13, 0.48, 0xc9b48a, 0, 0.26, 0, { t: 0.001 }), B(0.2, 0.004, 0.02, 0xc9b48a, 0, 0.322, 0, { ink: false }));
      }
      return g;
    },
  });
  const futonTex = (k) => tex('futon-' + k, 256, 256, (x, w, h) => {
    if (k === 'b') { x.fillStyle = '#3a4a6a'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 24) { x.fillStyle = 'rgba(220,210,190,.5)'; x.fillRect(i, 0, 3, h); x.fillRect(0, i, w, 3); } }
    else { x.fillStyle = '#7a4e3c'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(230,200,150,.35)'; for (let yy = 0; yy < h; yy += 40) for (let xx = 0; xx < w; xx += 40) { x.beginPath(); x.arc(xx + 20, yy + 20, 10, 0, 7); x.fill(); } }
    speck(x, w, h, 80, '#1a1410', 2, k.length * 13, 0.05, 0.15);
  });
  R('futon', {
    name: '이부자리(요·이불·베개)', room: '4 斎藤의 방 / 7 蕗屋의 하숙', kind: 'floor', size: [1.3, 0.19, 2.0],
    desc: '목면 敷布団(1.0×2.0m)과 머리 쪽을 접어 젖힌 掛布団(1.3×1.7m), 메밀껍질 枕에 흰 덮개. 원작 2절: 蕗屋는 사건 다음 날 아침 머리맡에 배달된 신문을 읽었다. 무늬는 고증 추정. 상태: o.folded 이면 세 겹으로 개켜 쌓는다(낮의 방).',
    build: (o = {}) => {
      const g = new THREE.Group(), mb = T.mat(0xffffff, { map: futonTex('b') }), ma = T.mat(0xffffff, { map: futonTex('a') });
      if (o.folded) {
        add(g, B(1.0, 0.12, 0.7, 0xffffff, 0, 0.06, 0, { mat: mb, t: 0.003 }), B(1.0, 0.13, 0.68, 0xffffff, 0, 0.185, 0, { mat: ma, t: 0.003 }), B(0.98, 0.12, 0.68, 0xffffff, 0, 0.31, 0, { mat: ma, t: 0.003 }));
        add(g, lump(0.42, 0.12, 0.2, 0xe8e2d4, 0, 0.42, 0, 451, { detail: 1, amp: 0.12 }));
        return g;
      }
      add(g, B(1.0, 0.07, 2.0, 0xffffff, 0, 0.035, 0, { mat: mb, t: 0.003 }), B(1.3, 0.07, 1.5, 0xffffff, 0, 0.105, 0.24, { mat: ma, t: 0.003 }), B(1.3, 0.05, 0.3, 0xffffff, 0, 0.165, -0.42, { mat: ma, t: 0.003, rx: -0.15 }));
      add(g, lump(0.42, 0.12, 0.2, 0xe8e2d4, 0, 0.1, -0.82, 452, { detail: 1, amp: 0.12 }));
      return at(g, 0, 0.08, -0.82);
    },
  });
  R('kusuri-saito', {
    name: '간유 병·체온계·약봉지', room: '4 斎藤의 셋방', kind: 'hand', size: [0.2, 0.13, 0.12],
    desc: '明智는 斎藤의 답(「嫌い→病気」「病気→肺病」)에서 평소 폐병을 두려워한다고 읽었다(원작 5절). 그 성격을 방에 남기는 **게임 창작** 소품: 갈색 유리 肝油 병(종이 라벨), 금속 통에 든 체온계(「檢温器」), 「内服藥」 약봉지. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, lathe([[0.026, 0], [0.028, 0.004], [0.028, 0.08], [0.02, 0.095], [0.011, 0.1], [0.011, 0.112], [0, 0.112]], gmat(0x5a3a1a, 0.9), -0.05, 0, 0, { t: 0.0015, seg: 16 }), Cy(0.013, 0.013, 0.018, 0x2a2a2a, -0.05, 0.12, 0, { seg: 12 }));
      const lb = tex('kanyu-label', 128, 96, (x, w, h) => { x.fillStyle = '#efe6cc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a2a20'; x.lineWidth = 3; x.strokeRect(4, 4, w - 8, h - 8); x.fillStyle = '#1d1a17'; x.font = `bold 34px ${FM}`; x.textAlign = 'center'; x.fillText('간유', w / 2, 50); x.font = `14px ${FM}`; x.fillText('자양 강장', w / 2, 78); });
      g.add(S(0.045, 0.034, lb, -0.05, 0.045, 0.0286));
      add(g, Cy(0.0075, 0.0075, 0.13, K.nickel, 0.04, 0.0075, 0.03, { rz: HP, seg: 10 }), Cy(0.009, 0.009, 0.02, 0x1a1a1a, 0.105, 0.0075, 0.03, { rz: HP, seg: 10 }));
      const ev = tex('yakutai', 96, 128, (x, w, h) => { x.fillStyle = '#f1ece0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a8352c'; x.lineWidth = 3; x.strokeRect(6, 6, w - 12, h - 12); vwrite(x, ['내복약'], { right: w / 2, top: 16, size: 26, lh: 1.15, color: '#a8352c', weight: 'bold' }); vwrite(x, ['하루 세 번'], { right: 22, top: 20, size: 12, lh: 1.05 }); });
      add(g, B(0.08, 0.004, 0.11, 0xf1ece0, 0.05, 0.002, -0.025, { t: 0.0008, ry: 0.3 }), F(0.078, 0.108, ev, 0.05, 0.0045, -0.025, { rz: -0.3 }));
      return g;
    },
  });
  const barsTex = (k, n, col) => tex('bars-' + k, 256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = col; for (let i = 0; i <= n; i++) x.fillRect(i * (w - 3) / n, 0, 3, h); x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); });
  R('torikago', {
    name: '대나무 새장과 카나리아', room: '4 斎藤의 셋방', kind: 'floor', size: [0.33, 0.4, 0.23],
    desc: '창가에 둔 대나무 和籠(0.32×0.3×0.22m): 가는 대나무 살, 나무 바닥 판, 앞 미닫이 문, 횃대 둘, 사기 모이 그릇, 위에 거는 고리. 노란 카나리아 한 마리. 기록표 20번 斎藤 「鳥→カナリヤ」(3.6초)에서 따온 **게임 창작**. 상태: o.bird=false 면 새가 없다(가택수색 뒤 맡겨짐).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 0.32, Hh = 0.3, D = 0.22, bt = barsTex('kago', 28, '#c9a870');
      add(g, B(W + 0.01, 0.03, D + 0.01, 0x8a6a48, 0, 0.015, 0), B(W, 0.012, D, 0x6a5038, 0, Hh + 0.036, 0));
      add(g, aSheet(W, Hh, bt, 0, 0.03 + Hh / 2, D / 2), aSheet(W, Hh, bt, 0, 0.03 + Hh / 2, -D / 2), aSheet(D, Hh, bt, -W / 2, 0.03 + Hh / 2, 0, { ry: HP }), aSheet(D, Hh, bt, W / 2, 0.03 + Hh / 2, 0, { ry: HP }));
      [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.012, Hh, 0.012, 0x8a6a48, sx * W / 2, 0.03 + Hh / 2, sz * D / 2, { t: 0.001 })));
      add(g, rod([-0.14, 0.12, 0], [0.14, 0.12, 0], 0.005, 0xa88a5a), rod([-0.14, 0.2, 0.04], [0.14, 0.2, 0.04], 0.005, 0xa88a5a), torus(0.025, 0.004, 0x6a5038, 0, Hh + 0.065, 0, { ts: 12 }));
      add(g, Cy(0.022, 0.018, 0.025, K.porcelain, 0.1, 0.045, -0.06, { seg: 12 }), Cy(0.022, 0.018, 0.025, K.porcelain, -0.1, 0.045, -0.06, { seg: 12 }));
      if (o.bird !== false) {
        const b = new THREE.Group(); const body = Ba(0.028, 0xe8c23a, 0, 0, 0); body.scale.set(1, 0.85, 1.4); add(b, body, Ba(0.018, 0xe8c23a, 0, 0.022, 0.03), B(0.02, 0.005, 0.05, 0xc9a42a, 0, -0.005, -0.055, { t: 0.001, rx: -0.4 }));
        add(b, M(new THREE.ConeGeometry(0.005, 0.012, 6), 0xd89a5a, 0, 0.022, 0.052, { rx: HP, t: 0.001 }), Ba(0.003, 0x111111, 0.012, 0.028, 0.04, { ink: false }), Ba(0.003, 0x111111, -0.012, 0.028, 0.04, { ink: false }));
        b.position.set(0.03, 0.155, 0); b.rotation.y = 0.6; g.add(b);
      }
      return g;
    },
  });

  // ======================================================================
  // 5. 神社 石垣길과 작은 공원 — 二절
  // ======================================================================
  R('ishigaki', {
    name: '신사의 오래된 돌담(2m 구간)', room: '5 神社 石垣길', kind: 'wall', size: [2.0, 1.66, 0.5],
    desc: '원작 2절: 노파 집에서 4~5町 떨어진 곳, 길을 따라 길게 이어지는 어느 神社의 오래된 石垣. 蕗屋는 그 틈에 잭나이프와 피 묻은 장갑을 떨어뜨려 넣었고 끝까지 발견되지 않았다. 높이 1.6m의 野面積み(자연석을 경사지게 쌓음), 이끼와 고사리, 위에 흙과 풀. 쌓는 법은 고증 추정. 상태: o.gap 이면 돌 하나가 빠진 듯 깊은 틈이 있다(안은 어둡고 비어 있다 — 원작대로 흉기 미발견).',
    build: (o = {}) => {
      const g = new THREE.Group(), r = rng(o.gap ? 511 : 512), cols = [K.stone, K.stoneD, 0x7e7a72, 0x9a958a];
      g.add(B(2.0, 1.55, 0.06, 0x3a3630, 0, 0.775, 0.03, { t: 0.003, edges: false }));
      const rows = [0.18, 0.55, 0.92, 1.28];
      rows.forEach((y, ri) => {
        let x = -1.0 + (ri % 2) * 0.12;
        while (x < 0.98) {
          const w = 0.32 + r() * 0.2, h = 0.3 + r() * 0.12, gap = o.gap && ri === 1 && x > 0.1 && x < 0.5;
          const cx = Math.min(x + w / 2, 1.0 - w / 2 + 0.02), z = 0.34 - ri * 0.06, cy = ri === 0 ? Math.max(y, h / 2) : y;
          if (gap) g.add(B(w * 0.6, h * 0.45, 0.2, 0, cx, cy, z - 0.06, { mat: DARK, ink: false }));
          else g.add(lump(w, h, 0.28, cols[Math.floor(r() * 4)], cx, cy, z, 520 + Math.floor(x * 50) + ri * 97, { detail: 1, amp: 0.2 }));
          x += w + 0.02;
        }
      });
      add(g, lump(2.0, 0.14, 0.3, 0x4a4030, 0, 1.56, 0.17, 541, { detail: 1, amp: 0.2 }));
      for (let i = 0; i < 7; i++) g.add(lump(0.16 + r() * 0.12, 0.05, 0.08, i % 2 ? K.moss : 0x4a5a32, -0.9 + r() * 1.8, 0.1 + r() * 1.4, 0.44 - Math.floor(r() * 4) * 0.06, 545 + i, { detail: 1 }));
      for (let i = 0; i < 5; i++) { const x0 = -0.8 + i * 0.4; g.add(rod([x0, 1.6, 0.18], [x0 + 0.06, 1.66, 0.3], 0.006, 0x4a6a32, { r2: 0.012 })); }
      return g;
    },
  });
  R('torii', {
    name: '돌 도리이', room: '5 神社 石垣길', kind: 'floor', size: [3.86, 3.48, 0.52],
    desc: '石垣이 끊긴 참배길 입구의 화강암 明神鳥居(높이 3.5m, 기둥 사이 2.4m): 亀腹 받침, 貫, 島木, 끝이 휘어 올라간 笠木, 額束에 비바람에 지워진 扁額. 원작은 어느 神社라고만 함 — 이름은 쓰지 않는다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), sm = stoneMat();
      [-1.2, 1.2].forEach((x) => add(g, lathe([[0.26, 0], [0.26, 0.06], [0.2, 0.2], [0.16, 0.24], [0, 0.24]], 0, x, 0, 0, { mat: sm, t: 0.004, seg: 20 }), Cy(0.15, 0.17, 3.0, 0, x, 1.7, 0, { mat: sm, seg: 18 })));
      add(g, B(3.0, 0.18, 0.13, 0, 0, 2.55, 0, { mat: sm }), B(3.1, 0.16, 0.26, 0, 0, 3.1, 0, { mat: sm }), B(0.16, 0.38, 0.14, 0, 0, 2.83, 0, { mat: sm }));
      add(g, B(2.5, 0.2, 0.34, 0, 0, 3.28, 0, { mat: sm }), B(0.74, 0.2, 0.34, 0, -1.55, 3.33, 0, { mat: sm, rz: -0.13 }), B(0.74, 0.2, 0.34, 0, 1.55, 3.33, 0, { mat: sm, rz: 0.13 }));
      const gaku = tex('gaku', 64, 128, (x, w, h) => { x.fillStyle = '#6e6a63'; x.fillRect(0, 0, w, h); speck(x, w, h, 140, '#3a3630', 2, 551, 0.1, 0.4); scribbleV(x, w / 2, 16, h - 34, 552, 'rgba(30,28,24,.35)', 5); });
      add(g, B(0.26, 0.46, 0.06, 0x6e6a63, 0, 2.84, 0.1), S(0.22, 0.42, gaku, 0, 2.84, 0.131));
      [[-1.2, 0.6], [1.2, 1.1]].forEach(([x, y], i) => g.add(lump(0.12, 0.25, 0.05, K.moss, x, y, -0.15, 553 + i, { detail: 1 })));
      return g;
    },
  });
  R('koen-bench', {
    name: '공원 벤치(무쇠 다리)', room: '5 작은 공원', kind: 'floor', size: [1.5, 0.82, 0.6],
    desc: '원작 2절: 蕗屋는 산책 때 늘 들르는 근처 작은 공원의 벤치에 앉아 아이들이 그네 타는 것을 한가로운 얼굴로 오래 보았다. 다이쇼 공원의 무쇠 옆틀에 떡갈나무 널 다섯 장. 생김새는 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), ir = 0x2e3230, wd = 0x8a6a48;
      [-0.68, 0.68].forEach((x) => {
        add(g, rod([x, 0, 0.22], [x, 0.44, 0.2], 0.022, ir), rod([x, 0, -0.22], [x, 0.44, -0.18], 0.022, ir), rod([x, 0.42, 0.24], [x, 0.42, -0.2], 0.02, ir), rod([x, 0.42, -0.2], [x, 0.82, -0.3], 0.02, ir));
        add(g, rod([x, 0.62, 0.26], [x, 0.62, -0.24], 0.018, ir), rod([x, 0.62, 0.26], [x, 0.42, 0.22], 0.016, ir));
      });
      for (let i = 0; i < 3; i++) g.add(B(1.5, 0.035, 0.11, wd, 0, 0.45, 0.16 - i * 0.13, { mat: grainMat('bench', '#8a6a48', '#5a4430', { n: 10 }) }));
      for (let i = 0; i < 2; i++) g.add(B(1.5, 0.1, 0.03, wd, 0, 0.58 + i * 0.13, -0.235 - i * 0.03, { rx: -0.25 }));
      return centerXZ(g);
    },
  });
  R('buranko', {
    name: '그네 두 자리', room: '5 작은 공원', kind: 'floor', size: [2.6, 2.35, 1.61],
    desc: '원작 2절의 「ブランコ」: 굵은 통나무 A자 틀 둘과 쇠 대들보, 쇠사슬 넷, 나무 앉음판 둘. 다이쇼 공원의 생김새는 고증 추정. 상태: o.swing 앉음판의 흔들림 각도(라디안, 기본 0 — 아이들이 탈 때 0.4 안팎).',
    build: (o = {}) => {
      const g = new THREE.Group(), wd = 0x6a5038, ir = 0x3a3a38, top = 2.28;
      [-1.2, 1.2].forEach((x) => add(g, rod([x, 0, 0.78], [x, top, 0], 0.06, wd, { seg: 10 }), rod([x, 0, -0.78], [x, top, 0], 0.06, wd, { seg: 10 }), rod([x, 0.9, 0.48], [x, 0.9, -0.48], 0.035, wd)));
      g.add(Cy(0.04, 0.04, 2.6, ir, 0, top + 0.02, 0, { rz: HP, seg: 12 }));
      [-0.55, 0.55].forEach((x, i) => {
        const S0 = new THREE.Group(), L = top - 0.42;
        add(S0, rod([-0.2, 0, 0], [-0.2, -L, 0], 0.007, ir), rod([0.2, 0, 0], [0.2, -L, 0], 0.007, ir), B(0.46, 0.04, 0.18, 0x8a6a48, 0, -L - 0.02, 0));
        S0.position.set(x, top, 0); S0.rotation.x = (o.swing || 0) * (i ? -0.7 : 1); g.add(S0);
      });
      return g;
    },
  });
  R('roten', {
    name: '잿날 장 방물 노점', room: '5 神社 石垣길(회상)', kind: 'floor', size: [1.52, 1.9, 1.04],
    desc: '원작 2절: 蕗屋는 「新しい大型の財布」와 「一挺のジャックナイフ」를 어느 縁日 露店에서, 가장 붐비는 시간·가장 붐비는 가게를 골라 正札대로 잔돈을 던지고 사라지며 샀다. 그 노점을 재구성한 **게임 창작**: 나무 상자 둘 위에 판자를 얹고 붉은 毛氈을 깔아 지갑·잭나이프·장갑·がま口·빗을 늘어놓았다. 물건마다 正札. 대나무 장대에 카바이드(アセチレン) 등. 상태: o.lit 이면 アセチレン 불꽃이 하얗게 탄다.',
    build: (o = {}) => {
      const g = new THREE.Group(), cr = 0x8a7258;
      [-0.5, 0.5].forEach((x) => g.add(B(0.5, 0.55, 0.6, cr, x, 0.275, 0.05)));
      add(g, B(1.5, 0.03, 0.75, 0x9a7a58, 0, 0.565, 0.05), B(1.52, 0.006, 0.77, 0x8a2a24, 0, 0.583, 0.05, { t: 0.001 }), B(1.52, 0.2, 0.006, 0x8a2a24, 0, 0.483, 0.437, { t: 0.001 }));
      const tag = (s) => tex('fuda-' + s, 32, 64, (x, w, h) => { x.fillStyle = '#f1ece0'; x.fillRect(0, 0, w, h); vwrite(x, [s], { right: 16, top: 4, size: 12, lh: 1.0 }); });
      [[-0.55, 0.2, 0x6b4026, '사십전'], [-0.35, 0.22, 0x4a2a1c, '사십전'], [-0.55, -0.05, 0x2a2420, '오십전']].forEach(([x, z, c, p], i) => {
        add(g, B(0.2, 0.03, 0.1, c, x, 0.601, z, { t: 0.0015 }), S(0.02, 0.04, tag(p), x + 0.12, 0.61, z + 0.04, { rx: -1.2 }));
      });
      [[0.0, 0.24], [0.1, 0.2], [0.2, 0.24]].forEach(([x, z], i) => add(g, B(0.11, 0.012, 0.02, i === 1 ? 0x5a4030 : 0x3a2a20, x, 0.592, z, { t: 0.001, ry: 0.2 }), B(0.015, 0.013, 0.021, K.brass, x - 0.05, 0.5925, z, { t: 0.0008, ry: 0.2 })));
      g.add(S(0.02, 0.04, tag('삼십전'), 0.3, 0.61, 0.28, { rx: -1.2 }));
      [[0.15, -0.05], [0.4, -0.05]].forEach(([x, z]) => add(g, B(0.09, 0.012, 0.12, 0x6a6660, x, 0.592, z, { t: 0.001 }), B(0.09, 0.012, 0.12, 0x6a6660, x + 0.03, 0.598, z + 0.02, { t: 0.001, ry: 0.3 })));
      add(g, Cy(0.04, 0.04, 0.06, 0x5a3a5a, 0.55, 0.61, 0.2, { rz: HP, seg: 12 }), B(0.12, 0.01, 0.04, 0x9a6a3a, 0.5, 0.592, 0.0));
      add(g, Cy(0.02, 0.025, 1.9, K.bamboo, -0.72, 0.95, -0.28, { seg: 10 }), rod([-0.72, 1.85, -0.28], [-0.1, 1.85, -0.1], 0.012, K.bamboo));
      add(g, Cy(0.03, 0.035, 0.12, 0x8a8478, -0.15, 1.7, -0.1, { seg: 12 }), rod([-0.15, 1.76, -0.1], [-0.15, 1.84, -0.1], 0.003, K.iron), Cy(0.004, 0.006, 0.03, K.brass, -0.15, 1.645, -0.1, { seg: 8 }));
      if (o.lit) g.add(glowBall(0.02, 0xfff6e0, -0.15, 1.615, -0.1));
      add(g, B(0.4, 0.3, 0.3, cr, 0.45, 0.15, -0.55 + 0.1));
      return centerXZ(g);
    },
  });
  R('jackknife', {
    name: '잭나이프(접힌 것)', room: '5 縁日 露店(같은 물건 견본)', kind: 'hand', size: [0.12, 0.013, 0.025],
    desc: '원작 2절: 「一挺のジャックナイフ」, 아무 표시 없는 흔한 물건. 실제 흉기는 끝까지 발견되지 않으므로, 게임에서는 縁日 露店에 늘어놓은 **같은 모양의 견본**으로만 보여 준다(피 묻은 모습은 만들지 않음). 길이 11cm의 검은 물소뿔 손잡이, 놋쇠 볼스터와 리벳, 끝에 고리, 날 등의 손톱 홈. 상태: o.open 이면 날(8cm)을 편다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.1, 0.011, 0.018, 0x2a2420, 0, 0.0055, 0, { t: 0.001 }), B(0.012, 0.012, 0.019, K.brass, -0.049, 0.006, 0, { t: 0.0008 }), B(0.012, 0.012, 0.019, K.brass, 0.049, 0.006, 0, { t: 0.0008 }));
      [-0.03, 0.03].forEach((x) => g.add(Cy(0.0018, 0.0018, 0.0125, K.brass, x, 0.006, 0, { seg: 6, ink: false })));
      g.add(torus(0.006, 0.0012, K.nickel, -0.06, 0.006, 0, { rx: HP, ts: 10 }));
      if (o.open) add(g, B(0.08, 0.002, 0.014, 0xb9bcc0, 0.094, 0.006, -0.002, { t: 0.0006 }), M(new THREE.ConeGeometry(0.007, 0.02, 3), 0xb9bcc0, 0.143, 0.006, -0.002, { rz: -HP, t: 0.0006 }));
      else add(g, B(0.09, 0.0025, 0.004, 0x9a9da0, 0, 0.0115, 0.006, { t: 0.0005 }), B(0.008, 0.001, 0.004, 0x2a2826, 0.02, 0.0128, 0.006, { ink: false }));
      return centerXZ(g);
    },
  });
  function glove(g, x0, z0, ry, mirror) {
    const p = new THREE.Group(), c = 0x6a6660, cD = 0x55524c, m = mirror ? -1 : 1;
    add(p, B(0.085, 0.016, 0.095, c, 0, 0.008, 0, { t: 0.0012 }));
    [-0.03, -0.01, 0.01, 0.03].forEach((x, i) => p.add(Cy(0.0095, 0.0095, [0.065, 0.075, 0.072, 0.06][i], c, x * m, 0.008, -0.047 - [0.065, 0.075, 0.072, 0.06][i] / 2, { rx: HP, seg: 8, t: 0.001 })));
    p.add(Cy(0.011, 0.011, 0.06, c, 0.05 * m, 0.008, -0.01, { rx: HP, rz: 0, seg: 8, t: 0.001 })); p.children[p.children.length - 1].rotation.set(HP, 0, 0.7 * m);
    add(p, B(0.09, 0.02, 0.05, cD, 0, 0.01, 0.07, { t: 0.0012 }));
    for (let i = 0; i < 4; i++) p.add(B(0.09, 0.021, 0.004, 0x4a4844, 0, 0.0105, 0.05 + i * 0.012, { ink: false }));
    p.position.set(x0, 0, z0); p.rotation.y = ry; g.add(p);
  }
  R('tebukuro', {
    name: '흔한 털실 장갑 한 켤레', room: '5 縁日 露店(같은 물건 견본)', kind: 'hand', size: [0.2, 0.022, 0.24],
    desc: '원작 2절: 蕗屋가 낀 「ありふれた手袋」(지문 방지). 실물은 피가 묻은 채 石垣 틈에 버려져 끝까지 발견되지 않았으므로, 게임에서는 露店의 견본(깨끗한 것)으로만 쓴다. 회색 털실 장갑, 손목에 고무뜨기. 재질은 고증 추정. 상태 없음.',
    build: () => { const g = new THREE.Group(); glove(g, -0.05, 0, 0.1, false); glove(g, 0.055, 0.01, -0.08, true); return centerXZ(g); },
  });

  // ======================================================================
  // 6. 관할 경찰서 습득물 창구 — 二·三절 (서양식 가구는 8·9에도 쓴다)
  // ======================================================================
  R('yotaku', {
    name: '관청 떡갈나무 탁자', room: '6 경찰서 / 8 심리시험실', kind: 'floor', size: [1.5, 0.74, 0.9],
    desc: '다이쇼 관청의 니스 칠 떡갈나무 탁자(1.5×0.9, 높이 0.74m): 돌림 다리 넷, 앞치마 판, 가운데 서랍 하나(놋쇠 손잡이). 고증 추정. 상태: o.baize 이면 윗면에 녹색 라사를 깐다.',
    build: (o = {}) => {
      const g = new THREE.Group(), top = 0.74;
      add(g, B(1.5, 0.035, 0.9, 0xffffff, 0, top - 0.0175, 0, { mat: grainMat('oak-top', '#7b5634', '#4e3420', { n: 34, wave: 3 }), t: 0.004 }));
      if (o.baize) g.add(B(1.36, 0.004, 0.76, K.felt, 0, top + 0.002, 0, { t: 0.001, edges: false }));
      add(g, B(1.38, 0.1, 0.025, K.oakD, 0, top - 0.085, 0.4), B(1.38, 0.1, 0.025, K.oakD, 0, top - 0.085, -0.4), B(0.025, 0.1, 0.78, K.oakD, 0.68, top - 0.085, 0), B(0.025, 0.1, 0.78, K.oakD, -0.68, top - 0.085, 0));
      add(g, B(0.5, 0.07, 0.01, K.oak, 0, top - 0.085, 0.414, { t: 0.0015 }), Ba(0.01, K.brass, 0, top - 0.085, 0.425, { ink: false }));
      [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0.022, 0], [0.026, 0.03], [0.02, 0.12], [0.03, 0.2], [0.022, 0.3], [0.028, 0.52], [0.032, 0.6], [0.03, 0.605], [0, 0.605]], K.oakD, sx * 0.68, 0, sz * 0.4, { t: 0.003, seg: 12 })));
      return at(g, 0, top, 0);
    },
  });
  R('mage-isu', {
    name: '곡목 의자', room: '6 경찰서 / 8 심리시험실', kind: 'floor', size: [0.43, 0.88, 0.48],
    desc: '쪄서 구부린 너도밤나무 의자(Thonet 14호 꼴, 다이쇼 일본에서도 만들어 관청·학교에 흔했다): 둥근 앉음판, 다리 넷과 다리 고리, 등받이의 굽은 고리와 안쪽 고리. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = 0x5a3a24, sy = 0.45;
      add(g, Cy(0.2, 0.2, 0.025, 0xb08a5a, 0, sy, 0, { seg: 24 }), torus(0.2, 0.012, c, 0, sy, 0, { rx: HP, ts: 24 }));
      [[-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(rod([sx * 0.13, sy, sz * 0.13], [sx * 0.19, 0, sz * 0.19], 0.014, c)));
      [-1, 1].forEach((sx) => g.add(tube([[sx * 0.14, 0, -0.2], [sx * 0.14, sy, -0.14], [sx * 0.13, 0.7, -0.2], [sx * 0.08, 0.86, -0.22], [0, 0.88, -0.225], [-sx * 0.0, 0.88, -0.225]], 0.013, c, { ts: 20 })));
      add(g, torus(0.17, 0.007, c, 0, 0.18, 0, { rx: HP, ts: 24 }), torus(0.1, 0.008, c, 0, 0.65, -0.19, { ts: 18, s: [1, 1.1, 1] }));
      return centerXZ(g);
    },
  });
  R('keisatsu-counter', {
    name: '경찰서 접수 창구(유실물계)', room: '6 관할 경찰서', kind: 'floor', size: [2.5, 1.42, 0.62],
    desc: '원작 2절: 蕗屋는 귀갓길에 경찰서에 들러 「今し方、この財布を拾ったのです」 하며 지갑을 신고했다. 다이쇼 목조 경찰서의 니스 칠 창구(높이 1.0m): 앞면 鏡板 넷, 두꺼운 윗판, 안쪽 낮은 선반, 세운 나무 표찰 「受附」「遺失物係」, 놋쇠 呼鈴, 잉크스탠드. 생김새는 고증 추정. 상태 없음. userData.itemAt = 창구 윗판 가운데.',
    build: () => {
      const g = new THREE.Group(), v = 0x6a4a30, vD = 0x4e3420, top = 1.0;
      add(g, B(2.4, top - 0.04, 0.05, v, 0, (top - 0.04) / 2, 0.25), B(2.5, 0.045, 0.62, 0xffffff, 0, top - 0.0225, 0.0, { mat: grainMat('counter', '#6a4a30', '#3e2a1a', { n: 30 }), t: 0.004 }));
      for (let i = 0; i < 4; i++) add(g, B(0.5, 0.6, 0.012, vD, -0.9 + i * 0.6, 0.48, 0.28, { t: 0.0015 }), B(0.44, 0.54, 0.008, 0x7a5638, -0.9 + i * 0.6, 0.48, 0.288, { t: 0.001 }));
      add(g, B(2.4, 0.03, 0.4, v, 0, 0.7, -0.08), B(2.4, 0.08, 0.05, vD, 0, 0.04, 0.26));
      const fuda = (k, s) => tex('fuda-' + k, 64, 192, (x, w, h) => { x.fillStyle = '#d8c8a0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2a1a'; x.lineWidth = 4; x.strokeRect(3, 3, w - 6, h - 6); vwrite(x, [s], { right: w / 2, top: 14, size: 34, lh: 1.12, weight: 'bold' }); });
      [[-0.9, '접수', 0.3], [0.6, '유실물계', 0.4]].forEach(([x, s, hh]) => add(g, B(0.11, hh, 0.02, 0xd8c8a0, x, top + hh / 2 + 0.03, 0.1, { t: 0.0015 }), S(0.1, hh - 0.01, fuda(s, s), x, top + hh / 2 + 0.03, 0.1105), B(0.16, 0.03, 0.08, v, x, top + 0.015, 0.1)));
      add(g, Cy(0.04, 0.045, 0.012, 0x2a2a2a, -0.4, top + 0.006, 0.15, { seg: 14 }), lathe([[0.035, 0], [0.033, 0.015], [0.02, 0.03], [0.006, 0.036], [0, 0.04]], K.brass, -0.4, top + 0.012, 0.15, { t: 0.002 }));
      add(g, B(0.2, 0.025, 0.1, K.oakD, 0.15, top + 0.0125, -0.1), lathe([[0.022, 0], [0.024, 0.035], [0.012, 0.045], [0, 0.045]], gmat(0x2a2a3a, 0.8), 0.1, top + 0.025, -0.1, { t: 0.0015 }), rod([0.2, top + 0.03, -0.1], [0.24, top + 0.13, -0.12], 0.004, 0x1a1a1a));
      return at(g, 0, top, 0.05);
    },
  });
  const ruledVTex = (k, cols, o = {}) => tex(k, o.w || 400, o.h || 560, (x, w, h) => {      // 붉은 괘선 세로 장부 한 면
    agePaper(x, w, h, o.base || '#ece4cf', o.seed || 601, 5);
    x.strokeStyle = o.rule || 'rgba(170,60,50,.55)'; x.lineWidth = 1;
    const cw = o.cw || 40, n = Math.floor((w - 24) / cw);
    for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(w - 12 - i * cw, 12); x.lineTo(w - 12 - i * cw, h - 12); x.stroke(); }
    (o.rows || []).forEach((ry) => { x.beginPath(); x.moveTo(12, ry); x.lineTo(w - 12, ry); x.stroke(); });
    if (o.head) o.head(x, w, h);
    cols.forEach(([s, i, c, sz, hand]) => vwrite(x, [s], { right: w - 12 - cw / 2 - i * cw, top: o.top || 20, size: sz || 17, lh: 1.04, color: c || '#1d1a17', hand: hand !== false, seed: 610 + i }));
    if (o.after) o.after(x, w, h);
  });
  R('shutoku-daicho', {
    name: '습득물 대장(펼침)', room: '6 관할 경찰서', kind: 'hand', size: [0.4, 0.022, 0.28],
    desc: '원작 3절: 사건 당일 「五千二百何十円」이 든 지갑이 노파 집에서 멀지 않은 「――町」에서 습득되었고, 신고자가 斎藤의 친구 蕗屋였다는 것을 담당자의 소홀로 한 달 동안 몰랐다. 그 기록을 플레이어가 찾는 장부(형식·번호·시각은 **게임 창작**, 금액 끝자리는 설계서 설정 「五千貳百四拾圓」): 붉은 괘선 和綴じ 縦帳, 인쇄 머리칸 「受理番號·月日·場所·物件·拾得者」, 오른쪽 면 洋傘 한 건, 왼쪽 면 蕗屋 건(빨간 줄 「多額」)과 다음 날 蟇口 한 건. 상태 없음.',
    build: () => {
      const head = (x, w) => { x.fillStyle = 'rgba(170,60,50,.12)'; x.fillRect(12, 12, w - 24, 34); };
      const Rp = ruledVTex('daicho-r', [['제312호 4일 전차 정류장 박쥐우산 한 자루', 1]], { head, cw: 46, rows: [46], top: 54 });
      const Lp = ruledVTex('daicho-l', [['제313호 5일 오후 3시 반쯤 ――정 길가', 1, '#1d1a17', 17], ['지갑 한 개 든 돈 금 오천이백사십 엔정', 2, '#1d1a17', 17], ['백 엔권 사십팔 매 십 엔권 사십사 매', 3, '#1d1a17', 17], ['습득자 후키야 세이이치로 오후 4시 10분 신고', 4, '#1d1a17', 17], ['고액', 5, '#a8352c', 22], ['제314호 6일 ――다리목 똑딱이 지갑', 6], ['금 삼 엔 이십 전 습득자 ――', 7]], { head, cw: 46, rows: [46], top: 54, seed: 602, after: (x) => { x.strokeStyle = '#a8352c'; x.lineWidth = 2; x.beginPath(); x.moveTo(330, 50); x.lineTo(330, 500); x.stroke(); } });
      const g = new THREE.Group();
      add(g, B(0.4, 0.012, 0.28, 0x3a3428, 0, 0.006, 0, { t: 0.0015 }), B(0.19, 0.008, 0.27, 0xece4cf, 0.098, 0.016, 0, { t: 0.001 }), B(0.19, 0.008, 0.27, 0xece4cf, -0.098, 0.016, 0, { t: 0.001 }));
      add(g, F(0.188, 0.266, Rp, 0.098, 0.0204, 0), F(0.188, 0.266, Lp, -0.098, 0.0204, 0));
      return g;
    },
  });
  R('uketorisho', {
    name: '습득물 수령증(부본)', room: '6 관할 경찰서', kind: 'hand', size: [0.14, 0.001, 0.2],
    desc: '원작 2절: 성명·금액 등을 적어 넣은 인쇄된 「受取証見たいなもの」. 1년 뒤 분실자가 나오지 않으면 습득자의 것이 된다는 蕗屋의 계산을 증명하는 종이. 인쇄 문구·서식은 **게임 창작**(고증 추정): 「拾得物件受取證」, 物件 「財布壹個（在中金五千貳百四拾圓）」, 拾得者 「蕗屋清一郎」, 「大正十三年十一月五日」, 「――警察署」의 붉은 署印. 상태 없음.',
    build: () => {
      const t = tex('uketori', 280, 400, (x, w, h) => {
        agePaper(x, w, h, '#efe8d4', 621, 3);
        x.strokeStyle = '#3a4a6a'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 1; x.strokeRect(16, 16, w - 32, h - 32);
        vwrite(x, ['습득물 수령증'], { right: w - 40, top: 30, size: 26, lh: 1.1, color: '#2a3450', weight: 'bold' });
        vwrite(x, ['하나 물건', '위와 같이 받음'], { right: w - 80, top: 34, size: 15, step: 120, lh: 1.05, color: '#2a3450' });
        vwrite(x, ['지갑 한 개 금 오천이백사십 엔정'], { right: w - 110, top: 60, size: 15, lh: 1.02, hand: true, seed: 622 });
        vwrite(x, ['다이쇼 십삼 년 십일월 오일'], { right: 110, top: 34, size: 14, lh: 1.04, hand: true, seed: 623 });
        vwrite(x, ['――경찰서'], { right: 80, top: 170, size: 16, lh: 1.06, color: '#2a3450' });     // 받음 줄과 겹치지 않게 아래로, 끝에 서인이 걸친다
        vwrite(x, ['습득자 후키야 세이이치로 님'], { right: 46, top: 40, size: 15, lh: 1.05, hand: true, seed: 624 });
        x.fillStyle = 'rgba(180,50,40,.72)'; x.fillRect(58, 250, 48, 48); x.fillStyle = '#efe8d4'; x.font = `bold 14px ${FM}`; x.textAlign = 'center'; x.fillText('경찰', 82, 268); x.fillText('서인', 82, 288);
      });
      return grp(F(0.14, 0.2, t, 0, 0.0006, 0));
    },
  });
  R('saifu', {
    name: '새 대형 지폐 지갑', room: '6 경찰서 / 5 露店(견본)', kind: 'hand', size: [0.2, 0.036, 0.105],
    desc: '원작 2절: 「新しい大型の財布」, 아무 표시 없는 흔한 물건. 蕗屋가 오른쪽 주머니에 넣어 두었다가 화분 밑에서 꺼낸 지폐 반을 넣고 「습득물」로 신고했다(3절: 「五千二百何十円」). 새 소가죽 두 겹 札入れ(접어서 20×10.5cm), 박음질, 덮개 끝의 놋쇠 단추. 생김새는 고증 추정. 상태: o.open 이면 펼쳐서 속의 지폐가 보인다, o.full=false 면 빈 지갑(얇다).',
    build: (o = {}) => {
      const g = new THREE.Group(), c = K.leather, full = o.full !== false, st = tmat('stitch', 128, 64, (x, w, h) => { x.fillStyle = '#6b4026'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(230,210,170,.6)'; x.setLineDash([4, 3]); x.lineWidth = 1.5; x.strokeRect(5, 5, w - 10, h - 10); speck(x, w, h, 40, '#3a2010', 1.5, 631, 0.05, 0.2); });
      if (o.open) {
        add(g, B(0.2, 0.006, 0.21, 0xffffff, 0, 0.003, 0, { mat: st, t: 0.001 }), B(0.19, 0.012, 0.095, 0x5a3420, 0, 0.009, 0.05, { t: 0.001 }));
        if (full) { const s = billStack('hyaku', 48); s.position.set(0, 0.006, -0.05); s.scale.set(1.12, 1, 0.92); s.rotation.y = 0.0; g.add(s); }
        return g;
      }
      const th = full ? 0.016 : 0.006;
      add(g, B(0.2, th, 0.105, 0xffffff, 0, th / 2, 0, { mat: st, t: 0.0012 }), B(0.2, th, 0.105, 0xffffff, 0, th * 1.5 + 0.002, 0, { mat: st, t: 0.0012 }));
      add(g, Cy(th + 0.001, th + 0.001, 0.2, c, 0, th + 0.001, -0.052, { rz: HP, seg: 10, t: 0.001 }), B(0.06, 0.004, 0.05, 0x5a3420, 0, 2 * th + 0.004, 0.03, { t: 0.0008 }), Cy(0.006, 0.006, 0.004, K.brass, 0, 2 * th + 0.007, 0.045, { seg: 10, t: 0.0006 }));
      return centerXZ(g);
    },
  });
  R('shihei', {
    name: '지폐 묶음(일본은행 태환권)', room: '6 관할 경찰서', kind: 'hand', size: [0.18, 0.0065, 0.11],
    desc: '습득물로 보관 중인 지폐. 원작은 권종을 말하지 않는다 — 百圓券과 拾圓券으로 정함(게임 설정: 百圓 48장 + 拾圓 44장 = 5,240圓). 노파는 지폐 번호를 적어 두지 않았다(원작 3절). 도안은 고증 추정: 테두리 무늬, 「日本銀行兌換券」 「百圓」 「此券引換ニ金貨百圓相渡可申候」, 초상 자리는 실루엣, 붉은 인장 둘, 記號番號. 상태: o.kind \'hyaku\'(기본) / \'juu\', o.n 장수(기본 48).',
    build: (o = {}) => centerXZ(billStack(o.kind || 'hyaku', o.n || 48, { loose: true })),
  });
  R('haramaki', {
    name: '사이토의 복대(압수품)', room: '6 관할 경찰서', kind: 'hand', size: [0.36, 0.04, 0.23],
    desc: '원작 2절: 斎藤는 시체를 발견하고 화분 속 나머지 돈을 「腹巻」에 넣었다가 그 자리 신체검사로 발각되어 체포되었다. 갈색 털실 腹巻(납작하게 놓으면 34×20cm)에 지폐 묶음 끝이 비어져 나오고, 麻紐로 단 押收品 꼬리표 「證第壹號」(**게임 창작**). 상태: o.money=false 면 돈을 뺀 빈 腹巻.',
    build: (o = {}) => {
      const g = new THREE.Group(), km = T.mat(0xffffff, { map: tex('knit', 128, 128, (x, w, h) => { x.fillStyle = '#7a5a3a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(40,26,14,.45)'; x.lineWidth = 2; for (let xx = 0; xx < w; xx += 8) for (let y = 0; y < h; y += 8) { x.beginPath(); x.moveTo(xx, y); x.lineTo(xx + 4, y + 8); x.lineTo(xx + 8, y); x.stroke(); } }) });
      add(g, B(0.34, 0.022, 0.2, 0xffffff, 0, 0.011, 0, { mat: km, t: 0.0015 }), B(0.34, 0.024, 0.02, 0x6a4a30, 0, 0.012, 0.095, { t: 0.001 }), B(0.34, 0.024, 0.02, 0x6a4a30, 0, 0.012, -0.095, { t: 0.001 }));
      if (o.money !== false) { const s = billStack('hyaku', 40); s.position.set(0.1, 0.012, 0.03); s.rotation.y = -0.3; g.add(s); const s2 = billStack('juu', 30); s2.position.set(0.12, 0.018, 0.0); s2.rotation.y = -0.15; g.add(s2); }
      const tg = tex('shoko-tag', 64, 128, (x, w, h) => { agePaper(x, w, h, '#e2d6b8', 641, 3); x.fillStyle = '#1d1a17'; x.beginPath(); x.arc(w / 2, 12, 5, 0, 7); x.fill(); vwrite(x, ['증 제1호', '복대 하나'], { right: 44, top: 26, size: 14, step: 22 }); });
      add(g, B(0.05, 0.002, 0.1, 0xe2d6b8, -0.14, 0.024, 0.06, { t: 0.0006, ry: 0.4 }), F(0.048, 0.098, tg, -0.14, 0.0256, 0.06, { rz: -0.4 }), rod([-0.15, 0.025, 0.02], [-0.12, 0.02, -0.06], 0.0012, 0xc9b48a));
      return centerXZ(g);
    },
  });
  function clockFace(hh, mm) {
    return tex('dial-' + hh + '-' + mm, 256, 256, (x, w, h) => {
      x.fillStyle = '#efe9d8'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill(); x.strokeStyle = '#2a2420'; x.lineWidth = 4; x.stroke();
      x.fillStyle = '#1d1a17'; x.font = `bold 26px ${FR}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i * PI / 6 - HP; x.fillText(s, 128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); });
      for (let i = 0; i < 60; i++) { const a = i * PI / 30; x.fillRect(128 + Math.cos(a) * 116 - 1, 128 + Math.sin(a) * 116 - 1, i % 5 ? 2 : 4, i % 5 ? 2 : 4); }
      const ha = ((hh % 12) + mm / 60) * PI / 6 - HP, ma = mm * PI / 30 - HP;
      x.strokeStyle = '#1d1a17'; x.lineCap = 'round'; x.lineWidth = 7; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(ha) * 60, 128 + Math.sin(ha) * 60); x.stroke();
      x.lineWidth = 4; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(ma) * 92, 128 + Math.sin(ma) * 92); x.stroke();
      x.fillStyle = '#b08d4a'; x.beginPath(); x.arc(128, 128, 7, 0, 7); x.fill();
    });
  }
  R('kakedokei', {
    name: '팔각 괘종시계', room: '6 경찰서 / 8 시험실', kind: 'wall', size: [0.37, 0.7, 0.11],
    desc: '관청 벽의 팔각 振り子 시계(머리 지름 0.37m, 높이 0.7m): 니스 칠 케이스, 로마 숫자 文字盤, 유리 창 너머 놋쇠 추. 중심 높이 약 2.0m. 고증 추정. 상태: o.time \'HH:MM\'(기본 \'16:10\' — 습득 신고 무렵, 게임 설정).',
    build: (o = {}) => {
      const g = new THREE.Group(), v = 0x4a2e1c, [hh, mm] = String(o.time || '16:10').split(':').map(Number);
      add(g, M(new THREE.CylinderGeometry(0.185, 0.185, 0.1, 8), v, 0, 2.0, 0.05, { rx: HP, t: 0.004 }), Cy(0.14, 0.14, 0.012, 0xb08d4a, 0, 2.0, 0.104, { rx: HP, seg: 24, t: 0.002 }), S(0.26, 0.26, clockFace(hh, mm), 0, 2.0, 0.1112));
      add(g, B(0.22, 0.36, 0.09, v, 0, 1.66, 0.045, { t: 0.003 }), B(0.13, 0.22, 0.004, 0, 0, 1.66, 0.092, { mat: GLASS, ink: false }), Cy(0.035, 0.035, 0.006, K.brass, 0, 1.6, 0.06, { rx: HP, seg: 16 }), rod([0, 1.78, 0.06], [0, 1.61, 0.06], 0.002, K.brassD));
      add(g, B(0.24, 0.03, 0.1, v, 0, 1.47, 0.05));
      return g;
    },
  });
  R('nagaisu', {
    name: '대기용 긴 의자', room: '6 관할 경찰서', kind: 'floor', size: [1.8, 0.86, 0.5],
    desc: '경찰서 受附 앞의 삼나무 긴 의자(1.8m): 앉음판, 등널 둘, 팔걸이, 다리 여섯과 발 받침 가로대. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = 0x7a5a3c, wD = 0x5a4028;
      add(g, B(1.8, 0.04, 0.4, w, 0, 0.42, 0.03), B(1.8, 0.12, 0.025, w, 0, 0.62, -0.2, { rx: -0.1 }), B(1.8, 0.1, 0.025, w, 0, 0.79, -0.215, { rx: -0.1 }));
      [-0.85, 0, 0.85].forEach((x) => add(g, B(0.05, 0.4, 0.05, wD, x, 0.2, 0.18), B(0.05, 0.84, 0.05, wD, x, 0.42, -0.2, { rx: -0.08 })));
      [-0.88, 0.88].forEach((x) => g.add(B(0.05, 0.03, 0.42, wD, x, 0.62, 0.0)));
      g.add(B(1.7, 0.03, 0.03, wD, 0, 0.1, 0.0));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 7. 蕗屋의 하숙 — 二·四절
  // ======================================================================
  R('jirin', {
    name: '『사림』(사전)', room: '7 蕗屋의 하숙', kind: 'hand', size: [0.165, 0.062, 0.225],
    desc: '원작 4절: 蕗屋는 병을 핑계로 하숙에 틀어박혀 『辞林』 수만 단어를 하나도 빠짐없이 조사해 질문받을 만한 말을 전부 뽑아 적고, 1주일 동안 신경을 "연습"했다. 판은 원문에 없음 — 金澤庄三郎 編 三省堂판(1907년 초판)으로 보고 菊判(15.5×22.5cm) 두께 6cm의 짙은 붉은 천 장정, 금박 제목 「辭林」으로 정함(고증 추정). 상태: o.open 이면 펼쳐 「う」 항목 면이 보인다, o.marked 이면 그 면의 「うゑきばち【植木鉢】」 등에 연필 점(게임 창작 — 원작에서 가택수색은 무소득이었으므로 기본은 표시 없음).',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x5a2a22;
      if (o.open) {
        const pg = tex('jirin-page' + (o.marked ? '-m' : ''), 600, 440, (x, w, h) => {
          agePaper(x, w, h, '#ebe3cc', 701, 5);
          x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(w / 2 - 2, 0, 4, h);
          const ent = [['화병', 0], ['화분', 1], ['화사', 0], ['화살', 0], ['화상', 0], ['화석', 0]];
          ent.forEach(([s, m], i) => {
            const cx = w - 30 - i * 44;
            vwrite(x, [s], { right: cx, top: 18, size: 17, lh: 1.02, weight: 'bold' }); scribbleV(x, cx - 18, 26, h - 50, 702 + i, 'rgba(30,26,22,.5)', 1);
            if (m && o.marked) { x.strokeStyle = 'rgba(60,60,70,.8)'; x.lineWidth = 2; x.beginPath(); x.arc(cx, 12, 6, 0, 7); x.stroke(); }
          });
          for (let i = 0; i < 6; i++) { const cx = w / 2 - 30 - i * 44; vwrite(x, [['운동', '운명', '운반', '운석', '운송', '운수'][i]], { right: cx, top: 18, size: 17, lh: 1.02, weight: 'bold' }); scribbleV(x, cx - 18, 26, h - 50, 712 + i, 'rgba(30,26,22,.5)', 1); }
        });
        add(g, B(0.33, 0.01, 0.225, c, 0, 0.005, 0, { t: 0.0012 }), B(0.155, 0.025, 0.215, 0xe8e0c8, 0.081, 0.0225, 0, { t: 0.001, rz: 0.03 }), B(0.155, 0.025, 0.215, 0xe8e0c8, -0.081, 0.0225, 0, { t: 0.001, rz: -0.03 }));
        g.add(F(0.32, 0.212, pg, 0, 0.0366, 0));
        return g;
      }
      const cv = tex('jirin-cover', 256, 360, (x, w, h) => { x.fillStyle = '#5a2a22'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#2a1410', 1.5, 721, 0.1, 0.3); x.strokeStyle = '#b8974a'; x.lineWidth = 4; x.strokeRect(20, 20, w - 40, h - 40); x.lineWidth = 1.5; x.strokeRect(28, 28, w - 56, h - 56); vwrite(x, ['사림'], { right: w / 2, top: 90, size: 64, lh: 1.15, color: '#c9a44a', weight: 'bold' }); });
      const sp = tex('jirin-spine', 64, 360, (x, w, h) => { x.fillStyle = '#4e241e'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8974a'; x.fillRect(0, 20, w, 3); x.fillRect(0, h - 23, w, 3); vwrite(x, ['사림'], { right: w / 2, top: 50, size: 34, lh: 1.15, color: '#c9a44a', weight: 'bold' }); vwrite(x, ['가나자와 쇼자부로'], { right: w / 2, top: 150, size: 13, lh: 1.05, color: '#c9a44a' }); vwrite(x, ['산세이도'], { right: w / 2, top: 282, size: 13, lh: 1.05, color: '#c9a44a' }); });
      add(g, B(0.155, 0.004, 0.225, c, 0.005, 0.002, 0, { t: 0.001 }), B(0.155, 0.004, 0.225, c, 0.005, 0.06, 0, { t: 0.001 }), B(0.15, 0.054, 0.215, 0xe6dcc2, 0.008, 0.031, 0, { t: 0.001, edges: false }));
      add(g, Cy(0.031, 0.031, 0.225, c, -0.074, 0.031, 0, { rx: HP, seg: 14, t: 0.001 }), F(0.15, 0.22, cv, 0.005, 0.0625, 0));
      const spm = S(0.06, 0.22, sp, -0.1055, 0.031, 0);      // 책등: 글 윗변이 책 윗변(−z), 면은 −x를 봄
      spm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0))); g.add(spm);
      return centerXZ(g);
    },
  });
  R('shinbun', {
    name: '사건 다음 날 아침 신문(사회면)', room: '7 蕗屋의 하숙', kind: 'hand', size: [0.41, 0.004, 0.27],
    desc: '원작 2절: 다음 날 아침 머리맡에 배달된 신문 사회면에서 蕗屋는 斎藤가 혐의자로 체포된 것을 알았다(분수에 맞지 않는 대금 소지). 네 겹으로 접은 신문, 세로쓰기 기사. 신문 이름은 쓰지 않고, 기사 문구는 **게임 창작**: 「山の手の老婆殺し」 「同家の下宿學生拘引さる」 「腹巻に大金」, 날짜 「大正十三年十一月六日（木曜日）」. 상태 없음.',
    build: () => {
      const t = tex('shinbun', 820, 540, (x, w, h) => {
        agePaper(x, w, h, '#e6dfcc', 731, 6, '110,100,80');
        x.fillStyle = '#2a2622'; x.fillRect(10, 10, w - 20, 3); x.font = `15px ${FM}`; x.textAlign = 'left'; x.fillText('다이쇼 13년 11월 6일 (목요일)', 20, 32); x.fillRect(10, 42, w - 20, 2);
        for (let c = 0; c < 46; c++) { const cx = w - 20 - c * 17; if (c >= 4 && c <= 14) continue; scribbleV(x, cx, 56, 210, 740 + c, 'rgba(30,26,22,.6)', 1.3); scribbleV(x, cx, 300, 220, 790 + c, 'rgba(30,26,22,.6)', 1.3); }
        x.fillRect(10, 284, w - 20, 1.5);
        vwrite(x, ['야마노테 노파 살해'], { right: w - 110, top: 60, size: 30, lh: 1.04, weight: 'bold', font: FG });
        vwrite(x, ['그 집 하숙생 구인'], { right: w - 160, top: 66, size: 20, lh: 1.02, weight: 'bold' });
        vwrite(x, ['복대에 거금'], { right: w - 200, top: 66, size: 22, lh: 1.04, weight: 'bold', font: FG });
        x.fillStyle = 'rgba(60,56,50,.45)'; x.fillRect(w - 255, 300, 90, 110); speck(x, 90, 110, 0, '#000', 1, 1);
      });
      return grp(B(0.41, 0.003, 0.27, 0xe6dfcc, 0, 0.0015, 0, { t: 0.0008, edges: false }), F(0.41, 0.27, t, 0, 0.0034, 0));
    },
  });
  R('hakozen', {
    name: '상자 밥상과 아침상', room: '7 蕗屋의 하숙', kind: 'floor', size: [0.33, 0.27, 0.33],
    desc: '원작 2절: 경찰서에서 돌아와 늦은 아침을 먹으며 식사를 가져온 하숙 女中에게 사건 이야기를 들려주었다. 검은 칠 箱膳(뚜껑을 뒤집어 상으로 씀) 위에 밥공기, 뚜껑 덮인 된장국 그릇, 단무지 접시, 젓가락. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), u = K.urushi;
      add(g, B(0.33, 0.2, 0.33, u, 0, 0.1, 0, { t: 0.003 }), B(0.34, 0.025, 0.34, u, 0, 0.2125, 0, { t: 0.003 }), B(0.3, 0.004, 0.3, 0x2a1a14, 0, 0.227, 0, { ink: false }));
      add(g, lathe([[0.03, 0], [0.045, 0.015], [0.058, 0.055], [0.055, 0.056], [0, 0.01]], 0xece6d6, -0.06, 0.225, 0.05, { t: 0.0015 }), lump(0.09, 0.03, 0.09, 0xf4f0e6, -0.06, 0.275, 0.05, 751, { detail: 1, amp: 0.2 }));
      add(g, lathe([[0.03, 0], [0.045, 0.012], [0.055, 0.05], [0, 0.05]], 0x5a1a14, 0.06, 0.225, 0.05, { t: 0.0015 }), lathe([[0.056, 0], [0.05, 0.02], [0.02, 0.03], [0, 0.03]], 0x5a1a14, 0.06, 0.275, 0.05, { t: 0.0015 }));
      add(g, Cy(0.045, 0.04, 0.012, 0xe8e2d4, 0.02, 0.231, -0.08, { seg: 16 }), B(0.05, 0.008, 0.02, 0xd9b23a, 0.0, 0.241, -0.08, { t: 0.001 }), B(0.05, 0.008, 0.02, 0xd9b23a, 0.04, 0.241, -0.075, { t: 0.001 }));
      add(g, rod([-0.13, 0.23, -0.1], [-0.13, 0.23, 0.12], 0.003, 0x6a4a30), rod([-0.12, 0.23, -0.1], [-0.12, 0.23, 0.12], 0.003, 0x6a4a30));
      return g;
    },
  });
  R('mantle-kakubo', {
    name: '학생 망토와 사각모(벽 가로대에 걸림)', room: '7 蕗屋의 하숙', kind: 'wall', size: [0.96, 1.2, 0.33],
    desc: '원작 2절: 범행 당일 蕗屋는 변장 없이 대학 「正服正帽」 위에 学生マント를 입었다(지나가는 걸 들켜도 "산책"으로 설명). 長押의 나무못에 건 검은 나사 学生マント(무릎 길이, 목 고리), 옆 못에 검은 角帽(사각 윗판, 챙, 놋쇠 徽章 — 학교 이름은 원작대로 「――大学」이라 그리지 않음). 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = K.wool;
      add(g, Cy(0.012, 0.012, 0.07, K.sugiD, -0.15, 1.9, 0.035, { rx: HP, seg: 8 }), Cy(0.012, 0.012, 0.07, K.sugiD, 0.3, 1.82, 0.035, { rx: HP, seg: 8 }));
      g.add(M(new THREE.LatheGeometry([[0.44, -1.05], [0.42, -1.02], [0.34, -0.7], [0.22, -0.25], [0.12, -0.02], [0.06, 0]].map(([r, h]) => new THREE.Vector2(r, h)), 28), w, -0.15, 1.87, 0.16, { s: [1, 1, 0.34], t: 0.004 }));
      add(g, Cy(0.07, 0.065, 0.06, w, -0.15, 1.86, 0.16, { seg: 18 }), B(0.008, 0.9, 0.01, 0x0e0e10, -0.15, 1.35, 0.31, { ink: false }), torus(0.012, 0.002, K.brassD, -0.15, 1.85, 0.21, { ts: 10 }));
      const cap = new THREE.Group();
      add(cap, Cy(0.1, 0.1, 0.07, K.cap, 0, 0, 0, { seg: 20 }), B(0.24, 0.015, 0.24, K.cap, 0, 0.045, 0, { ry: PI / 4, t: 0.002 }), Ba(0.012, K.cap, 0, 0.055, 0, { ink: false }));
      const brim = Cy(0.1, 0.1, 0.008, 0x0e0e10, 0, -0.03, 0.07, { seg: 20 }); brim.scale.set(1, 1, 0.55); cap.add(brim);
      cap.add(Cy(0.012, 0.012, 0.003, K.brass, 0, 0.0, 0.1, { rx: HP, seg: 10, t: 0.0008 }));
      cap.position.set(0.3, 1.72, 0.12); cap.rotation.x = -1.1; g.add(cap);
      return g;
    },
  });
  R('yosho', {
    name: '심리학 양서 두 권(뮌스터베르크)', room: '7 蕗屋의 하숙 / 9 판사 서재', kind: 'hand', size: [0.36, 0.04, 0.21],
    desc: '원작 4절: 蕗屋는 여러 책으로 심리시험을 너무 잘 알았다. 5절: 明智는 ミュンスターベルヒ(Münsterberg)와 デ・キロス를 들어 심리시험의 약점을 말했다. 덮인 한 권은 짙은 녹색 천 장정에 금박 「ON THE WITNESS STAND / MÜNSTERBERG」(1908), 펼친 한 권은 영어 본문과 장 제목 「TRACES OF EMOTIONS」(장 이름은 고증 추정 — 확인 필요). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const cv = tex('yosho-cover', 256, 360, (x, w, h) => { x.fillStyle = '#2f3e30'; x.fillRect(0, 0, w, h); speck(x, w, h, 160, '#141a14', 1.5, 761, 0.1, 0.3); x.strokeStyle = '#b8974a'; x.lineWidth = 3; x.strokeRect(16, 16, w - 32, h - 32); x.fillStyle = '#c9a44a'; x.textAlign = 'center'; x.font = `bold 24px ${FR}`; x.fillText('ON THE', w / 2, 110); x.fillText('WITNESS STAND', w / 2, 140); x.font = `18px ${FR}`; x.fillText('MÜNSTERBERG', w / 2, 290); });
      const b = bookObj(0.15, 0.03, 0.21, 0x2f3e30); b.position.set(0.09, 0, 0); g.add(b); g.add(F(0.146, 0.206, cv, 0.09, 0.0306, 0));
      const pg = tex('yosho-page', 512, 360, (x, w, h) => {
        agePaper(x, w, h, '#ece6d4', 762, 4); x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(w / 2 - 2, 0, 4, h);
        x.fillStyle = '#1d1a17'; x.textAlign = 'center'; x.font = `bold 16px ${FR}`; x.fillText('TRACES OF EMOTIONS', w * 0.75, 50);
        for (let i = 0; i < 16; i++) scribbleH(x, 24, 40 + i * 19, 200, 763 + i, 'rgba(30,26,22,.55)', 1);
        for (let i = 0; i < 13; i++) scribbleH(x, w / 2 + 24, 90 + i * 19, 200, 783 + i, 'rgba(30,26,22,.55)', 1);
      });
      add(g, B(0.29, 0.008, 0.2, 0x3a2a22, -0.07, 0.004, 0.0, { t: 0.001, ry: 0.12 }), B(0.28, 0.008, 0.19, 0xece6d4, -0.07, 0.012, 0.0, { t: 0.0008, ry: 0.12 }), F(0.28, 0.19, pg, -0.07, 0.0165, 0, { rz: 0.12 }));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 8. 地方裁判所 심리시험실 — 三·四·五절 (시험 장면은 원작에서 생략, 기구는 4절 열거)
  // ======================================================================
  const smokeTex = (k, traces) => tex('smoke-' + k, 512, 160, (x, w, h) => {
    x.fillStyle = '#151413'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#2a2826', 2, 801, 0.2, 0.5);
    traces.forEach(([y0, amp, per, kind, seed, marks]) => {
      const r = rng(seed); x.strokeStyle = '#e8e4da'; x.lineWidth = 1.3; x.beginPath();
      for (let px = 0; px <= w; px += 2) {
        const ph = (px % per) / per, dist = marks && marks.some((m) => Math.abs(px - m) < 30) ? 1.8 + r() : 1;
        const yv = kind === 'pulse' ? (ph < 0.12 ? -ph / 0.12 : ph < 0.3 ? -1 + (ph - 0.12) / 0.18 * 1.3 : 0.3 - (ph - 0.3) * 0.43) : Math.sin(ph * PI * 2);
        x.lineTo(px, y0 + yv * amp * dist + (r() - 0.5) * 0.8);
      }
      x.stroke();
      if (marks) marks.forEach((m, i) => { x.fillStyle = '#e8e4da'; x.fillRect(m, h - 14, 1.5, 10); x.font = `10px ${FR}`; x.fillText(String(i + 1), m + 3, h - 4); });
    });
    x.strokeStyle = 'rgba(232,228,218,.7)'; x.lineWidth = 1; x.beginPath(); for (let px = 0; px < w; px += 20) { x.moveTo(px, h - 22); x.lineTo(px, h - 18); } x.stroke();   // 시간 표지(1초)
  });
  R('kymograph', {
    name: '그을음 종이 드럼 기록계와 마레 탐부르', room: '8 심리시험실', kind: 'floor', size: [0.38, 0.54, 0.25],
    desc: '원작 4절 Sphygmograph(맥박)·Pneumograph(호흡)의 기록을 받는 장치: 검은 칠 시계태엽 받침, 그을음 종이를 감은 놋쇠 드럼(지름 15cm), 받침대에 마레 탐부르 둘과 긴 기록 바늘, 1초 시간 표지기, 고무관. 5절의 「脈搏の記録」이 여기서 나온다. 생김새는 고증 추정(기종 미기재). 상태: o.running 이면 드럼이 돌아간 자세(기록선이 바늘 아래로), o.blank 이면 기록 전의 깨끗한 煤紙.',
    build: (o = {}) => {
      const g = new THREE.Group(), blk = 0x1e1d1b;
      add(g, B(0.26, 0.11, 0.2, blk, 0, 0.055, 0, { t: 0.003 }), B(0.27, 0.012, 0.21, K.brassD, 0, 0.116, 0, { t: 0.002 }), Cy(0.012, 0.012, 0.03, K.brass, 0.1, 0.07, 0.105, { rx: HP, seg: 10 }), B(0.05, 0.012, 0.012, K.brass, -0.08, 0.13, 0.09, { t: 0.001 }));
      add(g, Cy(0.006, 0.006, 0.23, K.nickel, 0, 0.235, 0, { seg: 8 }));
      const drum = Cy(0.075, 0.075, 0.15, 0, 0, 0.215, 0, { mat: T.mat(0xffffff, { map: smokeTex(o.blank ? 'blank' : 'drum', o.blank ? [] : [[50, 10, 46, 'pulse', 811], [100, 14, 180, 'resp', 812]]) }), seg: 28, t: 0.002 });
      drum.rotation.y = o.running ? 1.2 : 0; g.add(drum);
      add(g, Cy(0.078, 0.078, 0.006, K.brass, 0, 0.142, 0, { seg: 28 }), Cy(0.078, 0.078, 0.006, K.brass, 0, 0.288, 0, { seg: 28 }));
      add(g, Cy(0.008, 0.008, 0.42, K.nickel, -0.19, 0.33, 0.03, { seg: 8 }), Cy(0.05, 0.055, 0.015, blk, -0.19, 0.12, 0.03, { seg: 14 }));
      [0.25, 0.19].forEach((y, i) => {
        add(g, B(0.04, 0.015, 0.02, K.brassD, -0.17, y, 0.03, { t: 0.001 }), Cy(0.024, 0.024, 0.014, K.brass, -0.13, y, 0.03, { seg: 16 }), Cy(0.022, 0.022, 0.002, 0x7a3a2a, -0.13, y + 0.008, 0.03, { seg: 16, ink: false }));
        g.add(rod([-0.13, y + 0.012, 0.03], [-0.005, y + 0.012 - 0.006, 0.075], 0.0012, 0xb9b8b0, { ink: false }));
        g.add(tube([[-0.13, y - 0.01, 0.03], [-0.16, y - 0.06, 0.08], [-0.22, 0.13, 0.12], [-0.23, 0.0, 0.14]], 0.004, K.rubber, { ts: 16 }));
      });
      add(g, B(0.03, 0.025, 0.02, blk, -0.15, 0.155, 0.06, { t: 0.001 }), rod([-0.135, 0.155, 0.06], [-0.01, 0.152, 0.075], 0.001, 0xb9b8b0, { ink: false }));
      return centerXZ(g);
    },
  });
  R('sphygmograph', {
    name: '더전 맥박계', room: '8 심리시험실', kind: 'hand', size: [0.16, 0.05, 0.12],
    desc: '원작 4절 「Sphygmograph(맥박의 높낮이와 빠르기)」. 손목에 대는 놋쇠 맥박계: 요골 동맥에 닿는 용수철 패드, 지렛대와 기록 바늘, 煤紙 띠를 끌고 가는 시계태엽 손잡이, 손목에 감는 무명 띠. 생김새는 Dudgeon식으로 정함(고증 추정). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.12, 0.012, 0.045, K.brass, 0, 0.018, 0, { t: 0.0012 }), B(0.04, 0.03, 0.04, K.brassD, -0.04, 0.035, 0, { t: 0.0012 }), Cy(0.009, 0.009, 0.012, K.brass, -0.04, 0.056, 0, { seg: 12 }));
      add(g, Cy(0.01, 0.012, 0.01, 0x8a7a5a, 0.01, 0.007, 0, { seg: 12 }), rod([-0.02, 0.03, 0.01], [0.07, 0.04, 0.01], 0.0015, K.nickel), B(0.09, 0.002, 0.018, K.smoke, 0.03, 0.026, -0.012, { t: 0.0005 }));
      add(g, B(0.16, 0.003, 0.03, 0xd8cfb8, 0, 0.0015, 0.045, { t: 0.0006 }), B(0.16, 0.003, 0.03, 0xd8cfb8, 0, 0.0015, -0.045, { t: 0.0006 }), B(0.02, 0.004, 0.018, K.brassD, 0.07, 0.003, 0.045, { t: 0.0006 }));
      return centerXZ(g);
    },
  });
  R('pneumograph', {
    name: '호흡 벨트', room: '8 심리시험실', kind: 'hand', size: [0.59, 0.04, 0.12],
    desc: '원작 4절 「Pneumograph(호흡의 깊이와 빠르기)」. 가슴에 감는 주름 고무관(길이 16cm)과 놋쇠 마개, 무명 띠, 탐부르로 가는 고무관 한 사리. 생김새는 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), pts = [];
      for (let i = 0; i <= 16; i++) pts.push([i % 2 ? 0.022 : 0.018, i * 0.01]);
      g.add(lathe(pts, K.rubber, 0, 0, 0, { rz: HP, seg: 14, t: 0.0015 }));
      g.children[0].position.set(-0.08, 0.022, 0);
      add(g, Cy(0.02, 0.02, 0.012, K.brass, -0.165, 0.022, 0, { rz: HP, seg: 12 }), Cy(0.02, 0.02, 0.012, K.brass, 0.005, 0.022, 0, { rz: HP, seg: 12 }));
      add(g, B(0.16, 0.003, 0.035, 0xd8cfb8, -0.25, 0.0015, 0.0, { t: 0.0006 }), B(0.16, 0.003, 0.035, 0xd8cfb8, 0.09, 0.0015, 0.0, { t: 0.0006 }));
      add(g, torus(0.055, 0.004, K.rubber, 0.2, 0.006, 0.03, { rx: HP, ts: 18 }), torus(0.05, 0.004, K.rubber, 0.2, 0.014, 0.03, { rx: HP, ts: 18 }), tube([[0.01, 0.022, 0], [0.08, 0.01, 0.04], [0.15, 0.01, 0.03]], 0.004, K.rubber));
      return centerXZ(g);
    },
  });
  R('galvanometer', {
    name: '반사경 갈바노미터와 램프 눈금자', room: '8 심리시험실', kind: 'floor', size: [0.8, 0.47, 0.32],
    desc: '원작 4절 「Galvanometer(손바닥의 미세한 발한)」. 나무 판 위에: 세 발 수평나사 받침과 유리통에 든 반사경 갈바노미터(코일·작은 거울·비틀림 머리), 그 빛을 받는 램프 집과 젖빛 눈금자(0을 가운데로 좌우 50), 르클랑셰 전지 유리병, 놋쇠 플러그 저항 상자, 손에 쥐는 놋쇠 원통 전극 둘. 생김새는 고증 추정. 상태: o.lit 이면 램프가 켜지고 눈금자에 밝은 점, o.deflect(−1~1) 점의 위치(땀이 나면 흔들린다).',
    build: (o = {}) => {
      const g = new THREE.Group(), wd = 0x6a4a30;
      add(g, B(0.78, 0.02, 0.3, wd, 0, 0.01, 0, { mat: grainMat('galv-base', '#6a4a30', '#3e2a1a', { n: 14 }), t: 0.002 }));
      const gx = -0.24;
      [0, 2.1, 4.2].forEach((a) => add(g, Cy(0.006, 0.006, 0.03, K.brass, gx + Math.cos(a) * 0.06, 0.035, Math.sin(a) * 0.06, { seg: 8 }), Cy(0.012, 0.012, 0.006, K.brass, gx + Math.cos(a) * 0.06, 0.05, Math.sin(a) * 0.06, { seg: 10 })));
      add(g, Cy(0.075, 0.075, 0.012, K.brassD, gx, 0.055, 0, { seg: 20 }), lathe([[0.055, 0], [0.055, 0.22], [0.0, 0.22]], 0, gx, 0.061, 0, { mat: GLASS, ink: false, seg: 20 }), Cy(0.058, 0.058, 0.012, K.brass, gx, 0.287, 0, { seg: 20 }));
      add(g, B(0.05, 0.07, 0.03, 0x5a2a22, gx, 0.14, 0, { t: 0.001 }), rod([gx, 0.175, 0], [gx, 0.285, 0], 0.0008, 0xd8d4c8, { ink: false }), Cy(0.009, 0.009, 0.002, 0, gx, 0.2, 0.012, { rx: HP, mat: lmat(0xd8e0e4), ink: false, seg: 12 }));
      add(g, Cy(0.015, 0.015, 0.025, K.brass, gx, 0.305, 0, { seg: 12 }), Ba(0.012, K.brass, gx, 0.325, 0));
      const sx = 0.2;
      add(g, Cy(0.05, 0.055, 0.012, 0x2a2826, sx, 0.026, -0.05, { seg: 14 }), Cy(0.007, 0.007, 0.42, K.nickel, sx, 0.23, -0.05, { seg: 8 }));
      const sc = tex('galv-scale', 512, 48, (x, w, h) => { x.fillStyle = '#efece2'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d1a17'; for (let i = -50; i <= 50; i++) { const px = w / 2 + i * 4.8; x.fillRect(px, 0, 1, i % 10 ? (i % 5 ? 8 : 12) : 18); if (i % 10 === 0) { x.font = `12px ${FR}`; x.textAlign = 'center'; x.fillText(String(Math.abs(i)), px, 34); } } });
      add(g, B(0.52, 0.05, 0.008, 0xefece2, sx, 0.42, -0.03, { t: 0.001 }), S(0.5, 0.045, sc, sx, 0.42, -0.0255));
      add(g, B(0.07, 0.09, 0.07, 0x2a2826, sx, 0.33, -0.03, { t: 0.0015 }), Cy(0.012, 0.012, 0.05, 0x2a2826, sx, 0.4, -0.05, { seg: 10 }), B(0.003, 0.02, 0.004, o.lit ? 0xffeab0 : 0x0e0e0e, sx, 0.33, 0.006, { ink: false }));
      if (o.lit) { const d = Math.max(-1, Math.min(1, o.deflect || 0)); add(g, T.glow(0xfff2c0, 0.012, 0.03, 0.002, sx + d * 0.24, 0.42, -0.02), glowBall(0.008, 0xfff2c0, sx, 0.33, 0.012)); }
      add(g, lathe([[0.045, 0], [0.045, 0.13], [0.04, 0.14], [0, 0.14]], 0, 0.0, 0.02, -0.08, { mat: gmat(0xbfd0cc, 0.4), ink: false, seg: 16 }), Cy(0.025, 0.025, 0.12, 0x5a4a3a, 0.0, 0.09, -0.08, { seg: 12 }), Cy(0.006, 0.006, 0.17, 0x8a8a8a, 0.025, 0.11, -0.08, { seg: 6 }));
      add(g, B(0.15, 0.05, 0.08, 0x4a2e1c, 0.02, 0.045, 0.08), B(0.13, 0.008, 0.02, K.brass, 0.02, 0.074, 0.08, { t: 0.001 }));
      for (let i = 0; i < 5; i++) g.add(Cy(0.005, 0.004, 0.025, 0x1a1a1a, -0.03 + i * 0.025, 0.088, 0.08, { seg: 8 }));
      [[-0.06, 0.13], [0.06, 0.13]].forEach(([x, z]) => add(g, Cy(0.014, 0.014, 0.1, K.brass, x - 0.3, 0.034, z, { rz: HP, seg: 12 }), tube([[x - 0.25, 0.034, z], [x - 0.15, 0.04, z - 0.05], [0.0, 0.07, 0.08]], 0.0025, 0x6a2a22)));
      return centerXZ(g);
    },
  });
  R('chronoscope', {
    name: '히프 크로노스코프(벽 받침)', room: '8 심리시험실', kind: 'wall', size: [0.3, 0.86, 0.26],
    desc: '원작 4절: 질문에서 대답까지의 시간을 「ある装置」로 정확히 기록 — 기록표의 반응 시간(0.6~6.2초, 0.1초 단위)을 잰 장치로 정한 전기 시계(Hipp chronoscope). 벽 선반(높이 1.35m) 위 유리 상자 안에 태엽 장치와 문자판 둘(위 1/1000초, 아래 1/10초), 꼭대기 전자석 코일 둘, 선반 아래로 늘어진 추와 사슬, 음성 키·電鍵으로 가는 전선. 생김새는 고증 추정. 상태: o.running 이면 바늘이 돈 자세(아래 판 0.6초 — 「植木鉢→松」).',
    build: (o = {}) => {
      const g = new THREE.Group(), wd = 0x5a3a24, y0 = 1.35;
      add(g, B(0.3, 0.03, 0.26, wd, 0, y0, 0.13), B(0.04, 0.16, 0.2, wd, 0, y0 - 0.095, 0.1, { t: 0.002 }), B(0.3, 0.2, 0.02, wd, 0, y0 - 0.08, 0.01));
      const dial = (k, n, val) => tex('chrono-' + k + (o.running ? '-r' : ''), 128, 128, (x, w, h) => {
        x.fillStyle = '#efece2'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.strokeStyle = '#1d1a17'; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#1d1a17'; x.font = `11px ${FR}`; x.textAlign = 'center'; x.textBaseline = 'middle';
        for (let i = 0; i < n; i++) { const a = i / n * PI * 2 - HP; x.fillRect(64 + Math.cos(a) * 54 - 1, 64 + Math.sin(a) * 54 - 1, 2, 2); if (i % (n / 10) === 0) x.fillText(String(i / (n / 10)), 64 + Math.cos(a) * 42, 64 + Math.sin(a) * 42); }
        const a = (o.running ? val : 0) * PI * 2 - HP; x.strokeStyle = '#7a1a14'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50); x.stroke();
      });
      add(g, B(0.2, 0.012, 0.16, K.brassD, 0, y0 + 0.021, 0.13, { t: 0.001 }), B(0.14, 0.24, 0.08, 0x2a2826, 0, y0 + 0.15, 0.11, { t: 0.002 }));
      add(g, S(0.09, 0.09, dial('top', 100, 0.0), 0, y0 + 0.21, 0.152), S(0.09, 0.09, dial('bot', 100, 0.06), 0, y0 + 0.1, 0.152));
      add(g, B(0.2, 0.32, 0.16, 0, 0, y0 + 0.187, 0.13, { mat: GLASS, ink: false, shadow: false }));
      [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.008, 0.32, 0.008, K.brass, sx * 0.1, y0 + 0.187, 0.13 + sz * 0.08, { t: 0.0008 })));
      add(g, B(0.21, 0.012, 0.17, K.brassD, 0, y0 + 0.353, 0.13, { t: 0.001 }), Cy(0.022, 0.022, 0.06, 0x6a2a22, -0.04, y0 + 0.39, 0.13, { seg: 12 }), Cy(0.022, 0.022, 0.06, 0x6a2a22, 0.04, y0 + 0.39, 0.13, { seg: 12 }));
      add(g, rod([0.05, y0, 0.16], [0.05, y0 - 0.3, 0.16], 0.002, K.iron), Cy(0.025, 0.025, 0.1, K.brass, 0.05, y0 - 0.36, 0.16, { seg: 14 }));
      add(g, tube([[-0.08, y0 + 0.02, 0.21], [-0.12, y0 - 0.1, 0.24], [-0.13, y0 - 0.45, 0.2]], 0.003, 0x6a2a22), tube([[-0.06, y0 + 0.02, 0.21], [-0.1, y0 - 0.12, 0.25], [-0.1, y0 - 0.45, 0.22]], 0.003, 0x2a3a5a));
      return g;
    },
  });
  R('onken', {
    name: '음성 키와 전신 키', room: '8 심리시험실', kind: 'floor', size: [0.33, 0.21, 0.15],
    desc: '반응 시간을 재는 두 스위치(고증 추정): 판사가 자극어를 말하며 누르는 電鍵(놋쇠 지렛대·에보나이트 손잡이)과, 피험자가 대답하면 목소리로 접점이 떨어지는 깔때기꼴 음성 키(얇은 막과 접점 나사). 전선은 크로노스코프로 간다. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), wd = 0x4a2e1c;
      add(g, B(0.14, 0.02, 0.08, wd, -0.09, 0.01, 0), B(0.11, 0.008, 0.016, K.brass, -0.09, 0.03, 0, { t: 0.001, rz: 0.06 }), Cy(0.012, 0.014, 0.018, K.ebon, -0.035, 0.044, 0, { seg: 12 }), Cy(0.006, 0.006, 0.01, K.brass, -0.14, 0.03, 0, { seg: 8 }));
      add(g, Cy(0.04, 0.045, 0.015, wd, 0.1, 0.0075, 0, { seg: 16 }), Cy(0.006, 0.006, 0.1, K.nickel, 0.1, 0.065, 0, { seg: 8 }));
      g.add(lathe([[0.012, 0], [0.02, 0.02], [0.05, 0.06], [0.055, 0.062], [0.052, 0.064], [0.0, 0.064]], K.brass, 0.1, 0.115, 0, { rx: -HP * 0.8, seg: 18, t: 0.0015 }));
      add(g, B(0.03, 0.03, 0.03, 0x2a2826, 0.1, 0.12, -0.01, { t: 0.001 }), Cy(0.004, 0.004, 0.02, K.brass, 0.1, 0.14, -0.02, { seg: 6 }));
      add(g, tube([[-0.14, 0.02, -0.04], [-0.05, 0.01, -0.07], [0.06, 0.01, -0.06], [0.16, 0.005, -0.07]], 0.0025, 0x6a2a22), tube([[0.08, 0.12, -0.02], [0.12, 0.03, -0.07], [0.16, 0.005, -0.06]], 0.0025, 0x2a3a5a));
      return centerXZ(g);
    },
  });
  function stopwatchTex(sec) {
    return tex('stopwatch-' + sec, 256, 256, (x, w, h) => {
      x.fillStyle = '#f1eee6'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill();
      x.fillStyle = '#1d1a17'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i < 300; i++) { const a = i / 300 * PI * 2 - HP, L = i % 10 ? (i % 5 ? 5 : 8) : 13; x.save(); x.translate(128 + Math.cos(a) * (120 - L / 2), 128 + Math.sin(a) * (120 - L / 2)); x.rotate(a); x.fillRect(-L / 2, -0.5, L, i % 10 ? 1 : 2); x.restore(); }
      x.font = `bold 15px ${FR}`; for (let s = 0; s < 30; s += 2) { const a = s / 30 * PI * 2 - HP; x.fillText(String(s || 30), 128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); }
      x.strokeStyle = '#1d1a17'; x.lineWidth = 1.2; x.beginPath(); x.arc(128, 170, 24, 0, 7); x.stroke(); x.font = `9px ${FR}`; [0, 5, 10].forEach((m, i) => { const a = i / 3 * PI * 2 - HP; x.fillText(String(m || 15), 128 + Math.cos(a) * 16, 170 + Math.sin(a) * 16); });
      x.font = `10px ${FR}`; x.fillText('1/10 Sec.', 128, 84);
      const a = sec / 30 * PI * 2 - HP; x.strokeStyle = '#1d1a17'; x.lineWidth = 2; x.beginPath(); x.moveTo(128 - Math.cos(a) * 20, 128 - Math.sin(a) * 20); x.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); x.stroke();
      x.beginPath(); x.moveTo(128, 170); x.lineTo(128, 152); x.stroke(); x.fillStyle = '#1d1a17'; x.beginPath(); x.arc(128, 128, 4, 0, 7); x.fill();
    });
  }
  R('stopwatch', {
    name: '1/10초 스톱워치', room: '8 심리시험실', kind: 'hand', size: [0.056, 0.017, 0.074],
    desc: '반응 시간 보조 측정용 니켈 회중 스톱워치(지름 5.2cm): 30초 한 바퀴에 1/10초 눈금 300칸, 15분 보조 문자판, 용두 겸 단추, 고리. 기록표의 0.1초 단위와 맞춘 고증 추정(기종 미기재). 상태: o.sec 바늘 위치(초, 기본 0.6 — 「植木鉢→松」 蕗屋 0.6초).',
    build: (o = {}) => {
      const g = new THREE.Group(), sec = o.sec != null ? o.sec : 0.6;
      add(g, Cy(0.026, 0.026, 0.012, K.nickel, 0, 0.006, 0, { seg: 28, t: 0.001 }), torus(0.025, 0.0018, K.nickel, 0, 0.0125, 0, { rx: HP, ts: 28 }));
      g.add(F(0.048, 0.048, stopwatchTex(sec), 0, 0.0122, 0));
      add(g, M(new THREE.SphereGeometry(0.025, 20, 8, 0, PI * 2, 0, 0.5), GLASS, 0, 0.0085, 0, { ink: false, s: [1, 0.4, 1] }));
      add(g, Cy(0.0025, 0.0025, 0.006, K.nickel, 0, 0.006, -0.029, { rx: HP, seg: 8 }), Cy(0.005, 0.005, 0.006, K.nickel, 0, 0.006, -0.034, { rx: HP, seg: 12 }), torus(0.008, 0.0016, K.nickel, 0, 0.006, -0.0445, { ts: 14 }));
      return centerXZ(g);
    },
  });
  R('tango-card', {
    name: '자극어 카드 묶음', room: '8 심리시험실', kind: 'hand', size: [0.34, 0.012, 0.09],
    desc: '판사가 한 장씩 넘기며 읽는 刺戟語 카드(9×6cm 두꺼운 종이, 붓글씨). 원작 5절 주석: 실제로는 100단어쯤을 2~3조 준비한다. 맨 위에 「植木鉢」, 옆으로 편 다섯 장은 기록표 첫머리 「頭」「緑」「水」「歌う」「長い」. 카드 형식은 고증 추정. 상태: o.word 맨 위 카드의 낱말(기본 「植木鉢」).',
    build: (o = {}) => {
      const g = new THREE.Group(), card = (s) => tex('card-' + s, 180, 120, (x, w, h) => { agePaper(x, w, h, '#efe9da', 821 + s.length, 2); x.strokeStyle = 'rgba(120,60,40,.5)'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = '#1d1a17'; x.font = `bold ${s.length > 2 ? 40 : 54}px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, h / 2 + 2); });
      add(g, B(0.09, 0.008, 0.06, 0xe6dfcc, -0.08, 0.004, 0, { t: 0.0008 }), F(0.09, 0.06, card(o.word || '화분'), -0.08, 0.0084, 0));
      ['머리', '초록', '물', '노래하다', '길다'].forEach((s, i) => { const c = grp(B(0.09, 0.0008, 0.06, 0xefe9da, 0, 0.0004, 0, { t: 0.0004, edges: false }), F(0.09, 0.06, card(s), 0, 0.0009, 0)); c.position.set(0.04 + i * 0.03, 0.009 + i * 0.0006, 0.01 - i * 0.004); c.rotation.y = -0.1 * i; g.add(c); });
      return centerXZ(g);
    },
  });

  // ---- 연상 진단 기록표(원작 5절, 정독 노트 3-1의 30행 그대로) ----
  const RENSOU = [      // 낱말은 방 8·9 의 ROWS 와 같은 한국어 표(design/translate/11-shinri-shiken.md)
    [1, '', '머리', '털', '0.9초', '꼬리', '1.2초'], [2, '', '초록', '파랑', '0.7', '파랑', '1.1'], [3, '', '물', '더운물', '0.9', '물고기', '1.3'],
    [4, '', '노래하다', '창가', '1.1', '여자', '1.5'], [5, '', '길다', '짧다', '1.0', '끈', '1.2'], [6, '○', '죽이다', '나이프', '0.8', '범죄', '3.1'],
    [7, '', '배', '강', '0.9', '물', '2.2'], [8, '', '창', '문', '0.8', '유리', '1.5'], [9, '', '요리', '양식', '1.0', '회', '1.3'],
    [10, '○', '돈', '지폐', '0.7', '쇠', '3.5'], [11, '', '차갑다', '물', '1.1', '겨울', '2.3'], [12, '', '병', '감기', '1.6', '폐병', '1.6'],
    [13, '', '바늘', '실', '1.0', '실', '1.2'], [14, '○', '소나무', '정원수', '0.8', '나무', '2.3'], [15, '', '산', '높다', '0.9', '강', '1.4'],
    [16, '○', '피', '흐르다', '1.0', '붉다', '3.9'], [17, '', '새롭다', '낡다', '0.8', '옷', '2.1'], [18, '', '싫다', '거미', '1.2', '병', '1.1'],
    [19, '○', '화분', '소나무', '0.6', '꽃', '6.2'], [20, '', '새', '날다', '0.9', '카나리아', '3.6'], [21, '', '책', '마루젠', '1.0', '마루젠', '1.3'],
    [22, '○', '기름종이', '숨기다', '0.8', '소포', '4.0'], [23, '', '친구', '사이토', '1.1', '이야기하다', '1.8'], [24, '', '순수', '이성', '1.2', '낱말', '1.7'],
    [25, '', '상자', '책장', '1.0', '인형', '1.2'], [26, '○', '범죄', '살인', '0.7', '경찰', '3.7'], [27, '', '만족', '완성', '0.8', '가정', '2.0'],
    [28, '', '여자', '정치', '1.0', '누이', '1.3'], [29, '', '그림', '병풍', '0.9', '경치', '1.3'], [30, '○', '훔치다', '돈', '0.7', '말', '4.1'],
  ];
  function rensouTex(marked) {
    return tex('rensou' + (marked ? '-m' : ''), 1040, 1480, (x, w, h) => {
      agePaper(x, w, h, '#efe9da', 831, 7, '120,100,60');
      const L=34,Rr=w-34,colX=[L,98,144,322,516,650,862,Rr],top=250,rh=38;
      for(let i=0;i<30;i++){
        if(i%2){x.fillStyle='#5e482012';x.fillRect(L,top+i*rh,Rr-L,rh);}
        if(i&&i%5===0){x.fillStyle='#4f3726b8';x.fillRect(L,top+i*rh-1,Rr-L,2);}
      }
      x.fillStyle = '#1d1a17'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = `bold 44px ${FM}`; x.fillText('연상 진단표', w / 2, 82);
      x.font = `20px ${FM}`; x.textAlign = 'right'; x.fillText('다이쇼 13년 12월 18일', Rr, 132); x.textAlign = 'center';
      x.strokeStyle = '#2a2420'; x.lineWidth = 3; x.strokeRect(L, 150, Rr - L, top - 150 + rh * 30);
      x.lineWidth = 1.5; colX.slice(1, -1).forEach((cx, i) => { x.beginPath(); x.moveTo(cx, i >= 2 ? 150 : 150); x.lineTo(cx, top + rh * 30); x.stroke(); });
      x.beginPath(); x.moveTo(colX[3], 200); x.lineTo(Rr, 200); x.stroke(); x.lineWidth = 2.5; x.beginPath(); x.moveTo(L, top); x.lineTo(Rr, top); x.stroke();
      x.lineWidth = 3; [colX[3], colX[5]].forEach((cx) => { x.beginPath(); x.moveTo(cx, 150); x.lineTo(cx, top + rh * 30); x.stroke(); });
      x.fillStyle = '#fff'; [[colX[4], 152, 196], [colX[6], 152, 196]].forEach(([cx, y0, y1]) => { x.fillStyle = '#efe9da'; x.fillRect(cx - 2, y0, 4, y1 - y0 + 2); });
      x.fillStyle = '#1d1a17'; x.font = `bold 26px ${FM}`;
      x.fillText('자극어', (colX[2] + colX[3]) / 2, 200); x.fillText('후키야 세이이치로', (colX[3] + colX[5]) / 2, 176); x.fillText('사이토 이사무', (colX[5] + colX[7]) / 2, 176);
      x.font = `22px ${FM}`; [[3, '반응어'], [4, '소요시간'], [5, '반응어'], [6, '소요시간']].forEach(([c, s]) => x.fillText(s, (colX[c] + colX[c + 1]) / 2, 226));
      x.lineWidth = 0.8; x.strokeStyle = 'rgba(42,36,32,.6)';
      RENSOU.forEach((row, i) => {
        const y = top + rh * i + rh / 2;
        if (i) { x.beginPath(); x.moveTo(L, top + rh * i); x.lineTo(Rr, top + rh * i); x.stroke(); }
        x.font=`24px ${FM}`;x.fillText(String(row[0]),(colX[0]+colX[1])/2,y);
        x.font=`bold 26px ${FM}`;x.fillText(row[1],(colX[1]+colX[2])/2,y);
        for(let c=2;c<=6;c++){
          const numeric=c===4||c===6;
          x.font=numeric?`bold 30px ${FM}`:`29px ${FM}`;
          x.fillStyle=numeric?'#25333d':'#1d1a17';x.fillText(row[c],(colX[c]+colX[c+1])/2,y);
        }
        x.fillStyle='#1d1a17';
      });
      x.font = `19px ${FM}`; x.textAlign = 'left'; x.fillText('주: ○표는 범죄에 관계있는 단어', L, top + rh * 30 + 40);
      if (marked) {      // 明智의 빨간 연필 표시(게임 창작): 植木鉢 0.6 < 緑 0.7, 絵→屏風
        x.strokeStyle = 'rgba(190,40,30,.85)'; x.lineWidth = 3;
        const ry = (n) => top + rh * (n - 1) + rh / 2, cx4 = (colX[4] + colX[5]) / 2, cx3 = (colX[3] + colX[4]) / 2;
        [2, 19].forEach((n) => { x.beginPath(); x.ellipse(cx4, ry(n), 48, 17, 0, 0, 7); x.stroke(); });
        x.beginPath(); x.ellipse(cx3, ry(29), 62, 18, 0, 0, 7); x.stroke();
        x.beginPath(); x.moveTo(cx4 + 50, ry(19)); x.quadraticCurveTo(cx4 + 110, ry(10), cx4 + 50, ry(2)); x.stroke();
      }
    });
  }
  R('rensou-hyou', {
    name: '연상 진단 기록표', room: '8 심리시험실 / 9 판사 서재', kind: 'hand', size: [0.26, 0.002, 0.37],
    desc: '원작 5절의 기록표 30행을 정독 노트 3-1의 옮김 그대로 그렸다: 번호, ○(범죄 관련어), 刺戟語, 蕗屋清一郎의 反応語·所要時間, 斎藤勇의 反応語·所要時間(첫 행만 「秒」). 洋紙(26×37cm)에 먹으로 그은 가로 표. 표 제목 「聯想診斷表」, 날짜(게임 설정 12월 18일), 각주 「○印ハ犯罪ニ關係アル單語」는 원문 요지를 짧게 옮긴 것(원문 그대로가 아님). 퍼즐: 蕗屋의 ○ 8단어 중 가장 쉬운 「緑→青」(0.7)보다 빠른 「植木鉢→松」 0.6초, ○가 아닌데 특이한 「絵→屏風」. 상태: o.marked 이면 明智의 빨간 연필 동그라미(2·19번 시간, 29번 답 — 게임 창작).',
    build: (o = {}) => grp(B(0.26, 0.0012, 0.37, K.paper, 0, 0.0006, 0, { t: 0.0006, edges: false }), F(0.26, 0.37, rensouTex(!!o.marked), 0, 0.0014, 0)),
  });
  R('myakuhaku-kiroku', {
    name: '질문 사항과 맥박 기록', room: '8 심리시험실 / 9 판사 서재', kind: 'hand', size: [0.36, 0.003, 0.27],
    desc: '원작 5절: 판사 서재 책상 위의 「質問事項と、脈搏の記録」 — 斎藤는 반응이 현저했고 蕗屋는 맥박에서 「약간 의심스러운 곳」이 있었으나 문제도 안 되었다. 내용은 원문에 공개되지 않아 **게임 창작**: 왼쪽 洋紙에 「質問事項」과 번호만 읽히는 질문 열 줄, 오른쪽에 셸락으로 고정한 煤紙 띠 둘(위 「斎藤勇」: 질문 표지 1~10 중 여러 곳에서 크게 흔들림, 아래 「蕗屋清一郎」: 한 곳만 조금). 상태 없음.',
    build: () => {
      const t = tex('myaku-paper', 720, 540, (x, w, h) => {
        agePaper(x, w, h, '#efe9da', 841, 5);
        x.fillStyle = '#1d1a17'; x.font = `bold 26px ${FM}`; x.textAlign = 'left'; x.fillText('질문 사항', 30, 50); x.fillText('맥박 기록', 380, 50);
        x.font = `16px ${FM}`; for (let i = 0; i < 10; i++) { x.fillText(String(i + 1), 34, 96 + i * 42); scribbleH(x, 64, 92 + i * 42, 230 + (i % 3) * 20, 842 + i, 'rgba(30,26,22,.6)', 1.2); }
        x.strokeStyle = 'rgba(42,36,32,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(355, 20); x.lineTo(355, h - 20); x.stroke();
        x.font = `bold 15px ${FM}`; x.fillText('사이토 이사무', 380, 96); x.fillText('후키야 세이이치로', 380, 316);
      });
      const s1 = smokeTex('saito', [[60, 12, 40, 'pulse', 851, [40, 120, 200, 260, 330, 380, 440]]]), s2 = smokeTex('fukiya', [[60, 9, 46, 'pulse', 852, [210]]]);
      const g = grp(B(0.36, 0.0012, 0.27, K.paper, 0, 0.0006, 0, { t: 0.0006, edges: false }), F(0.36, 0.27, t, 0, 0.0014, 0));
      add(g, F(0.17, 0.055, s1, 0.083, 0.0022, -0.035), F(0.17, 0.055, s2, 0.083, 0.0022, 0.075));
      return g;
    },
  });
  R('dakenki', {
    name: '무릎 반사 망치', room: '8 심리시험실(器械戸棚)', kind: 'hand', size: [0.19, 0.022, 0.06],
    desc: '원작 4절: 무릎 관절을 가볍게 쳐 근육 수축을 보는 방법. 세모난 붉은 고무 머리와 니켈 손잡이(Taylor식, 고증 추정). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-0.03, 0); sh.lineTo(0.03, 0); sh.lineTo(0, 0.05); sh.closePath();
      add(g, ext(sh, 0.02, 0x8a3a2a, -0.0, 0.001, -0.03, { rx: 0, t: 0.001 }), rod([0, 0.011, 0.02], [0.15, 0.011, 0.02], 0.004, K.nickel), torus(0.012, 0.0025, K.nickel, 0.16, 0.011, 0.02, { rx: HP, ts: 12 }));
      g.children[0].rotation.x = -HP; g.children[0].position.set(0, 0.001, 0.02);
      return centerXZ(g);
    },
  });
  R('kiki-todana', {
    name: '기구 찬장(Automatograph·Plethysmograph 등)', room: '8 심리시험실', kind: 'floor', size: [1.0, 1.85, 0.42],
    desc: '원작 4절이 늘어놓은 기구 중 이번 시험에 쓰지 않은 것을 넣어 둔 떡갈나무 유리문 장(1.0×1.85m): 위 칸 Automatograph(세 쇠구슬 위의 유리판과 바늘), 가운데 칸 Plethysmograph(팔을 넣는 유리통과 고무 소매)·소리굽쇠 둘, 아래 칸 예비 탐부르·셸락 병·煤紙 그을리는 등잔. 칸마다 원문 로마자 이름표. 아래는 여닫이. 생김새는 고증 추정. 상태: o.open 이면 유리문이 열린다. userData.itemAt = 가운데 칸(打腱器 자리).',
    build: (o = {}) => {
      const g = new THREE.Group(), v = 0x6a4a30, vD = 0x4e3420, D = 0.4;
      add(g, B(1.0, 0.08, D, vD, 0, 0.04, 0), B(1.0, 1.72, 0.02, v, 0, 0.94, -D / 2 + 0.01), B(0.025, 1.72, D, v, -0.4875, 0.94, 0), B(0.025, 1.72, D, v, 0.4875, 0.94, 0), B(1.04, 0.05, D + 0.04, vD, 0, 1.825, 0.0));
      [0.8, 1.15, 1.48].forEach((y) => g.add(B(0.95, 0.02, D - 0.02, v, 0, y, 0)));
      [-1, 1].forEach((s) => add(g, B(0.47, 0.7, 0.02, v, s * 0.24, 0.44, D / 2, { t: 0.002 }), B(0.36, 0.56, 0.006, vD, s * 0.24, 0.44, D / 2 + 0.01, { t: 0.001 }), Ba(0.01, K.brass, s * 0.03, 0.5, D / 2 + 0.02, { ink: false })));
      [-1, 1].forEach((s) => {
        const Dr = new THREE.Group(); add(Dr, B(0.47, 0.98, 0.02, v, -s * 0.235, 0, 0, { t: 0.002 }), B(0.4, 0.9, 0.004, 0, -s * 0.235, 0, 0.004, { mat: GLASS, ink: false }));
        Dr.position.set(s * 0.475, 1.31, D / 2 + 0.01); if (o.open) Dr.rotation.y = s * 1.3; g.add(Dr);
      });
      add(g, B(0.3, 0.02, 0.22, 0x8a6a48, -0.2, 1.5, 0), B(0.22, 0.004, 0.16, 0, -0.2, 1.525, 0, { mat: GLASS, ink: false }), Ba(0.008, K.nickel, -0.27, 1.515, 0.06), Ba(0.008, K.nickel, -0.13, 1.515, 0.06), Ba(0.008, K.nickel, -0.2, 1.515, -0.06), rod([-0.2, 1.53, 0], [-0.08, 1.52, 0.1], 0.002, K.nickel));
      add(g, lathe([[0.06, 0], [0.06, 0.32], [0.0, 0.32]], 0, 0.15, 1.2, 0, { mat: gmat(0xc9dadb, 0.35), ink: false, rz: HP, seg: 16 }), Cy(0.062, 0.062, 0.04, K.rubber, -0.02, 1.22, 0, { rz: HP, seg: 16 }));
      g.children[g.children.length - 2].position.set(0.15, 1.22, 0);
      [0.32, 0.38].forEach((x) => add(g, rod([x, 1.17, -0.05], [x, 1.32, -0.05], 0.004, K.nickel), rod([x + 0.015, 1.17, -0.05], [x + 0.015, 1.32, -0.05], 0.004, K.nickel), Cy(0.004, 0.004, 0.04, K.nickel, x + 0.008, 1.165, -0.05, { seg: 6 })));
      [-0.3, -0.22, -0.14].forEach((x) => g.add(Cy(0.024, 0.024, 0.014, K.brass, x, 0.817, 0.05, { seg: 14 })));
      [0.05, 0.12, 0.19].forEach((x, i) => g.add(lathe([[0.025, 0], [0.025, 0.08], [0.012, 0.1], [0.01, 0.12], [0, 0.12]], gmat(0x5a3a1a, 0.9), x, 0.81, -0.05, { t: 0.0015, seg: 12 })));
      add(g, lathe([[0.04, 0], [0.045, 0.04], [0.02, 0.06], [0, 0.06]], K.brass, 0.34, 0.81, 0.02, { t: 0.002 }), Cy(0.015, 0.02, 0.06, gmat(0xe0e4e0, 0.5), 0.34, 0.9, 0.02, { ink: false, seg: 12 }));
      const lab = (s) => tex('lab-' + s, 256, 40, (x, w, h) => { x.fillStyle = '#efe9da'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2a1a'; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = '#1d1a17'; x.font = `italic 22px ${FR}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, h / 2 + 1); });
      [[1.49, 'Automatograph'], [1.16, 'Plethysmograph'], [0.81, 'Pneumograph · Sphygmograph']].forEach(([y, s]) => g.add(S(0.22, 0.034, lab(s), 0.22, y, D / 2 - 0.005)));
      return at(g, -0.15, 1.16, 0.05);
    },
  });

  // ======================================================================
  // 9. 笠森 판사 관사의 서재와 次の間 — 五·六절
  // ======================================================================
  R('shosai-tsukue', {
    name: '판사의 양수 책상', room: '9 판사 서재', kind: 'floor', size: [1.3, 0.87, 0.75],
    desc: '원작 5절: 「自宅の書斎」의 책상 위에 시험 결과 서류를 놓고 판사가 고개를 갸웃했다. 마호가니 両袖机(1.3×0.75, 높이 0.76m): 양쪽 서랍 셋씩, 가운데 서랍, 녹색 라사 윗면, 놋쇠 이중 잉크스탠드, 吸取器, 文鎮, 서류 더미. 생김새는 고증 추정. 상태 없음. userData.itemAt = 라사 위(기록표 자리).',
    build: () => {
      const g = new THREE.Group(), m = K.mahog, top = 0.76;
      add(g, B(1.3, 0.035, 0.75, m, 0, top - 0.0175, 0, { t: 0.004 }), B(1.12, 0.004, 0.6, K.felt, 0, top + 0.002, 0.0, { t: 0.001, edges: false }));
      [-1, 1].forEach((s) => {
        add(g, B(0.4, top - 0.035, 0.7, m, s * 0.45, (top - 0.035) / 2, 0, { t: 0.003 }));
        [0.6, 0.38, 0.16].forEach((y, i) => add(g, B(0.36, i === 2 ? 0.2 : 0.18, 0.012, 0x5a3424, s * 0.45, y, 0.355, { t: 0.0015 }), Cy(0.006, 0.006, 0.08, K.brass, s * 0.45, y + 0.01, 0.37, { rz: HP, seg: 8 })));
      });
      add(g, B(0.46, 0.08, 0.012, 0x5a3424, 0, top - 0.075, 0.355, { t: 0.0015 }), Cy(0.006, 0.006, 0.08, K.brass, 0, top - 0.07, 0.37, { rz: HP, seg: 8 }));
      add(g, B(0.26, 0.012, 0.12, K.brassD, 0.32, top + 0.01, -0.2, { t: 0.001 }), lathe([[0.025, 0], [0.028, 0.04], [0.015, 0.05], [0, 0.05]], gmat(0x2a2a3a, 0.85), 0.25, top + 0.016, -0.2, { t: 0.0015 }), lathe([[0.025, 0], [0.028, 0.04], [0.015, 0.05], [0, 0.05]], gmat(0x6a1a14, 0.85), 0.39, top + 0.016, -0.2, { t: 0.0015 }), rod([0.27, top + 0.07, -0.16], [0.38, top + 0.03, -0.15], 0.003, 0x1a1a1a));
      add(g, B(0.14, 0.04, 0.07, m, -0.4, top + 0.025, -0.2, { t: 0.0015 }), Cy(0.012, 0.012, 0.04, K.brass, -0.4, top + 0.06, -0.2, { seg: 8 }), B(0.12, 0.015, 0.03, K.brassD, 0.05, top + 0.0095, -0.27, { t: 0.001 }));
      [0, 0.006, 0.012].forEach((y, i) => g.add(B(0.25, 0.005, 0.35, i % 2 ? 0xe6dfcc : K.paper, -0.12 + i * 0.01, top + 0.006 + y, 0.02, { t: 0.0006, ry: (i - 1) * 0.05 })));
      return at(g, 0.1, top + 0.03, 0.1);
    },
  });
  R('kaiten-isu', {
    name: '나무 회전 팔걸이의자', room: '9 판사 서재', kind: 'floor', size: [0.62, 0.95, 0.6],
    desc: '판사 책상의 떡갈나무 회전의자: 안장꼴 앉음판, 휘어진 등판과 살대, 팔걸이, 가운데 기둥과 무쇠 네 발에 바퀴. 다이쇼 관리의 서재 가구(고증 추정). 상태: o.turn 의자 돌림 각도(라디안).',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x6a4a2c, ir = 0x2a2826, top = new THREE.Group();
      [0, PI / 2, PI, 3 * PI / 2].forEach((a) => add(g, rod([0, 0.12, 0], [Math.cos(a) * 0.28, 0.04, Math.sin(a) * 0.28], 0.014, ir), Ba(0.025, ir, Math.cos(a) * 0.28, 0.025, Math.sin(a) * 0.28)));
      add(g, Cy(0.03, 0.035, 0.3, ir, 0, 0.27, 0, { seg: 12 }));
      add(top, B(0.48, 0.04, 0.45, c, 0, 0.44, 0.02, { t: 0.003 }), tube([[-0.25, 0.62, -0.05], [-0.18, 0.66, -0.17], [0, 0.68, -0.22], [0.18, 0.66, -0.17], [0.25, 0.62, -0.05]], 0.022, c, { ts: 20 }));
      [-0.12, -0.04, 0.04, 0.12].forEach((x) => top.add(rod([x, 0.46, -0.19], [x * 1.1, 0.66, -0.21], 0.008, c)));
      [-1, 1].forEach((s) => add(top, rod([s * 0.23, 0.46, 0.15], [s * 0.25, 0.62, 0.12], 0.012, c), rod([s * 0.25, 0.62, 0.16], [s * 0.25, 0.62, -0.06], 0.016, c)));
      add(top, tube([[-0.22, 0.9, -0.12], [0, 0.95, -0.2], [0.22, 0.9, -0.12]], 0.02, c, { ts: 14 }), rod([0, 0.68, -0.22], [0, 0.93, -0.19], 0.025, c));
      top.rotation.y = o.turn || 0; g.add(top);
      return centerXZ(g);
    },
  });
  R('shoka', {
    name: '유리문 책장(양서)', room: '9 판사 서재', kind: 'floor', size: [1.04, 1.8, 0.42],
    desc: '素人心理学者 판사의 마호가니 책장(1.0×1.8m): 위 세 칸은 유리 여닫이, 아래는 판문. 금박 책등의 洋書(심리학·법률)와 和綴じ 법령집. 원작 3절의 「素人心理学者」 취미에서 정한 고증 추정. 상태: o.open 이면 유리문이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), m = K.mahog, D = 0.38;
      add(g, B(1.0, 0.08, D, 0x3a2016, 0, 0.04, 0), B(1.0, 1.66, 0.02, m, 0, 0.91, -D / 2 + 0.01), B(0.025, 1.66, D, m, -0.4875, 0.91, 0), B(0.025, 1.66, D, m, 0.4875, 0.91, 0), B(1.04, 0.06, D + 0.04, 0x3a2016, 0, 1.77, 0.0));
      const pal = ['#3a2a22', '#2a3a2a', '#5a2a22', '#2a2a3a', '#6a5a3a', '#1e1e24', '#7a6a4a'];
      [0.62, 0.98, 1.34].forEach((y, i) => add(g, B(0.95, 0.02, D - 0.02, m, 0, y, 0), S(0.94, 0.3, spinesTex('shoka' + i, 861 + i, pal), 0, y + 0.16, 0.08)));
      add(g, B(0.95, 0.02, D - 0.02, m, 0, 1.7, 0));
      [-1, 1].forEach((s) => add(g, B(0.47, 0.5, 0.02, m, s * 0.24, 0.33, D / 2, { t: 0.002 }), Ba(0.01, K.brass, s * 0.03, 0.4, D / 2 + 0.015, { ink: false })));
      [-1, 1].forEach((s) => {
        // Keep the hinge and overall extent. An opaque slab behind the
        // glazing hid every book, including the three authored spine maps.
        const Dr=new THREE.Group();
        for(const sign of [-1,1]){
          Dr.add(B(.035,1.1,.02,m,-s*.235+sign*.2175,0,0,{ink:false}));
          Dr.add(B(.4,.05,.02,m,-s*.235,sign*.525,0,{ink:false}));
        }
        Dr.add(B(.4,1,.004,0,-s*.235,0,.006,{mat:GLASS,ink:false}));
        // A recessed leaf leaves a clear lip for the reading slide. The
        // front of the stile is now z=.375 in the study, books start at .383.
        Dr.position.set(s * 0.475, 1.15, D / 2 - .045); if (o.open) Dr.rotation.y = s * 1.3; g.add(Dr);
      });
      return g;
    },
  });
  const rattanMat = () => MC.rattanM || (MC.rattanM = T.mat(0xffffff, { map: weaveTex('rattan', '#c49a5c', 'rgba(110,80,40,.55)') }));
  R('toisu', {
    name: '등나무 팔걸이의자', room: '9 판사 서재', kind: 'floor', size: [0.66, 0.86, 0.7],
    desc: '和洋折衷 서재의 손님 자리: 다이쇼에 유행한 등나무 팔걸이의자 — 굵은 등나무 테, 엮은 앉음판과 등판, 둥근 팔걸이. 6절에서 明智와 蕗屋가 앉아 紅茶를 마신다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = K.rattan, rm = rattanMat();
      [[-0.27, 0.27], [0.27, 0.27], [-0.27, -0.25], [0.27, -0.25]].forEach(([x, z]) => g.add(rod([x, 0, z], [x, 0.4, z], 0.018, c)));
      g.add(B(0.56, 0.04, 0.52, 0xffffff, 0, 0.4, 0.01, { mat: rm, t: 0.002 }));
      add(g, tube([[-0.29, 0.4, 0.3], [-0.31, 0.58, 0.2], [-0.31, 0.62, -0.1], [-0.28, 0.84, -0.27], [0, 0.86, -0.3], [0.28, 0.84, -0.27], [0.31, 0.62, -0.1], [0.31, 0.58, 0.2], [0.29, 0.4, 0.3]], 0.018, c, { ts: 40 }));
      g.add(B(0.52, 0.4, 0.02, 0xffffff, 0, 0.62, -0.27, { mat: rm, t: 0.002, rx: -0.12 }));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.16, 0.4, 0xffffff, s * 0.3, 0.5, 0.02, { mat: rm, t: 0.002 })));
      add(g, rod([-0.27, 0.12, 0.27], [0.27, 0.12, 0.27], 0.01, c), rod([-0.27, 0.12, -0.25], [0.27, 0.12, -0.25], 0.01, c));
      return centerXZ(g);
    },
  });
  R('sakutaku', {
    name: '등나무 둥근 탁자', room: '9 판사 서재', kind: 'floor', size: [0.6, 0.6, 0.6],
    desc: '籐椅子 둘 사이의 둥근 차탁자(지름 0.6, 높이 0.6m): 나무 윗판, 등나무로 감은 다리 넷과 아래 선반. 6절의 紅茶를 놓는다. 고증 추정. 상태 없음. userData.itemAt = 윗판 위.',
    build: () => {
      const g = new THREE.Group(), c = K.rattan;
      add(g, Cy(0.3, 0.3, 0.025, 0x6a4a2c, 0, 0.5875, 0, { seg: 28 }), torus(0.3, 0.012, c, 0, 0.575, 0, { rx: HP, ts: 28 }));
      [0, PI / 2, PI, 3 * PI / 2].forEach((a) => g.add(rod([Math.cos(a) * 0.22, 0.575, Math.sin(a) * 0.22], [Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25], 0.015, c)));
      add(g, Cy(0.23, 0.23, 0.015, 0xffffff, 0, 0.18, 0, { mat: rattanMat(), seg: 24 }));
      return at(g, 0, 0.6, 0);
    },
  });
  R('kocha', {
    name: '홍차 차림(세 잔)', room: '9 판사 서재', kind: 'hand', size: [0.5, 0.15, 0.32],
    desc: '원작 6절: 판사가 蕗屋를 위해 「紅茶」를 시키고 편하게 잡담했다(방심 유도). 옻칠 쟁반 위에 금테 흰 자기 찻주전자, 받침 딸린 찻잔 셋(판사·明智·蕗屋), 설탕 그릇, 우유 주전자, 찻숟가락. 고증 추정. 상태: o.cups 잔 수(기본 3).',
    build: (o = {}) => {
      const g = new THREE.Group(), wp = K.porcelain, gold = 0xc9a44a;
      add(g, B(0.5, 0.015, 0.32, K.urushi, 0, 0.0075, 0, { t: 0.002 }), B(0.48, 0.02, 0.008, K.urushi, 0, 0.025, 0.156), B(0.48, 0.02, 0.008, K.urushi, 0, 0.025, -0.156));
      add(g, lathe([[0.04, 0], [0.065, 0.02], [0.07, 0.06], [0.06, 0.1], [0.035, 0.11], [0, 0.11]], wp, -0.12, 0.015, -0.04, { t: 0.0015, seg: 20 }), torus(0.06, 0.002, gold, -0.12, 0.115, -0.04, { rx: HP, ts: 20 }));
      add(g, Cy(0.035, 0.035, 0.012, wp, -0.12, 0.13, -0.04, { seg: 14 }), Ba(0.01, wp, -0.12, 0.142, -0.04, { ink: false }), torus(0.035, 0.007, wp, -0.2, 0.08, -0.04, { arc: PI * 1.2, rz: -0.6, ts: 12 }));
      g.add(tube([[-0.06, 0.05, -0.04], [-0.03, 0.08, -0.04], [-0.015, 0.11, -0.04]], 0.007, wp, { ts: 10 }));
      for (let i = 0; i < (o.cups || 3); i++) {
        const x = -0.01 + i * 0.1, z = i === 1 ? 0.07 : 0.05;
        add(g, Cy(0.06, 0.055, 0.008, wp, x, 0.019, z, { seg: 18 }), lathe([[0.025, 0], [0.04, 0.012], [0.045, 0.045], [0.042, 0.045], [0.0, 0.01]], wp, x, 0.023, z, { t: 0.0012, seg: 18 }), torus(0.044, 0.0012, gold, x, 0.068, z, { rx: HP, ts: 18 }));
        add(g, torus(0.014, 0.003, wp, x + 0.048, 0.045, z, { ts: 10 }), Cy(0.04, 0.04, 0.002, 0x7a3a1a, x, 0.06, z, { seg: 14, ink: false }), rod([x - 0.02, 0.025, z + 0.045], [x + 0.03, 0.026, z + 0.05], 0.0018, K.nickel));
      }
      add(g, lathe([[0.03, 0], [0.04, 0.02], [0.04, 0.05], [0, 0.05]], wp, 0.19, 0.015, -0.09, { t: 0.0012 }), lathe([[0.022, 0], [0.03, 0.02], [0.022, 0.06], [0.026, 0.065], [0, 0.065]], wp, 0.07, 0.015, -0.09, { t: 0.0012 }));
      return centerXZ(g);
    },
  });
  R('stand-lamp', {
    name: '놋쇠 탁상 전기스탠드', room: '9 판사 서재', kind: 'floor', size: [0.24, 0.43, 0.32],
    desc: '판사 책상 위의 놋쇠 스탠드(높이 0.45m): 둥근 받침, 기둥, 굽은 팔, 乳白 유리 갓, 당김 줄, 천 감은 코드. 6절의 해 질 녘 — 대화 내내 켜지 않다가 마지막에 켠다(게임 연출). 고증 추정. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), lit = !!o.lit;
      add(g, lathe([[0.1, 0], [0.1, 0.012], [0.07, 0.03], [0.02, 0.035], [0, 0.035]], K.brass, 0, 0, 0, { t: 0.002 }), Cy(0.008, 0.008, 0.28, K.brass, 0, 0.175, 0, { seg: 10 }));
      add(g, tube([[0, 0.31, 0], [0, 0.4, 0.02], [0, 0.42, 0.08]], 0.007, K.brass, { ts: 10 }));
      add(g, lathe([[0.12, 0], [0.11, 0.03], [0.06, 0.08], [0.03, 0.1], [0, 0.1]], 0, 0, 0.31, 0.1, { mat: lit ? lmat(0xfff2d8) : dmat(0xe9e6dc), t: 0.002, seg: 24 }));
      add(g, rod([0.04, 0.36, 0.1], [0.04, 0.29, 0.1], 0.001, K.brassD, { ink: false }), Ba(0.006, K.brass, 0.04, 0.285, 0.1, { ink: false }));
      if (lit) g.add(glowBall(0.025, 0xfff6e0, 0, 0.34, 0.1));
      return centerXZ(g);
    },
  });
  R('dantsu', {
    name: '두꺼운 양탄자(다다미 위)', room: '9 판사 서재', kind: 'floor', size: [2.82, 0.012, 1.8],
    desc: '8畳 다다미 위에 깐 감색 緞通(2.7×1.8m): 雷文 테두리와 가운데 꽃무늬 둥근 메달리온, 짧은 쪽에 흰 술. 和洋折衷 서재(노트 2-5 추정). 고증 추정. 상태 없음.',
    build: () => {
      const t = tex('dantsu', 768, 512, (x, w, h) => {
        x.fillStyle = '#2a3450'; x.fillRect(0, 0, w, h); x.fillStyle = '#c9b48a'; x.fillRect(20, 20, w - 40, h - 40); x.fillStyle = '#2a3450'; x.fillRect(44, 44, w - 88, h - 88);
        x.strokeStyle = '#2a3450'; x.lineWidth = 4; for (let xx = 30; xx < w - 30; xx += 24) { x.strokeRect(xx, 26, 12, 12); }
        x.fillStyle = '#7a2a24'; x.fillRect(60, 60, w - 120, h - 120); x.fillStyle = '#2a3450'; x.fillRect(70, 70, w - 140, h - 140);
        x.fillStyle = '#c9b48a'; x.beginPath(); x.arc(w / 2, h / 2, 110, 0, 7); x.fill(); x.fillStyle = '#7a2a24'; x.beginPath(); x.arc(w / 2, h / 2, 90, 0, 7); x.fill();
        x.fillStyle = '#c9b48a'; for (let i = 0; i < 8; i++) { const a = i * PI / 4; x.beginPath(); x.ellipse(w / 2 + Math.cos(a) * 50, h / 2 + Math.sin(a) * 50, 26, 12, a, 0, 7); x.fill(); }
        [[150, 140], [w - 150, 140], [150, h - 140], [w - 150, h - 140]].forEach(([cx, cy]) => { x.beginPath(); x.arc(cx, cy, 30, 0, 7); x.fill(); });
        speck(x, w, h, 300, '#141a2a', 2, 871, 0.05, 0.2);
      });
      const g = grp(B(2.7, 0.008, 1.8, 0x2a3450, 0, 0.004, 0, { t: 0.001, edges: false }), F(2.7, 1.8, t, 0, 0.0085, 0));
      [-1, 1].forEach((s) => g.add(B(0.06, 0.004, 1.76, 0xe8e2d4, s * 1.38, 0.002, 0, { t: 0.0006, edges: false })));
      return g;
    },
  });
  const skyTex = (dusk) => tex('sky-' + (dusk ? 'dusk' : 'day'), 512, 512, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h);
    if (dusk) { gr.addColorStop(0, '#3a3450'); gr.addColorStop(0.45, '#6a5a7a'); gr.addColorStop(0.75, '#d08a5a'); gr.addColorStop(1, '#e8b070'); } else { gr.addColorStop(0, '#9fb2c4'); gr.addColorStop(1, '#d8dde0'); }
    x.fillStyle = gr; x.fillRect(0, 0, w, h);
    // The judge's study faces west. Keep identical eaves, branches and
    // power lines as the interview continues into dusk.
    const r=rng(82);
    for(let k=0;k<3;k++){
      let u=-60,base=264+k*64;
      x.fillStyle=(dusk?['#785e68','#503e4b','#2f2836']:['#9ca6af','#6c7a83','#44505c'])[k];
      while(u<w){
        const y=base-r()*44,span=70+r()*115;
        x.beginPath();x.moveTo(u,y);x.quadraticCurveTo(u+16,y+3,u+span*.26,y-30);
        x.lineTo(u+span*.76,y-30);x.quadraticCurveTo(u+span-12,y+4,u+span,y);
        x.lineTo(u+span-12,y+4);x.lineTo(u+span-12,h);x.lineTo(u+8,h);x.lineTo(u+8,y+4);x.fill();
        x.fillRect(u+span*.23,y-32,span*.56,5);
        x.save();x.fillStyle=dusk?'#211e2abf':'#30354196';x.fillRect(u+8,y,span-18,6);
        for(let i=0;i<5;i++){
          x.fillStyle=dusk&&r()>.72?'#e4ad70':'#22243160';x.fillRect(u+18+i*9,y+14,7,16);
        }
        x.restore();u+=span-12;
      }
    }
    const ink=dusk?'#211a29':'#39454f';
    x.fillStyle=x.strokeStyle=ink;x.fillRect(55,114,6,302);x.fillRect(30,127,56,4);
    for(let i=0;i<3;i++){
      x.lineWidth=1.35;x.beginPath();x.moveTo(-10,115+9*i);x.lineTo(34+22*i,126);
      x.quadraticCurveTo(292,193+10*i,w,97+24*i);x.stroke();
    }
    function branch(u,v,a,len,width,n){
      const tx=u+Math.cos(a)*len,ty=v-Math.sin(a)*len;
      x.lineWidth=width;x.beginPath();x.moveTo(u,v);x.lineTo(tx,ty);x.stroke();
      if(n){branch(tx,ty,a-.12-r()*.54,len*.73,width*.68,n-1);branch(tx,ty,a+.18+r()*.49,len*.67,width*.67,n-1)}
    }
    branch(410,h,1.7,134,9,6);branch(404,h-77,1.31,109,6,5);
  });
  R('shosai-mado', {
    name: '서재의 유리창(서쪽)', room: '9 판사 서재', kind: 'wall', size: [1.82, 2.6, 0.14],
    desc: '원작 6절: 잡담하는 사이 어느새 「窓の外に夕暗」. 서쪽 벽의 腰高 硝子戸 창(창턱 0.75m, 두 짝, 가로살 셋)과 창밖 풍경판(이웃 지붕·잎 진 나무·전봇대). 고증 추정. 상태: o.dusk 이면 夕暗 하늘(`#6a5a7a`→`#d08a5a`), 기본은 겨울 낮. o.open(0~1).',
    build: (o = {}) => {
      const g = slider('glass', { sill: 0.75, open: o.open, koshi: 0.0, wood: 0x8a6a48 });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.1), new THREE.MeshBasicMaterial({ map: skyTex(!!o.dusk) }));
      m.position.set(0, 0.75 + 0.53, 0.004); g.add(m);
      return g;
    },
  });
  R('meishi', {
    name: '아케치 고고로의 명함', room: '9 판사 서재', kind: 'hand', size: [0.055, 0.001, 0.091],
    desc: '원작 5절: 판사가 고개를 갸웃하던 중 「明智小五郎」의 명함이 들어온다. 흰 두꺼운 종이(5.5×9.1cm)에 세로로 이름만(주소는 원작에 없음). 고증 추정. 상태 없음.',
    build: () => {
      const t = tex('meishi', 110, 182, (x, w, h) => { agePaper(x, w, h, '#f3f0e8', 881, 2); vwrite(x, ['아케치 고고로'], { right: w / 2, top: 22, size: 19, lh: 1.08 }); });
      return grp(B(0.055, 0.0006, 0.091, 0xf3f0e8, 0, 0.0003, 0, { t: 0.0003, edges: false }), F(0.055, 0.091, t, 0, 0.0008, 0));
    },
  });
  R('chosho', {
    name: '양지 문답 기록(청취서)', room: '9 次の間', kind: 'hand', size: [0.26, 0.01, 0.36],
    desc: '원작 6절: 옆방에서 書生体の男이 문답을 「洋紙」에 받아 적었고(「サラサラ、サラサラ」), 낭독한 뒤 蕗屋가 署名하고 「拇印」을 찍었다. 洋紙 여섯 장을 오른쪽 위 こより로 묶었다. 제목 「聽取書」와 첫 문답 「問　六歌仙ノ屏風ヲ見タルハ何日ナリヤ／答　事件ノ二日前即チ三日ナリ」는 원작 대화의 요지를 문어체로 적은 **게임 창작**, 나머지 줄은 읽을 수 없는 잔글씨. 상태: o.signed 이면 끝에 「蕗屋清一郎」 서명과 붉은 拇印.',
    build: (o = {}) => {
      const t = tex('chosho' + (o.signed ? '-s' : ''), 520, 720, (x, w, h) => {
        agePaper(x, w, h, '#efe9da', 891, 5);
        vwrite(x, ['청취서'], { right: w - 36, top: 30, size: 30, lh: 1.15, weight: 'bold' });
        vwrite(x, ['문: 육가선 병풍을 본 것은 며칠인가', '답: 사건 이틀 전 곧 3일이다'], { right: w - 86, top: 40, size: 19, step: 36, lh: 1.03, hand: true, seed: 892 });
        for (let i = 0; i < 9; i++) scribbleV(x, w - 170 - i * 34, 40, 520 + (i % 3) * 60, 893 + i, 'rgba(30,26,22,.7)', 1.4);
        if (o.signed) {
          vwrite(x, ['후키야 세이이치로'], { right: 70, top: 390, size: 20, lh: 1.05, hand: true, seed: 905 });
          x.fillStyle = 'rgba(178,40,32,.78)'; x.beginPath(); x.ellipse(70, 610, 18, 24, 0.1, 0, 7); x.fill();
          x.strokeStyle = 'rgba(239,233,218,.55)'; x.lineWidth = 1.2; for (let r0 = 4; r0 < 22; r0 += 4) { x.beginPath(); x.ellipse(70, 612, r0 * 0.75, r0, 0.1, 0.3, 5.6); x.stroke(); }
        }
      });
      const g = new THREE.Group();
      for (let i = 0; i < 6; i++) g.add(B(0.26, 0.0012, 0.36, i % 2 ? 0xe9e2d0 : K.paper, (i - 3) * 0.0015, 0.0006 + i * 0.0013, (i - 3) * -0.001, { t: 0.0004, edges: false }));
      add(g, F(0.26, 0.36, t, 0.003, 0.0084, 0.002), torus(0.006, 0.0012, 0xd8cdb0, 0.11, 0.0088, -0.16, { rx: HP, ts: 10 }));
      return centerXZ(g);
    },
  });
  R('zataku', {
    name: '옆방 좌탁(받아 적는 자리)', room: '9 次の間', kind: 'floor', size: [1.2, 0.4, 0.75],
    desc: '서재 襖 바로 뒤, 書生体の男이 문답을 받아 적은 느티 座卓(1.2×0.75, 높이 0.33m): 두꺼운 윗판과 幕板, 다리 넷. 위에 잉크병과 펜, 吸取紙, 文鎮, 빈 洋紙 묶음. 고증 추정. 상태 없음. userData.itemAt = 윗판 가운데(조서 자리).',
    build: () => {
      const g = new THREE.Group(), top = 0.33;
      add(g, B(1.2, 0.04, 0.75, 0xffffff, 0, top - 0.02, 0, { mat: grainMat('keyaki', '#74482a', '#4a2a16', { n: 30, wave: 5 }), t: 0.004 }));
      [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.06, top - 0.04, 0.06, K.keyakiD, sx * 0.53, (top - 0.04) / 2, sz * 0.31)));
      add(g, B(1.0, 0.06, 0.02, K.keyakiD, 0, top - 0.07, 0.31), B(1.0, 0.06, 0.02, K.keyakiD, 0, top - 0.07, -0.31));
      add(g, lathe([[0.022, 0], [0.024, 0.04], [0.012, 0.05], [0.01, 0.06], [0, 0.06]], gmat(0x2a2a3a, 0.85), 0.42, top, -0.2, { t: 0.0015 }), rod([0.3, top + 0.005, -0.12], [0.42, top + 0.005, -0.1], 0.004, 0x1a1a1a));
      add(g, B(0.3, 0.008, 0.22, 0x3a5a3a, 0.4, top + 0.004, 0.12, { t: 0.001 }), B(0.22, 0.02, 0.03, K.iron, -0.4, top + 0.01, -0.22, { t: 0.001 }), B(0.26, 0.01, 0.36, K.paper, -0.4, top + 0.005, 0.1, { t: 0.0006 }));
      return at(g, 0, top + 0.01, 0.0);
    },
  });
  R('shuniku', {
    name: '인주 그릇(손도장용)', room: '9 次の間', kind: 'hand', size: [0.12, 0.035, 0.07],
    desc: '원작 6절: 明智가 서명하고 「拇印」이라도 찍어 달라고 하자 蕗屋는 署名捺印했다. 흰 사기 朱肉 그릇(지름 6cm)의 뚜껑을 열어 옆에 두었다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, Cy(0.03, 0.028, 0.022, K.porcelain, -0.025, 0.011, 0, { seg: 18 }), Cy(0.026, 0.026, 0.004, 0xa8281e, -0.025, 0.021, 0, { seg: 16, ink: false }));
      add(g, lathe([[0.031, 0], [0.031, 0.008], [0.02, 0.014], [0, 0.016]], K.porcelain, 0.035, 0, 0.005, { t: 0.0015, seg: 18 }));
      return centerXZ(g);
    },
  });
})();
