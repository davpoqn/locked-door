// 〈레번워스 저택〉 소품 — 원작: The Leavenworth Case (Anna Katharine Green, 1878). 근거: research/originals/02-leavenworth.md, design/themes/02-leavenworth.md
// 단위는 미터. 바닥·손 소품은 밑면 y=0, 앞면 +z. 벽 소품은 등이 z=0, 실제 걸리는 높이에 만든다.
// 천장에 다는 물건(가스 샹들리에, 천창)은 밑면을 y=0 으로 만들고, 다는 높이는 desc 에 적는다.
(() => {
  const T = G.Toon;
  const ID = '02-leavenworth';
  G.PropLib.theme(ID, {
    title: '레번워스 저택',
    desc: '1876년 3월, 뉴욕 5번가 모퉁이 저택 2층 서재의 총격. 서재·통로·침실과 3층 손님방 벽장의 환기구, 메리 방 화격자, R⸺의 오두막과 귀신 헛간, 그라이스 집 다락의 함정까지 원작 묘사와 평면도대로 만든 소품.',
  });

  // ---------------------------------------------------------------- 공용 도우미
  const PI = Math.PI;
  let TK = 0.011; // 지금 만드는 소품의 외곽선 두께(손 소품은 얇게)
  const R = (key, def) => {
    const b = def.build;
    def.build = (o) => {
      const prev = TK;
      TK = def.line || (def.kind === 'hand' ? 0.0016 : 0.011);
      try { return b(o || {}); } finally { TK = prev; }
    };
    G.PropLib.register(ID, key, def);
  };

  // 실제 재료 색
  const C = {
    walnut: 0x4b3223, walnutD: 0x2f1e15, walnutL: 0x6b4831, rosewood: 0x3b2019, mahog: 0x5b2c1e,
    oak: 0x7a5a3a, oakOld: 0x54402b, pine: 0xc4a978, pineOld: 0x9a8360, pinePaint: 0x7d5038, grey: 0x7c7468, greyD: 0x5a544b,
    ebony: 0x1d1917, baize: 0x36593b, baizeD: 0x2b4a30, leather: 0x4c2a22, leatherG: 0x34442f,
    brass: 0xb38f4c, brassD: 0x7e6334, bronze: 0x6c5736, gilt: 0xc4a35e, nickel: 0xc8c6be, steel: 0x60656c,
    blued: 0x2a313a, iron: 0x2c2b29, rust: 0x6f4027,
    marbleW: 0xe7e2d7, marbleB: 0x272422, marbleV: 0xd2c9ba,
    crimson: 0x8b2027, crimsonD: 0x5f151b, rose: 0xa8454a, satinBlue: 0x7090ba, satinBlueD: 0x445f8a,
    cream: 0xefe4c8, linen: 0xf1ede3, lace: 0xe8e2d2, sheet: 0xece8dc, green: 0x3d5a3c, olive: 0x5d5a38,
    paper: 0xeee5cd, paperOld: 0xe0d1a9, yellowEnv: 0xd6b05a, blueFools: 0xd3dde2, card: 0xf3efe4,
    glassC: 0xd2e3e8, sherry: 0x9c5a18, water: 0x8fb3bf, coal: 0x1c1c1f, ash: 0x8e8a83, ember: 0xd2552a, flame: 0xffbf62,
    candle: 0xf0ead6, wick: 0x1f1a16, velvet: 0x4a2a5a, velvetG: 0x2f4a3a, wood: 0x8b6a45,
  };

  const grp = (...p) => { const g = new THREE.Group(); p.forEach((m) => m && g.add(m)); return g; };
  const add = (g, ...p) => { p.forEach((m) => m && g.add(m)); return g; };
  const B = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => T.box(w, h, d, c, x, y, z, Object.assign({ t: TK }, o));
  const Cy = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: TK }, o));
  const Ba = (r, c, x = 0, y = 0, z = 0, o = {}) => T.ball(r, c, x, y, z, Object.assign({ t: TK }, o));
  const LINE = new THREE.LineBasicMaterial({ color: T.INK });

  function fin(m, o = {}) {
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.ink !== false) T.ink(m, o.t ?? TK, !!o.edges);
    return m;
  }
  function mesh(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, o.mat || T.mat(c));
    m.position.set(x, y, z);
    return fin(m, o);
  }
  // 회전체(선반 가공): pts = [[반지름, 높이], ...] 아래에서 위로
  const lathe = (pts, c, x = 0, y = 0, z = 0, o = {}) =>
    mesh(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(Math.max(r, 1e-4), h)), o.seg || 20), c, x, y, z, o);
  const torus = (r, tube, c, x = 0, y = 0, z = 0, o = {}) =>
    mesh(new THREE.TorusGeometry(r, tube, o.rs || 8, o.ts || 24, o.arc || PI * 2), c, x, y, z, o);
  // 두 점을 잇는 막대(반지름 r1 → r2)
  function rod(a, b, r1, r2, c, o = {}) {
    const A = new THREE.Vector3(...a), V = new THREE.Vector3(...b);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r1, r1, Math.max(A.distanceTo(V), 1e-4), o.seg || 10), o.mat || T.mat(c));
    m.position.copy(A).add(V).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V.sub(A).normalize());
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t ?? TK, false);
    return m;
  }
  // 곡선 관(가스관, 손잡이, 철사)
  function tube(pts, r, c, o = {}) {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return mesh(new THREE.TubeGeometry(curve, o.n || 20, r, o.rs || 8, !!o.closed), c, 0, 0, 0, { ink: o.ink, t: o.t, mat: o.mat });
  }
  function shape(pts) { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; }
  // 판 모양 돌출(깊이 방향 가운데 정렬)
  function ext(sh, depth, c, x = 0, y = 0, z = 0, o = {}) {
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: o.cs || 10 });
    g.translate(0, 0, -depth / 2);
    return mesh(g, c, x, y, z, Object.assign({ edges: true }, o));
  }
  // 결정적 난수
  function rng(s) {
    let a = s >>> 0;
    return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const GL = {};
  const glass = (c = C.glassC, op = 0.32) => GL[c + ':' + op] || (GL[c + ':' + op] = T.mat(c, { transparent: true, opacity: op, depthWrite: false }));
  const basic = (c) => GL['b' + c] || (GL['b' + c] = new THREE.MeshBasicMaterial({ color: c }));
  // 가스 불꽃(박쥐날개 버너의 납작한 불꽃)
  function gasFlame(x, y, z, s = 1) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.018 * s, 10, 8), basic(C.flame));
    m.scale.set(1.3, 0.8, 0.35); m.position.set(x, y, z); return m;
  }
  function candleFlame(x, y, z, s = 1) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.006 * s, 0.024 * s, 10), basic(C.flame));
    m.position.set(x, y, z); return m;
  }

  // ---------- 캔버스 글자·종이 ----------
  const FONT = {
    hand: "'Segoe Script','Lucida Handwriting','Brush Script MT',cursive",
    print: "'Segoe Print','Comic Sans MS',sans-serif",
    serif: "Georgia,'Times New Roman',serif",
    type: "'Times New Roman',Times,serif",
  };
  const tex = (key, w, h, draw) => T.canvasTex('lw-' + key, w, h, draw);
  function wrap(x, text, px, py, maxW, lh) {
    const words = String(text).split(' ');
    let line = '', yy = py;
    for (const wd of words) {
      const t = line ? line + ' ' + wd : wd;
      if (x.measureText(t).width > maxW && line) { x.fillText(line, px, yy); line = wd; yy += lh; } else line = t;
    }
    if (line) x.fillText(line, px, yy);
    return yy + lh;
  }
  function stains(x, w, h, seed, a = 0.07, n = 6) {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      x.fillStyle = `rgba(125,95,45,${(a * (0.4 + r())).toFixed(3)})`;
      x.beginPath(); x.ellipse(r() * w, r() * h, 8 + r() * w * 0.18, 6 + r() * h * 0.12, r() * 3, 0, 7); x.fill();
    }
  }
  function ruled(x, w, h, top, gap, color = 'rgba(110,140,180,.55)', skip = {}) {
    for (let i = 0, y = top; y < h - 4; i++, y += gap) {
      const s = skip[i];
      x.strokeStyle = s === 'heavy' ? 'rgba(60,85,140,.95)' : s === 'faint' ? 'rgba(130,160,200,.12)' : color;
      x.lineWidth = s === 'heavy' ? 3.2 : 1.3;
      x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke();
    }
  }
  // 종이(살짝 구겨지거나 접힌 면). 바닥에 눕혀 밑면 y=0.
  function paperMesh(w, h, map, o = {}) {
    const nx = o.nx || 8, ny = o.ny || 10;
    const g = new THREE.PlaneGeometry(w, h, nx, ny);
    const p = g.attributes.position, r = rng(o.seed || 11);
    for (let i = 0; i < p.count; i++) {
      const px = p.getX(i), py = p.getY(i);
      let z = (o.crumple || 0) * r();
      if (o.foldY) z += o.foldY * (1 - Math.abs(py) / (h / 2));        // 가로 접힘(가운데가 솟음)
      if (o.foldX) z += o.foldX * (1 - Math.abs(px) / (w / 2));        // 세로 접힘
      if (o.curl) z += o.curl * Math.pow(Math.abs(px) / (w / 2), 2);    // 양 끝이 말림
      p.setZ(i, z);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, T.mat(0xffffff, { map, side: THREE.DoubleSide }));
    m.rotation.x = -PI / 2;
    m.castShadow = true; m.receiveShadow = true;
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(g, 40), LINE); e.userData.ink = true; m.add(e);
    if (o.x || o.y || o.z) m.position.set(o.x || 0, o.y || 0, o.z || 0);
    if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  // 서 있는 종이(벽·액자 안)
  const sheet = (w, h, map, x, y, z, o = {}) => T.sheet(w, h, map, x, y, z, o);

  // ---------- 가구 부품 ----------
  // 르네상스 리바이벌 선반 다리 윤곽(높이·반지름 비율)
  const LEG = [[0.42, 0], [0.55, 0.03], [0.48, 0.06], [0.6, 0.12], [0.82, 0.22], [0.86, 0.28], [0.62, 0.37], [0.5, 0.43],
    [0.74, 0.5], [1, 0.6], [0.88, 0.69], [0.56, 0.75], [0.6, 0.8], [0.92, 0.84], [0.92, 0.93], [0.72, 0.95], [0.72, 1], [0, 1]];
  const turned = (h, r, c, x, y, z, prof = LEG, o) => lathe(prof.map(([a, b]) => [a * r, b * h]), c, x, y, z, o);
  const BALUSTER = [[0.5, 0], [1, 0.05], [0.8, 0.12], [0.55, 0.2], [0.9, 0.45], [0.6, 0.7], [0.45, 0.82], [0.75, 0.9], [0.75, 1], [0, 1]];

  // 패널 문짝: 경첩 쪽이 x=0, 문짝은 +x 로 뻗는다. 두께 방향 가운데 z=0, 밑면 y=0.
  function doorLeaf(w, h, c, o = {}) {
    const g = new THREE.Group();
    const th = o.th || 0.05, st = o.stile || Math.min(0.13, w * 0.16), cols = o.cols || (w > 0.72 ? 2 : 1);
    const rows = o.rows || [0.1, 0.42, 0.5, 0.95]; // 가로대 위치(높이 비율): 아래 패널 0.1~0.42, 위 패널 0.5~0.95
    const rail = (yy, hh) => g.add(B(w - 2 * st, hh, th, c, w / 2, yy, 0, { edges: false }));
    g.add(B(st, h, th, c, st / 2, h / 2, 0, { edges: false }), B(st, h, th, c, w - st / 2, h / 2, 0, { edges: false }));
    rail(h * rows[0] / 2, h * rows[0]);
    if (!o.single) rail(h * (rows[1] + rows[2]) / 2, h * (rows[2] - rows[1]));
    rail(h * (1 + rows[3]) / 2, h * (1 - rows[3]));
    const inner = w - 2 * st, mw = cols > 1 ? Math.min(0.12, inner * 0.18) : 0, pw = (inner - mw * (cols - 1)) / cols;
    if (cols > 1) g.add(B(mw, h * (rows[3] - rows[0]), th, c, w / 2, h * (rows[0] + rows[3]) / 2, 0, { edges: false }));
    const panels = o.single ? [[rows[0], rows[3]]] : [[rows[0], rows[1]], [rows[2], rows[3]]];
    const pc = o.panel || c;
    panels.forEach(([a, b]) => {
      for (let i = 0; i < cols; i++) {
        const px = st + pw / 2 + i * (pw + mw), py = h * (a + b) / 2, ph = h * (b - a);
        g.add(B(pw, ph, th * 0.45, pc, px, py, 0, { edges: false, t: TK * 0.5 }));
        [1, -1].forEach((s) => g.add(B(pw * 0.7, ph * 0.8, th * 0.2, pc, px, py, s * th * 0.27, { t: TK * 0.4 })));
      }
    });
    return g;
  }
  // 문 손잡이 한 벌(양면): 문짝 좌표 기준
  function doorKnobs(g, x, y, th, c = C.brass, o = {}) {
    (o.both ? [1, -1] : [1]).forEach((s) => {
      g.add(Cy(0.03, 0.03, 0.008, c, x, y, s * (th / 2 + 0.004), { rx: PI / 2, t: 0.003 }));
      g.add(Cy(0.008, 0.008, 0.05, c, x, y, s * (th / 2 + 0.03), { rx: PI / 2, t: 0.003 }));
      g.add(Ba(0.028, o.knob || c, x, y, s * (th / 2 + 0.06), { t: 0.003 }));
      g.add(B(0.026, 0.06, 0.006, c, x, y - 0.1, s * (th / 2 + 0.003), { t: 0.002 }));
      g.add(B(0.006, 0.022, 0.004, 0x0a0a0a, x, y - 0.1, s * (th / 2 + 0.007), { ink: false }));
    });
  }
  // 문틀 장식(아키트레이브): 개구부 ow×oh, 등이 z=0
  function casing(ow, oh, c, o = {}) {
    const g = new THREE.Group(), cw = o.cw || 0.16, d = o.d || 0.045;
    g.add(B(cw, oh + cw, d, c, -ow / 2 - cw / 2, (oh + cw) / 2, d / 2));
    g.add(B(cw, oh + cw, d, c, ow / 2 + cw / 2, (oh + cw) / 2, d / 2));
    g.add(B(ow + 2 * cw, cw, d, c, 0, oh + cw / 2, d / 2));
    g.add(B(cw * 0.45, oh + cw, 0.012, o.bead || c, -ow / 2 - cw * 0.3, (oh + cw) / 2, d + 0.006, { edges: false }));
    g.add(B(cw * 0.45, oh + cw, 0.012, o.bead || c, ow / 2 + cw * 0.3, (oh + cw) / 2, d + 0.006, { edges: false }));
    if (o.plinth !== false) [-1, 1].forEach((s) => g.add(B(cw + 0.02, 0.24, d + 0.012, c, s * (ow / 2 + cw / 2), 0.12, (d + 0.012) / 2)));
    if (o.cap) {
      g.add(B(ow + 2 * cw + 0.06, 0.05, d + 0.04, c, 0, oh + cw + 0.025, (d + 0.04) / 2));
      g.add(B(ow + 2 * cw + 0.16, 0.06, d + 0.09, c, 0, oh + cw + 0.13, (d + 0.09) / 2));
      g.add(B(ow + 2 * cw - 0.02, 0.06, d + 0.02, c, 0, oh + cw + 0.075, (d + 0.02) / 2, { edges: false }));
    }
    return g;
  }
  // 내리닫이창 두 짝(위짝은 뒤, 아래짝은 앞). 개구부 ow×oh, 창턱 sill. 등이 z=0.
  function sashes(ow, oh, sill, c, o = {}) {
    const g = new THREE.Group(), fr = 0.05;
    g.add(B(ow, oh, 0.004, o.night ? 0x1b2433 : 0x9db2c0, 0, sill + oh / 2, 0.003, { ink: false }));
    const sh = oh / 2 + 0.02, cols = o.cols || 2, rows = o.rows || 1;
    [[sill + sh / 2, 0.06], [sill + oh - sh / 2, 0.035]].forEach(([cy, z]) => {
      g.add(B(fr, sh, 0.035, c, -ow / 2 + fr / 2, cy, z, { edges: false }), B(fr, sh, 0.035, c, ow / 2 - fr / 2, cy, z, { edges: false }));
      g.add(B(ow - 2 * fr, fr, 0.035, c, 0, cy - sh / 2 + fr / 2, z, { edges: false }), B(ow - 2 * fr, fr, 0.035, c, 0, cy + sh / 2 - fr / 2, z, { edges: false }));
      for (let i = 1; i < cols; i++) g.add(B(0.022, sh - 2 * fr, 0.03, c, -ow / 2 + fr + (ow - 2 * fr) * i / cols, cy, z, { edges: false, t: TK * 0.5 }));
      for (let j = 1; j < rows; j++) g.add(B(ow - 2 * fr, 0.022, 0.03, c, 0, cy - sh / 2 + fr + (sh - 2 * fr) * j / rows, z, { edges: false, t: TK * 0.5 }));
      g.add(B(ow - 2 * fr, sh - 2 * fr, 0.004, null, 0, cy, z, { mat: glass(0xd8e6ec, 0.22), ink: false, shadow: false }));
    });
    g.add(B(0.05, 0.012, 0.03, C.brass, 0, sill + sh, 0.085, { t: 0.003 }));
    return g;
  }
  // 늘어뜨린 커튼 한 폭: 주름(세로 원통)을 묶음 높이에서 모았다가 바닥으로 퍼뜨린다.
  function drape(x0, w, top, bottom, c, o = {}) {
    const g = new THREE.Group(), n = o.n || 5, z = o.z || 0.12, r = w / n / 2 * 1.15;
    const tieY = o.tieY, tieX = o.tieX ?? x0 + w / 2;
    for (let i = 0; i < n; i++) {
      const tx = x0 + (i + 0.5) * w / n;
      if (tieY == null) { g.add(rod([tx, bottom, z], [tx, top, z], r, r * 0.92, c, { seg: 12 })); continue; }
      const mx = tieX + (i - (n - 1) / 2) * r * 0.5, bx = tieX + (i - (n - 1) / 2) * r * 1.6 + (o.flare || 0);
      g.add(rod([mx, tieY, z + 0.02], [tx, top, z], r * 0.55, r, c, { seg: 12 }));
      g.add(rod([bx, bottom, z + 0.03], [mx, tieY, z + 0.02], r * 1.15, r * 0.55, c, { seg: 12 }));
    }
    if (tieY != null) g.add(torus(r * n * 0.32, 0.012, o.tie || C.gilt, tieX, tieY, z + 0.02, { rx: PI / 2, t: 0.004 }));
    return g;
  }
  // 책 한 줄: x0~x1 사이, 밑면 y, 깊이 가운데 z
  function books(g, x0, x1, y, z, d, hMin, hMax, seed, o = {}) {
    const r = rng(seed), pal = o.cols || [0x5b1f1c, 0x2d3b2a, 0x6b4a2a, 0x2a2622, 0x4a2c3a, 0x7a5a32, 0x3a2a1a];
    const wmin = o.wmin || 0.028, wvar = o.wvar || 0.035, gp = o.gilt ?? 0.4;
    let x = x0;
    while (x < x1 - 0.02) {
      const bw = Math.min(wmin + r() * wvar, x1 - x), bh = hMin + r() * (hMax - hMin), c = pal[Math.floor(r() * pal.length)];
      g.add(B(bw - 0.002, bh, d * (0.82 + r() * 0.15), c, x + bw / 2, y + bh / 2, z, { edges: false, t: Math.min(TK, 0.004) }));
      if (r() < gp) g.add(B(bw - 0.001, 0.006, 0.003, C.gilt, x + bw / 2, y + bh * 0.82, z + d * 0.42, { ink: false }));
      x += bw + 0.001;
    }
  }
  // 석탄 덩어리 n개(무연탄)
  function coalPile(g, n, cx, cy, cz, sx, sz, s, seed, hmax = 0.06) {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const a = r() * PI * 2, rr = Math.sqrt(r());
      const x = cx + Math.cos(a) * rr * sx, z = cz + Math.sin(a) * rr * sz, h = cy + (1 - rr) * hmax * r();
      const m = mesh(new THREE.DodecahedronGeometry(s * (0.6 + r() * 0.7), 0), C.coal, x, h + s * 0.5, z, { t: Math.min(TK, 0.003), edges: true });
      m.rotation.set(r() * 3, r() * 3, r() * 3); g.add(m);
    }
  }
  // 바닥 소품의 크기를 몸체에 맞춰 원점 정렬(가로·깊이 중심 0, 밑면 0)
  function center(g, o = {}) {
    g.updateMatrixWorld(true);
    const bb = new THREE.Box3();
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    const wrap2 = new THREE.Group(); wrap2.add(g);
    g.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, o.keepZ ? 0 : -(bb.min.z + bb.max.z) / 2);
    return wrap2;
  }

  // ================================================================ 방 1. 2층 서재·통로·침실·복도
  R('library-table', {
    name: '서재 바이즈 탁자', room: '방1 서재', kind: 'floor', size: [3.22, 0.77, 1.12],
    mat: '흑호두나무 틀, 초록 바이즈 상판, 놋쇠 서랍 고리',
    src: '1장 방 한가운데 바이즈(baize)를 덮은 큰 탁자 / 미주 평면도 1번(32×11단위)',
    role: '장치(서랍 속 원고 용지, 깎인 다리)',
    desc: '방 한가운데, 복도 문 정면에 동서로 길게 놓인 바이즈 탁자(평면도 x1.5~4.74m). 르네상스 리바이벌 선반 다리 6개. 동쪽 남단 다리에 막 깎인 칼자국. 상태: o.open 이면 앞쪽 왼 서랍이 열려 원고 용지 묶음이 보인다. o.whittled=false 면 칼자국을 지운다.',
    build: (o) => {
      const g = new THREE.Group(), W = 3.2, D = 1.1, top = 0.76;
      g.add(B(W, 0.04, D, C.walnut, 0, top - 0.02, 0));
      g.add(B(W - 0.12, 0.004, D - 0.12, C.baize, 0, top + 0.002, 0, { edges: false }));
      // 동쪽 천 위, 원고·잉크스탠드·술잔 사이. 1px = 1mm. 네모 속은 원래 바이즈 표면이다.
      const blot = tex('baize-east', 720, 500, (x,w,h) => {
        let seed = 219;
        const r = () => (seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
        x.save(); x.translate(w/2,h/2);
        x.fillStyle = '#481312';
        for(let i=0;i<290;i++){
          const a=r()*2*PI, rad=Math.sqrt(r()), d=i<125?12+r()*37:1+r()**3*9;
          x.globalAlpha=i<125 ? .32 : .72;
          x.beginPath();x.ellipse(Math.cos(a)*rad*(i<125?151:318),Math.sin(a)*rad*(i<125?90:220),
            d*(1+r()*.6),d*.84,a,0,PI*2);x.fill();
        }
        x.globalAlpha=1;
        const wet=x.createRadialGradient(0,0,0,0,0,125);
        wet.addColorStop(0,'#260808');wet.addColorStop(.8,'#38100efb');wet.addColorStop(1,'#38100e00');
        x.fillStyle=wet;x.fillRect(-125,-125,250,250);
        x.globalCompositeOperation='source-atop';
        for(let i=0;i<3400;i++){
          x.fillStyle=i%2?'#db905231':'#1605045e';
          x.fillRect(r()*380-190,r()*260-130,1+r()*5,1);
        }
        x.clearRect(-80,-45,160,90);
        x.restore();
      });
      const stain=T.sheet(.72,.50,blot,1.08,top+.006,.08,{ink:false,rx:-PI/2});
      stain.material.transparent=true;stain.material.depthWrite=false;stain.material.alphaTest=.01;
      stain.material.polygonOffset=true;stain.material.polygonOffsetFactor=-1;
      stain.castShadow=false;
      g.add(stain);
      g.add(B(W + 0.02, 0.018, D + 0.02, C.walnutD, 0, top - 0.048, 0, { edges: false }));
      [1, -1].forEach((s) => g.add(B(W - 0.2, 0.12, 0.03, C.walnut, 0, top - 0.11, s * (D / 2 - 0.07))));
      [1, -1].forEach((s) => g.add(B(0.03, 0.12, D - 0.17, C.walnut, s * (W / 2 - 0.1), top - 0.11, 0)));
      // 서랍 앞판 4개(앞 둘, 뒤 둘)와 놋쇠 고리
      [[-0.75, 1], [0.75, 1], [-0.75, -1], [0.75, -1]].forEach(([x, s], i) => {
        const open = o.open && i === 0;
        const dz = open ? 0.36 : 0;
        const z = s * (D / 2 - 0.05) + s * dz;
        g.add(B(0.6, 0.085, 0.022, C.walnutL, x, top - 0.11, z));
        g.add(torus(0.022, 0.004, C.brass, x, top - 0.125, z + s * 0.016, { t: 0.002 }));
        g.add(B(0.03, 0.03, 0.006, C.brass, x, top - 0.1, z + s * 0.012, { t: 0.002 }));
        if (open) {
          const dz0 = z - 0.24;
          g.add(B(0.012, 0.07, 0.46, C.walnutL, x - 0.28, top - 0.115, dz0), B(0.012, 0.07, 0.46, C.walnutL, x + 0.28, top - 0.115, dz0));
          g.add(B(0.56, 0.01, 0.46, C.walnutL, x, top - 0.15, dz0));
          for (let k = 0; k < 2; k++) {
            g.add(B(0.205, 0.035, 0.255, C.paper, x - 0.12 + k * 0.24, top - 0.125, dz0 + 0.02, { t: 0.002 }));
            g.add(sheet(0.2, 0.25, ruledPaperTex(), x - 0.12 + k * 0.24, top - 0.107, dz0 + 0.02, { rx: -PI / 2 }));
          }
        }
      });
      // 다리 6개(선반 가공) + 놋쇠 바퀴
      [[-1.42, 1], [0, 1], [1.42, 1], [-1.42, -1], [0, -1], [1.42, -1]].forEach(([x, s]) => {
        const z = s * 0.42;
        g.add(B(0.1, 0.12, 0.1, C.walnut, x, top - 0.11, z));
        g.add(turned(0.58, 0.058, C.walnut, x, 0.03, z));
        g.add(Cy(0.022, 0.026, 0.03, C.brass, x, 0.015, z, { t: 0.003 }));
      });
      if (o.whittled !== false) {
        const fresh=0xc9a271;
        [[.42,.04,.049],[.38,-.05,.056],[.33,.02,.048]].forEach(([y,rz,radius],i)=>{
          g.add(B(.004,.027,.014,fresh,1.42+radius,y,.421,{rz,ink:false}));
          const chip=walnutCurl(i);
          chip.position.set(1.495+.028*i,.001,.37+.047*i);chip.rotation.y=[.24,-.66,1.8][i];g.add(chip);
        });
      }
      return g;
    },
  });

  R('library-armchair', {
    name: '고인의 서재 안락의자', room: '방1 서재', kind: 'floor', size: [0.7, 1.16, 0.72],
    mat: '흑호두나무 틀, 단추 박은 소가죽(적갈색), 놋쇠 바퀴',
    src: '1장·3장 고인이 탁자 동쪽 끝에서 통로를 등지고 앉음 / 38장 의자 하나의 쿠션 뒤 깊숙이 손수건을 쑤셔 넣음',
    role: '단서(쿠션 뒤 손수건)',
    desc: '탁자 동쪽 끝(평면도 의자 2번 x5.3, z2.4)에서 서쪽(탁자)을 보고 통로를 등진다. 앉은 사람의 뒤통수는 바닥에서 약 1.05m. 상태: o.handkerchief 이면 쿠션 뒤 깊숙이 쑤셔 넣은 손수건 모서리가 보인다.',
    build: (o) => {
      const g = new THREE.Group();
      g.add(B(0.62, 0.1, 0.58, C.walnut, 0, 0.4, 0));
      g.add(B(0.58, 0.08, 0.56, C.leather, 0, 0.49, 0.01));
      g.add(B(0.5, 0.07, 0.48, C.leather, 0, 0.565, 0.03, { edges: false }));
      [-1, 1].forEach((s) => {
        g.add(turned(0.35, 0.034, C.walnut, s * 0.27, 0.02, 0.25));
        g.add(Cy(0.014, 0.016, 0.02, C.brass, s * 0.27, 0.01, 0.25, { t: 0.002 }));
        g.add(rod([s * 0.27, 0, -0.31], [s * 0.27, 0.38, -0.25], 0.022, 0.026, C.walnut));
        g.add(turned(0.22, 0.026, C.walnut, s * 0.3, 0.45, 0.23, BALUSTER));
        g.add(B(0.07, 0.04, 0.6, C.walnut, s * 0.3, 0.69, 0));
        g.add(B(0.055, 0.025, 0.42, C.leather, s * 0.3, 0.722, -0.02, { edges: false }));
        g.add(Ba(0.03, C.walnut, s * 0.3, 0.69, 0.3));
      });
      // 등받이(살짝 뒤로 젖힘)
      const back = new THREE.Group(); back.position.set(0, 0.45, -0.27); back.rotation.x = -0.12; g.add(back);
      [-1, 1].forEach((s) => back.add(B(0.05, 0.66, 0.05, C.walnut, s * 0.29, 0.33, 0)));
      back.add(B(0.52, 0.5, 0.07, C.leather, 0, 0.32, 0.02));
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) back.add(Ba(0.009, C.leatherG, -0.15 + i * 0.15, 0.17 + j * 0.15, 0.058, { ink: false }));
      back.add(B(0.64, 0.08, 0.055, C.walnut, 0, 0.66, 0));
      back.add(ext(shape([[-0.12, 0], [0.12, 0], [0.09, 0.05], [0.03, 0.06], [0, 0.085], [-0.03, 0.06], [-0.09, 0.05]]), 0.04, C.walnut, 0, 0.7, 0));
      if (o.handkerchief) g.add(B(0.11, 0.06, 0.012, C.linen, 0.12, 0.6, -0.2, { rx: 0.35, rz: 0.4, t: 0.003 }));
      return g;
    },
  });

  R('library-side-chair', {
    name: '서재 곁의자', room: '방1 서재·침실', kind: 'floor', size: [0.47, 0.98, 0.52],
    mat: '흑호두나무, 소가죽 좌판과 등판',
    src: '1장 바이즈 탁자와 의자들',
    role: '분위기',
    desc: '바이즈 탁자 둘레에 놓인 같은 양식의 곁의자. 의자 하나의 쿠션 뒤가 손수건 은닉처라는 점을 흐리기 위해 고인의 안락의자와 같은 가죽을 썼다.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(0.44, 0.06, 0.42, C.walnut, 0, 0.43, 0));
      g.add(B(0.4, 0.045, 0.38, C.leather, 0, 0.48, 0.01, { edges: false }));
      [-1, 1].forEach((s) => {
        g.add(turned(0.4, 0.026, C.walnut, s * 0.19, 0, 0.18));
        g.add(rod([s * 0.19, 0, -0.24], [s * 0.19, 0.42, -0.19], 0.016, 0.019, C.walnut));
        g.add(rod([s * 0.19, 0.42, -0.19], [s * 0.2, 0.92, -0.25], 0.019, 0.017, C.walnut));
        g.add(Ba(0.022, C.walnut, s * 0.2, 0.94, -0.25));
      });
      g.add(B(0.38, 0.07, 0.03, C.walnut, 0, 0.88, -0.245, { rx: -0.1 }));
      g.add(B(0.32, 0.26, 0.04, C.leather, 0, 0.7, -0.225, { rx: -0.1 }));
      g.add(rod([-0.19, 0.12, 0.18], [0.19, 0.12, 0.18], 0.01, 0.01, C.walnut));
      return g;
    },
  });

  R('library-bookcase', {
    name: '서재 유리문 책장', room: '방1 서재', kind: 'wall', size: [1.8, 2.6, 0.48],
    mat: '흑호두나무, 유리문, 가죽 장정 책',
    src: '고증 추정(원작에 서재 책장 묘사 없음). 1870년대 뉴욕 저택 서재의 붙박이 책장',
    role: '분위기',
    desc: '벽난로 양옆과 남쪽 벽에 세우는 유리문 책장. 아래는 패널 문 찬장, 위는 유리문 세 칸.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(1.8, 0.12, 0.48, C.walnutD, 0, 0.06, 0.24));
      g.add(B(1.76, 0.8, 0.44, C.walnut, 0, 0.52, 0.22));
      [-0.44, 0.44].forEach((x) => {
        const d = doorLeaf(0.84, 0.72, C.walnut, { th: 0.03, cols: 1, single: true, rows: [0.12, 0, 0, 0.88], panel: C.walnutL });
        d.position.set(x - 0.42, 0.16, 0.455); g.add(d);
        g.add(Ba(0.014, C.brass, x + (x < 0 ? 0.36 : -0.36), 0.62, 0.48, { t: 0.002 }));
      });
      g.add(B(1.82, 0.04, 0.48, C.walnutD, 0, 0.94, 0.24));
      g.add(B(1.72, 1.5, 0.02, C.walnutD, 0, 1.71, 0.01));
      [-1, 1].forEach((s) => g.add(B(0.04, 1.5, 0.34, C.walnut, s * 0.84, 1.71, 0.17)));
      [1.0, 1.48, 1.96].forEach((y, i) => {
        g.add(B(1.64, 0.025, 0.31, C.walnut, 0, y - 0.0125, 0.16, { edges: false }));
        books(g, -0.8, 0.8, y, 0.15, 0.24, 0.26, 0.38, 31 + i, { wmin: 0.035, wvar: 0.035, gilt: 0.35 });
      });
      [-0.42, 0.42].forEach((x) => {
        const zz = 0.355, w = 0.82, y0 = 0.98, h = 1.46;
        g.add(B(0.05, h, 0.03, C.walnut, x - w / 2 + 0.025, y0 + h / 2, zz), B(0.05, h, 0.03, C.walnut, x + w / 2 - 0.025, y0 + h / 2, zz));
        g.add(B(w, 0.06, 0.03, C.walnut, x, y0 + 0.03, zz), B(w, 0.06, 0.03, C.walnut, x, y0 + h - 0.03, zz));
        g.add(B(0.02, h - 0.1, 0.025, C.walnut, x, y0 + h / 2, zz, { t: 0.004 }));
        g.add(B(w - 0.08, h - 0.1, 0.004, null, x, y0 + h / 2, zz, { mat: glass(), ink: false, shadow: false }));
      });
      g.add(B(1.8, 0.1, 0.44, C.walnutD, 0, 2.5, 0.22));
      g.add(B(1.74, 0.04, 0.4, C.walnut, 0, 2.43, 0.2, { edges: false }));
      return g;
    },
  });

  R('marble-mantel', {
    name: '대리석 벽난로', room: '방1 서재·침실, 방3 손님방', kind: 'wall', size: [1.75, 1.3, 0.52],
    mat: '벨기에 흑대리석(금박 음각선) 또는 백색 조각 대리석, 무쇠 아치 가리개, 석탄 화격자, 놋쇠 펜더',
    src: '5장 "mantelpiece"(하웰이 주머니칼을 두고 간 서재 벽난로 선반) / 재질은 고증 추정',
    role: '분위기(선반 위 단서 자리)',
    desc: '서재 서쪽 벽 가운데(고증 추정)에 놓는 대리석 벽난로. 아치형 무쇠 가리개 안에 무연탄 화격자. 상태: o.white 이면 백대리석(침실·손님방), o.fire=false 면 불이 꺼진 재.',
    build: (o) => buildMantel(o),
  });
  // 대리석 벽난로 몸체(서재·침실·손님방·메리 방 공용)
  function buildMantel(o = {}) {
    {
      const g = new THREE.Group(), mc = o.white ? C.marbleW : C.marbleB;
      [-1, 1].forEach((s) => {
        g.add(B(0.28, 1.16, 0.22, mc, s * 0.735, 0.58, 0.11));
        if (!o.white) g.add(B(0.012, 0.9, 0.004, C.gilt, s * 0.735, 0.6, 0.222, { ink: false }));
        g.add(B(0.32, 0.08, 0.25, mc, s * 0.735, 0.04, 0.125));
      });
      g.add(B(1.2, 0.26, 0.2, mc, 0, 1.05, 0.1));
      g.add(ext(shape([[-0.07, 0], [0.07, 0], [0.05, 0.16], [-0.05, 0.16]]), 0.04, mc, 0, 0.96, 0.21));
      g.add(B(1.68, 0.04, 0.26, mc, 0, 1.2, 0.13));
      g.add(B(1.75, 0.05, 0.3, mc, 0, 1.255, 0.15));
      // 아치형 무쇠 가리개(summer front 틀)
      const s = new THREE.Shape(); s.moveTo(-0.6, 0); s.lineTo(0.6, 0); s.lineTo(0.6, 0.92); s.lineTo(-0.6, 0.92); s.lineTo(-0.6, 0);
      const hole = new THREE.Path(); hole.moveTo(-0.34, 0); hole.lineTo(0.34, 0); hole.lineTo(0.34, 0.5); hole.absarc(0, 0.5, 0.34, 0, PI, false); hole.lineTo(-0.34, 0);
      s.holes.push(hole);
      g.add(ext(s, 0.02, C.iron, 0, 0, 0.07));
      g.add(B(0.68, 0.84, 0.01, 0x121110, 0, 0.42, 0.012, { ink: false }));
      // 화격자: 앞 막대와 바구니
      g.add(B(0.5, 0.04, 0.16, C.iron, 0, 0.16, 0.11));
      for (let i = 0; i < 4; i++) g.add(rod([-0.26, 0.2 + i * 0.05, 0.19], [0.26, 0.2 + i * 0.05, 0.19], 0.006, 0.006, C.iron));
      [-0.26, 0.26].forEach((x) => g.add(B(0.03, 0.26, 0.03, C.iron, x, 0.27, 0.19)));
      if (o.spilled) {
        // 석탄통을 통째로 쏟음: 화격자를 덮고 바닥돌까지 흘러내림
        coalPile(g, 34, 0, 0.18, 0.15, 0.27, 0.07, 0.024, 12, 0.12);
        coalPile(g, 22, 0.05, 0.03, 0.34, 0.42, 0.12, 0.022, 13, 0.05);
        if (o.key) { const k = buildKey({ sooty: true }); k.rotation.y = 0.5; k.position.set(0.12, 0.035, 0.42); g.add(k); }
        if (o.strips) { const s = buildLighters({ burnt: true, n: 4 }); s.rotation.y = -0.3; s.scale.setScalar(0.9); s.position.set(-0.08, 0.17, 0.16); g.add(s); }
      } else if (o.fire === false || o.embers) {
        if (o.embers) for (let i = 0; i < 4; i++) g.add(T.glow(C.ember, 0.04, 0.02, 0.04, -0.12 + i * 0.08, 0.2, 0.15));
        g.add(B(0.46, 0.03, 0.12, C.ash, 0, 0.19, 0.13, { edges: false }));
        coalPile(g, 6, 0, 0.2, 0.13, 0.18, 0.04, 0.02, 6, 0.02);
        if (o.strips) { const s = buildLighters({ burnt: true, n: 4 }); s.position.set(0, 0.215, 0.14); s.scale.setScalar(0.9); g.add(s); }
      } else {
        const f = G.PropLib.fire({ w: 0.46, d: 0.14, h: 0.3, kind: 'coal', back: 0.12, gw: 0.66, gh: 0.6, seed: 2 }); f.position.set(0, 0.27, 0.14); g.add(f);
        coalPile(g, 10, 0, 0.3, 0.13, 0.2, 0.04, 0.025, 5, 0.04);
      }
      // 바닥돌과 놋쇠 펜더
      g.add(B(1.75, 0.03, 0.5, mc, 0, 0.015, 0.25));
      g.add(rod([-0.7, 0.07, 0.48], [0.7, 0.07, 0.48], 0.012, 0.012, C.brass));
      [-0.7, 0.7].forEach((x) => g.add(rod([x, 0.07, 0.48], [x, 0.07, 0.24], 0.012, 0.012, C.brass)));
      g.add(B(1.42, 0.04, 0.01, C.brass, 0, 0.05, 0.48, { t: 0.003 }));
      return g;
    }
  }

  // ---------- 문 ----------
  R('library-door', {
    name: '서재 복도 문(두 짝)', room: '방1 서재 남벽', kind: 'wall', size: [2.12, 3.18, 0.15],
    mat: '흑호두나무 4패널 문짝 두 짝, 놋쇠 손잡이와 열쇠 구멍 덮개',
    src: '1장 서재 복도 쪽 문 하나 / 3장 "서재 문을 부수고 들어감" / 미주 평면도 문 틈 약 2.1m(x1.55~3.68)',
    role: '장치(열쇠 없는 자물쇠, 부서진 문설주)',
    desc: '평면도의 넓은 문 틈에 맞춘 두 짝 문(개구부 1.6×2.75m). 오른짝에 열쇠 구멍(열쇠는 범인이 가져감). 상태: o.open 이면 두 짝이 방 안으로 열리고, o.forced 이면 자물쇠 쪽 문설주가 쪼개져 오른짝이 살짝 벌어진다.',
    build: (o) => {
      const g = casing(1.6, 2.75, C.walnut, { cw: 0.25, cap: true });
      g.add(B(1.6, 2.75, 0.004, 0x17130f, 0, 1.375, 0.002, { ink: false }));
      [-1, 1].forEach((s) => {
        const piv = new THREE.Group(); piv.position.set(s * 0.8, 0, 0.03);
        const leaf = doorLeaf(0.8, 2.74, C.walnut, { panel: C.walnutL, rows: [0.1, 0.4, 0.47, 0.94] });
        leaf.scale.x = -s; // 경첩이 바깥쪽
        piv.add(leaf);
        if (s > 0) doorKnobs(piv, -0.72, 1.02, 0.05);
        else { piv.add(B(0.012, 0.12, 0.012, C.brass, 0.75, 2.6, 0.03, { t: 0.002 })); piv.add(B(0.012, 0.12, 0.012, C.brass, 0.75, 0.14, 0.03, { t: 0.002 })); }
        if (o.open) piv.rotation.y = s * 1.25;
        else if (o.forced && s > 0) piv.rotation.y = 0.12;
        g.add(piv);
      });
      if (o.forced) {
        const r = rng(9);
        for (let i = 0; i < 5; i++) g.add(B(0.012, 0.08 + r() * 0.12, 0.01, 0xc9a271, 0.02 + r() * 0.04, 0.92 + r() * 0.25, 0.07, { rz: (r() - 0.5) * 0.8, t: 0.002 }));
      }
      return g;
    },
  });

  R('bedroom-door', {
    name: '침실 복도 문(안에서 잠김)', room: '방1 침실 서벽', kind: 'wall', size: [1.3, 3.06, 0.15],
    mat: '흑호두나무 4패널 문, 놋쇠 빗장과 손잡이',
    src: '1장 "the bedroom has another door … into the hall", 안에서 잠겨 있었음 / 미주 평면도 침실 서벽 아래쪽',
    role: '장치(밀실이 아님을 보여 주는 안쪽 빗장)',
    desc: '침실 서쪽 벽 아래쪽(통로 입구와 같은 벽)에 있는 복도 문. 방 안쪽(+z)이 보이는 면. 상태: o.bolted(기본) 이면 안쪽 빗장이 걸리고 열쇠가 안쪽에 꽂혀 있다. o.open 이면 방 안으로 열린다.',
    build: (o) => {
      const g = casing(0.9, 2.7, C.walnut, { cw: 0.2, cap: true });
      g.add(B(0.9, 2.7, 0.004, 0x17130f, 0, 1.35, 0.002, { ink: false }));
      const piv = new THREE.Group(); piv.position.set(-0.45, 0, 0.03);
      piv.add(doorLeaf(0.9, 2.69, C.walnut, { panel: C.walnutL }));
      doorKnobs(piv, 0.8, 1.02, 0.05);
      const bolted = o.bolted !== false && !o.open;
      piv.add(B(0.12, 0.035, 0.012, C.brass, 0.78, 1.5, 0.032, { t: 0.002 }));
      piv.add(B(0.05, 0.012, 0.016, C.brassD, bolted ? 0.86 : 0.8, 1.5, 0.042, { t: 0.002 }));
      if (bolted) g.add(B(0.03, 0.05, 0.03, C.brass, 0.47, 1.5, 0.05, { t: 0.002 }));
      if (o.key !== false) { piv.add(B(0.006, 0.006, 0.05, C.iron, 0.8, 0.92, 0.05, { t: 0.001 })); piv.add(torus(0.014, 0.003, C.iron, 0.8, 0.92, 0.08, { t: 0.001 })); }
      if (o.open) piv.rotation.y = -1.3;
      g.add(piv);
      return g;
    },
  });

  R('sash-window', {
    name: '저택 내리닫이창과 커튼', room: '방1 서재·침실, 방3', kind: 'wall', size: [2.1, 3.45, 0.3],
    mat: '흑호두나무 창틀, 2×1 유리 내리닫이창, 무거운 렙 커튼, 레이스 속커튼, 금박 커튼 상자',
    src: '미주 평면도 서재 북벽 창 2개·침실 북벽 2개·동벽 3개 / 1장 처음 들어가면 어두운 서재 / 형태는 고증 추정',
    role: '분위기(낮의 채광, 아침의 닫힌 덧문)',
    desc: '개구부 1.2×2.5m, 창턱 높이 0.6m. 상태: o.color 커튼 색(기본 진한 올리브), o.closed 커튼을 침, o.shutters 실내 접이 덧문을 닫음, o.night 바깥이 밤.',
    build: (o) => {
      const g = new THREE.Group(), cc = o.color || 0x4a4a2c;
      add(g, sashes(1.2, 2.5, 0.6, C.walnut, { night: o.night, cols: 2, rows: 1 }));
      add(g, casing(1.2, 2.5, C.walnut, { cw: 0.17, plinth: false }));
      g.children[g.children.length - 1].position.y = 0.6;
      g.add(B(1.62, 0.035, 0.14, C.walnut, 0, 0.6, 0.07));
      g.add(B(1.4, 0.12, 0.03, C.walnut, 0, 0.52, 0.015));
      if (o.shutters) [-1, 1].forEach((s) => {
        const d = doorLeaf(0.6, 2.46, C.walnutL, { th: 0.025, cols: 1, rows: [0.05, 0.47, 0.53, 0.95] });
        d.position.set(s < 0 ? -0.6 : 0, 0.62, 0.1); g.add(d);
      });
      g.add(B(1.25, 2.3, 0.006, null, -0.0, 1.95, 0.095, { mat: glass(C.lace, 0.45), ink: false, shadow: false }));
      if (o.closed) {
        add(g, drape(-0.98, 0.98, 3.22, 0.02, cc, { n: 6, z: 0.17 }), drape(0, 0.98, 3.22, 0.02, cc, { n: 6, z: 0.17 }));
      } else {
        add(g, drape(-1.0, 0.42, 3.22, 0.02, cc, { n: 4, z: 0.17, tieY: 1.0, tieX: -0.86, flare: -0.02 }));
        add(g, drape(0.58, 0.42, 3.22, 0.02, cc, { n: 4, z: 0.17, tieY: 1.0, tieX: 0.86, flare: 0.02 }));
      }
      // 금박 커튼 상자(람브르캥)
      g.add(B(2.1, 0.2, 0.26, C.gilt, 0, 3.35, 0.13));
      g.add(B(2.02, 0.14, 0.03, cc, 0, 3.18, 0.27));
      for (let i = 0; i < 9; i++) g.add(Ba(0.018, C.gilt, -0.96 + i * 0.24, 3.1, 0.28, { t: 0.002 }));
      return g;
    },
  });

  R('gasolier', {
    name: '가스 샹들리에', room: '방1 서재·침실, 방2 객실', kind: 'floor', size: [0.74, 1.48, 0.74],
    mat: '주물 놋쇠 몸통과 S자 팔 4개, 에칭 유리 갓, 박쥐날개 가스 버너',
    src: '1장·8장 침실의 샹들리에(chandelier) / 2장 가스 분출구 하나만 켠 객실 / 형태는 1870년대 가스 기구 고증',
    role: '조명',
    desc: '천장 장식 원판에 다는 4등 가스 샹들리에. 밑면이 y=0 이고 위 끝이 천장(서재 천장 3.8m면 밑면을 2.3m에). 상태: o.lit=false 면 불이 꺼짐, o.crystal 이면 객실용 크리스털 장식, o.one 이면 한 등만 켬(객실의 밤).',
    build: (o) => {
      const g = new THREE.Group(), lit = o.lit !== false;
      g.add(lathe([[0.02, 1.44], [0.09, 1.46], [0.1, 1.48], [0.06, 1.5], [0, 1.5]], C.brass, 0, 0, 0));
      g.add(rod([0, 0.6, 0], [0, 1.45, 0], 0.012, 0.012, C.brass));
      [0.85, 1.15].forEach((y) => g.add(lathe([[0.012, y - 0.03], [0.035, y], [0.012, y + 0.03]], C.brass, 0, 0, 0)));
      g.add(lathe([[0, 0.02], [0.015, 0.04], [0.02, 0.12], [0.05, 0.22], [0.085, 0.36], [0.08, 0.44], [0.05, 0.5], [0.06, 0.56], [0.03, 0.62], [0.012, 0.64]], C.brass, 0, 0, 0));
      g.add(torus(0.09, 0.012, C.brassD, 0, 0.44, 0, { rx: PI / 2, t: 0.004 }));
      for (let i = 0; i < 4; i++) {
        const a = i * PI / 2 + PI / 4, cx = Math.cos(a), cz = Math.sin(a), P = (r, y) => [cx * r, y, cz * r];
        g.add(tube([P(0.07, 0.46), P(0.18, 0.4), P(0.3, 0.33), P(0.39, 0.36), P(0.42, 0.44)], 0.011, C.brass, { t: 0.004 }));
        g.add(tube([P(0.12, 0.5), P(0.2, 0.56), P(0.24, 0.5), P(0.2, 0.44)], 0.005, C.brassD, { t: 0.003 }));
        g.add(B(0.03, 0.012, 0.012, C.brassD, cx * 0.25, 0.345, cz * 0.25, { ry: -a, t: 0.002 }));
        g.add(Cy(0.022, 0.012, 0.035, C.brass, cx * 0.42, 0.46, cz * 0.42, { t: 0.003 }));
        g.add(lathe([[0.03, 0], [0.05, 0.02], [0.072, 0.07], [0.07, 0.11], [0.05, 0.15], [0.054, 0.16]], null, cx * 0.42, 0.475, cz * 0.42,
          { mat: T.mat(0xf2ede0, { transparent: true, opacity: 0.58, side: THREE.DoubleSide, depthWrite: false }), ink: false }));
        if (lit && (!o.one || i === 0)) g.add(gasFlame(cx * 0.42, 0.54, cz * 0.42, 1.2));
        if (o.crystal) for (let k = 0; k < 3; k++) {
          const b = (a + (k - 1) * 0.26), r = 0.24;
          g.add(mesh(new THREE.OctahedronGeometry(0.014, 0), null, Math.cos(b) * r, 0.2 - k % 2 * 0.03, Math.sin(b) * r, { mat: glass(0xeef6ff, 0.6), ink: false }));
          g.add(rod([Math.cos(b) * r, 0.22, Math.sin(b) * r], [Math.cos(b) * 0.09, 0.34, Math.sin(b) * 0.09], 0.0015, 0.0015, C.brass, { ink: false }));
        }
      }
      return g;
    },
  });

  R('passage-doorway', {
    name: '통로 입구(서재 동벽)', room: '방1 서재–통로', kind: 'wall', size: [1.51, 2.92, 0.22],
    mat: '흑호두나무 문틀, 백대리석 문턱, 초록 벨벳 문커튼(포르티에르)',
    src: '1장 좁은 통로(passageway), 문턱에서 약 1피트 안쪽 카펫이 사수 자리 / 미주 평면도 입구 폭 약 1.07m',
    role: '장치(사수 위치 표식이 되는 문턱)',
    desc: '서재 동쪽 벽(x6.48, z1.70~2.77)의 좁은 통로 입구. 문턱 대리석에서 서재 쪽 30cm가 그라이스가 발을 디뎌 보인 사수 자리. 문커튼은 고증 추정. 상태: o.closed 면 커튼이 입구를 가린다.',
    build: (o) => {
      const g = casing(1.07, 2.7, C.walnut, { cw: 0.22 });
      g.add(B(1.07, 2.7, 0.004, 0x1a1511, 0, 1.35, 0.002, { ink: false }));
      g.add(B(1.07, 0.02, 0.14, C.marbleW, 0, 0.01, 0.07));
      g.add(rod([-0.62, 2.62, 0.13], [0.62, 2.62, 0.13], 0.012, 0.012, C.brass));
      [-0.64, 0.64].forEach((x) => g.add(Ba(0.022, C.brass, x, 2.62, 0.13, { t: 0.002 })));
      if (o.closed) add(g, drape(-0.56, 1.12, 2.6, 0.02, C.green, { n: 7, z: 0.15 }));
      else add(g, drape(0.24, 0.36, 2.6, 0.02, C.green, { n: 4, z: 0.15, tieY: 1.0, tieX: 0.5, flare: 0.02 }));
      return g;
    },
  });

  R('wine-closet', {
    name: '통로 와인 벽장', room: '방1 통로', kind: 'floor', size: [0.84, 2.4, 0.53],
    mat: '흑호두나무 붙박이장, 초록 유리 와인병, 커트 글라스 잔',
    src: '1장 "wine closet" / 3장 하웰이 셰리 디캔터와 잔을 이 벽장에서 가져옴',
    role: '단서(잔이 두 개 비어 있는 선반)',
    desc: '통로 북쪽 칸(x6.53~7.33)에 붙박은 와인장. 상태: o.open 이면 두 문이 열려 와인병 선반과 잔 선반이 보이고, 잔 두 개 자리와 디캔터 자리가 비어 있다.',
    build: (o) => {
      const g = new THREE.Group(), W = 0.8, H = 2.3, D = 0.5;
      g.add(B(0.03, H, D, C.walnut, -W / 2 + 0.015, H / 2, 0), B(0.03, H, D, C.walnut, W / 2 - 0.015, H / 2, 0));
      g.add(B(W, 0.08, D, C.walnutD, 0, 0.04, 0));
      g.add(B(W - 0.06, H, 0.012, C.walnutD, 0, H / 2, -D / 2 + 0.006));
      g.add(B(0.84, 0.1, 0.53, C.walnutD, 0, 2.35, 0.015));
      [0.5, 0.95, 1.4, 1.85].forEach((y) => g.add(B(W - 0.06, 0.02, D - 0.04, C.walnutL, 0, y, 0, { edges: false })));
      if (o.open) {
        for (let i = 0; i < 4; i++) g.add(lathe([[0.035, 0], [0.036, 0.2], [0.012, 0.26], [0.012, 0.3], [0, 0.3]], 0x23361f, -0.27 + i * 0.12, 0.51, -0.05, { t: 0.003 }));
        for (let i = 0; i < 3; i++) g.add(lathe([[0.04, 0], [0.04, 0.18], [0.014, 0.24], [0.016, 0.28], [0, 0.28]], 0x4a2a12, -0.22 + i * 0.16, 0.96, -0.05, { t: 0.003 }));
        for (let i = 0; i < 6; i++) {
          if (i === 2 || i === 3) continue; // 하웰과 고인이 쓴 두 잔 자리
          g.add(lathe([[0.025, 0], [0.025, 0.004], [0.004, 0.01], [0.004, 0.06], [0.02, 0.07], [0.028, 0.11], [0.026, 0.12]], null, -0.3 + i * 0.12, 1.41, 0.05, { mat: glass(), ink: false }));
        }
        g.add(B(0.1, 0.004, 0.1, 0xb9aa8a, -0.3 + 0.12 * 2.5, 1.412, 0.05, { ink: false }));
      }
      [-1, 1].forEach((s) => {
        const piv = new THREE.Group(); piv.position.set(s * W / 2, 0.08, D / 2 + 0.015);
        const leaf = doorLeaf(0.39, 2.2, C.walnut, { th: 0.03, cols: 1, panel: C.walnutL, rows: [0.06, 0.45, 0.52, 0.95] });
        leaf.scale.x = -s; piv.add(leaf);
        piv.add(Ba(0.016, C.brass, -s * 0.35, 1.0, 0.025, { t: 0.002 }));
        if (o.open) piv.rotation.y = s * 1.7;
        g.add(piv);
      });
      g.add(B(0.02, 0.05, 0.01, C.brass, 0.03, 1.13, D / 2 + 0.035, { t: 0.002 }));
      return g;
    },
  });

  R('clothes-closet', {
    name: '통로 옷장', room: '방1 통로', kind: 'floor', size: [0.75, 2.4, 0.62],
    mat: '흑호두나무 붙박이장, 검은 모직 프록코트, 실크 모자',
    src: '1장 "clothes closet"',
    role: '분위기(동선 가림)',
    desc: '통로 남쪽 칸(x6.53~7.23)에 붙박은 옷장. 상태: o.open 이면 문이 열려 프록코트·실내 가운·실크 모자·장화가 보인다.',
    build: (o) => {
      const g = new THREE.Group(), W = 0.72, H = 2.3, D = 0.6;
      g.add(B(0.03, H, D, C.walnut, -W / 2 + 0.015, H / 2, 0), B(0.03, H, D, C.walnut, W / 2 - 0.015, H / 2, 0));
      g.add(B(W, 0.08, D, C.walnutD, 0, 0.04, 0), B(W - 0.06, H, 0.012, C.walnutD, 0, H / 2, -D / 2 + 0.006));
      g.add(B(0.75, 0.1, 0.62, C.walnutD, 0, 2.35, 0.01));
      g.add(B(W - 0.06, 0.02, D - 0.04, C.walnutL, 0, 1.95, 0, { edges: false }));
      g.add(rod([-0.33, 1.82, 0], [0.33, 1.82, 0], 0.01, 0.01, C.brass));
      if (o.open) {
        g.add(B(0.42, 0.95, 0.12, 0x1f2126, -0.12, 1.3, 0.0, { rz: 0.02 }));
        g.add(B(0.38, 1.1, 0.1, 0x6a2a2a, 0.13, 1.25, 0.02, { rz: -0.02 }));
        g.add(lathe([[0.1, 0], [0.105, 0.01], [0.075, 0.012], [0.072, 0.16], [0.078, 0.17], [0, 0.17]], 0x111114, -0.1, 1.96, 0));
        g.add(B(0.2, 0.17, 0.2, 0x8a6a4a, 0.16, 2.045, 0));
        [-0.08, 0.08].forEach((x) => g.add(B(0.09, 0.3, 0.25, 0x18161a, x, 0.23, 0.05)));
      }
      const piv = new THREE.Group(); piv.position.set(-W / 2, 0.08, D / 2 + 0.015);
      piv.add(doorLeaf(0.72, 2.2, C.walnut, { th: 0.03, cols: 1, panel: C.walnutL, rows: [0.06, 0.45, 0.52, 0.95] }));
      piv.add(Ba(0.017, C.brass, 0.66, 1.0, 0.025, { t: 0.002 }));
      if (o.open) piv.rotation.y = -1.6;
      g.add(piv);
      return g;
    },
  });

  R('set-washstand', {
    name: '통로 고정식 세면대', room: '방1 통로', kind: 'floor', size: [0.72, 1.18, 0.52],
    mat: '흰 대리석 상판과 등판, 매립 자기 세면볼, 니켈 수도꼭지(크로톤 수도), 흑호두나무 장',
    src: '1장 "washing apparatus" / 1870년대 뉴욕 저택의 고정식 세면대(set bowl)는 고증',
    role: '분위기',
    desc: '통로 남쪽(x7.25~7.93)에 붙인 수도 세면대. 대리석 상판에 둥근 볼이 묻혀 있고 냉·온수 꼭지가 있다.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(0.68, 0.74, 0.48, C.walnut, 0, 0.41, 0));
      g.add(B(0.7, 0.04, 0.5, C.walnutD, 0, 0.02, 0));
      [-0.165, 0.165].forEach((x, i) => {
        const d = doorLeaf(0.3, 0.6, C.walnut, { th: 0.02, cols: 1, single: true, rows: [0.1, 0, 0, 0.9], panel: C.walnutL });
        d.position.set(x - 0.15, 0.1, 0.245); g.add(d);
        g.add(Ba(0.012, C.brass, x + (i ? -0.11 : 0.11), 0.6, 0.27, { t: 0.002 }));
      });
      g.add(B(0.72, 0.035, 0.52, C.marbleW, 0, 0.8, 0));
      g.add(mesh(new THREE.CircleGeometry(0.16, 28), C.sheet, 0, 0.8185, 0.04, { rx: -PI / 2, ink: false }));
      g.add(torus(0.16, 0.008, 0xf4f2ec, 0, 0.82, 0.04, { rx: PI / 2, t: 0.002 }));
      g.add(Cy(0.015, 0.015, 0.003, C.nickel, 0, 0.82, 0.04, { t: 0.001 }));
      g.add(B(0.72, 0.36, 0.025, C.marbleW, 0, 0.995, -0.248));
      g.add(B(0.72, 0.03, 0.06, C.marbleW, 0, 1.165, -0.23));
      [-0.12, 0.12].forEach((x) => {
        g.add(rod([x, 0.82, -0.2], [x, 0.9, -0.2], 0.01, 0.01, C.nickel, { t: 0.002 }));
        g.add(rod([x, 0.9, -0.2], [x * 0.5, 0.9, -0.12], 0.008, 0.007, C.nickel, { t: 0.002 }));
        g.add(B(0.05, 0.012, 0.012, C.nickel, x, 0.92, -0.2, { t: 0.002 }));
        g.add(Cy(0.012, 0.012, 0.006, 0xf4f2ec, x, 0.93, -0.2, { t: 0.001 }));
      });
      g.add(B(0.1, 0.02, 0.07, 0xf4f2ec, 0.24, 0.83, -0.12, { t: 0.002 }));
      return g;
    },
  });

  R('towel-rack', {
    name: '통로 수건걸이', room: '방1 통로', kind: 'wall', size: [0.62, 0.5, 0.13],
    mat: '흑호두나무 벽걸이 막대, 붉은 줄무늬 리넨 수건',
    src: '1장 "towel-rack"',
    role: '분위기',
    desc: '통로 북쪽 벽에 다는 수건걸이(중심 높이 약 1.3m). 위 막대에 리넨 수건 한 장이 걸려 있다.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(0.6, 0.06, 0.02, C.walnut, 0, 1.47, 0.01));
      [-0.28, 0.28].forEach((x) => g.add(turned(0.11, 0.018, C.walnut, x, 1.42, 0.01, BALUSTER, { rx: PI / 2 })));
      g.add(rod([-0.3, 1.43, 0.11], [0.3, 1.43, 0.11], 0.012, 0.012, C.walnutL));
      g.add(rod([-0.28, 1.32, 0.07], [0.28, 1.32, 0.07], 0.01, 0.01, C.walnutL));
      const t = tex('towel', 64, 128, (x, w, h) => {
        x.fillStyle = '#f1ede3'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#9a3a32'; x.fillRect(0, h - 22, w, 6); x.fillRect(0, h - 12, w, 3);
        x.strokeStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < w; i += 4) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); }
      });
      g.add(sheet(0.36, 0.44, t, 0.02, 1.21, 0.125));
      g.add(sheet(0.36, 0.2, t, 0.02, 1.33, 0.095, { rx: 0.25 }));
      return g;
    },
  });

  // 환기구 격자(무쇠, 고딕 구멍 무늬). 중심 높이 y
  function register(g, w, h, y, z, open) {
    g.add(B(w + 0.04, h + 0.04, 0.012, C.greyD, 0, y, z + 0.006, { edges: false }));
    g.add(B(w, h, 0.004, open ? 0x0b0a09 : 0x3d3a36, 0, y, z + 0.013, { ink: false }));
    const s = new THREE.Shape(); s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.lineTo(-w / 2, -h / 2);
    const nx = Math.max(3, Math.round(w / 0.07)), ny = Math.max(2, Math.round(h / 0.07));
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const cx = -w / 2 + (i + 0.5) * w / nx, cy = -h / 2 + (j + 0.5) * h / ny, r = Math.min(w / nx, h / ny) * 0.36;
      const p = new THREE.Path(); p.absarc(cx, cy, r, 0, PI * 2, true); s.holes.push(p);
    }
    g.add(ext(s, 0.008, C.iron, 0, y, z + 0.02, { edges: false, cs: 8 }));
    g.add(B(0.03, 0.02, 0.02, C.iron, w * 0.3, y - h / 2 - 0.03, z + 0.02, { t: 0.002 }));
  }
  R('passage-ventilator', {
    name: '통로 환기구 격자', room: '방1 통로 북벽 높은 곳', kind: 'wall', size: [0.42, 0.33, 0.03],
    mat: '무쇠 주물 격자(구멍 무늬), 그을음 자국',
    src: '38장 집을 위로 관통하는 환기 통로가 침실과 서재를 잇는 통로(passageway)로 열려 있음',
    role: '단서(위층 손님방 벽장과 이어짐)',
    desc: '통로 북벽 천장 가까이(중심 높이 3.35m)의 환기 격자. 3층 손님방 벽장의 격자와 같은 통로로 이어진다. 상태: o.open=false 면 안쪽 덧판이 닫혀 회색으로 보인다.',
    build: (o) => {
      const g = new THREE.Group();
      register(g, 0.38, 0.28, 3.35, 0, o.open !== false);
      return g;
    },
  });

  R('half-tester-bed', {
    name: '커튼 친 반닫집 침대', room: '방1 침실', kind: 'floor', size: [1.86, 3.0, 2.12],
    mat: '흑호두나무 르네상스 리바이벌 침대, 진홍 다마스크 커튼, 흰 마르세유 누비 이불',
    src: '1장 무거운 커튼을 친 침대, 시신은 침대 위 / 미주 평면도 침대 4번(1.7×2.0m, 머리를 남벽에)',
    role: '분위기(시신을 옮긴 자리, 동선 가림)',
    desc: '머리를 남쪽 벽에 대고(뒤 −z가 머리, 앞 +z가 발치) 놓는 반닫집 침대. 상태: o.closed 면 머리 쪽 커튼을 침대 옆으로 내려 친다.',
    build: (o) => {
      const g = new THREE.Group(), hz = -1.0;
      [-1, 1].forEach((s) => {
        g.add(B(0.1, 2.62, 0.1, C.walnut, s * 0.82, 1.31, hz));
        g.add(Ba(0.05, C.walnutD, s * 0.82, 0.05, hz));
        g.add(B(0.1, 1.0, 0.1, C.walnut, s * 0.82, 0.5, 0.98));
        g.add(Ba(0.05, C.walnut, s * 0.82, 1.04, 0.98));
        g.add(B(0.06, 0.24, 1.9, C.walnut, s * 0.82, 0.42, 0));
      });
      g.add(B(1.55, 1.3, 0.05, C.walnutL, 0, 1.25, hz));
      g.add(ext(shape([[-0.78, 0], [0.78, 0], [0.62, 0.18], [0.2, 0.22], [0, 0.34], [-0.2, 0.22], [-0.62, 0.18]]), 0.06, C.walnut, 0, 1.9, hz));
      g.add(B(1.55, 0.36, 0.04, C.walnutL, 0, 2.42, hz));
      g.add(B(1.55, 0.55, 0.05, C.walnutL, 0, 0.62, 0.98));
      g.add(B(1.62, 0.08, 0.08, C.walnut, 0, 0.94, 0.98));
      // 닫집(테스터)
      g.add(B(1.8, 0.2, 0.78, C.walnut, 0, 2.7, hz + 0.36));
      g.add(B(1.86, 0.08, 0.82, C.walnutD, 0, 2.84, hz + 0.36));
      g.add(B(1.82, 0.14, 0.02, C.crimsonD, 0, 2.53, hz + 0.76));
      for (let i = 0; i < 12; i++) g.add(B(0.02, 0.05, 0.01, C.gilt, -0.83 + i * 0.15, 2.44, hz + 0.775, { ink: false }));
      // 매트리스와 침구
      g.add(B(1.6, 0.25, 1.92, 0xd9d2c0, 0, 0.62, 0));
      g.add(B(1.66, 0.06, 1.55, C.sheet, 0, 0.775, 0.17));
      g.add(Cy(0.11, 0.11, 1.5, C.linen, 0, 0.82, hz + 0.18, { rz: PI / 2 }));
      [-0.38, 0.38].forEach((x) => g.add(B(0.6, 0.12, 0.38, 0xf4f1e8, x, 0.9, hz + 0.42, { rx: -0.25 })));
      // 커튼
      [-1, 1].forEach((s) => {
        const xs = s * 0.9;
        if (o.closed) {
          for (let i = 0; i < 6; i++) g.add(rod([xs, 0.02, hz + 0.05 + i * 0.12], [xs, 2.6, hz + 0.05 + i * 0.12], 0.07, 0.065, C.crimson, { seg: 10 }));
        } else {
          for (let i = 0; i < 3; i++) {
            const z0 = hz + 0.62 + i * 0.05;
            g.add(rod([xs, 1.0, hz + 0.64], [xs, 2.6, z0 - 0.05 - i * 0.04], 0.04, 0.07, C.crimson, { seg: 10 }));
            g.add(rod([xs + s * 0.02, 0.02, hz + 0.6 + i * 0.07], [xs, 1.0, hz + 0.64], 0.08, 0.04, C.crimson, { seg: 10 }));
          }
          g.add(torus(0.06, 0.012, C.gilt, xs, 1.0, hz + 0.64, { ry: PI / 2, t: 0.003 }));
        }
      });
      return g;
    },
  });

  R('shaving-stand', {
    name: '면도대(권총 서랍)', room: '방1 침실', kind: 'floor', size: [0.85, 1.6, 0.52],
    mat: '흑호두나무 서랍장, 흰 대리석 상판, 회전 면도 거울, 놋쇠 열쇠 구멍 덮개',
    src: '5장 "shaving table" 맨 위 서랍, 벨벳 케이스와 탄약 상자(box of cartridges), 서랍은 잠겼고 열쇠는 꽂힌 채 / 미주 평면도 5번(침대 오른쪽, 남벽)',
    role: '장치(잠긴 서랍과 꽂힌 열쇠)',
    desc: '침대 머리맡 오른쪽, 남벽에 붙인 면도대. 맨 위 서랍에 권총 케이스. 상태: o.key(기본) 열쇠가 꽂혀 있음, o.open 이면 맨 위 서랍이 당겨져 벨벳 케이스(o.empty 면 빈 케이스)가 보인다.',
    build: (o) => {
      const g = new THREE.Group();
      g.add(B(0.84, 0.08, 0.5, C.walnutD, 0, 0.04, 0));
      g.add(B(0.8, 0.8, 0.46, C.walnut, 0, 0.48, 0));
      g.add(B(0.85, 0.03, 0.52, C.marbleW, 0, 0.895, 0));
      [[0.36, 0.22], [0.6, 0.22]].forEach(([y, h]) => {
        g.add(B(0.74, h - 0.02, 0.02, C.walnutL, 0, y, 0.24));
        [-0.22, 0.22].forEach((x) => g.add(Ba(0.016, C.walnutD, x, y, 0.26, { t: 0.002 })));
      });
      const dz = o.open ? 0.3 : 0;
      const top = new THREE.Group(); top.position.z = dz; g.add(top);
      top.add(B(0.74, 0.13, 0.02, C.walnutL, 0, 0.8, 0.24));
      [-0.22, 0.22].forEach((x) => top.add(Ba(0.016, C.walnutD, x, 0.8, 0.26, { t: 0.002 })));
      top.add(B(0.03, 0.04, 0.004, C.brass, 0, 0.8, 0.252, { t: 0.001 }));
      top.add(B(0.006, 0.016, 0.003, 0x0a0a0a, 0, 0.8, 0.255, { ink: false }));
      if (o.key !== false) {
        top.add(B(0.006, 0.006, 0.04, C.iron, 0, 0.8, 0.27, { t: 0.001 }));
        top.add(torus(0.013, 0.003, C.iron, 0, 0.8, 0.3, { t: 0.001 }));
      }
      if (o.open) {
        top.add(B(0.012, 0.11, 0.42, C.walnutL, -0.35, 0.8, 0.02), B(0.012, 0.11, 0.42, C.walnutL, 0.35, 0.8, 0.02));
        top.add(B(0.7, 0.01, 0.42, C.walnutL, 0, 0.745, 0.02));
        const pc = buildPistolCase({ open: true, empty: o.empty }); pc.position.set(-0.08, 0.75, 0.03); top.add(pc);
      }
      // 면도 거울
      [-0.22, 0.22].forEach((x) => g.add(turned(0.5, 0.018, C.walnut, x, 0.91, -0.1, BALUSTER)));
      const m = new THREE.Group(); m.position.set(0, 1.28, -0.1); m.rotation.x = -0.12; g.add(m);
      m.add(B(0.4, 0.5, 0.03, C.walnut, 0, 0, 0));
      m.add(B(0.33, 0.43, 0.004, 0xb9c7cc, 0, 0, 0.017, { ink: false }));
      m.add(ext(shape([[-0.12, 0], [0.12, 0], [0.04, 0.05], [0, 0.07], [-0.04, 0.05]]), 0.03, C.walnut, 0, 0.25, 0));
      [-0.22, 0.22].forEach((x) => g.add(Ba(0.016, C.brass, x, 1.28, -0.1, { t: 0.002 })));
      g.add(lathe([[0.035, 0], [0.04, 0.08], [0.038, 0.09], [0, 0.09]], 0xf3f0e8, 0.3, 0.91, 0.1, { t: 0.002 }));
      g.add(Cy(0.012, 0.016, 0.06, C.bronze, 0.3, 1.03, 0.1, { t: 0.002 }));
      g.add(Cy(0.016, 0.006, 0.05, 0xd8c8a8, 0.3, 1.085, 0.1, { t: 0.002 }));
      return g;
    },
  });

  R('hall-gas-fixture', {
    name: '2층 복도 가스등(세공 장식)', room: '방1 2층 복도', kind: 'wall', size: [0.19, 0.43, 0.45],
    mat: '주물 놋쇠 벽등, 투각 세공(필리그리) 바구니, 에칭 유리 갓, 운모 연기받이',
    src: '38장 "the filagree work of the gas-fixture in the second hall" — 하웰이 열쇠를 끼워 둔 곳 / 2장 복도 가스등',
    role: '단서(열쇠 은닉처)',
    desc: '복도 북벽(서재 남벽 바깥)에 다는 외팔 가스 벽등. 받침 둘레의 투각 바구니 사이에 열쇠가 들어갈 틈이 있다. 상태: o.key 이면 바구니 속에 손잡이 부러진 열쇠, o.lit=false 면 꺼짐(하인이 밤 10시에 끔). 다른 방 벽등으로도 쓴다.',
    build: (o) => {
      const g = new THREE.Group(), y = 1.85;
      g.add(lathe([[0.07, 0], [0.065, 0.012], [0.03, 0.02], [0.015, 0.04], [0, 0.04]], C.brass, 0, y, 0, { rx: PI / 2 }));
      g.add(tube([[0, y, 0.03], [0, y, 0.2], [0, y + 0.02, 0.32], [0, y + 0.1, 0.38]], 0.011, C.brass, { t: 0.003 }));
      // 투각 바구니: 고리 셋과 세로살
      [0.07, 0.12, 0.17].forEach((zz, i) => g.add(torus(0.045 - i * 0.006, 0.004, C.brass, 0, y, zz, { t: 0.0015 })));
      for (let k = 0; k < 8; k++) {
        const a = k * PI / 4;
        g.add(rod([Math.cos(a) * 0.045, y + Math.sin(a) * 0.045, 0.07], [Math.cos(a) * 0.033, y + Math.sin(a) * 0.033, 0.17], 0.003, 0.003, C.brass, { t: 0.0012 }));
      }
      [-1, 1].forEach((s) => g.add(tube([[0, y - 0.01, 0.06], [s * 0.06, y - 0.06, 0.1], [s * 0.09, y - 0.02, 0.14], [s * 0.06, y + 0.02, 0.13]], 0.005, C.brassD, { t: 0.002 })));
      g.add(B(0.03, 0.012, 0.012, C.brassD, 0, y + 0.01, 0.26, { t: 0.002 }));
      g.add(Ba(0.009, C.brassD, 0.02, y + 0.01, 0.26, { t: 0.002 }));
      g.add(Cy(0.024, 0.013, 0.035, C.brass, 0, y + 0.11, 0.38, { t: 0.003 }));
      g.add(lathe([[0.03, 0], [0.05, 0.02], [0.074, 0.07], [0.072, 0.11], [0.05, 0.15], [0.055, 0.16]], null, 0, y + 0.125, 0.38,
        { mat: T.mat(0xf2ede0, { transparent: true, opacity: 0.58, side: THREE.DoubleSide, depthWrite: false }), ink: false }));
      if (o.lit !== false) g.add(gasFlame(0, y + 0.19, 0.38, 1.2));
      g.add(rod([0, y + 0.29, 0.38], [0, y + 0.36, 0.38], 0.003, 0.003, C.brass, { t: 0.001 }));
      g.add(lathe([[0, 0], [0.06, 0], [0.04, 0.025], [0, 0.03]], 0xd9c48a, 0, y + 0.29, 0.38, { t: 0.002 }));
      if (o.key) {
        g.add(B(0.006, 0.006, 0.07, C.iron, 0.012, y - 0.008, 0.12, { t: 0.001 }));
        g.add(torus(0.012, 0.003, C.iron, 0.012, y - 0.008, 0.165, { arc: PI * 1.2, t: 0.001 }));
      }
      return g;
    },
  });

  // ---------------------------------------------------------------- 방 1 단서(손 소품)
  // 원고 용지: 정사각형에 가까운 편지 크기(8×10인치=0.203×0.254m) 괘선지. 위 여백 25mm에 제조사 스탬프, 괘선 간격 8mm.
  // kind: 'plain' 고른 선 / 'defect' 7번째 선 희미, 16번째 선 진함(11장 묶음의 결함)
  function ruledPaperTex(kind = 'plain') {
    return tex('ruled-' + kind, 256, 320, (x, w, h) => {
      const mm = h / 254;
      x.fillStyle = '#efe7d0'; x.fillRect(0, 0, w, h);
      const skip = kind === 'defect' ? { 6: 'faint', 15: 'heavy' } : {};
      ruled(x, w, h, 25 * mm, 8 * mm, 'rgba(105,135,180,.5)', skip);
      x.strokeStyle = 'rgba(190,120,120,.45)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(22 * mm, 0); x.lineTo(22 * mm, h); x.stroke();
      // 왼쪽 위 모서리의 돋을새김 제조사 스탬프
      x.strokeStyle = 'rgba(120,110,90,.35)'; x.lineWidth = 1.5; x.beginPath(); x.ellipse(14 * mm, 11 * mm, 9 * mm, 6 * mm, 0, 0, 7); x.stroke();
      x.fillStyle = 'rgba(120,110,90,.35)'; x.font = `${Math.round(4 * mm)}px ${FONT.serif}`; x.textAlign = 'center'; x.fillText('LINEN', 14 * mm, 12.5 * mm);
    });
  }
  // 손글씨 흉내(읽히지 않는 필기 줄)
  function scribble(x, x0, y0, x1, lh, lines, seed, color = 'rgba(30,30,45,.8)') {
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = 1.4;
    for (let l = 0; l < lines; l++) {
      const y = y0 + l * lh, end = x1 - r() * (l % 4 === 3 ? (x1 - x0) * 0.6 : 20);
      x.beginPath(); let px = x0 + (l % 6 === 0 ? 14 : 0); x.moveTo(px, y);
      while (px < end) { const s = 3 + r() * 4; x.quadraticCurveTo(px + s / 2, y - 3 - r() * 6, px + s, y + r() * 2 - 1); px += s; if (r() < 0.12) { px += 5; x.moveTo(px, y); } }
      x.stroke();
    }
  }

  // 권총: 스미스 앤드 웨슨 소형 팁업 리볼버(.32 림파이어). 서 있는 자세로 만든다: 총구 +x, 위 +y, 두께 z.
  // 원점은 실린더 축. 약실 수는 원작대로 7(o.chambers로 바꿀 수 있음).
  // The face is shared by the assembled cylinder and the loose item.
  // Local -Z and +Y correspond to the right and top of this texture.
  function chamberFace(n,smut) {
    return tex('face-'+n+'-'+Number(smut),512,512,(x,w,h)=>{
      const r=rng(62),grad=x.createLinearGradient(20,42,435,512);
      ['#50606b','#8b9599','#627481','#495964'].forEach((s,i)=>grad.addColorStop(i/3,s));
      x.fillStyle=grad;x.fillRect(0,0,w,h);x.lineCap='round';
      for(let i=0;i<230;i++){
        const a=r()*PI*2;
        x.beginPath();x.arc(256,256,r()*255,a,a+.05+r());
        x.strokeStyle=i%3?'#2f35413d':'#d2ddd942';x.lineWidth=.5+r();x.stroke();
      }
      for(let i=0;i<n;i++){
        const a=PI/2+i*PI*2/n, u=256-Math.cos(a)*167.82, v=256-Math.sin(a)*167.82;
        x.beginPath();x.arc(u,v,61,0,2*PI);x.strokeStyle='#c2cbc9';x.lineWidth=5;x.stroke();
        if(!smut||i!==3)continue;
        for(let j=0;j<119;j++){
          const t=1.7+r()*4.2;
          x.beginPath();x.arc(u,v,55+r()*20,t,t+.07+r()*.86);
          x.strokeStyle=j%4?'#130e0a5e':'#37282177';x.lineWidth=.7+r()*5;x.stroke();
        }
        for(let j=0;j<270;j++){
          const t=1.44+r()*4.9,d=59+r()*25;
          x.fillStyle='#130f0da6';x.fillRect(u+d*Math.cos(t),v+d*Math.sin(t),1+r()*3,1+r()*3);
        }
      }
    });
  }
  function cylinderParts(g, o, cx = 0) {
    const n = o.chambers || 7, L = 0.032, Rr = 0.018;
    g.add(Cy(Rr, Rr, L, o.cylColor || C.blued, cx, 0, 0, { rz: PI / 2, seg: 28 }));
    g.add(Cy(0.004, 0.004, L + 0.004, C.steel, cx, 0, 0, { rz: PI / 2, t: 0.0008 }));
    const face=new THREE.Mesh(new THREE.CircleGeometry(Rr,28),T.mat(0xffffff,{map:chamberFace(n,o.smut!==false)}));
    face.rotation.y=PI/2;face.position.set(cx+L/2+.00012,0,0);g.add(face);
    for (let i = 0; i < n; i++) {
      const a = PI / 2 + i * PI * 2 / n, y = Math.sin(a) * 0.0118, z = Math.cos(a) * 0.0118;
      g.add(Cy(0.0041, 0.0041, 0.0015, 0x0b0b0c, cx + L / 2 + 0.0002, y, z, { rz: PI / 2, ink: false, seg: 12 }));
      if (o.loaded !== false) g.add(Ba(0.0036, 0x8b8c8e, cx + L / 2 - 0.0008, y, z, { ink: false }));

      g.add(B(0.004, 0.0016, 0.0016, 0x101418, cx - 0.004, Math.sin(a + PI / n) * Rr, Math.cos(a + PI / n) * Rr, { ink: false }));
    }
    g.add(Cy(0.012, 0.012, 0.003, o.cylColor || C.blued, cx - L / 2 - 0.0015, 0, 0, { rz: PI / 2, seg: n * 2, t: 0.0008 }));
  }
  function buildRevolver(o = {}) {
    const g = new THREE.Group(), fc = o.nickel ? C.nickel : C.blued, bright = 0x7d8a96;
    // 프레임
    g.add(B(0.036, 0.005, 0.016, fc, 0.0, 0.0215, 0));
    g.add(B(0.05, 0.012, 0.02, fc, 0.002, -0.025, 0));
    g.add(B(0.007, 0.05, 0.026, fc, -0.0195, -0.002, 0));
    g.add(B(0.006, 0.036, 0.016, fc, 0.0195, -0.004, 0));
    const grip = shape([[-0.022, -0.018], [-0.008, -0.03], [-0.02, -0.05], [-0.034, -0.066], [-0.05, -0.074], [-0.064, -0.07], [-0.068, -0.058], [-0.058, -0.04], [-0.044, -0.02], [-0.03, -0.008], [-0.022, 0.0]]);
    g.add(ext(grip, 0.018, fc, 0, 0, 0, { edges: true }));
    g.add(ext(shape([[-0.024, -0.02], [-0.014, -0.03], [-0.024, -0.05], [-0.036, -0.062], [-0.05, -0.068], [-0.06, -0.064], [-0.062, -0.056], [-0.054, -0.04], [-0.042, -0.022], [-0.03, -0.012]]), 0.024, C.rosewood, 0, 0, 0));
    [-1, 1].forEach((s) => g.add(Cy(0.003, 0.003, 0.002, C.nickel, -0.04, -0.045, s * 0.0125, { rx: PI / 2, ink: false })));
    // 공이치기(뒤로 굽은 박차)
    g.add(ext(shape([[-0.024, 0.008], [-0.018, 0.012], [-0.022, 0.03], [-0.03, 0.04], [-0.04, 0.042], [-0.036, 0.034], [-0.03, 0.026], [-0.03, 0.01]]), 0.006, fc, 0, 0, 0));
    for (let i = 0; i < 4; i++) g.add(B(0.004, 0.0008, 0.0062, 0x111111, -0.034 + i * 0.002, 0.038 - i * 0.001, 0, { ink: false }));
    // 박차 방아쇠(방아쇠울 없음)
    g.add(ext(shape([[-0.006, -0.031], [0.0, -0.031], [-0.004, -0.044], [-0.009, -0.048], [-0.009, -0.04]]), 0.004, fc, 0, 0, 0));
    // 총신 묶음(경첩이 프레임 위 앞쪽 x0.02, y0.022): 열면 위로 젖혀진다
    const bar = new THREE.Group(); bar.position.set(0.02, 0.022, 0); g.add(bar);
    const bc = o.cleaned === false ? fc : bright;
    bar.add(Cy(0.0066, 0.0066, 0.09, bc, 0.047, -0.01, 0, { rz: PI / 2, seg: 16 }));
    bar.add(B(0.088, 0.0035, 0.004, bc, 0.047, -0.0025, 0));
    bar.add(B(0.003, 0.005, 0.0015, bc, 0.089, 0.0015, 0));
    bar.add(Cy(0.0042, 0.0042, 0.0012, 0x0a0a0a, 0.0925, -0.01, 0, { rz: PI / 2, ink: false, seg: 12 }));
    bar.add(B(0.012, 0.03, 0.014, bc, 0.004, -0.025, 0));
    bar.add(Cy(0.0035, 0.0035, 0.018, C.steel, 0, 0, 0, { rx: PI / 2, t: 0.0008 }));
    bar.add(Cy(0.0036, 0.0036, 0.026, C.steel, -0.014, -0.022, 0, { rz: PI / 2, t: 0.0008 }));
    if (o.open) {
      bar.rotation.z = 1.25;
      const cy = new THREE.Group(); cylinderParts(cy, o); cy.position.set(0.02, -0.004, 0.05); g.add(cy);
    } else cylinderParts(g, o);
    return g;
  }
  function buildPistolCase(o = {}) {
    const g = new THREE.Group(), W = 0.26, H = 0.065, D = 0.16, wood = C.mahog;
    g.add(B(W, H * 0.6, D, wood, 0, H * 0.3, 0));
    g.add(B(W - 0.016, 0.004, D - 0.016, o.green ? C.velvetG : C.velvet, 0, H * 0.6 + 0.001, 0, { ink: false }));
    g.add(B(0.006, 0.006, D, C.brass, -W / 2 + 0.003, H * 0.6, 0, { t: 0.001 }));
    // 탄약 상자 칸
    g.add(B(0.07, 0.012, 0.05, 0x2a2018, 0.085, H * 0.6 - 0.004, -0.045, { ink: false }));
    const cb = buildCartridgeBox(); cb.position.set(0.085, H * 0.6 - 0.02, -0.045); g.add(cb);
    if (!o.empty) {
      const rv = buildRevolver({}); rv.rotation.x = -PI / 2; rv.position.set(-0.03, H * 0.6 + 0.012, 0.02); rv.scale.setScalar(0.92); g.add(rv);
    } else {
      g.add(B(0.16, 0.002, 0.09, 0x2a1530, -0.03, H * 0.6 + 0.0035, 0.02, { ink: false }));
    }
    const lid = new THREE.Group(); lid.position.set(0, H * 0.6, -D / 2); g.add(lid);
    lid.add(B(W, H * 0.4, D, wood, 0, H * 0.2, D / 2));
    lid.add(B(0.05, 0.002, 0.03, C.brass, 0, H * 0.4 + 0.001, D / 2, { t: 0.001 }));
    lid.add(B(W - 0.016, 0.003, D - 0.016, o.green ? C.velvetG : C.velvet, 0, 0.0, D / 2, { ink: false }));
    if (o.open) lid.rotation.x = -1.75;
    g.add(B(0.016, 0.012, 0.004, C.brass, 0, H * 0.55, D / 2 + 0.002, { t: 0.001 }));
    return g;
  }
  function buildCartridgeBox(o = {}) {
    const g = new THREE.Group();
    g.add(B(0.062, 0.024, 0.042, 0xb59a6a, 0, 0.012, 0, { t: 0.001 }));
    const t = tex('cartridge-label', 128, 88, (x, w, h) => {
      x.fillStyle = '#d8c79a'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#3a2a1a'; x.lineWidth = 2; x.strokeRect(4, 4, w - 8, h - 8);
      x.fillStyle = '#2a1e14'; x.textAlign = 'center';
      x.font = `bold 20px ${FONT.type}`; x.fillText('No. 32', w / 2, 30);
      x.font = `11px ${FONT.type}`; x.fillText('RIM FIRE', w / 2, 48); x.fillText('CARTRIDGES', w / 2, 62); x.fillText('50', w / 2, 78);
    });
    g.add(sheet(0.06, 0.04, t, 0, 0.0245, 0, { rx: -PI / 2 }));
    if (o.open) for (let i = 0; i < 6; i++) {
      g.add(Cy(0.0043, 0.0043, 0.016, 0xb07a3a, -0.02 + (i % 3) * 0.02, 0.03, -0.01 + Math.floor(i / 3) * 0.02, { t: 0.0006 }));
    }
    return g;
  }

  R('sw-revolver', {
    name: 'S&W 32구경 리볼버', room: '방1 침실(면도대 서랍)', kind: 'hand', size: [0.18, 0.026, 0.12],
    mat: '청색 강철 프레임, 닦여서 밝은 총신, 로즈우드 새부리형 손잡이, 박차 방아쇠',
    src: '5장 "No. 32 ball … Smith & Wesson", 약실 7개 모두 장전, 총열은 닦여 반짝임 / "cleaned the barrel, but forgot the cylinder"',
    role: '단서(흉기, 총신과 실린더 따로 감정)',
    desc: '스미스 앤드 웨슨 소형 팁업 리볼버를 옆으로 눕힌 모습(총구 +x). 총신은 닦여 밝고 실린더는 청색 그대로. 원작대로 약실 7개(실물 32구경 S&W는 5~6연발, 설계서 참고). 상태: o.open 이면 총신이 위로 젖혀지고 실린더가 빠져 옆에 놓인다, o.chambers 약실 수, o.loaded=false 빈 약실, o.smut=false 그을음 없음, o.cleaned=false 총신도 닦지 않음.',
    build: (o) => {
      const gun = buildRevolver(o); gun.rotation.x = PI / 2;
      return center(grp(gun));
    },
  });

  R('revolver-cylinder', {
    name: '리볼버 실린더(그을음 약실)', room: '방1 → 방2 감정', kind: 'hand', size: [0.036, 0.034, 0.036],
    mat: '청색 강철, 납 탄두, 그을음',
    src: '5장 "a faint line of smut" on the face of the cylinder, 한 약실 가장자리',
    role: '단서(최근 발사, 총신만 닦음)',
    desc: '총에서 빼낸 실린더를 뒷면으로 세워 앞면(약실 입구)이 위로 오게 한 것. 약실 7개 중 하나의 가장자리에 희미한 그을음 고리. 상태: o.loaded=false 빈 약실, o.smut=false 그을음 없음, o.chambers 약실 수.',
    build: (o) => {
      const c = new THREE.Group(); cylinderParts(c, o); c.rotation.z = PI / 2;
      c.rotation.x=.46;
      return center(grp(c));
    },
  });

  R('pistol-case', {
    name: '벨벳 권총 케이스와 탄약 상자', room: '방1 침실(면도대 서랍)', kind: 'hand', size: [0.26, 0.065, 0.16],
    mat: '마호가니 상자, 자주색 벨벳 안감, 놋쇠 경첩, 판지 탄약 상자',
    src: '5장 권총은 벨벳 케이스 안에 탄약 상자(box of cartridges)와 함께 있었다',
    role: '단서(재장전에 쓴 탄약)',
    desc: '면도대 맨 위 서랍 속 케이스. 상태: o.open 이면 뚜껑이 열려 권총과 "No. 32" 탄약 상자가 보인다. o.empty 면 권총 자리가 비어 있다(경관이 가져간 뒤).',
    build: (o) => buildPistolCase(o),
  });

  R('bullet', {
    name: '빼낸 총알(32구경)', room: '방2 객실(검시)', kind: 'hand', size: [0.013, 0.0085, 0.0085],
    mat: '납, 강선 자국',
    src: '2장 의사가 빼낸 작은 총알, 강선(rifled) 총열에서 발사 / 5장 "No. 32 ball"',
    role: '단서(구경 대조)',
    desc: '연수에서 빼낸 32구경 둥근코 납 탄두. 코끝이 약간 찌그러졌고 옆면에 강선 홈 다섯 줄. 눕혀 놓은 모습.',
    build: () => {
      const g = new THREE.Group();
      g.add(lathe([[0, 0], [0.0036, 0.0002], [0.0041, 0.001], [0.0041, 0.006], [0.0037, 0.0085], [0.0026, 0.0108], [0.0012, 0.0119], [0, 0.012]], 0x8a8b8f, 0, 0, 0, { seg: 20 }));
      for (let i = 0; i < 5; i++) {
        const a = i * PI * 2 / 5;
        g.add(B(0.0007, 0.0045, 0.0003, 0x55565a, Math.cos(a) * 0.0041, 0.0035, Math.sin(a) * 0.0041, { ry: -a, rz: 0.12, ink: false }));
      }
      g.add(B(0.003, 0.0008, 0.002, 0x6d6e72, 0.0008, 0.0114, 0.0005, { ink: false }));
      g.rotation.z = PI / 2;
      return center(grp(g));
    },
  });

  R('sherry-decanter', {
    name: '셰리 디캔터와 와인잔 두 개', room: '방1 서재(탁자 위)', kind: 'hand', size: [0.28, 0.3, 0.28],
    mat: '커트 글라스 디캔터, 셰리(호박색), 은 쟁반',
    src: '3장 매일 밤 셰리 한 잔, 하웰이 잔을 하나 더 가져옴, 레번워스는 반만 마시고 내려놓음 → 아침에도 반 잔 그대로',
    role: '단서(하웰이 나간 직후의 범행)',
    desc: '디캔터는 절반쯤 비었고, 잔 하나는 반 잔이 남고(고인), 다른 하나는 비었다(하웰). 은 쟁반은 고증 추정. 상태: o.half=false 면 고인의 잔도 비운다.',
    build: (o) => {
      const g = new THREE.Group();
      g.add(lathe([[0, 0], [0.13, 0], [0.14, 0.006], [0.138, 0.014], [0.125, 0.01], [0, 0.01]], 0xc9c9c4, 0, 0, 0, { seg: 32 }));
      const DEC = [[0.035, 0], [0.058, 0.01], [0.064, 0.06], [0.06, 0.12], [0.03, 0.17], [0.016, 0.2], [0.016, 0.235], [0.024, 0.24], [0.02, 0.245]];
      g.add(lathe(DEC, null, -0.03, 0.01, -0.02, { mat: glass(0xd8e8ee, 0.35), ink: false, seg: 16 }));
      g.add(lathe([[0.033, 0], [0.055, 0.01], [0.06, 0.06], [0.056, 0.08], [0, 0.08]], C.sherry, -0.03, 0.013, -0.02, { t: 0.002 }));
      g.add(lathe([[0.008, 0], [0.014, 0.01], [0.022, 0.025], [0.02, 0.045], [0, 0.05]], null, -0.03, 0.255, -0.02, { mat: glass(0xd8e8ee, 0.5), ink: false }));
      const GLS = [[0.028, 0], [0.028, 0.004], [0.004, 0.01], [0.004, 0.055], [0.012, 0.06], [0.03, 0.08], [0.032, 0.11]];
      [[0.07, 0.05, true], [0.06, -0.07, false]].forEach(([x, z, full]) => {
        g.add(lathe(GLS, null, x, 0.01, z, { mat: glass(0xd8e8ee, 0.32), ink: false }));
        if (full && o.half !== false) g.add(lathe([[0.004, 0.058], [0.022, 0.07], [0.027, 0.085], [0, 0.085]], C.sherry, x, 0.01, z, { t: 0.001 }));
        else g.add(Cy(0.012, 0.012, 0.0005, 0xb07a30, x, 0.07, z, { ink: false }));
      });
      return g;
    },
  });

  R('inkstand-pen', {
    name: '잉크스탠드와 잉크가 마른 펜', room: '방1 서재(탁자 위)', kind: 'hand', size: [0.26, 0.085, 0.16],
    mat: '청동 받침, 커트 글라스 잉크병 두 개(검정·빨강), 놋쇠 뚜껑, 나무 펜대와 강철 펜촉',
    src: '3장 탁자 위의 책·종이·"잉크가 말라붙은 펜" / 9장 그라이스가 잉크병 뚜껑을 열고 중얼거리는 버릇',
    role: '단서(글을 쓰다 죽음)·분위기',
    desc: '탁자 동쪽 끝, 고인의 손 가까이. 펜촉에 검은 잉크가 말라붙었다. 상태: o.open 이면 왼쪽 잉크병 뚜껑이 열린다.',
    build: (o) => {
      const g = new THREE.Group();
      const base = new THREE.Shape(); base.moveTo(-0.12, -0.075); base.lineTo(0.12, -0.075); base.quadraticCurveTo(0.13, -0.075, 0.13, -0.065);
      base.lineTo(0.13, 0.065); base.quadraticCurveTo(0.13, 0.075, 0.12, 0.075); base.lineTo(-0.12, 0.075); base.quadraticCurveTo(-0.13, 0.075, -0.13, 0.065);
      base.lineTo(-0.13, -0.065); base.quadraticCurveTo(-0.13, -0.075, -0.12, -0.075);
      g.add(ext(base, 0.018, C.bronze, 0, 0.009, 0, { rx: -PI / 2 }));
      g.add(B(0.2, 0.004, 0.035, 0x4d3f28, 0, 0.0185, 0.045, { ink: false }));
      [[-0.055, 0x101014], [0.055, 0x6a1414]].forEach(([x, ink], i) => {
        g.add(B(0.05, 0.045, 0.05, null, x, 0.0405, -0.02, { mat: glass(0xd8e8ee, 0.45), ink: false }));
        g.add(B(0.036, 0.03, 0.036, ink, x, 0.034, -0.02, { t: 0.001 }));
        g.add(Cy(0.014, 0.014, 0.006, C.brass, x, 0.066, -0.02, { t: 0.001 }));
        const lid = new THREE.Group(); lid.position.set(x, 0.07, -0.042); g.add(lid);
        lid.add(Cy(0.02, 0.02, 0.005, C.brass, 0, 0.0025, 0.022, { t: 0.001 }));
        lid.add(Ba(0.005, C.brass, 0, 0.008, 0.022, { t: 0.001 }));
        if (o.open && i === 0) lid.rotation.x = -1.6;
      });
      g.add(Cy(0.0042, 0.0035, 0.15, 0x6b4a2a, -0.01, 0.026, 0.045, { rz: PI / 2 + 0.02, t: 0.001 }));
      g.add(Cy(0.0045, 0.0045, 0.012, C.brass, 0.065, 0.026, 0.045, { rz: PI / 2, t: 0.001 }));
      g.add(ext(shape([[0, -0.003], [0.02, -0.0008], [0.022, 0], [0.02, 0.0008], [0, 0.003]]), 0.001, C.steel, 0.071, 0.026, 0.045, { rx: PI / 2 }));
      g.add(Ba(0.003, 0x0d0d10, 0.088, 0.026, 0.045, { ink: false }));
      return g;
    },
  });

  R('manuscript-pile', {
    name: '레번워스의 원고 더미', room: '방1 서재(탁자 위)', kind: 'hand', size: [0.24, 0.05, 0.29],
    mat: '원고 용지(괘선 편지 크기) 약 300장, 하웰의 정서 필체',
    src: '3장 중국에 관한 책을 하루 세 시간 받아 적음 / 15장 원고 감수 / 탁자에 한 덩어리로 쌓아 둠',
    role: '분위기(원고 용지가 하웰의 일거리라는 연결)',
    desc: '바이즈 탁자 위에 쌓인 원고. 맨 위 장은 하웰의 깔끔한 필체. 원고 용지는 서랍 속 용지와 같은 종이다.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(0.205, 0.032, 0.255, C.paper, 0, 0.016, 0, { t: 0.0015 }));
      for (let i = 0; i < 3; i++) g.add(B(0.203, 0.002, 0.254, C.paperOld, 0.004 - i * 0.004, 0.006 + i * 0.01, 0.003 * i, { ry: (i - 1) * 0.03, ink: false }));
      const t = tex('manuscript', 256, 320, (x, w, h) => {
        const mm = h / 254;
        x.fillStyle = '#efe7d0'; x.fillRect(0, 0, w, h);
        ruled(x, w, h, 25 * mm, 8 * mm, 'rgba(105,135,180,.4)');
        x.fillStyle = 'rgba(25,25,40,.85)'; x.font = `italic 15px ${FONT.hand}`; x.textAlign = 'center'; x.fillText('Chap. XIV.', w / 2, 25 * mm - 3);
        scribble(x, 24 * mm, 33 * mm - 2, w - 10, 8 * mm, 24, 77);
        stains(x, w, h, 5, 0.05);
      });
      g.add(paperMesh(0.203, 0.254, t, { y: 0.0335, rz: 0.04, crumple: 0.0015, curl: 0.004 }));
      return g;
    },
  });

  function walnutCurl(i){
    // One ribbon per cut. The dark polished exterior and pale inner
    // fibres follow the same curve rather than intersecting rectangles.
    const g=new THREE.BufferGeometry(),v=[],c=[],idx=[];
    const dark=new THREE.Color(0x512d18),light=new THREE.Color(0xe0ae6b);
    for(let j=0;j<=12;j++){
      const t=j/12,a=t*(1.9+i*.27)-.9,w=.0048*Math.sin(PI*(.08+t*.85));
      const x=(t-.5)*(.023+i*.003),y=.001+.011*(1-Math.cos(a));
      for(let k=0;k<3;k++){
        v.push(x,y+.001*k,w*(k-1.2));(k?light:dark).toArray(c,c.length);
      }
      if(j)for(let k=0;k<2;k++){const p=(j-1)*3+k;idx.push(p,p+1,p+4,p,p+4,p+3);}
    }
    g.setIndex(idx);g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();
    return new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
  }
  R('penknife-shavings', {
    name: '주머니칼과 탁자 다리 나뭇조각', room: '방1 서재(탁자 위·의자 근처 바닥)', kind: 'hand', size: [0.14, 0.016, 0.09],
    mat: '자개 손잡이 주머니칼, 강철 날, 호두나무 부스러기(겉은 검고 속은 밝음)',
    src: '36장 탁자 위 주머니칼(penknife)과 의자 근처 바닥의 막 깎인 작은 나뭇조각 두세 개 / 5장 하웰의 주머니칼',
    role: '단서(그날 밤 서재에 앉아 있던 들뜬 손)',
    desc: '펼친 주머니칼 한 자루와 탁자 다리에서 깎여 나온 조각 셋.',
    build: () => {
      const g = new THREE.Group();
      const h = shape([[-0.04, -0.006], [0.03, -0.006], [0.036, -0.004], [0.036, 0.004], [0.03, 0.006], [-0.04, 0.006], [-0.044, 0.003], [-0.044, -0.003]]);
      g.add(ext(h, 0.009, 0xe8e2d4, -0.02, 0.0045, 0.02, { rx: -PI / 2 }));
      [-0.062, 0.014].forEach((x) => g.add(B(0.006, 0.0095, 0.0125, C.nickel, x, 0.0047, 0.02, { t: 0.0008 })));
      g.add(ext(shape([[0, -0.004], [0.042, -0.004], [0.052, 0.0], [0.04, 0.005], [0, 0.005]]), 0.0015, C.steel, 0.016, 0.004, 0.02, { rx: -PI / 2 }));
      const chips=grp();
      [-.038,-.004,.035].forEach((x,i)=>{
        const chip=walnutCurl(i);chip.position.set(x,0,i===1?-.013:-.023);chip.rotation.y=[-.45,.18,-.27][i];chips.add(chip);
      });
      g.add(chips);
      const wrapper=center(grp(g));
      wrapper.addEventListener('added',function place(){
        wrapper.removeEventListener('added',place);
        // On site these same three pieces lie at the foot of the table.
        if(wrapper.userData.spaceEntry)chips.visible=false;
      });
      return wrapper;
    },
  });

  R('lawyer-envelope', {
    name: '변호사 앞으로 쓴 봉투', room: '방1 서재(시신 밑)', kind: 'hand', size: [0.165, 0.004, 0.092],
    mat: '흰 봉투, 레번워스의 잉크 필체, 핏자국',
    src: '37장 엘리너가 삼촌 시신 밑에서 발견한, 변호사를 부르려 주소를 쓴 봉투(3장 "엘리너가 가져간 종이")',
    role: '단서(유언 변경 직전)',
    desc: '고인이 죽던 순간 쓰던 변호사 소환 편지의 봉투. 변호사 이름은 원문에 없어 ⸺로 가렸다(고증 추정). 한쪽 모서리에 핏방울.',
    build: () => {
      const t = tex('lawyer-env', 330, 184, (x, w, h) => {
        x.fillStyle = '#f2ede0'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(0,0,0,.08)'; x.strokeRect(1, 1, w - 2, h - 2);
        x.fillStyle = 'rgba(28,24,40,.9)'; x.font = `20px ${FONT.hand}`;
        x.fillText('⸺ ⸺, Esq.,', 92, 80); x.fillText('Attorney & Counsellor at Law,', 70, 110); x.fillText('New York.', 150, 140);
        x.fillStyle = 'rgba(110,20,18,.75)'; x.beginPath(); x.ellipse(292, 150, 9, 6, 0.4, 0, 7); x.fill();
        x.beginPath(); x.ellipse(305, 162, 4, 3, 0, 0, 7); x.fill();
      });
      return grp(paperMesh(0.165, 0.092, t, { crumple: 0.002, foldX: 0.0015 }));
    },
  });

  function hankyTex() {
    return tex('hanky', 256, 256, (x, w, h) => {
        x.fillStyle = '#f6f3ec'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(160,150,130,.6)'; x.lineWidth = 2; x.setLineDash([3, 3]); x.strokeRect(14, 14, w - 28, h - 28); x.setLineDash([]);
        x.strokeStyle = 'rgba(200,195,180,.9)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
        x.fillStyle = 'rgba(175,170,160,.95)'; x.font = `italic bold 30px ${FONT.hand}`; x.fillText('E. L.', 150, 222);
        x.strokeStyle = 'rgba(40,34,30,.55)'; x.lineWidth = 9; x.lineCap = 'round';
        x.beginPath(); x.moveTo(40, 70); x.quadraticCurveTo(110, 120, 170, 150); x.stroke();
        x.lineWidth = 4; x.strokeStyle = 'rgba(30,26,24,.65)'; x.beginPath(); x.moveTo(55, 92); x.quadraticCurveTo(120, 128, 160, 172); x.stroke();
        x.fillStyle = 'rgba(70,60,40,.25)'; x.beginPath(); x.ellipse(120, 130, 60, 26, 0.6, 0, 7); x.fill();
      });
  }
  R('eleanore-handkerchief', {
    name: '엘리너 이니셜 손수건(권총 기름)', room: '방1 서재(의자 쿠션 뒤) → 방2', kind: 'hand', size: [0.3, 0.03, 0.3],
    mat: '고운 리넨 론, 레이스 테두리, 흰 실 자수 "E. L.", 권총 기름과 그을음 얼룩',
    src: '8장 엘리너 이니셜 자수, 집에 하나뿐인 디자인, 권총 그리스(smut) 얼룩 / 36장 메리의 향수 냄새',
    role: '단서(총열을 닦은 천)',
    desc: '총열을 닦은 뒤 의자 쿠션 뒤에 쑤셔 넣은 손수건. 구겨진 채 대각선으로 검은 기름 줄이 났다. 상태: o.folded 면 네 겹으로 접혀 이니셜 모서리가 위로 온다.',
    build: (o) => {
      const t = hankyTex();
      if (o.folded) return grp(paperMesh(0.15, 0.15, t, { crumple: 0.004, nx: 4, ny: 4 }), B(0.15, 0.004, 0.15, 0xefebe2, 0, 0.002, 0, { ink: false }));
      return grp(paperMesh(0.3, 0.3, t, { crumple: 0.026, nx: 10, ny: 10, seed: 3 }));
    },
  });

  // ================================================================ 방 2. 1층 큰 객실(검시 심리)
  R('psyche-statue', {
    name: '프시케 대리석상과 받침대', room: '방2 객실(퇴창 옆)', kind: 'floor', size: [0.42, 1.98, 0.42],
    mat: '백색 조각 대리석 입상, 회색 결 대리석 기둥 받침',
    src: '2장 진홍 커튼을 친 창 옆의 조각상 프시케(Psyche)',
    role: '분위기(밤 객실의 어스름 속 번득임)',
    desc: '나비 날개를 단 프시케가 왼손에 나비를 올려 든 반 실물 크기 입상(약 1m)을 1m 기둥 받침에 올렸다. 자세와 받침 형태는 고증 추정.',
    build: () => {
      const g = new THREE.Group(), w = C.marbleW, v = C.marbleV;
      g.add(B(0.42, 0.08, 0.42, v, 0, 0.04, 0));
      g.add(B(0.36, 0.06, 0.36, v, 0, 0.11, 0));
      g.add(lathe([[0.15, 0.14], [0.13, 0.18], [0.12, 0.5], [0.11, 0.86], [0.13, 0.9]], v, 0, 0, 0, { seg: 24 }));
      g.add(B(0.36, 0.05, 0.36, v, 0, 0.925, 0));
      g.add(B(0.4, 0.04, 0.4, v, 0, 0.97, 0));
      g.add(Cy(0.15, 0.16, 0.05, w, 0, 1.015, 0, { seg: 24 }));
      // 허리 아래 휘감긴 옷자락과 상체
      g.add(lathe([[0.13, 1.04], [0.14, 1.08], [0.11, 1.3], [0.115, 1.45], [0.09, 1.5], [0, 1.5]], w, 0, 0, 0, { seg: 16 }));
      g.add(Ba(0.04, w, 0.04, 1.08, 0.11));
      g.add(lathe([[0, 1.44], [0.085, 1.46], [0.072, 1.56], [0.078, 1.64], [0.085, 1.7], [0.05, 1.74], [0.022, 1.75], [0, 1.75]], w, 0, 0, 0, { seg: 16 }));
      g.add(Cy(0.022, 0.025, 0.06, w, 0, 1.78, 0));
      g.add(Ba(0.056, w, 0, 1.85, 0.005));
      g.add(Ba(0.034, w, 0, 1.885, -0.045));
      // 팔: 왼팔은 나비를 받쳐 들고, 오른팔은 옷자락을 잡는다
      g.add(rod([-0.085, 1.7, 0], [-0.14, 1.58, 0.05], 0.022, 0.019, w));
      g.add(rod([-0.14, 1.58, 0.05], [-0.07, 1.66, 0.13], 0.019, 0.015, w));
      g.add(ext(shape([[0, 0], [0.03, 0.025], [0.035, 0.005], [0.03, -0.02]]), 0.003, w, -0.06, 1.69, 0.14, { ry: 0.4 }));
      g.add(ext(shape([[0, 0], [-0.03, 0.025], [-0.035, 0.005], [-0.03, -0.02]]), 0.003, w, -0.06, 1.69, 0.14, { ry: -0.4 }));
      g.add(rod([0.085, 1.7, 0], [0.12, 1.55, 0.03], 0.022, 0.019, w));
      g.add(rod([0.12, 1.55, 0.03], [0.1, 1.44, 0.08], 0.019, 0.015, w));
      // 등의 나비 날개
      [-1, 1].forEach((s) => g.add(ext(shape([[0, 0], [s * 0.07, 0.11], [s * 0.13, 0.12], [s * 0.12, 0.03], [s * 0.08, -0.06], [s * 0.03, -0.08]]), 0.008, w, s * 0.02, 1.62, -0.07, { ry: s * 0.5 })));
      return g;
    },
  });

  R('empire-painting', {
    name: '제1제정기 드레스 소녀 그림', room: '방2 객실(퇴창 맞은편 벽)', kind: 'wall', size: [1.1, 1.38, 0.09],
    mat: '캔버스 유화, 금박 석고 액자',
    src: '2장 아마빛 머리·파란 눈 소녀, 겨드랑이 밑까지 올라간 허리선과 이마에 짧게 자른 앞머리, 숲길에서 어깨 너머로 돌아봄 — "손짓하는 눈길과 막는 손"',
    role: '분위기(메리와 닮은 그림, 이중성의 암시)',
    desc: '객실의 맞은편 벽에 거는 그림(중심 높이 1.9m). 캔버스 0.84×1.12m.',
    build: () => {
      const g = new THREE.Group(), y = 1.9;
      const t = tex('empire-girl', 300, 400, (x, w, h) => {
        const bg = x.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#26301f'); bg.addColorStop(0.6, '#3d4a2c'); bg.addColorStop(1, '#2a2a1c');
        x.fillStyle = bg; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(15,18,12,.8)'; [[30, 18], [70, 12], [230, 16], [270, 22]].forEach(([tx, tw]) => x.fillRect(tx, 0, tw, h * 0.8));
        x.fillStyle = '#9c9067'; x.beginPath(); x.moveTo(110, h); x.lineTo(190, h * 0.45); x.lineTo(205, h * 0.45); x.lineTo(240, h); x.fill();
        x.fillStyle = 'rgba(160,170,110,.25)'; x.beginPath(); x.arc(200, 90, 70, 0, 7); x.fill();
        // 드레스(가슴 바로 아래 허리선의 흰 기둥 치마)
        x.fillStyle = '#efeadb'; x.beginPath(); x.moveTo(140, 170); x.lineTo(176, 170); x.lineTo(200, 372); x.lineTo(118, 372); x.fill();
        x.fillStyle = '#e6e0cf'; x.fillRect(140, 140, 36, 32);
        x.fillStyle = '#9db4cf'; x.fillRect(138, 166, 40, 6);
        x.fillStyle = '#efeadb'; x.beginPath(); x.ellipse(138, 148, 12, 9, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(178, 148, 12, 9, 0, 0, 7); x.fill();
        // 막는 손: 뒤로 뻗은 팔
        x.strokeStyle = '#e8c8ae'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(132, 150); x.lineTo(96, 196); x.lineTo(78, 190); x.stroke();
        x.fillStyle = '#e8c8ae'; x.beginPath(); x.ellipse(72, 186, 9, 12, 0.5, 0, 7); x.fill();
        // 어깨 너머로 돌아본 얼굴, 아마빛 머리와 이마의 짧은 곱슬
        x.fillStyle = '#e8c8ae'; x.fillRect(152, 120, 12, 22);
        x.beginPath(); x.ellipse(150, 108, 19, 23, -0.2, 0, 7); x.fill();
        x.fillStyle = '#d8c07a'; x.beginPath(); x.ellipse(160, 98, 20, 22, 0.2, 0, 7); x.fill();
        for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(136 + i * 5, 90 + (i % 2) * 2, 4, 0, 7); x.fill(); }
        x.fillStyle = '#3a6aa8'; x.beginPath(); x.arc(140, 106, 2.3, 0, 7); x.fill();
        x.fillStyle = '#b06a6a'; x.fillRect(136, 120, 6, 2);
        x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6);
      });
      g.add(sheet(0.84, 1.12, t, 0, y, 0.03));
      g.add(B(0.84, 1.12, 0.02, 0x3a3020, 0, y, 0.015, { ink: false }));
      const fw = 0.13;
      [[0, y + 0.56 + fw / 2, 0.84 + 2 * fw, fw], [0, y - 0.56 - fw / 2, 0.84 + 2 * fw, fw]].forEach(([fx, fy, w, h]) => g.add(B(w, h, 0.07, C.gilt, fx, fy, 0.035)));
      [[-0.42 - fw / 2], [0.42 + fw / 2]].forEach(([fx]) => g.add(B(fw, 1.12, 0.07, C.gilt, fx, y, 0.035)));
      g.add(B(0.9, 0.02, 0.02, 0xd8bc76, 0, y + 0.57, 0.072, { ink: false }), B(0.9, 0.02, 0.02, 0xd8bc76, 0, y - 0.57, 0.072, { ink: false }));
      [[-0.55, 0.69], [0.55, 0.69], [-0.55, -0.69], [0.55, -0.69]].forEach(([cx, cy]) => g.add(ext(shape([[-0.05, -0.05], [0.05, -0.05], [0.0, 0.06]]), 0.03, C.gilt, cx * 0.92, y + cy * 0.92, 0.075)));
      return g;
    },
  });

  R('square-piano', {
    name: '로즈우드 스퀘어 피아노(악보와 부채)', room: '방2 객실', kind: 'floor', size: [1.99, 1.0, 1.04],
    mat: '브라질 로즈우드 케이스, 팔각 조각 다리, 상아·흑단 건반, 놋쇠 리라 페달',
    src: '2장 열린 피아노 위의 악보를 숙녀용 부채가 눌러 놓음(어제 생활의 흔적) / 형태는 1870년대 뉴욕제 스퀘어 그랜드 고증',
    role: '분위기(검시 전날 저녁의 흔적)',
    desc: '건반 덮개가 열려 있고 뚜껑 위 왼쪽에 악보 두 장, 그 위에 접은 부채. 상태: o.closed 면 건반 덮개를 닫고 악보를 치운다.',
    build: (o) => {
      const g = new THREE.Group(), rw = C.rosewood;
      const cs = new THREE.Shape(); const W = 0.99, D = 0.48, r = 0.12;
      cs.moveTo(-W, -D); cs.lineTo(W, -D); cs.lineTo(W, D - r); cs.quadraticCurveTo(W, D, W - r, D); cs.lineTo(-W + r, D); cs.quadraticCurveTo(-W, D, -W, D - r); cs.lineTo(-W, -D);
      g.add(ext(cs, 0.31, rw, 0, 0.805, 0, { rx: -PI / 2 }));
      g.add(ext(cs, 0.02, 0x2a1712, 0, 0.97, 0, { rx: -PI / 2 }));
      g.add(ext(cs, 0.04, 0x2a1712, 0, 0.65, 0, { rx: -PI / 2, edges: false }));
      // 건반
      const keys = tex('piano-keys', 512, 64, (x, w, h) => {
        x.fillStyle = '#efe8d6'; x.fillRect(0, 0, w, h);
        const n = 50, kw = w / n; x.strokeStyle = 'rgba(60,50,40,.6)'; x.lineWidth = 1;
        for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(i * kw, 0); x.lineTo(i * kw, h); x.stroke(); }
        x.fillStyle = '#16120f';
        for (let i = 0; i < n; i++) { const m = i % 7; if (m === 0 || m === 1 || m === 3 || m === 4 || m === 5) x.fillRect((i + 1) * kw - kw * 0.3, 0, kw * 0.6, h * 0.6); }
      });
      g.add(B(1.26, 0.035, 0.17, 0x2a1712, -0.26, 0.86, 0.43));
      g.add(sheet(1.22, 0.15, keys, -0.26, 0.879, 0.44, { rx: -PI / 2 }));
      if (o.closed) g.add(B(1.28, 0.03, 0.18, rw, -0.26, 0.9, 0.43));
      else g.add(B(1.26, 0.07, 0.025, rw, -0.26, 0.92, 0.36));
      // 다리(팔각 선반 다리)와 바퀴
      [[-0.86, 0.36], [0.86, 0.36], [-0.86, -0.36], [0.86, -0.36]].forEach(([x, z]) => {
        g.add(lathe([[0.04, 0], [0.05, 0.03], [0.045, 0.06], [0.07, 0.15], [0.085, 0.3], [0.07, 0.45], [0.05, 0.55], [0.07, 0.6], [0.075, 0.63], [0, 0.63]], rw, x, 0.02, z, { seg: 8, edges: true }));
        g.add(Cy(0.022, 0.024, 0.025, C.brass, x, 0.012, z, { t: 0.003 }));
      });
      // 리라 페달
      [-1, 1].forEach((s) => g.add(tube([[-0.3 + s * 0.02, 0.64, 0.2], [-0.3 + s * 0.09, 0.45, 0.2], [-0.3 + s * 0.05, 0.25, 0.2], [-0.3 + s * 0.02, 0.1, 0.2]], 0.012, rw, { t: 0.004 })));
      g.add(B(0.16, 0.05, 0.08, rw, -0.3, 0.08, 0.2));
      g.add(B(0.06, 0.012, 0.09, C.brass, -0.3, 0.05, 0.27, { t: 0.002 }));
      if (!o.closed) {
        const music = tex('music', 200, 260, (x, w, h) => {
          x.fillStyle = '#ece4cc'; x.fillRect(0, 0, w, h);
          x.fillStyle = '#2a2420'; x.font = `italic 14px ${FONT.serif}`; x.textAlign = 'center'; x.fillText('Valse', w / 2, 22);
          x.strokeStyle = '#3a342c'; x.lineWidth = 0.8;
          for (let s = 0; s < 6; s++) for (let l = 0; l < 5; l++) { const yy = 40 + s * 36 + l * 4; x.beginPath(); x.moveTo(12, yy); x.lineTo(w - 12, yy); x.stroke(); }
          const r = rng(4); x.fillStyle = '#1f1a16';
          for (let s = 0; s < 6; s++) for (let n = 0; n < 12; n++) { x.beginPath(); x.ellipse(24 + n * 14, 40 + s * 36 + r() * 16, 2.6, 2, -0.4, 0, 7); x.fill(); }
        });
        g.add(paperMesh(0.25, 0.33, music, { x: -0.62, y: 0.981, z: -0.06, rz: 0.15, crumple: 0.001 }));
        g.add(paperMesh(0.25, 0.33, music, { x: -0.58, y: 0.983, z: -0.04, rz: -0.08, crumple: 0.001 }));
        // 접은 부채(살과 술)
        const fan = new THREE.Group(); fan.position.set(-0.6, 0.986, -0.02); fan.rotation.y = 0.6; g.add(fan);
        fan.add(B(0.26, 0.008, 0.03, 0xe8dcc0, 0.13, 0.004, 0, { t: 0.0015 }));
        fan.add(B(0.25, 0.004, 0.022, 0x8a3a40, 0.135, 0.01, 0, { ink: false }));
        fan.add(Cy(0.006, 0.006, 0.034, C.gilt, 0, 0.004, 0, { rx: PI / 2, t: 0.001 }));
        fan.add(tube([[0, 0.004, 0], [-0.03, 0.004, 0.02], [-0.06, 0.003, 0.01]], 0.002, 0x8a3a40, { t: 0.001 }));
      }
      return g;
    },
  });

  R('crimson-sofa', {
    name: '진홍 쿠션 소파', room: '방2 객실', kind: 'floor', size: [2.04, 1.12, 0.82],
    mat: '흑호두나무 조각 틀, 진홍 실크 다마스크 씌움, 단추 박음',
    src: '2장 객실의 공단·청동·대리석, 진홍(crimson) 쿠션 / 형태는 르네상스 리바이벌 고증',
    role: '분위기(검시 증인석)',
    desc: '객실 벽난로를 향해 놓는 3인용 소파.',
    build: () => {
      const g = new THREE.Group(), cr = C.crimson;
      g.add(B(1.9, 0.12, 0.68, C.walnut, 0, 0.37, 0));
      g.add(B(1.84, 0.1, 0.66, cr, 0, 0.48, 0.01));
      [-0.46, 0.46].forEach((x) => g.add(B(0.9, 0.08, 0.6, cr, x, 0.57, 0.04, { edges: false })));
      const back = new THREE.Group(); back.position.set(0, 0.5, -0.3); back.rotation.x = -0.1; g.add(back);
      back.add(B(1.8, 0.48, 0.1, cr, 0, 0.3, 0));
      for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) back.add(Ba(0.011, C.crimsonD, -0.77 + i * 0.22, 0.2 + j * 0.18, 0.053, { ink: false }));
      back.add(B(1.92, 0.06, 0.06, C.walnut, 0, 0.56, 0));
      back.add(ext(shape([[-0.32, 0], [0.32, 0], [0.22, 0.06], [0.08, 0.07], [0, 0.12], [-0.08, 0.07], [-0.22, 0.06]]), 0.05, C.walnut, 0, 0.59, 0));
      [-1, 1].forEach((s) => {
        g.add(Cy(0.075, 0.075, 0.7, cr, s * 0.94, 0.66, 0.0, { rx: PI / 2 }));
        g.add(B(0.1, 0.24, 0.66, cr, s * 0.94, 0.55, 0.0, { edges: false }));
        g.add(turned(0.22, 0.03, C.walnut, s * 0.95, 0.42, 0.32, BALUSTER));
        g.add(Ba(0.04, C.walnut, s * 0.95, 0.68, 0.36));
        [0.28, -0.28].forEach((z) => {
          g.add(turned(0.28, 0.035, C.walnut, s * 0.88, 0.03, z));
          g.add(Cy(0.016, 0.018, 0.03, C.brass, s * 0.88, 0.015, z, { t: 0.002 }));
        });
      });
      return g;
    },
  });

  R('parlor-chair', {
    name: '객실 원형 등받이 의자', room: '방2 객실(배심원석)', kind: 'floor', size: [0.47, 0.97, 0.52],
    mat: '로즈우드에 금박 음각선, 진홍 공단 좌판과 둥근 등판',
    src: '2장 공단의 광택, 진홍 쿠션 / 형태는 고증 추정(메달리언 등받이 의자)',
    role: '분위기(배심원·증인 의자)',
    desc: '검시 때 배심원과 증인이 앉는 객실 의자. 둥근 등판.',
    build: () => {
      const g = new THREE.Group(), rw = C.rosewood;
      g.add(B(0.44, 0.05, 0.42, rw, 0, 0.43, 0));
      g.add(B(0.42, 0.06, 0.4, C.crimson, 0, 0.48, 0.01, { edges: false }));
      [-1, 1].forEach((s) => {
        g.add(turned(0.41, 0.025, rw, s * 0.19, 0, 0.18));
        g.add(rod([s * 0.19, 0, -0.24], [s * 0.19, 0.42, -0.19], 0.015, 0.018, rw));
        g.add(rod([s * 0.19, 0.42, -0.19], [s * 0.17, 0.82, -0.24], 0.016, 0.014, rw));
      });
      const ring = new THREE.Shape(); ring.absellipse(0, 0, 0.17, 0.2, 0, PI * 2, false, 0);
      const hole = new THREE.Path(); hole.absellipse(0, 0, 0.135, 0.165, 0, PI * 2, true, 0); ring.holes.push(hole);
      g.add(ext(ring, 0.03, rw, 0, 0.74, -0.235, { rx: -0.1 }));
      const pad = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 20), C.crimson, 0, 0.74, -0.235, { rx: PI / 2 - 0.1 });
      pad.scale.set(1.04, 1, 1.25); g.add(pad);
      g.add(Ba(0.02, C.gilt, 0, 0.955, -0.27, { t: 0.002 }));
      return g;
    },
  });

  R('bow-window', {
    name: '진홍 커튼 퇴창', room: '방2 객실 북벽', kind: 'wall', size: [3.1, 3.8, 0.98],
    mat: '흑호두나무 창틀 세 면, 진홍 공단 커튼과 금박 커튼 상자, 레이스 속커튼',
    src: '2장 진홍 커튼을 친 창(bow-window) 옆에 프시케상',
    role: '분위기(낮의 빛, 밤엔 가스등 하나의 어스름)',
    desc: '벽에서 밖으로 0.9m 튀어나간 세 면 퇴창. 등(z=0)이 가장 바깥 유리면이고 앞(+z 0.9m)이 방 벽선. 창턱 0.45m, 창 높이 3.0m. 상태: o.closed 면 진홍 커튼을 친다, o.night 바깥이 밤.',
    build: (o) => {
      const g = new THREE.Group(), wc = C.walnut;
      const mid = sashes(1.2, 3.0, 0.45, wc, { night: o.night, cols: 2, rows: 2 }); g.add(mid);
      [-1, 1].forEach((s) => {
        const side = sashes(0.82, 3.0, 0.45, wc, { night: o.night, cols: 1, rows: 2 });
        side.position.set(s * 1.1, 0, 0.45); side.rotation.y = -s * 0.844; g.add(side);
        g.add(B(0.12, 3.8, 0.12, wc, s * 0.68, 1.9, 0.06));
        g.add(B(0.12, 3.8, 0.12, wc, s * 1.49, 1.9, 0.9));
        const sp = B(1.2, 0.45, 0.06, wc, s * 1.1, 0.225, 0.45, { ry: -s * 0.844 }); g.add(sp);
        const hd = B(1.2, 0.35, 0.06, wc, s * 1.1, 3.625, 0.45, { ry: -s * 0.844 }); g.add(hd);
      });
      g.add(B(1.3, 0.45, 0.06, wc, 0, 0.225, 0.03), B(1.3, 0.35, 0.06, wc, 0, 3.625, 0.03));
      g.add(B(1.25, 0.03, 0.12, wc, 0, 0.45, 0.08));
      g.add(B(1.2, 2.8, 0.006, null, 0, 1.9, 0.11, { mat: glass(C.lace, 0.42), ink: false, shadow: false }));
      const cc = C.crimson;
      if (o.closed) add(g, drape(-1.45, 1.45, 3.55, 0.02, cc, { n: 8, z: 0.86 }), drape(0, 1.45, 3.55, 0.02, cc, { n: 8, z: 0.86 }));
      else {
        add(g, drape(-1.45, 0.5, 3.55, 0.02, cc, { n: 5, z: 0.86, tieY: 1.05, tieX: -1.3, flare: -0.03 }));
        add(g, drape(0.95, 0.5, 3.55, 0.02, cc, { n: 5, z: 0.86, tieY: 1.05, tieX: 1.3, flare: 0.03 }));
      }
      g.add(B(3.1, 0.22, 0.2, C.gilt, 0, 3.69, 0.88));
      g.add(ext(shape([[-1.5, 0], [1.5, 0], [1.5, -0.18], [1.2, -0.3], [0.9, -0.18], [0.6, -0.3], [0.3, -0.18], [0, -0.3], [-0.3, -0.18], [-0.6, -0.3], [-0.9, -0.18], [-1.2, -0.3], [-1.5, -0.18]]), 0.03, C.crimsonD, 0, 3.58, 0.96));
      for (let i = 0; i < 11; i++) g.add(Ba(0.016, C.gilt, -1.5 + i * 0.3, 3.3 - (i % 2 ? 0 : 0.0), 0.975, { t: 0.002 }));
      return g;
    },
  });

  R('satin-portiere', {
    name: '공단 문커튼을 친 객실 문', room: '방2 객실 남벽', kind: 'wall', size: [2.12, 3.42, 0.28],
    mat: '흑호두나무 문틀, 바닥까지 늘어진 진홍 공단 커튼, 금박 커튼봉과 고리',
    src: '2장 문 앞에 바닥까지 늘어진 무거운 공단 커튼',
    role: '분위기(엿듣기·숨기의 틈)',
    desc: '응접실 쪽 복도와 이어지는 넓은 문(개구부 1.4×3.0m) 앞의 공단 포르티에르. 상태: o.closed 면 커튼이 문을 가린다.',
    build: (o) => {
      const g = casing(1.4, 3.0, C.walnut, { cw: 0.22, cap: true });
      g.add(B(1.4, 3.0, 0.004, 0x18130f, 0, 1.5, 0.002, { ink: false }));
      g.add(rod([-1.0, 3.12, 0.2], [1.0, 3.12, 0.2], 0.02, 0.02, C.gilt));
      [-1.04, 1.04].forEach((x) => g.add(lathe([[0, -0.04], [0.035, -0.02], [0.04, 0.0], [0.03, 0.03], [0, 0.05]], C.gilt, x, 3.12, 0.2, { rz: PI / 2 })));
      for (let i = 0; i < 12; i++) g.add(torus(0.028, 0.006, C.gilt, -0.9 + i * 0.164, 3.12, 0.2, { t: 0.002 }));
      if (o.closed) add(g, drape(-0.95, 0.95, 3.08, 0.02, C.crimson, { n: 7, z: 0.2 }), drape(0, 0.95, 3.08, 0.02, C.crimson, { n: 7, z: 0.2 }));
      else {
        add(g, drape(-0.95, 0.5, 3.08, 0.02, C.crimson, { n: 5, z: 0.2, tieY: 1.1, tieX: -0.82, flare: -0.02, tie: 0xb89a4a }));
        add(g, drape(0.45, 0.5, 3.08, 0.02, C.crimson, { n: 5, z: 0.2, tieY: 1.1, tieX: 0.82, flare: 0.02, tie: 0xb89a4a }));
      }
      return g;
    },
  });

  R('parlor-center-table', {
    name: '대리석 상판 객실 원탁(검시관 탁자)', room: '방2 객실', kind: 'floor', size: [1.22, 0.78, 0.82],
    mat: '흰 대리석 타원 상판, 흑호두나무 조각 받침, 십자 받침대와 항아리 꼭지',
    src: '2장 검시관이 총알을 손가락으로 굴리며 쪽지를 씀 / 형태는 1870년대 객실 원탁 고증',
    role: '장치(증거물을 늘어놓는 탁자)',
    desc: '검시관 해먼드가 앉아 증거물(총알, 양초, 손수건, 열쇠 실루엣)을 늘어놓는 객실 원탁.',
    build: () => {
      const g = new THREE.Group();
      const top = new THREE.Shape(); top.absellipse(0, 0, 0.61, 0.41, 0, PI * 2, false, 0);
      g.add(ext(top, 0.03, C.marbleW, 0, 0.765, 0, { rx: -PI / 2 }));
      const ap = new THREE.Shape(); ap.absellipse(0, 0, 0.56, 0.36, 0, PI * 2, false, 0);
      g.add(ext(ap, 0.1, C.walnut, 0, 0.7, 0, { rx: -PI / 2 }));
      [[0.5, 0], [-0.5, 0], [0, 0.32], [0, -0.32]].forEach(([x, z]) => g.add(ext(shape([[-0.06, 0], [0.06, 0], [0.03, -0.07], [0, -0.1], [-0.03, -0.07]]), 0.03, C.walnut, x, 0.65, z, { ry: Math.atan2(x, z) })));
      [[0.42, 0.24], [-0.42, 0.24], [0.42, -0.24], [-0.42, -0.24]].forEach(([x, z]) => {
        g.add(rod([x * 1.08, 0.0, z * 1.08], [x * 0.95, 0.65, z * 0.95], 0.032, 0.028, C.walnut));
        g.add(rod([x * 1.02, 0.18, z * 1.02], [0, 0.2, 0], 0.018, 0.018, C.walnut));
      });
      g.add(lathe([[0, 0.17], [0.05, 0.2], [0.07, 0.26], [0.05, 0.31], [0.025, 0.33], [0.04, 0.36], [0, 0.38]], C.walnut, 0, 0, 0));
      return g;
    },
  });

  R('small-round-table', {
    name: '작은 원탁(세 발)', room: '방2 객실(기자석), 방3 메리 방', kind: 'floor', size: [0.6, 0.72, 0.56],
    mat: '흑호두나무 원판과 선반 기둥, 세 갈래 굽은 다리',
    src: '6장 엘리너가 한 손을 얹고 선 작은 탁자 / 2장 기자가 받아 적는 작은 탁자',
    role: '분위기',
    desc: '메리의 파란 방에서 엘리너가 손을 짚고 선 탁자, 객실에선 기자의 받아쓰기 탁자로도 쓴다.',
    build: () => {
      const g = new THREE.Group();
      g.add(Cy(0.28, 0.28, 0.025, C.walnut, 0, 0.705, 0, { seg: 32 }));
      g.add(Cy(0.27, 0.27, 0.01, C.walnutD, 0, 0.688, 0, { seg: 32, edges: false }));
      g.add(lathe([[0.04, 0.16], [0.06, 0.2], [0.05, 0.26], [0.03, 0.4], [0.045, 0.52], [0.03, 0.6], [0.05, 0.68], [0, 0.69]], C.walnut, 0, 0, 0));
      for (let i = 0; i < 3; i++) {
        const a = i * PI * 2 / 3, c = Math.cos(a), s = Math.sin(a);
        g.add(tube([[c * 0.03, 0.22, s * 0.03], [c * 0.14, 0.16, s * 0.14], [c * 0.24, 0.06, s * 0.24], [c * 0.28, 0.01, s * 0.28]], 0.018, C.walnut, { t: 0.005 }));
      }
      return g;
    },
  });

  R('paraffin-candle', {
    name: '반쯤 탄 파라핀 양초', room: '방2 객실(검시 증거) ← 마차 마당 풀밭', kind: 'hand', size: [0.115, 0.024, 0.024],
    mat: '흰 파라핀, 탄 심지, 흘러내린 촛농, 풀잎과 흙',
    src: '4장 촛대 없는 맨 양초, 마차 마당 풀밭(부엌문과 거리 사이 중간)에서 발견',
    role: '단서(한나가 뒷문으로 나간 뒤 누군가 안에서 잠갔다)',
    desc: '한나가 들고 내려갔다가 마당에 떨어뜨린 양초. 옆으로 누운 모습. 상태: o.standing 이면 세워 둔다.',
    build: (o) => {
      const g = new THREE.Group();
      g.add(Cy(0.0105, 0.011, 0.1, C.candle, 0, 0.05, 0, { seg: 16 }));
      g.add(lathe([[0.0105, 0.1], [0.009, 0.104], [0.004, 0.106], [0, 0.103]], 0xe8e0c8, 0, 0, 0));
      g.add(Cy(0.0011, 0.0011, 0.01, C.wick, 0.0005, 0.109, 0, { rz: 0.3, ink: false }));
      [[0.01, 0.085, 0.002, 0.012], [-0.009, 0.08, -0.004, 0.02], [0.004, 0.07, 0.0095, 0.03]].forEach(([x, y, z, l]) => g.add(Cy(0.0022, 0.0018, l, 0xefe8d2, x, y, z, { t: 0.0005 })));
      g.add(B(0.0015, 0.03, 0.004, 0x4f6a2e, 0.011, 0.04, 0.0, { rz: 0.2, ink: false }));
      g.add(B(0.0015, 0.024, 0.003, 0x5d7a36, -0.011, 0.03, 0.003, { rz: -0.3, ink: false }));
      g.add(B(0.012, 0.012, 0.002, 0x4a3a28, 0, 0.02, 0.0108, { ink: false }));
      if (!o.standing) g.rotation.z = PI / 2;
      return center(grp(g));
    },
  });

  R('robbins-card', {
    name: '로빈스 명함(손글씨)', room: '방2 객실(토머스의 증언)', kind: 'hand', size: [0.077, 0.002, 0.04],
    mat: '흰 판지 명함, 잉크 손글씨',
    src: '8장 토머스가 가져온 방문객 명함 "Mr. Le Roy Robbins", 그 자리에서 손으로 씀',
    role: '단서(가명 = 클래버링)',
    desc: '살인 당일 저녁 찾아온 방문객이 즉석에서 쓴 명함. 엘리너가 거절했다. 필체는 클래버링 명함과 대조된다.',
    build: () => {
      const t = tex('robbins', 300, 156, (x, w, h) => {
        x.fillStyle = '#f5f1e6'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(0,0,0,.1)'; x.strokeRect(1, 1, w - 2, h - 2);
        x.fillStyle = 'rgba(20,20,35,.9)'; x.font = `26px ${FONT.hand}`; x.textAlign = 'center'; x.fillText('Mr. Le Roy Robbins', w / 2, h / 2 + 8);
        stains(x, w, h, 8, 0.05, 3);
      });
      return grp(paperMesh(0.077, 0.04, t, { curl: 0.0015, nx: 4, ny: 2 }));
    },
  });

  // ================================================================ 방 3. 3층(메리의 파란 방·손님방·하웰 방·엘리너 방)
  // 클래버링의 불평 편지(38장 전문) — 상업용 편지지(5×8인치=0.127×0.203m) 두 장
  const CLAV = [
    ['Mr. Horatio Leavenworth:', '   Dear Sir—You have a niece', 'whom you love and trust, one,', 'too, who seems worthy of all the',
      'love and trust that you or any', 'other man can give her; so beau-', 'tiful, so charming, so tender is', 'she in face, form, manner, and',
      'conversation. But, dear sir,', 'every rose has its thorn, and', 'your rose is no exception to', 'this rule. Lovely as she is,'],
    ['charming as she is, tender as she', 'is, she is not only capable of', 'trampling on the rights of one', 'who trusted her, but of bruising',
      'the heart and breaking the spirit', 'of him to whom she owes all duty,', 'honor, and observance. If you', "don't believe this, ask her to her",
      'cruel, bewitching face, who and', 'what is her humble servant, and', 'yours,', '        Henry Ritchie Clavering.'],
  ];
  function clavSheetTex(s) {
    return tex('clav-sheet-' + s, 256, 410, (x, w, h) => {
      x.fillStyle = '#f1ece0'; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(25,25,45,.9)'; x.font = `14px ${FONT.hand}`;
      let y = 40;
      if (s === 0) { x.fillText('Hoffman House,', 120, 38); x.fillText('March 1, 1876.', 128, 60); y = 104; }
      CLAV[s].forEach((l) => { x.fillText(l, 10, y); y += s === 0 ? 24 : 30; });
      x.fillStyle = 'rgba(105,22,18,.8)';
      [[150, 210, 6], [168, 228, 3], [60, 300, 4], [200, 160, 2.5]].forEach(([cx, cy, r]) => { if (s === 0 || r < 4) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } });
    });
  }
  function cropTex(base, i, n) { const t = base.clone(); t.needsUpdate = true; t.repeat.set(1 / n, 1); t.offset.set(i / n, 0); return t; }
  // 꼬인 불쏘시개(lighters): 세로로 고르게 찢은 띠를 머리 마는 종이처럼 꼰 것
  function buildLighters(o = {}) {
    const g = new THREE.Group(), n = o.n || 4;
    const t = tex('lighter-twist', 256, 32, (x, w, h) => {
      x.fillStyle = '#ece5d4'; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(30,30,50,.6)'; x.font = `12px ${FONT.hand}`; x.fillText('ch 1, 18   trust, one,   rose   Hor', 6, 20);
      x.strokeStyle = 'rgba(90,80,60,.45)'; x.lineWidth = 2; for (let i = -h; i < w; i += 14) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); }
      const gr = x.createLinearGradient(w * 0.7, 0, w, 0); gr.addColorStop(0, 'rgba(60,40,20,0)'); gr.addColorStop(1, 'rgba(30,20,12,.95)');
      x.fillStyle = gr; x.fillRect(0, 0, w, h);
    });
    const m = T.mat(0xffffff, { map: t });
    for (let i = 0; i < n; i++) {
      const L = (o.burnt === false ? 0.2 : 0.15) - (i % 2) * 0.02, x0 = (i - (n - 1) / 2) * 0.014;
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(x0, 0.0045, -L / 2), new THREE.Vector3(x0 + 0.004, 0.006, 0), new THREE.Vector3(x0 - 0.002, 0.0045, L / 2)]);
      const tb = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.0042 - (i % 2) * 0.0006, 6, false), m);
      tb.castShadow = true; T.ink(tb, 0.0008, false); tb.rotation.y = (i - 1.5) * 0.08; g.add(tb);
      if (o.burnt !== false) {
        const e = Ba(0.0048, 0x1a1410, x0 - 0.002, 0.0045, L / 2, { t: 0.0006 }); e.scale.set(1, 1, 1.6); e.rotation.y = tb.rotation.y; g.add(e);
      }
    }
    return g;
  }
  // 손잡이(고리)가 부러진 서재 열쇠. 눕힌 모습, 길이 약 10cm
  function buildKey(o = {}) {
    const g = new THREE.Group(), c = o.sooty ? 0x3b3936 : 0x5f5a52;
    g.add(Cy(0.0032, 0.0032, 0.064, c, 0.0, 0.0035, 0, { rz: PI / 2, seg: 10 }));
    g.add(Cy(0.0046, 0.0046, 0.004, c, -0.03, 0.0035, 0, { rz: PI / 2, seg: 10 }));
    g.add(Ba(0.0036, c, 0.033, 0.0035, 0));
    g.add(torus(0.011, 0.0027, c, -0.0455, 0.0035, 0, { rx: PI / 2, arc: PI * 1.15, rs: 6, ts: 16 }));
    g.children[g.children.length - 1].rotation.z = -PI * 0.575;
    g.add(B(0.004, 0.005, 0.004, 0x2a2826, -0.052, 0.0035, 0.008, { ry: 0.6, t: 0.0005 }));
    g.add(B(0.004, 0.005, 0.004, 0x2a2826, -0.052, 0.0035, -0.009, { ry: -0.5, t: 0.0005 }));
    g.add(B(0.013, 0.0032, 0.017, c, 0.025, 0.0035, 0.0095));
    [[0.022, 0.012], [0.028, 0.016]].forEach(([x, z]) => g.add(B(0.0022, 0.0034, 0.006, 0x151413, x, 0.0036, z, { ink: false })));
    if (o.sooty) [[-0.01, 0.002], [0.012, -0.002], [-0.04, 0.01]].forEach(([x, z]) => g.add(B(0.006, 0.0008, 0.004, 0x0d0d0e, x, 0.0072, z, { ink: false })));
    return g;
  }

  function mirrorTex() {
    return tex('mirror', 128, 320, (x, w, h) => {
        const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#c9d6db'); gr.addColorStop(0.5, '#9fb0b8'); gr.addColorStop(1, '#c2cfd4');
        x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 8; x.beginPath(); x.moveTo(20, 60); x.lineTo(70, 10); x.stroke(); x.beginPath(); x.moveTo(30, 120); x.lineTo(110, 40); x.stroke();
      });
  }
  R('pier-mirror', {
    name: '천장까지 닿는 화장 거울', room: '방3 메리의 파란 방', kind: 'floor', size: [1.1, 3.22, 0.46],
    mat: '흑호두나무와 금박 틀, 대형 은거울, 대리석 받침 선반',
    src: '9장 "dressing mirror" 천장에 닿을 듯함, 물잔이 놓인 구석 스탠드는 이 거울 뒤라 폽스의 시야에서 벗어남',
    role: '장치(시야 차단: 거울 뒤에 있는 동안 화격자가 보이지 않음)',
    desc: '방 북서쪽 구석을 비스듬히 가로질러 세운 키 큰 거울(천장 3.4m). 뒤쪽 삼각형 구석에 물 스탠드가 숨는다. 화격자까지 약 1.5m(5피트).',
    build: () => {
      const g = new THREE.Group();
      g.add(B(1.1, 0.42, 0.42, C.walnut, 0, 0.21, 0));
      g.add(B(1.06, 0.08, 0.02, C.walnutL, 0, 0.32, 0.215, { edges: false }));
      g.add(ext(shape([[-0.12, 0], [0.12, 0], [0.06, -0.06], [0, -0.09], [-0.06, -0.06]]), 0.02, C.gilt, 0, 0.42, 0.22));
      g.add(B(1.1, 0.03, 0.44, C.marbleW, 0, 0.435, 0.0));
      [-1, 1].forEach((s) => {
        g.add(B(0.09, 2.66, 0.07, C.walnut, s * 0.505, 1.78, -0.12));
        g.add(B(0.012, 2.4, 0.004, C.gilt, s * 0.505, 1.78, -0.083, { ink: false }));
        g.add(turned(0.3, 0.035, C.walnut, s * 0.505, 0.45, 0.05, BALUSTER));
      });
      g.add(B(1.1, 0.12, 0.08, C.walnut, 0, 3.07, -0.12));
      g.add(ext(shape([[-0.5, 0], [0.5, 0], [0.32, 0.06], [0.1, 0.07], [0, 0.14], [-0.1, 0.07], [-0.32, 0.06]]), 0.06, C.walnut, 0, 3.13, -0.12));
      g.add(Ba(0.03, C.gilt, 0, 3.2, -0.1, { t: 0.003 }));
      g.add(B(0.92, 2.5, 0.03, C.walnutD, 0, 1.75, -0.14));
      const mt = mirrorTex();
      g.add(sheet(0.9, 2.48, mt, 0, 1.75, -0.12, { ink: false }));
      return g;
    },
  });

  R('mary-fireplace', {
    name: '메리 방 벽난로와 화격자', room: '방3 메리의 파란 방', kind: 'wall', size: [1.75, 1.3, 0.52],
    mat: '백대리석 벽난로, 무쇠 석탄 화격자, 놋쇠 펜더',
    src: '9장 거울에서 5피트 떨어진 화격자(grate) 앞에 엘리너가 무릎 꿇고 뭔가를 떨어뜨림(쨍그랑), 석탄통(scuttle)을 통째로 쏟음 / 38장 꺼져 가는 재 위에 불쏘시개를 던짐',
    role: '장치(석탄을 한 덩이씩 들어내 열쇠와 편지 띠 찾기)',
    desc: '파란 방 서벽의 벽난로. 기본은 꺼져 가는 재. 상태: o.spilled 석탄을 쏟아 화격자와 바닥돌을 덮음, o.key 석탄 속 부러진 열쇠, o.strips 꼬인 편지 띠(쏟기 전엔 재 위, 쏟은 뒤엔 석탄 밑), o.fire 불이 활활.',
    build: (o) => buildMantel(Object.assign({ white: true, embers: !o.fire && !o.spilled }, o)),
  });

  R('coal-scuttle', {
    name: '석탄통(콜 호드)', room: '방3 메리의 파란 방', kind: 'floor', size: [0.32, 0.46, 0.44],
    mat: '검은 옻칠 판금(금박 줄 장식), 놋쇠 손잡이, 무연탄',
    src: '9장 석탄통(scuttle)을 통째로 잔불 위에 쏟고, 폽스가 석탄을 한 덩이씩 손으로 되담음',
    role: '장치',
    desc: '벽난로 옆의 주둥이 달린 석탄통. 상태: o.empty 비어 있음(쏟은 뒤), o.tipped 옆으로 쓰러짐.',
    build: (o) => {
      const g = new THREE.Group(), jc = 0x1e1c1b;
      g.add(Cy(0.13, 0.15, 0.03, jc, 0, 0.015, 0, { seg: 24 }));
      g.add(lathe([[0.14, 0.03], [0.15, 0.08], [0.14, 0.3], [0.13, 0.34], [0.125, 0.34]], jc, 0, 0, 0, { seg: 24 }));
      g.add(mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.004, 24), jc, 0, 0.032, 0, { ink: false }));
      [0.09, 0.29].forEach((y) => g.add(torus(0.148, 0.003, C.gilt, 0, y, 0, { rx: PI / 2, t: 0.001 })));
      // 비스듬한 주둥이
      const sp = new THREE.Shape(); sp.moveTo(-0.11, 0); sp.lineTo(0.11, 0); sp.lineTo(0.08, 0.17); sp.lineTo(-0.08, 0.17); sp.lineTo(-0.11, 0);
      g.add(ext(sp, 0.012, jc, 0, 0.36, 0.17, { rx: -0.95 }));
      [-1, 1].forEach((s) => g.add(B(0.012, 0.12, 0.2, jc, s * 0.1, 0.38, 0.1, { rx: -0.3 })));
      g.add(tube([[-0.14, 0.3, -0.02], [-0.12, 0.44, -0.02], [0, 0.48, -0.02], [0.12, 0.44, -0.02], [0.14, 0.3, -0.02]], 0.007, C.brass, { t: 0.002 }));
      g.add(tube([[-0.05, 0.12, -0.15], [0, 0.08, -0.17], [0.05, 0.12, -0.15]], 0.008, C.brass, { t: 0.002 }));
      if (!o.empty) coalPile(g, 14, 0, 0.3, 0.02, 0.1, 0.12, 0.03, 17, 0.05);
      if (o.tipped) { g.rotation.x = PI / 2 - 0.15; return center(grp(g)); }
      return center(grp(g));
    },
  });

  R('satin-armchair', {
    name: '수놓은 파란 공단 안락의자', room: '방3 메리의 파란 방', kind: 'floor', size: [0.72, 1.05, 0.76],
    mat: '로즈우드 틀, 꽃무늬 자수 하늘색 공단, 단추 박음',
    src: '6장 메리가 반쯤 기대 있던 수놓은 공단(embroidered satin) 안락의자, 파란 방',
    role: '분위기(고발 장면의 자리)',
    desc: '메리가 일어나며 엘리너를 가리키던 의자.',
    build: () => {
      const g = new THREE.Group(), sb = C.satinBlue, rw = C.rosewood;
      const emb = tex('satin-emb', 128, 128, (x, w, h) => {
        x.fillStyle = '#7090ba'; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < w; i += 3) x.fillRect(i, 0, 1, h);
        [[64, 64, 22], [30, 30, 10], [98, 98, 10], [98, 30, 9], [30, 98, 9]].forEach(([cx, cy, r]) => {
          for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? '#e9d7b8' : '#d9a7a7'; x.beginPath(); x.ellipse(cx + Math.cos(k) * r * 0.5, cy + Math.sin(k) * r * 0.5, r * 0.45, r * 0.25, k, 0, 7); x.fill(); }
          x.fillStyle = '#6f8a5a'; x.beginPath(); x.ellipse(cx + r, cy + r * 0.6, r * 0.5, r * 0.18, 0.8, 0, 7); x.fill();
        });
      });
      g.add(B(0.66, 0.1, 0.62, rw, 0, 0.38, 0));
      g.add(B(0.62, 0.12, 0.6, sb, 0, 0.49, 0.01));
      [-1, 1].forEach((s) => {
        g.add(turned(0.33, 0.03, rw, s * 0.29, 0.0, 0.26));
        g.add(rod([s * 0.29, 0, -0.32], [s * 0.29, 0.36, -0.26], 0.02, 0.024, rw));
        g.add(B(0.08, 0.22, 0.5, sb, s * 0.3, 0.64, -0.02, { edges: false }));
        g.add(tube([[s * 0.32, 0.52, 0.28], [s * 0.33, 0.68, 0.26], [s * 0.32, 0.76, 0.14], [s * 0.31, 0.78, -0.1]], 0.02, rw, { t: 0.005 }));
      });
      const back = new THREE.Group(); back.position.set(0, 0.52, -0.3); back.rotation.x = -0.14; g.add(back);
      back.add(B(0.6, 0.48, 0.1, sb, 0, 0.26, 0));
      back.add(sheet(0.5, 0.4, emb, 0, 0.26, 0.052, { ink: false }));
      back.add(tube([[-0.32, 0.0, 0.0], [-0.33, 0.35, 0.0], [-0.18, 0.52, 0.0], [0, 0.55, 0.0], [0.18, 0.52, 0.0], [0.33, 0.35, 0.0], [0.32, 0.0, 0.0]], 0.022, rw, { t: 0.005, n: 30 }));
      back.add(Ba(0.025, rw, 0, 0.57, 0.0));
      return g;
    },
  });

  R('water-stand', {
    name: '구석 스탠드와 물잔', room: '방3 메리의 파란 방(거울 뒤 구석)', kind: 'floor', size: [0.5, 0.94, 0.36],
    mat: '흑호두나무 삼각 구석 스탠드, 유리 물병과 텀블러',
    src: '9장 엘리너가 물 한 잔을 부탁함 — 구석 스탠드(stand) 위, 거울 뒤로 가야 닿는다',
    role: '장치(감시자를 거울 뒤로 보내는 핑계)',
    desc: '거울 뒤 삼각형 구석에 맞춘 3단 구석 스탠드. 위에 물병과 물잔. 등(−z)의 꼭짓점이 방 구석에 들어간다.',
    build: () => {
      const g = new THREE.Group();
      const tri = shape([[-0.25, -0.1], [0.25, -0.1], [0, 0.25]]);
      [0.72, 0.4, 0.1].forEach((y, i) => g.add(ext(tri, i ? 0.02 : 0.025, i ? C.walnutL : C.walnut, 0, y, 0.0, { rx: -PI / 2 })));
      [[-0.23, 0.09], [0.23, 0.09], [0, -0.23]].forEach(([x, z]) => g.add(turned(0.72, 0.018, C.walnut, x, 0, z, BALUSTER)));
      g.add(lathe([[0.04, 0], [0.045, 0.06], [0.04, 0.12], [0.016, 0.16], [0.014, 0.19], [0.018, 0.2]], null, -0.06, 0.735, 0.0, { mat: glass(0xd8e8ee, 0.4), ink: false }));
      g.add(lathe([[0.038, 0], [0.042, 0.05], [0.036, 0.09], [0, 0.09]], C.water, -0.06, 0.737, 0.0, { t: 0.001 }));
      g.add(lathe([[0.025, 0], [0.03, 0.1], [0.029, 0.1]], null, 0.08, 0.735, 0.0, { mat: glass(0xd8e8ee, 0.35), ink: false }));
      return center(grp(g));
    },
  });

  R('dressing-table', {
    name: '메리의 화장대와 향수병', room: '방3 메리의 파란 방', kind: 'floor', size: [1.12, 1.95, 0.52],
    mat: '로즈우드 대리석 상판 화장대, 회전 거울, 커트 글라스 향수병, 은 손거울과 빗',
    src: '36장 손수건의 향수 냄새 — 두 아가씨 화장대를 조사하니 그 향수는 메리 방에 있었다 / 35장 화장대 앞에 앉아 반지를 낀 메리',
    role: '단서(손수건 냄새와 같은 향수)',
    desc: '메리 방 화장대. 맨 오른쪽 향수병이 손수건 냄새와 같은 향수(방 4·6에서 냄새 대조). 고인이 메리 방으로 들어온 순간을 비추던 거울.',
    build: () => {
      const g = new THREE.Group(), rw = C.rosewood;
      g.add(B(1.1, 0.72, 0.5, rw, 0, 0.4, 0));
      g.add(B(1.12, 0.05, 0.52, 0x261510, 0, 0.025, 0));
      [[-0.3, 0.6], [0.3, 0.6], [0, 0.4], [0, 0.2]].forEach(([x, y], i) => {
        const w = i < 2 ? 0.5 : 1.02;
        g.add(B(w, 0.16, 0.02, C.mahog, x, y, 0.25));
        g.add(torus(0.016, 0.004, C.brass, x, y - 0.01, 0.265, { t: 0.001 }));
      });
      g.add(B(1.12, 0.03, 0.52, C.marbleW, 0, 0.775, 0));
      [-1, 1].forEach((s) => {
        g.add(B(0.24, 0.16, 0.3, rw, s * 0.42, 0.87, -0.08));
        g.add(B(0.2, 0.12, 0.02, C.mahog, s * 0.42, 0.87, 0.075));
        g.add(turned(0.7, 0.025, rw, s * 0.32, 0.95, -0.15, BALUSTER));
      });
      const m = new THREE.Group(); m.position.set(0, 1.4, -0.15); m.rotation.x = -0.08; g.add(m);
      m.add(B(0.56, 0.84, 0.035, rw, 0, 0, 0));
      m.add(sheet(0.48, 0.76, mirrorTex(), 0, 0, 0.019, { ink: false }));
      m.add(ext(shape([[-0.2, 0], [0.2, 0], [0.08, 0.08], [0, 0.13], [-0.08, 0.08]]), 0.035, rw, 0, 0.42, 0));
      [[-0.18, 0x9fb8a0], [-0.06, 0xd8c8e0], [0.14, 0xb9a0c8]].forEach(([x, c], i) => {
        g.add(lathe([[0.025, 0], [0.03, 0.02], [0.028, 0.07], [0.012, 0.09], [0.01, 0.1]], null, x, 0.79, 0.08, { mat: glass(c, 0.55), ink: false, seg: 8 }));
        g.add(Ba(0.014, C.gilt, x, 0.905, 0.08, { t: 0.001 }));
      });
      g.add(Cy(0.04, 0.045, 0.04, 0xe0d7c6, 0.32, 0.81, 0.1, { t: 0.002 }));
      g.add(B(0.07, 0.015, 0.2, C.nickel, -0.36, 0.797, 0.1, { ry: 0.3, t: 0.002 }));
      return g;
    },
  });

  R('perfume-flacon', {
    name: '메리의 향수병', room: '방3 메리의 화장대', kind: 'hand', size: [0.06, 0.13, 0.06],
    mat: '팔각 커트 글라스, 금박 마개, 연보랏빛 향수, 종이 라벨',
    src: '36장 손수건에서 난 뚜렷한 향수(perfume) 냄새가 메리 방의 향수와 같았다',
    role: '단서(냄새 대조)',
    desc: '메리 화장대의 향수병. 라벨 문구는 고증 추정(원작엔 향수 이름이 없다).',
    build: () => {
      const g = new THREE.Group();
      g.add(lathe([[0, 0], [0.028, 0.002], [0.03, 0.01], [0.03, 0.07], [0.022, 0.085], [0.009, 0.092], [0.009, 0.1], [0, 0.1]], null, 0, 0, 0, { mat: glass(0xe2d8ee, 0.45), ink: false, seg: 8 }));
      g.add(lathe([[0, 0.004], [0.025, 0.006], [0.026, 0.055], [0, 0.055]], 0xc9b4dc, 0, 0, 0, { seg: 8, t: 0.0008 }));
      g.add(lathe([[0.008, 0.098], [0.012, 0.1], [0.022, 0.115], [0.016, 0.128], [0, 0.13]], C.gilt, 0, 0, 0, { seg: 8, t: 0.001 }));
      const lab = tex('perfume-label', 96, 64, (x, w, h) => {
        x.fillStyle = '#efe5c8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a6a2a'; x.lineWidth = 3; x.strokeRect(4, 4, w - 8, h - 8);
        x.fillStyle = '#4a3218'; x.font = `italic 16px ${FONT.serif}`; x.textAlign = 'center'; x.fillText('Extrait', w / 2, 30); x.font = `11px ${FONT.serif}`; x.fillText('Paris', w / 2, 48);
      });
      g.add(sheet(0.032, 0.022, lab, 0, 0.04, 0.0305, { ink: false }));
      return g;
    },
  });

  R('broken-key', {
    name: '손잡이 부러진 서재 열쇠', room: '방3 메리 방 화격자(석탄 속) ← 2층 복도 가스등', kind: 'hand', size: [0.1, 0.008, 0.028],
    mat: '무쇠 장붓구멍 자물쇠 열쇠, 석탄 검댕',
    src: '8장 "The handle was broken", 다른 열쇠와 약간 다름 / 9장 "broken-handled key" — 폽스가 석탄 속에서 찾음',
    role: '단서(서재 문을 밖에서 잠그고 가져간 열쇠)',
    desc: '서재 복도 문의 열쇠. 고리(손잡이)가 반쯤 떨어져 나갔다. 상태: o.sooty=false 면 검댕 없는 깨끗한 모습(가스등 장식 속에 숨겼을 때).',
    build: (o) => center(grp(buildKey({ sooty: o.sooty !== false }))),
  });

  R('twisted-lighters', {
    name: '꼬인 편지 띠 4개(불쏘시개)', room: '방3 메리 방 화격자 ← 손님방 꽃병', kind: 'hand', size: [0.07, 0.012, 0.16],
    mat: '상업용 편지지 띠(세로로 고르게 찢음), 반쯤 탐, 핏방울',
    src: '22장 반쯤 탄 꼰 종잇조각 4개 / 38장 편지를 세로로 찢어 불쏘시개(lighters)로 꼬아 손님방 꽃병에 꽂았다가 메리 방 화격자에 던짐',
    role: '단서(클래버링 편지 복원 퍼즐)',
    desc: '머리 마는 종이처럼 꼰 띠 네 개, 한쪽 끝이 탔다. 상태: o.flat 이면 풀어서 편 띠 네 개(첫 장 왼쪽·오른쪽 여백, 둘째 장 첫째·셋째 띠)에 편지 글자가 보인다. o.burnt=false 면 타기 전(꽃병 속) 길이.',
    build: (o) => {
      if (!o.flat) return center(grp(buildLighters(o)));
      const g = new THREE.Group();
      [[0, 0], [0, 3], [1, 0], [1, 2]].forEach(([s, i], k) => {
        const p = paperMesh(0.032, 0.18, cropTex(clavSheetTex(s), i, 4), { crumple: 0.0015, nx: 2, ny: 8, seed: k + 3, curl: 0.002 });
        p.position.x = -0.06 + k * 0.04; g.add(p);
        g.add(B(0.032, 0.0015, 0.02, 0x2a1d14, -0.06 + k * 0.04, 0.0008, 0.098, { ink: false }));
      });
      return center(grp(g));
    },
  });

  R('spare-closet', {
    name: '손님방 벽장과 환기구', room: '방3 손님방(2층 통로 바로 위)', kind: 'floor', size: [1.72, 3.0, 1.47],
    mat: '회반죽 벽, 소나무 칠한 문과 선반, 무쇠 환기 격자, 먼지',
    src: '38장 하웰 방 옆 큰 손님방(large spare room)의 벽장(closet)으로 환기구가 열려 있어 아래 대화가 서재에 있는 것처럼 들렸다',
    role: '단서(엿듣기 장치, 먼지 위 발자국)',
    desc: '손님방 서벽에 붙은 깊이 1.45m 벽장(앞 +z가 방 쪽). 안쪽 왼벽 귀 높이(1.55m)에 2층 통로와 이어진 환기 격자. 상태: o.open 문이 열림, o.dust(기본) 바닥 먼지 위에 격자 앞에 선 발자국, o.ventOpen=false 격자 덧판 닫힘.',
    build: (o) => {
      const g = new THREE.Group(), W = 1.7, D = 1.45, H = 2.9, wall = 0xd9cfb8, pine = 0xb9a682;
      g.add(B(0.04, H, D, wall, -W / 2 + 0.02, H / 2, 0), B(0.04, H, D, wall, W / 2 - 0.02, H / 2, 0));
      g.add(B(W, H, 0.04, wall, 0, H / 2, -D / 2 + 0.02));
      g.add(B(W, 0.04, D, wall, 0, H - 0.02, 0));
      g.add(B(W - 0.08, 0.01, D - 0.04, 0x6e5a40, 0, 0.005, 0, { edges: false }));
      // 앞벽(문 양옆과 위)과 문틀
      g.add(B(0.48, H, 0.12, wall, -W / 2 + 0.24, H / 2, D / 2 - 0.06), B(0.47, H, 0.12, wall, W / 2 - 0.235, H / 2, D / 2 - 0.06));
      g.add(B(0.75, H - 2.3, 0.12, wall, 0.005, 2.3 + (H - 2.3) / 2, D / 2 - 0.06));
      const cs = casing(0.75, 2.3, pine, { cw: 0.12, d: 0.03 }); cs.position.set(0.005, 0, D / 2); g.add(cs);
      g.add(B(0.84, 0.1, 0.06, 0xd0c8b4, 0, 3.0 - 0.05, D / 2 + 0.01, { edges: false }));
      // 오른쪽 선반과 담요, 모자 상자
      [1.0, 1.7].forEach((y) => g.add(B(0.5, 0.025, D - 0.1, pine, W / 2 - 0.29, y, -0.02)));
      g.add(B(0.4, 0.18, 0.5, 0xb8a888, W / 2 - 0.3, 1.105, -0.2), B(0.36, 0.12, 0.45, 0x8a6a6a, W / 2 - 0.3, 1.25, -0.22));
      g.add(Cy(0.17, 0.17, 0.22, 0xa89a7a, W / 2 - 0.3, 1.82, -0.3));
      g.add(rod([-W / 2 + 0.05, 1.85, -D / 2 + 0.06], [W / 2 - 0.6, 1.85, -D / 2 + 0.06], 0.008, 0.008, C.iron));
      for (let i = 0; i < 3; i++) g.add(tube([[-0.5 + i * 0.25, 1.85, -D / 2 + 0.06], [-0.5 + i * 0.25, 1.82, -D / 2 + 0.12], [-0.5 + i * 0.25, 1.86, -D / 2 + 0.15]], 0.006, C.iron, { t: 0.002 }));
      // 왼쪽 안벽의 환기 격자(2층 통로와 같은 환기통)
      const rg = new THREE.Group(); rg.position.set(-W / 2 + 0.04, 0, -0.25); rg.rotation.y = PI / 2; g.add(rg);
      register(rg, 0.3, 0.24, 1.55, 0, o.ventOpen !== false);
      if (o.dust !== false) {
        const dt = tex('closet-dust', 256, 220, (x, w, h) => {
          x.fillStyle = 'rgba(150,140,120,.55)'; x.fillRect(0, 0, w, h);
          const r = rng(31); for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(110,100,85,${(0.2 * r()).toFixed(2)})`; x.fillRect(r() * w, r() * h, 2, 2); }
          x.fillStyle = 'rgba(90,72,50,.85)';
          [[50, 120, 0.2], [62, 70, 0.15], [92, 150, -0.1], [105, 96, -0.2]].forEach(([cx, cy, a]) => { x.beginPath(); x.ellipse(cx, cy, 11, 26, a, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx + Math.sin(a) * 30, cy + 34, 9, 10, a, 0, 7); x.fill(); });
        });
        g.add(sheet(W - 0.1, D - 0.1, dt, 0, 0.012, 0, { rx: -PI / 2, ink: false }));
      }
      const piv = new THREE.Group(); piv.position.set(-0.37, 0, D / 2 + 0.015); g.add(piv);
      piv.add(doorLeaf(0.75, 2.28, pine, { th: 0.035, cols: 1, rows: [0.06, 0.45, 0.52, 0.95] }));
      piv.add(Ba(0.02, 0xe8e0d0, 0.68, 1.0, 0.04, { t: 0.002 }));
      if (o.open) piv.rotation.y = -1.45;
      return g;
    },
  });

  R('spare-vase', {
    name: '손님방 꽃병(광둥 채색 자기)', room: '방3 손님방(벽난로 선반)', kind: 'hand', size: [0.15, 0.38, 0.15],
    mat: '광둥(Canton) 분채 자기 항아리형 꽃병',
    src: '38장 불쏘시개로 꼰 편지를 옆 손님방의 꽃병(vase)에 꽂아 둠("눈에 띄는 곳에 둔다") / 차 무역상 집안이라 중국 수출 자기는 고증 추정',
    role: '단서(불쏘시개의 첫 은닉처)',
    desc: '손님방 벽난로 선반 위 꽃병. 상태: o.lighters 이면 꼰 편지 띠 네 개가 꽂혀 있다.',
    build: (o) => {
      const g = new THREE.Group();
      const vt = tex('canton', 256, 128, (x, w, h) => {
        x.fillStyle = '#efe9da'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#3f6a54'; x.fillRect(0, 0, w, 14); x.fillRect(0, h - 14, w, 14);
        x.fillStyle = '#c4a24a'; x.fillRect(0, 14, w, 3); x.fillRect(0, h - 17, w, 3);
        for (let i = 0; i < 4; i++) {
          const cx = 32 + i * 64; x.fillStyle = '#f6f1e4'; x.fillRect(cx - 24, 30, 48, 68); x.strokeStyle = '#c4a24a'; x.lineWidth = 2; x.strokeRect(cx - 24, 30, 48, 68);
          x.fillStyle = '#d0707a'; x.beginPath(); x.arc(cx - 6, 56, 8, 0, 7); x.fill(); x.beginPath(); x.arc(cx + 9, 70, 6, 0, 7); x.fill();
          x.fillStyle = '#4f7a4a'; x.beginPath(); x.ellipse(cx, 80, 14, 5, 0.4, 0, 7); x.fill();
        }
      });
      const prof = [[0, 0], [0.045, 0], [0.05, 0.02], [0.07, 0.1], [0.075, 0.17], [0.06, 0.25], [0.032, 0.3], [0.03, 0.34], [0.042, 0.37], [0.04, 0.38]];
      g.add(lathe(prof, null, 0, 0, 0, { mat: T.mat(0xffffff, { map: vt }), seg: 28 }));
      g.add(Cy(0.03, 0.03, 0.002, 0x1a1612, 0, 0.379, 0, { ink: false }));
      if (o.lighters) for (let i = 0; i < 4; i++) {
        const a = i * PI / 2 + 0.3;
        g.add(rod([Math.cos(a) * 0.008, 0.25, Math.sin(a) * 0.008], [Math.cos(a) * 0.05, 0.44 + (i % 2) * 0.02, Math.sin(a) * 0.05], 0.004, 0.0035, 0xe8e0cc, { t: 0.0008 }));
      }
      return g;
    },
  });

  R('connecting-door', {
    name: '하웰 방–손님방 연결문', room: '방3 하웰 방·손님방 사이', kind: 'wall', size: [1.09, 2.88, 0.15],
    mat: '흰 칠 소나무 4패널 문, 도자기 손잡이, 무쇠 자물쇠',
    src: '38장 두 방 사이의 평소 잠가 두는 연결문을 열고 손님방 벽장 안에 섰다',
    role: '단서(평소 잠긴 문이 열려 있던 흔적)',
    desc: '하웰의 작은 앞방과 큰 손님방 사이 문(개구부 0.85×2.6m). 상태: o.open 열림, o.locked(기본) 열쇠가 꽂혀 잠김.',
    build: (o) => {
      const pc = 0xe4ddcc;
      const g = casing(0.85, 2.6, pc, { cw: 0.12, cap: false });
      g.add(B(0.85, 2.6, 0.004, 0x17130f, 0, 1.3, 0.002, { ink: false }));
      const piv = new THREE.Group(); piv.position.set(-0.425, 0, 0.03); g.add(piv);
      piv.add(doorLeaf(0.85, 2.59, pc, { panel: 0xd8d0be }));
      doorKnobs(piv, 0.76, 1.0, 0.05, C.brass, { knob: 0xf2eee4 });
      if (o.locked !== false && !o.open) { piv.add(B(0.006, 0.006, 0.05, C.iron, 0.76, 0.9, 0.05, { t: 0.001 })); piv.add(torus(0.013, 0.003, C.iron, 0.76, 0.9, 0.08, { t: 0.001 })); }
      if (o.open) piv.rotation.y = -1.2;
      return g;
    },
  });

  R('walnut-bed', {
    name: '호두나무 침대', room: '방3 손님방·하웰 방·엘리너 방', kind: 'floor', size: [1.5, 2.02, 2.06],
    mat: '흑호두나무 높은 머리판(버얼 패널), 흰 누비 이불과 베개',
    src: '고증 추정(1870년대 르네상스 리바이벌 침실 가구). 3층 각 방의 침대',
    role: '분위기',
    desc: '3층 방들의 침대. 머리 −z, 발치 +z. 상태: o.slept 이면 이불이 젖혀져 있다.',
    build: (o) => {
      const g = new THREE.Group(), hz = -0.98;
      [-1, 1].forEach((s) => {
        g.add(B(0.08, 1.8, 0.08, C.walnut, s * 0.71, 0.9, hz));
        g.add(B(0.08, 0.82, 0.08, C.walnut, s * 0.71, 0.41, 0.98));
        g.add(B(0.05, 0.2, 1.88, C.walnut, s * 0.71, 0.4, 0));
        g.add(Ba(0.04, C.walnutD, s * 0.71, 0.86, 0.98));
      });
      g.add(B(1.34, 1.0, 0.05, C.walnutL, 0, 1.15, hz));
      g.add(B(0.9, 0.5, 0.02, 0x7a5434, 0, 1.2, hz + 0.03, { edges: false }));
      g.add(ext(shape([[-0.75, 0], [0.75, 0], [0.55, 0.12], [0.15, 0.14], [0, 0.22], [-0.15, 0.14], [-0.55, 0.12]]), 0.06, C.walnut, 0, 1.8, hz));
      g.add(B(1.34, 0.45, 0.05, C.walnutL, 0, 0.6, 0.98));
      g.add(B(1.42, 0.06, 0.07, C.walnut, 0, 0.84, 0.98));
      g.add(B(1.36, 0.22, 1.88, 0xd9d2c0, 0, 0.6, 0));
      g.add(B(1.42, 0.05, o.slept ? 1.0 : 1.5, C.sheet, 0, 0.735, o.slept ? 0.42 : 0.18));
      if (o.slept) g.add(B(1.42, 0.08, 0.3, C.sheet, 0, 0.76, -0.12, { rx: 0.3 }));
      [-0.32, 0.32].forEach((x) => g.add(B(0.52, 0.12, 0.34, 0xf4f1e8, x, 0.79, hz + 0.25, { rx: -0.2 })));
      return g;
    },
  });

  R('laundry-basket', {
    name: '깨끗한 빨래 바구니(손수건 맨 위)', room: '방3 엘리너의 방', kind: 'floor', size: [0.72, 0.34, 0.5],
    mat: '버들가지 타원 바구니, 다림질한 리넨',
    src: '8장 요리사 케이트가 그저께 빨고 어제 아침 다린 손수건을 어제 오후 저녁 직전 바구니에 담아 엘리너 방에 갖다 놓음 / 36장 손수건이 맨 위, 그때 메리가 엘리너 방에 있었다',
    role: '단서(손수건 세탁 일정, 메리가 집어 간 시각)',
    desc: '저녁 직전 엘리너 방에 올라온 빨래 바구니. 상태: o.handkerchief(기본) 맨 위에 이니셜 손수건이 접혀 있다(=false 면 집어 간 뒤 빈자리).',
    build: (o) => {
      const g = new THREE.Group();
      const wt = tex('wicker', 128, 64, (x, w, h) => {
        x.fillStyle = '#a8864e'; x.fillRect(0, 0, w, h);
        for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) { x.fillStyle = (r + c) % 2 ? '#c4a466' : '#8a6a3a'; x.fillRect(c * 8, r * 8, 8, 6); }
      });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.26, 28, 1, true), T.mat(0xffffff, { map: wt, side: THREE.DoubleSide }));
      body.position.y = 0.13; body.scale.z = 0.68; body.castShadow = true; g.add(body);
      const bot = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.012, 28), 0x8a6a3a, 0, 0.006, 0, { ink: false }); bot.scale.z = 0.68; g.add(bot);
      const rim = torus(0.34, 0.014, 0x9a7a44, 0, 0.26, 0, { rx: PI / 2, t: 0.003 }); rim.scale.y = 0.68; g.add(rim);
      [-1, 1].forEach((s) => g.add(torus(0.05, 0.01, 0x9a7a44, s * 0.35, 0.27, 0, { ry: PI / 2, arc: PI, t: 0.002 })));
      g.add(B(0.46, 0.06, 0.3, C.sheet, 0, 0.22, 0, { t: 0.003 }));
      g.add(B(0.4, 0.04, 0.26, 0xf3efe2, 0.02, 0.27, 0.0, { ry: 0.1, t: 0.003 }));
      g.add(B(0.3, 0.025, 0.22, 0xe9e2d0, -0.03, 0.302, 0.01, { ry: -0.15, t: 0.003 }));
      if (o.handkerchief !== false) {
        const hk = hankyTex();
        g.add(sheet(0.15, 0.15, hk, 0.03, 0.317, 0.0, { rx: -PI / 2, rz: 0.3 }));
      } else g.add(B(0.15, 0.002, 0.15, 0xd9d2c0, 0.03, 0.315, 0, { ry: 0.3, ink: false }));
      return g;
    },
  });

  R('chewed-pulp', {
    name: '씹어서 뭉친 편지 펄프', room: '방3 하웰 방(구석)', kind: 'hand', size: [0.06, 0.022, 0.045],
    mat: '씹어서 뭉친 편지지, 잉크 얼룩',
    src: '38장 더 위험한 편지(변호사 소환 편지)를 씹어 펄프로 만들어 구석에 던짐',
    role: '단서(공정성 보강: 하웰 방에만 있는 증거)',
    desc: '하웰 방 구석에 떨어진 회백색 종이 뭉치 셋. 잉크 자국이 군데군데 남았다.',
    build: () => {
      const g = new THREE.Group(), r = rng(41);
      [[0, 0, 0.011], [0.022, 0.012, 0.008], [-0.018, 0.01, 0.007]].forEach(([x, z, s]) => {
        const m = mesh(new THREE.DodecahedronGeometry(s, 1), 0xd9d3c4, x, s * 0.9, z, { t: 0.0008 });
        m.scale.set(1.2, 0.85, 1); m.rotation.set(r() * 3, r() * 3, r() * 3); g.add(m);
        g.add(B(0.003, 0.002, 0.002, 0x2a2a40, x + s * 0.5, s * 1.6, z, { ink: false }));
      });
      return center(grp(g));
    },
  });

  // ================================================================ 방 4. 그라이스의 집, 계단 꼭대기 방(추적 압축)
  R('mayflower-desk', {
    name: '메이플라워호 시절 같은 낡은 책상', room: '방4 그라이스의 방', kind: 'floor', size: [0.92, 1.0, 0.6],
    mat: '닳은 참나무(17세기 뉴잉글랜드식 경사 뚜껑 책상), 쇠 경첩, 나무 손잡이',
    src: '14장·22장 메이플라워호에서 온 듯한 낡은 책상, 맨 위 서랍에 불탄 종잇조각, 다른 서랍에 사진 두 장',
    role: '장치(서류 묶음 서랍)',
    desc: '공 모양 선반 다리와 상자형 받침 위에 경사 뚜껑 문서함을 얹은 필그림 시대풍 책상. 상태: o.open 뚜껑이 들려 칸막이 속 서류가 보임, o.drawer 서랍이 당겨져 불탄 종잇조각이 보임.',
    build: (o) => {
      const g = new THREE.Group(), oc = C.oakOld;
      const BR = [[0.6, 0], [1, 0.06], [1, 0.12], [0.55, 0.16], [0.95, 0.28], [0.55, 0.4], [0.6, 0.46], [1, 0.52], [0.55, 0.58], [0.55, 0.9], [0.85, 0.92], [0.85, 1], [0, 1]];
      [[-0.4, 0.24], [0.4, 0.24], [-0.4, -0.24], [0.4, -0.24]].forEach(([x, z]) => {
        g.add(Ba(0.035, oc, x, 0.035, z));
        g.add(turned(0.5, 0.035, oc, x, 0.06, z, BR));
      });
      [[0, 0.24, 0.84, 0.04], [0, -0.24, 0.84, 0.04]].forEach(([x, z, w, h]) => g.add(B(w, h, 0.04, oc, x, 0.12, z)));
      [-0.4, 0.4].forEach((x) => g.add(B(0.04, 0.04, 0.46, oc, x, 0.12, 0)));
      g.add(B(0.88, 0.14, 0.54, oc, 0, 0.62, 0));
      const dz = o.drawer ? 0.3 : 0;
      g.add(B(0.6, 0.1, 0.02, 0x5e4630, 0, 0.62, 0.275 + dz));
      g.add(Ba(0.016, 0x3e2e1e, 0, 0.62, 0.29 + dz, { t: 0.002 }));
      if (o.drawer) {
        g.add(B(0.56, 0.01, 0.46, 0x5e4630, 0, 0.575, 0.05 + dz));
        const r = rng(51);
        for (let i = 0; i < 5; i++) g.add(B(0.04 + r() * 0.03, 0.002, 0.03 + r() * 0.02, i % 2 ? 0x1c1612 : 0x6a5a40, -0.15 + i * 0.07, 0.582, 0.05 + dz + (r() - 0.5) * 0.15, { ry: r() * 3, ink: false }));
      }
      g.add(B(0.92, 0.03, 0.58, oc, 0, 0.705, 0));
      // 문서함과 경사 뚜껑
      g.add(B(0.88, 0.08, 0.5, oc, 0, 0.76, -0.02));
      const chip = tex('chip-carve', 256, 48, (x, w, h) => {
        x.fillStyle = '#5a4430'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(30,20,10,.7)'; x.lineWidth = 2;
        for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(16 + i * 32, h, 14, PI, 0); x.stroke(); x.beginPath(); x.arc(16 + i * 32, h, 8, PI, 0); x.stroke(); }
      });
      g.add(sheet(0.86, 0.075, chip, 0, 0.76, 0.231, { ink: false }));
      [-1, 1].forEach((s) => g.add(ext(shape([[-0.25, 0], [0.25, 0], [0.25, 0.2], [-0.15, 0.2]]), 0.025, oc, s * 0.4375, 0.8, -0.02, { ry: PI / 2 })));
      g.add(B(0.88, 0.2, 0.025, oc, 0, 0.9, -0.255));
      if (o.open) {
        for (let i = 0; i < 6; i++) g.add(B(0.01, 0.16, 0.18, 0x6a5038, -0.35 + i * 0.14, 0.88, -0.15));
        g.add(B(0.84, 0.01, 0.18, 0x6a5038, 0, 0.88, -0.15));
        for (let i = 0; i < 5; i++) g.add(B(0.1, 0.06, 0.12, C.paperOld, -0.28 + i * 0.14, 0.835 + (i % 2) * 0.08, -0.14, { t: 0.002 }));
      }
      const lid = new THREE.Group(); lid.position.set(0, 1.0, -0.25); g.add(lid);
      lid.add(B(0.9, 0.022, 0.46, oc, 0, 0, 0.21, { rx: 0.455 }));
      lid.children[0].position.set(0, -0.1, 0.205);
      if (o.open) lid.rotation.x = -1.2;
      [-0.25, 0.25].forEach((x) => g.add(B(0.05, 0.012, 0.02, C.iron, x, 1.0, -0.255, { t: 0.002 })));
      return g;
    },
  });

  R('base-burner-stove', {
    name: '방 한가운데의 거대한 무쇠 난로', room: '방4 그라이스의 방', kind: 'floor', size: [0.9, 2.0, 0.9],
    mat: '무쇠 베이스버너(무연탄용), 니켈 띠와 꼭지, 운모 창, 아연 난로판, 연통',
    src: '14장 방 한가운데 거대한 난로, 문이 끼익 열리고 쾅 닫힘, 부지깽이 / 형태는 1870년대 미국 베이스버너 고증',
    role: '분위기(그라이스가 시선을 두는 사물)',
    desc: '운모 창으로 불빛이 비치는 베이스버너. 뒤로 연통이 나간다. 상태: o.lit=false 불 꺼짐, o.open 투입구 문이 열림.',
    build: (o) => {
      const g = new THREE.Group(), ir = C.iron, ni = C.nickel, lit = o.lit !== false;
      g.add(B(0.9, 0.012, 0.9, 0x9a9c9a, 0, 0.006, 0));
      [[-0.26, 0.24], [0.26, 0.24], [-0.26, -0.24], [0.26, -0.24]].forEach(([x, z]) => g.add(tube([[x * 0.8, 0.3, z * 0.8], [x * 1.05, 0.18, z * 1.05], [x * 1.1, 0.05, z * 1.1], [x * 1.18, 0.02, z * 1.18]], 0.025, ir, { t: 0.005 })));
      g.add(B(0.62, 0.3, 0.58, ir, 0, 0.42, 0));
      g.add(B(0.66, 0.03, 0.62, ni, 0, 0.585, 0));
      g.add(B(0.3, 0.16, 0.02, ir, 0, 0.42, 0.3));
      g.add(Ba(0.015, ni, 0.1, 0.42, 0.32, { t: 0.002 }));
      g.add(lathe([[0.3, 0.6], [0.32, 0.64], [0.31, 0.96], [0.33, 1.0], [0, 1.0]], ir, 0, 0, 0, { seg: 8, edges: true }));
      for (let i = 0; i < 6; i++) {
        const a = i * PI / 3 + PI / 8, r = 0.305;
        g.add(B(0.14, 0.2, 0.01, lit ? 0xf2a24a : 0x6a4a2a, Math.sin(a) * r, 0.8, Math.cos(a) * r, { ry: a, t: 0.002 }));
        if (lit) g.add(T.glow(0xffa040, 0.1, 0.16, 0.004, Math.sin(a) * (r + 0.006), 0.8, Math.cos(a) * (r + 0.006)));
      }
      g.add(torus(0.325, 0.012, ni, 0, 0.98, 0, { rx: PI / 2, t: 0.003 }));
      g.add(lathe([[0.3, 1.0], [0.24, 1.12], [0.25, 1.36], [0.3, 1.42], [0.26, 1.5], [0.12, 1.62], [0.08, 1.66], [0, 1.66]], ir, 0, 0, 0, { seg: 24 }));
      g.add(torus(0.255, 0.01, ni, 0, 1.36, 0, { rx: PI / 2, t: 0.003 }));
      g.add(lathe([[0, 1.66], [0.05, 1.68], [0.07, 1.74], [0.04, 1.8], [0.05, 1.84], [0, 1.88]], ni, 0, 0, 0));
      // 투입구 문(끼익)
      const door = new THREE.Group(); door.position.set(-0.11, 1.12, 0.245); g.add(door);
      door.add(B(0.22, 0.2, 0.02, ir, 0.11, 0.1, 0.0));
      door.add(B(0.05, 0.02, 0.02, ni, 0.18, 0.1, 0.02, { t: 0.002 }));
      if (o.open) door.rotation.y = -1.6;
      // 연통
      g.add(rod([0, 1.55, -0.2], [0, 1.98, -0.25], 0.075, 0.075, 0x2a2a2a, { seg: 16 }));
      g.add(Cy(0.08, 0.08, 0.02, ni, 0, 1.8, -0.23, { t: 0.002 }));
      // 부지깽이
      g.add(rod([0.38, 0.02, 0.2], [0.42, 0.78, 0.12], 0.008, 0.008, ir));
      g.add(torus(0.025, 0.006, ni, 0.425, 0.81, 0.115, { t: 0.002 }));
      g.add(B(0.05, 0.012, 0.012, ir, 0.4, 0.03, 0.22, { t: 0.002 }));
      return g;
    },
  });

  R('fish-tank', {
    name: '우울한 물고기가 든 수조', room: '방4 그라이스의 방', kind: 'floor', size: [0.66, 1.16, 0.42],
    mat: '무쇠 틀 유리 수조, 흑호두나무 받침, 모래·돌·수초, 잿빛 금붕어 셋',
    src: '35장 우울한 물고기 두세 마리가 헤엄치는 수조(tank)를 들여다보며 고민',
    role: '분위기(그라이스의 시선이 머무는 사물)',
    desc: '창가의 받침 위 수조. 칙칙한 물고기 세 마리.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(0.62, 0.04, 0.4, C.walnut, 0, 0.72, 0));
      [[-0.28, 0.17], [0.28, 0.17], [-0.28, -0.17], [0.28, -0.17]].forEach(([x, z]) => g.add(turned(0.7, 0.022, C.walnut, x, 0, z)));
      g.add(B(0.56, 0.02, 0.34, C.walnutD, 0, 0.2, 0));
      const y0 = 0.74, W = 0.6, H = 0.4, D = 0.36;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.02, H, 0.02, C.iron, sx * W / 2, y0 + H / 2, sz * D / 2, { t: 0.002 })));
      [y0 + 0.01, y0 + H].forEach((y) => { g.add(B(W, 0.02, 0.02, C.iron, 0, y, D / 2, { t: 0.002 }), B(W, 0.02, 0.02, C.iron, 0, y, -D / 2, { t: 0.002 })); g.add(B(0.02, 0.02, D, C.iron, -W / 2, y, 0, { t: 0.002 }), B(0.02, 0.02, D, C.iron, W / 2, y, 0, { t: 0.002 })); });
      g.add(B(W - 0.01, H - 0.02, D - 0.01, null, 0, y0 + H / 2, 0, { mat: glass(0xcfe3e0, 0.18), ink: false, shadow: false }));
      g.add(B(W - 0.03, H - 0.08, D - 0.03, null, 0, y0 + (H - 0.08) / 2 + 0.01, 0, { mat: glass(0x7fa69a, 0.28), ink: false, shadow: false }));
      g.add(B(W - 0.03, 0.04, D - 0.03, 0xb9a57e, 0, y0 + 0.03, 0, { edges: false }));
      g.add(mesh(new THREE.DodecahedronGeometry(0.06, 0), 0x6e6a60, 0.15, y0 + 0.07, -0.06, { t: 0.003, edges: true }));
      [[-0.18, -0.08], [-0.12, -0.1], [0.05, -0.12]].forEach(([x, z], i) => g.add(tube([[x, y0 + 0.05, z], [x + 0.02, y0 + 0.15, z], [x - 0.01, y0 + 0.26 + i * 0.02, z + 0.02]], 0.006, 0x3e6a3a, { t: 0.002 })));
      [[-0.1, 0.2, 0.05, 0.3], [0.08, 0.14, 0.08, -0.4], [0.18, 0.24, -0.02, 2.8]].forEach(([x, y, z, a]) => {
        const f = Ba(0.03, 0x8a7a62, x, y0 + y, z, { t: 0.002 }); f.scale.set(1.6, 0.8, 0.5); f.rotation.y = a; g.add(f);
        g.add(ext(shape([[0, 0], [0.03, 0.02], [0.03, -0.02]]), 0.004, 0x7a6a52, x - Math.cos(a) * 0.05, y0 + y, z + Math.sin(a) * 0.05, { ry: a }));
      });
      return g;
    },
  });

  R('horsehair-sofa', {
    name: '딱딱한 말총 소파', room: '방4 그라이스의 방', kind: 'floor', size: [1.9, 0.94, 0.7],
    mat: '마호가니 엠파이어식 두루마리 팔걸이, 검은 말총 천',
    src: '14장 딱딱한 소파(hard sofa)',
    role: '분위기(레이먼드가 앉는 자리)',
    desc: '오래된 엠파이어식 말총 소파. 좌판이 납작하고 딱딱하다.',
    build: () => {
      const g = new THREE.Group(), hh = 0x1f1e20, mh = C.mahog;
      g.add(B(1.7, 0.14, 0.62, mh, 0, 0.33, 0));
      g.add(B(1.66, 0.08, 0.6, hh, 0, 0.44, 0.01));
      g.add(B(1.7, 0.4, 0.1, hh, 0, 0.66, -0.27, { rx: -0.08 }));
      g.add(B(1.74, 0.07, 0.12, mh, 0, 0.88, -0.29));
      [-1, 1].forEach((s) => {
        g.add(ext(shape([[-0.3, 0], [0.3, 0], [0.32, 0.3], [0.26, 0.42], [0.16, 0.44], [0.12, 0.36], [0.18, 0.3], [-0.26, 0.26], [-0.3, 0.2]]), 0.1, mh, s * 0.9, 0.3, 0.0, { ry: s * PI / 2 }));
        g.add(Cy(0.06, 0.06, 0.5, hh, s * 0.84, 0.6, 0.02, { rx: PI / 2 }));
        [0.25, -0.25].forEach((z) => g.add(lathe([[0.03, 0], [0.05, 0.06], [0.06, 0.14], [0.04, 0.22], [0.05, 0.26], [0, 0.26]], mh, s * 0.78, 0, z)));
      });
      return g;
    },
  });

  R('old-painting', {
    name: '아주 낡은 그림', room: '방4 그라이스의 방', kind: 'wall', size: [0.82, 0.66, 0.07],
    mat: '갈라진 유화(어두운 니스), 칠이 벗겨진 금박 액자',
    src: '14장 벽의 아주 낡은 그림',
    role: '분위기',
    desc: '그라이스 방 벽에 걸린 거무스름한 풍경화(중심 높이 1.6m). 가장자리의 금박이 벗겨져 흰 바탕이 보인다.',
    build: () => {
      const g = new THREE.Group(), y = 1.6;
      const t = tex('old-paint', 256, 200, (x, w, h) => {
        const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a3e26'); gr.addColorStop(1, '#1e1a10');
        x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(160,130,70,.35)'; x.beginPath(); x.arc(180, 60, 30, 0, 7); x.fill();
        x.fillStyle = '#16140c'; x.beginPath(); x.moveTo(0, h); x.lineTo(0, 130); x.lineTo(60, 100); x.lineTo(120, 140); x.lineTo(200, 110); x.lineTo(w, 150); x.lineTo(w, h); x.fill();
        x.fillStyle = '#2a2414'; x.fillRect(60, 60, 12, 80); x.beginPath(); x.arc(66, 58, 26, 0, 7); x.fill();
        x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 1; const r = rng(61);
        for (let i = 0; i < 70; i++) { const px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 18, py + (r() - 0.5) * 18); x.stroke(); }
      });
      g.add(sheet(0.66, 0.5, t, 0, y, 0.025));
      g.add(B(0.66, 0.5, 0.02, 0x2a2010, 0, y, 0.012, { ink: false }));
      [[0, y + 0.29, 0.82, 0.08], [0, y - 0.29, 0.82, 0.08]].forEach(([fx, fy, w, h]) => g.add(B(w, h, 0.06, 0x9a7a40, fx, fy, 0.03)));
      [-0.37, 0.37].forEach((fx) => g.add(B(0.08, 0.5, 0.06, 0x9a7a40, fx, y, 0.03)));
      [[-0.38, y + 0.3], [0.2, y - 0.31], [0.38, y + 0.05]].forEach(([fx, fy]) => g.add(B(0.05, 0.03, 0.004, 0xe8e0cc, fx, fy, 0.062, { ink: false })));
      return g;
    },
  });

  R('clavering-card', {
    name: '클래버링 명함', room: '방4 서류 묶음', kind: 'hand', size: [0.08, 0.002, 0.042],
    mat: '두꺼운 흰 판지 명함, 시원한 필체',
    src: '19장 "Henry Ritchie Clavering", 시원하고 멋진 필체 — 불탄 편지 서명 "H—chie"와 대조',
    role: '단서(필체 대조, 로빈스 명함과 비교)',
    desc: '클래버링이 사무실에서 건넨 명함. 서명과 같은 손이 쓴 이름.',
    build: () => {
      const t = tex('clav-card', 320, 168, (x, w, h) => {
        x.fillStyle = '#f7f4ea'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.1)'; x.strokeRect(1, 1, w - 2, h - 2);
        x.fillStyle = 'rgba(15,15,30,.92)'; x.font = `bold 25px ${FONT.hand}`; x.textAlign = 'center'; x.fillText('Henry Ritchie Clavering', w / 2, h / 2 + 4);
        x.font = `13px ${FONT.serif}`; x.fillText('Portland Place, London', w / 2, h - 22);
      });
      return grp(paperMesh(0.08, 0.042, t, { curl: 0.001, nx: 4, ny: 2 }));
    },
  });

  R('cabinet-photos', {
    name: '사진 두 장(엘리너와 메리)', room: '방4 그라이스 책상 서랍', kind: 'hand', size: [0.24, 0.004, 0.17],
    mat: '캐비닛 카드(알부민 인화를 두꺼운 판지에 붙임)',
    src: '25장 엘리너 사진(벽난로 선반)과 메리의 아주 좋은 사진(책상) — 쿡이 메리 사진을 집어 들고 "Why! here she is"',
    role: '단서(사진 대질: 비밀 신부는 메리)',
    desc: '왼쪽은 짙은 머리의 엘리너, 오른쪽은 아주 연한 금발의 메리. 판지 아래 여백에 사진관 이름(번지는 가려짐).',
    build: () => {
      const g = new THREE.Group();
      [['eleanore', '#3a2a1e', '#2a2220', -0.06], ['mary', '#d9c18a', '#e6dccb', 0.06]].forEach(([k, hair, dress, x]) => {
        const t = tex('photo-' + k, 216, 330, (c, w, h) => {
          c.fillStyle = '#e9e1cc'; c.fillRect(0, 0, w, h);
          const gr = c.createRadialGradient(w / 2, 120, 10, w / 2, 130, 140); gr.addColorStop(0, '#d8c39a'); gr.addColorStop(1, '#8a6e48');
          c.fillStyle = gr; c.fillRect(14, 14, w - 28, h - 70);
          c.fillStyle = dress === '#2a2220' ? '#3a2e24' : '#c9b48e'; c.beginPath(); c.ellipse(w / 2, 250, 70, 60, 0, PI, 0); c.fill();
          c.fillStyle = '#e2c9a6'; c.fillRect(w / 2 - 12, 150, 24, 40);
          c.beginPath(); c.ellipse(w / 2, 125, 34, 44, 0, 0, 7); c.fill();
          c.fillStyle = hair === '#3a2a1e' ? '#3a2a1e' : '#cfb47a'; c.beginPath(); c.ellipse(w / 2, 100, 40, 30, 0, PI, 0); c.fill();
          c.beginPath(); c.ellipse(w / 2 + 28, 120, 12, 26, 0.2, 0, 7); c.fill(); c.beginPath(); c.ellipse(w / 2 - 28, 120, 12, 26, -0.2, 0, 7); c.fill();
          c.fillStyle = '#4a3624'; c.beginPath(); c.arc(w / 2 - 12, 122, 3, 0, 7); c.fill(); c.beginPath(); c.arc(w / 2 + 12, 122, 3, 0, 7); c.fill();
          c.fillStyle = '#5a4030'; c.font = `11px ${FONT.serif}`; c.textAlign = 'center'; c.fillText('⸺ BROADWAY, N.Y.', w / 2, h - 24);
        });
        g.add(paperMesh(0.108, 0.165, t, { x, curl: 0.002, nx: 3, ny: 4, rz: x < 0 ? 0.06 : -0.04 }));
        g.add(B(0.108, 0.0025, 0.165, 0xd9cfb6, x, 0.00125, 0, { ry: x < 0 ? 0.06 : -0.04, ink: false }));
      });
      return g;
    },
  });

  R('restored-letter', {
    name: '풀로 붙여 복원한 불평 편지', room: '방4 그라이스의 방', kind: 'hand', size: [0.27, 0.004, 0.21],
    mat: '받침 종이 두 장, 반쯤 탄 편지 띠 네 개, 풀(mucilage) 자국, 핏방울',
    src: '22장 레이먼드가 띠를 상업용 편지지 폭에 맞춰 풀로 붙여 복원, 날짜 줄의 "h"로 March를 추정, 서명 "H—chie" / 38장 전문 "Hoffman House, March 1, 1876 … Henry Ritchie Clavering"',
    role: '단서(메리와 클래버링의 관계, 엘리너가 가져간 종이가 아님)',
    desc: '상업용 편지지(0.127×0.203m) 두 장 크기 받침에 남은 띠 넷을 제자리에 붙였다. 첫 장은 1·4번 띠, 둘째 장은 1·3번 띠만 남아 가운데가 비었다.',
    build: () => {
      const g = new THREE.Group();
      [[-0.067, 0], [0.067, 1]].forEach(([x, s]) => {
        g.add(B(0.127, 0.002, 0.203, 0xd8d0bc, x, 0.001, 0, { t: 0.0008 }));
        (s ? [0, 2] : [0, 3]).forEach((i) => {
          const p = paperMesh(0.0318, 0.2, cropTex(clavSheetTex(s), i, 4), { crumple: 0.0008, nx: 2, ny: 6, seed: 7 + i });
          p.position.set(x - 0.0635 + 0.0159 + i * 0.03175, 0.0022, 0.0); g.add(p);
          g.add(B(0.036, 0.0005, 0.205, 0xc8b27a, x - 0.0635 + 0.0159 + i * 0.03175, 0.0021, 0, { ink: false }));
        });
      });
      return g;
    },
  });

  R('brown-report', {
    name: '런던 브라운 보고서와 찢긴 봉투', room: '방4 그라이스의 방', kind: 'hand', size: [0.3, 0.008, 0.33],
    mat: '푸르스름한 풀스캡 보고서, 찢긴 봉투 조각과 소인',
    src: '22장 클래버링 신상·이력 보고서, 휴지통의 찢긴 봉투 "Amy Belden"과 소인 "F⸺, N.Y."',
    role: '단서(벨든과 F⸺로 가는 고리)',
    desc: '그라이스의 런던 동업자 브라운이 보낸 보고서 한 장과 동봉한 봉투 조각. 보고서 본문은 원작에 인용되지 않아 머리글만 쓰고 나머지는 읽히지 않는 필기로 처리.',
    build: () => {
      const g = new THREE.Group();
      const t = tex('brown', 256, 410, (x, w, h) => {
        x.fillStyle = '#dde4e6'; x.fillRect(0, 0, w, h); ruled(x, w, h, 40, 14, 'rgba(120,140,170,.35)');
        x.fillStyle = 'rgba(25,25,40,.9)'; x.font = `14px ${FONT.hand}`; x.fillText('London, ⸺ 1876.', 120, 30);
        x.font = `bold 15px ${FONT.hand}`; x.fillText('Henry Ritchie Clavering.', 18, 66);
        scribble(x, 18, 92, w - 14, 14, 20, 91);
      });
      g.add(paperMesh(0.2, 0.32, t, { x: -0.04, rz: 0.05, crumple: 0.002, foldY: 0.003 }));
      const e = tex('belden-env', 200, 120, (x, w, h) => {
        x.fillStyle = '#efe7d4'; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(20,20,35,.9)'; x.font = `18px ${FONT.hand}`; x.fillText('Amy Belden', 40, 74);
        x.strokeStyle = 'rgba(40,40,90,.7)'; x.lineWidth = 2; x.beginPath(); x.arc(160, 34, 22, 0, 7); x.stroke();
        x.fillStyle = 'rgba(40,40,90,.75)'; x.font = `9px ${FONT.type}`; x.textAlign = 'center'; x.fillText('F⸺', 160, 30); x.fillText('N.Y.', 160, 44);
        x.fillStyle = '#efe7d4'; x.beginPath(); x.moveTo(0, h); x.lineTo(30, h - 20); x.lineTo(60, h - 6); x.lineTo(95, h - 24); x.lineTo(140, h - 4); x.lineTo(w, h - 18); x.lineTo(w, h); x.fill();
      });
      g.add(paperMesh(0.11, 0.066, e, { x: 0.09, z: 0.12, rz: -0.3, crumple: 0.002, y: 0.004 }));
      return center(grp(g));
    },
  });

  R('herald-notice', {
    name: '헤럴드 한나 현상 광고(신문 오린 것)', room: '방4 그라이스의 방', kind: 'hand', size: [0.07, 0.002, 0.13],
    mat: '신문 용지(누렇게 바램), 활자',
    src: '11장 Herald 현상 광고: 한나 체스터, 약 25세, 키 크고 날씬, 붉은 기 도는 짙은 갈색 머리, 갈색·흰색 체크 깅엄 드레스, 낡은 빨강·초록 담요 숄, 오른손목 화상 흉터, 왼 관자놀이 천연두 자국',
    role: '단서(한나 신원 확인: 손목 흉터)',
    desc: '신문에서 오린 현상 광고 한 단. 원문 광고 전문이 정독 노트에 없어 요지를 영어로 재구성했다(설계서 참고).',
    build: () => {
      const t = tex('herald', 160, 300, (x, w, h) => {
        x.fillStyle = '#e4dcc4'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#1e1a16'; x.textAlign = 'center'; x.font = `bold 13px ${FONT.type}`; x.fillText('LIBERAL REWARD.', w / 2, 20);
        x.textAlign = 'left'; x.font = `9.5px ${FONT.type}`;
        wrap(x, 'The relatives of the late Horatio Leavenworth, Esq., will pay a liberal reward for information of the whereabouts of HANNAH CHESTER, missing from the house, ⸺ Fifth Avenue, since the evening of March 4th. Irish, about twenty-five; tall, slender; dark auburn hair; small hands, needle-pricked; large feet. Wore a brown and white check gingham dress, and an old red and green blanket shawl. A large scar of a burn on the right wrist; one or two pockmarks on the left temple.', 6, 38, w - 12, 11.5);
        stains(x, w, h, 71, 0.06, 4);
      });
      return grp(paperMesh(0.07, 0.13, t, { crumple: 0.0015, nx: 3, ny: 6 }));
    },
  });

  R('hotel-register', {
    name: '호텔 유니언 방명록(펼침)', room: '방4 그라이스의 방', kind: 'hand', size: [0.62, 0.05, 0.43],
    mat: '반가죽 장정 대장, 괘선 페이지, 여러 손의 잉크 서명',
    src: '24장 Hotel Union 방명록: 레번워스 일가 이름 반 페이지 아래에 클래버링',
    role: '단서(같은 휴양지에 있었음, 날짜 맞추기)',
    desc: '1875년 7월 R⸺의 호텔 방명록 한 면. 레번워스 일가(7월 3일) 아래쪽에 클래버링(7월 6일). 항목 문구는 고증 재구성.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(0.62, 0.012, 0.43, 0x3a2418, 0, 0.006, 0));
      g.add(B(0.03, 0.03, 0.43, 0x6a2a1e, 0, 0.02, 0, { t: 0.002 }));
      [-1, 1].forEach((s) => g.add(B(0.29, 0.028, 0.41, 0xe8dfc6, s * 0.153, 0.026, 0, { t: 0.0015 })));
      const page = (k, rows) => tex('register-' + k, 256, 360, (x, w, h) => {
        x.fillStyle = '#ece3cb'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(160,60,60,.5)'; [60, 190].forEach((cx) => { x.beginPath(); x.moveTo(cx, 20); x.lineTo(cx, h); x.stroke(); });
        x.strokeStyle = 'rgba(80,110,160,.35)'; for (let y = 34; y < h; y += 16) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
        x.fillStyle = '#3a2a1a'; x.font = `bold 10px ${FONT.type}`; x.fillText('DATE', 14, 28); x.fillText('NAME', 100, 28); x.fillText('RESIDENCE', 196, 28);
        rows.forEach(([d, n, r], i) => { x.fillStyle = 'rgba(25,25,45,.85)'; x.font = `11px ${FONT.hand}`; x.fillText(d, 6, 47 + i * 16); x.fillText(n, 64, 47 + i * 16); x.fillText(r, 194, 47 + i * 16); });
      });
      const L = [['July 2', 'J. Dwight & wife', 'N.Y.'], ['', 'Mrs. H. Price', 'Brooklyn'], ['July 3', 'H. Leavenworth', 'New York'], ['', 'Miss Mary Leavenworth', 'N.Y.'], ['', 'Miss Eleanore Leavenworth', 'N.Y.'], ['', 'Maid', ''], ['', 'R. Dennison', 'Albany'], ['July 4', 'C. Somers', 'Troy']];
      const Rr = [['July 5', 'F. Gage & daughter', 'Phila.'], ['', 'T. Lyman', 'Boston'], ['July 6', 'Mr. & Mrs. Vandervoort', 'N.Y.'], ['', 'Henry R. Clavering', 'London, Eng.'], ['', 'W. Ross', 'Utica'], ['July 7', 'Miss Ames', 'Hartford']];
      g.add(sheet(0.28, 0.4, page('l', L), -0.153, 0.0405, 0, { rx: -PI / 2 }));
      g.add(sheet(0.28, 0.4, page('r', Rr), 0.153, 0.0405, 0, { rx: -PI / 2 }));
      return g;
    },
  });

  // ================================================================ 방 5. R⸺ 벨든 부인의 오두막·귀신 헛간·십자 방
  R('melodeon', {
    name: '낡은 멜로디언(찬송가책·사과 바구니·뜨개질)', room: '방5 벨든 거실', kind: 'floor', size: [1.15, 1.02, 0.52],
    mat: '로즈우드 무늬 칠 케이스, 선반 다리, 발판 풀무, 위에 찬송가책·적갈색 사과·털실',
    src: '28장 반대편 벽의 낡은 멜로디언(melodeon), 닫혀 있고 덮개 위에 찬송가책 한두 권, 적갈색 사과 바구니, 반쯤 뜬 뜨개질감',
    role: '분위기',
    desc: '창 맞은편 벽에 붙인 소형 리드 오르간. 뚜껑은 닫혀 있다. 상태: o.open 이면 건반 뚜껑이 열린다.',
    build: (o) => {
      const g = new THREE.Group(), rw = 0x4a2a1c;
      g.add(B(1.12, 0.26, 0.48, rw, 0, 0.75, 0));
      g.add(B(1.15, 0.025, 0.5, 0x3a2016, 0, 0.893, 0));
      g.add(B(1.12, 0.04, 0.5, 0x3a2016, 0, 0.61, 0, { edges: false }));
      if (o.open) {
        g.add(B(0.86, 0.02, 0.14, 0xefe8d6, 0, 0.83, 0.2));
        for (let i = 0; i < 14; i++) if (i % 7 !== 2 && i % 7 !== 6) g.add(B(0.022, 0.012, 0.08, 0x16120f, -0.4 + i * 0.06, 0.845, 0.17, { ink: false }));
      } else g.add(B(0.9, 0.03, 0.16, rw, 0, 0.84, 0.2, { rx: -0.25 }));
      [[-0.5, 0.18], [0.5, 0.18], [-0.5, -0.18], [0.5, -0.18]].forEach(([x, z]) => g.add(turned(0.61, 0.032, rw, x, 0, z)));
      g.add(B(0.5, 0.03, 0.28, rw, 0, 0.1, 0.05));
      [-0.1, 0.1].forEach((x) => g.add(B(0.14, 0.02, 0.24, 0x7a2a2a, x, 0.13, 0.08, { rx: -0.15 })));
      // 위의 물건들
      g.add(B(0.14, 0.04, 0.2, 0x2a1e18, -0.38, 0.926, 0.0, { ry: 0.1 }), B(0.13, 0.035, 0.19, 0x3a2418, -0.38, 0.965, 0.01, { ry: -0.08 }));
      g.add(lathe([[0.1, 0], [0.13, 0.08], [0.14, 0.1], [0.13, 0.1]], 0x9a7a44, 0.05, 0.906, 0.0, { seg: 16 }));
      [[0, 0, 0], [0.06, 0.02, 0.04], [-0.05, 0.02, 0.05], [0.04, 0.01, -0.06], [-0.04, 0.04, -0.03], [0.0, 0.07, 0.01]].forEach(([x, y, z]) => g.add(Ba(0.04, 0x8a3a22, 0.05 + x, 0.97 + y, z, { t: 0.003 })));
      g.add(Ba(0.05, 0x6a7a9a, 0.36, 0.955, 0.02, { t: 0.003 }));
      g.add(B(0.16, 0.012, 0.1, 0x6a7a9a, 0.36, 0.912, 0.12, { ry: 0.3, t: 0.002 }));
      [0.02, -0.02].forEach((d) => g.add(rod([0.25, 0.92, 0.12 + d], [0.47, 0.92, 0.1 + d], 0.003, 0.003, 0xc8c0a8, { t: 0.001 })));
      return g;
    },
  });

  R('cottage-window', {
    name: '마당 쪽 창(유리에 긁힌 글씨)', room: '방5 벨든 거실', kind: 'wall', size: [1.36, 1.63, 0.15],
    mat: '흰 칠 소나무 6×6 내리닫이창, 고사리·단풍잎 장식 흰 모슬린 커튼',
    src: '28장 옆집과 사이 마당이 보이는 창, 유리 한 장에 다이아몬드 끝으로 긁은 필기체 "Gnirevalc Yram"(거꾸로 읽으면 Mary Clavering), 고사리와 단풍잎으로 장식한 흰 커튼',
    role: '단서(벨든 집과 메리·클래버링의 연결)',
    desc: '개구부 0.85×1.5m, 창턱 0.75m. 아래짝 가운데 줄 왼쪽 유리에 긁힌 글씨. 상태: o.scratched=false 면 글씨가 없다.',
    build: (o) => {
      const g = new THREE.Group(), wc = 0xece6d6;
      add(g, sashes(0.85, 1.5, 0.75, wc, { cols: 3, rows: 2 }));
      const cs = casing(0.85, 1.5, wc, { cw: 0.1, d: 0.03, plinth: false }); cs.position.y = 0.75; g.add(cs);
      g.add(B(1.1, 0.03, 0.12, wc, 0, 0.75, 0.06));
      if (o.scratched !== false) {
        const st = tex('gnirevalc', 256, 128, (x, w, h) => {
          x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(245,250,255,.9)'; x.fillStyle = 'rgba(245,250,255,.9)';
          x.font = `italic 34px ${FONT.hand}`; x.lineWidth = 1; x.strokeText('Gnirevalc', 18, 54); x.strokeText('Yram', 90, 100);
        });
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.3), T.mat(0xffffff, { map: st, transparent: true, depthWrite: false }));
        pane.position.set(-0.265, 0.75 + 0.05 + 0.18, 0.082); g.add(pane);
      }
      const ct = tex('fern-curtain', 128, 256, (x, w, h) => {
        x.fillStyle = '#f3efe4'; x.fillRect(0, 0, w, h);
        const r = rng(81);
        for (let i = 0; i < 7; i++) {
          const cx = 15 + r() * 100, cy = 20 + i * 34;
          x.strokeStyle = 'rgba(150,160,130,.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, cy + 20); x.lineTo(cx + 6, cy - 14); x.stroke();
          for (let k = 0; k < 6; k++) { x.fillStyle = 'rgba(160,170,130,.45)'; x.beginPath(); x.ellipse(cx + k * 1.2 + (k % 2 ? 7 : -7), cy + 14 - k * 5, 6, 2.2, k % 2 ? 0.5 : -0.5, 0, 7); x.fill(); }
          if (i % 2) { x.fillStyle = 'rgba(190,140,110,.4)'; x.beginPath(); for (let k = 0; k < 5; k++) { const a = -PI / 2 + (k - 2) * 0.6; x.lineTo(cx + 40 + Math.cos(a) * 12, cy + Math.sin(a) * 12); x.lineTo(cx + 40 + Math.cos(a + 0.3) * 5, cy + Math.sin(a + 0.3) * 5); } x.fill(); }
        }
      });
      const cm = T.mat(0xffffff, { map: ct, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
      [-1, 1].forEach((s) => {
        const c = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 1.55, 4, 1), cm);
        const p = c.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 30) * 0.015);
        c.geometry.computeVertexNormals();
        c.position.set(s * 0.46, 1.52, 0.12); c.rotation.y = -s * 0.12; c.castShadow = true; g.add(c);
      });
      g.add(rod([-0.68, 2.36, 0.12], [0.68, 2.36, 0.12], 0.01, 0.01, 0x8a7a5a));
      return g;
    },
  });

  R('center-table', {
    name: '밝은 천을 덮은 거실 탁자와 등잔', room: '방5 벨든 거실', kind: 'floor', size: [0.98, 1.24, 0.98],
    mat: '튀르키예 레드 모직 탁자보(술), 소나무 원탁, 석유 등잔, 조개껍데기·사진첩·작은 꽃병',
    src: '28장 방 가운데 밝은 천을 덮은 탁자에 비싸진 않지만 예쁜 소품들 / 33장 벨든이 램프를 들고 부엌문으로',
    role: '분위기',
    desc: '거실 한가운데 원탁. 석유 등잔은 고증 추정. 상태: o.lit 이면 등잔에 불.',
    build: (o) => {
      const g = new THREE.Group();
      g.add(lathe([[0, 0.758], [0.45, 0.758], [0.47, 0.74], [0.48, 0.6], [0.49, 0.45]], 0xa8302a, 0, 0, 0, { seg: 32, t: 0.004 }));
      for (let i = 0; i < 40; i++) { const a = i * PI / 20; g.add(B(0.012, 0.03, 0.006, C.gilt, Math.cos(a) * 0.49, 0.435, Math.sin(a) * 0.49, { ry: -a, ink: false })); }
      g.add(Cy(0.04, 0.06, 0.45, C.pineOld, 0, 0.225, 0));
      for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; g.add(rod([0, 0.1, 0], [Math.cos(a) * 0.3, 0.025, Math.sin(a) * 0.3], 0.02, 0.016, C.pineOld)); }
      g.add(B(0.22, 0.05, 0.16, 0x3a2418, -0.22, 0.785, 0.12, { ry: 0.3 }));
      g.add(B(0.02, 0.03, 0.03, C.brass, -0.12, 0.785, 0.16, { ry: 0.3, t: 0.002 }));
      const sh = Ba(0.04, 0xe8d8c8, 0.22, 0.77, 0.18, { t: 0.002 }); sh.scale.set(1.3, 0.5, 1); g.add(sh);
      g.add(lathe([[0.025, 0], [0.04, 0.05], [0.02, 0.1], [0.025, 0.12]], 0x7a9ab0, 0.25, 0.758, -0.15));
      [[-0.01, 0.14], [0.02, 0.15], [0.0, 0.16]].forEach(([dx, h]) => g.add(Ba(0.015, 0xc06a6a, 0.25 + dx, 0.758 + h, -0.15, { t: 0.002 })));
      // 석유 등잔
      g.add(lathe([[0.07, 0], [0.07, 0.015], [0.03, 0.03], [0.025, 0.12], [0.04, 0.13], [0.075, 0.18], [0.075, 0.23], [0.035, 0.26], [0, 0.26]], 0x9ab0a8, -0.05, 0.758, -0.08, { t: 0.003 }));
      g.add(Cy(0.03, 0.035, 0.03, C.brass, -0.05, 1.03, -0.08, { t: 0.002 }));
      g.add(lathe([[0.03, 0], [0.034, 0.04], [0.045, 0.08], [0.03, 0.14], [0.022, 0.2], [0.024, 0.21]], null, -0.05, 1.04, -0.08, { mat: glass(0xeef4f4, 0.35), ink: false }));
      if (o.lit) g.add(candleFlame(-0.05, 1.09, -0.08, 1.8));
      return g;
    },
  });

  R('work-basket', {
    name: '반짇고리와 H 표시 스타킹', room: '방5 벨든 거실(옆 탁자)', kind: 'hand', size: [0.3, 0.3, 0.28],
    mat: '뚜껑 달린 버들 반짇고리, 실패, 바늘꽂이, 해진 흰 면 스타킹(빨간 실로 H)',
    src: '28장 옆 탁자의 반짇고리 속, 벨든 부인에겐 너무 작고 해진 스타킹 한 켤레에 "H" 표시',
    role: '단서(한나가 이 집에 있다)',
    desc: '뚜껑이 열린 반짇고리. 가장자리에 걸친 작은 스타킹 끝에 빨간 H.',
    build: () => {
      const g = new THREE.Group();
      const wt = tex('wicker', 128, 64, (x, w, h) => {
        x.fillStyle = '#a8864e'; x.fillRect(0, 0, w, h);
        for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) { x.fillStyle = (r + c) % 2 ? '#c4a466' : '#8a6a3a'; x.fillRect(c * 8, r * 8, 8, 6); }
      });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.1, 24, 1, true), T.mat(0xffffff, { map: wt, side: THREE.DoubleSide }));
      body.position.y = 0.05; body.scale.z = 0.72; g.add(body);
      const bot = Cy(0.12, 0.12, 0.006, 0x8a6a3a, 0, 0.003, 0, { ink: false }); bot.scale.z = 0.72; g.add(bot);
      const rim = torus(0.14, 0.006, 0x9a7a44, 0, 0.1, 0, { rx: PI / 2, t: 0.0015 }); rim.scale.y = 0.72; g.add(rim);
      const lid = Cy(0.145, 0.145, 0.015, 0x9a7a44, 0, 0.0, 0, { t: 0.0015 }); lid.scale.z = 0.72;
      const lp = new THREE.Group(); lp.position.set(0, 0.1, -0.1); lp.rotation.x = -1.9; lid.position.set(0, 0, 0.1); lp.add(lid); g.add(lp);
      [[-0.05, 0x2a3a6a], [0.0, 0xe8e0cc], [0.05, 0x8a2a2a]].forEach(([x, c]) => g.add(Cy(0.012, 0.012, 0.03, c, x, 0.09, 0.02, { t: 0.001 })));
      g.add(Ba(0.025, 0xa83232, -0.06, 0.09, -0.04, { t: 0.001 }));
      const sk = tex('stocking-h', 64, 160, (x, w, h) => {
        x.fillStyle = '#ece6d8'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(0,0,0,.1)'; for (let i = 0; i < h; i += 4) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
        x.strokeStyle = '#b02a2a'; x.lineWidth = 3; x.beginPath(); x.moveTo(22, 20); x.lineTo(22, 44); x.moveTo(42, 20); x.lineTo(42, 44); x.moveTo(22, 32); x.lineTo(42, 32); x.stroke();
        x.fillStyle = '#c8c0b0'; x.beginPath(); x.ellipse(32, 120, 10, 6, 0, 0, 7); x.fill();
      });
      const s1 = paperMesh(0.06, 0.16, sk, { crumple: 0.006, nx: 2, ny: 6, seed: 8 }); s1.position.set(0.1, 0.1, 0.05); s1.rotation.set(-PI / 2 + 0.9, 0, -0.3); g.add(s1);
      return center(grp(g));
    },
  });

  R('daguerreotype', {
    name: '은판사진 케이스(벽난로 선반)', room: '방5 벨든 거실', kind: 'hand', size: [0.085, 0.095, 0.12],
    mat: '가죽 씌운 나무 케이스, 붉은 벨벳 안감, 놋쇠 매트, 은도금 동판 사진',
    src: '28장 벽난로 선반의 은판사진(daguerreotypes)',
    role: '분위기(벨든의 과거)',
    desc: '1/6판 은판사진 케이스를 펼쳐 세운 모습. 사진 속 인물은 원작에 없어 흐릿한 남자 반신상으로 두었다(고증 추정). 상태: o.closed 면 닫힌 케이스.',
    build: (o) => {
      const g = new THREE.Group(), W = 0.08, D = 0.095;
      g.add(B(W, 0.008, D, 0x2a1a14, 0, 0.004, 0, { t: 0.001 }));
      if (o.closed) { g.add(B(W, 0.008, D, 0x2a1a14, 0, 0.012, 0, { t: 0.001 })); g.add(B(0.006, 0.006, 0.006, C.brass, W / 2 + 0.002, 0.008, 0, { t: 0.0005 })); return g; }
      const pt = tex('dag', 128, 150, (x, w, h) => {
        x.fillStyle = '#b39a5a'; x.fillRect(0, 0, w, h);
        const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#9aa0a4'); gr.addColorStop(0.5, '#cfd4d6'); gr.addColorStop(1, '#7d8488');
        x.fillStyle = gr; x.beginPath(); x.ellipse(w / 2, h / 2, 44, 56, 0, 0, 7); x.fill();
        x.fillStyle = 'rgba(40,44,48,.6)'; x.beginPath(); x.ellipse(w / 2, 60, 15, 19, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(w / 2, 112, 34, 26, 0, PI, 0); x.fill();
      });
      g.add(sheet(0.066, 0.08, pt, 0, 0.0085, 0, { rx: -PI / 2 }));
      const lid = new THREE.Group(); lid.position.set(0, 0.008, -D / 2); g.add(lid);
      lid.add(B(W, 0.008, D, 0x2a1a14, 0, 0.004, -D / 2, { t: 0.001 }));
      lid.add(B(W - 0.008, 0.002, D - 0.008, 0x8a1e22, 0, 0.009, -D / 2, { ink: false }));
      lid.rotation.x = 1.25;
      return center(grp(g));
    },
  });

  R('corner-bookshelf', {
    name: '구석 서가와 손때 묻은 바이런', room: '방5 벨든 거실', kind: 'floor', size: [0.62, 1.45, 0.33],
    mat: '흑호두나무 삼각 구석 선반 4단, 시·역사·소설 책, 닳은 바이런 시집',
    src: '28장 한 구석의 작은 서가(시·역사·소설), 손때 묻은 바이런 시집(밑줄 많음 = 감상적)',
    role: '분위기(벨든의 낭만적 성격)',
    desc: '등의 꼭짓점이 방 구석에 들어가는 4단 구석 선반. 둘째 칸 앞에 바이런이 눕혀 있다.',
    build: () => {
      const g = new THREE.Group();
      const tri = shape([[-0.31, -0.09], [0.31, -0.09], [0, 0.22]]);
      [0.05, 0.42, 0.79, 1.16, 1.43].forEach((y, i) => g.add(ext(tri, 0.02, i % 4 ? C.walnut : C.walnutD, 0, y, 0.0, { rx: -PI / 2 })));
      [[-0.29, 0.08], [0.29, 0.08], [0, -0.2]].forEach(([x, z]) => g.add(turned(1.43, 0.016, C.walnut, x, 0, z, BALUSTER)));
      [0.06, 0.43].forEach((y, k) => books(g, -0.2, 0.2, y, 0.02, 0.12, 0.16, 0.22, 90 + k, { wmin: 0.028, wvar: 0.02, gilt: 0.5 }));
      g.add(B(0.12, 0.03, 0.18, 0x6a4a3a, 0.08, 0.815, 0.02, { ry: 0.3 }));
      const bt = tex('byron', 128, 32, (x, w, h) => { x.fillStyle = '#6a4a3a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(220,190,120,.9)'; x.font = `bold 18px ${FONT.serif}`; x.textAlign = 'center'; x.fillText('BYRON', w / 2, 23); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, 0, 20, h); });
      g.add(sheet(0.11, 0.028, bt, 0.08 + Math.cos(0.3) * 0.0, 0.815, 0.02 + 0.091, { ry: 0.3, ink: false }));
      g.add(lathe([[0.025, 0], [0.04, 0.05], [0.02, 0.1], [0.025, 0.12]], 0xd8c8b0, 0, 1.18, 0.0));
      return g;
    },
  });

  R('boston-rocker', {
    name: '보스턴 흔들의자', room: '방5 벨든 거실', kind: 'floor', size: [0.56, 1.06, 0.9],
    mat: '검은 칠 단풍나무와 소나무, 금박 스텐실 등판 머리대',
    src: '27장 탁자를 안락의자 앞으로 밀어 줌 / 흔들의자 형태는 1870년대 뉴욕주 시골집 고증',
    role: '분위기(레이먼드가 앉는 자리)',
    desc: '창가의 흔들의자. 등받이 살 일곱 개와 넓은 머리대.',
    build: () => {
      const g = new THREE.Group(), bk = 0x1f1c1a;
      [-1, 1].forEach((s) => g.add(tube([[s * 0.24, 0.06, -0.42], [s * 0.24, 0.01, -0.1], [s * 0.24, 0.0, 0.15], [s * 0.24, 0.05, 0.44]], 0.016, bk, { t: 0.004 })));
      [[-0.22, 0.22], [0.22, 0.22], [-0.22, -0.18], [0.22, -0.18]].forEach(([x, z]) => g.add(rod([x, 0.02, z], [x * 0.95, 0.42, z * 0.95], 0.017, 0.015, bk)));
      g.add(ext(shape([[-0.25, -0.22], [0.25, -0.22], [0.25, 0.18], [0.2, 0.25], [-0.2, 0.25], [-0.25, 0.18]]), 0.045, bk, 0, 0.44, 0, { rx: -PI / 2 }));
      [-1, 1].forEach((s) => {
        g.add(rod([s * 0.23, 0.44, -0.21], [s * 0.21, 1.0, -0.33], 0.018, 0.016, bk));
        g.add(rod([s * 0.24, 0.44, 0.15], [s * 0.25, 0.66, 0.16], 0.012, 0.012, bk));
        g.add(tube([[s * 0.23, 0.66, -0.24], [s * 0.26, 0.67, 0.0], [s * 0.26, 0.66, 0.2]], 0.02, bk, { t: 0.004 }));
      });
      for (let i = 0; i < 7; i++) g.add(rod([-0.15 + i * 0.05, 0.46, -0.21], [-0.16 + i * 0.053, 0.88, -0.3], 0.007, 0.007, bk, { t: 0.003 }));
      const st = tex('stencil', 256, 64, (x, w, h) => {
        x.fillStyle = '#1f1c1a'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8954a';
        for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(40 + i * 44, 32, 14, 8, i * 0.6, 0, 7); x.fill(); }
        x.strokeStyle = '#b8954a'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12);
      });
      g.add(B(0.5, 0.13, 0.03, bk, 0, 0.95, -0.315, { rx: -0.12 }));
      g.add(sheet(0.46, 0.11, st, 0, 0.952, -0.297, { rx: -0.12, ink: false }));
      return center(grp(g));
    },
  });

  // ---------- 귀신 헛간 ----------
  R('barn-wall', {
    name: '귀신 헛간 판자벽', room: '방5 귀신 헛간', kind: 'wall', size: [3.0, 3.0, 0.1],
    mat: '비바람에 회색으로 바랜 세로 판자, 녹슨 못, 틈과 빠진 판자',
    src: '28장 지붕은 반 넘게 하늘로 뚫리고 바닥도 썩은 낡은 헛간(old barn) / 32장 한 남자가 목을 맨 곳이라 아무도 안 감',
    role: '분위기(번개가 칠 때만 보이는 실루엣)',
    desc: '헛간 벽 3m 한 구간. 판자 사이 틈으로 바깥 밤이 보이고, 판자 둘은 위가 부러졌다. 이어 붙여 벽을 만든다.',
    build: () => {
      const g = new THREE.Group(), r = rng(101);
      g.add(B(3.0, 3.0, 0.004, 0x0e1420, 0, 1.5, 0.002, { ink: false }));
      [0.45, 1.5, 2.55].forEach((y) => g.add(B(3.0, 0.1, 0.05, 0x5f584e, 0, y, 0.03)));
      let x = -1.5;
      while (x < 1.48) {
        const w = Math.min(0.2 + r() * 0.12, 1.5 - x); const broken = r() < 0.12, missing = r() < 0.06;
        if (!missing) {
          const h = broken ? 1.6 + r() * 0.9 : 3.0;
          g.add(B(w - 0.015, h, 0.025, r() < 0.5 ? C.grey : 0x8a8274, x + w / 2, h / 2, 0.068, { edges: false, t: 0.006 }));
          [0.45, 1.5, 2.55].forEach((y) => { if (y < h) g.add(B(0.012, 0.012, 0.01, C.rust, x + w / 2, y, 0.085, { ink: false })); });
        }
        x += w;
      }
      return g;
    },
  });

  R('barn-door', {
    name: '삐걱이는 헛간 문', room: '방5 귀신 헛간', kind: 'wall', size: [1.84, 2.45, 0.14],
    mat: '세로 판자 문, Z자 띠장, 녹슨 띠 경첩',
    src: '28장 낡은 문이 녹슨 경첩에 삐걱이는 소리(개울가)',
    role: '분위기(소리 장치)',
    desc: '헛간 출입문(개구부 1.5×2.2m). 상태: o.open 이면 바람에 반쯤 열려 있다.',
    build: (o) => {
      const g = new THREE.Group(), gc = 0x7a7266;
      g.add(B(1.5, 2.2, 0.004, 0x0e1420, 0, 1.1, 0.002, { ink: false }));
      [-0.82, 0.82].forEach((x) => g.add(B(0.16, 2.45, 0.12, 0x5f584e, x, 1.225, 0.06)));
      g.add(B(1.8, 0.16, 0.12, 0x5f584e, 0, 2.37, 0.06));
      const piv = new THREE.Group(); piv.position.set(-0.75, 0, 0.1); g.add(piv);
      for (let i = 0; i < 6; i++) piv.add(B(0.24, 2.16 - (i === 4 ? 0.12 : 0), 0.025, i % 2 ? gc : 0x6a6458, 0.125 + i * 0.25, 1.09 - (i === 4 ? 0.06 : 0), 0, { edges: false, t: 0.006 }));
      [0.35, 1.85].forEach((y) => piv.add(B(1.46, 0.12, 0.025, 0x6a6458, 0.75, y, 0.025)));
      piv.add(B(1.7, 0.12, 0.025, 0x6a6458, 0.75, 1.1, 0.025, { rz: 0.9 }));
      [0.35, 1.85].forEach((y) => { piv.add(B(0.7, 0.04, 0.008, C.rust, 0.33, y, 0.042, { t: 0.002 })); piv.add(Cy(0.016, 0.016, 0.06, C.rust, 0.0, y, 0.02, { t: 0.002 })); });
      if (o.open) piv.rotation.y = -0.6;
      return g;
    },
  });

  R('barn-floor-board', {
    name: '부서진 헛간 바닥 판자(은닉처)', room: '방5 귀신 헛간', kind: 'floor', size: [1.4, 0.13, 1.2],
    mat: '썩은 소나무 마루판, 장선, 흙',
    src: '28장 마지막 성냥 하나가 남았을 때 바닥의 부서진 판자 하나가 살짝 제자리에서 밀려나 있음, 비틀어 뜯어내니 구멍 깊이 상자',
    role: '장치(성냥 개수 제한 속 은닉처 찾기)',
    desc: '지면에서 0.12m 띄운 헛간 마루 한 구역(이 높이를 헛간 바닥으로 쓴다). 기본은 가운데 판자가 살짝 밀려난 상태. 상태: o.lifted 판자를 뜯어 옆에 둠, o.box 구멍 속 양철 상자.',
    build: (o) => {
      const g = new THREE.Group(), r = rng(111);
      [-0.45, 0.45].forEach((z) => g.add(B(1.4, 0.1, 0.1, 0x4a4238, 0, 0.05, z)));
      g.add(B(1.36, 0.004, 1.16, 0x2a2218, 0, 0.002, 0, { ink: false }));
      for (let i = 0; i < 7; i++) {
        const x = -0.6 + i * 0.2;
        if (i === 3) {
          if (o.lifted) { g.add(B(0.19, 0.025, 1.05, 0x766c5c, 0.95 - 0.2, 0.2, 0.1, { rz: 0.5, ry: 0.3 })); continue; }
          g.add(B(0.19, 0.025, 1.2, 0x7d7262, x + 0.012, 0.118, 0.03, { ry: 0.04 }));
          continue;
        }
        const c = r() < 0.5 ? 0x7a7060 : 0x6a6252;
        g.add(B(0.19, 0.025, 1.2, c, x, 0.1125, 0, { edges: false, t: 0.006 }));
        if (r() < 0.4) g.add(B(0.05, 0.004, 0.08, 0x3a3228, x + 0.03, 0.127, (r() - 0.5) * 0.8, { ink: false }));
      }
      if (o.box) { const b = buildTinBox({}); b.position.set(0, 0.004, 0.0); b.rotation.y = 0.2; b.scale.setScalar(0.95); g.add(b); }
      return g;
    },
  });

  R('debris-heap', {
    name: '구석 잔해 더미', room: '방5 귀신 헛간', kind: 'floor', size: [1.3, 0.62, 1.05],
    mat: '부서진 판자, 썩은 짚, 깨진 수레바퀴, 녹슨 쇠스랑',
    src: '28장 성냥 12개를 써서 구석의 잔해 더미 밑엔 없다는 것만 확인',
    role: '장치(헛짚는 수색 자리)',
    desc: '헛간 구석의 잔해. 성냥을 소모시키는 헛자리.',
    build: () => {
      const g = new THREE.Group(), r = rng(121);
      g.add(lathe([[0, 0], [0.55, 0], [0.4, 0.12], [0.2, 0.2], [0, 0.22]], 0x8a7a4a, 0, 0, 0, { seg: 12 }));
      for (let i = 0; i < 12; i++) {
        const l = 0.5 + r() * 0.6;
        g.add(B(l, 0.025, 0.12 + r() * 0.08, r() < 0.5 ? C.grey : C.greyD, (r() - 0.5) * 0.6, 0.12 + r() * 0.3, (r() - 0.5) * 0.5, { rx: (r() - 0.5) * 0.6, ry: r() * 3, rz: (r() - 0.5) * 0.7, t: 0.006 }));
      }
      for (let i = 0; i < 14; i++) g.add(B(0.25, 0.006, 0.01, 0xb8a060, (r() - 0.5) * 0.9, 0.2 + r() * 0.05, (r() - 0.5) * 0.7, { ry: r() * 3, ink: false }));
      g.add(torus(0.3, 0.025, 0x5a5040, 0.25, 0.32, -0.2, { arc: PI * 1.3, rx: 1.2, ry: 0.4, t: 0.004 }));
      g.add(rod([-0.4, 0.15, 0.3], [0.1, 0.5, 0.0], 0.012, 0.012, 0x6a5a44));
      [-0.03, 0, 0.03].forEach((d) => g.add(rod([0.1 + d, 0.5, 0.0], [0.18 + d, 0.6, -0.04], 0.004, 0.004, C.rust, { t: 0.002 })));
      return center(grp(g));
    },
  });

  function buildTinBox(o = {}) {
    const g = new THREE.Group(), W = 0.25, H = 0.1, D = 0.17, jc = 0x1d1d1f;
    g.add(B(W, H * 0.8, D, jc, 0, H * 0.4, 0, { t: 0.0018 }));
    [[0, H * 0.78, W, 0.004, 0.004], [0, H * 0.06, W, 0.004, 0.004]].forEach(([y, yy, w]) => g.add(B(w - 0.02, 0.003, 0.002, C.gilt, 0, yy, D / 2 + 0.001, { ink: false })));
    g.add(B(0.04, 0.035, 0.004, C.brass, 0, H * 0.55, D / 2 + 0.002, { t: 0.0008 }));
    g.add(B(0.004, 0.012, 0.002, 0x0a0a0a, 0, H * 0.55, D / 2 + 0.0045, { ink: false }));
    if (o.dirty !== false) [[-0.08, 0.03], [0.09, 0.06], [0.05, 0.02]].forEach(([x, y]) => g.add(B(0.03, 0.015, 0.002, 0x5a4a32, x, y, D / 2 + 0.0012, { ink: false })));
    if (o.open) {
      g.add(B(0.18, 0.004, 0.13, 0xf1ecde, -0.01, H * 0.75, 0.0, { ry: 0.05, t: 0.0008 }));
      for (let i = 0; i < 6; i++) g.add(B(0.14, 0.006, 0.08, i % 2 ? 0xe8e0cc : 0xdcd2ba, 0.03, H * 0.42 + i * 0.007, 0.02, { ry: (i - 3) * 0.03, t: 0.0008 }));
      g.add(B(0.004, 0.05, 0.085, 0x9a2a3a, 0.03, H * 0.45, 0.02, { ink: false }));
      for (let i = 0; i < 4; i++) g.add(B(0.1, 0.002, 0.15, 0xe4dcc6, -0.06, H * 0.6 + i * 0.003, -0.01, { ry: i * 0.05, ink: false }));
    }
    const lid = new THREE.Group(); lid.position.set(0, H * 0.8, -D / 2); g.add(lid);
    lid.add(B(W + 0.004, H * 0.2, D + 0.004, jc, 0, H * 0.1, D / 2, { t: 0.0018 }));
    lid.add(tube([[-0.04, H * 0.2, D / 2], [-0.035, H * 0.2 + 0.02, D / 2], [0.035, H * 0.2 + 0.02, D / 2], [0.04, H * 0.2, D / 2]], 0.003, jc, { t: 0.0008 }));
    lid.add(B(W - 0.02, 0.002, D - 0.02, C.gilt, 0, H * 0.2 + 0.001, D / 2, { ink: false }));
    lid.add(B(W - 0.026, 0.0025, D - 0.026, jc, 0, H * 0.2 + 0.0015, D / 2, { ink: false }));
    if (o.open) lid.rotation.x = -1.9;
    return g;
  }
  R('tin-box', {
    name: '양철 문서 상자', room: '방5 귀신 헛간(바닥 판자 밑)', kind: 'hand', size: [0.25, 0.12, 0.17],
    mat: '검은 옻칠 양철(금박 줄), 놋쇠 자물쇠 판, 흙',
    src: '28장 자물쇠로 잠긴 깔끔한 양철 함(tin coffer), 무게로 보아 종이뿐 / 35장 결혼 증명서, 편지 대여섯 통, 일기 낱장 십여 장',
    role: '단서(결혼 증거와 동기)',
    desc: '벨든이 헛간 마루 밑에 숨긴 상자. 상태: o.open 이면 뚜껑이 열려 결혼 증명서, 리본으로 묶은 편지, 일기 낱장이 보인다. o.dirty=false 면 흙 자국이 없다.',
    build: (o) => buildTinBox(o),
  });

  R('marriage-certificate', {
    name: '결혼 증명서(F⸺, 1875년 7월 30일)', room: '방5 양철 상자 속', kind: 'hand', size: [0.2, 0.004, 0.26],
    mat: '인쇄된 증명서 양식, 잉크 기입과 서명',
    src: '28장·35장 양철 상자 속 메리와 클래버링의 결혼 증명서, 스테빈스 목사·쿡·엘리너 서명 / 24장 1875.7.30 F⸺',
    role: '단서(비밀 신부는 메리)',
    desc: '세 번 접었던 자국이 있는 증명서. 양식 문구는 1870년대 미국 혼인 증명서를 따른 재구성(원작엔 서명자만 나온다).',
    build: () => {
      const t = tex('marriage', 320, 416, (x, w, h) => {
        x.fillStyle = '#f0e9d6'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#6a5a3a'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 1; x.strokeRect(16, 16, w - 32, h - 32);
        x.fillStyle = '#2a2018'; x.textAlign = 'center';
        x.font = `bold 22px ${FONT.serif}`; x.fillText('Marriage Certificate.', w / 2, 52);
        x.font = `12px ${FONT.type}`; x.fillText('This Certifies that', w / 2, 92);
        x.fillText('and', w / 2, 152); x.fillText('were by me united in', w / 2, 202); x.fillText('HOLY MATRIMONY', w / 2, 220);
        x.fillText('at', w / 2, 248); x.fillText('on the', 80, 286); x.fillText('day of', 210, 286);
        x.font = `18px ${FONT.hand}`; x.fillStyle = 'rgba(25,25,45,.92)';
        x.fillText('Henry Ritchie Clavering', w / 2, 122); x.fillText('Mary Leavenworth', w / 2, 180);
        x.fillText('F⸺, N.Y.', w / 2, 266); x.fillText('30th', 130, 286); x.fillText('July, 1875.', 270, 286);
        x.font = `15px ${FONT.hand}`; x.textAlign = 'left';
        x.fillText('Samuel Stebbins,', 160, 330); x.font = `10px ${FONT.type}`; x.fillStyle = '#2a2018'; x.fillText('Minister of the Gospel', 168, 344);
        x.fillText('Witnesses:', 26, 370); x.font = `14px ${FONT.hand}`; x.fillStyle = 'rgba(25,25,45,.92)'; x.fillText('Timothy Cook', 30, 388); x.fillText('Eleanore Leavenworth', 120, 398);
        x.strokeStyle = 'rgba(120,100,70,.35)'; x.lineWidth = 2; [h / 3, (h * 2) / 3].forEach((y) => { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); });
      });
      return grp(paperMesh(0.2, 0.26, t, { crumple: 0.0015, nx: 4, ny: 9 }));
    },
  });

  R('match-safe', {
    name: '흡연자의 성냥갑과 쓴 성냥', room: '방5 귀신 헛간', kind: 'hand', size: [0.14, 0.016, 0.1],
    mat: '니켈 은 성냥갑(줄무늬 마찰면), 소나무 성냥개비(황 머리), 탄 성냥',
    src: '28장 흡연자라 성냥이 있었다, 하나 켜면 금방 꺼짐, 12개를 쓰고 마지막 하나로 구멍을 비추다 떨어뜨려 헛간에 불이 남',
    role: '장치(성냥 13개 제한)',
    desc: '뚜껑 열린 니켈 성냥갑(남은 성냥 하나)과 흩어진 탄 성냥 12개. 상태: o.lit 이면 마지막 성냥에 불이 붙어 있다.',
    build: (o) => {
      const g = new THREE.Group(), r = rng(131);
      g.add(B(0.04, 0.012, 0.06, C.nickel, -0.04, 0.006, 0.0, { t: 0.0008 }));
      for (let i = 0; i < 6; i++) g.add(B(0.036, 0.0008, 0.002, 0x8a8880, -0.04, 0.0124, -0.024 + i * 0.002, { ink: false }));
      const lid = new THREE.Group(); lid.position.set(-0.04, 0.012, 0.03); lid.rotation.x = -1.2; g.add(lid);
      lid.add(B(0.04, 0.003, 0.015, C.nickel, 0, 0.0015, 0.0075, { t: 0.0008 }));
      if (!o.lit) { g.add(B(0.002, 0.002, 0.05, C.pine, -0.046, 0.011, -0.005, { ink: false })); g.add(Ba(0.0022, 0x8a2a1a, -0.046, 0.011, 0.021, { ink: false })); }
      for (let i = 0; i < 12; i++) {
        const x = (r() - 0.3) * 0.11, z = (r() - 0.5) * 0.09, a = r() * 3;
        const m = new THREE.Group(); m.position.set(x, 0.0012, z); m.rotation.y = a; g.add(m);
        const l = 0.02 + r() * 0.025;
        m.add(B(l, 0.002, 0.002, 0x3a2a1a, 0, 0, 0, { ink: false }));
        m.add(B(0.05 - l, 0.002, 0.002, C.pine, (0.05) / 2, 0, 0, { ink: false }));
        m.add(Ba(0.0022, 0x111111, -l / 2, 0, 0, { ink: false }));
      }
      if (o.lit) {
        g.add(B(0.05, 0.002, 0.002, C.pine, 0.03, 0.012, 0.03, { rz: 0.2, ink: false }));
        g.add(candleFlame(0.004, 0.02, 0.03, 0.9));
      }
      return center(grp(g));
    },
  });

  // ---------- 오두막 위층: 큰 침실, 십자 방 ----------
  R('cottage-bed', {
    name: '칠한 시골 침대', room: '방5 위층 큰 침실(벨든 방)', kind: 'floor', size: [1.36, 1.3, 1.98],
    mat: '연회색 칠 소나무 "코티지 가구", 꽃 그림 머리판, 흰 누비 이불',
    src: '29장 벨든 부인이 지난밤 쓴 큰 침실(잠 못 이룬 흔적) / 칠한 코티지 가구는 고증 추정',
    role: '분위기',
    desc: '위층 큰 침실의 침대. 이불이 흐트러져 있다. 상태: o.made 면 반듯하게 정리.',
    build: (o) => {
      const g = new THREE.Group(), pc = 0xb8beb2, hz = -0.95;
      const ft = tex('cottage-flowers', 128, 64, (x, w, h) => {
        x.fillStyle = '#b8beb2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a8a6a'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12);
        [[40, 32], [64, 28], [88, 32]].forEach(([cx, cy], i) => { x.fillStyle = i === 1 ? '#c06a6a' : '#d8a8a0'; x.beginPath(); x.arc(cx, cy, 8, 0, 7); x.fill(); x.fillStyle = '#6a8a5a'; x.beginPath(); x.ellipse(cx + 10, cy + 8, 8, 3, 0.5, 0, 7); x.fill(); });
      });
      [-1, 1].forEach((s) => {
        g.add(turned(1.25, 0.03, pc, s * 0.64, 0, hz, BALUSTER));
        g.add(turned(0.8, 0.03, pc, s * 0.64, 0, 0.95, BALUSTER));
        g.add(B(0.04, 0.16, 1.86, pc, s * 0.64, 0.38, 0));
      });
      g.add(B(1.24, 0.6, 0.035, pc, 0, 0.92, hz));
      g.add(sheet(0.9, 0.42, ft, 0, 0.94, hz + 0.019, { ink: false }));
      g.add(B(1.24, 0.35, 0.035, pc, 0, 0.6, 0.95));
      g.add(B(1.22, 0.2, 1.86, 0xd9d2c0, 0, 0.55, 0));
      g.add(B(1.3, 0.05, o.made ? 1.5 : 1.2, C.sheet, 0, 0.675, o.made ? 0.18 : 0.32, { rx: o.made ? 0 : 0.03 }));
      if (!o.made) g.add(B(1.2, 0.1, 0.35, C.sheet, 0.05, 0.71, -0.33, { rz: 0.06 }));
      g.add(B(0.7, 0.12, 0.32, 0xf4f1e8, 0, 0.71, hz + 0.24, { rx: -0.2, rz: o.made ? 0 : 0.1 }));
      return g;
    },
  });

  R('pine-door', {
    name: '거칠게 칠한 소나무 판자 문', room: '방5 위층 큰 침실 → 십자 방', kind: 'wall', size: [0.97, 2.03, 0.1],
    mat: '세로 소나무 판자에 붉은 갈색 칠(벗겨짐), 띠장, 무쇠 걸쇠와 자물쇠 상자',
    src: '29장 소나무 판자에 거칠게 칠한 문, 잠김, 열쇠 구멍에 귀를 대도 무덤 같은 정적 / 7-9 두 번째 시도에 경첩째 떨어져 나감',
    role: '장치(두 문이 다 잠긴 방, 옆방으로 돌아 들어가기)',
    desc: '십자 방으로 들어가는 두 문 중 하나(개구부 0.75×1.9m). 앞(+z)이 큰 침실 쪽. 상태: o.broken 이면 경첩째 떨어져 십자 방 쪽(뒤)으로 넘어간 대신, 소품에선 문틀에서 빠져 기울어진 모습. o.locked=false 면 자물쇠 혀가 들어가 있다.',
    build: (o) => {
      const g = new THREE.Group(), pc = 0x7a4a34;
      g.add(B(0.75, 1.9, 0.004, 0x0f0c0a, 0, 0.95, 0.002, { ink: false }));
      [-0.42, 0.42].forEach((x) => g.add(B(0.09, 1.98, 0.06, 0xa89070, x, 0.99, 0.03)));
      g.add(B(0.93, 0.09, 0.06, 0xa89070, 0, 1.94, 0.03));
      const piv = new THREE.Group(); piv.position.set(-0.375, 0, 0.04); g.add(piv);
      const r = rng(141);
      for (let i = 0; i < 5; i++) piv.add(B(0.148, 1.88, 0.022, r() < 0.5 ? pc : 0x6e4430, 0.075 + i * 0.15, 0.94, 0, { edges: false, t: 0.005 }));
      [0.3, 1.6].forEach((y) => piv.add(B(0.68, 0.1, 0.022, 0x6a4230, 0.375, y, 0.022)));
      for (let i = 0; i < 8; i++) piv.add(B(0.03 + r() * 0.05, 0.02 + r() * 0.04, 0.002, 0xb0946a, 0.1 + r() * 0.55, 0.2 + r() * 1.5, 0.012, { ink: false }));
      piv.add(B(0.12, 0.08, 0.025, C.iron, 0.64, 1.0, 0.024, { t: 0.002 }));
      piv.add(B(0.006, 0.016, 0.003, 0x050505, 0.64, 0.99, 0.038, { ink: false }));
      piv.add(B(0.1, 0.012, 0.012, C.iron, 0.6, 1.07, 0.03, { t: 0.002 }));
      [0.3, 1.6].forEach((y) => piv.add(B(0.3, 0.03, 0.006, C.iron, 0.13, y, 0.035, { t: 0.002 })));
      if (o.locked !== false) g.add(B(0.02, 0.025, 0.02, C.iron, 0.38, 1.0, 0.06, { t: 0.001 }));
      if (o.broken) { piv.position.set(-0.36, 0.0, 0.3); piv.rotation.set(0.25, -0.12, 0.05); }
      return g;
    },
  });

  R('cross-room-bed', {
    name: '벽에 붙인 침대와 조각보 이불', room: '방5 십자 방', kind: 'floor', size: [0.95, 0.78, 1.92],
    mat: '소나무 실패 기둥 침대, 옥양목 조각보 이불(patchwork quilt), 깃털 베개',
    src: '29장 벽에 붙인 침대, 헝클어진 조각보 이불(patchwork quilt) / 30장 침대 가장자리 밑에 가루 묻은 종이',
    role: '분위기(한나의 마지막 자리)',
    desc: '마감 안 된 벽(드러난 들보) 쪽에 붙인 좁은 침대. 이불이 헝클어져 있다(시신은 넣지 않는다).',
    build: () => {
      const g = new THREE.Group(), pc = 0x9a7a52;
      const qt = tex('patchwork', 256, 512, (x, w, h) => {
        const cols = ['#a84a3a', '#d8c8a0', '#4a6a8a', '#c89a4a', '#6a8a5a', '#e8dcc0', '#8a4a6a', '#b8a080'], r = rng(151);
        for (let i = 0; i < 8; i++) for (let j = 0; j < 16; j++) {
          x.fillStyle = cols[Math.floor(r() * cols.length)]; x.fillRect(i * 32, j * 32, 32, 32);
          x.fillStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 4; k++) x.fillRect(i * 32 + 4 + k * 7, j * 32 + 6 + (k % 2) * 10, 3, 3);
          x.strokeStyle = 'rgba(40,30,20,.35)'; x.strokeRect(i * 32, j * 32, 32, 32);
        }
      });
      [[-0.43, -0.92, 0.75], [0.43, -0.92, 0.75], [-0.43, 0.92, 0.6], [0.43, 0.92, 0.6]].forEach(([x, z, h]) => g.add(turned(h, 0.028, pc, x, 0, z, BALUSTER)));
      [-0.43, 0.43].forEach((x) => g.add(B(0.04, 0.12, 1.8, pc, x, 0.32, 0)));
      g.add(B(0.84, 0.25, 0.03, pc, 0, 0.58, -0.92), B(0.84, 0.15, 0.03, pc, 0, 0.45, 0.92));
      g.add(B(0.84, 0.16, 1.8, 0xcfc6ae, 0, 0.44, 0));
      g.add(B(0.6, 0.12, 0.32, 0xf0ece0, 0, 0.58, -0.7, { rx: -0.2 }));
      const q = paperMesh(0.95, 1.5, qt, { crumple: 0.06, nx: 6, ny: 10, seed: 15 });
      q.position.set(0, 0.52, 0.18); g.add(q);
      g.add(B(0.02, 0.3, 1.2, 0x8a6a5a, 0.47, 0.38, 0.2, { ink: false }));
      return g;
    },
  });

  R('pine-washstand', {
    name: '구석 세면대와 탄 종이 대야', room: '방5 십자 방(구석)', kind: 'floor', size: [0.6, 0.86, 0.4],
    mat: '칠한 소나무 세면대, 흰 철석 자기 대야와 물주전자, 편지 재, 덜 탄 노란 봉투 조각',
    src: '30장 구석의 세숫대야(washbowl)에 반쯤 찬 탄 종이 / 34장 노란 봉투는 흰 종이와 다르게 탄다 — 덜 탄 노란 봉투 조각',
    role: '단서(하웰의 인쇄체 편지를 태운 자리)',
    desc: '십자 방 구석 세면대. 대야 속은 재로 반쯤 찼다. 상태: o.ashes=false 면 빈 대야.',
    build: (o) => {
      const g = new THREE.Group(), pc = 0x9a8a6a;
      g.add(B(0.6, 0.03, 0.4, pc, 0, 0.72, 0));
      g.add(B(0.6, 0.12, 0.02, pc, 0, 0.79, -0.19));
      [[-0.27, 0.17], [0.27, 0.17], [-0.27, -0.17], [0.27, -0.17]].forEach(([x, z]) => g.add(turned(0.71, 0.018, pc, x, 0, z, BALUSTER)));
      g.add(B(0.54, 0.02, 0.34, pc, 0, 0.18, 0));
      g.add(lathe([[0, 0], [0.09, 0], [0.13, 0.04], [0.16, 0.09], [0.17, 0.095]], 0xefeee8, 0.0, 0.735, 0.0, { seg: 24, t: 0.003 }));
      g.add(lathe([[0.07, 0], [0.08, 0.1], [0.06, 0.18], [0.07, 0.24], [0.09, 0.26]], 0xefeee8, 0.0, 0.19, 0.0, { seg: 20, t: 0.003 }));
      if (o.ashes !== false) {
        g.add(Cy(0.135, 0.11, 0.035, 0x3a3836, 0, 0.785, 0, { seg: 20, ink: false }));
        const r = rng(161);
        for (let i = 0; i < 10; i++) g.add(B(0.03 + r() * 0.03, 0.002, 0.02 + r() * 0.03, r() < 0.5 ? 0x1a1816 : 0x6e6a64, (r() - 0.5) * 0.18, 0.803, (r() - 0.5) * 0.18, { ry: r() * 3, ink: false }));
        g.add(B(0.035, 0.002, 0.022, C.yellowEnv, 0.04, 0.805, 0.03, { ry: 0.4, ink: false }));
        g.add(B(0.012, 0.0022, 0.022, 0x2a1a10, 0.057, 0.805, 0.035, { ry: 0.4, ink: false }));
      }
      return g;
    },
  });

  R('hard-chair', {
    name: '등받이 딱딱한 의자', room: '방5 십자 방, 방6·방7 그라이스 집', kind: 'floor', size: [0.42, 0.88, 0.46],
    mat: '칠한 소나무 가로살 의자',
    src: '29장 문 옆 의자 위에 음식을 넉넉히 담은 접시 / 36장 다락 탁자 양 끝에 마주 놓인 등받이 딱딱한 의자 둘',
    role: '분위기(o.plate: 한나에게 들인 음식)',
    desc: '시골집과 그라이스 다락의 딱딱한 의자. 상태: o.plate 이면 좌판 위에 아침과 같은 음식 접시.',
    build: (o) => {
      const g = new THREE.Group(), pc = 0x6a4a34;
      g.add(B(0.42, 0.035, 0.4, pc, 0, 0.44, 0));
      [-1, 1].forEach((s) => {
        g.add(turned(0.43, 0.018, pc, s * 0.18, 0, 0.17, BALUSTER));
        g.add(rod([s * 0.18, 0, -0.2], [s * 0.19, 0.88, -0.24], 0.017, 0.015, pc));
        g.add(rod([s * 0.18, 0.15, 0.17], [s * 0.18, 0.15, -0.2], 0.009, 0.009, pc));
      });
      g.add(rod([-0.18, 0.12, 0.17], [0.18, 0.12, 0.17], 0.009, 0.009, pc));
      [0.62, 0.8].forEach((y) => g.add(B(0.36, 0.06, 0.018, pc, 0, y, -0.225)));
      if (o.plate) {
        g.add(lathe([[0, 0], [0.09, 0], [0.11, 0.012], [0.12, 0.016]], 0xf1efe8, 0, 0.4575, 0.02, { seg: 24, t: 0.002 }));
        g.add(B(0.07, 0.03, 0.05, 0xc8a070, -0.02, 0.48, 0.02, { t: 0.002 }));
        g.add(B(0.05, 0.02, 0.06, 0xe8d8b0, 0.04, 0.475, 0.0, { t: 0.002 }));
        g.add(Ba(0.02, 0xe0c880, 0.03, 0.48, 0.06, { t: 0.002 }));
      }
      return g;
    },
  });

  R('linen-chest', {
    name: '속옷 궤짝(벨든 이름 표시)', room: '방5 십자 방', kind: 'floor', size: [0.9, 0.5, 0.42],
    mat: '붉은 칠 여섯 판 소나무 궤짝, 무쇠 걸쇠, 리넨 속옷(잉크 표시)',
    src: '30장 궤짝(chest) 속 속옷에 벨든 부인 이름 표시, 그러나 부인 것보다 작음 = 한나용으로 만들어 의심을 피함',
    role: '단서(한나를 위해 지은 옷)',
    desc: '상태: o.open 이면 뚜껑이 열려 "A. Belden" 잉크 표시가 있는 작은 속옷이 보인다.',
    build: (o) => {
      const g = new THREE.Group(), rc = 0x7a3a2a;
      g.add(B(0.86, 0.42, 0.4, rc, 0, 0.23, 0));
      [-0.4, 0.4].forEach((x) => g.add(ext(shape([[-0.2, 0], [0.2, 0], [0.2, 0.44], [-0.2, 0.44], [-0.2, 0.0], [-0.06, 0.0], [0, 0.06], [0.06, 0]]), 0.025, rc, x, 0, 0, { ry: PI / 2 })));
      if (o.open) {
        const lt = tex('belden-linen', 128, 64, (x, w, h) => { x.fillStyle = '#f2eee2'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(25,25,45,.85)'; x.font = `14px ${FONT.hand}`; x.fillText('A. Belden', 20, 40); });
        g.add(B(0.6, 0.08, 0.3, 0xf2eee2, 0, 0.4, 0, { t: 0.003 }));
        g.add(sheet(0.24, 0.12, lt, -0.1, 0.442, 0.0, { rx: -PI / 2, ink: false }));
      }
      const lid = new THREE.Group(); lid.position.set(0, 0.45, -0.2); g.add(lid);
      lid.add(B(0.9, 0.025, 0.42, rc, 0, 0.0125, 0.2));
      lid.add(B(0.03, 0.06, 0.008, C.iron, 0, -0.02, 0.415, { t: 0.001 }));
      if (o.open) lid.rotation.x = -1.7;
      return g;
    },
  });

  R('wall-pegs-dress', {
    name: '벽 옷걸이의 옥양목 드레스와 검은 숄', room: '방5 십자 방', kind: 'wall', size: [1.25, 1.21, 0.11],
    mat: '소나무 걸이판과 나무못, 잔꽃무늬 옥양목 드레스, 낡은 검은 숄',
    src: '30장 벽에 걸린 옥양목(calico) 드레스, 도망칠 때의 빨강·초록 숄이 아니라 벨든 부인 것으로 보이는 낡은 검은 숄',
    role: '분위기·단서(숄이 바뀌었다)',
    desc: '벽에 박은 걸이판(높이 1.65m)에 드레스와 숄이 걸려 있다.',
    build: () => {
      const g = new THREE.Group();
      g.add(B(1.0, 0.09, 0.02, 0x9a8462, 0, 1.65, 0.01));
      [-0.35, 0, 0.35].forEach((x) => g.add(rod([x, 1.64, 0.02], [x, 1.66, 0.1], 0.012, 0.014, 0x8a7452)));
      const ct = tex('calico', 128, 256, (x, w, h) => {
        x.fillStyle = '#8a6a5a'; x.fillRect(0, 0, w, h); const r = rng(171);
        for (let i = 0; i < 260; i++) { x.fillStyle = r() < 0.5 ? '#d8c8a8' : '#b04a3a'; x.beginPath(); x.arc(r() * w, r() * h, 1.6, 0, 7); x.fill(); }
      });
      const dress = shape([[-0.12, 0], [0.12, 0], [0.16, -0.22], [0.12, -0.3], [0.3, -1.15], [-0.3, -1.15], [-0.12, -0.3], [-0.16, -0.22]]);
      const dg = new THREE.ExtrudeGeometry(dress, { depth: 0.05, bevelEnabled: false });
      const dm = new THREE.Mesh(dg, T.mat(0xffffff, { map: ct })); dm.position.set(-0.35, 1.63, 0.04); dm.castShadow = true;
      dg.computeBoundingBox(); const uv = dg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.6 + 0.5, uv.getY(i) * 0.85 + 1);
      T.ink(dm, 0.004, true); g.add(dm);
      g.add(ext(shape([[-0.25, 0], [0.25, 0], [0.1, -0.5], [0, -0.62], [-0.1, -0.5]]), 0.03, 0x1e1c1c, 0.35, 1.63, 0.1));
      for (let i = 0; i < 8; i++) g.add(B(0.006, 0.06, 0.006, 0x1e1c1c, 0.29 + i * 0.016 - (i > 3 ? 0.06 : 0), 1.0 - Math.abs(i - 3.5) * 0.02, 0.1, { ink: false }));
      return g;
    },
  });

  R('roof-window', {
    name: '지붕 창(경사 지붕의 작은 창)', room: '방5 십자 방', kind: 'wall', size: [0.62, 0.55, 0.1],
    mat: '소나무 창틀, 유리 두 칸, 무쇠 받침대',
    src: '30장 Q가 경사 지붕 턱(ledge of the slanting roof)으로 기어올라 지붕의 창(window in the roof)으로 들여다봄 / 29장 숨 막히고 춥고 어두운 방',
    role: '단서(바깥에서 방 안을 볼 수 있다)',
    desc: '경사 천장 높은 곳(중심 높이 1.9m)의 작은 지붕 창. 바깥은 밤. 상태: o.open 이면 받침대로 조금 들어 올린다.',
    build: (o) => {
      const g = new THREE.Group(), y = 1.9, wc = 0x9a8462;
      g.add(B(0.5, 0.42, 0.004, 0x101826, 0, y, 0.002, { ink: false }));
      const fr = new THREE.Group(); fr.position.set(0, y + 0.24, 0.02); g.add(fr);
      fr.add(B(0.06, 0.48, 0.05, wc, -0.28, -0.24, 0.025), B(0.06, 0.48, 0.05, wc, 0.28, -0.24, 0.025));
      fr.add(B(0.62, 0.06, 0.05, wc, 0, -0.03, 0.025), B(0.62, 0.06, 0.05, wc, 0, -0.45, 0.025));
      fr.add(B(0.025, 0.4, 0.04, wc, 0, -0.24, 0.025));
      fr.add(B(0.5, 0.38, 0.004, null, 0, -0.24, 0.03, { mat: glass(0xb8c8d0, 0.25), ink: false, shadow: false }));
      if (o.open) fr.rotation.x = -0.35;
      g.add(rod([0.2, y - 0.21, 0.05], [0.2, y - 0.1, 0.09], 0.005, 0.005, C.iron, { t: 0.001 }));
      return g;
    },
  });

  R('powder-paper', {
    name: '가루가 묻은 종잇조각', room: '방5 십자 방(침대 가장자리 밑)', kind: 'hand', size: [0.075, 0.006, 0.075],
    mat: '약포지(접힌 자국), 희미한 흰 가루',
    src: '30장 침대 가장자리 밑 바닥의 종잇조각, 안쪽에 희미한 흰 가루 흔적 → 검사 결과 독(종류 미상)',
    role: '단서(한나의 사인)',
    desc: '약을 싸던 식으로 접혔다가 펼친 작은 종이. 가운데에 흰 가루가 남았다.',
    build: () => {
      const t = tex('powder', 128, 128, (x, w, h) => {
        x.fillStyle = '#ebe5d4'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(120,110,90,.35)'; x.lineWidth = 2; [[42, 0, 42, h], [86, 0, 86, h], [0, 42, w, 42], [0, 86, w, 86]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
        const gr = x.createRadialGradient(64, 64, 2, 64, 64, 30); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = gr; x.fillRect(0, 0, w, h);
      });
      return grp(paperMesh(0.075, 0.075, t, { foldX: 0.003, foldY: 0.002, nx: 4, ny: 4 }));
    },
  });

  // 위조 고백서 본문(33장 원문 철자 그대로)
  const CONFESSION = "I am a wicked girl. I have knone things all the time which I had ought to have told but I didn't dare to he said he would kill me if I did I mene the tall splendud looking gentulman with the black mustash who I met coming out of Mister Levenworth's room with a key in his hand the night Mr. Levenworth was murdered. He was so scared he gave me money and made me go away and come here and keep everything secret but I can't do so no longer. I seem to see Miss Elenor all the time crying and asking me if I want her sent to prisun. God knows I'd rathur die. And this is the truth and my last words and I pray everybody's forgivness and hope nobody will blame me and that they wont bother Miss Elenor any more but go and look after the handsome gentulman with the black mushtash.";
  R('forged-confession', {
    name: '위조 고백서(한나의 "고백")', room: '방5 십자 방(시신 밑) → 방6 감정', kind: 'hand', size: [0.127, 0.012, 0.203],
    mat: '서재 원고 용지를 상업용 편지지 크기로 자른 것, 연필 인쇄체, 구김과 반 접힘',
    src: '33장 보통 편지지 안쪽에 연필로 쓴 서툰 인쇄체, 철자 오류(knone, splendud, gentulman, mustash/mushtash, prisun) / 34장 괘선이 페이지 맨 위까지 바짝 → 더 큰 종이를 잘라 제조사 스탬프를 없앰 / 35장 진한 괘선과 희미한 괘선',
    role: '단서(종이가 진범으로 가는 열쇠)',
    desc: '펼친 고백서. 괘선이 위 가장자리까지 올라가고, 위에서 7번째 선은 거의 안 보이며 16번째 선은 유난히 진하다(서재 11장 묶음과 같은 위치). 상태: o.folded 면 반으로 접혀 구겨진 채, o.envelope 이면 수신인 없는 찢긴 봉투를 곁에 둔다.',
    build: (o) => {
      const t = tex('confession', 320, 512, (x, w, h) => {
        const mm = h / 203;
        x.fillStyle = '#ede5ce'; x.fillRect(0, 0, w, h);
        ruled(x, w, h, 3 * mm, 8 * mm, 'rgba(105,135,180,.5)', { 6: 'faint', 15: 'heavy' });
        x.fillStyle = 'rgba(70,70,75,.85)'; x.font = `bold 12px ${FONT.print}`;
        const words = CONFESSION.toUpperCase().split(' '); let line = '', li = 0; const r = rng(181);
        const flush = () => { x.save(); x.translate(10 + r() * 4, 3 * mm + li * 8 * mm - 3); x.rotate((r() - 0.5) * 0.03); x.fillText(line, 0, 0); x.restore(); li++; line = ''; };
        words.forEach((wd) => { const t2 = line ? line + ' ' + wd : wd; if (x.measureText(t2).width > w - 22 && line) { flush(); line = wd; } else line = t2; });
        if (line) flush();
        stains(x, w, h, 19, 0.05, 5);
      });
      const g = new THREE.Group();
      if (o.folded) g.add(paperMesh(0.127, 0.1015, t, { crumple: 0.006, nx: 6, ny: 6, seed: 4 }));
      else g.add(paperMesh(0.127, 0.203, t, { crumple: 0.004, foldY: 0.006, nx: 8, ny: 12, seed: 5 }));
      if (o.envelope) {
        const e = tex('confession-env', 128, 72, (x, w, h) => { x.fillStyle = '#efe7d2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.2)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w / 2, h * 0.55); x.lineTo(w, 0); x.stroke(); });
        g.add(paperMesh(0.14, 0.08, e, { x: 0.15, z: 0.04, rz: 0.4, crumple: 0.003 }));
      }
      return center(grp(g));
    },
  });

  R('yellow-envelope', {
    name: '큰 노란 봉투(십자 표시)', room: '방5 R⸺ 우체국 → 십자 방', kind: 'hand', size: [0.241, 0.004, 0.108],
    mat: '두꺼운 노란 마닐라 봉투(가장 큰 종류), 위장 필체, 3센트 초록 우표, 뉴욕 소인',
    src: '27장 우체국에서 벨든이 숄 밑에 감춘 큰 봉투 / 34장 가장 큰 종류, 두 통이 들어갈 만큼 두꺼움, 위장 필체, 모서리의 표시 / 38장 봉투 모서리에 십자(cross)',
    role: '단서(독약과 위조 고백서를 함께 보낸 봉투)',
    desc: '벨든 부인 앞으로 온 큰 봉투. 왼쪽 위 모서리에 작은 십자. 상태: o.burnt 이면 세숫대야에서 나온 덜 탄 조각만 남는다.',
    build: (o) => {
      const t = tex('yellow-env', 400, 180, (x, w, h) => {
        x.fillStyle = '#d8b25c'; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(120,80,20,.15)'; x.fillRect(0, 0, w, 8);
        x.strokeStyle = 'rgba(30,25,40,.9)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(18, 22); x.lineTo(34, 22); x.moveTo(26, 14); x.lineTo(26, 30); x.stroke();
        x.fillStyle = 'rgba(25,22,40,.9)'; x.font = `20px ${FONT.hand}`;
        x.fillText('Mrs. Amy Belden,', 130, 92); x.fillText('R⸺,', 190, 120); x.fillText('N.Y.', 250, 146);
        x.fillStyle = '#3d7a4a'; x.fillRect(344, 12, 40, 48); x.fillStyle = '#e8e0c8'; x.fillRect(350, 18, 28, 36); x.fillStyle = '#3d7a4a'; x.font = `bold 14px ${FONT.type}`; x.textAlign = 'center'; x.fillText('3', 364, 42);
        x.strokeStyle = 'rgba(30,30,70,.65)'; x.lineWidth = 2; x.beginPath(); x.arc(310, 40, 26, 0, 7); x.stroke();
        x.fillStyle = 'rgba(30,30,70,.65)'; x.font = `9px ${FONT.type}`; x.fillText('NEW YORK', 310, 36); x.fillText('MAR ⸺', 310, 50);
        for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(330, 28 + i * 6); x.lineTo(390, 28 + i * 6); x.stroke(); }
      });
      if (o.burnt) {
        const g = new THREE.Group();
        const sh = shape([[0, 0], [0.05, 0], [0.06, 0.012], [0.045, 0.03], [0.02, 0.038], [0.0, 0.03]]);
        g.add(ext(sh, 0.0008, C.yellowEnv, 0, 0.0004, 0, { rx: -PI / 2 }));
        g.add(ext(shape([[0.045, 0.03], [0.06, 0.012], [0.064, 0.016], [0.05, 0.036], [0.02, 0.042], [0.02, 0.038]]), 0.0009, 0x1e1410, 0, 0.0005, 0, { rx: -PI / 2 }));
        return center(grp(g));
      }
      return grp(paperMesh(0.241, 0.108, t, { crumple: 0.0015, foldX: 0.002, nx: 6, ny: 3 }));
    },
  });

  R('hannah-copybook', {
    name: '한나의 습자(푸르스름한 풀스캡)', room: '방5 십자 방 → 방6 감정', kind: 'hand', size: [0.203, 0.004, 0.33],
    mat: '푸르스름한 풀스캡(8×13인치) 괘선지, 잉크 필기체',
    src: '34장 "Be good and you will be happy"를 열두 번쯤, 가끔 "Beauty soon fades", "Evil communications corrupt good manners" — 깔끔하고 읽기 쉬운 필기체',
    role: '단서(고백서의 서툰 인쇄체와 모순)',
    desc: '한나가 벨든 집에서 필기체를 배우며 쓴 습자 한 장. 맨 위는 벨든 부인의 본보기 글씨.',
    build: () => {
      const t = tex('copybook', 256, 416, (x, w, h) => {
        x.fillStyle = '#d6dfe3'; x.fillRect(0, 0, w, h); ruled(x, w, h, 30, 22, 'rgba(90,120,170,.5)');
        x.strokeStyle = 'rgba(190,110,110,.5)'; x.beginPath(); x.moveTo(20, 0); x.lineTo(20, h); x.stroke();
        x.font = `15px ${FONT.hand}`;
        const lines = [['Be good and you will be happy.', 0.95]];
        for (let i = 0; i < 12; i++) lines.push(['Be good and you will be happy.', 0.75]);
        lines.push(['Beauty soon fades.', 0.75], ['Evil communications corrupt', 0.75], ['good manners.', 0.75]);
        lines.forEach(([s, a], i) => { x.fillStyle = `rgba(25,25,50,${a})`; x.fillText(s, 26, 28 + i * 22); });
      });
      return grp(paperMesh(0.203, 0.33, t, { crumple: 0.002, nx: 4, ny: 8 }));
    },
  });

  R('mary-letter', {
    name: '메리가 벨든에게 보낸 편지("Destroy what you have")', room: '방5 벨든의 드레스 주머니', kind: 'hand', size: [0.2, 0.006, 0.17],
    mat: '작은 봉투(뉴욕 소인), 접은 편지지, 메리의 필체, 서명·날짜 없음',
    src: '31장 "Dear, Dear Friend: I am in awful trouble … Destroy what you have, today, instantly … One Who Loves You."',
    role: '단서(서류 파기 요구 — 독살 지시로 오해받음)',
    desc: '벨든이 어젯밤 입은 드레스 주머니에서 Q가 찾은 편지와 봉투.',
    build: () => {
      const g = new THREE.Group();
      const t = tex('mary-letter', 220, 340, (x, w, h) => {
        x.fillStyle = '#f2ede2'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(30,25,55,.9)'; x.font = `13px ${FONT.hand}`;
        wrap(x, 'Dear, Dear Friend: I am in awful trouble. You who love me must know it. I cannot explain, I can only make one prayer. Destroy what you have, today, instantly, without question or hesitation. The consent of anyone else has nothing to do with it. You must obey. I am lost if you refuse. Do then what I ask, and save', 12, 28, w - 22, 19);
        x.fillText('One Who Loves You.', 70, h - 24);
        x.strokeStyle = 'rgba(120,110,90,.3)'; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
      });
      g.add(paperMesh(0.11, 0.17, t, { x: -0.04, foldY: 0.004, crumple: 0.001, nx: 3, ny: 6 }));
      const e = tex('mary-env', 160, 90, (x, w, h) => {
        x.fillStyle = '#efe8da'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(30,25,55,.85)'; x.font = `13px ${FONT.hand}`; x.fillText('Mrs. Amy Belden,', 30, 50); x.fillText('R⸺, N.Y.', 60, 68);
        x.strokeStyle = 'rgba(30,30,70,.6)'; x.beginPath(); x.arc(126, 22, 14, 0, 7); x.stroke(); x.font = `7px ${FONT.type}`; x.fillStyle = 'rgba(30,30,70,.6)'; x.fillText('N.Y.', 119, 25);
      });
      g.add(paperMesh(0.1, 0.057, e, { x: 0.06, z: 0.04, y: 0.003, rz: -0.25, crumple: 0.001 }));
      return center(grp(g));
    },
  });

  R('q-signal', {
    name: 'Q의 빨간 비단 손수건과 "?" 명함', room: '방5 오두막(창 블라인드)', kind: 'hand', size: [0.2, 0.03, 0.2],
    mat: '빨간 비단 손수건, 명함 판지',
    src: '24장 Q의 명함에 "?" 한 글자 / 29장·30장 빨간 손수건(몸에 걸거나 창에 내걸면 호출), 레이먼드가 블라인드에 묶음',
    role: '장치(조력자 호출)',
    desc: '접힌 빨간 손수건 위에 물음표 하나만 찍힌 명함.',
    build: () => {
      const g = new THREE.Group();
      const rt = tex('red-silk', 64, 64, (x, w, h) => { x.fillStyle = '#b0242a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < w; i += 6) x.fillRect(i, 0, 2, h); x.strokeStyle = '#7a1418'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6); });
      g.add(paperMesh(0.2, 0.2, rt, { crumple: 0.025, nx: 6, ny: 6, seed: 9 }));
      const ct = tex('q-card', 160, 84, (x, w, h) => { x.fillStyle = '#f6f2e8'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1a22'; x.font = `bold 40px ${FONT.serif}`; x.textAlign = 'center'; x.fillText('?', w / 2, 58); });
      g.add(paperMesh(0.076, 0.04, ct, { y: 0.024, rz: 0.3, nx: 2, ny: 2 }));
      return center(grp(g));
    },
  });

  R('q-plan', {
    name: 'Q의 쪽지와 위층 평면도(십자 표시)', room: '방5 오두막(새벽)', kind: 'hand', size: [0.15, 0.005, 0.2],
    mat: '연필 스케치를 한 종잇조각',
    src: '29장 "She is here; I have seen her; in the room marked with a cross in the accompanying plan…" / 그림 2(위층 평면도: 꺾인 계단, 가운데 위 십자 방, 좌우 방의 문)',
    role: '단서(두 문이 다 잠긴 방의 위치)',
    desc: '위쪽엔 Q의 연필 쪽지, 아래쪽엔 원작 그림 2를 따른 위층 평면도. 십자 방은 복도로 바로 통하는 문이 없고 좌우 방으로만 들어간다.',
    build: () => {
      const t = tex('q-plan', 300, 400, (x, w, h) => {
        x.fillStyle = '#ebe4d2'; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(70,70,80,.9)'; x.font = `13px ${FONT.hand}`;
        wrap(x, 'She is here; I have seen her; in the room marked with a cross in the accompanying plan. Wait till eight o\'clock, then go up. I will contrive some means of getting Mrs. B⸺ out of the house.', 12, 24, w - 24, 18);
        // 평면도(그림 2 비율 160×86)
        const ox = 20, oy = 190, s = 1.6;
        x.strokeStyle = 'rgba(60,60,70,.85)'; x.lineWidth = 2;
        x.strokeRect(ox, oy, 160 * s, 86 * s);
        const L = (a, b, c, d) => { x.beginPath(); x.moveTo(ox + a * s, oy + b * s); x.lineTo(ox + c * s, oy + d * s); x.stroke(); };
        L(45, 0, 45, 22); L(45, 27, 45, 46); L(45, 51, 45, 86);
        L(97, 0, 97, 18); L(97, 23, 97, 60); L(97, 67, 97, 86);
        L(45, 37, 97, 37); L(45, 58, 97, 58);
        for (let i = 0; i < 4; i++) L(73 + i * 5, 58, 73 + i * 5, 73);
        L(46, 77, 68, 77); L(46, 81, 68, 81);
        x.lineWidth = 2.5; L(66, 15, 78, 23); L(78, 15, 66, 23);
        x.fillStyle = '#ebe4d2'; x.fillRect(ox + 160 * s - 2, oy + 61 * s, 4, 16 * s);
      });
      return grp(paperMesh(0.15, 0.2, t, { crumple: 0.0015, foldY: 0.003, nx: 3, ny: 6 }));
    },
  });

  // ================================================================ 방 6. 그라이스 집의 맨 거실(종이 감정)
  R('pine-table', {
    name: '소나무 탁자', room: '방6 종이 감정실, 방7 다락', kind: 'floor', size: [1.22, 0.76, 0.76],
    mat: '대패질한 소나무(deal) 판재 상판, 각진 다리, 서랍 하나',
    src: '36장 다락의 소나무 탁자 하나 / 35장 그라이스 집 탁자에서 종이를 대조',
    role: '장치(대조 작업대, 함정의 무대)',
    desc: '그라이스 집의 수수한 소나무 탁자. 상태: o.open 이면 서랍이 열린다.',
    build: (o) => {
      const g = new THREE.Group(), pc = 0xc2a46e;
      for (let i = 0; i < 3; i++) g.add(B(1.22, 0.03, 0.25, i % 2 ? pc : 0xb8995f, 0, 0.745, -0.255 + i * 0.255, { edges: false }));
      g.add(B(1.22, 0.004, 0.76, 0x8a7046, 0, 0.729, 0, { ink: false }));
      [1, -1].forEach((s) => g.add(B(1.04, 0.1, 0.025, pc, 0, 0.675, s * 0.31)));
      [1, -1].forEach((s) => g.add(B(0.025, 0.1, 0.6, pc, s * 0.52, 0.675, 0)));
      [[-0.53, 0.31], [0.53, 0.31], [-0.53, -0.31], [0.53, -0.31]].forEach(([x, z]) => g.add(rod([x, 0, z], [x, 0.73, z], 0.022, 0.03, pc, { seg: 4, ink: true })));
      const dz = o.open ? 0.28 : 0;
      g.add(B(0.4, 0.07, 0.02, 0xb8995f, 0.2, 0.675, 0.325 + dz));
      g.add(Ba(0.013, 0x6a4a2a, 0.2, 0.675, 0.34 + dz, { t: 0.002 }));
      if (o.open) g.add(B(0.38, 0.01, 0.4, 0xb8995f, 0.2, 0.645, 0.14 + dz));
      return g;
    },
  });

  R('student-lamp', {
    name: '학생 램프(초록 갓 석유등)', room: '방6 종이 감정실', kind: 'hand', size: [0.36, 0.58, 0.22],
    mat: '놋쇠 기둥과 무게추 받침, 옆 기름통, 유리 등피, 초록 케이스드 유리 갓',
    src: '35장 빛에 비춰 투과를 비교하는 종이 대조 / 학생 램프는 1870년대 서재 조명 고증',
    role: '장치(종이를 비춰 보는 빛)',
    desc: '종이를 비춰 보는 탁상 석유등. 상태: o.lit=false 면 꺼짐.',
    build: (o) => {
      const g = new THREE.Group(), br = C.brass;
      g.add(lathe([[0, 0], [0.08, 0], [0.085, 0.015], [0.06, 0.03], [0.02, 0.04], [0, 0.04]], br, 0, 0, 0, { seg: 24 }));
      g.add(rod([0, 0.04, 0], [0, 0.56, 0], 0.008, 0.008, br));
      g.add(Ba(0.014, br, 0, 0.57, 0, { t: 0.002 }));
      g.add(B(0.06, 0.03, 0.03, br, 0, 0.32, 0, { t: 0.002 }));
      g.add(Cy(0.045, 0.045, 0.12, br, -0.08, 0.33, 0, { t: 0.002 }));
      g.add(lathe([[0.045, 0], [0.03, 0.03], [0, 0.04]], br, -0.08, 0.39, 0));
      g.add(rod([-0.04, 0.3, 0], [0.12, 0.26, 0], 0.007, 0.007, br));
      g.add(Cy(0.02, 0.016, 0.05, br, 0.13, 0.27, 0, { t: 0.002 }));
      g.add(lathe([[0.018, 0], [0.024, 0.03], [0.02, 0.08], [0.016, 0.16], [0.018, 0.17]], null, 0.13, 0.295, 0, { mat: glass(0xeef4f4, 0.35), ink: false }));
      if (o.lit !== false) { g.add(candleFlame(0.13, 0.33, 0, 1.6)); g.add(T.glow(0xfff0c0, 0.03, 0.02, 0.03, 0.13, 0.305, 0)); }
      g.add(torus(0.05, 0.004, br, 0.13, 0.36, 0, { rx: PI / 2, t: 0.001 }));
      g.add(lathe([[0.05, 0], [0.07, 0.02], [0.105, 0.06], [0.11, 0.065]], 0x2f6a3a, 0.13, 0.355, 0, { seg: 24 }));
      g.add(lathe([[0.049, 0.002], [0.069, 0.022], [0.104, 0.062]], 0xf2efe4, 0.13, 0.352, 0, { seg: 24, ink: false, mat: T.mat(0xf2efe4, { side: THREE.BackSide }) }));
      return center(grp(g));
    },
  });

  R('ruled-paper-quires', {
    name: '원고 용지 반 첩 묶음 더미(괘선 결함)', room: '방1 서재 탁자 서랍 → 방6 감정', kind: 'hand', size: [0.215, 0.016, 0.26],
    mat: '편지 크기(0.203×0.254m) 괘선지 반 첩(12장) 묶음 열둘',
    src: '35장 정사각형 편지 크기 괘선지(유행이 지나 드묾, 원고용), 반 첩(half-quire) 묶음 십여 개 — 맨 위 8장, 12, 12, 착각한 "11", 진짜 11장 묶음 / 괘선 하나는 진하고(markedly heavier) 하나는 거의 안 보임',
    role: '단서(고백서 종이의 출처)',
    desc: '서재 탁자 서랍에서 가져온 더미. 아래에서 셋째 묶음만 11장(12장에서 한 장 빠짐)이고 그 묶음 종이에 7번째 선이 희미하고 16번째 선이 진하다. 상태: o.split 이면 11장 묶음을 빼내 옆에 부채꼴로 펼친다.',
    build: (o) => {
      const g = new THREE.Group(), counts = [12, 12, 11, 12, 12, 12, 12, 12, 12, 12, 12, 8], th = 0.00011;
      let y = 0; const r = rng(191);
      counts.forEach((n, i) => {
        const h = n * th, odd = i === 2;
        if (odd && o.split) {
          for (let k = 0; k < 4; k++) {
            const m = paperMesh(0.203, 0.254, ruledPaperTex('defect'), { nx: 1, ny: 1 });
            m.position.set(0.24 + k * 0.018, h * 0.6 + 0.0003 * k, k * 0.012); m.rotation.z = 0.05 * k; g.add(m);
          }
          g.add(B(0.203, h * 0.6, 0.254, C.paper, 0.24, h * 0.3, 0, { t: 0.0006 }));
          return;
        }
        g.add(B(0.203, h, 0.254, i % 2 ? 0xebe2c8 : C.paper, (r() - 0.5) * 0.008, y + h / 2, (r() - 0.5) * 0.008, { ry: (r() - 0.5) * 0.03, t: 0.0005 }));
        y += h + 0.0002;
      });
      g.add(paperMesh(0.203, 0.254, ruledPaperTex('plain'), { y: y + 0.0002, nx: 1, ny: 1 }));
      return center(grp(g));
    },
  });

  R('writing-box', {
    name: '엘리너의 숙녀용 휴대 필기함', room: '방6 종이 감정실', kind: 'hand', size: [0.36, 0.13, 0.26],
    mat: '로즈우드에 놋쇠 상감, 열면 초록 벨벳 경사 필기판, 잉크병과 펜 홈',
    src: '35장 엘리너가 직접 건넨 숙녀용 휴대 필기함(lady\'s writing-desk) — 아무것도 없음(대조군)',
    role: '단서(대조군: 이 종이는 엘리너의 것이 아니다)',
    desc: '닫힌 상자. 상태: o.open 이면 앞뒤로 펼쳐져 두 경사면의 벨벳 필기판과 잉크병, 엘리너의 편지지(괘선 없음)가 보인다.',
    build: (o) => {
      const g = new THREE.Group(), rw = C.rosewood, W = 0.36, D = 0.26;
      if (!o.open) {
        g.add(ext(shape([[-D / 2, 0], [D / 2, 0], [D / 2, 0.07], [-D / 2, 0.13]]), W, rw, 0, 0, 0, { ry: PI / 2 }));
        g.add(B(0.1, 0.004, 0.02, C.brass, 0, 0.1, 0.0, { rx: -0.23, t: 0.001 }));
        g.add(B(0.03, 0.03, 0.004, C.brass, 0, 0.05, D / 2 + 0.002, { t: 0.001 }));
        [-1, 1].forEach((s) => g.add(B(0.004, 0.004, D, C.brass, s * (W / 2 - 0.02), 0.1, 0, { rx: -0.23, ink: false })));
        return g;
      }
      g.add(ext(shape([[-D / 2, 0], [D / 2, 0], [D / 2, 0.07], [0, 0.07], [-D / 2, 0.07]]), W, rw, 0, 0, -D / 2 + 0.0, { ry: PI / 2 }));
      g.add(ext(shape([[-D / 2, 0], [D / 2, 0], [D / 2, 0.06], [-D / 2, 0.03]]), W, rw, 0, 0, D / 2, { ry: PI / 2 }));
      g.add(B(W - 0.03, 0.004, D - 0.03, C.velvetG, 0, 0.073, -D / 2, { ink: false }));
      g.add(B(W - 0.03, 0.004, D - 0.03, C.velvetG, 0, 0.047, D / 2, { rx: -0.115, ink: false }));
      [-0.12, 0.12].forEach((x) => g.add(B(0.03, 0.025, 0.03, null, x, 0.085, -D + 0.04, { mat: glass(0xd8e8ee, 0.5), ink: false })));
      g.add(B(0.2, 0.004, 0.14, 0xf4f0e6, -0.02, 0.078, -D / 2 + 0.02, { ry: 0.08, t: 0.0008 }));
      return center(grp(g));
    },
  });

  R('diary-leaves', {
    name: '엘리너 일기 낱장', room: '방5 양철 상자 → 방6 감정', kind: 'hand', size: [0.2, 0.005, 0.2],
    mat: '찢어 낸 일기장 낱장(왼쪽 가장자리가 들쭉날쭉), 잉크 필기체',
    src: '35장 일기 낱장 십여 장: R⸺ 7월 6일 베란다의 소개 … 7월 18일 삼촌의 위협("메리가 영국인과 결혼하면 상속인을 엘리너로") … 7월 30일 자정 "Mary is a wife."',
    role: '단서(잃어버린 고리였던 동기)',
    desc: '부채꼴로 놓인 낱장 셋. 맨 위 장은 7월 30일 자정의 짧은 기록. 나머지 낱장의 문장은 정독 노트에 원문 인용이 없어 날짜와 읽히지 않는 필기로 처리.',
    build: () => {
      const g = new THREE.Group();
      [['July 6th.', 0], ['July 18th.', 1], ['July 30th. Midnight.', 2]].forEach(([d, i]) => {
        const t = tex('diary-' + i, 220, 340, (x, w, h) => {
          x.fillStyle = '#f0e9d8'; x.fillRect(0, 0, w, h); ruled(x, w, h, 40, 18, 'rgba(120,140,170,.35)');
          x.fillStyle = '#d8cfb8'; x.beginPath(); x.moveTo(0, 0); for (let k = 0; k <= 34; k++) x.lineTo(4 + (k % 2) * 5, k * 10); x.lineTo(0, h); x.fill();
          x.fillStyle = 'rgba(30,25,50,.9)'; x.font = `14px ${FONT.hand}`; x.fillText(i ? d : 'R⸺, ' + d, 18, 30);
          if (i === 2) { x.font = `17px ${FONT.hand}`; x.fillText('Mary is a wife.', 30, 76); scribble(x, 18, 112, w - 16, 18, 4, 77 + i); }
          else scribble(x, 18, 56, w - 16, 18, 15, 70 + i);
        });
        g.add(paperMesh(0.11, 0.17, t, { x: -0.04 + i * 0.04, z: (i - 1) * 0.008, y: i * 0.0012, rz: (1 - i) * 0.25, crumple: 0.001, nx: 3, ny: 4 }));
      });
      return center(grp(g));
    },
  });

  // ================================================================ 방 7. 그라이스 집 다락의 함정 방
  R('vent-door', {
    name: '둥근 환기구가 달린 다락 문', room: '방7 다락', kind: 'wall', size: [1.04, 2.66, 0.1],
    mat: '회색 칠 소나무 4패널 문, 문 위 둥근 무쇠 환기 격자',
    src: '36장 사방에 닫힌 문 여러 개, 각 문 위에 흐릿하고 유령 같은 둥근 환기구(ventilators) — 줄지어 노려보는 미라들의 텅 빈 눈 / 37장 오른쪽 열린 문으로 클래버링 등장',
    role: '장치(문 뒤에 숨은 사람이 대화를 듣는다)',
    desc: '다락 방 벽마다 다는 낮은 문(개구부 0.8×2.0m)과 그 위(중심 2.32m)의 지름 0.3m 둥근 환기구. 상태: o.open 이면 문이 방 쪽으로 열린다.',
    build: (o) => {
      const pc = 0x8c8a82;
      const g = casing(0.8, 2.0, pc, { cw: 0.12, d: 0.03, plinth: false });
      g.add(B(0.8, 2.0, 0.004, 0x0e0c0a, 0, 1.0, 0.002, { ink: false }));
      const piv = new THREE.Group(); piv.position.set(-0.4, 0, 0.03); g.add(piv);
      piv.add(doorLeaf(0.8, 1.99, pc, { th: 0.04, panel: 0x7e7c74 }));
      doorKnobs(piv, 0.71, 0.95, 0.04, C.iron, { knob: 0x3a3632 });
      if (o.open) piv.rotation.y = -1.25;
      const y = 2.32;
      g.add(torus(0.16, 0.02, pc, 0, y, 0.02, { t: 0.003 }));
      g.add(Cy(0.15, 0.15, 0.004, null, 0, y, 0.004, { rx: PI / 2, mat: basic(0x0a0908), ink: false }));
      const s = new THREE.Shape(); s.absarc(0, 0, 0.145, 0, PI * 2, false);
      for (let i = 0; i < 6; i++) { const a = i * PI / 3, p = new THREE.Path(); p.absarc(Math.cos(a) * 0.085, Math.sin(a) * 0.085, 0.038, 0, PI * 2, true); s.holes.push(p); }
      const c = new THREE.Path(); c.absarc(0, 0, 0.03, 0, PI * 2, true); s.holes.push(c);
      g.add(ext(s, 0.008, C.iron, 0, y, 0.015, { edges: false }));
      return g;
    },
  });

  R('skylight', {
    name: '흐리고 더러운 천창', room: '방7 다락', kind: 'floor', size: [1.06, 0.24, 0.86],
    mat: '소나무 천창 틀(커브), 먼지와 빗물 얼룩 낀 유리 두 칸, 무쇠 받침대',
    src: '36장 아주 침침하고 더러운 천창(skylight) 하나가 유일한 빛',
    role: '조명',
    desc: '다락 천장 한가운데의 천창. 밑면이 y=0(천장면 아래로 내려온 틀 아랫단)이며 천장 높이에 맞춰 올려 단다.',
    build: () => {
      const g = new THREE.Group(), wc = 0x8a7a5a;
      [[0, 0.43, 1.06, 0.08], [0, -0.43, 1.06, 0.08]].forEach(([x, z, w, d]) => g.add(B(w, 0.2, d, wc, x, 0.1, z)));
      [-0.51, 0.51].forEach((x) => g.add(B(0.08, 0.2, 0.86, wc, x, 0.1, 0)));
      const dirty = tex('skylight', 256, 200, (x, w, h) => {
        x.fillStyle = '#b8c0b8'; x.fillRect(0, 0, w, h); const r = rng(201);
        for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(90,80,60,${(0.1 + r() * 0.25).toFixed(2)})`; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 30, 4 + r() * 18, r() * 3, 0, 7); x.fill(); }
        x.strokeStyle = 'rgba(70,60,40,.3)'; x.lineWidth = 3; for (let i = 0; i < 12; i++) { const px = r() * w; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + (r() - 0.5) * 20, h); x.stroke(); }
      });
      g.add(sheet(0.94, 0.78, dirty, 0, 0.21, 0, { rx: PI / 2, ink: false }));
      g.add(B(0.03, 0.03, 0.78, wc, 0, 0.21, 0));
      g.add(rod([0.3, 0.05, 0.3], [0.3, 0.2, 0.36], 0.006, 0.006, C.iron, { t: 0.001 }));
      return g;
    },
  });

  R('gryce-report', {
    name: '국장에게 낼 그라이스의 보고서', room: '방7 다락(그라이스 주머니)', kind: 'hand', size: [0.1, 0.012, 0.22],
    mat: '세 번 접은 풀스캡, 겉면 문서 표기(도킷)',
    src: '35장 국장(Superintendent)에게 낼 보고서를 먼저 보여 주겠다 / 37장 주머니에서 보고서를 꺼내 "아직 안 갔다"',
    role: '장치(함정의 미끼)',
    desc: '접힌 보고서의 겉면. 표기 문구는 원작에 없어 고증 추정.',
    build: () => {
      const t = tex('report', 160, 352, (x, w, h) => {
        x.fillStyle = '#e2e6e2'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(100,100,100,.3)'; x.beginPath(); x.moveTo(0, h / 3); x.lineTo(w, h / 3); x.stroke();
        x.save(); x.translate(w / 2, h / 2); x.rotate(-PI / 2); x.textAlign = 'center';
        x.fillStyle = 'rgba(25,25,45,.9)'; x.font = `16px ${FONT.hand}`; x.fillText('To the Superintendent of Police.', 0, -30); x.fillText('In re Leavenworth.', 0, 0); x.font = `13px ${FONT.hand}`; x.fillText('E. Gryce.', 60, 34);
        x.restore();
      });
      const g = new THREE.Group();
      g.add(B(0.1, 0.008, 0.22, 0xdde2de, 0, 0.004, 0, { t: 0.0008 }));
      g.add(paperMesh(0.1, 0.22, t, { y: 0.0085, curl: 0.002, nx: 3, ny: 4 }));
      return g;
    },
  });

  R('diamond-earrings', {
    name: '메리의 다이아몬드 귀걸이', room: '방7 다락(하웰의 발치)', kind: 'hand', size: [0.06, 0.012, 0.05],
    mat: '금 고리와 받침, 옛 광산형 컷 다이아몬드 늘어뜨림',
    src: '37장 메리가 귀에서 다이아몬드 귀걸이를 뜯어 하웰 발치에 던짐 — "Mary Clavering은 남편에게서 오는 것 외엔 아무것도 소유하지 않겠다"',
    role: '단서·엔딩(재산 포기의 상징)',
    desc: '바닥에 떨어진 귀걸이 한 쌍. 위쪽 작은 돌 하나와 아래로 늘어진 큰 돌 하나.',
    build: () => {
      const g = new THREE.Group(), au = 0xc8a24a, dm = T.mat(0xf2f8ff, { emissive: 0x2a3440 });
      [[-0.015, 0.4], [0.017, -0.6]].forEach(([x, a]) => {
        const e = new THREE.Group(); e.position.set(x, 0, 0); e.rotation.y = a; g.add(e);
        e.add(torus(0.007, 0.0007, au, 0, 0.0045, -0.012, { rx: PI / 2, arc: PI * 1.4, t: 0.0004 }));
        e.add(Cy(0.0035, 0.0035, 0.0025, au, 0, 0.002, -0.004, { t: 0.0004 }));
        e.add(mesh(new THREE.OctahedronGeometry(0.003, 0), null, 0, 0.0035, -0.004, { mat: dm, t: 0.0004, edges: true }));
        e.add(rod([0, 0.002, -0.001], [0, 0.002, 0.004], 0.0006, 0.0006, au, { ink: false }));
        e.add(lathe([[0, 0], [0.005, 0.003], [0.0058, 0.004], [0.004, 0.0065], [0, 0.007]], au, 0, 0.0, 0.009, { seg: 12, t: 0.0004 }));
        const d = mesh(new THREE.OctahedronGeometry(0.0055, 0), null, 0, 0.0055, 0.009, { mat: dm, t: 0.0004, edges: true }); d.scale.set(1, 0.9, 1.25); e.add(d);
      });
      return center(grp(g));
    },
  });

  // ================================================================ 프롤로그. 레이먼드의 법률 사무소
  R('veeley-telegram', {
    name: '워싱턴에서 온 전보', room: '프롤로그 레이먼드의 사무실', kind: 'hand', size: [0.21, 0.004, 0.14],
    mat: '전보 양식지(인쇄), 전신 기사의 연필 필기',
    src: '10장 워싱턴 D.C., 호텔 주인 Thomas Loworthy 명의 전보 "Mr. Everett Raymond— Mr. Veeley is lying at my house ill. Have not shown him telegram…"',
    role: '분위기(비리의 부재, 화자 이름)',
    desc: '비리가 병으로 못 온다는 전보. 본문은 정독 노트에 인용된 데까지만 옮겼다. 양식 머리글은 고증 추정.',
    build: () => {
      const t = tex('telegram', 420, 280, (x, w, h) => {
        x.fillStyle = '#ede4c8'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#3a2a1a'; x.textAlign = 'center'; x.font = `bold 15px ${FONT.type}`; x.fillText('TELEGRAPH COMPANY.', w / 2, 26);
        x.font = `9px ${FONT.type}`; x.fillText('The following message received at New York', w / 2, 42);
        x.strokeStyle = 'rgba(60,40,20,.5)'; x.beginPath(); x.moveTo(16, 50); x.lineTo(w - 16, 50); x.stroke();
        x.textAlign = 'left'; x.font = `10px ${FONT.type}`; x.fillText('Dated', 18, 70); x.fillText('To', 18, 96);
        x.fillStyle = 'rgba(55,55,65,.9)'; x.font = `16px ${FONT.hand}`;
        x.fillText('Washington, D.C.', 56, 70); x.fillText('Mr. Everett Raymond—', 40, 96);
        wrap(x, 'Mr. Veeley is lying at my house ill. Have not shown him telegram.', 30, 128, w - 60, 24);
        x.fillText('Thomas Loworthy.', 230, 214);
        x.strokeStyle = 'rgba(60,40,20,.25)'; for (let y = 110; y < 240; y += 24) { x.beginPath(); x.moveTo(24, y + 4); x.lineTo(w - 24, y + 4); x.stroke(); }
      });
      return grp(paperMesh(0.21, 0.14, t, { foldY: 0.002, crumple: 0.001, nx: 4, ny: 4 }));
    },
  });

})();
