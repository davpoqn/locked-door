// 〈그린 저택〉 소품 — 원작: The Greene Murder Case (S. S. Van Dine, 1928). 근거: research/originals/09-greene.md, design/themes/09-greene.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0. 매다는 소품(샹들리에·램프)은 밑면 y=0으로 만들고 설계서의 매다는 높이에 올린다.
(() => {
  const T = G.Toon;
  const ID = '09-greene';
  G.PropLib.theme(ID, { title: '그린 저택', desc: '1928년 뉴욕 동 53번가, 12년 동안 멈춘 고딕 저택 — 침실들, 잠긴 서재, 벽난로 사이의 전용 우편함' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    oak: 0x5a4128, oakL: 0x7a5a38, oakD: 0x3e2c1a, mah: 0x5b2a1c, mahL: 0x7a3a26, mahD: 0x3d1b12,
    walnut: 0x4e3524, pine: 0xcdb98e, pineW: 0xe2dccb, ebony: 0x231c18,
    brass: 0xa8843e, brassD: 0x6e5a2c, gilt: 0xb8923e, iron: 0x2e2e30, steel: 0x4a4a48, nickel: 0x9ea3a6, silver: 0xb9b6ad, bronze: 0x5a4a30, patina: 0x4f6b5a,
    marble: 0xd9d4c8, marbleV: 0xb8b2a4, lime: 0xa7a39a, limeD: 0x8a867e, stone: 0x9a8f80,
    sage: 0x9aa98a, sageD: 0x77866a, gesso: 0xd9d2bf, cream: 0xe8e0c8, linen: 0xece6d6, white: 0xf0ece2,
    pearl: 0xe8e4da, ivory: 0xe6dcc3, lacq: 0x8e2a1e, lacqG: 0xc49a3a, baize: 0x3f5a3a, chintz: 0x6f8a5a,
    amber: 0xc08a3e, beige: 0xd8c8a8, velour: 0x5a2a2e, snow: 0xeef0f2, soot: 0x9a968e, wax: 0xd8cfae, waxS: 0xa89c7c,
    rubber: 0x1e1e1f, leather: 0x241d19, leatherR: 0x5a2c22, paper: 0xe8e0c8, paperY: 0xd9c9a0, ink: 0x1a1a1a,
    teak: 0x6a4428, wicker: 0xc8a96a, wickerD: 0x9a7e48, plush: 0x6e2f2a, green: 0x4f6a48, navy: 0x2f3a52,
  };
  const GLASS = T.mat(0xcfe0e4, { transparent: true, opacity: 0.32, depthWrite: false });
  const CRYSTAL = T.mat(0xeaf2f4, { transparent: true, opacity: 0.55 });
  const MIRROR = T.mat(0xaebcc2, { emissive: 0x1a2226 });
  const DARK = T.mat(0x0c0b0a);

  // ---------- 도우미 ----------
  const grp = (...ps) => { const g = new THREE.Group(); ps.forEach((p) => p && g.add(p)); return g; };
  const add = (g, ...ps) => { ps.forEach((p) => p && g.add(p)); return g; };
  const B = T.box, Y = T.cyl, S = T.ball;
  // 임의 기하 메시(툰 재질 + 외곽선)
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, c && c.isMaterial ? c : (o.mat || T.mat(c)));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.008 : o.t, o.edges === true);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
    return m;
  }
  const lathe = (pts, c, x, y, z, o = {}) => M(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(Math.max(0, a), b)), o.seg || 20), c, x, y, z, o);
  const tor = (r, tube, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(r, tube, o.rs || 8, o.ts || 24, o.arc || PI * 2), c, x, y, z, o);
  const shape = (pts) => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); return s; };
  function ext(shp, depth, c, x, y, z, o = {}) {
    const geo = new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: !!o.bevel, bevelThickness: o.bevel || 0, bevelSize: o.bevel || 0, bevelSegments: 2, steps: 1, curveSegments: o.cs || 12 });
    if (o.center !== false) geo.center();
    return M(geo, c, x, y, z, o);
  }
  const octa = (r, c, x, y, z, o = {}) => M(new THREE.OctahedronGeometry(r), c, x, y, z, Object.assign({ ink: false }, o));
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
  const hex = (c) => '#' + c.toString(16).padStart(6, '0');
  function textLines(x, arr, cx, y0, lh, font, color, align = 'center') {
    x.fillStyle = color; x.font = font; x.textAlign = align; x.textBaseline = 'middle';
    arr.forEach((s, i) => x.fillText(s, cx, y0 + i * lh));
  }
  // 책등 줄(투명 배경 위에 높이가 다른 책등들). w,h 는 m, 텍스처는 그 비율로.
  function spines(k, seed, pal, dusty) {
    return tx('spines-' + k, 256, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      const r = rnd(seed); let px = 0;
      while (px < w) {
        const bw = 6 + Math.floor(r() * 12), bh = h * (0.62 + r() * 0.38);
        const col = pal[Math.floor(r() * pal.length)];
        x.fillStyle = col; x.fillRect(px, h - bh, bw - 1, bh);
        x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(px + bw - 2, h - bh, 1, bh);
        x.fillStyle = r() > 0.4 ? 'rgba(200,170,90,.75)' : 'rgba(20,15,10,.5)';
        x.fillRect(px + 1, h - bh + 6, bw - 3, 2); x.fillRect(px + 1, h - 12, bw - 3, 2);
        if (r() > 0.5) { x.fillStyle = 'rgba(25,18,12,.7)'; x.fillRect(px + 1, h - bh + 14, bw - 3, 7); }
        if (dusty) { x.fillStyle = 'rgba(160,152,138,.38)'; x.fillRect(px, h - bh, bw - 1, bh); }
        px += bw + (r() > 0.93 ? 8 : 0);
      }
    });
  }
  const PAL_LIB = ['#4a2a22', '#5a3a26', '#2f3a2c', '#3a2a3a', '#6a5232', '#7a6a4a', '#2a2a30', '#5e2a22', '#80704e'];
  const PAL_REX = ['#3c4a5a', '#7a2a24', '#c8b48a', '#2f4a3a', '#a8946e', '#5a4a3a', '#d8d0b8', '#4a3a5a'];
  // 서 있는 책 한 권(책등이 +z). th 두께(x), ht 높이(y), dp 깊이(z)
  function book(th, ht, dp, col, spineTex, x = 0, y = 0, z = 0, o = {}) {
    const g = grp(B(th, ht, dp, col, 0, ht / 2, 0, { t: 0.003 }));
    g.add(B(th - 0.004, ht - 0.01, 0.006, C.paperY, 0, ht / 2, -dp / 2 + 0.002, { ink: false }));
    if (spineTex) g.add(plane(th * 0.96, ht * 0.97, tmat('sp-' + spineTex.uuid, spineTex), 0, ht / 2, dp / 2 + 0.0015));
    g.position.set(x, y, z); if (o.rz) g.rotation.z = o.rz; if (o.ry) g.rotation.y = o.ry;
    return g;
  }
  // 책등 글자 텍스처(세로 책등, 위에서 아래로 줄)
  function spineTex(k, bg, fg, lines, band) {
    return tx('spine-' + k, 64, 256, (x, w, h) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, 0, 4, h); x.fillRect(w - 4, 0, 4, h);
      if (band) { x.fillStyle = band; x.fillRect(6, 40, w - 12, 90); }
      x.fillStyle = fg; x.fillRect(6, 14, w - 12, 3); x.fillRect(6, h - 18, w - 12, 3);
      lines.forEach(([s, size, yy]) => { x.font = `bold ${size}px serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, yy); });
    });
  }

  // =====================================================================
  // 방 0. 중앙 대리석 계단과 복도
  // =====================================================================
  R('marble-stair-flight', {
    name: '대리석 중앙계단(한 판)', room: '계단과 복도', kind: 'floor', size: [1.98, 3.17, 3.68],
    desc: '원작 III: 넓은 대리석 계단이 팔기에르 조각상을 돌아 오른다. 한 판 12단(챌판 0.183, 디딤판 0.29, 폭 1.8m), 마호가니 손잡이와 대리석 난간동자, 아래 끝 대리석 기둥. 앞면(+z)이 맨 아랫단이고 −z로 올라간다. 상태: o.wet 이면 11/11 밤의 젖은 덧신 자국(VIII)이 디딤판에 남는다.',
    build: (o = {}) => {
      const g = grp(); const n = 12, rise = 0.183, run = 0.29, L = n * run, W = 1.6;
      for (let i = 0; i < n; i++) {
        const top = (i + 1) * rise, zc = L / 2 - run / 2 - i * run;
        g.add(B(W, top, run, C.marble, 0, top / 2, zc, { t: 0.006 }));
        g.add(B(W + 0.02, 0.03, 0.04, C.marbleV, 0, top - 0.015, zc + run / 2 - 0.01, { t: 0.004 }));
      }
      const ang = Math.atan2(n * rise, L), len = Math.hypot(n * rise, L);
      [-1, 1].forEach((s) => {
        const sx = s * (W / 2 + 0.06);
        // 옆판(경사 띠)
        g.add(B(0.12, 0.3, len, C.marbleV, sx, n * rise / 2 + 0.135, 0, { rx: ang, t: 0.006 }));
        // 난간동자: 디딤판마다 하나
        for (let i = 0; i < n; i++) {
          const top = (i + 1) * rise, zc = L / 2 - run / 2 - i * run;
          g.add(lathe([[0.03, 0], [0.045, 0.06], [0.028, 0.16], [0.05, 0.42], [0.03, 0.66], [0.04, 0.72], [0.03, 0.78]], C.marble, sx, top, zc, { seg: 10 }));
        }
        g.add(B(0.07, 0.07, len + 0.1, C.mah, sx, n * rise / 2 + 0.8, -0.03, { rx: ang, t: 0.006 }));
        // 아래 끝 기둥(뉴얼)
        g.add(B(0.2, 1.0, 0.2, C.marble, sx, 0.5 + rise, L / 2 - run / 2, { t: 0.008 }));
        g.add(B(0.25, 0.06, 0.25, C.marbleV, sx, 1.03 + rise, L / 2 - run / 2, { t: 0.006 }));
        g.add(S(0.07, C.marble, sx, 1.14 + rise, L / 2 - run / 2));
      });
      if (o.wet) {
        for (let i = 1; i < n; i += 1) {
          const top = (i + 1) * rise, zc = L / 2 - run / 2 - i * run;
          g.add(Y(0.05, 0.05, 0.003, 0x76716a, (i % 2 ? 0.18 : -0.12), top + 0.002, zc, { ink: false, s: [1, 1, 2.6] }));
        }
      }
      return g;
    },
  });

  R('falguiere-statue', {
    name: '팔기에르의 대리석 조각상', room: '계단과 복도', kind: 'floor', size: [0.8, 2.58, 0.8],
    desc: '원작 III: 계단이 돌아 오르는 대리석 조각상("a Falguière figure, I think"). 고증 추정: 19세기 말 프랑스 살롱 조각풍의 등신대보다 조금 작은 여인상(1.5m)을 받침대(1.05m) 위에. 누렇게 바랜 카라라 대리석.',
    build: () => {
      const g = grp();
      g.add(B(0.8, 0.12, 0.8, C.marbleV, 0, 0.06, 0, { t: 0.008 }));
      g.add(B(0.62, 0.78, 0.62, C.marble, 0, 0.51, 0, { t: 0.008 }));
      g.add(B(0.74, 0.1, 0.74, C.marbleV, 0, 0.95, 0, { t: 0.008 }));
      g.add(Y(0.26, 0.28, 0.06, C.marble, 0, 1.03, 0));
      const m = C.marble, b = 1.06;
      g.add(lathe([[0.2, 0], [0.19, 0.25], [0.15, 0.55], [0.12, 0.72]], m, 0, b, 0.0, { seg: 16 })); // 옷자락
      g.add(lathe([[0.12, 0], [0.14, 0.12], [0.13, 0.3], [0.15, 0.42], [0.06, 0.52], [0.05, 0.56]], m, 0, b + 0.72, 0, { seg: 16 })); // 상체
      g.add(S(0.1, m, 0, b + 1.38, 0.01, { s: [0.9, 1.1, 1] })); // 머리
      g.add(S(0.075, m, 0, b + 1.44, -0.06)); // 틀어 올린 머리
      g.add(Y(0.035, 0.03, 0.5, m, -0.17, b + 1.3, 0.02, { rz: -0.5 })); // 들어 올린 팔
      g.add(Y(0.03, 0.035, 0.46, m, 0.17, b + 0.92, 0.04, { rz: 0.25 }));
      g.add(B(0.06, 0.3, 0.12, m, 0.05, b + 0.06, 0.16, { rx: 0.2 })); // 내민 발과 옷자락
      return g;
    },
  });

  R('stairhead-balustrade', {
    name: '계단 머리 뒤쪽 난간', room: '계단과 복도', kind: 'floor', size: [2.98, 1.12, 0.22],
    desc: '원작 XVI: 폰 블론이 왕진 가방을 "against the balustrade at the rear of the main stairs"에 기대 두었다가 약을 도둑맞았다. 2층 계단 구멍 남쪽 가장자리의 마호가니 난간(길이 2.8m, 손잡이 높이 0.95m), 돌림 난간동자 19개, 양 끝 기둥과 공 장식.',
    build: () => {
      const g = grp(); const L = 2.8;
      g.add(B(L + 0.18, 0.14, 0.22, C.mahD, 0, 0.07, 0, { t: 0.006 }));
      for (let i = 0; i < 19; i++) {
        const x = -L / 2 + 0.14 + i * ((L - 0.28) / 18);
        g.add(lathe([[0.022, 0], [0.032, 0.05], [0.018, 0.14], [0.036, 0.42], [0.02, 0.7], [0.026, 0.76], [0.022, 0.8]], C.mah, x, 0.14, 0, { seg: 8 }));
      }
      g.add(B(L, 0.08, 0.1, C.mahL, 0, 0.98, 0, { t: 0.006 }));
      [-1, 1].forEach((s) => {
        g.add(B(0.16, 1.0, 0.16, C.mah, s * (L / 2 + 0.01), 0.5, 0, { t: 0.008 }));
        g.add(B(0.2, 0.05, 0.2, C.mahL, s * (L / 2 + 0.01), 1.02, 0, { t: 0.006 }));
        g.add(S(0.05, C.mahL, s * (L / 2 + 0.01), 1.07, 0));
      });
      return g;
    },
  });

  // 왕진 가방(글래드스턴형): 아래 몸통 + 위 두 턱, 열리면 약병과 약 상자
  R('medical-bag', {
    name: '폰 블론의 왕진 가방', room: '계단과 복도', kind: 'hand', size: [0.43, 0.33, 0.22],
    desc: '원작 XVI: 응급약을 넣고 다니던 의사 가방. 11/30 오전 11시쯤부터 중앙계단 뒤 난간에 기대 놓였고, 그 사이 모르핀 튜브와 스트리크닌 튜브 상자가 사라졌다. 고증 추정: 검은 소가죽 글래드스턴 가방(40×20cm), 놋쇠 틀과 자물쇠. 상태: o.open 이면 위턱이 벌어지고 안의 약병과 빈 칸이 보인다.',
    build: (o = {}) => {
      const g = grp(); const w = 0.4, d = 0.2, bh = 0.16;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(S(0.008, C.brass, sx * 0.17, 0.008, sz * 0.08, { ink: false })));
      g.add(B(w, bh, d, C.leather, 0, 0.012 + bh / 2, 0, { t: 0.004 }));
      g.add(B(w + 0.006, 0.012, d + 0.006, C.leather, 0, 0.018, 0, { t: 0.003 }));
      const top = 0.012 + bh;
      const ang = o.open ? 1.0 : -0.38;
      [-1, 1].forEach((s) => {
        const jaw = grp(B(w, 0.11, 0.01, C.leather, 0, 0.055, 0, { t: 0.003 }), B(w + 0.004, 0.008, 0.014, C.brass, 0, 0.11, 0, { t: 0.002 }));
        jaw.position.set(0, top, s * (d / 2 - 0.005)); jaw.rotation.x = s * ang; g.add(jaw);
      });
      g.add(B(w + 0.006, 0.01, d + 0.008, C.brass, 0, top, 0, { t: 0.002 }));
      if (!o.open) {
        [-1, 1].forEach((s) => g.add(ext(shape([[-0.1, 0], [0.1, 0], [0.06, 0.1], [-0.06, 0.1]]), 0.006, C.leather, s * (w / 2 - 0.003), top + 0.05, 0, { ry: PI / 2 })));
        g.add(tor(0.06, 0.011, C.leather, 0, top + 0.105, 0, { arc: PI }));
        g.add(B(0.05, 0.025, 0.012, C.brass, 0, top + 0.095, d / 2 - 0.02, { t: 0.002 }));
      } else {
        [[-0.12, 0x6a4a2a], [-0.07, 0x2f4a6a], [0.1, 0x6a4a2a], [0.15, 0xe8e4da]].forEach(([x, c]) => g.add(Y(0.016, 0.016, 0.1, c, x, top, -0.04, { ink: false })));
        g.add(B(0.07, 0.03, 0.05, C.cream, 0.02, top - 0.01, 0.03, { t: 0.002 }));
        g.add(B(0.08, 0.004, 0.06, 0x3a2a20, -0.03, top - 0.04, 0.04, { ink: false })); // 빈 칸 자리
      }
      return g;
    },
  });

  R('poison-tubes', {
    name: '사라진 약 튜브와 상자', room: '계단과 복도', kind: 'hand', size: [0.13, 0.024, 0.07],
    desc: '원작 XVI: 왕진 가방에서 사라진 수용성 모르핀 정제 유리 튜브와 스트리크닌 튜브 4개가 든 파크-데이비스 상자. 라벨에는 약 이름만 적고 용량은 적지 않는다(설계서 0절). 상태: o.empty 이면 상자가 비어 있다(찾았을 때).',
    build: (o = {}) => {
      const g = grp();
      const lab = tx('pd-box', 128, 96, (x, w, h) => {
        x.fillStyle = '#e9e2cc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a24'; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8);
        textLines(x, ['PARKE, DAVIS & CO.', 'HYPODERMIC', 'TABLETS', 'STRYCHNINE'], w / 2, 18, 20, 'bold 13px serif', '#2a2420');
      });
      const tl = tx('pd-tube', 128, 32, (x, w, h) => { x.fillStyle = '#f0ead8'; x.fillRect(0, 0, w, h); textLines(x, ['MORPHINE'], w / 2, h / 2, 0, 'bold 18px serif', '#2a2420'); });
      g.add(B(0.07, 0.02, 0.05, 0xd8cfb6, 0.025, 0.01, 0, { t: 0.002 }));
      g.add(flat(0.066, 0.046, tmat('pd-box', lab), 0.025, 0.0205, 0));
      if (!o.empty) for (let i = 0; i < 4; i++) g.add(Y(0.005, 0.005, 0.064, 0xd8e4e6, 0.025 - 0.015 + i * 0.01, 0.024, 0, { rx: PI / 2, ink: false, seg: 8 }));
      const tube = grp(M(new THREE.CylinderGeometry(0.0065, 0.0065, 0.06, 10), GLASS, 0, 0, 0, { ink: false }), Y(0.0068, 0.0068, 0.01, 0xa07a4a, 0.035, 0, 0, { rz: PI / 2, seg: 10 }));
      tube.children[0].rotation.z = PI / 2;
      tube.add(plane(0.03, 0.0095, tmat('pd-tube', tl), 0, 0, 0.0068));
      tube.position.set(-0.04, 0.0068, 0.012); g.add(tube);
      return g;
    },
  });

  R('baize-door', {
    name: '하인 계단의 녹색 베이즈 스윙 문', room: '계단과 복도', kind: 'wall', size: [1.08, 2.3, 0.1],
    desc: '원작 III: "A thin, swinging baize door hid the servants\' stairwell at the rear" — 소리를 거의 막지 못한다. 고증 추정: 녹색 베이즈 천을 씌우고 놋쇠 징 두 줄로 고정한 양방향 스윙 문(0.9×2.18m), 놋쇠 밀판과 차는 판. 상태: o.open(0~1) 만큼 방 쪽으로 밀려 열린다.',
    build: (o = {}) => {
      const g = grp(); const dw = 0.9, dh = 2.18;
      g.add(B(0.09, dh + 0.1, 0.1, C.oak, -dw / 2 - 0.045, (dh + 0.1) / 2, 0.05, { t: 0.006 }));
      g.add(B(0.09, dh + 0.1, 0.1, C.oak, dw / 2 + 0.045, (dh + 0.1) / 2, 0.05, { t: 0.006 }));
      g.add(B(dw + 0.18, 0.12, 0.1, C.oak, 0, dh + 0.06, 0.05, { t: 0.006 }));
      const baize = tx('baize', 128, 256, (x, w, h) => {
        x.fillStyle = '#3f5a3a'; x.fillRect(0, 0, w, h);
        x.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 400; i++) x.fillRect((i * 37) % w, (i * 91) % h, 2, 2);
        x.fillStyle = '#c9a24a';
        [[8, 8, w - 16, h - 16], [20, 20, w - 40, h - 40]].forEach(([a, b, c, d]) => {
          for (let t = 0; t <= c; t += 7) { x.beginPath(); x.arc(a + t, b, 2, 0, 7); x.arc(a + t, b + d, 2, 0, 7); x.fill(); }
          for (let t = 0; t <= d; t += 7) { x.beginPath(); x.arc(a, b + t, 2, 0, 7); x.fill(); x.beginPath(); x.arc(a + c, b + t, 2, 0, 7); x.fill(); }
        });
      });
      const leaf = grp(B(dw - 0.01, dh - 0.02, 0.045, C.baize, dw / 2, dh / 2, 0, { t: 0.004 }));
      leaf.add(plane(dw - 0.02, dh - 0.03, tmat('baize', baize), dw / 2, dh / 2, 0.0235));
      leaf.add(B(0.1, 0.32, 0.006, C.brass, dw - 0.12, 1.15, 0.027, { t: 0.002 }));
      leaf.add(B(dw - 0.08, 0.16, 0.004, C.brass, dw / 2, 0.1, 0.025, { t: 0.002 }));
      leaf.position.set(-dw / 2, 0, 0.05); leaf.rotation.y = -(o.open || 0) * 1.2; g.add(leaf);
      [0.25, 1.9].forEach((y) => g.add(B(0.03, 0.12, 0.05, C.brassD, -dw / 2 + 0.005, y, 0.05, { t: 0.002 })));
      return g;
    },
  });

  // 위아래 미닫이 창 한 짝(창틀·유리·창살). 등 z=0, 안쪽 면 z≈0.07
  function sashWindow(w, h, opts = {}) {
    const g = grp(); const fr = C[opts.frame || 'oak'] || opts.frame, sh = h / 2, lift = opts.lift || 0, m = opts.muntins;
    const sash = (y0, z) => {
      const s = grp();
      s.add(B(w, 0.05, 0.035, fr, 0, 0.025, 0, { t: 0.003 }), B(w, 0.05, 0.035, fr, 0, sh - 0.025, 0, { t: 0.003 }));
      s.add(B(0.05, sh, 0.035, fr, -w / 2 + 0.025, sh / 2, 0, { t: 0.003 }), B(0.05, sh, 0.035, fr, w / 2 - 0.025, sh / 2, 0, { t: 0.003 }));
      if (m) s.add(B(0.022, sh - 0.08, 0.025, fr, 0, sh / 2, 0, { t: 0.002 }));
      s.add(M(new THREE.PlaneGeometry(w - 0.08, sh - 0.08), GLASS, 0, sh / 2, 0, { ink: false }));
      s.position.set(0, y0, z); return s;
    };
    g.add(sash(sh, 0.03));
    const low = sash(lift, 0.07); g.add(low);
    low.add(B(0.07, 0.012, 0.03, C.brass, 0, sh - 0.01, 0.02, { t: 0.002 }));
    [-1, 1].forEach((s) => low.add(B(0.02, 0.025, 0.02, C.brass, s * w * 0.3, 0.06, 0.025, { t: 0.002 })));
    return g;
  }

  R('hall-triple-window', {
    name: '2층 복도 앞쪽의 큰 창 3개', room: '계단과 복도', kind: 'wall', size: [3.68, 2.88, 0.2],
    desc: '원작 III: "three large close-set windows looked out over the bare trees". 각 창 1.0×2.5m, 사이 기둥 0.2m, 창턱 높이 0.6m. 위아래 미닫이 내리닫이 창(1-over-1), 참나무 창틀과 창턱.',
    build: () => {
      const g = grp(); const w = 1.0, h = 2.5, y0 = 0.6;
      for (let i = 0; i < 3; i++) {
        const win = sashWindow(w, h, { frame: 'oak' }); win.position.set((i - 1) * 1.2, y0, 0); g.add(win);
      }
      [-1.7, -0.6, 0.6, 1.7].forEach((x, i) => g.add(B(i === 0 || i === 3 ? 0.14 : 0.2, h + 0.06, 0.12, C.oak, x + (i === 0 ? -0.03 : i === 3 ? 0.03 : 0), y0 + h / 2, 0.06, { t: 0.006 })));
      g.add(B(3.68, 0.16, 0.14, C.oak, 0, y0 + h + 0.1, 0.07, { t: 0.006 }));
      g.add(B(3.6, 0.05, 0.2, C.oakL, 0, y0 - 0.02, 0.1, { t: 0.006 }));
      g.add(B(3.5, 0.18, 0.04, C.oak, 0, y0 - 0.14, 0.02, { t: 0.004 }));
      return g;
    },
  });

  R('flemish-hall-table', {
    name: '삼뱅파 플랑드르 조각 테이블', room: '계단과 복도', kind: 'floor', size: [1.66, 0.8, 0.86],
    desc: '원작 III: 중앙 홀에 마주 보는 "Sambin" 양식 플랑드르 조각 테이블 2개. 위에 은제 우편함(pyx)을 둔다. 고증 추정: 짙은 호두나무, 1.6×0.8m, 멜론 모양 굵은 돌림 다리 4개, H자 버팀대, 조각한 프리즈.',
    build: () => {
      const g = grp(); const w = 1.6, d = 0.8;
      g.add(B(w + 0.06, 0.06, d + 0.06, C.walnut, 0, 0.77, 0, { t: 0.008 }));
      g.add(B(w - 0.04, 0.12, d - 0.04, C.oakD, 0, 0.68, 0, { t: 0.006 }));
      const fr = tx('gadroon', 256, 32, (x, w2, h) => { x.fillStyle = '#3e2c1a'; x.fillRect(0, 0, w2, h); for (let i = 0; i < w2; i += 12) { x.fillStyle = '#5a4128'; x.beginPath(); x.ellipse(i + 6, h / 2, 5, 13, 0, 0, 7); x.fill(); } });
      g.add(plane(w - 0.06, 0.1, tmat('gadroon', fr), 0, 0.68, d / 2 - 0.018));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        g.add(lathe([[0.04, 0], [0.06, 0.04], [0.035, 0.1], [0.045, 0.16], [0.11, 0.32], [0.1, 0.42], [0.045, 0.5], [0.05, 0.58], [0.04, 0.62]], C.walnut, sx * (w / 2 - 0.12), 0.0, sz * (d / 2 - 0.1), { seg: 14 }));
      });
      [-1, 1].forEach((sz) => g.add(B(w - 0.24, 0.05, 0.06, C.walnut, 0, 0.08, sz * (d / 2 - 0.1), { t: 0.004 })));
      g.add(B(0.06, 0.05, d - 0.2, C.walnut, 0, 0.08, 0, { t: 0.004 }));
      return g;
    },
  });

  R('silver-pyx', {
    name: '은제 발송용 우편함(pyx)', room: '계단과 복도', kind: 'hand', size: [0.19, 0.17, 0.19],
    desc: '원작 XIV: "the little silver pyx for outgoing mail on the table in the lower hall" — 히스가 "전용 우편함"인 줄 알고 뒤졌지만 비어 있었다(레드 헤링). 고증 추정: 지름 18cm 둥근 은 상자, 공 모양 다리 3개, 둥근 뚜껑에 편지 투입구와 솔방울 꼭지, 검게 산화된 홈. 상태: o.open 이면 뚜껑이 젖혀진다.',
    build: (o = {}) => {
      const g = grp();
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; g.add(S(0.012, C.silver, Math.cos(a) * 0.07, 0.012, Math.sin(a) * 0.07)); }
      g.add(lathe([[0, 0.02], [0.085, 0.02], [0.09, 0.03], [0.088, 0.09], [0.093, 0.1], [0.0, 0.1]], C.silver, 0, 0, 0, { seg: 24 }));
      g.add(tor(0.089, 0.004, 0x8a877e, 0, 0.06, 0, { rx: PI / 2, ts: 32 }));
      const lid = grp(lathe([[0.094, 0], [0.09, 0.012], [0.07, 0.035], [0.03, 0.052], [0.0, 0.055]], C.silver, 0, 0, 0, { seg: 24 }));
      lid.add(B(0.06, 0.006, 0.01, 0x3a3a38, 0, 0.05, 0.02, { ink: false, rx: -0.35 }));
      lid.add(lathe([[0.012, 0], [0.016, 0.01], [0.006, 0.02], [0, 0.022]], C.silver, 0, 0.054, 0, { seg: 12 }));
      if (o.open) { lid.position.set(0, 0, 0.09); const p = grp(lid); p.position.set(0, 0.1, -0.09); p.rotation.x = -1.8; g.add(p); }
      else { lid.position.set(0, 0.1, 0); g.add(lid); }
      g.add(B(0.02, 0.012, 0.012, C.silver, 0, 0.1, -0.09, { t: 0.002 }));
      return g;
    },
  });

  // 두 점을 잇는 막대
  const UP = new THREE.Vector3(0, 1, 0);
  function rod(a, b, r, c, o = {}) {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), len = d.length();
    const m = M(new THREE.CylinderGeometry(r, o.r2 === undefined ? r : o.r2, len, o.seg || 8), c, 0, 0, 0, Object.assign({ t: 0.003 }, o));
    m.position.copy(va.add(vb).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(UP, d.normalize());
    return m;
  }
  const BULB_ON = T.mat(0xfff0c0, { emissive: 0xffc860 });
  const BULB_OFF = T.mat(0xe6e2d6);

  // =====================================================================
  // 방 1. 줄리아의 방
  // =====================================================================
  R('julia-armoire', {
    name: '줄리아 방의 장식 장롱(숨은 스위치 앞)', room: '줄리아의 방', kind: 'floor', size: [1.66, 2.45, 0.68],
    desc: '원작 III: 스위치는 "Behind the end of that cabinet" — 문 옆 "a highly elaborated armoire" 끝 뒤에 숨어 외부인은 찾을 수 없다. 고증 추정: 루이 16세(마리 앙투아네트 시대)풍 회백 칠·금박 장롱 1.6×2.45×0.62m, 팽이 모양 다리, 세로 홈 기둥, 세이지그린 새틴을 댄 문 판, 꽃바구니 조각 꼭대기. 상태: o.open 이면 두 문이 열리고 리넨 선반이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.6, D = 0.62;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0.03, 0], [0.05, 0.03], [0.045, 0.08], [0.06, 0.12]], C.gesso, sx * (W / 2 - 0.08), 0, sz * (D / 2 - 0.07), { seg: 12 })));
      g.add(B(W, 0.14, D, C.gesso, 0, 0.19, 0, { t: 0.008 }));
      g.add(B(W - 0.08, 1.95, D - 0.06, C.gesso, 0, 1.235, -0.02, { t: 0.008 }));
      g.add(B(W - 0.04, 0.1, D - 0.02, C.gesso, 0, 2.16, 0, { t: 0.006 }));
      g.add(B(W + 0.06, 0.1, D + 0.06, C.gesso, 0, 2.26, 0, { t: 0.008 }));
      g.add(B(W + 0.07, 0.02, D + 0.07, C.gilt, 0, 2.2, 0, { t: 0.003 }));
      g.add(ext(shape([[-0.32, 0], [0.32, 0], [0.22, 0.06], [0.1, 0.08], [0.05, 0.14], [-0.05, 0.14], [-0.1, 0.08], [-0.22, 0.06]]), 0.04, C.gilt, 0, 2.38, D / 2 - 0.02));
      [-1, 1].forEach((s) => {
        g.add(B(0.06, 1.9, 0.03, C.gesso, s * (W / 2 - 0.05), 1.24, D / 2 - 0.02, { t: 0.004 }));
        g.add(B(0.012, 1.8, 0.01, C.gilt, s * (W / 2 - 0.05), 1.24, D / 2 - 0.001, { ink: false }));
      });
      const doors = [];
      [-1, 1].forEach((s) => {
        const dw = 0.68, dh = 1.8, leaf = grp();
        leaf.add(B(dw, dh, 0.03, C.gesso, -s * dw / 2, 0, 0, { t: 0.004 }));
        leaf.add(B(dw - 0.16, dh - 0.22, 0.012, C.sage, -s * dw / 2, 0, 0.018, { t: 0.003 }));
        [[0, dh / 2 - 0.1, dw - 0.14, 0.02], [0, -dh / 2 + 0.1, dw - 0.14, 0.02]].forEach(([x, y, w2, h2]) => leaf.add(B(w2, h2, 0.016, C.gilt, -s * dw / 2 + x, y, 0.02, { t: 0.002 })));
        [-1, 1].forEach((e) => leaf.add(B(0.02, dh - 0.2, 0.016, C.gilt, -s * dw / 2 + e * (dw / 2 - 0.07), 0, 0.02, { t: 0.002 })));
        leaf.position.set(s * 0.69, 1.24, D / 2 - 0.035);
        leaf.rotation.y = o.open ? s * 1.9 : 0;
        g.add(leaf); doors.push(leaf);
      });
      doors[1].add(B(0.03, 0.07, 0.008, C.gilt, -0.64, 0.02, 0.02, { t: 0.002 }));
      if (o.open) {
        [0.6, 1.1, 1.6].forEach((y, i) => {
          g.add(B(W - 0.14, 0.025, D - 0.12, C.pineW, 0, y, -0.02, { t: 0.003 }));
          for (let k = 0; k < 3; k++) g.add(B(0.36, 0.12 - (i + k) % 2 * 0.03, 0.34, k % 2 ? C.linen : C.white, -0.45 + k * 0.45, y + 0.075, -0.04, { t: 0.003 }));
        });
      }
      return g;
    },
  });

  R('push-button-switch', {
    name: '푸시버튼 전등 스위치', room: '줄리아의 방', kind: 'wall', size: [0.07, 0.115, 0.016],
    desc: '원작 III·VI·VIII: 방마다 문 옆 스위치(줄리아 방만 장롱 끝 뒤에 숨어 있다). 고증 추정: 1910~20년대 놋쇠 판 푸시버튼 스위치, 위 자개 단추 = 켜기, 아래 검은 단추 = 끄기. 판 중심 높이 1.3m. 상태: o.on 이면 켜기 단추가 눌려 들어가 있다.',
    build: (o = {}) => {
      const g = grp(B(0.07, 0.115, 0.006, C.brass, 0, 1.3, 0.003, { t: 0.002 }));
      g.add(B(0.05, 0.09, 0.002, C.brassD, 0, 1.3, 0.0065, { ink: false }));
      g.add(Y(0.009, 0.009, 0.01, C.pearl, 0, 1.322, 0.006 + (o.on ? 0.001 : 0.005), { rx: PI / 2, t: 0.002, seg: 14 }));
      g.add(Y(0.009, 0.009, 0.01, C.ink, 0, 1.278, 0.006 + (o.on ? 0.005 : 0.001), { rx: PI / 2, t: 0.002, seg: 14 }));
      [1.35, 1.25].forEach((y) => g.add(S(0.004, C.brassD, 0, y, 0.006, { ink: false })));
      return g;
    },
  });

  R('julia-canopy-bed', {
    name: '단 위의 캐노피 침대', room: '줄리아의 방', kind: 'floor', size: [2.4, 2.92, 2.6],
    desc: '원작 III: "Opposite to the door was a canopied bedstead on a dais" — 세이지그린 새틴의 마리 앙투아네트 시대 가구, 자수 놓은 리넨. 고증 추정: 단 2.4×0.18×2.6m, 더블 침대 1.4×2.0m, 가는 세로 홈 기둥 4개 위 금박 테스터(높이 2.63m)와 휘장, 묶은 커튼. 머리판이 −z. 상태: o.stained 이면 이불에 마른 핏자국(기본 끔, 설계서 0절).',
    build: (o = {}) => {
      const g = grp(); const dh = 0.18;
      g.add(B(2.4, dh, 2.6, C.sageD, 0, dh / 2, 0, { t: 0.008 }));
      g.add(B(2.42, 0.03, 2.62, C.gilt, 0, dh - 0.015, 0, { t: 0.003 }));
      const bz = -0.28, bw = 1.45, bl = 2.05, z0 = bz - bl / 2, z1 = bz + bl / 2, top = dh + 2.45;
      [[-1, z0], [1, z0], [-1, z1], [1, z1]].forEach(([s, z]) => {
        g.add(Y(0.03, 0.04, 2.45, C.gesso, s * bw / 2, dh + 1.225, z, { seg: 12 }));
        g.add(lathe([[0.03, 0], [0.05, 0.04], [0.03, 0.08]], C.gilt, s * bw / 2, dh + 0.25, z, { seg: 12 }));
      });
      g.add(B(bw - 0.06, 1.0, 0.06, C.gesso, 0, dh + 0.85, z0, { t: 0.006 }));
      g.add(B(bw - 0.22, 0.8, 0.02, C.sage, 0, dh + 0.85, z0 + 0.035, { t: 0.003 }));
      g.add(B(bw - 0.06, 0.48, 0.05, C.gesso, 0, dh + 0.5, z1, { t: 0.006 }));
      g.add(B(bw - 0.22, 0.32, 0.02, C.sage, 0, dh + 0.5, z1 + 0.03, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.16, bl, C.gesso, s * (bw / 2 - 0.02), dh + 0.33, bz, { t: 0.004 })));
      g.add(B(bw - 0.08, 0.24, bl - 0.08, C.white, 0, dh + 0.53, bz, { t: 0.004 }));
      const emb = tx('julia-linen', 128, 128, (x, w, h) => {
        x.fillStyle = '#efe9da'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c9c0a8'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { x.fillStyle = '#d8cfb8'; x.beginPath(); x.arc(18 + i * 19, 18 + j * 19, 4, 0, 7); x.fill(); }
      });
      g.add(B(bw + 0.02, 0.03, bl - 0.45, C.linen, 0, dh + 0.665, bz + 0.2, { t: 0.003 }));
      g.add(flat(bw - 0.04, bl - 0.5, tmat('julia-linen', emb), 0, dh + 0.682, bz + 0.2));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.28, bl - 0.45, C.linen, s * (bw / 2 + 0.01), dh + 0.53, bz + 0.2, { t: 0.002 })));
      [-0.33, 0.33].forEach((x) => g.add(B(0.6, 0.14, 0.38, C.white, x, dh + 0.72, z0 + 0.28, { t: 0.004, rx: -0.35 })));
      if (o.stained) [[0.05, 0.35, 0.09], [-0.12, 0.25, 0.06], [0.16, 0.48, 0.05]].forEach(([x, zz, r]) => g.add(Y(r, r, 0.004, 0x5a2a22, x, dh + 0.686, z0 + zz + 0.4, { ink: false, s: [1, 1, 1.4] })));
      // 테스터(캐노피)
      g.add(B(bw + 0.14, 0.12, bl + 0.14, C.gesso, 0, top + 0.06, bz, { t: 0.006 }));
      g.add(B(bw + 0.16, 0.025, bl + 0.16, C.gilt, 0, top + 0.012, bz, { t: 0.003 }));
      g.add(B(bw + 0.1, 0.3, 0.02, C.sage, 0, top - 0.15, z1 + 0.06, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.3, bl + 0.1, C.sage, s * (bw / 2 + 0.06), top - 0.15, bz, { t: 0.003 })));
      g.add(ext(shape([[-0.25, 0], [0.25, 0], [0.12, 0.08], [0.04, 0.17], [-0.04, 0.17], [-0.12, 0.08]]), 0.04, C.gilt, 0, top + 0.205, z1 + 0.05));
      [[-1, z0 + 0.12], [1, z0 + 0.12], [-1, z1 - 0.08], [1, z1 - 0.08]].forEach(([s, z]) => {
        g.add(B(0.26, 1.2, 0.05, C.sage, s * (bw / 2 + 0.04), top - 0.9, z, { t: 0.004 }));
        g.add(B(0.1, 0.95, 0.06, C.sage, s * (bw / 2 + 0.06), dh + 1.1, z, { t: 0.004 }));
        g.add(B(0.12, 0.04, 0.08, C.gilt, s * (bw / 2 + 0.06), dh + 1.6, z, { t: 0.002 }));
      });
      return g;
    },
  });

  // 샹들리에: style 'crystal'(줄리아) | 'cut'(체스터). 밑면 y=0, 맨 위가 천장
  function chandelier(style, o) {
    const g = grp(); const lit = o.lit !== false;
    const H = style === 'crystal' ? 1.05 : 0.95, n = style === 'crystal' ? 6 : 5, rad = style === 'crystal' ? 0.3 : 0.32;
    const metal = style === 'crystal' ? C.gilt : C.brass;
    g.add(Y(0.09, 0.07, 0.04, metal, 0, H - 0.02, 0));
    g.add(Y(0.008, 0.008, 0.4, metal, 0, H - 0.24, 0, { seg: 6 }));
    for (let i = 0; i < 5; i++) g.add(tor(0.014, 0.003, metal, 0, H - 0.08 - i * 0.07, 0, { ry: (i % 2) * PI / 2, ts: 10 }));
    const yb = H - 0.62;
    g.add(lathe([[0.0, 0], [0.05, 0.03], [0.08, 0.1], [0.04, 0.16], [0.03, 0.24], [0.05, 0.28], [0.02, 0.3]], metal, 0, yb - 0.1, 0, { seg: 16 }));
    for (let i = 0; i < n; i++) {
      const a = i * 2 * PI / n, cx = Math.cos(a) * rad, cz = Math.sin(a) * rad;
      if (style === 'crystal') {
        g.add(rod([0, yb + 0.02, 0], [cx * 0.6, yb - 0.04, cz * 0.6], 0.008, metal));
        g.add(rod([cx * 0.6, yb - 0.04, cz * 0.6], [cx, yb + 0.06, cz], 0.008, metal));
        g.add(Y(0.025, 0.018, 0.03, metal, cx, yb + 0.075, cz));
        g.add(Y(0.012, 0.012, 0.08, C.white, cx, yb + 0.13, cz, { seg: 10 }));
        g.add(S(0.016, lit ? BULB_ON : BULB_OFF, cx, yb + 0.19, cz, { ink: false, s: [1, 1.5, 1] }));
        g.add(octa(0.018, CRYSTAL, cx, yb + 0.0, cz, { s: [1, 2.2, 1] }));
        g.add(octa(0.014, CRYSTAL, cx * 0.72, yb - 0.07, cz * 0.72, { s: [1, 2, 1] }));
      } else {
        g.add(rod([0, yb + 0.05, 0], [cx * 0.7, yb + 0.12, cz * 0.7], 0.009, metal));
        g.add(rod([cx * 0.7, yb + 0.12, cz * 0.7], [cx, yb + 0.02, cz], 0.009, metal));
        g.add(Y(0.022, 0.014, 0.03, metal, cx, yb - 0.0, cz));
        g.add(lathe([[0.02, 0.0], [0.05, -0.03], [0.07, -0.1], [0.075, -0.14], [0.065, -0.145]], CRYSTAL, cx, yb - 0.01, cz, { seg: 12, ink: false }));
        g.add(S(0.022, lit ? BULB_ON : BULB_OFF, cx, yb - 0.07, cz, { ink: false }));
      }
    }
    if (style === 'crystal') {
      g.add(tor(rad * 0.75, 0.004, CRYSTAL, 0, yb - 0.07, 0, { rx: PI / 2, ts: 30, ink: false }));
      for (let i = 0; i < 4; i++) g.add(octa(0.03 - i * 0.005, CRYSTAL, 0, yb - 0.16 - i * 0.07, 0, { s: [1, 1.8, 1] }));
      g.add(octa(0.03, CRYSTAL, 0, 0.055, 0, { s: [1, 1.8, 1] }));
    } else {
      g.add(lathe([[0, 0], [0.03, 0.04], [0.02, 0.1], [0.0, 0.12]], metal, 0, yb - 0.2, 0, { seg: 12 }));
    }
    return g;
  }
  R('crystal-chandelier', {
    name: '구식 크리스털 샹들리에', room: '줄리아의 방', kind: 'floor', size: [0.66, 1.05, 0.66],
    desc: '원작 III: "the old-fashioned crystal chandelier" — 사건 밤 켜져 있었다(불을 켠 사람이 스위치 위치를 안다). 고증 추정: 1900년대 전기식 금박 6구 샹들리에, 촛대형 소매와 불꽃 모양 전구, 크리스털 프리즘. 천장고 3.6m 방에서 y=2.55에 매단다. 상태: o.lit(기본 켜짐), o.lit=false 면 꺼짐.',
    build: (o = {}) => chandelier('crystal', o),
  });

  R('marie-antoinette-fauteuil', {
    name: '세이지그린 새틴 안락의자', room: '줄리아의 방', kind: 'floor', size: [0.64, 1.02, 0.6],
    desc: '원작 III: "sage-green satin-upholstered furniture of the Marie Antoinette period". 고증 추정: 루이 16세 메달리옹 등받이 포테유, 회백 칠 틀에 가는 금박, 세로 홈 테이퍼 다리, 좌면 높이 0.45m.',
    build: () => {
      const g = grp(); const w = 0.6, d = 0.52;
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz]) => g.add(Y(0.026, 0.016, 0.38, C.gesso, sx * (w / 2 - 0.04), 0.19, sz * (d / 2 - 0.04), { seg: 12 })));
      g.add(B(w, 0.08, d, C.gesso, 0, 0.42, 0, { t: 0.005 }));
      g.add(B(w - 0.02, 0.012, 0.01, C.gilt, 0, 0.405, d / 2 + 0.001, { ink: false }));
      g.add(B(w - 0.06, 0.07, d - 0.06, C.sage, 0, 0.49, 0.01, { t: 0.004 }));
      const back = grp(tor(0.2, 0.018, C.gesso, 0, 0, 0, { ts: 32, s: [0.85, 1.15, 1] }), M(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 28), C.sage, 0, 0, 0, { rx: PI / 2, s: [0.85, 1, 1.15], t: 0.004 }));
      back.add(ext(shape([[-0.09, 0], [0.09, 0], [0.04, 0.04], [0, 0.06], [-0.04, 0.04]]), 0.025, C.gilt, 0, 0.245, 0.0));
      back.position.set(0, 0.76, -d / 2 + 0.02); back.rotation.x = -0.1; g.add(back);
      [-1, 1].forEach((s) => g.add(B(0.04, 0.2, 0.04, C.gesso, s * 0.12, 0.55, -d / 2 + 0.03, { t: 0.003 })));
      [-1, 1].forEach((s) => {
        g.add(B(0.04, 0.22, 0.04, C.gesso, s * (w / 2 - 0.03), 0.57, d / 2 - 0.06, { t: 0.003 }));
        g.add(B(0.05, 0.04, d - 0.06, C.gesso, s * (w / 2 - 0.03), 0.68, -0.02, { t: 0.003 }));
        g.add(B(0.055, 0.025, 0.24, C.sage, s * (w / 2 - 0.03), 0.71, -0.02, { t: 0.002 }));
      });
      return g;
    },
  });

  // 개어 놓은 숄(손 소품): 바탕 + 무늬 + 둘레 술
  function shawl(k, ground, fringe, drawPattern) {
    const g = grp(); const w = 0.42, d = 0.34;
    g.add(B(w, 0.026, d, ground, 0, 0.014, 0, { t: 0.003 }));
    const pt = tx('shawl-' + k, 256, 208, (x, W, H) => { x.fillStyle = hex(ground); x.fillRect(0, 0, W, H); drawPattern(x, W, H); });
    g.add(flat(w - 0.01, d - 0.01, tmat('shawl-' + k, pt), 0, 0.0275, 0));
    const fr = tx('fringe-' + k, 128, 16, (x, W, H) => { x.clearRect(0, 0, W, H); x.strokeStyle = hex(fringe); x.lineWidth = 1.5; for (let i = 2; i < W; i += 3) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + (i % 7) * 0.4 - 1, H - (i % 5)); x.stroke(); } });
    const fm = amat('fringe-' + k, fr);
    g.add(flat(w, 0.07, fm, 0, 0.003, d / 2 + 0.035), flat(w, 0.07, fm, 0, 0.003, -d / 2 - 0.035, { rz: PI }));
    g.add(flat(d, 0.07, fm, w / 2 + 0.035, 0.003, 0, { rz: -PI / 2 }), flat(d, 0.07, fm, -w / 2 - 0.035, 0.003, 0, { rz: PI / 2 }));
    g.add(B(w * 0.9, 0.012, 0.02, ground, 0, 0.03, -d * 0.18, { t: 0.002 }));
    return g;
  }
  R('spanish-shawl', {
    name: '줄리아의 낡은 스페인 숄', room: '줄리아의 방', kind: 'hand', size: [0.56, 0.036, 0.48],
    desc: '원작 XXI: 에이다는 부용을 마시기 전에 "an old Spanish shawl"을 가지러 줄리아 방에 갔다고 말한다(방치된 부용의 핑계). 고증 추정: 크림색 비단 마닐라 숄에 바랜 장미 자수, 긴 술. 개어 놓은 상태(42×34cm).',
    build: () => shawl('spanish', 0xe6d6b0, 0xd8c8a0, (x, W, H) => {
      const r = rnd(11);
      for (let i = 0; i < 14; i++) {
        const cx = r() * W, cy = r() * H;
        x.fillStyle = 'rgba(70,110,70,.6)'; x.beginPath(); x.ellipse(cx + 10, cy + 6, 9, 4, 0.6, 0, 7); x.fill();
        x.fillStyle = i % 3 ? 'rgba(170,70,70,.75)' : 'rgba(200,140,120,.75)'; x.beginPath(); x.arc(cx, cy, 8 + r() * 6, 0, 7); x.fill();
        x.strokeStyle = 'rgba(110,40,40,.6)'; x.beginPath(); x.arc(cx, cy, 4, 0, 6); x.stroke();
      }
      x.strokeStyle = 'rgba(150,120,80,.5)'; x.lineWidth = 4; x.strokeRect(6, 6, W - 12, H - 12);
    }),
  });

  // =====================================================================
  // 방 2. 에이다의 방 (+ 공용 침대·총·부츠잭)
  // =====================================================================
  // 침대 틀: W 폭, L 길이, hh 머리판 높이, fh 발판 높이, 머리판이 −z
  function bed(o) {
    const g = grp(); const { W, L, hh, fh } = o, wood = o.wood || C.mah, z0 = -L / 2 + 0.03, z1 = L / 2 - 0.03;
    [-1, 1].forEach((s) => {
      g.add(B(0.06, hh, 0.06, wood, s * (W / 2 - 0.03), hh / 2, z0, { t: 0.005 }), S(0.035, wood, s * (W / 2 - 0.03), hh + 0.02, z0));
      g.add(B(0.06, fh, 0.06, wood, s * (W / 2 - 0.03), fh / 2, z1, { t: 0.005 }), S(0.035, wood, s * (W / 2 - 0.03), fh + 0.02, z1));
      g.add(B(0.035, 0.18, L - 0.1, wood, s * (W / 2 - 0.03), 0.32, 0, { t: 0.004 }));
    });
    g.add(B(W - 0.1, hh - 0.42, 0.03, wood, 0, 0.3 + (hh - 0.42) / 2, z0, { t: 0.005 }));
    g.add(B(W, 0.06, 0.07, o.woodL || C.mahL, 0, hh - 0.04, z0, { t: 0.005 }));
    g.add(B(W - 0.1, fh - 0.36, 0.03, wood, 0, 0.26 + (fh - 0.36) / 2, z1, { t: 0.005 }));
    g.add(B(W, 0.05, 0.07, o.woodL || C.mahL, 0, fh - 0.03, z1, { t: 0.005 }));
    g.add(B(W - 0.1, 0.22, L - 0.12, C.linen, 0, 0.5, 0, { t: 0.004 }));
    const cz = 0.18, cl = L - 0.5;
    g.add(B(W - 0.04, 0.025, cl, o.cover, 0, 0.625, cz, { t: 0.003 }));
    [-1, 1].forEach((s) => g.add(B(0.015, 0.26, cl, o.cover, s * (W / 2 - 0.015), 0.5, cz, { t: 0.002 })));
    if (o.coverTex) g.add(flat(W - 0.06, cl - 0.02, o.coverTex, 0, 0.6385, cz));
    g.add(B(W - 0.04, 0.05, 0.3, C.white, 0, 0.635, z0 + 0.36, { t: 0.003 }));
    const np = o.pillows || 1;
    for (let i = 0; i < np; i++) g.add(B((W - 0.16) / np, 0.13, 0.36, C.white, -(W - 0.16) / 2 + (W - 0.16) / np * (i + 0.5), 0.68, z0 + 0.24, { t: 0.004, rx: -0.25 }));
    return g;
  }
  R('ada-mahogany-bed', {
    name: '에이다의 마호가니 1인 침대', room: '에이다의 방', kind: 'floor', size: [1.0, 1.19, 2.0],
    desc: '원작 VI: "a single mahogany bed of simple design", "the blue-figured coverlet". 드레싱룸 문 가까이 남쪽 벽에 머리를 둔다. 11/10 밤 에이다가 회수한 총을 이 침대 속에 숨겼다(XXVI). 고증 추정: 1.0×2.0m, 머리판 1.15m, 공 모양 기둥 장식.',
    build: () => bed({ W: 1.0, L: 2.0, hh: 1.15, fh: 0.75, cover: 0xc9d2dc, pillows: 1, coverTex: tmat('ada-cover', tx('ada-cover', 128, 192, (x, w, h) => {
      x.fillStyle = '#d4dbe2'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) { x.fillStyle = (i + j) % 2 ? '#4a6a9a' : '#6a86b0'; x.beginPath(); x.arc(12 + i * 21, 12 + j * 21, 5, 0, 7); x.fill(); x.fillRect(10 + i * 21, 2 + j * 21, 4, 4); }
      x.strokeStyle = '#3a5a8a'; x.lineWidth = 5; x.strokeRect(4, 4, w - 8, h - 8);
    })) }),
  });

  R('night-table', {
    name: '침대 옆 탁자', room: '에이다의 방', kind: 'floor', size: [0.45, 0.73, 0.38],
    desc: '원작 XX·XXI: 에이다 방 침대 옆 탁자(부용 잔을 놓은 곳)와 그린 부인 방 협탁(시트로카보네이트 병과 잔). 고증 추정: 마호가니 서랍 하나, 아래 선반, 돌림 다리, 0.45×0.73×0.38m. 두 방에 같이 쓴다.',
    build: () => {
      const g = grp(); const w = 0.45, d = 0.38;
      g.add(B(w, 0.025, d, C.mahL, 0, 0.715, 0, { t: 0.004 }));
      g.add(B(w - 0.04, 0.12, d - 0.04, C.mah, 0, 0.64, 0, { t: 0.004 }));
      g.add(B(w - 0.1, 0.08, 0.01, C.mahL, 0, 0.64, d / 2 - 0.015, { t: 0.002 }), S(0.012, C.brass, 0, 0.64, d / 2 - 0.004));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0.016, 0], [0.022, 0.04], [0.014, 0.12], [0.022, 0.3], [0.016, 0.5], [0.02, 0.58]], C.mah, sx * (w / 2 - 0.035), 0, sz * (d / 2 - 0.035), { seg: 10 })));
      g.add(B(w - 0.06, 0.018, d - 0.06, C.mah, 0, 0.18, 0, { t: 0.003 }));
      return g;
    },
  });

  R('ottoman', {
    name: '침대 옆 오토만(발판)', room: '에이다의 방', kind: 'floor', size: [0.5, 0.43, 0.4],
    desc: '원작 XX: "Was there a chair or stool by the bed?" — "An ottoman." 시벨라의 포메라니안이 혼자 침대에 오를 수 있었던 발판. 고증 추정: 바랜 청색 벨벳 0.5×0.42×0.4m, 단추 누빔, 술 장식 치마, 둥근 발.',
    build: () => {
      const g = grp(); const w = 0.5, d = 0.4, v = 0x4a5a7a;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(S(0.03, C.mah, sx * (w / 2 - 0.05), 0.03, sz * (d / 2 - 0.05))));
      g.add(B(w, 0.26, d, v, 0, 0.19, 0, { t: 0.004 }));
      g.add(B(w + 0.01, 0.08, d + 0.01, v, 0, 0.36, 0, { t: 0.004 }));
      g.add(B(w * 0.86, 0.02, d * 0.86, 0x56688a, 0, 0.405, 0, { t: 0.002 }));
      [[-0.12, -0.09], [0.12, -0.09], [-0.12, 0.09], [0.12, 0.09], [0, 0]].forEach(([x, z]) => g.add(S(0.01, 0x2f3a52, x, 0.417, z, { ink: false })));
      g.add(B(w + 0.012, 0.07, d + 0.012, 0x8a7a4a, 0, 0.1, 0, { t: 0.002 }));
      return g;
    },
  });

  R('bell-cord', {
    name: '비단 종 줄과 술', room: '에이다의 방', kind: 'wall', size: [0.1, 2.24, 0.05],
    desc: '원작 XX: 침대 옆 종 줄. "several threads of the silk tassel on the end of the cord had got caught between his teeth" — 에이다가 줄을 당기고 술을 개 이빨에 물렸다. 고증 추정: 천장 아래 놋쇠 받침(3.05m)에서 내려오는 폭 7.5cm 자수 띠, 끝에 비단 술(바닥에서 0.86m). 상태: o.chewed 이면 술 실이 뜯겨 삐져나오고, o.pulled 이면 줄이 앞으로 당겨진 상태.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.09, 0.07, 0.02, C.brass, 0, 3.05, 0.01, { t: 0.002 }), Y(0.006, 0.006, 0.04, C.brass, 0, 3.03, 0.03, { rx: PI / 2 }));
      const hang = grp(); hang.position.set(0, 3.03, 0.04);
      const band = tx('bellband', 32, 512, (x, w, h) => {
        x.fillStyle = '#6a2a2a'; x.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 32) { x.fillStyle = '#c9a24a'; x.beginPath(); x.moveTo(w / 2, y + 4); x.lineTo(w - 5, y + 16); x.lineTo(w / 2, y + 28); x.lineTo(5, y + 16); x.fill(); x.fillStyle = '#3a5a4a'; x.fillRect(w / 2 - 3, y + 13, 6, 6); }
        x.fillStyle = '#c9a24a'; x.fillRect(2, 0, 2, h); x.fillRect(w - 4, 0, 2, h);
      });
      hang.add(B(0.075, 1.9, 0.005, 0x6a2a2a, 0, -0.95, 0, { t: 0.002 }));
      hang.add(plane(0.072, 1.88, tmat('bellband', band), 0, -0.95, 0.003));
      hang.add(B(0.085, 0.04, 0.012, C.brass, 0, -1.92, 0, { t: 0.002 }));
      hang.add(lathe([[0.004, 0], [0.018, -0.01], [0.022, -0.04], [0.012, -0.06]], 0xb8923e, 0, -1.94, 0, { seg: 12 }));
      hang.add(lathe([[0.012, 0], [0.026, -0.02], [0.03, -0.1], [0.034, -0.15], [0.0, -0.152]], 0x8e3a2e, 0, -2.0, 0, { seg: 14 }));
      if (o.chewed) [[-0.02, 0.4], [0.015, -0.5], [0.0, 0.9], [0.025, -0.2]].forEach(([x, a]) => hang.add(B(0.002, 0.07, 0.002, 0x8e3a2e, x, -2.17, 0.01, { rz: a, ink: false })));
      if (o.pulled) hang.rotation.x = -0.12;
      g.add(hang);
      return g;
    },
  });

  R('ada-dressing-table', {
    name: '큰 거울이 달린 화장대', room: '에이다의 방', kind: 'floor', size: [1.1, 1.82, 0.5],
    desc: '원작 VI·XXVI: 창 옆 앞 모서리의 화장대. 첫날 밤 에이다는 이 앞에 쓰러져 있었다("Ada was lying in front of the dressing-table"). 거울과 켜 둔 불은 트릭의 필수 조건이었다(자해 장면은 재현하지 않는다, 설계서 0절). 고증 추정: 셰러턴 리바이벌 마호가니 화장대 1.1×0.76×0.5m, 두 기둥 사이 회전 거울 0.78×0.95m, 은 빗·향수병·분첩 상자. 상태: o.open 이면 가운데 서랍이 열린다.',
    build: (o = {}) => {
      const g = grp(); const w = 1.1, d = 0.5;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(Y(0.022, 0.014, 0.6, C.mah, sx * (w / 2 - 0.04), 0.3, sz * (d / 2 - 0.04), { seg: 8 })));
      g.add(B(w - 0.04, 0.15, d - 0.04, C.mah, 0, 0.675, 0, { t: 0.004 }));
      g.add(B(w, 0.03, d, C.mahL, 0, 0.765, 0, { t: 0.004 }));
      [[-0.37, 0.28], [0, 0.38], [0.37, 0.28]].forEach(([x, dw], i) => {
        const dz = i === 1 && o.open ? 0.25 : 0;
        g.add(B(dw, 0.11, 0.015, C.mahL, x, 0.675, d / 2 - 0.012 + dz, { t: 0.002 }), S(0.011, C.brass, x, 0.675, d / 2 + dz));
        if (dz) g.add(B(dw - 0.02, 0.09, 0.25, C.mah, x, 0.675, d / 2 - 0.13 + dz / 2, { t: 0.002 }));
      });
      [-1, 1].forEach((s) => { g.add(B(0.04, 0.78, 0.04, C.mah, s * 0.43, 1.17, -d / 2 + 0.06, { t: 0.003 }), S(0.025, C.mahL, s * 0.43, 1.585, -d / 2 + 0.06)); });
      const mir = grp(B(0.78, 0.95, 0.03, C.mah, 0, 0, 0, { t: 0.004 }));
      mir.add(M(new THREE.PlaneGeometry(0.7, 0.87), MIRROR, 0, 0, 0.0155, { ink: false }));
      mir.add(ext(shape([[-0.16, 0], [0.16, 0], [0.06, 0.05], [0, 0.07], [-0.06, 0.05]]), 0.025, C.mahL, 0, 0.5, 0));
      mir.position.set(0, 1.25, -d / 2 + 0.06); mir.rotation.x = -0.06; g.add(mir);
      const top = 0.78;
      g.add(B(0.16, 0.025, 0.05, C.silver, -0.3, top + 0.013, 0.05, { t: 0.002 }), B(0.13, 0.012, 0.04, 0xd8cfb8, -0.3, top + 0.03, 0.05, { ink: false }));
      g.add(Y(0.06, 0.06, 0.008, C.silver, 0.12, top + 0.004, 0.09), B(0.025, 0.008, 0.11, C.silver, 0.12, top + 0.004, 0.18));
      [[0.3, 0x9ab0b8], [0.37, 0xc8a8b8]].forEach(([x, c]) => g.add(lathe([[0.022, 0], [0.026, 0.02], [0.024, 0.07], [0.01, 0.085], [0.008, 0.1], [0.014, 0.11], [0, 0.12]], T.mat(c, { transparent: true, opacity: 0.6 }), x, top, -0.02, { seg: 12, ink: false })));
      g.add(Y(0.04, 0.04, 0.04, 0xe8d8d0, 0.22, top + 0.02, -0.08), Y(0.042, 0.042, 0.01, C.silver, 0.22, top + 0.045, -0.08));
      g.add(B(0.1, 0.13, 0.012, C.silver, -0.12, top + 0.065, -0.12, { rx: -0.2, t: 0.002 }));
      return g;
    },
  });

  R('ada-sash-window', {
    name: '발코니 계단을 내려다보는 창', room: '에이다의 방', kind: 'wall', size: [1.8, 2.38, 0.18],
    desc: '원작 XXIV: 스프루트 — 화장대 바로 옆 창이 "Eight or nine inches, sir, I should say. Perhaps a foot." 열려 있었다. 총은 이 창턱을 넘어 발코니 계단 눈더미로 끌려 나갔다(XXVI). 고증 추정: 흰 칠 내리닫이 창 1.0×1.9m(2-over-2), 창턱 높이 0.72m, 놋쇠 걸쇠, 초록 친츠 커튼. 상태: o.open(0~1, true=1피트)만큼 아래 창이 올라가고, o.scratch 이면 창턱 바깥 모서리에 새 패임(게임 추가 단서).',
    build: (o = {}) => {
      const g = grp(); const y0 = 0.72, w = 1.0, h = 1.9, wf = 0xe8e2d4;
      const lift = (o.open === true ? 1 : o.open || 0) * 0.3;
      const win = sashWindow(w, h, { frame: wf, muntins: true, lift }); win.position.y = y0; g.add(win);
      [-1, 1].forEach((s) => g.add(B(0.1, h + 0.1, 0.09, wf, s * (w / 2 + 0.05), y0 + h / 2, 0.045, { t: 0.004 })));
      g.add(B(w + 0.3, 0.14, 0.1, wf, 0, y0 + h + 0.07, 0.05, { t: 0.004 }));
      g.add(B(w + 0.24, 0.04, 0.16, wf, 0, y0 - 0.02, 0.08, { t: 0.004 }));
      g.add(B(w + 0.1, 0.12, 0.03, wf, 0, y0 - 0.1, 0.015, { t: 0.003 }));
      if (o.scratch) { g.add(B(0.06, 0.006, 0.014, 0xd8c8a0, 0.12, y0 + 0.001, 0.155, { ink: false })); g.add(B(0.03, 0.004, 0.008, 0x6a5a40, 0.12, y0 + 0.002, 0.158, { ink: false })); }
      const ch = tx('chintz', 128, 256, (x, W, H) => {
        x.fillStyle = '#6f8a5a'; x.fillRect(0, 0, W, H); const r = rnd(5);
        for (let i = 0; i < 40; i++) { const cx = r() * W, cy = r() * H; x.fillStyle = 'rgba(201,180,138,.85)'; x.beginPath(); x.arc(cx, cy, 6, 0, 7); x.fill(); x.fillStyle = 'rgba(160,70,60,.7)'; x.beginPath(); x.arc(cx, cy, 2.5, 0, 7); x.fill(); x.fillStyle = 'rgba(40,60,35,.6)'; x.fillRect(cx + 5, cy + 3, 7, 3); }
        x.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < W; i += 16) x.fillRect(i, 0, 5, H);
      });
      [-1, 1].forEach((s) => { g.add(B(0.3, 2.22, 0.03, C.chintz, s * 0.75, 1.74, 0.13, { t: 0.003 })); g.add(plane(0.29, 2.2, tmat('chintz', ch), s * 0.75, 1.74, 0.146)); });
      g.add(Y(0.012, 0.012, 1.74, C.brass, 0, 2.86, 0.13, { rz: PI / 2 }));
      [-1, 1].forEach((s) => g.add(S(0.025, C.brass, s * 0.88, 2.86, 0.13)));
      return g;
    },
  });

  R('ada-french-doors', {
    name: '돌 발코니로 나가는 프렌치 도어', room: '에이다의 방', kind: 'wall', size: [2.0, 2.87, 0.17],
    desc: '원작 XIV: "The French doors leading to the balcony were slightly ajar, and the wind from the west was flapping their green chintz curtains." 렉스 사건 날 이 문으로 덧신 자국이 들어왔다. 고증 추정: 1.3×2.6m 쌍여닫이 유리문(한 짝 10칸), 놋쇠 레버와 에스파뇰레트 빗장. 상태: o.open 이면 오른쪽 짝이 안쪽으로 조금 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.3, H = 2.6, fr = 0xe8e2d4;
      [-1, 1].forEach((s) => g.add(B(0.12, H + 0.1, 0.1, fr, s * (W / 2 + 0.06), (H + 0.1) / 2, 0.05, { t: 0.004 })));
      g.add(B(W + 0.36, 0.14, 0.1, fr, 0, H + 0.07, 0.05, { t: 0.004 }));
      g.add(B(W + 0.1, 0.03, 0.12, C.oakL, 0, 0.015, 0.06, { t: 0.003 }));
      [-1, 1].forEach((s) => {
        const lw = W / 2 - 0.005, leaf = grp();
        const cx = -s * lw / 2;
        leaf.add(B(0.06, H - 0.02, 0.04, fr, cx - s * (lw / 2 - 0.03), H / 2, 0, { t: 0.003 }), B(0.06, H - 0.02, 0.04, fr, cx + s * (lw / 2 - 0.03), H / 2, 0, { t: 0.003 }));
        leaf.add(B(lw, 0.08, 0.04, fr, cx, H - 0.05, 0, { t: 0.003 }), B(lw, 0.3, 0.04, fr, cx, 0.16, 0, { t: 0.003 }));
        leaf.add(M(new THREE.PlaneGeometry(lw - 0.1, H - 0.42), GLASS, cx, 0.31 + (H - 0.42) / 2, 0, { ink: false }));
        leaf.add(B(0.018, H - 0.42, 0.03, fr, cx, 0.31 + (H - 0.42) / 2, 0, { t: 0.002 }));
        for (let k = 1; k < 5; k++) leaf.add(B(lw - 0.1, 0.018, 0.03, fr, cx, 0.31 + k * (H - 0.42) / 5, 0, { t: 0.002 }));
        leaf.add(B(0.02, 0.12, 0.03, C.brass, cx + s * (lw / 2 - 0.06), 1.05, 0.03, { t: 0.002 }));
        leaf.position.set(s * (W / 2), 0, 0.05);
        if (o.open && s > 0) leaf.rotation.y = 0.45;
        g.add(leaf);
      });
      g.add(Y(0.006, 0.006, H - 0.2, C.brass, 0.02, H / 2, 0.08, { seg: 6 }));
      const ch = tx('chintz', 128, 256, () => {});
      [-1, 1].forEach((s) => {
        g.add(B(0.26, 1.7, 0.035, C.chintz, s * (W / 2 + 0.27), 1.95, 0.13, { t: 0.003 }), plane(0.25, 1.68, tmat('chintz', ch), s * (W / 2 + 0.27), 1.95, 0.148));
        g.add(B(0.14, 1.05, 0.04, C.chintz, s * (W / 2 + 0.24), 0.56, 0.13, { t: 0.003 }));
        g.add(B(0.16, 0.035, 0.05, C.lacqG, s * (W / 2 + 0.24), 1.1, 0.14, { t: 0.002 }));
      });
      g.add(Y(0.012, 0.012, 1.94, C.brass, 0, 2.82, 0.13, { rz: PI / 2 }));
      [-1, 1].forEach((s) => g.add(S(0.025, C.brass, s * 0.98, 2.82, 0.13)));
      return g;
    },
  });

  // 튜더 맨틀(에이다·렉스 공용 복제). side 'ada' | 'rex' — 숨은 패널 위치가 서로 맞은편
  const ROSE = () => tx('tudor-rose', 64, 64, (x, w, h) => {
    x.fillStyle = '#6a4c2e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3e2c1a'; x.lineWidth = 3; x.strokeRect(4, 4, w - 8, h - 8);
    for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; x.fillStyle = '#4e3622'; x.beginPath(); x.arc(w / 2 + Math.cos(a) * 12, h / 2 + Math.sin(a) * 12, 9, 0, 7); x.fill(); }
    x.fillStyle = '#80603c'; x.beginPath(); x.arc(w / 2, h / 2, 8, 0, 7); x.fill(); x.fillStyle = '#3e2c1a'; x.beginPath(); x.arc(w / 2, h / 2, 3, 0, 7); x.fill();
  });
  function tudorMantel(side, o) {
    const g = grp(); const W = 1.9, px = side === 'ada' ? 0.405 : -0.405, py = 1.55;
    g.add(B(W, 0.04, 0.5, C.stone, 0, 0.02, 0.25, { t: 0.004 }));
    const arch = new THREE.Shape(); arch.moveTo(-0.6, 0); arch.lineTo(0.6, 0); arch.lineTo(0.6, 1.0); arch.lineTo(-0.6, 1.0); arch.lineTo(-0.6, 0);
    const hole = new THREE.Path(); hole.moveTo(-0.4, 0); hole.lineTo(-0.4, 0.55); hole.lineTo(-0.3, 0.66); hole.lineTo(-0.12, 0.73); hole.lineTo(0, 0.75); hole.lineTo(0.12, 0.73); hole.lineTo(0.3, 0.66); hole.lineTo(0.4, 0.55); hole.lineTo(0.4, 0); hole.lineTo(-0.4, 0);
    arch.holes.push(hole);
    g.add(ext(arch, 0.08, C.lime, 0, 0.04, 0.04, { center: false }));
    g.add(B(0.8, 0.75, 0.01, DARK, 0, 0.415, 0.02, { ink: false }));
    g.add(B(0.5, 0.18, 0.25, C.iron, 0, 0.2, 0.18, { t: 0.004 }));
    for (let i = 0; i < 5; i++) g.add(B(0.012, 0.16, 0.012, C.iron, -0.2 + i * 0.1, 0.3, 0.3, { t: 0.002 }));
    [-1, 1].forEach((s) => { g.add(B(0.3, 1.14, 0.2, C.oak, s * 0.8, 0.61, 0.1, { t: 0.006 })); g.add(B(0.2, 0.9, 0.02, C.oakL, s * 0.8, 0.6, 0.21, { t: 0.003 })); });
    g.add(B(W, 0.18, 0.22, C.oak, 0, 1.23, 0.11, { t: 0.006 }));
    g.add(B(W + 0.1, 0.05, 0.3, C.oakL, 0, 1.345, 0.15, { t: 0.005 }));
    g.add(B(W, 0.85, 0.12, C.oak, 0, 1.795, 0.06, { t: 0.006 }));
    const rose = tmat('tudor-rose', ROSE());
    [1.55, 1.82].forEach((y) => [-0.675, -0.405, -0.135, 0.135, 0.405, 0.675].forEach((x) => {
      const pnl = grp(B(0.2, 0.2, 0.03, C.oakL, 0, 0, 0.015, { t: 0.003 }), plane(0.19, 0.19, rose, 0, 0, 0.031));
      if (Math.abs(x - px) < 0.01 && y === py) {
        g.add(B(0.152, 0.152, 0.004, DARK, x, y, 0.122, { ink: false }));
        g.add(tor(0.006, 0.0018, C.steel, x - 0.1, y + 0.06, 0.13, { rx: PI / 2, ts: 10 }));
        pnl.children.forEach((c) => (c.position.x += 0.1));
        pnl.position.set(x - 0.1, y, 0.12); if (o.open) pnl.rotation.y = -1.75;
      } else pnl.position.set(x, y, 0.12);
      g.add(pnl);
    }));
    g.add(B(W + 0.06, 0.1, 0.18, C.oak, 0, 2.02, 0.09, { t: 0.005 }));
    g.add(B(W + 0.12, 0.06, 0.22, C.oakL, 0, 2.1, 0.11, { t: 0.005 }));
    const crest = []; for (let i = 0; i <= 12; i++) crest.push([-0.95 + i * 0.158, i % 2 ? 0.12 : 0.04]); crest.push([0.95, 0], [-0.95, 0]);
    g.add(ext(shape(crest), 0.04, C.oak, 0, 2.19, 0.06));
    if (o.prints) {
      const fp = tx('prints', 128, 96, (x, w, h) => { x.clearRect(0, 0, w, h); const r = rnd(3); for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(225,222,210,.7)'; x.beginPath(); x.ellipse(r() * w, r() * h, 5 + r() * 4, 7 + r() * 4, r() * 3, 0, 7); x.fill(); } });
      g.add(plane(0.7, 0.5, amat('prints', fp), px > 0 ? 0.3 : -0.3, 1.68, 0.155));
    }
    return g;
  }
  R('tudor-mantel-ada', {
    name: '에이다 방의 튜더 벽난로와 맨틀', room: '에이다의 방', kind: 'wall', size: [2.02, 2.31, 0.5],
    desc: '원작 VI: "an old Tudor fireplace with a high oak-panelled mantel". XXVI: 렉스 방 맨틀과 등을 맞대고, 조각 패널 하나가 "on a spring hinge" — 열었다 놓으면 저절로 닫혀 나무 장식과 구별되지 않는다. 숨은 패널은 앞에서 봐서 가운데 오른쪽 두 번째, 아랫줄(높이 1.55m). 고증 추정: 석회암 사각 아치, 참나무 맨틀(선반 1.35m), 튜더 장미 조각 패널 12칸. 상태: o.open 이면 숨은 패널이 열려 6인치 사각 통로가 보인다.',
    build: (o = {}) => tudorMantel('ada', o),
  });

  // 서 있는 리볼버(옆모습이 +z). 총구 +x, 손잡이 밑이 y=0
  function buildRevolver(o = {}) {
    const g = grp(); const ni = C.nickel;
    g.add(ext(shape([[-0.095, 0.004], [-0.07, 0.0], [-0.046, 0.066], [-0.058, 0.074], [-0.08, 0.07], [-0.093, 0.04]]), 0.022, ni, -0.071, 0.037, 0, { cs: 4 }));
    g.add(ext(shape([[-0.09, 0.008], [-0.072, 0.006], [-0.052, 0.062], [-0.06, 0.066], [-0.078, 0.062], [-0.088, 0.04]]), 0.03, C.pearl, -0.071, 0.036, 0, { cs: 4 }));
    g.add(S(0.004, ni, -0.07, 0.036, 0.016, { ink: false }));
    g.add(ext(shape([[-0.062, 0.062], [-0.004, 0.066], [0.004, 0.072], [0.004, 0.104], [-0.04, 0.104], [-0.062, 0.096]]), 0.02, ni, -0.029, 0.083, 0, { cs: 4 }));
    g.add(Y(0.017, 0.017, 0.035, 0xb4b8ba, -0.021, 0.086, 0, { rz: PI / 2, seg: 14, t: 0.002 }));
    for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; g.add(B(0.03, 0.004, 0.004, 0x7a7e80, -0.021, 0.086 + Math.cos(a) * 0.0165, Math.sin(a) * 0.0165, { rx: a, ink: false })); }
    g.add(Y(0.0085, 0.0085, 0.078, ni, 0.042, 0.092, 0, { rz: PI / 2, seg: 12, t: 0.002 }));
    g.add(B(0.078, 0.007, 0.008, ni, 0.042, 0.102, 0, { t: 0.002 }), B(0.005, 0.008, 0.003, ni, 0.078, 0.108, 0, { t: 0.001 }));
    g.add(Y(0.004, 0.004, 0.002, DARK, 0.081, 0.092, 0, { rz: PI / 2, ink: false, seg: 8 }));
    g.add(B(0.016, 0.008, 0.018, ni, -0.044, 0.108, 0, { t: 0.002 }));
    const ham = grp(B(0.01, 0.026, 0.007, 0x8a8e90, 0, 0.013, 0, { t: 0.002 }), B(0.014, 0.006, 0.008, 0x8a8e90, -0.006, 0.026, 0, { t: 0.002 }));
    ham.position.set(-0.058, 0.098, 0); ham.rotation.z = 0.35; g.add(ham);
    g.add(B(0.004, 0.02, 0.005, 0x8a8e90, -0.03, 0.058, 0, { rz: 0.35, t: 0.001 }));
    g.add(tor(0.016, 0.0025, ni, -0.028, 0.062, 0, { arc: PI, rz: PI, ts: 14 }));
    const eng = tx('scroll', 128, 24, (x, w, h) => { x.fillStyle = '#9ea3a6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a5e60'; x.lineWidth = 1.5; for (let i = 0; i < w; i += 18) { x.beginPath(); x.arc(i + 9, h / 2, 6, 0.5, 5.5); x.stroke(); x.beginPath(); x.arc(i + 13, h / 2 + 2, 2.5, 0, 6); x.stroke(); } });
    [-1, 1].forEach((s) => g.add(plane(0.06, 0.011, tmat('scroll', eng), 0.045, 0.092, s * 0.0088, { ry: s < 0 ? PI : 0 })));
    if (o.cord) [[[-0.028, 0.046, 0], [-0.06, 0.02, 0.03]], [[-0.06, 0.02, 0.03], [-0.12, 0.004, 0.05]]].forEach(([a, b]) => g.add(rod(a, b, 0.0018, 0xc8b88a, { ink: false })));
    return g;
  }
  // 부츠잭: 판 0.152×0.58, −z 끝이 V자 두 갈래. flatOnly 면 밑 받침 없이 납작하게
  function buildBootjack(o = {}) {
    const g = grp();
    const s = shape([[-0.076, 0], [0.076, 0], [0.076, 0.44], [0.05, 0.58], [0.02, 0.58], [0.008, 0.45], [-0.008, 0.45], [-0.02, 0.58], [-0.05, 0.58], [-0.076, 0.44]]);
    const board = ext(s, 0.022, C.oak, 0, 0, 0, { rx: -PI / 2, cs: 4 });
    const bg = grp(board);
    if (o.flatOnly) { bg.position.y = 0.011; g.add(bg); }
    else {
      bg.position.y = 0.036; bg.rotation.x = 0.085; g.add(bg);
      g.add(B(0.152, 0.035, 0.05, C.oakD, 0, 0.0175, -0.12, { t: 0.003 }));
    }
    bg.add(B(0.1, 0.002, 0.3, 0x6a5038, 0, 0.0115, 0.08, { ink: false }));
    if (o.gun) { const r = buildRevolver(); r.rotation.y = -PI / 2; r.position.set(0, 0.022, -0.2); bg.add(r); }
    return g;
  }

  R('private-mailbox-shaft', {
    name: '맨틀 사이의 숨은 통로 "전용 우편함"', room: '에이다의 방', kind: 'floor', size: [0.2, 0.2, 0.71],
    desc: '원작 XXVI: 두 튜더 맨틀 사이 "a small shaft ... about six inches square and a little over two feet long", 양 끝이 스프링 경첩 패널. 렉스와 에이다가 어릴 때부터 "our private mailbox"라 부르던 편지함. 에이다는 부츠잭 갈래에 총 손잡이를 물려 넣고 방아쇠를 렉스 쪽 패널 안쪽에 끈으로 이었다. 벽 속 단면 모형: 게임에서는 맨틀 패널 높이(밑면 y=1.43)로 올려 벽 속에 끼운다. −z = 에이다 쪽, +z = 렉스 쪽. 상태: o.empty 이면 장치를 빼낸 빈 통로(밴스가 확인한 때), o.adaOpen / o.rexOpen 이면 각 끝 패널이 열린다.',
    build: (o = {}) => {
      const g = grp(); const I = 0.152, t = 0.02, L = 0.66;
      g.add(B(I + 2 * t, t, L, C.oakD, 0, t / 2, 0, { t: 0.003 }));
      [-1, 1].forEach((s) => g.add(B(t, I, L, C.oakD, s * (I / 2 + t / 2), t + I / 2, 0, { t: 0.003 })));
      [-1, 1].forEach((s) => g.add(B(0.006, 0.006, L, C.oak, s * (I / 2 + t / 2), t + I + 0.003, 0, { ink: false })));
      const rose = tmat('tudor-rose', ROSE());
      [[-1, o.adaOpen], [1, o.rexOpen]].forEach(([s, open]) => {
        const p = grp(B(0.2, 0.2, 0.025, C.oakL, 0.1, 0, 0, { t: 0.003 }), plane(0.19, 0.19, rose, 0.1, 0, s * 0.0127, { ry: s < 0 ? PI : 0 }));
        p.add(tor(0.006, 0.0018, C.steel, 0.0, 0.06, -s * 0.014, { rx: PI / 2, ts: 10 }));
        p.position.set(-0.1, t + I / 2, s * (L / 2 + 0.0125));
        if (open) p.rotation.y = s * 1.6;
        g.add(p);
      });
      if (!o.empty) {
        const bj = buildBootjack({ flatOnly: true }); bj.position.set(0, t, -0.03); g.add(bj);
        const gun = buildRevolver(); gun.rotation.y = -PI / 2; gun.position.set(0, t + 0.022, -0.21); g.add(gun);
        g.add(rod([0, t + 0.06, -0.18], [0, t + 0.09, L / 2 - 0.004], 0.0015, 0xc8b88a, { ink: false }));
      }
      return g;
    },
  });

  R('ada-centre-table', {
    name: '에이다 방의 가운데 탁자', room: '에이다의 방', kind: 'floor', size: [0.8, 0.95, 0.8],
    desc: '원작 VI: 방 가운데 "the centre-table" — 에이다의 거짓 진술에서 "내민 손"과 부딪쳤다는 자리. 고증 추정: 지름 0.8m 마호가니 원탁, 삼각 받침, 레이스 깔개와 작은 꽃병(소박한 여성적 장식).',
    build: () => {
      const g = grp();
      g.add(Y(0.4, 0.4, 0.03, C.mahL, 0, 0.725, 0, { seg: 32 }), Y(0.37, 0.37, 0.06, C.mah, 0, 0.68, 0, { seg: 32 }));
      g.add(lathe([[0.03, 0], [0.06, 0.04], [0.035, 0.12], [0.05, 0.3], [0.03, 0.45], [0.045, 0.52], [0.04, 0.53]], C.mah, 0, 0.12, 0, { seg: 12 }));
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + PI / 2; g.add(rod([0, 0.16, 0], [Math.cos(a) * 0.3, 0.02, Math.sin(a) * 0.3], 0.022, C.mah, { r2: 0.016 })); g.add(S(0.025, C.mah, Math.cos(a) * 0.31, 0.025, Math.sin(a) * 0.31)); }
      g.add(Y(0.2, 0.2, 0.003, C.white, 0, 0.742, 0, { ink: false, seg: 24 }));
      g.add(lathe([[0.025, 0], [0.04, 0.04], [0.03, 0.1], [0.015, 0.13], [0.02, 0.15]], 0x6a86a0, 0.06, 0.743, -0.04, { seg: 12 }));
      [[0.06, 0.92, -0.04, 0xd8b8c0], [0.03, 0.9, -0.02, 0xe8e0c0], [0.09, 0.91, -0.06, 0xc8a0a8]].forEach(([x, y, z, c]) => g.add(S(0.025, c, x, y, z)));
      return g;
    },
  });

  // 러그: 얇은 판 + 무늬
  function rug(k, w, d, base, draw) {
    const t = tx('rug-' + k, 256, Math.round(256 * d / w), (x, W, H) => draw(x, W, H));
    return grp(B(w, 0.008, d, base, 0, 0.004, 0, { t: 0.002 }), flat(w - 0.006, d - 0.006, tmat('rug-' + k, t), 0, 0.0085, 0));
  }
  function borderRug(x, W, H, field, border, motif) {
    x.fillStyle = border; x.fillRect(0, 0, W, H); x.fillStyle = field; x.fillRect(16, 16, W - 32, H - 32);
    x.strokeStyle = motif; x.lineWidth = 3; x.strokeRect(9, 9, W - 18, H - 18); x.strokeRect(22, 22, W - 44, H - 44);
    x.fillStyle = 'rgba(240,230,210,.6)'; for (let i = 0; i < W; i += 4) { x.fillRect(i, 0, 2, 4); x.fillRect(i, H - 4, 2, 4); }
  }
  R('amber-chinese-rug', {
    name: '화장대 앞 호박색 중국 러그', room: '에이다의 방', kind: 'floor', size: [1.8, 0.01, 1.2],
    desc: '원작 VI: "on the amber-colored Chinese rug before it there showed a large irregular brown stain where the wounded girl had lain". 고증 추정: 1.8×1.2m 호박색 바탕, 남색 테두리와 구름무늬, 가운데 원형 메달리온. 상태: o.stain 이면 갈색 얼룩(기본 끔, 설계서 0절).',
    build: (o = {}) => rug(o.stain ? 'amber-s' : 'amber', 1.8, 1.2, C.amber, (x, W, H) => {
      borderRug(x, W, H, '#c08a3e', '#3e4a6a', '#d8b878');
      x.strokeStyle = '#3e4a6a'; x.lineWidth = 6; x.beginPath(); x.arc(W / 2, H / 2, 36, 0, 7); x.stroke(); x.fillStyle = '#4a5a7a'; x.beginPath(); x.arc(W / 2, H / 2, 20, 0, 7); x.fill();
      x.strokeStyle = '#8a5a2a'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { const cx = [50, W - 50][i % 2], cy = [44, H - 44][i >> 1]; x.beginPath(); x.arc(cx, cy, 12, 0, 4); x.stroke(); }
      if (o.stain) { x.fillStyle = 'rgba(90,50,30,.55)'; x.beginPath(); x.ellipse(W * 0.42, H * 0.55, 34, 22, 0.4, 0, 7); x.fill(); }
    }),
  });
  R('beige-rug', {
    name: '에이다 방의 연베이지 러그', room: '에이다의 방', kind: 'floor', size: [3.0, 0.01, 2.4],
    desc: '원작 XIV: "On the light beige rug were several damp discolored tracks leading round the foot of the bed to the hall-door". 고증 추정: 3.0×2.4m 무지 베이지 양모, 가는 갈색 테두리. 상태: o.tracks 이면 프렌치 도어 쪽(+x·−z)에서 침대 발치를 돌아 복도 문 쪽(−x)으로 가는 그을음 섞인 덧신 자국.',
    build: (o = {}) => rug(o.tracks ? 'beige-t' : 'beige', 3.0, 2.4, C.beige, (x, W, H) => {
      borderRug(x, W, H, '#d8c8a8', '#c8b490', '#9a8460');
      if (o.tracks) {
        const path = [[W - 10, H * 0.3], [W * 0.7, H * 0.18], [W * 0.45, H * 0.2], [W * 0.2, H * 0.38], [12, H * 0.52]];
        for (let i = 0; i < path.length - 1; i++) for (let t = 0; t < 1; t += 0.34) {
          const px = path[i][0] + (path[i + 1][0] - path[i][0]) * t, py = path[i][1] + (path[i + 1][1] - path[i][1]) * t, a = Math.atan2(path[i + 1][1] - path[i][1], path[i + 1][0] - path[i][0]);
          x.save(); x.translate(px, py + ((i * 3 + t * 3) % 2 ? 6 : -6)); x.rotate(a); x.fillStyle = 'rgba(110,104,96,.65)'; x.beginPath(); x.ellipse(0, 0, 9, 4, 0, 0, 7); x.fill(); x.restore();
        }
      }
    }),
  });

  R('bouillon-cup', {
    name: '부용 잔(두 손잡이)', room: '에이다의 방', kind: 'hand', size: [0.15, 0.06, 0.15],
    desc: '원작 XX·XXI: 그린 부인의 명령으로 오전 11시 전에 두 잔. 한 잔은 에이다 방 침대 옆 탁자에 놓였다(에이다는 숄을 가지러 갔다고 했다). 독의 종류·양은 소품에 표시하지 않는다. 고증 추정: 금테 두른 흰 자기 부용 잔과 받침, 맑은 갈색 국물. 상태: o.drunk 이면 바닥에 조금 남은 찌꺼기.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.05, 0.001], [0.074, 0.01], [0.075, 0.014], [0.05, 0.008], [0, 0.008]], C.white, 0, 0, 0, { seg: 28 }));
      g.add(lathe([[0, 0.008], [0.028, 0.009], [0.044, 0.02], [0.046, 0.054], [0.043, 0.056], [0.041, 0.05], [0.04, 0.013], [0, 0.013]], C.white, 0, 0, 0, { seg: 28 }));
      g.add(tor(0.045, 0.0015, C.gilt, 0, 0.055, 0, { rx: PI / 2, ts: 30, ink: false }));
      [-1, 1].forEach((s) => g.add(tor(0.011, 0.003, C.white, s * 0.052, 0.036, 0, { ts: 12 })));
      g.add(Y(0.039, 0.039, 0.002, o.drunk ? 0x5a3a1a : 0x8a5a2a, 0, o.drunk ? 0.016 : 0.044, 0, { ink: false, seg: 24 }));
      return g;
    },
  });

  // 눕힌 책(앞표지가 위)
  function lyingBook(k, ht, th, dp, col, coverDraw, spineLines) {
    const g = grp();
    const sp = spineLines ? spineTex(k, hex(col), '#c9a24a', spineLines) : null;
    const b = book(th, ht, dp, col, sp); b.rotation.z = -PI / 2; b.position.set(-ht / 2, th / 2, 0); g.add(b);
    const cv = tx('cover-' + k, 128, Math.round(128 * ht / dp), (x, w, h) => { x.fillStyle = hex(col); x.fillRect(0, 0, w, h); coverDraw(x, w, h); });
    g.add(flat(dp * 0.94, ht * 0.96, tmat('cover-' + k, cv), 0, th + 0.0015, 0, { rz: -PI / 2 }));
    return g;
  }
  R('grimm-fairy-tales', {
    name: '그림 형제 동화집', room: '에이다의 방', kind: 'hand', size: [0.21, 0.04, 0.15],
    desc: '원작 XXII·XXVI: 에이다가 무릎에 엎어 두던 "a copy of Grimm\'s \'Fairy Tales\'" — 밴스는 "I should have understood"라 했다(환상 속에 사는 에이다). 고증 추정: 녹색 천 장정 금박 제목, 21×15cm.',
    build: () => lyingBook('grimm', 0.21, 0.04, 0.15, 0x3f5a3a, (x, w, h) => {
      x.strokeStyle = '#c9a24a'; x.lineWidth = 3; x.strokeRect(6, 6, w - 12, h - 12);
      textLines(x, ["GRIMM'S", 'FAIRY', 'TALES'], w / 2, h * 0.3, 18, 'bold 15px serif', '#d8b860');
      x.fillStyle = '#c9a24a'; x.beginPath(); x.arc(w / 2, h * 0.78, 8, 0, 7); x.fill();
    }, [['GRIMM', 12, 70], ['FAIRY', 11, 120], ['TALES', 11, 140]]),
  });

  // =====================================================================
  // 방 3. 돌 발코니 + 사라진 총
  // =====================================================================
  R('stone-balcony', {
    name: '돌 발코니와 벽에 붙은 바깥 계단', room: '발코니', kind: 'floor', size: [2.3, 5.88, 10.94],
    desc: '원작 III: "a small balustraded stone porch with a narrow flight of stairs, set against the house, leading to the lawn below" — 에이다 방과 부인 방의 프렌치 도어가 이리로 나온다. XXVI: 총은 창턱을 넘어 "the drift of soft snow on the balcony steps"로 사라졌다. 고증 추정: 회색 석회암 포치 2.2×3.8m(바닥 높이 4.8m), 병 모양 난간동자, 폭 0.9m 계단 25단이 집 벽(−x 면)을 따라 +z(북쪽)로 내려간다. 상태: o.snow(기본 켜짐) 눈, o.hole 이면 에이다 방 창 밑 눈더미의 꺼진 자리, o.tracks 이면 11/30 계단을 오르기만 한 덧신 자국.',
    build: (o = {}) => {
      const g = grp(); const top = 4.8, n = 25, rise = top / (n + 1), run = 0.28, z0 = -1.6, sx = -0.65, snow = o.snow !== false;
      g.add(B(2.2, 0.25, 3.8, C.lime, 0, top - 0.125, -3.5, { t: 0.01 }));
      g.add(B(2.24, 0.06, 3.84, C.limeD, 0, top - 0.25, -3.5, { t: 0.006 }));
      [-5.1, -1.95].forEach((z) => {
        g.add(B(0.36, 0.15, 0.36, C.limeD, 0.85, 0.075, z, { t: 0.006 }), Y(0.14, 0.15, 4.3, C.lime, 0.85, 2.3, z, { seg: 14 }), B(0.36, 0.14, 0.36, C.limeD, 0.85, 4.48, z, { t: 0.006 }));
      });
      const bal = (x, y, z) => lathe([[0.05, 0], [0.065, 0.06], [0.04, 0.16], [0.075, 0.4], [0.04, 0.62], [0.055, 0.68], [0.05, 0.72]], C.lime, x, y, z, { seg: 10 });
      g.add(B(0.18, 0.12, 3.8, C.limeD, 1.0, top + 0.06, -3.5, { t: 0.006 }), B(0.24, 0.1, 3.86, C.lime, 1.0, top + 0.9, -3.5, { t: 0.006 }));
      for (let i = 0; i < 14; i++) g.add(bal(1.0, top + 0.12, -5.25 + i * 0.27));
      g.add(B(1.2, 0.12, 0.18, C.limeD, 0.45, top + 0.06, -1.68, { t: 0.006 }), B(1.26, 0.1, 0.24, C.lime, 0.45, top + 0.9, -1.68, { t: 0.006 }));
      for (let i = 0; i < 4; i++) g.add(bal(0.05 + i * 0.27, top + 0.12, -1.68));
      [[1.0, -1.68], [1.0, -5.3], [-0.15, -1.68]].forEach(([x, z]) => g.add(B(0.3, 1.0, 0.3, C.lime, x, top + 0.5, z, { t: 0.008 }), B(0.36, 0.08, 0.36, C.limeD, x, top + 1.04, z, { t: 0.006 })));
      const wedge = ext(shape([[z0, 0], [z0 + n * run, 0], [z0, top - 0.22]]), 0.9, C.limeD, -0.2, 0, 0, { center: false, ry: -PI / 2, cs: 2 });
      g.add(wedge);
      for (let k = 1; k <= n; k++) {
        const tt = top - k * rise, zc = z0 + (k - 0.5) * run;
        const th = Math.min(0.2, tt);
        g.add(B(0.9, th, run + 0.02, C.lime, sx, tt - th / 2, zc, { t: 0.005 }));
        if (snow) g.add(B(0.86, 0.03, run - 0.02, C.snow, sx, tt + 0.015, zc, { ink: false }));
        if (k % 2 === 0) g.add(bal(-0.2, tt, zc));
        if (o.tracks) g.add(Y(0.05, 0.05, 0.004, 0x6e6a62, sx + (k % 2 ? -0.16 : 0.14), tt + (snow ? 0.032 : 0.002), zc, { ink: false, s: [1, 1, 2.5] }));
      }
      g.add(rod([-0.2, top + 0.92, z0], [-0.2, 0.92 + rise, z0 + n * run - 0.15], 0.06, C.lime, { seg: 4 }));
      g.add(B(0.3, 1.1, 0.3, C.lime, -0.2, 0.55, z0 + n * run - 0.12, { t: 0.008 }), B(0.36, 0.08, 0.36, C.limeD, -0.2, 1.14, z0 + n * run - 0.12, { t: 0.006 }));
      if (snow) {
        g.add(B(2.0, 0.04, 3.6, C.snow, 0, top + 0.02, -3.5, { ink: false }));
        const k9 = 9, tt9 = top - k9 * rise;
        g.add(S(0.3, C.snow, sx - 0.12, tt9 + 0.02, z0 + 8.5 * run, { s: [1.3, 0.5, 2.4], ink: false }));
        if (o.hole) g.add(Y(0.07, 0.05, 0.02, 0x8a8e94, sx - 0.1, tt9 + 0.16, z0 + 8.4 * run, { ink: false, s: [1, 1, 1.6] }));
      }
      if (o.tracks) [[-0.7, -1.9], [-0.85, -2.1], [-0.95, -2.3]].forEach(([x, z]) => g.add(Y(0.05, 0.05, 0.004, 0x6e6a62, x, top + (snow ? 0.042 : 0.002), z, { ink: false, s: [1, 1, 2.5] })));
      return g;
    },
  });

  R('revolver-32', {
    name: '체스터의 .32 리볼버', room: '발코니', kind: 'hand', size: [0.18, 0.11, 0.034],
    desc: '원작 IV: "An old Smith & Wesson .32. Mother-of-pearl handle: some scroll-engraving on the barrel", 15년 전 애디론댁 캠핑 때 산 것, 시어를 줄로 갈아 "practically a hair-trigger affair". 네 번의 총격 모두 이 총(IX·XII). 고증 추정: 단종된 S&W .32 더블액션 꺾기식(top-break) 3인치 총열, 니켈 도금, 5연발. 옆모습이 +z. 상태: o.cord 이면 방아쇠울에 끈이 묶여 있다(창밖으로 끌려 나간 상태).',
    build: (o = {}) => buildRevolver(o),
  });

  R('cord-and-weight', {
    name: '끈과 추', room: '발코니', kind: 'hand', size: [0.33, 0.04, 0.2],
    desc: '원작 XXVI: "she attached a cord to the revolver with a weight of some kind on the other end, and hung the weight out of the window" — 원작은 재질을 밝히지 않는다(그로스의 사례는 약 4m 끈과 큰 들돌). 고증 추정: 내리닫이 창 속에 쓰는 무쇠 창문 추(길이 30cm)와 감은 마끈 약 4m. 자해 장면 없이 총이 창턱을 넘어가는 물리 실험에만 쓴다.',
    build: () => {
      const g = grp();
      g.add(Y(0.019, 0.019, 0.3, C.iron, 0.03, 0.019, 0.06, { rz: PI / 2, seg: 12 }));
      g.add(tor(0.012, 0.004, C.iron, 0.19, 0.019, 0.06, { ts: 12 }));
      for (let i = 0; i < 4; i++) g.add(tor(0.06 - i * 0.004, 0.003, 0xc8b88a, -0.05 + i * 0.004, 0.004 + i * 0.006, -0.05, { rx: PI / 2, ts: 28, ink: false }));
      g.add(rod([0.2, 0.019, 0.06], [0.0, 0.01, -0.0], 0.0025, 0xc8b88a, { ink: false }));
      g.add(rod([-0.1, 0.004, -0.06], [-0.15, 0.003, 0.03], 0.0025, 0xc8b88a, { ink: false }));
      return g;
    },
  });

  R('bootjack', {
    name: '구식 부츠잭', room: '에이다의 방', kind: 'hand', size: [0.152, 0.07, 0.58],
    desc: '원작 XXVI: "an old-fashioned bootjack in Ada\'s clothes-closet—probably taken from Tobias\'s library. Its width, overall, was just six inches, and it was a little less than two feet long" — 두 갈래 사이에 총 손잡이를 바이스처럼 물려 통로 속에 고정했다(그로스의 Stiefelknecht 사례). 고증 추정: 참나무 판, −z 끝이 V자 두 갈래, 밑에 받침목. 상태: o.gun 이면 갈래에 리볼버가 물린 상태.',
    build: (o = {}) => buildBootjack(o),
  });

  // =====================================================================
  // 방 4. 체스터의 방
  // =====================================================================
  const pull = (x, y, z) => [B(0.09, 0.035, 0.005, C.brass, x, y, z, { t: 0.002 }), B(0.06, 0.006, 0.012, C.brassD, x, y - 0.01, z + 0.006, { t: 0.001 })];
  const NEWS = () => tx('newsprint', 128, 160, (x, w, h) => {
    x.fillStyle = '#e3dccb'; x.fillRect(0, 0, w, h); textLines(x, ['THE MORNING', 'GREENE MANSION'], w / 2, 12, 16, 'bold 12px serif', '#222');
    x.fillStyle = 'rgba(40,40,40,.55)'; for (let c = 0; c < 4; c++) for (let r = 0; r < 26; r++) x.fillRect(6 + c * 30, 42 + r * 4.5, 26 - (r * 7 + c) % 6, 2);
  });
  R('chester-kneehole-desk', {
    name: '치펜데일 니홀 책상', room: '체스터의 방', kind: 'floor', size: [1.2, 0.8, 0.64],
    desc: '원작 VIII: "beneath an old-fashioned cut-glass chandelier, was a Chippendale \'knee-hole\' desk". IV: 리볼버는 서랍 속 "behind a lot of old cancelled checks"에 있었다. 고증 추정: 마호가니 1.2×0.79×0.62m, 양쪽 서랍 3단 + 긴 윗서랍, 오지 브래킷 다리, 놋쇠 박쥐날개 손잡이, 신문·스포츠 잡지·재떨이. 상태: o.open 이면 오른쪽 위 서랍이 열려 취소 수표 묶음과 그 뒤 빈자리가 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.2, D = 0.62, fz = D / 2;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.1, 0.1, 0.1, C.mahD, sx * (W / 2 - 0.05), 0.05, sz * (D / 2 - 0.05), { t: 0.004 })));
      [-1, 1].forEach((s) => g.add(B(0.4, 0.56, D, C.mah, s * 0.4, 0.38, 0, { t: 0.005 })));
      g.add(B(W, 0.11, D, C.mah, 0, 0.715, 0, { t: 0.005 }));
      g.add(B(W + 0.03, 0.03, D + 0.03, C.mahL, 0, 0.785, 0, { t: 0.005 }));
      g.add(B(0.4, 0.56, 0.02, C.mahD, 0, 0.38, -0.12, { t: 0.003 }), B(0.3, 0.36, 0.02, C.mah, 0, 0.32, -0.105, { t: 0.003 }), S(0.01, C.brass, 0.1, 0.34, -0.09));
      g.add(B(W - 0.08, 0.08, 0.012, C.mahL, 0, 0.715, fz + 0.002, { t: 0.002 }), ...pull(-0.3, 0.715, fz + 0.01), ...pull(0.3, 0.715, fz + 0.01));
      [-1, 1].forEach((s) => [[0.565, 0.15], [0.395, 0.17], [0.205, 0.19]].forEach(([y, h], i) => {
        const dz = s > 0 && i === 0 && o.open ? 0.3 : 0;
        g.add(B(0.36, h - 0.02, 0.012, C.mahL, s * 0.4, y, fz + 0.002 + dz, { t: 0.002 }), ...pull(s * 0.4, y, fz + 0.01 + dz));
        if (dz) {
          g.add(B(0.34, h - 0.04, 0.3, C.mahD, s * 0.4, y - 0.005, fz - 0.15 + dz, { t: 0.002 }));
          const ch = buildChecks(); ch.position.set(s * 0.4, y - 0.06, fz + dz - 0.06); ch.rotation.y = 0.05; g.add(ch);
        }
      }));
      const nm = tmat('newsprint', NEWS());
      g.add(flat(0.38, 0.5, nm, -0.25, 0.802, 0.0, { rz: 0.3 }), flat(0.3, 0.4, nm, 0.05, 0.806, 0.05, { rz: -0.2 }));
      g.add(Y(0.06, 0.05, 0.025, 0x8a8a7a, 0.42, 0.813, -0.12, { seg: 16 }), B(0.04, 0.008, 0.008, 0xd8d0b8, 0.42, 0.828, -0.12, { ink: false, ry: 0.4 }));
      g.add(Y(0.005, 0.005, 0.13, C.amber, 0.3, 0.806, 0.15, { rz: PI / 2, ry: 0.5, ink: false }));
      return g;
    },
  });

  function buildChecks() {
    const g = grp(B(0.2, 0.025, 0.085, 0xd6dccb, 0, 0.0125, 0, { t: 0.002 }));
    const ck = tx('check', 256, 108, (x, w, h) => {
      x.fillStyle = '#d6e0cf'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a9a7a'; x.lineWidth = 2; x.strokeRect(4, 4, w - 8, h - 8);
      textLines(x, ['No. 4127', 'New York, ______ 19__'], 14, 18, 0, '11px serif', '#2a3a2a', 'left'); textLines(x, ['New York, Oct. 3, 19__'], w - 14, 18, 0, '11px serif', '#2a3a2a', 'right');
      textLines(x, ['PAY TO THE ORDER OF ____________________ $ ______'], 14, 44, 0, '11px serif', '#2a3a2a', 'left');
      textLines(x, ['_______________________________ DOLLARS'], 14, 64, 0, '11px serif', '#2a3a2a', 'left');
      textLines(x, ['Chester Greene'], w - 20, 88, 0, 'italic 16px serif', '#1a2a4a', 'right');
      x.fillStyle = 'rgba(40,40,40,.75)'; 'PAID'.split('').forEach((c, i) => { for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 3; xx++) if ((c.charCodeAt(0) + yy * 3 + xx) % 3) { x.beginPath(); x.arc(70 + i * 22 + xx * 5, 70 + yy * 5, 1.4, 0, 7); x.fill(); } });
    });
    g.add(flat(0.2, 0.085, tmat('check', ck), 0, 0.0255, 0));
    g.add(B(0.008, 0.028, 0.089, 0x9a6a4a, 0.05, 0.0125, 0, { t: 0.001 }));
    return g;
  }
  R('cancelled-checks', {
    name: '오래된 취소 수표 묶음', room: '체스터의 방', kind: 'hand', size: [0.2, 0.028, 0.09],
    desc: '원작 IV: 체스터는 리볼버를 "stuck it away in a drawer behind a lot of old cancelled checks"; 시벨라는 에메랄드 핀을 찾다 지난주에 그 총을 봤다(V). 고증 추정: 1920년대 초록 바탕 수표(20×8.5cm), "PAID" 천공 소인, 고무줄 묶음. 은행 이름은 지운다.',
    build: () => buildChecks(),
  });

  R('sleepy-hollow-chair', {
    name: '슬리피 할로 안락의자', room: '체스터의 방', kind: 'floor', size: [0.86, 1.08, 0.9],
    desc: '원작 VIII: 책상 옆 "a sleepy-hollow chair" — 체스터는 가운과 실내화 차림으로 여기 앉아 책을 읽다가 정면에서 맞았다(책을 내려놓지도 않음 = 아는 사람). 고증 추정: 19세기 미국식 깊고 낮은 안락의자, 높고 굽은 등받이, 적갈 플러시 천과 술 장식 치마, 바퀴 달린 짧은 다리.',
    build: () => {
      const g = grp(); const p = C.plush;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { g.add(lathe([[0.025, 0], [0.035, 0.04], [0.02, 0.08], [0.03, 0.1]], C.walnut, sx * 0.36, 0.02, sz * 0.38, { seg: 10 })); g.add(S(0.02, C.brass, sx * 0.36, 0.02, sz * 0.38, { ink: false })); });
      g.add(B(0.82, 0.25, 0.85, p, 0, 0.245, 0, { t: 0.005 }));
      const fr = tx('tassel-fringe', 128, 32, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#4e1f1a'; x.fillRect(0, 0, w, 6); for (let i = 3; i < w; i += 8) { x.fillRect(i, 6, 3, h - 10); x.beginPath(); x.arc(i + 1.5, h - 5, 3.5, 0, 7); x.fill(); } });
      const fm = amat('tassel-fringe', fr);
      g.add(plane(0.82, 0.1, fm, 0, 0.17, 0.428), plane(0.85, 0.1, fm, 0.412, 0.17, 0, { ry: PI / 2 }), plane(0.85, 0.1, fm, -0.412, 0.17, 0, { ry: -PI / 2 }));
      g.add(B(0.58, 0.12, 0.7, p, 0, 0.43, 0.06, { t: 0.004 }));
      g.add(B(0.7, 0.78, 0.18, p, 0, 0.72, -0.32, { rx: -0.2, t: 0.005 }));
      g.add(Y(0.09, 0.09, 0.72, p, 0, 1.0, -0.42, { rz: PI / 2, seg: 14 }));
      [-1, 1].forEach((s) => { g.add(B(0.13, 0.3, 0.78, p, s * 0.36, 0.52, 0.02, { t: 0.004 })); g.add(Y(0.075, 0.075, 0.8, p, s * 0.36, 0.67, 0.02, { rx: PI / 2, seg: 14 })); });
      [[-0.18, 0.7], [0, 0.7], [0.18, 0.7], [-0.18, 0.9], [0, 0.9], [0.18, 0.9]].forEach(([x, y]) => g.add(S(0.012, 0x4e1f1a, x, y, -0.22 - (y - 0.7) * 0.2, { ink: false })));
      return g;
    },
  });

  R('cutglass-chandelier', {
    name: '구식 커트글라스 샹들리에', room: '체스터의 방', kind: 'floor', size: [0.73, 0.82, 0.76],
    desc: '원작 VIII: "an old-fashioned cut-glass chandelier"; 다음 날 아침에도 "sickly yellow disks in the gray daylight"로 켜져 있었다. 고증 추정: 놋쇠 5구, 아래로 향한 커트글라스 튤립 갓. 천장고 3.6m에서 y=2.65에 매단다. 상태: o.lit(기본 켜짐).',
    build: (o = {}) => chandelier('cut', o),
  });

  R('chester-bed', {
    name: '체스터의 침대(잔 흔적 없음)', room: '체스터의 방', kind: 'floor', size: [1.4, 1.29, 2.05],
    desc: '원작 VIII: "The bed, I noticed, had not been slept in." 고증 추정: 마호가니 더블 침대 1.4×2.05m, 짙은 녹색 무지 침대보를 반듯하게 덮은 상태, 베개 둘.',
    build: () => bed({ W: 1.4, L: 2.05, hh: 1.25, fh: 0.85, cover: 0x4f5a42, pillows: 2 }),
  });

  // 덧신 한 짝(높은 방한 arctics): 앞코 +z
  function galosh(o = {}) {
    const g = grp();
    const sh = ext(shape([[-0.01, 0.0], [0.3, 0.0], [0.33, 0.03], [0.31, 0.075], [0.2, 0.11], [0.12, 0.22], [0.0, 0.235], [-0.012, 0.06]]), 0.11, C.rubber, 0, 0.13, 0.0, { ry: -PI / 2, bevel: 0.006, cs: 4, t: 0.004 });
    g.add(sh);
    g.add(B(0.122, 0.016, 0.34, 0x151516, 0, 0.008, 0.0, { t: 0.003 }));
    for (let i = 0; i < 4; i++) { const t = 0.15 + i * 0.25, u = 0.2 - 0.08 * t, v = 0.11 + 0.11 * t; g.add(B(0.085, 0.01, 0.02, C.steel, 0, v + 0.006 + 0.012, u - 0.16 + 0.006, { rx: 0.94, t: 0.002 })); }
    g.add(B(0.124, 0.03, 0.06, 0x2a2a2b, 0, 0.03, -0.145, { t: 0.002 }));
    if (o.worn) g.add(B(0.004, 0.022, 0.05, 0x6a6a66, 0.063, 0.028, -0.14, { ink: false }));
    return g;
  }
  function galoshPair(o = {}) {
    const g = grp(); const a = galosh(o), b = galosh(o);
    a.position.set(-0.075, 0, 0); b.position.set(0.075, 0, 0.0); b.rotation.y = -0.12;
    if (o.tumbled) { b.rotation.set(0, -0.6, PI / 2); b.position.set(0.18, 0.062, 0.02); }
    return add(g, a, b);
  }
  R('arctic-galoshes', {
    name: '높은 방한 덧신(arctics) 한 켤레', room: '체스터의 방', kind: 'hand', size: [0.29, 0.25, 0.35],
    desc: '원작 VIII: "a pair of high arctics which had been thrown carelessly under a boot-shelf" — 발자국 본과 같은 크기(8~10호 구두 위). XV: 리넨 벽장에서 찾은 다른 켤레는 "There\'s a worn place here which corresponds to an indentation on the cast" — 뒤꿈치 옆면이 닳았다. 고증 추정: 검은 고무 하부와 천 상부, 쇠 버클 4개, 길이 34cm. 상태: o.worn 이면 켤레 B(뒤꿈치 옆면 닳음), o.tumbled 이면 한 짝이 옆으로 넘어져 있다.',
    build: (o = {}) => galoshPair(o),
  });

  R('chester-clothes-closet', {
    name: '체스터의 붙박이 옷장(펜던트 전구)', room: '체스터의 방', kind: 'floor', size: [1.4, 2.7, 0.78],
    desc: '원작 VIII: 히스가 옷장 문을 열고 "turned on a pendant electric light just inside"; 부츠 선반 밑에 덧신이 아무렇게나 던져져 있었다. 고증 추정: 벽에 붙인 붙박이 상자 1.4×2.7×0.75m, 마호가니색 판문, 모자 선반, 옷걸이 봉의 양복과 코트, 부츠 선반. 상태: o.open 이면 문이 열리고, o.lit 이면 전구가 켜지고, o.galoshes(기본 켜짐) 덧신이 선반 밑에 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.4, H = 2.7, D = 0.75, fz = D / 2;
      [-1, 1].forEach((s) => g.add(B(0.04, H, D, C.mahD, s * (W / 2 - 0.02), H / 2, 0, { t: 0.005 })));
      g.add(B(W, 0.04, D, C.mahD, 0, H - 0.02, 0, { t: 0.005 }), B(W - 0.08, 2.62, 0.02, 0x3a2e24, 0, 1.33, -fz + 0.01, { ink: false }), B(W - 0.08, 0.02, D - 0.04, C.oakD, 0, 0.01, 0, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.25, H, 0.04, C.mah, s * (W / 2 - 0.125), H / 2, fz - 0.02, { t: 0.004 })));
      g.add(B(0.9, 0.38, 0.04, C.mah, 0, H - 0.19, fz - 0.02, { t: 0.004 }));
      const leaf = grp(B(0.88, 2.3, 0.035, C.mah, 0.44, 1.15, 0, { t: 0.004 }));
      [[0.6, 1.6], [0.6, 0.5]].forEach(([h, y]) => leaf.add(B(0.66, h - 0.1, 0.012, C.mahL, 0.44, y + (h - 0.6) * 0.5, 0.022, { t: 0.002 })));
      leaf.add(S(0.022, C.brass, 0.8, 1.05, 0.04));
      leaf.position.set(-0.45, 0, fz - 0.02); if (o.open) leaf.rotation.y = -1.75; g.add(leaf);
      g.add(B(W - 0.1, 0.025, 0.4, C.pine, 0, 2.05, -0.15, { t: 0.003 }));
      g.add(Y(0.012, 0.012, W - 0.1, C.brass, 0, 1.92, 0.0, { rz: PI / 2 }));
      [[-0.4, 0x4a4e52], [-0.22, 0x5a4a3a], [-0.05, 0x2f3a52], [0.12, 0x6a6048], [0.32, 0x3a3a3a]].forEach(([x, c]) => g.add(B(0.07, 1.0, 0.5, c, x, 1.4, 0.0, { t: 0.004 })));
      [[-0.3, 0x3a3a3a], [0.2, 0x7a6a4a]].forEach(([x, c]) => { g.add(Y(0.1, 0.1, 0.012, c, x, 2.069, -0.15, { seg: 16 }), Y(0.07, 0.075, 0.1, c, x, 2.12, -0.15, { seg: 16 })); });
      g.add(B(W - 0.1, 0.025, 0.35, C.pine, 0, 0.26, -0.18, { t: 0.003 }));
      [-0.4, 0.0, 0.4].forEach((x) => g.add(B(0.02, 0.24, 0.3, C.pine, x, 0.13, -0.2, { t: 0.002 })));
      [-0.35, -0.2, 0.15, 0.3].forEach((x, i) => g.add(B(0.1, 0.12, 0.28, i < 2 ? 0x2a1d16 : 0x5a3a22, x, 0.335, -0.2, { t: 0.003 })));
      g.add(rod([0.1, H - 0.04, 0.05], [0.1, H - 0.3, 0.05], 0.004, C.ink, { ink: false }));
      g.add(Y(0.016, 0.016, 0.04, C.brass, 0.1, H - 0.32, 0.05), S(0.03, o.lit ? BULB_ON : BULB_OFF, 0.1, H - 0.37, 0.05, { ink: false, s: [1, 1.2, 1] }));
      if (o.galoshes !== false) { const ga = galoshPair({ tumbled: true }); ga.position.set(-0.1, 0.02, 0.12); ga.rotation.y = 0.4; g.add(ga); }
      return g;
    },
  });

  R('hydrotherapy-book', {
    name: '『Hydrotherapy and Constipation』', room: '체스터의 방', kind: 'hand', size: [0.18, 0.02, 0.12],
    desc: '원작 VIII: 체스터의 손이 늘어진 의자 팔걸이 바로 밑 바닥에서 주운 "a small book" — "Hydrotherapy and Constipation". 읽던 중 일어나지도 않았다는 증거. 고증 추정: 작은 갈색 천 장정 18×12cm.',
    build: () => lyingBook('hydro', 0.18, 0.02, 0.12, 0x6a5a3a, (x, w, h) => {
      x.strokeStyle = '#2a2018'; x.lineWidth = 2; x.strokeRect(5, 5, w - 10, h - 10);
      textLines(x, ['HYDRO-', 'THERAPY', 'AND', 'CONSTI-', 'PATION'], w / 2, h * 0.22, 17, 'bold 14px serif', '#1e1812');
    }),
  });

  R('chester-cellaret', {
    name: '열린 술 캐비닛(셀러렛)', room: '체스터의 방', kind: 'floor', size: [0.93, 1.34, 0.81],
    desc: '원작 VIII: "an open cellaret stood in one corner". 금주법 시대였지만 체스터는 위스키·코냑을 둔다. 고증 추정: 마호가니 셀러렛 0.7×1.05×0.45m, 문이 열린 상태(기본), 위스키 병·디캔터·하이볼 잔·소다 사이펀. 상태: o.closed 이면 문이 닫힌다.',
    build: (o = {}) => {
      const g = grp(); const W = 0.7, D = 0.45, b = 0.16, h = 0.85;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(Y(0.022, 0.016, b, C.mah, sx * (W / 2 - 0.04), b / 2, sz * (D / 2 - 0.04), { seg: 8 })));
      [-1, 1].forEach((s) => g.add(B(0.025, h, D, C.mah, s * (W / 2 - 0.0125), b + h / 2, 0, { t: 0.004 })));
      g.add(B(W, 0.025, D, C.mah, 0, b + 0.0125, 0, { t: 0.004 }), B(W + 0.03, 0.03, D + 0.03, C.mahL, 0, b + h + 0.015, 0, { t: 0.004 }));
      g.add(B(W - 0.05, h, 0.015, C.mahD, 0, b + h / 2, -D / 2 + 0.008, { ink: false }), B(W - 0.05, 0.02, D - 0.04, C.mah, 0, b + 0.45, 0, { t: 0.003 }));
      [-1, 1].forEach((s) => {
        const leaf = grp(B(W / 2 - 0.01, h - 0.02, 0.022, C.mah, -s * (W / 4 - 0.005), 0, 0, { t: 0.003 }), B(W / 2 - 0.08, h - 0.12, 0.008, C.mahL, -s * (W / 4 - 0.005), 0, 0.014, { t: 0.002 }));
        leaf.add(S(0.012, C.brass, -s * (W / 2 - 0.05), 0, 0.02));
        leaf.position.set(s * (W / 2), b + h / 2, D / 2 + 0.011); if (!o.closed) leaf.rotation.y = s * 1.85; g.add(leaf);
      });
      [[-0.2, 0x2f4a2a], [-0.06, 0x6a3a1a], [0.1, 0x3a2a1a]].forEach(([x, c]) => g.add(lathe([[0.035, 0], [0.036, 0.2], [0.014, 0.25], [0.012, 0.3], [0.014, 0.31], [0, 0.31]], T.mat(c, { transparent: true, opacity: 0.85 }), x, b + 0.025, 0.0, { seg: 12 })));
      g.add(lathe([[0.05, 0], [0.06, 0.06], [0.05, 0.14], [0.018, 0.2], [0.02, 0.24], [0, 0.25]], CRYSTAL, -0.12, b + 0.46, 0.0, { seg: 14, ink: false }), S(0.02, CRYSTAL, -0.12, b + 0.73, 0, { ink: false }));
      [0.08, 0.18].forEach((x) => g.add(lathe([[0, 0], [0.03, 0.002], [0.032, 0.11], [0.03, 0.11], [0.028, 0.006], [0, 0.006]], GLASS, x, b + 0.46, 0.02, { seg: 12, ink: false })));
      g.add(Y(0.045, 0.045, 0.22, T.mat(0x6a8aa0, { transparent: true, opacity: 0.7 }), 0.15, b + h + 0.14, -0.05, { seg: 14, ink: false }), B(0.04, 0.08, 0.1, C.nickel, 0.15, b + h + 0.29, -0.04, { t: 0.002 }));
      return g;
    },
  });

  R('chesterfield-golf', {
    name: '태피스트리 체스터필드와 골프채', room: '체스터의 방', kind: 'floor', size: [2.0, 0.92, 0.9],
    desc: '원작 VIII: "a collection of golf-clubs lay on the tapestried Chesterfield" — 골프광 체스터. 고증 추정: 팔걸이와 등받이 높이가 같은 단추 누빔 체스터필드 2.0×0.88×0.9m, 바랜 꽃무늬 태피스트리 천, 히코리 자루 골프채 5개(쇠 머리 3, 감나무 머리 2).',
    build: () => {
      const g = grp(); const tp = 0x6b5a3e;
      const tap = tmat('tapestry', tx('tapestry', 128, 64, (x, w, h) => { x.fillStyle = '#5a4a32'; x.fillRect(0, 0, w, h); const r = rnd(21); for (let i = 0; i < 30; i++) { x.fillStyle = ['#8a5a3a', '#6a7a4a', '#a8885a', '#7a3a2a'][i % 4]; x.beginPath(); x.arc(r() * w, r() * h, 3 + r() * 4, 0, 7); x.fill(); } }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(S(0.035, C.walnut, sx * 0.92, 0.035, sz * 0.38)));
      g.add(B(2.0, 0.3, 0.9, tp, 0, 0.22, 0, { t: 0.005 }), plane(1.98, 0.28, tap, 0, 0.22, 0.451));
      [-0.42, 0.42].forEach((x) => g.add(B(0.8, 0.12, 0.62, tp, x, 0.43, 0.1, { t: 0.004 })));
      g.add(B(2.0, 0.42, 0.2, tp, 0, 0.58, -0.35, { t: 0.005 }), plane(1.6, 0.4, tap, 0, 0.6, -0.249));
      g.add(Y(0.1, 0.1, 2.0, tp, 0, 0.79, -0.35, { rz: PI / 2, seg: 14 }));
      [-1, 1].forEach((s) => { g.add(B(0.2, 0.42, 0.9, tp, s * 0.9, 0.58, 0, { t: 0.005 })); g.add(Y(0.11, 0.11, 0.9, tp, s * 0.9, 0.8, 0, { rx: PI / 2, seg: 14 })); });
      [[-0.35, 0.58], [0, 0.58], [0.35, 0.58]].forEach(([x, y]) => g.add(S(0.012, 0x3a2e1e, x, y, -0.248, { ink: false })));
      [[-0.75, 0.05, 0.25, 0.15, 'i'], [-0.7, 0.12, 0.28, 0.0, 'i'], [-0.6, 0.0, 0.3, -0.1, 'w'], [-0.5, 0.15, 0.3, 0.2, 'w'], [-0.65, 0.2, 0.25, 0.25, 'i']].forEach(([x1, z1, x2, z2, k]) => {
        g.add(rod([x1, 0.5, z1], [x2, 0.505, z2], 0.006, 0x8a6a3a));
        g.add(rod([x1, 0.5, z1], [x1 + 0.2 * Math.sign(x2 - x1), 0.501, z1 + (z2 - z1) * 0.2], 0.011, C.leather));
        if (k === 'i') g.add(B(0.07, 0.012, 0.035, C.steel, x2 + 0.02, 0.5, z2, { ry: 0.3, t: 0.002 }));
        else g.add(S(0.03, 0x6a3a1a, x2 + 0.03, 0.505, z2, { s: [1.4, 0.8, 1] }));
      });
      return g;
    },
  });

  // =====================================================================
  // 방 5. 리넨 벽장
  // =====================================================================
  R('linen-closet', {
    name: '계단 머리의 작은 리넨 벽장', room: '리넨 벽장', kind: 'floor', size: [1.28, 2.5, 1.68],
    desc: '원작 XV: "Tucked away in the rear of the little linen-closet at the head of the stairs." XVI: "there were the galoshes tucked under an old drugget." 렉스가 들은 "a door closed softly"의 정체(XI). 고증 추정: 안치수 1.2×1.6m, 흰 칠 소나무 판벽, 리넨 선반 8개(0.95m 위), 안쪽 바닥의 낡은 거친 모직 드러깃. 앞면(+z)이 복도 쪽 문. 상태: o.open 문 열림, o.lifted 드러깃을 들춤, o.galoshes(기본 켜짐) 그 밑의 덧신.',
    build: (o = {}) => {
      const g = grp(); const W = 1.2, D = 1.6, H = 2.5, w = C.pineW;
      [-1, 1].forEach((s) => g.add(B(0.04, H, D, w, s * (W / 2 + 0.02), H / 2, 0, { t: 0.005 })));
      g.add(B(W, H, 0.04, w, 0, H / 2, -D / 2 - 0.02, { t: 0.005 }), B(W, 0.02, D, C.pine, 0, 0.01, 0, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.225, H, 0.04, w, s * 0.4875, H / 2, D / 2 + 0.02, { t: 0.004 })));
      g.add(B(0.75, 0.3, 0.04, w, 0, H - 0.15, D / 2 + 0.02, { t: 0.004 }));
      const leaf = grp(B(0.74, 2.18, 0.035, w, 0.37, 1.09, 0, { t: 0.004 }));
      [1.6, 0.6].forEach((y) => leaf.add(B(0.56, 0.8, 0.01, 0xd6cfba, 0.37, y, 0.02, { t: 0.002 })));
      leaf.add(B(0.03, 0.06, 0.02, C.brass, 0.68, 1.05, 0.03, { t: 0.002 }));
      leaf.position.set(-0.375, 0, D / 2 + 0.06); if (o.open) leaf.rotation.y = -1.6; g.add(leaf);
      const linen = [C.white, C.linen, 0xe0d8c8, 0xd8dde0];
      [0.95, 1.35, 1.75, 2.15].forEach((y, i) => {
        g.add(B(W, 0.025, 0.4, C.pine, 0, y, -D / 2 + 0.2, { t: 0.003 }));
        g.add(B(0.4, 0.025, D - 0.4, C.pine, -W / 2 + 0.2, y, 0.2, { t: 0.003 }));
        g.add(B(0.38, 0.1 + (i % 2) * 0.04, 0.32, linen[i], 0.3, y + 0.065 + (i % 2) * 0.02, -D / 2 + 0.2, { t: 0.003 }));
        g.add(B(0.34, 0.12, 0.34, linen[(i + 1) % 4], -0.18, y + 0.073, -D / 2 + 0.2, { t: 0.003 }));
        g.add(B(0.32, 0.09, 0.4, linen[(i + 2) % 4], -W / 2 + 0.2, y + 0.058, 0.35, { t: 0.003 }));
      });
      const dr = 0x7a4a3a, galo = o.galoshes !== false;
      if (o.lifted) {
        g.add(B(1.1, 0.012, 0.4, dr, 0, 0.026, -0.2, { t: 0.002 }), B(1.1, 0.012, 0.4, dr, 0, 0.04, -0.62, { t: 0.002 }));
      } else {
        g.add(B(1.1, 0.012, 0.8, dr, 0, 0.026, -0.4, { t: 0.002 }));
        if (galo) g.add(B(0.36, 0.24, 0.44, dr, 0.15, 0.14, -0.45, { t: 0.004 }));
      }
      if (galo && o.lifted) { const ga = galoshPair({ worn: true }); ga.position.set(0.15, 0.02, -0.45); ga.rotation.y = PI / 2; g.add(ga); }
      return g;
    },
  });

  // =====================================================================
  // 방 6. 렉스의 방
  // =====================================================================
  R('tudor-mantel-rex', {
    name: '렉스 방의 튜더 벽난로(에이다 방의 복제)', room: '렉스의 방', kind: 'wall', size: [2.02, 2.31, 0.5],
    desc: '원작 XIV: "the Tudor fireplace in the centre of the left wall—a duplication of the fireplace in Ada\'s room". 렉스는 이 앞에서 쓰러져 있었다. XVII: 지문이 "on the woodwork above the mantel"에서도 나왔다. 숨은 패널은 앞에서 봐서 가운데 왼쪽 두 번째, 아랫줄(에이다 쪽 패널의 바로 맞은편). 상태: o.open 숨은 패널 열림, o.prints 맨틀 위 목조부의 지문 가루.',
    build: (o = {}) => tudorMantel('rex', o),
  });

  R('rex-bookcase', {
    name: '렉스의 책장(벽 한 칸)', room: '렉스의 방', kind: 'wall', size: [1.2, 2.4, 0.34],
    desc: '원작 XIV: "The walls ... were lined with books; and pamphlets and papers were piled in every available nook. The chamber resembled a student\'s workshop more than a bedroom." 수학·천문학 책. 고증 추정: 칠 안 한 참나무 개방 책장 1.2×2.4×0.32m, 6단, 꽉 찬 책과 눕혀 쌓은 책, 끼워 둔 종이.',
    build: () => {
      const g = grp(); const W = 1.2, H = 2.4, D = 0.32;
      [-1, 1].forEach((s) => g.add(B(0.03, H, D, C.oakL, s * (W / 2 - 0.015), H / 2, D / 2, { t: 0.004 })));
      g.add(B(W, 0.04, D + 0.02, C.oakL, 0, H - 0.02, D / 2 + 0.01, { t: 0.004 }), B(W, 0.1, D, C.oak, 0, 0.05, D / 2, { t: 0.004 }), B(W - 0.06, H - 0.1, 0.01, C.oakD, 0, H / 2, 0.005, { ink: false }));
      for (let i = 0; i < 6; i++) {
        const y = 0.1 + i * 0.38;
        g.add(B(W - 0.06, 0.025, D - 0.02, C.oakL, 0, y, D / 2, { t: 0.003 }));
        g.add(plane(W - 0.08, 0.3, amat('spines-rex' + i, spines('rex' + i, 31 + i * 7, PAL_REX)), 0, y + 0.0125 + 0.15, 0.27));
      }
      for (let k = 0; k < 3; k++) g.add(B(0.24, 0.035, 0.17, PAL_REX.map((c) => parseInt(c.slice(1), 16))[k + 2], 0.42, 0.9 + k * 0.036, 0.2, { ry: k * 0.1, t: 0.002 }));
      g.add(B(0.04, 0.26, 0.2, 0x7a2a24, -0.44, 1.39, 0.2, { rz: 0.3, t: 0.002 }));
      [[0.1, 0.62], [-0.2, 1.76]].forEach(([x, y]) => g.add(B(0.18, 0.004, 0.24, C.paper, x, y, 0.2, { rz: 0.05, t: 0.001 })));
      g.add(B(0.4, 0.08, 0.26, C.paperY, -0.2, H + 0.04, 0.16, { ry: 0.1, t: 0.002 }));
      return g;
    },
  });

  R('rex-work-table', {
    name: '렉스의 작업 탁자(컴퍼스와 T자)', room: '렉스의 방', kind: 'floor', size: [1.4, 1.24, 0.8],
    desc: '원작 IV: 체스터 — "his infernal books and compasses and T-squares". 수학과 천문학(다락에 망원경을 두고 싶어 했다). 고증 추정: 참나무 도서관 탁자 1.4×0.76×0.8m, 기울인 제도판과 T자, 컴퍼스, 별자리 도면, 잉크병, 녹색 유리 갓의 학생용 스탠드.',
    build: () => {
      const g = grp(); const W = 1.4, D = 0.8, top = 0.76;
      g.add(B(W, 0.035, D, C.oak, 0, top - 0.0175, 0, { t: 0.005 }), B(W - 0.1, 0.1, D - 0.1, C.oakD, 0, top - 0.085, 0, { t: 0.004 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.06, top - 0.035, 0.06, C.oak, sx * (W / 2 - 0.06), (top - 0.035) / 2, sz * (D / 2 - 0.06), { t: 0.004 })));
      const board = grp(B(0.75, 0.02, 0.55, C.pine, 0, 0, 0, { t: 0.003 }));
      const chart = tx('starchart', 160, 120, (x, w, h) => { x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a7a9a'; x.lineWidth = 1; for (let r = 15; r < 80; r += 15) { x.beginPath(); x.arc(w / 2, h / 2, r, 0, 7); x.stroke(); } for (let a = 0; a < 12; a++) { x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + Math.cos(a * 0.52) * 80, h / 2 + Math.sin(a * 0.52) * 80); x.stroke(); } const r = rnd(9); x.fillStyle = '#1a1a2a'; for (let i = 0; i < 40; i++) { x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 1.5, 0, 7); x.fill(); } });
      board.add(flat(0.6, 0.45, tmat('starchart', chart), 0, 0.011, 0));
      board.add(B(0.62, 0.004, 0.04, 0xd8c8a0, 0.05, 0.016, 0.12, { t: 0.001 }), B(0.04, 0.014, 0.16, C.walnut, -0.27, 0.02, 0.12, { t: 0.002 }));
      board.position.set(-0.25, top + 0.06, -0.02); board.rotation.x = 0.16; g.add(board);
      g.add(B(0.02, 0.07, 0.5, C.oakD, -0.25, top + 0.035, -0.25, { t: 0.002 }));
      g.add(rod([0.25, top + 0.005, 0.2], [0.29, top + 0.1, 0.25], 0.003, C.nickel), rod([0.33, top + 0.005, 0.2], [0.29, top + 0.1, 0.25], 0.003, C.nickel), S(0.008, C.nickel, 0.29, top + 0.105, 0.25, { ink: false }));
      g.add(Y(0.025, 0.028, 0.05, T.mat(0x1a2a3a, { transparent: true, opacity: 0.85 }), 0.42, top + 0.025, 0.12, { seg: 12 }), Y(0.012, 0.012, 0.012, C.ink, 0.42, top + 0.056, 0.12));
      [0, 1, 2].forEach((k) => g.add(B(0.2 - k * 0.01, 0.04, 0.27, [0x3c4a5a, 0x7a2a24, 0x2f4a3a][k], 0.45, top + 0.02 + k * 0.04, -0.2, { ry: k * 0.12, t: 0.002 })));
      g.add(Y(0.07, 0.08, 0.03, C.brass, -0.55, top + 0.015, -0.25, { seg: 16 }), Y(0.008, 0.008, 0.42, C.brass, -0.55, top + 0.24, -0.25, { seg: 8 }));
      g.add(Y(0.045, 0.045, 0.07, C.brass, -0.48, top + 0.3, -0.25, { rz: PI / 2, seg: 12 }));
      g.add(lathe([[0.03, 0.05], [0.06, 0.03], [0.11, -0.03], [0.12, -0.05], [0.11, -0.052]], T.mat(0x2f6a3a, { transparent: true, opacity: 0.9 }), -0.38, top + 0.36, -0.25, { seg: 16, ink: false }));
      g.add(S(0.03, BULB_OFF, -0.38, top + 0.34, -0.25, { ink: false }));
      return g;
    },
  });

  R('rex-daybed', {
    name: '렉스 방의 데이베드', room: '렉스의 방', kind: 'floor', size: [1.9, 0.78, 0.75],
    desc: '원작 렉스 침실 도면: 동쪽 앞 모서리의 데이베드. 고증 추정: 한쪽 끝이 둥글게 올라간 빅토리아식 긴 의자 1.9×0.75m, 바랜 녹색 천, 구겨진 격자무늬 무릎 담요와 펼쳐 엎어 둔 책.',
    build: () => {
      const g = grp(); const W = 1.9, D = 0.75, up = 0x5e6a4a;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0.025, 0], [0.035, 0.05], [0.02, 0.1], [0.03, 0.14]], C.walnut, sx * (W / 2 - 0.06), 0, sz * (D / 2 - 0.06), { seg: 10 })));
      g.add(B(W, 0.14, D, C.walnut, 0, 0.2, 0, { t: 0.004 }), B(W - 0.04, 0.16, D - 0.04, up, 0, 0.35, 0, { t: 0.004 }));
      g.add(B(0.18, 0.36, D, up, -W / 2 + 0.09, 0.55, 0, { t: 0.004 }), Y(0.12, 0.12, D, up, -W / 2 + 0.06, 0.66, 0, { rx: PI / 2, seg: 14 }));
      g.add(B(0.6, 0.06, 0.5, 0x7a4a3a, 0.35, 0.46, 0.05, { ry: 0.3, rz: 0.06, t: 0.003 }), B(0.4, 0.05, 0.4, 0x5a3a3a, 0.55, 0.49, -0.05, { ry: -0.4, t: 0.003 }));
      g.add(B(0.3, 0.12, 0.6, C.white, -0.7, 0.48, 0, { t: 0.003 }));
      const b = book(0.03, 0.22, 0.15, 0x3c4a5a, null); b.rotation.set(0, 0.5, PI / 2 - 0.2); b.position.set(0.1, 0.44, 0.12); g.add(b);
      return g;
    },
  });

  R('pamphlet-pile', {
    name: '팸플릿과 서류 더미', room: '렉스의 방', kind: 'floor', size: [0.47, 0.39, 0.39],
    desc: '원작 XIV(렉스 방: "pamphlets and papers were piled in every available nook"), XVIII(서재: "Beneath the windows and in the corners were piles of pamphlets and portfolios"). 고증 추정: 0.45×0.35m 바닥 더미, 크기와 색이 다른 팸플릿 층, 맨 위 끈으로 묶은 판지 포트폴리오. 두 방에 같이 쓴다.',
    build: () => {
      const g = grp(); const r = rnd(17); let y = 0;
      const cols = [C.paper, C.paperY, 0xc8c4b4, 0xb8c0c4, 0xd8c8a0, 0xa89878];
      for (let i = 0; i < 11; i++) { const h = 0.02 + r() * 0.03; g.add(B(0.3 + r() * 0.1, h, 0.24 + r() * 0.07, cols[i % cols.length], (r() - 0.5) * 0.04, y + h / 2, (r() - 0.5) * 0.04, { ry: (r() - 0.5) * 0.5, t: 0.002 })); y += h; }
      g.add(B(0.4, 0.025, 0.3, 0x4a3a2a, 0, y + 0.0125, 0, { ry: 0.08, t: 0.003 }), B(0.012, 0.03, 0.31, 0xa8946e, 0.05, y + 0.013, 0, { ry: 0.08, ink: false }));
      return g;
    },
  });

  // =====================================================================
  // 방 7. 토바이어스의 잠긴 서재
  // =====================================================================
  R('library-door', {
    name: '서재의 묵직한 참나무 문', room: '서재', kind: 'wall', size: [1.52, 2.82, 0.18],
    desc: '원작 XVIII: "The lock works rather easily, considering its twelve years of desuetude ... the massive oak door. And the hinges don\'t even creak." 안쪽 문손잡이에는 먼지가 없었다("There\'s no sign of dust"). 고증 추정: 1.1×2.6m, 두께 7cm 참나무, 돋을 판 6칸, 무쇠 띠 경첩과 상자 자물쇠, 놋쇠 공 손잡이(서재 쪽에서 본 면). 상태: o.open 이면 안쪽으로 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.1, H = 2.6;
      [-1, 1].forEach((s) => g.add(B(0.14, H + 0.12, 0.1, C.oakD, s * (W / 2 + 0.07), (H + 0.12) / 2, 0.05, { t: 0.006 })));
      g.add(B(W + 0.42, 0.2, 0.12, C.oakD, 0, H + 0.12, 0.06, { t: 0.006 }));
      const leaf = grp(B(W, H, 0.07, C.oak, W / 2, H / 2, 0, { t: 0.006 }));
      [0.45, 1.3, 2.1].forEach((y, r) => [-1, 1].forEach((s) => leaf.add(B(0.4, r === 1 ? 0.7 : 0.62, 0.02, C.oakL, W / 2 + s * 0.24, y, 0.04, { t: 0.003 }))));
      [0.35, 2.25].forEach((y) => leaf.add(B(0.55, 0.05, 0.012, C.iron, 0.28, y, 0.041, { t: 0.002 })));
      leaf.add(B(0.2, 0.15, 0.045, C.iron, W - 0.17, 1.05, 0.055, { t: 0.003 }), B(0.012, 0.03, 0.002, DARK, W - 0.12, 1.0, 0.078, { ink: false }));
      leaf.add(S(0.03, C.brass, W - 0.2, 1.0, 0.11), Y(0.008, 0.008, 0.04, C.brass, W - 0.2, 1.0, 0.085, { rx: PI / 2 }));
      leaf.position.set(-W / 2, 0, 0.04); if (o.open) leaf.rotation.y = -1.3; g.add(leaf);
      return g;
    },
  });

  function buildKey() {
    const g = grp(); const st = C.steel;
    g.add(Y(0.0055, 0.0055, 0.1, st, 0.005, 0.006, 0, { rz: PI / 2, seg: 10 }));
    g.add(Y(0.008, 0.008, 0.012, C.brass, -0.048, 0.006, 0, { rz: PI / 2, seg: 10 }));
    g.add(tor(0.024, 0.004, st, -0.078, 0.006, 0, { rx: PI / 2, ts: 20 }));
    [[-0.078, 0.011], [-0.078, -0.011], [-0.067, 0], [-0.089, 0]].forEach(([x, z]) => g.add(tor(0.0075, 0.0018, st, x, 0.006, z, { rx: PI / 2, ts: 12 })));
    g.add(S(0.004, C.brass, -0.078, 0.006, 0, { ink: false }));
    [-1, 1].forEach((s) => { g.add(B(0.026, 0.008, 0.018, st, 0.042, 0.006, s * 0.014, { t: 0.002 })); g.add(B(0.004, 0.009, 0.008, DARK, 0.04, 0.006, s * 0.018, { ink: false })); });
    return g;
  }
  R('library-key', {
    name: '서재 열쇠(이중 비트)', room: '서재', kind: 'hand', size: [0.16, 0.012, 0.05],
    desc: '원작 XVIII: "a long, old-fashioned instrument with a double bit and a filigreed bow" — 그린 부인 방 칠기 하이보이 맨 윗서랍의 상아 보석함 속에 있었다. 에이다는 이것을 본뜬 복제 열쇠를 썼다(밴스 추정). 고증 추정: 길이 16cm 흑철, 양쪽 비트와 홈, 금속 세공 고리 손잡이, 놋쇠 깃.',
    build: () => buildKey(),
  });

  // 서재 책장 몸체(칸 8단)
  function libShelf(g, W, seedBase, skip) {
    const H = 3.2, D = 0.4;
    [-1, 1].forEach((s) => g.add(B(0.05, H, D, C.oak, s * (W / 2 - 0.025), H / 2, D / 2, { t: 0.005 })));
    g.add(B(W, 0.12, D, C.oakD, 0, 0.06, D / 2, { t: 0.005 }), B(W - 0.08, H - 0.12, 0.01, C.oakD, 0, H / 2 + 0.06, 0.005, { ink: false }));
    g.add(B(W + 0.1, 0.1, D + 0.06, C.oak, 0, H + 0.05, D / 2 + 0.03, { t: 0.006 }), B(W + 0.04, 0.06, D + 0.02, C.oakL, 0, H - 0.03, D / 2 + 0.01, { t: 0.004 }));
    for (let i = 0; i < 8; i++) {
      const y = 0.12 + i * 0.385;
      if (i) g.add(B(W - 0.1, 0.025, D - 0.03, C.oak, 0, y, D / 2, { t: 0.003 }));
      if (!(skip && skip.includes(i))) g.add(plane(W - 0.12, 0.3, amat('spines-lib' + ((seedBase + i) % 9), spines('lib' + ((seedBase + i) % 9), 101 + ((seedBase + i) % 9) * 13, PAL_LIB, true)), 0, y + 0.0125 + 0.15, 0.33));
    }
    return { H, D };
  }
  R('library-bookcase', {
    name: '서재의 개방형 서가(한 칸)', room: '서재', kind: 'wall', size: [1.9, 3.82, 0.55],
    desc: '원작 XVIII: "The walls were lined with open bookshelves which reached from the floor nearly to the ceiling, leaving only space enough for a row of marble busts and squat bronze vases", "along the moulding of the bookcases hung gargoyles and old prints yellow with age". 9개 언어의 범죄학 장서(미주 20). 고증 추정: 참나무 1.8×3.2m 8단, 먼지 앉은 책등, 위에 대리석 흉상과 청동 꽃병, 몰딩에 매단 가고일과 판화.',
    build: () => {
      const g = grp(); const { H, D } = libShelf(g, 1.8, 0);
      const y = H + 0.1;
      g.add(B(0.18, 0.08, 0.16, C.marbleV, -0.45, y + 0.04, 0.2, { t: 0.004 }), lathe([[0.05, 0], [0.16, 0.06], [0.17, 0.16], [0.1, 0.24], [0.05, 0.26]], C.marble, -0.45, y + 0.08, 0.2, { seg: 16 }), S(0.1, C.marble, -0.45, y + 0.42, 0.2, { s: [0.85, 1.1, 0.95] }));
      g.add(lathe([[0.06, 0], [0.13, 0.05], [0.14, 0.14], [0.08, 0.22], [0.09, 0.26], [0.0, 0.26]], C.bronze, 0.45, y, 0.2, { seg: 16 }));
      [-0.7, 0.7].forEach((x) => { g.add(S(0.06, C.stone, x, H - 0.1, D + 0.06, { s: [1, 0.9, 0.8] }), B(0.03, 0.05, 0.08, C.stone, x, H - 0.13, D + 0.11, { t: 0.002 })); });
      const pr = tx('oldprint', 96, 128, (x, w, h) => { x.fillStyle = '#d8c690'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a4a30'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12); x.beginPath(); x.arc(w / 2, h * 0.42, 22, 0, 7); x.stroke(); for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(14, 88 + i * 8); x.lineTo(w - 14, 88 + i * 8); x.stroke(); } });
      g.add(plane(0.26, 0.34, tmat('oldprint', pr), 0.15, H - 0.24, D + 0.065, { rz: 0.03 }));
      return g;
    },
  });

  function bookPair(list, tilt) {
    const g = grp(); let x = 0; const tot = list.reduce((a, b) => a + b.th + 0.004, 0);
    list.forEach((b, i) => {
      const bk = book(b.th, b.ht, 0.16, b.col, spineTex(b.k, hex(b.col), b.fg || '#c9a24a', b.lines, b.band));
      bk.position.set(-tot / 2 + x + b.th / 2, 0, i % 2 ? 0.012 : 0); if (tilt && i === list.length - 1) { bk.rotation.z = -0.1; bk.position.y = 0.004; }
      x += b.th + 0.004; g.add(bk);
    });
    return g;
  }
  const GROSS = () => bookPair([
    { k: 'gross1', th: 0.045, ht: 0.235, col: 0x8d8f8a, band: '#2a2420', lines: [['GROSS', 11, 60], ['HANDBUCH', 8, 80], ['FÜR UNTER-', 7, 98], ['SUCHUNGS-', 7, 112], ['RICHTER', 8, 126], ['I', 16, 170]] },
    { k: 'gross2', th: 0.055, ht: 0.235, col: 0x8d8f8a, band: '#2a2420', lines: [['GROSS', 11, 60], ['HANDBUCH', 8, 80], ['FÜR UNTER-', 7, 98], ['SUCHUNGS-', 7, 112], ['RICHTER', 8, 126], ['II', 16, 170]] },
  ]);
  const POISON = () => bookPair([
    { k: 'blyth', th: 0.05, ht: 0.225, col: 0x6a2a24, lines: [['BLYTH', 10, 40], ['POISONS', 9, 80], ['THEIR', 7, 100], ['EFFECTS', 7, 114], ['AND', 7, 128], ['DETECTION', 6, 142]] },
    { k: 'glaister', th: 0.06, ht: 0.235, col: 0x2f4a3a, lines: [['GLAISTER', 9, 40], ['MEDICAL', 8, 84], ['JURIS-', 8, 100], ['PRUDENCE', 7, 116], ['TOXICOLOGY', 6, 136]] },
  ], true);
  const HYSTERIA = () => bookPair([
    { k: 'bruegel', th: 0.016, ht: 0.23, col: 0xd8c8a0, fg: '#3a2e20', lines: [['BRÜGEL-', 8, 40], ['MANN', 8, 54], ['ÜBER', 7, 90], ['HYSTE-', 7, 104], ['RISCHE', 7, 118], ['DÄMMER-', 7, 132], ['ZUSTÄNDE', 6, 146]] },
    { k: 'schwarz', th: 0.022, ht: 0.225, col: 0x7a8a9a, fg: '#1e2228', lines: [['SCHWARZ-', 8, 40], ['WALD', 8, 54], ['HYSTERO-', 7, 92], ['PARALYSE', 7, 106], ['UND SOM-', 7, 120], ['NAMBU-', 7, 134], ['LISMUS', 7, 148]] },
  ], true);
  R('gross-handbuch', {
    name: '한스 그로스 『예심판사 핸드북』 2권', room: '서재', kind: 'hand', size: [0.11, 0.235, 0.16],
    desc: '원작 XVIII: "An old two-volume edition of Professor Hans Gross\'s Handbuch für Untersuchungsrichter als System der Kriminalistik" — 독서 의자 앞 서가 아래서 두 번째 칸, 최근 손댄 유일한 책. 에이다의 교본(자해 위장, 다리 위 끈과 돌, 발자국 위조, 자동 사격 장치의 사례 쪽). 고증 추정: 회색 천 장정 독일어 원서, 검은 가죽 책등 라벨에 금박.',
    build: () => GROSS(),
  });
  R('poison-books', {
    name: '독물학 책 2권(블라이스·글래스터)', room: '서재', kind: 'hand', size: [0.12, 0.24, 0.17],
    desc: '원작 XVIII: 맨 아래 칸에 제자리를 벗어나 "a little out of alignment"로 꽂힌 먼지 없는 책 — "Poisons: Their Effects and Detection, by Alexander Wynter Blyth", "Textbook of Medical Jurisprudence, Toxicology, and Public Health, by John Glaister". 고증 추정: 적갈·녹색 천 장정, 한 권이 기울어 있다.',
    build: () => POISON(),
  });
  R('hysteria-books', {
    name: '독일어 히스테리 책 2권', room: '서재', kind: 'hand', size: [0.06, 0.24, 0.17],
    desc: '원작 XVIII: "Friedrich Brügelmann\'s Über hysterische Dämmerzustände, and Schwarzwald\'s Über Hystero-Paralyse und Somnambulismus" — 모두가 그린 부인을 떠올리게 한 미끼. 독일어 책이 셋 → "서재 손님은 독일어를 잘한다". 고증 추정: 담황색 종이 표지의 얇은 학위논문형 소책자와 회청색 판지 장정.',
    build: () => HYSTERIA(),
  });

  R('vespasian-shelf', {
    name: '베스파시아누스 흉상이 올라간 좁은 서가', room: '서재', kind: 'wall', size: [0.85, 3.87, 0.46],
    desc: '원작 XVIII: 독서 의자가 "facing a narrow section of bookshelves that was surmounted by a replica of the Capitoline Museum bust of Vespasian". 아래서 두 번째 칸에 그로스 핸드북 2권, 맨 아래 칸에 삐뚤게 꽂힌 먼지 없는 책 4권. 고증 추정: 폭 0.75m 참나무 8단, 대리석 흉상 복제(높이 0.6m). 상태: o.gap 이면 그 책들을 꺼낸 빈자리.',
    build: (o = {}) => {
      const g = grp(); const { H, D } = libShelf(g, 0.75, 3, [0, 1]);
      [0, 1].forEach((i) => g.add(plane(0.3, 0.3, amat('spines-lib' + ((3 + i) % 9), spines('lib' + ((3 + i) % 9), 101 + ((3 + i) % 9) * 13, PAL_LIB, true)), 0.17, 0.12 + i * 0.385 + 0.1625, 0.33)));
      if (!o.gap) {
        const gr = GROSS(); gr.position.set(-0.22, 0.12 + 0.385 + 0.0125, 0.24); g.add(gr);
        const p1 = POISON(); p1.position.set(-0.26, 0.12 + 0.0125, 0.26); p1.rotation.y = 0.06; g.add(p1);
        const p2 = HYSTERIA(); p2.position.set(-0.13, 0.12 + 0.0125, 0.25); p2.rotation.y = -0.08; g.add(p2);
      }
      const y = H + 0.1, m = C.marble;
      g.add(B(0.2, 0.1, 0.18, C.marbleV, 0, y + 0.05, 0.2, { t: 0.004 }), Y(0.05, 0.07, 0.06, m, 0, y + 0.13, 0.2));
      g.add(lathe([[0.06, 0], [0.2, 0.05], [0.21, 0.14], [0.16, 0.22], [0.07, 0.26]], m, 0, y + 0.16, 0.2, { seg: 18 }));
      g.add(Y(0.055, 0.06, 0.08, m, 0, y + 0.45, 0.2), S(0.105, m, 0, y + 0.56, 0.21, { s: [1.0, 1.0, 1.08] }));
      [-1, 1].forEach((s) => g.add(S(0.025, m, s * 0.1, y + 0.55, 0.2, { s: [0.5, 1, 0.8] })));
      g.add(B(0.1, 0.02, 0.04, m, 0, y + 0.52, 0.3, { t: 0.002 }));
      return g;
    },
  });

  function buildSaucer(o = {}) {
    const g = grp();
    g.add(lathe([[0, 0], [0.05, 0.002], [0.068, 0.02], [0.075, 0.035], [0.071, 0.036], [0.064, 0.022], [0, 0.012]], 0xe0dccf, 0, 0, 0, { seg: 26 }));
    g.add(Y(0.064, 0.058, 0.018, C.waxS, 0, 0.022, 0, { seg: 22 }));
    g.add(Y(0.024, 0.027, 0.05, C.wax, 0, 0.056, 0, { seg: 14 }));
    [[0.02, 0.06, 0.01], [-0.015, 0.05, 0.02], [0.005, 0.045, -0.025], [0.05, 0.034, 0.03]].forEach(([x, y, z]) => g.add(S(0.008, C.wax, x, y, z, { ink: false, s: [1, 1.6, 1] })));
    g.add(Y(0.0018, 0.0018, 0.012, C.ink, 0, 0.087, 0, { ink: false, seg: 6 }));
    if (o.lit) g.add(S(0.008, BULB_ON, 0, 0.1, 0, { ink: false, s: [1, 2.2, 1] }));
    return g;
  }
  R('candle-saucer', {
    name: '촛농이 가득한 깊은 접시와 초 토막', room: '서재', kind: 'hand', size: [0.15, 0.093, 0.15],
    desc: '원작 XVIII: "On the table-arm of the chair was a deep saucer in which stood the thick stub of a candle. The saucer was almost filled with smoky wax drippings." — "It took many candles to fill that dish." 고증 추정: 지름 15cm 흰 자기 접시(그을음), 굵은 밀랍 초 토막, 흘러내린 촛농. 상태: o.lit 이면 불이 붙어 있다.',
    build: (o = {}) => buildSaucer(o),
  });

  R('wicker-reading-chair', {
    name: '낮은 등나무 독서 의자', room: '서재', kind: 'floor', size: [0.8, 0.92, 0.72],
    desc: '원작 XVIII: "a low wicker reading-chair the right arm of which was shaped into a book-rest" — 벽난로 맞은편 벽 가까이, 베스파시아누스 서가를 마주 본다. "I\'m sure that chair wasn\'t left in that position twelve years ago." 의자 먼지는 10년 치가 아니다. 고증 추정: 좌면 0.36m의 등나무 의자, 둥글게 감싼 등받이, 오른팔걸이는 폭 24cm 책 받침대. 상태: o.saucer(기본 켜짐) 팔걸이 위 촛농 접시, o.lit 촛불.',
    build: (o = {}) => {
      const g = grp();
      const wv = tx('wicker', 64, 64, (x, w, h) => { x.fillStyle = '#c8a96a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a6e3a'; x.lineWidth = 2; for (let i = 0; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j < h; j += 6) { x.strokeStyle = j % 12 ? '#a88a50' : '#7a5e30'; x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } });
      const wm = tmat('wicker', wv), wm2 = tmat('wicker2', wv, { side: THREE.DoubleSide });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(Y(0.02, 0.02, 0.33, C.wickerD, sx * 0.23, 0.165, sz * 0.23, { seg: 8 })));
      g.add(B(0.52, 0.12, 0.52, C.wickerD, 0, 0.28, 0, { mat: wm, t: 0.004 }), B(0.5, 0.05, 0.5, C.wicker, 0, 0.36, 0.0, { mat: wm, t: 0.004 }));
      g.add(M(new THREE.CylinderGeometry(0.3, 0.27, 0.5, 18, 1, true, PI / 2 + 0.15, PI - 0.3), wm2, 0, 0.64, 0.02, { ink: false }));
      g.add(tor(0.3, 0.018, C.wickerD, 0, 0.89, 0.02, { rx: -PI / 2, arc: PI - 0.3, rz: 0.15, ts: 18 }));
      g.add(Y(0.035, 0.035, 0.46, C.wickerD, -0.28, 0.58, 0.03, { rx: PI / 2, seg: 10 }), Y(0.018, 0.018, 0.22, C.wickerD, -0.28, 0.47, 0.22, { seg: 8 }));
      g.add(B(0.25, 0.03, 0.5, C.wickerD, 0.36, 0.6, 0.02, { mat: wm, t: 0.003 }), B(0.25, 0.025, 0.02, C.wickerD, 0.36, 0.625, 0.27, { t: 0.002 }));
      [[0.3, 0.2], [0.43, 0.2], [0.3, -0.18]].forEach(([x, z]) => g.add(Y(0.016, 0.016, 0.25, C.wickerD, x, 0.47, z, { seg: 8 })));
      if (o.saucer !== false) { const s = buildSaucer(o); s.position.set(0.37, 0.615, 0.0); g.add(s); }
      return g;
    },
  });

  R('library-globe', {
    name: '커다란 지구본(밑에 덧신)', room: '서재', kind: 'floor', size: [0.95, 1.23, 0.95],
    desc: '원작 XVIII: "he pointed beneath a huge geographical globe beside the desk. \'There are your galoshes, Sergeant. I thought they\'d be here.\'" 고증 추정: 30인치(지름 0.76m) 바닥형 지구본, 마호가니 받침 다리 4개와 지평환, 놋쇠 자오환, 세피아빛 옛 지도, X자 버팀대 가운데 나침반. 상태: o.galoshes 이면 다리 사이 바닥에 덧신.',
    build: (o = {}) => {
      const g = grp(); const r = 0.38, yc = 0.82;
      const map = tx('globe', 256, 128, (x, w, h) => {
        x.fillStyle = '#c8b48a'; x.fillRect(0, 0, w, h); x.fillStyle = '#9a7a4a';
        [[60, 40, 22, 16], [70, 78, 12, 22], [128, 36, 26, 14], [138, 70, 16, 22], [175, 40, 34, 18], [205, 88, 14, 10], [30, 22, 10, 6]].forEach(([cx, cy, rx, ry]) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0.3, 0, 7); x.fill(); });
        x.strokeStyle = 'rgba(90,70,40,.5)'; x.lineWidth = 1; for (let i = 0; i < w; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j < h; j += 16) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); }
        x.fillStyle = 'rgba(110,80,40,.35)'; x.fillRect(0, 0, w, h * 0.06); x.fillRect(0, h * 0.94, w, h * 0.06);
      });
      const gl = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), tmat('globe', map)); gl.position.set(0, yc, 0); gl.rotation.z = 0.41; gl.castShadow = true; T.ink(gl, 0.006, false); g.add(gl);
      g.add(tor(0.405, 0.008, C.brass, 0, yc, 0, { rz: 0.41, ts: 40 }));
      g.add(tor(0.44, 0.035, C.oakL, 0, yc, 0, { rx: PI / 2, s: [1, 1, 0.4], ts: 40 }));
      for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; g.add(lathe([[0.025, 0], [0.035, 0.05], [0.02, 0.2], [0.032, 0.45], [0.02, 0.7], [0.03, 0.8]], C.mah, Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42, { seg: 10 })); }
      g.add(rod([-0.3, 0.15, -0.3], [0.3, 0.15, 0.3], 0.018, C.mah), rod([0.3, 0.15, -0.3], [-0.3, 0.15, 0.3], 0.018, C.mah), Y(0.06, 0.06, 0.04, C.brass, 0, 0.16, 0));
      g.add(S(0.012, C.brass, -Math.sin(0.41) * 0.41, yc + Math.cos(0.41) * 0.41, 0, { ink: false }));
      if (o.galoshes) { const ga = galoshPair({ worn: true, tumbled: true }); ga.position.set(0, 0, 0.02); ga.rotation.y = 0.5; g.add(ga); }
      return g;
    },
  });

  R('library-desk', {
    name: '남쪽 끝의 거대한 평판 책상', room: '서재', kind: 'floor', size: [2.1, 0.95, 1.1],
    desc: '원작 XVIII: "At the southern end of the room was a huge flat-topped desk" — 그 옆에 지구본. 고증 추정: 참나무 파트너스 데스크 2.1×0.78×1.1m, 양쪽 서랍장, 닳은 녹색 가죽 상판, 잉크스탠드·압지대·먼지 쌓인 서류.',
    build: () => {
      const g = grp(); const W = 2.1, D = 1.1;
      [-1, 1].forEach((s) => {
        g.add(B(0.56, 0.08, 1.02, C.oakD, s * 0.74, 0.04, 0, { t: 0.004 }), B(0.55, 0.6, 1.0, C.oak, s * 0.74, 0.38, 0, { t: 0.005 }));
        [-1, 1].forEach((f) => [0.56, 0.38, 0.2].forEach((y) => g.add(B(0.48, 0.15, 0.012, C.oakL, s * 0.74, y, f * 0.506, { t: 0.002 }), ...pull(s * 0.74, y, f * 0.515))));
      });
      g.add(B(W - 1.1, 0.12, D - 0.04, C.oak, 0, 0.7, 0, { t: 0.004 }), B(W, 0.04, D, C.oakL, 0, 0.78, 0, { t: 0.005 }), B(1.8, 0.004, 0.8, 0x3a4a32, 0, 0.802, 0, { ink: false }));
      g.add(B(0.5, 0.012, 0.36, 0x2f3a2a, -0.3, 0.806, 0.15, { t: 0.002 }), B(0.42, 0.03, 0.18, C.brass, 0.4, 0.815, -0.3, { t: 0.002 }));
      [0.3, 0.5].forEach((x) => g.add(Y(0.035, 0.035, 0.06, CRYSTAL, x, 0.86, -0.3, { ink: false })));
      g.add(B(0.24, 0.006, 0.04, C.ink, 0.4, 0.833, -0.24, { ink: false }));
      [0, 1, 2].forEach((k) => g.add(B(0.3 - k * 0.02, 0.05, 0.22, [0x4a2a22, 0x2f3a2c, 0x6a5232][k], -0.75, 0.825 + k * 0.05, -0.25, { ry: k * 0.15, t: 0.002 })));
      g.add(B(0.3, 0.03, 0.4, C.paperY, 0.75, 0.815, 0.1, { ry: -0.2, t: 0.002 }));
      return g;
    },
  });

  R('carved-centre-table', {
    name: '기괴한 장식품이 놓인 긴 조각 테이블', room: '서재', kind: 'floor', size: [2.7, 1.1, 0.9],
    desc: '원작 XVIII: "in the centre stood a long carved table laden with curious and outlandish ornaments". 고증 추정: 이탈리아 르네상스풍 호두나무 리펙토리 테이블 2.6×0.8×0.9m(양 끝 조각 받침과 버팀대). 장식품은 범죄학 수집가다운 것으로 정했다: 골상학 두상, 무쇠 수갑, 모래시계, 놋쇠 아스트롤라베, 수정 구슬, 동석 조각상.',
    build: () => {
      const g = grp(); const W = 2.6, D = 0.9, top = 0.8;
      g.add(B(W, 0.06, D, C.walnut, 0, top - 0.03, 0, { t: 0.006 }), B(W - 0.1, 0.1, D - 0.1, C.oakD, 0, top - 0.11, 0, { t: 0.004 }));
      g.add(plane(W - 0.12, 0.08, tmat('gadroon', tx('gadroon', 256, 32, () => {})), 0, top - 0.11, D / 2 - 0.045));
      [-1, 1].forEach((s) => {
        g.add(B(0.16, 0.08, D - 0.1, C.walnut, s * 1.05, 0.04, 0, { t: 0.004 }));
        g.add(ext(shape([[-0.06, 0], [0.06, 0], [0.12, 0.12], [0.05, 0.3], [0.1, 0.5], [0.06, 0.62], [-0.06, 0.62], [-0.1, 0.5], [-0.05, 0.3], [-0.12, 0.12]]), 0.6, C.walnut, s * 1.05, 0.39, 0, { ry: PI / 2, cs: 4 }));
      });
      g.add(B(1.95, 0.07, 0.08, C.walnut, 0, 0.22, 0, { t: 0.004 }));
      const y = top;
      g.add(Y(0.05, 0.07, 0.04, C.ebony, -0.9, y + 0.02, 0.05), Y(0.035, 0.045, 0.08, C.cream, -0.9, y + 0.08, 0.05), S(0.1, C.cream, -0.9, y + 0.2, 0.05, { s: [0.85, 1.05, 1] }));
      const ph = tx('phreno', 64, 32, (x, w, h) => { x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2e20'; x.lineWidth = 1; for (let i = 0; i < 5; i++) x.strokeRect(4 + i * 12, 4, 10, 10); textLines(x, ['1 2 3 4 5'], w / 2, 24, 0, '8px serif', '#3a2e20'); });
      g.add(plane(0.09, 0.045, tmat('phreno', ph), -0.9, y + 0.22, 0.142));
      [-1, 1].forEach((s) => g.add(tor(0.035, 0.008, C.iron, -0.5 + s * 0.06, y + 0.008, 0.15, { rx: PI / 2, ts: 14 })));
      g.add(rod([-0.535, y + 0.008, 0.15], [-0.465, y + 0.008, 0.15], 0.004, C.iron));
      g.add(Y(0.05, 0.05, 0.015, C.walnut, -0.1, y + 0.0075, -0.15), Y(0.05, 0.05, 0.015, C.walnut, -0.1, y + 0.19, -0.15));
      g.add(lathe([[0.0, 0], [0.04, 0.02], [0.035, 0.06], [0.006, 0.085], [0.035, 0.11], [0.04, 0.15], [0, 0.17]], GLASS, -0.1, y + 0.012, -0.15, { seg: 14, ink: false }));
      [0, 1, 2].forEach((i) => { const a = i * 2 * PI / 3; g.add(Y(0.006, 0.006, 0.18, C.walnut, -0.1 + Math.cos(a) * 0.045, y + 0.1, -0.15 + Math.sin(a) * 0.045, { seg: 6 })); });
      g.add(Y(0.06, 0.07, 0.03, C.brass, 0.3, y + 0.015, 0.1), tor(0.1, 0.008, C.brass, 0.3, y + 0.14, 0.1, { ts: 28 }), Y(0.09, 0.09, 0.006, C.brassD, 0.3, y + 0.14, 0.1, { rx: PI / 2, seg: 24 }));
      g.add(Y(0.05, 0.06, 0.05, C.ebony, 0.75, y + 0.025, -0.05), S(0.07, CRYSTAL, 0.75, y + 0.12, -0.05, { ink: false }));
      g.add(lathe([[0.05, 0], [0.05, 0.03], [0.03, 0.06], [0.035, 0.12], [0.02, 0.16], [0.03, 0.19], [0, 0.22]], 0x6a8a70, 1.05, y, 0.12, { seg: 12 }));
      return g;
    },
  });

  R('chinese-sconce', {
    name: '높이 8피트의 중국식 촛대', room: '서재', kind: 'floor', size: [0.49, 2.4, 0.55],
    desc: '원작 XVIII: "beside the centre-table stood a Chinese sconce eight feet high". 고증 추정: 청동 바닥 촛대(2.44m), 세발 다리, 마디진 기둥과 붉은 칠 띠, 넓은 촛농받이와 가시형 초꽂이. 전기가 아니라 초를 꽂는다. 상태: o.lit 이면 맨 위 초에 불.',
    build: (o = {}) => {
      const g = grp(); const br = C.bronze;
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; g.add(rod([0, 0.32, 0], [Math.cos(a) * 0.27, 0.04, Math.sin(a) * 0.27], 0.025, br, { r2: 0.018 }), S(0.035, br, Math.cos(a) * 0.28, 0.035, Math.sin(a) * 0.28)); }
      g.add(lathe([[0.0, 0], [0.12, 0.02], [0.14, 0.08], [0.08, 0.14], [0.05, 0.16]], br, 0, 0.26, 0, { seg: 16 }));
      g.add(lathe([[0.04, 0], [0.035, 0.3], [0.06, 0.36], [0.03, 0.42], [0.028, 0.8], [0.055, 0.86], [0.03, 0.92], [0.026, 1.3], [0.05, 1.36], [0.025, 1.42], [0.024, 1.76], [0.04, 1.8]], br, 0, 0.42, 0, { seg: 12 }));
      g.add(Y(0.045, 0.045, 0.1, C.lacq, 0, 1.33, 0, { seg: 14 }), Y(0.05, 0.05, 0.015, C.patina, 0, 1.39, 0, { seg: 14 }));
      g.add(Y(0.17, 0.12, 0.04, br, 0, 2.24, 0, { seg: 20 }), Y(0.004, 0.004, 0.05, br, 0, 2.285, 0, { seg: 6 }));
      g.add(Y(0.035, 0.035, 0.13, C.wax, 0, 2.325, 0, { seg: 12 }), Y(0.0018, 0.0018, 0.012, C.ink, 0, 2.396, 0, { seg: 6, ink: false }));
      if (o.lit) g.add(S(0.011, BULB_ON, 0, 2.415, 0, { ink: false, s: [1, 2, 1] }));
      return g;
    },
  });

  R('persian-lamp', {
    name: '투조 황동 페르시아 램프', room: '서재', kind: 'floor', size: [0.6, 1.4, 0.6],
    desc: '원작 XVIII: "Two enormous Persian lamps of perforated brass depended from the ceiling" — 12년간 켜지 않았다. 고증 추정: 지름 0.6m 투조 황동 몸체, 사슬 3줄, 천장 덮개. 매다는 높이: 천장고 4.0m에서 y=2.6. 상태: o.lit 이면 안쪽 등이 켜진다(게임 연출용).',
    build: (o = {}) => {
      const g = grp();
      const pt = tx('pierced', 128, 128, (x, w, h) => {
        x.fillStyle = '#a8843e'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-out';
        for (let j = 8; j < h; j += 16) for (let i = (j / 16) % 2 ? 8 : 0; i < w; i += 16) { x.beginPath(); x.arc(i, j, 3.5, 0, 7); x.fill(); x.fillRect(i - 1, j - 7, 2, 3); }
        x.globalCompositeOperation = 'source-over'; x.fillStyle = '#6e5a2c'; x.fillRect(0, 0, w, 4); x.fillRect(0, h - 4, w, 4);
      });
      g.add(M(new THREE.LatheGeometry([[0.02, 0.1], [0.12, 0.14], [0.26, 0.28], [0.3, 0.4], [0.27, 0.52], [0.16, 0.62], [0.12, 0.68]].map(([a, b]) => new THREE.Vector2(a, b)), 24), amat('pierced', pt), 0, 0, 0, { ink: false }));
      g.add(lathe([[0, 0], [0.02, 0.02], [0.04, 0.06], [0.03, 0.1], [0.025, 0.11]], C.brassD, 0, 0, 0, { seg: 12 }), Y(0.13, 0.13, 0.04, C.brassD, 0, 0.7, 0, { seg: 20 }));
      if (o.lit) g.add(S(0.05, BULB_ON, 0, 0.38, 0, { ink: false }));
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; g.add(rod([Math.cos(a) * 0.12, 0.72, Math.sin(a) * 0.12], [0, 1.34, 0], 0.005, C.brassD, { ink: false })); }
      g.add(Y(0.1, 0.07, 0.06, C.brassD, 0, 1.37, 0, { seg: 16 }));
      return g;
    },
  });

  R('totem-pole', {
    name: '벽난로 옆 채색 토템폴', room: '서재', kind: 'floor', size: [1.3, 3.7, 0.86],
    desc: '원작 XVIII: "at each end of the fireplace was a hideous, painted totem-pole reaching to the beams". 고증 추정: 토바이어스가 해외 거래로 모은 북서 해안 원주민의 붉은삼나무 조각 기둥(높이 3.7m) — 화자는 "흉측하다"고 했지만 소품은 실제 문화재답게 존중해 만든다. 아래부터 곰·개구리·까마귀(부리)·사람, 맨 위 날개 편 천둥새. 빨강·검정·청록·황토 안료.',
    build: () => {
      const g = grp(); const H = 3.7, segs = 4, sh = 0.78;
      const face = (i) => tx('totem' + i, 128, 96, (x, w, h) => {
        x.fillStyle = '#8a5a3a'; x.fillRect(0, 0, w, h); const cx = w / 2;
        x.fillStyle = '#1e1e1e'; x.beginPath(); x.ellipse(cx - 22, h * 0.35, 14, 9, 0, 0, 7); x.ellipse(cx + 22, h * 0.35, 14, 9, 0, 0, 7); x.fill();
        x.fillStyle = '#e8e0c8'; x.beginPath(); x.arc(cx - 22, h * 0.35, 5, 0, 7); x.arc(cx + 22, h * 0.35, 5, 0, 7); x.fill();
        x.fillStyle = ['#9b3a2a', '#3f6e6a', '#9b3a2a', '#c08a3a'][i]; x.fillRect(cx - 30, h * 0.62, 60, 12); x.fillStyle = '#1e1e1e'; x.fillRect(cx - 26, h * 0.66, 52, 4);
        x.strokeStyle = '#1e1e1e'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx - 40, h * 0.18); x.quadraticCurveTo(cx, h * 0.05, cx + 40, h * 0.18); x.stroke();
        x.fillStyle = '#3f6e6a'; x.fillRect(4, 0, 14, h); x.fillRect(w - 18, 0, 14, h);
      });
      g.add(Y(0.27, 0.29, 0.2, 0x6a4428, 0, 0.1, 0, { seg: 20 }));
      for (let i = 0; i < segs; i++) {
        const r0 = 0.27 - i * 0.015, y = 0.2 + i * sh;
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r0 - 0.015, r0, sh, 22), tmat('totem' + i, face(i))); m.position.set(0, y + sh / 2, 0); m.rotation.y = -PI / 2; m.castShadow = true; T.ink(m, 0.008, false); g.add(m);
        if (i === 2) g.add(Y(0.0, 0.07, 0.38, 0x1e1e1e, 0, y + 0.42, r0 + 0.17, { rx: PI / 2, seg: 10 }));
        else g.add(Y(0.05, 0.07, 0.1, 0x9b3a2a, 0, y + 0.42, r0 + 0.03, { rx: PI / 2, seg: 10 }));
      }
      const ty = 0.2 + segs * sh;
      g.add(Y(0.2, 0.22, H - ty, 0x8a5a3a, 0, ty + (H - ty) / 2, 0, { seg: 18 }));
      const wing = tx('wing', 128, 48, (x, w, h) => { x.fillStyle = '#1e1e1e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#9b3a2a' : '#3f6e6a'; x.beginPath(); x.ellipse(10 + i * 21, h / 2, 9, 16, 0, 0, 7); x.fill(); } x.fillStyle = '#c08a3a'; x.fillRect(0, 0, w, 5); });
      g.add(B(1.3, 0.32, 0.06, 0x1e1e1e, 0, H - 0.3, 0.08, { t: 0.006 }), plane(1.28, 0.3, tmat('wing', wing), 0, H - 0.3, 0.111));
      g.add(Y(0.0, 0.06, 0.24, 0xc08a3a, 0, H - 0.28, 0.33, { rx: PI / 2, seg: 10 }));
      return g;
    },
  });

  // 주름진 휘장 한 폭(파도 단면을 세로로 밀어냄)
  function drape(w, h, folds, amp, mat) {
    const pts = [], back = [];
    for (let i = 0; i <= folds * 6; i++) { const x = (i / (folds * 6)) * w, z = amp * (1 + Math.sin((i / 6) * 2 * PI)); pts.push([x, -z]); back.push([x, -z - 0.02]); }
    return ext(shape(pts.concat(back.reverse())), h, mat, 0, 0, 0, { center: false, rx: -PI / 2, cs: 2 });
  }
  R('velour-drapes', {
    name: '동쪽 창의 무거운 벨루어 커튼', room: '서재', kind: 'wall', size: [2.5, 3.52, 0.24],
    desc: '원작 XVIII: "he crossed to the heavy velour draperies of the east window. As he drew them apart a cloud of dust filled the air. \'These curtains, at least, have not been touched for years.\'" 고증 추정: 창 1.6×2.6m 위에 바랜 와인색 벨루어 두 폭(바닥까지), 술 장식 상단 덮개(펠멧), 윗면에 먼지 층. 상태: o.open 이면 양옆으로 걷혀 창과 회색 오후 빛이 드러난다.',
    build: (o = {}) => {
      const g = grp();
      const win = sashWindow(1.6, 2.6, { frame: 'oakD', muntins: true }); win.position.y = 0.5; g.add(win);
      g.add(B(1.9, 0.06, 0.16, C.oakD, 0, 0.48, 0.08, { t: 0.004 }));
      g.add(B(2.5, 0.36, 0.2, C.velour, 0, 3.32, 0.12, { t: 0.006 }), B(2.5, 0.012, 0.2, 0xa09088, 0, 3.506, 0.12, { ink: false }), B(2.52, 0.06, 0.21, C.gilt, 0, 3.15, 0.125, { t: 0.002 }));
      const vm = T.mat(C.velour);
      if (o.open) {
        [-1, 1].forEach((s) => { const d = drape(0.42, 3.12, 4, 0.035, vm); d.position.set(s > 0 ? 0.82 : -1.24, 0.02, 0.18); g.add(d); g.add(B(0.18, 0.05, 0.1, C.gilt, s * 1.03, 1.1, 0.2, { t: 0.002 })); });
      } else {
        [-1, 1].forEach((s) => { const d = drape(1.2, 3.12, 6, 0.025, vm); d.position.set(s > 0 ? 0.02 : -1.22, 0.02, 0.18); g.add(d); });
      }
      return g;
    },
  });

  R('library-fireplace', {
    name: '서재의 석조 벽난로(차가운 재)', room: '서재', kind: 'wall', size: [2.2, 1.87, 0.6],
    desc: '원작 XVIII: 벽난로 양 끝에 토템폴이 서 있고, 독서 의자는 이 벽난로 맞은편 벽 가까이에 있다. 고증 추정: 고딕풍 사암 벽난로 2.0×1.87m, 사각 아치, 네잎 무늬 띠, 무쇠 장작받침, 12년 묵은 식은 재.',
    build: () => {
      const g = grp();
      g.add(B(2.2, 0.05, 0.6, C.stone, 0, 0.025, 0.3, { t: 0.004 }));
      const a = new THREE.Shape(); a.moveTo(-1.0, 0); a.lineTo(1.0, 0); a.lineTo(1.0, 1.5); a.lineTo(-1.0, 1.5); a.lineTo(-1.0, 0);
      const h = new THREE.Path(); [[-0.65, 0], [-0.65, 0.95], [-0.5, 1.1], [-0.2, 1.18], [0, 1.2], [0.2, 1.18], [0.5, 1.1], [0.65, 0.95], [0.65, 0], [-0.65, 0]].forEach(([x, y], i) => (i ? h.lineTo(x, y) : h.moveTo(x, y)));
      a.holes.push(h); g.add(ext(a, 0.3, C.stone, 0, 0.05, 0.02, { center: false, cs: 2 }));
      g.add(B(1.3, 1.18, 0.01, DARK, 0, 0.64, 0.015, { ink: false }));
      const qf = tx('quatrefoil', 256, 32, (x, w, hh) => { x.fillStyle = '#9a8f80'; x.fillRect(0, 0, w, hh); x.strokeStyle = '#6a6050'; x.lineWidth = 2; for (let i = 16; i < w; i += 32) { [[0, -6], [0, 6], [-6, 0], [6, 0]].forEach(([dx, dy]) => { x.beginPath(); x.arc(i + dx, hh / 2 + dy, 6, 0, 7); x.stroke(); }); } });
      g.add(B(2.0, 0.28, 0.36, C.stone, 0, 1.69, 0.18, { t: 0.006 }), plane(1.96, 0.26, tmat('quatrefoil', qf), 0, 1.69, 0.361));
      g.add(B(2.2, 0.06, 0.48, C.limeD, 0, 1.84, 0.24, { t: 0.005 }));
      g.add(B(0.9, 0.04, 0.32, 0x6a6660, 0, 0.07, 0.17, { ink: false }));
      [-0.35, 0.35].forEach((x) => { g.add(B(0.03, 0.04, 0.42, C.iron, x, 0.09, 0.2, { t: 0.002 }), Y(0.016, 0.016, 0.35, C.iron, x, 0.26, 0.38, { seg: 8 }), S(0.035, C.iron, x, 0.46, 0.38)); });
      return g;
    },
  });

  // =====================================================================
  // 방 8. 드레싱룸
  // =====================================================================
  R('dressing-room-door', {
    name: '드레싱룸의 연결 문(조금 열림)', room: '드레싱룸', kind: 'wall', size: [1.14, 2.4, 0.28],
    desc: '원작 VI·IX: 에이다 방과 부인 방을 잇는 드레싱룸의 문. 부인은 늘 "조금 열어 두라"고 시켰고, 열려 있으면 부인의 투정이 그대로 건너온다. 고증 추정: 마호가니 4판 문 0.9×2.3m, 놋쇠 손잡이. 상태: o.open(0~1, 기본 0.12 = 살짝 열림, true = 활짝).',
    build: (o = {}) => {
      const g = grp(); const f = o.open === undefined ? 0.12 : o.open === true ? 1 : o.open;
      [-1, 1].forEach((s) => g.add(B(0.08, 2.38, 0.1, C.mahD, s * 0.49, 1.19, 0.05, { t: 0.004 })));
      g.add(B(1.14, 0.1, 0.1, C.mahD, 0, 2.35, 0.05, { t: 0.004 }));
      const leaf = grp(B(0.9, 2.28, 0.045, C.mah, 0.45, 1.14, 0, { t: 0.004 }));
      [[1.65, 0.8], [0.6, 0.8]].forEach(([y, h]) => [-1, 1].forEach((s) => leaf.add(B(0.3, h, 0.012, C.mahL, 0.45 + s * 0.19, y, 0.026, { t: 0.002 }))));
      leaf.add(S(0.025, C.brass, 0.8, 1.0, 0.05), B(0.04, 0.12, 0.006, C.brass, 0.8, 1.0, 0.026, { t: 0.002 }));
      leaf.position.set(-0.45, 0, 0.06); leaf.rotation.y = -f * 1.6; g.add(leaf);
      return g;
    },
  });

  R('dressing-wardrobe', {
    name: '드레싱룸의 마호가니 옷장', room: '드레싱룸', kind: 'floor', size: [1.3, 2.2, 0.6],
    desc: '고증 추정(원작에 드레싱룸 내부 묘사 없음): 1900년대 마호가니 이중 옷장 1.3×2.2×0.6m, 왼쪽 문에 전신 거울, 아래 서랍 2개. 부인과 에이다가 함께 쓰던 옷과 숄을 둔다. 상태: o.open 이면 문이 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.3, D = 0.6;
      g.add(B(W, 0.12, D, C.mahD, 0, 0.06, 0, { t: 0.004 }), B(W - 0.04, 1.96, D - 0.04, C.mah, 0, 1.1, 0, { t: 0.005 }), B(W + 0.06, 0.1, D + 0.04, C.mahL, 0, 2.15, 0, { t: 0.005 }));
      [0.25, 0.47].forEach((y) => g.add(B(W - 0.1, 0.18, 0.012, C.mahL, 0, y, D / 2 - 0.01, { t: 0.002 }), ...pull(-0.3, y, D / 2), ...pull(0.3, y, D / 2)));
      [-1, 1].forEach((s) => {
        const leaf = grp(B(0.6, 1.5, 0.03, C.mah, -s * 0.3, 0, 0, { t: 0.003 }));
        if (s < 0) leaf.add(M(new THREE.PlaneGeometry(0.46, 1.32), MIRROR, 0.3, 0, 0.016, { ink: false }));
        else leaf.add(B(0.46, 1.32, 0.01, C.mahL, -0.3, 0, 0.018, { t: 0.002 }));
        leaf.add(B(0.02, 0.08, 0.02, C.brass, -s * 0.56, 0, 0.025, { t: 0.002 }));
        leaf.position.set(s * 0.62, 1.34, D / 2 - 0.005); if (o.open) leaf.rotation.y = s * 1.7; g.add(leaf);
      });
      return g;
    },
  });

  // =====================================================================
  // 방 9. 그린 부인의 방
  // =====================================================================
  R('greene-great-bed', {
    name: '머리판도 발판도 없는 거대한 침대', room: '그린 부인의 방', kind: 'floor', size: [2.06, 1.02, 2.2],
    desc: '원작 III: "In an enormous bed, with neither headpiece nor foot-posts, reclined the mistress of the house" — 형형색색 비단 베개 더미에 기대 산다. 고증 추정: 2.0×2.2m 낮은 흑칠 받침, 동양 자수 이불, 베개 9개를 쌓은 등받이 더미.',
    build: () => {
      const g = grp(); const W = 2.0, L = 2.2;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.1, 0.06, 0.1, C.ebony, sx * (W / 2 - 0.08), 0.03, sz * (L / 2 - 0.08), { t: 0.003 })));
      g.add(B(W, 0.34, L, 0x2a1e1a, 0, 0.23, 0, { t: 0.006 }), B(W - 0.04, 0.24, L - 0.04, C.linen, 0, 0.52, 0, { t: 0.004 }));
      const cv = tx('greene-cover', 256, 220, (x, w, h) => { x.fillStyle = '#5a1e22'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c49a3a'; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20); const r = rnd(41); for (let i = 0; i < 26; i++) { const cx = 30 + r() * (w - 60), cy = 30 + r() * (h - 60); x.fillStyle = ['#c49a3a', '#3f6e6a', '#b86a5a'][i % 3]; x.beginPath(); x.ellipse(cx, cy, 10, 5, r() * 3, 0, 7); x.fill(); } });
      g.add(B(W + 0.04, 0.03, 1.7, 0x5a1e22, 0, 0.655, 0.22, { t: 0.003 }), flat(W, 1.66, tmat('greene-cover', cv), 0, 0.671, 0.22));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.3, 1.7, 0x5a1e22, s * (W / 2 + 0.01), 0.52, 0.22, { t: 0.002 })));
      const cols = [0x9b2a2a, 0xc49a3a, 0x3f7a5a, 0x2f5a8a, 0xc87a8a, 0x5a2a5a, 0xd8b86a, 0x3a6a7a, 0x8a4a2a];
      [[-0.6, 0.72, -0.9, 0.1], [0, 0.72, -0.92, 0], [0.6, 0.72, -0.9, -0.1], [-0.35, 0.86, -0.86, 0.2], [0.3, 0.87, -0.86, -0.2], [0, 0.95, -0.95, 0], [-0.75, 0.84, -0.7, 0.4], [0.75, 0.84, -0.7, -0.4], [0, 0.78, -0.62, 0]].forEach(([x, y, z, r], i) => g.add(B(0.55, 0.15, 0.36, cols[i], x, y, z, { rx: -0.35, ry: r, t: 0.004 })));
      g.add(Y(0.1, 0.1, 1.8, 0xc49a3a, 0, 0.72, -1.0, { rz: PI / 2, seg: 14 }));
      return g;
    },
  });

  R('invalid-chair', {
    name: '알코브의 환자용 휠체어', room: '그린 부인의 방', kind: 'floor', size: [0.72, 1.16, 1.02],
    desc: '원작 III: "I\'ve spent ten years in this bed and that chair"—she pointed to an invalid\'s chair in the alcove— "and I can\'t even move from one to the other unless I\'m lifted bodily." XXII: 부검으로 걸을 수 없었음이 확인된다. 고증 추정: 1910~20년대 참나무 틀 등나무 엮음 휠체어, 앞 큰 바퀴 2(지름 0.6m, 고무 타이어, 니켈 손잡이 테), 뒤 작은 바퀴 1, 발판, 무릎 담요. 손때 묻은 생활 도구로 만든다.',
    build: () => {
      const g = grp();
      const cane = tmat('cane', tx('cane', 64, 64, (x, w, h) => { x.fillStyle = '#d8bf86'; x.fillRect(0, 0, w, h); x.strokeStyle = '#9a7e48'; x.lineWidth = 1.5; for (let i = -h; i < w; i += 6) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i + h, 0); x.lineTo(i, h); x.stroke(); } }));
      [-1, 1].forEach((s) => {
        const x = s * 0.33, zc = 0.12;
        g.add(tor(0.285, 0.015, C.rubber, x, 0.3, zc, { ry: PI / 2, ts: 32 }), tor(0.25, 0.005, C.nickel, x + s * 0.03, 0.3, zc, { ry: PI / 2, ts: 28 }));
        g.add(Y(0.035, 0.035, 0.06, C.oak, x, 0.3, zc, { rz: PI / 2, seg: 12 }));
        for (let k = 0; k < 10; k++) { const a = k * PI / 5; g.add(rod([x, 0.3, zc], [x, 0.3 + Math.cos(a) * 0.27, zc + Math.sin(a) * 0.27], 0.005, C.oakL, { ink: false })); }
        g.add(B(0.03, 0.03, 0.8, C.oak, s * 0.25, 0.45, 0.02, { t: 0.003 }));
        g.add(B(0.05, 0.03, 0.45, C.oak, s * 0.26, 0.72, 0.04, { t: 0.003 }), B(0.03, 0.24, 0.03, C.oak, s * 0.26, 0.6, 0.24, { t: 0.002 }));
        g.add(rod([s * 0.22, 1.08, -0.33], [s * 0.22, 1.12, -0.45], 0.012, C.oakD));
      });
      g.add(B(0.5, 0.05, 0.48, C.oak, 0, 0.5, 0.05, { t: 0.004 }), flat(0.44, 0.42, cane, 0, 0.526, 0.05));
      const back = grp(B(0.48, 0.65, 0.04, C.oak, 0, 0, 0, { t: 0.004 }), plane(0.42, 0.58, cane, 0, 0, 0.021));
      back.position.set(0, 0.85, -0.22); back.rotation.x = -0.25; g.add(back);
      g.add(B(0.4, 0.02, 0.2, C.oak, 0, 0.15, 0.4, { t: 0.003 }), rod([-0.18, 0.48, 0.28], [-0.18, 0.16, 0.38], 0.01, C.oak), rod([0.18, 0.48, 0.28], [0.18, 0.16, 0.38], 0.01, C.oak));
      g.add(tor(0.07, 0.012, C.rubber, 0, 0.082, -0.4, { ry: PI / 2, ts: 16 }), rod([0, 0.45, -0.25], [0, 0.09, -0.4], 0.012, C.oakD));
      g.add(B(0.46, 0.05, 0.5, 0x6a4a5a, 0, 0.56, 0.1, { rx: 0.05, t: 0.003 }), B(0.46, 0.3, 0.03, 0x6a4a5a, 0, 0.43, 0.36, { t: 0.003 }));
      return g;
    },
  });

  const CHINO = () => tx('chinoiserie', 128, 64, (x, w, h) => {
    x.fillStyle = '#8e2a1e'; x.fillRect(0, 0, w, h); x.fillStyle = '#c49a3a'; x.strokeStyle = '#c49a3a'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(20, 46); x.lineTo(40, 30); x.lineTo(60, 46); x.fill(); x.fillRect(28, 46, 24, 10);
    x.beginPath(); x.arc(92, 28, 10, 0, 7); x.stroke(); x.beginPath(); x.moveTo(92, 38); x.lineTo(92, 58); x.stroke();
    x.beginPath(); x.moveTo(70, 58); x.quadraticCurveTo(100, 40, 124, 58); x.stroke(); x.strokeRect(3, 3, w - 6, h - 6);
  });
  R('lacquer-highboy', {
    name: '적·금 칠기 하이보이', room: '그린 부인의 방', kind: 'floor', size: [1.04, 2.05, 0.6],
    desc: '원작 III: "a red-and-gold lacquered highboy". XVIII: 서재 열쇠는 "in the ivory jewel-case in the top drawer of that cabinet". 고증 추정: 퀸앤 형식 시누아즈리 칠기 하이보이 1.0×2.05×0.55m, 굽은 다리, 금빛 정자·나무 그림, 놋쇠 박쥐날개 손잡이. 상태: o.open 이면 맨 윗서랍이 열려 상아 보석함이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.0, D = 0.55, lq = C.lacq, cm = tmat('chinoiserie', CHINO());
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const x = sx * (W / 2 - 0.06), z = sz * (D / 2 - 0.06); g.add(rod([x, 0.4, z], [x + sx * 0.03, 0.18, z + sz * 0.03], 0.03, lq, { r2: 0.02 }), rod([x + sx * 0.03, 0.18, z + sz * 0.03], [x, 0.03, z], 0.02, lq, { r2: 0.016 }), S(0.03, lq, x, 0.025, z, { s: [1, 0.6, 1] })); });
      g.add(B(W, 0.45, D, lq, 0, 0.625, 0, { t: 0.005 }), ext(shape([[-0.45, 0], [0.45, 0], [0.35, -0.07], [0.12, -0.04], [0, -0.09], [-0.12, -0.04], [-0.35, -0.07]]), 0.02, lq, 0, 0.375, D / 2 - 0.01));
      const drawer = (x, y, w, h, dz) => { const d = grp(B(w, h, 0.015, lq, 0, 0, 0, { t: 0.002 }), plane(w - 0.02, h - 0.02, cm, 0, 0, 0.0085)); if (w > 0.4) d.add(...pull(-w * 0.28, 0, 0.012), ...pull(w * 0.28, 0, 0.012)); else d.add(...pull(0, 0, 0.012)); d.position.set(x, y, D / 2 - 0.01 + dz); return d; };
      g.add(drawer(0, 0.765, 0.9, 0.13, 0));
      [-0.3, 0, 0.3].forEach((x) => g.add(drawer(x, 0.55, 0.28, 0.24, 0)));
      g.add(B(W + 0.04, 0.04, D + 0.04, C.lacqG, 0, 0.87, 0, { t: 0.003 }), B(W - 0.06, 1.1, D - 0.04, lq, 0, 1.44, -0.01, { t: 0.005 }));
      const dz = o.open ? 0.3 : 0;
      g.add(drawer(0, 1.9, 0.86, 0.16, dz));
      [[1.69, 0.22], [1.45, 0.22], [1.21, 0.22], [0.99, 0.18]].forEach(([y, h]) => g.add(drawer(0, y, 0.86, h, -0.02)));
      if (dz) { g.add(B(0.84, 0.13, 0.32, C.lacq, 0, 1.885, D / 2 - 0.17 + dz, { t: 0.002 })); const jc = buildJewelCase({}); jc.position.set(-0.15, 1.83, D / 2 - 0.15 + dz); g.add(jc); }
      g.add(B(W + 0.04, 0.06, D + 0.05, lq, 0, 2.02, 0, { t: 0.005 }), B(W + 0.05, 0.012, D + 0.06, C.lacqG, 0, 1.99, 0, { ink: false }));
      return g;
    },
  });

  function buildJewelCase(o = {}) {
    const g = grp(); const iv = C.ivory;
    g.add(B(0.21, 0.012, 0.14, 0xd8ccb0, 0, 0.006, 0, { t: 0.002 }), B(0.2, 0.07, 0.13, iv, 0, 0.047, 0, { t: 0.003 }));
    const cv = tx('ivory-carve', 128, 48, (x, w, h) => { x.fillStyle = '#e6dcc3'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a8987a'; x.lineWidth = 2; for (let i = 8; i < w; i += 20) { x.beginPath(); x.arc(i, h / 2, 7, 0, 7); x.stroke(); x.beginPath(); x.moveTo(i + 7, h / 2); x.lineTo(i + 13, h / 2); x.stroke(); } x.strokeRect(2, 2, w - 4, h - 4); });
    g.add(plane(0.19, 0.06, tmat('ivory-carve', cv), 0, 0.047, 0.0655));
    g.add(B(0.02, 0.025, 0.004, C.brass, 0, 0.065, 0.067, { t: 0.001 }));
    const lid = grp(B(0.205, 0.022, 0.135, iv, 0, 0.011, 0.0675, { t: 0.003 }), B(0.15, 0.008, 0.09, 0xd8ccb0, 0, 0.026, 0.0675, { t: 0.002 }));
    lid.position.set(0, 0.082, -0.0675); if (o.open) lid.rotation.x = -1.9; g.add(lid);
    if (o.open) {
      g.add(B(0.19, 0.004, 0.12, 0x4a2a4a, 0, 0.077, 0, { ink: false }));
      if (o.key !== false) { const k = buildKey(); k.scale.set(0.95, 0.95, 0.95); k.position.set(0.0, 0.074, 0.02); g.add(k); }
      g.add(tor(0.035, 0.004, C.pearl, 0.05, 0.081, -0.03, { rx: PI / 2, ts: 18 }));
    }
    return g;
  }
  R('ivory-jewel-case', {
    name: '상아 보석함(서재 열쇠)', room: '그린 부인의 방', kind: 'hand', size: [0.21, 0.11, 0.14],
    desc: '원작 XVIII: "It\'s in the ivory jewel-case in the top drawer of that cabinet." — 가짜 수색영장에 굴복한 부인이 가리킨 곳. 열쇠는 그 뒤 오브라이언이 되돌려 놓았다(XIX). 고증 추정: 21×9.5×14cm 조각 상아 함, 놋쇠 자물쇠, 자주 벨벳 안감, 진주 목걸이. 상태: o.open 이면 뚜껑이 열리고 열쇠가 보인다(o.key=false 면 열쇠 없음).',
    build: (o = {}) => buildJewelCase(o),
  });

  R('gilded-buddha', {
    name: '거대한 금박 불상', room: '그린 부인의 방', kind: 'floor', size: [1.0, 1.49, 1.0],
    desc: '원작 III: "an enormous gilded Buddha" — 토바이어스의 해외 수집품으로 부인 방의 이국적인 잡동사니 가운데 하나. 고증 추정: 연꽃 대좌 위 선정인(禪定印) 좌상, 전체 높이 1.5m, 금박 목조. 종교 조각으로서 존중해 단정하게 만든다.',
    build: () => {
      const g = grp(); const gl = C.gilt;
      g.add(lathe([[0, 0], [0.5, 0], [0.5, 0.1], [0.42, 0.16], [0.46, 0.3], [0, 0.3]], 0x8a6a2e, 0, 0, 0, { seg: 24 }));
      for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.add(S(0.08, gl, Math.cos(a) * 0.42, 0.28, Math.sin(a) * 0.42 * 0.85, { s: [1, 0.5, 0.6], ry: -a })); }
      g.add(Y(0.4, 0.42, 0.18, gl, 0, 0.39, 0.02, { seg: 22, s: [1, 1, 0.78] }));
      g.add(lathe([[0.27, 0], [0.29, 0.14], [0.25, 0.38], [0.19, 0.48], [0.08, 0.55], [0, 0.56]], gl, 0, 0.46, -0.04, { seg: 20, s: [1, 1, 0.75] }));
      g.add(Y(0.06, 0.07, 0.08, gl, 0, 1.06, -0.04), S(0.16, gl, 0, 1.24, -0.02, { s: [0.95, 1.1, 0.95] }), S(0.07, gl, 0, 1.42, -0.04));
      [-1, 1].forEach((s) => { g.add(B(0.035, 0.17, 0.05, gl, s * 0.16, 1.2, -0.03, { t: 0.003 })); g.add(rod([s * 0.25, 0.98, -0.04], [s * 0.2, 0.62, 0.1], 0.06, gl, { r2: 0.05 })); });
      g.add(S(0.09, gl, 0, 0.58, 0.18, { s: [1.5, 0.5, 0.9] }));
      return g;
    },
  });

  R('buhl-cabinet', {
    name: '불(buhl) 상감 장식장', room: '그린 부인의 방', kind: 'floor', size: [1.14, 1.01, 0.48],
    desc: '원작 III: "a buhl cabinet". 고증 추정: 흑단 칠 낮은 장식장 1.1×1.0×0.45m, 문 판에 붉은 거북딱지 바탕과 놋쇠 덩굴 상감(불 세공), 모서리 금동 장식, 검은 대리석 상판.',
    build: () => {
      const g = grp();
      const bl = tx('boulle', 128, 112, (x, w, h) => { x.fillStyle = '#6a2418'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(40,10,5,.4)'; for (let i = 0; i < 60; i++) x.fillRect((i * 37) % w, (i * 53) % h, 6, 3); x.strokeStyle = '#c9a24a'; x.lineWidth = 2.5; x.strokeRect(6, 6, w - 12, h - 12); for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(w / 2, h / 2, 12 + i * 10, i, i + 2.5); x.stroke(); } x.beginPath(); x.moveTo(10, h / 2); x.bezierCurveTo(30, 10, 98, 102, 118, h / 2); x.stroke(); });
      g.add(B(1.1, 0.08, 0.45, C.ebony, 0, 0.04, 0, { t: 0.004 }), B(1.04, 0.85, 0.42, C.ebony, 0, 0.505, 0, { t: 0.005 }), B(1.14, 0.03, 0.48, 0x1e1c1c, 0, 0.945, 0, { t: 0.004 }));
      g.add(plane(0.8, 0.7, tmat('boulle', bl), 0, 0.5, 0.211));
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sy]) => g.add(B(0.08, 0.08, 0.02, C.gilt, sx * 0.49, 0.5 + sy * 0.37, 0.215, { t: 0.002 })));
      g.add(B(0.03, 0.05, 0.006, C.gilt, 0.0, 0.62, 0.214, { t: 0.001 }), B(1.06, 0.03, 0.02, C.gilt, 0, 0.92, 0.215, { t: 0.002 }));
      return g;
    },
  });

  R('teak-chinese-chair', {
    name: '조각한 티크 중국 의자', room: '그린 부인의 방', kind: 'floor', size: [0.76, 1.1, 0.52],
    desc: '원작 III: "several massive Chinese chairs of carved teakwood". 고증 추정: 청 말 수출용 티크 팔걸이의자 0.66×1.05×0.52m, 양 끝이 들린 머릿대, 용무늬 조각 등판, 발받침 가로대.',
    build: () => {
      const g = grp(); const W = 0.66, D = 0.52, tk = C.teak;
      const dr = tmat('dragon', tx('dragon', 64, 96, (x, w, h) => { x.fillStyle = '#6a4428'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2414'; x.lineWidth = 3; x.beginPath(); x.moveTo(w / 2, 10); for (let i = 0; i < 6; i++) x.quadraticCurveTo(i % 2 ? 10 : w - 10, 14 + i * 13, w / 2, 20 + i * 13); x.stroke(); x.beginPath(); x.arc(w / 2, h - 16, 10, 0, 7); x.stroke(); x.strokeRect(3, 3, w - 6, h - 6); }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, 0.5, 0.05, tk, sx * (W / 2 - 0.03), 0.25, sz * (D / 2 - 0.03), { t: 0.004 })));
      g.add(B(W, 0.06, D, tk, 0, 0.5, 0, { t: 0.005 }), B(W - 0.04, 0.08, 0.02, tk, 0, 0.43, D / 2 - 0.02, { t: 0.003 }), B(W - 0.06, 0.04, 0.06, tk, 0, 0.08, D / 2 - 0.04, { t: 0.003 }));
      [-1, 1].forEach((s) => { g.add(B(0.05, 0.52, 0.05, tk, s * (W / 2 - 0.03), 0.79, -D / 2 + 0.03, { t: 0.004 })); g.add(B(0.04, 0.04, D - 0.04, tk, s * (W / 2 - 0.03), 0.73, 0, { t: 0.003 }), B(0.04, 0.2, 0.04, tk, s * (W / 2 - 0.03), 0.63, D / 2 - 0.04, { t: 0.003 })); g.add(B(0.06, 0.05, 0.06, tk, s * 0.35, 1.07, -D / 2 + 0.03, { rz: s * 0.4, t: 0.003 })); });
      g.add(B(0.7, 0.06, 0.06, tk, 0, 1.05, -D / 2 + 0.03, { t: 0.004 }), B(0.3, 0.45, 0.025, tk, 0, 0.78, -D / 2 + 0.04, { t: 0.003 }), plane(0.28, 0.43, dr, 0, 0.78, -D / 2 + 0.054));
      return g;
    },
  });

  R('wrought-iron-lamp', {
    name: '연철 스탠드 램프', room: '그린 부인의 방', kind: 'floor', size: [0.52, 1.75, 0.52],
    desc: '원작 III: "two wrought-iron standard lamps". 고증 추정: 높이 1.75m 연철 스탠드, 덩굴 모양 세발, 꼬인 기둥과 고리 마디, 주홍 비단 갓과 술. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = grp();
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; g.add(rod([0, 0.12, 0], [Math.cos(a) * 0.18, 0.02, Math.sin(a) * 0.18], 0.012, C.iron), tor(0.04, 0.008, C.iron, Math.cos(a) * 0.2, 0.045, Math.sin(a) * 0.2, { ry: -a + PI / 2, arc: PI * 1.4, ts: 12 })); }
      g.add(Y(0.012, 0.014, 1.36, C.iron, 0, 0.8, 0, { seg: 8 }));
      [0.35, 0.65, 0.95, 1.25].forEach((y) => g.add(tor(0.022, 0.006, C.iron, 0, y, 0, { rx: PI / 2, ts: 12 })));
      g.add(Y(0.018, 0.018, 0.05, C.brassD, 0, 1.5, 0), S(0.035, o.lit ? BULB_ON : BULB_OFF, 0, 1.56, 0, { ink: false }));
      g.add(lathe([[0.25, 0], [0.22, 0.08], [0.14, 0.2], [0.11, 0.24]], T.mat(o.lit ? 0xe8805a : 0xa84a32, o.lit ? { emissive: 0x6a2a10, side: THREE.DoubleSide } : { side: THREE.DoubleSide }), 0, 1.46, 0, { seg: 24, ink: false }));
      const fr = tx('lampfringe', 128, 16, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#c49a3a'; x.fillRect(0, 0, w, 3); for (let i = 1; i < w; i += 3) x.fillRect(i, 3, 1.2, h - 4); });
      g.add(M(new THREE.CylinderGeometry(0.252, 0.252, 0.05, 24, 1, true), amat('lampfringe', fr), 0, 1.44, 0, { ink: false }));
      g.add(S(0.015, C.iron, 0, 1.72, 0));
      return g;
    },
  });

  R('persian-tapestry', {
    name: '바랜 페르시아 태피스트리', room: '그린 부인의 방', kind: 'wall', size: [2.24, 1.55, 0.05],
    desc: '원작 III: "a faded Persian tapestry". 고증 추정: 2.0×1.5m 직물 벽걸이, 바랜 적갈·남색·황토, 가운데 메달리온과 사이프러스 나무 문양, 놋쇠 봉에 고리로 건다(윗단 2.62m).',
    build: () => {
      const g = grp();
      const tp = tx('persian', 256, 192, (x, w, h) => {
        borderRug(x, w, h, '#8a5a48', '#4a4a6a', '#c8a878');
        x.fillStyle = '#5a5a7a'; x.beginPath(); x.ellipse(w / 2, h / 2, 50, 36, 0, 0, 7); x.fill(); x.fillStyle = '#c8a878'; x.beginPath(); x.ellipse(w / 2, h / 2, 22, 16, 0, 0, 7); x.fill();
        x.fillStyle = '#4a6a4a'; [40, w - 40].forEach((cx) => { x.beginPath(); x.moveTo(cx, 40); x.lineTo(cx + 14, h - 40); x.lineTo(cx - 14, h - 40); x.fill(); });
        x.fillStyle = 'rgba(230,220,200,.25)'; x.fillRect(0, 0, w, h);
      });
      g.add(B(2.0, 1.5, 0.008, 0x8a5a48, 0, 1.87, 0.02, { t: 0.002 }), plane(1.99, 1.49, tmat('persian', tp), 0, 1.87, 0.0245));
      g.add(Y(0.015, 0.015, 2.16, C.brass, 0, 2.63, 0.03, { rz: PI / 2, seg: 10 }));
      [-1, 1].forEach((s) => g.add(S(0.03, C.brass, s * 1.09, 2.63, 0.03)));
      for (let i = 0; i < 6; i++) g.add(tor(0.018, 0.004, C.brass, -0.9 + i * 0.36, 2.63, 0.03, { ts: 10 }));
      return g;
    },
  });

  R('oriental-shawl', {
    name: '그린 부인의 동양 자수 숄', room: '그린 부인의 방', kind: 'hand', size: [0.56, 0.036, 0.48],
    desc: '원작 III: "About her shoulders was drawn an embroidered Oriental shawl". XIX·XXII: 에이다의 거짓 목격담("긴 동양 숄")과, 부검 뒤 "숄은 어머니와 시벨라만 쓴다"는 함정. 고증 추정: 짙은 적색 캐시미어에 금빛·청색 부테(페이즐리) 자수, 여러 색 술. 개어 놓은 상태.',
    build: () => shawl('oriental', 0x6a1e22, 0xc49a3a, (x, W, H) => {
      const r = rnd(29);
      for (let i = 0; i < 16; i++) {
        const cx = r() * W, cy = r() * H;
        x.save(); x.translate(cx, cy); x.rotate(r() * 6); x.fillStyle = i % 2 ? 'rgba(196,154,58,.85)' : 'rgba(63,110,140,.8)';
        x.beginPath(); x.moveTo(0, -14); x.quadraticCurveTo(14, -4, 4, 12); x.quadraticCurveTo(-10, 4, 0, -14); x.fill();
        x.strokeStyle = 'rgba(240,220,160,.7)'; x.lineWidth = 1.5; x.stroke(); x.restore();
      }
      x.strokeStyle = 'rgba(196,154,58,.8)'; x.lineWidth = 8; x.strokeRect(6, 6, W - 12, H - 12);
    }),
  });

  R('citrocarbonate-set', {
    name: '시트로카보네이트 병과 유리잔', room: '그린 부인의 방', kind: 'hand', size: [0.2, 0.14, 0.09],
    desc: '원작 XXI: "there was a bottle of citrocarbonate—a well-known antacid—on the night-table" — "slightly saline and highly effervescing", 잔 벽에 "crystals adhering to the sides of it". 누운 채 혼자서는 탈 수 없다 → 누군가 타 줬다. 라벨에 약 이름만 적고 독은 표시하지 않는다. 고증 추정: 호박색 넓은 입 유리병(높이 12cm)과 니켈 마개, 물잔, 은 티스푼. 상태: o.crystals 이면 잔 벽에 흰 결정.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.035, 0], [0.037, 0.01], [0.037, 0.09], [0.03, 0.1], [0.023, 0.104], [0.023, 0.114], [0, 0.114]], T.mat(0x8a5a2a, { transparent: true, opacity: 0.85 }), -0.05, 0, 0, { seg: 18 }));
      g.add(Y(0.025, 0.025, 0.02, C.nickel, -0.05, 0.123, 0, { seg: 16 }));
      const lb = tx('citro', 96, 96, (x, w, h) => { x.fillStyle = '#efe7d0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2f4a6a'; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8); textLines(x, ['CITRO-', 'CARBONATE', '', 'EFFERVESCENT', 'ANTACID'], w / 2, 20, 14, 'bold 11px serif', '#2a2a30'); });
      g.add(plane(0.05, 0.05, tmat('citro', lb), -0.05, 0.05, 0.0375));
      g.add(lathe([[0, 0], [0.03, 0], [0.034, 0.1], [0.032, 0.1], [0.028, 0.004], [0, 0.004]], GLASS, 0.06, 0, 0, { seg: 18, ink: false }));
      g.add(Y(0.029, 0.029, 0.002, T.mat(0xdfe8ea, { transparent: true, opacity: 0.6 }), 0.06, 0.035, 0, { ink: false, seg: 18 }));
      if (o.crystals) for (let i = 0; i < 9; i++) { const a = i * 0.7; g.add(S(0.0025, C.white, 0.06 + Math.cos(a) * 0.029, 0.01 + (i % 4) * 0.012, Math.sin(a) * 0.029, { ink: false })); }
      g.add(B(0.11, 0.003, 0.008, C.silver, 0.085, 0.002, 0.035, { ry: 0.4, t: 0.001 }), S(0.012, C.silver, 0.04, 0.004, 0.058, { s: [1, 0.3, 1.4] }));
      return g;
    },
  });

  R('candlestick-telephone', {
    name: '캔들스틱 전화기(내선)', room: '그린 부인의 방', kind: 'hand', size: [0.15, 0.33, 0.12],
    desc: '원작 XIV: 본선은 1층 앞 홀, 내선은 "one in Mrs. Greene\'s room, one in Sibella\'s room, and, I think, one in the kitchen" — 누구나 엿들을 수 있었다. 고증 추정: 1920년대 검은 캔들스틱형 탁상 전화기(높이 0.3m), 송화구, 갈고리에 건 수화기, 천 감은 줄.',
    build: () => {
      const g = grp(); const bk = 0x141414;
      g.add(lathe([[0, 0], [0.06, 0], [0.062, 0.01], [0.05, 0.03], [0.02, 0.045], [0.015, 0.05]], bk, 0, 0, 0, { seg: 20 }));
      g.add(Y(0.012, 0.014, 0.2, bk, 0, 0.15, 0, { seg: 12 }), Y(0.02, 0.02, 0.03, bk, 0, 0.26, 0, { seg: 12 }));
      g.add(lathe([[0.012, 0], [0.024, 0.03], [0.03, 0.05], [0.026, 0.055], [0.018, 0.035], [0, 0.03]], bk, 0, 0.27, 0.012, { rx: PI / 2 - 0.3, seg: 16 }));
      g.add(B(0.04, 0.008, 0.01, C.nickel, 0.025, 0.235, 0, { t: 0.001 }), B(0.008, 0.03, 0.01, C.nickel, 0.045, 0.245, 0, { t: 0.001 }));
      g.add(Y(0.016, 0.016, 0.12, bk, 0.055, 0.2, 0, { seg: 12 }), lathe([[0.016, 0], [0.03, 0.02], [0.032, 0.035], [0.0, 0.035]], bk, 0.055, 0.26, 0, { seg: 16 }));
      g.add(rod([0.055, 0.14, 0], [0.04, 0.02, 0.04], 0.004, 0x3a2a20, { ink: false }), rod([-0.04, 0.02, 0.02], [-0.07, 0.003, 0.06], 0.004, 0x3a2a20, { ink: false }));
      return g;
    },
  });

  R('two-wills', {
    name: '두 유언장(사본)', room: '그린 부인의 방', kind: 'hand', size: [0.36, 0.022, 0.38],
    desc: '원작 XVII: 그린가 변호사 벅웨이에게서 받은 두 유언의 사본. 토바이어스 — 25년간 저택에 실제로 살아야 상속, 단 에이다만 결혼하면 예외, 장서는 25년 뒤 경찰국에 기증. 그린 부인 — 다섯 자녀 균등, 죽은 사람 몫은 생존자에게. 동기 구조(설계서 0절: 우생학적 동기 대신 차별 조항과 자유). 고증 추정: 1920년대 리걸 용지 타자 사본을 세 번 접어 푸른 표지(legal backer)에 묶은 것. 본문은 게임용으로 새로 쓴 법률 문투 요약이다(원작 문장 아님).',
    build: () => {
      const g = grp();
      const backer = (k, name) => tx('backer-' + k, 128, 288, (x, w, h) => {
        x.fillStyle = '#8aa0c0'; x.fillRect(0, 0, w, h); x.fillStyle = '#f0ece0'; x.fillRect(10, 20, w - 20, 170);
        textLines(x, ['COPY', '', 'LAST WILL', 'AND', 'TESTAMENT', 'of', ...name], w / 2, 34, 17, 'bold 12px serif', '#1e2228');
        textLines(x, ['BUCKWAY & ALDINE', 'Attorneys-at-Law', 'New York'], w / 2, 225, 15, '11px serif', '#1e2228');
      });
      const page = tx('will-page', 216, 356, (x, w, h) => {
        x.fillStyle = '#f2eee2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b83a3a'; x.beginPath(); x.moveTo(28, 0); x.lineTo(28, h); x.stroke();
        textLines(x, ['LAST WILL AND TESTAMENT'], w / 2, 22, 0, 'bold 12px monospace', '#222');
        const L = ['I, TOBIAS GREENE, of the City of', 'New York, being of sound mind,', 'do make this my Last Will ...', '', 'FIRST: My said residuary estate', 'shall be held for my wife and', 'children upon condition that', 'they reside in the Greene', 'mansion for twenty-five years', 'after my death ...', '', 'SECOND: excepting only my', 'adopted daughter Ada, who upon', 'her marriage may reside', 'elsewhere ...', '', 'THIRD: my library to the', 'Police Department of the City', 'of New York ...'];
        textLines(x, L, 34, 46, 15, '10px monospace', '#2a2a2a', 'left');
      });
      g.add(B(0.216, 0.002, 0.356, 0xf2eee2, 0.06, 0.001, 0.0, { ry: -0.08, t: 0.001 }), flat(0.214, 0.354, tmat('will-page', page), 0.06, 0.0025, 0, { rz: 0.08 }));
      [['t', ['TOBIAS GREENE']], ['m', ['MRS. TOBIAS', 'GREENE']]].forEach(([k, nm], i) => {
        const x0 = -0.1 + i * 0.05, z0 = -0.02 + i * 0.03, ry = 0.15 - i * 0.25;
        g.add(B(0.095, 0.008, 0.215, 0x8aa0c0, x0, 0.007 + i * 0.008, z0, { ry, t: 0.002 }), flat(0.093, 0.213, tmat('backer-' + k, backer(k, nm)), x0, 0.0115 + i * 0.008, z0, { rz: ry }));
      });
      return g;
    },
  });

  R('east-indian-rug', {
    name: '동인도 러그', room: '그린 부인의 방', kind: 'floor', size: [4.5, 0.01, 3.5],
    desc: '원작 III: "My first glance took in an East Indian rug". 고증 추정: 4.5×3.5m 인도산 양모 카펫, 짙은 적색 바탕에 남색 테두리, 가운데 메달리온과 부테 무늬.',
    build: () => rug('eastindian', 4.5, 3.5, 0x6a1e22, (x, W, H) => {
      borderRug(x, W, H, '#6a1e22', '#2a3a5a', '#c49a3a');
      x.fillStyle = '#2a3a5a'; x.beginPath(); x.ellipse(W / 2, H / 2, 50, 36, 0, 0, 7); x.fill(); x.fillStyle = '#c49a3a'; x.beginPath(); x.ellipse(W / 2, H / 2, 20, 14, 0, 0, 7); x.fill();
      const r = rnd(51); for (let i = 0; i < 24; i++) { const cx = 30 + r() * (W - 60), cy = 30 + r() * (H - 60); x.fillStyle = 'rgba(196,154,58,.55)'; x.beginPath(); x.ellipse(cx, cy, 6, 3, r() * 3, 0, 7); x.fill(); }
    }),
  });

  // 방 3(돌 발코니)을 만들며 더한 소품: 눈 덮인 앞길과 덧신 자국 두 줄
  R('snow-walk', {
    name: '눈 덮인 앞길(덧신 자국 두 줄)', room: '돌 발코니', kind: 'floor', size: [1.8, 0.01, 5.6],
    desc: '원작 VIII·XVI. 폭 1.8m, 길이 5.6m의 앞길. 집이 있는 북쪽은 −z, 대문은 +z. 동쪽 줄은 집으로, 서쪽 줄은 대문으로 간다. tracks=false는 눈만.',
    build: (o = {}) => {
      const tracks=o.tracks!==false,key=tracks?'frost-soles':'frost';
      const surface=tx(key,576,1792,(x,w,h)=>{
        // +z is canvas down. At 320 px/m the measured 31.5 × 12 cm
        // impressions are 100.8 × 38.4 pixels. Neither trail crosses the other.
        x.fillStyle='#c0c8ce';x.fillRect(0,0,w,h);
        const r=rnd(77);
        for(let i=0;i<760;i++){
          x.fillStyle=i%2?'rgba(68,89,104,.032)':'rgba(255,255,248,.046)';
          x.beginPath();x.ellipse(r()*w,r()*h,16+r()*36,11+r()*25,r()*3,0,7);x.fill();
        }
        for(let i=0;i<16000;i++){
          x.fillStyle=i%2?'rgba(65,76,88,.20)':'rgba(245,250,252,.46)';
          x.fillRect(w*r(),h*r(),1+r()*2,1+r());
        }
        for(let i=0;i<h;i+=4){
          x.fillStyle='rgba(101,85,76,.6)';
          x.fillRect(0,i,2+r()*5,4);x.fillRect(w,i,-2-r()*5,4);
        }
        if(!tracks)return;
        const tread=new Path2D('M -17 -16 C -18 -37 -10 -50.4 2 -50.4 C 15 -50.4 19.2 -37 19.2 -19 Q 19 -7 15 4 Q 10 12 14 23 Q 19 50.4 0 50.4 Q -17 50.4 -14 23 C -12 8 -19.2 1 -17 -16Z');
        for(const east of [-1,1]){
          for(let i=0;i<9;i++){
            const side=i%2?1:-1;
            x.save();x.translate(w/2+east*255+side*10,94+i*194+(east>0?30:0));
            if(east<0)x.rotate(PI);
            x.scale(side*east,1);x.rotate(.056+r()*.035);
            x.strokeStyle='#edf2f5';x.lineWidth=4;x.stroke(tread);
            const depth=x.createLinearGradient(-18,-20,16,26);
            depth.addColorStop(0,'#2f3f4a');depth.addColorStop(.62,'#657882');depth.addColorStop(1,'#8999a4');
            x.fillStyle=depth;x.fill(tread);x.clip(tread);
            x.strokeStyle='#374957';x.lineWidth=3;x.stroke(tread);
            x.strokeStyle='#95a6af';x.lineWidth=1.65;
            for(let y=-44;y<11;y+=5){
              x.beginPath();x.moveTo(-16,y);x.lineTo(0,y-5);x.lineTo(17,y);x.stroke();
            }
            x.fillStyle='#4d606b';x.beginPath();x.ellipse(0,32,12,14,0,0,7);x.fill();
            x.strokeStyle='#8799a7'; for(let y=24;y<44;y+=5){x.beginPath();x.moveTo(-10,y);x.lineTo(10,y);x.stroke();}
            x.restore();
          }
        }
      });
      // The old box sat 1 mm below the image. Once the entire 5.6 m walk
      // fits in the viewer its lid can win the depth test in horizontal bands.
      const snow=flat(1.8,5.6,tmat(key,surface,{color:0xb6c0cc,side:THREE.DoubleSide}),0,.009,0);
      snow.userData.imprint=true;
      return grp(snow);
    },
  });
})();
