// 〈장례 기관차〉 소품 — 원작: とむらい機関車 (大阪圭吉, 1934). 근거: research/originals/15-tomurai.md, design/themes/15-tomurai.md
// 무대: 쇼와 9년(1934) 2월 11일~3월 18일, 東海道線 연선의 가공 도시 H市(H駅 機関庫)와 서쪽 약 6哩의 B町. 액자는 2년 뒤(1936) 3월 18일의 열차 안.
// 원작에 치수가 없는 것은 쇼와 초기 鉄道省 설비와 지방 도시의 실제 모습을 기준으로 정했다(설계서 "고증 추정").
// 수위: 치인 사람·동물과 시신은 소품으로 만들지 않는다(설계서 "수위 처리").
(() => {
  const T = G.Toon;
  const ID = '15-tomurai';
  G.PropLib.theme(ID, { title: '장례 기관차', desc: '쇼와 9년 2~3월, 東海道線 H駅 機関庫. 「葬式機関車」 D50 444호가 일요일 새벽마다 같은 커브에서 돼지를 친다. 범인은 장의사, 이유는 사랑.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(실제 재료 색) ----------
  const K = {
    loco: 0x1d1d1f, loco2: 0x141416, grime: 0x2c2a27, rod: 0x7d7f80, rodD: 0x55585b,
    iron: 0x3a3937, ironD: 0x262524, ironL: 0x5a5856, steel: 0x8a8d90, steelD: 0x5d6064, rust: 0x6d4a33,
    brass: 0xb08d4a, brassD: 0x86693a, copper: 0x9c5a36, glass: 0xc9d6d4, white: 0xe9e6dc, enamel: 0xe8e4d8, enamelG: 0x3e5a4a,
    rail: 0x4b4744, railTop: 0x9a958e, tie: 0x3f3226, tieOld: 0x56473a, ballast: 0x7d776d, ballastD: 0x5f5a52,
    stone: 0x8a857a, stoneD: 0x6f6a60, conc: 0x8f8a80, concD: 0x6e6b64, brick: 0x76402d,
    cedar: 0x7b5a3c, cedarD: 0x5b412b, varnish: 0x6a4529, varnishD: 0x4e321d, plain: 0xc9ad84, hinoki: 0xd9c7a5, darkWood: 0x3b2c20, boardG: 0x6e6a60,
    paper: 0xece6d6, paperY: 0xe2d6b8, kraft: 0xb89b6e, shoji: 0xefe9d8,
    straw: 0xc9b37a, strawD: 0xa08c5a, tapeG: 0x4f7a4a, flowerW: 0xeeeadf,
    pineBark: 0x4a4038, pineBarkR: 0x9a5a3a, needle: 0x2f4a2e, needle2: 0x3d5a36, earth: 0x4e4234, mud: 0x3e3428,
    moquette: 0x3d5a6a, cream: 0xe6dcc0, navy: 0x1f2330, indigo: 0x2c3a5a, tin: 0x8a8476, coal: 0x17161a, coal2: 0x222127,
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
  const ext = (shape, depth, c, x, y, z, o = {}) => M(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: o.cs || 10 }), c, x, y, z, Object.assign({ edges: true }, o));
  // 울퉁불퉁한 덩어리(석탄·흙·짚 더미). 크기(sx,sy,sz)를 정확히 맞춘다.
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
    Object.assign({ edges: Math.min(sx, sy, sz) > 0.12, t: tk(sx, sy, sz) * 0.7 }, o));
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
  // 바닥에 내려놓기(가장 낮은 점을 y=0으로)
  function seat0(g) {
    const bb = bbOf(g);
    g.children.forEach((c) => { c.position.y -= bb.min.y; });
    if (g.userData.itemAt) g.userData.itemAt.y -= bb.min.y;
    return g;
  }
  // ---------- 합친 지오메트리(부품이 많은 레일·침목·바퀴살용). 외곽 껍질 대신 모서리 선만 쓴다 ----------
  const inkLine = new THREE.LineBasicMaterial({ color: T.INK });
  const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s1 = new THREE.Vector3(1, 1, 1);
  function xf(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z); geo.applyMatrix4(_m4.compose(_p, _q, _s1)); return geo; }
  const bg = (w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => xf(new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz);
  const cg = (rt, rb, h, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, seg = 10) => xf(new THREE.CylinderGeometry(rt, rb, h, seg), x, y, z, rx, ry, rz);
  const sg = (r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 8) => { const g = new THREE.SphereGeometry(r, seg, Math.max(4, seg - 2)); g.scale(sx, sy, sz); return xf(g, x, y, z); };
  const tg = (R0, r, x, y, z, rx = 0, ry = 0, rz = 0, arc = PI * 2, ts = 16) => xf(new THREE.TorusGeometry(R0, r, 6, ts, arc), x, y, z, rx, ry, rz);
  function merge(list) {
    const L = list.map((g) => (g.index ? g.toNonIndexed() : g));
    let n = 0; L.forEach((g) => { n += g.attributes.position.count; });
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    let o = 0;
    L.forEach((g) => {
      pos.set(g.attributes.position.array, o * 3);
      if (g.attributes.normal) nor.set(g.attributes.normal.array, o * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count;
    });
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    return out;
  }
  function MG(geos, c, o = {}) {
    if (!geos.length) return new THREE.Group();
    const geo = merge(geos);
    const m = new THREE.Mesh(geo, o.mat || T.mat(c));
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.edges !== false) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, o.angle || 35), inkLine); e.userData.ink = true; m.add(e); }
    return m;
  }
  // xy 평면 안에서 두 점을 잇는 막대(z 고정)
  function rodG(x1, y1, x2, y2, z, w, h) {
    const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1);
    return bg(L, h, w, (x1 + x2) / 2, (y1 + y2) / 2, z, 0, 0, a);
  }
  // xz 평면(바닥) 위에서 두 점을 잇는 막대(y 고정)
  function rodXZ(x1, z1, x2, z2, y, w, h) {
    const L = Math.hypot(x2 - x1, z2 - z1), a = Math.atan2(z2 - z1, x2 - x1);
    return bg(L, h, w, (x1 + x2) / 2, y, (z1 + z2) / 2, 0, -a, 0);
  }

  // ---------- 텍스처 ----------
  const FM = '"Gowun Batang",serif';
  const FG = '"Gowun Dodum",sans-serif';
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  const rep = (t, rx = 1, ry = 1) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
  function vt(x, s, cx, y0, size, gap = 1.12) { for (let i = 0; i < s.length; i++) x.fillText(s[i], cx, y0 + i * size * gap); }
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  // 알아볼 수 없는 세로 글씨(연필·먹 흘림): 기둥 하나를 구불구불한 짧은 획으로 채운다
  function scribbleCol(x, cx, y0, y1, size, col, seed) {
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, size * 0.09);
    for (let y = y0; y < y1 - size * 0.6; y += size * (0.95 + r() * 0.3)) {
      x.beginPath(); x.moveTo(cx - size * 0.35, y + r() * size * 0.3);
      for (let k = 0; k < 3; k++) x.lineTo(cx + (r() - 0.5) * size * 0.8, y + r() * size * 0.8);
      x.stroke();
    }
  }
  // 세로쓰기 글(오른쪽 기둥부터). cols: [문자열 | null(흘림)]
  function vpage(x, w, h, cols, o = {}) {
    const cw = o.cw || 30, fs = o.fs || 20, top = o.top || 24, col = o.col || '#3a3630';
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `${fs}px ${o.font || FM}`;
    cols.forEach((s, i) => {
      const cx = w - (o.right || 22) - cw / 2 - i * cw;
      if (cx < 10) return;
      if (s == null) { scribbleCol(x, cx, top, h - 20, fs, o.scrib || 'rgba(70,66,60,.55)', i * 7 + (o.seed || 1)); return; }
      const parts = Array.isArray(s) ? s : [[s, top]];
      parts.forEach(([t, y0, c2, f2]) => { x.fillStyle = c2 || col; x.font = `${f2 || fs}px ${o.font || FM}`; vt(x, t, cx, y0, f2 || fs, 1.06); });
    });
  }
  // 종이 바탕(바랜 색, 얼룩, 접힌 자국)
  function paperBase(x, w, h, o = {}) {
    x.fillStyle = o.bg || '#ebe3cf'; x.fillRect(0, 0, w, h);
    speck(x, w, h, o.n || 120, o.dirt || '#9c8f74', 2.2, o.seed || 3, 0.04, 0.16);
    (o.folds || []).forEach(([a, b, c, d]) => {
      x.strokeStyle = 'rgba(120,105,80,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(a * w, b * h); x.lineTo(c * w, d * h); x.stroke();
      x.strokeStyle = 'rgba(255,250,235,.4)'; x.lineWidth = 1; x.beginPath(); x.moveTo(a * w + 2, b * h + 2); x.lineTo(c * w + 2, d * h + 2); x.stroke();
    });
    (o.stains || []).forEach(([sx, sy, sr, sc]) => {
      const gr = x.createRadialGradient(sx * w, sy * h, 1, sx * w, sy * h, sr * w);
      gr.addColorStop(0, sc || 'rgba(140,110,60,.35)'); gr.addColorStop(1, 'rgba(140,110,60,0)');
      x.fillStyle = gr; x.beginPath(); x.arc(sx * w, sy * h, sr * w, 0, 7); x.fill();
    });
  }
  // 간판·명판: 가로(전쟁 전 관행대로 오른쪽→왼쪽은 글자를 뒤집어 넘긴다) 또는 세로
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
  const grainMat = (key, base, o = {}) => tmat(key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); const r = rng(key.length * 13 + 5);
    const n = o.planks || 0;
    for (let i = 0; i < 70; i++) {
      x.strokeStyle = `rgba(${r() < 0.5 ? '25,12,4' : '170,120,70'},${0.05 + r() * 0.12})`; x.lineWidth = 1 + r() * 2;
      const yy = r() * h; x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(w * 0.3, yy + (r() - 0.5) * 12, w * 0.6, yy + (r() - 0.5) * 12, w, yy + (r() - 0.5) * 8); x.stroke();
    }
    if (n) { x.fillStyle = 'rgba(15,8,3,.45)'; for (let i = 0; i <= n; i++) x.fillRect(0, i * h / n - 1, w, 2); }
    if (o.dirt) speck(x, w, h, o.dirt, '#1a140e', 2, 9, 0.06, 0.25);
  });
  const stoneMat = (key, base, dark, n = 900) => tmat(key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); const r = rng(n + key.length);
    for (let i = 0; i < n; i++) {
      const v = r(); x.fillStyle = v < 0.3 ? dark : v < 0.6 ? '#a7a196' : v < 0.8 ? '#8b857b' : '#5d584f';
      x.beginPath(); const cx = r() * w, cy = r() * h, s = 2 + r() * 5;
      x.moveTo(cx - s, cy); x.lineTo(cx - s * 0.2, cy - s * 0.8); x.lineTo(cx + s, cy - s * 0.2); x.lineTo(cx + s * 0.4, cy + s * 0.8); x.closePath(); x.fill();
    }
  });

  // ======================================================================
  // 0 열차 객실(액자) — 三等客車 スハ32系(1932~), 3月18日 아침
  // ======================================================================
  const coachWall = () => grainMat('coach-wall', '#6a4529', { dirt: 20 });
  const coachFloor = () => grainMat('coach-floor', '#5a4632', { planks: 6, dirt: 140 });
  const moqMat = () => tmat('moquette', 128, 128, (x, w, h) => {
    x.fillStyle = '#3d5a6a'; x.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) { x.fillStyle = y % 6 ? 'rgba(20,35,45,.25)' : 'rgba(120,150,160,.12)'; x.fillRect(0, y, w, 1); }
    speck(x, w, h, 120, '#1d2a32', 1.5, 4, 0.1, 0.3);
    x.fillStyle = 'rgba(160,150,120,.18)'; x.fillRect(w * 0.3, h * 0.4, w * 0.4, h * 0.3);   // 닳아 바랜 자리
  });
  // The opening takes place on a March morning. Both window rows have one
  // continuous view across five bays. The transom, latch and blind are real
  // geometry in front of it, not painted into each individual window.
  function ruralView(side) {
    const key='coach-morning-'+side;
    return MC[key]||(MC[key]=new THREE.MeshBasicMaterial({map:tex(key,2048,256,(ctx,w,h)=>{
      const r=rng(side>0?19360318:19340211);
      function poly(color,points) {
        ctx.fillStyle=color;ctx.beginPath();
        points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
        ctx.closePath();ctx.fill();
      }
      const sky=ctx.createLinearGradient(0,0,0,h);
      sky.addColorStop(0,'#7e97a1');sky.addColorStop(.42,'#e3cfab');
      sky.addColorStop(.58,'#bdb192');sky.addColorStop(1,'#635336');
      ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
      for(let i=0;i<3;i++){
        const ridge=[[0,h]];
        for(let x=0;x<=w+8;x+=8)ridge.push([x,75+i*23+Math.sin(x*.014+i*2+side)*(18-i*4)+Math.sin(x*.049+side)*5+r()*4]);
        poly(['#959e9b','#747f79','#59685c'][i],ridge.concat([[w,h]]));
      }
      for(let i=0;i<200;i++){
        const x=w*r(),y=138+r()*12,a=4+r()*10,b=10+r()*26;
        poly(i%3?'#4c5c4f':'#40514a',[[x-a,y],[x,y-b],[x+a,y]]);
      }
      for(let i=0;i<17;i++){
        const x=w*r(),y=146+r()*8,b=22+r()*42;
        ctx.fillStyle=i%2?'#baab8b':'#928871';ctx.fillRect(x,y-11,b,12);
        poly('#464b47',[[x-6,y-10],[x+7,y-22],[x+b-8,y-22],[x+b+6,y-10]]);
        ctx.fillStyle='#544635';ctx.fillRect(x+6,y-10,8,10);
        for(let j=20;j<b-8;j+=11)ctx.fillRect(x+j,y-9,6,5);
      }
      for(let i=0;i<4;i++)for(let j=-1;j<13;j++){
        const x=j*190-i*35,y=151+i*25;
        poly(['#938c68','#a89971','#75765b','#c1b79b'][Math.floor(r()*4)],
          [[x,y],[x+190,y],[x+155,y+25],[x-35,y+25]]);
        ctx.fillStyle='rgba(232,223,203,.48)';ctx.fillRect(x,y,188,2.5);
        ctx.fillStyle='rgba(66,58,39,.48)';ctx.fillRect(x,y+2.5,188,2);
      }
      for(let i=0;i<2300;i++){
        ctx.fillStyle=r()<.55?'rgba(245,240,221,.22)':'rgba(65,60,44,.18)';
        ctx.fillRect(r()*w,154+r()*101,r()*25+2,r()*1.3+.3);
      }
      for(let x=92;x<w;x+=509){
        ctx.fillStyle='#594d40';ctx.fillRect(x,20,5,189);ctx.fillRect(x-14,27,33,4);
        ctx.strokeStyle='rgba(49,53,48,.8)';ctx.beginPath();ctx.moveTo(x-508,25);
        ctx.quadraticCurveTo(x-260,79,x+2,25);ctx.stroke();
      }
      const light=ctx.createLinearGradient(0,0,0,h);
      light.addColorStop(0,'rgba(251,237,208,.12)');light.addColorStop(.54,'rgba(245,230,201,.24)');light.addColorStop(1,'rgba(53,39,26,.25)');
      ctx.fillStyle=light;ctx.fillRect(0,0,w,h);
    })}));
  }
  R('coach-bay', {
    name: '3등 객차 객실 한 박스 구간(1.455m)', room: '0 열차 객실(액자) / 終', kind: 'floor', size: [1.455, 2.49, 2.9],
    desc: '원작 A 「こう時候がよくなりますと」 東京의 대학생과 노인이 마주 앉은 열차 칸. 원작은 차종을 적지 않아 1930년대 東海道線의 강제 3등차 スハ32系(1932~)로 정했다(고증 추정). 차체 폭 2.9m·실내 폭 2.7m, 박스 피치 1.455m, 폭 0.6m 좁은 창이 한 박스에 둘(창턱 0.78m, 창 높이 0.75m), 니스 칠한 티크색 판벽, 크림색 둥근 천장(꼭대기 2.45m), 놋쇠 받침의 그물 선반(網棚, 높이 1.85m), 천장 가운데 유리 공 전등. x 방향이 차량 길이 방향이며 여러 개를 이어 칸을 만든다. 상태: o.open 이면 아래 창을 0.3m 들어 올려 연다. o.lit 이면 전등이 켜진다.',
    build: (o = {}) => {
      const g = grp(), L = 1.455, inW = 2.7, wt = 0.1, sill = 0.78, wH = 0.75, top = 2.05, peak = 2.45;
      const wm = coachWall();
      g.add(B(L, 0.04, inW + 2 * wt, 0xffffff, 0, 0.02, 0, { mat: coachFloor() }));
      const frames = [], glassL = [], rackR = [], netL = [], brk = [];
      [-1, 1].forEach((s) => {
        const z = s * (inW / 2 + wt / 2);
        if(Number.isInteger(o.bay)){
          const plane=new THREE.PlaneGeometry(L-.06,wH-.006),uv=plane.attributes.uv;
          for(let i=0;i<uv.count;i++)uv.setX(i,(o.bay+.5-s*(uv.getX(i)-.5)*.959)/5);
          const vista=new THREE.Mesh(plane,ruralView(s));
          vista.rotation.y=s>0?PI:0;
          vista.position.set(0,sill+wH/2,s*1.395);
          vista.userData.noPick=vista.userData.noMeasure=true;
          g.add(vista);
        }
        g.add(B(L, sill, wt, 0xffffff, 0, sill / 2, z, { mat: wm }));
        [[0, 0.128], [-L / 2 + 0.032, 0.064], [L / 2 - 0.032, 0.064]].forEach(([px, pw]) => g.add(B(pw, wH, wt, 0xffffff, px, sill + wH / 2, z, { mat: wm })));
        g.add(B(L, top - sill - wH, wt, 0xffffff, 0, (sill + wH + top) / 2, z, { mat: wm }));
        g.add(B(L, 0.03, 0.07, K.varnishD, 0, sill + 0.015, z - s * 0.08));   // 창턱
        g.add(B(L, 0.04, 0.03, K.varnishD, 0, 0.09, z - s * 0.065, { ink: false }));   // 걸레받이
        [-L / 4, L / 4].forEach((wx) => {
          const lift = o.open ? 0.3 : 0;
          // 위 창(고정)과 아래 창(오르내림): 각각 틀 4개 + 유리
          [[sill + wH * 0.75, z - s * 0.012], [sill + wH * 0.25 + lift, z + s * 0.012]].forEach(([cy, zz]) => {
            const hh = wH / 2;
            frames.push(bg(0.6, 0.03, 0.025, wx, cy + hh / 2 - 0.015, zz), bg(0.6, 0.03, 0.025, wx, cy - hh / 2 + 0.015, zz));
            frames.push(bg(0.03, hh, 0.025, wx - 0.285, cy, zz), bg(0.03, hh, 0.025, wx + 0.285, cy, zz));
            glassL.push(bg(0.54, hh - 0.05, 0.004, wx, cy, zz));
          });
          frames.push(bg(0.07, 0.025, 0.03, wx, sill + wH * 0.5 - 0.12 + lift, z - s * 0.03));   // 창 손잡이
        });
        // 그물 선반(網棚): 놋쇠 받침 둘, 앞뒤 막대, 그물
        const rz0 = z - s * 0.06, rz1 = z - s * 0.36, ry = 1.85;
        [-0.55, 0.55].forEach((bx) => { brk.push(bg(0.02, 0.22, 0.03, bx, ry + 0.06, rz0)); brk.push(bg(0.02, 0.02, 0.32, bx, ry, (rz0 + rz1) / 2)); brk.push(bg(0.02, 0.16, 0.02, bx, ry + 0.06, (rz0 + rz1) / 2, 0.75 * s, 0, 0)); });
        [rz0 + (rz1 - rz0) * 0.15, rz1].forEach((zz) => rackR.push(cg(0.009, 0.009, L, 0, ry, zz, 0, 0, PI / 2, 8)));
        for (let i = 0; i < 9; i++) netL.push(bg(L, 0.004, 0.004, 0, ry - 0.01, rz0 + (rz1 - rz0) * (0.15 + i * 0.105)));
        for (let i = 0; i < 12; i++) netL.push(bg(0.004, 0.004, 0.3, -L / 2 + 0.06 + i * 0.12, ry - 0.01, (rz0 + rz1) / 2 + s * 0.02));
      });
      g.add(MG(frames, K.varnishD));
      g.add(MG(glassL, 0, { mat: gmat(0xcfe0e0, 0.28), edges: false }));
      g.add(MG(brk.filter(Boolean), K.brass));
      g.add(MG(rackR, K.brass, { edges: false }));
      g.add(MG(netL, 0x3b3226, { edges: false }));
      // 둥근 천장: 옆벽 꼭대기(2.05m)에서 가운데 2.45m까지 원호
      const half = inW / 2, rise = peak - top, Rr = (half * half + rise * rise) / (2 * rise), cy0 = peak - Rr, ha = Math.asin(half / Rr);
      const cm = tmat('coach-ceil', 64, 64, (x, w, h) => { x.fillStyle = '#e6dcc0'; x.fillRect(0, 0, w, h); speck(x, w, h, 40, '#8a7f66', 1.5, 2, 0.05, 0.15); });
      const N = 10, da = 2 * ha / N, ceil = [];
      for (let i = 0; i < N; i++) { const a = -ha + (i + 0.5) * da; ceil.push(bg(L, 0.03, 2 * Rr * Math.sin(da / 2) * 1.04, 0, cy0 + (Rr + 0.015) * Math.cos(a), (Rr + 0.015) * Math.sin(a), -a, 0, 0)); }
      g.add(MG(ceil, 0, { mat: cm, angle: 20 }));
      [-1, 1].forEach((s) => g.add(B(L, 0.05, 0.05, K.varnishD, 0, top + 0.01, s * (half - 0.02))));   // 천장 턱 몰딩
      g.add(C(0.07, 0.07, 0.03, K.brass, 0, peak - 0.03, 0));
      g.add(lathe([[0, 0], [0.06, 0.01], [0.085, 0.06], [0.07, 0.11], [0.035, 0.13], [0, 0.13]], o.lit ? 0xfff2cf : 0xe9e4d6, 0, peak - 0.18, 0, { t: 0.004 }));
      if (o.lit) g.add(glowBall(0.04, 0xffe0a6, 0, peak - 0.11, 0));
      return g;
    },
  });

  R('box-seat', {
    name: '3등 마주 보는 좌석(박스석) 한 쌍', room: '0 열차 객실(액자) / 終', kind: 'floor', size: [1.5, 1.02, 0.98],
    desc: '통로 한쪽의 마주 보는 두 사람용 긴 의자 한 쌍(고증 추정: スハ32系 3등석). 좌석 폭 0.96m, 깊이 0.46m, 앉는 높이 0.42m, 청록 모켓 방석과 낡아 바랜 자리, 니스 칠 등널(뒤 박스와 등을 맞댐, 높이 1.02m)과 얇은 등 방석, 통로 쪽 끝의 나무 팔걸이와 무쇠 받침. 노인과 대학생이 마주 앉는다. 앞면(+z)이 통로 쪽, 뒤(−z)가 창 쪽.',
    build: () => {
      const g = grp(), sw = 0.96, mq = moqMat();
      const wood = [], iron = [];
      [-1, 1].forEach((s) => {
        g.add(B(0.46, 0.09, sw, 0xffffff, s * 0.46, 0.375, 0, { mat: mq }));
        g.add(B(0.05, 0.42, 0.9, 0xffffff, s * 0.71, 0.66, 0, { mat: mq, rz: -s * 0.08 }));
        wood.push(bg(0.03, 1.0, sw, s * 0.715, 0.5, 0));                 // 등널(뒤 박스와 공유)
        wood.push(bg(0.05, 0.04, sw + 0.02, s * 0.715, 1.0, 0));          // 갓 막대
        wood.push(bg(0.02, 0.33, sw, s * 0.235, 0.165, 0));               // 앞 챌판
        wood.push(bg(0.47, 0.03, sw, s * 0.47, 0.315, 0));                // 좌판 틀
        wood.push(bg(0.42, 0.035, 0.06, s * 0.47, 0.62, sw / 2 - 0.02));  // 팔걸이
        iron.push(bg(0.03, 0.27, 0.03, s * 0.29, 0.47, sw / 2 - 0.02), bg(0.03, 0.27, 0.03, s * 0.64, 0.47, sw / 2 - 0.02));
        iron.push(bg(0.36, 0.02, 0.02, s * 0.47, 0.33, sw / 2 - 0.02));
      });
      g.add(MG(wood, 0, { mat: coachWall() }));
      g.add(MG(iron, K.ironD));
      return at(g, 0.35, 0.43, 0.1);
    },
  });

  R('old-man-bundle', {
    name: '노인의 보따리(보자기 꾸러미)', room: '0 열차 객실(액자)', kind: 'hand', size: [0.42, 0.2, 0.3],
    desc: '노인이 좌석 옆에 둔 남색 당초무늬 보자기 꾸러미. 원작 A·L 맺음: 노인은 매년 3월 18일 H市 共同墓地에 「或る一人の可哀想な女のために、大変因果な用事で」 간다. 짐의 생김새는 원작에 없어 성묘 차림으로 정했다(게임 창작). 상태: o.open 이면 보자기를 풀어 펼친 모습 — 종이띠 두른 線香 두 다발, 흰 초 두 자루, 성냥갑, 나무 염주(数珠), 과자 상자(供物).',
    build: (o = {}) => {
      const g = grp();
      const fm = tmat('furoshiki', 256, 256, (x, w, h) => {
        x.fillStyle = '#2c3a5a'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(225,228,230,.75)'; x.lineWidth = 3;
        for (let i = 0; i < 9; i++) { const cx = (i % 3) * 90 + 30, cy = ((i / 3) | 0) * 90 + 30; x.beginPath(); x.arc(cx, cy, 18, 0.3, 5.2); x.stroke(); x.beginPath(); x.arc(cx + 14, cy + 10, 8, 2, 7); x.stroke(); x.beginPath(); x.moveTo(cx + 18, cy); x.quadraticCurveTo(cx + 40, cy - 20, cx + 60, cy + 8); x.stroke(); }
        speck(x, w, h, 80, '#0d1424', 2, 6, 0.1, 0.3);
      });
      if (!o.open) {
        g.add(M(lumpGeo(0.42, 0.15, 0.3, 21, 1, 0.12), 0, 0, 0.075, 0, { mat: fm, t: 0.004 }));
        g.add(lump(0.1, 0.05, 0.08, K.indigo, 0, 0.165, 0, 22, { mat: fm, amp: 0.3 }));
        [-1, 1].forEach((s) => g.add(lump(0.11, 0.035, 0.05, K.indigo, s * 0.08, 0.17, 0.01, 23 + s, { mat: fm, rz: s * 0.5 })));
        return g;
      }
      g.add(B(0.46, 0.004, 0.34, 0xffffff, 0, 0.002, 0, { mat: fm, ink: false }));
      const lab = signTex('senko', '선향', { vert: true, fs: 30, bg: '#d8cba8', fg: '#3a2a1c', border: false });
      [[-0.1, -0.06], [-0.1, 0.02]].forEach(([x, z]) => {
        const st = []; for (let i = 0; i < 12; i++) st.push(cg(0.0025, 0.0025, 0.2, x + (i % 6 - 2.5) * 0.006, 0.012 + ((i / 6) | 0) * 0.005, z, 0, 0, PI / 2, 5));
        g.add(MG(st, 0x5a6a3a, { edges: false }));
        g.add(B(0.05, 0.016, 0.04, 0xffffff, x, 0.012, z, { mat: T.mat(0xffffff, { map: lab }), t: 0.002 }));
      });
      [0.06, 0.09].forEach((x) => g.add(C(0.009, 0.009, 0.15, K.white, x, 0.013, -0.08, { rz: PI / 2, seg: 10 })));
      g.add(B(0.056, 0.016, 0.036, 0xb33a2c, 0.15, 0.012, 0.06));
      const beads = []; for (let i = 0; i < 27; i++) { const a = i / 27 * 2 * PI; beads.push(sg(0.007, 0.02 + Math.cos(a) * 0.055, 0.011, 0.07 + Math.sin(a) * 0.045)); }
      g.add(MG(beads, 0x4a2a1a, { edges: false }));
      g.add(B(0.16, 0.05, 0.1, K.paper, 0.12, 0.029, -0.07, { rz: 0 }));
      g.add(B(0.165, 0.008, 0.02, 0x9a3a30, 0.12, 0.053, -0.07, { ink: false }));
      return g;
    },
  });

  // トヨ의 편지: 원작 L 인용만 또렷하게 쓰고 나머지는 흐린 연필 흘림으로 둔다
  const letterTex = (page) => tex('letter-' + page, 360, 500, (x, w, h) => {
    paperBase(x, w, h, { bg: '#e4dcc6', n: 220, seed: 30 + page, folds: [[0, 0.333, 1, 0.333], [0, 0.666, 1, 0.666], [0.5, 0, 0.5, 1]], stains: [[0.2, 0.8, 0.18], [0.75, 0.15, 0.1, 'rgba(100,80,50,.3)']] });
    x.strokeStyle = 'rgba(160,80,70,.35)'; x.lineWidth = 1;
    for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(w - 16 - i * 28, 14); x.lineTo(w - 16 - i * 28, h - 14); x.stroke(); }   // 붉은 괘선 便箋
    const P = {
      1: ['오사센 님께', null, null, 'B읍에 매주 화초를 사러', '갈 때마다 아주 영험한', '신께 기도를 드리고 온', '다고 했어요', null, null, null, null],
      2: ['그 아주 영험한 신께서', '가엾은 저의 소원을 들', '어주셔서, 일요일마다', '당신을 뵐 수 있게 해', '주셨습니다.', null, null, '지난 일요일에는 당신', '이 끝내 오시지 않았', '습니다', null],
      3: [null, null, '부디 그 화환을, 가엾은', '저를 위해 기차에 달아', '주세요.', null, '3월 17일 밤', null, [['짓포샤의 도요가', 160]], null, null],
    }[page];
    vpage(x, w, h, P, { cw: 28, fs: 19, top: 26, right: 16, col: '#4a4640', seed: page * 11 });
  });
  R('toyo-letter', {
    name: '도요의 편지(유서)', room: '0 열차 객실(노인의 품속) / 終', kind: 'hand', size: [0.09, 0.008, 0.205],
    desc: '원작 L. 검시관이 トヨ의 품에서 찾은 「オサ泉」 앞 편지로, 노인은 2년이 지난 지금도 「この穢らしい手紙」라며 품에 지니고 다닌다(A·L). 원작은 봉투를 말하지 않아 낡은 갈색 세로 봉투(9×20.5cm)에 넣어 두었다(게임 창작). 봉투 앞 「オサセン様」, 접힌 자국과 손때. 상태: o.open 이면 봉투에서 꺼낸 붉은 괘선 便箋 석 장을 펼친다 — 원작에 있는 문장(「Ｂ町へ毎シュウ草花を買いに行く度に…」 「日ヨウ日毎に貴男にお眼にかかれる様に…」 「どうぞその花環を、哀れな妾のために汽車へ吊してやって下さい。」 「三月十七日夜」 「十方舎のトヨより」)만 또렷하고, 나머지는 연필 흘림. 엔딩까지 열 수 없는 최종 문서.',
    build: (o = {}) => {
      const g = grp();
      if (!o.open) {
        const et = tex('envelope', 160, 360, (x, w, h) => {
          paperBase(x, w, h, { bg: '#b89b6e', dirt: '#5a4630', n: 260, seed: 41, folds: [[0, 0.5, 1, 0.52], [0.05, 0.28, 0.95, 0.3]], stains: [[0.3, 0.7, 0.3, 'rgba(70,50,30,.35)'], [0.8, 0.2, 0.2, 'rgba(70,50,30,.25)']] });
          x.fillStyle = '#2f2a24'; x.font = `30px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; vt(x, '오사센 님께', w / 2, 80, 30, 1.25);
          x.strokeStyle = 'rgba(60,40,20,.4)'; x.lineWidth = 2; x.strokeRect(8, 8, w - 16, h - 16);
        });
        g.add(B(0.09, 0.005, 0.205, K.kraft, 0, 0.0035, 0, { t: 0.0015 }));
        g.add(S(0.088, 0.203, et, 0, 0.0062, 0, { rx: -PI / 2 }));
        g.add(B(0.088, 0.002, 0.03, 0xa88c60, 0, 0.0065, -0.088, { ink: false, rx: 0.02 }));   // 접어 넣은 덮개
        return g;
      }
      [[-0.13, 0.12], [0, -0.02], [0.13, -0.1]].forEach(([x, rz], i) => {
        g.add(B(0.18, 0.001, 0.25, 0xe4dcc6, x, 0.0006 + i * 0.0012, 0, { ink: false, ry: rz }));
        g.add(S(0.18, 0.25, letterTex(i + 1), x, 0.0014 + i * 0.0012, 0, { rx: -PI / 2, rz }));
      });
      return g;
    },
  });

  R('coach-ticket', {
    name: '3등 승차권(두꺼운 종이 차표)', room: '0 열차 객실(액자)', kind: 'hand', size: [0.0575, 0.0008, 0.03],
    desc: '노인의 승차권. 철도 硬券(에드먼슨식, 57.5×30mm 마분지). 담황색 바탕에 3등을 뜻하는 붉은 띠, 「三等」 「Ｙ驛 から Ｈ驛 ゆき」 「下車前途無效」, 날짜 각인 「11.3.18」(昭和11년 3월 18일), 개찰 가위 자국. 원작은 표를 말하지 않고, 출발역은 정하지 않았다 — 게임 설정으로 화물 열차의 출발지 「Ｙ」를 쓴다(게임 창작). 노인이 H市로 「行く」 사람(이제 H에 살지 않는다)이라는 액자 단서.',
    build: () => {
      const g = grp();
      const t = tex('ticket', 230, 120, (x, w, h) => {
        x.fillStyle = '#e8dcb0'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(120,140,110,.35)'; x.lineWidth = 1; for (let i = -h; i < w; i += 6) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); }   // 지문(地紋)
        x.fillStyle = '#b8473c'; x.fillRect(0, h * 0.72, w, h * 0.12);
        x.fillStyle = '#2a2520'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.font = `bold 26px ${FM}`; x.fillText('Y역 발', w * 0.3, 30); x.fillText('H역 행', w * 0.3, 64);
        x.font = `bold 30px ${FM}`; x.fillText('3등', w * 0.8, 46);
        x.font = `13px ${FM}`; x.fillText('도중 하차 무효', w * 0.3, h * 0.92); x.fillText('당일 한 유효', w * 0.78, h * 0.92);
        x.fillStyle = '#3a3a58'; x.font = `bold 15px ${FG}`; x.fillText('11.3.18', w * 0.8, 74);
        speck(x, w, h, 60, '#6a5a3a', 1.5, 8, 0.05, 0.2);
      });
      g.add(B(0.0575, 0.0006, 0.03, 0xe8dcb0, 0, 0.0003, 0, { ink: false }));
      g.add(S(0.0575, 0.03, t, 0, 0.0008, 0, { rx: -PI / 2 }));
      g.add(B(0.004, 0.0009, 0.005, 0x2a2520, 0.027, 0.0004, -0.006, { ink: false }));   // 개찰 가위 자국
      return g;
    },
  });

  R('ekiben-set', {
    name: '기차 질주전자와 역 도시락', room: '0 열차 객실(액자)', kind: 'hand', size: [0.32, 0.12, 0.13],
    desc: '창가에 놓인 기차 차(お茶) 질주전자와 역 도시락(고증 추정: 1930년대 역 구내에서 팔던 갈색 유약 汽車土瓶 — 뚜껑이 작은 찻잔을 겸한다 — 과 経木 도시락 상자에 「御辨當」 포장지와 끈, 나무젓가락). 노인이 학생에게 말을 거는 날 풀린 봄날 아침의 분위기 소품.',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.034, 0], [0.042, 0.02], [0.044, 0.045], [0.036, 0.07], [0.02, 0.078], [0, 0.078]], 0x6a3f22, -0.08, 0, 0, { t: 0.003 }));
      g.add(lathe([[0, 0], [0.022, 0], [0.024, 0.02], [0.019, 0.024], [0, 0.024]], 0x7a4f2a, -0.08, 0.078, 0, { t: 0.002 }));
      g.add(tube([[-0.04, 0.04, 0.005], [-0.02, 0.06, 0.008], [-0.012, 0.07, 0.01]], 0.007, 0x6a3f22));
      g.add(tube([[-0.118, 0.07, 0], [-0.1, 0.115, 0], [-0.06, 0.115, 0], [-0.042, 0.07, 0]], 0.0015, K.steelD, { ts: 24 }));
      const lb = tex('bento', 200, 150, (x, w, h) => {
        x.fillStyle = '#e9e0c6'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#8a3a2a'; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16);
        x.fillStyle = '#8a3a2a'; x.font = `bold 34px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; vt(x, '도시락', w / 2, 34, 34, 1.1);
        x.font = `12px ${FM}`; x.fillText('H역 구내', w * 0.82, h * 0.85);
      });
      g.add(B(0.15, 0.045, 0.11, 0xcdb88a, 0.07, 0.0225, 0));
      g.add(S(0.15, 0.11, lb, 0.07, 0.0455, 0, { rx: -PI / 2 }));
      g.add(B(0.152, 0.047, 0.006, 0x8a7a5a, 0.07, 0.0235, 0.0, { ink: false }));
      g.add(B(0.006, 0.047, 0.112, 0x8a7a5a, 0.07, 0.0235, 0, { ink: false }));
      [0.004, -0.004].forEach((dz) => g.add(B(0.2, 0.005, 0.005, 0xd9c49a, 0.1, 0.049, 0.06 + dz, { ry: 0.12, t: 0.001 })));
      return g;
    },
  });

  // ======================================================================
  // 1 H駅 화물 홈과 444호 운전실(2월 11일 05:30)
  // ======================================================================
  // 궤도 단면 상수(1067mm 궤간, 50kgPS 레일, 並枕木 — 고증 추정). 선로 소품 위의 차량은 y를 RT 올린다.
  const RT = 0.424, RB = 0.28, RZ = 0.5335 + 0.0335;   // 레일 윗면, 레일 밑면, 레일 중심 z
  const plateTex = (key, text, o = {}) => tex('plate-' + key, o.w || 512, o.h || 120, (x, w, h) => {
    x.fillStyle = o.bg || '#141414'; x.fillRect(0, 0, w, h);
    speck(x, w, h, 120, '#3a3a3a', 2, key.length, 0.1, 0.3);
    x.strokeStyle = o.fg || '#c8a85a'; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = o.fg || '#c8a85a'; x.font = `bold ${o.fs || 78}px ${FG}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, w / 2, h / 2 + 4);
    if (o.grime !== false) speck(x, w, h, 90, '#0b0b0b', 4, 7, 0.15, 0.4);
  });
  const kawasakiTex = () => tex('kawasaki', 300, 160, (x, w, h) => {
    x.fillStyle = '#9a7a3c'; x.beginPath(); x.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 2, 0, 0, 7); x.fill();
    x.fillStyle = '#1c1a16'; x.beginPath(); x.ellipse(w / 2, h / 2, w / 2 - 14, h / 2 - 14, 0, 0, 7); x.fill();
    x.fillStyle = '#c8a85a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 26px ${FM}`; x.fillText('가와사키 조선소', w / 2, 46); x.font = `22px ${FM}`; x.fillText('효고 공장', w / 2, 80); x.fillText('다이쇼 12년 제조', w / 2, 112);
    speck(x, w, h, 60, '#000', 3, 5, 0.2, 0.4);
  });
  // 바퀴: 타이어(외곽선)만 따로, 바퀴 몸·바퀴살·균형추는 합친다. 축은 z, 바깥면은 s 방향.
  function wheelParts(dark, x, y, z, s, r, spokes, crankA, cw) {
    dark.push(cg(r * 0.87, r * 0.87, 0.05, x, y, z - s * 0.02, PI / 2, 0, 0, 24));
    dark.push(cg(r * 0.24, r * 0.27, 0.16, x, y, z + s * 0.02, PI / 2, 0, 0, 14));
    for (let k = 0; k < spokes; k++) { const a = k * 2 * PI / spokes; dark.push(bg(0.045, r * 0.64, 0.05, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, z + s * 0.03, 0, 0, a - PI / 2)); }
    if (cw) { const ac = crankA + PI, ts = ac + PI / 2 - 0.85; dark.push(xf(new THREE.CylinderGeometry(r * 0.84, r * 0.84, 0.07, 10, 1, false, ts, 1.7), x, y, z + s * 0.04, PI / 2, 0, 0)); }
  }
  R('d50-loco', {
    name: 'D50형 444호 증기 기관차(본체)', room: '1 화물 홈 / 2 機関庫 / 6 松林(지나감) / 12 陸橋', kind: 'floor', size: [12.3, 3.98, 2.8],
    desc: '「葬式機関車」 D50・444号. 원작 B: 「黒々と燻けた、古い、大きな姿体」, 「碾臼の様に頑固で逞しい四対の聯結主働輪」, 「妊婦のオナカみたいな太った鑵」, 「茶釜の様な煙突」, 「福助頭の様な蒸汽貯蔵鑵(ドオム)」, 大正12년 川崎 제작, 東海道線 화물용. 1D1(미카도) 화물 기관차: 동륜 지름 1,400mm 넷, 선륜·종륜 860mm, 보일러 중심 높이 2.65m, 최대 높이 3.98m, 폭 2.8m, 본체 길이 12.3m(炭水車 제외), 궤간 1,067mm — 치수는 실제 D50형 기준(고증 추정. 실제 D50은 380호까지라 444호는 원작의 가공 번호). 짧고 굵은 굴뚝, 모래 돔과 증기 돔, 전조등과 터빈 발전기, 기적, 안전판, 실린더와 크로스헤드·주연봉·연결봉·발셰르트 밸브 기어(좌우 크랭크 90° 차), 공기 압축기와 원공기통, 전부 배장기와 자동 연결기, 열린 운전실(옆 출입구, 鉄梯子 タラップ 세 단, 손잡이, 앞창, 지붕 환기창, 기관수석·조수석, 천장의 화환 거는 막대). 번호판 「D50 444」(앞과 운전실 양옆), 川崎造船所 제조 명판. 일본 기관차는 왼쪽(−z)이 기관수 자리. 길이 방향은 x(+x가 앞 煙室), 원점은 길이·폭 중심, y=0은 레일 윗면(선로 소품 위에 놓을 때 y를 0.424 올린다). 운전실 바닥은 y=1.5, 운전실 안쪽은 원점에서 x −6.15~−4.4(화실 후판 소품 d50-backhead는 x −4.4에 뒤를 보게 놓는다). 상태: o.crank = 오른쪽 크랭크 각(라디안, 기본 0.9). o.lit 이면 전조등이 켜진다. o.steam 이면 굴뚝과 실린더에서 서리보다 흰 廃汽(エキゾースト)를 뿜는다(C).',
    build: (o = {}) => {
      const root = grp(), g = grp(); g.position.x = -6.15; root.add(g);
      const bk = K.loco, cr = o.crank != null ? o.crank : 0.9, RD = 0.7, CR = 0.33, WZ = 0.6;
      const dark = [], steelL = [], frame = [], rodL = [];
      // 동륜 4축(3번째가 주동륜)
      const DX = [3.6, 5.2, 6.8, 8.4];
      [-1, 1].forEach((s) => {
        const phi = cr + (s > 0 ? 0 : PI / 2);
        DX.forEach((x) => {
          g.add(C(RD, RD, 0.14, bk, x, RD, s * WZ, { rx: PI / 2, seg: 28 }));
          wheelParts(dark, x, RD, s * WZ, s, RD, 16, phi, true);
          steelL.push(cg(0.075, 0.075, 0.14, x + CR * Math.cos(phi), RD + CR * Math.sin(phi), s * (WZ + 0.12), PI / 2, 0, 0, 12));
        });
        // 연결봉(네 크랭크 핀을 잇는다, 이음 마디 둘)
        const py = RD + CR * Math.sin(phi), px = CR * Math.cos(phi);
        rodL.push(bg(DX[3] - DX[0] + 0.2, 0.12, 0.06, (DX[0] + DX[3]) / 2 + px, py, s * (WZ + 0.12)));
        [DX[1], DX[2]].forEach((x) => rodL.push(bg(0.22, 0.17, 0.07, x + px + 0.05, py, s * (WZ + 0.12))));
        // 실린더·밸브실·활동대·크로스헤드·주연봉
        g.add(C(0.33, 0.33, 1.1, bk, 10.0, 0.95, s * 0.95, { rz: PI / 2, seg: 20 }));
        g.add(C(0.2, 0.2, 1.0, bk, 10.0, 1.4, s * 0.95, { rz: PI / 2, seg: 16 }));
        frame.push(bg(0.08, 0.95, 0.5, 9.4, 0.95, s * 0.8));
        const chx = 8.75 + 0.33 * Math.cos(phi);
        steelL.push(bg(1.55, 0.04, 0.08, 8.68, 1.09, s * 0.88), bg(1.55, 0.04, 0.08, 8.68, 0.81, s * 0.88));
        steelL.push(cg(0.045, 0.045, 9.45 - chx, (9.45 + chx) / 2, 0.95, s * 0.88, 0, 0, PI / 2, 8));
        g.add(B(0.32, 0.24, 0.16, K.rodD, chx, 0.95, s * 0.88, { t: 0.006 }));
        const mx = DX[2] + px, my = py;
        rodL.push(rodG(chx, 0.95, mx, my, s * (WZ + 0.2), 0.06, 0.14));
        // 발셰르트 밸브 기어: 편심 크랭크 → 편심봉 → 가감 링크 → 반경봉 → 결합 레버
        const ex = mx + 0.18 * Math.cos(phi - PI / 2), ey = my + 0.18 * Math.sin(phi - PI / 2);
        rodL.push(rodG(mx, my, ex, ey, s * (WZ + 0.27), 0.05, 0.05));
        rodL.push(rodG(ex, ey, 7.75, 1.25, s * (WZ + 0.27), 0.04, 0.06));
        rodL.push(bg(0.1, 0.48, 0.06, 7.75, 1.3, s * (WZ + 0.27), 0, 0, 0.12));
        rodL.push(rodG(7.75, 1.4, 9.05, 1.42, s * 0.9, 0.04, 0.06));
        rodL.push(bg(0.05, 0.62, 0.05, chx + 0.15, 1.12, s * 0.93));
        // 판 모양 台枠(棒台枠)과 연결
        frame.push(bg(11.4, 0.36, 0.1, 6.1, 0.95, s * 0.46));
      });
      // 축
      DX.forEach((x) => dark.push(cg(0.1, 0.1, 1.2, x, RD, 0, PI / 2, 0, 0, 10)));
      // 선륜(1축)·종륜(1축)
      [[10.9, 'lead'], [1.15, 'trail']].forEach(([x]) => {
        [-1, 1].forEach((s) => { g.add(C(0.43, 0.43, 0.13, bk, x, 0.43, s * 0.56, { rx: PI / 2, seg: 22 })); wheelParts(dark, x, 0.43, s * 0.56, s, 0.43, 10, 0, false); });
        dark.push(cg(0.075, 0.075, 1.2, x, 0.43, 0, PI / 2, 0, 0, 10));
        frame.push(bg(0.9, 0.18, 1.5, x, 0.62, 0));
      });
      // 보일러·煙室·굴뚝·돔
      const BY = 2.65, BR = 0.85;
      g.add(C(BR, BR, 5.8, 0xffffff, 7.1, BY, 0, { rz: PI / 2, seg: 32, mat: tmat('boiler', 256, 128, (x, w, h) => { x.fillStyle = '#1f1f21'; x.fillRect(0, 0, w, h); speck(x, w, h, 300, '#3a3631', 3, 12, 0.08, 0.28); for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(80,72,62,.12)'; x.fillRect(0, (i * 37) % h, w, 2); } }) }));
      const bands = []; [4.6, 6.0, 7.4, 8.8].forEach((x) => bands.push(cg(BR + 0.012, BR + 0.012, 0.05, x, BY, 0, 0, 0, PI / 2, 32)));
      g.add(MG(bands, 0x2b2b2d, { edges: false }));
      g.add(C(0.9, 0.9, 1.6, K.loco2, 10.8, BY, 0, { rz: PI / 2, seg: 32 }));
      g.add(C(0.86, 0.86, 0.06, 0x202022, 11.63, BY, 0, { rz: PI / 2, seg: 32 }));
      const door = [cg(0.1, 0.1, 0.05, 11.68, BY, 0, 0, 0, PI / 2, 12), bg(0.04, 0.05, 0.6, 11.71, BY, 0), bg(0.04, 0.6, 0.05, 11.71, BY, 0)];
      [-0.45, 0.45].forEach((yy) => door.push(bg(0.03, 0.07, 1.2, 11.67, BY + yy, 0)));
      g.add(MG(door, K.ironL));
      g.add(B(1.2, 0.7, 1.0, K.loco2, 10.8, 1.55, 0));   // 煙室 받침(サドル)
      g.add(lathe([[0, 0], [0.5, 0], [0.46, 0.06], [0.33, 0.14], [0.31, 0.38], [0.35, 0.43], [0.35, 0.48], [0.27, 0.48], [0, 0.4]], bk, 10.85, 3.5, 0, { seg: 24, t: 0.01 }));
      g.add(lathe([[0, 0], [0.5, 0], [0.47, 0.06], [0.4, 0.12], [0.42, 0.24], [0.4, 0.3], [0.3, 0.36], [0.12, 0.395], [0, 0.4]], bk, 7.2, 3.45, 0, { seg: 24, t: 0.01 }));   // 福助頭 증기 돔
      g.add(lathe([[0, 0], [0.42, 0], [0.38, 0.06], [0.33, 0.2], [0.22, 0.28], [0, 0.3]], bk, 8.75, 3.45, 0, { seg: 20, t: 0.01 }));   // 모래 돔
      [-0.12, 0.12].forEach((z) => g.add(C(0.06, 0.07, 0.2, K.brassD, 4.7, 3.55, z, { seg: 12 })));
      g.add(lathe([[0, 0], [0.04, 0], [0.04, 0.12], [0.07, 0.14], [0.075, 0.3], [0.05, 0.32], [0, 0.32]], K.brass, 4.35, 3.46, 0, { seg: 16, t: 0.004 }));   // 기적
      g.add(C(0.12, 0.12, 0.3, K.iron, 9.7, 3.55, 0.3, { rz: PI / 2, seg: 14 }));   // 터빈 발전기
      g.add(B(0.3, 0.12, 0.3, K.iron, 11.35, 3.53, 0));
      g.add(C(0.17, 0.17, 0.34, K.iron, 11.35, 3.77, 0, { rz: PI / 2, seg: 18 }));   // 전조등
      g.add(C(0.13, 0.13, 0.02, 0, 11.53, 3.77, 0, { rz: PI / 2, mat: o.lit ? lmat(0xfff0c0) : gmat(0xcfd6d0, 0.7), ink: false }));
      // 火室(둥근 지붕): 운전실 안 후판 x 1.75 ~ 보일러 x 4.2
      g.add(B(2.45, 1.2, 1.9, bk, 2.975, 2.05, 0));
      g.add(M(new THREE.CylinderGeometry(0.95, 0.95, 2.45, 24, 1, false, -PI / 2, PI).scale(1, 1, 0.84), bk, 2.975, 2.65 + 0.4, 0, { rz: PI / 2, t: 0.01 }));
      // 발판(ランボード)과 옆 가림판
      [-1, 1].forEach((s) => {
        g.add(B(9.2, 0.04, 0.48, K.loco2, 7.0, 1.55, s * 1.12));
        g.add(B(9.2, 0.14, 0.03, bk, 7.0, 1.46, s * 1.36));
      });
      // 운전실
      const CF = 1.5, ch = [], cabW = 1.38;
      g.add(B(1.75, 0.05, 2.7, 0xffffff, 0.875, CF - 0.025, 0, { mat: grainMat('cab-floor', '#3e3328', { planks: 7, dirt: 260 }) }));
      [-1, 1].forEach((s) => {
        const z = s * cabW;
        ch.push(bg(0.05, 0.45, 0.04, 0.025, 3.525, z));                  // 출입구 위 틀
        ch.push(bg(0.6, 1.05, 0.04, 1.05, CF + 0.525, z));                // 창 아래(앞쪽 절반)
        ch.push(bg(1.05, 1.05, 0.04, 1.875, CF + 0.525, z));
        ch.push(bg(1.65, 0.5, 0.04, 1.575, 3.5, z));                      // 창 위
        ch.push(bg(0.6, 0.7, 0.04, 1.05, 2.9, z));                        // 출입구와 창 사이
        ch.push(bg(0.25, 0.7, 0.04, 2.275, 2.9, z));                      // 창 앞 기둥
        ch.push(bg(0.75, 0.04, 0.06, 0.375, 3.28, z));                    // 출입구 상인방
        // 앞 벽(前妻): 화실 옆 판(앞창 하나씩)
        ch.push(bg(0.04, 2.25, 0.25, 2.4, CF + 1.125, s * 1.255));
        ch.push(bg(0.04, 0.9, 0.3, 2.4, CF + 0.45, s * 0.98));
        ch.push(bg(0.04, 0.5, 0.3, 2.4, 3.5, s * 0.98));
        g.add(B(0.006, 0.42, 0.28, 0, 2.4, 2.75, s * 0.98, { mat: gmat(0xbfcfcf, 0.35), ink: false }));
        // 손잡이와 鉄梯子(タラップ)
        steelL.push(cg(0.014, 0.014, 1.5, 0.06, 2.35, s * (cabW + 0.04), 0, 0, 0, 8), cg(0.014, 0.014, 1.5, 0.7, 2.35, s * (cabW + 0.04), 0, 0, 0, 8));
        [[0.05], [0.72]].forEach(([x]) => frame.push(bg(0.05, 1.12, 0.05, x, CF - 0.56, s * (cabW - 0.02))));
        [1.12, 0.78, 0.44].forEach((y) => frame.push(bg(0.72, 0.025, 0.2, 0.385, y, s * (cabW - 0.08))));
        // 기관수석·조수석(벽에 붙인 판 의자)
        g.add(B(0.4, 0.06, 0.34, K.cedarD, 0.95, CF + 0.62, s * 1.15));
        frame.push(bg(0.04, 0.6, 0.04, 0.95, CF + 0.3, s * 1.06));
        // 번호판(운전실 옆, 창 아래)
        g.add(S(0.76, 0.18, plateTex('side', 'D50 444'), 1.55, CF + 0.7, s * (cabW + 0.026), { ry: s > 0 ? 0 : PI }));
        g.add(B(0.8, 0.22, 0.02, 0x202020, 1.55, CF + 0.7, s * (cabW + 0.012), { t: 0.004 }));
      });
      g.add(MG(ch, bk));
      // 지붕(곡면, 판 6장)과 환기창, 화환 거는 막대
      const roof = [], rr = 5.36, rcy = 3.95 - rr, rha = Math.asin(1.41 / rr);
      for (let i = 0; i < 6; i++) { const a = -rha + (i + 0.5) * (2 * rha / 6); roof.push(bg(2.45, 0.03, 2 * rr * Math.sin(rha / 6) * 1.05, 1.225, rcy + rr * Math.cos(a), rr * Math.sin(a), -a, 0, 0)); }
      g.add(MG(roof, K.loco2));
      g.add(B(0.6, 0.02, 0.5, K.loco, 1.0, 3.975, 0, { t: 0.004 }));
      steelL.push(cg(0.012, 0.012, 1.3, 0.95, 3.82, 0, 0, 0, PI / 2, 8));
      [0.45, 0.95, 1.45].forEach((x) => steelL.push(bg(0.01, 0.06, 0.01, x, 3.86, 0)));
      // 공기 압축기·원공기통·보일러 손잡이·모래관
      g.add(C(0.13, 0.13, 0.55, K.iron, 7.6, 1.9, 1.05, { seg: 14 }));
      g.add(C(0.16, 0.16, 0.4, K.iron, 7.6, 2.37, 1.05, { seg: 14 }));
      g.add(C(0.2, 0.2, 2.2, bk, 5.6, 1.25, -1.1, { rz: PI / 2, seg: 16 }));
      [-1, 1].forEach((s) => {
        steelL.push(cg(0.015, 0.015, 8.6, 6.9, 2.95, s * 0.93, 0, 0, PI / 2, 6));
        [3.0, 5.0, 7.0, 9.0, 10.9].forEach((x) => steelL.push(bg(0.02, 0.08, 0.06, x, 2.95, s * 0.89)));
        [DX[0] - 0.75, DX[1] - 0.75, DX[2] - 0.75, DX[3] - 0.75].forEach((x) => dark.push(cg(0.016, 0.016, 1.9, x + 0.05, 2.3, s * 0.72, 0.18 * s, 0, -0.2, 6)));
      });
      g.add(MG(dark, K.loco2));
      g.add(MG(steelL, K.rod));
      g.add(MG(rodL, K.rodD));
      g.add(MG(frame, 0x18181a));
      // 앞: 端梁·배장기·자동 연결기·앞 번호판·제조 명판
      g.add(B(0.2, 0.32, 2.5, 0x1a1a1c, 11.75, 0.95, 0));
      g.add(M(new THREE.BoxGeometry(0.06, 0.5, 2.2).rotateZ(-0.45), 0x1a1a1c, 11.95, 0.32, 0));
      g.add(B(0.38, 0.22, 0.26, K.iron, 12.11, 0.88, 0));
      g.add(B(0.08, 0.2, 0.34, K.iron, 12.26, 0.88, 0.04));
      g.add(S(0.76, 0.18, plateTex('front', 'D50 444'), 11.715, 3.0, 0, { ry: PI / 2 }));
      g.add(S(0.3, 0.16, kawasakiTex(), 10.55, BY, 0.905));
      if (o.steam) {
        const sm = gmat(0xf4f4f0, 0.55);
        [[11.6, 0.4, 1.1], [11.2, 0.6, -1.15], [12.1, 0.3, 0.8]].forEach(([x, y, z], i) => g.add(lump(0.7, 0.5, 0.6, 0, x, y, z, 80 + i, { mat: sm, ink: false, detail: 1 })));
        [0, 1, 2].forEach((i) => g.add(lump(0.8 + i * 0.3, 0.7, 0.8 + i * 0.2, 0, 10.85 - i * 0.6, 4.2 + i * 0.5, 0, 90 + i, { mat: sm, ink: false, detail: 1 })));
      }
      return root;
    },
  });

  R('d50-tender', {
    name: 'D50형 탄수차(텐더)', room: '1 화물 홈 / 2 機関庫', kind: 'floor', size: [7.9, 3.35, 2.75],
    desc: '444호에 딸린 炭水車(원작 B 「炭水車(テンダー)」). 8-20형 상당(석탄 8t·물 20㎥, 고증 추정): 길이 7.9m, 폭 2.75m, 석탄 위 3.35m. 2축 대차 둘(바퀴 860mm), 물탱크와 위쪽 炭庫, 수북한 석탄, 운전실 쪽 끝(+x)의 공구함 둘·석탄 떠내는 입구·삽 받침판·손 브레이크 바퀴·급수 밸브 손잡이·渡り板, 뒤쪽 급수구 뚜껑과 꼬리등 받침, 연결기. 길이 방향 x, +x 끝이 기관차 운전실 쪽(d50-loco의 −x 끝에 붙인다). y=0은 레일 윗면. 상태: o.coal=false 이면 석탄을 비운다.',
    build: (o = {}) => {
      const g = grp(), bk = K.loco, dark = [], frame = [];
      // 대차 2(아치바식), 바퀴 4쌍
      [1.6, 5.9].forEach((bx) => {
        [-0.85, 0.85].forEach((dx) => {
          [-1, 1].forEach((s) => { g.add(C(0.43, 0.43, 0.13, bk, bx + dx, 0.43, s * 0.56, { rx: PI / 2, seg: 22 })); wheelParts(dark, bx + dx, 0.43, s * 0.56, s, 0.43, 10, 0, false); });
          dark.push(cg(0.075, 0.075, 1.25, bx + dx, 0.43, 0, PI / 2, 0, 0, 10));
        });
        [-1, 1].forEach((s) => { frame.push(bg(2.6, 0.08, 0.08, bx, 0.72, s * 0.78), bg(2.4, 0.06, 0.08, bx, 0.38, s * 0.78)); frame.push(bg(0.5, 0.25, 0.14, bx, 0.6, s * 0.78)); });
        frame.push(bg(0.3, 0.2, 1.6, bx, 0.8, 0));
      });
      frame.push(bg(7.8, 0.22, 2.5, 3.9, 1.03, 0));
      g.add(MG(dark, K.loco2)); g.add(MG(frame, 0x18181a));
      // 물탱크·炭庫
      g.add(B(7.3, 1.62, 2.7, bk, 3.75, 1.95, 0));
      g.add(B(7.32, 0.06, 2.75, K.loco2, 3.75, 2.78, 0));
      [-1, 1].forEach((s) => g.add(B(4.2, 0.55, 0.05, bk, 5.0, 3.05, s * 1.33)));
      g.add(B(0.05, 0.55, 2.7, bk, 2.9, 3.05, 0));
      g.add(C(0.3, 0.3, 0.1, K.loco2, 1.2, 2.82, 0, { seg: 18 }));   // 급수구 뚜껑
      g.add(B(0.1, 0.1, 0.5, K.iron, 1.2, 2.86, 0.32));
      if (o.coal !== false) {
        const r = rng(7);
        g.add(lump(4.0, 0.42, 2.5, K.coal, 5.0, 3.0, 0, 70, { detail: 1, amp: 0.25 }));
        for (let i = 0; i < 9; i++) { const s0 = 0.12 + r() * 0.12; g.add(lump(s0 * 1.3, s0, s0 * 1.2, i % 2 ? K.coal2 : K.coal, 3.6 + r() * 3.4, 3.15 + r() * 0.12, (r() - 0.5) * 2.0, 71 + i)); }
      }
      // 운전실 쪽 끝: 공구함·석탄 입구·삽 받침판·손 브레이크·급수 밸브·渡り板
      [-1, 1].forEach((s) => g.add(B(0.5, 1.2, 0.7, K.loco2, 7.6, 2.1, s * 1.0)));
      g.add(B(0.3, 0.05, 1.2, K.ironL, 7.65, 1.52, 0));
      g.add(B(0.4, 0.04, 2.0, K.ironD, 7.75, 1.47, 0));
      g.add(C(0.02, 0.02, 1.0, K.iron, 7.55, 2.05, -0.6, { seg: 8 }));
      g.add(torus(0.16, 0.014, K.iron, 7.55, 2.58, -0.6, { rx: PI / 2 }));
      [-0.45, 0.45].forEach((z) => { g.add(C(0.02, 0.02, 0.3, K.brassD, 7.82, 1.65, z, { rz: PI / 2, seg: 8 })); g.add(torus(0.05, 0.008, K.brassD, 7.98, 1.65, z, { ry: PI / 2 })); });
      // 석탄 삽(焚口ショベル)
      g.add(B(0.26, 0.012, 0.3, K.steelD, 7.62, 1.56, 0.18, { rz: 0.12 }));
      g.add(C(0.016, 0.016, 0.75, K.cedar, 7.55, 1.95, 0.18, { rz: 0.35, seg: 8 }));
      // 뒤: 연결기·꼬리등 받침·사다리
      g.add(B(0.25, 0.22, 0.28, K.iron, 0.02, 0.88, 0));
      g.add(B(0.1, 0.3, 2.5, 0x1a1a1c, 0.1, 0.95, 0));
      g.add(B(0.06, 0.16, 0.16, K.ironD, 0.07, 2.9, 1.0));
      return centerXZ(g);
    },
  });

  // 계기 문자판
  const gaugeTex = (key, val, max, label, red) => tex('gauge-' + key + '-' + val, 256, 256, (x, w, h) => {
    x.fillStyle = '#ece6d4'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 3; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#1a1a1a';
    const a0 = PI * 0.75, a1 = PI * 2.25;
    for (let i = 0; i <= max; i++) {
      const a = a0 + (a1 - a0) * i / max, big = i % 2 === 0;
      x.lineWidth = big ? 3 : 1.5; x.beginPath(); x.moveTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); x.lineTo(128 + Math.cos(a) * (big ? 94 : 102), 128 + Math.sin(a) * (big ? 94 : 102)); x.stroke();
      if (big) { x.font = `bold 20px ${FG}`; x.fillText(String(i), 128 + Math.cos(a) * 76, 128 + Math.sin(a) * 76); }
    }
    if (red != null) { const a = a0 + (a1 - a0) * red / max; x.strokeStyle = '#b8302a'; x.lineWidth = 6; x.beginPath(); x.arc(128, 128, 108, a - 0.03, a + 0.03); x.stroke(); }
    x.font = `16px ${FM}`; x.fillText(label, 128, 172); x.font = `13px ${FG}`; x.fillText('kg/cm²', 128, 194);
    const av = a0 + (a1 - a0) * Math.min(val, max) / max;
    x.strokeStyle = '#111'; x.lineWidth = 5; x.beginPath(); x.moveTo(128 - Math.cos(av) * 14, 128 - Math.sin(av) * 14); x.lineTo(128 + Math.cos(av) * 92, 128 + Math.sin(av) * 92); x.stroke();
    x.beginPath(); x.arc(128, 128, 8, 0, 7); x.fill();
    const gr = x.createRadialGradient(90, 80, 10, 128, 128, 130); gr.addColorStop(0, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(60,50,30,.25)'); x.fillStyle = gr; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
  });
  R('d50-backhead', {
    name: '운전실 화실 후판과 계기(화구·압력계·수면계·가감 밸브·기적)', room: '1 444호 운전실', kind: 'floor', size: [2.2, 2.3, 0.56],
    desc: '운전실에서 앞을 보면 마주하는 화실 뒤판(後部妻板)과 운전 기기. 원작 C: 杉本이 「炉口(プアネス)」 불로 ゴールデン・バット에 불을 붙이고, 「圧力計(ゲージ)」를 본다. 생김새는 D50형 기준(고증 추정): 둥근 지붕 꼴 후판(폭 1.9m, 높이 2.2m)과 스테이볼트 머리, 가운데 아래 두 짝 焚口戸(높이 0.55~0.95m, 안에 화실 불), 좌우 水面計 둘(물 높이 선), 위 가운데 보일러 압력계(13 근처, 붉은 선 12.7)와 왼쪽 브레이크 복식 압력계, 꼭대기 증기 분배함과 밸브 손잡이, 왼쪽(기관수 쪽)의 加減弁 손잡이·나사식 逆轉機 바퀴·自動 브레이크 밸브·회중시계 걸이, 오른쪽(조수 쪽)의 注水器 밸브 둘, 위에서 늘어진 기적 끈과 나무 손잡이, 計器灯, 구리·놋쇠 관. 바닥(y=0)은 운전실 바닥, 앞면(+z)이 승무원 쪽, 왼쪽(−x)이 기관수 자리. 상태: o.open 이면 焚口戸가 좌우로 열려 불빛이 쏟아진다. o.lit(기본 true) 화실 불과 計器灯. o.whistle 이면 기적 끈을 당긴 상태. o.pressure = 보일러 압력(기본 12.5). o.watch 이면 시계 걸이에 회중시계가 걸려 있다.',
    build: (o = {}) => {
      const g = grp(), lit = o.lit !== false;
      const sh = new THREE.Shape();
      sh.moveTo(-0.95, 0); sh.lineTo(0.95, 0); sh.lineTo(0.95, 1.35); sh.absellipse(0, 1.35, 0.95, 0.85, 0, PI, false); sh.lineTo(-0.95, 0);
      const hole = new THREE.Path(); hole.moveTo(-0.22, 0.55); hole.lineTo(0.22, 0.55); hole.lineTo(0.22, 0.95); hole.lineTo(-0.22, 0.95); hole.lineTo(-0.22, 0.55); sh.holes.push(hole);
      g.add(ext(sh, 0.05, 0x232325, 0, 0, 0, { edges: false }));
      const stay = [];
      for (let r = 0; r < 9; r++) for (let c = -6; c <= 6; c++) {
        const y = 0.15 + r * 0.22, xx = c * 0.14 + (r % 2) * 0.07;
        if (Math.abs(xx) > 0.9) continue;
        if (y > 1.35 && (xx * xx) / (0.88 * 0.88) + ((y - 1.35) * (y - 1.35)) / (0.78 * 0.78) > 1) continue;
        if (Math.abs(xx) < 0.3 && y > 0.45 && y < 1.05) continue;
        stay.push(cg(0.014, 0.014, 0.02, xx, y, 0.058, PI / 2, 0, 0, 6));
      }
      g.add(MG(stay, 0x37352f, { edges: false }));
      // 焚口(炉口)
      g.add(B(0.56, 0.52, 0.05, K.iron, 0, 0.75, 0.075));
      g.add(B(0.44, 0.4, 0.02, 0, 0, 0.75, -0.01, { mat: lit ? lmat(o.open ? 0xffb040 : 0x8a3a12) : lmat(0x1a1512), ink: false }));
      const op = o.open ? 0.2 : 0;
      [-1, 1].forEach((s) => {
        g.add(B(0.22, 0.4, 0.035, K.ironL, s * (0.11 + op), 0.75, 0.115));
        g.add(B(0.03, 0.12, 0.05, K.steel, s * (0.19 + op), 0.75, 0.15));
      });
      if (lit && !o.open) g.add(T.glow(0xff8a2a, 0.012, 0.36, 0.01, 0, 0.75, 0.134));
      if (lit && o.open) g.add(T.glow(0xffc060, 0.4, 0.36, 0.01, 0, 0.75, 0.02));
      g.add(B(0.6, 0.06, 0.25, K.ironD, 0, 0.48, 0.18));   // 焚口 아래 받침
      // 水面計 둘
      [-0.38, 0.38].forEach((x) => {
        g.add(B(0.07, 0.07, 0.08, K.brass, x, 1.2, 0.1)); g.add(B(0.07, 0.07, 0.08, K.brass, x, 1.62, 0.1));
        g.add(C(0.016, 0.016, 0.36, 0, x, 1.41, 0.12, { mat: gmat(0xd8e4e2, 0.45), ink: false, seg: 10 }));
        g.add(C(0.012, 0.012, 0.2, 0x7a6a42, x, 1.33, 0.12, { ink: false, seg: 8 }));
        g.add(B(0.1, 0.01, 0.02, 0xb8302a, x + 0.06, 1.43, 0.12, { ink: false }));
        g.add(torus(0.03, 0.006, K.brassD, x, 1.11, 0.14, { rx: 0 }));
      });
      // 압력계
      const pr = o.pressure != null ? o.pressure : 12.5;
      [[0.22, 1.92, 0.12, gaugeTex('boiler', pr, 20, '보일러 압력계', 12.7)], [-0.45, 1.8, 0.09, gaugeTex('brake', 5, 10, '제동관 공기통', null)]].forEach(([x, y, r, t]) => {
        g.add(C(r + 0.015, r + 0.015, 0.06, K.brass, x, y, 0.1, { rx: PI / 2, seg: 24 }));
        g.add(M(new THREE.CircleGeometry(r, 24), 0, x, y, 0.132, { mat: T.mat(0xffffff, { map: t }), ink: false }));
        g.add(C(0.015, 0.015, 0.2, K.copper, x, y - r - 0.1, 0.09, { seg: 8 }));
      });
      // 증기 분배함과 밸브 손잡이
      g.add(C(0.07, 0.07, 0.6, K.brassD, 0, 2.12, 0.1, { rz: PI / 2, seg: 14 }));
      const hw = [];
      [-0.22, -0.07, 0.08, 0.23].forEach((x) => { hw.push(cg(0.01, 0.01, 0.1, x, 2.22, 0.1, 0, 0, 0, 6)); hw.push(tg(0.035, 0.006, x, 2.28, 0.1, PI / 2, 0, 0)); });
      g.add(MG(hw, 0x9a2a22, { edges: false }));
      // 加減弁 손잡이(왼쪽 위)
      g.add(B(0.12, 0.14, 0.1, K.iron, -0.28, 1.95, 0.1));
      const reg = new THREE.Group(); reg.position.set(-0.28, 1.95, 0.17); reg.rotation.z = o.regulator ? -0.5 : -0.1; g.add(reg);
      reg.add(B(0.62, 0.04, 0.03, K.steel, -0.31, 0, 0, { t: 0.004 }));
      reg.add(C(0.022, 0.022, 0.13, K.cedar, -0.6, 0, 0.06, { rx: PI / 2, seg: 8 }));
      // 逆轉機(나사식)·자동 브레이크 밸브·시계 걸이(왼쪽)
      g.add(C(0.05, 0.06, 1.05, K.iron, -1.02, 0.525, 0.3, { seg: 12 }));
      g.add(torus(0.15, 0.014, K.steel, -1.02, 1.1, 0.3, { rx: PI / 2 }));
      g.add(B(0.02, 0.02, 0.28, K.steel, -1.02, 1.1, 0.3, { ink: false }));
      g.add(B(0.18, 0.06, 0.02, 0xd9d2bc, -1.02, 0.95, 0.36, { ink: false }));
      g.add(B(0.16, 0.14, 0.14, K.iron, -0.72, 1.15, 0.12));
      g.add(B(0.3, 0.03, 0.03, K.steel, -0.82, 1.24, 0.17, { rz: 0.3 }));
      g.add(T.ball(0.025, 0x1a1a1a, -0.96, 1.28, 0.17, { t: 0.003 }));
      g.add(torus(0.035, 0.005, K.brass, -0.62, 1.5, 0.075, { rx: 0 }));
      if (o.watch) { g.add(C(0.026, 0.026, 0.012, 0xc8c8c4, -0.62, 1.5, 0.085, { rx: PI / 2, seg: 18 })); g.add(C(0.022, 0.022, 0.002, 0xf2efe6, -0.62, 1.5, 0.092, { rx: PI / 2, seg: 18, ink: false })); }
      // 注水器 밸브 둘(오른쪽)
      [[0.7, 1.15], [0.82, 0.95]].forEach(([x, y]) => { g.add(C(0.04, 0.04, 0.14, K.brassD, x, y, 0.1, { rx: PI / 2, seg: 10 })); g.add(torus(0.06, 0.008, K.ironD, x, y, 0.19, { rx: 0 })); });
      // 기적 끈
      const wy = o.whistle ? -0.12 : 0;
      g.add(C(0.006, 0.006, 0.32 - wy, 0xd8ccaa, -0.55, 2.12 + wy / 2, 0.35, { seg: 6, ink: false }));
      g.add(C(0.016, 0.016, 0.09, K.cedar, -0.55, 1.92 + wy, 0.35, { seg: 8 }));
      g.add(B(0.5, 0.02, 0.02, K.steel, -0.55, 2.29, 0.25, { ry: 0.3, ink: false }));
      // 計器灯
      g.add(B(0.1, 0.08, 0.08, K.iron, 0, 2.2, 0.2));
      if (lit) g.add(T.glow(0xffe0a6, 0.06, 0.02, 0.02, 0, 2.15, 0.24));
      // 관(구리·놋쇠)
      const pipes = [];
      [[0.38, 1.66, 0.38, 2.05], [-0.38, 1.66, -0.38, 2.05], [0.6, 1.2, 0.6, 2.05], [0.82, 0.95, 0.82, 0.3]].forEach(([x1, y1, x2, y2]) => pipes.push(rodG(x1, y1, x2, y2, 0.11, 0.025, 0.025)));
      pipes.push(bg(1.3, 0.025, 0.025, 0, 2.05, 0.11));
      g.add(MG(pipes, K.copper, { edges: false }));
      return g;
    },
  });

  // ---------- 화환(작은 싸구려 花環) ----------
  const tapeMat = (faded) => tmat(faded ? 'tape-faded' : 'tape', 256, 64, (x, w, h) => {
    x.fillStyle = faded ? '#b8ab80' : '#c9b37a'; x.fillRect(0, 0, w, h);
    x.fillStyle = faded ? '#7b8a62' : '#4f7a4a';
    for (let i = -4; i < 24; i++) { x.beginPath(); x.moveTo(i * 12, 0); x.lineTo(i * 12 + 9, 0); x.lineTo(i * 12 + 9 + h * 0.6, h); x.lineTo(i * 12 + h * 0.6, h); x.closePath(); x.fill(); }
    speck(x, w, h, 40, '#2a3020', 1.5, faded ? 3 : 2, 0.05, 0.2);
  });
  function flowerGeos(list, cx, cy, cz, r, seed, droop) {
    const rr = rng(seed);
    for (let k = 0; k < 6; k++) { const a = k * PI / 3 + rr() * 0.3; list.push(sg(r * 0.55, cx + Math.cos(a) * r * 0.55, cy - (droop ? r * 0.3 : 0), cz + Math.sin(a) * r * 0.55, 1, 0.35, 1, 6)); }
  }
  R('wreath-small', {
    name: '작은 싸구려 화환', room: '1 운전실 천장 / 8 十方舎 / 10 十方舎 안방', kind: 'hand', size: [0.3, 0.08, 0.3],
    desc: '원작 B 「小さな安物の花環を操縦室の天井へ、七七日の間ブラ下げて」, I 「緑色のテープを巻いた小さな円い花環の藁台へ、白っぽい造花を差し」, 한 개 60銭. 지름 30cm(운전실 천장에 달 만한 크기, 고증 추정): 짚을 둥글게 묶은 藁台에 초록 테이프를 감고, 흰 종이 조화 12송이와 초록 종이 잎. 상태: o.hang 이면 끈을 달아 세워 매단 모습(끈 포함 높이 약 0.66m, 운전실 화환 막대에 건다). o.withered 이면 49일 가까이 매달려 그을리고 바랜 것(조화가 누렇게 처지고 몇 송이가 빠짐). o.last 이면 トヨ가 편지를 쓴 뒤 급히 만든 마지막 화환(L) — 테이프가 느슨하고 조화 사이에 물통의 진짜 꽃(분홍 카네이션)을 섞었다(게임 창작). o.unfinished 이면 테이프만 감은 藁台(작업 중).',
    build: (o = {}) => {
      const g = grp(), ring = grp(), R0 = 0.115, r0 = 0.032;
      ring.add(M(new THREE.TorusGeometry(R0, r0, 10, 36).rotateX(PI / 2), 0, 0, 0, 0, { mat: tapeMat(!!o.withered), t: 0.003 }));
      if (!o.unfinished) {
        const fl = [], ctr = [], lv = [], real = [], rr = rng(o.last ? 5 : o.withered ? 9 : 3);
        const n = o.withered ? 9 : 12;
        for (let i = 0; i < n; i++) {
          const a = i / n * 2 * PI + rr() * 0.2, cx = Math.cos(a) * R0, cz = Math.sin(a) * R0, cy = r0 * 0.75;
          const isReal = o.last && i % 3 === 1;
          flowerGeos(isReal ? real : fl, cx, cy, cz, isReal ? 0.024 : 0.02, i + 1, !!o.withered);
          ctr.push(sg(0.006, cx, cy + 0.006, cz));
          lv.push(bg(0.035, 0.003, 0.014, Math.cos(a + 0.25) * (R0 + 0.02), r0 * 0.4, Math.sin(a + 0.25) * (R0 + 0.02), 0, -(a + 0.25), 0.3));
        }
        ring.add(MG(fl, o.withered ? 0xd6cfb0 : K.flowerW, { edges: false }));
        if (real.length) ring.add(MG(real, 0xd98a96, { edges: false }));
        ring.add(MG(ctr, o.withered ? 0xb0a070 : 0xe0d090, { edges: false }));
        ring.add(MG(lv, o.withered ? 0x6a7050 : 0x4a7a46, { edges: false }));
      }
      if (o.last) ring.add(B(0.12, 0.003, 0.02, K.tapeG, R0 + 0.05, -0.02, 0.03, { ry: 0.6, rz: -0.6, ink: false }));
      if (o.hang) {
        ring.rotation.x = PI / 2; ring.position.y = R0 + r0 + 0.03; g.add(ring);
        g.add(C(0.0015, 0.0015, 0.36, 0xd8ccaa, -0.04, R0 * 2 + r0 + 0.2, 0, { rz: 0.12, ink: false, seg: 5 }));
        g.add(C(0.0015, 0.0015, 0.36, 0xd8ccaa, 0.04, R0 * 2 + r0 + 0.2, 0, { rz: -0.12, ink: false, seg: 5 }));
        g.add(torus(0.012, 0.002, 0xd8ccaa, 0, R0 * 2 + r0 + 0.385, 0, { rx: 0 }));
        return g;
      }
      ring.position.y = r0; g.add(ring);
      return seat0(g);
    },
  });

  R('oil-can', {
    name: '기관차 기름통(기름치개)', room: '1 화물 홈·운전실', kind: 'hand', size: [0.5, 0.21, 0.14],
    desc: '원작 C: 杉本이 「油差」를 들고 鉄梯子를 내려가 바퀴를 본다. 생김새는 고증 추정: 기름에 절은 함석 원뿔 몸통(밑지름 14cm, 높이 11cm), 놋쇠 뚜껑, 앞으로 길게 뻗은 가는 주둥이(약 35cm), 뒤 손잡이와 엄지 누름판, 흘러내린 기름 자국.',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.07, 0], [0.072, 0.012], [0.05, 0.08], [0.028, 0.105], [0, 0.11]], K.tin, 0, 0, 0, { t: 0.003 }));
      g.add(C(0.022, 0.025, 0.02, K.brass, 0, 0.115, 0, { seg: 12 }));
      g.add(tube([[0.02, 0.1, 0], [0.12, 0.14, 0], [0.24, 0.17, 0], [0.36, 0.2, 0]], 0.006, K.tin, { ts: 24 }));
      g.add(tube([[-0.05, 0.03, 0], [-0.11, 0.05, 0], [-0.12, 0.1, 0], [-0.03, 0.105, 0]], 0.008, K.tin, { ts: 24 }));
      g.add(B(0.03, 0.006, 0.025, K.tin, -0.11, 0.12, 0, { rz: -0.4 }));
      g.add(B(0.1, 0.002, 0.05, 0x2a2418, 0.04, 0.05, 0.05, { rx: -0.5, ry: 0.8, ink: false }));
      return centerXZ(g);
    },
  });

  R('golden-bat', {
    name: '골든 배트 담배와 한 개비', room: '1 444호 운전실', kind: 'hand', size: [0.11, 0.016, 0.07],
    desc: '원작 C: 杉本은 炉口 불로 「ゴールデン・バット」에 불을 붙여 물고 콧노래를 부른다. 10개비들이 종이갑(7×5.5×1.6cm, 고증 추정) — 짙은 초록 바탕에 금빛 박쥐와 「GOLDEN BAT」(상표 그림은 고증 추정으로 단순화), 구겨진 모서리와 그을음 손자국. 옆에 필터 없는(両切り) 한 개비. 상태: o.lit 이면 개비 끝이 타고 있다.',
    build: (o = {}) => {
      const g = grp();
      const t = tex('bat', 256, 200, (x, w, h) => {
        x.fillStyle = '#2f5a3a'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#c9a85a'; x.lineWidth = 5; x.strokeRect(8, 8, w - 16, h - 16);
        x.fillStyle = '#c9a85a';
        [[60, 60], [190, 70], [128, 140], [70, 160]].forEach(([cx, cy], i) => {
          const s = i === 2 ? 1.4 : 0.8; x.beginPath(); x.moveTo(cx, cy);
          x.quadraticCurveTo(cx - 20 * s, cy - 14 * s, cx - 34 * s, cy - 2 * s); x.quadraticCurveTo(cx - 24 * s, cy + 2 * s, cx - 20 * s, cy + 10 * s);
          x.quadraticCurveTo(cx - 10 * s, cy + 4 * s, cx, cy + 12 * s); x.quadraticCurveTo(cx + 10 * s, cy + 4 * s, cx + 20 * s, cy + 10 * s);
          x.quadraticCurveTo(cx + 24 * s, cy + 2 * s, cx + 34 * s, cy - 2 * s); x.quadraticCurveTo(cx + 20 * s, cy - 14 * s, cx, cy); x.fill();
        });
        x.font = `bold 26px ${FG}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('GOLDEN BAT', w / 2, 104);
        x.font = `12px ${FG}`; x.fillText('CIGARETTES', w / 2, 182);
        speck(x, w, h, 90, '#0e0e0c', 3, 4, 0.1, 0.35);
      });
      g.add(B(0.07, 0.016, 0.055, 0x2f5a3a, -0.02, 0.008, 0, { t: 0.002, ry: 0.15 }));
      g.add(S(0.068, 0.053, t, -0.02, 0.0165, 0, { rx: -PI / 2, rz: 0.15 }));
      g.add(C(0.004, 0.004, 0.07, 0xefece4, 0.025, 0.004, 0.015, { rz: PI / 2, ry: -0.5, seg: 8, t: 0.001 }));
      if (o.lit) { g.add(C(0.0042, 0.0042, 0.004, 0, 0.056, 0.004, -0.003, { rz: PI / 2, ry: -0.5, mat: lmat(0xff7a2a), ink: false })); }
      else g.add(C(0.0042, 0.0042, 0.004, 0x5a4a3a, 0.056, 0.004, -0.003, { rz: PI / 2, ry: -0.5, ink: false }));
      return centerXZ(g);
    },
  });

  R('cap-gloves', {
    name: '승무원 모자와 작업 장갑', room: '1 444호 운전실 / 12 構内', kind: 'hand', size: [0.51, 0.1, 0.3],
    desc: '원작 C·K: 바퀴에 살점이 붙어 있으면 杉本은 말없이 돌아와 「帽子と手袋を脱いで」 손등에 입김을 불어 코밑 그을음을 닦는다 — 비극을 알리는 신호. 생김새는 고증 추정: 그을린 감색 모직 제모(지름 24cm, 검은 에나멜 챙, 놋쇠 동륜 모장 — 鉄道省 모장의 정확한 모양은 확인 필요해 단순화), 기름과 그을음에 전 흰 면장갑 한 켤레.',
    build: () => {
      const g = grp();
      g.add(C(0.125, 0.11, 0.075, K.navy, -0.1, 0.04, 0, { seg: 24 }));
      g.add(C(0.128, 0.128, 0.018, 0x14161c, -0.1, 0.085, 0, { seg: 24 }));
      g.add(C(0.112, 0.112, 0.02, 0x2a2c30, -0.1, 0.09, 0, { seg: 24, ink: false }));
      g.add(M(new THREE.CylinderGeometry(0.11, 0.11, 0.006, 20, 1, false, -0.9, 1.8).scale(1, 1, 0.75), 0x0d0d0f, -0.1, 0.012, 0.09, { rx: -0.25, t: 0.002 }));
      g.add(C(0.016, 0.016, 0.004, K.brass, -0.1, 0.06, 0.112, { rx: PI / 2 - 0.1, seg: 12, t: 0.002 }));
      const gl = [];
      [[0.12, -0.04, 0.3], [0.2, 0.05, -0.4]].forEach(([x, z, a]) => {
        gl.push(bg(0.09, 0.022, 0.1, x, 0.012, z, 0, a, 0));
        for (let f = 0; f < 4; f++) { const dx = -0.03 + f * 0.02; gl.push(xf(new THREE.BoxGeometry(0.016, 0.016, 0.07), x + Math.cos(-a) * dx + Math.sin(-a) * 0.08, 0.01, z + Math.sin(-a) * dx * -1 + Math.cos(a) * 0.08, 0, a, 0)); }
        gl.push(xf(new THREE.BoxGeometry(0.018, 0.016, 0.05), x - 0.055, 0.01, z + 0.03, 0, a - 0.7, 0));
      });
      g.add(MG(gl, 0xb5ad9a, { mat: tmat('glove', 64, 64, (x, w, h) => { x.fillStyle = '#b5ad9a'; x.fillRect(0, 0, w, h); speck(x, w, h, 140, '#2a2620', 4, 3, 0.1, 0.5); }) }));
      return centerXZ(seat0(g));
    },
  });

  const watchDial = (time) => tex('dial-' + time, 256, 256, (x, w, h) => {
    x.fillStyle = '#f2efe6'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill();
    x.strokeStyle = '#1a1a1a'; x.fillStyle = '#1a1a1a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * PI - PI / 2; x.lineWidth = i % 5 ? 1.5 : 3; x.beginPath(); x.moveTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); x.lineTo(128 + Math.cos(a) * (i % 5 ? 110 : 104), 128 + Math.sin(a) * (i % 5 ? 110 : 104)); x.stroke(); }
    x.font = `bold 30px ${FG}`; for (let i = 1; i <= 12; i++) { const a = i / 12 * 2 * PI - PI / 2; x.fillText(String(i), 128 + Math.cos(a) * 84, 128 + Math.sin(a) * 84); }
    x.lineWidth = 1.5; x.beginPath(); x.arc(128, 182, 22, 0, 7); x.stroke();
    const [hh, mm] = time.split(':').map(Number);
    const ha = ((hh % 12) + mm / 60) / 12 * 2 * PI - PI / 2, ma = mm / 60 * 2 * PI - PI / 2;
    x.lineWidth = 7; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(ha) * 56, 128 + Math.sin(ha) * 56); x.stroke();
    x.lineWidth = 4; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(ma) * 92, 128 + Math.sin(ma) * 92); x.stroke();
    x.lineWidth = 2; x.beginPath(); x.moveTo(128, 182); x.lineTo(128 + 6, 164); x.stroke();
    x.beginPath(); x.arc(128, 128, 7, 0, 7); x.fill();
  });
  R('pocket-watch', {
    name: '기관수의 회중시계(철도 시계)', room: '1 444호 운전실(시계 걸이) / 0 노인의 조끼 / 終', kind: 'hand', size: [0.056, 0.016, 0.16],
    desc: '기관수 長田泉三의 니켈 은빛 회중시계. 원작은 시계를 말하지 않지만 열차 승무원은 회중시계로 분 단위 시각(5시 30분 도착)을 지킨다(고증 추정: 지름 5.2cm 열린 문자판, 굵은 아라비아 숫자, 6시 자리 작은 초침, 용두와 고리, 쇠사슬과 T자 고리). 운전실 시계 걸이와 액자의 노인 조끼에 같은 시계가 나온다 — 뒤 뚜껑의 「N鐵道局」 「勤續記念」 「S・O」 새김과 유리의 같은 흠집이 「노인 = オサ泉」을 맞히는 액자 단서(게임 창작). 상태: o.time = 바늘 시각(기본 \'05:30\'), o.open 이면 뒤 뚜껑을 열어 새김을 보인다.',
    build: (o = {}) => {
      const g = grp(), time = o.time || '05:30';
      g.add(C(0.026, 0.026, 0.012, 0xc8c8c4, 0, 0.006, 0, { seg: 28, t: 0.002 }));
      g.add(torus(0.025, 0.0022, 0xd8d8d4, 0, 0.0125, 0, { rx: PI / 2, ts: 32, t: 0.001 }));
      g.add(M(new THREE.CircleGeometry(0.0235, 28), 0, 0, 0.0128, 0, { rx: -PI / 2, mat: T.mat(0xffffff, { map: watchDial(time) }), ink: false }));
      g.add(M(new THREE.SphereGeometry(0.024, 20, 8, 0, PI * 2, 0, 0.45), 0, 0, 0.0035, 0, { mat: gmat(0xe8f0f0, 0.25), ink: false }));
      g.add(B(0.012, 0.0005, 0.0006, 0xffffff, 0.006, 0.0145, 0.008, { ink: false, ry: 0.6 }));   // 유리 흠집
      g.add(C(0.0035, 0.0035, 0.008, 0xc8c8c4, 0, 0.006, -0.03, { rx: PI / 2, seg: 10, t: 0.001 }));
      g.add(C(0.0055, 0.0055, 0.006, 0xd0d0cc, 0, 0.006, -0.036, { rx: PI / 2, seg: 14, t: 0.001 }));
      g.add(torus(0.008, 0.0013, 0xd0d0cc, 0, 0.006, -0.046, { rx: PI / 2, t: 0.0008 }));
      const ch = [];
      for (let i = 0; i < 12; i++) ch.push(tg(0.004, 0.0009, 0.002 * Math.sin(i), 0.003, -0.056 - i * 0.0072, PI / 2, i % 2 ? PI / 2 : 0, 0, PI * 2, 10));
      g.add(MG(ch, 0xb8b8b4, { edges: false }));
      g.add(B(0.022, 0.003, 0.004, 0xb8b8b4, 0.002, 0.003, -0.144, { t: 0.001 }));
      if (o.open) {
        const t = tex('watch-back', 160, 160, (x, w, h) => {
          x.fillStyle = '#c9c9c4'; x.beginPath(); x.arc(80, 80, 78, 0, 7); x.fill();
          x.strokeStyle = 'rgba(80,80,80,.5)'; x.lineWidth = 1; for (let r = 70; r > 0; r -= 4) { x.beginPath(); x.arc(80, 80, r, 0, 7); x.stroke(); }
          x.fillStyle = '#3a3a3a'; x.textAlign = 'center'; x.textBaseline = 'middle';
          x.font = `bold 20px ${FM}`; x.fillText('N철도국', 80, 52); x.font = `17px ${FM}`; x.fillText('근속 기념', 80, 82); x.font = `italic bold 18px serif`; x.fillText('S·O', 80, 112);
        });
        const lid = new THREE.Group(); lid.position.set(0, 0.002, 0.026); lid.rotation.x = -0.6; g.add(lid);
        lid.add(C(0.026, 0.026, 0.002, 0xc8c8c4, 0, 0, 0.026, { seg: 28, t: 0.001 }));
        lid.add(M(new THREE.CircleGeometry(0.024, 28), 0, 0, 0.0012, 0.026, { rx: -PI / 2, mat: T.mat(0xffffff, { map: t }), ink: false }));
      }
      return centerXZ(g);
    },
  });

  // 乘務日誌: 원작의 날짜·열차·도착 시각만 쓰고 표현은 게임 창작
  const LOG = [
    ['2월 11일', '상행 화물', 'H 착 5.30', 'B역 부근 커브서 짐승 침(흑돼지)'],
    ['2월 18일', '상행 화물', 'H 착 5.30', '같은 곳 짐승 침(흑돼지)'],
    ['2월 25일', '상행 화물', 'H 착 5.30', '같은 곳 짐승 침(흰돼지)'],
    ['3월 4일', '상행 화물', 'H 착 5.30', '같은 곳 침(흰돼지) 크랭크 엉킴'],
    ['3월 11일', '상행 화물', 'H 착 5.30', '이상 없음'],
    ['3월 18일', '상행 화물', 'H 착 5.30', 'H역 서쪽 육교 밑에서 부인 침'],
  ];
  const logOrder = ['02-11', '02-18', '02-25', '03-04', '03-11', '03-18'];
  R('run-log', {
    name: '444호 기관차 승무 일지', room: '1 444호 운전실 / 7 機関庫 事務室', kind: 'hand', size: [0.36, 0.022, 0.25],
    desc: '444호 승무원이 쓰는 乘務日誌(펼친 장부, 갈색 천 표지, 세로쓰기). 원작은 일지를 말하지 않는다 — 원작의 사실(D50・444, 機関手 長田泉三·助手 杉本福太郎, Y―N 간 上り 화물, H駅 05:30 도착, 네 번의 돼지, 3월 11일 무사, 3월 18일 陸橋)만 옮긴 게임 창작 단서. 같은 열차·같은 시각·같은 곳이 반복된다는 것을 보여 주되 요일은 적지 않아(달력 퍼즐은 방 4) 플레이어가 계산하게 한다. 상태: o.upto = 마지막으로 적힌 날(\'02-11\'·\'02-18\'·\'02-25\'·\'03-04\'·\'03-11\'·\'03-18\', 기본 \'03-11\'). o.closed 이면 덮은 장부.',
    build: (o = {}) => {
      const g = grp(), upto = o.upto || '03-11', n = Math.max(1, logOrder.indexOf(upto) + 1);
      if (o.closed) {
        g.add(B(0.18, 0.02, 0.25, 0x6a4a2c, 0, 0.01, 0, { t: 0.002 }));
        g.add(S(0.05, 0.16, signTex('logcover', '기관차승무일지', { vert: true, fs: 24, bg: '#e2d6b8', fg: '#2a2015' }), 0.04, 0.0205, 0, { rx: -PI / 2 }));
        return g;
      }
      const t = tex('runlog-' + upto, 512, 360, (x, w, h) => {
        paperBase(x, w, h, { bg: '#e9e1cc', n: 160, seed: 12, stains: [[0.15, 0.85, 0.12, 'rgba(40,30,20,.3)'], [0.7, 0.9, 0.1, 'rgba(40,30,20,.25)']] });
        x.strokeStyle = 'rgba(150,60,50,.5)'; x.lineWidth = 1;
        for (let i = 0; i <= 15; i++) { const cx = w - 12 - i * 32; x.beginPath(); x.moveTo(cx, 12); x.lineTo(cx, h - 12); x.stroke(); }
        x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.strokeStyle = 'rgba(60,40,20,.5)'; x.stroke();
        const cols = ['D50 444', '기관수 오사다 센조', '기관조수 스기모토 후쿠타로', null];
        LOG.slice(0, n).forEach((r) => { cols.push([[r[0], 22, '#2a2520', 17]]); cols.push([[r[1] + '　' + r[2], 22, '#2a2520', 15]]); cols.push([[r[3], 22, '#2a3a5a', 15]]); });
        vpage(x, w, h, cols, { cw: 32, fs: 17, top: 22, right: 12 });
      });
      g.add(B(0.36, 0.012, 0.25, 0x6a4a2c, 0, 0.006, 0, { t: 0.002 }));
      g.add(B(0.35, 0.008, 0.24, 0xe9e1cc, 0, 0.016, 0, { ink: false }));
      g.add(S(0.35, 0.24, t, 0, 0.0202, 0, { rx: -PI / 2 }));
      g.add(B(0.012, 0.004, 0.25, 0x4a3420, 0, 0.02, 0, { ink: false }));
      g.add(C(0.003, 0.003, 0.14, 0x2a2a2a, 0.09, 0.022, 0.04, { rz: PI / 2, ry: 0.6, seg: 6, t: 0.001 }));
      return g;
    },
  });

  R('number-plate', {
    name: 'D50 444 번호판', room: '1 화물 홈(운전실 옆판) / 2 機関庫 / 12 陸橋', kind: 'hand', size: [0.8, 0.03, 0.22],
    desc: '444호 운전실 옆판에 볼트로 단 주물 번호판을 가까이 보는 확대용 모델(기관차 본체에도 같은 판이 붙어 있다). 원작 B 「Ｄ50・444号」. 생김새는 고증 추정: 76×18cm 주물판, 검게 칠한 바탕에 닦아 낸 놋쇠빛 돋을새김 「D50 444」와 테두리, 모서리 볼트 넷, 그을음과 긁힘. 살점이나 핏자국은 넣지 않는다(수위). 상태: o.front 이면 연기 상자 앞에 다는 것(같은 크기, 위 볼트 둘).',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.8, 0.018, 0.22, 0x1a1a1a, 0, 0.009, 0, { t: 0.003 }));
      g.add(S(0.76, 0.18, plateTex(o.front ? 'front' : 'side', 'D50 444'), 0, 0.0185, 0, { rx: -PI / 2 }));
      const fr = [bg(0.78, 0.008, 0.012, 0, 0.022, -0.099), bg(0.78, 0.008, 0.012, 0, 0.022, 0.099), bg(0.012, 0.008, 0.19, -0.384, 0.022, 0), bg(0.012, 0.008, 0.19, 0.384, 0.022, 0)];
      g.add(MG(fr, 0xa8893f, { edges: false }));
      const bolts = (o.front ? [[-0.34, -0.07], [0.34, -0.07]] : [[-0.36, -0.08], [0.36, -0.08], [-0.36, 0.08], [0.36, 0.08]]).map(([x, z]) => cg(0.011, 0.011, 0.012, x, 0.024, z, 0, 0, 0, 6));
      g.add(MG(bolts, 0x3a3937));
      return g;
    },
  });

  // ---------- 선로 ----------
  // Project the curved and straight beds in local metres. Three's extrusion
  // UVs restart at each segment and stretch the grit along changing slopes.
  function ballastUV(geo){
    const {position:p,uv}=geo.attributes;
    for(let i=0;i<p.count;i++){
      const u=p.getX(i),v=p.getZ(i);
      uv.setXY(i,(u+.19*v)/2.85,(v-.19*u)/2.85);
    }
    return geo;
  }
  const ballastMat=()=>MC.ballast||(MC.ballast=T.mat(0xffffff,{map:rep(tex('ballast',256,256,(x,w,h)=>{
    const r=rng(77);
    x.fillStyle='#554f48';x.fillRect(0,0,w,h);
    for(let j=0;j<1770;j++){
      const u=r()*w,v=r()*h,sz=2.2+3*r();
      const shade=['#69635b','#746e67','#615a53','#655f56','#80786e','#62594f'][j%6];
      x.beginPath();x.moveTo(u-sz,v);x.lineTo(u-.45*sz,v-.68*sz);x.lineTo(u+.4*sz,v-.73*sz);
      x.lineTo(u+sz,v+.22*sz);x.lineTo(u+.2*sz,v+.78*sz);x.lineTo(u-.7*sz,v+.6*sz);x.closePath();
      x.fillStyle=shade;x.fill();x.strokeStyle='#352f2955';x.lineWidth=.7;x.stroke();
      if(j%3===0){x.beginPath();x.moveTo(u-sz,v);x.lineTo(u-.45*sz,v-.68*sz);x.lineTo(u,v-.23*sz);x.fillStyle='#cbb89e3b';x.fill()}
    }
  }))}));
  const tieMat = () => grainMat('tie', '#3f3226', { dirt: 200 });
  function trackGeos(len, frost) {
    const ties = [], plates = [], railB = [], railH = [], fr = [];
    const nT = Math.round(len / 0.625);
    for (let i = 0; i < nT; i++) {
      const x = -len / 2 + (i + 0.5) * len / nT;
      ties.push(bg(0.2, 0.14, 2.1, x, 0.2, 0));
      [-RZ, RZ].forEach((z) => {
        plates.push(bg(0.17, 0.012, 0.19, x, 0.276, z));
        [[-0.05, z - 0.075], [0.05, z + 0.075]].forEach(([dx, zz]) => plates.push(bg(0.018, 0.03, 0.018, x + dx, 0.29, zz)));
        if (frost) fr.push(bg(0.2, 0.004, 0.5, x, 0.272, z * 0.55));
      });
    }
    [-RZ, RZ].forEach((z) => {
      railB.push(bg(len, 0.012, 0.127, 0, RB + 0.006, z), bg(len, 0.09, 0.016, 0, RB + 0.057, z));
      railH.push(bg(len, 0.042, 0.067, 0, RT - 0.021, z));
      if (frost) fr.push(bg(len, 0.004, 0.06, 0, RT + 0.002, z));
    });
    return { ties, plates, railB, railH, fr };
  }
  function ballastBed(len) {
    const sh = new THREE.Shape(); sh.moveTo(-1.9, 0); sh.lineTo(1.9, 0); sh.lineTo(1.5, 0.22); sh.lineTo(-1.5, 0.22); sh.lineTo(-1.9, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false });
    geo.rotateY(PI / 2); geo.translate(-len / 2, 0, 0);
    const m = new THREE.Mesh(ballastUV(geo), ballastMat()); m.receiveShadow = true;
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), inkLine); e.userData.ink = true; m.add(e);
    return m;
  }
  R('track-straight', {
    name: '본선 궤도 5m(1,067mm)', room: '1 화물 홈 / 2 機関庫 앞 / 3 커브 / 6 松林 / 12 陸橋', kind: 'floor', size: [5, 0.424, 3.8],
    desc: '東海道線 본선 궤도 5m 구간(고증 추정): 궤간 1,067mm, 50kgPS 레일(높이 144mm), 크레오소트 먹인 並枕木 2.1m×20cm×14cm를 0.625m 간격, 타이플레이트와 개못(犬釘), 쇄석 道床(위 폭 3.0m, 밑 3.8m, 두께 22cm — 원작 E 「道床の砂利」). 길이 방향 x. 레일 윗면 y=0.424(차량 소품을 이만큼 올린다). 상태: o.frost 이면 침목과 레일 위에 서리(C 「霜の烈しい或る朝」). o.wet 이면 이슬에 젖어 검게 번들거린다(K 「露に濡れた線路」). o.joint 이면 한쪽 끝에 레일 이음판. o.bed=false 이면 道床 없이(기관고 안).',
    build: (o = {}) => {
      const g = grp(), len = 5, tg0 = trackGeos(len, !!o.frost);
      if (o.bed !== false) g.add(ballastBed(len));
      g.add(MG(tg0.ties, 0, { mat: tieMat() }));
      g.add(MG(tg0.plates, K.ironD, { edges: false }));
      g.add(MG(tg0.railB, o.wet ? 0x2e2b28 : K.rail));
      g.add(MG(tg0.railH, o.wet ? 0xb8b4ac : K.railTop));
      if (o.frost) g.add(MG(tg0.fr, 0, { mat: gmat(0xf2f4f6, 0.75), edges: false }));
      if (o.joint) [-RZ, RZ].forEach((z) => [-1, 1].forEach((s) => g.add(B(0.6, 0.08, 0.016, K.ironD, len / 2 - 0.3, RB + 0.07, z + s * 0.022))));
      return g;
    },
  });

  // ---------- 화물 홈·上屋·화물 ----------
  const ashlarMat = () => tmat('ashlar', 256, 256, (x, w, h) => {
    x.fillStyle = '#6a655b'; x.fillRect(0, 0, w, h); const r = rng(5);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
      const v = r(); x.fillStyle = v < 0.3 ? '#8a857a' : v < 0.7 ? '#7d786d' : '#958f83';
      x.beginPath(); const cx = j * 64 + (i % 2) * 32 + 32, cy = i * 43 + 21;
      x.moveTo(cx - 28, cy - 18); x.lineTo(cx + 28, cy - 19); x.lineTo(cx + 29, cy + 19); x.lineTo(cx - 29, cy + 18); x.closePath(); x.fill();
    }
    speck(x, w, h, 300, '#3a362f', 2, 6, 0.1, 0.3);
  });
  R('freight-platform', {
    name: '화물 홈 5m 구간', room: '1 H駅 화물 홈', kind: 'floor', size: [5, 1.52, 5.05],
    desc: '444호가 05:30에 닿는 H駅 화물 홈(원작 B·C 「Ｈ駅の貨物ホーム」). 생김새는 고증 추정: 레일 윗면보다 1.1m 높은 홈(바닥에서 1.52m), 선로 쪽(−z) 벽은 間知石 쌓기에 화강암 笠石(폭 30cm, 선로 쪽으로 5cm 내밂), 위는 다진 흙과 자갈(서리), 화물차 바퀴 자국. 선로 중심에서 홈 가장자리까지 1.5m가 되게 놓는다. 길이 방향 x, 폭(z)은 o.w(기본 5m).',
    build: (o = {}) => {
      const g = grp(), L = 5, W = o.w || 5, H = 1.52;
      g.add(B(L, H - 0.15, 0.4, 0xffffff, 0, (H - 0.15) / 2, -W / 2 + 0.2, { mat: ashlarMat() }));
      g.add(B(L, H - 0.15, W - 0.4, K.earth, 0, (H - 0.15) / 2, 0.2, { ink: false }));
      g.add(B(L, 0.15, 0.3, K.stone, 0, H - 0.075, -W / 2 + 0.1 - 0.05));
      const top = tmat('platform-top', 256, 256, (x, w, h) => { x.fillStyle = '#7c776c'; x.fillRect(0, 0, w, h); speck(x, w, h, 700, '#4a463f', 2.5, 21, 0.2, 0.5); x.strokeStyle = 'rgba(40,36,30,.35)'; x.lineWidth = 8; [70, 150].forEach((yy) => { x.beginPath(); x.moveTo(0, yy); x.lineTo(w, yy + 6); x.stroke(); }); });
      g.add(B(L, 0.05, W - 0.25, 0xffffff, 0, H - 0.025, 0.125, { mat: top, ink: false }));
      for (let i = 0; i < 4; i++) g.add(B(0.02, 0.15, 0.3, 0x5d584f, -L / 2 + 1.25 * (i + 0.5), H - 0.075, -W / 2 + 0.05, { ink: false }));
      return g;
    },
  });

  const tinRoofMat = () => tmat('tin-roof', 256, 256, (x, w, h) => {
    x.fillStyle = '#5a5c5c'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 8) { x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(i, 0, 3, h); x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(i + 4, 0, 3, h); }
    speck(x, w, h, 200, '#6d4a33', 4, 8, 0.15, 0.5);
  });
  R('freight-shed', {
    name: '화물 홈 지붕과 창고 벽 5m 구간', room: '1 H駅 화물 홈', kind: 'floor', size: [5, 4.5, 5.4],
    desc: '화물 홈을 덮는 지붕(上屋)과 뒤쪽 화물 창고 벽(고증 추정: 쇼와 초기 역 화물 홈의 흔한 모습 — 헌 레일을 세운 기둥, 버팀대, 나무 서까래와 함석 물결판 지붕이 선로 쪽으로 낮아지는 외쪽 지붕, 비늘판 창고 벽에 큰 미닫이문). 기둥 둘은 홈 가장자리에서 0.7m 안(−z 쪽), 뒤 벽은 +z. y=0은 홈 바닥(방에서는 y를 1.52 올린다). 상태: o.open 이면 창고 미닫이문이 열려 있다. o.lamp 이면 서까래에 법랑 갓 전등(켜짐)을 단다.',
    build: (o = {}) => {
      const g = grp(), L = 5, zf = -2.0, zb = 2.6, hf = 3.6, hb = 4.4;
      const rails = [];
      [-1.6, 1.6].forEach((x) => {
        rails.push(bg(0.12, 0.012, 0.11, x, 0.006, zf), bg(0.016, hf - 0.02, 0.11, x, hf / 2, zf), bg(0.065, 0.03, 0.11, x, hf - 0.03, zf));
      });
      g.add(MG(rails, 0x4b4744));
      const wood = [];
      [-1.6, 1.6].forEach((x) => { wood.push(xf(new THREE.BoxGeometry(0.08, 0.08, 1.2), x, hf - 0.4, zf + 0.45, -0.75, 0, 0)); wood.push(bg(0.12, 0.2, zb - zf + 0.8, x, (hf + hb) / 2 + 0.05, (zf + zb) / 2 - 0.2, Math.atan2(hb - hf, zb - zf), 0, 0)); });
      wood.push(bg(L, 0.18, 0.12, 0, hf, zf));
      for (let i = 0; i < 6; i++) wood.push(bg(0.06, 0.08, zb - zf + 1.0, -L / 2 + 0.4 + i * 0.84, (hf + hb) / 2 + 0.17, (zf + zb) / 2 - 0.3, Math.atan2(hb - hf, zb - zf), 0, 0));
      g.add(MG(wood, K.cedarD));
      const ang = Math.atan2(hb - hf, zb - zf), rl = (zb - zf + 1.0) / Math.cos(0);
      g.add(B(L, 0.02, rl, 0xffffff, 0, (hf + hb) / 2 + 0.23, (zf + zb) / 2 - 0.3, { mat: tinRoofMat(), rx: ang }));
      const wm = tmat('shed-wall', 256, 256, (x, w, h) => { x.fillStyle = '#5e4a36'; x.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 21) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, y, w, 3); x.fillStyle = 'rgba(255,230,190,.06)'; x.fillRect(0, y + 3, w, 4); } speck(x, w, h, 120, '#1a120a', 2, 4, 0.1, 0.3); });
      g.add(B(1.5, hb, 0.08, 0xffffff, -1.75, hb / 2, zb, { mat: wm }));
      g.add(B(1.5, hb, 0.08, 0xffffff, 1.75, hb / 2, zb, { mat: wm }));
      g.add(B(2.0, hb - 2.6, 0.08, 0xffffff, 0, 2.6 + (hb - 2.6) / 2, zb, { mat: wm }));
      g.add(B(2.1, 0.06, 0.1, K.ironD, 0, 2.66, zb - 0.07));
      const dx = o.open ? 1.6 : 0;
      g.add(B(1.02, 2.6, 0.05, 0xffffff, -0.5 - dx * 0.0, 1.3, zb - 0.1, { mat: wm }));
      g.add(B(1.02, 2.6, 0.05, 0xffffff, 0.5 + dx, 1.3, zb - 0.15, { mat: wm }));
      g.add(B(0.05, 0.3, 0.04, K.ironD, 0.1 + dx, 1.2, zb - 0.19));
      if (o.lamp) {
        g.add(C(0.006, 0.006, 0.4, 0x1a1a1a, 0, hf + 0.2, zf + 1.6, { seg: 5, ink: false }));
        g.add(lathe([[0.03, 0], [0.18, -0.09], [0.2, -0.1], [0, -0.02]], K.enamelG, 0, hf + 0.02, zf + 1.6, { t: 0.004 }));
        g.add(glowBall(0.04, 0xffe0a6, 0, hf - 0.1, zf + 1.6));
      }
      return centerXZ(g);
    },
  });

  R('cargo-stack', {
    name: '화물 더미(생사 꾸러미·나무 상자)', room: '1 H駅 화물 홈', kind: 'floor', size: [1.7, 1.2, 1.1],
    desc: '하역을 기다리는 화물(고증 추정: 원작 C의 「車掌や貨物掛」가 지휘하는 하역 — 양잠 고장 B町가 있는 노선답게 거적에 싸고 새끼로 묶은 生絲 꾸러미 셋과 먹 글씨 「生絲」 「Ｙ」, 못 박은 나무 상자 둘 「Ｎ驛行」 「天地無用」). 홈 위에 둔다.',
    build: () => {
      const g = grp();
      const mat = tmat('mat-wrap', 128, 128, (x, w, h) => { x.fillStyle = '#b39a62'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(90,70,40,.5)'; for (let y = 0; y < h; y += 4) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.fillStyle = '#2a2015'; x.font = `bold 30px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('생사', w / 2, h / 2 - 10); x.font = `bold 22px ${FG}`; x.fillText('Y', w / 2, h / 2 + 26); });
      [[-0.45, 0.26, -0.2], [0.15, 0.26, -0.2], [-0.15, 0.78, -0.2]].forEach(([x, y, z]) => {
        g.add(B(0.6, 0.52, 0.55, 0xffffff, x, y, z, { mat: mat }));
        [-0.18, 0.18].forEach((dx) => g.add(B(0.025, 0.535, 0.565, 0x8a7448, x + dx, y, z, { ink: false })));
      });
      const cm = tmat('crate', 128, 128, (x, w, h) => { x.fillStyle = '#b48a58'; x.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(0, y, w, 2); } x.fillStyle = '#2a1f14'; x.font = `bold 22px ${FM}`; x.textAlign = 'center'; x.fillText('N역행', w / 2, 52); x.font = `15px ${FM}`; x.fillText('상하 주의', w / 2, 86); });
      [[0.55, 0.22, 0.25, 0.5], [0.55, 0.62, 0.25, 0.4]].forEach(([x, y, z, s]) => {
        g.add(B(s + 0.1, s * 0.85, s, 0xffffff, x, y, z, { mat: cm }));
      });
      return centerXZ(seat0(g));
    },
  });

  R('hand-lantern', {
    name: '역무원 손등불(합도등)', room: '1 H駅 화물 홈 / 12 構内', kind: 'hand', size: [0.15, 0.33, 0.17],
    desc: '원작 C: 도착한 열차를 駅助役이 「手提燈(ランプ)」을 들고 점검한다. 생김새는 고증 추정: 함석 원통 몸(지름 13cm)에 석유 기름통, 위 굴뚝 갓과 통풍 구멍, 반원 손잡이, 앞의 볼록 렌즈와 놋쇠 테, 옆의 색유리 바꾸개(흰·붉은·초록) 손잡이. 상태: o.lit 이면 렌즈가 빛난다. o.color = \'white\'(기본)·\'red\'·\'green\'.',
    build: (o = {}) => {
      const g = grp(), col = { white: 0xfff0c8, red: 0xff5040, green: 0x60e090 }[o.color || 'white'];
      g.add(C(0.065, 0.068, 0.2, 0x4a4c48, 0, 0.1, 0, { seg: 18 }));
      g.add(C(0.07, 0.07, 0.03, 0x3a3c38, 0, 0.015, 0, { seg: 18 }));
      g.add(lathe([[0.066, 0], [0.05, 0.03], [0.03, 0.05], [0.03, 0.07], [0.04, 0.075], [0, 0.08]], 0x4a4c48, 0, 0.2, 0, { t: 0.003 }));
      g.add(torus(0.06, 0.004, 0x2a2a28, 0, 0.26, 0, { arc: PI, rx: 0, ry: PI / 2, t: 0.002 }));
      g.add(C(0.045, 0.045, 0.03, K.brass, 0, 0.11, 0.07, { rx: PI / 2, seg: 18 }));
      g.add(C(0.037, 0.037, 0.004, 0, 0, 0.11, 0.086, { rx: PI / 2, mat: o.lit ? lmat(col) : gmat(0xdcdcd0, 0.6), ink: false }));
      g.add(B(0.012, 0.05, 0.02, K.brassD, 0.07, 0.15, 0.02));
      return seat0(centerXZ(g));
    },
  });

  R('platform-lamp', {
    name: '홈 전등 기둥(헌 레일 기둥)', room: '1 H駅 화물 홈 / 12 構内', kind: 'floor', size: [0.36, 4.22, 1.01],
    desc: '역 홈과 구내의 전등(고증 추정: 헌 레일을 세운 높이 4.2m 기둥, 앞으로 내민 팔과 초록 법랑 갓 백열등, 밑동 콘크리트 받침). 2월 새벽 5시 30분은 아직 캄캄해(고증: 해 뜨기 약 1시간 전) 이 전등과 手提燈이 화물 홈의 빛이다. 상태: o.lit(기본 true).',
    build: (o = {}) => {
      const g = grp(), H = 4.2;
      g.add(B(0.3, 0.1, 0.3, K.conc, 0, 0.05, 0));
      g.add(MG([bg(0.127, 0.012, 0.11, 0, 0.11, 0), bg(0.016, H - 0.1, 0.11, 0, 0.1 + (H - 0.1) / 2, 0), bg(0.067, 0.04, 0.11, 0, H, 0)], 0x4b4744));
      g.add(B(0.05, 0.05, 0.7, 0x3a3937, 0, H - 0.05, 0.35));
      g.add(M(new THREE.BoxGeometry(0.03, 0.03, 0.55).rotateX(-0.75), 0x3a3937, 0, H - 0.3, 0.2));
      g.add(C(0.006, 0.006, 0.15, 0x1a1a1a, 0, H - 0.12, 0.68, { seg: 5, ink: false }));
      g.add(lathe([[0.03, 0], [0.16, -0.08], [0.18, -0.095], [0, -0.02]], K.enamelG, 0, H - 0.18, 0.68, { t: 0.004 }));
      if (o.lit !== false) g.add(glowBall(0.035, 0xffe0a6, 0, H - 0.28, 0.68)); else g.add(T.ball(0.035, 0xdcd8cc, 0, H - 0.28, 0.68));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 2 H機関庫: 転車台·扇形機関庫·灰坑(2월 11일 07:00)
  // 기관고 바닥면은 GL=1.2m(구덩이 바닥이 y=0). 기관고 안 레일 윗면은 1.344m.
  // ======================================================================
  const GL = 1.2;
  const cinderMat = () => MC.cinder || (MC.cinder = T.mat(0xffffff, { map: rep(tex('cinder', 256, 256, (x, w, h) => {
    x.fillStyle = '#3a3835'; x.fillRect(0, 0, w, h); speck(x, w, h, 900, '#1a1918', 2.5, 31, 0.2, 0.6); speck(x, w, h, 300, '#6a665e', 2, 32, 0.1, 0.4);
  }), 0.5, 0.5) }));
  const sootConc = () => MC.sootc || (MC.sootc = T.mat(0xffffff, { map: rep(tex('soot-conc', 256, 256, (x, w, h) => {
    x.fillStyle = '#6e6b64'; x.fillRect(0, 0, w, h); speck(x, w, h, 500, '#2e2c29', 1.5, 12);
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(15,14,12,.55)'); gr.addColorStop(1, 'rgba(15,14,12,.1)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(0,0,0,.2)'; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, i * h / 5); x.lineTo(w, i * h / 5); x.stroke(); }
  }), 1, 1) }));
  // Fixed concrete pit, separate from the revolving bridge and its marks.
  // Cylinder cap UVs cover 20.6 m. The shared 256 px wall grain would
  // otherwise read as metre-wide grey squares below the train.
  const pitFloor=()=>MC.pitFloor||(MC.pitFloor=T.mat(0xffffff,{map:tex('turntable-bed',1024,1024,(x,w,h)=>{
    const r=rng(444),tau=2*Math.PI;
    x.fillStyle='#696960';x.fillRect(0,0,w,h);
    const grade=x.createRadialGradient(512,512,48,512,512,512);
    for(const [s,c] of [[0,'#17131198'],[.26,'#443b2d29'],[.8,'#cfc1a31e'],[.92,'#342b28a9'],[1,'#100f0ed3']])grade.addColorStop(s,c);
    x.fillStyle=grade;x.fillRect(0,0,w,h);
    for(let j=0;j<115;j++){
      const u=w*r(),v=h*r(),d=8+r()*69,g=x.createRadialGradient(u,v,0,u,v,d);
      g.addColorStop(0,j%4?'#2925214f':'#cec4ae48');g.addColorStop(1,'#463f3700');
      x.fillStyle=g;x.fillRect(u-d,v-d,2*d,2*d);
    }
    x.save();x.translate(512,512);
    for(let i=0;i<24;i++){
      x.rotate(tau/24);
      for(const [dy,c] of [[0,'#2b292694'],[1.6,'#d2c7af65']]){
        x.fillStyle=c;x.fillRect(66,dy,451,1.45);
      }
    }
    for(const radius of [269,271,465,482,488,496]){
      x.strokeStyle=radius%2?'#1e1b17a3':'#b8aa8a85';x.lineWidth=radius===482?4:1.6;
      x.beginPath();x.arc(0,0,radius,0,tau);x.stroke();
    }
    for(let j=0;j<240;j++){
      const t=r()*tau;x.lineWidth=r()*1.5+.5;
      x.strokeStyle=j%6?'#221c1858':'#c8b58b55';x.beginPath();
      x.arc(0,0,450+48*r(),t,t+r()*.26);x.stroke();
    }
    x.restore();
    speck(x,w,h,8600,'#211e1a',1.7,22);
    speck(x,w,h,4600,'#d1c8ad',1.4,72);
  })}));
  function slabWithHole(W, D, H, holeFn) {
    const sh = new THREE.Shape(); sh.moveTo(-W / 2, -D / 2); sh.lineTo(W / 2, -D / 2); sh.lineTo(W / 2, D / 2); sh.lineTo(-W / 2, D / 2); sh.lineTo(-W / 2, -D / 2);
    if (holeFn) sh.holes.push(holeFn());
    const geo = new THREE.ExtrudeGeometry(sh, { depth: H, bevelEnabled: false, curveSegments: 48 });
    geo.rotateX(-PI / 2);
    return geo;
  }
  R('turntable', {
    name: '20m 전차대', room: '2 H機関庫', kind: 'floor', size: [25, 2.24, 25],
    desc: '원작 C: 444호는 「転車台」 위에서 「クルリと一廻り」해 부채꼴 차고로 들어간다. 생김새는 고증 추정: D50과 炭水車를 함께 돌리는 20m 転車台 — 지름 20.6m·깊이 1.2m의 콘크리트 원형 구덩이, 바닥의 둥근 레일과 가운데 받침 기둥, 물고기 배 모양 판형 거더 두 줄(가운데 깊이 1.0m) 위의 레일, 양옆 널 통로와 쇠 난간, 양 끝 바퀴 달린 끝 대차, 사람이 밀어 돌리는 나무 押し棒 넷. 둘레 25×25m 바닥판(석탄재 깐 구내 바닥, 윗면 y=1.2)을 포함한다. y=0은 구덩이 바닥, 다리 위 레일 윗면은 y=1.344. 상태: o.angle = 다리의 회전각(라디안, 기본 0 — 다리가 x 방향).',
    build: (o = {}) => {
      const g = grp(), Rp = 10.3;
      const slab = new THREE.Mesh(slabWithHole(25, 25, GL, () => { const p = new THREE.Path(); p.absarc(0, 0, Rp, 0, PI * 2, true); return p; }), cinderMat());
      slab.receiveShadow = true; const se = new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry, 30), inkLine); se.userData.ink = true; slab.add(se); g.add(slab);
      g.add(M(new THREE.CylinderGeometry(Rp, Rp, 0.02, 64), 0, 0, 0.01, 0, { mat: pitFloor(), ink: false }));
      g.add(M(new THREE.TorusGeometry(9.9, 0.05, 6, 96).rotateX(PI / 2), K.rail, 0, 0.07, 0, { ink: false }));
      g.add(C(0.9, 1.1, 0.2, K.concD, 0, 0.1, 0, { seg: 20 }));
      g.add(C(0.35, 0.4, 0.15, K.iron, 0, 0.27, 0, { seg: 16 }));
      const br = new THREE.Group(); br.rotation.y = o.angle || 0; g.add(br);
      const L = 20, gTop = GL - 0.02;
      [-0.85, 0.85].forEach((z) => {
        const sh = new THREE.Shape(); sh.moveTo(-L / 2, 0); sh.lineTo(L / 2, 0); sh.lineTo(L / 2, -0.5); sh.quadraticCurveTo(0, -1.5, -L / 2, -0.5); sh.lineTo(-L / 2, 0);
        br.add(ext(sh, 0.025, K.loco2, 0, gTop, z - 0.0125, { edges: true }));
      });
      const fl = [], rails = [], railH = [], deck = [], hand = [], carr = [], push = [];
      [-0.85, 0.85].forEach((z) => { fl.push(bg(L, 0.03, 0.3, 0, gTop - 0.015, z)); fl.push(bg(L, 0.03, 0.3, 0, 0.0, z)); });
      for (let x = -L / 2 + 0.5; x < L / 2; x += 1.25) fl.push(bg(0.08, 0.6, 1.7, x, gTop - 0.35, 0));
      [-RZ, RZ].forEach((z) => { rails.push(bg(L, 0.012, 0.127, 0, GL + 0.006, z), bg(L, 0.09, 0.016, 0, GL + 0.057, z)); railH.push(bg(L, 0.042, 0.067, 0, GL + 0.123, z)); });
      [-1, 1].forEach((s) => {
        for (let x = -L / 2 + 0.3; x < L / 2; x += 0.22) deck.push(bg(0.2, 0.04, 0.6, x, GL - 0.04, s * 1.3));
        deck.push(bg(L, 0.08, 0.1, 0, GL - 0.1, s * 1.05), bg(L, 0.08, 0.1, 0, GL - 0.1, s * 1.58));
        for (let x = -L / 2 + 0.2; x <= L / 2; x += 2.5) hand.push(bg(0.04, 1.0, 0.04, x, GL + 0.5, s * 1.6));
        hand.push(cg(0.02, 0.02, L, 0, GL + 1.0, s * 1.6, 0, 0, PI / 2, 8), cg(0.015, 0.015, L, 0, GL + 0.5, s * 1.6, 0, 0, PI / 2, 8));
        // 끝 대차와 바퀴(둥근 레일 위)
        carr.push(bg(0.6, GL - 0.2, 2.2, s * (L / 2 - 0.3), (GL - 0.2) / 2 + 0.2, 0));
        [-0.75, 0.75].forEach((z) => carr.push(cg(0.15, 0.15, 0.1, s * (L / 2 - 0.3), 0.27, z, PI / 2, 0, 0, 14)));
        // 押し棒: 다리 끝에서 비스듬히 밖으로
        [-1, 1].forEach((t) => push.push(xf(new THREE.CylinderGeometry(0.05, 0.06, 3.2, 8).rotateZ(PI / 2), s * (L / 2 - 0.2) + s * 1.3, GL + 0.95, t * 1.9, 0, s * t * 0.6, 0)));
      });
      br.add(MG(fl, K.loco2)); br.add(MG(rails, K.rail)); br.add(MG(railH, K.railTop));
      br.add(MG(deck, 0, { mat: grainMat('deck', '#4a3d2e', { dirt: 120 }) })); br.add(MG(hand, K.ironD)); br.add(MG(carr, K.iron)); br.add(MG(push, K.cedarD));
      return g;
    },
  });

  R('roundhouse-bay', {
    name: '부채꼴 기관고 한 칸 구간(4m)', room: '2 H機関庫', kind: 'floor', size: [4, 9.2, 5.2],
    desc: '원작 C 「扇形をした機関庫(ラウンド・ハウス)」의 차고 한 칸 4m 구간(고증 추정: 쇼와 초기 철근 콘크리트 扇形庫 — 칸 경계의 콘크리트 기둥 둘(0.4m각), 그을린 들보와 평지붕 판, 선로 바로 위 연기 빼는 나무 후드와 함석 굴뚝(꼭대기 9.2m), 천창 띠). 길이 방향 x(선로 방향), 칸 폭 5.0m(z). y=0은 기관고 바닥면(방에서는 y를 1.2 올린다). 부채꼴로 벌어지는 칸 폭 차이는 무시하고 이어 놓는다. 상태: o.front 이면 転車台 쪽(−x) 끝에 입구 문틀과 바깥으로 열린 큰 나무 문 두 짝(o.closed 이면 닫힘). o.back 이면 +x 끝에 쇠틀 창이 달린 뒷벽. o.lamp 이면 들보에 법랑 갓 전등.',
    build: (o = {}) => {
      const g = grp(), L = 4, W = 5.0, H = 6.4, cm = sootConc();
      [-1, 1].forEach((s) => { g.add(B(0.4, H, 0.4, 0xffffff, L / 2 - 0.2, H / 2, s * (W / 2 - 0.2), { mat: cm })); });
      g.add(B(0.45, 0.6, W, 0xffffff, L / 2 - 0.2, H - 0.3, 0, { mat: cm }));
      [-1, 1].forEach((s) => g.add(B(L, 0.5, 0.35, 0xffffff, 0, H - 0.25, s * (W / 2 - 0.2), { mat: cm })));
      g.add(B(L, 0.15, W, 0x2b2a28, 0, H + 0.075, 0));
      g.add(B(L * 0.6, 0.35, 0.8, 0x3a3836, 0, H + 0.3, -1.6));
      g.add(B(L * 0.6, 0.3, 0.02, 0, 0, H + 0.3, -1.2, { mat: gmat(0x8a9a9a, 0.5), ink: false }));
      // 연기 후드와 굴뚝
      g.add(M(new THREE.CylinderGeometry(0.42, 0.9, 0.9, 4, 1, true).rotateY(PI / 4), 0, 0.2, H - 0.45, 0, { mat: dmat(0x3b2e22), t: 0.01 }));
      g.add(C(0.3, 0.3, 2.4, 0x3a3937, 0.2, H + 1.2, 0, { seg: 12 }));
      g.add(lathe([[0.32, 0], [0.55, 0.25], [0.2, 0.4], [0, 0.42]], 0x3a3937, 0.2, H + 2.38, 0, { t: 0.006 }));
      if (o.lamp) { g.add(C(0.006, 0.006, 0.8, 0x1a1a1a, -1.0, H - 0.4, 1.4, { ink: false, seg: 5 })); g.add(lathe([[0.03, 0], [0.18, -0.09], [0.2, -0.1], [0, -0.02]], K.enamelG, -1.0, H - 0.8, 1.4, { t: 0.004 })); g.add(glowBall(0.04, 0xffe0a6, -1.0, H - 0.9, 1.4)); }
      if (o.front) {
        [-1, 1].forEach((s) => g.add(B(0.4, H, 0.5, 0xffffff, -L / 2 + 0.2, H / 2, s * (W / 2 - 0.25), { mat: cm })));
        g.add(B(0.4, 1.2, W, 0xffffff, -L / 2 + 0.2, H - 0.6, 0, { mat: cm }));
        const dm = grainMat('rh-door', '#4a3a2a', { planks: 8, dirt: 160 });
        [-1, 1].forEach((s) => {
          const d = new THREE.Group(); d.position.set(-L / 2, 0, s * (W / 2 - 0.5)); d.rotation.y = o.closed ? 0 : s * 1.75; g.add(d);
          d.add(B(0.08, 5.1, 2.0, 0xffffff, -0.04, 2.55, -s * 1.0, { mat: dm }));
          [0.8, 2.55, 4.3].forEach((y) => d.add(B(0.1, 0.12, 2.0, K.darkWood, -0.07, y, -s * 1.0)));
        });
      }
      if (o.back) {
        g.add(B(0.3, H, W, 0xffffff, L / 2 + 0.15, H / 2, 0, { mat: cm }));
        [-1.2, 1.2].forEach((z) => {
          g.add(B(0.02, 2.4, 1.6, 0, L / 2, 3.6, z, { mat: gmat(0x8a9a9a, 0.55), ink: false }));
          const fr = []; for (let i = 0; i <= 4; i++) fr.push(bg(0.04, 2.4, 0.03, L / 2 - 0.01, 3.6, z - 0.8 + i * 0.4)); for (let j = 0; j <= 4; j++) fr.push(bg(0.04, 0.03, 1.6, L / 2 - 0.01, 2.4 + j * 0.6, z));
          g.add(MG(fr, K.ironD));
        });
      }
      return centerXZ(g);
    },
  });

  R('ash-pit', {
    name: '재 구덩이 구간 4m(차고 선로와 바닥판)', room: '2 H機関庫', kind: 'floor', size: [4, 1.344, 5],
    desc: '원작 C 「深さ三尺余りの細長い灰坑」: 차고 각 선로의 레일 사이에 파인 좁고 긴 구덩이. 사람이 들어가 기관차 배 밑에 호스로 물을 뿌리며 청소한다. 고증 추정: 폭 0.86m·깊이 0.95m(3尺 남짓), 레일은 구덩이 양쪽 콘크리트 턱에 직접 고정, 바닥 배수 홈과 석탄재. 칸 폭 5.0m 바닥판(윗면 y=1.2, 그을린 콘크리트)을 포함하며 길이 방향 x. 레일 윗면 y=1.344. 상태: o.water 이면 바닥에 청소 물이 고였다(탁한 물 — 핏빛은 쓰지 않는다, 수위). o.steps 이면 −x 끝에 내려가는 계단 셋. o.lamp 이면 구덩이 벽에 철망 씌운 작업등.',
    build: (o = {}) => {
      const g = grp(), L = 4, W = 5, pw = 0.86, pb = GL - 0.95, cm = sootConc();
      [-1, 1].forEach((s) => g.add(B(L, GL, (W - pw) / 2, 0xffffff, 0, GL / 2, s * (pw / 2 + (W - pw) / 4), { mat: cm })));
      g.add(B(L, pb, pw, 0xffffff, 0, pb / 2, 0, { mat: cm }));
      g.add(B(L, 0.02, 0.15, 0x1e1d1b, 0, pb + 0.005, 0, { ink: false }));
      const r = rng(17);
      for (let i = 0; i < 5; i++) g.add(lump(0.2 + r() * 0.3, 0.05 + r() * 0.06, 0.15 + r() * 0.2, i % 2 ? 0x2a2826 : 0x45423d, -1.6 + i * 0.8, pb + 0.03, (r() - 0.5) * 0.5, 120 + i));
      if (o.water) g.add(B(L - 0.02, 0.05, pw - 0.02, 0, 0, pb + 0.03, 0, { mat: gmat(0x3a3a34, 0.85), ink: false }));
      if (o.steps) for (let k = 0; k < 3; k++) g.add(B(0.3, (k + 1) * 0.3, pw, 0xffffff, -L / 2 + 0.15 + (2 - k) * 0.3, pb + (k + 1) * 0.15, 0, { mat: cm }));
      if (o.lamp) { g.add(B(0.16, 0.16, 0.1, K.iron, 1.0, pb + 0.65, -pw / 2 + 0.05)); g.add(T.glow(0xffe0a6, 0.1, 0.1, 0.01, 1.0, pb + 0.65, -pw / 2 + 0.105)); }
      const rails = [], railH = [], bolts = [];
      [-RZ, RZ].forEach((z) => {
        rails.push(bg(L, 0.012, 0.127, 0, GL + 0.006, z), bg(L, 0.09, 0.016, 0, GL + 0.057, z)); railH.push(bg(L, 0.042, 0.067, 0, GL + 0.123, z));
        for (let x = -L / 2 + 0.3; x < L / 2; x += 0.8) [-1, 1].forEach((t) => bolts.push(cg(0.012, 0.012, 0.03, x, GL + 0.015, z + t * 0.075, 0, 0, 0, 6)));
      });
      g.add(MG(rails, K.rail)); g.add(MG(railH, K.railTop)); g.add(MG(bolts, K.ironD, { edges: false }));
      return g;
    },
  });

  R('yard-slab', {
    name: '기관고 구내 바닥판 5m', room: '2 H機関庫', kind: 'floor', size: [5, 1.2, 5],
    desc: '転車台와 차고 사이·차고 칸 둘레를 메우는 바닥판(석탄재를 깐 구내 바닥, 윗면 y=1.2 — 기관고 소품들의 공통 바닥면). 엔진 바닥(y=0)은 구덩이 바닥과 같으므로 灰坑·転車台가 아닌 곳은 이것으로 덮는다(고증 추정).',
    build: () => {
      const g = grp();
      const m = new THREE.Mesh(xf(new THREE.BoxGeometry(5, GL, 5), 0, GL / 2, 0), cinderMat()); m.receiveShadow = true;
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), inkLine); e.userData.ink = true; m.add(e); g.add(m);
      return g;
    },
  });

  R('water-hose', {
    name: '급수전과 고무 호스', room: '2 H機関庫(灰坑 옆)', kind: 'floor', size: [1.25, 1.05, 0.75],
    desc: '원작 C: 灰坑에 든 사람이 「ゴムの水管(ホース)」로 기관차 배 밑에 물을 뿌린다. 고증 추정: 바닥에서 솟은 무쇠 給水栓(높이 1.0m, 빨간 밸브 바퀴), 거기 물린 검붉은 고무 호스 감은 더미와 놋쇠 노즐. 상태: o.running 이면 호스를 풀어 −x 쪽(灰坑 쪽)으로 늘어뜨리고 노즐에서 물이 나온다.',
    build: (o = {}) => {
      const g = grp();
      g.add(C(0.06, 0.07, 0.95, K.iron, -0.4, 0.475, 0, { seg: 12 }));
      g.add(C(0.1, 0.12, 0.06, K.iron, -0.4, 0.03, 0, { seg: 12 }));
      g.add(B(0.12, 0.1, 0.1, K.iron, -0.4, 0.8, 0.06));
      g.add(torus(0.08, 0.01, 0x9a2a22, -0.4, 1.0, 0, { rx: PI / 2 }));
      g.add(C(0.01, 0.01, 0.1, K.iron, -0.4, 0.95, 0, { seg: 6 }));
      g.add(C(0.03, 0.03, 0.1, K.brassD, -0.4, 0.8, 0.14, { rx: PI / 2, seg: 10 }));
      if (!o.running) {
        const coil = []; for (let i = 0; i < 4; i++) coil.push(tg(0.3 - i * 0.012, 0.025, 0.15, 0.03 + i * 0.045, 0, PI / 2, 0, 0, PI * 2, 28));
        g.add(MG(coil, 0x3a2422, { edges: false }));
        g.add(tube([[-0.4, 0.8, 0.18], [-0.3, 0.5, 0.25], [-0.1, 0.15, 0.3], [0.1, 0.17, 0.3]], 0.025, 0x3a2422));
        g.add(C(0.03, 0.02, 0.18, K.brass, 0.5, 0.05, 0.15, { rz: PI / 2, seg: 10 }));
      } else {
        g.add(tube([[-0.4, 0.8, 0.18], [-0.3, 0.3, 0.3], [-0.6, 0.05, 0.3], [-1.6, 0.05, 0.2], [-2.4, 0.06, 0.0]], 0.025, 0x3a2422, { ts: 48 }));
        g.add(C(0.03, 0.02, 0.18, K.brass, -2.5, 0.06, 0, { rz: PI / 2, seg: 10 }));
        g.add(lump(0.5, 0.15, 0.25, 0, -2.85, 0.07, 0, 5, { mat: gmat(0xdfe8ea, 0.45), ink: false }));
      }
      return centerXZ(g);
    },
  });

  R('iron-tongs', {
    name: '쇠 부젓가락', room: '2 H機関庫(灰坑)', kind: 'hand', size: [0.46, 0.02, 0.05],
    desc: '원작 C: 灰坑 청소 때 쓰는 「鉄火箸」. 고증 추정: 길이 45cm의 무쇠 부젓가락 한 쌍, 위쪽을 고리로 묶은 것, 끝이 가늘고 그을렸다. 이것으로 집어낸 것(살점)은 만들지 않는다 — 집어낸 것은 平田의 털 견본 종이로 대신 보여 준다(수위).',
    build: () => {
      const g = grp();
      [-0.008, 0.008].forEach((z, i) => g.add(C(0.0035, 0.006, 0.43, K.ironD, 0.0, 0.006, z + (i ? 0.012 : -0.004), { rz: PI / 2, ry: i ? -0.06 : 0.02, seg: 8, t: 0.0015 })));
      g.add(torus(0.016, 0.003, K.iron, -0.225, 0.006, 0.004, { rx: PI / 2, t: 0.0015 }));
      return centerXZ(seat0(g));
    },
  });

  R('towel-mask', {
    name: '향수 뿌린 타월 마스크', room: '2 H機関庫(灰坑)', kind: 'hand', size: [0.35, 0.05, 0.24],
    desc: '원작 C: 杉本은 피비린내를 막으려고 타월에 「安香水」를 뿌려 마스크처럼 얼굴에 대고 뒤통수에서 묶는다. 고증 추정: 흰 면 타월(파란 줄 둘)을 고리 모양으로 묶은 것, 매듭과 늘어진 두 끝, 향수에 젖은 얼룩과 그을음 손자국.',
    build: () => {
      const g = grp();
      const tm = tmat('towel', 256, 64, (x, w, h) => { x.fillStyle = '#e6e2d6'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a7aa0'; x.fillRect(0, 10, w, 5); x.fillRect(0, h - 15, w, 5); for (let i = 0; i < w; i += 3) { x.fillStyle = 'rgba(0,0,0,.05)'; x.fillRect(i, 0, 1, h); } x.fillStyle = 'rgba(150,120,170,.25)'; x.fillRect(w * 0.4, 0, w * 0.2, h); speck(x, w, h, 50, '#2a2620', 3, 2, 0.1, 0.4); });
      g.add(M(new THREE.TorusGeometry(0.09, 0.03, 8, 24, PI * 1.7).scale(1.2, 1, 0.3).rotateX(PI / 2).rotateY(0.3), 0, 0, 0.03, 0, { mat: tm, t: 0.003 }));
      g.add(lump(0.05, 0.04, 0.04, 0xe0dccf, -0.1, 0.03, 0.05, 3, { mat: tm }));
      g.add(B(0.1, 0.008, 0.04, 0, -0.15, 0.005, 0.08, { mat: tm, ry: 0.5 }));
      g.add(B(0.09, 0.008, 0.04, 0, -0.14, 0.005, 0.03, { mat: tm, ry: -0.3 }));
      return centerXZ(seat0(g));
    },
  });

  R('perfume-bottle', {
    name: '싸구려 향수병', room: '2 H機関庫(杉本의 사물함)', kind: 'hand', size: [0.05, 0.1, 0.035],
    desc: '원작 C 「安香水」. 고증 추정: 높이 10cm의 각진 압형 유리병, 유리 마개, 연보라 향수 반쯤, 제비꽃 그림과 「香水」 「菫」 종이 상표(1930년대 싸구려 제비꽃 향수를 본떴다), 그을린 손자국.',
    build: () => {
      const g = grp();
      g.add(B(0.05, 0.07, 0.035, 0, 0, 0.035, 0, { mat: gmat(0xd8e0e0, 0.4), t: 0.002 }));
      g.add(B(0.044, 0.04, 0.029, 0, 0, 0.021, 0, { mat: gmat(0xb08ab8, 0.65), ink: false }));
      g.add(C(0.009, 0.011, 0.012, 0, 0, 0.076, 0, { mat: gmat(0xd8e0e0, 0.5), seg: 8 }));
      g.add(lathe([[0, 0], [0.012, 0], [0.016, 0.01], [0.012, 0.02], [0, 0.022]], 0xd0d8d8, 0, 0.082, 0, { t: 0.0015 }));
      const lt = tex('perfume', 128, 160, (x, w, h) => { x.fillStyle = '#efe4cc'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a3a8a'; [[40, 70], [64, 60], [88, 72]].forEach(([cx, cy]) => { for (let k = 0; k < 5; k++) { const a = k * 1.256; x.beginPath(); x.ellipse(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8, 7, 5, a, 0, 7); x.fill(); } }); x.fillStyle = '#3a2a4a'; x.font = `bold 28px ${FM}`; x.textAlign = 'center'; x.fillText('향수', w / 2, 120); x.font = `20px ${FM}`; x.fillText('제비꽃', w / 2, 30); });
      g.add(S(0.036, 0.046, lt, 0, 0.037, 0.0178));
      return g;
    },
  });

  R('hair-sample-card', {
    name: '히라타의 털 견본 종이', room: '2 H機関庫(検車係)', kind: 'hand', size: [0.26, 0.012, 0.19],
    desc: '원작 C: 灰坑에서 옷가지는 하나도 없이 「妙な毛の生えた小さな肉片」만 나오자, 検車係 平田이 「人間の肉片にしては毛が硬くて太過ぎる」고 하고, 노인들이 「黒豚の下腹部の皮膚」로 판정한다. 살점은 소품으로 만들지 않고(수위), 平田이 털만 뽑아 붙인 비교 견본 종이로 대신한다(게임 창작): 기관고 전표 뒷면에 종이테이프로 붙인 세 묶음 — 「人髪」(가늘고 부드러운 검은 털), 「黒豚」(굵고 뻣뻣한 검은 털, 끝이 갈라짐), 「白豚」(굵은 흰 털) — 과 연필 글씨 「毛ガ硬クテ太過ギル」. 플레이어가 灰坑에서 나온 털(아이템)과 맞춰 보는 비교 퍼즐.',
    build: () => {
      const g = grp();
      const t = tex('hair-card', 384, 280, (x, w, h) => {
        paperBase(x, w, h, { bg: '#e4dcc4', n: 140, seed: 51, stains: [[0.85, 0.85, 0.12, 'rgba(40,30,20,.35)']] });
        x.strokeStyle = 'rgba(120,60,50,.45)'; x.lineWidth = 1; for (let i = 0; i < 3; i++) x.strokeRect(20 + i * 120, 40, 104, 170);
        x.fillStyle = '#2a2520'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 26px ${FM}`;
        ['사람 털', '흑돼지', '흰 돼지'].forEach((s, i) => x.fillText(s, 72 + i * 120, 236));
        x.font = `18px ${FM}`; x.fillText('털이 너무 뻣뻣하고 굵다　히라타', w / 2, 20);
        x.fillStyle = 'rgba(210,200,160,.8)'; for (let i = 0; i < 3; i++) x.fillRect(32 + i * 120, 110, 80, 26);
      });
      g.add(B(0.26, 0.003, 0.19, 0xe4dcc4, 0, 0.0015, 0, { t: 0.001 }));
      g.add(S(0.26, 0.19, t, 0, 0.0032, 0, { rx: -PI / 2 }));
      const r = rng(61), fine = [], coarse = [], white = [];
      for (let i = 0; i < 14; i++) fine.push(cg(0.0003, 0.0003, 0.08 + r() * 0.02, -0.081 + (r() - 0.5) * 0.02, 0.0045, 0.0 + (r() - 0.5) * 0.02, PI / 2, 0, (r() - 0.5) * 0.4, 4));
      for (let i = 0; i < 9; i++) coarse.push(cg(0.0009, 0.0006, 0.06 + r() * 0.02, 0.0 + (r() - 0.5) * 0.02, 0.0045, 0.0 + (r() - 0.5) * 0.02, PI / 2, 0, (r() - 0.5) * 0.5, 4));
      for (let i = 0; i < 9; i++) white.push(cg(0.0009, 0.0006, 0.06 + r() * 0.02, 0.081 + (r() - 0.5) * 0.02, 0.0045, 0.0 + (r() - 0.5) * 0.02, PI / 2, 0, (r() - 0.5) * 0.5, 4));
      g.add(MG(fine, 0x1a1816, { edges: false })); g.add(MG(coarse, 0x141210, { edges: false })); g.add(MG(white, 0xe8e2d0, { edges: false }));
      return g;
    },
  });

  R('inspection-hammer', {
    name: '검차 망치', room: '2 H機関庫 / 1 화물 홈', kind: 'hand', size: [0.85, 0.04, 0.1],
    desc: '検車係(平田)가 바퀴와 볼트를 두드려 소리로 이상을 찾는 자루 긴 작은 망치(고증 추정: 떡갈나무 자루 80cm, 강철 머리 10cm, 손때 묻은 자루 끝). 원작 C의 検車係 平田의 직업 소품.',
    build: () => {
      const g = grp();
      g.add(C(0.011, 0.014, 0.8, K.cedar, -0.03, 0.014, 0, { rz: PI / 2, seg: 8 }));
      g.add(C(0.016, 0.016, 0.1, K.steelD, 0.38, 0.02, 0, { rx: PI / 2, seg: 10 }));
      g.add(B(0.12, 0.006, 0.03, 0x4a3420, -0.36, 0.022, 0, { ink: false }));
      return centerXZ(seat0(g));
    },
  });

  // ======================================================================
  // 3 B 커브 현장(3월 5일 월요일 오후) — 안쪽 松林, 바깥쪽 桑畑
  // ======================================================================
  R('track-curve', {
    name: '커브 궤도 20m(반지름 300m, 캔트)', room: '3 B 커브 / 6 松林 잠복', kind: 'floor', size: [20.06, 0.48, 3.97],
    desc: '원작 E: B駅에서 H쪽으로 1哩가 채 안 되는 복선 커브. 커브 안쪽(上り線 쪽)은 松林, 바깥쪽(下り線 쪽)은 桑畑. 「道床の砂利」. 원작에 반지름이 없어 고증 추정: 반지름 300m, 바깥 레일을 6cm 올린 캔트, 침목·레일·道床은 track-straight와 같은 단면. 기관차가 숲에 가려 커브 너머를 미리 못 본다는 片山의 추리(E)를 몸으로 느끼게 하는 곳. 복선은 이 소품 둘을 선로 중심 간격 3.6m로 나란히 놓는다(上り線이 안쪽 북, 下り線이 바깥 남). 현의 방향이 x, 원점은 경계 상자 중심, 굽은 안쪽이 −z. 상태: o.r(반지름 m, 기본 300), o.len(호 길이, 기본 20), o.cant(기본 0.06), o.dir = −1 이면 안쪽이 +z. o.wet 이면 이슬에 젖은 레일.',
    build: (o = {}) => {
      const g = grp(), Rr = o.r || 300, len = o.len || 20, cant = o.cant != null ? o.cant : 0.06, side = o.dir === -1 ? -1 : 1;
      const Th = len / Rr, P = (th, d) => [Rr * Math.sin(th) + d * Math.sin(side * th), side * Rr * (Math.cos(th) - 1) + d * Math.cos(side * th)];
      const tilt = -side * Math.asin(cant / (2 * RZ));
      const ties = [], plates = [], railB = [], railH = [], bal = [];
      const nT = Math.round(len / 0.625);
      for (let i = 0; i < nT; i++) {
        const th = -Th / 2 + (i + 0.5) * Th / nT, psi = side * th, [x, z] = P(th, 0);
        const tgeo = new THREE.BoxGeometry(0.2, 0.14, 2.1); tgeo.rotateX(tilt); tgeo.rotateY(psi); tgeo.translate(x, 0.2 + cant / 2, z); ties.push(tgeo);
        [-RZ, RZ].forEach((d) => { const [px, pz] = P(th, d), up = (d * side > 0 ? cant : 0); const pg = new THREE.BoxGeometry(0.17, 0.012, 0.19); pg.rotateY(psi); pg.translate(px, 0.276 + up, pz); plates.push(pg); });
      }
      const nS = Math.round(len / 1.25);
      for (let i = 0; i < nS; i++) {
        const t0 = -Th / 2 + i * Th / nS, t1 = t0 + Th / nS, tm = (t0 + t1) / 2, psi = side * tm, sl = Rr * Th / nS * 1.01;
        [-RZ, RZ].forEach((d) => {
          const [x, z] = P(tm, d), up = (d * side > 0 ? cant : 0);
          [[0.127, 0.012, RB + 0.006, railB], [0.016, 0.09, RB + 0.057, railB], [0.067, 0.042, RT - 0.021, railH]].forEach(([w, h, y, L]) => { const b = new THREE.BoxGeometry(sl, h, w); b.rotateY(psi); b.translate(x, y + up, z); L.push(b); });
        });
        const sh = new THREE.Shape(); sh.moveTo(-1.9, 0); sh.lineTo(1.9, 0); sh.lineTo(1.5, 0.22 + cant / 2); sh.lineTo(-1.5, 0.22 + cant / 2); sh.lineTo(-1.9, 0);
        const bgeo = new THREE.ExtrudeGeometry(sh, { depth: sl * 1.02, bevelEnabled: false });
        bgeo.translate(0, 0, -sl * 0.51); bgeo.rotateY(PI / 2 + psi);
        const [bx, bz] = P(tm, 0); bgeo.translate(bx, 0, bz); bal.push(ballastUV(bgeo));
      }
      g.add(MG(bal, 0, { mat: ballastMat(), edges:false }));
      g.add(MG(ties, 0, { mat: tieMat() }));
      g.add(MG(plates, K.ironD, { edges: false }));
      g.add(MG(railB, o.wet ? 0x2e2b28 : K.rail));
      g.add(MG(railH, o.wet ? 0xb8b4ac : K.railTop));
      return centerXZ(g);
    },
  });

  R('mile-post', {
    name: '콘크리트 이정표(마일 표지)', room: '3 B 커브 / 6 松林 잠복', kind: 'floor', size: [0.22, 1.1, 0.22],
    desc: '원작 E 「数字の書かれたコンクリートの里程標」: 돼지를 묶은 짚 새끼의 한쪽 끝이 매번 여기 남아 있었다(「里程標と…四頭釘の頭」). 고증 추정: 땅 위 1.0m의 사각 콘크리트 말뚝(18cm각, 위가 네모뿔로 깎임), 흰 칠 위 검은 숫자 「237」(선로 쪽 두 면 — 숫자는 게임 설정), 밑동 콘크리트 받침, 이끼와 흙탕 자국. 선로의 上り線 바깥쪽(숲 쪽)에 선다. 상태: o.rope 이면 밑동에 끊긴 藁縄 매듭이 남아 있다.',
    build: (o = {}) => {
      const g = grp();
      const t = tex('milepost', 96, 256, (x, w, h) => {
        x.fillStyle = '#d9d4c4'; x.fillRect(0, 0, w, h); speck(x, w, h, 140, '#6a665e', 2, 3, 0.1, 0.35);
        x.fillStyle = '#1d1d1d'; x.font = `bold 40px ${FG}`; x.textAlign = 'center'; x.textBaseline = 'middle'; vt(x, '237', w / 2, 60, 40, 1.15);
        const gr = x.createLinearGradient(0, h * 0.7, 0, h); gr.addColorStop(0, 'rgba(70,90,50,0)'); gr.addColorStop(1, 'rgba(70,80,50,.55)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      });
      const pm = T.mat(0xffffff, { map: t });
      g.add(B(0.22, 0.1, 0.22, K.concD, 0, 0.05, 0));
      g.add(B(0.18, 0.88, 0.18, 0xd9d4c4, 0, 0.54, 0, { mat: pm }));
      g.add(M(new THREE.ConeGeometry(0.127, 0.12, 4, 1).rotateY(PI / 4), 0xd0cbbb, 0, 1.04, 0, { t: 0.004, edges: true }));
      if (o.rope) {
        g.add(torus(0.1, 0.012, K.strawD, 0, 0.2, 0, { rx: PI / 2, ts: 20, t: 0.002 }));
        g.add(lump(0.05, 0.04, 0.05, K.strawD, 0.1, 0.2, 0.06, 4));
        g.add(tube([[0.12, 0.2, 0.07], [0.18, 0.12, 0.12], [0.2, 0.03, 0.14]], 0.01, K.strawD));
      }
      return g;
    },
  });

  R('rail-chock', {
    name: '버팀목과 네모 머리 못', room: '3 B 커브 / 6 松林 잠복', kind: 'floor', size: [0.8, 0.12, 0.1],
    desc: '원작 E: 커브에서 레일이 밀려 나가는 것(匐進)을 막으려고 레일에 붙여 침목 위에 박은 止木의 못 — 「四頭釘」의 머리가 「普通五分位」(약 1.5cm) 튀어나와 짚 새끼를 걸 수 있었다. 「軌条の外側の止木の釘」. 고증 추정: 침목 두 개에 걸치는 밤나무 각목(80×10×10cm, 크레오소트로 검다), 침목마다 네모 머리 큰 못 둘(머리 2.4cm각, 1.5cm 돌출). 궤도 소품의 침목 위(y=0.27), 上り線 남쪽 레일 바깥에 레일과 나란히 놓는다. 상태: o.rope 이면 못 하나에 끊긴 짚 새끼 끄트머리가 감겨 있다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.8, 0.1, 0.1, 0x3a2e22, 0, 0.05, 0));
      const nails = [];
      [-0.3125, 0.3125].forEach((x) => [-0.03, 0.03].forEach((dz) => { nails.push(bg(0.024, 0.015, 0.024, x + dz, 0.1075, dz * 0.5)); nails.push(bg(0.012, 0.01, 0.012, x + dz, 0.097, dz * 0.5)); }));
      g.add(MG(nails, 0x4a4440));
      if (o.rope) {
        g.add(torus(0.02, 0.006, K.strawD, 0.2825, 0.108, -0.015, { rx: PI / 2, ts: 14, t: 0.0015 }));
        g.add(tube([[0.29, 0.108, 0.0], [0.33, 0.1, 0.04], [0.36, 0.07, 0.055]], 0.006, K.strawD));
      }
      return g;
    },
  });

  const strawTex = () => MC.strawrope || (MC.strawrope = T.mat(0xffffff, { map: rep(tex('straw-rope', 128, 32, (x, w, h) => {
    x.fillStyle = '#b8a26a'; x.fillRect(0, 0, w, h);
    for (let i = -4; i < 20; i++) { x.fillStyle = i % 2 ? 'rgba(90,70,30,.45)' : 'rgba(230,210,150,.3)'; x.beginPath(); x.moveTo(i * 8, 0); x.lineTo(i * 8 + 5, 0); x.lineTo(i * 8 + 5 + h * 0.7, h); x.lineTo(i * 8 + h * 0.7, h); x.closePath(); x.fill(); }
  }), 4, 1) }));
  R('straw-rope-end', {
    name: '짚 새끼 끄트머리', room: '3 B 커브 / 6 松林 잠복', kind: 'hand', size: [0.26, 0.03, 0.07],
    desc: '원작 E 「普通の藁縄の切れ端」: 里程標와 四頭釘 머리 양쪽에 매번 남아 있던 끄트머리. 「軌条の外側の止木の釘と、反対側にある里程標との間へ縄を渡し」 그 가운데에 돼지를 묶었다는 증거. 고증 추정: 지름 1.2cm 두 가닥 꼰 짚 새끼 25cm, 한쪽 끝은 옭매듭, 다른 끝은 끊겨 짚이 풀렸다. 상태: o.at = \'post\'(里程標 쪽 — 큰 고리 매듭) 또는 \'nail\'(못 쪽 — 작은 감은 자국, 기본).',
    build: (o = {}) => {
      const g = grp();
      g.add(tube([[-0.12, 0.006, 0.0], [-0.05, 0.006, 0.02], [0.03, 0.006, -0.01], [0.1, 0.006, 0.01]], 0.006, 0, { mat: strawTex(), ts: 30 }));
      if (o.at === 'post') g.add(torus(0.025, 0.006, 0, -0.14, 0.006, 0.0, { rx: PI / 2, mat: strawTex() }));
      else g.add(lump(0.025, 0.014, 0.02, K.strawD, -0.125, 0.007, 0, 9));
      const fr = []; const r = rng(3);
      for (let i = 0; i < 10; i++) fr.push(cg(0.0008, 0.0006, 0.03 + r() * 0.02, 0.115 + r() * 0.01, 0.005, (r() - 0.5) * 0.03, 0, (r() - 0.5) * 1.2, PI / 2 + (r() - 0.5) * 0.5, 4));
      g.add(MG(fr, 0xc9b37a, { edges: false }));
      return centerXZ(seat0(g));
    },
  });

  // ---------- 소나무 ----------
  const barkMat = (aka) => tmat(aka ? 'bark-aka' : 'bark-kuro', 128, 256, (x, w, h) => {
    x.fillStyle = aka ? '#6a4a38' : '#4a4038'; x.fillRect(0, 0, w, h); const r = rng(aka ? 5 : 6);
    for (let i = 0; i < 90; i++) { const px = r() * w, py = r() * h, pw = 10 + r() * 22, ph = 12 + r() * 30; x.fillStyle = aka ? `rgba(${150 + r() * 40 | 0},${80 + r() * 30 | 0},${50 + r() * 20 | 0},.55)` : `rgba(${90 + r() * 30 | 0},${80 + r() * 25 | 0},${70 + r() * 20 | 0},.5)`; x.fillRect(px, py, pw, ph); x.strokeStyle = 'rgba(15,10,6,.6)'; x.lineWidth = 2; x.strokeRect(px, py, pw, ph); }
    if (aka) { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(190,100,60,.55)'); gr.addColorStop(0.5, 'rgba(190,100,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }
  });
  R('pine-tree', {
    name: '소나무(곰솔/적송)', room: '3 B 커브 / 6 松林 잠복', kind: 'floor', size: [6.16, 10.66, 3.91],
    desc: '원작 E·G: 커브 안쪽 上り線을 따라 이어진 「松林」, 그 관목 사이에 片山과 吉岡이 숨었다. 고증 추정: 東海道 연선의 곰솔(クロマツ, 기본) — 키 약 11m, 밑동 지름 36cm, 조금 굽은 줄기와 거북등 껍질, 위쪽에 층층이 뭉친 솔잎 구름과 가지. 숲은 여러 그루를 크기·회전을 바꿔 심는다. 상태: o.kind = \'aka\' 이면 적송(윗줄기가 붉다). o.h = 키(m, 기본 11 — 비례로 키운다). o.seed = 모양을 바꾸는 수.',
    build: (o = {}) => {
      const g = grp(), h = o.h || 11, k = h / 11, r = rng(o.seed || 1), aka = o.kind === 'aka';
      const lean = (r() - 0.5) * 0.6;
      const pts = [[0, 0, 0], [lean * 0.3, 3 * k, 0.1], [lean * 0.7, 6 * k, -0.15], [lean, 8.6 * k, 0.1]];
      g.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 24, 0.17 * k, 8, false), 0, 0, 0, 0, { mat: barkMat(aka), t: 0.01 }));
      g.add(C(0.15 * k, 0.26 * k, 0.5 * k, K.pineBark, 0, 0.25 * k, 0, { mat: barkMat(aka), seg: 8 }));
      const fol = [], br = [];
      for (let i = 0; i < 7; i++) {
        const a = i * 2.4 + r(), y = (5.2 + i * 0.75) * k, len = (2.4 - i * 0.22) * k;
        const bx = lean * (y / (8.6 * k)) , ex = bx + Math.cos(a) * len, ez = Math.sin(a) * len, ey = y + 0.4 * k;
        br.push(xf(new THREE.CylinderGeometry(0.04 * k, 0.08 * k, len, 6).rotateZ(-PI / 2 + 0.25).rotateY(-a), bx + Math.cos(a) * len / 2, y + 0.2 * k, Math.sin(a) * len / 2));
        fol.push(xf(lumpGeo((1.7 - i * 0.08) * k, 0.65 * k, (1.3 - i * 0.05) * k, 200 + i + (o.seed || 1) * 10, 1, 0.3), ex, ey, ez, 0, -a, 0));
      }
      fol.push(xf(lumpGeo(1.6 * k, 0.9 * k, 1.4 * k, 300 + (o.seed || 1), 1, 0.3), lean, 10.2 * k, 0));
      g.add(MG(br, 0, { mat: barkMat(aka), edges: false }));
      const fm = MC['fol'] || (MC['fol'] = T.mat(0xffffff, { map: tex('pine-fol', 128, 128, (x, w, h) => { x.fillStyle = '#2f4a2e'; x.fillRect(0, 0, w, h); const rr = rng(4); for (let i = 0; i < 400; i++) { x.strokeStyle = rr() < 0.5 ? 'rgba(80,110,70,.5)' : 'rgba(15,30,15,.6)'; x.lineWidth = 1; const px = rr() * w, py = rr() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rr() - 0.5) * 8, py - 6); x.stroke(); } }) }));
      g.add(MG(fol, 0, { mat: fm, angle: 50 }));
      return centerXZ(g);
    },
  });

  R('mulberry-patch', {
    name: '뽕밭 4×4m(3월, 잎 없는 그루터기)', room: '3 B 커브 / 5 豚舎 가는 길', kind: 'floor', size: [4, 1.44, 4],
    desc: '원작 E: 커브 바깥쪽 下り線을 따라 「一面の桑畑」, 그 사이로 B町 쪽 「野道」가 난다. 고증 추정: 3월 초의 뽕밭 — 이랑 간격 1.8m 두 줄, 그루 간격 0.8m, 겨울에 잘라 낸 혹 같은 그루터기(높이 0.5~0.7m)에서 지난해 가지 몇 개를 짚으로 묶어 세운 모습, 흙 이랑. 여러 개를 이어 밭을 만든다.',
    build: () => {
      const g = grp(), r = rng(13);
      const ridges = [], stumps = [], twigs = [], ties = [];
      // The farm patch shares its northern 0.90 m with the walking trail.
      // Keep both rows of stumps, but end the soil at the edge of the path.
      const farm=G.Play?.cur?.themeId===ID&&G.Play.cur.n===5;
      ridges.push(bg(4,.02,farm?3.1:4,0,.01,farm?.45:0));
      (farm?[-.58,1]:[-1,1]).forEach((z) => {
        ridges.push(xf(new THREE.CylinderGeometry(0.45, 0.45, 4, 8, 1, false, 0, PI).rotateZ(PI / 2).scale(1, 0.35, 1), 0, 0, z));
        for (let i = 0; i < 5; i++) {
          const x = -1.6 + i * 0.8 + (r() - 0.5) * 0.1, hh = 0.5 + r() * 0.2;
          stumps.push(cg(0.05, 0.07, hh, x, hh / 2 + 0.1, z, 0, 0, (r() - 0.5) * 0.2, 7));
          stumps.push(sg(0.09, x, hh + 0.1, z, 1, 0.8, 1, 7));
          for (let t = 0; t < 6; t++) twigs.push(cg(0.008, 0.014, 0.55 + r() * 0.2, x + (r() - 0.5) * 0.12, hh + 0.42, z + (r() - 0.5) * 0.12, (r() - 0.5) * 0.25, 0, (r() - 0.5) * 0.25, 5));
          ties.push(tg(0.06, 0.012, x, hh + 0.45, z, PI / 2, 0, 0, PI * 2, 12));
        }
      });
      g.add(MG(ridges, 0, { mat: tmat('field-soil', 128, 128, (x, w, h) => { x.fillStyle = '#5a4a38'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#3a2e22', 2, 8, 0.2, 0.5); }), edges: false }));
      g.add(MG(stumps, 0x6b5a45)); g.add(MG(twigs, 0x7a6450, { edges: false })); g.add(MG(ties, K.strawD, { edges: false }));
      return g;
    },
  });

  R('telegraph-pole', {
    name: '선로 옆 전신주', room: '3 B 커브 / 6 松林 / 12 構内', kind: 'floor', size: [1.8, 8, 0.24],
    desc: '선로를 따라 늘어선 철도 전신주(고증 추정: 크레오소트 먹인 삼나무 기둥 8m, 腕木 셋, 흰 사기 碍子 16개, 번호표). 커브 현장과 잠복 장소의 거리·방향 표지. 전선은 엔진에서 기둥 사이에 긋는다.',
    build: () => {
      const g = grp();
      g.add(C(0.1, 0.13, 8, 0x3e3226, 0, 4, 0, { seg: 10 }));
      const arms = [], ins = [];
      [7.6, 7.1, 6.6].forEach((y, i) => {
        const w = 1.8 - i * 0.3; arms.push(bg(w, 0.09, 0.1, 0, y, 0)); arms.push(rodG(-0.5, y - 0.45, 0, y - 0.05, 0.07, 0.03, 0.04)); arms.push(rodG(0.5, y - 0.45, 0, y - 0.05, 0.07, 0.03, 0.04));
        for (let k = 0; k < (i === 0 ? 6 : 5); k++) { const x = -w / 2 + 0.1 + k * (w - 0.2) / ((i === 0 ? 6 : 5) - 1); ins.push(cg(0.03, 0.035, 0.09, x, y + 0.1, 0, 0, 0, 0, 8)); ins.push(cg(0.008, 0.008, 0.05, x, y + 0.04, 0, 0, 0, 0, 5)); }
      });
      g.add(MG(arms, K.cedarD)); g.add(MG(ins, K.white, { edges: false }));
      g.add(B(0.12, 0.16, 0.01, K.enamel, 0, 2.2, 0.125, { t: 0.002 }));
      return centerXZ(g);
    },
  });

  R('grass-verge', {
    name: '마른 풀 둑 2m', room: '3 B 커브 / 6 松林 / 12 陸橋', kind: 'floor', size: [2, 0.45, 1],
    desc: '선로 둑과 숲 가장자리의 겨울 마른 풀(고증 추정: 띠·억새 그루가 누렇게 마른 것). 道床 바깥 비탈과 길섶을 덮는다. 상태: o.frost 이면 서리.',
    build: (o = {}) => {
      const g = grp(), r = rng(o.seed || 2), bl = [];
      for (let i = 0; i < 22; i++) {
        const x = -0.9 + r() * 1.8, z = -0.4 + r() * 0.8;
        for (let k = 0; k < 4; k++) { const hh = 0.2 + r() * 0.22; bl.push(xf(new THREE.BoxGeometry(0.012, hh, 0.004), x + (r() - 0.5) * 0.06, hh / 2, z + (r() - 0.5) * 0.06, (r() - 0.5) * 0.6, r() * 3, (r() - 0.5) * 0.6)); }
      }
      g.add(MG(bl, o.frost ? 0xc8c4b0 : 0x9a8a5a, { edges: false }));
      g.add(B(2, 0.03, 1, 0x5a4a36, 0, 0.015, 0, { ink: false }));
      return g;
    },
  });

  // ======================================================================
  // 4 B町 巡査派出所(3월 5일 오후 4시)
  // ======================================================================
  const plankWall = (key, base) => tmat(key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 26) { x.fillStyle = 'rgba(0,0,0,.32)'; x.fillRect(0, y, w, 3); x.fillStyle = 'rgba(255,230,190,.05)'; x.fillRect(0, y + 3, w, 6); }
    speck(x, w, h, 120, '#1a120a', 2, key.length, 0.08, 0.25);
  });
  const tileRoof = () => tmat('kawara', 256, 256, (x, w, h) => {
    x.fillStyle = '#4a4d52'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 21) { x.fillStyle = 'rgba(255,255,255,.1)'; x.fillRect(i, 0, 8, h); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(i + 14, 0, 4, h); }
    for (let y = 0; y < h; y += 32) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, y, w, 3); }
  });
  R('police-box', {
    name: 'B읍 순사 파출소(목조 단층)', room: '4 B町 派出所', kind: 'floor', size: [4.19, 3.51, 3.76],
    desc: '원작 F: 片山 일행이 桑畑 野道를 지나 「Ｂ町の巡査派出所」에 들러 安藤 巡査를 만난다. 생김새는 고증 추정(쇼와 초기 시골 派出所): 間口 2間(3.64m)×奥行 1.5間(2.73m) 목조 단층, 비늘판 벽, 기와 맞배지붕(처마 끝 2.55m, 용마루 3.66m), 앞면(+z) 가운데 유리 미닫이 두 짝과 양옆 유리창, 출입구 위 붉은 유리 공 전등, 문 옆 세로 간판 「Ｂ町巡査派出所」, 앞 처마와 한 단 돌계단. 안은 널마루와 판벽, 뒷벽 선반. 상태: o.open 이면 미닫이 한 짝이 열려 있다. o.lit 이면 붉은 전등과 안의 전구가 켜진다(저녁).',
    build: (o = {}) => {
      const g = grp(), W = 3.64, D = 2.73, eave = 2.55, ridge = 3.4, wm = plankWall('pb-wall', '#6a5238');
      g.add(B(W, 0.12, D, 0xffffff, 0, 0.06, 0, { mat: grainMat('pb-floor', '#6a5038', { planks: 9, dirt: 60 }) }));
      g.add(B(W, eave, 0.06, 0xffffff, 0, eave / 2, -D / 2 + 0.03, { mat: wm }));
      [-1, 1].forEach((s) => {
        g.add(B(0.06, eave, D, 0xffffff, s * (W / 2 - 0.03), eave / 2, 0, { mat: wm }));
        const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(0, ridge - eave); sh.lineTo(-D / 2, 0);
        g.add(M(new THREE.ShapeGeometry(sh).rotateY(PI / 2), 0, s * (W / 2 - 0.03), eave, 0, { mat: dmat(0x5e4832), ink: false }));
        g.add(B(0.6, eave, 0.06, 0xffffff, s * (W / 2 - 0.3), eave / 2, D / 2 - 0.03, { mat: wm }));
        g.add(B(0.55, 0.85, 0.07, K.cedarD, s * (W / 2 - 0.88), 0.45, D / 2 - 0.035));
        g.add(B(0.55, 0.95, 0.04, 0, s * (W / 2 - 0.88), 1.4, D / 2 - 0.035, { mat: gmat(0xcfdcdc, 0.3), ink: false }));
        const f = []; [0.93, 1.4, 1.87].forEach((y) => f.push(bg(0.55, 0.03, 0.05, s * (W / 2 - 0.88), y, D / 2 - 0.03))); f.push(bg(0.03, 0.95, 0.05, s * (W / 2 - 0.88), 1.4, D / 2 - 0.03)); g.add(MG(f, K.cedarD));
      });
      g.add(B(W, eave - 1.9, 0.06, 0xffffff, 0, 1.9 + (eave - 1.9) / 2, D / 2 - 0.03, { mat: wm }));
      // 유리 미닫이 두 짝
      const op = o.open ? 0.6 : 0;
      [[-0.3, D / 2 - 0.02], [0.3 + op, D / 2 - 0.06]].forEach(([x, z]) => {
        const f = [bg(0.62, 0.05, 0.04, x, 1.86, z), bg(0.62, 0.2, 0.04, x, 0.22, z), bg(0.04, 1.7, 0.04, x - 0.29, 1.03, z), bg(0.04, 1.7, 0.04, x + 0.29, 1.03, z), bg(0.56, 0.03, 0.04, x, 1.1, z)];
        g.add(MG(f, K.cedarD)); g.add(B(0.56, 1.5, 0.005, 0, x, 1.08, z, { mat: gmat(0xcfdcdc, 0.3), ink: false }));
      });
      // 지붕
      const ang = Math.atan2(ridge - eave, D / 2), rl = Math.hypot(ridge - eave, D / 2) + 0.55;
      [-1, 1].forEach((s) => g.add(B(W + 0.5, 0.06, rl, 0xffffff, 0, (eave + ridge) / 2 + 0.03 - 0.12, s * (D / 4 + 0.25), { mat: tileRoof(), rx: s * ang })));
      g.add(B(W + 0.55, 0.14, 0.18, 0x3a3d42, 0, ridge + 0.04, 0));
      // 붉은 전등·간판·돌계단
      g.add(B(0.05, 0.05, 0.45, K.ironD, 0, 2.2, D / 2 + 0.22));
      g.add(T.ball(0.11, 0, 0, 2.05, D / 2 + 0.42, { mat: o.lit ? lmat(0xff5040) : T.mat(0xa83a30), t: 0.004 }));
      g.add(B(0.26, 1.2, 0.03, 0xe6e0d0, W / 2 - 0.85, 1.5, D / 2 + 0.02));
      g.add(S(0.24, 1.18, signTex('pb', 'B읍순사파출소', { vert: true, fs: 44, bg: '#e6e0d0', fg: '#1d1a16', border: false }), W / 2 - 0.85, 1.5, D / 2 + 0.037));
      g.add(B(1.5, 0.15, 0.45, K.stone, 0, 0.075, D / 2 + 0.25));
      // 안: 뒷벽 선반과 전구
      g.add(B(1.6, 0.03, 0.3, K.cedar, -0.6, 1.7, -D / 2 + 0.2));
      [-1.2, -0.3].forEach((x) => g.add(B(0.03, 0.2, 0.25, K.cedarD, x, 1.6, -D / 2 + 0.18)));
      g.add(C(0.005, 0.005, 0.4, 0x1a1a1a, 0, eave - 0.2, 0, { seg: 5, ink: false }));
      g.add(o.lit ? glowBall(0.04, 0xffe0a6, 0, eave - 0.42, 0) : T.ball(0.04, 0xdcd8cc, 0, eave - 0.42, 0));
      return centerXZ(g);
    },
  });

  R('police-desk', {
    name: '파출소 책상과 의자', room: '4 B町 派出所', kind: 'floor', size: [1.0, 0.92, 1.05],
    desc: '安藤 巡査의 외짝 서랍 책상(고증 추정: 삼나무 니스 칠 1.0×0.6m, 높이 0.74m, 오른쪽 서랍 셋)과 곡목 의자, 위에 잉크병과 펜, 압지, 순찰 장부. 앞(+z)이 의자 쪽(출입구를 보고 앉는다).',
    build: () => {
      const g = grp(), top = 0.74, vm = grainMat('desk-v', '#6a4529');
      g.add(B(1.0, 0.035, 0.6, 0xffffff, 0, top - 0.0175, -0.2, { mat: vm }));
      g.add(B(0.35, top - 0.04, 0.56, 0xffffff, 0.31, (top - 0.04) / 2, -0.2, { mat: vm }));
      [0.15, 0.36, 0.57].forEach((y) => { g.add(B(0.31, 0.18, 0.01, K.varnishD, 0.31, y, 0.085, { ink: false })); g.add(B(0.06, 0.015, 0.02, K.brass, 0.31, y, 0.095, { t: 0.002 })); });
      [[-0.46, -0.46], [-0.46, 0.06]].forEach(([x, z]) => g.add(B(0.04, top - 0.04, 0.04, K.varnish, x, (top - 0.04) / 2, z)));
      g.add(B(0.02, 0.2, 0.52, K.varnish, -0.46, 0.15, -0.2));
      g.add(B(0.36, 0.005, 0.26, 0x3a4a5a, -0.15, top + 0.003, -0.2, { ink: false }));
      g.add(B(0.06, 0.05, 0.06, 0x1a2430, -0.4, top + 0.025, -0.38, { t: 0.002 }));
      g.add(C(0.003, 0.004, 0.15, 0x2a2a2a, -0.34, top + 0.06, -0.38, { rz: 0.4, seg: 6, t: 0.001 }));
      g.add(B(0.2, 0.03, 0.28, 0x2a2a2a, 0.15, top + 0.015, -0.3, { t: 0.002 }));
      // 곡목 의자
      const ch = [];
      ch.push(cg(0.2, 0.2, 0.03, 0, 0.45, 0.33, 0, 0, 0, 18));
      [[-0.15, 0.2], [0.15, 0.2], [-0.15, 0.46], [0.15, 0.46]].forEach(([x, z]) => ch.push(cg(0.014, 0.016, 0.45, x, 0.225, z, (z - 0.33) * 0.3, 0, -x * 0.3, 6)));
      ch.push(tg(0.17, 0.012, 0, 0.12, 0.33, PI / 2, 0, 0, PI * 2, 18));
      ch.push(tg(0.19, 0.013, 0, 0.75, 0.5, -0.15, 0, 0, PI, 16));
      [-0.12, 0.12].forEach((x) => ch.push(cg(0.01, 0.01, 0.3, x, 0.6, 0.5, -0.15, 0, 0, 6)));
      g.add(MG(ch, 0x5a3a22));
      return centerXZ(g);
    },
  });

  R('ando-notebook', {
    name: '안도 순사의 수첩', room: '4 B町 派出所', kind: 'hand', size: [0.18, 0.012, 0.14],
    desc: '원작 F: 安藤 巡査가 주머니에서 꺼낸 수첩. 네 건의 도난 날짜 2월 11일·18일·25일·3월 4일, 「何れも夜中の午前五時前」. 고증 추정: 검은 가죽 표지 순사 수첩(9×14cm, 펼쳐 18cm), 연필 세로쓰기, 손때. 피해자 이름은 원작에 없어 「某方」로 둔다. 요일은 적지 않는다(달력 퍼즐). 상태: o.closed 이면 덮은 수첩.',
    build: (o = {}) => {
      const g = grp();
      if (o.closed) { g.add(B(0.09, 0.012, 0.14, 0x141414, 0, 0.006, 0, { t: 0.002 })); g.add(B(0.004, 0.013, 0.14, 0x2a2a2a, -0.043, 0.0065, 0, { ink: false })); return g; }
      const t = tex('ando-note', 360, 280, (x, w, h) => {
        paperBase(x, w, h, { bg: '#ece6d2', n: 100, seed: 61 });
        x.strokeStyle = 'rgba(60,80,140,.3)'; x.lineWidth = 1; for (let i = 0; i < 12; i++) { const cx = w - 14 - i * 28; x.beginPath(); x.moveTo(cx, 10); x.lineTo(cx, h - 10); x.stroke(); }
        x.fillStyle = 'rgba(60,40,20,.5)'; x.fillRect(w / 2 - 1, 0, 2, h);
        vpage(x, w, h, ['돼지 도난', '제1　2월 11일　흑돼지', '　모씨 댁', '제2　2월 18일　흑돼지', '　모씨 댁', '제3　2월 25일　흰돼지', '　모씨 댁', null, '제4　3월 4일　흰돼지', '　요크셔', '　60관　암컷', '모두 오전 5시 전'], { cw: 28, fs: 17, top: 18, right: 14, col: '#3a3a40' });
      });
      g.add(B(0.18, 0.006, 0.14, 0x141414, 0, 0.003, 0, { t: 0.002 }));
      g.add(B(0.175, 0.005, 0.135, 0xece6d2, 0, 0.0085, 0, { ink: false }));
      g.add(S(0.175, 0.135, t, 0, 0.0112, 0, { rx: -PI / 2 }));
      g.add(C(0.003, 0.003, 0.09, 0x6a5a3a, 0.05, 0.013, 0.05, { rz: PI / 2, ry: 0.4, seg: 6, t: 0.001 }));
      return g;
    },
  });

  // 1934(昭和9)년 달력: 2월 1일·3월 1일이 목요일. 2/11 紀元節, 3/21 春季皇靈祭
  const calTex = () => tex('cal-1934', 360, 480, (x, w, h) => {
    x.fillStyle = '#efe9da'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2a2520'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 22px ${FM}`; x.fillText('쇼와 9년', 80, 30); x.font = `bold 90px ${FG}`; x.fillText('3', w / 2 + 20, 70); x.font = `bold 28px ${FM}`; x.fillText('월', w / 2 + 80, 90);
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const grid = (x0, y0, cw, chh, first, n, fs, red) => {
      x.font = `${Math.round(fs * 0.8)}px ${FM}`;
      days.forEach((d, i) => { x.fillStyle = i === 0 ? '#b8302a' : '#2a2520'; x.fillText(d, x0 + i * cw + cw / 2, y0); });
      x.font = `bold ${fs}px ${FG}`;
      for (let d = 1; d <= n; d++) { const k = first + d - 1, c = k % 7, r = Math.floor(k / 7); x.fillStyle = c === 0 || red.includes(d) ? '#b8302a' : '#2a2520'; x.fillText(String(d), x0 + c * cw + cw / 2, y0 + 26 + r * chh); }
    };
    grid(20, 150, 46, 50, 4, 31, 26, [21]);
    x.font = `12px ${FM}`; x.fillStyle = '#b8302a'; x.fillText('춘계황령제', 20 + 3 * 46 + 23, 150 + 26 + 3 * 50 + 18);
    x.strokeStyle = 'rgba(0,0,0,.2)'; x.strokeRect(236, 18, 112, 92);
    x.fillStyle = '#2a2520'; x.font = `12px ${FM}`; x.fillText('2월', 292, 26);
    grid(240, 40, 15, 13, 4, 28, 10, [11]);
    x.fillStyle = '#2a3a5a'; x.font = `bold 20px ${FM}`; x.fillText('H은행　B지점', w / 2, h - 26);
    speck(x, w, h, 80, '#8a7a5a', 2, 9, 0.05, 0.2);
  });
  R('calendar-1934', {
    name: '쇼와 9년 3월 달력(H은행 B지점)', room: '4 B町 派出所', kind: 'wall', size: [0.38, 0.52, 0.02],
    desc: '派出所 벽의 달력(게임 창작 장치, 내용은 실제 1934년 달력): 큰 3월(3월 1일 목요일, 일요일과 3월 21일 春季皇靈祭는 빨강)과 오른쪽 위의 작은 2월(2월 11일 紀元節 빨강). 원작 F에서 片山이 「今日は月曜日」(3월 5일)에서 역산해 네 날짜가 모두 일요일임을 알아내는 계산을, 플레이어가 이 달력으로 한다. 아래 광고 「Ｈ銀行　Ｂ支店」(원작 F의 B町 기관 「H銀行の支店」). 벽 높이 1.55m(중심).',
    build: () => {
      const g = grp();
      g.add(S(0.36, 0.48, calTex(), 0, 1.55, 0.012));
      g.add(B(0.38, 0.03, 0.02, K.cedarD, 0, 1.805, 0.01));
      g.add(T.ball(0.008, 0x8a8a8a, 0, 1.79, 0.022, { ink: false }));
      g.add(B(0.36, 0.002, 0.012, 0xe8e2d2, 0, 1.31, 0.006, { ink: false }));
      return g;
    },
  });

  R('town-schedule', {
    name: '읍내 정일표(파출소 게시)', room: '4 B町 派出所', kind: 'wall', size: [0.5, 0.7, 0.02],
    desc: '원작 F에서 安藤이 입으로 든 B町의 주기적인 일들을 派出所 게시판의 종이 한 장으로 옮긴 것(게임 창작 — 내용은 원작 그대로): 일요일 쉬는 곳(H銀行 支店·町役場·信用組合·農蚕学校·小学校), 製絲工場 휴업 매월 1·15일, 床屋 7의 날, 錢湯 5의 날, 卵市 5일 걸러, 繭市(아직 안 섬), 農蚕学校 農科 즉매회 「毎週土曜日午後」. 7일 주기인 것만 남기는 소거 퍼즐의 재료. 원작의 「月に二回」 숫자 착오(정독 노트 11절)는 피해 날짜 수만 적는다. 압정 넷, 바랜 붓글씨. 벽 높이 1.5m(중심).',
    build: () => {
      const g = grp();
      const t = tex('town-sched', 360, 500, (x, w, h) => {
        paperBase(x, w, h, { bg: '#e6dcc2', n: 140, seed: 71, stains: [[0.1, 0.1, 0.12, 'rgba(120,90,50,.3)']] });
        vpage(x, w, h, ['읍내 정일표', null, '일요 휴무　H은행 지점·읍사무소', '　　　　신용조합·농잠학교·소학교', '실 공장 휴무　매달 1일·15일', '이발소 휴무　7의 날', '목욕탕 휴무　5의 날', '달걀 장　5일 걸러', '고치 장　아직 안 섬', '농잠학교 농과 즉매회', '　매주 토요일 오후', null], { cw: 28, fs: 18, top: 24, right: 14, col: '#2a2520', scrib: 'rgba(0,0,0,0)' });
        x.fillStyle = '#b8302a'; x.beginPath(); x.arc(40, h - 40, 16, 0, 7); x.fill(); x.fillStyle = '#efe6cf'; x.font = `bold 14px ${FM}`; x.textAlign = 'center'; x.fillText('B읍', 40, h - 40);
      });
      g.add(S(0.48, 0.66, t, 0, 1.5, 0.006));
      [[-0.22, 1.81], [0.22, 1.81], [-0.22, 1.19], [0.22, 1.19]].forEach(([x, y]) => g.add(C(0.008, 0.008, 0.012, 0x9a3a30, x, y, 0.009, { rx: PI / 2, seg: 8, t: 0.001 })));
      return g;
    },
  });

  // ======================================================================
  // 5 네 번째 피해 농가 豚舎(3월 5일 오후 4시 반)
  // ======================================================================
  const sugiBark = () => tmat('sugikawa', 256, 256, (x, w, h) => {
    x.fillStyle = '#6a4a33'; x.fillRect(0, 0, w, h); const r = rng(22);
    for (let i = 0; i < 160; i++) { x.strokeStyle = r() < 0.5 ? 'rgba(30,18,10,.5)' : 'rgba(150,110,80,.35)'; x.lineWidth = 1 + r() * 3; const px = r() * w; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + (r() - 0.5) * 10, h); x.stroke(); }
    for (let y = 0; y < h; y += 40) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, y, w, 4); }
    speck(x, w, h, 60, '#3a4a2a', 6, 5, 0.1, 0.3);
  });
  R('pigsty', {
    name: '삼나무 껍질 지붕 돼지우리(우리 둘)', room: '5 네 번째 피해 농가', kind: 'floor', size: [4.14, 2.49, 2.89],
    desc: '원작 F: 「穢いムッとする様な杉皮葺の豚舎」, 「低い柵の開き扉」 — 문을 열면 돼지가 깨어 다가오고, 干菓子를 주면 따라 나온다. 고증 추정: 1間×1間(1.82m) 우리 둘을 나란히 지은 외쪽지붕 헛간(앞 처마 1.75m, 뒤 2.35m), 杉皮 지붕을 대나무 누름대로 누름, 거친 삼나무 기둥과 판벽(뒤·옆), 앞은 높이 0.9m의 낮은 나무 울타리와 우리마다 開き扉, 진흙 바닥에 짚 깔개. 오른쪽(+x) 우리가 60貫 요크셔 암퇘지를 도둑맞은 빈 우리. 돼지는 만들지 않는다(소리와 짚 움직임으로만 — 수위 처리). 상태: o.open 이면 오른쪽 우리 開き扉가 밖으로 열려 있다(도둑이 연 그대로).',
    build: (o = {}) => {
      const g = grp(), W = 3.64, D = 1.82, hf = 1.75, hb = 2.25, wd = 0x5e4a36;
      g.add(B(W, 0.05, D + 0.9, K.mud, 0, 0.025, 0.2, { ink: false }));
      const straw = [], r = rng(5);
      for (let i = 0; i < 40; i++) straw.push(bg(0.2 + r() * 0.2, 0.01, 0.01, -W / 2 + 0.2 + r() * (W - 0.4), 0.06, -D / 2 + 0.2 + r() * (D - 0.4), 0, r() * 3, 0));
      g.add(MG(straw, K.straw, { edges: false }));
      const post = [];
      [-W / 2, 0, W / 2].forEach((x) => { post.push(bg(0.1, hf, 0.1, x, hf / 2, D / 2)); post.push(bg(0.1, hb, 0.1, x, hb / 2, -D / 2)); });
      post.push(bg(W + 0.1, 0.1, 0.1, 0, hf, D / 2), bg(W + 0.1, 0.1, 0.1, 0, hb, -D / 2));
      g.add(MG(post, wd));
      const wm = plankWall('sty-wall', '#5e4a36');
      g.add(B(W, hb - 0.1, 0.03, 0xffffff, 0, (hb - 0.1) / 2, -D / 2 - 0.05, { mat: wm }));
      [-1, 1].forEach((s) => g.add(B(0.03, hf - 0.1, D, 0xffffff, s * (W / 2 + 0.05), (hf - 0.1) / 2, 0, { mat: wm })));
      g.add(B(0.03, 1.0, D, 0xffffff, 0, 0.5, 0, { mat: wm }));
      const ang = Math.atan2(hb - hf, D), rl = Math.hypot(hb - hf, D) + 0.9;
      g.add(B(W + 0.5, 0.06, rl, 0xffffff, 0, (hf + hb) / 2 + 0.09, 0.15, { mat: sugiBark(), rx: ang }));
      const bam = []; for (let i = 0; i < 5; i++) bam.push(xf(new THREE.CylinderGeometry(0.018, 0.018, W + 0.5, 6).rotateZ(PI / 2), 0, hf + 0.13 + (i / 4) * (hb - hf + 0.18) - 0.1, D / 2 + 0.4 - i * (D + 0.8) / 4, 0, 0, 0));
      g.add(MG(bam, K.strawD, { edges: false }));
      // 앞 울타리와 開き扉
      const fence = [];
      [-1, 1].forEach((s) => {
        const x0 = s * W / 4;
        [-0.75, 0.75].forEach((dx) => fence.push(bg(0.06, 0.9, 0.06, x0 + dx, 0.45, D / 2 + 0.06)));
        fence.push(bg(0.3, 0.06, 0.04, x0 - s * 0.6, 0.8, D / 2 + 0.06), bg(0.3, 0.06, 0.04, x0 - s * 0.6, 0.35, D / 2 + 0.06));
      });
      g.add(MG(fence, wd));
      [-1, 1].forEach((s) => {
        const gate = new THREE.Group(); gate.position.set(s * W / 4 + 0.6, 0, D / 2 + 0.06); gate.rotation.y = (s > 0 && o.open) ? -1.4 : 0; g.add(gate);
        const gp = [bg(0.05, 0.85, 0.04, -0.03, 0.47, 0), bg(0.05, 0.85, 0.04, -1.05, 0.47, 0), bg(1.07, 0.06, 0.03, -0.54, 0.8, 0), bg(1.07, 0.06, 0.03, -0.54, 0.45, 0), bg(1.07, 0.06, 0.03, -0.54, 0.12, 0), rodG(-1.05, 0.12, -0.03, 0.8, 0, 0.04, 0.03)];
        gate.add(MG(gp, 0x6a5238));
        gate.add(B(0.05, 0.03, 0.03, K.ironD, -0.03, 0.7, 0.03));
      });
      return centerXZ(g);
    },
  });

  R('pig-trough', {
    name: '돼지 먹이통', room: '5 네 번째 피해 농가', kind: 'floor', size: [1.2, 0.27, 0.42],
    desc: '豚舎 안쪽의 먹이통(고증 추정: 통나무를 파낸 길이 1.2m 구유, 안에 쌀겨 죽 찌꺼기). 빈 우리의 통은 먹이가 그대로 말라 있다(도둑맞은 뒤 아무도 먹지 않음 — 분위기 단서).',
    build: (o = {}) => {
      const g = grp();
      g.add(M(new THREE.CylinderGeometry(0.21, 0.21, 1.2, 14, 1, false, PI, PI).rotateZ(PI / 2), 0x5a4632, 0, 0.27, 0, { mat: dmat(0x5a4632), t: 0.006 }));
      [-1, 1].forEach((s) => g.add(M(new THREE.CircleGeometry(0.21, 14, PI, PI).rotateY(PI / 2), 0, s * 0.6, 0.27, 0, { mat: dmat(0x4a3826), ink: false })));
      g.add(B(1.16, 0.02, 0.3, o.wet ? 0x8a7a5a : 0x9a8a6a, 0, 0.17, 0, { ink: false }));
      [-0.45, 0.45].forEach((x) => g.add(B(0.1, 0.06, 0.42, 0x4a3826, x, 0.03, 0)));
      return seat0(g);
    },
  });

  R('hoof-prints', {
    name: '울타리 문 앞 진흙 발자국', room: '5 네 번째 피해 농가', kind: 'floor', size: [2.4, 0.03, 1.6],
    desc: '빈 우리 開き扉 앞의 진흙 바닥(게임 창작 — 원작 F의 수법 「この低い柵の開き扉を開けると…そいつへ干菓子をくれてやるんです。喜んで従いて来ます」를 흔적으로 보여 준다): 우리에서 나와 野道 쪽(+x)으로 이어지는 갈라진 발굽 자국 줄, 그 옆을 나란히 걷는 사람의 下駄가 아닌 구두 발자국(외투에 바지 차림 — G), 과자 부스러기는 별도의 조사 대상이다.',
    build: () => {
      // The gate is west. Both kinds of toes lead east (+x). No heel may
      // lead a toe and no shoe, wheel or drag line joins the two lanes.
      const mud=tmat('hoof-mud',960,640,(x,w,h)=>{
        const r=rng(18);
        x.fillStyle='#69513a';x.fillRect(0,0,w,h);
        for(let i=0;i<1600;i++){
          x.fillStyle=i%3?'rgba(43,32,22,.12)':'rgba(171,137,99,.17)';
          x.beginPath();x.ellipse(w*r(),h*r(),3+r()*23,1+r()*8,3*r(),0,7);x.fill();
        }
        for(let i=0;i<14000;i++){
          x.fillStyle=i%2?'rgba(23,14,8,.33)':'rgba(240,199,153,.29)';
          x.fillRect(w*r(),h*r(),1+2*r(),1+r());
        }
        const mark=(path,rim)=>{
          x.lineJoin='round';x.lineWidth=rim+2;x.strokeStyle='#483528';x.stroke(path);
          x.save();x.translate(0,1.4);x.lineWidth=rim;x.strokeStyle='#ad8966';x.stroke(path);x.restore();
          const depth=x.createLinearGradient(0,-12,0,14);
          depth.addColorStop(0,'#1a110d');depth.addColorStop(.7,'#31231b');depth.addColorStop(1,'#493525');
          x.fillStyle=depth;x.fill(path);
        };
        const clove=new Path2D('M -15 6 Q -14 1 -4 1 L 19 2 Q 17 8 5 14 Q -14 20 -15 6Z');
        for(let i=0;i<9;i++){
          x.save();x.translate(60+i*104+r()*5,212+(i%2)*54+r()*6);x.rotate((r()-.5)*.25);
          for(const side of [-1,1]){
            x.save();x.scale(1,side);x.rotate(.07);mark(clove,2.6);x.restore();
          }
          x.restore();
        }
        const sole=new Path2D('M -9 -13 Q 2 -22 23 -21 C 55 -21 60 2 43 15 Q 22 28 -7 12Z');
        const heel=new Path2D('M -25 -13 L -25 13 C -58 29 -60 -29 -25 -13Z');
        for(let i=0;i<6;i++){
          x.save();x.translate(93+153*i,417+(i%2)*62+r()*8);
          x.scale(1,i%2?1:-1);x.rotate(.08+r()*.1);
          mark(sole,3);mark(heel,3);
          x.strokeStyle='#664d39';x.lineWidth=1.7;
          for(let j=6;j<39;j+=7){x.beginPath();x.moveTo(j,-14);x.quadraticCurveTo(j-4,0,j,12);x.stroke();}
          x.restore();
        }
        // Feather the edge only. Keep the path wide enough for the last heel.
        x.globalCompositeOperation='destination-in';
        const fade=(u,v,f)=>{
          const g=x.createLinearGradient(0,0,u,v);
          g.addColorStop(0,'transparent');g.addColorStop(f,'#fff');
          g.addColorStop(1-f,'#fff');g.addColorStop(1,'transparent');
          x.fillStyle=g;x.fillRect(0,0,w,h);
        };
        fade(w,0,.065);fade(0,h,.28);
        x.globalCompositeOperation='destination-out';
        for(let i=0;i<150;i++){
          const x0=w*r(),y0=(i%2?h:0)+(i%2?-1:1)*r()*115;
          x.fillStyle='rgba(0,0,0,.27)';x.beginPath();
          x.ellipse(x0,y0,14+r()*90,5+r()*34,(r()-.5)*.8,0,7);x.fill();
        }
      },{transparent:true,depthWrite:false});
      const bed=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.6),mud);
      bed.rotation.x=-PI/2;bed.position.y=.002;bed.receiveShadow=true;
      bed.userData.imprint=true;
      const g=grp();g.add(bed);
      g.addEventListener('added',function settle(){
        g.removeEventListener('added',settle);
        // The old slab was raised to clear the mulberry patch. The rim is
        // clear now and the texture must sit below the separate crumbs.
        if(g.userData.spaceEntry)bed.position.y-=g.position.y;
      });
      return g;
    },
  });

  // ======================================================================
  // 6 松林 잠복(3월 11일 일요일 04:30) — 貼菓子 미끼
  // ======================================================================
  const hariTex = () => MC.hari || (MC.hari = T.mat(0xffffff, { map: rep(tex('harigashi', 128, 128, (x, w, h) => {
    x.fillStyle = '#d9c08a'; x.fillRect(0, 0, w, h); const r = rng(44);
    for (let i = 0; i < 10; i++) { x.fillStyle = i % 2 ? 'rgba(192,80,74,.75)' : 'rgba(90,122,168,.7)'; x.beginPath(); x.ellipse(r() * w, r() * h, 8 + r() * 16, 6 + r() * 10, r() * 3, 0, 7); x.fill(); }
    speck(x, w, h, 80, '#a0803a', 2, 4, 0.2, 0.5);
  }), 14, 14) }));
  // 바람개비 꼴 꽃 煎餅 한 장: 지름 약 6cm, 두께 5mm, 표면에 반쪽 팥만 한 莽草 열매 조각이 빽빽
  function hariGeos(body, seeds, x, y, z, ry, seed, sc = 1, broken = false) {
    const sh = new THREE.Shape(), n = 6, R1 = 0.03 * sc, R0 = 0.012 * sc;
    for (let i = 0; i <= n * 4; i++) {
      const a = i / (n * 4) * PI * 2, k = i % 4, rr = k === 0 ? R0 : k === 1 ? R1 : k === 2 ? R1 * 0.82 : R0 * 1.2;
      const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (i === 0) sh.moveTo(px, py); else sh.lineTo(px, py);
    }
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.005 * sc, bevelEnabled: false });
    geo.rotateX(-PI / 2); geo.rotateY(ry); geo.translate(x, y, z);
    if (broken) geo.scale(1, 1, 1);
    body.push(geo);
    const r = rng(seed);
    for (let i = 0; i < 22; i++) { const a = r() * PI * 2, d = Math.sqrt(r()) * 0.024 * sc; if (broken && Math.cos(a) > 0.3) continue; seeds.push(sg(0.0022 * sc, x + Math.cos(a + ry) * d, y + 0.005 * sc, z - Math.sin(a + ry) * d, 1, 0.55, 1.4, 5)); }
  }
  R('harigashi-bait', {
    name: '붙임과자 미끼(독 과자 서너 장)', room: '6 松林 잠복 → 7 機関庫 事務室', kind: 'hand', size: [0.14, 0.02, 0.1],
    desc: '원작 H: 범인이 먹다 남긴 미끼를 片山이 외투 주머니에서 꺼낸다 — 「花の様な煎餅」 3~4장, 「斑に赤や青の着色」, 표면에 「小豆を二つに割った位の小さな木の実みたいなもの」가 빼곡히 붙었다, 「子供の玩具の小さな風車みたいな、如何にも不味そうな煎餅」. 이 지방에서 「貼菓子」라 부르는 장례 전용 飾菓子이고, 붙은 열매는 莽草(しきみ)의 열매. 고증 추정 치수: 지름 6cm·두께 5mm, 열매 조각 4mm. 접은 갱지 위에 석 장 반(한 장은 깨짐). 상태: o.paper=false 이면 종이 없이 과자만.',
    build: (o = {}) => {
      const g = grp(), body = [], seeds = [];
      if (o.paper !== false) g.add(B(0.14, 0.002, 0.1, 0xd8d0b8, 0, 0.001, 0, { t: 0.001, ry: 0.05 }));
      hariGeos(body, seeds, -0.035, 0.002, -0.015, 0.2, 1); hariGeos(body, seeds, 0.03, 0.002, -0.02, 1.1, 2); hariGeos(body, seeds, 0.0, 0.007, 0.02, 0.6, 3); hariGeos(body, seeds, 0.052, 0.002, 0.03, 2.0, 4, 0.8, true);
      g.add(MG(body, 0, { mat: hariTex(), angle: 50 }));
      g.add(MG(seeds, 0x6a4a2a, { edges: false }));
      return g;
    },
  });

  R('poison-candy-scatter', {
    name: '선로 위에 뿌린 독 과자', room: '6 松林 잠복', kind: 'floor', size: [0.86, 0.02, 0.65],
    desc: '원작 G: 범인은 돼지를 上り線 위에 묶은 뒤 「尚幾何かの毒餌を与える」 — 먹이를 잔뜩 뿌렸다. 레일 사이 침목과 쇄석 위에 흩어진 貼菓子 여섯 장과 부스러기(게임에서 줍는 아이템 = harigashi-bait). 궤도 소품 위(침목 윗면 y 0.27)에 놓는다.',
    build: () => {
      const g = grp(), body = [], seeds = [], r = rng(21);
      for (let i = 0; i < 6; i++) hariGeos(body, seeds, -0.4 + r() * 0.8, 0.0 + r() * 0.004, -0.32 + r() * 0.64, r() * 6, 10 + i, 1, i % 3 === 0);
      for (let i = 0; i < 10; i++) body.push(bg(0.008 + r() * 0.01, 0.004, 0.008 + r() * 0.008, -0.45 + r() * 0.9, 0.002, -0.35 + r() * 0.7, 0, r() * 3, 0));
      g.add(MG(body, 0, { mat: hariTex(), angle: 50 }));
      g.add(MG(seeds, 0x6a4a2a, { edges: false }));
      return centerXZ(seat0(g));
    },
  });

  R('tied-rope', {
    name: '선로를 가로지른 짚 새끼', room: '6 松林 잠복', kind: 'floor', size: [0.26, 0.22, 2.7],
    desc: '원작 E·G: 里程標(북)와 止木 四頭釘(남) 사이 약 2.7m에 건너질러 그 가운데에 돼지를 묶은 짚 새끼. 3월 11일 새벽, 片山과 吉岡이 돼지를 풀어 끌고 간 뒤 가운데 매듭 고리가 풀린 채 레일 위에 늘어져 남는다(돼지는 만들지 않는다 — 수위). 길이 방향 z(북 −z 끝이 里程標, 남 +z 끝이 四頭釘). 상태: o.taut 이면 두 끝 사이에 팽팽히 당겨진 상태(돼지가 묶여 있을 때의 높이 0.45m — 돼지는 엔진에서 소리와 그림자로만). o.tree 이면 대신 소나무 줄기에 감아 묶은 고리(나무에 묶어 둔 독 먹은 돼지의 끈, 돼지는 보이지 않는다).',
    build: (o = {}) => {
      const g = grp(), sm = strawTex();
      if (o.tree) {
        g.add(torus(0.19, 0.008, 0, 0, 0.45, 0, { rx: PI / 2, mat: sm, ts: 28 }));
        g.add(lump(0.05, 0.04, 0.05, K.strawD, 0.19, 0.45, 0.02, 3));
        g.add(tube([[0.2, 0.44, 0.04], [0.3, 0.2, 0.3], [0.25, 0.02, 0.8], [0.1, 0.01, 1.3]], 0.007, 0, { mat: sm, ts: 30 }));
        return centerXZ(g);
      }
      const pts = o.taut ? [[0, 0.2, -1.35], [0, 0.44, -0.2], [0, 0.45, 0], [0, 0.44, 0.2], [0, 0.15, 1.35]]
        : [[0, 0.2, -1.35], [0.05, 0.02, -0.9], [0.1, 0.03, -0.3], [0.15, 0.17, -0.1], [0.12, 0.16, 0.1], [0.0, 0.03, 0.5], [-0.05, 0.02, 1.0], [0, 0.12, 1.35]];
      g.add(tube(pts, 0.007, 0, { mat: sm, ts: 60 }));
      g.add(torus(0.06, 0.007, 0, o.taut ? 0 : 0.14, o.taut ? 0.4 : 0.1, 0, { rx: o.taut ? 0 : PI / 2.4, mat: sm }));
      return g;
    },
  });

  R('dry-branch', {
    name: '마른 소나무 가지', room: '6 松林 잠복', kind: 'floor', size: [1.1, 0.08, 0.36],
    desc: '원작 G: 범인에게 다가가던 吉岡이 20걸음도 못 가 「枯枝を踏み折った」. 숲 바닥의 죽은 솔가지(길이 1.1m, 굵기 3cm, 잔가지 여섯, 껍질이 벗겨진 회색). 잠행 구간에서 밟으면 소리가 나는 장치. 상태: o.broken 이면 가운데가 부러져 하얀 속이 드러난다.',
    build: (o = {}) => {
      const g = grp(), r = rng(3), main = [], tw = [];
      if (!o.broken) main.push(cg(0.012, 0.016, 1.1, 0, 0.016, 0, 0, 0, PI / 2, 6));
      else { main.push(cg(0.013, 0.016, 0.55, -0.29, 0.016, 0, 0, 0.12, PI / 2, 6)); main.push(cg(0.012, 0.013, 0.53, 0.29, 0.016, 0.04, 0, -0.18, PI / 2, 6)); g.add(C(0.013, 0.013, 0.01, 0xd8c8a8, -0.02, 0.016, 0.03, { rz: PI / 2, ry: 0.12, ink: false, seg: 6 })); }
      for (let i = 0; i < 6; i++) { const x = -0.4 + i * 0.16, a = (i % 2 ? 1 : -1) * (0.6 + r() * 0.4); tw.push(xf(new THREE.CylinderGeometry(0.004, 0.007, 0.22 + r() * 0.1, 5).rotateZ(PI / 2).rotateY(a), x + Math.cos(a) * 0.1, 0.012 + r() * 0.04, -Math.sin(a) * 0.1)); }
      g.add(MG(main, 0x7a7266)); g.add(MG(tw, 0x6a6258, { edges: false }));
      return centerXZ(seat0(g));
    },
  });

  R('pine-litter', {
    name: '솔잎 깔린 숲 바닥 4×4m', room: '6 松林 잠복 / 3 B 커브', kind: 'floor', size: [4, 0.12, 4],
    desc: '松林 바닥(고증 추정): 갈색으로 마른 솔잎 층, 솔방울 열둘, 잔가지, 夜露에 젖은 자리. 여러 장을 이어 숲 바닥을 만든다.',
    build: () => {
      const g = grp(), r = rng(9);
      // Patch edges are dispersed needles, not the four sides of a box.
      // Keep the same mesh bounds as before (including a 2 cm surface).
      const litter=tmat('litter',256,256,(x,w,h)=>{
        const rr=rng(12);
        for(let i=0;i<4300;i++){
          const u=rr()*w,v=rr()*h,s=(u-128)/111,t=(v-128)/119;
          const density=1-s*s-t*t+.13*Math.sin(v*.098+u*.07)+.16*Math.cos(v*.123-u*.015);
          if(density<-.21||rr()>.23+.85*density)continue;
          x.strokeStyle=['#543b2b','#453525','#8b6843','#604d34','#3c3123'][i%5];
          x.lineWidth=.8+rr();
          const a=rr()*6,l=rr()*9+3;
          x.beginPath();x.moveTo(u,v);x.lineTo(u+Math.cos(a)*l,v+Math.sin(a)*l);x.stroke();
        }
      },{transparent:true,depthWrite:false,side:THREE.FrontSide});
      const patch=B(4,.02,4,0xffffff,0,.01,0,{ink:false,mat:litter});
      patch.castShadow=false;g.add(patch);
      const cones = [], tw = [];
      for (let i = 0; i < 12; i++) cones.push(sg(0.03, -1.8 + r() * 3.6, 0.03, -1.8 + r() * 3.6, 1, 1.3, 1, 7));
      for (let i = 0; i < 10; i++) tw.push(xf(new THREE.CylinderGeometry(0.005, 0.008, 0.3 + r() * 0.3, 5).rotateZ(PI / 2), -1.8 + r() * 3.6, 0.03, -1.8 + r() * 3.6, 0, r() * 3, 0));
      g.add(MG(cones, 0x6a4a2a, { edges: false })); g.add(MG(tw, 0x6a6258, { edges: false }));
      return g;
    },
  });

  R('shrub', {
    name: '숲 가장자리 관목', room: '6 松林 잠복 / 3 B 커브', kind: 'floor', size: [1.5, 1.25, 1.3],
    desc: '원작 G: 片山과 吉岡이 「灌木の間に」 앉아 숨었다. 고증 추정: 곰솔 숲 가장자리의 상록 관목(사스레피나무·철쭉 따위) 높이 1.2m, 잎 뭉치 다섯과 밑동 줄기. 상태: o.h = 높이 배율(기본 1).',
    build: (o = {}) => {
      const g = grp(), k = o.h || 1, r = rng(o.seed || 4), st = [], lf = [];
      for (let i = 0; i < 5; i++) st.push(cg(0.012, 0.02, 0.6 * k, (r() - 0.5) * 0.4, 0.3 * k, (r() - 0.5) * 0.4, (r() - 0.5) * 0.4, 0, (r() - 0.5) * 0.4, 5));
      [[0, 0.75, 0, 0.9], [-0.35, 0.55, 0.15, 0.7], [0.35, 0.6, -0.1, 0.75], [0.1, 0.45, 0.35, 0.6], [-0.15, 0.5, -0.35, 0.6]].forEach(([x, y, z, s], i) => lf.push(xf(lumpGeo(s * k, s * 0.75 * k, s * 0.9 * k, 400 + i + (o.seed || 4), 1, 0.3), x * k, y * k, z * k)));
      const leaves=tmat('understorey',256,256,(x,w,h)=>{
        const rand=rng(84);
        const fade=x.createLinearGradient(0,0,0,h);
        fade.addColorStop(0,'#3d503d');fade.addColorStop(.57,'#203324');fade.addColorStop(1,'#0e1816');
        x.fillStyle=fade;x.fillRect(0,0,w,h);
        for(let j=0;j<260;j++){
          const u=rand()*w,v=rand()*h,ang=rand()*PI,l=4+rand()*7;
          for(let i=0;i<6;i++){
            const a=ang+PI*i/3,s=l*(.58+rand()*.55),x0=u+Math.cos(a)*s*.65,y0=v+Math.sin(a)*s*.65;
            x.beginPath();x.ellipse(x0,y0,s*.7,s*.31,a,0,2*PI);
            x.fillStyle=['#273a2d','#334633','#19291f','#475333','#52613e','#364535'][Math.floor(rand()*6)];
            x.fill();x.lineWidth=.65;x.strokeStyle='#0f160f88';x.stroke();
          }
        }
        const shade=x.createLinearGradient(0,0,0,h);
        shade.addColorStop(.18,'#76804822');shade.addColorStop(1,'#071111c9');x.fillStyle=shade;x.fillRect(0,0,w,h);
      },{side:THREE.DoubleSide,color:0xcad6d2});
      // Break up the polygon rims with short sprays inside the existing
      // crown bounds. One batch per shrub, no billboard planes.
      const tips=[],uv=[],bounds=new THREE.Box3();
      for(const geo of lf){geo.computeBoundingBox();bounds.union(geo.boundingBox)}
      for(const geo of lf){
        const {position:p,normal:n}=geo.attributes,radial=new THREE.Vector3(),center=new THREE.Vector3();
        geo.boundingBox.getCenter(center);
        for(let i=0;i<p.count;i++){
          radial.fromBufferAttribute(p,i).sub(center).normalize();
          n.setXYZ(i,radial.x,radial.y,radial.z);
        }
        for(let i=0;i<p.count;i+=10){
          const u=p.getX(i),v=p.getY(i),z=p.getZ(i);
          if(v<.39*k)continue;
          for(let j=0;j<3;j++){
            const a=j*2*PI/3+r(),dx=Math.sin(a)*k,dz=Math.cos(a)*k;
            const at=(l,b,h)=>{
              const t=new THREE.Vector3(u+l*dx+b*dz,v+h*k,z+l*dz-b*dx).clamp(bounds.min,bounds.max);
              tips.push(t.x,t.y,t.z);
            };
            at(0,0,-.012);at(.046,.025,.039);at(.098,0,.07);
            at(.098,0,.07);at(.046,-.024,.029);at(0,0,-.012);
            const sx=r()*.85,sy=r()*.4;
            uv.push(sx,sy,sx+.02,sy+.03,sx+.04,sy,sx+.04,sy,sx+.02,sy-.03,sx,sy);
          }
        }
      }
      const spray=new THREE.BufferGeometry();
      spray.setAttribute('position',new THREE.Float32BufferAttribute(tips,3));
      spray.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));spray.computeVertexNormals();
      g.add(MG(st,0x4a3a2a,{edges:false}));
      g.add(MG([...lf,spray],0,{mat:leaves,edges:false}));
      return centerXZ(seat0(g));
    },
  });

  const lumiDial = (time, lit) => tex('lumi-' + time + (lit ? '-l' : ''), 128, 128, (x, w, h) => {
    x.fillStyle = '#16181a'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill();
    const c = lit ? '#b8f0a0' : '#c8c4a8'; x.fillStyle = c; x.strokeStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 18px ${FG}`;
    for (let i = 1; i <= 12; i++) { const a = i / 12 * 2 * PI - PI / 2; x.fillText(String(i), 64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); }
    const [hh, mm] = time.split(':').map(Number), ha = ((hh % 12) + mm / 60) / 12 * 2 * PI - PI / 2, ma = mm / 60 * 2 * PI - PI / 2;
    x.lineWidth = 6; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.cos(ha) * 28, 64 + Math.sin(ha) * 28); x.stroke();
    x.lineWidth = 4; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.cos(ma) * 44, 64 + Math.sin(ma) * 44); x.stroke();
  });
  R('glow-watch', {
    name: '가타야마의 야광 손목시계', room: '6 松林 잠복', kind: 'hand', size: [0.036, 0.012, 0.24],
    desc: '원작 G: 片山이 「夜光時計」를 보니 4시 30분, 이어 4시 42분에 夜行 旅客列車가 지나간다. 고증 추정: 1930년대 남자 손목시계 — 지름 3.2cm 니켈 둥근 케이스, 검은 문자판에 라듐 야광 숫자와 바늘, 갈색 가죽 줄(펼친 길이 24cm). 상태: o.time = 바늘 시각(기본 \'04:30\'; 퍼즐에서 \'04:42\', \'04:47\'), o.lit 이면 야광이 초록으로 빛난다(어둠 속).',
    build: (o = {}) => {
      const g = grp(), time = o.time || '04:30';
      g.add(C(0.016, 0.016, 0.009, 0xc0c0bc, 0, 0.0075, 0, { seg: 24, t: 0.001 }));
      g.add(M(new THREE.CircleGeometry(0.0135, 24), 0, 0, 0.0122, 0, { rx: -PI / 2, mat: o.lit ? new THREE.MeshBasicMaterial({ map: lumiDial(time, true) }) : T.mat(0xffffff, { map: lumiDial(time, false) }), ink: false }));
      g.add(C(0.0145, 0.0145, 0.002, 0, 0, 0.0128, 0, { mat: gmat(0xe8f0f0, 0.2), seg: 24, ink: false }));
      g.add(C(0.0025, 0.0025, 0.005, 0xc0c0bc, 0.018, 0.0075, 0, { rz: PI / 2, seg: 8, t: 0.001 }));
      [-1, 1].forEach((s) => { g.add(B(0.018, 0.003, 0.1, 0x5a3a22, 0, 0.0035, s * 0.066, { t: 0.001 })); });
      g.add(B(0.022, 0.004, 0.006, 0xc0c0bc, 0, 0.004, 0.1, { t: 0.001 }));
      return g;
    },
  });

  R('hire-car', {
    name: '운전수 딸린 자동차(전세 승용차, 포드 A형 계열 세단)', room: '6 松林 잠복(들판)', kind: 'floor', size: [3.93, 1.78, 1.78],
    desc: '원작 G: 片山은 새벽 3시에 吉岡을 깨워 「自動車」로 30분 가까이 어둠 속을 달려 들판에 세우고 松林에 들어간다. 운전수는 독에 걸린 돼지를 두고 B町 派出所로 보내진다. 차종은 원작에 없어 고증 추정: 1930년대 초 일본 지방 도시의 ハイヤー로 흔하던 미국제 4문 세단(포드 A형, 1928~31) — 길이 3.95m, 폭 1.7m, 높이 1.75m, 검은 차체, 니켈 라디에이터 껍데기, 큰 둥근 전조등 둘, 흙받이와 발판, 철사 바퀴살 19인치, 뒤 예비 타이어. 상표는 넣지 않았다. 길이 방향 x(+x가 앞). 상태: o.lit 이면 전조등이 켜진다.',
    build: (o = {}) => {
      const g = grp(), bk = 0x18181a, wr = 0.34;
      // 바퀴(철사 바퀴살)
      [[-1.15, 1], [-1.15, -1], [1.18, 1], [1.18, -1]].forEach(([x, s]) => {
        g.add(C(wr, wr, 0.12, 0x1a1a1a, x, wr, s * 0.72, { rx: PI / 2, seg: 22 }));
        const sp = []; for (let k = 0; k < 16; k++) { const a = k * PI / 8; sp.push(bg(0.006, wr * 0.75, 0.006, x + Math.cos(a) * wr * 0.4, wr + Math.sin(a) * wr * 0.4, s * 0.76, 0, 0, a - PI / 2)); }
        sp.push(cg(0.06, 0.06, 0.1, x, wr, s * 0.76, PI / 2, 0, 0, 12)); g.add(MG(sp, 0x8a8a86, { edges: false }));
      });
      // 차대·흙받이·발판
      g.add(B(3.4, 0.15, 0.9, bk, 0, 0.45, 0));
      [-1, 1].forEach((s) => {
        g.add(B(2.0, 0.04, 0.22, bk, 0.02, 0.38, s * 0.78));
        [-1.15, 1.18].forEach((x) => g.add(M(new THREE.CylinderGeometry(wr + 0.08, wr + 0.08, 0.2, 14, 1, true, PI / 2, PI).rotateX(PI / 2), 0, x, wr + 0.04, s * 0.73, { mat: dmat(bk), t: 0.006 })));
      });
      // 엔진 덮개·라디에이터·차실
      g.add(B(0.95, 0.5, 0.72, bk, 1.32, 0.82, 0));
      g.add(B(0.08, 0.62, 0.64, 0xb8b8b0, 1.82, 0.85, 0));
      g.add(B(0.02, 0.5, 0.52, 0x2a2a2a, 1.86, 0.84, 0, { ink: false }));
      g.add(B(1.9, 0.62, 1.42, bk, -0.12, 0.84, 0));
      g.add(B(1.75, 0.62, 1.36, bk, -0.2, 1.42, 0));
      g.add(B(1.82, 0.05, 1.4, 0x101012, -0.2, 1.75, 0));
      [-1, 1].forEach((s) => { [[-0.62, 0.55], [0.18, 0.55]].forEach(([x, w]) => g.add(B(w, 0.4, 0.01, 0, x, 1.45, s * 0.685, { mat: gmat(0x8a9aa0, 0.55), ink: false }))); });
      g.add(B(0.01, 0.42, 1.2, 0, 0.68, 1.45, 0, { mat: gmat(0x8a9aa0, 0.5), ink: false, rz: -0.1 }));
      // 전조등·범퍼·예비 타이어
      [-1, 1].forEach((s) => { g.add(C(0.11, 0.09, 0.14, 0x1a1a1a, 1.82, 1.12, s * 0.42, { rz: PI / 2, seg: 16 })); g.add(C(0.095, 0.095, 0.01, 0, 1.895, 1.12, s * 0.42, { rz: PI / 2, mat: o.lit ? lmat(0xfff0c0) : gmat(0xdcdcd0, 0.7), ink: false })); });
      g.add(B(0.04, 0.06, 1.6, 0xb8b8b0, 1.96, 0.42, 0));
      g.add(C(0.3, 0.3, 0.11, 0x1a1a1a, -1.9, 0.72, 0, { rz: PI / 2, seg: 20 }));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 7 H機関庫 事務室(3월 11~13일) — 片山의 「根拠地」
  // ======================================================================
  R('office-desk', {
    name: '기관고 사무실 양수 책상(가타야마의 자리)', room: '7 機関庫 事務室', kind: 'floor', size: [1.2, 1.12, 0.72],
    desc: '원작 H: 片山은 機関庫 事務室을 「根拠地」로 삼아 이틀 동안 미끼 과자를 연구한다. 생김새는 고증 추정(鉄道省 사무실의 양수 책상): 니스 칠 1.2×0.7m, 높이 0.74m, 양쪽 서랍 셋씩과 놋쇠 손잡이, 초록 압지판, 잉크스탠드와 펜, 손잡이 달린 확대경, 갓 달린 탁상 전등(초록 유리 갓), 서류철. 앞(+z)이 앉는 쪽. 상태: o.lit 이면 탁상 전등이 켜진다.',
    build: (o = {}) => {
      const g = grp(), top = 0.74, vm = grainMat('desk-office', '#6a4529', { dirt: 30 });
      g.add(B(1.2, 0.035, 0.7, 0xffffff, 0, top - 0.0175, 0, { mat: vm }));
      [-1, 1].forEach((s) => {
        g.add(B(0.38, top - 0.04, 0.66, 0xffffff, s * 0.4, (top - 0.04) / 2, 0, { mat: vm }));
        [0.14, 0.36, 0.58].forEach((y) => { g.add(B(0.34, 0.19, 0.01, K.varnishD, s * 0.4, y, 0.335, { ink: false })); g.add(B(0.07, 0.015, 0.02, K.brass, s * 0.4, y, 0.345, { t: 0.002 })); });
      });
      g.add(B(0.42, 0.06, 0.6, K.varnishD, 0, top - 0.07, -0.02));
      g.add(B(0.5, 0.004, 0.36, 0x3e5a46, 0, top + 0.002, 0.08, { ink: false }));
      g.add(B(0.22, 0.03, 0.1, 0x2a2a2a, 0.3, top + 0.015, -0.22, { t: 0.002 }));
      [0.24, 0.36].forEach((x) => g.add(B(0.05, 0.04, 0.05, 0x1a2430, x, top + 0.045, -0.22, { t: 0.002 })));
      g.add(C(0.003, 0.004, 0.16, 0x2a2a2a, 0.3, top + 0.1, -0.2, { rz: 0.5, seg: 6, t: 0.001 }));
      // 확대경
      g.add(torus(0.035, 0.005, K.brass, -0.12, top + 0.006, 0.18, { rx: PI / 2, t: 0.002 }));
      g.add(C(0.032, 0.032, 0.003, 0, -0.12, top + 0.006, 0.18, { mat: gmat(0xe8f0f0, 0.35), ink: false }));
      g.add(C(0.008, 0.01, 0.1, K.cedarD, -0.04, top + 0.008, 0.24, { rz: PI / 2, ry: -0.6, seg: 8, t: 0.002 }));
      // 탁상 전등
      g.add(C(0.07, 0.08, 0.025, K.brassD, -0.45, top + 0.0125, -0.2, { seg: 16 }));
      g.add(C(0.008, 0.008, 0.3, K.brassD, -0.45, top + 0.17, -0.2, { seg: 8 }));
      g.add(M(new THREE.CylinderGeometry(0.06, 0.13, 0.08, 18, 1, true), 0, -0.45, top + 0.33, -0.15, { mat: dmat(0x2e5a3e), t: 0.004, rx: 0.3 }));
      if (o.lit) g.add(glowBall(0.025, 0xffe0a6, -0.45, top + 0.31, -0.15));
      // 서류철
      g.add(B(0.24, 0.05, 0.32, 0x6a5a3a, 0.35, top + 0.025, 0.05, { ry: 0.1 }));
      return g;
    },
  });

  R('office-chair', {
    name: '나무 회전 팔걸이 의자', room: '7 機関庫 事務室', kind: 'floor', size: [0.46, 0.85, 0.48],
    desc: '1930년대 관청 사무실의 나무 회전 의자(고증 추정): 네 갈래 무쇠 다리와 나사 기둥, 둥근 나무 좌판, 굽은 팔걸이 등받이. 片山이 앉는 자리. 앞(+z)이 앉는 사람이 보는 쪽.',
    build: () => {
      const g = grp(), w = [];
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; w.push(rodXZ(0, 0, Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0.06, 0.04, 0.04)); w.push(cg(0.025, 0.025, 0.02, Math.cos(a) * 0.27, 0.025, Math.sin(a) * 0.27, 0, 0, 0, 8)); }
      w.push(cg(0.025, 0.025, 0.36, 0, 0.24, 0, 0, 0, 0, 8));
      g.add(MG(w, K.ironD));
      g.add(C(0.22, 0.21, 0.04, K.varnish, 0, 0.45, 0, { seg: 20 }));
      g.add(M(new THREE.TorusGeometry(0.22, 0.025, 6, 20, PI * 1.2).rotateX(PI / 2).rotateY(PI * 0.4), K.varnish, 0, 0.68, -0.02, { t: 0.004 }));
      const sp = []; [-0.6, -0.2, 0.2, 0.6].forEach((a) => sp.push(cg(0.012, 0.012, 0.22, Math.sin(a) * 0.2, 0.57, -Math.cos(a) * 0.2, 0, 0, 0, 6)));
      g.add(MG(sp, K.varnish));
      g.add(B(0.3, 0.12, 0.03, K.varnish, 0, 0.8, -0.2, { rx: -0.1 }));
      return centerXZ(g);
    },
  });

  R('botany-book', {
    name: '식물 도감(붓순나무 쪽을 펼침)', room: '7 機関庫 事務室', kind: 'hand', size: [0.38, 0.04, 0.27],
    desc: '원작 H: 片山이 이틀 동안 조사해 밝힌 莽草(しきみ) — 「日本産大茴香」, 莽草·ハナシバ라고도 하는 木蘭科 상록 소교목, 열매에 「シキミン酸」, 묘지에 심고 가지를 관에 넣고 잎·껍질로 抹香을 만든다. 그 내용을 펼친 식물 도감 한 쪽으로 보여 준다(게임 창작: 특정 판본을 본뜨지 않은 「植物圖鑑」, 왼쪽은 가지·잎·꽃·별 모양 열매 그림, 오른쪽은 원작의 설명만 옛 문어체로 적은 글). 작중 독성 설명은 1934년 당시 지식이므로 화면 글자도 원작 설명 그대로 둔다.',
    build: () => {
      const g = grp();
      const t = tex('botany', 512, 360, (x, w, h) => {
        paperBase(x, w, h, { bg: '#ebe4d0', n: 120, seed: 81 });
        x.fillStyle = 'rgba(80,60,40,.4)'; x.fillRect(w / 2 - 1, 0, 3, h);
        // 왼쪽: 그림
        x.strokeStyle = '#3a3428'; x.lineWidth = 2; x.beginPath(); x.moveTo(40, 320); x.quadraticCurveTo(110, 220, 200, 70); x.stroke();
        [[90, 260, -0.6], [120, 210, 0.7], [140, 170, -0.5], [165, 130, 0.6], [185, 95, -0.4]].forEach(([cx, cy, a]) => { x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = 'rgba(70,90,60,.35)'; x.beginPath(); x.ellipse(28, 0, 30, 10, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(0, 0); x.lineTo(58, 0); x.stroke(); x.restore(); });
        const star = (cx, cy, r) => { for (let k = 0; k < 8; k++) { const a = k * PI / 4; x.beginPath(); x.ellipse(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55, r * 0.5, r * 0.22, a, 0, 7); x.stroke(); } };
        star(70, 90, 26); star(200, 250, 20);
        x.fillStyle = '#3a3428'; x.font = `14px ${FM}`; x.textAlign = 'center'; x.fillText('열매', 70, 132); x.fillText('열매(쪼갠 곳)', 200, 286);
        // 오른쪽: 글
        vpage(x, w, h, ['붓순나무', '목련과의 상록 소교목', '일본산 대회향이라고도 함', '중부 이남 산과 들에 자람', '열매에 시킴산이 들어 있어', '경련을 일으키나 맹독은 아님', '묘지에 심고', '가지를 관에 넣음', '잎을 말리고 껍질을 찧어', '가루향을 만든다'], { cw: 23, fs: 17, top: 24, right: 14, col: '#2a2520' });
        x.fillStyle = '#2a2520'; x.font = `12px ${FM}`; x.textAlign = 'center'; x.fillText('식물도감　108', w * 0.75, h - 12);
      });
      g.add(B(0.38, 0.025, 0.27, 0x3a4a3a, 0, 0.0125, 0, { t: 0.002 }));
      g.add(M(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 16, 1, false, -0.48, 0.96).rotateX(PI / 2).scale(0.95, 0.06, 1), 0xebe4d0, 0, 0.03, 0, { ink: false }));
      g.add(S(0.37, 0.26, t, 0, 0.038, 0, { rx: -PI / 2 }));
      return g;
    },
  });

  function shikimiGeos(lv, fr, st, x0, y0, z0, ry, seed, sc = 1) {
    const r = rng(seed);
    st.push(xf(new THREE.CylinderGeometry(0.004 * sc, 0.006 * sc, 0.34 * sc, 5).rotateZ(PI / 2).rotateY(ry), x0, y0, z0));
    const ca = Math.cos(ry), sa = Math.sin(ry);
    for (let i = 0; i < 4; i++) {
      const t = (0.05 + i * 0.09) * sc, cx = x0 + ca * t, cz = z0 - sa * t;
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + r() * 0.5 + i; lv.push(xf(new THREE.SphereGeometry(0.03 * sc, 6, 4).scale(1, 0.12, 0.35), cx + Math.cos(a) * 0.03 * sc, y0 + 0.006 * sc + r() * 0.01, cz + Math.sin(a) * 0.03 * sc, 0, -a, 0)); }
    }
    for (let f = 0; f < 3; f++) {
      const t = (0.12 + f * 0.09) * sc, cx = x0 + ca * t + (r() - 0.5) * 0.02, cz = z0 - sa * t + 0.025 * sc;
      for (let k = 0; k < 8; k++) { const a = k * PI / 4; fr.push(xf(new THREE.SphereGeometry(0.006 * sc, 6, 4).scale(1.8, 0.8, 0.9), cx + Math.cos(a) * 0.01 * sc, y0 + 0.012 * sc, cz + Math.sin(a) * 0.01 * sc, 0, -a, 0)); }
    }
  }
  R('shikimi-sprig', {
    name: '붓순나무 가지', room: '7 機関庫 事務室 / 8 十方舎', kind: 'hand', size: [0.55, 0.03, 0.12],
    desc: '원작 H의 莽草: 윤기 나는 긴 타원 잎이 가지 끝에 모여 나고, 별 모양(8갈래) 열매가 달리는 상록수. 묘지에 심고 가지를 관에 넣으며, 장의사가 다발로 판다(고증 추정). 열매 조각이 貼菓子에 붙은 독. 상태: o.bucket 이면 十方舎 가게 앞 나무 들통에 꽂아 파는 가지 여덟 다발(높이 0.55m).',
    build: (o = {}) => {
      const g = grp(), lv = [], fr = [], st = [];
      if (!o.bucket) {
        shikimiGeos(lv, fr, st, -0.17, 0.008, 0, 0, 7);
        g.add(MG(st, 0x5a4a32, { edges: false })); g.add(MG(lv, 0x2e4a2a, { angle: 60 })); g.add(MG(fr, 0x6a4a2a, { edges: false }));
        return centerXZ(seat0(g));
      }
      g.add(C(0.16, 0.14, 0.3, 0xffffff, 0, 0.15, 0, { mat: grainMat('oke', '#9a7a50'), seg: 16 }));
      [0.06, 0.24].forEach((y) => g.add(torus(0.155, 0.008, 0x6a7a3a, 0, y, 0, { rx: PI / 2, ts: 24 })));
      g.add(C(0.14, 0.14, 0.01, 0x3a4a4a, 0, 0.27, 0, { ink: false, seg: 16 }));
      const r = rng(5);
      for (let i = 0; i < 8; i++) {
        const a = i * PI / 4, sub = new THREE.Group(); sub.position.set(Math.cos(a) * 0.06, 0.15, Math.sin(a) * 0.06); sub.rotation.set(0, -a, PI / 2 - 0.25); g.add(sub);
        const l2 = [], f2 = [], s2 = []; shikimiGeos(l2, f2, s2, 0.05, 0, 0, 0, 20 + i, 1.15);
        sub.add(MG(s2, 0x5a4a32, { edges: false })); sub.add(MG(l2, 0x2e4a2a, { angle: 60 })); if (i % 2) sub.add(MG(f2, 0x6a4a2a, { edges: false }));
      }
      return centerXZ(g);
    },
  });

  R('accident-ledger', {
    name: '444호 사고 기록부', room: '7 機関庫 事務室', kind: 'hand', size: [0.4, 0.03, 0.28],
    desc: '機関庫의 444호 사고 기록부(게임 창작 — 원작 B의 사실: 大正12년 이래 「二十数件」의 轢殺 「記録保持者」, 3년 전 차가운 가을비 밤 陸橋 밑의 「気の狂った四十女」, 그 뒤 長田이 화환을 49일간 다는 습관, 2월~3월의 돼지 넷). 펼친 왼쪽은 흐린 옛 기록 줄, 오른쪽 끝에 「昭和六年秋　Ｈ驛西方陸橋下　婦人（四十位）」, 이어 올해의 네 줄과 「花環」 칸(단 날짜와 49일째 내리는 날). 끼워 둔 十方舎 영수증(jippousha-receipt)이 화환을 어디서 샀는지 알려 준다. 상태: o.closed 이면 덮은 장부.',
    build: (o = {}) => {
      const g = grp();
      if (o.closed) { g.add(B(0.2, 0.03, 0.28, 0x3a2a1c, 0, 0.015, 0, { t: 0.002 })); g.add(S(0.05, 0.2, signTex('ledger444', '사고기록 D50 444', { vert: true, fs: 22, bg: '#e2d6b8', fg: '#2a2015' }), 0.05, 0.031, 0, { rx: -PI / 2 })); return g; }
      const t = tex('ledger444', 560, 392, (x, w, h) => {
        paperBase(x, w, h, { bg: '#e6dcc4', n: 220, seed: 91, stains: [[0.3, 0.3, 0.2, 'rgba(110,90,60,.25)']] });
        x.strokeStyle = 'rgba(150,60,50,.45)'; x.lineWidth = 1; for (let i = 0; i <= 18; i++) { const cx = w - 10 - i * 30; x.beginPath(); x.moveTo(cx, 10); x.lineTo(cx, h - 10); x.stroke(); }
        x.fillStyle = 'rgba(60,40,20,.5)'; x.fillRect(w / 2 - 1, 0, 2, h);
        const cols = ['열차 사고 기록　D50 444', '쇼와 6년 가을　H역 서쪽 육교 밑', '　부인(마흔 살쯤)　찬비 오는 밤', '　화환　오사다', null,
          '쇼와9년 2월 11일　B역 부근 커브', '　흑돼지　화환　2.11~3.31', '2월 18일　같은 곳　흑돼지', '　화환　2.18~4.7', '2월 25일　같은 곳　흰돼지', '　화환　2.25~4.14', '3월 4일　같은 곳　흰돼지', '　화환　3.4~4.21', null, null, null, null, null];
        vpage(x, w, h, cols, { cw: 30, fs: 16, top: 18, right: 10, col: '#2a2520', seed: 3 });
      });
      g.add(B(0.4, 0.016, 0.28, 0x3a2a1c, 0, 0.008, 0, { t: 0.002 }));
      g.add(B(0.39, 0.01, 0.27, 0xe6dcc4, 0, 0.021, 0, { ink: false }));
      g.add(S(0.39, 0.27, t, 0, 0.0262, 0, { rx: -PI / 2 }));
      return g;
    },
  });

  // 列車運行圖表(ダイヤグラム): 원작 시각(04:42 旅客이 커브 통과, 444 화물 H着 05:30)에 맞춘 게임 창작
  const diaTex = () => tex('diagram', 720, 540, (x, w, h) => {
    x.fillStyle = '#ece6d2'; x.fillRect(0, 0, w, h);
    const st = [['Y', 70], ['B　236.2', 300], ['(237)', 330], ['H　243.0', 470], ['N', 510]];
    const t0 = 3.5, t1 = 6.5, X = (t) => 110 + (t - t0) / (t1 - t0) * (w - 140);
    x.strokeStyle = 'rgba(120,60,50,.35)'; x.lineWidth = 1;
    for (let m = 0; m <= 180; m += 10) { const xx = X(t0 + m / 60); x.lineWidth = m % 60 === 0 ? 2 : 1; x.beginPath(); x.moveTo(xx, 50); x.lineTo(xx, h - 20); x.stroke(); }
    x.fillStyle = '#2a2520'; x.font = `16px ${FG}`; x.textAlign = 'center';
    for (let hh = 4; hh <= 6; hh++) x.fillText(String(hh), X(hh), 40);
    x.textAlign = 'left';
    st.forEach(([n, y]) => { x.strokeStyle = 'rgba(40,40,40,.45)'; x.lineWidth = 1; x.beginPath(); x.moveTo(100, y); x.lineTo(w - 20, y); x.stroke(); x.fillStyle = '#2a2520'; x.font = `15px ${FM}`; x.fillText(n, 8, y + 5); });
    const line = (pts, col, wd, dash) => { x.strokeStyle = col; x.lineWidth = wd; x.setLineDash(dash || []); x.beginPath(); pts.forEach(([t, y], i) => (i ? x.lineTo(X(t), y) : x.moveTo(X(t), y))); x.stroke(); x.setLineDash([]); };
    line([[3.95, 70], [4.667, 300], [4.7, 330], [4.83, 470], [4.9, 510]], '#b8302a', 3);
    line([[3.9, 70], [5.167, 300], [5.2, 330], [5.5, 470]], '#1f2f5a', 3);
    line([[4.6, 510], [4.7, 470], [5.0, 300], [5.6, 70]], '#3a6a3a', 2, [8, 5]);
    x.font = `bold 15px ${FM}`; x.fillStyle = '#b8302a'; x.fillText('상행 야간 여객', X(4.1), 160);
    x.fillStyle = '#1f2f5a'; x.fillText('상행 화물(D50 444)', X(4.35), 230); x.fillText('H 착 5.30', X(5.5) - 90, 490);
    x.fillStyle = '#2a2520'; x.font = `bold 22px ${FM}`; x.textAlign = 'center'; x.fillText('열차 운행 도표　Y―N 간(발췌)', w / 2, 22);
    speck(x, w, h, 120, '#8a7a5a', 2, 4, 0.05, 0.2);
  });
  R('train-diagram', {
    name: '열차 운행 도표(다이어그램)', room: '7 機関庫 事務室', kind: 'wall', size: [1.24, 0.94, 0.03],
    desc: '機関庫 사무실 벽의 열차 운행 도표(게임 창작 장치 — 원작의 시각에 맞췄다): 가로 3:30~6:30, 세로 Y·B(236.2哩)·커브 里程標(237)·H(243.0哩)·N. 붉은 실선 上り 夜行 旅客(B 통과 4:40, 커브 4:42 — 원작 G), 남색 실선 上り 화물 D50 444(B 통과 5:10, H着 5:30 — 원작 C), 초록 점선 下り. 원작은 B~커브 「一哩足らず」, 커브~H 「約六哩」. 「旅客이 지나간 직후, 화물이 오기 전」의 틈을 보는 시각 퍼즐. 벽 높이 1.5m(중심).',
    build: () => {
      const g = grp();
      g.add(B(1.24, 0.94, 0.02, K.varnishD, 0, 1.5, 0.01));
      g.add(S(1.18, 0.88, diaTex(), 0, 1.5, 0.0215));
      return g;
    },
  });

  R('staff-timetable', {
    name: '444호 화물 열차 운전 시각표 카드', room: '1 444호 운전실 / 7 機関庫 事務室', kind: 'hand', size: [0.1, 0.002, 0.17],
    desc: '기관수가 운전실에 끼워 두는 운전 시각표 카드(게임 창작 — 열차 번호 「上リ 第八二四列車」는 가공, 시각은 원작과 도표에 맞춤): Ｙ發 … Ｂ 5.10 通過 … Ｈ着 5.30, 「Ｄ50 444　長田」. 그을음 손자국, 셀룰로이드 덮개.',
    build: (o = {}) => {
      const g = grp();
      const t = tex('staff-card', 200, 340, (x, w, h) => {
        paperBase(x, w, h, { bg: '#ebe4cc', n: 80, seed: 101, stains: [[0.7, 0.8, 0.2, 'rgba(30,25,20,.35)']] });
        x.fillStyle = '#2a2520'; x.textAlign = 'center'; x.font = `bold 18px ${FM}`; x.fillText('상행　제824열차', w / 2, 28); x.font = `14px ${FM}`; x.fillText('화물　D50 444', w / 2, 50);
        x.strokeStyle = 'rgba(60,60,60,.5)'; x.lineWidth = 1;
        [['Y', '발 1.42'], ['…', ''], ['B', '5.10 통과'], ['(237)', ''], ['H', '착 5.30'], ['', ''], ['H', '발 6.25'], ['…', ''], ['N', '착 9.10']].forEach(([a, b], i) => { const y = 82 + i * 28; x.beginPath(); x.moveTo(16, y + 8); x.lineTo(w - 16, y + 8); x.stroke(); x.textAlign = 'left'; x.fillText(a, 22, y); x.textAlign = 'right'; x.fillText(b, w - 22, y); });
        x.textAlign = 'center'; x.font = `13px ${FM}`; x.fillText('기관수　오사다', w / 2, h - 18);
      });
      g.add(B(0.1, 0.0015, 0.17, 0xebe4cc, 0, 0.00075, 0, { t: 0.0008 }));
      g.add(S(0.1, 0.17, t, 0, 0.0016, 0, { rx: -PI / 2 }));
      g.add(B(0.102, 0.0004, 0.172, 0, 0, 0.0019, 0, { mat: gmat(0xf0f4f0, 0.15), ink: false }));
      if(o.clipped){
        const holder=grp(),arm=grp(holder);
        // The side plate sits above eye height. The metal bracket turns
        // the card out towards the cab steps and angles its top forward.
        holder.rotation.x=.48;
        arm.add(B(.018,.028,.09,0x63543e,.042,0,-.052,{ry:-.838,ink:false}));
        arm.add(B(.045,.019,.027,0x514432,0,0,-.017,{ink:false}));
        g.rotation.x=PI/2;holder.add(g);
        holder.add(B(.108,.18,.005,0x41352c,0,0,-.0025,{t:.0005}));
        for(const side of [-1,1])
          holder.add(B(.006,.179,.005,0x7b694a,side*.052,0,.0025,{ink:false}));
        holder.add(B(.041,.008,.007,0x8c7950,0,.084,.0035,{ink:false}));
        return arm;
      }
      return g;
    },
  });

  R('jippousha-receipt', {
    name: '짓포샤 화환 영수증', room: '7 機関庫 事務室(사고 기록부 사이)', kind: 'hand', size: [0.08, 0.001, 0.15],
    desc: '원작 H: 片山은 機関庫에서 オサ泉이 화환을 사는 곳을 물어 機関庫 뒤 H市 뒷골목의 十方舎를 알아낸다. 그 연결을 손에 쥐는 종이로 만든 것(게임 창작): 세로쓰기 영수증 「領收證　一金六拾錢也　但シ花環代　二月十一日　十方舎」(값은 원작 I의 60銭), 붉은 네모 도장 「十方舎」, 가게 주소 「Ｈ市　機關庫裏」. 사고 기록부에 끼워져 있다.',
    build: () => {
      const g = grp();
      const t = tex('receipt', 160, 300, (x, w, h) => {
        paperBase(x, w, h, { bg: '#efe8d4', n: 60, seed: 111, folds: [[0, 0.5, 1, 0.5]] });
        vpage(x, w, h, [[['영수증', 20, '#2a2520', 22]], '일금 60전정', '단, 화환 대금', '위와 같이 받음', '2월 11일', [['H시기관고뒤', 120, '#2a2520', 13]], [['짓포샤', 150]]], { cw: 22, fs: 17, top: 40, right: 8, col: '#2a2520' });
        x.strokeStyle = '#b8302a'; x.lineWidth = 3; x.strokeRect(14, 220, 44, 44); x.fillStyle = '#b8302a'; x.font = `bold 14px ${FM}`; x.textAlign = 'center'; vt(x, '짓포', 30, 234, 14, 1.1); vt(x, '샤인', 46, 234, 14, 1.1);
      });
      g.add(S(0.08, 0.15, t, 0, 0.0006, 0, { rx: -PI / 2 }));
      g.add(B(0.08, 0.0004, 0.15, 0xefe8d4, 0, 0.0002, 0, { ink: false }));
      return g;
    },
  });

  R('shidashi-box', {
    name: '배달 음식 찬합', room: '7 機関庫 事務室', kind: 'hand', size: [0.24, 0.18, 0.24],
    desc: '원작 H 무렵: 片山 일행은 事務室에서 저녁을 「仕出し」 요리로 먹으며 과자를 연구한다. 고증 추정: 검은 옻칠 두 단 찬합(24cm 각)과 뚜껑, 안은 붉은 칠, 배달 가게 이름을 쓴 종이띠는 생략. 상태: o.open 이면 뚜껑을 옆에 두고 한 단을 내려 반찬(달걀말이·조림·밥)이 보인다.',
    build: (o = {}) => {
      const g = grp(), bk = 0x1a1414, rd = 0x7a2a22;
      if (!o.open) {
        [0.04, 0.12].forEach((y) => { g.add(B(0.24, 0.075, 0.24, bk, 0, y, 0, { t: 0.003 })); g.add(B(0.242, 0.004, 0.242, rd, 0, y - 0.035, 0, { ink: false })); });
        g.add(B(0.245, 0.03, 0.245, bk, 0, 0.17, 0, { t: 0.003 }));
        return g;
      }
      g.add(B(0.24, 0.075, 0.24, bk, -0.13, 0.0375, 0, { t: 0.003 })); g.add(B(0.22, 0.005, 0.22, rd, -0.13, 0.073, 0, { ink: false }));
      g.add(B(0.24, 0.075, 0.24, bk, 0.13, 0.0375, 0, { t: 0.003 })); g.add(B(0.22, 0.005, 0.22, rd, 0.13, 0.073, 0, { ink: false }));
      const food = [bg(0.09, 0.03, 0.04, -0.17, 0.085, -0.05), bg(0.09, 0.03, 0.04, -0.17, 0.085, 0.0)];
      g.add(MG(food, 0xe0c060, { edges: false }));
      g.add(MG([sg(0.03, -0.08, 0.085, 0.05), sg(0.03, -0.1, 0.085, -0.06)], 0x6a4a2a, { edges: false }));
      g.add(B(0.2, 0.03, 0.2, 0xf2eee4, 0.13, 0.085, 0, { ink: false }));
      g.add(B(0.245, 0.03, 0.245, bk, 0.0, 0.015, 0.27, { t: 0.003 }));
      return centerXZ(g);
    },
  });

  R('daruma-stove', {
    name: '배불뚝이 무쇠 난로', room: '7 機関庫 事務室 / 9 온실', kind: 'floor', size: [0.7, 2.6, 0.83],
    desc: '1930년대 철도 사무실과 학교의 무쇠 달마 난로(고증 추정): 지름 0.46m 배불뚝 몸통(높이 0.9m), 운모 들여다보는 창, 재받이 문, 함석 받침판과 모래, 위 주전자, 연통(지름 12cm)이 2.4m까지 올라가 −z(벽) 쪽으로 꺾인다. 상태: o.lit 이면 창과 틈에 불빛.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.7, 0.02, 0.7, 0x8a8a84, 0, 0.01, 0));
      g.add(lathe([[0, 0], [0.2, 0], [0.22, 0.08], [0.2, 0.15], [0.24, 0.35], [0.23, 0.6], [0.18, 0.78], [0.12, 0.86], [0, 0.88]], 0x262524, 0, 0.02, 0, { seg: 20, t: 0.008 }));
      g.add(B(0.12, 0.08, 0.04, 0, 0, 0.45, 0.22, { mat: o.lit ? lmat(0xff9a40) : T.mat(0x3a2a20), ink: false }));
      g.add(B(0.16, 0.08, 0.03, 0x3a3937, 0, 0.12, 0.21));
      g.add(C(0.06, 0.06, 1.5, 0x3a3937, 0, 1.65, 0, { seg: 12 }));
      g.add(C(0.06, 0.06, 0.4, 0x3a3937, 0, 2.4, -0.2, { rx: PI / 2, seg: 12 }));
      g.add(C(0.07, 0.07, 0.04, 0x3a3937, 0, 0.92, 0, { seg: 12 }));
      g.add(lathe([[0, 0], [0.09, 0], [0.1, 0.06], [0.07, 0.11], [0.03, 0.12], [0, 0.12]], 0x9a8a6a, 0.12, 0.88, 0.0, { seg: 16, t: 0.003 }));
      g.add(tube([[0.2, 0.95, 0], [0.24, 0.98, 0], [0.26, 1.0, 0]], 0.008, 0x9a8a6a));
      return centerXZ(g);
    },
  });

  R('wall-phone', {
    name: '철도 자석식 벽걸이 전화기', room: '7 機関庫 事務室', kind: 'wall', size: [0.34, 0.72, 0.25],
    desc: '機関庫 사무실의 鉄道 전화(고증 추정: 떡갈나무 상자, 위 종 둘, 오른쪽 발전기 손잡이, 왼쪽 걸린 수화기, 앞 나팔 송화기, 명판 「鐵道電話」). 원작 C의 「二時間程して」 커브의 흑돼지 보고, 원작 H의 葬具屋 탐문이 이 전화로 들어온다. 벽 높이 1.5m(중심). 상태: o.off 이면 수화기를 내린다(통화 중).',
    build: (o = {}) => {
      const g = grp(), y0 = 1.5;
      g.add(B(0.26, 0.62, 0.14, 0x6a4a2c, 0, y0, 0.07));
      g.add(B(0.28, 0.05, 0.16, 0x5a3a22, 0, y0 + 0.33, 0.08));
      [-0.06, 0.06].forEach((x) => g.add(lathe([[0, 0], [0.045, 0], [0.04, 0.03], [0, 0.035]], K.brass, x, y0 + 0.24, 0.145, { rx: PI / 2, t: 0.003 })));
      g.add(C(0.02, 0.02, 0.1, 0x2a2a2a, 0, y0 + 0.05, 0.19, { rx: PI / 2, seg: 10 }));
      g.add(lathe([[0.02, 0], [0.04, 0.03], [0.045, 0.05], [0, 0.05]], 0x1a1a1a, 0, y0 + 0.05, 0.24, { rx: PI / 2, t: 0.003 }));
      g.add(C(0.01, 0.01, 0.06, K.ironD, 0.15, y0 - 0.05, 0.08, { rz: PI / 2, seg: 8 }));
      g.add(B(0.015, 0.1, 0.015, K.ironD, 0.18, y0 - 0.1, 0.08));
      g.add(C(0.012, 0.012, 0.03, 0x1a1a1a, 0.18, y0 - 0.15, 0.1, { rx: PI / 2, seg: 8 }));
      if (!o.off) { g.add(C(0.02, 0.025, 0.16, 0x1a1a1a, -0.17, y0 + 0.02, 0.08, { seg: 10 })); g.add(B(0.02, 0.06, 0.03, K.ironD, -0.15, y0 + 0.12, 0.08)); }
      g.add(S(0.14, 0.04, signTex('rtel', '철도전화', { fs: 26, bg: '#c8a85a', fg: '#1a1a1a', border: false }), 0, y0 - 0.22, 0.141));
      return g;
    },
  });

  // ======================================================================
  // 8 十方舎 가게(3월 13일 화요일 오후) — 葬具屋
  // ======================================================================
  const plaster = (key, base, dirt) => tmat(key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); speck(x, w, h, dirt || 300, '#5a5040', 4, key.length, 0.05, 0.25);
    const gr = x.createLinearGradient(0, h * 0.6, 0, h); gr.addColorStop(0, 'rgba(70,60,45,0)'); gr.addColorStop(1, 'rgba(70,60,45,.4)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(80,70,55,.4)'; x.lineWidth = 1.5; const r = rng(key.length); for (let i = 0; i < 6; i++) { let px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (r() - 0.5) * 40; py += r() * 30; x.lineTo(px, py); } x.stroke(); }
  });
  R('jippousha-facade', {
    name: '짓포샤 가게 앞면(2층 상가 주택)', room: '8 十方舎 가게(뒷골목)', kind: 'wall', size: [3.94, 5.6, 0.9],
    desc: '원작 I 「薄穢い二階建の葬具屋」, H市 뒷골목 機関庫 뒤편, 출입구는 「門口」. 생김새는 고증 추정(쇼와 초기 지방 도시의 작은 상가 町家): 間口 2間(3.64m), 1층은 왼쪽 2/3가 門口(유리 미닫이 넷, 둘이 열림)와 오른쪽 나무 格子窓, 1층 위 기와 차양(庇)과 그 위 가로 간판 「舎方十」(오른쪽→왼쪽으로 十方舎), 문 옆 세로 간판 「葬具一式」 「花環 貼菓子 抹香」, 2층은 낮은 회벽에 나무 난간 창과 덧문, 맨 위 기와 처마. 회벽은 얼룩지고 금이 갔다. 등(z=0)이 가게 안쪽 면이고 앞면(+z)이 골목 쪽이다 — 방에서는 가게 남벽에 바깥을 보게 놓는다. 상태: o.open(기본 true) 문 둘이 열림, o.lit 이면 안의 전구 빛이 유리에 비친다.',
    build: (o = {}) => {
      const g = grp(), W = 3.64, wd = 0x3b2c20, pm = plaster('jf-plaster', '#b0a48a');
      // 기둥과 들보
      [-W / 2, W / 2].forEach((x) => g.add(B(0.14, 5.2, 0.14, wd, x, 2.6, 0.07)));
      g.add(B(W + 0.14, 0.18, 0.16, wd, 0, 2.3, 0.08));
      g.add(B(W + 0.14, 0.14, 0.16, wd, 0, 5.1, 0.08));
      // 1층 門口(왼쪽 2.4m): 유리 미닫이 넷
      const op = o.open !== false;
      [[-1.5, 0.03], [-0.9, 0.07], [-0.3, 0.03], [0.3, 0.07]].forEach(([x, z], i) => {
        const xx = op && (i === 1 || i === 2) ? x + (i === 1 ? -0.6 : 0.6) : x;
        const f = [bg(0.6, 0.05, 0.035, xx, 2.17, z), bg(0.6, 0.25, 0.035, xx, 0.125, z), bg(0.04, 2.1, 0.035, xx - 0.28, 1.12, z), bg(0.04, 2.1, 0.035, xx + 0.28, 1.12, z), bg(0.52, 0.03, 0.035, xx, 1.25, z)];
        g.add(MG(f, wd)); g.add(B(0.52, 1.85, 0.004, 0, xx, 1.2, z, { mat: o.lit ? gmat(0xf0d8a0, 0.35) : gmat(0x9aa8a8, 0.32), ink: false }));
      });
      g.add(B(2.4, 0.04, 0.12, 0x2a2018, -0.6, 0.02, 0.06, { ink: false }));
      // 오른쪽 格子窓
      g.add(B(1.24, 0.7, 0.1, 0xffffff, 1.2, 0.35, 0.05, { mat: pm }));
      const lat = []; for (let i = 0; i < 14; i++) lat.push(bg(0.03, 1.5, 0.04, 0.62 + i * 0.085, 1.45, 0.1)); lat.push(bg(1.24, 0.05, 0.05, 1.2, 2.2, 0.1), bg(1.24, 0.05, 0.05, 1.2, 0.72, 0.1));
      g.add(MG(lat, wd)); g.add(B(1.2, 1.45, 0.02, 0x20180f, 1.2, 1.45, 0.04, { ink: false }));
      // 차양(庇)과 간판
      g.add(B(W + 0.3, 0.06, 0.9, 0xffffff, 0, 2.55, 0.45, { mat: tileRoof(), rx: 0.28 }));
      [-1.5, 0, 1.5].forEach((x) => g.add(M(new THREE.BoxGeometry(0.05, 0.05, 0.85).rotateX(-0.6), wd, x, 2.4, 0.4)));
      g.add(B(1.8, 0.42, 0.05, 0x2a2018, 0, 3.05, 0.12));
      g.add(S(1.74, 0.36, signTex('jippousha', '짓포샤', { fs: 64, w: 360, h: 80, bg: '#2a2018', fg: '#e8dcc0', border: false }), 0, 3.05, 0.146));
      g.add(B(0.28, 1.5, 0.04, 0xd8ccb0, -1.98 + 0.14 + 0.02, 1.35, 0.2));
      g.add(S(0.26, 1.48, tex('jf-tate', 80, 440, (x, w, h) => { x.fillStyle = '#d8ccb0'; x.fillRect(0, 0, w, h); speck(x, w, h, 80, '#6a5a40', 2, 3, 0.1, 0.3); x.fillStyle = '#1d1a16'; x.font = `bold 40px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; vt(x, '장의용품', w / 2, 40, 40, 1.15); x.font = `bold 26px ${FM}`; vt(x, '화환·과자·향', w / 2, 230, 26, 1.1); }), -1.82, 1.35, 0.222));
      // 2층: 회벽, 난간 창, 덧문
      g.add(B(W, 2.6, 0.12, 0xffffff, 0, 3.8, 0.06, { mat: pm }));
      g.add(B(2.2, 0.9, 0.02, 0x241a12, -0.2, 4.0, 0.125, { ink: false }));
      const rail = [bg(2.3, 0.06, 0.06, -0.2, 3.62, 0.2), bg(2.3, 0.05, 0.05, -0.2, 3.95, 0.2)]; for (let i = 0; i < 12; i++) rail.push(bg(0.03, 0.36, 0.03, -1.28 + i * 0.196, 3.78, 0.2));
      g.add(MG(rail, wd));
      g.add(B(0.9, 0.95, 0.04, 0xffffff, 1.3, 4.0, 0.14, { mat: plankWall('amado', '#4a3a2a') }));
      g.add(B(W + 0.5, 0.06, 0.9, 0xffffff, 0, 5.3, 0.44, { mat: tileRoof(), rx: 0.4 }));
      return g;
    },
  });

  R('shop-floor', {
    name: '짓포샤 흙바닥과 마루(작업 마루)', room: '8 十方舎 가게', kind: 'floor', size: [3.64, 0.45, 5.46],
    desc: '가게 겸 작업장의 바닥(고증 추정): 앞(+z, 門口 쪽) 1.8m는 다진 흙 土間(손님이 서는 곳 — 원작 I의 水槽가 손님 바로 옆), 뒤 3.66m는 높이 0.45m 板の間(주인이 앉아 薬研을 갈고 화환을 만드는 작업 마루, 뒤쪽에 유리 진열장과 장지). 경계에 느티나무 上がり框와 디딤돌. 판 위에 톱밥과 짚 부스러기.',
    build: () => {
      const g = grp(), W = 3.64, D = 5.46, dz = 1.8, hh = 0.45;
      g.add(B(W, 0.04, dz, 0xffffff, 0, 0.02, D / 2 - dz / 2, { mat: tmat('doma', 256, 256, (x, w, h) => { x.fillStyle = '#5e5242'; x.fillRect(0, 0, w, h); speck(x, w, h, 600, '#3a3024', 2, 41, 0.15, 0.4); }), ink: false }));
      g.add(B(W, hh - 0.04, D - dz, 0x3a2e22, 0, (hh - 0.04) / 2, -dz / 2, { ink: false }));
      g.add(B(W, 0.04, D - dz, 0xffffff, 0, hh - 0.02, -dz / 2, { mat: grainMat('itanoma', '#7a5e40', { planks: 10, dirt: 90 }) }));
      g.add(B(W, 0.1, 0.12, 0x5a3e26, 0, hh - 0.05, D / 2 - dz - 0.06));
      g.add(B(0.6, 0.18, 0.4, K.stone, 0.3, 0.09, D / 2 - dz + 0.25));
      const r = rng(7), bits = []; for (let i = 0; i < 30; i++) bits.push(bg(0.05 + r() * 0.08, 0.004, 0.008, -1.6 + r() * 3.2, hh + 0.002, -2.4 + r() * 3.4, 0, r() * 3, 0));
      g.add(MG(bits, K.straw, { edges: false }));
      return g;
    },
  });

  R('yagen', {
    name: '약연(약재 가는 쇠 홈통)과 마른 잎', room: '8 十方舎 가게', kind: 'hand', size: [0.42, 0.2, 0.36],
    desc: '원작 I: 주인이 마른 나뭇잎을 薬研으로 「ゴリゴリ」 갈고 있다 — 莽草 잎을 갈아 抹香을 만드는 현장(정독 노트 6절 9). 고증 추정: 무쇠 배 모양 홈통(길이 40cm, 높이 12cm, V자 홈), 가운데 축이 꿰인 무쇠 바퀴(지름 18cm)와 양쪽 나무 손잡이(폭 36cm), 홈 안의 초록빛 도는 갈색 잎가루, 옆에 마른 잎 한 줌. 상태: o.empty 이면 가루가 없다.',
    build: (o = {}) => {
      const g = grp();
      const sh = new THREE.Shape(); sh.moveTo(-0.2, 0.12); sh.quadraticCurveTo(-0.17, 0.0, 0, 0.0); sh.quadraticCurveTo(0.17, 0.0, 0.2, 0.12); sh.lineTo(-0.2, 0.12);
      g.add(ext(sh, 0.1, 0x2a2826, 0, 0, -0.05, { edges: true }));
      g.add(B(0.3, 0.04, 0.12, 0x2a2826, 0, 0.02, 0));
      if (!o.empty) g.add(B(0.3, 0.012, 0.03, 0x6a6040, 0, 0.11, 0, { ink: false }));
      g.add(C(0.09, 0.09, 0.025, 0x3a3836, 0.04, 0.13, 0, { rx: PI / 2, seg: 22 }));
      g.add(C(0.01, 0.01, 0.36, K.ironD, 0.04, 0.13, 0, { rx: PI / 2, seg: 8 }));
      [-1, 1].forEach((s) => g.add(C(0.016, 0.016, 0.1, K.cedarD, 0.04, 0.13, s * 0.14, { rx: PI / 2, seg: 8 })));
      if (!o.empty) { const r = rng(3), lv = []; for (let i = 0; i < 10; i++) lv.push(xf(new THREE.SphereGeometry(0.02, 6, 4).scale(1, 0.15, 0.4), -0.12 + r() * 0.08, 0.004, 0.12 + r() * 0.05, 0, r() * 3, 0)); g.add(MG(lv, 0x6a5a3a, { edges: false })); }
      return centerXZ(seat0(g));
    },
  });

  R('wreath-bench', {
    name: '화환 작업판(짚 틀·테이프·조화)', room: '8 十方舎 가게', kind: 'floor', size: [0.9, 0.31, 0.5],
    desc: '원작 I: 片山이 주문하자 주인은 「緑色のテープを巻いた小さな円い花環の藁台へ、白っぽい造花を差し」 화환을 만든다(60銭). 오른쪽 L: 주인은 オサ泉이 오면 일부러 화환을 천천히 만들었다. 고증 추정: 마루에 앉아 쓰는 낮은 작업판(높이 0.25m) 위에 감지 않은 짚 고리 둘, 초록 테이프 두루마리, 흰 종이 조화 더미, 철사 다발과 펜치, 가위, 풀 단지.',
    build: () => {
      const g = grp(), top = 0.25;
      g.add(B(0.9, 0.04, 0.5, 0xffffff, 0, top - 0.02, 0, { mat: grainMat('bench-w', '#8a6a48', { dirt: 40 }) }));
      [[-0.4, -0.2], [0.4, -0.2], [-0.4, 0.2], [0.4, 0.2]].forEach(([x, z]) => g.add(B(0.05, top - 0.04, 0.05, 0x5a3e26, x, (top - 0.04) / 2, z)));
      const rings = [tg(0.1, 0.028, -0.25, top + 0.028, -0.08, PI / 2, 0, 0, PI * 2, 24), tg(0.1, 0.028, -0.22, top + 0.084, -0.06, PI / 2, 0, 0, PI * 2, 24)];
      g.add(MG(rings, K.straw, { edges: false }));
      g.add(C(0.04, 0.04, 0.03, K.tapeG, 0.05, top + 0.015, -0.12, { seg: 16 }));
      g.add(C(0.012, 0.012, 0.031, 0xd8ccaa, 0.05, top + 0.016, -0.12, { seg: 10, ink: false }));
      const fl = [], r = rng(9); for (let i = 0; i < 14; i++) flowerGeos(fl, 0.2 + r() * 0.15, top + 0.01 + r() * 0.03, 0.05 + r() * 0.12, 0.018, 50 + i, false);
      g.add(MG(fl, K.flowerW, { edges: false }));
      g.add(torus(0.05, 0.006, 0x8a8a86, 0.32, top + 0.006, -0.12, { rx: PI / 2 }));
      g.add(B(0.12, 0.01, 0.02, K.steelD, 0.12, top + 0.005, 0.15, { ry: 0.4 }));
      g.add(C(0.03, 0.035, 0.05, 0xd8d0c0, 0.38, top + 0.025, 0.15, { seg: 12 }));
      return centerXZ(g);
    },
  });

  R('flower-tub', {
    name: '물통의 화초', room: '8 十方舎 가게(土間)', kind: 'floor', size: [0.52, 0.78, 0.52],
    desc: '원작 I: 손님 바로 옆의 「水槽(みずおけ)」 속 「美しい色々の草花」. 片山이 이 추운 철에 어디서 나느냐고 묻자 주인은 「Ｂ町の農蚕学校の温室でね――。土曜日の晩方に行けば」라고 답한다. 고증 추정: 대나무 테 두른 삼나무 물통(지름 0.5m, 높이 0.45m)에 물, 온실 꽃 — 카네이션(분홍·빨강), 스톡(흰·보라), 프리지어(노랑) — 다발마다 짚 끈, 다발 하나에 붙은 종이표 「農蚕學校溫室」(게임 창작). 3월에 피는 온실 꽃으로 정했다.',
    build: () => {
      const g = grp();
      g.add(C(0.25, 0.23, 0.45, 0xffffff, 0, 0.225, 0, { mat: grainMat('oke2', '#8a6a44'), seg: 20 }));
      [0.08, 0.38].forEach((y) => g.add(torus(0.245, 0.01, 0x7a8a4a, 0, y, 0, { rx: PI / 2, ts: 28 })));
      g.add(C(0.23, 0.23, 0.01, 0, 0, 0.42, 0, { mat: gmat(0x4a5a5a, 0.8), ink: false }));
      const r = rng(31), stems = [], cols = { 0xd98a96: [], 0xb83a40: [], 0xeae4f0: [], 0x8a5aa8: [], 0xe8c840: [] }, ck = Object.keys(cols);
      for (let i = 0; i < 26; i++) {
        const a = r() * PI * 2, d = r() * 0.16, x = Math.cos(a) * d, z = Math.sin(a) * d, hh = 0.25 + r() * 0.15, tx = x * 1.4, tz = z * 1.4;
        stems.push(xf(new THREE.CylinderGeometry(0.003, 0.004, hh, 4), (x + tx) / 2, 0.42 + hh / 2, (z + tz) / 2, (tz - z) * 1.5, 0, -(tx - x) * 1.5));
        const c = ck[i % ck.length]; cols[c].push(sg(0.022 + r() * 0.01, tx, 0.42 + hh, tz, 1, 0.7, 1, 7));
        if (c == 0xeae4f0 || c == 0x8a5aa8) cols[c].push(sg(0.016, tx, 0.42 + hh - 0.04, tz, 1, 1.4, 1, 6));
      }
      g.add(MG(stems, 0x4a6a3a, { edges: false }));
      ck.forEach((c) => g.add(MG(cols[c], Number(c), { edges: false })));
      g.add(B(0.05, 0.08, 0.003, 0xeee6d0, 0.12, 0.62, 0.14, { ry: 0.6, t: 0.001 }));
      g.add(S(0.045, 0.075, signTex('tag-onshitsu', '농잠학교온실', { vert: true, fs: 22, bg: '#eee6d0', fg: '#2a2520', border: false }), 0.1215, 0.62, 0.1415, { ry: 0.6 }));
      return g;
    },
  });

  // 貼菓子 진열(높은 굽 접시 위 탑)
  function hariStack(body, seeds, x, y, z, layers, seed) {
    for (let l = 0; l < layers; l++) { const n = Math.max(1, layers - l); for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + l; hariGeos(body, seeds, x + (n > 1 ? Math.cos(a) * 0.035 : 0), y + l * 0.006, z + (n > 1 ? Math.sin(a) * 0.035 : 0), a, seed + l * 10 + i); } }
  }
  R('glass-showcase', {
    name: '붙임과자 유리 진열장', room: '8 十方舎 가게', kind: 'floor', size: [1.5, 1.8, 0.46],
    desc: '원작 I: 作業場 뒤쪽에 「貼菓子」 같은 물건을 늘어놓은 「大きな硝子戸棚」 — 미끼 과자가 이 가게의 상품이라는 증거. 고증 추정: 白木 틀의 유리 장(폭 1.5m, 높이 1.8m, 깊이 0.45m), 앞 유리 미닫이 두 짝, 유리 선반 셋 — 맨 위는 굽 높은 접시(高杯) 셋에 쌓은 貼菓子 탑, 가운데는 종이 깐 쟁반의 貼菓子 줄과 상자, 아래는 抹香 봉지와 線香 상자. 상태: o.open 이면 오른쪽 유리문이 열려 있다.',
    build: (o = {}) => {
      const g = grp(), W = 1.5, H = 1.8, D = 0.45, fw = 0xc9ad84;
      const fr = [bg(W, 0.06, D, 0, 0.03, 0), bg(W, 0.05, D, 0, H - 0.025, 0), bg(0.05, H, 0.05, -W / 2 + 0.025, H / 2, D / 2 - 0.025), bg(0.05, H, 0.05, W / 2 - 0.025, H / 2, D / 2 - 0.025), bg(0.05, H, 0.05, -W / 2 + 0.025, H / 2, -D / 2 + 0.025), bg(0.05, H, 0.05, W / 2 - 0.025, H / 2, -D / 2 + 0.025)];
      g.add(MG(fr, fw));
      g.add(B(W - 0.04, H - 0.1, 0.01, 0xffffff, 0, H / 2, -D / 2 + 0.01, { mat: plankWall('case-back', '#a88c64') }));
      [-1, 1].forEach((s) => g.add(B(0.004, H - 0.12, D - 0.06, 0, s * (W / 2 - 0.02), H / 2, 0, { mat: gmat(0xd0dcdc, 0.25), ink: false })));
      const shelves = [0.55, 1.0, 1.42];
      shelves.forEach((y) => g.add(B(W - 0.1, 0.008, D - 0.08, 0, 0, y, 0, { mat: gmat(0xc8d8d4, 0.45), ink: false })));
      const op = o.open ? 0.62 : 0;
      [[-0.36, D / 2 - 0.01], [0.36 - op, D / 2 - 0.035]].forEach(([x, z]) => { g.add(MG([bg(0.72, 0.03, 0.02, x, H - 0.08, z), bg(0.72, 0.03, 0.02, x, 0.08, z), bg(0.03, H - 0.16, 0.02, x - 0.345, H / 2, z), bg(0.03, H - 0.16, 0.02, x + 0.345, H / 2, z)], fw)); g.add(B(0.68, H - 0.18, 0.004, 0, x, H / 2, z, { mat: gmat(0xd0dcdc, 0.22), ink: false })); });
      // 진열품
      const body = [], seeds = [], stand = [];
      [-0.45, 0, 0.45].forEach((x, i) => { stand.push(cg(0.08, 0.08, 0.012, x, 1.43, 0, 0, 0, 0, 16), cg(0.02, 0.045, 0.08, x, 1.476, 0, 0, 0, 0, 12), cg(0.09, 0.07, 0.015, x, 1.52, 0, 0, 0, 0, 16)); hariStack(body, seeds, x, 1.53, 0, 4, 100 + i * 7); });
      g.add(MG(stand, 0x2a1a14));
      g.add(B(1.2, 0.015, 0.3, 0xece6d6, 0, 1.012, 0, { ink: false }));
      for (let i = 0; i < 7; i++) hariGeos(body, seeds, -0.5 + i * 0.16, 1.02, -0.06 + (i % 2) * 0.12, i, 200 + i);
      g.add(MG(body, 0, { mat: hariTex(), angle: 50 })); g.add(MG(seeds, 0x6a4a2a, { edges: false }));
      [-0.4, -0.1].forEach((x) => g.add(B(0.2, 0.06, 0.14, 0xe8dcc0, x, 0.59, 0.05, { t: 0.002 })));
      [0.2, 0.42].forEach((x) => g.add(B(0.16, 0.12, 0.1, 0x8a6a44, x, 0.62, 0.0, { t: 0.002 })));
      return g;
    },
  });

  R('harigashi-box', {
    name: '붙임과자 상자(공물용)', room: '8 十方舎 가게 / 7 機関庫 事務室', kind: 'hand', size: [0.21, 0.065, 0.15],
    desc: '十方舎가 장례 공물로 파는 貼菓子 종이 상자(게임 창작: 経木 바닥에 종이 뚜껑, 상표 종이 「御供　貼菓子　十方舎」, 검은 테 두른 흰 종이띠). 片山이 미끼와 같은 과자인지 대조할 때 쓰는 물건. 상태: o.open 이면 뚜껑을 옆에 놓고 안에 아홉 장이 세 줄로 놓인 것이 보인다.',
    build: (o = {}) => {
      const g = grp();
      const lb = tex('hari-label', 300, 210, (x, w, h) => { x.fillStyle = '#efe9d8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1a1a1a'; x.lineWidth = 8; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = '#1a1a1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 34px ${FM}`; x.fillText('공　물', w / 2, 50); x.font = `bold 44px ${FM}`; x.fillText('붙임과자', w / 2, 110); x.font = `24px ${FM}`; x.fillText('짓　포　샤', w / 2, 168); });
      g.add(B(0.21, 0.05, 0.15, 0xd8c8a0, o.open ? -0.12 : 0, 0.025, 0, { t: 0.002 }));
      if (!o.open) { g.add(B(0.215, 0.015, 0.155, 0xefe9d8, 0, 0.057, 0, { t: 0.002 })); g.add(S(0.2, 0.14, lb, 0, 0.0652, 0, { rx: -PI / 2 })); return g; }
      g.add(B(0.2, 0.002, 0.14, 0xece6d6, -0.12, 0.051, 0, { ink: false }));
      const body = [], seeds = []; for (let i = 0; i < 9; i++) hariGeos(body, seeds, -0.18 + (i % 3) * 0.06, 0.052, -0.045 + Math.floor(i / 3) * 0.045, i, 300 + i, 0.75);
      g.add(MG(body, 0, { mat: hariTex(), angle: 50 })); g.add(MG(seeds, 0x6a4a2a, { edges: false }));
      g.add(B(0.215, 0.015, 0.155, 0xefe9d8, 0.12, 0.0075, 0.02, { t: 0.002, ry: 0.2 })); g.add(S(0.2, 0.14, lb, 0.12, 0.0152, 0.02, { rx: -PI / 2, rz: 0.2 }));
      return centerXZ(g);
    },
  });

  const shojiMat = (lit) => tmat(lit ? 'shoji-lit' : 'shoji', 128, 256, (x, w, h) => {
    x.fillStyle = lit ? '#f4e2b8' : '#e8e2d0'; x.fillRect(0, 0, w, h); speck(x, w, h, 40, '#8a806a', 3, 5, 0.05, 0.2);
    x.fillStyle = 'rgba(150,130,100,.25)'; x.fillRect(10, h * 0.7, 30, 20); x.fillRect(w - 50, h * 0.3, 24, 16);   // 덧바른 종이 자국
  }, lit ? { emissive: 0x6a4a20, emissiveIntensity: 0.6 } : null);
  R('shoji-door', {
    name: '안방으로 통하는 장지문(조금 열림)', room: '8 十方舎 가게 / 10 안방', kind: 'wall', size: [2.73, 2.4, 0.12],
    desc: '원작 I: 유리 진열장 너머 「奥座敷へ続くらしい障子扉が少しばかり明け放してある」. 그 틈으로 トヨ가 「ヘンな高さの処から、こう顔だけ出して」 거리를 본다(인물은 소품으로 만들지 않는다). J: 2~3년째 하루 종일 장지 틈으로 거리를 내다본다. 고증 추정: 가게와 안방 사이 1.5間(2.73m) 칸막이 — 가운데 1間(1.82m)에 장지 두 짝(각 0.9×1.76m, 살 가로 9칸·세로 4칸, 아래 판 0.3m), 양옆과 위(欄間 높이)는 회벽, 위에 鴨居. 종이는 누렇고 덧바른 자국. 등(z=0)이 안방 쪽, 앞(+z)이 가게 쪽. 상태: o.gap = 틈 폭(m, 기본 0.12, 0이면 닫힘), o.lit 이면 안방 전구로 종이가 따뜻하게 빛난다.',
    build: (o = {}) => {
      const g = grp(), W = 2.73, H = 2.4, ow = 1.82, oh = 1.76, gap = o.gap != null ? o.gap : 0.12, pm = plaster('shoji-wall', '#b8ab90', 200);
      [-1, 1].forEach((s) => g.add(B((W - ow) / 2, H, 0.1, 0xffffff, s * (ow / 2 + (W - ow) / 4), H / 2, 0.05, { mat: pm })));
      g.add(B(ow, H - oh - 0.1, 0.1, 0xffffff, 0, oh + 0.1 + (H - oh - 0.1) / 2, 0.05, { mat: pm }));
      g.add(B(ow + 0.08, 0.1, 0.12, 0x8a6a48, 0, oh + 0.05, 0.06));
      g.add(B(ow + 0.08, 0.04, 0.12, 0x8a6a48, 0, 0.02, 0.06));
      g.add(B(ow - 0.02, oh, 0.01, 0, 0, oh / 2, 0.005, { mat: lmat(o.lit ? 0x3a2a18 : 0x120e0a), ink: false }));
      const pw = 0.91;
      [[-pw / 2, 0.03], [pw / 2 - gap, 0.08]].forEach(([x, z]) => {
        const p = new THREE.Group(); p.position.set(x, 0, z); g.add(p);
        const fr = [bg(pw, 0.04, 0.03, 0, oh - 0.02, 0), bg(pw, 0.04, 0.03, 0, 0.32, 0), bg(0.035, oh, 0.03, -pw / 2 + 0.0175, oh / 2, 0), bg(0.035, oh, 0.03, pw / 2 - 0.0175, oh / 2, 0)];
        for (let i = 1; i < 4; i++) fr.push(bg(0.012, oh - 0.36, 0.02, -pw / 2 + i * pw / 4, 0.32 + (oh - 0.36) / 2, 0));
        for (let j = 1; j < 9; j++) fr.push(bg(pw - 0.05, 0.012, 0.02, 0, 0.32 + j * (oh - 0.36) / 9, 0));
        p.add(MG(fr, 0xc9ad84));
        p.add(B(pw - 0.06, 0.28, 0.015, 0xb09470, 0, 0.16, 0, { ink: false }));
        p.add(B(pw - 0.06, oh - 0.38, 0.004, 0xffffff, 0, 0.32 + (oh - 0.36) / 2, -0.004, { mat: shojiMat(!!o.lit), ink: false }));
      });
      return g;
    },
  });

  R('coffin-boards', {
    name: '관 판자 더미', room: '8 十方舎 가게 / 10 작업장', kind: 'floor', size: [1.82, 0.35, 0.6],
    desc: '원작 I·L의 관 짜기 재료: 「棺板」에 「ヨツメ・キリ」로 구멍을 내 짠다. 고증 추정: 대패질한 白木 삼나무 널(1.8m×30cm×1.5cm) 열 장을 각목 받침 둘 위에 쌓고, 짧은 마구리 널 넷과 대패, 먹통을 곁에 둔 것.',
    build: () => {
      const g = grp(), bd = [];
      [-0.7, 0.7].forEach((x) => g.add(B(0.1, 0.1, 0.6, 0x6a5238, x, 0.05, 0)));
      for (let i = 0; i < 10; i++) bd.push(bg(1.8, 0.015, 0.3, (i % 2) * 0.02, 0.108 + i * 0.016, -0.13 + (i % 3) * 0.01));
      for (let i = 0; i < 4; i++) bd.push(bg(0.6, 0.015, 0.3, 0.1 + (i % 2) * 0.03, 0.27 + i * 0.016, 0.15));
      g.add(MG(bd, 0, { mat: grainMat('sugi-board', '#d4bc94', { dirt: 10 }) }));
      g.add(B(0.26, 0.06, 0.07, 0x6a5238, -0.6, 0.29, 0.18));
      g.add(B(0.2, 0.08, 0.08, 0x3a2a1c, 0.6, 0.31, 0.2));
      return centerXZ(seat0(g));
    },
  });

  R('yotsume-kiri', {
    name: '네모 송곳', room: '8 十方舎 가게 / 10 작업장', kind: 'hand', size: [0.36, 0.03, 0.03],
    desc: '원작 L(편지): 「棺板に穴をあけるヨツメ・キリ」 — 3월 17일 밤 トヨ가 손에 들고 있다가 아버지를 찌른 「大きな錐」. 고증 추정: 둥근 나무 자루(길이 20cm, 지름 2.6cm, 손때), 쇠 테, 네모뿔 끝의 강철 촉(16cm). 방 10에서는 경찰이 거둬 종이 위에 놓은 모습으로만 보이고, 피는 그리지 않는다(수위).',
    build: () => {
      const g = grp();
      g.add(C(0.013, 0.012, 0.2, 0x8a6a44, -0.08, 0.013, 0, { rz: PI / 2, seg: 10, t: 0.002 }));
      g.add(C(0.0135, 0.0135, 0.012, K.ironD, 0.025, 0.013, 0, { rz: PI / 2, seg: 10, t: 0.001 }));
      g.add(C(0.004, 0.004, 0.13, K.steelD, 0.095, 0.013, 0, { rz: PI / 2, seg: 4, t: 0.001 }));
      g.add(M(new THREE.ConeGeometry(0.0045, 0.03, 4).rotateZ(-PI / 2), K.steel, 0.175, 0.013, 0, { t: 0.001 }));
      return centerXZ(seat0(g));
    },
  });

  R('funeral-lantern', {
    name: '장례용 흰 등롱', room: '8 十方舎 가게', kind: 'hand', size: [0.26, 0.56, 0.26],
    desc: '장의사가 빌려주는 흰 종이 등롱(고증 추정: 지름 26cm·높이 40cm 대나무 살 흰 종이 몸통, 위아래 검은 옻칠 테, 쇠고리와 걸쇠). 十方舎 가게 처마 안쪽에 두셋 걸려 있다. 상태: o.lit 이면 안의 초가 켜진다.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.06, 0], [0.11, 0.05], [0.13, 0.2], [0.11, 0.35], [0.06, 0.4], [0.06, 0.4]], 0, 0, 0.06, 0, { mat: o.lit ? T.mat(0xf6e8c0, { emissive: 0x8a6a30, emissiveIntensity: 0.7 }) : T.mat(0xeee8d8), seg: 20, t: 0.003 }));
      const rb = []; for (let i = 1; i < 8; i++) { const y = i * 0.05, rr = 0.06 + Math.sin(i / 8 * PI) * 0.07; rb.push(tg(rr + 0.001, 0.0012, 0, 0.06 + y, 0, PI / 2, 0, 0, PI * 2, 24)); }
      g.add(MG(rb, 0xd8d0c0, { edges: false }));
      g.add(C(0.065, 0.065, 0.06, 0x1a1414, 0, 0.03, 0, { seg: 16 }));
      g.add(C(0.065, 0.065, 0.05, 0x1a1414, 0, 0.485, 0, { seg: 16 }));
      g.add(torus(0.03, 0.004, K.ironD, 0, 0.535, 0, { t: 0.002 }));
      return g;
    },
  });

  // ======================================================================
  // 9 県立 B農蚕学校 온실(3월 17일 토요일 해 질 녘) — 게임 창작 방(장소는 원작)
  // ======================================================================
  R('greenhouse-bay', {
    name: '농잠학교 온실 2m 구간(맞배 유리 지붕)', room: '9 農蚕学校 온실', kind: 'floor', size: [2, 3.05, 4.6],
    desc: '원작 F·I: 県立 農蚕学校의 「温室」, 토요일 저녁이면 일반인에게도 꽃을 판다(「土曜日の晩方に行けば、貴方達にだって売ってくれますよ」). 생김새는 고증 추정(쇼와 초기 학교 온실): 폭 4.5m, 붉은 벽돌 허리벽 0.6m, 흰 칠 나무 틀과 유리벽(처마 1.85m), 맞배 유리 지붕(용마루 3.0m)과 용마루 환기창, 가운데 벽돌 통로. 길이 방향 x로 이어 놓는다. 상태: o.end 이면 −x 끝에 유리 박공벽과 여닫이 문(o.door 이면 열림). o.vent 이면 환기창이 들려 있다.',
    build: (o = {}) => {
      const g = grp(), L = 2, W = 4.5, kw = 0.6, eave = 1.85, ridge = 3.0, fw = 0xe0ddd2, gl = gmat(0xc8d8d6, 0.22);
      [-1, 1].forEach((s) => g.add(B(L, kw, 0.24, 0xffffff, 0, kw / 2, s * (W / 2 - 0.12), { mat: tmat('gh-brick', 128, 64, (x, w, h) => { x.fillStyle = '#8a7a6a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = -1; j < 4; j++) { x.fillStyle = (i + j) % 3 ? '#7a4030' : '#8a4a35'; x.fillRect(j * 36 + (i % 2) * 18 + 2, i * 16 + 2, 32, 12); } }) })));
      g.add(B(L, 0.03, 1.0, 0xffffff, 0, 0.015, 0, { mat: tmat('gh-floor', 128, 128, (x, w, h) => { x.fillStyle = '#8a7a6a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#7a4a38' : '#8a5440'; x.fillRect(j * 32 + 1, i * 16 + 1, 30, 14); } }), ink: false }));
      const fr = [], glass = [];
      [-1, 1].forEach((s) => {
        const z = s * (W / 2 - 0.05);
        [-L / 2 + 0.03, 0, L / 2 - 0.03].forEach((x) => fr.push(bg(0.06, eave - kw, 0.06, x, (kw + eave) / 2, z)));
        fr.push(bg(L, 0.07, 0.08, 0, eave, z), bg(L, 0.05, 0.1, 0, kw + 0.025, z), bg(L, 0.03, 0.04, 0, (kw + eave) / 2, z));
        glass.push(bg(L - 0.06, eave - kw - 0.08, 0.004, 0, (kw + eave) / 2, z));
        // 지붕 면
        const ang = Math.atan2(ridge - eave, W / 2 - 0.05), rl = Math.hypot(ridge - eave, W / 2 - 0.05);
        [-L / 2 + 0.03, 0, L / 2 - 0.03].forEach((x) => fr.push(xf(new THREE.BoxGeometry(0.05, 0.06, rl), x, (eave + ridge) / 2, s * (W / 4 - 0.025), -s * ang, 0, 0)));
        glass.push(xf(new THREE.BoxGeometry(L - 0.06, 0.004, rl - 0.06), 0, (eave + ridge) / 2 + 0.03, s * (W / 4 - 0.025), -s * ang, 0, 0));
      });
      fr.push(bg(L, 0.1, 0.1, 0, ridge, 0));
      g.add(MG(fr, fw)); g.add(MG(glass, 0, { mat: gl, edges: false }));
      const vent = new THREE.Group(); vent.position.set(0, ridge + 0.05, 0.05); vent.rotation.x = o.vent ? -0.35 : 0; g.add(vent);
      vent.add(B(L * 0.8, 0.03, 0.4, fw, 0, 0, 0.2)); vent.add(B(L * 0.76, 0.004, 0.36, 0, 0, 0.012, 0.2, { mat: gl, ink: false }));
      if (o.end) {
        const ef = [], eg = [], x = -L / 2 + 0.03;
        [-1.6, -0.5, 0.5, 1.6].forEach((z) => ef.push(bg(0.06, eave - 0.05, 0.06, x, eave / 2, z)));
        ef.push(bg(0.06, 0.06, W, x, eave, 0));
        eg.push(bg(0.004, eave - kw - 0.1, 1.0, x, (kw + eave) / 2, -1.05), bg(0.004, eave - kw - 0.1, 1.0, x, (kw + eave) / 2, 1.05));
        const tri = new THREE.Shape(); tri.moveTo(-W / 2 + 0.1, 0); tri.lineTo(W / 2 - 0.1, 0); tri.lineTo(0, ridge - eave - 0.05); tri.lineTo(-W / 2 + 0.1, 0);
        g.add(M(new THREE.ShapeGeometry(tri).rotateY(PI / 2), 0, x, eave, 0, { mat: T.mat(0xc8d8d6, { transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }), ink: false }));
        [-1, 1].forEach((s) => g.add(B(0.06, kw, 1.0, 0xffffff, x, kw / 2, s * 1.05, { mat: tmat('gh-brick', 128, 64, () => {}) })));
        g.add(MG(ef, fw)); g.add(MG(eg, 0, { mat: gl, edges: false }));
        const d = new THREE.Group(); d.position.set(x, 0, -0.5); d.rotation.y = o.door ? -1.2 : 0; g.add(d);
        d.add(MG([bg(0.05, 1.9, 0.05, 0, 0.95, 0.025), bg(0.05, 1.9, 0.05, 0, 0.95, 0.975), bg(0.05, 0.05, 1.0, 0, 1.875, 0.5), bg(0.05, 0.6, 1.0, 0, 0.3, 0.5)], fw));
        d.add(B(0.004, 1.2, 0.9, 0, 0, 1.25, 0.5, { mat: gl, ink: false }));
      }
      return centerXZ(g);
    },
  });

  function potPlant(pots, stems, blooms, x, y, z, kind, seed) {
    const r = rng(seed);
    pots.push(xf(new THREE.CylinderGeometry(0.075, 0.055, 0.13, 10), x, y + 0.065, z));
    if (kind === 'carnation') {
      for (let i = 0; i < 5; i++) { const dx = (r() - 0.5) * 0.08, dz = (r() - 0.5) * 0.08, hh = 0.3 + r() * 0.1; stems.push(cg(0.003, 0.003, hh, x + dx, y + 0.13 + hh / 2, z + dz, 0, 0, 0, 4)); blooms.push(sg(0.022, x + dx, y + 0.13 + hh, z + dz, 1, 0.7, 1, 7)); }
    } else if (kind === 'cineraria') {
      stems.push(sg(0.11, x, y + 0.18, z, 1, 0.45, 1, 8));
      for (let i = 0; i < 9; i++) { const a = i * 0.7, d = 0.04 + r() * 0.05; blooms.push(sg(0.022, x + Math.cos(a) * d, y + 0.25 + r() * 0.03, z + Math.sin(a) * d, 1, 0.4, 1, 6)); }
    } else {
      stems.push(sg(0.09, x, y + 0.15, z, 1, 0.3, 1, 8));
      for (let i = 0; i < 6; i++) { const a = i * 1.05, d = 0.03 + r() * 0.03; blooms.push(sg(0.016, x + Math.cos(a) * d, y + 0.19, z + Math.sin(a) * d, 1, 0.5, 1, 6)); }
    }
  }
  R('plant-bench', {
    name: '온실 화분 선반과 꽃', room: '9 農蚕学校 온실', kind: 'floor', size: [2, 1.17, 0.9],
    desc: '온실 양옆의 나무 살 선반(길이 2m, 깊이 0.9m, 높이 0.75m — 고증 추정)과 素焼き 화분 열둘: 학생이 기른 3월의 온실 꽃 — 카네이션(분홍·빨강, 키 큰 줄기), 시네라리아(보라·청색 둥근 무더기), 프리뮬러(분홍·노랑 낮은 무더기). 원작 I의 「美しい色々の草花」의 출처. 상태: o.kind = \'carnation\'·\'cineraria\'·\'primula\' 이면 한 가지 꽃만, 기본은 섞음. o.sold 이면 몇 자리가 비어 있다(팔려 나감).',
    build: (o = {}) => {
      const g = grp(), top = 0.75, wood = [];
      for (let i = 0; i < 8; i++) wood.push(bg(2, 0.025, 0.09, 0, top, -0.4 + i * 0.115));
      [-0.95, 0.95].forEach((x) => [-0.4, 0.4].forEach((z) => wood.push(bg(0.06, top, 0.06, x, top / 2, z))));
      wood.push(bg(2, 0.06, 0.04, 0, 0.3, 0.4), bg(2, 0.06, 0.04, 0, 0.3, -0.4));
      g.add(MG(wood, 0x8a7a5a));
      const pots = [], stems = [], pinks = [], purples = [], yellows = [], reds = [];
      const kinds = ['carnation', 'cineraria', 'primula'];
      for (let i = 0; i < 12; i++) {
        if (o.sold && i % 4 === 1) continue;
        const x = -0.8 + (i % 6) * 0.32, z = i < 6 ? -0.2 : 0.2, k = o.kind || kinds[i % 3];
        const target = k === 'carnation' ? (i % 2 ? pinks : reds) : k === 'cineraria' ? purples : (i % 2 ? pinks : yellows);
        potPlant(pots, stems, target, x, top + 0.0125, z, k, i + 3);
      }
      g.add(MG(pots, 0xa8603e)); g.add(MG(stems, 0x4a6a3a, { edges: false }));
      g.add(MG(pinks, 0xd98a96, { edges: false })); g.add(MG(reds, 0xb83a40, { edges: false })); g.add(MG(purples, 0x6a5aa8, { edges: false })); g.add(MG(yellows, 0xe8c840, { edges: false }));
      return g;
    },
  });

  R('sales-table', {
    name: '농과 즉매 탁자(토요 바자)', room: '9 農蚕学校 온실', kind: 'floor', size: [1.8, 1.21, 0.6],
    desc: '원작 F: 農蚕学校 農科가 매주 토요일 오후 학생이 기른 채소·과일·화초를 파는 바자(「仲々繁昌」). 고증 추정: 접이 나무 탁자(1.8×0.6m, 높이 0.75m) 위에 무 다발·파 다발, 신문지에 싼 꽃 다발 상자, 붓글씨 값표 「草花一束五錢」, 나무 돈궤, 뒤에 세운 종이 간판 「農科卽賣　毎週土曜日午後」. 해 질 녘이라 채소는 거의 팔렸다.',
    build: () => {
      const g = grp(), top = 0.75;
      g.add(B(1.8, 0.03, 0.6, 0xffffff, 0, top - 0.015, 0, { mat: grainMat('sale-t', '#9a7a50') }));
      [-1, 1].forEach((s) => { g.add(M(new THREE.BoxGeometry(0.04, 0.8, 0.04).rotateX(0.35), 0x6a5238, s * 0.8, top / 2, 0)); g.add(M(new THREE.BoxGeometry(0.04, 0.8, 0.04).rotateX(-0.35), 0x6a5238, s * 0.8, top / 2, 0)); });
      const rad = [], leaf = []; for (let i = 0; i < 3; i++) { rad.push(xf(new THREE.CylinderGeometry(0.035, 0.012, 0.36, 8).rotateZ(PI / 2), -0.55, top + 0.04 + i * 0.03, -0.1 + i * 0.07)); leaf.push(sg(0.07, -0.78, top + 0.05 + i * 0.03, -0.1 + i * 0.07, 1.4, 0.4, 0.8, 6)); }
      g.add(MG(rad, 0xf0ece0)); g.add(MG(leaf, 0x4a7a3a, { edges: false }));
      const ng = []; for (let i = 0; i < 8; i++) ng.push(xf(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 5).rotateZ(PI / 2), -0.15, top + 0.012 + (i % 3) * 0.014, 0.12 + (i % 4) * 0.018));
      g.add(MG(ng, 0x5a8a4a, { edges: false }));
      g.add(B(0.4, 0.12, 0.3, 0x8a6a44, 0.35, top + 0.06, 0.05));
      for (let i = 0; i < 3; i++) { g.add(M(new THREE.ConeGeometry(0.05, 0.3, 6).rotateZ(PI / 2 - 0.1), 0xd8d0bc, 0.32, top + 0.15 + i * 0.03, -0.05 + i * 0.09, { t: 0.002 })); g.add(T.ball(0.035, [0xd98a96, 0xe8c840, 0xeae4f0][i], 0.15, top + 0.16 + i * 0.03, -0.05 + i * 0.09, { ink: false })); }
      g.add(B(0.25, 0.1, 0.18, 0x5a3e26, 0.72, top + 0.05, 0.1));
      g.add(S(0.12, 0.2, signTex('price', '화초한단5전', { vert: true, fs: 22, bg: '#efe9d8', fg: '#1a1a1a', border: false }), 0.6, top + 0.1, 0.25, { rx: -0.3 }));
      [-0.6, 0.6].forEach((x) => g.add(B(0.02, 0.5, 0.02, 0x6a5238, x, top + 0.25, -0.28)));
      g.add(B(1.3, 0.4, 0.01, 0xefe9d8, 0, top + 0.26, -0.27));
      g.add(S(1.28, 0.38, signTex('bazaar', '즉매회　매주 토요일 오후', { fs: 40, w: 560, h: 150, bg: '#efe9d8', fg: '#1a1a1a' }), 0, top + 0.26, -0.264));
      return g;
    },
  });

  // 온실 판매장: 매주 토요일의 十方舎(게임 창작 — 원작 L 「毎シュウ草花を買いに行く」와 I 「土曜日の晩方」)
  R('sales-ledger', {
    name: '온실 화초 판매장', room: '9 農蚕学校 온실', kind: 'hand', size: [0.36, 0.02, 0.26],
    desc: '온실 당번 학생이 쓰는 판매장(게임 창작). 원작의 사실 — 十方舎 주인이 매주 B町로 꽃을 사러 오고(L 「毎シュウ草花を買いに行く度に」), 그 시각은 토요일 해 질 녘(I) — 을 장부 줄로 옮겼다: 1월부터 토요일마다 「十方舎」 줄, 시각은 「暮六時」 무렵. 3월 17일 줄만 「午後四時　草花ノミ」로 이르다(L: 「今夜は草花だけ買って早く帰って来ました」). 돼지를 훔치러 밤을 넘기지 않았다는 증거 — 3월 18일 새벽 잠복이 빈손이 될 것을 알리는 단서.',
    build: () => {
      const g = grp();
      const t = tex('gh-ledger', 520, 376, (x, w, h) => {
        paperBase(x, w, h, { bg: '#e9e1cc', n: 140, seed: 121 });
        x.strokeStyle = 'rgba(60,80,140,.35)'; x.lineWidth = 1; for (let i = 0; i <= 17; i++) { const cx = w - 10 - i * 30; x.beginPath(); x.moveTo(cx, 10); x.lineTo(cx, h - 10); x.stroke(); }
        x.fillStyle = 'rgba(60,40,20,.5)'; x.fillRect(w / 2 - 1, 0, 2, h);
        const rows = [['온실 화초 판매장', null], ['1월 20일　짓포샤　두 단', '저녁6시'], ['1월 27일　짓포샤　두 단', '저녁6시'], ['2월 3일　짓포샤　세 단', '저녁6시'], ['2월 10일　짓포샤　두 단', '6시 지나'], ['2월 17일　짓포샤　두 단', '저녁6시'], ['2월 24일　짓포샤　세 단', '저녁6시'], ['3월 3일　짓포샤　두 단', '6시 지나'], ['3월 10일　짓포샤　두 단', '저녁6시'], ['3월 17일　짓포샤　화초만', '오후4시']];
        const cols = []; rows.forEach(([a, b], i) => { if (i === 0) cols.push([[a, 20, '#2a2520', 19]]); else cols.push([[a, 20, '#2a2520', 15], [b, 290, i === rows.length - 1 ? '#a8302a' : '#2a3a5a', 15]]); });
        vpage(x, w, h, cols, { cw: 30, fs: 15, top: 20, right: 10 });
      });
      g.add(B(0.36, 0.01, 0.26, 0x4a5a6a, 0, 0.005, 0, { t: 0.002 }));
      g.add(B(0.35, 0.008, 0.25, 0xe9e1cc, 0, 0.014, 0, { ink: false }));
      g.add(S(0.35, 0.25, t, 0, 0.0182, 0, { rx: -PI / 2 }));
      return g;
    },
  });

  R('watering-can', {
    name: '온실 물뿌리개', room: '9 農蚕学校 온실', kind: 'hand', size: [0.56, 0.32, 0.18],
    desc: '온실 통로에 놓인 함석 물뿌리개(고증 추정: 몸통 지름 17cm, 긴 주둥이와 놋쇠 꼭지, 위 손잡이).',
    build: () => {
      const g = grp();
      g.add(C(0.085, 0.09, 0.22, K.tin, 0, 0.11, 0, { seg: 18 }));
      g.add(C(0.04, 0.05, 0.03, K.tin, -0.03, 0.235, 0, { seg: 12 }));
      g.add(tube([[0.07, 0.04, 0], [0.18, 0.12, 0], [0.32, 0.22, 0]], 0.012, K.tin));
      g.add(lathe([[0, 0], [0.012, 0], [0.035, 0.04], [0, 0.045]], K.brass, 0.34, 0.23, 0, { rz: -PI / 2 - 0.6, t: 0.002 }));
      g.add(tube([[-0.07, 0.2, 0], [-0.02, 0.3, 0], [0.06, 0.2, 0]], 0.01, K.tin));
      return centerXZ(seat0(g));
    },
  });

  R('flower-bundle', {
    name: '신문지에 싼 꽃다발', room: '9 農蚕学校 온실 / 8 十方舎 / 10 안방', kind: 'hand', size: [0.18, 0.17, 0.48],
    desc: '온실에서 산 꽃다발(고증 추정: 카네이션·스톡을 신문지 고깔에 싸고 짚 끈으로 묶음, 종이표 「農蚕學校」). 十方舎 주인은 매주 토요일 이것을 들고 돌아왔고, 3월 17일 밤엔 「草花だけ」 사서 일찍 돌아왔다(L). 그 꽃은 トヨ의 마지막 화환에 섞인다(wreath-small o.last).',
    build: () => {
      const g = grp();
      const np = tmat('newspaper', 256, 256, (x, w, h) => { x.fillStyle = '#ddd6c2'; x.fillRect(0, 0, w, h); for (let c = 0; c < 10; c++) for (let r = 0; r < 30; r++) { x.fillStyle = 'rgba(40,40,40,.35)'; x.fillRect(w - 20 - c * 24, 10 + r * 8, 14, 4); } x.fillStyle = 'rgba(30,30,30,.7)'; x.fillRect(20, 20, 60, 30); });
      g.add(M(new THREE.ConeGeometry(0.09, 0.36, 10, 1, true).rotateZ(PI / 2).rotateY(PI / 2), 0, 0, 0.09, 0.08, { mat: T.mat(0xffffff, { map: np.map, side: THREE.DoubleSide }), t: 0.003 }));
      g.add(torus(0.025, 0.004, K.strawD, 0, 0.09, 0.2, { t: 0.001 }));
      const st = [], pk = [], wt = [], r = rng(3);
      for (let i = 0; i < 9; i++) { const dx = (r() - 0.5) * 0.1, dy = (r() - 0.5) * 0.08; st.push(cg(0.003, 0.003, 0.4, dx * 0.3, 0.09 + dy * 0.3, 0.02, PI / 2, 0, 0, 4)); (i % 2 ? pk : wt).push(sg(0.025, dx, 0.09 + dy, -0.17 - r() * 0.04, 1, 1, 0.7, 7)); }
      g.add(MG(st, 0x4a6a3a, { edges: false })); g.add(MG(pk, 0xd98a96, { edges: false })); g.add(MG(wt, 0xeae4f0, { edges: false }));
      return centerXZ(seat0(g));
    },
  });

  // ======================================================================
  // 10 十方舎 안방과 작업장(3월 18일 아침 7시) — 비극의 확인
  // ======================================================================
  const tatamiMat = (old) => tmat(old ? 'tatami-old' : 'tatami', 128, 256, (x, w, h) => {
    x.fillStyle = old ? '#a8955e' : '#b5a46a'; x.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) { x.fillStyle = y % 6 ? 'rgba(90,75,40,.25)' : 'rgba(230,220,170,.15)'; x.fillRect(0, y, w, 1); }
    speck(x, w, h, 60, '#5a4a2a', 3, old ? 7 : 6, 0.05, 0.25);
  });
  R('tatami-room', {
    name: '다다미 여섯 장 바닥(높이 0.45m)', room: '10 十方舎 안방', kind: 'floor', size: [3.64, 0.45, 2.73],
    desc: '十方舎의 「奥座敷」(원작 I). 넓이는 원작에 없어 고증 추정: 6畳(3.64×2.73m), 다다미 여섯 장을 네 귀가 한데 모이지 않게 깐 배치, 검은 천 테두리(縁), 오래 볕을 못 봐 누렇게 바랜 돗자리, 마루 높이 0.45m(가게 板の間와 같다). 가게 쪽(+z) 끝이 장지 칸막이 자리.',
    build: () => {
      const g = grp(), hh = 0.45, mt = tatamiMat(true);
      g.add(B(3.64, hh - 0.055, 2.73, 0x3a2e22, 0, (hh - 0.055) / 2, 0, { ink: false }));
      const mats = [[-0.91, -0.91, 1.82, 0.91], [0.91, -0.91, 1.82, 0.91], [-1.365, 0.455, 0.91, 1.82], [0, 0, 1.82, 0.91], [0, 0.91, 1.82, 0.91], [1.365, 0.455, 0.91, 1.82]];
      const heri = [];
      mats.forEach(([x, z, w, d]) => {
        g.add(B(w - 0.004, 0.055, d - 0.004, 0xffffff, x, hh - 0.0275, z, { mat: mt, t: 0.002 }));
        if (w > d) { heri.push(bg(w, 0.056, 0.03, x, hh - 0.027, z - d / 2 + 0.015), bg(w, 0.056, 0.03, x, hh - 0.027, z + d / 2 - 0.015)); }
        else { heri.push(bg(0.03, 0.056, d, x - w / 2 + 0.015, hh - 0.027, z), bg(0.03, 0.056, d, x + w / 2 - 0.015, hh - 0.027, z)); }
      });
      g.add(MG(heri, 0x1d1d22, { edges: false }));
      return g;
    },
  });

  R('coffin-unfinished', {
    name: '만들다 만 관', room: '10 十方舎 작업장', kind: 'floor', size: [1.95, 0.52, 0.72],
    desc: '원작 L 맺음: 片山 일행이 十方舎에 갔을 때 아버지는 「造りかかりの棺桶」 속에 고꾸라져 식어 있었다. 시신은 만들지 않는다(수위) — 경관이 시신을 옮긴 뒤 흰 무명을 관 위에 평평하게 덮어 둔 모습으로만 보인다. 생김새는 고증 추정: 白木 삼나무 寝棺(바깥 1.85×0.5×0.45m, 널 두께 1.5cm), 한쪽 긴 옆널이 아직 붙지 않아 기대어 세워 두었고, 뚜껑 널 둘은 바닥에, 마구리에 ヨツメ・キリ로 낸 못 구멍 줄. 상태: o.cloth(기본 true) 흰 천을 덮음, o.cloth=false 이면 빈 관(바닥에 톱밥).',
    build: (o = {}) => {
      const g = grp(), L = 1.85, W = 0.5, H = 0.45, t = 0.015, wm = grainMat('sugi-board', '#d4bc94', { dirt: 10 });
      g.add(B(L, t, W, 0xffffff, 0, 0.06 + t / 2, 0, { mat: wm }));
      [-1, 1].forEach((s) => g.add(B(t, H, W, 0xffffff, s * (L / 2 - t / 2), 0.06 + H / 2, 0, { mat: wm })));
      g.add(B(L - 2 * t, H, t, 0xffffff, 0, 0.06 + H / 2, -W / 2 + t / 2, { mat: wm }));
      [-0.75, 0.75].forEach((x) => g.add(B(0.08, 0.06, W + 0.04, 0x8a7050, x, 0.03, 0)));
      g.add(B(L - 0.05, H - 0.02, t, 0xffffff, 0, 0.24, W / 2 + 0.06, { mat: wm, rx: -0.38 }));
      const holes = []; for (let i = 0; i < 6; i++) holes.push(cg(0.002, 0.002, 0.004, -L / 2 + 0.002, 0.12 + i * 0.065, -0.2 + (i % 2) * 0.4, 0, 0, PI / 2, 6));
      g.add(MG(holes, 0x2a2018, { edges: false }));
      if (o.cloth !== false) {
        const cl = new THREE.PlaneGeometry(L + 0.1, W + 0.12, 8, 4), p = cl.attributes.position;
        for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i); p.setZ(i, (Math.abs(v) > W / 2 ? -(Math.abs(v) - W / 2) * 0.9 : 0) - 0.004 * Math.sin(u * 7)); }
        cl.computeVertexNormals();
        g.add(M(cl.rotateX(-PI / 2), 0, 0, 0.06 + H + 0.003, -0.01, { mat: dmat(0xeeeae0), ink: false }));
      } else g.add(B(L - 0.1, 0.01, W - 0.1, 0xc9b38a, 0, 0.08, 0, { ink: false }));
      return centerXZ(seat0(g));
    },
  });

  R('low-desk', {
    name: '도요의 앉은뱅이책상과 편지지', room: '10 十方舎 안방', kind: 'floor', size: [0.75, 0.33, 0.4],
    desc: '안방 구석의 낮은 글상(文机, 고증 추정: 0.75×0.4m, 높이 0.3m, 오동나무). 3월 17일 밤 トヨ가 편지를 쓴 자리(원작 L: 「三月十七日夜」) — 붉은 괘선 便箋 묶음의 맨 윗장에 연필 자국이 눌려 남았고(앞 장을 뜯어 감), 몽당 연필, 구겨 버린 종이 셋, 남은 흰 종이 조화 몇 송이(그 밤 급히 만든 화환의 재료). 편지 자체는 トヨ의 품에서 나와 노인에게 간다(방 0).',
    build: () => {
      const g = grp(), top = 0.3, wm = grainMat('kiri', '#b89c78');
      g.add(B(0.75, 0.025, 0.4, 0xffffff, 0, top - 0.0125, 0, { mat: wm }));
      [-1, 1].forEach((s) => { g.add(B(0.025, top - 0.025, 0.36, 0xffffff, s * 0.34, (top - 0.025) / 2, 0, { mat: wm })); g.add(B(0.06, 0.02, 0.4, 0x8a6a48, s * 0.34, top + 0.01, 0)); });
      const pad = tex('pad-indent', 180, 250, (x, w, h) => { paperBase(x, w, h, { bg: '#e8e0ca', n: 40, seed: 131 }); x.strokeStyle = 'rgba(160,80,70,.35)'; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(w - 8 - i * 14, 8); x.lineTo(w - 8 - i * 14, h - 8); x.stroke(); } for (let i = 0; i < 9; i++) scribbleCol(x, w - 15 - i * 14, 14, h - 20, 11, 'rgba(120,110,95,.22)', 140 + i); });
      g.add(B(0.18, 0.012, 0.25, 0xe8e0ca, -0.12, top + 0.006, 0, { ink: false }));
      g.add(S(0.18, 0.25, pad, -0.12, top + 0.0125, 0, { rx: -PI / 2 }));
      g.add(C(0.004, 0.004, 0.06, 0x7a5a2a, 0.06, top + 0.004, 0.08, { rz: PI / 2, ry: 0.5, seg: 6, t: 0.001 }));
      [[0.2, -0.1], [0.27, 0.05], [0.16, 0.12]].forEach(([x, z], i) => g.add(lump(0.05, 0.035, 0.045, 0xe4dcc6, x, top + 0.017, z, 150 + i, { amp: 0.5 })));
      const fl = []; [[0.05, -0.12], [0.1, -0.08], [-0.28, 0.14]].forEach(([x, z], i) => flowerGeos(fl, x, top + 0.006, z, 0.02, 160 + i, false));
      g.add(MG(fl, K.flowerW, { edges: false }));
      return g;
    },
  });

  R('song-book', {
    name: '유행가 노래책', room: '10 十方舎 안방', kind: 'hand', size: [0.24, 0.008, 0.17],
    desc: '원작 J: 한 달쯤 전부터 トヨ가 아이처럼 들뜬 목소리로 부르던 「古臭い」 유행가 「カチューシャ」 「沈鐘」. 그 노래가 실린 싸구려 노래책(게임 창작: 12×17cm, 펼친 쪽의 차례에 곡 제목 「カチューシャの唄」 「沈鐘」만 보이고 가사는 흐린 줄로만 둔다 — 가사는 쓰지 않는다). 귀퉁이가 닳고 손때가 묻었다. 기분이 좋아진 시점(=돼지 사건 시작)의 단서.',
    build: () => {
      const g = grp();
      const t = tex('songbook', 360, 256, (x, w, h) => {
        paperBase(x, w, h, { bg: '#e6dcc2', n: 120, seed: 141, stains: [[0.9, 0.9, 0.12, 'rgba(90,70,40,.3)']] });
        x.fillStyle = 'rgba(60,40,20,.5)'; x.fillRect(w / 2 - 1, 0, 2, h);
        vpage(x, w, h, [[['유행가집　차례', 16, '#2a2520', 18]], null, [['카추샤의 노래', 20, '#2a2520', 16]], null, [['침종', 20, '#2a2520', 16]], null, null, null, null, null, null, null], { cw: 26, fs: 16, top: 20, right: 10, scrib: 'rgba(80,70,55,.35)', seed: 9 });
      });
      g.add(B(0.24, 0.005, 0.17, 0x8a3a3a, 0, 0.0025, 0, { t: 0.0015 }));
      g.add(S(0.235, 0.165, t, 0, 0.0058, 0, { rx: -PI / 2 }));
      return g;
    },
  });

  R('hibachi', {
    name: '화로와 무쇠 주전자', room: '10 十方舎 안방', kind: 'floor', size: [0.42, 0.5, 0.42],
    desc: '안방의 둥근 도기 화로(고증 추정: 갈색 유약 지름 0.4m·높이 0.3m, 재 위에 五徳와 무쇠 주전자, 쇠 부젓가락). 3월 18일 아침엔 불이 꺼져 재만 남았다(밤새 아무도 불을 보지 않았다). 상태: o.lit 이면 숯불이 붉다.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.16, 0], [0.2, 0.05], [0.21, 0.22], [0.19, 0.3], [0.16, 0.3], [0.17, 0.22], [0.15, 0.05], [0, 0.05]], 0x6a4a2a, 0, 0, 0, { seg: 22, t: 0.006 }));
      g.add(C(0.165, 0.165, 0.02, 0x9a958a, 0, 0.25, 0, { seg: 20, ink: false }));
      if (o.lit) g.add(MG([sg(0.03, 0.03, 0.27, 0.02), sg(0.025, -0.03, 0.27, -0.02)], 0, { mat: lmat(0xd04a20), edges: false }));
      const gt = []; for (let k = 0; k < 3; k++) { const a = k * 2.094; gt.push(rodG(Math.cos(a) * 0.1, 0.26, Math.cos(a) * 0.06, 0.34, Math.sin(a) * 0.1, 0.01, 0.01)); } gt.push(tg(0.08, 0.006, 0, 0.34, 0, PI / 2, 0, 0, PI * 2, 16));
      g.add(MG(gt, K.ironD, { edges: false }));
      g.add(lathe([[0, 0], [0.08, 0], [0.11, 0.04], [0.105, 0.08], [0.05, 0.11], [0, 0.11]], 0x2a2826, 0, 0.345, 0, { seg: 18, t: 0.004 }));
      g.add(tube([[0.08, 0.4, 0], [0.13, 0.45, 0], [0.15, 0.47, 0]], 0.012, 0x2a2826));
      g.add(torus(0.08, 0.005, 0x2a2826, 0, 0.47, 0, { arc: PI, rx: 0, t: 0.002 }));
      [-0.01, 0.01].forEach((z) => g.add(C(0.003, 0.004, 0.3, K.ironD, 0.12, 0.35, z + 0.1, { rz: 0.5, seg: 6, t: 0.001 })));
      return centerXZ(g);
    },
  });

  R('butsudan', {
    name: '작은 불단과 붓순나무 가지', room: '10 十方舎 안방', kind: 'floor', size: [0.69, 0.6, 0.47],
    desc: '안방 선반 위의 작은 불단(게임 창작 — 원작 L: 어머니는 3년 전 陸橋 밑에서 죽었고, トヨ는 「お母さんのいる処へ」 가겠다고 쓴다). 고증 추정: 검은 옻칠 상자(0.45×0.6×0.35m), 열린 두 짝 문, 금박 안쪽, 검은 位牌 하나(글자는 읽히지 않게 흐림), 향로와 꺼진 線香, 촛대 둘, 꽃병에 莽草(しきみ) 가지 — 장의사 집의 불단이라 樒가 늘 있다.',
    build: () => {
      const g = grp(), bk = 0x161210, gold = 0xb89a4a;
      g.add(B(0.45, 0.6, 0.35, bk, 0, 0.3, 0));
      g.add(B(0.4, 0.5, 0.01, gold, 0, 0.32, -0.16, { ink: false }));
      g.add(B(0.4, 0.01, 0.3, 0x3a2a1a, 0, 0.12, 0.0, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.2, 0.5, 0.015, bk, s * 0.3, 0.32, 0.2, { ry: s * 1.2 })));
      g.add(B(0.07, 0.2, 0.02, 0x0e0c0a, 0, 0.25, -0.1));
      g.add(B(0.07, 0.15, 0.001, 0x2a2010, 0, 0.27, -0.089, { ink: false }));
      g.add(B(0.1, 0.03, 0.05, 0x0e0c0a, 0, 0.135, -0.1));
      g.add(C(0.03, 0.025, 0.035, 0x8a7a5a, 0, 0.145, 0.06, { seg: 12 }));
      [-0.12, 0.12].forEach((x) => { g.add(C(0.008, 0.012, 0.08, gold, x, 0.165, 0.04, { seg: 8 })); g.add(C(0.004, 0.004, 0.03, 0xeeeae0, x, 0.22, 0.04, { seg: 6, ink: false })); });
      g.add(C(0.018, 0.022, 0.07, 0x5a6a5a, -0.12, 0.16, -0.06, { seg: 10 }));
      const lv = [], fr = [], st = []; shikimiGeos(lv, fr, st, 0, 0, 0, 0, 77, 0.6);
      const sp = new THREE.Group(); sp.position.set(-0.12, 0.2, -0.06); sp.rotation.z = PI / 2 - 0.2; g.add(sp);
      sp.add(MG(st, 0x5a4a32, { edges: false })); sp.add(MG(lv, 0x2e4a2a, { angle: 60 }));
      return centerXZ(g);
    },
  });

  R('toyo-seat', {
    name: '장지 곁 도요의 자리(방석·솜옷·손거울·빗)', room: '10 十方舎 안방', kind: 'floor', size: [0.72, 0.1, 0.6],
    desc: '원작 I·J: 2~3년째 집 밖에 나가지 않고 장지 틈으로 하루 종일 거리를 내다보던 자리. 「ヘンな高さ」에서 얼굴만 내밀던 것은 부은 다리 때문에 앉거나 엎드린 자세였다(K에서 밝혀짐 — 다리와 몸은 소품으로 만들지 않는다). 고증 추정: 장지 바로 안쪽의 바랜 銘仙 방석(0.55×0.6m), 개어 둔 솜 半纏, 옻칠 손거울과 束髪용 빗, 틈 쪽으로 기울어 닳은 다다미 자국. 사람이 떠난 빈자리로 보여 준다.',
    build: () => {
      const g = grp();
      const mm = tmat('meisen', 128, 128, (x, w, h) => { x.fillStyle = '#7a3a4a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? 'rgba(200,170,120,.35)' : 'rgba(40,20,40,.3)'; x.fillRect(0, i * 16, w, 8); } speck(x, w, h, 60, '#d8c8a0', 3, 3, 0.1, 0.3); });
      g.add(M(lumpGeo(0.55, 0.06, 0.6, 3, 1, 0.08), 0, -0.08, 0.03, 0, { mat: mm, t: 0.003 }));
      g.add(M(lumpGeo(0.3, 0.1, 0.24, 5, 1, 0.2), 0, 0.22, 0.05, -0.15, { mat: tmat('hanten', 64, 64, (x, w, h) => { x.fillStyle = '#3a4a5a'; x.fillRect(0, 0, w, h); speck(x, w, h, 60, '#8a9aaa', 3, 2, 0.1, 0.3); }), t: 0.003 }));
      g.add(C(0.05, 0.05, 0.01, 0x1a1414, 0.25, 0.005, 0.15, { seg: 16, t: 0.002 }));
      g.add(C(0.042, 0.042, 0.002, 0xc8d0d0, 0.25, 0.011, 0.15, { seg: 16, ink: false }));
      g.add(B(0.1, 0.012, 0.02, 0x1a1414, 0.25, 0.006, 0.23, { t: 0.001 }));
      g.add(B(0.08, 0.006, 0.035, 0x6a4a2a, 0.15, 0.003, 0.24, { t: 0.001, ry: 0.4 }));
      return centerXZ(g);
    },
  });

  R('hanging-bulb', {
    name: '천장에 매단 갓 없는 전구', room: '8 十方舎 / 10 안방 / 4 派出所', kind: 'floor', size: [0.12, 0.8, 0.12],
    desc: '쇼와 초기 서민 집의 전등(고증 추정: 천장 로제트에서 늘어뜨린 꼰 전선 0.6m, 놋쇠 소켓, 16촉광 맑은 유리 전구). 천장 높이에서 0.8m 내려 단다(y=0이 전구 밑). 상태: o.lit 이면 켜짐. o.shade 이면 흰 법랑 갓.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.025, 0.01], [0.032, 0.035], [0.02, 0.06], [0.012, 0.075], [0, 0.075]], o.lit ? 0xfff2cf : 0xe8e4d8, 0, 0, 0, { t: 0.002, mat: o.lit ? lmat(0xfff0c8) : gmat(0xe8eef0, 0.55) }));
      g.add(C(0.013, 0.013, 0.04, K.brassD, 0, 0.095, 0, { seg: 10 }));
      g.add(C(0.004, 0.004, 0.6, 0x2a2420, 0, 0.42, 0, { seg: 5, ink: false }));
      g.add(C(0.04, 0.04, 0.025, 0xe8e4d8, 0, 0.787, 0, { seg: 12 }));
      if (o.shade) g.add(lathe([[0.02, 0], [0.1, -0.05], [0.11, -0.06], [0, -0.01]], K.enamel, 0, 0.13, 0, { t: 0.003 }));
      return g;
    },
  });

  // ======================================================================
  // 11 H駅 待合室(3월 18일 아침 6시 20분)
  // ======================================================================
  R('ticket-window', {
    name: '매표 창구와 운임표', room: '11 H駅 待合室', kind: 'wall', size: [2.4, 2.6, 0.36],
    desc: '역 待合室 벽의 出札口(고증 추정: 니스 칠 판 칸막이 2.4m, 반원 창 둘(폭 0.36m, 높이 0.3m, 놋쇠 살), 표 내주는 대리석 받침 턱, 위에 가로 간판 「口札出」(오른쪽→왼쪽 出札口), 운임표 「運賃表」 — 행선 Ｙ·Ｂ·Ｎ 따위와 등급별 운임, 숫자는 게임 설정). 노인의 3등 硬券(방 0)도 이런 창구에서 판다. 벽 높이 0~2.6m.',
    build: () => {
      const g = grp(), vm = grainMat('tw', '#6a4529', { dirt: 20 });
      g.add(B(2.4, 1.0, 0.06, 0xffffff, 0, 0.5, 0.03, { mat: vm }));
      g.add(B(2.4, 0.08, 0.36, 0xd8d2c4, 0, 1.04, 0.18));
      g.add(B(2.4, 1.48, 0.06, 0xffffff, 0, 1.82, 0.03, { mat: vm }));
      [-0.55, 0.55].forEach((x) => {
        const arch = new THREE.Shape(); arch.moveTo(-0.18, 0); arch.lineTo(0.18, 0); arch.lineTo(0.18, 0.18); arch.absarc(0, 0.18, 0.18, 0, PI, false); arch.lineTo(-0.18, 0);
        g.add(M(new THREE.ShapeGeometry(arch), 0, x, 1.08, 0.065, { mat: lmat(0x2a2218), ink: false }));
        const bars = []; for (let i = 0; i < 7; i++) bars.push(bg(0.008, 0.3, 0.008, x - 0.15 + i * 0.05, 1.23, 0.07)); bars.push(tg(0.18, 0.008, x, 1.26, 0.07, 0, 0, 0, PI, 16));
        g.add(MG(bars, K.brass, { edges: false }));
        g.add(B(0.4, 0.05, 0.02, 0xc8a85a, x, 1.6, 0.07));
      });
      g.add(B(1.6, 0.3, 0.03, 0x2a2018, 0, 2.38, 0.075));
      g.add(S(1.56, 0.26, signTex('shussatsu', '매표구', { fs: 64, w: 400, h: 70, bg: '#2a2018', fg: '#e8dcc0', border: false }), 0, 2.38, 0.0915));
      const t = tex('fares', 300, 200, (x, w, h) => {
        x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1a1a'; x.font = `bold 22px ${FM}`; x.textAlign = 'center'; x.fillText('운임표', w / 2, 26);
        x.strokeStyle = 'rgba(0,0,0,.4)'; x.strokeRect(10, 36, w - 20, h - 46);
        x.font = `16px ${FM}`; [['B', '12전'], ['Y', '1원 80전'], ['N', '2원 40전'], ['도쿄', '3원 60전']].forEach(([a, b], i) => { x.textAlign = 'left'; x.fillText(a, 24, 64 + i * 34); x.textAlign = 'right'; x.fillText('3등 ' + b, w - 24, 64 + i * 34); });
      });
      g.add(S(0.5, 0.33, t, 0, 1.72, 0.061));
      return g;
    },
  });

  const ttTex = () => tex('timetable', 480, 380, (x, w, h) => {
    x.fillStyle = '#f0ead8'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#1a1a1a'; x.textAlign = 'center'; x.font = `bold 30px ${FM}`; x.fillText('발차 시각표', w / 2, 36);
    x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 2; x.strokeRect(12, 50, w - 24, h - 62); x.beginPath(); x.moveTo(w / 2, 50); x.lineTo(w / 2, h - 12); x.stroke();
    x.font = `bold 20px ${FM}`; x.fillText('상행　N 방면', w * 0.75, 76); x.fillText('하행　Y 방면', w * 0.25, 76);
    x.font = `19px ${FG}`;
    ['4.52　야간', '6.24', '8.40', '11.05', '13.30', '16.12', '18.45'].forEach((s, i) => x.fillText(s, w * 0.75, 110 + i * 36));
    ['5.48', '7.30', '9.55', '12.20', '15.02', '17.40', '21.15'].forEach((s, i) => x.fillText(s, w * 0.25, 110 + i * 36));
    speck(x, w, h, 60, '#8a7a5a', 2, 3, 0.05, 0.2);
  });
  R('station-timetable', {
    name: '발차 시각표', room: '11 H駅 待合室', kind: 'wall', size: [1.24, 1.0, 0.03],
    desc: '待合室 벽의 여객 발차 시각표(게임 창작 — 원작 시각에 맞춤): 가로 제목 「表刻時車發」(오른쪽→왼쪽), 上り(N 방면)와 下り(Y 방면) 두 칸. 上り 첫 줄 「4.52 夜行」은 커브를 4:42에 지난 夜行 旅客列車(원작 G)의 H 도착, 「6.24」는 3월 18일 아침 片山 일행이 B駅에서 탄 「次の旅客列車」(원작 K)의 H 도착. 화물(444호)은 여객 시각표에 없다. 벽 높이 1.7m(중심).',
    build: () => {
      const g = grp();
      g.add(B(1.24, 1.0, 0.02, K.varnishD, 0, 1.7, 0.01));
      g.add(S(1.18, 0.94, ttTex(), 0, 1.7, 0.0215));
      return g;
    },
  });

  R('waiting-bench', {
    name: '대합실 긴 의자', room: '11 H駅 待合室', kind: 'floor', size: [2.4, 0.86, 0.52],
    desc: '역 待合室의 등받이 있는 긴 나무 의자(고증 추정: 길이 2.4m, 앉는 높이 0.42m, 니스 칠 널 다섯과 등널 셋, 무쇠 다리 셋, 닳아 밝아진 앉는 자리). 앞(+z)이 앉는 사람이 보는 쪽.',
    build: () => {
      const g = grp(), wood = [], iron = [];
      for (let i = 0; i < 5; i++) wood.push(bg(2.4, 0.025, 0.075, 0, 0.42, -0.15 + i * 0.08));
      for (let i = 0; i < 3; i++) wood.push(bg(2.4, 0.09, 0.022, 0, 0.55 + i * 0.12, -0.24 - i * 0.012, -0.1, 0, 0));
      [-1.05, 0, 1.05].forEach((x) => { iron.push(bg(0.04, 0.42, 0.04, x, 0.21, 0.15), bg(0.04, 0.86, 0.04, x, 0.43, -0.25, -0.1, 0, 0), bg(0.04, 0.04, 0.42, x, 0.39, -0.04), bg(0.04, 0.04, 0.42, x, 0.08, -0.04)); });
      g.add(MG(wood, 0, { mat: grainMat('bench-st', '#7a5a3a', { dirt: 40 }) })); g.add(MG(iron, K.ironD));
      return centerXZ(g);
    },
  });

  R('station-clock', {
    name: '역 둥근 벽시계', room: '11 H駅 待合室', kind: 'wall', size: [0.52, 0.61, 0.12],
    desc: '待合室 벽 높이 2.6m의 둥근 역 시계(고증 추정: 지름 0.5m, 검은 테, 흰 문자판, 굵은 아라비아 숫자). 상태: o.time = 바늘(기본 \'06:24\' — 片山 일행이 B駅에서 타고 온 旅客列車의 도착 시각).',
    build: (o = {}) => {
      const g = grp(), y = 2.6;
      g.add(C(0.26, 0.26, 0.1, 0x1a1a1a, 0, y, 0.05, { rx: PI / 2, seg: 32 }));
      g.add(M(new THREE.CircleGeometry(0.23, 32), 0, 0, y, 0.102, { mat: T.mat(0xffffff, { map: watchDial(o.time || '06:24') }), ink: false }));
      g.add(C(0.235, 0.235, 0.01, 0, 0, y, 0.11, { rx: PI / 2, mat: gmat(0xe8f0f0, 0.15), ink: false, seg: 32 }));
      g.add(B(0.06, 0.1, 0.06, K.ironD, 0, y + 0.3, 0.03));
      return g;
    },
  });

  R('ticket-gate', {
    name: '개찰구(나무 개찰 칸)', room: '11 H駅 待合室 → 홈', kind: 'floor', size: [2.4, 1.0, 0.5],
    desc: '待合室에서 홈으로 나가는 改札口(고증 추정: 나무 개찰 칸 둘과 그 사이 통로 0.6m, 칸 위 판에 역무원의 개찰 가위, 양옆 낮은 난간). 3월 18일 아침, 片山 일행은 이곳을 지나 날 밝은 구내를 가로지른다(원작 K).',
    build: () => {
      const g = grp(), vm = grainMat('gate', '#6a4a2c', { dirt: 40 }), fr = [];
      [-0.5, 0.5].forEach((x) => {
        g.add(B(0.4, 0.95, 0.45, 0xffffff, x, 0.475, 0, { mat: vm }));
        g.add(B(0.46, 0.04, 0.5, K.varnishD, x, 0.97, 0));
      });
      g.add(B(0.12, 0.012, 0.04, K.steelD, 0.45, 1.0, 0.1, { t: 0.002 }));
      [-1, 1].forEach((s) => { fr.push(bg(0.04, 0.9, 0.04, s * 1.15, 0.45, 0), bg(0.45, 0.04, 0.04, s * 0.925, 0.85, 0), bg(0.45, 0.04, 0.04, s * 0.925, 0.4, 0)); });
      g.add(MG(fr, 0x5a3e26));
      return g;
    },
  });

  R('station-nameboard', {
    name: '역 이름판', room: '11 H駅 홈 / 12 構内', kind: 'floor', size: [1.6, 2.1, 0.12],
    desc: '홈의 역 이름판(고증 추정: 기둥 둘에 1.5×0.55m 흰 판, 가운데 큰 「Ｈ」, 아래 좌우에 옆 역 「Ｂ」(서, 下り 쪽)와 「Ｎ方面」(동, 上り 쪽)). 원작의 지명은 모두 이니셜이므로 이니셜만 쓴다.',
    build: () => {
      const g = grp();
      [-0.68, 0.68].forEach((x) => g.add(B(0.08, 2.1, 0.08, 0x2a2a2a, x, 1.05, 0)));
      const t = tex('nameboard', 480, 176, (x, w, h) => { x.fillStyle = '#eeeae0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1a1a1a'; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = '#1a1a1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 100px ${FG}`; x.fillText('H', w / 2, 72); x.fillRect(20, 128, w - 40, 3); x.font = `bold 26px ${FM}`; x.textAlign = 'left'; x.fillText('B', 30, 152); x.textAlign = 'right'; x.fillText('N 방면', w - 30, 152); });
      // Exposed rear boards on the yard side. The original enamelled
      // lettering remains on the front plane at z = .061.
      const rear=MC.stationRear||(MC.stationRear=T.mat(0xffffff,{map:tex('board-back',384,144,(x,w,h)=>{
        x.fillStyle='#70624b';x.fillRect(0,0,w,h);
        const r=rng(955);
        for(let i=0;i<1550;i++){
          x.fillStyle=i%3?'#2921173c':'#fed58f34';x.fillRect(w*r(),h*r(),2+70*r(),.7);
        }
        for(const v of [0,45,92,138]){
          x.fillStyle='#1b1d1e';x.fillRect(0,v,w,4);x.fillStyle='#ba9b74';x.fillRect(0,v+4,w,1);
        }
        for(const u of [14,348]){
          x.fillStyle='#372d22';x.fillRect(u,0,22,h);x.fillStyle='#806f56';x.fillRect(u+2,0,17,h);
          for(const v of [16,70,129]){x.fillStyle='#282321';x.fillRect(u+8,v,5,6)}
        }
      })}));
      g.add(B(1.56,0.58,0.04,0xffffff,0,1.75,0.04,{mat:rear}));
      g.add(S(1.5, 0.55, t, 0, 1.75, 0.061));
      return centerXZ(g);
    },
  });

  // ======================================================================
  // 12 H駅 構内와 西方 陸橋 밑(3월 18일 아침 6시 40분)
  // ======================================================================
  R('rikkyo', {
    name: 'H역 서쪽 육교(선로 위 도로교)', room: '12 構内·陸橋', kind: 'floor', size: [7.0, 8.52, 18.1],
    desc: '원작 B·K·L: H駅에서 서쪽으로 「ホンの一丁程向う」의 陸橋(ブリッジ). 上り 열차는 이 다리 밑을 지나 H駅에 들어간다. 3년 전 가을비 밤의 어머니, 3월 18일 새벽의 トヨ가 모두 여기서 치였다. 3월 18일 아침 「冷え冷えとした陸橋」 밑에 구경꾼이 모인다. 생김새는 고증 추정: 복선을 건너는 도로 跨線橋 — 양쪽 붉은 벽돌 橋台(높이 7.1m, 두께 2.5m, 그을음과 물 얼룩), 경간 13m의 검은 판형 거더 둘(높이 1.1m)과 리벳, 폭 6m 도로 바닥, 쇠 난간과 기둥, 다리 위 전등 하나. 레일 윗면에서 거더 밑까지 5.0m. 다리 길이 방향이 z(선로를 가로지름), 선로는 x 방향으로 다리 밑을 지난다. y=0은 선로 바닥면.',
    build: () => {
      const g = grp(), span = 13, W = 6.0, ab = 2.5, Hc = 5.42, gd = 1.1, deckY = Hc + gd;
      const bm = MC.rkbrick || (MC.rkbrick = T.mat(0xffffff, { map: rep(tex('rk-brick', 256, 256, (x, w, h) => {
        x.fillStyle = '#7a6a5a'; x.fillRect(0, 0, w, h); const r = rng(51);
        for (let i = 0; i < 16; i++) for (let j = -1; j < 5; j++) { const v = r(); x.fillStyle = v < 0.3 ? '#5f3324' : v < 0.7 ? '#6e3a2a' : '#7a442e'; x.fillRect(j * 64 + (i % 2) * 32 + 2, i * 16 + 2, 60, 12); }
        const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(15,12,10,.5)'); gr.addColorStop(1, 'rgba(15,12,10,.15)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(40,40,40,.35)'; x.lineWidth = 6; for (let i = 0; i < 5; i++) { const xx = 30 + i * 50; x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx + 4, h); x.stroke(); }
      }), 2, 2) }));
      [-1, 1].forEach((s) => {
        const m = new THREE.Mesh(xf(new THREE.BoxGeometry(W + 0.9, deckY + 0.6, ab), 0, (deckY + 0.6) / 2, s * (span / 2 + ab / 2)), bm); m.castShadow = true; m.receiveShadow = true;
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), inkLine); e.userData.ink = true; m.add(e); g.add(m);
        g.add(B(W + 1.0, 0.25, ab + 0.1, K.stone, 0, Hc - 0.12, s * (span / 2 + ab / 2)));
      });
      const gir = [], riv = [];
      [-1, 1].forEach((s) => {
        const x = s * (W / 2 + 0.05);
        gir.push(bg(0.03, gd, span + 1.0, x, Hc + gd / 2, 0), bg(0.35, 0.04, span + 1.0, x, Hc + gd - 0.02, 0), bg(0.35, 0.04, span + 1.0, x, Hc + 0.02, 0));
        for (let z = -span / 2; z <= span / 2 + 0.01; z += 1.3) { gir.push(bg(0.12, gd - 0.1, 0.02, x + s * 0.03, Hc + gd / 2, z)); for (let k = 0; k < 5; k++) riv.push(sg(0.012, x + s * 0.025, Hc + 0.15 + k * 0.2, z + 0.05, 1, 1, 1, 5)); }
      });
      for (let z = -span / 2 + 0.5; z < span / 2; z += 1.0) gir.push(bg(W, 0.3, 0.2, 0, Hc + 0.15, z));
      g.add(MG(gir, 0x1e1e20)); g.add(MG(riv, 0x2a2a2c, { edges: false }));
      g.add(B(W, 0.25, span + 1.0, 0x5a5650, 0, deckY - 0.125, 0));
      const rl = [];
      [-1, 1].forEach((s) => { const x = s * (W / 2 + 0.05); for (let z = -span / 2 - 2.0; z <= span / 2 + 2.01; z += 1.5) rl.push(bg(0.05, 1.0, 0.05, x, deckY + 0.5, z)); rl.push(bg(0.06, 0.06, span + 4.5, x, deckY + 1.0, 0), bg(0.03, 0.03, span + 4.5, x, deckY + 0.5, 0)); });
      g.add(MG(rl, 0x2a2a2a));
      g.add(B(0.1, 2.0, 0.1, 0x2a2a2a, W / 2 + 0.05, deckY + 1.0, -span / 2 - 0.5));
      g.add(B(0.05, 0.05, 0.5, 0x2a2a2a, W / 2 + 0.05, deckY + 1.95, -span / 2 - 0.3));
      g.add(lathe([[0.03, 0], [0.16, -0.08], [0.18, -0.095], [0, -0.02]], K.enamelG, W / 2 + 0.05, deckY + 1.92, -span / 2 - 0.08, { t: 0.004 }));
      return centerXZ(g);
    },
  });

  R('police-rope', {
    name: '경찰 줄 경계', room: '12 陸橋 밑', kind: 'floor', size: [3.1, 0.95, 2.1],
    desc: '3월 18일 아침 陸橋 밑 현장을 둘러친 경관의 줄(고증 추정: 말뚝 넷(높이 0.9m)에 삼베 밧줄, 종이표 「立入ヲ禁ズ　Ｈ警察署」). 원작 K의 「黒い人垣」 구경꾼은 NPC 실루엣으로, 현장 안쪽은 이 줄과 젖은 자갈만 보인다 — 시신은 만들지 않는다(수위 처리).',
    build: () => {
      const g = grp(), st = [], pts = [[-1.5, -1.0], [1.5, -1.0], [1.5, 1.0], [-1.5, 1.0]];
      pts.forEach(([x, z]) => st.push(bg(0.06, 0.9, 0.06, x, 0.45, z)));
      g.add(MG(st, 0x8a7050));
      for (let i = 0; i < 4; i++) { const [x1, z1] = pts[i], [x2, z2] = pts[(i + 1) % 4]; g.add(tube([[x1, 0.82, z1], [(x1 + x2) / 2, 0.72, (z1 + z2) / 2], [x2, 0.82, z2]], 0.008, 0xb8a888, { ts: 16 })); }
      g.add(B(0.18, 0.26, 0.004, 0xeee8d8, 0, 0.62, 1.005, { t: 0.001 }));
      g.add(S(0.17, 0.25, signTex('keep-out', '출입을금함', { vert: true, fs: 26, bg: '#eee8d8', fg: '#1a1a1a', border: false }), 0, 0.62, 1.008));
      return g;
    },
  });

  R('semaphore-signal', {
    name: '완목식 장내 신호기', room: '12 構内·陸橋', kind: 'floor', size: [1.62, 7.47, 0.6],
    desc: 'H駅 서쪽에서 上り 열차를 받아들이는 腕木式 場内信号機(고증 추정: 쇼와 초기 국철의 표준 — 높이 7m 강철 격자 기둥, 붉은 칠에 흰 띠 腕木(길이 1.2m), 붉은·초록 색유리 안경판, 石油 신호등, 사다리와 작업대, 밑동의 무게추 레버와 철선). 444호는 3월 18일 새벽 이 신호를 받고 陸橋 밑을 지났다. 상태: o.clear 이면 腕木이 45° 내려가 진행(초록), 기본은 수평 정지(빨강). o.lit 이면 신호등이 켜진다.',
    build: (o = {}) => {
      const g = grp(), H = 6.8, lat = [];
      g.add(B(0.6, 0.3, 0.6, K.conc, 0, 0.15, 0));
      [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].forEach(([x, z]) => lat.push(bg(0.03, H, 0.03, x * (1 - 0.0), 0.3 + H / 2, z)));
      for (let y = 0.6; y < H; y += 0.5) { lat.push(rodG(-0.1, y, 0.1, y + 0.45, 0.1, 0.012, 0.012), rodG(-0.1, y, 0.1, y + 0.45, -0.1, 0.012, 0.012)); }
      g.add(MG(lat, 0x2a2a2a));
      g.add(C(0.06, 0.06, 0.25, 0x2a2a2a, 0, H + 0.42, 0, { seg: 10 }));
      g.add(lathe([[0.08, 0], [0.01, 0.12], [0, 0.12]], 0x2a2a2a, 0, H + 0.55, 0, { t: 0.003 }));
      const arm = new THREE.Group(); arm.position.set(0.12, H - 0.3, 0.14); arm.rotation.z = o.clear ? -0.78 : 0; g.add(arm);
      arm.add(B(1.2, 0.2, 0.03, 0xa83a30, 0.6, 0, 0));
      arm.add(B(0.12, 0.2, 0.032, 0xeeeae0, 0.95, 0, 0, { ink: false }));
      arm.add(B(0.32, 0.4, 0.02, 0x2a2a2a, -0.1, -0.12, 0.0));
      arm.add(C(0.07, 0.07, 0.01, 0, -0.1, 0.0, 0.015, { rx: PI / 2, mat: gmat(0xc83a30, 0.75), ink: false }));
      arm.add(C(0.07, 0.07, 0.01, 0, -0.1, -0.24, 0.015, { rx: PI / 2, mat: gmat(0x3aa060, 0.75), ink: false }));
      g.add(B(0.2, 0.26, 0.2, 0x2a2a2a, 0.02, H - 0.36, 0.0));
      if (o.lit) g.add(glowBall(0.05, o.clear ? 0x60e090 : 0xff5040, 0.02, H - 0.36, 0.11));
      g.add(B(0.6, 0.04, 0.4, 0x2a2a2a, 0, H - 0.7, 0));
      const lad = [bg(0.025, H - 1.0, 0.025, -0.16, 0.3 + (H - 1.0) / 2, 0.22), bg(0.025, H - 1.0, 0.025, 0.16, 0.3 + (H - 1.0) / 2, 0.22)];
      for (let y = 0.6; y < H - 0.8; y += 0.3) lad.push(bg(0.32, 0.02, 0.02, 0, y, 0.22));
      g.add(MG(lad, 0x3a3a3a));
      g.add(B(0.5, 0.06, 0.06, K.ironD, 0.25, 0.9, -0.12, { rz: o.clear ? -0.3 : 0.3 }));
      g.add(T.ball(0.06, 0xeeeae0, 0.48, o.clear ? 0.82 : 0.98, -0.12, { t: 0.004 }));
      return centerXZ(g);
    },
  });

})();
