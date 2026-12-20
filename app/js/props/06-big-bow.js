// 〈글로버 가 11번지〉 소품 — 원작: The Big Bow Mystery (Israel Zangwill, 1891). 근거: research/originals/06-big-bow.md, design/themes/06-big-bow.md
// 무대: 1888년 12월 4일(화) 아침 런던 보우 글러버 가 11번지, 그리고 이듬해 1~3월의 심리장·클럽 홀·법정·내무장관 서재.
// 단위 m. 바닥·손 소품은 밑면 y=0·가로세로 중심이 원점·앞면 +z. 벽 소품은 등이 z=0, 실제 높이에 만든다.
// 기본 상태(옵션 없음)는 '평상시'다. 사건 상태는 o.open, o.lit, o.locked, o.bolted, o.broken 같은 옵션으로 켠다.
// 수위: 시신·상처는 만들지 않는다(설계서 1-2의 처리 방안 참고). 권총도 만들지 않는다.
(() => {
  const T = G.Toon;
  const ID = '06-big-bow';
  G.PropLib.theme(ID, { title: '글로버 가 11번지', desc: '1888년 12월 4일 아침, 런던 보우의 안개. 안에서 잠기고 빗장 걸린 2층 앞방과 문이 부서지는 1초.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, H = PI / 2;

  // ---------- 방 이름(설계서 1-2와 같다) ----------
  const RM = {
    common: '공용(여러 방)', kitchen: '1. 11번지 부엌', hall: '2. 1층 복도와 현관', landing: '3. 계단·2층 층계참·거실',
    street: '4. 글러버 가(안개 낀 아침)', bed: '5. 2층 앞 침실(밀실)', inquest: '6. 검시 심리장(교구 회관)',
    grod: '7. 46번지 그로드먼의 서재', crowl: '8. 크롤의 구둣방', mort: '9. 모틀레이크의 방(1월 밤)',
    club: '10. 브레이크 오 데이 클럽 홀', court: '11. 중앙형사법원 법정', home: '12. 내무장관의 서재',
  };

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    stock: 0x8a7a5c, stockSoot: 0x5e5446, redBrick: 0x8c4a35, slate: 0x4b5058, slateDk: 0x3a3e45, stucco: 0xa69e8e,
    hearthstone: 0xdcd8cc, york: 0x8f8a7e, granite: 0x77767a, sett: 0x5c5a58, soot: 0x26221e, plaster: 0xcfc6b2, lime: 0xd6ccb0,
    deal: 0xa98456, dealDk: 0x8a6a44, dealScrub: 0xc8b48c, grain: 0x6b4a2e, grainDk: 0x4e3420, stonePaint: 0xb5a88a, choc: 0x4a3426,
    mahog: 0x5a2e1e, mahogDk: 0x3e1f14, rosewood: 0x4a2a1c, walnut: 0x5a3e2a, oak: 0x7a5a38, oakDk: 0x5a4028, pine: 0xa07a4c, pineDk: 0x7d5c37,
    ebony: 0x1c1a1a, horn: 0x2a2420, bone: 0xd9ceb0, elm: 0x8a6a48, beech: 0x9a7350,
    iron: 0x2a2b2d, ironLt: 0x45474a, blacklead: 0x232427, steel: 0x7a8086, steelLt: 0xa5abb0, tin: 0x9a9d9c, japan: 0x2b221c,
    japanRed: 0x6a2a1e, brass: 0xb08b3e, brassDk: 0x85672c, copper: 0xa5643c, gold: 0xc9a24a, gilt: 0xb8963f, pewter: 0x8e9090, lead: 0x6a6e72,
    glass: 0xa9b8b4, fogGlass: 0x9ea39c, opal: 0xe8e4d8, china: 0xeeeae0, willow: 0x3d5a8a, brownGlaze: 0x5a3220, stoneware: 0x8a7a64,
    paper: 0xece4cf, paperOld: 0xddd0b0, buff: 0xd2b98a, newsprint: 0xd9d2bf, page: 0xe6dcc2,
    linen: 0xe8e2d2, honeycomb: 0xe2dccd, blanket: 0x8c867a, ticking: 0xd8d2c0, holland: 0xb59a6a, baize: 0x3a5a3a, baizeDk: 0x2d4630,
    horsehair: 0x1e1c1c, leather: 0x5a3a24, leatherDk: 0x3a2618, leatherGreen: 0x2f3f2c, leatherRed: 0x6a2420, velvetRed: 0x6a2a2a,
    coal: 0x1c1c1e, water: 0x8a9a96, tea: 0x2a1a10, egg: 0xf0e6d0, toast: 0xb88a4a, bread: 0xc89a5a,
    cloth: 0x2e2e34, coat: 0x23232a, wool: 0x6c6a66, shawl: 0x7e7c74, bonnet: 0x5a4030, silk: 0x141416, red: 0x9a2a22, flesh: 0xc9a080,
  };

  // ---------- 도우미 ----------
  const tk = (s) => Math.max(0.0012, Math.min(0.014, s * 0.012));
  const mx = (...a) => Math.max(...a.map(Math.abs));
  const grp = (...p) => { const g = new THREE.Group(); p.forEach((m) => m && g.add(m)); return g; };
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  const bx = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => T.box(w, h, d, c, x, y, z, Object.assign({ t: tk(mx(w, h, d)) }, o));
  const cy = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: tk(mx(rt * 2, rb * 2, h)) }, o));
  const bl = (r, c, x = 0, y = 0, z = 0, o = {}) => T.ball(r, c, x, y, z, Object.assign({ t: tk(r * 2) }, o));
  function fin(m, o = {}) {
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t, o.edges === true);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  function mesh(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, o.mat || T.mat(c));
    m.position.set(x, y, z);
    if (o.t == null) { geo.computeBoundingBox(); const s = new THREE.Vector3(); geo.boundingBox.getSize(s); o = Object.assign({}, o, { t: tk(Math.max(s.x, s.y, s.z)) }); }
    return fin(m, o);
  }
  const V2 = (a) => a.map(([r, h]) => new THREE.Vector2(Math.max(0, r), h));
  const lathe = (pts, c, x = 0, y = 0, z = 0, o = {}) => mesh(new THREE.LatheGeometry(V2(pts), o.seg || 20), c, x, y, z, o);
  const torus = (r, tb, c, x = 0, y = 0, z = 0, o = {}) => mesh(new THREE.TorusGeometry(r, tb, o.rs || 8, o.seg || 24, o.arc || PI * 2), c, x, y, z, o);
  const tube = (pts, r, c, o = {}) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]))), o.seg || 20, r, o.rs || 6, false), c, 0, 0, 0, o);
  const ell = (rx, ry, rz, c, x = 0, y = 0, z = 0, o = {}) => mesh(new THREE.SphereGeometry(1, o.ws || 16, o.hs || 12).scale(rx, ry, rz), c, x, y, z, o);
  function shape(pts, holes) {
    const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath();
    (holes || []).forEach((h) => s.holes.push(h));
    return s;
  }
  function rrect(w, h, r, cx = 0, cy0 = 0) {
    const s = new THREE.Shape(), x0 = cx - w / 2, y0 = cy0 - h / 2;
    s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
    s.lineTo(x0 + w, y0 + h - r); s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h);
    s.lineTo(x0 + r, y0 + h); s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
    return s;
  }
  // 앞에서 본 모양을 z 방향 두께로 뽑는다(가운데 정렬)
  const extrude = (shp, depth, c, x = 0, y = 0, z = 0, o = {}) => {
    const g = new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: false, curveSegments: o.cs || 12 });
    g.translate(0, 0, -depth / 2);
    return mesh(g, c, x, y, z, Object.assign({ edges: true }, o));
  };
  // 위에서 본 모양(모양의 +y가 -z 쪽)을 두께 th로 눕혀 뽑는다
  const flat = (shp, th, c, x = 0, y = 0, z = 0, o = {}) => extrude(shp, th, c, x, y, z, Object.assign({ rx: -H }, o));
  const rng = (seed) => { let s = (seed * 7919) % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  // 무늬(캔버스 텍스처)
  const tex = (k, w, h, draw) => T.canvasTex(ID + ':' + k, w, h, draw);
  const tmat = (t, extra) => T.mat(0xffffff, Object.assign({ map: t }, extra));
  const amat = (t) => T.mat(0xffffff, { map: t, transparent: true, depthWrite: false, alphaTest: 0.03, side: THREE.DoubleSide });
  const glass = (op = 0.3, c = C.glass) => T.mat(c, { transparent: true, opacity: op, depthWrite: false });
  const basic = (c) => new THREE.MeshBasicMaterial({ color: c });
  const basicT = (c, op) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false });
  // 면마다 다른 재질 상자: 0 +x, 1 -x, 2 위, 3 아래, 4 앞, 5 뒤
  function faceBox(w, h, d, c, faces, x = 0, y = 0, z = 0, o = {}) {
    const s = T.mat(c);
    const arr = [0, 1, 2, 3, 4, 5].map((i) => (faces[i] ? tmat(faces[i]) : s));
    return bx(w, h, d, c, x, y, z, Object.assign({ mat: arr }, o));
  }
  const topBox = (w, h, d, c, t, x, y, z, o) => faceBox(w, h, d, c, { 2: t }, x, y, z, o);
  const frontBox = (w, h, d, c, t, x, y, z, o) => faceBox(w, h, d, c, { 4: t }, x, y, z, o);
  function decal(w, d, t, x = 0, y = 0.003, z = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), amat(t));
    m.rotation.x = -H; m.rotation.z = rz; m.position.set(x, y, z); m.receiveShadow = true; m.renderOrder = 2;
    return m;
  }
  function card(w, h, t, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), o.alpha ? amat(t) : T.mat(0xffffff, { map: t, side: THREE.DoubleSide }));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    m.receiveShadow = true; if (o.alpha) m.renderOrder = 2;
    return m;
  }
  function disc(r, t, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32), tmat(t));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry;
    return m;
  }
  function glowBall(r, c, x, y, z, op) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), op ? basicT(c, op) : basic(c)); m.position.set(x, y, z); return m; }
  function flame(x, y, z, s = 1) {
    const g = grp();
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.006 * s, 10, 8).scale(1, 2.4, 1), basic(0xffd27a)); f.position.set(x, y + 0.012 * s, z); g.add(f);
    g.add(glowBall(0.016 * s, 0xffb347, x, y + 0.012 * s, z, 0.25));
    return g;
  }
  // 가스 박쥐날개 불꽃(납작한 부채꼴)
  function gasFlame(x, y, z) {
    const g = grp();
    const f = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.022, 0.016, 0.004), basic(0xffe2a0)); f.position.set(x, y + 0.016, z); g.add(f);
    const c = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6).scale(0.006, 0.006, 0.003), basic(0x7aa0ff)); c.position.set(x, y + 0.003, z); g.add(c);
    g.add(glowBall(0.05, 0xffd68a, x, y + 0.016, z, 0.18));
    return g;
  }
  // 구겨진 천: 밑면 y≈0, 가운데 정렬
  function cloth(w, d, mat, amp, seed, o = {}) {
    const n = o.seg || 16, geo = new THREE.PlaneGeometry(w, d, n, n), p = geo.attributes.position, r = rng(seed);
    const k1 = 5 + r() * 5, k2 = 4 + r() * 6, k3 = 9 + r() * 6, a = r() * 6, b = r() * 6;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / w, v = p.getY(i) / d;
      const e = Math.max(0, 1 - Math.max(Math.abs(u), Math.abs(v)) * 2);
      let z = (Math.sin(u * k1 + a) * Math.cos(v * k2 + b) * 0.5 + 0.5) * 0.7 + (Math.sin((u + v) * k3) * 0.5 + 0.5) * 0.3;
      z *= amp * (0.25 + 0.75 * Math.pow(e, o.peak || 0.6));
      p.setZ(i, z);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.rotation.x = -H; m.position.y = 0.002; m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t || 0.002, false);
    return m;
  }
  const legs4 = (g, w, d, h, s, c, inset = 0.02) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(bx(s, h, s, c, a * (w / 2 - inset - s / 2), h / 2, b * (d / 2 - inset - s / 2))));
  const turned = (h, r, c, x, z, y0 = 0) => lathe([[r * 0.7, 0], [r * 0.8, h * 0.05], [r * 0.55, h * 0.1], [r * 0.85, h * 0.22], [r * 0.5, h * 0.4], [r * 0.6, h * 0.7], [r, h * 0.8], [r, h * 0.98], [r * 0.6, h]], c, x, y0, z, { seg: 10 });
  const turnedLegs = (g, w, d, h, r, c, inset = 0.03) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(turned(h, r, c, a * (w / 2 - inset), b * (d / 2 - inset))));

  // ---------- 캔버스 그리기 ----------
  function paperBg(x, w, h, col = '#ece3cc', age = 0.25) {
    x.fillStyle = col; x.fillRect(0, 0, w, h);
    const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(120,90,40,${age})`);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  }
  function scrawl(x, x0, y0, w, n, lh, col = '#2a241e', seed = 1) {
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, lh * 0.09); x.lineJoin = 'round';
    for (let i = 0; i < n; i++) {
      const y = y0 + i * lh, len = w * (i === n - 1 ? 0.45 : 0.82 + r() * 0.18);
      x.beginPath(); x.moveTo(x0, y);
      for (let t = 0; t < len; t += lh * 0.16) x.lineTo(x0 + t, y - Math.abs(Math.sin(t * 0.7 + r() * 3)) * lh * (r() > 0.25 ? 0.38 : 0.08));
      x.stroke();
    }
  }
  function wrap(x, text, x0, y0, maxW, lh) {
    let line = '', y = y0;
    text.split(' ').forEach((wd) => { const t = line ? line + ' ' + wd : wd; if (x.measureText(t).width > maxW && line) { x.fillText(line, x0, y); line = wd; y += lh; } else line = t; });
    if (line) x.fillText(line, x0, y);
    return y;
  }
  function greyCols(x, x0, y0, w, h, cols, lh = 8, seed = 3) {
    const r = rng(seed), cw = w / cols;
    x.fillStyle = 'rgba(40,36,30,.55)';
    for (let c = 0; c < cols; c++) for (let y = y0; y < y0 + h; y += lh) {
      const lw = (cw - 10) * (r() < 0.12 ? 0.5 + r() * 0.4 : 1);
      x.fillRect(x0 + c * cw + 4, y, lw, lh * 0.45);
    }
    x.strokeStyle = 'rgba(40,36,30,.5)'; x.lineWidth = 1;
    for (let c = 1; c < cols; c++) { x.beginPath(); x.moveTo(x0 + c * cw, y0); x.lineTo(x0 + c * cw, y0 + h); x.stroke(); }
  }
  const SERIF = 'Georgia, "Times New Roman", serif';
  const HAND = '"Segoe Script", "Brush Script MT", "Apple Chancery", cursive';
  function say(x, s, X, Y, size, o = {}) {
    x.font = `${o.style || ''} ${size}px ${o.font || SERIF}`; x.fillStyle = o.col || '#1d1a16'; x.textAlign = o.align || 'left'; x.textBaseline = 'alphabetic';
    x.fillText(s, X, Y);
  }
  function handLines(x, lines, x0, y0, lh, size, col = '#2a2238') {
    x.font = `${size}px ${HAND}`; x.fillStyle = col; x.textAlign = 'left';
    lines.forEach((l, i) => x.fillText(l, x0, y0 + i * lh));
  }
  function inkBlot(x, X, Y, r, seed) { const q = rng(seed); x.fillStyle = 'rgba(30,24,40,.8)'; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(X + (q() - 0.5) * r * 3, Y + (q() - 0.5) * r * 3, r * 0.25 * q(), 0, 7); x.fill(); } }
  function stain(x, w, h, n, seed, col = 'rgba(110,80,40,.15)') { const q = rng(seed); x.fillStyle = col; for (let i = 0; i < n; i++) { x.beginPath(); x.ellipse(q() * w, q() * h, 6 + q() * 26, 5 + q() * 18, q() * 3, 0, 7); x.fill(); } }

  // 종이 한 장(바닥에 눕힘): 크기 w×d, 텍스처 pw×ph
  function sheetProp(k, w, d, pw, ph, draw, o = {}) {
    const t = tex(k, pw, ph, draw);
    const g = grp(bx(w, 0.0015, d, o.c || C.paper, 0, 0.00075, 0, { t: 0.0006 }));
    g.add(card(w, d, t, 0, 0.0016, 0, { rx: -H, rz: o.rz || 0 }));
    if (o.fold) [1, 2].forEach((i) => g.add(bx(w, 0.0004, 0.0015, 0xbfb49a, 0, 0.0018, -d / 2 + i * d / 3, { ink: false })));
    return at(g, 0, 0.003, 0);
  }
  // 책(바닥에 눕힘): 등 -x, 앞마구리 +x, 표지 텍스처 위
  function book(w, th, d, col, coverTex, o = {}) {
    const g = grp(), bt = Math.min(0.004, th * 0.12);
    g.add(bx(w, bt, d, col, 0, bt / 2, 0));
    g.add(bx(w - 0.006, th - 2 * bt, d - 0.008, o.page || C.page, 0.002, th / 2, 0, { t: 0.0008 }));
    g.add(coverTex ? topBox(w, bt, d, col, coverTex, 0, th - bt / 2, 0) : bx(w, bt, d, col, 0, th - bt / 2, 0));
    g.add(cy(th / 2, th / 2, d, col, -w / 2 + 0.002, th / 2, 0, { rx: H, seg: 10 }));
    return g;
  }
  // 열쇠: 길이 len, 바닥에 눕힘(고리 -x, 날 +x)
  function makeKey(len, c, o = {}) {
    const g = grp(), tb = len * 0.028, y = tb;
    g.add(ell(len * 0.17, tb, len * 0.13, c, -len * 0.33, y, 0, { ws: 18, hs: 8 }));
    g.add(ell(len * 0.1, tb * 1.05, len * 0.07, 0x111111, -len * 0.33, y, 0, { ws: 14, hs: 6, ink: false }));
    g.add(cy(len * 0.03, len * 0.03, len * 0.05, c, -len * 0.15, y, 0, { rz: H }));
    const sl = len * 0.55;
    g.add(cy(len * 0.021, len * 0.021, sl, c, -len * 0.12 + sl / 2, y, 0, { rz: H, seg: 10 }));
    g.add(bl(len * 0.024, c, len * 0.43, y, 0));
    const bw = len * 0.12, bd = len * 0.2;
    g.add(bx(bw, tb * 1.4, bd, c, len * 0.36, y, bd / 2));
    g.add(bx(bw * 0.22, tb * 1.45, bd * 0.55, 0x111111, len * 0.34, y, bd * 0.62, { ink: false }));
    g.add(bx(bw * 0.18, tb * 1.45, bd * 0.3, 0x111111, len * 0.4, y, bd * 0.82, { ink: false }));
    if (o.fluff) { const r = rng(o.fluff); for (let i = 0; i < 9; i++) g.add(tube([[-len * 0.3 + r() * len * 0.6, y + 0.002, (r() - 0.5) * 0.02], [-len * 0.2 + r() * len * 0.6, y + 0.003, (r() - 0.5) * 0.03], [-len * 0.25 + r() * len * 0.7, y + 0.001, (r() - 0.5) * 0.035]], 0.0004, i % 3 ? 0x151313 : 0x8a7a64, { seg: 8, rs: 3, ink: false })); }
    return g;
  }
  // 접이식 면도칼(바닥에 눕힘). open이면 날이 -x 쪽으로 펼쳐진다
  function razor(scaleC, open, o = {}) {
    const g = grp(), L = 0.148, W = 0.017, st = 0.0028, gap = 0.0042, px = -L / 2 + 0.01;
    const sc = rrect(L, W, W * 0.45);
    g.add(flat(sc, st, scaleC, 0, st / 2, 0));
    g.add(flat(sc, st, scaleC, 0, st * 1.5 + gap, 0));
    g.add(bx(0.012, gap, W * 0.6, scaleC, L / 2 - 0.01, st + gap / 2, 0));
    [px, L / 2 - 0.01].forEach((xx) => g.add(cy(0.0022, 0.0022, 2 * st + gap + 0.0006, C.brass, xx, st + gap / 2, 0, { ink: false, seg: 8 })));
    const B = grp(); B.position.set(px, st + gap / 2, 0);
    const bp = shape([[0, -0.0035], [0.028, -0.0035], [0.033, -0.0085], [0.104, -0.0085], [0.108, 0.002], [0.104, 0.0085], [0.03, 0.0085], [0, 0.004]]);
    B.add(flat(bp, 0.0018, o.blade || C.steelLt, 0, 0, 0, { t: 0.0005 }));
    B.add(bx(0.07, 0.0019, 0.002, 0xdfe3e6, 0.068, 0, 0.0075, { ink: false }));
    if (o.mark) B.add(card(0.022, 0.006, o.mark, 0.016, 0.00095, 0, { rx: -H }));
    B.rotation.y = open ? PI * 0.97 : 0;
    g.add(B);
    return g;
  }

  // ---------- 벽지와 바닥 무늬 ----------
  function wallpaperTex(kind) {
    return tex('wp-' + kind, 256, 512, (x, w, h) => {
      const r = rng(kind.length * 7 + 3);
      if (kind === 'damask') {
        x.fillStyle = '#6e5236'; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(40,26,14,.45)';
        for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) { const cx = i * 96 + (j % 2) * 48 + 24, c0 = j * 96 + 40; x.beginPath(); x.ellipse(cx, c0, 22, 34, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx, c0 - 40, 6, 10, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx, c0 + 40, 6, 10, 0, 0, 7); x.fill(); }
      } else if (kind === 'granite') {
        x.fillStyle = '#8a6e4a'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 1600; i++) { x.fillStyle = ['rgba(40,30,20,.5)', 'rgba(200,180,140,.35)', 'rgba(90,60,40,.5)'][i % 3]; x.fillRect(r() * w, r() * h, 2, 2); }
      } else if (kind === 'stripe') {
        x.fillStyle = '#9a8a6a'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(70,50,30,.35)'; x.fillRect(i * 32, 0, 12, h); x.fillStyle = 'rgba(120,40,30,.25)'; x.fillRect(i * 32 + 18, 0, 3, h); }
      } else if (kind === 'lime') {
        x.fillStyle = '#d6ccb0'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(150,130,100,.12)'; x.fillRect(r() * w, r() * h, 20 + r() * 40, 3); }
      } else { // sprig: 싸구려 잔꽃 무늬 종이
        x.fillStyle = '#c8b68c'; x.fillRect(0, 0, w, h);
        for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) {
          const cx = i * 32 + (j % 2) * 16 + 8, c0 = j * 32 + 10;
          x.fillStyle = '#8a4e3a'; x.beginPath(); x.ellipse(cx, c0, 3, 4, 0.5, 0, 7); x.fill();
          x.fillStyle = '#5f6a44'; x.beginPath(); x.ellipse(cx + 4, c0 + 5, 4, 2, 0.6, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx - 4, c0 + 5, 4, 2, -0.6, 0, 7); x.fill();
        }
        x.strokeStyle = 'rgba(80,60,40,.25)'; x.lineWidth = 1; x.beginPath(); x.moveTo(1, 0); x.lineTo(1, h); x.stroke();
      }
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(40,30,20,.35)'); g.addColorStop(0.3, 'rgba(40,30,20,0)'); g.addColorStop(1, 'rgba(40,30,20,.12)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      stain(x, w, h, 5, kind.length, 'rgba(90,70,40,.12)');
    });
  }

  // =====================================================================
  // 공용 구조물(여러 방에 쓴다)
  // =====================================================================
  R('papered-wall', {
    name: '벽 한 칸(벽지·걸레받이)', room: RM.common, kind: 'wall', size: [1.0, 2.6, 0.035],
    desc: '고증 추정: 1870~80년대 이스트엔드 셋집의 회반죽 벽에 바른 싸구려 기계 인쇄 벽지 1 m 폭 한 칸. 위쪽은 가스 그을음으로 어둡고 얼룩이 있다. 옵션: o.paper = sprig(침실, 기본) | damask(거실) | granite(복도, 아래 초콜릿색 칠 징두리) | lime(부엌, 석회칠+징두리) | stripe(서재·법원), o.h 천장 높이(기본 2.6).',
    build: (o = {}) => {
      const h = o.h || 2.6, kind = o.paper || 'sprig';
      const g = grp(frontBox(1.0, h, 0.012, C.plaster, wallpaperTex(kind), 0, h / 2, 0.006, { ink: false }));
      g.add(bx(1.0, 0.16, 0.022, kind === 'lime' ? C.choc : C.grain, 0, 0.08, 0.023));
      g.add(bx(1.0, 0.015, 0.01, kind === 'lime' ? C.choc : C.grainDk, 0, 0.165, 0.03));
      if (kind === 'granite' || kind === 'lime') {
        g.add(bx(1.0, 0.9, 0.003, C.choc, 0, 0.16 + 0.45, 0.0135, { ink: false }));
        g.add(bx(1.0, 0.035, 0.02, C.grain, 0, 1.075, 0.022));
      } else g.add(bx(1.0, 0.03, 0.02, C.grain, 0, h - 0.32, 0.022));
      return g;
    },
  });

  R('floor-patch', {
    name: '바닥 1 m²(마루·바닥천·판석)', room: RM.common, kind: 'floor', size: [1.0, 0.025, 1.0],
    desc: '고증 추정: o.kind = boards(기본, 16.5 cm 폭 전나무 마룻널, 못 자국·옹이·닳은 길) | oilcloth(복도 바닥천: 갈색·붉은 기하 무늬 유포, 가운데가 닳음) | flags(부엌 요크 판석). 방 바닥은 이 판을 깔아 만든다.',
    build: (o = {}) => {
      const kind = o.kind || 'boards';
      const t = tex('floor-' + kind, 320, 320, (x, w, h) => {
        const r = rng(kind.length + 11);
        if (kind === 'oilcloth') {
          x.fillStyle = '#6e4430'; x.fillRect(0, 0, w, h);
          const s = 40;
          for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#8a5a38' : '#5a3a2a'; x.fillRect(i * s + 3, j * s + 3, s - 6, s - 6); x.fillStyle = '#b08a4a'; x.beginPath(); x.moveTo(i * s + s / 2, j * s + 8); x.lineTo(i * s + s - 8, j * s + s / 2); x.lineTo(i * s + s / 2, j * s + s - 8); x.lineTo(i * s + 8, j * s + s / 2); x.closePath(); x.fill(); }
          const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(60,40,25,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
        } else if (kind === 'flags') {
          x.fillStyle = '#5e5a52'; x.fillRect(0, 0, w, h);
          [[0, 0, 190, 140], [190, 0, 130, 140], [0, 140, 120, 180], [120, 140, 200, 180]].forEach(([a, b, c, d]) => { const v = 120 + Math.floor(r() * 30); x.fillStyle = `rgb(${v + 14},${v + 8},${v - 4})`; x.fillRect(a + 3, b + 3, c - 6, d - 6); });
          stain(x, w, h, 8, 4, 'rgba(40,36,30,.18)');
        } else {
          x.fillStyle = '#6a5034'; x.fillRect(0, 0, w, h);
          const n = 6, bw = w / n;
          for (let i = 0; i < n; i++) {
            const v = r(); x.fillStyle = v < 0.33 ? '#a07e54' : v < 0.66 ? '#96764e' : '#a8875c'; x.fillRect(i * bw + 1.5, 0, bw - 3, h);
            x.strokeStyle = 'rgba(70,50,30,.35)'; x.lineWidth = 1; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(i * bw + 6 + r() * (bw - 12), 0); x.lineTo(i * bw + 6 + r() * (bw - 12), h); x.stroke(); }
            x.fillStyle = '#2a2420'; [0.12, 0.88].forEach((yy) => { x.fillRect(i * bw + 8, yy * h, 3, 3); x.fillRect(i * bw + bw - 11, yy * h, 3, 3); });
            if (r() < 0.5) { x.fillStyle = 'rgba(70,45,25,.6)'; x.beginPath(); x.ellipse(i * bw + bw / 2, r() * h, 5, 8, 0, 0, 7); x.fill(); }
            if (r() < 0.4) { x.fillStyle = '#5a4430'; x.fillRect(i * bw, r() * h, bw, 2); }
          }
          x.fillStyle = 'rgba(220,200,160,.12)'; x.fillRect(w * 0.35, 0, w * 0.3, h);
        }
      });
      const col = kind === 'flags' ? C.york : kind === 'oilcloth' ? 0x6e4430 : C.deal;
      return grp(topBox(1.0, 0.025, 1.0, col, t, 0, 0.0125, 0));
    },
  });

  // 4판 문짝(경첩 x=0, +x로 뻗음, z 가운데)
  function leafParts(L, dw, dh, th, col, pcol) {
    const st = 0.1, mu = 0.085, cx = dw / 2;
    L.add(bx(st, dh, th, col, st / 2, dh / 2, 0)); L.add(bx(st, dh, th, col, dw - st / 2, dh / 2, 0));
    [[0.1, 0.2], [0.93, 0.18], [dh - 0.06, 0.12]].forEach(([yy, hh]) => L.add(bx(dw - 2 * st, hh, th, col, cx, yy, 0)));
    const pw = (dw - 2 * st - mu) / 2;
    [[0.2, 0.84], [1.02, dh - 0.12]].forEach(([y0, y1]) => {
      L.add(bx(mu, y1 - y0, th, col, cx, (y0 + y1) / 2, 0));
      [-1, 1].forEach((s) => { L.add(bx(pw, y1 - y0, th * 0.45, pcol, cx + s * (mu / 2 + pw / 2), (y0 + y1) / 2, 0)); });
    });
  }
  R('panel-door', {
    name: '실내 4판 문(싸구려 전나무, 나뭇결 칠)', room: RM.common, kind: 'wall', size: [0.96, 2.08, 0.17],
    desc: '고증 추정: 이 집의 모든 방문(복도→앞방·뒷방·부엌, 층계참→거실). 76×198 cm, 두께 3.5 cm 4판 전나무 문에 참나무 결을 흉내 낸 갈색 칠(graining), 갈색 사기 손잡이, 놋쇠 열쇠 구멍판. 원작 3장: 거실 문은 "left open, with the key inside". 옵션: o.open(각도 또는 true), o.key = in(안쪽에 꽂힘) | out(바깥쪽) | none, o.col 칠 색.',
    build: (o = {}) => {
      const g = grp(), dw = 0.76, dh = 1.98, th = 0.035, lin = 0.12, col = o.col || C.grain;
      [-1, 1].forEach((s) => g.add(bx(0.025, dh + 0.02, lin, C.grain, s * (dw / 2 + 0.0125), (dh + 0.02) / 2, lin / 2)));
      g.add(bx(dw + 0.05, 0.025, lin, C.grain, 0, dh + 0.0325, lin / 2));
      [-1, 1].forEach((s) => g.add(bx(0.075, dh + 0.06, 0.02, C.grainDk, s * (dw / 2 + 0.06), (dh + 0.06) / 2, lin + 0.01)));
      g.add(bx(dw + 0.195, 0.075, 0.02, C.grainDk, 0, dh + 0.0425 + 0.02, lin + 0.01));
      const L = grp(); L.position.set(-dw / 2, 0, lin - th / 2 - 0.005);
      leafParts(L, dw, dh, th, col, C.grainDk);
      [1, -1].forEach((s) => {
        L.add(cy(0.022, 0.022, 0.008, C.brownGlaze, dw - 0.065, 0.95, s * (th / 2 + 0.004), { rx: H, seg: 14 }));
        L.add(bl(0.025, C.brownGlaze, dw - 0.065, 0.95, s * (th / 2 + 0.032)));
        L.add(bx(0.022, 0.05, 0.003, C.brass, dw - 0.065, 0.86, s * (th / 2 + 0.0015)));
      });
      [0.25, dh - 0.25].forEach((yy) => L.add(bx(0.012, 0.09, 0.03, C.iron, 0.004, yy, 0)));
      if (o.key && o.key !== 'none') {
        const s = o.key === 'out' ? -1 : 1, k = makeKey(0.085, C.steel);
        k.rotation.set(0, s > 0 ? -H : H, H); k.position.set(dw - 0.065, 0.86, s * (th / 2 + 0.002)); L.add(k);
      }
      if (o.open) L.rotation.y = -(o.open === true ? 1.25 : o.open);
      g.add(L);
      return g;
    },
  });

  R('sash-window', {
    name: '위아래 오르내리창(2장씩 4칸, 롤 블라인드)', room: RM.common, kind: 'wall', size: [1.15, 1.83, 0.22],
    desc: '고증 추정: 1870~80년대 런던 셋집의 상자틀 오르내리창(two-over-two). 창틀 안쪽 85×155 cm, 창턱 높이 90 cm. 아래 창의 맞닿는 살에 놋쇠 회전 걸쇠(fastener)와 위 창의 받이(catch). 원작 2·3장: 침실 창 둘 "bolted, the fasteners being firmly fixed in the catches", 보도까지 약 18피트. 드랩덤프 부인 방 창은 롤 블라인드(1장). 옵션: o.locked(걸쇠 잠김), o.open(아래 창을 40 cm 올림), o.blind(0~1 블라인드 내림 정도, 기본 0.12), o.clear(안개 없는 유리), o.sill(창턱 높이).',
    build: (o = {}) => {
      const g = grp(), W = 0.85, Hh = 1.55, y0 = o.sill != null ? o.sill : 0.9, half = Hh / 2, fc = C.stonePaint;
      // Mist still separates the two states. Do not light it like a wall
      // when the indoor lamp falls across the sash at a grazing angle.
      const gl = new THREE.MeshBasicMaterial({color:o.clear?0xb3c6cc:0xabb2b0,
        transparent:true,opacity:o.clear?.085:.26,depthWrite:false});
      [-1, 1].forEach((s) => g.add(bx(0.07, Hh + 0.08, 0.13, fc, s * (W / 2 + 0.035), y0 + Hh / 2, 0.065)));
      g.add(bx(W + 0.14, 0.08, 0.13, fc, 0, y0 + Hh + 0.04, 0.065));
      [-1, 1].forEach((s) => g.add(bx(0.07, Hh + 0.2, 0.02, fc, s * (W / 2 + 0.105), y0 + Hh / 2 + 0.02, 0.14)));
      g.add(bx(W + 0.28, 0.07, 0.02, fc, 0, y0 + Hh + 0.12, 0.14));
      g.add(bx(W + 0.3, 0.03, 0.22, fc, 0, y0 - 0.015, 0.11));
      g.add(bx(W + 0.2, 0.09, 0.02, fc, 0, y0 - 0.075, 0.14));
      const sash = (zc, yb, lower) => {
        const S = grp(), sh = half + 0.02, rail = 0.05;
        S.add(bx(W, rail, 0.04, fc, 0, yb + rail / 2, zc)); S.add(bx(W, lower ? 0.04 : rail, 0.04, fc, 0, yb + sh - (lower ? 0.02 : rail / 2), zc));
        [-1, 1].forEach((s) => S.add(bx(0.045, sh, 0.04, fc, s * (W / 2 - 0.0225), yb + sh / 2, zc)));
        S.add(bx(0.022, sh - 0.08, 0.03, fc, 0, yb + sh / 2, zc));
        S.add(new THREE.Mesh(new THREE.BoxGeometry(W - 0.09, sh - 0.08, 0.004), gl).translateY(yb + sh / 2).translateZ(zc));
        return S;
      };
      const lift = o.open ? 0.4 : 0;
      g.add(sash(0.045, y0 + half - 0.02, false));
      const Lw = sash(0.09, y0 + lift, true); g.add(Lw);
      const my = y0 + lift + half + 0.02;
      const F = grp(); F.position.set(0, my + 0.004, 0.09);
      F.add(bx(0.055, 0.006, 0.028, C.brass, 0, 0, 0.004));
      const arm = bx(0.05, 0.006, 0.012, C.brass, 0, 0.007, 0); arm.position.x = o.locked ? 0 : 0.018; arm.rotation.y = o.locked ? H : 0; arm.position.z = o.locked ? -0.022 : 0.004;
      F.add(arm); F.add(bl(0.006, C.brass, 0, 0.012, 0.004));
      g.add(F);
      if (!o.open) g.add(bx(0.03, 0.012, 0.016, C.brass, 0, my + 0.006, 0.058));
      const bdown = o.blind != null ? o.blind : 0.12, bh = Math.max(0.02, bdown * Hh);
      g.add(cy(0.022, 0.022, W + 0.06, C.holland, 0, y0 + Hh - 0.02, 0.135, { rz: H, seg: 12 }));
      g.add(bx(W + 0.02, bh, 0.003, C.holland, 0, y0 + Hh - 0.02 - bh / 2, 0.16, { t: 0.002 }));
      g.add(cy(0.006, 0.006, W, C.deal, 0, y0 + Hh - 0.02 - bh, 0.161, { rz: H, seg: 8 }));
      g.add(cy(0.0015, 0.0015, 0.25, 0xd8ccae, 0, y0 + Hh - 0.15 - bh, 0.163, { ink: false, seg: 5 }));
      g.add(torus(0.012, 0.0025, C.bone, 0, y0 + Hh - 0.29 - bh, 0.163, { seg: 14 }));
      return g;
    },
  });

  R('register-grate', {
    name: '침실·거실 벽난로(무쇠 레지스터 그레이트)', room: RM.common, kind: 'wall', size: [1.09, 1.09, 0.47],
    desc: '고증 추정: 1880년대 셋집 침실·거실용 작은 무쇠 레지스터 그레이트(아치 개구 42 cm)와 갈색 칠 전나무 맨틀피스(높이 1.1 m), 돌 화로판, 무쇠 펜더. 원작 2·3장: 침실 굴뚝은 "too narrow to admit of the passage of even a child". 옵션: o.lit(석탄불), o.soot(그을음 검사 뒤 화로판에 쏟은 그을음).',
    build: (o = {}) => {
      const g = grp(), mw = 1.05, mh = 1.1, gw = 0.66, gh = 0.72;
      [-1, 1].forEach((s) => g.add(bx(0.13, mh - 0.04, 0.05, C.grain, s * (mw / 2 - 0.065), (mh - 0.04) / 2, 0.025)));
      g.add(bx(mw, 0.2, 0.05, C.grain, 0, mh - 0.14, 0.025));
      g.add(bx(mw + 0.02, 0.03, 0.17, C.grain, 0, mh - 0.025, 0.085));
      g.add(bx(mw - 0.06, 0.02, 0.03, C.grainDk, 0, mh - 0.05, 0.16));
      const ow = 0.42, oh = 0.56;
      const hole = new THREE.Path(); hole.moveTo(-ow / 2, 0.06); hole.lineTo(ow / 2, 0.06); hole.lineTo(ow / 2, oh - ow / 2); hole.absarc(0, oh - ow / 2, ow / 2, 0, PI, false); hole.lineTo(-ow / 2, 0.06);
      g.add(extrude(shape([[-gw / 2, 0], [gw / 2, 0], [gw / 2, gh], [-gw / 2, gh]], [hole]), 0.025, C.blacklead, 0, 0, 0.0325));
      g.add(bx(ow, oh, 0.01, 0x121212, 0, oh / 2 + 0.03, 0.005, { ink: false }));
      g.add(bx(ow - 0.04, 0.012, 0.012, C.iron, 0, oh - 0.12, 0.03, { rx: 0.3 }));
      for (let i = 0; i < 3; i++) g.add(cy(0.006, 0.006, ow - 0.06, C.iron, 0, 0.12 + i * 0.05, 0.05, { rz: H, seg: 6 }));
      g.add(bx(ow - 0.06, 0.02, 0.08, C.iron, 0, 0.085, 0.05));
      const r = rng(5);
      for (let i = 0; i < 9; i++) g.add(bl(0.022 + r() * 0.012, o.lit && i % 2 ? 0x7a2a12 : C.coal, -0.13 + r() * 0.26, 0.12 + r() * 0.08, 0.045 + r() * 0.02, { t: 0.002 }));
      if (o.lit) { const f = G.PropLib.fire({ w: 0.3, d: 0.06, h: 0.2, kind: 'coal', spread: 0.25, sparks: 5, power: 0.8, back: 0.035, gw: 0.4, gh: 0.42, seed: 6 }); f.position.set(0, 0.17, 0.05); g.add(f); }
      g.add(bx(mw + 0.04, 0.03, 0.42, C.york, 0, 0.015, 0.25));
      g.add(bx(gw + 0.2, 0.08, 0.012, C.iron, 0, 0.07, 0.46));
      [-1, 1].forEach((s) => g.add(bx(0.012, 0.08, 0.3, C.iron, s * (gw / 2 + 0.1), 0.07, 0.31)));
      if (o.soot) g.add(decal(0.5, 0.3, tex('soot', 128, 96, (x, w, h) => { x.clearRect(0, 0, w, h); const q = rng(8); for (let i = 0; i < 200; i++) { x.fillStyle = `rgba(20,18,16,${0.2 + q() * 0.5})`; x.fillRect(w / 2 + (q() - 0.5) * w * q(), h / 2 + (q() - 0.5) * h * q(), 2, 2); } }), 0, 0.031, 0.2));
      return g;
    },
  });

  R('gas-bracket', {
    name: '벽 가스등(백조목 브래킷, 박쥐날개 버너)', room: RM.common, kind: 'wall', size: [0.12, 0.29, 0.33],
    desc: '원작 1장: 부인이 거실에서 "lit the gas". 가스비는 주당 1실링 정액. 고증 추정: 놋쇠 벽 로제트에서 휘어 나온 관, 꼭지, 박쥐날개(batwing) 버너와 반투명 젖빛 유리 갓. 높이 1.9~2.1 m. 옵션: o.lit, o.globe(기본 true; false면 복도용 맨 불꽃).',
    build: (o = {}) => {
      const g = grp(), y = 1.85;
      g.add(cy(0.045, 0.05, 0.02, C.brass, 0, y, 0.01, { rx: H }));
      g.add(tube([[0, y, 0.02], [0, y, 0.1], [0, y + 0.03, 0.2], [0, y + 0.06, 0.25], [0, y + 0.08, 0.27]], 0.009, C.brass, { seg: 16 }));
      g.add(bx(0.05, 0.008, 0.008, C.brass, 0, y + 0.01, 0.12));
      g.add(cy(0.008, 0.008, 0.03, C.brass, 0, y + 0.1, 0.27));
      g.add(cy(0.012, 0.009, 0.015, C.brass, 0, y + 0.12, 0.27));
      if (o.globe !== false) {
        g.add(lathe([[0.025, 0], [0.05, 0.02], [0.06, 0.07], [0.05, 0.12], [0.04, 0.14]], C.opal, 0, y + 0.1, 0.27, { mat: glass(0.55, C.opal), ink: false, seg: 18 }));
        g.add(cy(0.03, 0.03, 0.012, C.brass, 0, y + 0.105, 0.27));
      }
      if (o.lit) g.add(gasFlame(0, y + 0.128, 0.27));
      return g;
    },
  });

  R('gasolier', {
    name: '천장 가스 샹들리에(2구 놋쇠)', room: RM.common, kind: 'floor', size: [0.84, 1.02, 0.12],
    desc: '고증 추정: 교회 회관·클럽 홀·법정·서재의 천장에 매다는 놋쇠 가스 펜던트(2구, 젖빛 유리 갓). 바닥 소품 규칙대로 밑면 y=0으로 만들었고, 설치할 때 (천장 높이 − 1.02 m)만큼 올린다. 원작 9장: 클럽 홀의 가스등은 계량기를 잠그자 한꺼번에 꺼졌다. 옵션: o.lit.',
    build: (o = {}) => {
      const g = grp(), top = 1.02;
      g.add(cy(0.06, 0.05, 0.03, C.brass, 0, top - 0.015, 0));
      g.add(cy(0.009, 0.009, 0.6, C.brass, 0, top - 0.33, 0));
      g.add(bl(0.04, C.brass, 0, 0.36, 0));
      g.add(lathe([[0, 0], [0.02, 0.01], [0.03, 0.05], [0.015, 0.08], [0, 0.09]], C.brass, 0, 0.26, 0));
      [-1, 1].forEach((s) => {
        g.add(tube([[0, 0.36, 0], [s * 0.15, 0.33, 0], [s * 0.3, 0.24, 0], [s * 0.36, 0.2, 0]], 0.008, C.brass, { seg: 16 }));
        g.add(cy(0.012, 0.01, 0.04, C.brass, s * 0.36, 0.17, 0));
        g.add(lathe([[0.02, 0], [0.05, 0.02], [0.06, 0.07], [0.05, 0.12], [0.04, 0.14]], C.opal, s * 0.36, 0.0, 0, { mat: glass(0.55, C.opal), ink: false, seg: 18 }));
        if (o.lit) g.add(gasFlame(s * 0.36, 0.05, 0));
      });
      return g;
    },
  });

  R('coal-scuttle', {
    name: '석탄 통(흑칠 무쇠 석탄 헬멧)', room: RM.common, kind: 'floor', size: [0.32, 0.47, 0.37],
    desc: '고증 추정: 방마다 벽난로 옆에 두는 흑칠(japanned) 무쇠 석탄 통. 앞으로 벌어진 주둥이, 들손, 안에 석탄 덩이. 원작 1장: 부인은 "the contrariety of coal"을 다루는 데 능숙하다.',
    build: () => {
      const g = grp();
      g.add(cy(0.16, 0.13, 0.3, C.japan, 0, 0.17, 0));
      g.add(cy(0.13, 0.13, 0.02, C.japan, 0, 0.01, 0));
      g.add(bx(0.22, 0.12, 0.012, C.japan, 0, 0.31, 0.17, { rx: -0.65 }));
      [-1, 1].forEach((s) => g.add(bx(0.012, 0.1, 0.12, C.japan, s * 0.11, 0.3, 0.13, { rx: -0.3 })));
      g.add(torus(0.13, 0.008, C.brass, 0, 0.33, -0.02, { arc: PI, ry: H, seg: 16 }));
      const r = rng(3);
      for (let i = 0; i < 8; i++) g.add(bl(0.03 + r() * 0.015, C.coal, (r() - 0.5) * 0.2, 0.3 + r() * 0.04, (r() - 0.5) * 0.18, { t: 0.002 }));
      g.add(bx(0.02, 0.012, 0.012, C.brass, 0, 0.32, -0.15));
      return g;
    },
  });

  R('paraffin-lamp', {
    name: '석유등(유리 몸통 탁상 램프)', room: RM.common, kind: 'hand', size: [0.14, 0.47, 0.14],
    desc: '고증 추정: 가스비를 아끼는 부엌·구둣방의 석유(paraffin) 탁상 램프. 놋쇠 받침, 유리 기름통, 납작 심지 버너, 유리 굴뚝. 옵션: o.lit.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.065, 0], [0.068, 0.012], [0.04, 0.03], [0.02, 0.09], [0.03, 0.12], [0, 0.12]], C.brass, 0, 0, 0));
      g.add(lathe([[0, 0], [0.04, 0.005], [0.062, 0.04], [0.06, 0.07], [0.03, 0.1], [0, 0.1]], C.glass, 0, 0.12, 0, { mat: glass(0.4, 0xb8c4a8), ink: false }));
      g.add(cy(0.03, 0.03, 0.03, C.brass, 0, 0.235, 0));
      g.add(lathe([[0.028, 0], [0.035, 0.015], [0.033, 0.03], [0.022, 0.035]], C.brass, 0, 0.25, 0));
      g.add(bx(0.012, 0.012, 0.012, C.brass, 0.035, 0.26, 0));
      g.add(lathe([[0.022, 0], [0.024, 0.02], [0.034, 0.06], [0.03, 0.09], [0.017, 0.12], [0.017, 0.185]], C.glass, 0, 0.285, 0, { mat: glass(0.25), ink: false }));
      if (o.lit) { g.add(flame(0, 0.3, 0, 1.6)); g.add(glowBall(0.1, 0xffc96a, 0, 0.33, 0, 0.12)); }
      g.add(bx(0.03, 0.06, 0.04, 0x2a2420, 0, 0.195, 0, { ink: false }));
      return g;
    },
  });

  R('candlestick', {
    name: '손촛대(에나멜 양철 체임버스틱)', room: RM.common, kind: 'hand', size: [0.16, 0.15, 0.14],
    desc: '원작 1장: 부인은 "candle in hand" 2층으로 달려간다(해 뜨기 전). 고증 추정: 흰 에나멜 양철 받침, 손가락 고리, 수지 양초(반쯤 탐), 촛농 흘림. 옵션: o.lit.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.065, 0], [0.07, 0.012], [0.064, 0.016], [0, 0.012]], C.china, 0, 0, 0, { seg: 24 }));
      g.add(torus(0.067, 0.003, 0x2b3a5a, 0, 0.014, 0, { rx: H, seg: 28, ink: false }));
      g.add(cy(0.017, 0.015, 0.035, C.china, 0, 0.03, 0));
      g.add(torus(0.016, 0.004, C.china, 0.075, 0.018, 0, { seg: 14 }));
      g.add(cy(0.011, 0.011, 0.09, 0xeee2c4, 0, 0.09, 0));
      g.add(ell(0.006, 0.012, 0.004, 0xe8dcbc, 0.008, 0.11, 0.008, { ink: false }));
      g.add(cy(0.0009, 0.0009, 0.008, 0x111111, 0, 0.139, 0, { ink: false }));
      if (o.lit) g.add(flame(0, 0.14, 0, 1.2));
      return g;
    },
  });

  // =====================================================================
  // 1. 11번지 부엌 (12월 4일 06:30~06:45)
  // =====================================================================
  R('kitchen-range', {
    name: '부엌 레인지(무쇠 조리 화덕)와 선반', room: RM.kitchen, kind: 'wall', size: [1.57, 1.46, 0.93],
    desc: '원작 1장: 부인이 부엌 불을 "very scientifically" 피우고 "set the kettle over the crackling coal". 고증 추정: 굴뚝 오목에 끼운 1880년대 런던식 열린 레인지(가운데 불받이 쇠살, 왼쪽 오븐, 오른쪽 놋쇠 꼭지 물통), 흑연 광택칠, 위 선반에 붉은 술 장식 덮개. 시계는 선반 위(mantel-clock). 옵션: o.lit.',
    build: (o = {}) => {
      const g = grp(), W = 1.15;
      [-1, 1].forEach((s) => g.add(bx(0.18, 1.42, 0.55, C.lime, s * (W / 2 + 0.09), 0.71, 0.275)));
      g.add(bx(W, 0.7, 0.02, C.soot, 0, 1.07, 0.01, { ink: false }));
      g.add(bx(W, 0.08, 0.5, C.blacklead, 0, 0.04, 0.3));
      [-1, 1].forEach((s) => {
        g.add(bx(0.4, 0.62, 0.48, C.blacklead, s * 0.375, 0.39, 0.3));
        g.add(bx(0.32, 0.44, 0.015, C.iron, s * 0.375, 0.41, 0.545));
        g.add(bx(0.34, 0.012, 0.004, C.steelLt, s * 0.375, 0.64, 0.548, { ink: false }));
      });
      g.add(bx(0.03, 0.12, 0.03, C.steelLt, -0.25, 0.42, 0.57));
      g.add(cy(0.012, 0.012, 0.06, C.brass, 0.375, 0.22, 0.58, { rx: H }));
      g.add(bx(0.03, 0.015, 0.015, C.brass, 0.375, 0.24, 0.6));
      g.add(cy(0.09, 0.09, 0.012, C.iron, 0.375, 0.746, 0.3));
      g.add(bx(0.35, 0.18, 0.4, 0x111111, 0, 0.17, 0.28, { ink: false }));
      g.add(bx(0.35, 0.35, 0.02, 0x161616, 0, 0.45, 0.12, { ink: false }));
      for (let i = 0; i < 4; i++) g.add(cy(0.008, 0.008, 0.35, C.iron, 0, 0.3 + i * 0.07, 0.53, { rz: H, seg: 6 }));
      const r = rng(9);
      for (let i = 0; i < 10; i++) g.add(bl(0.025 + r() * 0.015, o.lit && i % 3 === 0 ? 0x8a2e12 : C.coal, -0.13 + r() * 0.26, 0.3 + r() * 0.2, 0.33 + r() * 0.15, { t: 0.002 }));
      if (o.lit) { g.add(glowBall(0.12, 0xff7a2a, 0, 0.42, 0.42, 0.3)); g.add(flame(-0.05, 0.5, 0.45, 2.2)); g.add(flame(0.06, 0.48, 0.4, 1.8)); }
      g.add(bx(W + 0.02, 0.04, 0.5, C.iron, 0, 0.72, 0.3));
      g.add(cy(0.09, 0.09, 0.008, C.ironLt, -0.375, 0.744, 0.3));
      g.add(bx(0.45, 0.26, 0.02, C.blacklead, 0, 0.98, 0.35, { rx: 0.45 }));
      g.add(cy(0.008, 0.008, W + 0.1, C.steelLt, 0, 0.66, 0.62, { rz: H, seg: 8 }));
      [-1, 1].forEach((s) => g.add(bx(0.012, 0.03, 0.08, C.steelLt, s * 0.6, 0.66, 0.58)));
      g.add(bx(1.57, 0.035, 0.24, C.grain, 0, 1.44, 0.45));
      const val = tex('valance', 256, 32, (x, w, h) => { x.fillStyle = '#6a2a2a'; x.fillRect(0, 0, w, h * 0.6); for (let i = 0; i < w; i += 8) { x.fillStyle = '#8a4a2a'; x.fillRect(i, h * 0.6, 3, h * 0.4); } x.fillStyle = '#b08a4a'; x.fillRect(0, h * 0.5, w, 2); });
      g.add(card(1.57, 0.11, val, 0, 1.37, 0.572, { alpha: true }));
      g.add(bx(1.5, 0.03, 0.38, C.hearthstone, 0, 0.015, 0.74));
      g.add(bx(1.24, 0.1, 0.012, C.steel, 0, 0.05, 0.92));
      [-1, 1].forEach((s) => g.add(bx(0.012, 0.1, 0.36, C.steel, s * 0.62, 0.05, 0.74)));
      return g;
    },
  });

  function dialTex(k, grime) {
    return tex(k, 256, 256, (x, w, h) => {
      x.fillStyle = grime ? '#d8ceb4' : '#efe9da'; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 7); x.fill();
      x.strokeStyle = '#1d1a16'; x.lineWidth = 2; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 14, 0, 7); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 22, 0, 7); x.stroke();
      for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2; x.lineWidth = i % 5 ? 1 : 3; x.beginPath(); x.moveTo(w / 2 + Math.sin(a) * (w / 2 - 14), h / 2 - Math.cos(a) * (w / 2 - 14)); x.lineTo(w / 2 + Math.sin(a) * (w / 2 - 22), h / 2 - Math.cos(a) * (w / 2 - 22)); x.stroke(); }
      const N = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      x.font = `bold 24px ${SERIF}`; x.fillStyle = '#1d1a16'; x.textAlign = 'center'; x.textBaseline = 'middle';
      N.forEach((n, i) => { const a = i / 12 * PI * 2; x.fillText(n, w / 2 + Math.sin(a) * (w / 2 - 44), h / 2 - Math.cos(a) * (w / 2 - 44)); });
      x.fillStyle = '#222'; [[-30, 30], [30, 30]].forEach(([a, b]) => { x.beginPath(); x.arc(w / 2 + a, h / 2 + b, 5, 0, 7); x.fill(); });
      if (grime) { stain(x, w, h, 14, 6, 'rgba(70,55,30,.22)'); const g2 = x.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 2); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(60,45,25,.35)'); x.fillStyle = g2; x.fillRect(0, 0, w, h); }
    });
  }
  function clockHands(g, cx, cy0, z, rr, hh, mm, col = C.iron) {
    const hand = (len, wd, ang, dz) => { const p = grp(); p.position.set(cx, cy0, z + dz); p.add(bx(wd, len, 0.0015, col, 0, len / 2 - len * 0.12, 0, { ink: false })); p.add(ell(wd * 1.4, len * 0.12, 0.0008, col, 0, len * 0.6, 0, { ink: false })); p.rotation.z = -ang; return p; };
    g.add(hand(rr * 0.85, rr * 0.05, mm / 60 * PI * 2, 0.003));
    g.add(hand(rr * 0.58, rr * 0.08, ((hh % 12) + mm / 60) / 12 * PI * 2, 0.0015));
    g.add(bl(rr * 0.05, C.brass, cx, cy0, z + 0.005, { ink: false }));
  }
  R('mantel-clock', {
    name: '벽난로 선반 시계(미국제 코티지 시계)', room: RM.kitchen, kind: 'hand', size: [0.24, 0.29, 0.11],
    desc: '원작 1장: "the hands of the clock on the mantel. They pointed to fifteen minutes to seven." 세인트 던스턴 종이 45분을 쳐 시계가 맞음을 확인(이웃 시계공 스노펫을 의심하던 부인). 고증 추정: 1880년대 런던 셋집에 흔하던 미국제 값싼 8일 태엽 "cottage" 시계, 자단 무늬 베니어 상자, 위는 문자판, 아래는 금색 무늬 유리판. 옵션: o.h, o.m(바늘 시각, 기본 6시 45분).',
    build: (o = {}) => {
      const g = grp(), w = 0.22, h = 0.28, d = 0.095;
      g.add(bx(w + 0.02, 0.012, d + 0.012, C.rosewood, 0, 0.006, 0));
      g.add(bx(w, h - 0.024, d, C.rosewood, 0, h / 2, 0));
      g.add(bx(w + 0.02, 0.014, d + 0.012, C.rosewood, 0, h - 0.007, 0));
      g.add(bx(w - 0.02, 0.24, 0.006, C.gilt, 0, 0.135, d / 2 + 0.003, { t: 0.001 }));
      g.add(bx(w - 0.036, 0.004, 0.008, C.rosewood, 0, 0.11, d / 2 + 0.006, { ink: false }));
      const dy = 0.185, dr = 0.064;
      g.add(disc(dr, dialTex('clockdial', false), 0, dy, d / 2 + 0.0065));
      const tab = tex('clocktab', 160, 80, (x, W2, H2) => { x.fillStyle = '#1e2a24'; x.fillRect(0, 0, W2, H2); x.strokeStyle = '#c9a24a'; x.lineWidth = 3; x.strokeRect(8, 8, W2 - 16, H2 - 16); x.beginPath(); x.ellipse(W2 / 2, H2 / 2, 40, 20, 0, 0, 7); x.stroke(); for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(W2 / 2 + Math.cos(i) * 52, H2 / 2 + Math.sin(i) * 22, 4, 0, 7); x.stroke(); } });
      g.add(card(0.16, 0.075, tab, 0, 0.058, d / 2 + 0.0065));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.22, 0.002), glass(0.18)).translateY(0.135).translateZ(d / 2 + 0.009));
      clockHands(g, 0, dy, d / 2 + 0.0065, dr, o.h != null ? o.h : 6, o.m != null ? o.m : 45);
      g.add(bx(0.008, 0.02, 0.006, C.brass, w / 2 - 0.006, 0.135, d / 2 + 0.008));
      return g;
    },
  });

  R('iron-kettle', {
    name: '무쇠 주전자', room: RM.kitchen, kind: 'hand', size: [0.31, 0.25, 0.24],
    desc: '원작 1장: "the kettle would come off second best in the race between its boiling and her lodger\'s dressing", "that cantankerous kettle". 고증 추정: 1갤런(4.5 L) 무쇠 주전자, 밑바닥은 그을음, 손잡이는 들손(bail), 뚜껑 꼭지. 옵션: o.steam(김).',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.1, 0], [0.115, 0.02], [0.12, 0.07], [0.11, 0.11], [0.075, 0.14], [0.06, 0.145], [0, 0.145]], C.iron, 0, 0, 0, { seg: 22 }));
      g.add(lathe([[0, 0], [0.058, 0], [0.05, 0.015], [0.015, 0.02], [0.012, 0.035], [0, 0.04]], C.ironLt, 0, 0.145, 0));
      g.add(tube([[0.1, 0.04, 0], [0.14, 0.07, 0], [0.16, 0.12, 0], [0.18, 0.16, 0]], 0.014, C.iron, { seg: 12 }));
      g.add(torus(0.09, 0.006, C.iron, 0, 0.15, 0, { arc: PI, ry: H, seg: 18 }));
      g.add(cy(0.015, 0.015, 0.05, C.wool, 0, 0.24, 0, { rx: H, seg: 10 }));
      g.add(cy(0.1, 0.1, 0.004, 0x111111, 0, 0.002, 0, { ink: false }));
      if (o.steam) g.add(glowBall(0.03, 0xe8e8e8, 0.19, 0.2, 0, 0.35));
      return g;
    },
  });

  R('tea-canister', {
    name: '차통(흑칠 양철 깡통)', room: RM.kitchen, kind: 'hand', size: [0.12, 0.16, 0.12],
    desc: '원작 1장: 8시 반, 공포에 질린 부인이 "dropped the canister". 원작 1장: 하숙인 콘스턴트의 차는 "superfine", 부인과 모틀레이크는 홍차·녹차를 섞은 싼 차. 고증 추정: 붉은 흑칠 양철 원통 차통, 금색 띠와 "TEA" 글자. 옵션: o.dropped(옆으로 넘어져 뚜껑이 빠지고 찻잎이 쏟아짐).',
    build: (o = {}) => {
      const t = tex('teacan', 256, 96, (x, w, h) => { x.fillStyle = '#6a2a1e'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8963f'; x.fillRect(0, 10, w, 4); x.fillRect(0, h - 14, w, 4); say(x, 'TEA', w * 0.25, 66, 40, { style: 'bold', col: '#d9b860', align: 'center' }); say(x, 'TEA', w * 0.75, 66, 40, { style: 'bold', col: '#d9b860', align: 'center' }); });
      const body = grp();
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.13, 24), [tmat(t), T.mat(C.japanRed), T.mat(C.japanRed)]);
      c.position.y = 0.065; T.ink(c, 0.002, false); body.add(c);
      const lid = cy(0.057, 0.057, 0.022, C.japanRed, 0, 0.13 + 0.011, 0); body.add(lid);
      body.add(bl(0.008, C.gilt, 0, 0.155, 0));
      if (!o.dropped) return grp(body);
      const g = grp(); body.remove(lid); body.rotation.z = H; body.position.set(0.065, 0.055, 0); g.add(body);
      lid.position.set(-0.08, 0.011, 0.07); g.add(lid);
      g.add(decal(0.22, 0.14, tex('tealeaf', 128, 96, (x, w, h) => { x.clearRect(0, 0, w, h); const q = rng(3); for (let i = 0; i < 260; i++) { x.fillStyle = i % 4 ? 'rgba(40,28,16,.9)' : 'rgba(70,72,40,.9)'; x.fillRect(10 + q() * (w - 20) * (0.3 + q() * 0.7), h / 2 + (q() - 0.5) * h * 0.7 * q(), 2 + q() * 2, 1 + q() * 2); } }), -0.04, 0.003, 0));
      return g;
    },
  });

  R('kitchen-dresser', {
    name: '부엌 찬장(드레서)', room: RM.kitchen, kind: 'floor', size: [1.41, 2.05, 0.49],
    desc: '고증 추정: 1880년대 런던 셋집 부엌의 갈색 칠 전나무 드레서. 아래 서랍 3개·여닫이 2짝, 위 열린 선반 3단에 버들 무늬(willow pattern) 접시와 고리에 건 찻잔, 누런 사기 주전자. 부인과 모틀레이크가 쓰는 싼 그릇.',
    build: () => {
      const g = grp(), W = 1.35, D = 0.45, col = C.grain;
      g.add(bx(W, 0.82, D, col, 0, 0.43, 0));
      g.add(bx(W, 0.04, D, col, 0, 0.02, 0.005));
      g.add(bx(W + 0.05, 0.03, D + 0.03, C.dealScrub, 0, 0.855, 0.01));
      for (let i = 0; i < 3; i++) { g.add(bx(0.42, 0.13, 0.012, C.grainDk, -0.44 + i * 0.44, 0.75, D / 2 + 0.006)); g.add(bl(0.014, C.brownGlaze, -0.44 + i * 0.44, 0.75, D / 2 + 0.02)); }
      [-1, 1].forEach((s) => { g.add(bx(0.6, 0.5, 0.012, C.grainDk, s * 0.33, 0.37, D / 2 + 0.006)); g.add(bx(0.48, 0.38, 0.006, col, s * 0.33, 0.37, D / 2 + 0.014, { ink: false })); g.add(bl(0.014, C.brownGlaze, s * 0.06, 0.45, D / 2 + 0.02)); });
      const tz = -D / 2 + 0.13;
      [-1, 1].forEach((s) => g.add(bx(0.025, 1.12, 0.25, col, s * (W / 2 - 0.0125), 0.87 + 0.56, tz)));
      g.add(bx(W, 1.12, 0.012, C.grainDk, 0, 0.87 + 0.56, -D / 2 + 0.006));
      g.add(bx(W + 0.06, 0.07, 0.29, col, 0, 2.0 - 0.035, tz + 0.02));
      const plate = tex('willow', 128, 128, (x, w, h) => { x.fillStyle = '#eeeae0'; x.beginPath(); x.arc(64, 64, 64, 0, 7); x.fill(); x.strokeStyle = '#3d5a8a'; x.lineWidth = 10; x.beginPath(); x.arc(64, 64, 56, 0, 7); x.stroke(); x.fillStyle = '#3d5a8a'; x.fillRect(36, 60, 56, 6); x.beginPath(); x.arc(46, 50, 10, 0, 7); x.fill(); x.fillRect(70, 40, 14, 20); x.beginPath(); x.moveTo(30, 80); x.lineTo(98, 80); x.lineTo(64, 96); x.fill(); });
      [1.2, 1.52, 1.84].forEach((yy, k) => {
        g.add(bx(W - 0.05, 0.022, 0.24, col, 0, yy, tz));
        g.add(bx(W - 0.05, 0.012, 0.012, C.grainDk, 0, yy + 0.04, tz + 0.08));
        if (k < 2) for (let i = 0; i < 5; i++) g.add(disc(0.11, plate, -0.5 + i * 0.25, yy + 0.125, tz - 0.06, { rx: -0.25 }));
      });
      for (let i = 0; i < 5; i++) {
        const xx = -0.5 + i * 0.25;
        g.add(cy(0.004, 0.004, 0.03, C.brass, xx, 1.52 - 0.03, tz + 0.09, { ink: false, seg: 5 }));
        g.add(cy(0.045, 0.035, 0.065, C.china, xx, 1.52 - 0.09, tz + 0.09));
        g.add(torus(0.018, 0.004, C.china, xx + 0.05, 1.52 - 0.09, tz + 0.09, { seg: 12 }));
      }
      [-0.35, 0.35].forEach((xx, i) => g.add(lathe([[0, 0], [0.06, 0], [0.075, 0.06], [0.07, 0.13], [0.05, 0.17], [0.055, 0.19]], i ? C.buff : C.stoneware, xx, 1.86, tz, { seg: 16 })));
      return g;
    },
  });

  R('kitchen-table', {
    name: '부엌 탁자(문질러 닦은 전나무)와 진한 차', room: RM.kitchen, kind: 'floor', size: [1.07, 0.84, 0.74],
    desc: '원작 10장: 부인은 자기 전 부엌에서 "strong tea without sugar"를 마시는 버릇이 있고, 12월 3일 밤 모틀레이크가 데본포트에 간다고 말할 때도 차를 마시던 중이었다. 고증 추정: 107×74 cm 하얗게 닦은 전나무 상판, 돌린 다리, 끝에 서랍. 위에 갈색 유약 차주전자, 두꺼운 찻잔, 빵 덩이와 빵 도마.',
    build: () => {
      const g = grp(), W = 1.07, D = 0.74, top = 0.69;
      g.add(bx(W, 0.035, D, C.dealScrub, 0, top - 0.0175, 0));
      g.add(bx(W - 0.12, 0.1, 0.02, C.deal, 0, top - 0.085, D / 2 - 0.07));
      g.add(bx(W - 0.12, 0.1, 0.02, C.deal, 0, top - 0.085, -D / 2 + 0.07));
      g.add(bx(0.02, 0.1, D - 0.14, C.deal, -W / 2 + 0.06, top - 0.085, 0));
      g.add(bx(0.02, 0.1, D - 0.14, C.deal, W / 2 - 0.06, top - 0.085, 0));
      g.add(bx(0.012, 0.08, 0.3, C.dealDk, W / 2 - 0.045, top - 0.085, 0)); g.add(bl(0.012, C.brownGlaze, W / 2 - 0.032, top - 0.085, 0));
      turnedLegs(g, W, D, top - 0.035, 0.03, C.deal, 0.07);
      const ty = top;
      g.add(lathe([[0, 0], [0.06, 0], [0.085, 0.04], [0.085, 0.08], [0.06, 0.12], [0.03, 0.125]], C.brownGlaze, -0.25, ty, -0.1, { seg: 20 }));
      g.add(lathe([[0, 0], [0.032, 0], [0.026, 0.012], [0.008, 0.016], [0.008, 0.026], [0, 0.03]], C.brownGlaze, -0.25, ty + 0.12, -0.1));
      g.add(tube([[-0.18, ty + 0.05, -0.1], [-0.14, ty + 0.08, -0.1], [-0.12, ty + 0.12, -0.1]], 0.009, C.brownGlaze, { seg: 10 }));
      g.add(torus(0.035, 0.007, C.brownGlaze, -0.335, ty + 0.07, -0.1, { seg: 14 }));
      g.add(cy(0.07, 0.065, 0.01, C.china, 0.05, ty + 0.005, 0.12));
      g.add(cy(0.045, 0.035, 0.06, C.china, 0.05, ty + 0.04, 0.12));
      g.add(cy(0.041, 0.041, 0.002, C.tea, 0.05, ty + 0.066, 0.12, { ink: false }));
      g.add(torus(0.018, 0.005, C.china, 0.1, ty + 0.045, 0.12, { seg: 12 }));
      g.add(bx(0.3, 0.025, 0.22, C.beech, 0.3, ty + 0.0125, -0.15));
      g.add(ell(0.11, 0.07, 0.08, C.bread, 0.28, ty + 0.06, -0.15));
      g.add(cy(0.06, 0.06, 0.02, 0xe8dcc0, 0.4, ty + 0.06, -0.15, { rz: H }));
      return g;
    },
  });

  R('windsor-chair', {
    name: '윈저 의자(막대 등받이 부엌 의자)', room: RM.common, kind: 'floor', size: [0.43, 0.89, 0.41],
    desc: '고증 추정: 부엌·검시 심리장·구둣방 어디에나 있던 느릅나무 좌판, 너도밤나무 돌린 다리와 막대(spindle) 등받이의 윈저 의자. 높이 88 cm, 좌판 44 cm.',
    build: () => {
      const g = grp(), sy = 0.44;
      g.add(flat(rrect(0.43, 0.4, 0.06), 0.04, C.elm, 0, sy - 0.02, 0));
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => {
        const l = cy(0.016, 0.013, sy, C.beech, a * 0.16, sy / 2, b * 0.14); l.rotation.z = -a * 0.08; l.rotation.x = b * 0.08; g.add(l);
      });
      [-1, 1].forEach((b) => g.add(cy(0.009, 0.009, 0.34, C.beech, 0, 0.17, b * 0.14, { rz: H, seg: 8 })));
      g.add(cy(0.009, 0.009, 0.28, C.beech, 0, 0.18, 0, { rx: H, seg: 8 }));
      g.add(torus(0.19, 0.014, C.beech, 0, sy + 0.24, -0.17, { arc: PI, seg: 18, rx: -0.12 }));
      for (let i = 0; i < 5; i++) g.add(cy(0.006, 0.006, 0.38, C.beech, -0.12 + i * 0.06, sy + 0.2, -0.16, { rx: -0.12, seg: 6 }));
      return g;
    },
  });

  R('stone-sink', {
    name: '얕은 돌 개수대와 놋쇠 꼭지', room: RM.kitchen, kind: 'floor', size: [1.25, 1.12, 0.51],
    desc: '고증 추정: 1880년대 보우의 셋집 부엌(또는 덧채 설거지칸)의 얕은 갈색 돌 개수대를 벽돌 받침 둘에 얹고, 납관에서 내려온 놋쇠 꼭지 하나(수돗물). 옆에 홈 판 물빠짐대.',
    build: () => {
      const g = grp(), W = 0.8, D = 0.5;
      [-1, 1].forEach((s) => g.add(bx(0.22, 0.62, 0.42, C.redBrick, s * 0.28, 0.31, 0)));
      g.add(bx(W, 0.15, D, C.stoneware, 0, 0.695, 0));
      g.add(bx(W - 0.08, 0.02, D - 0.08, 0x5e5446, 0, 0.765, 0, { ink: false }));
      g.add(cy(0.015, 0.015, 0.004, 0x222, 0.2, 0.778, 0, { ink: false }));
      g.add(bx(0.45, 0.04, D, C.dealScrub, W / 2 + 0.225, 0.75, 0, { rz: -0.04 }));
      for (let i = 0; i < 5; i++) g.add(bx(0.4, 0.004, 0.012, C.dealDk, W / 2 + 0.24, 0.772 - 0.008, -0.18 + i * 0.09, { ink: false, rz: -0.04 }));
      g.add(tube([[0, 1.12, -D / 2], [0, 1.0, -D / 2 + 0.02], [0, 0.98, -D / 2 + 0.08]], 0.012, C.lead, { seg: 8 }));
      g.add(cy(0.012, 0.009, 0.06, C.brass, 0, 0.95, -D / 2 + 0.1));
      g.add(bx(0.05, 0.012, 0.012, C.brass, 0, 1.0, -D / 2 + 0.1));
      return g;
    },
  });

  // =====================================================================
  // 2. 1층 복도와 현관 (사건 아침 08:00~09:00)
  // =====================================================================
  R('street-door', {
    name: '현관문(안쪽) — 걸쇠열쇠 자물쇠·큰 자물쇠와 고리·빗장·체인', room: RM.hall, kind: 'wall', size: [1.2, 2.64, 0.32],
    desc: '원작 1·2장: 길에 바로 면한 현관문의 잠금 넷. ① latch-key 자물쇠(평소 유일한 잠금), ② "the loop that held back the bolt of the big lock" — 큰 자물쇠 빗장을 고리로 뒤로 묶어 두는 것이 평소 상태, 모틀레이크가 4:25에 고리를 풀어 잠금, ③ 빗장(bolt), ④ 체인. 사건 아침: ①+②만 잠김. 고증 추정: 84×205 cm 4판 문, 위 채광창, 안쪽 놋쇠 편지 투입구 덮개. 옵션: o.bigLock(고리 풀림=큰 자물쇠 잠김), o.bolt, o.chain, o.open.',
    build: (o = {}) => {
      const g = grp(), dw = 0.84, dh = 2.05, th = 0.045, lin = 0.23;
      [-1, 1].forEach((s) => g.add(bx(0.05, dh + 0.5, lin, C.grain, s * (dw / 2 + 0.025), (dh + 0.5) / 2, lin / 2)));
      g.add(bx(dw + 0.1, 0.07, lin, C.grain, 0, dh + 0.035, lin / 2));
      g.add(bx(dw + 0.1, 0.04, lin, C.grain, 0, dh + 0.48, lin / 2));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(dw, 0.37, 0.004), glass(0.5, C.fogGlass)).translateY(dh + 0.255).translateZ(0.12));
      [-0.2, 0.2].forEach((xx) => g.add(bx(0.02, 0.37, 0.03, C.grain, xx, dh + 0.255, 0.12)));
      [-1, 1].forEach((s) => g.add(bx(0.09, dh + 0.6, 0.02, C.grainDk, s * (dw / 2 + 0.09), (dh + 0.6) / 2, lin + 0.01)));
      g.add(bx(dw + 0.36, 0.09, 0.02, C.grainDk, 0, dh + 0.55, lin + 0.01));
      const L = grp(); L.position.set(-dw / 2, 0, lin - th / 2 - 0.01);
      leafParts(L, dw, dh, th, C.grain, C.grainDk);
      const fz = th / 2;
      // ① latch-key 자물쇠(나이트 래치)
      L.add(bx(0.1, 0.075, 0.03, C.brass, dw - 0.08, 1.25, fz + 0.015));
      L.add(bl(0.016, C.brass, dw - 0.1, 1.25, fz + 0.04));
      L.add(bx(0.012, 0.025, 0.008, C.brassDk, dw - 0.05, 1.27, fz + 0.034));
      // ② 큰 자물쇠(무쇠 상자 자물쇠)와 고리
      L.add(bx(0.21, 0.14, 0.036, C.japan, dw - 0.13, 0.98, fz + 0.018));
      L.add(bx(0.18, 0.11, 0.004, 0x3a2e24, dw - 0.13, 0.98, fz + 0.037, { ink: false }));
      L.add(cy(0.012, 0.012, 0.03, C.brass, dw - 0.2, 0.98, fz + 0.05, { rx: H }));
      L.add(bl(0.026, C.brass, dw - 0.2, 0.98, fz + 0.075));
      L.add(bx(0.012, 0.028, 0.004, 0x111111, dw - 0.1, 0.94, fz + 0.04, { ink: false }));
      L.add(bx(0.02, 0.02, 0.02, C.brass, dw - 0.3, 1.05, fz + 0.01));
      if (!o.bigLock) L.add(torus(0.05, 0.003, C.leatherDk, dw - 0.25, 1.015, fz + 0.06, { seg: 18, rs: 5, ry: 0.3, rz: 0.6 }));
      else L.add(torus(0.035, 0.003, C.leatherDk, dw - 0.3, 1.0, fz + 0.02, { seg: 18, rs: 5, rz: 0.1 }));
      // 편지 투입구 안쪽 덮개
      L.add(bx(0.26, 0.07, 0.03, C.brass, dw / 2, 0.83, fz + 0.015));
      // ③ 빗장(통 빗장)
      L.add(bx(0.16, 0.045, 0.006, C.iron, dw - 0.14, 1.76, fz + 0.003));
      const bolt = cy(0.008, 0.008, 0.16, C.steel, dw - 0.13 + (o.bolt ? 0.07 : 0), 1.76, fz + 0.014, { rz: H, seg: 8 }); L.add(bolt);
      L.add(bx(0.008, 0.03, 0.012, C.steel, dw - 0.14 + (o.bolt ? 0.07 : 0), 1.775, fz + 0.022));
      // ④ 체인 받이(문짝 쪽 홈)
      L.add(bx(0.12, 0.022, 0.012, C.brass, dw - 0.1, 1.48, fz + 0.006));
      [0.62, 1.55].forEach((yy) => L.add(bx(0.012, 0.11, 0.05, C.iron, 0.004, yy, 0)));
      if (o.open) L.rotation.y = -1.3;
      g.add(L);
      // 문틀 쪽: 큰 자물쇠 받이 상자, 래치 받이, 빗장 받이, 체인 고정판
      const jx = dw / 2 + 0.03, jz = lin + 0.005;
      g.add(bx(0.03, 0.15, 0.05, C.japan, jx, 0.98, jz));
      g.add(bx(0.025, 0.08, 0.03, C.brass, jx, 1.25, jz));
      g.add(bx(0.025, 0.04, 0.035, C.iron, jx, 1.76, jz));
      g.add(bx(0.03, 0.06, 0.012, C.brass, jx + 0.005, 1.48, jz + 0.01));
      const links = 7, lp = [];
      for (let i = 0; i < links; i++) {
        if (o.chain && !o.open) lp.push([jx - 0.02 - i * 0.022, 1.48, jz + 0.02]);
        else lp.push([jx - 0.005 - Math.sin(i / links * 1.2) * 0.04, 1.47 - i * 0.022, jz + 0.02]);
      }
      lp.forEach((p, i) => g.add(torus(0.008, 0.002, C.brass, p[0], p[1], p[2], { seg: 10, rs: 4, ry: i % 2 ? H : 0, rz: o.chain ? H : 0, ink: false })));
      return g;
    },
  });

  R('latch-key', {
    name: '현관 latch-key(나이트 래치 열쇠)', room: RM.hall, kind: 'hand', size: [0.068, 0.006, 0.026],
    desc: '원작 2장: 콘스턴트가 귀가할 때 부인은 부엌에서 "his latch-key"와 가벼운 발소리를 들었다. 모틀레이크는 큰 자물쇠까지 걸어 "latch-key가 있어도 아무도 못 들어오게" 했다. 고증 추정: 6.5 cm 강철 나이트 래치 열쇠, 납작한 고리, 짧은 홈 날.',
    build: () => {
      const g = grp(), y = 0.0015;
      g.add(flat(rrect(0.026, 0.024, 0.01), 0.003, C.steel, -0.02, y, 0));
      g.add(cy(0.004, 0.004, 0.0034, 0x111111, -0.024, y, 0, { ink: false, seg: 10 }));
      g.add(bx(0.04, 0.003, 0.009, C.steel, 0.012, y, 0));
      [0, 1, 2, 3].forEach((i) => g.add(bx(0.006, 0.0032, 0.004 + (i % 2) * 0.003, C.steel, 0.012 + i * 0.008, y, 0.006 + (i % 2) * 0.0015)));
      g.add(bx(0.03, 0.0005, 0.0015, 0x55595e, 0.016, y + 0.0017, -0.001, { ink: false }));
      return g;
    },
  });

  R('staircase', {
    name: '좁은 곧은 계단과 난간(복도→2층)', room: RM.hall, kind: 'floor', size: [0.91, 3.96, 2.85],
    desc: '원작 2장: 콘스턴트가 계단을 오르다 "called down to me over the banisters". 원작 1장 층계참은 어둡다("shadows of the staircase"). 계단 위치는 원작에 없다(정독 노트 11절). 고증 추정: 복도에서 곧장 뒤쪽으로 오르는 폭 80 cm 전나무 계단 — 챌판 21.4 cm × 14단(1층 바닥→2층 바닥 3.0 m), 디딤 20.5 cm(약 46°의 가파른 셋집 계단), 열린 쪽에 각진 난간동자와 둥근 손잡이, 아래 엄지기둥에 공 장식. 앞(+z)이 첫 단, 뒤(-z)로 올라간다. 옵션: o.rail = right(기본, 손잡이가 +x 쪽) | left.',
    build: (o = {}) => {
      const g = grp(), n = 14, total = 3.0, rise = total / n, run = 0.205, W = 0.8, L = run * (n - 1), z0 = L / 2;
      for (let i = 0; i < n; i++) {
        const zf = z0 - i * run;
        g.add(bx(W, rise - 0.025, 0.015, C.grain, 0, i * rise + (rise - 0.025) / 2, zf - 0.0075));
        if (i < n - 1) g.add(bx(W, 0.025, run + 0.02, C.deal, 0, (i + 1) * rise - 0.0125, zf - run / 2));
      }
      const Lr = Math.hypot(total, L), tilt = Math.atan2(L, total), s = o.rail === 'left' ? -1 : 1;
      [-1, 1].forEach((k) => g.add(bx(0.035, Lr * 0.97, 0.22, C.grain, k * (W / 2 + 0.0175), total / 2 + 0.06, 0.05, { rx: -tilt })));
      const hx = s * (W / 2 + 0.02);
      for (let i = 0; i < n - 1; i++) g.add(bx(0.03, 0.85, 0.03, C.grain, hx, (i + 1) * rise + 0.425, z0 - i * run - run / 2));
      g.add(cy(0.025, 0.025, Lr * 0.92, C.mahog, hx, total / 2 + 0.9, 0, { rx: -tilt, seg: 10 }));
      g.add(bx(0.09, 1.05, 0.09, C.grain, hx, 0.525, z0 + 0.05));
      g.add(bl(0.05, C.mahog, hx, 1.1, z0 + 0.05));
      g.add(bx(0.09, 1.2, 0.09, C.grain, hx, total + 0.35, -z0 - 0.05));
      return g;
    },
  });

  R('hall-pegs', {
    name: '복도 옷걸이 판과 부인의 회색 숄·갈색 보닛', room: RM.hall, kind: 'wall', size: [0.73, 0.7, 0.17],
    desc: '원작 7장: 켄설 그린 묘지의 드랩덤프 부인은 "grey shawl and brown bonnet" 차림. 고증 추정: 복도 벽의 전나무 판에 돌린 나무못 4개, 숄과 보닛이 걸려 있다(부인이 집에 있다는 표시).',
    build: () => {
      const g = grp(bx(0.7, 0.1, 0.02, C.grain, 0, 1.68, 0.01));
      for (let i = 0; i < 4; i++) { g.add(cy(0.01, 0.012, 0.07, C.grainDk, -0.27 + i * 0.18, 1.68, 0.055, { rx: H, seg: 8 })); g.add(bl(0.016, C.grainDk, -0.27 + i * 0.18, 1.685, 0.092)); }
      g.add(ell(0.11, 0.3, 0.035, C.shawl, -0.27, 1.38, 0.08));
      g.add(ell(0.07, 0.03, 0.03, C.shawl, -0.27, 1.66, 0.085));
      for (let i = 0; i < 8; i++) g.add(cy(0.002, 0.002, 0.06, C.shawl, -0.35 + i * 0.022, 1.06, 0.08, { ink: false, seg: 4 }));
      g.add(ell(0.08, 0.075, 0.06, C.bonnet, 0.09, 1.56, 0.08));
      g.add(ell(0.095, 0.02, 0.07, C.bonnet, 0.09, 1.52, 0.1, { rx: 0.5 }));
      g.add(bx(0.012, 0.16, 0.003, 0x3a2a20, 0.06, 1.46, 0.13, { rz: 0.1 })); g.add(bx(0.012, 0.16, 0.003, 0x3a2a20, 0.12, 1.46, 0.13, { rz: -0.1 }));
      return g;
    },
  });

  R('letter-bundle', {
    name: '콘스턴트에게 온 아침 편지 묶음', room: RM.hall, kind: 'hand', size: [0.17, 0.02, 0.12],
    desc: '원작 1장: "His letters, always a strange assortment, arrived at eight". 2장: 이웃들이 구걸 편지를 보내 "weak-headed"라 불렸다. 고증 추정: 크기와 색이 제각각인 봉투 다섯 장을 끈으로 묶음. 맨 위 주소 "A. Constant, Esq., 11 Glover Street, Bow, E."',
    build: () => {
      const g = grp(), r = rng(7), cols = [0xe6dcc2, 0xd8c8a4, 0xc9d0d8, 0xe8e0d0, 0xd2b98a];
      for (let i = 0; i < 5; i++) { const w = 0.12 + r() * 0.04, d = 0.075 + r() * 0.03; g.add(bx(w, 0.003, d, cols[i], (r() - 0.5) * 0.02, 0.0015 + i * 0.0032, (r() - 0.5) * 0.02, { ry: (r() - 0.5) * 0.2, t: 0.0008 })); }
      const t = tex('envtop', 256, 160, (x, w, h) => { paperBg(x, w, h, '#d2b98a', 0.2); handLines(x, ['A. Constant, Esq.', '11 Glover Street,', 'Bow, E.'], 70, 70, 26, 20); x.fillStyle = '#6a2a3a'; x.fillRect(w - 46, 10, 34, 40); x.strokeStyle = '#222'; x.lineWidth = 2; x.beginPath(); x.arc(w - 60, 34, 18, 0, 7); x.stroke(); });
      g.add(card(0.15, 0.094, t, 0, 0.0165, 0, { rx: -H, rz: 0.04 }));
      g.add(bx(0.17, 0.003, 0.003, 0xc8b890, 0, 0.017, 0, { ink: false })); g.add(bx(0.003, 0.003, 0.12, 0xc8b890, 0.02, 0.017, 0, { ink: false }));
      return at(g, 0, 0.02, 0);
    },
  });

  // =====================================================================
  // 3. 계단·2층 층계참·거실 (07:00~08:30)
  // =====================================================================
  R('telegram', {
    name: '문 밑으로 밀어 넣은 전보', room: RM.landing, kind: 'hand', size: [0.14, 0.003, 0.09],
    desc: '원작 1장: 8시 우편 뒤 "a telegram came soon after. Mrs. Drabdump rattled his door, shouted, and at last put the wire under it." 내용은 끝까지 밝혀지지 않는다(봉인된 채). 고증 추정: 연한 담황색 우체국 전보 봉투, 인쇄 "POST OFFICE TELEGRAPHS", 연필 주소.',
    build: () => sheetProp('telegram', 0.14, 0.09, 280, 180, (x, w, h) => {
      paperBg(x, w, h, '#dcc69a', 0.18);
      say(x, 'POST OFFICE TELEGRAPHS', w / 2, 30, 18, { style: 'bold', align: 'center', col: '#3a2a1a' });
      x.strokeStyle = '#3a2a1a'; x.lineWidth = 1; x.strokeRect(8, 8, w - 16, h - 16);
      say(x, 'If the Receiver of an Inland Telegram doubts its accuracy...', w / 2, 46, 9, { align: 'center', col: '#5a4a3a' });
      handLines(x, ['Constant', '11 Glover St.', 'Bow'], 70, 90, 24, 20, '#4a4a52');
      x.strokeStyle = 'rgba(80,60,40,.5)'; x.beginPath(); x.moveTo(10, h - 30); x.lineTo(w - 10, h - 34); x.stroke();
    }, { c: C.buff }),
  });

  R('landing-balustrade', {
    name: '2층 복도 난간(계단 우물 가장자리)', room: RM.landing, kind: 'floor', size: [2.75, 1.1, 0.09],
    desc: '원작 2장: 콘스턴트가 "called down to me over the banisters" — 2층 난간 너머로 부엌에 있는 부인에게 "6시 45분에 꼭 깨워 달라"고 외친다. 고증 추정: 2층 복도(갤러리) 왼쪽, 계단 우물 위를 막는 난간 — 각진 난간동자 약 11 cm 간격, 마호가니 물들임 둥근 손잡이(높이 90 cm), 양 끝 엄지기둥. 옵션: o.len(길이 m, 기본 2.67).',
    build: (o = {}) => {
      const g = grp(), len = o.len || 2.67;
      [-1, 1].forEach((s) => { g.add(bx(0.08, 1.02, 0.08, C.grain, s * len / 2, 0.51, 0)); g.add(bl(0.045, C.mahog, s * len / 2, 1.06, 0)); });
      g.add(cy(0.025, 0.025, len, C.mahog, 0, 0.92, 0, { rz: H, seg: 10 }));
      g.add(bx(len, 0.04, 0.05, C.grain, 0, 0.04, 0));
      const nb = Math.floor(len / 0.11);
      for (let i = 1; i < nb; i++) g.add(bx(0.028, 0.84, 0.028, C.grain, -len / 2 + i * len / nb, 0.48, 0));
      return g;
    },
  });

  R('sitting-table', {
    name: '거실 아침 식탁(흰 식탁보)', room: RM.landing, kind: 'floor', size: [0.94, 0.72, 0.94],
    desc: '원작 1장: 부인은 거실에 "lit the gas, and laid the cloth". 고증 추정: 90 cm 정사각 마호가니 물들임 전나무 탁자에 흰 무명 식탁보(가장자리 12 cm 늘어짐). 옵션: o.bare(식탁보 없음).',
    build: (o = {}) => {
      const g = grp(), W = 0.9, top = 0.72;
      g.add(bx(W, 0.03, W, C.mahog, 0, top - 0.015, 0));
      [-1, 1].forEach((s) => { g.add(bx(W - 0.1, 0.08, 0.02, C.mahog, 0, top - 0.07, s * (W / 2 - 0.05))); g.add(bx(0.02, 0.08, W - 0.1, C.mahog, s * (W / 2 - 0.05), top - 0.07, 0)); });
      turnedLegs(g, W, W, top - 0.03, 0.028, C.mahog, 0.05);
      if (!o.bare) {
        g.add(bx(W + 0.04, 0.004, W + 0.04, C.linen, 0, top + 0.002, 0, { t: 0.0015 }));
        [-1, 1].forEach((s) => { g.add(bx(W + 0.04, 0.12, 0.003, C.linen, 0, top - 0.058, s * (W / 2 + 0.02), { t: 0.0015 })); g.add(bx(0.003, 0.12, W + 0.04, C.linen, s * (W / 2 + 0.02), top - 0.058, 0, { t: 0.0015 })); });
      }
      return at(g, 0, top + 0.01, 0);
    },
  });

  R('breakfast-set', {
    name: '콘스턴트의 아침상(고급 차·토스트·반숙 달걀)', room: RM.landing, kind: 'hand', size: [0.5, 0.14, 0.33],
    desc: '원작 1장: "the tea and the toast and the eggs" — 콘스턴트의 차는 "superfine". "soft-boiled eggs (like love) must grow cold." 고증 추정: 흰 사기 찻주전자와 잔, 은도금 토스트 꽂이에 토스트 4쪽, 달걀 컵 둘, 버터 접시, 소금 그릇.',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.055, 0], [0.075, 0.035], [0.075, 0.075], [0.055, 0.11], [0.03, 0.115]], C.china, -0.15, 0, -0.06, { seg: 20 }));
      g.add(lathe([[0, 0], [0.03, 0], [0.024, 0.012], [0.007, 0.016], [0.007, 0.028], [0, 0.03]], C.china, -0.15, 0.11, -0.06));
      g.add(tube([[-0.085, 0.04, -0.06], [-0.05, 0.07, -0.06], [-0.035, 0.11, -0.06]], 0.008, C.china, { seg: 10 }));
      g.add(torus(0.032, 0.006, C.china, -0.232, 0.065, -0.06, { seg: 14 }));
      g.add(cy(0.07, 0.065, 0.01, C.china, 0.0, 0.005, 0.1));
      g.add(cy(0.045, 0.034, 0.055, C.china, 0.0, 0.035, 0.1));
      g.add(cy(0.041, 0.041, 0.002, 0x7a4a22, 0.0, 0.058, 0.1, { ink: false }));
      g.add(torus(0.016, 0.004, C.china, 0.05, 0.04, 0.1, { seg: 12 }));
      g.add(bx(0.16, 0.008, 0.07, C.steelLt, 0.14, 0.004, -0.08));
      for (let i = 0; i < 5; i++) g.add(torus(0.035, 0.002, C.steelLt, 0.08 + i * 0.03, 0.04, -0.08, { arc: PI, ry: H, seg: 10, ink: false }));
      for (let i = 0; i < 4; i++) g.add(bx(0.008, 0.08, 0.075, C.toast, 0.095 + i * 0.03, 0.048, -0.08, { t: 0.001 }));
      [[0.13, 0.08], [0.2, 0.06]].forEach(([xx, zz]) => {
        g.add(lathe([[0, 0], [0.022, 0], [0.012, 0.012], [0.01, 0.02], [0.026, 0.045], [0.025, 0.05]], C.china, xx, 0, zz));
        g.add(ell(0.021, 0.028, 0.021, C.egg, xx, 0.062, zz));
      });
      g.add(cy(0.05, 0.05, 0.012, C.china, -0.18, 0.006, 0.12));
      g.add(bx(0.05, 0.02, 0.035, 0xf0e2a0, -0.18, 0.022, 0.12));
      g.add(cy(0.015, 0.012, 0.02, C.glass, -0.08, 0.01, 0.16, { mat: glass(0.5) }));
      g.add(bx(0.18, 0.002, 0.014, C.steelLt, 0.05, 0.001, 0.17, { ry: 0.2 }));
      return g;
    },
  });

  R('horsehair-armchair', {
    name: '말총 덮은 마호가니 팔걸이의자', room: RM.landing, kind: 'floor', size: [0.66, 0.98, 0.64],
    desc: '고증 추정: 가구 딸린 셋방 거실의 표준, 검은 말총천(horsehair) 씌운 마호가니 물들임 팔걸이의자. 단추 박은 등받이, 앞다리는 돌린 다리.',
    build: () => {
      const g = grp(), W = 0.6, D = 0.58, sy = 0.42;
      g.add(bx(W, 0.13, D, C.horsehair, 0, sy - 0.02, 0.02, { t: 0.004 }));
      g.add(bx(W + 0.02, 0.06, D + 0.02, C.mahog, 0, sy - 0.11, 0.02));
      [-1, 1].forEach((s) => { g.add(turned(sy - 0.14, 0.024, C.mahog, s * (W / 2 - 0.03), D / 2 - 0.0)); g.add(bx(0.04, sy - 0.14, 0.04, C.mahog, s * (W / 2 - 0.03), (sy - 0.14) / 2, -D / 2 + 0.05, { rx: -0.1 })); });
      [-1, 1].forEach((s) => g.add(bx(0.045, 0.6, 0.045, C.mahog, s * (W / 2 - 0.02), sy + 0.25, -D / 2 + 0.03, { rx: -0.12 })));
      g.add(bx(W, 0.06, 0.05, C.mahog, 0, sy + 0.53, -D / 2 - 0.0, { rx: -0.12 }));
      g.add(bx(W - 0.08, 0.42, 0.07, C.horsehair, 0, sy + 0.27, -D / 2 + 0.07, { rx: -0.12, t: 0.004 }));
      for (let i = 0; i < 6; i++) g.add(bl(0.008, 0x0e0e0e, -0.15 + (i % 3) * 0.15, sy + 0.2 + Math.floor(i / 3) * 0.15, -D / 2 + 0.11 + Math.floor(i / 3) * -0.02, { ink: false }));
      [-1, 1].forEach((s) => {
        g.add(bx(0.06, 0.04, D - 0.05, C.mahog, s * (W / 2 + 0.0), sy + 0.24, 0.0));
        g.add(bx(0.035, 0.22, 0.035, C.mahog, s * (W / 2 + 0.0), sy + 0.11, D / 2 - 0.06));
        g.add(bx(0.05, 0.03, D - 0.15, C.horsehair, s * (W / 2), sy + 0.275, -0.02));
      });
      return at(g, 0, sy + 0.06, 0.05);
    },
  });

  R('cheque-book', {
    name: '콘스턴트의 수표책(부본 남은 것)', room: RM.landing, kind: 'hand', size: [0.49, 0.012, 0.1],
    desc: '원작 3·10장: 12월 3일 전차 노조 앞 10기니 수표(다음 날 집회를 고대한 사람 → 자살 반증), 11월 12일 제시 다이먼드 앞 25파운드 수표(전액 금화로 현금화 → 검찰의 "부적절한 관계", 실제로는 출국 자금). 고증 추정: 왼쪽 부본(counterfoil)에 손글씨 기록, 오른쪽에 빈 수표. 은행 이름은 가상.',
    build: () => {
      const g = grp(), w = 0.245, d = 0.1;
      g.add(bx(w, 0.003, d, 0x2a2a30, -w / 2, 0.0015, 0));
      g.add(bx(w, 0.003, d, 0x2a2a30, w / 2, 0.0015, 0));
      g.add(bx(w - 0.006, 0.006, d - 0.006, C.paper, w / 2, 0.006, 0, { t: 0.0008 }));
      g.add(bx(0.06, 0.0008, d - 0.01, 0xe0d6c0, -w + 0.04, 0.0035, 0.004, { ink: false }));
      const t = tex('cheque', 480, 200, (x, W2, H2) => {
        paperBg(x, W2, H2, '#e9e0c8', 0.1);
        x.fillStyle = 'rgba(160,190,200,.25)'; x.fillRect(130, 0, W2 - 130, H2);
        x.strokeStyle = '#7a6a5a'; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(128, 0); x.lineTo(128, H2); x.stroke(); x.setLineDash([]);
        say(x, 'No. 0417', 10, 22, 12, { col: '#4a3a2a' });
        handLines(x, ['Dec. 3', 'Trammel\'s', 'Union', '£10 . 10 . 0'], 10, 50, 26, 16, '#2a2238');
        say(x, 'THE CITY & EASTERN BANK', 300, 28, 15, { style: 'bold', align: 'center', col: '#2a3a4a' });
        say(x, 'Bow Branch', 300, 46, 11, { align: 'center', col: '#2a3a4a' });
        say(x, 'London, ________________ 188__', 250, 76, 12, { col: '#2a3a4a' });
        say(x, 'Pay ______________________________ or Bearer', 140, 112, 12, { col: '#2a3a4a' });
        say(x, '£', 140, 170, 22, { col: '#2a3a4a' }); x.strokeRect(156, 150, 80, 28);
        say(x, 'No. 0418', 420, 22, 10, { align: 'center', col: '#4a3a2a' });
      });
      g.add(card(w - 0.006, d - 0.006, t, w / 2, 0.0092, 0, { rx: -H }));
      const s2 = tex('chequestub', 160, 200, (x, W2, H2) => { paperBg(x, W2, H2, '#e2d8bf', 0.15); say(x, 'No. 0409', 10, 22, 12, { col: '#4a3a2a' }); handLines(x, ['Nov. 12', 'Miss J. Dymond', '£25 . 0 . 0'], 10, 60, 32, 17, '#2a2238'); });
      g.add(card(0.058, d - 0.012, s2, -w + 0.04, 0.0041, 0.004, { rx: -H }));
      g.add(bx(0.004, 0.008, d, 0x1a1a20, 0, 0.004, 0));
      return at(g, 0.1, 0.012, 0);
    },
  });

  // =====================================================================
  // 4. 글러버 가(12월 4일 08:30, 회색 안개)
  // =====================================================================
  function brickTex() {
    const t = tex('stockbrick', 512, 512, (x, w, h) => {
      x.fillStyle = '#6a604c'; x.fillRect(0, 0, w, h);
      const r = rng(13), bh = 25.6, bw = 76;
      for (let row = 0; row < 20; row++) {
        const off = row % 2 ? bw / 2 : 0;
        for (let i = -1; i < 8; i++) {
          const v = r(); const base = v < 0.3 ? [150, 128, 90] : v < 0.6 ? [130, 112, 80] : v < 0.85 ? [112, 98, 74] : [96, 72, 54];
          const d = Math.floor(r() * 18) - 9;
          x.fillStyle = `rgb(${base[0] + d},${base[1] + d},${base[2] + d})`;
          x.fillRect(i * bw + off + 2, row * bh + 2, bw - 4, bh - 4);
          if (r() < 0.2) { x.fillStyle = 'rgba(30,25,20,.35)'; x.fillRect(i * bw + off + 2 + r() * 50, row * bh + 4, 12, bh - 8); }
        }
      }
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(30,26,22,.35)'); g.addColorStop(1, 'rgba(30,26,22,.1)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) { const xx = r() * w; const g2 = x.createLinearGradient(xx, 0, xx + 30, 0); g2.addColorStop(0, 'rgba(20,18,15,0)'); g2.addColorStop(0.5, 'rgba(20,18,15,.25)'); g2.addColorStop(1, 'rgba(20,18,15,0)'); x.fillStyle = g2; x.fillRect(xx, 0, 30, h); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 4); t.needsUpdate = true;
    return t;
  }
  const reflectionMaterials=new Map();
  function facadeWindow(g, cx, sill, W, Hh, o = {}) {
    const z0 = 0.0, fc = C.stonePaint;
    // The recess used to draw over the blind and both shutters. Paint the
    // reflection on the recess itself and keep open/closed states distinct.
    const key='fog-pane-'+(o.shutter?'shut':o.open?'open':o.blind);
    const reflection=tex(key,128,224,(x,w,h)=>{
      const grad=x.createLinearGradient(0,0,32,h);
      grad.addColorStop(0,'#65717c');grad.addColorStop(.57,'#303b43');grad.addColorStop(1,'#232a31');
      x.fillStyle=grad;x.fillRect(0,0,w,h);
      x.fillStyle='#65707780';x.beginPath();x.moveTo(8,0);x.lineTo(51,0);x.lineTo(108,h);x.lineTo(88,h);x.fill();
      x.fillStyle='#262b30a0';x.fillRect(0,149,w,77);x.fillRect(27,128,8,22);
      if(o.open){x.fillStyle='#10161b';x.fillRect(0,h*.72,w,h*.28)}
      if(o.blind){x.fillStyle='#847963';x.fillRect(0,0,w,h*o.blind)}
      if(o.shutter){
        x.fillStyle='#332f2b';x.fillRect(0,0,w,h);
        for(let v=7;v<h;v+=9){x.fillStyle='#544e43';x.fillRect(0,v,w,2)}
      }
    });
    if(!reflectionMaterials.has(key))reflectionMaterials.set(key,new THREE.MeshBasicMaterial({map:reflection}));
    g.add(bx(W, Hh, 0.02, 0, cx, sill + Hh / 2, z0 - 0.005,
      { ink:false,mat:reflectionMaterials.get(key) }));
    g.add(bx(W + 0.2, 0.08, 0.14, C.stucco, cx, sill - 0.04, 0.05));
    const arch = tex('arch', 256, 64, (x, w, h) => { x.fillStyle = '#5a3a2a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#8c4a35' : '#9a5a3c'; x.fillRect(i * 16 + 1, 1, 14, h - 2); } });
    g.add(frontBox(W + 0.12, 0.23, 0.03, C.redBrick, arch, cx, sill + Hh + 0.115, 0.012, { ink: false }));
    [-1, 1].forEach((s) => g.add(bx(0.06, Hh, 0.04, fc, cx + s * (W / 2 - 0.03), sill + Hh / 2, 0.0)));
    g.add(bx(W, 0.06, 0.04, fc, cx, sill + Hh - 0.03, 0.0)); g.add(bx(W, 0.06, 0.04, fc, cx, sill + 0.03, 0.0));
    const lift = o.open ? 0.42 : 0;
    g.add(bx(W - 0.12, 0.045, 0.035, fc, cx, sill + Hh / 2 + lift, 0.012));
    g.add(bx(0.022, Hh - 0.12, 0.03, fc, cx, sill + Hh / 2, 0.006));
    const gl = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, Hh - 0.12, 0.004), glass(0.8, 0x3e4644)); gl.position.set(cx, sill + Hh / 2, -0.004); g.add(gl);
    if (o.open) g.add(bx(W - 0.12, lift, 0.004, 0x0c0c0e, cx, sill + 0.06 + lift / 2, 0.0, { ink: false }));
    if (o.blind) g.add(bx(W - 0.14, (Hh - 0.12) * o.blind, 0.004, C.holland, cx, sill + Hh - 0.06 - (Hh - 0.12) * o.blind / 2, -0.008, { ink: false }));
    if (o.shutter) [-1, 1].forEach((s) => g.add(bx((W - 0.14) / 2, Hh - 0.14, 0.01, C.grainDk, cx + s * (W - 0.14) / 4, sill + Hh / 2, -0.012, { ink: false })));
  }
  R('terrace-front', {
    name: '2층 테라스 셋집 정면(11번지 / 46번지)', room: RM.street, kind: 'floor', size: [4.9, 9.27, 3.49],
    desc: '원작 1·3장: "the house is one built for the poor", 정면은 길에 바로 면하고 2층 앞방 창 둘, 1층 앞방 창 둘. 길 건너 46번지(그로드먼 집)는 "of the same pattern". 고증 추정: 1870년대 보우 투기 건축 셋집 — 정면 폭 4.8 m(16피트), 그을린 런던 노란 벽돌(stock brick), 붉은 벽돌 평아치, 시멘트 창턱, 하얗게 문지른(hearthstone) 돌계단 3단(1층 바닥 +0.5 m), 현관 위 채광창 번지 숫자, 슬레이트 지붕과 굴뚝. 2층 창턱 4.4 m~창 위 5.95 m, 가운데 약 5.2 m(원작 "about 18 feet to the pavement"). 옵션: o.num(기본 \'11\'), o.shut(블라인드 내리고 덧문 닫음 — 8시 반의 46번지), o.open(2층 왼쪽 창을 연 상태 — 그로드먼이 덴질을 부른 창).',
    build: (o = {}) => {
      const g = grp(), W = 4.8, num = o.num || '11', top = 6.8;
      g.add(frontBox(W, top, 0.23, C.stock, brickTex(), 0, top / 2, -0.115, { ink: false }));
      g.add(bx(W, 0.1, 0.3, C.stucco, 0, top + 0.05, -0.09));
      g.add(bx(W, 0.08, 0.02, C.stucco, 0, 3.45, 0.01));
      const ang = Math.atan2(1.5, 2.15), Lr = Math.hypot(1.5, 2.15);
      const sl = tex('slate', 256, 256, (x, w, h) => { x.fillStyle = '#3a3e45'; x.fillRect(0, 0, w, h); const q = rng(4); for (let r0 = 0; r0 < 16; r0++) for (let i = 0; i < 9; i++) { const v = 70 + Math.floor(q() * 20); x.fillStyle = `rgb(${v},${v + 4},${v + 10})`; x.fillRect(i * 30 + (r0 % 2) * 15 + 1, r0 * 16 + 1, 28, 14); } });
      g.add(topBox(W, 0.05, Lr, C.slate, sl, 0, 6.5 + 0.75, -0.25 - 1.075, { rx: ang, ink: false }));
      g.add(bx(W, 0.06, 0.12, C.lead, 0, 8.02, -2.4));
      [-1, 1].forEach((s) => {
        const sx = s * (W / 2 - 0.45);
        g.add(frontBox(0.9, 1.5, 0.5, C.stockSoot, brickTex(), sx, 8.2, -2.35, { ink: false }));
        g.add(bx(1.0, 0.08, 0.6, C.stucco, sx, 8.98, -2.35));
        [-0.25, 0.25].forEach((px) => g.add(cy(0.09, 0.11, 0.25, 0x9a5a3c, sx + px, 9.145, -2.35, { seg: 12 })));
      });
      const dx = -1.7, dw = 0.84, step = 0.5;
      g.add(bx(dw, 2.05, 0.02, 0x101012, dx, step + 1.025, -0.005, { ink: false }));
      const D = grp(); D.position.set(dx - dw / 2, step, -0.03);
      leafParts(D, dw, 2.05, 0.045, 0x2e3a30, 0x26302a); g.add(D);
      g.add(bx(0.06, 0.12, 0.03, C.iron, dx, step + 1.5, 0.01)); g.add(torus(0.045, 0.008, C.iron, dx, step + 1.44, 0.03, { seg: 14 }));
      g.add(bx(0.24, 0.05, 0.015, C.brass, dx, step + 0.85, 0.0));
      g.add(bl(0.028, C.brass, dx + 0.3, step + 0.95, 0.02));
      [-1, 1].forEach((s) => g.add(bx(0.06, 2.5, 0.04, C.stonePaint, dx + s * (dw / 2 + 0.03), step + 1.25, 0.0)));
      g.add(bx(dw + 0.12, 0.06, 0.04, C.stonePaint, dx, step + 2.08, 0.0));
      const fan = tex('fan' + num, 256, 112, (x, w, h) => { x.fillStyle = '#202828'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffe196'; x.font = `bold 85px ${SERIF}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(num, w / 2, h / 2 + 4); });
      g.add(card(dw - 0.04, 0.36, fan, dx, step + 2.29, 0.005));
      g.add(bx(dw + 0.12, 0.23, 0.03, C.redBrick, dx, step + 2.6, 0.012));
      [[0.84, 0.167], [0.56, 0.333], [0.28, 0.5]].forEach(([dd, hh]) => { g.add(bx(1.1, 0.167, dd, C.york, dx, hh - 0.0835, dd / 2)); g.add(bx(1.1, 0.004, dd, C.hearthstone, dx, hh + 0.002, dd / 2, { ink: false })); });
      g.add(bx(0.3, 0.02, 0.012, C.iron, dx + 0.75, 0.12, 0.08)); [-1, 1].forEach((s) => g.add(bx(0.012, 0.15, 0.012, C.iron, dx + 0.75 + s * 0.15, 0.075, 0.08)));
      const Wn = 0.85, Hn = 1.55;
      [0.3, 1.6].forEach((cx) => facadeWindow(g, cx, 1.35, Wn, Hn, { shutter: o.shut, blind: o.shut ? 0.9 : 0.15 }));
      [0.3, 1.6].forEach((cx, i) => facadeWindow(g, cx, 4.4, Wn, Hn, { blind: o.shut ? 0.95 : 0.1, open: o.open && i === 0 }));
      return g;
    },
  });

  R('street-lamp', {
    name: '가스 가로등(무쇠 기둥, 네모 등)', room: RM.street, kind: 'floor', size: [0.65, 3.69, 0.4],
    desc: '원작 1장: 8시 반의 거리 "blinking bleary eyes at either end, where the street lamps smoldered on" — 거리 양 끝 가로등이 아직 켜져 있다. 고증 추정: 1880년대 런던 교구 가스 가로등 — 팔각 받침의 무쇠 기둥 3 m, 점등부가 사다리를 거는 가로대, 구리 지붕 네모 유리등. 옵션: o.lit(기본 켜짐, false면 꺼짐).',
    build: (o = {}) => {
      const g = grp(), lit = o.lit !== false;
      g.add(cy(0.18, 0.2, 0.35, C.iron, 0, 0.175, 0, { seg: 8 }));
      g.add(cy(0.12, 0.17, 0.12, C.iron, 0, 0.41, 0, { seg: 8 }));
      g.add(cy(0.045, 0.065, 2.45, C.iron, 0, 0.47 + 1.225, 0, { seg: 12 }));
      g.add(cy(0.07, 0.05, 0.1, C.iron, 0, 2.95, 0, { seg: 12 }));
      g.add(cy(0.015, 0.015, 0.6, C.iron, 0, 2.85, 0, { rz: H, seg: 8 }));
      [-1, 1].forEach((s) => g.add(bl(0.025, C.iron, s * 0.3, 2.85, 0)));
      const y0 = 3.0;
      g.add(mesh(new THREE.CylinderGeometry(0.11, 0.07, 0.06, 4).rotateY(PI / 4), C.iron, 0, y0 + 0.03, 0));
      const glm = lit ? basicT(0xffd68a, 0.55) : glass(0.5, C.fogGlass);
      const lan = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.11, 0.42, 4, 1, true).rotateY(PI / 4), glm); lan.position.y = y0 + 0.27; g.add(lan);
      [0, 1, 2, 3].forEach((i) => { const a = PI / 4 + i * H; const e = cy(0.006, 0.006, 0.43, C.iron, Math.sin(a) * 0.1, y0 + 0.27, Math.cos(a) * 0.1, { seg: 5 }); e.rotation.x = Math.cos(a) * 0.14; e.rotation.z = -Math.sin(a) * 0.14; g.add(e); });
      g.add(mesh(new THREE.CylinderGeometry(0.03, 0.24, 0.16, 4).rotateY(PI / 4), C.copper, 0, y0 + 0.56, 0, { edges: true }));
      g.add(bl(0.03, C.copper, 0, y0 + 0.66, 0));
      if (lit) { g.add(gasFlame(0, y0 + 0.2, 0)); g.add(glowBall(0.16, 0xffd68a, 0, y0 + 0.25, 0, 0.15)); }
      return g;
    },
  });

  R('pavement', {
    name: '보도 한 구간(요크 판석·화강암 연석·석탄 구멍 뚜껑)', room: RM.street, kind: 'floor', size: [2.0, 0.153, 2.6],
    desc: '고증 추정: 1880년대 이스트엔드 뒷골목 보도 — 요크 판석, 화강암 연석과 도랑, 차도는 화강암 각석(setts). 집 앞 보도에 지하 석탄 창고로 통하는 둥근 무쇠 석탄 구멍 뚜껑. 안개에 젖어 번들거린다. 2 m × 2.6 m.',
    build: () => {
      const g = grp();
      const fl = tex('yorkflags', 256, 256, (x, w, h) => { x.fillStyle = '#4a4740'; x.fillRect(0, 0, w, h); const q = rng(6); [[0, 0, 140, 110], [140, 0, 116, 110], [0, 110, 96, 146], [96, 110, 160, 146]].forEach(([a, b, c, d]) => { const v = 112 + Math.floor(q() * 24); x.fillStyle = `rgb(${v},${v - 4},${v - 12})`; x.fillRect(a + 2, b + 2, c - 4, d - 4); }); stain(x, w, h, 10, 2, 'rgba(30,30,28,.2)'); });
      g.add(topBox(2.0, 0.15, 1.8, C.york, fl, 0, 0.075, -0.4, { ink: false }));
      g.add(bx(2.0, 0.15, 0.3, C.granite, 0, 0.075, 0.65));
      const st = tex('setts', 256, 128, (x, w, h) => { x.fillStyle = '#2e2c2a'; x.fillRect(0, 0, w, h); const q = rng(8); for (let r0 = 0; r0 < 6; r0++) for (let i = 0; i < 12; i++) { const v = 78 + Math.floor(q() * 22); x.fillStyle = `rgb(${v},${v - 2},${v - 4})`; x.fillRect(i * 22 + (r0 % 2) * 11 + 1, r0 * 21 + 1, 20, 19); } });
      g.add(topBox(2.0, 0.03, 0.5, C.sett, st, 0, 0.015, 1.05, { ink: false }));
      g.add(bx(2.0, 0.006, 0.12, 0x2a2826, 0, 0.033, 0.86, { ink: false }));
      const ch = tex('coalhole', 128, 128, (x, w, h) => { x.fillStyle = '#26262a'; x.beginPath(); x.arc(64, 64, 64, 0, 7); x.fill(); x.strokeStyle = '#4a4a50'; x.lineWidth = 4; for (let r0 = 16; r0 < 64; r0 += 14) { x.beginPath(); x.arc(64, 64, r0, 0, 7); x.stroke(); } for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.cos(i * PI / 4) * 60, 64 + Math.sin(i * PI / 4) * 60); x.stroke(); } });
      g.add(cy(0.16, 0.16, 0.006, C.iron, 0.4, 0.152, -1.0, { seg: 24 }));
      g.add(disc(0.155, ch, 0.4, 0.1555, -1.0, { rx: -H }));
      return g;
    },
  });

  R('contents-bill', {
    name: '신문 내용 광고판(석간 포스터를 붙인 A자 판)', room: RM.street, kind: 'floor', size: [0.66, 0.92, 0.5],
    desc: '원작 1장: 몇 시간 뒤 신문팔이 외침 "Horrible Suicide in Bow"와 『Star』 포스터 "A Philanthropist Cuts His Throat." 2장 저녁 포스터 "The Bow Mystery Thickens." 11장 석간 포스터 "GRODMAN STILL CONFIDENT". 고증 추정: 신문팔이가 길에 세우는 A자 나무 판에 붙인 석간 내용 광고(contents bill). 옵션: o.text = star(기본) | thickens | confident | suicide.',
    build: (o = {}) => {
      const k = o.text || 'star';
      const lines = { star: ['THE STAR', 'A', 'PHILANTHROPIST', 'CUTS HIS', 'THROAT.'], thickens: ['THE STAR', 'THE BOW', 'MYSTERY', 'THICKENS.', ''], confident: ['THE STAR', 'GRODMAN', 'STILL', 'CONFIDENT', ''], suicide: ['LATEST', 'HORRIBLE', 'SUICIDE', 'IN BOW', ''] }[k] || [];
      const t = tex('bill-' + k, 256, 384, (x, w, h) => {
        paperBg(x, w, h, '#e6dcbc', 0.2);
        x.fillStyle = '#1d1a16'; x.fillRect(10, 10, w - 20, 64); say(x, lines[0], w / 2, 58, 40, { style: 'bold', align: 'center', col: '#e6dcbc' });
        lines.slice(1).forEach((l, i) => say(x, l, w / 2, 130 + i * 62, l.length > 10 ? 30 : 46, { style: 'bold', align: 'center' }));
        stain(x, w, h, 6, 9, 'rgba(60,60,60,.12)');
      });
      const g = grp(), hh = 0.92, a = 0.28;
      [-1, 1].forEach((s) => {
        const B = grp(); B.position.set(0, hh, 0); B.rotation.x = s * a;
        B.add(bx(0.6, hh, 0.02, C.dealDk, 0, -hh / 2, s * 0.012));
        if (s > 0) B.add(card(0.54, 0.8, t, 0, -hh / 2, 0.024));
        g.add(B);
      });
      g.add(cy(0.012, 0.012, 0.66, C.iron, 0, hh + 0.02, 0, { rz: H, seg: 8 }));
      return g;
    },
  });

  // =====================================================================
  // 5. 2층 앞 침실(밀실) — 12월 4일 09:00
  // =====================================================================
  // Reuse the U-shaped socket and the two bent screws in the exhibit.
  function upperKeeper(torn) {
    const g=grp(bx(.054,.03,.005,C.iron,0,.012,-.013,{ink:false}));
    g.add(tube([[-.014,0,-.012],[-.014,0,.007],[0,0,.014],[.014,0,.007],[.014,0,-.012]],.0042,C.ironLt,{seg:14,ink:false}));
    for(const s of [-1,1]){
      const x=s*.018;
      g.add(cy(.004,.004,.003,0xa59373,x,.012,-.009,{rx:H,ink:false,seg:10}));
      if(torn)g.add(tube([[x,.012,-.013],[x,.012,-.025],[x+s*.007,.008,-.033],[x+s*.011,-.002,-.036]],.002,0x8e7957,{seg:8,ink:false}));
    }
    return g;
  }

  R('bedroom-door', {
    name: '침실 문 — 새 싸구려 장부 자물쇠·안쪽 열쇠·문 위 수직 빗장', room: RM.bed, kind: 'wall', size: [0.96, 2.13, 0.19],
    desc: '원작 1·2·3·10장: 아래 판자와 위 판자가 있는 나무 문. 자물쇠는 처음엔 없다가 하숙인 불평으로 단 "new but cheap" 장부 자물쇠, 열쇠는 안쪽에 꽂혀 열쇠 구멍이 막힘. 빗장은 문 맨 위 "The bolt slid upward", 핀이 상인방의 쇠 받이쇠(staple)에 들어감, 빗장은 낡고 나무는 삭음. 부서진 뒤: "the woodwork enclosing the bolt of the lock splintered, the panels bent upward, the large upper bolt tore off its iron staple", 받이쇠는 "resting on the pin", 문은 안쪽으로 꽝 열림. 고증 추정: 76×198 cm, 두께 3.5 cm 전나무 4판 문에 참나무 결 갈색 칠, 갈색 사기 손잡이와 놋쇠 열쇠 구멍판, 문틀 안쪽 깊이 14 cm(반 장 벽돌 칸막이), 위쪽 걸쇠 쪽에 길이 24 cm 무쇠 통빗장과 문틀 머리의 U자 쇠 받이쇠. 방 안쪽(+z)에서 본 모습(갤러리 쪽은 뒷면). 경첩은 −x 쪽, 부서지면 90° 열려 옆 옷장에 부딪힌다. 옵션: o.locked(자물쇠 잠김: 열렸을 때 걸쇠혀가 보임), o.bolted(빗장 올림), o.broken(부서져 열림 — 장부 구멍 쪼개짐·받이쇠가 핀에 얹힘), o.key(기본 true, false면 열쇠 없음).',
    build: (o = {}) => {
      const g = grp(), dw = 0.76, dh = 1.98, th = 0.035, lin = 0.14, keyIn = o.key !== false;
      [-1, 1].forEach((s) => g.add(bx(0.025, dh + 0.06, lin, C.grain, s * (dw / 2 + 0.0125), (dh + 0.06) / 2, lin / 2)));
      g.add(bx(dw + 0.05, 0.06, lin, C.grain, 0, dh + 0.03, lin / 2));
      [-1, 1].forEach((s) => g.add(bx(0.075, dh + 0.135, 0.02, C.grainDk, s * (dw / 2 + 0.0625), (dh + 0.135) / 2, lin + 0.01)));
      g.add(bx(dw + 0.2, 0.075, 0.02, C.grainDk, 0, dh + 0.0975, lin + 0.01));
      const lz = lin - th / 2 - 0.005, fz = th / 2;
      const L = grp(); L.position.set(-dw / 2, 0, lz);
      leafParts(L, dw, dh, th, C.grain, C.grainDk);
      [1, -1].forEach((s) => { L.add(cy(0.022, 0.022, 0.008, C.brownGlaze, dw - 0.06, 1.0, s * (fz + 0.004), { rx: H, seg: 14 })); L.add(bl(0.025, C.brownGlaze, dw - 0.06, 1.0, s * (fz + 0.032))); L.add(bx(0.02, 0.045, 0.003, C.brass, dw - 0.06, 0.91, s * (fz + 0.0015))); });
      L.add(bx(0.004, 0.17, 0.022, C.brass, dw + 0.002, 0.95, 0));
      if (keyIn) { const k = makeKey(0.085, C.steel); k.rotation.set(0, -H, H); k.position.set(dw - 0.06, 0.91, fz + 0.002); L.add(k); L.add(bx(0.006, 0.012, 0.004, C.steel, dw - 0.06, 0.91, -fz - 0.002, { ink: false })); }
      if (o.broken && o.locked !== false) L.add(bx(0.02, 0.022, 0.012, C.brass, dw + 0.012, 0.9, 0));
      L.add(bx(0.014, 0.018, 0.01, C.brass, dw + 0.009, 1.0, 0));
      [0.25, dh - 0.25].forEach((yy) => L.add(bx(0.012, 0.09, 0.03, C.iron, 0.004, yy, 0)));
      const bxp = dw - 0.16, up = (o.bolted || o.broken) ? 0.04 : 0, bz = fz + 0.016;
      L.add(bx(0.045, 0.24, 0.006, C.iron, bxp, dh - 0.13, fz + 0.003));
      [dh - 0.04, dh - 0.2].forEach((yy) => L.add(bx(0.03, 0.02, 0.026, C.iron, bxp, yy, fz + 0.013)));
      L.add(cy(0.008, 0.008, 0.22, C.ironLt, bxp, dh - 0.12 + up, bz, { seg: 8 }));
      L.add(bx(0.01, 0.01, 0.03, C.ironLt, bxp, dh - 0.16 + up, bz + 0.012));
      L.add(bl(0.009, C.ironLt, bxp, dh - 0.16 + up, bz + 0.03));
      const staple = upperKeeper(o.broken);
      if (o.broken) {
        staple.position.set(bxp, dh + up - .016, bz); staple.rotation.z = 0.12; L.add(staple);
        // Newly exposed timber follows the grain rather than a spray of boxes.
        const side=dw/2,keeperX=bxp-side;
        const cut = shape([[side-.011,.858],[side+.014,.885],[side+.008,.79],[side+.047,.904],
          [side+.061,.877],[side+.042,.958],[side+.059,1.112],[side+.024,1.036],
          [side+.019,1.121],[side+.003,1.016],[side-.01,1.026]]);
        const raw = new THREE.Mesh(new THREE.ShapeGeometry(cut),T.mat(0xd8b588));
        raw.position.z=lin+.021;g.add(raw);
        g.add(bx(.024,.049,.004,0x382517,side+.009,.916,lin+.022,{ink:false}));
        g.add(tube([[side+.035,.905,lin+.024],[side+.026,.985,lin+.024],[side+.041,1.054,lin+.024]],.0018,0x794828,{ink:false,seg:5}));
        const notch=shape([[-.062,0],[-.028,.018],[-.049,.035],[-.008,.025],[.022,.048],[.017,.024],[.057,.026],[.033,0]]);
        const mark=new THREE.Mesh(new THREE.ShapeGeometry(notch),T.mat(0xdcbc88));
        mark.position.set(keeperX,dh,lin+.001);g.add(mark);
        [-.018,.018].forEach((sx)=>g.add(cy(.0035,.0035,.002,0x301c12,keeperX+sx,dh+.012,lin+.002,{rx:H,seg:10,ink:false})));
        // The splinters remain beside the jamb, inside the door's footprint.
        for(let i=0;i<4;i++){
          const shard=new THREE.Mesh(new THREE.ShapeGeometry(shape([[0,0],[.019,.006],[.058+i*.006,.004],[.033,-.004]])),T.mat(i%2?0xb28a62:0xd7b58a));
          shard.rotation.x=-H;shard.rotation.z=i*.65;
          shard.position.set(side-.08-i*.049,.003,lin+.04+i*.06);g.add(shard);
        }
        L.rotation.y = -1.52;
        // Only the detached view faces the lock side of the open leaf.
        g.addEventListener('added',function oblique(){
          g.removeEventListener('added',oblique);
          if(g.userData.spaceEntry||!g.userData.propDef)return;
          g.rotation.y=1.36;
          g.position.applyAxisAngle(new THREE.Vector3(0,1,0),1.36);
        });
      } else {
        staple.position.set(-dw / 2 + bxp, dh + 0.025, lz + bz); g.add(staple);
        g.add(bx(0.012, 0.16, 0.012, C.brass, dw / 2 + 0.006, 0.95, lin - 0.02));
      }
      g.add(L);
      return g;
    },
  });

  R('bolt-staple', {
    name: '수직 빗장·받이쇠·핀(조사용 확대)', room: RM.bed, kind: 'hand', size: [0.3, 0.38, 0.2],
    desc: '원작 2·3·10·12장의 핵심 장치. 문 맨 위 낡은 수직 빗장(위로 밀어 올림)의 핀이 상인방에 박은 쇠 받이쇠에 들어간다. 부서진 뒤 받이쇠는 "violently forced from the woodwork and resting on the pin". 윔프 이론: 받이쇠를 미리 뜯어 핀 위에 얹어 두었다 → 그로드먼만 "저항이 있었다"며 부정. 고증 추정: 참나무 받침판 위에 문짝 윗부분 토막(갈색 칠 전나무, 녹 자국)과 삭은 전나무 상인방 토막을 세우고, 무쇠 판에 고정한 지름 1.6 cm 통빗장과 손잡이, 나사 두 개로 박은 U자 받이쇠를 붙였다. 꼬리표 "UPPER BOLT / staple & pin". 옵션: o.bolted(핀이 받이쇠 안), o.broken(받이쇠가 뜯겨 핀 위에 얹힘, 상인방 밑면 나무가 쪼개짐), o.loose(윔프 이론: 받이쇠가 깨끗이 빠져 핀 위에 얹힘, 쪼개짐 없음).',
    build: (o = {}) => {
      const g = grp(bx(0.3, 0.015, 0.2, C.oak, 0, 0.0075, 0));
      g.add(bx(0.13, 0.24, 0.035, C.grain, 0.02, 0.015 + 0.12, -0.02));
      g.add(bx(0.02, 0.36, 0.02, C.oakDk, -0.13, 0.015 + 0.18, -0.07));
      const ly = 0.015 + 0.24 + 0.05;
      const lb = bx(0.24, 0.05, 0.09, C.dealDk, 0.0, ly + 0.025, -0.03); g.add(lb);
      const fz = -0.02 + 0.0175, bxp = 0.05, up = (o.bolted || o.broken || o.loose) ? 0.035 : 0;
      g.add(bx(0.045, 0.2, 0.006, C.iron, bxp, 0.015 + 0.13, fz + 0.003));
      [0.2, 0.06].forEach((yy) => g.add(bx(0.03, 0.02, 0.026, C.iron, bxp, 0.015 + yy, fz + 0.013)));
      g.add(cy(0.008, 0.008, 0.2, C.ironLt, bxp, 0.015 + 0.14 + up, fz + 0.016, { seg: 8 }));
      g.add(bx(0.01, 0.01, 0.03, C.ironLt, bxp, 0.1 + up, fz + 0.03)); g.add(bl(0.009, C.ironLt, bxp, 0.1 + up, fz + 0.048));
      const r = rng(21);
      for (let i = 0; i < 18; i++) g.add(bx(0.012, 0.004, 0.004, 0x6a4a30, 0.02 + (r() - 0.5) * 0.12, 0.03 + r() * 0.23, fz + 0.001, { ink: false }));
      const staple = upperKeeper(o.broken);
      const pinTop = 0.015 + 0.14 + 0.10 + up;
      if (o.broken || o.loose) {
        staple.position.set(bxp, pinTop - 0.006, fz + 0.016); staple.rotation.z = 0.15; staple.rotation.x = -0.2; g.add(staple);
        [-0.017, 0.017].forEach((sx) => g.add(bx(0.004, 0.003, 0.004, 0x0c0c0c, bxp + sx, ly - 0.001, fz + 0.002, { ink: false })));
        if (o.broken) for (let i = 0; i < 5; i++) g.add(bx(0.008 + r() * 0.02, 0.004, 0.006, C.deal, bxp + (r() - 0.5) * 0.06, ly - 0.004, fz + (r() - 0.5) * 0.03, { rz: (r() - 0.5) * 0.6, ry: r(), t: 0.0008 }));
      } else { staple.position.set(bxp, ly - 0.004, fz + 0.016); g.add(staple); }
      const tg = tex('exhibit-bolt', 128, 64, (x, w, h) => { paperBg(x, w, h, '#efe6cc', 0.1); say(x, 'UPPER BOLT', w / 2, 26, 16, { style: 'bold', align: 'center' }); say(x, 'staple & pin', w / 2, 48, 14, { align: 'center', style: 'italic' }); });
      g.add(card(0.08, 0.04, tg, -0.08, 0.0155, 0.07, { rx: -H }));
      return g;
    },
  });

  R('bedroom-key', {
    name: '침실 열쇠(안쪽에 꽂혀 있던 것)', room: RM.bed, kind: 'hand', size: [0.085, 0.005, 0.03],
    desc: '원작 1·10장: 침실 문 장부 자물쇠의 열쇠는 안쪽에 꽂혀 있었다(그로드먼·경찰 증언). 윔프 이론에서는 "바닥에 떨어졌거나 헐겁게 꽂혔다". 고증 추정: 값싼 장부 자물쇠용 8.5 cm 쇠 열쇠, 둥근 고리, 단순한 날.',
    build: () => makeKey(0.085, C.steel),
  });

  R('iron-bedstead', {
    name: '흑칠 쇠 침대(놋쇠 손잡이)와 침구', room: RM.bed, kind: 'floor', size: [1.13, 1.35, 2.04],
    desc: '원작 2장: 고인은 침대에 "lying on his back", 침대 옆엔 찬물 좌욕 욕조, 머리 위 벽엔 걸린 책장. 의사: 이불이 하반신을 한동안 따뜻하게 했다. 원작 1장: 모틀레이크 방 침대는 옷 입은 채 누운 자국. 고증 추정: 3피트 6인치(107×198 cm) 흑칠 쇠 침대, 놋쇠 공 손잡이와 가로대, 줄무늬 솜 매트리스, 흰 벌집무늬 이불(counterpane), 회색 담요, 덧베개와 베개. 머리(-z)는 벽, 발치(+z). 옵션: o.state = slept(기본: 이불을 젖히고 베개가 눌린 아침 상태) | made(정돈) | lain(정돈된 이불 위에 옷 입은 채 누운 자국 — 모틀레이크 방). 시신은 만들지 않는다(설계서의 처리 방안 참고).',
    build: (o = {}) => {
      const g = grp(), W = 1.07, L = 1.98, hy = 1.3, fy = 0.95, sy = 0.36, st = o.state || 'slept';
      [[-L / 2, hy], [L / 2, fy]].forEach(([zz, hh]) => {
        [-1, 1].forEach((s) => { g.add(cy(0.018, 0.018, hh, C.iron, s * W / 2, hh / 2, zz, { seg: 10 })); g.add(bl(0.032, C.brass, s * W / 2, hh + 0.02, zz)); });
        g.add(cy(0.012, 0.012, W, C.brass, 0, hh - 0.06, zz, { rz: H, seg: 10 }));
        g.add(cy(0.01, 0.01, W, C.iron, 0, sy + 0.08, zz, { rz: H, seg: 8 }));
        g.add(cy(0.009, 0.009, W, C.brass, 0, hh - 0.26, zz, { rz: H, seg: 8 }));
        const n = 7;
        for (let i = 1; i < n; i++) g.add(cy(0.006, 0.006, hh - 0.06 - sy - 0.08, C.iron, -W / 2 + i * W / n, (hh - 0.06 + sy + 0.08) / 2, zz, { seg: 6 }));
        [-1, 1].forEach((s) => g.add(torus(0.05, 0.005, C.brass, s * 0.2, hh - 0.16, zz, { seg: 14 })));
      });
      [-1, 1].forEach((s) => g.add(bx(0.035, 0.035, L, C.iron, s * (W / 2 - 0.02), sy, 0)));
      const tick = tex('ticking', 128, 128, (x, w, h) => { x.fillStyle = '#d8d2c0'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a6a8a'; for (let i = 0; i < w; i += 16) { x.fillRect(i, 0, 3, h); x.fillRect(i + 6, 0, 1, h); } });
      g.add(faceBox(W - 0.04, 0.16, L - 0.04, C.ticking, { 0: tick, 1: tick, 4: tick, 5: tick }, 0, sy + 0.1, 0, { t: 0.003 }));
      const my = sy + 0.18;
      const comb = tex('honeycomb', 256, 256, (x, w, h) => { x.fillStyle = '#e2dccd'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,140,120,.35)'; x.lineWidth = 1; for (let i = 0; i < w; i += 8) for (let j = 0; j < h; j += 8) { x.strokeRect(i + 1, j + 1, 6, 6); } x.strokeStyle = 'rgba(150,140,120,.5)'; x.lineWidth = 3; x.strokeRect(20, 20, w - 40, h - 40); x.beginPath(); x.arc(w / 2, h / 2, 50, 0, 7); x.stroke(); });
      g.add(cy(0.07, 0.07, W - 0.08, C.linen, 0, my + 0.07, -L / 2 + 0.12, { rz: H, seg: 14, t: 0.003 }));
      if (st === 'slept') {
        g.add(ell(0.3, 0.06, 0.17, C.linen, 0, my + 0.1, -L / 2 + 0.3, { t: 0.003 }));
        g.add(ell(0.14, 0.02, 0.08, 0xcfc8b6, 0, my + 0.148, -L / 2 + 0.3, { ink: false }));
        const sh = cloth(W - 0.06, 1.2, T.mat(C.linen), 0.05, 31, { seg: 14 }); sh.position.set(0, my, -0.05); g.add(sh);
        g.add(topBox(W + 0.02, 0.09, 0.5, C.honeycomb, comb, 0, my + 0.045, L / 2 - 0.3, { t: 0.003 }));
        g.add(bx(W - 0.02, 0.05, 0.5, C.blanket, 0, my + 0.11, L / 2 - 0.32, { t: 0.003 }));
        [-1, 1].forEach((s) => g.add(bx(0.01, 0.22, 0.5, C.honeycomb, s * (W / 2 + 0.015), my - 0.06, L / 2 - 0.3, { t: 0.002 })));
      } else {
        [-1, 1].forEach((s) => g.add(ell(0.24, 0.06, 0.16, C.linen, s * 0.25, my + 0.11, -L / 2 + 0.28, { t: 0.003 })));
        g.add(topBox(W + 0.02, 0.05, L - 0.4, C.honeycomb, comb, 0, my + 0.025, 0.2, { t: 0.003 }));
        [-1, 1].forEach((s) => g.add(bx(0.01, 0.24, L - 0.4, C.honeycomb, s * (W / 2 + 0.015), my - 0.07, 0.2, { t: 0.002 })));
        g.add(bx(W + 0.02, 0.24, 0.01, C.honeycomb, 0, my - 0.07, L / 2 - 0.0, { t: 0.002 }));
        if (st === 'lain') {
          const dent = tex('dent', 128, 384, (x, w, h) => { x.clearRect(0, 0, w, h); const gr = x.createRadialGradient(w / 2, h * 0.5, 10, w / 2, h * 0.5, h * 0.48); gr.addColorStop(0, 'rgba(110,100,85,.45)'); gr.addColorStop(1, 'rgba(110,100,85,0)'); x.fillStyle = gr; x.beginPath(); x.ellipse(w / 2, h * 0.5, w * 0.42, h * 0.48, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(90,80,70,.3)'; x.beginPath(); x.ellipse(w / 2, h * 0.08, w * 0.25, h * 0.06, 0, 0, 7); x.fill(); });
          g.add(decal(0.5, 1.6, dent, -0.05, my + 0.052, 0.05));
          g.add(ell(0.18, 0.02, 0.1, 0xcfc8b6, -0.1, my + 0.165, -L / 2 + 0.28, { ink: false }));
        }
      }
      return g;
    },
  });

  function spineTex(title, col) {
    return tex('spine-' + title, 40, 200, (x, w, h) => {
      x.fillStyle = '#' + col.toString(16).padStart(6, '0'); x.fillRect(0, 0, w, h);
      x.fillStyle = '#c9a24a'; x.fillRect(0, 10, w, 3); x.fillRect(0, h - 14, w, 3);
      x.save(); x.translate(w / 2 + 6, h / 2); x.rotate(-H); x.font = `bold 15px ${SERIF}`; x.textAlign = 'center'; x.fillText(title, 0, 0); x.restore();
    });
  }
  function bookRow(g, x0, x1, y, z, depth, seed, titles = [], pal) {
    const r = rng(seed); let x = x0, k = 0;
    const cols = pal || [0x5a2a22, 0x2f3f4a, 0x4a3a2a, 0x3a4a32, 0x6a5232, 0x2a2a30, 0x7a3a2a];
    while (x < x1) {
      const bw = titles[k] ? 0.035 : 0.02 + r() * 0.025, bh = 0.17 + r() * 0.06, c = cols[k % cols.length];
      if (x + bw > x1) break;
      g.add(bx(bw, bh, depth, c, x + bw / 2, y + bh / 2, z, { t: 0.0012, edges: false }));
      if (titles[k]) g.add(card(bw * 0.86, bh * 0.92, spineTex(titles[k], c), x + bw / 2, y + bh / 2, z + depth / 2 + 0.0008));
      else g.add(bx(bw * 0.9, 0.006, 0.001, C.gilt, x + bw / 2, y + bh * 0.86, z + depth / 2 + 0.0005, { ink: false }));
      x += bw + 0.002; k++;
    }
  }
  R('hanging-bookcase', {
    name: '침대 위 걸린 책장', room: RM.bed, kind: 'wall', size: [0.8, 0.89, 0.18],
    desc: '원작 2장: "a hip-bath with cold water stood beside the bed, over which was a hanging bookcase." 고증 추정: 놋쇠 고리와 끈으로 그림 못에 거는 실톱 장식 측판 3단 걸이 책장(80×60 cm). 콘스턴트의 책: 쇼펜하우어(3장 엘턴에게 보낸 편지), 러스킨, 칼라일, 밀 등.',
    build: () => {
      const g = grp(), W = 0.8, Hh = 0.6, D = 0.17, y0 = 1.45;
      const side = shape([[0, 0], [D, 0.08], [D, Hh - 0.05], [D * 0.6, Hh], [0, Hh]]);
      [-1, 1].forEach((s) => { const m = extrude(side, 0.018, C.mahog, s * (W / 2 - 0.009), y0, 0, { ry: -H }); g.add(m); });
      [0.06, 0.32, 0.58].forEach((yy) => g.add(bx(W - 0.036, 0.016, D - 0.01, C.mahog, 0, y0 + yy, D / 2)));
      g.add(bx(W - 0.036, 0.06, 0.01, C.mahog, 0, y0 + 0.1, 0.005));
      bookRow(g, -W / 2 + 0.03, W / 2 - 0.03, y0 + 0.068, D / 2, 0.13, 3, [0, 'PARERGA', 0, 'SCHOPENHAUER', 0, 0, 'RUSKIN', 0, 'CARLYLE', 0, 0, 'MILL']);
      bookRow(g, -W / 2 + 0.03, W / 2 - 0.25, y0 + 0.328, D / 2, 0.13, 5, [0, 'UNTO THIS LAST', 0, 0, 'TOYNBEE']);
      [-1, 1].forEach((s) => { g.add(torus(0.012, 0.003, C.brass, s * (W / 2 - 0.009), y0 + Hh + 0.012, 0.04, { seg: 12, ry: H })); g.add(tube([[s * (W / 2 - 0.009), y0 + Hh + 0.02, 0.04], [s * 0.2, y0 + Hh + 0.16, 0.02], [0, y0 + Hh + 0.27, 0.01]], 0.0018, 0x8a2a2a, { seg: 8, ink: false })); });
      g.add(bx(0.01, 0.02, 0.02, C.brass, 0, y0 + Hh + 0.28, 0.01));
      return g;
    },
  });

  R('hip-bath', {
    name: '찬물 담긴 좌욕 욕조(흑칠 양철)', room: RM.bed, kind: 'floor', size: [0.6, 0.7, 0.79],
    desc: '원작 2장: "A hip-bath with cold water stood beside the bed" — 콘스턴트는 물을 많이 쓰는 사람(1장). 고증 추정: 앉아서 씻는 등 높은 타원형 양철 욕조, 겉은 갈색 결 칠, 안은 크림색 에나멜, 말린 테두리. 옵션: o.empty.',
    build: (o = {}) => {
      const g = grp(), sz = 1.3, outC = 0x6a4a2a, inC = 0xe4dcc4;
      const oval = (geo) => { geo.scale(1, 1, sz); return geo; };
      g.add(mesh(oval(new THREE.CylinderGeometry(0.21, 0.2, 0.03, 24)), outC, 0, 0.015, 0, { t: 0.003 }));
      g.add(mesh(oval(new THREE.CylinderGeometry(0.27, 0.22, 0.3, 28, 1, true)), outC, 0, 0.18, 0, { mat: T.mat(outC, { side: THREE.FrontSide }), t: 0.003 }));
      g.add(mesh(oval(new THREE.CylinderGeometry(0.262, 0.212, 0.29, 28, 1, true)), inC, 0, 0.18, 0, { mat: T.mat(inC, { side: THREE.BackSide }), ink: false }));
      g.add(mesh(oval(new THREE.CylinderGeometry(0.212, 0.212, 0.004, 24)), inC, 0, 0.037, 0, { ink: false }));
      const rim = new THREE.TorusGeometry(0.27, 0.012, 6, 32); rim.rotateX(H); rim.scale(1, 1, sz); g.add(mesh(rim, outC, 0, 0.33, 0, { t: 0.002 }));
      const back = oval(new THREE.CylinderGeometry(0.29, 0.27, 0.38, 20, 1, true, H, PI));
      g.add(mesh(back, outC, 0, 0.5, -0.01, { mat: T.mat(outC, { side: THREE.DoubleSide }), t: 0.003, rx: -0.12 }));
      const brim = new THREE.TorusGeometry(0.29, 0.012, 6, 20, PI); brim.rotateX(H); brim.rotateY(PI); brim.scale(1, 1, sz); g.add(mesh(brim, outC, 0, 0.69, -0.03, { t: 0.002 }));
      if (!o.empty) { const w = new THREE.Mesh(oval(new THREE.CircleGeometry(0.245, 28)), glass(0.7, C.water)); w.rotation.x = -H; w.position.y = 0.24; g.add(w); }
      return g;
    },
  });

  R('dressing-table', {
    name: '화장대(회전 거울)', room: RM.bed, kind: 'floor', size: [0.9, 1.37, 0.45],
    desc: '원작 2장: "A purse full of gold was on the dressing-table beside a big book" — 블라바츠키의 신지학 큰 책. 강도 동기 배제. 고증 추정: 마호가니 물들임 전나무 화장대(90×45 cm), 작은 서랍 둘, 흰 무명 덮개, 위에 회전 거울과 작은 서랍 받침. 두 창 사이 벽 앞에 놓는다. 위에 지갑(purse-of-gold)과 책(secret-doctrine)을 올린다.',
    build: () => {
      const g = grp(), W = 0.9, D = 0.45, top = 0.74;
      g.add(bx(W, 0.03, D, C.mahog, 0, top - 0.015, 0));
      g.add(bx(W - 0.05, 0.12, D - 0.05, C.mahog, 0, top - 0.09, 0));
      [-1, 1].forEach((s) => { g.add(bx(0.38, 0.09, 0.01, C.mahogDk, s * 0.21, top - 0.09, D / 2 - 0.02)); g.add(bl(0.012, C.brass, s * 0.21, top - 0.09, D / 2 - 0.008)); });
      turnedLegs(g, W, D, top - 0.15, 0.025, C.mahog, 0.04);
      g.add(bx(W - 0.04, 0.003, D - 0.04, C.linen, 0, top + 0.0015, 0, { t: 0.001 }));
      const by = top + 0.003;
      g.add(bx(0.5, 0.08, 0.22, C.mahog, 0, by + 0.04, -0.09));
      g.add(bx(0.2, 0.06, 0.008, C.mahogDk, 0, by + 0.04, 0.024)); g.add(bl(0.008, C.brass, 0, by + 0.04, 0.03));
      [-1, 1].forEach((s) => g.add(turned(0.5, 0.016, C.mahog, s * 0.23, -0.09, by + 0.08)));
      const M = grp(); M.position.set(0, by + 0.38, -0.09); M.rotation.x = -0.08;
      M.add(extrude(rrect(0.4, 0.5, 0.18), 0.025, C.mahog, 0, 0, 0));
      M.add(new THREE.Mesh(new THREE.ShapeGeometry(rrect(0.36, 0.46, 0.16)), T.mat(0xb9c4c8)).translateZ(0.0135));
      g.add(M);
      [-1, 1].forEach((s) => g.add(bl(0.012, C.brass, s * 0.215, by + 0.38, -0.09)));
      return at(g, 0.2, top + 0.01, 0.08);
    },
  });

  R('purse-of-gold', {
    name: '금화 가득 든 지갑', room: RM.bed, kind: 'hand', size: [0.14, 0.08, 0.08],
    desc: '원작 2장: 화장대 위 "A purse full of gold" — 돈이 그대로이니 강도 동기 없음(3장 검시관). 고증 추정: 놋쇠 입맞춤 잠금(kiss-lock) 틀이 달린 갈색 가죽 지갑, 반쯤 열려 소버린 금화가 보이고 두어 닢이 밖에 놓였다.',
    build: () => {
      const g = grp();
      g.add(ell(0.05, 0.02, 0.034, C.leather, -0.02, 0.02, 0, { t: 0.002 }));
      g.add(torus(0.042, 0.003, C.brass, -0.02, 0.036, 0, { arc: PI, seg: 16, t: 0.001 }));
      [-1, 1].forEach((s) => g.add(bl(0.005, C.brass, -0.02 + s * 0.008, 0.078, 0)));
      for (let i = 0; i < 4; i++) g.add(cy(0.011, 0.011, 0.0016, C.gold, -0.035 + i * 0.01, 0.036 + i * 0.001, 0.004, { rx: 1.2, seg: 18, t: 0.0005 }));
      [[0.045, 0.01], [0.06, -0.018], [0.035, -0.025]].forEach(([xx, zz], i) => g.add(cy(0.011, 0.011, 0.0016, C.gold, xx, 0.0008 + i * 0.0016 * (i === 2 ? 1 : 0), zz, { seg: 18, t: 0.0005 })));
      return g;
    },
  });

  R('secret-doctrine', {
    name: '블라바츠키의 신지학 큰 책', room: RM.bed, kind: 'hand', size: [0.24, 0.06, 0.27],
    desc: '원작 2장: 지갑 옆 "Madame Blavatsky\'s big book on Theosophy". 4장 루시에게 보낸 마지막 편지: 침대에서 읽는데 "For keeping one awake I find Theosophy as bad as toothache" → 수면제 권유의 구실. 고증 추정: 1888년 10월 런던에서 나온 『The Secret Doctrine』 제1권(26×19 cm, 두께 6 cm), 짙은 청록 천 장정에 금박 제목, 읽던 자리에 종이 쪽지.',
    build: () => {
      const t = tex('secretdoc', 190, 270, (x, w, h) => { x.fillStyle = '#2f3a3a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8963f'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); say(x, 'THE', w / 2, 70, 18, { style: 'bold', align: 'center', col: '#c9a24a' }); say(x, 'SECRET', w / 2, 100, 26, { style: 'bold', align: 'center', col: '#c9a24a' }); say(x, 'DOCTRINE', w / 2, 132, 26, { style: 'bold', align: 'center', col: '#c9a24a' }); x.beginPath(); x.arc(w / 2, 180, 22, 0, 7); x.stroke(); x.beginPath(); x.moveTo(w / 2, 162); x.lineTo(w / 2 + 16, 192); x.lineTo(w / 2 - 16, 192); x.closePath(); x.stroke(); say(x, 'H. P. BLAVATSKY', w / 2, 236, 13, { align: 'center', col: '#c9a24a' }); say(x, 'VOL. I.', w / 2, 254, 12, { align: 'center', col: '#c9a24a' }); });
      const g = book(0.19, 0.06, 0.27, 0x2f3a3a, t);
      g.add(bx(0.03, 0.0008, 0.02, C.paper, 0.1, 0.035, -0.06, { t: 0.0004 }));
      return g;
    },
  });

  R('wardrobe', {
    name: '문 옆 큰 옷장', room: RM.bed, kind: 'floor', size: [1.26, 2.17, 0.62],
    desc: '원작 2장: "There was a large wardrobe against the wall next to the door." 4장 오답 추리: 범인이 경찰이 있는 동안 옷장에 숨어 있었다. 고증 추정: 마호가니 물들임 전나무 2문 옷장(120×210×55 cm), 처마 장식, 아래 서랍, 가운데 열쇠. 옵션: o.open(두 문 열림 — 걸린 외투와 빈 공간).',
    build: (o = {}) => {
      const g = grp(), W = 1.2, Hh = 1.95, D = 0.55, base = 0.1;
      g.add(bx(W + 0.04, base, D + 0.03, C.mahogDk, 0, base / 2, 0));
      g.add(bx(W, Hh, D, C.mahog, 0, base + Hh / 2, 0));
      g.add(bx(W + 0.06, 0.06, D + 0.06, C.mahogDk, 0, base + Hh + 0.03, 0.0));
      g.add(bx(W + 0.02, 0.06, D + 0.04, C.mahog, 0, base + Hh + 0.09, 0));
      g.add(bx(W - 0.06, 0.2, 0.012, C.mahogDk, 0, base + 0.12, D / 2 + 0.006));
      [-1, 1].forEach((s) => g.add(bl(0.015, C.brass, s * 0.3, base + 0.12, D / 2 + 0.02)));
      const dh = Hh - 0.28, y0 = base + 0.24;
      if (o.open) {
        g.add(bx(W - 0.04, dh, 0.01, 0x2a1810, 0, y0 + dh / 2, D / 2 - 0.02, { ink: false }));
        g.add(cy(0.012, 0.012, W - 0.08, C.brass, 0, y0 + dh - 0.12, 0, { rz: H }));
        g.add(ell(0.2, 0.42, 0.06, C.coat, -0.25, y0 + dh - 0.6, 0.02)); g.add(ell(0.17, 0.36, 0.05, 0x3a3a40, 0.15, y0 + dh - 0.55, 0.0));
      }
      [-1, 1].forEach((s) => {
        const L = grp(); L.position.set(s * (W / 2 - 0.02), y0, D / 2 + 0.01);
        const dw = W / 2 - 0.03, cx = -s * dw / 2;
        L.add(bx(dw, dh, 0.02, C.mahog, cx, dh / 2, 0));
        [0.28, 0.62].forEach((fy, i) => L.add(bx(dw - 0.12, i ? 0.95 : 0.42, 0.008, C.mahogDk, cx, dh * fy + (i ? 0.06 : -0.08), 0.013)));
        if (s > 0) { L.add(bx(0.02, 0.05, 0.004, C.brass, -dw + 0.03, dh * 0.5, 0.012)); L.add(bx(0.005, 0.012, 0.004, 0x111111, -dw + 0.03, dh * 0.5 - 0.008, 0.015, { ink: false })); }
        if (o.open) L.rotation.y = s * 1.6;
        g.add(L);
      });
      return g;
    },
  });

  R('clothes-chair', {
    name: '고인의 옷이 놓인 의자', room: RM.bed, kind: 'floor', size: [0.42, 0.9, 0.54],
    desc: '원작 2장: "no instrument ... not even a pocket-knife in the pockets of the deceased\'s clothes, which lay on a chair" — 자살 흉기 부재. 고증 추정: 골풀 좌판 침실 의자에 검은 프록코트(등받이), 접은 바지와 조끼, 흰 셔츠(1장 "white shirt"), 의자 밑에 장화. 콘스턴트는 면도를 하지 않아 면도 도구가 없다.',
    build: () => {
      const g = grp(), sy = 0.44;
      g.add(bx(0.4, 0.035, 0.38, 0xb8a060, 0, sy - 0.0175, 0));
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => g.add(cy(0.014, 0.012, sy - 0.035, C.beech, a * 0.17, (sy - 0.035) / 2, b * 0.16, { seg: 8 })));
      [-1, 1].forEach((a) => g.add(cy(0.014, 0.014, 0.46, C.beech, a * 0.17, sy + 0.22, -0.17, { seg: 8, rx: -0.08 })));
      [0.3, 0.42].forEach((yy) => g.add(bx(0.36, 0.05, 0.02, C.beech, 0, sy + yy, -0.19)));
      g.add(ell(0.2, 0.2, 0.05, C.coat, 0, sy + 0.2, -0.22, { rx: -0.08 }));
      g.add(ell(0.21, 0.035, 0.07, C.coat, 0, sy + 0.42, -0.2));
      g.add(bx(0.18, 0.5, 0.012, C.coat, 0.08, sy - 0.1, -0.24, { rz: 0.06 }));
      g.add(bx(0.32, 0.04, 0.28, 0x34343a, 0, sy + 0.02, 0.02, { t: 0.002 }));
      g.add(bx(0.26, 0.025, 0.2, 0x2a2a2e, 0.01, sy + 0.052, 0.03, { t: 0.002 }));
      g.add(bx(0.24, 0.02, 0.22, C.linen, -0.01, sy + 0.074, 0.02, { t: 0.0015 }));
      [-0.07, 0.07].forEach((xx) => { g.add(ell(0.045, 0.04, 0.13, 0x1e1a18, xx, 0.04, 0.12)); g.add(cy(0.04, 0.04, 0.16, 0x1e1a18, xx, 0.12, 0.05, { seg: 10 })); });
      return g;
    },
  });

  R('washstand', {
    name: '세면대(물주전자와 대야)', room: RM.bed, kind: 'floor', size: [0.94, 1.05, 0.45],
    desc: '고증 추정: 1880년대 셋방 침실의 기본 — 마호가니 물들임 전나무 세면대에 등판, 아래 선반, 옆 수건걸이. 흰 사기에 파란 띠 무늬 물주전자와 대야, 비누 접시, 칫솔 컵. 원작은 세면대를 적지 않지만 좌욕 욕조와 함께 물을 많이 쓰는 콘스턴트의 습관(1장)에 맞춘다.',
    build: () => {
      const g = grp(), W = 0.9, D = 0.45, top = 0.76;
      g.add(bx(W, 0.03, D, C.mahog, 0, top - 0.015, 0));
      g.add(bx(W, 0.2, 0.02, C.mahog, 0, top + 0.1, -D / 2 + 0.01));
      [-1, 1].forEach((s) => g.add(bx(0.02, 0.1, D * 0.5, C.mahog, s * (W / 2 - 0.01), top + 0.05, -D / 4)));
      turnedLegs(g, W, D, top - 0.03, 0.022, C.mahog, 0.04);
      g.add(bx(W - 0.08, 0.02, D - 0.08, C.mahog, 0, 0.16, 0));
      const band = tex('ewerband', 256, 64, (x, w, h) => { x.fillStyle = '#eeeae0'; x.fillRect(0, 0, w, h); x.fillStyle = '#3d5a8a'; x.fillRect(0, 22, w, 8); for (let i = 0; i < w; i += 32) { x.beginPath(); x.arc(i + 16, 40, 6, 0, 7); x.fill(); } });
      g.add(lathe([[0, 0], [0.09, 0], [0.16, 0.06], [0.19, 0.1], [0.2, 0.105]], C.china, 0, top, 0.02, { seg: 26 }));
      const ew = new THREE.LatheGeometry(V2([[0, 0], [0.065, 0], [0.085, 0.06], [0.08, 0.14], [0.055, 0.21], [0.06, 0.26], [0.075, 0.28]]), 22);
      const em = new THREE.Mesh(ew, tmat(band)); em.position.set(0, top + 0.012, 0.02); T.ink(em, 0.002, false); g.add(em);
      g.add(torus(0.07, 0.01, C.china, -0.085, top + 0.17, 0.02, { arc: PI * 1.2, rz: H * 0.9, seg: 14 }));
      g.add(cy(0.05, 0.045, 0.02, C.china, 0.3, top + 0.01, 0.05)); g.add(bx(0.06, 0.02, 0.035, 0xe8dcb0, 0.3, top + 0.025, 0.05));
      g.add(cy(0.03, 0.025, 0.1, C.china, -0.3, top + 0.05, 0.06)); g.add(cy(0.004, 0.004, 0.14, C.bone, -0.29, top + 0.1, 0.06, { rz: 0.15, ink: false }));
      [-1, 1].forEach((s) => g.add(bx(0.015, 0.25, 0.015, C.mahog, W / 2 + 0.03, top - 0.06, s * 0.15)));
      g.add(cy(0.01, 0.01, 0.36, C.mahog, W / 2 + 0.035, top + 0.06, 0, { rx: H, seg: 8 }));
      g.add(bx(0.012, 0.5, 0.3, C.linen, W / 2 + 0.035, top - 0.18, 0, { t: 0.002 }));
      return g;
    },
  });

  R('sash-fastener', {
    name: '창 걸쇠와 받이(조사용 확대)', room: RM.bed, kind: 'hand', size: [0.14, 0.05, 0.09],
    desc: '원작 3장: "The windows are bolted, the fasteners being firmly fixed in the catches." 그로드먼이 부인에게 두 창이 잠겼다고 "지적하게" 만들고, 하나를 열어 덴질을 부른 뒤 다시 잠그지 않았다 → 경찰은 "two windows, one bolted". 고증 추정: 아래 창 맞닿는 살 위의 놋쇠 회전 걸쇠 팔이 위 창 살의 받이에 들어간다. 옵션: o.locked(팔이 받이에 들어감).',
    build: (o = {}) => {
      const g = grp(), fc = C.stonePaint;
      g.add(bx(0.14, 0.035, 0.04, fc, 0, 0.0175, 0.022));
      g.add(bx(0.14, 0.035, 0.04, fc, 0, 0.0175, -0.022));
      g.add(bx(0.14, 0.004, 0.004, 0x8a8070, 0, 0.034, 0, { ink: false }));
      g.add(bx(0.055, 0.004, 0.028, C.brass, 0.0, 0.037, 0.022));
      const arm = grp(bx(0.05, 0.005, 0.012, C.brass, 0.022, 0, 0)); arm.position.set(-0.004, 0.041, 0.022); arm.rotation.y = o.locked ? H : 0.2; g.add(arm);
      g.add(bl(0.007, C.brass, -0.004, 0.046, 0.022));
      g.add(bx(0.03, 0.012, 0.016, C.brass, -0.004, 0.041, -0.018));
      g.add(bx(0.012, 0.004, 0.009, 0x2a2010, -0.004, 0.045, -0.02, { ink: false }));
      [-0.022, 0.022].forEach((xx) => g.add(cy(0.002, 0.002, 0.0015, 0x6a5a30, xx, 0.0394, 0.022, { ink: false, seg: 6 })));
      return g;
    },
  });

  R('cotton-wool', {
    name: '썩은 이에 끼운 솜(약국 종이 봉지)', room: RM.bed, kind: 'hand', size: [0.09, 0.02, 0.07],
    desc: '원작 2장: 9시 15분 모틀레이크가 올라갔을 때 콘스턴트는 "putting cotton-wool into a hollow tooth"(치통). 4장 농담 추리: 면도칼을 썩은 이 속에 숨겼다. 치통은 그로드먼이 수면제를 줄 구실. 고증 추정: 약국의 파란 종이 봉지를 펼친 위에 솜 뭉치와 비틀어 뗀 솜 조각.',
    build: () => {
      const g = grp();
      g.add(bx(0.09, 0.001, 0.07, 0x3a5a8a, 0, 0.0005, 0, { t: 0.0004 }));
      [-1, 1].forEach((s) => g.add(bx(0.09, 0.001, 0.015, 0x34507c, 0, 0.004, s * 0.035, { rx: s * 0.5, t: 0.0004 })));
      const r = rng(2);
      for (let i = 0; i < 6; i++) g.add(ell(0.012 + r() * 0.006, 0.006 + r() * 0.004, 0.01 + r() * 0.006, 0xf4f2ec, -0.01 + (r() - 0.5) * 0.03, 0.008, (r() - 0.5) * 0.02, { ink: false }));
      g.add(ell(0.008, 0.003, 0.003, 0xf4f2ec, 0.03, 0.004, 0.015, { ry: 0.5, ink: false }));
      return g;
    },
  });

  R('handkerchief', {
    name: '그로드먼의 흰 손수건', room: RM.bed, kind: 'hand', size: [0.11, 0.009, 0.11],
    desc: '원작 2·12장: 그로드먼이 "spreading a handkerchief over the distorted face" — 자백: 경련으로 일그러질 얼굴을 가리려고. 고증 추정: 45 cm 정사각 흰 리넨 손수건, 단 박음질 줄, 네 번 접힘. 옵션: o.spread(펼쳐 구겨진 상태 45×45 cm). 피는 표현하지 않는다.',
    build: (o = {}) => {
      const t = tex('hanky', 128, 128, (x, w, h) => { x.fillStyle = '#ece6d6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,140,120,.6)'; x.lineWidth = 2; x.strokeRect(8, 8, w - 16, h - 16); x.strokeStyle = 'rgba(150,140,120,.25)'; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
      if (o.spread) return grp(cloth(0.45, 0.45, tmat(t, { side: THREE.DoubleSide }), 0.03, 17, { seg: 12 }));
      return grp(topBox(0.11, 0.008, 0.11, C.linen, t, 0, 0.004, 0, { t: 0.001 }));
    },
  });

  R('grodman-razor', {
    name: '그로드먼의 면도칼(흉기)', room: RM.bed, kind: 'hand', size: [0.15, 0.011, 0.018],
    desc: '원작 12장: 그로드먼이 옷 입는 7분 동안 집에서 챙겨 와 문이 열린 순간 베고 "I pocketed the razor and the empty sulfonal phial." 날을 빠르게 빼서 피가 거의 묻지 않았다. 2·3장: 흉기는 끝내 발견되지 않았고 콘스턴트는 면도칼을 가진 적이 없다. 고증 추정: 흑단 손잡이(scales)의 셰필드 접이식 면도칼, 길이 15 cm. 피는 표현하지 않는다. 옵션: o.open(날을 펼침).',
    build: (o = {}) => razor(C.ebony, o.open, { mark: tex('sheffield', 96, 24, (x, w, h) => { x.fillStyle = '#a5abb0'; x.fillRect(0, 0, w, h); say(x, 'SHEFFIELD', w / 2, 17, 13, { align: 'center', col: '#3a3e44', style: 'bold' }); }) }),
  });

  R('sulfonal-phial', {
    name: '수면제 약병(빈 것)', room: RM.bed, kind: 'hand', size: [0.025, 0.08, 0.025],
    desc: '원작 12장: 12월 3일 밤 9시 45분 그로드먼이 콘스턴트에게 "I gave him some sulfonal in a phial" — "a new drug, which produces protracted sleep ... and which I use myself." 살해 뒤 빈 병을 주머니에 넣어 회수. 트릭의 핵심. 고증 추정: 7 cm 투명 유리 약병, 코르크 마개, 손으로 쓴 약국 라벨 "The Sleeping Draught." (원작의 "sleeping-draught"). 게임에서는 "수면제 약병"으로만 다루고 용량·효과는 쓰지 않는다. 옵션: o.full(흰 가루가 남은 상태).',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.011, 0], [0.012, 0.004], [0.012, 0.05], [0.009, 0.056], [0.0062, 0.06], [0.0062, 0.067], [0.0074, 0.069], [0.0062, 0.07]], C.glass, 0, 0, 0, { mat: glass(0.35, 0xc8d4d0), ink: false, seg: 18 }));
      g.add(cy(0.0058, 0.0052, 0.016, 0xa07a50, 0, 0.074, 0, { seg: 10 }));
      const lt = tex('phial-label', 128, 64, (x, w, h) => { x.fillStyle = '#efe8d6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a2a'; x.lineWidth = 2; x.strokeRect(3, 3, w - 6, h - 6); handLines(x, ['The Sleeping', 'Draught.'], 12, 28, 22, 18, '#2a2238'); });
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.0123, 0.0123, 0.026, 18, 1, true, -0.9, 1.8), tmat(lt, { side: THREE.DoubleSide })); lab.position.y = 0.028; g.add(lab);
      if (o.full) g.add(cy(0.0105, 0.0105, 0.012, 0xf4f2ee, 0, 0.007, 0, { ink: false }));
      else g.add(cy(0.0105, 0.0105, 0.0012, 0xe8e6e0, 0, 0.0016, 0, { ink: false }));
      return g;
    },
  });

  R('grodman-notebook', {
    name: '그로드먼의 수첩(방 안 목록 메모)', room: RM.bed, kind: 'hand', size: [0.2, 0.012, 0.13],
    desc: '원작 2장: 그로드먼은 사람들이 오기 전에 "a rapid inventory of the contents of the room and the position of the body"를 적었다. 12장: 메모는 시신이 식을 시간을 버는 핑계였다. 고증 추정: 검은 가죽 포켓 수첩을 펼친 연필 메모(전보식 단문)와 방 약도, 연필.',
    build: () => {
      const g = grp();
      g.add(bx(0.2, 0.004, 0.13, 0x1e1c1c, 0, 0.002, 0));
      const t = tex('gnotes', 400, 256, (x, w, h) => {
        paperBg(x, w, h, '#ece4cf', 0.12);
        x.strokeStyle = 'rgba(120,140,170,.35)'; for (let y = 30; y < h; y += 18) { x.beginPath(); x.moveTo(6, y); x.lineTo(w - 6, y); x.stroke(); }
        x.strokeStyle = 'rgba(80,60,40,.5)'; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke();
        handLines(x, ['Dec. 4. 11 Glover St.', 'Door locked & bolted.', 'Key inside. Staple off.', 'Windows both fastened.', 'Chimney narrow.', 'No instrument.'], 10, 28, 18, 14, '#3a3a40');
        handLines(x, ['Purse - dressing-table', 'Big book beside it.', 'Hip-bath, cold water.', 'Clothes on chair.', 'Wardrobe by door.'], w / 2 + 10, 28, 18, 14, '#3a3a40');
        x.strokeStyle = '#3a3a40'; x.lineWidth = 1.5; x.strokeRect(w / 2 + 30, 128, 120, 100); x.strokeRect(w / 2 + 36, 150, 30, 60); x.strokeRect(w / 2 + 120, 216, 24, 12); x.strokeRect(w / 2 + 70, 128, 24, 6); x.strokeRect(w / 2 + 110, 128, 24, 6);
      });
      g.add(card(0.194, 0.124, t, 0, 0.0075, 0, { rx: -H }));
      g.add(bx(0.192, 0.003, 0.122, C.paper, 0, 0.0055, 0, { t: 0.0005 }));
      g.add(cy(0.0035, 0.0035, 0.12, 0x6a3a22, 0.02, 0.011, 0.05, { rz: H, seg: 6 }));
      return g;
    },
  });

  // =====================================================================
  // 6. 검시 심리장(교구 회관 회의실, 12월 5일~)
  // =====================================================================
  R('coroner-table', {
    name: '검시관 탁자(초록 베이즈 덮개)', room: RM.inquest, kind: 'floor', size: [2.44, 1, 0.94],
    desc: '원작 2·3장: 검시관이 증인을 차례로 묻고 배심원이 질문한다("By a Juryman"). 휴정 뒤 검시관과 배심원이 "repairing in a body to 11 Glover Street to view the house". 심리 장소 이름은 원작에 없다. 고증 추정: 1880년대 이스트엔드 검시 심리가 흔히 열린 교구 회관(vestry hall) 회의실의 긴 탁자(240×90 cm)에 초록 베이즈 천, 백랍 잉크 받침, 진술서 더미, 물병과 잔.',
    build: () => {
      const g = grp(), W = 2.4, D = 0.9, top = 0.76;
      g.add(bx(W, 0.04, D, C.oak, 0, top - 0.02, 0));
      [-1, 0, 1].forEach((a) => [-1, 1].forEach((b) => g.add(turned(top - 0.04, 0.035, C.oak, a * (W / 2 - 0.08), b * (D / 2 - 0.08)))));
      g.add(bx(W + 0.04, 0.005, D + 0.04, C.baize, 0, top + 0.0025, 0, { t: 0.002 }));
      g.add(bx(W + 0.04, 0.3, 0.004, C.baize, 0, top - 0.15, D / 2 + 0.02, { t: 0.002 }));
      [-1, 1].forEach((s) => g.add(bx(0.004, 0.3, D + 0.04, C.baize, s * (W / 2 + 0.02), top - 0.15, 0, { t: 0.002 })));
      const ty = top + 0.005;
      g.add(bx(0.28, 0.012, 0.16, C.pewter, -0.3, ty + 0.006, -0.2));
      [-0.06, 0.06].forEach((xx) => { g.add(cy(0.025, 0.028, 0.04, C.glass, -0.3 + xx, ty + 0.032, -0.22, { mat: glass(0.5, 0x5a6a70) })); g.add(cy(0.012, 0.012, 0.01, C.pewter, -0.3 + xx, ty + 0.057, -0.22)); });
      g.add(cy(0.0025, 0.0025, 0.18, 0xd8c8a0, -0.3, ty + 0.017, -0.14, { rz: H, ry: 0.2, ink: false }));
      for (let i = 0; i < 6; i++) g.add(bx(0.21, 0.003, 0.33, i % 2 ? C.paper : C.paperOld, 0.3 + i * 0.003, ty + 0.0015 + i * 0.003, -0.1 + i * 0.002, { ry: (i - 3) * 0.02, t: 0.0006 }));
      g.add(bx(0.45, 0.006, 0.32, 0x8a7a64, -0.75, ty + 0.003, -0.05));
      g.add(lathe([[0, 0], [0.05, 0], [0.06, 0.08], [0.04, 0.16], [0.018, 0.2], [0.02, 0.23]], C.glass, 0.85, ty, -0.2, { mat: glass(0.35), ink: false }));
      g.add(cy(0.03, 0.028, 0.1, C.glass, 0.95, ty + 0.05, -0.15, { mat: glass(0.35), ink: false }));
      return at(g, 0, top + 0.01, 0.1);
    },
  });

  R('jury-bench', {
    name: '배심원 긴 의자(6인용, 등받이)', room: RM.inquest, kind: 'floor', size: [2.4, 0.9, 0.43],
    desc: '원작 2·3장: 배심원들이 질문하고, 샌더슨(스코틀랜드인 식료품상)이 "Death from visitation by the act of God"를 고집한다. 고증 추정: 교구 회관의 6인용 전나무 등받이 긴 의자. 둘을 앞뒤로 놓아 배심원 12~13명을 앉힌다.',
    build: () => {
      const g = grp(), W = 2.4;
      g.add(bx(W, 0.04, 0.36, C.pine, 0, 0.45, 0.03));
      [-1, 0, 1].forEach((a) => { const x = a * (W / 2 - 0.03); g.add(bx(0.04, 0.43, 0.34, C.pineDk, x, 0.215, 0.03)); g.add(bx(0.04, 0.45, 0.05, C.pineDk, x, 0.675, -0.17, { rx: -0.1 })); });
      [0.68, 0.84].forEach((yy) => g.add(bx(W, 0.1, 0.025, C.pine, 0, yy, -0.19 + (yy - 0.68) * -0.1, { rx: -0.1 })));
      g.add(bx(W, 0.05, 0.02, C.pineDk, 0, 0.12, 0.1));
      return g;
    },
  });

  R('testament', {
    name: '선서용 신약 성경(닳은 검은 가죽)', room: RM.inquest, kind: 'hand', size: [0.11, 0.03, 0.17],
    desc: '원작 2·3장: 증인들은 선서하고 증언한다(10장 크롤만 선서를 거부하고 확약). 고증 추정: 법정·심리장 선서용 작은 신약 성경, 모서리가 닳아 갈색 판지가 드러남, 금박 십자.',
    build: () => {
      const t = tex('testament', 110, 170, (x, w, h) => { x.fillStyle = '#1e1a18'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a7240'; x.lineWidth = 2; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#a8904a'; x.fillRect(w / 2 - 3, 50, 6, 50); x.fillRect(w / 2 - 15, 64, 30, 6); say(x, 'NEW TESTAMENT', w / 2, 140, 11, { align: 'center', col: '#a8904a' }); stain(x, w, h, 6, 3, 'rgba(120,100,70,.25)'); });
      const g = book(0.11, 0.03, 0.17, 0x1e1a18, t);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(bx(0.012, 0.031, 0.012, 0x6a5038, a * 0.049, 0.015, b * 0.079, { ink: false })));
      return g;
    },
  });

  function newsTex(k, head, body, sign, sub) {
    return tex(k, 512, 360, (x, w, h) => {
      paperBg(x, w, h, '#e3dcc6', 0.22);
      say(x, 'THE PELL MELL PRESS', w / 2, 52, 44, { style: 'bold', align: 'center' });
      x.fillStyle = '#1d1a16'; x.fillRect(14, 64, w - 28, 3); x.fillRect(14, 70, w - 28, 1);
      say(x, 'LONDON, DECEMBER, 1888.', 20, 86, 12); say(x, 'ONE PENNY.', w - 20, 86, 12, { align: 'right' });
      greyCols(x, 14, 96, 160, 250, 1, 8, 2);
      say(x, head, 340, 118, 20, { style: 'bold', align: 'center' });
      x.font = `13px ${SERIF}`; x.fillStyle = '#1d1a16'; x.textAlign = 'left';
      let y = wrap(x, body, 186, 142, 310, 16);
      if (sub) { x.font = `italic 13px ${SERIF}`; y = wrap(x, sub, 186, y + 22, 310, 16); }
      say(x, sign, 494, y + 30, 13, { style: 'bold', align: 'right' });
      if (k.endsWith('g')) say(x, '46 Glover Street, Bow.', 494, y + 48, 12, { align: 'right', style: 'italic' });
      greyCols(x, 186, y + 60, 316, h - y - 70, 2, 8, 9);
    });
  }
  R('pell-mell-press', {
    name: '『Pell Mell Press』 — "THE BIG BOW MYSTERY SOLVED." 투고', room: RM.inquest, kind: 'hand', size: [0.43, 0.01, 0.3],
    desc: '원작 4장: 같은 표제의 두 투고. ① "One Who Looks Through His Own Spectacles"(필체를 바꾼 그로드먼): 처음 들어간 두 사람(부인과 그로드먼)이 범인일 수 있다 — 정답을 농담처럼 먼저 뿌린 미끼. ② 실명 답장 "George Grodman, 46 Glover Street, Bow": "Whose corns did he tread on?" 두 장을 나란히 놓고 같은 사람인지 비교하는 단서. 고증 추정: 실존 『Pall Mall Gazette』를 흉내 낸 1페니 석간 반 접은 면(43×30 cm), 신문 용지의 누런 회색, 제목 활자와 회색 본문 단. 본문 문장은 원작 4장 그대로 줄여 실음. 옵션: o.letter = spectacles(기본) | grodman.',
    build: (o = {}) => {
      const gl = o.letter === 'grodman';
      const t = gl
        ? newsTex('pmp-g', 'THE BIG BOW MYSTERY SOLVED.', 'Sir--The theory of your correspondent is delightfully ingenious, and it has given me an idea. A young man like the late Mr. Constant could not have had as much practical sagacity as he had goodness. Whose corns did he tread on? The more we know of the last few months of his life the more we shall know of the manner of his death.', 'GEORGE GRODMAN.', '')
        : newsTex('pmp-s', 'THE BIG BOW MYSTERY SOLVED.', 'Sir--The problem seems to be this. The deceased could not have cut his own throat. The deceased could not have had his throat cut for him. As one of the two must have happened, this is obvious nonsense. As this is obvious nonsense I am justified in disbelieving it.', '"ONE WHO LOOKS THROUGH HIS OWN SPECTACLES."', '');
      const g = grp(bx(0.43, 0.004, 0.3, 0xdbd3bd, 0, 0.002, 0, { t: 0.001 }));
      g.add(card(0.43, 0.3, t, 0, 0.0042, 0, { rx: -H }));
      g.add(bx(0.43, 0.003, 0.012, 0xcfc6ae, 0, 0.0055, 0.144, { ink: false }));
      return at(g, 0, 0.01, 0);
    },
  });

  R('house-plan', {
    name: '글러버 가 11번지 평면도(경찰 약도)', room: RM.inquest, kind: 'hand', size: [0.42, 0.003, 0.3],
    desc: '원작 3장 검시관 요약: "the house is one built for the poor, with no communication between the different rooms" — 방끼리 통하지 않고 복도·층계참으로만 드나든다. 1층 앞방(모틀레이크, 창 둘)·뒷방(주인)·부엌, 2층 앞방(침실, 창 둘, 보도까지 18피트)·뒷방(거실). 고증 추정: 경찰이 심리에 낸 손 약도(설계서 1-2의 배치와 같다).',
    build: () => sheetProp('houseplan', 0.42, 0.3, 560, 400, (x, w, h) => {
      paperBg(x, w, h, '#e9e1c8', 0.15);
      say(x, '11 GLOVER STREET, BOW.  Plan (not to scale)', w / 2, 26, 16, { style: 'bold', align: 'center' });
      x.strokeStyle = '#2a2420'; x.lineWidth = 3;
      const plan = (ox, title, rooms) => { say(x, title, ox + 115, 56, 14, { style: 'bold', align: 'center' }); x.strokeRect(ox, 66, 230, 300); rooms.forEach(([a, b, c, d, n]) => { x.lineWidth = 2; x.strokeRect(ox + a, 66 + b, c, d); x.font = `11px ${SERIF}`; x.fillStyle = '#2a2420'; x.textAlign = 'center'; n.split('|').forEach((s, i) => x.fillText(s, ox + a + c / 2, 66 + b + d / 2 + i * 13)); }); x.fillStyle = '#2a2420'; say(x, 'STREET', ox + 115, 386, 12, { align: 'center', style: 'italic' }); };
      plan(20, 'GROUND FLOOR', [[0, 0, 55, 210, 'Passage'], [60, 0, 170, 116, 'Front Room|(Mortlake)'], [60, 120, 170, 34, 'Stairs'], [60, 158, 170, 52, 'Back Room|(Landlady)'], [0, 214, 170, 86, 'Kitchen'], [174, 214, 56, 86, 'Yard']]);
      plan(300, 'FIRST FLOOR', [[0, 0, 230, 116, 'Bedroom|(deceased)'], [0, 120, 176, 34, 'Stair well'], [180, 120, 50, 34, 'Ldg.'], [0, 158, 230, 142, 'Sitting-room']]);
      x.strokeStyle = '#7a2a22'; x.lineWidth = 3; [[300 + 40, 66], [300 + 150, 66]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + 40, b); x.stroke(); });
      say(x, '18 ft. to pavement', 300 + 115, 62 + 0, 10, { align: 'center', col: '#7a2a22' });
      x.fillStyle = '#7a2a22'; x.fillRect(300 + 196, 66 + 112, 26, 6); x.fillRect(300 + 196, 66 + 156, 26, 6);
    }),
  });

  R('surgeon-deposition', {
    name: '구역 외과의 로빈슨 박사의 진술서', room: RM.inquest, kind: 'hand', size: [0.21, 0.003, 0.33],
    desc: '원작 2장: 시신은 아직 따뜻, 경직 시작, 사망 후 2~3시간(그로드먼이 먼저 "death was quite recent"라고 말한 인상 위에서), 두 손은 머리 밑에 깍지, 오른손에 피 없음, 자해 불가, 몸부림 흔적 없음, 방 안에 안개 흔적이 거의 없음. 고증 추정: 1888년 12월 보우는 아직 미들섹스 주(이듬해 4월 런던 주 신설) — 동부 미들섹스 검시관 법정 진술서 양식(풀스캡 판). 상처는 수치만 문서로 적고 그림으로 보여 주지 않는다.',
    build: () => sheetProp('deposition', 0.21, 0.33, 300, 470, (x, w, h) => {
      paperBg(x, w, h, '#ece4cc', 0.14);
      x.strokeStyle = '#b04a4a'; x.beginPath(); x.moveTo(40, 0); x.lineTo(40, h); x.stroke();
      say(x, 'COUNTY OF MIDDLESEX (Eastern Division).', w / 2 + 16, 28, 11, { align: 'center', style: 'bold' });
      say(x, 'DEPOSITION OF WITNESS', w / 2 + 16, 46, 14, { align: 'center', style: 'bold' });
      say(x, 'Inquest touching the death of Arthur Constant.', w / 2 + 16, 62, 10, { align: 'center', style: 'italic' });
      handLines(x, ['Robinson, Divisional Surgeon,', 'sworn, saith:-', 'Body on its back. Still warm.', 'Rigor commencing in jaw, neck', 'and arms. Dead two or three', 'hours; not more, perhaps less.', 'Hands clasped under the head.', 'No blood on the right hand.', 'Wound 5½ in., right to left.', 'Slight cut, left thumb.', 'Could not be self-inflicted.', 'No signs of a struggle.', 'Little trace of fog in the room.'], 48, 92, 26, 15, '#2a2238');
      say(x, 'Taken before me', 60, h - 28, 10, { style: 'italic' }); handLines(x, ['Coroner'], 170, h - 26, 0, 14);
    }),
  });

  R('elton-letter', {
    name: '엘턴 목사가 낭독한 콘스턴트의 편지(쇼펜하우어)', room: RM.inquest, kind: 'hand', size: [0.18, 0.003, 0.23],
    desc: '원작 3장: 죽기 약 10일 전 미들랜드셔 서머턴의 교구 목사 리처드 엘턴에게 보낸 편지 — 쇼펜하우어("agreeable rattle of a pessimist")와 블라바츠키, 노동 지도자들의 질투, 루시는 아직 이탈리아 미술관 순례 중. 자살설의 재료. 고증 추정: 접은 자국 있는 크림색 편지지 두 장, 잉크 손글씨.',
    build: () => sheetProp('eltonletter', 0.18, 0.23, 300, 384, (x, w, h) => {
      paperBg(x, w, h, '#efe7d2', 0.12);
      handLines(x, ['11 Glover Street, Bow.', '', 'My dear Elton,', 'I have been dipping into', 'Schopenhauer - the agreeable', 'rattle of a pessimist.'], 24, 34, 24, 16);
      scrawl(x, 24, 190, w - 48, 5, 22, '#2a2238', 4);
      handLines(x, ['Lucy is still doing the', 'galleries of Italy.', 'Ever yours, Arthur Constant.'], 24, 316, 22, 15);
    }, { fold: true }),
  });

  R('cuttings-board', {
    name: '오답 추리 신문 오려 붙인 게시판', room: RM.inquest, kind: 'wall', size: [1.24, 0.94, 0.04],
    desc: '원작 4장: 9일간 신문을 메운 아마추어 탐정들의 오답 — 원숭이, 사다리와 유리, 옷장, 문 뒤, 자석, 칼 삼키기, 상처 속 칼날, 지팡이칼 촛대, 썩은 이, 마술사. 고증 추정(게임 장치): 교구 회관 열람실 게시판(초록 베이즈에 엇갈린 끈) 위에 오려 붙인 기사 10장. 3번 방 증거로 하나씩 반박한다. 표제는 원작 내용을 줄인 영어.',
    build: () => {
      const g = grp(), W = 1.2, Hh = 0.9, cy0 = 1.5;
      g.add(bx(W + 0.04, Hh + 0.04, 0.025, C.oak, 0, cy0, 0.0125));
      g.add(bx(W - 0.04, Hh - 0.04, 0.004, C.baize, 0, cy0, 0.027, { ink: false }));
      [[-1, 1], [1, -1]].forEach(([a, b]) => { const ang = Math.atan2(Hh - 0.06, W - 0.06); g.add(bx(Math.hypot(W - 0.06, Hh - 0.06), 0.012, 0.002, 0x8a2a2a, 0, cy0, 0.03, { rz: a * b * ang, ink: false })); });
      const heads = ['THE MONKEY AND THE RAZOR', 'A LADDER AND A PANE OF GLASS', 'HIDDEN IN THE WARDROBE', 'BEHIND THE DOOR', 'A POWERFUL MAGNET', 'THE SWORD-SWALLOWER', 'THE BLADE IN THE WOUND', 'A SWORD-STICK CANDLESTICK', 'THE HOLLOW TOOTH', 'ONLY A CONJURER COULD'];
      const r = rng(41);
      heads.forEach((hd, i) => {
        const t = tex('cut' + i, 160, 120, (x, w, h) => { paperBg(x, w, h, '#ddd5bd', 0.15); x.font = `bold 13px ${SERIF}`; x.fillStyle = '#1d1a16'; x.textAlign = 'center'; wrap(x, hd, w / 2, 22, w - 16, 15); greyCols(x, 8, 58, w - 16, 56, 2, 7, i + 2); });
        const cx = -W / 2 + 0.16 + (i % 5) * 0.22, cyy = cy0 + 0.22 - Math.floor(i / 5) * 0.42 + (r() - 0.5) * 0.04;
        g.add(card(0.19, 0.145, t, cx, cyy, 0.031 + i * 0.0003, { rz: (r() - 0.5) * 0.12 }));
        g.add(bl(0.007, i % 2 ? 0xc0392b : C.brass, cx, cyy + 0.06, 0.034, { ink: false }));
      });
      return g;
    },
  });

  // =====================================================================
  // 7. 46번지 그로드먼의 서재(1층 앞방)
  // =====================================================================
  R('grodman-armchair', {
    name: '그로드먼의 가죽 안락의자', room: RM.grod, kind: 'floor', size: [0.92, 1.01, 0.8],
    desc: '원작 5장: 덴질에게 서사시를 쓰게 하며 "Grodman leaned back in his armchair and laughed". 고증 추정: 단추 박은 짙은 초록 가죽의 깊은 서재 안락의자(둥글게 만 팔걸이, 바퀴 달린 돌린 앞다리). 12번 방(내무장관 서재)에도 같은 꼴을 쓴다. 옵션: o.col(가죽 색).',
    build: (o = {}) => {
      const g = grp(), col = o.col || C.leatherGreen, W = 0.66, D = 0.7, sy = 0.44;
      g.add(bx(W + 0.12, 0.26, D, col, 0, sy - 0.17, 0.04, { t: 0.004 }));
      g.add(bx(W - 0.02, 0.1, D - 0.1, col, 0, sy + 0.0, 0.08, { t: 0.004 }));
      [-1, 1].forEach((s) => { g.add(bx(0.12, 0.3, D, col, s * (W / 2 + 0.06), sy + 0.0, 0.04, { t: 0.004 })); g.add(cy(0.07, 0.07, D, col, s * (W / 2 + 0.06), sy + 0.15, 0.04, { rx: H, seg: 14 })); });
      g.add(bx(W + 0.12, 0.55, 0.16, col, 0, sy + 0.24, -D / 2 + 0.06, { rx: -0.12, t: 0.004 }));
      g.add(cy(0.07, 0.07, W + 0.12, col, 0, sy + 0.5, -D / 2 + 0.02, { rz: H, seg: 14 }));
      for (let i = 0; i < 8; i++) g.add(bl(0.008, 0x1a2418, -0.24 + (i % 4) * 0.16, sy + 0.14 + Math.floor(i / 4) * 0.18, -D / 2 + 0.15 - Math.floor(i / 4) * 0.022, { ink: false }));
      [-1, 1].forEach((s) => { g.add(turned(0.16, 0.03, C.mahog, s * (W / 2 + 0.03), D / 2 + 0.02, 0.03)); g.add(cy(0.02, 0.02, 0.03, C.brass, s * (W / 2 + 0.03), 0.015, D / 2 + 0.02, { rz: H })); g.add(bx(0.05, 0.16, 0.05, C.mahog, s * (W / 2 + 0.03), 0.11, -D / 2 + 0.08)); });
      return at(g, 0, sy + 0.06, 0.1);
    },
  });

  R('grodman-desk', {
    name: '그로드먼의 양수 서랍 책상', room: RM.grod, kind: 'floor', size: [1.35, 0.82, 0.75],
    desc: '원작 5·11장: 그로드먼은 이 책상에서 덴질의 대필 원고를 받고, 구명 운동 때는 "up to his ears in letters and telegrams". 고증 추정: 마호가니 양수 서랍(pedestal) 책상, 초록 가죽 상판, 놋쇠 손잡이, 위에 놋쇠 잉크 받침·편지 더미·돋보기.',
    build: () => {
      const g = grp(), W = 1.35, D = 0.75, top = 0.76;
      const lt = tex('deskleather', 256, 128, (x, w, h) => { x.fillStyle = '#2f4a32'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8963f'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12); stain(x, w, h, 6, 5, 'rgba(20,30,20,.25)'); });
      g.add(topBox(W, 0.035, D, C.mahog, lt, 0, top - 0.0175, 0));
      [-1, 1].forEach((s) => {
        const px = s * (W / 2 - 0.22);
        g.add(bx(0.42, top - 0.085, D - 0.04, C.mahog, px, (top - 0.085) / 2 + 0.05, 0));
        g.add(bx(0.44, 0.05, D - 0.02, C.mahogDk, px, 0.025, 0));
        [0.18, 0.4, 0.6].forEach((yy, i) => { g.add(bx(0.38, i ? 0.19 : 0.24, 0.012, C.mahogDk, px, yy - (i ? 0 : 0.02), D / 2 - 0.014)); g.add(torus(0.022, 0.003, C.brass, px, yy, D / 2 - 0.003, { arc: PI, rz: PI, seg: 12 })); });
      });
      g.add(bx(W - 0.88, 0.1, 0.012, C.mahogDk, 0, top - 0.085, D / 2 - 0.02));
      const ty = top;
      g.add(bx(0.3, 0.012, 0.16, C.brass, -0.3, ty + 0.006, -0.2));
      [-0.07, 0.07].forEach((xx) => g.add(cy(0.025, 0.028, 0.045, C.glass, -0.3 + xx, ty + 0.035, -0.22, { mat: glass(0.5, 0x5a6a70) })));
      for (let i = 0; i < 8; i++) g.add(bx(0.14, 0.003, 0.09, [0xe6dcc2, 0xd8c8a4, 0xc9d0d8, 0xd2b98a][i % 4], 0.35 + (i % 3) * 0.01, ty + 0.0015 + i * 0.003, -0.15 + (i % 2) * 0.02, { ry: (i - 4) * 0.05, t: 0.0006 }));
      g.add(torus(0.04, 0.004, C.brass, 0.1, ty + 0.004, 0.15, { rx: H, seg: 18 })); g.add(cy(0.006, 0.006, 0.1, C.ebony, 0.18, ty + 0.006, 0.18, { rz: H, ry: -0.5 }));
      g.add(new THREE.Mesh(new THREE.CircleGeometry(0.038, 18), glass(0.3)).rotateX(-H).translateZ(ty + 0.0045).translateX(0.1).translateY(-0.15));
      return at(g, 0, top + 0.01, 0.1);
    },
  });

  R('logic-bookcase', {
    name: '유리문 책장(논리학·증거법 책)', room: RM.grod, kind: 'floor', size: [1.13, 2.15, 0.45],
    desc: '원작 6장: 그로드먼은 "논리와 증거에 관한 책"만 읽고 문학은 무시한다. 12장 자백의 서론: 베이컨과 밀의 귀납 논리, 증거학은 "the science of sciences". 고증 추정: 마호가니 아래장 위 유리문 책장. 책등: Bacon, Mill\'s Logic, Whately, Taylor on Evidence, Best on Evidence, 그리고 자기 책 『Criminals I Have Caught』 여러 판. 12번 방에도 같은 꼴을 쓴다. 옵션: o.open(유리문 열림).',
    build: (o = {}) => {
      const g = grp(), W = 1.1, D = 0.42, bh = 0.85;
      g.add(bx(W, bh, D, C.mahog, 0, bh / 2, 0));
      [-1, 1].forEach((s) => { g.add(bx(W / 2 - 0.04, bh - 0.16, 0.012, C.mahogDk, s * W / 4, bh / 2, D / 2 + 0.006)); g.add(bx(0.012, 0.04, 0.006, C.brass, s * 0.04, bh / 2 + 0.05, D / 2 + 0.014)); });
      g.add(bx(W + 0.03, 0.03, D + 0.02, C.mahogDk, 0, bh + 0.015, 0));
      const uw = W - 0.04, ud = 0.3, uh = 1.2, y0 = bh + 0.03, uz = -D / 2 + ud / 2 + 0.01;
      [-1, 1].forEach((s) => g.add(bx(0.025, uh, ud, C.mahog, s * (uw / 2 - 0.0125), y0 + uh / 2, uz)));
      g.add(bx(uw, uh, 0.012, C.mahogDk, 0, y0 + uh / 2, -D / 2 + 0.016));
      g.add(bx(W + 0.03, 0.07, ud + 0.06, C.mahogDk, 0, y0 + uh + 0.035, uz + 0.02));
      [0.02, 0.41, 0.8].forEach((yy, i) => {
        g.add(bx(uw - 0.05, 0.02, ud - 0.02, C.mahog, 0, y0 + yy, uz));
        const titles = i === 0 ? ['BACON', 0, 'MILL\'S LOGIC', 0, 'WHATELY', 0, 'TAYLOR ON EVIDENCE', 0, 'BEST ON EVIDENCE', 0, 0] : i === 1 ? [0, 'CRIMINALS I HAVE CAUGHT', 'CRIMINALS I HAVE CAUGHT', 'CRIMINALS I HAVE CAUGHT', 0, 0, 'STATE TRIALS', 0, 0, 'NEWGATE CALENDAR'] : [0, 0, 'ARCHBOLD', 0, 0, 'STEPHEN', 0, 0];
        bookRow(g, -uw / 2 + 0.04, uw / 2 - 0.04, y0 + yy + 0.01, uz + 0.02, 0.2, 11 + i, titles, i === 1 ? [0x6a2420, 0x6a2420, 0x6a2420, 0x6a2420, 0x2f3f4a, 0x4a3a2a, 0x3a4a32] : null);
      });
      [-1, 1].forEach((s) => {
        const L = grp(); L.position.set(s * (uw / 2 - 0.025), y0, ud / 2 + uz + 0.01);
        const dw = uw / 2 - 0.025, cx = -s * dw / 2;
        L.add(bx(dw, 0.05, 0.022, C.mahog, cx, 0.025, 0)); L.add(bx(dw, 0.05, 0.022, C.mahog, cx, uh - 0.025, 0));
        L.add(bx(0.05, uh, 0.022, C.mahog, -s * 0.025, uh / 2, 0)); L.add(bx(0.05, uh, 0.022, C.mahog, -s * (dw - 0.025), uh / 2, 0));
        L.add(new THREE.Mesh(new THREE.BoxGeometry(dw - 0.1, uh - 0.1, 0.004), glass(0.18)).translateX(cx).translateY(uh / 2));
        if (o.open) L.rotation.y = s * 1.4;
        g.add(L);
      });
      return g;
    },
  });

  R('gas-stove', {
    name: '그로드먼의 가스 조리 스토브', room: RM.grod, kind: 'floor', size: [0.66, 1.1, 0.51],
    desc: '원작 1장: 그로드먼은 "a self-sufficing person, who preferred a gas stove to a domestic" — 체면 때문에 오전 10시~오후 10시만 가정부 제인을 들인다(밤 10시~오전 10시엔 집에 그 혼자). 고증 추정: 1880년대 영국 무쇠 가스 조리 스토브 — 다리 위 오븐 상자, 구멍 뚫린 오븐 문, 위판의 고리 버너 둘과 냄비 받침, 옆 놋쇠 가스 꼭지. 서재 뒤 부엌 쪽에 둔다. 옵션: o.lit(파란 불꽃).',
    build: (o = {}) => {
      const g = grp(), W = 0.6, D = 0.45, ly = 0.2, bh = 0.65;
      legs4(g, W, D, ly, 0.04, C.iron, 0.01);
      g.add(bx(W, bh, D, C.blacklead, 0, ly + bh / 2, 0));
      const vt = tex('ovendoor', 128, 128, (x, w, h) => { x.fillStyle = '#2a2b2d'; x.fillRect(0, 0, w, h); x.strokeStyle = '#4a4b4e'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#0c0c0e'; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) x.fillRect(30 + i * 15, 20 + j * 10, 8, 5); say(x, 'GAS COOKING STOVE', w / 2, 100, 10, { align: 'center', col: '#8a8a8e', style: 'bold' }); });
      g.add(frontBox(W - 0.08, bh - 0.12, 0.02, C.iron, vt, 0, ly + bh / 2 - 0.02, D / 2 + 0.01));
      g.add(cy(0.01, 0.01, 0.2, C.steelLt, 0, ly + bh - 0.12, D / 2 + 0.04, { rz: H, seg: 8 }));
      [-1, 1].forEach((s) => g.add(bx(0.015, 0.015, 0.03, C.steelLt, s * 0.1, ly + bh - 0.12, D / 2 + 0.025)));
      g.add(bx(W + 0.02, 0.025, D + 0.02, C.iron, 0, ly + bh + 0.0125, 0));
      [-1, 1].forEach((s) => {
        g.add(torus(0.07, 0.008, C.ironLt, s * 0.15, ly + bh + 0.035, 0, { rx: H, seg: 20 }));
        [0, 1].forEach((k) => g.add(bx(0.18, 0.012, 0.012, C.iron, s * 0.15, ly + bh + 0.05, 0, { ry: k * H + PI / 4 })));
        if (o.lit) g.add(new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.006, 6, 24), basicT(0x5a8aff, 0.8)).rotateX(H).translateX(s * 0.15).translateZ(-(ly + bh + 0.045)));
      });
      g.add(bx(W, 0.18, 0.02, C.blacklead, 0, ly + bh + 0.115, -D / 2 + 0.01));
      g.add(tube([[W / 2 + 0.02, 1.1, -D / 2 + 0.05], [W / 2 + 0.02, ly + bh - 0.05, -D / 2 + 0.05], [W / 2, ly + bh - 0.1, 0]], 0.009, C.lead, { seg: 10 }));
      g.add(cy(0.014, 0.014, 0.04, C.brass, W / 2 + 0.02, ly + bh + 0.05, -D / 2 + 0.05)); g.add(bx(0.05, 0.01, 0.01, C.brass, W / 2 + 0.02, ly + bh + 0.08, -D / 2 + 0.05));
      return g;
    },
  });

  R('criminals-book', {
    name: '『Criminals I Have Caught』 24판', room: RM.grod, kind: 'hand', size: [0.15, 0.032, 0.205],
    desc: '원작 2·5·12장: 그로드먼의 회고록. 이 사건 덕에 23판에서 24판으로, 자백은 25판(은혼식판) 부록으로 실릴 예정. 실제로는 덴질 캔터콧이 대필("범인 요리는 내가 했고 양념은 아무 기자나") — 윔프는 문체로 대필자를 알아봄(6장). 고증 추정: 붉은 천 장정 8절판, 금박 제목, "TWENTY-FOURTH EDITION" 종이 띠.',
    build: () => {
      const t = tex('criminals', 135, 205, (x, w, h) => { x.fillStyle = '#6a2420'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8963f'; x.lineWidth = 2; x.strokeRect(7, 7, w - 14, h - 14); ['CRIMINALS', 'I HAVE', 'CAUGHT'].forEach((s, i) => say(x, s, w / 2, 48 + i * 24, 17, { style: 'bold', align: 'center', col: '#d4b060' })); say(x, 'BY GEORGE GRODMAN', w / 2, 130, 10, { align: 'center', col: '#d4b060' }); });
      const g = book(0.135, 0.032, 0.205, 0x6a2420, t);
      const bt = tex('edband', 140, 40, (x, w, h) => { x.fillStyle = '#e8dcb4'; x.fillRect(0, 0, w, h); say(x, 'TWENTY-FOURTH EDITION', w / 2, 26, 11, { style: 'bold', align: 'center' }); });
      g.add(faceBox(0.137, 0.034, 0.04, 0xe8dcb4, { 2: bt }, 0, 0.016, 0.06, { t: 0.0006 }));
      return g;
    },
  });

  R('denzil-manuscript', {
    name: '덴질 캔터콧의 원고 더미와 "서사시" 석 줄', room: RM.grod, kind: 'hand', size: [0.23, 0.012, 0.35],
    desc: '원작 5장: 그로드먼이 서사시를 써 보라 하자 덴질은 석 줄을 쓰고 멈춘다 — 밀턴 『실낙원』 첫머리를 자기 것인 양("Brought death into the world--"). 그로드먼: "참 병적인 주제를 고르는군." 그 아래 깔린 것은 대필 원고. 고증 추정: 풀스캡 원고지 여러 장, 맨 위 장에 석 줄과 잉크 얼룩, 아래 장은 고친 자국투성이.',
    build: () => {
      const g = grp(), r = rng(15);
      for (let i = 0; i < 7; i++) g.add(bx(0.21, 0.0012, 0.33, i % 2 ? C.paper : C.paperOld, (r() - 0.5) * 0.015, 0.0006 + i * 0.0013, (r() - 0.5) * 0.015, { ry: (r() - 0.5) * 0.08, t: 0.0004 }));
      const t = tex('denzilms', 300, 470, (x, w, h) => {
        paperBg(x, w, h, '#ece4cc', 0.15);
        handLines(x, ['THE EPIC POEM.', '', 'Of Man\'s first disobedience, and the fruit', 'Of that forbidden tree whose mortal taste', 'Brought death into the world--'], 18, 40, 28, 13, '#2a2238');
        inkBlot(x, 220, 190, 9, 4);
        scrawl(x, 18, 250, w - 36, 7, 24, 'rgba(42,34,56,.75)', 8);
        x.strokeStyle = 'rgba(42,34,56,.8)'; x.lineWidth = 2; [262, 310, 358].forEach((y) => { x.beginPath(); x.moveTo(18, y); x.lineTo(w - 40, y - 3); x.stroke(); });
      });
      g.add(card(0.21, 0.33, t, 0, 0.0105, 0, { rx: -H, rz: 0.02 }));
      return at(g, 0, 0.012, 0);
    },
  });

  function coinTex(k, rev) {
    return tex(k, 128, 128, (x, w, h) => {
      x.fillStyle = '#c9a24a'; x.beginPath(); x.arc(64, 64, 64, 0, 7); x.fill();
      x.strokeStyle = '#8a6a2a'; x.lineWidth = 3; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.stroke();
      x.fillStyle = '#9a7a32';
      if (!rev) { x.beginPath(); x.ellipse(66, 66, 24, 32, 0.15, 0, 7); x.fill(); x.fillRect(48, 30, 32, 12); x.fillStyle = '#c9a24a'; x.beginPath(); x.ellipse(76, 60, 8, 12, 0.2, 0, 7); x.fill(); x.fillStyle = '#7a5a22'; x.font = `bold 10px ${SERIF}`; x.textAlign = 'center'; x.fillText('VICTORIA D: G: BRITT: REG: F: D:', 64, 118); }
      else { x.beginPath(); x.ellipse(60, 52, 16, 12, 0, 0, 7); x.fill(); x.fillRect(56, 34, 6, 22); x.beginPath(); x.moveTo(30, 88); x.quadraticCurveTo(64, 70, 98, 90); x.lineTo(90, 96); x.quadraticCurveTo(64, 80, 36, 96); x.fill(); x.fillStyle = '#7a5a22'; x.font = `bold 14px ${SERIF}`; x.textAlign = 'center'; x.fillText('1888', 64, 116); }
    });
  }
  R('sovereigns', {
    name: '소버린 금화 두 닢(제인과 키티에게 간 것)', room: RM.grod, kind: 'hand', size: [0.05, 0.002, 0.024],
    desc: '원작 5·6장: 그로드먼과 윔프가 각각 덴질에게 1소버린씩 주고, 덴질은 문을 열어 준 제인("dear")과 윔프의 하녀(키티)에게 곧바로 넘긴다 → 덴질이 두 여자와 결혼한 중혼자라는 단서(11장). 고증 추정: 1887~1893년 빅토리아 즉위 50주년 초상 소버린(지름 22 mm), 한 닢은 앞(초상), 한 닢은 뒤(성 조지와 용, 1888).',
    build: () => {
      const g = grp();
      [[-0.013, false], [0.013, true]].forEach(([xx, rev], i) => { g.add(cy(0.011, 0.011, 0.0016, C.gold, xx, 0.0008, i ? 0.001 : 0, { seg: 24, t: 0.0004 })); g.add(disc(0.0108, coinTex(rev ? 'sov-r' : 'sov-o', rev), xx, 0.00165, i ? 0.001 : 0, { rx: -H })); });
      return g;
    },
  });

  R('medicine-shelf', {
    name: '그로드먼의 약병 선반', room: RM.grod, kind: 'wall', size: [0.47, 0.54, 0.15],
    desc: '원작 12장: 술포날은 "a new drug ... which I use myself" — 그로드먼 자신이 쓰는 수면제. 원작에 약 선반은 없다. 고증 추정(게임 단서): 마호가니 벽걸이 작은 선반에 약병들 — 파란 골진 독약병, 갈색 병, 그리고 침실에서 사라진 것과 똑같은 라벨 "The Sleeping Draught."의 약병. 옵션: o.gap(그 약병 하나가 빠진 자리와 먼지 고리).',
    build: (o = {}) => {
      const g = grp(), W = 0.45, y0 = 1.4;
      g.add(bx(W, 0.5, 0.012, C.mahog, 0, y0 + 0.25, 0.006));
      [-1, 1].forEach((s) => g.add(bx(0.015, 0.5, 0.14, C.mahog, s * (W / 2 - 0.0075), y0 + 0.25, 0.07)));
      [0.0, 0.25].forEach((yy) => { g.add(bx(W - 0.03, 0.015, 0.13, C.mahog, 0, y0 + yy + 0.0075, 0.07)); g.add(bx(W - 0.03, 0.025, 0.006, C.mahogDk, 0, y0 + yy + 0.05, 0.138)); });
      g.add(bx(W + 0.02, 0.04, 0.15, C.mahogDk, 0, y0 + 0.52, 0.075));
      const lab = tex('phial-label', 128, 64, (x, w, h) => { x.fillStyle = '#efe8d6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a2a'; x.lineWidth = 2; x.strokeRect(3, 3, w - 6, h - 6); handLines(x, ['The Sleeping', 'Draught.'], 12, 28, 22, 18, '#2a2238'); });
      const phial = (xx, yy) => { g.add(lathe([[0, 0], [0.011, 0], [0.012, 0.05], [0.0062, 0.06], [0.0062, 0.07]], C.glass, xx, yy, 0.07, { mat: glass(0.35, 0xc8d4d0), ink: false, seg: 14 })); g.add(cy(0.0058, 0.0052, 0.016, 0xa07a50, xx, yy + 0.074, 0.07, { seg: 8 })); g.add(card(0.018, 0.022, lab, xx, yy + 0.028, 0.0825)); };
      const sy = y0 + 0.015;
      g.add(lathe([[0, 0], [0.025, 0], [0.025, 0.08], [0.012, 0.1], [0.01, 0.115]], 0x2a4a8a, -0.16, sy, 0.07, { mat: T.mat(0x2a4a8a, { transparent: true, opacity: 0.85 }), seg: 8 }));
      g.add(lathe([[0, 0], [0.03, 0], [0.03, 0.1], [0.014, 0.12], [0.012, 0.135]], 0x5a3a1e, -0.08, sy, 0.07, { mat: T.mat(0x5a3a1e, { transparent: true, opacity: 0.85 }) }));
      phial(0.02, sy); if (!o.gap) phial(0.07, sy); else g.add(new THREE.Mesh(new THREE.RingGeometry(0.009, 0.012, 16), basicT(0x7a6a50, 0.6)).rotateX(-H).translateZ(sy + 0.001).translateY(-0.07).translateX(0.07));
      phial(0.12, sy);
      g.add(cy(0.035, 0.035, 0.07, C.china, 0.0, y0 + 0.265 + 0.035, 0.07)); g.add(cy(0.037, 0.037, 0.012, C.china, 0.0, y0 + 0.265 + 0.076, 0.07));
      g.add(lathe([[0, 0], [0.02, 0], [0.02, 0.06], [0.01, 0.08], [0.008, 0.09]], C.glass, 0.12, y0 + 0.265, 0.07, { mat: glass(0.4, 0x9ab0a0) }));
      return g;
    },
  });

  R('razor-case', {
    name: '그로드먼의 면도칼 한 쌍 상자', room: RM.grod, kind: 'hand', size: [0.17, 0.08, 0.1],
    desc: '원작 12장: 흉기는 그로드먼의 면도칼. 1장: 현역 땐 수염이 없었고 최근 구레나룻만 길렀다(턱은 계속 면도). 원작에 상자는 없다. 고증 추정(게임 단서): 빅토리아 시대 신사의 면도칼 "pair case" — 가죽 싼 상자, 붉은 벨벳 안감에 칸 둘, 흑단 손잡이 면도칼. 옵션: o.missing(한 칸이 비어 있음).',
    build: (o = {}) => {
      const g = grp(), W = 0.17, D = 0.065, Hb = 0.022;
      g.add(bx(W, Hb, D, C.leatherDk, 0, Hb / 2, 0.01));
      g.add(bx(W - 0.008, 0.002, D - 0.008, C.velvetRed, 0, Hb + 0.001, 0.01, { ink: false }));
      g.add(bx(0.003, 0.004, D - 0.01, C.velvetRed, 0, Hb + 0.002, 0.01, { ink: false }));
      const lid = grp(bx(W, 0.012, D, C.leatherDk, 0, 0.006, D / 2), bx(W - 0.01, 0.002, D - 0.01, C.velvetRed, 0, 0.0005, D / 2, { ink: false }));
      lid.position.set(0, Hb, 0.01 - D / 2); lid.rotation.x = -1.9; g.add(lid);
      [[-1, true], [1, !o.missing]].forEach(([s, has]) => { if (has) { const r0 = razor(C.ebony, false); r0.scale.set(1.0, 1, 0.9); r0.position.set(0, Hb - 0.004, 0.01 + s * 0.016); g.add(r0); } });
      g.add(bx(0.02, 0.006, 0.004, C.brass, 0, Hb - 0.006, 0.01 + D / 2 + 0.002));
      return g;
    },
  });

  R('nightcap', {
    name: '그로드먼의 나이트캡', room: RM.grod, kind: 'hand', size: [0.32, 0.07, 0.16],
    desc: '원작 1·12장: 부인이 46번지 문을 두드리자 2층 창에서 나이트캡 쓴 그로드먼이 "기다려라" — 7분 뒤 옷은 다 입고 머리만 헝클어진 채 나타난다(그 7분에 면도칼을 챙김). 고증 추정: 흰 면 니트 원뿔 나이트캡, 끝에 술.',
    build: () => {
      const g = grp();
      const c = lathe([[0, 0], [0.07, 0.01], [0.075, 0.04], [0.06, 0.12], [0.035, 0.2], [0.012, 0.26], [0, 0.27]], 0xeeeae0, 0, 0, 0, { seg: 16 });
      c.rotation.z = -H; c.position.set(-0.13, 0.038, 0); c.scale.set(0.5, 1, 1); g.add(c);
      const br = torus(0.07, 0.01, 0xe2dccd, -0.13, 0.038, 0, { ry: H, seg: 18, rs: 6 }); br.scale.set(1, 0.5, 1); g.add(br);
      g.add(bl(0.022, 0xe2dccd, 0.16, 0.025, 0.03));
      return g;
    },
  });

  R('lucy-letter', {
    name: '루시 브렌트에게 보낸 마지막 편지(피렌체 회송 봉투)', room: RM.grod, kind: 'hand', size: [0.29, 0.004, 0.24],
    desc: '원작 4장: "dated Monday, 3 December, the very eve of the murder", 피렌체의 루시에게 갔다가 런던으로 회송, 루시가 그로드먼에게 건넴 → 그로드먼이 신문에 인용해 자살설을 지움. 공개된 구절: 근처에 "fine natures ... especially among the women"(제시 복선), "For keeping one awake I find Theosophy as bad as toothache"(수면제 복선). 고증 추정: 얇은 외국 우편지 두 장과 이탈리아 우표·FIRENZE 소인, 런던 회송 주소를 고쳐 쓴 봉투.',
    build: () => {
      const g = grp();
      const lt = tex('lucyletter', 300, 384, (x, w, h) => { paperBg(x, w, h, '#ece6d8', 0.1); handLines(x, ['11 Glover Street, Bow.', 'Monday, 3 December.', '', 'My dearest Lucy,'], 22, 32, 22, 15); scrawl(x, 22, 136, w - 44, 4, 20, '#2a2238', 6); handLines(x, ['... there are fine natures here,', 'especially among the women ...'], 22, 230, 22, 14); handLines(x, ['... For keeping one awake I find', 'Theosophy as bad as toothache ...'], 22, 290, 22, 14); scrawl(x, 22, 344, w - 120, 1, 20, '#2a2238', 9); });
      const sh = sheetProp('lucyletter-s', 0.17, 0.22, 4, 4, () => {}, {});
      sh.children[1].material = T.mat(0xffffff, { map: lt, side: THREE.DoubleSide });
      sh.position.set(-0.055, 0, 0); g.add(sh);
      const et = tex('lucyenv', 280, 180, (x, w, h) => { paperBg(x, w, h, '#e4dcc4', 0.15); handLines(x, ['Miss Lucy Brent,', 'Poste Restante,', 'Firenze, Italia.'], 40, 70, 26, 18); x.strokeStyle = '#2a2238'; x.lineWidth = 2; x.beginPath(); x.moveTo(36, 96); x.lineTo(200, 86); x.stroke(); handLines(x, ['London'], 150, 150, 0, 18, '#5a2a2a'); x.fillStyle = '#8a3a2a'; x.fillRect(w - 50, 12, 36, 42); x.strokeStyle = '#2a2a2a'; x.beginPath(); x.arc(w - 66, 40, 22, 0, 7); x.stroke(); say(x, 'FIRENZE', w - 66, 44, 9, { align: 'center', col: '#2a2a2a' }); });
      g.add(bx(0.14, 0.0015, 0.09, 0xe4dcc4, 0.075, 0.0028, 0.065, { ry: -0.15, t: 0.0005 }));
      g.add(card(0.14, 0.09, et, 0.075, 0.0037, 0.065, { rx: -H, rz: 0.15 }));
      return at(g, 0, 0.004, 0);
    },
  });

  R('grodman-will', {
    name: '그로드먼의 유언장(자백 당일 작성)', room: RM.grod, kind: 'hand', size: [0.21, 0.004, 0.33],
    desc: '원작 12장: 그로드먼은 내무장관 앞에서 "by a will made this day" 덴질 캔터콧을 문학 유언 집행인으로 정했다고 밝힌다 — 자살을 미리 준비했다는 암시. 문구는 원작에 없다. 고증 추정: 파란 줄 친 풀스캡에 손글씨, 서명과 증인 두 줄, 붉은 봉인 웨이퍼.',
    build: () => {
      const g = sheetProp('gwill', 0.21, 0.33, 300, 470, (x, w, h) => {
        paperBg(x, w, h, '#ece6d2', 0.1);
        x.strokeStyle = 'rgba(80,110,170,.35)'; for (let y = 60; y < h - 20; y += 22) { x.beginPath(); x.moveTo(30, y); x.lineTo(w - 14, y); x.stroke(); }
        x.strokeStyle = 'rgba(170,60,60,.5)'; x.beginPath(); x.moveTo(30, 0); x.lineTo(30, h); x.stroke();
        say(x, 'This is the Last Will and Testament', w / 2 + 10, 40, 15, { style: 'bold italic', align: 'center' });
        handLines(x, ['of me George Grodman of 46 Glover', 'Street, Bow, in the County of Middlesex.', 'I appoint Denzil Cantercot my', 'literary executor, to prepare the', 'Silver Wedding Edition of my', '"Criminals I Have Caught," with the', 'Appendix dictated this day.'], 36, 80, 22, 13);
        scrawl(x, 36, 250, w - 60, 4, 22, '#2a2238', 12);
        handLines(x, ['George Grodman.'], 150, 370, 0, 18);
        say(x, 'Witnesses:', 36, 410, 11, { style: 'italic' }); scrawl(x, 100, 410, 120, 1, 20, '#2a2238', 13); scrawl(x, 100, 440, 120, 1, 20, '#2a2238', 14);
      });
      g.add(cy(0.012, 0.012, 0.002, 0x9a2a22, 0.07, 0.003, 0.13, { seg: 16 }));
      return g;
    },
  });

  // =====================================================================
  // 8. 크롤의 구둣방(마일 엔드 로드)
  // =====================================================================
  R('cobbler-bench', {
    name: '크롤의 구두 수선 작업대(앉는 의자 겸 연장 칸)', room: RM.crowl, kind: 'floor', size: [1.1, 0.56, 0.42],
    desc: '원작 5장: 기름 앞치마를 두른 크롤이 가죽 냄새 가득한 가게에서 일하며 "I am only a plain man, and I want to know." 11장 처형 전야엔 "unable to work". 고증 추정: 영국 구두장이의 낮은 작업 의자(seat) — 한쪽은 가죽 덧댄 앉을 자리, 다른 쪽은 칸 나뉜 연장 쟁반(못·밀랍·송곳·망치·집게), 무릎 위에 올리는 납작한 돌(lapstone), 구두 골에 끼운 반쯤 고친 장화.',
    build: () => {
      const g = grp(), W = 1.1, D = 0.42, sy = 0.4;
      g.add(bx(W, 0.04, D, C.elm, 0, sy - 0.02, 0));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => { const l = bx(0.05, sy - 0.04, 0.05, C.oakDk, a * (W / 2 - 0.06), (sy - 0.04) / 2, b * (D / 2 - 0.05)); l.rotation.z = a * 0.06; g.add(l); }));
      g.add(bx(W - 0.15, 0.03, 0.03, C.oakDk, 0, 0.12, 0));
      g.add(ell(0.2, 0.03, 0.18, C.leather, -0.3, sy + 0.015, 0, { t: 0.002 }));
      const tx = 0.25;
      g.add(bx(0.5, 0.08, D - 0.02, C.oak, tx, sy + 0.04, 0));
      [-0.1, 0.05, 0.2].forEach((dx) => g.add(bx(0.012, 0.07, D - 0.04, C.oakDk, tx + dx, sy + 0.045, 0)));
      g.add(bx(0.48, 0.012, 0.012, C.oakDk, tx, sy + 0.045, 0.0));
      const r = rng(3);
      for (let i = 0; i < 20; i++) g.add(bx(0.004, 0.004, 0.012, C.steel, tx - 0.17 + r() * 0.06, sy + 0.05, (r() - 0.5) * 0.3, { ry: r() * 3, ink: false }));
      g.add(cy(0.025, 0.025, 0.02, 0x3a2a1a, tx - 0.03, sy + 0.05, 0.1));
      g.add(cy(0.006, 0.006, 0.1, C.oak, tx + 0.12, sy + 0.09, -0.08, { rz: 0.3 }));
      g.add(cy(0.0015, 0.001, 0.05, C.steel, tx + 0.135, sy + 0.135, -0.08, { rz: 0.3, ink: false }));
      g.add(cy(0.012, 0.012, 0.25, C.oak, tx + 0.15, sy + 0.1, 0.12, { rz: H }));
      g.add(cy(0.02, 0.018, 0.06, C.iron, tx + 0.03, sy + 0.1, 0.12, { rz: H }));
      g.add(cy(0.12, 0.12, 0.03, C.york, 0.0, 0.015, 0.0, { seg: 16 }));
      g.add(ell(0.12, 0.05, 0.045, C.beech, -0.35, sy + 0.08, 0.06));
      g.add(ell(0.13, 0.045, 0.05, 0x2a1e18, -0.35, sy + 0.1, 0.06));
      return g;
    },
  });

  R('cobbler-tools', {
    name: '구두 골·송곳·구두장이 망치', room: RM.crowl, kind: 'hand', size: [0.45, 0.1, 0.17],
    desc: '원작 2-3절 노트(5장 무대): 크롤 가게의 "stool"과 구두 골(last), 송곳(awl). 고증 추정: 손때 묻은 너도밤나무 구두 골(밑창 쇠판), 나무 손잡이 송곳, 둥근 머리 구두장이 망치, 밀랍 먹인 실 뭉치.',
    build: () => {
      const g = grp();
      g.add(ell(0.13, 0.035, 0.045, C.beech, -0.08, 0.035, -0.03));
      g.add(ell(0.06, 0.04, 0.04, C.beech, -0.17, 0.045, -0.03));
      g.add(bx(0.2, 0.004, 0.06, C.iron, -0.09, 0.002, -0.03, { ry: 0.0 }));
      g.add(cy(0.012, 0.01, 0.08, C.oak, 0.06, 0.012, 0.05, { rz: H, ry: 0.4 }));
      g.add(cy(0.0018, 0.0012, 0.05, C.steel, 0.115, 0.012, 0.025, { rz: H, ry: 0.4, ink: false }));
      g.add(cy(0.01, 0.01, 0.2, C.oak, 0.1, 0.01, -0.05, { rz: H, ry: -0.2 }));
      g.add(cy(0.018, 0.016, 0.045, C.iron, 0.2, 0.018, -0.07, { ry: -0.2 }));
      g.add(cy(0.022, 0.022, 0.02, 0x8a6a3a, 0.14, 0.01, 0.06, { rx: H, seg: 12 }));
      return g;
    },
  });

  R('shop-clock', {
    name: '구둣방의 때 묻은 벽시계(드롭 다이얼)', room: RM.crowl, kind: 'wall', size: [0.43, 0.68, 0.12],
    desc: '원작 5장: 말다툼 중 "the grimy clock on the wall"이 12시를 치고, 밖에서 손풍금이 왈츠를 연주하다 간다. 고증 추정: 영국식 드롭 다이얼 벽시계 — 지름 30 cm 문자판, 마호가니 테, 놋쇠 유리 테, 아래 진자 상자와 작은 창. 높이 1.8~2.2 m에 건다. 옵션: o.h, o.m(기본 12시).',
    build: (o = {}) => {
      const g = grp(), cy0 = 2.0, R0 = 0.2;
      g.add(cy(R0 + 0.015, R0 + 0.015, 0.05, C.mahog, 0, cy0, 0.025, { rx: H, seg: 32 }));
      g.add(bx(0.24, 0.28, 0.1, C.mahog, 0, cy0 - 0.3, 0.05));
      g.add(bx(0.26, 0.04, 0.11, C.mahogDk, 0, cy0 - 0.44, 0.055));
      g.add(disc(R0 - 0.025, dialTex('dial-grimy', true), 0, cy0, 0.052));
      g.add(torus(R0 - 0.02, 0.012, C.brass, 0, cy0, 0.06, { seg: 32 }));
      g.add(new THREE.Mesh(new THREE.CircleGeometry(R0 - 0.022, 24), glass(0.15)).translateY(cy0).translateZ(0.068));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.004), glass(0.3)).translateY(cy0 - 0.3).translateZ(0.102));
      g.add(cy(0.022, 0.022, 0.004, C.brass, 0, cy0 - 0.3, 0.098, { rx: H }));
      clockHands(g, 0, cy0, 0.054, R0 - 0.03, o.h != null ? o.h : 12, o.m != null ? o.m : 0);
      return g;
    },
  });

  R('crowl-bible', {
    name: '크롤의 깨알 성경(모순 구절마다 귀 접음)', room: RM.crowl, kind: 'hand', size: [0.08, 0.03, 0.11],
    desc: '원작 5장: 무신론자 크롤은 작은 성경을 늘 지니고 모순되는 구절에 귀를 접어 둔다. 10장 재판에서는 "Fad"라며 선서를 거부하고 확약한다. 고증 추정: 깨알 활자 휴대용 성경(7×10 cm), 닳은 검은 모로코 가죽, 앞마구리에 귀 접은 쪽이 삐죽삐죽.',
    build: () => {
      const t = tex('crowlbible', 80, 110, (x, w, h) => { x.fillStyle = '#1e1a18'; x.fillRect(0, 0, w, h); say(x, 'HOLY', w / 2, 46, 13, { style: 'bold', align: 'center', col: '#a8904a' }); say(x, 'BIBLE', w / 2, 64, 13, { style: 'bold', align: 'center', col: '#a8904a' }); stain(x, w, h, 5, 7, 'rgba(120,100,70,.3)'); });
      const g = book(0.075, 0.028, 0.105, 0x1e1a18, t, { page: 0xe8dcb8 });
      const r = rng(9);
      for (let i = 0; i < 9; i++) g.add(bx(0.008, 0.0006, 0.008, 0xe8dcb8, 0.04, 0.004 + i * 0.0024, -0.05 + r() * 0.1, { ry: PI / 4, ink: false }));
      return g;
    },
  });

  R('red-handkerchief', {
    name: '크롤의 빨간 손수건', room: RM.crowl, kind: 'hand', size: [0.2, 0.03, 0.18],
    desc: '원작 7·8장: 크롤은 고인을 기리며 "a red pocket-handkerchief"로 세게 코를 풀고, 초상화 제막 때 그것으로 얼굴을 가린다. 고증 추정: 흰 점무늬 찍은 터키 레드 면 손수건, 대충 접혀 구겨짐.',
    build: () => {
      const t = tex('redhanky', 128, 128, (x, w, h) => { x.fillStyle = '#9a2a22'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8d8c0'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(8 + i * 16, 8 + j * 16, 2, 0, 7); x.fill(); } x.strokeStyle = '#e8d8c0'; x.lineWidth = 4; x.strokeRect(6, 6, w - 12, h - 12); });
      return grp(cloth(0.2, 0.18, tmat(t, { side: THREE.DoubleSide }), 0.028, 5, { seg: 10 }));
    },
  });

  R('boot-shelves', {
    name: '고친 장화가 놓인 가게 선반', room: RM.crowl, kind: 'wall', size: [1.4, 1.21, 0.3],
    desc: '고증 추정: 마일 엔드 로드 구둣방 벽의 전나무 선반 3단에 수선을 마친 장화와 구두, 주인 이름표(종이 꼬리표). 1층 가게 공기는 가죽 냄새로 답답하다(5장).',
    build: () => {
      const g = grp(), W = 1.4, D = 0.3, ys = [0.9, 1.35, 1.8];
      [-1, 1].forEach((s) => g.add(bx(0.025, 1.0, D, C.pineDk, s * (W / 2 - 0.0125), 1.32, D / 2)));
      ys.forEach((yy) => g.add(bx(W - 0.05, 0.022, D, C.pine, 0, yy, D / 2)));
      g.add(bx(W, 0.04, 0.03, C.pineDk, 0, 1.84, 0.015));
      const r = rng(12), cols = [0x2a1e18, 0x3a2618, 0x1e1a18, 0x4a3020];
      ys.forEach((yy, row) => {
        for (let p = 0; p < 3; p++) {
          const px = -0.45 + p * 0.45, c = cols[(row + p) % 4];
          [-0.05, 0.05].forEach((dx, k) => { const bxp = px + dx; g.add(ell(0.045, 0.035, 0.13, c, bxp, yy + 0.045, D / 2 + 0.01, { ws: 10, hs: 8 })); if ((row + p + k) % 2 === 0) g.add(cy(0.04, 0.042, 0.2, c, bxp, yy + 0.13, D / 2 - 0.07, { seg: 10 })); });
          const t = tex('ticket' + row + p, 48, 32, (x, w, h) => { x.fillStyle = '#e8dcb8'; x.fillRect(0, 0, w, h); handLines(x, [['Jones', 'Mrs. Levy', 'Burke', 'Moss', 'Harris', 'Cohen', 'Smith', 'Bates', 'Lyons'][row * 3 + p]], 4, 20, 0, 11); });
          g.add(card(0.045, 0.03, t, px, yy + 0.04, D / 2 + 0.15, { rz: (r() - 0.5) * 0.3 }));
        }
      });
      return g;
    },
  });

  R('plots-placard', {
    name: '"PLOTS FOR SALE." 팻말(베스널 그린 담뱃가게)', room: RM.crowl, kind: 'hand', size: [0.42, 0.29, 0.12],
    desc: '원작 6장: 베스널 그린의 더러운 담뱃가게 창에 걸린 팻말 "PLOTS FOR SALE." — 선정·유머·연애·종교·시적 플롯, 완성 원고 판매. 덴질이 이것을 오래 보다가 정보를 팔 생각을 하고 스코틀랜드 야드(윔프)로 간다. 고증 추정: 손글씨 판지 팻말, 뒤에 받침대.',
    build: () => {
      const t = tex('plots', 420, 300, (x, w, h) => {
        paperBg(x, w, h, '#d8c8a0', 0.3);
        say(x, 'PLOTS FOR SALE.', w / 2, 66, 46, { style: 'bold', align: 'center' });
        x.font = `17px ${SERIF}`; x.fillStyle = '#1d1a16'; x.textAlign = 'center';
        ['Sensational Plots, Humorous Plots,', 'Love Plots, Religious Plots,', 'and Poetic Plots.', 'Also Complete MSS., Original Novels,', 'Poems and Tales.'].forEach((s, i) => x.fillText(s, w / 2, 112 + i * 26));
        say(x, 'APPLY WITHIN.', w / 2, 270, 22, { style: 'bold', align: 'center' });
        stain(x, w, h, 12, 4, 'rgba(70,55,30,.2)');
      });
      const g = grp();
      const P = grp(bx(0.42, 0.3, 0.004, 0xd8c8a0, 0, 0.15, 0), card(0.41, 0.29, t, 0, 0.15, 0.0025));
      P.rotation.x = -0.25; P.position.set(0, 0.0, 0.04); g.add(P);
      g.add(bx(0.03, 0.28, 0.004, 0x8a7a5a, 0, 0.135, -0.03, { rx: 0.35 }));
      return g;
    },
  });

  R('club-ticket', {
    name: '초상화 제막식 입장권', room: RM.crowl, kind: 'hand', size: [0.11, 0.0015, 0.065],
    desc: '원작 8장: 모틀레이크가 크롤에게 제막식 표를 보내고, 좌석은 모두 번호가 매겨졌다. 덴질은 표 없이 "Press"라며 들어간다. 문구는 원작에 없다. 고증 추정: 인쇄 판지 입장권 — 1889년 1월 21일(월).',
    build: () => sheetProp('ticket', 0.11, 0.065, 330, 196, (x, w, h) => {
      paperBg(x, w, h, '#e6d8b0', 0.12);
      x.strokeStyle = '#2a2420'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16);
      say(x, 'BOW BREAK O\' DAY CLUB.', w / 2, 40, 20, { style: 'bold', align: 'center' });
      say(x, 'Unveiling of the Portrait of the late', w / 2, 72, 13, { align: 'center', style: 'italic' });
      say(x, 'ARTHUR CONSTANT, B.A.', w / 2, 98, 18, { style: 'bold', align: 'center' });
      say(x, 'Monday, January 21st, 1889.  Admit One.', w / 2, 128, 12, { align: 'center' });
      say(x, 'Seat No. 214', w / 2, 166, 18, { style: 'bold', align: 'center', col: '#7a2a22' });
    }, { c: 0xe6d8b0 }),
  });

  // =====================================================================
  // 9. 모틀레이크의 방(1층 앞방, 1월 밤 — 변장한 윔프의 수색)
  // =====================================================================
  R('leather-sofa', {
    name: '모틀레이크의 가죽 소파', room: RM.mort, kind: 'floor', size: [1.87, 0.88, 0.71],
    desc: '원작 10장: 윔프는 "the key of Mr. Constant\'s bedroom buried deeply in the side of prisoner\'s leather sofa"를 찾고, 같은 소파 밑 『Bradshaw』에서 제시의 편지를 찾는다. 실제로는 모틀레이크가 몇 년 전 2층 앞방을 쓰던 때 잃어버린 열쇠(덤벙대는 성격). 고증 추정: 단추 박은 검은 가죽 카우치, 한쪽 머리 팔걸이가 둥글게 말림, 돌린 짧은 다리와 놋쇠 바퀴, 가죽이 닳아 갈라짐. 옵션: o.key(좌판과 팔걸이 틈에 열쇠 고리가 보임).',
    build: (o = {}) => {
      const g = grp(), W = 1.85, D = 0.68, col = 0x2a2220, sy = 0.44;
      g.add(bx(W, 0.24, D, col, 0, 0.27, 0, { t: 0.004 }));
      g.add(bx(W - 0.25, 0.09, D - 0.08, col, 0.08, sy + 0.0, 0.03, { t: 0.004 }));
      g.add(bx(W - 0.2, 0.36, 0.14, col, 0.05, sy + 0.2, -D / 2 + 0.07, { rx: -0.12, t: 0.004 }));
      g.add(cy(0.07, 0.07, W - 0.2, col, 0.05, sy + 0.37, -D / 2 + 0.04, { rz: H, seg: 14 }));
      for (let i = 0; i < 10; i++) g.add(bl(0.008, 0x0e0c0c, -0.6 + (i % 5) * 0.32, sy + 0.12 + Math.floor(i / 5) * 0.15, -D / 2 + 0.16 - Math.floor(i / 5) * 0.02, { ink: false }));
      g.add(bx(0.18, 0.3, D, col, -W / 2 + 0.09, sy + 0.08, 0, { t: 0.004 }));
      g.add(cy(0.12, 0.12, D, col, -W / 2 + 0.1, sy + 0.24, 0, { rx: H, seg: 16 }));
      g.add(bx(0.1, 0.16, D, col, W / 2 - 0.05, sy + 0.03, 0, { t: 0.004 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { g.add(turned(0.12, 0.03, C.mahog, a * (W / 2 - 0.08), b * (D / 2 - 0.08), 0.03)); g.add(cy(0.022, 0.022, 0.03, C.brass, a * (W / 2 - 0.08), 0.015, b * (D / 2 - 0.08), { rz: H })); });
      const cr = tex('sofacrack', 128, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(140,120,100,.7)'; x.lineWidth = 2; const q = rng(3); for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(q() * w, q() * h); x.lineTo(q() * w, q() * h); x.stroke(); } });
      g.add(decal(0.5, 0.25, cr, 0.3, sy + 0.047, 0.1));
      if (o.key) { const k = makeKey(0.085, 0x5a5a52); k.rotation.set(0.2, 0.3, H * 0.8); k.position.set(-W / 2 + 0.2, sy + 0.05, 0.05); g.add(k); }
      return at(g, 0.1, sy + 0.05, 0.1);
    },
  });

  R('sofa-key', {
    name: '소파 속에서 나온 옛 침실 열쇠', room: RM.mort, kind: 'hand', size: [0.085, 0.006, 0.03],
    desc: '원작 10장: 부인이 "어떻게 구했어요? 내 2층 앞방(first-floor front) 열쇠예요. 분명 문에 꽂아 둔 줄 알았는데." 검찰의 "복제 열쇠" 증거, 실제로는 몇 년 전 분실물(모틀레이크가 새 열쇠를 맞춤). 고증 추정: 침실 열쇠와 같은 꼴이지만 녹슬어 거무튀튀하고 말총·보풀이 엉겨 붙음.',
    build: () => makeKey(0.085, 0x5a5a52, { fluff: 3 }),
  });

  R('bradshaw', {
    name: '『Bradshaw』 철도 시간표 1888년 12월호', room: RM.mort, kind: 'hand', size: [0.15, 0.045, 0.21],
    desc: '원작 10장: 모틀레이크는 "He consulted his \'Bradshaw,\' and resolved to leave by the 5:30 a. m. from Paddington" — 편지를 끼워 둔 채 소파 밑 서류 더미에 묻혀 새 시간표를 사야 했다. 유스턴발 리버풀행 첫 기차 5:15, 둘째 7:15(10장 쟁점). 고증 추정: 월간 『Bradshaw\'s General Railway and Steam Navigation Guide』, 담황색 종이 표지 6펜스. 옵션: o.letter(앞마구리에 편지가 삐죽 나옴), o.open(시간표 면을 펼침).',
    build: (o = {}) => {
      if (o.open) {
        const t = tex('bradopen', 512, 400, (x, w, h) => {
          paperBg(x, w, h, '#e6dcc0', 0.15);
          x.strokeStyle = '#2a2420'; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke();
          const col = (ox, title, rows) => { say(x, title, ox + w / 4, 30, 13, { style: 'bold', align: 'center' }); x.font = `12px ${SERIF}`; x.textAlign = 'left'; rows.forEach(([a, b, c], i) => { x.fillStyle = '#1d1a16'; x.fillText(a, ox + 12, 64 + i * 24); x.textAlign = 'right'; x.fillText(b, ox + w / 2 - 70, 64 + i * 24); x.fillText(c, ox + w / 2 - 14, 64 + i * 24); x.textAlign = 'left'; }); };
          col(0, 'LONDON AND NORTH WESTERN.', [['EUSTON ......dep.', 'mrn 5 15', '7 15'], ['Willesden Junc.', '5 26', '7 26'], ['Rugby', '7 25', '9 32'], ['Crewe', '9 10', '11 5'], ['LIVERPOOL (Lime St.) arr.', '10 45', '12 30']]);
          col(w / 2, 'GREAT WESTERN.', [['PADDINGTON ...dep.', 'mrn 5 30', ''], ['Reading', '6 32', ''], ['Swindon', '7 55', ''], ['Exeter', '11 40', ''], ['DEVONPORT ......arr.', '1 25', '']]);
          greyCols(x, 10, 200, w / 2 - 20, 180, 3, 7, 3); greyCols(x, w / 2 + 10, 200, w / 2 - 20, 180, 3, 7, 6);
        });
        const g = grp(bx(0.27, 0.02, 0.21, C.buff, 0, 0.01, 0, { t: 0.001 }));
        g.add(card(0.265, 0.205, t, 0, 0.0205, 0, { rx: -H }));
        return g;
      }
      const t = tex('bradcover', 135, 210, (x, w, h) => { x.fillStyle = '#d8c48a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2420'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12); say(x, 'BRADSHAW\'S', w / 2, 40, 17, { style: 'bold', align: 'center' }); ['GENERAL RAILWAY', 'AND', 'STEAM NAVIGATION', 'GUIDE'].forEach((s, i) => say(x, s, w / 2, 70 + i * 16, 10, { align: 'center', style: 'bold' })); say(x, 'DECEMBER, 1888.', w / 2, 150, 11, { align: 'center' }); say(x, 'PRICE SIXPENCE.', w / 2, 186, 10, { align: 'center', style: 'bold' }); stain(x, w, h, 6, 5, 'rgba(80,60,30,.2)'); });
      const g = book(0.135, 0.045, 0.21, 0xd8c48a, t, { page: 0xe2d8bc });
      if (o.letter) { g.add(bx(0.03, 0.0015, 0.12, 0xece6d8, 0.07, 0.024, 0.01, { t: 0.0005 })); g.add(bx(0.008, 0.001, 0.05, 0x2a2238, 0.08, 0.0251, 0.0, { ink: false })); }
      return g;
    },
  });

  R('jessie-letter', {
    name: '제시 다이먼드의 작별 편지(날짜 없음)', room: RM.mort, kind: 'hand', size: [0.18, 0.004, 0.23],
    desc: '원작 10장: 날짜 없는 편지 "Dear Tom--This is to bid you farewell." … "Yours, till death, Jessie." 제시는 출세한 약혼자의 짐이 되지 않으려고 떠났고, 데본포트의 이모가 2주 뒤에 부쳐 12월 3일 밤 9시 마지막 우편으로 왔다(10장 변호 측). 검찰은 "수치" 고백으로 읽는다. 고증 추정: 값싼 줄 편지지에 연필 아닌 잉크 손글씨, 세 번 접은 자국.',
    build: () => sheetProp('jessieletter', 0.18, 0.23, 320, 410, (x, w, h) => {
      paperBg(x, w, h, '#ede5d0', 0.12);
      x.strokeStyle = 'rgba(120,140,170,.3)'; for (let y = 28; y < h; y += 17) { x.beginPath(); x.moveTo(10, y); x.lineTo(w - 10, y); x.stroke(); }
      x.font = `12px ${HAND}`; x.fillStyle = '#2a2238'; x.textAlign = 'left';
      const txt = 'Dear Tom--This is to bid you farewell. It is the best for us all. I am going a long way, dearest. Do not seek to find me, for it will be useless. Think of me as one swallowed up by the waters, and be assured that it is only to spare you shame and humiliation in the future that I tear myself from you and all the sweetness of life. Darling, there is no other way. I feel you could never marry me now. I have felt it for months. Dear Tom, you will understand what I mean. We must look facts in the face. I hope you will always be friends with Mr. Constant. Good by, dear. God bless you! May you always be happy, and find a worthier wife than I.';
      const y = wrap(x, txt, 14, 26, w - 28, 17);
      x.fillText('Yours, till death,', 150, y + 30); x.font = `16px ${HAND}`; x.fillText('Jessie.', 200, y + 52);
    }, { fold: true }),
  });

  R('devonport-envelope', {
    name: '데본포트 소인 봉투', room: RM.mort, kind: 'hand', size: [0.14, 0.003, 0.09],
    desc: '원작 2·10장: 제시의 편지는 "데본포트 소인" 봉투로 왔다 — 이모가 대신 부친 것. 그래서 모틀레이크는 데본포트행(패딩턴 5:30)을 말했다가, 제시가 미국 오빠에게 갈 거라 보고 리버풀로 바꾼다. 고증 추정: 1881년형 1페니 라일락 우표, "DEVONPORT / DE 3 / 88" 소인, 위를 손가락으로 찢어 연 자국.',
    build: () => {
      const g = sheetProp('devenv', 0.14, 0.09, 280, 180, (x, w, h) => {
        paperBg(x, w, h, '#e2d8bf', 0.15);
        handLines(x, ['Mr. Thomas Mortlake,', '11 Glover Street,', 'Bow,', 'London, E.'], 50, 76, 24, 17);
        x.fillStyle = '#8a6a9a'; x.fillRect(w - 50, 10, 36, 42); x.fillStyle = '#e8dcc8'; x.beginPath(); x.ellipse(w - 32, 30, 9, 12, 0, 0, 7); x.fill();
        x.strokeStyle = '#2a2a2a'; x.lineWidth = 2; x.beginPath(); x.arc(w - 74, 36, 24, 0, 7); x.stroke(); say(x, 'DEVONPORT', w - 74, 30, 8, { align: 'center', col: '#2a2a2a', style: 'bold' }); say(x, 'DE 3', w - 74, 42, 9, { align: 'center', col: '#2a2a2a' }); say(x, '88', w - 74, 53, 8, { align: 'center', col: '#2a2a2a' });
        for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(w - 46, 20 + i * 8); x.lineTo(w - 4, 20 + i * 8); x.stroke(); }
        x.fillStyle = '#b8ae94'; for (let i = 0; i < w; i += 7) x.fillRect(i, 0, 5, 3 + (i % 3));
      }, { c: 0xe2d8bf });
      return g;
    },
  });

  R('two-razors', {
    name: '모틀레이크 방에 굴러다니던 면도칼 둘', room: RM.mort, kind: 'hand', size: [0.25, 0.012, 0.11],
    desc: '원작 10장: 윔프 증언 "There were two razors about." 의심을 키우는 소품(흉기와는 무관). 고증 추정: 값싼 흰 뼈 손잡이 면도칼 둘 — 하나는 펼쳐진 채, 하나는 접힌 채.',
    build: () => {
      const g = grp();
      const a = razor(C.bone, true); a.position.set(0.05, 0, -0.03); g.add(a);
      const b = razor(C.bone, false); b.position.set(-0.02, 0, 0.04); b.rotation.y = 0.35; g.add(b);
      return g;
    },
  });

  R('paper-heap', {
    name: '소파 밑 서류 더미', room: RM.mort, kind: 'floor', size: [0.57, 0.12, 0.41],
    desc: '원작 10장: 편지를 끼운 『Bradshaw』가 소파 밑 서류 더미에 묻혔다(모틀레이크는 덤벙대고 정리를 못 한다). 고증 추정: 노동 운동 소책자, 집회 전단, 신문, 끈으로 묶은 회의록 다발이 뒤섞여 쌓임.',
    build: () => {
      const g = grp(), r = rng(19), cols = [C.newsprint, C.paper, C.paperOld, 0xd8c8a4, 0xc8b890, 0xe0d0b8];
      for (let i = 0; i < 16; i++) { const w = 0.2 + r() * 0.12, d = 0.15 + r() * 0.12, hh = 0.004 + r() * 0.012; g.add(bx(w, hh, d, cols[i % cols.length], -0.15 + r() * 0.3, 0.008 + Math.floor(i / 3) * 0.02 + r() * 0.01, -0.08 + r() * 0.16, { ry: (r() - 0.5) * 0.8, t: 0.0008 })); }
      g.add(bx(0.22, 0.05, 0.16, C.paperOld, 0.15, 0.025, 0.08, { ry: 0.2, t: 0.001 }));
      g.add(bx(0.23, 0.004, 0.006, 0x8a6a3a, 0.15, 0.052, 0.08, { ry: 0.2, ink: false })); g.add(bx(0.006, 0.004, 0.17, 0x8a6a3a, 0.15, 0.052, 0.08, { ry: 0.2, ink: false }));
      return g;
    },
  });

  // =====================================================================
  // 10. 보우 브레이크 오 데이 클럽 홀(1889년 1월 21일 저녁)
  // =====================================================================
  R('platform', {
    name: '연단(좌우 계단, 탁자)', room: RM.club, kind: 'floor', size: [7, 1.9, 2.54],
    desc: '원작 8·9장: 그로드먼과 귀빈은 "the platform"에 앉고 연단은 좌우 계단으로 오른다. 난투 때 크롤 등 6명이 연단을 점거해 모틀레이크의 의자 둘레에 원을 만든다. 고증 추정: 높이 90 cm, 폭 5 m, 깊이 2.5 m 전나무 연단, 앞면은 붉은 천 휘장, 양 끝 앞쪽에 4단 계단, 위에 천 덮은 탁자와 물병.',
    build: () => {
      const g = grp(), W = 5.0, D = 2.5, Hh = 0.9;
      g.add(bx(W, Hh, D, C.pineDk, 0, Hh / 2, 0));
      const dr = tex('platdrape', 512, 96, (x, w, h) => { x.fillStyle = '#6a2a2a'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 24) { x.fillStyle = 'rgba(30,10,10,.35)'; x.fillRect(i, 0, 8, h); } x.fillStyle = '#b08a4a'; x.fillRect(0, 4, w, 5); });
      g.add(card(W, Hh - 0.05, dr, 0, Hh / 2, D / 2 + 0.004));
      g.add(bx(W + 0.04, 0.03, D + 0.04, C.deal, 0, Hh + 0.015, 0));
      [-1, 1].forEach((s) => { for (let i = 0; i < 4; i++) { const sh = (i + 1) * 0.225; g.add(bx(1.0 - i * 0.25, sh, 0.8, C.pine, s * (W / 2 + 0.5 - i * 0.125 - (1 - (1.0 - i * 0.25)) / 2 + (s > 0 ? 0 : 0)), sh / 2, D / 2 - 0.4)); } });
      const ty = Hh + 0.03, top = ty + 0.74;
      g.add(bx(1.8, 0.03, 0.7, C.oak, 0, top - 0.015, -0.2));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(bx(0.05, 0.71, 0.05, C.oakDk, a * 0.85, ty + 0.355, -0.2 + b * 0.3))));
      g.add(bx(1.84, 0.004, 0.74, C.baize, 0, top + 0.002, -0.2, { t: 0.002 }));
      g.add(bx(1.84, 0.3, 0.004, C.baize, 0, top - 0.15, 0.17, { t: 0.002 }));
      g.add(lathe([[0, 0], [0.05, 0], [0.06, 0.08], [0.04, 0.16], [0.018, 0.2], [0.02, 0.23]], C.glass, 0.5, top, -0.3, { mat: glass(0.35), ink: false }));
      return g;
    },
  });

  function portraitTex() {
    return tex('portrait', 256, 336, (x, w, h) => {
      const bg = x.createRadialGradient(w / 2, h * 0.35, 20, w / 2, h * 0.4, h * 0.7); bg.addColorStop(0, '#4a4234'); bg.addColorStop(1, '#1e1a14'); x.fillStyle = bg; x.fillRect(0, 0, w, h);
      x.fillStyle = '#1a1a1e'; x.beginPath(); x.moveTo(30, h); x.quadraticCurveTo(w / 2, h * 0.58, w - 30, h); x.fill();
      x.fillStyle = '#e8e2d4'; x.beginPath(); x.moveTo(w / 2 - 30, h * 0.66); x.lineTo(w / 2, h * 0.76); x.lineTo(w / 2 + 30, h * 0.66); x.closePath(); x.fill();
      x.fillStyle = '#c9a080'; x.beginPath(); x.ellipse(w / 2, h * 0.38, 46, 60, 0, 0, 7); x.fill();
      x.fillStyle = '#5a3a24'; x.beginPath(); x.ellipse(w / 2, h * 0.5, 44, 40, 0, 0, PI); x.fill(); x.beginPath(); x.ellipse(w / 2, h * 0.24, 48, 26, 0, PI, 0); x.fill();
      x.fillStyle = '#3a2a1e'; [[-17, 0], [17, 0]].forEach(([dx]) => { x.beginPath(); x.ellipse(w / 2 + dx, h * 0.36, 7, 4, 0, 0, 7); x.fill(); });
      x.strokeStyle = '#7a5a40'; x.lineWidth = 2; x.beginPath(); x.moveTo(w / 2 - 26, h * 0.32); x.lineTo(w / 2 - 10, h * 0.315); x.moveTo(w / 2 + 10, h * 0.315); x.lineTo(w / 2 + 26, h * 0.32); x.stroke();
      x.fillStyle = 'rgba(255,240,210,.12)'; x.beginPath(); x.ellipse(w / 2 - 16, h * 0.3, 14, 20, 0, 0, 7); x.fill();
      say(x, 'L. B.', w - 30, h - 14, 10, { col: '#8a7a5a', align: 'right', style: 'italic' });
    });
  }
  R('portrait', {
    name: '아서 콘스턴트의 초상화(갈색 홀란드 천)', room: RM.club, kind: 'wall', size: [1.22, 1.52, 0.14],
    desc: '원작 8·9장: 연단 뒤 벽, 그로드먼 머리 위에 갈색 홀란드 천을 씌워 건 초상화. 모틀레이크가 줄을 당겨 천을 걷자 "진지한 얼굴, 슬프고 다정한 눈, 고귀한 이마" — 그 순간 윔프가 체포를 선언한다. 화가는 루시 브렌트(익명 기증). 고증 추정: 캔버스 80×105 cm, 금박 액자, 위 막대에 천을 걸고 오른쪽으로 당김 줄과 술. 옵션: o.unveiled(천이 떨어져 그림이 드러남).',
    build: (o = {}) => {
      const g = grp(), cy0 = 2.55, fw = 1.0, fh = 1.25;
      const fr = shape([[-fw / 2, -fh / 2], [fw / 2, -fh / 2], [fw / 2, fh / 2], [-fw / 2, fh / 2]], [(() => { const p = new THREE.Path(); p.moveTo(-0.4, -0.525); p.lineTo(0.4, -0.525); p.lineTo(0.4, 0.525); p.lineTo(-0.4, 0.525); p.lineTo(-0.4, -0.525); return p; })()]);
      g.add(extrude(fr, 0.06, C.gilt, 0, cy0, 0.04));
      g.add(card(0.8, 1.05, portraitTex(), 0, cy0, 0.03));
      g.add(cy(0.012, 0.012, 1.2, C.brass, 0, cy0 + 0.72, 0.09, { rz: H, seg: 8 }));
      [-1, 1].forEach((s) => g.add(bx(0.02, 0.06, 0.09, C.brass, s * 0.58, cy0 + 0.72, 0.045)));
      if (!o.unveiled) {
        for (let i = 0; i < 8; i++) g.add(bx(0.15, 1.4, 0.012, i % 2 ? C.holland : 0xa88e60, -0.525 + i * 0.15, cy0 + 0.01, 0.1 + (i % 2) * 0.012, { t: 0.002 }));
        g.add(cy(0.003, 0.003, 1.4, 0x8a2a2a, 0.6, cy0 - 0.0, 0.11, { seg: 5, ink: false }));
        g.add(lathe([[0, 0], [0.02, 0.01], [0.025, 0.05], [0.006, 0.07]], 0x8a2a2a, 0.6, cy0 - 0.77, 0.11, { seg: 10 }));
      } else {
        g.add(cy(0.003, 0.003, 0.4, 0x8a2a2a, 0.6, cy0 + 0.5, 0.11, { seg: 5, ink: false }));
      }
      return g;
    },
  });

  R('seat-row', {
    name: '번호 매긴 좌석 한 줄(6석)', room: RM.club, kind: 'floor', size: [2.95, 0.86, 0.44],
    desc: '원작 8장: "The seats were all numbered" — 덴질은 중앙 통로 옆 맨 앞줄 특별석, 윔프는 바로 뒤, 크롤은 뒤쪽 기둥 뒤 구석. 고증 추정: 가로대로 이어 묶은 너도밤나무 홀 의자 6석, 등받이 위에 법랑 번호판. 옵션: o.start(첫 번호, 기본 1).',
    build: (o = {}) => {
      const g = grp(), n = 6, cw = 0.5, sy = 0.44, s0 = o.start || 1;
      for (let i = 0; i < n; i++) {
        const cx = -1.25 + i * cw;
        g.add(bx(0.44, 0.03, 0.4, C.beech, cx, sy - 0.015, 0.02));
        [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => g.add(cy(0.014, 0.014, sy - 0.03, C.beech, cx + a * 0.19, (sy - 0.03) / 2, 0.02 + b * 0.17, { seg: 8 })));
        [-1, 1].forEach((a) => g.add(bx(0.03, 0.42, 0.03, C.beech, cx + a * 0.19, sy + 0.21, -0.19, { rx: -0.08 })));
        g.add(bx(0.42, 0.1, 0.02, C.beech, cx, sy + 0.36, -0.21, { rx: -0.08 }));
        const t = tex('seatno' + (s0 + i), 64, 40, (x, w, h) => { x.fillStyle = '#e8e4d8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1e3a6a'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); say(x, String(s0 + i), w / 2, 30, 24, { style: 'bold', align: 'center', col: '#1e3a6a' }); });
        g.add(card(0.07, 0.044, t, cx, sy + 0.36, -0.195, { rx: -0.08 }));
      }
      g.add(bx(2.95, 0.03, 0.03, C.beech, 0, 0.12, -0.15));
      return g;
    },
  });

  R('gas-meter', {
    name: '홀 가스 계량기와 주 꼭지', room: RM.club, kind: 'floor', size: [0.44, 1.6, 0.34],
    desc: '원작 9장: 난투 중 크롤이 계량기(meter)에서 가스를 잠가 홀 전체가 암흑이 되고, 불이 다시 켜졌을 때 모틀레이크는 사라졌다. 1장: 11번지도 가스비 정액제(계량기). 고증 추정: 1880년대 습식(wet) 가스 계량기 — 주석 입힌 철 상자에 다이얼 셋, 위로 올라가는 들어오는·나가는 관, 들어오는 관의 놋쇠 주 꼭지(손잡이를 관과 나란히 = 열림). 옵션: o.off(손잡이를 90° 돌려 잠금).',
    build: (o = {}) => {
      const g = grp(), W = 0.4, Hh = 0.45, D = 0.3;
      g.add(bx(W + 0.04, 0.3, D + 0.04, C.deal, 0, 0.15, 0));
      g.add(bx(W, Hh, D, C.tin, 0, 0.3 + Hh / 2, 0));
      g.add(cy(0.12, 0.12, D - 0.02, C.tin, 0, 0.3 + Hh, 0, { rx: H, seg: 18 }));
      const dt = tex('meterdial', 192, 96, (x, w, h) => { x.fillStyle = '#e8e4d8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1d1a16'; x.lineWidth = 2; x.strokeRect(2, 2, w - 4, h - 4); [0, 1, 2].forEach((i) => { const cx = 36 + i * 60; x.beginPath(); x.arc(cx, 48, 24, 0, 7); x.stroke(); for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2; x.fillRect(cx + Math.sin(a) * 20 - 1, 48 - Math.cos(a) * 20 - 1, 2, 2); } x.beginPath(); x.moveTo(cx, 48); x.lineTo(cx + Math.sin(i * 2.1) * 18, 48 - Math.cos(i * 2.1) * 18); x.stroke(); }); say(x, 'CUBIC FEET', w / 2, 90, 9, { align: 'center' }); });
      g.add(card(0.24, 0.12, dt, 0, 0.3 + Hh * 0.55, D / 2 + 0.003));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.004), glass(0.2)).translateY(0.3 + Hh * 0.55).translateZ(D / 2 + 0.008));
      [-1, 1].forEach((s) => g.add(cy(0.018, 0.018, 1.6 - 0.3 - Hh - 0.1, C.lead, s * 0.12, (0.3 + Hh + 0.1 + 1.6) / 2, -0.05, { seg: 10 })));
      const vy = 1.15, vx = -0.12;
      g.add(cy(0.03, 0.03, 0.08, C.brass, vx, vy, -0.05, { seg: 12 }));
      const lev = grp(bx(0.012, 0.012, 0.14, C.brass, 0, 0, 0.07)); lev.position.set(vx, vy, -0.05 + 0.03); lev.rotation.x = o.off ? -H : 0; lev.rotation.y = o.off ? 0 : 0; g.add(lev);
      g.add(cy(0.012, 0.012, 0.03, C.brass, vx, vy, -0.02, { rx: H }));
      const lab = tex('meterlab', 96, 32, (x, w, h) => { x.fillStyle = '#c9a24a'; x.fillRect(0, 0, w, h); say(x, 'MAIN', w / 2, 22, 16, { style: 'bold', align: 'center' }); });
      g.add(card(0.06, 0.02, lab, vx, vy + 0.07, -0.0));
      return g;
    },
  });

  R('hall-column', {
    name: '홀 무쇠 기둥', room: RM.club, kind: 'floor', size: [0.36, 3.6, 0.36],
    desc: '원작 8·9장: 크롤의 자리는 뒤쪽 "behind a pillar" 구석. 그가 기둥 뒤에서 벤치 위로 뛰어올라 연설한다. 고증 추정: 위층 바(갤러리)를 받치는 지름 18 cm 무쇠 기둥, 사각 받침과 단순한 도리아식 머리, 갈색 칠.',
    build: () => {
      const g = grp(), col = 0x3a3028;
      g.add(bx(0.36, 0.08, 0.36, col, 0, 0.04, 0));
      g.add(torus(0.12, 0.025, col, 0, 0.1, 0, { rx: H, seg: 20 }));
      g.add(lathe([[0.1, 0], [0.095, 1.5], [0.085, 3.1], [0.085, 3.25]], col, 0, 0.1, 0, { seg: 16 }));
      g.add(lathe([[0.085, 0], [0.13, 0.1], [0.14, 0.13], [0, 0.13]], col, 0, 3.35, 0, { seg: 16 }));
      g.add(bx(0.34, 0.12, 0.34, col, 0, 3.54, 0));
      return g;
    },
  });

  R('club-postcard', {
    name: '원로 정치가의 엽서(한 문장 170단어)', room: RM.club, kind: 'hand', size: [0.122, 0.002, 0.076],
    desc: '원작 8장: 제막을 고인의 친구 모틀레이크에게 양보한다는 엽서 — 한 문장이 170단어 넘게 늘어지는 만연체(서문의 해명된 농담). 원작은 실존 정치가(글래드스턴)지만 게임에서는 실명·초상을 쓰지 않는다(정독 노트 10-4). 고증 추정: 1880년대 영국 우정청 담황색 반 페니 관제 엽서. 앞면 주소, 뒷면은 가장자리까지 빽빽한 작은 글씨. 옵션: o.back(글씨 면).',
    build: (o = {}) => sheetProp(o.back ? 'pcard-b' : 'pcard-a', 0.122, 0.076, 366, 228, (x, w, h) => {
      paperBg(x, w, h, '#e2cfa0', 0.12);
      if (o.back) { x.font = `9px ${HAND}`; x.fillStyle = '#2a2238'; x.textAlign = 'left'; for (let i = 0; i < 22; i++) scrawl(x, 6, 12 + i * 10, w - 12, 1, 9, '#2a2238', 30 + i); return; }
      say(x, 'POST CARD', w / 2, 34, 22, { style: 'bold', align: 'center', col: '#5a3a22' });
      say(x, 'THE ADDRESS ONLY TO BE WRITTEN ON THIS SIDE.', w / 2, 52, 9, { align: 'center', col: '#5a3a22' });
      x.fillStyle = '#8a4a2a'; x.fillRect(w - 62, 10, 50, 58); x.fillStyle = '#e2cfa0'; x.beginPath(); x.ellipse(w - 37, 38, 14, 18, 0, 0, 7); x.fill(); say(x, 'HALFPENNY', w - 37, 64, 7, { align: 'center', col: '#e2cfa0' });
      handLines(x, ['The Secretary,', 'Bow Break o\' Day Club,', 'Bow, E.'], 60, 110, 30, 22);
    }, { c: 0xe2cfa0 }),
  });

  // =====================================================================
  // 11. 중앙형사법원(올드 베일리) 법정 — 2월 중순, 3일 재판
  // =====================================================================
  function panelTex(k, col = '#5a3a24') {
    return tex(k, 256, 128, (x, w, h) => { x.fillStyle = col; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(20,10,5,.5)'; x.lineWidth = 4; for (let i = 0; i < 4; i++) x.strokeRect(10 + i * 62, 14, 50, h - 28); x.strokeStyle = 'rgba(255,220,180,.12)'; x.lineWidth = 2; for (let i = 0; i < 4; i++) x.strokeRect(14 + i * 62, 18, 42, h - 36); });
  }
  R('dock', {
    name: '피고석(dock)', room: RM.court, kind: 'floor', size: [2.45, 1.64, 1.83],
    desc: '원작 10장: 모틀레이크는 3일 재판 동안 피고석에 선다. 법정 이름은 원작에 없다. 고증 추정: 런던 살인 재판은 중앙형사법원(올드 베일리, 1907년 이전 옛 건물) — 바닥보다 30 cm 높은 넓은 피고석, 판자 벽 1.1 m, 앞 난간 위 쇠 가시, 뒤쪽에 아래 감방으로 내려가는 계단 구멍.',
    build: () => {
      const g = grp(), W = 2.4, D = 1.8, fh = 0.3, wh = 1.1, pt = panelTex('panel-oak');
      g.add(bx(W, fh, D, C.oakDk, 0, fh / 2, 0));
      g.add(frontBox(W, wh, 0.05, C.oak, pt, 0, fh + wh / 2, D / 2 - 0.025));
      [-1, 1].forEach((s) => g.add(frontBox(0.05, wh, D - 0.05, C.oak, null, s * (W / 2 - 0.025), fh + wh / 2, -0.025)));
      g.add(bx(W + 0.04, 0.05, 0.1, C.oakDk, 0, fh + wh + 0.025, D / 2 - 0.025));
      [-1, 1].forEach((s) => g.add(bx(0.1, 0.05, D, C.oakDk, s * (W / 2 - 0.025), fh + wh + 0.025, 0)));
      g.add(cy(0.008, 0.008, W, C.iron, 0, fh + wh + 0.12, D / 2 - 0.025, { rz: H, seg: 6 }));
      for (let i = 0; i < 16; i++) { const xx = -W / 2 + 0.08 + i * (W - 0.16) / 15; g.add(cy(0.005, 0.005, 0.14, C.iron, xx, fh + wh + 0.12, D / 2 - 0.025, { seg: 5 })); g.add(cy(0, 0.012, 0.05, C.iron, xx, fh + wh + 0.215, D / 2 - 0.025, { seg: 4 })); }
      g.add(bx(0.9, 0.012, 0.7, 0x0c0c0c, 0.6, fh + 0.001, -0.4, { ink: false }));
      g.add(bx(1.2, 0.04, 0.3, C.oak, -0.4, fh + 0.42, -D / 2 + 0.2));
      return g;
    },
  });

  R('witness-box', {
    name: '증인석', room: RM.court, kind: 'floor', size: [1.05, 1.46, 1.54],
    desc: '원작 10장: 부인, 그로드먼, 윔프, 경위·경사, 로빈슨 박사, 은행원, 마부 2,138이 차례로 선다. 그로드먼만 "열쇠는 꽂혀 있었고 빗장 받이쇠는 부서지지 않았다"고 단언한다. 고증 추정: 바닥보다 35 cm 높은 판자 상자, 앞 난간에 비스듬한 성경 받침, 뒤에 계단 2단.',
    build: () => {
      const g = grp(), W = 1.0, D = 1.0, fh = 0.35, wh = 1.05, pt = panelTex('panel-oak');
      g.add(bx(W, fh, D, C.oakDk, 0, fh / 2, 0));
      g.add(frontBox(W, wh, 0.04, C.oak, pt, 0, fh + wh / 2, D / 2 - 0.02));
      [-1, 1].forEach((s) => g.add(bx(0.04, wh, D - 0.04, C.oak, s * (W / 2 - 0.02), fh + wh / 2, -0.02)));
      g.add(bx(W + 0.05, 0.04, 0.22, C.oakDk, 0, fh + wh + 0.02, D / 2 - 0.07, { rx: 0.15 }));
      [0.25, 0.125].forEach((hh, i) => g.add(bx(0.8, hh, 0.25, C.oakDk, 0, hh / 2, -D / 2 - 0.125 - i * 0.25 + 0.0)));
      return g;
    },
  });

  R('judge-bench', {
    name: '판사석(높은 단과 등받이 높은 의자)', room: RM.court, kind: 'floor', size: [3.06, 2.62, 1.63],
    desc: '원작 10장: 크로지 판사가 "공정함"으로 배심원을 혼란시킨 요약 끝에 유죄, 검은 모자를 쓴다. 고증 추정: 90 cm 단 위 판사석, 앞면 판자벽, 비스듬한 책 받침과 잉크 받침, 붉은 가죽의 등받이 높은 의자.',
    build: () => {
      const g = grp(), W = 3.0, D = 1.6, dh = 0.9, pt = panelTex('panel-oak');
      g.add(bx(W, dh, D, C.oakDk, 0, dh / 2, 0));
      g.add(frontBox(W, 0.85, 0.06, C.oak, pt, 0, dh + 0.425, D / 2 - 0.03));
      g.add(bx(W + 0.06, 0.05, 0.4, C.oakDk, 0, dh + 0.875, D / 2 - 0.17, { rx: 0.1 }));
      g.add(bx(0.4, 0.015, 0.25, C.leatherRed, 0, dh + 0.905, D / 2 - 0.2, { rx: 0.1 }));
      g.add(bx(0.2, 0.02, 0.12, C.steelLt, -0.6, dh + 0.91, D / 2 - 0.25));
      const cz = -0.2, sy = dh + 0.48;
      g.add(bx(0.7, 0.12, 0.6, C.leatherRed, 0, sy, cz, { t: 0.004 }));
      g.add(bx(0.74, 1.15, 0.12, C.leatherRed, 0, sy + 0.6, cz - 0.3, { t: 0.004 }));
      g.add(bx(0.8, 0.08, 0.16, C.oakDk, 0, sy + 1.2, cz - 0.3));
      [-1, 1].forEach((s) => { g.add(bx(0.08, 0.3, 0.6, C.oakDk, s * 0.38, sy + 0.15, cz)); g.add(bx(0.06, sy - dh - 0.06, 0.06, C.oakDk, s * 0.32, (sy + dh) / 2 - 0.03, cz + 0.25)); });
      return g;
    },
  });

  R('jury-box', {
    name: '배심석(2단 12석)', room: RM.court, kind: 'floor', size: [3.44, 1.43, 1.73],
    desc: '원작 10장: 배심원은 밤이 되어서야 "Guilty." 평결을 낸다. 11장: 여론("The Greater Jury")이 다시 재판한다. 고증 추정: 판자벽으로 둘러싼 2단 배심석, 앞단 바닥 +20 cm, 뒷단 +55 cm, 각 단 6석 긴 의자.',
    build: () => {
      const g = grp(), W = 3.4, D = 1.7, pt = panelTex('panel-oak2', '#6a4a2c');
      g.add(bx(W, 0.2, D, C.oakDk, 0, 0.1, 0));
      g.add(bx(W, 0.35, D / 2, C.oakDk, 0, 0.2 + 0.175, -D / 4));
      g.add(frontBox(W, 0.95, 0.05, C.oak, pt, 0, 0.2 + 0.475, D / 2 - 0.025));
      [-1, 1].forEach((s) => g.add(bx(0.05, 1.3, D, C.oak, s * (W / 2 - 0.025), 0.2 + 0.65 - 0.1, 0)));
      g.add(bx(W + 0.04, 0.05, 0.12, C.oakDk, 0, 0.2 + 0.975, D / 2 - 0.03));
      [[0.2, D / 4 - 0.05], [0.55, -D / 4 - 0.05]].forEach(([fy, zz]) => {
        g.add(bx(W - 0.12, 0.04, 0.38, C.oak, 0, fy + 0.44, zz));
        g.add(bx(W - 0.12, 0.44, 0.04, C.oakDk, 0, fy + 0.22, zz + 0.17));
        g.add(bx(W - 0.12, 0.4, 0.03, C.oak, 0, fy + 0.68, zz - 0.2, { rx: -0.08 }));
      });
      return g;
    },
  });

  R('counsel-table', {
    name: '변호인·검사 탁자(서류 다발)', room: RM.court, kind: 'floor', size: [2.4, 0.91, 0.9],
    desc: '원작 10장: 찰스 브라운-할런드 경(Q.C., 비단 법복)과 로버트 스피곳(Q.C.)이 맞선다. 고증 추정: 가발 쓴 법정 변호사들의 긴 마호가니 탁자, 분홍 끈으로 묶은 서류(brief), 판례집, 흑칠 가발 깡통, 잉크 받침.',
    build: () => {
      const g = grp(), W = 2.4, D = 0.9, top = 0.76;
      g.add(bx(W, 0.04, D, C.mahog, 0, top - 0.02, 0));
      [-1, 0, 1].forEach((a) => [-1, 1].forEach((b) => g.add(turned(top - 0.04, 0.03, C.mahog, a * (W / 2 - 0.08), b * (D / 2 - 0.08)))));
      const r = rng(23);
      for (let i = 0; i < 5; i++) { const xx = -0.9 + i * 0.4 + (r() - 0.5) * 0.1; g.add(bx(0.22, 0.03 + r() * 0.03, 0.33, C.paper, xx, top + 0.02, -0.1 + (r() - 0.5) * 0.1, { ry: (r() - 0.5) * 0.3, t: 0.001 })); g.add(bx(0.23, 0.004, 0.012, 0xd88a8a, xx, top + 0.045, -0.1, { ry: 0, ink: false })); }
      [0x6a2420, 0x2f3a4a, 0x6a2420].forEach((c, i) => g.add(bx(0.17, 0.05, 0.26, c, 0.9, top + 0.025 + i * 0.05, 0.15, { ry: i * 0.1 })));
      g.add(cy(0.11, 0.11, 0.1, C.japan, -0.5, top + 0.05, 0.25, { seg: 16 }));
      g.add(cy(0.025, 0.028, 0.045, C.glass, 0.2, top + 0.022, 0.25, { mat: glass(0.5, 0x5a6a70) }));
      return g;
    },
  });

  R('black-cap', {
    name: '검은 모자(사형 선고용 검은 비단)', room: RM.court, kind: 'hand', size: [0.24, 0.01, 0.24],
    desc: '원작 10장: 평결 "Guilty." 뒤 판사가 검은 모자를 쓴다(사형 선고). 고증 추정: 영국 판사가 가발 위에 얹는 23 cm 정사각 검은 비단 천. 처형 장면은 넣지 않는다.',
    build: () => grp(cloth(0.23, 0.23, T.mat(C.silk, { side: THREE.DoubleSide }), 0.008, 11, { seg: 10 })),
  });

  R('lock-exhibit', {
    name: '증거물 판 — 침실 문 자물쇠·열쇠·빗장·받이쇠', room: RM.court, kind: 'hand', size: [0.6, 0.05, 0.4],
    desc: '원작 10장: 문은 이미 수리돼 물증이 법정에 나오지 않았다("수리가 끝나 물증은 없음"). 게임 장치(고증 추정): 떼어 낸 장부 자물쇠·열쇠·수직 빗장·받이쇠를 베이즈 판에 놓고 두 상태를 비교한다. 옵션: o.theory = witness(기본: 증언대로 — 열쇠는 자물쇠에 꽂힘, 받이쇠에 쪼개진 나무와 휜 나사가 붙음) | wimp(윔프 이론 — 열쇠는 따로 "바닥", 받이쇠는 깨끗이 빠져 나사도 곧음).',
    build: (o = {}) => {
      const g = grp(), wimp = o.theory === 'wimp';
      g.add(bx(0.6, 0.02, 0.4, C.oak, 0, 0.01, 0));
      g.add(bx(0.57, 0.003, 0.37, C.baize, 0, 0.0215, 0, { ink: false }));
      const y = 0.023;
      g.add(bx(0.14, 0.016, 0.1, C.iron, -0.15, y + 0.008, -0.07));
      g.add(bx(0.17, 0.018, 0.024, C.brass, -0.15, y + 0.009, -0.007));
      g.add(bx(0.016, 0.019, 0.02, C.brass, -0.08, y + 0.0095, -0.004 + 0.0));
      g.add(bx(0.02, 0.019, 0.016, C.brass, -0.12, y + 0.0095, 0.003));
      g.add(bx(0.006, 0.0165, 0.014, 0x0c0c0c, -0.16, y + 0.009, -0.1, { ink: false }));
      const k = makeKey(0.085, C.steel);
      if (wimp) { k.position.set(0.0, y, 0.12); k.rotation.y = 0.5; } else { k.position.set(-0.2, y + 0.01, -0.11); k.rotation.y = -H; }
      g.add(k);
      g.add(bx(0.24, 0.006, 0.045, C.iron, 0.16, y + 0.003, -0.08));
      g.add(cy(0.008, 0.008, 0.22, C.ironLt, 0.17, y + 0.014, -0.08, { rz: H, seg: 8 }));
      g.add(bx(0.03, 0.03, 0.01, C.ironLt, 0.12, y + 0.02, -0.055));
      const st=upperKeeper(!wimp);
      st.position.set(.18,y+.005,.081);g.add(st);
      if(wimp){
        for(const sign of [-1,1])st.add(cy(.002,.002,.023,0x8e7957,sign*.018,.012,-.025,{rx:H,ink:false,seg:9}));
      }else{
        for(const sign of [-1,1]){
          const chip=shape([[-.019,-.004],[.003,-.003],[.023,.006],[-.006,.003]]);
          const m=new THREE.Mesh(new THREE.ShapeGeometry(chip),T.mat(0xd8b588));
          m.rotation.x=-H;m.rotation.z=sign*.4;m.position.set(.18+sign*.019,y+.001,.057);g.add(m);
        }
      }
      [['EXHIBIT 4', 'lock & key', -0.15, 0.06], ['EXHIBIT 5', 'upper bolt', 0.16, -0.15], ['EXHIBIT 6', 'staple', 0.18, 0.15]].forEach(([a, b, xx, zz]) => { const t = tex('ex-' + a, 128, 64, (x, w, h) => { paperBg(x, w, h, '#efe6cc', 0.1); say(x, a, w / 2, 26, 16, { style: 'bold', align: 'center' }); say(x, b, w / 2, 48, 13, { align: 'center', style: 'italic' }); }); g.add(card(0.07, 0.035, t, xx, y + 0.002, zz, { rx: -H })); });
      if (wimp) { const t = tex('ex-floor', 128, 48, (x, w, h) => { paperBg(x, w, h, '#f0d8c8', 0.1); say(x, 'on the floor?', w / 2, 30, 16, { style: 'italic', align: 'center', col: '#7a2a22' }); }); g.add(card(0.07, 0.026, t, 0.02, y + 0.002, 0.17, { rx: -H })); }
      return g;
    },
  });

  R('clerks-poster', {
    name: '사무원 대집회 포스터(증거물)', room: RM.court, kind: 'wall', size: [0.5, 0.76, 0.02],
    desc: '원작 2·10장: 모틀레이크는 12월 4일 오후 1~2시 세인트 제임스 홀에서 외국인 사무원 유입("German invasion")에 항의하는 사무원 대집회 사회를 맡기로 돼 있었는데 나타나지도 연락하지도 않았다 — 검찰 제출 포스터. 문구 배치는 고증 추정.',
    build: () => {
      const t = tex('clerks', 300, 456, (x, w, h) => {
        paperBg(x, w, h, '#e8dcbc', 0.2);
        const L = [['GREAT MEETING', 30, 'bold'], ['OF CLERKS', 34, 'bold'], ['ST. JAMES\' HALL,', 22, 'bold'], ['TUESDAY, DECEMBER 4th, 1888,', 14, ''], ['at One o\'clock.', 14, 'italic'], ['PROTEST AGAINST THE', 16, 'bold'], ['"GERMAN INVASION."', 22, 'bold'], ['Chairman:', 13, 'italic'], ['TOM MORTLAKE.', 26, 'bold']];
        let y = 50; L.forEach(([s, sz, st]) => { say(x, s, w / 2, y, sz, { style: st, align: 'center' }); y += sz + 22; });
        x.fillStyle = '#c8b890'; x.beginPath(); x.moveTo(w, h); x.lineTo(w - 50, h); x.lineTo(w, h - 40); x.fill();
      });
      return grp(bx(0.5, 0.76, 0.003, 0xe8dcbc, 0, 1.6, 0.0015, { t: 0.001 }), card(0.5, 0.76, t, 0, 1.6, 0.0035), bl(0.008, C.brass, 0, 1.96, 0.005, { ink: false }));
    },
  });

  R('reward-bill', {
    name: '제시 다이먼드 수배 현상금 전단', room: RM.court, kind: 'wall', size: [0.5, 0.76, 0.02],
    desc: '원작 10장: 기소 뒤 전국에 제시 다이먼드 정보 현상금 전단. 11장: 그로드먼은 "죽었든 살았든 제시를 찾으라"며 문명 세계에 전보를 친다. 금액·문구는 원작에 없다(고증 추정).',
    build: () => {
      const t = tex('reward', 300, 456, (x, w, h) => {
        paperBg(x, w, h, '#e6dcc0', 0.2);
        say(x, 'REWARD.', w / 2, 70, 52, { style: 'bold', align: 'center' });
        say(x, 'INFORMATION WANTED', w / 2, 120, 18, { style: 'bold', align: 'center' });
        say(x, 'JESSIE DYMOND,', w / 2, 170, 30, { style: 'bold', align: 'center' });
        x.font = `14px ${SERIF}`; x.fillStyle = '#1d1a16'; x.textAlign = 'center';
        ['Dressmaker, lately residing at', 'Stepney Green, who left her lodgings', 'on the 19th of November last.', 'Clear blue eyes. No parents living.', 'An aunt at Devonport; a brother', 'married in America.'].forEach((s, i) => x.fillText(s, w / 2, 210 + i * 24));
        say(x, 'Apply to the Solicitors for the Defence.', w / 2, 400, 12, { style: 'italic', align: 'center' });
      });
      return grp(bx(0.5, 0.76, 0.003, 0xe6dcc0, 0, 1.6, 0.0015, { t: 0.001 }), card(0.5, 0.76, t, 0, 1.6, 0.0035), bl(0.008, C.brass, 0, 1.96, 0.005, { ink: false }));
    },
  });

  // =====================================================================
  // 12. 내무장관의 서재(처형 전날 월요일 밤)
  // =====================================================================
  R('minister-table', {
    name: '내무장관의 서재 책상(붉은 가죽 상판)', room: RM.home, kind: 'floor', size: [1.8, 1.19, 0.95],
    desc: '원작 11·12장: 장관은 서재에서 증거를 마지막으로 검토하고(그로드먼 편지로는 "painted cardboard", 판사 요약으로는 "tempered steel"), 멜버른 전신은 그로드먼이 들어올 때 "lying on the Minister\'s writing-table". 고증 추정: 마호가니 양수 서랍 책상(180×95 cm), 금박 테 붉은 가죽 상판, 은 잉크 받침, 초록 갓 석유 독서등(student lamp).',
    build: () => {
      const g = grp(), W = 1.8, D = 0.95, top = 0.77;
      const lt = tex('redleather', 256, 128, (x, w, h) => { x.fillStyle = '#6a2420'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c9a24a'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12); x.strokeRect(11, 11, w - 22, h - 22); });
      g.add(topBox(W, 0.04, D, C.mahog, lt, 0, top - 0.02, 0));
      [-1, 1].forEach((s) => { const px = s * (W / 2 - 0.27); g.add(bx(0.52, top - 0.1, D - 0.06, C.mahog, px, (top - 0.1) / 2 + 0.06, 0)); g.add(bx(0.54, 0.06, D - 0.04, C.mahogDk, px, 0.03, 0)); [0.2, 0.42, 0.62].forEach((yy) => { g.add(bx(0.48, 0.18, 0.012, C.mahogDk, px, yy, D / 2 - 0.024)); g.add(torus(0.022, 0.003, C.brass, px, yy, D / 2 - 0.012, { arc: PI, rz: PI, seg: 12 })); }); });
      const ty = top;
      g.add(bx(0.32, 0.012, 0.17, C.silver || 0xb9bcbd, -0.4, ty + 0.006, -0.25));
      [-0.08, 0.08].forEach((xx) => g.add(cy(0.026, 0.03, 0.05, C.glass, -0.4 + xx, ty + 0.037, -0.27, { mat: glass(0.5, 0x5a6a70) })));
      for (let i = 0; i < 5; i++) g.add(bx(0.21, 0.003, 0.3, i % 2 ? C.paper : C.paperOld, 0.15 + i * 0.01, ty + 0.0015 + i * 0.003, -0.05, { ry: (i - 2) * 0.05, t: 0.0006 }));
      const lx = 0.65, lz = -0.3;
      g.add(cy(0.07, 0.08, 0.03, C.brass, lx, ty + 0.015, lz));
      g.add(cy(0.008, 0.008, 0.38, C.brass, lx, ty + 0.2, lz));
      g.add(cy(0.035, 0.035, 0.1, C.brass, lx + 0.1, ty + 0.2, lz, { seg: 14 }));
      g.add(bx(0.1, 0.008, 0.008, C.brass, lx + 0.05, ty + 0.25, lz));
      g.add(lathe([[0.03, 0], [0.09, 0.06], [0.12, 0.08]], 0x2f5a3a, lx + 0.1, ty + 0.34, lz, { mat: T.mat(0x2f5a3a, { side: THREE.DoubleSide }), seg: 20 }));
      g.add(cy(0.018, 0.018, 0.1, C.glass, lx + 0.1, ty + 0.32, lz, { mat: glass(0.3), ink: false }));
      return at(g, 0, top + 0.01, 0.1);
    },
  });

  R('hand-bell', {
    name: '책상 호출종', room: RM.home, kind: 'hand', size: [0.09, 0.07, 0.09],
    desc: '원작 12장: 장관은 비서 템플턴을 불러 자백을 속기로 받게 한다(정독 노트 2-4: writing-table 위 호출종). 고증 추정: 검은 대리석 받침에 니켈 도금 반구 종, 위 누름단추.',
    build: () => {
      const g = grp();
      g.add(cy(0.045, 0.045, 0.018, 0x1a1a1c, 0, 0.009, 0, { seg: 24 }));
      g.add(lathe([[0, 0.045], [0.02, 0.043], [0.034, 0.033], [0.04, 0.015], [0.042, 0]], C.steelLt, 0, 0.018, 0, { seg: 24 }));
      g.add(cy(0.004, 0.004, 0.012, C.steelLt, 0, 0.068, 0));
      g.add(bl(0.006, C.steelLt, 0, 0.074, 0));
      return g;
    },
  });

  R('cablegram', {
    name: '멜버른 경찰청장의 해저전신', room: RM.home, kind: 'hand', size: [0.21, 0.003, 0.16],
    desc: '원작 12장: 그로드먼이 들어올 때 이미 장관 책상 위에 있던 전신 — 제시 다이먼드가 범선으로 멜버른에 막 도착, 사건을 전혀 몰랐고 즉시 영국으로 송환, 변호 측 이론을 완전히 뒷받침하는 진술. 장관은 이미 집행을 유예했다 → 그로드먼의 자백은 필요 없었다. 고증 추정: 1889년 오스트레일리아 해저 전신을 받던 이스턴 익스텐션 전신 회사의 수신지, 대문자 전보체(문구는 원작 요약).',
    build: () => sheetProp('cable', 0.21, 0.16, 420, 320, (x, w, h) => {
      paperBg(x, w, h, '#e9e2cc', 0.12);
      say(x, 'EASTERN EXTENSION, AUSTRALASIA AND CHINA', w / 2, 26, 12, { style: 'bold', align: 'center', col: '#2a3a4a' });
      say(x, 'TELEGRAPH COMPANY, LIMITED.', w / 2, 42, 12, { style: 'bold', align: 'center', col: '#2a3a4a' });
      x.strokeStyle = '#2a3a4a'; x.strokeRect(10, 52, w - 20, h - 62);
      say(x, 'From  CHIEF OF POLICE  MELBOURNE', 20, 76, 13, { col: '#2a3a4a' }); say(x, 'To  HOME SECRETARY  LONDON', 20, 96, 13, { col: '#2a3a4a' });
      ['JESSIE DYMOND ARRIVED HERE', 'SAILING VESSEL IGNORANT OF ALL', 'OCCURRENCES STATEMENT ENTIRELY', 'CORROBORATES THEORY OF DEFENCE', 'DISPATCHED BACK TO ENGLAND'].forEach((s, i) => say(x, s, 30, 140 + i * 30, 17, { col: '#1d1a16', font: '"Courier New", monospace', style: 'bold' }));
    }),
  });

  R('shorthand-notebook', {
    name: '템플턴의 속기 노트', room: RM.home, kind: 'hand', size: [0.13, 0.012, 0.19],
    desc: '원작 12장: 그로드먼은 자백을 속기로 받아 『Criminals I Have Caught』 25판 부록으로 쓰겠다고 한다. 장관: "다 받아 적었나?" 템플턴: "한 단어도 빠짐없이." 고증 추정: 위로 묶은 기자용 속기 노트(피트먼 속기 획: 굵고 가는 선, 곡선, 점), 연필.',
    build: () => {
      const g = grp();
      g.add(bx(0.11, 0.005, 0.19, 0x3a3a2a, 0, 0.0025, 0));
      g.add(bx(0.106, 0.004, 0.186, C.paper, 0, 0.007, 0, { t: 0.0005 }));
      const t = tex('pitman', 220, 380, (x, w, h) => {
        paperBg(x, w, h, '#ece4cf', 0.1);
        x.strokeStyle = 'rgba(120,140,170,.35)'; for (let y = 24; y < h; y += 20) { x.beginPath(); x.moveTo(6, y); x.lineTo(w - 6, y); x.stroke(); }
        x.strokeStyle = '#3a3a40'; const q = rng(17);
        for (let row = 0; row < 17; row++) { let xx = 10; const y = 24 + row * 20; while (xx < w - 20) { x.lineWidth = q() < 0.4 ? 2.5 : 1; x.beginPath(); const k = q(); if (k < 0.3) { x.moveTo(xx, y - 10); x.lineTo(xx + 6, y); } else if (k < 0.6) { x.arc(xx + 5, y - 5, 5, q() * 3, q() * 3 + 2.5); } else if (k < 0.8) { x.moveTo(xx, y - 4); x.lineTo(xx + 10, y - 4); } else { x.moveTo(xx, y); x.quadraticCurveTo(xx + 6, y - 14, xx + 10, y - 2); } x.stroke(); if (q() < 0.3) { x.fillStyle = '#3a3a40'; x.fillRect(xx + 4, y - 14, 2, 2); } xx += 9 + q() * 8; } }
      });
      g.add(card(0.104, 0.184, t, 0, 0.0092, 0, { rx: -H }));
      g.add(cy(0.004, 0.004, 0.006, 0x8a8a8a, 0, 0.009, -0.093, { rz: H, ink: false }));
      g.add(cy(0.0035, 0.0035, 0.11, 0x2a4a6a, 0.02, 0.012, 0.03, { rz: H, seg: 6 }));
      return g;
    },
  });

  R('despatch-box', {
    name: '붉은 가죽 공문함(despatch box)', room: RM.home, kind: 'hand', size: [0.46, 0.23, 0.31],
    desc: '고증 추정: 빅토리아 시대 장관의 붉은 가죽 공문함 — 놋쇠 손잡이·자물쇠판·모서리 쇠, 뚜껑에 금박 왕관과 "V R". 처형 서류와 구명 청원서가 들어 있다(11장 장관의 검토).',
    build: () => {
      const g = grp(), W = 0.45, Hh = 0.15, D = 0.29;
      g.add(bx(W, Hh, D, C.leatherRed, 0, Hh / 2, 0));
      const lt = tex('vrlid', 256, 160, (x, w, h) => { x.fillStyle = '#6a2420'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c9a24a'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); say(x, 'V R', w / 2, 112, 34, { style: 'bold', align: 'center', col: '#c9a24a' }); x.fillStyle = '#c9a24a'; x.beginPath(); x.moveTo(w / 2 - 22, 66); x.lineTo(w / 2 - 22, 46); x.lineTo(w / 2 - 11, 56); x.lineTo(w / 2, 40); x.lineTo(w / 2 + 11, 56); x.lineTo(w / 2 + 22, 46); x.lineTo(w / 2 + 22, 66); x.closePath(); x.fill(); });
      g.add(topBox(W + 0.01, 0.025, D + 0.01, C.leatherRed, lt, 0, Hh + 0.0125, 0));
      g.add(bx(0.06, 0.05, 0.006, C.brass, 0, Hh - 0.01, D / 2 + 0.004));
      g.add(bx(0.01, 0.016, 0.004, 0x111111, 0, Hh - 0.015, D / 2 + 0.008, { ink: false }));
      g.add(torus(0.05, 0.006, C.brass, 0, Hh + 0.025, 0, { arc: PI, seg: 14, rx: -0.2 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(bx(0.03, Hh + 0.03, 0.03, C.brass, a * (W / 2 - 0.01), (Hh + 0.03) / 2, b * (D / 2 - 0.01), { t: 0.001 })));
      return g;
    },
  });

  // @@END@@
})();
