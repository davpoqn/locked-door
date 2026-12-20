// 〈화이트 게이블스〉 소품 — 원작: Trent's Last Case (E. C. Bentley, 1913). 근거: research/originals/05-trent.md, design/themes/05-trent.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0·앞면 +z·y=0은 바닥 높이.
// 시신은 소품으로 만들지 않는다(설계서 0절). 시신이 있던 자리는 밟힌 풀·모자·총 같은 주변 물건으로만 보여 준다.
(() => {
  const T = G.Toon;
  const ID = '05-trent';
  G.PropLib.theme(ID, { title: '화이트 게이블스', desc: '19— 년 6월 잉글랜드 남부 해안 말스톤의 붉은 벽돌 별장 — 서재의 전화, 부부 침실 사이의 문, 구두 선반, 골프장 8번 그린' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    oak: 0x4e3a24, oakL: 0x6e5434, oakD: 0x33261a, oakW: 0x8a6a42,
    mah: 0x5b2a1c, mahL: 0x7a3a26, mahD: 0x3d1b12,
    wal: 0x5a3e28, walL: 0x7e5a38, pine: 0xc9b083, pineD: 0xa88c5e, deal: 0xd2bc8e,
    paint: 0xe9e4d6, paintD: 0xcfc8b6, cream: 0xe6dcc0, green: 0x55654a, sage: 0x9aa48a, shedG: 0x4e5e44,
    brick: 0x8a4a3a, brickD: 0x6e3a2e, slate: 0x4a4e54, tile: 0x9a4a32, felt: 0x2e2e2c,
    brass: 0xa8843e, brassD: 0x6e5a2c, copper: 0xb06a3e, copperD: 0x7a4426, gold: 0xc9a64a, goldD: 0x9a7a30,
    iron: 0x2e2c2a, ironL: 0x4a4744, steel: 0x3a3e44, nickel: 0xa2a6a8, blued: 0x2c3138, silver: 0xbdbab2, lead: 0x6e6e6a,
    leather: 0x3a2418, leatherR: 0x6a2c22, leatherB: 0x241a14, tan: 0x8a5a34, brownSh: 0x6a3e22, patent: 0x121215,
    tweed: 0xa8946a, tweedD: 0x7e6a44, suitB: 0x5e4630, black: 0x1c1c1e, navy: 0x2f3a52, tieBlue: 0x2e4a7a,
    linen: 0xeee8da, white: 0xf2efe6, shirt: 0xf4f2ea, chamois: 0xd8be86, ivory: 0xe6dcc3, porc: 0xf0ece0,
    paper: 0xeee6d2, paperY: 0xdccfae, kraft: 0xb08a5a, orangeEnv: 0xc9803a, ink: 0x1a1a1a,
    china: 0x34589a, chinaL: 0x6a8cc4, bottleG: 0x6a8a6a, bottleB: 0x3a4a6a, amberG: 0x8a5a24,
    grass: 0x5e7a3a, grassL: 0x7a9448, grassD: 0x435a2a, privet: 0x3e5a2c, rhodo: 0x2e4a2a, rhodoF: 0x8a5a9a,
    gravel: 0xa88a6a, gravelR: 0x9a5e44, earth: 0x6a5238, hay: 0xc8b070, thatch: 0x9a8450, stone: 0x9a9284, stoneD: 0x7a7468,
    furze: 0x3c5228, furzeF: 0xd8b830, flag: 0xb8382c, enamel: 0xeceae2, enamelB: 0x2a4a7a,
    rush: 0xb89a5a, wicker: 0xc8a96a, plush: 0x6e2f2a, silk: 0xe8dcc0, velvet: 0x4a3a52, baize: 0x3f5a3a, rubber: 0x1e1e1f,
  };
  const GLASS = T.mat(0xd2e2e6, { transparent: true, opacity: 0.3, depthWrite: false });
  const GLASS2 = T.mat(0xdfeceb, { transparent: true, opacity: 0.5 });
  const WATER = T.mat(0xc4dbe0, { transparent: true, opacity: 0.45, depthWrite: false });
  const MIRROR = T.mat(0xaebcc2, { emissive: 0x1a2226 });
  const DARK = T.mat(0x0c0b0a);

  // ---------- 도우미 ----------
  const grp = (...ps) => { const g = new THREE.Group(); ps.forEach((p) => p && g.add(p)); return g; };
  const B = T.box;
  const Y = (rt, rb, h, c, x, y, z, o = {}) => { const m = T.cyl(rt, rb, h, c, x, y, z, o); if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]); return m; };
  const S = (r, c, x, y, z, o = {}) => { const m = T.ball(r, c, x, y, z, o); if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]); return m; };
  // 임의 기하 메시(툰 재질 + 외곽선)
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, c && c.isMaterial ? c : (o.mat || T.mat(c)));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.006 : o.t, o.edges === true);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
    return m;
  }
  const lathe = (pts, c, x, y, z, o = {}) => M(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(Math.max(0, a), b)), o.seg || 18), c, x, y, z, o);
  const tor = (r, tube, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(r, tube, o.rs || 8, o.ts || 24, o.arc || PI * 2), c, x, y, z, o);
  const shape = (pts) => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); return s; };
  function ext(shp, depth, c, x, y, z, o = {}) {
    const geo = new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: !!o.bevel, bevelThickness: o.bevel || 0, bevelSize: o.bevel || 0, bevelSegments: 2, steps: 1, curveSegments: o.cs || 12 });
    if (o.center !== false) geo.center();
    return M(geo, c, x, y, z, o);
  }
  // 반구(위쪽 절반) — 구두 갑피, 모자 꼭대기, 덤불 등
  const dome = (rx, ry, rz, c, x, y, z, o = {}) => M(new THREE.SphereGeometry(1, o.ws || 16, o.hs || 8, 0, PI * 2, 0, PI / 2), c, x, y, z, Object.assign({ s: [rx, ry, rz] }, o));
  // 텍스처
  const tx = (k, w, h, f) => T.canvasTex(ID + ':' + k, w, h, f);
  const mcache = {};
  const tmat = (k, tex, extra) => mcache[k] || (mcache[k] = T.mat(0xffffff, Object.assign({ map: tex }, extra || {})));
  const amat = (k, tex) => tmat(k, tex, { transparent: true, alphaTest: 0.45, side: THREE.DoubleSide });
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
  // 글자 카드 텍스처: bg 배경, rows = [[글, 크기px, y, 'bold'|'' , 정렬, x]]
  function card(k, w, h, bg, rows, extra) {
    return tx(k, w, h, (x) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      if (extra) extra(x, w, h);
      rows.forEach(([s, size, yy, wt, al, xx, col, fam]) => {
        x.fillStyle = col || '#1e1c1a'; x.font = `${wt || ''} ${size}px ${fam || 'serif'}`; x.textAlign = al || 'center'; x.textBaseline = 'middle';
        x.fillText(s, xx === undefined ? w / 2 : xx, yy);
      });
    });
  }
  // 네 다리(각재)
  function legs(g, w, d, h, s, col, y0 = 0) {
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(B(s, h, s, col, a * (w / 2 - s / 2), y0 + h / 2, b * (d / 2 - s / 2), { t: 0.004 })));
  }
  // 네 다리(돌림 다리)
  function tlegs(g, w, d, h, r, col, y0 = 0, prof) {
    const p = prof || [[r * 0.7, 0], [r, 0.04], [r * 0.6, h * 0.25], [r * 1.2, h * 0.5], [r * 0.6, h * 0.75], [r, h * 0.92], [r, h]];
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(lathe(p, col, a * (w / 2 - r), y0, b * (d / 2 - r), { seg: 10 })));
  }
  const knob = (x, y, z, c = C.brass, r = 0.012) => S(r, c, x, y, z, { t: 0.002 });
  // 서랍 앞판 + 손잡이 2개(놋쇠 반달 손잡이)
  function drawer(g, w, h, x, y, z, col, pull = C.brass) {
    g.add(B(w, h, 0.02, col, x, y, z, { t: 0.003 }));
    if (w > 0.3) { [-1, 1].forEach((s) => g.add(tor(0.018, 0.003, pull, x + s * w * 0.28, y - 0.004, z + 0.014, { arc: PI, rz: PI, ink: false }))); g.add(B(w * 0.6, 0.008, 0.004, pull, x, y + 0.01, z + 0.012, { ink: false })); }
    else g.add(knob(x, y, z + 0.016, pull, 0.011));
  }
  // 판재 문짝(경첩 쪽이 x=0, 폭 w, 앞면 +z). rows: 위에서 아래 판 높이 비율 배열, cols: 가로 칸 수
  function leaf(w, h, t, col, rows = [0.22, 0.4, 0.38], cols = 2, mould) {
    const g = grp(B(w, h, t, col, w / 2, h / 2, 0, { t: 0.004 }));
    const sx = 0.11, rail = 0.1; let yy = h - rail;
    rows.forEach((fr) => {
      const ph = (h - rail * (rows.length + 1)) * fr;
      for (let c = 0; c < cols; c++) {
        const pw = (w - sx * 2 - rail * 0.8 * (cols - 1)) / cols;
        const px = sx + pw / 2 + c * (pw + rail * 0.8);
        g.add(B(pw, ph, 0.012, mould || col, px, yy - ph / 2, t / 2 + 0.004, { t: 0.003 }));
        g.add(B(pw - 0.05, ph - 0.05, 0.01, col, px, yy - ph / 2, t / 2 + 0.012, { t: 0.002 }));
      }
      yy -= ph + rail;
    });
    return g;
  }
  // 사각 테두리(액자, 창틀). 중심 (x,y,z), 바깥 w×h, 테 폭 b, 두께 d
  function rim(g, w, h, b, d, col, x, y, z, o = {}) {
    g.add(B(w, b, d, col, x, y + h / 2 - b / 2, z, o), B(w, b, d, col, x, y - h / 2 + b / 2, z, o));
    g.add(B(b, h - 2 * b, d, col, x - w / 2 + b / 2, y, z, o), B(b, h - 2 * b, d, col, x + w / 2 - b / 2, y, z, o));
  }
  // 종이 한 장(바닥에 눕힘)
  function sheetFlat(g, w, d, texKey, tex, x, y, z, ry = 0, col = C.paper) {
    g.add(B(w, 0.0015, d, col, x, y + 0.00075, z, { ry, t: 0.001, edges: false }));
    g.add(flat(w * 0.98, d * 0.98, tmat(texKey, tex), x, y + 0.0017, z, { rz: ry }));
  }

  // ---------- 공용 빌더: 구두 ----------
  // 한 짝. 앞코가 +z. o: L 길이, W 폭, H 높이, col, patent, laced, simple(선반용 간이), trees, gravel, split
  function shoe(o = {}) {
    const L = o.L || 0.275, W = o.W || 0.092, H = o.H || 0.07, col = o.col || C.patent, g = grp();
    const sole = shape([[0, -L / 2], [W * 0.38, -L * 0.46], [W * 0.5, -L * 0.3], [W * 0.48, -L * 0.05], [W * 0.36, L * 0.18], [W * 0.4, L * 0.36], [W * 0.3, L * 0.47], [0, L / 2], [-W * 0.32, L * 0.47], [-W * 0.46, L * 0.34], [-W * 0.42, L * 0.15], [-W * 0.44, -L * 0.1], [-W * 0.4, -L * 0.36], [-W * 0.3, -L * 0.47]]);
    // 위 shape 의 +y 가 앞코. rx=-PI/2 로 눕히면 +y → −z 이므로 ry=PI 로 돌려 앞코를 +z 로.
    g.add(ext(sole, 0.012, o.soleCol || 0x2a1e16, 0, 0.006, 0, { rx: -PI / 2, ry: PI, t: 0.002 }));
    if (!o.simple) g.add(B(W * 0.62, 0.022, L * 0.2, o.soleCol || 0x2a1e16, 0, 0.011, -L * 0.38, { t: 0.002 }));
    const sh = o.simple ? 0.012 : 0.02;
    g.add(dome(W * 0.47, H * 0.92, L * 0.44, col, 0, sh, L * 0.06, { t: 0.003 }));
    g.add(dome(W * 0.45, H * 1.06, L * 0.3, col, 0, sh, -L * 0.2, { t: 0.003 }));
    g.add(dome(W * 0.3, 0.004, L * 0.15, DARK, 0, sh + H * 1.0, -L * 0.2, { ink: false, ws: 12, hs: 4 }));
    if (o.trees) g.add(S(0.014, C.walL, 0, sh + H * 1.02, -L * 0.25, { ink: false }));
    if (o.simple) return g;
    // 끈 구멍 날개(quarters가 vamp 위로 솟는 자리)와 끈
    const lt = o.laced === 'loose';
    for (let i = 0; i < 4; i++) {
      const zz = L * 0.02 - i * 0.016, yy = sh + H * 0.86 + i * 0.004;
      g.add(B(W * 0.34, 0.0025, 0.0025, o.laceCol || 0x1a1612, 0, yy, zz, { ink: false }));
    }
    g.add(B(W * 0.4, 0.004, 0.07, col, 0, sh + H * 0.84, -L * 0.005, { t: 0.002, rx: 0.18 }));
    if (lt) {
      g.add(B(0.004, 0.003, 0.08, o.laceCol || 0x1a1612, W * 0.22, sh + H * 0.5, L * 0.04, { ink: false, rx: 0.9, rz: 0.2 }));
      g.add(B(0.004, 0.003, 0.03, o.laceCol || 0x1a1612, -W * 0.12, sh + H * 0.9, L * 0.03, { ink: false, ry: 0.6 }));
    } else {
      g.add(tor(0.011, 0.0018, o.laceCol || 0x1a1612, -W * 0.08, sh + H * 0.92, L * 0.035, { rx: -PI / 2 + 0.3, ink: false, ts: 12 }));
      g.add(tor(0.011, 0.0018, o.laceCol || 0x1a1612, W * 0.08, sh + H * 0.92, L * 0.035, { rx: -PI / 2 + 0.3, ink: false, ts: 12 }));
    }
    // 광택 하이라이트(에나멜)
    if (o.patent) g.add(dome(W * 0.18, H * 0.3, L * 0.12, 0x6a6e78, W * 0.12, sh + H * 0.55, L * 0.24, { ink: false, ws: 10, hs: 4 }));
    // vamp 터짐: 날개 아래 가로 보강 바느질이 끊기고 1/8인치 미만으로 갈라짐
    if (o.split) {
      [-1, 1].forEach((s) => {
        g.add(B(0.0028, 0.006, 0.0012, 0xd8d0c0, s * W * 0.2, sh + H * 0.8, L * 0.045, { ink: false, ry: s * 0.5 }));
        g.add(B(0.0016, 0.007, 0.0012, 0x5a4a3a, s * W * 0.215, sh + H * 0.78, L * 0.047, { ink: false, ry: s * 0.5 }));
      });
      // 앞코·바깥쪽 이음선에서 당겨져 드러난 땀
      for (let i = 0; i < 6; i++) g.add(B(0.003, 0.0014, 0.0014, 0xcfc6b4, W * 0.45 - i * 0.002, 0.0135, L * 0.12 + i * 0.022, { ink: false }));
    }
    if (o.gravel) for (let i = 0; i < 7; i++) g.add(S(0.0022, C.gravelR, (i % 3 - 1) * W * 0.12, 0.002, -L * 0.2 + (i * 0.37 % 1) * 0.04, { ink: false }));
    return g;
  }
  // 한 켤레(사이 간격 gap). 오른쪽 짝은 거울상으로 뒤집지 않고 살짝 돌린다.
  function pair(o = {}, gap = 0.11) {
    const g = grp();
    const a = shoe(o); a.position.x = -gap / 2; a.rotation.y = 0.04; g.add(a);
    const b = shoe(Object.assign({}, o, { laced: o.laced2 || o.laced })); b.position.x = gap / 2; b.rotation.y = -0.04; g.add(b);
    return g;
  }

  // ---------- 공용 빌더: 미국제 소형 주머니 리볼버(.32 해머리스, 니켈 도금) ----------
  // 옆으로 눕힌 상태(손 소품). 총구가 +x. o.initials: 개머리 은판의 'J. M.'
  function revolver(o = {}) {
    const g = grp(), p = grp();
    const metal = o.metal || C.nickel;
    const frame = shape([[-0.025, 0.0], [0.03, 0.0], [0.034, 0.012], [0.03, 0.04], [-0.02, 0.042], [-0.036, 0.03], [-0.04, 0.012]]);
    p.add(ext(frame, 0.016, metal, 0, 0.021, 0, { t: 0.002 }));
    p.add(Y(0.0068, 0.0068, 0.072, metal, 0.068, 0.034, 0, { rz: PI / 2, t: 0.002, seg: 14 })); // 총열
    p.add(B(0.072, 0.004, 0.006, metal, 0.068, 0.0405, 0, { t: 0.0015 })); // 리브
    p.add(B(0.004, 0.004, 0.002, metal, 0.102, 0.044, 0, { ink: false })); // 가늠쇠
    p.add(Y(0.0025, 0.0025, 0.002, 0x0a0a0a, 0.1045, 0.034, 0, { rz: PI / 2, ink: false, seg: 10 })); // 총구
    p.add(Y(0.0165, 0.0165, 0.034, metal, 0.004, 0.026, 0, { rz: PI / 2, t: 0.002, seg: 18 })); // 실린더
    for (let i = 0; i < 5; i++) { const a = (i / 5) * PI * 2; p.add(B(0.026, 0.0035, 0.004, 0x6e7274, 0.004, 0.026 + Math.cos(a) * 0.0158, Math.sin(a) * 0.0158, { ink: false, rx: a })); }
    p.add(B(0.012, 0.006, 0.01, metal, -0.03, 0.045, 0, { t: 0.0015 })); // 중절식 걸쇠(T 래치)
    const grip = shape([[-0.024, 0.006], [-0.036, -0.004], [-0.058, -0.06], [-0.05, -0.068], [-0.032, -0.064], [-0.012, -0.012], [-0.006, 0.006]]);
    p.add(ext(grip, 0.022, o.grip || 0x2a1e18, -0.002, -0.014, 0, { t: 0.002, bevel: 0.001 })); // 경화고무 손잡이
    p.add(tor(0.012, 0.0022, metal, 0.004, 0.0, 0, { arc: PI, rz: PI, ink: false, ts: 14 })); // 방아쇠울
    p.add(B(0.003, 0.012, 0.004, metal, 0.002, 0.004, 0, { rz: 0.3, ink: false })); // 방아쇠
    p.add(B(0.006, 0.026, 0.02, metal, -0.034, -0.02, 0, { rz: 0.42, t: 0.0015 })); // 손잡이 안전장치
    if (o.initials) {
      const tex = card('jm-plate', 64, 40, '#c9c6bc', [['J. M.', 22, 21, 'bold']]);
      p.add(Y(0.008, 0.008, 0.0015, C.silver, -0.04, -0.044, 0.0118, { rx: PI / 2, ink: false, seg: 14 }));
      p.add(plane(0.012, 0.0075, tmat('jm-plate', tex), -0.04, -0.044, 0.0128, { rz: 0.42 }));
    }
    // 옆으로 눕힌다: 옆면(+z)이 위를 보도록
    p.rotation.x = -PI / 2; p.position.set(0.0, 0.0125, 0.0);
    g.add(p);
    return g;
  }

  // =====================================================================
  // 방 0. 『레코드』 사주실 (런던 Fleet Street 근처) — 프롤로그
  // =====================================================================
  R('record-writing-table', {
    name: '몰로이 경의 큰 집필용 탁자', room: '레코드 사주실', kind: 'floor', size: [1.83, 0.95, 1.07],
    desc: '원작 2장: 신문사에서 유일하게 편히 꾸민 방의 큰 집필용 탁자. 버너의 제보를 받아쓰게 하고 Bradshaw를 펼친 자리. 고증 추정: 1900년대 런던 편집장실의 마호가니 양수(兩袖) 서랍 책상(183×107cm), 붉은 가죽을 씌운 상판, 놋쇠 잉크 스탠드, 압지대, 교정쇄 더미. 상태: o.open 이면 오른쪽 맨 윗서랍이 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.83, D = 1.07, top = 0.76;
      g.add(B(W, 0.04, D, C.mah, 0, top - 0.02, 0, { t: 0.006 }));
      g.add(B(W - 0.12, 0.004, D - 0.12, C.leatherR, 0, top + 0.002, 0, { ink: false }));
      [-1, 1].forEach((s) => {
        const px = s * (W / 2 - 0.26);
        g.add(B(0.5, top - 0.1, D - 0.04, C.mahD, px, (top - 0.1) / 2 + 0.06, 0, { t: 0.005 }));
        g.add(B(0.52, 0.06, D, C.mah, px, 0.03, 0, { t: 0.004 }));
        for (let i = 0; i < 3; i++) {
          const open = o.open && s > 0 && i === 0 ? 0.3 : 0;
          drawer(g, 0.44, 0.17, px, top - 0.16 - i * 0.2, (D - 0.04) / 2 + 0.01 + open, C.mahL);
        }
      });
      drawer(g, 0.66, 0.08, 0, top - 0.08, (D - 0.04) / 2 + 0.01, C.mahL);
      // 위: 잉크 스탠드(병 둘과 펜 홈), 압지대, 교정쇄, 쪽지
      const ist = grp(B(0.3, 0.025, 0.18, C.brass, 0, 0.0125, 0, { t: 0.003 }));
      [-1, 1].forEach((s) => { ist.add(Y(0.03, 0.033, 0.05, GLASS2, s * 0.08, 0.05, 0.02, { ink: false })); ist.add(Y(0.026, 0.026, 0.012, C.brass, s * 0.08, 0.081, 0.02, { t: 0.002 })); });
      ist.add(B(0.22, 0.006, 0.006, C.black, 0, 0.03, -0.06, { rz: 0.05, ink: false }));
      ist.position.set(0.3, top + 0.004, -0.32); g.add(ist);
      g.add(B(0.56, 0.01, 0.4, 0x2f4a3a, -0.1, top + 0.009, 0.08, { t: 0.003 }));
      const proof = tx('proof', 128, 180, (x, w, h) => {
        x.fillStyle = '#ece5d0'; x.fillRect(0, 0, w, h);
        textLines(x, ['THE RECORD'], w / 2, 14, 0, 'bold 13px serif', '#1e1c1a');
        x.fillStyle = 'rgba(30,28,26,.6)'; for (let c = 0; c < 3; c++) for (let i = 0; i < 18; i++) x.fillRect(6 + c * 41, 30 + i * 8, 36 - (i % 4) * 3, 3);
      });
      sheetFlat(g, 0.3, 0.42, 'proof', proof, -0.6, top + 0.002, -0.2, 0.12);
      sheetFlat(g, 0.3, 0.42, 'proof', proof, -0.56, top + 0.004, -0.17, -0.05);
      const pad = card('figgis-pad', 96, 128, '#efe9d8', [['Manderson', 14, 18, 'italic', 'left', 8, '#2a3a5a'], ['White Gables', 13, 38, 'italic', 'left', 8, '#2a3a5a'], ['Marlstone', 13, 56, 'italic', 'left', 8, '#2a3a5a'], ['shed — gardener', 12, 76, 'italic', 'left', 8, '#2a3a5a'], ['left eye', 12, 94, 'italic', 'left', 8, '#2a3a5a']]);
      sheetFlat(g, 0.15, 0.2, 'figgis-pad', pad, 0.15, top + 0.012, 0.12, -0.2);
      g.add(B(0.14, 0.006, 0.006, 0x4a5a2a, 0.26, top + 0.016, 0.16, { ry: 0.6, ink: false }));
      return g;
    },
  });

  R('candlestick-telephone', {
    name: '캔들스틱 탁상 전화기', room: '서재', kind: 'hand', size: [0.2, 0.32, 0.14],
    desc: '원작 4·15장: 서재 롤톱 책상 위의 "이동식 전화 스탠드". 일요일 밤 11시 15분 "맨더슨"(사실은 마로)이 모자를 쓴 채 문에 등을 돌리고 수화기를 귀에 댄 채 사우샘프턴 호텔에 장거리 통화(trunk call)를 기다렸다 — "You\'re sure he isn\'t in the hotel?". 2장 『레코드』 사주실 책상에도 같은 형식을 둔다. 고증 추정: 1900년대 영국 전화회사가 쓰던 검은 칠 놋쇠 캔들스틱 송화기(높이 30cm)와 고리에 건 원통 수화기, 천을 감은 코드. 상태: o.lifted 이면 수화기가 고리에서 들려 있다(통화 중).',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.058, 0], [0.058, 0.012], [0.05, 0.02], [0.02, 0.034], [0.012, 0.04]], C.black, 0, 0, 0, { seg: 22 }));
      g.add(Y(0.011, 0.012, 0.21, C.black, 0, 0.145, 0, { seg: 12 }));
      g.add(Y(0.016, 0.016, 0.02, C.brass, 0, 0.255, 0, { seg: 12, t: 0.002 }));
      // 송화구(나팔)
      g.add(lathe([[0.012, 0], [0.018, 0.012], [0.03, 0.03], [0.032, 0.036]], C.black, 0, 0.27, 0.012, { rx: 0.35, seg: 16 }));
      g.add(Y(0.022, 0.022, 0.004, 0x2a2a2a, 0, 0.3, 0.025, { rx: 0.35 + PI / 2, ink: false }));
      // 수화기 고리
      g.add(B(0.06, 0.006, 0.008, C.brass, 0.035, 0.235, 0, { t: 0.002 }));
      g.add(B(0.006, 0.02, 0.008, C.brass, 0.062, 0.245, 0, { t: 0.002 }));
      const rec = grp(Y(0.011, 0.013, 0.11, C.black, 0, 0, 0, { seg: 12 }), Y(0.026, 0.016, 0.03, C.black, 0, 0.07, 0, { seg: 16 }), Y(0.022, 0.022, 0.004, 0x2a2a2a, 0, 0.086, 0, { ink: false }));
      if (o.lifted) { rec.position.set(0.0, 0.45, 0.08); rec.rotation.set(1.3, 0, 0.4); }
      else { rec.position.set(0.075, 0.2, 0); rec.rotation.z = PI; }
      g.add(rec);
      // 코드(천 감은 줄): 받침에서 뒤로
      g.add(Y(0.003, 0.003, 0.08, 0x5a4a3a, 0, 0.006, -0.09, { rx: PI / 2, ink: false, seg: 6 }));
      return g;
    },
  });

  R('bradshaw-rack', {
    name: 'Bradshaw 철도시간표와 걸이', room: '레코드 사주실', kind: 'wall', size: [0.34, 0.6, 0.06],
    desc: '원작 2장: 몰로이가 철도시간표(Bradshaw)로 화이트 게이블스 가는 기차를 찾는다. 좋은 기차는 30분 전에 떠났고 다음은 패딩턴 자정발 완행 — 미스 모건이 외우고 있다. 고증 추정: 참나무 걸이판의 놋쇠 고리에 끈으로 매단 두툼한 월간 Bradshaw(누런 표지). 상태: o.open 이면 펼쳐져 시간표 면이 보인다.',
    build: (o = {}) => {
      const g = grp(B(0.3, 0.5, 0.018, C.oakL, 0, 1.45, 0.009, { t: 0.004 }));
      g.add(B(0.34, 0.03, 0.025, C.oak, 0, 1.71, 0.0125, { t: 0.003 }));
      g.add(tor(0.012, 0.003, C.brass, 0, 1.63, 0.024, { ink: false, ts: 14 }));
      const cov = card('bradshaw', 128, 180, '#d6bf72', [["BRADSHAW'S", 16, 30, 'bold'], ['GENERAL', 11, 52], ['RAILWAY', 14, 70, 'bold'], ['AND STEAM NAVIGATION', 8, 88], ['GUIDE', 16, 108, 'bold'], ['JUNE', 12, 140], ['SIXPENCE', 9, 162]], (x, w, h) => { x.strokeStyle = '#4a3a1a'; x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10); });
      if (o.open) {
        const pg = tx('bradshaw-page', 160, 120, (x, w, h) => {
          x.fillStyle = '#ece4cc'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2622';
          textLines(x, ['PADDINGTON  dep. 12 0 mn'], 6, 10, 0, 'bold 9px monospace', '#2a2622', 'left');
          for (let i = 0; i < 12; i++) textLines(x, ['....  ' + (1 + i) + ' ' + (10 + i * 4) + '  ' + (2 + i) + ' ' + (5 + i * 3)], 6, 24 + i * 8, 0, '7px monospace', '#2a2622', 'left');
        });
        g.add(B(0.3, 0.2, 0.02, C.paperY, 0, 1.3, 0.03, { t: 0.002 }));
        g.add(plane(0.29, 0.19, tmat('bradshaw-page', pg), 0, 1.3, 0.041));
      } else {
        g.add(B(0.15, 0.21, 0.03, 0xd6bf72, 0.0, 1.4, 0.033, { rz: 0.05, t: 0.003 }));
        g.add(plane(0.148, 0.208, tmat('bradshaw', cov), 0.0, 1.4, 0.0485, { rz: 0.05 }));
      }
      g.add(B(0.003, 0.12, 0.003, 0x6a5a3a, 0.0, 1.565, 0.03, { ink: false }));
      return g;
    },
  });

  R('office-wall-clock', {
    name: '사무실 벽시계(다이얼 시계)', room: '레코드 사주실', kind: 'wall', size: [0.42, 0.49, 0.09],
    desc: '원작 2장: 사주실 벽의 시계(오후 3시 몇 분 지나 버너의 전화). 같은 형식을 15번 방 호텔 필기실에도 건다(컵플스가 본 "11시 조금 넘음"). 고증 추정: 12인치 흰 법랑 문자판, 마호가니 둥근 테, 로마 숫자, 중심 높이 2.1m. 상태: o.time = "HH:MM"(기본 "15:10").',
    build: (o = {}) => {
      const g = grp(); const cy = 2.1;
      const [hh, mm] = String(o.time || '15:10').split(':').map(Number);
      g.add(Y(0.21, 0.21, 0.07, C.mah, 0, cy, 0.035, { rx: PI / 2, seg: 32, t: 0.005 }));
      g.add(tor(0.185, 0.018, C.mahL, 0, cy, 0.072, { ts: 32, rs: 8 }));
      g.add(B(0.07, 0.1, 0.06, C.mah, 0, cy - 0.23, 0.03, { t: 0.003 }));
      const dial = tx('dial-' + hh + '-' + mm, 192, 192, (x, w) => {
        x.fillStyle = '#f2eee2'; x.beginPath(); x.arc(96, 96, 94, 0, 7); x.fill();
        x.strokeStyle = '#1e1c1a'; x.lineWidth = 2; x.beginPath(); x.arc(96, 96, 84, 0, 7); x.stroke();
        const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        x.fillStyle = '#1e1c1a'; x.font = 'bold 15px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        R.forEach((s, i) => { const a = i / 12 * PI * 2; x.fillText(s, 96 + Math.sin(a) * 70, 96 - Math.cos(a) * 70); });
        for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2; x.fillRect(96 + Math.sin(a) * 84 - 1, 96 - Math.cos(a) * 84 - 1, 2, 2); }
        const hand = (a, len, wd) => { x.save(); x.translate(96, 96); x.rotate(a); x.fillRect(-wd / 2, -len, wd, len + 8); x.restore(); };
        hand(((hh % 12) + mm / 60) / 12 * PI * 2, 46, 5); hand(mm / 60 * PI * 2, 68, 3);
        x.beginPath(); x.arc(96, 96, 5, 0, 7); x.fill();
      });
      g.add(plane(0.34, 0.34, tmat('dial-' + hh + '-' + mm, dial), 0, cy, 0.0715));
      g.add(Y(0.17, 0.17, 0.004, GLASS, 0, cy, 0.09, { rx: PI / 2, ink: false, seg: 32 }));
      return g;
    },
  });

  R('manderson-sketch', {
    name: '트렌트가 배 위에서 그린 맨더슨 드로잉', room: '레코드 사주실', kind: 'hand', size: [0.33, 0.006, 0.43],
    desc: '원작 2장: 미스 모건이 "어떤 사진보다 낫다"고 한, 트렌트가 같은 배를 탔을 때 그린 맨더슨 초상 — 피해자의 얼굴을 플레이어에게 보여 주는 소품. 고증 추정: 회색 마분지 대지에 붙인 켄트지 연필 드로잉(28×38cm). 넓은 이마, 짧게 깎은 머리, 다문 입, 단단한 턱. 원작에 서명 언급이 없어 서명은 넣지 않는다.',
    build: () => {
      const g = grp(B(0.33, 0.004, 0.43, 0x8a8478, 0, 0.002, 0, { t: 0.002 }));
      const dr = tx('sketch', 192, 256, (x, w, h) => {
        x.fillStyle = '#efe9da'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(40,38,36,.75)'; x.lineCap = 'round';
        const L = (pts, lw) => { x.lineWidth = lw; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
        L([[62, 70], [60, 120], [70, 160], [96, 182], [124, 160], [132, 120], [130, 70]], 2.2); // 얼굴 윤곽·턱
        L([[60, 72], [70, 48], [96, 40], [122, 48], [132, 72]], 2); // 짧은 머리
        L([[72, 98], [88, 96]], 2.4); L([[104, 96], [120, 98]], 2.4); // 눈썹
        L([[76, 108], [86, 108]], 1.6); L([[106, 108], [116, 108]], 1.6);
        L([[96, 104], [92, 132], [100, 134]], 1.6); L([[82, 150], [96, 152], [110, 150]], 2.4); // 다문 입
        L([[70, 182], [40, 206], [30, 250]], 2); L([[122, 182], [152, 206], [162, 250]], 2); // 어깨
        L([[86, 184], [96, 200], [106, 184]], 1.5);
        x.strokeStyle = 'rgba(40,38,36,.25)'; for (let i = 0; i < 26; i++) L([[124 + (i % 6) * 2, 80 + i * 3], [134, 76 + i * 3]], 1); // 그늘 해칭
      });
      g.add(B(0.28, 0.0015, 0.38, 0xefe9da, 0, 0.0047, 0, { ink: false }));
      g.add(flat(0.28, 0.38, tmat('sketch', dr), 0, 0.0058, 0));
      return g;
    },
  });

  R('sun-placard', {
    name: '『선』 신문팔이 소년의 벽보', room: '레코드 사주실', kind: 'hand', size: [0.5, 0.006, 0.76],
    desc: '원작 2장 끝: 석간 『Sun』의 신문팔이 소년들이 Fleet Street로 달려가며 든 벽보, 세 줄 "Murder of / Sigsbee / Manderson" — "Such was Manderson\'s epitaph." 고증 추정: 20×30인치 신문 벽보(contents bill), 굵은 검은 목활자, 모서리가 구겨지고 빗물 얼룩.',
    build: () => {
      const g = grp();
      const bill = tx('sun-bill', 200, 300, (x, w, h) => {
        x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#1a1816'; x.fillRect(10, 10, w - 20, 44);
        textLines(x, ['THE SUN'], w / 2, 33, 0, 'bold 30px serif', '#ece6d4');
        textLines(x, ['MURDER', 'OF', 'SIGSBEE', 'MANDERSON'], w / 2, 92, 52, 'bold 38px serif', '#141210');
        x.fillStyle = 'rgba(120,110,90,.18)'; x.beginPath(); x.ellipse(150, 250, 30, 18, 0.4, 0, 7); x.fill();
      });
      g.add(B(0.5, 0.002, 0.76, 0xece6d4, 0, 0.001, 0, { t: 0.002 }));
      g.add(flat(0.49, 0.75, tmat('sun-bill', bill), 0, 0.0025, 0));
      g.add(B(0.12, 0.004, 0.1, 0xd8d0bc, 0.2, 0.004, 0.34, { ry: 0.5, rz: 0.08, t: 0.001 })); // 접힌 귀퉁이
      return g;
    },
  });

  // =====================================================================
  // 방 1. 말스톤 호텔 베란다 — 1막 기
  // =====================================================================
  function caneChair() {
    const g = grp();
    g.add(Y(0.27, 0.25, 0.05, C.wicker, 0, 0.42, 0.02, { seg: 18, t: 0.004 }));
    g.add(Y(0.24, 0.24, 0.008, 0xd8c08a, 0, 0.449, 0.02, { seg: 18, ink: false }));
    [[-0.19, -0.16], [0.19, -0.16], [-0.2, 0.2], [0.2, 0.2]].forEach(([a, b]) => g.add(Y(0.016, 0.016, 0.42, C.wicker, a, 0.21, b, { seg: 8, t: 0.003 })));
    g.add(tor(0.27, 0.022, C.wicker, 0, 0.72, -0.02, { arc: PI, rx: PI / 2 + 0.2, rz: PI, ts: 20 }));
    g.add(ext(shape([[-0.25, 0], [0.25, 0], [0.24, 0.3], [-0.24, 0.3]]), 0.02, 0xd2b47a, 0, 0.62, -0.2, { rx: 0.18 }));
    g.add(tor(0.2, 0.012, C.wicker, 0, 0.12, 0.02, { rx: PI / 2, ts: 20 }));
    return g;
  }
  R('veranda-breakfast-set', {
    name: '베란다 아침 식탁(컵플스의 아침)', room: '호텔 베란다', kind: 'floor', size: [1.85, 0.99, 0.9],
    desc: '원작 3장: 아침 8시 호텔 베란다. 식사량까지 계산하는 컵플스가 토스트 한 장과 달걀 하나를 더 허락한 아침. 여기서 컵플스는 일요일 맨더슨과의 공개 말다툼과 "그날 늦게 골프장에서 한 번 봤다"는 흐린 진술을 한다(3막 복선). 고증 추정: 흰 리넨을 씌운 90cm 사각 식탁, 은도금 토스트 랙, 달걀 컵, 갈색 찻주전자, 흰 자기 잔 둘, 양쪽에 등나무 의자. 상태: o.eaten 이면 토스트 랙이 비고 달걀 껍데기가 깨져 있다.',
    build: (o = {}) => {
      const g = grp(); const top = 0.74;
      g.add(B(0.9, 0.03, 0.9, C.walL, 0, top - 0.015, 0, { t: 0.004 }));
      legs(g, 0.82, 0.82, top - 0.03, 0.045, C.wal);
      g.add(B(0.96, 0.005, 0.96, C.linen, 0, top + 0.003, 0, { t: 0.002 }));
      [[0, 0.48], [0, -0.48], [0.48, 0], [-0.48, 0]].forEach(([a, b]) => g.add(B(b ? 0.96 : 0.006, 0.16, b ? 0.006 : 0.96, C.linen, a, top - 0.08, b, { t: 0.002 })));
      // 토스트 랙
      const rack = grp(B(0.16, 0.008, 0.07, C.silver, 0, 0.004, 0, { t: 0.002 }));
      for (let i = 0; i < 5; i++) rack.add(tor(0.03, 0.002, C.silver, -0.064 + i * 0.032, 0.035, 0, { arc: PI, ry: PI / 2, ink: false, ts: 10 }));
      const nT = o.eaten ? 0 : 2;
      for (let i = 0; i < nT; i++) rack.add(B(0.006, 0.09, 0.09, 0xc89a5a, -0.048 + i * 0.064, 0.05, 0, { t: 0.002 }));
      rack.position.set(-0.12, top + 0.006, -0.18); g.add(rack);
      // 달걀 컵
      g.add(lathe([[0.02, 0], [0.024, 0.004], [0.008, 0.02], [0.02, 0.035], [0.024, 0.055]], C.porc, 0.18, top + 0.006, 0.18, { seg: 14 }));
      if (o.eaten) g.add(Y(0.022, 0.018, 0.02, 0xe8dcc0, 0.18, top + 0.07, 0.18, { ink: false, seg: 10 }));
      else g.add(S(0.022, 0xe8dcc0, 0.18, top + 0.075, 0.18, { s: [1, 1.3, 1] }));
      // 찻주전자와 잔
      g.add(lathe([[0.04, 0], [0.07, 0.02], [0.075, 0.07], [0.05, 0.11], [0.02, 0.12]], 0x5a3a26, 0.2, top + 0.006, -0.2, { seg: 18 }));
      g.add(Y(0.008, 0.012, 0.07, 0x5a3a26, 0.27, top + 0.08, -0.2, { rz: -0.9, seg: 8 }));
      g.add(tor(0.03, 0.006, 0x5a3a26, 0.13, top + 0.07, -0.2, { ts: 12 }));
      [[-0.2, 0.18], [0.0, 0.22]].forEach(([a, b]) => { g.add(Y(0.065, 0.065, 0.006, C.porc, a, top + 0.009, b, { seg: 18 })); g.add(lathe([[0.025, 0], [0.04, 0.045], [0.042, 0.05]], C.porc, a, top + 0.012, b, { seg: 14 })); });
      [-1, 1].forEach((s) => { const ch = caneChair(); ch.position.set(s * 0.72, 0, 0); ch.rotation.y = -s * PI / 2; g.add(ch); });
      return g;
    },
  });

  R('hotel-veranda-bay', {
    name: '호텔 베란다 한 칸(기둥·난간·차양)', room: '호텔 베란다', kind: 'floor', size: [3.66, 3.1, 3.0],
    desc: '원작 3장: 바위 해안과 구멍 뚫린 큰 바위(pierced rock)가 보이는 호텔 베란다. 베란다에서 정문이 다 보여서 맨더슨과 컵플스의 말다툼을 손님 여섯이 들었다. 고증 추정: 1900년대 영국 해안 호텔의 목조 베란다 한 칸(3.6×3.0m) — 흰 칠 기둥과 투각 까치발, 낮은 난간, 줄무늬 캔버스 차양을 단 함석 지붕, 칠한 마루. 여러 칸을 이어 붙인다.',
    build: () => {
      const g = grp(); const W = 3.6, D = 3.0, H = 2.9;
      g.add(B(W, 0.12, D, C.paintD, 0, 0.06, 0, { t: 0.005 }));
      for (let i = 0; i < 12; i++) g.add(B(W, 0.004, 0.012, 0x9a9282, 0, 0.122, -D / 2 + 0.25 * i + 0.12, { ink: false }));
      [-1, 1].forEach((s) => {
        g.add(B(0.12, H, 0.12, C.paint, s * (W / 2 - 0.06), H / 2 + 0.12, D / 2 - 0.1, { t: 0.005 }));
        g.add(B(0.18, 0.1, 0.18, C.paintD, s * (W / 2 - 0.06), 0.17, D / 2 - 0.1, { t: 0.004 }));
        // 까치발(투각 대신 판 + 구멍 표시)
        g.add(ext(shape([[0, 0], [0.5, 0], [0, -0.5]]), 0.03, C.paint, s * (W / 2 - 0.36), H - 0.12, D / 2 - 0.1, { ry: s > 0 ? PI : 0 }));
      });
      g.add(B(W, 0.16, 0.14, C.paint, 0, H + 0.04, D / 2 - 0.1, { t: 0.005 }));
      // 지붕(뒤로 기운 함석) + 캔버스 차양 술
      g.add(B(W + 0.1, 0.04, D + 0.1, 0x7a8a8a, 0, H + 0.14, 0, { rx: -0.08, t: 0.005 }));
      const stripe = tx('awning', 128, 32, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#e8e0cc' : '#5a7a6a'; x.fillRect(i * 8, 0, 8, h); } });
      for (let i = 0; i < 9; i++) g.add(ext(shape([[-0.2, 0], [0.2, 0], [0, -0.16]]), 0.004, 0xe8e0cc, -W / 2 + 0.2 + i * 0.4, H - 0.06, D / 2 - 0.02, { ink: false }));
      g.add(plane(W, 0.14, tmat('awning', stripe), 0, H - 0.01, D / 2 - 0.016));
      // 난간: 기둥 사이 아래 가로대 + 난간살(가운데는 출입 틈)
      [-1, 1].forEach((s) => {
        const x0 = s * W / 4 + s * 0.3;
        g.add(B(1.1, 0.06, 0.08, C.paint, x0, 0.98, D / 2 - 0.1, { t: 0.003 }));
        g.add(B(1.1, 0.05, 0.06, C.paint, x0, 0.2, D / 2 - 0.1, { t: 0.003 }));
        for (let i = 0; i < 10; i++) g.add(B(0.03, 0.74, 0.03, C.paint, x0 - 0.5 + i * 0.111, 0.58, D / 2 - 0.1, { t: 0.002 }));
      });
      return g;
    },
  });

  // =====================================================================
  // 방 2. 스톡 의사의 진료소 — 1막 기 (시신 없이 소지품만)
  // =====================================================================
  R('surgery-couch', {
    name: '진료소 진찰대(빈자리, 접은 시트)', room: '스톡 의사의 진료소', kind: 'floor', size: [1.86, 0.92, 0.66],
    desc: '원작 3장: 트렌트가 부검 전 시신을 본 마을 진료소. 시신은 만들지 않는다(설계서 0절) — 진찰대는 비어 있고, 개어 둔 흰 시트와 머리 받침만 있다. 복장 이상은 옆 쟁반의 소지품 소품(칼라·코트 소매·구두·조끼와 시계)으로 조사한다. 고증 추정: 1900년대 시골 개업의의 마호가니 틀 진찰대, 단추를 박은 검붉은 가죽, 머리 쪽을 세운 경사판, 돌림 다리 6개. 상태: o.sheet = false 이면 시트를 치운다.',
    build: (o = {}) => {
      const g = grp(); const L = 1.86, W = 0.66, h = 0.66;
      g.add(B(L, 0.08, W, C.mah, 0, h - 0.04, 0, { t: 0.005 }));
      g.add(B(L - 0.04, 0.07, W - 0.04, C.leatherR, 0, h + 0.035, 0, { t: 0.004 }));
      for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) g.add(S(0.007, 0x4a1e16, -L / 2 + 0.25 + i * 0.2, h + 0.071, -0.14 + j * 0.28, { ink: false }));
      const head = grp(B(0.5, 0.06, W - 0.04, C.leatherR, 0.25, 0.03, 0, { t: 0.004 }));
      head.position.set(L / 2 - 0.52, h + 0.07, 0); head.rotation.z = 0.32; g.add(head);
      [-1, 0, 1].forEach((i) => [-1, 1].forEach((s) => g.add(lathe([[0.022, 0], [0.03, 0.05], [0.018, 0.2], [0.032, 0.4], [0.02, 0.55], [0.03, h - 0.08]], C.mah, i * (L / 2 - 0.06), 0, s * (W / 2 - 0.05), { seg: 10 }))));
      g.add(B(L - 0.1, 0.03, 0.03, C.mahD, 0, 0.14, W / 2 - 0.05, { t: 0.002 }));
      if (o.sheet !== false) {
        g.add(B(0.46, 0.06, 0.4, C.linen, -0.45, h + 0.1, 0, { t: 0.003 }));
        g.add(B(0.44, 0.004, 0.38, 0xdcd6c8, -0.45, h + 0.132, 0, { ink: false }));
      }
      g.add(Y(0.12, 0.12, 0.06, C.linen, 0.6, h + 0.2, 0, { rz: PI / 2, rx: 0, seg: 14, t: 0.003 })); // 둥근 머리 받침
      return g;
    },
  });

  R('instrument-cabinet', {
    name: '진료 기구 유리장', room: '스톡 의사의 진료소', kind: 'floor', size: [0.92, 1.85, 0.42],
    desc: '고증 추정: 원작에는 진료소 내부 묘사가 없다(정독 노트 11-17). 1900년대 영국 시골 개업의 진료실의 마호가니 유리장 — 위는 유리문 두 짝 속 약병과 기구 선반, 아래는 서랍 둘과 문. 스톡 의사가 "구식 교과서"로 사망 시각을 판정한 사람이라는 점에서, 맨 위 칸에 낡은 의학서 몇 권. 상태: o.open 이면 유리문이 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, D = 0.4;
      g.add(B(W, 0.8, D, C.mah, 0, 0.42, 0, { t: 0.005 }));
      g.add(B(W + 0.02, 0.04, D + 0.02, C.mahL, 0, 0.84, 0, { t: 0.004 }));
      drawer(g, 0.4, 0.14, -0.21, 0.72, D / 2 + 0.01, C.mahL); drawer(g, 0.4, 0.14, 0.21, 0.72, D / 2 + 0.01, C.mahL);
      g.add(B(0.82, 0.5, 0.02, C.mahL, 0, 0.36, D / 2 + 0.01, { t: 0.003 }));
      g.add(knob(0.36, 0.36, D / 2 + 0.03));
      g.add(B(W - 0.04, 0.98, D - 0.08, C.mahD, 0, 1.35, -0.02, { t: 0.004 }));
      g.add(B(W, 0.05, D - 0.04, C.mahL, 0, 1.86 - 0.025, -0.02, { t: 0.004 }));
      [1.05, 1.35, 1.62].forEach((y) => g.add(B(W - 0.08, 0.015, D - 0.14, C.mah, 0, y, -0.03, { ink: false })));
      const r = rnd(11);
      [1.06, 1.36].forEach((y) => { for (let i = 0; i < 7; i++) { const c = [C.bottleB, C.amberG, C.bottleG, 0xe8e4da][Math.floor(r() * 4)]; g.add(Y(0.022, 0.024, 0.09 + r() * 0.05, c, -0.34 + i * 0.11, y + 0.06, -0.05, { seg: 10 })); } });
      for (let i = 0; i < 6; i++) g.add(B(0.05, 0.2, 0.16, [0x5a2a22, 0x2f3a2c, 0x4a3a2a][i % 3], -0.3 + i * 0.07, 1.73, -0.05, { t: 0.002 }));
      [-1, 1].forEach((s) => {
        const d = grp(); rim(d, 0.42, 0.94, 0.04, 0.02, C.mahL, 0.21 * -s, 0.47, 0, { t: 0.002 });
        d.add(M(new THREE.PlaneGeometry(0.34, 0.86), GLASS, 0.21 * -s, 0.47, 0, { ink: false }));
        d.position.set(s * (W / 2 - 0.02), 0.86, D / 2 - 0.03); d.rotation.y = o.open ? s * 1.4 : 0; g.add(d);
      });
      return g;
    },
  });

  R('evening-collar-blue-tie', {
    name: '야회용 칼라와 파란 넥타이', room: '스톡 의사의 진료소', kind: 'hand', size: [0.36, 0.06, 0.22],
    desc: '원작 4장(마틴 증언): 시신의 칼라는 맨더슨이 "저녁 정장에만 쓰던 모양"이었다 — 앞판이 큰 야회 셔츠도 전날 밤 그대로. 그런데 넥타이는 낮의 파란 넥타이. 마로가 셔츠까지 바꾸지 않고 겉옷만 낮 정장으로 갈아입힌 흔적(11·15장). 고증 추정: 빳빳하게 풀 먹인 높이 6.5cm 윙 칼라(앞 날개가 꺾인 야회용), 칼라 단추, 파란 견직 매듭 넥타이(접은 상태 길이 35cm).',
    build: () => {
      const g = grp();
      const col = grp();
      col.add(tor(0.062, 0.032, C.shirt, 0, 0, 0, { arc: PI * 1.78, rs: 2, ts: 24, rx: PI / 2, rz: PI * 0.61, t: 0.003, s: [1, 1, 0.12] }));
      [-1, 1].forEach((s) => col.add(ext(shape([[0, 0], [0.022, -0.006], [0.018, 0.016]]), 0.002, C.shirt, s * 0.018, 0.012, 0.062, { ry: s * 0.4, t: 0.002 })));
      col.add(S(0.005, C.gold, 0, -0.022, -0.06, { ink: false }));
      col.position.set(-0.09, 0.032, 0); g.add(col);
      const tie = grp();
      tie.add(ext(shape([[-0.03, 0], [0.03, 0], [0.026, 0.2], [0.0, 0.215], [-0.026, 0.2]]), 0.004, C.tieBlue, 0, 0, 0, { rx: -PI / 2, t: 0.002 }));
      tie.add(ext(shape([[-0.02, 0], [0.02, 0], [0.017, 0.14], [0.0, 0.15], [-0.017, 0.14]]), 0.004, 0x27406a, 0.03, 0.005, -0.01, { rx: -PI / 2, ry: 0.15, t: 0.002 }));
      tie.add(B(0.03, 0.012, 0.03, 0x24385e, 0.0, 0.009, -0.11, { t: 0.002 }));
      tie.position.set(0.1, 0.0, 0.0); tie.rotation.y = 0.25; g.add(tie);
      return g;
    },
  });

  R('brown-jacket-cuff', {
    name: '갈색 낮 정장 상의와 밀려 올라간 커프스', room: '스톡 의사의 진료소', kind: 'hand', size: [0.56, 0.1, 0.62],
    desc: '원작 3장: 늘 손등까지 내려오던 빳빳한 셔츠 커프스가 코트 소매 안으로 끌려 올라가 손목이 드러났다 — 그래서 손목의 긁힘과 멍이 보였다. 15장: 마로 "I wish I had thought of pulling down the cuffs". 고증 추정: 낮 정장 여섯 벌 중 하나인 갈색 소모사 라운지 재킷을 개어 둔 상태, 한쪽 소매 끝에 소매 속으로 밀려 들어간 흰 커프스 가장자리와 금 커프스 단추가 비친다. 상태: o.cuffDown 이면 커프스를 소매 밖으로 당겨 내린 모습(게임 조사 동작 "커프스를 당겨 보기").',
    build: (o = {}) => {
      const g = grp();
      const body = ext(shape([[-0.22, -0.3], [0.22, -0.3], [0.24, 0.2], [0.12, 0.3], [-0.12, 0.3], [-0.24, 0.2]]), 0.05, C.suitB, 0, 0.025, 0, { rx: -PI / 2, t: 0.004, bevel: 0.006 });
      g.add(body);
      g.add(ext(shape([[-0.06, 0.3], [0.0, 0.08], [0.06, 0.3]]), 0.006, 0x4e3a28, 0, 0.056, -0.06, { rx: -PI / 2, t: 0.002 })); // 깃
      [-0.05, 0.05].forEach((x) => g.add(Y(0.009, 0.009, 0.004, 0x3a2a1e, x * 0.2, 0.058, 0.06 + x * 2, { ink: false })));
      // 소매(앞으로 접혀 나옴) — 끝이 +z
      const sl = grp(Y(0.06, 0.055, 0.42, C.suitB, 0, 0, 0, { rx: PI / 2, seg: 14, t: 0.003 }));
      if (o.cuffDown) {
        sl.add(Y(0.05, 0.05, 0.07, C.shirt, 0, 0, 0.235, { rx: PI / 2, seg: 14, t: 0.002 }));
        sl.add(S(0.007, C.gold, 0.05, 0, 0.24, { ink: false }));
      } else {
        sl.add(Y(0.046, 0.046, 0.012, C.shirt, 0, 0, 0.205, { rx: PI / 2, seg: 14, ink: false }));
        sl.add(S(0.006, C.gold, 0.045, 0.008, 0.2, { ink: false }));
        sl.add(Y(0.04, 0.04, 0.003, 0x2a2018, 0, 0, 0.212, { rx: PI / 2, ink: false, seg: 12 }));
      }
      sl.position.set(0.18, 0.06, 0.06); sl.rotation.y = -0.15; g.add(sl);
      return g;
    },
  });

  R('brown-laced-shoes', {
    name: '시신의 갈색 구두(서툴게 묶인 끈)', room: '스톡 의사의 진료소', kind: 'hand', size: [0.22, 0.09, 0.28],
    desc: '원작 3장: 구두에 특히 깔끔하던 맨더슨의 갈색 구두끈이 급하게, 양쪽이 고르지 않게 묶여 있었다. 마로가 창고 옆에서 시신에게 서둘러 신긴 것(15장). 맨더슨의 모든 구두와 같은 구두골의 좁고 앞코 둥근 모양. 고증 추정: 갈색 송아지가죽 옥스퍼드, 길이 27.5cm. 상태: o.retied 이면 두 짝 모두 단정한 나비매듭(맨더슨이 직접 맸을 모습).',
    build: (o = {}) => pair({ col: C.brownSh, soleCol: 0x3a2414, laceCol: 0x3a2a1a, laced: o.retied ? 'bow' : 'loose', laced2: 'bow' }),
  });

  R('waistcoat-gold-watch', {
    name: '조끼와 금시계(엉뚱한 주머니)', room: '스톡 의사의 진료소', kind: 'hand', size: [0.52, 0.06, 0.62],
    desc: '원작 3장: 조끼 한쪽 주머니는 금시계를 넣으려고 섀미가죽(wash-leather) 안감을 댔는데 시계는 반대쪽 주머니에 들어 있었다. 15장 마로: "putting the watch in the wrong pocket was a bad mistake". 고증 추정: 갈색 정장과 한 벌인 홑여밈 조끼(단추 여섯), 왼쪽 아래 주머니 입구에 누런 섀미가죽 안감이 비친다. 금 헌터 회중시계(지름 5cm)가 오른쪽 주머니에서 반쯤 나와 있고 금 앨버트 체인이 단추 구멍을 가로지른다. 상태: o.correct 이면 시계가 안감 댄 주머니에 들어 있다(맨더슨의 습관대로).',
    build: (o = {}) => {
      const g = grp();
      g.add(ext(shape([[-0.24, -0.3], [-0.02, -0.34], [0.02, -0.34], [0.24, -0.3], [0.22, 0.12], [0.1, 0.3], [0.04, 0.3], [0.0, 0.05], [-0.04, 0.3], [-0.1, 0.3], [-0.22, 0.12]]), 0.03, C.suitB, 0, 0.015, 0, { rx: -PI / 2, t: 0.004, bevel: 0.004 }));
      for (let i = 0; i < 6; i++) g.add(Y(0.007, 0.007, 0.004, 0x3a2a1e, 0.012, 0.036, -0.0 - i * 0.05 + 0.12, { ink: false }));
      // 아래 주머니 두 개(입구 선). 왼쪽(+x가 착용자 왼쪽)은 섀미 안감
      [-1, 1].forEach((s) => g.add(B(0.1, 0.004, 0.012, 0x3e2e20, s * 0.13, 0.036, 0.14, { ink: false })));
      g.add(B(0.094, 0.003, 0.008, C.chamois, 0.13, 0.038, 0.136, { ink: false }));
      const wx = o.correct ? 0.13 : -0.13;
      const watch = grp(Y(0.025, 0.025, 0.012, C.gold, 0, 0, 0, { seg: 22, t: 0.002 }), Y(0.006, 0.006, 0.008, C.gold, 0, 0, -0.028, { rx: PI / 2, seg: 10 }), tor(0.007, 0.0015, C.gold, 0, 0, -0.037, { rx: PI / 2, ink: false, ts: 10 }));
      watch.add(Y(0.022, 0.022, 0.0015, C.goldD, 0, 0.0065, 0, { ink: false, seg: 20 }));
      watch.position.set(wx, 0.044, 0.135); g.add(watch);
      // 앨버트 체인: 시계 고리 → 가운데 단추 구멍 → 반대 주머니(T바)
      const n = 10; const x0 = wx, x1 = 0.012, x2 = -wx * 0.9;
      for (let i = 0; i <= n; i++) { const t = i / n; const xx = t < 0.5 ? x0 + (x1 - x0) * t * 2 : x1 + (x2 - x1) * (t - 0.5) * 2; const zz = 0.1 - Math.sin(t * PI) * 0.05; g.add(tor(0.004, 0.0012, C.gold, xx, 0.039, zz, { rx: PI / 2, ink: false, ts: 8, rs: 4 })); }
      g.add(B(0.022, 0.004, 0.004, C.gold, x2, 0.04, 0.12, { ink: false }));
      return g;
    },
  });

  R('bullet-in-dish', {
    name: '적출한 탄두와 콩팥 접시', room: '스톡 의사의 진료소', kind: 'hand', size: [0.25, 0.04, 0.13],
    desc: '원작 5장: 스톡 의사가 두개골 뒤쪽 뼈에서 한 시간 전 적출한 작은 납 탄두 — 앞이 약간 뭉개졌고 의사 기구 때문에 생긴 밝은 새 긁힘, 그리고 총열 강선이 남긴 자국. 머치가 "J. M." 리볼버와 같은 제조사·구경임을 맞춰 본다. 고증 추정: .32구경 납탄(지름 7.9mm, 길이 12mm), 흰 법랑에 파란 테를 두른 콩팥 모양 접시(25cm), 솜 한 뭉치.',
    build: () => {
      const g = grp();
      const kid = shape([]); kid.moveTo(-0.12, 0); kid.quadraticCurveTo(-0.12, 0.06, -0.05, 0.06); kid.quadraticCurveTo(0, 0.035, 0.05, 0.06); kid.quadraticCurveTo(0.12, 0.06, 0.12, 0); kid.quadraticCurveTo(0.12, -0.06, 0, -0.06); kid.quadraticCurveTo(-0.12, -0.06, -0.12, 0);
      g.add(ext(kid, 0.035, C.enamel, 0, 0.0175, 0, { rx: -PI / 2, t: 0.003, bevel: 0.002 }));
      g.add(ext(kid, 0.003, C.enamelB, 0, 0.037, 0, { rx: -PI / 2, ink: false, s: [1.02, 1.02, 1] }));
      g.add(ext(kid, 0.002, 0xdedad0, 0, 0.0365, 0, { rx: -PI / 2, ink: false, s: [0.9, 0.86, 1] }));
      g.add(S(0.022, 0xf4f2ec, -0.06, 0.02, 0.0, { s: [1.3, 0.6, 1], ink: false }));
      const bul = grp(Y(0.00395, 0.00395, 0.007, C.lead, 0, 0, 0, { rz: PI / 2, seg: 12, t: 0.0008 }), S(0.0042, C.lead, 0.0045, 0, 0, { s: [0.7, 0.95, 1.05], ink: false }));
      for (let i = 0; i < 5; i++) bul.add(B(0.0072, 0.0004, 0.0006, 0x4a4a46, 0, Math.cos(i * 1.25) * 0.0039, Math.sin(i * 1.25) * 0.0039, { rx: i * 1.25, ink: false }));
      bul.add(B(0.003, 0.0005, 0.0005, 0xd8d8d0, -0.001, 0.0039, 0.001, { ink: false, ry: 0.5 }));
      bul.position.set(0.04, 0.008, 0.01); g.add(bul);
      return g;
    },
  });

  // =====================================================================
  // 방 3. 정원·작은 흰 문·연장 헛간 — 1막 기
  // =====================================================================
  R('tool-shed', {
    name: '정원사의 연장 헛간', room: '정원과 연장 헛간', kind: 'floor', size: [2.5, 2.6, 2.08],
    desc: '원작 4장: 산울타리 가까이 나무들 사이에 서서 집 정면의 한 모서리를 마주보는 "작고 깔끔한 목조" 연장 헛간. 시신은 집에서 먼 쪽 나무 벽(이 소품의 뒷면 −z)에 기대 쓰러져 있었다 — 시신은 만들지 않고 그 자리는 `trampled-grass`로 보여 준다. 고증 추정: 2.4×1.8m 겹친 판자벽(짙은 녹색 칠), 타르 펠트 박공지붕, 앞면 판자문(빗장), 옆 작은 4칸 창, 안에 삽·쇠스랑·갈퀴·물뿌리개·바퀴 하나 손수레. 상태: o.open 이면 문이 열려 연장이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 2.4, D = 1.8, eave = 2.0, ridge = 2.55;
      g.add(B(W + 0.1, 0.12, D + 0.1, 0x6a6258, 0, 0.06, 0, { t: 0.004 }));
      const clap = tx('clap', 64, 128, (x, w, h) => { x.fillStyle = '#4e5e44'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(0, i * 16 + 13, w, 3); x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(0, i * 16, w, 2); } });
      const cm = tmat('clap', clap);
      // 네 벽(앞면에 문 구멍)
      g.add(B(W, eave - 0.12, 0.05, C.shedG, 0, 0.12 + (eave - 0.12) / 2, -D / 2 + 0.025, { t: 0.005 }));
      g.add(plane(W - 0.02, eave - 0.14, cm, 0, 0.12 + (eave - 0.12) / 2, -D / 2 - 0.001, { ry: PI }));
      [-1, 1].forEach((s) => {
        g.add(B(0.05, eave - 0.12, D, C.shedG, s * (W / 2 - 0.025), 0.12 + (eave - 0.12) / 2, 0, { t: 0.005 }));
        g.add(ext(shape([[-D / 2, 0], [D / 2, 0], [0, ridge - eave]]), 0.05, C.shedG, s * (W / 2 - 0.025), eave + (ridge - eave) / 2, 0, { ry: PI / 2 }));
      });
      g.add(B(W - 0.9, eave - 0.12, 0.05, C.shedG, -0.45, 0.12 + (eave - 0.12) / 2, D / 2 - 0.025, { t: 0.005 }));
      g.add(B(0.1, eave - 0.12, 0.05, C.shedG, W / 2 - 0.05, 0.12 + (eave - 0.12) / 2, D / 2 - 0.025, { t: 0.005 }));
      g.add(plane(W - 0.9, eave - 0.14, cm, -0.45, 0.12 + (eave - 0.12) / 2, D / 2 + 0.001));
      // 옆창(오른쪽 +x 벽)
      const wf = grp(); rim(wf, 0.6, 0.5, 0.05, 0.05, C.paint, 0, 0, 0, { t: 0.002 });
      wf.add(B(0.02, 0.4, 0.03, C.paint, 0, 0, 0), B(0.5, 0.02, 0.03, C.paint, 0, 0, 0));
      wf.add(M(new THREE.PlaneGeometry(0.5, 0.4), GLASS, 0, 0, 0.005, { ink: false }));
      wf.position.set(W / 2 + 0.005, 1.35, 0.1); wf.rotation.y = PI / 2; g.add(wf);
      // 지붕(타르 펠트)
      const sl = Math.atan2(ridge - eave, D / 2), rl = Math.hypot(ridge - eave, D / 2) + 0.14;
      [-1, 1].forEach((s) => g.add(B(W + 0.24, 0.04, rl, C.felt, 0, eave + (ridge - eave) / 2 + 0.03, s * (D / 4 + 0.03), { rx: s * sl, t: 0.004 })));
      g.add(B(W + 0.26, 0.05, 0.06, 0x1e1e1c, 0, ridge + 0.04, 0, { t: 0.003 }));
      // 문(경첩은 오른쪽 기둥, 열면 바깥으로)
      const dw = 0.78, dh = 1.82, dr = grp(B(dw, dh, 0.04, C.shedG, -dw / 2, dh / 2, 0, { t: 0.004 }));
      [0.25, 0.9, 1.55].forEach((y) => dr.add(B(dw - 0.06, 0.1, 0.02, 0x46553c, -dw / 2, y, 0.03, { t: 0.002 })));
      dr.add(B(0.04, 0.7, 0.02, 0x46553c, -dw / 2, 0.58, 0.03, { rz: 0.9, t: 0.002 }), B(0.04, 0.7, 0.02, 0x46553c, -dw / 2, 1.23, 0.03, { rz: 0.9, t: 0.002 }));
      dr.add(B(0.14, 0.03, 0.03, C.iron, -dw + 0.1, 1.0, 0.04, { t: 0.002 }));
      [0.3, 1.5].forEach((y) => dr.add(B(0.32, 0.025, 0.012, C.iron, -0.16, y, 0.03, { ink: false })));
      dr.position.set(W / 2 - 0.1, 0.12, D / 2 - 0.02); dr.rotation.y = o.open ? -1.5 : 0; g.add(dr);
      // 안: 연장
      [[-0.9, 0x6a4a2a, 'spade'], [-0.72, 0x6a4a2a, 'fork'], [-0.54, 0x7a5a34, 'rake']].forEach(([x, c, k]) => {
        g.add(Y(0.016, 0.016, 1.2, c, x, 0.12 + 0.62, -D / 2 + 0.12, { rz: 0.06, seg: 8, t: 0.002 }));
        if (k === 'spade') g.add(B(0.18, 0.26, 0.012, C.steel, x - 0.01, 0.26, -D / 2 + 0.12, { t: 0.002 }));
        else if (k === 'fork') for (let i = 0; i < 4; i++) g.add(B(0.012, 0.26, 0.012, C.steel, x - 0.06 + i * 0.04, 0.26, -D / 2 + 0.12, { ink: false }));
        else g.add(B(0.36, 0.03, 0.03, C.steel, x, 1.36, -D / 2 + 0.14, { t: 0.002 }));
      });
      g.add(lathe([[0.0, 0], [0.12, 0], [0.13, 0.22], [0.12, 0.24]], 0x6a7a6a, 0.6, 0.12, -0.35, { seg: 16 }));
      g.add(Y(0.014, 0.022, 0.32, 0x6a7a6a, 0.78, 0.3, -0.35, { rz: -1.0, seg: 8 }));
      const bar = grp(B(0.5, 0.25, 0.7, 0x7a5a3a, 0, 0.3, 0, { t: 0.003 }), Y(0.18, 0.18, 0.05, C.iron, 0, 0.18, 0.42, { rz: PI / 2, seg: 16 }));
      bar.add(B(0.04, 0.04, 0.6, 0x6a4a2a, -0.2, 0.36, -0.55), B(0.04, 0.04, 0.6, 0x6a4a2a, 0.2, 0.36, -0.55));
      bar.position.set(0.25, 0.12, 0.05); bar.rotation.y = 0.2; g.add(bar);
      return g;
    },
  });

  R('small-white-gate', {
    name: '경계 산울타리 모서리의 작은 흰 문', room: '정원과 연장 헛간', kind: 'floor', size: [3.0, 1.62, 0.8],
    desc: '원작 4장: 도로가 집에서 멀어지며 조림지 사이로 급히 꺾이기 직전, 경계 산울타리 모서리에 있는 정원사·업무용 작은 흰 문. 경첩이 잘 돌아 소리가 없다. 15장: 마로가 시신을 안고 달빛 도로를 건너 이 문으로 들어와, 들어서자마자 자기 구두를 벗고 맨더슨의 에나멜 구두에 발을 쑤셔 넣었다. 고증 추정: 흰 칠 판자 쪽문(0.9×1.05m, 대각 버팀대), 참나무 문기둥, 기름 친 쇠 경첩과 손잡이 걸쇠, 양쪽으로 쥐똥나무 산울타리(높이 1.6m) 한 토막씩. 상태: o.open(0~1) 만큼 안쪽(−z)으로 열린다.',
    build: (o = {}) => {
      const g = grp(); const gw = 0.9, gh = 1.05;
      const hedgeTex = tx('privet', 128, 128, (x, w, h) => { x.fillStyle = '#3e5a2c'; x.fillRect(0, 0, w, h); const r = rnd(3); for (let i = 0; i < 500; i++) { x.fillStyle = r() > 0.5 ? 'rgba(90,120,60,.6)' : 'rgba(20,35,15,.5)'; x.fillRect(r() * w, r() * h, 3, 2); } });
      [-1, 1].forEach((s) => {
        const hx = s * (gw / 2 + 0.1 + 0.5);
        g.add(B(1.0, 1.45, 0.72, C.privet, hx, 0.725, 0, { t: 0.006 }));
        g.add(plane(0.98, 1.43, tmat('privet', hedgeTex), hx, 0.725, 0.362));
        for (let i = 0; i < 4; i++) g.add(dome(0.16, 0.12, 0.3, C.privet, hx - 0.36 + i * 0.24, 1.45, 0, { t: 0.004 }));
        g.add(B(0.1, 1.25, 0.1, C.oakL, s * (gw / 2 + 0.05), 0.625, 0, { t: 0.004 }));
        g.add(lathe([[0.06, 0], [0.06, 0.03], [0.035, 0.06], [0.0, 0.08]], C.oakL, s * (gw / 2 + 0.05), 1.25, 0, { seg: 4 }));
      });
      const lf = grp();
      [0.12, 0.92].forEach((y) => lf.add(B(gw, 0.08, 0.035, C.paint, gw / 2, y, 0, { t: 0.003 })));
      for (let i = 0; i < 6; i++) lf.add(B(0.09, gh - 0.1, 0.022, C.paint, 0.07 + i * 0.152, gh / 2 + 0.02, -0.004, { t: 0.002 }));
      lf.add(B(0.07, 0.95, 0.03, C.paint, gw / 2, 0.52, 0.008, { rz: -0.74, t: 0.002 }));
      lf.add(B(0.1, 0.05, 0.03, C.iron, gw - 0.06, 0.82, 0.025, { t: 0.002 }));
      [0.2, 0.85].forEach((y) => lf.add(B(0.26, 0.022, 0.012, C.iron, 0.13, y, 0.022, { ink: false })));
      lf.position.set(-gw / 2, 0.03, 0); lf.rotation.y = (o.open || 0) * 1.3; g.add(lf);
      return g;
    },
  });

  R('rhododendron-bank', {
    name: '키 큰 진달래 벽(한 토막)', room: '정원과 연장 헛간', kind: 'floor', size: [4.2, 2.9, 1.95],
    desc: '원작 4장: 작은 흰 문에서 바깥 산울타리와 키 큰 진달래(rhododendron) 벽 사이로 집 뒤편을 향하는 오솔길이 나고, 진달래 벽의 틈으로 난 길이 헛간으로 이어진다. 다음 날 트렌트가 이 관목에서 걸어 나오는 순간이 마로에게는 "최악의 순간"이었다(15장). 고증 추정: 6월 중순 끝물 꽃이 남은 폰티쿰 진달래(짙은 윤기 잎, 연보라 꽃송이), 높이 2.8m. 상태: o.gap 이면 가운데에 사람 하나 지나갈 틈(폭 0.8m)이 난다.',
    build: (o = {}) => {
      const g = grp(); const L = 4.0; const r = rnd(o.gap ? 21 : 17);
      for (let i = 0; i < 9; i++) {
        const x = -L / 2 + 0.25 + i * (L - 0.5) / 8;
        if (o.gap && Math.abs(x) < 0.45) continue;
        const h = 2.2 + r() * 0.6;
        g.add(S(0.62 + r() * 0.18, C.rhodo, x, h - 0.5, (r() - 0.5) * 0.3, { s: [1, 0.95, 1.25] }));
        g.add(S(0.5, 0x3a5a34, x + 0.1, h - 1.3, 0.25, { s: [1, 1, 1.3] }));
        for (let k = 0; k < 3; k++) g.add(S(0.09, C.rhodoF, x - 0.3 + k * 0.3, h - 0.3 - r() * 0.8, 0.7 + r() * 0.1, { ink: false, s: [1, 0.8, 1] }));
        g.add(Y(0.04, 0.05, 1.0, 0x4a3a2a, x, 0.5, 0, { seg: 6, rz: (r() - 0.5) * 0.3 }));
      }
      return g;
    },
  });

  R('road-hedge', {
    name: '정원과 도로 사이 산울타리(한 토막)', room: '정원과 연장 헛간', kind: 'floor', size: [4.0, 1.72, 0.8],
    desc: '원작 4장: 정원과 "뜨겁고 하얀 도로" 사이의 산울타리. 헛간은 이 산울타리 가까이 나무들 사이에 있다. 고증 추정: 쥐똥나무와 산사나무를 섞은 1.6m 높이의 깎은 산울타리 4m 한 토막, 아랫단은 성기고 위는 촘촘. 여러 토막을 이어 정원 경계를 두른다.',
    build: () => {
      const g = grp();
      const hedgeTex = tx('privet', 128, 128, (x, w, h) => { x.fillStyle = '#3e5a2c'; x.fillRect(0, 0, w, h); const r = rnd(3); for (let i = 0; i < 500; i++) { x.fillStyle = r() > 0.5 ? 'rgba(90,120,60,.6)' : 'rgba(20,35,15,.5)'; x.fillRect(r() * w, r() * h, 3, 2); } });
      g.add(B(4.0, 1.5, 0.72, C.privet, 0, 0.75, 0, { t: 0.006 }));
      [-1, 1].forEach((s) => g.add(plane(3.98, 1.48, tmat('privet', hedgeTex), 0, 0.75, s * 0.362, { ry: s > 0 ? 0 : PI })));
      for (let i = 0; i < 8; i++) g.add(dome(0.27, 0.12 + (i % 3) * 0.05, 0.38, i % 2 ? C.privet : 0x46632f, -1.75 + i * 0.5, 1.5, 0, { t: 0.004 }));
      for (let i = 0; i < 5; i++) g.add(Y(0.035, 0.045, 0.22, 0x4a3a2a, -1.6 + i * 0.8, 0.11, 0.3, { seg: 6 }));
      return g;
    },
  });

  R('hay-stack', {
    name: '들판의 건초더미(stack)', room: '정원과 연장 헛간', kind: 'floor', size: [5.2, 4.25, 3.8],
    desc: '원작 15장: 도로 건너편 열린 들판, 저택 부지 맨 끝 모서리의 작은 문에서 약 20걸음 못 미친 곳의 건초더미(stack). 마로가 시신을 실은 차를 이 뒤에 숨겼다. 1막에서는 의미 없는 배경, 2막에서 회수한다. 고증 추정: 6월 첫 건초를 쌓은 직사각 노적가리(5×3.6m, 처마 2.5m), 밀짚 이엉 지붕을 새끼줄과 말뚝으로 눌렀다. 상태: o.tracks 이면 뒤편 풀에 타이어 자국 두 줄.',
    build: (o = {}) => {
      const g = grp(); const W = 5.0, D = 3.6, eave = 2.5, top = 4.2;
      const hay = tx('hay', 128, 128, (x, w, h) => { x.fillStyle = '#c8b070'; x.fillRect(0, 0, w, h); const r = rnd(9); for (let i = 0; i < 700; i++) { x.strokeStyle = r() > 0.5 ? 'rgba(150,120,60,.5)' : 'rgba(230,214,150,.6)'; x.beginPath(); const a = r() * w, b = r() * h; x.moveTo(a, b); x.lineTo(a + (r() - 0.5) * 10, b + r() * 6); x.stroke(); } });
      g.add(B(W, eave, D, C.hay, 0, eave / 2, 0, { t: 0.008 }));
      [-1, 1].forEach((s) => g.add(plane(W - 0.02, eave - 0.02, tmat('hay', hay), 0, eave / 2, s * (D / 2 + 0.002), { ry: s > 0 ? 0 : PI })));
      const sl = Math.atan2(top - eave, D / 2), rl = Math.hypot(top - eave, D / 2) + 0.2;
      [-1, 1].forEach((s) => g.add(B(W + 0.2, 0.14, rl, C.thatch, 0, eave + (top - eave) / 2 + 0.02, s * (D / 4 + 0.02), { rx: s * sl, t: 0.006 })));
      [-1, 1].forEach((s) => g.add(ext(shape([[-D / 2, 0], [D / 2, 0], [0, top - eave]]), 0.1, C.hay, s * (W / 2 - 0.05), eave + (top - eave) / 2, 0, { ry: PI / 2 })));
      for (let i = 0; i < 5; i++) [-1, 1].forEach((s) => g.add(B(0.02, 0.02, rl - 0.1, 0x8a7444, -W / 2 + 0.5 + i * 1.0, eave + (top - eave) / 2 + 0.1, s * (D / 4 + 0.02), { rx: s * sl, ink: false })));
      if (o.tracks) [-0.7, 0.7].forEach((x) => g.add(B(0.12, 0.004, 3.0, 0x4a5a2e, x, 0.002, -D / 2 - 1.6, { ink: false })));
      return g;
    },
  });

  R('trampled-grass', {
    name: '헛간 그늘의 밟힌 긴 풀', room: '정원과 연장 헛간', kind: 'floor', size: [2.3, 0.32, 1.5],
    desc: '원작 4장: 헛간 주위에는 깎지 않은 풀이 밟힌 자국 외에 아무 흔적이 없었다. 시신은 헛간의 그늘진 쪽, 이슬 젖은 긴 풀 속 나무 벽에 기대 있었다 — 시신 대신 이 풀의 눌린 자리로 위치를 보여 준다(설계서 0절). 고증 추정: 6월의 깎지 않은 목초(높이 25~35cm) 한 자리, 가운데가 사람 몸 크기로 눌려 누운 풀. 상태: o.dew 이면 이슬에 젖어 색이 짙다(월요일 아침).',
    build: (o = {}) => {
      const g = grp(); const r = rnd(29); const col = o.dew ? 0x4a6a32 : C.grassL;
      g.add(B(2.3, 0.02, 1.5, C.grassD, 0, 0.01, 0, { ink: false }));
      for (let i = 0; i < 70; i++) {
        const x = (r() - 0.5) * 2.2, z = (r() - 0.5) * 1.4;
        const pressed = Math.abs(x + 0.1) < 0.75 && Math.abs(z) < 0.32;
        if (pressed) g.add(B(0.05, 0.012, 0.26, col, x, 0.025, z, { ry: 1.2 + r() * 0.5, ink: false }));
        else { const hh = 0.2 + r() * 0.1; g.add(M(new THREE.ConeGeometry(0.035, hh, 4), r() > 0.5 ? col : C.grass, x, hh / 2 + 0.012, z, { ink: false, rz: (r() - 0.5) * 0.2 })); }
      }
      return g;
    },
  });

  // =====================================================================
  // 방 4. 서재(library) — 1막 승
  // =====================================================================
  R('roll-top-desk', {
    name: '맨더슨의 롤톱 책상', room: '서재', kind: 'floor', size: [1.52, 1.22, 0.84],
    desc: '원작 4장: 프랑스식 창으로 들어서면 바로 왼쪽 벽의 롤톱 책상(roll-top desk), 위에 이동식 전화, 앞에 회전 사무 의자. 위 서랍 하나에 맨더슨의 리볼버. 15장: 마로가 지폐 묶음·맨더슨 지갑·다이아몬드를 넣고 맨더슨의 열쇠로 다시 잠갔다. 고증 추정: 1900년대 미국제 참나무 롤톱(152×84cm, 덮개 닫으면 높이 122cm) — S자 옆판, 곡면 덮개(tambour) 살, 안쪽 비둘기집 칸, 양쪽 서랍 네 단, 덮개 자물쇠. 상태: o.open 이면 덮개가 말려 올라가 비둘기집과 서류가 보인다, o.drawer 이면 오른쪽 맨 위 서랍(리볼버 자리)이 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.52, D = 0.84, top = 0.76, col = 0x7a5a36, colD = 0x5e4428;
      g.add(B(W, 0.035, D, col, 0, top - 0.0175, 0, { t: 0.005 }));
      [-1, 1].forEach((s) => {
        const px = s * (W / 2 - 0.22);
        g.add(B(0.44, top - 0.1, D - 0.04, colD, px, (top - 0.1) / 2 + 0.06, 0, { t: 0.005 }));
        g.add(B(0.46, 0.06, D - 0.02, col, px, 0.03, 0, { t: 0.004 }));
        for (let i = 0; i < 4; i++) {
          const op = o.drawer && s > 0 && i === 0 ? 0.32 : 0;
          drawer(g, 0.38, 0.13, px, top - 0.1 - i * 0.155, (D - 0.04) / 2 + 0.01 + op, col, C.brassD);
          if (op && i === 0) g.add(B(0.34, 0.1, 0.3, colD, px, top - 0.12, D / 2 - 0.1 + op, { t: 0.002 }));
        }
      });
      // 위쪽: 옆판(S자), 뒤판, 비둘기집
      const R0 = 0.5, R1 = 0.44, cz = -0.2, cy = top + 0.02;
      const side = []; side.push([-D / 2, top]); side.push([cz + R0, top]);
      for (let i = 0; i <= 8; i++) { const a = i / 8 * PI / 2; side.push([cz + R0 * Math.cos(a), cy + R1 * Math.sin(a)]); }
      side.push([-D / 2, cy + R1]);
      [-1, 1].forEach((s) => g.add(ext(shape(side), 0.03, col, s * (W / 2 - 0.015), (top + cy + R1) / 2, (-D / 2 + cz + R0) / 2, { ry: -PI / 2, t: 0.004 })));
      g.add(B(W - 0.06, R1 + 0.02, 0.02, colD, 0, top + (R1 + 0.02) / 2, -D / 2 + 0.01, { t: 0.003 }));
      g.add(B(W, 0.03, 0.26, col, 0, cy + R1 + 0.015, -D / 2 + 0.13, { t: 0.004 }));
      const ph = grp();
      [0.0, 0.14, 0.28].forEach((y) => ph.add(B(W - 0.08, 0.012, 0.2, col, 0, y, 0, { ink: false })));
      for (let i = 0; i <= 8; i++) ph.add(B(0.012, 0.28, 0.2, col, -(W - 0.08) / 2 + i * (W - 0.08) / 8, 0.14, 0, { ink: false }));
      ph.position.set(0, top + 0.03, -D / 2 + 0.12); g.add(ph);
      if (o.open) {
        const r = rnd(5);
        for (let i = 0; i < 12; i++) g.add(B(0.1, 0.1 + r() * 0.03, 0.006, i % 3 ? C.paper : C.paperY, -0.62 + (i % 8) * 0.18, top + 0.09 + Math.floor(i / 8) * 0.14, -D / 2 + 0.2, { rx: -0.1, ink: false }));
        const lt = card('desk-letter', 96, 128, '#eee8d6', [], (x, w, h) => { x.fillStyle = 'rgba(30,30,40,.55)'; for (let i = 0; i < 12; i++) x.fillRect(10, 16 + i * 9, w - 20 - (i % 3) * 10, 2); });
        sheetFlat(g, 0.21, 0.27, 'desk-letter', lt, 0.25, top, 0.05, -0.2);
        // 덮개는 위로 말려 뒤쪽에 몇 살만 보인다
        for (let i = 0; i < 3; i++) g.add(B(W - 0.1, 0.012, 0.06, col, 0, cy + R1 - 0.02 - i * 0.012, -D / 2 + 0.06 + i * 0.05, { t: 0.002 }));
      } else {
        for (let i = 0; i < 14; i++) {
          const a = (i + 0.5) / 14 * PI / 2, zz = cz + R0 * Math.cos(a), yy = cy + R1 * Math.sin(a);
          g.add(B(W - 0.08, 0.05, 0.016, i === 0 ? colD : col, 0, yy, zz, { rx: Math.atan2(-R0 * Math.sin(a), R1 * Math.cos(a)) - PI / 2, t: 0.002 }));
        }
        g.add(B(0.05, 0.03, 0.02, C.brassD, 0, cy + 0.02, cz + R0 + 0.008, { t: 0.002 }));
      }
      return g;
    },
  });

  R('swivel-office-chair', {
    name: '회전 사무 의자', room: '서재', kind: 'floor', size: [0.6, 0.98, 0.62],
    desc: '원작 4장: 롤톱 책상 앞의 회전 사무 의자. 11시 15분 마틴은 문간에서 이 의자에 앉아 전화기 위로 웅크린 "맨더슨"의 등과 모자만 보았다. 고증 추정: 1900년대 미국제 참나무 "뱅커스 체어" — 안장형 나무 좌판, 휜 등받이 살, 팔걸이, 가운데 무쇠 회전·기울임 장치, 네 갈래 다리와 놋쇠 바퀴. 상태: o.turn(라디안)만큼 좌판이 돌아간다.',
    build: (o = {}) => {
      const g = grp(); const col = 0x7a5a36;
      [0, 1, 2, 3].forEach((i) => { const a = i * PI / 2 + PI / 4; g.add(B(0.04, 0.04, 0.32, col, Math.sin(a) * 0.15, 0.06, Math.cos(a) * 0.15, { ry: a, t: 0.003 })); g.add(S(0.025, C.brass, Math.sin(a) * 0.29, 0.025, Math.cos(a) * 0.29)); });
      g.add(Y(0.035, 0.045, 0.3, C.iron, 0, 0.22, 0, { seg: 10 }));
      g.add(B(0.16, 0.04, 0.16, C.iron, 0, 0.39, 0, { t: 0.003 }));
      const top = grp();
      top.add(ext(shape([[-0.24, -0.22], [0.24, -0.22], [0.25, 0.18], [0.0, 0.24], [-0.25, 0.18]]), 0.04, col, 0, 0.45, 0, { rx: -PI / 2, t: 0.004 }));
      top.add(tor(0.27, 0.02, col, 0, 0.68, -0.02, { arc: PI * 1.1, rx: PI / 2, rz: PI * 0.95 + 0.05, ts: 18 }));
      for (let i = 0; i < 7; i++) { const a = PI * 0.15 + i * PI * 0.7 / 6; top.add(Y(0.009, 0.009, 0.22, col, Math.cos(a) * 0.25, 0.57, -Math.sin(a) * 0.24 - 0.02, { seg: 6, t: 0.002 })); }
      top.add(ext(shape([[-0.26, 0], [0.26, 0], [0.24, 0.12], [-0.24, 0.12]]), 0.02, col, 0, 0.82, -0.2, { rx: -0.15, t: 0.003 }));
      [-1, 1].forEach((s) => { top.add(B(0.05, 0.025, 0.36, col, s * 0.27, 0.7, 0.0, { t: 0.003 })); top.add(Y(0.012, 0.012, 0.22, col, s * 0.27, 0.58, 0.15, { seg: 6 })); });
      top.rotation.y = o.turn || 0; g.add(top);
      return g;
    },
  });

  R('carved-oak-table', {
    name: '방 가운데의 오래된 조각 참나무 탁자', room: '서재', kind: 'floor', size: [2.1, 0.77, 0.92],
    desc: '원작 4장: 방 가운데의 넓은 탁자, 오래된 조각 참나무. 위에 놀라운 푸른빛의 큰 도자기 그릇. 일요일 밤 "맨더슨"은 외투를 이 탁자 끝에 던져 두었다. 고증 추정: 17세기 잉글랜드풍(제임스 1세 양식) 긴 탁자(210×92cm) — 잔 모양 불룩한 돌림 다리 여섯, 바닥 가로대, 덩굴무늬를 깎은 띠판, 밀랍으로 검게 탄 상판.',
    build: () => {
      const g = grp(); const L = 2.1, D = 0.9, top = 0.76;
      g.add(B(L, 0.05, D, C.oak, 0, top - 0.025, 0, { t: 0.006 }));
      const frieze = tx('oak-frieze', 256, 32, (x, w, h) => { x.fillStyle = '#4e3a24'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2e2216'; x.lineWidth = 3; for (let i = 0; i < 16; i++) { x.beginPath(); x.arc(i * 16 + 8, 16, 7, 0, PI); x.stroke(); x.beginPath(); x.arc(i * 16 + 16, 16, 7, PI, PI * 2); x.stroke(); } });
      [-1, 1].forEach((s) => {
        g.add(B(L - 0.16, 0.1, 0.03, C.oakD, 0, top - 0.1, s * (D / 2 - 0.07), { t: 0.004 }));
        g.add(plane(L - 0.18, 0.09, tmat('oak-frieze', frieze), 0, top - 0.1, s * (D / 2 - 0.054), { ry: s > 0 ? 0 : PI }));
        g.add(B(0.03, 0.1, D - 0.16, C.oakD, s * (L / 2 - 0.07), top - 0.1, 0, { t: 0.004 }));
      });
      const leg = [[0.045, 0], [0.05, 0.09], [0.035, 0.12], [0.03, 0.18], [0.07, 0.26], [0.085, 0.36], [0.07, 0.44], [0.035, 0.5], [0.04, 0.6], [0.045, top - 0.05]];
      [-1, 0, 1].forEach((i) => [-1, 1].forEach((s) => g.add(lathe(leg, C.oak, i * (L / 2 - 0.1), 0, s * (D / 2 - 0.1), { seg: 12 }))));
      g.add(B(L - 0.2, 0.06, 0.06, C.oakD, 0, 0.05, D / 2 - 0.1, { t: 0.003 }), B(L - 0.2, 0.06, 0.06, C.oakD, 0, 0.05, -D / 2 + 0.1, { t: 0.003 }));
      [-1, 0, 1].forEach((i) => g.add(B(0.06, 0.06, D - 0.2, C.oakD, i * (L / 2 - 0.1), 0.05, 0, { t: 0.003 })));
      return g;
    },
  });

  R('blue-porcelain-bowl', {
    name: '놀라운 푸른빛의 큰 도자기 그릇', room: '서재', kind: 'hand', size: [0.44, 0.27, 0.44],
    desc: '원작 4장: 탁자 위의 놀라운 푸른빛의 큰 도자기 그릇. 텅 빈 서재에서 들고 다닐 만한 몇 안 되는 물건. 고증 추정: 청나라 강희 연간풍 사파이어빛 단색유 큰 사발(지름 42cm, 높이 20cm), 굽 둘레 흰 노태, 조각한 흑단 받침.',
    build: () => {
      const g = grp();
      g.add(lathe([[0.17, 0], [0.18, 0.02], [0.2, 0.025], [0.19, 0.05], [0.15, 0.06]], C.ebony || 0x231c18, 0, 0, 0, { seg: 24 }));
      g.add(lathe([[0.08, 0], [0.085, 0.012], [0.12, 0.04], [0.18, 0.1], [0.21, 0.17], [0.215, 0.2], [0.205, 0.202], [0.19, 0.16], [0.13, 0.08], [0.0, 0.05]], C.china, 0, 0.065, 0, { seg: 28 }));
      g.add(Y(0.083, 0.08, 0.012, 0xe8e4d8, 0, 0.068, 0, { seg: 20, ink: false }));
      g.add(tor(0.21, 0.006, C.chinaL, 0, 0.266, 0, { rx: PI / 2, ink: false, ts: 32 }));
      return g;
    },
  });

  R('corner-cupboard', {
    name: '조각한 오래된 코너 찬장(위스키)', room: '서재', kind: 'floor', size: [1.0, 2.2, 0.61],
    desc: '원작 4장: 문 너머 벽, 높이 솟은 아름답게 조각된 오래된 코너 찬장. 안에 컷글라스 위스키 디캔터·사이펀·잔. 머치가 여기서 꺼낸 디캔터는 절반 이상 비어 있었다. 15장: 마로가 독한 한 잔을 마시고 찬장의 휴대용 술병을 채워 갔다. 고증 추정: 18세기 초 잉글랜드 참나무 코너 찬장(앞면 폭 90cm, 높이 2.2m), 위아래 두 문의 깎은 판, 왕관 몰딩, 안쪽 삼각 선반 셋. 평면은 직각 삼각형으로 꼭짓점이 −z(방 구석). 상태: o.open 이면 위 문이 열려 선반의 디캔터·사이펀·잔·술병이 보인다.',
    build: (o = {}) => {
      const g = grp(); const FW = 0.9, H = 2.2, dpt = FW / 2;
      const tri = (w, d) => shape([[-w / 2, -d / 2], [w / 2, -d / 2], [0, d / 2]]);
      g.add(ext(tri(FW, dpt), H - 0.12, C.oak, 0, (H - 0.12) / 2 + 0.06, 0, { rx: -PI / 2, t: 0.005 }));
      g.add(ext(tri(FW + 0.06, dpt + 0.03), 0.06, C.oakD, 0, 0.03, 0.01, { rx: -PI / 2, t: 0.004 }));
      g.add(ext(tri(FW + 0.1, dpt + 0.05), 0.08, C.oakL, 0, H - 0.04, 0.02, { rx: -PI / 2, t: 0.004 }));
      const fz = dpt / 2 + 0.006;
      [[0.95, 1.05, 'up'], [0.06, 0.78, 'lo']].forEach(([y0, hh, k]) => {
        const d = grp(B(FW - 0.12, hh, 0.03, C.oak, (FW - 0.12) / 2, hh / 2, 0, { t: 0.004 }));
        d.add(B(FW - 0.26, hh - 0.16, 0.012, C.oakD, (FW - 0.12) / 2, hh / 2, 0.018, { t: 0.003 }));
        d.add(lathe([[0.0, 0], [0.12, 0.0], [0.0, 0.0]], C.oakL, (FW - 0.12) / 2, hh / 2, 0.026, { ink: false }));
        d.add(ext(shape([[-0.12, 0], [0, 0.14], [0.12, 0], [0, -0.14]]), 0.01, C.oakL, (FW - 0.12) / 2, hh / 2, 0.026, { t: 0.002 }));
        d.add(B(0.02, 0.06, 0.02, C.brassD, FW - 0.17, hh / 2, 0.03, { t: 0.002 }));
        d.position.set(-(FW - 0.12) / 2, 0.06 + y0, fz);
        if (k === 'up' && o.open) d.rotation.y = -1.6;
        g.add(d);
      });
      if (o.open) {
        [1.05, 1.45, 1.8].forEach((y) => g.add(ext(tri(FW - 0.1, dpt - 0.05), 0.015, C.oakL, 0, y, -0.01, { rx: -PI / 2, ink: false })));
        g.add(lathe([[0.045, 0], [0.05, 0.04], [0.05, 0.14], [0.03, 0.19], [0.018, 0.23], [0.02, 0.25]], GLASS2, -0.12, 1.06, 0.06, { seg: 10, ink: false }));
        g.add(Y(0.046, 0.048, 0.06, 0x8a5a20, -0.12, 1.1, 0.06, { seg: 10, ink: false }));
        g.add(S(0.022, GLASS2, -0.12, 1.33, 0.06, { ink: false }));
        g.add(lathe([[0.04, 0], [0.045, 0.2], [0.03, 0.24]], 0x6a8aa0, 0.12, 1.06, 0.05, { seg: 12 }), B(0.04, 0.06, 0.06, C.nickel, 0.12, 1.33, 0.05, { t: 0.002 }));
        g.add(Y(0.035, 0.03, 0.085, GLASS2, 0.0, 1.5, 0.08, { seg: 10, ink: false }), Y(0.035, 0.03, 0.085, GLASS2, -0.1, 1.5, 0.05, { seg: 10, ink: false }));
        g.add(B(0.1, 0.15, 0.03, C.silver, 0.08, 1.54, 0.04, { t: 0.002 }));
      }
      return g;
    },
  });

  R('cut-glass-decanter', {
    name: '컷글라스 위스키 디캔터', room: '서재', kind: 'hand', size: [0.11, 0.3, 0.11],
    desc: '원작 4장: 일요일 밤 마틴이 사이펀을 가져갈 때 거의 가득이던 디캔터가, 다음 날 머치가 코너 찬장에서 꺼냈을 때 절반 이상 비어 있었다 — 반병 가까이 사라짐. 극도로 절제하던 맨더슨으로는 설명이 안 된다. 진상(15장): 마로가 독한 한 잔, 그리고 휴대용 술병 한 병. 고증 추정: 1900년대 영국 컷글라스 어깨형 디캔터(높이 30cm, 1쿼트), 다이아몬드 컷과 세로 홈, 버섯 모양 마개. 상태: o.level = "full"(일요일 밤) | "half"(기본, 화요일) | "empty".',
    build: (o = {}) => {
      const g = grp(); const lev = { full: 0.9, half: 0.42, empty: 0.0 }[o.level || 'half'];
      g.add(lathe([[0.05, 0], [0.054, 0.01], [0.055, 0.16], [0.045, 0.19], [0.02, 0.22], [0.016, 0.25], [0.02, 0.255]], GLASS2, 0, 0, 0, { seg: 12, ink: false }));
      g.add(T.ink(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.054, 0.16, 12), GLASS), 0.002, true).translateY(0.09));
      if (lev > 0) g.add(Y(0.05, 0.05, 0.16 * lev, 0x9a6420, 0, 0.008 + 0.08 * lev, 0, { seg: 12, ink: false }));
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.add(B(0.004, 0.12, 0.002, 0xe4eeee, Math.sin(a) * 0.056, 0.09, Math.cos(a) * 0.056, { ry: a, ink: false })); }
      g.add(lathe([[0.01, 0], [0.014, 0.01], [0.032, 0.025], [0.03, 0.045], [0.0, 0.05]], GLASS2, 0, 0.25, 0, { seg: 10 }));
      return g;
    },
  });

  R('soda-syphon', {
    name: '탄산수 사이펀', room: '서재', kind: 'hand', size: [0.12, 0.33, 0.14],
    desc: '원작 4장: 11시 15분 서재의 "맨더슨"이 마틴에게 새 사이펀(soda syphon)을 주문했다 — 맨더슨은 위스키 디캔터·사이펀·잔을 직접 찬장에서 꺼내 두는 습관이었다. 고증 추정: 1900년대 영국 탄산수 사이펀(높이 32cm) — 엷은 푸른 유리 몸통, 백랍(퓨터) 머리와 손잡이 레버, 아래로 굽은 주둥이, 식각한 상호 대신 민무늬.',
    build: () => {
      const g = grp();
      g.add(lathe([[0.045, 0], [0.05, 0.01], [0.05, 0.2], [0.04, 0.23], [0.024, 0.25]], 0x8aa4b4, 0, 0, 0, { seg: 16 }));
      g.add(Y(0.03, 0.026, 0.05, 0x9a9a94, 0, 0.27, 0, { seg: 12 }));
      g.add(B(0.05, 0.03, 0.05, 0x9a9a94, 0, 0.305, 0.01, { t: 0.002 }));
      g.add(Y(0.007, 0.006, 0.08, 0x9a9a94, 0, 0.3, 0.055, { rx: PI / 2 + 0.5, seg: 8 }));
      g.add(B(0.016, 0.01, 0.08, 0x9a9a94, 0, 0.325, -0.03, { rx: -0.25, t: 0.002 }));
      g.add(Y(0.004, 0.004, 0.22, 0xd8dcd8, 0, 0.13, 0, { seg: 6, ink: false }));
      return g;
    },
  });

  R('whisky-tumbler', {
    name: '위스키 잔(텀블러)', room: '서재', kind: 'hand', size: [0.08, 0.09, 0.08],
    desc: '원작 4장: 그날 밤 쓴 잔은 다음 날 아침 하녀가 씻어 버렸다 — 잔에서는 아무것도 얻을 수 없다는 것이 단서다. 고증 추정: 두꺼운 바닥의 컷글라스 텀블러(높이 9cm), 바닥에 별 모양 컷. 상태: o.used 이면 바닥에 위스키소다가 조금 남는다(일요일 밤 재현).',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(0.04, 0.034, 0.09, GLASS, 0, 0.045, 0, { seg: 10, ink: false }));
      g.add(T.ink(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 10), GLASS), 0.002, true).translateY(0.045));
      g.add(Y(0.034, 0.034, 0.016, GLASS2, 0, 0.008, 0, { seg: 10, ink: false }));
      for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; g.add(B(0.006, 0.05, 0.002, 0xe4eeee, Math.sin(a) * 0.037, 0.035, Math.cos(a) * 0.037, { ry: a, ink: false })); }
      if (o.used) g.add(Y(0.035, 0.035, 0.012, 0xc8a060, 0, 0.022, 0, { seg: 10, ink: false }));
      return g;
    },
  });

  R('pocket-flask', {
    name: '휴대용 술병(flask)', room: '서재', kind: 'hand', size: [0.1, 0.03, 0.17],
    desc: '원작 15장: 사라진 위스키의 행방 — 마로는 독한 한 잔만 마시고, 찬장에 있던 휴대용 술병을 채워 주머니에 넣었다(밤 운전 중 한두 번 마심). 트렌트의 1차 해답("피비린내 나는 일 뒤에 더 마셨다")을 바로잡는 물건. 고증 추정: 반 파인트 은도금 굽은 술병(10×17cm), 아래 반은 검은 가죽 씌움, 경첩 달린 나사 마개, 떼어 쓰는 잔 받침.',
    build: () => {
      const g = grp();
      const sh = shape([]); sh.moveTo(-0.045, -0.075); sh.lineTo(0.045, -0.075); sh.quadraticCurveTo(0.05, 0.0, 0.04, 0.05); sh.lineTo(0.012, 0.075); sh.lineTo(-0.012, 0.075); sh.lineTo(-0.04, 0.05); sh.quadraticCurveTo(-0.05, 0.0, -0.045, -0.075);
      g.add(ext(sh, 0.022, C.silver, 0, 0.012, 0, { rx: -PI / 2, t: 0.002, bevel: 0.004 }));
      g.add(B(0.098, 0.027, 0.08, C.leatherB, 0, 0.0135, 0.042, { t: 0.002 }));
      g.add(Y(0.011, 0.011, 0.016, C.silver, 0, 0.012, -0.085, { rx: PI / 2, seg: 12, t: 0.0015 }));
      g.add(B(0.006, 0.004, 0.012, C.silver, 0.012, 0.022, -0.082, { ink: false }));
      return g;
    },
  });

  // 요란한 밝은 트위드 체크 텍스처(사냥 재킷)
  const tweedTex = () => tx('loud-tweed', 128, 128, (x, w, h) => {
    x.fillStyle = '#b39a6a'; x.fillRect(0, 0, w, h);
    const r = rnd(41); for (let i = 0; i < 900; i++) { x.fillStyle = r() > 0.5 ? 'rgba(90,70,40,.35)' : 'rgba(230,210,160,.35)'; x.fillRect(r() * w, r() * h, 2, 1); }
    x.fillStyle = 'rgba(150,70,40,.55)'; for (let i = 0; i < 4; i++) { x.fillRect(i * 32 + 10, 0, 4, h); x.fillRect(0, i * 32 + 10, w, 4); }
    x.fillStyle = 'rgba(60,90,60,.45)'; for (let i = 0; i < 4; i++) { x.fillRect(i * 32 + 24, 0, 2, h); x.fillRect(0, i * 32 + 24, w, 2); }
  });

  R('recess-cupboard', {
    name: '벽난로 옆 오목한 곳의 찬장', room: '서재', kind: 'wall', size: [0.95, 2.16, 0.48],
    desc: '원작 4장: 벽난로 옆 오목한 곳(recess)의 또 하나의 찬장. 마틴이 연 찬장에 사냥 재킷과 낚싯대가 걸려 있었다 — 어느 찬장인지는 원문에 명시되지 않아 이쪽으로 정했다(정독 노트 2-3). 맨더슨은 식후 서재에서 턱시도를 벗어 이 찬장에 두고 사냥 재킷으로 갈아입었고, 턱시도는 아침에 하녀가 위층으로 가져갔다. 고증 추정: 붙박이 칠한 소나무 찬장(폭 0.9m, 높이 2.1m), 판문 두 짝, 안에 옷걸이 봉과 낚싯대 받침. 상태: o.open 이면 문이 열린다, o.jacket 이면 사냥 재킷이 걸려 있다(일요일 저녁 재현; 화요일에는 맨더슨 방 의자 위에 있다).',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, H = 2.1, D = 0.45;
      g.add(B(W, H, 0.02, C.paintD, 0, H / 2, 0.01, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.03, H, D, C.paint, s * (W / 2 - 0.015), H / 2, D / 2, { t: 0.004 })));
      g.add(B(W, 0.04, D, C.paint, 0, H - 0.02, D / 2, { t: 0.003 }), B(W, 0.06, D, C.paint, 0, 0.03, D / 2, { t: 0.003 }));
      g.add(B(W + 0.05, 0.06, 0.05, C.paint, 0, H + 0.03, D + 0.0, { t: 0.003 }));
      g.add(Y(0.012, 0.012, W - 0.06, C.brass, 0, H - 0.25, D / 2, { rz: PI / 2, seg: 8, t: 0.002 }));
      // 낚싯대 셋(자루와 릴)
      for (let i = 0; i < 3; i++) { g.add(Y(0.008, 0.012, 1.8, C.walL, -0.32 + i * 0.05, 0.95, 0.12, { seg: 6, rz: 0.02 * i })); g.add(Y(0.03, 0.03, 0.025, C.brassD, -0.32 + i * 0.05 + 0.03, 0.4, 0.12, { rz: PI / 2, seg: 12 })); }
      if (o.jacket) {
        const jt = tmat('loud-tweed', tweedTex());
        const jk = grp(M(new THREE.BoxGeometry(0.5, 0.75, 0.18), jt, 0, -0.42, 0, { t: 0.004 }));
        [-1, 1].forEach((s) => jk.add(M(new THREE.CylinderGeometry(0.06, 0.07, 0.6, 10), jt, s * 0.28, -0.4, 0, { rz: s * 0.08, t: 0.003 })));
        jk.add(B(0.4, 0.02, 0.02, C.walL, 0, -0.04, 0), B(0.01, 0.06, 0.01, C.brass, 0, 0.0, 0, { ink: false }));
        jk.position.set(0.12, H - 0.25, D / 2); g.add(jk);
      }
      [-1, 1].forEach((s) => {
        const d = leaf(W / 2 - 0.02, H - 0.12, 0.025, C.paint, [0.3, 0.7], 1);
        d.add(knob((W / 2 - 0.02) - 0.05, (H - 0.12) / 2, 0.02, C.brassD, 0.01));
        if (s > 0) { d.scale.x = -1; }
        d.position.set(s * (W / 2 - 0.01), 0.06, D + 0.0); d.rotation.y = o.open ? s * 1.7 : 0;
        g.add(d);
      });
      return g;
    },
  });

  R('shooting-jacket', {
    name: '맨더슨의 요란한 사냥 재킷', room: '서재', kind: 'hand', size: [0.6, 0.08, 0.76],
    desc: '원작 4장: 식후 서재에서 갈아입던 낡은 사냥 재킷(shooting-jacket) — 밝은 색 트위드에 영국 취향엔 무늬가 좀 요란해서 "누구도 착각할 수 없는" 옷. 11장: 위장의 요체. 15장: 마로가 8번 그린의 시신에서 벗겨 입고 서재에 앉았고, 2층 맨더슨 방 의자에 남겼다. 고증 추정: 벨트 없는 노퍽형 사냥 재킷, 밝은 황갈 바탕에 벽돌색·녹색 창살 체크, 덧댄 큰 주머니 넷, 가죽 단추, 팔꿈치 해짐. 개어서 눕힌 상태.',
    build: () => {
      const g = grp(); const jt = tmat('loud-tweed', tweedTex());
      g.add(ext(shape([[-0.27, -0.36], [0.27, -0.36], [0.29, 0.26], [0.14, 0.38], [-0.14, 0.38], [-0.29, 0.26]]), 0.05, C.tweed, 0, 0.026, 0, { rx: -PI / 2, t: 0.004, bevel: 0.006 }));
      g.add(flat(0.54, 0.72, jt, 0, 0.0625, 0));
      g.add(ext(shape([[-0.07, 0.38], [0.0, 0.12], [0.07, 0.38]]), 0.006, C.tweedD, 0, 0.066, -0.12, { rx: -PI / 2, t: 0.002 }));
      [[-0.15, 0.15], [0.15, 0.15], [-0.15, -0.12], [0.15, -0.12]].forEach(([a, b]) => { g.add(B(0.15, 0.006, 0.14, 0xa28c5e, a, 0.068, b, { t: 0.002 })); g.add(Y(0.009, 0.009, 0.006, C.leather, a, 0.073, b - 0.06, { ink: false, seg: 10 })); });
      for (let i = 0; i < 3; i++) g.add(Y(0.012, 0.012, 0.006, C.leather, 0.0, 0.07, 0.08 - i * 0.1, { ink: false, seg: 10 }));
      return g;
    },
  });

  R('library-fireplace', {
    name: '서재 벽난로(시계와 시가 상자)', room: '서재', kind: 'wall', size: [1.9, 1.67, 0.45],
    desc: '원작 4장: 벽난로 선반에 시계와 시가 상자들. 고증 추정: 1900년대 초 벽돌 별장 서재의 참나무 벽난로 테(폭 1.9m, 선반 높이 1.32m), 녹색 유약 타일 측판, 무쇠 화격자, 놋쇠 펜더와 부지깽이 세트. 6월이라 불은 없다. 선반 위 검은 대리석 탁상시계(일요일 밤 11시 15분 마틴의 증언 시각을 맞추는 시계)와 삼나무 시가 상자 셋. 상태: o.time = "HH:MM"(기본 "11:15"), o.lit 이면 불이 붙는다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.9, sh = 1.32;
      g.add(B(W, 0.06, 0.44, C.oak, 0, sh + 0.03, 0.22, { t: 0.005 }));
      [-1, 1].forEach((s) => { g.add(B(0.28, sh, 0.32, C.oak, s * (W / 2 - 0.14), sh / 2, 0.16, { t: 0.005 })); g.add(B(0.22, sh - 0.2, 0.02, C.oakD, s * (W / 2 - 0.14), sh / 2, 0.33, { t: 0.003 })); });
      g.add(B(W - 0.56, 0.3, 0.3, C.oak, 0, sh - 0.15, 0.15, { t: 0.004 }));
      const tile = tx('green-tile', 64, 128, (x, w, h) => { for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#4e6a4a' : '#5a7a54'; x.fillRect(0, i * 32, w, 32); x.strokeStyle = '#2e3a2a'; x.strokeRect(1, i * 32 + 1, w - 2, 30); } });
      [-1, 1].forEach((s) => g.add(plane(0.2, 0.78, tmat('green-tile', tile), s * 0.56, 0.48, 0.02)));
      g.add(B(0.92, 0.86, 0.04, 0x1a1a1a, 0, 0.45, 0.02, { t: 0.003 }));
      g.add(B(0.6, 0.2, 0.22, C.iron, 0, 0.18, 0.13, { t: 0.003 }));
      for (let i = 0; i < 5; i++) g.add(B(0.6, 0.012, 0.012, C.ironL, 0, 0.12 + i * 0.04, 0.24, { ink: false }));
      g.add(B(W - 0.3, 0.1, 0.025, C.brass, 0, 0.05, 0.44, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.025, 0.1, 0.22, C.brass, s * (W / 2 - 0.15), 0.05, 0.34, { t: 0.003 })));
      if (o.lit) { const f = G.PropLib.fire({ w: 0.52, d: 0.16, h: 0.32, kind: 'coal', back: 0.08, gw: 0.85, gh: 0.75, seed: 9 }); f.position.set(0, 0.28, 0.13); g.add(f); }
      // 선반 위: 대리석 시계 + 시가 상자 셋
      const [hh, mm] = String(o.time || '11:15').split(':').map(Number);
      const ck = grp(B(0.34, 0.06, 0.13, 0x1a1a1c, 0, 0.03, 0, { t: 0.003 }), B(0.26, 0.2, 0.11, 0x1e1e20, 0, 0.16, 0, { t: 0.003 }), B(0.3, 0.03, 0.13, 0x2a2a2c, 0, 0.275, 0, { t: 0.003 }));
      const dial = tx('mdial-' + hh + '-' + mm, 96, 96, (x) => {
        x.fillStyle = '#efe8d6'; x.beginPath(); x.arc(48, 48, 46, 0, 7); x.fill(); x.fillStyle = '#1e1c1a';
        for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; x.fillRect(48 + Math.sin(a) * 38 - 2, 48 - Math.cos(a) * 38 - 2, 4, 4); }
        const hand = (a, len, wd) => { x.save(); x.translate(48, 48); x.rotate(a); x.fillRect(-wd / 2, -len, wd, len + 4); x.restore(); };
        hand(((hh % 12) + mm / 60) / 12 * PI * 2, 22, 4); hand(mm / 60 * PI * 2, 34, 2);
      });
      ck.add(Y(0.06, 0.06, 0.01, C.brass, 0, 0.17, 0.056, { rx: PI / 2, seg: 20, t: 0.002 }));
      ck.add(plane(0.1, 0.1, tmat('mdial-' + hh + '-' + mm, dial), 0, 0.17, 0.062));
      ck.position.set(0, sh + 0.06, 0.2); g.add(ck);
      const lab = card('cigar-lab', 96, 48, '#c8a86a', [['HABANA', 18, 24, 'bold', 'center', 48, '#5a2a1a']], (x, w, h) => { x.strokeStyle = '#8a3a22'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6); });
      [[-0.6, 0.0], [-0.42, 0.06], [0.55, -0.05]].forEach(([xx, ry], i) => {
        const bx = grp(B(0.22, 0.055, 0.14, 0x9a6a3a, 0, 0.0275, 0, { t: 0.002 }));
        bx.add(flat(0.12, 0.06, tmat('cigar-lab', lab), 0, 0.0565, 0));
        bx.position.set(xx, sh + 0.06 + (i === 1 ? 0.055 : 0), 0.2); bx.rotation.y = ry; g.add(bx);
      });
      return g;
    },
  });

  R('harunobu-print', {
    name: '하루노부 채색 판화(액자)', room: '서재', kind: 'wall', size: [0.46, 0.58, 0.03],
    desc: '원작 4장: 남은 벽에 걸린 하루노부(Harunobu)의 채색 판화 — 값비싸지만 텅 빈 방에서 맨더슨 취향이 드러나는 드문 물건. 고증 추정: 18세기 스즈키 하루노부풍 주판(中判, 26×19cm) 니시키에를 흰 대지에 넣은 가는 흑단 액자(46×58cm), 중심 높이 1.6m. 가는 몸매의 두 인물, 툇마루와 버드나무, 빛바랜 분홍·연두·황토. 같은 소품을 2~3점 건다(o.v = 0|1|2 로 그림 바꿈).',
    build: (o = {}) => {
      const g = grp(); const v = (o.v || 0) % 3;
      rim(g, 0.46, 0.58, 0.025, 0.025, 0x1a1614, 0, 1.6, 0.0125, { t: 0.002 });
      g.add(B(0.41, 0.53, 0.004, 0xeae4d4, 0, 1.6, 0.004, { ink: false }));
      const pr = tx('harunobu-' + v, 120, 160, (x, w, h) => {
        x.fillStyle = '#e8dcc4'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#3a3028'; x.lineWidth = 1.5;
        if (v === 1) { x.fillStyle = '#9ab09a'; x.fillRect(0, h * 0.7, w, h * 0.3); x.beginPath(); x.moveTo(90, 0); x.quadraticCurveTo(70, 60, 96, 120); x.stroke(); }
        else { x.fillStyle = '#c8b48a'; x.fillRect(0, h * 0.62, w, 6); x.beginPath(); x.moveTo(0, h * 0.62); x.lineTo(w, h * 0.5); x.stroke(); }
        const fig = (cx, col, col2, tilt) => {
          x.fillStyle = col; x.beginPath(); x.moveTo(cx - 10, 50); x.quadraticCurveTo(cx - 16 + tilt, 100, cx - 14, 140); x.lineTo(cx + 14, 140); x.quadraticCurveTo(cx + 12 + tilt, 100, cx + 9, 50); x.fill(); x.stroke();
          x.fillStyle = col2; x.fillRect(cx - 9, 80, 18, 8);
          x.fillStyle = '#f2ead8'; x.beginPath(); x.ellipse(cx, 40, 7, 9, 0, 0, 7); x.fill(); x.stroke();
          x.fillStyle = '#1e1a18'; x.beginPath(); x.ellipse(cx, 31, 9, 6, 0, 0, 7); x.fill();
        };
        fig(44, v === 2 ? '#c88a8a' : '#d8a0a0', '#6a7a9a', -4); fig(78, v === 2 ? '#8aa0b8' : '#a8b890', '#c8784a', 4);
      });
      g.add(plane(0.2, 0.27, tmat('harunobu-' + v, pr), 0, 1.6, 0.007));
      return g;
    },
  });

  R('classics-bookcase', {
    name: '한 번도 꺼내지 않은 영국 고전 전집 책장', room: '서재', kind: 'wall', size: [1.5, 2.14, 0.36],
    desc: '원작 4장: 나머지 벽은 야드 단위로 산 듯한, 한 번도 꺼내지 않은 호화 장정 영국 고전 전집 — "an army struck dead in its ranks". 고증 추정: 참나무 붙박이 개방 책장(폭 1.5m, 높이 2.1m, 선반 다섯), 같은 가죽 장정이 세트마다 한 치 어긋남 없이 줄지어 섰다(적갈 모로코·짙은 녹색·황갈 송아지가죽에 금박 띠). 먼지 하나 없이 새것. 벽마다 여러 개를 잇는다.',
    build: () => {
      const g = grp(); const W = 1.5, H = 2.1, D = 0.34;
      g.add(B(W, H, 0.02, C.oakD, 0, H / 2, 0.01, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.04, H, D, C.oak, s * (W / 2 - 0.02), H / 2, D / 2, { t: 0.004 })));
      g.add(B(W + 0.06, 0.05, D + 0.03, C.oakL, 0, H + 0.025, D / 2, { t: 0.004 }), B(W, 0.1, D, C.oak, 0, 0.05, D / 2, { t: 0.003 }));
      const sets = [['#6a2a22', '#c9a24a'], ['#2f4a34', '#c9a24a'], ['#8a6a3a', '#3a2a1a'], ['#3a2a3a', '#c9a24a'], ['#5a3a22', '#d8b85a']];
      for (let r = 0; r < 5; r++) {
        const y = 0.1 + r * 0.4;
        g.add(B(W - 0.08, 0.025, D - 0.02, C.oak, 0, y, D / 2, { ink: false }));
        const [bg, gd] = sets[r];
        const sp = tx('classic-' + r, 256, 64, (x, w, h) => {
          x.clearRect(0, 0, w, h);
          for (let i = 0; i < 24; i++) {
            const px = i * 10.6; x.fillStyle = bg; x.fillRect(px, 6, 10, h - 6);
            x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(px + 9, 6, 1, h - 6);
            x.fillStyle = gd; [12, 20, 46, 54].forEach((yy) => x.fillRect(px + 1, yy, 8, 2)); x.fillRect(px + 2, 28, 6, 10);
          }
        });
        g.add(B(W - 0.1, 0.3, 0.22, bg === '#8a6a3a' ? 0x8a6a3a : 0x4a3024, 0, y + 0.165, D / 2 - 0.01, { t: 0.002 }));
        g.add(plane(W - 0.1, 0.32, amat('classic-' + r, sp), 0, y + 0.175, D / 2 + 0.101));
      }
      return g;
    },
  });

  R('carved-oak-chair', {
    name: '오래된 조각 참나무 의자', room: '서재', kind: 'floor', size: [0.6, 1.16, 0.56],
    desc: '원작 4장: 오래된 조각 참나무 의자 몇 개. 고증 추정: 17세기 잉글랜드 웨인스콧 의자(wainscot chair) 형식 — 높은 등받이의 깎은 판, 머리 장식 박공, 돌림 앞다리, 판재 좌판, 바닥 가로대. 밀랍으로 검게 윤이 난 참나무.',
    build: () => {
      const g = grp(); const W = 0.56, D = 0.5, sh = 0.46, col = C.oak;
      g.add(B(W, 0.04, D, col, 0, sh, 0.0, { t: 0.004 }));
      [-1, 1].forEach((s) => {
        g.add(lathe([[0.025, 0], [0.03, 0.06], [0.022, 0.12], [0.04, 0.22], [0.022, 0.34], [0.028, sh - 0.02]], col, s * (W / 2 - 0.03), 0, D / 2 - 0.03, { seg: 10 }));
        g.add(B(0.05, 1.12, 0.05, col, s * (W / 2 - 0.03), 0.56, -D / 2 + 0.03, { t: 0.004 }));
        g.add(B(0.04, 0.05, D - 0.06, C.oakD, s * (W / 2 - 0.03), 0.08, 0, { t: 0.003 }));
      });
      g.add(B(W - 0.06, 0.05, 0.04, C.oakD, 0, 0.08, D / 2 - 0.03, { t: 0.003 }));
      const pan = tx('wainscot', 96, 128, (x, w, h) => { x.fillStyle = '#4e3a24'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2014'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); x.beginPath(); x.moveTo(w / 2, 20); x.bezierCurveTo(10, 50, 10, 90, w / 2, h - 20); x.bezierCurveTo(w - 10, 90, w - 10, 50, w / 2, 20); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, 12, 0, 7); x.stroke(); });
      g.add(B(W - 0.1, 0.5, 0.03, col, 0, 0.82, -D / 2 + 0.03, { t: 0.003 }));
      g.add(plane(W - 0.12, 0.48, tmat('wainscot', pan), 0, 0.82, -D / 2 + 0.046));
      g.add(B(W - 0.06, 0.06, 0.04, col, 0, 0.55, -D / 2 + 0.03, { t: 0.003 }));
      g.add(ext(shape([[-0.24, 0], [0.24, 0], [0.18, 0.06], [0.0, 0.1], [-0.18, 0.06]]), 0.04, col, 0, 1.12, -D / 2 + 0.03, { t: 0.003 }));
      return g;
    },
  });

  R('leather-armchair', {
    name: '현대식 가죽 안락의자', room: '서재', kind: 'floor', size: [0.88, 0.92, 0.92],
    desc: '원작 4장: 조각 참나무 의자들 사이의 현대식 안락의자 하나 — 값비싸지만 텅 빈 방. 고증 추정: 1900년대 런던 가구점의 깊게 단추를 박은 갈색 가죽 클럽 체어(88×92cm), 둥근 팔걸이, 짧은 마호가니 다리와 놋쇠 바퀴.',
    build: () => {
      const g = grp(); const col = 0x5a3220;
      g.add(B(0.78, 0.3, 0.8, col, 0, 0.27, 0.02, { t: 0.005 }));
      g.add(B(0.62, 0.12, 0.66, 0x6a3c26, 0, 0.47, 0.08, { t: 0.004 }));
      g.add(B(0.72, 0.5, 0.18, col, 0, 0.62, -0.33, { rx: -0.12, t: 0.005 }));
      [-1, 1].forEach((s) => { g.add(B(0.14, 0.36, 0.78, col, s * 0.37, 0.48, 0.02, { t: 0.005 })); g.add(Y(0.08, 0.08, 0.78, 0x6a3c26, s * 0.37, 0.66, 0.02, { rx: PI / 2, seg: 14 })); });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) g.add(S(0.008, 0x2e1a10, -0.24 + i * 0.16, 0.56 + j * 0.16, -0.25 + j * 0.02, { ink: false }));
      [[-0.32, 0.34], [0.32, 0.34], [-0.32, -0.32], [0.32, -0.32]].forEach(([a, b]) => { g.add(Y(0.03, 0.025, 0.1, C.mah, a, 0.07, b, { seg: 8 })); g.add(S(0.022, C.brass, a, 0.022, b)); });
      return g;
    },
  });

  R('drugget-carpet', {
    name: '카펫과 둘레의 평직 깔개(drugget)', room: '서재', kind: 'floor', size: [6.4, 0.014, 5.6],
    desc: '원작 4장: 카펫 둘레에 평직 깔개(drugget). 사건 다음 날 아침 서재 청소 하녀가 창 근처 깔개에서 자갈 자국을 보았다. 15장: 마로가 프랑스식 창 밖 자갈뿐 아니라 깔개 위에도 발자국을 일부러 여러 개 남겼다. 고증 추정: 방 전체(6.4×5.6m)에 회갈색 거친 모직 드러깃, 가운데 4.4×3.6m 적색 바탕 터키 카펫. 프랑스식 창(−x 쪽 가운데) 앞 드러깃에 붉은 자갈 가루 자국. 상태: o.gravel = false 이면 자국을 치운다(일요일 저녁 재현).',
    build: (o = {}) => {
      const g = grp(); const W = 6.4, D = 5.6, cw = 4.4, cd = 3.6;
      const dr = tx('drugget', 128, 128, (x, w, h) => { x.fillStyle = '#8a7e66'; x.fillRect(0, 0, w, h); const r = rnd(7); for (let i = 0; i < 600; i++) { x.fillStyle = r() > 0.5 ? 'rgba(60,52,40,.25)' : 'rgba(180,170,150,.2)'; x.fillRect(r() * w, r() * h, 2, 2); } });
      const strips = [[W, (D - cd) / 2, 0, -(D + cd) / 4], [W, (D - cd) / 2, 0, (D + cd) / 4], [(W - cw) / 2, cd, -(W + cw) / 4, 0], [(W - cw) / 2, cd, (W + cw) / 4, 0]];
      strips.forEach(([w, d, x, z]) => { g.add(B(w, 0.006, d, 0x8a7e66, x, 0.003, z, { ink: false })); g.add(flat(w, d, tmat('drugget', dr), x, 0.0065, z)); });
      const tk = tx('turkey', 256, 210, (x, w, h) => {
        x.fillStyle = '#7a2a22'; x.fillRect(0, 0, w, h); x.fillStyle = '#1e2a4a'; x.fillRect(10, 10, w - 20, h - 20); x.fillStyle = '#7a2a22'; x.fillRect(22, 22, w - 44, h - 44);
        x.fillStyle = '#c9a24a'; for (let i = 0; i < 24; i++) { x.fillRect(14 + i * 10, 13, 4, 4); x.fillRect(14 + i * 10, h - 17, 4, 4); }
        x.fillStyle = '#1e2a4a'; x.beginPath(); x.moveTo(w / 2, 40); x.lineTo(w - 50, h / 2); x.lineTo(w / 2, h - 40); x.lineTo(50, h / 2); x.fill();
        x.fillStyle = '#d8c08a'; x.beginPath(); x.moveTo(w / 2, 70); x.lineTo(w - 90, h / 2); x.lineTo(w / 2, h - 70); x.lineTo(90, h / 2); x.fill();
      });
      g.add(B(cw, 0.01, cd, 0x7a2a22, 0, 0.005, 0, { ink: false }));
      g.add(flat(cw, cd, tmat('turkey', tk), 0, 0.0105, 0));
      if (o.gravel !== false) {
        const r = rnd(13);
        for (let k = 0; k < 4; k++) {
          const px = -W / 2 + 0.25 + k * 0.32, pz = (k % 2 ? 0.12 : -0.12);
          for (let i = 0; i < 8; i++) g.add(B(0.012, 0.002, 0.012, C.gravelR, px + (r() - 0.5) * 0.08, 0.008, pz + (r() - 0.5) * 0.18, { ink: false }));
        }
      }
      return g;
    },
  });

  // 유리 문짝(경첩 x=0, 폭 w, 높이 h, 아래 판 높이 lowH, 가로 칸 cx × 세로 칸 cy)
  function glazedLeaf(w, h, col, lowH = 0.6, cx = 2, cy = 4) {
    const g = grp(); const st = 0.07;
    g.add(B(st, h, 0.05, col, st / 2, h / 2, 0, { t: 0.003 }), B(st, h, 0.05, col, w - st / 2, h / 2, 0, { t: 0.003 }));
    g.add(B(w - 2 * st, 0.09, 0.05, col, w / 2, h - 0.045, 0, { t: 0.003 }), B(w - 2 * st, 0.12, 0.05, col, w / 2, lowH, 0, { t: 0.003 }));
    if (lowH > 0.1) { g.add(B(w - 2 * st, lowH - 0.06, 0.04, col, w / 2, (lowH - 0.06) / 2, 0, { t: 0.003 })); g.add(B(w - 2 * st - 0.08, lowH - 0.2, 0.012, C.paintD, w / 2, (lowH - 0.06) / 2, 0.024, { ink: false })); }
    const gy0 = lowH + 0.06, gh = h - 0.09 - gy0;
    g.add(M(new THREE.PlaneGeometry(w - 2 * st, gh), GLASS, w / 2, gy0 + gh / 2, 0, { ink: false }));
    for (let i = 1; i < cx; i++) g.add(B(0.022, gh, 0.03, col, st + i * (w - 2 * st) / cx, gy0 + gh / 2, 0, { ink: false }));
    for (let i = 1; i < cy; i++) g.add(B(w - 2 * st, 0.022, 0.03, col, w / 2, gy0 + i * gh / cy, 0, { ink: false }));
    return g;
  }

  R('library-french-window', {
    name: '서재의 정원 쪽 프랑스식 창', room: '서재', kind: 'wall', size: [2.1, 2.89, 0.15],
    desc: '원작 4장: 정원 쪽 열린 프랑스식 창(French window) — 바깥에서 들어오는 입구. 낮에는 늘 열어 두고, 더운 날씨엔 커튼을 치지 않는다. 맨더슨은 밤이면 이 문턱에 앉아 시가를 피우며 어둠을 보곤 했다("흰 셔츠가 표적처럼", 6장). 일요일 밤 "맨더슨"은 현관 대신 잔디를 가로질러 이리로 들어왔고, 11시 30분 마틴이 닫았다. 고증 추정: 흰 칠 두 짝 유리문(각 0.7×2.4m, 아래 판, 유리 8칸), 위 고정 채광창, 놋쇠 에스파뇰레트 빗장, 걷어 둔 크림색 서지 커튼. 바깥으로 열린다. 상태: o.open(0~1) 만큼 두 짝이 바깥(−z)으로 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.4, H = 2.4, col = C.paint;
      rim(g, W + 0.16, H + 0.42, 0.08, 0.1, col, 0, (H + 0.42) / 2, 0.05, { t: 0.004 });
      g.add(B(W, 0.06, 0.1, col, 0, H + 0.03, 0.05, { t: 0.003 }));
      const tr = grp(M(new THREE.PlaneGeometry(W, 0.28), GLASS, 0, 0, 0, { ink: false })); for (let i = 1; i < 4; i++) tr.add(B(0.02, 0.28, 0.03, col, -W / 2 + i * W / 4, 0, 0, { ink: false }));
      tr.position.set(0, H + 0.2, 0.05); g.add(tr);
      g.add(B(W + 0.1, 0.04, 0.14, 0xb8b0a0, 0, 0.02, 0.07, { t: 0.003 }));
      const op = (o.open || 0) * 1.5;
      [-1, 1].forEach((s) => {
        const lf = glazedLeaf(W / 2 - 0.01, H - 0.04, col, 0.55, 2, 4);
        lf.add(Y(0.008, 0.008, 1.0, C.brass, W / 2 - 0.05, 1.1, 0.035, { seg: 8, ink: false }));
        lf.add(B(0.03, 0.08, 0.02, C.brass, W / 2 - 0.05, 1.05, 0.045, { t: 0.002 }));
        if (s > 0) lf.scale.x = -1;
        lf.position.set(s * W / 2, 0.04, 0.04); lf.rotation.y = -s * op; g.add(lf);
      });
      [-1, 1].forEach((s) => g.add(B(0.2, H + 0.3, 0.08, C.cream, s * (W / 2 + 0.2), (H + 0.3) / 2, 0.1, { t: 0.003 })));
      g.add(B(W + 0.7, 0.05, 0.05, C.brassD, 0, H + 0.46, 0.12, { t: 0.002 }));
      return g;
    },
  });

  R('library-casement-window', {
    name: '안쪽 문을 마주보는 넓은 여닫이 창', room: '서재', kind: 'wall', size: [2.56, 1.84, 0.26],
    desc: '원작 4장: 안쪽 문을 마주보는 넓은 여닫이(casement)식 창 — 거의 열지 않는다. 고증 추정: 1900년대 초 붉은 벽돌 별장의 흰 칠 목재 여닫이 창 넷 + 위 채광창(전체 폭 2.4m, 창턱 높이 0.8m), 작은 유리 칸, 놋쇠 걸쇠와 창 버팀대, 넓은 창턱 판. 상태: o.open 이면 가운데 두 짝이 바깥으로 조금 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 2.4, H = 1.6, y0 = 0.8, col = C.paint;
      rim(g, W + 0.16, H + 0.16, 0.08, 0.1, col, 0, y0 + H / 2, 0.05, { t: 0.004 });
      g.add(B(W + 0.24, 0.05, 0.26, C.paint, 0, y0 - 0.06, 0.13, { t: 0.003 }));
      g.add(B(W, 0.06, 0.08, col, 0, y0 + 1.15, 0.05, { t: 0.003 }));
      for (let i = 1; i < 4; i++) g.add(B(0.06, H, 0.08, col, -W / 2 + i * W / 4, y0 + H / 2, 0.05, { t: 0.003 }));
      for (let i = 0; i < 4; i++) {
        const cx = -W / 2 + W / 8 + i * W / 4;
        const lf = grp(M(new THREE.PlaneGeometry(W / 4 - 0.08, 1.05), GLASS, 0, 0.55, 0, { ink: false }));
        lf.add(B(0.02, 1.05, 0.03, col, 0, 0.55, 0, { ink: false }), B(W / 4 - 0.08, 0.02, 0.03, col, 0, 0.55, 0, { ink: false }));
        lf.add(B(0.1, 0.015, 0.015, C.brass, (W / 8 - 0.06) * (i % 2 ? -1 : 1), 0.4, 0.03, { ink: false }));
        lf.position.set(cx, y0 + 0.02, 0.05);
        if (o.open && (i === 1 || i === 2)) lf.rotation.y = (i === 1 ? 0.6 : -0.6);
        g.add(lf);
        const tp = M(new THREE.PlaneGeometry(W / 4 - 0.08, 0.36), GLASS, cx, y0 + 1.37, 0.05, { ink: false }); g.add(tp);
      }
      return g;
    },
  });

  R('gravel-path', {
    name: '프랑스식 창 밖의 부드러운 새 자갈(발자국)', room: '서재', kind: 'floor', size: [3.0, 0.05, 1.2],
    desc: '원작 4장: 창 밖 바로 아래 부드러운 새 자갈(soft new gravel)에 발자국 — 맨더슨이 그날 밤 신은 에나멜 구두 한 짝과 정확히 맞았다. 머치가 접이식 자를 꺼내 흔적을 가리켰다. 15장: 마로가 일부러 선명하게 남긴 것. 5장: 에나멜 구두 밑창 허리에 남은 붉은 자갈이 이 자갈이다. 고증 추정: 폭 1.2m의 붉은 기 도는 고운 강자갈 길(두께 4cm), 창턱 아래 가장자리를 깎은 잔디와 벽돌 테. 소품의 +z 쪽이 집 벽(창). 상태: o.prints = false 이면 발자국이 없다(일요일 저녁).',
    build: (o = {}) => {
      const g = grp(); const W = 3.0, D = 1.2;
      // Reddish drive gravel in the lawn edging. Keep the shoe impressions
      // on their own planes so an earlier visit has no trace of them.
      const gv = tx('gravel', 512, 208, (x, w, h) => {
        const r=rnd(19),bed=x.createLinearGradient(0,0,0,h);
        for(const [v,c] of [[0,'#523a2a'],[.09,'#826046'],[.53,'#9c795a'],[.88,'#88694d'],[1,'#57402c']])bed.addColorStop(v,c);
        x.fillStyle=bed;x.fillRect(0,0,w,h);
        for(let j=0;j<4700;j++){
          const u=w*r(),v=h*r(),s=.4+2.7*r(),a=r()*Math.PI;
          const stone=(d,colour)=>{x.fillStyle=colour;x.beginPath();x.ellipse(u,v+d,s,s*.64,a,0,Math.PI*2);x.fill()};
          if(s>1.6)stone(.9,'#3c2a1f66');
          stone(0,['#89543d','#aa755b','#bea17a','#745944','#9c7556','#875c47'][Math.floor(6*r())]);
          if(s>1.9){x.fillStyle='#f1d5a966';x.fillRect(u-.6,v-.74,1.4,.7)}
        }
        const edge=x.createLinearGradient(0,0,0,h);
        for(const [v,c] of [[0,'#24190788'],[.09,'#24190700'],[.92,'#24190700'],[1,'#24190770']])edge.addColorStop(v,c);
        x.fillStyle=edge;x.fillRect(0,0,w,h);
      });
      gv.anisotropy=4;
      g.add(B(W, 0.04, D, C.gravel, 0, 0.02, 0, { t: 0.003 }));
      g.add(flat(W, D, tmat('gravel', gv,{color:0xbab1a8}), 0, 0.0405, 0));
      [-1, 1].forEach((s) => g.add(B(W, 0.05, 0.06, C.brickD, 0, 0.025, s * (D / 2 + 0.03), { t: 0.003 })));
      if (o.prints !== false) {
        const fp = tx('patent-print', 64, 160, (x, w, h) => {
          x.clearRect(0,0,w,h);
          // Narrow round toe, pinched waist, separate heel. Only the
          // impression is dark, with displaced gravel around the edge.
          x.fillStyle='#493120ef';x.strokeStyle='#c1996f';x.lineWidth=2;
          x.beginPath();x.moveTo(17,88);x.bezierCurveTo(14,76,5,63,8,37);
          x.bezierCurveTo(9,-8,55,-6,56,37);x.bezierCurveTo(59,59,51,75,48,97);
          x.quadraticCurveTo(31,89,17,95);x.closePath();x.fill();x.stroke();
          x.beginPath();x.moveTo(13,110);x.lineTo(51,110);x.lineTo(51,137);
          x.bezierCurveTo(50,163,14,163,13,137);x.closePath();x.fill();x.stroke();
          const r=rnd(84);x.fillStyle='#b4835399';
          for(let i=0;i<84;i++)x.fillRect(r()*w,r()*h,.6+r()*2,.9+r());
        });
        // +z is the threshold. The old line ran along the far side of
        // the wall, so none of its four impressions could be seen inside.
        [[-.38,-.43,-.39],[-.08,-.15,-.27],[-.18,.16,-.08],[.045,.437,.06]].forEach(([x,z,a])=>
          g.add(flat(.106,.27,amat('patent-print',fp),x,.042,z,{rz:PI+a})));
      }
      return g;
    },
  });

  R('banknote-bundle', {
    name: '소액권 지폐 묶음(1000파운드)', room: '서재', kind: 'hand', size: [0.21, 0.07, 0.13],
    desc: '원작 4장: 롤톱 책상 서류 속 "상당액의 지폐 묶음". 15장: 일주일 전 맨더슨의 요청으로 마로가 런던 은행에서 1000파운드를 소액권으로 인출해 왔다 → 맨더슨이 서류 지갑에 넣어 마로에게 건넨 "장물" → 마로가 책상에 되돌려 놓았다. 고증 추정: 1900년대 잉글랜드은행 5파운드권("white fiver", 흰 종이에 검은 인쇄, 19.5×12cm) 50장씩 띠지로 묶은 네 묶음, 하나는 고무줄 대신 붉은 끈.',
    build: () => {
      const g = grp();
      const note = card('fiver', 160, 100, '#f0ece0', [['Bank of England', 16, 22, 'italic bold', 'center', 92], ['Five', 22, 54, 'bold', 'center', 92], ['Pounds', 14, 76, 'italic', 'center', 92]], (x, w, h) => { x.fillStyle = '#1e1c1a'; x.font = 'bold 30px serif'; x.fillText('£5', 30, 50); x.strokeStyle = 'rgba(30,28,26,.5)'; x.strokeRect(4, 4, w - 8, h - 8); });
      [[0, 0, 0], [0.004, 0.018, 0.08], [-0.006, 0.036, -0.05], [0.006, 0.054, 0.03]].forEach(([x, y, ry], i) => {
        const p = grp(B(0.195, 0.017, 0.12, 0xe8e2d2, 0, 0.0085, 0, { t: 0.002 }));
        p.add(flat(0.19, 0.116, tmat('fiver', note), 0, 0.0172, 0));
        p.add(B(0.035, 0.019, 0.122, i === 3 ? 0x9a3a2e : 0xc8b890, 0.03, 0.0085, 0, { t: 0.001 }));
        p.position.set(x, y, 0); p.rotation.y = ry; g.add(p);
      });
      return g;
    },
  });

  R('diamond-bags', {
    name: '세팅 안 된 다이아몬드가 든 섀미가죽 주머니 둘', room: '서재', kind: 'hand', size: [0.17, 0.06, 0.1],
    desc: '원작 4장: 지폐 묶음과 함께 롤톱 책상에서 나온 세팅 안 된 다이아몬드 작은 주머니 둘 — 맨더슨이 최근 투기 삼아 시작한 "새 놀이". 15장: 손가락 아래서 작은 돌들이 움직였지만 마로는 열지 않았다. 다이아몬드 매입 자체가 마로를 파멸시킬 계획의 첫 수였다. 고증 추정: 누런 섀미가죽(wash-leather) 졸라매는 주머니(6×8cm) 둘, 가죽끈. 상태: o.open 이면 한 주머니가 열려 원석 몇 알이 쏟아져 있다.',
    build: (o = {}) => {
      const g = grp();
      [[-0.045, 0, 0.2], [0.045, 0.005, -0.3]].forEach(([x, z, ry], i) => {
        const b = grp(S(0.032, C.chamois, 0, 0.026, 0, { s: [1, 0.8, 0.8], t: 0.002 }));
        b.add(lathe([[0.016, 0], [0.01, 0.012], [0.018, 0.024]], C.chamois, 0, 0.048, 0, { seg: 10 }));
        b.add(tor(0.011, 0.002, 0x7a5a34, 0, 0.055, 0, { rx: PI / 2, ink: false, ts: 12 }));
        b.add(B(0.003, 0.002, 0.05, 0x7a5a34, 0.01, 0.004, 0.03, { ry: 0.6, ink: false }));
        b.position.set(x, 0, z); b.rotation.y = ry; g.add(b);
        if (o.open && i === 1) for (let k = 0; k < 6; k++) g.add(M(new THREE.OctahedronGeometry(0.0035 + (k % 3) * 0.001), 0xe8f0f4, 0.06 + (k % 3) * 0.01, 0.004, 0.03 + Math.floor(k / 3) * 0.012, { ink: false }));
      });
      return g;
    },
  });

  R('manderson-revolver', {
    name: '맨더슨의 리볼버(책상 서랍)', room: '서재', kind: 'hand', size: [0.17, 0.025, 0.11],
    desc: '원작 5장: 맨더슨도 마로 것과 똑같은 미국제 소형 리볼버를 서재 책상 위 서랍에 갖고 있었다 — 머치가 숨기려다 공개, 외투 주머니에 보관 중. 개머리에 각인이 없다(각인은 둘을 구별하라고 맨더슨이 제안한 것, 15장). 레드 헤링. 고증 추정: .32구경 중절식 해머리스 주머니 리볼버(길이 17cm), 니켈 도금, 경화고무 손잡이.',
    build: () => revolver({ initials: false }),
  });

  R('motor-greatcoat', {
    name: '탁자 끝에 던져 둔 맨더슨의 자동차 외투', room: '서재', kind: 'hand', size: [0.72, 0.28, 0.58],
    desc: '원작 4장: "맨더슨"은 평소처럼 현관에서 모자와 외투를 걸지 않고 외투(greatcoat)를 서재 탁자 끝에 던져 두었다 — 모자는 쓴 채였다. 15장: 8번 그린의 시신에서 열려 있던 무거운 외투를 마로가 가져온 것. 최종 행방은 원문에 없다(정독 노트 11-3). 고증 추정: 짙은 회갈색 두꺼운 멜턴 자동차 외투(motor-coat), 넓은 깃, 뿔 단추, 접어 던진 더미. 탁자 끝에 걸쳐 놓도록 앞쪽 끝이 아래로 처진다.',
    build: () => {
      const g = grp(); const col = 0x4a4238;
      g.add(ext(shape([[-0.34, -0.25], [0.3, -0.27], [0.34, 0.2], [0.1, 0.27], [-0.28, 0.24]]), 0.1, col, 0, 0.06, 0, { rx: -PI / 2, t: 0.005, bevel: 0.02 }));
      g.add(B(0.5, 0.06, 0.2, 0x3e382f, 0.02, 0.14, -0.08, { ry: 0.2, rz: 0.06, t: 0.004 }));
      g.add(Y(0.07, 0.075, 0.5, col, -0.08, 0.15, 0.12, { rz: PI / 2 + 0.2, seg: 12, t: 0.004 }));
      [0.0, 0.1].forEach((z) => g.add(Y(0.014, 0.014, 0.008, 0x2a2018, 0.15, 0.172, z, { ink: false })));
      g.add(ext(shape([[-0.12, 0], [0.12, 0], [0.08, 0.1], [-0.08, 0.1]]), 0.02, 0x3a342c, -0.05, 0.17, -0.18, { rx: -PI / 2 + 0.3, t: 0.003 }));
      return g;
    },
  });

  // ---------- 공용 빌더: 내리닫이 창(위 작은 칸 여섯 / 아래 통유리, 에드워드 시대 "퀸 앤" 형식) ----------
  // 벽 소품. 폭 w, 높이 h, 창턱 높이 sill. o.open(0~1): 아래 짝이 올라간 비율
  function sashWindow(w, h, sill, o = {}, col = C.paint) {
    const g = grp(); const half = h / 2;
    rim(g, w + 0.14, h + 0.12, 0.07, 0.1, col, 0, sill + h / 2, 0.05, { t: 0.004 });
    g.add(B(w + 0.2, 0.05, 0.22, col, 0, sill - 0.05, 0.11, { t: 0.003 }));
    // 위 짝(바깥쪽 레일, 고정)
    const up = grp(B(w, 0.05, 0.04, col, 0, half - 0.025, 0, { t: 0.002 }), B(w, 0.05, 0.04, col, 0, 0.025, 0, { t: 0.002 }));
    up.add(B(0.05, half, 0.04, col, -w / 2 + 0.025, half / 2, 0, { t: 0.002 }), B(0.05, half, 0.04, col, w / 2 - 0.025, half / 2, 0, { t: 0.002 }));
    up.add(M(new THREE.PlaneGeometry(w - 0.1, half - 0.1), GLASS, 0, half / 2, 0, { ink: false }));
    up.add(B(0.02, half - 0.1, 0.025, col, -w / 6 + 0.01, half / 2, 0, { ink: false }), B(0.02, half - 0.1, 0.025, col, w / 6 - 0.01, half / 2, 0, { ink: false }), B(w - 0.1, 0.02, 0.025, col, 0, half / 2, 0, { ink: false }));
    up.position.set(0, sill + half, 0.03); g.add(up);
    // 아래 짝(안쪽 레일, 올라감)
    const lo = grp(B(w, 0.07, 0.04, col, 0, 0.035, 0, { t: 0.002 }), B(w, 0.035, 0.04, col, 0, half - 0.0175, 0, { t: 0.002 }));
    lo.add(B(0.05, half, 0.04, col, -w / 2 + 0.025, half / 2, 0, { t: 0.002 }), B(0.05, half, 0.04, col, w / 2 - 0.025, half / 2, 0, { t: 0.002 }));
    lo.add(M(new THREE.PlaneGeometry(w - 0.1, half - 0.1), GLASS, 0, half / 2, 0, { ink: false }));
    [-1, 1].forEach((s) => lo.add(B(0.03, 0.012, 0.02, C.brass, s * w * 0.25, 0.05, 0.03, { ink: false })));
    lo.add(B(0.05, 0.012, 0.03, C.brass, 0, half - 0.02, 0.025, { ink: false }));
    lo.position.set(0, sill + (o.open || 0) * (half - 0.06), 0.075); g.add(lo);
    return g;
  }
  // ---------- 공용 빌더: 침실 문(네 판 문, 손가락 판, 붙박이 자물쇠와 열쇠) ----------
  function roomDoor(o = {}, col = C.paint, dw = 0.84, dh = 2.06) {
    const g = grp();
    rim(g, dw + 0.18, dh + 0.09, 0.09, 0.04, col, 0, (dh + 0.09) / 2, 0.02, { t: 0.003 });
    const lf = leaf(dw - 0.01, dh - 0.01, 0.045, col, [0.42, 0.58], 2);
    lf.add(B(0.07, 0.24, 0.004, C.brass, dw - 0.1, 1.2, 0.026, { ink: false }));
    lf.add(knob(dw - 0.08, 1.0, 0.045, C.brass, 0.022), B(0.06, 0.09, 0.006, C.brass, dw - 0.08, 0.92, 0.026, { ink: false }));
    lf.add(B(0.012, 0.024, 0.008, 0x0a0a0a, dw - 0.08, 0.905, 0.03, { ink: false }));
    if (o.key !== false) { lf.add(Y(0.006, 0.006, 0.045, C.iron, dw - 0.08, 0.905, 0.05, { rx: PI / 2, seg: 8, ink: false })); lf.add(tor(0.012, 0.003, C.iron, dw - 0.08, 0.905, 0.075, { ink: false, ts: 12 })); }
    [0.25, 1.75].forEach((y) => lf.add(B(0.02, 0.1, 0.05, C.brassD, 0.0, y, 0.0, { ink: false })));
    lf.position.set(-dw / 2, 0.005, 0.02); lf.rotation.y = -(o.open || 0) * 1.6; g.add(lf);
    return g;
  }

  // =====================================================================
  // 방 5. 현관 홀·계단·식료품실·마틴의 방 (하인 구역) — 1막 승
  // =====================================================================
  R('front-door-latch', {
    name: '현관문과 걸쇠 자물쇠', room: '현관 홀과 하인 구역', kind: 'wall', size: [1.42, 3.0, 0.14],
    desc: '원작 4장: 11시 30분 맨더슨이 위층으로 올라가는 소리를 듣고 마틴은 서재 창을 닫고 현관 자물쇠를 걸쇠로 잠갔다(slipped the lock). 아침에 모두 그대로였다. 마틴은 "맨더슨"이 현관으로 들어오는 소리를 못 들었다 — 현관으로 오면 홀 건너 식료품실의 마틴이 들었을 것(11장). 고증 추정: 1900년대 초 붉은 벽돌 별장의 짙은 녹색 칠 여섯 판 현관문(1.0×2.3m), 반원 채광창, 놋쇠 우편 투입구와 노커, 문 안쪽의 놋쇠 걸쇠 자물쇠(night-latch, 잠금 단추). 상태: o.latched 이면 걸쇠 단추가 내려가 잠긴 상태, o.open(0~1) 만큼 안으로 열린다.',
    build: (o = {}) => {
      const g = grp(); const dw = 1.0, dh = 2.3, col = 0x2e4434;
      rim(g, dw + 0.22, dh + 0.11, 0.11, 0.08, C.paint, 0, (dh + 0.11) / 2, 0.04, { t: 0.004 });
      const fan = new THREE.Shape(); fan.absarc(0, 0, 0.6, 0, PI, false); fan.lineTo(0.6, 0);
      g.add(ext(fan, 0.08, C.paint, 0, dh + 0.11 + 0.15, 0.04, { t: 0.004 }));
      const fg = new THREE.Shape(); fg.absarc(0, 0, 0.5, 0, PI, false); fg.lineTo(0.5, 0);
      g.add(M(new THREE.ShapeGeometry(fg, 16), GLASS, 0, dh + 0.11, 0.082, { ink: false }));
      for (let i = 1; i < 5; i++) { const a = i / 5 * PI; g.add(B(0.02, 0.5, 0.02, C.paint, Math.cos(a) * 0.25, dh + 0.11 + Math.sin(a) * 0.25, 0.085, { rz: a - PI / 2, ink: false })); }
      const lf = leaf(dw - 0.01, dh - 0.01, 0.055, col, [0.22, 0.4, 0.38], 2);
      lf.add(B(0.24, 0.05, 0.01, C.brass, dw / 2, 1.05, 0.034, { t: 0.002 }));
      lf.add(knob(dw - 0.1, 1.0, 0.05, C.brass, 0.03));
      // 안쪽 걸쇠 자물쇠(소품 앞면 = 홀 안쪽)
      lf.add(B(0.1, 0.08, 0.035, C.brassD, dw - 0.1, 1.25, 0.045, { t: 0.002 }), B(0.012, 0.03, 0.012, C.brass, dw - 0.13, 1.25 + (o.latched ? -0.012 : 0.012), 0.068, { ink: false }));
      lf.add(Y(0.012, 0.012, 0.03, C.brass, dw - 0.07, 1.25, 0.07, { rx: PI / 2, seg: 10, ink: false }));
      [0.3, 1.2, 2.05].forEach((y) => lf.add(B(0.022, 0.12, 0.055, C.brassD, 0.0, y, 0, { ink: false })));
      lf.position.set(-dw / 2, 0.005, 0.04); lf.rotation.y = -(o.open || 0) * 1.5; g.add(lf);
      g.add(B(dw + 0.12, 0.04, 0.14, 0x8a8478, 0, 0.02, 0.07, { t: 0.003 }));
      return g;
    },
  });

  R('hall-stand', {
    name: '현관 홀의 모자·외투 걸이(거울 달린 홀 스탠드)', room: '현관 홀과 하인 구역', kind: 'floor', size: [1.2, 2.21, 0.42],
    desc: '원작 4·15장: 맨더슨은 평소 현관 홀에서 모자와 외투를 걸고 들어왔다. 마로는 이 홀에서 외투를 입는 동안 맨더슨이 홀 건너 응접실로 가는 것을 보았다. 분홍 테이프를 단 서류 지갑 열쇠는 맨더슨이 이 홀에 걸린 마로 외투의 왼쪽 옆주머니에 몰래 넣었을 수 있다(15장). 고증 추정: 1900년대 참나무 홀 스탠드(폭 1.2m, 높이 2.2m) — 가운데 비스듬히 깎은 거울, 놋쇠 모자 고리 여섯, 아래 우산꽂이와 무쇠 물받이, 장갑 서랍. 상태: o.coat 이면 마로의 외투가 걸려 있다(일요일 밤 9시 반).',
    build: (o = {}) => {
      const g = grp(); const W = 1.2, H = 2.2, col = C.oakL;
      [-1, 1].forEach((s) => { g.add(B(0.07, H, 0.07, col, s * (W / 2 - 0.035), H / 2, -0.15, { t: 0.004 })); g.add(B(0.06, 0.7, 0.06, col, s * (W / 2 - 0.035), 0.35, 0.16, { t: 0.003 })); });
      g.add(B(W, 0.9, 0.04, col, 0, 1.45, -0.17, { t: 0.004 }));
      g.add(B(0.56, 0.62, 0.01, 0, 0, 1.45, -0.145, { mat: MIRROR, t: 0.002 }));
      rim(g, 0.62, 0.68, 0.04, 0.03, C.oak, 0, 1.45, -0.135, { t: 0.002 });
      g.add(ext(shape([[-0.6, 0], [0.6, 0], [0.4, 0.14], [0, 0.2], [-0.4, 0.14]]), 0.04, col, 0, H - 0.08, -0.17, { t: 0.003 }));
      for (let i = 0; i < 6; i++) { const x = -0.5 + i * 0.2; g.add(Y(0.008, 0.008, 0.1, C.brass, x, 1.95, -0.1, { rx: PI / 2 - 0.4, seg: 8, ink: false })); g.add(S(0.014, C.brass, x, 1.99, -0.05, { ink: false })); }
      g.add(B(W - 0.1, 0.12, 0.3, col, 0, 0.82, 0.0, { t: 0.004 }));
      drawer(g, 0.5, 0.08, 0, 0.82, 0.16, C.oak, C.brass);
      g.add(B(W - 0.1, 0.04, 0.3, col, 0, 0.62, 0.02, { t: 0.003 }));
      g.add(B(W - 0.1, 0.04, 0.3, C.iron, 0, 0.04, 0.02, { t: 0.003 }));
      for (let i = 0; i < 3; i++) g.add(tor(0.07, 0.01, col, -0.35 + i * 0.35, 0.62, 0.05, { rx: PI / 2, ts: 16 }));
      g.add(Y(0.012, 0.03, 0.86, 0x1e1e20, -0.35, 0.47, 0.05, { seg: 8 }), Y(0.01, 0.01, 0.9, 0x6a4a2a, 0.0, 0.47, 0.05, { seg: 8 }));
      if (o.coat) {
        const ct = grp(B(0.46, 1.0, 0.18, 0x3a3a3e, 0, -0.5, 0, { t: 0.004 }));
        [-1, 1].forEach((s) => ct.add(Y(0.07, 0.08, 0.75, 0x3a3a3e, s * 0.24, -0.42, 0.0, { rz: s * 0.06, seg: 10 })));
        ct.add(B(0.14, 0.02, 0.1, 0x2e2e32, 0.2, -0.72, 0.1, { t: 0.002 }));
        ct.position.set(0.3, 1.97, 0.02); g.add(ct);
      }
      return g;
    },
  });

  R('creaking-staircase', {
    name: '삐걱거리는 유일한 계단(첫 판과 층계참)', room: '현관 홀과 하인 구역', kind: 'floor', size: [1.2, 2.72, 3.36],
    desc: '원작 5장: 서재 문 바깥의 계단. 트렌트가 벽에 붙어 조심스레 발을 디뎌도 "매우 잘 들리는 삐걱 소리"가 연달아 났다. 침실 층에서 내려오는 유일한 계단이라, 12시 30분까지 깨어 있던 마틴이 사실상 보초를 선 셈 — 그래서 위장자는 발코니로 나갔다(11장). 계단 중간 작은 층계참에 마틴의 방이 있다. 고증 추정: 소나무 계단 10단(챌판 0.175, 디딤판 0.26, 폭 0.95m)과 1.0×1.0m 층계참, 가운데 깐 진홍 카펫 러너와 놋쇠 계단 막대, 돌림 난간살과 마호가니 손잡이, 아래 기둥. 앞면(+z)이 맨 아랫단, −z로 오른다. 상태: o.creak 이면 삐걱이는 디딤판(3·5·6·8·9단)이 닳은 색으로 표시된다(게임 소리 퍼즐 힌트).',
    build: (o = {}) => {
      const g = grp(); const n = 10, rise = 0.175, run = 0.26, W = 0.95, L = (n - 1) * run, land = 1.0;
      const creak = [3, 5, 6, 8, 9];
      const z0 = (L + land) / 2;
      for (let i = 0; i < n - 1; i++) {
        const top = (i + 1) * rise, zc = z0 - run / 2 - i * run;
        g.add(B(W, top, run, C.pine, 0, top / 2, zc, { t: 0.004 }));
        g.add(B(0.5, 0.008, run + 0.005, o.creak && creak.includes(i + 1) ? 0x8a3a30 : 0x6e2a26, 0, top + 0.004, zc + 0.002, { ink: false }));
        g.add(Y(0.006, 0.006, 0.56, C.brass, 0, top + 0.012, zc - run / 2 + 0.02, { rz: PI / 2, seg: 6, ink: false }));
      }
      const lt = n * rise;
      g.add(B(W, lt, land, C.pine, 0, lt / 2, z0 - L - land / 2, { t: 0.004 }));
      g.add(B(0.85, 0.008, 0.9, 0x6e2a26, 0, lt + 0.004, z0 - L - land / 2, { ink: false }));
      const ang = Math.atan2((n - 1) * rise, L), len = Math.hypot((n - 1) * rise, L);
      const sx = W / 2 + 0.05;
      g.add(B(0.05, 0.25, len + 0.05, C.pineD, sx, (n - 1) * rise / 2 + 0.12, z0 - L / 2, { rx: ang, t: 0.004 }));
      for (let i = 0; i < n - 1; i++) { const top = (i + 1) * rise, zc = z0 - run / 2 - i * run; g.add(lathe([[0.015, 0], [0.022, 0.04], [0.013, 0.12], [0.022, 0.45], [0.014, 0.75], [0.016, 0.8]], C.paint, sx, top, zc, { seg: 8 })); }
      g.add(B(0.06, 0.05, len + 0.12, C.mah, sx, (n - 1) * rise / 2 + 0.9, z0 - L / 2, { rx: ang, t: 0.004 }));
      g.add(B(0.1, 1.05, 0.1, C.paint, sx, 0.525 + rise, z0 - run / 2, { t: 0.004 }), S(0.06, C.mah, sx, 1.11 + rise, z0 - run / 2));
      g.add(B(0.1, 0.95, 0.1, C.paint, sx, lt + 0.475, z0 - L - 0.05, { t: 0.004 }));
      g.add(B(0.05, 0.05, land - 0.1, C.mah, sx, lt + 0.9, z0 - L - land / 2, { t: 0.003 }));
      for (let i = 0; i < 4; i++) g.add(lathe([[0.015, 0], [0.022, 0.04], [0.013, 0.12], [0.022, 0.45], [0.014, 0.75], [0.016, 0.88]], C.paint, sx, lt, z0 - L - 0.2 - i * 0.22, { seg: 8 }));
      return g;
    },
  });

  R('martin-iron-bed', {
    name: '마틴의 방 쇠 침대와 읽던 책', room: '현관 홀과 하인 구역', kind: 'floor', size: [0.98, 1.06, 1.96],
    desc: '원작 4·5장: 계단 중간 층계참의 마틴 방 — 작고 네모나고 깨끗하고 평범한 방, 하인 중 유일하게 따로. 바다 근처에서 잠 못 자는 마틴은 자정 무렵까지 침대에서 책을 읽고 창은 밤에 늘 열어 둔다. 그 창이 헛간을 거의 정면으로 마주보는데도 총성을 듣지 못했다(11장의 첫 이상점). 고증 추정: 검은 칠 쇠 침대(0.9×1.9m)와 놋쇠 꼭지, 흰 누빔 덮개, 베개 옆에 펼쳐 엎어 둔 책과 촛대(하인 방에는 전등 대신 초).',
    build: () => {
      const g = grp(); const W = 0.9, L = 1.9;
      g.add(B(W, 0.18, L, C.linen, 0, 0.48, 0, { t: 0.004 }));
      g.add(B(W + 0.04, 0.12, L - 0.1, 0xf2eee4, 0, 0.6, 0.04, { t: 0.003 }));
      g.add(B(0.6, 0.1, 0.32, C.white, 0, 0.7, -L / 2 + 0.22, { t: 0.003 }));
      [-1, 1].forEach((e) => {
        const z = e * (L / 2 + 0.01), hh = e < 0 ? 1.05 : 0.85;
        [-1, 1].forEach((s) => { g.add(Y(0.016, 0.016, hh, C.iron, s * (W / 2 + 0.01), hh / 2, z, { seg: 8 })); g.add(S(0.025, C.brass, s * (W / 2 + 0.01), hh + 0.02, z)); });
        [hh - 0.04, 0.55].forEach((y) => g.add(Y(0.012, 0.012, W, C.iron, 0, y, z, { rz: PI / 2, seg: 8 })));
        for (let i = 1; i < 6; i++) g.add(Y(0.007, 0.007, hh - 0.6, C.iron, -W / 2 + i * W / 6, 0.55 + (hh - 0.6) / 2, z, { seg: 6, ink: false }));
      });
      [-1, 1].forEach((s) => g.add(B(0.03, 0.04, L, C.iron, s * (W / 2 + 0.01), 0.4, 0, { t: 0.002 })));
      const pg = card('martin-book', 96, 64, '#eee6d0', [], (x, w, h) => { x.fillStyle = 'rgba(30,28,26,.5)'; for (let i = 0; i < 8; i++) { x.fillRect(6, 8 + i * 6, 38, 2); x.fillRect(52, 8 + i * 6, 38, 2); } });
      const bk = grp(B(0.15, 0.015, 0.11, 0x4a2a22, 0, 0.0075, 0, { t: 0.002 }), flat(0.14, 0.1, tmat('martin-book', pg), 0, 0.016, 0));
      bk.position.set(0.18, 0.66, -0.4); bk.rotation.y = 0.4; g.add(bk);
      return g;
    },
  });

  R('martin-sash-window', {
    name: '마틴 방의 밤새 열어 둔 창', room: '현관 홀과 하인 구역', kind: 'wall', size: [0.92, 1.66, 0.22],
    desc: '원작 4·11장: 마틴은 창문을 밤에 늘 열어 두고, 그의 방 창은 헛간을 거의 정면으로 마주본다 — 잠귀 밝은 사람이 그 거리에서 총성을 못 들었다면 총격은 집에서 먼 곳에서였다(1차 해답의 출발점). 고증 추정: 층계참 하인 방의 작은 흰 칠 내리닫이 창(0.8×1.5m, 창턱 0.85m), 위 짝 여섯 칸. 상태: o.open(0~1, 기본 0.5) 만큼 아래 짝이 올라가 있다.',
    build: (o = {}) => sashWindow(0.8, 1.5, 0.85, { open: o.open === undefined ? 0.5 : o.open }),
  });

  R('bell-indicator-board', {
    name: '식료품실의 전기 벨 표시판', room: '현관 홀과 하인 구역', kind: 'wall', size: [0.62, 0.61, 0.11],
    desc: '원작 4장: 11시 15분 서재에서 벨이 울렸고 마틴이 가 보니 "맨더슨"이 책상에서 전화를 귀에 대고 있었다. 맨더슨은 시중받는 걸 싫어해 식후엔 부르기 전에 오지 말라고 했다. 고증 추정: 1900년대 영국 저택의 마호가니 유리 상자 전기 벨 표시판(62×50cm) — 방 이름 창마다 붉은 별표 깃발이 떨어지는 방식, 위에 종. 높이 2.1m에 건다. 상태: o.drop = 방 이름(기본 "LIBRARY") 이면 그 칸의 깃발이 떨어져 보인다, "" 이면 모두 접힘.',
    build: (o = {}) => {
      const g = grp(); const cy = 2.1; const drop = o.drop === undefined ? 'LIBRARY' : o.drop;
      g.add(B(0.62, 0.42, 0.08, C.mah, 0, cy, 0.04, { t: 0.004 }));
      g.add(ext(shape([[-0.31, 0], [0.31, 0], [0.2, 0.06], [-0.2, 0.06]]), 0.08, C.mahL, 0, cy + 0.24, 0.04, { t: 0.003 }));
      const names = ['LIBRARY', 'DRAWING RM.', 'MORNING RM.', 'DINING RM.', 'FRONT DOOR', 'BEDROOM 1', 'BEDROOM 2', 'BEDROOM 3'];
      names.forEach((nm, i) => {
        const cx = -0.21 + (i % 4) * 0.14, yy = cy + 0.08 - Math.floor(i / 4) * 0.18;
        const lab = card('bell-' + i, 96, 24, '#1e1c1a', [[nm, 11, 12, 'bold', 'center', 48, '#e8e0cc']]);
        g.add(plane(0.12, 0.03, tmat('bell-' + i, lab), cx, yy + 0.05, 0.082));
        g.add(B(0.11, 0.1, 0.004, 0xe8e2d2, cx, yy - 0.02, 0.081, { ink: false }));
        const down = nm === drop;
        g.add(ext(shape([[0, 0.03], [0.009, 0.009], [0.03, 0.009], [0.012, -0.004], [0.019, -0.026], [0, -0.012], [-0.019, -0.026], [-0.012, -0.004], [-0.03, 0.009], [-0.009, 0.009]]), 0.003, down ? 0xb8382c : 0xd8d0c0, cx, yy - (down ? 0.03 : 0.0), 0.086, { ink: false }));
      });
      g.add(M(new THREE.PlaneGeometry(0.58, 0.38), GLASS, 0, cy, 0.09, { ink: false }));
      g.add(lathe([[0.0, 0], [0.04, 0.0], [0.045, 0.03], [0.0, 0.05]], C.brass, 0, cy - 0.29, 0.06, { rx: PI / 2 }));
      return g;
    },
  });

  R('butler-pantry-sink', {
    name: '식료품실 개수대와 그릇장', room: '현관 홀과 하인 구역', kind: 'floor', size: [1.8, 1.93, 0.62],
    desc: '원작 4장: 집사 마틴이 문을 반쯤 열어 두고 책을 읽으며 대기하던 식료품실(pantry), 현관 홀 바로 건너편. 저녁 식사 후 과수원 길에서 뒷문으로 들어오던 맨더슨과 마로의 대화 "If Harris is there, every minute is of importance… And not a word to a soul."가 이 창 앞에서 들렸다. 고증 추정: 1900년대 집사 식료품실의 납을 댄 티크 개수대(은그릇이 상하지 않게), 놋쇠 수도꼭지, 아래 찬장문, 위 접시 건조대와 은그릇 선반. 소품의 앞(+z)이 방 안.',
    build: () => {
      const g = grp(); const W = 1.8, D = 0.6, top = 0.88;
      g.add(B(W, top - 0.08, D - 0.04, C.paintD, 0, (top - 0.08) / 2 + 0.08, -0.01, { t: 0.004 }));
      g.add(B(W, 0.08, D - 0.1, 0x3a3a38, 0, 0.04, -0.03, { t: 0.003 }));
      [-1, 0, 1].forEach((i) => { g.add(B(0.56, 0.62, 0.02, C.paint, i * 0.6, 0.44, D / 2 - 0.02, { t: 0.003 })); g.add(knob(i * 0.6 + 0.22, 0.6, D / 2 + 0.0, C.brassD, 0.012)); });
      g.add(B(W, 0.05, D, C.teak || 0x6a4428, 0, top - 0.025, 0, { t: 0.004 }));
      g.add(B(0.7, 0.18, 0.46, 0x6a4428, -0.35, top - 0.06, 0.02, { t: 0.004 }));
      g.add(B(0.62, 0.02, 0.38, C.lead, -0.35, top + 0.0, 0.02, { ink: false }));
      g.add(Y(0.012, 0.012, 0.22, C.brass, -0.35, top + 0.14, -0.24, { seg: 8 }), Y(0.01, 0.008, 0.12, C.brass, -0.35, top + 0.24, -0.18, { rx: PI / 2 - 0.4, seg: 8 }));
      g.add(Y(0.02, 0.02, 0.02, C.brass, -0.35, top + 0.26, -0.24, { seg: 8 }));
      // 위 선반과 접시 건조대
      [-1, 1].forEach((s) => g.add(B(0.03, 0.8, 0.26, C.paint, s * (W / 2 - 0.015), 1.53, -D / 2 + 0.13, { t: 0.003 })));
      g.add(B(W, 0.03, 0.28, C.paint, 0, 1.92, -D / 2 + 0.14, { t: 0.003 }), B(W, 0.025, 0.26, C.paint, 0, 1.55, -D / 2 + 0.13, { t: 0.003 }));
      for (let i = 0; i < 9; i++) g.add(Y(0.006, 0.006, 0.34, C.paint, -0.8 + i * 0.07, 1.32, -D / 2 + 0.18, { seg: 6, ink: false }));
      for (let i = 0; i < 6; i++) g.add(Y(0.11, 0.11, 0.012, C.porc, -0.78 + i * 0.07 + 0.035, 1.3, -D / 2 + 0.16, { rz: PI / 2, rx: 0, seg: 18 }));
      [0.2, 0.4, 0.6].forEach((x, i) => g.add(lathe([[0.03, 0], [0.04, 0.02], [0.04, 0.12], [0.02, 0.16]], C.silver, x, 1.57, -D / 2 + 0.12, { seg: 12 })));
      g.add(B(0.3, 0.012, 0.2, C.linen, 0.55, top + 0.006, 0.05, { ry: 0.3, ink: false }));
      return g;
    },
  });

  R('windsor-chair', {
    name: '마틴의 윈저 의자(펼친 책)', room: '현관 홀과 하인 구역', kind: 'floor', size: [0.56, 0.94, 0.5],
    desc: '원작 4장: 마틴은 식료품실 문을 반쯤 열고 책을 읽으며 12시 30분까지 전화 메시지를 기다렸다(전화는 오지 않았다). 귀가 아주 밝다고 자부한다 — "I may say I am peculiarly quick of hearing, sir." 고증 추정: 느릅나무 안장 좌판의 너도밤나무 윈저 의자(등받이 살과 가운데 투각 판), 좌판 위에 엎어 둔 책. 상태: o.book = false 이면 책을 치운다.',
    build: (o = {}) => {
      const g = grp(); const col = 0x8a6a42;
      g.add(ext(shape([[-0.24, -0.2], [0.24, -0.2], [0.26, 0.16], [0, 0.22], [-0.26, 0.16]]), 0.045, col, 0, 0.44, 0, { rx: -PI / 2, t: 0.004 }));
      [[-0.2, 0.15, 0.15], [0.2, 0.15, -0.15], [-0.2, -0.16, 0.12], [0.2, -0.16, -0.12]].forEach(([a, b, r]) => g.add(Y(0.018, 0.022, 0.45, col, a, 0.21, b, { rz: r, seg: 8 })));
      g.add(Y(0.01, 0.01, 0.4, col, 0, 0.14, 0, { rz: PI / 2, seg: 6 }));
      g.add(tor(0.25, 0.02, col, 0, 0.66, -0.06, { arc: PI, rx: PI / 2 - 0.15, rz: PI, ts: 18 }));
      for (let i = 0; i < 6; i++) { const a = PI * 0.12 + i * PI * 0.76 / 5; g.add(Y(0.008, 0.008, 0.46, col, Math.cos(a) * 0.23, 0.68, -Math.sin(a) * 0.16 - 0.03, { seg: 6, rx: -0.15 })); }
      g.add(B(0.1, 0.36, 0.015, col, 0, 0.68, -0.2, { rx: -0.15, t: 0.002 }));
      if (o.book !== false) { g.add(B(0.14, 0.03, 0.2, 0x2f3a4a, 0.02, 0.48, 0.03, { ry: 0.3, rz: 0.1, t: 0.002 })); }
      return g;
    },
  });

  // =====================================================================
  // 방 6. 응접실(drawing-room) — 1막 승 / 2막 회상
  // =====================================================================
  R('escritoire', {
    name: '메이블의 사무용 책상(escritoire)', room: '응접실', kind: 'floor', size: [0.8, 1.06, 0.48],
    desc: '원작 7·15장: 일요일 밤 드라이브 직전 맨더슨이 응접실에 와서 "내일까지 빌려 줄 지폐나 금화가 있느냐"고 물었다 — 늘 지갑에 100파운드쯤 지니는 사람이. 메이블은 escritoire의 자물쇠를 열고 가진 것 전부(거의 30파운드)를 주었다: "I have not quite thirty pounds here. Will that be enough?" 13장: 1년 동안 트렌트의 원고를 봉인한 채 이 책상의 잠긴 서랍에 보관했다(햄스테드에도 같은 책상). 고증 추정: 셰라턴 리바이벌 새틴우드 띠를 두른 마호가니 경사판 책상(76×45cm, 높이 1.05m), 서랍 셋, 열쇠 구멍 판, 뾰족한 다리. 상태: o.open 이면 경사판이 내려와 비둘기집과 동전 지갑이 보인다, o.drawer 이면 맨 위 서랍이 열려 봉인한 긴 봉투가 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.76, D = 0.45, col = C.mah, band = 0xc8a86a;
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(ext(shape([[-0.02, 0], [0.02, 0], [0.012, 0.2], [-0.012, 0.2]]), 0.03, col, a * (W / 2 - 0.03), 0.1, b * (D / 2 - 0.03), { t: 0.002 }))));
      g.add(B(W, 0.58, D, col, 0, 0.49, 0, { t: 0.005 }));
      for (let i = 0; i < 3; i++) {
        const op = o.drawer && i === 0 ? 0.25 : 0;
        drawer(g, W - 0.06, 0.15, 0, 0.71 - i * 0.18, D / 2 + 0.01 + op, col);
        g.add(B(W - 0.08, 0.004, 0.004, band, 0, 0.71 - i * 0.18 + 0.065, D / 2 + 0.022 + op, { ink: false }));
        if (op) { g.add(B(W - 0.1, 0.1, D - 0.1, C.mahD, 0, 0.7, D / 2 - 0.15 + op, { t: 0.002 })); g.add(B(0.3, 0.012, 0.14, C.paperY, 0, 0.76, D / 2 - 0.1 + op, { t: 0.002 })); g.add(Y(0.012, 0.012, 0.004, 0x8a2a22, 0, 0.768, D / 2 - 0.1 + op, { ink: false })); }
      }
      const fall = 0.42, ang = Math.atan2(0.26, D - 0.2);
      g.add(B(W, 0.26, 0.2, col, 0, 0.91, -D / 2 + 0.1, { t: 0.004 }));
      g.add(B(W, 0.03, 0.22, col, 0, 1.045, -D / 2 + 0.11, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(ext(shape([[0, 0], [D - 0.2, 0], [0, 0.26]]), 0.02, col, s * (W / 2 - 0.01), 0.78 + 0.13, -D / 2 + 0.2 + (D - 0.2) / 2 - 0.08, { ry: -PI / 2 })));
      const fb = grp(B(W - 0.04, fall, 0.022, col, 0, fall / 2, 0, { t: 0.003 }));
      fb.add(B(W - 0.1, fall - 0.06, 0.004, band, 0, fall / 2, 0.012, { ink: false }), B(W - 0.14, fall - 0.1, 0.004, col, 0, fall / 2, 0.014, { ink: false }));
      fb.add(B(0.02, 0.03, 0.006, C.brass, 0, fall - 0.06, 0.016, { ink: false }));
      fb.position.set(0, 0.785, D / 2 - 0.01);
      fb.rotation.x = o.open ? PI / 2 : -(PI / 2 - ang);
      g.add(fb);
      if (o.open) {
        for (let i = 0; i < 6; i++) g.add(B(0.008, 0.14, 0.15, col, -0.3 + i * 0.12, 0.86, -D / 2 + 0.12, { ink: false }));
        g.add(B(W - 0.06, 0.008, 0.15, col, 0, 0.93, -D / 2 + 0.12, { ink: false }));
        g.add(S(0.028, 0x4a2a3a, 0.12, 0.81, 0.0, { s: [1.2, 0.5, 0.8] }));
        for (let i = 0; i < 4; i++) g.add(Y(0.011, 0.011, 0.002, C.gold, 0.05 + i * 0.025, 0.8, 0.07, { ink: false, seg: 12 }));
      }
      return g;
    },
  });

  R('silk-curtain-window', {
    name: '응접실의 열린 창과 얇은 비단 커튼', room: '응접실', kind: 'wall', size: [2.08, 2.72, 0.25],
    desc: '원작 15장: 마로가 집 앞 잔디에서 담배를 피우며 서성일 때, 열린 응접실 창의 얇은 비단 커튼에 escritoire 앞에 선 메이블의 그림자가 비쳤고, 맨더슨의 목소리가 들렸다 — "Marlowe has persuaded me to go for a moonlight run in the car. He is very urgent about it." 4년 만에 처음 듣는 맨더슨의 노골적인 거짓말. 고증 추정: 1.3×2.0m 내리닫이 창(창턱 0.55m), 크림빛 얇은 실크 커튼을 친 상태, 놋쇠 커튼 봉. 상태: o.open(0~1, 기본 0.6) 아래 짝이 올라간 정도, o.shadow 이면 커튼에 안쪽 등불을 받은 여인의 그림자가 비친다(2막 회상).',
    build: (o = {}) => {
      const g = sashWindow(1.3, 2.0, 0.55, { open: o.open === undefined ? 0.6 : o.open });
      const ct = tx('silk-' + (o.shadow ? 's' : 'n'), 128, 256, (x, w, h) => {
        x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 14; i++) { x.fillStyle = i % 2 ? 'rgba(160,140,100,.16)' : 'rgba(255,250,230,.2)'; x.fillRect(i * 9.2, 0, 5, h); }
        if (o.shadow) {
          x.fillStyle = 'rgba(70,58,44,.55)';
          x.beginPath(); x.ellipse(70, 70, 11, 14, 0, 0, 7); x.fill();
          x.beginPath(); x.moveTo(58, 86); x.lineTo(84, 86); x.lineTo(92, 150); x.lineTo(100, 250); x.lineTo(40, 250); x.lineTo(50, 150); x.fill();
          x.beginPath(); x.moveTo(82, 100); x.lineTo(112, 140); x.lineTo(106, 146); x.lineTo(78, 116); x.fill();
        }
      });
      const cm = tmat('silk-' + (o.shadow ? 's' : 'n'), ct, { transparent: true, opacity: 0.85, side: THREE.DoubleSide });
      [-1, 1].forEach((s) => {
        const cg = grp(plane(0.85, 2.3, cm, 0, 0, 0));
        for (let i = 0; i < 5; i++) cg.add(B(0.02, 2.3, 0.03, 0xdccfae, -0.38 + i * 0.19, 0, 0.0, { ink: false }));
        cg.position.set(s * 0.43, 1.66, 0.2); g.add(cg);
      });
      g.add(Y(0.014, 0.014, 2.0, C.brass, 0, 2.83, 0.2, { rz: PI / 2, seg: 8, t: 0.002 }));
      [-1, 1].forEach((s) => g.add(S(0.03, C.brass, s * 1.0, 2.83, 0.2)));
      return g;
    },
  });

  R('banker-paper-bag', {
    name: '금화와 지폐를 넣은 은행 종이봉투', room: '응접실', kind: 'hand', size: [0.14, 0.05, 0.11],
    desc: '원작 15장: 맨더슨은 메이블에게서 받은 30파운드를 은행 종이봉투(banker\'s paper bag)에 금화와 지폐째 넣어 마로에게 주었다 — "There\'s more than you\'ll want there." 함정의 실수 하나: 자기 주머니 지갑까지 미리 장물 꾸러미에 넣어 버려서 경비를 줄 돈이 없었다. 1차 해답이 설명하지 못한 "맞지 않는 조각". 고증 추정: 누런 은행 종이봉투(14×9cm), 접힌 입구로 소버린 금화와 접은 5파운드권이 보인다. 상태: o.open 이면 금화 몇 닢이 쏟아져 있다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.14, 0.03, 0.09, C.kraft, 0, 0.015, 0, { t: 0.002 }));
      g.add(B(0.14, 0.012, 0.04, 0xa07a4a, 0, 0.034, -0.03, { rx: -0.3, t: 0.002 }));
      g.add(B(0.06, 0.004, 0.03, 0xf0ece0, 0.02, 0.034, 0.02, { ry: 0.2, ink: false }));
      const n = o.open ? 6 : 2;
      for (let i = 0; i < n; i++) g.add(Y(0.011, 0.011, 0.0015, C.gold, -0.04 + (i % 3) * 0.024, 0.001 + Math.floor(i / 3) * 0.0016, 0.05 + (i % 2) * 0.008, { seg: 14, t: 0.0008 }));
      return g;
    },
  });

  R('drawing-room-settee', {
    name: '응접실 소파(줄무늬 비단)', room: '응접실', kind: 'floor', size: [1.7, 0.94, 0.72],
    desc: '원작 4장: 맨더슨은 올해 들어 응접실에 들어간 적이 없었다 — 부부 사이의 거리. 응접실은 메이블의 방이다. 고증 추정: 1900년대 셰라턴 리바이벌 마호가니 틀 소파(폭 1.7m), 연금빛 줄무늬 비단 덮개, 가는 돌림 다리 여섯, 등받이 위 가는 레일.',
    build: () => {
      const g = grp(); const W = 1.7, D = 0.7, col = C.mah;
      const st = tx('stripe-silk', 64, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#d8c89a' : '#c4b07a'; x.fillRect(i * 8, 0, 8, h); } });
      const sm = tmat('stripe-silk', st);
      g.add(M(new THREE.BoxGeometry(W - 0.08, 0.16, D - 0.1), sm, 0, 0.44, 0.02, { t: 0.004 }));
      g.add(M(new THREE.BoxGeometry(W - 0.12, 0.42, 0.08), sm, 0, 0.7, -D / 2 + 0.08, { t: 0.004 }));
      g.add(B(W, 0.06, D, col, 0, 0.33, 0, { t: 0.004 }));
      g.add(B(W, 0.04, 0.06, col, 0, 0.92, -D / 2 + 0.06, { t: 0.003 }));
      [-1, 1].forEach((s) => { g.add(M(new THREE.BoxGeometry(0.08, 0.26, D - 0.12), sm, s * (W / 2 - 0.06), 0.62, 0.02, { t: 0.003 })); g.add(B(0.06, 0.05, D - 0.08, col, s * (W / 2 - 0.05), 0.77, 0.02, { t: 0.003 })); g.add(B(0.05, 0.6, 0.05, col, s * (W / 2 - 0.03), 0.62, -D / 2 + 0.05, { t: 0.003 })); });
      [-1, 0, 1].forEach((i) => [-1, 1].forEach((s) => g.add(lathe([[0.02, 0], [0.028, 0.05], [0.02, 0.15], [0.03, 0.27], [0.03, 0.31]], col, i * (W / 2 - 0.06), 0, s * (D / 2 - 0.05), { seg: 10 }))));
      return g;
    },
  });

  R('standard-lamp', {
    name: '술 달린 비단 갓의 전기 스탠드 등', room: '응접실', kind: 'floor', size: [0.56, 1.66, 0.56],
    desc: '고증 추정: 응접실 escritoire 옆의 놋쇠 전기 스탠드 등 — 이 불빛을 받은 메이블의 그림자가 열린 창의 비단 커튼에 비쳤다(15장 회상). 같은 형식을 12번 방 햄스테드 응접실의 독서등(13장)으로도 쓴다. 1900년대 놋쇠 받침 세 발, 가는 기둥, 연노랑 비단 갓과 구슬 술, 천 감은 전선. 상태: o.lit(기본 켜짐) 이면 갓 안이 밝다.',
    build: (o = {}) => {
      const g = grp(); const lit = o.lit !== false;
      [0, 1, 2].forEach((i) => { const a = i / 3 * PI * 2; g.add(B(0.04, 0.03, 0.2, C.brass, Math.sin(a) * 0.09, 0.03, Math.cos(a) * 0.09, { ry: a, t: 0.002 })); g.add(S(0.022, C.brass, Math.sin(a) * 0.18, 0.02, Math.cos(a) * 0.18)); });
      g.add(lathe([[0.06, 0], [0.05, 0.05], [0.02, 0.09], [0.014, 0.12]], C.brass, 0, 0.03, 0, { seg: 14 }));
      g.add(Y(0.012, 0.012, 1.18, C.brass, 0, 0.74, 0, { seg: 10 }));
      g.add(S(0.025, C.brass, 0, 0.8, 0));
      g.add(lathe([[0.28, 0], [0.26, 0.04], [0.16, 0.24], [0.1, 0.26]], T.mat(0xe8d49a, lit ? { emissive: 0x6a5420 } : undefined), 0, 1.36, 0, { seg: 20 }));
      for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; g.add(B(0.006, 0.04, 0.006, 0xc8a85a, Math.sin(a) * 0.275, 1.34, Math.cos(a) * 0.275, { ink: false })); }
      if (lit) g.add(T.glow(0xfff0c0, 0.06, 0.08, 0.06, 0, 1.42, 0));
      g.add(Y(0.004, 0.004, 0.26, 0x5a4a3a, 0.06, 0.02, 0.14, { rx: PI / 2, seg: 6, ink: false }));
      return g;
    },
  });

  // ---------- 지문 텍스처(9장: 검지 단일 나선형 와상문·대칭 삼각주, 중지 단순 제상문·staple core·융선 15, 분기와 작은 흉터) ----------
  function printTex(kind, ink = 'rgba(70,70,70,.9)', key) {
    return tx('fp-' + kind + '-' + (key || ink), 96, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.strokeStyle = ink; x.lineWidth = 2.2;
      x.save(); x.beginPath(); x.ellipse(48, 64, 40, 56, 0, 0, 7); x.clip();
      if (kind === 'whorl') {
        for (let i = 0; i < 14; i++) { x.beginPath(); for (let a = 0; a < PI * 2.02; a += 0.12) { const r = 3 + i * 3.4 + a * 0.5; x.lineTo(48 + Math.cos(a) * r * 0.85, 60 + Math.sin(a) * r * 1.1); } x.stroke(); }
      } else if (kind === 'loop') {
        for (let i = 0; i < 15; i++) { x.beginPath(); const r = 4 + i * 3.2; x.moveTo(20 - i * 1.5, 128); x.lineTo(30 - i, 70); x.arc(46, 62, r * 0.6, PI, 0, false); x.lineTo(62 + i * 0.5, 128); x.stroke(); }
        x.beginPath(); x.moveTo(42, 66); x.lineTo(42, 76); x.moveTo(50, 66); x.lineTo(50, 76); x.stroke(); // staple core
      } else {
        for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(0, 30 + i * 6); x.quadraticCurveTo(48, 14 + i * 6, 96, 30 + i * 6); x.stroke(); }
      }
      x.strokeStyle = 'rgba(0,0,0,0)'; x.restore();
      x.fillStyle = 'rgba(0,0,0,0)'; x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.fillRect(52, 44, 8, 3); x.globalCompositeOperation = 'source-over';
    });
  }

  // =====================================================================
  // 방 7. 맨더슨의 방(사실은 메이블 침실에 딸린 드레싱 룸) — 1막 전, 핵심
  // =====================================================================
  R('narrow-wooden-bed', {
    name: '좁은 나무 침대(흐트러진 침구)', room: '맨더슨의 방', kind: 'floor', size: [1.19, 0.98, 1.95],
    desc: '원작 5장: 작고 이상할 만큼 텅 빈 "수도사의 방"의 좁은 나무 침대, 시트와 담요가 흐트러져 있고 창으로 들어온 햇빛이 침대에 쏟아진다. 15장: 마로가 맨더슨의 옷을 벗어 둔 뒤 옷 입은 채 이 침대에 누워 침구를 흐트러뜨렸다. 고증 추정: 칠하지 않은 참나무 1인용 침대(0.9×1.95m), 판재 머리판과 낮은 발판, 흰 시트와 회색 모포. 머리판이 −z. 상태: o.tumbled(기본 켜짐) = false 이면 반듯하게 정돈된 상태.',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, L = 1.95, col = C.oakW;
      [-1, 1].forEach((s) => g.add(B(0.05, 0.22, L, col, s * (W / 2 - 0.025), 0.32, 0, { t: 0.004 })));
      g.add(B(W, 0.95, 0.05, col, 0, 0.475, -L / 2 + 0.025, { t: 0.004 }), B(W - 0.1, 0.55, 0.012, C.oakL, 0, 0.62, -L / 2 + 0.055, { t: 0.002 }));
      g.add(B(W, 0.6, 0.05, col, 0, 0.3, L / 2 - 0.025, { t: 0.004 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(B(0.06, b < 0 ? 0.98 : 0.64, 0.06, col, a * (W / 2 - 0.03), (b < 0 ? 0.98 : 0.64) / 2, b * (L / 2 - 0.03), { t: 0.003 })));
      g.add(B(W - 0.1, 0.16, L - 0.1, C.linen, 0, 0.47, 0, { t: 0.003 }));
      g.add(B(0.6, 0.09, 0.3, C.white, 0, 0.6, -L / 2 + 0.25, { t: 0.003, rz: o.tumbled === false ? 0 : 0.08 }));
      if (o.tumbled === false) {
        g.add(B(W - 0.06, 0.04, L - 0.5, 0x8a8a84, 0, 0.57, 0.18, { t: 0.003 }));
        g.add(B(W - 0.04, 0.02, 0.3, C.white, 0, 0.6, -0.15, { t: 0.002 }));
      } else {
        g.add(ext(shape([[-0.42, -0.6], [0.3, -0.7], [0.48, 0.1], [0.5, 0.75], [-0.2, 0.82], [-0.46, 0.2]]), 0.05, 0x8a8a84, 0.05, 0.6, 0.2, { rx: -PI / 2, ry: 0.15, t: 0.004, bevel: 0.015 }));
        g.add(ext(shape([[-0.3, -0.2], [0.35, -0.3], [0.38, 0.2], [-0.32, 0.26]]), 0.03, C.white, -0.08, 0.64, -0.3, { rx: -PI / 2 + 0.06, ry: -0.2, t: 0.003, bevel: 0.01 }));
        g.add(B(0.5, 0.25, 0.03, 0x8a8a84, 0.47, 0.42, 0.45, { rz: 0.25, t: 0.003 }));
      }
      return g;
    },
  });

  R('plain-bedside-table', {
    name: '침대 옆 작고 수수한 탁자', room: '맨더슨의 방', kind: 'floor', size: [0.42, 0.7, 0.38],
    desc: '원작 5장: 침대 옆 작고 수수한 탁자 — 위에 얕은 유리 그릇 물속의 의치와 연철 촛대. 15장: 그릇은 원래 세면대 위에 있었고 마로가 이 탁자로 옮기며 지문을 남겼다. 고증 추정: 칠하지 않은 참나무 탁자(42×38cm, 높이 70cm), 작은 서랍 하나, 곧은 다리와 아래 선반.',
    build: () => {
      const g = grp(); const W = 0.42, D = 0.38, h = 0.7, col = C.oakW;
      g.add(B(W, 0.025, D, col, 0, h - 0.0125, 0, { t: 0.004 }));
      g.add(B(W - 0.04, 0.1, D - 0.04, col, 0, h - 0.075, 0, { t: 0.003 }));
      drawer(g, W - 0.1, 0.07, 0, h - 0.075, D / 2 - 0.01, C.oakL, C.brassD);
      legs(g, W - 0.02, D - 0.02, h - 0.03, 0.035, col);
      g.add(B(W - 0.06, 0.018, D - 0.06, col, 0, 0.16, 0, { t: 0.002 }));
      return g;
    },
  });

  R('teeth-glass-bowl', {
    name: '얕은 유리 그릇 물속의 의치', room: '맨더슨의 방', kind: 'hand', size: [0.14, 0.055, 0.14],
    desc: '원작 5장: 침대 옆 탁자의 얕은 유리 그릇 물속에 의치 — 금 부분이 반짝이는 "delicate work of dentistry". 위턱의 보이는 이가 모두 달린 틀니로 수년간 매일 썼다(11장). 4장: "how under the sun a man who put on all those clothes could forget to put in his teeth". 진상: 마로가 8번 그린의 시신 입에서 빼 와 넣었고, 땀에 젖은 손으로 그릇을 세면대에서 침대 옆으로 옮겼다 — 왼손 지문 3개(검지 와상문, 중지 제상문, 반대편 엄지, 9장). 고증 추정: 손가락 씻는 그릇 같은 평범한 유리 그릇(지름 13cm, 높이 5cm), 붉은 경화고무 잇몸에 사기 이 12개, 금 입천장판과 금 걸쇠. 상태: o.prints 이면 회색 가루(수은과 백묵)로 현출한 지문 3개가 보인다, o.dry 이면 물을 비운다.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.04, 0], [0.05, 0.004], [0.064, 0.03], [0.07, 0.052], [0.066, 0.054], [0.06, 0.032], [0.045, 0.008], [0.0, 0.006]], GLASS2, 0, 0, 0, { seg: 24, ink: false }));
      g.add(T.ink(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.052, 24, 1, true), GLASS), 0.0015, false).translateY(0.026));
      if (!o.dry) g.add(Y(0.062, 0.046, 0.03, WATER, 0, 0.021, 0, { seg: 24, ink: false }));
      const dt = grp();
      dt.add(tor(0.026, 0.008, 0xb86a6a, 0, 0, 0, { arc: PI * 1.05, rs: 8, ts: 20, rx: PI / 2, rz: -0.025, s: [1.15, 1, 0.9] }));
      const plate = new THREE.Shape(); plate.absarc(0, 0, 0.026, 0, PI, false);
      dt.add(M(new THREE.ShapeGeometry(plate, 12), C.gold, 0, 0.002, 0, { rx: -PI / 2, ink: false, s: [1.1, 0.95, 1] }));
      for (let i = 0; i < 12; i++) { const a = 0.08 + i * (PI - 0.16) / 11; dt.add(B(i > 3 && i < 8 ? 0.007 : 0.0065, 0.009, 0.006, 0xf0ead8, Math.cos(a) * 0.03 * 1.15, -0.005, Math.sin(a) * 0.027, { ry: -a + PI / 2, t: 0.0008 })); }
      [-1, 1].forEach((s) => dt.add(tor(0.004, 0.0008, C.gold, s * 0.03, -0.002, 0.006, { ink: false, ts: 8 })));
      dt.position.set(0, 0.018, -0.008); g.add(dt);
      if (o.prints) {
        const pw = printTex('whorl', 'rgba(150,150,145,.95)', 'grey'), pl = printTex('loop', 'rgba(150,150,145,.95)', 'grey');
        [[pw, 0.55], [pl, 0.95]].forEach(([tex, a]) => g.add(plane(0.016, 0.021, amat(tex.uuid, tex), Math.sin(a) * 0.069, 0.035, Math.cos(a) * 0.069, { ry: a, rx: -0.3 })));
        const pt = printTex('arch', 'rgba(150,150,145,.95)', 'grey');
        g.add(plane(0.019, 0.024, amat(pt.uuid, pt), Math.sin(a0()) * 0.069, 0.033, Math.cos(a0()) * 0.069, { ry: a0(), rx: -0.3 }));
      }
      return g;
      function a0() { return 0.75 + PI; }
    },
  });

  R('wrought-iron-candlestick', {
    name: '연철 촛대', room: '맨더슨의 방', kind: 'hand', size: [0.13, 0.24, 0.13],
    desc: '원작 5장: 침대 옆 탁자 위의 연철(wrought-iron) 촛대 — 장식을 싫어한 맨더슨의 수수한 방에 맞는 물건. 집은 전기 조명이지만 침대 옆 촛불은 따로 둔다. 고증 추정: 아츠 앤드 크래프츠풍 손으로 두드린 연철 촛대(높이 22cm), 둥근 받침 접시와 고리 손잡이, 반쯤 탄 흰 양초. 상태: o.lit 이면 불이 붙는다.',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(0.065, 0.065, 0.006, C.iron, 0, 0.003, 0, { seg: 18, t: 0.002 }));
      g.add(tor(0.062, 0.004, C.iron, 0, 0.008, 0, { rx: PI / 2, ink: false, ts: 20 }));
      g.add(Y(0.007, 0.01, 0.12, C.iron, 0, 0.066, 0, { seg: 8 }));
      g.add(lathe([[0.008, 0], [0.022, 0.006], [0.018, 0.03]], C.iron, 0, 0.125, 0, { seg: 12 }));
      g.add(tor(0.02, 0.0035, C.iron, 0.07, 0.03, 0, { ts: 12, ink: false }));
      g.add(Y(0.011, 0.011, 0.07, C.white, 0, 0.19, 0, { seg: 10, t: 0.002 }));
      g.add(Y(0.0012, 0.0012, 0.01, 0x1a1a1a, 0, 0.23, 0, { ink: false, seg: 4 }));
      if (o.lit) g.add(T.glow(0xffd070, 0.01, 0.025, 0.01, 0, 0.245, 0));
      return g;
    },
  });

  R('rush-chair', {
    name: '골풀 의자(걸쳐 놓은 옷)', room: '맨더슨의 방', kind: 'floor', size: [0.48, 0.92, 0.48],
    desc: '원작 5장: 골풀 의자(rush-bottomed chair) 두 개, 그중 하나에 옷가지가 단정치 않게 걸쳐져 있다. 15장: 마로가 주머니를 비운 뒤 남긴 맨더슨의 사냥 재킷·조끼·바지·검은 넥타이. 고증 추정: 아츠 앤드 크래프츠풍 서식스 골풀 의자 — 검게 칠한 너도밤나무 틀, 가로살 등받이, 엮은 골풀 좌판. 상태: o.clothes 이면 요란한 트위드 사냥 재킷과 검은 바지·조끼·넥타이가 걸쳐진다.',
    build: (o = {}) => {
      const g = grp(); const col = 0x2a2420, W = 0.44, D = 0.42, sh = 0.45;
      const rt = tx('rush', 64, 64, (x, w, h) => { x.fillStyle = '#b89a5a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a6e3a'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 4, i * 4); x.lineTo(w - i * 4, i * 4); x.lineTo(w - i * 4, h - i * 4); x.stroke(); } });
      g.add(B(W, 0.03, D, C.rush, 0, sh, 0, { t: 0.003 }));
      g.add(flat(W - 0.04, D - 0.04, tmat('rush', rt), 0, sh + 0.016, 0));
      [[-1, 1], [1, 1]].forEach(([a, b]) => g.add(Y(0.016, 0.016, sh, col, a * (W / 2 - 0.02), sh / 2, b * (D / 2 - 0.02), { seg: 8 })));
      [-1, 1].forEach((a) => g.add(Y(0.016, 0.016, 0.9, col, a * (W / 2 - 0.02), 0.45, -D / 2 + 0.02, { seg: 8 })));
      [0.62, 0.72, 0.82].forEach((y) => g.add(B(W - 0.04, 0.035, 0.015, col, 0, y, -D / 2 + 0.02, { t: 0.002 })));
      [0.12, 0.25].forEach((y) => { g.add(Y(0.008, 0.008, W - 0.04, col, 0, y, D / 2 - 0.02, { rz: PI / 2, seg: 6 })); g.add(Y(0.008, 0.008, D - 0.04, col, W / 2 - 0.02, y + 0.05, 0, { rx: PI / 2, seg: 6 })); });
      if (o.clothes) {
        const jt = tmat('loud-tweed', tweedTex());
        g.add(M(new THREE.BoxGeometry(0.5, 0.42, 0.06), jt, 0.0, 0.66, -D / 2 - 0.02, { rx: -0.1, t: 0.003 }));
        g.add(M(new THREE.BoxGeometry(0.5, 0.04, 0.3), jt, 0.0, 0.88, -D / 2 + 0.1, { t: 0.003 }));
        g.add(M(new THREE.CylinderGeometry(0.06, 0.06, 0.45, 10), jt, 0.25, 0.62, -0.1, { rz: 0.3, rx: 0.5, t: 0.003 }));
        g.add(B(0.36, 0.05, 0.36, C.black, 0.02, sh + 0.04, 0.02, { ry: 0.3, t: 0.003 }));
        g.add(B(0.14, 0.4, 0.05, C.black, 0.12, sh - 0.12, D / 2 + 0.02, { rx: 0.1, t: 0.003 }));
        g.add(B(0.03, 0.002, 0.3, 0x0e0e10, -0.08, sh + 0.068, 0.0, { ry: -0.7, ink: false }));
      }
      return g;
    },
  });

  R('dressing-chest', {
    name: '화장대로 쓰던 서랍장(흐트러진 물건)', room: '맨더슨의 방', kind: 'floor', size: [1.08, 1.32, 0.54],
    desc: '원작 5장: 화장대로 쓰던 서랍장 위 물건들이 서두른 사람처럼 흐트러져 있다. 세수도 면도도 안 한 흔적. 11장: 오른쪽 맨 윗서랍(넥타이 서랍)의 광택 나는 앞면에 크고 뚜렷한 신선한 지문 2개(오른손) — 마로가 시신용 파란 넥타이를 꺼내고 서랍을 닫을 때 남겼다. 그 잡동사니 사이에 자물쇠가 부서진 빈 가죽 서류 지갑(`broken-letter-case`)이 있다. 고증 추정: 광택 낸 마호가니 서랍장(1.05×0.5m, 높이 0.86m) 위 돌림 거울, 위 작은 서랍 둘 + 큰 서랍 셋, 은 등 머리솔 한 쌍, 칼라 상자, 스터드 상자, 빗. 상태: o.open 이면 오른쪽 맨 윗서랍이 열려 넥타이들이 보인다, o.prints 이면 그 서랍 앞면에 회색 지문 2개.',
    build: (o = {}) => {
      const g = grp(); const W = 1.05, D = 0.5, h = 0.86, col = C.mah;
      g.add(B(W, h - 0.08, D, col, 0, (h - 0.08) / 2 + 0.08, 0, { t: 0.005 }));
      g.add(B(W + 0.03, 0.03, D + 0.03, C.mahL, 0, h - 0.015, 0, { t: 0.004 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(B(0.07, 0.08, 0.07, col, a * (W / 2 - 0.05), 0.04, b * (D / 2 - 0.05), { t: 0.003 }))));
      const op = o.open ? 0.24 : 0;
      [-1, 1].forEach((s) => { const isR = s > 0; drawer(g, W / 2 - 0.04, 0.13, s * (W / 4), h - 0.11, D / 2 + 0.01 + (isR ? op : 0), C.mahL); });
      for (let i = 0; i < 3; i++) drawer(g, W - 0.06, 0.18, 0, h - 0.3 - i * 0.2, D / 2 + 0.01, C.mahL);
      if (o.open) { g.add(B(W / 2 - 0.06, 0.08, D - 0.1, C.mahD, W / 4, h - 0.11, D / 2 - 0.2 + op, { t: 0.002 })); [C.tieBlue, 0x5a2a22, C.black, 0x3a4a3a].forEach((c, i) => g.add(B(0.05, 0.012, 0.3, c, W / 4 - 0.15 + i * 0.07, h - 0.07, D / 2 - 0.2 + op, { t: 0.001 }))); }
      if (o.prints) { const pw = printTex('whorl', 'rgba(150,150,145,.95)', 'grey'), pl = printTex('loop', 'rgba(150,150,145,.95)', 'grey'); [[pw, 0.18], [pl, 0.21]].forEach(([tx2, x], i) => g.add(plane(0.02, 0.026, amat(tx2.uuid, tx2), x + i * 0.012, h - 0.1 - i * 0.01, D / 2 + 0.022 + op, { rz: -0.3 }))); }
      // 위: 돌림 거울과 흐트러진 물건
      [-1, 1].forEach((s) => g.add(B(0.03, 0.42, 0.03, col, s * 0.27, h + 0.21, -D / 2 + 0.1, { t: 0.003 })));
      const mr = grp(B(0.5, 0.36, 0.025, col, 0, 0, 0, { t: 0.003 }), B(0.44, 0.3, 0.005, 0, 0, 0, 0.014, { mat: MIRROR, ink: false }));
      mr.position.set(0, h + 0.28, -D / 2 + 0.1); mr.rotation.x = -0.08; g.add(mr);
      g.add(B(0.6, 0.04, 0.12, col, 0, h + 0.02, -D / 2 + 0.1, { t: 0.003 }));
      [[-0.32, 0.05, 0.4], [-0.2, 0.08, -0.3]].forEach(([x, z, r]) => { g.add(B(0.07, 0.03, 0.2, C.silver, x, h + 0.015, z, { ry: r, t: 0.002 })); g.add(B(0.06, 0.02, 0.15, 0x3a2a1a, x, h + 0.04, z, { ry: r, ink: false })); });
      g.add(Y(0.05, 0.05, 0.08, 0x8a6a4a, 0.3, h + 0.04, 0.08, { seg: 14 }));
      g.add(B(0.08, 0.03, 0.06, C.leatherR, 0.38, h + 0.015, -0.06, { ry: 0.5, t: 0.002 }));
      g.add(B(0.16, 0.006, 0.03, 0x2a2420, 0.12, h + 0.003, 0.14, { ry: -0.6, ink: false }));
      for (let i = 0; i < 3; i++) g.add(S(0.005, C.gold, 0.2 + i * 0.02, h + 0.005, 0.18 + i * 0.012, { ink: false }));
      return g;
    },
  });

  R('broken-letter-case', {
    name: '자물쇠가 부서진 빈 가죽 서류 지갑', room: '맨더슨의 방', kind: 'hand', size: [0.2, 0.06, 0.24],
    desc: '원작 15장: 맨더슨이 서재에서 마로에게 건넨 두꺼운 가죽 서류 지갑(letter-case, 약 8×6인치, 자물쇠 달린 끈으로 채움, 옆주머니에 간신히 들어감) — "Stay with that wallet." 마로가 끈의 고정쇠(staple)를 잡아 뜯어 자물쇠를 부수고 장물(1000파운드, 맨더슨의 주머니 지갑, 다이아몬드 두 주머니)을 확인했다. 빈 지갑은 맨더슨 방 화장대 잡동사니 사이에 두었고, 트렌트도 5장에서 보았으나 "could make nothing of it". 1차 해답이 설명하지 못한 첫째 조각, 2막에서 분홍 테이프 열쇠와 맞춰 본다. 고증 추정: 짙은 갈색 모로코 가죽(20×15×4cm), 덮개 끈 끝의 놋쇠 자물쇠 통, 뜯겨 휜 고정쇠와 찢긴 가죽.',
    build: () => {
      const g = grp(); const W = 0.2, D = 0.15;
      g.add(B(W, 0.032, D, 0x3a2416, 0, 0.016, 0, { t: 0.003, bevel: 0 }));
      g.add(B(W - 0.006, 0.004, D - 0.006, 0x4a2e1c, 0, 0.034, 0, { t: 0.002 }));
      g.add(B(W + 0.002, 0.03, 0.004, 0x2a1a10, 0, 0.016, D / 2, { ink: false }));
      // 덮개 끈(풀려 늘어짐)과 부서진 고정쇠
      g.add(B(0.03, 0.004, 0.1, 0x3a2416, 0.02, 0.038, D / 2 + 0.03, { rx: 0.4, t: 0.002 }));
      g.add(B(0.03, 0.02, 0.012, C.brassD, 0.02, 0.025, D / 2 + 0.075, { rx: 0.6, t: 0.002 }));
      g.add(Y(0.003, 0.003, 0.004, 0x0a0a0a, 0.02, 0.029, D / 2 + 0.082, { rx: PI / 2 + 0.6, ink: false, seg: 6 }));
      g.add(tor(0.008, 0.0018, C.brass, 0.02, 0.022, D / 2 + 0.004, { arc: PI * 0.8, rz: 0.6, ink: false, ts: 8 }));
      g.add(B(0.02, 0.012, 0.004, 0x6a4a34, 0.02, 0.026, D / 2 + 0.002, { rz: 0.3, ink: false }));
      return g;
    },
  });

  R('built-in-wardrobe', {
    name: '침대 곁 키 큰 붙박이장', room: '맨더슨의 방', kind: 'wall', size: [0.85, 2.36, 0.6],
    desc: '원작 5장: 침대 양옆 벽에 키 큰 붙박이장 두 개 — 옷이 매우 많다. 맨더슨은 옷과 구두엔 돈을 아끼지 않았지만 시종이 없었다. 마로는 여기서 시신에 입힐 낮 정장(여섯 벌 중 하나, 갈색)을 골랐다. 11장: 메이블 침대에서 누우면 열린 연결문 틈으로 보이는 것은 침대 머리맡 쪽 붙박이장 하나뿐(설계서 방 8의 시선 퍼즐). 고증 추정: 흰 칠 판문 두 짝(전체 폭 0.85m, 높이 2.3m), 위 모자 칸, 옷걸이 봉에 낮 정장 여섯 벌과 턱시도·코트. o.w 로 폭을 바꾼다(머리맡 반대편 것은 0.6). 상태: o.open 이면 문이 열려 정장들이 보인다, o.taken 이면 갈색 정장 자리가 비어 있다.',
    build: (o = {}) => {
      const g = grp(); const W = o.w || 0.85, H = 2.3, D = 0.58;
      g.add(B(W, H, 0.02, C.paintD, 0, H / 2, 0.01, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.025, H, D, C.paint, s * (W / 2 - 0.0125), H / 2, D / 2, { t: 0.004 })));
      g.add(B(W, 0.025, D, C.paint, 0, H - 0.0125, D / 2, { t: 0.003 }), B(W, 0.08, D, C.paint, 0, 0.04, D / 2, { t: 0.003 }), B(W, 0.02, D, C.paint, 0, 1.92, D / 2, { t: 0.003 }));
      g.add(B(W + 0.06, 0.06, 0.04, C.paint, 0, H + 0.03, D, { t: 0.003 }));
      g.add(Y(0.012, 0.012, W - 0.06, C.brass, 0, 1.82, D / 2, { rz: PI / 2, seg: 8, ink: false }));
      if (o.open) {
        const cols = [0x5e4630, 0x3a3a40, 0x4a4a3a, 0x2e3440, 0x5a5048, 0x3e3226, C.black, 0x2a2a30];
        cols.forEach((c, i) => {
          if (o.taken && i === 0) return;
          const x = -W / 2 + 0.08 + i * (W - 0.16) / (cols.length - 1);
          g.add(B(0.035, 0.85, 0.44, c, x, 1.33, D / 2, { t: 0.002 }));
          g.add(B(0.003, 0.05, 0.003, C.brass, x, 1.79, D / 2, { ink: false }));
        });
        g.add(B(0.25, 0.14, 0.25, 0x5a4a3a, -W / 4, 2.0, D / 2, { t: 0.003 }), B(0.2, 0.12, 0.22, 0x2a2a2a, W / 5, 1.99, D / 2, { t: 0.003 }));
      }
      const dw = (W - 0.04) / 2;
      [-1, 1].forEach((s) => {
        const d = leaf(dw - 0.01, H - 0.12, 0.025, C.paint, [0.3, 0.7], 1);
        d.add(knob(dw - 0.05, 1.1, 0.02, C.brassD, 0.011));
        if (s > 0) d.scale.x = -1;
        d.position.set(s * (W / 2 - 0.02), 0.08, D); d.rotation.y = o.open ? s * 1.6 : 0; g.add(d);
      });
      return g;
    },
  });

  R('shoe-shelves', {
    name: '길고 낮은 구두 선반 두 단', room: '맨더슨의 방', kind: 'wall', size: [2.8, 0.6, 0.32],
    desc: '원작 5장: 벽에 길고 낮은 선반 두 단, 구두가 엄청나게 많고 모두 구두골(tree)을 끼워 관리한다. 부츠는 없다. 모두 같은 구두골(last)로 만든 좁고 앞코가 둥근 독특한 모양 — 작고 잘생긴 발을 자랑한 맨더슨. 에나멜 구두(patent-leather)는 위 선반 창 쪽 끝(이 소품의 −x 끝)에 한 켤레뿐. 트렌트는 30분 동안 그 두 짝을 의자에 올려 두고 마주보며 생각했다. 고증 추정: 흰 칠 소나무 선반(길이 2.8m, 높이 0.18·0.5m, 깊이 0.3m), 한 단에 아홉 켤레. 상태: o.patent(기본 켜짐) = false 이면 에나멜 구두 자리가 비어 있다(트렌트가 집어 든 뒤).',
    build: (o = {}) => {
      const g = grp(); const L = 2.8, D = 0.3;
      [0.16, 0.5].forEach((y) => { g.add(B(L, 0.025, D, C.paint, 0, y, D / 2 + 0.01, { t: 0.003 })); g.add(B(L, 0.05, 0.02, C.paint, 0, y - 0.035, D + 0.0, { t: 0.002 })); });
      [-1, 0, 1].forEach((i) => { g.add(B(0.03, 0.6, D, C.paint, i * (L / 2 - 0.015), 0.3, D / 2 + 0.01, { t: 0.003 })); });
      const cols = [C.brownSh, C.black, 0x5a3a22, C.tan, C.black, 0x4a2e1c, C.brownSh, C.black, 0x6a4a2a];
      [[0.1725, 0], [0.5125, 1]].forEach(([y, r]) => {
        for (let i = 0; i < 9; i++) {
          const isPat = r === 1 && i === 0;
          const x = -L / 2 + 0.2 + i * 0.3;
          if (isPat) {
            // In 5.7 the interactive pair already occupies this slot. The
            // detached shelf still carries all eighteen pairs when inspected.
            if(o.patent!==false)g.addEventListener('added',function fillEnd(){
              g.removeEventListener('added',fillEnd);
              if(g.userData.spaceEntry)return;
              const item=patentPair({});item.position.set(x,y,D/2+.02);g.add(item);
            });
            continue;
          }
          const col = cols[(i + r * 4) % cols.length];
          [-1, 1].forEach((s) => { const sh = shoe({ simple: true, col, trees: true, L: 0.265, W: 0.088 }); sh.position.set(x + s * 0.055, y, D / 2 + 0.02); g.add(sh); });
        }
      });
      return g;
    },
  });

  // Dress shoes are examined from above and underneath. The cross-sections
  // run from the heel to the toe. Stitches and highlights follow the leather.
  function patentPair(o) {
    const state=o.magnify?'open':'relaxed';
    const leather=tx('vamp-'+state,384,768,(x,w,h)=>{
      const sheen=x.createLinearGradient(0,0,w,0);
      [[0,'#0e0d10'],[.13,'#22212b'],[.28,'#393845'],[.39,'#242430'],
       [.53,'#15151c'],[.74,'#33313b'],[.91,'#141418'],[1,'#101012']].forEach(s=>sheen.addColorStop(...s));
      x.fillStyle=sheen;x.fillRect(0,0,w,h);
      const stroke=(d,c,n)=>{x.strokeStyle=c;x.lineWidth=n;x.stroke(new Path2D(d));};
      x.lineCap='round';
      // Reflected light on the shared polished surface. No separate toe cap.
      stroke('M 94 650 Q 74 540 104 480','#51505a',18);
      stroke('M 95 667 Q 74 540 104 480','#7d7d86',4);
      stroke('M 279 660 Q 303 612 290 567','#676675',6);
      x.fillStyle='#110f11';x.beginPath();x.ellipse(192,158,60,112,0,0,7);x.fill();
      x.strokeStyle='#514441';x.lineWidth=7;x.stroke();
      for(const dir of [1,-1]){
        x.save();if(dir<0){x.translate(w,0);x.scale(-1,1);}
        const seam='M 251 148 Q 232 239 247 310 L 246 410 Q 303 437 323 367';
        stroke(seam,'#100d0e',9);x.setLineDash([5,6]);stroke(seam,'#756657',2);
        x.setLineDash([]);x.restore();
      }
      for(let i=0;i<5;i++){
        const y=268+i*30;
        for(const u of [157,227]){
          x.fillStyle='#75634c';x.beginPath();x.arc(u,y,8,0,7);x.fill();
          x.fillStyle='#09080a';x.beginPath();x.arc(u,y,6,0,7);x.fill();
        }
        const tie='M 157 '+y+' Q 191 '+(y+7)+' 227 '+(y+1);
        stroke(tie,'#08080b',9);stroke(tie,'#58535b',2);
      }
      x.setLineDash([4,6]);stroke('M 144 410 H 240','#b9a083',3);x.setLineDash([]);
      stroke('M 164 408 L 182 410 L 193 415 L 216 409','#170f0e',o.magnify?16:4);
      if(o.magnify){
        stroke('M 164 406 L 183 409 L 193 414 L 218 408','#b47c50',5);
        stroke('M 156 412 Q 174 443 186 421 M 210 402 L 226 426','#f8d59e',4);
      }
      x.setLineDash([9,8]);stroke('M 375 364 L 375 740 M 8 637 L 8 742',o.magnify?'#ecd1aa':'#806c58',6);
    });
    const cuts=[[-132,3,53],[-127,19,69],[-114,30,76],[-91,34,77],[-69,33,76],
      [-46,31,78],[-23,33,83],[1,37,80],[21,40,68],[37,43,53],[55,44,43],
      [74,43,39],[97,39,38],[115,32,36],[126,21,30],[131,11,23],[133,2,15]];
    const pos=[],uv=[],indices=[],cols=21;
    cuts.forEach(([z,w,h],i)=>{
      for(let j=0;j<cols;j++){
        const u=j/(cols-1),t=PI*u,k=pos.length/3;
        pos.push(-w*Math.cos(t)/1000,(14+(h-14)*Math.pow(Math.sin(t),.72))/1000,z/1000);
        uv.push(u,1-(z+132)/265);
        if(i>0&&j>0)indices.push(k-cols-1,k-1,k,k-cols-1,k,k-cols);
      }
    });
    const skin=new THREE.BufferGeometry();
    skin.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    skin.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));skin.setIndex(indices);skin.computeVertexNormals();
    const left=cuts.map(([z,w])=>[-(w+1)/1000,-z/1000]);
    const contour=shape([...left,...left.map(([x,y])=>[-x,y]).reverse()]);
    const g=grp();
    g.addEventListener('added',function restOnShelf(){
      g.removeEventListener('added',restOnShelf);
      if(g.userData.spaceEntry)for(const foot of g.children)foot.position.y+=.003;
    });
    for(const side of [-1,1]){
      const foot=grp();
      foot.add(M(skin,tmat('vamp-'+state,leather),0,0,0,{ink:false}));
      foot.add(ext(contour,.006,0x38241b,0,.011,0,{rx:-PI/2,t:.0009,bevel:.00065}));
      const heel=shape([[-.028,-.021],[-.031,.008],[-.023,.028],[0,.032],[.023,.028],[.031,.008],[.028,-.021]]);
      foot.add(ext(heel,.008,0x261914,0,.004,-.097,{rx:-PI/2,t:.0008,bevel:.0004}));
      foot.add(dome(.039,.008,.05,0x473025,0,.008,.067,{rx:PI,ink:false,ws:18,hs:5}));
      if(o.trees!==false)foot.add(S(.012,C.walL,0,.078,-.081,{ink:false,s:[1,1.15,1.8]}));
      // Red grit caught in the recessed waist, below the leather but off the shelf.
      for(let j=0;j<6;j++){
        const flake=new THREE.DodecahedronGeometry(.003+j%2*.0008,0);
        foot.add(M(flake,j%2?0xad5032:0x8e3d24,(j%3-1)*.011,.006,-.055+.008*j,{rz:j,ink:false,s:[1,.78,1.26]}));
      }
      foot.position.x=side*.0525;foot.rotation.y=-side*.04;foot.scale.x=side;
      if(side>0&&o.magnify){
        g.addEventListener('added',function soleUp(){
          g.removeEventListener('added',soleUp);
          if(g.userData.spaceEntry||!g.userData.propDef)return;
          foot.rotation.z=PI;foot.position.y=.089;
        });
      }
      g.add(foot);
    }
    return g;
  }

R('patent-leather-shoes', {
    name: '맨더슨의 에나멜 구두 한 켤레(터진 vamp)', room: '맨더슨의 방', kind: 'hand', size: [0.21, 0.09, 0.28],
    desc: '원작 5·11장의 핵심 물증. 가장 가벼운 끈 달린 야회용 구두, 아주 얇은 밑창, 토캡 없음, 많이 신은 낡은 구두를 아주 최근에 닦아 구두골에 끼워 두었다. 두 짝 모두 vamp — 두 끈 날개가 갑피에서 솟는 지점 — 아래의 가로 보강 바느질이 끊기고 가죽이 1/8인치도 안 되게 터졌다(힘이 빠지면 가장자리가 다시 붙어 감정가만 알아본다). 갑피와 밑창을 잇는 땀이 앞코와 바깥쪽에서 당겨져 이음선에 드러난다. 뒤축과 발등 사이 각진 곳(밑창 허리)에 붉은 자갈. "the shoes had been worn by someone for whom they were too small." 고증 추정: 검은 에나멜 가죽 옥스퍼드(길이 26.5cm, 좁고 앞코 둥근 같은 구두골), 비단 끈, 호두나무 구두골. 상태: o.trees(기본 켜짐) = false 이면 구두골을 뺀다, o.magnify 이면 터진 자리와 당겨진 땀을 더 굵게 보여 준다(돋보기).',
    build: (o = {}) => patentPair(o),
  });

  R('washing-stand', {
    name: '대리석 상판 세면대(물 자국 고리)', room: '맨더슨의 방', kind: 'floor', size: [0.92, 1.06, 0.5],
    desc: '원작 15장: 의치 그릇은 원래 세면대(washing-stand) 위에 있었다 — 마로가 그릇을 침대 옆으로 옮겼다. 5장: 세수도 면도도 안 한 흔적. 위치는 원문에 없다(정독 노트 11-5). 고증 추정: 1900년대 흰 대리석 상판 마호가니 세면대(0.9×0.48m), 타일 뒤판, 양옆 수건걸이, 큰 물병과 대야(흰 자기에 푸른 띠), 비누 접시, 칫솔 컵. 면도 도구는 쓰지 않은 채 마른 상태. 상태: o.ring(기본 켜짐) 이면 대리석에 그릇이 놓였던 둥근 물 자국이 남아 있다(10-2 제안 퍼즐 "세면대의 물 자국 링과 현재 위치 비교").',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, D = 0.48, h = 0.78, col = C.mah;
      tlegs(g, W - 0.04, D - 0.04, h - 0.04, 0.025, col);
      g.add(B(W - 0.06, 0.12, D - 0.06, col, 0, h - 0.1, 0, { t: 0.003 }));
      drawer(g, W - 0.2, 0.08, 0, h - 0.1, D / 2 - 0.02, C.mahL);
      g.add(B(W - 0.08, 0.02, D - 0.08, col, 0, 0.14, 0, { t: 0.002 }));
      const mb = tx('marble', 128, 64, (x, w, h2) => { x.fillStyle = '#ece8e0'; x.fillRect(0, 0, w, h2); x.strokeStyle = 'rgba(140,140,150,.5)'; x.lineWidth = 1; const r = rnd(23); for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(r() * w, 0); x.bezierCurveTo(r() * w, h2 / 3, r() * w, h2 * 0.6, r() * w, h2); x.stroke(); } });
      g.add(B(W, 0.03, D, 0xece8e0, 0, h - 0.025, 0, { t: 0.003 }));
      g.add(flat(W, D, tmat('marble', mb), 0, h - 0.009, 0));
      const tl = tx('stand-tile', 128, 32, (x, w, h2) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#6a8aa0' : '#e8e4da'; x.fillRect(i * 16, 0, 16, h2); } });
      g.add(B(W, 0.26, 0.02, col, 0, h + 0.12, -D / 2 + 0.01, { t: 0.003 }));
      g.add(plane(W - 0.04, 0.2, tmat('stand-tile', tl), 0, h + 0.12, -D / 2 + 0.021));
      [-1, 1].forEach((s) => { g.add(B(0.02, 0.2, 0.02, col, s * (W / 2 + 0.03), h - 0.12, -0.1, { ink: false }), B(0.02, 0.2, 0.02, col, s * (W / 2 + 0.03), h - 0.12, 0.1, { ink: false })); g.add(Y(0.008, 0.008, 0.22, col, s * (W / 2 + 0.03), h - 0.03, 0, { rx: PI / 2, seg: 6 })); });
      const top = h - 0.01;
      g.add(lathe([[0.08, 0], [0.13, 0.03], [0.18, 0.1], [0.19, 0.11]], C.porc, -0.12, top, 0.02, { seg: 22 }));
      g.add(tor(0.183, 0.006, 0x4a6a9a, -0.12, top + 0.108, 0.02, { rx: PI / 2, ink: false, ts: 28 }));
      g.add(lathe([[0.06, 0], [0.085, 0.05], [0.09, 0.14], [0.06, 0.22], [0.05, 0.26], [0.065, 0.29]], C.porc, -0.12, top + 0.02, 0.02, { seg: 18 }));
      g.add(tor(0.04, 0.008, C.porc, -0.2, top + 0.2, 0.02, { ts: 12, arc: PI, rz: PI / 2 }));
      g.add(Y(0.035, 0.03, 0.03, C.porc, 0.25, top + 0.015, 0.1, { seg: 14 }), Y(0.025, 0.022, 0.1, GLASS2, 0.3, top + 0.05, -0.1, { seg: 12, ink: false }));
      if (o.ring !== false) g.add(tor(0.05, 0.003, 0xc8ccd0, 0.18, top + 0.0005, -0.05, { rx: PI / 2, ink: false, ts: 24, rs: 3 }));
      return g;
    },
  });

  R('connecting-door', {
    name: '부부 침실 사이의 연결문', room: '맨더슨의 방', kind: 'wall', size: [1.0, 2.15, 0.09],
    desc: '원작 5·8·11장: 맨더슨 방(메이블 침실에 딸린 드레싱 룸)과 메이블 방을 잇는 문, 밤에는 보통 열어 둔다. 침대 쪽으로 열려서, 아침 7시 차를 들고 복도 문으로 들어와 침대로 다가가는 셀레스틴에게는 문짝에 가려 옆방이 보이지 않는다 — 그녀는 들여다보지 말라는 명령대로 닫았다. 메이블 침대에서는 열린 틈으로 맨더슨 침대 머리맡 붙박이장 하나만 보인다. 고증 추정: 메이블 방 쪽에서 본 흰 칠 네 판 문(0.8×2.05m). 소품은 메이블 방 북쪽 벽에 앞면이 메이블 방(+z)을 향하게 두고, 경첩은 동쪽 문설주(소품의 +x)에 달려 메이블 방 안쪽으로 열린다. 상태: o.open(0~1) 만큼 열린다(1 = 90도, 밤의 상태).',
    build: (o = {}) => {
      const g = grp(); const dw = 0.8, dh = 2.05, col = C.paint;
      rim(g, dw + 0.18, dh + 0.09, 0.09, 0.04, col, 0, (dh + 0.09) / 2, 0.02, { t: 0.003 });
      const lf = leaf(dw - 0.01, dh - 0.01, 0.04, col, [0.42, 0.58], 2);
      lf.add(knob(0.07, 1.0, 0.04, C.brass, 0.02), B(0.06, 0.2, 0.004, C.brass, 0.07, 1.2, 0.023, { ink: false }));
      [0.25, 1.75].forEach((y) => lf.add(B(0.02, 0.1, 0.045, C.brassD, dw - 0.01, y, 0, { ink: false })));
      lf.scale.x = -1; lf.position.set(dw / 2, 0.005, 0.02); lf.rotation.y = (o.open || 0) * PI / 2;
      g.add(lf);
      return g;
    },
  });

  R('bedroom-door', {
    name: '침실 복도 문(붙박이 자물쇠와 열쇠)', room: '맨더슨의 방', kind: 'wall', size: [1.02, 2.15, 0.12],
    desc: '원작 5장: 맨더슨 방의 복도 쪽 문 — 자물쇠와 걸쇠가 정상이었고, 트렌트가 열쇠의 홈(wards)을 살폈다. 같은 형식을 메이블 방의 복도 문(방 안쪽 먼 모서리, 메이드가 아침에 들어오는 문), 마로 방, 마틴 방에도 쓴다. 고증 추정: 흰 칠 네 판 문(0.84×2.06m), 놋쇠 손가락 판과 둥근 손잡이, 놋쇠 열쇠 구멍 판, 무쇠 붙박이 자물쇠에 꽂힌 열쇠, 놋쇠 경첩. 상태: o.open(0~1) 만큼 방 안으로 열린다, o.key = false 이면 열쇠를 뺀다.',
    build: (o = {}) => roomDoor(o),
  });

  R('creeper-window', {
    name: '넝쿨이 두른 맨더슨 방의 창', room: '맨더슨의 방', kind: 'wall', size: [1.14, 1.82, 0.22],
    desc: '원작 5장: 바깥 창틀 주위로 두꺼운 넝쿨(creeper)이 자라 바람에 바스락거리고, 나무 위 새소리가 들린다. 이 창으로 들어온 햇빛이 침대를 비춘다. 트렌트가 구두 두 짝을 마주보며 30분 생각하던 동안의 소리. 고증 추정: 흰 칠 내리닫이 창(1.0×1.6m, 창턱 0.8m), 바깥 붉은 벽돌을 덮은 담쟁이(Virginia creeper) 잎이 유리 너머로 보인다. 상태: o.open(0~1) 만큼 아래 짝이 올라간다.',
    build: (o = {}) => {
      const g = sashWindow(1.0, 1.6, 0.8, o);
      const r = rnd(31);
      for (let i = 0; i < 22; i++) {
        const side = i % 4, t = r();
        const x = side < 2 ? (side ? 0.5 : -0.5) + (r() - 0.5) * 0.08 : -0.5 + t;
        const y = side < 2 ? 0.8 + t * 1.6 : (side === 2 ? 2.4 : 0.8) + (r() - 0.5) * 0.08;
        g.add(S(0.05 + r() * 0.03, r() > 0.3 ? 0x3e6a32 : 0x6a7a2e, x, y, 0.008, { s: [1, 1, 0.25], ink: false }));
      }
      return g;
    },
  });

  // =====================================================================
  // 방 8. 메이블의 침실과 발코니 — 1막 전, 핵심
  // =====================================================================
  R('mabel-bed', {
    name: '메이블의 침대(예술적 취향, 치워진 방)', room: '메이블의 침실', kind: 'floor', size: [1.4, 1.22, 2.06],
    desc: '원작 5장: 연결문과 내리닫이 창 사이 모서리, 머리판을 맨더슨 방과의 칸막이벽에 붙인 침대. 트렌트가 이 침대에 누워 열린 연결문으로 옆방을 보았다(시야 확인). 사건 후 메이블은 "살해된 남편 방과 통하는 방에선 못 잔다"며 손님방으로 옮겼고 소지품을 모두 치워 손님방 같다. 가구는 관습을 벗어났지만 까다로운 예술적 취향. 고증 추정: 1900년대 아츠 앤드 크래프츠풍 흰 칠 참나무 더블 침대(4피트 6인치=1.37m) — 하트 모양 투각을 낸 높은 머리판, 네모 기둥과 납작한 갓, 연한 세이지그린 리넨 덮개. 머리판이 −z. 상태: o.slept 이면 일요일 밤처럼 이불이 젖혀지고 베개가 눌려 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.37, L = 1.98, col = C.paint;
      [-1, 1].forEach((s) => { g.add(B(0.06, 1.2, 0.06, col, s * (W / 2 - 0.03), 0.6, -L / 2 + 0.03, { t: 0.004 })); g.add(B(0.1, 0.02, 0.1, col, s * (W / 2 - 0.03), 1.21, -L / 2 + 0.03, { t: 0.002 })); g.add(B(0.06, 0.7, 0.06, col, s * (W / 2 - 0.03), 0.35, L / 2 - 0.03, { t: 0.004 })); g.add(B(0.05, 0.16, L - 0.1, col, s * (W / 2 - 0.03), 0.3, 0, { t: 0.003 })); });
      const hb = tx('heart-board', 128, 96, (x, w, h) => { x.fillStyle = '#e9e4d6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8b0a0'; x.lineWidth = 2; for (let i = 0; i < 8; i++) x.strokeRect(2 + i * 15.7, 2, 14, h - 4); x.fillStyle = '#5a6a52'; [32, 64, 96].forEach((cx) => { x.beginPath(); x.moveTo(cx, 40); x.bezierCurveTo(cx - 12, 26, cx - 12, 14, cx, 22); x.bezierCurveTo(cx + 12, 14, cx + 12, 26, cx, 40); x.fill(); }); });
      g.add(B(W - 0.12, 0.7, 0.03, col, 0, 0.75, -L / 2 + 0.03, { t: 0.003 }));
      g.add(plane(W - 0.14, 0.68, tmat('heart-board', hb), 0, 0.75, -L / 2 + 0.046));
      g.add(B(W - 0.12, 0.36, 0.03, col, 0, 0.48, L / 2 - 0.03, { t: 0.003 }));
      g.add(B(W - 0.12, 0.2, L - 0.1, C.linen, 0, 0.48, 0, { t: 0.004 }));
      if (o.slept) {
        g.add(B(W - 0.08, 0.05, L - 0.7, C.sage, 0, 0.61, 0.32, { t: 0.003 }), B(W - 0.08, 0.03, 0.4, C.white, 0, 0.6, -0.2, { rx: 0.1, t: 0.002 }));
        g.add(B(0.62, 0.08, 0.32, C.white, -0.28, 0.63, -L / 2 + 0.24, { rx: -0.12, t: 0.003 }));
      } else {
        g.add(B(W - 0.06, 0.06, L - 0.12, C.sage, 0, 0.61, 0.02, { t: 0.003 }));
        [-0.32, 0.32].forEach((x) => g.add(B(0.58, 0.12, 0.34, C.white, x, 0.69, -L / 2 + 0.24, { t: 0.003 })));
        g.add(B(W + 0.02, 0.32, 0.01, C.sage, 0, 0.47, L / 2 - 0.05, { ink: false }));
      }
      return g;
    },
  });

  R('draped-bedside-table', {
    name: '덮개를 씌운 작은 침대 옆 탁자', room: '메이블의 침실', kind: 'floor', size: [0.5, 0.72, 0.5],
    desc: '원작 5장: 침대 양쪽에 덮개 씌운 작은 탁자. 문에서 먼 쪽 탁자 위에 우아한 구리 전기 스탠드(`copper-electric-lamp`). 고증 추정: 지름 45cm 둥근 탁자에 바닥까지 끌리는 연한 세이지그린 리넨 덮개와 레이스 단, 위에 유리판. 두 개를 둔다.',
    build: () => {
      const g = grp();
      g.add(lathe([[0.0, 0.7], [0.225, 0.7], [0.235, 0.66], [0.25, 0.3], [0.255, 0.0], [0.0, 0.0]], C.sage, 0, 0, 0, { seg: 26 }));
      g.add(Y(0.258, 0.258, 0.06, 0xe8e4d6, 0, 0.03, 0, { seg: 26, ink: false }));
      g.add(Y(0.22, 0.22, 0.008, GLASS2, 0, 0.71, 0, { seg: 24, ink: false }));
      return g;
    },
  });

  R('copper-electric-lamp', {
    name: '우아한 구리 전기 스탠드(벽과 잇는 전선)', room: '메이블의 침실', kind: 'hand', size: [0.26, 0.44, 0.56],
    desc: '원작 5장: 문에서 먼 쪽 탁자 위의 우아한 구리 전기 스탠드, 벽과 자유 전선(flex)으로 연결. 다른 조명 스위치들은 문 안쪽 벽에 있어 침대에서 손이 닿지 않는다. 트렌트는 조명이 모두 정상인지 확인했다. 8장: 메이블은 남편 방 불이 켜질 때 늘 반쯤 깬다. 고증 추정: 1900년대 W. A. S. 벤슨풍 망치로 두드린 구리 탁상 스탠드(높이 44cm) — 둥근 받침과 기둥, 구리 꽃잎 갓 안의 탄소 필라멘트 전구(따뜻한 노란빛), 받침의 놋쇠 회전 스위치, 뒤로 늘어진 천 감은 전선. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.11, 0], [0.11, 0.012], [0.09, 0.03], [0.03, 0.05], [0.018, 0.06]], C.copper, 0, 0, 0, { seg: 22 }));
      g.add(Y(0.012, 0.014, 0.34, C.copper, 0, 0.23, 0, { seg: 10 }));
      g.add(S(0.025, C.copperD, 0, 0.18, 0));
      g.add(B(0.02, 0.012, 0.02, C.brass, 0.06, 0.04, 0.0, { t: 0.002 }));
      g.add(lathe([[0.02, 0], [0.06, 0.03], [0.11, 0.09], [0.125, 0.12], [0.12, 0.125]], T.mat(C.copper, { side: THREE.DoubleSide }), 0, 0.44, 0, { seg: 20, rx: PI }));
      g.add(lathe([[0.0, 0], [0.018, 0.005], [0.02, 0.035], [0.008, 0.05]], T.mat(0xf0e0b0, o.lit ? { emissive: 0xa08040 } : undefined), 0, 0.33, 0, { seg: 10, ink: false }));
      if (o.lit) g.add(T.glow(0xfff0b0, 0.03, 0.03, 0.03, 0, 0.355, 0));
      // 전선: 받침 뒤 → 바닥 → 벽(−z)
      g.add(Y(0.0035, 0.0035, 0.34, 0x6a5a48, 0, 0.004, -0.28, { rx: PI / 2, seg: 6, ink: false }));
      return g;
    },
  });

  R('tumbler-switch-plate', {
    name: '문 안쪽 벽의 텀블러 전등 스위치', room: '메이블의 침실', kind: 'wall', size: [0.21, 0.13, 0.06],
    desc: '원작 5장: 구리 스탠드 외의 다른 조명 스위치들은 문 안쪽 벽에 있어 침대에서 손이 닿지 않는다 — 그녀가 일어나 문까지 와야만 옆방의 위장자와 마주칠 수 있었다(11장 시야 조건). 고증 추정: 1900년대 영국 저택의 둥근 마호가니 받침(지름 9cm) 위 놋쇠 텀블러 스위치 둘(천장등·벽등), 높이 1.3m. 상태: o.on = [true,false] 처럼 각 스위치의 켜짐.',
    build: (o = {}) => {
      const g = grp(); const on = o.on || [false, false];
      [-1, 1].forEach((s, i) => {
        const cx = s * 0.055;
        g.add(Y(0.045, 0.048, 0.022, C.mah, cx, 1.3, 0.011, { rx: PI / 2, seg: 18, t: 0.002 }));
        g.add(Y(0.03, 0.032, 0.018, C.brass, cx, 1.3, 0.031, { rx: PI / 2, seg: 16, t: 0.002 }));
        g.add(B(0.012, 0.03, 0.012, C.brass, cx, 1.3 + (on[i] ? -0.006 : 0.006), 0.05, { rx: on[i] ? -0.6 : 0.6, t: 0.001 }));
      });
      return g;
    },
  });

  R('mabel-french-window', {
    name: '발코니로 나가는 키 큰 프랑스식 창(두꺼운 커튼)', room: '메이블의 침실', kind: 'wall', size: [2.2, 2.89, 0.27],
    desc: '원작 5·11·15장: 연결문 맞은편 벽 가운데의 키 큰 프랑스식 창 — 밤에 늘 열어 두고 앞에 커튼을 친다. 커튼은 부드럽고 두꺼운 천이라 바스락거리지 않는다. 마로는 양말 바람으로 꾸러미를 들고 커튼 뒤로 들어가 유리문을 손으로 조금 더 밀어 열고 발코니로 나갔다(10초, 무소음). 9·11장: 유리에 큰 지문 5개(왼손 2, 오른손 3), 왼쪽 문짝 안쪽 면 — 다른 사람들의 작고 오래된 지문 사이. 트렌트는 반대편 유리에 검은 종이를 붙이고 촬영했다. 고증 추정: 흰 칠 두 짝 유리문(각 0.62×2.3m, 유리 10칸), 위 채광창, 청회색 두꺼운 면 벨벳 커튼(바닥까지). 바깥으로 열린다. 상태: o.open(0~1) 바깥(−z)으로 열림, o.drawn 이면 커튼을 친 밤의 상태, o.prints 이면 왼쪽 문짝 안쪽에 회색 지문 5개, o.blackPaper 이면 그 뒤에 검은 종이.',
    build: (o = {}) => {
      const g = grp(); const W = 1.26, H = 2.3, col = C.paint;
      rim(g, W + 0.14, H + 0.4, 0.07, 0.1, col, 0, (H + 0.4) / 2, 0.05, { t: 0.004 });
      g.add(B(W, 0.05, 0.1, col, 0, H + 0.025, 0.05, { t: 0.003 }));
      g.add(M(new THREE.PlaneGeometry(W, 0.28), GLASS, 0, H + 0.19, 0.05, { ink: false }));
      g.add(B(W + 0.08, 0.04, 0.14, 0xb8b0a0, 0, 0.02, 0.07, { t: 0.003 }));
      const op = (o.open || 0) * 1.4;
      [-1, 1].forEach((s) => {
        const lf = glazedLeaf(W / 2 - 0.01, H - 0.04, col, 0.45, 2, 5);
        lf.add(B(0.025, 0.07, 0.02, C.brass, W / 2 - 0.05, 1.05, 0.04, { t: 0.002 }));
        if (s < 0 && o.prints) {
          const tex = [printTex('whorl', 'rgba(150,150,145,.95)', 'grey'), printTex('loop', 'rgba(150,150,145,.95)', 'grey')];
          [[0.3, 1.25], [0.34, 1.2], [0.22, 1.32], [0.26, 1.1], [0.4, 1.38]].forEach(([x, y], i) => lf.add(plane(0.022, 0.03, amat(tex[i % 2].uuid, tex[i % 2]), x, y, 0.003, { rz: (i - 2) * 0.2 })));
        }
        if (s < 0 && o.blackPaper) lf.add(B(0.3, 0.42, 0.001, 0x0a0a0a, 0.31, 1.24, -0.008, { ink: false }));
        if (s > 0) lf.scale.x = -1;
        lf.position.set(s * W / 2, 0.04, 0.04); lf.rotation.y = -s * op; g.add(lf);
      });
      const cv = 0x5a6a74;
      [-1, 1].forEach((s) => {
        const cg = grp();
        const cw = o.drawn ? W / 2 + 0.15 : 0.32;
        cg.add(B(cw, H + 0.3, 0.06, cv, 0, 0, 0, { t: 0.003 }));
        for (let i = 0; i < 4; i++) cg.add(Y(0.025, 0.025, H + 0.3, 0x4e5e68, -cw / 2 + 0.04 + i * (cw - 0.08) / 3, 0, 0.03, { seg: 8, ink: false }));
        cg.position.set(s * (o.drawn ? cw / 2 : W / 2 + 0.25), (H + 0.3) / 2 + 0.02, 0.2); g.add(cg);
      });
      g.add(Y(0.016, 0.016, W + 0.9, C.brassD, 0, H + 0.46, 0.2, { rz: PI / 2, seg: 8, t: 0.002 }));
      return g;
    },
  });

  R('iron-balcony', {
    name: '철제 난간의 작은 발코니', room: '메이블의 침실', kind: 'floor', size: [2.0, 1.07, 0.9],
    desc: '원작 5·11장: 프랑스식 창 밖 철제 난간이 있는 작은 발코니. 바로 아래는 좁은 화단, 그 너머 넓은 잔디밭이 끝에서 급히 꺼지며 과수원 쪽으로. 마로는 철제 난간을 넘어 매달린 뒤 몇 피트만 남기고 부드러운 잔디에 뛰어내렸다("a drop of a few feet"). 고증 추정: 돌 판(2.0×0.9m, 두께 0.12m) 위 검은 연철 난간(높이 0.95m) — 위아래 가로대와 S자 소용돌이 난간살, 모서리 기둥. 발코니 바닥(돌 판 윗면)이 y=0.12, 2층 바닥과 같은 높이로 둔다. 난간 윗면에서 잔디까지 약 4.5m, 매달리면 발끝에서 잔디까지 약 1.3m.',
    build: () => {
      const g = grp(); const W = 2.0, D = 0.9, ft = 0.12, rh = 0.95;
      g.add(B(W, ft, D, C.stone, 0, ft / 2, 0, { t: 0.005 }));
      g.add(B(W + 0.04, 0.03, D + 0.02, C.stoneD, 0, ft - 0.015, 0.01, { t: 0.003 }));
      const rail = (len, x, z, ry) => {
        const r = grp(B(len, 0.03, 0.03, C.iron, 0, ft + rh, 0, { t: 0.002 }), B(len, 0.025, 0.025, C.iron, 0, ft + 0.08, 0, { t: 0.002 }));
        const n = Math.round(len / 0.12);
        for (let i = 0; i <= n; i++) r.add(B(0.014, rh - 0.08, 0.014, C.iron, -len / 2 + i * len / n, ft + 0.08 + (rh - 0.08) / 2, 0, { ink: false }));
        for (let i = 0; i < n; i += 2) r.add(tor(0.04, 0.006, C.iron, -len / 2 + (i + 1) * len / n, ft + rh - 0.12, 0, { ink: false, ts: 14 }));
        r.position.set(x, 0, z); r.rotation.y = ry; return r;
      };
      g.add(rail(W - 0.04, 0, D / 2 - 0.03, 0));
      g.add(rail(D - 0.06, -W / 2 + 0.03, 0, PI / 2), rail(D - 0.06, W / 2 - 0.03, 0, PI / 2));
      [-1, 1].forEach((s) => g.add(B(0.04, rh + 0.04, 0.04, C.iron, s * (W / 2 - 0.03), ft + (rh + 0.04) / 2, D / 2 - 0.03, { t: 0.002 })));
      return g;
    },
  });

  R('mabel-sash-window', {
    name: '서재 입구 바로 위의 내리닫이 창', room: '메이블의 침실', kind: 'wall', size: [1.14, 1.82, 0.22],
    desc: '원작 5장: 메이블 방의 다른 창은 위로 여는 내리닫이(sash) 창 — 서재의 정원 쪽 입구(프랑스식 창) 바로 위. 침대는 연결문과 이 창 사이 모서리에 있다. 이 창 아래 자갈에 "맨더슨"의 발자국이 찍혔다. 고증 추정: 흰 칠 내리닫이 창(1.0×1.6m, 창턱 0.8m), 위 짝 여섯 칸. 상태: o.open(0~1) 만큼 아래 짝이 올라간다.',
    build: (o = {}) => sashWindow(1.0, 1.6, 0.8, o),
  });

  R('mabel-dressing-table', {
    name: '치워진 메이블의 화장대', room: '메이블의 침실', kind: 'floor', size: [1.12, 1.64, 0.5],
    desc: '원작 5장: 화장대 물건, 옷, 모자, 장갑, 베일 등이 모두 치워져 손님방 같다. 10장: 메이블 거실의 거울에 비친 올리브빛 얼굴. 고증 추정: 아츠 앤드 크래프츠풍 흰 칠 화장대(1.1×0.48m) — 위 세 쪽 거울(가운데 고정, 양쪽 접이), 작은 서랍 둘과 무릎 공간, 하트 투각 옆판. 위는 비어 있고 레이스 깔개 한 장과 빈 핀 접시만. 상태: o.open 이면 양쪽 거울이 펼쳐진다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.1, D = 0.48, h = 0.74, col = C.paint;
      g.add(B(W, 0.03, D, col, 0, h - 0.015, 0, { t: 0.004 }));
      [-1, 1].forEach((s) => { g.add(B(0.3, h - 0.03, D - 0.02, col, s * (W / 2 - 0.15), (h - 0.03) / 2, 0, { t: 0.004 })); drawer(g, 0.26, 0.14, s * (W / 2 - 0.15), h - 0.12, D / 2, col, C.brass); drawer(g, 0.26, 0.24, s * (W / 2 - 0.15), h - 0.34, D / 2, col, C.brass); });
      g.add(B(0.5, 0.1, D - 0.04, col, 0, h - 0.08, 0, { t: 0.003 }));
      g.add(B(0.5, 0.004, 0.3, 0xf2eee4, 0, h + 0.002, 0.04, { ink: false }));
      g.add(Y(0.05, 0.05, 0.012, C.porc, 0.25, h + 0.006, 0.08, { seg: 16 }));
      g.add(B(0.5, 0.72, 0.03, col, 0, h + 0.4, -D / 2 + 0.05, { t: 0.003 }), B(0.42, 0.62, 0.005, 0, 0, h + 0.42, -D / 2 + 0.068, { mat: MIRROR, ink: false }));
      g.add(ext(shape([[-0.25, 0], [0.25, 0], [0.15, 0.08], [0, 0.12], [-0.15, 0.08]]), 0.03, col, 0, h + 0.82, -D / 2 + 0.05, { t: 0.002 }));
      [-1, 1].forEach((s) => {
        const wg = grp(B(0.24, 0.6, 0.025, col, s * 0.12, 0, 0, { t: 0.003 }), B(0.2, 0.52, 0.004, 0, s * 0.12, 0, 0.014, { mat: MIRROR, ink: false }));
        wg.position.set(s * 0.25, h + 0.4, -D / 2 + 0.05); wg.rotation.y = o.open ? -s * 0.5 : -s * 1.4; g.add(wg);
      });
      return g;
    },
  });

  // =====================================================================
  // 방 9. 마로의 방 — 1막 전
  // =====================================================================
  R('marlowe-dressing-table', {
    name: '마로의 어지러운 화장대', room: '마로의 방', kind: 'floor', size: [1.0, 1.02, 0.5],
    desc: '원작 5장: 결코 깔끔하지 않은 방. 화장대와 벽난로 선반에 파이프, 주머니칼, 연필, 열쇠, 골프공, 옛 편지, 사진, 작은 상자, 깡통, 병. 9·11장: 트렌트는 검시 동안 이 방에서 가장 뚜렷한 지문이 묻은 일상용품(상아 종이칼·치분 병·호두나무 케이스)을 몰래 "빌려" 갔다가 밤 전에 돌려놓아야 했다. 고증 추정: 참나무 화장대(1.0×0.48m) 위 기울어지는 거울, 서랍 넷. 상태: o.borrowed 이면 종이칼·치분 병·호두 케이스 자리가 비어 먼지 없는 자국만 남는다(검시 시간 타이머 퍼즐).',
    build: (o = {}) => {
      const g = grp(); const W = 1.0, D = 0.48, h = 0.76, col = C.oakL;
      g.add(B(W, 0.03, D, col, 0, h - 0.015, 0, { t: 0.004 }));
      [-1, 1].forEach((s) => { g.add(B(0.32, h - 0.03, D - 0.02, col, s * (W / 2 - 0.16), (h - 0.03) / 2, 0, { t: 0.004 })); drawer(g, 0.28, 0.14, s * (W / 2 - 0.16), h - 0.12, D / 2, col, C.brassD); drawer(g, 0.28, 0.3, s * (W / 2 - 0.16), h - 0.4, D / 2, col, C.brassD); });
      [-1, 1].forEach((s) => g.add(B(0.03, 0.3, 0.03, col, s * 0.24, h + 0.15, -D / 2 + 0.06, { t: 0.002 })));
      const mr = grp(B(0.44, 0.28, 0.02, col, 0, 0, 0, { t: 0.003 }), B(0.38, 0.22, 0.004, 0, 0, 0, 0.012, { mat: MIRROR, ink: false }));
      mr.position.set(0, h + 0.2, -D / 2 + 0.06); mr.rotation.x = -0.1; g.add(mr);
      const top = h;
      // 파이프 둘, 주머니칼, 연필, 열쇠 꾸러미, 골프공, 편지 묶음, 깡통, 병, 작은 상자
      [[-0.38, 0.1, 0.5], [-0.3, 0.16, -0.4]].forEach(([x, z, r]) => { g.add(Y(0.012, 0.01, 0.035, 0x3a2418, x, top + 0.017, z, { seg: 10 })); g.add(Y(0.004, 0.005, 0.12, 0x1a1a1a, x + Math.cos(r) * 0.06, top + 0.006, z + Math.sin(r) * 0.06, { rx: PI / 2, rz: r, seg: 6 })); });
      g.add(B(0.08, 0.01, 0.018, 0x6a4a34, -0.1, top + 0.005, 0.15, { ry: 0.3, t: 0.001 }));
      [0, 1, 2].forEach((i) => g.add(Y(0.0035, 0.0035, 0.17, [0x3a5a3a, 0xc8a050, 0x8a2a22][i], 0.0 + i * 0.012, top + 0.004, 0.12, { rz: PI / 2, ry: 0.2 + i * 0.1, seg: 6, ink: false })));
      g.add(tor(0.016, 0.002, C.steel, 0.14, top + 0.002, 0.14, { rx: PI / 2, ink: false, ts: 10 }), B(0.035, 0.003, 0.008, C.brassD, 0.16, top + 0.003, 0.15, { ink: false }));
      [[0.2, 0.05], [0.25, 0.08]].forEach(([x, z]) => g.add(S(0.021, 0xf0ece0, x, top + 0.021, z)));
      g.add(B(0.12, 0.025, 0.09, C.paperY, 0.33, top + 0.0125, -0.08, { ry: 0.2, t: 0.002 }), B(0.004, 0.026, 0.09, 0x8a2a22, 0.33, top + 0.013, -0.08, { ry: 0.2, ink: false }));
      g.add(Y(0.035, 0.035, 0.05, 0x8a8a7a, -0.15, top + 0.025, -0.1, { seg: 14 }), lathe([[0.025, 0], [0.028, 0.08], [0.012, 0.11], [0.01, 0.13]], C.bottleG, 0.42, top, 0.14, { seg: 12 }));
      g.add(B(0.07, 0.04, 0.05, 0x5a3a22, -0.42, top + 0.02, -0.12, { t: 0.002 }));
      if (o.borrowed) [[0.05, -0.05, 0.25, 0.04], [-0.22, -0.02, 0.05, 0.05], [0.1, 0.02, 0.1, 0.06]].forEach(([x, z, w, d]) => g.add(B(w, 0.001, d, 0x9a8462, x, top + 0.0005, z, { ink: false })));
      else {
        g.add(B(0.26, 0.004, 0.035, C.ivory, 0.05, top + 0.002, -0.05, { ry: 0.15, t: 0.001 }));
        g.add(Y(0.022, 0.022, 0.07, 0xe8e4d8, -0.22, top + 0.035, -0.02, { seg: 12 }));
        g.add(B(0.1, 0.035, 0.06, C.walL, 0.1, top + 0.0175, 0.02, { t: 0.002 }));
      }
      return g;
    },
  });

  R('marlowe-mantelpiece', {
    name: '마로 방 벽난로 선반(사진과 리볼버 케이스)', room: '마로의 방', kind: 'wall', size: [1.6, 1.5, 0.3],
    desc: '원작 5·11장: 벽난로 선반의 사진들 — 마로와 맨더슨의 승마 사진, 알프스 명봉 2점, 16세기 누더기 군복 차림 청년 셋(그중 하나가 마로, 옥스퍼드 연극 — `falstaff-photo`), 마로를 닮은 위엄 있는 노부인 초상. 담배 상자 옆에 납작한 가죽 리볼버 케이스(`revolver-case`). 고증 추정: 흰 칠 목조 벽난로 테(폭 1.6m, 선반 높이 1.3m), 주철 화격자와 갈색 타일. 사진들은 은·가죽 액자에 기대 세웠다. 상태: o.case = false 이면 리볼버 케이스를 치운다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.6, sh = 1.3;
      g.add(B(W, 0.05, 0.3, C.paint, 0, sh + 0.025, 0.15, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(0.22, sh, 0.22, C.paint, s * (W / 2 - 0.11), sh / 2, 0.11, { t: 0.004 })));
      g.add(B(W - 0.44, 0.24, 0.2, C.paint, 0, sh - 0.12, 0.1, { t: 0.003 }));
      g.add(B(0.8, 0.82, 0.03, 0x6a4a34, 0, 0.45, 0.02, { t: 0.003 }), B(0.56, 0.62, 0.04, 0x141414, 0, 0.36, 0.04, { t: 0.003 }));
      g.add(B(0.46, 0.18, 0.18, C.iron, 0, 0.14, 0.1, { t: 0.003 }));
      const frames = [['ride', 0.16, 0.12, -0.6, C.silver], ['alp1', 0.13, 0.1, -0.4, 0x3a2418], ['alp2', 0.13, 0.1, -0.24, 0x3a2418], ['lady', 0.11, 0.15, 0.5, C.silver]];
      frames.forEach(([k, w, h, x, fc]) => {
        const ph = tx('mphoto-' + k, 64, 64, (c, ww, hh) => {
          c.fillStyle = '#c8b890'; c.fillRect(0, 0, ww, hh);
          if (k === 'ride') { c.fillStyle = '#5a4a3a'; c.fillRect(0, 44, ww, 20); c.fillStyle = '#2a2218'; [16, 42].forEach((cx) => { c.fillRect(cx - 10, 28, 20, 10); c.fillRect(cx - 2, 14, 5, 14); c.fillRect(cx - 9, 38, 3, 10); c.fillRect(cx + 6, 38, 3, 10); }); }
          else if (k === 'lady') { c.fillStyle = '#3a3026'; c.beginPath(); c.ellipse(32, 24, 10, 12, 0, 0, 7); c.fill(); c.fillRect(16, 36, 32, 28); c.fillStyle = '#d8ccb0'; c.beginPath(); c.ellipse(32, 26, 7, 9, 0, 0, 7); c.fill(); }
          else { c.fillStyle = '#e8e4dc'; c.fillRect(0, 0, ww, 30); c.fillStyle = '#5a5a5e'; c.beginPath(); c.moveTo(0, 64); c.lineTo(k === 'alp1' ? 34 : 22, 10); c.lineTo(64, 64); c.fill(); c.fillStyle = '#f0f0f2'; c.beginPath(); c.moveTo(k === 'alp1' ? 26 : 14, 22); c.lineTo(k === 'alp1' ? 34 : 22, 10); c.lineTo(k === 'alp1' ? 42 : 30, 22); c.fill(); }
        });
        const f = grp(B(w, h, 0.012, fc, 0, h / 2, 0, { t: 0.002 }), plane(w - 0.025, h - 0.025, tmat('mphoto-' + k, ph), 0, h / 2, 0.0065));
        f.add(B(0.01, h * 0.8, 0.06, fc, 0, h * 0.4, -0.03, { rx: -0.35, ink: false }));
        f.position.set(x, sh + 0.05, 0.13); f.rotation.x = -0.12; g.add(f);
      });
      g.add(B(0.15, 0.06, 0.1, 0x6a4a2a, 0.15, sh + 0.08, 0.15, { t: 0.002 }));
      if (o.case !== false) g.add(B(0.22, 0.035, 0.14, 0x2a1a12, 0.34, sh + 0.0675, 0.15, { t: 0.002 }), B(0.05, 0.012, 0.012, C.brass, 0.34, sh + 0.07, 0.222, { ink: false }));
      return g;
    },
  });

  R('falstaff-photo', {
    name: '폴스타프의 세 부하 분장 사진', room: '마로의 방', kind: 'hand', size: [0.17, 0.006, 0.22],
    desc: '원작 5·11장: 벽난로 선반의 사진 — 16세기 누더기 군복 차림의 청년 셋, 그중 하나가 마로. 『윈저의 즐거운 아낙네들』의 문구와 옥스퍼드 사진관 각인이 있어, 트렌트는 옥스퍼드 칼리지 펠로 친구에게 마로의 연극 경력을 묻는 회신료 선불 전보를 쳤다 → 오렌지 전보 "…played Bardolph Cleon and Mercutio excelled in character acting and imitations…". 고증 추정: 캐비닛 판(16.5×21.5cm) 흑갈색 대지의 알부민 사진. 원문의 문구 자체는 정독 노트에 없으므로 대지 아래에는 배역 이름(Bardolph · Nym · Pistol)만, 오른쪽 아래에 사진관 각인 "OXFORD"를 금박으로 넣는다.',
    build: () => {
      const g = grp(B(0.165, 0.004, 0.215, 0x2a2018, 0, 0.002, 0, { t: 0.002 }));
      const ph = tx('falstaff', 160, 210, (x, w, h) => {
        x.fillStyle = '#2a2018'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#c8b48a'; x.fillRect(12, 12, w - 24, 150);
        x.fillStyle = '#8a7a5a'; x.fillRect(12, 120, w - 24, 42);
        [42, 80, 118].forEach((cx, i) => {
          x.fillStyle = '#3a3026'; x.beginPath(); x.ellipse(cx, 52, 9, 11, 0, 0, 7); x.fill();
          x.fillStyle = '#d8c8a8'; x.beginPath(); x.ellipse(cx, 55, 6, 8, 0, 0, 7); x.fill();
          x.fillStyle = ['#5a4a3a', '#4a3a3a', '#6a5a40'][i]; x.beginPath(); x.moveTo(cx - 14, 66); x.lineTo(cx + 14, 66); x.lineTo(cx + 17, 120); x.lineTo(cx + 6, 120); x.lineTo(cx + 4, 150); x.lineTo(cx - 4, 150); x.lineTo(cx - 6, 120); x.lineTo(cx - 17, 120); x.fill();
          x.strokeStyle = '#2a2018'; x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(cx - 12 + k * 7, 110); x.lineTo(cx - 10 + k * 7, 122); x.stroke(); }
          x.fillStyle = '#7a7a7e'; x.fillRect(cx + 12, 70, 2, 60);
        });
        textLines(x, ['Bardolph · Nym · Pistol'], w / 2, 178, 0, 'italic 11px serif', '#c9a24a');
        textLines(x, ['OXFORD'], w - 30, 198, 0, 'bold 9px serif', '#c9a24a');
      });
      g.add(flat(0.163, 0.213, tmat('falstaff', ph), 0, 0.0042, 0));
      return g;
    },
  });

  R('little-arthur-revolver', {
    name: '마로의 리볼버 "Little Arthur"(J. M. 각인)', room: '마로의 방', kind: 'hand', size: [0.17, 0.025, 0.11],
    desc: '원작 5·6·15장의 흉기. 작고 가볍고 정교한 미국 제품, 미국에서 수십만 명이 엉덩이 주머니에 지니는 모델 — 버너가 "Little Arthur"라 부른다. 개머리에 "J. M." 각인(둘을 구별하라고 맨더슨이 제안). 마로가 올해 맨더슨의 권유로 사서 버너에게 한 달 사격을 배웠다. 일요일 밤 맨더슨이 마로 방에서 몰래 가져갔고, 8번 그린에서 몸싸움 끝에 컵플스가 약 1야드 거리에서 쏘았다. 마로가 주워 서재에서 손수건과 펜대로 장전을 풀고 닦아 케이스에 되돌렸다 — 트렌트가 발견할 때 "very carefully cleaned". 고증 추정: .32구경 중절식 해머리스 주머니 리볼버(길이 17cm, 5연발), 니켈 도금, 경화고무 손잡이와 은 각인판.',
    build: () => revolver({ initials: true }),
  });

  R('revolver-case', {
    name: '납작한 가죽 리볼버 케이스(낱개 탄약)', room: '마로의 방', kind: 'hand', size: [0.22, 0.16, 0.2],
    desc: '원작 5장: 벽난로 선반 담배 상자 옆의 납작한 가죽 케이스 — 안에 작고 가벼운 정교한 리볼버와 낱개 탄약 20여 발. 15장: 마로가 2층에 올라가 먼저 자기 방에서 리볼버와 탄약을 케이스에 되돌리고 불을 껐다. 고증 추정: 짙은 갈색 가죽 경첩 상자(22×14×3.5cm), 안은 진녹색 베이즈 홈, .32 탄약 22발(놋쇠 탄피, 납 탄두). 상태: o.empty 이면 리볼버 홈이 비어 있다(일요일 밤 9시 반~11시 반), o.closed 이면 뚜껑이 닫힌다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.22, D = 0.14;
      g.add(B(W, 0.025, D, 0x2a1a12, 0, 0.0125, 0, { t: 0.002 }));
      g.add(B(W - 0.01, 0.003, D - 0.01, C.baize, 0, 0.0255, 0, { ink: false }));
      const lid = grp(B(W, 0.012, D, 0x2a1a12, 0, 0.006, D / 2, { t: 0.002 }), B(W - 0.01, 0.002, D - 0.01, C.baize, 0, -0.0005, D / 2, { ink: false }));
      lid.position.set(0, 0.025, -D / 2); lid.rotation.x = o.closed ? 0 : -1.9; g.add(lid);
      if (o.closed) return g;
      if (!o.empty) { const rv = revolver({ initials: true }); rv.scale.set(0.95, 0.95, 0.95); rv.position.set(-0.02, 0.016, 0.0); g.add(rv); }
      else g.add(B(0.16, 0.002, 0.1, 0x2f4a30, -0.02, 0.027, 0, { ink: false }));
      for (let i = 0; i < 22; i++) { const x = 0.075 + (i % 2) * 0.016, z = -0.06 + Math.floor(i / 2) * 0.011; g.add(Y(0.0042, 0.0042, 0.016, C.brass, x, 0.028, z, { rz: PI / 2, seg: 8, ink: false })); g.add(S(0.0038, C.lead, x + 0.009, 0.028, z, { ink: false })); }
      return g;
    },
  });

  R('ivory-paper-knife', {
    name: '큰 상아 종이칼', room: '마로의 방', kind: 'hand', size: [0.3, 0.01, 0.045],
    desc: '원작 9·11장: 트렌트가 검시 동안 화이트 게이블스에서 몰래 "빌려 온" 비교 자료 1번 — 큰 상아 종이칼(paper-knife). 넓은 칼날을 램프블랙으로 검사했다(흰 바탕이라 검은 가루). 밤 전에 마로 방에 돌려놓아야 한다. 고증 추정: 길이 30cm, 넓은 칼날(4cm)의 누렇게 바랜 상아 종이칼, 손잡이 끝 은 테. 상태: o.dusted 이면 칼날에 램프블랙으로 현출한 엄지 지문 하나.',
    build: (o = {}) => {
      const g = grp();
      g.add(ext(shape([[-0.15, 0], [0.04, -0.02], [0.15, 0.0], [0.04, 0.022]]), 0.004, C.ivory, 0.0, 0.002, 0, { rx: -PI / 2, t: 0.0015 }));
      g.add(B(0.07, 0.008, 0.018, 0xdcceb0, -0.11, 0.004, 0, { t: 0.0015 }));
      g.add(B(0.006, 0.0085, 0.02, C.silver, -0.073, 0.004, 0, { ink: false }));
      if (o.dusted) { const pt = printTex('arch', 'rgba(20,20,20,.9)', 'black'); g.add(flat(0.022, 0.03, amat(pt.uuid, pt), 0.05, 0.0045, 0, { rz: PI / 2 })); }
      return g;
    },
  });

  R('dentifrice-bottle', {
    name: '치분(dentifrice) 병', room: '마로의 방', kind: 'hand', size: [0.05, 0.1, 0.05],
    desc: '원작 9·11장: 트렌트가 빌려 온 비교 자료 3번 — 치약/치분 병. 마로 방의 일상 화장용품이라 마로 지문이 가장 뚜렷하다. 고증 추정: 1900년대 영국 약국 치분(tooth powder)의 흰 젖빛 유리 둥근 병(높이 9cm), 니켈 돌림 뚜껑, 종이 라벨 "TOOTH POWDER"(상표 없이). 상태: o.dusted 이면 회색 가루로 현출한 지문 둘.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.022, 0], [0.024, 0.004], [0.024, 0.07], [0.016, 0.078], [0.014, 0.084]], 0xeae6dc, 0, 0, 0, { seg: 16 }));
      g.add(Y(0.017, 0.017, 0.016, C.nickel, 0, 0.09, 0, { seg: 16, t: 0.0015 }));
      const lb = card('tooth-label', 96, 48, '#f0e8d0', [['TOOTH', 14, 16, 'bold'], ['POWDER', 14, 34, 'bold']], (x, w, h) => { x.strokeStyle = '#2a4a6a'; x.lineWidth = 2; x.strokeRect(3, 3, w - 6, h - 6); });
      g.add(M(new THREE.CylinderGeometry(0.0245, 0.0245, 0.035, 16, 1, true, -0.8, 1.6), tmat('tooth-label', lb), 0, 0.035, 0, { ink: false }));
      if (o.dusted) { const pw = printTex('whorl', 'rgba(130,130,125,.95)', 'grey2'); [[2.2], [2.6]].forEach(([a], i) => g.add(plane(0.012, 0.016, amat(pw.uuid, pw), Math.sin(a) * 0.0248, 0.05 + i * 0.01, Math.cos(a) * 0.0248, { ry: a }))); }
      return g;
    },
  });

  R('walnut-case', {
    name: '광택 나는 호두나무 작은 케이스', room: '마로의 방', kind: 'hand', size: [0.14, 0.04, 0.08],
    desc: '원작 9·11장: 트렌트가 빌려 온 비교 자료 4번 — 광택 나는 호두나무 작은 케이스(walnut case). 내용물은 원문에 없다(정독 노트 11-11)이라 열지 않는다. 고증 추정: 결이 고운 호두나무 경첩 상자(14×8×4cm), 놋쇠 걸쇠와 작은 경첩, 니스 광택. 상태: o.dusted 이면 뚜껑에 회색 지문 둘.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.14, 0.026, 0.08, C.wal, 0, 0.013, 0, { t: 0.002 }));
      g.add(B(0.142, 0.012, 0.082, C.walL, 0, 0.032, 0, { t: 0.002 }));
      g.add(B(0.014, 0.014, 0.004, C.brass, 0, 0.026, 0.042, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.016, 0.006, 0.004, C.brass, s * 0.04, 0.026, -0.041, { ink: false })));
      if (o.dusted) { const pw = printTex('loop', 'rgba(150,150,145,.95)', 'grey'); [[-0.02, 0.4], [0.015, 0.2]].forEach(([x, r]) => g.add(flat(0.018, 0.024, amat(pw.uuid, pw), x, 0.0385, 0.005, { rz: r }))); }
      return g;
    },
  });

  R('marlowe-boot-row', {
    name: '창 아래 한 줄로 놓인 마로의 구두와 부츠', room: '마로의 방', kind: 'floor', size: [1.92, 0.24, 0.31],
    desc: '원작 5·11장: 창 아래 구두·부츠 한 줄 — 트렌트가 테이프로 몇 켤레를 쟀다(휘파람). 마로 구두는 맨더슨보다 대략 구두 한 치수(one shoemaker\'s size) 길고 넓다 → 에나멜 구두를 신을 수 없었던 사람. 고증 추정: 길이 29cm 안팎의 갈색 브로그, 검은 옥스퍼드, 테니스화, 골프화, 승마용 긴 갈색 부츠 한 켤레, 반장화 한 켤레 — 맨더슨 것보다 크고 모양이 제각각. 부츠가 섞여 있다(맨더슨에게는 부츠가 없다).',
    build: () => {
      const g = grp(); const L = 0.29, W = 0.1;
      const kinds = [[C.brownSh, 'shoe'], [C.black, 'shoe'], [0xe8e2d2, 'shoe'], [0x5a3a22, 'shoe'], [0x4a2e1c, 'riding'], [C.black, 'half']];
      kinds.forEach(([c, k], i) => {
        const x = -0.82 + i * 0.33;
        [-1, 1].forEach((s) => {
          const sh = shoe({ simple: true, col: c, L, W, H: 0.075, soleCol: c === 0xe8e2d2 ? 0x3a3a3a : 0x2a1e16 });
          sh.position.set(x + s * 0.06, 0, 0); g.add(sh);
          if (k !== 'shoe') g.add(Y(0.045, 0.048, k === 'riding' ? 0.24 : 0.12, c, x + s * 0.06, 0.02 + (k === 'riding' ? 0.12 : 0.06), -L * 0.2, { seg: 12 }));
        });
      });
      return g;
    },
  });

  R('corner-sticks-books', {
    name: '구석의 지팡이·낚싯대와 책 더미', room: '마로의 방', kind: 'floor', size: [0.76, 1.9, 0.26],
    desc: '원작 5장: 한 구석에 지팡이와 낚싯대, 다른 구석에 책 더미. 말·자동차·요트·스포츠를 맡은 비서의 방. 고증 추정: 놋쇠 테 두른 참나무 지팡이 통에 물푸레나무·말라카 지팡이 셋과 접은 낚싯대 둘, 옆 바닥에 쌓은 책 더미(철도 안내서, 체스 기보, 옥스퍼드 교과서, 소설). 두 구석 것을 하나로 묶은 소품이니 나눠 놓아도 된다.',
    build: () => {
      const g = grp();
      g.add(Y(0.12, 0.12, 0.5, C.oakL, -0.25, 0.25, 0, { seg: 16 }));
      [0.04, 0.46].forEach((y) => g.add(tor(0.122, 0.008, C.brass, -0.25, y, 0, { rx: PI / 2, ink: false, ts: 18 })));
      [[0.03, 0x8a6a42, 0.95, -0.05, 0.08], [0.0, 0x4a3a28, 0.92, 0.05, -0.06], [-0.05, 0x6a4a2a, 0.9, 0.0, 0.0]].forEach(([dx, c, hh, rz, rx], i) => { g.add(Y(0.012, 0.014, hh, c, -0.25 + dx, 0.47 + hh / 2 - 0.05, -0.02 + i * 0.03, { rz, rx, seg: 8 })); if (i < 2) g.add(tor(0.04, 0.012, c, -0.25 + dx + 0.04, 0.42 + hh, -0.02 + i * 0.03, { arc: PI, ts: 10, rz: rz })); });
      [0, 1].forEach((i) => g.add(Y(0.006, 0.012, 1.4, C.walL, -0.3 + i * 0.05, 0.75 + 0.45, 0.05, { seg: 6, rz: -0.04 - i * 0.03 })));
      g.add(Y(0.03, 0.03, 0.025, C.brassD, -0.26, 0.62, 0.08, { rz: PI / 2, seg: 12 }));
      const cols = [0x3a4a5a, 0x6a2a22, 0xc8b48a, 0x2f4a3a, 0x5a4a3a, 0x8a6a3a, 0x3a2a3a];
      cols.forEach((c, i) => g.add(B(0.24 - (i % 3) * 0.02, 0.04 + (i % 2) * 0.015, 0.17 + (i % 2) * 0.03, c, 0.22 + (i % 2) * 0.02, 0.025 + i * 0.05, 0.0, { ry: (i % 3 - 1) * 0.2, t: 0.002 })));
      return g;
    },
  });

  R('etching-frame', {
    name: '마로 방의 에칭과 수채 스케치(액자)', room: '마로의 방', kind: 'wall', size: [0.5, 0.42, 0.03],
    desc: '원작 5장: 벽에 훌륭한 에칭 2점과 수채 스케치, 옷장 끝에 걸지 않은 액자 판화. 화가인 트렌트가 눈여겨본 취향. 고증 추정: 흰 대지에 넣은 가는 참나무 액자(50×42cm), 중심 높이 1.6m. o.v = 0(템스 강 부두 에칭) | 1(대성당 에칭) | 2(바닷가 수채).',
    build: (o = {}) => {
      const g = grp(); const v = (o.v || 0) % 3;
      rim(g, 0.5, 0.42, 0.022, 0.025, C.oakL, 0, 1.6, 0.0125, { t: 0.002 });
      g.add(B(0.46, 0.38, 0.004, 0xeee8da, 0, 1.6, 0.004, { ink: false }));
      const et = tx('etching-' + v, 128, 96, (x, w, h) => {
        x.fillStyle = v === 2 ? '#e8e2d0' : '#e4dcc8'; x.fillRect(0, 0, w, h); x.strokeStyle = v === 2 ? '#6a8aa0' : '#3a3530'; x.lineWidth = 1;
        if (v === 0) { for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(10 + i * 9, 70); x.lineTo(12 + i * 9, 20 + (i % 4) * 8); x.stroke(); } for (let i = 0; i < 18; i++) { x.beginPath(); x.moveTo(0, 72 + i * 1.3); x.lineTo(w, 72 + i * 1.3); x.stroke(); } }
        else if (v === 1) { x.beginPath(); x.moveTo(30, 90); x.lineTo(30, 30); x.lineTo(64, 6); x.lineTo(98, 30); x.lineTo(98, 90); x.stroke(); for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(44 + i * 10, 60, 4, PI, 0); x.stroke(); } }
        else { x.fillStyle = 'rgba(110,150,180,.6)'; x.fillRect(0, 50, w, 46); x.fillStyle = 'rgba(200,180,130,.7)'; x.fillRect(0, 80, w, 16); x.fillStyle = 'rgba(120,110,100,.7)'; x.beginPath(); x.moveTo(80, 50); x.lineTo(96, 30); x.lineTo(110, 50); x.fill(); }
      });
      g.add(plane(0.3, 0.22, tmat('etching-' + v, et), 0, 1.6, 0.007));
      return g;
    },
  });

  // =====================================================================
  // 방 10. 차고 — 1막 전 (2막 회상: 달빛 도로)
  // =====================================================================
  R('northumberland-car', {
    name: '15마력 4기통 노섬벌랜드 투어러(후사경)', room: '차고', kind: 'floor', size: [1.74, 1.98, 4.02],
    desc: '원작 6·11·15장: 맨더슨의 차, 15마력 4기통 "노섬벌랜드"(Northumberland) — 보통 중간 출력. 버너는 차고에서 발판(footboard)에 앉아 증언했다. 운전석 앞 방풍 유리(screen) 오른쪽에 돌출된 작은 사각 후사경(back-reflector): 출발 순간 이 거울에 몇 야드 뒤 길에 서서 바라보는 맨더슨의 얼굴이 달빛을 정면으로 받아 비쳤다(2막 퍼즐: 거울 각도). 마로는 그날 밤 전조등 없이 달려 6시 30분 사우샘프턴에 닿았다. 시신을 실은 장면은 재현하지 않는다(설계서 0절). 고증 추정: 1909년 영국제 15마력 오픈 투어러(전장 4.0m, 축거 2.9m) — 놋쇠 벌집 라디에이터, 아세틸렌 전조등 둘과 석유 옆등 둘, 나무 바퀴살(810×90 타이어), 단추 박은 가죽 앞뒤 좌석, 접은 캔버스 지붕, 오른쪽 운전대와 바깥 변속·브레이크 레버, 고무 공 경적, 진녹색 차체에 검은 흙받이. 앞이 +z. 상태: o.lamps 이면 전조등이 켜진다, o.hood 이면 지붕을 편다, o.rug 이면 뒷좌석 바닥에 개어 둔 무릎 깔개.',
    build: (o = {}) => {
      const g = grp(); const body = 0x2e4436, bodyD = 0x22332a, wing = 0x161618, leat = 0x3a2418;
      const wr = 0.405, track = 1.36, wb = 2.9, zf = 1.45, zr = zf - wb;
      // 바퀴(나무 살 12개)
      [zf, zr].forEach((z) => [-1, 1].forEach((s) => {
        const wg = grp(Y(wr, wr, 0.09, C.rubber, 0, 0, 0, { rz: PI / 2, seg: 24, t: 0.004 }), Y(wr - 0.045, wr - 0.045, 0.06, 0x8a6a42, 0, 0, 0, { rz: PI / 2, seg: 24, ink: false }), Y(0.09, 0.09, 0.12, C.brass, 0, 0, 0, { rz: PI / 2, seg: 14, t: 0.002 }));
        for (let i = 0; i < 12; i++) wg.add(B(0.035, wr - 0.13, 0.03, 0xb08a52, 0, 0, 0, { rx: i / 12 * PI * 2, ink: false }).translateY(0));
        wg.children.slice(3).forEach((sp, i) => { const a = i / 12 * PI * 2; sp.position.set(0, Math.cos(a) * (wr - 0.07) / 2 * 1.05, Math.sin(a) * (wr - 0.07) / 2 * 1.05); sp.rotation.x = a; });
        wg.position.set(s * track / 2, wr, z); g.add(wg);
      }));
      // 차대와 발판
      [-1, 1].forEach((s) => g.add(B(0.07, 0.15, 3.7, 0x1a1a1a, s * 0.4, 0.58, -0.05, { t: 0.003 })));
      [-1, 1].forEach((s) => { g.add(B(0.3, 0.025, 1.9, 0x2a2a2a, s * 0.72, 0.44, -0.0, { t: 0.003 })); g.add(B(0.3, 0.004, 1.86, 0x4a4a48, s * 0.72, 0.455, 0, { ink: false })); });
      // 흙받이(바퀴 위 호)
      [zf, zr].forEach((z) => [-1, 1].forEach((s) => { for (let i = 0; i < 5; i++) { const a = PI * 0.12 + i * PI * 0.19; g.add(B(0.16, 0.012, 0.2, wing, s * track / 2, wr + Math.sin(a) * (wr + 0.06), z + Math.cos(a) * (wr + 0.06) * (z > 0 ? 1 : -1), { rx: (z > 0 ? -1 : 1) * (PI / 2 - a), t: 0.002 })); } }));
      // 라디에이터·보닛
      g.add(B(0.6, 0.66, 0.1, C.brass, 0, 0.98, zf + 0.38, { t: 0.004 }));
      const hc = tx('honeycomb', 64, 64, (x, w, h) => { x.fillStyle = '#2a2418'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a7a4a'; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) x.strokeRect(c * 6.4 + (r % 2) * 3, r * 6.4, 5, 5); });
      g.add(plane(0.5, 0.56, tmat('honeycomb', hc), 0, 0.98, zf + 0.432));
      g.add(Y(0.035, 0.035, 0.05, C.brass, 0, 1.34, zf + 0.38, { seg: 12 }));
      g.add(B(0.6, 0.5, 0.95, body, 0, 1.05, zf - 0.13, { t: 0.004 }));
      for (let i = 0; i < 6; i++) [-1, 1].forEach((s) => g.add(B(0.004, 0.2, 0.025, 0x1a2a22, s * 0.302, 1.02, zf - 0.45 + i * 0.12, { ink: false })));
      g.add(B(0.62, 0.02, 0.95, bodyD, 0, 1.31, zf - 0.13, { t: 0.002 }));
      // 계기판(scuttle)과 방풍 유리, 후사경(오른쪽, −x 가 운전석 쪽인 오른쪽)
      g.add(B(1.2, 0.36, 0.2, body, 0, 1.12, zf - 0.7, { t: 0.004 }));
      const scr = grp(); rim(scr, 1.1, 0.5, 0.03, 0.03, C.brass, 0, 0, 0, { t: 0.002 }); scr.add(M(new THREE.PlaneGeometry(1.04, 0.44), GLASS, 0, 0, 0, { ink: false }));
      scr.position.set(0, 1.55, zf - 0.72); scr.rotation.x = -0.05; g.add(scr);
      const mir = grp(B(0.012, 0.012, 0.12, C.brass, 0, 0, -0.06, { ink: false }), B(0.1, 0.08, 0.012, C.brass, 0, 0, -0.12, { t: 0.002 }), B(0.085, 0.065, 0.004, 0, 0, 0, -0.127, { mat: MIRROR, ink: false }));
      mir.position.set(-0.6, 1.62, zf - 0.72); mir.rotation.y = 0.5; g.add(mir);
      // 차체 옆판과 좌석
      [-1, 1].forEach((s) => { g.add(B(0.04, 0.42, 1.0, body, s * 0.6, 0.88, zf - 1.3, { t: 0.003 })); g.add(B(0.04, 0.52, 1.1, body, s * 0.64, 0.93, zr + 0.35, { t: 0.003 })); });
      g.add(B(1.2, 0.4, 0.04, body, 0, 0.88, zf - 1.82, { t: 0.003 }), B(1.28, 0.52, 0.06, body, 0, 0.93, zr - 0.22, { t: 0.003 }));
      g.add(B(1.12, 0.14, 0.5, leat, 0, 0.88, zf - 1.3, { t: 0.003 }), B(1.12, 0.42, 0.14, leat, 0, 1.12, zf - 1.62, { rx: -0.12, t: 0.003 }));
      g.add(B(1.2, 0.14, 0.55, leat, 0, 0.92, zr + 0.25, { t: 0.003 }), B(1.2, 0.48, 0.16, leat, 0, 1.2, zr - 0.08, { rx: -0.12, t: 0.003 }));
      for (let i = 0; i < 5; i++) g.add(S(0.01, 0x1e120c, -0.44 + i * 0.22, 1.18, zf - 1.56, { ink: false }));
      // 운전대(오른쪽 −x)와 레버, 경적
      g.add(Y(0.022, 0.022, 0.62, 0x1a1a1a, -0.3, 1.15, zf - 0.95, { rx: 0.9, seg: 8 }));
      g.add(tor(0.2, 0.016, 0x3a2418, -0.3, 1.38, zf - 1.15, { rx: 0.9 - PI / 2, ts: 22 }));
      [0, 1].forEach((i) => g.add(Y(0.012, 0.012, 0.55, C.brass, -0.68, 0.85, zf - 1.15 - i * 0.12, { rx: -0.25 + i * 0.1, seg: 8 })));
      g.add(lathe([[0.008, 0], [0.012, 0.15], [0.05, 0.25], [0.07, 0.27]], C.brass, -0.66, 1.25, zf - 0.75, { rx: PI / 2 + 0.3, seg: 12 }), S(0.04, 0x1a1a1a, -0.66, 1.26, zf - 0.6));
      // 등: 아세틸렌 전조등(놋쇠) 둘, 석유 옆등 둘
      [-1, 1].forEach((s) => {
        g.add(Y(0.11, 0.11, 0.2, C.brass, s * 0.48, 1.0, zf + 0.42, { rx: PI / 2, seg: 18, t: 0.003 }));
        g.add(Y(0.1, 0.1, 0.01, o.lamps ? 0 : 0xd8d8c8, s * 0.48, 1.0, zf + 0.525, { rx: PI / 2, seg: 18, ink: false, mat: o.lamps ? T.mat(0xfff0c0, { emissive: 0xffe0a0 }) : undefined }));
        g.add(Y(0.012, 0.012, 0.3, C.brass, s * 0.48, 0.85, zf + 0.42, { seg: 6 }));
        g.add(B(0.11, 0.15, 0.11, C.brass, s * 0.64, 1.12, zf - 0.68, { t: 0.002 }), B(0.06, 0.06, 0.005, 0xc84a2a, s * 0.64, 1.13, zf - 0.62, { ink: false }));
      });
      if (o.lamps) [-1, 1].forEach((s) => g.add(T.glow(0xfff2c8, 0.12, 0.12, 0.02, s * 0.48, 1.0, zf + 0.535)));
      // 예비 타이어(오른쪽 발판 앞), 번호판(글자 없음), 접은/편 지붕
      g.add(tor(0.36, 0.045, C.rubber, -0.83, 0.86, zf - 0.85, { ry: PI / 2, ts: 24 }));
      [[zf + 0.46, 0.92], [zr - 0.27, 0.72]].forEach(([z, y]) => g.add(B(0.5, 0.12, 0.012, 0x111111, 0, y, z, { t: 0.002 })));
      if (o.hood) { g.add(B(1.3, 0.03, 1.8, 0x3a3630, 0, 1.92, zr + 0.7, { t: 0.004 })); [-1, 1].forEach((s) => [zr - 0.1, zr + 0.7, zf - 1.75].forEach((z) => g.add(Y(0.012, 0.012, 0.75, C.black, s * 0.62, 1.55, z, { seg: 6 })))); }
      else { g.add(B(1.3, 0.22, 0.3, 0x3a3630, 0, 1.3, zr - 0.38, { t: 0.004 })); g.add(B(1.32, 0.04, 0.04, C.black, 0, 1.2, zr - 0.3, { ink: false })); }
      if (o.rug) g.add(B(0.6, 0.06, 0.4, 0x5a4a3a, 0.1, 0.65, zr + 0.75, { ry: 0.2, t: 0.003 }));
      return g;
    },
  });

  R('packing-crate', {
    name: '트렌트가 걸터앉은 나무 상자', room: '차고', kind: 'floor', size: [0.72, 0.5, 0.52],
    desc: '원작 6장: 한낮 태양을 피하는 서늘한 차고, 버너는 자동차 발판에 앉고 트렌트는 나무 상자(crate)에 앉아 대화했다. 운전기사가 손목 골절로 부재라 차 일은 직접 한다. 고증 추정: 미국에서 부친 짐용 송판 상자(72×52×50cm), 모서리 쇠띠, 스텐실로 찍은 화물 표시(받는 곳만). 뚜껑은 못을 박아 닫혀 있다.',
    build: () => {
      const g = grp(); const W = 0.72, D = 0.52, H = 0.5;
      g.add(B(W, H, D, C.deal, 0, H / 2, 0, { t: 0.004 }));
      const st = tx('crate-side', 128, 96, (x, w, h) => { x.fillStyle = '#d2bc8e'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(80,60,40,.35)'; for (let i = 1; i < 4; i++) x.fillRect(0, i * 24, w, 2); textLines(x, ['WHITE GABLES', 'MARLSTONE'], w / 2, 40, 18, 'bold 13px monospace', 'rgba(40,40,50,.7)'); });
      g.add(plane(W - 0.02, H - 0.02, tmat('crate-side', st), 0, H / 2, D / 2 + 0.002));
      [-1, 1].forEach((s) => { g.add(B(0.05, H + 0.004, D + 0.004, 0xb09a6a, s * (W / 2 - 0.025), H / 2, 0, { t: 0.002 })); g.add(B(W + 0.004, 0.025, 0.01, C.iron, 0, s > 0 ? H - 0.03 : 0.03, D / 2 + 0.004, { ink: false })); });
      for (let i = 0; i < 3; i++) g.add(B(W - 0.02, 0.004, 0.16, 0xc8b080, 0, H + 0.002, -0.17 + i * 0.17, { ink: false }));
      return g;
    },
  });

  // Garage itinerary. Keep the desk footprint and pick volume of the former
  // paper prop. The reader supplies the total and the night speed.
  R('road-guide-book', {
    name:'도로 안내서', room:'차고', kind:'hand', size:[0.25,0.012,0.34],
    desc:'차고 작업대에 놓인 자동차 도로 안내서. 연필로 사우샘프턴 쪽 페이지를 표시했다.',
    build:()=>{
      const g=grp(), cloth=0x294740;
      const route=tx('road-itinerary',700,1100,(x,w,h)=>{
        const random=rnd(193);
        const paper=x.createLinearGradient(0,0,w,0);
        [[0,'#ae8b56'],[.05,'#d9bf90'],[.14,'#f1dfb9'],[.83,'#f6eaca'],[1,'#dec498']].forEach(stop=>paper.addColorStop(...stop));
        x.fillStyle=paper;x.fillRect(0,0,w,h);
        for(let j=0;j<7500;j++){
          x.fillStyle=j%2?'rgba(123,80,42,.12)':'rgba(255,247,227,.32)';
          x.fillRect(random()*w,random()*h,1+random()*3,.8+random());
        }
        const line=(path,c,width)=>{
          x.lineWidth=width;x.strokeStyle=c;x.stroke(new Path2D(path));
        };
        const type=(words,px,py,size,ink,align='left')=>{
          x.font='700 '+size+'px "Gowun Batang", "AppleMyungjo", Batang, serif';
          x.textAlign=align;x.textBaseline='middle';x.fillStyle=ink;x.fillText(words,px,py);
        };
        const ink='#242722',green='#144740',rust='#883820';
        x.strokeStyle=green;x.lineWidth=4;x.strokeRect(52,32,615,1036);
        x.lineWidth=1.5;x.strokeRect(61,41,597,1018);
        type('도로 안내서',355,118,75,green,'center');
        line('M 98 184 H 623 M 98 193 H 623',green,2);
        const towns=['말스톤','비숍스브리지','솔즈베리','사우샘프턴'];
        const miles=['5마일','99마일','22마일'];
        // One continuous route, with a mileage halfway between each pair
        // of stops. Never break a place name or separate a unit.
        for(let n=0;n<3;n++){
          const y=260+n*238;
          line('M 128 '+y+' v 238',green,11);
          line('M 128 '+y+' v 238','#eee2c4',3);
          line('M 154 '+(y+119)+' h 176','#945b3a',2);
          type(miles[n],598,y+119,70,rust,'right');
        }
        towns.forEach((name,n)=>{
          const y=260+n*238;
          x.fillStyle='#f6e8c3';x.beginPath();x.arc(128,y,19,0,Math.PI*2);x.fill();
          x.strokeStyle=green;x.lineWidth=6;x.stroke();
          x.fillStyle=green;x.beginPath();x.arc(128,y,7,0,Math.PI*2);x.fill();
          type(name,180,y,69,ink);
        });
        // Graphite at the marked destination, clear of all numerals.
        x.lineCap='round';
        line('M 169 1027 Q 350 1010 545 1029 M 255 1030 Q 406 1020 514 1031','rgba(55,57,60,.72)',3);
        line('M 589 927 L 639 927 L 639 976','#a78f66',2);
        x.fillStyle='#ceb58a';x.beginPath();x.moveTo(589,927);x.lineTo(639,927);x.lineTo(639,977);x.fill();
      });
      // A green cloth cover, binding and the dog-eared leaf. The three
      // outlines coincide with the old sheets and tape in room coordinates.
      g.add(B(.21,.0015,.33,cloth,.02,.00075,0,{ry:-.06,t:.001,edges:false}));
      g.add(B(.21,.008,.33,0xc3a477,-.02,.0055,.005,{ry:.08,t:.001,edges:false}));
      g.add(flat(.2058,.3234,tmat('road-itinerary',route),-.02,.01045,.005,{rz:.08}));
      g.add(B(.004,.004,.33,cloth,-.02-.103*Math.cos(.08),.009,.005+.103*Math.sin(.08),{ry:.08,ink:false}));
      g.addEventListener('added',function readPage(){
        g.removeEventListener('added',readPage);
        if(g.userData.spaceEntry||!g.userData.propDef)return;
        // Face only the isolated page to the existing hand camera.
        g.rotation.set(.69,.355,0,'YXZ');
        g.position.applyEuler(g.rotation);
      });
      return g;
    },
  });

  R('garage-workbench', {
    name: '차고 작업대(휘발유 깡통·펌프·연장)', room: '차고', kind: 'floor', size: [1.8, 1.48, 0.62],
    desc: '고증 추정: 원작은 차고가 집 뒤 조금 떨어진 서늘한 곳이라고만 한다(6장). 1900년대 저택 "모터 하우스"의 송판 작업대 — 바이스, 렌치와 스패너를 건 벽판, 2갤런 휘발유 깡통 둘(붉은 칠, "MOTOR SPIRIT"), 타이어 공기 펌프, 아세틸렌 램프용 카바이드 통, 기름 묻은 걸레. 마로가 밤새 달리려고 연료를 채운 곳.',
    build: () => {
      const g = grp(); const W = 1.8, D = 0.6, h = 0.86;
      g.add(B(W, 0.06, D, C.deal, 0, h - 0.03, 0, { t: 0.004 }));
      legs(g, W - 0.04, D - 0.04, h - 0.06, 0.07, C.pineD);
      g.add(B(W - 0.1, 0.03, D - 0.1, C.pineD, 0, 0.2, 0, { t: 0.002 }));
      g.add(B(W, 0.6, 0.025, C.pine, 0, h + 0.32, -D / 2 + 0.0125, { t: 0.003 }));
      [[-0.6, 0.18], [-0.45, 0.22], [-0.3, 0.16]].forEach(([x, l]) => g.add(B(0.025, l, 0.008, C.steel, x, h + 0.36, -D / 2 + 0.03, { ink: false })));
      g.add(B(0.14, 0.08, 0.1, C.iron, 0.75, h + 0.04, 0.22, { t: 0.002 }), Y(0.008, 0.008, 0.16, C.steel, 0.75, h + 0.06, 0.3, { rx: PI / 2, seg: 6 }));
      const lab = card('petrol', 64, 64, '#9a3a2a', [['MOTOR', 12, 22, 'bold', 'center', 32, '#e8d8b0'], ['SPIRIT', 12, 38, 'bold', 'center', 32, '#e8d8b0'], ['2 GALLS', 9, 52, '', 'center', 32, '#e8d8b0']]);
      [[-0.4, 0.05], [-0.15, -0.02]].forEach(([x, ry]) => { const c = grp(B(0.22, 0.3, 0.14, 0x9a3a2a, 0, 0.15, 0, { t: 0.003 }), plane(0.16, 0.16, tmat('petrol', lab), 0, 0.16, 0.071), Y(0.015, 0.015, 0.03, C.brass, 0.07, 0.315, 0, { seg: 8 }), B(0.1, 0.02, 0.03, C.iron, -0.03, 0.32, 0, { ink: false })); c.position.set(x, h, 0.05); c.rotation.y = ry; g.add(c); });
      g.add(Y(0.03, 0.03, 0.5, C.brass, 0.35, h + 0.25, -0.1, { seg: 10 }), B(0.2, 0.02, 0.05, C.iron, 0.35, h + 0.5, -0.1, { t: 0.002 }));
      g.add(Y(0.07, 0.07, 0.18, 0x6a6a64, 0.1, h + 0.09, -0.12, { seg: 14 }));
      g.add(B(0.18, 0.02, 0.12, 0x6a6458, 0.5, h + 0.01, 0.15, { ry: 0.4, ink: false }));
      return g;
    },
  });

  // =====================================================================
  // 방 11. 말스톤 호텔: 트렌트의 거실·아래층 암실·검시 법정 — 1막 결
  // =====================================================================
  R('folding-plate-camera', {
    name: '트렌트의 접이식 건판 카메라', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.18, 0.18, 0.21],
    desc: '원작 7·9·11장: 트렌트는 검시 날 아침 카메라를 챙겨 화이트 게이블스로 갔다. 옮길 수 없는 메이블 방 프랑스식 창의 지문은 반대편 유리에 검은 종이를 붙이고 촬영했다. 고증 추정: 1900년대 영국제 쿼터 플레이트(4¼×3¼인치) 접이식 건판 카메라 — 마호가니 몸통에 붉은 가죽 주름 상자, 놋쇠 레일과 렌즈 셔터, 반사 파인더, 뒤에 꽂는 건판 홀더. 앞판을 펼친 상태(렌즈가 +z). 상태: o.closed 이면 접어 닫는다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.13, 0.16, 0.05, C.mah, 0, 0.08, -0.08, { t: 0.003 }));
      g.add(B(0.124, 0.154, 0.004, 0x1a1a1a, 0, 0.08, -0.106, { ink: false }));
      if (o.closed) { g.add(B(0.13, 0.16, 0.03, 0x1e1a16, 0, 0.08, -0.04, { t: 0.003 })); return g; }
      g.add(B(0.12, 0.012, 0.17, C.mahL, 0, 0.006, 0.0, { t: 0.002 }));
      [-1, 1].forEach((s) => g.add(B(0.008, 0.006, 0.15, C.brass, s * 0.04, 0.015, 0.0, { ink: false })));
      g.add(M(new THREE.CylinderGeometry(0.035, 0.065, 0.12, 4, 1, true), 0x6a1e1a, 0, 0.085, -0.0, { rx: PI / 2, ry: PI / 4, t: 0.002 }));
      g.add(B(0.08, 0.1, 0.012, C.brass, 0, 0.085, 0.065, { t: 0.002 }));
      g.add(Y(0.022, 0.024, 0.03, 0x1a1a1a, 0, 0.085, 0.085, { rx: PI / 2, seg: 16, t: 0.002 }), Y(0.016, 0.016, 0.004, 0x2a3a4a, 0, 0.085, 0.101, { rx: PI / 2, seg: 14, ink: false }));
      g.add(B(0.022, 0.022, 0.02, 0x1a1a1a, 0.045, 0.14, 0.06, { t: 0.002 }));
      return g;
    },
  });

  R('drawing-board', {
    name: '증거를 늘어놓은 큰 제도판', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.92, 0.028, 0.66],
    desc: '원작 9장: 트렌트가 검시 동안 화이트 게이블스에서 몰래 빌려 온 물건 다섯(상아 종이칼, 자기 일기장에서 오린 두 장, 치분 병, 호두나무 케이스, 의치 유리 그릇)을 큰 제도판(drawing-board) 위에 늘어놓았다 — 밤 전에 누군가의 침실에 돌려놓아야 한다. 고증 추정: 화가의 임페리얼 크기 소나무 제도판(92×66cm), 흑단 끝막이, 제도 핀 자국, 물감 얼룩. 빈 판이고 물건은 각자의 소품으로 올린다.',
    build: () => {
      const g = grp();
      g.add(B(0.88, 0.022, 0.66, 0xd8c49a, 0, 0.011, 0, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.022, 0.028, 0.66, 0x231c18, s * 0.45, 0.014, 0, { t: 0.002 })));
      const r = rnd(37);
      for (let i = 0; i < 10; i++) g.add(Y(0.002, 0.002, 0.001, 0x6a5a3a, (r() - 0.5) * 0.8, 0.0225, (r() - 0.5) * 0.6, { ink: false, seg: 5 }));
      [[0x6a8aa0, -0.3, 0.2], [0xa05a3a, 0.32, -0.22]].forEach(([c, x, z]) => g.add(Y(0.03, 0.03, 0.001, c, x, 0.0225, z, { ink: false, seg: 10 })));
      return g;
    },
  });

  R('grey-powder-bottle', {
    name: '회색 가루(수은과 백묵) 병', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.05, 0.08, 0.05],
    desc: '원작 9장: 회색 가루(grey powder) — 수은과 백묵(mercury and chalk), 당시 아기 약으로도 쓰던 가루가 작고 뚱뚱한 병에 들어 있다. 유리처럼 어두운 바탕이 없는 면에 쓰는 지문 현출 가루. 컵플스가 그릇에 뿌리고 트렌트가 낙타털 붓으로 털어 회색 지문을 드러냈다 — 진짜 사수가 가루를 붓는 아이러니. 7장: 전날 비숍스브리지 약국(chemist)에서 산 것으로 추정. 고증 추정: 약국 조제용 작고 뚱뚱한 갈색 유리병(높이 7cm), 코르크, 손글씨 라벨 "GREY POWDER / Hydrarg. c. Creta". 독성 물질(정독 노트 10-4-9) — 실물 방탈출이면 흑연가루로 대체.',
    build: () => {
      const g = grp();
      g.add(lathe([[0.022, 0], [0.025, 0.006], [0.025, 0.045], [0.017, 0.056], [0.011, 0.06], [0.012, 0.066]], C.amberG, 0, 0, 0, { seg: 16 }));
      g.add(Y(0.011, 0.01, 0.016, 0xb89a6a, 0, 0.072, 0, { seg: 10 }));
      g.add(Y(0.021, 0.021, 0.02, 0x8a8a86, 0, 0.012, 0, { seg: 14, ink: false }));
      const lb = card('grey-powder', 96, 48, '#f0e8d0', [['GREY POWDER', 12, 16, 'bold'], ['Hydrarg. c. Creta', 10, 32, 'italic']], (x, w, h) => { x.strokeStyle = '#3a3a3a'; x.strokeRect(2, 2, w - 4, h - 4); });
      g.add(M(new THREE.CylinderGeometry(0.0255, 0.0255, 0.026, 16, 1, true, -0.9, 1.8), tmat('grey-powder', lb), 0, 0.027, 0, { ink: false }));
      return g;
    },
  });

  R('lampblack-bottle', {
    name: '램프블랙(검은 가루) 병', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.05, 0.06, 0.05],
    desc: '원작 9장: 짙은 검은 가루 램프블랙(lampblack)이 든 작고 뭉툭한 병. 흰 바탕(일기장 종이, 상아 종이칼)용 — 양면에 뿌리고 흔들어 털어 내자 한 면에 두 손가락, 다른 면에 엄지가 나왔다. 고증 추정: 넓은 입의 땅딸막한 투명 유리병(높이 5.5cm), 안에 검은 가루, 코르크 마개, 라벨 "LAMP BLACK".',
    build: () => {
      const g = grp();
      g.add(lathe([[0.023, 0], [0.025, 0.004], [0.025, 0.04], [0.02, 0.046], [0.018, 0.05]], GLASS2, 0, 0, 0, { seg: 16, ink: false }));
      g.add(T.ink(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.044, 16, 1, true), GLASS), 0.0015, false).translateY(0.024));
      g.add(Y(0.022, 0.022, 0.028, 0x0e0e0e, 0, 0.016, 0, { seg: 14, ink: false }));
      g.add(Y(0.018, 0.017, 0.014, 0xb89a6a, 0, 0.053, 0, { seg: 12 }));
      const lb = card('lampblack', 96, 32, '#f0e8d0', [['LAMP BLACK', 13, 16, 'bold']]);
      g.add(M(new THREE.CylinderGeometry(0.0256, 0.0256, 0.016, 16, 1, true, -0.9, 1.8), tmat('lampblack', lb), 0, 0.03, 0, { ink: false }));
      return g;
    },
  });

  R('camelhair-brush', {
    name: '낙타털 붓', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.2, 0.014, 0.016],
    desc: '원작 9장: 회색 가루를 뿌린 그릇을 트렌트가 낙타털 붓(camelhair brush)으로 살살 털어 회색 손가락 자국 2개와 반대편 엄지 자국을 드러냈다. 화가의 붓이다. 고증 추정: 깃대 붓(길이 20cm) — 검게 칠한 나무 자루, 놋쇠 물림쇠, 부드러운 갈색 털(길이 2.5cm).',
    build: () => {
      const g = grp();
      g.add(Y(0.0045, 0.003, 0.15, 0x1a1a1a, -0.03, 0.006, 0, { rz: PI / 2, seg: 8 }));
      g.add(Y(0.005, 0.0045, 0.025, C.brass, 0.057, 0.006, 0, { rz: PI / 2, seg: 8, t: 0.001 }));
      g.add(lathe([[0.0, 0], [0.006, 0.004], [0.0065, 0.014], [0.003, 0.024], [0.0, 0.028]], 0x8a6a42, 0.07, 0.006, 0, { rz: -PI / 2, seg: 10, ink: false }));
      return g;
    },
  });

  R('diary-leaves', {
    name: '트렌트의 일기장에서 오린 두 장(10월)', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.2, 0.002, 0.13],
    desc: '원작 7·9·11장: 트렌트가 지갑에서 꺼낸 깨끗한 새 종이 두 장 — 올해 소형 포켓 일기장의 10월 페이지를 칼이나 가위로 오려 냈다. 마로에게 "본 적 있냐"며 한 손에 한 장씩 몇 초 쥐게 했다 → 램프블랙을 뿌리자 한쪽 면에 두 손가락, 다른 면에 엄지가 나왔다. 본인 모르게 지문을 채취한 함정. 종잇장은 핀셋으로 다룬다. 고증 추정: 6×9.5cm 포켓 일기장 낱장 둘, 인쇄된 날짜 줄(OCTOBER, 요일), 깨끗한 칼 자국 가장자리. 상태: o.dusted 이면 검은 지문이 드러난다.',
    build: (o = {}) => {
      const g = grp();
      [0, 1].forEach((i) => {
        const pg = tx('diary-' + i + (o.dusted ? 'd' : ''), 96, 150, (x, w, h) => {
          x.fillStyle = '#f2eee2'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a3a3a';
          textLines(x, ['OCTOBER'], w / 2, 10, 0, 'bold 10px serif', '#3a3a3a');
          const days = i ? [['Sun', 17], ['Mon', 18], ['Tues', 19]] : [['Thurs', 14], ['Fri', 15], ['Sat', 16]];
          days.forEach(([d, n], k) => { textLines(x, [n + '  ' + d], 6, 26 + k * 42, 0, '9px serif', '#3a3a3a', 'left'); x.fillStyle = 'rgba(120,140,170,.6)'; for (let j = 1; j < 4; j++) x.fillRect(6, 26 + k * 42 + j * 9, w - 12, 1); });
          if (o.dusted) { x.fillStyle = 'rgba(15,15,15,.75)'; [[34, 60], [58, 68]].forEach(([cx, cy]) => { if (i === 0) { x.beginPath(); x.ellipse(cx, cy, 10, 14, 0.2, 0, 7); x.fill(); } }); if (i === 1) { x.beginPath(); x.ellipse(48, 90, 13, 17, -0.3, 0, 7); x.fill(); } x.strokeStyle = 'rgba(242,238,226,.8)'; x.lineWidth = 1.2; for (let r = 3; r < 16; r += 2.4) { x.beginPath(); if (i === 0) { x.ellipse(34, 60, r * 0.7, r, 0.2, 0, 7); } else x.ellipse(48, 90, r * 0.8, r, -0.3, 0, 7); x.stroke(); } }
        });
        sheetFlat(g, 0.06, 0.095, 'diary-' + i + (o.dusted ? 'd' : ''), pg, -0.045 + i * 0.09, 0, 0, (i - 0.5) * 0.2, 0xf2eee2);
      });
      return g;
    },
  });

  R('enamel-photo-dishes', {
    name: '법랑 사진 현상 접시와 하이포 제거제', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.3, 0.12, 0.26],
    desc: '원작 9장: 검시 당일 초저녁, 트렌트는 법랑 금속 사진 접시에서 음화를 창빛에 흔들며 현상하고 하이포 제거제(hypo-eliminator)를 썼다. 대야·접시·건조대·상자·병이 어지러워 벽난로 선반에 몰아 두었다. 컵플스가 병 냄새를 맡아 보았다. 고증 추정: 흰 법랑 현상 접시 둘(쿼터 플레이트용 15×20cm, 짙은 청색 테), 약액이 담긴 위 접시 속 건판 한 장, 갈색 약병 "HYPO ELIMINATOR"(상표 없이), 고무 건판 집게.',
    build: () => {
      const g = grp();
      const dish = (x, z, ry, y) => { const d = grp(B(0.2, 0.032, 0.16, C.enamel, 0, 0.016, 0, { t: 0.002 }), B(0.19, 0.002, 0.15, 0x2a2a28, 0, 0.031, 0, { ink: false })); [[0.1, 0], [-0.1, 0]].forEach(([a]) => d.add(B(0.004, 0.034, 0.162, C.enamelB, a, 0.017, 0, { ink: false }))); d.position.set(x, y, z); d.rotation.y = ry; return d; };
      g.add(dish(-0.04, 0.02, 0.1, 0), dish(-0.03, 0.03, -0.05, 0.034));
      g.add(Y(0.07, 0.07, 0.004, 0xa8b8b0, -0.03, 0.064, 0.03, { seg: 4, ry: PI / 4, ink: false, s: [1.05, 1, 0.8] }));
      g.add(B(0.108, 0.002, 0.083, 0x2a2a2a, -0.03, 0.066, 0.03, { ry: -0.05, ink: false }));
      g.add(lathe([[0.024, 0], [0.026, 0.07], [0.012, 0.085], [0.01, 0.1]], C.amberG, 0.11, 0, -0.06, { seg: 14 }), Y(0.012, 0.012, 0.018, 0x1a1a1a, 0.11, 0.105, -0.06, { seg: 10 }));
      const lb = card('hypo', 96, 40, '#f0e8d0', [['HYPO', 13, 14, 'bold'], ['ELIMINATOR', 11, 30, 'bold']]);
      g.add(M(new THREE.CylinderGeometry(0.0262, 0.0262, 0.03, 14, 1, true, -0.9, 1.8), tmat('hypo', lb), 0.11, 0.035, -0.06, { ink: false }));
      g.add(B(0.012, 0.008, 0.1, 0x6a2a22, 0.12, 0.004, 0.08, { ry: 0.5, t: 0.001 }));
      return g;
    },
  });

  R('glass-negative', {
    name: '창유리 지문의 건판 음화', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.11, 0.003, 0.083],
    desc: '원작 9장: 메이블 침실 앞 창(발코니로 나가는 프랑스식 창)의 왼쪽 문짝 안쪽 면에서 찍은 사진 음화 — 반대편 유리에 검은 종이를 붙이고 촬영. 트렌트가 창빛에 비춰 연필 끝으로 특징점을 대조했다: 검지는 단일 나선형 와상문(single-spiral whorl)에 대칭 삼각주, 중지는 단순 제상문(simple loop)·staple core·융선 수 15, 분기 하나와 중앙 근처의 작은 흉터. 메이블 지문의 두 배 크기 — 남자 손. "Same man… now I know." 고증 추정: 쿼터 플레이트 유리 건판(108×83mm), 음화라 지문 융선이 밝고 바탕이 어둡다, 젤라틴 막 모서리의 긁힘.',
    build: () => {
      const g = grp();
      const ng = tx('negative', 128, 96, (x, w, h) => {
        x.fillStyle = '#2a2a26'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(220,220,210,.85)'; x.lineWidth = 1.4;
        const whorl = (cx, cy, k) => { for (let i = 0; i < 10; i++) { x.beginPath(); for (let a = 0; a < PI * 2.02; a += 0.14) { const r = 2 + i * 2.2 + a * 0.3; x.lineTo(cx + Math.cos(a) * r * 0.8 * k, cy + Math.sin(a) * r * k); } x.stroke(); } };
        whorl(40, 44, 1); whorl(84, 52, 0.9);
        x.fillStyle = 'rgba(220,220,210,.5)'; x.fillRect(4, 4, 30, 2);
      });
      g.add(B(0.108, 0.002, 0.083, 0xb8c4c0, 0, 0.001, 0, { t: 0.001 }));
      g.add(flat(0.104, 0.079, tmat('negative', ng, { transparent: true, opacity: 0.9 }), 0, 0.0022, 0));
      return g;
    },
  });

  R('fingerprint-enlargements', {
    name: 'H. T. 코퍼 사진관의 지문 확대 인화 12장', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.17, 0.02, 0.22],
    desc: '원작 11장: 오후 6시 대조를 마치고, 저녁 8시 비숍스브리지 사진사 H. T. 코퍼(H. T. Copper)의 가게에서 함께 만든 확대 인화 12장 — 원고에 동봉할 증거. 서랍장 오른쪽 맨 윗서랍 2개(오른손), 메이블 방 창유리 5개(왼손 2·오른손 3), 의치 그릇 3개(왼손), 그리고 일기장 종이의 비교 지문. 고증 추정: 반 플레이트(16.5×21.5cm) 은염 인화지 12장 묶음, 맨 위 장은 와상문 두 개를 나란히 확대하고 연필로 특징점 번호를 매겼다. 뒷면에 사진관 고무 도장 "H. T. COPPER · BISHOPSBRIDGE". 상태: o.spread 이면 넉 장을 펼쳐 놓는다.',
    build: (o = {}) => {
      const g = grp(); const n = o.spread ? 4 : 1;
      const pr = (k) => tx('enlarge-' + k, 128, 164, (x, w, h) => {
        x.fillStyle = '#f0ece2'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8e4dc'; x.fillRect(8, 8, w - 16, h - 36);
        x.strokeStyle = 'rgba(40,40,40,.85)'; x.lineWidth = 1.6;
        const cx = w / 2, cy = 66;
        if (k % 2 === 0) for (let i = 0; i < 12; i++) { x.beginPath(); for (let a = 0; a < PI * 2.02; a += 0.12) { const r = 3 + i * 3.6 + a * 0.5; x.lineTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r); } x.stroke(); }
        else for (let i = 0; i < 15; i++) { x.beginPath(); const r = 3 + i * 3; x.moveTo(cx - 30 - i, 130); x.lineTo(cx - 24 - i * 0.6, 70); x.arc(cx, 64, r * 0.7, PI, 0, false); x.lineTo(cx + 22 + i * 0.4, 130); x.stroke(); }
        x.fillStyle = '#7a3a2a'; x.font = '9px serif'; [[30, 40, '1'], [90, 50, '2'], [50, 100, '3'], [80, 90, '4']].forEach(([a, b, s]) => { x.fillText(s, a, b); x.fillRect(a + 6, b - 3, 10, 1); });
        textLines(x, ['H. T. COPPER · BISHOPSBRIDGE'], w / 2, h - 14, 0, 'bold 8px serif', '#4a3a3a');
      });
      g.add(B(0.165, 0.012, 0.215, 0xf0ece2, -0.05, 0.006, 0, { t: 0.002 }));
      for (let i = 0; i < n; i++) { const t = pr(i); sheetFlat(g, 0.165, 0.215, 'enlarge-' + i, t, -0.05 + i * 0.03, 0.012 + i * 0.002, i * 0.008, i * 0.15, 0xf0ece2); }
      return g;
    },
  });

  R('ruby-safelight', {
    name: '호텔 암실의 루비색 안전등', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.16, 0.3, 0.17],
    desc: '원작 9장: 호텔 아래층에 좋은 암실이 있다. 고증 추정: 1900년대 사진가용 석유 암실 등 — 검은 칠 함석 몸통, 앞면 루비색 유리창과 위 굴뚝 갓, 옆 손잡이, 아래 석유통. 높이 30cm. 상태: o.lit(기본 켜짐) 이면 붉은빛이 난다.',
    build: (o = {}) => {
      const g = grp(); const lit = o.lit !== false;
      g.add(Y(0.07, 0.075, 0.05, 0x1a1a1a, 0, 0.025, 0, { seg: 18 }));
      g.add(B(0.13, 0.17, 0.13, 0x1e1e1e, 0, 0.135, 0, { t: 0.003 }));
      g.add(B(0.09, 0.12, 0.004, 0, 0, 0.14, 0.067, { mat: T.mat(0x8a1a14, lit ? { emissive: 0x9a1a10 } : undefined), ink: false }));
      if (lit) g.add(T.glow(0xd83020, 0.08, 0.1, 0.004, 0, 0.14, 0.07));
      g.add(lathe([[0.07, 0], [0.04, 0.04], [0.02, 0.06], [0.02, 0.08], [0.045, 0.085]], 0x1a1a1a, 0, 0.22, 0, { seg: 14 }));
      g.add(tor(0.035, 0.005, 0x1a1a1a, 0.07, 0.15, 0, { ry: PI / 2, ts: 12, arc: PI, rz: -PI / 2 }));
      return g;
    },
  });

  R('oxford-telegram', {
    name: '옥스퍼드 회신 전보(오렌지 봉투)', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.22, 0.006, 0.15],
    desc: '원작 7·11장: 검시 날 아침 징 박은 구두 소리를 내며 소년이 가져온 오렌지색 봉투의 전보 — 마로 앞에서 받아 읽고 "또 하나의 작은 추측이 맞았다". 트렌트가 옥스퍼드 칼리지 펠로 친구에게 보낸 회신료 선불 전보 "Please wire John Marlowe\'s record in connection with acting at Oxford…"의 회신. 문장부호 없는 전보체 원문 그대로. 고증 추정: 1900년대 영국 우정청(Post Office Telegraphs) 전보 용지에 가늘게 오린 테이프 글자를 붙인 형식, 오렌지색 봉투.',
    build: () => {
      const g = grp();
      const form = tx('oxford-tel', 220, 150, (x, w, h) => {
        x.fillStyle = '#ece4cc'; x.fillRect(0, 0, w, h); textLines(x, ['POST OFFICE TELEGRAPHS'], w / 2, 12, 0, 'bold 11px serif', '#3a3a3a');
        x.fillStyle = 'rgba(60,60,60,.4)'; x.fillRect(8, 22, w - 16, 1);
        const L = ['Marlowe was member O.U.D.S. for', 'three years and president 19— played', 'Bardolph Cleon and Mercutio excelled', 'in character acting and imitations', 'in great demand at smokers was', 'hero of some historic hoaxes'];
        L.forEach((s, i) => { x.fillStyle = '#f4f0e4'; x.fillRect(8, 30 + i * 18, w - 16, 13); textLines(x, [s.toUpperCase()], 12, 37 + i * 18, 0, '9px monospace', '#1e1e1e', 'left'); });
      });
      sheetFlat(g, 0.2, 0.135, 'oxford-tel', form, 0.0, 0, 0.0, 0.05, 0xece4cc);
      g.add(B(0.14, 0.004, 0.09, C.orangeEnv, 0.04, 0.0035, 0.025, { ry: -0.25, t: 0.001 }));
      const env = card('tel-env', 128, 80, '#c9803a', [['ON H.M. SERVICE', 11, 14, 'bold'], ['TELEGRAM', 16, 40, 'bold'], ['P. Trent, Esq.', 11, 62, 'italic']]);
      g.add(flat(0.138, 0.088, tmat('tel-env', env), 0.04, 0.0058, 0.025, { rz: -0.25 }));
      return g;
    },
  });

  R('marlowe-telegram', {
    name: '마로가 사우샘프턴에서 친 전보', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.2, 0.004, 0.14],
    desc: '원작 5장: 마로가 사우샘프턴에서 보낸 전보 "Harris not turned up missed boat returning Marlowe" — 월요일 오후 도착해 고인의 편지 사이에 있었다. 머치는 사우샘프턴 경찰(Burke 경감)의 회신으로 마로의 베드퍼드 호텔 6시 30분 도착을 확인했다(그 전보 원문은 정독 노트에 없어 만들지 않는다). 15장: 알리바이 보강. 고증 추정: 우정청 전보 용지, 수신인 맨더슨, 테이프 글자.',
    build: () => {
      const g = grp();
      const form = tx('marlowe-tel', 200, 140, (x, w, h) => {
        x.fillStyle = '#ece4cc'; x.fillRect(0, 0, w, h); textLines(x, ['POST OFFICE TELEGRAPHS'], w / 2, 12, 0, 'bold 11px serif', '#3a3a3a');
        textLines(x, ['Handed in at SOUTHAMPTON', 'To  Manderson  White Gables  Marlstone'], 10, 34, 14, 'italic 9px serif', '#3a3a3a', 'left');
        ['HARRIS NOT TURNED UP MISSED', 'BOAT RETURNING MARLOWE'].forEach((s, i) => { x.fillStyle = '#f4f0e4'; x.fillRect(8, 74 + i * 20, w - 16, 14); textLines(x, [s], 12, 81 + i * 20, 0, '10px monospace', '#1e1e1e', 'left'); });
      });
      sheetFlat(g, 0.2, 0.14, 'marlowe-tel', form, 0, 0, 0, 0, 0xece4cc);
      return g;
    },
  });

  R('trent-manuscript', {
    name: '트렌트의 원고(긴 봉투) — "Marlstone, June 16th"', room: '호텔 트렌트의 거실', kind: 'hand', size: [0.25, 0.026, 0.32],
    desc: '원작 10·11·13·15장: 1차 해답 그 자체. 몰로이에게 쓰는 짧은 사적 메모("P. T.")와 "Marlstone, June 16th" 날짜의 세 번째이자 마지막 특전 — 검시 당일 밤 9시 착수, 새벽 4시 탈고, 확대 인화 12장 동봉. 메모의 한 줄: "I have done with the Manderson mystery, and I wish to God I had never touched it." 트렌트는 메이블 거실의 작은 광택 탁자 한가운데에 긴 봉투를 두고 빗속으로 나갔다 → 메이블이 봉인해 사무용 책상 잠긴 서랍에 1년 보관 → 마로에게 → 마로 아파트 벽난로에서 트렌트가 태웠다. 고증 추정: 긴 마닐라 봉투(24×31cm)에 "Sir James Molloy / The Record" 수신, 안에 줄 친 원고지 다발. 상태: o.open 이면 봉투 위에 원고 첫 장이 나와 있다, o.sealed 이면 붉은 봉랍(13장 메이블의 봉인), o.burnt 이면 가장자리가 타 들어간다(15장 끝).',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.24, 0.012, 0.31, 0xc8b080, 0, 0.006, 0, { t: 0.002 }));
      const env = card('ms-env', 160, 206, '#c8b080', [['Sir James Molloy', 14, 90, 'italic'], ['The Record', 14, 112, 'italic'], ['Private', 12, 150, 'italic bold']], (x, w, h) => { x.fillStyle = 'rgba(90,70,40,.25)'; x.fillRect(0, 0, w, 24); });
      g.add(flat(0.236, 0.306, tmat('ms-env', env), 0, 0.0122, 0));
      if (o.sealed) g.add(Y(0.016, 0.017, 0.004, 0x8a1e1a, 0, 0.014, -0.12, { seg: 14, t: 0.001 }));
      if (o.open) {
        const pg = tx('ms-page', 160, 206, (x, w, h) => {
          x.fillStyle = '#f0ebdc'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,140,170,.5)'; for (let i = 0; i < 20; i++) x.fillRect(10, 40 + i * 8, w - 20, 1);
          textLines(x, ['Marlstone, June 16th.'], w - 14, 20, 0, 'italic 12px serif', '#1e2a3a', 'right');
          x.fillStyle = 'rgba(30,40,60,.75)'; for (let i = 0; i < 19; i++) x.fillRect(12, 36 + i * 8, w - 24 - (i * 13) % 40, 2);
        });
        sheetFlat(g, 0.21, 0.27, 'ms-page', pg, 0.03, 0.013, 0.05, -0.12, 0xf0ebdc);
        const note = card('pt-note', 128, 80, '#f0ebdc', [['My dear Molloy,', 11, 14, 'italic', 'left', 8, '#1e2a3a'], ['I have done with the', 10, 34, 'italic', 'left', 8, '#1e2a3a'], ['Manderson mystery ...', 10, 48, 'italic', 'left', 8, '#1e2a3a'], ['P. T.', 12, 68, 'italic bold', 'right', 118, '#1e2a3a']]);
        sheetFlat(g, 0.13, 0.08, 'pt-note', note, -0.06, 0.016, -0.1, 0.18, 0xf0ebdc);
      }
      if (o.burnt) for (let i = 0; i < 8; i++) g.add(B(0.04, 0.014, 0.025, 0x1a1410, -0.1 + (i % 4) * 0.065, 0.007, i < 4 ? 0.15 : -0.15, { ry: i * 0.4, ink: false }));
      g.add(B(0.2, 0.014, 0.27, 0xf0ebdc, 0, 0.006, 0, { ink: false }));
      return g;
    },
  });

  R('inquisition-chair', {
    name: '"종교재판 경매품" 같은 호텔 의자', room: '호텔 트렌트의 거실', kind: 'floor', size: [0.58, 1.18, 0.56],
    desc: '원작 9장 트렌트의 농담: 호텔 거실의 의자들은 스페인 종교재판 폐지 후 경매에서 사 온 것 같다 — 어디서나 같은 호텔 거실(탁자보의 잉크 얼룩은 핼리팩스, 카펫의 탄 구멍은 입스위치, ‘Silent Sympathy’ 그림 유리는 밴버리에서 구두를 던짐). 고증 추정: 1880년대 호텔 납품용 짙은 얼룩 참나무 고딕 리바이벌 의자 — 뾰족한 첨탑 장식 등받이, 딱딱한 검은 말총 좌판에 놋쇠 징, 비틀린 앞다리.',
    build: () => {
      const g = grp(); const col = 0x2e2216, W = 0.54, D = 0.5, sh = 0.47;
      g.add(B(W, 0.06, D, 0x141414, 0, sh, 0, { t: 0.004 }));
      for (let i = 0; i < 9; i++) g.add(S(0.006, C.brass, -W / 2 + 0.03 + i * (W - 0.06) / 8, sh, D / 2 + 0.002, { ink: false }));
      [-1, 1].forEach((s) => { g.add(Y(0.025, 0.025, sh - 0.03, col, s * (W / 2 - 0.03), (sh - 0.03) / 2, D / 2 - 0.03, { seg: 6 })); g.add(B(0.05, 1.1, 0.05, col, s * (W / 2 - 0.03), 0.55, -D / 2 + 0.03, { t: 0.003 })); g.add(ext(shape([[-0.03, 0], [0.03, 0], [0, 0.08]]), 0.05, col, s * (W / 2 - 0.03), 1.14, -D / 2 + 0.03, { t: 0.002 })); });
      g.add(B(W - 0.06, 0.04, 0.04, col, 0, 0.1, D / 2 - 0.03, { t: 0.002 }));
      g.add(ext(shape([[-0.22, 0], [0.22, 0], [0.22, 0.32], [0.1, 0.42], [0, 0.5], [-0.1, 0.42], [-0.22, 0.32]]), 0.025, col, 0, 0.83, -D / 2 + 0.03, { t: 0.003 }));
      for (let i = 0; i < 3; i++) g.add(ext(shape([[-0.035, 0], [0.035, 0], [0.035, 0.14], [0, 0.2], [-0.035, 0.14]]), 0.01, 0x1e160e, -0.1 + i * 0.1, 0.8, -D / 2 + 0.05, { ink: false }));
      return g;
    },
  });

  R('silent-sympathy-print', {
    name: '호텔 거실의 그림 ‘Silent Sympathy’', room: '호텔 트렌트의 거실', kind: 'wall', size: [0.62, 0.52, 0.04],
    desc: '원작 9장: 어디서나 같은 호텔 거실에 걸린 감상적 그림 ‘Silent Sympathy’ — 트렌트는 밴버리의 호텔에서 이 그림 유리에 구두를 던졌다고 농담한다. 고증 추정: 빅토리아 후기 감상화의 석판 복제(개가 슬픈 여인 무릎에 머리를 얹은 장면), 금박 칠 석고 액자(62×52cm), 아래 제목판 "SILENT SYMPATHY", 중심 높이 1.7m. 상태: o.cracked 이면 유리에 금이 간다(밴버리의 기억).',
    build: (o = {}) => {
      const g = grp();
      rim(g, 0.62, 0.52, 0.06, 0.04, 0xb8923e, 0, 1.7, 0.02, { t: 0.003 });
      const pic = tx('silent-sym', 128, 100, (x, w, h) => {
        x.fillStyle = '#6a5a44'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a7a5a'; x.fillRect(0, 70, w, 30);
        x.fillStyle = '#3a3a4a'; x.beginPath(); x.moveTo(40, 30); x.lineTo(58, 30); x.lineTo(70, 90); x.lineTo(30, 90); x.fill();
        x.fillStyle = '#d8c8a8'; x.beginPath(); x.ellipse(49, 24, 7, 9, 0.3, 0, 7); x.fill();
        x.fillStyle = '#8a6a4a'; x.beginPath(); x.ellipse(82, 74, 18, 10, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(66, 66, 8, 7, 0, 0, 7); x.fill();
        textLines(x, ['SILENT SYMPATHY'], w / 2, 95, 0, 'bold 8px serif', '#e8dcb0');
      });
      g.add(plane(0.5, 0.4, tmat('silent-sym', pic), 0, 1.7, 0.006));
      g.add(M(new THREE.PlaneGeometry(0.5, 0.4), GLASS, 0, 1.7, 0.012, { ink: false }));
      if (o.cracked) [[0.2, 0.7], [-0.5, 0.5], [1.1, 0.4]].forEach(([r, l]) => g.add(B(0.002, l * 0.3, 0.001, 0xe8e8e8, 0.05, 1.72, 0.014, { rz: r, ink: false })));
      return g;
    },
  });

  R('ink-stained-table', {
    name: '잉크 얼룩 탁자보를 씌운 호텔 탁자', room: '호텔 트렌트의 거실', kind: 'floor', size: [1.32, 0.78, 0.92],
    desc: '원작 9장: 호텔 거실의 탁자 — 탁자보의 잉크 얼룩(트렌트의 농담으로는 핼리팩스에서). 위에 큰 제도판(`drawing-board`)을 올리고 증거를 늘어놓았다. 원고(새벽 4시 탈고)도 여기서 썼다. 고증 추정: 1.2×0.8m 마호가니 접이 다리 탁자에 술 달린 짙은 적갈색 플러시 탁자보, 한쪽에 번진 잉크 얼룩, 놋쇠 잉크병과 펜.',
    build: () => {
      const g = grp(); const W = 1.2, D = 0.8, h = 0.74;
      tlegs(g, W - 0.1, D - 0.1, h - 0.03, 0.025, C.mah);
      g.add(B(W, 0.03, D, C.mah, 0, h - 0.015, 0, { t: 0.003 }));
      const cl = tx('tablecloth', 128, 96, (x, w, h2) => { x.fillStyle = '#5a2a26'; x.fillRect(0, 0, w, h2); x.strokeStyle = '#7a4a3a'; x.lineWidth = 3; x.strokeRect(6, 6, w - 12, h2 - 12); x.fillStyle = 'rgba(20,20,40,.85)'; x.beginPath(); x.ellipse(96, 66, 12, 8, 0.5, 0, 7); x.fill(); x.beginPath(); x.ellipse(108, 74, 5, 3, 0, 0, 7); x.fill(); });
      g.add(B(W + 0.12, 0.006, D + 0.12, 0x5a2a26, 0, h + 0.003, 0, { t: 0.002 }));
      g.add(flat(W + 0.1, D + 0.1, tmat('tablecloth', cl), 0, h + 0.0065, 0));
      [-1, 1].forEach((s) => { g.add(B(W + 0.12, 0.08, 0.006, 0x5a2a26, 0, h - 0.04, s * (D / 2 + 0.06), { ink: false })); g.add(B(0.006, 0.08, D + 0.12, 0x5a2a26, s * (W / 2 + 0.06), h - 0.04, 0, { ink: false })); });
      for (let i = 0; i < 20; i++) g.add(B(0.01, 0.03, 0.006, 0x7a4a3a, -W / 2 - 0.05 + i * (W + 0.1) / 19, h - 0.095, D / 2 + 0.063, { ink: false }));
      g.add(Y(0.03, 0.035, 0.05, C.brass, 0.45, h + 0.03, -0.25, { seg: 12, t: 0.002 }), Y(0.003, 0.002, 0.16, 0x1a1a1a, 0.42, h + 0.07, -0.22, { rz: 0.8, seg: 5, ink: false }));
      return g;
    },
  });

  R('coroner-table', {
    name: '검시관의 탁자와 증인석', room: '호텔 검시 법정', kind: 'floor', size: [2.4, 1.1, 1.97],
    desc: '원작 8장: 호텔에 최근 덧지은 길고 가구 없는 방(무도회장·연주회장 용도)이 법정. 앞줄에 기자 "연대", 증인석은 검시관 탁자 한쪽, 배심원(머리에 기름 바른 두 줄)이 다른 쪽. 검시관은 덩치 크고 쾌활한 시골 사무변호사. 메이블은 반쯤 잠든 채 11시 반에 남편과 나눈 대화를 증언했고, 스톡 의사는 "발견 6~8시간 전 사망"과 화상 흔적 없음을 증언했다. 평결: 신원 미상의 인물(들)에 의한 살인. 고증 추정: 녹색 베이즈를 씌운 2.4m 접이 탁자, 검시관 팔걸이 의자, 증언 기록 용지·잉크 스탠드·선서용 성경, 탁자 끝에 붙인 증인 의자와 난간. 앞이 +z(방청석 쪽).',
    build: () => {
      const g = grp(); const W = 2.4, D = 0.9, h = 0.76;
      g.add(B(W, 0.04, D, C.baize, 0, h - 0.02, 0, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(W, 0.3, 0.012, C.baize, 0, h - 0.17, s * (D / 2), { ink: false })));
      legs(g, W - 0.06, D - 0.06, h - 0.04, 0.05, C.oak);
      const ch = grp(B(0.6, 0.06, 0.55, C.leatherR, 0, 0.47, 0, { t: 0.003 }), B(0.6, 0.6, 0.06, C.leatherR, 0, 0.8, -0.27, { t: 0.003 }));
      [-1, 1].forEach((s) => { ch.add(B(0.06, 0.26, 0.5, C.oak, s * 0.3, 0.6, 0, { t: 0.003 })); ch.add(B(0.05, 0.45, 0.05, C.oak, s * 0.27, 0.225, 0.22), B(0.05, 0.45, 0.05, C.oak, s * 0.27, 0.225, -0.22)); });
      ch.position.set(0, 0, -D / 2 - 0.32); g.add(ch);
      const pap = card('deposition', 96, 128, '#f0ebdc', [['DEPOSITIONS', 10, 12, 'bold']], (x, w, h2) => { x.fillStyle = 'rgba(30,30,40,.6)'; for (let i = 0; i < 12; i++) x.fillRect(8, 26 + i * 8, w - 16 - (i % 3) * 8, 2); });
      sheetFlat(g, 0.21, 0.3, 'deposition', pap, -0.3, h, -0.05, 0.05);
      g.add(B(0.14, 0.04, 0.2, 0x1a1a1a, 0.5, h + 0.02, 0.0, { t: 0.002 }), B(0.004, 0.035, 0.18, 0xc9a24a, 0.57, h + 0.02, 0, { ink: false }));
      g.add(B(0.26, 0.03, 0.14, C.brass, 0.1, h + 0.015, -0.25, { t: 0.002 }));
      // 증인 의자와 난간(탁자 오른쪽 끝)
      const wc = grp(B(0.45, 0.04, 0.42, C.oak, 0, 0.45, 0, { t: 0.003 }), B(0.45, 0.45, 0.04, C.oak, 0, 0.7, -0.2, { t: 0.003 }));
      legs(wc, 0.42, 0.4, 0.43, 0.04, C.oak);
      wc.add(B(0.6, 0.05, 0.05, C.oak, 0, 0.95, 0.3, { t: 0.003 }), B(0.05, 0.95, 0.05, C.oak, -0.28, 0.475, 0.3), B(0.05, 0.95, 0.05, C.oak, 0.28, 0.475, 0.3));
      wc.position.set(W / 2 + 0.0 - 0.3, 0, D / 2 + 0.05); wc.rotation.y = -0.3; g.add(wc);
      return g;
    },
  });

  R('jury-bench', {
    name: '배심원 긴 의자', room: '호텔 검시 법정', kind: 'floor', size: [2.4, 0.86, 0.45],
    desc: '원작 8장: 검시관 탁자의 증인석 반대쪽에 배심원 두 줄 — 머리에 기름을 바른 마을 사람들. 배심은 자리를 뜨지 않고 즉결로 "신원 미상의 인물(들)에 의한 살인"을 평결했다(9장). 고증 추정: 무도회장 행사용으로 빌려 온 송판 긴 의자(2.4m), 낮은 등받이. 두 개를 앞뒤로 놓는다.',
    build: () => {
      const g = grp(); const W = 2.4;
      g.add(B(W, 0.04, 0.34, C.pine, 0, 0.44, 0.03, { t: 0.003 }));
      [-1, 0, 1].forEach((i) => { g.add(B(0.05, 0.42, 0.3, C.pineD, i * (W / 2 - 0.1), 0.21, 0.03, { t: 0.003 })); g.add(B(0.04, 0.84, 0.04, C.pineD, i * (W / 2 - 0.1), 0.42, -0.18, { t: 0.003 })); });
      g.add(B(W, 0.14, 0.03, C.pine, 0, 0.76, -0.18, { t: 0.003 }));
      return g;
    },
  });

  // =====================================================================
  // 방 12. 햄스테드 응접실(1년 뒤) — 2막
  // =====================================================================
  R('boudoir-grand-piano', {
    name: '메이블의 소형 그랜드 피아노', room: '햄스테드 응접실', kind: 'floor', size: [1.4, 1.94, 1.77],
    desc: '원작 13·14장: 햄스테드 집의 아름다운 방에서 메이블은 트렌트가 좋아하는 곡을 연주했고, 트렌트가 편지를 쓰는 동안 아주 작게 쳤으며, 마지막에 베토벤 9번 교향곡 마지막 악장 주제("낙원의 문이 열리는 소리")를 연주했다. 음악 속에서 자란 사람. 고증 추정: 1900년대 영국 가정용 소형 그랜드(boudoir grand, 길이 1.8m), 장미목 케이스, 돌림 다리 셋, 리라 페달, 악보대에 펼친 피아노 편곡 악보. 건반이 +z. 상태: o.open(기본 켜짐) 이면 뚜껑이 받침대로 열린다, o.fall = false 이면 건반 덮개를 닫는다.',
    build: (o = {}) => {
      const g = grp(); const col = 0x4a2418, W = 1.4, L = 1.8, h = 0.98;
      const cs = new THREE.Shape(); cs.moveTo(-W / 2, 0); cs.lineTo(W / 2, 0); cs.lineTo(W / 2, -0.7); cs.bezierCurveTo(W / 2, -1.1, 0.2, -1.0, 0.0, -1.4); cs.bezierCurveTo(-0.2, -1.7, -0.5, L - 0.05 - 1.8, -W / 2, -L + 0.06); cs.lineTo(-W / 2, 0);
      g.add(ext(cs, 0.28, col, 0, h - 0.14, -L / 2 + 0.3, { rx: -PI / 2 + PI, t: 0.005, cs: 16 }).rotateX(0));
      g.children[0].rotation.set(PI / 2, 0, 0); g.children[0].position.set(0, h - 0.14, -L / 2 + 0.9);
      g.add(B(W, 0.1, 0.3, col, 0, h - 0.2, L / 2 - 0.15, { t: 0.004 }));
      g.add(B(W - 0.16, 0.025, 0.16, 0xf0ead8, 0, h - 0.13, L / 2 - 0.1, { t: 0.002 }));
      for (let i = 0; i < 36; i++) if ([1, 2, 4, 5, 6].includes(i % 7)) g.add(B(0.014, 0.012, 0.09, 0x141414, -W / 2 + 0.1 + i * 0.034 + 0.017, h - 0.112, L / 2 - 0.13, { ink: false }));
      if (o.fall === false) g.add(B(W - 0.14, 0.03, 0.2, col, 0, h - 0.1, L / 2 - 0.1, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.07, 0.14, 0.3, col, s * (W / 2 - 0.035), h - 0.12, L / 2 - 0.15, { t: 0.003 })));
      [[-W / 2 + 0.1, L / 2 - 0.15], [W / 2 - 0.1, L / 2 - 0.15], [-0.35, -L / 2 + 0.25]].forEach(([x, z]) => g.add(lathe([[0.05, 0], [0.06, 0.06], [0.04, 0.2], [0.06, 0.45], [0.045, 0.62], [0.06, h - 0.28]], col, x, 0, z, { seg: 12 })));
      g.add(B(0.2, 0.32, 0.06, col, 0, 0.36, L / 2 - 0.4, { t: 0.003 }), B(0.24, 0.03, 0.1, C.brass, 0, 0.08, L / 2 - 0.36, { t: 0.002 }));
      const mu = tx('music', 160, 110, (x, w, h2) => { x.fillStyle = '#efe8d4'; x.fillRect(0, 0, w, h2); textLines(x, ['BEETHOVEN', 'Symphony No. 9 — Finale'], w / 2, 12, 12, 'bold 9px serif', '#2a2622'); x.strokeStyle = '#2a2622'; x.lineWidth = 0.8; for (let s2 = 0; s2 < 4; s2++) for (let l = 0; l < 5; l++) { x.beginPath(); x.moveTo(6, 36 + s2 * 18 + l * 2.6); x.lineTo(w - 6, 36 + s2 * 18 + l * 2.6); x.stroke(); } x.fillStyle = '#2a2622'; for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse(14 + (i % 10) * 14, 40 + Math.floor(i / 10) * 18 + (i * 7 % 5), 2.2, 1.6, -0.4, 0, 7); x.fill(); } });
      g.add(B(0.62, 0.3, 0.015, col, 0, h + 0.1, L / 2 - 0.36, { rx: -0.25, t: 0.002 }));
      g.add(plane(0.5, 0.26, tmat('music', mu), 0, h + 0.11, L / 2 - 0.35, { rx: -0.25 }));
      if (o.open !== false) {
        const lid = grp(ext(cs, 0.02, col, 0, 0, 0, { t: 0.003, cs: 16 }));
        lid.children[0].rotation.set(PI / 2, 0, 0); lid.children[0].position.set(0, 0, 0);
        const pivot = grp(lid); pivot.position.set(-W / 2 + 0.02, h + 0.01, 0); lid.position.set(W / 2 - 0.02, 0, 0); pivot.rotation.z = 0.75; g.add(pivot);
        g.add(Y(0.008, 0.008, 0.62, 0x2a1408, W / 2 - 0.18, h + 0.28, -0.2, { rz: 0.2, seg: 6 }));
      } else g.add(ext(cs, 0.02, col, 0, h + 0.01, -L / 2 + 0.9, { t: 0.003, cs: 16 })).children.slice(-1)[0].rotation.set(PI / 2, 0, 0);
      return g;
    },
  });

  R('will-copy', {
    name: '맨더슨 유언장 사본', room: '햄스테드 응접실', kind: 'hand', size: [0.25, 0.012, 0.34],
    desc: '원작 13장: 유언 조건 — 메이블이 재혼하면 남편 유산 전부를 잃는다. 트렌트가 고백하지 못하게 막던 "돈의 구름"이 걷히는 순간. 남는 것은 아버지가 남긴 약간의 돈(연 수백 파운드)뿐. 고증 추정: 런던 사무변호사 사무소의 법정 용지 사본(foolscap 21×33cm), 붉은 줄 여백, 표지 "COPY / LAST WILL AND TESTAMENT / of / SIGSBEE MANDERSON", 분홍 끈 묶음. 조항 문구는 원문에 없으므로 본문은 판독 불가한 손글씨 줄로만 그리고, 메이블이 연필로 괄호를 친 자리만 표시한다.',
    build: () => {
      const g = grp();
      const cover = card('will-cover', 128, 176, '#e8e2d0', [['COPY', 12, 22, 'bold'], ['LAST WILL', 15, 60, 'bold'], ['AND TESTAMENT', 12, 80, 'bold'], ['of', 11, 100, 'italic'], ['SIGSBEE', 14, 122, 'bold'], ['MANDERSON', 14, 142, 'bold']], (x, w, h) => { x.strokeStyle = '#8a2a22'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12); });
      const page = tx('will-page', 128, 176, (x, w, h) => { x.fillStyle = '#f2eee2'; x.fillRect(0, 0, w, h); x.fillStyle = '#b83a3a'; x.fillRect(16, 0, 1, h); x.fillStyle = 'rgba(30,30,40,.55)'; for (let i = 0; i < 22; i++) x.fillRect(22, 10 + i * 7.4, w - 30 - (i * 11) % 30, 1.6); x.strokeStyle = 'rgba(80,80,80,.8)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(120, 96); x.lineTo(124, 96); x.lineTo(124, 130); x.lineTo(120, 130); x.stroke(); });
      sheetFlat(g, 0.21, 0.33, 'will-page', page, 0.02, 0, 0.0, -0.06, 0xf2eee2);
      sheetFlat(g, 0.21, 0.33, 'will-cover', cover, -0.02, 0.006, 0.005, 0.08, 0xe8e2d0);
      g.add(B(0.004, 0.004, 0.33, 0xd8909a, -0.02, 0.009, 0.005, { ry: 0.08, ink: false }));
      return g;
    },
  });

  R('antique-curio-table', {
    name: '골동품 가게에서 모은 물건을 올린 작은 탁자', room: '햄스테드 응접실', kind: 'floor', size: [0.72, 0.98, 0.52],
    desc: '원작 13장: 메이블의 햄스테드 집 아름다운 방에는 수백 군데 골동품 가게에서 모은 물건들이 있다 — 메이페어 저택 대신 고른 작은 집, 소박한 옛 친구들과의 생활. 고증 추정: 18세기 호두나무 사이드 테이블(70×50cm) 위에 이탈리아 여행에서 산 마졸리카 접시, 놋쇠 촛대 한 쌍, 작은 청동 조각, 오래된 가죽 장정 책 두어 권, 은 사진틀.',
    build: () => {
      const g = grp(); const W = 0.7, D = 0.5, h = 0.74;
      g.add(B(W, 0.03, D, C.wal, 0, h - 0.015, 0, { t: 0.004 }));
      g.add(B(W - 0.06, 0.1, D - 0.06, C.wal, 0, h - 0.08, 0, { t: 0.003 }));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(lathe([[0.02, 0], [0.03, 0.03], [0.016, 0.1], [0.024, 0.4], [0.018, h - 0.1]], C.walL, a * (W / 2 - 0.04), 0, b * (D / 2 - 0.04), { seg: 10 }))));
      g.add(Y(0.12, 0.12, 0.015, 0x3a6a8a, -0.12, h + 0.15, -0.16, { rx: PI / 2 - 0.25, seg: 22 }), Y(0.08, 0.08, 0.003, 0xd8b04a, -0.12, h + 0.155, -0.15, { rx: PI / 2 - 0.25, seg: 18, ink: false }));
      [-1, 1].forEach((s) => g.add(lathe([[0.04, 0], [0.04, 0.012], [0.012, 0.03], [0.01, 0.16], [0.02, 0.18], [0.012, 0.2]], C.brass, s * 0.26, h, 0.12, { seg: 12 })));
      g.add(B(0.05, 0.03, 0.05, 0x3a2a1a, 0.12, h + 0.015, 0.05, { t: 0.002 }), lathe([[0.025, 0], [0.02, 0.06], [0.03, 0.1], [0.012, 0.16], [0.018, 0.19]], 0x5a4a30, 0.12, h + 0.03, 0.05, { seg: 10 }));
      g.add(B(0.18, 0.04, 0.13, 0x5a2a1a, -0.1, h + 0.02, 0.12, { ry: 0.2, t: 0.002 }), B(0.16, 0.035, 0.12, 0x3a3a22, -0.1, h + 0.058, 0.12, { ry: 0.05, t: 0.002 }));
      g.add(B(0.1, 0.13, 0.01, C.silver, 0.25, h + 0.065, -0.12, { rx: -0.15, t: 0.002 }));
      return g;
    },
  });

  // =====================================================================
  // 방 13. 마로의 세인트 제임스 아파트(1년 반 뒤) — 2막
  // =====================================================================
  R('deep-oak-desk', {
    name: '창가의 깊은 몸통 오래된 참나무 책상', room: '마로의 아파트', kind: 'floor', size: [1.3, 1.07, 0.7],
    desc: '원작 15장: 세인트 제임스 공원을 높은 곳에서 내려다보는 방, 창가의 깊은 몸통 오래된 참나무 책상. 마로가 잠금을 풀고 책상 우물(well) 뒤에서 두꺼운 긴 봉투(트렌트의 원고)를 꺼냈다. 서랍에는 잡동사니와 열쇠 상자 — 그 안에 분홍 테이프를 단 작은 열쇠를 "병적 기념품"으로 보관. 고증 추정: 17세기 말 잉글랜드 참나무 경사판 책상(1.3×0.68m), 서랍 넷과 위 비밀 우물, 놋쇠 박쥐날개 손잡이, 경사판 안쪽 비둘기집. 상태: o.open 이면 경사판이 내려와 우물 뒤의 긴 봉투가 보인다, o.drawer 이면 맨 윗서랍이 열려 열쇠 상자가 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.3, D = 0.68, col = C.oak;
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(ext(shape([[-0.06, 0], [0.06, 0], [0.04, 0.1], [-0.04, 0.1]]), 0.06, col, a * (W / 2 - 0.06), 0.05, b * (D / 2 - 0.05), { t: 0.002 }))));
      g.add(B(W, 0.7, D, col, 0, 0.45, 0, { t: 0.005 }));
      for (let i = 0; i < 4; i++) {
        const op = o.drawer && i === 0 ? 0.3 : 0;
        drawer(g, W - 0.08, i ? 0.16 : 0.12, 0, 0.73 - (i ? 0.12 + (i - 1) * 0.18 + 0.08 : 0), D / 2 + 0.01 + op, C.oakL, C.brassD);
        if (op) { g.add(B(W - 0.12, 0.08, D - 0.1, C.oakD, 0, 0.72, D / 2 - 0.25 + op, { t: 0.002 })); g.add(B(0.16, 0.05, 0.1, 0x1a1a1a, -0.2, 0.765, D / 2 - 0.15 + op, { t: 0.002 })); g.add(B(0.2, 0.01, 0.15, C.paperY, 0.25, 0.745, D / 2 - 0.2 + op, { ry: 0.3, ink: false })); }
      }
      const fall = 0.4, ang = Math.atan2(0.26, 0.4);
      g.add(B(W, 0.27, D - 0.4, col, 0, 0.935, -0.2, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(ext(shape([[0, 0], [0.4, 0], [0, 0.26]]), 0.03, col, s * (W / 2 - 0.015), 0.93, 0.07, { ry: -PI / 2 })));
      g.add(B(W + 0.02, 0.03, D - 0.38, col, 0, 1.065, -0.19, { t: 0.003 }));
      const fb = grp(B(W - 0.06, fall, 0.025, C.oakL, 0, fall / 2, 0, { t: 0.003 }), B(0.04, 0.05, 0.01, C.brassD, 0, fall - 0.08, 0.016, { ink: false }));
      fb.position.set(0, 0.8, D / 2 - 0.01); fb.rotation.x = o.open ? PI / 2 : -(PI / 2 - ang); g.add(fb);
      if (o.open) {
        for (let i = 0; i < 7; i++) g.add(B(0.01, 0.16, 0.2, col, -0.5 + i * 0.166, 0.88, -0.18, { ink: false }));
        g.add(B(0.24, 0.012, 0.31, 0xc8b080, 0.0, 0.81, -0.05, { rx: 0.0, t: 0.002 }));
      }
      return g;
    },
  });

  R('key-box-pink-key', {
    name: '열쇠 상자와 분홍 테이프를 단 작은 열쇠', room: '마로의 아파트', kind: 'hand', size: [0.16, 0.14, 0.14],
    desc: '원작 15장: 분홍 테이프를 단 작은 열쇠 — 서류 지갑 자물쇠의 열쇠. 그날 밤 마로 외투 왼쪽 옆주머니에 들어 있었다(맨더슨이 홀에 걸린 외투에, 또는 차 옆자리에서 넣었을 것). 이틀 뒤 발견해 화장대의 부서진 지갑에 맞춰 보았다. 경찰 수색이면 5분 만에 찾았을 것이고, "열쇠를 갖고도 자물쇠를 부쉈다"면 변명이 통하지 않았을 것. 마로는 이를 책상 서랍의 열쇠 상자에 "병적 기념품"으로 보관했다 → 1막의 `broken-letter-case`와 맞추는 결합 퍼즐. 고증 추정: 검은 칠 함석 열쇠 상자(16×11cm, 안에 고리 줄), 놋쇠 작은 열쇠(길이 3.5cm)에 분홍 면 테이프 고리. 상태: o.closed 이면 뚜껑을 닫는다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.16, 0.035, 0.11, 0x1a1a1a, 0, 0.0175, 0, { t: 0.002 }));
      g.add(B(0.15, 0.002, 0.1, 0x6a2a22, 0, 0.034, 0, { ink: false }));
      const lid = grp(B(0.16, 0.008, 0.11, 0x1a1a1a, 0, 0.004, 0.055, { t: 0.002 })); lid.position.set(0, 0.035, -0.055); lid.rotation.x = o.closed ? 0 : -1.8; g.add(lid);
      if (o.closed) return g;
      [[-0.05, 0x8a8a86, 0.05], [-0.02, C.brassD, 0.06], [0.01, C.iron, 0.045]].forEach(([x, c, l]) => { g.add(tor(0.007, 0.0015, c, x, 0.036, -0.03, { rx: PI / 2, ink: false, ts: 10 })); g.add(B(0.003, 0.002, l, c, x, 0.036, -0.03 + l / 2 + 0.006, { ink: false })); });
      const key = grp(tor(0.006, 0.0014, C.brass, 0, 0, 0, { rx: PI / 2, ink: false, ts: 10 }), B(0.0025, 0.0018, 0.026, C.brass, 0, 0, 0.018, { ink: false }), B(0.004, 0.0018, 0.005, C.brass, 0.003, 0, 0.029, { ink: false }));
      key.add(tor(0.011, 0.002, 0xe08a9a, 0, 0.0, -0.012, { rx: PI / 2, ink: false, ts: 12, s: [1, 1.6, 1] }));
      key.position.set(0.05, 0.037, 0.0); key.rotation.y = 0.5; g.add(key);
      // When both the top drawer and the writing leaf are open, rest the
      // box on the leaf. Otherwise it sits directly on the drawer bottom.
      if(o.onFlap)for(const part of g.children)part.position.y+=.053;
      return g;
    },
  });

  R('club-fender', {
    name: '쿠션을 얹은 높은 난로 울타리(fender)', room: '마로의 아파트', kind: 'floor', size: [1.66, 0.52, 0.5],
    desc: '원작 15장: 벽난로 불, 쿠션 얹은 높은 난로 울타리(fender) 모서리에 마로가 걸터앉아 고백했다(컵플스는 소파, 트렌트는 맞은편). 트렌트는 끝에 원고 봉투를 불 속에 쑤셔 넣고 악수를 청했다. 고증 추정: 에드워드 시대 클럽 펜더 — 놋쇠 기둥과 레일 위 단추 박은 붉은 가죽 쿠션 좌판(높이 0.5m), 앞 길이 1.6m, 양쪽 옆 0.45m. 벽난로(`flat-fireplace`) 앞, 앞면이 방(+z), 벽난로 쪽(−z)은 비어 있다.',
    build: () => {
      const g = grp(); const W = 1.6, D = 0.45, h = 0.48;
      g.add(B(W, 0.06, 0.24, C.leatherR, 0, h, D / 2 - 0.12, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(0.24, 0.06, D - 0.24, C.leatherR, s * (W / 2 - 0.12), h, -0.12, { t: 0.004 })));
      for (let i = 0; i < 7; i++) g.add(S(0.006, 0x3a1410, -0.66 + i * 0.22, h + 0.031, D / 2 - 0.12, { ink: false }));
      [[-W / 2 + 0.03, D / 2 - 0.03], [W / 2 - 0.03, D / 2 - 0.03], [-W / 2 + 0.03, -D / 2 + 0.03], [W / 2 - 0.03, -D / 2 + 0.03], [0, D / 2 - 0.03]].forEach(([x, z]) => g.add(Y(0.02, 0.02, h - 0.03, C.brass, x, (h - 0.03) / 2, z, { seg: 10 })));
      g.add(B(W, 0.04, 0.05, C.brass, 0, 0.04, D / 2 - 0.03, { t: 0.002 }));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.04, D, C.brass, s * (W / 2 - 0.03), 0.04, 0, { t: 0.002 })));
      return g;
    },
  });

  R('flat-fireplace', {
    name: '마로 아파트의 벽난로(불)', room: '마로의 아파트', kind: 'wall', size: [1.5, 1.25, 0.28],
    desc: '원작 15장: 1년 반 뒤의 겨울 저녁, 마로 아파트의 벽난로 불. 트렌트가 원고 봉투를 이 불 속에 쑤셔 넣었다(`trent-manuscript` o.burnt). 고증 추정: 런던 신축 아파트(mansion flat)의 흰 대리석 벽난로 테(폭 1.5m, 선반 높이 1.2m), 무쇠 아치 화격자에 석탄 불. 상태: o.lit(기본 켜짐) = false 이면 불이 꺼진다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.5, sh = 1.2; const lit = o.lit !== false;
      g.add(B(W, 0.05, 0.28, 0xece8e0, 0, sh + 0.025, 0.14, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(0.24, sh, 0.2, 0xe4e0d6, s * (W / 2 - 0.12), sh / 2, 0.1, { t: 0.004 })));
      g.add(B(W - 0.48, 0.22, 0.2, 0xe4e0d6, 0, sh - 0.11, 0.1, { t: 0.003 }));
      const arch = new THREE.Shape(); arch.moveTo(-0.4, 0); arch.lineTo(0.4, 0); arch.lineTo(0.4, 0.6); arch.absarc(0, 0.6, 0.4, 0, PI, false); arch.lineTo(-0.4, 0);
      g.add(ext(arch, 0.03, C.iron, 0, 0.5, 0.015, { t: 0.003 }));
      g.add(B(0.6, 0.6, 0.02, 0x0a0a0a, 0, 0.42, 0.032, { ink: false }));
      g.add(B(0.46, 0.18, 0.2, C.iron, 0, 0.2, 0.12, { t: 0.003 }));
      for (let i = 0; i < 7; i++) g.add(M(new THREE.DodecahedronGeometry(0.035), lit ? 0x2a1a14 : 0x1a1a1a, -0.18 + i * 0.06, 0.32, 0.12 + (i % 2) * 0.03, { ink: false }));
      if (lit) { const f = G.PropLib.fire({ w: 0.4, d: 0.14, h: 0.28, kind: 'coal', back: 0.08, gw: 0.6, gh: 0.5, seed: 5 }); f.position.set(0, 0.32, 0.13); g.add(f); }
      return g;
    },
  });

  R('harris-ticket', {
    name: '"조지 해리스" 명의 선실표', room: '마로의 아파트', kind: 'hand', size: [0.15, 0.003, 0.09],
    desc: '원작 7·15장: 마로가 일주일 전 맨더슨의 요청으로 런던에서 "조지 해리스(George Harris)" 이름으로 예약한, 월요일 정오 사우샘프턴발 아브르(Havre)행 배의 갑판 선실 — 표는 맨더슨이 갖고 있다가 그날 밤 건넸다. 지시대로라면 마로는 변장하고 해리스로 배를 타 파리의 호텔 생 페테르부르(Hotel St. Petersbourg)에서 체포되었을 것. 고증 추정: 1900년대 해협 횡단 정기선 1등 선실표(15×9cm), 선박 회사 이름은 원문에 없어 넣지 않는다. 인쇄 "SOUTHAMPTON to HAVRE", "DECK CABIN", 손글씨 "Mr. George Harris", "Monday, 12 noon".',
    build: () => {
      const g = grp();
      const tk = card('harris-ticket', 160, 96, '#e8dcc0', [['FIRST CLASS', 10, 12, 'bold'], ['SOUTHAMPTON  to  HAVRE', 13, 32, 'bold'], ['DECK CABIN  No. 7', 11, 50, ''], ['Mr. George Harris', 13, 68, 'italic', 'center', 80, '#1e2a4a'], ['Monday, 12 noon', 11, 86, 'italic', 'center', 80, '#1e2a4a']], (x, w, h) => { x.strokeStyle = '#6a3a2a'; x.lineWidth = 2; x.strokeRect(4, 4, w - 8, h - 8); x.setLineDash && x.setLineDash([3, 3]); x.beginPath(); x.moveTo(128, 4); x.lineTo(128, h - 4); x.stroke(); });
      sheetFlat(g, 0.15, 0.09, 'harris-ticket', tk, 0, 0, 0, 0, 0xe8dcc0);
      return g;
    },
  });

  R('kit-bag-spectacles', {
    name: '마로의 키트백과 가짜 안경', room: '마로의 아파트', kind: 'hand', size: [0.59, 0.37, 0.47],
    desc: '원작 15장: 마로는 방에서 낮 옷으로 갈아입고 키트백(kit-bag)에 필수품을 챙겼다. 맨더슨의 지시 "외모를 바꿔라"에 맞춰 변장용 가짜 안경(sham spectacles)도. 지시대로 했다면 도주범의 증거가 되었을 물건들. 고증 추정: 갈색 소가죽 끝을 댄 범포 원통 키트백(길이 60cm), 가죽 손잡이와 놋쇠 자물쇠 고리, 옆에 접은 철테 평유리 안경.',
    build: () => {
      const g = grp();
      g.add(Y(0.14, 0.14, 0.52, 0xb8a57a, 0, 0.14, 0, { rz: PI / 2, seg: 16, t: 0.004 }));
      [-1, 1].forEach((s) => g.add(Y(0.145, 0.145, 0.05, C.tan, s * 0.27, 0.14, 0, { rz: PI / 2, seg: 16, t: 0.003 })));
      g.add(B(0.52, 0.02, 0.05, C.tan, 0, 0.282, 0, { t: 0.002 }), tor(0.06, 0.012, C.tan, 0, 0.29, 0, { arc: PI, ts: 12 }));
      g.add(B(0.05, 0.04, 0.03, C.brass, 0.2, 0.27, 0.06, { t: 0.002 }));
      const sp = grp(tor(0.019, 0.0012, C.steel, -0.022, 0, 0, { rx: PI / 2, ink: false, ts: 14 }), tor(0.019, 0.0012, C.steel, 0.022, 0, 0, { rx: PI / 2, ink: false, ts: 14 }));
      sp.add(B(0.008, 0.001, 0.002, C.steel, 0, 0, 0, { ink: false }), B(0.001, 0.001, 0.08, C.steel, -0.04, 0.001, 0.04, { ink: false }), B(0.001, 0.001, 0.08, C.steel, 0.04, 0.001, 0.04, { ink: false }));
      sp.position.set(0.12, 0.004, 0.24); sp.rotation.y = 0.4; g.add(sp);
      return g;
    },
  });

  // =====================================================================
  // 방 14. 골프장 8번 그린(일요일 밤 재현) — 3막, 진상의 현장
  // =====================================================================
  R('golf-gate', {
    name: '도로 왼쪽 골프장 8번 홀 문', room: '골프장 8번 그린', kind: 'floor', size: [3.25, 1.34, 0.3],
    desc: '원작 15·16장: 집에서 약 1마일, 비숍스브리지로 가는 길 왼쪽에 골프장으로 들어가는 문 — 맨더슨이 차에서 내린 곳("Stay with that wallet." 마지막 말). 컵플스는 들길로 와서 이 문 거의 맞은편에서 도로로 나와 문 안으로 몇 걸음 들어갔다. 차가 떠나자 맨더슨이 왼손 등을 차를 향해 격렬히 흔들고 문을 열고 그린에 들어갔다. 고증 추정: 돌담 사이 참나무 다섯 가로대 들문(폭 2.7m, 높이 1.2m) — 대각 버팀대, 쇠 걸쇠 고리, 화강암 문기둥 둘. 상태: o.open(0~1) 만큼 안쪽(−z, 골프장 쪽)으로 열린다.',
    build: (o = {}) => {
      const g = grp(); const gw = 2.7, gh = 1.2, col = 0x9a8a6a;
      [-1, 1].forEach((s) => { g.add(B(0.25, 1.34, 0.25, C.stone, s * (gw / 2 + 0.125), 0.67, 0, { t: 0.005 })); g.add(B(0.3, 0.06, 0.3, C.stoneD, s * (gw / 2 + 0.125), 1.31, 0, { t: 0.003 })); });
      const lf = grp();
      [0.1, 0.38, 0.66, 0.94, 1.18].forEach((y) => lf.add(B(gw, 0.08, 0.045, col, gw / 2, y, 0, { t: 0.003 })));
      [0.06, gw / 2, gw - 0.06].forEach((x) => lf.add(B(0.1, gh + 0.04, 0.06, col, x, (gh + 0.04) / 2, 0.02, { t: 0.003 })));
      lf.add(B(0.07, Math.hypot(gw / 2, gh) - 0.1, 0.04, col, gw * 0.25, gh / 2 + 0.02, -0.02, { rz: -Math.atan2(gw / 2, gh), t: 0.002 }));
      lf.add(tor(0.05, 0.008, C.iron, gw - 0.02, 1.1, 0.04, { ts: 12, ink: false }));
      lf.position.set(-gw / 2, 0.02, 0); lf.rotation.y = (o.open || 0) * 1.4; g.add(lf);
      return g;
    },
  });

  R('low-stone-wall', {
    name: '나무 그늘이 진 낮은 돌담(한 토막)', room: '골프장 8번 그린', kind: 'floor', size: [5.28, 7.64, 4.55],
    desc: '원작 16장: 달밤이지만 컵플스는 돌담 옆 나무 그늘에 있었다 — 대화를 전부 들었다. 마로가 나간 뒤 담을 따라 빠져나와 클럽하우스 옆으로 도로에 나왔다. 15장: 마로가 "\'Manderson never returned alive?\'… \'But Manderson shall return alive!\'"라고 외치며 손으로 친 "낮은 담"도 이것으로 추정. 고증 추정: 잉글랜드 남부 해안 들판의 석회를 바른 막돌 담(높이 1.1m, 4m 한 토막), 갓돌, 담 안쪽에 선 너도밤나무 한 그루(높이 7.8m, 수관 지름 4.5m)가 그늘을 드리운다. 상태: o.tree = false 이면 나무 없이 담만.',
    build: (o = {}) => {
      const g = grp(); const L = 4.0, h = 1.1;
      const st = tx('field-stone', 128, 48, (x, w, hh) => { x.fillStyle = '#9a9284'; x.fillRect(0, 0, w, hh); const r = rnd(43); for (let row = 0; row < 4; row++) { let px = (row % 2) * 8; while (px < w) { const sw = 12 + r() * 14; x.fillStyle = ['#a8a090', '#8a8274', '#b0a898', '#7a7468'][Math.floor(r() * 4)]; x.fillRect(px + 1, row * 12 + 1, sw - 2, 10); px += sw; } } });
      g.add(B(L, h, 0.5, C.stone, 0, h / 2, 0, { t: 0.005 }));
      [-1, 1].forEach((s) => g.add(plane(L - 0.02, h - 0.02, tmat('field-stone', st), 0, h / 2, s * 0.252, { ry: s > 0 ? 0 : PI })));
      for (let i = 0; i < 10; i++) g.add(B(0.38, 0.12, 0.56, i % 2 ? C.stoneD : 0x8a8478, -L / 2 + 0.2 + i * 0.4, h + 0.06, 0, { rz: (i % 3 - 1) * 0.04, t: 0.003 }));
      if (o.tree !== false) {
        g.add(Y(0.22, 0.32, 4.2, 0x6a6458, 0.6, 2.1, -1.4, { seg: 10 }));
        [[0.0, 4.6, -1.4, 1.9], [1.4, 5.2, -0.8, 1.4], [-0.8, 5.6, -2.2, 1.4], [0.8, 6.6, -1.8, 1.3], [0.6, 5.4, -2.6, 1.1]].forEach(([x, y, z, r]) => g.add(S(r, 0x2e4a2a, x, y, z, { s: [1.1, 0.8, 1.1] })));
        g.add(Y(0.08, 0.12, 1.6, 0x6a6458, 0.0, 3.8, -1.2, { rz: 0.7, seg: 8 }), Y(0.08, 0.12, 1.6, 0x6a6458, 1.1, 3.9, -1.7, { rz: -0.6, seg: 8 }));
      }
      return g;
    },
  });

  R('eighth-green', {
    name: '8번 그린과 깃대', room: '골프장 8번 그린', kind: 'floor', size: [16.0, 2.3, 13.0],
    desc: '원작 15·16장: 문 안쪽 잔디 위 8번 그린 — 컵플스가 즉답한 "The eighth green is just there." 맨더슨은 깃대 바로 옆에 반듯이 누워 팔을 벌리고 있었다(마로가 보았을 때) — 시신은 만들지 않고(설계서 0절), 그 자리에 떨어진 부드러운 검은 모자(`soft-black-hat`)와 발치의 리볼버(`little-arthur-revolver`)로만 표시한다. 진상: 오른손으로 외투 주머니에서 리볼버를 꺼내 자기 가슴을 겨눈 맨더슨을 컵플스가 붙잡았고, 두 손목을 잡고 말 없는 몸싸움 끝에 총을 빼앗아 약 1야드 거리에서 얼굴로 쏘았다. 그린을 15분 서성이며 마로가 체스처럼 생각했다. 고증 추정: 1900년대 해안 링크스의 둥근 그린(지름 약 15m)과 둘레 거친 풀, 쇠 홀컵, 흰 칠 나무 깃대(높이 2.1m)에 붉은 깃발 "8". 달빛 장면에서는 그린 잔디가 은회색으로 보인다. 상태: o.flag = false 이면 깃대를 뽑아 눕힌다, o.marks 이면 그린 위에 몸싸움으로 미끄러진 발자국 자리가 남는다.',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(8.0, 8.0, 0.02, C.grassD, 0, 0.01, 0, { seg: 40, ink: false, s: [1, 1, 0.8125] }));
      g.add(Y(7.4, 7.4, 0.03, 0x6a8a44, 0, 0.015, 0, { seg: 40, ink: false, s: [1, 1, 0.8125] }));
      const gr = tx('green-mow', 128, 128, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#6a8a44' : '#729448'; x.fillRect(0, i * 8, w, 8); } });
      const gm = M(new THREE.CircleGeometry(7.0, 40), tmat('green-mow', gr), 0, 0.032, 0, { ink: false, rx: -PI / 2, s: [1, 0.8125, 1] }); g.add(gm);
      const hx = 1.2, hz = -0.8;
      g.add(Y(0.054, 0.054, 0.004, 0x0a0a0a, hx, 0.034, hz, { seg: 16, ink: false }));
      if (o.flag === false) { g.add(Y(0.012, 0.012, 2.1, C.white, hx + 1.0, 0.045, hz + 0.2, { rz: PI / 2, seg: 8 })); g.add(B(0.35, 0.004, 0.25, C.flag, hx + 2.05, 0.05, hz + 0.2, { ink: false })); }
      else {
        g.add(Y(0.012, 0.012, 2.1, C.white, hx, 1.08, hz, { seg: 8 }));
        const fl = card('flag-8', 64, 48, '#b8382c', [['8', 34, 25, 'bold', 'center', 32, '#f2eee4']]);
        g.add(plane(0.36, 0.26, tmat('flag-8', fl, { side: THREE.DoubleSide }), hx + 0.19, 1.98, hz));
        for (let i = 0; i < 4; i++) g.add(B(0.02, 0.004, 0.012, 0xd8d8d0, hx, 0.4 + i * 0.4, hz, { ink: false }));
      }
      if (o.marks) for (let i = 0; i < 9; i++) g.add(B(0.1, 0.002, 0.26, 0x4e6a36, hx - 0.6 + (i % 3) * 0.4, 0.034, hz + 0.8 + Math.floor(i / 3) * 0.35, { ry: i * 0.7, ink: false }));
      return g;
    },
  });

  R('furze-bush', {
    name: '9번 티 옆 가시금작화 덤불', room: '골프장 8번 그린', kind: 'floor', size: [3.2, 1.29, 2.4],
    desc: '원작 16장: 마로가 달빛 아래 하얗고 일그러진 얼굴로 그린을 서성이는 내내, 컵플스는 몇 야드 떨어진 9번 티 가시금작화(furze) 그늘에 웅크리고 있었다. 마로가 시신을 들어 올리자 담을 따라 빠져나갔다. 고증 추정: 해안 링크스의 가시금작화 덤불(높이 1.5m, 폭 3m), 6월 끝물의 노란 꽃, 옆에 9번 티 — 흰 칠 나무 티 표지("9")와 티를 쌓던 모래 상자. 상태: o.trodden 이면 덤불 뒤 풀이 눌린 자리가 생긴다.',
    build: (o = {}) => {
      const g = grp(); const r = rnd(47);
      for (let i = 0; i < 11; i++) { const x = -1.0 + r() * 1.8, z = -0.6 + r() * 1.2, rr = 0.45 + r() * 0.3; g.add(S(rr, C.furze, x, rr * 0.9, z, { s: [1, 0.85, 1] })); for (let k = 0; k < 3; k++) g.add(S(0.06, C.furzeF, x + (r() - 0.5) * rr, rr * 0.9 + rr * 0.6 * r(), z + rr * 0.8, { ink: false })); }
      if (o.trodden) g.add(B(0.8, 0.01, 0.6, 0x4e6a36, 0.2, 0.005, -1.1, { ink: false }));
      const tee = card('tee-9', 64, 64, '#f0ece0', [['9', 40, 34, 'bold']]);
      g.add(B(0.25, 0.35, 0.06, C.paint, 1.4, 0.45, 0.9, { t: 0.003 }), plane(0.2, 0.2, tmat('tee-9', tee), 1.4, 0.5, 0.932), B(0.05, 0.3, 0.05, C.paint, 1.4, 0.15, 0.9, { t: 0.002 }));
      g.add(B(0.4, 0.3, 0.3, 0x8a6a42, 1.05, 0.15, 1.1, { t: 0.003 }), B(0.36, 0.02, 0.26, 0xd8c8a0, 1.05, 0.29, 1.1, { ink: false }));
      return g;
    },
  });

  R('soft-black-hat', {
    name: '맨더슨의 챙 넓은 부드러운 검은 모자', room: '골프장 8번 그린', kind: 'hand', size: [0.36, 0.13, 0.33],
    desc: '원작 15장: 8번 그린의 시신 옆에 떨어진 부드러운 검은 모자(soft black hat). 마로가 챙겨 쓰고 서재 전화기 앞에 앉았다 — 챙 넓은 모자(broad-brimmed hat)가 머리 뒤와 목을 가려 마틴은 얼굴을 보지 못했다(11장). 이 소품이 그린 위 시신 자리를 대신 표시한다(설계서 0절). 고증 추정: 검은 펠트 소프트 햇(챙 폭 7cm, 머리둘레 58cm), 가운데가 눌린 왕관과 앞쪽 두 오목, 검은 그로그랭 띠. 상태: o.dew 이면 이슬에 젖어 윤기가 돈다.',
    build: (o = {}) => {
      const g = grp(); const col = o.dew ? 0x2a2a30 : 0x1a1a1c;
      g.add(Y(0.17, 0.175, 0.012, col, 0, 0.006, 0, { seg: 28, t: 0.003, s: [1, 1, 0.92] }));
      g.add(lathe([[0.1, 0], [0.104, 0.04], [0.1, 0.09], [0.08, 0.115], [0.03, 0.1], [0.0, 0.095]], col, 0, 0.012, 0, { seg: 24, s: [1, 1, 0.85] }));
      g.add(Y(0.103, 0.104, 0.026, 0x0e0e10, 0, 0.026, 0, { seg: 24, ink: false, s: [1, 1, 0.86] }));
      g.add(B(0.02, 0.022, 0.006, 0x0e0e10, 0.09, 0.028, 0.02, { ry: 1.2, ink: false }));
      return g;
    },
  });

  // =====================================================================
  // 방 15. 호텔 필기실 — 3막(컵플스의 알리바이)
  // =====================================================================
  R('writing-room-desk', {
    name: '호텔 필기실의 필기용 탁자', room: '호텔 필기실', kind: 'floor', size: [1.2, 0.98, 0.7],
    desc: '원작 16장: 컵플스는 들길로 달려와 호텔 뒤편의 열린 창으로 비어 있는 필기실(writing-room)에 넘어 들어가, 벨을 눌러 웨이터에게 우유 한 잔과 우표를 청하고 다음 날 쓰려던 편지를 썼다. 시계는 11시 조금 넘음. 숨이 찼다. 고증 추정: 1900년대 해안 호텔 필기실의 마호가니 필기 탁자 — 녹색 가죽 상판, 뒤 칸막이에 호텔 편지지·봉투 꽂이, 놋쇠 잉크 스탠드와 펜, 압지. 편지지 머리글은 원문에 호텔 이름이 없어 "MARLSTONE" 지명만 넣는다. 상태: o.letter 이면 쓰다 만 편지가 놓인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.2, D = 0.65, h = 0.74, col = C.mah;
      g.add(B(W, 0.03, D, col, 0, h - 0.015, 0, { t: 0.004 }));
      g.add(B(W - 0.1, 0.004, D - 0.1, 0x2f4a3a, 0, h + 0.002, 0.03, { ink: false }));
      tlegs(g, W - 0.06, D - 0.06, h - 0.03, 0.025, col);
      g.add(B(W, 0.22, 0.2, col, 0, h + 0.11, -D / 2 + 0.1, { t: 0.003 }));
      for (let i = 0; i < 5; i++) g.add(B(0.008, 0.18, 0.16, col, -0.4 + i * 0.2, h + 0.09, -D / 2 + 0.11, { ink: false }));
      const hd = card('hotel-note', 64, 80, '#f0ebdc', [['MARLSTONE', 9, 10, 'bold']], (x, w, h2) => { x.fillStyle = 'rgba(60,60,80,.3)'; x.fillRect(6, 18, w - 12, 1); });
      for (let i = 0; i < 4; i++) g.add(B(0.14, 0.18, 0.004, 0xf0ebdc, -0.3 + i * 0.2, h + 0.1, -D / 2 + 0.13, { rx: -0.1, ink: false }));
      g.add(plane(0.13, 0.16, tmat('hotel-note', hd), -0.3, h + 0.1, -D / 2 + 0.134, { rx: -0.1 }));
      g.add(B(0.4, 0.02, 0.3, 0xe8e0d0, -0.1, h + 0.01, 0.08, { t: 0.002 }));
      g.add(B(0.24, 0.03, 0.12, C.brass, 0.38, h + 0.015, -0.12, { t: 0.002 }), Y(0.02, 0.022, 0.035, GLASS2, 0.33, h + 0.045, -0.12, { seg: 10, ink: false }));
      if (o.letter) { const lt = card('cupples-letter', 96, 128, '#f0ebdc', [['MARLSTONE', 8, 8, 'bold']], (x, w, h2) => { x.fillStyle = 'rgba(30,40,70,.7)'; for (let i = 0; i < 9; i++) x.fillRect(10, 22 + i * 9, w - 20 - (i % 3) * 12, 1.5); }); sheetFlat(g, 0.14, 0.19, 'cupples-letter', lt, -0.1, h + 0.021, 0.08, 0.1, 0xf0ebdc); }
      return g;
    },
  });

  R('milk-glass-stamp', {
    name: '우유 한 잔과 1페니 우표', room: '호텔 필기실', kind: 'hand', size: [0.1, 0.12, 0.08],
    desc: '원작 16장: 컵플스가 벨을 눌러 웨이터에게 청한 우유 한 잔과 우표 — 11시 조금 넘어. 이름 없는 웨이터가 사실상의 알리바이 증인이다(정독 노트 11-15). 와인 대신 우유를 마시는 사람(16장 셰퍼드에서는 "우유와 소다수"). 고증 추정: 호텔 은쟁반 위 두꺼운 유리잔의 우유, 옆에 붉은 1페니 우표 한 장(1900년대 국왕 옆얼굴 도안, "POSTAGE ONE PENNY"). 상태: o.drunk 이면 잔이 반쯤 비어 있다.',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(0.05, 0.05, 0.006, C.silver, 0, 0.003, 0, { seg: 20, t: 0.002 }));
      g.add(Y(0.034, 0.03, 0.11, GLASS, 0, 0.061, 0, { seg: 14, ink: false }));
      g.add(T.ink(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.03, 0.11, 14, 1, true), GLASS), 0.0015, false).translateY(0.061));
      const lev = o.drunk ? 0.05 : 0.09;
      g.add(Y(0.031, 0.029, lev, 0xf4f2ea, 0, 0.008 + lev / 2, 0, { seg: 14, ink: false }));
      const st = card('penny', 40, 48, '#c8443a', [['POSTAGE', 6, 6, 'bold', 'center', 20, '#f2e8d8'], ['ONE PENNY', 6, 42, 'bold', 'center', 20, '#f2e8d8']], (x, w, h) => { x.fillStyle = '#e8c8b8'; x.beginPath(); x.ellipse(20, 24, 10, 12, 0, 0, 7); x.fill(); x.fillStyle = '#c8443a'; x.beginPath(); x.ellipse(21, 23, 6, 9, 0, 0, 7); x.fill(); });
      sheetFlat(g, 0.021, 0.025, 'penny', st, 0.04, 0.006, 0.03, 0.3, 0xf2e8d8);
      return g;
    },
  });

  R('electric-bell-push', {
    name: '벽의 전기 벨 누름단추', room: '호텔 필기실', kind: 'wall', size: [0.08, 0.08, 0.035],
    desc: '원작 16장: 컵플스가 필기실에서 벨을 눌러 웨이터를 불렀다. 4장: 일요일 밤 11시 15분 서재의 "맨더슨"도 같은 방식으로 마틴을 불렀다(식료품실의 `bell-indicator-board`). 고증 추정: 1900년대 둥근 마호가니 받침(지름 8cm)의 흰 자기 누름단추, 문 옆 높이 1.2m. 서재와 호텔 필기실 둘 다에 쓴다. 상태: o.pressed 이면 단추가 눌려 들어간다.',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(0.04, 0.04, 0.02, C.mah, 0, 1.2, 0.01, { rx: PI / 2, seg: 18, t: 0.002 }));
      g.add(Y(0.026, 0.028, 0.008, C.brass, 0, 1.2, 0.024, { rx: PI / 2, seg: 16, ink: false }));
      g.add(Y(0.011, 0.011, o.pressed ? 0.004 : 0.01, C.porc, 0, 1.2, o.pressed ? 0.03 : 0.033, { rx: PI / 2, seg: 12, t: 0.001 }));
      return g;
    },
  });

  // =====================================================================
  // 방 E. 셰퍼드(Sheppard's) 식당 — 에필로그
  // =====================================================================
  R('sheppard-table', {
    name: '셰퍼드 구석 탁자(쏟아진 와인)', room: '셰퍼드 식당', kind: 'floor', size: [1.0, 0.96, 0.8],
    desc: '원작 16장: 트렌트 단골 탁자엔 마권업자 셋이 돼지고기를 먹는 중이라 반대편 구석 탁자로. 대표 메뉴는 양고기 안장살(saddle of mutton)과 감자. 트렌트는 와인, 컵플스는 "우유와 소다수". 컵플스가 마지막 한 입을 먹고 수염을 닦은 뒤 몸을 기울여 "It\'s very simple," he said. "I shot Manderson myself." — 트렌트가 잔을 들다 와인 절반을 식탁보에 쏟았다. 컵플스는 포크로 식탁 가장자리를 인치 단위로 재며 진술했다. 고증 추정: 런던 찹하우스의 1.0×0.75m 탁자, 흰 리넨 식탁보, 양고기와 감자 접시 둘, 적포도주 병과 잔, 우유 소다 잔. 상태: o.spilled(기본 켜짐) = false 이면 와인을 쏟기 전.',
    build: (o = {}) => {
      const g = grp(); const W = 1.0, D = 0.75, h = 0.74; const sp = o.spilled !== false;
      legs(g, W - 0.04, D - 0.04, h - 0.03, 0.05, C.mah);
      g.add(B(W, 0.03, D, C.mah, 0, h - 0.015, 0, { t: 0.003 }));
      const cl = tx('sheppard-cloth-' + (sp ? 's' : 'n'), 128, 96, (x, w, h2) => { x.fillStyle = '#f2eee6'; x.fillRect(0, 0, w, h2); x.strokeStyle = 'rgba(180,170,150,.5)'; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h2); x.stroke(); } if (sp) { x.fillStyle = 'rgba(110,20,30,.75)'; x.beginPath(); x.ellipse(84, 40, 18, 10, 0.4, 0, 7); x.fill(); x.beginPath(); x.ellipse(100, 30, 6, 4, 0, 0, 7); x.fill(); } });
      g.add(B(W + 0.08, 0.005, D + 0.08, 0xf2eee6, 0, h + 0.003, 0, { t: 0.002 }));
      g.add(flat(W + 0.06, D + 0.06, tmat('sheppard-cloth-' + (sp ? 's' : 'n'), cl), 0, h + 0.006, 0));
      [-1, 1].forEach((s) => g.add(B(W + 0.08, 0.18, 0.005, 0xf2eee6, 0, h - 0.09, s * (D / 2 + 0.04), { ink: false })));
      [[-0.25, 0.18], [0.25, -0.18]].forEach(([x, z]) => { g.add(Y(0.13, 0.12, 0.016, C.porc, x, h + 0.014, z, { seg: 22 })); g.add(B(0.1, 0.02, 0.06, 0xa86a4a, x - 0.02, h + 0.03, z, { t: 0.002 })); [0, 1].forEach((k) => g.add(S(0.025, 0xe8d8a0, x + 0.05, h + 0.035, z - 0.03 + k * 0.05))); g.add(B(0.18, 0.004, 0.015, C.silver, x + 0.16, h + 0.008, z, { ink: false })); });
      g.add(lathe([[0.035, 0], [0.037, 0.18], [0.014, 0.24], [0.013, 0.3]], 0x2a1a1e, 0.3, h + 0.006, 0.2, { seg: 14 }));
      if (sp) g.add(lathe([[0.03, 0], [0.004, 0.01], [0.004, 0.08], [0.035, 0.11], [0.04, 0.16]], GLASS2, 0.12, h + 0.01, 0.05, { seg: 14, ink: false, rz: 1.5 }).translateY(0.03));
      else { g.add(lathe([[0.03, 0], [0.004, 0.01], [0.004, 0.08], [0.035, 0.11], [0.04, 0.16]], GLASS2, 0.18, h + 0.006, 0.08, { seg: 14, ink: false })); g.add(Y(0.035, 0.025, 0.03, 0x6a1420, 0.18, h + 0.115, 0.08, { seg: 12, ink: false })); }
      g.add(Y(0.035, 0.032, 0.12, GLASS, -0.18, h + 0.066, -0.2, { seg: 12, ink: false }), Y(0.032, 0.03, 0.08, 0xf2f0ea, -0.18, h + 0.046, -0.2, { seg: 12, ink: false }));
      g.add(B(0.18, 0.004, 0.02, C.silver, -0.05, h + 0.008, -0.33, { ry: 0.1, ink: false }));
      return g;
    },
  });

  R('mutton-trolley', {
    name: '양고기 안장살 은 덮개 수레', room: '셰퍼드 식당', kind: 'floor', size: [0.94, 1.17, 0.56],
    desc: '원작 16장: 셰퍼드의 명물 양고기 안장살(saddle of mutton)과 감자. 고증 추정: 런던 찹하우스에서 손님 탁자까지 밀고 와 썰어 주던 마호가니 수레 — 은도금 반구 덮개(지름 50cm), 아래 뜨거운 물 받침, 고기 칼과 포크, 바퀴 넷. 상태: o.open 이면 덮개가 젖혀져 안장살이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.9, D = 0.55, h = 0.8;
      g.add(B(W, 0.04, D, C.mah, 0, h - 0.02, 0, { t: 0.003 }), B(W - 0.04, 0.03, D - 0.04, C.mah, 0, 0.2, 0, { t: 0.002 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { g.add(Y(0.018, 0.018, h - 0.07, C.mah, a * (W / 2 - 0.03), (h - 0.07) / 2 + 0.05, b * (D / 2 - 0.03), { seg: 8 })); g.add(Y(0.035, 0.035, 0.025, C.iron, a * (W / 2 - 0.03), 0.035, b * (D / 2 - 0.03), { rz: PI / 2, seg: 12 })); });
      g.add(Y(0.3, 0.3, 0.04, C.silver, 0, h + 0.02, 0, { seg: 26, t: 0.003, s: [1, 1, 0.75] }));
      if (o.open) {
        g.add(S(0.17, 0xa86a4a, 0, h + 0.06, 0, { s: [1.3, 0.55, 0.8] }));
        const cv = dome(0.25, 0.22, 0.19, C.silver, 0, 0, 0, { t: 0.003 }); cv.position.set(0, h + 0.05, -0.2); cv.rotation.x = -1.3; g.add(cv);
      } else { g.add(dome(0.25, 0.22, 0.19, C.silver, 0, h + 0.04, 0, { t: 0.003 })); g.add(tor(0.03, 0.008, C.silver, 0, h + 0.27, 0, { ts: 12 })); }
      g.add(B(0.3, 0.004, 0.025, C.steel, 0.32, h + 0.005, 0.18, { ry: 0.3, ink: false }), B(0.1, 0.02, 0.025, 0x1a1a1a, 0.2, h + 0.012, 0.21, { ry: 0.3, ink: false }));
      return g;
    },
  });

  R('chophouse-panelling', {
    name: '판자벽 한 칸(셰퍼드의 긴 방)', room: '셰퍼드 식당', kind: 'wall', size: [2.0, 2.68, 0.16],
    desc: '원작 16장: 셰퍼드(Sheppard\'s)는 길고 판자벽을 두른 방, 탁자가 많고 대화 소음이 웅웅거리며 큰 벽난로가 있다. 웨이터는 계산대 아가씨에게 속삭인다. 고증 추정: 연기에 그을린 짙은 참나무 판자벽 한 칸(폭 2.0m, 높이 2.4m) — 아래 징두리 판, 위 큰 판 셋, 위 선반 띠에 백랍 접시, 놋쇠 모자 고리 셋. 여러 칸을 잇는다.',
    build: () => {
      const g = grp(); const W = 2.0, H = 2.4, col = 0x3e2c1c;
      g.add(B(W, H, 0.02, col, 0, H / 2, 0.01, { t: 0.003 }));
      for (let i = 0; i < 3; i++) { const x = -W / 2 + W / 6 + i * W / 3; g.add(B(W / 3 - 0.12, 0.6, 0.015, 0x4a3422, x, 0.45, 0.025, { t: 0.002 })); g.add(B(W / 3 - 0.12, 1.1, 0.015, 0x4a3422, x, 1.45, 0.025, { t: 0.002 })); }
      g.add(B(W, 0.06, 0.05, col, 0, 0.85, 0.035, { t: 0.002 }), B(W, 0.05, 0.16, col, 0, H + 0.0, 0.08, { t: 0.003 }));
      [-0.6, 0, 0.6].forEach((x) => { g.add(Y(0.13, 0.13, 0.012, 0x8a8a84, x, H + 0.15, 0.08, { rx: PI / 2 - 0.2, seg: 20 })); g.add(Y(0.008, 0.008, 0.1, C.brass, x, 1.8, 0.07, { rx: PI / 2 - 0.4, seg: 6 }), S(0.014, C.brass, x, 1.82, 0.12)); });
      return g;
    },
  });

  // @@END@@
})();
