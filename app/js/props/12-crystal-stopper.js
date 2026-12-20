// 〈수정 마개〉 소품 — 원작: Le Bouchon de cristal (Maurice Leblanc, 1912, Le Journal 연재본). 근거: research/originals/12-crystal-stopper.md, design/themes/12-crystal-stopper.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0. 매다는 소품(천장 등)은 밑면 y=0으로 만들고 설계서의 매다는 높이에 올린다.
// 원작 글자(편지·전보·명함·라벨)는 프랑스어 원문 그대로 쓴다. 고문·시신 장면은 소품으로 만들지 않는다(설계서 0절).
(() => {
  const T = G.Toon;
  const ID = '12-crystal-stopper';
  G.PropLib.theme(ID, { title: '수정 마개', desc: '1911~12년 프랑스 — 앙기앵 호숫가 빌라, 라마르틴 광장 도브레크 저택, 모르트피에르 폐성, 니스의 호텔, 경찰청. 견본 마개 → 미끼 마개 → 의안' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    oak: 0x5e4126, oakL: 0x7c5a36, oakD: 0x3e2a18, mah: 0x5b2a1c, mahL: 0x7a3a26, mahD: 0x3d1b12,
    walnut: 0x4e3524, walnutL: 0x6a4a32, pine: 0xb89a6a, pineD: 0x8a6e48, beech: 0x9a6a3e,
    ormolu: 0xb8923e, ormoluD: 0x7a6028, brass: 0xa8843e, brassD: 0x6e5a2c, nickel: 0xa4a8aa, steel: 0x5a5c5e,
    iron: 0x2a2a2c, rust: 0x6a3a22, rustL: 0x8a4a26, marble: 0xddd8cc, marbleV: 0xb8b2a4, marbleG: 0x8a8680, marbleR: 0x7a3a30,
    gilt: 0xc9a44a, giltD: 0xa8893f, yellowPk: 0xd9b648, yellowD: 0xb8962e, band: 0xe8e0c8, red: 0x8e2a22,
    pelure: 0xece6d4, velvet: 0x5a1e24, damask: 0x6e2a26, chalk: 0xc9c3b2, chalkD: 0x9a948a, wet: 0x6a6458, flag: 0x7a746a,
    moss: 0x4f5a3a, ivy: 0x3a4a2a, ivyL: 0x56683a, paper: 0xe8e0c8, paperY: 0xd9c9a0, ink: 0x1a1a1a,
    leather: 0x3a2418, leatherR: 0x5a2c22, leatherG: 0x3f5a3a, cream: 0xe8dcc0, white: 0xf0ece2, linen: 0xece6d6,
    ivory: 0xe6dcc3, black: 0x1a1816, tobacco: 0x6a4422, wicker: 0xc8a96a, wickerD: 0x9a7e48, moleskin: 0x1c1c1e,
    rose: 0xb07a6a, green: 0x4f6a48, olive: 0x6a6a3a, grey: 0x6a7060, safe: 0x2f3a30, tapestry: 0x3f4a34,
    meer: 0xe2cfa0, amber: 0xc0782a, porcelain: 0xf2efe6, opal: 0xf0eadc, bottle: 0x2a3a2a, wine: 0x4a1418,
  };
  const CRYSTAL = T.mat(0xeef4f6, { transparent: true, opacity: 0.45 });
  const FROST = T.mat(0xdfe6e6, { transparent: true, opacity: 0.72 });
  const GLASS = T.mat(0xcfe0e4, { transparent: true, opacity: 0.3, depthWrite: false });
  const SMOKE = T.mat(0x3a3a38, { transparent: true, opacity: 0.82 });
  const MIRROR = T.mat(0xaebcc2, { emissive: 0x1a2226 });
  const DARK = T.mat(0x0c0b0a);
  const GOLD = T.mat(C.gilt);
  const GOLDF = new THREE.MeshStandardMaterial({color:0xbc9349, metalness:.27, roughness:.49, flatShading:true});

  // ---------- 도우미 ----------
  const grp = (...ps) => { const g = new THREE.Group(); ps.forEach((p) => p && g.add(p)); return g; };
  const add = (g, ...ps) => { ps.forEach((p) => p && g.add(p)); return g; };
  // T.box/cyl/ball 에 o.s(크기 배율)를 더한 것
  const sc = (m, o) => { if (o && o.s) m.scale.set(o.s[0], o.s[1], o.s[2]); return m; };
  const B = (w, h, d, c, x, y, z, o = {}) => sc(T.box(w, h, d, c, x, y, z, o), o);
  const Y = (rt, rb, h, c, x, y, z, o = {}) => sc(T.cyl(rt, rb, h, c, x, y, z, o), o);
  const S = (r, c, x, y, z, o = {}) => sc(T.ball(r, c, x, y, z, o), o);
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, c && c.isMaterial ? c : (o.mat || T.mat(c)));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.006 : o.t, o.edges === true);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
    return m;
  }
  const V2 = (a, b) => new THREE.Vector2(Math.max(0, a), b);
  const lathe = (pts, c, x, y, z, o = {}) => M(new THREE.LatheGeometry(pts.map(([a, b]) => V2(a, b)), o.seg || 20), c, x, y, z, o);
  const tor = (r, tube, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(r, tube, o.rs || 8, o.ts || 24, o.arc || PI * 2), c, x, y, z, o);
  const shape = (pts) => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); return s; };
  function ext(shp, depth, c, x, y, z, o = {}) {
    const geo = new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: !!o.bevel, bevelThickness: o.bevel || 0, bevelSize: o.bevel || 0, bevelSegments: 2, steps: 1, curveSegments: o.cs || 12 });
    if (o.center !== false) geo.center();
    return M(geo, c, x, y, z, o);
  }
  const tx = (k, w, h, f) => T.canvasTex(ID + ':' + k, w, h, f);
  const mcache = {};
  const tmat = (k, tex, extra) => mcache[k] || (mcache[k] = T.mat(0xffffff, Object.assign({ map: tex }, extra || {})));
  const amat = (k, tex) => tmat(k, tex, { transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });
  const bmat = (k, tex) => mcache['b:' + k] || (mcache['b:' + k] = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
  function plane(w, h, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = !!o.shadow;
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  const flat = (w, d, mat, x, y, z, o = {}) => plane(w, d, mat, x, y, z, Object.assign({ rx: -PI / 2 }, o));
  const rnd = (seed) => { let s = seed % 2147483647 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  function textLines(x, arr, cx, y0, lh, font, color, align = 'center') {
    x.fillStyle = color; x.font = font; x.textAlign = align; x.textBaseline = 'middle';
    arr.forEach((s, i) => x.fillText(s, cx, y0 + i * lh));
  }
  // 종이 한 장(얇은 판 + 글자 텍스처). 바닥에 눕힌 상태, 밑면 y=0.
  function leaf(k, w, d, bg, draw, x = 0, y = 0, z = 0, o = {}) {
    const tex = tx(k, o.px || 256, Math.round((o.px || 256) * d / w), (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); draw(c, W, H); });
    const g = grp(B(w, 0.0008, d, o.col || C.paper, 0, 0.0004, 0, { t: 0.0006, edges: false }), flat(w * 0.998, d * 0.998, tmat(k, tex), 0, 0.00085, 0));
    g.position.set(x, y, z); if (o.ry) g.rotation.y = o.ry; if (o.rx) g.rotation.x = o.rx; if (o.rz) g.rotation.z = o.rz;
    return g;
  }
  // 손글씨 흉내(판독 불가 줄)
  function scrawl(c, x0, y0, len, col, seed, amp = 3) {
    const r = rnd(seed); c.strokeStyle = col; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0, y0);
    for (let i = 0; i < len; i += 4) c.lineTo(x0 + i, y0 + (r() - 0.5) * amp * 2 - (i % 12 < 4 ? amp : 0));
    c.stroke();
  }
  // 로렌 십자가(가로대 둘, 위가 짧다)
  function lorraine(c, cx, cy, s, col) {
    c.strokeStyle = col; c.lineWidth = Math.max(1, s * 0.12); c.beginPath();
    c.moveTo(cx, cy - s); c.lineTo(cx, cy + s); c.moveTo(cx - s * 0.35, cy - s * 0.55); c.lineTo(cx + s * 0.35, cy - s * 0.55);
    c.moveTo(cx - s * 0.55, cy - s * 0.05); c.lineTo(cx + s * 0.55, cy - s * 0.05); c.stroke();
  }
  // 봉투(눕힘)
  function envelope(k, w, d, lines, x = 0, y = 0, z = 0, o = {}) {
    const tex = tx('env-' + k, 256, Math.round(256 * d / w), (c, W, H) => {
      c.fillStyle = o.bg || '#e6dcc4'; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(90,70,40,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(W / 2, H * 0.55); c.lineTo(W, 0); c.stroke();
      if (o.stamp) { c.fillStyle = '#7a3a30'; c.fillRect(W - 46, 10, 34, 40); c.fillStyle = '#d8c8a0'; c.fillRect(W - 42, 14, 26, 32); c.fillStyle = '#6a5a40'; c.font = 'bold 9px serif'; c.textAlign = 'center'; c.fillText('10c', W - 29, 34); }
      lines.forEach(([s, f, yy, col]) => { c.fillStyle = col || '#2a2620'; c.font = f; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, W / 2, H * yy); });
    });
    const g = grp(B(w, 0.0016, d, 0xe6dcc4, 0, 0.0008, 0, { t: 0.0008, edges: false }), flat(w * 0.998, d * 0.998, tmat('env-' + k, tex), 0, 0.0017, 0));
    g.position.set(x, y, z); if (o.ry) g.rotation.y = o.ry; return g;
  }
  const hex = (c) => '#' + c.toString(16).padStart(6, '0');

  // ---------- 공용 부품 ----------
  // 수정 마개: 바닥(줄기 끝)이 y=0. 머리는 여러 면으로 깎였고 가운데 목(gorge)까지 금박(I). 원문에 치수 없음 → 머리 지름 3.0cm, 높이 6.2cm(정독 노트 7-1 제안).
  // o.scratch 줄기 밑동 긁힘(견본) / o.seam 금박 끝선의 이음선(주문품) / o.faded 바랜 금 / o.open 머리를 돌려 뺀 상태
  function stopperG(o = {}) {
    const g = grp();
    const gold = o.faded ? GOLDF : GOLD;
    g.add(lathe([[0.0056, 0], [0.006, 0.0015], [0.0072, 0.026]], FROST, 0, 0, 0, { seg: 14, t: 0.0008 }));
    g.add(lathe([[0.0072, 0], [0.0105, 0.0005], [0.0116, 0.003], [0.0105, 0.005], [0.0086, 0.006]], CRYSTAL, 0, 0.026, 0, { seg: 14, t: 0.0008 }));
    const head = grp(
      lathe([[0.0086, 0], [0.0078, 0.002], [0.0086, 0.004]], gold, 0, 0, 0, { seg: 14, t: 0.0006 }),
      lathe([[0.0086, 0.004], [0.0125, 0.006], [0.015, 0.012], [0.015, 0.02], [0.012, 0.026], [0.006, 0.0295], [0, 0.03]], gold, 0, 0, 0, { seg: 8, t: 0.0009 }),
    );
    if (o.scratch) {
      // The old straight prism disappeared into the taper. Embed the two
      // lips of a single nick along the actual frosted surface instead.
      for(const side of [-1,1]){
        const pts=[[.0028,.72],[.0041,.54],[.0046,.57],[.0061,.21],[.0074,.06]].map(([y,a])=>{
          const r=.006+.0012*(y-.0015)/.0245+.00009;
          return new THREE.Vector3(Math.sin(a+side*.026)*r,y,Math.cos(a+side*.026)*r);
        });
        const nick=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,.000145,5,false);
        g.add(M(nick,side===1?0x443a31:0xfff6db,0,0,0,{ink:false,shadow:false}));
      }
    }
    if (o.seam) g.add(tor(0.0087, 0.00035, 0x6a5a30, 0, 0.032, 0, { rx: PI / 2, ink: false, ts: 16 }));
    if (o.open) {
      g.add(tor(0.0074, 0.0006, 0xb8c4c6, 0, 0.0318, 0, { rx: PI / 2, ink: false, ts: 16 }), Y(0.0062, 0.0062, 0.0008, 0x101010, 0, 0.0322, 0, { ink: false }));
      head.rotation.z = PI * 0.55; head.position.set(0.03, 0.015, 0.004);
      head.add(Y(0.0068, 0.0068, 0.0006, 0x0e0e0e, 0, 0.0001, 0, { ink: false }));
      g.add(head);
      if (o.ball !== false) g.add(M(new THREE.IcosahedronGeometry(0.0055, 1), C.pelure, 0.034, 0.0055, 0.022, { t: 0.0006 }));
    } else { head.position.y = 0.032; g.add(head); }
    return g;
  }
  // 메릴랜드 봉지: 노란 종이로 싼 작은 정육면체(XI "ce petit cube") + 국가 띠. 40g 봉지 5.5cm 정육면체로 추정.
  const bandTex = () => tx('mary-band', 64, 256, (c, w, h) => {
    c.fillStyle = '#ece4cc'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#8e2a22'; c.lineWidth = 2; c.strokeRect(3, 3, w - 6, h - 6);
    c.save(); c.translate(w / 2, h / 2); c.rotate(-PI / 2); c.fillStyle = '#8e2a22'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = 'bold 15px serif'; c.fillText('MANUFACTURES DE L’ÉTAT', 0, -14); c.font = 'bold 13px serif'; c.fillText('MARYLAND — 40 GR.', 0, 2);
    c.font = '10px serif'; c.fillText('CONTRIBUTIONS INDIRECTES', 0, 16); c.restore();
    c.strokeStyle = 'rgba(60,40,120,.55)'; c.lineWidth = 2; c.beginPath(); c.arc(w / 2, h * 0.82, 18, 0, 7); c.stroke();
    c.fillStyle = 'rgba(60,40,120,.6)'; c.font = '9px monospace'; c.textAlign = 'center'; c.fillText('1911', w / 2, h * 0.83);
  });
  const packFace = () => tx('mary-face', 176, 158, (c, w, h) => {
    c.fillStyle = '#d9b648'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(120,80,20,.18)'; for (let i = 0; i < 9; i++) c.fillRect(0, i * 15 + 3, w, 1);
    c.fillStyle = '#5a3a12'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 22px serif'; c.fillText('MARYLAND', w / 2, h * 0.42);
    c.font = 'italic 13px serif'; c.fillText('Tabac à fumer', w / 2, h * 0.62);
    c.strokeStyle = '#5a3a12'; c.lineWidth = 2; c.strokeRect(8, 8, w - 16, h - 16);
  });
  function packetG(o = {}) {
    const s = 0.055, g = grp();
    if (!o.torn) {
      g.add(B(s, s * 0.92, s, C.yellowPk, 0, s * 0.46, 0, { t: 0.0012 }));
      if (!o.simple) {
        g.add(plane(s * 0.96, s * 0.88, tmat('mary-face', packFace()), 0, s * 0.46, s / 2 + 0.0004));
        g.add(B(s * 0.98, 0.0012, s * 0.5, C.yellowD, 0, s * 0.92 + 0.0006, -s * 0.24, { ink: false })); // 접힌 윗면 덮개
      }
      // 국가 띠: 윗면을 넘어 앞뒤로 내려감
      const bm = tmat('mary-band', bandTex());
      g.add(B(0.019, 0.0012, s + 0.002, C.band, 0, s * 0.92 + 0.0012, 0, { t: 0.0005, edges: false }));
      if (!o.simple) {
        g.add(flat(0.018, s, bm, 0, s * 0.92 + 0.0019, 0));
        [-1, 1].forEach((k) => g.add(B(0.019, s * 0.6, 0.0012, C.band, 0, s * 0.62, k * (s / 2 + 0.0008), { t: 0.0005, edges: false })));
        g.add(Y(0.0045, 0.0045, 0.001, C.red, 0, s * 0.92 + 0.0024, s * 0.3, { ink: false })); // 봉인
      }
    } else {
      // 띠를 찢고 노란 종이를 편 상태: 담뱃잎 더미가 드러난다
      g.add(B(s, s * 0.7, s, C.yellowPk, 0, s * 0.35, 0, { t: 0.0012 }));
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b]) => g.add(B(a ? s * 0.55 : s, 0.001, b ? s * 0.55 : s, C.yellowPk, a * s * 0.72, s * 0.7 - 0.004, b * s * 0.72, { t: 0.0005, rz: a * 0.5, rx: -b * 0.5 })));
      const r = rnd(41);
      for (let i = 0; i < 7; i++) g.add(S(0.012 + r() * 0.006, i % 2 ? C.tobacco : 0x7a5228, (r() - 0.5) * 0.03, s * 0.7 + 0.004, (r() - 0.5) * 0.03, { s: [1.3, 0.45, 1], ink: false }));
      g.add(B(0.019, 0.0012, 0.03, C.band, -0.02, 0.0006, s * 0.75, { t: 0.0005, ry: 0.5 }), B(0.019, 0.0012, 0.026, C.band, 0.035, 0.0006, s * 0.62, { t: 0.0005, ry: -0.3 }));
      if (o.stopper) { const st = stopperG({ seam: true }); st.rotation.z = 1.1; st.position.set(0.004, s * 0.7 + 0.006, 0.004); g.add(st); }
    }
    return g;
  }
  // 해포석 파이프(호박 물부리). 대통이 +y, 물부리가 −x.
  function pipeG() {
    const g = grp();
    g.add(lathe([[0.012, 0], [0.016, 0.006], [0.0165, 0.03], [0.0155, 0.042], [0.011, 0.042], [0.011, 0.012]], C.meer, 0, 0, 0, { seg: 16, t: 0.0012 }));
    g.add(Y(0.0108, 0.0108, 0.001, 0x2a1c10, 0, 0.0405, 0, { ink: false }));
    g.add(Y(0.006, 0.007, 0.05, C.meer, -0.035, 0.012, 0, { rz: PI / 2 + 0.1, t: 0.001 }));
    g.add(B(0.006, 0.006, 0.008, C.ormolu, -0.061, 0.0095, 0, { t: 0.0008 }));
    g.add(Y(0.0035, 0.0055, 0.065, C.amber, -0.096, 0.007, 0, { rz: PI / 2 + 0.06, mat: T.mat(C.amber, { transparent: true, opacity: 0.85 }), t: 0.0008 }));
    return g;
  }
  // 앙리 2세·루이 16세풍 돌림 다리
  const turnedLeg = (h, r, c, x, y, z) => lathe([[r * 0.7, 0], [r, h * 0.06], [r * 0.6, h * 0.14], [r * 1.25, h * 0.38], [r * 0.7, h * 0.62], [r * 0.95, h * 0.78], [r * 0.75, h * 0.9], [r * 0.9, h]], c, x, y, z, { seg: 12, t: 0.004 });
  const fluteLeg = (h, r, c, x, y, z) => lathe([[r * 0.45, 0], [r * 0.55, h * 0.05], [r * 0.75, h * 0.55], [r * 0.9, h * 0.82], [r * 1.15, h * 0.86], [r, h * 0.9], [r, h]], c, x, y, z, { seg: 12, t: 0.004 });
  // 천 주름(커튼): 폭 w, 높이 h, 주름 n개
  function drape(w, h, col, n, x, y, z, o = {}) {
    const g = grp(); const pw = w / n;
    for (let i = 0; i < n; i++) g.add(B(pw * 1.04, h, 0.03, i % 2 ? col : (o.col2 || col), -w / 2 + pw * (i + 0.5), 0, (i % 2) * 0.025, { t: 0.004, edges: false }));
    g.position.set(x, y, z); return g;
  }
  // 깔개(텍스처 평면 + 얇은 판)
  function rug(k, w, d, base, draw) {
    const tex = tx('rug-' + k, 256, Math.max(64, Math.round(256 * d / w)), (c, W, H) => { c.fillStyle = hex(base); c.fillRect(0, 0, W, H); draw(c, W, H); });
    return grp(B(w, 0.008, d, base, 0, 0.004, 0, { t: 0.002, edges: false }), flat(w * 0.998, d * 0.998, tmat('rug-' + k, tex), 0, 0.0085, 0));
  }
  function borderRug(c, W, H, field, border, accent) {
    c.fillStyle = border; c.fillRect(0, 0, W, H); c.fillStyle = accent; c.fillRect(8, 8, W - 16, H - 16);
    c.fillStyle = border; c.fillRect(14, 14, W - 28, H - 28); c.fillStyle = field; c.fillRect(22, 22, W - 44, H - 44);
  }

  // =====================================================================
  // 방 0. 앙기앵 빌라 마리테레즈 — 현관홀·식당·배선실 (I)
  // =====================================================================
  // Joinery above the old waist-high boiserie. Clear panes over solid
  // partitions keep the sight lines into the other half of the villa.
  R('enghien-verriere', {
    name:'빌라의 유리 상부 칸막이',room:'앙기앵 빌라와 서재',kind:'wall',size:[4.6,3.2,.16],
    desc:'식당과 서재의 채광을 위한 유리창과 출입구 위의 고정창.',
    build(o={}){
      const root=grp(), height=3.2, low=1.1, lintel=2.22;
      const width=o.width, start=-width/2;
      const [a,b]=o.gap.map(v=>v+start);
      function rail(w,h,x,y,d,c){
        root.add(B(w,h,d,c,x,y,0,{ink:false}));
      }
      const walnut=0x493221, honey=0x826143, shadow=0x352419;
      rail(width,.17,0,height-.085,.155,walnut);
      rail(width,.035,0,height-.182,.171,honey);
      rail(width,.095,0,lintel,.124,walnut);
      rail(width,.017,0,lintel-.042,.137,honey);
      function bay(left,right,base){
        const w=right-left,h=(base===low?lintel-.046:height-.2)-base;
        if(w<=.06)return;
        const x=(left+right)*.5,y=base+h*.5;
        const panes=Math.max(1,Math.round(w/.59));
        const tex=T.canvasTex('enghien-lead-'+panes+'-'+(base===low?0:1),panes*112,224,(c,W,H)=>{
          c.fillStyle='rgba(120,145,139,.12)';c.fillRect(0,0,W,H);
          for(let i=0;i<panes;i++){
            const at=i*112;
            c.fillStyle='rgba(203,165,97,.42)';c.fillRect(at,0,112,25);
            c.lineWidth=2;c.strokeStyle='#49382b';
            c.strokeRect(at+9,8,94,H-16);
            c.beginPath();c.moveTo(at,25);c.lineTo(at+112,25);c.stroke();
            c.beginPath();c.moveTo(at+38,25);c.lineTo(at+56,6);c.lineTo(at+74,25);c.lineTo(at+56,44);c.closePath();
            c.fillStyle='rgba(66,106,95,.86)';c.fill();c.stroke();
            c.fillStyle='rgba(255,237,200,.13)';c.fillRect(at+12,10,2,H-22);
          }
        });
        const pane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
        pane.userData.imprint=true;pane.position.set(x,y,0);root.add(pane);
        for(let i=1;i<panes;i++)rail(.025,h,left+w*i/panes,y,.046,walnut);
        if(base===low){
          rail(w,.055,x,low+.027,.144,shadow);
          rail(w,.021,x,low+.049,.155,honey);
        }
      }
      bay(start,a,low);bay(b,-start,low);bay(start,-start,lintel+.046);
      for(const [x,sg] of [[a,-1],[b,1]]){
        rail(.086,height-.19,x+sg*.043,(height-.19)*.5,.156,walnut);
        rail(.019,height-.19,x+sg*.071,(height-.19)*.5,.174,honey);
        rail(.11,.21,x+sg*.055,.105,.17,shadow);
      }
      root.traverse(m=>{m.userData.noPick=true});
      return root;
    }
  });

  R('gas-bracket', {
    name: '가스등 벽 브래킷', room: '앙기앵 빌라 현관홀 / 앙기앵 서재', kind: 'wall', size: [0.13, 0.33, 0.33],
    desc: '원작 I: 현관홀에 켜진 가스등(bec de gaz) — 밖에서 보면 "움직이지 않는 불빛". 고증 추정: 1900년대 놋쇠 벽 브래킷, 꼭지 밸브, 오어 맨틀(bec Auer)을 덮은 젖빛 튤립 유리. 장미판 중심 높이 1.9m. 상태: o.lit(기본 켜짐) 이면 맨틀이 초록기 도는 흰빛으로 빛난다. o.lit=false 면 꺼짐.',
    build: (o = {}) => {
      const g = grp(); const lit = o.lit !== false;
      g.add(Y(0.05, 0.055, 0.016, C.brass, 0, 1.9, 0.008, { rx: PI / 2, t: 0.003 }));
      g.add(Y(0.012, 0.012, 0.24, C.brass, 0, 1.9, 0.13, { rx: PI / 2, t: 0.003 }));
      g.add(S(0.018, C.brass, 0, 1.9, 0.255), B(0.04, 0.008, 0.008, C.brassD, 0.02, 1.9, 0.17, { t: 0.002 })); // 꺾임과 꼭지
      g.add(Y(0.011, 0.011, 0.07, C.brass, 0, 1.94, 0.26, { t: 0.003 }));
      g.add(tor(0.035, 0.004, C.brass, 0, 1.98, 0.26, { rx: PI / 2 }));
      [0, 1, 2].forEach((i) => g.add(B(0.004, 0.03, 0.004, C.brass, Math.cos(i * 2.1) * 0.033, 1.995, 0.26 + Math.sin(i * 2.1) * 0.033, { ink: false })));
      g.add(lathe([[0.032, 0], [0.05, 0.03], [0.064, 0.09], [0.06, 0.15], [0.055, 0.16]], T.mat(lit ? 0xf4f0dc : 0xe0dcd0, { transparent: true, opacity: 0.6 }), 0, 1.99, 0.26, { seg: 18, t: 0.002 }));
      g.add(lit ? T.glow(0xf2f4d8, 0.022, 0.05, 0.022, 0, 2.04, 0.26) : B(0.02, 0.045, 0.02, 0xcfcac0, 0, 2.04, 0.26, { ink: false }));
      return g;
    },
  });

  R('enghien-stair', {
    name: '커튼 뒤의 계단', room: '앙기앵 빌라 현관홀', kind: 'floor', size: [1.15, 4.1, 4.15],
    desc: '원작 I: "l’escalier à droite, derrière un rideau" — 현관홀 오른쪽, 커튼 뒤 계단. 고증 추정: 참나무 곧은 계단 16단(챌판 0.2, 디딤판 0.24, 폭 1.0m), 바깥쪽 돌림 난간동자와 손잡이, 발치 앞 놋쇠 봉에 짙은 녹색 태피스트리 커튼(portière). 앞면(+z)이 아랫단, −z로 올라 2층(3.2m)에 닿는다. 상태: o.open 이면 커튼이 한쪽으로 걷힌다.',
    build: (o = {}) => {
      const g = grp(); const n = 16, rise = 0.2, run = 0.24, L = n * run, W = 1.0, z0 = L / 2 - 0.15;
      for (let i = 0; i < n; i++) {
        const top = (i + 1) * rise, zc = z0 - run / 2 - i * run;
        g.add(B(W, rise, run, C.oak, 0.05, top - rise / 2, zc, { t: 0.004 }));
        g.add(B(W + 0.02, 0.025, run + 0.02, C.oakL, 0.05, top - 0.012, zc + 0.01, { t: 0.003 }));
      }
      const ang = Math.atan2(n * rise, L), len = Math.hypot(n * rise, L), sx = -W / 2 + 0.03;
      g.add(B(0.05, 0.28, len, C.oakD, sx - 0.02, n * rise / 2 + 0.12, z0 - L / 2, { rx: ang, t: 0.004 }));
      for (let i = 0; i < n; i += 1) {
        const top = (i + 1) * rise, zc = z0 - run / 2 - i * run;
        g.add(lathe([[0.016, 0], [0.024, 0.05], [0.014, 0.15], [0.026, 0.45], [0.016, 0.8], [0.02, 0.86]], C.oak, sx, top, zc, { seg: 8 }));
      }
      g.add(B(0.065, 0.06, len + 0.15, C.oakD, sx, n * rise / 2 + 0.9, z0 - L / 2 + 0.03, { rx: ang, t: 0.004 }));
      g.add(B(0.12, 1.1, 0.12, C.oakD, sx, 0.55 + rise, z0 - run / 2, { t: 0.005 }), S(0.06, C.oakL, sx, 1.22 + rise, z0 - run / 2));
      // 커튼
      const cz = z0 + 0.18;
      g.add(Y(0.014, 0.014, 1.14, C.brass, 0.0, 2.45, cz, { rz: PI / 2, t: 0.003 }), S(0.025, C.brass, -0.57, 2.45, cz), S(0.025, C.brass, 0.57, 2.45, cz));
      if (o.open) g.add(drape(0.3, 2.35, C.tapestry, 4, 0.4, 1.25, cz + 0.02, { col2: 0x343e2c }), B(0.32, 0.04, 0.06, C.ormolu, 0.4, 1.1, cz + 0.05, { t: 0.002 }));
      else g.add(drape(1.1, 2.35, C.tapestry, 9, 0.0, 1.25, cz + 0.02, { col2: 0x343e2c }));
      return g;
    },
  });

  // 석유 램프(식탁·서재 공용 부품): 밑면 y=0
  function oilLamp(lit) {
    const g = grp();
    g.add(lathe([[0.07, 0], [0.075, 0.015], [0.04, 0.03], [0.02, 0.1], [0.03, 0.2], [0.02, 0.24]], C.brass, 0, 0, 0, { seg: 16, t: 0.003 }));
    g.add(lathe([[0.02, 0], [0.06, 0.02], [0.065, 0.07], [0.04, 0.1], [0.02, 0.11]], T.mat(0xd8e0dc, { transparent: true, opacity: 0.55 }), 0, 0.24, 0, { seg: 16, t: 0.002 }));
    g.add(Y(0.025, 0.03, 0.03, C.brass, 0, 0.365, 0));
    g.add(lathe([[0.06, 0], [0.1, 0.02], [0.12, 0.06], [0.11, 0.12], [0.05, 0.16]], T.mat(lit ? 0xfff2d0 : C.opal, { transparent: true, opacity: 0.88 }), 0, 0.37, 0, { seg: 20, t: 0.003 }));
    g.add(Y(0.016, 0.02, 0.2, GLASS, 0, 0.5, 0, { ink: false }));
    if (lit) g.add(T.glow(0xffd890, 0.02, 0.04, 0.02, 0, 0.41, 0));
    return g;
  }

  R('enghien-dining-table', {
    name: '앙리 2세풍 식탁(먹다 남은 저녁)', room: '앙기앵 빌라 식당', kind: 'floor', size: [1.6, 1.38, 1.0],
    desc: '원작 I: 식당 램프 옆에 먹다 남은 접시와 병 — 마음을 바꿔 돌아온 시종 레오나르가 저녁을 먹은 흔적. 고증 추정: 1900년대 부르주아 식당의 앙리 2세풍 참나무 식탁(1.6×1.0m, 높이 0.76), 조각 프리즈와 돌림 다리, H자 가로대. 흰 식탁보 반쪽, 접시·빵·포도주병·잔, 석유 램프. 상태: o.lit(기본 켜짐) 램프 불, o.bare 면 식탁만.',
    build: (o = {}) => {
      const g = grp(); const W = 1.6, D = 1.0, H = 0.76;
      g.add(B(W, 0.045, D, C.oak, 0, H - 0.022, 0, { t: 0.005 }), B(W - 0.12, 0.1, D - 0.12, C.oakD, 0, H - 0.095, 0, { t: 0.004 }));
      for (let i = 0; i < 6; i++) g.add(B(0.16, 0.05, 0.01, C.oakL, -0.55 + i * 0.22, H - 0.095, D / 2 - 0.055, { ink: false }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(turnedLeg(H - 0.15, 0.045, C.oak, a * (W / 2 - 0.12), 0, b * (D / 2 - 0.12))));
      [-1, 1].forEach((a) => g.add(B(0.05, 0.05, D - 0.24, C.oakD, a * (W / 2 - 0.12), 0.12, 0, { t: 0.003 })));
      g.add(B(W - 0.24, 0.05, 0.05, C.oakD, 0, 0.12, 0, { t: 0.003 }));
      if (!o.bare) {
        g.add(B(0.9, 0.004, D + 0.06, C.linen, -0.3, H + 0.002, 0, { t: 0.002 }), B(0.9, 0.18, 0.004, C.linen, -0.3, H - 0.09, D / 2 + 0.03, { t: 0.002 }));
        [[-0.45, 0.22], [-0.15, -0.25]].forEach(([x, z]) => { g.add(Y(0.12, 0.09, 0.02, C.porcelain, x, H + 0.014, z, { t: 0.002 })); g.add(tor(0.105, 0.003, C.gilt, x, H + 0.024, z, { rx: PI / 2, ink: false })); });
        g.add(B(0.07, 0.02, 0.05, 0x8a5a2a, -0.45, H + 0.035, 0.2, { t: 0.002 }), B(0.05, 0.004, 0.012, C.nickel, -0.36, H + 0.026, 0.28, { ink: false, ry: 0.6 }));
        g.add(lathe([[0.038, 0], [0.038, 0.2], [0.014, 0.25], [0.012, 0.31]], C.bottle, 0.05, H + 0.004, -0.05, { seg: 14, t: 0.003 }));
        g.add(lathe([[0.026, 0], [0.026, 0.004], [0.004, 0.012], [0.004, 0.08], [0.032, 0.1], [0.036, 0.16]], GLASS, -0.2, H + 0.004, 0.18, { seg: 14, ink: false }));
        g.add(Y(0.025, 0.025, 0.01, C.wine, -0.2, H + 0.11, 0.18, { ink: false }));
        g.add(B(0.18, 0.06, 0.08, 0xd8b878, 0.25, H + 0.03, 0.2, { t: 0.002, rz: 0.1 })); // 빵 덩이
        const l = oilLamp(o.lit !== false); l.position.set(0.45, H, -0.12); g.add(l);
      }
      return g;
    },
  });

  R('henri2-chair', {
    name: '앙리 2세풍 식탁 의자', room: '앙기앵 빌라 식당 / 프랭클린 호텔', kind: 'floor', size: [0.46, 1.0, 0.49],
    desc: '고증 추정: 1890~1910년대 프랑스 부르주아 식당의 앙리 2세풍 참나무 의자 — 돌림 앞다리, 조각 등판 머리, 갈색 가죽 시트와 놋쇠 징. 앙기앵 식당과 프랭클린 호텔 객실에 쓴다. 상태: o.fallen 이면 뒤로 넘어져 있다(배선실의 격투 흔적).',
    build: (o = {}) => {
      const g = grp(); const sh = 0.47;
      [-1, 1].forEach((a) => { g.add(turnedLeg(sh - 0.04, 0.022, C.oak, a * 0.19, 0, 0.18)); g.add(B(0.035, sh + 0.52, 0.04, C.oak, a * 0.19, (sh + 0.52) / 2, -0.21, { t: 0.003, rx: -0.06 })); });
      g.add(B(0.44, 0.06, 0.44, C.oakD, 0, sh - 0.03, -0.01, { t: 0.004 }), B(0.43, 0.04, 0.42, C.leather, 0, sh + 0.015, 0, { t: 0.003 }));
      for (let i = 0; i < 9; i++) g.add(S(0.006, C.brass, -0.2 + i * 0.05, sh, 0.21, { ink: false }));
      g.add(B(0.4, 0.12, 0.03, C.oakL, 0, sh + 0.46, -0.24, { t: 0.003, rx: -0.06 }), B(0.36, 0.2, 0.02, C.leather, 0, sh + 0.27, -0.225, { t: 0.003, rx: -0.06 }));
      g.add(B(0.38, 0.03, 0.03, C.oakD, 0, 0.14, 0, { t: 0.002 }));
      if (o.fallen) { g.rotation.x = -PI / 2 + 0.1; g.position.set(0, 0.24, -0.45); return grp(g); }
      return g;
    },
  });

  R('office-placard', {
    name: '큰 자물쇠가 달린 배선실 벽장', room: '앙기앵 빌라 배선실', kind: 'wall', size: [1.24, 2.34, 0.5],
    desc: '원작 I·V: 배선실의 "placard à grosse serrure" — 견본 마개를 둔 곳, 열쇠는 시종 레오나르가 몸에 지녔다. 질베르는 "오래된 성물함"을 핑계로 다시 들어왔다. 고증 추정: 벽에 붙박은 참나무 두 짝 문 벽장(1.1×2.2m, 깊이 0.45), 오른쪽 문짝에 무쇠 상자 자물쇠(serrure en applique) 18×12cm. 안에는 선반 4단, 오래된 병과 작은 상자들, 가운데 선반에 마개를 올려 둔 녹색 벨벳 받침과 성물함이 빠진 먼지 자국. 상태: o.open 이면 두 짝이 열린다. o.empty 면 마개 받침이 비어 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.1, H = 2.2, D = 0.45;
      g.add(B(W + 0.14, 0.12, D + 0.05, C.oakD, 0, H + 0.08, (D + 0.05) / 2, { t: 0.005 }), B(W + 0.08, 0.08, D, C.oakD, 0, 0.04, D / 2, { t: 0.004 }));
      [-1, 1].forEach((a) => g.add(B(0.06, H, D, C.oak, a * (W / 2 + 0.03), H / 2 + 0.02, D / 2, { t: 0.004 })));
      g.add(B(W, H, 0.02, 0xd8d0bc, 0, H / 2 + 0.02, 0.01, { ink: false }));
      for (let i = 0; i < 4; i++) g.add(B(W, 0.025, D - 0.04, C.pine, 0, 0.42 + i * 0.45, D / 2 - 0.01, { t: 0.003 }));
      // 선반 위 물건
      [[-0.4, 0.43, 0x3a4a2a], [-0.3, 0.43, 0x6a4a2a], [0.35, 0.88, 0x2a3a2a], [0.42, 0.88, 0x5a3a2a]].forEach(([x, y, c]) => g.add(lathe([[0.03, 0], [0.03, 0.16], [0.012, 0.2], [0.01, 0.25]], c, x, y + 0.012, 0.2, { seg: 10, t: 0.002 })));
      g.add(B(0.22, 0.12, 0.16, C.walnut, -0.3, 1.39, 0.22, { t: 0.003 }), B(0.16, 0.08, 0.12, C.leatherR, 0.38, 1.37, 0.24, { t: 0.003 }));
      g.add(B(0.14, 0.012, 0.1, C.green, 0.0, 1.343, 0.28, { t: 0.002 })); // 마개 받침
      g.add(B(0.18, 0.002, 0.14, 0x9a8e74, -0.02, 1.339, 0.12, { ink: false })); // 성물함이 빠진 먼지 자국
      // The room supplies its own pickable stopper on the velvet pad.
      if (!o.empty && o.open && !o.separate) { const st = stopperG({ scratch: true, faded: true }); st.position.set(0, 1.349, 0.28); g.add(st); }
      // 문짝
      const leafW = W / 2;
      [-1, 1].forEach((a) => {
        const lf = grp(B(leafW, H - 0.02, 0.04, C.oak, -a * leafW / 2, 0, 0, { t: 0.004 }));
        [0.5, -0.4].forEach((yy) => lf.add(B(leafW - 0.14, 0.7, 0.012, C.oakL, -a * leafW / 2, yy, 0.024, { t: 0.002 })));
        if (a > 0) { lf.add(B(0.18, 0.12, 0.03, C.iron, -leafW + 0.11, 0.02, 0.035, { t: 0.003 })); lf.add(B(0.012, 0.03, 0.004, 0x050505, -leafW + 0.11, 0.01, 0.052, { ink: false })); }
        else lf.add(B(0.02, 0.1, 0.02, C.iron, leafW - 0.05, 0.02, 0.03, { t: 0.002 }));
        const hinge = grp(lf); hinge.position.set(a * W / 2, H / 2 + 0.02, D + 0.02);
        if (o.open) hinge.rotation.y = a * 1.75;
        g.add(hinge);
      });
      return g;
    },
  });

  R('placard-key', {
    name: '벽장 열쇠', room: '앙기앵 빌라 배선실', kind: 'hand', size: [0.14, 0.012, 0.045],
    desc: '원작 I·V: 레오나르가 몸에 지닌 배선실 벽장 열쇠 — 보슈레는 이 열쇠를 뺏으려다 레오나르를 찔렀다(장면은 만들지 않는다). 고증 추정: 19세기 무쇠 상자 자물쇠용 큰 열쇠(14cm), 고리형 손잡이, 속 빈 대롱, 홈 셋 파인 날.',
    build: () => {
      const g = grp();
      g.add(tor(0.017, 0.0045, C.iron, -0.05, 0.006, 0, { rx: PI / 2 }));
      g.add(Y(0.004, 0.004, 0.09, C.iron, 0.01, 0.006, 0, { rz: PI / 2, t: 0.0015 }), Y(0.0055, 0.0055, 0.012, C.iron, -0.03, 0.006, 0, { rz: PI / 2, t: 0.0015 }));
      g.add(B(0.022, 0.006, 0.02, C.iron, 0.052, 0.006, 0.011, { t: 0.0015 }));
      [0.046, 0.054, 0.06].forEach((x, i) => g.add(B(0.003, 0.0062, 0.006 + i * 0.002, 0x0a0a0a, x, 0.006, 0.019, { ink: false })));
      return g;
    },
  });

  R('wall-telephone', {
    name: '배선실 벽걸이 전화', room: '앙기앵 빌라 배선실', kind: 'wall', size: [0.34, 0.62, 0.29],
    desc: '원작 I: 벽에 고정된 전화기(poste), 보통 높이, 줄에 매달린 금속 수화기(cornet récepteur). 묶인 레오나르가 수화기를 떨어뜨려 앙기앵 전화국에 구조를 외쳤고, 열린 회선으로 교환국 목소리가 새어 나왔다. 고증 추정: 1900~1910년대 프랑스 보급형 벽 전화 — 호두나무 뒤판과 마그네토 상자, 오른쪽 손잡이, 위의 니켈 종 둘, 앞으로 뻗은 송화기 나팔, 왼쪽 갈고리의 아데르식 원통 수화기. 송화기 중심 높이 1.5m. 상태: o.offhook 이면 수화기가 갈고리에서 빠져 줄 끝에 바닥까지 늘어져 있다(소리 퍼즐).',
    build: (o = {}) => {
      const g = grp(); const yc = 1.45;
      g.add(B(0.26, 0.62, 0.02, C.walnut, 0, yc, 0.01, { t: 0.003 }));
      g.add(B(0.2, 0.24, 0.12, C.walnut, 0, yc + 0.12, 0.08, { t: 0.004 }), B(0.17, 0.2, 0.006, C.walnutL, 0, yc + 0.12, 0.143, { t: 0.002 }));
      [-1, 1].forEach((a) => g.add(lathe([[0.04, 0], [0.038, 0.02], [0.02, 0.035], [0, 0.04]], C.nickel, a * 0.055, yc + 0.24, 0.09, { seg: 16, t: 0.002 })));
      g.add(Y(0.008, 0.008, 0.05, C.nickel, 0.13, yc + 0.14, 0.08, { rz: PI / 2, t: 0.002 }), B(0.012, 0.06, 0.012, C.black, 0.155, yc + 0.115, 0.08, { t: 0.002 }));
      g.add(Y(0.006, 0.006, 0.12, C.nickel, 0, yc + 0.03, 0.16, { rx: PI / 2 - 0.3, t: 0.002 }));
      g.add(lathe([[0.012, 0], [0.02, 0.02], [0.035, 0.05], [0.038, 0.055]], C.black, 0, yc + 0.06, 0.23, { seg: 16, rx: PI / 2 - 0.3, t: 0.002 }));
      g.add(B(0.16, 0.14, 0.05, C.walnut, 0, yc - 0.22, 0.035, { t: 0.003 })); // 아래 단자함
      g.add(B(0.03, 0.012, 0.05, C.nickel, -0.13, yc + 0.1, 0.05, { t: 0.002 })); // 갈고리
      const rc = (x, y, z, rx) => grp(lathe([[0.016, 0], [0.018, 0.08], [0.03, 0.11], [0.032, 0.12]], C.black, 0, 0, 0, { seg: 14, t: 0.002 }), B(0.012, 0.01, 0.01, C.nickel, 0, 0.005, 0, { ink: false }));
      if (!o.offhook) {
        const r = rc(); r.position.set(-0.15, yc + 0.0, 0.06); g.add(r);
        g.add(Y(0.003, 0.003, 0.2, 0x2a2420, -0.15, yc - 0.12, 0.06, { ink: false }));
      } else {
        // 줄이 바닥까지
        g.add(Y(0.003, 0.003, yc - 0.15, 0x2a2420, -0.13, (yc - 0.1) / 2 + 0.05, 0.09, { ink: false, rx: 0.08 }));
        const r = rc(); r.rotation.z = PI / 2; r.position.set(-0.06, 0.03, 0.18); g.add(r);
      }
      return g;
    },
  });

  R('sample-stopper', {
    name: '견본 수정 마개(가짜 1)', room: '앙기앵 빌라 배선실 / 도브레크 침실', kind: 'hand', size: [0.03, 0.062, 0.03],
    desc: '원작 I·IV·V: "un petit bouchon en cristal, comme on en met aux flacons destinés aux liqueurs" — 여러 면으로 깎인 머리가 "dorée jusqu’à la gorge centrale", 금빛은 바랬고("l’or éteint de ses facettes"), 통짜 크리스털이라 속에 아무것도 없다. 판별 표지 "une éraflure à la base de la tige". 존 하워드에게 보낸 원형 견본. 치수 원문 없음 → 머리 지름 3cm·높이 6.2cm. 상태: o.scratch(기본 켜짐) 줄기 밑동의 작은 긁힘.',
    build: (o = {}) => {
      const g=stopperG({scratch:o.scratch!==false,faded:true});
      // Only the recentered inspection copy needs to face the hand camera.
      g.addEventListener('added', function faceEtching() {
        g.removeEventListener('added', faceEtching);
        if (g.userData.spaceEntry || !g.userData.propDef) return;
        g.rotation.set(-0.61, 0.12, 0, 'YXZ');
        g.position.applyEuler(g.rotation);
      });
      return g;
    },
  });

  R('perron-keys', {
    name: '현관 층계 문 열쇠 둘', room: '앙기앵 빌라 현관홀', kind: 'hand', size: [0.13, 0.012, 0.08],
    desc: '원작 I: 현관문은 자물쇠(serrure)와 안전 빗장(verrou de sûreté) 두 열쇠 — 질베르가 가진 "Celles du perron". 고증 추정: 강철 고리에 꿴 큰 문 열쇠(11cm)와 납작한 안전 자물쇠 열쇠(6cm), 종이 꼬리표.',
    build: () => {
      const g = grp();
      g.add(tor(0.016, 0.0018, C.steel, 0, 0.004, 0, { rx: PI / 2 }));
      const big = grp(tor(0.013, 0.0035, C.iron, 0, 0, 0, { rx: PI / 2 }), Y(0.0035, 0.0035, 0.075, C.iron, 0.048, 0, 0, { rz: PI / 2, t: 0.0012 }), B(0.016, 0.005, 0.016, C.iron, 0.08, 0, 0.008, { t: 0.0012 }));
      big.position.set(0.026, 0.005, 0.012); big.rotation.y = -0.3; g.add(big);
      const sm = grp(B(0.02, 0.003, 0.018, C.brass, 0, 0, 0, { t: 0.001 }), B(0.04, 0.0025, 0.007, C.brass, 0.029, 0, 0, { t: 0.001 }));
      [0.02, 0.028, 0.036].forEach((x) => sm.add(B(0.003, 0.0026, 0.003, 0x3a2a10, x, 0, -0.0035, { ink: false })));
      sm.position.set(-0.005, 0.009, -0.024); sm.rotation.y = 0.9; g.add(sm);
      g.add(B(0.03, 0.0008, 0.018, C.paperY, -0.03, 0.002, 0.026, { t: 0.0005, ry: 0.4 }));
      return g;
    },
  });

  R('casement-window', {
    name: '유리 여닫이창과 덧창(croisée et persiennes)', room: '앙기앵 빌라 배선실·식당 / 앙기앵 서재·응접실', kind: 'wall', size: [1.2, 1.96, 0.14],
    desc: '원작 I: 응접실 옆으로 난 창 — 유리 여닫이창(croisée)과 덧창(persiennes). 뤼팽이 열고 "Par ici !"를 외친 창. 배선실 창은 열리지 않는다. 고증 추정: 안여닫이 두 짝(창 폭 1.0, 창턱 0.9, 위 2.7m), 짝마다 유리 3칸, 에스파뇰레트 막대, 바깥 접이식 나무 덧창(회녹색 칠). 상태: o.open 이면 두 짝이 안으로 열린다, o.shutters(기본 켜짐)=false 면 덧창이 열려 안개 낀 밤 호수가 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.0, y0 = 0.9, H = 1.8, cy = y0 + H / 2;
      g.add(B(W + 0.2, 0.08, 0.08, C.white, 0, y0 + H + 0.04, 0.04, { t: 0.003 }), B(0.1, H, 0.08, C.white, -W / 2 - 0.05, cy, 0.04, { t: 0.003 }), B(0.1, H, 0.08, C.white, W / 2 + 0.05, cy, 0.04, { t: 0.003 }));
      g.add(B(W + 0.24, 0.04, 0.14, C.white, 0, y0 - 0.02, 0.07, { t: 0.003 }));
      if (o.shutters !== false) {
        const lv = tx('persienne', 64, 256, (c, w, h) => { c.fillStyle = '#6e7a64'; c.fillRect(0, 0, w, h); for (let i = 0; i < h; i += 10) { c.fillStyle = '#56604c'; c.fillRect(0, i, w, 4); c.fillStyle = '#8a967e'; c.fillRect(0, i + 4, w, 1); } c.fillStyle = '#4a5440'; c.fillRect(0, 0, 4, h); c.fillRect(w - 4, 0, 4, h); });
        g.add(plane(W, H, tmat('persienne', lv), 0, cy, 0.006));
      } else {
        const fog = tx('fog-night', 128, 160, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a3038'); gr.addColorStop(1, '#4a5660'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,220,150,.6)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(10 + i * 22, h * 0.55, 3, 0, 7); c.fill(); } c.fillStyle = 'rgba(200,200,200,.25)'; c.fillRect(0, h * 0.4, w, h * 0.3); });
        g.add(plane(W, H, tmat('fog-night', fog), 0, cy, 0.006));
      }
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, H, 0.012, GLASS, -a * W / 4, 0, 0, { ink: false }));
        [[0.04, H, -a * 0.02], [0.04, H, -a * (W / 2 - 0.02)]].forEach(([w, h, x]) => lf.add(B(w, h, 0.04, C.white, x, 0, 0, { t: 0.002 })));
        [-H / 2 + 0.02, -H / 6, H / 6, H / 2 - 0.02].forEach((yy) => lf.add(B(W / 2, 0.035, 0.035, C.white, -a * W / 4, yy, 0, { t: 0.002 })));
        if (a < 0) { lf.add(Y(0.007, 0.007, H - 0.05, C.brass, W / 2 - 0.02, 0, 0.03, { t: 0.0015 })); lf.add(B(0.02, 0.1, 0.02, C.brass, W / 2 - 0.035, 0.05, 0.045, { t: 0.0015 })); }
        const h = grp(lf); h.position.set(a * W / 2, cy, 0.05);
        if (o.open) h.rotation.y = a * 1.25;
        g.add(h);
      });
      return g;
    },
  });

  R('rowboat', {
    name: '노 젓는 보트', room: '앙기앵 호숫가 / 모르트피에르 리지에 강', kind: 'floor', size: [1.2, 0.55, 4.2],
    desc: '원작 I: 방파제(môle)에 매인 보트 두 척 — 뤼팽은 장물 더미 위에 웃옷과 중산모를 얹어 사람처럼 꾸민 빈 보트를 남겼고, 웃옷 주머니의 명함이 질베르·보슈레에게 치명타가 됐다. 원작 VII: 리지에 강 한가운데서 뱃머리를 사다리 가로대 사이에 끼우고 고물을 강둑에 박아 사다리를 고정. 고증 추정: 길이 4.2m·폭 1.2m 클링커식 소나무 놀잇배, 가로 좌석 셋, 놋쇠 노받이, 노 한 쌍. 뱃머리가 +z. 상태: o.decoy 이면 장물 더미(상자·액자·탁상시계) 위에 웃옷과 중산모를 얹은 가짜 사람.',
    build: (o = {}) => {
      const g = grp(); const L = 4.2, Bm = 1.2;
      const outline = (s) => { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12, z = -L / 2 + t * L; const w = (t < 0.6 ? 1 - Math.pow((0.6 - t) / 0.6, 3) * 0.18 : Math.cos((t - 0.6) / 0.4 * PI / 2)) * Bm / 2 * s; pts.push([w, z]); } return pts; };
      const out = outline(1), inn = outline(0.9);
      const sh = new THREE.Shape(); out.forEach(([w, z], i) => (i ? sh.lineTo(w, z) : sh.moveTo(w, z))); for (let i = out.length - 1; i >= 0; i--) sh.lineTo(-out[i][0], out[i][1]);
      const hole = new THREE.Path(); inn.forEach(([w, z], i) => (i ? hole.lineTo(w, z * 0.96) : hole.moveTo(w, z * 0.96))); for (let i = inn.length - 1; i >= 0; i--) hole.lineTo(-inn[i][0], inn[i][1] * 0.96);
      sh.holes.push(hole);
      const hull = ext(sh, 0.42, C.pine, 0, 0.13 + 0.21, 0, { rx: PI / 2, center: false, t: 0.006 });
      hull.position.set(0, 0.55, 0); g.add(hull);
      const flo = new THREE.Shape(); inn.forEach(([w, z], i) => (i ? flo.lineTo(w, z * 0.95) : flo.moveTo(w, z * 0.95))); for (let i = inn.length - 1; i >= 0; i--) flo.lineTo(-inn[i][0], inn[i][1] * 0.95);
      const fl = ext(flo, 0.03, C.pineD, 0, 0, 0, { rx: PI / 2, center: false, t: 0.004 }); fl.position.set(0, 0.16, 0); g.add(fl);
      g.add(B(0.08, 0.13, L * 0.92, C.oakD, 0, 0.065, 0.02, { t: 0.004 }));
      for (let i = 0; i < 4; i++) g.add(B(0.004, 0.006, L * 0.85, C.pineD, 0, 0.25 + i * 0.07, 0, { ink: false, s: [Bm * 250, 1, 1] }));
      [[-1.2, 0.95], [0.0, 1.08], [1.0, 0.9]].forEach(([z, w]) => g.add(B(w, 0.04, 0.22, C.pine, 0, 0.4, z, { t: 0.003 })));
      [-1, 1].forEach((a) => {
        g.add(B(0.03, 0.05, 0.04, C.brass, a * 0.57, 0.57, 0.1, { t: 0.002 }));
        g.add(Y(0.022, 0.022, 2.4, C.pine, a * 0.3, 0.46, -0.1, { rx: PI / 2, t: 0.003 }), B(0.13, 0.012, 0.5, C.pine, a * 0.3, 0.46, 0.95, { t: 0.002 }));
      });
      g.add(B(0.9, 0.36, 0.05, C.pine, 0, 0.37, -L / 2 + 0.06, { t: 0.004 }));
      if (o.decoy) {
        g.add(B(0.5, 0.25, 0.4, C.walnut, 0, 0.55, -0.6, { t: 0.004 }), B(0.42, 0.5, 0.05, C.ormolu, 0.05, 0.85, -0.75, { t: 0.003, rx: -0.3 }), B(0.18, 0.22, 0.12, C.marble, -0.12, 0.79, -0.5, { t: 0.003 }));
        g.add(B(0.56, 0.5, 0.36, 0x2a2a30, 0, 0.98, -0.6, { t: 0.004 }), B(0.6, 0.12, 0.3, 0x2a2a30, 0, 1.2, -0.58, { t: 0.004 }));
        g.add(lathe([[0.15, 0], [0.15, 0.01], [0.1, 0.015], [0.095, 0.08], [0.08, 0.12], [0, 0.13]], C.black, 0, 1.27, -0.6, { seg: 18, t: 0.003 }));
      }
      return g;
    },
  });

  R('lupin-card', {
    name: '아르센 뤼팽의 명함', room: '앙기앵 호숫가(빈 보트)', kind: 'hand', size: [0.09, 0.002, 0.055],
    desc: '원작 I: 빈 보트의 웃옷 주머니에서 경찰이 찾아낸 아르센 뤼팽의 명함 — 질베르와 보슈레를 "뤼팽의 공범"으로 만든 치명타. 모자엔 이니셜도 웃옷엔 서류도 없었다. 고증 추정: 9×5.5cm 흰 판지, 동판 인쇄 필기체 이름만.',
    build: () => leaf('lupin-card', 0.09, 0.055, '#f4f0e6', (c, w, h) => {
      textLines(c, ['Arsène Lupin'], w / 2, h * 0.48, 0, 'italic bold 30px serif', '#1e1c1a');
      c.fillStyle = 'rgba(120,100,70,.25)'; c.beginPath(); c.moveTo(w - 30, h); c.lineTo(w, h - 22); c.lineTo(w, h); c.fill();
    }, 0, 0, 0, { col: 0xf4f0e6 }),
  });

  // =====================================================================
  // 방 1. 마티뇽 가 중이층 침실 / 1′ 샤토브리앙 가 침실 (I·II·VI)
  // =====================================================================
  R('six-panel-door', {
    name: '여섯 패널 문(아래 왼쪽 패널 구멍)', room: '마티뇽 가 침실 / 도브레크 침실', kind: 'wall', size: [1.13, 2.4, 0.1],
    desc: '원작 II·IV: 문 가로대 사이 작은 패널 6개 중 아래 왼쪽 하나가 쇠못 2개로만 액자처럼 끼워져 있다 — 빼면 약 15~18×40cm 구멍. 팔과 어깨는 들어가 아래 빗장은 닿지만 위 빗장은 안 닿는다. 보슈레가 마티뇽 가·샤토브리앙 가·도브레크 침실 문에 미리 만든 것. 고증 추정: 폭 0.95·높이 2.3m 참나무 칠 문, 3열 2단 패널(아래 단 0.17×0.40m), 놋쇠 손잡이, 위(2.0m)·아래(0.15m) 빗장. 상태: o.open 이면 아래 왼쪽 패널이 빠져 어두운 구멍과 쇠못이 보인다, o.bolted(기본 켜짐) 빗장 질림.',
    build: (o = {}) => {
      // Recesses stay darker than the aged oak even under the bright villa
      // entrance light. Leave the removable panel, nails and bolts intact.
      const g = grp(); const W = 0.95, H = 2.3, col = 0x96714f, colD = 0x563d2b;
      g.add(B(W + 0.18, 0.1, 0.05, col, 0, H + 0.05, 0.025, { t: 0.003 }), B(0.09, H, 0.05, col, -W / 2 - 0.045, H / 2, 0.025, { t: 0.003 }), B(0.09, H, 0.05, col, W / 2 + 0.045, H / 2, 0.025, { t: 0.003 }));
      const z = 0.045, st = 0.12, mu = 0.08, pw = (W - 2 * st - 2 * mu) / 3;
      g.add(B(st, H, 0.04, col, -W / 2 + st / 2, H / 2, z, { t: 0.003 }), B(st, H, 0.04, col, W / 2 - st / 2, H / 2, z, { t: 0.003 }));
      [[0.1, 0.2], [0.65, 0.1], [2.2, 0.2]].forEach(([y, h]) => g.add(B(W - 2 * st, h, 0.04, col, 0, y, z, { t: 0.003 })));
      [0, 1].forEach((i) => g.add(B(mu, H - 0.4, 0.04, col, -W / 2 + st + pw + mu / 2 + i * (pw + mu), H / 2 + 0.05, z, { t: 0.003 })));
      for (let c = 0; c < 3; c++) {
        const x = -W / 2 + st + pw / 2 + c * (pw + mu);
        [[0.4, 0.4], [1.425, 1.45]].forEach(([y, h], r) => {
          if (o.open && c === 0 && r === 0) {
            g.add(B(pw, h, 0.01, 0x0a0908, x, y, 0.03, { ink: false }));
            [-1, 1].forEach((k) => g.add(B(0.004, 0.012, 0.012, C.steel, x + k * (pw / 2 - 0.004), y + k * 0.12, 0.05, { ink: false })));
          } else {
            g.add(B(pw - 0.01, h - 0.01, 0.025, colD, x, y, 0.04, { t: 0.002 }));
            g.add(B(pw - 0.05, h - 0.05, 0.01, col, x, y, 0.055, { t: 0.0015 }));
            if (c === 0 && r === 0) [-1, 1].forEach((k) => g.add(S(0.0025, C.steel, x + k * (pw / 2 - 0.006), y + k * 0.12, 0.06, { ink: false })));
          }
        });
      }
      g.add(B(0.05, 0.14, 0.012, C.brass, W / 2 - 0.08, 1.05, 0.07, { t: 0.0015 }), B(0.11, 0.018, 0.02, C.brass, W / 2 - 0.12, 1.08, 0.085, { t: 0.0015 }));
      g.add(B(0.012, 0.025, 0.004, 0x0a0a0a, W / 2 - 0.08, 1.0, 0.077, { ink: false }));
      const bolted = o.bolted !== false;
      [[2.0, 0.06], [0.15, 0.06]].forEach(([y]) => {
        g.add(B(0.14, 0.035, 0.015, C.brass, -W / 2 + 0.2, y, 0.072, { t: 0.0015 }));
        g.add(Y(0.007, 0.007, 0.12, C.brassD, -W / 2 + (bolted ? 0.1 : 0.17), y, 0.084, { rz: PI / 2, t: 0.001 }));
        g.add(B(0.03, 0.04, 0.03, C.brass, -W / 2 - 0.02, y, 0.06, { t: 0.0015 }));
      });
      return g;
    },
  });

  // 루이 16세풍 대리석 벽난로(은신처·도브레크 침실 공용). 등이 z=0.
  function louisMantel(o = {}) {
    const g = grp(); const W = 1.3, H = 1.1, D = 0.36, mc = o.col || C.marbleG, mv = 0x6e6a64;
    g.add(B(W + 0.06, 0.04, D + 0.04, mc, 0, H - 0.02, (D + 0.04) / 2, { t: 0.004 }));
    g.add(B(W + 0.02, 0.012, D + 0.02, mv, 0, H - 0.046, (D + 0.02) / 2, { ink: false }));
    g.add(B(W, 0.2, 0.06, mc, 0, H - 0.15, D - 0.03, { t: 0.004 }));
    [-1, 1].forEach((a) => {
      g.add(B(0.17, H - 0.05, D, mc, a * (W / 2 - 0.085), (H - 0.05) / 2, D / 2, { t: 0.004 }));
      for (let i = 0; i < 3; i++) g.add(B(0.012, H - 0.36, 0.006, mv, a * (W / 2 - 0.085) + (i - 1) * 0.04, (H - 0.26) / 2 + 0.03, D + 0.003, { ink: false }));
      g.add(Y(0.03, 0.03, 0.012, mv, a * (W / 2 - 0.085), H - 0.15, D + 0.006, { rx: PI / 2, t: 0.0015 }));
    });
    // 앞면 가운데 장미 조각
    g.add(Y(0.028, 0.03, 0.014, mv, 0, H - 0.15, D + 0.007, { rx: PI / 2, t: 0.0015, seg: 12 }));
    for (let i = 0; i < 8; i++) g.add(B(0.008, 0.02, 0.006, mc, Math.cos(i * PI / 4) * 0.018, H - 0.15 + Math.sin(i * PI / 4) * 0.018, D + 0.016, { ink: false, rz: i * PI / 4 }));
    // 화구, 무쇠 가리개, 장작받침
    g.add(B(W - 0.34, H - 0.3, 0.04, 0x141210, 0, (H - 0.3) / 2, 0.02, { ink: false }), B(W - 0.34, 0.02, D - 0.04, 0x241f1a, 0, 0.012, D / 2, { ink: false }));
    g.add(B(W - 0.36, 0.22, 0.012, C.iron, 0, H - 0.4, D - 0.05, { t: 0.002 }));
    [-1, 1].forEach((a) => { g.add(B(0.02, 0.14, 0.2, C.iron, a * 0.22, 0.07, D * 0.55, { t: 0.0015 })); g.add(S(0.022, C.brass, a * 0.22, 0.16, D * 0.55 + 0.1)); });
    g.add(B(W + 0.1, 0.03, 0.6, mc, 0, 0.015, 0.3, { t: 0.003 }));
    if (o.drawer) {
      const d = grp(B(0.5, 0.1, 0.26, C.oakD, 0, 0, -0.13, { t: 0.003 }), B(0.5, 0.12, 0.02, mc, 0, 0, 0.0, { t: 0.002 }));
      d.position.set(0, H - 0.15, D + 0.2); g.add(d);
      const c1 = cassetteG(false); c1.position.set(-0.12, H - 0.2 + 0.0, D + 0.07); c1.scale.set(0.7, 0.7, 0.7); g.add(c1);
    }
    const top = H;
    if (o.garniture !== false) {
      g.add(lathe([[0.04, 0], [0.05, 0.02], [0.03, 0.05], [0.025, 0.08], [0.06, 0.12], [0.07, 0.14]], C.ormolu, -0.45, top, 0.2, { seg: 16, t: 0.002 })); // 잔(coupe)
      if (o.vaseBroken) { const r = rnd(9); for (let i = 0; i < 6; i++) g.add(B(0.03 + r() * 0.03, 0.006, 0.02 + r() * 0.02, 0x3a5a7a, 0.4 + (r() - 0.5) * 0.18, top + 0.004, 0.2 + (r() - 0.5) * 0.14, { t: 0.0015, ry: r() * 3 })); }
      else g.add(lathe([[0.04, 0], [0.06, 0.05], [0.08, 0.14], [0.05, 0.24], [0.035, 0.27], [0.05, 0.3]], 0x3a5a7a, 0.45, top, 0.2, { seg: 18, t: 0.002 }));
    }
    if (o.pocket) {
      g.add(B(0.11, 0.022, 0.08, C.leather, -0.15, top + 0.011, 0.22, { t: 0.002, ry: 0.2 }));
      g.add(tor(0.012, 0.002, C.steel, 0.05, top + 0.003, 0.24, { rx: PI / 2 }), B(0.06, 0.004, 0.012, C.iron, 0.085, top + 0.003, 0.24, { t: 0.001, ry: -0.2 }));
      if (o.stopper) { const st = stopperG({ scratch: true, faded: true }); st.position.set(0.18, top, 0.2); g.add(st); }
    }
    return g;
  }
  function cassetteG(open) {
    const g = grp(B(0.3, 0.1, 0.2, C.walnut, 0, 0.05, 0, { t: 0.003 }), B(0.31, 0.012, 0.21, C.brass, 0, 0.004, 0, { t: 0.0015 }));
    g.add(B(0.03, 0.03, 0.006, C.brass, 0, 0.07, 0.102, { t: 0.001 }));
    const lid = grp(B(0.3, 0.025, 0.2, C.walnut, 0, 0.0125, 0.1, { t: 0.003 }));
    lid.position.set(0, 0.1, -0.1); if (open) lid.rotation.x = -1.9; g.add(lid);
    return g;
  }

  R('louis16-mantel', {
    name: '루이 16세풍 대리석 벽난로(장미 조각)', room: '마티뇽 가·샤토브리앙 가 침실 / 도브레크 침실', kind: 'wall', size: [1.4, 1.4, 0.6],
    desc: '원작 I: 뤼팽은 잠자리에서 주머니 속을 벽난로 선반에 비운다(지갑·열쇠·마개). 원작 VI: 샤토브리앙 가 침실 벽난로 — 대리석 판 앞면 가운데 작은 장미 조각(petite rosace sculptée)을 왼손으로, 윗면을 오른손으로 동시에 누르면 서랍, 그 속 상자 둘. 원작 III: 벽난로 위 꽃병을 깸. 고증 추정: 회색 생탄 대리석, 홈 새긴 기둥과 귀퉁이 장미, 무쇠 가리개와 장작받침, 앞 대리석 바닥판, 위에 금동 잔과 청색 꽃병. 선반 높이 1.1m. 상태: o.drawer 비밀 서랍 열림, o.pocket 지갑·열쇠, o.stopper 그 옆 견본 마개, o.vaseBroken 꽃병 깨짐, o.garniture=false 면 장식 없음.',
    build: (o = {}) => louisMantel(o),
  });

  R('lupin-bed', {
    name: '은신처 침대', room: '마티뇽 가·샤토브리앙 가 침실', kind: 'floor', size: [1.3, 1.25, 2.1],
    desc: '원작 IV: 뤼팽이 자크를 눕힌 "le dodo du monsieur". 형태는 원작에 없다. 고증 추정: 1900년대 루이 16세 복고풍 호두나무 1인 반 침대(매트리스 1.2×1.9m), 아치형 머리판(1.25m)과 낮은 발판, 홈 새긴 다리, 흰 시트·긴 베개(traversin)·붉은 깃털 이불(édredon). 머리판이 −z.',
    build: () => {
      const g = grp(); const W = 1.2, L = 1.95, c = C.walnut;
      g.add(ext(shape([[-0.65, 0], [0.65, 0], [0.65, 1.05], [0.4, 1.18], [0, 1.25], [-0.4, 1.18], [-0.65, 1.05]]), 0.06, c, 0, 0.625, -L / 2 - 0.02, { t: 0.004 }));
      g.add(B(1.0, 0.7, 0.02, C.walnutL, 0, 0.75, -L / 2 + 0.015, { t: 0.002 }));
      g.add(B(1.3, 0.7, 0.06, c, 0, 0.35, L / 2 + 0.02, { t: 0.004 }), B(1.0, 0.36, 0.015, C.walnutL, 0, 0.4, L / 2 + 0.055, { t: 0.002 }));
      [-1, 1].forEach((a) => { g.add(B(0.05, 0.25, L, c, a * (W / 2 + 0.025), 0.3, 0, { t: 0.003 })); [-1, 1].forEach((b) => g.add(fluteLeg(0.2, 0.035, c, a * 0.62, 0, b * (L / 2 + 0.02)))); });
      g.add(B(W, 0.22, L - 0.04, C.linen, 0, 0.52, 0, { t: 0.003 }));
      g.add(Y(0.1, 0.1, W - 0.05, C.white, 0, 0.7, -L / 2 + 0.16, { rz: PI / 2, t: 0.003 }));
      g.add(B(W + 0.04, 0.14, 1.1, 0x8a2a2a, 0, 0.68, 0.35, { t: 0.003 }), B(W + 0.06, 0.03, 0.3, C.white, 0, 0.64, -0.32, { t: 0.002 }));
      return g;
    },
  });

  R('paris-window', {
    name: '파리 아파트 창(프렌치 창과 난간)', room: '마티뇽 가 침실 / 도브레크 침실 / 프랭클린 호텔', kind: 'wall', size: [1.7, 2.75, 0.17],
    desc: '고증 추정: 오스만 시대 파리 아파트의 프렌치 창(porte-fenêtre, 폭 1.1·높이 2.4m) — 안여닫이 두 짝에 유리 4칸, 놋쇠 에스파뇰레트, 바깥 무쇠 난간(garde-corps), 레이스 창가리개와 양옆 짙은 커튼. 상태: o.open 두 짝 열림, o.low 이면 중이층(entresol)의 낮은 창(창턱 0.5, 높이 1.6, 난간 없음), o.night 밤 창밖.',
    build: (o = {}) => {
      const g = grp(); const W = 1.1, y0 = o.low ? 0.5 : 0.08, H = o.low ? 1.6 : 2.4, cy = y0 + H / 2, cw = 0xe8e2d4;
      g.add(B(W + 0.16, 0.07, 0.06, cw, 0, y0 + H + 0.035, 0.03, { t: 0.003 }), B(0.08, H, 0.06, cw, -W / 2 - 0.04, cy, 0.03, { t: 0.003 }), B(0.08, H, 0.06, cw, W / 2 + 0.04, cy, 0.03, { t: 0.003 }));
      const sky = tx(o.night ? 'paris-night' : 'paris-day', 128, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.night ? '#1c2230' : '#b8c4cc'); gr.addColorStop(1, o.night ? '#3a3a40' : '#d8d4c8'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = o.night ? '#2a2a30' : '#a8a090'; c.fillRect(0, h * 0.35, w * 0.45, h * 0.65); c.fillRect(w * 0.55, h * 0.3, w * 0.45, h * 0.7); c.fillStyle = o.night ? 'rgba(255,210,140,.7)' : 'rgba(60,60,70,.4)'; for (let i = 0; i < 8; i++) c.fillRect(8 + (i % 2) * 22 + (i > 3 ? 70 : 0), h * 0.42 + Math.floor((i % 4) / 2) * 40, 10, 16); });
      g.add(plane(W, H, tmat(o.night ? 'paris-night' : 'paris-day', sky), 0, cy, 0.004));
      if (!o.low) { for (let i = 0; i < 12; i++) g.add(B(0.012, 0.9, 0.012, C.iron, -W / 2 + 0.05 + i * (W - 0.1) / 11, 0.53, 0.012, { ink: false })); g.add(B(W, 0.03, 0.03, C.iron, 0, 0.98, 0.014, { t: 0.0015 }), B(W, 0.02, 0.02, C.iron, 0, 0.12, 0.012, { ink: false })); }
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, H, 0.01, GLASS, -a * W / 4, 0, 0, { ink: false }));
        [-a * 0.02, -a * (W / 2 - 0.02)].forEach((x) => lf.add(B(0.04, H, 0.04, cw, x, 0, 0, { t: 0.002 })));
        [-H / 2 + 0.04, -H / 4, 0, H / 4, H / 2 - 0.02].forEach((yy, i) => lf.add(B(W / 2, i === 0 ? 0.08 : 0.03, 0.035, cw, -a * W / 4, yy, 0, { t: 0.002 })));
        if (a < 0) lf.add(Y(0.007, 0.007, H - 0.06, C.brass, W / 2 - 0.02, 0, 0.03, { t: 0.0015 }), B(0.02, 0.1, 0.02, C.brass, W / 2 - 0.035, 0, 0.045, { t: 0.0015 }));
        const h = grp(lf); h.position.set(a * W / 2, cy, 0.07); if (o.open) h.rotation.y = a * 1.3; g.add(h);
      });
      const rodY = y0 + H + 0.16;
      g.add(Y(0.012, 0.012, W + 0.7, C.brass, 0, rodY, 0.14, { rz: PI / 2, t: 0.002 }));
      [-1, 1].forEach((a) => g.add(drape(0.3, rodY - 0.03, C.velvet, 3, a * (W / 2 + 0.18), rodY / 2, 0.13)));
      g.add(plane(W, H * 0.45, amat('lace', tx('lace', 128, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(245,242,232,.9)'; c.lineWidth = 2; for (let i = 0; i < w; i += 8) { c.beginPath(); c.arc(i, h * 0.5, 6, 0, 7); c.stroke(); } for (let j = 0; j < h; j += 6) { c.beginPath(); c.moveTo(0, j); c.lineTo(w, j); c.stroke(); } })), 0, y0 + H * 0.3, 0.11));
      return g;
    },
  });

  R('two-cassettes', {
    name: '비밀 서랍의 상자 둘', room: '샤토브리앙 가 침실', kind: 'hand', size: [0.64, 0.12, 0.22],
    desc: '원작 VI: 벽난로 비밀 서랍 속 상자(cassettes) 둘 — 하나는 모든 서류, 하나는 지폐와 보석. 아실이 미리 비워 둔 여행 가방 칸에 넣어 빼냈다. 고증 추정: 놋쇠 띠 두른 호두나무 상자 30×20×12cm 두 개. 상태: o.open 이면 뚜껑이 열려 서류 묶음과 지폐·보석이 보인다.',
    build: (o = {}) => {
      const g = grp(); const a = cassetteG(!!o.open), b = cassetteG(!!o.open);
      a.position.set(-0.165, 0, 0); b.position.set(0.165, 0, 0); g.add(a, b);
      if (o.open) {
        for (let i = 0; i < 4; i++) g.add(B(0.25, 0.012, 0.16, i % 2 ? C.paper : C.paperY, -0.165, 0.03 + i * 0.013, 0, { t: 0.001, ry: (i - 1.5) * 0.05 }));
        for (let i = 0; i < 3; i++) g.add(B(0.16, 0.02, 0.09, 0x6a7a8a, 0.12, 0.035 + i * 0.02, -0.03, { t: 0.001 }));
        g.add(tor(0.035, 0.004, C.porcelain, 0.22, 0.04, 0.05, { rx: PI / 2 }), S(0.01, 0x9a2a3a, 0.2, 0.05, 0.03), S(0.008, 0x2a5a9a, 0.24, 0.05, 0.06));
      }
      return g;
    },
  });

  R('gilbert-letter', {
    name: '질베르의 편지', room: '샤토브리앙 가 침실', kind: 'hand', size: [0.15, 0.003, 0.1],
    desc: '원작 II·III: 연필로 휘갈긴 주소 «Monsieur de Beaumont Michel» — 질베르가 쓰기로 약속한 형식. 첫 편지는 클라리스(자크)가 가로챘고, 둘째 편지(«M. de Beaumont (Michel)»)는 "Patron, au secours ! j’ai peur… j’ai peur…". 고증 추정: 감옥에서 몰래 내보낸 거친 종이 봉투(14×9cm)와 쪽지. 상태: o.second 이면 둘째 편지(봉투 + 펼친 쪽지), 기본은 첫 편지의 봉투만.',
    build: (o = {}) => {
      const g = grp();
      const lines = [[o.second?'M. de Beaumont':'Monsieur de Beaumont','italic 20px cursive',.39],
        [o.second?'(Michel)':'Michel','italic 22px cursive',.54],
        ['rue Chateaubriand','italic 18px cursive',.72],['Paris','italic 18px cursive',.86]];
      g.add(envelope(o.second ? 'gil2' : 'gil1', 0.14, 0.09, lines.map(([s, f, y]) => [s, f, y, '#4a4a48']), 0, 0, -0.05, { stamp: true, ry: 0.08, bg: '#ddd2b8' }));
      if (o.second) g.add(leaf('gil2-note', 0.13, 0.1, '#e4dcc6', (c, w, h) => {
        textLines(c, ['Patron,', 'au secours !', 'j’ai peur…', 'j’ai peur…'], 20, 36, 42, 'italic 28px cursive', '#4a4a48', 'left');
        c.strokeStyle = 'rgba(120,110,90,.4)'; c.beginPath(); c.moveTo(0, h * 0.5); c.lineTo(w, h * 0.52); c.stroke();
      }, 0.01, 0.0018, 0.05, { ry: -0.12, col: 0xe4dcc6 }));
      return g;
    },
  });

  R('theatre-telegram', {
    name: '전보 "Ne venez pas au théâtre ce soir"', room: '샤토브리앙 가 침실', kind: 'hand', size: [0.21, 0.002, 0.135],
    desc: '원작 III: 아실이 전한 전보 "Ne venez pas au théâtre ce soir. Votre intervention risque de tout perdre." — 클라리스 쪽 경고. 뤼팽은 화가 나 벽난로 위 꽃병을 깼다. 고증 추정: 1910년대 PTT 전보 용지(21×13.5cm), 파란 인쇄 머리글, 수신국 직원의 손글씨.',
    build: () => leaf('tel-theatre', 0.21, 0.135, '#f0ece0', (c, w, h) => {
      c.fillStyle = '#2a4a7a'; c.font = 'bold 22px serif'; c.textAlign = 'center'; c.fillText('TÉLÉGRAMME', w / 2, 26);
      c.strokeStyle = '#2a4a7a'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(14, 60 + i * 26); c.lineTo(w - 14, 60 + i * 26); c.stroke(); }
      c.font = '9px serif'; c.fillStyle = '#2a4a7a'; c.textAlign = 'left'; c.fillText('Origine : PARIS', 14, 44); c.fillText('Mots : 12', w - 70, 44);
      textLines(c, ['Ne venez pas', 'au théâtre ce soir.', 'Votre intervention', 'risque de tout perdre.'], 18, 72, 24, 'italic 16px cursive', '#1e1e22', 'left');
    }, 0, 0, 0, { col: 0xf0ece0 }),
  });

  R('clarisse-medallion', {
    name: '클라리스의 메달(사진 두 장)', room: '샤토브리앙 가 침실', kind: 'hand', size: [0.045, 0.012, 0.055],
    desc: '원작 V: 블라우스 앞섶에 다는 메달(médaillon) — 뒤집으면 축소 사진 둘: 40세쯤 남자(빅토리앵 메르지)와 교복 차림 곱슬머리 소년(질베르). 고증 추정: 타원 금 로켓(3.5×4.5cm), 핀과 작은 고리. 상태: o.open 이면 두 쪽으로 열려 사진이 보인다.',
    build: (o = {}) => {
      const g = grp();
      const oval = (x, z, photo) => {
        const p = grp(Y(0.017, 0.017, 0.004, C.gilt, 0, 0.002, 0, { s: [1, 1, 1.3], t: 0.0008, seg: 24 }));
        p.add(tor(0.017, 0.0012, C.giltD, 0, 0.004, 0, { rx: PI / 2, s: [1, 1.3, 1], ink: false }));
        if (photo) p.add(flat(0.024, 0.03, tmat('med-' + photo, tx('med-' + photo, 64, 80, (c, w, h) => {
          c.fillStyle = '#c8b898'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a4a38';
          c.beginPath(); c.ellipse(w / 2, h * 0.4, photo === 'pere' ? 13 : 11, photo === 'pere' ? 16 : 14, 0, 0, 7); c.fill();
          c.fillRect(w / 2 - 20, h * 0.68, 40, h * 0.32);
          if (photo === 'fils') { c.fillStyle = '#3a2a1a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(w / 2 - 12 + i * 5, h * 0.24, 4, 0, 7); c.fill(); } c.fillStyle = '#2a2a3a'; c.fillRect(w / 2 - 20, h * 0.68, 40, 6); }
          else { c.fillStyle = '#3a3028'; c.fillRect(w / 2 - 10, h * 0.5, 20, 4); }
        })), 0, 0.0045, 0));
        p.position.set(x, 0, z); return p;
      };
      if (o.open) { g.add(oval(-0.01, 0, 'pere'), oval(0.03, 0.005, 'fils')); g.add(B(0.006, 0.003, 0.008, C.gilt, 0.01, 0.002, 0.0, { ink: false })); }
      else {
        const p = oval(0, 0, null); p.add(B(0.02, 0.004, 0.004, C.giltD, 0, 0.0045, -0.008, { ink: false })); g.add(p);
        for (let i = 0; i < 3; i++) g.add(B(0.004, 0.003, 0.012, 0x7a4a4a, 0, 0.005 + i * 0.002, 0.008 - i * 0.004, { ink: false, rx: 0.2 }));
        g.add(tor(0.003, 0.0008, C.gilt, 0, 0.003, -0.025, { rx: PI / 2, ink: false }));
      }
      return g;
    },
  });

  // =====================================================================
  // 방 2. 라마르틴 저택 — 현관홀과 계단 (II·IV)
  // =====================================================================
  R('carpeted-stair', {
    name: '카펫 깔린 계단과 쇠 난간', room: '라마르틴 저택 현관홀', kind: 'floor', size: [1.4, 3.15, 4.6],
    desc: '원작 IV: 계단 카펫(tapis de l’escalier) 때문에 발소리가 없고, 뤼팽이 쥔 난간(rampe)이 떨리는 것으로만 보이지 않는 침입자의 계단 수를 센다. 난간살(barreaux), 맨 아래 칸 어두운 오목한 곳(renfoncement). 고증 추정: 오스만식 참나무 계단 한 판 12단(챌판 0.185, 디딤판 0.28, 폭 1.2m) + 위 참(1.2×1.2m), 짙은 적색 카펫(남색 테)을 놋쇠 봉으로 고정, 무쇠 난간살과 마호가니 손잡이, 아래 끝 소용돌이 기둥. 앞면(+z)이 아랫단. 상태: o.carpet=false 면 카펫 없음.',
    build: (o = {}) => {
      const g = grp(); const n = 12, rise = 0.185, run = 0.28, L = n * run, W = 1.2, z0 = 4.6 / 2;
      const cp = tx('stair-carpet', 64, 64, (c, w, h) => { c.fillStyle = '#7a2a24'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f3a52'; c.fillRect(0, 0, 7, h); c.fillRect(w - 7, 0, 7, h); c.fillStyle = '#c9a44a'; c.fillRect(8, 0, 2, h); c.fillRect(w - 10, 0, 2, h); });
      for (let i = 0; i < n; i++) {
        const top = (i + 1) * rise, zc = z0 - run / 2 - i * run;
        g.add(B(W, rise, run, C.oak, 0, top - rise / 2, zc, { t: 0.004 }), B(W + 0.02, 0.03, run + 0.02, C.oakL, 0, top - 0.015, zc + 0.01, { t: 0.003 }));
        if (o.carpet !== false) {
          g.add(flat(0.8, run, tmat('stair-carpet', cp), 0.1, top + 0.002, zc));
          g.add(plane(0.8, rise, tmat('stair-carpet', cp), 0.1, top - rise / 2, zc + run / 2 + 0.012));
          g.add(Y(0.006, 0.006, 0.86, C.brass, 0.1, top - rise + 0.01, zc + run / 2 + 0.005, { rz: PI / 2, ink: false }));
        }
      }
      const land = n * rise, lz = z0 - L - 0.6;
      g.add(B(W, 0.1, 1.2, C.oak, 0, land - 0.05, lz, { t: 0.004 }));
      g.add(B(W, land - 0.1, 1.2, 0xd8d0bc, 0, (land - 0.1) / 2, lz, { t: 0.004 }));
      if (o.carpet !== false) g.add(flat(0.8, 1.15, tmat('stair-carpet', cp), 0.1, land + 0.002, lz));
      const ang = Math.atan2(n * rise, L), len = Math.hypot(n * rise, L), sx = -W / 2 + 0.04;
      g.add(B(0.06, 0.3, len, C.oakD, sx - 0.03, n * rise / 2 + 0.13, z0 - L / 2, { rx: ang, t: 0.004 }));
      // 아래 칸 옆의 오목한 곳(계단 밑 막힌 벽의 어두운 틈)
      g.add(B(0.02, 0.9, 0.8, 0x1a1612, W / 2 - 0.01, 0.45, lz + 0.8, { ink: false }));
      for (let i = 0; i < n; i++) {
        const top = (i + 1) * rise, zc = z0 - run / 2 - i * run;
        g.add(B(0.014, 0.86, 0.014, C.iron, sx, top + 0.43, zc - 0.07, { ink: false }), B(0.014, 0.86, 0.014, C.iron, sx, top + 0.43 - rise / 2, zc + 0.07, { ink: false }));
      }
      for (let i = 0; i < 4; i++) g.add(B(0.014, 0.9, 0.014, C.iron, sx, land + 0.45, lz + 0.45 - i * 0.3, { ink: false }));
      g.add(B(0.07, 0.05, len + 0.1, C.mah, sx, n * rise / 2 + 0.92, z0 - L / 2 + 0.03, { rx: ang, t: 0.004 }), B(0.07, 0.05, 1.2, C.mah, sx, land + 0.92, lz, { t: 0.004 }));
      g.add(Y(0.06, 0.07, 0.95, C.iron, sx, rise + 0.475, z0 - run / 2, { t: 0.003 }), tor(0.07, 0.022, C.mah, sx, rise + 0.97, z0 - run / 2, { rx: PI / 2 }));
      return g;
    },
  });

  R('garden-door', {
    name: '정원 쪽 현관문(삐걱이는 문)', room: '라마르틴 저택 현관홀', kind: 'wall', size: [1.62, 3.17, 0.14],
    desc: '원작 IV: 현관홀에서 정원으로 통하는 문 — 열 때 삐걱(grincement), 안쪽 빗장. 그날 밤 도브레크가 이례적으로 빗장을 질렀는데도 누군가 소리 없이 지나갔다. 원작 III·VII: 새벽 방문객과 가면 쓴 4인이 이 문 → 현관 층계 → 쇠창살 문으로. 고증 추정: 참나무 두 짝 문(폭 1.3·높이 3.0m), 위쪽 유리에 무쇠 주물 격자, 아래 패널, 놋쇠 손잡이와 긴 수직 빗장(verrou à ressort). 상태: o.open 이면 오른쪽 짝이 열림, o.bolted 빗장 질림.',
    build: (o = {}) => {
      const g = grp(); const W = 1.3, H = 3.0;
      g.add(B(W + 0.32, 0.17, 0.08, C.oakD, 0, H + 0.085, 0.04, { t: 0.004 }), B(0.16, H, 0.08, C.oakD, -W / 2 - 0.08, H / 2, 0.04, { t: 0.004 }), B(0.16, H, 0.08, C.oakD, W / 2 + 0.08, H / 2, 0.04, { t: 0.004 }));
      const gr = tx('cast-grille', 128, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#1e1e20'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(i * w / 4, 0); c.lineTo(i * w / 4, h); c.stroke(); } c.lineWidth = 4; for (let j = 0; j < 5; j++) { c.beginPath(); c.ellipse(w / 2, 30 + j * 50, w / 2 - 10, 18, 0, 0, 7); c.stroke(); } });
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, H, 0.05, C.oak, -a * W / 4, 0, 0, { t: 0.004 }));
        lf.add(B(W / 2 - 0.16, 1.7, 0.012, GLASS, -a * W / 4, 0.45, 0.02, { ink: false }), plane(W / 2 - 0.16, 1.7, amat('cast-grille', gr), -a * W / 4, 0.45, 0.032));
        lf.add(B(W / 2 - 0.16, 0.7, 0.015, C.oakL, -a * W / 4, -1.0, 0.03, { t: 0.002 }));
        if (a > 0) lf.add(B(0.02, 0.18, 0.04, C.brass, -W / 2 + 0.06, -0.1, 0.05, { t: 0.0015 }), S(0.025, C.brass, -W / 2 + 0.08, -0.1, 0.08));
        else { lf.add(B(0.04, 0.5, 0.015, C.brass, W / 2 - 0.06, 0.9, 0.035, { t: 0.0015 })); lf.add(Y(0.008, 0.008, 0.5, C.brassD, W / 2 - 0.06, o.bolted ? 1.25 : 1.12, 0.05, { t: 0.001 })); }
        const h = grp(lf); h.position.set(a * W / 2, H / 2, 0.06); if (o.open && a > 0) h.rotation.y = 1.1; g.add(h);
      });
      return g;
    },
  });

  R('electric-ceiling-light', {
    name: '금동 전기 천장등', room: '라마르틴 저택(현관홀·서재·침실)', kind: 'floor', size: [0.72, 0.65, 0.72],
    desc: '원작 II·VI·XI: 파리 저택은 전등 — 스위치를 돌려 켜고, 뤼팽은 전구의 구리 소켓(douilles de cuivre)까지 돌려 풀어 봤다. 고증 추정: 1900~1910년대 금동 샹들리에, 천장 장미판에서 내린 줄기와 팔 4개(o.arms 6이면 6개), 젖빛 튤립 유리 갓, 탄소 필라멘트 전구. 천장에 매다는 소품: 밑면 y=0, 설계서의 y = 천장고 − 0.65. 상태: o.lit(기본 켜짐).',
    build: (o = {}) => {
      const g = grp(); const n = o.arms || 4, lit = o.lit !== false, H = 0.65;
      g.add(Y(0.07, 0.05, 0.03, C.ormolu, 0, H - 0.015, 0, { t: 0.002 }), Y(0.008, 0.008, 0.3, C.ormolu, 0, H - 0.18, 0, { t: 0.0015 }));
      g.add(lathe([[0, 0], [0.05, 0.02], [0.06, 0.06], [0.04, 0.12], [0.02, 0.16]], C.ormolu, 0, 0.2, 0, { seg: 14, t: 0.002 }));
      g.add(S(0.025, C.ormolu, 0, 0.19, 0), lathe([[0, 0], [0.012, 0.03], [0.02, 0.1], [0.012, 0.17]], C.ormolu, 0, 0, 0, { seg: 12, t: 0.0015 }));
      for (let i = 0; i < n; i++) {
        const a = i * 2 * PI / n, r = 0.29, x = Math.cos(a) * r, z = Math.sin(a) * r;
        g.add(B(r, 0.012, 0.012, C.ormolu, x / 2, 0.3, z / 2, { ry: -a, t: 0.0015 }));
        g.add(Y(0.01, 0.01, 0.06, C.ormolu, x, 0.27, z, { t: 0.0015 }));
        g.add(lathe([[0.015, 0], [0.03, 0.02], [0.06, 0.09], [0.065, 0.1]], T.mat(lit ? 0xfff4dc : 0xece6d8, { transparent: true, opacity: 0.75 }), x, 0.14, z, { seg: 14, t: 0.002 }));
        g.add(lit ? T.glow(0xffe2a0, 0.03, 0.04, 0.03, x, 0.19, z) : S(0.018, 0xe8e4d8, x, 0.19, z, { ink: false }));
      }
      return g;
    },
  });

  R('garden-grille', {
    name: '정원 쇠창살 문', room: '라마르틴 저택 정원', kind: 'floor', size: [3.26, 2.9, 0.46],
    desc: '원작 II·III·IV·VII: 저택 오른쪽 작은 정원의 쇠창살 문(grille)이 보도로 열리고, 저택과 관리인 별채를 잇는다. 새벽 4시 방문객, 저녁 7시 반 양쪽으로 활짝 열려 오토바이가 불로뉴 숲 쪽으로 튀어나감, 가면 4인의 납치. 고증 추정: 석회암 기둥 둘(0.4×2.8m) 사이 연철 두 짝 문(폭 2.4·높이 2.4m), 창끝 장식, 가운데 자물쇠 상자. 앞면(+z)이 보도 쪽. 상태: o.open 이면 두 짝이 안쪽(−z)으로 활짝 열림.',
    build: (o = {}) => {
      const g = grp(); const W = 2.4, H = 2.4;
      [-1, 1].forEach((a) => { g.add(B(0.4, 2.7, 0.4, 0xc8c0ae, a * (W / 2 + 0.2), 1.35, 0, { t: 0.005 }), B(0.46, 0.1, 0.46, 0xb0a894, a * (W / 2 + 0.2), 2.75, 0, { t: 0.004 }), S(0.1, 0xb0a894, a * (W / 2 + 0.2), 2.85 - 0.05, 0)); });
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, 0.04, 0.04, C.iron, -a * W / 4, 0.12, 0, { t: 0.002 }), B(W / 2, 0.04, 0.04, C.iron, -a * W / 4, H - 0.3, 0, { t: 0.002 }), B(W / 2, 0.03, 0.03, C.iron, -a * W / 4, 1.2, 0, { t: 0.002 }));
        for (let i = 0; i < 9; i++) { const x = -a * (0.06 + i * (W / 2 - 0.12) / 8); lf.add(B(0.018, H - 0.1, 0.018, C.iron, x, H / 2 - 0.02, 0, { ink: false })); lf.add(B(0.03, 0.08, 0.008, C.iron, x, H - 0.03, 0, { ink: false, rz: PI / 4 })); }
        if (a < 0) lf.add(B(0.14, 0.18, 0.06, C.iron, W / 2 - 0.08, 1.2, 0.02, { t: 0.002 }));
        const h = grp(lf); h.position.set(a * W / 2, 0, 0); if (o.open) h.rotation.y = a * -1.45; g.add(h);
      });
      return g;
    },
  });

  // =====================================================================
  // 방 3. 라마르틴 저택 — 서재 (II·III·VI·VII·IX)
  // =====================================================================
  // 책상 위 물건 부품(손 소품과 공용)
  function stampBoxG(broken) {
    const g = grp(B(0.1, 0.035, 0.07, C.mah, 0, 0.0175, 0, { t: 0.0015 }), B(0.104, 0.01, 0.074, C.mahL, 0, 0.04, 0, { t: 0.0015 }));
    g.add(B(0.06, 0.004, 0.03, C.ormolu, 0, 0.046, 0, { t: 0.0008 }));
    if (!broken) g.add(B(0.006, 0.036, 0.0015, 0xd8c8a0, 0, 0.026, 0.0365, { ink: false }), B(0.006, 0.0015, 0.02, 0xd8c8a0, 0, 0.0455, 0.027, { ink: false }));
    else { g.add(B(0.006, 0.014, 0.0015, 0xd8c8a0, 0, 0.012, 0.0365, { ink: false, rz: 0.2 }), B(0.006, 0.012, 0.0015, 0xd8c8a0, 0.002, 0.04, 0.0368, { ink: false, rz: -0.4 })); }
    return g;
  }
  function notebookG(written) {
    const tex = tx(written ? 'cahier-981' : 'cahier-blanc', 128, 160, (c, w, h) => { c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,140,180,.35)'; for (let i = 20; i < h; i += 12) { c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } if (written) textLines(c, ['9 — 8 = 1'], w / 2, h * 0.45, 0, 'bold 30px serif', '#1a1a1a'); });
    const g = grp(B(0.17, 0.22, 0.008, 0x2a3a5a, 0, 0.11, -0.004, { t: 0.0015 }), B(0.168, 0.218, 0.004, C.white, 0, 0.11, 0.002, { ink: false }));
    g.add(plane(0.16, 0.21, tmat(written ? 'cahier-981' : 'cahier-blanc', tex), 0, 0.112, 0.0045));
    g.rotation.x = -0.12; return grp(g);
  }
  function telephoneG(offhook) {
    const g = grp(); const nk = C.nickel;
    g.add(B(0.16, 0.05, 0.13, C.walnut, 0, 0.025, 0, { t: 0.002 }), B(0.14, 0.012, 0.11, C.black, 0, 0.056, 0, { t: 0.0015 }));
    g.add(Y(0.012, 0.016, 0.2, nk, 0, 0.16, -0.01, { t: 0.0015 }));
    g.add(lathe([[0.012, 0], [0.025, 0.02], [0.03, 0.03]], C.black, 0, 0.26, 0.03, { seg: 14, rx: PI / 2.4, t: 0.0015 }));
    g.add(B(0.2, 0.01, 0.012, nk, 0, 0.21, -0.01, { t: 0.001 }));
    const rec = () => grp(Y(0.028, 0.028, 0.02, C.black, 0, 0, 0, { rx: PI / 2, t: 0.0015 }), Y(0.02, 0.02, 0.006, nk, 0, 0, 0.012, { rx: PI / 2, ink: false }), B(0.008, 0.04, 0.008, nk, 0, -0.03, 0, { ink: false }));
    [-1, 1].forEach((a) => { const r = rec(); if (offhook && a > 0) { r.rotation.x = -PI / 2; r.position.set(0.14, 0.012, 0.06); } else r.position.set(a * 0.1, 0.19, -0.01); g.add(r); });
    g.add(Y(0.003, 0.003, 0.2, 0x3a3028, -0.05, 0.03, -0.12, { rz: PI / 2, ink: false }));
    return g;
  }
  function carafeG(open) {
    const g = grp(lathe([[0.045, 0], [0.05, 0.01], [0.06, 0.08], [0.055, 0.14], [0.02, 0.2], [0.016, 0.24], [0.02, 0.25]], CRYSTAL, 0, 0, 0, { seg: 16, t: 0.0015 }));
    g.add(Y(0.04, 0.042, 0.12, T.mat(0x9a5a1a, { transparent: true, opacity: 0.6 }), 0, 0.06, 0, { ink: false }));
    const cap = grp(Y(0.012, 0.01, 0.03, CRYSTAL, 0, -0.012, 0, { ink: false }), lathe([[0.01, 0], [0.024, 0.01], [0.026, 0.025], [0.015, 0.04], [0, 0.045]], GOLD, 0, 0, 0, { seg: 10, t: 0.001 }));
    if (open) { cap.rotation.z = PI / 2; cap.position.set(0.07, 0.026, 0.02); } else cap.position.y = 0.25;
    g.add(cap); return g;
  }
  function bookG(w, h, d, col, x, y, z, o = {}) {
    const g = grp(B(w, h, d, col, 0, h / 2, 0, { t: 0.002 }), B(w - 0.004, h - 0.008, 0.005, C.paperY, 0, h / 2, d / 2 - 0.002, { ink: false }));
    g.add(B(w + 0.002, 0.006, d * 0.98, C.gilt, 0, h * 0.85, 0, { ink: false }), B(w + 0.002, 0.006, d * 0.98, C.gilt, 0, h * 0.15, 0, { ink: false }));
    g.position.set(x, y, z); if (o.rz) g.rotation.z = o.rz; if (o.ry) g.rotation.y = o.ry; if (o.rx) g.rotation.x = o.rx; return g;
  }
  const lyingBook = (w, t, d, col, x, y, z, ry = 0) => { const g = grp(B(w, t, d, col, 0, t / 2, 0, { t: 0.002 }), B(w - 0.006, t - 0.006, d - 0.004, C.paperY, 0.003, t / 2, 0, { ink: false })); g.position.set(x, y, z); g.rotation.y = ry; return g; };

  R('daubrecq-desk', {
    name: '도브레크의 평판 책상과 탁자 위 물건들', room: '라마르틴 저택 서재', kind: 'floor', size: [1.7, 1.3, 0.92],
    desc: '원작 II·III·VI: 큰 책상(서랍 여럿) — 책, 장부(registres), 잉크병(bouteille d’encre), 우표 상자, 담배(메릴랜드 봉지들), 파이프들, 수화기 둘인 전화기, 흩어진 종이 사이 단검, 탁자 끝에 세운 백지 공책, 탁자 끝 금빛 머리 마개 유리병. 모두 여러 번 뒤지고 청진하듯 살핀 것들. 원작 IX: 20초 방문 뒤 딱 하나가 빠졌다. 고증 추정: 제2제정기 루이 16세 복고 마호가니 부로 플라(1.7×0.9m, 높이 0.78), 금동 장식과 녹색 가죽 상판, 앉는 쪽(−z) 서랍 셋, 녹색 갓 탁상 전등. 상태: o.open 서랍 열림, o.missing 이면 뜯지 않은 노란 봉지 하나가 빠지고 그 자리에 먼지 없는 네모 자국(방 3′), o.bare 면 상판만, o.lit 탁상 등.',
    build: (o = {}) => {
      const g = grp(); const W = 1.7, D = 0.9, H = 0.78;
      g.add(B(W, 0.04, D, C.mah, 0, H - 0.02, 0, { t: 0.004 }), B(W - 0.1, 0.004, D - 0.1, C.leatherG, 0, H + 0.002, 0, { ink: false }));
      g.add(B(W + 0.012, 0.012, D + 0.012, C.ormolu, 0, H - 0.034, 0, { t: 0.0015 }));
      g.add(B(W - 0.1, 0.14, D - 0.1, C.mahD, 0, H - 0.11, 0, { t: 0.004 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => { g.add(fluteLeg(H - 0.18, 0.04, C.mah, a * (W / 2 - 0.08), 0, b * (D / 2 - 0.08))); g.add(B(0.07, 0.07, 0.07, C.ormolu, a * (W / 2 - 0.08), H - 0.11, b * (D / 2 - 0.08), { t: 0.0015 })); }));
      [-0.52, 0, 0.52].forEach((x, i) => {
        const dz = o.open ? -0.28 : 0;
        const dr = grp(B(0.46, 0.1, 0.02, C.mahL, 0, 0, 0, { t: 0.002 }), B(0.08, 0.02, 0.02, C.ormolu, 0, 0, -0.018, { t: 0.001 }));
        if (o.open) { dr.add(B(0.44, 0.08, 0.4, C.mahD, 0, 0.0, 0.2, { t: 0.002 })); dr.add(B(0.36, 0.03, 0.3, C.paper, 0, 0.03, 0.2, { t: 0.001 })); }
        dr.position.set(x, H - 0.11, -D / 2 + 0.04 + dz); g.add(dr);
        g.add(B(0.46, 0.1, 0.01, C.mahL, x, H - 0.11, D / 2 - 0.045, { t: 0.002 }));
      });
      if (o.bare) return g;
      const t = H + 0.004;
      // 책과 장부
      g.add(lyingBook(0.24, 0.045, 0.32, 0x3a2a22, -0.62, t, -0.22, 0.1), lyingBook(0.22, 0.04, 0.3, 0x5a2a22, -0.62, t + 0.045, -0.22, -0.05));
      g.add(lyingBook(0.3, 0.05, 0.4, 0x2a3a2a, -0.25, t, -0.25, 0.04), lyingBook(0.29, 0.04, 0.39, 0x4a3a2a, -0.25, t + 0.05, -0.25, -0.03));
      // 잉크병과 펜
      g.add(lathe([[0.03, 0], [0.032, 0.05], [0.012, 0.07], [0.01, 0.085]], 0x1a2a3a, 0.08, t, -0.3, { seg: 12, t: 0.0015 }), Y(0.011, 0.011, 0.01, C.black, 0.08, t + 0.09, -0.3));
      g.add(B(0.2, 0.012, 0.06, C.ormolu, 0.08, t + 0.006, -0.2, { t: 0.001 }), Y(0.003, 0.002, 0.16, C.black, 0.08, t + 0.016, -0.2, { rz: PI / 2, ink: false }));
      // 우표 상자
      const sb = stampBoxG(false); sb.position.set(0.28, t, -0.28); g.add(sb);
      // 메릴랜드 봉지들 + 파이프들
      [[0.25, 0.05, 0.2], [0.33, 0.1, -0.3], [0.31, 0.16, 0.6]].forEach(([x, z, ry], i) => { if (o.missing && i === 1) { g.add(B(0.056, 0.0008, 0.056, 0x4a6a4a, x, t + 0.0005, z, { ink: false, ry })); return; } const p = packetG({ simple: true }); p.position.set(x, t, z); p.rotation.y = ry; g.add(p); });
      const p1 = pipeG(); p1.position.set(0.12, t, 0.12); p1.rotation.y = 0.5; g.add(p1);
      const p2 = pipeG(); p2.position.set(0.0, t, 0.2); p2.rotation.y = 2.6; p2.rotation.z = -PI / 2; p2.position.y = t + 0.016; g.add(p2);
      // 전화기
      const tel = telephoneG(false); tel.position.set(0.6, t, -0.25); tel.rotation.y = -0.4; g.add(tel);
      // 흩어진 종이와 단검
      [[-0.32, 0.22, 0.2], [-0.15, 0.27, -0.3], [-0.4, 0.3, 0.6]].forEach(([x, z, ry], i) => g.add(B(0.21, 0.001, 0.27, i % 2 ? C.paper : C.white, x, t + 0.001 + i * 0.001, z, { t: 0.0006, ry })));
      const pg = poignardG(); pg.position.set(-0.22, t + 0.004, 0.24); pg.rotation.y = 0.9; g.add(pg);
      // 끝에 세운 공책, 끝의 금빛 머리 마개 유리병
      const nb = notebookG(!!o.written); nb.position.set(-0.78, t, 0.1); nb.rotation.y = PI / 2 - 0.2; g.add(nb);
      const cf = carafeG(false); cf.position.set(0.74, t, 0.25); g.add(cf);
      // 탁상 전등(고증)
      g.add(lathe([[0.07, 0], [0.07, 0.015], [0.02, 0.03], [0.012, 0.32]], C.brass, -0.6, t, 0.25, { seg: 14, t: 0.002 }));
      g.add(lathe([[0.03, 0], [0.12, 0.08], [0.13, 0.1]], T.mat(0x2f5a3a, { transparent: true, opacity: 0.92, side: THREE.DoubleSide }), -0.6, t + 0.38, 0.25, { seg: 18, rx: PI, t: 0.002 }));
      if (o.lit) g.add(T.glow(0xffe2a0, 0.04, 0.04, 0.04, -0.6, t + 0.3, 0.25));
      return g;
    },
  });

  R('desk-armchair', {
    name: '책상 안락의자(카브리올레)', room: '라마르틴 저택 서재 / 경찰청 프라스빌 사무실', kind: 'floor', size: [0.62, 0.95, 0.6],
    desc: '고증 추정: 루이 16세풍 마호가니 책상용 안락의자 — 둥근 등받이(cabriolet), 홈 새긴 다리, 적갈 가죽 좌판과 등판, 놋쇠 징. 원작 III: 도브레크는 등을 창 쪽으로 두고 앉아 거울에 얼굴이 비쳤다. 앞면(+z)이 앉는 사람이 보는 쪽.',
    build: () => {
      const g = grp(); const sh = 0.46;
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(fluteLeg(sh - 0.05, 0.022, C.mah, a * 0.24, 0, b * 0.22))));
      g.add(Y(0.29, 0.28, 0.07, C.mah, 0, sh - 0.025, 0, { seg: 24, t: 0.003, s: [1, 1, 0.92] }), Y(0.275, 0.27, 0.05, C.leatherR, 0, sh + 0.03, 0.01, { seg: 24, t: 0.003, s: [1, 1, 0.92] }));
      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.38, 20, 1, true, PI * 0.15, PI * 0.7), T.mat(C.leatherR, { side: THREE.DoubleSide }));
      back.position.set(0, sh + 0.25, 0.02); back.rotation.y = PI; back.scale.set(1, 1, 0.92); g.add(back);
      g.add(tor(0.29, 0.016, C.mah, 0, sh + 0.44, 0.02, { rx: PI / 2, arc: PI * 0.7, s: [1, 0.92, 1] }));
      g.children[g.children.length - 1].rotation.z = PI * 1.15;
      [-1, 1].forEach((a) => { g.add(B(0.035, 0.26, 0.035, C.mah, a * 0.27, sh + 0.13, 0.12, { t: 0.002 })); g.add(B(0.05, 0.03, 0.3, C.mah, a * 0.27, sh + 0.26, 0.0, { t: 0.002 })); });
      return g;
    },
  });

  R('bergere', {
    name: '루이 16세풍 베르제르 안락의자', room: '라마르틴 저택 서재 / 니스 호텔 129호 / 경찰청', kind: 'floor', size: [0.72, 0.98, 0.72],
    desc: '원작 III: 새벽 4시의 의원 랑주루가 도브레크의 목을 졸라 안락의자에 넘어뜨렸다. 원작 X: 129호 연결문 커튼 바로 앞의 안락의자 — 그 오른쪽 위로 리볼버 두 자루가 나타났다. 고증 추정: 루이 16세풍 베르제르(닫힌 팔걸이, 쿠션), 금칠 또는 회백 칠 틀. 상태: o.col 천 색(기본 서재의 바랜 적색), o.frame 틀 색.',
    build: (o = {}) => {
      const g = grp(); const fab = o.col || 0x7a3a34, fr = o.frame || C.mah, sh = 0.43;
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(fluteLeg(0.26, 0.026, fr, a * 0.3, 0, b * 0.28))));
      g.add(B(0.68, 0.12, 0.66, fr, 0, 0.32, 0, { t: 0.004 }), B(0.6, 0.1, 0.58, fab, 0, sh, 0.02, { t: 0.003 }));
      g.add(ext(shape([[-0.34, 0], [0.34, 0], [0.33, 0.42], [0.18, 0.54], [0, 0.57], [-0.18, 0.54], [-0.33, 0.42]]), 0.07, fr, 0, 0.38 + 0.285, -0.3, { t: 0.004 }));
      g.add(ext(shape([[-0.3, 0], [0.3, 0], [0.29, 0.38], [0.16, 0.48], [0, 0.5], [-0.16, 0.48], [-0.29, 0.38]]), 0.05, fab, 0, 0.42 + 0.25, -0.25, { t: 0.003 }));
      [-1, 1].forEach((a) => { g.add(B(0.07, 0.24, 0.56, fab, a * 0.3, 0.5, -0.02, { t: 0.003 })); g.add(B(0.08, 0.04, 0.58, fr, a * 0.3, 0.63, -0.02, { t: 0.003 })); g.add(B(0.06, 0.24, 0.06, fr, a * 0.3, 0.5, 0.3, { t: 0.002 })); });
      return g;
    },
  });

  R('study-carpet', {
    name: '서재의 동양 카펫', room: '라마르틴 저택 서재', kind: 'floor', size: [4.0, 0.01, 3.0],
    desc: '원작 VII: 납치 직후 카펫(tapis) 위에 도브레크의 대구경 권총이 떨어져 있었다. 원작 XIII: 의안이 양탄자 위를 굴러 벽난로 쪽으로. 고증 추정: 4.0×3.0m 페르시아풍 양모 카펫, 짙은 적색 바탕·남색 테·가운데 메달리온.',
    build: () => rug('study', 4.0, 3.0, 0x6a1e22, (c, W, H) => {
      borderRug(c, W, H, '#6a1e22', '#2a3450', '#c49a3a');
      c.fillStyle = '#2a3450'; c.beginPath(); c.ellipse(W / 2, H / 2, 46, 34, 0, 0, 7); c.fill(); c.fillStyle = '#c49a3a'; c.beginPath(); c.ellipse(W / 2, H / 2, 18, 12, 0, 0, 7); c.fill();
      const r = rnd(12); for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(196,154,58,.5)'; c.fillRect(28 + r() * (W - 56), 28 + r() * (H - 56), 4, 4); }
    }),
  });

  R('round-window', {
    name: '둥근 머리 창·덧창·반원 채광창', room: '라마르틴 저택 서재', kind: 'wall', size: [1.42, 2.56, 0.14],
    desc: '원작 III: 서재 창은 집 뒤편 정원 쪽, 둥근 창(rondes) — 덧창(volets)이 닫혀 있어도 위의 반원형 채광창(imposte en demi-cercle)이 비어 있어 안을 볼 수 있다(소리는 안 들림). 빅투아르 방 발코니에서 줄사다리로 이 높이까지 내려온다. 고증 추정: 폭 1.2m, 창턱 0.8, 사각 부분 높이 1.8m + 반지름 0.6m 반원 채광창(부채살 창살), 안쪽 접이식 나무 덧창(마호가니색 칠). 상태: o.shutters(기본 켜짐) 덧창 닫힘, o.open 창짝 열림, o.night 밤 정원.',
    build: (o = {}) => {
      const g = grp(); const W = 1.2, y0 = 0.8, Hs = 1.8, r = W / 2, yc = y0 + Hs, cw = C.mahL;
      g.add(B(0.11, Hs, 0.08, cw, -W / 2 - 0.055, y0 + Hs / 2, 0.04, { t: 0.003 }), B(0.11, Hs, 0.08, cw, W / 2 + 0.055, y0 + Hs / 2, 0.04, { t: 0.003 }), B(W + 0.22, 0.05, 0.14, cw, 0, y0 - 0.025, 0.07, { t: 0.003 }));
      g.add(tor(r + 0.055, 0.055, cw, 0, yc, 0.04, { arc: PI, rs: 4, ts: 20, s: [1, 1, 0.75] }));
      const sky = tx(o.night === false ? 'garden-day' : 'garden-night', 128, 160, (c, w, h) => { c.fillStyle = o.night === false ? '#9aaab0' : '#1a2228'; c.fillRect(0, 0, w, h); c.fillStyle = o.night === false ? '#4a5a3a' : '#0e1612'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(i * 22, h * 0.7, 26, 0, 7); c.fill(); } });
      const fan = new THREE.Mesh(new THREE.CircleGeometry(r, 20, 0, PI), tmat(o.night === false ? 'garden-day' : 'garden-night', sky)); fan.position.set(0, yc, 0.005); g.add(fan);
      for (let i = 1; i < 5; i++) g.add(B(r, 0.018, 0.02, cw, Math.cos(i * PI / 5) * r / 2, yc + Math.sin(i * PI / 5) * r / 2, 0.02, { rz: i * PI / 5, t: 0.0015 }));
      g.add(B(W, 0.04, 0.04, cw, 0, yc, 0.03, { t: 0.002 }));
      g.add(plane(W, Hs, tmat(o.night === false ? 'garden-day' : 'garden-night', sky), 0, y0 + Hs / 2, 0.005));
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, Hs, 0.01, GLASS, -a * W / 4, 0, 0, { ink: false }));
        [-a * 0.02, -a * (W / 2 - 0.02)].forEach((x) => lf.add(B(0.04, Hs, 0.04, cw, x, 0, 0, { t: 0.002 })));
        [-Hs / 2 + 0.03, -Hs / 6, Hs / 6, Hs / 2 - 0.02].forEach((yy) => lf.add(B(W / 2, 0.03, 0.035, cw, -a * W / 4, yy, 0, { t: 0.002 })));
        const h = grp(lf); h.position.set(a * W / 2, y0 + Hs / 2, 0.05); if (o.open) h.rotation.y = a * 1.2; g.add(h);
        // 안쪽 덧창(두 쪽씩 접힘)
        const sh = grp(B(W / 2 - 0.01, Hs - 0.04, 0.025, C.mah, -a * (W / 4), 0, 0, { t: 0.002 }));
        [Hs / 4, -Hs / 4].forEach((yy) => sh.add(B(W / 2 - 0.1, Hs / 2 - 0.14, 0.01, C.mahD, -a * W / 4, yy, 0.016, { t: 0.0015 })));
        const sp = grp(sh); sp.position.set(a * W / 2, y0 + Hs / 2, 0.11);
        if (o.shutters === false) { sp.rotation.y = a * 1.55; sp.position.x = a * (W / 2 + 0.04); }
        g.add(sp);
      });
      if (o.shutters !== false) g.add(B(0.02, 0.24, 0.02, C.iron, 0, y0 + Hs / 2, 0.13, { t: 0.0015 }));
      return g;
    },
  });

  R('study-fireplace', {
    name: '서재 벽난로와 위 거울', room: '라마르틴 저택 서재', kind: 'wall', size: [1.6, 2.86, 0.6],
    desc: '원작 III: 서재의 거울(glace)이 등을 돌린 도브레크의 얼굴을 비췄다(채광창에서 본 무성 장면). 원작 VII: 납치 때 총알 하나가 벽난로 위 거울(glace de la cheminée)을 깼다. 원작 XIII: 의안이 벽난로(salamandre) 쪽으로 굴러감. 고증 추정: 카라라 대리석 루이 15세풍 곡선 벽난로(폭 1.5·높이 1.15m), 무쇠 석탄 화격자, 위에 금테 거울(1.4×1.6m), 선반 위 금동 탁상시계. 상태: o.broken 거울에 총알 구멍과 금, o.fire 불 켜짐, o.clock=false 면 시계 없음.',
    build: (o = {}) => {
      const g = grp(); const W = 1.5, H = 1.15, D = 0.4, m = C.marble;
      g.add(B(W + 0.1, 0.05, D + 0.05, m, 0, H - 0.025, (D + 0.05) / 2, { t: 0.004 }));
      g.add(ext(shape([[-W / 2, 0], [W / 2, 0], [W / 2, 0.24], [0.45, 0.3], [0.2, 0.22], [0, 0.26], [-0.2, 0.22], [-0.45, 0.3], [-W / 2, 0.24]]), 0.06, m, 0, H - 0.2, D - 0.03, { t: 0.004 }));
      [-1, 1].forEach((a) => g.add(ext(shape([[0, 0], [0.2, 0], [0.18, 0.5], [0.22, 0.9], [0.2, H - 0.05], [0, H - 0.05]]), D - 0.04, m, a * (W / 2 - 0.1), (H - 0.05) / 2, (D - 0.04) / 2 + 0.02, { t: 0.004, ry: a > 0 ? PI : 0 })));
      g.add(B(W - 0.4, H - 0.3, 0.04, 0x141210, 0, (H - 0.3) / 2, 0.02, { ink: false }));
      g.add(B(0.6, 0.2, 0.25, C.iron, 0, 0.16, D * 0.5, { t: 0.002 }));
      if (o.fire) { const f = G.PropLib.fire({ w: 0.5, d: 0.18, h: 0.42, kind: 'wood', back: 0.15, gw: 0.9, gh: 0.75, seed: 12 }); f.position.set(0, 0.26, D * 0.5); g.add(f); } else g.add(B(0.5, 0.06, 0.18, 0x1e1e1e, 0, 0.25, D * 0.5, { ink: false }));
      g.add(B(W + 0.2, 0.03, 0.6, m, 0, 0.015, 0.3, { t: 0.003 }));
      // 거울
      const my = H + 0.85;
      g.add(B(1.4, 1.65, 0.05, C.gilt, 0, my, 0.025, { t: 0.003 }), B(1.26, 1.5, 0.01, MIRROR, 0, my, 0.055, { ink: false }));
      g.add(ext(shape([[-0.7, 0], [0.7, 0], [0.5, 0.1], [0.2, 0.08], [0, 0.16], [-0.2, 0.08], [-0.5, 0.1]]), 0.05, C.gilt, 0, my + 0.86, 0.03, { t: 0.003 }));
      if (o.broken) {
        const cr = tx('crack', 128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(30,30,30,.85)'; c.lineWidth = 1.5; const r = rnd(3); for (let i = 0; i < 12; i++) { const a = r() * 7; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + Math.cos(a) * (30 + r() * 34), h / 2 + Math.sin(a) * (30 + r() * 34)); c.stroke(); } c.fillStyle = '#111'; c.beginPath(); c.arc(w / 2, h / 2, 4, 0, 7); c.fill(); });
        g.add(plane(0.5, 0.5, amat('crack', cr), 0.25, my + 0.2, 0.062));
      }
      if (o.clock !== false) {
        g.add(B(0.3, 0.04, 0.14, C.ormolu, 0, H + 0.02, 0.2, { t: 0.002 }), B(0.2, 0.26, 0.12, C.ormolu, 0, H + 0.17, 0.2, { t: 0.002 }));
        g.add(Y(0.06, 0.06, 0.01, C.porcelain, 0, H + 0.2, 0.265, { rx: PI / 2, t: 0.001 }), S(0.035, C.ormolu, 0, H + 0.33, 0.2));
      }
      return g;
    },
  });

  R('glass-partition', {
    name: '유리 칸막이와 벨벳 커튼', room: '라마르틴 저택 서재', kind: 'wall', size: [2.6, 3.12, 0.12],
    desc: '원작 II: 식당과 서재 사이 유리 칸막이(baie vitrée, 유리창살)와 그것을 가리는 벨벳 커튼(rideau de velours) — 식당 쪽. 뤼팽은 이 커튼 뒤에 숨었다가 "9 — 8 = 1"로 들켰다(도브레크가 커튼을 툭툭 침). 원작 VII: 가면 4인이 식당에 숨어 있었다. 고증 추정: 폭 2.4·높이 3.0m 마호가니 창살 유리벽, 가운데 두 짝 유리문, 석류색 벨벳 `#5a1e24`. 상태: o.open 이면 커튼이 걷혀 식당이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 2.4, H = 3.0, cw = C.mah;
      g.add(B(W + 0.2, 0.12, 0.1, cw, 0, H + 0.06, 0.05, { t: 0.004 }), B(0.1, H, 0.1, cw, -W / 2 - 0.05, H / 2, 0.05, { t: 0.004 }), B(0.1, H, 0.1, cw, W / 2 + 0.05, H / 2, 0.05, { t: 0.004 }));
      g.add(B(W, 0.8, 0.06, cw, 0, 0.4, 0.06, { t: 0.004 }));
      for (let i = 0; i < 4; i++) g.add(B(W / 4 - 0.1, 0.5, 0.012, C.mahL, -W / 2 + W / 8 + i * W / 4, 0.42, 0.095, { t: 0.0015 }));
      g.add(B(W, 2.2, 0.01, GLASS, 0, 1.9, 0.07, { ink: false }));
      for (let i = 1; i < 6; i++) g.add(B(0.035, 2.2, 0.04, cw, -W / 2 + i * W / 6, 1.9, 0.075, { t: 0.0015 }));
      [1.35, 2.1].forEach((y) => g.add(B(W, 0.035, 0.04, cw, 0, y, 0.075, { t: 0.0015 })));
      g.add(B(0.02, 0.14, 0.03, C.brass, -0.03, 1.15, 0.11, { t: 0.001 }), B(0.02, 0.14, 0.03, C.brass, 0.03, 1.15, 0.11, { t: 0.001 }));
      if (o.open) {
        [-1, 1].forEach((a) => g.add(drape(0.32, 2.2, C.velvet, 4, a * (W / 2 - 0.16), 1.9, 0.015, { col2: 0x4a161c })));
        const din = tx('dining-beyond', 128, 96, (c, w, h) => { c.fillStyle = '#4a3a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a4a2e'; c.fillRect(0, 0, w, h * 0.6); c.fillStyle = '#d8d0c0'; c.fillRect(w * 0.2, h * 0.2, 18, 30); c.fillRect(w * 0.7, h * 0.2, 18, 30); c.fillStyle = '#2a1a10'; c.fillRect(w * 0.3, h * 0.65, w * 0.4, 10); });
        g.add(plane(W - 0.64, 2.2, tmat('dining-beyond', din), 0, 1.9, 0.005));
      } else g.add(drape(W, 2.2, C.velvet, 14, 0, 1.9, 0.015, { col2: 0x4a161c }));
      return g;
    },
  });

  R('study-bookcase', {
    name: '마호가니 서가', room: '라마르틴 저택 서재', kind: 'wall', size: [1.6, 2.5, 0.42],
    desc: '원작 II: 프라스빌의 부하 넷이 서가(bibliothèque)의 책을 한 권씩 빼서 흔들고 제본 안쪽(l’intérieur des reliures)까지 확인했다 — 빈손. 원작 IX: 뤼팽의 "마리" 가설 중 하나가 책 제목. 고증 추정: 제2제정기 마호가니 서가(1.6×2.5m, 깊이 0.42), 아래 문 달린 장(0.9m), 위 열린 선반 4단에 송아지 가죽 제본 책, 금동 테. 상태: o.searched 이면 책 몇 권이 비스듬히 빠져 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.6, H = 2.5, D = 0.42, D2 = 0.32;
      g.add(B(W, 0.9, D, C.mah, 0, 0.45, D / 2, { t: 0.004 }), B(W + 0.04, 0.04, D + 0.03, C.mahL, 0, 0.92, (D + 0.03) / 2, { t: 0.003 }));
      [-1, 1].forEach((a) => { g.add(B(W / 2 - 0.08, 0.72, 0.015, C.mahL, a * W / 4, 0.46, D + 0.008, { t: 0.002 })); g.add(B(0.015, 0.06, 0.02, C.ormolu, a * 0.05, 0.5, D + 0.02, { t: 0.001 })); });
      g.add(B(W, H - 0.94, 0.02, C.mahD, 0, (H + 0.94) / 2, 0.01, { t: 0.003 }));
      [-1, 1].forEach((a) => g.add(B(0.05, H - 0.94, D2, C.mah, a * (W / 2 - 0.025), (H + 0.94) / 2, D2 / 2, { t: 0.003 })));
      g.add(B(W + 0.06, 0.1, D2 + 0.06, C.mah, 0, H - 0.05, (D2 + 0.06) / 2, { t: 0.004 }), B(W + 0.07, 0.015, D2 + 0.07, C.ormolu, 0, H - 0.1, (D2 + 0.07) / 2, { ink: false }));
      const pal = ['#5a2a1e', '#3a2a1a', '#6a4a2a', '#2a3a2a', '#4a1e1e', '#7a5a32'];
      const sp = tx('lib-spines', 256, 64, (c, w, h) => { const r = rnd(77); let x = 0; while (x < w) { const bw = 7 + Math.floor(r() * 9), bh = h * (0.75 + r() * 0.25); c.fillStyle = pal[Math.floor(r() * pal.length)]; c.fillRect(x, h - bh, bw - 1, bh); c.fillStyle = 'rgba(201,164,74,.85)'; c.fillRect(x + 1, h - bh + 5, bw - 3, 2); c.fillRect(x + 1, h - 10, bw - 3, 2); c.fillRect(x + 2, h - bh + 12, bw - 5, 6); x += bw; } });
      for (let i = 0; i < 4; i++) {
        const y = 0.96 + i * 0.37;
        g.add(B(W - 0.1, 0.025, D2 - 0.02, C.mah, 0, y, D2 / 2, { t: 0.002 }));
        g.add(B(W - 0.12, 0.28, 0.2, 0x3a2418, 0, y + 0.155, 0.13, { ink: false }));
        g.add(plane(W - 0.12, 0.3, tmat('lib-spines', sp), 0, y + 0.165, 0.232));
      }
      if (o.searched) [[-0.4, 1.33], [0.2, 1.7], [0.5, 1.33]].forEach(([x, y], i) => g.add(bookG(0.04, 0.26, 0.2, [0x5a2a1e, 0x2a3a2a, 0x6a4a2a][i], x, y + 0.015, 0.3, { rz: 0.2, rx: 0.35 })));
      return g;
    },
  });

  R('rotary-switch', {
    name: '회전식 전등 스위치', room: '라마르틴 저택 서재', kind: 'wall', size: [0.07, 0.07, 0.05],
    desc: '원작 VI: 전등 스위치(bouton de l’électricité). 원작 III: 뤼팽과 빅투아르는 전기 기구까지 뒤졌다. 고증 추정: 1900~1910년대 흰 도자기 둥근 몸체 위 놋쇠 덮개와 검은 에보나이트 손잡이(돌려 켬), 높이 1.4m. 상태: o.on 이면 손잡이가 90° 돌아간다.',
    build: (o = {}) => {
      const g = grp(); const y = 1.4;
      g.add(Y(0.034, 0.035, 0.016, C.porcelain, 0, y, 0.008, { rx: PI / 2, t: 0.0015 }), Y(0.028, 0.03, 0.02, C.brass, 0, y, 0.026, { rx: PI / 2, t: 0.0015 }));
      const k = grp(B(0.04, 0.012, 0.014, C.black, 0, 0, 0, { t: 0.001 }), B(0.004, 0.004, 0.002, C.white, 0.015, 0, 0.008, { ink: false }));
      k.position.set(0, y, 0.043); k.rotation.z = o.on ? PI / 2 : 0; g.add(k);
      return g;
    },
  });

  R('gueridon', {
    name: '원형 소탁자(게리동)', room: '라마르틴 저택 서재 / 니스 호텔 129호', kind: 'floor', size: [0.66, 0.76, 0.66],
    desc: '원작 X: 129호의 원형 소탁자(guéridon) — "De quoi lire, de quoi écrire, de quoi fumer, de quoi manger"(설탕절임 과일 포함). 도브레크는 "sur ce petit guéridon"이라며 조롱했고, 점심 전에 물건을 모두 벽난로 선반으로 옮겼다. 서재에서는 술병 세트를 올려 둔다(고증). 고증 추정: 루이 16세풍 지름 0.65m, 높이 0.72m, 흰 대리석 상판과 놋쇠 갤러리, 홈 새긴 다리 넷과 아래 선반. 상태: o.items 이면 읽을 것·쓸 것·피울 것(파이프와 노란 봉지)·먹을 것, 기본(또는 o.cleared)은 빈 탁자.',
    build: (o = {}) => {
      const g = grp(); const r = 0.32, H = 0.72;
      g.add(Y(r, r, 0.03, C.marble, 0, H - 0.015, 0, { seg: 28, t: 0.003 }), tor(r, 0.006, C.brass, 0, H + 0.02, 0, { rx: PI / 2, ts: 32, ink: false }));
      for (let i = 0; i < 16; i++) g.add(B(0.004, 0.03, 0.004, C.brass, Math.cos(i * PI / 8) * r, H + 0.005, Math.sin(i * PI / 8) * r, { ink: false }));
      g.add(Y(r - 0.02, r - 0.02, 0.07, C.mah, 0, H - 0.065, 0, { seg: 28, t: 0.003 }));
      for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; g.add(fluteLeg(H - 0.1, 0.022, C.mah, Math.cos(a) * (r - 0.06), 0, Math.sin(a) * (r - 0.06))); }
      g.add(Y(r - 0.06, r - 0.06, 0.02, C.mah, 0, 0.18, 0, { seg: 24, t: 0.002 }));
      if (o.items) {
        const t = H + 0.001;
        g.add(lyingBook(0.13, 0.025, 0.19, 0x8a6a3a, -0.12, t, -0.08, 0.3));
        g.add(B(0.22, 0.02, 0.16, C.leather, 0.1, t + 0.01, -0.12, { t: 0.002 }), Y(0.003, 0.003, 0.14, C.black, 0.1, t + 0.023, -0.1, { rz: PI / 2, ry: 0.4, ink: false }));
        const pk = packetG({}); pk.position.set(0.15, t, 0.1); pk.rotation.y = 0.3; g.add(pk);
        const pp = pipeG(); pp.position.set(0.02, t, 0.14); pp.rotation.y = -0.6; g.add(pp);
        g.add(B(0.14, 0.035, 0.1, 0xd8c8a0, -0.14, t + 0.0175, 0.12, { t: 0.002 }));
        for (let i = 0; i < 5; i++) g.add(S(0.012, [0xc04a2a, 0x6a9a3a, 0xd8a02a][i % 3], -0.17 + i * 0.016, t + 0.04, 0.12, { ink: false }));
      }
      return g;
    },
  });

  // ---- 서재의 손 소품 ----
  const marq = () => tx('boulle', 128, 96, (c, w, h) => { c.fillStyle = '#1e1612'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b8923e'; c.lineWidth = 2; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.ellipse(w / 2, h / 2, 30, 20, 0, 0, 7); c.stroke(); for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(w / 2 + Math.cos(i * PI / 2) * 40, h / 2 + Math.sin(i * PI / 2) * 28, 5, 0, 7); c.stroke(); } });
  function carafon(x, y, z, open) {
    const g = grp(B(0.06, 0.15, 0.06, CRYSTAL, 0, 0.075, 0, { t: 0.001 }), Y(0.012, 0.022, 0.03, CRYSTAL, 0, 0.165, 0, { ink: false }), B(0.062, 0.008, 0.062, C.gilt, 0, 0.13, 0, { ink: false }));
    g.add(Y(0.025, 0.025, 0.1, T.mat(0x9a6a2a, { transparent: true, opacity: 0.5 }), 0, 0.05, 0, { ink: false, seg: 4 }));
    const st = S(0.016, CRYSTAL, 0, 0, 0, { t: 0.0008 }); st.add(B(0.006, 0.02, 0.006, C.gilt, 0, -0.015, 0, { ink: false }));
    if (open) st.position.set(0.05, -y + 0.016, 0.05); else st.position.set(0, 0.195, 0);
    g.add(st); g.position.set(x, y, z); return g;
  }
  R('cave-a-liqueur', {
    name: '오래된 술병 세트(병 4·마개 4)', room: '라마르틴 저택 서재', kind: 'hand', size: [0.36, 0.28, 0.27],
    desc: '원작 II: "cave à liqueur ancienne" — 오래된 술병 세트, 병 4개와 마개 4개. 프라스빌이 마개를 하나씩 뽑아 살폈다(마개 수색의 헛걸음). 고증 추정: 나폴레옹 3세 시대 흑단 칠 상자(34×25×27cm)에 놋쇠 불(Boulle) 상감, 뚜껑과 앞판이 열리면 금테 두른 사각 크리스털 병 넷과 작은 잔 여덟. 상태: o.open 뚜껑·앞판 열림, o.unstoppered 마개 넷을 뽑아 옆에 둠(o.open 포함).',
    build: (o = {}) => {
      const g = grp(); const W = 0.34, H = 0.27, D = 0.25, open = o.open || o.unstoppered, m = tmat('boulle', marq());
      g.add(B(W, 0.025, D, 0x1e1612, 0, 0.0125, 0, { t: 0.002 }));
      [-1, 1].forEach((a) => { g.add(B(0.012, H - 0.04, D, 0x1e1612, a * (W / 2 - 0.006), H / 2, 0, { t: 0.002 })); g.add(plane(D - 0.02, H - 0.06, m, a * (W / 2 + 0.0005), H / 2, 0, { ry: a * PI / 2 })); });
      g.add(B(W, H - 0.04, 0.012, 0x1e1612, 0, H / 2, -D / 2 + 0.006, { t: 0.002 }));
      const lid = grp(B(W + 0.01, 0.025, D + 0.01, 0x1e1612, 0, 0.0125, D / 2, { t: 0.002 }), flat(W - 0.02, D - 0.02, m, 0, 0.026, D / 2));
      lid.position.set(0, H - 0.025, -D / 2); if (open) lid.rotation.x = -1.8; g.add(lid);
      const fr = grp(B(W - 0.02, H - 0.05, 0.012, 0x1e1612, 0, (H - 0.05) / 2, 0, { t: 0.002 }), plane(W - 0.05, H - 0.08, m, 0, (H - 0.05) / 2, 0.0065));
      fr.position.set(0, 0.025, D / 2 - 0.006); if (open) fr.rotation.x = PI / 2; g.add(fr);
      [[-0.075, -0.05], [0.075, -0.05], [-0.075, 0.06], [0.075, 0.06]].forEach(([x, z]) => g.add(carafon(x, 0.025, z, !!o.unstoppered)));
      for (let i = 0; i < 8; i++) g.add(lathe([[0.01, 0], [0.004, 0.005], [0.004, 0.025], [0.012, 0.045]], CRYSTAL, -0.14 + (i % 2) * 0.28, 0.03 + Math.floor(i / 2) * 0.0 + 0.0, -0.09 + Math.floor(i / 2) * 0.06, { seg: 10, ink: false }));
      return g;
    },
  });

  R('tobacco-vase', {
    name: '담배 봉지를 말리는 화병', room: '라마르틴 저택 서재', kind: 'hand', size: [0.18, 0.26, 0.18],
    desc: '원작 II: 도브레크는 화병(vase)에 담배 여러 봉지를 넣어 말리다가, 그중 메릴랜드 봉지 하나를 골라 띠를 찢어 해포석 파이프를 채웠다. 원작 X: 그 장면이 정답 장면의 복선. 고증 추정: 높이 22cm 청화 자기 화병(서재 벽난로 선반), 띠를 뜯은 노란 봉지 셋을 꽂아 말림.',
    build: () => {
      const g = grp(lathe([[0.05, 0], [0.065, 0.02], [0.09, 0.09], [0.08, 0.17], [0.06, 0.2], [0.07, 0.22]], C.porcelain, 0, 0, 0, { seg: 20, t: 0.002 }));
      const bl = tx('vase-blue', 128, 64, (c, w, h) => { c.fillStyle = '#f2efe6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a4a8a'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(10 + i * 22, h / 2, 9, 0, 7); c.stroke(); } c.fillStyle = '#2a4a8a'; c.fillRect(0, 4, w, 4); c.fillRect(0, h - 8, w, 4); });
      g.add(M(new THREE.CylinderGeometry(0.0905, 0.0905, 0.06, 20, 1, true), tmat('vase-blue', bl), 0, 0.1, 0, { ink: false }));
      [[0, 0.2, 0], [0.03, 0.19, 0.4], [-0.03, 0.19, -0.45]].forEach(([x, y, rz], i) => { const p = packetG({ simple: true }); p.rotation.set(0.2 * (i - 1), i, rz); p.position.set(x, y - 0.01, (i - 1) * 0.02); p.scale.set(0.9, 1.1, 0.9); g.add(p); });
      return g;
    },
  });

  R('maryland-packet', {
    name: '노란 메릴랜드 담배 봉지(국가 봉인 띠)', room: '라마르틴 저택 서재 / 니스 호텔 129호', kind: 'hand', size: [0.057, 0.056, 0.057],
    desc: '원작 X·XI: 뜯지 않은 노란 담배 봉지(paquet jaune, non entamé) — 노란 종이로 싼 작은 정육면체("ce petit cube inoffensif"), 국가가 붙인 띠(bande): "apposée, collée, cachetée, timbrée, datée par l’État, sous le contrôle des Contributions Indirectes". 도브레크는 띠를 눌러 느슨하게 벗기고 종이를 펴 담뱃잎 속에 마개를 묻은 뒤 원상 복구했다. 프라스빌은 "열 번은 만졌다". 고증 추정: 40g 봉지 5.5cm 정육면체, 띠에 "MANUFACTURES DE L’ÉTAT / MARYLAND — 40 GR. / CONTRIBUTIONS INDIRECTES", 붉은 봉인과 날짜 도장. 상태: o.torn 이면 띠를 찢고 노란 종이를 펼쳐 담뱃잎 더미가 드러남, o.stopper(o.torn과 함께) 담뱃잎 사이에 수정 마개.',
    build: (o = {}) => packetG({ torn: !!o.torn, stopper: !!o.stopper }),
  });

  R('stamp-box', {
    name: '우표 상자(고무 종이 띠 봉인)', room: '라마르틴 저택 서재', kind: 'hand', size: [0.104, 0.05, 0.075],
    desc: '원작 II: 작은 우표 상자 — 도브레크는 뚜껑에 좁은 고무 종이 띠(une petite bande de papier gommé)를 붙여 두어 누가 열면 안다. 프라스빌이 열어 띠가 끊어졌다. 고증 추정: 마호가니 상자 10×7×4.5cm, 금동 손잡이판, 앞뒤로 걸친 띠. 상태: o.broken 이면 띠가 끊겨 있다(수색이 들킴).',
    build: (o = {}) => stampBoxG(!!o.broken),
  });

  R('notebook-981', {
    name: '책상 끝에 세운 백지 공책 "9 — 8 = 1"', room: '라마르틴 저택 서재', kind: 'hand', size: [0.17, 0.22, 0.04],
    desc: '원작 II: 도브레크가 책상 끝에 세워 둔 흰 종이 공책에 "9 — 8 = 1"을 써 보인다 — 들어온 감시자 9명, 나간 8명, 하나가 남았다(커튼 뒤의 뤼팽). 고증 추정: 청색 판지 표지 학생 공책(17×22cm), 줄 친 종이. 비스듬히 세운 상태. 상태: o.blank 이면 글자 전의 빈 공책.',
    build: (o = {}) => notebookG(!o.blank),
  });

  R('meerschaum-pipe', {
    name: '해포석 파이프(호박 물부리)', room: '라마르틴 저택 서재 / 니스 호텔 129호', kind: 'hand', size: [0.14, 0.042, 0.034],
    desc: '원작 II: 도브레크의 해포석 파이프(pipe en écume)에 메릴랜드를 채움. 원작 X: 뤼팽이 벽난로 선반의 파이프 하나를 집어 호박(ambre) 물부리를 도브레크 입에 물리며 "Où est ton tabac ? Ton maryland préféré ?". 고증 추정: 길이 14cm, 꿀빛으로 익은 해포석 대통, 금동 고리, 호박 물부리.',
    build: () => { const g = pipeG(); g.position.x = 0.05; return grp(g); },
  });

  R('desk-telephone', {
    name: '수화기 둘인 탁상 전화기', room: '라마르틴 저택 서재 / 니스 호텔 129호', kind: 'hand', size: [0.26, 0.29, 0.17],
    desc: '원작 VI: "Daubrecq plaça les deux récepteurs à ses oreilles" — 수화기 둘을 양쪽 귀에 대는 탁상 전화. 교환양에게 "822.19"(경찰청 사무총장실)를 불러 뤼팽을 밀고했다. 뤼팽은 "565-34"로 아실에게. 고증 추정: 1900~1910년대 프랑스 탁상기 — 호두나무 받침, 니켈 기둥 위 송화기, 양쪽 갈고리에 아데르식 ‘회중시계’ 수화기. 니스 호텔 객실에도 쓴다. 상태: o.offhook 이면 오른쪽 수화기가 내려져 있다.',
    build: (o = {}) => telephoneG(!!o.offhook),
  });

  R('bell-poire', {
    name: '전기 초인종 누름단추(poire)', room: '라마르틴 저택 서재 / 니스 호텔 129호', kind: 'hand', size: [0.2, 0.04, 0.1],
    desc: '원작 II: 서재의 "poire d’une sonnerie électrique". 원작 X: 도브레크가 종을 울려 2인분 점심을 주문. 고증 추정: 배 모양 상아색 셀룰로이드 누름단추(길이 8cm)와 끝의 놋쇠 단추, 비단으로 감은 꼬인 줄.',
    build: () => {
      const g = grp(lathe([[0, 0], [0.012, 0.006], [0.02, 0.03], [0.018, 0.06], [0.008, 0.078], [0.006, 0.085]], C.ivory, 0, 0, 0, { seg: 16, t: 0.0012 }));
      g.add(Y(0.006, 0.006, 0.006, C.brass, 0, -0.002, 0, { ink: false }));
      const pr = grp(g); pr.rotation.z = PI / 2; pr.position.set(0.05, 0.02, 0);
      const out = grp(pr);
      for (let i = 0; i < 6; i++) out.add(Y(0.003, 0.003, 0.03, 0x7a2a24, -0.04 - i * 0.022, 0.004, Math.sin(i * 1.3) * 0.035, { rz: PI / 2, ry: Math.cos(i * 1.3) * 0.8, ink: false }));
      return out;
    },
  });

  R('gold-stopper-carafe', {
    name: '금빛 머리 마개를 꽂은 유리병', room: '라마르틴 저택 서재', kind: 'hand', size: [0.12, 0.3, 0.12],
    desc: '원작 III: 새벽 4시의 여인(클라리스)이 서재 탁자 끝 "carafe coiffée d’un bouchon à tête d’or"의 마개를 몰래 뽑아 보고 다시 꽂았다 — 그녀도 수정 마개를 찾고 있다. 고증 추정: 높이 25cm 크리스털 리큐어 병, 호박색 술, 금박 머리 마개. 상태: o.open 이면 마개를 뽑아 옆에 눕혀 둠.',
    build: (o = {}) => carafeG(!!o.open),
  });

  function poignardG() {
    const g = grp(); const blade = shape([[0, -0.012], [0.16, -0.003], [0.17, 0], [0.16, 0.003], [0, 0.012]]);
    g.add(ext(blade, 0.003, 0xc8ccd0, 0.085, 0.006, 0, { rx: PI / 2, t: 0.0008 }));
    g.add(B(0.006, 0.006, 0.06, C.brass, 0, 0.006, 0, { t: 0.0008 }));
    g.add(Y(0.008, 0.009, 0.085, C.ebony || 0x231c18, -0.045, 0.008, 0, { rz: PI / 2, t: 0.0008 }));
    g.add(S(0.011, C.brass, -0.092, 0.009, 0));
    return g;
  }
  R('poignard', {
    name: '종이 사이의 단검', room: '라마르틴 저택 서재', kind: 'hand', size: [0.28, 0.02, 0.06],
    desc: '원작 III: 여인이 책을 슬슬 밀어 흩어진 종이 사이의 단검(poignard)을 쥐고 도브레크의 목덜미를 노렸으나 손목을 잡혔다(도브레크는 놀라지도 않음). 수위: 깨끗한 물건으로만 만든다(설계서 0절). 고증 추정: 길이 28cm 양날 단검, 놋쇠 십자 날밑, 흑단 손잡이와 공 모양 머리.',
    build: () => poignardG(),
  });

  R('daubrecq-letter', {
    name: '프라스빌에게 보낸 도브레크의 편지', room: '라마르틴 저택 서재', kind: 'hand', size: [0.135, 0.002, 0.21],
    desc: '원작 II: 이 작품의 최대 복선 — "À portée de ta main, mon bon Prasville ! Tu l’as touché ! Un peu plus, et ça y était… Mais tu es trop bête… Pauvre France !… si je te pince sur le fait… je tire !" 서명 Daubrecq. 손 닿는 탁자 위 봉지(미끼)이자 몸에 지닌 눈(진짜) 양쪽으로 읽힌다. 고증 추정: 13.5×21cm 편지지, 굵은 필체, 접힌 자국.',
    build: () => leaf('daubrecq-letter', 0.135, 0.21, '#f2ece0', (c, w, h) => {
      c.strokeStyle = 'rgba(150,130,100,.35)'; c.beginPath(); c.moveTo(0, h / 3); c.lineTo(w, h / 3); c.moveTo(0, 2 * h / 3); c.lineTo(w, 2 * h / 3); c.stroke();
      textLines(c, ['À portée de ta main,', 'mon bon Prasville !', 'Tu l’as touché !', 'Un peu plus,', 'et ça y était…', 'Mais tu es trop bête…', 'Pauvre France !…', 'si je te pince', 'sur le fait… je tire !'], 18, 40, 35, 'italic 19px cursive', '#1e1a16', 'left');
      textLines(c, ['Daubrecq'], w - 30, h - 40, 0, 'italic bold 24px cursive', '#1e1a16', 'right');
    }, 0, 0, 0, { col: 0xf2ece0 }),
  });

  function spectaclesG(binocle) {
    const g = grp(); const lensY = 0.022;
    [-1, 1].forEach((a) => {
      g.add(tor(0.016, 0.0012, C.steel, a * 0.022, lensY, 0, { ts: 20, ink: false }));
      g.add(Y(0.0155, 0.0155, 0.003, SMOKE, a * 0.022, lensY, 0, { rx: PI / 2, ink: false, seg: 20 }));
      g.add(B(0.0015, 0.0015, 0.115, C.steel, a * 0.064, lensY + 0.004, -0.058, { ink: false, ry: a * -0.08 }));
      g.add(B(0.0015, 0.016, 0.0015, C.steel, a * 0.069, lensY - 0.004, -0.114, { ink: false }));
      g.add(B(0.006, 0.0015, 0.0015, C.steel, a * 0.04, lensY + 0.006, -0.001, { ink: false }));
    });
    g.add(tor(0.006, 0.0012, C.steel, 0, lensY + 0.004, 0, { arc: PI, ink: false }));
    if (binocle) {
      [-1, 1].forEach((a) => { g.add(Y(0.0145, 0.0145, 0.002, T.mat(0x0a0a0a), a * 0.021, lensY + 0.001, 0.008, { rx: PI / 2, ink: false, seg: 18, s: [1, 1, 0.85] })); g.add(tor(0.0148, 0.001, C.black, a * 0.021, lensY + 0.001, 0.009, { ink: false, s: [1, 0.85, 1] })); });
      g.add(tor(0.008, 0.0012, C.steel, 0, lensY + 0.009, 0.008, { arc: PI, ink: false }), Y(0.0008, 0.0008, 0.12, C.black, 0.03, 0.002, 0.05, { rx: 1.3, ink: false }));
    }
    return g;
  }
  R('daubrecq-spectacles', {
    name: '도브레크의 안경과 검은 코안경', room: '라마르틴 저택 서재 / 경찰청 프라스빌 사무실', kind: 'hand', size: [0.14, 0.06, 0.22],
    desc: '원작 II: "un binocle à verres noirs par dessus ses lunettes" — 눈이 몹시 지쳐 늘 안경 위에 검은 코안경. 원작 VI: 이중 장벽 때문에 뤼팽은 눈을 볼 수 없다. 원작 VIII: 고문실에서도 안경은 그대로. 원작 XIII: 코안경은 이미 없고 "grosses lunettes opaques"를 벗기자 의안. 고증 추정: 둥근 강철테 안경(렌즈 지름 3.2cm, 연기색 두꺼운 알) + 그 앞에 거는 검은 알 코안경(pince-nez)과 검은 끈. 다리를 편 채 놓인 상태. 상태: o.binocle(기본 켜짐)=false 면 안경만(XIII).',
    build: (o = {}) => spectaclesG(o.binocle !== false),
  });

  R('blackmail-tribute', {
    name: '1000프랑 지폐 30장과 진주 목걸이', room: '라마르틴 저택 서재', kind: 'hand', size: [0.25, 0.03, 0.15],
    desc: '원작 III: 새벽 4시 의원 랑주루가 지갑에서 1000프랑 지폐 30장을 내주고, 알뷔펙스 후작은 진주 목걸이를 바쳤다 — 도브레크는 공갈범. 원작 IV: 레바흐는 2만 프랑. 고증 추정: 1910년대 방크 드 프랑스 1000프랑권(청·분홍, 약 23×13cm) 30장을 핀으로 묶은 다발, 3줄 진주 목걸이와 금 걸쇠.',
    build: () => {
      const g = grp();
      const note = tx('billet-1000', 310, 162, (c, w, h) => { c.fillStyle = '#c8d0e0'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(200,120,140,.5)'; c.fillRect(0, h * 0.3, w, h * 0.4); c.strokeStyle = '#3a4a7a'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#2a3a6a'; c.font = 'bold 18px serif'; c.textAlign = 'center'; c.fillText('BANQUE DE FRANCE', w / 2, 30); c.font = 'bold 34px serif'; c.fillText('MILLE FRANCS', w / 2, h / 2 + 12); c.font = '28px serif'; c.fillText('1000', 40, h - 22); c.fillText('1000', w - 40, h - 22); });
      for (let i = 0; i < 6; i++) g.add(B(0.23, 0.003, 0.13, 0xc8d0e0, -0.01 + i * 0.002, 0.0015 + i * 0.003, 0, { t: 0.0006, ry: (i - 3) * 0.015 }));
      g.add(flat(0.228, 0.128, tmat('billet-1000', note), 0, 0.0186, 0));
      g.add(B(0.004, 0.02, 0.004, C.steel, -0.1, 0.012, -0.05, { ink: false }));
      [0.04, 0.034, 0.028].forEach((r, k) => { for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; g.add(S(0.0035, 0xf0ece4, 0.05 + Math.cos(a) * r, 0.022 + k * 0.002, 0.02 + Math.sin(a) * r * 0.8, { ink: false })); } });
      g.add(B(0.01, 0.005, 0.006, C.gilt, 0.05 + 0.04, 0.024, 0.02, { ink: false }));
      return g;
    },
  });

  R('loot-list-113', {
    name: '앙기앵 장물 목록(113점)', room: '라마르틴 저택 서재', kind: 'hand', size: [0.44, 0.003, 0.31],
    desc: '원작 VI: 뤼팽이 수첩에서 꺼낸 2절 공문지(papier ministre) 두 장 — 앙기앵에서 털어 온 물건 113점에 번호, 미국으로 팔려 간 68점에 붉은 십자. 남은 45점과 자크를 맞바꿨다. 원작 I 목록 일부: 오뷔송 안락의자 넷, 페르시에-퐁텐 서명 책상, 구티에르 벽등 둘, 프라고나르, 가짜 나티에, 콘솔·시계·고딕 성모상. 고증 추정: 21×31cm 두 장 나란히, 번호와 품목, 붉은 십자. 원작에 없는 나머지 품목 줄은 판독되지 않는 필기로 둔다.',
    build: () => {
      const g = grp();
      const known = ['4 fauteuils d’Aubusson', 'Secrétaire signé Percier-Fontaine', '2 appliques de Gouttières', 'Un Fragonard', 'Un Nattier', 'Console', 'Pendule', 'Vierge gothique'];
      [0, 1].forEach((p) => g.add(leaf('loot-' + p, 0.21, 0.31, '#eee8d8', (c, w, h) => {
        const r = rnd(5 + p); const n0 = p ? 58 : 1, n1 = p ? 113 : 57, lh = (h - 30) / (n1 - n0 + 1);
        for (let n = n0; n <= n1; n++) {
          const y = 18 + (n - n0) * lh; c.fillStyle = '#2a2620'; c.font = '6px serif'; c.textAlign = 'right'; c.fillText(String(n), 18, y + 2);
          if (!p && n <= known.length) { c.textAlign = 'left'; c.font = 'italic 6px serif'; c.fillText(known[n - 1], 22, y + 2); }
          else scrawl(c, 22, y, 60 + r() * 120, 'rgba(40,36,30,.7)', n * 3, 1.4);
          if ((n * 37) % 113 < 68) { c.strokeStyle = '#a02a22'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(w - 18, y - 2); c.lineTo(w - 12, y + 3); c.moveTo(w - 12, y - 2); c.lineTo(w - 18, y + 3); c.stroke(); }
        }
      }, (p - 0.5) * 0.225, p * 0.001, 0, { ry: (p - 0.5) * 0.05, col: 0xeee8d8 })));
      return g;
    },
  });

  R('bonbonniere-geraudel', {
    name: '금 사탕갑과 제로델 기침 사탕', room: '라마르틴 저택 서재', kind: 'hand', size: [0.065, 0.02, 0.048],
    desc: '원작 VI: 뤼팽이 조끼 주머니(gousset)에 손을 넣자 도브레크가 권총을 쥐었다 — 뤼팽이 꺼낸 건 금 사탕갑(bonbonnière d’or), "Pastilles Géraudel… Pour le rhume que tu vas prendre." 고증 추정: 6.5×4.8cm 타원 금갑, 뚜껑 안쪽 상표 쪽지, 검은 감초 사탕. 상태: o.open 뚜껑 열림.',
    build: (o = {}) => {
      const g = grp(Y(0.03, 0.03, 0.012, C.gilt, 0, 0.006, 0, { s: [1.08, 1, 0.8], seg: 24, t: 0.0008 }));
      const lid = grp(Y(0.031, 0.031, 0.006, C.gilt, 0, 0.003, 0.024, { s: [1.08, 1, 0.8], seg: 24, t: 0.0008 }));
      lid.add(flat(0.04, 0.026, tmat('geraudel', tx('geraudel', 128, 80, (c, w, h) => { c.fillStyle = '#e8dcb8'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a1a1a'; c.textAlign = 'center'; c.font = 'bold 18px serif'; c.fillText('Pastilles', w / 2, 34); c.fillText('Géraudel', w / 2, 58); })), 0, -0.0002, 0.024, { rx: PI / 2 }));
      lid.position.set(0, 0.012, -0.024); if (o.open) lid.rotation.x = -1.9; g.add(lid);
      if (o.open) for (let i = 0; i < 6; i++) g.add(Y(0.006, 0.006, 0.004, 0x1a1210, -0.015 + (i % 3) * 0.015, 0.012, -0.007 + Math.floor(i / 3) * 0.014, { ink: false }));
      return g;
    },
  });

  function revolverG() {
    const g = grp(); const bl = 0x2a2e34;
    g.add(B(0.12, 0.016, 0.016, bl, 0.06, 0.03, 0, { t: 0.001 }), Y(0.007, 0.007, 0.12, 0x1a1e22, 0.06, 0.03, 0, { rz: PI / 2, ink: false, seg: 6 }));
    g.add(Y(0.019, 0.019, 0.036, bl, -0.012, 0.028, 0, { rz: PI / 2, seg: 6, t: 0.001 }));
    g.add(B(0.07, 0.032, 0.014, bl, -0.04, 0.03, 0, { t: 0.001 }), B(0.012, 0.004, 0.004, bl, 0.115, 0.04, 0, { ink: false }));
    g.add(ext(shape([[0, 0], [0.022, 0], [0.012, -0.07], [-0.014, -0.075], [-0.01, -0.01]]), 0.022, C.walnut, -0.075, 0.0, 0, { t: 0.001 }));
    g.add(tor(0.012, 0.0022, bl, -0.03, 0.006, 0, { arc: PI, rz: PI, ink: false }), B(0.004, 0.014, 0.004, bl, -0.03, 0.01, 0, { ink: false }));
    g.add(B(0.014, 0.012, 0.006, bl, -0.068, 0.05, 0, { rz: 0.5, ink: false }));
    const out = grp(g); g.rotation.x = PI / 2; g.position.y = 0.012; return out;
  }
  R('revolver', {
    name: '대구경 리볼버', room: '라마르틴 저택 서재 / 경찰청 프라스빌 사무실', kind: 'hand', size: [0.21, 0.025, 0.11],
    desc: '원작 VII: 납치 직후 카펫 위에 도브레크의 대구경 권총. 원작 XIII: 프라스빌이 책 더미 뒤에 큰 리볼버 두 자루를 숨겨 둠. 수위: 누구도 겨누지 않는 놓인 물건으로만(설계서 0절). 고증 추정: 1892년식 프랑스 군용 8mm 리볼버형(길이 24cm), 청색 강철, 호두나무 손잡이. 옆으로 눕힌 상태.',
    build: () => revolverG(),
  });

  R('ivory-napoleon-knob', {
    name: '깨진 상아 손잡이 조각(나폴레옹 옆얼굴)', room: '라마르틴 저택 서재(보도)', kind: 'hand', size: [0.045, 0.05, 0.03],
    desc: '원작 VII: 납치 차량의 다섯째 남자가 떨어뜨려 보도에서 깨진 상아 조각 — 등나무(jonc) 몽둥이(casse-tête)의 손잡이(pomme)인 조각 상아 덩어리. 특정 각도에서 보면 바깥 윤곽이 "petit caporal" 나폴레옹의 옆얼굴(왕정복고기 반급 장교들이 감시를 피해 일상품에 숨겨 새긴 것) → 보나파르트파 알뷔펙스 후작. 고증 추정: 높이 5cm, 누렇게 바랜 상아, 깨진 단면, 등나무 끝 토막. 상태: o.profile 이면 실루엣이 정면(+z)으로 보이게 세워 놓는다.',
    build: (o = {}) => {
      const g = grp();
      const prof = shape([[0.0, 0.0], [0.002, 0.026], [-0.007, 0.03], [0.006, 0.045], [0.016, 0.047], [0.03, 0.036], [0.025, 0.03], [0.024, 0.026], [0.026, 0.022], [0.031, 0.018], [0.026, 0.016], [0.027, 0.013], [0.025, 0.008], [0.018, 0.004], [0.02, 0.0]]);
      const body = ext(prof, 0.026, C.ivory, 0, 0, 0, { center: false, t: 0.0008 });
      body.position.set(-0.012, 0, -0.013); g.add(body);
      g.add(B(0.02, 0.006, 0.024, 0xd8ccb0, 0.004, 0.003, 0, { t: 0.0006, rz: 0.1 })); // 깨진 단면
      g.add(Y(0.006, 0.006, 0.012, C.wicker, 0.004, -0.001 + 0.006, 0.0, { t: 0.0006 }));
      const out = grp(g);
      if (!o.profile) { g.rotation.x = -PI / 2; g.position.set(0, 0.013, 0.02); }
      return out;
    },
  });

  // =====================================================================
  // 방 4. 라마르틴 저택 — 빅투아르의 방(하인 방) (III·IV)
  // =====================================================================
  R('servant-bed', {
    name: '하녀 방 철제 침대', room: '빅투아르의 방', kind: 'floor', size: [0.95, 1.1, 1.98],
    desc: '원작 IV: 빅투아르가 털 담요로 아이를 말아 뤼팽의 등에 묶어 줬다. 고증 추정: 1900년대 하인 방의 검은 칠 철제 1인 침대(0.9×1.9m), 놋쇠 공 장식, 짚 매트리스 위 흰 시트, 회색 털 담요(couverture), 베개. 머리판이 −z. 상태: o.blanket=false 면 담요가 없다(아이를 싸 갔다).',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, L = 1.9;
      [[-1, 1.05], [1, 0.8]].forEach(([b, h]) => {
        const z = b * (L / 2 + 0.02);
        [-1, 1].forEach((a) => { g.add(Y(0.014, 0.014, h, C.iron, a * (W / 2 + 0.01), h / 2, z, { t: 0.002 })); g.add(S(0.022, C.brass, a * (W / 2 + 0.01), h + 0.01, z)); });
        g.add(Y(0.01, 0.01, W, C.iron, 0, h - 0.04, z, { rz: PI / 2, t: 0.002 }), Y(0.01, 0.01, W, C.iron, 0, 0.36, z, { rz: PI / 2, t: 0.002 }));
        for (let i = 1; i < 7; i++) g.add(Y(0.005, 0.005, h - 0.4, C.iron, -W / 2 + i * W / 7, (h + 0.32) / 2, z, { ink: false }));
      });
      [-1, 1].forEach((a) => g.add(B(0.025, 0.04, L, C.iron, a * (W / 2 + 0.01), 0.34, 0, { t: 0.002 })));
      g.add(B(W, 0.16, L, 0xd8ccb0, 0, 0.44, 0, { t: 0.003 }), B(W - 0.02, 0.02, L - 0.02, C.linen, 0, 0.53, 0, { ink: false }));
      g.add(B(0.6, 0.1, 0.35, C.white, 0, 0.58, -L / 2 + 0.22, { t: 0.003 }));
      if (o.blanket !== false) g.add(B(W + 0.06, 0.05, 1.1, 0x7a7670, 0, 0.56, 0.35, { t: 0.003 }), B(W + 0.07, 0.2, 0.012, 0x7a7670, 0, 0.47, 0.9, { t: 0.002 }));
      return g;
    },
  });

  R('victoire-fauteuil', {
    name: '빅투아르 방의 낡은 볼테르 안락의자', room: '빅투아르의 방', kind: 'floor', size: [0.66, 1.06, 0.78],
    desc: '원작 III: 뤼팽은 빅투아르 방의 안락의자(fauteuil)에서 잤다. 고증 추정: 19세기 중반 볼테르 안락의자(높은 등받이, 낮은 좌판), 바랜 적갈 벨벳이 닳아 솜이 비침, 등받이에 코바늘 덮개.',
    build: () => {
      const g = grp(); const f = 0x6a3a2a, w = C.walnut;
      [-1, 1].forEach((a) => { g.add(B(0.04, 0.34, 0.04, w, a * 0.28, 0.17, 0.3, { t: 0.002, rx: 0.1 })); g.add(B(0.04, 0.34, 0.04, w, a * 0.28, 0.17, -0.3, { t: 0.002, rx: -0.15 })); });
      g.add(B(0.62, 0.14, 0.66, f, 0, 0.38, 0.02, { t: 0.003 }), B(0.56, 0.06, 0.58, 0x7a4a36, 0, 0.47, 0.05, { t: 0.002 }));
      g.add(ext(shape([[-0.3, 0], [0.3, 0], [0.3, 0.46], [0.2, 0.56], [0, 0.6], [-0.2, 0.56], [-0.3, 0.46]]), 0.12, f, 0, 0.78, -0.31, { rx: -0.18, t: 0.003 }));
      g.add(B(0.3, 0.26, 0.004, 0xf0ece0, 0, 0.92, -0.235, { ink: false, rx: -0.18 }));
      [-1, 1].forEach((a) => { g.add(B(0.08, 0.2, 0.6, f, a * 0.29, 0.54, 0.0, { t: 0.003 })); g.add(Y(0.05, 0.05, 0.6, w, a * 0.29, 0.65, 0.0, { rx: PI / 2, t: 0.002 })); });
      g.add(B(0.1, 0.06, 0.004, 0xd8ccb0, 0.1, 0.45, 0.35, { ink: false }));
      return g;
    },
  });

  R('servant-window-balcony', {
    name: '발코니 창(줄사다리를 거는 곳)', room: '빅투아르의 방', kind: 'wall', size: [1.2, 2.22, 0.14],
    desc: '원작 III·IV: 빅투아르 방은 정원 쪽 발코니가 있다. 뤼팽은 여기에 줄사다리(échelle de corde)를 매달아 서재 창 높이까지 내려가고, 아이를 등에 묶고 창틀을 넘었다. 고증 추정: 폭 0.9·높이 2.0m 두 짝 프렌치 창, 흰 무명 커튼, 바깥 좁은 무쇠 발코니 난간(창 바로 앞에 보이는 부분). 상태: o.open 창 열림, o.ladder 이면 난간에 줄사다리 갈고리와 위 가로대 둘이 걸려 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, y0 = 0.06, H = 2.0, cy = y0 + H / 2, cw = 0xe8e2d4;
      g.add(B(W + 0.14, 0.06, 0.05, cw, 0, y0 + H + 0.03, 0.025, { t: 0.003 }), B(0.07, H, 0.05, cw, -W / 2 - 0.035, cy, 0.025, { t: 0.003 }), B(0.07, H, 0.05, cw, W / 2 + 0.035, cy, 0.025, { t: 0.003 }));
      g.add(plane(W, H, tmat('garden-night', tx('garden-night', 128, 160, (c, w, h) => { c.fillStyle = '#1a2228'; c.fillRect(0, 0, w, h); c.fillStyle = '#0e1612'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(i * 22, h * 0.7, 26, 0, 7); c.fill(); } })), 0, cy, 0.003));
      for (let i = 0; i < 9; i++) g.add(B(0.012, 0.9, 0.012, C.iron, -W / 2 + 0.05 + i * (W - 0.1) / 8, 0.5, 0.01, { ink: false }));
      g.add(B(W + 0.1, 0.03, 0.03, C.iron, 0, 0.96, 0.012, { t: 0.0015 }));
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, H, 0.01, GLASS, -a * W / 4, 0, 0, { ink: false }));
        [-a * 0.02, -a * (W / 2 - 0.02)].forEach((x) => lf.add(B(0.035, H, 0.035, cw, x, 0, 0, { t: 0.002 })));
        [-H / 2 + 0.04, -H / 6, H / 6, H / 2 - 0.02].forEach((yy, i) => lf.add(B(W / 2, i === 0 ? 0.08 : 0.03, 0.03, cw, -a * W / 4, yy, 0, { t: 0.002 })));
        const h = grp(lf); h.position.set(a * W / 2, cy, 0.06); if (o.open) h.rotation.y = a * 1.3; g.add(h);
        g.add(drape(0.18, H, 0xece6d6, 2, a * (W / 2 + 0.06), cy, 0.1));
      });
      if (o.ladder) {
        [-1, 1].forEach((a) => { g.add(B(0.01, 0.1, 0.05, C.iron, a * 0.15, 0.95, 0.03, { t: 0.001 })); g.add(Y(0.008, 0.008, 0.9, 0xb89a6a, a * 0.15, 0.45, 0.02, { ink: false })); });
        [0.6, 0.3].forEach((y) => g.add(Y(0.014, 0.014, 0.34, C.pine, 0, y, 0.02, { rz: PI / 2, t: 0.0015 })));
      }
      return g;
    },
  });

  R('rope-ladder', {
    name: '줄사다리(échelle de corde)', room: '빅투아르의 방', kind: 'hand', size: [0.44, 0.13, 0.36],
    desc: '원작 III·IV: 빅투아르 방 발코니에 매달아 집 뒷면을 따라 서재 창(채광창) 높이까지 내려가는 줄사다리. 고증 추정: 삼 밧줄 두 가닥에 너도밤나무 가로대(폭 0.34m, 간격 0.3m) 25단, 길이 약 7.5m(4층 발코니 10.6m → 서재 채광창 약 3.2m), 위 끝 쇠갈고리 둘. 기본은 감아 둔 상태. 상태: o.hung 이면 펼쳐 늘어뜨린 모습(위 2.4m만).',
    build: (o = {}) => {
      const g = grp();
      if (o.hung) {
        [-1, 1].forEach((a) => { g.add(Y(0.008, 0.008, 2.4, 0xb89a6a, a * 0.17, 1.2, 0, { ink: false })); g.add(B(0.012, 0.09, 0.05, C.iron, a * 0.17, 2.42, 0.02, { t: 0.001 })); });
        for (let i = 0; i < 8; i++) g.add(Y(0.014, 0.014, 0.36, C.beech, 0, 0.15 + i * 0.3, 0, { rz: PI / 2, t: 0.0015 }));
        return g;
      }
      for (let i = 0; i < 5; i++) g.add(tor(0.15 - i * 0.008, 0.008, 0xb89a6a, 0, 0.01 + i * 0.016, 0, { rx: PI / 2, ts: 28, ink: false, s: [1.15, 1, 1] }));
      for (let i = 0; i < 8; i++) g.add(Y(0.014, 0.014, 0.34, C.beech, -0.05 + (i % 4) * 0.03, 0.09 + Math.floor(i / 4) * 0.028, -0.06 + i * 0.012, { rz: PI / 2, ry: 0.3, t: 0.0015 }));
      [-1, 1].forEach((a) => g.add(B(0.012, 0.016, 0.07, C.iron, a * 0.08, 0.12, 0.13, { t: 0.001, ry: a * 0.4 })));
      return g;
    },
  });

  R('washstand', {
    name: '대리석 세면대와 대야·물주전자', room: '빅투아르의 방 / 프랭클린 호텔', kind: 'floor', size: [0.8, 1.06, 0.46],
    desc: '고증 추정: 1900년대 침실의 세면대(table de toilette) — 소나무에 호두색 칠, 흰 대리석 상판과 뒤판, 흰 파이앙스 대야(cuvette)와 물주전자(broc), 비누 접시, 옆 수건걸이. 빅투아르 방과 프랭클린 호텔 객실에 쓴다. 경고 편지·잘린 편지를 올려 둘 자리.',
    build: () => {
      const g = grp(); const W = 0.78, D = 0.44, H = 0.78;
      g.add(B(W, 0.03, D, C.marble, 0, H - 0.015, 0, { t: 0.003 }), B(W, 0.22, 0.025, C.marble, 0, H + 0.11, -D / 2 + 0.0125, { t: 0.003 }));
      g.add(B(W - 0.04, 0.1, D - 0.04, C.walnut, 0, H - 0.08, 0, { t: 0.003 }), B(0.05, 0.02, 0.02, C.brass, 0, H - 0.08, D / 2 - 0.01, { t: 0.001 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(turnedLeg(H - 0.13, 0.022, C.walnut, a * (W / 2 - 0.04), 0, b * (D / 2 - 0.04)))));
      g.add(B(W - 0.1, 0.02, D - 0.1, C.walnut, 0, 0.18, 0, { t: 0.002 }));
      g.add(lathe([[0.08, 0], [0.11, 0.02], [0.17, 0.08], [0.18, 0.09]], C.porcelain, -0.08, H, 0.02, { seg: 22, t: 0.002 }));
      g.add(lathe([[0.06, 0], [0.075, 0.03], [0.07, 0.14], [0.045, 0.2], [0.05, 0.24], [0.07, 0.28]], C.porcelain, -0.08, H + 0.02, 0.02, { seg: 18, t: 0.002 }));
      g.add(tor(0.04, 0.008, C.porcelain, -0.15, H + 0.18, 0.02, { arc: PI, rz: PI / 2 }));
      g.add(Y(0.05, 0.04, 0.02, C.porcelain, 0.25, H + 0.01, 0.05, { t: 0.0015 }), B(0.06, 0.025, 0.04, 0xe8d8b0, 0.25, H + 0.03, 0.05, { t: 0.001 }));
      g.add(Y(0.01, 0.01, D, C.walnut, W / 2 + 0.02, H - 0.15, 0, { rx: PI / 2, t: 0.0015 }), B(0.012, 0.3, D - 0.06, C.linen, W / 2 + 0.026, H - 0.3, 0, { t: 0.002 }));
      return g;
    },
  });

  R('provision-basket', {
    name: '빅투아르의 장바구니', room: '빅투아르의 방', kind: 'hand', size: [0.51, 0.49, 0.3],
    desc: '원작 IV: 빅투아르는 매일 아침 같은 시각 장바구니(panier de provisions)를 들고 빅토르위고 대로 벤치 앞을 지나갔다. 원작 III: 과일가게(fruitière)에서 낯선 남자에게 경고 편지를 받았다. 고증 추정: 버들 장바구니(44×28cm, 높이 22cm)와 손잡이, 바게트, 대파, 종이 꾸러미, 사과.',
    build: () => {
      const g = grp();
      const wv = tx('wicker-weave', 64, 64, (c, w, h) => { c.fillStyle = '#c8a96a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9a7e48'; c.lineWidth = 2; for (let i = 0; i < h; i += 6) { c.beginPath(); c.moveTo(0, i); c.lineTo(w, i + 3); c.stroke(); } for (let j = 0; j < w; j += 10) { c.beginPath(); c.moveTo(j, 0); c.lineTo(j, h); c.stroke(); } });
      const bm = tmat('wicker-weave', wv);
      g.add(M(new THREE.CylinderGeometry(0.22, 0.18, 0.22, 20, 1, true), bm, 0, 0.11, 0, { ink: false, s: [1, 1, 0.65] }), Y(0.18, 0.18, 0.01, C.wickerD, 0, 0.005, 0, { s: [1, 1, 0.65], t: 0.002 }));
      g.add(tor(0.22, 0.008, C.wickerD, 0, 0.22, 0, { rx: PI / 2, s: [1, 0.65, 1], ts: 28 }));
      g.add(tor(0.2, 0.012, C.wickerD, 0, 0.22, 0, { arc: PI, ts: 20 }));
      g.add(Y(0.025, 0.022, 0.46, 0xd8a85a, 0.06, 0.26, -0.03, { rz: 1.2, t: 0.002 }));
      g.add(Y(0.015, 0.012, 0.32, 0xe8e4d0, -0.08, 0.3, 0.03, { rz: -0.5, t: 0.0015 }), Y(0.008, 0.02, 0.12, 0x4a7a3a, -0.17, 0.43, 0.03, { rz: -0.5, t: 0.0015 }));
      g.add(B(0.12, 0.06, 0.09, 0xd8c8a8, -0.06, 0.2, -0.04, { t: 0.002, ry: 0.4 }), S(0.035, 0xb83a2a, 0.08, 0.21, 0.06), S(0.033, 0x9aaa3a, 0.13, 0.2, 0.0));
      return g;
    },
  });

  R('warning-letter', {
    name: '경고 편지(빅투아르 앞)', room: '빅투아르의 방', kind: 'hand', size: [0.16, 0.004, 0.12],
    desc: '원작 III: 과일가게에서 낯선 남자가 빅투아르에게 준 편지 — 겉봉엔 주소가 없고, 속봉 "Monsieur Arsène Lupin, aux bons soins de Victoire.", 굵은 대문자로 "Tout ce que vous faites est inutile et dangereux… Abandonnez la partie…". 빅투아르는 기절했다. 클라리스 쪽의 경고. 고증 추정: 흰 겉봉(14×9cm), 속봉, 13.5×10.5cm 쪽지. 상태: o.open 이면 쪽지를 펼친 상태, 기본은 봉투 둘.',
    build: (o = {}) => {
      const g = grp();
      g.add(envelope('warn-outer', 0.14, 0.09, [], -0.05, 0, -0.04, { ry: 0.15, bg: '#ece6d8' }));
      g.add(envelope('warn-inner', 0.125, 0.08, [['Monsieur Arsène Lupin,', 'italic 21px serif', 0.42], ['aux bons soins de Victoire.', 'italic 19px serif', 0.64]], -0.03, 0.0018, -0.02, { ry: -0.1, bg: '#e8e0cc' }));
      if (o.open) g.add(leaf('warn-note', 0.135, 0.105, '#f0ece2', (c, w, h) => {
        textLines(c, ['TOUT CE QUE VOUS FAITES', 'EST INUTILE ET DANGEREUX…', 'ABANDONNEZ LA PARTIE…'], w / 2, h * 0.3, 34, 'bold 19px sans-serif', '#141414');
      }, 0.06, 0.0036, 0.05, { ry: 0.08, col: 0xf0ece2 }));
      return g;
    },
  });

  // =====================================================================
  // 방 5. 라마르틴 저택 — 도브레크 침실 (IV·V)
  // =====================================================================
  R('daubrecq-bed', {
    name: '도브레크의 마호가니 배 모양 침대', room: '도브레크 침실', kind: 'floor', size: [2.18, 1.06, 1.45],
    desc: '원작 IV·V: 도브레크는 수면제 탄 와인에 취해 깨지 않았고, 클라리스와 자크는 침대 옆에 벗어 둔 옷을 뒤졌다(아무것도 없음). 고증 추정: 루이필리프 시대 마호가니 "lit bateau"(매트리스 1.3×1.9m), 같은 높이로 말린 양 끝판(1.05m), 긴 면을 벽에 붙여 놓는다 — 길이가 x, 앞면(+z)이 방으로 드러난 긴 면. 흰 시트, 긴 베개, 짙은 적색 깃털 이불.',
    build: () => {
      const g = grp(); const L = 1.95, Wd = 1.35, c = C.mah;
      [-1, 1].forEach((a) => {
        g.add(ext(shape([[0, 0], [0.07, 0], [0.07, 0.8], [0.12, 0.92], [0.06, 1.05], [-0.02, 1.0], [0, 0.85]]), Wd, c, a * (L / 2 + 0.02), 0.525, 0, { ry: a > 0 ? PI : 0, t: 0.004 }));
        g.children[g.children.length - 1].rotation.y = a > 0 ? PI : 0;
      });
      g.add(ext(shape([[-L / 2, 0], [L / 2, 0], [L / 2, 0.35], [L * 0.3, 0.42], [-L * 0.3, 0.42], [-L / 2, 0.35]]), 0.05, c, 0, 0.36, Wd / 2 + 0.0, { t: 0.004 }));
      g.add(B(L, 0.3, 0.04, c, 0, 0.3, -Wd / 2, { t: 0.003 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(B(0.09, 0.08, 0.09, C.mahD, a * (L / 2 + 0.02), 0.04, b * (Wd / 2 - 0.05), { t: 0.002 }))));
      g.add(B(L - 0.05, 0.22, Wd - 0.08, C.linen, 0, 0.56, 0, { t: 0.003 }), Y(0.11, 0.11, Wd - 0.12, C.white, -L / 2 + 0.18, 0.74, 0, { rx: PI / 2, t: 0.003 }));
      g.add(B(1.1, 0.14, Wd + 0.02, 0x6a1e22, 0.32, 0.72, 0, { t: 0.003 }), B(0.3, 0.03, Wd, C.white, -0.36, 0.68, 0, { t: 0.002 }));
      return g;
    },
  });

  R('bedside-table', {
    name: '침대 머리 탁자(서랍의 견본 마개)', room: '도브레크 침실', kind: 'floor', size: [0.42, 0.76, 0.37],
    desc: '원작 IV: 빅투아르가 침대 머리 탁자(table de nuit)의 서랍에서 마개를 찾았다 — 어제 아침에 뒤졌을 땐 없었다(도브레크가 밤에 넣음). 식료품점에서 소매치기당한 뒤 그날 저녁 서랍에 돌아와 있었다(관리인이 반납). 고증 추정: 루이필리프 마호가니 협탁(42×36cm, 높이 0.75), 회색 대리석 상판, 서랍 하나와 아래 문짝. 상태: o.open 이면 서랍이 빠지고 손수건 위 견본 마개(긁힘)가 보인다, o.empty 면 서랍이 비어 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.4, D = 0.35, H = 0.72;
      g.add(B(W + 0.02, 0.03, D + 0.02, C.marbleG, 0, H + 0.015, 0, { t: 0.003 }), B(W, H - 0.06, D, C.mah, 0, (H - 0.06) / 2 + 0.06, 0, { t: 0.004 }));
      g.add(B(W + 0.02, 0.06, D + 0.02, C.mahD, 0, 0.03, 0, { t: 0.003 }));
      g.add(B(W - 0.06, 0.4, 0.015, C.mahL, 0, 0.34, D / 2 + 0.007, { t: 0.002 }), Y(0.008, 0.008, 0.02, C.brass, W / 2 - 0.07, 0.34, D / 2 + 0.02, { rx: PI / 2, ink: false }));
      const dz = o.open ? 0.24 : 0;
      const dr = grp(B(W - 0.04, 0.1, 0.015, C.mahL, 0, 0, 0, { t: 0.002 }), Y(0.01, 0.008, 0.02, C.brass, 0, 0, 0.015, { rx: PI / 2, t: 0.001 }));
      if (o.open) {
        // Build an open tray. The former solid block swallowed the cloth
        // and stopper even after the drawer had been pulled out.
        dr.add(B(W-.06,.04,D-.04,C.mahD,0,-.022,-.155,{t:.001}));
        for(const s of [-1,1]) dr.add(B(.013,.04,.305,C.mahL,s*.163,.015,-.155,{t:.001}));
        if(!o.empty){
          dr.add(B(.18,.004,.16,C.white,-.013,0,-.121,{t:.0008,ry:.13}));
          const st=stopperG({scratch:true,faded:true});
          st.rotation.z=PI/2; st.position.set(.026,.017,-.096); dr.add(st);
        }
        // Only the recentered inspection copy needs to face the inspection camera.
        g.addEventListener('added', function showTray() {
          g.removeEventListener('added', showTray);
          if (g.userData.spaceEntry || !g.userData.propDef) return;
          g.rotation.set(0.55, 0.1, 0, 'YXZ');
          g.position.applyEuler(g.rotation);
        });
      }
      dr.position.set(0, H - 0.08, D / 2 + 0.008 + dz); g.add(dr);
      return g;
    },
  });

  R('wine-carafe-glass', {
    name: '수면제 탄 포도주병과 잔', room: '도브레크 침실', kind: 'hand', size: [0.2, 0.27, 0.12],
    desc: '원작 V: 그날 밤 소동에도 도브레크가 깨지 않은 이유 — 관리인 클레망스가 와인에 강한 수면제(narcotique)를 탔다. 고증 추정: 붉은 포도주를 반쯤 채운 유리 물병과 굽 달린 잔, 잔 바닥에 흰 앙금. 상태: o.drugged(기본 켜짐) 앙금이 보인다.',
    build: (o = {}) => {
      const g = grp(lathe([[0.05, 0], [0.055, 0.02], [0.06, 0.1], [0.03, 0.18], [0.02, 0.24], [0.03, 0.27]], GLASS, -0.04, 0, 0, { seg: 16, ink: false }));
      g.add(lathe([[0, 0], [0.05, 0], [0.056, 0.02], [0.058, 0.09], [0.0, 0.09]], T.mat(C.wine, { transparent: true, opacity: 0.85 }), -0.04, 0.003, 0, { seg: 16, ink: false }));
      g.add(lathe([[0.03, 0], [0.03, 0.004], [0.004, 0.012], [0.004, 0.08], [0.035, 0.1], [0.04, 0.16]], GLASS, 0.06, 0, 0.01, { seg: 14, ink: false }));
      g.add(Y(0.028, 0.03, 0.02, T.mat(C.wine, { transparent: true, opacity: 0.85 }), 0.06, 0.11, 0.01, { ink: false }));
      if (o.drugged !== false) g.add(Y(0.012, 0.016, 0.004, 0xe8e4dc, 0.06, 0.1, 0.01, { ink: false }));
      return g;
    },
  });

  R('clothes-chair', {
    name: '옷을 벗어 둔 의자', room: '도브레크 침실', kind: 'floor', size: [0.6, 0.92, 0.56],
    desc: '원작 IV·V: 침대 옆 의자에 벗어 둔 옷 — 자크가 밤마다 뒤졌으나 아무것도 없었다(명단은 옷 속에 없다). 고증 추정: 루이필리프 마호가니 곤돌라 의자 위에 검은 프록코트, 회색 조끼, 바지, 풀 먹인 가짜 칼라(faux col)와 넥타이.',
    build: () => {
      const g = grp(); const sh = 0.46;
      [-1, 1].forEach((a) => { g.add(B(0.035, sh, 0.035, C.mah, a * 0.2, sh / 2, 0.18, { t: 0.002 })); g.add(B(0.035, sh + 0.42, 0.035, C.mah, a * 0.2, (sh + 0.42) / 2, -0.19, { t: 0.002, rx: -0.06 })); });
      g.add(B(0.46, 0.05, 0.44, C.mah, 0, sh - 0.025, 0, { t: 0.003 }), B(0.42, 0.03, 0.4, 0x4a2a22, 0, sh + 0.012, 0, { t: 0.002 }));
      g.add(ext(shape([[-0.2, 0], [0.2, 0], [0.18, 0.2], [0, 0.26], [-0.18, 0.2]]), 0.03, C.mah, 0, sh + 0.45, -0.2, { t: 0.002 }));
      g.add(B(0.5, 0.55, 0.06, 0x1e1e22, 0, sh + 0.2, -0.16, { t: 0.003, rx: -0.08 }), B(0.6, 0.08, 0.14, 0x1e1e22, 0, sh + 0.42, -0.2, { t: 0.003 }));
      g.add(B(0.38, 0.05, 0.36, 0x5a5a5e, 0.01, sh + 0.05, 0.02, { t: 0.002, ry: 0.15 }), B(0.3, 0.07, 0.2, 0x2a2a30, -0.03, sh + 0.1, 0.06, { t: 0.002, ry: -0.3 }));
      g.add(tor(0.06, 0.012, C.white, 0.1, sh + 0.145, 0.1, { rx: PI / 2 }), B(0.12, 0.004, 0.03, 0x3a1a2a, 0.08, sh + 0.14, 0.18, { ink: false, ry: 0.5 }));
      return g;
    },
  });

  R('bedroom-pendule', {
    name: '침실의 금동 탁상시계', room: '도브레크 침실', kind: 'hand', size: [0.34, 0.43, 0.14],
    desc: '원작 IV: 시계(pendule)가 2시를 치는데, 그 소리가 문을 사이에 두지 않은 소리 — 문 아래 왼쪽 패널 구멍이 열려 있다는 소리 단서. 고증 추정: 루이필리프 시대 금동 탁상시계(34×43cm), 흰 법랑 문자판과 로마 숫자, 위에 앉은 여인상 대신 꽃병 장식. 상태: o.time 시각(기본 2시 정각).',
    build: (o = {}) => {
      const g = grp(); const t = o.time === undefined ? 2 : o.time;
      g.add(B(0.34, 0.04, 0.14, C.ormolu, 0, 0.02, 0, { t: 0.002 }), B(0.3, 0.02, 0.12, C.ormoluD, 0, 0.05, 0, { t: 0.0015 }));
      g.add(B(0.2, 0.24, 0.11, C.ormolu, 0, 0.18, 0, { t: 0.002 }));
      const dial = tx('pendule-' + t, 128, 128, (c, w, h) => {
        c.fillStyle = '#f4f0e4'; c.beginPath(); c.arc(w / 2, h / 2, 60, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 2; c.stroke();
        const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; c.fillStyle = '#1a1a1a'; c.font = 'bold 12px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        R.forEach((s, i) => { const a = i * PI / 6 - PI / 2; c.fillText(s, w / 2 + Math.cos(a) * 46, h / 2 + Math.sin(a) * 46); });
        const ha = (t % 12) * PI / 6 - PI / 2; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + Math.cos(ha) * 28, h / 2 + Math.sin(ha) * 28); c.stroke();
        c.lineWidth = 2.5; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, h / 2 - 44); c.stroke();
      });
      g.add(Y(0.07, 0.07, 0.01, C.gilt, 0, 0.2, 0.055, { rx: PI / 2, t: 0.0015, seg: 24 }), plane(0.12, 0.12, tmat('pendule-' + t, dial), 0, 0.2, 0.061));
      g.add(lathe([[0.03, 0], [0.04, 0.02], [0.05, 0.07], [0.03, 0.1], [0.04, 0.12]], C.ormolu, 0, 0.3, 0, { seg: 16, t: 0.002 }));
      [-1, 1].forEach((a) => g.add(lathe([[0.02, 0], [0.025, 0.06], [0.012, 0.1], [0.02, 0.14]], C.ormolu, a * 0.13, 0.06, 0, { seg: 12, t: 0.0015 })));
      return g;
    },
  });

  // =====================================================================
  // 방 6. 앙기앵 빌라 — 서재와 응접실(회상) (V)
  // =====================================================================
  R('enghien-work-table', {
    name: '앙기앵 서재의 글쓰기 책상', room: '앙기앵 빌라 서재', kind: 'floor', size: [1.2, 0.86, 0.7],
    desc: '원작 V: 앙기앵 빌라 서재 책상(table de travail) — 그 밑 휴지통에서 클라리스가 구겨 버린 편지 첫머리를 주웠고, 정원에 있던 도브레크가 뛰어 들어와 휴지통을 뒤졌다. 고증 추정: 루이 15세풍 호두나무 글쓰기 책상(1.2×0.7m, 높이 0.76), 곡선 다리, 가죽 상판, 서랍 둘, 압지대·잉크 받침·편지 꽂이.',
    build: () => {
      const g = grp(); const W = 1.2, D = 0.7, H = 0.76, c = C.walnut;
      g.add(B(W, 0.035, D, c, 0, H - 0.0175, 0, { t: 0.003 }), B(W - 0.1, 0.004, D - 0.1, 0x5a2a22, 0, H + 0.002, 0, { ink: false }));
      g.add(B(W - 0.06, 0.12, D - 0.06, C.walnutL, 0, H - 0.095, 0, { t: 0.003 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(ext(shape([[0, 0], [0.04, 0], [0.05, 0.2], [0.03, 0.45], [0.05, 0.6], [0.06, 0.64], [0, 0.64]]), 0.04, c, a * (W / 2 - 0.05), 0.32, b * (D / 2 - 0.05), { t: 0.002, ry: a > 0 ? PI : 0 }))));
      [-0.3, 0.3].forEach((x) => g.add(Y(0.01, 0.01, 0.015, C.brass, x, H - 0.095, -D / 2 + 0.02, { rx: PI / 2, ink: false })));
      g.add(B(0.5, 0.008, 0.35, 0x3a4a3a, 0, H + 0.006, 0.05, { t: 0.001 }));
      g.add(B(0.3, 0.025, 0.12, C.brass, 0.0, H + 0.0125, -0.24, { t: 0.001 }), Y(0.025, 0.025, 0.04, 0x1a1a2a, -0.08, H + 0.045, -0.24), Y(0.025, 0.025, 0.04, 0x1a1a2a, 0.08, H + 0.045, -0.24));
      g.add(B(0.18, 0.1, 0.06, c, -0.42, H + 0.05, -0.24, { t: 0.002 }), B(0.15, 0.08, 0.002, C.paper, -0.42, H + 0.07, -0.24, { ink: false }));
      return g;
    },
  });

  R('corbeille', {
    name: '책상 밑 휴지통', room: '앙기앵 빌라 서재', kind: 'floor', size: [0.32, 0.4, 0.32],
    desc: '원작 V: 서재 책상 밑 휴지통(corbeille) — 구겨 버린 편지 첫머리(«Évidez le cristal…»)가 있었다. 고증 추정: 버들로 엮은 휴지통(지름 0.3, 높이 0.38m), 구겨진 종이 여럿. 상태: o.note(기본 켜짐) 이면 맨 위에 문제의 쪽지 뭉치.',
    build: (o = {}) => {
      const g = grp(); const wv = tx('wicker-weave', 64, 64, (c, w, h) => { c.fillStyle = '#c8a96a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9a7e48'; c.lineWidth = 2; for (let i = 0; i < h; i += 6) { c.beginPath(); c.moveTo(0, i); c.lineTo(w, i + 3); c.stroke(); } for (let j = 0; j < w; j += 10) { c.beginPath(); c.moveTo(j, 0); c.lineTo(j, h); c.stroke(); } });
      g.add(M(new THREE.CylinderGeometry(0.16, 0.13, 0.38, 20, 1, true), tmat('wicker-weave', wv), 0, 0.19, 0, { ink: false }), Y(0.13, 0.13, 0.01, C.wickerD, 0, 0.005, 0, { t: 0.002 }));
      g.add(tor(0.16, 0.01, C.wickerD, 0, 0.38, 0, { rx: PI / 2, ts: 28 }));
      const r = rnd(8); for (let i = 0; i < 5; i++) g.add(M(new THREE.IcosahedronGeometry(0.035 + r() * 0.015, 0), C.paper, (r() - 0.5) * 0.14, 0.3 + r() * 0.04, (r() - 0.5) * 0.14, { t: 0.001 }));
      if (o.note !== false) g.add(M(new THREE.IcosahedronGeometry(0.03, 1), 0xf0e8d0, 0.02, 0.37, 0.02, { t: 0.0012 }));
      return g;
    },
  });

  R('english-note', {
    name: '구겨진 쪽지 «Évidez le cristal…»', room: '앙기앵 빌라 서재', kind: 'hand', size: [0.135, 0.004, 0.105],
    desc: '원작 V: 휴지통의 구겨 버린 편지 첫머리, 도브레크 친필, 서툰 영어로 쓰였다 — 원작은 내용을 프랑스어로 옮겨 적었으므로 원문 그대로 쓴다: «Évidez le cristal à l’intérieur, de manière à laisser un vide qu’il soit impossible de soupçonner.» → 속 빈 크리스털. 고증 추정: 13.5×10.5cm 편지지 윗부분, 구김 자국. 상태: o.crumpled 이면 종이 뭉치.',
    build: (o = {}) => {
      if (o.crumpled) return grp(M(new THREE.IcosahedronGeometry(0.028, 1), 0xf0e8d0, 0, 0.028, 0, { t: 0.0012 }));
      const g = leaf('evidez', 0.135, 0.105, '#f0e8d4', (c, w, h) => {
        c.strokeStyle = 'rgba(120,100,70,.28)'; c.lineWidth = 1; const r = rnd(21); for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(r() * w, r() * h); c.lineTo(r() * w, r() * h); c.stroke(); }
        textLines(c, ['Évidez le cristal', 'à l’intérieur,', 'de manière à laisser', 'un vide qu’il soit', 'impossible', 'de soupçonner.'], 16, 20, 27, 'italic 20px cursive', '#24201c', 'left');
        c.fillStyle = 'rgba(0,0,0,.0)'; scrawl(c, 16, h - 26, 140, 'rgba(36,32,28,.5)', 4);
      }, 0, 0, 0, { col: 0xf0e8d4 });
      g.rotation.y = 0.06; return grp(g);
    },
  });

  R('salon-fireplace', {
    name: '응접실 벽난로와 재', room: '앙기앵 빌라 응접실', kind: 'wall', size: [1.4, 1.4, 0.6],
    desc: '원작 V: 한 달 뒤 응접실 벽난로의 재(cendres de la cheminée du salon) 속에서 클라리스가 영국 송장 반쪽을 찾았다. 고증 추정: 흰 카라라 대리석 루이 16세풍 벽난로(폭 1.3·선반 1.1m), 무쇠 가리개와 장작받침, 화구 바닥에 회색 재 더미와 타다 만 종이 귀퉁이, 선반 위 금동 잔과 꽃병. 상태: o.ashes(기본 켜짐).',
    build: (o = {}) => {
      const g = louisMantel({ col: C.marble });
      if (o.ashes !== false) {
        const r = rnd(31); for (let i = 0; i < 7; i++) g.add(S(0.05 + r() * 0.04, i % 2 ? 0x8a8680 : 0x6a6660, (r() - 0.5) * 0.5, 0.03, 0.12 + r() * 0.12, { s: [1.4, 0.3, 1], ink: false }));
        g.add(B(0.08, 0.002, 0.06, 0xe0d4b8, 0.1, 0.05, 0.22, { ink: false, ry: 0.5 }), B(0.082, 0.0025, 0.03, 0x2a2018, 0.1, 0.049, 0.2, { ink: false, ry: 0.5 }));
      }
      return g;
    },
  });

  R('howard-invoice', {
    name: '반쯤 탄 영국 송장(존 하워드, 스타워브리지)', room: '앙기앵 빌라 응접실', kind: 'hand', size: [0.2, 0.002, 0.16],
    desc: '원작 V: 재 속의 영국 송장(facture anglaise) 반쪽 — 스타워브리지(Stourbridge)의 유리공 존 하워드(John Howard)가 "flacon de cristal conforme au modèle"을 도브레크에게 납품. 원작은 문구를 프랑스어로 옮겨 적었으므로 그 표현을 쓴다. 클라리스는 스타워브리지에 가서 공장 감독을 매수해, 마개가 주문서대로 속을 파 빈 공간을 남겼음을 확인했다. 고증 추정: 1900년대 영국 상업 송장(전체 20×25cm 중 위 반쪽), 비스듬히 타 들어간 검은 가장자리.',
    build: () => {
      const tex = tx('howard', 256, 204, (c, w, h) => {
        c.clearRect(0, 0, w, h); c.fillStyle = '#ece4d0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h * 0.55); c.lineTo(w * 0.7, h * 0.8); c.lineTo(w * 0.4, h * 0.7); c.lineTo(w * 0.15, h); c.lineTo(0, h * 0.9); c.closePath(); c.fill();
        c.strokeStyle = '#1a120c'; c.lineWidth = 9; c.beginPath(); c.moveTo(w, h * 0.55); c.lineTo(w * 0.7, h * 0.8); c.lineTo(w * 0.4, h * 0.7); c.lineTo(w * 0.15, h); c.stroke();
        c.strokeStyle = 'rgba(120,70,20,.6)'; c.lineWidth = 18; c.stroke();
        c.fillStyle = '#1e2a3a'; c.textAlign = 'center'; c.font = 'bold 24px serif'; c.fillText('JOHN HOWARD', w / 2, 34); c.font = 'italic 15px serif'; c.fillText('Stourbridge', w / 2, 56);
        c.strokeStyle = '#1e2a3a'; c.lineWidth = 1; c.beginPath(); c.moveTo(14, 70); c.lineTo(w - 14, 70); c.stroke();
        c.textAlign = 'left'; c.font = 'italic 14px serif'; c.fillStyle = '#2a2420'; c.fillText('M. Daubrecq', 16, 92);
        c.fillText('flacon de cristal conforme', 16, 120); c.fillText('au modèle', 16, 138); c.textAlign = 'right'; c.fillText('£ —', w - 18, 120);
      });
      return grp(flat(0.2, 0.16, amat('howard', tex), 0, 0.001, 0));
    },
  });

  R('gouthiere-sconce', {
    name: '구티에르의 금동 벽등', room: '앙기앵 빌라 응접실', kind: 'wall', size: [0.34, 0.58, 0.2],
    desc: '원작 I: 도브레크가 2층에 모아 둔 값나가는 물건 중 "구티에르(Gouttières) 벽등 2개" — 18세기 금동 장인 피에르 구티에르의 작품. 장물 목록에 오른다. 고증 추정: 루이 16세 금동 2구 벽등(높이 58cm), 리본 매듭과 횃불 모양 줄기, 소용돌이 팔 둘과 초꽂이, 밀랍 초. 중심 높이 1.75m. 상태: o.lit 촛불.',
    build: (o = {}) => {
      const g = grp(); const y = 1.75;
      g.add(ext(shape([[-0.03, -0.25], [0.03, -0.25], [0.04, 0.1], [0.06, 0.2], [0.0, 0.29], [-0.06, 0.2], [-0.04, 0.1]]), 0.025, C.ormolu, 0, y, 0.0125, { t: 0.002 }));
      g.add(tor(0.04, 0.008, C.ormolu, -0.035, y + 0.24, 0.03, { arc: PI * 1.5 }), tor(0.04, 0.008, C.ormolu, 0.035, y + 0.24, 0.03, { arc: PI * 1.5, rz: PI / 2 }));
      g.add(lathe([[0.012, 0], [0.025, 0.02], [0.02, 0.05], [0, 0.07]], C.ormolu, 0, y - 0.3, 0.03, { seg: 12, t: 0.0015 }));
      [-1, 1].forEach((a) => {
        g.add(tor(0.08, 0.009, C.ormolu, a * 0.08, y - 0.05, 0.09, { arc: PI, rz: a > 0 ? -PI / 2 : PI / 2, ry: PI / 2 }));
        g.add(lathe([[0.012, 0], [0.03, 0.01], [0.032, 0.02], [0.018, 0.035], [0.02, 0.06]], C.ormolu, a * 0.13, y - 0.02, 0.16, { seg: 14, t: 0.0015 }));
        g.add(Y(0.011, 0.011, 0.14, 0xf0e8d0, a * 0.13, y + 0.11, 0.16, { t: 0.0015 }));
        if (o.lit) g.add(T.glow(0xffd070, 0.012, 0.03, 0.012, a * 0.13, y + 0.2, 0.16));
      });
      return g;
    },
  });

  R('aubusson-fauteuil', {
    name: '오뷔송 태피스트리 안락의자', room: '앙기앵 빌라 응접실', kind: 'floor', size: [0.64, 0.98, 0.62],
    desc: '원작 I: "quatre fauteuils d’Aubusson" — 뤼팽 일당이 털어 간 진품. 고증 추정: 루이 16세 "à la reine" 안락의자, 금칠 틀과 홈 새긴 다리, 크림 바탕에 장미 다발을 짠 오뷔송 태피스트리 좌판·등판.',
    build: () => {
      const g = grp(); const fr = C.gilt, sh = 0.44;
      const tap = tx('aubusson', 128, 128, (c, w, h) => { c.fillStyle = '#e4d8b8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12); const r = rnd(14); for (let i = 0; i < 9; i++) { const x = 20 + r() * (w - 40), y = 20 + r() * (h - 40); c.fillStyle = ['#b85a5a', '#c88a7a', '#6a8a5a'][i % 3]; c.beginPath(); c.arc(x, y, 6 + r() * 5, 0, 7); c.fill(); } c.fillStyle = '#4a6a3a'; c.fillRect(w / 2 - 2, h * 0.55, 4, 30); });
      const tm = tmat('aubusson', tap);
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(fluteLeg(sh - 0.08, 0.024, fr, a * 0.27, 0, b * 0.25))));
      g.add(B(0.62, 0.08, 0.58, fr, 0, sh - 0.04, 0, { t: 0.003 }), B(0.56, 0.06, 0.52, 0xe4d8b8, 0, sh + 0.03, 0.02, { t: 0.002 }), flat(0.54, 0.5, tm, 0, sh + 0.062, 0.02));
      g.add(ext(shape([[-0.3, 0], [0.3, 0], [0.3, 0.4], [0.18, 0.5], [0, 0.52], [-0.18, 0.5], [-0.3, 0.4]]), 0.05, fr, 0, sh + 0.04 + 0.26, -0.27, { t: 0.003 }));
      g.add(plane(0.5, 0.42, tm, 0, sh + 0.3, -0.24));
      [-1, 1].forEach((a) => { g.add(B(0.04, 0.24, 0.04, fr, a * 0.29, sh + 0.12, 0.22, { t: 0.002 })); g.add(B(0.05, 0.035, 0.48, fr, a * 0.29, sh + 0.24, -0.02, { t: 0.002 })); });
      return g;
    },
  });

  // =====================================================================
  // 방 7~9. 모르트피에르 (VII·VIII)
  // =====================================================================
  // 피카르디 백악 블록과 부싯돌 텍스처(큰 면용)
  const chalkTex = (k, wet) => tx('chalk-' + k, 256, 256, (c, w, h) => {
    c.fillStyle = wet ? '#8a847a' : '#c9c3b2'; c.fillRect(0, 0, w, h);
    const r = rnd(k.length * 31 + (wet ? 7 : 3));
    for (let row = 0; row < 8; row++) {
      let x = -r() * 30; const y = row * 32;
      while (x < w) { const bw = 40 + r() * 34; c.fillStyle = `rgba(${wet ? '60,58,52' : '150,144,130'},${0.25 + r() * 0.3})`; c.fillRect(x + 2, y + 2, bw - 4, 28); c.strokeStyle = wet ? 'rgba(30,30,28,.6)' : 'rgba(110,104,92,.7)'; c.lineWidth = 2; c.strokeRect(x, y, bw, 32); if (r() > 0.6) { c.fillStyle = '#3a3a3e'; c.beginPath(); c.ellipse(x + bw / 2, y + 16, 5 + r() * 4, 3 + r() * 3, r() * 3, 0, 7); c.fill(); } x += bw; }
    }
    c.fillStyle = 'rgba(70,90,50,.35)'; for (let i = 0; i < 14; i++) c.fillRect(r() * w, r() * h * 0.3 + (wet ? h * 0.6 : 0), 20 + r() * 30, 6 + r() * 10);
    if (wet) { c.fillStyle = 'rgba(20,20,18,.35)'; for (let i = 0; i < 9; i++) c.fillRect(r() * w, 0, 3 + r() * 5, h); }
  });
  const stone = (w, h, d, k, x, y, z, o = {}) => M(new THREE.BoxGeometry(w, h, d), tmat('chalk-' + k + (o.wet ? 'w' : ''), chalkTex(k, o.wet)), x, y, z, Object.assign({ t: 0.01 }, o));

  R('mortepierre-gate', {
    name: '모르트피에르 정문과 두 탑', room: '모르트피에르 정문 평지', kind: 'floor', size: [15.0, 9.24, 4.23],
    desc: '원작 VII: 작은 평지(esplanade) 끝 "porte massive, bardée de fer, hérissée de clous" — 철판을 두르고 못이 박힌 육중한 문, 양옆에 큰 탑 둘. 탑 오른쪽 성벽(courtine)에 사람이 올라설 수 있는 틈(brèche). 세바스티아니의 아내가 문을 열어 후작을 들였다. 고증 추정: 피카르디 백악 블록과 부싯돌로 쌓은 13~14세기 성문 — 문 통로 폭 2.4·높이 3.6m 떡갈나무 두 짝 문, 지름 4m 원탑(허물어진 꼭대기 7~8m), 양쪽 성벽 높이 5.5m·두께 2m, 오른쪽 성벽 끝의 무너진 틈과 돌 더미, 담쟁이. 앞면(+z)이 평지 쪽. 상태: o.open 이면 문 한 짝이 안으로 열림.',
    build: (o = {}) => {
      const g = grp(); const tm = tmat('chalk-gate', chalkTex('gate'));
      [[-3.4, 8.0], [3.4, 7.0]].forEach(([x, h], i) => {
        g.add(M(new THREE.CylinderGeometry(2.0, 2.1, h, 18), tm, x, h / 2, 0.1, { t: 0.012 }));
        for (let k = 0; k < 5; k++) { const a = PI * 0.15 + k * PI * 0.17, mh = 0.5 + ((k + i) % 3) * 0.35; g.add(stone(0.8, mh, 0.7, 'gate', x + Math.cos(a) * 1.7, h + mh / 2, 0.1 + Math.sin(a) * 1.7)); }
        g.add(B(0.15, 0.6, 0.05, 0x141210, x + 0.6, h * 0.6, 2.06, { ink: false }), B(0.15, 0.6, 0.05, 0x141210, x - 0.4, h * 0.35, 2.08, { ink: false }));
      });
      g.add(stone(2.8, 2.0, 2.0, 'gate', 0, 5.0, 0, {}), stone(2.8, 0.25, 2.0, 'gate', 0, 6.12, 0));
      const arch = ext(shape([[-1.2, 0], [1.2, 0], [1.2, 3.0], [0.7, 3.5], [0, 3.7], [-0.7, 3.5], [-1.2, 3.0]]), 0.02, 0x0e0c0a, 0, 1.85, 1.0, { ink: false });
      g.add(arch);
      [-1, 1].forEach((a) => g.add(stone(0.25, 4.0, 2.0, 'gate', a * 1.33, 2.0, 0)));
      const nails = tx('door-nails', 128, 256, (c, w, h) => { c.fillStyle = '#4a3420'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2e2014'; c.lineWidth = 3; for (let i = 0; i < w; i += 21) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); } c.fillStyle = '#3a2a20'; [0.12, 0.42, 0.72].forEach((y) => c.fillRect(0, h * y, w, 18)); c.fillStyle = '#1a1612'; for (let y = 10; y < h; y += 16) for (let x = 8; x < w; x += 16) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); } });
      [-1, 1].forEach((a) => {
        const lf = grp(M(new THREE.BoxGeometry(1.2, 3.5, 0.14), tmat('door-nails', nails), -a * 0.6, 0, 0, { t: 0.006 }));
        [-1.1, 0, 1.1].forEach((yy) => lf.add(B(1.2, 0.12, 0.02, C.rust, -a * 0.6, yy, 0.08, { t: 0.002 })));
        if (a < 0) lf.add(tor(0.09, 0.015, C.rust, 1.0, 0, 0.1));
        const h = grp(lf); h.position.set(a * 1.2, 1.75, 0.85); if (o.open && a > 0) h.rotation.y = -1.3; g.add(h);
      });
      [-1, 1].forEach((a) => {
        g.add(stone(2.2, 5.5, 2.0, 'gate', a * 6.4, 2.75, -0.1));
        if (a > 0) { g.add(stone(0.6, 1.2, 2.0, 'gate', 7.2, 6.1, -0.1)); }
      });
      const r = rnd(66); for (let i = 0; i < 9; i++) { const hh = 0.3 + r() * 0.3; g.add(stone(0.4 + r() * 0.5, hh, 0.4 + r() * 0.4, 'gate', 5.8 + r() * 1.4, hh / 2, 1.2 + r() * 0.6, { ry: r() * 3 })); }
      for (let i = 0; i < 6; i++) g.add(S(0.5 + r() * 0.4, C.ivy, -4.5 + r() * 9, 2.5 + r() * 3.5, 1.9, { s: [1.3, 1.6, 0.25], ink: false }));
      return g;
    },
  });

  R('tether-borne', {
    name: '쇠고리 박힌 경계석', room: '모르트피에르 정문 평지', kind: 'floor', size: [0.46, 0.82, 0.46],
    desc: '원작 VII: 평지 둘레, 말고삐를 묶는 쇠고리가 박힌 경계석(borne) — 후작과 세바스티아니가 말을 매던 곳. 고증 추정: 백악 돌기둥(지름 0.42·높이 0.8m), 둥근 머리, 녹슨 쇠고리와 꺾쇠, 이끼.',
    build: () => {
      const g = grp(lathe([[0.22, 0], [0.21, 0.5], [0.19, 0.65], [0.14, 0.75], [0.06, 0.8], [0, 0.81]], C.chalk, 0, 0, 0, { seg: 14, t: 0.006 }));
      g.add(B(0.04, 0.05, 0.04, C.rust, 0, 0.55, 0.2, { t: 0.002 }), tor(0.06, 0.011, C.rust, 0, 0.49, 0.23, { ts: 16 }));
      g.add(S(0.1, C.moss, 0.1, 0.06, 0.15, { s: [1.4, 0.4, 1], ink: false }));
      return g;
    },
  });

  R('laurel-bush', {
    name: '월계수·회양목 덤불', room: '모르트피에르 정문 평지', kind: 'floor', size: [1.6, 1.4, 1.3],
    desc: '원작 VII: 문 앞 평지 둘레의 월계수와 회양목 덤불 — 뤼팽이 숨어 후작과 세바스티아니를 엿본 곳("Ce soir… à dix heures, je reviendrai… La trappe est là…"). 고증 추정: 높이 1.4m 짙은 녹색 상록 덤불 무더기, 겨울 잎.',
    build: () => {
      const g = grp(); const r = rnd(19);
      [[0, 0.6, 0, 0.6], [0.45, 0.45, 0.15, 0.42], [-0.45, 0.5, -0.1, 0.45], [0.1, 1.0, -0.05, 0.4], [-0.2, 0.35, 0.35, 0.35]].forEach(([x, y, z, rr], i) => g.add(M(new THREE.IcosahedronGeometry(rr, 1), i % 2 ? 0x2f4a2a : 0x3a5a32, x, y, z, { t: 0.01, edges: false })));
      for (let i = 0; i < 4; i++) g.add(Y(0.025, 0.035, 0.4, 0x4a3a26, (r() - 0.5) * 0.4, 0.2, (r() - 0.5) * 0.3, { t: 0.003 }));
      return g;
    },
  });

  R('citerne', {
    name: '성벽 안 저수조', room: '모르트피에르 성벽 안', kind: 'floor', size: [1.8, 0.74, 2.21],
    desc: '원작 VII: 성벽 틈을 넘으면 관리인 별장, 벽난로 덮개 흔적의 벽 조각, 저수조(citerne), 예배당 아치, 무너진 돌 더미. 고증 추정: 1.8m 사각 백악 우물 둔덕(높이 0.75m), 갓돌 일부 무너짐, 녹슨 쇠창살 덮개 반쪽, 검은 물.',
    build: () => {
      const g = grp();
      [[0, -0.75, 1.8, 0.3], [0, 0.75, 1.8, 0.3], [-0.75, 0, 0.3, 1.2], [0.75, 0, 0.3, 1.2]].forEach(([x, z, w, d], i) => g.add(stone(w, i === 1 ? 0.55 : 0.7, d, 'cit', x, i === 1 ? 0.275 : 0.35, z)));
      g.add(B(1.2, 0.02, 1.2, 0x10161a, 0, 0.3, 0, { ink: false }));
      for (let i = 0; i < 6; i++) g.add(B(0.03, 0.03, 0.6, C.rust, -0.5 + i * 0.2, 0.72, -0.3, { t: 0.002 }));
      g.add(B(1.2, 0.03, 0.04, C.rust, 0, 0.72, -0.02, { t: 0.002 }));
      g.add(stone(0.45, 0.25, 0.35, 'cit', 0.4, 0.125, 1.05, { ry: 0.5 }));
      return g;
    },
  });

  R('chapel-arcade', {
    name: '무너진 예배당 아치', room: '모르트피에르 성벽 안', kind: 'floor', size: [4.82, 5.39, 1.01],
    desc: '원작 VII: 성벽 안의 예배당 아치(arcade d’une chapelle). 고증 추정: 13세기 뾰족아치(폭 3m), 백악 기둥 둘(0.8m 각, 높이 3.2m)과 홍예석, 한쪽 어깨가 무너짐, 담쟁이.',
    build: () => {
      const g = grp();
      [-1, 1].forEach((a) => { g.add(stone(0.8, 3.2, 0.8, 'chap', a * 1.9, 1.6, 0)); g.add(stone(0.95, 0.25, 0.95, 'chap', a * 1.9, 3.3, 0)); });
      const n = 9;
      for (let i = 0; i < n; i++) {
        if (i === 7) continue;
        const t = i / (n - 1), side = t < 0.5 ? -1 : 1, tt = t < 0.5 ? t * 2 : (1 - t) * 2;
        const a = tt * PI / 2.6, x = side * (1.9 - Math.sin(a) * 1.9 * 0.95), y = 3.45 + Math.sin(tt * PI / 2) * 1.6;
        g.add(stone(0.7, 0.5, 0.75, 'chap', x * (1 - tt * 0.05), y, 0, { rz: side * (PI / 2 - a) * -0.8 }));
      }
      g.add(S(0.6, C.ivy, -1.9, 2.4, 0.42, { s: [0.9, 2.0, 0.2], ink: false }), S(0.4, C.ivyL, 1.6, 4.4, 0.4, { s: [1.4, 1, 0.3], ink: false }));
      return g;
    },
  });

  R('ivy-stair', {
    name: '망루 잔해와 담쟁이 커튼 뒤 계단', room: '모르트피에르 성벽 안(순찰로 끝)', kind: 'floor', size: [8.05, 2.6, 3.68],
    desc: '원작 VII: 순찰로 한쪽 끝, 거의 지면까지 깎인 거대한 망루(donjon) — "두 연인의 탑". 지면의 담쟁이 커튼(rideau de lierre)을 들추면 내려가는 계단. 후작과 세바스티아니가 여기로 내려가고 아내는 테라스에서 망봤다. 세 아들이 총을 들고 지키는 길이라 뤼팽은 강 쪽 절벽을 택했다. 고증 추정: 지름 9m 원형 망루의 밑동(높이 1.2~2.2m 고리 벽, 두께 1.2m) 앞쪽 낮은 문(폭 0.9·높이 1.7m), 문턱 둔덕에서 아래로 사라지는 돌계단, 위에서 늘어진 담쟁이. 상태: o.open 이면 담쟁이가 한쪽으로 걷혀 어두운 계단이 보인다.',
    build: (o = {}) => {
      const g = grp(); const r = rnd(29);
      for (let i = 0; i < 9; i++) {
        const a = -PI * 0.35 + i * PI * 0.0875, x = Math.sin(a) * 3.6, z = -Math.cos(a) * 3.6 + 2.6, h = i === 4 ? 2.3 : 1.2 + r() * 1.0;
        if (i === 4) { g.add(stone(1.6, 0.55, 1.2, 'don', x, 2.0, z), stone(0.35, 1.75, 1.2, 'don', x - 0.62, 0.875, z), stone(0.35, 1.75, 1.2, 'don', x + 0.62, 0.875, z)); g.add(B(0.9, 1.75, 0.04, 0x0a0908, x, 0.875, z - 0.5, { ink: false })); for (let s = 0; s < 4; s++) g.add(stone(0.88, 0.16, 0.25, 'don', x, 0.5 - s * 0.14, z - 0.1 - s * 0.22)); continue; }
        g.add(stone(1.25, h, 1.2, 'don', x, h / 2, z, { ry: -a }));
      }
      const ivy = tx('ivy-curtain', 128, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const rr = rnd(5); for (let i = 0; i < 260; i++) { c.fillStyle = ['#2f4a24', '#3a5a2a', '#4a6a32'][i % 3]; c.beginPath(); c.ellipse(rr() * w, rr() * h, 6, 4, rr() * 3, 0, 7); c.fill(); } c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(10 + i * 22, 0); c.lineTo(14 + i * 22, h); c.stroke(); } });
      const dz = 2.6 - 3.6 + 0.62;
      // The path faces the reverse of this ruin. Carry the curtain round
      // the exterior lip as well, in the same state as the inside leaf.
      const strands=tx('ivy-overhang',256,384,(c,w,h)=>{
        const rand=rnd(914);
        for(let i=0;i<27;i++){
          const x=w*(i+.5)/27,f=rand()*6,len=h*(.48+.52*rand());
          for(let y=0;y<len;y+=8+rand()*5){
            const u=x+7*Math.sin(y*.025+f);
            c.fillStyle='#423d2a';c.fillRect(u-1,y,2,13);
            c.save();c.translate(u,y);c.rotate((rand()-.5)*2.4);
            c.fillStyle=['#4c6237','#3a4e2c','#536938','#63713e'][Math.floor(rand()*4)];
            c.beginPath();c.moveTo(0,18);c.lineTo(-9,2);c.lineTo(-5,-5);
            c.lineTo(0,0);c.lineTo(6,-6);c.lineTo(10,2);c.closePath();c.fill();
            c.restore();
          }
        }
      });
      g.add(plane(o.open?.32:1.52,2.19,amat('ivy-overhang',strands),o.open?-.62:0,1.135,-1.59,{ry:PI}));
      if (o.open) g.add(plane(0.45, 1.75, amat('ivy-curtain', ivy), -0.55, 0.875, dz + 0.02, { ry: 0.5 }));
      else g.add(plane(1.05, 1.8, amat('ivy-curtain', ivy), 0, 0.9, dz + 0.02));
      g.add(S(0.6, C.ivy, 0, 2.3, dz - 0.2, { s: [1.6, 0.5, 0.8], ink: false }));
      return g;
    },
  });

  R('booklet-1824', {
    name: '1824년 소책자 «Une visite à Mortepierre»', room: '모르트피에르(오말 가판대)', kind: 'hand', size: [0.14, 0.01, 0.21],
    desc: '원작 VII: 르 발뤼가 오말 신문 가판대에서 10수에 산 낡고 더러운 소책자 «Une visite à Mortepierre, 1824, avec dessins et plans». 망루 도면: 지상 3층은 깎여 없어짐, 바위를 파서 만든 지하 2층 — 한 층은 잔해로 메워졌고 다른 층이 고문실(salle des tortures). 계단과 고문실 사이 문 둘과 작은 방(réduit), 강 쪽 절벽면으로 난 작은 창. 전설 "La Tour des Deux-Amants". 고증 추정: 14×21cm 누런 표지 소책자, 얼룩. 상태: o.open 이면 단면도 쪽을 펼침.',
    build: (o = {}) => {
      if (!o.open) return leaf('booklet-cover', 0.14, 0.21, '#c8b48a', (c, w, h) => {
        c.strokeStyle = '#5a4a32'; c.lineWidth = 3; c.strokeRect(10, 10, w - 20, h - 20);
        textLines(c, ['UNE VISITE', 'À', 'MORTEPIERRE'], w / 2, 90, 34, 'bold 26px serif', '#3a2e1e');
        textLines(c, ['1824', '', 'avec dessins et plans'], w / 2, 230, 26, 'italic 18px serif', '#3a2e1e');
        c.fillStyle = 'rgba(90,70,40,.25)'; c.beginPath(); c.arc(w * 0.7, h * 0.8, 30, 0, 7); c.fill();
      }, 0, 0, 0, { col: 0xc8b48a });
      const g = grp();
      g.add(leaf('booklet-plan', 0.14, 0.21, '#e4d8bc', (c, w, h) => {
        c.strokeStyle = '#3a2e1e'; c.lineWidth = 2; c.font = 'italic 13px serif'; c.fillStyle = '#3a2e1e'; c.textAlign = 'center'; c.fillText('Coupe du donjon', w / 2, 24);
        c.setLineDash([5, 4]); c.strokeRect(50, 40, 160, 90); c.setLineDash([]);
        c.beginPath(); c.moveTo(20, 130); c.lineTo(w - 20, 130); c.stroke();
        c.fillStyle = 'rgba(120,100,70,.35)'; c.fillRect(50, 140, 160, 70); c.strokeRect(50, 140, 160, 70); c.strokeRect(50, 220, 160, 110);
        c.fillStyle = '#3a2e1e'; c.font = '10px serif'; c.fillText('décombres', 130, 180); c.fillText('salle des tortures', 130, 280);
        c.strokeRect(210, 240, 30, 14); c.fillText('Ligier', 236, 300);
        for (let i = 0; i < 8; i++) c.strokeRect(24, 132 + i * 24, 18, 12);
        c.fillRect(46, 250, 6, 20); c.fillRect(46, 300, 6, 20);
      }, 0.072, 0.002, 0, { col: 0xe4d8bc }));
      g.add(leaf('booklet-inside', 0.14, 0.21, '#e4d8bc', (c, w, h) => { for (let i = 0; i < 20; i++) scrawl(c, 18, 30 + i * 18, 200, 'rgba(50,40,30,.6)', i + 40, 1.2); }, -0.072, 0.002, 0, { col: 0xe4d8bc }));
      g.add(B(0.29, 0.002, 0.215, 0xc8b48a, 0, 0.001, 0, { t: 0.0006 }));
      return g;
    },
  });

  R('lucarne-tunnel', {
    name: '절벽의 채광창 굴(쇠창살 셋)', room: '모르트피에르 절벽', kind: 'floor', size: [3.0, 2.6, 3.4],
    desc: '원작 VII: 오른쪽 위 빛 한 줄기 — 너비 꽤 되는, 깊이 3m 이상 복도처럼 파인 구멍, 안쪽 끝은 훨씬 좁고 쇠창살 셋. 원작 VIII: 창은 고문실 바닥에서 5~6m, 강에서 약 50m. 녹슬어 부서지기 쉬운 창살 하나를 아래쪽에서 줄로 잘라 벌리고 줄사다리를 고정. 고증 추정: 백악 절벽 덩어리(3.0×2.6m 단면, 깊이 3.4m)를 뚫은 굴 — 바깥 입구 1.0×0.8m, 안쪽 0.5×0.45m, 녹슨 쇠창살 셋(지름 2.5cm), 입구의 뿌리 덤불. 앞면(+z)이 바깥(강 쪽), −z 끝이 고문실. 상태: o.cut 이면 왼쪽 창살 아래가 잘려 바깥으로 휘어 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 3.0, H = 2.6, D = 3.4, ow = 1.0, oh = 0.8, oy = 1.0, iw = 0.5, ih = 0.45, iy = 1.15;
      g.add(stone(W, oy, D, 'cliff', 0, oy / 2, 0, { wet: true }), stone(W, H - oy - oh, D, 'cliff', 0, oy + oh + (H - oy - oh) / 2, 0, { wet: true }));
      [-1, 1].forEach((a) => g.add(stone((W - ow) / 2, oh, D, 'cliff', a * (ow / 2 + (W - ow) / 4), oy + oh / 2, 0, { wet: true })));
      // 안으로 좁아지는 굴 벽
      const sl = Math.atan2((ow - iw) / 2, D), sv = Math.atan2(oh - ih - (iy - oy), D);
      [-1, 1].forEach((a) => g.add(B(0.06, oh, Math.hypot(D, (ow - iw) / 2), C.wet, a * ((ow + iw) / 4), oy + oh / 2, 0, { ry: a * sl, t: 0.004 })));
      g.add(B(ow, 0.06, Math.hypot(D, iy - oy), 0x5a5448, 0, oy + (iy - oy) / 2 + 0.03, 0, { rx: -Math.atan2(iy - oy, D), t: 0.004 }));
      g.add(B(ow, 0.06, D, C.wet, 0, oy + oh - 0.03 - (oh - ih - (iy - oy)) / 2, 0, { rx: Math.atan2(oh - ih - (iy - oy), D), t: 0.004 }));
      // 안쪽 끝 판과 창살
      const zb = -D / 2 + 0.06;
      g.add(B((ow - iw) / 2, oh, 0.12, C.wet, -(iw / 2 + (ow - iw) / 4), oy + oh / 2, zb, { t: 0.004 }), B((ow - iw) / 2, oh, 0.12, C.wet, iw / 2 + (ow - iw) / 4, oy + oh / 2, zb, { t: 0.004 }));
      g.add(B(iw, iy - oy, 0.12, C.wet, 0, oy + (iy - oy) / 2, zb, { t: 0.004 }), B(iw, oy + oh - iy - ih, 0.12, C.wet, 0, iy + ih + (oy + oh - iy - ih) / 2, zb, { t: 0.004 }));
      g.add(T.glow(0xd8a050, iw * 0.9, ih * 0.9, 0.01, 0, iy + ih / 2, zb - 0.06));
      [-0.15, 0, 0.15].forEach((x, i) => {
        if (o.cut && i === 0) { g.add(Y(0.0125, 0.0125, ih * 0.6, C.rust, x, iy + ih * 0.7, zb + 0.02, { t: 0.002 })); g.add(Y(0.0125, 0.0125, ih * 0.45, C.rustL, x, iy + ih * 0.3, zb + 0.13, { rx: 0.9, t: 0.002 })); }
        else g.add(Y(0.0125, 0.0125, ih + 0.06, C.rust, x, iy + ih / 2, zb + 0.02, { t: 0.002 }));
      });
      const r = rnd(4); for (let i = 0; i < 6; i++) { g.add(Y(0.012, 0.02, 0.5 + r() * 0.4, 0x4a3a26, -1.1 + r() * 2.2, 0.6 + r() * 1.6, D / 2 + 0.05, { rz: (r() - 0.5) * 2, t: 0.002 })); }
      g.add(M(new THREE.IcosahedronGeometry(0.35, 1), 0x3a4a2a, 1.05, 0.75, D / 2 + 0.1, { t: 0.006, s: [1.2, 0.8, 0.6] }), M(new THREE.IcosahedronGeometry(0.28, 1), 0x2f4024, -1.0, 2.1, D / 2 + 0.08, { t: 0.006, s: [1.3, 0.8, 0.5] }));
      return g;
    },
  });

  R('joined-ladder', {
    name: '이어 붙인 15m 사다리', room: '모르트피에르 절벽(리지에 강)', kind: 'floor', size: [0.56, 15.0, 4.3],
    desc: '원작 VII: 그로냐르가 사다리 3~4개를 이어 붙여 만든 15m 사다리 — 밤 9시 넘어 강 한가운데 세우고, 보트 앞부분을 두 가로대 사이에 끼우고 뒤를 강둑에 박아 고정. 절벽 첫 턱(ressaut)까지. 고증 추정: 소나무 사다리 넷(각 4.2m, 폭 0.45m)을 0.5m씩 겹쳐 밧줄로 동임, 가로대 간격 0.3m, 절벽 쪽(−z)으로 약 15° 기울임(아래 끝 y=0이 강바닥).',
    build: () => {
      const g = grp(); const lad = grp(); const segL = 4.2, n = 4, ov = 0.5, total = n * segL - (n - 1) * ov;
      for (let s = 0; s < n; s++) {
        const y0 = s * (segL - ov), wd = 0.45 - (s % 2) * 0.04;
        [-1, 1].forEach((a) => lad.add(B(0.05, segL, 0.07, s % 2 ? C.pine : 0xa88a5a, a * wd / 2, y0 + segL / 2, (s % 2) * 0.07, { t: 0.003 })));
        for (let i = 0; i < 14; i++) lad.add(Y(0.016, 0.016, wd, C.pineD, 0, y0 + 0.15 + i * 0.3, (s % 2) * 0.07, { rz: PI / 2, ink: false }));
        if (s) [-1, 1].forEach((a) => [0.1, 0.4].forEach((yy) => lad.add(Y(0.05, 0.05, 0.06, 0xb89a6a, a * wd / 2, y0 + yy, 0.035, { ink: false }))));
      }
      lad.rotation.x = -Math.asin(4.0 / total); lad.position.z = 2.0; g.add(lad);
      return g;
    },
  });

  R('climb-rope', {
    name: '가늘고 튼튼한 밧줄 50~60m', room: '모르트피에르 절벽', kind: 'hand', size: [0.44, 0.1, 0.44],
    desc: '원작 VII: 르 발뤼가 마련한, 허리에 감을 수 있는 아주 가늘고 튼튼한 밧줄 50~60m. 뤼팽은 거추장스러워 한쪽 끝을 바지 버클(boucle de son pantalon)에 묶어 풀리게 했다(돌아올 때 난간처럼). 원작 VIII: 그 밧줄에서 같은 길이 두 가닥을 잘라 즉석 줄사다리의 세로대로. 고증 추정: 지름 9mm 삼 밧줄을 지름 0.4m로 감은 사리.',
    build: () => {
      const g = grp();
      for (let i = 0; i < 6; i++) g.add(tor(0.18 - (i % 3) * 0.008, 0.0055, 0xc8b080, 0, 0.012 + i * 0.013, 0, { rx: PI / 2, ts: 32, ink: false }));
      g.add(tor(0.05, 0.0055, 0xc8b080, 0.18, 0.04, 0.05, { ts: 16, ink: false }), Y(0.0055, 0.0055, 0.12, 0xc8b080, 0.17, 0.02, 0.14, { rx: PI / 2, ink: false }));
      for (let i = 0; i < 3; i++) g.add(tor(0.012, 0.004, 0x8a7a5a, Math.cos(i * 2.1) * 0.18, 0.04, Math.sin(i * 2.1) * 0.18, { ry: i * 2.1, ink: false }));
      return g;
    },
  });

  R('lime-file', {
    name: '강력한 줄(lime)', room: '모르트피에르 절벽', kind: 'hand', size: [0.32, 0.022, 0.03],
    desc: '원작 VIII: 강력한 줄(lime)로 녹슬어 부서지기 쉬운 쇠창살 하나의 아래를 잘라 벌렸다. 고증 추정: 길이 32cm 평줄(날 20cm, 줄눈 새김), 너도밤나무 손잡이와 쇠 고리.',
    build: () => {
      const g = grp();
      const ft = tx('file-teeth', 128, 16, (c, w, h) => { c.fillStyle = '#5a5c5e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a2c2e'; c.lineWidth = 1; for (let i = 0; i < w; i += 3) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 4, h); c.stroke(); } });
      g.add(B(0.2, 0.006, 0.02, C.steel, 0.05, 0.011, 0, { t: 0.0008 }), flat(0.198, 0.019, tmat('file-teeth', ft), 0.05, 0.0141, 0));
      g.add(B(0.03, 0.004, 0.008, C.steel, -0.065, 0.011, 0, { ink: false }));
      g.add(lathe([[0.008, 0], [0.011, 0.02], [0.011, 0.08], [0.009, 0.1]], C.beech, -0.08, 0.011, 0, { seg: 12, rz: PI / 2, t: 0.001 }));
      g.add(Y(0.0115, 0.0115, 0.008, C.steel, -0.082, 0.011, 0, { rz: PI / 2, ink: false }));
      return g;
    },
  });

  R('shrub-ladder', {
    name: '관목 가로대 즉석 줄사다리', room: '모르트피에르 절벽', kind: 'hand', size: [0.46, 0.21, 0.21],
    desc: '원작 VIII: 절벽 홈의 관목 12개를 칼로 같은 길이로 잘라 가로대로, 밧줄에서 같은 길이 두 가닥을 잘라 세로대로 — 약 6m 줄사다리. 창살에 고정해 도브레크를 끌어올렸다. 고증 추정: 굵기 제각각인 관목 가지(길이 0.4m) 12개, 간격 0.5m. 기본은 말아 묶은 상태. 상태: o.hung 이면 6m로 늘어뜨린 모습(위 끝 y=6).',
    build: (o = {}) => {
      const g = grp(); const r = rnd(12);
      if (o.hung) {
        [-1, 1].forEach((a) => g.add(Y(0.0055, 0.0055, 6.0, 0xc8b080, a * 0.19, 3.0, 0, { ink: false })));
        for (let i = 0; i < 12; i++) g.add(Y(0.012 + r() * 0.008, 0.015 + r() * 0.008, 0.42, 0x5a4a2e, (r() - 0.5) * 0.02, 0.25 + i * 0.5, 0, { rz: PI / 2 + (r() - 0.5) * 0.12, t: 0.0015 }));
        return g;
      }
      for (let i = 0; i < 12; i++) g.add(Y(0.012 + r() * 0.008, 0.015 + r() * 0.008, 0.42, 0x5a4a2e, (r() - 0.5) * 0.04, 0.02 + (i % 4) * 0.028, -0.06 + Math.floor(i / 4) * 0.05, { rz: PI / 2, ry: (r() - 0.5) * 0.2, t: 0.0015 }));
      [-1, 1].forEach((a) => g.add(tor(0.1, 0.0055, 0xc8b080, a * 0.16, 0.105, 0, { ry: PI / 2, ts: 20, ink: false })));
      return g;
    },
  });

  R('rousselot-letter', {
    name: '루슬로 자매의 편지', room: '모르트피에르 절벽', kind: 'hand', size: [0.12, 0.002, 0.09],
    desc: '원작 VII·VIII: 맏이(라고 뤼팽이 믿은) 외프라지 루슬로가 써 준 소개 편지 — "Il faut avoir toute confiance dans le porteur de ce mot… Tout est prêt pour la fuite. — Euphrasie Rousselot." 뤼팽은 창살 사이로 던졌다. 실은 의심 많은 맏이 아델라이드가 경고 삼아 동생 이름으로 서명한 것이라 도브레크는 뤼팽을 간파하고 절벽 턱에서 찔렀다(장면은 만들지 않는다). 고증 추정: 12×9cm 연보라 편지지, 노부인의 가늘고 기울어진 필체.',
    build: () => leaf('rousselot', 0.12, 0.09, '#e8e0ec', (c, w, h) => {
      textLines(c, ['Il faut avoir', 'toute confiance', 'dans le porteur', 'de ce mot…', 'Tout est prêt', 'pour la fuite.'], 14, 20, 22, 'italic 17px cursive', '#3a3040', 'left');
      textLines(c, ['Euphrasie Rousselot.'], w - 16, h - 30, 0, 'italic 18px cursive', '#3a3040', 'right');
    }, 0, 0, 0, { col: 0xe8e0ec, ry: 0.1 }),
  });

  R('vault-pillar', {
    name: '고문실 궁륭 기둥', room: '모르트피에르 고문실', kind: 'floor', size: [2.5, 5.8, 2.5],
    desc: '원작 VIII: 넓고 불규칙한 둥근 방, 거대한 기둥 네 개(quatre énormes piliers)가 궁륭을 받쳐 공간을 고르지 않게 나눈다. 기둥 위로 비스듬한 빛이 춤춘다. 고증 추정: 바위를 파고 백악 블록으로 덧쌓은 팔각 기둥(지름 1.0m, 높이 4.2m), 받침과 주두, 사방으로 갈라져 오르는 궁륭 리브 시작부, 바닥에서 1m까지 젖어 검은 띠.',
    build: () => {
      const g = grp(); const tm = tmat('chalk-pil', chalkTex('pil', true));
      g.add(M(new THREE.CylinderGeometry(0.62, 0.66, 0.35, 8), tm, 0, 0.175, 0, { t: 0.008 }));
      g.add(M(new THREE.CylinderGeometry(0.5, 0.5, 3.6, 8), tm, 0, 0.35 + 1.8, 0, { t: 0.008 }));
      g.add(M(new THREE.CylinderGeometry(0.52, 0.52, 1.0, 8, 1, true), T.mat(0x4a4640, { transparent: true, opacity: 0.45 }), 0, 0.85, 0, { ink: false }));
      g.add(stone(1.25, 0.3, 1.25, 'pil', 0, 4.1, 0, { wet: true }));
      for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; g.add(stone(0.32, 1.7, 0.4, 'pil', Math.cos(a) * 0.62, 4.95, Math.sin(a) * 0.62, { wet: true, ry: -a, rz: 0.75 })); g.children[g.children.length - 1].rotation.set(0, -a, 0.75); }
      return g;
    },
  });

  R('grabat', {
    name: '초라한 침상과 오래된 쇠사슬', room: '모르트피에르 고문실', kind: 'floor', size: [1.95, 1.0, 1.0],
    desc: '원작 VIII: 도브레크는 초라한 침상(grabat)에 오래된 쇠사슬로 묶였고, 침상은 벽에 박힌 쇠갈고리에 사슬로 이어졌다. 발목과 손목엔 가죽끈(lanières de cuir). 수위: 묶인 사람은 만들지 않는다 — 도브레크가 빠져나간 뒤의 빈 침상(설계서 0절). 고증 추정: 떡갈나무 판자 침상(0.8×1.9m, 높이 0.4m), 찢어진 짚 매트리스와 거친 담요, 풀린 가죽끈 넷, 침상 다리에서 벽(−z)의 쇠갈고리까지 늘어진 녹슨 사슬, 벽 고정 돌. 길이가 x, 앞면(+z)이 방 쪽.',
    build: () => {
      const g = grp(); const L = 1.9, W = 0.8, H = 0.4;
      g.add(B(L, 0.05, W, C.oakD, 0, H - 0.025, 0, { t: 0.004 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(B(0.08, H - 0.05, 0.08, C.oakD, a * (L / 2 - 0.06), (H - 0.05) / 2, b * (W / 2 - 0.06), { t: 0.003 }))));
      g.add(B(L - 0.08, 0.1, W - 0.08, 0xb8a070, 0, H + 0.05, 0, { t: 0.003 }), B(0.6, 0.03, W - 0.1, 0x6a5a48, 0.4, H + 0.11, 0.0, { t: 0.002, ry: 0.06 }));
      const r = rnd(3); for (let i = 0; i < 8; i++) g.add(B(0.1, 0.006, 0.012, 0xd8c090, -0.7 + r() * 1.4, H + 0.103, (r() - 0.5) * 0.6, { ink: false, ry: r() * 3 }));
      [[-0.75, 0.42], [-0.75, -0.42], [0.75, 0.42], [0.75, -0.42]].forEach(([x, z]) => { g.add(B(0.03, 0.22, 0.006, C.leatherR, x, H - 0.11, z, { t: 0.001, rz: 0.1 })); g.add(B(0.02, 0.015, 0.008, C.iron, x, H - 0.2, z, { ink: false })); });
      // 벽 쪽 갈고리와 사슬
      g.add(stone(0.3, 0.3, 0.12, 'grab', 0.2, 0.9, -W / 2 - 0.12, { wet: true }), B(0.03, 0.03, 0.1, C.rust, 0.2, 0.9, -W / 2 - 0.02, { t: 0.002 }), tor(0.04, 0.01, C.rust, 0.2, 0.86, -W / 2 + 0.03, { ry: PI / 2 }));
      const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([0.2 + t * 0.55, 0.85 - Math.sin(t * PI) * 0.45 - t * 0.25, -W / 2 + 0.04 + t * 0.05]); }
      pts.forEach(([x, y, z], i) => g.add(tor(0.022, 0.006, i % 3 ? C.rust : C.rustL, x, y, z, { ry: i % 2 ? PI / 2 : 0, ink: false })));
      for (let i = 0; i < 8; i++) g.add(tor(0.022, 0.006, C.rust, -0.3 + i * 0.04, 0.02, W / 2 + 0.06, { rx: i % 2 ? PI / 2 : 0, ink: false }));
      return g;
    },
  });

  R('alarm-bell', {
    name: '기둥에 매단 경보용 작은 종', room: '모르트피에르 고문실', kind: 'wall', size: [0.08, 0.74, 0.24],
    desc: '원작 VIII: 도브레크가 조금만 움직여도 옆 기둥에 매단 작은 종(sonnette)이 울리는 장치 — 줄이 침상의 사슬로 이어진다. 고증 추정: 기둥에 박은 쇠 브래킷, 판스프링 끝의 놋쇠 종(지름 8cm)과 추, 아래로 내려가 침상 쪽으로 꺾이는 노끈. 등이 기둥 면(z=0), 중심 높이 1.6m. 상태: o.ringing 이면 종이 기울고 추가 옆으로 쳐져 있다.',
    build: (o = {}) => {
      const g = grp(); const y = 1.6;
      g.add(B(0.06, 0.1, 0.02, C.iron, 0, y, 0.01, { t: 0.0015 }), B(0.012, 0.012, 0.16, C.iron, 0, y + 0.03, 0.09, { t: 0.0015 }));
      g.add(B(0.006, 0.12, 0.012, C.steel, 0, y + 0.0, 0.17, { ink: false, rx: o.ringing ? 0.3 : 0 }));
      const bell = grp(lathe([[0.04, 0], [0.038, 0.01], [0.03, 0.04], [0.018, 0.06], [0, 0.065]], C.brass, 0, 0, 0, { seg: 16, t: 0.0015 }), S(0.009, C.iron, o.ringing ? 0.02 : 0, 0.005, 0));
      bell.position.set(0, y - 0.1, 0.19); if (o.ringing) bell.rotation.x = 0.45; g.add(bell);
      g.add(Y(0.002, 0.002, 0.5, 0xb8a070, 0, y - 0.38, 0.2, { ink: false, rx: o.ringing ? 0.15 : 0 }), Y(0.002, 0.002, 0.25, 0xb8a070, 0, y - 0.63, 0.12, { ink: false, rx: 1.2 }));
      return g;
    },
  });

  R('escabeau-lamp', {
    name: '걸상 위의 램프', room: '모르트피에르 고문실', kind: 'floor', size: [0.38, 0.85, 0.3],
    desc: '원작 VIII: 걸상(escabeau) 위 램프 하나가 도브레크의 얼굴을 정면으로 비췄다. 세 아들 중 하나가 그 옆에서 파이프를 피우며 지켰다. 고증 추정: 떡갈나무 네 다리 걸상(높이 0.5m), 그 위 함석 폭풍 램프(lampe tempête, 높이 0.34m) — 석유통, 유리 갓과 철사 보호대, 손잡이. 상태: o.lit(기본 켜짐).',
    build: (o = {}) => {
      const g = grp(); const lit = o.lit !== false, h = 0.5;
      g.add(B(0.38, 0.04, 0.3, C.oakD, 0, h - 0.02, 0, { t: 0.003 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(B(0.035, h - 0.04, 0.035, C.oakD, a * 0.15, (h - 0.04) / 2, b * 0.11, { t: 0.002, rz: a * 0.08, rx: -b * 0.08 }))));
      g.add(B(0.3, 0.025, 0.025, C.oakD, 0, 0.15, 0, { t: 0.002 }));
      const l = grp(Y(0.075, 0.08, 0.07, 0x8a8a84, 0, 0.035, 0, { t: 0.002 }), Y(0.05, 0.05, 0.12, T.mat(lit ? 0xfff0c8 : 0xd8e0dc, { transparent: true, opacity: 0.55 }), 0, 0.13, 0, { ink: false }));
      for (let i = 0; i < 4; i++) l.add(B(0.005, 0.14, 0.005, 0x6a6a64, Math.cos(i * PI / 2) * 0.058, 0.13, Math.sin(i * PI / 2) * 0.058, { ink: false }));
      l.add(Y(0.06, 0.07, 0.04, 0x8a8a84, 0, 0.21, 0, { t: 0.002 }), Y(0.015, 0.02, 0.04, 0x8a8a84, 0, 0.25, 0), tor(0.07, 0.004, 0x6a6a64, 0, 0.27, 0, { arc: PI, ink: false }));
      if (lit) l.add(T.glow(0xffc870, 0.02, 0.04, 0.02, 0, 0.12, 0));
      l.position.y = h; g.add(l);
      return g;
    },
  });

  R('flambeau', {
    name: '쇠 촛대와 밀랍 초', room: '모르트피에르 고문실', kind: 'floor', size: [0.19, 0.63, 0.21],
    desc: '원작 VIII: 후작이 램프 외에 촛대(flambeaux) 세 개를 더 켜게 했다 — 기둥 위로 일렁이는 빛. 고증 추정: 바닥에 세우는 무쇠 세 발 촛대(높이 0.45m)와 굵은 밀랍 초, 촛농 흘린 자국. 상태: o.lit(기본 켜짐).',
    build: (o = {}) => {
      const g = grp(); const lit = o.lit !== false;
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; g.add(B(0.13, 0.016, 0.016, C.iron, Math.cos(a) * 0.055, 0.03, Math.sin(a) * 0.055, { ry: -a, rz: -0.35, t: 0.0015 })); }
      g.add(Y(0.012, 0.016, 0.42, C.iron, 0, 0.25, 0, { t: 0.002 }), Y(0.05, 0.03, 0.025, C.iron, 0, 0.47, 0, { t: 0.002 }));
      g.add(Y(0.022, 0.024, lit ? 0.12 : 0.14, 0xe8dcb8, 0, 0.48 + (lit ? 0.06 : 0.07), 0, { t: 0.0015 }), Y(0.03, 0.035, 0.012, 0xd8c8a0, 0, 0.485, 0, { ink: false }));
      if (lit) g.add(T.glow(0xffd070, 0.012, 0.03, 0.012, 0, 0.62, 0)); else g.add(B(0.002, 0.01, 0.002, C.black, 0, 0.625, 0, { ink: false }));
      return g;
    },
  });

  R('oubliette-trap', {
    name: '침상 발치의 함정 포석(망각의 구덩이)', room: '모르트피에르 고문실', kind: 'floor', size: [1.6, 0.06, 1.6],
    desc: '원작 VII·VIII: "La trappe est là…" — 침상 발치 바닥의 쇠고리(anneau)를 들어 돌리면 포석 하나가 기울며 검은 구멍이 열린다 = 전설의 바닥 없는 망각의 구덩이(oubliettes). 세바스티아니가 시연한 위협 장치. 고증 추정: 0.8m 각 포석 가운데 축으로 기우는 판, 녹슨 쇠고리와 꺾쇠, 둘레 젖은 포석. 상태: o.open 이면 포석이 70° 기울어 검은 구멍이 드러난다.',
    build: (o = {}) => {
      const g = grp(); const s = 0.8, th = 0.06;
      [[-0.6, 0, 0.4, 1.6], [0.6, 0, 0.4, 1.6], [0, -0.6, 0.8, 0.4], [0, 0.6, 0.8, 0.4]].forEach(([x, z, w, d]) => g.add(stone(w * 0.98, th, d * 0.98, 'flag', x, th / 2, z, { wet: true })));
      if (o.open) {
        g.add(B(s - 0.02, 0.004, s - 0.02, 0x030303, 0, 0.002, 0, { ink: false }));
        const sl = grp(stone(s - 0.02, th, s - 0.02, 'flag', 0, 0, 0, { wet: true }), tor(0.05, 0.01, C.rust, 0, th / 2 + 0.005, 0.2, { rx: PI / 2 }));
        sl.position.set(0, th / 2, 0); sl.rotation.x = -1.2; g.add(sl);
      } else {
        g.add(stone(s - 0.02, th, s - 0.02, 'flag', 0, th / 2, 0, { wet: true }));
        g.add(B(0.04, 0.012, 0.03, C.rust, 0, th + 0.006, 0.2, { t: 0.001 }), tor(0.05, 0.01, C.rust, 0, th + 0.008, 0.25, { rx: PI / 2 }));
      }
      return g;
    },
  });

  R('dungeon-door', {
    name: '고문실의 두꺼운 문', room: '모르트피에르 고문실', kind: 'wall', size: [1.6, 2.6, 0.3],
    desc: '원작 VII·VIII: 계단과 고문실 사이 문 두 개, 그 사이 작은 방(réduit)에서 세 아들이 총을 들고 자며 지킨다. 고문실 쪽 문(battant)은 아주 두꺼워 소리가 안 들린다. 고증 추정: 바위를 깎은 뾰족아치 문틀(1.6×2.6m)에 두께 18cm 떡갈나무 문(1.0×2.0m), 무쇠 띠 경첩 셋과 징, 큰 빗장 걸쇠. 상태: o.open 이면 문이 안으로 열려 작은 방의 어둠이 보인다.',
    build: (o = {}) => {
      const g = grp();
      g.add(ext(shape([[-0.8, 0], [-0.5, 0], [-0.5, 2.0], [-0.3, 2.25], [0, 2.32], [0.3, 2.25], [0.5, 2.0], [0.5, 0], [0.8, 0], [0.8, 2.6], [-0.8, 2.6]]), 0.3, C.chalkD, 0, 1.3, 0.15, { t: 0.006 }));
      g.add(B(1.0, 2.0, 0.02, 0x060505, 0, 1.0, 0.02, { ink: false }));
      const lf = grp(B(1.0, 2.0, 0.18, 0x4a3420, -0.5, 0, 0, { t: 0.005 }));
      [-0.7, 0, 0.7].forEach((y) => lf.add(B(0.85, 0.07, 0.015, C.rust, -0.45, y, 0.095, { t: 0.0015 })));
      for (let i = 0; i < 12; i++) lf.add(S(0.012, C.iron, -0.85 + (i % 4) * 0.23, -0.85 + Math.floor(i / 4) * 0.85, 0.095, { ink: false }));
      lf.add(B(0.3, 0.05, 0.05, C.iron, -0.85, 0.05, 0.11, { t: 0.0015 }));
      const h = grp(lf); h.position.set(0.5, 1.0, 0.2); if (o.open) h.rotation.y = 1.4; g.add(h);
      return g;
    },
  });

  R('wine-cognac', {
    name: '오래된 와인 한 병·코냑과 잔', room: '모르트피에르 고문실', kind: 'hand', size: [0.3, 0.32, 0.14],
    desc: '원작 VIII: 후작은 코냑을 반 잔 마셨고, 세바스티아니는 와인 한 병과 잔·음식을 가져와 수다를 떨었다. 도브레크는 힘을 내려 와인 반 병을 마셨다가 굴 안에서 30분 기절했다. 고증 추정: 먼지 앉은 보르도 병(높이 30cm, 반쯤 빔), 코냑 병, 두꺼운 잔 둘. 상태: o.full 이면 와인이 가득.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.037, 0], [0.037, 0.21], [0.014, 0.26], [0.013, 0.3]], C.bottle, -0.08, 0, 0, { seg: 14, t: 0.002 }));
      g.add(Y(0.032, 0.032, o.full ? 0.2 : 0.1, T.mat(C.wine, { transparent: true, opacity: 0.7 }), -0.08, o.full ? 0.1 : 0.05, 0, { ink: false }));
      g.add(lathe([[0.04, 0], [0.045, 0.12], [0.03, 0.16], [0.012, 0.2], [0.012, 0.23]], 0x5a3a1a, 0.04, 0, -0.02, { seg: 14, t: 0.002 }));
      g.add(B(0.05, 0.04, 0.002, 0xe8dcb8, 0.04, 0.07, 0.024, { ink: false }));
      [[0.11, 0.04], [0.11, -0.04]].forEach(([x, z]) => g.add(Y(0.028, 0.024, 0.07, GLASS, x, 0.035, z, { ink: false })));
      return g;
    },
  });

  R('lucarne-grille', {
    name: '고문실 쪽 채광창(쇠창살 셋)', room: '모르트피에르 고문실', kind: 'wall', size: [0.93, 0.88, 0.21],
    desc: '원작 VIII: 뤼팽이 엎드린 채광창(lucarne)은 바닥에서 5~6m 위, 창살 셋, 창 안쪽은 길이 3m 이상의 굴. 고증 추정: 강 쪽 벽 높이 5.5m(중심)에 0.5×0.45m 구멍, 바위를 비스듬히 깎은 창 테두리, 녹슨 쇠창살 셋, 굴 너머 희미한 밤하늘. 상태: o.cut 이면 왼쪽 창살 아래가 잘려 휘어 있고 줄사다리 끝이 걸려 있다.',
    build: (o = {}) => {
      const g = grp(); const y = 5.5, w = 0.5, h = 0.45;
      [[-1, 0], [1, 0]].forEach(([a]) => g.add(B(0.2, 0.85, 0.16, C.chalkD, a * (w / 2 + 0.1), y, 0.105, { t: 0.004, ry: a * -0.25 })));
      g.add(B(0.9, 0.2, 0.16, C.chalkD, 0, y + h / 2 + 0.1, 0.105, { t: 0.004, rx: -0.25 }), B(0.9, 0.2, 0.16, C.chalkD, 0, y - h / 2 - 0.1, 0.105, { t: 0.004, rx: 0.25 }));
      const tun = tx('tunnel-depth', 64, 64, (c, W, H) => { const gr = c.createRadialGradient(W / 2, H / 2, 2, W / 2, H / 2, 32); gr.addColorStop(0, '#2a3440'); gr.addColorStop(0.4, '#14181c'); gr.addColorStop(1, '#040404'); c.fillStyle = gr; c.fillRect(0, 0, W, H); });
      g.add(plane(w, h, tmat('tunnel-depth', tun), 0, y, 0.004));
      [-0.15, 0, 0.15].forEach((x, i) => {
        if (o.cut && i === 0) { g.add(Y(0.0125, 0.0125, h * 0.6, C.rust, x, y + h * 0.2, 0.05, { t: 0.002 })); g.add(Y(0.0125, 0.0125, h * 0.4, C.rustL, x, y - h * 0.25, 0.11, { rx: -0.9, t: 0.002 })); g.add(Y(0.0055, 0.0055, 0.6, 0xc8b080, x + 0.05, y - 0.5, 0.1, { ink: false })); }
        else g.add(Y(0.0125, 0.0125, h + 0.06, C.rust, x, y, 0.05, { t: 0.002 }));
      });
      return g;
    },
  });

  // =====================================================================
  // 방 10. 클라리스의 방 — 프랭클린 호텔 (IX)
  // =====================================================================
  // 루이 16세 복고풍 침대(호텔용). 머리판이 −z.
  function bedG(c) {
    const g = grp(); const W = c.W, L = c.L, wd = c.wood, hh = c.headH || 1.2;
    g.add(ext(shape([[-W / 2 - 0.05, 0], [W / 2 + 0.05, 0], [W / 2 + 0.05, hh * 0.85], [W * 0.3, hh * 0.95], [0, hh], [-W * 0.3, hh * 0.95], [-W / 2 - 0.05, hh * 0.85]]), 0.06, wd, 0, hh / 2, -L / 2 - 0.02, { t: 0.004 }));
    g.add(B(W * 0.8, hh * 0.5, 0.02, c.panel || wd, 0, hh * 0.6, -L / 2 + 0.015, { t: 0.002 }));
    if (c.gilt) g.add(B(W * 0.82, 0.02, 0.025, C.gilt, 0, hh * 0.86, -L / 2 + 0.02, { ink: false }), B(W * 0.82, 0.02, 0.025, C.gilt, 0, hh * 0.34, -L / 2 + 0.02, { ink: false }));
    g.add(B(W + 0.1, 0.62, 0.06, wd, 0, 0.31, L / 2 + 0.02, { t: 0.004 }), B(W * 0.8, 0.3, 0.015, c.panel || wd, 0, 0.36, L / 2 + 0.055, { t: 0.002 }));
    [-1, 1].forEach((a) => { g.add(B(0.05, 0.22, L, wd, a * (W / 2 + 0.025), 0.3, 0, { t: 0.003 })); [-1, 1].forEach((b) => g.add(fluteLeg(0.2, 0.035, wd, a * (W / 2 + 0.03), 0, b * (L / 2 + 0.02)))); });
    g.add(B(W, 0.22, L - 0.04, C.linen, 0, 0.5, 0, { t: 0.003 }));
    [-1, 1].forEach((a) => { if (W > 1.1 || a < 0) g.add(B(W > 1.1 ? W / 2 - 0.08 : W - 0.15, 0.12, 0.38, C.white, W > 1.1 ? a * W / 4 : 0, 0.66, -L / 2 + 0.25, { t: 0.003 })); });
    if (c.cover !== false) g.add(B(W + 0.06, 0.05, L * 0.7, c.cover, 0, 0.63, L * 0.13, { t: 0.003 }), B(W + 0.07, 0.24, 0.015, c.cover, 0, 0.52, L / 2 - 0.03, { t: 0.002 }));
    return g;
  }

  R('franklin-bed', {
    name: '프랭클린 호텔 객실 침대', room: '프랭클린 호텔(클라리스의 방)', kind: 'floor', size: [1.32, 1.2, 2.06],
    desc: '원작 IX: 트로카데로 근처 작은 가족 호텔 프랭클린(hôtel Franklin) — 클라리스는 오드랑 부인(Mme Audran)이라는 이름으로 그로냐르·르 발뤼와 묵으며 저택을 감시했다. 실내 묘사는 원작에 없다. 고증 추정: 1900년대 중급 호텔의 호두나무 1인 반 침대(1.2×1.95m), 흰 누빔 침대보(couvre-lit piqué). 머리판이 −z.',
    build: () => bedG({ W: 1.2, L: 1.95, wood: C.walnut, panel: C.walnutL, cover: 0xece6d6, headH: 1.2 }),
  });

  R('franklin-writing-table', {
    name: '객실 글쓰기 탁자', room: '프랭클린 호텔(클라리스의 방)', kind: 'floor', size: [0.9, 1.02, 0.55],
    desc: '원작 IX: 뤼팽이 프랭클린 호텔에 오니 클라리스의 편지가 개봉되어 있고 핵심 단어가 가위로 오려져 있었다(도브레크가 호텔 하인을 매수). 고증 추정: 호두나무 작은 글쓰기 탁자(0.9×0.55m, 높이 0.74), 서랍 하나, 녹색 압지, 잉크병과 펜, 놋쇠 촛대, 호텔 편지지 몇 장.',
    build: () => {
      const g = grp(); const W = 0.9, D = 0.55, H = 0.74, c = C.walnut;
      g.add(B(W, 0.03, D, c, 0, H - 0.015, 0, { t: 0.003 }), B(W - 0.06, 0.1, D - 0.06, C.walnutL, 0, H - 0.08, 0, { t: 0.003 }), Y(0.012, 0.01, 0.02, C.brass, 0, H - 0.08, D / 2 - 0.02, { rx: PI / 2, ink: false }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(turnedLeg(H - 0.13, 0.022, c, a * (W / 2 - 0.04), 0, b * (D / 2 - 0.04)))));
      g.add(B(0.45, 0.006, 0.32, 0x3a5a3a, -0.05, H + 0.003, 0.02, { t: 0.001 }));
      g.add(lathe([[0.028, 0], [0.03, 0.04], [0.01, 0.06], [0.009, 0.07]], 0x1a2a3a, 0.3, H, -0.15, { seg: 12, t: 0.0015 }), Y(0.003, 0.002, 0.15, C.black, 0.26, H + 0.06, -0.12, { rz: 0.9, ink: false }));
      g.add(lathe([[0.05, 0], [0.05, 0.01], [0.015, 0.03], [0.012, 0.15], [0.025, 0.17]], C.brass, -0.33, H, -0.17, { seg: 14, t: 0.002 }), Y(0.011, 0.011, 0.11, 0xf0e8d0, -0.33, H + 0.225, -0.17, { t: 0.0015 }));
      for (let i = 0; i < 3; i++) g.add(B(0.135, 0.001, 0.21, C.white, 0.28 + i * 0.006, H + 0.002 + i * 0.001, 0.08, { t: 0.0005, ry: 0.1 * i }));
      return g;
    },
  });

  R('cut-letter', {
    name: '가위로 오린 편지', room: '프랭클린 호텔(클라리스의 방)', kind: 'hand', size: [0.135, 0.001, 0.21],
    desc: '원작 IX: 클라리스가 남긴 편지 — 핵심 단어 자리를 가위로 두 번씩 잘라 냈다: "Daubrecq a passé la semaine à l’hôtel Central. Ce matin il a fait porter ses bagages à la gare de [ ] et il a téléphoné qu’on lui réserve une place de sleeping-car pour [ ]…". 남은 후보 동역(l’Est)과 리옹역(Lyon) 중, 구멍 폭이 "Lyon"에 맞는다 → 남쪽. 둘째 구멍의 답은 원작에 없다 — 게임에서는 "Nice" 폭으로 판다(설계서 1-2 방 10, 게임 추가). 고증 추정: 13.5×21cm 편지지, 세 번 접은 자국, 구멍 둘. 상태: o.cut(기본 켜짐)=false 면 오리기 전(정답 확인용, 원문 그대로가 아님을 표시).',
    build: (o = {}) => {
      const cut = o.cut !== false;
      const tex = tx(cut ? 'cutletter' : 'cutletter-full', 256, 400, (c, w, h) => {
        c.fillStyle = '#f0eadc'; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(140,120,90,.3)'; c.beginPath(); c.moveTo(0, h / 3); c.lineTo(w, h / 3); c.moveTo(0, 2 * h / 3); c.lineTo(w, 2 * h / 3); c.stroke();
        c.fillStyle = '#26221e'; c.font = 'italic 17px cursive'; c.textAlign = 'left'; c.textBaseline = 'middle';
        const L = [['Daubrecq a passé'], ['la semaine'], ['à l’hôtel Central.'], ['Ce matin il a fait'], ['porter ses bagages'], ['à la gare de ', 'Lyon'], ['et il a téléphoné'], ['qu’on lui réserve'], ['une place de'], ['sleeping-car pour ', 'Nice', '…']];
        L.forEach((parts, i) => {
          let x = 16; const y = 36 + i * 34;
          parts.forEach((s, k) => { const wd = c.measureText(s).width; if (k === 1) { if (cut) c.clearRect(x - 2, y - 13, wd + 4, 26); else { c.fillStyle = '#7a2a22'; c.fillText(s, x, y); c.fillStyle = '#26221e'; } } else c.fillText(s, x, y); x += wd; });
        });
      });
      return grp(flat(0.135, 0.21, amat(cut ? 'cutletter' : 'cutletter-full', tex), 0, 0.0008, 0));
    },
  });

  R('mantilla', {
    name: '클라리스의 검은 레이스 만티야', room: '프랭클린 호텔(클라리스의 방)', kind: 'hand', size: [0.42, 0.03, 0.32],
    desc: '원작 II: 샤토브리앙 가에 "앙기앵 사건"으로 보몽을 찾아온 여자는 만티야(mantille)를 머리에 쓴 여공 차림이었다(클라리스 본인, V). 원작 III: 보드빌 극장에선 두꺼운 레이스 베일. 고증 추정: 검은 실크 레이스 만티야를 세모로 접어 둔 것(펼치면 1.2×0.6m), 가장자리 술.',
    build: () => {
      const g = grp();
      const lace = tx('mantilla-lace', 128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(14,12,14,.95)'; c.lineWidth = 2; for (let i = 0; i < w; i += 12) for (let j = 0; j < h; j += 12) { c.beginPath(); c.arc(i + 6, j + 6, 5, 0, 7); c.stroke(); } c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(w / 2, h / 2, 12 + i * 12, 0, 7); c.stroke(); } });
      const tri = (s, y, ry) => { const m = new THREE.Mesh(new THREE.ShapeGeometry(shape([[-0.21 * s, 0.14 * s], [0.21 * s, 0.14 * s], [0, -0.16 * s]])), amat('mantilla-lace', lace)); m.rotation.set(-PI / 2, 0, ry); m.position.y = y; return m; };
      g.add(tri(1, 0.004, 0), tri(0.92, 0.012, 0.08), tri(0.84, 0.02, -0.06));
      g.add(B(0.4, 0.004, 0.012, 0x141214, 0, 0.003, -0.15, { ink: false }));
      return g;
    },
  });

  // =====================================================================
  // 방 11. 니스 언덕 호텔 — 129·130호 (X·XI)
  // =====================================================================
  R('double-door-nice', {
    name: '129·130호 이중 연결문과 커튼', room: '니스 호텔 129·130호', kind: 'wall', size: [1.34, 2.62, 0.62],
    desc: '원작 X: 129호와 130호는 이중문(double porte) — 130호 쪽 문짝 앞 커튼(tenture)과 빗장, 두 문짝 사이 공간에 사람이 숨을 수 있다("cachée dans l’intervalle des deux portes de communication et derrière la tenture"), 129호 쪽 문짝(빗장, 커튼). 원작 XI: 뤼팽은 반쯤 열린 연결문으로 들어가 커튼 하나 사이로 엿봤다. 고증 추정: 두께 0.5m 칸막이벽을 관통하는 문틀, 흰 칠 금박 몰딩 문짝 둘(각 0.9×2.4m), 사이 틈 0.34m, 양쪽 바랜 장미색 다마스크 커튼. 130호 쪽(+z)에서 본 모양 — 등(z=0)이 129호 쪽 면. 상태: o.open 130호 쪽 문짝과 커튼 열림, o.through 129호 쪽 문짝도 반쯤 열림.',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, H = 2.4, T0 = 0.5, cw = 0xece4d0;
      [-1, 1].forEach((a) => g.add(B(0.2, H + 0.1, T0, 0xd8ccb0, a * (W / 2 + 0.1), (H + 0.1) / 2, T0 / 2, { t: 0.003 })));
      g.add(B(W + 0.4, 0.12, T0, 0xd8ccb0, 0, H + 0.06, T0 / 2, { t: 0.003 }), B(W + 0.44, 0.08, 0.04, C.gilt, 0, H + 0.14, T0 + 0.02, { t: 0.002 }));
      const leafG = (k) => { const lf = grp(B(W, H, 0.04, cw, -W / 2, 0, 0, { t: 0.003 })); [0.55, -0.45].forEach((yy, i) => { lf.add(B(W - 0.2, i ? 1.05 : 0.8, 0.012, 0xf4ecd8, -W / 2, yy, 0.024, { t: 0.0015 })); lf.add(B(W - 0.22, 0.012, 0.014, C.gilt, -W / 2, yy + (i ? 0.52 : 0.4), 0.03, { ink: false })); }); lf.add(B(0.02, 0.12, 0.03, C.gilt, -W + 0.07, 0, 0.035, { t: 0.001 }), B(0.06, 0.02, 0.03, C.brass, -W + 0.08, 0.6, 0.035, { t: 0.001 })); return lf; };
      const far = leafG(); const hf = grp(far); hf.position.set(W / 2, H / 2, 0.06); if (o.through) hf.rotation.y = 0.5; g.add(hf);
      const near = leafG(); const hn = grp(near); hn.position.set(W / 2, H / 2, T0 - 0.04); if (o.open) hn.rotation.y = 1.5; g.add(hn);
      g.add(B(W - 0.02, H - 0.02, 0.005, 0x0e0c0a, 0, H / 2, 0.035, { ink: false }));
      g.add(Y(0.012, 0.012, W + 0.5, C.brass, 0, H + 0.2, T0 + 0.1, { rz: PI / 2, t: 0.0015 }), Y(0.008, 0.008, W, C.brass, 0, H + 0.02, 0.012, { rz: PI / 2, ink: false }));
      if (o.open) g.add(drape(0.3, H + 0.15, C.rose, 3, W / 2 + 0.05, (H + 0.15) / 2 + 0.05, T0 + 0.08, { col2: 0x9a6a5a }));
      else g.add(drape(W + 0.3, H + 0.15, C.rose, 9, 0, (H + 0.15) / 2 + 0.05, T0 + 0.08, { col2: 0x9a6a5a }));
      g.add(drape(W, H - 0.05, 0x9a6a5a, 6, 0, H / 2, 0.006));
      return g;
    },
  });

  R('champagne-lunch', {
    name: '2인분 찬 점심과 엑스트라 드라이 샴페인', room: '니스 호텔 129호', kind: 'hand', size: [0.6, 0.42, 0.56],
    desc: '원작 X: 도브레크가 종을 울려 2인분 점심(찬 점심, 과일, 얼음통 속 샴페인, 파테)을 주문 — "Le champagne doux ? Le champagne sec ? L’extra-dry ?" 뤼팽은 명단을 펼친 뒤 "nous avons vingt bonnes minutes… Mangeons." 파테 큰 조각을 먹었다. 고증 추정: 은 얼음통과 금박 마개 싼 샴페인 병, 쿠프 잔 둘, 흰 자기 접시 둘에 찬 고기, 파테 앙 크루트, 과일 바구니, 접은 냅킨. 소탁자(지름 0.65m) 위에 올리는 크기.',
    build: () => {
      const g = grp();
      g.add(lathe([[0.07, 0], [0.08, 0.01], [0.1, 0.2], [0.11, 0.21]], C.silver || 0xb9b6ad, 0.12, 0, -0.14, { seg: 20, t: 0.002 }));
      [-1, 1].forEach((a) => g.add(tor(0.025, 0.004, 0xb9b6ad, 0.12 + a * 0.105, 0.16, -0.14, { ry: PI / 2, ink: false })));
      for (let i = 0; i < 5; i++) g.add(M(new THREE.IcosahedronGeometry(0.025, 0), T.mat(0xe8f0f4, { transparent: true, opacity: 0.7 }), 0.12 + Math.cos(i) * 0.06, 0.2, -0.14 + Math.sin(i) * 0.06, { ink: false }));
      g.add(lathe([[0.038, 0], [0.038, 0.2], [0.016, 0.27], [0.014, 0.33]], 0x1e3a22, 0.12, 0.05, -0.14, { seg: 14, t: 0.002, rz: 0.15 }));
      g.add(Y(0.017, 0.02, 0.07, C.gilt, 0.12 - 0.045, 0.37, -0.14, { rz: 0.15, t: 0.0015 }));
      g.add(plane(0.05, 0.04, tmat('extra-dry', tx('extra-dry', 128, 96, (c, w, h) => { c.fillStyle = '#efe6cc'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a2a1a'; c.textAlign = 'center'; c.font = 'bold 20px serif'; c.fillText('Champagne', w / 2, 38); c.font = 'italic bold 22px serif'; c.fillText('Extra-Dry', w / 2, 70); })), 0.12 + 0.012, 0.16, -0.14 + 0.08));
      [[-0.15, 0.05], [0.1, 0.12]].forEach(([x, z]) => { g.add(Y(0.12, 0.09, 0.02, C.porcelain, x, 0.01, z, { t: 0.002 }), tor(0.105, 0.003, C.gilt, x, 0.02, z, { rx: PI / 2, ink: false })); g.add(B(0.07, 0.012, 0.05, 0xc87a72, x - 0.02, 0.026, z, { t: 0.001 }), B(0.06, 0.01, 0.05, 0xd89a8a, x + 0.03, 0.026, z + 0.02, { t: 0.001, ry: 0.4 })); });
      g.add(B(0.14, 0.07, 0.08, 0xc89a5a, -0.15, 0.035, -0.14, { t: 0.002 }), B(0.06, 0.068, 0.08, 0xb88a7a, -0.06, 0.034, -0.14, { t: 0.002 }));
      [[-0.24, 0.22], [0.25, 0.04]].forEach(([x, z]) => g.add(lathe([[0.03, 0], [0.03, 0.004], [0.004, 0.012], [0.004, 0.1], [0.05, 0.11], [0.055, 0.13]], GLASS, x, 0, z, { seg: 14, ink: false })));
      g.add(Y(0.07, 0.05, 0.05, C.wicker, -0.02, 0.025, 0.22, { t: 0.002 }));
      [[0xd8a02a, -0.04, 0.2], [0xc04a2a, 0.0, 0.24], [0x6a9a3a, 0.01, 0.19], [0xe8c060, -0.05, 0.25]].forEach(([c, x, z]) => g.add(S(0.025, c, x, 0.065, z)));
      g.add(B(0.1, 0.02, 0.1, C.white, 0.22, 0.01, 0.22, { t: 0.001, ry: PI / 4 }));
      return g;
    },
  });

  R('blue-telegram', {
    name: '파란 전보 "Exécution aura lieu mardi matin."', room: '니스 호텔 129호', kind: 'hand', size: [0.21, 0.002, 0.135],
    desc: '원작 X: 클라리스가 블라우스 속 권총을 쥐려는 순간 도브레크가 내민 파란 전보 용지(feuille bleue): "Exécution aura lieu mardi matin." — 화요일 아침 처형(이틀 뒤). 마감 시한 장치. 고증 추정: 1910년대 PTT 전보 용지(21×13.5cm)의 연청색 판, 수신국 손글씨.',
    build: () => leaf('tel-bleu', 0.21, 0.135, '#b8cce0', (c, w, h) => {
      c.fillStyle = '#1e3a6a'; c.font = 'bold 22px serif'; c.textAlign = 'center'; c.fillText('TÉLÉGRAMME', w / 2, 26);
      c.strokeStyle = '#1e3a6a'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(14, 60 + i * 26); c.lineTo(w - 14, 60 + i * 26); c.stroke(); }
      c.font = '9px serif'; c.textAlign = 'left'; c.fillText('Origine : PARIS', 14, 44); c.fillText('NICE', w - 50, 44);
      textLines(c, ['Exécution aura lieu', 'mardi matin.'], 22, 80, 30, 'italic 19px cursive', '#141820', 'left');
    }, 0, 0, 0, { col: 0xb8cce0 }),
  });

  R('nice-mantel', {
    name: '129호 대리석 벽난로(파이프와 노란 봉지)', room: '니스 호텔 129호', kind: 'wall', size: [1.4, 2.72, 0.6],
    desc: '원작 X: 벽난로(cheminée) 대리석 선반 위 파이프들과 뜯지 않은 노란 봉지 — 도브레크가 점심 전에 소탁자의 물건을 모두 옮겨 놓았다. 뤼팽은 파이프 하나를 집어 호박 물부리를 도브레크 입에 물리고 봉지의 띠를 찢었다. 원작 XI: 뤼팽은 커튼 사이로 "벽난로 대리석 위의 담배 봉지"를 봤다. 고증 추정: 흰 카라라 대리석 루이 16세풍 벽난로(선반 1.1m), 위에 금테 거울(1.2×1.4m), 선반 위 해포석 파이프 둘·노란 봉지·책·필기함·설탕절임 과일 상자. 상태: o.packet(기본 켜짐)=false 면 봉지 없음(가져간 뒤), o.moved(기본 켜짐)=false 면 소탁자 물건이 아직 옮겨지지 않음.',
    build: (o = {}) => {
      const g = louisMantel({ col: C.marble, garniture: false }); const top = 1.1;
      const silver=tx('nice-mantel-reflection',192,224,(ctx,w,h)=>{
        const shade=ctx.createLinearGradient(0,0,w,h);
        for(const [u,c] of [[0,'#44433e'],[.22,'#746659'],[.3,'#928276'],[.33,'#aea18c'],[.35,'#827563'],[.68,'#786958'],[1,'#343332']])shade.addColorStop(u,c);
        ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#1d1c1933';ctx.fillRect(0,h*.7,w,h*.3);
        ctx.fillStyle='#fff0c936';ctx.fillRect(16,0,25,h*.74);ctx.fillRect(47,0,21,h*.74);
        ctx.strokeStyle='#ffefca77';ctx.lineWidth=2;ctx.strokeRect(6,6,w-12,h-12);
      });
      g.add(B(1.24,1.44,.05,C.gilt,0,top+.78,.025,{t:.003}),B(1.1,1.3,.01,0,0,top+.78,.055,{mat:tmat('nice-mantel-reflection',silver),ink:false}));
      g.add(ext(shape([[-0.62, 0], [0.62, 0], [0.4, 0.08], [0, 0.14], [-0.4, 0.08]]), 0.05, C.gilt, 0, top + 1.55, 0.03, { t: 0.003 }));
      const p1 = pipeG(); p1.position.set(-0.35, top, 0.22); p1.rotation.y = 0.3; g.add(p1);
      const p2 = pipeG(); p2.position.set(-0.18, top, 0.16); p2.rotation.y = 2.8; g.add(p2);
      if (o.packet !== false) { const pk = packetG({}); pk.position.set(0.05, top, 0.2); pk.rotation.y = -0.2; g.add(pk); }
      if (o.moved !== false) {
        g.add(lyingBook(0.13, 0.025, 0.19, 0x8a6a3a, 0.3, top, 0.2, 0.2), B(0.2, 0.02, 0.14, C.leather, 0.48, top + 0.01, 0.18, { t: 0.002, ry: -0.1 }));
        g.add(B(0.14, 0.035, 0.1, 0xd8c8a0, 0.32, top + 0.042, 0.2, { t: 0.002, ry: 0.15 }));
      }
      return g;
    },
  });

  R('nice-balcony-window', {
    name: '129호 발코니 창(에스파뇰레트)과 미끼 종이', room: '니스 호텔 129호', kind: 'wall', size: [2.0, 3.05, 0.2],
    desc: '원작 X: 발코니 창의 손잡이(espagnolette), 발코니 바닥의 구겨진 종이 — 클라리스가 손대려는 순간 도브레크 "Non… vous ne « brûlez » pas du tout…"(미끼). 남향, 천사의 만이 내려다보임. 고증 추정: 폭 1.4·높이 2.7m 두 짝 프렌치 창, 긴 놋쇠 에스파뇰레트, 바깥 무쇠 발코니 난간, 크림색 비단 커튼, 창밖 니스 시내와 바다. 상태: o.open 창 열림, o.bait(기본 켜짐) 문턱 너머 구겨진 종이 뭉치.',
    build: (o = {}) => {
      const g = grp(); const W = 1.4, y0 = 0.06, H = 2.7, cy = y0 + H / 2, cw = 0xf0e8d4;
      g.add(B(W + 0.18, 0.08, 0.06, cw, 0, y0 + H + 0.04, 0.03, { t: 0.003 }), B(0.09, H, 0.06, cw, -W / 2 - 0.045, cy, 0.03, { t: 0.003 }), B(0.09, H, 0.06, cw, W / 2 + 0.045, cy, 0.03, { t: 0.003 }));
      const sea = tx('baie-des-anges', 160, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8ab8d8'); gr.addColorStop(0.45, '#c8dce8'); gr.addColorStop(0.5, '#3a78a8'); gr.addColorStop(1, '#2a5a88'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#e8dcc0'; for (let i = 0; i < 9; i++) c.fillRect(i * 18, h * 0.62 + (i % 3) * 6, 14, h * 0.4); c.fillStyle = '#c86a4a'; for (let i = 0; i < 9; i++) c.fillRect(i * 18, h * 0.6 + (i % 3) * 6, 14, 5); c.fillStyle = '#4a6a3a'; c.beginPath(); c.arc(20, h * 0.66, 18, 0, 7); c.arc(140, h * 0.68, 20, 0, 7); c.fill(); });
      g.add(plane(W, H, tmat('baie-des-anges', sea), 0, cy, 0.004));
      for (let i = 0; i < 14; i++) g.add(B(0.012, 0.92, 0.012, C.iron, -W / 2 + 0.05 + i * (W - 0.1) / 13, 0.52, 0.012, { ink: false }));
      g.add(B(W + 0.04, 0.035, 0.035, C.iron, 0, 0.99, 0.014, { t: 0.0015 }));
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, H, 0.01, GLASS, -a * W / 4, 0, 0, { ink: false }));
        [-a * 0.02, -a * (W / 2 - 0.025)].forEach((x) => lf.add(B(0.045, H, 0.045, cw, x, 0, 0, { t: 0.002 })));
        [-H / 2 + 0.05, -H / 4, 0, H / 4, H / 2 - 0.02].forEach((yy, i) => lf.add(B(W / 2, i === 0 ? 0.1 : 0.03, 0.04, cw, -a * W / 4, yy, 0, { t: 0.002 })));
        if (a < 0) { lf.add(Y(0.009, 0.009, H - 0.05, C.brass, W / 2 - 0.025, 0, 0.035, { t: 0.0015 })); lf.add(B(0.025, 0.16, 0.03, C.brass, W / 2 - 0.045, -0.05, 0.055, { t: 0.0015 }), B(0.08, 0.02, 0.02, C.brass, W / 2 - 0.07, -0.12, 0.07, { t: 0.001 })); }
        const h = grp(lf); h.position.set(a * W / 2, cy, 0.08); if (o.open) h.rotation.y = a * 1.3; g.add(h);
        g.add(drape(0.28, H + 0.1, 0xe8dcc0, 4, a * (W / 2 + 0.17), cy + 0.05, 0.15, { col2: 0xd8ccb0 }));
      });
      if (o.bait !== false) g.add(M(new THREE.IcosahedronGeometry(0.035, 1), 0xf0e8d4, 0.3, 0.035, 0.11, { t: 0.0012 }));
      return g;
    },
  });

  R('nice-bed', {
    name: '팔라스 호텔 침대', room: '니스 호텔 129·130호', kind: 'floor', size: [1.52, 1.4, 2.12],
    desc: '원작 X: 뤼팽 일당은 클로로포름으로 쓰러뜨린 도브레크를 침대 담요(couverture du lit)로 말아 묶었다. 고증 추정: 1900년대 니스 팔라스 호텔의 흰 칠·금박 루이 16세풍 2인 침대(1.4×2.0m), 아치형 머리판, 장미색 비단 이불. 머리판이 −z. 상태: o.noBlanket 이면 이불이 벗겨져 없다.',
    build: (o = {}) => bedG({ W: 1.4, L: 2.0, wood: 0xece4d0, panel: 0xf4ecd8, gilt: true, cover: o.noBlanket ? false : C.rose, headH: 1.4 }),
  });

  R('nice-armoire', {
    name: '129호 거울 옷장', room: '니스 호텔 129호', kind: 'floor', size: [1.32, 2.4, 0.62],
    desc: '원작 X: 클라리스가 뒤진 129호의 옷장(armoire) — 아무것도 없었다. 고증 추정: 루이 16세풍 흰 칠·금박 거울 옷장(armoire à glace, 1.3×2.35×0.6m), 가운데 거울 문 한 짝과 양옆 판문, 아래 서랍, 위 관 모양 코니스. 상태: o.open 이면 거울 문이 열려 걸린 외투와 셔츠가 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.3, H = 2.2, D = 0.58, c = 0xece4d0;
      g.add(B(W, H, D, c, 0, H / 2 + 0.05, D / 2, { t: 0.004 }), B(W + 0.04, 0.05, D + 0.02, c, 0, 0.025, D / 2, { t: 0.003 }));
      g.add(ext(shape([[-W / 2 - 0.04, 0], [W / 2 + 0.04, 0], [W / 2 + 0.02, 0.08], [0.2, 0.12], [0, 0.16], [-0.2, 0.12], [-W / 2 - 0.02, 0.08]]), D + 0.04, c, 0, H + 0.13, D / 2, { t: 0.003 }));
      g.add(B(W - 0.1, 0.012, 0.012, C.gilt, 0, H + 0.03, D + 0.006, { ink: false }), B(W - 0.1, 0.2, 0.02, 0xf4ecd8, 0, 0.18, D + 0.01, { t: 0.002 }));
      [-1, 1].forEach((a) => g.add(B(0.34, 1.75, 0.02, 0xf4ecd8, a * 0.46, 1.25, D + 0.01, { t: 0.002 }), B(0.3, 0.012, 0.012, C.gilt, a * 0.46, 2.0, D + 0.02, { ink: false })));
      if (o.open) {
        g.add(B(0.5, 1.8, 0.02, 0x2a2420, 0, 1.25, D + 0.002, { ink: false }), B(0.4, 0.9, 0.12, 0x1e1e22, -0.05, 1.5, D - 0.15, { t: 0.002 }), B(0.3, 0.6, 0.08, C.white, 0.12, 1.6, D - 0.2, { t: 0.002 }));
        const dr = grp(B(0.52, 1.8, 0.03, c, 0.26, 0, 0, { t: 0.003 }), B(0.44, 1.65, 0.01, MIRROR, 0.26, 0, 0.02, { ink: false })); dr.position.set(-0.26, 1.25, D + 0.02); dr.rotation.y = -1.6; g.add(dr);
      } else g.add(B(0.52, 1.8, 0.03, c, 0, 1.25, D + 0.015, { t: 0.003 }), B(0.44, 1.65, 0.01, MIRROR, 0, 1.25, D + 0.032, { ink: false }), B(0.02, 0.1, 0.02, C.gilt, 0.22, 1.2, D + 0.04, { t: 0.001 }));
      return g;
    },
  });

  R('nice-secretaire', {
    name: '129호 앞판 내리는 책상(secrétaire)', room: '니스 호텔 129호', kind: 'floor', size: [0.92, 1.42, 0.44],
    desc: '원작 X: 클라리스가 뒤진 책상(secrétaire) — 꽝. 고증 추정: 루이 16세풍 마호가니 세크레테르 아 아바탕(0.9×1.4×0.42m), 앞판을 내리면 가죽 필기판과 작은 서랍·칸, 아래 두 짝 문, 흰 대리석 상판(탁상 전화기를 올림). 상태: o.open 이면 앞판이 내려져 칸들이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, H = 1.4, D = 0.42, c = C.mah;
      g.add(B(W, H - 0.05, D, c, 0, (H - 0.05) / 2, D / 2, { t: 0.004 }), B(W + 0.03, 0.03, D + 0.02, C.marble, 0, H - 0.035, D / 2, { t: 0.003 }), B(W, 0.08, 0.02, C.ormolu, 0, H - 0.1, D + 0.01, { t: 0.0015 }));
      [-1, 1].forEach((a) => g.add(B(W / 2 - 0.06, 0.55, 0.015, C.mahL, a * W / 4, 0.33, D + 0.008, { t: 0.002 })));
      if (o.open) {
        g.add(B(W - 0.06, 0.62, 0.02, 0x2a1810, 0, 0.98, D - 0.18, { ink: false }));
        for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(B(0.25, 0.12, 0.2, C.mahL, -0.28 + i * 0.28, 0.82 + j * 0.3, D - 0.2, { t: 0.0015 }));
        const fl = grp(B(W - 0.06, 0.6, 0.025, C.mahL, 0, 0.3, 0, { t: 0.002 }), B(W - 0.16, 0.5, 0.004, C.leatherG, 0, 0.3, 0.014, { ink: false })); fl.position.set(0, 0.66, D + 0.01); fl.rotation.x = PI / 2; g.add(fl);
      } else g.add(B(W - 0.06, 0.6, 0.02, C.mahL, 0, 0.98, D + 0.008, { t: 0.002 }), B(0.04, 0.05, 0.02, C.ormolu, 0, 1.12, D + 0.02, { t: 0.001 }));
      return g;
    },
  });

  R('malle-cabine', {
    name: '칸 있는 여행 트렁크(malle)', room: '니스 호텔 129호', kind: 'floor', size: [0.92, 0.6, 0.56],
    desc: '원작 X: 클라리스가 뒤진 129호의 칸 있는 트렁크(malle)의 칸들 — 꽝. 고증 추정: 1900년대 캔버스 씌운 나무 트렁크(0.9×0.55×0.55m), 너도밤나무 띠살, 놋쇠 모서리와 자물쇠, 가죽 손잡이, 뚜껑 안 천 칸과 들어내는 쟁반. 상태: o.open 이면 뚜껑이 열리고 쟁반 칸이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, H = 0.4, D = 0.54, cv = 0x7a6a4a;
      g.add(B(W, H, D, cv, 0, H / 2, 0, { t: 0.003 }));
      [-0.3, 0, 0.3].forEach((x) => g.add(B(0.04, H + 0.004, D + 0.006, C.beech, x, H / 2, 0, { t: 0.0015 })));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(B(0.05, 0.05, 0.05, C.brass, a * (W / 2 - 0.02), 0.025, b * (D / 2 - 0.02), { t: 0.001 }))));
      [-1, 1].forEach((a) => g.add(B(0.12, 0.025, 0.02, C.leather, a * (W / 2 + 0.01), H * 0.7, 0, { ry: PI / 2, t: 0.001 })));
      if (o.open) {
        for (let i = 0; i < 3; i++) g.add(B(W / 3 - 0.03, 0.1, D - 0.06, 0xc8b898, -W / 3 + i * W / 3, H - 0.05, 0, { t: 0.0015 }));
        g.add(B(0.2, 0.04, 0.3, 0x2a2a30, -0.28, H + 0.0, 0, { t: 0.001 }), B(0.2, 0.03, 0.25, C.white, 0.02, H - 0.01, 0.02, { t: 0.001 }));
        const lid = grp(B(W, 0.16, D, cv, 0, 0.08, D / 2, { t: 0.003 }), B(W - 0.06, 0.12, 0.02, 0xc8b898, 0, 0.08, D - 0.02, { t: 0.001 })); lid.position.set(0, H, -D / 2); lid.rotation.x = -1.8; g.add(lid);
      } else {
        g.add(B(W, 0.18, D, cv, 0, H + 0.09, 0, { t: 0.003 }), B(0.06, 0.07, 0.02, C.brass, 0, H, D / 2 + 0.01, { t: 0.001 }));
        [-0.3, 0, 0.3].forEach((x) => g.add(B(0.04, 0.184, D + 0.006, C.beech, x, H + 0.09, 0, { t: 0.0015 })));
      }
      return g;
    },
  });

  R('valise-sac', {
    name: '서류 가방과 여행 가방', room: '니스 호텔 129호', kind: 'hand', size: [0.8, 0.36, 0.42],
    desc: '원작 X: 129호의 여행 가방(sac de voyage)과 서류 가방(valise)의 주머니들 — 클라리스가 뒤졌으나 꽝. 고증 추정: 갈색 소가죽 서류 가방(42×10×30cm, 앞주머니 둘)과 카펫 천 여행 가방(글래드스턴형, 45×30×25cm). 상태: o.open 이면 둘 다 열려 서류와 옷가지가 보인다.',
    build: (o = {}) => {
      const g = grp();
      const v = grp(B(0.42, 0.3, 0.1, 0x6a4024, 0, 0.15, 0, { t: 0.002 }), B(0.36, 0.14, 0.02, 0x5a3420, 0, 0.1, 0.06, { t: 0.0015 }), tor(0.04, 0.008, 0x5a3420, 0, 0.31, 0, { arc: PI }), B(0.04, 0.03, 0.02, C.brass, 0, 0.27, 0.055, { t: 0.001 }));
      if (o.open) v.add(B(0.3, 0.06, 0.04, C.paper, 0, 0.32, 0, { t: 0.001 }));
      v.position.set(-0.18, 0, 0.0); v.rotation.y = 0.2; g.add(v);
      const bag = grp(B(0.45, 0.22, 0.25, 0x5a2a2a, 0, 0.11, 0, { t: 0.002 }));
      const tap = tx('carpetbag', 128, 64, (c, w, h) => { c.fillStyle = '#5a2a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a6a3a'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(8 + i * 16, h / 2, 6, 0, 7); c.fill(); } c.fillStyle = '#2a3a4a'; c.fillRect(0, 6, w, 4); c.fillRect(0, h - 10, w, 4); });
      bag.add(plane(0.44, 0.2, tmat('carpetbag', tap), 0, 0.11, 0.1255));
      [-1, 1].forEach((a) => { const j = grp(B(0.45, 0.09, 0.012, 0x3a2418, 0, 0.045, 0, { t: 0.0015 })); j.position.set(0, 0.22, a * 0.06); j.rotation.x = a * (o.open ? 0.9 : -0.3); bag.add(j); });
      bag.add(tor(0.06, 0.01, 0x3a2418, 0, 0.32, 0, { arc: PI }));
      if (o.open) bag.add(B(0.3, 0.05, 0.12, C.white, 0, 0.22, 0, { t: 0.001 }));
      bag.position.set(0.17, 0, 0.0); bag.rotation.y = -0.3; g.add(bag);
      return g;
    },
  });

  R('daubrecq-wallet', {
    name: '도브레크의 지갑(지폐·주소·영수증·침대권·의원증)', room: '니스 호텔 129호', kind: 'hand', size: [0.12, 0.03, 0.09],
    desc: '원작 XI: 도브레크 웃옷의 지갑 — 클럽 도박으로 딴 거액 지폐 뭉치(르 발뤼가 리무진 값으로 10장), 보랑글라드 주소, 앙기앵 가구를 맡긴 가구 보관소(garde-meuble) 영수증. 뤼팽은 클라리스 몰래 챙겼다가 XIII 북역에서 돌려줬다. 자코브가 보낸 침대권 2장과 도브레크의 의원증으로 "도브레크 부부"가 되어 2시 48분 기차에 탔다. 고증 추정: 검은 모로코가죽 지갑(12×9cm). 상태: o.open 이면 펼쳐 지폐 다발·주소 카드·영수증·침대권 둘·의원증이 보인다.',
    build: (o = {}) => {
      const g = grp();
      if (!o.open) { g.add(B(0.12, 0.028, 0.09, C.black, 0, 0.014, 0, { t: 0.0015 }), B(0.1, 0.004, 0.07, 0xc8d0e0, 0.0, 0.03, 0.0, { ink: false })); return g; }
      g.add(B(0.12, 0.006, 0.09, C.black, -0.065, 0.003, 0, { t: 0.0015 }), B(0.12, 0.006, 0.09, C.black, 0.065, 0.003, 0, { t: 0.0015 }));
      for (let i = 0; i < 4; i++) g.add(B(0.11, 0.003, 0.062, 0xc8d0e0, -0.065, 0.008 + i * 0.003, 0, { t: 0.0005, ry: i * 0.03 }));
      g.add(leaf('wl-ticket1', 0.1, 0.06, '#e8d8b0', (c, w, h) => { textLines(c, ['COMPAGNIE INTERNATIONALE', 'DES WAGONS-LITS'], w / 2, 26, 22, 'bold 15px serif', '#3a2a1a'); textLines(c, ['Nice — Paris', '2 h 48'], w / 2, 90, 26, 'italic 18px serif', '#3a2a1a'); }, 0.07, 0.007, 0.02, { ry: 0.1, col: 0xe8d8b0 }));
      g.add(leaf('wl-ticket1', 0.1, 0.06, '#e8d8b0', () => {}, 0.075, 0.009, 0.03, { ry: 0.25, col: 0xe8d8b0 }));
      g.add(leaf('deputy-card', 0.085, 0.055, '#e8e4d8', (c, w, h) => { textLines(c, ['CHAMBRE DES DÉPUTÉS'], w / 2, 26, 0, 'bold 15px serif', '#2a2a4a'); textLines(c, ['M. Alexis Daubrecq', 'député des Bouches-du-Rhône'], w / 2, 76, 28, 'italic 15px serif', '#1a1a1a'); }, 0.06, 0.0115, -0.03, { ry: -0.15, col: 0xe8e4d8 }));
      g.add(leaf('vorenglade-addr', 0.07, 0.04, '#f0ece2', (c, w, h) => { textLines(c, ['Stanislas Vorenglade', 'boulevard Raspail'], w / 2, h * 0.38, 34, 'italic 18px cursive', '#2a2620'); }, -0.06, 0.02, 0.02, { ry: 0.3, col: 0xf0ece2 }));
      g.add(leaf('gm-receipt', 0.08, 0.05, '#e4dcc8', (c, w, h) => { textLines(c, ['GARDE-MEUBLE', 'Reçu'], w / 2, 34, 30, 'bold 16px serif', '#3a3028'); scrawl(c, 20, 110, 200, 'rgba(40,36,30,.7)', 9); }, -0.07, 0.022, -0.025, { ry: -0.2, col: 0xe4dcc8 }));
      return g;
    },
  });

  R('chloroform-mask', {
    name: '클로로포름 마스크(솜과 천)', room: '니스 호텔 129호', kind: 'hand', size: [0.2, 0.12, 0.14],
    desc: '원작 X: 니콜(뤼팽)이 뒤에서 팔로 목을 감아 넘어뜨리고 솜과 천으로 된 마스크(masque d’ouate et de linge)에 클로로포름. 원작 XI: 트렁크 속 도브레크에게 3~4시간마다 몇 방울. 수위: 쓰러뜨리는 장면은 암전(설계서 0절). 고증 추정: 철사 틀 위에 거즈와 솜을 씌운 오목한 마스크(지름 10cm)와 갈색 유리 점적병(라벨 "Chloroforme").',
    build: () => {
      const g = grp();
      const cup = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 8, 0, PI * 2, 0, PI / 2.2), T.mat(0xf2f0ea, { side: THREE.DoubleSide })); cup.position.set(-0.04, 0.0, 0); cup.scale.set(1, 0.9, 1.25); g.add(cup);
      g.add(tor(0.05, 0.003, C.steel, -0.04, 0.003, 0, { rx: PI / 2, s: [1, 1.25, 1], ink: false }), S(0.03, 0xfafaf4, -0.04, 0.02, 0, { s: [1, 0.6, 1.2] }));
      g.add(lathe([[0.022, 0], [0.022, 0.06], [0.01, 0.075], [0.007, 0.09]], T.mat(0x6a3a14, { transparent: true, opacity: 0.85 }), 0.06, 0, 0.02, { seg: 12, t: 0.0015 }), Y(0.008, 0.006, 0.025, C.black, 0.06, 0.1, 0.02));
      g.add(plane(0.03, 0.025, tmat('chloro-lab', tx('chloro-lab', 64, 48, (c, w, h) => { c.fillStyle = '#efe8d0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a2420'; c.font = 'bold 9px serif'; c.textAlign = 'center'; c.fillText('Chloroforme', w / 2, h / 2 + 3); })), 0.06, 0.035, 0.0425));
      return g;
    },
  });

  R('hollow-stopper', {
    name: '속 빈 수정 마개(주문품, 가짜 2)', room: '니스 호텔 129호', kind: 'hand', size: [0.03, 0.062, 0.03],
    desc: '원작 X: 담뱃잎 사이에서 꺼낸 수정 마개 — 클라리스 "Celui-là n’a pas d’éraflure à la tige !… cette ligne qui le scinde par le milieu, à l’endroit où se terminent les facettes d’or… C’est ça, il se dévisse…". 돌려 여니 머리 속이 비었고 공처럼 뭉친 박엽지. 견본을 보내 존 하워드에게 만들게 한 미끼(XIII). 치수는 견본과 같음(머리 지름 3cm·높이 6.2cm). 상태: o.open 이면 금박 끝선에서 머리를 돌려 빼 옆에 눕히고, 빈 속과 종이 공(o.ball=false 면 공 없음)이 보인다.',
    build: (o = {}) => stopperG({ seam: true, open: !!o.open, ball: o.ball }),
  });

  // 27인 명단 텍스처(진짜/가짜, 비춤 여부)
  function listTex(fake, lit) {
    const k = 'list27-' + (fake ? 'f' : 'r') + (lit ? 'L' : '');
    return [k, tx(k, 256, 400, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = lit ? '#fbf4dc' : '#ece6d4'; c.beginPath(); c.moveTo(26, 0); c.lineTo(w, 0); c.lineTo(w, h); c.lineTo(0, h); c.lineTo(0, 30); c.lineTo(14, 22); c.lineTo(8, 12); c.closePath(); c.fill();
      if (!fake) { if (lit) { c.fillStyle = 'rgba(255,255,255,.0)'; lorraine(c, w * 0.62, h * 0.52, 26, 'rgba(150,130,90,.75)'); } else lorraine(c, w * 0.62, h * 0.52, 26, 'rgba(210,200,175,.35)'); }
      const names = ['Langeroux', 'Dechaumont', 'Vorenglade', 'd’Albufex', 'Laybach', 'Victorien Mergy'];
      c.textBaseline = 'middle';
      for (let i = 0; i < 27; i++) {
        const y = 22 + i * 12.2;
        if (i < 6) { c.fillStyle = '#2a2620'; c.font = 'italic 10px serif'; c.textAlign = 'left'; c.fillText(names[i], 30, y); }
        else scrawl(c, 30, y, 70 + ((i * 37) % 50), 'rgba(42,38,32,.75)', i + 11, 1.6);
        if (i === 5) { c.textAlign = 'right'; c.fillText('15.000', w - 20, y); } else scrawl(c, w - 62, y, 40, 'rgba(42,38,32,.7)', i + 70, 1.2);
      }
      c.strokeStyle = '#7a2018'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(60, h - 38); c.bezierCurveTo(90, h - 60, 110, h - 10, 140, h - 40); c.bezierCurveTo(160, h - 56, 175, h - 22, 210, h - 34); c.stroke();
      c.beginPath(); c.moveTo(70, h - 24); c.lineTo(200, h - 22); c.stroke();
    })];
  }
  R('list-27', {
    name: '27인 명단(박엽지)', room: '니스 호텔 129호 / 경찰청 프라스빌 사무실', kind: 'hand', size: [0.135, 0.001, 0.21], backlit: true,
    desc: '원작 V·X·XI·XIII: 운하 회사 사장의 편지지(박엽지 papier pelure)에 회계원이 이름 27개와 받은 액수를 위아래로 적고, 맨 아래 사장의 피 색깔 서명(la signature couleur du sang). 왼쪽 위 모서리 한 조각이 찢겨 프라스빌 금고에 있다. 원작에 나온 이름 Langeroux, Dechaumont, Vorenglade(세 번째), d’Albufex, Laybach, Victorien Mergy(1만 5천 프랑)만 읽히게 쓰고 나머지 21줄과 다른 액수는 판독되지 않는 필기로 둔다. 진짜는 종이 두께 속 "une petite croix de Lorraine presque invisible, mais que vous pouvez voir en transparence". 고증 추정: 13.5×21cm. 상태: o.fake 이면 로렌 십자가 워터마크가 없다(니스의 미끼 마개 속 가짜, XI), o.backlit 이면 창빛에 비춘 상태(진짜면 십자가가 또렷), o.ball 이면 공처럼 뭉친 상태.',
    build: (o = {}) => {
      if (o.ball) return grp(M(new THREE.IcosahedronGeometry(0.0075, 1), C.pelure, 0, 0.0075, 0, { t: 0.0008 }));
      const [k, tex] = listTex(!!o.fake, !!o.backlit);
      return grp(flat(0.135, 0.21, o.backlit ? bmat(k, tex) : amat(k, tex), 0, 0.0006, 0));
    },
  });

  R('wicker-trunk', {
    name: '검은 인조가죽 고리버들 트렁크(숨구멍 셋씩)', room: '니스 호텔 130호', kind: 'floor', size: [1.0, 0.78, 0.66],
    desc: '원작 XI: 그로냐르가 강베타 대로 심부름꾼의 수레로 올려 온 큰 고리버들 트렁크(grande malle d’osier recouverte en moleskine noire) — 각 면에 작은 숨구멍 셋, 속옷·여행 담요·쿠션으로 고정, 리무진 지붕에 실어 파리로("Voilà un colis qui ferait le tour du monde."). 호텔엔 "130호 부인의 짐". 수위: 안에 사람은 만들지 않는다. 고증 추정: 1.0×0.65×0.75m, 검은 인조가죽, 가죽 띠 둘과 놋쇠 버클, 모서리 쇠. 상태: o.open 이면 뚜껑이 열려 담요와 쿠션이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.0, D = 0.64, H = 0.56, mk = C.moleskin;
      g.add(B(W, H, D, mk, 0, H / 2, 0, { t: 0.003 }));
      const holes = (fx, fy, fz, ry) => { for (let i = 0; i < 3; i++) g.add(Y(0.008, 0.008, 0.004, 0x050505, fx + (ry ? 0 : (i - 1) * 0.12), fy, fz + (ry ? (i - 1) * 0.12 : 0), { rx: ry ? 0 : PI / 2, rz: ry ? PI / 2 : 0, ink: false })); };
      holes(0, H * 0.6, D / 2 + 0.002, 0); holes(0, H * 0.6, -D / 2 - 0.002, 0); holes(W / 2 + 0.002, H * 0.6, 0, 1); holes(-W / 2 - 0.002, H * 0.6, 0, 1);
      [-0.3, 0.3].forEach((x) => { g.add(B(0.05, H + 0.004, D + 0.006, 0x4a2a18, x, H / 2, 0, { t: 0.0015 })); g.add(B(0.05, 0.04, 0.012, C.brass, x, H * 0.75, D / 2 + 0.01, { t: 0.001 })); });
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(B(0.045, 0.045, 0.045, C.iron, a * (W / 2 - 0.02), 0.022, b * (D / 2 - 0.02), { t: 0.001 }))));
      const wv = tx('osier-edge', 64, 16, (c, w, h) => { c.fillStyle = '#9a7e48'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6a5430'; for (let i = 0; i < w; i += 5) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 3, h); c.stroke(); } });
      g.add(M(new THREE.BoxGeometry(W + 0.006, 0.03, D + 0.006), tmat('osier-edge', wv), 0, H - 0.015, 0, { ink: false }));
      if (o.open) {
        g.add(B(W - 0.08, 0.1, D - 0.08, 0x6a6a74, 0, H - 0.1, 0, { t: 0.002 }), B(0.4, 0.12, 0.3, 0x8a3a3a, 0.2, H - 0.04, 0.05, { t: 0.002 }));
        const lid = grp(B(W, 0.2, D, mk, 0, 0.1, D / 2, { t: 0.003 })); lid.position.set(0, H, -D / 2); lid.rotation.x = -1.9; g.add(lid);
      } else g.add(B(W + 0.01, 0.2, D + 0.01, mk, 0, H + 0.1, 0, { t: 0.003 }), B(0.05, 0.204, D + 0.016, 0x4a2a18, -0.3, H + 0.1, 0, { t: 0.0015 }), B(0.05, 0.204, D + 0.016, 0x4a2a18, 0.3, H + 0.1, 0, { t: 0.0015 }));
      return g;
    },
  });

  // =====================================================================
  // 방 12. 경찰청 — 프라스빌 사무실 (XI·XIII)
  // =====================================================================
  R('police-window', {
    name: '사무실의 밝은 유리창', room: '경찰청 프라스빌 사무실', kind: 'wall', size: [2.04, 3.08, 0.17],
    desc: '원작 XI: 프라스빌은 박엽지를 창유리에 대고 비춰 보았다(투과광 검사). 원작 XIII: 의안 속 종이를 "창의 밝은 빛"에 비추자 로렌 십자가 — "Elle s’y trouve… Cette liste est la liste authentique." 고증 추정: 19세기 후반 관청 집무실의 높은 두 짝 창(폭 1.4, 창턱 0.9, 높이 2.8m), 짙은 참나무 틀, 놋쇠 에스파뇰레트, 회녹색 커튼, 창밖 3월 오후의 시테 섬 지붕과 하늘. 상태: o.open 창 열림, o.dusk 이면 저녁빛(XI의 오후 5시).',
    build: (o = {}) => {
      const g = grp(); const W = 1.4, y0 = 0.9, H = 2.8, cy = y0 + H / 2, cw = C.oakD;
      g.add(B(W + 0.2, 0.1, 0.07, cw, 0, y0 + H + 0.05, 0.035, { t: 0.003 }), B(0.1, H, 0.07, cw, -W / 2 - 0.05, cy, 0.035, { t: 0.003 }), B(0.1, H, 0.07, cw, W / 2 + 0.05, cy, 0.035, { t: 0.003 }), B(W + 0.24, 0.05, 0.16, cw, 0, y0 - 0.025, 0.08, { t: 0.003 }));
      const k = o.dusk ? 'cite-dusk' : 'cite-day';
      const sky = tx(k, 128, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.dusk ? '#e8b888' : '#d8e2ea'); gr.addColorStop(1, o.dusk ? '#f4dcb8' : '#f0f0ea'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = o.dusk ? '#6a5a5a' : '#8a8a92'; c.fillRect(0, h * 0.72, w, h * 0.28); c.beginPath(); c.moveTo(0, h * 0.72); c.lineTo(20, h * 0.62); c.lineTo(48, h * 0.72); c.lineTo(70, h * 0.58); c.lineTo(96, h * 0.72); c.lineTo(128, h * 0.64); c.lineTo(128, h * 0.72); c.fill(); });
      g.add(plane(W, H, bmat(k, sky), 0, cy, 0.004));
      [-1, 1].forEach((a) => {
        const lf = grp(B(W / 2, H, 0.01, GLASS, -a * W / 4, 0, 0, { ink: false }));
        [-a * 0.02, -a * (W / 2 - 0.025)].forEach((x) => lf.add(B(0.045, H, 0.045, cw, x, 0, 0, { t: 0.002 })));
        [-H / 2 + 0.03, -H / 6, H / 6, H / 2 - 0.02].forEach((yy) => lf.add(B(W / 2, 0.035, 0.04, cw, -a * W / 4, yy, 0, { t: 0.002 })));
        if (a < 0) lf.add(Y(0.008, 0.008, H - 0.05, C.brass, W / 2 - 0.025, 0, 0.035, { t: 0.0015 }), B(0.025, 0.14, 0.03, C.brass, W / 2 - 0.045, -0.1, 0.055, { t: 0.0015 }));
        const h = grp(lf); h.position.set(a * W / 2, cy, 0.06); if (o.open) h.rotation.y = a * 1.25; g.add(h);
        g.add(drape(0.24, H + 0.2, 0x4a5a48, 3, a * (W / 2 + 0.16), cy + 0.08, 0.13, { col2: 0x3a4a38 }));
      });
      return g;
    },
  });

  R('prasville-desk', {
    name: '프라스빌의 장관 책상(초인종과 책 더미)', room: '경찰청 프라스빌 사무실', kind: 'floor', size: [1.8, 1.24, 0.9],
    desc: '원작 XIII: 프라스빌은 책상 위 전기 초인종 버튼을 종이로 가리고(누르면 형사 열둘이 일제히 진입), 책 더미 뒤에 큰 리볼버 두 자루를 숨겼다. 원작 XI: 서류, 돋보기. 고증 추정: 19세기 후반 관청의 마호가니 "bureau ministre"(1.8×0.9m, 높이 0.78), 양쪽 서랍 받침(각 3단), 녹색 가죽 상판, 서류 더미, 놋쇠 잉크 받침, 녹색 갓 탁상 등, 나무 받침에 상아 단추를 박은 전기 초인종. 앉는 쪽이 −z. 상태: o.covered(기본 켜짐) 초인종을 종이로 덮음, o.revolvers 책 더미 뒤(−z 쪽) 리볼버 둘, o.lit 탁상 등.',
    build: (o = {}) => {
      const g = grp(); const W = 1.8, D = 0.9, H = 0.78, c = C.mah;
      g.add(B(W, 0.04, D, c, 0, H - 0.02, 0, { t: 0.004 }), B(W - 0.12, 0.004, D - 0.12, C.leatherG, 0, H + 0.002, 0, { ink: false }));
      [-1, 1].forEach((a) => {
        g.add(B(0.5, H - 0.06, D - 0.04, c, a * (W / 2 - 0.27), (H - 0.06) / 2 + 0.02, 0, { t: 0.004 }), B(0.54, 0.04, D, C.mahD, a * (W / 2 - 0.27), 0.02, 0, { t: 0.003 }));
        for (let i = 0; i < 3; i++) { g.add(B(0.44, 0.19, 0.015, C.mahL, a * (W / 2 - 0.27), 0.16 + i * 0.22, -D / 2 + 0.01, { t: 0.002 })); g.add(B(0.08, 0.015, 0.02, C.brass, a * (W / 2 - 0.27), 0.18 + i * 0.22, -D / 2 - 0.006, { t: 0.001 })); }
        g.add(B(0.48, H - 0.12, 0.015, C.mahL, a * (W / 2 - 0.27), H / 2, D / 2 - 0.01, { t: 0.002 }));
      });
      g.add(B(W - 1.08, 0.1, 0.015, C.mahL, 0, H - 0.09, -D / 2 + 0.03, { t: 0.002 }), B(W - 1.08, 0.5, 0.02, C.mahD, 0, 0.45, D / 2 - 0.02, { t: 0.002 }));
      const t = H + 0.004;
      [[0x2a3a2a, 0.04], [0x5a2a1e, 0.05], [0x3a2a1a, 0.045], [0x6a4a2a, 0.035]].forEach(([col, th], i) => g.add(lyingBook(0.26, th, 0.34, col, -0.6, t + [0, 0.04, 0.09, 0.135][i], 0.08, (i - 1.5) * 0.06)));
      if (o.revolvers) [[-0.65, -0.18, 0.3], [-0.48, -0.22, -0.2]].forEach(([x, z, ry]) => { const r = revolverG(); r.position.set(x, t, z); r.rotation.y = ry; g.add(r); });
      for (let i = 0; i < 5; i++) g.add(B(0.21, 0.002, 0.27, i % 2 ? C.paper : C.white, 0.1 + i * 0.015, t + 0.001 + i * 0.002, 0.05 - i * 0.01, { t: 0.0006, ry: (i - 2) * 0.08 }));
      g.add(B(0.34, 0.03, 0.16, C.brass, 0.15, t + 0.015, -0.3, { t: 0.0015 }), Y(0.028, 0.028, 0.045, 0x1a1a2a, 0.06, t + 0.05, -0.3), Y(0.028, 0.028, 0.045, 0x1a1a2a, 0.24, t + 0.05, -0.3));
      g.add(Y(0.04, 0.045, 0.025, C.walnut, 0.55, t + 0.0125, -0.05, { t: 0.0015 }), Y(0.012, 0.012, 0.01, C.ivory, 0.55, t + 0.03, -0.05, { ink: false }), Y(0.003, 0.003, 0.4, 0x3a3028, 0.55, t + 0.004, -0.25, { rx: PI / 2, ink: false }));
      if (o.covered !== false) g.add(B(0.15, 0.002, 0.12, C.white, 0.55, t + 0.037, -0.05, { t: 0.0006, ry: 0.3 }));
      g.add(lathe([[0.075, 0], [0.075, 0.015], [0.02, 0.03], [0.012, 0.34]], C.brass, 0.72, t, -0.25, { seg: 14, t: 0.002 }));
      g.add(lathe([[0.03, 0], [0.13, 0.08], [0.14, 0.1]], T.mat(0x2f5a3a, { transparent: true, opacity: 0.92, side: THREE.DoubleSide }), 0.72, t + 0.4, -0.25, { seg: 18, rx: PI, t: 0.002 }));
      if (o.lit) g.add(T.glow(0xffe2a0, 0.04, 0.04, 0.04, 0.72, t + 0.32, -0.25));
      return g;
    },
  });

  R('coffre-fort', {
    name: '사무실 철제 금고', room: '경찰청 프라스빌 사무실', kind: 'floor', size: [0.8, 1.52, 0.66],
    desc: '원작 XI: 프라스빌 사무실의 금고(coffre-fort), 그 속 특별 상자(cassette spéciale) — 명단 왼쪽 위 모서리 조각과 운하 회사 사장 편지지 견본들. 고증 추정: 1900년대 프랑스 사무용 철제 금고(0.8×1.5×0.65m), 짙은 녹색 칠에 금색 테두리 선, 놋쇠 열쇠 구멍 덮개와 십자 손잡이, 받침 바퀴. 제조사 상표 대신 "COFFRE-FORT" 명판. 상태: o.open 이면 두꺼운 문이 열려 선반·서류 묶음·특별 상자가 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.8, H = 1.42, D = 0.6, cl = C.safe;
      g.add(B(W + 0.04, 0.08, D + 0.04, C.iron, 0, 0.04, (D + 0.04) / 2 - 0.02, { t: 0.003 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(Y(0.025, 0.025, 0.03, C.brass, a * (W / 2 - 0.04), 0.015, D / 2 + b * (D / 2 - 0.06), { rx: PI / 2, ink: false }))));
      const pin = tx('safe-face', 128, 224, (c, w, h) => { c.fillStyle = '#2f3a30'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9a44a'; c.lineWidth = 2; c.strokeRect(8, 8, w - 16, h - 16); c.strokeRect(14, 14, w - 28, h - 28); c.fillStyle = '#c9a44a'; c.fillRect(w / 2 - 30, 26, 60, 14); c.fillStyle = '#2f3a30'; c.font = 'bold 9px serif'; c.textAlign = 'center'; c.fillText('COFFRE-FORT', w / 2, 36); });
      g.add(B(W, H, 0.06, cl, 0, 0.08 + H / 2, 0.03, { t: 0.004 }), B(W, 0.06, D, cl, 0, 0.08 + H - 0.03, D / 2, { t: 0.004 }), B(W, 0.06, D, cl, 0, 0.11, D / 2, { t: 0.004 }));
      [-1, 1].forEach((a) => g.add(B(0.06, H, D, cl, a * (W / 2 - 0.03), 0.08 + H / 2, D / 2, { t: 0.004 })));
      if (o.open) {
        g.add(B(W - 0.12, H - 0.12, 0.02, 0x1a1e1a, 0, 0.08 + H / 2, 0.07, { ink: false }));
        [0.5, 0.95].forEach((y) => g.add(B(W - 0.13, 0.02, D - 0.1, 0x4a4a44, 0, 0.08 + y, D / 2, { t: 0.002 })));
        g.add(B(0.4, 0.15, 0.3, C.paperY, -0.08, 0.08 + 0.6, D / 2, { t: 0.002 }), B(0.25, 0.08, 0.18, C.steel, 0.12, 0.08 + 1.01, D / 2, { t: 0.002 }));
        const dr = grp(B(W - 0.02, H - 0.02, 0.12, cl, -(W - 0.02) / 2, 0, 0, { t: 0.004 }), plane(W - 0.04, H - 0.04, tmat('safe-face', pin), -(W - 0.02) / 2, 0, 0.061));
        dr.add(B(0.06, 0.08, 0.02, C.brass, -W + 0.12, 0.1, 0.07, { t: 0.001 }), B(0.16, 0.02, 0.03, C.brass, -W + 0.12, -0.05, 0.08, { t: 0.001 }));
        dr.position.set(W / 2 - 0.01, 0.08 + H / 2, D + 0.06); dr.rotation.y = 1.75; g.add(dr);
      } else {
        g.add(B(W - 0.02, H - 0.02, 0.12, cl, 0, 0.08 + H / 2, D, { t: 0.004 }), plane(W - 0.04, H - 0.04, tmat('safe-face', pin), 0, 0.08 + H / 2, D + 0.061));
        g.add(B(0.07, 0.09, 0.015, C.brass, 0.18, 0.08 + H / 2 + 0.1, D + 0.07, { t: 0.001 }), B(0.012, 0.03, 0.004, 0x050505, 0.18, 0.08 + H / 2 + 0.09, D + 0.079, { ink: false }));
        g.add(Y(0.03, 0.03, 0.03, C.brass, 0.18, 0.08 + H / 2 - 0.1, D + 0.075, { rx: PI / 2, t: 0.001 }), B(0.2, 0.022, 0.022, C.brass, 0.18, 0.08 + H / 2 - 0.1, D + 0.095, { t: 0.001 }), B(0.022, 0.2, 0.022, C.brass, 0.18, 0.08 + H / 2 - 0.1, D + 0.095, { t: 0.001 }));
        [-1, 1].forEach((b) => g.add(Y(0.018, 0.018, 0.12, C.iron, -W / 2 + 0.02, 0.08 + H / 2 + b * 0.45, D + 0.02, { t: 0.0015 })));
      }
      return g;
    },
  });

  R('special-cassette', {
    name: '금고 속 특별 상자(모서리 조각·견본 편지지)', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.26, 0.09, 0.19],
    desc: '원작 XI: 금고 속 특별 상자(cassette spéciale)에서 프라스빌은 아주 작은 종잇조각을 꺼내 명단의 왼쪽 위 모서리에 대 보았고(찢긴 선이 정확히 맞음), 운하 회사 사장의 다른 편지지들과 투과광으로 비교했다. 고증 추정: 강철 상자(26×18×9cm), 녹색 벨벳 바닥, 박엽지 편지지 몇 장과 삼각형 모서리 조각(약 2.5×2cm). 상태: o.open 이면 뚜껑이 열려 안이 보인다.',
    build: (o = {}) => {
      const g = grp(B(0.26, 0.07, 0.18, C.steel, 0, 0.035, 0, { t: 0.002 }), B(0.262, 0.008, 0.182, 0x3a3c3e, 0, 0.004, 0, { ink: false }));
      g.add(B(0.03, 0.02, 0.005, C.brass, 0, 0.055, 0.092, { t: 0.0008 }));
      const lid = grp(B(0.26, 0.02, 0.18, C.steel, 0, 0.01, 0.09, { t: 0.002 }), tor(0.02, 0.004, C.brass, 0, 0.024, 0.09, { arc: PI, ink: false }));
      lid.position.set(0, 0.07, -0.09);
      if (o.open) {
        lid.rotation.x = -1.85;
        g.add(B(0.24, 0.004, 0.16, C.green, 0, 0.072, 0, { ink: false }));
        for (let i = 0; i < 3; i++) g.add(B(0.135, 0.001, 0.15, C.pelure, -0.05 + i * 0.004, 0.0745 + i * 0.001, 0.0, { t: 0.0005, ry: i * 0.04 }));
        g.add(ext(shape([[0, 0], [0.025, 0], [0, -0.02]]), 0.0008, C.pelure, 0.07, 0.077, 0.03, { rx: -PI / 2, t: 0.0004 }));
      }
      g.add(lid);
      return g;
    },
  });

  R('letterhead-sample', {
    name: '운하 회사 사장 편지지 견본(로렌 십자가)', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.135, 0.001, 0.21], backlit: true,
    desc: '원작 XI: 명단은 운하 회사 사장의 편지지에 쓰였고, 그 편지지 견본들에는 모두 거의 보이지 않는 작은 로렌 십자가(petite croix de Lorraine) 제조 표시가 종이 두께 속에 있어 빛에 비춰야(en transparence) 보인다 — 진위 판별의 기준. 설계서: 플레이어가 가짜를 손에 넣기 전에 먼저 보여 줘야 공정하다. 고증 추정: 13.5×21cm 백지 박엽지, 가운데 오른쪽 아래 2cm 높이의 가로대 둘 십자가. 상태: o.backlit 이면 창빛에 비춘 상태(십자가가 또렷).',
    build: (o = {}) => {
      const k = 'letterhead' + (o.backlit ? 'L' : '');
      const tex = tx(k, 256, 400, (c, w, h) => { c.fillStyle = o.backlit ? '#fbf4dc' : '#ece6d4'; c.fillRect(0, 0, w, h); lorraine(c, w * 0.62, h * 0.52, 26, o.backlit ? 'rgba(150,130,90,.75)' : 'rgba(210,200,175,.35)'); });
      return grp(flat(0.135, 0.21, o.backlit ? bmat(k, tex) : tmat(k, tex, { side: THREE.DoubleSide }), 0, 0.0006, 0));
    },
  });

  R('loupe', {
    name: '돋보기', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.2, 0.02, 0.09],
    desc: '원작 XI: 프라스빌은 돋보기(loupe)로 박엽지의 재질을 살폈다. 게임에서는 견본 마개 줄기의 긁힘, 주문품의 이음선을 볼 때도 쓴다. 고증 추정: 지름 8cm 렌즈, 놋쇠 테, 흑단 손잡이(길이 11cm).',
    build: () => {
      const g = grp(Y(0.04, 0.04, 0.006, T.mat(0xdfeef2, { transparent: true, opacity: 0.4 }), -0.055, 0.01, 0, { ink: false, seg: 28 }), tor(0.041, 0.004, C.brass, -0.055, 0.01, 0, { rx: PI / 2, ts: 32 }));
      g.add(B(0.02, 0.008, 0.01, C.brass, -0.005, 0.01, 0, { t: 0.0008 }), lathe([[0.006, 0], [0.009, 0.02], [0.008, 0.09], [0.006, 0.1]], 0x231c18, 0.005, 0.01, 0, { seg: 12, rz: -PI / 2, t: 0.001 }));
      return g;
    },
  });

  R('office-door', {
    name: '경찰청 사무실 문(패딩 이중문 / 비서실 작은 문)', room: '경찰청 프라스빌 사무실', kind: 'wall', size: [1.62, 2.75, 0.12],
    desc: '원작 XI·XIII: 사무실 출입문은 열쇠로 잠근다(프라스빌이 문을 잠그고 서성임), 대기실에는 형사들, 안쪽 작은 문으로 비서 라르티그의 방 — 초인종 한 번이면 리볼버를 든 형사 열둘이 일제히 들어온다. 고증 추정: 관청식 이중문 — 짙은 녹색 가죽을 씌우고 놋쇠 징을 박은 패딩 문(폭 1.4·높이 2.6m, 방음), 놋쇠 손잡이와 열쇠 구멍. 상태: o.small 이면 비서실로 통하는 참나무 작은 문(0.8×2.1m), o.open 열림.',
    build: (o = {}) => {
      const g = grp();
      if (o.small) {
        const W = 0.8, H = 2.1;
        g.add(B(W + 0.16, 0.08, 0.05, C.oakD, 0, H + 0.04, 0.025, { t: 0.003 }), B(0.08, H, 0.05, C.oakD, -W / 2 - 0.04, H / 2, 0.025, { t: 0.003 }), B(0.08, H, 0.05, C.oakD, W / 2 + 0.04, H / 2, 0.025, { t: 0.003 }));
        const lf = grp(B(W, H, 0.04, C.oak, -W / 2, 0, 0, { t: 0.003 }), B(W - 0.2, 0.8, 0.012, C.oakL, -W / 2, 0.45, 0.024, { t: 0.0015 }), B(W - 0.2, 0.7, 0.012, C.oakL, -W / 2, -0.5, 0.024, { t: 0.0015 }), S(0.025, C.brass, -W + 0.08, 0, 0.05));
        const h = grp(lf); h.position.set(W / 2, H / 2, 0.06); if (o.open) h.rotation.y = 1.3; g.add(h);
        return g;
      }
      const W = 1.4, H = 2.6;
      g.add(B(W + 0.22, 0.15, 0.06, C.oakD, 0, H + 0.075, 0.03, { t: 0.003 }), B(0.11, H, 0.06, C.oakD, -W / 2 - 0.055, H / 2, 0.03, { t: 0.003 }), B(0.11, H, 0.06, C.oakD, W / 2 + 0.055, H / 2, 0.03, { t: 0.003 }));
      const pad = tx('capitonne', 128, 256, (c, w, h) => { c.fillStyle = '#2f4a34'; c.fillRect(0, 0, w, h); c.fillStyle = '#b8923e'; for (let i = 8; i < w; i += 12) { c.beginPath(); c.arc(i, 6, 3, 0, 7); c.fill(); c.beginPath(); c.arc(i, h - 6, 3, 0, 7); c.fill(); } for (let j = 8; j < h; j += 12) { c.beginPath(); c.arc(6, j, 3, 0, 7); c.fill(); c.beginPath(); c.arc(w - 6, j, 3, 0, 7); c.fill(); } c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2; for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) { c.beginPath(); c.arc(22 + i * 22, 24 + j * 26, 4, 0, 7); c.stroke(); } });
      [-1, 1].forEach((a) => {
        const lf = grp(M(new THREE.BoxGeometry(W / 2, H, 0.06), tmat('capitonne', pad), -a * W / 4, 0, 0, { t: 0.003 }));
        lf.add(B(0.02, 0.16, 0.03, C.brass, -a * (W / 2 - 0.06), 0, 0.045, { t: 0.001 }));
        if (a > 0) lf.add(B(0.03, 0.05, 0.01, C.brass, -W / 2 + 0.06, -0.12, 0.035, { t: 0.0008 }));
        const h = grp(lf); h.position.set(a * W / 2, H / 2, 0.06); if (o.open && a > 0) h.rotation.y = 1.2; g.add(h);
      });
      return g;
    },
  });

  R('coat-stand', {
    name: '모자·지팡이·외투 걸이', room: '경찰청 프라스빌 사무실', kind: 'floor', size: [0.56, 2.01, 0.43],
    desc: '원작 XI: 사무실의 모자·지팡이·외투 걸이. 니콜은 면 우산과 찌그러진 모자를 손에 쥐고 있었다. 고증 추정: 1900년대 휜 너도밤나무(Thonet식) 외투 걸이(높이 1.95m), 위쪽 갈고리 여섯, 가운데 지팡이 고리, 세 발. 프라스빌의 검은 외투와 실크해트, 은 머리 지팡이.',
    build: () => {
      const g = grp(); const bw = 0x4a2a18;
      g.add(Y(0.022, 0.026, 1.85, bw, 0, 0.95, 0, { t: 0.002 }), S(0.035, bw, 0, 1.9, 0));
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; g.add(tor(0.18, 0.014, bw, Math.cos(a) * 0.17, 0.2, Math.sin(a) * 0.17, { arc: PI / 2, ry: -a, rz: PI })); }
      for (let i = 0; i < 6; i++) { const a = i * PI / 3; g.add(tor(0.07, 0.01, bw, Math.cos(a) * 0.07, 1.78, Math.sin(a) * 0.07, { arc: PI * 1.2, ry: -a + PI / 2, rz: -0.3 })); }
      g.add(tor(0.13, 0.012, bw, 0, 0.62, 0, { rx: PI / 2, ts: 28 }), Y(0.008, 0.008, 0.85, 0x2a1a10, 0.1, 0.45, 0.05, { rz: 0.1, t: 0.0015 }), S(0.02, C.silver || 0xb9b6ad, 0.14, 0.88, 0.05));
      g.add(B(0.5, 1.0, 0.16, 0x1e1e22, 0, 1.25, 0.12, { t: 0.003 }), B(0.56, 0.12, 0.2, 0x1e1e22, 0, 1.72, 0.1, { t: 0.003 }));
      g.add(lathe([[0.15, 0], [0.15, 0.008], [0.09, 0.012], [0.088, 0.15], [0.09, 0.16], [0, 0.16]], C.black, -0.06, 1.86, -0.08, { seg: 18, t: 0.002 }));
      return g;
    },
  });

  R('nicole-disguise', {
    name: '니콜 선생의 찌그러진 모자·면 우산·장갑 한 짝', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.88, 0.14, 0.36],
    desc: '원작 VII·XIII: 니콜 선생(뤼팽) — 꽉 끼는 검은 프록코트, 낡고 찌그러진 중산모(chapeau bossué), 면 우산(parapluie de cotonnade), 장갑 한 짝만 들고 어쩔 줄 몰라 함, 모자 테두리를 주무름. 원작 XIII: 모자 안감(coiffe) 밑에 붉은 봉인 5개의 두툼한 봉투를 핀으로 꽂아 둠. 고증 추정: 갈색 바랜 중산모(챙 지름 0.3m, 한쪽 정수리가 꺼짐), 바랜 검은 면 우산(길이 0.85m, 굽은 나무 손잡이), 회색 무명 장갑 한 짝. 상태: o.envelope 이면 모자를 뒤집어 안감 밑 봉투가 보인다.',
    build: (o = {}) => {
      const g = grp();
      const hat = grp(lathe([[0.15, 0], [0.15, 0.008], [0.1, 0.012], [0.095, 0.07], [0.08, 0.11], [0.04, 0.125], [0, 0.128]], 0x3a3026, 0, 0, 0, { seg: 20, t: 0.002 }));
      hat.add(S(0.04, 0x2a221a, 0.035, 0.105, 0.0, { s: [1, 0.35, 1.2] }), tor(0.097, 0.006, 0x1a1612, 0, 0.018, 0, { rx: PI / 2, ink: false }));
      if (o.envelope) { hat.rotation.x = PI; hat.position.set(-0.28, 0.13, 0.02); hat.add(B(0.12, 0.012, 0.08, 0xe6dcc4, 0, 0.07, 0, { t: 0.001 })); for (let i = 0; i < 3; i++) hat.add(Y(0.008, 0.008, 0.004, C.red, -0.04 + i * 0.04, 0.062, 0, { ink: false })); }
      else hat.position.set(-0.28, 0, 0.02);
      g.add(hat);
      const um = grp(Y(0.006, 0.03, 0.62, 0x2a2a2a, 0, 0, 0, { rz: PI / 2, t: 0.002 }), Y(0.005, 0.005, 0.12, 0x6a4a2a, 0.36, 0, 0, { rz: PI / 2, t: 0.0015 }), tor(0.03, 0.007, 0x6a4a2a, 0.42, 0.03, 0, { arc: PI, rz: -PI / 2 }), Y(0.004, 0.002, 0.06, C.brass, -0.34, 0, 0, { rz: PI / 2, ink: false }));
      for (let i = 0; i < 4; i++) um.add(B(0.4, 0.004, 0.006, 0x3a3a38, -0.05, 0.02 * Math.cos(i * 1.6), 0.02 * Math.sin(i * 1.6), { ink: false }));
      um.position.set(0.0, 0.032, 0.15); um.rotation.y = 0.05; g.add(um);
      const gl = grp(B(0.08, 0.012, 0.09, 0x8a8478, 0, 0.006, 0, { t: 0.0012 }));
      for (let i = 0; i < 4; i++) gl.add(B(0.018, 0.01, 0.07, 0x8a8478, -0.03 + i * 0.02, 0.006, 0.075, { t: 0.001, ry: (i - 1.5) * 0.06 }));
      gl.add(B(0.018, 0.01, 0.05, 0x8a8478, 0.05, 0.006, 0.02, { t: 0.001, ry: -0.8 }), B(0.09, 0.014, 0.05, 0x8a8478, 0, 0.007, -0.06, { t: 0.001 }));
      gl.position.set(0.25, 0, -0.08); gl.rotation.y = 0.4; g.add(gl);
      return g;
    },
  });

  R('sealed-envelope', {
    name: '붉은 봉인 5개의 두툼한 봉투', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.25, 0.022, 0.17],
    desc: '원작 XIII: 뤼팽이 모자 안감 밑에 핀으로 꽂아 둔, 붉은 봉인 5개의 두툼한 봉투 — "신문 넷에 보낼 보랑글라드-프라스빌 서신"이라며 넘겼으나, 도브레크 앞에서 열어 보니 흰 종이 4장(허세). 고증 추정: 24×16cm 두꺼운 크라프트 봉투, 네 귀와 가운데 붉은 밀랍 봉인, 꽂은 핀. 상태: o.open 이면 찢어 열려 백지 4장이 부채꼴로 나와 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.24, D = 0.16;
      g.add(B(W, 0.014, D, 0xd8c8a0, 0, 0.007, 0, { t: 0.0012 }));
      const seals = [[-0.09, -0.055], [0.09, -0.055], [-0.09, 0.055], [0.09, 0.055], [0, 0]];
      if (!o.open) seals.forEach(([x, z]) => g.add(Y(0.012, 0.013, 0.004, 0x9a1e1a, x, 0.016, z, { t: 0.0008, seg: 10 })));
      else {
        seals.forEach(([x, z], i) => { if (i % 2) g.add(Y(0.012, 0.013, 0.004, 0x9a1e1a, x, 0.016, z, { t: 0.0008, seg: 10 })); else { g.add(Y(0.006, 0.006, 0.003, 0x9a1e1a, x - 0.006, 0.016, z, { ink: false })); g.add(Y(0.006, 0.006, 0.003, 0x9a1e1a, x + 0.007, 0.0155, z + 0.004, { ink: false })); } });
        for (let i = 0; i < 4; i++) g.add(B(0.21, 0.0008, 0.27, C.white, 0.12 + i * 0.03, 0.016 + i * 0.001, 0.08 + i * 0.015, { t: 0.0005, ry: -0.3 + i * 0.12 }));
      }
      g.add(B(0.03, 0.002, 0.002, C.steel, 0.1, 0.0145, -0.07, { ink: false }));
      return g;
    },
  });

  R('nicole-card', {
    name: '니콜 선생의 명함', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.09, 0.002, 0.055],
    desc: '원작 XII: 프라스빌에게 온 명함 «Monsieur Nicole / Professeur libre, licencié ès lettres.» — 처형이 중단된 화요일 아침, 뤼팽이 경찰청에 정면으로 찾아옴("il a du culot !"). 고증 추정: 9×5.5cm 싸구려 판지 명함, 활판 인쇄.',
    build: () => leaf('nicole-card', 0.09, 0.055, '#f0ece0', (c, w, h) => {
      textLines(c, ['Monsieur Nicole'], w / 2, h * 0.38, 0, 'bold 26px serif', '#1e1c1a');
      textLines(c, ['Professeur libre, licencié ès lettres.'], w / 2, h * 0.68, 0, 'italic 13px serif', '#1e1c1a');
    }, 0, 0, 0, { col: 0xf0ece0 }),
  });

  // 의안 = 진짜 수정 마개
  function glassEyeG(o = {}) {
    const g = grp(); const r = 0.012, cy = r;
    const iris = tx('eye-iris', 64, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#5a4a38'; c.beginPath(); c.arc(w / 2, h / 2, 31, 0, 7); c.fill(); c.strokeStyle = 'rgba(160,140,110,.7)'; c.lineWidth = 1.5; for (let i = 0; i < 36; i++) { const a = i * PI / 18; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 9, h / 2 + Math.sin(a) * 9); c.lineTo(w / 2 + Math.cos(a) * 29, h / 2 + Math.sin(a) * 29); c.stroke(); } c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.arc(w / 2, h / 2, 30, 0, 7); c.stroke(); c.fillStyle = '#050505'; c.beginPath(); c.arc(w / 2, h / 2, 10, 0, 7); c.fill(); });
    const scl = tx('eye-sclera', 128, 64, (c, w, h) => { c.fillStyle = '#f2eee6'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(170,60,50,.45)'; c.lineWidth = 0.8; const rr = rnd(2); for (let i = 0; i < 14; i++) { c.beginPath(); let x = rr() * w, y = rr() * h; c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rr() - 0.5) * 14; y += (rr() - 0.5) * 8; c.lineTo(x, y); } c.stroke(); } });
    g.add(M(new THREE.SphereGeometry(r, 24, 16), tmat('eye-sclera', scl), 0, cy, 0, { t: 0.0006 }));
    const ir = new THREE.Mesh(new THREE.CircleGeometry(0.0058, 24), amat('eye-iris', iris)); ir.position.set(0, cy, Math.sqrt(r * r - 0.0058 * 0.0058) + 0.0002); g.add(ir);
    g.add(S(0.0064, CRYSTAL, 0, cy, 0.0098, { s: [1, 1, 0.5], ink: false }));
    const back = grp(Y(0.0072, 0.0072, 0.0016, 0xe8e4da, 0, 0, 0, { rx: PI / 2, t: 0.0004 }), tor(0.0072, 0.0003, 0x8a8478, 0, 0, 0.0008, { ink: false, ts: 20 }));
    const bz = -Math.sqrt(r * r - 0.0072 * 0.0072);
    if (o.open) {
      back.position.set(0.0085, cy, bz - 0.0004); g.add(back);
      g.add(Y(0.0058, 0.0058, 0.001, 0x0a0a0a, 0, cy, bz - 0.0002, { rx: PI / 2, ink: false }));
      if (o.ball !== false) g.add(M(new THREE.IcosahedronGeometry(0.005, 1), C.pelure, -0.018, 0.005, -0.006, { t: 0.0006 }));
    } else { back.position.set(0, cy, bz - 0.0004); g.add(back); }
    if (o.cloth) { g.add(B(0.18, 0.003, 0.18, C.white, 0, 0.0015, 0, { t: 0.0008, ry: 0.3 }), B(0.17, 0.0005, 0.005, 0xb8c0d0, 0, 0.0031, 0.08, { ink: false, ry: 0.3 })); g.children.forEach((m) => { if (m !== g.children[g.children.length - 1] && m !== g.children[g.children.length - 2]) m.position.y += 0.003; }); }
    return g;
  }
  R('glass-eye', {
    name: '도브레크의 왼쪽 의안 = 진짜 수정 마개', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.024, 0.024, 0.025],
    desc: '원작 XIII: "un bloc de cristal, imitant la nature à s’y tromper, avec tous les détails du globe, de la prunelle, de la pupille, de la cornée." 뒤쪽(par-derrière)에 미끄러지는 가동부(une partie mobile qui glissait) — 밀면 열리고 눈알 속이 비어 종이 공(boulette de papier)이 들어 있다. 책상을 두드리면 딱딱한 소리. 프라스빌은 다시 접어 "son petit écrin de cristal"에 넣었다. 두 겹 안경 뒤에서 처음부터 모든 장면을 보고 있던 제목의 진짜 "수정 마개". 수위: 얼굴·눈구멍은 만들지 않는다(설계서 0절). 고증 추정: 지름 2.4cm 크리스털 구, 회갈색 홍채와 동공, 볼록한 각막, 핏줄 선, 뒤쪽 지름 1.4cm 미닫이 덮개. 앞(+z)을 보고 놓임. 상태: o.open 이면 뒤 덮개가 옆으로 밀려 빈 속과 종이 공(o.ball=false 면 없음), o.cloth 이면 손수건 위.',
    build: (o = {}) => glassEyeG(o),
  });

  R('cheque-grace', {
    name: '4만 프랑 수표와 특사 약속서', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.26, 0.003, 0.22],
    desc: '원작 XIII: 뤼팽의 역공 — 프라스빌은 1시간 뒤 대통령 특사 서명 약속서와 4만 프랑 수표(보랑글라드에게 산 값)를 가져왔고, 6개월 안에 사임을 약속했다. 약속서의 문면은 원작에 없어 판독되지 않는 필기로 두고 이름만 읽히게 한다. 고증 추정: 1910년대 은행 수표(20×8cm) "Bon pour fr. 40.000"과 관청 편지지 한 장.',
    build: () => {
      const g = grp();
      g.add(leaf('grace-note', 0.135, 0.21, '#f2ece0', (c, w, h) => {
        for (let i = 0; i < 10; i++) scrawl(c, 22, 60 + i * 22, 180 - (i % 3) * 30, 'rgba(36,32,28,.7)', 90 + i, 1.4);
        textLines(c, ['Gilbert', 'Vaucheray'], 30, 300, 26, 'italic 18px cursive', '#24201c', 'left');
        scrawl(c, 120, 360, 100, 'rgba(36,32,28,.9)', 7, 4);
      }, -0.06, 0, 0.0, { ry: 0.08, col: 0xf2ece0 }));
      g.add(leaf('cheque-40000', 0.2, 0.08, '#dce4d4', (c, w, h) => {
        c.strokeStyle = '#3a5a4a'; c.lineWidth = 2; c.strokeRect(5, 5, w - 10, h - 10);
        c.fillStyle = '#2a4a3a'; c.font = 'bold 14px serif'; c.textAlign = 'left'; c.fillText('CHÈQUE', 14, 24); c.textAlign = 'right'; c.fillText('Bon pour fr. 40.000', w - 14, 24);
        c.textAlign = 'left'; c.font = 'italic 13px cursive'; c.fillStyle = '#1e1e22'; c.fillText('Quarante mille francs', 20, 56);
        scrawl(c, 150, 84, 80, 'rgba(30,30,34,.9)', 3, 3);
      }, 0.05, 0.0018, 0.07, { ry: -0.12, col: 0xdce4d4 }));
      return g;
    },
  });

  R('stopper-tray', {
    name: '마개 비교 트레이(견본·주문품·의안)', room: '경찰청 프라스빌 사무실', kind: 'hand', size: [0.32, 0.05, 0.14],
    desc: '게임 추가(정독 노트 10-3): 엔딩 연출 — 견본(줄기 밑동 긁힘) / 주문품(금박 끝선 이음선, 돌려 열림) / 의안(동공)을 나란히 놓는 녹색 벨벳 트레이. 원작의 "마개 → 빈 마개 → 가짜 명단 든 마개 → 사람 몸에 박힌 진짜 마개" 고리를 한눈에. 고증 추정: 마호가니 틀 32×14cm, 상아 번호표 1·2·3. 상태: o.open 이면 주문품 머리와 의안 덮개가 열린 상태.',
    build: (o = {}) => {
      const g = grp(B(0.32, 0.02, 0.14, C.mah, 0, 0.01, 0, { t: 0.0015 }), B(0.3, 0.004, 0.12, C.green, 0, 0.021, 0, { ink: false }));
      const s1 = stopperG({ scratch: true, faded: true }); s1.rotation.z = PI / 2; s1.position.set(-0.08, 0.023 + 0.015, -0.005); g.add(s1);
      const s2 = stopperG({ seam: true, open: !!o.open, ball: false }); if (!o.open) { s2.rotation.z = PI / 2; s2.position.set(0.0, 0.023 + 0.015, -0.005); } else s2.position.set(-0.01, 0.023, -0.01); g.add(s2);
      const e = glassEyeG({ open: !!o.open, ball: false }); e.position.set(0.11, 0.023, -0.01); g.add(e);
      [-0.11, 0.0, 0.11].forEach((x, i) => g.add(leaf('tray-n' + i, 0.018, 0.012, '#e6dcc3', (c, w, h) => textLines(c, [String(i + 1)], w / 2, h / 2, 0, 'bold 120px serif', '#2a2018'), x, 0.023, 0.05, { px: 192, col: C.ivory })));
      return g;
    },
  });
})();
