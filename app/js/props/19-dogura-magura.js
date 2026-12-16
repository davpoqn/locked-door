// 〈도구라 마구라〉 소품 — 원작: ドグラ・マグラ (夢野久作, 1935). 근거: research/originals/19-dogura-magura.md, design/themes/19-dogura-magura.md
// 무대: 大正15년(1926) 10월 20일 / 11월 20일, 福岡 九州帝国大学 의학부 — 정신병과 東第一病棟(7호실·6호실·복도), 청색 페인트 목조 2층 본관(욕실·현관·교수실),
//       해방치료장, 법의학교실 해부실·천장 속·지하 시체냉장실. 회상(재연 꿈)으로 4월 25~26일의 姪浜 呉家 三番土蔵과 如月寺 方丈.
// 원작에 치수가 없는 것은 다이쇼 말 일본 관립 대학병원·농가·사찰의 실제 건축·도구 치수로 정했다(설계서의 "고증 추정").
// 수위 원칙: 환자(화자·呉モヨ子·해방치료장의 열 사람)는 소품으로 만들지 않는다. 시신·해부·교살과 그 도구(오비지메·타월·구속복)도 만들지 않는다.
//           빈 해부대, 덮은 관, 닫힌 냉장 서랍, 장부와 서류로만 전한다. 두루마리의 부패 미인도 6장은 형상 없는 색면으로만 그린다.
(() => {
  const T = G.Toon;
  const ID = '19-dogura-magura';
  G.PropLib.theme(ID, { title: '도구라 마구라', desc: '大正15년(1926) 가을, 九州帝大 정신병과 7호실에서 이름 없이 깨어난다. 복도 끝 철망 속 시계의 「ブウウ…ンンン」에서 시작해 교수실의 두루마리 끝까지 갔다가 다시 같은 종소리로 돌아온다.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(실제 재료 색) ----------
  const K = {
    conc: 0x56605f, concD: 0x3f4847, concL: 0x6c7574,
    ceil: 0xe4e2da, whiteP: 0xe8e6de, whitePO: 0xd6d3c8,
    terr: 0x8d8a82, terrD: 0x6f6c65,
    blueDoor: 0x46677a, blueDoorD: 0x34505f,
    honkan: 0x5d7f93, honkanD: 0x48687a, trim: 0xe2ded2,
    iron: 0x2b2b2d, ironD: 0x1c1c1e, rust: 0x6d4a33, brass: 0xb08d4a, brassD: 0x86693a, nickel: 0xaeb1b2, silver: 0xc6c6c0, steel: 0x9ea3a6,
    frost: 0xc6cdca, glass: 0xbfd0cc,
    linen: 0xecebe4, linenS: 0xdedcd2, ticking: 0xcfc9b8,
    shiraki: 0xd9c39a, shirakiD: 0xbfa77a, hinoki: 0xc8a676, sugi: 0x9a6d47, sugiD: 0x6d4b30, oak: 0x8b6a40, oakD: 0x6a4f30,
    walnut: 0x5a3f2a, darkW: 0x3e2c1f, mahog: 0x5c3324,
    rattan: 0xc2a36a, rattanD: 0x9c7f4c,
    leather: 0x2a2523, leatherB: 0x6a4a32, leatherR: 0x7a3a2a,
    enamel: 0xeeece4,
    egg: 0xe6d39a, eggD: 0xcdb97e, cream: 0xddd3b8, wains: 0x5a4130,
    lino: 0x7a6550, linoD: 0x5e4d3d, plank: 0x8a6c48,
    baize: 0x3e5a3c, baizeD: 0x2f4630,
    daruma: 0xa8322a, gold: 0xc9a64a, goldD: 0x9a7a2c, frameGold: 0xb8963e,
    merinos: 0x3d5a8a, merinosD: 0x2e4670, dust: 0x9a978e,
    brick: 0x8e4a36, brickD: 0x6e3828, mortar: 0xb9ab95,
    sand: 0xe9e6dc, sandD: 0xcfcabd, soil: 0x6a5a46,
    bark: 0x7e7a70, barkD: 0x5f5b52, leafDry: 0xb59a4e, leafG: 0x4f6a3a, leafD: 0x34482e,
    shikkui: 0xe3dfd4, shikkuiO: 0xd5cfbf, yaki: 0x2b2622, kawara: 0x5a5d61, kawaraD: 0x404246, copper: 0x6e4a32, verd: 0x5f8a78,
    marble: 0xddd6c4, marbleD: 0xc5bda8,
    ukon: 0xc99a2e, shikoku: 0x2e1f2e, kon: 0x1f2a4a, jade: 0x4f7d62, ivory: 0xe8dfc6,
    paper: 0xece5d2, paperY: 0xe0d3b2, washi: 0xe9e2cc, kraft: 0xa9865a, news: 0xd9d2bd, card: 0xe6e1d4,
    black: 0x1b1a1e, white: 0xe9e6dc,
    asagi: 0x7aa6a3, asagiD: 0x5e8a87, indigo: 0x2e3b52, beni: 0x8a3a32,
    straw: 0xc3ad72, strawD: 0xa48f58, bamboo: 0xa79a5c,
    uniform: 0x1f2024, shimofuri: 0x6c6a66,
  };

  // ---------- 도우미 ----------
  const tk = (...d) => Math.max(0.0015, Math.min(0.016, Math.min(...d) * 0.2));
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
  const lmat = (c) => MC['l' + c] || (MC['l' + c] = new THREE.MeshBasicMaterial({ color: c }));
  const lump = (sx, sy, sz, c, x, y, z, seed, o = {}) => M(lumpGeo(sx, sy, sz, seed, o.detail || 0, o.amp), c, x, y, z, Object.assign({ edges: false, t: tk(sx, sy, sz) * 0.7 }, o));
  const S = (w, h, t, x, y, z, o = {}) => T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));
  const flat = (w, d, t, x, y, z, o = {}) => S(w, d, t, x, y, z, Object.assign({ rx: -PI / 2 }, o));   // 눕힌 종이(텍스처 위쪽 = 뒤 -z)
  const disc = (r, c, x, y, z, o = {}) => M(new THREE.CircleGeometry(r, o.seg || 28), c, x, y, z, Object.assign({ rx: -PI / 2, ink: false }, o));
  const SM = (w, h, m, x = 0, y = 0, z = 0, o = {}) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); s.position.set(x, y, z); if (o.rx) s.rotation.x = o.rx; if (o.ry) s.rotation.y = o.ry; if (o.rz) s.rotation.z = o.rz; s.receiveShadow = true; return s; };   // 재질 지정 판(철망 등)
  const glowBall = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), lmat(c)); m.position.set(x, y, z); return m; };
  const glowBox = (c, w, h, d, x, y, z) => T.glow(c, w, h, d, x, y, z);
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  const bmatT = (key, w, h, draw, extra) => MC['bt' + key] || (MC['bt' + key] = new THREE.MeshBasicMaterial(Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  const amatT = (key, w, h, draw) => MC['at' + key] || (MC['at' + key] = T.mat(0xffffff, { map: tex(key, w, h, draw), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }));   // 철망처럼 뚫린 면
  // 텍스처 판(두께 있는 종이·판)
  const TB = (w, h, d, m, x, y, z, o = {}) => B(w, h, d, 0xffffff, x, y, z, Object.assign({ mat: m }, o));

  // ---------- 캔버스 그림 도우미 ----------
  const FM = '"Gowun Batang",serif';
  const FG = '"Gowun Dodum",sans-serif';
  const FB = '"Gowun Batang",serif';   // 붓글씨(행서) 흉내
  const FK = '"Gowun Batang",serif';   // 가는 여자 붓글씨(小野鵞堂流 흉내)
  const FS = 'Georgia,"Times New Roman",serif';
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  function paperBG(x, w, h, col, seed, o = {}) {
    x.fillStyle = col; x.fillRect(0, 0, w, h);
    speck(x, w, h, Math.round(w * h / 900), o.speck || '#8c7d5e', 1.6, seed, 0.04, 0.14);
    const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(90,70,40,${o.age == null ? 0.22 : o.age})`);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (o.folds) { x.strokeStyle = 'rgba(80,65,45,.28)'; x.lineWidth = 1.5; o.folds.forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a * w, b * h); x.lineTo(c * w, d * h); x.stroke(); }); }
  }
  // 세로쓰기 한 줄. 손글씨는 o.jit 으로 흔들린다. o.rise: 줄이 오른쪽 위로 올라가는 버릇(가로쓰기용 htext에서 씀)
  function vtext(x, s, cx, y0, size, o = {}) {
    const gap = o.gap || 1.08, r = o.jit ? rng(o.seed || s.length * 7 + 1) : null;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    let y = y0;
    for (const ch of s) {
      if (ch === ' ' || ch === '　') { y += size * gap * 0.7; continue; }
      let dx = 0, dy = 0, rot = 0, sc = 1;
      if (r) { dx = (r() - 0.5) * size * o.jit; dy = (r() - 0.5) * size * o.jit * 0.5; rot = (r() - 0.5) * o.jit * 0.7; sc = 1 + (r() - 0.5) * o.jit * 0.6; }
      if (ch === '、' || ch === '。') { dx += size * 0.36; dy -= size * 0.36; }
      const rotCh = (ch === 'ー' || ch === '―' || ch === '…' || ch === '…' || ch === '\uff5e') ? PI / 2 : 0;
      x.save(); x.translate(cx + dx, y + dy); x.rotate(rot + rotCh); x.scale(sc, sc); x.fillText(ch, 0, 0); x.restore();
      y += size * gap * ((ch === '、' || ch === '。') ? 0.7 : 1);
    }
    return y;
  }
  function vblock(x, s, right, top, size, perCol, colGap, o = {}) {
    const cols = [];
    for (let i = 0; i < s.length; i += perCol) cols.push(s.slice(i, i + perCol));
    cols.forEach((c, i) => vtext(x, c, right - i * colGap, top, size, Object.assign({}, o, { seed: (o.seed || 3) + i * 17 })));
    return cols.length;
  }
  // 가로쓰기 한 줄(손글씨 흔들림·오른쪽 위로 올라가는 버릇)
  function htext(x, s, x0, y0, size, o = {}) {
    const r = o.jit ? rng(o.seed || s.length * 11 + 3) : null, gap = o.gap || 1.0, rise = o.rise || 0;
    x.textAlign = 'left'; x.textBaseline = 'middle';
    let xx = x0, k = 0;
    for (const ch of s) {
      let dy = 0, rot = 0;
      if (r) { dy = (r() - 0.5) * size * o.jit * 0.5; rot = (r() - 0.5) * o.jit * 0.5; }
      x.save(); x.translate(xx, y0 - k * size * rise + dy); x.rotate(rot - rise * 0.6); x.fillText(ch, 0, 0); x.restore();
      const wch = /[ -~]/.test(ch) ? size * 0.55 : size;
      xx += wch * gap; k += wch / size;
    }
    return xx;
  }
  function scribble(x, cx, y0, y1, size, seed, col = 'rgba(30,25,20,.55)') {   // 읽히지 않는 세로 글씨 한 줄
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, size * 0.08);
    for (let y = y0; y < y1; y += size * (0.9 + r() * 0.4)) {
      x.beginPath(); x.moveTo(cx - size * 0.35 + r() * size * 0.2, y);
      for (let k = 0; k < 3; k++) x.lineTo(cx + (r() - 0.5) * size * 0.8, y + r() * size * 0.7);
      x.stroke();
    }
  }
  function hscribble(x, x0, x1, y, size, seed, col = 'rgba(30,25,20,.55)') {   // 읽히지 않는 가로 글씨 한 줄
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, size * 0.09);
    for (let xx = x0; xx < x1; xx += size * (0.8 + r() * 0.5)) {
      x.beginPath(); x.moveTo(xx, y - size * 0.3 + r() * size * 0.2);
      for (let k = 0; k < 3; k++) x.lineTo(xx + r() * size * 0.7, y + (r() - 0.5) * size * 0.7);
      x.stroke();
    }
  }
  function grainLines(x, x0, w, h, n, seed, col = 'rgba(40,25,10,.22)') {
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = 1;
    for (let k = 0; k < n; k++) { const gx = x0 + 2 + r() * (w - 4); x.beginPath(); x.moveTo(gx, 0); x.bezierCurveTo(gx + 4, h * 0.3, gx - 4, h * 0.6, gx + 1, h); x.stroke(); }
  }
  const woodMat = (key, base, seed = 3, o = {}) => tmat('wood-' + key, 128, 128, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 14, seed); speck(x, w, h, 40, '#1d140c', 1.2, seed, 0.05, 0.15);
    if (o.paint) { x.fillStyle = o.paint; x.globalAlpha = 0.92; x.fillRect(0, 0, w, h); x.globalAlpha = 1; speck(x, w, h, 30, o.chip || '#3a2c20', 2.6, seed + 9, 0.3, 0.8); }
  });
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
      if (o.lap) { x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(i * pw + pw - 5, 0, 5, h); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(i * pw + 2, 0, 3, h); }
    }
    x.restore();
    if (o.weather) speck(x, w, h, 260, '#2f2a25', 2.4, n + 5, 0.05, 0.22);
    if (o.dust) { x.fillStyle = 'rgba(160,156,146,.35)'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#b8b4aa', 2, n + 7, 0.1, 0.3); }
  });
  // 콘크리트(7호실의 「青黒い混凝土」): 거푸집 널 자국, 기공, 얼룩
  // Both halves of the blank west wall share one soft wash from the frosted
  // east window. Bake it into the formwork, with no floating transparent mesh.
  function wardDaylight(x,w,h,phase,half) {
    const night=phase==='night';
    x.save();
    x.translate(-half*w,0);
    const dim=x.createLinearGradient(0,0,0,h);
    dim.addColorStop(0,night?'#0c172ead':'#171d285b');
    dim.addColorStop(.53,night?'#14233864':'#221d170d');
    dim.addColorStop(1,'#0a101984');
    x.fillStyle=dim;x.fillRect(0,0,2*w,h);
    x.translate(w*(night?1.34:.97),h*(night?.48:.60));
    x.transform(1,.094,-.24,1,0,0);
    const shade=night?'#8cbae5':'#ffdfa0';
    const halo=x.createRadialGradient(0,0,0,0,0,422);
    halo.addColorStop(0,shade+'3d');halo.addColorStop(1,shade+'00');
    x.fillStyle=halo;x.fillRect(-422,-422,844,844);
    // Broad penumbra from frosted glass. The narrow dark bands follow the
    // actual grille and sill. No pixel filtering or shadow-map dependence.
    x.fillStyle=shade;
    for(let i=0;i<16;i++){
      const blur=2*i-15;
      x.globalAlpha=night?.012:.018;
      x.fillRect(-175-blur*2,-130-blur,350+4*blur,260+2*blur);
      x.globalAlpha=night?.005:.009;
      for(let j=0;j<8;j++)x.fillRect(-168+43*j+blur,-118-blur,35,236+blur*2);
    }
    x.restore();
  }
  const concreteMat = (key, base, seed, o = {}) => tmat('concrete-' + key, 512, 512, (x, w, h) => {
    const r = rng(seed); x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '20,28,28' : '120,130,128'},${0.05 + r() * 0.07})`; x.fillRect(0, i * h / 14, w, h / 14); x.fillStyle = 'rgba(15,20,20,.16)'; x.fillRect(0, i * h / 14, w, 2); }
    speck(x, w, h, 900, '#2a3132', 1.3, seed + 1, 0.15, 0.45);
    speck(x, w, h, 300, '#8a9392', 1.1, seed + 2, 0.1, 0.3);
    for (let i = 0; i < 8; i++) { const gx = r() * w, g2 = x.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(30,36,36,0)'); g2.addColorStop(0.4, `rgba(30,36,36,${0.06 + r() * 0.1})`); g2.addColorStop(1, 'rgba(30,36,36,0)'); x.fillStyle = g2; x.fillRect(gx, 0, 4 + r() * 18, h); }
    if(o.cast){
      wardDaylight(x,w,h,o.cast,o.half);
      // One 3.64 m run of concrete. Draw in continuous wall coordinates
      // for both halves so the contact stain cannot repeat at the seam.
      x.save();x.translate(-o.half*w,0);
      const cove=x.createLinearGradient(0,h*.69,0,h);
      cove.addColorStop(0,'#101c2100');cove.addColorStop(.83,'#17252c45');cove.addColorStop(1,'#101d26aa');
      x.fillStyle=cove;x.fillRect(0,h*.69,2*w,h*.31);
      for(const edge of [0,2*w]){
        const grad=x.createLinearGradient(edge,0,edge===0?68:2*w-68,0);
        grad.addColorStop(0,'#101b2199');grad.addColorStop(1,'#1b272c00');
        x.fillStyle=grad;x.fillRect(edge===0?0:2*w-68,0,68,h);
      }
      x.restore();
    }
    if (o.knock) {   // 손으로 두드리고 머리를 부딪친 자리(6호실 쪽 벽) — 핏자국은 없다
      for (let i = 0; i < 20; i++) { x.fillStyle = 'rgba(70,80,80,.25)'; x.beginPath(); x.ellipse(w * (0.4 + r() * 0.2), h * (0.52 + r() * 0.12), 3 + r() * 8, 2 + r() * 6, r() * 3, 0, 7); x.fill(); }
    }
  });
  // 인조석(研ぎ出し) 바닥
  const terrazzoMat = (key, base, seed) => tmat('terrazzo-' + key, 512, 512, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    speck(x, w, h, 5100, '#3c3a36', 1.65, seed, 0.17, 0.49);
    speck(x, w, h, 2600, '#e8e4da', 1.55, seed + 1, 0.21, 0.5);
    speck(x, w, h, 740, '#7a6450', 2.3, seed + 2, 0.16, 0.42);
    // Uneven polish in the older aggregate and shallow sweeps of the mop.
    const r=rng(seed+3);
    for(let i=0;i<13;i++){
      const a=w*r(),b=h*r(),angle=6.28*r();
      for(let j=0;j<17;j++){
        x.strokeStyle=j%3?'#1624240b':'#e6eada15';x.lineWidth=.52+r();
        x.beginPath();x.arc(a,b,84+j*1.42,angle+r()*.14,angle+.6+r()*.18);x.stroke();
      }
    }
    const g = x.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.12)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  const plasterMat = (key, base, seed, o = {}) => tmat('plaster-' + key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    speck(x, w, h, 260, '#7f7766', 1.3, seed, 0.03, 0.1);
    if (o.fresh) { x.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 12; i++) x.fillRect(0, i * 22, w, 9); }   // 갓 칠한 붓 결
    if (o.old) { const r = rng(seed + 3); for (let i = 0; i < 5; i++) { const cx = r() * w, cy = r() * h, g = x.createRadialGradient(cx, cy, 4, cx, cy, 50); g.addColorStop(0, 'rgba(90,70,40,.18)'); g.addColorStop(1, 'rgba(90,70,40,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); } }
  });
  // 철망(마름모) — 뚫린 면
  const wireMat = () => amatT('wire', 128, 128, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.strokeStyle = '#25272a'; x.lineWidth = 2.2;
    for (let i = -8; i < 16; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16 + h, h); x.stroke(); x.beginPath(); x.moveTo(i * 16, h); x.lineTo(i * 16 + h, 0); x.stroke(); }
  });
  // 젖빛유리(磨硝子)
  const frostMat = (mode) => {
    if (mode === 'dawn') return lmat(0x9fb3c2);
    if (mode === 'day') return lmat(0xdfe6e4);
    if (mode === 'night') return T.mat(0x3a4550);
    return tmat('frost', 64, 128, (x, w, h) => { x.fillStyle = '#c6cdca'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#ffffff', 1, 4, 0.1, 0.3); speck(x, w, h, 120, '#7f8a88', 1, 5, 0.05, 0.15); });
  };

  // 창 하나: 나무 틀 + 유리. glassMat 로 젖빛·투명·김 서림을 고른다. 앞면이 +z.
  function sashWindow(ww, wh, glassM, o = {}) {
    const g = grp(), f = o.frame || 0.05, fd = o.fd || 0.05, fc = o.fc || K.trim;
    [-1, 1].forEach((s) => g.add(B(f, wh, fd, fc, s * (ww / 2 - f / 2), wh / 2, 0)));
    [f / 2, wh - f / 2].forEach((y) => g.add(B(ww - 2 * f, f, fd, fc, 0, y, 0)));
    if (o.meeting !== false) g.add(B(ww - 2 * f, f * 0.8, fd, fc, 0, wh / 2, 0.006));   // 오르내리창 맞닿는 살
    if (o.mullion) g.add(B(0.025, wh - 2 * f, fd * 0.8, fc, 0, wh / 2, 0));
    g.add(B(ww - 2 * f, wh - 2 * f, 0.004, 0xffffff, 0, wh / 2, 0, { mat: glassM, t: 0.001, edges: false }));
    return g;
  }

  // ======================================================================
  // 1. 7호실(第七号室) — 시작과 끝의 방. 2間 사방(3.64m), 천장 3.6m, 푸르죽죽한 콘크리트
  // ======================================================================
  R('jinzoseki-floor', {
    name: '인조석 바닥 한 칸', room: '1 7호실 / 2 병동 복도', kind: 'floor', size: [1.82, 0.03, 1.82],
    desc: '7호실과 병동 복도의 단단하고 차가운 人造石 바닥(구간 1·2). 다이쇼 말 관립 병원에 흔한 회색 인조석 연마(研ぎ出し) 바닥 1間 각, 검은 쇄석·흰 대리석 알갱이, 칸마다 놋쇠 줄눈(고증 추정). 화자는 이 위에 대자로 누운 채 깨어난다. 상태: o.dawn 이면 새벽빛이 푸르스름하게 비친 색.',
    build: (o = {}) => {
      const g = grp();
      const tile=terrazzoMat(o.dawn?'dawn':'base',o.dawn?'#7f8a90':'#8d8a82',7);
      const cool=new THREE.MeshPhongMaterial({color:0xadafb3,map:tile.map,specular:0x17181a,shininess:25,userData:{fieldwork:true}});
      g.add(TB(1.82, 0.028, 1.82, cool, 0, 0.014, 0, { ink:false }));
      // Aged brass divider. Keep the narrow join visible without a luminous stripe.
      const divider=0x5c584a;
      [-1, 1].forEach((s) => { g.add(B(1.82, 0.001, 0.002, divider, 0, 0.0285, s * 0.909, { ink: false })); g.add(B(0.002, 0.001, 1.82, divider, s * 0.909, 0.0285, 0, { ink: false })); });
      return g;
    },
  });

  R('ward7-wall', {
    name: '7호실 콘크리트 벽(창)', room: '1 7호실 / 4 6호실', kind: 'wall', size: [1.82, 3.6, 0.2],
    desc: '「青黒い混凝土」 벽(구간 1). 세 면에 하나씩 크고 세로로 긴 磨硝子 창, 바깥쪽에 검은 철격자와 철망으로 2중 막았다. 젖빛유리라 얼굴은 악귀 같은 그림자로만 비친다. 창 0.9×1.8m·창턱 1.05m, 벽 두께 15cm, 거푸집 널 자국·시멘트 걸레받이(고증 추정). 상태: o.window = false 면 창 없는 벽(6호실과의 두꺼운 콘크리트 한 겹 벽, 침대가 놓이는 쪽), o.knock 이면 두드린 자국(핏자국 없음), o.bent 면 철격자 아래 한 구석이 조금 휜다(아래쪽 한 구석만), o.glass = "dawn"/"day"/"night" 로 유리 빛.',
    build: (o = {}) => {
      const key=o.cast?'ward-'+o.cast+o.half:o.knock?'ward-k':'ward';
      const g = grp(), W = 1.82, H = 3.6, D = 0.15, cm = concreteMat(key, '#56605f', o.knock ? 12 : 11, o);
      // Continue the same timber formwork across panels and the sill. The
      // window holes are real cutouts, so the crooked bars are still visible.
      const face=new THREE.MeshPhongMaterial({color:0xe9f1fc,emissive:0x171e21,map:cm.map,specular:0x070706,shininess:9,userData:{fieldwork:true}});
      const cast=(w,h,x,y)=>{
        const block=TB(w,h,D,face,x,y,D/2,{ink:false});
        block.userData.wallLining=true;
        const {position,uv,normal}=block.geometry.attributes;
        for(let i=0;i<position.count;i++)if(Math.abs(normal.getZ(i))>.9)
          uv.setXY(i,.5+(position.getX(i)+x)/W,(position.getY(i)+y)/H);
        g.add(block);
      };
      if (o.window === false) cast(W,H,0,H/2);
      else {
        const ww = 0.9, wh = 1.8, sill = 1.05, sw = (W - ww) / 2;
        cast(sw,H,-W/2+sw/2,H/2);cast(sw,H,W/2-sw/2,H/2);
        cast(ww,sill,0,sill/2);cast(ww,H-sill-wh,0,sill+wh+(H-sill-wh)/2);
        g.add(B(ww + 0.04, 0.04, 0.06, K.concD, 0, sill - 0.02, D + 0.02));   // 안쪽 창턱
        const win = sashWindow(ww, wh, frostMat(o.glass), { fc: 0x8d948f, frame: 0.045 });
        win.position.set(0, sill, 0.1); g.add(win);
        // 바깥 철격자(세로 7, 가로 3)와 철망 — 벽 두께 안(z 0.01~0.05)
        for (let i = 0; i < 7; i++) {
          const xx = -ww / 2 + 0.06 + i * (ww - 0.12) / 6;
          if (o.bent && i === 6) {
            g.add(C(0.009, 0.009, wh - 0.35, K.iron, xx, sill + 0.35 + (wh - 0.35) / 2, 0.02, { seg: 8 }));
            g.add(C(0.009, 0.009, 0.37, K.iron, xx - 0.03, sill + 0.17, 0.05, { seg: 8, rz: 0.16, rx: -0.22 }));
          } else g.add(C(0.009, 0.009, wh, K.iron, xx, sill + wh / 2, 0.02, { seg: 8 }));
        }
        [0.08, wh / 2, wh - 0.08].forEach((y) => g.add(B(ww, 0.04, 0.012, K.iron, 0, sill + y, 0.012)));
        g.add(SM(ww - 0.02, wh - 0.02, wireMat(), 0, sill + wh / 2, 0.04, { }));
      }
      g.add(B(W, 0.12, 0.014, K.concD, 0, 0.06, D + 0.007));   // 시멘트 걸레받이
      return g;
    },
  });

  // 7호실 문과 배식구가 있는 벽 한 칸(1間). 문은 방 안쪽(+z)으로 열린다.
  R('ward7-door', {
    name: '청색 칠 판문과 배식구', room: '1 7호실 / 2 병동 복도 / 4 6호실', kind: 'wall', size: [1.82, 3.6, 0.18],
    desc: '철인가 싶은 튼튼한 청색 칠 판문, 안쪽엔 열쇠구멍만 뚫린 놋쇠 금구 — 얼굴은 비치지 않고 누런 빛만 반사한다(구간 1). 열 때 「ギイイ――ッ」, 닫힐 때 육중한 반향. 문 옆 바닥과 스치게 단 작은 쪽문(切戸)로 배식이 들어온다. 문 0.9×2.0m, 두께 5cm, 무쇠 경첩 셋, 배식구 0.36×0.30m(고증 추정). 상태: o.open 이면 문이 안쪽으로 열린다(0~1 비율도 됨), o.hatch 면 배식구가 열린다, o.outside 면 복도 쪽 면(빗장·당김 손잡이), o.knob 이면 6호실처럼 큰 놋쇠 손잡이(把手), o.peep 이면 문 위(2.26m)의 엿보기 구멍 덮개가 열리고 안쪽에 눈빛 한 점 — 원작에 없는 2회차 엔딩 장치(게임 추가).',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 3.6, D = 0.15, cm = concreteMat('ward', '#56605f', 11);
      const dw = 0.9, dh = 2.0, dx = -0.3, hw = 0.36, hh = 0.3, hx = 0.5;
      const facing=o.outside?new THREE.MeshPhongMaterial({map:cm.map,emissive:0x0d1114,specular:0x070706,shininess:9,userData:{fieldwork:true}}):cm;
      const wallPart = (x0, x1, y0, y1) => {
        const x=(x0+x1)/2,y=(y0+y1)/2;
        const block=TB(x1-x0,y1-y0,D,facing,x,y,D/2,o.outside?{ink:false}:{});
        if(o.outside){
          // One pour around both openings, with the same dado height as
          // the neighbouring wall. Leave both openings and reveals intact.
          block.userData.wallLining=true;
          const {position,uv,normal}=block.geometry.attributes;
          for(let i=0;i<position.count;i++)if(Math.abs(normal.getZ(i))>.9)
            uv.setXY(i,.5+(position.getX(i)+x)/W,(position.getY(i)+y)/H);
        }
        g.add(block);
      };
      wallPart(-W / 2, dx - dw / 2, 0, H);
      wallPart(dx - dw / 2, dx + dw / 2, dh, H);
      wallPart(dx + dw / 2, hx - hw / 2, 0, H);
      wallPart(hx - hw / 2, hx + hw / 2, hh, H);
      wallPart(hx + hw / 2, W / 2, 0, H);
      // 문틀(칠한 나무 케이싱)
      [-1, 1].forEach((s) => g.add(B(0.06, dh + 0.06, 0.03, K.blueDoorD, dx + s * (dw / 2 + 0.03), (dh + 0.06) / 2, D + 0.015)));
      g.add(B(dw + 0.12, 0.06, 0.03, K.blueDoorD, dx, dh + 0.03, D + 0.015));
      // 문짝: 경첩은 왼쪽(-x), 방 안쪽으로 열림
      const ang = o.open === true ? 1.4 : (typeof o.open === 'number' ? o.open * 1.4 : 0);
      // Both banks in the corridor face local +Z. Recess the panel
      // to keep the working hardware inside the existing 18 cm casing.
      const hp = piv(g, dx - dw / 2, 0, o.outside ? .087 : D - 0.03, { ry: -ang });
      const dm = woodMat('bluedoor', '#7a5a3a', 21, { paint: '#46677a', chip: '#5a4a36' });
      hp.add(TB(dw - 0.01, dh - 0.01, 0.05, dm, dw / 2, dh / 2, 0));
      [0.35, 1.0, 1.65].forEach((y) => hp.add(B(dw * 0.94, 0.018, 0.006, K.blueDoorD, dw / 2, y, 0.028, { ink: false })));   // 판 이음 띠
      [0.22, 1.0, 1.78].forEach((y) => { hp.add(B(0.2, 0.05, 0.012, K.iron, 0.1, y, 0.03)); hp.add(C(0.014, 0.014, 0.09, K.ironD, 0.0, y, 0.03, { seg: 10 })); });
      hp.add(B(0.07, 0.17, 0.008, K.brass, dw - 0.11, 1.0, 0.029, { t: 0.003 }));   // 열쇠구멍만 있는 놋쇠 금구
      hp.add(B(0.012, 0.03, 0.002, K.ironD, dw - 0.11, 0.99, 0.0335, { ink: false }));
      hp.add(C(0.007, 0.007, 0.002, K.ironD, dw - 0.11, 1.008, 0.0335, { rx: PI / 2, ink: false, seg: 10 }));
      if (o.outside) {
        if (o.knob) { hp.add(C(0.012, 0.012, 0.032, K.brassD, dw - 0.11, 1.05, 0.042, { rx: PI / 2 })); hp.add(BL(0.034, K.brass, dw - 0.11, 1.05, 0.057)); }
        else { hp.add(B(0.022, 0.16, 0.022, K.iron, dw - 0.11, 1.18, 0.06)); [1.1, 1.26].forEach((y) => hp.add(B(0.02, 0.02, 0.04, K.iron, dw - 0.11, y, 0.04))); }
        hp.add(B(0.22, 0.035, 0.02, K.iron, dw - 0.2, 1.45, 0.037)); hp.add(B(0.06, 0.06, 0.03, K.iron, dw - 0.08, 1.45, 0.041));   // 빗장(閂)
      } else if (o.knob) { hp.add(C(0.012, 0.012, 0.06, K.brassD, dw - 0.11, 1.05, 0.055, { rx: PI / 2 })); hp.add(BL(0.034, K.brass, dw - 0.11, 1.05, 0.09)); }
      // 배식구 쪽문: 위쪽 경첩, 방 안으로 들어 올려 연다
      const hpv = piv(g, hx, hh, D - 0.03, { rx: o.hatch ? -1.2 : 0 });
      hpv.add(TB(hw - 0.01, hh - 0.01, 0.03, dm, 0, -hh / 2, 0));
      hpv.add(B(0.08, 0.02, 0.02, K.iron, 0, -hh + 0.05, 0.022));
      [-1, 1].forEach((s) => hpv.add(B(0.06, 0.02, 0.01, K.iron, s * 0.11, -0.012, 0.018)));
      // 문 위 엿보기 구멍(게임 추가: 2회차 엔딩 장치) — 평소엔 놋쇠 덮개로 닫혀 벽과 구별이 안 된다
      g.add(B(0.16, 0.06, 0.006, o.peep ? K.ironD : K.brassD, dx, 2.26, D + 0.003, { t: 0.002 }));
      if (o.peep) { g.add(B(0.16, 0.06, 0.006, K.brassD, dx + 0.17, 2.26, D + 0.006, { t: 0.002 })); g.add(glowBox(0xd8e0e6, 0.012, 0.008, 0.002, dx + 0.02, 2.262, D + 0.007)); }
      g.add(B(W, 0.12, 0.014, K.concD, 0, 0.06, D + 0.007));
      return g;
    },
  });

  const plateTex = (num) => tex('ward-faced-' + num, 192, 320, (x, w, h) => {
    // The same inscription, with the ward number occupying the field of
    // the sign. The small department heading is for inspection distance.
    x.fillStyle='#e7e3d3';x.fillRect(0,0,w,h);
    x.strokeStyle='#47504c';x.lineWidth=3;x.strokeRect(5,5,w-10,h-10);
    x.fillStyle='#131d20';x.textAlign='center';x.textBaseline='middle';
    x.font='bold 21px '+FG;
    x.fillText('정신과 동 제1병동',96,39,166);
    x.font='bold 224px Arial, sans-serif';
    x.fillText(String(num),num===7?103:96,164,137);
    if(num===7){x.font='bold 22px '+FG;x.fillText('제',26,94)}
    x.font='bold 34px '+FG;x.fillText('호실',96,274);
  });
  R('ward-nameplate', {
    name: '병실 표찰 ‘제7호실’', room: '2 병동 복도', kind: 'wall', size: [0.19, 0.314, 0.104],
    desc: '문 옆의 길이 1척쯤의 흰 페인트 표찰, 고딕체 검은 글씨로 작게 「精、東、第一病棟」, 그 아래 크게 「第七号室」 — 환자 이름표는 없다(구간 2). 세로 약 31cm 나무판, 나사 둘, 중심 높이 1.6m(고증 추정). 상태: o.num = 6 이면 6호실 표찰 「六号室」.',
    build: (o = {}) => {
      const g = grp(), n = o.num === 6 ? 6 : 7;
      const k='wardFace'+n,face=plateTex(n);
      const finish=MC[k]||(MC[k]=new THREE.MeshPhongMaterial({
        color:0xa9ada7,map:face,emissive:0x424344,emissiveMap:face,specular:0x040404,shininess:12
      }));
      // A shallow bevel presents the enamel to both the standing eye
      // and the overhead camera. The back stays flush with the wall.
      const offset=(x,y)=>(.095+x)*.36+(.157-y)*.067;
      const mount=(part,back)=>{
        const geo=part.geometry,points=geo.attributes.position;
        for(let i=0;i<points.count;i++)if(!back||points.getZ(i)>0)
          points.setZ(i,points.getZ(i)+offset(points.getX(i),points.getY(i)));
        geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();
        g.add(part);
      };
      mount(B(.19,.314,.01,0x65645a,0,1.6,.005,{ink:false}),true);
      mount(SM(.185,.309,finish,0,1.6,.011),false);
      [1.741,1.459].forEach(y=>g.add(C(.005,.005,.004,K.brassD,0,y,.012+offset(0,y-1.6),{rx:PI/2-.067,rz:.345,seg:8,t:.001})));
      // Mount both plates over the 15 cm lining, not behind it.
      for(const part of g.children)part.position.z+=.151;
      return g;
    },
  });

  const bulbDust = () => tmat('bulb-dust', 64, 64, (x, w, h) => { x.fillStyle = '#d9d3bf'; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#8c8470', 1.6, 6, 0.15, 0.4); });
  R('bare-bulb', {
    name: '먼지 앉은 맨 전구와 죽은 파리', room: '1 7호실 / 8 해부실 지하 냉장실', kind: 'floor', size: [0.11, 0.66, 0.11],
    desc: '7호실 천장에 먼지 덮인 맨 전구 하나 매달려 붉누런 빛을 내고, 유리구 옆구리에 큰 파리 한 마리가 죽은 듯 붙어 있다(구간 1). 아침엔 꺼진다. 천장 소품: y=0이 전구 밑, 꼭대기(천장 장식 받침)를 천장에 맞춰 매단다. 16촉광 탄소·텅스텐 서양배형 전구, 놋쇠 소켓, 무명 감은 코드(고증 추정). 상태: o.lit 이면 붉누런 빛, o.dim 이면 지하 냉장실의 누렇고 작은 더러운 전구(파리 없음).',
    build: (o = {}) => {
      const g = grp(), lit = o.lit;
      const bm = lit ? lmat(o.dim ? 0xc9a24a : 0xffc27a) : bulbDust();
      g.add(lathe([[0, 0], [0.018, 0.004], [0.04, 0.025], [0.05, 0.05], [0.045, 0.075], [0.026, 0.095], [0.016, 0.105], [0.016, 0.11]], 0xffffff, 0, 0, 0, { mat: bm, ink: !lit }));
      g.add(C(0.017, 0.019, 0.045, K.brass, 0, 0.13, 0, { seg: 14 }));
      g.add(C(0.003, 0.003, 0.48, 0x3a332a, 0, 0.39, 0, { seg: 6, t: 0.001 }));
      g.add(C(0.045, 0.05, 0.03, K.whitePO, 0, 0.645, 0, { seg: 16 }));
      if (!o.dim) {
        g.add(lump(0.012, 0.007, 0.007, 0x1a1a1a, 0.049, 0.055, 0.0, 41, { amp: 0.2, t: 0.001 }));   // 파리
        [-1, 1].forEach((s) => g.add(B(0.012, 0.0005, 0.005, 0x8c9090, 0.052, 0.058, s * 0.005, { rz: -0.3, ry: s * 0.4, ink: false })));
      }
      return g;
    },
  });

  function bedLinen(w,h,d,y,z,kind,towel){
    const pillow=kind==='pillow';
    const cloth=tex('linen-'+kind+(towel?'-towel':''),256,256,(x,a,b)=>{
      const r=rng(23);
      x.fillStyle=kind==='mattress'?'#b3ab9a':towel?'#d3d5d2':'#d4d1c9';x.fillRect(0,0,a,b);
      for(let i=0;i<256;i+=2){
        x.fillStyle=i%4?'#89868220':'#fff8ed35';x.fillRect(0,i,a,1);x.fillRect(i,0,1,b);
      }
      for(let k=0;k<26;k++){
        const u=r()*a,v=k%2?0:b;
        x.strokeStyle='#65666620';x.lineWidth=.3+1.6*r();x.beginPath();x.moveTo(u,v);
        x.quadraticCurveTo(u+7,v+(128-v)*.11,u+r()*19,v+(128-v)*r()*.33);x.stroke();
      }
      for(const v of [4,8,246,250]){x.fillStyle='#72706c88';x.fillRect(0,v,a,1);x.fillStyle='#f5eee3b3';x.fillRect(0,v+1,a,1)}
      if(kind==='cover'){
        // Compression where the pillow and the folded sheet rest. The
        // ambient contact remains local to the mattress as the bed turns.
        x.save();x.translate(a*.5,b*.13);x.scale(1,.35);
        const contact=x.createRadialGradient(0,0,20,0,0,101);
        contact.addColorStop(0,'#241e1ad6');contact.addColorStop(.70,'#35271d72');contact.addColorStop(1,'#493e2400');
        x.fillStyle=contact;x.fillRect(-110,-110,220,220);x.restore();
        x.fillStyle='#51443b42';x.fillRect(0,b*.28,a,3);
      }
      if(pillow){
        for(const u of [13,16,239,242]){
          x.fillStyle=u%2?'#82755694':'#fff7dcaa';x.fillRect(u,0,2,b);
        }
        const shade=x.createLinearGradient(0,0,0,b);
        shade.addColorStop(0,'#69584972');shade.addColorStop(.44,'#fffaee46');shade.addColorStop(1,'#61534288');
        x.fillStyle=shade;x.fillRect(0,0,a,b);
      }
      if(pillow&&towel){x.fillStyle='#71848985';x.fillRect(0,113,a,24);x.fillRect(0,141,a,3)}
      if(kind==='sheet'){
        x.fillStyle='#52534d38';x.fillRect(0,0,a,28);
        x.fillStyle='#f7f3e9';x.fillRect(0,25,a,2);
      }
    });
    const geo=new THREE.BoxGeometry(w,h,d,24,6,26),pos=geo.attributes.position;
    const half=new THREE.Vector3(w/2,h/2,d/2),rad=h*(pillow?.48:.33);
    const lim=half.clone().addScalar(-rad),q=new THREE.Vector3(),u=new THREE.Vector3();
    for(let i=0;i<pos.count;i++){
      q.fromBufferAttribute(pos,i);
      u.x=Math.sign(q.x)*Math.min(Math.abs(q.x),lim.x);
      u.y=Math.sign(q.y)*Math.min(Math.abs(q.y),lim.y);
      u.z=Math.sign(q.z)*Math.min(Math.abs(q.z),lim.z);
      q.sub(u).setLength(rad).add(u);
      const a=q.x/half.x,b=q.z/half.z;
      if(pillow){
        if(q.y<0){
          // Wider flat underside. The old sharp ridge left the hem hovering.
          q.y=Math.max(-half.y,q.y*1.8)-.007;
        }else{
          q.y*=1-.37*(a**4+b**4);
          q.y-=.006*Math.exp(-4*(a*a+b*b))+.007*Math.exp(-750*(Math.abs(a)-.85)**2);
        }
        q.x*=1-.08*b**4;q.z*=1-.047*a**4;
        q.y+=.004*Math.sin(26*a)*b**6;
      }else if(kind==='sheet'){
        q.y+=.003*Math.sin(a*20+.93*b)+.003*Math.cos(b*14)*a**4;
        q.y+=.009*Math.exp(-((b+.8)**2)*500);
      }
      pos.setXYZ(i,q.x,q.y,q.z);
    }
    geo.computeVertexNormals();
    const mat=new THREE.MeshLambertMaterial({map:cloth,color:0xcbd6df,userData:{fieldwork:true}});
    return M(geo,0,0,y,z,{mat,ink:false});
  }
  R('iron-bed', {
    name: '튼튼한 철제 침대', room: '1 7호실 / 4 6호실', kind: 'floor', size: [1.0, 1.09, 2.03],
    desc: '창 없는 벽 밑에 튼튼한 철제 침대 하나, 입구 쪽을 머리맡으로 놓였고 새하얀 침구가 반듯이 깔려 아무도 잔 적 없는 듯하다(구간 1). 6호실에도 안쪽 벽 밑에 철제 침대, 흰 타월로 싼 큰 베개와 흰 담요(구간 2). 흰 칠 무쇠 파이프(칠이 벗겨진 자리), 머리판 1.05m·발판 0.8m, 철망 스프링, 다리는 바닥 고정 쇠(보호실, 고증 추정). 머리 쪽이 -z. 상태: o.towel 이면 6호실의 타월 싼 큰 베개와 흰 담요, o.mussed 면 이불이 흐트러진다.',
    build: (o = {}) => {
      const g = grp(), W = 0.92, L = 1.95, wp = woodMat('bedpaint', '#2b2b2d', 4, { paint: '#d8d6cc', chip: '#2b2b2d' });
      const pipe = (r, h, x, y, z, op = {}) => g.add(C(r, r, h, 0xffffff, x, y, z, Object.assign({ mat: wp, seg: 10 }, op)));
      [[-1, -1, 1.05], [1, -1, 1.05], [-1, 1, 0.8], [1, 1, 0.8]].forEach(([sx, sz, h]) => {
        pipe(0.022, h, sx * W / 2, h / 2, sz * L / 2);
        g.add(BL(0.028, K.whitePO, sx * W / 2, h + 0.01, sz * L / 2));
        g.add(B(0.08, 0.01, 0.08, K.iron, sx * W / 2, 0.005, sz * L / 2));   // 바닥 고정 쇠
        for(const y of [.026,.355,h-.061])
          g.add(C(.029,.031,.027,K.iron,sx*W/2,y,sz*L/2,{seg:12,ink:false}));
        g.add(C(.032,.028,.014,K.whitePO,sx*W/2,h-.035,sz*L/2,{seg:12,ink:false}));
      });
      [[-1, 0.98, 0.62], [1, 0.74, 0.58]].forEach(([sz, y1, y2]) => {
        [y1, y2].forEach((y) => pipe(0.014, W, 0, y, sz * L / 2, { rz: PI / 2 }));
        for (let i = 1; i < 6; i++) pipe(0.009, y1 - y2, -W / 2 + i * W / 6, (y1 + y2) / 2, sz * L / 2);
      });
      [-1, 1].forEach((s) => g.add(B(0.035, 0.05, L, 0xffffff, s * (W / 2 - 0.005), 0.36, 0, { mat: wp })));
      g.add(B(W - 0.04, 0.012, L - 0.04, 0x555a5c, 0, 0.37, 0));   // 철망 스프링
      g.add(bedLinen(W-.04,.13,L-.06,.44,0,'mattress'));
      g.add(bedLinen(W-.03,.018,L-.05,.51,0,'cover'));
      if (o.mussed) g.add(lump(W - 0.1, 0.14, 1.1, K.linenS, 0.03, 0.57, 0.35, 73, { amp: 0.3, detail: 1 }));
      else g.add(bedLinen(W-.02,.044,1.35,.534,.27,'sheet',o.towel));
      g.add(bedLinen(o.towel?.62:.54,o.towel?.16:.128,o.towel?.38:.34,o.towel?.594:.579,-.72,'pillow',o.towel));
      return g;
    },
  });

  const toastMat = () => tmat('toast', 64, 64, (x, w, h) => { x.fillStyle = '#d9b77a'; x.fillRect(0, 0, w, h); speck(x, w, h, 90, '#f2e2b8', 1.4, 9, 0.3, 0.6); x.strokeStyle = '#9a6c36'; x.lineWidth = 5; x.strokeRect(2, 2, w - 4, h - 4); });
  R('haizen-tray', {
    name: '배식 맨나무 상(토스트·샐러드·우유병)', room: '1 7호실', kind: 'hand', size: [0.33, 0.135, 0.25],
    desc: '배식구로 들어온 白木 상, 흰 그릇과 은색 접시 — 버터 바른 토스트 세 쪽, 야채샐러드, 포크 하나, 마개를 꼭 닫은 우유병(구간 1). 화자는 간호부의 팔을 붙잡아 「七号の患者さんが」 비명을 듣고, 바닥에 떨어진 것을 주워 먹는다. 0.33×0.25m 가장자리 있는 白木 쟁반, 180cc 우유병과 종이 마개(고증 추정). 상태: o.spilled 이면 엎어져 흩어진 모습.',
    build: (o = {}) => {
      const g = grp(), sm = woodMat('shiraki', '#d9c39a', 8);
      g.add(TB(0.33, 0.008, 0.25, sm, 0, 0.004, 0));
      [-1, 1].forEach((s) => { g.add(TB(0.33, 0.022, 0.008, sm, 0, 0.011, s * 0.121)); g.add(TB(0.008, 0.022, 0.234, sm, s * 0.161, 0.011, 0)); });
      if (o.spilled) {
        g.add(lump(0.1, 0.012, 0.08, K.silver, -0.05, 0.014, 0.03, 4, { amp: 0.1 }));
        [0, 1, 2].forEach((i) => g.add(TB(0.08, 0.012, 0.075, toastMat(), 0.04 + i * 0.03, 0.02 + i * 0.004, -0.04 + i * 0.03, { ry: i * 0.7 })));
        g.add(C(0.026, 0.026, 0.12, 0xe6e4dc, 0.06, 0.035, 0.07, { rz: PI / 2, seg: 14 }));
        return g;
      }
      g.add(C(0.08, 0.075, 0.008, K.silver, -0.07, 0.012, 0.02, { seg: 22 }));   // 은색 접시
      [0, 1, 2].forEach((i) => { g.add(TB(0.085, 0.011, 0.08, toastMat(), -0.07 + (i - 1) * 0.012, 0.022 + i * 0.011, 0.02 + (i - 1) * 0.01, { ry: (i - 1) * 0.2 })); });
      g.add(B(0.03, 0.006, 0.02, 0xf2d873, -0.07, 0.053, 0.03, { ink: false }));   // 버터
      g.add(lathe([[0, 0], [0.03, 0.002], [0.055, 0.03], [0.058, 0.045]], K.enamel, 0.085, 0.008, -0.055));   // 흰 그릇
      [[0.075, -0.06, 0x5f8a3e], [0.095, -0.05, 0x7aa24a], [0.085, -0.04, 0xb0453a], [0.07, -0.045, 0x8fb35a]].forEach(([x0, z0, c], i) => g.add(lump(0.04, 0.02, 0.035, c, x0, 0.048, z0, 60 + i, { amp: 0.5 })));
      g.add(B(0.14, 0.003, 0.007, K.silver, -0.02, 0.0095, -0.09, { ry: 0.15, t: 0.001 }));   // 포크
      for (let i = 0; i < 3; i++) g.add(B(0.03, 0.002, 0.0015, K.silver, -0.105, 0.0095, -0.0855 + (i - 1) * 0.004, { ry: 0.15, ink: false }));
      g.add(lathe([[0, 0], [0.026, 0], [0.027, 0.07], [0.02, 0.1], [0.016, 0.118], [0.017, 0.125]], 0xffffff, 0.12, 0.008, 0.06, { mat: gmat(0xf4f3ee, 0.92) }));
      g.add(C(0.018, 0.018, 0.004, 0xd8c79a, 0.12, 0.135, 0.06, { seg: 14, t: 0.001 }));   // 종이 마개
      return at(g, 0, 0.06, 0);
    },
  });

  const rattanMat = () => tmat('rattan', 128, 128, (x, w, h) => {
    x.fillStyle = '#c2a36a'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 8) for (let j = 0; j < h; j += 8) { x.fillStyle = ((i + j) / 8) % 2 ? 'rgba(90,64,30,.35)' : 'rgba(255,240,200,.25)'; x.fillRect(i, j, 8, 8); }
    x.strokeStyle = 'rgba(80,58,28,.5)'; x.lineWidth = 1; for (let i = 0; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
  });
  R('rattan-chair', {
    name: '가냘픈 등의자', room: '1 7호실', kind: 'floor', size: [0.51, 0.81, 0.48],
    desc: '若林가 문 앞에 둔 작은 籐椅子 — 여성용인가 싶을 만큼 가냘픈 것으로, 6척 넘는 거구가 몸을 접어 넣으면 반 크기로 오그라든다(구간 1). 다이쇼 시대 휘어 만든 등나무 팔걸이의자, 좌판 높이 38cm, 엮은 좌판·등판(고증 추정).',
    build: () => {
      const g = grp(), rm = rattanMat(), cane = K.rattan;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(C(0.013, 0.013, 0.38, cane, sx * 0.2, 0.19, sz * 0.2, { seg: 8 })));
      g.add(TB(0.42, 0.02, 0.42, rm, 0, 0.38, 0));
      g.add(torus(0.21, 0.012, cane, 0, 0.375, 0, { rx: PI / 2, ts: 4, rs: 6 }));
      [-1, 1].forEach((sx) => g.add(tube([[sx * 0.21, 0.39, 0.2], [sx * 0.24, 0.58, 0.15], [sx * 0.23, 0.62, -0.05], [sx * 0.2, 0.62, -0.2]], 0.012, cane)));
      g.add(tube([[-0.2, 0.39, -0.21], [-0.21, 0.6, -0.23], [-0.15, 0.78, -0.25], [0, 0.8, -0.25], [0.15, 0.78, -0.25], [0.21, 0.6, -0.23], [0.2, 0.39, -0.21]], 0.012, cane));
      g.add(TB(0.36, 0.34, 0.012, rm, 0, 0.6, -0.235, { rx: -0.08 }));
      [-1, 1].forEach((s) => g.add(C(0.008, 0.008, 0.4, K.rattanD, 0, 0.14, s * 0.2, { rz: PI / 2, seg: 6 })));
      return g;
    },
  });

  R('barber-stool-bag', {
    name: '이발사의 접이의자와 검은 가방', room: '1 7호실', kind: 'floor', size: [0.84, 0.8, 0.54],
    desc: '이발하러 온 작은 남자(검은 팔자수염, 흰 깃 상의)는 네모난 검은 가죽 손가방과 지저분한 畳椅子를 들고 오고, 간호부가 김 나는 그릇을 둔다. 「この前の通りの刈方で」 「ちょうど丸一個月前」 — 같은 일이 반복된다는 첫 의심(구간 1). 나무 접이의자, 소가죽 손가방(가위·바리캉·빗), 흰 법랑 대야(고증 추정). 상태: o.open 이면 가방이 열려 도구가 보인다, o.steam 이면 대야에 김.',
    build: (o = {}) => {
      const g = grp(), wd = K.oak;
      // 접이의자
      [-1, 1].forEach((sx) => {
        g.add(B(0.03, 0.8, 0.03, wd, sx * 0.19 - 0.2, 0.4, -0.18, { rx: 0.05 }));
        g.add(B(0.03, 0.46, 0.03, wd, sx * 0.19 - 0.2, 0.23, 0.16, { rx: -0.25 }));
      });
      g.add(B(0.4, 0.025, 0.36, wd, -0.2, 0.44, 0));
      for (let i = 0; i < 3; i++) g.add(B(0.38, 0.06, 0.015, wd, -0.2, 0.6 + i * 0.08, -0.2));
      g.add(B(0.38, 0.02, 0.02, K.oakD, -0.2, 0.12, 0.2));
      // 가방
      g.add(B(0.34, 0.2, 0.15, K.leather, 0.24, 0.1, 0.1));
      g.add(B(0.35, 0.02, 0.16, 0x1a1716, 0.24, 0.2, 0.1));
      g.add(tube([[0.17, 0.21, 0.1], [0.2, 0.27, 0.1], [0.28, 0.27, 0.1], [0.31, 0.21, 0.1]], 0.009, 0x1a1716));
      g.add(B(0.04, 0.025, 0.01, K.brass, 0.24, 0.18, 0.18));
      if (o.open) {
        g.add(B(0.07, 0.008, 0.02, K.steel, 0.18, 0.205, 0.08, { ry: 0.4 })); g.add(B(0.12, 0.012, 0.04, K.nickel, 0.28, 0.21, 0.12));
      }
      // 대야
      g.add(lathe([[0, 0], [0.09, 0.005], [0.15, 0.07], [0.165, 0.08]], K.enamel, 0.27, 0, -0.14));
      g.add(torus(0.162, 0.006, 0x24304a, 0.27, 0.08, -0.14, { rx: PI / 2 }));
      if (o.steam) [0, 1, 2].forEach((i) => g.add(M(lumpGeo(0.1, 0.08, 0.08, 90 + i, 0, 0.4), 0xffffff, 0.25 + i * 0.03, 0.15 + i * 0.07, -0.14, { mat: gmat(0xffffff, 0.25), ink: false })));
      return g;
    },
  });

  const meishiTex = () => tex('meishi', 220, 364, (x, w, h) => {
    paperBG(x, w, h, '#f3f0e6', 31, { age: 0.06 });
    x.fillStyle = '#18161a';
    x.font = `16px ${FM}`; vtext(x, '규슈 제국대학 법의학 교수', w - 34, 52, 16, { gap: 1.08 });
    x.font = `bold 30px ${FM}`; vtext(x, '와카바야시 교타로', w / 2, 62, 30, { gap: 1.1 });
    x.font = `16px ${FM}`; vtext(x, '의학부장', 34, 210, 16, { gap: 1.1 });
  });
  R('wakabayashi-meishi', {
    name: '와카바야시의 명함', room: '1 7호실', kind: 'hand', size: [0.055, 0.0004, 0.091],
    desc: '若林가 내민 명함 — 「九州帝国大学法医学教授 / 若林鏡太郎 / 医学部長」(구간 1). 일본 명함 4호(55×91mm) 세로 활판, 흰 켄트지(고증 추정). 그는 이름을 가르쳐 주지 않는다: 「私が、お教え致しましたのでは何にもなりませぬ」.',
    build: () => grp(B(0.055, 0.0004, 0.091, K.paper, 0, 0.0002, 0, { ink: false }), flat(0.055, 0.091, meishiTex(), 0, 0.00045, 0)),
  });

  // ======================================================================
  // 2. 병동 복도(精、東、第一病棟)와 외랑 — 좌우 5실씩, 막다른 곳의 철망 속 기둥시계
  // ======================================================================
  const dialTex = () => tex('pillar-dial', 256, 256, (x, w, h) => {
    const c = w / 2; x.fillStyle = '#e9e2cc'; x.beginPath(); x.arc(c, c, c - 2, 0, 7); x.fill();
    speck(x, w, h, 120, '#9a8a62', 1.4, 12, 0.05, 0.2);
    x.strokeStyle = '#2a2420'; x.lineWidth = 3; x.beginPath(); x.arc(c, c, c - 10, 0, 7); x.stroke(); x.lineWidth = 1.5; x.beginPath(); x.arc(c, c, c - 34, 0, 7); x.stroke();
    x.fillStyle = '#1f1a16'; x.font = `bold 24px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    const RN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    RN.forEach((s, i) => { const a = i / 12 * PI * 2 - PI / 2; x.save(); x.translate(c + Math.cos(a) * (c - 22), c + Math.sin(a) * (c - 22)); x.rotate(a + PI / 2); x.fillText(s, 0, 0); x.restore(); });
    for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2; x.fillRect(c + Math.cos(a) * (c - 12) - 1, c + Math.sin(a) * (c - 12) - 1, 2, 2); }
    x.strokeStyle = 'rgba(90,70,40,.5)'; x.lineWidth = 1.2;   // 가운데 唐草 장식
    for (let k = 0; k < 4; k++) { x.save(); x.translate(c, c); x.rotate(k * PI / 2); x.beginPath(); x.arc(22, 0, 14, PI, PI * 2.6); x.stroke(); x.beginPath(); x.arc(34, 8, 6, 0, PI * 1.6); x.stroke(); x.restore(); }
    [[c - 44, c + 44], [c + 44, c + 44]].forEach(([kx, ky]) => { x.fillStyle = '#2a2420'; x.beginPath(); x.arc(kx, ky, 5, 0, 7); x.fill(); });   // 태엽 구멍(보이지만 철망 밖에선 닿지 않는다)
  });
  // 唐草 장식 바늘: 축에서 위(+y)로 뻗는 모양을 만든 뒤 시각만큼 돌린다
  function karakusaHand(len, wid, c) {
    const g = grp();
    g.add(B(wid, len, 0.003, c, 0, len / 2, 0, { ink: false }));
    g.add(torus(wid * 2.2, wid * 0.45, c, 0, len * 0.62, 0, { ts: 14, ink: false }));
    g.add(torus(wid * 1.3, wid * 0.4, c, 0, len * 0.82, 0, { ts: 12, ink: false }));
    g.add(ext(shape([[-wid * 1.6, 0], [0, wid * 4], [wid * 1.6, 0]]), 0.003, c, 0, len - wid, -0.0015, { ink: false }));
    g.add(B(wid * 0.8, len * 0.22, 0.003, c, 0, -len * 0.11, 0, { ink: false }));
    return g;
  }
  R('pillar-clock-cage', {
    name: '철망 속 기둥시계', room: '2 병동 복도(막다른 곳)', kind: 'floor', size: [0.72, 1.98, 0.5],
    desc: '복도 막다른 곳 어둑한 벽의 움푹한 곳(壁の凹み)의 사람 키만 한 기둥시계. 7호실 창과 같은 철격자와 철망으로 「厳重に」 감싸 어디로 손을 넣어 태엽을 감는지 알 수 없다. 구식 당초무늬의 장침·단침, 거대한 놋쇠 진자가 「カックカック」, 처음 본 시각 6시 4분(구간 2). 첫 줄과 끝 줄의 「ブウウウ…ンンン」 — 같은 시계의 같은 한 번의 종소리일 수 있다는 고리의 축. 검은 칠 느티나무 대형 진자시계(높이 1.75m), 로마숫자 법랑 문자판, 무쇠 앵글 틀 우리(문 없음, 리벳 고정, 고증 추정). 상태: o.h·o.m 으로 시각(기본 6:04), o.swing 진자 각도(라디안), o.chime 이면 종이 울리는 순간(진자 끝까지).',
    build: (o = {}) => {
      const g = grp(), cw = 0.46, cd = 0.24, cz = -0.08, cm = woodMat('clockcase', '#3e2c1f', 13);
      const hh = o.h == null ? 6 : o.h, mm = o.m == null ? 4 : o.m;
      // 시계 몸통
      g.add(TB(cw + 0.06, 0.12, cd + 0.04, cm, 0, 0.06, cz));   // 받침
      // Glazed case with a recessed well. The original solid block
      // completely enclosed the authored brass pendulum and both weights.
      g.add(TB(cw,1.05,.025,cm,0,.645,cz-cd/2+.0125,{ink:false}));
      for(const side of [-1,1]){
        g.add(TB(.10,1.05,cd-.025,cm,.18*side,.645,cz+.0125,{ink:false}));
      }
      g.add(TB(.26,.23,cd-.025,cm,0,.235,cz+.0125,{ink:false}));
      g.add(TB(.26,.08,cd-.025,cm,0,1.13,cz+.0125,{ink:false}));
      g.add(TB(cw + 0.06, 0.04, cd + 0.04, cm, 0, 1.19, cz));
      g.add(TB(cw + 0.02, 0.44, cd + 0.02, cm, 0, 1.43, cz));   // 머리(문자판 칸)
      g.add(TB(cw + 0.08, 0.05, cd + 0.06, cm, 0, 1.675, cz));
      g.add(ext(shape([[-0.25, 0], [0.25, 0], [0.18, 0.05], [0.06, 0.07], [0, 0.08], [-0.06, 0.07], [-0.18, 0.05]]), 0.2, K.darkW, 0, 1.7, cz - 0.1));   // 박공 장식
      // 몸통 유리창과 진자
      const fz = cz + cd / 2;
      g.add(B(0.26, 0.74, 0.004, 0xffffff, 0, 0.72, fz + 0.004, { mat: gmat(0xbfd0cc, 0.25), ink: false }));
      [[-0.14, 0.72, 0.02, 0.78], [0.14, 0.72, 0.02, 0.78], [0, 0.34, 0.3, 0.02], [0, 1.1, 0.3, 0.02]].forEach(([x0, y0, w0, h0]) => g.add(B(w0, h0, 0.02, K.brassD, x0, y0, fz + 0.01)));
      const sw = o.chime ? 0.14 : (o.swing == null ? 0.06 : o.swing);
      const pp = piv(g, 0, 1.14, cz + 0.03, { rz: sw });
      pp.add(B(0.012, 0.62, 0.004, K.brassD, 0, -0.31, 0, { ink: false }));
      pp.add(C(0.085, 0.085, 0.022, K.brass, 0, -0.66, 0, { rx: PI / 2, seg: 24 }));
      pp.add(C(0.06, 0.06, 0.024, 0xd4b66a, 0, -0.66, 0.002, { rx: PI / 2, seg: 20, ink: false }));
      // 분동 둘
      [-0.08, 0.08].forEach((x0) => { g.add(C(0.003, 0.003, 0.4, K.brassD, x0, 1.0, cz + 0.06, { seg: 4, ink: false })); g.add(C(0.026, 0.026, 0.16, K.brass, x0, 0.74, cz + 0.06, { seg: 14 })); });
      // 문자판
      const dy = 1.43, dz = fz + 0.012;
      g.add(C(0.18, 0.18, 0.01, K.brass, 0, dy, dz - 0.004, { rx: PI / 2, seg: 32 }));
      g.add(M(new THREE.CircleGeometry(0.165, 32), 0xffffff, 0, dy, dz + 0.002, { mat: T.mat(0xcec5ae, { map: dialTex() }), ink: false }));
      const hrA = -((hh % 12) + mm / 60) / 12 * PI * 2, mnA = -(mm / 60) * PI * 2;
      const hrH = karakusaHand(0.09, 0.006, 0x16120e); hrH.position.set(0, dy, dz + 0.006); hrH.rotation.z = hrA; g.add(hrH);
      const mnH = karakusaHand(0.135, 0.005, 0x16120e); mnH.position.set(0, dy, dz + 0.01); mnH.rotation.z = mnA; g.add(mnH);
      g.add(C(0.008, 0.008, 0.01, K.brass, 0, dy, dz + 0.014, { rx: PI / 2, seg: 10, t: 0.002 }));
      // 철 우리: 앵글 틀 + 세로 쇠막대 + 철망(앞·옆·위)
      const W = 0.72, D = 0.5, H = 1.96, z0 = -D / 2;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.035, H, 0.035, K.iron, sx * (W / 2 - 0.0175), H / 2, sz * (D / 2 - 0.0175))));
      [0.02, 0.98, H - 0.02].forEach((y) => { [-1, 1].forEach((sz) => g.add(B(W, 0.035, 0.035, K.iron, 0, y, sz * (D / 2 - 0.0175)))); [-1, 1].forEach((sx) => g.add(B(0.035, 0.035, D, K.iron, sx * (W / 2 - 0.0175), y, 0))); });
      for (let i = 1; i < 8; i++) g.add(C(0.008, 0.008, H - 0.04, K.iron, -W / 2 + i * W / 8, H / 2, D / 2 - 0.0175, { seg: 6 }));
      [-1, 1].forEach((sx) => { for (let i = 1; i < 4; i++) g.add(C(0.008, 0.008, H - 0.04, K.iron, sx * (W / 2 - 0.0175), H / 2, z0 + i * D / 4, { seg: 6 })); });
      g.add(SM(W - 0.04, H - 0.04, wireMat(), 0, H / 2, D / 2 - 0.006, { }));
      [-1, 1].forEach((sx) => g.add(SM(D - 0.04, H - 0.04, wireMat(), sx * (W / 2 - 0.006), H / 2, 0, { ry: PI / 2 })));
      g.add(SM(W - 0.04, D - 0.04, wireMat(), 0, H - 0.006, 0, { rx: -PI / 2 }));
      for (let i = 0; i < 6; i++) g.add(C(0.006, 0.006, 0.006, K.ironD, -W / 2 + 0.0175, 0.2 + i * 0.32, D / 2 + 0.001, { rx: PI / 2, seg: 6, ink: false }));   // 리벳
      return g;
    },
  });

  R('outer-gallery', {
    name: '외랑 한 칸', room: '2 병동 복도와 외랑', kind: 'floor', size: [1.84, 2.95, 2.3],
    desc: '병동 복도 끝에서 본관으로 건너가는 밝은 외랑(外廊下)(구간 2). 지붕만 있고 좌우가 트였다 — 새하얀 모래땅 너머 핏빛 豆菊·흰 코스모스·맨드라미, 그 바깥은 짙은 소나무숲, 멀리 파도 소리. 1間 간격 흰 칠 각기둥, 함석 지붕, 시멘트 바닥 폭 1.8m(고증 추정). 상태: o.end 면 마지막 칸이라 반대쪽 기둥도 세운다.',
    build: (o = {}) => {
      const g = grp(), L = 1.82, Wd = 1.8, H = 2.75;
      g.add(B(L, 0.1, Wd + 0.1, 0x9c9a92, 0, 0.05, 0));
      const posts = o.end ? [-1, 1] : [-1];
      posts.forEach((sx) => [-1, 1].forEach((sz) => { g.add(B(0.1, H, 0.1, K.trim, sx * (L / 2 - 0.05), 0.1 + H / 2, sz * (Wd / 2))); g.add(B(0.14, 0.06, 0.14, 0x8a8a82, sx * (L / 2 - 0.05), 0.13, sz * (Wd / 2))); }));
      [-1, 1].forEach((sz) => g.add(B(L, 0.12, 0.1, K.trim, 0, 0.1 + H - 0.06, sz * Wd / 2)));
      for (let i = 0; i < 3; i++) g.add(B(0.05, 0.08, Wd + 0.3, K.sugiD, -L / 2 + 0.3 + i * 0.61, 0.1 + H + 0.04, 0, { rx: 0.0 }));
      g.add(B(L, 0.012, Wd + 0.5, 0x7c8286, 0, 0.1 + H + 0.09, 0, { mat: tmat('tin', 64, 64, (x, w, h) => { x.fillStyle = '#7c8286'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 8) { x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(i, 0, 3, h); } speck(x, w, h, 60, '#5a4232', 2, 3, 0.1, 0.3); }) }));
      return g;
    },
  });

  R('flower-bed', {
    name: '흰 모래땅의 꽃(들국화·코스모스·맨드라미)', room: '2 병동 복도와 외랑 / 6 해방치료장 밖', kind: 'floor', size: [1.8, 1.1, 0.9],
    desc: '외랑 좌우의 새하얀 모래땅에 핏빛 豆菊, 꿈같은 흰 코스모스, 내장 모양의 붉고 노란 맨드라미(鶏頭)가 만발했다 — 「ああ……今は秋だな」(구간 2). 1.8×0.9m 화단 한 칸, 코스모스 키 1.1m, 맨드라미 0.5m, 豆菊 덤불 0.3m(고증 추정).',
    build: () => {
      const g = grp(), r = rng(19);
      g.add(lump(1.8, 0.06, 0.9, K.sand, 0, 0.03, 0, 5, { amp: 0.15 }));
      for (let i = 0; i < 8; i++) {   // 코스모스
        const x0 = -0.75 + i * 0.21 + (r() - 0.5) * 0.05, z0 = -0.25 + (r() - 0.5) * 0.2, h = 0.85 + r() * 0.25, lean = (r() - 0.5) * 0.15;
        g.add(C(0.004, 0.005, h, 0x5c7a3a, x0, h / 2, z0, { seg: 5, rz: lean, ink: false }));
        g.add(C(0.032, 0.032, 0.004, 0xf2efe6, x0 - Math.sin(lean) * h / 2, h, z0, { seg: 8, rx: 0.4, t: 0.002 }));
        g.add(C(0.008, 0.008, 0.008, 0xd9b232, x0 - Math.sin(lean) * h / 2, h + 0.004, z0, { seg: 6, ink: false }));
      }
      for (let i = 0; i < 6; i++) {   // 맨드라미
        const x0 = -0.72 + i * 0.29 + (r() - 0.5) * 0.06, z0 = 0.05 + (r() - 0.5) * 0.12, h = 0.38 + r() * 0.14;
        g.add(C(0.008, 0.01, h, 0x6a5a2a, x0, h / 2, z0, { seg: 6, ink: false }));
        g.add(lump(0.1, 0.09, 0.05, i % 2 ? 0xa0242a : 0xd0a028, x0, h + 0.03, z0, 40 + i, { amp: 0.5, detail: 1 }));
        [-1, 1].forEach((s) => g.add(lump(0.08, 0.012, 0.03, 0x4f6a2a, x0 + s * 0.04, h * 0.5, z0, 50 + i + s, { amp: 0.3 })));
      }
      for (let i = 0; i < 6; i++) {   // 豆菊 덤불
        const x0 = -0.72 + i * 0.29 + (r() - 0.5) * 0.06, z0 = 0.3 + (r() - 0.5) * 0.08;
        g.add(lump(0.22, 0.2, 0.18, K.leafD, x0, 0.15, z0, 70 + i, { amp: 0.4 }));
        for (let k = 0; k < 6; k++) g.add(BL(0.016, 0x9a2028, x0 + (r() - 0.5) * 0.18, 0.2 + r() * 0.07, z0 + (r() - 0.5) * 0.14, { ink: false }));
      }
      return g;
    },
  });

  const clapMat = (key, base, seed) => tmat('clap-' + key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { const y = i * h / 16; const g2 = x.createLinearGradient(0, y, 0, y + h / 16); g2.addColorStop(0, 'rgba(255,255,255,.1)'); g2.addColorStop(0.85, 'rgba(0,0,0,.05)'); g2.addColorStop(1, 'rgba(0,0,0,.35)'); x.fillStyle = g2; x.fillRect(0, y, w, h / 16); }
    speck(x, w, h, 200, '#3a4a54', 2.4, seed, 0.05, 0.2);
    const r = rng(seed + 1); x.fillStyle = 'rgba(140,110,70,.5)'; for (let i = 0; i < 30; i++) { x.beginPath(); x.ellipse(r() * w, r() * h, 2 + r() * 9, 1 + r() * 3, 0, 0, 7); x.fill(); }   // 벗겨진 칠
  });
  R('honkan-facade-bay', {
    name: '청색 페인트 2층 목조 본관 외벽 한 칸', room: '2 병동 복도와 외랑 / 6 해방치료장', kind: 'wall', size: [3.94, 8.15, 0.62],
    desc: '외랑 정면에 선 청색 페인트칠 2층 목조 서양관 = 정신병과 본관(구간 2), 영화 해설에선 초라한 건물(구간 6). 2間 폭 한 칸: 칠이 벗겨진 청색 下見板, 흰 모서리판과 처마, 벽돌 기초 0.6m, 층마다 오르내리창(0.9×1.8m), 처마 높이 7.9m(고증 추정). 상태: o.door 면 1층에 뒷문(외랑 들어가는 곳), o.lit 이면 창에 불빛(밤), o.moon 이면 2층 창에 달빛 반사.',
    build: (o = {}) => {
      const g = grp(), W = 3.64, F = 0.6, H1 = 3.6, H2 = 3.7, cmat = clapMat('honkan', '#5d7f93', 17);
      g.add(TB(W, F, 0.25, tmat('brickface', 128, 64, (x, w, h) => { x.fillStyle = '#b9ab95'; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) { x.fillStyle = (r * 3 + c) % 5 ? '#8e4a36' : '#7a3e2e'; x.fillRect(c * 22 + (r % 2) * 11 - 11, r * 8 + 1, 20, 6); } }), 0, F / 2, 0.125));
      g.add(TB(W, H1 + H2, 0.12, cmat, 0, F + (H1 + H2) / 2, 0.06));
      [-1, 1].forEach((s) => g.add(B(0.12, H1 + H2, 0.04, K.trim, s * (W / 2 - 0.06), F + (H1 + H2) / 2, 0.14)));
      g.add(B(W, 0.12, 0.05, K.trim, 0, F + H1, 0.145));   // 층 띠
      g.add(B(W + 0.3, 0.25, 0.12, K.trim, 0, F + H1 + H2 + 0.12, 0.5));   // 처마 끝판
      g.add(B(W + 0.3, 0.05, 0.5, K.honkanD, 0, F + H1 + H2 + 0.02, 0.37));   // 처마 밑
      const glassM = o.lit ? lmat(0xe8c27a) : T.mat(0x2e3a44);
      const winAt = (y, m) => { const w = sashWindow(0.9, 1.8, m, { fc: K.trim, frame: 0.06 }); w.position.set(0, y, 0.13); g.add(w); g.add(B(1.1, 0.05, 0.09, K.trim, 0, y - 0.02, 0.17)); g.add(B(1.06, 0.1, 0.05, K.trim, 0, y + 1.86, 0.15)); };
      if (o.door) {
        const dw = 1.1, dh = 2.3;
        g.add(B(dw, dh, 0.05, K.honkanD, 0, F + dh / 2, 0.14));
        g.add(B(dw * 0.4, dh * 0.45, 0.01, 0x2e3a44, -dw * 0.22, F + dh * 0.68, 0.17)); g.add(B(dw * 0.4, dh * 0.45, 0.01, 0x2e3a44, dw * 0.22, F + dh * 0.68, 0.17));
        g.add(B(dw + 0.16, 0.1, 0.06, K.trim, 0, F + dh + 0.05, 0.15));
        g.add(B(dw + 0.4, 0.15, 0.4, 0x9c9a92, 0, F - 0.075, 0.42));   // 디딤 석
        g.add(C(0.02, 0.02, 0.05, K.brass, dw * 0.38, F + 1.0, 0.19, { rx: PI / 2 }));
      } else winAt(F + 0.9, glassM);
      winAt(F + H1 + 0.9, o.moon ? lmat(0x8ea0b8) : glassM);
      return g;
    },
  });

  const brickMat = (key, seed, o = {}) => tmat('brick-' + key, 256, 256, (x, w, h) => {
    const r = rng(seed); x.fillStyle = '#b3a48c'; x.fillRect(0, 0, w, h);
    const bh = o.bh || 10, bw = o.bw || 28;
    for (let row = 0; row < h / bh; row++) for (let c = -1; c < w / bw + 1; c++) {
      const v = r(); const base = v < 0.15 ? [110, 58, 44] : v < 0.6 ? [142, 74, 54] : v < 0.9 ? [128, 66, 48] : [156, 90, 66];
      x.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
      x.fillRect(c * bw + (row % 2) * bw / 2 + 1, row * bh + 1, bw - 2, bh - 2);
    }
    speck(x, w, h, 300, '#3a2418', 1.4, seed + 1, 0.05, 0.25);
    if (o.soot) { const g2 = x.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(20,16,14,.55)'); g2.addColorStop(0.4, 'rgba(20,16,14,0)'); x.fillStyle = g2; x.fillRect(0, 0, w, h); }
  });
  R('brick-chimney', {
    name: '붉은 벽돌 대굴뚝', room: '2 병동 복도와 외랑 / 5 교수실 남창 밖 / 6 해방치료장', kind: 'floor', size: [2.3, 24.0, 2.3],
    desc: '구내 서쪽 끝, 정신병과 본관 위로 붉은 벽돌 대굴뚝 2개 나란히 서 있다. 낮엔 검은 매연을 뿜고, 밤엔 그 위에 만월(구간 6·11·14). 하나를 만들어 둘을 나란히 세운다. 보일러·소각용 사각 벽돌 굴뚝, 밑 1.9m 각에서 위 1.3m 각으로 좁아지는 높이 24m, 3m마다 쇠띠, 꼭대기 내쌓기(고증 추정). 상태: o.smoke 면 검은 매연.',
    build: (o = {}) => {
      const g = grp(), Hh = 24, bm = brickMat('chimney', 23, { soot: true });
      g.add(TB(2.3, 1.2, 2.3, brickMat('plinth', 24), 0, 0.6, 0));
      g.add(M(new THREE.CylinderGeometry(0.919, 1.343, Hh - 1.6, 4), 0xffffff, 0, 1.2 + (Hh - 1.6) / 2, 0, { mat: bm, ry: PI / 4, t: 0.02, edges: true }));
      for (let i = 1; i < 7; i++) { const y = 1.2 + i * 3, f = 1 - (y - 1.2) / (Hh - 1.6), rr = 0.919 + (1.343 - 0.919) * f + 0.02; g.add(M(new THREE.CylinderGeometry(rr, rr, 0.08, 4), K.iron, 0, y, 0, { ry: PI / 4 })); }
      g.add(B(1.6, 0.4, 1.6, K.brickD, 0, Hh - 0.2, 0));
      g.add(B(1.2, 0.05, 1.2, 0x15120f, 0, Hh + 0.001, 0, { ink: false }));
      if (o.smoke) [0, 1, 2, 3].forEach((i) => g.add(lump(1.6 + i * 0.8, 1.4 + i * 0.5, 1.4 + i * 0.6, 0x2a2826, 0.4 + i * 0.9, Hh + 0.8 + i * 1.1, 0, 30 + i, { amp: 0.5, detail: 1 })));
      return g;
    },
  });

  // ======================================================================
  // 3. 본관 1층 — 욕실, 철판 문, 현관과 급한 계단
  // ======================================================================
  const graniteMat = () => tmat('granite', 128, 128, (x, w, h) => { x.fillStyle = '#9d978c'; x.fillRect(0, 0, w, h); speck(x, w, h, 900, '#3c3a36', 1.1, 31, 0.3, 0.7); speck(x, w, h, 400, '#e6e2d8', 1, 32, 0.3, 0.6); speck(x, w, h, 120, '#b39a8a', 1.2, 33, 0.2, 0.5); });
  R('stone-bathtub', {
    name: '창가의 석조 욕조', room: '3 본관 1층 욕실', kind: 'floor', size: [1.82, 0.64, 0.98],
    desc: '본관 어두운 복도 오른쪽 첫 방, 크고 밝은 욕실의 창가의 석조 욕조. 수증기가 세 면 유리창에 맺혀 흐른다(구간 2). 볼 붉은 간호부 셋이 화자를 씻긴다. 御影石 판 짜맞춤 욕조 1.8×0.95m, 높이 0.62m, 물 깊이 0.5m, 배수 마개(고증 추정). 상태: o.empty 면 물이 없다, o.steam 이면 김.',
    build: (o = {}) => {
      const g = grp(), gm = graniteMat(), L = 1.8, Wd = 0.95, H = 0.62, t = 0.1;
      g.add(TB(L, 0.08, Wd, gm, 0, 0.04, 0));
      [-1, 1].forEach((s) => { g.add(TB(L, H, t, gm, 0, H / 2, s * (Wd / 2 - t / 2))); g.add(TB(t, H, Wd - 2 * t, gm, s * (L / 2 - t / 2), H / 2, 0)); });
      [-1, 1].forEach((s) => { g.add(TB(L + 0.02, 0.04, t + 0.03, gm, 0, H + 0.0, s * (Wd / 2 - t / 2))); });
      if (!o.empty) g.add(B(L - 2 * t, 0.01, Wd - 2 * t, 0xffffff, 0, 0.5, 0, { mat: gmat(0x7fa6a4, 0.7), ink: false }));
      g.add(C(0.025, 0.025, 0.02, K.brassD, L / 2 - t - 0.08, 0.09, 0, { seg: 12 }));
      if (o.steam) [0, 1, 2, 3].forEach((i) => g.add(M(lumpGeo(0.5, 0.3, 0.4, 80 + i, 0, 0.4), 0xffffff, -0.6 + i * 0.4, 0.75 + (i % 2) * 0.15, 0, { mat: gmat(0xffffff, 0.22), ink: false })));
      return g;
    },
  });

  R('wash-place', {
    name: '씻는 자리 발판과 물통·목욕 의자', room: '3 본관 1층 욕실', kind: 'floor', size: [1.82, 0.38, 0.9],
    desc: '욕실의 씻는 자리는 판자(구간 2). 간호부들이 손발톱을 깎고 대나무 자루 솔과 소금으로 이를 닦게 한다. 1間×半間 檜 簀の子(살 12장, 받침 셋), 놋쇠 테 두른 杉 手桶, 낮은 목욕 의자(고증 추정).',
    build: () => {
      const g = grp(), hm = woodMat('hinoki-wet', '#b9965f', 5);
      [-0.38, 0, 0.38].forEach((z) => g.add(B(1.8, 0.03, 0.05, K.sugiD, 0, 0.015, z)));
      for (let i = 0; i < 12; i++) g.add(TB(0.13, 0.025, 0.9, hm, -0.84 + i * 0.153, 0.0425, 0));
      const bx = 0.55, bz = -0.15;
      g.add(lathe([[0, 0.055], [0.12, 0.055], [0.125, 0.25], [0.13, 0.26]], K.sugi, bx, 0.03, bz, { phiL: PI * 2, seg: 20 }));
      [0.1, 0.22].forEach((y) => g.add(torus(0.127, 0.005, K.brassD, bx, 0.03 + y, bz, { rx: PI / 2 })));
      g.add(B(0.03, 0.09, 0.03, K.sugi, bx + 0.11, 0.33, bz));
      g.add(B(0.3, 0.025, 0.2, K.hinoki, -0.4, 0.23, 0.1));
      [-1, 1].forEach((s) => g.add(B(0.025, 0.2, 0.18, K.hinoki, -0.4 + s * 0.12, 0.155, 0.1)));
      return g;
    },
  });

  const fogMat = () => tmat('fog-glass', 128, 192, (x, w, h) => {
    x.fillStyle = '#dfe5e3'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#ffffff', 1.2, 41, 0.2, 0.5);
    const r = rng(42); x.strokeStyle = 'rgba(120,140,140,.55)'; x.lineWidth = 2;
    for (let i = 0; i < 18; i++) { const x0 = r() * w, y0 = r() * h * 0.5; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + (r() - 0.5) * 6, y0 + 40 + r() * 90); x.stroke(); x.fillStyle = 'rgba(150,170,170,.6)'; x.beginPath(); x.arc(x0, y0, 2.4, 0, 7); x.fill(); }
  }, { transparent: true, opacity: 0.85 });
  const tileMat = () => tmat('bath-tile', 128, 128, (x, w, h) => { x.fillStyle = '#9d9a90'; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r + c) % 7 ? '#ecebe4' : '#e2e0d6'; x.fillRect(c * 16 + 1, r * 16 + 1, 14, 14); } });
  R('bath-window-wall', {
    name: '김 서린 욕실 창 벽', room: '3 본관 1층 욕실', kind: 'wall', size: [1.82, 3.3, 0.22],
    desc: '욕실 세 면의 유리창 — 수증기가 맺혀 흐른다(구간 2). 1間 벽 한 칸: 아래 1.1m 흰 타일, 위 흰 회벽, 오르내리창 1.4×1.5m(창턱 1.1m, 고증 추정). 상태: o.clear 면 김이 걷힌 유리.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 3.3, D = 0.15, ww = 1.4, wh = 1.5, sill = 1.1, sw = (W - ww) / 2, pm = plasterMat('bath', '#e8e6de', 43);
      g.add(TB(W, sill, D, tileMat(), 0, sill / 2, D / 2));
      [-1, 1].forEach((s) => g.add(TB(sw, H - sill, D, pm, s * (W / 2 - sw / 2), sill + (H - sill) / 2, D / 2)));
      g.add(TB(ww, H - sill - wh, D, pm, 0, sill + wh + (H - sill - wh) / 2, D / 2));
      const win = sashWindow(ww, wh, o.clear ? gmat(0xbfd0cc, 0.35) : fogMat(), { fc: K.trim, mullion: true });
      win.position.set(0, sill, 0.09); g.add(win);
      g.add(B(ww + 0.06, 0.04, 0.08, K.trim, 0, sill - 0.02, D + 0.03));
      return g;
    },
  });

  const yukataMat = () => tmat('yukata', 128, 192, (x, w, h) => {
    x.fillStyle = '#d9dbd6'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(70,90,120,.45)'; x.lineWidth = 3;
    for (let i = 0; i < 6; i++) for (let k = 0; k < 8; k++) { x.beginPath(); x.arc(i * 24 + (k % 2) * 12, k * 26, 7, 0, 7); x.stroke(); }   // 바랜 남색 고리 무늬
    speck(x, w, h, 80, '#aab0b4', 3, 44, 0.1, 0.3);
  });
  R('sugami-mirror', {
    name: '유카타를 걸어 가린 전신 거울', room: '3 본관 1층 욕실', kind: 'wall', size: [0.76, 1.65, 0.1],
    desc: '욕실 구석 벽 중간의 빨아 바랜 유카타를 걷으면 거대한 전신 거울(姿見)가 나온다(구간 2). 화자는 30 전후의 수염쟁이를 상상했지만 거울 속엔 스무 살쯤의 풋내기 — 둥근 이마, 얇은 턱, 놀란 큰 눈. 그래도 기억은 돌아오지 않는다. 느티 테 거울 0.62×1.62m(밑 0.3m), 위에 못과 바랜 유카타(고증 추정). 상태: o.uncovered 면 유카타를 걷어 옆에 걸친다. 거울엔 비친 얼굴을 그리지 않는다(게임이 화면으로 처리).',
    build: (o = {}) => {
      const g = grp(), fw = 0.62, fh = 1.62, y0 = 0.3;
      g.add(B(fw, fh, 0.03, K.walnut, 0, y0 + fh / 2, 0.015));
      g.add(B(fw - 0.08, fh - 0.08, 0.004, 0xffffff, 0, y0 + fh / 2, 0.032, { mat: T.mat(0xb8c2c6, { emissive: 0x1a2226 }), edges: false }));
      [-1, 1].forEach((s) => g.add(B(0.05, fh, 0.012, K.darkW, s * (fw / 2 - 0.025), y0 + fh / 2, 0.036)));
      g.add(C(0.006, 0.006, 0.05, K.iron, 0, 1.94, 0.025, { rx: PI / 2, seg: 6 }));
      if (o.uncovered) g.add(lump(0.26, 0.6, 0.08, 0xffffff, -0.25, 1.62, 0.07, 45, { mat: yukataMat(), amp: 0.35 }));
      else {
        g.add(M(lumpGeo(0.76, 0.12, 0.06, 46, 1, 0.3), 0xffffff, 0, 1.88, 0.06, { mat: yukataMat() }));
        g.add(B(0.74, 1.3, 0.03, 0xffffff, 0, 1.2, 0.055, { mat: yukataMat() }));
        [-0.25, 0, 0.22].forEach((x0, i) => g.add(B(0.05, 1.28, 0.03, 0xc9ccc8, x0, 1.2, 0.07 + (i % 2) * 0.01, { ink: false })));
      }
      return g;
    },
  });

  const shimoMat = () => tmat('shimofuri', 64, 64, (x, w, h) => { x.fillStyle = '#5e5c58'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#c9c6be', 0.9, 51, 0.3, 0.7); });
  R('uniform-furoshiki', {
    name: '옥색 보자기 속 대학생 제복 상자', room: '3 본관 1층 욕실', kind: 'floor', size: [0.76, 0.27, 0.54],
    desc: '목욕 뒤 갈아입을 옷 — 浅黄色 큰 보자기 안 흰 판지 상자에 대학생 제복과 「角帽」, 霜降り 오버코트, 메리야스 셔츠, 바지, 갈색 반양말, 맨 위 작은 가죽 케이스에 은색 손목시계(구간 2). 다 새것인데 오래 입은 듯 몸에 맞고 깃만 조금 낀다. 이니셜은 없다 — 呉一郎의 입학 당시 모습로 되돌리는 옷(구간 14). 상자 0.72×0.18×0.5m(고증 추정). 상태: o.open 이면 보자기를 풀고 뚜껑을 열어 개킨 옷이 보인다.',
    build: (o = {}) => {
      const g = grp(), bw = 0.72, bh = 0.18, bd = 0.5;
      if (!o.open) {
        g.add(B(bw + 0.03, bh + 0.02, bd + 0.03, K.asagi, 0, (bh + 0.02) / 2, 0));
        g.add(lump(0.26, 0.07, 0.2, K.asagiD, 0, bh + 0.05, 0, 9, { amp: 0.4 }));
        [-1, 1].forEach((s) => g.add(lump(0.12, 0.04, 0.07, K.asagi, s * 0.14, bh + 0.035, 0.03, 10 + s, { amp: 0.4 })));
        return g;
      }
      g.add(B(1.0, 0.004, 0.9, K.asagi, 0, 0.002, 0, { ink: false }));
      g.add(B(bw, bh, bd, K.card, 0, bh / 2 + 0.004, 0));
      g.add(B(bw - 0.02, 0.005, bd - 0.02, 0xd8d3c4, 0, bh + 0.0045, 0, { ink: false }));
      g.add(B(bw - 0.06, 0.05, bd - 0.08, K.uniform, -0.0, bh - 0.02, 0.0));   // 제복 상의
      for (let i = 0; i < 5; i++) g.add(C(0.008, 0.008, 0.004, K.gold, 0.06, bh + 0.008, -0.17 + i * 0.085, { seg: 10, t: 0.001 }));   // 금단추
      g.add(B(0.3, 0.03, 0.4, 0xffffff, -0.2, bh + 0.02, 0.0, { mat: shimoMat() }));   // 霜降り 외투(접힌 것)
      g.add(B(0.18, 0.02, 0.14, 0x6a4a32, 0.22, bh + 0.012, 0.15));   // 갈색 반양말
      g.add(B(0.1, 0.035, 0.06, K.leatherB, 0.22, bh + 0.02, -0.15));   // 시계 가죽 케이스
      g.add(B(bw + 0.01, 0.03, bd + 0.01, K.card, 0.0, 0.019, bd + 0.05, { ink: true }));   // 뚜껑(옆에 내려 둠)
      return g;
    },
  });

  R('kakubo', {
    name: '대학 각모', room: '3 본관 1층 욕실 / 5 교수실 모자걸이', kind: 'hand', size: [0.34, 0.12, 0.34],
    desc: '제복 상자 맨 위의 「角帽」(구간 2). 교수실 문 옆 모자걸이에 若林 외투와 함께 건다. 화자는 두루마리의 향수 냄새를 맡고 각모 안쪽 냄새와 견주어 본다(구간 14). 다이쇼 시대 제국대학 사각모: 검은 나사 사각 꼭대기 24cm, 검은 칠 가죽 챙, 놋쇠 帽章(문양은 단순화, 고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.095, 0.1, 0.075, K.uniform, 0, 0.0375, 0, { seg: 24 }));
      g.add(B(0.24, 0.012, 0.24, K.uniform, 0, 0.11, 0, { ry: PI / 4 }));

      g.add(M(new THREE.CylinderGeometry(0.1, 0.1, 0.006, 20, 1, false, -PI / 2.6, PI / 1.3), 0x0e0e10, 0, 0.004, 0.035, { t: 0.002 }));
      g.add(C(0.014, 0.014, 0.004, K.gold, 0, 0.05, 0.098, { rx: PI / 2, seg: 14, t: 0.001 }));
      g.add(B(0.19, 0.004, 0.002, K.gold, 0, 0.012, 0.1, { ink: false }));   // 턱끈 금줄
      return g;
    },
  });

  R('amiage-boots', {
    name: '신문지에 싼 편상화', room: '3 본관 1층 욕실', kind: 'hand', size: [0.21, 0.17, 0.27],
    desc: '제복 상자 곁에 신문지에 싼 編上靴(구간 2). 밤의 귀환 때 화자는 이 구두를 신은 채 침대에 눕는다(구간 14). 검은 소가죽 끈 구두 한 켤레(26cm, 쇠 고리 6쌍, 고증 추정). 상태: o.wrapped 면 신문지 꾸러미.',
    build: (o = {}) => {
      const g = grp();
      if (o.wrapped) {
        g.add(B(0.32, 0.14, 0.24, 0xffffff, 0, 0.07, 0, { mat: tmat('newsprint', 128, 128, (x, w, h) => { paperBG(x, w, h, '#d9d2bd', 52, { age: 0.1 }); for (let i = 0; i < 18; i++) hscribble(x, 6, w - 6, 8 + i * 6.6, 4, 53 + i, 'rgba(30,30,30,.45)'); x.fillStyle = '#222'; x.fillRect(10, 20, 40, 10); }) }));
        g.add(B(0.33, 0.004, 0.01, 0xb89a68, 0, 0.142, 0, { ink: false })); g.add(B(0.01, 0.004, 0.25, 0xb89a68, 0, 0.142, 0, { ink: false }));
        return g;
      }
      [-1, 1].forEach((s) => {
        const x0 = s * 0.06;
        g.add(B(0.09, 0.02, 0.27, 0x1a1612, x0, 0.01, 0));
        g.add(lump(0.088, 0.07, 0.25, 0x1e1b19, x0, 0.055, 0.0, 60 + s, { amp: 0.12 }));
        g.add(C(0.038, 0.042, 0.09, 0x1e1b19, x0, 0.12, -0.08, { seg: 14 }));
        for (let i = 0; i < 6; i++) g.add(B(0.05, 0.003, 0.004, 0x2e2a26, x0, 0.085 + i * 0.012, -0.03 - i * 0.01, { ink: false }));
      });
      return g;
    },
  });

  const watchTex = (h, m) => tex('watch-' + h + '-' + m, 128, 128, (x, w, hh) => {
    const c = w / 2; x.fillStyle = '#f1ede2'; x.beginPath(); x.arc(c, c, c - 1, 0, 7); x.fill();
    x.fillStyle = '#1b1a18'; x.font = `bold 15px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * PI * 2 - PI / 2; x.fillText(String(i), c + Math.cos(a) * (c - 14), c + Math.sin(a) * (c - 14)); }
    x.strokeStyle = '#1b1a18'; x.lineCap = 'round';
    const ha = ((h % 12) + m / 60) / 12 * PI * 2 - PI / 2, ma = m / 60 * PI * 2 - PI / 2;
    x.lineWidth = 5; x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(ha) * 30, c + Math.sin(ha) * 30); x.stroke();
    x.lineWidth = 3; x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(ma) * 46, c + Math.sin(ma) * 46); x.stroke();
    x.fillStyle = '#7a1c1c'; x.beginPath(); x.arc(c, c + 26, 9, 0, 7); x.fill(); x.fillStyle = '#f1ede2'; x.beginPath(); x.arc(c, c + 26, 7, 0, 7); x.fill();   // 작은 초침 칸
  });
  R('student-wristwatch', {
    name: '검은 리본 줄 은색 손목시계', room: '3 본관 1층 욕실', kind: 'hand', size: [0.034, 0.012, 0.2],
    desc: '제복 상자 맨 위 가죽 케이스 속 은색 손목시계, 검은 리본 밴드, 처음 본 시각 6시 23분(구간 2). 교수실에서 시각 대조에 쓴다 — 12시 10분 전(전기시계는 11분 전), 12시 4분 전(구간 14). 지름 3cm 니켈은 케이스, 작은 초침 칸, 검은 그로그랭 리본 줄(고증 추정). 상태: o.h·o.m 으로 시각(기본 6:23).',
    build: (o = {}) => {
      const g = grp(), h = o.h == null ? 6 : o.h, m = o.m == null ? 23 : o.m;
      g.add(C(0.016, 0.016, 0.008, K.silver, 0, 0.004, 0, { seg: 24, t: 0.001 }));
      g.add(M(new THREE.CircleGeometry(0.0135, 24), 0xffffff, 0, 0.0082, 0, { mat: T.mat(0xffffff, { map: watchTex(h, m) }), rx: -PI / 2, ink: false }));
      g.add(lathe([[0, 0.003], [0.008, 0.0025], [0.0138, 0]], 0xffffff, 0, 0.0082, 0, { mat: gmat(0xe8f0f0, 0.3), ink: false }));
      g.add(C(0.0025, 0.0025, 0.004, K.silver, 0.0178, 0.004, 0, { rz: PI / 2, seg: 8, t: 0.0008 }));
      [-1, 1].forEach((s) => { g.add(B(0.016, 0.0015, 0.082, 0x141416, 0, 0.002, s * 0.058, { t: 0.0008 })); g.add(B(0.006, 0.004, 0.003, K.silver, 0, 0.004, s * 0.0175, { ink: false })); });
      g.add(B(0.018, 0.002, 0.008, K.silver, 0, 0.003, 0.094, { t: 0.0006 }));
      return g;
    },
  });

  R('gamaguchi', {
    name: '불룩한 똑딱이 동전지갑', room: '3 본관 1층 욕실', kind: 'hand', size: [0.09, 0.07, 0.03],
    desc: '외투 왼쪽 주머니의 매끈하게 부푼 작은 동전지갑(蟇口)(구간 2) — 오른쪽 주머니엔 새 네 겹 손수건과 휴지. 이니셜은 없다. 갈색 소가죽, 니켈 입틀과 구슬 잠금(고증 추정). 세운 자세(입틀이 위).',
    build: () => {
      const g = grp();
      g.add(lump(0.086, 0.058, 0.028, K.leatherB, 0, 0.029, 0, 71, { amp: 0.08, detail: 1 }));
      g.add(tube([[-0.042, 0.055, 0], [-0.03, 0.062, 0], [0, 0.064, 0], [0.03, 0.062, 0], [0.042, 0.055, 0]], 0.0025, K.nickel));
      [-1, 1].forEach((s) => g.add(BL(0.004, K.nickel, s * 0.004, 0.068, s * 0.002, { ink: false })));
      return g;
    },
  });

  R('bath-kit', {
    name: '대나무 자루 솔·소금·새 노란 빗·새 수건', room: '3 본관 1층 욕실', kind: 'hand', size: [0.3, 0.04, 0.18],
    desc: '간호부들이 손발톱을 깎고 대나무 자루 브러시와 소금으로 이를 닦게 하고, 새 수건과 새 노란 빗을 준다(구간 2). 개킨 흰 무명 수건(남색 줄), 대나무 자루 칫솔, 종이에 싼 굵은 소금, 셀룰로이드 노란 빗(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.3, 0.025, 0.18, 0xf0eee6, 0, 0.0125, 0));
      [-0.06, 0.06].forEach((x0) => g.add(B(0.008, 0.026, 0.181, 0x34466a, x0, 0.0125, 0, { ink: false })));
      g.add(B(0.15, 0.006, 0.01, K.bamboo, -0.05, 0.028, -0.05, { ry: 0.2 }));
      g.add(B(0.025, 0.012, 0.012, 0xe6e0cc, 0.025, 0.033, -0.065, { ry: 0.2 }));
      g.add(B(0.06, 0.002, 0.06, K.washi, 0.08, 0.026, 0.04, { ry: 0.4 }));
      g.add(lump(0.035, 0.012, 0.03, 0xf4f3ee, 0.08, 0.032, 0.04, 72, { amp: 0.4 }));
      g.add(B(0.1, 0.004, 0.035, 0xd8b440, -0.06, 0.028, 0.05, { ry: -0.15 }));
      for (let i = 0; i < 12; i++) g.add(B(0.002, 0.003, 0.018, 0xc8a434, -0.1 + i * 0.007, 0.028, 0.068, { ry: -0.15, ink: false }));
      return g;
    },
  });

  R('iron-sliding-door', {
    name: '감옥 입구 같은 철판 미닫이', room: '3 본관 1층 복도 끝', kind: 'wall', size: [2.6, 3.3, 0.27],
    desc: '본관 복도 맞은편 끝의 감옥 입구 같은 철판 문 — 어딘가서 엿보던 문지기가 「ゴロゴロ」 옆으로 열어 준다(구간 2). 병동 구역과 현관을 가르는 문. 리벳 박은 철판 문 1.1×2.05m, 위 레일과 바퀴 행거 둘, 엿보기 쪽창(고증 추정), 둘레는 회벽. 상태: o.open 이면 오른쪽으로 밀려 열린다, o.peep 이면 엿보기 덮개가 열린다.',
    build: (o = {}) => {
      const g = grp(), W = 2.6, H = 3.3, D = 0.15, ow = 1.1, oh = 2.05, ox = -0.45, pm = plasterMat('honkan-cream', '#ddd3b8', 61, { old: true });
      g.add(TB(ox - ow / 2 + W / 2, H, D, pm, (-W / 2 + ox - ow / 2) / 2, H / 2, D / 2));
      g.add(TB(W / 2 - (ox + ow / 2), H, D, pm, (W / 2 + ox + ow / 2) / 2, H / 2, D / 2));
      g.add(TB(ow, H - oh, D, pm, ox, oh + (H - oh) / 2, D / 2));
      g.add(B(ow, oh, 0.01, 0x15151a, ox, oh / 2, 0.02, { ink: false }));   // 너머의 어둠
      g.add(B(2.5, 0.08, 0.05, K.iron, 0, oh + 0.17, D + 0.05));   // 레일
      const dx = ox + (o.open ? 1.08 : 0), dz = D + 0.05;
      g.add(B(ow + 0.08, oh + 0.04, 0.035, 0x3a3c3e, dx, (oh + 0.04) / 2 + 0.005, dz));
      [0.45, 1.05, 1.65].forEach((y) => g.add(B(ow + 0.06, 0.06, 0.015, 0x2e3032, dx, y, dz + 0.024)));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) g.add(C(0.008, 0.008, 0.006, 0x24262a, dx - ow / 2 + 0.05 + c * (ow - 0.1) / 7, 0.45 + (r % 3) * 0.6 + (r === 3 ? 0.3 : 0), dz + 0.034, { rx: PI / 2, seg: 6, ink: false }));
      [-0.35, 0.35].forEach((s) => { g.add(B(0.05, 0.16, 0.02, K.iron, dx + s, oh + 0.11, dz)); g.add(C(0.04, 0.04, 0.03, K.ironD, dx + s, oh + 0.17, dz + 0.02, { rx: PI / 2, seg: 14 })); });
      g.add(B(0.14, 0.05, 0.02, o.peep ? 0x0a0a0c : 0x2a2c2e, dx, 1.5, dz + 0.026));
      if (o.peep) g.add(B(0.15, 0.06, 0.01, 0x3a3c3e, dx + 0.12, 1.5, dz + 0.035));
      g.add(B(0.03, 0.3, 0.05, K.iron, dx + ow / 2 - 0.08, 1.0, dz + 0.04));
      return g;
    },
  });

  R('genkan-doors', {
    name: '닫힌 현관문과 채광창', room: '3 본관 1층 현관', kind: 'wall', size: [2.4, 3.6, 0.17],
    desc: '어둡고 휑한 현관. 현관문은 닫혀 있고 문 위 채광창로 푸르스름한 빛이 든다(구간 2). 양쪽에 급한 계단 둘. 1920년대 관립 양관 현관: 니스 칠 쌍여닫이 판문(위 유리), 가로 채광창, 회벽(고증 추정). 상태: o.lit = 채광창 빛(기본 켬), o.lit = false 면 밤.',
    build: (o = {}) => {
      const g = grp(), W = 2.4, H = 3.6, D = 0.15, dw = 1.5, dh = 2.3, th = 0.55, pm = plasterMat('honkan-cream', '#ddd3b8', 61, { old: true });
      const sw = (W - dw) / 2;
      [-1, 1].forEach((s) => g.add(TB(sw, H, D, pm, s * (W / 2 - sw / 2), H / 2, D / 2)));
      g.add(TB(dw, H - dh - th - 0.08, D, pm, 0, dh + th + 0.08 + (H - dh - th - 0.08) / 2, D / 2));
      const dm = woodMat('genkan', '#6a4f30', 62);
      [-1, 1].forEach((s) => {
        g.add(TB(dw / 2 - 0.01, dh, 0.05, dm, s * dw / 4, dh / 2, 0.08));
        g.add(B(dw / 2 - 0.16, 0.7, 0.01, 0x2e3a44, s * dw / 4, dh - 0.55, 0.108));
        g.add(B(dw / 2 - 0.16, 0.8, 0.012, K.oakD, s * dw / 4, 0.6, 0.108));
        g.add(C(0.012, 0.012, 0.08, K.brass, s * 0.06, 1.0, 0.13, { rx: PI / 2 }));
      });
      g.add(B(dw + 0.12, 0.08, 0.06, K.oakD, 0, dh + 0.04, 0.1));
      g.add(B(dw, th, 0.01, 0xffffff, 0, dh + 0.08 + th / 2, 0.06, { mat: o.lit === false ? T.mat(0x26303a) : lmat(0x9fb3c2), ink: false }));
      for (let i = 1; i < 4; i++) g.add(B(0.025, th, 0.04, K.oakD, -dw / 2 + i * dw / 4, dh + 0.08 + th / 2, 0.08));
      g.add(B(dw + 0.12, 0.06, 0.06, K.oakD, 0, dh + 0.08 + th + 0.03, 0.1));
      return g;
    },
  });

  R('steep-stair', {
    name: '현관의 급한 계단', room: '3 본관 1층 현관', kind: 'floor', size: [1.04, 4.77, 3.44],
    desc: '현관 좌우의 급한 계단 둘. 왼쪽 계단을 올라 오른쪽으로 꺾으면 2층의 매우 밝은 남향 복도(구간 2). 밤의 귀환 때 화자는 이 계단을 「ゴト――ン」 하며 내려가다 끝에서 헛디뎌 굴러떨어진다(구간 14). 층고 3.9m를 디딤판 16장으로 오르는 50° 남짓의 곧은 나무 계단, 폭 0.9m, 니스 바랜 杉, 한쪽 난간(고증 추정). 아래가 +z, 위로 갈수록 -z.',
    build: () => {
      const g = grp(), n = 16, rise = 3.9 / (n + 1), run = 0.205, Wd = 0.9, L = n * run, sm = woodMat('stair', '#8a6c48', 63);
      for (let i = 0; i < n; i++) {
        const y = (i + 1) * rise, z = L / 2 - (i + 0.5) * run;
        g.add(TB(Wd, 0.03, run + 0.02, sm, 0, y - 0.015, z));
        g.add(B(Wd, rise - 0.03, 0.015, K.oakD, 0, y - rise / 2 - 0.015, z + run / 2));
      }
      const ang = Math.atan2(3.9, L), sl = Math.hypot(3.9, L);
      [-1, 1].forEach((s) => g.add(B(0.04, 0.26, sl - 0.06, K.oakD, s * (Wd / 2 + 0.02), 2.05, 0, { rx: ang })));
      g.add(B(0.09, 1.0, 0.09, K.walnut, Wd / 2 + 0.05, 0.5, L / 2 - 0.05));
      g.add(BL(0.05, K.walnut, Wd / 2 + 0.05, 1.03, L / 2 - 0.05));
      g.add(B(0.06, 0.05, sl, K.walnut, Wd / 2 + 0.05, 1.95 + 0.85, 0, { rx: ang }));
      for (let i = 1; i < n; i += 2) { const y = (i + 1) * rise, z = L / 2 - (i + 0.5) * run; g.add(C(0.015, 0.015, 0.85, K.walnut, Wd / 2 + 0.05, y + 0.425, z, { seg: 8 })); }
      return g;
    },
  });

  R('attendant-screen', {
    name: '흰 무명 칸막이', room: '4 6호실', kind: 'floor', size: [1.56, 1.63, 0.31],
    desc: '6호실(呉モヨ子의 방)을 들여다볼 때 침대 앞을 가리는 흰 무명 세 폭 칸막이. 원작엔 없다 — 환자를 구경거리로 만들지 않으려고 넣었다(게임 추가). 그녀는 목소리·벽 두드림·잠꼬대(「お姉さま…」「お兄さま」)로만 나온다. 다이쇼 시대 병원 쓰던 흰 칠 쇠틀 접이 칸막이, 폭당 0.55m(고증 추정). 상태: o.folded 면 접어 벽에 세운다.',
    build: (o = {}) => {
      const g = grp(), pw = 0.55, ph = 1.45, ang = o.folded ? 0.05 : 0.5;
      const panel = (p) => {
        [-1, 1].forEach((s) => { p.add(C(0.012, 0.012, ph + 0.15, K.whitePO, s * pw / 2, (ph + 0.15) / 2, 0, { seg: 8 })); p.add(BL(0.018, K.whitePO, s * pw / 2, ph + 0.16, 0)); });
        [0.18, ph + 0.1].forEach((y) => p.add(C(0.009, 0.009, pw, K.whitePO, 0, y, 0, { rz: PI / 2, seg: 8 })));
        // Cotton sleeves wrap both rails. No light slit through the cloth.
        const cotton=tmat('ward-cotton',128,320,(ctx,w,h)=>{
          const grad=ctx.createLinearGradient(0,0,w,0);
          for(const [u,c] of [[0,'#ac9b82'],[.06,'#d2c7b0'],[.28,'#e8dfcd'],[.4,'#ddd2be'],[.67,'#ede2ce'],[.93,'#d9ceba'],[1,'#ac9b82']])grad.addColorStop(u,c);
          ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
          ctx.fillStyle='#6f57371a';
          for(let i=0;i<h;i+=3)ctx.fillRect(0,i,w,.6);
          ctx.strokeStyle='#816a514f';ctx.lineWidth=1;
          ctx.strokeRect(5,9,w-10,h-18);
          ctx.setLineDash([2,2]);ctx.strokeRect(7,11,w-14,h-22);
        });
        p.add(TB(pw-.022,ph-.08,.014,cotton,0,.18+(ph-.08)/2,0,{ink:false}));
      };
      const mid = grp(); panel(mid); g.add(mid);
      [-1, 1].forEach((s) => { const p = piv(g, s * pw / 2, 0, 0, { ry: s * ang }); const q = grp(); panel(q); q.position.x = s * pw / 2; p.add(q); });
      return centerXZ(g);
    },
  });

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

  // ======================================================================
  // 5. 본관 2층 남향 복도와 교수실(아침) — 북·서·남 세 면 창 12개, 서쪽 절반 진열장, 동쪽 절반 正木의 거실
  // ======================================================================
  const tagTex = (s) => tex('tag-' + s, 96, 300, (x, w, h) => {
    x.fillStyle = '#c9b48a'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 8, s.length * 5); speck(x, w, h, 40, '#5a4630', 1.4, 7, 0.08, 0.2);
    x.fillStyle = '#16120e'; x.font = `bold 58px ${FB}`; vtext(x, s, w / 2, 58, 58, { gap: 1.25, jit: 0.08, seed: s.length * 3 });
  });
  R('room-name-tag', {
    name: '목찰 ‘실험실’·‘도서실’', room: '5 본관 2층 남향 복도', kind: 'wall', size: [0.1, 0.3, 0.02],
    desc: '2층 매우 밝은 남향 복도 오른쪽 방들의 「実験室」 「図書室」 목찰(구간 2). 세로 30cm 白木 판에 먹 붓글씨, 문틀 위 중심 2.25m(고증 추정). 상태: o.text = "実験室"(기본) / "図書室".',
    build: (o = {}) => {
      const s = (o.text === '도서실' || o.text === '\u56f3\u66f8\u5ba4') ? '도서실' : '실험실';   // o.text 는 예전 값(일본어)도 받는다
      const g = grp(B(0.1, 0.3, 0.015, K.shiraki, 0, 2.25, 0.0075));
      g.add(S(0.094, 0.294, tagTex(s), 0, 2.25, 0.0155));
      g.add(C(0.004, 0.004, 0.006, K.iron, 0, 2.38, 0.017, { rx: PI / 2, seg: 6, t: 0.001 }));
      return g;
    },
  });

  const kinTex = () => tex('deiri-kinshi', 256, 360, (x, w, h) => {
    paperBG(x, w, h, '#f2efe6', 81, { age: 0.12 });
    x.fillStyle = '#121010'; x.font = `bold 70px ${FB}`; vtext(x, '출입엄금', w * 0.6, 56, 70, { gap: 1.06, jit: 0.1, seed: 82 });
    x.font = `bold 30px ${FB}`; vtext(x, '의학부장', w * 0.2, 214, 30, { gap: 1.08, jit: 0.1, seed: 83 });
    x.fillStyle = 'rgba(120,110,90,.4)'; [[6, 6], [w - 14, 6], [6, h - 14], [w - 14, h - 14]].forEach(([a, b]) => x.fillRect(a, b, 8, 8));   // 풀 자국
  });
  R('professor-door', {
    name: '‘출입 엄금…… 의학부장’ 종이를 붙인 다갈색 문', room: '5 본관 2층 남향 복도 → 교수실', kind: 'wall', size: [1.82, 3.6, 0.17],
    desc: '복도 끝 「出入厳禁……医学部長」이라 굵은 붓글씨로 쓴 흰 종이를 붙인 다갈색 문(구간 2). 若林가 큰 나무패 달린 열쇠로 연다. 正木가 나간 뒤 저절로 닫히던 문이 쾅 하자 방의 모든 유리창이 「大笑い」 하듯 공명한다(구간 14). 1間 회벽 칸에 다갈색 니스 4판 양식 문(0.95×2.15m), 놋쇠 손잡이와 열쇠구멍, 위 채광 유리(고증 추정). 상태: o.open 이면 안(−z)으로 열린다, o.paper = false 면 종이 없는 문(교수실 동벽의 옆방 문으로도 씀), o.inside 면 방 안쪽 면.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 3.6, D = 0.12, dw = 0.95, dh = 2.15, pm = plasterMat(o.inside ? 'egg' : 'honkan-cream', o.inside ? '#e6d39a' : '#ddd3b8', o.inside ? 85 : 61, { old: !o.inside, fresh: o.inside });
      const sw = (W - dw - 0.16) / 2;
      [-1, 1].forEach((s) => g.add(TB(sw, H, D, pm, s * (W / 2 - sw / 2), H / 2, D / 2)));
      g.add(TB(dw + 0.16, H - dh - 0.5, D, pm, 0, dh + 0.5 + (H - dh - 0.5) / 2, D / 2));
      [-1, 1].forEach((s) => g.add(B(0.08, dh + 0.5, 0.04, K.mahog, s * (dw / 2 + 0.04), (dh + 0.5) / 2, D + 0.02)));
      g.add(B(dw + 0.16, 0.08, 0.05, K.mahog, 0, dh + 0.04, D + 0.025));
      g.add(B(dw, 0.4, 0.01, 0xffffff, 0, dh + 0.28, D - 0.02, { mat: gmat(0x9fb0b8, 0.6), ink: false }));
      g.add(B(dw + 0.16, 0.06, 0.05, K.mahog, 0, dh + 0.5 + 0.03, D + 0.025));
      const ang = o.open ? 1.3 : 0, dm = woodMat('chakasshoku', '#5c3a26', 86);
      const hp = piv(g, -dw / 2, 0, D - 0.02, { ry: ang });
      hp.add(TB(dw - 0.01, dh - 0.01, 0.045, dm, dw / 2, dh / 2, 0));
      [[0.48, 1.55], [0.48, 0.6]].forEach(([yy]) => [0.25, 0.7].forEach((xx) => { hp.add(B(0.34, yy === 0.48 ? 0.7 : 0.7, 0.012, K.mahog, xx, yy === 0.48 ? 1.55 : 0.6, 0.026)); }));
      hp.add(C(0.026, 0.026, 0.05, K.brass, dw - 0.09, 1.0, 0.045, { rx: PI / 2, seg: 14 }));
      hp.add(B(0.05, 0.14, 0.006, K.brassD, dw - 0.09, 0.98, 0.026, { t: 0.002 }));
      [0.25, 1.9].forEach((y) => hp.add(B(0.02, 0.1, 0.02, K.brassD, 0.005, y, 0.0)));
      if (o.paper !== false && !o.inside) hp.add(S(0.3, 0.42, kinTex(), dw / 2, 1.55, 0.034));
      return g;
    },
  });

  R('hat-rack', {
    name: '문 옆 모자걸이', room: '5 교수실', kind: 'wall', size: [0.9, 0.15, 0.1],
    desc: '교수실 문 바로 옆 벽의 모자걸이 — 若林의 외투, 화자의 霜降り 오버와 각모를 건다(구간 2). 니스 칠 참나무 판에 놋쇠 이중 고리 다섯, 높이 1.75m(고증 추정). 상태: o.coats 면 若林의 흑갈색 모피 외투·霜降り 오버·각모가 걸린다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.9, 0.12, 0.025, K.oak, 0, 1.75, 0.0125));
      for (let i = 0; i < 5; i++) {
        const x0 = -0.36 + i * 0.18;
        g.add(tube([[x0, 1.75, 0.025], [x0, 1.74, 0.07], [x0, 1.79, 0.1]], 0.006, K.brass));
        g.add(tube([[x0, 1.73, 0.025], [x0, 1.66, 0.06], [x0, 1.69, 0.08]], 0.005, K.brass));
      }
      if (o.coats) {
        g.add(lump(0.42, 1.15, 0.16, 0x3a2a22, -0.3, 1.18, 0.11, 91, { amp: 0.18, detail: 1 }));   // 모피 외투
        g.add(M(lumpGeo(0.38, 1.0, 0.14, 92, 1, 0.18), 0xffffff, 0.06, 1.24, 0.1, { mat: shimoMat() }));
        const cap = grp(); cap.add(C(0.095, 0.1, 0.075, K.uniform, 0, 0.0375, 0, { seg: 20 })); cap.add(B(0.24, 0.012, 0.24, K.uniform, 0, 0.11, 0, { ry: PI / 4 }));
        cap.position.set(0.36, 1.66, 0.1); cap.rotation.x = 0.3; g.add(cap);
      }
      return g;
    },
  });

  const keyTagTex = () => tex('keytag', 64, 160, (x, w, h) => { x.fillStyle = '#b89a68'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 5, 9); x.fillStyle = '#1a1410'; x.font = `bold 26px ${FB}`; vtext(x, '교수실', w / 2, 40, 26, { gap: 1.2, jit: 0.1, seed: 93 }); });
  R('wooden-tag-key', {
    name: '큰 나무패 달린 열쇠', room: '5 교수실', kind: 'hand', size: [0.26, 0.01, 0.04],
    desc: '若林가 안주머니에서 꺼내 교수실 문을 여는 큰 나무패 달린 열쇠(구간 2). 무쇠 막대 열쇠(12cm)와 삼끈으로 단 檜 나무패(15×4cm). 나무패 글자 「教授室」은 원작에 없다(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.004, 0.004, 0.09, K.iron, 0.0, 0.004, 0, { rz: PI / 2, seg: 8 }));
      g.add(torus(0.013, 0.003, K.iron, -0.054, 0.004, 0, { rx: PI / 2 }));
      g.add(B(0.012, 0.004, 0.018, K.iron, 0.04, 0.004, 0.009));
      g.add(B(0.006, 0.004, 0.01, K.iron, 0.03, 0.004, 0.006));
      g.add(tube([[-0.067, 0.004, 0], [-0.075, 0.005, 0.005], [-0.085, 0.005, 0.0]], 0.0015, 0xb8a070));
      g.add(B(0.15, 0.012, 0.04, 0xffffff, -0.16 + 0.02, 0.006, 0, { mat: T.mat(0xffffff, { map: keyTagTex() }), rz: 0, ry: PI / 2 * 0 }));
      return centerXZ(g);
    },
  });

  R('plaster-wall', {
    name: '본관 회벽 한 칸', room: '3 본관 1층 / 5 교수실 / 9 교수실(밤)', kind: 'wall', size: [1.82, 3.6, 0.15],
    desc: '청색 목조 양관의 실내 벽 1間. 교수실 동벽은 칠한 지 얼마 안 된 산뜻한 달걀색(卵色)(구간 2) — 正木가 2월 부임해 도서실의 동쪽 절반을 거실로 고치며 칠했다. 복도·현관은 낡은 크림색. 회벽, 그림걸이 몰딩(2.9m), 걸레받이, 아래 허리널(고증 추정). 상태: o.color = "egg"(교수실 동벽, 기본) / "cream"(복도·현관, 허리널 있음).',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 3.6, D = 0.12, egg = o.color !== 'cream';
      const pm = egg ? plasterMat('egg', '#e6d39a', 85, { fresh: true }) : plasterMat('honkan-cream', '#ddd3b8', 61, { old: true });
      g.add(TB(W, H, D, pm, 0, H / 2, D / 2));
      g.add(B(W, 0.04, 0.03, egg ? K.eggD : K.wains, 0, 2.9, D + 0.015));
      g.add(B(W, 0.14, 0.02, K.wains, 0, 0.07, D + 0.01));
      g.add(B(W, 0.06, 0.03, K.wains, 0, H - 0.03, D + 0.015));
      if (!egg) { g.add(TB(W, 0.9, 0.015, woodMat('wains', '#5a4130', 87), 0, 0.45, D + 0.0075)); g.add(B(W, 0.04, 0.03, K.wains, 0, 0.92, D + 0.015)); }
      return g;
    },
  });

  const viewTex = (kind) => tex('view-' + kind, 128, 256, (x, w, h) => {
    if (kind === 'night') {
      const g2 = x.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#0e1626'); g2.addColorStop(1, '#22304a'); x.fillStyle = g2; x.fillRect(0, 0, w, h);
      speck(x, w, h * 0.6, 40, '#e8ecf4', 1, 94, 0.4, 0.9);
      x.fillStyle = '#f4efd6'; x.beginPath(); x.arc(w * 0.6, h * 0.2, 13, 0, 7); x.fill();   // 만월
      x.fillStyle = '#0a0d14'; x.fillRect(w * 0.42, h * 0.32, 8, h); x.fillRect(w * 0.7, h * 0.3, 8, h);   // 굴뚝 둘
      return;
    }
    const g2 = x.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#6f9fcf'); g2.addColorStop(1, '#cfe2ee'); x.fillStyle = g2; x.fillRect(0, 0, w, h);
    if (kind === 'pine') {
      const r = rng(95);
      for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(${30 + r() * 20},${60 + r() * 30},${30 + r() * 20},.9)`; x.beginPath(); x.ellipse(r() * w, r() * h, 20 + r() * 30, 8 + r() * 14, (r() - 0.5) * 0.8, 0, 7); x.fill(); }
      x.strokeStyle = '#3a2a1c'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, h * 0.7); x.bezierCurveTo(w * 0.3, h * 0.6, w * 0.6, h * 0.65, w, h * 0.4); x.stroke();
    }
  });
  R('prof-window', {
    name: '교수실 오르내리창(솔가지·하늘·만월)', room: '5 교수실 / 9 교수실(밤) / 5 2층 복도', kind: 'wall', size: [1.82, 3.6, 0.25],
    desc: '교수실은 북·서·남 세 면에 4개씩 창이 12개(구간 2). 북·서 8개는 짙은 소나무 가지에 덮여 초록빛, 남쪽 4개로 푸른 하늘빛과 파도 소리가 쏟아진다. 남창 밑으로 해방치료장이 내려다보이고, 밤엔 두 굴뚝 위에 만월(구간 11·14). 1間 회벽 칸에 오르내리창 1.0×2.2m(창턱 0.85m), 2장+2장 유리, 흰 칠 틀(고증 추정). 상태: o.view = "pine"(기본) / "sky"(남창 낮) / "night"(만월·굴뚝 그림자), o.open 이면 아래 창을 올린다, o.color = "cream" 이면 낡은 크림 회벽(2층 복도·교수실 북·서·남벽), 기본은 달걀색.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 3.6, D = 0.15, ww = 1.0, wh = 2.2, sill = 0.85, sw = (W - ww) / 2, pm = o.color === 'cream' ? plasterMat('honkan-cream', '#ddd3b8', 61, { old: true }) : plasterMat('egg', '#e6d39a', 85, { fresh: true });
      [-1, 1].forEach((s) => g.add(TB(sw, H, D, pm, s * (W / 2 - sw / 2), H / 2, D / 2)));
      g.add(TB(ww, sill, D, pm, 0, sill / 2, D / 2));
      g.add(TB(ww, H - sill - wh, D, pm, 0, sill + wh + (H - sill - wh) / 2, D / 2));
      const view = o.view || 'pine';
      g.add(SM(ww, wh, MC['vw' + view] || (MC['vw' + view] = new THREE.MeshBasicMaterial({ map: viewTex(view) })), 0, sill + wh / 2, 0.005));
      const glassM = gmat(0xcfdde2, 0.18);
      const lower = sashWindow(ww - 0.04, wh / 2, glassM, { fc: K.trim, frame: 0.05, meeting: false, mullion: true });
      lower.position.set(0, sill + (o.open ? wh / 2 - 0.1 : 0), 0.08); g.add(lower);
      const upper = sashWindow(ww - 0.04, wh / 2, glassM, { fc: K.trim, frame: 0.05, meeting: false, mullion: true });
      upper.position.set(0, sill + wh / 2, 0.05); g.add(upper);
      [-1, 1].forEach((s) => g.add(B(0.06, wh + 0.1, 0.05, K.trim, s * (ww / 2 + 0.03), sill + wh / 2, D + 0.025)));
      g.add(B(ww + 0.2, 0.05, 0.12, K.trim, 0, sill - 0.025, D + 0.04));
      g.add(B(ww + 0.12, 0.08, 0.05, K.trim, 0, sill + wh + 0.04, D + 0.025));
      return g;
    },
  });

  const linoMat = (dust, prints) => tmat('lino-' + (dust ? 1 : 0) + (prints ? 1 : 0), 256, 256, (x, w, h) => {
    x.fillStyle = '#7a6550'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#4a3c30', 2, 96, 0.08, 0.2);
    x.strokeStyle = 'rgba(30,22,16,.5)'; x.lineWidth = 2; x.strokeRect(1, 1, w - 2, h - 2);
    if (dust) { x.fillStyle = 'rgba(165,160,150,.42)'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#c2beb4', 1.4, 97, 0.1, 0.3); }
    if (prints) {   // 먼지 위 두 사람 발자국(큰 구두와 작은 구두)
      const foot = (cx, cy, l, a) => { x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = 'rgba(95,80,64,.75)'; x.beginPath(); x.ellipse(0, -l * 0.18, l * 0.2, l * 0.32, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(0, l * 0.3, l * 0.15, l * 0.18, 0, 0, 7); x.fill(); x.restore(); };
      for (let i = 0; i < 4; i++) { foot(70 + (i % 2) * 22, 230 - i * 62, 40, 0.05); foot(170 + (i % 2) * 18, 236 - i * 56, 32, -0.04); }
    }
  });
  R('prof-floor', {
    name: '교수실 바닥 한 칸(리놀륨 / 판자)', room: '5 교수실 / 9 교수실(밤)', kind: 'floor', size: [1.82, 0.02, 1.82],
    desc: '방을 남북으로 가르는 중앙선 서쪽은 보통 판자 바닥, 동쪽은 먼지 앉은 리놀륨(구간 2). 바닥 전체의 얇은 먼지에 若林와 화자의 발자국이 남는다 — 오래 쓰지 않은 방이라는 단서(밤 장면의 먼지 그대로와 이어짐). 다갈색 리놀륨 / 니스 바랜 판자(고증 추정). 상태: o.kind = "plank" 면 판자, o.dust = false 면 먼지 없음, o.prints 면 먼지 위 발자국 두 줄.',
    build: (o = {}) => {
      const g = grp(), dust = o.dust !== false;
      if (o.kind === 'plank') g.add(TB(1.82, 0.02, 1.82, boardMat('prof-plank' + (dust ? '-d' : ''), '#8a6c48', 9, { dust }), 0, 0.01, 0, { edges: false }));
      else g.add(TB(1.82, 0.02, 1.82, linoMat(dust, o.prints), 0, 0.01, 0, { edges: false }));
      return g;
    },
  });

  const baizeMat = () => tmat('baize', 512, 256, (x, w, h) => {
    x.fillStyle = '#3e5a3c'; x.fillRect(0, 0, w, h); speck(x, w, h, 1200, '#2a3e2a', 1, 98, 0.15, 0.35);
    x.fillStyle = 'rgba(160,158,150,.3)'; x.fillRect(0, 0, w, h);   // 먼지
    x.fillStyle = 'rgba(60,80,58,.6)'; x.fillRect(w * 0.3, h * 0.3, w * 0.4, h * 0.4);   // 서류가 놓였던 자리(먼지가 덜함)
    x.fillStyle = '#0e0c0a'; x.beginPath(); x.arc(w * 0.44, h * 0.66, 2.2, 0, 7); x.fill();   // 핀 머리만 한 탄 자국
  });
  R('green-baize-table', {
    name: '녹색 라사 대탁자', room: '5 교수실', kind: 'floor', size: [3.64, 0.76, 1.4],
    desc: '동쪽 절반 한가운데의 폭 4~5척, 길이 2간 대탁자, 상판은 먼지 앉은 녹색 羅紗(구간 2). 그 위에 캔버스 장정 서류철 몇 권과 파란 메린스 보자기, 앞에 빨간 다루마 재떨이. 라사 위 핀 머리만 한 검은 탄 자국가 웃는 얼굴로 보였다 사라진다(구간 13). 참나무 테, 녹색 라사 깔판, 깎은 다리 여섯, 높이 0.76m(고증 추정).',
    build: () => {
      const g = grp(), L = 3.64, Wd = 1.4, H = 0.76, om = woodMat('prof-oak', '#6a4f30', 99);
      g.add(TB(L, 0.045, Wd, om, 0, H - 0.0225, 0));
      g.add(TB(L - 0.12, 0.004, Wd - 0.12, baizeMat(), 0, H + 0.002, 0, { edges: false }));
      [-1, 1].forEach((s) => { g.add(TB(L - 0.16, 0.12, 0.025, om, 0, H - 0.105, s * (Wd / 2 - 0.08))); g.add(TB(0.025, 0.12, Wd - 0.16, om, s * (L / 2 - 0.08), H - 0.105, 0)); });
      [-1, 0, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(lathe([[0.03, 0], [0.045, 0.02], [0.035, 0.08], [0.05, 0.25], [0.032, 0.45], [0.042, 0.55], [0.045, 0.6], [0.045, 0.67]], K.oakD, sx * (L / 2 - 0.12), 0, sz * (Wd / 2 - 0.12), { seg: 12 }))));
      return at(g, 0, H + 0.01, 0);
    },
  });

  R('swivel-armchair', {
    name: '팔걸이 회전의자', room: '5 교수실', kind: 'floor', size: [0.55, 0.74, 0.48],
    desc: '대탁자 가운데 양쪽의 팔걸이 회전의자 두 개(구간 2). 난로 쪽 작은 의자가 화자 자리, 맞은편 큰 의자에 若林가 몸을 접어 앉으면 「大蜘蛛」 같고, 같은 자리에 正木가 「ワッ……正木先生……」 하고 나타난다(구간 3·10). 正木는 슬리퍼째 의자 위에 쪼그려 앉는다. 참나무 은행원 의자: 네 갈래 발과 바퀴, 회전축, 가죽 좌판, 등 살대(고증 추정). 상태: o.large 면 큰 의자(若林·正木 자리), o.turn 회전 각(라디안).',
    build: (o = {}) => {
      const g = grp(), big = o.large, sc = big ? 1.15 : 1, wd = K.oak;
      for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; g.add(B(0.3 * sc, 0.04, 0.05, wd, Math.cos(a) * 0.14 * sc, 0.06, Math.sin(a) * 0.14 * sc, { ry: -a })); g.add(C(0.022, 0.022, 0.03, K.ironD, Math.cos(a) * 0.27 * sc, 0.015, Math.sin(a) * 0.27 * sc, { rx: PI / 2, seg: 10 })); }
      g.add(C(0.03, 0.04, 0.3, K.iron, 0, 0.22, 0, { seg: 12 }));
      const top = piv(g, 0, 0.0, 0, { ry: o.turn || 0 });
      const sy = 0.45 * (big ? 1.05 : 1), sw = 0.46 * sc, sd = 0.44 * sc;
      top.add(B(sw, 0.05, sd, wd, 0, sy, 0));
      top.add(B(sw - 0.04, 0.03, sd - 0.04, K.leatherR, 0, sy + 0.035, 0.0));
      top.add(tube([[-sw / 2, sy + 0.04, sd / 2 - 0.05], [-sw / 2 - 0.02, sy + 0.24, 0.0], [-sw / 2 + 0.02, sy + 0.24, -sd / 2 + 0.02], [0, sy + 0.26, -sd / 2 - 0.02], [sw / 2 - 0.02, sy + 0.24, -sd / 2 + 0.02], [sw / 2 + 0.02, sy + 0.24, 0.0], [sw / 2, sy + 0.04, sd / 2 - 0.05]], 0.022, wd, { ts: 40 }));
      for (let i = 0; i < 7; i++) { const a = PI * (0.15 + i * 0.7 / 6); top.add(C(0.009, 0.009, 0.22, wd, Math.cos(a) * sw / 2, sy + 0.13, -Math.sin(a) * sd / 2, { seg: 6 })); }
      if (big) { top.add(B(sw * 0.7, 0.22, 0.03, wd, 0, sy + 0.4, -sd / 2 - 0.02)); [-1, 1].forEach((s) => top.add(C(0.012, 0.012, 0.15, wd, s * sw * 0.3, sy + 0.3, -sd / 2 - 0.02, { seg: 6 }))); }
      return g;
    },
  });

  R('incinerator-stove', {
    name: '대난로(가스·전기 자동점화 소각 장치)', room: '5 교수실 / 9 교수실(밤)', kind: 'floor', size: [1.41, 1.17, 1.08],
    desc: '동벽 한가운데 사람 하나가 웅크릴 수 있는 대난로, 검은 칠 네모 철 뚜껑(구간 2). 正木의 설계: 뚜껑 안은 넓고 바닥 전면에 전열장치, 그 사이 가스 분출구가 분젠 램프 200개를 나란히 늘어놓은 듯한 모양. 가스 콕을 열고 스위치를 비틀면 먼저 가스로 질식, 전열이 달아 점화되어 1시간 안에 뼈까지 바스러진다. 책장 넷 분량 원고가 한 줌의 흰 재(구간 10). 5월 2일엔 조사서·두루마리를 숨긴 곳(「今年の冬までは火を焚く気遣いない」), 10월 20일 아침엔 正木가 위스키 병을 들고 들어가 재 위에 신문지를 깔고 엿들은 곳. 검은 칠 무쇠 상자 1.3×1.15×0.95m, 정면 0.85×0.72m 쇠 뚜껑, 오른쪽 옆 놋쇠 가스 콕과 사기 칼날 스위치(고증 추정). 상태: o.open 이면 뚜껑이 열려 전열선·가스 분출구·흰 재·깔린 신문지·엽궐련 꽁초가 보인다, o.empty 면 재 없음.',
    build: (o = {}) => {
      const g = grp(), W = 1.3, H = 1.15, D = 0.95, ir = K.black;
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.1, 0.1, 0.1, ir, sx * (W / 2 - 0.08), 0.05, sz * (D / 2 - 0.08)))));
      g.add(B(W, 0.06, D, ir, 0, 0.13, 0));
      [-1, 1].forEach((s) => g.add(B(0.06, H - 0.16, D, ir, s * (W / 2 - 0.03), 0.16 + (H - 0.16) / 2, 0)));
      g.add(B(W, H - 0.16, 0.06, ir, 0, 0.16 + (H - 0.16) / 2, -D / 2 + 0.03));
      g.add(B(W + 0.04, 0.06, D + 0.04, ir, 0, H - 0.03, 0));
      g.add(B(W + 0.08, 0.03, D + 0.08, 0x2a2826, 0, H + 0.0, 0));
      // 정면: 테 + 뚜껑(경첩 왼쪽)
      const fw = 0.85, fh = 0.72, fy = 0.2 + fh / 2;
      g.add(B((W - fw) / 2 - 0.06, H - 0.16, 0.05, ir, -(fw / 2 + ((W - fw) / 2 - 0.06) / 2), 0.16 + (H - 0.16) / 2, D / 2 - 0.025));
      g.add(B((W - fw) / 2 - 0.06, H - 0.16, 0.05, ir, fw / 2 + ((W - fw) / 2 - 0.06) / 2, 0.16 + (H - 0.16) / 2, D / 2 - 0.025));
      g.add(B(fw, H - 0.06 - (fy + fh / 2), 0.05, ir, 0, (fy + fh / 2 + H - 0.06) / 2, D / 2 - 0.025));
      g.add(B(fw, 0.04, 0.05, ir, 0, 0.18, D / 2 - 0.025));
      const lid = piv(g, -fw / 2, fy, D / 2, { ry: o.open ? -1.7 : 0 });
      lid.add(B(fw + 0.02, fh + 0.02, 0.03, 0x232220, fw / 2, 0, 0.015));
      [[-0.2], [0.2]].forEach(([yy]) => lid.add(B(fw * 0.85, 0.02, 0.01, 0x30302e, fw / 2, yy, 0.034, { ink: false })));
      lid.add(B(0.04, 0.16, 0.05, K.iron, fw - 0.06, 0, 0.05)); lid.add(B(0.12, 0.03, 0.03, K.iron, fw - 0.06, 0.05, 0.08));
      [-0.25, 0.25].forEach((yy) => lid.add(C(0.018, 0.018, 0.08, K.ironD, 0, yy, 0.02, { seg: 10 })));
      // 옆: 가스 콕과 스위치
      g.add(C(0.012, 0.012, 0.2, K.brassD, W / 2 + 0.04, 0.5, 0.2, { seg: 10 }));
      g.add(B(0.03, 0.03, 0.14, K.brass, W / 2 + 0.06, 0.62, 0.2));
      g.add(B(0.02, 0.18, 0.12, 0xece8dc, W / 2 + 0.01, 0.85, -0.15));
      g.add(B(0.03, 0.01, 0.08, K.brass, W / 2 + 0.03, 0.88, -0.15, { rz: 0.6 }));
      if (o.open) {
        for (let i = 0; i < 5; i++) {
          const zz = -D / 2 + 0.15 + i * 0.16;
          g.add(C(0.01, 0.01, W - 0.2, 0x5a4a3a, 0, 0.18, zz, { rz: PI / 2, seg: 8 }));   // 가스관
          for (let k = 0; k < 8; k++) g.add(C(0.006, 0.008, 0.03, K.brassD, -W / 2 + 0.18 + k * (W - 0.36) / 7, 0.2, zz, { seg: 6, ink: false }));
        }
        for (let i = 0; i < 4; i++) g.add(C(0.006, 0.006, W - 0.18, 0x8a4a32, 0, 0.17, -D / 2 + 0.23 + i * 0.16, { rz: PI / 2, seg: 6, ink: false }));   // 전열선
        if (!o.empty) {
          g.add(lump(0.5, 0.07, 0.4, 0xd6d3cc, -0.1, 0.25, 0.0, 101, { amp: 0.5, detail: 1 }));
          g.add(B(0.55, 0.004, 0.4, 0xffffff, 0.1, 0.29, 0.05, { mat: newsMat(), ry: 0.3 }));
          g.add(C(0.009, 0.009, 0.06, 0x4a3420, 0.25, 0.295, 0.15, { rz: PI / 2, ry: 0.5, seg: 8 }));
        }
      }
      return g;
    },
  });

  const eclockTex = () => tex('eclock-dial', 512, 512, (x, w, h) => {
    const c = w / 2; x.fillStyle = '#f0ede2'; x.beginPath(); x.arc(c, c, c - 2, 0, 7); x.fill();
    x.fillStyle = '#171717'; x.font = `bold 52px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * PI * 2 - PI / 2; x.fillText(String(i), c + Math.cos(a) * (c - 62), c + Math.sin(a) * (c - 62)); }
    for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, l = i % 5 ? 10 : 22; x.lineWidth = i % 5 ? 3 : 6; x.strokeStyle = '#171717'; x.beginPath(); x.moveTo(c + Math.cos(a) * (c - 14), c + Math.sin(a) * (c - 14)); x.lineTo(c + Math.cos(a) * (c - 14 - l), c + Math.sin(a) * (c - 14 - l)); x.stroke(); }
    x.font = `16px ${FS}`; x.fillText('ELECTRIC', c, c + 90);
  });
  R('electric-wall-clock', {
    name: '대난로 위 둥근 전기시계', room: '5 교수실 / 9 교수실(밤)', kind: 'wall', size: [0.7, 0.7, 0.09],
    desc: '대난로 바로 위의 지름 2척 넘는 둥근 대형 벽시계, 초침 소리가 없어 전기식인 듯(구간 2). 분이 바뀔 때 「カチリ」 「カチッ」. 시각 기록 7:42 → 3:03(5월 2일 회상) → 10:13 → 10:56→57 → 11:49 → 정오. 正木는 이것으로 「今日は大正十五年の十月二十日だよ」를 대며, 밤엔 머리 위 큰 백열전구 아래. 지름 70cm 검은 칠 무쇠 테 子時計(親子時計식), 흰 법랑 문자판, 아라비아 숫자, 중심 높이 2.65m(고증 추정). 상태: o.h·o.m 으로 시각(기본 7:42).',
    build: (o = {}) => {
      const g = grp(), y = 2.65, h = o.h == null ? 7 : o.h, m = o.m == null ? 42 : o.m;
      g.add(C(0.35, 0.35, 0.06, K.black, 0, y, 0.03, { rx: PI / 2, seg: 40 }));
      g.add(torus(0.335, 0.016, 0x2a2826, 0, y, 0.065, { ts: 40 }));
      g.add(M(new THREE.CircleGeometry(0.32, 40), 0xffffff, 0, y, 0.062, { mat: T.mat(0xffffff, { map: eclockTex() }), ink: false }));
      g.add(M(new THREE.CircleGeometry(0.32, 40), 0xffffff, 0, y, 0.082, { mat: gmat(0xe8f0f0, 0.12), ink: false }));
      const ha = -((h % 12) + m / 60) / 12 * PI * 2, ma = -(m / 60) * PI * 2;
      const hh = piv(g, 0, y, 0.068, { rz: ha }); hh.add(B(0.022, 0.19, 0.004, 0x141414, 0, 0.07, 0, { ink: false })); hh.add(ext(shape([[-0.02, 0], [0, 0.04], [0.02, 0]]), 0.004, 0x141414, 0, 0.16, -0.002, { ink: false }));
      const mh = piv(g, 0, y, 0.073, { rz: ma }); mh.add(B(0.014, 0.28, 0.004, 0x141414, 0, 0.11, 0, { ink: false }));
      g.add(C(0.014, 0.014, 0.012, 0x141414, 0, y, 0.078, { rx: PI / 2, seg: 12, t: 0.002 }));

      return g;
    },
  });

  const burnTex = () => tex('burning-painting', 512, 360, (x, w, h) => {
    const g2 = x.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#5a5a3a'); g2.addColorStop(0.5, '#8a7a44'); g2.addColorStop(1, '#3e3824'); x.fillStyle = g2; x.fillRect(0, 0, w, h);
    const r = rng(111);
    for (let i = 0; i < 200; i++) { x.fillStyle = `rgba(${40 + r() * 60},${40 + r() * 40},${20 + r() * 20},.18)`; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 30, 4 + r() * 14, r() * 3, 0, 7); x.fill(); }
    [w * 0.38, w * 0.5, w * 0.62].forEach((px, i) => {   // 생나무 기둥 셋과 불길(사람 형상은 그리지 않는다)
      const fl = x.createRadialGradient(px, h * 0.72, 4, px, h * 0.68, 70); fl.addColorStop(0, 'rgba(250,210,110,.95)'); fl.addColorStop(0.5, 'rgba(210,110,40,.7)'); fl.addColorStop(1, 'rgba(120,60,20,0)');
      x.fillStyle = fl; x.beginPath(); x.ellipse(px, h * 0.68, 60, 80, 0, 0, 7); x.fill();
      x.fillStyle = '#3a2a1a'; x.fillRect(px - 5, h * 0.25 + i * 6, 10, h * 0.55);
    });
    x.fillStyle = 'rgba(60,50,40,.55)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(w * (0.06 + i * 0.035), h * 0.82, 9, 26, 0, 0, 7); x.fill(); }   // 구경꾼 무리(흐린 덩어리)
    x.fillStyle = 'rgba(190,150,60,.7)'; x.fillRect(w * 0.8, h * 0.6, 70, 40);   // 황금 가마
    x.fillStyle = '#9a2a22'; x.beginPath(); x.moveTo(w * 0.5, h * 0.5); x.lineTo(w * 0.47, h * 0.58); x.lineTo(w * 0.53, h * 0.58); x.fill();   // 빨간 삼각 두건(점 하나)
    const v = x.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,14,6,.6)'); x.fillStyle = v; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(30,20,10,.25)'; x.lineWidth = 1; for (let i = 0; i < 80; i++) { const yy = r() * h, xx = r() * w; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + 10 + r() * 20, yy + (r() - 0.5) * 4); x.stroke(); }   // 갈라진 니스
  });
  function frame(w, h, bw, c, cy, o = {}) {   // 액자 테(네 변을 모서리 맞춤)
    const g = grp(), d = o.d || 0.06;
    g.add(B(w, bw, d, c, 0, cy + h / 2 - bw / 2, d / 2)); g.add(B(w, bw, d, c, 0, cy - h / 2 + bw / 2, d / 2));
    g.add(B(bw, h - 2 * bw, d, c, -w / 2 + bw / 2, cy, d / 2)); g.add(B(bw, h - 2 * bw, d, c, w / 2 - bw / 2, cy, d / 2));
    if (o.inner) { g.add(B(w - bw * 1.4, 0.02, 0.02, o.inner, 0, cy + h / 2 - bw - 0.01, d + 0.005)); g.add(B(w - bw * 1.4, 0.02, 0.02, o.inner, 0, cy - h / 2 + bw + 0.01, d + 0.005)); g.add(B(0.02, h - bw * 2.2, 0.02, o.inner, -w / 2 + bw + 0.01, cy, d + 0.005)); g.add(B(0.02, h - bw * 2.2, 0.02, o.inner, w / 2 - bw - 0.01, cy, d + 0.005)); }
    return g;
  }
  R('burning-painting', {
    name: '금테 대형 유화 — 중세 화형도', room: '5 교수실(동벽 오른쪽, 입구 가까이)', kind: 'wall', size: [1.7, 1.53, 0.08],
    desc: '시계 오른쪽의 금테 대형 유화. 노랑·갈색·흐린 초록, 생나무 기둥 셋, 오른쪽에서 황금 가마의 귀족 부부가 구경하고, 가운데 빨간 삼각 두건의 노파(당시의 의사 겸 기도사)가 웃는다 — 정신병자를 마귀 들린 자로 태워 죽이는 그림. 正木가 柳河 골동점에서 샀고 렘브란트설이 있다(구간 2). 「外道祭文」의 「狂人の暗黒時代」에 대응하는 고발의 상징. 이 소품은 **기둥과 불길·흐린 군중 덩어리만** 그리고 사람의 몸은 그리지 않는다(배려). 금박 몰딩 테 1.7×1.2m, 중심 높이 2.2m(고증 추정).',
    build: () => {
      const g = grp(), cy = 2.2;
      g.add(frame(1.7, 1.2, 0.12, K.frameGold, cy, { d: 0.07, inner: K.goldD }));
      g.add(S(1.46, 0.96, burnTex(), 0, cy, 0.035));
      g.add(B(1.46, 0.96, 0.02, 0x3a3020, 0, cy, 0.02));
      g.add(B(0.14, 0.03, 0.015, K.frameGold, 0, cy - 0.66, 0.075));   // 작은 명판(글자 없음)
      g.add(tube([[-0.5, cy + 0.58, 0.02], [0, cy + 0.85, 0.01], [0.5, cy + 0.58, 0.02]], 0.003, 0x6a5a3a));   // 그림 끈
      return g;
    },
  });

  const portraitTex = () => tex('saito-portrait', 256, 330, (x, w, h) => {
    const g2 = x.createRadialGradient(w / 2, h * 0.4, 20, w / 2, h * 0.45, h * 0.7); g2.addColorStop(0, '#d9c8a6'); g2.addColorStop(1, '#8a7656'); x.fillStyle = g2; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2a221a'; x.beginPath(); x.moveTo(w * 0.08, h); x.bezierCurveTo(w * 0.15, h * 0.62, w * 0.85, h * 0.62, w * 0.92, h); x.fill();   // 紋服 어깨
    x.fillStyle = '#e8dcc4'; [[0.3, 0.8], [0.7, 0.8]].forEach(([a, b]) => { x.beginPath(); x.arc(w * a, h * b, 9, 0, 7); x.fill(); });   // 가문 문장 자리
    x.fillStyle = '#b9a07a'; x.beginPath(); x.ellipse(w / 2, h * 0.4, w * 0.2, h * 0.17, 0, 0, 7); x.fill();   // 얼굴(이목구비는 흐림)
    x.fillStyle = '#d8d2c4'; x.beginPath(); x.ellipse(w / 2, h * 0.55, w * 0.13, h * 0.1, 0, 0, 7); x.fill();   // 희끗한 긴 수염
    x.fillStyle = 'rgba(60,45,30,.5)'; x.fillRect(w * 0.42, h * 0.38, 12, 4); x.fillRect(w * 0.54, h * 0.38, 12, 4);
    speck(x, w, h, 300, '#3a2e22', 1.2, 112, 0.05, 0.15);
  });
  R('saito-portrait', {
    name: '검은 테 확대 초상사진(사이토 주하치)', room: '5 교수실(동벽 왼쪽)', kind: 'wall', size: [0.58, 0.87, 0.04],
    desc: '시계 왼쪽의 검은 테의 큰 확대 초상사진 — 이마가 벗어지고 희끗한 수염을 길게 늘인 60세쯤 노신사, 紋服, 온후한 미소 = 前주임교수 斎藤寿八(구간 2). 若林: 「やっとお眼に止まりましたね」, 이 사진이 화자의 과거와 가장 깊은 관계. 화형도와 나란히 건 것은 正木. 세피아 확대사진, 검은 칠 테 0.58×0.74m, 흰 대지, 중심 높이 2.25m(고증 추정).',
    build: () => {
      const g = grp(), cy = 2.25;
      g.add(frame(0.58, 0.74, 0.05, 0x1e1c1a, cy, { d: 0.04 }));
      g.add(B(0.48, 0.64, 0.01, 0xe6e0d0, 0, cy, 0.015));
      g.add(S(0.38, 0.49, portraitTex(), 0, cy + 0.02, 0.021));
      g.add(tube([[-0.18, cy + 0.36, 0.01], [0, cy + 0.5, 0.005], [0.18, cy + 0.36, 0.01]], 0.0025, 0x2a2420));
      return g;
    },
  });

  const calTex = (day) => tex('himekuri-' + day, 220, 300, (x, w, h) => {
    paperBG(x, w, h, '#f1eee4', 113, { age: 0.08 });
    const red = false, ink = '#161414';
    x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 15px ${FM}`; x.fillText('다이쇼 15년', w / 2, 20);
    x.font = `bold 13px ${FS}`; x.fillText('OCTOBER', w / 2, 42);
    x.font = `bold 120px ${FS}`; x.fillStyle = red ? '#a82a22' : ink; x.fillText(day === 20 ? '20' : '19', w / 2, 128);
    x.fillStyle = ink; x.font = `bold 22px ${FM}`; vtext(x, '시월', 22, 76, 22); vtext(x, day === 20 ? '이십일' : '십구일', w - 22, 76, 20);
    x.font = `bold 20px ${FM}`; x.fillText(day === 20 ? '수요일' : '화요일', w / 2, 214);
    x.font = `11px ${FM}`; x.fillText('음력 9월', w / 2, 246); x.fillText('해 뜸 6시 10분　해 짐 5시 20분', w / 2, 270);
  });
  R('saito-calendar', {
    name: '‘다이쇼 15년 10월 19일’에서 멈춘 일력', room: '5 교수실(斎藤 초상 아래)', kind: 'wall', size: [0.24, 0.36, 0.03],
    desc: '斎藤 사진 아래의 카렌다가 「大正十五年の十月十九日」, 「ＯＣＴＯＢＥＲ……１９」에서 멈췄다 — 斎藤의 1주기. 若林는 「今日は大正十五年の十一月二十日」(正木가 거기까지 뜯고 다음 날 투신), 正木는 어제는 바빠서 한 장 안 뜯었을 뿐, 오늘은 10월 20일(구간 3·10). 날짜 수수께끼의 핵심. 일력(日めくり): 판지 대지와 남은 74장 묶음, 요일 火曜日(1926.10.19 실제 요일), 음력·일출 표기(고증 추정). 중심 높이 1.6m. 상태: o.day = 20 이면 한 장 뜯은 모습(「二十日」·水曜日).',
    build: (o = {}) => {
      const g = grp(), cy = 1.6, day = o.day === 20 ? 20 : 19;
      g.add(B(0.24, 0.36, 0.006, 0x8a2a22, 0, cy, 0.003));
      g.add(B(0.2, 0.05, 0.004, 0xd8c99a, 0, cy + 0.15, 0.008, { ink: false }));
      g.add(B(0.2, 0.26, 0.012, 0xe8e4d8, 0, cy - 0.03, 0.012));
      g.add(S(0.198, 0.27, calTex(day), 0, cy - 0.03, 0.0185));
      g.add(B(0.2, 0.01, 0.016, K.brassD, 0, cy + 0.1, 0.014));   // 묶음 쇠
      g.add(C(0.004, 0.004, 0.01, K.iron, 0, cy + 0.17, 0.008, { rx: PI / 2, seg: 6, t: 0.001 }));
      return g;
    },
  });

  // 진열장 — 유리장(위)과 서랍장(아래). o.inner 면 뿌연 표본병과 덮개 천, 기본은 환자 작품 진열
  R('specimen-showcase', {
    name: '유리 진열장', room: '5 교수실(서쪽 절반)', kind: 'floor', size: [1.88, 1.98, 0.69],
    desc: '서쪽 절반 판자 바닥의 유리 진열장의 행렬(구간 2). 남창 쪽 진열장엔 퇴원을 청하는 환자들의 작품이 설명 쪽지와 함께 놓였고, 그 맨 끝 유리 깨진 구석에 원고 『ドグラ・マグラ』 5권이 따로 있다. 안쪽 진열장엔 포르말린 표본병과 여러 집안의 물건들. 니스 칠 참나무 유리장 1.82×1.98×0.62m, 유리 선반 셋, 아래 판문 장(고증 추정). 상태: o.inner 면 안쪽 진열장 — **내용물이 보이지 않게 뿌옇게 흐린 표본병과 덮개 천, 번호표만**(배려), o.broken 이면 앞 오른쪽 위 유리가 깨진 구석, o.empty 면 빈 장.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 1.98, D = 0.62, base = 0.7, om = woodMat('case-oak', '#6a4f30', 114);
      g.add(TB(W, base, D, om, 0, base / 2, 0));
      [-1, 1].forEach((s) => { g.add(B(W / 2 - 0.06, base - 0.16, 0.012, K.oakD, s * W / 4, base / 2, D / 2 + 0.006)); g.add(C(0.012, 0.012, 0.03, K.brass, s * 0.06, base / 2 + 0.1, D / 2 + 0.02, { rx: PI / 2, seg: 10 })); });
      g.add(B(W + 0.04, 0.04, D + 0.04, K.oakD, 0, base + 0.02, 0));
      const gh = H - base - 0.12, gy = base + 0.04;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.04, gh, 0.04, K.oakD, sx * (W / 2 - 0.02), gy + gh / 2, sz * (D / 2 - 0.02))));
      g.add(B(W + 0.06, 0.08, D + 0.06, K.oakD, 0, gy + gh + 0.04, 0));
      g.add(B(W, 0.004, D, 0x5a4a36, 0, gy + gh, 0, { ink: false }));
      const glassM = gmat(0xcfdde2, 0.16);
      g.add(B(W - 0.08, gh, 0.004, 0xffffff, 0, gy + gh / 2, -D / 2 + 0.02, { mat: glassM, ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.004, gh, D - 0.08, 0xffffff, s * (W / 2 - 0.02), gy + gh / 2, 0, { mat: glassM, ink: false })));
      if (o.broken) {
        g.add(B(W * 0.62, gh, 0.004, 0xffffff, -W * 0.19 + 0.0, gy + gh / 2, D / 2 - 0.02, { mat: glassM, ink: false }));
        g.add(B(W * 0.3, gh * 0.55, 0.004, 0xffffff, W * 0.33, gy + gh * 0.275, D / 2 - 0.02, { mat: glassM, ink: false }));
        g.add(ext(shape([[0, 0], [0.12, 0], [0.05, 0.16], [0.09, 0.22], [0, 0.3]]), 0.004, 0xcfdde2, W * 0.18, gy + gh * 0.55, D / 2 - 0.022, { mat: glassM, ink: false }));
        g.add(ext(shape([[0, 0], [0.2, 0], [0.16, 0.06], [0.08, 0.04]]), 0.004, 0xcfdde2, W * 0.28, gy + gh * 0.55, D / 2 - 0.022, { mat: glassM, ink: false }));
      } else g.add(B(W - 0.08, gh, 0.004, 0xffffff, 0, gy + gh / 2, D / 2 - 0.02, { mat: glassM, ink: false }));
      g.add(B(0.03, gh, 0.03, K.oakD, 0, gy + gh / 2, D / 2 - 0.02));
      const shelves = [gy + 0.02, gy + 0.42, gy + 0.8];
      shelves.slice(1).forEach((y) => g.add(B(W - 0.1, 0.008, D - 0.1, 0xffffff, 0, y, 0, { mat: gmat(0xd8e4e4, 0.4), ink: false })));
      if (o.empty) return g;
      const r = rng(o.inner ? 115 : 116);
      if (o.inner) {
        shelves.forEach((y, si) => {
          for (let k = 0; k < 4; k++) {
            const x0 = -0.62 + k * 0.42, hh = 0.22 + (k % 2) * 0.06;
            if ((si + k) % 4 === 3) { g.add(lump(0.26, 0.16, 0.22, 0xdcd8cc, x0, y + 0.08, 0, 117 + si * 4 + k, { amp: 0.25 })); continue; }   // 덮개 천
            g.add(lathe([[0, 0], [0.075, 0], [0.08, 0.02], [0.08, hh - 0.03], [0.06, hh], [0.06, hh + 0.02]], 0xffffff, x0, y + 0.004, 0, { mat: gmat(0xd8e0d8, 0.35) }));
            g.add(C(0.072, 0.072, hh - 0.05, 0xb7a878, x0, y + 0.03 + (hh - 0.05) / 2, 0, { seg: 16, mat: gmat(0xb7a878, 0.82), ink: false }));   // 뿌연 포르말린(속이 보이지 않음)
            g.add(C(0.065, 0.065, 0.025, 0x3a3430, x0, y + hh + 0.02, 0, { seg: 16 }));
            g.add(B(0.06, 0.035, 0.002, 0xf0ece0, x0, y + 0.06, 0.081, { ink: false }));   // 번호표
          }
        });
      } else {
        shelves.forEach((y, si) => {
          for (let k = 0; k < 4; k++) {
            const x0 = -0.66 + k * 0.42 + (r() - 0.5) * 0.05, v = (si * 4 + k) % 5;
            if (v === 0) g.add(B(0.14, 0.2, 0.02, 0xe8e2d0, x0, y + 0.1, -0.1, { rx: -0.2 }));   // 세운 글씨 판
            else if (v === 1) g.add(C(0.02, 0.02, 0.26, 0xd8c8a0, x0, y + 0.024, 0.02, { rz: PI / 2, seg: 10 }));   // 말아 둔 족자
            else if (v === 2) { [0, 1, 2].forEach((n) => g.add(B(0.15, 0.012, 0.2, [0x6a6a5a, 0x5a4a3a, 0x7a6a5a][n], x0, y + 0.006 + n * 0.012, 0))); }   // 노트
            else if (v === 3) g.add(lump(0.1, 0.12, 0.08, 0xb8a888, x0, y + 0.064, 0, 120 + si * 4 + k, { amp: 0.3 }));   // 조화·편물
            else g.add(lump(0.12, 0.05, 0.1, 0x9a7a8a, x0, y + 0.03, 0, 130 + si * 4 + k, { amp: 0.35 }));   // 자수 꾸러미
            g.add(B(0.06, 0.002, 0.035, 0xf4f0e4, x0, y + 0.006, 0.17, { ink: false }));   // 설명 쪽지
          }
        });
      }
      return g;
    },
  });

  const genkoTex = (kind, vol) => tex('genko-' + kind + vol, 512, 362, (x, w, h) => {
    paperBG(x, w, h, '#efe9da', 140 + vol, { age: 0.18 });
    x.strokeStyle = 'rgba(170,80,60,.55)'; x.lineWidth = 1;   // 400자 원고지(20×20) 붉은 칸
    const cx0 = 26, cy0 = 24, cw = (w - 52) / 20, ch = (h - 48) / 20;
    for (let i = 0; i <= 20; i++) { x.beginPath(); x.moveTo(cx0 + i * cw, cy0); x.lineTo(cx0 + i * cw, cy0 + 20 * ch); x.stroke(); }
    x.beginPath(); x.moveTo(cx0, cy0); x.lineTo(cx0 + 20 * cw, cy0); x.moveTo(cx0, cy0 + 20 * ch); x.lineTo(cx0 + 20 * cw, cy0 + 20 * ch); x.stroke();
    x.strokeStyle = 'rgba(170,80,60,.7)'; x.lineWidth = 2; x.strokeRect(w / 2 - 6, cy0 + ch * 8, 12, ch * 4);   // 가운데 접는 칸
    if (kind === 'num') {
      x.fillStyle = 'rgba(190,30,30,.9)'; x.font = `bold 260px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ'][vol], w / 2, h / 2 + 10);
    } else if (kind === 'kanto') {
      x.fillStyle = 'rgba(180,30,30,.92)'; x.font = `bold 26px ${FM}`;
      htext(x, '권두가', 70, 70, 26, { jit: 0.05 });
      ['태아여', '태아여', '어째서 뛰노는가', '어미의 마음을 알고서', '두려워하는가'].forEach((s, i) => htext(x, s, 120, 120 + i * 40, 26, { jit: 0.06, seed: 150 + i }));
    } else if (kind === 'title') {
      x.fillStyle = '#141414'; x.font = `bold 34px ${FG}`; vtext(x, '『도구라 마구라』', w / 2, 42, 34, { gap: 1.0 });
    } else if (kind === 'last') {
      x.fillStyle = '#1a1a1e'; x.font = `20px ${FM}`;
      for (let c = 0; c < 14; c++) scribble(x, w - cx0 - cw * (c + 0.5), cy0 + 8, cy0 + 20 * ch - 8, 13, 160 + c, 'rgba(25,25,35,.55)');
      vtext(x, '…………부우우――웅――우우웅………………', w - cx0 - cw * 15.5, cy0 + 10, 15, { gap: 1.0 });
    }
    if (kind !== 'num') { x.fillStyle = 'rgba(120,100,70,.25)'; for (let i = 0; i < 6; i++) x.fillRect(w - 6 - i * 2, 0, 1, h); }
  });
  R('manuscript-dogura-magura', {
    name: '원고 묶음 『도구라 마구라』 5권', room: '5 교수실(남창 쪽 진열장 끝, 깨진 유리 구석)', kind: 'hand', size: [0.39, 0.15, 0.29],
    desc: '진열장 맨 끝 유리 깨진 구석에 따로 놓인 원고지 묶음 높이 5치, 5권(구간 2). 각 권 첫 장에 빨간 잉크로 한 쪽 크기의 번호 Ⅰ~Ⅴ, 많이 읽혀 위쪽 몇 장이 해졌다. 첫 장에 빨간 잉크 가로쓰기 「巻頭歌」, 다음 장에 검은 잉크 고딕체 『ドグラ・マグラ』, 작자명 없음. 첫 줄과 끝 줄이 모두 「ブウウ――ンンン……ンンンン……」. 正木 사후 부속병실의 젊은 대학생 환자가 1주일 만에 썼다는 원고 — 지금 플레이어가 겪는 이야기 자체(메타 고리). 400자 B4 원고지(36.4×25.7cm) 다섯 묶음, 끈 철, 권마다 두께 3cm(고증 추정). 상태: o.open 이면 맨 위 권을 펼쳐 권두가와 제목 장, o.open = "last" 면 끝 장(마지막 줄), o.order 로 쌓인 권 순서 배열(예: [2,0,4,1,3] — 순서 퍼즐).',
    build: (o = {}) => {
      const g = grp(), W = 0.364, Dd = 0.257, th = 0.029, order = Array.isArray(o.order) ? o.order : [4, 3, 2, 1, 0];
      order.forEach((v, i) => {
        const y = i * (th + 0.001), rot = (i % 2 ? 1 : -1) * 0.02 * (i + 1);
        g.add(B(W, th, Dd, 0xe6e0cf, 0, y + th / 2, 0, { ry: rot, mat: tmat('genko-edge', 64, 64, (x, w, h) => { x.fillStyle = '#e6e0cf'; x.fillRect(0, 0, w, h); for (let k = 0; k < h; k += 2) { x.fillStyle = k % 4 ? 'rgba(120,100,70,.2)' : 'rgba(255,255,255,.2)'; x.fillRect(0, k, w, 1); } }) }));
        if (i === order.length - 1 && o.open) return;
        g.add(flat(W - 0.002, Dd - 0.002, genkoTex('num', v), 0, y + th + 0.0006, 0, { rz: rot }));
        [-0.1, 0.1].forEach((zz) => g.add(B(0.006, th + 0.003, 0.004, 0x8a7a5a, -W / 2 + 0.012, y + th / 2, zz, { ry: rot, ink: false })));   // 끈 철
      });
      if (o.open) {
        const y = (order.length - 1) * (th + 0.001) + th + 0.001;
        if (o.open === 'last') g.add(flat(W, Dd, genkoTex('last', 0), 0, y + 0.0008, 0));
        else { g.add(flat(W, Dd, genkoTex('title', 0), 0, y + 0.0008, 0)); g.add(flat(W, Dd, genkoTex('kanto', 0), W + 0.005, y - 0.004, 0)); }
      }
      return at(g, 0, 0.16, 0);
    },
  });

  const sundialTex = () => tex('paper-sundial', 128, 128, (x, w, h) => {
    const c = w / 2; x.fillStyle = '#ece4cc'; x.beginPath(); x.arc(c, c, c - 2, 0, 7); x.fill(); speck(x, w, h, 50, '#8a7a5a', 1, 161, 0.08, 0.2);
    x.strokeStyle = '#2a241c'; x.lineWidth = 1.4; for (let i = 0; i < 13; i++) { const a = PI + i / 12 * PI; x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(a) * (c - 8), c + Math.sin(a) * (c - 8)); x.stroke(); }
    x.fillStyle = '#2a241c'; x.font = `10px ${FM}`; x.textAlign = 'center'; ['6', '7', '8', '9', '10', '11', '12', '1', '2', '3', '4', '5', '6'].forEach((s, i) => { const a = PI + i / 12 * PI; x.fillText(s, c + Math.cos(a) * (c - 16), c + Math.sin(a) * (c - 16) + 3); });
  });
  R('paper-sundial', {
    name: '종이로 만든 회중 해시계', room: '5 교수실(남창 쪽 진열장)', kind: 'hand', size: [0.12, 0.01, 0.08],
    desc: '남창 쪽 진열장의 퇴원 청원 작품 가운데 종이로 만든 회중 해시계 — 늙은 이발사의 작품(구간 2). 시계의 시간과 해의 시간이 어긋나는 이 방의 주제와 겹친다. 두꺼운 종이를 풀로 겹쳐 만든 지름 7.5cm 접이 해시계, 실 그림자침, 먹 글씨 시각 눈금, 작은 설명 쪽지(고증 추정). 상태: o.open 이면 덮개를 세워 실침이 선다.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.037, 0.037, 0.008, 0xd8ccae, 0, 0.004, 0, { seg: 24 }));
      g.add(M(new THREE.CircleGeometry(0.034, 24), 0xffffff, 0, 0.0085, 0, { mat: T.mat(0xffffff, { map: sundialTex() }), rx: -PI / 2, ink: false }));
      const lid = piv(g, 0, 0.008, -0.036, { rx: o.open ? -PI / 2 : 0 });
      lid.add(C(0.037, 0.037, 0.004, 0xc8b894, 0, 0.002, 0.036, { seg: 24 }));
      if (o.open) g.add(C(0.0006, 0.0006, 0.045, 0x2a2420, 0, 0.022, -0.012, { rx: 0.9, seg: 4, ink: false }));
      else g.add(C(0.0006, 0.0006, 0.07, 0x2a2420, 0, 0.011, 0, { rx: PI / 2, seg: 4, ink: false }));
      g.add(B(0.05, 0.001, 0.03, 0xf4f0e4, 0.06, 0.0005, 0.03, { ink: false }));
      return centerXZ(g);
    },
  });

  const madonnaTex = () => tex('brick-madonna', 128, 256, (x, w, h) => {
    x.fillStyle = '#8e4a36'; x.fillRect(0, 0, w, h); speck(x, w, h, 260, '#5a2a1e', 1.6, 171, 0.1, 0.35); speck(x, w, h, 120, '#c08060', 1.2, 172, 0.1, 0.3);
    x.strokeStyle = 'rgba(50,22,14,.9)'; x.lineWidth = 3;   // 대나무로 새긴 선: 베일 쓴 성모와 아기(단순한 선)
    x.beginPath(); x.arc(w / 2, h * 0.24, 20, 0, 7); x.stroke();
    x.beginPath(); x.moveTo(w / 2 - 26, h * 0.2); x.quadraticCurveTo(w / 2 - 40, h * 0.6, w / 2 - 34, h * 0.92); x.moveTo(w / 2 + 26, h * 0.2); x.quadraticCurveTo(w / 2 + 40, h * 0.6, w / 2 + 34, h * 0.92); x.stroke();
    x.beginPath(); x.arc(w / 2 - 6, h * 0.48, 12, 0, 7); x.stroke();
    x.beginPath(); x.arc(w / 2, h * 0.24, 30, PI * 1.1, PI * 1.9); x.stroke();
  });
  R('brick-madonna', {
    name: '대나무 조각으로 새긴 붉은 벽돌 성모상', room: '5 교수실(남창 쪽 진열장)', kind: 'hand', size: [0.1, 0.21, 0.06],
    desc: '「竹片で赤煉瓦に彫刻した聖母像（天主教を信ずる小学校長製作）」(구간 2). 해방치료장에서 벽돌·기와 조각에 성상을 새기던 나가사키 소학교장의 작품과 같은 것(구간 6). 표준 붉은 벽돌(210×100×60mm)을 세워 긁어 새긴 얕은 선각, 설명 쪽지(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.1, 0.21, 0.06, K.brick, 0, 0.105, 0));
      g.add(S(0.096, 0.205, madonnaTex(), 0, 0.105, 0.0305));
      return g;
    },
  });

  const chikuriTex = () => tex('chikurikan', 160, 520, (x, w, h) => {
    paperBG(x, w, h, '#ece4cc', 181, { age: 0.25 });
    x.fillStyle = '#141210'; x.font = `bold 40px ${FM}`;
    const lines = ['독좌유황리', '탄금부장소', '심림인부지', '명월래상조'];
    lines.forEach((s, i) => vtext(x, s, w - 30 - i * 34, 54, 40, { gap: 1.02 }));   // 예서 흉내(굵은 명조)
    x.fillStyle = '#a82a22'; x.fillRect(22, h - 90, 18, 18); x.fillRect(22, h - 66, 18, 18);   // 낙관
  });
  R('chikurikan-scroll', {
    name: '당시선 ‘죽리관’ 예서 족자', room: '5 교수실(남창 쪽 진열장 옆 벽)', kind: 'wall', size: [0.46, 1.46, 0.03],
    desc: '퇴원 청원 작품 가운데 唐詩選 「竹里館」(王維)을 예서로 쓴 족자 — 글을 배운 적 없는 농부가 증조부인 한방의의 기억을 「격세」로 되살려 썼다는 것(구간 2). 正木의 심리유전 학설의 진열 예. 王維의 오언절구 원문, 표구 비단, 축, 중심 높이 1.6m(크기 고증 추정).',
    build: () => {
      const g = grp(), cy = 1.6;
      g.add(B(0.4, 1.36, 0.004, 0x8a7a5a, 0, cy, 0.006));   // 표구 비단
      g.add(S(0.3, 1.0, chikuriTex(), 0, cy - 0.02, 0.0085));
      g.add(C(0.012, 0.012, 0.44, K.darkW, 0, cy + 0.69, 0.014, { rz: PI / 2, seg: 10 }));
      g.add(C(0.016, 0.016, 0.46, K.darkW, 0, cy - 0.7, 0.016, { rz: PI / 2, seg: 10 }));
      g.add(tube([[-0.15, cy + 0.69, 0.016], [0, cy + 0.74, 0.008], [0.15, cy + 0.69, 0.016]], 0.002, 0x6a5a3a));
      return g;
    },
  });

  R('song-notebooks', {
    name: '유행가 한 구절만 되풀이한 노트 수십 권', room: '5 교수실(남창 쪽 진열장)', kind: 'hand', size: [0.16, 0.09, 0.21],
    desc: '실직한 활동사진 배우가 유행가의 한 구절만 수십 권에 되풀이해 적은 노트(구간 2). 펼친 쪽은 같은 줄이 끝없이 이어지는 연필 글씨(가사 원문은 넣지 않고 같은 모양의 줄만). 다이쇼 시대 갱지 공책(15×20cm) 열 권 남짓 묶음, 설명 쪽지(고증 추정). 상태: o.open 이면 맨 위 권이 펼쳐진다.',
    build: (o = {}) => {
      const g = grp(), cols = [0x6a6a5a, 0x5a4a3a, 0x7a6a5a, 0x4a5060, 0x6a5040];
      for (let i = 0; i < 11; i++) g.add(B(0.15, 0.008, 0.2, cols[i % 5], (i % 3 - 1) * 0.004, 0.004 + i * 0.0085, (i % 2) * 0.004, { ry: (i % 4 - 1.5) * 0.02 }));
      if (o.open) g.add(flat(0.3, 0.2, tex('song-note', 256, 170, (x, w, h) => { paperBG(x, w, h, '#e6e0cc', 191, { age: 0.12 }); x.strokeStyle = 'rgba(90,110,150,.4)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(6, 14 + i * 11); x.lineTo(w - 6, 14 + i * 11); x.stroke(); } for (let i = 0; i < 13; i++) { const r = rng(192); hscribble(x, 10, w / 2 - 10, 19 + i * 11, 6, 193, 'rgba(50,50,60,.6)'); hscribble(x, w / 2 + 10, w - 10, 19 + i * 11, 6, 193, 'rgba(50,50,60,.6)'); } }), 0, 0.1, 0));
      return g;
    },
  });

  const chartTex = () => tex('analysis-charts', 512, 340, (x, w, h) => {
    paperBG(x, w, h, '#ece6d6', 201, { age: 0.15 });
    x.strokeStyle = '#2a2a2a'; x.lineWidth = 1.2;
    x.strokeRect(20, 20, 220, 140); for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(20, 20 + i * 17.5); x.lineTo(240, 20 + i * 17.5); x.stroke(); } [70, 120, 170].forEach((c) => { x.beginPath(); x.moveTo(c, 20); x.lineTo(c, 160); x.stroke(); });
    x.strokeRect(270, 20, 220, 140); x.beginPath(); x.moveTo(280, 140); [[300, 110], [330, 120], [360, 70], [390, 90], [420, 50], [450, 80], [480, 60]].forEach(([a, b]) => x.lineTo(a, b)); x.stroke();
    x.strokeStyle = '#8a2a22'; x.beginPath(); x.moveTo(280, 150); [[300, 140], [330, 130], [360, 140], [390, 120], [420, 128], [450, 110], [480, 118]].forEach(([a, b]) => x.lineTo(a, b)); x.stroke();
    for (let i = 0; i < 4; i++) { x.fillStyle = '#9a968a'; x.fillRect(24 + i * 120, 190, 100, 120); x.strokeStyle = '#2a2a2a'; x.strokeRect(24 + i * 120, 190, 100, 120); x.fillStyle = '#d8d2c0'; [[0, 0], [92, 0], [0, 112], [92, 112]].forEach(([a, b]) => x.fillRect(24 + i * 120 + a, 190 + b, 8, 8)); }   // 사진 자리(비움)
    x.fillStyle = '#222'; x.font = `12px ${FM}`; hscribble(x, 24, 236, 176, 7, 202); hscribble(x, 272, 488, 176, 7, 203);
  });
  R('analysis-charts', {
    name: '분석표와 비교 사진 대지', room: '5 교수실(서벽·진열장 옆구리)', kind: 'wall', size: [1.2, 0.8, 0.02],
    desc: '벽과 진열장 옆구리에 붙은 발병 전후 표정 비교 사진, 음식·배설물 분석표, 환각 그림, 발작 사진(구간 2). 이 소품은 **표와 그래프만** 그리고, 사진 자리는 빈 회색 칸으로 둔다(환자 얼굴을 만들지 않는다 — 배려). 판지 대지 1.2×0.8m, 압정, 중심 높이 1.5m(고증 추정).',
    build: () => {
      const g = grp(), cy = 1.5;
      g.add(B(1.2, 0.8, 0.008, 0xb8ac90, 0, cy, 0.004));
      g.add(S(1.16, 0.76, chartTex(), 0, cy, 0.0085));
      [[-0.56, 0.36], [0.56, 0.36], [-0.56, -0.36], [0.56, -0.36]].forEach(([a, b]) => g.add(C(0.008, 0.008, 0.006, K.brass, a, cy + b, 0.011, { rx: PI / 2, seg: 8, t: 0.001 })));
      return g;
    },
  });

  R('daruma-ashtray', {
    name: '빨간 다루마 도자기 재떨이', room: '5 교수실(대탁자 위)', kind: 'hand', size: [0.17, 0.23, 0.17],
    desc: '서류 앞의 도자기 빨간 다루마 재떨이 — 서류에 등을 돌리고 털 많은 팔을 머리 위로 깍지 낀 채 큰 입을 벌려 「永遠の欠伸」, 금·흑 눈(구간 2). 正木는 다 피운 엽궐련을 그 입에 처넣는다(구간 11). 밤엔 엽궐련 재 한 점 없음 — 환각·반복의 증거(구간 14). 붉은 유약 도기 다루마(높이 20cm)와 받침 접시(고증 추정). 상태: o.butt 면 입에 엽궐련 꽁초와 재(낮), 기본은 깨끗함(밤).',
    build: (o = {}) => {
      const g = grp(), red = K.daruma;
      g.add(lathe([[0, 0], [0.08, 0.003], [0.085, 0.015], [0.078, 0.02]], 0xe8e0cc, 0, 0, 0));   // 받침 접시
      g.add(lump(0.13, 0.12, 0.11, red, 0, 0.08, 0, 211, { amp: 0.08, detail: 1 }));   // 몸
      g.add(BL(0.052, red, 0, 0.16, 0.005));   // 머리
      g.add(B(0.07, 0.06, 0.01, 0xe8d6b8, 0, 0.16, 0.05, { ink: false }));   // 얼굴
      [-1, 1].forEach((s) => { g.add(BL(0.011, 0xc9a64a, s * 0.016, 0.172, 0.055, { ink: false })); g.add(BL(0.006, 0x111111, s * 0.016, 0.172, 0.064, { ink: false })); });
      g.add(C(0.016, 0.016, 0.02, 0x2a0e0c, 0, 0.145, 0.052, { rx: PI / 2, seg: 12, ink: false }));   // 하품하는 큰 입
      [-1, 1].forEach((s) => g.add(tube([[s * 0.05, 0.12, 0.0], [s * 0.065, 0.18, -0.01], [s * 0.03, 0.22, -0.02], [0, 0.205, -0.02]], 0.012, red)));   // 머리 위 깍지 낀 팔
      g.add(B(0.02, 0.012, 0.004, 0x1a1210, 0, 0.13, -0.05, { ink: false }));
      if (o.butt) { g.add(C(0.008, 0.008, 0.05, 0x5a3a22, 0, 0.145, 0.07, { rx: PI / 2 - 0.3, seg: 8 })); g.add(lump(0.04, 0.008, 0.03, 0x9a958c, 0.03, 0.02, 0.04, 212, { amp: 0.4 })); }
      return g;
    },
  });

  const canvasBoardMat = () => tmat('canvas-board', 128, 128, (x, w, h) => { x.fillStyle = '#9a8a6a'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 3) { x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(i, 0, 1, h); x.fillRect(0, i, w, 1); } x.fillStyle = 'rgba(160,156,146,.35)'; x.fillRect(0, 0, w, h); });
  R('posthumous-files', {
    name: '캔버스 장정 판지에 끼운 유고 서류철', room: '5 교수실(대탁자 위)', kind: 'hand', size: [0.34, 0.11, 0.44],
    desc: '대탁자 가운데의 캔버스 장정 판지에 끼운 서류철 몇 권, 무겁고 표지는 무제, 회색 먼지(구간 2·3). 正木가 자살 직전 연구 진행 순으로 겹쳐 두었다 — ① 빨간 표지 「キチガイ地獄外道祭文」 ② 羅紗紙 대지의 신문 스크랩 두 편 ③ 日本罫紙·모필 「胎児の夢」 ④ 西洋大判罫紙의 유언서. 밤엔 이것만 X자로 비뚤게 겹쳐 최근 누가 만진 듯(구간 14). 캔버스 싼 판지 표지 34×44cm, 무명 끈(고증 추정). 상태: o.skew 면 X자로 비뚤게 겹친다(밤), o.dust = false 면 먼지 없음.',
    build: (o = {}) => {
      const g = grp(), W = 0.32, D = 0.42, cm = canvasBoardMat();
      [0.03, 0.022, 0.035, 0.02].forEach((t, i) => {
        const y = 0.003 + [0, 0.036, 0.062, 0.1][i], rot = o.skew ? (i % 2 ? 0.35 : -0.35) : (i - 1.5) * 0.015;
        g.add(TB(W, 0.004, D, cm, 0, y, 0, { ry: rot }));
        g.add(B(W - 0.01, t - 0.008, D - 0.012, [0xd8ccaa, 0xc9bfa6, 0xe0d6bc, 0xd6cfbc][i], 0, y + t / 2, 0, { ry: rot }));
        g.add(TB(W, 0.004, D, cm, 0, y + t, 0, { ry: rot }));
      });
      [-0.1, 0.1].forEach((zz) => g.add(B(W + 0.004, 0.003, 0.012, 0xe8e2d0, 0, 0.11, zz, { ink: false })));
      if (o.dust !== false && !o.skew) g.add(B(W - 0.02, 0.001, D - 0.02, 0xffffff, 0, 0.1235, 0, { mat: gmat(0xb0aca2, 0.5), ink: false }));
      return g;
    },
  });

  const saimonCover = () => tex('saimon-cover', 256, 380, (x, w, h) => {
    paperBG(x, w, h, '#a83a2e', 221, { age: 0.3, speck: '#5a1a14' });
    x.fillStyle = '#141010'; x.font = `bold 34px ${FM}`; vtext(x, '광인 지옥 외도 제문', w * 0.55, 34, 30, { gap: 1.02 });
    x.font = `15px ${FM}`; vtext(x, '일명 광인의 암흑시대', w * 0.82, 60, 15, { gap: 1.05 });
    x.font = `12px ${FM}`; ['오스트리아 이학박사', '독일 철학박사', '프랑스 문학박사'].forEach((s, i) => vtext(x, s, w * 0.3 - i * 16, 150, 12, { gap: 1.05 }));
    x.font = `bold 15px ${FM}`; vtext(x, '멘쿠로 만지　지음', w * 0.3 - 52, 150, 15, { gap: 1.05 });
  });
  const saimonPage = () => tex('saimon-page', 384, 280, (x, w, h) => {
    paperBG(x, w, h, '#e8e0c8', 222, { age: 0.2 });
    x.fillStyle = '#1a1614'; x.font = `14px ${FM}`;
    for (let c = 0; c < 20; c++) { const cx = w - 16 - c * 18; if (c === 3 || c === 12) { vtext(x, '▼아――아', cx, 20, 14); continue; } if (c === 9 || c === 18) { vtext(x, '스카라카 차카포코', cx, 20, 13); continue; } scribble(x, cx, 20, h - 24, 11, 223 + c, 'rgba(25,22,20,.7)'); }
    x.fillText('', 0, 0);
  });
  R('gedo-saimon', {
    name: '빨간 표지 소책자 ‘광인 지옥 외도 제문’', room: '5 교수실(유고 서류철 ①)', kind: 'hand', size: [0.13, 0.006, 0.19],
    desc: '서류철 첫째, 빨간 표지 팸플릿 — 부제 「一名、狂人の暗黒時代」, 작가 「墺国理学博士 / 独国哲学博士 / 仏国文学博士　面黒楼万児　作歌」(구간 3). 각 연이 「▼あ――ア」로 시작해 목어 소리 「スカラカ、チャカポコ」로 끝나는 7·7조 阿呆陀羅経 10절 — 정신병원의 가혹함을 고발하고 「解放治療」를 구상한다. 끝에 엽서 한 장이 끼워져 있다(`saimon-postcard`). 활판 인쇄 四六판 소책자(12.7×18.8cm, 30쪽 남짓), 바랜 붉은 표지(고증 추정). 상태: o.open 이면 펼친 본문(읽을 수 있는 건 「▼あ――ア」와 「スカラカ、チャカポコ」뿐인 활판 줄), o.card 면 엽서가 비죽 나온다.',
    build: (o = {}) => {
      const g = grp();
      if (o.open) {
        g.add(B(0.26, 0.004, 0.19, 0xe0d8c0, 0, 0.002, 0));
        g.add(flat(0.26, 0.19, saimonPage(), 0, 0.0045, 0));
        return g;
      }
      g.add(B(0.127, 0.005, 0.188, 0xe8e0c8, 0, 0.0025, 0));
      g.add(flat(0.128, 0.189, saimonCover(), 0, 0.0055, 0));
      if (o.card) g.add(B(0.09, 0.002, 0.14, 0xe8e2cc, 0.03, 0.003, -0.04, { ry: 0.12 }));
      return g;
    },
  });

  const postcardFront = () => tex('saimon-postcard', 200, 312, (x, w, h) => {
    paperBG(x, w, h, '#ebe4ce', 231, { age: 0.14 });
    x.fillStyle = '#1a1614'; x.font = `bold 15px ${FM}`; x.textAlign = 'center'; x.fillText('우편엽서', w / 2, 20);
    x.font = `15px ${FM}`; vtext(x, '규슈 제국대학 의학부 정신병학 교수', w - 34, 46, 14, { gap: 1.02 });
    x.font = `15px ${FM}`; vtext(x, '사이토 주하치 씨 방 경유', w - 70, 66, 15, { gap: 1.05 });
    x.font = `bold 22px ${FM}`; vtext(x, '멘쿠로 만지 앞', w / 2 - 28, 76, 22, { gap: 1.12 });
    x.strokeStyle = '#3a3430'; x.lineWidth = 1.5;   // 우표 붙일 칸(물결선 테)
    x.beginPath(); const bx = 14, by = 40, bw = 44, bh = 54;
    for (let i = 0; i <= 22; i++) x.lineTo(bx + i * bw / 22, by + Math.sin(i * 1.4) * 2);
    for (let i = 0; i <= 26; i++) x.lineTo(bx + bw + Math.sin(i * 1.4) * 2, by + i * bh / 26);
    for (let i = 22; i >= 0; i--) x.lineTo(bx + i * bw / 22, by + bh + Math.sin(i * 1.4) * 2);
    for (let i = 26; i >= 0; i--) x.lineTo(bx + Math.sin(i * 1.4) * 2, by + i * bh / 26);
    x.stroke();
  });
  R('saimon-postcard', {
    name: '제문에 끼운 엽서(멘쿠로 만지 앞)', room: '5 교수실(유고 서류철 ①)', kind: 'hand', size: [0.09, 0.0006, 0.14],
    desc: '「外道祭文」 책자에 끼운 엽서 한 장 — 수신처 「九州帝国大学医学部精神病学教授 / 斎藤寿八氏自室気付 / 面黒楼万児宛」, 그 아래 우표 붙일 네모 칸(底本에선 물결선)(구간 4). 正木 = 面黒楼万児, 斎藤가 연락 창구였다는 물증(보조 증거). 활판 인쇄 엽서 9×14cm, 「郵便はがき」를 전전식으로 오른쪽부터 가로로 인쇄(고증 추정).',
    build: () => grp(B(0.09, 0.0006, 0.14, 0xebe4ce, 0, 0.0003, 0, { ink: false }), flat(0.09, 0.14, postcardFront(), 0, 0.00065, 0)),
  });

  const clipTex = () => tex('news-clips', 512, 380, (x, w, h) => {
    x.fillStyle = '#5a5a6a'; x.fillRect(0, 0, w, h); speck(x, w, h, 600, '#3a3a4a', 1, 241, 0.1, 0.3);   // 羅紗紙 대지(회청색)
    [[16, 16, 230, 348, '지구 표면은 광인의 일대 해방치료장', '규슈 제국대학 정신병과 교실　마사키 게이시 씨 담'], [262, 16, 234, 348, '뇌수는 생각하는 곳이 아니다', '절대 탐정소설　=마사키 박사의 학위 논문=　한 기자']].forEach(([x0, y0, cw, chh, t1, t2], k) => {
      x.fillStyle = '#ddd4ba'; x.fillRect(x0, y0, cw, chh); speck(x, cw, chh, 80, '#8a7a5a', 1, 242 + k, 0.05, 0.15);
      x.fillStyle = '#121212'; x.font = `bold 22px ${FM}`; vtext(x, t1, x0 + cw - 20, y0 + 22, 18, { gap: 1.0 });
      x.font = `11px ${FM}`; vtext(x, t2, x0 + cw - 44, y0 + 24, 10, { gap: 1.02 });
      for (let c = 0; c < 15; c++) scribble(x, x0 + cw - 62 - c * 11.5, y0 + 18, y0 + chh - 14, 7, 244 + c + k * 20, 'rgba(20,20,20,.55)');
    });
  });
  R('newspaper-scraps', {
    name: '두꺼운 색지 대지에 붙인 신문 스크랩 두 편', room: '5 교수실(유고 서류철 ②)', kind: 'hand', size: [0.36, 0.003, 0.27],
    desc: '서류철 둘째, 羅紗紙 대지에 붙인 신문 스크랩 — 「地球表面は狂人の一大解放治療場」(九州帝国大学精神病科教室 正木敬之氏談)과 「絶対探偵小説 脳髄は物を考える処に非ず ＝正木博士の学位論文内容＝ 一記者」(구간 3~5). 뒤쪽 기사는 「スグこの向うの七号室に居る」 アンポンタン・ポカン 이야기와 脳髄局 가입규약 3조를 담는다 — 화자 = 7호실이라는 핵심 단서. 회청색 羅紗紙 대지 36×27cm, 세로짜기 기사 두 장(고증 추정).',
    build: () => grp(B(0.36, 0.002, 0.27, 0x5a5a6a, 0, 0.001, 0, { ink: false }), flat(0.36, 0.27, clipTex(), 0, 0.0025, 0)),
  });

  const keishiMat = () => tmat('keishi-edge', 64, 64, (x, w, h) => { x.fillStyle = '#e6dcc0'; x.fillRect(0, 0, w, h); for (let k = 0; k < h; k += 2) { x.fillStyle = 'rgba(120,100,70,.18)'; x.fillRect(0, k, w, 1); } });
  const taijiTex = () => tex('taiji-no-yume', 300, 420, (x, w, h) => {
    paperBG(x, w, h, '#efe8d2', 251, { age: 0.16 });
    x.strokeStyle = 'rgba(180,60,50,.5)'; x.lineWidth = 1; for (let i = 0; i <= 12; i++) { x.beginPath(); x.moveTo(24 + i * (w - 48) / 12, 24); x.lineTo(24 + i * (w - 48) / 12, h - 24); x.stroke(); } x.strokeRect(24, 24, w - 48, h - 48);
    const cw = (w - 48) / 12; x.fillStyle = '#121010';
    x.font = `bold 34px ${FB}`; vtext(x, '태아의 꿈', w - 24 - cw * 0.5, 70, 32, { gap: 1.15, jit: 0.08, seed: 252 });
    x.font = `19px ${FB}`; vtext(x, '마사키 게이시', w - 24 - cw * 1.5, 230, 18, { gap: 1.1, jit: 0.08, seed: 253 });
    const s = '사람의 태아는 어머니 뱃속에 있는 열 달 동안 하나의 꿈을 꾸고 있다.';
    x.font = `19px ${FB}`; vblock(x, s, w - 24 - cw * 3.5, 40, 18, 18, cw, { jit: 0.1, seed: 254 });
    for (let c = 6; c < 12; c++) scribble(x, w - 24 - cw * (c + 0.5), 40, h - 40, 15, 255 + c, 'rgba(18,16,16,.6)');
  });
  R('taiji-no-yume', {
    name: '논문 ‘태아의 꿈’(괘지·모필)', room: '5 교수실(유고 서류철 ③)', kind: 'hand', size: [0.25, 0.02, 0.35],
    desc: '서류철 셋째, 日本罫紙 철에 모필로 쓴 正木의 졸업논문 「胎児の夢」, 독일어가 아니라 언문일치체에 속어·방언까지 섞였다(구간 3·5·6). 첫 문장 「人間の胎児は、母の胎内に居る十箇月の間に一つの夢を見ている。」 — 태아는 열 달 동안 만유진화와 선조의 죄업을 꿈꾼다. 마지막 장면 「これが胎児の夢なんだ」와 권두가의 근거, 숨은 엔딩의 문장. 붉은 괘 日本罫紙(美濃판 25×35cm) 和綴じ 두께 2cm(고증 추정). 상태: o.open 이면 첫 장을 편 모습.',
    build: (o = {}) => {
      const g = grp(), W = 0.25, D = 0.35;
      g.add(TB(W, 0.018, D, keishiMat(), 0, 0.009, 0));
      g.add(flat(W - 0.004, D - 0.004, taijiTex(), 0, 0.0185, 0));
      [-0.12, -0.04, 0.04, 0.12].forEach((zz) => g.add(B(0.008, 0.019, 0.003, 0xe8e0c8, W / 2 - 0.012, 0.0095, zz, { ink: false })));
      if (o.open) g.add(flat(W - 0.004, D - 0.004, tex('taiji-p2', 128, 180, (x, w, h) => { paperBG(x, w, h, '#efe8d2', 256, { age: 0.16 }); for (let c = 0; c < 11; c++) scribble(x, w - 12 - c * 10, 14, h - 14, 8, 257 + c, 'rgba(18,16,16,.6)'); }), -W, 0.016, 0));
      return g;
    },
  });

  const testamentTex = (kind, night) => tex('testament-' + kind + (night ? '-n' : ''), 320, 500, (x, w, h) => {
    paperBG(x, w, h, night ? '#e2d8bc' : '#ece6d4', 261, { age: night ? 0.3 : 0.12 });
    x.strokeStyle = 'rgba(110,140,180,.45)'; x.lineWidth = 1; for (let i = 0; i < 34; i++) { x.beginPath(); x.moveTo(14, 40 + i * 13.4); x.lineTo(w - 10, 40 + i * 13.4); x.stroke(); }
    x.strokeStyle = 'rgba(180,70,70,.5)'; x.beginPath(); x.moveTo(40, 0); x.lineTo(40, h); x.stroke();   // 왼쪽 붉은 여백선
    const ink = kind === 'last' ? (night ? 'rgba(18,18,22,.9)' : 'rgba(30,60,140,.85)') : 'rgba(26,40,96,.8)';
    x.fillStyle = ink;
    if (kind === 'first') {
      x.font = `bold 22px ${FM}`; htext(x, '공전절후의 유언서', 70, 60, 22, { jit: 0.06 });
      x.font = `14px ${FM}`; htext(x, '――다이쇼 15년 10월 19일 밤', 96, 90, 14, { jit: 0.08 }); htext(x, '――광인 박사 수기', 96, 112, 14, { jit: 0.08 });
      for (let i = 0; i < 24; i++) hscribble(x, 48, w - 14 - (i % 4) * 18, 146 + i * 13.4, 8, 262 + i, ink);
    } else {
      for (let i = 0; i < 22; i++) hscribble(x, 48, w - 14 - (i % 3) * 22, 46 + i * 13.4, 8, 270 + i, ink);
      x.font = `15px ${FM}`; htext(x, '창밖은 별투성이다……', 50, 46 + 23 * 13.4, 14, { jit: 0.1 });
      htext(x, '“별 하나 찾아 박사 생을 끝내”라……', 50, 46 + 25 * 13.4, 14, { jit: 0.1 }); htext(x, '음냐음냐……', 50, 46 + 27 * 13.4, 14, { jit: 0.12 });
      if (night) { const r = rng(280); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(200,170,60,${0.3 + r() * 0.4})`; x.beginPath(); x.arc(40 + r() * (w - 50), 50 + Math.floor(r() * 30) * 13.4 + 6.7, 1 + r() * 2.4, 0, 7); x.fill(); } }   // 행간의 노란 곰팡이
    }
  });
  R('masaki-testament', {
    name: '‘공전절후의 유언서’(서양식 큰 괘지)', room: '5 교수실(유고 서류철 ④) / 9 교수실(밤)', kind: 'hand', size: [0.23, 0.02, 0.34],
    desc: '서류철 넷째, 「西洋大判罫紙(フールスカップ)」 여러 첩에 만년필 흘림으로 쓴 「空前絶後の遺言書 ――大正十五年十月十九日夜 ――キチガイ博士手記」(구간 6). 해방치료장 「영화」 해설, 若林 조사서 발췌, 시나리오를 품은 액자 문서. 끝은 「窓の外は星だらけだ…「星一つ、見付けて博士世を終り」か…ムニャムニャ…」. 마지막 장의 잉크가 아침엔 「まだ青々としたインキの匂い」(正木: 어젯밤 쓴 증거), 밤엔 새까맣고 행간에 노란 곰팡이(구간 10·14) — 고정안 B의 핵심 대조 단서. 풀스캡(8×13인치) 괘지, 파란 괘선·붉은 여백선(고증 추정). 상태: o.last 면 마지막 장이 위, o.night 면 마지막 장 잉크가 검고 곰팡이.',
    build: (o = {}) => {
      const g = grp(), W = 0.216, D = 0.33;
      for (let i = 0; i < 4; i++) g.add(B(W, 0.004, D, 0xe6e0cc, (i - 1.5) * 0.003, 0.002 + i * 0.005, (i % 2) * 0.003, { ry: (i - 1.5) * 0.01, mat: keishiMat() }));
      g.add(flat(W - 0.002, D - 0.002, testamentTex(o.last || o.night ? 'last' : 'first', o.night), 0, 0.0205, 0));
      g.add(B(0.012, 0.004, 0.03, K.steel, -W / 2 + 0.01, 0.021, -D / 2 + 0.02, { ink: false }));   // 클립
      return g;
    },
  });

  const reportTop = () => tex('w-report', 320, 500, (x, w, h) => {
    paperBG(x, w, h, '#e4dcc4', 291, { age: 0.3 });
    x.fillStyle = 'rgba(20,20,24,.8)'; x.font = `bold 16px ${FM}`; vtext(x, '제1회 발작', w - 30, 40, 16, { gap: 1.05 });
    for (let c = 1; c < 22; c++) scribble(x, w - 30 - c * 13, 32, h - 30, 8, 292 + c, 'rgba(20,20,24,.62)');
    x.fillStyle = 'rgba(160,156,146,.35)'; x.fillRect(0, 0, w, h);   // 먼지
  });
  R('wakabayashi-report', {
    name: '와카바야시의 조사서 원본(두께 2치)', room: '5 교수실(보자기 속) / 9 교수실(밤)', kind: 'hand', size: [0.216, 0.062, 0.33],
    desc: '두께 2치의 西洋大判罫紙 철 — 若林가 「불면불휴」로 기록한 姪の浜·直方 두 사건의 조사서 원본, 먼지 냄새(구간 8·11). 正木는 이것을 「況んや本人は既に……一切を自白している」이라 부른다(구간 13). 5월 2일 대난로에 숨겼다가 10월 20일 아침 북창가에서 먼지를 턴다. 밤엔 그 밑에서 호외가 나온다. 풀스캡 괘지 6cm 두께, 삼끈 철, 깨알 같은 세로 글씨(고증 추정). 상태: o.dust = false 면 먼지를 턴 모습.',
    build: (o = {}) => {
      const g = grp(), W = 0.216, D = 0.33, t = 0.06;
      g.add(TB(W, t, D, keishiMat(), 0, t / 2, 0));
      g.add(flat(W - 0.002, D - 0.002, o.dust === false ? tex('w-report-clean', 320, 500, (x, w, h) => { paperBG(x, w, h, '#e8e0c8', 293, { age: 0.2 }); x.fillStyle = 'rgba(20,20,24,.8)'; x.font = `bold 16px ${FM}`; vtext(x, '제1회 발작', w - 30, 40, 16, { gap: 1.05 }); for (let c = 1; c < 22; c++) scribble(x, w - 30 - c * 13, 32, h - 30, 8, 292 + c, 'rgba(20,20,24,.62)'); }) : reportTop(), 0, t + 0.0006, 0));
      [-0.1, 0.1].forEach((zz) => { g.add(B(W + 0.004, 0.004, 0.006, 0xb8a070, 0, t + 0.001, zz, { ink: false })); g.add(B(0.006, t + 0.004, 0.006, 0xb8a070, W / 2, t / 2, zz, { ink: false })); });
      return g;
    },
  });

  const merinosMat = (dust) => tmat('merinos-' + (dust ? 'd' : 'c'), 128, 128, (x, w, h) => {
    x.fillStyle = '#3d5a8a'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 2) { x.fillStyle = 'rgba(0,0,0,.06)'; x.fillRect(i, 0, 1, h); }
    if (dust) { x.fillStyle = 'rgba(150,148,142,.55)'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#b8b4aa', 1.4, 301, 0.15, 0.4); }
  });
  R('blue-merinos-furoshiki', {
    name: '파란 메린스 보자기 꾸러미', room: '5 교수실(대탁자 위) / 9 교수실(밤)', kind: 'hand', size: [0.44, 0.16, 0.36],
    desc: '서류철 곁의 파란 네모 메린스 보자기 꾸러미, 그 위에도 회색 먼지(구간 2). 5월 2일 若林가 소중히 안고 온 바로 그 보자기(구간 7) — 안에 若林 조사서 원본과 신문지에 싼 白木 상자(두루마리). 아침엔 正木가 북창가에서 먼지를 털고 푸는데, 밤엔 먼지가 그대로이고 끌어당기면 네모난 먼지 자국, 매듭 홈의 먼지 줄무늬도 그대로 = 오래 아무도 만지지 않았다(구간 14). 고정안 B의 대조 단서. 메린스(모슬린) 보자기 90cm 각으로 싼 꾸러미(고증 추정). 상태: o.dust = false 면 털어 낸 모습, o.open 이면 풀어 펼친 보자기(속 물건은 `wakabayashi-report`·`emaki-box`를 따로 올린다).',
    build: (o = {}) => {
      const g = grp(), dust = o.dust !== false && !o.open, mm = merinosMat(dust);
      if (o.open) { g.add(B(0.9, 0.003, 0.9, 0xffffff, 0, 0.0015, 0, { mat: merinosMat(false), ink: false })); [[-0.42, -0.42], [0.42, 0.42]].forEach(([a, b]) => g.add(lump(0.12, 0.02, 0.1, K.merinos, a, 0.01, b, 302 + a, { amp: 0.4 }))); return g; }
      g.add(lump(0.44, 0.12, 0.36, 0xffffff, 0, 0.06, 0, 303, { mat: mm, amp: 0.08, detail: 1 }));
      g.add(lump(0.14, 0.05, 0.1, 0xffffff, 0, 0.14, 0, 304, { mat: mm, amp: 0.35 }));
      [-1, 1].forEach((s) => g.add(lump(0.12, 0.03, 0.06, 0xffffff, s * 0.09, 0.13, 0.02, 305 + s, { mat: mm, amp: 0.4 })));
      if (dust) [-0.03, 0, 0.03].forEach((xx) => g.add(B(0.004, 0.002, 0.07, 0xa8a49a, xx, 0.163, 0, { ink: false })));   // 매듭 홈의 먼지 줄
      return g;
    },
  });

  const newsMat = () => tmat('newsprint', 128, 128, (x, w, h) => { paperBG(x, w, h, '#d9d2bd', 52, { age: 0.1 }); for (let i = 0; i < 18; i++) hscribble(x, 6, w - 6, 8 + i * 6.6, 4, 53 + i, 'rgba(30,30,30,.45)'); x.fillStyle = '#222'; x.fillRect(10, 20, 40, 10); });
  R('emaki-box', {
    name: '맨나무 두루마리 상자(신문지 싸개)', room: '5 교수실(보자기 속) / 9 교수실(밤)', kind: 'hand', size: [0.27, 0.13, 0.14],
    desc: '보자기 속 긴 신문지 꾸러미 안의 白木 상자 — 若林가 指物屋에게 맞춘 것(구간 8·11). 뚜껑을 열면 지름 3치·길이 6치쯤의 울금 무명 꾸러미(두루마리). 상자 위에 日本紙 한 첩의 由来記 사본(`yuraiki-copy`). 밤엔 신문지를 풀자 방충제 흰 가루가 반짝이며 떨어진다(구간 14). 檜 판 짜맞춤 상자 26×13×13cm, 덮개식 뚜껑(고증 추정). 상태: o.wrap 이면 신문지로 싼 긴 꾸러미, o.open 이면 뚜껑을 옆에 두고 울금 꾸러미가 보인다.',
    build: (o = {}) => {
      const g = grp(), L = 0.26, Wd = 0.13, H = 0.11, sm = woodMat('shiraki-box', '#d9c39a', 311);
      if (o.wrap) { g.add(TB(L + 0.05, H + 0.03, Wd + 0.03, newsMat(), 0, (H + 0.03) / 2, 0)); [-0.08, 0.08].forEach((xx) => g.add(B(0.006, H + 0.034, Wd + 0.034, 0xb89a68, xx, (H + 0.03) / 2, 0, { ink: false }))); return g; }
      g.add(TB(L, 0.01, Wd, sm, 0, 0.005, 0));
      [-1, 1].forEach((s) => { g.add(TB(L, H - 0.01, 0.01, sm, 0, 0.01 + (H - 0.01) / 2, s * (Wd / 2 - 0.005))); g.add(TB(0.01, H - 0.01, Wd - 0.02, sm, s * (L / 2 - 0.005), 0.01 + (H - 0.01) / 2, 0)); });
      if (o.open) {
        g.add(TB(L + 0.01, 0.02, Wd + 0.01, sm, 0, 0.01, Wd + 0.04));
        g.add(C(0.045, 0.045, 0.18, K.ukon, 0, 0.055, 0, { rz: PI / 2, seg: 18 }));
        [-1, 1].forEach((s) => g.add(lump(0.03, 0.06, 0.06, K.ukon, s * 0.1, 0.055, 0, 312 + s, { amp: 0.35 })));
      } else {
        g.add(TB(L + 0.01, 0.025, Wd + 0.01, sm, 0, H + 0.0075, 0));
        g.add(B(L - 0.02, 0.005, Wd - 0.03, K.shirakiD, 0, H - 0.007, 0, { ink: false }));
      }
      return g;
    },
  });

  // ---------- 두루마리 ----------
  const embroideryMat = () => tmat('emaki-hyoso', 256, 128, (x, w, h) => {   // 얇은 비단에 1치 唐獅子 떼를 색을 바꿔 빈틈없이(縫い潰し)
    x.fillStyle = '#4a3a2e'; x.fillRect(0, 0, w, h);
    const cols = ['#c9a64a', '#d8d2c4', '#a8483a', '#4f7d62', '#3d5a8a', '#b88a4a', '#8a5a7a'], r = rng(321);
    for (let row = 0; row < 5; row++) for (let c = 0; c < 10; c++) {
      const cx = c * 26 + (row % 2) * 13 + 8, cy = row * 26 + 13; x.fillStyle = cols[(row * 3 + c) % cols.length];
      x.beginPath(); x.ellipse(cx, cy, 9, 6, 0, 0, 7); x.fill(); x.beginPath(); x.arc(cx + 8, cy - 4, 5, 0, 7); x.fill();   // 사자 몸·머리(작은 무늬)
      x.strokeStyle = 'rgba(255,240,200,.35)'; x.lineWidth = 1; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(cx - 8, cy - 4 + k * 3); x.lineTo(cx + 8, cy - 4 + k * 3 + r() * 2); x.stroke(); }
    }
    x.fillStyle = '#c9a64a'; x.fillRect(w * 0.72, h * 0.2, 18, 60);   // 아무것도 쓰지 않은 금종이 短冊
  });
  // 펼친 구간 텍스처. 왼쪽이 두루마리의 뒤(축 쪽) — 화면 오른쪽에서 왼쪽으로 읽는다
  const emakiTex = (sec) => {
    const dims = { head: [3.17, 4096], record: [1.6, 2048], white: [1.2, 1024], end: [0.9, 1536] }[sec];
    const H = 0.15, pw = dims[1], ph = Math.round(pw * H / dims[0]);
    return tex('emaki-' + sec, pw, Math.max(64, ph), (x, w, h) => {
      const px = w / dims[0];   // 1m 당 픽셀
      x.fillStyle = '#f1ece0'; x.fillRect(0, 0, w, h); speck(x, w, h, Math.round(w * h / 600), '#b8ae98', 1.2, 331, 0.04, 0.14);
      const goldWave = (x0, x1, base) => { x.fillStyle = base; x.fillRect(x0, 0, x1 - x0, h); x.strokeStyle = 'rgba(214,180,90,.9)'; x.lineWidth = Math.max(1.5, h / 40); for (let k = 0; k < 6; k++) { x.beginPath(); for (let t = 0; t <= 40; t++) { const xx = x1 - (t / 40) * (x1 - x0), yy = h * (0.1 + k * 0.16) + t * h * 0.012 + Math.sin(t * 0.6 + k) * h * 0.05; t ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke(); } };   // 오른쪽 위에서 왼쪽 아래로 흐르는 금물결
      if (sec === 'head') {
        goldWave(w - 0.2 * px, w, '#2e1f2e');
        const cols = ['#ece2dc', '#9a7590', '#5c4a6a', '#3a4650', '#6a5844', '#b6ab92'];
        for (let i = 0; i < 6; i++) {   // 형상 없는 색면 여섯 — 같은 자세의 「변화」만 색으로
          const cx = w - (0.2 + 0.15 + 0.37 * i + 0.1 * i + 0.185) * px, rx = 0.17 * px, ry = h * 0.26;
          const gr = x.createRadialGradient(cx, h * 0.55, 2, cx, h * 0.55, rx); gr.addColorStop(0, cols[i]); gr.addColorStop(0.75, cols[i]); gr.addColorStop(1, 'rgba(241,236,224,0)');
          x.fillStyle = gr; x.beginPath(); x.ellipse(cx, h * 0.55, rx, ry, 0, 0, 7); x.fill();
          if (i === 3) { const r = rng(332); for (let k = 0; k < 7; k++) { x.fillStyle = k % 2 ? '#c9a64a' : '#4f7d62'; x.beginPath(); x.arc(cx + (r() - 0.5) * rx * 1.6, h * (0.4 + r() * 0.3), 2.5, 0, 7); x.fill(); } }   // 흩어진 빗과 구슬(점)
        }
      } else if (sec === 'record') {
        x.fillStyle = '#16120e'; const fs = Math.round(h * 0.085);
        x.font = `${fs}px ${FM}`;
        const cols = Math.floor((1.4 * px) / (fs * 1.35));
        for (let c = 0; c < cols - 2; c++) scribble(x, w - 0.08 * px - c * fs * 1.35, h * 0.08, h * 0.92, fs * 0.9, 333 + c, 'rgba(18,14,12,.78)');
        const sx = w - 0.08 * px - (cols - 1) * fs * 1.35;
        vtext(x, '대왜조천평보자삼년계해오월어서해화국말라석법마살궤역', sx + fs * 1.35, h * 0.06, fs * 0.82, { gap: 1.0 });
        vtext(x, '대당한림학사방구련이녀분　지', sx, h * 0.3, fs * 0.82, { gap: 1.0 });
      } else if (sec === 'end') {
        goldWave(0, 0.25 * px, '#1f2a4a');
        x.fillStyle = '#1a1416'; const fs = Math.round(h * 0.06), x0 = 0.25 * px + 0.03 * px;   // 감색 종이에서 1치 떨어진 자리
        x.font = `${fs}px ${FK}`;
        const endL = [['자식 생각 어두운 맘 비추소서', 0.08], ['열려 가는 세상 지혜의 빛이여', 0.08], ['메이지 40년 11월 26일', 0.16], ['후쿠오카에서', 0.16], ['마사키 이치로 어미　지요코', 0.2], ['마사키 게이시 님　곁에', 0.3]];
        endL.forEach(([s, y], i) => vtext(x, s, x0 + (endL.length - 1 - i) * fs * 1.45 + fs * 0.5, h * y, fs, { gap: 1.02, jit: 0.05, seed: 340 + i }));
      }
      if (sec !== 'head') { const r = rng(335); for (let k = 0; k < 6; k++) { x.strokeStyle = 'rgba(230,226,214,.6)'; x.lineWidth = 0.6; x.beginPath(); const xx = r() * w, yy = r() * h; x.moveTo(xx, yy); x.lineTo(xx + 8 + r() * 10, yy + (r() - 0.5) * 6); x.stroke(); } }   // 진면 섬유
    });
  };
  function emakiRoll(len, r, o = {}) {   // x 방향으로 놓인 말린 두루마리(축이 z) — len = 종이 높이
    const g = grp();
    g.add(C(r, r, len, 0xffffff, 0, r, 0, { rx: PI / 2, seg: 18, mat: o.outer ? embroideryMat() : T.mat(o.col || 0xece6d6) }));
    if (o.axis) [-1, 1].forEach((s) => g.add(C(0.011, 0.011, 0.014, K.jade, 0, r, s * (len / 2 + 0.007), { rx: PI / 2, seg: 8 })));   // 녹색 돌 8각 축 끝
    return g;
  }
  R('emaki-scroll', {
    name: '두루마리 — 녹색 돌 축·사자 무늬 표장', room: '5 교수실 / 9 교수실(밤) / 7 三番土蔵(회상)', kind: 'hand', size: [0.18, 0.08, 0.07],
    desc: '呉家의 남자를 발광시키는 암시 재료(구간 12·14). 축은 아름다운 녹색 돌을 8각으로 깎은 것, 상아 주걱를 단 암갈색 끈, 표장은 얇은 비단에 1치 크기 唐獅子 떼를 한 마리마다 색을 바꿔 빈틈없이 수놓은 「縫い潰し」, 한구석에 아무것도 쓰지 않은 작은 金紙 短冊. 펼치면 자흑색 종이에 금물결 → 흰 종이 5치 → 그림 여섯(각 1척 2~3치, 간격 3~4치) → 4~5척 한문 유래기(서명 「大倭朝天平宝字三年癸亥五月於西海火国末羅潟法麻殺几駅 / 大唐翰林学士芳九連二女芬 識」) → 「二丈か三丈」의 흰 종이 → 끝 감색 종이 금물결 1치 앞에 가늘고 품위 있는 여자 글씨 다섯 줄: 「子を思ふ心の暗も照しませ / ひらけ行く世の智慧のみ光り / 明治四十年十一月二十六日 / 福岡にて　正木一郎母　千世子 / 正木敬之様　みもとに」 — 正木가 아버지라는 결정적 물증(고정안 A 증거 ①). 냄새는 곰팡이·樟脳 같은 나무향·옅은 여성 향수, 뒷면엔 담갈색 액체 자국과 지문 같은 흰 원. **그림 여섯은 형상 없는 색면**(흰빛→보라→청흑→갈색→뼛빛)으로만 그린다(배려). 종이 높이 15cm, 축 길이 18cm(고증 추정). 상태: o.wrapped 면 울금 무명 꾸러미(지름 3치·길이 6치), o.open = true / "end" 면 흰 부분 끝(다섯 줄과 축), "head" 면 머리(금물결·흰 종이·색면 여섯, 펼친 길이 3.17m), "record" 면 유래기(1.6m), "white" 면 지루한 흰 부분(1.2m). 펼친 것은 대탁자 위에 눕혀 놓는다(왼쪽이 축 쪽).',
    build: (o = {}) => {
      const g = grp(), Hh = 0.15;
      if (o.wrapped) {
        g.add(C(0.045, 0.045, 0.15, K.ukon, 0, 0.045, 0, { rz: PI / 2, seg: 18 }));
        [-1, 1].forEach((s) => g.add(lump(0.028, 0.07, 0.07, K.ukon, s * 0.085, 0.045, 0, 351 + s, { amp: 0.3 })));
        return g;
      }
      if (!o.open) {
        const r = 0.032;
        g.add(C(r, r, Hh, 0xffffff, 0, r, 0, { rz: PI / 2, seg: 20, mat: embroideryMat() }));
        [-1, 1].forEach((s) => g.add(C(0.012, 0.012, 0.015, K.jade, s * (Hh / 2 + 0.0075), r, 0, { rz: PI / 2, seg: 8 })));
        g.add(torus(r + 0.002, 0.0025, 0x3a2a1e, -0.02, r, 0, { ry: PI / 2, ts: 24 }));   // 암갈색 끈
        g.add(B(0.006, 0.004, 0.035, K.ivory, -0.02, 2 * r + 0.004, 0.0, { rx: 0.1 }));   // 상아 주걱
        return g;
      }
      const LS = { head: 3.17, record: 1.6, white: 1.2, end: 0.9 }, sec = LS[o.open] ? o.open : 'end', L = LS[sec];
      g.add(B(L, 0.0008, Hh, 0xece6d6, 0, 0.0004, 0, { ink: false }));
      g.add(SM(L, Hh, T.mat(0xffffff, { map: emakiTex(sec) }), 0, 0.0009, 0, { rx: -PI / 2 }));
      // 왼쪽(축 쪽)과 오른쪽(표장 쪽) 말린 부분
      const leftR = sec === 'end' ? 0.012 : sec === 'head' ? 0.028 : 0.02, rightR = sec === 'end' ? 0.032 : sec === 'head' ? 0.014 : 0.024;
      const lr = emakiRoll(Hh, leftR, { axis: true, col: sec === 'end' ? 0x1f2a4a : 0xece6d6 }); lr.position.x = -L / 2 - leftR + 0.004; g.add(lr);
      const rr = emakiRoll(Hh, rightR, { outer: true }); rr.position.x = L / 2 + rightR - 0.004; g.add(rr);
      if (sec === 'end') g.add(B(0.01, 0.0006, 0.006, 0xd8cfb8, 0, 0.0012, 0.06, { ink: false }));
      return g;
    },
  });

  const yuraiTex = () => tex('yuraiki-copy', 300, 420, (x, w, h) => {
    paperBG(x, w, h, '#eee8d6', 361, { age: 0.12 });
    x.fillStyle = '#16120e';
    for (let c = 0; c < 15; c++) scribble(x, w - 22 - c * 17.5, 26, h - 26, 12, 362 + c, 'rgba(18,14,12,.78)');
    x.font = `12px ${FM}`; vtext(x, '대왜조천평보자삼년계해오월어서해화국말라석법마살궤역', w - 22 - 15 * 17.5, 24, 12, { gap: 1.0 });
    vtext(x, '대당한림학사방구련이녀분　지', w - 22 - 16 * 17.5 + 2, 60, 12, { gap: 1.0 });
  });
  R('yuraiki-copy', {
    name: '두루마리 유래기 사본(일본 종이 한 첩)', room: '5 교수실(두루마리 상자 위)', kind: 'hand', size: [0.17, 0.008, 0.24],
    desc: '상자 위에 놓인 日本紙 1첩 정도의 철 = 두루마리 奥付 유래기의 사본, 구두점·送仮名 없는 白文 한문이라 화자는 읽지 못하고 正木가 기억으로 구술한다(구간 11). 「전에 여기서 읽은 적이 있다」고 떠올리면 화자는 呉一郎 — 呉一郎은 중학 이후 공부하지 않은 백문을 읽었다(「狐憑き、落つればもとの無筆なり」, 구간 12). 본문은 읽을 수 없는 붓글씨 줄, 끝의 서명 두 줄만 원문. 半紙 판 和綴じ(고증 추정).',
    build: () => grp(B(0.17, 0.007, 0.24, 0xe6dcc0, 0, 0.0035, 0), flat(0.168, 0.238, yuraiTex(), 0, 0.0075, 0), B(0.006, 0.008, 0.003, 0xe8e0c8, 0.076, 0.004, -0.06, { ink: false }), B(0.006, 0.008, 0.003, 0xe8e0c8, 0.076, 0.004, 0.06, { ink: false })),
  });

  const pocketDial = (h, m) => tex('pocket-' + h + '-' + m, 128, 128, (x, w) => {
    const c = w / 2; x.fillStyle = '#f2efe6'; x.beginPath(); x.arc(c, c, c - 1, 0, 7); x.fill();
    x.fillStyle = '#121212'; x.font = `bold 14px ${FS}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i / 12 * PI * 2 - PI / 2; x.fillText(s, c + Math.cos(a) * (c - 14), c + Math.sin(a) * (c - 14)); });
    const ha = ((h % 12) + m / 60) / 12 * PI * 2 - PI / 2, ma = m / 60 * PI * 2 - PI / 2;
    x.strokeStyle = '#121212'; x.lineCap = 'round'; x.lineWidth = 4; x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(ha) * 28, c + Math.sin(ha) * 28); x.stroke();
    x.lineWidth = 2.5; x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(ma) * 44, c + Math.sin(ma) * 44); x.stroke();
  });
  R('wakabayashi-pocketwatch', {
    name: '와카바야시의 은색 대형 회중시계', room: '1 7호실 / 8 해부실(회상)', kind: 'hand', size: [0.06, 0.01, 0.24],
    desc: '若林가 매일 같은 시각에 맥을 재는 큰 은색 회중시계 — 7시 30분(구간 2), 해부실에선 청진기와 함께 仮死의 맥을 잰다(구간 7). 백금색 시곗줄(구간 1). 지름 5.5cm 은 오픈페이스, 로마숫자, 용두 고리, 백금 줄 22cm(고증 추정). 상태: o.h·o.m 시각(기본 7:30).',
    build: (o = {}) => {
      const g = grp(), h = o.h == null ? 7 : o.h, m = o.m == null ? 30 : o.m;
      g.add(C(0.028, 0.028, 0.012, K.silver, 0, 0.006, 0, { seg: 28, t: 0.001 }));
      g.add(M(new THREE.CircleGeometry(0.025, 28), 0xffffff, 0, 0.0124, 0, { mat: T.mat(0xffffff, { map: pocketDial(h, m) }), rx: -PI / 2, ink: false }));
      g.add(C(0.004, 0.004, 0.006, K.silver, 0, 0.006, -0.031, { rx: PI / 2, seg: 10, t: 0.001 }));
      g.add(torus(0.007, 0.0015, K.silver, 0, 0.006, -0.038, { rx: PI / 2 }));
      g.add(tube([[0, 0.004, -0.045], [0.01, 0.003, -0.08], [-0.008, 0.003, -0.12], [0.006, 0.003, -0.16], [0, 0.003, -0.19]], 0.0012, 0xd8dcdc));
      g.add(B(0.006, 0.004, 0.02, 0xd8dcdc, 0, 0.003, -0.2, { ink: false }));
      return centerXZ(g);
    },
  });

  R('flat-whisky', {
    name: '납작한 위스키 병', room: '5 교수실', kind: 'hand', size: [0.09, 0.18, 0.03],
    desc: '正木가 진찰복 주머니에서 꺼내 비틀거리는 화자의 입에 부어 주는 납작한 위스키 병(구간 11). 유언서를 쓰던 밤엔 「角瓶」, 아침엔 이 병을 들고 대난로 속에 숨어 엿듣는다(구간 6·10). 원작의 상표 이름은 쓰지 않았다. 갈색 유리 포켓 플라스크 200cc, 니켈 마개, 종이 라벨(고증 추정). 상태: o.empty 면 빈 병.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.095, 0.14, 0.032, 0xffffff, 0, 0.07, 0, { mat: gmat(0x7a4a22, 0.72) }));
      if (!o.empty) g.add(B(0.088, 0.09, 0.026, 0xa86a2a, 0, 0.047, 0, { mat: gmat(0xa8702a, 0.6), ink: false }));
      g.add(C(0.012, 0.016, 0.025, 0xffffff, 0, 0.152, 0, { mat: gmat(0x7a4a22, 0.72) }));
      g.add(C(0.013, 0.013, 0.02, K.nickel, 0, 0.172, 0, { seg: 12 }));
      g.add(S(0.07, 0.07, tex('whisky-label', 96, 96, (x, w, h) => { paperBG(x, w, h, '#e8dcbc', 371, { age: 0.2 }); x.fillStyle = '#3a1a12'; x.font = `bold 13px ${FS}`; x.textAlign = 'center'; x.fillText('SCOTCH', w / 2, 34); x.fillText('WHISKY', w / 2, 52); x.strokeStyle = '#8a2a1a'; x.strokeRect(6, 6, w - 12, h - 12); }), 0, 0.08, 0.0165));
      return g;
    },
  });

  R('havana-cigar', {
    name: '하바나 엽궐련', room: '5 교수실', kind: 'hand', size: [0.15, 0.018, 0.018],
    desc: '正木의 상징, 고급 하바나(구간 5). 연기는 보라·울트라마린·감보지색으로 피어오르고, 다 피운 것은 다루마 재떨이 입에 꽂는다(구간 6·11). 밤엔 연기도 재도 없다. 길이 15cm 코로나형, 갈색 잎, 띠 종이(상표 없음, 고증 추정). 상태: o.lit 이면 불 붙은 끝과 연기.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.0085, 0.009, 0.14, 0x6a4428, 0.0, 0.009, 0, { rz: PI / 2, seg: 12 }));
      g.add(BL(0.0085, 0x6a4428, -0.07, 0.009, 0, { ink: false }));
      g.add(C(0.0092, 0.0092, 0.012, 0xb8963e, -0.045, 0.009, 0, { rz: PI / 2, seg: 12, t: 0.001 }));
      if (o.lit) { g.add(C(0.009, 0.009, 0.006, 0xffffff, 0.073, 0.009, 0, { rz: PI / 2, seg: 12, mat: lmat(0xff7a2a) })); [0, 1, 2].forEach((i) => g.add(M(lumpGeo(0.03, 0.05, 0.03, 372 + i, 0, 0.5), 0xffffff, 0.08 + i * 0.01, 0.04 + i * 0.045, 0, { mat: gmat([0x8a7aa8, 0x4a5aa8, 0xc8a850][i], 0.35), ink: false }))); }
      return g;
    },
  });

  R('castella-tea-tray', {
    name: '카스텔라 과자그릇과 질주전자·찻잔 쟁반', room: '5 교수실', kind: 'hand', size: [0.62, 0.2, 0.36],
    desc: '늙은 소사(감색 제복)가 들고 온 그을린 질주전자와 조잡한 찻잔 2개 담은 칠한 쟁반과 카스텔라를 산처럼 담은 과자그릇 — 若林가 보낸 나가사키 카스텔라, 正木: 「上杉謙信を気取りやがった」(구간 11). 밤엔 차도 과자도 흔적이 없다(구간 14). 붉은 칠 둥근 쟁반(지름 36cm), 그을린 갈색 土瓶과 대나무 손잡이, 투박한 찻잔 둘, 흰 사기 과자그릇(고증 추정). 상태: o.eaten 이면 카스텔라가 줄어든다.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.18, 0.17, 0.02, 0x6a2a20, -0.12, 0.01, 0, { seg: 28 }));
      g.add(torus(0.178, 0.008, 0x2a1210, -0.12, 0.022, 0, { rx: PI / 2 }));
      g.add(lathe([[0, 0], [0.05, 0.005], [0.075, 0.04], [0.07, 0.08], [0.04, 0.1], [0.04, 0.105]], 0x5a3a26, -0.17, 0.02, -0.03, { seg: 18 }));
      g.add(C(0.04, 0.035, 0.012, 0x4a3020, -0.17, 0.128, -0.03, { seg: 14 }));
      g.add(tube([[-0.24, 0.07, -0.03], [-0.17, 0.2, -0.03], [-0.1, 0.07, -0.03]], 0.004, K.bamboo));
      g.add(C(0.008, 0.012, 0.05, 0x5a3a26, -0.09, 0.07, -0.03, { rz: -0.9, seg: 8 }));
      [[-0.05, 0.07], [-0.1, 0.1]].forEach(([xx, zz]) => g.add(lathe([[0, 0], [0.025, 0.003], [0.035, 0.065], [0.033, 0.07]], 0x8a7a60, xx, 0.02, zz, { seg: 14 })));
      g.add(lathe([[0, 0], [0.04, 0], [0.1, 0.03], [0.12, 0.05]], K.enamel, 0.19, 0, 0, { seg: 22 }));
      const n = o.eaten ? 3 : 7;
      for (let i = 0; i < n; i++) { const lay = i < 4 ? 0 : 1, a = (i % 4) * PI / 2 + lay * 0.4; g.add(B(0.07, 0.045, 0.05, 0xe8c26a, 0.19 + Math.cos(a) * 0.035 * (1 - lay), 0.055 + lay * 0.045, Math.sin(a) * 0.035 * (1 - lay), { ry: a })); g.add(B(0.07, 0.008, 0.05, 0x7a4a22, 0.19 + Math.cos(a) * 0.035 * (1 - lay), 0.08 + lay * 0.045, Math.sin(a) * 0.035 * (1 - lay), { ry: a, ink: false })); }
      return centerXZ(g);
    },
  });

  R('ceiling-lamp', {
    name: '천장의 큰 백열전구(젖빛 갓)', room: '5 교수실 / 9 교수실(밤)', kind: 'floor', size: [0.42, 0.91, 0.42],
    desc: '밤에 깨어나니 머리 위의 큰 백열전구가 켜져 있다(구간 14). 1920년대 관립 양관의 내림 전등: 놋쇠 천장 받침, 쇠 파이프 0.7m, 젖빛 유리 접시 갓 지름 42cm, 100W 전구(고증 추정). 천장 소품: y=0이 갓 밑, 꼭대기를 천장에 맞춘다. 상태: o.lit 이면 켜짐.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.03, 0.06], [0.12, 0.04], [0.2, 0.01], [0.21, 0]], 0xffffff, 0, 0.0, 0, { mat: o.lit ? lmat(0xfff0d0) : gmat(0xece8dc, 0.92), seg: 28 }));
      g.add(lathe([[0, 0], [0.035, 0.02], [0.04, 0.05], [0.02, 0.09]], 0xffffff, 0, -0.005, 0, { mat: o.lit ? lmat(0xffe0a0) : T.mat(0xe8e2cc) }));
      g.add(C(0.03, 0.03, 0.06, K.brass, 0, 0.12, 0, { seg: 12 }));
      g.add(C(0.008, 0.008, 0.7, K.brassD, 0, 0.5, 0, { seg: 8 }));
      g.add(C(0.06, 0.07, 0.05, K.brass, 0, 0.88, 0, { seg: 16 }));
      return groundY(g);
    },
  });
  function groundY(g) { const bb = bbOf(g); g.children.forEach((c) => { c.position.y -= bb.min.y; }); return g; }

  // ---------- 조사서와 함께 보관된 直方 사건 증거품(게임 추가: 원작에선 문서 속 서술) ----------
  R('tsukkaibo', {
    name: '노가타 부엌문의 대나무 받침 막대', room: '5 교수실(보자기 속 증거품, 회상)', kind: 'hand', size: [1.24, 0.03, 0.03],
    desc: '直方 つくし女塾 부엌문의 유일한 잠금 지름 약 1치, 길이 4척 1치 남짓의 대나무 突かい棒 — 원인 불명으로 봉당에 떨어져 있었다. 문 가장자리를 마모 방지로 새 아연판으로 덮어 오히려 미끄러지기 쉬웠고, 밖에서 판자문을 세게 밀면 손가락을 넣어 뺄 수 있었다(구간 8, W 의견 甲). 正木 고백: 장갑 낀 손을 문틈으로 넣어 집다 떨어뜨렸거나 일부러 꾸민 것(구간 13). 원작엔 조사서의 글로만 나온다 — 증거품 실물은 게임 추가. 지름 3cm·길이 1.24m 마른 대나무, 끝에 아연판에 긁힌 자국(고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.015, 0.015, 1.24, K.bamboo, 0, 0.015, 0, { rz: PI / 2, seg: 12 }));
      for (let i = 0; i < 5; i++) g.add(C(0.0165, 0.0165, 0.012, 0x8a7a45, -0.55 + i * 0.27, 0.015, 0, { rz: PI / 2, seg: 12, t: 0.001 }));
      g.add(B(0.04, 0.004, 0.012, 0xb8bcbc, 0.6, 0.028, 0, { ink: false }));   // 아연에 긁힌 자국
      return g;
    },
  });

  const kikuTex = () => tex('kiku-fukusa', 256, 256, (x, w, h) => {
    x.fillStyle = '#d8cfc4'; x.fillRect(0, 0, w, h);
    const cols = ['#e8d8a0', '#c9a64a', '#d8d2c4', '#a8483a', '#c88a9a', '#8a5a7a', '#e0c8b0'], r = rng(381);
    for (let i = 0; i < 26; i++) {   // 갖가지 국화를 실로 빈틈없이(縫い潰し)
      const cx = r() * w, cy = r() * h, rr = 10 + r() * 18, col = cols[i % cols.length];
      for (let k = 0; k < 18; k++) { const a = k / 18 * PI * 2; x.strokeStyle = col; x.lineWidth = 2.2; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); x.stroke(); }
      x.fillStyle = '#b8963e'; x.beginPath(); x.arc(cx, cy, rr * 0.22, 0, 7); x.fill();
    }
    x.strokeStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < h; i += 2) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
  });
  R('kiku-fukusa', {
    name: '국화를 메워 수놓은 비단 보자기', room: '5 교수실(보자기 속 증거품, 회상)', kind: 'hand', size: [0.27, 0.004, 0.27],
    desc: '東京 日本橋伝馬町 近江屋를 떠날 때 千世子가 안주인에게 준 「縫い潰し」의 국화 자수 袱紗 — 투명할 만큼 얇은 비단에 갖가지 국화를 하루 손톱만큼씩 수놓은 것(구간 8). 이 기법은 두루마리 표장의 唐獅子 자수에서 배운 것이다(구간 12·13) — 千世子와 두루마리를 잇는 단서. 실물은 게임 추가. 9치(27cm) 각 생명주, 금실·색실(고증 추정). 상태: o.folded 면 세 겹으로 접는다.',
    build: (o = {}) => {
      const g = grp();
      if (o.folded) { g.add(B(0.09, 0.006, 0.27, 0xffffff, 0, 0.003, 0, { mat: T.mat(0xffffff, { map: kikuTex() }) })); return g; }
      g.add(SM(0.27, 0.27, T.mat(0xffffff, { map: kikuTex(), side: THREE.DoubleSide }), 0, 0.002, 0, { rx: -PI / 2 }));
      g.add(B(0.27, 0.002, 0.27, 0xc8bfb4, 0, 0.001, 0, { ink: false }));
      return g;
    },
  });

  R('basha-rappa', {
    name: '장난감 마차 나팔', room: '5 교수실(보자기 속 증거품, 회상)', kind: 'hand', size: [0.23, 0.05, 0.05],
    desc: '呉一郎이 4~5살 때 어머니와 기차·마차로 千葉 또는 栃木 산속에 갔던 기억 — 마부가 불던 나팔과 같은 소리가 나는 장난감 나팔을 어머니가 사 주었다(구간 8). 正木·若林 둘 다 千葉 출신이라 아버지를 가르지 못하는 단서. 실물은 게임 추가. 다이쇼 시대 양철 장난감 나팔 22cm, 놋쇠색 칠, 빨간 술(고증 추정).',
    build: () => {
      const g = grp();
      g.add(lathe([[0.004, 0], [0.005, 0.12], [0.01, 0.17], [0.024, 0.2], [0.025, 0.205]], K.brass, 0, 0.025, 0, { rz: -PI / 2, seg: 18 }));
      g.add(C(0.006, 0.006, 0.02, 0x2a2a2a, -0.008, 0.025, 0, { rz: PI / 2, seg: 10 }));
      g.add(lump(0.02, 0.03, 0.02, 0xa82a22, -0.02, 0.012, 0, 391, { amp: 0.4 }));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 6. 해방치료장(狂人解放治療場) — 본관 바로 남쪽 약 200평, 붉은 벽돌담 1丈5尺, 흰 석영 모래, 오동 다섯
  //    사람은 만들지 않는다: 그들이 남긴 이랑·구덩이·함정·왕관·괭이만.
  // ======================================================================
  R('red-brick-wall', {
    name: '해방치료장 붉은 벽돌담 한 칸', room: '6 해방치료장', kind: 'wall', size: [1.82, 4.66, 0.4],
    desc: '치료장 사방의 붉은 벽돌담, 높이 1장 5척(구간 6). 「緑の波の中に据えられた巨大な魔術の箱」. 1間 한 칸: 1.5장 쌓기(두께 34cm) 영국식, 위에 시멘트 갓돌, 3칸마다 붙임 기둥(o.pier), 아래쪽 모래 튄 얼룩(고증 추정). 상태: o.pier 면 붙임 기둥이 있는 칸, o.night 면 어두운 색조.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 4.55, D = 0.34, bm = brickMat('field-wall', 401, { bh: 9, bw: 24 });
      g.add(TB(W, H, D, bm, 0, H / 2, D / 2));
      g.add(B(W + 0.02, 0.08, D + 0.06, 0x9c9a92, 0, H + 0.04, D / 2 + 0.03));
      g.add(B(W, 0.25, 0.02, 0xd8d2c4, 0, 0.125, D + 0.01, { mat: gmat(0xd8d2c4, 0.35), ink: false }));
      if (o.pier) { g.add(TB(0.46, H + 0.03, 0.12, bm, 0, (H + 0.03) / 2, D + 0.06)); g.add(B(0.5, 0.06, 0.16, 0x9c9a92, 0, H + 0.06, D + 0.06)); }
      return g;
    },
  });

  R('field-entrance', {
    name: '치료장 입구 판자문과 가로로 긴 감시 구멍', room: '6 해방치료장(동쪽 담, 병실 가까이)', kind: 'wall', size: [1.82, 4.63, 0.4],
    desc: '입구는 동쪽 병실 가까이 단 하나, 변소로 가는 통로를 겸한다. 판자문 옆에 뚫린 가로로 긴 작은 구멍로 검은 제복·제모의 감시인(甘粕)이 종일 지켜본다(구간 6). 10월 19일엔 피투성이 청년의 한마디에 아무도 들어오지 못했다. 벽돌담 1間 칸에 杉 판자문(0.9×1.9m, 빗장), 감시 구멍 30×6cm(높이 1.55m), 고증 추정. 감시인은 만들지 않는다. 상태: o.open 이면 문이 바깥(-z)으로 열린다, o.watch 면 감시 구멍 안쪽에 빛 한 점.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 4.55, D = 0.34, bm = brickMat('field-wall', 401, { bh: 9, bw: 24 }), dw = 0.9, dh = 1.9, dx = -0.3;
      g.add(TB(dx - dw / 2 + W / 2, H, D, bm, (-W / 2 + dx - dw / 2) / 2, H / 2, D / 2));
      g.add(TB(W / 2 - dx - dw / 2, H, D, bm, (W / 2 + dx + dw / 2) / 2, H / 2, D / 2));
      g.add(TB(dw, H - dh, D, bm, dx, dh + (H - dh) / 2, D / 2));
      g.add(B(W + 0.02, 0.08, D + 0.06, 0x9c9a92, 0, H + 0.04, D / 2 + 0.03));
      g.add(B(dw + 0.12, 0.08, 0.06, K.sugiD, dx, dh + 0.04, D + 0.03));
      const hp = piv(g, dx - dw / 2, 0, 0.04, { ry: o.open ? 1.4 : 0 });
      hp.add(TB(dw, dh - 0.02, 0.04, boardMat('field-door', '#7a5c3e', 5, { weather: true }), dw / 2, dh / 2, 0));
      [0.3, 1.6].forEach((y) => hp.add(B(dw - 0.06, 0.08, 0.025, K.sugiD, dw / 2, y, 0.03)));
      hp.add(B(0.3, 0.05, 0.04, K.iron, dw - 0.2, 1.0, 0.05));
      g.add(B(0.3, 0.06, 0.01, 0x0c0c0e, 0.45, 1.55, D + 0.002, { ink: false }));
      g.add(B(0.36, 0.03, 0.06, 0x9c9a92, 0.45, 1.505, D + 0.03));
      if (o.watch) g.add(glowBox(0xcfd6da, 0.012, 0.008, 0.002, 0.45, 1.555, D + 0.004));
      return g;
    },
  });

  R('paulownia-tree', {
    name: '오동나무', room: '6 해방치료장(한가운데 다섯 그루)', kind: 'floor', size: [6.05, 8.85, 4.7],
    desc: '치료장 한가운데의 오동나무 5그루(다섯~여섯 그루). 7월엔 푸른 잎, 9월엔 군데군데 마르고, 10월 19일엔 누런 마른 잎 — 치료장을 만든 뒤 시들어 「凶い前兆」, 11월 밤엔 잎이 하나도 없이 별빛 아래 기묘한 가지(구간 6·10·11·14). 正木의 눈엔 오늘 치료장에 「枯れ葉をつけた桐の木が五六本立っているきり」. 높이 8.6m, 줄기 지름 32cm, 위로 갈라진 굵은 가지, 큰 하트형 잎 덩어리(고증 추정). 상태: o.season = "autumn"(기본, 누런 마른 잎) / "summer"(푸른 잎) / "bare"(잎 없음).',
    build: (o = {}) => {
      // 오동나무: 매끈한 회갈색 줄기, 우산처럼 퍼진 넓은 잎 뭉치. 계절에 따라 잎 색·잎 없음
      const season = o.season || 'autumn';
      const leaves = season === 'summer' ? ['#5d7c3a', '#6e8b44', '#54703a'] : ['#9a7a40', '#8a6a34', '#a8894a', '#7c6230'];
      const g = G.Toon.tree({ species: 'paulownia', height: 8.85, width: 6.05, depth: 4.7, seed: o.seed || 19, bare: season === 'bare', leaves });
      if (season === 'autumn') for (let i = 0; i < 9; i++) {   // 떨어진 큰 잎
        const a = i * 0.7, rr = 0.6 + (i % 3) * 0.5;
        const lf = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.01, 0.24), G.Toon.mat(0x8a6a34));
        lf.position.set(Math.cos(a) * rr, 0.005, Math.sin(a) * rr); lf.rotation.y = a; g.add(lf);
      }
      return g;
    },
  });

  const sandMat = (key, seed) => tmat('sand-' + key, 256, 256, (x, w, h) => { x.fillStyle = '#e9e6dc'; x.fillRect(0, 0, w, h); speck(x, w, h, 900, '#a8a294', 1.1, seed, 0.15, 0.4); speck(x, w, h, 300, '#ffffff', 1.1, seed + 1, 0.2, 0.5); });
  R('sand-furrows', {
    name: '기사쿠 노인의 모래 이랑과 심어 둔 것들', room: '6 해방치료장(서쪽 담 옆)', kind: 'floor', size: [1.64, 0.32, 3.1],
    desc: '서쪽 벽돌담 옆, 백발 노인(鉢巻儀作)이 괭이로 갈아 놓은 모래 이랑 — 10월 19일 아침 2이랑 반, 오후엔 반 이랑 더(구간 6·10). 그 가장자리에 주근깨 소녀가 오동 낙엽·솔가지·대나무 조각·기와 조각을 묘목인 줄 알고 정성껏 심었다. 사람은 만들지 않고 그들이 남긴 밭만 둔다. 이랑 폭 30cm·높이 15cm·길이 3m(고증 추정). 상태: o.rows = 2.5(기본) / 3.5, o.bare 면 11월 밤 — 이랑이 무너지고 마른 풀.',
    build: (o = {}) => {
      const g = grp(), rows = o.rows || 2.5, sm = sandMat('furrow', 421), r = rng(422);
      g.add(TB(1.64, 0.03, 3.1, sm, 0, 0.015, 0, { edges: false }));
      if (o.bare) { for (let i = 0; i < 14; i++) g.add(lump(0.2, 0.12 + r() * 0.1, 0.15, 0x8a7a50, (r() - 0.5) * 1.4, 0.06, (r() - 0.5) * 2.8, 423 + i, { amp: 0.6 })); return g; }
      const n = Math.ceil(rows);
      for (let i = 0; i < n; i++) {
        const len = i < Math.floor(rows) ? 3.0 : 1.5 * (rows % 1 ? 1 : 2);
        g.add(M(lumpGeo(0.32, 0.15, len, 430 + i, 1, 0.15), 0xffffff, -0.6 + i * 0.4, 0.105, -1.5 + len / 2, { mat: sm }));
      }
      for (let i = 0; i < 12; i++) {   // 가장자리에 심은 것들
        const zz = -1.4 + i * 0.25, xx = -0.6 + n * 0.4 - 0.15, v = i % 4;
        if (v === 0) g.add(B(0.09, 0.07, 0.012, K.kawara, xx, 0.07, zz, { rz: 0.2 }));   // 기와 조각
        else if (v === 1) g.add(C(0.008, 0.008, 0.3, K.bamboo, xx, 0.17, zz, { rz: (r() - 0.5) * 0.4, seg: 6 }));   // 대나무 조각
        else if (v === 2) g.add(lump(0.08, 0.2, 0.06, 0x3a5a2e, xx, 0.12, zz, 440 + i, { amp: 0.5 }));   // 솔가지
        else g.add(B(0.2, 0.004, 0.16, 0x8a6a34, xx, 0.14, zz, { rx: 1.2, ink: false }));   // 세워 꽂은 오동 잎
      }
      return g;
    },
  });

  R('dug-pits', {
    name: '무덤구멍 같은 구덩이들', room: '6 해방치료장(9월 회상)', kind: 'floor', size: [2.52, 0.25, 2.4],
    desc: '9월 10일, 치료장 곳곳에 무덤구멍 같은 검은 구덩이가 겹겹이 — 청년은 흙만 보면 그 밑에 여자 시체가 있는 듯 괭이로 판다(구간 10). 그가 파낸 것은 라무네 구슬·물고기 척추뼈·고무빗 조각·유리관(`four-treasures`). 판 흙 둔덕과 검은 구덩이 셋(지름 0.5~0.8m, 고증 추정). 상태: o.filled 면 10월의 다시 메운 자리.',
    build: (o = {}) => {
      const g = grp(), sm = sandMat('pits', 451);
      g.add(TB(2.4, 0.02, 2.4, sm, 0, 0.01, 0, { edges: false }));
      [[-0.6, -0.5, 0.4], [0.5, -0.2, 0.32], [-0.1, 0.65, 0.28]].forEach(([xx, zz, rr], i) => {
        if (o.filled) { g.add(disc(rr, 0xd8d2c0, xx, 0.022, zz)); return; }
        g.add(disc(rr, 0x2a2420, xx, 0.021, zz));
        g.add(M(new THREE.TorusGeometry(rr + 0.08, 0.09, 6, 16), 0xffffff, xx, 0.09, zz, { mat: sm, rx: PI / 2, t: 0.006 }));
        g.add(lump(0.5, 0.25, 0.4, K.sandD, xx + rr + 0.25, 0.12, zz + 0.1, 452 + i, { amp: 0.4 }));
      });
      return g;
    },
  });

  R('pitfall-trap', {
    name: '교수실 남창 바로 밑의 함정', room: '6 해방치료장(본관 처마 밑)', kind: 'floor', size: [1.12, 0.26, 1.1],
    desc: '무도광 여학생이 창 바로 밑에 어깨까지 들어갈 모래 구멍를 파고 보루지 왕관과 마른 솔가지로 덮은 작은 함정(구간 11). 10월 19일 감시인 甘粕가 청년을 뒤에서 붙잡았을 때 청년의 한 발이 여기 빠져 둘 다 넘어졌다(호외, 구간 14). 지름 55cm·깊이 1.3m 구멍(o.open 일 때만 바닥 아래로), 솔가지 뚜껑 위 종이 왕관, 둘레 흙(고증 추정). 상태: o.open 이면 뚜껑이 무너져 구멍이 드러난다.',
    build: (o = {}) => {
      const g = grp(), sm = sandMat('trap', 461);
      g.add(M(new THREE.TorusGeometry(0.42, 0.14, 6, 18), 0xffffff, 0, 0.14, 0, { mat: sm, rx: PI / 2, t: 0.006 }));
      g.add(lump(0.45, 0.2, 0.35, K.sandD, 0.3, 0.1, 0.3, 462, { amp: 0.4 }));
      if (o.open) {
        g.add(C(0.28, 0.28, 1.3, 0x2a2420, 0, -0.65, 0, { seg: 16, mat: T.mat(0x3a332c, { side: THREE.BackSide }) }));
        g.add(disc(0.28, 0x14110e, 0, -1.29, 0));
        [0, 1, 2].forEach((i) => g.add(lump(0.3, 0.05, 0.08, 0x4a5a32, -0.2 + i * 0.2, 0.06, -0.3, 463 + i, { amp: 0.5 })));
        return g;
      }
      for (let i = 0; i < 7; i++) g.add(lump(0.5, 0.05, 0.08, i % 2 ? 0x5a5a32 : 0x4a4a2a, 0, 0.06 + (i % 2) * 0.02, -0.24 + i * 0.08, 464 + i, { amp: 0.5, ry: i * 0.5 }));
      const crown = buildCrown(false); crown.position.set(0.05, 0.08, 0.02); crown.rotation.z = 0.35; g.add(crown);
      return g;
    },
  });
  function buildCrown(crushed) {
    const g = grp(), n = 8, R0 = 0.095, cm = tmat('crown-red', 128, 64, (x, w, h) => { x.fillStyle = '#b8a888'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(190,40,40,.82)'; for (let i = 0; i < 60; i++) { x.fillRect(i * 2.2, 0, 2, h); } speck(x, w, h, 80, '#6a1a14', 1.6, 471, 0.2, 0.5); });
    for (let i = 0; i < n; i++) {
      const a = i / n * PI * 2, sq = crushed ? 0.6 : 1;
      const p = ext(shape([[-0.038, 0], [0.038, 0], [0.038, 0.05], [0, 0.11], [-0.038, 0.05]]), 0.002, 0xffffff, Math.cos(a) * R0, 0, Math.sin(a) * R0 * sq, { mat: cm, ry: -a + PI / 2 });
      g.add(p);
    }
    return g;
  }
  R('borugami-crown', {
    name: '붉은 잉크 칠한 보루지 왕관', room: '6 해방치료장', kind: 'hand', size: [0.19, 0.11, 0.19],
    desc: '여왕처럼 걷던 중년 여성이 쓰던 보루지에 붉은 잉크를 칠한 왕관(구간 6). 그녀는 왕관을 떨어뜨린 줄도 모르고 걷고, 무도광 여학생이 주워 창 밑 함정의 뚜껑으로 썼다(구간 11). 10월 19일, 피를 뒤집어쓴 청년은 「無礼者。妾を知らぬか」 한마디에 「アッ。貴女は楊貴妃様」 하고 모래에 무릎을 꿇었다. 회색 판지 띠를 여덟 뾰족으로 오려 붉은 잉크로 얼룩지게 칠함, 지름 19cm(고증 추정). 상태: o.crushed 면 찌그러진 모습.',
    build: (o = {}) => buildCrown(o.crushed),
  });

  R('eaves-paving', {
    name: '본관 처마 밑 포석', room: '6 해방치료장(북쪽, 본관 남벽 밑)', kind: 'floor', size: [1.81, 0.09, 0.84],
    desc: '치료장 북쪽 경계인 본관 처마 밑의 포석 — 10월 19일 감시인 甘粕(유도 4단, 20관)가 청년에게 수차처럼 휘둘리다 함께 넘어져 갈비뼈를 부딪쳐 정신을 잃은 곳(호외, 구간 14). 화강암 판석 1.82×0.6m 두 장, 낙숫물 자갈 줄(고증 추정). 피 흔적은 넣지 않는다.',
    build: () => {
      const g = grp(), gm = graniteMat();
      [-0.455, 0.455].forEach((xx) => g.add(TB(0.9, 0.08, 0.6, gm, xx, 0.04, -0.15)));
      for (let i = 0; i < 18; i++) g.add(BL(0.025 + (i % 3) * 0.006, i % 2 ? 0x8a867c : 0x6e6a62, -0.85 + i * 0.1, 0.03, 0.3 + (i % 2) * 0.05, { ink: false }));
      return g;
    },
  });

  R('kuwa-hoe', {
    name: '날끝이 물결처럼 닳은 괭이', room: '6 해방치료장', kind: 'hand', size: [1.31, 0.05, 0.2],
    desc: '소사가 뱀을 잡고 두고 간 괭이 — 7월 7일 正木가 맨손으로 모래를 파는 청년에게 준 것, 9월엔 날끝이 물결처럼 얇게 닳아 은처럼 번쩍(구간 10). 10월엔 노인이 쓰고, 청년은 「あれは僕の鍬なのです」. 正木의 말로 「精神科学応用の爆弾の導火線」 — 정오 오포에 노인이 이 괭이를 놓는 순간이 매일 반복되는 타이머. 唐의 呉青秀가 기녀를 죽인 괭이와 겹친다. 이 소품엔 피를 넣지 않는다(자루의 검은 손때만, 배려). 참나무 자루 1.1m, 무쇠 平鍬 날 24×18cm(고증 추정). 상태: o.new 면 닳기 전(7월), 기본은 닳은 모습.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.018, 0.02, 1.1, 0x9a7a52, -0.05, 0.022, 0, { rz: PI / 2, seg: 10 }));
      g.add(C(0.0205, 0.0205, 0.18, 0x3a2c20, -0.48, 0.022, 0, { rz: PI / 2, seg: 10, t: 0.002 }));   // 검은 손때
      g.add(B(0.06, 0.05, 0.05, K.iron, 0.52, 0.03, 0));
      const blade = shape(o.new ? [[0, -0.09], [0.2, -0.1], [0.2, 0.1], [0, 0.09]] : [[0, -0.09], [0.14, -0.1], [0.155, -0.06], [0.145, -0.02], [0.16, 0.02], [0.148, 0.06], [0.155, 0.1], [0, 0.09]]);
      g.add(ext(blade, 0.006, K.iron, 0.55, 0.005, 0, { rx: -PI / 2 }));
      if (!o.new) g.add(ext(shape([[0.12, -0.1], [0.155, -0.06], [0.145, -0.02], [0.16, 0.02], [0.148, 0.06], [0.155, 0.1], [0.12, 0.09]]), 0.0062, K.silver, 0.55, 0.0049, 0, { rx: -PI / 2, ink: false }));
      return centerXZ(g);
    },
  });

  R('four-treasures', {
    name: '더러운 손수건에 싼 네 가지 ‘보물’', room: '6 해방치료장(9월 회상)', kind: 'hand', size: [0.12, 0.07, 0.1],
    desc: '9월 10일, 正木가 청년의 품에서 빼낸 더러운 손수건 꾸러미 — 파란 라무네 구슬, 큰 물고기 척추뼈, 빨간 고무빗 조각, 새끼손가락만 한 유리관 부러진 것. 청년의 눈엔 「青琅玕の玉と、水晶の管と、人間の骨と、珊瑚の櫛」 = 천 년 전 黛夫人의 장신구(구간 10). "그 사람 눈에 보이는 이름으로 바꾸기" 퍼즐. 실제 물건 크기, 때 묻은 무명 손수건 30cm 각(고증 추정). 상태: o.open 이면 손수건을 펼친다.',
    build: (o = {}) => {
      const g = grp(), hm = tmat('dirty-hanky', 64, 64, (x, w, h) => { x.fillStyle = '#d8d2c0'; x.fillRect(0, 0, w, h); speck(x, w, h, 120, '#7a6a50', 3, 481, 0.1, 0.35); x.strokeStyle = 'rgba(90,110,140,.5)'; x.strokeRect(3, 3, w - 6, h - 6); });
      if (!o.open) { g.add(lump(0.12, 0.05, 0.1, 0xffffff, 0, 0.025, 0, 482, { mat: hm, amp: 0.3, detail: 1 })); g.add(lump(0.05, 0.03, 0.04, 0xffffff, 0.02, 0.05, 0, 483, { mat: hm, amp: 0.4 })); return g; }
      g.add(B(0.3, 0.002, 0.3, 0xffffff, 0, 0.001, 0, { mat: hm, ink: false }));
      g.add(BL(0.009, 0xffffff, -0.07, 0.011, -0.05, { mat: gmat(0x5a9ab8, 0.75) }));   // 라무네 구슬
      g.add(lump(0.05, 0.025, 0.045, 0xe8e0cc, 0.05, 0.014, -0.05, 484, { amp: 0.25 })); g.add(C(0.008, 0.008, 0.03, 0xe8e0cc, 0.05, 0.02, -0.05, { seg: 8 }));   // 물고기 척추뼈
      g.add(B(0.06, 0.006, 0.022, 0xb8302a, -0.05, 0.005, 0.06, { ry: 0.4 }));   // 빨간 고무빗 조각
      for (let i = 0; i < 6; i++) g.add(B(0.003, 0.004, 0.012, 0xa8282a, -0.072 + i * 0.008, 0.004, 0.078 + i * 0.0035, { ry: 0.4, ink: false }));
      g.add(C(0.004, 0.004, 0.045, 0xffffff, 0.06, 0.006, 0.05, { rz: PI / 2, ry: -0.6, seg: 8, mat: gmat(0xe0eef0, 0.5) }));   // 부러진 유리관
      return g;
    },
  });

  R('black-pine', {
    name: '곰솔(소나무숲 한 그루)', room: '2 외랑 / 5 교수실 창밖 / 6 해방치료장 밖 / 8 법의학교실 뒤 숲', kind: 'floor', size: [5.45, 10.92, 5.5],
    desc: '九大 구내외를 묻은 한 줄기 소나무숲 — 외랑 너머 짙은 초록, 교수실 북·서창을 덮은 가지, 치료장은 「緑の波」 가운데의 상자, 법의학교실 뒤 숲엔 실험동물 우리(구간 2·6·7). 箱崎 해안의 곰솔(クロマツ), 높이 11m, 바닷바람에 기운 줄기, 층층의 짙은 잎 덩어리(고증 추정). 상태: o.lean 기울기(라디안).',
    build: (o = {}) => {
      const g = grp(), lean = o.lean == null ? 0.12 : o.lean, bark = woodMat('pine-bark', '#4e4236', 491), r = rng(492);
      const top = [Math.sin(lean) * 6, 7.5, 0];
      g.add(tube([[0, 0, 0], [top[0] * 0.3, 2.5, 0.1], [top[0] * 0.7, 5.2, -0.1], top], 0.17, 0x4e4236, { ts: 20, rs: 8, mat: bark }));
      for (let i = 0; i < 6; i++) {
        const y = 5.0 + i * 0.95, a = i * 2.1, len = 1.6 + r() * 1.0, bx = top[0] * (y / 7.5), ex = bx + Math.cos(a) * len, ez = Math.sin(a) * len;
        g.add(tube([[bx, y - 0.4, 0], [ex * 0.8, y, ez * 0.8], [ex, y + 0.2, ez]], 0.05, 0x4e4236));
        g.add(lump(2.0 - i * 0.12, 0.7, 1.6 - i * 0.1, i % 2 ? K.leafD : 0x2e3e28, ex, y + 0.45, ez, 493 + i, { amp: 0.4, detail: 1 }));
      }
      g.add(lump(1.6, 1.0, 1.5, K.leafD, top[0], 10.4, 0, 499, { amp: 0.4, detail: 1 }));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 7. 재연 꿈 — 姪浜 呉家 三番土蔵(大正15년 4월 25~26일)과 如月寺 方丈
  // ======================================================================
  const shikkuiMat = (key, seed) => tmat('shikkui-' + key, 256, 256, (x, w, h) => { const r = rng(seed); x.fillStyle = '#e3dfd4'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#8e877b', 1.3, seed, 0.03, 0.1); for (let i = 0; i < 14; i++) { const gx = r() * w, g2 = x.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(80,76,68,0)'); g2.addColorStop(0.3, `rgba(80,76,68,${0.06 + r() * 0.1})`); g2.addColorStop(1, 'rgba(80,76,68,0)'); x.fillStyle = g2; x.fillRect(gx, 0, 3 + r() * 12, h); } });
  const kawaraMat = () => tmat('kawara', 256, 256, (x, w, h) => { x.fillStyle = '#4a4d51'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const g2 = x.createLinearGradient(i * 16, 0, i * 16 + 16, 0); g2.addColorStop(0, '#45484c'); g2.addColorStop(0.5, '#6a6d72'); g2.addColorStop(1, '#3a3c40'); x.fillStyle = g2; x.fillRect(i * 16, 0, 16, h); } for (let j = 0; j < 12; j++) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, j * 22, w, 3); } speck(x, w, h, 80, '#a8a46a', 3, 501, 0.1, 0.3); });
  const copperMat = () => tmat('copper-door', 128, 128, (x, w, h) => { x.fillStyle = '#6e4a32'; x.fillRect(0, 0, w, h); speck(x, w, h, 160, '#5f8a78', 5, 502, 0.2, 0.6); for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(30,20,14,.4)'; x.fillRect(0, i * 32, w, 2); x.fillRect(i * 32, 0, 2, h); } speck(x, w, h, 60, '#2a1c14', 1.5, 503, 0.3, 0.6); });
  R('dozo-exterior', {
    name: '3번 흙벽 창고 외관(북향 창의 동판 문짝)', room: '7 姪浜 呉家 三番土蔵', kind: 'floor', size: [6.26, 6.95, 4.45],
    desc: '「三ツ並んだ土蔵」의 맨 오른쪽, 새 별채 앞의 三番土蔵(구간 9). 보리 수확기까지 빈 창고(농기구). 정문 土戸는 안에서 잠겼고(열쇠는 청년이 지녔다), 북향 2층 창의 銅張り 문짝가 열려 불빛이 샜다. 八代子가 안채 판벽의 1칸 반 사다리를 창 밑에 세워 들여다봤다. 2間×3間 2층 土蔵(3.64×5.46m), 흰 漆喰, 아래 1m 焼杉 腰板, 기와 맞배지붕과 鬼瓦, 정문 観音開き 土戸와 그 안 板戸, 북창 0.75×0.75m 쇠창살과 동판 관음문(고증 추정). 앞(+z)이 정문, 뒤(−z)가 북창. 상태: o.shutter 면 북창 동판 문이 열린다, o.lit 이면 창 안에 촛불빛, o.door 면 정문 土戸가 열린다, o.num 으로 정문 위 번호(기본 3).',
    build: (o = {}) => {
      const g = grp(), L = 5.46, Wd = 3.64, H = 5.0, sm = shikkuiMat('kura', 511), ym = boardMat('yakisugi', '#2b2622', 9, { lap: true });
      [-1, 1].forEach((s) => { g.add(TB(L, H, 0.3, sm, 0, 0.4 + H / 2, s * (Wd / 2 - 0.15))); g.add(TB(0.3, H, Wd - 0.6, sm, s * (L / 2 - 0.15), 0.4 + H / 2, 0)); });
      g.add(B(L + 0.2, 0.4, Wd + 0.2, 0x8a867c, 0, 0.2, 0));   // 기단 돌
      [-1, 1].forEach((s) => { g.add(TB(L + 0.04, 1.0, 0.03, ym, 0, 0.9, s * (Wd / 2 + 0.015))); g.add(TB(0.03, 1.0, Wd + 0.04, ym, s * (L / 2 + 0.015), 0.9, 0)); });
      g.add(B(L + 0.1, 0.12, Wd + 0.1, 0xd5cfbf, 0, 0.4 + H - 0.06, 0));
      const rise = 1.1, half = Wd / 2 + 0.38, sl = Math.hypot(half, rise), ang = Math.atan2(rise, half);
      [-1, 1].forEach((s) => g.add(TB(L + 0.7, 0.12, sl, kawaraMat(), 0, 0.4 + H + rise / 2 + 0.05, s * half / 2, { rx: s * ang })));
      g.add(B(L + 0.7, 0.22, 0.26, K.kawaraD, 0, 0.4 + H + rise + 0.1, 0));
      [-1, 1].forEach((s) => { g.add(ext(shape([[-0.3, 0], [0.3, 0], [0.24, 0.3], [0, 0.45], [-0.24, 0.3]]), 0.12, K.kawaraD, s * (L / 2 + 0.33), 0.4 + H + rise, -0.06, { ry: PI / 2 })); });
      [-1, 1].forEach((s) => g.add(ext(shape([[-Wd / 2 - 0.05, 0], [Wd / 2 + 0.05, 0], [0, rise + 0.02]]), 0.25, 0xe3dfd4, s * (L / 2 - 0.125), 0.4 + H, 0, { ry: PI / 2, mat: sm })));   // 박공 벽
      // 정문(+z): 두꺼운 土戸 관음문
      const dw = 1.2, dh = 1.9, fz = Wd / 2;
      g.add(B(dw + 0.4, dh + 0.35, 0.18, 0xd8d2c4, 0, 0.4 + (dh + 0.35) / 2, fz + 0.09));
      g.add(B(dw, dh, 0.02, 0x2a2622, 0, 0.4 + dh / 2, fz + 0.185, { ink: false }));
      [-1, 1].forEach((s) => { const p = piv(g, s * dw / 2, 0.4, fz + 0.2, { ry: o.door ? s * 1.9 : 0 }); p.add(B(dw / 2, dh, 0.16, 0xe3dfd4, -s * dw / 4, dh / 2, 0.08, { mat: sm })); [0.4, 1.5].forEach((y) => p.add(B(0.06, 0.06, 0.04, K.iron, -s * 0.06, y, 0.17))); });
      g.add(B(0.18, 0.18, 0.02, 0x1a1a1a, 0, 0.4 + dh + 0.5, fz + 0.03, { ink: false }));
      g.add(S(0.16, 0.16, tex('kura-num-' + (o.num || 3), 64, 64, (x, w, h) => { x.fillStyle = '#e3dfd4'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1614'; x.font = `bold 48px ${FB}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(['', '1', '2', '3'][o.num || 3] || '3', w / 2, h / 2); }), 0, 0.4 + dh + 0.5, fz + 0.041));
      // 북창(−z, 2층)
      const wy = 0.4 + 3.6, wz = -Wd / 2;
      g.add(B(0.95, 0.95, 0.2, 0xd8d2c4, 0, wy, wz - 0.1));
      g.add(B(0.75, 0.75, 0.02, o.lit ? 0xffffff : 0x1a1614, 0, wy, wz - 0.19, { mat: o.lit ? lmat(0xf2b544) : T.mat(0x1a1614), ink: false }));
      for (let i = 0; i < 5; i++) g.add(C(0.012, 0.012, 0.75, K.iron, -0.3 + i * 0.15, wy, wz - 0.2, { seg: 6 }));
      [-1, 1].forEach((s) => { const p = piv(g, s * 0.4, wy - 0.4, wz - 0.2, { ry: o.shutter ? -s * 1.9 : 0 }); p.add(B(0.4, 0.8, 0.06, 0xffffff, -s * 0.2, 0.4, -0.03, { mat: copperMat() })); });
      return g;
    },
  });

  R('ikkenhan-ladder', {
    name: '1칸 반 사다리', room: '7 姪浜 呉家 三番土蔵(북창 밑)', kind: 'floor', size: [0.45, 2.65, 0.76],
    desc: '八代子가 안채 판벽에서 떼어 와 三番土蔵 북창 밑에 세운 1칸 반 사다리(구간 9). 仙五郎가 꼭대기에서 창 안을 들여다보다 떨어져 허리를 다쳤다. 길이 2.73m 杉 통나무 두 줄에 디딤대 9개, 끈 묶음(고증 추정). 기본은 벽에 기댄 자세(75°, 기댄 쪽이 −z). 상태: o.lean 기울기(라디안, 기본 0.26), o.flat 이면 판벽에 걸어 둔 모습처럼 눕혀 둔다.',
    build: (o = {}) => {
      const g = grp(), L = 2.73, lean = o.flat ? PI / 2 : (o.lean == null ? 0.26 : o.lean), p = piv(g, 0, 0, 0.35, { rx: -lean });
      [-1, 1].forEach((s) => p.add(C(0.028, 0.032, L, K.sugi, s * 0.19, L / 2, 0, { seg: 8 })));
      for (let i = 0; i < 9; i++) { const y = 0.3 + i * 0.29; p.add(C(0.017, 0.017, 0.4, K.sugiD, 0, y, 0, { rz: PI / 2, seg: 6 })); [-1, 1].forEach((s) => p.add(C(0.033, 0.033, 0.03, 0xb8a070, s * 0.19, y, 0, { seg: 8, ink: false }))); }
      return centerXZ(g);
    },
  });

  R('stepping-stones', {
    name: '마당 징검돌과 모래', room: '7 姪浜 呉家(별채 → 안채 → 土蔵)', kind: 'floor', size: [2.6, 0.12, 0.83],
    desc: '새벽 가랑비 속 별채에서 안채로 이어진 징검돌, 안채 奥座敷 戸袋 쪽 덧문 1장이 열리고 모래 묻은 게다 자국(구간 9). 청년과 모요코가 이 길로 土蔵에 갔다. 화강암 징검돌 넷(지름 45~60cm), 젖은 모래와 朴歯 게다 자국(고증 추정).',
    build: () => {
      const g = grp(), gm = graniteMat();
      g.add(TB(2.6, 0.02, 0.8, tmat('wet-sand', 128, 64, (x, w, h) => { x.fillStyle = '#b9b0a0'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#6a6458', 1.2, 521, 0.15, 0.4); x.fillStyle = 'rgba(60,54,46,.55)'; [[18, 40], [44, 22], [74, 44], [100, 24]].forEach(([a, b]) => { x.fillRect(a, b, 4, 9); x.fillRect(a + 7, b, 4, 9); }); }), 0, 0.01, 0, { edges: false }));
      [[-0.95, 0.05, 0.5], [-0.3, -0.12, 0.58], [0.35, 0.08, 0.46], [0.98, -0.06, 0.55]].forEach(([xx, zz, d], i) => g.add(M(new THREE.CylinderGeometry(d / 2, d / 2 + 0.02, 0.1, 9), 0xffffff, xx, 0.07, zz, { mat: gm, ry: i })));
      return g;
    },
  });

  const plankMat = (key, seed) => boardMat(key, '#7a5c3e', 8, {});
  R('dozo-interior', {
    name: '3번 흙벽 창고 2층 안(판자 바닥·들보·북창 안쪽)', room: '7 姪浜 呉家 三番土蔵', kind: 'floor', size: [3.64, 2.4, 5.46],
    desc: '土蔵 2층 — 빈 가마니로 마루 한가운데 네모난 침상을 만들고, 그 앞에 経机, 왼쪽에 놋쇠 촉대와 百匁 초, 오른쪽에 학교용 그림물감과 붓, 한가운데 흰 종이뿐인 두루마리(구간 9). 사다리 위 북창으로 그 광경이 보였다. 판자 바닥, 흙벽 안쪽에 가로 널 덧댐, 굵은 소나무 들보 둘, 계단 구멍(남동쪽), 북창 안쪽 쇠창살(고증 추정). 2층 바닥이 y=0, 북창이 −z 벽 가운데. 상태: o.shutter 면 북창 동판 문이 열려 바깥 빛.',
    build: (o = {}) => {
      const g = grp(), W = 3.64, L = 5.46, H = 2.3, pm = boardMat('kura-floor', '#7a5c3e', 8, {}), wm = boardMat('kura-wall', '#8a6c48', 6, { horiz: true, weather: true });
      g.add(TB(W, 0.04, L - 1.0, pm, 0, 0.02, -0.5));
      g.add(TB(W - 0.9, 0.04, 1.0, pm, -0.45, 0.02, L / 2 - 0.5));   // 계단 구멍 옆
      [-1, 1].forEach((s) => g.add(TB(0.04, H, L, wm, s * (W / 2 - 0.02), H / 2, 0)));
      g.add(TB(W, H, 0.04, wm, 0, H / 2, L / 2 - 0.02));
      // 북벽(−z) — 창 0.75 각, 바닥에서 0.9
      const wy = 0.9, ws = 0.75;
      g.add(TB((W - ws) / 2, H, 0.04, wm, -(ws / 2 + (W - ws) / 4), H / 2, -L / 2 + 0.02));
      g.add(TB((W - ws) / 2, H, 0.04, wm, ws / 2 + (W - ws) / 4, H / 2, -L / 2 + 0.02));
      g.add(TB(ws, wy, 0.04, wm, 0, wy / 2, -L / 2 + 0.02)); g.add(TB(ws, H - wy - ws, 0.04, wm, 0, wy + ws + (H - wy - ws) / 2, -L / 2 + 0.02));
      for (let i = 0; i < 5; i++) g.add(C(0.012, 0.012, ws, K.iron, -0.3 + i * 0.15, wy + ws / 2, -L / 2 + 0.03, { seg: 6 }));
      g.add(B(ws, ws, 0.01, 0xffffff, 0, wy + ws / 2, -L / 2 - 0.005, { mat: o.shutter ? lmat(0x8a9aa8) : T.mat(0x2a201a), ink: false }));
      [-1.2, 1.2].forEach((zz) => g.add(B(W, 0.22, 0.2, 0x5a4632, 0, H - 0.11, zz)));   // 들보
      g.add(B(0.2, 0.2, L, 0x5a4632, 0, H + 0.1 - 0.05, 0));
      return g;
    },
  });

  R('dozo-stair', {
    name: '흙벽 창고의 가파른 계단과 촛농', room: '7 姪浜 呉家 三番土蔵', kind: 'floor', size: [0.85, 2.68, 1.81],
    desc: '아래층 마루 입구에서 2층으로 오르는 가파른 계단 — 신문지 옆에서부터 촛농이 가파른 계단 위까지 점점이(구간 10, 비고 イ). 모요코가 초를 들고 올라간 길. 층고 2.6m, 디딤판 11장, 폭 0.75m의 杉 箱階段식 가파른 계단, 하얀 촛농 점(고증 추정). 아래가 +z. 상태: o.drips = false 면 촛농 없음.',
    build: (o = {}) => {
      const g = grp(), n = 11, rise = 2.6 / (n + 1), run = 0.15, L = n * run, Wd = 0.75, sm = woodMat('kura-stair', '#7a5c3e', 531);
      for (let i = 0; i < n; i++) {
        const y = (i + 1) * rise, z = L / 2 - (i + 0.5) * run;
        g.add(TB(Wd, 0.03, run + 0.03, sm, 0, y - 0.015, z));
        if (o.drips !== false && i % 2 === 0) [0, 1].forEach((k) => g.add(C(0.006 + k * 0.002, 0.008, 0.003, 0xf2ecd8, -0.12 + k * 0.18 + (i % 3) * 0.03, y + 0.0015, z + 0.02 - k * 0.03, { seg: 8, ink: false })));
      }
      const ang = Math.atan2(2.6, L), sl = Math.hypot(2.6, L);
      [-1, 1].forEach((s) => g.add(B(0.05, 0.22, sl - 0.04, K.sugiD, s * (Wd / 2 + 0.025), 1.38, 0, { rx: ang })));
      return g;
    },
  });

  R('newspaper-footwear', {
    name: '신문지 위의 굽 높은 게다와 빨간 코르크 조리', room: '7 姪浜 呉家 三番土蔵(아래층 마루 입구)', kind: 'floor', size: [0.67, 0.1, 0.53],
    desc: '현장 검사(4월 26일 오전 10시 반): 아래층 마루 입구에 깐 낡은 신문지 위에 청년의 朴歯 게다 자국과 모요코의 외출용 빨간 코르크 조리가 가지런히 놓였다(구간 10, 비고 イ) — 둘이 함께, 다투지 않고 올라갔다는 단서. 신문지 두 장, 朴 굽 게다(24cm), 빨간 코르크 바닥 조리(22cm, 고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.66, 0.002, 0.5, 0xffffff, 0, 0.001, 0, { mat: newsMat(), ink: false }));
      g.add(B(0.5, 0.002, 0.4, 0xffffff, 0.06, 0.003, 0.03, { mat: newsMat(), ry: 0.2, ink: false }));
      [-1, 1].forEach((s) => { const x0 = -0.15 + s * 0.06; g.add(B(0.1, 0.022, 0.24, 0xc8a676, x0, 0.075, 0)); [-0.07, 0.07].forEach((zz) => g.add(B(0.09, 0.05, 0.022, 0xd8c8a0, x0, 0.03, zz))); g.add(tube([[x0 - 0.035, 0.087, 0.03], [x0, 0.1, -0.08], [x0 + 0.035, 0.087, 0.03]], 0.004, 0x2a2030)); });
      [-1, 1].forEach((s) => { const x0 = 0.16 + s * 0.055; g.add(B(0.085, 0.03, 0.22, 0xa83a30, x0, 0.019, 0.02)); g.add(B(0.08, 0.006, 0.21, 0xe8dcc8, x0, 0.037, 0.02)); g.add(tube([[x0 - 0.03, 0.04, 0.05], [x0, 0.055, -0.06], [x0 + 0.03, 0.04, 0.05]], 0.005, 0xa82a3a)); });
      return g;
    },
  });

  const kamasuMat = () => tmat('kamasu', 128, 128, (x, w, h) => { x.fillStyle = '#c3ad72'; x.fillRect(0, 0, w, h); for (let i = 0; i < h; i += 3) { x.fillStyle = i % 6 ? 'rgba(120,96,50,.35)' : 'rgba(235,220,170,.3)'; x.fillRect(0, i, w, 2); } for (let i = 0; i < w; i += 16) { x.fillStyle = 'rgba(90,70,40,.4)'; x.fillRect(i, 0, 2, h); } });
  const nemakiMat = () => tmat('nemaki', 256, 256, (x, w, h) => { x.fillStyle = '#7a3a5a'; x.fillRect(0, 0, w, h); const r = rng(541); for (let i = 0; i < 40; i++) { const cx = r() * w, cy = r() * h; x.fillStyle = ['#e8c8a0', '#c8a64a', '#e8e0d0'][i % 3]; for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; x.beginPath(); x.ellipse(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6, 5, 3, a, 0, 7); x.fill(); } } });
  R('akigamasu-bed', {
    name: '빈 가마니 침상과 펼친 잠옷·빨간 속치마', room: '7 姪浜 呉家 三番土蔵(2층 한가운데)', kind: 'floor', size: [0.96, 0.32, 1.86],
    desc: '2층 구석의 「空叺」를 모아 마루 한가운데 만든 네모난 침상, 그 위에 모요코의 화려한 잠옷과 빨간 속치마(ゆもじ)를 펼쳐 덮었다(구간 9). 원작에선 그 위에 그녀가 누워 있었지만 **이 소품은 비어 있다** — 펼친 옷만(배려). 짚 가마니(叺, 90×60cm) 여섯을 두 겹으로, 꽃무늬 메린스 잠옷, 붉은 무명 속치마(고증 추정).',
    build: () => {
      const g = grp(), km = kamasuMat();
      for (let l = 0; l < 2; l++) for (let i = 0; i < 3; i++) g.add(TB(0.92, 0.12, 0.6, km, (l ? 0.02 : 0), 0.06 + l * 0.12, -0.6 + i * 0.6 + (l ? 0.03 : 0), { ry: (i - 1) * 0.03 }));
      g.add(M(lumpGeo(0.95, 0.06, 1.7, 542, 1, 0.12), 0xffffff, 0, 0.27, 0.02, { mat: nemakiMat() }));
      g.add(lump(0.6, 0.04, 0.5, 0xb03a30, 0.1, 0.3, 0.45, 543, { amp: 0.25 }));
      return g;
    },
  });

  R('old-kyozukue', {
    name: '낡은 경상', room: '7 姪浜 呉家 三番土蔵(침상 앞)', kind: 'floor', size: [0.66, 0.3, 0.32],
    desc: '안채 방에서 가져온 낡은 経机(구간 9). 왼쪽 끝에 놋쇠 촉대와 百匁 초, 위 가운데에 婦人の体臭ある四ツ折の半紙 10여 장(八代子가 두루마리 자리에 펼쳐 둔 휴지), 밑에 새 초 세 자루와 성냥갑(비고 イ). 검은 칠이 닳은 경상 60×30cm, 높이 30cm, 말린 다리(고증 추정).',
    build: () => {
      const g = grp(), lm = woodMat('kyozukue', '#2a1a14', 551, { paint: '#231a16', chip: '#6a4a32' });
      g.add(TB(0.62, 0.025, 0.3, lm, 0, 0.2875, 0));
      [-1, 1].forEach((s) => { g.add(TB(0.03, 0.03, 0.32, lm, s * 0.3, 0.29, 0)); g.add(ext(shape([[0, 0], [s * 0.04, 0], [s * 0.04, 0.2], [s * 0.07, 0.26], [0.0, 0.275]]), 0.26, 0x231a16, s * 0.26, 0, -0.13, { mat: lm })); g.add(B(0.08, 0.02, 0.3, 0x231a16, s * 0.26, 0.01, 0, { mat: lm })); });
      return at(g, 0, 0.3, 0);
    },
  });

  R('jibutsu-candlestick', {
    name: '불단의 놋쇠 촛대와 백 돈짜리 초', room: '7 姪浜 呉家 三番土蔵(経机 왼쪽 끝)', kind: 'hand', size: [0.14, 0.62, 0.14],
    desc: '経机 왼쪽에 놓인 持仏의 놋쇠 촉대에 百匁 초 한 자루(구간 9). 현장 검사: 이 초는 점화 후 약 2시간 40분에 꺼졌고, 초 네 자루와 성냥갑의 지문은 전부 모요코 것 — 그녀가 스스로 초를 가져와 불을 켰다(비고 イ). 宗近 의사는 초가 줄어든 정도로 교살 시각을 오전 3~4시로 본다 → "백匁 초 2시간 40분" 시각 역산 퍼즐. 놋쇠 접시 촉대(높이 34cm, 못 모양 심지 꽂이), 和蝋燭 百匁(375g, 길이 27cm, 지름 4.6cm, 위가 굵은 모양, 고증 추정). 상태: o.lit 이면 불꽃, o.burnt 면 2시간 40분 타고 꺼진 짧은 초와 흘러내린 촛농.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.07, 0.002], [0.068, 0.018], [0.03, 0.03], [0.014, 0.05], [0.012, 0.29], [0.02, 0.3], [0.055, 0.31], [0.058, 0.325], [0.016, 0.33], [0.016, 0.34]], K.brass, 0, 0, 0, { seg: 22 }));
      const ch = o.burnt ? 0.17 : 0.27, y0 = 0.34;
      g.add(C(0.023, 0.018, ch, 0xf1ead8, 0, y0 + ch / 2, 0, { seg: 16 }));
      g.add(C(0.0018, 0.0018, 0.015, 0x1a1410, 0, y0 + ch + 0.006, 0, { seg: 5, ink: false }));
      if (o.burnt) { g.add(lump(0.06, 0.05, 0.05, 0xf1ead8, 0.012, y0 + 0.02, 0.0, 561, { amp: 0.4 })); [0, 1, 2].forEach((k) => g.add(C(0.005, 0.007, 0.06 + k * 0.02, 0xf1ead8, Math.cos(k * 2) * 0.022, y0 + ch - 0.04 - k * 0.02, Math.sin(k * 2) * 0.022, { seg: 6, ink: false }))); }
      if (o.lit) { g.add(M(new THREE.SphereGeometry(0.012, 10, 8), 0xffffff, 0, y0 + ch + 0.03, 0, { mat: lmat(0xffc860), ink: false })); g.add(M(new THREE.ConeGeometry(0.008, 0.035, 8), 0xffffff, 0, y0 + ch + 0.055, 0, { mat: lmat(0xfff0b0), ink: false })); }
      return g;
    },
  });

  const matchTex = () => tex('matchbox', 128, 80, (x, w, h) => { x.fillStyle = '#e8d8a8'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a2a22'; x.fillRect(6, 6, w - 12, h - 12); x.fillStyle = '#e8d8a8'; x.beginPath(); x.arc(w / 2, h / 2, 24, 0, 7); x.fill(); x.fillStyle = '#1a3a5a'; x.font = `bold 20px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('성냥', w / 2, h / 2); });
  R('spare-candles-matches', {
    name: '새 백 돈짜리 초 세 자루와 성냥갑', room: '7 姪浜 呉家 三番土蔵(経机 밑)', kind: 'hand', size: [0.27, 0.09, 0.18],
    desc: '経机 밑의 새 百匁 초 3자루와 성냥갑(구간 10, 비고 イ). 지문은 모두 모요코 것. 和蝋燭 셋(길이 27cm)과 다이쇼 시대 大型 성냥갑(그림 상표는 단순화, 고증 추정).',
    build: () => {
      const g = grp();
      [0, 1, 2].forEach((i) => g.add(C(0.023, 0.018, 0.27, 0xf1ead8, 0, 0.023 + (i === 2 ? 0.04 : 0), -0.05 + i * 0.05 - (i === 2 ? 0.025 : 0), { rz: PI / 2, seg: 14 })));
      g.add(B(0.075, 0.022, 0.05, 0xffffff, 0.02, 0.011, 0.07, { mat: T.mat(0xffffff, { map: matchTex() }), ry: 0.3 }));
      g.add(B(0.076, 0.023, 0.006, 0x5a3a2a, 0.02 + Math.sin(0.3) * 0.025, 0.0115, 0.07 + Math.cos(0.3) * 0.025, { ry: 0.3, ink: false }));
      return centerXZ(g);
    },
  });

  R('school-paints', {
    name: '학교용 그림물감과 붓', room: '7 姪浜 呉家 三番土蔵(経机 오른쪽)', kind: 'hand', size: [0.21, 0.01, 0.13],
    desc: '経机 오른쪽의 학교용 그림물감과 붓(구간 9) — 청년이 부패를 「사생」하려던 준비. 다이쇼 시대 소학교용 12색 수채 물감 양철 상자(상표 없음)와 붓 세 자루, 물 접시(고증 추정). 상태: o.open 이면 상자를 열어 물감 칸이 보인다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.18, 0.014, 0.08, 0x3a4a6a, -0.01, 0.007, -0.01));
      if (o.open) { const cols = [0xc8302a, 0xd8a028, 0xe8d840, 0x3a8a3a, 0x2a5aa8, 0x6a3a8a, 0x6a3a20, 0x1a1a1a, 0xe8e8e8, 0xd87a8a, 0x8ab8d8, 0xa8a8a8]; cols.forEach((c, i) => g.add(B(0.022, 0.004, 0.022, c, -0.08 + (i % 6) * 0.028, 0.016, -0.025 + Math.floor(i / 6) * 0.03, { ink: false }))); g.add(B(0.18, 0.012, 0.08, 0xd8d8d0, -0.01, 0.006, -0.1)); }
      [0, 1, 2].forEach((i) => { g.add(C(0.0035, 0.003, 0.17, i === 1 ? 0xa82a22 : 0xc8a676, 0.0, 0.004, 0.045 + i * 0.012, { rz: PI / 2, seg: 6 })); g.add(C(0.0035, 0.001, 0.02, 0x3a2a1a, 0.095, 0.004, 0.045 + i * 0.012, { rz: PI / 2, seg: 6, ink: false })); });
      g.add(C(0.025, 0.022, 0.012, 0xe8e6dc, 0.085, 0.006, -0.03, { seg: 14 }));
      return centerXZ(g);
    },
  });

  R('hanshi-tissues', {
    name: '여자 체취 나는 네 겹 접은 한지 십여 장', room: '7 姪浜 呉家 三番土蔵(経机 위 가운데)', kind: 'hand', size: [0.13, 0.016, 0.17],
    desc: '経机 위 가운데의 婦人の体臭ある四ツ折の半紙 10여 장(구간 10, 비고 イ) — 사법 당국은 이것만 봤다. 실은 八代子가 두루마리를 품에 감추고 그 자리에 자기 휴지(鼻紙)를 펼쳐 둔 것(구간 12). "두루마리 자리 ↔ 반지" 바꿔치기 퍼즐. 네 겹으로 접은 半紙(약 12×17cm) 열네 장, 조금 구겨짐(고증 추정).',
    build: () => {
      const g = grp();
      for (let i = 0; i < 14; i++) g.add(B(0.122, 0.001, 0.165, i % 3 ? 0xefe9da : 0xe8e0cc, (i % 3 - 1) * 0.002, 0.0006 + i * 0.0011, (i % 2) * 0.002, { ry: (i % 5 - 2) * 0.015, ink: i === 13 }));
      g.add(B(0.12, 0.0005, 0.002, 0xc8c0aa, 0, 0.016, 0, { ink: false }));
      return g;
    },
  });

  R('dozo-key', {
    name: '3번 흙벽 창고의 열쇠', room: '7 姪浜 呉家 三番土蔵', kind: 'hand', size: [0.18, 0.01, 0.05],
    desc: '청년이 손에 들고 庭下駄로 내려온 土蔵 「鍵」, 八代子가 빼앗아 그를 별채에 재웠다(구간 9). 정문 土戸는 안에서 잠겨 있었다. 무쇠 土蔵 열쇠(길이 20cm, 고리 머리, 갈고리형 끝 — 海老錠용, 고증 추정).',
    build: () => {
      const g = grp();
      g.add(C(0.005, 0.005, 0.15, K.iron, 0, 0.006, 0, { rz: PI / 2, seg: 8 }));
      g.add(torus(0.016, 0.004, K.iron, -0.085, 0.006, 0, { rx: PI / 2 }));
      g.add(B(0.006, 0.006, 0.035, K.iron, 0.072, 0.006, 0.014)); g.add(B(0.02, 0.006, 0.006, K.iron, 0.064, 0.006, 0.03));
      g.add(B(0.008, 0.008, 0.008, K.rust, 0.02, 0.006, 0.0, { ink: false }));
      return centerXZ(g);
    },
  });

  const sendanMat = () => tmat('sendan', 128, 128, (x, w, h) => { x.fillStyle = '#5a3424'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 16, 571, 'rgba(20,10,6,.35)'); speck(x, w, h, 80, '#2a160e', 1.6, 572, 0.1, 0.3); const r = rng(573); x.strokeStyle = 'rgba(30,16,10,.5)'; x.lineWidth = 2; for (let i = 0; i < 30; i++) { const xx = r() * w, yy = r() * h; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + 6, yy + 3); x.lineTo(xx + 12, yy); x.stroke(); } });   // 톱니·물결 끌 자국
  R('miroku-statue', {
    name: '뇨게쓰지 본존 전단나무 미륵보살 좌상', room: '7 如月寺 方丈(재연 꿈)', kind: 'floor', size: [0.44, 0.67, 0.34],
    desc: '勝空이 뒤뜰 큰 栴檀의 붉은 속살로 새겨 태내에 두루마리를 봉한 본존(구간 9·10). 머리가 크고 몸이 작으며 형상이 괴이, 광배 없음, 輪袈裟, 결가부좌, 미륵인 — 작자의 자상 같기도 하다. 톱니·물결 모양 끌 자국, 바닥 가운데 「勝空」 두 자를 1치 각으로 음각. 목이 옷깃 선에서 「切り嵌め」, 뚜껑부에 풀칠 자국. 속은 깊이 1척·지름 3치 3푼의 원통, 위아래 낡은 솜과 唐紙에 싼 재(가운데가 축 모양으로 움푹, 금실·축 재는 없음). 흔들면 들어 있을 땐 「コトコト」, 비면 빈 손맛(구간 10, 비고 A·B·C). 높이 62cm 좌상(고증 추정 — 원작엔 크기 없음, 공동이 들어갈 몸통으로 정함). 상태: o.open 이면 목을 뽑아 옆에 두고 속 공동과 唐紙 재 꾸러미가 보인다, o.base 면 기울여 바닥의 「勝空」을 보인다.',
    build: (o = {}) => {
      const g = grp(), sm = sendanMat(), wood = 0x5a3424;
      const body = o.base ? piv(g, 0, 0.0, -0.15, { rx: -0.9 }) : g;
      body.add(lump(0.44, 0.16, 0.34, 0xffffff, 0, 0.08, 0, 581, { mat: sm, amp: 0.12, detail: 1 }));   // 결가부좌 무릎
      body.add(C(0.11, 0.14, 0.26, 0xffffff, 0, 0.27, -0.02, { mat: sm, seg: 12 }));   // 작은 몸
      body.add(torus(0.12, 0.012, 0x4a2a1c, 0, 0.32, 0.0, { rx: 1.2, ts: 20 }));   // 輪袈裟
      [-1, 1].forEach((s) => body.add(tube([[s * 0.12, 0.36, 0], [s * 0.16, 0.24, 0.06], [s * 0.05, 0.17, 0.12]], 0.03, wood, { mat: sm })));   // 팔과 미륵인
      body.add(BL(0.03, wood, 0, 0.17, 0.13, { mat: sm }));
      const head = grp(); head.add(lump(0.2, 0.22, 0.19, 0xffffff, 0, 0.11, 0, 582, { mat: sm, amp: 0.1, detail: 1 })); head.add(lump(0.1, 0.07, 0.09, 0x4a2a1c, 0, 0.23, -0.01, 583, { amp: 0.3 })); [-1, 1].forEach((s) => head.add(B(0.03, 0.07, 0.02, 0x4a2a1c, s * 0.1, 0.11, 0.0)));
      if (o.open && !o.base) {
        head.position.set(0.34, 0, 0.12); head.rotation.z = 0.3; g.add(head);
        body.add(C(0.05, 0.05, 0.004, 0x0e0a08, 0, 0.402, -0.02, { seg: 16, ink: false }));   // 경통 모양 구멍
        g.add(lump(0.12, 0.05, 0.1, 0xe8e0cc, -0.32, 0.025, 0.1, 584, { amp: 0.4 }));   // 낡은 솜
        g.add(lump(0.08, 0.045, 0.07, 0xc8b890, -0.3, 0.022, -0.06, 585, { amp: 0.2 })); g.add(B(0.04, 0.006, 0.015, 0x8a7a5a, -0.3, 0.046, -0.06, { ink: false }));   // 唐紙에 싼 재(가운데가 움푹)
      } else { head.position.set(0, 0.4, -0.02); body.add(head); }
      if (o.base) body.add(S(0.12, 0.06, tex('shoku-mei', 128, 64, (x, w, h) => { x.fillStyle = '#5a3424'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a140c'; x.font = `bold 40px ${FB}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('쇼쿠', w / 2, h / 2); }), 0, -0.001, 0, { rx: PI / 2 }));
      return centerXZ(g);
    },
  });

  const engiTex = (open) => tex('engi-' + (open ? 'p' : 'c'), 300, 420, (x, w, h) => {
    if (!open) {
      x.fillStyle = '#3a2a3a'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#2a1a2a', 2, 591, 0.2, 0.5);
      x.fillStyle = '#ece4cc'; x.fillRect(w * 0.62, 30, 64, 280); x.fillStyle = '#16120e'; x.font = `bold 34px ${FB}`; vtext(x, '뇨게쓰지 사적기', w * 0.62 + 32, 52, 30, { gap: 1.02, jit: 0.06, seed: 592 });
      return;
    }
    paperBG(x, w, h, '#e8dec2', 593, { age: 0.35 });
    x.fillStyle = '#16120e';
    for (let c = 0; c < 10; c++) scribble(x, w - 20 - c * 22, 26, h - 26, 15, 594 + c, 'rgba(18,14,12,.75)');
    x.font = `16px ${FB}`; ['일념칭명성', '공덕만세전', '청대산사종', '영득진여월'].forEach((s, i) => vtext(x, s, w - 20 - (10 + i) * 18, 60, 16, { gap: 1.1 }));
    vtext(x, '엔포 7년 7월 7일　잇코', 28, 40, 15, { gap: 1.05 });
  });
  R('nyogetsuji-engi', {
    name: '‘세이타이산 뇨게쓰지 사적기’(절을 연 잇코 스님 수기)', room: '7 如月寺 方丈(재연 꿈)', kind: 'hand', size: [0.18, 0.012, 0.26],
    desc: '若林 조사서의 「第二参考 青黛山如月寺縁起（開山一行上人手記）」 — 呉家 49대 조 虹汀이 두루마리를 「화로에 던져 연기로」 했다는 문어체 기록, 끝에 偈 「一念称名声 功徳万世伝 青黛山寺鐘 迎得真如月」와 延宝7년 7월 7일 一行(구간 9). 呉家 주인 부부가 처음 성묘할 때 사람을 물리고 보여 주는 주지만의 비밀 문서. 그러나 미륵상 속엔 두루마리가 원형 그대로 있었다(縁起의 거짓). 和綴じ 사본 18×26cm, 자주색 표지에 제첨(고증 추정). 상태: o.open 이면 偈가 있는 끝 장을 편다.',
    build: (o = {}) => grp(B(0.18, 0.011, 0.26, 0xe0d6bc, 0, 0.0055, 0), flat(0.178, 0.258, engiTex(o.open), 0, 0.0115, 0), B(0.006, 0.012, 0.003, 0xe8e0c8, 0.08, 0.006, -0.07, { ink: false }), B(0.006, 0.012, 0.003, 0xe8e0c8, 0.08, 0.006, 0.07, { ink: false })),
  });

  R('shumidan', {
    name: '주지 방의 검은 칠 수미단', room: '7 如月寺 方丈(재연 꿈)', kind: 'floor', size: [1.22, 0.94, 0.82],
    desc: '法倫이 달빛과 등명에 의지해 본존을 흔들어 보고 방장으로 안고 온 자리(구간 10). 원작엔 받침의 생김새가 없다 — 검은 칠과 금박 테의 작은 須弥壇, 놋쇠 촉대 한 쌍과 향로를 둔 단(고증 추정). 미륵상(`miroku-statue`)을 그 위에 올린다.',
    build: () => {
      const g = grp(), lm = woodMat('shumidan', '#1a1412', 601, { paint: '#1c1614', chip: '#5a3a2a' });
      g.add(TB(1.2, 0.12, 0.8, lm, 0, 0.06, 0));
      g.add(TB(1.04, 0.5, 0.66, lm, 0, 0.37, 0));
      g.add(TB(1.2, 0.1, 0.8, lm, 0, 0.67, 0));
      [0.12, 0.62, 0.72].forEach((y) => g.add(B(1.22, 0.012, 0.82, K.gold, 0, y, 0, { ink: false })));
      [-1, 1].forEach((s) => g.add(lathe([[0, 0], [0.045, 0.002], [0.02, 0.03], [0.008, 0.06], [0.008, 0.2], [0.03, 0.21], [0.01, 0.22]], K.brass, s * 0.45, 0.72, 0.25, { seg: 14 })));
      g.add(lathe([[0, 0], [0.06, 0.005], [0.075, 0.05], [0.07, 0.07]], K.brassD, 0, 0.72, 0.28, { seg: 16 }));
      return g;
    },
  });

  // ======================================================================
  // 8. 법의학교실 해부실·천장 속·지하 시체냉장실(4월 26/27일 밤, 正木가 천장에서 엿본 「영화」)
  //    시신·해부 장면은 만들지 않는다: 빈 해부대, 덮은 관, 닫힌 서랍, 장부와 염료와 도구만.
  // ======================================================================
  const marbleMat = () => tmat('marble', 256, 256, (x, w, h) => {
    x.fillStyle = '#ddd6c4'; x.fillRect(0, 0, w, h);
    const r = rng(611); x.strokeStyle = 'rgba(150,140,120,.35)'; x.lineWidth = 1.2;
    for (let i = 0; i < 14; i++) { x.beginPath(); let xx = r() * w, yy = r() * h; x.moveTo(xx, yy); for (let k = 0; k < 6; k++) { xx += (r() - 0.3) * 50; yy += (r() - 0.5) * 30; x.lineTo(xx, yy); } x.stroke(); }
    speck(x, w, h, 200, '#a89c80', 2.4, 612, 0.05, 0.16);
    const g2 = x.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.6); g2.addColorStop(0, 'rgba(160,150,120,.18)'); g2.addColorStop(1, 'rgba(160,150,120,0)'); x.fillStyle = g2; x.fillRect(0, 0, w, h);   // 오래 써서 찌든 野白色
  });
  R('marble-autopsy-table', {
    name: '타원형 흰 대리석 해부대(빈 것)', room: '8 법의학교실 해부실', kind: 'floor', size: [2.1, 0.95, 0.9],
    desc: '방 한가운데 타원형 흰 대리석 해부대 — 오래 써서 「野白色」으로 찌들었고, 검은 검은 凹자형 나무 베개가 놓였다(구간 7). 이 소품은 **비어 있다**(배려). 길이 2.1m·폭 0.82m 타원 상판(두께 8cm, 가장자리 홈과 배수구), 무쇠 받침 기둥과 십자 발, 배수관(고증 추정). 상태: o.wet 이면 막 씻어 낸 젖은 상판(물빛 반사).',
    build: (o = {}) => {
      const g = grp(), H = 0.86, mm = marbleMat();
      const top = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.08, 40), mm); top.scale.set(1.05, 1, 0.41); top.position.y = H - 0.04; T.ink(top, 0.006, false); top.castShadow = true; top.receiveShadow = true; g.add(top);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.018, 6, 48), T.mat(0xc5bda8)); rim.rotation.x = PI / 2; rim.scale.set(1.0, 0.38, 1); rim.position.y = H + 0.002; g.add(rim);
      g.add(C(0.03, 0.03, 0.004, 0x2a2622, 0.85, H + 0.001, 0, { seg: 12, ink: false }));   // 배수구
      g.add(C(0.12, 0.16, H - 0.12, K.iron, 0, (H - 0.12) / 2 + 0.04, 0, { seg: 16 }));
      [0, PI / 2].forEach((a) => g.add(B(0.9, 0.06, 0.12, K.iron, 0, 0.03, 0, { ry: a })));
      g.add(C(0.02, 0.02, 0.7, K.ironD, 0.85, H - 0.4, 0, { seg: 8 }));
      g.add(ext(shape([[-0.12, 0], [0.12, 0], [0.12, 0.09], [0.06, 0.09], [0.04, 0.05], [-0.04, 0.05], [-0.06, 0.09], [-0.12, 0.09]]), 0.12, 0x1a1614, -0.82, H, -0.06, { ry: PI / 2 }));   // 검은 凹자 나무 베개
      if (o.wet) g.add(B(1.6, 0.002, 0.5, 0xffffff, 0, H + 0.003, 0, { mat: gmat(0xcfe0e4, 0.35), ink: false }));
      return g;
    },
  });

  R('nickel-sterilizer', {
    name: '니켈 도금 원통형 탕비기', room: '8 법의학교실 해부실(왼쪽)', kind: 'floor', size: [0.55, 1.77, 0.5],
    desc: '화면 왼쪽의 키 큰 니켈 도금 원통형 탕비기 — 중세 사원이나 감옥 탑의 모형 같은 무수한 창에서 수증기를 뿜고, 어둠 속에서 「シイ――イン」 하고 물 끓는 소리(구간 7). 다이쇼 시대 병원 증기 소독기: 지름 46cm 니켈 도금 원통 3단, 층마다 작은 창살 창, 둥근 지붕과 증기 꼭지, 무쇠 다리 넷, 가스 버너(고증 추정). 상태: o.steam 이면 창마다 김, o.lit 이면 버너 불빛.',
    build: (o = {}) => {
      const g = grp(), r0 = 0.23;
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(C(0.015, 0.02, 0.25, K.iron, sx * 0.18, 0.125, sz * 0.18, { seg: 8 }))));
      g.add(C(0.2, 0.2, 0.06, K.iron, 0, 0.22, 0, { seg: 20 }));
      if (o.lit) g.add(glowBox(0x4a7aff, 0.24, 0.02, 0.24, 0, 0.255, 0));
      [0, 1, 2].forEach((i) => {
        const y = 0.28 + i * 0.42;
        g.add(C(r0 - i * 0.02, r0 - i * 0.02 + 0.01, 0.4, K.nickel, 0, y + 0.2, 0, { seg: 24 }));
        g.add(torus(r0 - i * 0.02 + 0.012, 0.01, 0x8a8e90, 0, y + 0.41, 0, { rx: PI / 2 }));
        for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2, rr = r0 - i * 0.02 + 0.006; g.add(B(0.04, 0.08, 0.004, 0x22262a, Math.cos(a) * rr, y + 0.22, Math.sin(a) * rr, { ry: -a + PI / 2, ink: false })); }
      });
      g.add(lathe([[0.17, 0], [0.16, 0.05], [0.1, 0.12], [0.03, 0.15], [0, 0.155]], K.nickel, 0, 1.54, 0));
      g.add(C(0.012, 0.012, 0.08, K.brassD, 0, 1.73, 0, { seg: 8 }));
      g.add(C(0.01, 0.01, 0.12, K.brassD, 0.24, 0.6, 0, { rz: PI / 2, seg: 8 }));
      if (o.steam) [0, 1, 2, 3].forEach((i) => g.add(M(lumpGeo(0.22, 0.18, 0.2, 621 + i, 0, 0.5), 0xffffff, Math.cos(i * 1.7) * 0.25, 0.55 + i * 0.35, Math.sin(i * 1.7) * 0.25, { mat: gmat(0xffffff, 0.22), ink: false })));
      return g;
    },
  });

  const silkMat = () => tmat('white-silk', 128, 128, (x, w, h) => { x.fillStyle = '#f2efe6'; x.fillRect(0, 0, w, h); for (let i = 0; i < h; i += 3) { x.fillStyle = i % 6 ? 'rgba(255,255,255,.2)' : 'rgba(180,170,150,.12)'; x.fillRect(0, i, w, 1); } const r = rng(631); x.strokeStyle = 'rgba(170,160,140,.25)'; for (let i = 0; i < 10; i++) { x.beginPath(); const xx = r() * w; x.moveTo(xx, 0); x.bezierCurveTo(xx + 10, h * 0.3, xx - 10, h * 0.7, xx + 4, h); x.stroke(); } });
  R('covered-coffin', {
    name: '흰 비단을 덮은 침관(닫힘)', room: '8 법의학교실 해부실(오른쪽 창 밑)', kind: 'floor', size: [1.95, 0.58, 0.62],
    desc: '오른쪽 창 밑 벽에 붙은 긴 상자에 고급 흰 비단 덮개 — 법의 해부실엔 보통 백묵 번호를 쓴 소나무 판자 관뿐인데 이상하다(구간 7). 이 관은 **늘 닫혀 있고 덮여 있다**(배려 — 안의 일은 문서로만). 소나무 寝棺 1.85×0.5×0.45m, 받침 각목 둘, 무릎까지 내려오는 흰 비단 덮개(고증 추정). 상태: o.uncovered 면 덮개를 걷은 백묵 번호 소나무 관(뚜껑은 닫힌 채).',
    build: (o = {}) => {
      const g = grp(), L = 1.85, Wd = 0.5, H = 0.45, pm = tmat('pine-coffin', 128, 64, (x, w, h) => { x.fillStyle = '#c8aa7a'; x.fillRect(0, 0, w, h); grainLines(x, 0, w, h, 10, 632); x.fillStyle = 'rgba(240,240,236,.85)'; x.font = `bold 22px ${FS}`; x.fillText('No.', 8, 40); });
      [-0.7, 0.7].forEach((xx) => g.add(B(0.08, 0.08, Wd + 0.06, K.sugiD, xx, 0.04, 0)));
      g.add(TB(L, H, Wd, pm, 0, 0.08 + H / 2, 0));
      g.add(TB(L + 0.02, 0.03, Wd + 0.02, pm, 0, 0.08 + H + 0.015, 0));
      if (!o.uncovered) {
        g.add(B(L + 0.08, 0.012, Wd + 0.1, 0xffffff, 0, 0.08 + H + 0.036, 0, { mat: silkMat() }));
        [-1, 1].forEach((s) => g.add(M(lumpGeo(L + 0.06, 0.32, 0.03, 633 + s, 1, 0.2), 0xffffff, 0, 0.08 + H - 0.13, s * (Wd / 2 + 0.05), { mat: silkMat() })));
        [-1, 1].forEach((s) => g.add(B(0.03, 0.3, Wd + 0.08, 0xffffff, s * (L / 2 + 0.04), 0.08 + H - 0.12, 0, { mat: silkMat() })));
      }
      return g;
    },
  });

  R('autopsy-sink', {
    name: '구석의 세면기와 수도', room: '8 법의학교실 해부실(구석)', kind: 'wall', size: [0.62, 1.42, 0.47],
    desc: '해부실 구석의 세면기와 수도(구간 7) — 쓰고 난 거즈·스펀지를 씻고, 해부대를 물로 흘려 씻던 곳. 흰 사기 세면기(60×45cm)와 놋쇠 수도꼭지 둘, 납 배수관, 벽 선반(고증 추정). 벽 소품, 세면기 윗면 높이 0.8m.',
    build: () => {
      const g = grp();
      g.add(B(0.6, 0.16, 0.45, 0xeeece4, 0, 0.72, 0.25));
      g.add(B(0.5, 0.02, 0.35, 0xc8ccc8, 0, 0.79, 0.27, { ink: false }));
      g.add(C(0.025, 0.03, 0.62, 0x6a6e70, 0, 0.32, 0.12, { seg: 10 }));
      [-0.14, 0.14].forEach((xx) => { g.add(C(0.012, 0.012, 0.12, K.brass, xx, 0.92, 0.06, { rx: PI / 2, seg: 10 })); g.add(C(0.01, 0.014, 0.05, K.brass, xx, 0.89, 0.12, { seg: 10 })); g.add(B(0.06, 0.01, 0.012, K.brass, xx, 0.96, 0.06)); });
      g.add(B(0.62, 0.025, 0.16, 0xeeece4, 0, 1.25, 0.08));
      g.add(B(0.02, 0.15, 0.1, 0x8a8e90, -0.28, 1.17, 0.05)); g.add(B(0.02, 0.15, 0.1, 0x8a8e90, 0.28, 1.17, 0.05));
      g.add(lathe([[0, 0], [0.03, 0], [0.03, 0.12], [0.012, 0.16], [0.012, 0.17]], 0xffffff, 0.15, 1.2625, 0.08, { mat: gmat(0xd8e4e4, 0.6) }));
      return g;
    },
  });

  R('medicine-cabinet', {
    name: '약장(시체 대장이 든 유리장)', room: '8 법의학교실 해부실', kind: 'floor', size: [0.92, 1.85, 0.44],
    desc: '약장 — 그 구석에 美濃판 장부 「屍体台帳……九大医学部」가 꽂혀 있다(구간 7). 검게 칠한 나무 약장: 위 유리문 2단 선반에 약병, 아래 서랍 넷, 맨 아래 장부 칸(고증 추정). 상태: o.open 이면 유리문이 열린다.',
    build: (o = {}) => {
      const g = grp(), W = 0.92, H = 1.85, D = 0.42, wm = woodMat('med-cab', '#2e2a26', 641, { paint: '#2a2826', chip: '#6a5a4a' });
      g.add(TB(W, 0.06, D, wm, 0, 0.03, 0)); g.add(TB(W, 0.05, D, wm, 0, H - 0.025, 0));
      [-1, 1].forEach((s) => g.add(TB(0.03, H, D, wm, s * (W / 2 - 0.015), H / 2, 0)));
      g.add(TB(W, H, 0.02, wm, 0, H / 2, -D / 2 + 0.01));
      [0.62, 1.2, 1.55].forEach((y) => g.add(TB(W - 0.06, 0.02, D - 0.03, wm, 0, y, 0)));
      for (let i = 0; i < 4; i++) { const xx = -W / 4 + (i % 2) * W / 2, y = 0.18 + Math.floor(i / 2) * 0.22; g.add(B(W / 2 - 0.05, 0.18, 0.015, 0x3a342e, xx, y, D / 2)); g.add(B(0.06, 0.015, 0.02, K.brass, xx, y, D / 2 + 0.015)); }
      [-1, 1].forEach((s) => { const p = piv(g, s * (W / 2 - 0.03), 0.64, D / 2, { ry: o.open ? s * 1.6 : 0 }); p.add(B(W / 2 - 0.035, 1.17, 0.025, 0x2a2826, -s * (W / 4 - 0.02), 0.585, 0)); p.add(B(W / 2 - 0.1, 1.05, 0.004, 0xffffff, -s * (W / 4 - 0.02), 0.585, 0.004, { mat: gmat(0xcfdde2, 0.25), ink: false })); });
      const r = rng(642), cols = [0x5a3a1a, 0x2a4a3a, 0xd8d4c8, 0x3a2a1a, 0x6a4a2a];
      [1.22, 1.57].forEach((y) => { for (let k = 0; k < 6; k++) g.add(C(0.03, 0.03, 0.12 + r() * 0.05, 0xffffff, -0.36 + k * 0.14, y + 0.08, -0.04, { seg: 12, mat: gmat(cols[k % 5], 0.8) })); });
      g.add(B(0.04, 0.32, 0.27, 0x4a3a2a, 0.36, 0.8, -0.02));   // 장부(세워 꽂음)
      return g;
    },
  });

  R('glassware-shelf', {
    name: '입구 가까운 선반의 시험관·레토르트·비커·약병', room: '8 법의학교실 해부실(입구 가까이)', kind: 'floor', size: [1.5, 1.8, 0.4],
    desc: '시험관, 레토르트, 비커, 플라스크, 약병, 보라·갈색·유백색 유리 사발과 암갈색 도기 항아리(구간 7). 원작은 그 안의 내용물을 그리지만 **이 소품의 그릇은 비었거나 뚜껑이 닫혀 있다**(배려). 若林의 준비물 종이꾸러미도 이 선반 뒤에 있었다. 흰 칠 나무 4단 선반 1.5m(고증 추정).',
    build: () => {
      const g = grp(), W = 1.5, H = 1.8, D = 0.4, wm = woodMat('lab-shelf', '#d8d4c8', 651, { paint: '#e2ded4', chip: '#8a7a6a' }), r = rng(652);
      [-1, 1].forEach((s) => g.add(TB(0.03, H, D, wm, s * (W / 2 - 0.015), H / 2, 0)));
      [0.05, 0.5, 0.95, 1.4, 1.78].forEach((y) => g.add(TB(W, 0.025, D, wm, 0, y, 0)));
      // 1단: 도기 항아리(뚜껑) / 2단: 유리 사발(빈 것) / 3단: 플라스크·비커·레토르트 / 4단: 시험관 꽂이와 약병
      for (let k = 0; k < 4; k++) { const xx = -0.55 + k * 0.36; g.add(lathe([[0, 0], [0.08, 0.01], [0.1, 0.12], [0.07, 0.2], [0.07, 0.21]], 0x5a3a26, xx, 0.0625, 0)); g.add(C(0.075, 0.075, 0.02, 0x4a2e1e, xx, 0.283, 0, { seg: 16 })); }
      [0x7a5a8a, 0x8a6a40, 0xe8e4dc].forEach((c, k) => g.add(lathe([[0, 0], [0.05, 0], [0.12, 0.08], [0.125, 0.09]], 0xffffff, -0.45 + k * 0.42, 0.5125, 0, { mat: gmat(c, 0.55) })));
      g.add(lathe([[0, 0], [0.07, 0.01], [0.08, 0.06], [0.03, 0.14], [0.02, 0.24], [0.022, 0.25]], 0xffffff, -0.5, 0.9625, 0, { mat: gmat(0xd8e4e4, 0.45) }));
      g.add(lathe([[0, 0], [0.05, 0], [0.05, 0.12], [0.055, 0.125]], 0xffffff, -0.2, 0.9625, 0, { mat: gmat(0xd8e4e4, 0.45) }));
      g.add(BL(0.07, 0xffffff, 0.15, 1.04, 0, { mat: gmat(0xd8e4e4, 0.45) })); g.add(C(0.012, 0.018, 0.25, 0xffffff, 0.3, 1.1, 0, { rz: 1.0, mat: gmat(0xd8e4e4, 0.45), seg: 10 }));   // 레토르트
      g.add(B(0.3, 0.06, 0.1, 0x8a6a4a, -0.4, 1.445, 0)); for (let i = 0; i < 8; i++) g.add(C(0.008, 0.008, 0.15, 0xffffff, -0.53 + i * 0.037, 1.5, 0, { seg: 8, mat: gmat(0xe0eef0, 0.5) }));
      for (let k = 0; k < 6; k++) g.add(C(0.028, 0.028, 0.1 + r() * 0.06, 0xffffff, 0.0 + k * 0.11, 1.475, -0.04, { seg: 12, mat: gmat([0x5a3a1a, 0xd8d4c8, 0x3a5a7a][k % 3], 0.8) }));
      return g;
    },
  });

  R('lab-desk', {
    name: '해부실 구석의 검은 칠 실험 책상', room: '8 법의학교실 해부실(왼쪽 위 구석)', kind: 'floor', size: [1.2, 0.76, 0.64],
    desc: '해부실 왼쪽 위 구석의 책상(구간 7). 원작은 이 책상 위 유리 접시의 푸른 인광을 그리지만, 그 접시(검체)는 만들지 않는다(배려) — 빛은 조명 연출로만. 검게 물들인 참나무 실험 책상 1.2×0.62m, 오른쪽 서랍 셋, 위 리놀륨 깔판, 아닐린 염료 병과 梅鉢 팔레트를 올려 두는 자리(고증 추정). 상태: o.open 이면 맨 위 서랍이 열린다.',
    build: (o = {}) => {
      const g = grp(), top = 0.76, wm = woodMat('lab-desk', '#3a2c22', 811, { paint: '#2e2620', chip: '#7a5a3a' });
      g.add(TB(1.2, 0.03, 0.62, wm, 0, top - 0.015, 0));
      g.add(B(1.16, 0.004, 0.58, 0x3a3a34, 0, top + 0.002, 0, { ink: false }));
      g.add(TB(0.4, top - 0.03, 0.58, wm, 0.38, (top - 0.03) / 2, 0));
      for (let i = 0; i < 3; i++) { const y = 0.14 + i * 0.22, dz = (o.open && i === 2) ? 0.3 : 0; g.add(B(0.36, 0.19, 0.02, 0x2a2420, 0.38, y, 0.3 + dz)); g.add(B(0.08, 0.016, 0.02, K.brass, 0.38, y + 0.03, 0.315 + dz, { t: 0.003 })); }
      [-0.27, 0.27].forEach((z) => g.add(B(0.05, top - 0.03, 0.05, 0x2a2420, -0.56, (top - 0.03) / 2, z)));
      g.add(B(0.05, 0.05, 0.5, 0x2a2420, -0.56, 0.1, 0));
      g.add(TB(0.7, 0.3, 0.02, wm, -0.2, 0.55, -0.29));
      return at(g, -0.2, top + 0.005, 0);
    },
  });

  const dyeLabel = (name, col) => tex('dye-' + name, 96, 128, (x, w, h) => { paperBG(x, w, h, '#efe8d6', name.length * 9, { age: 0.15 }); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#1a1414'; x.font = `bold 12px ${FS}`; x.textAlign = 'center'; x.fillText(name, w / 2, 40); x.font = `11px ${FM}`; x.fillText('검경용', w / 2, 66); x.fillStyle = col; x.fillRect(16, 82, w - 32, 14); });
  R('aniline-dye-bottles', {
    name: '검경용 아닐린 염료 병(빨강·파랑·보라)', room: '8 법의학교실 해부실', kind: 'hand', size: [0.16, 0.12, 0.05],
    desc: '若林가 검경용 아닐린 염료 빨강·파랑·보라를 梅鉢형 팔레트에 개어 바꿔 넣을 시체의 목에 교살 흔적을 실물과 똑같이 그렸다(구간 7). 이 소품은 그 기법의 증거물로만 — 병과 라벨. 다이쇼 시대 검경 염색약인 Fuchsin(빨강)·Methylenblau(파랑)·Gentianaviolett(보라) 갈색 유리 마개병 30cc, 독일어 라벨(이름은 고증 추정).',
    build: () => {
      const g = grp();
      [['Fuchsin', '#b0202a', 0x8a1a22], ['Methylenblau', '#2a4aa8', 0x1a2a6a], ['Gentianaviolett', '#6a2a8a', 0x3a1a4a]].forEach(([n, cs, c], i) => {
        const xx = -0.055 + i * 0.055;
        g.add(lathe([[0, 0], [0.022, 0], [0.023, 0.065], [0.01, 0.08], [0.009, 0.09]], 0xffffff, xx, 0, 0, { mat: gmat(0x5a3a1a, 0.78), seg: 16 }));
        g.add(C(0.019, 0.019, 0.05, c, xx, 0.03, 0, { seg: 14, ink: false }));
        g.add(lathe([[0.008, 0], [0.012, 0.005], [0.012, 0.02], [0.016, 0.026], [0, 0.03]], 0xffffff, xx, 0.088, 0, { mat: gmat(0x5a3a1a, 0.85), seg: 12 }));
        g.add(M(new THREE.CylinderGeometry(0.0232, 0.0232, 0.04, 16, 1, true, -0.9, 1.8), 0xffffff, xx, 0.035, 0, { mat: T.mat(0xffffff, { map: dyeLabel(n, cs) }), ink: false }));
      });
      return g;
    },
  });

  R('umebachi-palette', {
    name: '매화꼴 사기 팔레트', room: '8 법의학교실 해부실', kind: 'hand', size: [0.13, 0.02, 0.13],
    desc: '아닐린 염료를 개던 梅鉢형 팔레트(구간 7). 흰 사기 매화형 접시, 가운데 하나와 둘레 다섯 오목(지름 13cm), 오목 셋에 마른 빨강·파랑·보라 자국(고증 추정).',
    build: () => {
      const g = grp();
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 - PI / 2; g.add(C(0.032, 0.03, 0.016, K.enamel, Math.cos(a) * 0.035, 0.008, Math.sin(a) * 0.035, { seg: 18 })); }
      g.add(C(0.028, 0.026, 0.018, K.enamel, 0, 0.009, 0, { seg: 18 }));
      [[0, 0x9a2a2a], [1, 0x2a3a8a], [3, 0x5a2a7a]].forEach(([i, c]) => { const a = i / 5 * PI * 2 - PI / 2; g.add(C(0.02, 0.02, 0.002, c, Math.cos(a) * 0.035, 0.0162, Math.sin(a) * 0.035, { seg: 14, ink: false })); });
      return g;
    },
  });

  R('autopsy-lamps', {
    name: '200촉광 전구 넷', room: '8 법의학교실 해부실(천장 한가운데)', kind: 'floor', size: [1.36, 0.73, 1.36],
    desc: '완전한 어둠 속, 11시 종 뒤 방 한가운데의 200촉광 전구 4개가 차례로 켜진다(구간 7). 천장이 높다. 쇠 십자 매달개에 흰 법랑 반사갓 넷, 대형 텅스텐 전구(고증 추정). 천장 소품: y=0이 갓 밑. 상태: o.lit = 0~4(켜진 수, true 면 넷).',
    build: (o = {}) => {
      const g = grp(), n = o.lit === true ? 4 : (o.lit || 0);
      g.add(C(0.01, 0.01, 0.5, K.iron, 0, 0.47, 0, { seg: 8 }));
      g.add(C(0.06, 0.07, 0.04, K.iron, 0, 0.7, 0, { seg: 12 }));
      [0, PI / 2].forEach((a) => g.add(B(1.0, 0.03, 0.03, K.iron, 0, 0.22, 0, { ry: a })));
      [[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].forEach(([xx, zz], i) => {
        g.add(C(0.008, 0.008, 0.12, K.iron, xx, 0.16, zz, { seg: 6 }));
        g.add(lathe([[0.04, 0.12], [0.12, 0.08], [0.17, 0.02], [0.18, 0]], K.enamel, xx, 0, zz, { seg: 22, mat: dsideEnamel() }));
        g.add(BL(0.05, 0xffffff, xx, 0.04, zz, { mat: i < n ? lmat(0xfff4d8) : T.mat(0xe8e2cc), ink: false }));
      });
      return g;
    },
  });
  const dsideEnamel = () => MC.dse || (MC.dse = T.mat(0xeeece4, { side: THREE.DoubleSide }));

  const tileMat2 = () => tmat('autopsy-tile', 128, 128, (x, w, h) => { x.fillStyle = '#a8a69c'; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r * 3 + c) % 9 ? '#e8e6de' : '#dcdad0'; x.fillRect(c * 16 + 1, r * 16 + 1, 14, 14); } speck(x, w, h, 60, '#8a867a', 1.6, 661, 0.05, 0.15); });
  R('autopsy-wall', {
    name: '해부실 타일 벽 한 칸', room: '8 법의학교실 해부실', kind: 'wall', size: [1.82, 4.2, 0.15],
    desc: '해부실은 천장이 높은 방(구간 7). 1間 벽 한 칸: 아래 1.5m 흰 타일, 위 흰 회벽, 시멘트 걸레받이(고증 추정, 천장고 4.2m).',
    build: () => {
      const g = grp(), W = 1.82, H = 4.2, D = 0.12;
      g.add(TB(W, 1.5, D, tileMat2(), 0, 0.75, D / 2));
      g.add(TB(W, H - 1.5, D, plasterMat('autopsy', '#e8e6de', 662, { old: true }), 0, 1.5 + (H - 1.5) / 2, D / 2));
      g.add(B(W, 0.04, 0.025, 0xc8c6bc, 0, 1.5, D + 0.0125));
      g.add(B(W, 0.12, 0.025, 0x8a8880, 0, 0.06, D + 0.0125));
      return g;
    },
  });

  R('yoroido-window', {
    name: '덧문을 닫은 해부실 창', room: '8 법의학교실 해부실', kind: 'wall', size: [1.82, 4.2, 0.27],
    desc: '창의 「鎧戸」와 입구 문이 모두 잠겨 있었다. 새벽, 전등을 하나씩 끄자 덧문 틈으로 새벽빛가 스며 방이 바다 밑처럼 파래졌다(구간 7). 타일 벽 1間 칸에 오르내리창 1.0×2.0m(창턱 1.3m), 바깥쪽 회색 칠 루버 덧문 두 짝(고증 추정). 상태: o.open 이면 덧문이 열린다, o.dawn 이면 루버 틈으로 새벽빛.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 4.2, D = 0.12, ww = 1.0, wh = 2.0, sill = 1.3, sw = (W - ww) / 2, pm = plasterMat('autopsy', '#e8e6de', 662, { old: true });
      [-1, 1].forEach((s) => { g.add(TB(sw, 1.5, D, tileMat2(), s * (W / 2 - sw / 2), 0.75, D / 2)); g.add(TB(sw, H - 1.5, D, pm, s * (W / 2 - sw / 2), 1.5 + (H - 1.5) / 2, D / 2)); });
      g.add(TB(ww, sill, D, tileMat2(), 0, sill / 2, D / 2));
      g.add(TB(ww, H - sill - wh, D, pm, 0, sill + wh + (H - sill - wh) / 2, D / 2));
      if (o.dawn) g.add(SM(ww, wh, lmat(0x7f9ab8), 0, sill + wh / 2, 0.004));
      [-1, 1].forEach((s) => {
        const p = piv(g, s * ww / 2, sill, 0.02, { ry: o.open ? s * 1.5 : 0 });
        p.add(B(ww / 2, wh, 0.02, 0x7a7e7c, -s * ww / 4, wh / 2, 0));
        for (let i = 0; i < 16; i++) p.add(B(ww / 2 - 0.06, 0.012, 0.04, o.dawn ? 0x5a6a7a : 0x6a6e6c, -s * ww / 4, 0.1 + i * 0.115, 0.015, { rx: 0.6, ink: false }));
      });
      const win = sashWindow(ww - 0.04, wh, gmat(0xcfdde2, 0.25), { fc: 0xd8d6cc }); win.position.set(0, sill, 0.07); g.add(win);
      g.add(B(ww + 0.08, 0.05, 0.18, 0xd8d6cc, 0, sill - 0.025, D + 0.06));
      return g;
    },
  });

  R('autopsy-door', {
    name: '열쇠를 꽂아 둔 해부실 문', room: '8 법의학교실 해부실(해부대 앞뒤의 두 문)', kind: 'wall', size: [1.82, 4.2, 0.18],
    desc: '해부대 앞뒤의 두 문는 둘 다 안에서 열쇠를 꽂아 둔 채 잠겨 있었다(구간 7) — 조수 없이 혼자 한 일. 타일 벽 칸에 흰 칠 양식 문(0.95×2.2m), 놋쇠 손잡이, 열쇠구멍에 꽂힌 쇠 열쇠, 위 젖빛 채광창(고증 추정). 상태: o.key = false 면 열쇠 없음, o.open 이면 바깥(−z)으로 열린다.',
    build: (o = {}) => {
      const g = grp(), W = 1.82, H = 4.2, D = 0.12, dw = 0.95, dh = 2.2, pm = plasterMat('autopsy', '#e8e6de', 662, { old: true }), sw = (W - dw - 0.12) / 2;
      [-1, 1].forEach((s) => { g.add(TB(sw, 1.5, D, tileMat2(), s * (W / 2 - sw / 2), 0.75, D / 2)); g.add(TB(sw, H - 1.5, D, pm, s * (W / 2 - sw / 2), 1.5 + (H - 1.5) / 2, D / 2)); });
      g.add(TB(dw + 0.12, H - dh - 0.6, D, pm, 0, dh + 0.6 + (H - dh - 0.6) / 2, D / 2));
      [-1, 1].forEach((s) => g.add(B(0.06, dh + 0.6, 0.04, 0xd8d6cc, s * (dw / 2 + 0.03), (dh + 0.6) / 2, D + 0.02)));
      g.add(B(dw, 0.5, 0.01, 0xffffff, 0, dh + 0.3, D - 0.03, { mat: frostMat(), ink: false }));
      g.add(B(dw + 0.12, 0.06, 0.04, 0xd8d6cc, 0, dh + 0.03, D + 0.02));
      const hp = piv(g, -dw / 2, 0, D - 0.02, { ry: o.open ? 1.3 : 0 });
      hp.add(B(dw - 0.01, dh - 0.01, 0.045, 0xe2e0d6, dw / 2, dh / 2, 0));
      [1.55, 0.6].forEach((y) => hp.add(B(dw - 0.2, 0.7, 0.01, 0xd2d0c6, dw / 2, y, 0.026)));
      hp.add(C(0.026, 0.026, 0.05, K.brass, dw - 0.09, 1.0, 0.045, { rx: PI / 2, seg: 14 }));
      hp.add(B(0.05, 0.14, 0.006, K.brassD, dw - 0.09, 0.97, 0.026, { t: 0.002 }));
      if (o.key !== false) { hp.add(C(0.004, 0.004, 0.05, K.iron, dw - 0.09, 0.93, 0.05, { rx: PI / 2, seg: 6 })); hp.add(torus(0.012, 0.003, K.iron, dw - 0.09, 0.93, 0.08, {})); }
      return g;
    },
  });

  const atticMat = () => tmat('attic-board', 256, 256, (x, w, h) => { x.fillStyle = '#7a6448'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { grainLines(x, i * w / 6, w / 6, h, 4, 671 + i); x.fillStyle = 'rgba(20,12,6,.5)'; x.fillRect(i * w / 6, 0, 2, h); } x.fillStyle = 'rgba(150,146,136,.5)'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#c2beb4', 1.6, 677, 0.1, 0.35); });
  R('ceiling-peephole', {
    name: '천장 속 판자와 Y자형 엿보기 구멍', room: '8 해부실 천장 속(계단 밑 창고에서 기어 들어감)', kind: 'floor', size: [1.82, 0.16, 1.82],
    desc: '해부실 옆 계단 밑 창고에서 천장 속으로 기어 들어간 곳의 판자 틈 엿보기 구멍 — 구멍 안쪽이 손톱·칼로 Y자형으로 깎여 넓혀져 얼굴 각도만 바꾸면 방 아래 구석까지 보인다(구간 7). 엿본 사람 = 正木. 고정안 B에선 "누가 누구를 지켜보는가"의 장치. 천장 속에서 내려다본 한 칸: 천장널(杉, 두꺼운 먼지), 반자틀 각재, 들보, 구멍 주변만 먼지가 닦인 자리(고증 추정). 상태: o.lit 이면 구멍으로 아래의 200촉광 빛이 새어 오른다.',
    build: (o = {}) => {
      const g = grp(), am = atticMat();
      [-0.6, 0.6].forEach((xx) => g.add(TB(0.6, 0.012, 1.82, am, xx, 0.07, 0)));
      g.add(TB(0.24, 0.012, 0.8, am, -0.18, 0.07, -0.5)); g.add(TB(0.24, 0.012, 0.8, am, -0.18, 0.07, 0.5)); g.add(TB(0.33, 0.012, 1.82, am, 0.145, 0.07, 0));
      g.add(TB(0.24, 0.012, 0.18, am, -0.18, 0.07, -0.03)); g.add(TB(0.24, 0.012, 0.16, am, -0.18, 0.07, 0.12));
      // Y자 구멍(널 틈 하나를 Y자로 깎음)
      const ym = o.lit ? lmat(0xfff2c8) : T.mat(0x0c0a08);
      g.add(ext(shape([[-0.012, -0.05], [0.012, -0.05], [0.012, 0.0], [0.04, 0.035], [0.025, 0.05], [0, 0.02], [-0.025, 0.05], [-0.04, 0.035], [-0.012, 0.0]]), 0.012, 0x0c0a08, -0.18, 0.064, 0.055, { rx: -PI / 2, mat: ym, ink: false }));
      g.add(B(0.2, 0.0015, 0.2, 0x8a7458, -0.18, 0.0768, 0.045, { ink: false }));   // 먼지가 닦인 자리
      [-0.9, 0, 0.9].forEach((zz) => g.add(B(1.82, 0.06, 0.045, K.sugiD, 0, 0.03, zz)));   // 반자틀
      g.add(B(0.15, 0.16, 1.82, 0x5a4632, 0.75, 0.16 / 2 + 0.0, 0));
      return g;
    },
  });

  R('understair-shelf', {
    name: '계단 밑 창고의 선반', room: '8 해부실 옆 계단 밑 창고', kind: 'floor', size: [1.8, 2.04, 0.9],
    desc: '엿보기 구멍으로 가는 입구, 계단 밑 창고 — 선반에 다리를 뻗으면 누울 수 있다(구간 7). 계단 밑면이 기울어진 천장, 杉 판자 선반(높이 0.8m, 폭 0.6m), 먼지 앉은 빈 상자 몇 개, 천장 쪽 떼어 낸 판(고증 추정).',
    build: () => {
      const g = grp(), sm = woodMat('understair', '#6d4b30', 681);
      g.add(TB(1.8, 0.03, 0.6, sm, 0, 0.8, -0.1));
      [-0.85, 0.85].forEach((xx) => g.add(B(0.05, 0.8, 0.05, K.sugiD, xx, 0.4, 0.17)));
      g.add(B(1.9, 0.04, 0.9, K.sugiD, 0, 1.45, 0, { rz: -0.35 }));   // 기운 계단 밑면
      for (let i = 0; i < 6; i++) g.add(B(0.2, 0.03, 0.9, 0x5a4632, -0.75 + i * 0.3, 1.5 - i * 0.1, 0, { rz: -0.35 }));
      [[-0.6, 0x9a8a6a], [0.1, 0x8a7a5a]].forEach(([xx, c]) => g.add(B(0.4, 0.25, 0.3, c, xx, 0.125, 0.1)));
      g.add(B(0.4, 0.015, 0.3, 0x5a4632, 0.6, 1.96, -0.25, { rz: -0.35 }));
      return g;
    },
  });

  R('trumpet-stethoscope', {
    name: '나팔형 구식 청진기', room: '8 법의학교실 해부실', kind: 'hand', size: [0.16, 0.05, 0.05],
    desc: '若林가 구식 나팔형 청진기(검은, 장난감만 한 것)를 대고 은 회중시계로 재어 심장 소리를 확인했다 = 仮死(구간 7). 불을 켜기 전 어둠 속에서 쓰고 「옷 밑에 둔 채 잊은」, 그답지 않은 실수의 물건. 검은 칠 나무 단관 청진기 17cm, 귀 대는 판과 나팔 끝(고증 추정).',
    build: () => {
      const g = grp();
      g.add(lathe([[0.008, 0], [0.007, 0.1], [0.012, 0.13], [0.022, 0.155], [0.024, 0.16]], 0x1a1614, 0, 0.024, 0, { rz: PI / 2, seg: 16 }));
      g.add(C(0.025, 0.025, 0.008, 0x1a1614, -0.004, 0.024, 0, { rz: PI / 2, seg: 18 }));
      return centerXZ(g);
    },
  });

  R('ether-bottle', {
    name: '무색 액체가 든 갈색 병과 탈지면', room: '8 법의학교실 해부실', kind: 'hand', size: [0.14, 0.13, 0.07],
    desc: '若林가 갈색 병의 무색 액체를 탈지면에 떨어뜨려 맡게 한 마취제(구간 7). 直方 사건의 마취 의심(W 의견 乙·丙)과도 겹치는 물건 — 「상당한 학식, 마취제 사용에 익숙한 자」. 갈색 유리 마개병 100cc(라벨 글자는 바랬다)와 흡수 탈지면 한 뭉치(고증 추정).',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.032, 0], [0.033, 0.075], [0.014, 0.1], [0.012, 0.11]], 0xffffff, -0.03, 0, 0, { mat: gmat(0x5a3a1a, 0.78), seg: 18 }));
      g.add(C(0.028, 0.028, 0.06, 0xd8d0b8, -0.03, 0.035, 0, { seg: 16, mat: gmat(0xeeeee8, 0.4), ink: false }));
      g.add(lathe([[0.01, 0], [0.015, 0.005], [0.015, 0.018], [0, 0.022]], 0xffffff, -0.03, 0.108, 0, { mat: gmat(0x5a3a1a, 0.85) }));
      g.add(B(0.05, 0.035, 0.002, 0xd8ccaa, -0.03, 0.04, 0.0335, { ink: false }));
      g.add(lump(0.07, 0.035, 0.06, 0xf4f3ee, 0.04, 0.0175, 0.01, 691, { amp: 0.45, detail: 1 }));
      return centerXZ(g);
    },
  });

  R('nurse-uniform-set', {
    name: '흰 간호부복과 모자·벨트·슬리퍼·머리핀', room: '8 법의학교실 해부실(선반 뒤 종이꾸러미)', kind: 'hand', size: [0.46, 0.14, 0.36],
    desc: '선반 뒤 종이꾸러미 속 준비물 — 흰 무명·흰 플란넬 筒袖 옷, 싸구려 博多織 허리띠, 都腰巻, 그리고 흰 간호부복·모자, 벨트, 슬리퍼, 헤어핀(구간 7). 모요코를 간호부로 꾸며 해부실에서 빼낼 준비였을 것(노트 추정). 개킨 흰 간호부복, 접은 흰 모자, 검은 가죽 벨트, 흰 천 슬리퍼 한 켤레, 검은 머리핀 몇 개(고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.46, 0.004, 0.36, 0xc8aa7a, 0, 0.002, 0, { ink: false }));   // 풀어 둔 포장지
      g.add(B(0.3, 0.06, 0.24, 0xf2f0ea, -0.05, 0.034, -0.03));
      g.add(B(0.28, 0.025, 0.22, 0xe8e6de, -0.05, 0.077, -0.03));   // 플란넬
      g.add(B(0.22, 0.01, 0.06, 0x4a6a8a, -0.05, 0.095, -0.03, { ink: false }));   // 博多織 띠
      g.add(lump(0.16, 0.05, 0.1, 0xf4f2ec, -0.02, 0.12, -0.04, 701, { amp: 0.3 }));   // 간호부 모자
      g.add(torus(0.05, 0.006, 0x1a1614, 0.16, 0.012, -0.08, { rx: PI / 2 }));   // 벨트(둥글게 감음)
      [-1, 1].forEach((s) => g.add(lump(0.08, 0.03, 0.2, 0xeeeae0, 0.15 + s * 0.045, 0.017, 0.07, 702 + s, { amp: 0.15 })));
      [0, 1, 2].forEach((i) => g.add(B(0.05, 0.002, 0.003, 0x141414, -0.12 + i * 0.012, 0.005, 0.14, { ry: 0.3, ink: false })));
      return g;
    },
  });

  const ihatsuTex = () => tex('ihatsu', 160, 256, (x, w, h) => { paperBG(x, w, h, '#f1ede2', 711, { age: 0.08, folds: [[0.33, 0, 0.33, 1], [0.66, 0, 0.66, 1]] }); x.fillStyle = '#141210'; x.font = `bold 30px ${FB}`; vtext(x, '유품 머리카락', w * 0.62, 40, 29, { gap: 1.1, jit: 0.08, seed: 712 }); x.font = `bold 24px ${FB}`; vtext(x, '구레 모요코 님', w * 0.3, 60, 23, { gap: 1.08, jit: 0.08, seed: 713 }); });
  R('ihatsu-packet', {
    name: '‘유품 머리카락 구레 모요코 님’ 종이꾸러미', room: '8 법의학교실 해부실', kind: 'hand', size: [0.1, 0.012, 0.16],
    desc: '모요코의 머리 한가운데를 한 줌 잘라 半紙에 싸고 새 붓으로 「遺髪」 「呉モヨ子殿」이라 쓴 꾸러미 — 위장 장례를 위한 것(구간 7). 그녀는 호적에서 지워진 「生きた亡者」가 된다. 세 겹으로 접은 半紙 꾸러미 10×16cm, 붓글씨(고증 추정). 안의 머리카락은 보이지 않는다.',
    build: () => grp(lump(0.1, 0.01, 0.16, 0xf1ede2, 0, 0.005, 0, 714, { amp: 0.08 }), flat(0.094, 0.152, ihatsuTex(), 0, 0.0108, 0)),
  });

  const daichoCover = () => tex('daicho-cover', 270, 390, (x, w, h) => {
    paperBG(x, w, h, '#5a4a3a', 721, { age: 0.3, speck: '#2a1e16' });
    x.fillStyle = '#e8e0c8'; x.fillRect(w * 0.62, 30, 66, 300);
    x.fillStyle = '#141210'; x.font = `bold 34px ${FB}`; vtext(x, '시체대장', w * 0.62 + 33, 66, 34, { gap: 1.2, jit: 0.05, seed: 722 });
    x.font = `14px ${FM}`; vtext(x, '……규슈대 의학부', w * 0.62 + 33, 218, 13, { gap: 1.05 });
    for (let i = 0; i < 4; i++) { x.fillStyle = '#d8d0b8'; x.beginPath(); x.arc(14, 60 + i * 90, 4, 0, 7); x.fill(); }   // 和綴じ 구멍
  });
  // 장부 한 쪽: 오른쪽에서 왼쪽으로 기재 칸. forged 면 414-7 을 뺀 위조 쪽
  const daichoPage = (forged) => tex('daicho-page-' + (forged ? 'f' : 'o'), 540, 390, (x, w, h) => {
    paperBG(x, w, h, forged ? '#efe9d8' : '#e8e0c8', forged ? 731 : 732, { age: forged ? 0.1 : 0.2 });
    x.strokeStyle = 'rgba(160,60,50,.55)'; x.lineWidth = 1.2;
    const top = 70, bot = h - 40, colW = 64, x0 = w - 70;
    x.strokeRect(20, top, w - 40, bot - top);
    [top + 40, top + 80, top + 150, top + 230].forEach((y) => { x.beginPath(); x.moveTo(20, y); x.lineTo(w - 20, y); x.stroke(); });
    x.fillStyle = '#2a1a14'; x.font = `12px ${FM}`;
    const heads = ['시체번호', '용기번호', '수령연월일', '인수인주소성명', '인도연월일'], hy = [top + 4, top + 44, top + 84, top + 154, top + 234];
    heads.forEach((s, i) => vtext(x, s, w - 36, hy[i] + 6, 11, { gap: 1.0 }));
    x.beginPath(); x.moveTo(w - 50, top); x.lineTo(w - 50, bot); x.stroke();
    const rows = forged ? [['411', '3', '12'], ['412', '5', '15'], ['413', '2', '18'], ['415', '9', '22'], ['423', '4', '27']] : [['411', '3', '12'], ['412', '5', '15'], ['413', '2', '18'], ['414', '7', '20'], ['415', '9', '22']];
    rows.forEach(([no, box, day], i) => {
      const cx = x0 - 22 - i * (colW + 18);
      x.strokeStyle = 'rgba(160,60,50,.4)'; x.beginPath(); x.moveTo(cx - colW / 2 - 6, top); x.lineTo(cx - colW / 2 - 6, bot); x.stroke();
      x.fillStyle = '#141210'; x.font = `bold 17px ${FB}`;
      vtext(x, no, cx, top + 10, 15, { gap: 1.0, jit: 0.06, seed: 740 + i });
      vtext(x, box, cx, top + 52, 16, { jit: 0.06, seed: 750 + i });
      x.font = `12px ${FB}`; vtext(x, '4월' + day + '일', cx, top + 86, 10.5, { gap: 0.98, jit: 0.06, seed: 760 + i });
      scribble(x, cx, top + 156, top + 224, 10, 770 + i, 'rgba(20,16,14,.6)');
      if (i < rows.length - 1 || !forged) scribble(x, cx, top + 236, top + 290, 10, 780 + i, 'rgba(20,16,14,.6)');
    });
    const seal = (sx, sy) => { x.strokeStyle = 'rgba(180,30,30,.85)'; x.lineWidth = 2; x.beginPath(); x.arc(sx, sy, 15, 0, 7); x.stroke(); x.fillStyle = 'rgba(180,30,30,.85)'; x.font = `bold 8px ${FM}`; vtext(x, '와카', sx + 5, sy - 6, 8, { gap: 1.0 }); vtext(x, '바야시', sx - 5, sy - 8, 8, { gap: 1.0 }); };
    seal(w - 40, 34); seal(60, h - 20); seal(w - 200, 34);
    if (!forged) { x.strokeStyle = 'rgba(30,30,30,.25)'; x.lineWidth = 1; x.beginPath(); x.moveTo(x0 - 22 - 3 * (colW + 18) + 20, top - 8); x.lineTo(x0 - 22 - 3 * (colW + 18) - 20, top - 8); x.stroke(); }   // 若林가 손가락으로 짚은 자리의 손때
  });
  R('shitai-daicho', {
    name: '시체 대장(414-7 쪽)', room: '8 법의학교실 해부실(약장 구석)', kind: 'hand', size: [0.27, 0.025, 0.39],
    desc: '약장 구석의 美濃판 일본식 장부, 표지 「屍体台帳……九大医学部」. 쪽마다 「屍体番号」 「受取年月日」 「引取人住所氏名」 「引渡年月日」 칸, 위아래에 「若林」 검인. 끝에서 둘째 기재 「屍体番号 四一四 / 容器番号 七」(구간 7). 若林는 이 쪽을 앞뒤 기재와 함께 찢어 내고 여러 먹색으로 같은 필적을 만들어 다시 써 넣되 414-7만 빼고 다음에 「四百二十三号……四」를 기입, 일일이 「若林」 도장을 찍었다. 屍体検案書는 공란. 숫자 자물쇠 퍼즐(414-7 / 423-4)과 고정안 B의 증거. 美濃판(27×39cm) 和綴じ 장부, 붉은 괘, 붓 기재 — 수령 날짜와 앞뒤 번호는 원작에 없어 정했다(고증 추정). 상태: o.open 이면 414-7이 있는 원래 쪽, o.forged 면 위조한 쪽(414-7 없음, 423-4 있음)과 제본선의 찢긴 자국.',
    build: (o = {}) => {
      const g = grp(), W = 0.27, D = 0.39;
      if (!o.open && !o.forged) {
        g.add(TB(W, 0.022, D, keishiMat(), 0, 0.011, 0));
        g.add(flat(W, D, daichoCover(), 0, 0.0225, 0));
        return g;
      }
      g.add(TB(W * 2, 0.012, D, keishiMat(), 0, 0.006, 0));
      g.add(flat(W * 2 - 0.004, D - 0.004, daichoPage(!!o.forged), 0, 0.0125, 0));
      g.add(B(0.004, 0.014, D, 0x8a7a5a, 0, 0.007, 0, { ink: false }));
      if (o.forged) for (let i = 0; i < 6; i++) g.add(B(0.006 + (i % 2) * 0.004, 0.002, 0.05, 0xe8e0c8, 0.006, 0.0135, -0.15 + i * 0.06, { ink: false }));   // 찢어 낸 쪽의 남은 끝
      return g;
    },
  });

  R('cold-storage-drawers', {
    name: '지하 시체냉장실의 흰 페인트 큰 서랍들', room: '8 법의학교실 지하 시체냉장실', kind: 'wall', size: [3.9, 1.6, 0.15],
    desc: '콘크리트 어두운 계단을 내려간 정면, 흰 페인트 큰 서랍(시체 용기) 10여 개, 한여름에도 소름 끼치는 냉기, 누렇고 작은 더러운 전구(구간 7). 若林가 합鍵으로 「七」 번 용기의 튼튼한 南京錠을 열고 바퀴 달린 용기를 끌어냈다. 이 소품의 서랍은 **닫혀 있고, 열어도 비어 있다**(배려). 6열×2단 = 12칸, 칸마다 60×60cm 문, 한자 번호판, 무쇠 손잡이와 걸쇠, 몇 칸에 南京錠(고증 추정). 상태: o.open 이면 「七」 칸이 열려 빈 바퀴 용기가 반쯤 나온다, o.unlocked 면 「七」의 자물쇠가 풀려 걸쇠에 걸려 있다.',
    build: (o = {}) => {
      const g = grp(), cw = 0.62, chh = 0.62, cols = 6, rows = 2, W = cols * cw + 0.18, H = rows * chh + 0.36;
      const nums = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
      g.add(B(W, H, 0.06, 0xd8d6cc, 0, 0.12 + H / 2, 0.03));
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c, xx = -W / 2 + 0.09 + cw * (c + 0.5), yy = 0.3 + chh * (rows - 1 - r) + chh / 2;
        if (o.open && i === 6) {
          g.add(B(cw - 0.04, chh - 0.04, 0.01, 0x14161a, xx, yy, 0.065, { ink: false }));
          g.add(B(cw - 0.08, 0.04, 1.1, 0xd8d6cc, xx, yy - chh / 2 + 0.08, 0.6)); [0.12, 1.05].forEach((zz) => g.add(C(0.03, 0.03, 0.03, K.iron, xx, yy - chh / 2 + 0.04, zz, { rz: PI / 2, seg: 10 })));
          g.add(B(cw - 0.06, chh - 0.06, 0.04, 0xe2e0d6, xx, yy, 1.18));
          continue;
        }
        g.add(B(cw - 0.04, chh - 0.04, 0.05, 0xe2e0d6, xx, yy, 0.085));
        g.add(B(0.16, 0.03, 0.04, K.iron, xx, yy - 0.1, 0.13));
        g.add(S(0.08, 0.08, tex('drawer-' + nums[i], 64, 64, (x, w, h) => { x.fillStyle = '#ecebe3'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2a2a'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = '#16161a'; x.font = `bold ${nums[i].length > 1 ? 26 : 40}px ${FG}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(nums[i], w / 2, h / 2 + 2); }), xx, yy + 0.18, 0.111));
        if (i % 3 === 0 || i === 6) { g.add(B(0.05, 0.05, 0.03, K.ironD, xx + 0.2, yy, 0.125)); if (!(i === 6 && o.unlocked)) g.add(nankinLock(false, xx + 0.2, yy - 0.06, 0.14)); else g.add(nankinLock(true, xx + 0.2, yy - 0.06, 0.14)); }
      }
      return g;
    },
  });
  function nankinLock(open, x0, y0, z0, sc = 1) {
    const g = grp();
    g.add(B(0.05 * sc, 0.045 * sc, 0.018 * sc, K.brassD, 0, 0, 0));
    g.add(torus(0.017 * sc, 0.004 * sc, K.steel, 0, 0.03 * sc + (open ? 0.012 * sc : 0), 0, { arc: PI, ts: 12 }));
    [-1, 1].forEach((s) => g.add(C(0.004 * sc, 0.004 * sc, (open && s > 0 ? 0.004 : 0.014) * sc, K.steel, s * 0.017 * sc, 0.024 * sc + (open && s < 0 ? 0.006 * sc : 0), 0, { seg: 6 })));
    g.add(C(0.004 * sc, 0.004 * sc, 0.002, 0x1a1a1a, 0, -0.008 * sc, 0.0095 * sc, { rx: PI / 2, seg: 6, ink: false }));
    g.position.set(x0, y0, z0); return g;
  }
  R('nankin-lock', {
    name: '맹꽁이자물쇠(7번 용기)', room: '8 법의학교실 지하 시체냉장실', kind: 'hand', size: [0.05, 0.068, 0.018],
    desc: '「七」 번 용기를 잠근 튼튼한 「南京錠」 — 若林가 합鍵으로 열었다(구간 7). 屍体台帳의 「容器番号 七」과 짝을 이루는 숫자 단서. 놋쇠 몸통 5cm, 강철 고리(고증 추정). 상태: o.open 이면 고리가 열린다.',
    build: (o = {}) => { const l = nankinLock(o.open, 0, 0.0225, 0); return grp(l); },
  });

  R('concrete-stair', {
    name: '냉장실로 내려가는 어두운 콘크리트 계단', room: '8 법의학교실 지하 시체냉장실', kind: 'floor', size: [1.04, 3.57, 3.11],
    desc: '콘크리트의 어두운 계단(구간 7) — 若林가 붕대 감은 굳은 시체를 목재처럼 메고 올라간 길(장면은 만들지 않는다). 층고 2.7m를 디딤 14단으로 내려가는 폭 1.0m 콘크리트 계단, 벽쪽 쇠 손잡이 파이프(고증 추정). 소품은 아래(+z)가 바닥층, 위(−z)가 해부실 층.',
    build: () => {
      const g = grp(), n = 14, rise = 2.7 / n, run = 0.22, L = n * run, cm = concreteMat('stair', '#7a7e7a', 801);
      for (let i = 0; i < n; i++) g.add(TB(1.0, rise * (i + 1), run, cm, 0, rise * (i + 1) / 2, L / 2 - (i + 0.5) * run, { edges: i % 2 === 0 }));
      const ang = Math.atan2(2.7, L);
      g.add(C(0.02, 0.02, Math.hypot(2.7, L), K.iron, 0.52, 1.35 + 0.85, 0, { rx: -(PI / 2 - ang), seg: 8 }));
      [L / 2 - 0.1, -L / 2 + 0.1].forEach((zz, i) => g.add(C(0.015, 0.015, 0.85, K.iron, 0.52, (i ? 2.7 : 0) + 0.425, zz, { seg: 6 })));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 9. 교수실(밤) — 먼지 그대로의 보자기, 검게 변한 잉크, 재 없는 재떨이, 그리고 조사서 밑의 호외와 엽서
  // ======================================================================
  const gogaiTex = () => tex('saikai-gogai', 800, 1100, (x, w, h) => {
    paperBG(x, w, h, '#ddd5bd', 811, { age: 0.25, folds: [[0, 0.5, 1, 0.5], [0.5, 0, 0.5, 1]] });
    x.fillStyle = '#121212';
    x.fillRect(20, 20, w - 40, 6); x.fillRect(20, 118, w - 40, 3);
    x.font = `bold 56px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('사이카이 신문', w * 0.55, 70);
    x.fillStyle = '#121212'; x.fillRect(w - 150, 34, 120, 70); x.fillStyle = '#ddd5bd'; x.font = `bold 46px ${FM}`; x.fillText('호외', w - 90, 70);
    x.fillStyle = '#121212'; x.font = `18px ${FM}`; x.textAlign = 'left'; x.fillText('다이쇼 15년 10월 20일', 32, 70);
    // 正木의 사진(5치 사방, 거친 망점 — 얼굴은 흐린 덩어리)
    x.fillStyle = '#b8b0a0'; x.fillRect(30, 140, 210, 230); const r = rng(812);
    for (let yy = 0; yy < 230; yy += 5) for (let xx = 0; xx < 210; xx += 5) { const dx = (xx - 105) / 70, dy = (yy - 100) / 85, d = dx * dx + dy * dy; const v = d < 1 ? 0.25 + r() * 0.2 : 0.55 + r() * 0.2; x.fillStyle = `rgba(20,20,20,${1 - v})`; x.beginPath(); x.arc(30 + xx + 2.5, 140 + yy + 2.5, 2.2 * (1 - v) + 0.4, 0, 7); x.fill(); }
    x.strokeStyle = '#121212'; x.lineWidth = 2; x.strokeRect(30, 140, 210, 230);
    x.fillStyle = '#121212';
    x.font = `bold 52px ${FM}`; vtext(x, '규슈대 정신병학 교수', w - 60, 160, 50, { gap: 1.0 });
    x.font = `bold 56px ${FM}`; vtext(x, '마사키 박사 투신자살', w - 128, 160, 54, { gap: 1.0 });
    x.font = `bold 24px ${FM}`; vtext(x, '동시에 광인 해방치료장에서 희대의 참살 사건 폭로', w - 190, 150, 22, { gap: 1.0 });
    for (let c = 0; c < 14; c++) scribble(x, w - 226 - c * 20, 150, 700, 13, 813 + c, 'rgba(18,18,18,.6)');
    // 甘粕 담화 상자(고정안 A 증거 ②) — 읽을 수 있는 부분은 원문 한 구절만
    x.strokeStyle = '#121212'; x.lineWidth = 2; x.strokeRect(270, 400, 220, 300);
    x.font = `bold 20px ${FM}`; vtext(x, '아마카스 감시인 담', 470, 416, 19, { gap: 1.0 });
    x.font = `16px ${FM}`; vblock(x, '아버지, 요전에 그 채석장에서 제게 빌려주신 두루마리를 한 번 더 빌려주시지 않겠어요', 440, 414, 15.5, 17, 20, {});
    for (let c = 0; c < 3; c++) scribble(x, 340 - c * 20, 414, 690, 12, 830 + c, 'rgba(18,18,18,.6)');
    x.fillRect(20, 720, w - 40, 3);
    x.font = `bold 48px ${FM}`; vtext(x, '메이노하마 큰불', w - 60, 744, 44, { gap: 1.0 });
    x.font = `bold 28px ${FM}`; vtext(x, '명찰 뇨게쓰지에 번져', w - 120, 750, 26, { gap: 1.0 }); vtext(x, '방화한 여인 불타 죽어', w - 160, 750, 26, { gap: 1.0 });
    for (let c = 0; c < 26; c++) scribble(x, w - 200 - c * 20, 750, h - 40, 13, 840 + c, 'rgba(18,18,18,.6)');
    for (let c = 0; c < 2; c++) scribble(x, 250 - c * 20, 390, 700, 13, 870 + c, 'rgba(18,18,18,.6)');
    for (let c = 0; c < 10; c++) scribble(x, 220 - c * 20, 400, 700, 13, 880 + c, 'rgba(18,18,18,.6)');
  });
  R('saikai-gogai', {
    name: '사이카이 신문 호외(다이쇼 15년 10월 20일)', room: '9 교수실(밤, 조사서 밑)', kind: 'hand', size: [0.4, 0.002, 0.55],
    desc: '밤의 교수실, 아침엔 없던 낡은 신문 호외가 조사서 밑에 깔려 있다 — 「西海新聞」 大正15년 10월 20일 발행, 왼쪽 위에 코안경·의치의 正木 웃는 얼굴 사진(5치 사방, 거친 망점)(구간 14). 표제 「九大精神病学教授 正木博士投身自殺す / 同時に狂人の解放治療場内に勃発せし稀有の惨殺事件曝露す」와 「姪の浜の大火 / 名刹如月寺に延焼 / 放火女無残の焼死を遂ぐ」. 감시인 甘粕의 담화 속 청년의 말 「お父さん、この間あの石切場で、僕に貸して下すった絵巻物を、も一ペン貸して下さいませんか」 = 고정안 A 증거 ②. 「오늘이 11월 20일」을 뒷받침하는 고정안 B의 증거이기도 하다. 참극의 세부는 읽을 수 없는 활자 줄로만 둔다(배려). 반절판 호외 40×55cm, 접힌 자국, 바랜 갱지(판형·담화 상자 제목 「甘粕監視人談」은 고증 추정). 상태: o.folded 면 네 겹으로 접힌 모습.',
    build: (o = {}) => {
      const g = grp();
      if (o.folded) { g.add(B(0.2, 0.008, 0.275, 0xddd5bd, 0, 0.004, 0)); g.add(flat(0.2, 0.275, tex('gogai-fold', 200, 275, (x, w, h) => { paperBG(x, w, h, '#ddd5bd', 891, { age: 0.25 }); x.fillStyle = '#121212'; x.font = `bold 36px ${FM}`; x.textAlign = 'center'; x.fillText('호외', w / 2, 60); for (let c = 0; c < 8; c++) scribble(x, w - 20 - c * 20, 100, h - 20, 12, 892 + c, 'rgba(18,18,18,.6)'); }), 0, 0.0085, 0)); return g; }
      g.add(B(0.4, 0.0015, 0.55, 0xddd5bd, 0, 0.00075, 0, { ink: false }));
      g.add(flat(0.4, 0.55, gogaiTex(), 0, 0.0016, 0));
      return g;
    },
  });

  const mPostTex = (front) => tex('masaki-postcard-' + (front ? 'f' : 'b'), 300, 466, (x, w, h) => {
    paperBG(x, w, h, '#ece6d2', front ? 901 : 902, { age: 0.12 });
    if (front) {
      x.fillStyle = '#1a1614'; x.font = `bold 20px ${FM}`; x.textAlign = 'center'; x.fillText('우편엽서', w / 2, 28);
      x.strokeStyle = '#8a2a22'; x.lineWidth = 2; x.strokeRect(20, 46, 70, 86); x.fillStyle = '#8a2a22'; x.font = `bold 14px ${FM}`; x.fillText('1전 5리', 55, 120); x.beginPath(); x.arc(55, 82, 18, 0, 7); x.stroke();   // 인쇄된 요금 표시(菊 문장 단순화)
      return;
    }
    x.strokeStyle = 'rgba(30,40,90,.9)'; x.fillStyle = 'rgba(30,40,90,.92)'; x.font = `20px ${FM}`;
    const lines = ['면목 없네', 'S 선생과 술 마신 것도 나네', '다시 태어나 새로 하겠네', '아들 내외를 부탁하네', '20일 오후 1시　M이', 'W 형　족하'];
    lines.forEach((s, i) => htext(x, s, 26 + (i >= 4 ? 40 : 0), 110 + i * 54, 20, { jit: 0.12, rise: 0.09, seed: 903 + i }));
  });
  R('masaki-postcard', {
    name: '관제엽서 ‘면목 없네…’(M → W)', room: '9 교수실(밤, 호외 밑)', kind: 'hand', size: [0.09, 0.0006, 0.14],
    desc: '호외 밑에 깔린 관제엽서 뒷면, 낯익은 오른쪽으로 올라가는 펜글씨로 다섯~여섯 줄 — 「面目無い / Ｓ先生と酒を飲んだのも僕だ / 生れかわって遣り直す / 忰と嫁の将来を頼む / 二十日午後一時　Ｍより / Ｗ兄　足下」(구간 14). 斎藤 익사의 동석자 자백이자 正木의 유서, 「忰と嫁」 = 呉一郎과 모요코. 고정안 A 증거 ③. 다이쇼 시대 관제엽서(9×14cm, 1전5리), 파란 잉크 펜글씨가 오른쪽 위로 올라간다(앞면 표기는 고증 추정 — 원작엔 수신처 묘사가 없어 비워 둠). 상태: o.front 면 앞면(요금 인쇄, 수신처 공란).',
    build: (o = {}) => grp(B(0.09, 0.0006, 0.14, 0xece6d2, 0, 0.0003, 0, { ink: false }), flat(0.09, 0.14, mPostTex(!!o.front), 0, 0.00065, 0)),
  });
})();
