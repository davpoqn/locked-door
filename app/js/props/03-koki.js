// 〈봉인된 갱도〉 소품 — 원작: 坑鬼 (大阪圭吉, 1937). 근거: research/originals/03-koki.md, design/themes/03-koki.md
// 무대: 쇼와 12년(1937) 4월 초, 中越炭礦 滝口坑(가공). 지하 500척(약 150m)의 해저 탄광.
// 원작에 치수가 없는 것은 쇼와 초기 일본 탄광의 실제 설비를 기준으로 정했다(설계서 "고증 추정").
(() => {
  const T = G.Toon;
  const ID = '03-koki';
  G.PropLib.theme(ID, { title: '봉인된 갱도', desc: '쇼와 12년 4월, 해저 탄광 다키구치갱. 지하 500자 편반갱의 철 방화문이 점토로 봉인되고, 그 앞에서 사람이 하나씩 죽는다.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(실제 재료 색) ----------
  const K = {
    coal: 0x17161a, coal2: 0x222127, coalHi: 0x3b3c47, dust: 0x26231f, shale: 0x4a4641,
    pine: 0x86663f, pineD: 0x5e4a33, pineB: 0x1f1a15, lag: 0x6b5539,
    brickD: 0x553226, conc: 0x6e6b64,
    rail: 0x4b4744, railTop: 0x8e8a84, tie: 0x463728,
    iron: 0x3a3937, ironD: 0x262524, ironL: 0x5a5856, rust: 0x6d4a33,
    clayW: 0x7b5f45, clayD: 0xb29d7e,
    brass: 0xb08d4a, brassD: 0x86693a, steel: 0x8a8d90, steelD: 0x5d6064, glass: 0xc9d6d4,
    cedar: 0x7b5a3c, cedarD: 0x5b412b, varnish: 0x6a4529, paper: 0xece6d6, paperY: 0xe2d6b8,
    ampera: 0xb39a62, straw: 0xd9cfa6, bamboo: 0x9aa364, bambooD: 0x76804a,
    enamel: 0xe8e4d8, enamelG: 0x3e5a4a, pumpG: 0x3f4a44, castG: 0x50565a, slate: 0x2b2d2e,
    jar: 0x5e3a20, jarHi: 0x8a6a3a, white: 0xe9e6dc,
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
  // 임의 지오메트리: 회전은 지오메트리 원점 기준, 외곽선은 실제 경계 상자 기준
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
  const lathe = (pts, c, x, y, z, o = {}) => M(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), o.seg || 24), c, x, y, z, Object.assign({ edges: false }, o));
  const torus = (R0, r, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(R0, r, o.rs || 8, o.ts || 28, o.arc || PI * 2), c, x, y, z, Object.assign({ edges: false, t: Math.min(0.006, r * 0.5) }, o));
  function tube(pts, r, c, o = {}) {
    const v = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = v.length === 2 ? new THREE.LineCurve3(v[0], v[1]) : new THREE.CatmullRomCurve3(v);
    return M(new THREE.TubeGeometry(curve, o.ts || Math.max(2, (pts.length - 1) * 8), r, o.rs || 6, false), c, 0, 0, 0, Object.assign({ edges: false, t: Math.min(0.005, r * 0.5) }, o));
  }
  const ext = (shape, depth, c, x, y, z, o = {}) => M(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: o.cs || 8 }), c, x, y, z, Object.assign({ edges: true }, o));
  // 울퉁불퉁한 덩어리(탄괴·돌·점토). 크기(sx,sy,sz)를 정확히 맞춘다.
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
  const fmat = (c) => T.mat(c);   // 덩어리 지오메트리는 면마다 법선이 따로라 저절로 각진 면이 된다
  const gmat = (c, op) => MC['g' + c + '-' + op] || (MC['g' + c + '-' + op] = T.mat(c, { transparent: true, opacity: op, depthWrite: false }));
  const dmat = (c) => MC['d' + c] || (MC['d' + c] = T.mat(c, { side: THREE.DoubleSide }));
  const bmat = (c) => MC['b' + c] || (MC['b' + c] = T.mat(c, { side: THREE.BackSide }));
  const lmat = (c) => MC['l' + c] || (MC['l' + c] = new THREE.MeshBasicMaterial({ color: c }));
  const lump = (sx, sy, sz, c, x, y, z, seed, o = {}) => M(lumpGeo(sx, sy, sz, seed, o.detail || 0, o.amp), c, x, y, z,
    Object.assign({ mat: fmat(c), edges: Math.min(sx, sy, sz) > 0.12, t: tk(sx, sy, sz) * 0.7 }, o));
  const glowBall = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), lmat(c)); m.position.set(x, y, z); return m; };
  const S = (w, h, t, x, y, z, o = {}) => T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));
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

  // ---------- 텍스처 ----------
  const FM = '"Gowun Batang",serif';
  const FG = '"Gowun Dodum",sans-serif';
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  // 세로쓰기: 한 글자씩 아래로. 숫자는 세 자리까지 한 칸에 가로로 세운다.
  function vt(x, s, cx, y0, size, gap = 1.12) { const t = String(s).match(/\d{1,3}|[\s\S]/g) || []; for (let i = 0; i < t.length; i++) x.fillText(t[i], cx, y0 + i * size * gap); }
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  // 세로쓰기 장부(오른쪽에서 왼쪽으로 줄이 나간다). cols: 문자열 배열(맨 오른쪽부터)
  function ledger(x, w, h, cols, o = {}) {
    x.fillStyle = o.bg || '#e9e1cc'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 90, '#9c8f74', 2, o.seed || 3, 0.05, 0.18);
    const cw = o.cw || 34, fs = o.fs || 20, top = o.top || 26;
    if (o.grid) {
      x.strokeStyle = 'rgba(150,60,50,.55)'; x.lineWidth = 1;
      for (let i = 0; i <= cols.length; i++) { const cx = w - 14 - i * cw; x.beginPath(); x.moveTo(cx, 14); x.lineTo(cx, h - 14); x.stroke(); }
      (o.rows || []).forEach((ry) => { x.beginPath(); x.moveTo(14, ry); x.lineTo(w - 14, ry); x.stroke(); });
    }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    cols.forEach((c, i) => {
      if (!c) return;
      const cx = w - 14 - cw / 2 - i * cw;
      const parts = Array.isArray(c) ? c : [[c, top]];
      parts.forEach(([s, y0, col, size, font]) => { x.fillStyle = col || '#2a2520'; x.font = `${size || fs}px ${font || FM}`; vt(x, s, cx, y0, size || fs, 1.08); });
    });
    if (o.after) o.after(x, w, h);
  }
  const brickMat = (key, courses, across, soot) => tmat(key, 512, 512, (x, w, h) => {
    x.fillStyle = '#857a6c'; x.fillRect(0, 0, w, h);
    const ch = h / courses, bw = w / across, r = rng(courses * 31 + across);
    for (let i = 0; i < courses; i++) for (let j = -1; j <= across; j++) {
      const v = r();
      x.fillStyle = v < 0.2 ? '#5f3324' : v < 0.6 ? '#76402d' : v < 0.85 ? '#83492f' : '#6a3a2b';
      x.fillRect(j * bw + (i % 2) * bw / 2 + 2, i * ch + 2, bw - 4, ch - 4);
    }
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, `rgba(12,9,7,${soot ? 0.6 : 0.25})`); g.addColorStop(1, 'rgba(12,9,7,0.08)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    speck(x, w, h, 260, '#1a1410', 2.5, courses + across);
  });
  const coalTex = (burnt) => tmat(burnt ? 'coal-burnt' : 'coal', 512, 512, (x, w, h) => {
    const r = rng(burnt ? 9 : 3);
    x.fillStyle = burnt ? '#2b2927' : '#141317'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {   // 탄층의 줄무늬(윤기 있는 띠와 흐린 띠)
      const y = r() * h, hh = 2 + r() * 12;
      x.fillStyle = burnt ? `rgba(${90 + (r() * 40) | 0},${86 + (r() * 36) | 0},${80 + (r() * 30) | 0},${0.12 + r() * 0.2})`
        : (r() < 0.5 ? `rgba(70,72,86,${0.2 + r() * 0.25})` : `rgba(0,0,0,${0.25 + r() * 0.3})`);
      x.fillRect(0, y, w, hh);
    }
    x.strokeStyle = 'rgba(0,0,0,.7)'; x.lineWidth = 2;   // 절리(클리트)
    for (let i = 0; i < 30; i++) { const x0 = r() * w, y0 = r() * h; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + (r() - 0.5) * 12, y0 + 20 + r() * 60); x.stroke(); }
    if (burnt) speck(x, w, h, 160, '#77716a', 14, 4, 0.08, 0.25);   // 먹물 뿌린 헌 솜 같은 그을음
    else {
      x.strokeStyle = 'rgba(120,124,140,.35)'; x.lineWidth = 1.5;   // 곡괭이 자국
      for (let i = 0; i < 40; i++) { const x0 = r() * w, y0 = r() * h; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + 8 + r() * 10, y0 + 5 + r() * 8); x.stroke(); }
    }
  });
  const boardMat = (key, base, n) => tmat(key, 256, 256, (x, w, h) => {
    const r = rng(n * 7 + key.length); x.fillStyle = base; x.fillRect(0, 0, w, h);
    const pw = w / n;
    for (let i = 0; i < n; i++) {
      x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,240,220'},${0.04 + r() * 0.08})`; x.fillRect(i * pw, 0, pw, h);
      x.strokeStyle = 'rgba(40,25,10,.25)'; x.lineWidth = 1;
      for (let k = 0; k < 5; k++) { const gx = i * pw + 3 + r() * (pw - 6); x.beginPath(); x.moveTo(gx, 0); x.bezierCurveTo(gx + 3, h * 0.3, gx - 3, h * 0.6, gx + 1, h); x.stroke(); }
      x.fillStyle = 'rgba(20,12,6,.6)'; x.fillRect(i * pw, 0, 2, h);
    }
    speck(x, w, h, 120, '#1c1712', 1.5, n, 0.1, 0.3);   // 탄진
  });
  const concMat = (key, base) => tmat(key, 256, 256, (x, w, h) => {
    x.fillStyle = base || '#6f6c65'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 500, '#2e2c29', 1.5, 12);
    x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 2;   // 거푸집 널 자국
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(0, i * h / 6); x.lineTo(w, i * h / 6); x.stroke(); }
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,10,10,.35)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  const clayMat = (dry) => tmat(dry ? 'clay-dry' : 'clay-wet', 256, 256, (x, w, h) => {
    const r = rng(dry ? 21 : 22);
    x.fillStyle = dry ? '#b19c7c' : '#7a5e44'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 200, dry ? '#cdbb9b' : '#5f4632', 3, 5);
    if (dry) {   // 얇은 데부터 말라 생긴 도마뱀붙이(守宮) 모양 잔금
      x.strokeStyle = 'rgba(60,44,30,.85)'; x.lineWidth = 1.6;
      for (let i = 0; i < 28; i++) { let px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (r() - 0.5) * 34; py += (r() - 0.5) * 34; x.lineTo(px, py); } x.stroke(); }
    } else {     // 흙손 자국
      x.strokeStyle = 'rgba(160,130,100,.35)'; x.lineWidth = 3;
      for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(r() * w, r() * h, 20 + r() * 30, r() * 3, r() * 3 + 1.2); x.stroke(); }
    }
  });
  const weaveMat = (key, base, line, extra) => tmat(key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    x.strokeStyle = line; x.lineWidth = 1;
    for (let y = 0; y < h; y += 4) { x.globalAlpha = 0.35 + ((y / 4) % 3) * 0.1; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
    x.globalAlpha = 0.8; x.lineWidth = 2;
    for (let xx = 16; xx < w; xx += 32) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); }
    x.globalAlpha = 1; speck(x, w, h, 80, '#3a3020', 2, key.length, 0.05, 0.2);
  }, extra);
  // 간판·명판: 가로(전쟁 전 관행대로 오른쪽에서 왼쪽으로 쓸 때는 글자를 뒤집어 넘긴다) 또는 세로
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
  // 구조물: 벽돌 아치, 갱목 동바리, 탄벽, 레일, 방화문, 통풍관, 전등
  // ======================================================================
  R('brick-vault', {
    name: '벽돌 아치 구간', room: '1 권양장·감시소 / 9 광장 펌프장', kind: 'floor', size: [6.32, 4.67, 2],
    desc: '수직갱 바닥 권양장과 갱내 광장을 덮는 벽돌 아치 2m 구간. 원작 1절 ‘밝은 벽돌 아치 광장’. 안쪽 폭 5.4m, 옆벽 2.6m, 아치 꼭대기 4.2m, 벽 두께 0.46m(벽돌 두 장 쌓기, 고증 추정). 위로 갈수록 그을음, 홍예 시작선에 띠 벽돌, 왼쪽 벽에 납피복 전력선 3가닥. 여러 개를 이어 방을 만든다. 상태: o.span = 안폭(기본 5.4m, 권양장·펌프장은 8.0m — 아치 높이도 비례해 커진다).',
    build: (o = {}) => {
      const g = grp(), L = 2.0, span = o.span || 5.4, wallH = 2.6, rise = span * 0.296, th = 0.46;
      const Rr = (span * span / 4 + rise * rise) / (2 * rise), cy = wallH + rise - Rr, half = Math.asin(span / 2 / Rr);
      const wm = brickMat('brick-wall', 34, 8, false), am = brickMat('brick-arch', 8, 8, true);
      [-1, 1].forEach((s) => {
        g.add(B(th, wallH, L, 0xffffff, s * (span / 2 + th / 2), wallH / 2, 0, { mat: wm }));
        g.add(B(0.1, 0.16, L, K.brickD, s * (span / 2 - 0.03), wallH - 0.02, 0));
      });
      const N = 12, da = (2 * half) / N, rm = Rr + th / 2;
      for (let i = 0; i < N; i++) {
        const a = -half + (i + 0.5) * da;
        g.add(B(2 * rm * Math.sin(da / 2) * 1.03, th, L, 0xffffff, rm * Math.sin(a), cy + rm * Math.cos(a), 0, { mat: am, rz: -a }));
      }
      [2.08, 2.15, 2.22].forEach((y) => g.add(C(0.018, 0.018, L, 0x2a2b2d, -(span / 2 - 0.05), y, 0, { rx: PI / 2, seg: 8 })));
      [-0.6, 0.6].forEach((z) => g.add(B(0.1, 0.2, 0.03, K.ironD, -(span / 2 - 0.05), 2.15, z)));
      return g;
    },
  });

  // 鳥居枠: 다리 둘 + 갓나무(笠木), 위와 옆에 널(矢板)
  function timberSet(p, o = {}) {
    const g = grp(), burnt = !!o.burnt, r0 = rng(burnt ? 91 : 19);
    const wood = burnt ? K.pineB : K.pine, lagC = burnt ? 0x231d18 : K.lag;
    const { w0, w1, h, r, L } = p;
    const legLen = Math.hypot(w0 - w1, h), tilt = Math.atan2(w0 - w1, h);
    [-1, 1].forEach((s) => {
      const lr = burnt ? r * 0.8 : r;
      g.add(C(lr * 0.92, lr, legLen, wood, s * (w0 + w1) / 2, h / 2, 0, { rz: s * tilt, seg: 10 }));
      g.add(B(0.26, 0.05, 0.24, burnt ? 0x2a221b : K.pineD, s * w0, 0.025, 0));
      const d = r + 0.02, sub = new THREE.Group();
      sub.position.set(s * ((w0 + w1) / 2 + d * Math.cos(tilt)), h / 2 + d * Math.sin(tilt), 0); sub.rotation.z = s * tilt; g.add(sub);
      if (p.lagSides && !burnt) {
        for (let yy = -legLen / 2 + 0.14; yy < legLen / 2 - 0.05; yy += 0.165) sub.add(B(0.03, 0.15, L, lagC, 0, yy, 0));
        sub.add(B(0.1, legLen, L, 0xffffff, s * 0.065, 0, 0, { mat: coalTex(false) }));
      } else {
        const off = burnt ? 0.28 : 0;   // 불탄 탄벽은 불규칙하게 물러난다
        sub.add(B(0.22, legLen + 0.12, L, 0xffffff, s * (off + 0.11), 0.04, 0, { mat: coalTex(burnt) }));
        for (let k = 0; k < 4; k++) {
          const sz = 0.15 + r0() * 0.2;
          sub.add(lump(0.1 + r0() * 0.08, sz, sz * 1.2, burnt ? (k % 2 ? 0x34312f : 0x5c5852) : K.coal2, s * (off - 0.02), -legLen / 2 + 0.3 + k * (legLen / 4.4), (r0() - 0.5) * 0.5, 300 + k + (s > 0 ? 10 : 0)));
        }
      }
    });
    const capL = 2 * (w1 + r + 0.12);
    if (!burnt) {
      g.add(C(r, r, capL, wood, 0, h + r, 0, { rz: PI / 2, seg: 10 }));
      [-1, 1].forEach((s) => g.add(B(0.06, 0.04, 0.14, K.pineD, s * w1 * 0.55, h + 2 * r + 0.0, 0.1)));   // 쐐기
    } else {   // 타서 부러진 갓나무
      g.add(C(r * 0.85, r * 0.85, capL * 0.55, wood, -capL * 0.22, h + r - 0.06, 0, { rz: PI / 2 - 0.12, seg: 8 }));
      g.add(C(r * 0.8, r * 0.8, capL * 0.4, wood, 0.3, r * 0.8, 0.15, { rz: PI / 2, ry: 0.5, seg: 8 }));
    }
    const yl = h + 2 * r + 0.015;
    for (let x = -w1 - 0.1; x <= w1 + 0.1 + 1e-6; x += 0.17) {
      if (burnt && r0() < 0.45) continue;
      g.add(B(0.155, 0.03, L, lagC, x, yl - (burnt ? r0() * 0.05 : 0), 0, burnt ? { rz: (r0() - 0.5) * 0.3 } : {}));
    }
    g.add(B(2 * w1 + 0.6, 0.15, L, burnt ? 0x2c2927 : K.shale, 0, yl + 0.09, 0));
    return g;
  }
  R('panban-set', {
    name: '편반 갱목 동바리(도리이 틀) 1m 구간', room: '2 좌편반 / 3 방화문 앞 / 6 봉쇄된 편반', kind: 'floor', size: [2.85, 2.47, 1],
    desc: '편반갱의 지보. 원작 4절 ‘도리이 모양으로 짜서 받친 갱목’. 소나무 통나무(지름 18cm) 다리 둘이 위로 좁아지게 서고(바닥 안폭 2.4m→위 2.1m) 갓나무를 얹은 3부재 틀, 위와 옆에 널을 대고 그 뒤로 탄층이 보인다. 안 높이 2.1m(고증 추정: 탄차 통행에 필요한 만큼만 판 갱도, 3절). 1m 간격으로 늘어놓는다. 상태: o.span = 바닥 안폭(기본 2.4m, 분기부는 3.6m).',
    build: (o = {}) => { const w0 = (o.span || 2.4) / 2; return timberSet({ w0, w1: w0 - 0.15, h: 2.1, r: 0.09, L: 1.0, lagSides: true }, o); },
  });
  R('kiriha-set', {
    name: '채탄갱 갱목 동바리 1m 구간', room: '2 미네키치의 채탄장 / 7 발화갱 내부', kind: 'floor', size: [2.63, 2.09, 1],
    desc: '미네키치의 채탄갱(막장) 지보. 원작 4절의 도리이형 갱목. 안폭 2.0m→1.76m, 안 높이 1.75m, 옆은 널 없이 탄벽이 그대로 드러난다(고증 추정). 상태: o.burnt 이면 발화 뒤 모습 — 숯이 된 다리, 부러져 떨어진 갓나무, 빠진 널, 먹물 뿌린 헌 솜처럼 그을려 불규칙하게 물러난 탄벽(4절).',
    build: (o = {}) => timberSet({ w0: 1.0, w1: 0.88, h: 1.75, r: 0.075, L: 1.0, lagSides: false }, o),
  });

  R('coal-wall', {
    name: '탄벽', room: '2 채탄장 / 6 봉쇄된 편반 / 7 발화갱', kind: 'wall', size: [2, 2, 0.27],
    desc: '탄층을 그대로 드러낸 벽 2×2m. 윤기 나는 띠와 흐린 띠가 번갈아 쌓이고 혈암(셰일) 끼임층 한 줄, 곡괭이 자국, 튀어나온 탄괴. 상태: o.scar 이면 4절의 ‘새 단면’ — 탄괴를 막 쳐서 떨어뜨린 번들거리는 새 단면과 발치에 흩어진 탄괴(가짜 시신 현장). o.burnt 이면 발화갱의 그을린 탄벽.',
    build: (o = {}) => {
      const g = grp(), burnt = !!o.burnt, r = rng(burnt ? 57 : 41);
      g.add(B(2.0, 2.0, 0.12, 0xffffff, 0, 1.0, 0.06, { mat: coalTex(burnt) }));
      g.add(B(2.0, 0.06, 0.03, burnt ? 0x4a4642 : K.shale, 0, 1.34, 0.125));
      for (let i = 0; i < 11; i++) {
        const sx = 0.22 + r() * 0.34, sy = 0.16 + r() * 0.3, sz = 0.08 + r() * 0.15;
        const x = -1 + sx / 2 + r() * (2 - sx), y = sy / 2 + 0.02 + r() * (1.96 - sy);
        g.add(lump(sx, sy, sz, burnt ? (i % 3 ? 0x2e2c2b : 0x57534e) : (i % 3 ? K.coal : K.coal2), x, y, 0.12 + sz * 0.3, 40 + i));
      }
      if (o.scar) {
        g.add(lump(0.7, 0.5, 0.06, K.coalHi, 0.25, 0.75, 0.13, 7, { edges: true }));
        g.add(lump(0.3, 0.25, 0.08, 0x45465a, 0.45, 0.62, 0.15, 8));
        for (let i = 0; i < 6; i++) { const s = 0.06 + r() * 0.14; g.add(lump(s * 1.3, s, s * 1.1, i % 2 ? 0x2a2a31 : K.coal, 0.1 + (r() - 0.3) * 0.9, s / 2, 0.3 + r() * 0.35, 60 + i)); }
      }
      return g;
    },
  });

  // ---------- 레일(궤간 508mm, 9kg 레일, 고증 추정) ----------
  function railLine(g, len, x, z = 0) {
    g.add(B(0.064, 0.012, len, K.rail, x, 0.096, z, { t: 0.003 }));
    g.add(B(0.009, 0.034, len, K.rail, x, 0.119, z, { t: 0.002 }));
    g.add(B(0.032, 0.02, len, K.railTop, x, 0.146, z, { t: 0.003 }));
  }
  R('rail-straight', {
    name: '갱내 레일 2m 구간', room: '전 구간(편반·채탄갱·권양장)', kind: 'floor', size: [0.9, 0.16, 2],
    desc: '탄차가 다니는 경편 레일. 궤간 508mm, 9kg/m 레일, 침목 0.5m 간격, 개못과 이음판. 1절 ‘레일 침목에라도 걸렸는지’. 상태: o.twisted 이면 발화갱 안쪽의 ‘엿처럼 비틀려 휜’ 레일과 탄 침목(4절).',
    build: (o = {}) => {
      const g = grp(), G2 = 0.27;
      if (!o.twisted) {
        [-0.75, -0.25, 0.25, 0.75].forEach((z) => {
          g.add(B(0.9, 0.09, 0.13, K.tie, 0, 0.045, z));
          [-1, 1].forEach((s) => [-0.045, 0.045].forEach((dx) => g.add(B(0.012, 0.03, 0.012, K.ironD, s * G2 + dx, 0.105, z + (dx > 0 ? 0.03 : -0.03), { t: 0.002 }))));
        });
        [-G2, G2].forEach((x) => railLine(g, 2.0, x));
        [-G2, G2].forEach((x) => [-1, 1].forEach((s) => g.add(B(0.008, 0.03, 0.2, K.ironD, x + s * 0.02, 0.12, 0.9, { t: 0.002 }))));
      } else {
        const r = rng(5);
        [-0.75, -0.25, 0.25, 0.75].forEach((z) => g.add(B(0.9 - r() * 0.3, 0.07, 0.12, 0x241c16, (r() - 0.5) * 0.2, 0.035, z, { ry: (r() - 0.5) * 0.5 })));
        [-G2, G2].forEach((x0, k) => {
          const pts = [];
          for (let i = 0; i <= 8; i++) pts.push([x0 + Math.sin(i * 1.3 + k) * 0.12 * (i / 8), 0.13 + Math.max(0, Math.sin(i * 0.9 + k * 2)) * 0.12, -1 + i * 0.25]);
          g.add(tube(pts, 0.02, 0x4a3a33, { ts: 40 }));
        });
      }
      return g;
    },
  });
  R('rail-curve', {
    name: '급커브 레일(반지름 3m, 90°)', room: '2 좌편반 → 미네키치의 채탄장 입구', kind: 'floor', size: [3.45, 0.16, 3.45],
    desc: '편반에서 미네키치의 채탄갱으로 꺾어 드는 급커브. 1절 ‘마지막 분기점을 건너 급커브를 꺾어’. 중심선 반지름 3.0m의 4분원, 침목 10개. 한쪽 끝은 -z 방향, 다른 끝은 +x 방향으로 이어진다.',
    build: () => {
      const g = grp(), Rc = 3.0, n = 14, A = PI / 2;
      [Rc - 0.27, Rc + 0.27].forEach((rr) => {
        for (let i = 0; i < n; i++) {
          const pm = (i + 0.5) * A / n, len = 2 * rr * Math.sin(A / n / 2) * 1.04;
          const x = Rc - rr * Math.cos(pm), z = -rr * Math.sin(pm), ry = PI - pm;
          g.add(B(0.064, 0.012, len, K.rail, x, 0.096, z, { ry, t: 0.003 }));
          g.add(B(0.032, 0.054, len, K.railTop, x, 0.129, z, { ry, t: 0.003 }));
        }
      });
      for (let k = 0; k < 10; k++) { const pm = (k + 0.5) * A / 10; g.add(B(0.9, 0.09, 0.13, K.tie, Rc - Rc * Math.cos(pm), 0.045, -Rc * Math.sin(pm), { ry: PI - pm })); }
      return centerXZ(g);
    },
  });
  R('rail-points', {
    name: '분기점과 쇠공 추 전철기', room: '2 좌편반 / 3 방화문 앞', kind: 'floor', size: [2.49, 0.68, 3.01],
    desc: '편반 본선에서 채탄갱으로 갈라지는 분기점. 1절에서 오시나가 ‘얽힌 레일 분기점에 걸려’ 넘어진 곳. 본선 3m, 반지름 6m로 오른쪽(+x)에 갈라지는 분기선, 크로싱(철차)과 가드레일, 흰 칠한 쇠공 추가 달린 손 전철기(고증 추정). 상태: o.thrown 이면 분기선 쪽으로 넘긴 상태(레버가 반대로 눕는다).',
    build: (o = {}) => {
      const g = grp(), G2 = 0.27, zs = -1.2, Rd = 6, zEnd = 1.5;
      [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25].forEach((z) => g.add(B(1.7, 0.09, 0.13, K.tie, 0.3, 0.045, z)));
      [-G2, G2].forEach((x) => railLine(g, 3.0, x));
      const xd = (z) => (z - zs) * (z - zs) / (2 * Rd);
      [-G2, G2].forEach((off) => {
        const n = 8;
        for (let i = 0; i < n; i++) {
          const za = zs + (zEnd - zs) * i / n, zb = zs + (zEnd - zs) * (i + 1) / n;
          let xa = xd(za) + off; const xb = xd(zb) + off;
          if (i === 0 && off < 0 && !o.thrown) xa += 0.05;   // 텅레일 끝이 벌어진 상태
          const len = Math.hypot(xb - xa, zb - za), ry = Math.atan2(xb - xa, zb - za);
          g.add(B(0.06, 0.012, len, K.rail, (xa + xb) / 2, 0.096, (za + zb) / 2, { ry, t: 0.003 }));
          g.add(B(0.03, 0.054, len, K.railTop, (xa + xb) / 2, 0.129, (za + zb) / 2, { ry, t: 0.003 }));
        }
      });
      g.add(B(0.14, 0.02, 0.35, K.ironD, G2 + 0.02, 0.1, 1.3));
      g.add(B(0.03, 0.04, 0.5, K.rail, -G2 + 0.05, 0.13, 1.25));
      const lx = -0.85, lz = -0.9;
      g.add(B(0.32, 0.05, 0.36, K.ironD, lx, 0.025, lz));
      g.add(B(0.08, 0.14, 0.12, K.iron, lx, 0.12, lz));
      const arm = new THREE.Group(); arm.position.set(lx, 0.16, lz); arm.rotation.z = o.thrown ? -0.75 : 0.75; g.add(arm);
      arm.add(C(0.018, 0.022, 0.55, K.iron, 0, 0.27, 0, { seg: 8 }));
      arm.add(T.ball(0.075, 0xd8d2c0, 0, 0.56, 0, { t: 0.006 }));
      g.add(C(0.012, 0.012, 0.6, K.ironD, (lx - G2) / 2, 0.07, zs + 0.05, { rz: PI / 2, seg: 6 }));
      return centerXZ(g);
    },
  });

  // ---------- 채탄갱 철 방화문 ----------
  function rivetRow(parent, pts, z, c = K.ironL) { pts.forEach(([x, y]) => parent.add(C(0.009, 0.009, 0.008, c, x, y, z, { rx: PI / 2, ink: false, seg: 8 }))); }
  R('fire-door-kiriha', {
    name: '채탄갱 철 방화문(점토 봉인)', room: '2 미네키치의 채탄장 입구 / 3 방화문 앞 / 7 발화갱 개방', kind: 'wall', size: [2.6, 2.2, 0.99],
    desc: '미네키치의 채탄갱 입구에 ‘마련된 튼튼한 철 방화문’(1절). 편반 벽에 쌓은 벽돌 방화벽(폭 2.6, 높이 2.2, 두께 0.3m)에 입구 1.3×1.9m, 철판 문짝 1.42×1.46m가 바깥쪽(편반 쪽)에 붙고, 문 한가운데 축에 걸린 빗장이 양쪽 걸쇠에 걸린다 — 빗장은 바깥에만 있다(5절). 문 위 틈으로 채탄갱 통풍관(지름 20cm)이 점토를 뚫고 나와 편반의 굵은 철관(30cm)에 플랜지 이음매로 합류(1절). 문 아래 틈은 레일이 지나가 점토로 메운다. ' +
      '상태: o.seal = \'dry\'(기본: 말라서 색이 바래고 도마뱀붙이 모양 잔금), \'wet\'(갓 바른 점토), \'scraped\'(긁어낸 자국), \'none\'. o.open 이면 빗장을 튕겨 올리고 문을 끌어 연 상태(4절). o.pipe = \'cut\' 이면 마루야마 기사가 이음매에서 잘라 낸 관을 철사로 천반 갱목에 매단 상태(2절). o.hot 이면 열로 거무죽죽하게 달아오른 문(1절). o.through 이면 뒤쪽 어둠판을 빼서 실제 갱도와 잇는다.',
    build: (o = {}) => {
      const g = grp();
      const seal = o.seal || (o.open ? 'none' : 'dry');
      const bw = 2.6, bh = 2.2, bd = 0.3, ow = 1.3, oh = 1.9, py = 1.77;
      const bm = brickMat('brick-door', 30, 6, true);
      const pw = (bw - ow) / 2;
      [-1, 1].forEach((s) => g.add(B(pw, bh, bd, 0xffffff, s * (ow / 2 + pw / 2), bh / 2, bd / 2, { mat: bm })));
      g.add(B(ow, bh - oh, bd, 0xffffff, 0, oh + (bh - oh) / 2, bd / 2, { mat: bm }));
      if (!o.through) g.add(B(ow, oh, 0.02, 0x07070a, 0, oh / 2, 0.012, { ink: false }));
      [-0.27, 0.27].forEach((x) => { g.add(B(0.032, 0.02, 0.62, K.railTop, x, 0.146, 0.31, { t: 0.003 })); g.add(B(0.064, 0.05, 0.62, K.rail, x, 0.111, 0.31, { t: 0.003 })); });
      // 문짝(왼쪽 경첩, 바깥으로 연다)
      const leaf = new THREE.Group(); leaf.position.set(-0.71, 0, bd + 0.004); g.add(leaf);
      const dc = o.hot ? 0x4a3832 : K.iron;
      leaf.add(B(1.42, 1.46, 0.012, dc, 0.71, 0.89, 0.006));
      leaf.add(B(1.42, 0.05, 0.035, dc, 0.71, 0.185, 0.03)); leaf.add(B(1.42, 0.05, 0.035, dc, 0.71, 1.595, 0.03));
      leaf.add(B(0.05, 1.36, 0.035, dc, 0.025, 0.89, 0.03)); leaf.add(B(0.05, 1.36, 0.035, dc, 1.395, 0.89, 0.03));
      leaf.add(B(1.32, 0.06, 0.03, dc, 0.71, 0.62, 0.027)); leaf.add(B(1.32, 0.06, 0.03, dc, 0.71, 1.2, 0.027));
      const rv = [];
      for (let i = 0; i < 7; i++) { rv.push([0.1 + i * 0.2, 0.185]); rv.push([0.1 + i * 0.2, 1.595]); }
      rivetRow(leaf, rv, 0.05);
      [0.45, 1.35].forEach((y) => { leaf.add(B(0.42, 0.055, 0.012, K.ironD, 0.21, y, 0.054)); leaf.add(C(0.022, 0.022, 0.12, K.ironD, -0.02, y, 0.03, { seg: 10 })); });
      leaf.add(torus(0.05, 0.009, K.ironD, 1.25, 0.9, 0.06, { arc: PI, rz: -PI / 2 }));   // 손잡이
      const barred = !o.open && !o.unbarred;
      const bar = B(1.64, 0.07, 0.025, K.ironD, 0, 0, 0, { rz: barred ? 0 : PI / 2 }); bar.position.set(0.71, 0.95, 0.078); leaf.add(bar);
      leaf.add(C(0.028, 0.028, 0.05, K.ironL, 0.71, 0.95, 0.065, { rx: PI / 2 }));
      if (o.open) leaf.rotation.y = -1.65;
      [0.45, 1.35].forEach((y) => g.add(B(0.1, 0.14, 0.02, K.ironD, -0.8, y, bd + 0.01)));
      [-0.86, 0.86].forEach((x) => { g.add(B(0.08, 0.025, 0.09, K.ironD, x, 0.902, bd + 0.06)); g.add(B(0.025, 0.1, 0.09, K.ironD, x + Math.sign(x) * 0.04, 0.94, bd + 0.06)); });
      // 점토 봉인
      if (!o.open && seal !== 'none' && seal !== 'scraped') {
        const cm = clayMat(seal !== 'wet');
        g.add(B(ow + 0.04, oh - 1.62 + 0.02, bd + 0.04, 0xffffff, 0, (1.62 + oh) / 2, (bd + 0.04) / 2, { mat: cm }));
        g.add(B(ow + 0.04, 0.17, bd + 0.04, 0xffffff, 0, 0.085, (bd + 0.04) / 2, { mat: cm }));
        [-0.71, 0.71].forEach((x) => g.add(B(0.11, 1.48, 0.035, 0xffffff, x, 0.89, bd + 0.024, { mat: cm })));
        g.add(B(1.5, 0.08, 0.035, 0xffffff, 0, 1.62, bd + 0.024, { mat: cm }));
      }
      if (seal === 'scraped') {   // 긁어내고 남은 부스러기
        const r = rng(13), cm = clayMat(true);
        [-1, 1].forEach((s) => g.add(B(0.05, 1.5, 0.02, 0xffffff, s * 0.665, 0.9, bd + 0.012, { mat: cm })));
        for (let i = 0; i < 9; i++) { const sz = 0.03 + r() * 0.06; g.add(lump(sz * 1.6, sz * 0.6, sz, K.clayD, (r() - 0.5) * 1.3, sz * 0.3, bd + 0.15 + r() * 0.4, 500 + i)); }
      }
      // 통풍관: 편반 본관(가로) + T 이음, 채탄갱 관(문 위 틈)
      g.add(C(0.15, 0.15, 2.5, K.ironD, 0, py, 0.8, { rz: PI / 2, seg: 20 }));
      [-1.25, 1.25].forEach((x) => g.add(C(0.19, 0.19, 0.03, K.iron, x, py, 0.8, { rz: PI / 2, seg: 20 })));
      g.add(C(0.105, 0.105, 0.06, K.ironD, 0, py, 0.63, { rx: PI / 2 }));
      g.add(C(0.15, 0.15, 0.025, K.iron, 0, py, 0.598, { rx: PI / 2 }));
      if (o.pipe === 'cut') {
        const sub = new THREE.Group(); sub.position.set(0, py, 0.04); sub.rotation.x = 0.2; g.add(sub);
        sub.add(C(0.1, 0.1, 0.5, K.ironD, 0, 0, 0.25, { rx: PI / 2 }));
        sub.add(C(0.145, 0.145, 0.025, K.iron, 0, 0, 0.49, { rx: PI / 2 }));
        g.add(C(0.1, 0.1, 0.004, 0x050505, 0, py, 0.584, { rx: PI / 2, ink: false }));
        g.add(C(0.09, 0.09, 1.0, K.pineD, 0, 2.3, 0.42, { rz: PI / 2, seg: 10 }));
        [-0.07, 0.07].forEach((x) => g.add(tube([[x, py - 0.0, 0.48], [x * 1.2, 2.0, 0.46], [x, 2.24, 0.43]], 0.003, 0x9a9a96, { ink: false })));
      } else {
        g.add(C(0.1, 0.1, 0.56, K.ironD, 0, py, 0.3, { rx: PI / 2 }));
        g.add(C(0.145, 0.145, 0.025, K.iron, 0, py, 0.573, { rx: PI / 2 }));
      }
      g.add(B(0.44, 0.13, 0.015, K.cedarD, 0.88, 2.04, bd + 0.008));
      g.add(S(0.42, 0.11, signTex('kiriha7', '7번 막장', { fs: 46, w: 248, h: 88, bg: '#4a3826' }), 0.88, 2.04, bd + 0.017));
      return g;
    },
  });

  R('fire-door-panban', {
    name: '편반 입구 큰 방화문(쌍여닫이)', room: '6 봉쇄된 편반 / 8 편반 입구 덤프장', kind: 'wall', size: [3.6, 2.7, 0.8],
    desc: '수평갱에서 좌편반으로 들어가는 입구의 ‘큰 방화문’(4절). 콘크리트 방화벽(3.6×2.7×0.45m)에 입구 2.4×2.3m, 철판 문짝 두 짝이 좌우로 열리고(5절 ‘무거운 철문이 좌우로 끌려 열린다’) 바깥(수평갱 쪽)에서 굵은 빗장을 네 개의 걸쇠에 가로질러 건다. 문 위에 흰 칠로 ‘좌편반’(전쟁 전 관행대로 오른쪽부터 가로쓰기라 왼쪽부터 읽으면 ‘반편좌’). ' +
      '상태: o.open 이면 두 짝을 바깥으로 연 상태(빗장은 바닥에 내려놓음). o.inside 이면 편반 안쪽에서 본 면(빗장·글씨 없음, 문짝 뒤 보강재만 보인다).',
    build: (o = {}) => {
      const g = grp(), bw = 3.6, bh = 2.7, bd = 0.45, ow = 2.4, oh = 2.3, cm = concMat('conc-door');
      [-1, 1].forEach((s) => g.add(B((bw - ow) / 2, bh, bd, 0xffffff, s * (ow / 2 + (bw - ow) / 4), bh / 2, bd / 2, { mat: cm })));
      g.add(B(ow, bh - oh, bd, 0xffffff, 0, oh + (bh - oh) / 2, bd / 2, { mat: cm }));
      g.add(B(ow, oh, 0.02, o.inside && o.open ? 0x3a3630 : 0x07070a, 0, oh / 2, 0.012, { ink: false }));
      [-0.27, 0.27].forEach((x) => { g.add(B(0.032, 0.02, 0.8, K.railTop, x, 0.146, 0.4, { t: 0.003 })); g.add(B(0.064, 0.05, 0.8, K.rail, x, 0.111, 0.4, { t: 0.003 })); });
      const showLeaves = !(o.inside && o.open);
      if (showLeaves) [-1, 1].forEach((s) => {
        const leaf = new THREE.Group(); leaf.position.set(s * 1.24, 0, bd + 0.004); g.add(leaf);
        const cx = -s * 0.62;
        leaf.add(B(1.24, 2.25, 0.014, K.iron, cx, 1.155, 0.007));
        leaf.add(B(1.24, 0.06, 0.04, K.iron, cx, 0.06, 0.03)); leaf.add(B(1.24, 0.06, 0.04, K.iron, cx, 2.25, 0.03));
        leaf.add(B(0.06, 2.13, 0.04, K.iron, -s * 0.03, 1.155, 0.03)); leaf.add(B(0.06, 2.13, 0.04, K.iron, -s * 1.21, 1.155, 0.03));
        [0.65, 1.6].forEach((y) => leaf.add(B(1.14, 0.07, 0.035, K.iron, cx, y, 0.028)));
        if (o.inside) leaf.add(B(0.07, 1.25, 0.035, K.iron, cx, 1.12, 0.028, { rz: s * 0.95 }));
        const rv = []; for (let i = 0; i < 6; i++) { rv.push([cx - 0.5 + i * 0.2, 0.06]); rv.push([cx - 0.5 + i * 0.2, 2.25]); }
        rivetRow(leaf, rv, 0.055);
        [0.35, 1.15, 1.95].forEach((y) => { leaf.add(B(0.45, 0.06, 0.014, K.ironD, -s * 0.24, y, 0.056)); leaf.add(C(0.026, 0.026, 0.14, K.ironD, s * 0.02, y, 0.03, { seg: 10 })); });
        if (!o.inside) leaf.add(B(0.1, 0.16, 0.1, K.ironD, -s * 0.42, 1.15, 0.075));   // 빗장 걸쇠(문짝)
        if (o.open) leaf.rotation.y = s * 1.6;
      });
      if (!o.inside) {
        [-1, 1].forEach((s) => g.add(B(0.1, 0.16, 0.1, K.ironD, s * 1.42, 1.15, bd + 0.06)));
        if (!o.open) g.add(B(2.96, 0.09, 0.06, 0x4a3a2a, 0, 1.15, bd + 0.075));
        else g.add(B(2.96, 0.06, 0.09, 0x4a3a2a, 0, 0.03, bd + 0.35));
        g.add(S(0.95, 0.3, signTex('panban-left', '반편좌', { fs: 70, bg: '#6b6861', fg: '#e8e4d8', border: false }), 0, 2.5, bd + 0.003));
      }
      return g;
    },
  });

  R('vent-main', {
    name: '편반 통풍 철관 2m', room: '2 좌편반 / 3 방화문 앞 / 6 봉쇄된 편반', kind: 'wall', size: [2.02, 0.41, 0.69],
    desc: '편반을 따라 지나가는 ‘한층 굵은 철관’(1절) 2m 토막. 지름 30cm 강관, 양 끝 플랜지, 벽에 박은 L자 쇠 받침과 반원 띠쇠로 높이 1.85m에 걸친다(고증 추정). 채탄갱마다 들어간 가는 관이 여기에 합류한다.',
    build: () => {
      const g = grp(), y = 1.85, z = 0.5, L = 2.0, r = 0.15;
      g.add(C(r, r, L, K.ironD, 0, y, z, { rz: PI / 2, seg: 20 }));
      [-L / 2 + 0.015, L / 2 - 0.015].forEach((x) => {
        g.add(C(r + 0.04, r + 0.04, 0.03, K.iron, x, y, z, { rz: PI / 2, seg: 20 }));
        for (let k = 0; k < 6; k++) { const a = k * PI / 3; g.add(C(0.01, 0.01, 0.05, K.ironL, x, y + Math.cos(a) * (r + 0.022), z + Math.sin(a) * (r + 0.022), { rz: PI / 2, ink: false, seg: 6 })); }
      });
      [-0.55, 0.55].forEach((x) => {
        g.add(B(0.05, 0.36, 0.012, K.ironD, x, y + 0.04, 0.006));
        g.add(B(0.05, 0.035, z, K.ironD, x, y + r + 0.03, z / 2));
        g.add(torus(r + 0.012, 0.008, K.ironD, x, y, z, { ry: PI / 2, arc: PI }));
      });
      g.add(B(0.3, 0.14, 0.004, K.rust, 0.2, y - 0.02, z + r - 0.002, { ink: false, rx: -0.3 }));
      return g;
    },
  });

  R('wire-lamp', {
    name: '그물 씌운 갱도 전등', room: '2·3·6 편반 / 5 물 마시는 곳 입구', kind: 'wall', size: [0.23, 0.32, 0.4],
    desc: '편반에 군데군데 달린 ‘그물을 씌운 어둑한 전등’(3절), ‘탄진투성이의 어두운 전등’. 벽에 박은 나무 받침, 쇠 팔, 사기 소켓, 녹색 법랑 갓, 전구를 감싼 철사 보호망. 높이 약 1.95m. 탄진에 덮여 누런 빛(25W 상당). 상태: o.off 이면 꺼짐.',
    build: (o = {}) => {
      const g = grp(), y0 = 1.95, z0 = 0.28;
      g.add(B(0.1, 0.18, 0.04, K.cedarD, 0, y0 + 0.05, 0.02));
      g.add(C(0.01, 0.01, 0.26, K.ironD, 0, y0 + 0.11, 0.16, { rx: PI / 2, seg: 8 }));
      g.add(C(0.012, 0.012, 0.05, K.ironD, 0, y0 + 0.085, z0, { seg: 8 }));
      g.add(C(0.024, 0.024, 0.045, 0xe8e2d0, 0, y0 + 0.045, z0, { seg: 12 }));
      g.add(M(new THREE.CylinderGeometry(0.035, 0.115, 0.07, 20, 1, true), 0, 0, y0 + 0.02, z0, { mat: T.mat(K.enamelG, { side: THREE.FrontSide }), t: 0.004 }));
      g.add(M(new THREE.CylinderGeometry(0.034, 0.113, 0.068, 20, 1, true), 0, 0, y0 + 0.02, z0, { mat: bmat(0xd8d2bf), ink: false }));
      g.add(glowBall(0.03, o.off ? 0x6e6a62 : 0xd9b46c, 0, y0 - 0.025, z0));
      g.add(torus(0.07, 0.003, K.ironD, 0, y0 - 0.075, z0, { rx: PI / 2 }));
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4, c = Math.cos(a), s = Math.sin(a); g.add(tube([[c * 0.108, y0 - 0.012, z0 + s * 0.108], [c * 0.075, y0 - 0.07, z0 + s * 0.075], [0, y0 - 0.105, z0]], 0.003, K.ironD, { ink: false })); }
      g.add(tube([[0.03, y0 + 0.13, 0.03], [0.07, y0 + 0.2, 0.025], [0.11, y0 + 0.21, 0.02]], 0.007, 0x1e1e20, { ink: false }));
      return g;
    },
  });

  R('bracket-lamp', {
    name: '법랑 갓 브래킷 전등', room: '1 권양장 / 4 사무소 앞 / 9 광장 펌프장', kind: 'wall', size: [0.36, 0.34, 0.78],
    desc: '벽돌 아치 광장을 밝히는 굽은 쇠파이프 팔 전등. 녹색 법랑 갓(지름 36cm), 60W 백열전구. 원작 1절 광장은 ‘밝다’. 높이 3m 벽에 단다(고증 추정). 상태: o.off.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.06, 0.06, 0.02, K.ironD, 0, 3.0, 0.01, { rx: PI / 2 }));
      g.add(tube([[0, 3.0, 0.02], [0, 3.12, 0.15], [0, 3.18, 0.35], [0, 3.14, 0.52], [0, 3.06, 0.6]], 0.016, K.ironD));
      g.add(C(0.025, 0.025, 0.05, 0xe8e2d0, 0, 3.02, 0.6, { seg: 12 }));
      g.add(M(new THREE.CylinderGeometry(0.04, 0.18, 0.12, 24, 1, true), 0, 0, 2.95, 0.6, { mat: T.mat(K.enamelG, { side: THREE.FrontSide }), t: 0.005 }));
      g.add(M(new THREE.CylinderGeometry(0.039, 0.178, 0.118, 24, 1, true), 0, 0, 2.95, 0.6, { mat: bmat(0xeeeadc), ink: false }));
      g.add(glowBall(0.042, o.off ? 0x6e6a62 : 0xffe0a6, 0, 2.9, 0.6));
      return g;
    },
  });

  R('roof-crack', {
    name: '천반 균열과 소금물(악어 같은 균열)', room: '7 발화갱 내부(채탄장 종점)', kind: 'floor', size: [2.4, 2.12, 2],
    desc: '발화갱 안쪽 천반의 ‘악어 같은 검고 큰 균열이… 두 개, 세 개’(4절). 높이 1.9m의 천반 판에 갈라진 틈 세 줄, 틈 안쪽까지 타서 그을려 있다 — ‘갈라진 뒤에 탔다’(6절)의 증거. 틈에서 물방울이 똑똑 떨어지고 바닥에 작은 물웅덩이. 계장이 손바닥에 받아 맛본 소금물. 천장에 붙이는 판이지만 바닥 소품으로 등록(바닥 웅덩이 포함). 상태: o.dry 이면 물방울 없음.',
    build: (o = {}) => {
      const g = grp(), y0 = 1.9;
      const cm = tmat('roof-crack', 512, 512, (x, w, h) => {
        const r = rng(77);
        x.fillStyle = '#2d2a28'; x.fillRect(0, 0, w, h);
        speck(x, w, h, 220, '#6a655e', 10, 6, 0.06, 0.2);
        [[60, 120, 470, 200], [90, 330, 430, 280], [200, 40, 300, 470]].forEach(([x0, y0c, x1, y1]) => {
          const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([x0 + (x1 - x0) * t + (r() - 0.5) * 30, y0c + (y1 - y0c) * t + (r() - 0.5) * 30]); }
          x.strokeStyle = 'rgba(70,40,20,.6)'; x.lineWidth = 26; x.lineJoin = 'round';   // 그을린 테두리
          x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
          x.strokeStyle = '#020202'; x.lineWidth = 11; x.stroke();
          x.strokeStyle = 'rgba(150,170,175,.35)'; x.lineWidth = 2; x.stroke();       // 젖은 번들거림
          x.strokeStyle = '#050505'; x.lineWidth = 3;
          for (let k = 2; k < 13; k += 3) { const [a, b] = pts[k]; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (r() - 0.5) * 60, b + (r() - 0.5) * 60); x.stroke(); }
        });
      });
      g.add(B(2.4, 0.22, 2.0, 0xffffff, 0, y0 + 0.11, 0, { mat: cm }));
      const r = rng(31);
      [[-0.6, -0.5], [0.3, 0.1], [0.1, 0.7], [-0.2, -0.1]].forEach(([x, z], i) => g.add(lump(0.25 + r() * 0.15, 0.06, 0.15, i % 2 ? 0x1b1918 : 0x2a2522, x, y0 - 0.02, z, 600 + i)));
      g.add(C(0.06, 0.05, 1.1, 0x1d1712, -0.4, y0 - 0.06, 0.4, { rz: PI / 2 - 0.08, ry: 0.4, seg: 8 }));
      if (!o.dry) {
        [[0.12, 0.08], [-0.35, -0.42], [0.22, 0.62]].forEach(([x, z], i) => {
          g.add(M(new THREE.SphereGeometry(0.009, 10, 8).scale(1, 1.6, 1), 0, x, y0 - 0.03, z, { mat: gmat(0xbfd3d6, 0.85), ink: false }));
          g.add(glowBall(0.005, 0xcfe0e2, x, y0 - 0.35 - i * 0.4, z));
        });
        g.add(C(0.24, 0.24, 0.004, 0x2b3436, 0.12, 0.002, 0.08, { ink: false, seg: 24 }));
        g.add(torus(0.08, 0.002, 0x8fa5a8, 0.12, 0.006, 0.08, { rx: PI / 2, ink: false }));
      }
      return g;
    },
  });

  R('drain-ditch', {
    name: '배수로 2m', room: '9 광장 펌프장', kind: 'floor', size: [0.75, 0.14, 2],
    desc: '갱도 옆을 따라 흐르는 콘크리트 배수로. 6절 ‘갱 옆의 배수로에는… 엄청난 흙탕물이… 넘쳐 올라’. 안폭 0.5m, 턱 높이 0.1m, 건너다니는 널판. 상태: o.flood 이면 흙탕물이 턱을 넘어 바닥으로 번진다(결말).',
    build: (o = {}) => {
      const g = grp(), L = 2.0, wIn = 0.5;
      [-1, 1].forEach((s) => g.add(B(0.1, 0.1, L, 0xffffff, s * (wIn / 2 + 0.05), 0.05, 0, { mat: concMat('conc-ditch', '#5d5a54') })));
      g.add(B(wIn, 0.01, L, 0x1a1816, 0, 0.005, 0, { ink: false }));
      g.add(B(wIn, 0.01, L, 0, 0, o.flood ? 0.112 : 0.055, 0, { mat: gmat(0x5a4a36, 0.88), ink: false }));
      if (o.flood) [-1, 1].forEach((s) => g.add(B(0.5, 0.004, L, 0, s * 0.55, 0.003, 0, { mat: gmat(0x5f4e38, 0.8), ink: false })));
      g.add(B(0.75, 0.04, 0.25, K.pineD, 0, 0.12, 0.7));
      return g;
    },
  });

  // ======================================================================
  // 안전등(울프 안전등)과 탄차 — 여러 방에서 같이 쓰는 부품
  // ======================================================================
  const plateTex = (num, dirty) => tex('plate-' + num + (dirty ? '-d' : ''), 320, 104, (x, w, h) => {
    x.fillStyle = dirty ? '#c69953' : '#b8954e'; x.fillRect(0, 0, w, h);
    speck(x, w, h, dirty ? 140 : 50, dirty ? '#241c12' : '#5a4524', dirty ? 4 : 2, num.length, 0.1, 0.4);
    x.strokeStyle = '#6a5228'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6);
    x.textAlign='center';x.textBaseline='middle';
    x.fillStyle='#f7da90';x.font=`bold 58px ${FM}`;
    x.fillText(num,w/2,h/2+3); x.fillStyle='#1d140c'; x.fillText(num,w/2,h/2);
    if (dirty) {
      x.strokeStyle='#f5dda8'; x.lineWidth=2;
      x.beginPath(); x.moveTo(16,76); x.lineTo(136,65); x.lineTo(158,62);
      x.moveTo(259,8); x.lineTo(303,30); x.stroke();
    }
  });
  // 높이 0.289m, 지름 8.8cm. 맨 위 고리 중심이 y=0.27.
  function wolfLamp(o = {}) {
    const g = grp(), dirty = !!o.dirty;
    const br = dirty ? 0x8c6f3e : K.brass, st = dirty ? 0x6a6c6f : K.steel;
    g.add(lathe([[0, 0], [0.041, 0], [0.044, 0.006], [0.044, 0.05], [0.04, 0.058], [0.036, 0.062], [0, 0.062]], br, 0, 0, 0, { t: 0.003, seg: 28 }));
    g.add(B(0.014, 0.024, 0.016, br, 0.046, 0.03, 0, { t: 0.002 }));
    g.add(C(.006,.006,.012,st,0,dirty ? .051 : .03,.05,{rx:PI/2,t:.0015,seg:10}));
    g.add(C(0.04, 0.04, 0.012, br, 0, 0.068, 0, { t: 0.002, seg: 28 }));
    g.add(C(0.029, 0.029, 0.058, K.glass, 0, 0.103, 0, { mat: gmat(dirty ? 0x9aa29e : K.glass, o.broken ? 0.6 : 0.4), ink: false, seg: 20 }));
    g.add(C(0.005, 0.005, 0.02, st, 0, 0.084, 0, { ink: false, seg: 8 }));
    if (o.lit) { g.add(glowBall(0.008, 0xffd27a, 0, 0.1, 0)); g.add(T.glow(0xffb340, 0.006, 0.016, 0.006, 0, 0.112, 0)); }
    if (o.broken) [[0.2, 0.09], [-0.7, 0.11], [1.6, 0.1]].forEach(([a, y]) => g.add(B(0.002, 0.04, 0.002, 0x2a2a2a, Math.cos(a) * 0.03, y, Math.sin(a) * 0.03, { ink: false, rz: 0.4 })));
    g.add(C(0.036, 0.036, 0.01, br, 0, 0.137, 0, { t: 0.002, seg: 28 }));
    for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; g.add(C(0.0035, 0.0035, 0.07, st, Math.cos(a) * 0.037, 0.103, Math.sin(a) * 0.037, { t: 0.001, seg: 6 })); }
    g.add(C(0.031, 0.033, 0.09, st, 0, 0.187, 0, { t: 0.002, seg: 20 }));
    for (let k = 0; k < 10; k++) { const a = k * PI / 5; g.add(B(0.006, 0.01, 0.002, 0x222222, Math.cos(a) * 0.0318, 0.222, Math.sin(a) * 0.0318, { ry: -(PI / 2 + a), ink: false })); }
    g.add(lathe([[0.031, 0], [0.026, 0.012], [0.012, 0.02], [0, 0.022]], st, 0, 0.232, 0, { t: 0.002 }));
    g.add(C(0.003, 0.003, 0.016, st, 0, 0.258, 0, { ink: false, seg: 6 }));
    g.add(torus(0.016, 0.0025, st, 0, 0.27, 0, { t: 0.0015 }));
    const width=dirty ? .062:.036, height=dirty ? .023:.013;
    g.add(B(width,height,.002,K.brassD,0,.032,.0445,{t:.001}));
    g.add(S(width-.002,height-.002,plateTex(o.num || '하-122',dirty),0,.032,.0458));
    if(dirty){
      // Carbon collected on just one side of the glass, below the upper ring.
      const soot=tex('lamp-carbon',144,108,(c,w,h)=>{
        const grad=c.createRadialGradient(48,14,3,48,14,83);
        grad.addColorStop(0,'rgba(28,19,16,.96)');
        grad.addColorStop(.58,'rgba(38,31,27,.68)');
        grad.addColorStop(1,'rgba(47,39,34,0)');
        c.fillStyle=grad;c.fillRect(0,0,w,h);
        speck(c,w,h,330,'#30271e',2,47,.15,.58);
      });
      const mat=T.mat(0xffffff,{map:soot,transparent:true,depthWrite:false});
      const stain=M(new THREE.CylinderGeometry(.02935,.02935,.055,18,1,true,-1.16,1.55),0,0,.103,0,{mat,ink:false,shadow:false});
      stain.renderOrder=2; g.add(stain);
      g.add(C(.0036,.0036,.013,0x271e19,0,.098,0,{ink:false,seg:8}));
    }
    return g;
  }
  function miniLamp(c = K.brass) {   // 걸이대용 간략형(같은 크기)
    const g = grp();
    g.add(C(0.042, 0.044, 0.062, c, 0, 0.031, 0, { seg: 14, t: 0.003 }));
    g.add(C(0.029, 0.029, 0.07, K.glass, 0, 0.097, 0, { mat: gmat(K.glass, 0.45), ink: false, seg: 12 }));
    g.add(C(0.031, 0.033, 0.1, K.steel, 0, 0.182, 0, { seg: 14, t: 0.003 }));
    g.add(C(0.012, 0.031, 0.022, K.steel, 0, 0.243, 0, { seg: 14, t: 0.002 }));
    g.add(torus(0.016, 0.0025, K.steel, 0, 0.27, 0, { t: 0.0015 }));
    return g;
  }
  const tubNoTex = (no) => tex('tubno-' + no, 96, 64, (x, w, h) => {
    x.fillStyle = '#2c2a27'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#d9d4c4'; x.font = `bold 44px ${FG}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(no, w / 2, h / 2 + 2);
    speck(x, w, h, 40, '#111', 3, no.length);
  });
  // 1톤 덤프식 탄차: 길이 방향 = z(앞 +z). 바퀴 밑이 y=0. 레일 위에 놓을 때는 y를 0.156 올린다.
  function buildTub(o = {}) {
    const g = grp(), gauge = 0.27, wy = 0.165;
    [-0.275, 0.275].forEach((z) => {
      g.add(C(0.025, 0.025, 0.66, K.steelD, 0, wy, z, { rz: PI / 2, seg: 10 }));
      [-1, 1].forEach((s) => {
        g.add(C(0.15, 0.15, 0.06, K.ironD, s * gauge, wy, z, { rz: PI / 2, seg: 20 }));
        g.add(C(0.165, 0.165, 0.012, K.ironD, s * (gauge - 0.036), wy, z, { rz: PI / 2, seg: 20 }));
        g.add(C(0.05, 0.05, 0.08, K.iron, s * gauge, wy, z, { rz: PI / 2, seg: 12 }));
        g.add(B(0.07, 0.1, 0.11, K.iron, s * 0.345, wy + 0.02, z));
      });
    });
    const fy = 0.36;
    [-1, 1].forEach((s) => g.add(B(0.07, 0.1, 1.5, K.iron, s * 0.36, fy, 0)));
    [-1, 1].forEach((sz) => g.add(B(0.88, 0.14, 0.1, 0x3d2f22, 0, fy, sz * 0.74)));
    [-1, 1].forEach((sz) => { g.add(B(0.05, 0.04, 0.1, K.ironD, 0, fy, sz * 0.83)); g.add(torus(0.025, 0.007, K.ironD, 0, fy - 0.01, sz * 0.88, { ry: PI / 2 })); });
    // 상자(트러니언 축으로 옆으로 뒤집힌다)
    const bx = new THREE.Group(); bx.position.set(0, 0.6, 0); g.add(bx);
    const bw = 0.84, bh = 0.6, bl = 1.4, by0 = 0.43 - 0.6, sc = 0x403d39;
    bx.add(B(bw, 0.008, bl, sc, 0, by0 + 0.004, 0));
    [-1, 1].forEach((s) => bx.add(B(0.008, bh, bl, sc, s * (bw / 2 - 0.004), by0 + bh / 2, 0)));
    [-1, 1].forEach((sz) => bx.add(B(bw, bh, 0.008, sc, 0, by0 + bh / 2, sz * (bl / 2 - 0.004))));
    [-1, 1].forEach((s) => bx.add(B(0.035, 0.035, bl + 0.02, K.ironD, s * bw / 2, by0 + bh, 0)));
    [-1, 1].forEach((sz) => bx.add(B(bw + 0.02, 0.035, 0.035, K.ironD, 0, by0 + bh, sz * bl / 2)));
    [-1, 1].forEach((s) => [-0.45, 0, 0.45].forEach((z) => bx.add(B(0.01, bh - 0.04, 0.04, K.ironD, s * (bw / 2 + 0.004), by0 + bh / 2, z))));
    [-1, 1].forEach((sz) => [-0.25, 0.25].forEach((x) => bx.add(B(0.04, bh - 0.04, 0.01, K.ironD, x, by0 + bh / 2, sz * (bl / 2 + 0.004)))));
    [-1, 1].forEach((sz) => { bx.add(C(0.032, 0.032, 0.08, K.ironD, 0, 0, sz * (bl / 2 + 0.04), { rx: PI / 2, seg: 12 })); g.add(B(0.1, 0.17, 0.06, K.ironD, 0, 0.5, sz * (bl / 2 + 0.04))); });
    bx.add(S(0.15, 0.1, tubNoTex(o.no || '34'), bw / 2 + 0.011, by0 + bh * 0.62, -0.22, { ry: PI / 2 }));
    // 장부(ホゾ): 상자 옆 귀와 틀을 꿰는 쐐기못
    bx.add(B(0.04, 0.06, 0.06, K.ironD, bw / 2 + 0.02, by0 + 0.03, 0.5));
    if (!o.tipped) g.add(C(0.012, 0.009, 0.16, K.steel, 0.44, 0.43, 0.5, { seg: 8 }));
    g.add(tube([[0.44, 0.5, 0.52], [0.43, 0.38, 0.6], [0.4, 0.4, 0.68]], 0.004, K.ironD, { ink: false }));
    if (o.load) {
      bx.add(lump(0.8, 0.34, 1.32, K.coal, 0, by0 + bh - 0.06, 0, 9, { detail: 1, amp: 0.2 }));
      const r = rng(4);
      for (let i = 0; i < 7; i++) { const s = 0.07 + r() * 0.08; bx.add(lump(s * 1.3, s, s * 1.2, i % 2 ? K.coal2 : K.coal, (r() - 0.5) * 0.6, by0 + bh + 0.08, (r() - 0.5) * 1.1, 950 + i)); }
    }
    if (o.tipped) bx.rotation.z = 2.0;
    // 꽁무니(−z) 끝보의 못. 원작 1절 「枠の尻にブラ下げた」 안전등을 거는 곳
    const nails = o.lamp === 'front' ? [1] : [-1];
    nails.forEach((sz) => { g.add(C(0.006, 0.004, 0.07, K.ironD, 0.26, 0.4, sz * 0.825, { rx: PI / 2, seg: 6 })); g.add(C(0.011, 0.011, 0.006, K.ironD, 0.26, 0.4, sz * 0.862, { rx: PI / 2, seg: 8 })); });
    if (o.lamp) { const l = wolfLamp({ lit: o.lit !== false, num: o.num }); l.position.set(0.26, 0.4 - 0.27, (o.lamp === 'front' ? 1 : -1) * 0.86); g.add(l); }
    return g;
  }

  // ======================================================================
  // 1 갱저 권양장·감시소
  // ======================================================================
  R('shaft-cage', {
    name: '제1수직갱 케이지와 승강구', room: '1 권양장 / 9 탈출', kind: 'wall', size: [3, 3.6, 1.96],
    desc: '지상과 지하 500자를 잇는 수직갱 바닥의 승강구. 원작 1절 ‘두 개의 수직갱’, 2절 ‘케이지로 갱 밖으로 나갔습니다’. 콘크리트로 둘러친 갱벽(젖어서 물줄기가 흐른다), H형강 기둥과 보, 나무 가이드 두 줄, 강철 케이지(바닥 1.56×1.6m, 탄차 1대가 들어가는 레일, 바 옆창, 지붕 덮개, 매달기 사슬과 와이어로프), 승강구 앞 흰 띠를 칠한 나무 차단봉(평형추 달림). 보에 ‘제1수직갱’(오른쪽부터 가로쓰기라 왼쪽부터 읽으면 ‘갱직수1제’). 상태: o.cage=false 이면 케이지가 올라가고 빈 갱(로프만). o.tub 이면 실린 탄차. o.gateOpen 이면 차단봉을 들어 올림.',
    build: (o = {}) => {
      const g = grp(), W = 3.0, H = 3.6, D = 1.95, cm = concMat('conc-shaft', '#5a5751');
      [-1, 1].forEach((s) => g.add(B(0.15, H, D, 0xffffff, s * (W / 2 - 0.075), H / 2, D / 2, { mat: cm })));
      g.add(B(W - 0.3, H, 0.03, 0xffffff, 0, H / 2, 0.015, { mat: tmat('shaft-wet', 256, 256, (x, w, h) => {
        x.fillStyle = '#1b1c1d'; x.fillRect(0, 0, w, h); const r = rng(8);
        x.strokeStyle = 'rgba(140,150,155,.25)';
        for (let i = 0; i < 40; i++) { const xx = r() * w; x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx + (r() - 0.5) * 6, h); x.stroke(); }
      }) }));
      g.add(B(W, 0.25, 0.18, K.ironD, 0, H - 0.125, D - 0.09));
      [-1, 1].forEach((s) => g.add(B(0.18, H - 0.25, 0.18, K.ironD, s * (W / 2 - 0.09), (H - 0.25) / 2, D - 0.09)));
      // 보를 감싼 철판에 오른쪽부터 쓴 역순 표기. 검은 외곽선과 겹치지 않게 앞면을 띄운다.
      const plate = S(1.56,0.37,signTex('shaft1','갱직수1제',{
        fs:126,w:740,h:176,bg:'#e2d9be',fg:'#1d1914',
        after(x,w,h){
          for(const a of [19,w-19])for(const b of [18,h-18]){
            x.fillStyle='#89492e';x.beginPath();x.arc(a,b,7,0,PI*2);x.fill();
            x.fillStyle='#39332a';x.beginPath();x.arc(a,b-1,5,0,PI*2);x.fill();
          }
        }
      }),0,H-.195,D+.020);
      plate.material.emissiveMap=plate.material.map;
      plate.material.emissive.setHex(0x403d37);
      g.add(plate);
      [-1, 1].forEach((s) => g.add(B(0.12, H, 0.16, K.pineD, s * 0.92, H / 2, 0.95)));
      if (o.cage !== false) {
        const c = new THREE.Group(); c.position.set(0, 0, 0.95); g.add(c);
        const cw = 1.56, cd = 1.6, ch = 2.3;
        c.add(B(cw, 0.06, cd, K.iron, 0, 0.03, 0));
        [-0.27, 0.27].forEach((x) => c.add(B(0.032, 0.03, cd - 0.1, K.railTop, x, 0.075, 0, { t: 0.003 })));
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => c.add(B(0.05, ch, 0.05, K.iron, sx * (cw / 2 - 0.025), ch / 2 + 0.03, sz * (cd / 2 - 0.025))));
        [-1, 1].forEach((sz) => c.add(B(cw, 0.06, 0.06, K.iron, 0, ch + 0.03, sz * (cd / 2 - 0.03))));
        [-1, 1].forEach((sx) => c.add(B(0.06, 0.06, cd, K.iron, sx * (cw / 2 - 0.03), ch + 0.03, 0)));
        [-1, 1].forEach((sz) => c.add(B(cw + 0.06, 0.012, cd / 2 + 0.06, K.ironD, 0, ch + 0.12, sz * cd / 4, { rx: sz * 0.22 })));
        [-1, 1].forEach((sx) => [0.55, 1.1, 1.65].forEach((y) => c.add(B(0.03, 0.03, cd - 0.05, K.ironL, sx * (cw / 2 - 0.025), y, 0))));
        [0.55, 1.1, 1.65].forEach((y) => c.add(B(cw - 0.05, 0.03, 0.03, K.ironL, 0, y, -(cd / 2 - 0.025))));
        c.add(B(cw - 0.1, 0.04, 0.03, 0x9a7a3a, 0, 1.0, cd / 2 - 0.025));
        [-1, 1].forEach((sx) => [0.35, 2.05].forEach((y) => c.add(B(0.08, 0.18, 0.2, K.ironD, sx * (cw / 2 + 0.06), y, 0))));
        c.add(B(0.08, 0.35, 0.08, K.ironD, 0, ch + 0.4, 0));
        c.add(C(0.03, 0.07, 0.25, K.ironD, 0, ch + 0.7, 0, { seg: 10 }));
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => c.add(tube([[sx * 0.7, ch + 0.06, sz * 0.7], [0, ch + 0.55, 0]], 0.01, K.steelD, { ink: false })));
        c.add(C(0.022, 0.022, H - (ch + 0.82), K.steelD, 0, (ch + 0.82 + H) / 2, 0, { seg: 10 }));
        if (o.tub) { const t = buildTub({ load: true }); t.scale.set(1, 1, 0.86); t.position.set(0, 0.06, 0); c.add(t); }
      } else g.add(C(0.022, 0.022, 1.2, K.steelD, 0, H - 0.6, 0.95, { seg: 10 }));
      [-1, 1].forEach((s) => g.add(B(0.09, 1.2, 0.09, K.pineD, s * 1.22, 0.6, 1.86)));
      const gate = new THREE.Group(); gate.position.set(-1.22, 1.05, 1.86); gate.rotation.z = o.gateOpen ? 1.3 : 0; g.add(gate);
      gate.add(B(2.4, 0.07, 0.05, 0x8a6a44, 1.22, 0, 0.05));
      [0.5, 1.2, 1.9].forEach((x) => gate.add(B(0.18, 0.074, 0.054, K.white, x, 0, 0.05, { ink: false })));
      gate.add(B(0.16, 0.14, 0.1, K.ironD, -0.12, 0, 0.05));
      return g;
    },
  });

  R('signal-board', {
    name: '권양 신호판과 신호종', room: '1 권양장 / 9 탈출', kind: 'wall', size: [0.54, 1.02, 0.21],
    desc: '케이지 옆 벽의 신호 장치(고증 추정: 원작은 ‘케이지’만 언급). 나무판에 놋쇠 징(지름 18cm)과 망치, 아래로 늘어진 짚 끈과 나무 손잡이, 전기 신호 누름단추, 법랑 신호표 ‘신호 1타 정지·2타 올림·3타 내림·4타 사람 탐·연타 위험’(세로쓰기). 6절 탈출 장면의 케이지 신호 퍼즐에 쓴다.',
    build: () => {
      const g = grp();
      g.add(B(0.5, 0.8, 0.03, K.cedarD, 0, 1.6, 0.015));
      g.add(B(0.54, 0.04, 0.05, K.varnish, 0, 2.02, 0.025));
      g.add(S(0.36, 0.42, tex('signal-code', 256, 300, (x, w, h) => {
        x.fillStyle = '#ece8dc'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#1f2f5a'; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12);
        x.fillStyle = '#1f2f5a'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.font = `bold 34px ${FM}`; vt(x, '신호', w - 36, 46, 34, 1.2);
        x.font = `26px ${FM}`;
        ['1타　정지', '2타　올림', '3타　내림', '4타　사람 탐', '연타　위험'].forEach((s, i) => vt(x, s, w - 80 - i * 38, 40, 26, 1.05));
        speck(x, w, h, 60, '#3a3020', 3, 2, 0.05, 0.2);
      }), 0, 1.45, 0.031));
      g.add(B(0.04, 0.03, 0.08, K.ironD, 0, 1.86, 0.07));
      g.add(lathe([[0.092, 0], [0.09, 0.012], [0.075, 0.035], [0.045, 0.05], [0, 0.055]], K.brass, 0, 1.86, 0.11, { rx: PI / 2, seg: 28, t: 0.004 }));
      g.add(C(0.012, 0.012, 0.02, K.brassD, 0, 1.86, 0.172, { rx: PI / 2 }));
      g.add(B(0.04, 0.05, 0.05, K.ironD, 0.15, 1.7, 0.055));
      g.add(B(0.018, 0.2, 0.014, K.ironD, 0.115, 1.79, 0.15, { rz: 0.45 }));
      g.add(T.ball(0.022, K.ironD, 0.07, 1.88, 0.19, { t: 0.004 }));
      g.add(tube([[0.15, 1.68, 0.06], [0.155, 1.4, 0.065], [0.15, 1.08, 0.07]], 0.006, K.straw, { ink: false }));
      g.add(C(0.016, 0.016, 0.1, K.pineD, 0.15, 1.04, 0.07, { rz: PI / 2 }));
      g.add(B(0.08, 0.1, 0.05, 0x1f1f1f, -0.17, 1.9, 0.055));
      g.add(C(0.014, 0.014, 0.015, 0xb8b0a0, -0.17, 1.9, 0.085, { rx: PI / 2 }));
      return g;
    },
  });

  R('lookout-booth', {
    name: '수직갱 입구 감시소', room: '1 권양장·감시소', kind: 'floor', size: [2.9, 2.49, 2.18],
    desc: '‘수직갱 입구의 감시소’(1절). 번인이 자석으로 안전등을 열고 닫고, 입갱 때마다 번호 붙은 안전등을 검사하고, 누가 몇 시에 케이지로 나갔는지 기억한다(2·3절). 원작은 생김새를 적지 않아 고증 추정: 탄진에 그은 삼나무 판자 오두막(2.6×1.8m, 높이 2.35m), 앞에 미닫이 유리창과 내밀창 선반(높이 1.02m), 오른쪽 옆문, 세로 간판 ‘감시소’, 안쪽 벽에 걸린 예비 안전등, 책상, 백열등. 창 선반에 자석 개폐기와 입갱부를 놓는다.',
    build: () => {
      const g = grp(), W = 2.6, D = 1.8, H = 2.35, bm = boardMat('boards-booth', '#6e5236', 8), fz = D / 2 - 0.02;
      g.add(B(W, 0.12, D, K.cedarD, 0, 0.06, 0));
      g.add(B(W, H, 0.04, 0xffffff, 0, H / 2, -fz, { mat: bm }));
      g.add(B(0.04, H, D, 0xffffff, -(W / 2 - 0.02), H / 2, 0, { mat: bm }));
      g.add(B(0.04, H, 0.45, 0xffffff, W / 2 - 0.02, H / 2, -0.675, { mat: bm }));
      g.add(B(0.04, H, 0.43, 0xffffff, W / 2 - 0.02, H / 2, 0.685, { mat: bm }));
      g.add(B(0.04, H - 1.92, 0.92, 0xffffff, W / 2 - 0.02, 1.92 + (H - 1.92) / 2, 0.01, { mat: bm }));
      g.add(B(0.035, 1.8, 0.9, K.cedar, W / 2, 1.02, 0.01));
      g.add(T.ball(0.025, K.brass, W / 2 + 0.035, 1.0, 0.36, { t: 0.004 }));
      g.add(B(W, 0.88, 0.04, 0xffffff, 0, 0.56, fz, { mat: bm }));
      g.add(B(W, H - 1.75, 0.04, 0xffffff, 0, 1.75 + (H - 1.75) / 2, fz, { mat: bm }));
      [-1, 1].forEach((s) => g.add(B(0.45, 0.75, 0.04, 0xffffff, s * (W / 2 - 0.225), 1.375, fz, { mat: bm })));
      g.add(B(1.9, 0.045, 0.4, K.cedar, 0, 1.02, fz + 0.1));
      [-0.7, 0.7].forEach((x) => g.add(B(0.04, 0.2, 0.25, K.cedarD, x, 0.9, fz + 0.14)));
      const sash = (x, z) => {
        [0.35, -0.35].forEach((dy) => g.add(B(0.88, 0.05, 0.03, K.cedarD, x, 1.375 + dy, z)));
        [-0.415, 0.415].forEach((dx) => g.add(B(0.05, 0.75, 0.03, K.cedarD, x + dx, 1.375, z)));
        g.add(B(0.02, 0.65, 0.025, K.cedarD, x, 1.375, z));
        g.add(B(0.78, 0.65, 0.004, 0, x, 1.375, z, { mat: gmat(0xbfcfcf, 0.3), ink: false }));
      };
      sash(-0.42, fz - 0.005); sash(-0.38, fz - 0.04);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.09, H, 0.09, K.cedarD, sx * (W / 2 - 0.02), H / 2, sz * fz)));
      g.add(B(W + 0.3, 0.05, D + 0.3, 0x2c2a27, 0, H + 0.05, 0.05, { rx: -0.06 }));
      g.add(B(0.2, 0.54, 0.02, K.cedarD, 0, 2.05, fz + 0.03));
      g.add(S(0.16, 0.5, signTex('mihari', '감시소', { vert: true, fs: 56, bg: '#e6dfcc', fg: '#1d1a16' }), 0, 2.05, fz + 0.041));
      for (let i = 0; i < 6; i++) {
        const l = miniLamp(); l.position.set(-0.9 + i * 0.22, 1.3, -fz + 0.08); g.add(l);
        g.add(C(0.005, 0.005, 0.05, K.ironD, -0.9 + i * 0.22, 1.585, -fz + 0.045, { rx: PI / 2, ink: false, seg: 6 }));
      }
      g.add(B(1.0, 0.04, 0.45, K.cedar, 0.55, 0.82, -0.5));
      g.add(B(1.0, 0.68, 0.45, K.cedarD, 0.55, 0.46, -0.5));
      g.add(glowBall(0.03, 0xffe0a6, 0, 2.2, 0));
      return centerXZ(at(g, 0.4, 1.06, fz + 0.12));
    },
  });

  const RACK = ['115', '116', '117', '118', '119', '120', '121', '122', '123', '124', '125', '126', '127', '128', '129', '130'];
  R('lamp-rack', {
    name: '안전등 걸이대(번호판)', room: '1 감시소', kind: 'wall', size: [1.86, 0.95, 0.12],
    desc: '감시소 벽의 안전등 걸이. 3절 ‘쓰는 사람의 번호를 붙여, 갱구 감시소에서 입갱 때마다 검사’. 놋쇠 번호판 16개 ‘하-115’~‘하-130’, 그 아래 갈고리. 입갱한 사람의 갈고리는 비어 있다 — ‘하-121’(미네키치) 자리는 비어 있고 퍼즐의 대조 단서가 된다(번호판 배열은 고증 추정). 상태: o.hung = 램프가 걸린 칸 번호 배열(0~15), 기본은 7개만 걸림.',
    build: (o = {}) => {
      const g = grp(), y0 = 1.6, bw = 1.8, bh = 0.9;
      g.add(B(bw, bh, 0.03, 0xffffff, 0, y0, 0.015, { mat: tmat('lamp-rack', 1024, 512, (x, w, h) => {
        x.fillStyle = '#4b3826'; x.fillRect(0, 0, w, h); speck(x, w, h, 200, '#1a120a', 3, 6, 0.1, 0.35);
        x.textAlign = 'center'; x.textBaseline = 'middle';
        RACK.forEach((n, i) => {
          const cx = w * (0.07 + (i % 8) * 0.122), cy = h * (i < 8 ? 0.08 : 0.5);
          x.fillStyle = '#b8954e'; x.fillRect(cx - 59, cy - 18, 118, 36);
          x.strokeStyle = '#5a4524'; x.lineWidth = 2; x.strokeRect(cx - 59, cy - 18, 118, 36);
          x.fillStyle = '#2a2015'; x.font = `bold 18px ${FM}`; x.fillText('하-' + n, cx, cy + 1);
        });
      }) }));
      g.add(B(1.86, 0.05, 0.06, K.varnish, 0, y0 + bh / 2 + 0.025, 0.03));
      const hung = o.hung || [0, 2, 3, 9, 11, 14, 15];
      RACK.forEach((n, i) => {
        const hx = -bw / 2 + bw * (0.07 + (i % 8) * 0.122), hy = y0 + bh / 2 - bh * (i < 8 ? 0.08 : 0.5) - 0.06;
        g.add(C(0.006, 0.006, 0.07, K.steel, hx, hy, 0.065, { rx: PI / 2, ink: false, seg: 6 }));
        g.add(B(0.01, 0.025, 0.01, K.steel, hx, hy + 0.01, 0.1, { ink: false }));
        if (hung.includes(i)) { const l = miniLamp(); l.position.set(hx, hy - 0.27, 0.08); g.add(l); }
      });
      return g;
    },
  });

  R('magnet-key', {
    name: '안전등 자석 개폐기', room: '1 감시소', kind: 'hand', size: [0.24, 0.18, 0.16],
    desc: '울프 안전등은 ‘감시소 번인이 가진 자석이 아니면 여닫을 수 없는 장치’(1절). 램프 기름통 속 자물쇠 빗장을 강한 자석으로 당겨야 열린다. 무쇠 받침(0.2×0.1×0.16m) 위에 램프를 앉히는 놋쇠 자리, 빨갛게 칠한 말굽자석, 놋쇠 명판 ‘자석’, 감시소 선반에 묶어 둔 쇠사슬(생김새는 고증 추정).',
    build: () => {
      const g = grp();
      g.add(B(0.2, 0.09, 0.16, 0x2d3330, 0, 0.045, 0));
      g.add(B(0.2, 0.012, 0.16, 0x3a403c, 0, 0.096, 0));
      g.add(C(0.05, 0.05, 0.02, K.brassD, -0.04, 0.112, 0, { seg: 24 }));
      g.add(torus(0.05, 0.006, K.brass, -0.04, 0.122, 0, { rx: PI / 2 }));
      g.add(torus(0.035, 0.012, 0xa33a2c, 0.055, 0.13, 0, { arc: PI }));
      [-1, 1].forEach((s) => g.add(B(0.024, 0.03, 0.024, K.steel, 0.055 + s * 0.035, 0.117, 0)));
      g.add(B(0.08, 0.026, 0.003, K.brass, 0, 0.05, 0.0815, { t: 0.001 }));
      g.add(S(0.074, 0.022, signTex('jishaku', '자석', { fs: 40, bg: '#b8954e', fg: '#2a2015', border: false }), 0, 0.05, 0.0835));
      g.add(tube([[-0.1, 0.03, -0.05], [-0.13, 0.01, -0.02], [-0.1, 0.004, 0.04]], 0.004, K.steelD, { ink: false }));
      return g;
    },
  });

  // 펼친 장부(세로쓰기 책: 오른쪽 면이 첫 쪽)
  function openBook(pw, pd, texR, texL, cover, o = {}) {
    const g = grp(), th = o.th || 0.012;
    [-1, 1].forEach((s) => {
      g.add(B(pw + 0.01, 0.004, pd + 0.01, cover, s * (pw / 2 + 0.003), 0.002, 0, { t: 0.0015 }));
      g.add(B(pw - 0.004, th, pd - 0.006, K.paper, s * (pw / 2 + 0.001), 0.004 + th / 2, 0, { t: 0.0015 }));
      g.add(S(pw - 0.008, pd - 0.01, s > 0 ? texR : texL, s * (pw / 2 + 0.001), 0.0045 + th, 0, { rx: -PI / 2 }));
    });
    g.add(C(0.004, 0.004, pd, 0x2a2420, 0, 0.004 + th, 0, { rx: PI / 2, ink: false }));
    if (o.pencil) g.add(C(0.004, 0.004, 0.16, 0x7a5a2a, pw * 0.6, 0.02, pd * 0.42, { rz: PI / 2, ry: 0.3, seg: 6 }));
    return g;
  }
  const H4 = (s, y, col, size) => [s, y, col, size];
  R('entry-log', {
    name: '입갱부', room: '1 감시소', kind: 'hand', size: [0.42, 0.02, 0.3],
    desc: '감시소 번인의 입출갱 기록부(게임 창작 장치: 원작에서 번인은 기억으로 증언한다). 남색 표지의 장부를 펼친 상태, 세로쓰기. ‘쇼와 12년 4월 일 1번 교대’, 번호·이름·입갱·출갱 칸. ‘하-121 미네키치 6시’ — 출갱 칸이 비어 있다. ‘하-97 이와타로’와 ‘하-122 오시나’는 ‘10시 20분 넘어’ 출갱(2절 증언과 일치), 오시나 칸에 ‘등 없음’(램프는 발화갱 안에서 잃었다). 연필이 끼워져 있다.',
    build: () => {
      const tR = tex('entry-log-R', 360, 480, (x, w, h) => ledger(x, w, h, [
        [H4('입갱부', 30, '#1d1a16', 30)],
        [H4('쇼와 12년 4월　일', 30, '#2a2520', 17), H4('1번 교대', 360, '#2a2520', 17)],
        [H4('번호', 26, '#7a2a20', 16), H4('이름', 152, '#7a2a20', 16), H4('입갱', 272, '#7a2a20', 16), H4('출갱', 372, '#7a2a20', 16)],
        [H4('하-95', 24), H4('도메키치', 152), H4('6시', 272)],
        [H4('하-96', 24), H4('겐지', 152), H4('6시', 272)],
        [H4('하-97', 24), H4('이와타로', 152), H4('6시', 272), H4('10시20분넘어', 372, '#2a2520', 15)],
        [H4('하-118', 24, '#2a2520', 16), H4('도메', 152), H4('6시', 272)],
        [H4('하-119', 24, '#2a2520', 16), H4('다쓰고로', 152), H4('6시', 272)],
        [H4('하-120', 24, '#2a2520', 16), H4('쓰네키치', 152), H4('6시', 272)],
      ], { grid: true, rows: [142, 262, 362], cw: 36, fs: 18, seed: 31 }));
      const tL = tex('entry-log-L', 360, 480, (x, w, h) => ledger(x, w, h, [
        [H4('하-121', 22, '#2a2520', 16), H4('미네키치', 152), H4('6시', 272)],
        [H4('하-122', 22, '#2a2520', 16), H4('오시나', 152), H4('6시', 272), H4('10시20분넘어', 372, '#2a2520', 15)],
        [H4('', 0), H4('', 0), H4('', 0), H4('등 없음', 372, '#9a2a1e', 15)],
        [H4('하-123', 22, '#2a2520', 16), H4('요시', 152), H4('6시', 272)],
        [H4('하-124', 22, '#2a2520', 16), H4('간타', 152), H4('6시', 272)],
      ], { grid: true, rows: [142, 262, 362], cw: 36, fs: 18, seed: 32, after: (x) => { x.strokeStyle = 'rgba(30,25,20,.35)'; x.lineWidth = 6; x.beginPath(); x.arc(120, 300, 22, 0, 7); x.stroke(); } }));
      return openBook(0.2, 0.29, tR, tL, 0x26304a, { pencil: true });
    },
  });

  R('tally-desk', {
    name: '권양장 전표 창구(입식 책상)', room: '1 권양장', kind: 'floor', size: [0.95, 1.39, 0.64],
    desc: '운반부가 실은 탄차를 케이지에 넘기고 전표를 받는 곳(1절 ‘두 번째 전표를 받은’). 서서 쓰는 비탈진 책상(높이 1.05m), 뒤쪽 칸막이 전표함, 전표 묶음, 다섯알 주판(쇼와 초기 사무용), 잉크병과 도장(생김새는 고증 추정). 탄차 수 계산(1절 계장의 손실 계산)과 이어진다.',
    build: () => {
      const g = grp(), v = 0x5e3d24;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, 1.0, 0.05, v, sx * 0.42, 0.5, sz * 0.26)));
      [-1, 1].forEach((sz) => g.add(B(0.84, 0.04, 0.03, v, 0, 0.2, sz * 0.26)));
      [-1, 1].forEach((sx) => g.add(B(0.03, 0.04, 0.5, v, sx * 0.42, 0.2, 0)));
      g.add(B(0.84, 0.25, 0.015, v, 0, 0.85, -0.27));
      const top = new THREE.Group(); top.position.set(0, 1.05, 0.02); top.rotation.x = 0.18; g.add(top);
      top.add(B(0.95, 0.03, 0.55, v, 0, 0, 0));
      top.add(B(0.95, 0.03, 0.025, v, 0, 0.025, 0.27));
      top.add(S(0.12, 0.2, tex('denpyo-pad', 180, 320, (x, w, h) => drawDenpyo(x, w, h, false)), -0.18, 0.017, 0.05, { rx: -PI / 2, rz: 0.08 }));
      top.add(B(0.125, 0.012, 0.205, K.paper, -0.18, 0.01, 0.05, { t: 0.002, ry: -0.08 }));
      top.add(abacus(0.18, 0.016, 0.05));
      g.add(B(0.95, 0.02, 0.2, v, 0, 1.12, -0.23));
      g.add(B(0.95, 0.28, 0.02, v, 0, 1.25, -0.32));
      g.add(B(0.95, 0.02, 0.2, v, 0, 1.38, -0.23));
      for (let i = 0; i <= 5; i++) g.add(B(0.015, 0.26, 0.2, v, -0.465 + i * 0.186, 1.25, -0.23));
      [[-0.37, 0.07], [-0.19, 0.05], [0.18, 0.09]].forEach(([x, hh]) => g.add(B(0.12, hh, 0.012, K.paperY, x, 1.13 + hh / 2, -0.2, { t: 0.002 })));
      g.add(C(0.025, 0.03, 0.045, 0x1e2a3a, 0.36, 1.155, -0.2, { seg: 12 }));
      g.add(C(0.014, 0.014, 0.05, 0x7a5a2a, 0.28, 1.155, -0.2, { seg: 10 }));
      return at(g, -0.18, 1.08, 0.08);
    },
  });
  function abacus(x0, y0, z0) {
    const g = grp(); g.position.set(x0, y0, z0);
    g.add(B(0.3, 0.02, 0.1, 0x3a2414, 0, 0.01, 0, { t: 0.003 }));
    g.add(S(0.28, 0.085, tex('abacus', 256, 80, (x, w, h) => {
      x.fillStyle = '#5a3a20'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#2a1a0e'; x.fillRect(0, 20, w, 5);
      for (let i = 0; i < 13; i++) {
        const cx = 12 + i * 19; x.fillStyle = '#c9b48a'; x.fillRect(cx - 1, 0, 2, h);
        x.fillStyle = '#1e140c';
        const dia = (y) => { x.beginPath(); x.moveTo(cx - 8, y); x.lineTo(cx, y - 4); x.lineTo(cx + 8, y); x.lineTo(cx, y + 4); x.closePath(); x.fill(); };
        dia(8); for (let k = 0; k < 5; k++) dia(36 + k * 9 + ((i * 7) % 3 === 0 && k === 0 ? -4 : 0));
      }
    }), 0, 0.021, 0, { rx: -PI / 2 }));
    return g;
  }
  function drawDenpyo(x, w, h, used) {
    x.fillStyle = used ? '#e6dcc2' : '#efe7d2'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#3a4a6a'; x.lineWidth = 3; x.strokeRect(6, 6, w - 12, h - 12); x.lineWidth = 1; x.strokeRect(11, 11, w - 22, h - 22);
    x.fillStyle = '#26324a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `13px ${FM}`; vt(x, '주에쓰 탄광 주식회사', w - 26, 26, 13, 1.1);
    x.font = `bold 30px ${FM}`; vt(x, '운반 전표', w / 2 + 6, 56, 30, 1.15);
    x.font = `13px ${FM}`; vt(x, '다키구치갱권양장', w - 26, 192, 13, 1.1);
    x.beginPath(); x.moveTo(40, 20); x.lineTo(40, h - 20); x.stroke();
    if (used) {
      x.fillStyle = '#2b2620'; x.font = `18px ${FM}`; vt(x, '좌편반 7번 막장', 26, 36, 18, 1.1); vt(x, '2회', 26, 225, 18, 1.1);
      x.strokeStyle = '#b83a2a'; x.lineWidth = 3; x.beginPath(); x.arc(92, 262, 24, 0, 7); x.stroke();
      x.fillStyle = '#b83a2a'; x.font = `bold 13px ${FM}`; x.fillText('권', 92, 248); x.fillText('양', 92, 262); x.fillText('장', 92, 276);
      speck(x, w, h, 40, '#14110e', 7, 9, 0.15, 0.45);
      x.strokeStyle = 'rgba(30,26,22,.4)'; x.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(140, 280, 6 + i * 3, 9 + i * 3.5, 0.4, 0, 7); x.stroke(); }
    }
    x.fillStyle = '#26324a'; x.font = `11px ${FG}`; x.fillText('№ 3418', w - 40, h - 20);
  }
  R('denpyo', {
    name: '오시나의 운반 전표(두 번째)', room: '1 권양장 → 2 좌편반', kind: 'hand', size: [0.09, 0.002, 0.16],
    desc: '1절 ‘두 번째 전표를 받은 오시나’. 권양장에서 실은 탄차 한 대마다 받는 전표(전표 서식은 고증 추정). 세로쓰기 인쇄 ‘주에쓰 탄광 주식회사　운반 전표　다키구치갱 권양장’, 붓글씨 ‘좌편반 7번 막장’ ‘2회’, 빨간 ‘권양장’ 둥근 도장, 탄진 묻은 손자국. 오시나가 발화 직전 자리를 비운 시간을 재는 단서.',
    build: () => {
      const g = grp();
      g.add(B(0.09, 0.0015, 0.16, K.paper, 0, 0.00075, 0, { t: 0.001 }));
      g.add(S(0.088, 0.158, tex('denpyo-used', 180, 320, (x, w, h) => drawDenpyo(x, w, h, true)), 0, 0.0018, 0, { rx: -PI / 2 }));
      return g;
    },
  });

  R('wall-clock', {
    name: '팔각 괘종시계', room: '1 감시소 / 4 사무소', kind: 'wall', size: [0.31, 0.69, 0.11],
    desc: '쇼와 초기 사무실의 팔각 괘종시계(고증 추정). 니스 칠한 나무 케이스, 로마 숫자 문자판, 유리창 너머 놋쇠 추. 원작의 시각 단서(10시경 발화, 10시 30분 도포 완료, 11시 주가 변동)를 맞추는 퍼즐용. 상태: o.time = \'HH:MM\'(기본 \'10:30\').',
    build: (o = {}) => {
      const g = grp(), cy = 1.98, [hh, mm] = String(o.time || '10:30').split(':').map(Number);
      g.add(M(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 8), K.varnish, 0, cy, 0.05, { ry: PI / 8, rx: PI / 2, t: 0.006, edges: true }));
      g.add(torus(0.13, 0.01, K.brass, 0, cy, 0.102));
      g.add(S(0.22, 0.22, tex('clock-face', 256, 256, (x, w, h) => {
        x.fillStyle = '#4a2f1b'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#efe8d6'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
        x.strokeStyle = '#2a2420'; x.lineWidth = 2; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke();
        for (let i = 0; i < 60; i++) { const a = i * PI / 30, r0 = i % 5 ? 106 : 100; x.lineWidth = i % 5 ? 1 : 3; x.beginPath(); x.moveTo(128 + Math.sin(a) * r0, 128 - Math.cos(a) * r0); x.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112); x.stroke(); }
        x.fillStyle = '#1d1a16'; x.font = 'bold 20px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i * PI / 6; x.fillText(s, 128 + Math.sin(a) * 82, 128 - Math.cos(a) * 82); });
      }), 0, cy, 0.101));
      const hand = (len, wd, ang) => { const p = new THREE.Group(); p.position.set(0, cy, 0.106); p.rotation.z = -ang; p.add(B(wd, len, 0.003, 0x14110e, 0, len / 2 - 0.01, 0, { ink: false })); return p; };
      g.add(hand(0.065, 0.012, ((hh % 12) + mm / 60) * PI / 6));
      g.add(hand(0.095, 0.007, mm * PI / 30));
      g.add(C(0.008, 0.008, 0.008, K.brass, 0, cy, 0.108, { rx: PI / 2, ink: false }));
      g.add(B(0.26, 0.36, 0.09, K.varnish, 0, 1.66, 0.045));
      g.add(B(0.18, 0.24, 0.004, 0, 0, 1.66, 0.092, { mat: gmat(0xc8d4d0, 0.3), ink: false }));
      g.add(B(0.006, 0.17, 0.004, K.brass, 0, 1.69, 0.07, { ink: false }));
      g.add(C(0.035, 0.035, 0.006, K.brass, 0, 1.6, 0.072, { rx: PI / 2 }));
      g.add(B(0.1, 0.03, 0.06, K.varnish, 0, 1.465, 0.04));
      return g;
    },
  });

  // ======================================================================
  // 램프·탄차·도구·흉기 — 단서 소품
  // ======================================================================
  R('wolf-lamp', {
    name: '울프 안전등', room: '전 구간(오시나의 램프 등)', kind: 'hand', size: [0.1, 0.29, 0.1],
    desc: '1절 ‘다키구치갱에서 갱부들에게 나눠 준 안전등은… 울프 안전등’. 독일식 벤진 불꽃 안전등(높이 29cm, 기름통 지름 8.8cm, 고증 치수): 놋쇠 기름통과 자석 자물쇠 함, 심지 손잡이, 유리통, 보호 기둥 4개, 이중 철망을 덮은 강철 덮개와 공기 구멍, 맨 위 걸고리. 기름통 앞에 번호판. 불꽃 변화로 폭발 가스를 안다(3절). 상태: o.num(번호판 글자, 기본 \'하-122\' = 오시나, 게임 설정), o.lit(불 켜짐), o.broken(유리 금감).',
    build: (o = {}) => wolfLamp({ lit: o.lit !== false, num: o.num, broken: o.broken }),
  });
  R('lamp-121', {
    name: '미네키치의 안전등 ‘하-121’', room: '5 물 마시는 곳(물항아리 옆)', kind: 'hand', size: [0.1, 0.29, 0.1],
    desc: '3절 ‘물 마시는 곳 바로 옆에, 잊고 두고 간 것처럼 굴러 있었습니다’. 불 꺼진 울프 안전등, 번호판 ‘하-121’ — 감시소에서 ‘죽은 미네키치의’ 것으로 확인된다. 놋쇠가 그을리고 탄진과 진흙이 묻었으며 번호판에 긁힌 자국, 바닥 테에 물기 어린 진흙. 계장에게는 "되살아난 미네키치"의 증거, 기쿠치에게는 미네키치가 발화 때 물 마시는 곳에 있었다는 증거(5절).',
    build: () => {
      const lamp = wolfLamp({ num: '하-121', dirty: true });
      const g = grp(lamp);
      g.addEventListener('added',function facePlate(){
        g.removeEventListener('added',facePlate);
        if(g.userData.spaceEntry){
          // Ground instance lies on its side. Place the tag on the upper face.
          if(g.rotation.x>1) lamp.rotation.y=PI-g.rotation.y;
        }else if(g.userData.propDef){
          g.rotation.set(-.58,.36,0,'YXZ');
          g.position.applyEuler(g.rotation);
        }
      });
      g.add(C(0.046, 0.046, 0.012, 0x2a241e, 0, 0.006, 0, { ink: false, seg: 24 }));
      [[0.3, 0.02, 0.03], [2.2, 0.045, 0.02], [4.1, 0.03, 0.025]].forEach(([a, y, s]) => g.add(B(s, 0.012, 0.004, 0x1c1814, Math.cos(a) * 0.043, y, Math.sin(a) * 0.043, { ry: -a + PI / 2, ink: false })));
      return g;
    },
  });

  R('tub', {
    name: '덤프식 탄차', room: '1 권양장 / 2 좌편반 / 6 봉쇄된 편반 / 8 덤프장', kind: 'floor', size: [0.9, 1.05, 1.82],
    desc: '다키구치갱의 탄차는 ‘모두 틀의 장부를 빼면 상자가 덜컥 뒤집히는 덤프식’(5절). 1톤 강철 상자(0.84×0.6×1.4m)가 앞뒤 축(트러니언)에 얹혀 옆으로 뒤집히고, 옆의 장부 쐐기못을 빼면 풀린다. 주철 바퀴 지름 30cm, 궤간 508mm, 나무 끝보와 연결 사슬, 옆에 번호 ‘34’. 꽁무니(−z) 끝보에 안전등을 거는 못 — 1절 ‘틀 꽁무니에 매단’. 바퀴 밑이 y=0이므로 레일 위에서는 0.156m 올린다. ' +
      '상태: o.load(석탄 가득), o.tipped(장부를 빼고 상자를 뒤집음), o.lamp=\'rear\'(꽁무니 못에 불 켠 안전등: 빛이 틀에 가려 뒤쪽 땅만 비춘다)·\'front\'(재현실 비교용), o.num(램프 번호), o.no(탄차 번호).',
    build: (o = {}) => buildTub(o),
  });

  R('coal-pile', {
    name: '쏟아 놓은 석탄 더미', room: '8 편반 입구 덤프장', kind: 'floor', size: [2, 0.7, 1.54],
    desc: '5절 ‘그 자리에서 상자를 뒤집어 실은 석탄을 자르르 쏟아 냈다. 금세 그곳에 석탄 산이’. 탄차 서너 대 분량의 원뿔 더미(지름 약 1.9m, 높이 0.62m)와 굴러 나간 탄괴. 12~13번째 탄차에서 알몸의 감독이 굴러 나온 곳.',
    build: () => {
      const g = grp(), prof = [[0.95, 0], [0.9, 0.04], [0.75, 0.2], [0.5, 0.42], [0.25, 0.58], [0, 0.62]];
      const geo = new THREE.LatheGeometry(prof.map(([r, h]) => new THREE.Vector2(r, h)), 20); geo.scale(1, 1, 0.75);
      g.add(M(geo, 0, 0, 0, 0, { mat: coalTex(false), t: 0.01 }));
      const r = rng(17);
      for (let i = 0; i < 26; i++) {
        const a = r() * PI * 2, rr = r() * 0.85, hh = 0.62 * Math.max(0, 1 - Math.pow(rr / 0.95, 1.6)), s = 0.06 + r() * 0.12;
        g.add(lump(s * 1.3, s, s * 1.1, i % 3 ? K.coal : K.coal2, Math.cos(a) * rr, hh, Math.sin(a) * rr * 0.75, 900 + i));
      }
      for (let i = 0; i < 9; i++) { const a = r() * PI * 2, rr = 0.95 + r() * 0.15, s = 0.05 + r() * 0.1; g.add(lump(s * 1.3, s, s * 1.1, K.coal, Math.cos(a) * rr, s / 2, Math.sin(a) * rr * 0.75, 960 + i)); }
      return g;
    },
  });

  const markTex = () => tex('mark-mine', 64, 64, (x, w, h) => {
    x.fillStyle = '#8a6b45'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#2a1a0c'; x.lineWidth = 4; x.beginPath(); x.arc(32, 32, 26, 0, 7); x.stroke();
    x.fillStyle = '#2a1a0c'; x.font = `bold 38px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('미', 32, 34);
  });
  function buildPick(o = {}) {
    const g = grp(), burnt = !!o.burnt;
    const st = burnt ? 0x3b302b : 0x55585b, wd = burnt ? 0x1b1511 : 0x8a6b45, hz = -0.4, hy = 0.026;
    const hl = burnt ? 0.42 : 0.85, hc = burnt ? -0.16 : 0.03;
    g.add(C(0.016, 0.019, hl, wd, 0, 0.02, hc, { rx: PI / 2, seg: 10 }));
    g.add(C(0.0035, 0.017, 0.23, st, -0.125, hy, hz - 0.012, { rz: PI / 2, ry: 0.08, seg: 4 }));
    g.add(C(0.006, 0.017, 0.23, st, 0.125, hy, hz - 0.012, { rz: -PI / 2, ry: -0.08, seg: 4 }));
    g.add(B(0.055, 0.04, 0.065, st, 0, hy, hz));
    g.add(B(0.012, 0.005, 0.03, 0x9a8a6a, 0, hy + 0.0215, hz, { t: 0.0015 }));
    if (!burnt) {
      g.add(C(0.0195, 0.0195, 0.13, 0x4a3a28, 0, 0.02, 0.2, { rx: PI / 2, ink: false, seg: 10 }));
      g.add(S(0.024, 0.024, markTex(), 0, 0.0392, -0.05, { rx: -PI / 2 }));
    } else g.add(lump(0.04, 0.035, 0.05, 0x0d0b0a, 0, 0.02, hc + hl / 2, 77));
    return g;
  }
  R('pick', {
    name: '미네키치의 곡괭이', room: '2 미네키치의 채탄장(레일 위) / 7 발화갱', kind: 'hand', size: [0.48, 0.05, 0.89],
    desc: '1절 ‘레일 위에 곡괭이라도 굴러 있었는지 챙그랑’, 6절 ‘레일 위에 미네키치의 곡괭이를 굴려 두고’. 채탄용 쌍날 곡괭이(머리 폭 48cm, 자루 85cm 떡갈나무): 한쪽은 뾰족, 한쪽은 끌날, 자루 눈의 쐐기, 손때 탄 손잡이, 자루에 낙인 ‘미’(주인 표시, 고증 추정). 바닥에 눕힌 상태. 상태: o.burnt 이면 발화갱 안쪽에서 튕겨 나간 ‘타다 남은 곡괭이’(4절) — 자루가 타 없어지고 머리가 그을린다.',
    build: (o = {}) => buildPick(o),
  });

  R('clay-basket', {
    name: '점토 담은 대발 바구니', room: '3 방화문 앞', kind: 'floor', size: [0.59, 0.26, 0.59],
    desc: '1절 ‘감독이 대발 바구니에 점토를 담아 왔다. 이어 갱부 둘이 똑같이 무거운 바구니를 안고’. 대나무로 엮은 얕은 바구니(지름 57cm, 높이 22cm), 굵은 테, 양쪽 짚 손잡이, 젖은 점토 덩어리(방화문 틈을 바를 것). 상태: o.empty 이면 바른 뒤 비어 점토 자국만 남음.',
    build: (o = {}) => {
      const g = grp();
      const prof = [[0, 0], [0.2, 0], [0.25, 0.05], [0.28, 0.2], [0.285, 0.22], [0.27, 0.22], [0.265, 0.2], [0.235, 0.06], [0.19, 0.025], [0, 0.025]];
      g.add(M(new THREE.LatheGeometry(prof.map(([r, h]) => new THREE.Vector2(r, h)), 28), 0, 0, 0, 0, { mat: weaveMat('bamboo-weave', '#a39a62', '#5d5a34', { side: THREE.DoubleSide }), t: 0.004 }));
      g.add(torus(0.282, 0.012, K.bambooD, 0, 0.215, 0, { rx: PI / 2 }));
      [-1, 1].forEach((s) => g.add(torus(0.05, 0.007, K.straw, s * 0.29, 0.2, 0, { ry: PI / 2, arc: PI })));
      if (!o.empty) g.add(lump(0.46, 0.17, 0.44, K.clayW, 0, 0.17, 0, 71, { detail: 1, amp: 0.25, mat: clayMat(false) }));
      else g.add(B(0.3, 0.004, 0.2, K.clayW, 0.02, 0.028, 0.03, { ink: false, ry: 0.4 }));
      return g;
    },
  });

  R('trowel', {
    name: '공수 후루이의 흙손', room: '3 방화문 앞 / 기구 보관소', kind: 'hand', size: [0.07, 0.07, 0.26],
    desc: '1절 ‘공수가 곧 흙손을 들고 철문 틈을 바르기 시작했다’, 2절 후루이가 ‘기구 보관소까지 흙손을 두러 갔습니다’. 미장용 흙손: 끝이 뾰족한 강철 날(24×7.5cm), 굽은 목, 나무 손잡이, 날에 마른 점토가 엉겨 붙어 있다.',
    build: () => {
      const g = grp(), sh = new THREE.Shape();
      sh.moveTo(-0.037, -0.1); sh.lineTo(0.037, -0.1); sh.lineTo(0.037, 0.06); sh.quadraticCurveTo(0.03, 0.11, 0, 0.13); sh.quadraticCurveTo(-0.03, 0.11, -0.037, 0.06); sh.closePath();
      g.add(ext(sh, 0.0015, K.steel, 0, 0, 0, { rx: -PI / 2, t: 0.0015 }));
      g.add(tube([[0, 0.0015, 0.0], [0, 0.03, 0.012], [0, 0.046, 0.04]], 0.004, K.steelD));
      g.add(C(0.012, 0.012, 0.12, K.pine, 0, 0.056, 0.07, { rx: PI / 2, seg: 10 }));
      g.add(lump(0.05, 0.006, 0.08, K.clayW, 0.006, 0.004, -0.04, 34, { mat: clayMat(true), t: 0.0015 }));
      return g;
    },
  });

  R('clay-flake', {
    name: '긁어낸 마른 점토 조각', room: '3 방화문 앞 / 7 발화갱 개방', kind: 'hand', size: [0.18, 0.03, 0.08],
    desc: '4절 ‘철문 틈의 마른 점토를 긁어내기 시작했다’. 방화문 틈에서 긁어낸 점토 조각: 위는 얇은 데부터 말라 바랜 색과 도마뱀붙이 모양 잔금(1절 ‘도마뱀붙이처럼’), 아래는 철문에 눌린 매끈한 녹물 자국. 한 번도 떼었다 다시 바른 흔적이 없다 = 닫힌 뒤 한 번도 열리지 않았다(5절 기쿠치의 논증).',
    build: () => {
      const g = grp();
      g.add(B(0.15, 0.003, 0.06, 0x6e4a30, 0, 0.0015, 0, { ink: false }));
      g.add(lump(0.18, 0.03, 0.08, 0, 0, 0.018, 0, 33, { mat: clayMat(true), amp: 0.18, t: 0.002 }));
      [[-0.04, 0.01, 0.5], [0.02, -0.015, -0.3], [0.05, 0.02, 1.1], [-0.01, 0.0, 2.0]].forEach(([x, z, a]) => g.add(B(0.045, 0.002, 0.002, 0x3a2a1c, x, 0.0335, z, { ry: a, ink: false })));
      return g;
    },
  });

  R('step-stool', {
    name: '발판', room: '3 방화문 앞', kind: 'floor', size: [0.46, 0.45, 0.34],
    desc: '2절 ‘발판 위에는 분석용 기구가 어수선하게 놓여 있었다’, 3절 후루이가 ‘발돋움하고 가스가 빠지는 상태를 살피는 틈에 뒤에서 떠밀려… 발판째 내동댕이쳐져’. 소나무 발판(높이 45cm), 옆판 둘, 가로대, 손잡이 홈, 위에 탄진 발자국. 상태: o.fallen 이면 옆으로 넘어진 상태(후루이 살해 현장).',
    build: (o = {}) => {
      const g = grp(), s = grp(), H = 0.45; g.add(s);
      [-1, 1].forEach((k) => s.add(B(0.03, H - 0.03, 0.34, K.pine, k * 0.2, (H - 0.03) / 2, 0)));
      s.add(B(0.46, 0.03, 0.34, K.pine, 0, H - 0.015, 0));
      [-1, 1].forEach((k) => s.add(B(0.37, 0.07, 0.022, K.pineD, 0, 0.14, k * 0.14)));
      s.add(B(0.07, 0.025, 0.004, 0x2a2018, 0, H - 0.015, 0.171, { ink: false }));
      s.add(B(0.3, 0.002, 0.2, 0x3a3128, 0.02, H + 0.001, 0, { ink: false }));
      if (o.fallen) { s.rotation.z = PI / 2; s.position.y = 0.23; return centerXZ(g); }
      return at(g, 0, H + 0.01, 0);
    },
  });

  R('orsat', {
    name: '가스 분석 기구(오르자트 장치)', room: '3 방화문 앞(발판 위)', kind: 'hand', size: [0.38, 0.51, 0.16],
    desc: '마루야마 기사가 잘라 낸 통풍관에서 나오는 열가스를 분석하던 ‘분석용 기구’(1·2절). 원작은 생김새를 적지 않아 고증 추정: 1930년대 탄광 화재 가스 분석에 쓰던 휴대용 오르자트 장치 — 나무 상자 안에 물재킷을 두른 눈금 뷰렛, 흡수 피펫 세 쌍(가성칼리=무색, 피로갈롤=흑갈색, 염화제1구리=옅은 녹색), 유리 매니폴드와 콕, 수준병과 고무관, 시료 흡인용 고무공.',
    build: () => {
      const g = grp(), wd = K.varnish;
      g.add(B(0.38, 0.03, 0.16, wd, 0, 0.015, 0));
      g.add(B(0.38, 0.03, 0.16, wd, 0, 0.455, 0));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.41, 0.16, wd, s * 0.18, 0.235, 0)));
      g.add(B(0.34, 0.41, 0.01, 0x4a3220, 0, 0.235, -0.075));
      [-1, 1].forEach((s) => g.add(B(0.015, 0.03, 0.015, K.brassD, s * 0.06, 0.485, 0)));
      g.add(C(0.008, 0.008, 0.14, K.brassD, 0, 0.5, 0, { rz: PI / 2, seg: 8 }));
      g.add(C(0.026, 0.026, 0.33, 0, -0.12, 0.215, 0.02, { mat: gmat(0xd6e2e2, 0.35), ink: false, seg: 16 }));
      g.add(C(0.009, 0.009, 0.32, 0xeef3f3, -0.12, 0.215, 0.02, { ink: false, seg: 10 }));
      g.add(S(0.01, 0.28, tex('burette-scale', 16, 256, (x, w, h) => { x.fillStyle = '#f2f2ee'; x.fillRect(0, 0, w, h); x.fillStyle = '#111'; for (let i = 0; i < 50; i++) x.fillRect(0, 4 + i * 5, i % 5 ? 6 : 14, 1); }), -0.12, 0.215, 0.047));
      [[0xd8e4e2, 0.6], [0x4a2a14, 0.85], [0xb7c49a, 0.7]].forEach(([c, op], i) => {
        const x = -0.035 + i * 0.075;
        g.add(C(0.024, 0.024, 0.15, 0, x, 0.17, 0.03, { mat: gmat(c, op), ink: false, seg: 14 }));
        g.add(C(0.02, 0.02, 0.13, 0, x, 0.17, -0.025, { mat: gmat(c, op * 0.8), ink: false, seg: 14 }));
        g.add(C(0.004, 0.004, 0.13, 0xeef3f3, x, 0.31, 0.03, { ink: false, seg: 6 }));
        g.add(B(0.02, 0.012, 0.012, 0xd9d4c8, x, 0.38, 0.03, { t: 0.002 }));
        g.add(B(0.004, 0.004, 0.03, 0xd9d4c8, x, 0.39, 0.045, { ink: false }));
      });
      g.add(C(0.004, 0.004, 0.32, 0xeef3f3, 0.02, 0.38, 0.03, { rz: PI / 2, ink: false, seg: 6 }));
      g.add(lathe([[0, 0], [0.035, 0], [0.038, 0.06], [0.03, 0.09], [0.012, 0.11], [0.012, 0.125], [0, 0.125]], 0, 0.15, 0.03, 0.02, { mat: gmat(0xd6e2e2, 0.45), ink: false }));
      g.add(tube([[0.15, 0.15, 0.03], [0.1, 0.06, 0.07], [-0.05, 0.04, 0.07], [-0.12, 0.05, 0.03]], 0.005, 0x6a2c22));
      g.add(T.ball(0.02, 0x5a2a20, 0.15, 0.42, 0.05, { t: 0.003 }));
      return g;
    },
  });

  R('coal-lump-round', {
    name: '탄괴 ① — 마루야마 기사를 친 둥근 탄괴', room: '3 방화문 앞', kind: 'hand', size: [0.32, 0.22, 0.27],
    desc: '2절 ‘시신 발치에서 조금 떨어져, 누름돌만 한 모서리 둥근 큰 탄괴가 피에 젖어 검붉게 빛나고’. 누름돌만 한(32×22×27cm) 모서리가 둥근 탄괴, 한쪽이 검붉게 젖어 번들거린다. 갱부라면 쇠망치나 곡괭이를 썼을 것 — 탄괴는 ‘갱부가 아닌 자’의 즉흥 흉기(5절 기쿠치의 추리).',
    build: () => grp(lump(0.32, 0.22, 0.27, K.coal, 0, 0.11, 0, 101, { detail: 1, amp: 0.2, edges: false }),
      lump(0.14, 0.05, 0.12, 0x1f1314, 0.06, 0.2, 0.05, 102, { detail: 1, amp: 0.15, t: 0.003 })),
  });
  R('coal-lump-large', {
    name: '탄괴 ② — 후루이 공수를 친 더 큰 탄괴', room: '3 방화문 앞', kind: 'hand', size: [0.42, 0.3, 0.36],
    desc: '3절 ‘기사 때보다 더 큰 탄괴가 피투성이로 굴러 있었다’. 모난 큰 탄괴(42×30×36cm), 한쪽 모서리가 검붉게 젖었다. 넘어진 발판 옆에 놓는다.',
    build: () => grp(lump(0.42, 0.3, 0.36, K.coal2, 0, 0.15, 0, 111, { amp: 0.3 }),
      lump(0.16, 0.05, 0.14, 0x1f1314, -0.1, 0.27, 0.08, 112, { detail: 1, amp: 0.15, t: 0.003 })),
  });
  R('coal-slab', {
    name: '탄괴 ③ — 징검돌만 한 평평한 탄괴', room: '6 봉쇄된 편반(가짜 시신 위)', kind: 'floor', size: [0.78, 0.2, 0.62],
    desc: '4절 ‘징검돌만 하다 싶은 평평한 탄괴’. 바로 옆 탄벽에서 쳐서 떨어뜨린 것이라 한쪽에 막 깨진 번들거리는 새 단면이 있다(78×20×60cm). 시신의 얼굴과 가슴을 짓눌러 신원을 가렸다. 탄벽(coal-wall {scar:true}) 앞에 놓는다.',
    build: () => {
      const g = grp(lump(0.78, 0.2, 0.6, K.coal, 0, 0.1, 0, 121, { amp: 0.22 }));
      g.add(lump(0.4, 0.13, 0.05, K.coalHi, 0.05, 0.1, 0.29, 122, { amp: 0.12 }));
      const r = rng(123);
      for (let i = 0; i < 4; i++) { const s = 0.03 + r() * 0.04; g.add(lump(s * 1.4, s, s, K.coal2, (r() - 0.5) * 0.7, s / 2, 0.25 + r() * 0.05, 124 + i)); }
      return g;
    },
  });

  R('ampera', {
    name: '거적', room: '3 방화문 앞 / 4 구호실 / 6 봉쇄된 편반', kind: 'floor', size: [0.92, 0.01, 1.8],
    desc: '2절 ‘좌편반 반장이 거적을 가져와… 기사의 시신 위에 덮고’, 3절 시신 운반 때 탄차에 깖. 골풀로 엮은 거적(0.9×1.8m), 양 끝 묶음 띠. 상태: o.rolled(말아 둔 것), o.stack(구호실에 개어 쌓은 석 장).',
    build: (o = {}) => {
      const g = grp(), am = weaveMat('ampera', '#b39a62', '#6f5c34');
      if (o.rolled) { g.add(C(0.1, 0.1, 0.9, 0xffffff, 0, 0.1, 0, { rz: PI / 2, mat: am, seg: 16 })); [-1, 1].forEach((s) => g.add(C(0.102, 0.102, 0.03, 0x8a7448, s * 0.3, 0.1, 0, { rz: PI / 2, seg: 16 }))); }
      else if (o.stack) { [0, 1, 2].forEach((i) => g.add(B(0.9, 0.05, 0.6, 0xffffff, (i - 1) * 0.02, 0.025 + i * 0.05, (i % 2) * 0.03, { mat: am, ry: (i - 1) * 0.05 }))); }
      else {
        g.add(B(0.9, 0.01, 1.8, 0xffffff, 0, 0.005, 0, { mat: am, t: 0.003 }));
        [-1, 1].forEach((s) => g.add(B(0.92, 0.014, 0.035, 0x8a7448, 0, 0.007, s * 0.882, { t: 0.002 })));
      }
      return g;
    },
  });

  R('covered-body', {
    name: '거적 덮인 시신', room: '3 방화문 앞 / 6 봉쇄된 편반 / 4 구호실', kind: 'floor', size: [0.95, 0.23, 1.85],
    desc: '잔혹 묘사는 화면 밖으로 두고 시신은 늘 거적에 덮인 모습으로 둔다(정독 노트 10-4). 엎드리거나 누운 사람 꼴로 처진 거적(머리 −z). 상태: o.who=\'maruyama\' 이면 거적 끝으로 기사만 입는 코르덴 바지(1절 ‘기사만 입는 코르덴 바지’)와 편상화가 보인다. o.slab 이면 4절 "아사카와 감독의 시신" 장면 — 상반신을 짓누른 평평한 큰 탄괴와 둘레에 흩어진 탄괴(실은 감독의 잠방이를 입힌 미네키치).',
    build: (o = {}) => {
      const g = grp(), W = 0.95, Lz = 1.85;
      const bumps = [[0, -0.72, 0.13, 0.14, 0.2], [0, -0.36, 0.26, 0.3, 0.24], [0, 0.02, 0.22, 0.22, 0.2], [-0.09, 0.45, 0.1, 0.36, 0.15], [0.09, 0.45, 0.1, 0.36, 0.15], [-0.09, 0.82, 0.07, 0.08, 0.17], [0.09, 0.82, 0.07, 0.08, 0.17]];
      const Hf = (x, z) => { let h = 0; bumps.forEach(([cx, cz, rx, rz, hh]) => { const d = ((x - cx) / (rx * 1.6)) ** 2 + ((z - cz) / (rz * 1.3)) ** 2; if (d < 1) h = Math.max(h, hh * Math.sqrt(1 - d)); }); return Math.max(0.006, h); };
      const geo = new THREE.PlaneGeometry(W, Lz, 14, 28), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = -p.getY(i); p.setXYZ(i, x, Hf(x, z), z); }
      geo.computeVertexNormals();
      g.add(M(geo, 0, 0, 0, 0, { mat: weaveMat('ampera-ds', '#b39a62', '#6f5c34', { side: THREE.DoubleSide }), t: 0.006 }));
      if (o.who === 'maruyama') [-1, 1].forEach((s) => {
        g.add(C(0.065, 0.06, 0.16, 0x6b4f33, s * 0.1, 0.07, 0.96, { rx: PI / 2, seg: 12 }));
        g.add(B(0.09, 0.11, 0.17, 0x1d1a17, s * 0.1, 0.055, 1.08, { t: 0.004 }));
      });
      if (o.slab) {
        g.add(lump(0.78, 0.2, 0.6, K.coal, 0.03, 0.3, -0.45, 121, { amp: 0.22 }));
        const r = rng(8);
        for (let i = 0; i < 8; i++) { const a = r() * PI * 2, s = 0.06 + r() * 0.1; g.add(lump(s * 1.3, s, s * 1.1, i % 2 ? K.coal : K.coal2, Math.cos(a) * 0.6, s / 2, -0.3 + Math.sin(a) * 0.8, 130 + i)); }
      }
      return g;
    },
  });

  R('shimenawa', {
    name: '금줄 결계', room: '3 방화문 앞', kind: 'floor', size: [1.64, 1.15, 1.04],
    desc: '3절 ‘갱 안이 피로 더럽혀지면 그 자리에 금줄을 쳐서 정화한다’, ‘다키구치갱 편반에는 오늘 그 금줄이 하얗게 둘러쳐졌다’. 피가 흐른 자리 네 귀에 푸른 대나무를 세우고 짚 금줄을 둘러친 결계(1.6×1.0m, 높이 1m). 흰 종이 술과 짚술이 늘어진다(세우는 방식은 고증 추정).',
    build: () => {
      const g = grp(), hw = 0.8, hd = 0.5, ph = 1.15, ry = 1.0;
      const posts = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
      posts.forEach(([x, z]) => { g.add(C(0.018, 0.02, ph, K.bamboo, x, ph / 2, z, { seg: 10 })); [0.3, 0.65, 1.0].forEach((y) => g.add(C(0.022, 0.022, 0.012, K.bambooD, x, y, z, { seg: 10, ink: false }))); });
      for (let i = 0; i < 4; i++) {
        const [x0, z0] = posts[i], [x1, z1] = posts[(i + 1) % 4], len = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / len, dz = (z1 - z0) / len;
        g.add(tube([[x0, ry, z0], [(x0 + x1) / 2, ry - 0.07, (z0 + z1) / 2], [x1, ry, z1]], 0.012, K.straw, { ts: 16 }));
        const n = len > 1.2 ? 2 : 1;
        for (let k = 0; k < n; k++) {
          const t = (k + 1) / (n + 1), sx = x0 + (x1 - x0) * t, sz = z0 + (z1 - z0) * t, sy = ry - 0.07 * (1 - Math.pow(2 * t - 1, 2)) - 0.04;
          for (let j = 0; j < 4; j++) { const off = (j % 2 ? 1 : -1) * 0.012; g.add(B(0.032, 0.048, 0.002, K.paper, sx + dx * off, sy - j * 0.044, sz + dz * off, { ry: Math.atan2(-dz, dx), t: 0.0015 })); }
        }
        [0.2, 0.5, 0.8].forEach((t) => { if (len > 1.2) g.add(B(0.015, 0.08, 0.015, K.straw, x0 + (x1 - x0) * t, ry - 0.07 * (1 - Math.pow(2 * t - 1, 2)) - 0.05, z0 + (z1 - z0) * t, { t: 0.002 })); });
      }
      return g;
    },
  });

  R('dosu', {
    name: '아사카와 감독의 단도', room: '6 봉쇄된 편반(가짜 시신 옆)', kind: 'hand', size: [0.43, 0.03, 0.05],
    desc: '4절 ‘파업이 한창일 때 사 둔 단도’, 칼집 끝 쇠로 바닥을 쿵 친다. 가짜 시신 옆에 남겨져 계장이 줍고, 5절에서 기쿠치가 낚아채 칼등치기. 검은 옻칠 칼집의 비수(코등이 없는 단도, 전체 42cm): 칼집 끝 쇠, 칼집 입, 끈 고리와 갈색 끈, 손잡이 끝 쇠, 목정. 상태: o.drawn 이면 칼날을 뽑아 옆에 놓음.',
    build: (o = {}) => {
      const g = grp(), y = 0.016, lac = 0x1c1a18;
      g.add(B(0.27, 0.028, 0.02, lac, 0.05, y, 0, { t: 0.002 }));
      g.add(B(0.022, 0.03, 0.022, K.brassD, 0.195, y, 0, { t: 0.002 }));
      g.add(B(0.012, 0.03, 0.022, 0x5a5650, -0.08, y, 0, { t: 0.002 }));
      g.add(B(0.02, 0.012, 0.01, lac, 0.0, y, 0.014, { t: 0.0015 }));
      g.add(tube([[0, y, 0.019], [-0.05, y - 0.008, 0.04], [-0.12, y - 0.012, 0.035]], 0.003, 0x4a2e2a, { ink: false }));
      const hg = new THREE.Group(); g.add(hg);
      hg.add(B(0.12, 0.026, 0.018, 0x2a2420, -0.146, y, 0, { t: 0.002 }));
      hg.add(B(0.014, 0.028, 0.02, 0x5a5650, -0.212, y, 0, { t: 0.002 }));
      hg.add(C(0.003, 0.003, 0.03, K.brass, -0.12, y, 0, { ink: false, seg: 6 }));
      if (o.drawn) {
        hg.position.z = -0.06;
        const sh = new THREE.Shape(); sh.moveTo(0, -0.013); sh.lineTo(0.2, -0.013); sh.lineTo(0.24, 0.013); sh.lineTo(0, 0.013); sh.closePath();
        hg.add(ext(sh, 0.004, 0xc8ccd0, -0.086, y - 0.002, 0, { rx: -PI / 2, t: 0.0015 }));
      }
      return g;
    },
  });

  R('fire-debris', {
    name: '발화 잔해(엿처럼 휜 레일·탄 곡괭이·탄차 바퀴·가스액)', room: '7 발화갱 내부', kind: 'floor', size: [2.02, 0.24, 1.47],
    desc: '4절 ‘레일이 갑자기 엿처럼 비틀려 휘고, 타다 남은 곡괭이와 탄차 바퀴가 튕겨 나가’, ‘탄벽에서 배어 나온 콜타르 같은 가스액이 군데군데 이상한 냄새를 풍기며 고여’. 비틀린 레일 토막, 자루가 타 버린 곡괭이, 튕겨 나간 탄차 바퀴와 차축, 숯이 된 갱목 토막, 회색 재 덩어리, 번들거리는 검은 가스액 웅덩이 셋.',
    build: () => {
      const g = grp(), r = rng(66);
      g.add(tube([[-0.9, 0.05, -0.5], [-0.4, 0.18, -0.35], [0.0, 0.08, -0.55], [0.4, 0.22, -0.3], [0.85, 0.06, -0.45]], 0.02, 0x4a3a33, { ts: 40 }));
      const p = buildPick({ burnt: true }); p.rotation.y = 0.9; p.position.set(0.35, 0, 0.35); g.add(p);
      g.add(C(0.15, 0.15, 0.06, K.ironD, -0.55, 0.03, 0.4, { seg: 20 }));
      g.add(C(0.165, 0.165, 0.012, K.ironD, -0.55, 0.066, 0.4, { seg: 20 }));
      g.add(C(0.025, 0.025, 0.3, 0x3a2e28, -0.55, 0.075, 0.2, { rx: PI / 2 - 0.15, seg: 8 }));
      [[0.5, -0.05, 0.35, 0.22], [-0.2, 0.6, 0.25, 0.18], [-0.75, -0.2, 0.2, 0.14]].forEach(([x, z, a, b]) => {
        g.add(M(new THREE.CylinderGeometry(1, 1, 0.006, 24).scale(a, 1, b), 0, x, 0.003, z, { mat: T.mat(0x0b0908), ink: false }));
        g.add(M(new THREE.CylinderGeometry(1, 1, 0.004, 24).scale(a * 1.12, 1, b * 1.12), 0, x, 0.002, z, { mat: T.mat(0x3a2a1a), ink: false }));
      });
      [[-0.1, 0.15, 0.4], [0.75, 0.45, -0.6], [-0.85, 0.5, 1.2]].forEach(([x, z, a]) => g.add(C(0.055, 0.06, 0.55, K.pineB, x, 0.06, z, { rz: PI / 2, ry: a, seg: 8 })));
      for (let i = 0; i < 6; i++) { const s = 0.05 + r() * 0.08; g.add(lump(s * 1.4, s * 0.6, s, i % 2 ? 0x5f5b56 : 0x3a3735, (r() - 0.5) * 1.6, s * 0.3, (r() - 0.5) * 1.3, 670 + i)); }
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 5 물 마시는 곳(水呑場)·움(穴倉)·작은 광장
  // ======================================================================
  R('water-jar', {
    name: '물항아리와 대나무 홈통', room: '5 물 마시는 곳', kind: 'floor', size: [0.84, 0.96, 1.04],
    desc: '3절 ‘저절로 솟는 지하수를 물항아리에 받아 두었을 뿐이었다’. 갈색 유약을 입힌 큰 독(높이 62cm, 몸통 지름 60cm)을 납작돌 셋 위에 앉히고, 탄벽에서 스며 나오는 물을 대나무 홈통으로 받는다(홈통·받침은 고증 추정). 반쪽 나무 뚜껑, 나무 국자, 둘레의 젖은 바닥. 미네키치의 안전등 ‘하-121’은 이 항아리 ‘바로 옆’(+x 쪽 표시 자리)에 굴러 있었다.',
    build: () => {
      const g = grp(), y0 = 0.045;
      g.add(C(0.42, 0.42, 0.003, 0x1a1916, 0, 0.0015, 0.05, { ink: false, seg: 28 }));
      [[-0.15, -0.1], [0.16, -0.08], [0.0, 0.17]].forEach(([x, z], i) => g.add(lump(0.22, 0.05, 0.18, 0x5b5852, x, 0.025, z, 700 + i)));
      g.add(lathe([[0, 0], [0.16, 0], [0.19, 0.04], [0.26, 0.18], [0.3, 0.36], [0.29, 0.46], [0.25, 0.54], [0.22, 0.58], [0.235, 0.6], [0.235, 0.625], [0.21, 0.625], [0.2, 0.6], [0.205, 0.55], [0, 0.55]], K.jar, 0, y0, 0, { seg: 32, t: 0.006 }));
      g.add(torus(0.287, 0.012, K.jarHi, 0, y0 + 0.43, 0, { rx: PI / 2, ts: 32 }));
      g.add(C(0.2, 0.2, 0.004, 0x1d2a2c, 0, y0 + 0.565, 0, { ink: false, seg: 24 }));
      g.add(M(new THREE.CylinderGeometry(0.25, 0.25, 0.022, 24, 1, false, 0, PI), K.cedar, 0, y0 + 0.637, 0, { t: 0.004, edges: true }));
      g.add(B(0.04, 0.025, 0.36, K.cedarD, 0.1, y0 + 0.66, 0));
      g.add(C(0.045, 0.04, 0.07, K.pine, 0.13, y0 + 0.684, 0.12, { seg: 14 }));
      g.add(C(0.008, 0.008, 0.38, K.pine, -0.05, y0 + 0.67, 0.03, { rz: PI / 2, ry: 0.55, seg: 6 }));
      g.add(C(0.024, 0.024, 0.5, K.bamboo, 0, 0.86, -0.32, { rx: PI / 2 + 0.3, seg: 12 }));
      [-0.45, -0.2].forEach((z) => g.add(C(0.027, 0.027, 0.012, K.bambooD, 0, 0.86 - (z + 0.32) * Math.tan(0.3), z, { rx: PI / 2 + 0.3, seg: 12, ink: false })));
      g.add(C(0.012, 0.014, 0.82, K.pineD, 0.0, 0.41, -0.33, { seg: 8 }));
      [-1, 1].forEach((s) => g.add(C(0.008, 0.008, 0.1, K.pineD, s * 0.025, 0.84, -0.33, { rz: s * 0.5, seg: 6 })));
      g.add(glowBall(0.006, 0xcfe0e2, 0, 0.74, -0.07));
      return at(g, 0.4, 0.02, 0.12);
    },
  });

  R('anagura', {
    name: '움 입구', room: '5 물 마시는 곳·작은 광장', kind: 'wall', size: [1.61, 1.45, 1.45],
    desc: '3절 ‘그곳은 편반 갱도의 끝이어서 움이며 자그마한 광장도 있었다’, 6절 감독이 미네키치의 시신을 ‘옆의 움에라도 던져 넣었다’. 탄벽에 판 낮은 굴(입구 1.0×1.15m, 깊이 0.45m만 만들고 안은 어둠), 갱목 틀, 부서진 널빤지와 말아 둔 거적. 앞 바닥에 무언가를 끌어낸 두 줄 자국(원작에 없는 연출, 정독 노트 10-2 제안).',
    build: () => {
      const g = grp(), dk = 0x0a0909, cm = coalTex(false);
      g.add(B(1.0, 1.15, 0.02, dk, 0, 0.575, 0.01, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.03, 1.15, 0.45, 0x141211, s * 0.5, 0.575, 0.225, { ink: false })));
      g.add(B(1.0, 0.03, 0.45, 0x141211, 0, 1.15, 0.225, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.25, 1.45, 0.5, 0xffffff, s * 0.68, 0.725, 0.25, { mat: cm })));
      g.add(B(1.61, 0.25, 0.5, 0xffffff, 0, 1.325, 0.25, { mat: cm }));
      [-1, 1].forEach((s) => g.add(C(0.065, 0.07, 1.2, K.pineD, s * 0.55, 0.6, 0.53, { seg: 10 })));
      g.add(C(0.07, 0.07, 1.4, K.pineD, 0, 1.25, 0.53, { rz: PI / 2, seg: 10 }));
      g.add(B(0.6, 0.025, 0.12, K.lag, -0.2, 0.04, 0.75, { ry: 0.4, rz: 0.08 }));
      g.add(B(0.5, 0.025, 0.1, K.lag, 0.3, 0.0125, 0.92, { ry: -0.7 }));
      g.add(C(0.07, 0.07, 0.5, 0xffffff, 0.32, 0.07, 0.62, { rz: PI / 2, ry: 0.2, mat: weaveMat('mushiro', '#8f7a50', '#5a4a2c'), seg: 14 }));
      g.add(S(0.55, 0.9, tex('drag-marks', 128, 256, (x, w, h) => {
        x.fillStyle = '#25221e'; x.fillRect(0, 0, w, h);
        speck(x, w, h, 160, '#141210', 3, 2, 0.2, 0.5);
        [38, 88].forEach((cx) => { const g2 = x.createLinearGradient(cx - 12, 0, cx + 12, 0); g2.addColorStop(0, 'rgba(70,64,56,0)'); g2.addColorStop(0.5, 'rgba(70,64,56,.7)'); g2.addColorStop(1, 'rgba(70,64,56,0)'); x.fillStyle = g2; x.fillRect(cx - 12, 0, 24, h); });
      }), -0.05, 0.003, 1.0, { rx: -PI / 2 }));
      return g;
    },
  });

  R('latrine', {
    name: '갱내 변소', room: '5 물 마시는 곳·작은 광장', kind: 'floor', size: [1.16, 1.3, 1.06],
    desc: '3절 ‘광장에는 거친 변소도 있었다’. 판자로 세 면을 막은 칸(1.1×1.0m, 높이 1.25m), 앞은 막대에 건 거적 한 장, 안에 똥통 위 널 상자와 뚜껑, 물통(고증 추정, 화면에서는 장소 표지로만 쓴다).',
    build: () => {
      const g = grp(), bm = boardMat('boards-latrine', '#5a4630', 6);
      [-1, 1].forEach((s) => g.add(B(0.03, 1.25, 1.0, 0xffffff, s * 0.55, 0.625, 0, { mat: bm })));
      g.add(B(1.13, 1.25, 0.03, 0xffffff, 0, 0.625, -0.5, { mat: bm }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.06, 1.3, 0.06, K.pineD, sx * 0.55, 0.65, sz * 0.5)));
      g.add(B(0.6, 0.38, 0.5, K.pineD, 0, 0.19, -0.2));
      g.add(B(0.62, 0.03, 0.52, K.pine, 0, 0.395, -0.2));
      g.add(C(0.09, 0.09, 0.005, 0x0a0908, 0, 0.412, -0.22, { ink: false, seg: 16 }));
      g.add(B(0.3, 0.02, 0.26, K.pine, 0.12, 0.42, -0.06, { ry: 0.3 }));
      g.add(C(0.015, 0.015, 1.13, K.pineD, 0, 1.25, 0.5, { rz: PI / 2, seg: 8 }));
      g.add(B(0.55, 0.9, 0.01, 0xffffff, -0.27, 0.8, 0.515, { mat: weaveMat('mushiro', '#8f7a50', '#5a4a2c') }));
      g.add(C(0.12, 0.1, 0.22, K.pineD, 0.38, 0.11, 0.25, { seg: 14 }));
      [0.05, 0.17].forEach((y) => g.add(torus(0.113 - y * 0.08, 0.006, K.ironD, 0.38, y, 0.25, { rx: PI / 2 })));
      return g;
    },
  });

  // ======================================================================
  // 4 갱내 광장 사무소(대기실·심문실·전화실·구호실)
  // ======================================================================
  R('office-desk', {
    name: '계장의 사무 책상(양수 책상)', room: '4 사무소 심문실', kind: 'floor', size: [1.2, 0.81, 0.7],
    desc: '쇼와 초기 관청·회사식 양수 책상(1.2×0.7m, 높이 0.74m, 고증 추정). 니스 칠한 나무, 서랍 일곱 개와 놋쇠 손잡이, 녹색 펠트 압지대, 서류, 잉크스탠드, 다섯알 주판 — 1절 계장이 발화 뒤 20분 동안 멈춘 탄차와 곡괭이를 놓은 인원을 ‘가장 먼저 계산한’ 책상.',
    build: () => {
      const g = grp(), v = K.varnish, vd = 0x553620, top = 0.74;
      g.add(B(1.2, 0.035, 0.7, v, 0, 0.7225, 0));
      [-1, 1].forEach((s) => {
        g.add(B(0.38, 0.62, 0.64, vd, s * 0.39, 0.37, 0));
        g.add(B(0.38, 0.06, 0.62, 0x2e2016, s * 0.39, 0.03, 0));
        [0.19, 0.39, 0.585].forEach((y) => { g.add(B(0.34, 0.18, 0.012, v, s * 0.39, y, 0.326)); g.add(B(0.07, 0.015, 0.02, K.brass, s * 0.39, y + 0.02, 0.34, { t: 0.003 })); });
      });
      g.add(B(0.4, 0.08, 0.012, v, 0, 0.66, 0.326)); g.add(B(0.06, 0.015, 0.02, K.brass, 0, 0.665, 0.34, { t: 0.003 }));
      g.add(B(0.4, 0.42, 0.015, vd, 0, 0.47, -0.3));
      g.add(B(0.5, 0.006, 0.36, 0x2f4a3c, -0.15, top + 0.003, 0.08, { t: 0.002 }));
      g.add(S(0.21, 0.29, T.paper('table'), -0.15, top + 0.0075, 0.08, { rx: -PI / 2, rz: 0.1 }));
      g.add(S(0.21, 0.29, T.paper('text'), -0.42, top + 0.004, -0.12, { rx: -PI / 2, rz: -0.25 }));
      g.add(B(0.2, 0.025, 0.1, v, 0.38, top + 0.0125, -0.2));
      [0.33, 0.43].forEach((x) => g.add(C(0.022, 0.025, 0.05, 0x1e2a3a, x, top + 0.05, -0.2, { seg: 12 })));
      g.add(C(0.004, 0.004, 0.16, 0x1a1a1a, 0.38, top + 0.03, -0.14, { rz: PI / 2, ry: 0.2, seg: 6 }));
      g.add(abacus(0.32, top, 0.14));
      return at(g, 0.1, top + 0.01, 0.15);
    },
  });

  R('gata-chair', {
    name: '삐걱이는 의자', room: '4 사무소 심문실', kind: 'floor', size: [0.42, 0.91, 0.46],
    desc: '2절 ‘옆방으로 돌아와 그곳의 삐걱이는 의자에 앉아 자리를 잡았다’. 1930년대 일본 사무실에 흔하던 곡목 의자(고증 추정): 둥근 좌판, 다리 고리, 뒷다리가 그대로 굽어 오른 등받이 고리와 안쪽 살. 한쪽 다리가 짧아 살짝 기울어 있다.',
    build: () => {
      const g = grp(), c = grp(), w = 0x5a3a22; g.add(c);
      c.add(C(0.21, 0.21, 0.035, w, 0, 0.45, 0, { seg: 24 }));
      c.add(torus(0.19, 0.012, w, 0, 0.42, 0, { rx: PI / 2 }));
      c.add(torus(0.17, 0.009, w, 0, 0.2, 0, { rx: PI / 2 }));
      [-1, 1].forEach((s) => c.add(C(0.014, 0.018, 0.44, w, s * 0.15, 0.22, 0.13, { rz: s * 0.06, rx: -0.06, seg: 8 })));
      [-1, 1].forEach((s) => c.add(tube([[s * 0.15, 0.0, -0.15], [s * 0.15, 0.45, -0.16], [s * 0.15, 0.62, -0.2], [s * 0.15, 0.74, -0.23]], 0.016, w, { ts: 24, rs: 8 })));
      c.add(torus(0.15, 0.015, w, 0, 0.74, -0.23, { arc: PI }));
      c.add(torus(0.09, 0.01, w, 0, 0.5, -0.2, { arc: PI }));
      c.rotation.z = 0.02;
      return g;
    },
  });

  R('bench', {
    name: '대기실 긴 의자', room: '4 사무소 대기실', kind: 'floor', size: [1.8, 0.84, 0.34],
    desc: '2절 용의자 넷이 순사와 반장 셋의 감시를 받으며 앉아 있던 대기실의 등받이 긴 의자(1.8m, 고증 추정). 삼나무 좌판, 다리 넷과 가로대, 등받이 가로대 둘. 닳아서 모서리가 거뭇하다.',
    build: () => {
      const g = grp();
      g.add(B(1.8, 0.04, 0.34, K.cedar, 0, 0.42, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, 0.4, 0.05, K.cedarD, sx * 0.8, 0.2, sz * 0.13)));
      [-1, 1].forEach((sz) => g.add(B(1.6, 0.04, 0.03, K.cedarD, 0, 0.12, sz * 0.13)));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.42, 0.04, K.cedarD, s * 0.8, 0.63, -0.15)));
      [0.62, 0.78].forEach((y) => g.add(B(1.7, 0.08, 0.025, K.cedar, 0, y, -0.16)));
      g.add(B(1.6, 0.003, 0.2, 0x3a2a1c, 0, 0.4415, 0.02, { ink: false }));
      return g;
    },
  });

  R('glass-partition', {
    name: '유리문 달린 판자벽', room: '4 사무소(광장 쪽 벽·방 사이)', kind: 'wall', size: [2.7, 2.6, 0.1],
    desc: '2절 ‘유리문을 홱 열고 아사카와 감독이 뛰어 들어왔다’, 오시나가 기대던 ‘판자벽’. 아래는 판자벽, 위는 유리창, 가운데 간유리 문(0.86×1.95m) — 전쟁 전 관행대로 오른쪽부터 ‘사무소’라고 금박 글씨(왼쪽부터 읽으면 ‘소무사’), 문 위 채광 유리, 놋쇠 손잡이. 상태: o.open 이면 문이 방 안쪽(+z)으로 열림.',
    build: (o = {}) => {
      const g = grp(), v = K.varnish, bm = boardMat('boards-office', '#7a5434', 10), H = 2.6;
      const sec = (x0, x1) => {
        const w = x1 - x0, cx = (x0 + x1) / 2;
        g.add(B(w, 0.9, 0.04, 0xffffff, cx, 0.45, 0.03, { mat: bm }));
        g.add(B(w, 0.06, 0.06, v, cx, 0.93, 0.03));
        g.add(B(w, 0.6, 0.04, 0xffffff, cx, 2.3, 0.03, { mat: bm }));
        g.add(B(w, 0.06, 0.06, v, cx, 1.97, 0.03));
        g.add(B(w - 0.04, 1.0, 0.004, 0, cx, 1.45, 0.03, { mat: gmat(0xc3d0cc, 0.3), ink: false }));
        g.add(B(0.03, 1.0, 0.035, v, cx, 1.45, 0.03));
        g.add(B(w, 0.03, 0.035, v, cx, 1.45, 0.03));
      };
      sec(-1.35, -0.5); sec(0.5, 1.35);
      [-0.47, 0.47, -1.32, 1.32].forEach((x) => g.add(B(0.06, H, 0.07, v, x, H / 2, 0.035)));
      g.add(B(0.88, 0.06, 0.07, v, 0, 1.98, 0.035));
      g.add(B(0.84, 0.56, 0.004, 0, 0, 2.28, 0.03, { mat: gmat(0xc3d0cc, 0.3), ink: false }));
      const door = new THREE.Group(); door.position.set(-0.44, 0, 0.035); door.rotation.y = o.open ? -1.2 : 0; g.add(door);
      [0.035, 0.845].forEach((x) => door.add(B(0.07, 1.94, 0.04, v, x, 0.97, 0)));
      [[1.905, 0.07], [0.9, 0.1], [0.075, 0.15]].forEach(([y, h]) => door.add(B(0.74, h, 0.04, v, 0.44, y, 0)));
      door.add(B(0.74, 0.7, 0.02, 0xffffff, 0.44, 0.5, 0, { mat: bm }));
      door.add(B(0.74, 0.92, 0.005, 0, 0.44, 1.41, 0, { mat: tmat('door-glass', 256, 320, (x, w, h) => {
        x.fillStyle = '#c9d2cf'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#ffffff', 2, 5, 0.05, 0.2);
        x.fillStyle = '#9a7a2a'; x.font = `bold 52px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('소무사', w / 2, h * 0.32);
        x.strokeStyle = '#9a7a2a'; x.lineWidth = 3; x.strokeRect(36, h * 0.32 - 40, w - 72, 80);
      }, { transparent: true, opacity: 0.82 }), ink: false }));
      door.add(T.ball(0.028, K.brass, 0.78, 1.0, 0.04, { t: 0.004 }));
      [0.3, 1.65].forEach((y) => door.add(C(0.012, 0.012, 0.1, K.brassD, -0.005, y, 0.0, { seg: 8 })));
      return g;
    },
  });

  R('magneto-phone', {
    name: '자석식 벽걸이 전화기', room: '4 전화실', kind: 'wall', size: [0.36, 0.74, 0.16],
    desc: '전화실에서 다테야마갱·삿포로 본사, 그리고 기쿠치가 오타루 거래소에 장거리 전화를 건다(4~6절). 쇼와 초기 탄광의 자석식 벽걸이 전화기(고증 추정): 나무 상자, 위에 종 두 개, 가운데 나팔꼴 송화기, 왼쪽 갈고리에 걸린 수화기와 끈, 오른쪽 발전기 손잡이(돌려서 교환을 부른다), 필기대, 아래 전지함, 회선 명판. 상태: o.label(명판 글자, 기본 \'갱외선\').',
    build: (o = {}) => {
      const g = grp(), w = 0x4a2e1a, label = o.label || '갱외선';
      g.add(B(0.26, 0.74, 0.02, w, 0, 1.42, 0.01));
      g.add(B(0.22, 0.15, 0.1, w, 0, 1.68, 0.07));
      [-1, 1].forEach((s) => g.add(lathe([[0.04, 0], [0.038, 0.01], [0.025, 0.025], [0, 0.03]], 0xb8b4aa, s * 0.05, 1.68, 0.12, { rx: PI / 2, seg: 18, t: 0.003 })));
      g.add(B(0.2, 0.3, 0.13, w, 0, 1.31, 0.085));
      g.add(B(0.24, 0.02, 0.14, w, 0, 1.47, 0.09));
      g.add(B(0.03, 0.03, 0.08, 0x1d1d1d, 0, 1.56, 0.06));
      g.add(lathe([[0.02, 0], [0.025, 0.02], [0.04, 0.045], [0.042, 0.05]], 0x1d1d1d, 0, 1.56, 0.1, { rx: PI / 2, t: 0.003 }));
      g.add(B(0.03, 0.012, 0.04, 0x8a8a86, -0.14, 1.6, 0.06));
      g.add(C(0.016, 0.016, 0.16, 0x1d1d1d, -0.155, 1.53, 0.08, { seg: 12 }));
      g.add(C(0.028, 0.022, 0.04, 0x1d1d1d, -0.155, 1.44, 0.08, { seg: 14 }));
      g.add(tube([[-0.155, 1.6, 0.08], [-0.17, 1.42, 0.12], [-0.11, 1.36, 0.14]], 0.004, 0x5a3a2a, { ink: false }));
      g.add(C(0.012, 0.012, 0.04, K.steel, 0.12, 1.66, 0.07, { rz: PI / 2 }));
      g.add(B(0.012, 0.09, 0.012, K.steel, 0.145, 1.63, 0.07));
      g.add(C(0.012, 0.012, 0.04, 0x1d1d1d, 0.16, 1.59, 0.07, { rz: PI / 2 }));
      g.add(S(0.12, 0.04, signTex('phone-' + label, label, { fs: 36, bg: '#c8b98a', fg: '#2a2015' }), 0, 1.22, 0.152));
      return g;
    },
  });

  R('alibi-board', {
    name: '사무소 흑판(출탄 성적과 알리바이 시간표)', room: '4 사무소 심문실', kind: 'wall', size: [1.86, 1.06, 0.09],
    desc: '왼쪽은 편반별 출탄 성적표와 ‘올여름까지 10만 톤’(1절 ‘이번 여름까지 10만 톤 출탄’), 오른쪽은 계장이 분필로 적어 가는 시간표(게임 장치): ‘10시경 발화’ ‘10시 20분~10시 반 이와타로·오시나 출갱’ ‘10시 30분 도포 완료 마루야마 기사 생존’ ‘마루야마 기사 ?’ ‘후루이 공수 ?’. 시각은 모두 원작(1·2절)대로이고 물음표 칸은 플레이어가 채운다. 분필받이에 분필과 지우개. 상태: o.blank 이면 시간표 없이 출탄표만.',
    build: (o = {}) => {
      const g = grp(), y0 = 1.5;
      g.add(B(1.86, 1.06, 0.03, K.varnish, 0, y0, 0.015));
      g.add(B(1.8, 1.0, 0.012, 0xffffff, 0, y0, 0.036, { mat: tmat(o.blank ? 'board-blank' : 'board-alibi', 1024, 568, (x, w, h) => {
        x.fillStyle = '#26302b'; x.fillRect(0, 0, w, h);
        speck(x, w, h, 300, '#9aa39d', 6, 8, 0.02, 0.07);
        x.fillStyle = '#e8e6dc'; x.strokeStyle = 'rgba(232,230,220,.8)'; x.lineWidth = 2;
        x.textAlign = 'left'; x.textBaseline = 'middle';
        x.font = `bold 36px ${FM}`; x.fillText('출탄 성적', 40, 52);
        x.font = `26px ${FM}`;
        [['편반', '예정', '실적'], ['우1', '120', '118'], ['우2', '110', '96'], ['우3', '95', '101'], ['좌', '130', '74']].forEach((r, i) => r.forEach((s, j) => x.fillText(s, 44 + j * 120, 116 + i * 50)));
        for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(36, 140 + i * 50); x.lineTo(400, 140 + i * 50); x.stroke(); }
        x.font = `bold 30px ${FM}`; x.fillText('올여름까지　10만 톤', 44, 420);
        x.beginPath(); x.moveTo(470, 30); x.lineTo(470, h - 30); x.stroke();
        if (!o.blank) {
          x.textAlign = 'center';
          [['4월　일　좌편반 7번 막장', 22], ['10시경　발화', 26], ['10시 20분~10시 반　이와타로·오시나 출갱', 20], ['10시 30분　도포 완료　마루야마 기사 생존', 20], ['마루야마 기사　?', 26], ['후루이 공수　?', 26]].forEach(([s, fs], i) => {
            x.font = `${fs}px ${FM}`; vt(x, s, w - 50 - i * 82, 46, fs, 1.08);
          });
        }
      }) }));
      g.add(B(1.8, 0.03, 0.07, K.varnish, 0, y0 - 0.52, 0.06));
      [[-0.5, 0xeeeeea], [-0.42, 0xeeeeea], [0.3, 0xd9c37a]].forEach(([x, c]) => g.add(C(0.006, 0.006, 0.07, c, x, y0 - 0.497, 0.065, { rz: PI / 2, seg: 6, ink: false })));
      g.add(B(0.12, 0.03, 0.05, 0x3a2a1c, 0.6, y0 - 0.49, 0.065, { t: 0.003 }));
      return g;
    },
  });

  R('mine-map', {
    name: '다키구치갱 갱내도', room: '4 사무소 / 9 광장 펌프장', kind: 'wall', size: [1.24, 0.89, 0.03],
    desc: '1절의 "검은 지하 도시" 구조를 그린 액자 도면(그림은 고증·게임 창작): 두 수직갱과 벽돌 광장, 굵은 수평갱(대로), 좌우로 갈라진 편반(정목 길), 빗살 같은 채탄갱(번지), 좌편반 끝 ‘물 마시는 곳’, 해안선 너머 바다 밑으로 뻗은 갱도(‘바다 밑 반 마일 앞바다’). 누렇게 바랜 종이에 먹선과 색연필. 상태: o.marked 이면 기쿠치가 7번 막장에 빨간 동그라미를 쳐 둔 도면.',
    build: (o = {}) => {
      const g = grp(), y0 = 1.55;
      g.add(B(1.24, 0.89, 0.025, 0x2e2016, 0, y0, 0.0125));
      g.add(B(1.16, 0.81, 0.006, 0xffffff, 0, y0, 0.028, { mat: tmat(o.marked ? 'mine-map-m' : 'mine-map', 1024, 724, (x, w, h) => {
        x.fillStyle = '#e3d6b4'; x.fillRect(0, 0, w, h);
        speck(x, w, h, 160, '#a8946a', 18, 3, 0.03, 0.12);
        x.strokeStyle = '#4a6a9a'; x.lineWidth = 2;
        x.beginPath(); x.moveTo(330, 0); x.bezierCurveTo(300, 200, 400, 380, 350, h); x.stroke();
        for (let i = 0; i < 40; i++) { const yy = i * 19; x.beginPath(); x.moveTo(0, yy); x.lineTo(300 + Math.sin(i) * 20, yy + 40); x.globalAlpha = 0.25; x.stroke(); x.globalAlpha = 1; }
        x.fillStyle = '#3a5a8a'; x.font = `bold 48px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('바다', 130, 120);
        x.font = `18px ${FM}`; vt(x, '해안선', 372, 300, 18);
        x.strokeStyle = '#1d1a16'; x.fillStyle = '#1d1a16'; x.lineWidth = 7;
        x.strokeRect(720, 300, 150, 110); x.font = `20px ${FM}`; x.fillText('광장', 795, 395);
        [[760, 330], [830, 340]].forEach(([cx, cy], i) => { x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.stroke(); x.font = `15px ${FM}`; vt(x, i ? '제2수직갱' : '제1수직갱', cx + (i ? 30 : -30), cy - 20, 15); });
        x.lineWidth = 9; x.beginPath(); x.moveTo(720, 360); x.lineTo(70, 360); x.stroke();
        x.font = `18px ${FM}`; x.fillText('수평갱', 600, 340);
        [[640, -1, '우1편반'], [500, -1, '우2편반'], [250, -1, '우3편반'], [420, 1, '좌편반']].forEach(([px, dir, name]) => {
          x.lineWidth = 6; const len = dir > 0 ? 300 : 260; x.beginPath(); x.moveTo(px, 360); x.lineTo(px, 360 + dir * len); x.stroke();
          x.lineWidth = 3; for (let k = 1; k <= 7; k++) { const yy = 360 + dir * k * (len / 8); [-1, 1].forEach((s) => { x.beginPath(); x.moveTo(px, yy); x.lineTo(px + s * 50, yy); x.stroke(); }); }
          x.font = `16px ${FM}`; vt(x, name, px + 22, dir > 0 ? 380 : 120, 16);
        });
        x.font = `16px ${FM}`; x.fillText('물 마시는 곳', 420, 680); x.beginPath(); x.arc(420, 662, 8, 0, 7); x.stroke();
        x.fillText('7번', 500, 610);
        x.font = `bold 34px ${FM}`; vt(x, '다키구치갱 갱내도', w - 40, 60, 34);
        x.font = `16px ${FM}`; x.fillText('100자', 900, 680); x.lineWidth = 3; x.beginPath(); x.moveTo(860, 665); x.lineTo(940, 665); x.stroke();
        x.fillText('북', 960, 560); x.beginPath(); x.moveTo(960, 640); x.lineTo(960, 580); x.lineTo(950, 600); x.stroke();
        if (o.marked) { x.strokeStyle = '#c0342a'; x.lineWidth = 4; x.beginPath(); x.ellipse(465, 605, 60, 26, 0, 0, 7); x.stroke(); }
      }) }));
      return g;
    },
  });

  R('drafting-table', {
    name: '기사의 제도대와 T자', room: '4 사무소', kind: 'floor', size: [1.24, 1.14, 0.83],
    desc: '1절 광장의 ‘기사의 T자’. 기사들이 통풍·배관 계통도를 그리는 경사 제도대(고증 추정): 버팀다리 두 쌍, 1.2×0.85m 피나무 판, 통풍 계통도 도면, T자와 삼각자, 먹물병과 연필.',
    build: () => {
      const g = grp(), v = K.varnish;
      [-1, 1].forEach((s) => [-1, 1].forEach((k) => g.add(B(0.05, 0.98, 0.05, v, s * 0.5, 0.47, k * 0.3, { rx: k * 0.12 }))));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.05, 0.6, v, s * 0.5, 0.3, 0)));
      g.add(B(1.0, 0.05, 0.04, v, 0, 0.3, 0));
      const top = new THREE.Group(); top.position.set(0, 0.98, 0); top.rotation.x = 0.25; g.add(top);
      top.add(B(1.2, 0.03, 0.85, 0xc9b38a, 0, 0, 0));
      top.add(S(0.84, 0.6, tex('vent-drawing', 512, 366, (x, w, h) => {
        x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#1d1a16'; x.lineWidth = 2; x.strokeRect(10, 10, w - 20, h - 20); x.strokeRect(w - 170, h - 70, 160, 60);
        x.font = `16px ${FM}`; x.fillStyle = '#1d1a16'; x.textAlign = 'center'; x.fillText('통풍 계통도', w - 90, h - 45); x.fillText('다키구치갱', w - 90, h - 22);
        x.lineWidth = 3; x.beginPath(); x.moveTo(40, 180); x.lineTo(470, 180); x.stroke();
        x.lineWidth = 1.5; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(80 + i * 70, 180); x.lineTo(80 + i * 70, 60 + (i % 2) * 40); x.stroke(); x.beginPath(); x.arc(80 + i * 70, 180, 5, 0, 7); x.stroke(); }
        x.setLineDash([6, 4]); x.beginPath(); x.moveTo(40, 220); x.lineTo(470, 220); x.stroke(); x.setLineDash([]);
      }), -0.05, 0.017, 0.0, { rx: -PI / 2 }));
      top.add(B(0.04, 0.03, 0.32, v, -0.62, 0.025, 0.05));
      top.add(B(1.0, 0.004, 0.06, 0xd8c69a, -0.11, 0.018, 0.15, { t: 0.002 }));
      const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(0.22, 0); tri.lineTo(0, 0.22); tri.closePath();
      top.add(ext(tri, 0.003, 0x9aa894, 0.15, 0.016, -0.05, { rx: -PI / 2, t: 0.0015 }));
      top.add(C(0.025, 0.028, 0.05, 0x1a1a1a, 0.48, 0.04, -0.3, { seg: 12 }));
      top.add(C(0.004, 0.004, 0.17, 0x2a5a3a, 0.35, 0.02, 0.28, { rz: PI / 2, ry: 0.4, seg: 6 }));
      return g;
    },
  });

  // ---------- 구호실 ----------
  R('cot', {
    name: '구호실 쇠 침대', room: '4 구호실', kind: 'floor', size: [0.79, 0.9, 1.87],
    desc: '2절 미네키치의 아버지가 다리가 풀려 주저앉아 실려 와 간호부를 ‘애먹이던’ 구호실 침대(고증 추정): 흰 칠한 쇠파이프 틀, 철망 바닥, 흰 시트 깐 얇은 요, 메밀껍질 베개, 개어 둔 회색 모포. 3절 검시도 이 방에서 한다.',
    build: () => {
      const g = grp(), ic = 0xd9d6cc, rr = 0.016;
      [-1, 1].forEach((sx) => {
        g.add(C(rr, rr, 0.9, ic, sx * 0.38, 0.45, -0.92, { seg: 10 }));
        g.add(C(rr, rr, 0.65, ic, sx * 0.38, 0.325, 0.92, { seg: 10 }));
        g.add(C(rr, rr, 1.84, ic, sx * 0.38, 0.42, 0, { rx: PI / 2, seg: 10 }));
      });
      g.add(C(rr, rr, 0.78, ic, 0, 0.88, -0.92, { rz: PI / 2, seg: 10 }));
      g.add(C(rr, rr, 0.78, ic, 0, 0.63, 0.92, { rz: PI / 2, seg: 10 }));
      [-0.18, -0.06, 0.06, 0.18].forEach((x) => { g.add(C(0.008, 0.008, 0.42, ic, x, 0.67, -0.92, { seg: 6 })); g.add(C(0.008, 0.008, 0.2, ic, x, 0.53, 0.92, { seg: 6 })); });
      g.add(B(0.74, 0.02, 1.82, 0x8a8a84, 0, 0.42, 0));
      g.add(B(0.74, 0.1, 1.8, 0xe6e2d4, 0, 0.48, 0));
      g.add(lump(0.5, 0.09, 0.28, 0xeeeae0, 0, 0.575, -0.72, 141, { detail: 1, amp: 0.08, edges: false }));
      g.add(B(0.72, 0.06, 0.45, 0x6b6a62, 0, 0.56, 0.6));
      g.add(B(0.722, 0.062, 0.05, 0x3f3e3a, 0, 0.56, 0.48, { ink: false }));
      return g;
    },
  });

  R('stretcher', {
    name: '들것', room: '4 구호실 / 3 방화문 앞', kind: 'floor', size: [0.59, 0.15, 2.2],
    desc: '갱내 사고자 운반용 들것(고증 추정): 떡갈나무 장대 둘(2.2m), 범포 바닥, 쇠 버팀대와 짧은 다리, 검게 손때 탄 손잡이, 묶음 띠. 원작 3절에서는 시신을 탄차에 거적을 깔고 실었다 — 갱도가 탄차 통행에 필요한 만큼만 좁기 때문.',
    build: () => {
      const g = grp();
      [-1, 1].forEach((s) => {
        g.add(C(0.022, 0.022, 2.2, K.pine, s * 0.27, 0.12, 0, { rx: PI / 2, seg: 10 }));
        [-1, 1].forEach((k) => { g.add(B(0.03, 0.1, 0.03, K.ironD, s * 0.27, 0.05, k * 0.8)); g.add(C(0.025, 0.025, 0.14, 0x3a2a1c, s * 0.27, 0.12, k * 1.03, { rx: PI / 2, ink: false, seg: 10 })); });
      });
      g.add(B(0.52, 0.008, 1.8, 0xb7ab8a, 0, 0.115, 0));
      [-1, 1].forEach((k) => g.add(C(0.012, 0.012, 0.58, K.ironD, 0, 0.1, k * 0.92, { rz: PI / 2, seg: 8 })));
      [-0.3, 0.3].forEach((z) => g.add(B(0.56, 0.004, 0.05, 0x5a4a32, 0, 0.122, z, { t: 0.002 })));
      return g;
    },
  });

  function bottle(c, x, y, z, h, op) {
    return lathe([[0, 0], [0.025, 0], [0.027, 0.005], [0.027, h * 0.65], [0.012, h * 0.8], [0.01, h], [0, h]], c, x, y, z, op ? { mat: gmat(c, op), ink: false, seg: 12 } : { t: 0.002, seg: 12 });
  }
  R('medicine-cabinet', {
    name: '구호실 약품장', room: '4 구호실', kind: 'floor', size: [0.94, 1.86, 0.44],
    desc: '구호실의 나무 약품장(고증 추정): 위는 유리문 두 짝과 선반의 약병(갈색·코발트·투명, 흰 연고 단지), 아래는 서랍 넷과 나무 손잡이, 꼭대기에 ‘구급약품’ 판(오른쪽부터 가로쓰기라 왼쪽부터 읽으면 ‘품약급구’). 의사가 검시 준비를 하는 곳(3절).',
    build: () => {
      const g = grp(), v = 0x6a4a2c, W = 0.9, H = 1.75, D = 0.4;
      [-1, 1].forEach((s) => g.add(B(0.025, H - 0.08, D, v, s * (W / 2 - 0.0125), (H - 0.08) / 2 + 0.06, 0)));
      g.add(B(W, 0.06, D, 0x3a2818, 0, 0.03, 0));
      g.add(B(W + 0.04, 0.05, D + 0.03, v, 0, H - 0.025, 0.005));
      g.add(B(W - 0.05, H - 0.1, 0.015, 0x4a3220, 0, H / 2, -D / 2 + 0.0075));
      g.add(B(W - 0.05, 0.02, D - 0.03, v, 0, 0.88, 0));
      [1.15, 1.42].forEach((y) => g.add(B(W - 0.05, 0.015, D - 0.05, v, 0, y, -0.01)));
      const r = rng(55), cols = [0x6a3a12, 0x22357a, 0xcfd8d4, 0x6a3a12, 0xe8e4d8];
      [0.89, 1.158, 1.428].forEach((y, row) => { for (let i = 0; i < 4; i++) { const c = cols[(i + row) % 5]; g.add(bottle(c, -0.3 + i * 0.19 + r() * 0.04, y + 0.005, -0.04 + r() * 0.08, 0.12 + r() * 0.06, c === 0xcfd8d4 ? 0.55 : 0)); } });
      [0.27, 0.66].forEach((y) => [-1, 1].forEach((s) => { g.add(B(0.41, 0.36, 0.015, v, s * 0.215, y, D / 2 - 0.0075)); g.add(T.ball(0.015, 0x3a2818, s * 0.215, y, D / 2 + 0.01, { t: 0.003 })); }));
      [-1, 1].forEach((s) => {
        const cx = s * 0.215;
        [[0.41, 0.04, 0, 1.635], [0.41, 0.04, 0, 0.925]].forEach(([w, h, dx, y]) => g.add(B(w, h, 0.025, v, cx + dx, y, D / 2 - 0.012)));
        [-0.19, 0.19].forEach((dx) => g.add(B(0.035, 0.75, 0.025, v, cx + dx, 1.28, D / 2 - 0.012)));
        g.add(B(0.35, 0.67, 0.004, 0, cx, 1.28, D / 2 - 0.012, { mat: gmat(0xc8d4d0, 0.3), ink: false }));
        g.add(B(0.012, 0.06, 0.02, K.brass, -s * 0.03, 1.28, D / 2 + 0.006, { t: 0.002 }));
      });
      g.add(B(0.46, 0.11, 0.02, v, 0, H + 0.055, 0.1));
      g.add(S(0.42, 0.08, signTex('yakuhin', '품약급구', { fs: 48, bg: '#e8e2d0', fg: '#8a2a1e' }), 0, H + 0.055, 0.111));
      return at(g, 0, 0.9, 0.1);
    },
  });

  R('nurse-log', {
    name: '구호실 일지', room: '4 구호실', kind: 'hand', size: [0.32, 0.02, 0.22],
    desc: '간호부가 적는 수용 기록(게임 창작 장치: 원작은 반장의 증언 ‘아까 제가 그 구호실에 거적을 가지러 갔을 때 겨우 일어나기 시작했다’뿐). 세로쓰기 ‘10시 40분경 좌편반 미네키치 아버지 다리가 풀려 주저앉아 수용 반장 2명 따라옴’, ‘11시 10분경 좌편반 반장 거적 1장 가져감 이때 환자 겨우 일어섬’. 원작의 순서(10시 30분 도포 완료 → 아버지 이송 → 마루야마 피살 → 거적 반출)와 맞춘 시각이다.',
    build: () => {
      const tR = tex('nurse-log-R', 256, 360, (x, w, h) => ledger(x, w, h, [
        [H4('구호실 일지', 24, '#1d1a16', 24)], [H4('4월　일', 24, '#2a2520', 17)],
        [H4('10시 40분경', 24)], [H4('좌편반　미네키치 아버지', 24)], [H4('다리가 풀려 주저앉아 수용', 24)], [H4('반장 2명 따라옴', 24)],
      ], { cw: 34, fs: 18, seed: 44 }));
      const tL = tex('nurse-log-L', 256, 360, (x, w, h) => ledger(x, w, h, [
        [H4('11시 10분경', 24)], [H4('좌편반 반장', 24)], [H4('거적 1장 가져감', 24)], [H4('이때 환자 겨우 일어섬', 24, '#2a2520', 17)], [H4('', 0)], [H4('정오　의사 입갱', 24, '#2a2520', 17)],
      ], { cw: 34, fs: 18, seed: 45 }));
      return openBook(0.15, 0.21, tR, tL, 0x4a3a2a);
    },
  });

  // ======================================================================
  // 9 광장 펌프장(탈출)
  // ======================================================================
  const gaugeTex = (key, label, hot) => tex('gauge-' + key, 128, 128, (x, w, h) => {
    x.fillStyle = '#efeae0'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill();
    x.strokeStyle = '#1d1a16'; x.lineWidth = 2;
    for (let i = 0; i <= 10; i++) { const a = -2.4 + i * 0.48; x.beginPath(); x.moveTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44); x.lineTo(64 + Math.cos(a) * 54, 64 + Math.sin(a) * 54); x.stroke(); }
    x.strokeStyle = '#b8342a'; x.lineWidth = 5; x.beginPath(); x.arc(64, 64, 50, 1.8, 2.4); x.stroke();
    x.fillStyle = '#1d1a16'; x.font = `16px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, 64, 92);
    const a = hot ? 2.1 : -0.9; x.strokeStyle = '#111'; x.lineWidth = 3; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); x.stroke();
  });
  R('turbine-pump', {
    name: '다단식 터빈 펌프(배수)', room: '9 광장 펌프장', kind: 'floor', size: [3, 1.68, 0.85],
    desc: '6절 결말 ‘달아오른 네 대의 다단식 터빈 펌프를 비웃듯’ 흙탕물이 넘친다. 1930년대 갱내 배수용 다단 원심(터빈) 펌프 한 대(고증 추정, 네 대를 나란히 둔다): 콘크리트 기초(3.0×0.85m), 냉각 리브 달린 녹회색 전동기와 단자함·전선관, 커플링과 덮개, 다섯 단으로 볼트 조인 펌프 몸통, 흡입관, 위로 선 토출관과 빨간 핸들 사절변, 압력계. 상태: o.hot 이면 달아올라 칠이 거뭇붉게 변하고 압력계 바늘이 빨간 눈금에 닿는다.',
    build: (o = {}) => {
      const g = grp(), hot = !!o.hot, y = 0.3, mc = K.pumpG, pc = hot ? 0x6a4a3c : K.castG, my = 0.67;
      g.add(B(3.0, 0.3, 0.85, 0xffffff, 0, 0.15, 0, { mat: concMat('conc-bed', '#6a675f') }));
      const mx = -0.85;
      g.add(C(0.32, 0.32, 0.8, mc, mx, my, 0, { rz: PI / 2, seg: 24 }));
      [-1, 1].forEach((s) => g.add(C(0.27, 0.3, 0.1, mc, mx + s * 0.45, my, 0, { rz: -s * PI / 2, seg: 24 })));
      for (let i = 0; i < 7; i++) g.add(C(0.335, 0.335, 0.02, mc, mx - 0.33 + i * 0.11, my, 0, { rz: PI / 2, seg: 24, ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.12, 0.08, 0.6, mc, mx + s * 0.28, y + 0.04, 0)));
      g.add(B(0.18, 0.14, 0.2, mc, mx, my + 0.36, 0));
      g.add(tube([[mx, my + 0.43, 0], [mx, my + 0.6, -0.1], [mx - 0.2, my + 0.72, -0.38]], 0.02, 0x1d1d1d, { ink: false }));
      g.add(S(0.14, 0.07, signTex('motor-plate', '3상 유도 전동기', { fs: 20, w: 194, h: 58, bg: '#b8954e', fg: '#2a2015' }), mx + 0.05, my + 0.05, 0.338));
      g.add(C(0.04, 0.04, 0.5, K.steel, -0.2, my, 0, { rz: PI / 2 }));
      [-0.28, -0.22].forEach((x) => g.add(C(0.14, 0.14, 0.05, K.iron, x, my, 0, { rz: PI / 2, seg: 18 })));
      g.add(M(new THREE.CylinderGeometry(0.19, 0.19, 0.24, 18, 1, true, 0, PI), 0, -0.25, my, 0, { rz: PI / 2, mat: dmat(0x9a7a2a), t: 0.004 }));
      g.add(B(0.18, 0.3, 0.3, pc, -0.08, my - 0.12, 0));
      g.add(C(0.3, 0.3, 0.16, pc, 0.05, my, 0, { rz: PI / 2, seg: 22 }));
      for (let i = 0; i < 5; i++) g.add(C(0.27, 0.27, 0.11, i % 2 ? pc : (hot ? 0x5e4236 : 0x474c50), 0.19 + i * 0.115, my, 0, { rz: PI / 2, seg: 22 }));
      g.add(C(0.3, 0.3, 0.16, pc, 0.85, my, 0, { rz: PI / 2, seg: 22 }));
      g.add(C(0.12, 0.14, 0.14, pc, 1.0, my, 0, { rz: -PI / 2, seg: 16 }));
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; g.add(C(0.014, 0.014, 0.82, K.steelD, 0.45, my + Math.sin(a) * 0.29, Math.cos(a) * 0.29, { rz: PI / 2, seg: 6, ink: false })); }
      [0.05, 0.85].forEach((x) => g.add(B(0.14, my - 0.2 - y, 0.5, pc, x, y + (my - 0.2 - y) / 2, 0)));
      g.add(C(0.12, 0.12, 0.12, pc, 0.05, my, -0.36, { rx: PI / 2 }));
      g.add(C(0.16, 0.16, 0.025, pc, 0.05, my, -0.412, { rx: PI / 2 }));
      g.add(C(0.15, 0.15, 0.03, pc, 0.85, my + 0.31, 0));
      g.add(C(0.1, 0.1, 0.35, pc, 0.85, my + 0.48, 0));
      g.add(B(0.26, 0.2, 0.22, pc, 0.85, my + 0.73, 0));
      g.add(C(0.02, 0.02, 0.18, K.steel, 0.85, my + 0.92, 0));
      g.add(torus(0.12, 0.012, 0xa33a2c, 0.85, my + 0.98, 0, { rx: PI / 2 }));
      g.add(C(0.006, 0.006, 0.12, K.brass, 0.95, my + 0.5, 0, { rz: PI / 2 }));
      g.add(C(0.06, 0.06, 0.03, K.brass, 1.03, my + 0.5, 0, { rx: PI / 2 }));
      g.add(S(0.1, 0.1, gaugeTex(hot ? 'p-hot' : 'p', '압력', hot), 1.03, my + 0.5, 0.016));
      return g;
    },
  });

  R('pump-panel', {
    name: '배수 펌프 배전반', room: '9 광장 펌프장', kind: 'wall', size: [1.1, 1.6, 0.14],
    desc: '펌프 네 대를 돌리는 점판암 배전반(고증 추정): ‘배수 펌프’ 명판(오른쪽부터 가로쓰기라 왼쪽부터 읽으면 ‘프펌 수배’), ‘1호’~‘4호’ 전류계(명판도 오른쪽부터 ‘호1’~‘호4’)와 나이프 스위치, 집수정 수위계(유리관과 놋쇠 눈금, ‘수위’). 결말에서 수위가 눈금 끝까지 오르는 것을 보여 주는 계기. 상태: o.level = 0~1 수위(기본 0.35), o.hot 이면 전류계 바늘이 빨간 눈금.',
    build: (o = {}) => {
      const g = grp(), y0 = 1.35, lvl = o.level != null ? o.level : 0.35;
      g.add(B(1.0, 1.5, 0.04, K.slate, 0, y0, 0.06));
      [-1, 1].forEach((s) => g.add(B(0.05, 1.6, 0.04, K.ironD, s * 0.525, y0, 0.02)));
      g.add(S(0.6, 0.08, signTex('pump-title', '프펌 수배', { fs: 40, bg: '#2b2d2e', fg: '#e8e4d8', border: false }), 0, 2.02, 0.081));
      ['호1', '호2', '호3', '호4'].forEach((nm, i) => {
        const x = -0.36 + i * 0.24;
        g.add(C(0.075, 0.075, 0.04, 0x1a1a1a, x, 1.82, 0.1, { rx: PI / 2, seg: 20 }));
        g.add(S(0.12, 0.12, gaugeTex('a' + (o.hot ? 'h' : ''), '전류', !!o.hot), x, 1.82, 0.121));
        g.add(S(0.12, 0.04, signTex('pno' + i, nm, { fs: 30, bg: '#d8d2c2', fg: '#1d1d1d' }), x, 1.71, 0.081));
        g.add(B(0.12, 0.16, 0.02, 0xe8e2d0, x, 1.45, 0.09));
        [-0.025, 0.025].forEach((dx) => g.add(B(0.012, 0.15, 0.008, 0xb87333, x + dx, 1.47, 0.105, { t: 0.002 })));
        g.add(C(0.012, 0.012, 0.07, 0x1a1a1a, x, 1.56, 0.115, { rz: PI / 2, seg: 8 }));
      });
      g.add(C(0.02, 0.02, 0.52, 0, 0.3, 0.95, 0.11, { mat: gmat(0xd6e2e2, 0.35), ink: false, seg: 12 }));
      g.add(C(0.013, 0.013, 0.5 * lvl, 0x5a4a36, 0.3, 0.7 + 0.25 * lvl, 0.11, { ink: false, seg: 10 }));
      [-1, 1].forEach((s) => g.add(C(0.026, 0.026, 0.03, K.brass, 0.3, 0.95 + s * 0.27, 0.11, { seg: 12 })));
      g.add(B(0.06, 0.52, 0.006, K.brass, 0.38, 0.95, 0.083));
      g.add(S(0.05, 0.5, tex('level-scale', 32, 320, (x, w, h) => { x.fillStyle = '#c9a85a'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2015'; for (let i = 0; i <= 20; i++) x.fillRect(0, 6 + i * 15, i % 5 ? 10 : 22, 2); x.fillStyle = '#b8342a'; x.fillRect(0, 6, w, 24); }), 0.38, 0.95, 0.0865));
      g.add(S(0.06, 0.16, signTex('suii', '수위', { vert: true, fs: 40, bg: '#2b2d2e', fg: '#e8e4d8', border: false }), 0.18, 1.1, 0.081));
      return g;
    },
  });

  R('aux-fan', {
    name: '갱내 보조 통풍기', room: '9 광장 펌프장 / 1 권양장', kind: 'floor', size: [1.38, 1.29, 0.93],
    desc: '1절 광장의 ‘펌프와 통풍기의 끊임없는 신음’, ‘펌프도 송풍기도 한층 섬뜩하게 고요한 채 계속 돌아가’. 광장 옆에 둔 전동 원심 송풍기(고증 추정): 쇠 받침틀, 달팽이꼴 케이싱(지름 0.9m)과 위로 솟은 토출구 플랜지, 철망 씌운 나팔꼴 흡입구, 녹회색 전동기.',
    build: () => {
      const g = grp(), c = 0x4a5450;
      g.add(B(1.2, 0.12, 0.7, K.ironD, 0, 0.06, 0));
      g.add(C(0.45, 0.45, 0.38, c, -0.1, 0.6, 0, { rz: PI / 2, seg: 28 }));
      g.add(B(0.38, 0.62, 0.4, c, -0.1, 0.94, -0.25));
      g.add(B(0.44, 0.04, 0.46, K.ironD, -0.1, 1.27, -0.25));
      g.add(lathe([[0.2, 0], [0.21, 0.05], [0.26, 0.1], [0.3, 0.12]], c, 0.09, 0.6, 0, { rz: -PI / 2, t: 0.004 }));
      g.add(torus(0.28, 0.006, K.ironD, 0.215, 0.6, 0, { ry: PI / 2 }));
      [0, PI / 2].forEach((a) => g.add(B(0.004, 0.56, 0.006, K.ironD, 0.215, 0.6, 0, { rx: a, ink: false })));
      g.add(C(0.2, 0.2, 0.4, K.pumpG, -0.52, 0.5, 0, { rz: PI / 2, seg: 20 }));
      g.add(C(0.17, 0.2, 0.06, K.pumpG, -0.75, 0.5, 0, { rz: PI / 2, seg: 20 }));
      g.add(B(0.36, 0.2, 0.36, K.pumpG, -0.52, 0.22, 0));
      g.add(B(0.12, 0.1, 0.12, K.pumpG, -0.52, 0.74, 0));
      return centerXZ(g);
    },
  });
})();
