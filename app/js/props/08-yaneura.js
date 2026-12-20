// 〈천장 위의 산책자〉 소품 — 원작: 屋根裏の散歩者 (江戸川乱歩, 1925). 근거: research/originals/08-yaneura.md, design/themes/08-yaneura.md
// 무대: 다이쇼 14년(1925) 봄, 도쿄의 신축 하숙 東栄館 2층(중정을 둘러싼 ㅁ자 목조 2층, 가공).
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·가로세로 중심 원점·앞면 +z, 벽 소품은 등이 z=0·y=0은 방바닥(다다미 윗면).
// 천장 소품(천장판, 천장 위 구간, 전등)은 밑면 y=0으로 만들고 설계서에 적은 높이(방 천장 2.42m, 押入 천장 1.92m)에 올린다.
// 다다미(tatami-6)는 두께 5.5cm라 y=-0.055에 깔아 윗면을 방바닥에 맞춘다.
// 글자는 青空文庫 원문 표기 그대로 쓴다. 원작에 없는 글자(상표·책 제목·쪽지)는 설계서에 "고증 추정/게임 창작"으로 적었다.
(() => {
  const T = G.Toon;
  const ID = '08-yaneura';
  G.PropLib.theme(ID, { title: '천장 위의 산책자', desc: '다이쇼 14년 봄, 갓 지은 하숙 東栄館. 押入れ 천장판 한 장을 밀어 올리면 ㅁ자로 끝없이 이어진 천장 위가 열리고, 정원 건너편 구석 방 천장에는 술잔 모양의 옹이구멍이 있다.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, HP = PI / 2;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const K = {
    tatami: 0xb3ad76, tatamiOld: 0xc2ae72, heri: 0x2b2a24,
    sugi: 0xc59a68, sugiD: 0xa37a4f, sugiL: 0xd6b386, hinoki: 0xd8bb8a, kiri: 0xd9c4a0,
    suna: 0xcbb48a, kiiro: 0xd4b257, shiro: 0xefebe1, fusuma: 0xe4d9bd, fuchi: 0x2a2420,
    matsu: 0xa98457, matsuD: 0x8a6a43, matsuB: 0x6e5536, noji: 0xb08d60, nojiD: 0x8f6f48,
    urushi: 0x1c1714, shu: 0x8e3a2a, gold: 0xc4a24c, brass: 0xb08d4a, brassD: 0x86693a,
    nickel: 0xb9b8b0, iron: 0x34312d, copper: 0x9a5f3c, porcelain: 0xf1eee6, milk: 0xefeee6,
    paper: 0xece4cf, paperY: 0xe2d6b8, kraft: 0xb08a5a, sumi: 0x1d1a17,
    wool: 0x4a3122, woolD: 0x3a2619, kon: 0x2c3140, nacre: 0xe9e3d6, glassB: 0x6b3a1a,
    stone: 0x7c7a72, cloth: 0x5a5038, futonKon: 0x2d3a55, futonCha: 0x7a3a2c, white: 0xf1eee6,
    tin: 0x8e908c, tinD: 0x5e605c, terrazzo: 0x9c9a92, conc: 0x8a8780,
  };

  // ---------- 도우미 ----------
  const tk = (...d) => Math.max(0.0012, Math.min(0.012, Math.min(...d) * 0.2));   // 크기에 맞춘 외곽선 두께
  const B = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => T.box(w, h, d, c, x, y, z, Object.assign({ t: tk(w, h, d) }, o));
  const C = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: tk(2 * Math.max(rt, rb), h), seg: 16 }, o));
  const add = (g, ...ps) => { ps.forEach((p) => p && g.add(p)); return g; };
  const grp = (...ps) => add(new THREE.Group(), ...ps);
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  // 임의 지오메트리: 회전은 지오메트리에 적용하고 경계 상자 중심으로 옮긴다(외곽선이 실제 모양에 맞게)
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    if (o.rz) geo.rotateZ(o.rz); if (o.ry) geo.rotateY(o.ry); if (o.rx) geo.rotateX(o.rx);
    if (o.s) geo.scale(o.s[0], o.s[1], o.s[2]);
    geo.computeBoundingBox();
    const c0 = new THREE.Vector3(), s = new THREE.Vector3();
    geo.boundingBox.getCenter(c0); geo.boundingBox.getSize(s);
    geo.translate(-c0.x, -c0.y, -c0.z);
    const m = new THREE.Mesh(geo, (c && c.isMaterial) ? c : (o.mat || T.mat(c)));
    m.position.set(x + c0.x, y + c0.y, z + c0.z);
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t != null ? o.t : tk(s.x || 1, s.y || 1, s.z || 1), o.edges === true);
    return m;
  }
  const lathe = (pts, c, x, y, z, o = {}) => M(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(Math.max(0, r), h)), o.seg || 24), c, x, y, z, o);
  const torus = (R0, r, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(R0, r, o.rs || 8, o.ts || 24, o.arc || PI * 2), c, x, y, z, Object.assign({ t: Math.min(0.004, r * 0.5) }, o));
  function tube(pts, r, c, o = {}) {
    const v = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = v.length === 2 ? new THREE.LineCurve3(v[0], v[1]) : new THREE.CatmullRomCurve3(v);
    return M(new THREE.TubeGeometry(curve, o.ts || Math.max(2, (pts.length - 1) * 8), r, o.rs || 8, false), c, 0, 0, 0, Object.assign({ t: Math.min(0.006, r * 0.4) }, o));
  }
  const ext = (shape, depth, c, x, y, z, o = {}) => M(new THREE.ExtrudeGeometry(shape, Object.assign({ depth, bevelEnabled: false, curveSegments: o.cs || 10 }, o.bevel || {})), c, x, y, z, Object.assign({ edges: true }, o));
  // a→b 를 잇는 원기둥(막대·끈·다리)
  function rod(a, b, r, c, o = {}) {
    const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b);
    const d = Bv.clone().sub(A), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 != null ? o.r2 : r, r, len, o.seg || 10), (c && c.isMaterial) ? c : T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t != null ? o.t : Math.min(0.004, r * 0.5), false);
    return m;
  }
  // a→b 방향으로 길게 놓인 각재(서까래·널). w=가로, h=세로(위쪽 방향)
  function plank(a, b, w, h, c, o = {}) {
    const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, A.distanceTo(Bv)), (c && c.isMaterial) ? c : (o.mat || T.mat(c)));
    m.position.copy(A).add(Bv).multiplyScalar(0.5); m.lookAt(Bv);
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t != null ? o.t : tk(w, h), o.edges !== false);
    return m;
  }
  const MC = {};
  const gmat = (c, op) => MC['g' + c + '-' + op] || (MC['g' + c + '-' + op] = T.mat(c, { transparent: true, opacity: op, depthWrite: false }));
  const lmat = (c) => MC['l' + c] || (MC['l' + c] = new THREE.MeshBasicMaterial({ color: c }));
  const lmatT = (c, op) => MC['lt' + c + '-' + op] || (MC['lt' + c + '-' + op] = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide }));
  const dmat = (c) => MC['d' + c] || (MC['d' + c] = T.mat(c, { side: THREE.DoubleSide }));
  const GLASS = T.mat(0xcfdcdc, { transparent: true, opacity: 0.22, depthWrite: false });
  const DARK = lmat(0x0b0a09);
  const glowM = (c) => lmat(c);
  const S = (w, h, t, x, y, z, o = {}) => T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));       // 세운 면(+z를 봄)
  const flat = (w, d, t, x, y, z, o = {}) => T.sheet(w, d, t, x, y, z, Object.assign({ ink: false, rx: -HP }, o)); // 눕힌 면(+y를 봄), 텍스처 윗변이 -z
  function bsheet(w, h, mat, x, y, z, o = {}) {      // 빛을 받지 않는 면(창밖 풍경, 어둠)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  const glowBox = (c, w, h, d, x, y, z) => T.glow(c, w, h, d, x, y, z);
  function bbOf(g) {
    g.updateWorldMatrix(true, true);
    const bb = new THREE.Box3();
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
    return bb;
  }
  // 그룹의 경계 상자를 가로·깊이 중심, 밑면 y=0 에 맞춘다
  function settle(g, keepY) {
    const bb = bbOf(g), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, dy = keepY ? 0 : bb.min.y;
    g.children.forEach((c) => { c.position.x -= cx; c.position.z -= cz; c.position.y -= dy; });
    if (g.userData.itemAt) { g.userData.itemAt.x -= cx; g.userData.itemAt.z -= cz; g.userData.itemAt.y -= dy; }
    return g;
  }
  // 둥근 돌·덩어리: 구를 위치 기반 잡음으로 일그러뜨려(이음매 없이) 크기를 정확히 맞춘다
  function pebbleGeo(sx, sy, sz, seed, amp = 0.16) {
    const g = new THREE.SphereGeometry(1, 18, 12), p = g.attributes.position, r = rng(seed);
    const k = [0, 1, 2, 3, 4, 5].map(() => [r() * 6 - 3, r() * 6 - 3, r() * 6 - 3, r() * 6]);
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
      let n = 0; k.forEach(([a, b, c, ph]) => { n += Math.sin(a * vx + b * vy + c * vz + ph); });
      const f = 1 + amp * n / 6;
      p.setXYZ(i, vx * f, vy * f * (vy < 0 ? 0.8 : 1), vz * f);
    }
    g.computeBoundingBox();
    const s = new THREE.Vector3(), c0 = new THREE.Vector3(); g.boundingBox.getSize(s); g.boundingBox.getCenter(c0);
    g.translate(-c0.x, -c0.y, -c0.z); g.scale(sx / s.x, sy / s.y, sz / s.z);
    g.computeVertexNormals();
    return g;
  }
  // 구름 모양 윤곽(옹이·옹이구멍): 반지름 R, 시드별 굴곡
  function cloudPts(Rr, seed, n = 28) {
    const r = rng(seed), a1 = r() * 6, a2 = r() * 6, a3 = r() * 6, out = [];
    for (let i = 0; i < n; i++) {
      const t = (i / n) * PI * 2;
      const f = 1 + 0.13 * Math.sin(3 * t + a1) + 0.07 * Math.sin(5 * t + a2) + 0.04 * Math.sin(7 * t + a3);
      out.push([Math.cos(t) * Rr * f * 1.12, Math.sin(t) * Rr * f * 0.88]);
    }
    return out;
  }
  const shapeOf = (pts) => { const s = new THREE.Shape(); pts.forEach(([u, v], i) => (i ? s.lineTo(u, v) : s.moveTo(u, v))); s.closePath(); return s; };
  const pathOf = (pts) => { const s = new THREE.Path(); pts.forEach(([u, v], i) => (i ? s.lineTo(u, v) : s.moveTo(u, v))); s.closePath(); return s; };

  // ---------- 글자·텍스처 ----------
  const FM = '"Gowun Batang","AppleMyungjo","Batang",serif';   // 글자를 한국어로 옮겨 한글 글꼴로(12-03)
  const FG = '"Gowun Dodum","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  const FE = 'Georgia,"Times New Roman",serif';
  const tex = (key, w, h, draw) => T.canvasTex(ID + '-' + key, w, h, draw);
  const tmat = (key, w, h, draw, extra) => MC['t' + key] || (MC['t' + key] = T.mat(0xffffff, Object.assign({ map: tex(key, w, h, draw) }, extra || {})));
  function speck(x, w, h, n, col, rmax, seed, a0 = 0.15, a1 = 0.45) {
    const r = rng(seed); x.fillStyle = col;
    for (let i = 0; i < n; i++) { x.globalAlpha = a0 + r() * (a1 - a0); x.beginPath(); x.arc(r() * w, r() * h, 0.4 + r() * rmax, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  }
  // 세로쓰기 한 줄(가운데 cx, 위 y0)
  function vt(x, s, cx, y0, size, gap = 1.1) {
    Array.from(s).forEach((ch, i) => {
      const y = y0 + i * size * gap;
      if ('\u30fc\u2015\u2026\u300c\u300d\uff08\uff09\u301c'.includes(ch)) { x.save(); x.translate(cx, y); x.rotate(HP); x.fillText(ch, 0, 0); x.restore(); }
      else if ('\u3001\u3002'.includes(ch)) x.fillText(ch, cx + size * 0.32, y - size * 0.3);
      else x.fillText(ch, cx, y);
    });
  }
  // 나뭇결 판
  function grainDraw(x, w, h, base, line, seed, o = {}) {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(seed); x.strokeStyle = line; x.lineWidth = o.lw || 1;
    for (let i = 0; i < (o.n || 30); i++) {
      const p0 = r() * (o.vert ? w : h); x.globalAlpha = 0.18 + r() * 0.35; x.beginPath();
      if (o.vert) { x.moveTo(p0, 0); for (let q = 0; q <= h; q += 24) x.lineTo(p0 + Math.sin(q / 50 + i) * (o.wave || 2), q); }
      else { x.moveTo(0, p0); for (let q = 0; q <= w; q += 24) x.lineTo(q, p0 + Math.sin(q / 50 + i) * (o.wave || 2)); }
      x.stroke();
    }
    x.globalAlpha = 1;
  }
  const grainMat = (key, base, line, o = {}) => tmat('grain-' + key, o.w || 256, o.h || 256, (x, w, h) => {
    grainDraw(x, w, h, base, line, o.seed || key.length * 7, o);
    if(key==='rough'){
      const s=rng(178);
      for(let j=0;j<165;j++){
        const u=s()*w,v=s()*h;
        x.fillStyle=j%3?'#22150a32':'#f1c98839';x.fillRect(u,v,5+s()*72,.54+s()*.8);
      }
      for(let u=-42;u<w;u+=6+s()*4){
        x.strokeStyle='#39291925';x.lineWidth=.82;x.beginPath();x.moveTo(u,0);x.lineTo(u+39,h);x.stroke();
      }
      for(const v of [0,h-4]){
        x.fillStyle='#321b1048';x.fillRect(0,v,w,4);
      }
    }
    if (o.knots) { const r = rng(o.seed || 3); for (let i = 0; i < o.knots; i++) { const kx = r() * w, ky = r() * h; x.fillStyle = 'rgba(90,55,25,.55)'; x.beginPath(); x.ellipse(kx, ky, 5 + r() * 6, 3 + r() * 4, r() * 3, 0, 7); x.fill(); x.strokeStyle = 'rgba(90,55,25,.35)'; x.beginPath(); x.ellipse(kx, ky, 11, 7, 0, 0, 7); x.stroke(); } }
    if (o.dust) speck(x, w, h, o.dust, '#3a2c1c', 1.2, 11, 0.05, 0.18);
  });
  const sunaMat = (key, base, seed) => tmat('suna-' + key, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    speck(x, w, h, 900, '#8a7350', 0.9, seed, 0.1, 0.35);
    speck(x, w, h, 500, '#efe3c6', 0.8, seed + 1, 0.1, 0.3);
    speck(x, w, h, 60, '#6e5a3a', 1.4, seed + 2, 0.2, 0.4);
  });
  const SUNA = () => sunaMat('wall', '#cbb48a', 5);
  const POST = () => grainMat('post', '#c59a68', '#8f6a42', { vert: true, n: 14, w: 64, h: 512, seed: 21 });

  // ======================================================================
  // 다다미·벽·床の間·押入·출입구·창·전등·천장 — 하숙방의 틀
  // ======================================================================
  const tatamiTex = (old) => tex('tatami' + (old ? '-old' : ''), 512, 256, (x, w, h) => {
    x.fillStyle = old ? '#c2ae72' : '#b3ad76'; x.fillRect(0, 0, w, h);
    const r = rng(old ? 5 : 4);
    for (let i = 0; i < w; i += 4) { x.fillStyle = `rgba(${r() < 0.5 ? '60,58,30' : '255,250,210'},${0.05 + r() * 0.09})`; x.fillRect(i, 0, 2, h); }   // 畳の目(골풀)
    x.strokeStyle = 'rgba(70,64,36,.22)'; x.lineWidth = 1;
    for (let j = 8; j < h; j += 16) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); }                              // 날실
    if (old) speck(x, w, h, 30, '#7a6a3a', 6, 9, 0.04, 0.12);
  });
  function tatamiMat(g, cx, cz, vert, half, old) {
    const L = half ? 0.88 : 1.76, W = 0.88, th = 0.055;
    const lx = vert ? W : L, lz = vert ? L : W;
    g.add(B(lx - 0.004, th, lz - 0.004, old ? K.tatamiOld : K.tatami, cx, th / 2, cz, { edges: false, t: 0.002 }));
    g.add(flat(L - 0.006, W - 0.056, tatamiTex(old), cx, th + 0.0008, cz, { rz: vert ? HP : 0 }));
    [-1, 1].forEach((s) => {          // 畳縁(긴 변 두 곳)
      if (vert) g.add(B(0.028, 0.0025, L - 0.006, K.heri, cx + s * (W / 2 - 0.016), th + 0.0012, cz, { edges: false, t: 0.001 }));
      else g.add(B(L - 0.006, 0.0025, 0.028, K.heri, cx, th + 0.0012, cz + s * (W / 2 - 0.016), { edges: false, t: 0.001 }));
    });
  }
  R('tatami-6', {
    name: '다다미 바닥(여섯 장)', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'floor', size: [3.52, 0.057, 2.64],
    desc: '江戸間 다다미(1.76×0.88m, 두께 5.5cm) 여섯 장을 祝儀敷き(네 모서리가 한 점에 모이지 않게)로 깐 六畳 바닥(2間×1.5間). 검은 무명 畳縁, 골풀 눈. 신축이라 아직 푸른 기가 남은 새 다다미(고증 추정). 윗면을 방바닥에 맞추려면 y=-0.055에 깐다. 상태: o.jo=4.5 면 四畳半(2.64×2.64m, 가운데 半畳), o.old 면 볕에 바랜 금빛.',
    build: (o = {}) => {
      const g = grp(), u = 0.88, old = !!o.old;
      const lay = o.jo === 4.5
        ? [[0, 0, 2, 1], [2, 0, 1, 2], [1, 2, 2, 1], [0, 1, 1, 2], [1, 1, 1, 1]]
        : [[0, 0, 2, 1], [2, 0, 2, 1], [0, 1, 1, 2], [1, 1, 2, 1], [1, 2, 2, 1], [3, 1, 1, 2]];
      const W0 = o.jo === 4.5 ? 3 : 4, D0 = 3;
      lay.forEach(([gx, gz, sw, sd]) => tatamiMat(g, (gx + sw / 2 - W0 / 2) * u, (gz + sd / 2 - D0 / 2) * u, sd > sw, sw === sd, old));
      return g;
    },
  });

  // 真壁 한 칸: 기둥 둘, 砂壁, 畳寄せ, 付長押, 回り縁
  function wallBay(g, W, H, o = {}) {
    if (o.posts !== false) [-1, 1].forEach((s) => g.add(B(0.105, H, 0.0525, 0xffffff, s * W / 2, H / 2, 0.02625, { mat: POST() })));
    if (o.yose !== false) g.add(B(W - 0.105, 0.04, 0.02, K.sugiD, 0, 0.02, 0.043));
    if (o.nageshi !== false) g.add(B(W + 0.105, 0.09, 0.04, K.sugi, 0, 1.835, 0.0725));
    g.add(B(W + 0.105, 0.045, 0.045, K.sugiD, 0, H - 0.0225, 0.0555));
  }
  R('shinkabe', {
    name: '기둥 드러난 벽 한 칸(모래벽)', room: '하숙방 전부(1·4·5·8·9)', kind: 'wall', size: [1.92, 2.42, 0.092],
    desc: '하숙방 칸막이 벽 1間(기둥 중심 1.82m). 杉 기둥(10.5cm), 연한 황토색 砂壁, 바닥 畳寄せ, 내법 위 付長押, 천장 回り縁. 천장 높이 2.42m(8尺). 원작 二 「まだ壁に湿り気のある様な」 신축 — 벽은 얼룩 하나 없다(고증 추정). 상태: o.w(기둥 중심 거리, 기본 1.82), o.h(천장 높이), o.posts=false 면 기둥을 뺀다(이어 붙일 때).',
    build: (o = {}) => {
      const g = grp(), W = o.w || 1.82, H = o.h || 2.42;
      g.add(B(W - 0.105, H - 0.045, 0.033, 0xffffff, 0, (H - 0.045) / 2, 0.0165, { mat: SUNA(), edges: false }));
      wallBay(g, W, H, o);
      return g;
    },
  });

  // 掛軸(값싼 인쇄 山水)
  const sansuiTex = () => tex('sansui', 128, 384, (x, w, h) => {
    x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(40,36,30,.55)';
    x.beginPath(); x.moveTo(10, 250); x.quadraticCurveTo(40, 120, 66, 200); x.quadraticCurveTo(90, 90, 118, 230); x.lineTo(118, 300); x.lineTo(10, 300); x.fill();
    x.fillStyle = 'rgba(40,36,30,.3)'; x.beginPath(); x.moveTo(0, 150); x.quadraticCurveTo(50, 40, 80, 120); x.quadraticCurveTo(100, 60, 128, 110); x.lineTo(128, 170); x.lineTo(0, 170); x.fill();
    x.strokeStyle = 'rgba(40,36,30,.6)'; x.lineWidth = 1.5; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(20 + i * 18, 320); x.lineTo(30 + i * 18, 318); x.stroke(); }
    x.fillStyle = '#a8402c'; x.fillRect(96, 330, 10, 10);
    x.fillStyle = 'rgba(40,36,30,.7)'; x.font = `11px ${FM}`; x.textAlign = 'center'; vt(x, '춘산', 108, 300, 11);
  });
  function kakejiku(g, x0, yTop, z0) {
    const W = 0.34, Hh = 1.15, yc = yTop - Hh / 2;
    g.add(B(W, Hh, 0.004, 0x6b5a3a, x0, yc, z0 + 0.002, { t: 0.001 }));
    g.add(S(W - 0.06, Hh - 0.34, sansuiTex(), x0, yc + 0.02, z0 + 0.0045));
    g.add(B(W + 0.01, 0.012, 0.008, K.sugiD, x0, yTop - 0.006, z0 + 0.004, { t: 0.001 }));
    g.add(C(0.009, 0.009, W + 0.02, K.urushi, x0, yTop - Hh, z0 + 0.01, { rz: HP, seg: 10 }));
    [-1, 1].forEach((s) => g.add(C(0.011, 0.011, 0.022, 0x3a2a1a, x0 + s * (W / 2 + 0.02), yTop - Hh, z0 + 0.01, { rz: HP, seg: 10 })));
    g.add(rod([x0 - 0.1, yTop, z0 + 0.004], [x0, yTop + 0.08, z0 + 0.004], 0.0012, 0x8a7a5a, { ink: false }));
    g.add(rod([x0 + 0.1, yTop, z0 + 0.004], [x0, yTop + 0.08, z0 + 0.004], 0.0012, 0x8a7a5a, { ink: false }));
    g.add(C(0.003, 0.003, 0.02, K.iron, x0, yTop + 0.08, z0 + 0.012, { rx: HP, seg: 6 }));
  }
  R('tokonoma', {
    name: '싸구려 벽감(반 간)', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'wall', size: [1.01, 2.42, 0.96],
    desc: '원작 二 「安っぽい床の間の傍に、一間の押入」. 폭 半間(0.91m)·깊이 半間의 얕은 床の間: 杉 磨丸太 床柱, 검게 칠한 床框(높이 11cm), 松 床板, 落掛과 그 위 小壁, 안쪽 세 면 砂壁, 값싼 인쇄 山水 掛軸(고증 추정). 벽 소품이지만 깊이 0.96m만큼 방 안으로 나온다(床柱 앞면이 z=0.96). 상태: o.jiku=false 면 족자 없음, o.vase 면 床板에 동백 한 가지 꽂은 一輪挿し(遠藤의 방).',
    build: (o = {}) => {
      const g = grp(), H = 2.42, D = 0.91, iw = 0.805;
      g.add(B(iw, H - 0.11, 0.03, 0xffffff, 0, 0.11 + (H - 0.11) / 2, 0.015, { mat: SUNA(), edges: false }));
      [-1, 1].forEach((s) => g.add(B(0.03, H - 0.11, D - 0.0525, 0xffffff, s * (iw / 2 - 0.015), 0.11 + (H - 0.11) / 2, (D - 0.0525) / 2, { mat: SUNA(), edges: false })));
      g.add(M(new THREE.CylinderGeometry(0.048, 0.052, H, 16), 0, -0.455, H / 2, D, { mat: grainMat('tokobashira', '#d2ab7a', '#a88050', { vert: true, n: 10, w: 64, h: 512, seed: 33 }), t: 0.006 }));
      g.add(B(0.105, H, 0.105, 0xffffff, 0.455, H / 2, D, { mat: POST() }));
      g.add(B(iw, 0.11, 0.06, K.urushi, 0, 0.055, D - 0.03));
      g.add(B(iw, 0.025, D - 0.06, 0xffffff, 0, 0.0975, (D - 0.06) / 2, { mat: grainMat('tokoita', '#a07444', '#6e4a28', { n: 18, seed: 41 }) }));
      g.add(B(iw, 0.06, 0.05, K.sugiD, 0, 1.91, D - 0.025));
      g.add(B(iw, H - 1.94 - 0.045, 0.03, 0xffffff, 0, (1.94 + H - 0.045) / 2, D - 0.03, { mat: SUNA(), edges: false }));
      g.add(B(1.01, 0.045, 0.045, K.sugiD, 0, H - 0.0225, D + 0.03));
      g.add(B(iw, 0.01, D - 0.06, K.sugiL, 0, H - 0.05, (D - 0.06) / 2, { edges: false }));
      if (o.jiku !== false) kakejiku(g, 0, 1.78, 0.03);
      if (o.vase) {
        g.add(lathe([[0, 0], [0.032, 0.002], [0.036, 0.04], [0.03, 0.11], [0.014, 0.16], [0.012, 0.2], [0.016, 0.205], [0, 0.205]], 0x2f4a45, 0.22, 0.11, 0.35, { t: 0.002 }));
        g.add(rod([0.22, 0.3, 0.35], [0.25, 0.46, 0.37], 0.003, 0x3a2a1a));
        [[0.24, 0.42, 0.37], [0.26, 0.46, 0.36], [0.235, 0.39, 0.38]].forEach(([x, y, z], i) => { const l = M(new THREE.SphereGeometry(0.02, 10, 6), 0x2f4a2a, x, y, z, { s: [1, 0.35, 0.6], t: 0.002 }); l.rotation.z = 0.6 - i * 0.5; g.add(l); });
        g.add(T.ball(0.018, 0xb3323a, 0.255, 0.475, 0.375, { t: 0.002 }));
      }
      return at(g, 0.2, 0.12, 0.45);
    },
  });

  // ---- 襖 한 짝 ----
  const fusumaTex = (k, seed) => tex('fusuma-' + k, 128, 256, (x, w, h) => {
    x.fillStyle = '#e4d9bd'; x.fillRect(0, 0, w, h);
    const r = rng(seed); x.strokeStyle = 'rgba(176,156,112,.45)'; x.lineWidth = 1.4;
    for (let j = 0; j < 11; j++) for (let i = -1; i < 5; i++) {       // 靑海波 비슷한 값싼 唐紙 무늬
      const cx = i * 32 + (j % 2) * 16, cy = j * 24 + 10;
      for (let k2 = 0; k2 < 3; k2++) { x.beginPath(); x.arc(cx, cy, 14 - k2 * 4, PI, 0); x.stroke(); }
    }
    speck(x, w, h, 40, '#9a8a60', 1.5, seed, 0.05, 0.15);
  });
  function fusumaPanel(w, h, k, o = {}) {
    const g = grp(), d = 0.019, f = 0.02;
    add(g, B(f, h, d, K.fuchi, -w / 2 + f / 2, h / 2, 0), B(f, h, d, K.fuchi, w / 2 - f / 2, h / 2, 0), B(w, f, d, K.fuchi, 0, h - f / 2, 0), B(w, f, d, K.fuchi, 0, f / 2, 0));
    g.add(B(w - 2 * f, h - 2 * f, 0.012, K.fusuma, 0, h / 2, 0, { edges: false }));
    const ft = fusumaTex(k, 7 + k.length);
    g.add(S(w - 2 * f, h - 2 * f, ft, 0, h / 2, 0.0062)); g.add(S(w - 2 * f, h - 2 * f, ft, 0, h / 2, -0.0062, { ry: PI }));
    const hx = (o.pull === 'left' ? -1 : 1) * (w / 2 - 0.075);
    [1, -1].forEach((s) => {
      g.add(torus(0.026, 0.0035, K.brassD, hx, 0.8, s * 0.0068, { ts: 20 }));
      g.add(M(new THREE.CircleGeometry(0.024, 18), DARK, hx, 0.8, s * 0.0065, { ink: false, ry: s < 0 ? PI : 0 }));
    });
    return g;
  }
  // ---- 柳行李 ----
  const KOURI = () => tmat('kouri', 256, 128, (x, w, h) => {
    x.fillStyle = '#b49862'; x.fillRect(0, 0, w, h);
    for (let j = 0; j < h; j += 5) for (let i = 0; i < w; i += 8) {        // 버들가지 엮음(교차)
      x.fillStyle = ((i / 8 + j / 5) % 2) ? 'rgba(90,64,30,.35)' : 'rgba(255,240,200,.18)';
      x.fillRect(i, j, 7, 4);
    }
    speck(x, w, h, 60, '#5a4020', 1.5, 7, 0.05, 0.2);
  });
  // 투명 배경 텍스처를 붙이는 면(옹이·분필 글씨 등)
  function asheet(w, h, t, x, y, z, o = {}) {
    const m = T.sheet(w, h, t, x, y, z, Object.assign({ ink: false }, o));
    m.material.transparent = true; m.material.alphaTest = 0.4; m.material.depthWrite = false;
    return m;
  }
  function kouriBody(o = {}) {
    const g = grp(), L = 0.73, W = 0.43, Hb = 0.26, Hl = 0.17, wm = KOURI();
    g.add(B(L, Hb, W, 0xffffff, 0, Hb / 2, 0, { mat: wm }));
    [-1, 1].forEach((s) => g.add(B(L + 0.006, 0.018, 0.012, 0x6a4a2a, 0, Hb - 0.01, s * (W / 2 + 0.002), { t: 0.002 })));
    if (o.open) {
      g.add(B(L - 0.03, 0.01, W - 0.03, 0x3a2a18, 0, Hb - 0.02, 0, { ink: false }));
      return g;
    }
    g.add(B(L + 0.02, Hl, W + 0.02, 0xffffff, 0, Hb + 0.04 - Hl / 2 + 0.0, 0, { mat: wm }));
    [-1, 1].forEach((s) => g.add(B(L + 0.026, 0.02, 0.012, 0x6a4a2a, 0, Hb + 0.04 - Hl + 0.01, s * (W / 2 + 0.013), { t: 0.002 })));
    [-0.2, 0.2].forEach((x0) => {          // 真田紐로 열십자 묶음
      g.add(B(0.022, 0.004, W + 0.03, 0x3a3a52, x0, Hb + 0.042, 0, { t: 0.001 }));
      [-1, 1].forEach((s) => g.add(B(0.022, Hb + 0.04, 0.004, 0x3a3a52, x0, (Hb + 0.04) / 2, s * (W / 2 + 0.017), { t: 0.001 })));
    });
    g.add(B(L + 0.03, 0.004, 0.022, 0x3a3a52, 0, Hb + 0.043, 0, { t: 0.001 }));
    return g;
  }
  // ---- 이불(무명 絣·縞) ----
  const futonTex = (k, base, line, kind) => tex('futon-' + k, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(k.length * 13);
    if (kind === 'kasuri') {
      x.fillStyle = line;
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const cx = i * 32 + (j % 2) * 16 + 8, cy = j * 32 + 10; x.fillRect(cx - 6, cy - 1, 12, 3); x.fillRect(cx - 1, cy - 6, 3, 12); }
    } else {
      for (let i = 0; i < w; i += 22) { x.fillStyle = line; x.fillRect(i, 0, 6, h); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(i + 9, 0, 2, h); }
    }
    for (let i = 0; i < 30; i++) { x.strokeStyle = `rgba(0,0,0,${0.04 + r() * 0.05})`; x.beginPath(); x.moveTo(r() * w, 0); x.lineTo(r() * w, h); x.stroke(); }
  });
  function futonSlab(L, W, th, k, base, line, kind, x0, y0, z0, ry = 0) {
    const g = grp();
    const m = ext(roundRect(L, W, 0.03), th, base, 0, 0, 0, { rx: -HP, edges: false, t: 0.003 });
    g.add(m);
    g.add(flat(L - 0.04, W - 0.04, futonTex(k, '#' + base.toString(16).padStart(6, '0'), line, kind), 0, th + 0.0008, 0));
    g.position.set(x0, y0, z0); g.rotation.y = ry;
    return g;
  }
  function roundRect(L, W, r) {
    const s = new THREE.Shape(), x0 = -L / 2, z0 = -W / 2;
    s.moveTo(x0 + r, z0); s.lineTo(x0 + L - r, z0); s.quadraticCurveTo(x0 + L, z0, x0 + L, z0 + r);
    s.lineTo(x0 + L, z0 + W - r); s.quadraticCurveTo(x0 + L, z0 + W, x0 + L - r, z0 + W);
    s.lineTo(x0 + r, z0 + W); s.quadraticCurveTo(x0, z0 + W, x0, z0 + W - r); s.lineTo(x0, z0 + r); s.quadraticCurveTo(x0, z0, x0 + r, z0);
    return s;
  }
  // 括り枕(메밀껍질 원통 베개)와 흰 베갯잇
  function makura(x0, y0, z0, ry = 0, white = true) {
    const g = grp();
    g.add(M(new THREE.CylinderGeometry(0.075, 0.075, 0.38, 16), white ? 0xeeeae0 : 0x8a6a4a, 0, 0.065, 0, { rz: HP, s: [1, 0.85, 1], t: 0.003 }));
    [-1, 1].forEach((s) => g.add(C(0.05, 0.065, 0.02, 0x7a5a3a, s * 0.195, 0.065, 0, { rz: HP, seg: 14, t: 0.002 })));
    g.position.set(x0, y0, z0); g.rotation.y = ry;
    return g;
  }

  // ---- 一間 押入 ----
  const RAKUGAKI = (base) => (x, w, h) => {                    // 삼로의 낙서(연필): 화살표, 얼굴, 글자 — 게임 창작
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    speck(x, w, h, 120, '#8a7040', 1, 3, 0.05, 0.15);
    x.strokeStyle = 'rgba(40,40,46,.7)'; x.fillStyle = 'rgba(40,40,46,.75)'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(30, 60); x.lineTo(110, 60); x.lineTo(98, 50); x.moveTo(110, 60); x.lineTo(98, 70); x.stroke();
    x.beginPath(); x.arc(180, 80, 26, 0, 7); x.stroke(); x.beginPath(); x.arc(170, 74, 3, 0, 7); x.arc(190, 74, 3, 0, 7); x.fill(); x.beginPath(); x.arc(180, 88, 11, 0.2, PI - 0.2); x.stroke();
    x.font = `20px ${FM}`; x.textAlign = 'center'; vt(x, '권태', 60, 120, 20); vt(x, '범죄', 230, 140, 20);
    x.lineWidth = 1; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(120 + i * 6, 170); x.lineTo(118 + i * 6, 226); x.stroke(); }
  };
  R('oshiire', {
    name: '한 간 벽장(상하 2단)과 천장판', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'wall', size: [1.92, 2.42, 1],
    desc: '원작 二 「鴨居と敷居との丁度中程に、押入れ一杯の巌丈な棚があって、上下二段」, 내부 「一間と三尺の長方形の箱」, 「天井も真白なれば、黄色く塗った滑かな壁」. 폭 1間·깊이 半間, 襖 두 짝(검은 칠 縁, 값싼 唐紙, 놋쇠 引手), 내법 1.76m, 中段 선반 윗면 0.9m, 안 천장 1.92m(이불 넉 장 위에 누우면 「目の上二尺」 — 고증 추정 높이). 안 천장은 흰 판 네 장이고 오른쪽 끝 한 장이 전기공 통로로 못을 안 박고 돌로 눌러 둔 판이다. 벽 소품이지만 앞 長押까지 깊이 1.0m만큼 방 안으로 나온다. 상태: o.open=\'right\'|\'left\'|\'gap\'(오른쪽·왼쪽 반을 열거나 「細目に」 4cm), o.fill=\'futon\'(접은 이불, 기본)|\'bed\'(이불 넉 장을 침대처럼 깖)|\'empty\', o.kouri(아래 칸 行李 수, 기본 2), o.hatch=\'shut\'|\'ajar\'(들썩)|\'open\'(젖혀서 검은 구멍), o.stone=\'fallen\'(떨어진 돌이 선반 위에), o.nailed(遠藤 방: 빠지는 판 없이 못 박힘), o.graffiti(낙서).',
    build: (o = {}) => {
      const g = grp(), H = 2.42, D = 0.91, iw = 1.715, inH = 1.92;
      const yel = o.graffiti ? tmat('oshi-wall-raku', 256, 256, RAKUGAKI('#d4b257')) : tmat('oshi-wall', 64, 64, (x, w, h) => { x.fillStyle = '#d4b257'; x.fillRect(0, 0, w, h); speck(x, w, h, 40, '#b09040', 1, 2, 0.05, 0.15); });
      // 앞 틀
      [-1, 1].forEach((s) => g.add(B(0.105, H, 0.105, 0xffffff, s * 0.91, H / 2, D, { mat: POST() })));
      g.add(B(iw, 0.012, 0.105, K.hinoki, 0, 0.006, D));
      [-1, 1].forEach((s) => g.add(B(iw, 0.002, 0.008, 0x5a4a30, 0, 0.0125, D + s * 0.016, { ink: false })));
      g.add(B(iw, 0.045, 0.105, K.hinoki, 0, 1.7825, D));
      g.add(B(iw, H - 1.805 - 0.045, 0.03, 0xffffff, 0, (1.805 + H - 0.045) / 2, D + 0.0175, { mat: SUNA(), edges: false }));
      g.add(B(1.925, 0.09, 0.04, K.sugi, 0, 1.835, D + 0.0725));
      g.add(B(1.925, 0.045, 0.045, K.sugiD, 0, H - 0.0225, D + 0.055));
      // 안쪽: 노란 칠 벽 셋, 바닥, 흰 천장
      g.add(B(iw, inH, 0.02, 0xffffff, 0, inH / 2, 0.01, { mat: yel, edges: false }));
      [-1, 1].forEach((s) => g.add(B(0.02, inH, D - 0.0525, 0xffffff, s * 0.8475, inH / 2, (D - 0.0525) / 2, { mat: yel, edges: false })));
      g.add(B(1.675, 0.012, D - 0.0725, K.sugiL, 0, 0.006, (D - 0.0525) / 2 + 0.01, { edges: false }));
      const cw = 1.675 / 4, cd = D - 0.0725, ceilM = o.graffiti ? tmat('oshi-ceil-raku', 256, 256, RAKUGAKI('#efebe1')) : tmat('oshi-ceil', 64, 64, (x, w, h) => { x.fillStyle = '#efebe1'; x.fillRect(0, 0, w, h); });
      for (let i = 0; i < 4; i++) {
        const cx = -1.675 / 2 + cw / 2 + i * cw, cz = cd / 2 + 0.02;
        if (i === 3 && !o.nailed) {
          const hs = o.hatch || 'shut';
          if (hs === 'shut') g.add(B(cw - 0.003, 0.01, cd - 0.004, 0xffffff, cx, inH + 0.005, cz, { mat: ceilM, t: 0.0015 }));
          else if (hs === 'ajar') g.add(B(cw - 0.003, 0.01, cd - 0.004, 0xffffff, cx, inH + 0.045, cz, { mat: ceilM, t: 0.0015, rz: 0.08 }));
          else g.add(B(cw - 0.003, 0.01, cd - 0.004, 0xffffff, cx - cw * 0.85, inH + 0.025, cz, { mat: ceilM, t: 0.0015, rz: -0.06 }));
        } else g.add(B(cw - 0.003, 0.01, cd - 0.004, 0xffffff, cx, inH + 0.005, cz, { mat: ceilM, t: 0.0015 }));
        if (o.nailed) [0.06, cd - 0.06].forEach((zz) => [-1, 1].forEach((s) => g.add(B(0.006, 0.002, 0.006, 0x3a3630, cx + s * (cw / 2 - 0.02), inH - 0.001, zz + 0.02, { ink: false }))));
      }
      g.add(bsheet(1.675, cd, DARK, 0, 1.995, cd / 2 + 0.02, { rx: HP }));         // 천장판 틈 너머의 어둠
      [-1, 1].forEach((s) => g.add(B(0.03, 0.03, cd, K.sugiL, s * 0.8225, inH - 0.015, cd / 2 + 0.02, { t: 0.002 })));
      g.add(B(1.675, 0.03, 0.03, K.sugiL, 0, inH - 0.015, 0.035, { t: 0.002 }));
      // 中段: 앞 框, 선반 널, 받침
      g.add(B(1.675, 0.045, 0.06, K.sugi, 0, 0.8775, D - 0.0825));
      g.add(B(1.675, 0.018, D - 0.12, K.sugiL, 0, 0.891, (D - 0.12) / 2 + 0.02, { edges: false }));
      [-1, 1].forEach((s) => g.add(B(0.04, 0.04, D - 0.12, K.sugiD, s * 0.8175, 0.862, (D - 0.12) / 2 + 0.02)));
      g.add(B(1.675, 0.04, 0.04, K.sugiD, 0, 0.862, 0.04));
      // 위 칸
      const fill = o.fill || 'futon';
      if (fill === 'bed') {
        for (let i = 0; i < 4; i++) g.add(futonSlab(1.62, 0.76, 0.075, 'bed' + i, i % 2 ? K.futonCha : K.futonKon, i % 2 ? 'rgba(220,200,160,.5)' : 'rgba(230,230,240,.6)', i % 2 ? 'shima' : 'kasuri', 0, 0.9 + i * 0.075, 0.45, (i - 1.5) * 0.008));
        g.add(makura(0.58, 1.2, 0.45, HP));
      } else if (fill === 'futon') {
        [[K.futonKon, 'kasuri', 0.16], [K.futonCha, 'shima', 0.15], [K.futonKon, 'kasuri', 0.14]].forEach(([c, kd, th], i) => {
          g.add(futonSlab(0.96, 0.66, th, 'fold' + i, c, kd === 'kasuri' ? 'rgba(230,230,240,.6)' : 'rgba(220,200,160,.5)', kd, -0.3, 0.9 + [0, 0.16, 0.31][i], 0.43, (i - 1) * 0.02));
        });
        g.add(makura(0.45, 0.9, 0.5, 0.1));
      }
      if (o.stone === 'fallen') g.add(M(pebbleGeo(0.18, 0.11, 0.14, 17), K.stone, 0.5, fill === 'bed' ? 1.255 : 0.955, 0.6, { t: 0.004 }));
      // 아래 칸 行李
      const nk = o.kouri == null ? 2 : o.kouri;
      for (let i = 0; i < Math.min(nk, 4); i++) {
        const kb = kouriBody(); const lvl = i < 2 ? 0 : 1;
        kb.position.set(i % 2 ? 0.4 : -0.4, 0.012 + lvl * 0.305, 0.42); kb.rotation.y = (i - 1) * 0.03; g.add(kb);
      }
      // 襖 두 짝
      const pw = 0.88, ph = 1.748, zb = D - 0.016, zf = D + 0.016, op = o.open;
      let xl = -0.4175, xr = 0.4175, zl = zb, zr = zf;
      if (op === 'right' || op === true) xr = -0.4175;
      else if (op === 'left') xl = 0.4175;
      else if (op === 'gap') xr = 0.4175 - 0.04;
      const L1 = fusumaPanel(pw, ph, 'a', { pull: 'right' }); L1.position.set(xl, 0.012, zl); g.add(L1);
      const R1 = fusumaPanel(pw, ph, 'b', { pull: 'left' }); R1.position.set(xr, 0.012, zr); g.add(R1);
      return at(g, 0.1, 0.92, 0.45);
    },
  });

  // ---- 입구 미닫이(舞良戸)와 ネジ締り ----
  function maidoPanel(w, h) {
    const g = grp(), d = 0.03, st = 0.04;
    const pm = grainMat('maido', '#c49a68', '#8f6a42', { n: 20, seed: 51 });
    add(g, B(st, h, d, K.sugiD, -w / 2 + st / 2, h / 2, 0), B(st, h, d, K.sugiD, w / 2 - st / 2, h / 2, 0), B(w, 0.05, d, K.sugiD, 0, h - 0.025, 0), B(w, 0.07, d, K.sugiD, 0, 0.035, 0));
    g.add(B(w - 2 * st, h - 0.12, 0.008, 0xffffff, 0, h / 2 - 0.01, 0, { mat: pm, edges: false }));
    for (let y = 0.16; y < h - 0.08; y += 0.1) [-1, 1].forEach((s) => g.add(B(w - 2 * st, 0.012, 0.008, K.sugiD, 0, y, s * 0.008, { t: 0.0015, edges: false })));
    return g;
  }
  R('iriguchi-to', {
    name: '방 입구 미닫이(널문)와 나사 자물쇠', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'wall', size: [1.92, 2.42, 0.14],
    desc: '원작 三 「その出入口には締りをする為の金具まで取りつけている」, 二 「部屋毎に内部から戸締りの出来る様に」, 五 「入口の戸には締りをして」. 복도 쪽 1間 벽 중 왼쪽 半間이 출입구, 杉 舞良戸 한 짝(폭 0.86m, 높이 1.75m)이 오른쪽 벽 앞으로 미끄러지는 片引き戸(고증 추정). 문 왼쪽 선틀에 놋쇠 ネジ締り(나사 자물쇠)와 작은 引手. 오른쪽 半間은 砂壁. 상태: o.open(문을 연다), o.locked(나사를 끝까지 돌려 잠근다).',
    build: (o = {}) => {
      const g = grp(), H = 2.42;
      [-0.91, 0, 0.91].forEach((x) => g.add(B(0.105, H, 0.0525, 0xffffff, x, H / 2, 0.02625, { mat: POST() })));
      g.add(B(0.805, 1.76, 0.033, 0xffffff, 0.455, 0.88, 0.0165, { mat: SUNA(), edges: false }));
      g.add(B(1.82, H - 1.805 - 0.045, 0.033, 0xffffff, 0, (1.805 + H - 0.045) / 2, 0.0165, { mat: SUNA(), edges: false }));
      g.add(bsheet(0.805, 1.76, lmat(0x2a241c), -0.455, 0.88, 0.003));   // 열면 보이는 복도 쪽 어둠
      g.add(B(1.82, 0.012, 0.05, K.hinoki, 0, 0.006, 0.075));
      g.add(B(1.82, 0.045, 0.05, K.hinoki, 0, 1.7825, 0.075));
      g.add(B(1.925, 0.09, 0.04, K.sugi, 0, 1.835, 0.12));
      g.add(B(1.925, 0.045, 0.045, K.sugiD, 0, H - 0.0225, 0.0555));
      g.add(B(0.805, 0.04, 0.02, K.sugiD, 0.455, 0.02, 0.043));
      const door = maidoPanel(0.86, 1.748);
      const dx = o.open ? 0.43 : -0.455;
      door.position.set(dx, 0.012, 0.075); g.add(door);
      // ネジ締り: 문 왼쪽 선틀의 놋쇠 판과 고리 머리 나사
      const lx = dx - 0.43 + 0.02, ly = 0.95, lz = 0.075 + 0.016;
      g.add(B(0.026, 0.07, 0.003, K.brass, lx, ly, lz, { t: 0.001 }));
      const out = o.locked ? 0.004 : 0.022;
      g.add(torus(0.008, 0.0022, K.brass, lx, ly, lz + out + 0.004, { ts: 14 }));
      if (!o.locked) g.add(C(0.0025, 0.0025, out, K.brass, lx, ly, lz + out / 2, { rx: HP, seg: 8, ink: false }));
      g.add(M(new THREE.CircleGeometry(0.012, 14), DARK, dx - 0.43 + 0.07, 0.86, 0.075 + 0.0152, { ink: false, s: [1, 1.6, 1] }));
      return g;
    },
  });

  // ---- 유리 장지 허리창 ----
  const outsideTex = (night) => tex('outside-' + (night ? 'n' : 'd'), 256, 160, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h);
    if (night) { gr.addColorStop(0, '#0e1420'); gr.addColorStop(1, '#1a2130'); } else { gr.addColorStop(0, '#b9c8cf'); gr.addColorStop(1, '#dfe3dc'); }
    x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = night ? '#07090d' : '#5a5e62';                                   // 이웃집 기와지붕
    x.beginPath(); x.moveTo(0, 110); x.lineTo(60, 92); x.lineTo(130, 104); x.lineTo(180, 88); x.lineTo(256, 100); x.lineTo(256, 160); x.lineTo(0, 160); x.fill();
    x.strokeStyle = night ? 'rgba(0,0,0,.5)' : 'rgba(40,40,44,.6)'; x.lineWidth = 1;
    for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(0, 115 + i * 3.5); x.lineTo(256, 108 + i * 3.5); x.stroke(); }
    x.beginPath(); x.moveTo(0, 40); x.quadraticCurveTo(128, 60, 256, 36); x.stroke();          // 전깃줄
    if (night) { x.fillStyle = 'rgba(255,214,140,.85)'; [[40, 128], [150, 120], [210, 132]].forEach(([a, b]) => x.fillRect(a, b, 10, 7)); }
  });
  function glassShoji(w, h, o = {}) {
    const g = grp(), d = 0.03, st = 0.03, fc = K.hinoki;
    add(g, B(st, h, d, fc, -w / 2 + st / 2, h / 2, 0, { t: 0.003 }), B(st, h, d, fc, w / 2 - st / 2, h / 2, 0, { t: 0.003 }), B(w, 0.03, d, fc, 0, h - 0.015, 0, { t: 0.003 }), B(w, 0.06, d, fc, 0, 0.03, 0, { t: 0.003 }));
    const iw = w - 2 * st, ih = h - 0.09, y0 = 0.06;
    g.add(B(iw, ih, 0.004, 0, 0, y0 + ih / 2, 0, { mat: GLASS, ink: false, shadow: false }));
    for (let i = 1; i < 3; i++) g.add(B(0.012, ih, 0.018, fc, -iw / 2 + (iw / 3) * i, y0 + ih / 2, 0, { edges: false, t: 0.0015 }));
    for (let j = 1; j < 4; j++) g.add(B(iw, 0.012, 0.018, fc, 0, y0 + (ih / 4) * j, 0, { edges: false, t: 0.0015 }));
    return g;
  }
  function curtainGeo(w, h, folds, amp) {
    const geo = new THREE.PlaneGeometry(w, h, folds * 4, 1), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + w / 2) / w; p.setZ(i, Math.sin(u * folds * PI * 2) * amp); }
    geo.computeVertexNormals();
    return geo;
  }
  R('garasu-mado', {
    name: '유리 장지 허리창', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'wall', size: [1.92, 2.42, 0.1],
    desc: '원작 三 「窓は皆、透明なガラス障子」, 五 「窓にも、中から金具で止めをしてあって」 「窓には隙間なくカーテンを引き」. 1間 허리창: 창턱 0.6m, 檜 틀의 유리 장지 두 짝(組子 3×4칸에 투명 판유리), 맞닿는 선틀에 놋쇠 ネジ締り, 아래 砂壁 허리벽, 위 小壁·長押. 창밖은 이웃집 기와지붕과 전깃줄(고증 추정). 상태: o.open(오른쪽 짝을 연다), o.locked(잠금 나사), o.night(바깥이 밤), o.curtain=\'closed\'|\'open\'(삼로의 무명 커튼과 놋쇠 봉).',
    build: (o = {}) => {
      const g = grp(), H = 2.42, sill = 0.645, top = 1.76;
      wallBay(g, 1.82, H, { yose: false });
      g.add(B(1.715, 0.6, 0.033, 0xffffff, 0, 0.3, 0.0165, { mat: SUNA(), edges: false }));
      g.add(B(1.715, H - 1.805 - 0.045, 0.033, 0xffffff, 0, (1.805 + H - 0.045) / 2, 0.0165, { mat: SUNA(), edges: false }));
      g.add(B(1.715, 0.045, 0.09, K.hinoki, 0, 0.6225, 0.045));
      g.add(B(1.715, 0.045, 0.09, K.hinoki, 0, 1.7825, 0.045));
      g.add(B(1.715, 0.04, 0.02, K.sugiD, 0, 0.02, 0.043));
      const om = MC['out' + !!o.night] || (MC['out' + !!o.night] = new THREE.MeshBasicMaterial({ map: outsideTex(!!o.night) }));
      g.add(bsheet(1.715, top - sill, om, 0, (sill + top) / 2, 0.003));
      const pw = 0.88, ph = top - sill, xr = o.open ? -0.4175 : 0.4175;
      const a = glassShoji(pw, ph); a.position.set(-0.4175, sill, 0.025); g.add(a);
      const b = glassShoji(pw, ph); b.position.set(xr, sill, 0.065); g.add(b);
      if (!o.open) {                                   // ネジ締り(맞닿는 선틀)
        g.add(B(0.02, 0.05, 0.003, K.brass, 0.0, sill + 0.42, 0.082, { t: 0.001 }));
        g.add(torus(0.007, 0.002, K.brass, 0.0, sill + 0.42, 0.087 + (o.locked ? 0.002 : 0.014), { ts: 12 }));
      }
      if (o.curtain) {
        g.add(C(0.006, 0.006, 1.86, K.brass, 0, 1.73, 0.135, { rz: HP, seg: 8 }));
        [-1, 1].forEach((s) => g.add(B(0.012, 0.05, 0.05, K.brassD, s * 0.9, 1.745, 0.11, { t: 0.002 })));
        const cm = dmat(K.cloth), closed = o.curtain === 'closed';
        [-1, 1].forEach((s) => {
          const w = closed ? 0.92 : 0.26, cx = closed ? s * 0.45 : s * 0.8;
          g.add(M(curtainGeo(w, 1.12, closed ? 5 : 3, closed ? 0.018 : 0.03), cm, cx, 1.16, 0.125, { t: 0.002 }));
          for (let i = 0; i < 5; i++) g.add(torus(0.011, 0.002, K.brassD, cx - w / 2 + (w / 4) * i, 1.73, 0.135, { ry: HP, ts: 10, ink: false }));
        });
      }
      return g;
    },
  });

  // ---- 갓 달린 백열등(코드 펜던트) ----
  R('denki-kasa', {
    name: '갓 달린 백열등(코드 매단 정액등)', room: '모든 하숙방 / 7 복도·세면장', kind: 'floor', size: [0.31, 0.76, 0.31],
    desc: '원작 二 「糸の様な電気の光」, 五 「瓶を電燈の前に持って行って」. 다이쇼 말 도쿄 하숙방의 전등 하나: 천장 사기 로제트에서 꼰 무명 코드로 내려온 놋쇠 キーソケット(손잡이를 돌려 켠다), 꼭지 달린 16燭 텅스텐 전구, 乳白 유리 갓(주름 테). 전력회사의 定額燈이라 밤새 켜 두는 집이 많았다(고증 추정 — 그래서 옹이구멍으로 잠든 방이 보인다). 밑면 y=0, 천장 2.42m 방에서는 1.66m에 단다(앉은키 생활). 상태: o.lit(켜짐), o.shade=\'tin\'(복도·세면장의 흰 법랑 양철 갓).',
    build: (o = {}) => {
      const g = grp(), Ht = 0.76, lit = !!o.lit;
      g.add(C(0.04, 0.045, 0.028, K.porcelain, 0, Ht - 0.014, 0, { seg: 18 }));
      g.add(tube([[0, Ht - 0.028, 0], [0.004, Ht - 0.2, 0.002], [-0.003, Ht - 0.4, -0.002], [0, 0.2, 0]], 0.0032, 0x3a2a20, { ts: 30, rs: 5 }));
      g.add(C(0.017, 0.02, 0.06, K.brass, 0, 0.16, 0, { seg: 14 }));
      g.add(C(0.004, 0.004, 0.03, K.brassD, 0.026, 0.17, 0, { rz: HP, seg: 6 }));
      g.add(B(0.012, 0.016, 0.004, 0x2a2420, 0.043, 0.17, 0, { t: 0.001 }));
      const shadeM = lit ? lmatT(0xfff1d0, 0.96) : dmat(o.shade === 'tin' ? 0xe8e4d8 : K.milk);
      if (o.shade === 'tin') {
        g.add(lathe([[0.02, 0.15], [0.05, 0.13], [0.12, 0.06], [0.145, 0.03], [0.15, 0.028]], 0, 0, 0, 0, { mat: shadeM, t: 0.003 }));
        g.add(torus(0.15, 0.003, 0x2f4a3a, 0, 0.028, 0, { rx: HP, ts: 30 }));
      } else {
        const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([0.022 + t * 0.125 + Math.sin(t * PI) * 0.012, 0.15 - t * 0.135]); }
        g.add(lathe(pts, 0, 0, 0, 0, { mat: shadeM, t: 0.003, seg: 28 }));
        for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2; g.add(T.ball(0.009, K.milk, Math.cos(a) * 0.147, 0.014, Math.sin(a) * 0.147, { mat: shadeM, ink: false })); }
      }
      const bulb = [[0, 0.0], [0.004, 0.004], [0.022, 0.03], [0.03, 0.06], [0.026, 0.09], [0.014, 0.11], [0.012, 0.13], [0, 0.13]];
      g.add(lathe(bulb, 0, 0, 0.005, 0, { mat: lit ? lmat(0xffe8b0) : gmat(0xe8e4d6, 0.7), t: 0.002, ink: !lit }));
      if (lit) g.add(glowBox(0xfff4c8, 0.012, 0.03, 0.012, 0, 0.06, 0));
      return g;
    },
  });

  // ---- 竿縁天井 한 칸(아래에서 보는 방 천장) ----
  const tenjoTex = (key, seed, o = {}) => tex('tenjo-' + key, 512, 512, (x, w, h) => {
    grainDraw(x, w, h, '#cda97a', '#9a7448', seed, { n: 60, wave: 3 });
    const r = rng(seed + 1), nb = o.boards || 4;
    for (let i = 1; i < nb; i++) { const y = (h / nb) * i; x.fillStyle = 'rgba(30,20,10,.55)'; x.fillRect(0, y - 1, w, 2); x.fillStyle = 'rgba(255,240,210,.25)'; x.fillRect(0, y + 1, w, 1); }
    for (let i = 0; i < 3; i++) { const kx = r() * w, ky = r() * h; x.fillStyle = 'rgba(110,70,35,.5)'; x.beginPath(); x.ellipse(kx, ky, 6 + r() * 4, 4 + r() * 3, 0, 0, 7); x.fill(); }
  });
  function knotTex(key, seed, hole) {
    return tex('knot-' + key, 128, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      const pts = cloudPts(52, seed);
      x.beginPath(); pts.forEach(([u, v], i) => (i ? x.lineTo(64 + u, 64 + v) : x.moveTo(64 + u, 64 + v))); x.closePath();
      x.fillStyle = hole ? '#0b0a09' : '#6e4423'; x.fill();
      if (!hole) { x.strokeStyle = 'rgba(40,22,10,.7)'; x.lineWidth = 1.5; for (let i = 1; i < 6; i++) { x.beginPath(); x.ellipse(64, 64, i * 8.5, i * 6.5, 0.2, 0, 7); x.stroke(); } x.strokeStyle = 'rgba(20,12,6,.9)'; x.lineWidth = 2.5; x.beginPath(); pts.slice(4, 18).forEach(([u, v], i) => (i ? x.lineTo(64 + u, 64 + v) : x.moveTo(64 + u, 64 + v))); x.stroke(); }
    });
  }
  R('tenjo-saobuchi', {
    name: '반자틀 천장 한 칸(방 천장)', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'floor', size: [1.82, 0.084, 1.82],
    desc: '하숙방 천장 1間×1間: 杉 천장판(羽重ね, 폭 약 45cm) 아래에 竿縁(3×3.5cm)이 1尺5寸 간격으로 지나고, 위에 野縁. 원작 七 明智가 「天井板を一枚一枚叩き試みて」 확인한 遠藤 방 천장 — 못이 박혀 빠지는 판이 없다. 밑면 y=0(竿縁 밑)을 방 천장 높이 2.42m에 맞춘다. 상태: o.knot=true 면 판 하나에 구름 모양 옹이(아래에서 보면 그냥 옹이), o.plug=\'out\' 이면 옹이가 빠진 검은 구멍(지름 1寸), o.w·o.d(크기).',
    build: (o = {}) => {
      const g = grp(), W = o.w || 1.82, D = o.d || 1.82;
      g.add(B(W, 0.009, D, K.sugiL, 0, 0.0395, 0, { edges: false }));
      g.add(flat(W, D, tenjoTex('a', 61, { boards: Math.round(D / 0.455) }), 0, 0.0348, 0, { rx: HP }));
      for (let x0 = -W / 2 + 0.2275; x0 < W / 2; x0 += 0.455) g.add(B(0.03, 0.035, D, K.sugiD, x0, 0.0175, 0, { t: 0.002 }));
      [-D / 3, D / 3].forEach((z0) => g.add(B(W, 0.04, 0.045, K.matsu, 0, 0.064, z0, { t: 0.003 })));
      if (o.knot) {
        const kx = o.kx != null ? o.kx : 0.1, kz = o.kz != null ? o.kz : 0.12;
        const hole = o.plug === 'out', ks = hole ? 0.04 : 0.07;
        g.add(asheet(ks, ks, knotTex(hole ? 'below-hole' : 'below', 77, hole), kx, 0.0344, kz, { rx: HP }));
      }
      return g;
    },
  });

  // ---- 돌로 누른 빠지는 천장판(전기공 통로) ----
  R('nukeita', {
    name: '돌로 누른 빠지는 천장판(샛길)', room: '1 삼로의 방 押入 천장 / 2·6 천장 위(3間마다)', kind: 'floor', size: [0.93, 0.15, 0.9],
    desc: '원작 二 「電燈工夫が天井裏へもぐる通路にと、天井板を一枚丈け態と外して、そこから鼠などが押入れに這入らぬ様に石塊で重しがしてあった」, 三 「三間に一箇所位の割合で…石塊で重しをした抜け道」. 押入 천장의 흰 판(0.42×0.84m) 한 장만 못이 없고 위에 漬物石 같은 돌이 얹혀 있다. 양옆 판에는 못대가리. 천장 위에서 내려다본 모습과 아래에서 밀어 올리는 모습 둘 다 쓴다. 밑면 y=0 을 押入 천장 1.92m(또는 방 천장)에 맞춘다. 상태: o.lift=\'ajar\'(밀어 올려 들썩, 돌이 ゴロゴロ) | \'open\'(젖혀 놓고 돌은 굴러떨어짐), o.stone=false(돌 없음).',
    build: (o = {}) => {
      const g = grp(), cw = 0.41875, cd = 0.84, lift = o.lift || 'shut';
      const wm = tmat('nuke-white', 64, 64, (x, w, h) => { x.fillStyle = '#efebe1'; x.fillRect(0, 0, w, h); speck(x, w, h, 30, '#c9c2b0', 1, 4, 0.1, 0.3); });
      [-1, 1].forEach((s) => {
        g.add(B(cw * 0.6, 0.01, cd, 0xffffff, s * (cw / 2 + cw * 0.3 + 0.002), 0.035, 0, { mat: wm, t: 0.0015 }));
        [-0.36, 0.36].forEach((zz) => g.add(C(0.003, 0.003, 0.003, K.iron, s * (cw / 2 + 0.03), 0.0415, zz, { seg: 6, ink: false })));
      });
      [-1, 1].forEach((s) => g.add(B(0.92, 0.03, 0.03, K.sugiL, 0, 0.015, s * (cd / 2 + 0.015), { t: 0.002 })));
      [-1, 1].forEach((s) => g.add(B(0.045, 0.04, cd + 0.06, K.matsu, s * (cw / 2 + 0.16), 0.06, 0, { t: 0.003 })));
      const stone = M(pebbleGeo(0.18, 0.11, 0.14, 17), K.stone, 0, 0, 0, { t: 0.004 });
      if (lift === 'shut') { g.add(B(cw - 0.003, 0.01, cd - 0.004, 0xffffff, 0, 0.035, 0, { mat: wm, t: 0.0015 })); if (o.stone !== false) { stone.position.set(0.02, 0.04 + 0.055, -0.05); g.add(stone); } }
      else if (lift === 'ajar') { g.add(B(cw - 0.003, 0.01, cd - 0.004, 0xffffff, 0, 0.06, 0, { mat: wm, t: 0.0015, rz: 0.06 })); if (o.stone !== false) { stone.position.set(0.05, 0.068 + 0.055, -0.05); stone.rotation.z = 0.06; g.add(stone); } }
      else {
        g.add(bsheet(cw, cd, DARK, 0, 0.031, 0, { rx: HP }));
        const bd = B(cw - 0.003, 0.01, cd - 0.004, 0xffffff, -0.25, 0.09, 0, { mat: wm, t: 0.0015, rz: 0.35 }); g.add(bd);
      }
      return g;
    },
  });
  R('ishikure', {
    name: '장아찌 누름돌 같은 돌덩이', room: '1 삼로의 방(押入)', kind: 'hand', size: [0.18, 0.11, 0.14],
    desc: '원작 二 「漬物石を小さくした様な、ただの石塊」 — 천장판을 힘껏 젖히자 「ガラガラ」 하고 떨어진 것. 강돌 같은 둥근 회색 돌(약 18×11×14cm, 3kg 안팎, 고증 추정), 밑에 천장판에 눌린 하얀 가루 자국. 상태 없음.',
    build: () => {
      const g = grp();
      const sm = tmat('stone', 256, 128, (x, w, h) => { x.fillStyle = '#7c7a72'; x.fillRect(0, 0, w, h); speck(x, w, h, 400, '#4e4c46', 1.6, 8, 0.2, 0.5); speck(x, w, h, 200, '#a8a49a', 1.2, 9, 0.2, 0.45); x.strokeStyle = 'rgba(230,226,214,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 70); x.bezierCurveTo(80, 60, 160, 84, 256, 66); x.stroke(); });
      g.add(M(pebbleGeo(0.18, 0.11, 0.14, 17), 0, 0, 0.055, 0, { mat: sm, t: 0.004 }));
      g.add(M(new THREE.CircleGeometry(0.03, 12), lmatT(0xf2efe6, 0.5), 0.01, 0.0008, 0, { rx: -HP, ink: false, s: [1.4, 1, 1] }));
      return g;
    },
  });

  // ======================================================================
  // 천장 위(屋根裏) — 棟木·梁·吊木·천장판의 틈과 옹이구멍
  // ======================================================================
  // 한 동의 단면: 폭 2間(3.64m) = 방 깊이 1.5間(x −1.82~0.91) + 복도 半間(x 0.91~1.82, 중정 쪽). 지붕 5寸 물매.
  const EAVE = 0.24, RIDGE = 1.15, HALF = 1.82;              // 서까래 밑면 높이: 처마 0.24m, 마루 1.15m(천장판 밑면 기준)
  const roofY = (d) => EAVE + (HALF - Math.min(HALF, Math.abs(d))) * ((RIDGE - EAVE) / HALF);
  const LOG = () => grainMat('log', '#a98457', '#6e5536', { vert: false, n: 26, wave: 6, knots: 4, seed: 71, w: 512, h: 128 });
  const ROUGH = () => grainMat('rough', '#997349', '#503420', { n: 47, wave: 3, seed: 73, dust: 160 });
  const boardBackTex = (lit) => tex('board-back' + (lit ? '-lit' : ''), 512, 256, (x, w, h) => {
    grainDraw(x, w, h, '#c6a274', '#8a6a44', 81, { n: 40, wave: 4 });
    x.strokeStyle = 'rgba(90,70,40,.25)'; x.lineWidth = 1;                         // 톱 자국(뒷면은 대패질 안 함)
    for (let i = 0; i < 60; i++) { const y = (i * 37) % h; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + 6); x.stroke(); }
    for (let i = 1; i < 4; i++) { const y = (h / 4) * i; x.fillStyle = lit ? 'rgba(255,226,150,.95)' : 'rgba(12,8,4,.9)'; x.fillRect(0, y - 1.5, w, 3); }
  });
  const nojiTex = () => tex('noji', 512, 256, (x, w, h) => {
    grainDraw(x, w, h, '#a88558', '#6e5232', 83, { n: 30, wave: 3 });
    for (let i = 1; i < 8; i++) { const xx = (w / 8) * i; x.fillStyle = 'rgba(10,8,5,.75)'; x.fillRect(xx - 1, 0, 2, h); }
    speck(x, w, h, 80, '#2a1e12', 1.5, 84, 0.05, 0.2);
  });
  // 천장판 바닥(뒷면) — hole: {x0,x1,z0,z1} 구멍 자리(빠지는 판의 구덩이)
  function ceilingFloor(g, x0, x1, z0, z1, o = {}) {
    const pieces = [];
    const hl = o.hole;
    if (!hl) pieces.push([x0, x1, z0, z1]);
    else {
      if (hl.z0 > z0) pieces.push([x0, x1, z0, hl.z0]);
      if (hl.z1 < z1) pieces.push([x0, x1, hl.z1, z1]);
      if (hl.x0 > x0) pieces.push([x0, hl.x0, hl.z0, hl.z1]);
      if (hl.x1 < x1) pieces.push([hl.x1, x1, hl.z0, hl.z1]);
    }
    const bm = MC['bbm' + !!o.lit] || (MC['bbm' + !!o.lit] = T.mat(0xffffff, { map: boardBackTex(!!o.lit) }));
    pieces.forEach(([a, b, c, d]) => {
      const w = b - a, dd = d - c;
      g.add(B(w, 0.009, dd, K.sugiL, (a + b) / 2, 0.0045, (c + d) / 2, { edges: false, t: 0.002 }));
      g.add(T.sheet(w, dd, null, (a + b) / 2, 0.0095, (c + d) / 2, { rx: -HP, ink: false }));
      const last = g.children[g.children.length - 1]; last.material = bm;
    });
  }
  // 굽은 통나무(梁·棟木): 양 끝은 정해진 점을 지나고 가운데만 굽는다
  function logBeam(a, b, r, seed, bend = 0.04) {
    const rr = rng(seed), pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6, edge = Math.sin(t * PI);
      pts.push([a[0] + (b[0] - a[0]) * t + (rr() - 0.5) * bend * edge * (a[2] === b[2] ? 0 : 1), a[1] + (b[1] - a[1]) * t + edge * bend * 0.8, a[2] + (b[2] - a[2]) * t + (rr() - 0.5) * bend * edge * (a[0] === b[0] ? 0 : 1)]);
    }
    return tube(pts, r, 0, { mat: LOG(), ts: 36, rs: 12, t: 0.008 });
  }
  // 碍子引き 배선(검은 무명 피복선 두 가닥과 사기 碍子)
  function wireRun(g, x0, y0, z0, z1, knotsZ) {
    [0, -0.035].forEach((dy) => g.add(rod([x0, y0 + dy, z0], [x0, y0 + dy, z1], 0.0025, 0x2a2622, { ink: false, seg: 6 })));
    knotsZ.forEach((zz) => [0, -0.035].forEach((dy) => g.add(C(0.011, 0.011, 0.024, K.porcelain, x0 - 0.016, y0 + dy, zz, { rz: HP, seg: 10, t: 0.0015 }))));
  }
  // 낮의 빛줄기(지붕 틈 → 천장판)
  function sunShaft(g, a, b, r) {
    g.add(rod(a, b, r, lmatT(0xfff1c9, 0.11), { ink: false, seg: 8 }));
    g.add(bsheet(r * 3.2, r * 2.2, lmatT(0xffe9b8, 0.5), b[0], 0.011, b[2], { rx: -HP }));
    g.add(glowBox(0xfff4d6, r * 1.6, 0.004, 0.004, a[0], a[1], a[2]));
  }
  R('yaneura-bay', {
    name: '천장 위 1간 구간(마룻대·들보·달대)', room: '2·6 천장 위 ㅁ자 회랑 / 3 옹이구멍 지점', kind: 'floor', size: [3.76, 1.22, 1.83],
    desc: '원작 二 「縦に、長々と横えられた、太い、曲りくねった、大蛇の様な棟木」 「棟木と直角に…沢山の梁が両側へ、屋根の傾斜に沿って」 「梁から無数の細い棒が下っていて…鐘乳洞」, 三 「皆荒削りの木材ばかり」. 한 동(폭 3.64m)의 지붕 밑 1間(1.82m) 길이: 천장판 뒷면(틈 폭 1分 안팎), 野縁, 吊木受와 吊木 16개, 굽은 松 통나무 小屋梁, 束, 母屋, 굽이진 통나무 棟木, 5寸 물매 서까래(垂木 — 원작이 「梁」이라 부르는 갈비뼈) 8개와 野地板, 처마 軒桁, 복도 칸막이 머리, 碍子引き 전선. 신축이라 거미줄·그을음·먼지가 없다. 마루 밑 높이 1.15m — 기어 다닌다(고증 추정). 밑면 y=0 을 방 천장 2.42m에 맞추고 z 방향으로 이어 붙인다. 상태: o.day(지붕 틈으로 「大小無数の探照燈」 같은 빛줄기), o.lit(아래 방 전등 빛이 천장판 틈으로 실처럼 샌다), o.nuke=true|\'open\'(돌 얹힌 빠지는 판: 바깥벽 쪽 x −1.82~0, z ±0.455의 押入 위가 押入 천장까지 0.5m 내려간 구덩이 — 이때만 밑면이 y=−0.53), o.knot=\'in\'|\'out\'(遠藤 방 위 옹이, 자리 o.kx·o.kz 기본 −0.62·0.18), o.drop(방 전등으로 내려가는 전선).',
    build: (o = {}) => {
      const g = grp(), Lz = 1.82, hz = Lz / 2;
      const hole = o.nuke ? { x0: -HALF, x1: 0, z0: -0.455, z1: 0.455 } : null, inPit = (xx, zz) => o.nuke && xx > -HALF && xx < 0 && Math.abs(zz) < 0.455;
      ceilingFloor(g, -HALF, HALF, -hz, hz, { lit: o.lit, hole });
      if (o.nuke) {                                  // 押入 천장까지 내려간 구덩이(小壁와 칸막이로 둘러싸임)
        const pm = SUNA();
        [-HALF + 0.075, -0.015].forEach((xx) => g.add(B(0.03, 0.5, 0.91, 0xffffff, xx, -0.25, 0, { mat: pm, edges: false })));
        [-0.455, 0.455].forEach((zz) => g.add(B(1.82, 0.5, 0.03, 0xffffff, -HALF / 2, -0.25, zz, { mat: pm, edges: false })));
        const nk = G.PropLib.build(ID + ':nukeita', { lift: o.nuke === 'open' ? 'open' : 'shut' });
        nk.position.set(-0.28, -0.5 - 0.03, 0); g.add(nk);
        g.add(B(1.7, 0.004, 0.88, 0xffffff, -HALF / 2 + 0.04, -0.503, 0, { mat: tmat('nuke-white', 64, 64, (x, w, h) => { x.fillStyle = '#efebe1'; x.fillRect(0, 0, w, h); }), edges: false }));
      }
      [-1.365, -0.455, 0.455, 1.365].forEach((xx) => { if (inPit(xx, 0)) [-1, 1].forEach((s) => g.add(B(0.045, 0.04, hz - 0.455, K.matsu, xx, 0.0295, s * (hz + 0.455) / 2, { t: 0.003 }))); else g.add(B(0.045, 0.04, Lz, K.matsu, xx, 0.0295, 0, { t: 0.003 })); });
      [-1, 1].forEach((s) => g.add(B(0.12, 0.24, Lz, 0xffffff, s * (HALF - 0.0), 0.12, 0, { mat: ROUGH() })));          // 軒桁
      g.add(B(0.105, 0.1, Lz, 0xffffff, 0.91, 0.05, 0, { mat: ROUGH() }));                                         // 복도 칸막이 머리
      const beamY = (x) => 0.42 - 0.09 * (x / 1.86) * (x / 1.86);
      g.add(logBeam([-1.86, 0.33, 0], [1.86, 0.33, 0], 0.09, 5, 0.1));                                             // 小屋梁
      [-1.365, -0.455, 0.455, 1.365].forEach((xx) => {
        const yb = beamY(xx) + 0.09;
        g.add(B(0.045, 0.045, Lz, 0xffffff, xx, yb + 0.0225, 0, { mat: ROUGH() }));                                // 吊木受
        [-0.66, -0.33, 0.33, 0.66].forEach((zz) => { if (!inPit(xx, zz)) g.add(B(0.03, yb - 0.0495, 0.03, 0xffffff, xx, 0.0495 + (yb - 0.0495) / 2, zz, { mat: ROUGH() })); });   // 吊木
      });
      g.add(B(0.09, 1.0 - 0.51, 0.09, 0xffffff, 0, 0.51 + 0.245, 0, { mat: ROUGH() }));                              // 棟束
      [-0.91, 0.91].forEach((xx) => { const yb = beamY(xx) + 0.09; const top = roofY(xx) - 0.09; g.add(B(0.09, top - yb, 0.09, 0xffffff, xx, (top + yb) / 2, 0, { mat: ROUGH() })); g.add(B(0.09, 0.09, Lz, 0xffffff, xx, top + 0.045, 0, { mat: ROUGH() })); });
      g.add(tube([[0, 1.075, -hz], [0.03, 1.082, -hz / 2], [-0.025, 1.07, 0], [0.022, 1.08, hz / 2], [0, 1.075, hz]], 0.075, 0, { mat: LOG(), ts: 30, rs: 12, t: 0.008 }));   // 棟木
      [-1, 1].forEach((s) => {
        [-0.6825, -0.2275, 0.2275, 0.6825].forEach((zz) => g.add(plank([s * 1.85, EAVE + 0.03, zz], [s * 0.02, RIDGE + 0.03, zz], 0.045, 0.06, 0, { mat: ROUGH() })));
        const ang = Math.atan2(RIDGE - EAVE, HALF), len = Math.hypot(HALF, RIDGE - EAVE);
        const nm = MC.noji || (MC.noji = T.mat(0xffffff, { map: nojiTex(), side: THREE.DoubleSide }));
        g.add(B(len, 0.012, Lz, 0xffffff, s * HALF / 2, (EAVE + RIDGE) / 2 + 0.066, 0, { mat: nm, rz: -s * ang, t: 0.003, edges: false }));
      });
      wireRun(g, -0.43, beamY(-0.455) + 0.17, -hz, hz, [-0.66, 0.66]);
      if (o.drop) { g.add(rod([-0.42, beamY(-0.455) + 0.17, 0.3], [-0.42, 0.012, 0.3], 0.0025, 0x2a2622, { ink: false })); g.add(C(0.012, 0.012, 0.03, K.porcelain, -0.42, 0.015, 0.3, { seg: 10, t: 0.0015 })); }
      if (o.lit) [[-1.5, -0.2, -0.455], [-0.6, 0.5, 0], [-1.2, 0.3, 0.455], [0.2, 0.8, -0.455]].forEach(([a, b, zz]) => g.add(glowBox(0xffe2a0, b - a, 0.002, 0.003, (a + b) / 2, 0.0105, zz)));
      if (o.knot) {
        const kx = o.kx != null ? o.kx : -0.62, kz = o.kz != null ? o.kz : 0.18;
        g.add(asheet(0.075, 0.075, knotTex(o.knot === 'out' ? 'above-hole' : 'above', 77, o.knot === 'out'), kx, 0.0105, kz, { rx: -HP }));
        if (o.knot === 'out' && o.lit) { g.add(bsheet(0.03, 0.026, lmat(0xffe8b8), kx, 0.0108, kz, { rx: -HP })); g.add(rod([kx, 0.012, kz], [kx, 0.9, kz], 0.014, lmatT(0xffe6b0, 0.09), { ink: false })); }
        if (o.knot === 'in' && o.lit) g.add(torus(0.029, 0.0012, lmat(0xffe2a0), kx, 0.0108, kz, { rx: HP, ts: 24, ink: false }));
      }
      if (o.day) {
        [[-1.2, -0.4, 0.016], [-0.5, 0.35, 0.011], [0.6, -0.55, 0.02], [1.3, 0.5, 0.012]].forEach(([xx, zz, r]) => {
          const top = [xx, roofY(xx) + 0.06, zz], bot = [xx + 0.28 * Math.sign(-xx || 1), 0.012, zz + 0.22];
          sunShaft(g, top, bot, r);
        });
      }
      return at(g, -0.45, 0.06, 0.4);
    },
  });

  // ㅁ자 모서리: 동 1(z 방향, −z로 이어짐, +x가 중정)과 동 2(x 방향, +x로 이어짐, −z가 중정)가 만나는 구석
  function roofCornerGeo(off) {
    const H = RIDGE + off, E = EAVE + off, h = HALF;
    const P = (x, z, y) => [x, y, z];
    const tris = [
      // 동 1 바깥 물매(x<0): (0,−h)-(0,0)-(−h,h)-(−h,−h)
      [P(0, -h, H), P(0, 0, H), P(-h, h, E)], [P(0, -h, H), P(-h, h, E), P(-h, -h, E)],
      // 동 2 바깥 물매(z>0): (0,0)-(h,0)-(h,h)-(−h,h)
      [P(0, 0, H), P(h, 0, H), P(h, h, E)], [P(0, 0, H), P(h, h, E), P(-h, h, E)],
      // 동 1 중정 물매(x>0, 골까지) / 동 2 중정 물매(z<0, 골까지)
      [P(0, -h, H), P(h, -h, E), P(0, 0, H)], [P(0, 0, H), P(h, -h, E), P(h, 0, H)],
    ];
    const pos = []; tris.forEach((t) => t.forEach((v) => pos.push(...v)));
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
    return geo;
  }
  R('yaneura-corner', {
    name: '천장 위 ㅁ자 모서리(추녀·골추녀)', room: '2·6 천장 위 ㅁ자 회랑', kind: 'floor', size: [3.75, 1.22, 3.75],
    desc: '원작 三 「中央に庭を囲んで、そのまわりに、桝型に、部屋が並んでいる」 「屋根裏も、ずっとその形に続いていて、行止りというものがありません」. 두 동의 천장 위가 직각으로 만나는 3.64×3.64m 구석: 두 棟木가 한 점에서 만나고, 바깥 모서리로 隅木, 중정 쪽 안 모서리로 谷木이 내려간다. 서로 얹힌 小屋梁 둘과 바깥 모서리의 火打梁, 짧은 서까래들, 꺾이는 복도 칸막이 머리. 동 1은 −z로, 동 2는 +x로 이어지고 중정은 +x·−z 쪽. 밑면 y=0 을 방 천장 2.42m에 맞춘다. 상태: o.day, o.lit (yaneura-bay와 같음).',
    build: (o = {}) => {
      const g = grp(), h = HALF;
      ceilingFloor(g, -h, h, -h, h, { lit: o.lit });
      g.add(B(0.12, 0.24, 2 * h + 0.06, 0xffffff, -h, 0.12, 0.03, { mat: ROUGH() }));
      g.add(B(2 * h, 0.24, 0.12, 0xffffff, 0, 0.12, h, { mat: ROUGH() }));
      g.add(B(0.105, 0.1, 0.91, 0xffffff, 0.91, 0.05, -h + 0.455, { mat: ROUGH() }));
      g.add(B(0.91, 0.1, 0.105, 0xffffff, h - 0.455, 0.05, -0.91, { mat: ROUGH() }));
      g.add(logBeam([-1.86, 0.33, 0], [1.86, 0.33, 0], 0.09, 6, 0.1));
      g.add(logBeam([0, 0.52, -1.86], [0, 0.52, 1.86], 0.085, 7, 0.08));
      g.add(plank([-h + 0.05, 0.3, 0.85], [-0.85, 0.3, h - 0.05], 0.09, 0.09, 0, { mat: ROUGH() }));               // 火打梁
      g.add(B(0.09, 1.0 - 0.69, 0.09, 0xffffff, 0, 0.69 + 0.155, 0, { mat: ROUGH() }));
      g.add(tube([[0, 1.075, -h], [0.025, 1.08, -h / 2], [0, 1.075, 0]], 0.075, 0, { mat: LOG(), ts: 20, rs: 12, t: 0.008 }));
      g.add(tube([[0, 1.075, 0], [h / 2, 1.08, -0.02], [h, 1.075, 0]], 0.075, 0, { mat: LOG(), ts: 20, rs: 12, t: 0.008 }));
      g.add(plank([0, RIDGE, 0], [-h + 0.04, EAVE + 0.02, h - 0.04], 0.09, 0.12, 0, { mat: ROUGH() }));             // 隅木
      g.add(plank([0, RIDGE, 0], [h - 0.04, EAVE + 0.02, -h + 0.04], 0.09, 0.12, 0, { mat: ROUGH() }));             // 谷木
      const ry = (d) => EAVE + 0.03 + (h - d) * ((RIDGE - EAVE) / h);   // d = 처마에서 마루 쪽으로 떨어진 거리의 반대(마루까지 거리)
      [-1.59, -1.14, -0.68, -0.23, 0.23, 0.68, 1.14, 1.59].forEach((zz) => {    // 동 1 바깥 물매: 처마(x=−h) → 마루(x=0) 또는 隅木(x=−z)
        const xe = zz > 0 ? -zz : 0;
        g.add(plank([-h + 0.03, EAVE + 0.03, zz], [xe - 0.02, ry(Math.abs(xe)), zz], 0.045, 0.06, 0, { mat: ROUGH() }));
      });
      [-1.59, -1.14, -0.68, -0.23, 0.23, 0.68, 1.14, 1.59].forEach((xx) => {    // 동 2 바깥 물매: 처마(z=h) → 마루(z=0) 또는 隅木(z=−x)
        const ze = xx < 0 ? -xx : 0;
        g.add(plank([xx, EAVE + 0.03, h - 0.03], [xx, ry(Math.abs(ze)), ze + 0.02], 0.045, 0.06, 0, { mat: ROUGH() }));
      });
      [-1.59, -1.14, -0.68, -0.23].forEach((zz) => g.add(plank([0.02, RIDGE + 0.03, zz], [-zz - 0.03, ry(-zz), zz], 0.045, 0.06, 0, { mat: ROUGH() })));   // 동 1 중정 물매(골까지)
      [0.23, 0.68, 1.14, 1.59].forEach((xx) => g.add(plank([xx, RIDGE + 0.03, -0.02], [xx, ry(xx), -xx + 0.03], 0.045, 0.06, 0, { mat: ROUGH() })));      // 동 2 중정 물매
      g.add(M(roofCornerGeo(0.066), dmat(K.nojiD), 0, 0, 0, { ink: false }));
      wireRun(g, -0.43, 0.6, -h, 0, [-1.2, -0.4]);
      if (o.lit) [[-1.6, -0.4, -1.365], [-1.2, 0.6, 0.455], [0.2, 1.4, 1.365], [-0.8, 0.2, -0.455]].forEach(([a, b, zz]) => g.add(glowBox(0xffe2a0, b - a, 0.002, 0.003, (a + b) / 2, 0.0105, zz)));
      // 모서리 지붕 밑면 높이: 바깥 물매는 처마까지, 중정 물매는 골까지
      const cornerY = (x, z) => RIDGE - (Math.max(x < 0 && z <= -x ? -x : 0, z > 0 && x >= -z ? z : 0, x > 0 && z < -x ? x : 0, z < 0 && x >= -z ? -z : 0) / h) * (RIDGE - EAVE);
      if (o.day) [[-1.1, 0.9, 0.014], [0.8, 1.2, 0.012], [-0.9, -1.1, 0.018]].forEach(([xx, zz, r]) => sunShaft(g, [xx, cornerY(xx, zz) + 0.06, zz], [xx + 0.25, 0.012, zz + 0.2], r));
      return at(g, -0.9, 0.06, 0.9);
    },
  });

  // ---- 옹이와 옹이구멍(술잔형) ----
  const FUSHI_R = 0.03, FUSHI_r = 0.0175;            // 위쪽 지름 2寸(구름 모양), 아래쪽 지름 1寸 남짓
  const fushiTopTex = () => tex('fushi-top', 128, 128, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    const pts = cloudPts(53, 77);
    x.beginPath(); pts.forEach(([u, v], i) => (i ? x.lineTo(64 + u, 64 + v) : x.moveTo(64 + u, 64 + v))); x.closePath();
    const gr = x.createRadialGradient(60, 66, 4, 64, 64, 60); gr.addColorStop(0, '#5a3418'); gr.addColorStop(0.6, '#7a4a24'); gr.addColorStop(1, '#4a2a14');
    x.fillStyle = gr; x.fill();
    x.strokeStyle = 'rgba(30,16,6,.6)'; x.lineWidth = 1.4; for (let i = 1; i < 7; i++) { x.beginPath(); x.ellipse(62, 66, i * 8, i * 6.2, 0.25, 0, 7); x.stroke(); }
    x.fillStyle = 'rgba(200,150,70,.35)'; x.beginPath(); x.ellipse(52, 56, 8, 4, 0.4, 0, 7); x.fill();   // 송진 윤기
    x.beginPath();x.moveTo(110,49);x.quadraticCurveTo(96,58,104,67);x.strokeStyle='#34190c';x.lineWidth=3;x.stroke();
    x.beginPath();x.moveTo(108,49);x.quadraticCurveTo(94,58,102,67);x.strokeStyle='#d59650';x.lineWidth=1.6;x.stroke();
  });
  function fushiPlug(x0, y0, z0, rot = 0) {
    const g = grp(), top = cloudPts(FUSHI_R - 0.0006, 77), bot = cloudPts(FUSHI_r - 0.0006, 77);
    const pm = T.mat(0x6a4020);
    const a = ext(shapeOf(top), 0.0065, pm, 0, 0.0055, 0, { rx: -HP, t: 0.0012 });
    const b = ext(shapeOf(bot), 0.0055, pm, 0, 0, 0, { rx: -HP, t: 0.0012 });
    g.add(a, b);
    g.add(asheet(FUSHI_R * 2.3, FUSHI_R * 2.3, fushiTopTex(), 0, 0.0122, 0, { rx: -HP }));
    g.position.set(x0, y0, z0); g.rotation.y = rot;
    return g;
  }
  // View straight down. Only the top surfaces can be seen from here.
  function bedside(){
    return tex('knot-view',800,800,x=>{
      const r=rng(208);
      const box=(u,v,a,b,c)=>{x.fillStyle=c;x.fillRect(u,v,a,b);};
      const oval=(u,v,a,b,c,t=0)=>{
        x.beginPath();x.ellipse(u,v,a,b,t,0,2*PI);x.fillStyle=c;x.fill();
      };
      const stroke=(u,v,a,b,c,t)=>{
        x.beginPath();x.moveTo(u,v);x.lineTo(a,b);x.strokeStyle=c;x.lineWidth=t;x.stroke();
      };
      x.translate(400,400);x.scale(.91,.91);x.translate(-400,-400);
      box(-60,-60,920,920,'#ad935c');
      for(let j=-60;j<860;j+=5)box(-60,j,920,1,r()<.55?'#d4b673':'#76613d');
      for(let j=-50;j<860;j+=24)box(j,-60,1,920,'#62462c59');
      box(-60,111,920,26,'#404039');box(-60,119,920,5,'#75644a');
      box(-38,196,538,735,'#2319168f');box(-50,172,540,730,'#9b7450');
      box(-50,182,530,730,'#ddc99d');box(464,182,6,730,'#c1a978');
      x.save();x.shadowColor='#24161693';x.shadowBlur=16;x.shadowOffsetY=12;
      box(21,240,445,198,'#e3d5b2');x.restore();
      for(const u of [35,446])box(u,240,7,198,'#b49767');
      for(let i=0;i<31;i++)stroke(r()*333+95,254+r()*140,363,343,'#a585573c',1);
      const fill=(d,col)=>{x.fillStyle=col;x.fill(new Path2D(d));};
      const pen=(d,col,b)=>{x.lineWidth=b;x.strokeStyle=col;x.stroke(new Path2D(d));};
      // The light falls across the sleeper from the lower right.
      oval(358,350,99,118,'#4a2d2377',-.24);
      fill('M161 610 Q174 470 225 454 L341 414 L411 413 Q478 439 493 506 L480 654Z','#4a4841');
      for(let i=0;i<26;i++)stroke(194+i*11,481,160+i*12,557,'#cbb88959',2);
      fill('M331 389 L409 406 L417 467 L373 506 L311 453Z','#926044');
      fill('M257 457 L310 424 L380 511 L421 433 L454 456 L398 551Z','#c2b79a');
      stroke(314,433,370,501,'#e4ceaa',8);stroke(430,439,375,526,'#807257',4);
      oval(295,349,14,27,'#a36e4f',-.33);oval(454,337,12,25,'#ce9267',.32);
      fill('M298 295 Q345 222 431 278 L452 318 L443 385 L422 424 L401 437 L365 433 L324 399 L301 356Z','#c48b60');
      fill('M384 282 L428 281 L446 320 L440 376 L419 416 L401 431 L387 426 L380 396 L389 370 L383 332Z','#daaa78');
      fill('M303 343 Q270 297 295 263 Q275 267 270 273 Q290 239 324 236 Q361 199 422 242 Q460 259 451 328 L442 337 L428 293 Q392 294 353 265 Q332 298 312 304 L317 339Z','#292120');
      for(let j=0;j<53;j++){
        const a=r()*22;
        pen('M '+(350+a)+' '+(225+r()*38)+' Q '+(285+a)+' 242 '+(288+r()*21)+' '+(278+r()*38),j%4?'#47322c70':'#87644855',1.4);
        pen('M '+(339+a)+' '+(221+a)+' Q 430 '+(232+a)+' '+(439+r()*11)+' '+(287+a),'#7e645145',1.2);
      }
      fill('M312 323 Q344 306 367 325 L365 332 Q333 319 312 329Z M401 321 Q415 307 440 315 L441 319 L403 327Z','#3c291f');
      pen('M322 341 Q343 349 363 338 M403 334 Q422 341 436 332','#503327',3);
      pen('M325 350 Q341 356 353 348 M410 345 Q418 349 432 342','#9d684b',1.8);
      fill('M382 323 L396 365 L390 376 L376 368Z','#a96d4b');
      pen('M366 370 Q377 367 381 373 L398 371 L403 365','#77422d',2.8);
      oval(399,400,18,11,'#8c4b3c',-.19);oval(400,399,14,7,'#371d1c',-.19);
      pen('M384 394 Q396 390 411 392','#ce9171',3);
      for(let i=0;i<87;i++){
        const u=r()*54+366,v=r()*9+380;
        stroke(u,v,u-2,v+3,'#553b30a6',1.1);
      }
      fill('M23 528 Q204 489 331 506 Q444 547 499 515 L497 840 L25 841Z','#425154');
      for(let i=0;i<33;i++)stroke(40+i*14,543,63+i*14,818,'#a2ae9754',2);
      pen('M27 541 Q206 502 325 518 Q432 557 496 530','#a7967c',53);
      pen('M27 536 Q206 497 325 513 Q432 552 496 525','#e0cea6',47);
      pen('M27 536 Q206 503 325 520 Q432 560 496 532','#b9ad8d',2);
      for(let j=0;j<3;j++){
        x.save();x.shadowColor='#211302b3';x.shadowOffsetY=9;x.shadowBlur=8;
        if(j===0)box(497,316,134,170,'#171310');
        if(j===1)oval(679,388,49,43,'#916134');
        if(j===2)oval(778,415,34,34,'#572710');
        x.restore();
      }
      box(505,325,118,152,'#ad7735');box(509,329,110,144,'#451710');box(515,336,98,130,'#ae3722');
      for(let i=0;i<5;i++){
        const u=523+14*i;box(u+2,349,12,106,'#4d2314');box(u,346,11,105,'#eee3c5');
        box(u,346,3,105,'#fff8de');box(u,445,11,7,'#aa7746');
      }
      for(let i=0;i<6;i++){
        const v=344+i*22;
        for(let j=0;j<6;j++)oval(605+Math.sin(j*PI/3)*4,v+Math.cos(j*PI/3)*4,2,3,'#e5ae50',-j*PI/3);
      }
      for(const u of [657,702]){
        oval(u,380,19,21,'#5a3521');oval(u,376,18,19,'#cc8c37');oval(u-3,372,11,9,'#eed280');
      }
      x.beginPath();x.arc(680,388,40,PI,2*PI);x.strokeStyle='#f2c867';x.lineWidth=6;x.stroke();
      box(678,367,4,19,'#543e28');box(673,365,15,7,'#e8bd64');
      oval(778,415,30,30,'#d77f20');oval(778,415,24,24,'#733813');
      for(let j=0;j<9;j++)stroke(778,415,778+21*Math.sin(j*2*PI/9),415+21*Math.cos(j*2*PI/9),'#eeb046',2);
      for(let i=0;i<12700;i++)box(r()*870-35,r()*870-35,.5+r()*2,.6+r(),i%3?'#42200e19':'#ffeda52a');
      x.setTransform(1,0,0,1,0,0);
      const fall=x.createRadialGradient(400,400,200,400,400,410);
      fall.addColorStop(0,'#1e140800');fall.addColorStop(.84,'#351e0d18');fall.addColorStop(1,'#120e0bd9');
      box(0,0,800,800,fall);
    });
  }
  R('fushiana-ita', {
    name: '옹이구멍이 난 천장판(엔도 방 위)', room: '3·6 옹이구멍 지점 / 8 遠藤의 방(아래에서)', kind: 'floor', size: [1.27, 0.087, 0.91],
    desc: '원작 三 「径二寸ばかりの雲形をして、糸よりも細い光線が洩れている」 「はがした後の節穴が、杯形に下側が狭くなっていますので、その木の節を元々通りつめてさえ置けば、下へ落ちる様なことはなく」 「下側の狭い方でも直径一寸以上」. 遠藤 방 구석 천장의 杉 판 세 장(폭 42cm, 틈 3mm)과 아래 竿縁 둘, 위 野縁 하나. 가운데 판의 옹이는 위가 넓고(구름 모양 지름 약 6cm) 아래가 좁은(지름 3.5cm) 술잔형이라 마개처럼 도로 끼운다. 다른 틈은 「幅はせいぜい一分内外」. 밑면 y=0 을 방 천장 2.42m에 맞춘다. 상태: o.plug=\'attached\'(처음 발견: 반쯤 붙은 옹이, 반 바퀴 금) | \'in\'(떼었다가 도로 끼움, 기본) | \'out\'(빼서 옆에 둠, 구멍이 열림), o.lit(아래 방 전등: 틈과 구멍으로 빛이 샌다).',
    build: (o = {}) => {
      const g = grp(), bw = 0.42, gap = 0.003, L = 0.91, y0 = 0.035, th = 0.012, plug = o.plug || 'in';
      const bm = grainMat('endo-ceil', '#cda97a', '#9a7448', { n: 18, wave: 3, seed: 91, w: 128, h: 256 });
      // Stay clear of the .045 m joist along the right lip of the board.
      // The board, beam, player path and floor heights are unchanged.
      const kx = -.017, kz = .1;
      [-1, 1].forEach((s) => g.add(B(bw, th, L, 0xffffff, s * (bw + gap), y0 + th / 2, 0, { mat: bm, t: 0.0015 })));
      // 가운데 판: 위층(넓은 구멍) + 아래층(좁은 구멍) — 술잔형
      const holeTop = cloudPts(FUSHI_R, 77).map(([u, v]) => [kx + u, -kz + v]);
      const holeBot = cloudPts(FUSHI_r, 77).map(([u, v]) => [kx + u, -kz + v]);
      const rect = [[-bw / 2, -L / 2], [bw / 2, -L / 2], [bw / 2, L / 2], [-bw / 2, L / 2]];
      const s1 = shapeOf(rect); s1.holes.push(pathOf(holeTop.slice().reverse()));
      const s2 = shapeOf(rect); s2.holes.push(pathOf((plug === 'attached' ? holeTop : holeBot).slice().reverse()));
      g.add(ext(s1, th / 2, bm, 0, y0 + th * 0.5, 0, { rx: -HP, t: 0.0015, edges: false }));
      if (plug === 'attached') g.add(B(bw, th / 2, L, 0xffffff, 0, y0 + th * 0.25, 0, { mat: bm, t: 0.0015, edges: false }));
      else {
        g.add(ext(s2, th / 2, bm, 0, y0, 0, { rx: -HP, t: 0.0015, edges: false }));
        g.add(lathe([[FUSHI_r * 1.02, 0], [FUSHI_R * 0.98, th / 2]], 0, kx, y0 + th * 0.5, kz, { mat: dmat(0x8a6238), ink: false, seg: 24 }));
      }
      // 竿縁(아래)과 野縁(위)
      [-0.3, 0.3].forEach((zz) => g.add(B(1.27, 0.035, 0.03, K.sugiD, 0, 0.0175, zz, { t: 0.002 })));
      g.add(B(1.27, 0.04, 0.045, K.matsu, 0, y0 + th + 0.02, -0.35, { t: 0.003 }));
      // 아래쪽 면(방에서 보이는 모습)
      [-1, 0, 1].forEach((s) => { if (s || plug !== 'out') g.add(T.sheet(bw, L, tenjoTex('endo-under', 93, { boards: 1 }), s * (bw + gap), y0 - 0.0004, 0, { rx: HP, ink: false })); });
      if (plug !== 'out') g.add(asheet(0.064, 0.064, knotTex('below', 77, false), kx, y0 - 0.0008, kz, { rx: HP }));
      const lit = !!o.lit, glowC = 0xffe2a0;
      if (plug === 'attached') {
        g.add(fushiPlug(kx, y0, kz));
        g.add(torus(FUSHI_R - 0.001, 0.0011, lit ? lmat(glowC) : DARK, kx, y0 + th + 0.0002, kz, { rx: HP, arc: PI * 1.1, ts: 20, ink: false }));
      } else if (plug === 'in') {
        g.add(fushiPlug(kx, y0 + 0.0002, kz));
        g.add(torus(FUSHI_R - 0.0004, 0.0009, lit ? lmat(glowC) : DARK, kx, y0 + th + 0.0002, kz, { rx: HP, ts: 24, ink: false }));
      } else {
        // The removed plug is in the notebook inventory. Do not leave
        // another copy sitting on the plank.
        if(lit&&G.Play?.cur?.n===3){
          const below=bedside();
          const disk=new THREE.Mesh(new THREE.CircleGeometry(FUSHI_r,44),new THREE.MeshBasicMaterial({map:below}));
          // This board sits over the attic lining at y0 + .0095.
          // Keep the view just inside the opening, above the lining.
          disk.position.set(kx,y0+.0101,kz);disk.rotation.x=-HP;g.add(disk);
          g.addEventListener('added',function lookThrough(){
            g.removeEventListener('added',lookThrough);
            if(g.userData.spaceEntry||!g.userData.propDef)return;
            // The isolated copy shows the same opening at eye level.
            // Face the existing UVs toward the overhead inspection camera.
            const frame=new THREE.Mesh(new THREE.RingGeometry(.408,.437,72),T.mat(0x50351d));
            frame.rotation.x=-HP;frame.position.set(kx,.095,0);g.add(frame);
            disk.scale.setScalar(.408/FUSHI_r);
            disk.position.set(kx,.095,0);
          });
        }else g.add(bsheet(FUSHI_r * 1.8, FUSHI_r * 1.6, lit ? lmat(0xffe8b8) : DARK, kx, y0 + .0101, kz, { rx: -HP }));
      }
      if (lit) [[-bw / 2 - gap / 2, -0.4, 0.2], [bw / 2 + gap / 2, -0.1, 0.42]].forEach(([xx, a, b]) => g.add(glowBox(glowC, 0.0025, 0.002, b - a, xx, y0 + th * 0.5, (a + b) / 2)));
      return at(g, kx, y0 + th + 0.01, kz);
    },
  });
  R('fushi-sen', {
    name: '떼어 낸 옹이(마개)', room: '3·6 옹이구멍 지점', kind: 'hand', size: [0.07, 0.012, 0.069],
    desc: '원작 三 「可也大きな木の節で、半分以上まわりの板から離れて」 「一寸爪の先でこじさえすれば」, 六 「その跡の穴を塞ぐ」. 송진 어린 짙은 밤색 옹이: 위는 구름 모양 지름 약 2寸, 아래는 1寸 남짓으로 좁아지는 술잔형 마개(두께 1.2cm). 위쪽에 나이테와 송진 윤기, 옆에 손톱으로 비튼 자국. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(fushiPlug(0, 0, 0));
      g.add(B(0.006, 0.0015, 0.0012, 0x2a1a0c, 0.026, 0.009, 0.004, { ink: false, ry: 0.5 }));
      return g;
    },
  });

  // ---- 散歩 차림과 도구 ----
  function flashlight(lit) {
    const g = grp(), ni = K.nickel;
    const body = C(0.017, 0.017, 0.15, ni, -0.025, 0.024, 0, { rz: HP, seg: 20 });
    g.add(body);
    g.add(lathe([[0.017, 0], [0.019, 0.01], [0.024, 0.028], [0.024, 0.034]], ni, 0.05, 0.024, 0, { rz: -HP, seg: 22, t: 0.0015 }));
    g.add(torus(0.0225, 0.0022, ni, 0.085, 0.024, 0, { ry: HP, ts: 22 }));
    g.add(C(0.021, 0.021, 0.002, 0, 0.0865, 0.024, 0, { rz: HP, mat: lit ? lmat(0xfff2c0) : GLASS, ink: false, seg: 20 }));
    g.add(C(0.018, 0.018, 0.012, 0x7a7870, -0.106, 0.024, 0, { rz: HP, seg: 20 }));
    g.add(torus(0.007, 0.0015, ni, -0.114, 0.024, 0, { ts: 12 }));
    [0.0, 0.006, 0.012].forEach((dx) => g.add(torus(0.0172, 0.0008, 0x8a8a84, -0.085 + dx, 0.024, 0, { ry: HP, ts: 20, ink: false })));
    g.add(B(0.03, 0.002, 0.012, ni, 0.0, 0.0412, 0, { t: 0.001 }));
    g.add(B(0.009, 0.005, 0.008, 0x1a1816, lit ? 0.008 : -0.006, 0.0435, 0, { t: 0.001 }));
    if (lit) g.add(M(new THREE.ConeGeometry(0.16, 0.6, 16, 1, true), lmatT(0xfff1c0, 0.08), 0.39, 0.024, 0, { rz: HP, ink: false }));
    return g;
  }
  R('kaichu-dento', {
    name: '손전등', room: '2·3·6 천장 위 / 1 삼로의 방', kind: 'hand', size: [0.21, 0.049, 0.049],
    desc: '원작 三 「手にはピストルが……欲しくても、それもないので、懐中電燈を持つことにしました」, 六 「懐中電燈を点じて調べる」. 1920년대 원통형 손전등: 니켈 도금 놋쇠 몸통(지름 3.4cm, 길이 21cm, 단1 건전지 두 개), 나팔꼴 머리와 반사경·렌즈, 등의 미끄럼 스위치, 뒤 뚜껑의 끈 고리, 미끄럼 방지 홈. 상표 없음(고증 추정). 상태: o.lit(렌즈가 빛나고 빛 원뿔).',
    build: (o = {}) => flashlight(!!o.lit),
  });
  R('sarumata-himo', {
    name: '잠방이 끈(조준용 다림줄)', room: '3·6 옹이구멍 지점', kind: 'hand', size: [0.12, 0.004, 0.097],
    desc: '원작 四 「股引の下に穿いていた、猿股の紐を抜出して、それを節穴の上に垂直に垂らし、片目を紐にくっつけて、丁度銃の照準でも定める様に」, 六 「紐と穴と口とが、正しく一直線上にある」. 무명 납작끈(폭 약 6mm, 길이 약 90cm, 고증 추정)을 느슨하게 감아 둔 것. 상태: o.hang 이면 손끝에서 60cm 수직으로 늘어뜨린 다림줄(끝 매듭).',
    build: (o = {}) => {
      const g = grp(), c = 0xe6dfcf;
      if (o.hang) {
        g.add(tube([[0, 0.6, 0], [0.004, 0.62, 0.0], [0.0, 0.6, 0.004], [0.001, 0.4, 0], [0, 0.2, 0.001], [0, 0.012, 0]], 0.0022, c, { ts: 40, rs: 6, s: [1.4, 1, 0.6] }));
        g.add(T.ball(0.005, c, 0, 0.006, 0, { t: 0.001 }));
        return g;
      }
      const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * PI * 4.2, r = 0.05 - t * 0.022; pts.push([Math.cos(a) * r, 0.0028 + Math.sin(t * 9) * 0.0012, Math.sin(a) * r * 0.9]); }
      pts.push([0.02, 0.003, 0.05], [0.07, 0.003, 0.055]);
      g.add(tube(pts, 0.0022, c, { ts: 140, rs: 6, s: [1, 0.6, 1] }));
      return settle(g);
    },
  });

  const knitMat = (key, base, line) => tmat('knit-' + key, 128, 128, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    x.strokeStyle = line; x.lineWidth = 1.2;
    for (let j = 0; j < h; j += 6) for (let i = 0; i < w; i += 6) { x.beginPath(); x.moveTo(i, j); x.lineTo(i + 3, j + 5); x.lineTo(i + 6, j); x.stroke(); }  // 메리야스 코
    speck(x, w, h, 50, '#1a0e08', 1, 5, 0.05, 0.2);
  });
  function tabiShape() {        // 足袋 옆모습(발끝 +x, 발목 위)
    return shapeOf([[0.125, 0], [0.13, 0.025], [0.11, 0.05], [0.06, 0.066], [0.0, 0.08], [-0.06, 0.13], [-0.07, 0.165], [-0.115, 0.165], [-0.12, 0.08], [-0.125, 0.03], [-0.115, 0]]);
  }
  function tabi(x0, z0, ry, yb = 0) {
    const g = grp();
    g.add(ext(tabiShape(), 0.034, K.kon, 0, 0, 0, { rx: -HP, t: 0.002 }));
    g.add(ext(shapeOf([[0.125, 0], [0.13, 0.012], [-0.125, 0.012], [-0.125, 0]]), 0.0345, 0xd8d2c2, 0, -0.00025, 0.0, { rx: -HP, ink: false }));
    for (let i = 0; i < 4; i++) g.add(B(0.006, 0.0352, 0.016, K.brass, -0.121, 0.0176, -(0.07 + i * 0.024), { t: 0.0008 }));
    g.position.set(x0, yb, z0); g.rotation.y = ry;
    return g;
  }
  function gloveShape() {
    const s = new THREE.Shape(); s.moveTo(-0.045, 0); s.lineTo(0.045, 0); s.lineTo(0.048, 0.09);
    [[0.034, 0.17], [0.012, 0.185], [-0.01, 0.18], [-0.03, 0.16]].forEach(([fx, fy], i) => { const w2 = 0.009; s.lineTo(fx + w2, 0.095); s.lineTo(fx + w2, fy); s.quadraticCurveTo(fx, fy + 0.012, fx - w2, fy); s.lineTo(fx - w2, 0.095); void i; });
    s.lineTo(-0.045, 0.085); s.lineTo(-0.075, 0.12); s.quadraticCurveTo(-0.085, 0.13, -0.09, 0.118); s.lineTo(-0.05, 0.06); s.lineTo(-0.045, 0);
    return s;
  }
  function glove(x0, z0, ry, yb = 0, flip = 1) {
    const g = grp();
    g.add(ext(gloveShape(), 0.012, 0x4b3826, 0, 0, 0, { rx: -HP, t: 0.0015 }));
    if (flip < 0) g.children[0].rotation.z = PI;
    g.position.set(x0, yb, z0); g.rotation.y = ry;
    return g;
  }
  const KAI_BTN = (x0, y0, z0, s = 1) => {
    const sh = new THREE.Shape(); sh.absarc(0, 0, 0.00575 * s, 0, PI * 2, false);
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => { const hp = new THREE.Path(); hp.absarc(a * 0.0014 * s, b * 0.0014 * s, 0.00065 * s, 0, PI * 2, true); sh.holes.push(hp); });
    const m = M(new THREE.ExtrudeGeometry(sh, { depth: 0.0018 * s, bevelEnabled: true, bevelThickness: 0.0003 * s, bevelSize: 0.0003 * s, bevelSegments: 2, curveSegments: 18 }), T.mat(K.nacre), x0, y0, z0, { rx: -HP, t: 0.0005 });
    return m;
  };
  function shirtFolded(x0, z0, missing = true) {
    const g = grp(), km = knitMat('wool', '#4a3122', 'rgba(20,10,4,.45)');
    g.add(B(0.36, 0.05, 0.42, 0xffffff, 0, 0.025, 0, { mat: km, t: 0.003 }));
    g.add(B(0.2, 0.012, 0.05, K.woolD, 0, 0.056, -0.19, { t: 0.002 }));
    g.add(B(0.032, 0.006, 0.2, K.woolD, 0, 0.053, -0.08, { t: 0.0015 }));
    [0, 1, 2, 3].forEach((i) => { if (!(missing && i === 1)) g.add(KAI_BTN(0, 0.0575, -0.15 + i * 0.045)); });
    g.position.set(x0, 0, z0);
    return g;
  }
  R('sanpo-shitaku', {
    name: '‘천장 위의 산책’ 차림 한 벌', room: '1 삼로의 방(押入 위 칸) / 2·6 천장 위', kind: 'hand', size: [0.93, 0.089, 0.5],
    desc: '원작 三 「ピッタリ身についた、濃い茶色の毛織のシャツ、同じズボン下」 「足袋を穿き、手袋をはめ」 「懐中電燈を持つ」(검은 셔츠를 원했으나 없어 참았다). 개어 둔 짙은 갈색 모직 셔츠(앞단추 넷 중 둘째가 없다)와 같은 색 ズボン下, 紺 足袋 한 켤레(놋쇠 こはぜ 넷), 짙은 갈색 무명 장갑(색은 고증 추정), 손전등. 상태 없음.',
    build: () => {
      const g = grp(), km = knitMat('wool', '#4a3122', 'rgba(20,10,4,.45)');
      g.add(shirtFolded(-0.2, 0));
      g.add(B(0.22, 0.04, 0.42, 0xffffff, 0.1, 0.02, 0.0, { mat: km, t: 0.003 }));
      [-0.19, 0.19].forEach((zz) => g.add(B(0.222, 0.042, 0.03, K.woolD, 0.1, 0.021, zz, { t: 0.002 })));
      g.add(tabi(0.33, -0.12, 0.08)); g.add(tabi(0.34, -0.1, 0.12, 0.034));
      g.add(glove(0.32, 0.16, -HP + 0.2)); g.add(glove(0.35, 0.15, -HP + 0.3, 0.012, -1));
      const fl = flashlight(false); fl.position.set(0.1, 0.04, -0.1); fl.rotation.y = 0.4; g.add(fl);
      return settle(g);
    },
  });
  R('chairo-shatsu', {
    name: '짙은 갈색 모직 셔츠(둘째 단추 없음)', room: '9 삼로의 방 결말 / 2·6 천장 위', kind: 'hand', size: [0.99, 0.022, 0.67],
    desc: '원작 三 「濃い茶色の毛織のシャツ」, 六 「シャツのポケット」(독약 병과 끈을 늘 넣고 다님), 八 「ソラ、二番目の釦がとれているじゃないか」. 몸에 딱 붙는 메리야스 모직 속셔츠(긴소매, 앞트임 단추 넷 — 헨리넥, 고증 추정)를 펼쳐 놓은 것. 왼가슴에 덧댄 주머니, 고무뜨기 소맷부리와 밑단. 위에서 둘째 자개단추 자리는 단춧구멍만 남고 끊긴 실 두 가닥. 상태: o.button 이면 넷 다 달려 있다.',
    build: (o = {}) => {
      const g = grp(), km = knitMat('wool', '#4a3122', 'rgba(20,10,4,.45)'), th = 0.012;
      const body = shapeOf([[-0.25, 0.34], [-0.25, -0.18], [-0.19, -0.28], [-0.07, -0.33], [0.0, -0.29], [0.07, -0.33], [0.19, -0.28], [0.25, -0.18], [0.25, 0.34]]);
      g.add(ext(body, th, km, 0, th, 0, { rx: HP, t: 0.0025, edges: false }));
      [-1, 1].forEach((s) => {
        const sl = B(0.14, 0.011, 0.56, 0xffffff, s * 0.335, 0.0055 + 0.001, 0.02, { mat: km, t: 0.002, ry: s * 0.32 }); g.add(sl);
        g.add(B(0.14, 0.012, 0.06, K.woolD, s * (0.335 + Math.sin(0.32) * 0.27), 0.007, 0.02 + Math.cos(0.32) * 0.27, { t: 0.0015, ry: s * 0.32 }));
      });
      g.add(B(0.5, 0.013, 0.06, K.woolD, 0, 0.0065, 0.31, { t: 0.0015 }));
      g.add(tube([[-0.075, th + 0.004, -0.3], [-0.04, th + 0.004, -0.27], [0, th + 0.004, -0.26], [0.04, th + 0.004, -0.27], [0.075, th + 0.004, -0.3]], 0.006, K.woolD, { ts: 16, rs: 6 }));
      g.add(B(0.034, 0.004, 0.2, K.woolD, 0, th + 0.002, -0.17, { t: 0.001 }));
      g.add(B(0.11, 0.004, 0.12, K.woolD, 0.12, th + 0.002, -0.12, { t: 0.001 }));
      g.add(B(0.11, 0.006, 0.012, 0x2f1f14, 0.12, th + 0.004, -0.175, { t: 0.001 }));
      [0, 1, 2, 3].forEach((i) => {
        const zz = -0.23 + i * 0.045;
        g.add(B(0.012, 0.0005, 0.0025, 0x1a0e08, 0, th + 0.0043, zz, { ink: false }));
        if (i === 1 && !o.button) {
          g.add(rod([0.0005, th + 0.0045, zz - 0.001], [0.006, th + 0.007, zz + 0.004], 0.0003, 0xd8d0c0, { ink: false, seg: 4 }));
          g.add(rod([-0.0005, th + 0.0045, zz + 0.001], [-0.004, th + 0.006, zz - 0.005], 0.0003, 0xd8d0c0, { ink: false, seg: 4 }));
        } else g.add(KAI_BTN(0, th + 0.0055, zz));
      });
      return settle(g);
    },
  });
  R('kai-botan', {
    name: '작은 자개단추', room: '9 삼로의 방 결말', kind: 'hand', size: [0.012, 0.002, 0.012],
    desc: '원작 八 「手には小さな貝釦を持って」 「これは僕が釦屋へ行って仕入れて来たのだよ」. 明智가 단추 가게에서 사 온, 삼로 셔츠와 같은 꼴의 흰 자개 셔츠 단추: 지름 11.5mm, 두께 2mm, 구멍 넷, 가장자리 테와 무지갯빛 자개 결. 실이 꿰인 적 없는 새것이라 구멍이 깨끗하다(돋보기 단서: 셔츠의 다른 단추들은 실이 감겨 있다). 상태 없음.',
    build: () => {
      const g = grp();
      g.add(KAI_BTN(0, 0.0012, 0));
      g.add(asheet(0.011, 0.011, tex('nacre', 64, 64, (x, w, h) => {
        x.clearRect(0, 0, w, h);
        const gr = x.createRadialGradient(26, 24, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,.75)'); gr.addColorStop(0.45, 'rgba(230,210,226,.55)'); gr.addColorStop(0.8, 'rgba(200,226,220,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = gr; x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fill();
        x.fillStyle = 'rgba(0,0,0,1)'; [[23, 23], [41, 23], [23, 41], [41, 41]].forEach(([a, b]) => { x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); });
        x.globalCompositeOperation = 'source-over';
      }), 0, 0.0034, 0, { rx: -HP }));
      return settle(g);
    },
  });

  // ======================================================================
  // 삼로의 방 — 座机·本箱·火鉢·이불·行李와 손 소품
  // ======================================================================
  function book(w, th, d, cover, o = {}) {        // 누운 책: 표지 상자 + 책장 덩어리(앞·옆) + 표지 글자
    const g = grp();
    g.add(B(w, th, d, cover, 0, th / 2, 0, { t: 0.0015 }));
    g.add(B(w - 0.006, th - 0.004, d - 0.004, 0xe8e0c8, 0.004, th / 2, 0, { t: 0.001, edges: false }));
    g.add(B(0.006, th, d, cover, -w / 2 + 0.003, th / 2, 0, { t: 0.001 }));
    if (o.title) g.add(flat(w * 0.92, d * 0.92, o.title, 0.0, th + 0.0006, 0));
    return g;
  }
  const coverTex = (key, bg, fg, lines, o = {}) => tex('cover-' + key, 160, 224, (x, w, h) => {
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    speck(x, w, h, 120, 'rgba(0,0,0,.6)', 1.2, key.length + 2, 0.05, 0.18);
    x.strokeStyle = fg; x.lineWidth = 2; x.strokeRect(10, 10, w - 20, h - 20);
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (o.en) { x.font = `bold 15px ${FE}`; lines.forEach((s, i) => x.fillText(s, w / 2, 70 + i * 24)); }
    else { const fs = o.fs || 24; x.font = `bold ${fs}px ${FM}`; lines.forEach((s, i) => vt(x, s, w / 2 + (lines.length - 1) * 14 - i * 28, o.top || 40, fs, 1.08)); }
    if (o.sub) { x.font = `11px ${FM}`; x.fillText(o.sub, w / 2, h - 26); }
  });
  R('zakue-saburo', {
    name: '사부로의 앉은뱅이책상', room: '1·5·9 삼로의 방', kind: 'floor', size: [0.9, 0.38, 0.45],
    desc: '원작 五 「窓には隙間なくカーテンを引き、入口の戸には締りをして置いて机の前に坐ると」 「瓶を机の上に置いて、側に、用意の砂糖や清水を並べ」. 다다미에 앉아 쓰는 값싼 杉 座机(천판 0.9×0.45m, 높이 33cm, 판다리와 아래 가로대, 오른쪽 서랍에 놋쇠 鐶). 위에 잉크병·펜, 책 두 권, 흰 바탕 푸른 띠 사기 재떨이. 상태: o.prep 이면 조제의 밤 — 펼친 설탕 종이봉지, 맑은 물 담은 コップ, 성냥갑과 성냥개비(약병은 따로 놓는 손 소품 morphine-bin, 이 책상의 itemAt). 용량·방법은 보여 주지 않는다.',
    build: (o = {}) => {
      const g = grp(), top = 0.33, wm = grainMat('desk-sugi', '#c9a06c', '#8f6a42', { n: 24, seed: 101 });
      g.add(B(0.9, 0.025, 0.45, 0xffffff, 0, top - 0.0125, 0, { mat: wm }));
      [-1, 1].forEach((s) => { g.add(B(0.025, top - 0.025, 0.42, 0xffffff, s * 0.42, (top - 0.025) / 2, 0, { mat: wm })); g.add(B(0.05, 0.03, 0.44, K.sugiD, s * 0.42, 0.015, 0)); });
      g.add(B(0.815, 0.04, 0.02, K.sugiD, 0, 0.06, -0.18));
      g.add(B(0.4, 0.075, 0.4, 0xffffff, 0.2, top - 0.025 - 0.0375, -0.01, { mat: wm }));
      g.add(B(0.38, 0.06, 0.012, K.sugi, 0.2, top - 0.0625, 0.196, { t: 0.002 }));
      g.add(torus(0.014, 0.0025, K.brass, 0.2, top - 0.07, 0.205, { arc: PI, rz: PI, ts: 12 }));
      g.add(B(0.05, 0.035, 0.05, 0, 0.32, top + 0.0175, -0.14, { mat: gmat(0x3a4a50, 0.6), t: 0.002 }));
      g.add(C(0.012, 0.012, 0.012, 0x1a1a1a, 0.32, top + 0.041, -0.14, { seg: 10 }));
      g.add(rod([0.23, top + 0.006, -0.16], [0.36, top + 0.006, -0.08], 0.0035, 0x3a2a1a));
      const b1 = book(0.15, 0.025, 0.22, 0x2f3a2a); b1.position.set(-0.3, top, -0.08); b1.rotation.y = 0.08; g.add(b1);
      const b2 = book(0.13, 0.02, 0.19, 0x5a2a22); b2.position.set(-0.3, top + 0.025, -0.08); b2.rotation.y = -0.1; g.add(b2);
      g.add(lathe([[0, 0], [0.05, 0], [0.055, 0.012], [0.05, 0.022], [0.04, 0.016], [0, 0.016]], K.porcelain, 0.33, top, 0.12, { seg: 22, t: 0.002 }));
      g.add(torus(0.051, 0.0025, 0x2e4a7a, 0.33, top + 0.019, 0.12, { rx: HP, ts: 22, ink: false }));
      if (o.prep) {
        g.add(B(0.12, 0.002, 0.09, K.paper, 0.05, top + 0.001, 0.1, { t: 0.0008, ry: 0.2 }));
        g.add(M(new THREE.ConeGeometry(0.03, 0.018, 12), 0xf7f5ee, 0.05, top + 0.011, 0.1, { t: 0.001 }));
        g.add(lathe([[0, 0], [0.028, 0], [0.032, 0.09], [0.03, 0.09], [0.026, 0.004], [0, 0.004]], 0, -0.1, top, 0.13, { mat: GLASS, ink: false, seg: 20 }));
        g.add(C(0.0255, 0.0275, 0.06, 0, -0.1, top + 0.034, 0.13, { mat: gmat(0xbfd8dc, 0.35), ink: false }));
        const mb = matchboxMesh(true); mb.position.set(-0.22, top, 0.14); mb.rotation.y = 0.3; g.add(mb);
        [[0.0, 0.15, 0.4], [-0.02, 0.17, 1.2]].forEach(([x0, z0, a]) => { g.add(rod([x0 - Math.cos(a) * 0.024, top + 0.0015, z0 - Math.sin(a) * 0.024], [x0 + Math.cos(a) * 0.024, top + 0.0015, z0 + Math.sin(a) * 0.024], 0.0012, 0xd8b98a, { ink: false, seg: 5 })); g.add(T.ball(0.0022, 0x7a1e18, x0 + Math.cos(a) * 0.025, top + 0.0018, z0 + Math.sin(a) * 0.025, { ink: false })); });
      }
      return at(g, -0.05, top + 0.005, 0.02);
    },
  });

  const spinesTex = (key, seed, titles, pal, sorted) => tex('spines-' + key, 512, 160, (x, w, h) => {
    const r = rng(seed); x.fillStyle = '#16110d'; x.fillRect(0, 0, w, h);
    let px = 4, k = 0;
    while (px < w - 8) {
      const bw = 26 + Math.floor(r() * 22), bh = sorted ? h * (0.98 - (px / w) * 0.28) : h * (0.72 + r() * 0.26), c = pal[Math.floor(r() * pal.length)];
      x.fillStyle = c; x.fillRect(px, h - bh, bw - 2, bh);
      x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(px + bw - 5, h - bh, 3, bh);
      x.fillStyle = 'rgba(210,180,110,.85)'; x.fillRect(px + 2, h - bh + 6, bw - 6, 2); x.fillRect(px + 2, h - 10, bw - 6, 2);
      const t = titles[k++ % titles.length];
      if (t) { x.fillStyle = 'rgba(236,226,196,.95)'; x.textAlign = 'center'; x.textBaseline = 'middle'; const fs = Math.min(15, bw - 10); x.font = `bold ${fs}px ${/[A-Z]/.test(t) ? FE : FM}`; if (/[A-Z]/.test(t)) { x.save(); x.translate(px + bw / 2 - 1, h - bh / 2); x.rotate(HP); x.fillText(t, 0, 0); x.restore(); } else vt(x, t, px + bw / 2 - 1, h - bh + 18, fs, 1.05); }
      px += bw + (r() > 0.8 ? 6 : 0);
    }
  });
  function bookcase(o) {          // 杉 本箱(문 없음, 칸 셋)
    const g = grp(), W = o.w, H = o.h, D = o.d, t = 0.018, wm = grainMat(o.wood || 'case-sugi', o.base || '#c39a68', '#8f6a42', { n: 18, seed: 111 });
    [-1, 1].forEach((s) => g.add(B(t, H, D, 0xffffff, s * (W / 2 - t / 2), H / 2, 0, { mat: wm })));
    g.add(B(W, t, D, 0xffffff, 0, H - t / 2, 0, { mat: wm }));
    g.add(B(W - 2 * t, 0.05, D - 0.02, K.sugiD, 0, 0.025, 0.01));
    g.add(B(W - 2 * t, H - 0.05, 0.006, 0x5a4028, 0, H / 2 + 0.025, -D / 2 + 0.003, { edges: false }));
    const nShelf = o.rows.length, ih = (H - 0.05 - t) / nShelf;
    o.rows.forEach((row, i) => {
      const y0 = 0.05 + i * ih;
      if (i > 0) g.add(B(W - 2 * t, t, D - 0.01, 0xffffff, 0, y0, 0.005, { mat: wm }));
      const bh = ih - t - 0.02;
      g.add(B(W - 2 * t - 0.01, bh, D - 0.06, 0x2a2420, 0, y0 + t / 2 + bh / 2, -0.01, { edges: false }));
      g.add(S(W - 2 * t - 0.01, bh, spinesTex(row.key, row.seed, row.titles, row.pal, row.sorted), 0, y0 + t / 2 + bh / 2, D / 2 - 0.038));
    });
    if (o.glass) {                    // 미닫이 유리문 두 짝
      const gw = (W - 2 * t) / 2 + 0.01;
      [-1, 1].forEach((s, i) => {
        const zz = D / 2 - 0.012 + i * 0.012, x0 = s * (gw / 2 - 0.005);
        g.add(B(gw, H - 0.05 - t - 0.01, 0.004, 0, x0, (H - t + 0.05) / 2, zz, { mat: GLASS, ink: false, shadow: false }));
        [[gw, 0.02, 0, H - t - 0.015], [gw, 0.02, 0, 0.06]].forEach(([w2, h2, xx, yy]) => g.add(B(w2, h2, 0.012, K.urushi, x0 + xx, yy, zz, { t: 0.0015 })));
        [-1, 1].forEach((q) => g.add(B(0.018, H - 0.05 - t, 0.012, K.urushi, x0 + q * (gw / 2 - 0.009), (H - t + 0.05) / 2, zz, { t: 0.0015 })));
      });
    }
    return g;
  }
  R('honbako-saburo', {
    name: '사부로의 책장(범죄서와 탐정소설)', room: '1·5·9 삼로의 방', kind: 'floor', size: [0.6, 0.9, 0.27],
    desc: '원작 一 「ポオだとかホフマンだとか、或はガボリオだとかボアゴベだとか、その外色々な探偵小説」 「娯楽百科全書という様な本」, 五 「以前に薬物学の書物を読んで」. 문 없는 값싼 杉 本箱(0.6×0.9×0.27m, 칸 셋). 책등 글자: 「ポオ」「ホフマン」「ガボリオ」「ボアゴベ」 번역 탐정소설, 「犯罪學」 「藥物學」 「娯楽百科全書」, 영어 원서 몇 권(책 제목은 게임 창작). 상태 없음.',
    build: () => bookcase({ w: 0.6, h: 0.9, d: 0.27, rows: [
      { key: 'sab0', seed: 3, titles: ['오락백과전서', '', '범죄학', '약물학', ''], pal: ['#2a3a5a', '#4a2a22', '#3a3a2a', '#5a4a30'] },
      { key: 'sab1', seed: 5, titles: ['포', '호프만', '가보리오', '보아고베', '', '가보리오'], pal: ['#5a2a22', '#2f3a2a', '#6b5a3a', '#2a2a32', '#7a3a2a'] },
      { key: 'sab2', seed: 9, titles: ['POE', 'GABORIAU', '', 'MURDER', ''], pal: ['#3a2a1a', '#2a3020', '#4a3a2a', '#1e2a3a'] },
    ] }),
  });

  R('hibachi', {
    name: '오동나무 둥근 화로와 쇠주전자', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'floor', size: [0.36, 0.5, 0.36],
    desc: '하숙방에 딸린 桐 둥근 火鉢(지름 36cm, 높이 27cm, 안에 구리 속통), 재 위에 무쇠 五徳과 鉄瓶, 꽂아 둔 火箸 한 벌. 원작 三의 엿보기 시점 「本箱、机、箪笥、火鉢などは、その上方の面丈けが」. 봄이라 숯불은 약하다(고증 추정). 상태: o.lit(붉은 숯), o.kettle=false(鉄瓶 없음).',
    build: (o = {}) => {
      const g = grp(), wm = grainMat('kiri', '#d6c09a', '#a88c62', { vert: true, n: 30, seed: 121, w: 256, h: 128 });
      g.add(lathe([[0, 0], [0.165, 0], [0.18, 0.02], [0.178, 0.25], [0.17, 0.27], [0.145, 0.27], [0.14, 0.25], [0.138, 0.2], [0, 0.2]], 0, 0, 0, 0, { mat: wm, seg: 28, t: 0.004 }));
      g.add(torus(0.142, 0.006, K.copper, 0, 0.262, 0, { rx: HP, ts: 28 }));
      g.add(C(0.138, 0.138, 0.004, 0xb8b2a6, 0, 0.22, 0, { seg: 26, edges: false }));
      g.add(torus(0.075, 0.005, K.iron, 0, 0.27, 0, { rx: HP, ts: 20 }));
      [0, 2.1, 4.2].forEach((a) => g.add(rod([Math.cos(a) * 0.075, 0.27, Math.sin(a) * 0.075], [Math.cos(a) * 0.06, 0.222, Math.sin(a) * 0.06], 0.005, K.iron)));
      [[0.05, 0.03], [-0.04, 0.06], [0.0, -0.06], [-0.07, -0.03]].forEach(([x0, z0], i) => g.add(o.lit ? glowBox(i % 2 ? 0xd2542a : 0xe8702e, 0.04, 0.025, 0.035, x0, 0.232, z0) : B(0.04, 0.025, 0.035, 0x2a2522, x0, 0.232, z0, { t: 0.002 })));
      if (o.kettle !== false) {
        g.add(lathe([[0, 0], [0.06, 0.004], [0.095, 0.04], [0.1, 0.075], [0.085, 0.115], [0.05, 0.13], [0.035, 0.135], [0, 0.135]], 0x2a2724, 0, 0.275, 0, { seg: 20, t: 0.003 }));
        g.add(rod([0.085, 0.335, 0], [0.135, 0.37, 0], 0.011, 0x2a2724, { r2: 0.006 }));
        g.add(torus(0.075, 0.006, 0x2a2724, 0, 0.415, 0, { arc: PI, ts: 14 }));
        g.add(C(0.04, 0.04, 0.012, 0x2a2724, 0, 0.415, 0, { seg: 16 }));
        g.add(T.ball(0.012, 0x2a2724, 0, 0.428, 0, { t: 0.002 }));
      }
      g.add(rod([0.11, 0.22, -0.06], [0.13, 0.49, -0.1], 0.0035, K.nickel));
      g.add(rod([0.12, 0.22, -0.05], [0.145, 0.49, -0.085], 0.0035, K.nickel));
      return g;
    },
  });

  const meisenTex = (k, a, b, c) => tex('meisen-' + k, 128, 128, (x, w, h) => {
    x.fillStyle = a; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? b : c; x.fillRect(i * 16 + 2, 0, 9, h); }
    x.fillStyle = 'rgba(0,0,0,.08)'; for (let j = 0; j < h; j += 4) x.fillRect(0, j, w, 1);
  });
  R('zabuton', {
    name: '방석', room: '1·5·9 삼로의 방 / 4·8 遠藤의 방', kind: 'floor', size: [0.56, 0.077, 0.6],
    desc: '무명 縞 겉감의 하숙집 방석(55×59cm, 솜 두께 7cm), 네 귀 술과 가운데 실매듭. 고증 추정. 상태: o.endo 면 遠藤의 남색 銘仙 방석.',
    build: (o = {}) => {
      const g = grp(), a = o.endo ? '#2e3448' : '#5a3a30';
      g.add(ext(roundRect(0.55, 0.59, 0.05), 0.07, o.endo ? 0x2e3448 : 0x5a3a30, 0, 0, 0, { rx: -HP, t: 0.004, edges: false }));
      g.add(flat(0.52, 0.56, meisenTex(o.endo ? 'endo' : 'sab', a, o.endo ? '#3e4a62' : '#7a4e3c', o.endo ? '#22283a' : '#3a3448'), 0, 0.0708, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(T.ball(0.012, 0x7a2a22, sx * 0.27, 0.04, sz * 0.29, { t: 0.002 }))));
      g.add(torus(0.012, 0.004, 0x2a2420, 0, 0.073, 0, { rx: HP, ts: 12 }));
      return g;
    },
  });

  R('futon-kasane', {
    name: '이불 넉 장을 쌓은 ‘배 안의 침대’', room: '1 삼로의 방(押入 위 칸)', kind: 'floor', size: [1.63, 0.43, 0.78],
    desc: '원작 二 「始終棚の上に寝台の様に蒲団を重ねて置いて」 「四枚の蒲団を積み重ね、その上にフワリと寝転んで、目の上二尺ばかりの所に迫っている天井」 「何となく船の中の寝台に似て」. 紺 絣와 茶 縞 무명 이불 넉 장(押入 선반 폭에 맞춰 세로로 접은 1.62×0.76m, 한 장 7.5cm)과 括り枕. 押入 中段 윗면(0.9m)에 올린다. 상태: o.mode=\'folded\' 면 보통 때처럼 세 겹으로 개어 쌓은 이불 셋.',
    build: (o = {}) => {
      const g = grp();
      if (o.mode === 'folded') {
        [[K.futonKon, 'kasuri', 0.16], [K.futonCha, 'shima', 0.15], [K.futonKon, 'kasuri', 0.14]].forEach(([c, kd, th], i) => g.add(futonSlab(0.96, 0.66, th, 'fold' + i, c, kd === 'kasuri' ? 'rgba(230,230,240,.6)' : 'rgba(220,200,160,.5)', kd, 0, [0, 0.16, 0.31][i], 0, (i - 1) * 0.02)));
        return settle(g);
      }
      for (let i = 0; i < 4; i++) g.add(futonSlab(1.62, 0.76, 0.075, 'bed' + i, i % 2 ? K.futonCha : K.futonKon, i % 2 ? 'rgba(220,200,160,.5)' : 'rgba(230,230,240,.6)', i % 2 ? 'shima' : 'kasuri', 0, i * 0.075, 0, (i - 1.5) * 0.008));
      g.add(makura(0.58, 0.3, 0, HP));
      return settle(g);
    },
  });

  function foldedCloth(L, th, W, c, tx, x0, y0, z0, ry = 0) {
    const g = grp();
    g.add(B(L, th, W, c, 0, th / 2, 0, { t: 0.002 }));
    if (tx) g.add(flat(L - 0.01, W - 0.01, tx, 0, th + 0.0006, 0));
    g.add(B(L + 0.002, th * 0.35, 0.012, c, 0, th * 0.5, W / 2 - 0.004, { t: 0.001 }));
    g.position.set(x0, y0, z0); g.rotation.y = ry;
    return g;
  }
  const yagasuriTex = () => tex('yagasuri', 128, 128, (x, w, h) => {      // 女物 銘仙 矢絣
    x.fillStyle = '#6a2a46'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      x.fillStyle = (i + j) % 2 ? '#e8d8e0' : '#3a1a2e';
      x.beginPath(); const cx = i * 32 + 16, cy = j * 32; x.moveTo(cx - 14, cy); x.lineTo(cx, cy + 10); x.lineTo(cx + 14, cy); x.lineTo(cx + 14, cy + 22); x.lineTo(cx, cy + 32); x.lineTo(cx - 14, cy + 22); x.fill();
    }
  });
  function katsura(x0, y0, z0, ry = 0) {        // 耳隠し 여자 가발(1920년대 유행 머리)
    const g = grp(), hc = 0x161413, sh = { t: 0.003 };
    g.add(M(new THREE.SphereGeometry(0.1, 20, 14, 0, PI * 2, 0, PI * 0.62), dmat(hc), 0, 0.03, 0, Object.assign({ s: [1, 0.85, 1.12] }, sh)));
    [-1, 1].forEach((s) => g.add(M(new THREE.SphereGeometry(0.055, 14, 10), hc, s * 0.085, 0.035, 0.01, Object.assign({ s: [0.7, 1, 1.1] }, sh))));
    g.add(M(new THREE.SphereGeometry(0.05, 14, 10), hc, 0, 0.06, -0.1, Object.assign({ s: [1.3, 0.9, 0.8] }, sh)));
    [[-0.06, 0.11, 0.02], [0.05, 0.1, -0.03]].forEach(([a, b, c]) => g.add(tube([[a, b, c], [a + 0.02, b - 0.03, c + 0.06], [a + 0.035, b - 0.07, c + 0.09]], 0.004, 0x2a2622, { ts: 10, rs: 5 })));
    g.add(rod([0.03, 0.09, -0.12], [0.1, 0.12, -0.13], 0.0018, 0xc9b98a)); g.add(T.ball(0.007, 0xb3323a, 0.1, 0.12, -0.13, { t: 0.001 }));
    g.position.set(x0, y0, z0); g.rotation.y = ry;
    return g;
  }
  R('josou-dougu', {
    name: '여장 도구(가발·여자 헌 옷·외투)', room: '1 삼로의 방(押入 아래 칸 行李 안) / 0 프롤로그', kind: 'hand', size: [0.46, 0.28, 0.36],
    desc: '원작 一 「着物や時計などを売り飛ばして金を作り、高価な鬘だとか、女の古着だとかを買い集め」 「頭の上からすっぽりと外套を被って、夜更けに下宿屋の入口を出る」. 개어 둔 짙은 회색 모직 외투, 그 위에 자주 바탕 矢絣 銘仙 女物 헌 옷, 맨 위에 1920년대 「耳隠し」 머리 모양의 비싼 가발(비녀 하나). 무늬와 머리 모양은 고증 추정. 삼로가 하숙을 옮길 때마다 行李에 넣어 다닌 것으로 둔다(게임 배치). 상태 없음.',
    build: () => {
      const g = grp();
      g.add(foldedCloth(0.46, 0.07, 0.36, 0x3a3a3c, null, 0, 0, 0));
      g.add(foldedCloth(0.4, 0.05, 0.3, 0x6a2a46, yagasuriTex(), 0.01, 0.07, 0.01, 0.05));
      g.add(katsura(0.02, 0.12 + 0.03, 0.0, 0.3));
      return settle(g);
    },
  });

  const QUOTE = 'MURDER CANNOT BE HID LONG, A MAN\'S SON MAY, BUT AT THE LENGTH TRUTH WILL OUT.';
  const pageTex = () => tex('quote-page', 256, 180, (x, w, h) => {
    x.fillStyle = '#ece4cf'; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(160,120,60,.08)'; x.fillRect(w / 2 - 6, 0, 12, h);
    x.fillStyle = 'rgba(40,36,30,.55)';
    for (let side = 0; side < 2; side++) for (let i = 0; i < 18; i++) {
      if (side === 1 && i >= 6 && i <= 10) continue;
      const x0 = side ? w / 2 + 12 : 12, len = (w / 2 - 26) * (0.7 + ((i * 7) % 5) * 0.06);
      x.fillRect(x0, 14 + i * 8.6, len, 2.2);
    }
    x.fillStyle = '#231e18'; x.font = `bold 7px ${FE}`; x.textAlign = 'center';
    ['MURDER CANNOT BE HID LONG,', 'A MAN\'S SON MAY, BUT AT THE', 'LENGTH TRUTH WILL OUT.'].forEach((s, i) => x.fillText(s, w * 0.75, 70 + i * 10));
    x.strokeStyle = 'rgba(176,52,40,.8)'; x.lineWidth = 1; x.beginPath(); x.moveTo(w / 2 + 16, 101); x.lineTo(w - 16, 101); x.stroke();
    x.fillStyle = 'rgba(40,36,30,.7)'; x.font = `6px ${FE}`; x.fillText('— 128 —', w * 0.25, h - 6); x.fillText('— 129 —', w * 0.75, h - 6);
  });
  R('hanzai-sho', {
    name: '범죄서 더미와 펼친 책(셰익스피어 문구)', room: '1·5 삼로의 방', kind: 'hand', size: [0.48, 0.081, 0.29],
    desc: '원작 一 범죄서·탐정소설 탐독, 五 「MURDER CANNOT BE HID LONG, A MAN\'S SON MAY, BUT AT THE LENGTH TRUTH WILL OUT.」 — 조제 중 떠오른, 「誰かの引用で覚えていた」 셰익스피어 문구. 표지 「ボアゴベ」「ガボリオ」「藥物學」 세 권과, 그 문구에 붉은 연필 밑줄이 그어진 영어 범죄 실화집을 펼쳐 둔 것(문구가 실린 책은 게임 창작). 상태 없음.',
    build: () => {
      const g = grp();
      [[0.15, 0.03, 0.22, 0x4a3a2a, coverTex('boa', '#4a3a2a', '#d8c08a', ['보아고베'], { sub: '탐정소설' })], [0.14, 0.028, 0.2, 0x5a2a22, coverTex('gab', '#5a2a22', '#d8c08a', ['가보리오'], { sub: '탐정소설' })], [0.13, 0.022, 0.19, 0x2f3a2a, coverTex('yak', '#2f3a2a', '#d8c08a', ['약물학'])]].reduce((y, [w, th, d, c, t], i) => {
        const b = book(w, th, d, c, { title: t }); b.position.set(-0.13, y, -0.02); b.rotation.y = (i - 1) * 0.09; g.add(b); return y + th;
      }, 0);
      const ob = grp(), pw = 0.13, pd = 0.19;
      ob.add(B(pw * 2 + 0.01, 0.004, pd + 0.008, 0x2a2a32, 0, 0.002, 0, { t: 0.001 }));
      [-1, 1].forEach((s) => ob.add(B(pw, 0.012, pd, 0xe8e0c8, s * pw / 2, 0.004 + 0.006, 0, { t: 0.001, rz: -s * 0.05 })));
      ob.add(flat(pw * 2, pd, pageTex(), 0, 0.0175, 0));
      ob.position.set(0.12, 0, 0.04); ob.rotation.y = -0.12; g.add(ob);
      g.add(rod([0.05, 0.02, 0.12], [0.2, 0.02, 0.15], 0.003, 0xb3322a));
      return settle(g);
    },
  });
  R('goraku-hyakka', {
    name: '오락 백과전서', room: '1 삼로의 방 / 0 프롤로그', kind: 'hand', size: [0.16, 0.053, 0.22],
    desc: '원작 一 「遊戯という遊戯は一つ残らず、娯楽百科全書という様な本まで買込んで」 — 카루타·당구·테니스·수영·등산·바둑·장기·도박까지 다 해 보고 질린 권태의 상징. 菊判(15×22cm) 두꺼운 천 장정, 남색 표지에 금박 세로 제목 「娯楽百科全書」, 모서리가 닳았다(장정은 고증 추정). 상태 없음.',
    build: () => {
      const g = book(0.155, 0.052, 0.222, 0x22304a, { title: coverTex('goraku', '#22304a', '#d8bf7a', ['오락백과전서'], { fs: 20, top: 28 }) });
      [[-1, -1], [1, -1]].forEach(([a, b]) => g.add(B(0.012, 0.053, 0.012, 0x6a6a72, a * 0.072, 0.0265, b * 0.105, { t: 0.001 })));
      return g;
    },
  });

  // ---- 담배·성냥·이쑤시개 ----
  const shikishimaTex = () => tex('shikishima', 180, 200, (x, w, h) => {
    x.fillStyle = '#efe9da'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#a8322c'; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); x.strokeStyle = '#b8963a'; x.lineWidth = 2; x.strokeRect(14, 14, w - 28, h - 28);
    x.strokeStyle = '#5a3a2a'; x.lineWidth = 3; x.beginPath(); x.moveTo(26, 170); x.bezierCurveTo(60, 120, 80, 90, 130, 46); x.stroke();     // 山桜 가지
    [[60, 120], [86, 92], [110, 66], [128, 48], [74, 140], [100, 110]].forEach(([a, b], i) => {
      for (let k = 0; k < 5; k++) { const t = (k / 5) * PI * 2 + i; x.fillStyle = i % 2 ? '#f4d8dc' : '#ffffff'; x.beginPath(); x.ellipse(a + Math.cos(t) * 5, b + Math.sin(t) * 5, 4.5, 3, t, 0, 7); x.fill(); }
      x.fillStyle = '#c0444a'; x.beginPath(); x.arc(a, b, 2, 0, 7); x.fill();
    });
    x.fillStyle = '#1d1a17'; x.font = `bold 30px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; vt(x, '시키시마', 148, 62, 30, 1.1);   // 넉 자가 갑 안에 들게(12-03)
    x.fillStyle = '#a8322c'; x.font = `10px ${FM}`; x.fillText('20개비', 46, 30);
    x.fillStyle = '#5a4a3a'; x.font = `8px ${FM}`; x.fillText('대일본제국 정부 전매국', w / 2, h - 22);
  });
  function cigBox(W, T0, L, topTex, o = {}) {
    const g = grp(), sideC = o.side || 0xe7dfcc;
    g.add(B(W, T0, L, sideC, 0, T0 / 2, 0, { t: 0.0008 }));
    g.add(flat(W - 0.001, L - 0.001, topTex, 0, T0 + 0.0004, 0));
    if (o.open) {                       // 속갑을 앞으로 빼 담배 끝을 보인다
      const n = o.count == null ? 17 : o.count, cols = Math.round(W / 0.0082);
      g.add(B(W - 0.004, T0 - 0.003, 0.03, 0xf2ede0, 0, T0 / 2, L / 2 + 0.012, { t: 0.0006 }));
      for (let i = 0; i < Math.min(n, cols * 2); i++) {
        const cx = -W / 2 + 0.0045 + (i % cols) * 0.0082, cy = (i < cols ? 0.0045 : 0.0125) * (T0 / 0.018);
        g.add(C(0.0038, 0.0038, 0.022, o.mouth ? 0xf6f3ea : 0xe9e4d6, cx, cy, L / 2 + 0.017, { rx: HP, seg: 10, t: 0.0004 }));
        if (o.mouth) g.add(M(new THREE.CircleGeometry(0.0026, 10), DARK, cx, cy, L / 2 + 0.0282, { ink: false }));
        else g.add(M(new THREE.CircleGeometry(0.0034, 10), T.mat(0x8a5a2a), cx, cy, L / 2 + 0.0281, { ink: false }));
      }
    }
    return g;
  }
  R('shikishima', {
    name: '시키시마 한 갑', room: '7·9 삼로의 방(책상 위)', kind: 'hand', size: [0.082, 0.018, 0.12],
    desc: '원작 七 「ここにある敷島を買ったのが、たしか日曜日だったから、もうまる三日の間、一本も吸わない」. 口付 궐련 敷島 20本入 종이갑(8.2×9×1.8cm): 흰 바탕에 붉은 테, 山桜 가지, 세로 「敷島」, 「二十本入」 「大日本帝國政府專賣局」(도안은 고증 추정). 일요일 낮에 몇 대 피우고 그날 밤 이후 손대지 않은 갑 — 속갑을 조금 빼 하얀 물부리 끝이 보인다. 상태: o.open=false 면 닫힌 갑, o.count(남은 개비, 기본 17).',
    build: (o = {}) => settle(cigBox(0.082, 0.018, 0.09, shikishimaTex(), { open: o.open !== false, count: o.count, mouth: true })),
  });
  const airshipTex = () => tex('airship', 160, 200, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5f86a8'); gr.addColorStop(1, '#c8d6dc'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#e8e0c8'; x.lineWidth = 4; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = '#d8d2c2'; x.beginPath(); x.ellipse(w / 2, 92, 58, 16, -0.08, 0, 7); x.fill();      // 飛行船
    x.strokeStyle = 'rgba(90,90,90,.6)'; x.lineWidth = 1; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(w / 2 + i * 14, 78); x.lineTo(w / 2 + i * 14, 106); x.stroke(); }
    x.fillStyle = '#4a4a4a'; x.fillRect(w / 2 - 10, 108, 20, 6); x.beginPath(); x.moveTo(w / 2 + 50, 88); x.lineTo(w / 2 + 66, 76); x.lineTo(w / 2 + 64, 100); x.fill();
    x.fillStyle = '#a8322c'; x.font = `bold 22px ${FE}`; x.textAlign = 'center'; x.fillText('AIRSHIP', w / 2, 44);
    x.fillStyle = '#2a2a2a'; x.font = `10px ${FM}`; x.fillText('대일본제국 정부 전매국', w / 2, h - 20);
    x.font = `12px ${FM}`; vt(x, '에어십', 20, 110, 11);
  });
  R('airship', {
    name: '아케치의 에어십', room: '7·9 삼로의 방', kind: 'hand', size: [0.058, 0.016, 0.1],
    desc: '원작 七 「明智は、袂から取出したエアシップに火をつけながら」 — 「君はさっきから、ちっとも煙草を吸わない様だが、よしたのかい」 문답의 계기. 両切 궐련 10本入 종이갑(5.8×7.5×1.6cm): 하늘색 바탕에 비행선 그림, 붉은 「AIRSHIP」, 「エアシップ」, 「專賣局」(도안은 고증 추정). 속갑을 빼 담배 끝(살담배)이 보인다. 상태: o.open=false 면 닫힌 갑.',
    build: (o = {}) => settle(cigBox(0.058, 0.016, 0.075, airshipTex(), { open: o.open !== false, count: 7, side: 0x9ab0c0 })),
  });
  const matchTex = (cafe) => tex('match-' + (cafe ? 'cafe' : 'plain'), 160, 100, (x, w, h) => {
    x.fillStyle = cafe ? '#1e2a3a' : '#e0c46a'; x.fillRect(0, 0, w, h);
    x.strokeStyle = cafe ? '#d8bf7a' : '#7a2a1e'; x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (cafe) {
      x.fillStyle = '#d8bf7a'; x.font = `bold 16px ${FM}`; x.fillText('카페 시라우메', w / 2, 34);
      x.fillStyle = '#efe6cf'; x.font = `10px ${FM}`; x.fillText('커피·양주·경양식', w / 2, 56); x.fillText('전화 고이시카와 3000번', w / 2, 74);
      x.fillStyle = 'rgba(200,200,200,.85)'; x.font = `9px ${FM}`; x.save(); x.translate(w - 16, 52); x.rotate(HP); x.fillText('아케치 고고로', 0, 0); x.restore();
    } else {
      x.fillStyle = '#7a2a1e'; x.font = `bold 18px ${FM}`; x.fillText('안전성냥', w / 2, 30);
      x.fillStyle = '#2a2420'; x.beginPath(); x.ellipse(w / 2, 62, 26, 14, 0, 0, 7); x.fill(); x.fillStyle = '#e0c46a'; x.font = `bold 13px ${FM}`; x.fillText('학', w / 2, 63);
      x.fillStyle = '#7a2a1e'; x.font = `8px ${FM}`; x.fillText('SAFETY MATCHES', w / 2, 86);
    }
  });
  function matchboxMesh(open, cafe) {
    const g = grp(), W = 0.056, Th = 0.016, D = 0.036;
    g.add(B(W, Th, D, 0xd8c8a0, 0, Th / 2, 0, { t: 0.0008 }));
    g.add(flat(W - 0.001, D - 0.001, matchTex(!!cafe), 0, Th + 0.0004, 0));
    [-1, 1].forEach((s) => g.add(B(W - 0.002, Th - 0.002, 0.0008, 0x5a2a1e, 0, Th / 2, s * (D / 2 + 0.0004), { ink: false })));
    if (open) {
      g.add(B(0.03, Th - 0.003, D - 0.003, 0xcdb88a, W / 2 + 0.012, Th / 2 - 0.0005, 0, { t: 0.0006 }));
      for (let i = 0; i < 9; i++) { const zz = -D / 2 + 0.004 + i * 0.0036; g.add(B(0.05, 0.0022, 0.0022, 0xd8b98a, W / 2 + 0.0, 0.004 + (i % 2) * 0.0025, zz, { ink: false })); g.add(T.ball(0.0019, 0x7a1e18, W / 2 + 0.025, 0.004 + (i % 2) * 0.0025, zz, { ink: false })); }
    }
    return g;
  }
  R('matchbox', {
    name: '성냥갑', room: '0 프롤로그 / 5 삼로의 방(조제의 밤) / 7 明智의 담배', kind: 'hand', size: [0.056, 0.016, 0.038],
    desc: '원작 五 「マッチの棒に浸した清水を、用意深く、一滴一滴と」. 다이쇼의 並型 안전성냥(5.6×3.6×1.6cm): 양옆에 붉은 갈색 마찰면, 윗면 상표 그림(「安全燐寸」, 학 그림 — 고증 추정). 상태: o.open(속갑을 밀어 빨간 머리 성냥개비), o.label=\'cafe\' 면 카페 광고 성냥(「カフヱー白梅」, 가장자리에 연필로 「明智小五郎」 — 프롤로그 단서, 게임 창작).',
    build: (o = {}) => settle(matchboxMesh(!!o.open, o.label === 'cafe')),
  });
  R('youji-ire', {
    name: '이쑤시개 통과 이쑤시개', room: '7 삼로의 방(遠藤 사후 사흘째 저녁)', kind: 'hand', size: [0.058, 0.075, 0.04],
    desc: '원작 七 「三郎が今夕飯を済ませて、小楊子を使いながら、鼻唄かなんか歌っている所へ」 — 득의양양한 일상. 마디 있는 대나무 토막 楊枝入れ(지름 3cm, 높이 7cm)에 이쑤시개 열댓 개, 상 위에 쓰다 둔 한 개. 상태 없음.',
    build: () => {
      const g = grp(), bc = 0x9a8a4a;
      g.add(C(0.015, 0.016, 0.065, bc, 0, 0.0325, 0, { seg: 16 }));
      g.add(torus(0.0158, 0.0018, 0x7a6a34, 0, 0.012, 0, { rx: HP, ts: 16 }));
      g.add(C(0.013, 0.013, 0.002, 0x3a2a1a, 0, 0.0645, 0, { seg: 14, ink: false }));
      const r = rng(31); for (let i = 0; i < 14; i++) { const a = r() * PI * 2, rr = r() * 0.009; g.add(rod([Math.cos(a) * rr, 0.02, Math.sin(a) * rr], [Math.cos(a) * (rr + 0.004), 0.075, Math.sin(a) * (rr + 0.004)], 0.0007, 0xd8c8a0, { ink: false, seg: 4 })); }
      g.add(rod([0.012, 0.0008, 0.022], [0.04, 0.0008, 0.012], 0.0007, 0xd8c8a0, { ink: false, seg: 4 }));
      return settle(g);
    },
  });

  // ---- 게임 창작 단서: 寝相 기록 수첩, 하숙 약도 ----
  const nezouTex = () => tex('nezou', 320, 256, (x, w, h) => {
    x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(120,100,60,.15)'; x.fillRect(w / 2 - 3, 0, 6, h);
    x.strokeStyle = 'rgba(140,160,190,.5)'; x.lineWidth = 1; for (let y = 20; y < h; y += 14) { x.beginPath(); x.moveTo(8, y); x.lineTo(w - 8, y); x.stroke(); }
    const nights = ['첫째 밤', '둘째 밤', '셋째 밤', '넷째 밤', '다섯째 밤', '여섯째 밤', '일곱째 밤', '여덟째 밤'];
    const pos = [[0.5, 0.5, 1], [0.35, 0.3, 0], [0.7, 0.6, 0], [0.55, 0.25, 0], [0.3, 0.65, 0], [0.62, 0.45, 0], [0.45, 0.7, 0], [0.5, 0.48, 1]];
    x.strokeStyle = 'rgba(50,46,52,.85)'; x.fillStyle = 'rgba(50,46,52,.85)'; x.lineWidth = 1.3; x.textAlign = 'center'; x.textBaseline = 'middle';
    nights.forEach((nm, i) => {
      const col = i % 2, side = i < 4 ? 0 : 1;
      const bx = side * w / 2 + 14 + col * 72;
      const yy = 14 + ((i % 4) >> 1) * 118;
      x.strokeRect(bx, yy, 60, 96);
      x.strokeRect(bx + 14, yy + 10, 32, 76);                                        // 이불
      const [px, py, hit] = pos[i]; x.beginPath(); x.arc(bx + 14 + 32 * px, yy + 10 + 30 * py + 6, 6, 0, 7); x.stroke();   // 머리
      x.beginPath(); x.moveTo(bx + 26, yy + 18); x.lineTo(bx + 34, yy + 26); x.moveTo(bx + 34, yy + 18); x.lineTo(bx + 26, yy + 26); x.stroke();  // 節穴 ×
      x.font = `10px ${FM}`; x.fillText(nm, bx + 30, yy + 104 > h - 6 ? h - 8 : yy + 104);
      x.font = `bold 13px ${FM}`; x.fillText(hit ? '○' : '·', bx + 54, yy + 8);
    });
  });
  R('nezou-chou', {
    name: '엔도의 잠자리 기록 수첩(게임 창작)', room: '5 삼로의 방(조제의 밤)', kind: 'hand', size: [0.22, 0.016, 0.17],
    desc: '정독 노트 10-1의 퍼즐 장치 「매일 밤 입 위치가 바뀐다」 — 원작 五 「偶然と必然の区別さえつかなくなったのか」의 깨달음을 손에 쥐게 하는 게임 창작 소품. 펼친 검은 표지 手帳 두 쪽에 연필로 그린 여덟 밤의 약도(이불·머리·節穴 ×)와 「第一夜」~「第八夜」, 머리가 구멍 바로 밑에 온 밤에만 「○」. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(B(0.19, 0.004, 0.15, 0x1e1c1c, 0, 0.002, 0, { t: 0.001 }));
      [-1, 1].forEach((s) => g.add(B(0.091, 0.006, 0.142, 0xe8e0cc, s * 0.0465, 0.007, 0, { t: 0.0008, rz: -s * 0.03 })));
      g.add(flat(0.186, 0.144, nezouTex(), 0, 0.0108, 0));
      g.add(rod([0.03, 0.013, 0.08], [0.12, 0.013, 0.09], 0.003, 0x5a3a20));
      return settle(g);
    },
  });
  const zuTex = () => tex('geshuku-zu', 330, 240, (x, w, h) => {
    x.fillStyle = '#ede6d2'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(150,130,90,.35)'; x.lineWidth = 1; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();   // 접힌 자국
    x.strokeStyle = 'rgba(46,44,52,.85)'; x.fillStyle = 'rgba(46,44,52,.85)'; x.lineWidth = 1.4;
    const X0 = 20, Y0 = 26, X1 = w - 20, Y1 = h - 26, d = 34;
    x.strokeRect(X0, Y0, X1 - X0, Y1 - Y0); x.strokeRect(X0 + d, Y0 + d, X1 - X0 - 2 * d, Y1 - Y0 - 2 * d);
    for (let i = 1; i < 7; i++) { const xx = X0 + d + ((X1 - X0 - 2 * d) / 7) * i; x.beginPath(); x.moveTo(xx, Y0); x.lineTo(xx, Y0 + d); x.moveTo(xx, Y1 - d); x.lineTo(xx, Y1); x.stroke(); }
    for (let i = 1; i < 3; i++) { const yy = Y0 + d + ((Y1 - Y0 - 2 * d) / 3) * i; x.beginPath(); x.moveTo(X0, yy); x.lineTo(X0 + d, yy); x.moveTo(X1 - d, yy); x.lineTo(X1, yy); x.stroke(); }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `16px ${FM}`; x.fillText('중정', w / 2, h / 2);
    x.font = `9px ${FM}`;
    x.fillText('내 방', X0 + d + 40, Y1 - d / 2); x.fillText('엔도', X1 - d / 2, Y0 + d / 2 + 2); x.fillText('기타무라', X1 - d / 2, Y0 + d + 30);
    x.fillText('계단', X0 + d / 2, Y0 + d / 2); x.fillText('변소', X0 + d / 2, Y1 - d / 2 - 8); x.fillText('세면장', X0 + d / 2 + 2, Y1 - d / 2 + 6);
    x.fillStyle = 'rgba(46,44,52,.9)'; [[60, Y0 + 12], [120, Y0 + 12], [190, Y0 + 12], [240, Y0 + 12], [80, Y1 - 12], [150, Y1 - 12], [210, Y1 - 12], [X0 + 12, 110], [X1 - 12, 130]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 3.5, 0, 7); x.fill(); });
    x.font = `8px ${FM}`; x.fillText('●=돌', X1 - 26, Y1 + 12);
    x.strokeStyle = 'rgba(176,52,40,.8)'; x.setLineDash([4, 3]); x.beginPath(); x.moveTo(X0 + d + 40, Y1 - d); x.lineTo(X0 + d + 40, Y1 - 6); x.lineTo(X1 - 6, Y1 - 6); x.lineTo(X1 - 6, Y0 + 12); x.stroke(); x.setLineDash([]);
  });
  R('geshuku-zu', {
    name: '도에이칸 2층 약도(연필, 게임 창작)', room: '2 천장 위 / 1 삼로의 방', kind: 'hand', size: [0.33, 0.002, 0.24],
    desc: '원작 三 「中央に庭を囲んで、そのまわりに、桝型に、部屋が並んでいる」 「三間に一箇所位の割合で…石塊で重しをした抜け道」 「彼の部屋とは、庭を隔てて、丁度向い側になっている棟の、一方の隅」을 퍼즐 지도로 만든 게임 창작 소품. 半紙에 연필로 그린 ㅁ자 평면: 「中庭」, 방 칸, 「自室」, 맞은편 동 구석의 「遠藤」과 옆 「北村」, 「階段」「便所」「洗面所」, 돌 얹힌 판 자리 ●(「●＝石」), 천장 위로 도는 붉은 점선. 네 겹 접힌 자국. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(B(0.33, 0.0012, 0.24, K.paper, 0, 0.0006, 0, { t: 0.0006 }));
      g.add(flat(0.33, 0.24, zuTex(), 0, 0.0016, 0));
      return g;
    },
  });
  R('kouri', {
    name: '버들고리짝', room: '1 삼로의 방(押入 아래 칸) / 4 遠藤의 방(押入)', kind: 'floor', size: [0.76, 0.31, 0.47],
    desc: '원작 二 「その下段の方に数個の行李を納め」, 四 「中に積んであった一つの行李の底から、ごく小さい、小指の先程の、茶色の瓶を探して来て」, 五 「見覚えのある行李から、茶色の小瓶を取出し」. 버들가지로 엮은 고리짝(몸 0.73×0.43×0.26m, 덮개를 씌우면 높이 0.3m), 대나무 테두리, 남색 真田紐 열십자 묶음. 상태: o.open(덮개를 옆에 벗겨 둔다), o.contents=\'clothes\'(기본: 개어 둔 옷)|\'josou\'(삼로의 여장 도구)|\'endo\'(遠藤의 단정한 양복과 셔츠 — 밑바닥 구석에 갈색 작은 병; itemAt이 그 자리).',
    build: (o = {}) => {
      const g = grp();
      if (!o.open) { g.add(kouriBody()); return g; }
      g.add(kouriBody({ open: true }));
      const lid = grp(); lid.add(B(0.75, 0.17, 0.45, 0xffffff, 0, 0.085, 0, { mat: KOURI() })); lid.position.set(0, 0, -0.5); g.add(lid);
      const c = o.contents || 'clothes';
      if (c === 'josou') {
        g.add(foldedCloth(0.5, 0.08, 0.34, 0x3a3a3c, null, -0.08, 0.17, 0));
        g.add(foldedCloth(0.42, 0.05, 0.3, 0x6a2a46, yagasuriTex(), -0.07, 0.25, 0.01, 0.04));
        g.add(katsura(0.2, 0.2, -0.02, 0.4));
        return at(g, 0.22, 0.3, 0.0);
      }
      if (c === 'endo') {
        g.add(foldedCloth(0.36, 0.06, 0.32, 0x2a2c34, null, -0.15, 0.13, 0));
        g.add(foldedCloth(0.32, 0.04, 0.28, 0xeeeae0, null, -0.15, 0.19, 0));
        g.add(foldedCloth(0.24, 0.05, 0.3, 0x3a3020, null, 0.2, 0.13, 0.02));
        g.add(B(0.62, 0.012, 0.36, 0xd8d0bc, 0, 0.128, 0, { t: 0.001 }));
        const bt = morphineBottle({}); bt.position.set(0.3, 0.135, -0.16); bt.rotation.z = HP; bt.position.y += 0.006; g.add(bt);
        return at(g, 0.3, 0.14, -0.16);
      }
      g.add(foldedCloth(0.46, 0.07, 0.34, 0x2d3a55, futonTex('kimono-k', '#2d3a55', 'rgba(230,230,240,.5)', 'kasuri'), -0.08, 0.13, 0));
      g.add(foldedCloth(0.4, 0.05, 0.3, 0x5a3a2a, null, -0.06, 0.2, 0.0, 0.05));
      return at(g, 0.2, 0.2, 0);
    },
  });

  // ======================================================================
  // 遠藤의 방 — 머리맡의 舶来 자명종·漆器 궐련 케이스·색유리 재떨이, 모르핀 병
  // ======================================================================
  const BROWN_GLASS = T.mat(0x6b3a1a, { transparent: true, opacity: 0.72 });
  const CORK = () => tmat('cork', 64, 64, (x, w, h) => { x.fillStyle = '#b88f5a'; x.fillRect(0, 0, w, h); speck(x, w, h, 160, '#6e4a26', 1.4, 13, 0.3, 0.7); speck(x, w, h, 60, '#e0c08a', 1, 14, 0.2, 0.5); });
  const labelTex = () => tex('morphine-label', 256, 100, (x, w, h) => {
    x.fillStyle = '#efe8d2'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(60,40,30,.6)'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = '#1e1a22'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `italic 22px ${FE}`; x.fillText('MORPHINUM', w / 2, 30);
    x.font = `italic 18px ${FE}`; x.fillText('HYDROCHLORICUM', w / 2, 54);
    x.font = `italic 18px ${FE}`; x.fillText('(o.g.)', w / 2, 78);
    x.fillStyle = 'rgba(120,90,50,.18)'; x.beginPath(); x.ellipse(200, 70, 22, 12, 0.3, 0, 7); x.fill();   // 손때
  });
  // 「小指の先程の、茶色の瓶」: 높이 2.2cm, 몸 지름 1.1cm, 코르크 마개
  function morphineBottle(o = {}) {
    const g = grp(), fill = o.fill || 'powder';
    g.add(lathe([[0, 0], [0.0052, 0], [0.0055, 0.0008], [0.0055, 0.014], [0.0046, 0.0163], [0.0031, 0.0174], [0.0031, 0.0198], [0.0036, 0.0202], [0.0036, 0.0216], [0.0028, 0.0216], [0.0026, 0.0175], [0, 0.0175]], 0, 0, 0, 0, { mat: BROWN_GLASS, seg: 22, t: 0.0004 }));
    if (fill === 'powder') { g.add(C(0.0044, 0.0046, 0.0012, 0xf4f2ec, 0, 0.0012, 0, { seg: 14, ink: false })); [[0.002, 0.001], [-0.0015, -0.002], [0.0005, 0.0025]].forEach(([a, b]) => g.add(glowBox(0xffffff, 0.0006, 0.0006, 0.0006, a, 0.002, b))); }
    else if (fill === 'liquid') g.add(C(0.0049, 0.0049, 0.0085, 0, 0, 0.0049, 0, { mat: gmat(0xe8e0d0, 0.5), seg: 14, ink: false }));
    else g.add(C(0.0048, 0.0049, 0.0012, 0, 0, 0.0012, 0, { mat: gmat(0xe8e0d0, 0.6), seg: 14, ink: false }));
    const lm = MC.lbl || (MC.lbl = T.mat(0xffffff, { map: labelTex() }));
    g.add(M(new THREE.CylinderGeometry(0.00565, 0.00565, 0.0092, 20, 1, true, -1.9, 3.8), lm, 0, 0.0076, 0, { ink: false }));
    if (o.cork !== false) g.add(C(0.0036, 0.003, 0.0065, 0, 0, 0.0216 + 0.00125, 0, { mat: CORK(), seg: 14, t: 0.0004 }));
    return g;
  }
  R('morphine-bin', {
    name: '모르핀 병(MORPHINUM HYDROCHLORICUM)', room: '4 遠藤의 방(行李 밑바닥) → 5 삼로의 방 → 6 천장 위 → 8 머리맡 담배 상자', kind: 'hand', size: [0.011, 0.026, 0.011],
    desc: '원작 四 「ごく小さい、小指の先程の、茶色の瓶」 「底の方に、ホンのぽっちり、何かキラキラと光った粉」, 五 「小さいレッテルにはこんな文字が記してあります。MORPHINUM HYDROCHLORICUM(o.g.)」 「多分遠藤が書いたのでしょう」, 六 「毒薬の瓶の小さなコルクの栓」. 높이 2.2cm 갈색 유리 소병, 遠藤의 손글씨 라벨(원문 그대로), 작은 코르크 마개. 용량·조제법은 화면에 내지 않는다(설계서 수위 원칙). 상태: o.fill=\'powder\'(바닥에 반짝이는 흰 가루, 기본)|\'liquid\'(녹인 뒤)|\'drops\'(몇 방울 남음), o.cork=false(마개 뺀 상태).',
    build: (o = {}) => morphineBottle(o),
  });
  R('cork-sen', {
    name: '작은 코르크 마개', room: '6 천장 위(셔츠 주머니) → 8 遠藤의 방', kind: 'hand', size: [0.007, 0.007, 0.007],
    desc: '원작 六 「ポケットの中から、その紐と、懐中電燈とを取出そうとしますと…毒薬の瓶の小さなコルクの栓が這入っていた」 「再び現場へ取って返し、それを節穴から落して来ねばなりませんでした」. 지름 7mm, 높이 6.5mm 코르크 마개, 병 주둥이에 눌린 자국 테. 증거 처리 체크리스트의 함정. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(C(0.0036, 0.003, 0.0065, 0, 0, 0.00325, 0, { mat: CORK(), seg: 16, t: 0.0004 }));
      g.add(torus(0.0032, 0.0002, 0x6e4a26, 0, 0.0025, 0, { rx: HP, ts: 16, ink: false }));
      return g;
    },
  });

  // ---- 舶来 자명종 ----
  const clockFaceTex = () => tex('mezamashi-face', 256, 256, (x, w, h) => {
    x.fillStyle = '#c4a24c'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#f2eee2'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
    x.strokeStyle = '#2a2420'; x.lineWidth = 1.5; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke(); x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke();
    for (let i = 0; i < 60; i++) { const a = i * PI / 30; x.lineWidth = i % 5 ? 1 : 3; x.beginPath(); x.moveTo(128 + Math.sin(a) * 104, 128 - Math.cos(a) * 104); x.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112); x.stroke(); }
    x.fillStyle = '#1d1a16'; x.font = `bold 24px ${FE}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i * PI / 6; x.fillText(String(i), 128 + Math.sin(a) * 84, 128 - Math.cos(a) * 84); }
    x.strokeStyle = 'rgba(150,110,50,.7)'; x.lineWidth = 1.5;                                          // 가운데 넝쿨 장식
    for (let k = 0; k < 4; k++) { x.save(); x.translate(128, 128); x.rotate(k * HP); x.beginPath(); x.moveTo(0, -20); x.bezierCurveTo(14, -34, 28, -26, 22, -12); x.stroke(); x.restore(); }
    x.fillStyle = '#3a3430'; x.font = `9px ${FE}`; x.fillText('MADE IN GERMANY', 128, 186);
  });
  function frameShape() {          // 아르누보 아치 틀(가운데 구멍)
    const s = new THREE.Shape();
    s.moveTo(-0.06, 0); s.lineTo(0.06, 0);
    s.bezierCurveTo(0.075, 0.03, 0.05, 0.06, 0.066, 0.09);
    s.bezierCurveTo(0.08, 0.12, 0.06, 0.15, 0.03, 0.16);
    s.bezierCurveTo(0.015, 0.175, -0.015, 0.175, -0.03, 0.16);
    s.bezierCurveTo(-0.06, 0.15, -0.08, 0.12, -0.066, 0.09);
    s.bezierCurveTo(-0.05, 0.06, -0.075, 0.03, -0.06, 0);
    const hole = new THREE.Path(); hole.absarc(0, 0.085, 0.044, 0, PI * 2, true); s.holes.push(hole);
    return s;
  }
  function mezamashiClock(o = {}) {
    const g = grp(), gilt = 0xc4a24c, cy = 0.11;
    const [hh, mm] = String(o.time || '02:10').split(':').map(Number), [ah, am] = String(o.alarm || '06:00').split(':').map(Number);
    g.add(B(0.12, 0.014, 0.05, gilt, 0, 0.033, 0, { t: 0.0015 }));
    g.add(B(0.108, 0.006, 0.044, K.brassD, 0, 0.043, 0, { t: 0.001 }));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { g.add(T.ball(0.011, gilt, a * 0.05, 0.013, b * 0.018, { t: 0.0012 })); g.add(torus(0.008, 0.0025, gilt, a * 0.056, 0.024, b * 0.018, { arc: PI, rz: a > 0 ? -HP : HP, ts: 10 })); });
    g.add(C(0.045, 0.045, 0.035, gilt, 0, cy, 0, { rx: HP, seg: 28 }));
    g.add(ext(frameShape(), 0.006, gilt, 0, 0.025, 0.0175, { t: 0.0012, cs: 16 }));
    [-1, 1].forEach((s) => g.add(torus(0.012, 0.003, gilt, s * 0.05, 0.172, 0.02, { ts: 14 })));
    g.add(S(0.078, 0.078, clockFaceTex(), 0, cy, 0.0179));
    g.add(torus(0.0405, 0.0028, gilt, 0, cy, 0.0205, { ts: 30 }));
    g.add(C(0.039, 0.039, 0.001, 0, 0, cy, 0.0212, { rx: HP, mat: GLASS, ink: false, seg: 28 }));
    const hand = (len, wd, ang, c, z, tip) => { const p = grp(); p.position.set(0, cy, z); p.rotation.z = -ang; p.add(B(wd, len, 0.0008, c, 0, len / 2 - 0.004, 0, { ink: false })); if (tip) p.add(M(new THREE.ConeGeometry(0.003, 0.006, 3), c, 0, len - 0.002, 0, { ink: false })); return p; };
    g.add(hand(0.024, 0.0035, ((hh % 12) + mm / 60) * PI / 6, 0x1e2430, 0.0184));
    g.add(hand(0.034, 0.0022, mm * PI / 30, 0x1e2430, 0.0188));
    g.add(hand(0.03, 0.0012, ((ah % 12) + am / 60) * PI / 6, K.brassD, 0.0181, true));          // 알람 바늘(6시)
    g.add(C(0.003, 0.003, 0.002, gilt, 0, cy, 0.0194, { rx: HP, seg: 10, ink: false }));
    // 종과 망치
    g.add(rod([0, cy + 0.045, 0], [0, 0.205, 0], 0.003, gilt));
    g.add(lathe([[0.034, 0], [0.033, 0.006], [0.028, 0.018], [0.018, 0.027], [0.006, 0.03], [0, 0.031]], gilt, 0, 0.198, 0, { mat: dmat(0xd2b05a), seg: 26, t: 0.0015 }));
    g.add(lathe([[0, 0], [0.006, 0.002], [0.004, 0.01], [0.0065, 0.016], [0, 0.022]], gilt, 0, 0.229, 0, { seg: 14, t: 0.001 }));
    const ring = !!o.ringing, ht = ring ? [0.029, 0.2, 0.004] : [0.038, 0.19, 0.004];
    g.add(rod([0.012, cy + 0.04, 0.004], ht, 0.0015, K.iron));
    g.add(T.ball(0.0045, K.iron, ht[0], ht[1], ht[2], { t: 0.001 }));
    // 뒤: 태엽 열쇠 둘과 알람 손잡이
    [-0.022, 0.022].forEach((xx) => { g.add(C(0.002, 0.002, 0.01, gilt, xx, cy - 0.012, -0.0225, { rx: HP, seg: 6 })); g.add(B(0.018, 0.009, 0.002, gilt, xx, cy - 0.012, -0.028, { t: 0.0008 })); });
    g.add(C(0.006, 0.006, 0.006, gilt, 0, cy + 0.016, -0.021, { rx: HP, seg: 12 }));
    return g;
  }
  R('mezamashi', {
    name: '엔도의 외제 자명종', room: '3·6 遠藤 방 머리맡 / 8 遠藤 방 책상 위', kind: 'hand', size: [0.14, 0.25, 0.068],
    desc: '원작 三 「枕許に置き並べた、舶来物でもあるのか、見なれぬ形の目醒し時計」, 七 「机の上に置いてあった目覚し時計…その珍奇な装飾が彼の目を惹いた」 「朝の六時に鳴る様に、毎晩欠かさずこれを捲いて置くのです」 「あの朝もやっぱりこれが鳴っていました」 「その晩に自殺しようと決心した者が、明日の朝の目覚しを捲いて置くというのは」. 독일제로 둔 놋쇠 자명종(고증 추정): 둥근 무브먼트를 감싼 아르누보 아치 도금 틀과 소용돌이 고리, 공 발 넷의 대좌, 위에 종과 망치·꼭지, 흰 법랑 문자판(아라비아 숫자, 넝쿨 장식, 「MADE IN GERMANY」), 푸른 강철 시침·분침과 6시를 가리키는 놋쇠 알람 바늘, 뒤에 태엽 열쇠 둘. 상태: o.time=\'HH:MM\'(기본 \'02:10\'), o.alarm(기본 \'06:00\'), o.ringing(망치가 종을 친다 — D+1 06:00).',
    build: (o = {}) => mezamashiClock(o),
  });

  // ---- 漆器 궐련 케이스 ----
  const makieTex = () => tex('makie', 256, 192, (x, w, h) => {
    x.fillStyle = '#17120f'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(196,162,76,.9)'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16);
    x.strokeStyle = '#c4a24c'; x.lineWidth = 2; x.beginPath(); x.moveTo(30, 170); x.bezierCurveTo(70, 120, 110, 110, 150, 60); x.stroke(); x.beginPath(); x.moveTo(60, 170); x.bezierCurveTo(90, 140, 120, 150, 200, 120); x.stroke();   // 秋草
    [[150, 60], [200, 120], [110, 100]].forEach(([a, b]) => { x.fillStyle = '#d2b05a'; for (let k = 0; k < 12; k++) { const t = (k / 12) * PI * 2; x.beginPath(); x.ellipse(a + Math.cos(t) * 9, b + Math.sin(t) * 9, 6, 2.2, t, 0, 7); x.fill(); } x.fillStyle = '#8a6a2a'; x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill(); });   // 菊
    speck(x, w, h, 120, '#c4a24c', 0.8, 23, 0.2, 0.6);                                   // 梨子地 금가루
    x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(0, 0, w, 30);
  });
  function cigarettes(g, n, x0, y0, z0, len, stained) {
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / 12), xx = x0 + (i % 12) * 0.0074, yy = y0 + 0.0037 + row * 0.0072;
      const st = stained && [3, 4, 5, 15, 16].includes(i);
      g.add(C(0.0036, 0.0036, len, st ? 0xd9cc9a : 0xf1ede2, xx, yy, z0, { rx: HP, seg: 10, t: 0.0004 }));
      g.add(M(new THREE.CircleGeometry(0.0031, 10), T.mat(0x8a5a2a), xx, yy, z0 + len / 2 + 0.0002, { ink: false }));
      if (st) g.add(T.ball(0.0016, 0, xx + 0.001, yy + 0.0034, z0 - 0.01 + (i % 3) * 0.008, { mat: gmat(0xf2f0e0, 0.75), ink: false }));
    }
  }
  R('makitabako-ire', {
    name: '옻칠 궐련 상자', room: '3·6 遠藤 방 머리맡 / 8 현장 검증', kind: 'hand', size: [0.12, 0.052, 0.088],
    desc: '원작 三 「漆器の巻煙草入れ」(머리맡), 八 「瓶が煙草の箱の中にころがっていて、中味が巻煙草にこぼれかかっていた」. 검은 옻칠 궐련 상자(11.8×5.2×8.8cm): 덮어씌우는 뚜껑에 금 蒔絵 秋草와 菊, 梨子地 금가루, 안은 朱漆. 両切 궐련 스물넷을 두 단으로 눕혀 담았다. 원작은 「煙草の箱」가 이 상자인지 밝히지 않는다 — 게임은 같은 물건으로 둔다(설계서). 상태: o.open(뚜껑을 옆에 벗겨 둠), o.evidence(형사가 본 그대로: 갈색 병이 궐련 위에 굴러 있고 몇 개비가 젖어 누렇게 얼룩 — 독살 장면은 만들지 않는다), o.stain(병은 경찰이 가져가고 얼룩진 궐련만 남은 사흘 뒤).',
    build: (o = {}) => {
      const g = grp(), W = 0.112, H = 0.042, D = 0.082, t = 0.004, blk = K.urushi;
      g.add(B(W, t, D, blk, 0, t / 2, 0, { t: 0.001 }));
      [-1, 1].forEach((s) => { g.add(B(t, H, D, blk, s * (W / 2 - t / 2), H / 2, 0, { t: 0.001 })); g.add(B(W, H, t, blk, 0, H / 2, s * (D / 2 - t / 2), { t: 0.001 })); });
      g.add(B(W - 2 * t, 0.002, D - 2 * t, K.shu, 0, t + 0.001, 0, { ink: false }));
      [-1, 1].forEach((s) => { g.add(B(0.001, H - t, D - 2 * t, K.shu, s * (W / 2 - t - 0.0005), t + (H - t) / 2, 0, { ink: false })); g.add(B(W - 2 * t, H - t, 0.001, K.shu, 0, t + (H - t) / 2, s * (D / 2 - t - 0.0005), { ink: false })); });
      cigarettes(g, 24, -W / 2 + t + 0.0045, t + 0.002, 0, 0.07, !!(o.evidence || o.stain));
      const lid = grp();
      lid.add(B(W + 0.006, 0.02, D + 0.006, blk, 0, 0.01, 0, { t: 0.0012 }));
      lid.add(flat(W + 0.004, D + 0.004, makieTex(), 0, 0.0204, 0));
      if (o.open || o.evidence || o.stain) { lid.position.set(W + 0.03, 0, 0.01); lid.rotation.y = 0.25; }
      else lid.position.set(0, H - 0.01, 0);
      g.add(lid);
      if (o.evidence) { const bt = morphineBottle({ fill: 'drops', cork: false }); bt.rotation.z = HP; bt.rotation.y = 0.6; bt.position.set(0.012, t + 0.019 + 0.0056, 0.004); g.add(bt); }
      return at(settle(g), 0, H + 0.01, 0);
    },
  });

  R('haizara-iro', {
    name: '색유리 재떨이', room: '3·6 遠藤 방 머리맡 / 8 현장 검증', kind: 'hand', size: [0.11, 0.032, 0.12],
    desc: '원작 三 「色硝子の灰皿」. 다이쇼 무렵 국산 プレス 유리 재떨이(지름 11cm, 높이 3cm, 고증 추정): 호박색 반투명 유리, 가장자리에 담뱃대 받침 셋, 밑바닥 별 모양 골. 결벽한 주인이라 재 한 톨 없다. 상태: o.color=\'blue\'|\'green\'(코발트·녹색 유리), o.ash(재와 꽁초 하나).',
    build: (o = {}) => {
      const g = grp(), col = o.color === 'blue' ? 0x2e4a8a : o.color === 'green' ? 0x3f7a4e : 0xb8762a;
      const gm = MC['ash' + col] || (MC['ash' + col] = T.mat(col, { transparent: true, opacity: 0.6 }));
      g.add(lathe([[0, 0], [0.048, 0], [0.052, 0.006], [0.056, 0.024], [0.054, 0.027], [0.046, 0.026], [0.04, 0.012], [0, 0.011]], 0, 0, 0, 0, { mat: gm, seg: 30, t: 0.0015 }));
      for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; g.add(M(new THREE.SphereGeometry(0.008, 10, 6), gm, Math.cos(a) * 0.052, 0.027, Math.sin(a) * 0.052, { s: [0.9, 0.6, 1.6], ry: -a, t: 0.001 })); }
      for (let i = 0; i < 8; i++) { const a = i * PI / 4; g.add(B(0.038, 0.002, 0.004, 0, Math.cos(a) * 0.02, 0.0012, Math.sin(a) * 0.02, { mat: gm, ry: -a, ink: false })); }
      if (o.ash) { g.add(M(new THREE.SphereGeometry(0.014, 10, 6), 0x8e8a82, 0.006, 0.013, 0.004, { s: [1, 0.25, 1], t: 0.001 })); g.add(C(0.0036, 0.0036, 0.025, 0xf1ede2, -0.01, 0.0145, -0.008, { rz: HP, ry: 0.4, seg: 8, t: 0.0005 })); }
      return g;
    },
  });

  R('zakue-endo', {
    name: '엔도의 앉은뱅이책상(문방구가 반듯이)', room: '4·8 遠藤의 방', kind: 'floor', size: [0.9, 0.39, 0.45],
    desc: '원작 三 「机の上の文房具の位置…何れを見ても、それらの品物の主人公が、世にも綺麗好きな、重箱の隅を楊子でほじくる様な神経家であることを証拠立てて」, 七 「机の上に置いてあった目覚し時計」. 양 끝에 筆返し를 올린 欅 座机(높이 33cm), 가운데 吸取紙 받침, 오른쪽 위 모서리에 각진 잉크병, 천판 가장자리와 나란한 漆 펜 접시와 펜 둘, 왼쪽에 모서리를 맞춰 쌓은 치과 교과서 두 권 — 모든 물건이 직각으로 놓였다. 상태: o.clock 이면 책상 위에 자명종(현장 검증, D+3 저녁).',
    build: (o = {}) => {
      const g = grp(), top = 0.33, wm = grainMat('keyaki', '#8a5a34', '#5a3a1e', { n: 28, wave: 5, seed: 131 });
      g.add(B(0.9, 0.025, 0.45, 0xffffff, 0, top - 0.0125, 0, { mat: wm }));
      [-1, 1].forEach((s) => { g.add(B(0.03, 0.022, 0.45, 0xffffff, s * 0.435, top + 0.011, 0, { mat: wm })); g.add(B(0.028, top - 0.025, 0.4, 0xffffff, s * 0.41, (top - 0.025) / 2, 0, { mat: wm })); g.add(B(0.06, 0.03, 0.44, 0x5a3a1e, s * 0.41, 0.015, 0)); });
      g.add(B(0.4, 0.07, 0.38, 0xffffff, 0.18, top - 0.06, -0.02, { mat: wm }));
      g.add(B(0.38, 0.055, 0.012, 0x7a4a28, 0.18, top - 0.062, 0.176, { t: 0.002 }));
      g.add(torus(0.014, 0.0025, K.brass, 0.18, top - 0.07, 0.186, { arc: PI, rz: PI, ts: 12 }));
      g.add(B(0.32, 0.006, 0.22, 0x2a3a30, 0, top + 0.003, 0.03, { t: 0.001 }));
      g.add(B(0.3, 0.002, 0.2, 0xe9e1cf, 0, top + 0.007, 0.03, { ink: false }));
      g.add(B(0.045, 0.04, 0.045, 0, 0.36, top + 0.02, -0.17, { mat: gmat(0x3a4a50, 0.6), t: 0.002 }));
      g.add(C(0.011, 0.011, 0.012, 0x1a1a1a, 0.36, top + 0.046, -0.17, { seg: 10 }));
      g.add(B(0.22, 0.012, 0.05, K.urushi, 0.0, top + 0.006, -0.17, { t: 0.0015 }));
      [-0.012, 0.012].forEach((zz) => g.add(rod([-0.09, top + 0.0145, -0.17 + zz], [0.09, top + 0.0145, -0.17 + zz], 0.0035, zz < 0 ? 0x1e1a18 : 0x6a2a22)));
      const b1 = book(0.155, 0.03, 0.22, 0x2a3040, { title: coverTex('shika1', '#2a3040', '#d8c08a', ['치과학'], { sub: '제3판' }) }); b1.position.set(-0.33, top, 0.0); g.add(b1);
      const b2 = book(0.155, 0.026, 0.22, 0x3a2a22, { title: coverTex('shika2', '#3a2a22', '#d8c08a', ['구강외과학']) }); b2.position.set(-0.33, top + 0.03, 0.0); g.add(b2);
      if (o.clock) { const c = mezamashiClock({ time: o.time || '19:40' }); c.position.set(0.2, top, 0.08); c.rotation.y = -0.15; g.add(c); }
      return at(g, 0.2, top + 0.005, 0.08);
    },
  });
  R('honbako-endo', {
    name: '엔도의 책장(키 순서로 꽂은 책)', room: '4·8 遠藤의 방', kind: 'floor', size: [0.9, 1, 0.31],
    desc: '원작 三 「本箱の中の書物の並べ方」. 검은 칠 테 유리 미닫이 두 짝이 달린 本箱(0.9×1.0×0.3m), 세 칸. 치과의학교 교과서와 독일어 원서를 칸마다 키 순서로 반듯이 꽂았다. 책등 「齒科學」「口腔外科學」「齒科材料學」「解剖學」「生理學」「藥物學」「細菌學」, 「ZAHNHEILKUNDE」 등(게임 창작). 상태 없음.',
    build: () => bookcase({ w: 0.9, h: 1.0, d: 0.3, wood: 'case-endo', base: '#7a5034', glass: true, rows: [
      { key: 'endo0', seed: 13, sorted: true, titles: ['치과학', '구강외과학', '치과재료학', '해부학', '생리학', '약물학', '세균학', '병리학', '조직학', '치과학'], pal: ['#2a3040', '#3a2a22', '#2f3a2a', '#4a3a2a'] },
      { key: 'endo1', seed: 17, sorted: true, titles: ['ZAHNHEILKUNDE', 'ANATOMIE', '', 'PHARMAKOLOGIE', '', ''], pal: ['#3a2a1a', '#1e2a3a', '#2a2a2a', '#4a2a22'] },
      { key: 'endo2', seed: 19, sorted: true, titles: ['치과의보', '치과의보', '치과의보', '', '', ''], pal: ['#5a4a30', '#5a4a30', '#6b5a3a'] },
    ] }),
  });
  R('futon-toko', {
    name: '엔도의 이부자리(반듯이 편 잠자리)', room: '3·6 옹이구멍 아래 / 4·8 遠藤의 방', kind: 'floor', size: [1.25, 0.22, 1.85],
    desc: '원작 三 「蒲団の敷き方」 「遠藤自身の寝姿も、実に行儀がいい」, 七 「ちゃんと床に這入って死ぬ用意まで」(형사의 말을 明智가 되풀이). 흰 敷布를 씌운 敷布団(1.0×1.85m), 남보라 縞 銘仙 掛布団을 가장자리 맞춰 덮고 흰 베갯잇 括り枕. 머리 쪽이 −z. 사람(遠藤)은 소품으로 만들지 않는다 — 범행의 밤에는 이불 모양의 부풀음과 코골이 소리, 숨이 멎는 소리로만(설계서). 옹이구멍은 베개 바로 앞(입 자리) 위에 온다. 상태: o.state=\'turned\'(掛布団을 발치로 젖힘)|\'folded\'(세 겹으로 개어 구석에 쌓음), o.sleeper(덮은 이불이 사람 모양으로 부푼다 — 몸은 없음).',
    build: (o = {}) => {
      const g = grp(), st = o.state || 'laid';
      if (st === 'folded') {
        g.add(futonSlab(1.0, 0.62, 0.15, 'endo-s', 0xeeeae0, 'rgba(200,200,200,.2)', 'shima', 0, 0, 0));
        g.add(futonSlab(1.0, 0.62, 0.16, 'endo-k', 0x4a3a52, 'rgba(110,90,120,.9)', 'shima', 0, 0.15, 0));
        g.add(makura(0, 0.31, 0, 0));
        return settle(g);
      }
      g.add(futonSlab(1.0, 1.85, 0.09, 'endo-s', 0xeeeae0, 'rgba(200,200,200,.2)', 'shima', 0, 0, 0));
      g.add(makura(0, 0.09, -0.78, 0));
      if (st === 'turned') g.add(futonSlab(1.25, 0.85, 0.2, 'endo-k', 0x4a3a52, 'rgba(110,90,120,.9)', 'shima', 0, 0.09, 0.48));
      else {
        g.add(futonSlab(1.25, 1.5, 0.1, 'endo-k', 0x4a3a52, 'rgba(110,90,120,.9)', 'shima', 0, 0.09, 0.15));
        g.add(B(1.2, 0.012, 0.09, 0xeeeae0, 0, 0.196, -0.56, { t: 0.0015 }));                // 襟カバー
        if (o.sleeper) g.add(M(new THREE.SphereGeometry(0.5, 18, 10, 0, PI * 2, 0, HP), 0x4a3a52, 0, 0.19, 0.12, { s: [0.48, 0.24, 1.4], t: 0.003 }));
      }
      return settle(g);
    },
  });
  R('ocha-bon', {
    name: '하녀가 내온 차 쟁반', room: '4 遠藤의 방(밤의 잡담)', kind: 'hand', size: [0.31, 0.11, 0.3],
    desc: '원작 四 「夜が更けているのも構わず、女中を呼んでお茶を入れさせたりして」. 검은 칠 둥근 쟁반(지름 30cm)에 常滑 朱泥 옆손잡이 急須와 흰 바탕 푸른 줄 湯呑 셋(고증 추정). 상태 없음.',
    build: () => {
      const g = grp(), clay = 0x9a4a2a;
      g.add(C(0.15, 0.145, 0.012, K.urushi, 0, 0.006, 0, { seg: 28 }));
      g.add(torus(0.148, 0.005, K.urushi, 0, 0.014, 0, { rx: HP, ts: 30 }));
      g.add(lathe([[0, 0], [0.04, 0.002], [0.055, 0.03], [0.05, 0.06], [0.03, 0.07], [0, 0.07]], clay, -0.04, 0.012, -0.02, { seg: 20, t: 0.002 }));
      g.add(lathe([[0, 0], [0.03, 0], [0.032, 0.008], [0.012, 0.012], [0.01, 0.022], [0, 0.024]], clay, -0.04, 0.082, -0.02, { seg: 16, t: 0.0015 }));
      g.add(rod([0.008, 0.045, -0.02], [0.05, 0.075, -0.02], 0.008, clay, { r2: 0.004 }));
      g.add(rod([-0.04, 0.05, -0.07], [-0.04, 0.062, -0.13], 0.009, clay));
      [[0.07, 0.06], [0.08, -0.06], [-0.02, 0.09]].forEach(([x0, z0]) => { g.add(lathe([[0, 0], [0.022, 0], [0.026, 0.06], [0.024, 0.06], [0.02, 0.006], [0, 0.006]], K.porcelain, x0, 0.012, z0, { seg: 18, t: 0.0015 })); g.add(torus(0.0255, 0.0012, 0x2e4a7a, x0, 0.062, z0, { rx: HP, ts: 18, ink: false })); g.add(C(0.021, 0.021, 0.004, 0x8a9a5a, x0, 0.05, z0, { seg: 14, ink: false })); });
      return settle(g);
    },
  });

  // ======================================================================
  // 천장 틈으로 엿보는 다른 하숙인들의 방(엿보기 장면) — 三
  // ======================================================================
  const jireiTex = () => tex('jirei', 300, 200, (x, w, h) => {
    x.fillStyle = '#f1ece0'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(150,130,90,.3)'; x.lineWidth = 1; x.beginPath(); x.moveTo(w / 3, 0); x.lineTo(w / 3, h); x.moveTo(2 * w / 3, 0); x.lineTo(2 * w / 3, h); x.stroke();
    x.fillStyle = '#1d1a17'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 30px ${FM}`; vt(x, '사령', w - 34, 36, 30);
    x.font = `16px ${FM}`; vt(x, '승급을 명함', w - 84, 36, 16); vt(x, '월급 칠십오엔 지급', w - 114, 36, 15);
    x.font = `13px ${FM}`; vt(x, '다이쇼 십사년 사월', 120, 30, 13); vt(x, '주식회사 마루산상회', 70, 30, 13);
    x.strokeStyle = '#b8352c'; x.lineWidth = 3; x.strokeRect(34, 120, 34, 34); x.fillStyle = '#b8352c'; x.font = `bold 13px ${FM}`; x.fillText('사', 51, 130); x.fillText('인', 51, 146);
  });
  R('jirei-oribaban', {
    name: '승급 사령장과 서류 가방(회사원의 방)', room: '2 천장 위 — 엿보기 ①', kind: 'hand', size: [0.4, 0.11, 0.31],
    desc: '원작 三 「平常過激な反資本主義の議論を吐いている会社員」 「貰ったばかりの昇給の辞令を、折鞄から出したり、しまったり、幾度も幾度も、飽かず打眺めて喜んでいる」. 펼친 검은 가죽 折鞄(쇠 장식)과 그 위에 반쯤 접은 奉書 사령장 「辭令 昇給ヲ命ズ」 — 금액·회사명·날짜는 게임 창작(원작에 금액 없음). 천장 틈으로 내려다보는 물건이라 윗면 글자가 읽히게 둔다. 엿보기 비밀 ①의 암호 조각. 상태 없음.',
    build: () => {
      const g = grp(), lth = 0x231d19;
      g.add(B(0.4, 0.06, 0.28, lth, -0.0, 0.03, 0.0, { t: 0.003 }));
      g.add(B(0.4, 0.012, 0.28, 0x3a2e24, 0.0, 0.066, -0.0, { t: 0.002, rx: -0.05 }));
      g.add(B(0.06, 0.012, 0.02, K.brass, 0, 0.05, 0.14, { t: 0.001 }));
      g.add(torus(0.04, 0.006, lth, 0, 0.065, -0.15, { arc: PI, ts: 12 }));
      g.add(B(0.3, 0.002, 0.2, 0xf1ece0, 0.02, 0.078, 0.02, { t: 0.0008, ry: 0.1 }));
      g.add(flat(0.3, 0.2, jireiTex(), 0.02, 0.0795, 0.02, { rz: -0.1 }));
      return settle(g);
    },
  });
  const omeshiTex = () => tex('omeshi', 128, 128, (x, w, h) => {
    x.fillStyle = '#4e4458'; x.fillRect(0, 0, w, h);
    for (let j = 0; j < h; j += 2) { x.fillStyle = j % 4 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.08)'; x.fillRect(0, j, w, 1); }   // 縮緬 주름결
    x.strokeStyle = 'rgba(210,190,220,.5)'; x.lineWidth = 1; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { x.beginPath(); x.arc(10 + i * 22, 10 + j * 22, 4, 0, 7); x.stroke(); }
    x.fillStyle = 'rgba(30,24,20,.35)'; x.beginPath(); x.ellipse(84, 70, 7, 4, 0.4, 0, 7); x.fill();      // 작은 얼룩
  });
  R('omeshi', {
    name: '개어 이불 밑에 깐 비단옷(투기꾼의 방)', room: '2 천장 위 — 엿보기 ②', kind: 'floor', size: [1, 0.11, 1],
    desc: '원작 三 「ゾロリとしたお召の着物を不断着にして、果敢ない豪奢振りを示している、ある相場師」 「お召などの小さな汚れは、口で嘗めとるのが一番いい」. 낮에는 평상복처럼 걸치고 뽐내는 비단 縮緬 お召(쥐빛 보라, 잔 원 무늬)를 정성껏 개어 敷布団 귀퉁이 밑에 깔아 둔 모습 — 작은 얼룩 하나. 이불 귀퉁이를 걷어 올린 채로 둔다. 엿보기 비밀 ②. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(futonSlab(1.0, 1.0, 0.08, 'soba-s', 0xeeeae0, 'rgba(200,200,200,.2)', 'shima', 0, 0, 0));
      g.add(foldedCloth(0.42, 0.03, 0.32, 0x4e4458, omeshiTex(), 0.1, 0.08, 0.15, 0.05));
      return settle(g);
    },
  });
  const tsukebumiTex = () => tex('tsukebumi', 120, 200, (x, w, h) => {
    x.fillStyle = '#f2e6e2'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(200,120,130,.5)'; x.lineWidth = 1; for (let cx = 104; cx > 10; cx -= 16) { x.beginPath(); x.moveTo(cx, 12); x.lineTo(cx, h - 12); x.stroke(); }
    x.fillStyle = '#2a2026'; x.font = `14px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    vt(x, '오키미 님께', 96, 24, 13); vt(x, '올림', 24, 120, 12);
  });
  R('tsukebumi-zen', {
    name: '다 먹은 밥상 위의 연애편지(야구 선수의 방)', room: '2 천장 위 — 엿보기 ③', kind: 'floor', size: [0.37, 0.26, 0.37],
    desc: '원작 三 「ニキビ面の青年が、運動家にも似合わない臆病さを以て、女中への附文を、食べて了った夕飯のお膳の上へ、のせて見たり、思い返して、引込めて見たり」. 검은 칠 銘々膳(36cm 각, 높이 20cm)에 빈 밥공기·국그릇·접시·젓가락, 그 위에 접은 분홍 便箋 附文 — 겉에 「おきみさま」, 끝에 「まゐる」(하녀 이름과 문구는 게임 창작). 엿보기 비밀 ③. 상태: o.hidden 이면 편지를 거둬들여 상 위에 없다.',
    build: (o = {}) => {
      const g = grp(), u = K.urushi;
      g.add(B(0.36, 0.02, 0.36, u, 0, 0.19, 0, { t: 0.002 }));
      [-1, 1].forEach((s) => g.add(B(0.36, 0.17, 0.02, u, 0, 0.085, s * 0.16, { t: 0.002 })));
      g.add(B(0.37, 0.012, 0.37, 0x8e3a2a, 0, 0.206, 0, { t: 0.0015, edges: false }));
      [[-0.09, -0.08, 0.055], [0.09, -0.08, 0.05], [0.0, 0.09, 0.07]].forEach(([x0, z0, r]) => g.add(lathe([[0, 0], [r * 0.55, 0], [r, 0.04], [r * 0.95, 0.042], [r * 0.5, 0.006], [0, 0.006]], x0 > 0 ? 0x5a2a1e : K.porcelain, x0, 0.212, z0, { seg: 18, t: 0.0015 })));
      [-0.008, 0.008].forEach((dz) => g.add(rod([-0.15, 0.216, 0.15 + dz], [0.08, 0.216, 0.12 + dz], 0.0025, 0x6a4a2a, { ink: false })));
      if (!o.hidden) { g.add(B(0.07, 0.004, 0.12, 0xf2e6e2, 0.1, 0.258, 0.08, { t: 0.0008, ry: 0.3 })); g.add(flat(0.068, 0.118, tsukebumiTex(), 0.1, 0.2605, 0.08, { rz: -0.3 })); }
      return settle(g);
    },
  });
  const oilTex = () => tex('oil', 200, 160, (x, w, h) => {
    x.fillStyle = '#d8cfb8'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#6a7a5a'; x.fillRect(0, 0, w, 70);
    x.fillStyle = '#a8763a'; x.beginPath(); x.ellipse(70, 100, 34, 24, 0, 0, 7); x.fill();
    x.fillStyle = '#c84a3a'; x.beginPath(); x.arc(128, 104, 18, 0, 7); x.fill(); x.fillStyle = '#e8b84a'; x.beginPath(); x.arc(152, 112, 14, 0, 7); x.fill();
    x.strokeStyle = 'rgba(40,30,20,.6)'; x.lineWidth = 2; x.strokeRect(20, 60, 160, 80);
    x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(110, 40, 60, 8);
  });
  R('gaka', {
    name: '여자 미술 학생의 이젤과 편지들', room: '2 천장 위 — 엿보기 ④', kind: 'floor', size: [0.74, 1.61, 1.05],
    desc: '원작 三 「東栄館の二階には一人の女画学生がいたのです」 「五角六角と、複雑した関係」 「本人の真意が、局外者の「屋根裏の散歩者」に丈け、ハッキリと分る」. 방 하나에 세운 세 발 나무 画架와 그리다 만 정물 유화(캔버스 6호), 다다미 위 펼친 유화 물감 상자와 팔레트, 그리고 하숙인들에게서 받은 봉투 다섯 통(관계도 퍼즐 조각, 게임 창작). 엿보기는 사람이 아니라 물건과 행동만 본다(정독 노트 10-3). 상태 없음.',
    build: () => {
      const g = grp(), wd = 0x8a6038;
      g.add(rod([-0.25, 0, 0.18], [-0.04, 1.6, 0.0], 0.016, wd)); g.add(rod([0.25, 0, 0.18], [0.04, 1.6, 0.0], 0.016, wd)); g.add(rod([0, 0, -0.42], [0, 1.5, -0.02], 0.016, wd));
      g.add(B(0.5, 0.025, 0.06, wd, 0, 0.7, 0.13, { rx: -0.13 }));
      g.add(B(0.41, 0.32, 0.02, 0xd8cfb8, 0, 0.88, 0.11, { rx: -0.13, t: 0.002 }));
      g.add(S(0.4, 0.31, oilTex(), 0, 0.88, 0.122, { rx: -0.13 }));
      g.add(B(0.32, 0.04, 0.22, 0x6a4a2a, 0.22, 0.02, 0.45, { t: 0.002 }));
      [[0.12, 0xc84a3a], [0.18, 0x2e4a7a], [0.24, 0xe8b84a], [0.3, 0xe8e4d8]].forEach(([xx, c]) => g.add(C(0.008, 0.008, 0.07, c, xx, 0.05, 0.45, { rx: HP, seg: 8, t: 0.001 })));
      g.add(M(new THREE.CylinderGeometry(0.11, 0.11, 0.006, 20), 0xb89466, -0.15, 0.003, 0.5, { s: [1.3, 1, 1], t: 0.0015 }));
      for (let i = 0; i < 5; i++) { const a = i * 0.6 - 1.2; g.add(B(0.09, 0.003, 0.18, 0xe9dfc6, -0.3 + Math.cos(a) * 0.12, 0.0015 + i * 0.003, 0.2 + Math.sin(a) * 0.1, { t: 0.0006, ry: a })); }
      return settle(g);
    },
  });

  // ======================================================================
  // 2층 복도·계단·공동 세면장·변소 — 이튿날 아침
  // ======================================================================
  R('rouka-yuka', {
    name: '복도 마루널 1간', room: '7 2층 복도 / 4·8 遠藤 방 앞', kind: 'floor', size: [0.91, 0.018, 1.82],
    desc: '원작 六 「早起きの止宿人達が、洗面所へ通う為に廊下を歩く跫音」, 七 「廊下を先頭になって歩きながら」. 폭 半間(0.91m) 복도 바닥 1間: 폭 10.5cm 松 縁甲板 여덟 줄(길이 방향), 신축이라 아직 밝고 삐걱임이 적다(고증 추정). 밑면 y=0. 상태 없음.',
    build: () => {
      const g = grp(), r = rng(141), n = 8, bw = 0.91 / n;
      const bm = grainMat('engo', '#cfa66c', '#9a7444', { vert: true, n: 12, w: 64, h: 512, seed: 143 });
      for (let i = 0; i < n; i++) g.add(B(bw - 0.002, 0.018, 1.82, i % 3 ? 0xffffff : 0xf2e8d8, -0.455 + bw * (i + 0.5), 0.009, 0, { mat: i % 2 ? bm : MC.engo2 || (MC.engo2 = T.mat(0xe8d2b0, { map: bm.map })), edges: false, t: 0.0015 }));
      void r;
      return g;
    },
  });
  const nakaniwaTex = (night) => tex('nakaniwa-' + (night ? 'n' : 'd'), 512, 256, (x, w, h) => {
    x.fillStyle = night ? '#0c1018' : '#c9d2d4'; x.fillRect(0, 0, w, h);
    x.fillStyle = night ? '#141820' : '#6e5e4a'; x.fillRect(0, 40, w, 120);                     // 맞은편 동 2층 벽
    x.fillStyle = night ? '#07080c' : '#4a4e52'; x.beginPath(); x.moveTo(0, 46); x.lineTo(w, 40); x.lineTo(w, 10); x.lineTo(0, 18); x.fill();   // 처마
    for (let i = 0; i < 9; i++) {                                                                 // 맞은편 복도 유리문들
      const x0 = 8 + i * 56, lit = night && [1, 4, 5, 7].includes(i);
      x.fillStyle = lit ? 'rgba(255,214,140,.85)' : (night ? '#1c222c' : '#8a9aa2'); x.fillRect(x0, 62, 48, 70);
      x.strokeStyle = night ? '#05060a' : '#4a3a2a'; x.lineWidth = 3; x.strokeRect(x0, 62, 48, 70); x.beginPath(); x.moveTo(x0 + 24, 62); x.lineTo(x0 + 24, 132); x.moveTo(x0, 96); x.lineTo(x0 + 48, 96); x.stroke();
    }
    x.fillStyle = night ? '#06080a' : '#3f5a38';                                                  // 중정 나무
    [[90, 200, 60], [140, 180, 44], [380, 196, 56], [420, 176, 40]].forEach(([a, b, rr]) => { x.beginPath(); x.ellipse(a, b, rr, rr * 0.7, 0, 0, 7); x.fill(); });
    x.fillStyle = night ? '#0a0b0e' : '#8a8478'; x.fillRect(250, 180, 16, 60); x.fillRect(238, 170, 40, 12);       // 石燈籠
    x.fillStyle = night ? '#08090c' : '#7a6e5a'; x.fillRect(0, 236, w, 20);
  });
  R('rouka-garasudo', {
    name: '복도의 중정 쪽 유리문(허리판 유리문)', room: '7 2층 복도', kind: 'wall', size: [1.92, 2.42, 0.09],
    desc: '원작 三 「廊下を通って、それをするのは…桝型の建物の各方面に人目がある」. 복도의 중정 쪽 1間: 杉 腰板 위로 유리를 끼운 미닫이 유리문 두 짝(가로살 둘). 유리 너머로 중정의 나무와 石燈籠, 맞은편 동의 복도 유리문이 보여 ㅁ자의 어느 쪽에서든 서로 눈에 띈다(배경 그림은 고증 추정). 상태: o.night(밤: 맞은편 몇 칸에 불빛), o.open.',
    build: (o = {}) => {
      const g = grp(), H = 2.42;
      [-1, 1].forEach((s) => g.add(B(0.105, H, 0.0525, 0xffffff, s * 0.91, H / 2, 0.02625, { mat: POST() })));
      g.add(B(1.715, 0.012, 0.09, K.hinoki, 0, 0.006, 0.045));
      g.add(B(1.715, 0.045, 0.09, K.hinoki, 0, 1.7825, 0.045));
      g.add(B(1.715, H - 1.805 - 0.045, 0.033, 0xffffff, 0, (1.805 + H - 0.045) / 2, 0.0165, { mat: SUNA(), edges: false }));
      g.add(B(1.925, 0.045, 0.045, K.sugiD, 0, H - 0.0225, 0.0555));
      const om = MC['nw' + !!o.night] || (MC['nw' + !!o.night] = new THREE.MeshBasicMaterial({ map: nakaniwaTex(!!o.night) }));
      g.add(bsheet(1.715, 1.76, om, 0, 0.88, 0.003));
      const door = (x0, z0) => {
        const d = grp(), w = 0.88, h = 1.748, st = 0.035, fc = 0xb08458;
        add(d, B(st, h, 0.03, fc, -w / 2 + st / 2, h / 2, 0), B(st, h, 0.03, fc, w / 2 - st / 2, h / 2, 0), B(w, 0.04, 0.03, fc, 0, h - 0.02, 0), B(w, 0.06, 0.03, fc, 0, 0.03, 0), B(w, 0.035, 0.03, fc, 0, 0.42, 0));
        d.add(B(w - 2 * st, 0.34, 0.012, 0xffffff, 0, 0.23, 0, { mat: grainMat('koshiita', '#b48a5a', '#7a5a36', { n: 12, seed: 151 }), edges: false }));
        d.add(B(w - 2 * st, h - 0.48, 0.004, 0, 0, 0.44 + (h - 0.48) / 2, 0, { mat: GLASS, ink: false, shadow: false }));
        [0.86, 1.3].forEach((yy) => d.add(B(w - 2 * st, 0.018, 0.02, fc, 0, yy, 0, { t: 0.0015 })));
        d.position.set(x0, 0.012, z0); return d;
      };
      g.add(door(-0.4175, 0.025)); g.add(door(o.open ? -0.4175 : 0.4175, 0.065));
      return g;
    },
  });
  R('kaidan', {
    name: '하숙 계단(1층→2층)', room: '7 2층 복도 끝 계단참', kind: 'floor', size: [0.97, 3.8, 3.07],
    desc: '원작에는 계단 묘사가 없다(五 「夜更けに下宿屋の入口を出る」 정도). 다이쇼 하숙의 곧은 계단(고증 추정): 폭 3尺(0.91m), 층높이 2.9m를 단높이 20.7cm 열네 단(디딤 22cm)으로 오르는 栂 계단, 蹴込板, 양 옆판, 오른쪽에 親柱·손스침·난간동자. 앞(+z)이 1층 첫 단, −z 끝이 2층 바닥 높이(y=2.9). 2층 방에 둘 때는 y=−2.9에 놓아 윗단만 보이게 한다. 상태 없음.',
    build: () => {
      const g = grp(), n = 14, rh = 2.9 / n, go = 0.22, z0 = 1.43, wood = grainMat('tsuga', '#c8a070', '#906a40', { n: 16, seed: 161 });
      for (let i = 1; i <= n; i++) {
        const zr = z0 - (i - 1) * go;
        g.add(B(0.83, rh - 0.03, 0.012, K.sugiD, 0, (i - 1) * rh + (rh - 0.03) / 2, zr - 0.006, { t: 0.002 }));
        if (i < n) g.add(B(0.85, 0.03, go + 0.02, 0xffffff, 0, i * rh - 0.015, zr - go / 2 + 0.01, { mat: wood, t: 0.002 }));
      }
      [-1, 1].forEach((s) => g.add(plank([s * 0.435, 0.12, z0 + 0.02], [s * 0.435, 2.9 - 0.05, -z0 + 0.02], 0.04, 0.3, 0, { mat: wood })));
      const rail = (zz) => 2.9 * (z0 - zz) / (2 * z0) + 0.8;
      g.add(B(0.1, 1.0, 0.1, 0x8a6038, 0.465, 0.5 + 0.207, z0 - 0.1));
      g.add(B(0.1, 0.9, 0.1, 0x8a6038, 0.465, 2.9 + 0.45, -z0 + 0.05));
      g.add(T.ball(0.05, 0x8a6038, 0.465, 1.24, z0 - 0.1, { t: 0.003 }));
      g.add(plank([0.465, rail(z0 - 0.1), z0 - 0.1], [0.465, rail(-z0 + 0.05), -z0 + 0.05], 0.05, 0.05, 0x7a5030));
      for (let i = 1; i < 7; i++) { const zz = z0 - 0.1 - i * 0.4; const step = Math.max(1, Math.ceil((z0 - zz) / go)); g.add(B(0.03, rail(zz) - step * rh, 0.03, 0x8a6038, 0.465, step * rh + (rail(zz) - step * rh) / 2, zz)); }
      return at(g, 0, 2.9, -1.3);
    },
  });
  const MIRROR = T.mat(0xaebcc2, { emissive: 0x18242a });
  const TERRAZZO = () => tmat('terrazzo', 256, 256, (x, w, h) => { x.fillStyle = '#9c9a92'; x.fillRect(0, 0, w, h); speck(x, w, h, 700, '#5a5852', 2.2, 171, 0.3, 0.8); speck(x, w, h, 400, '#e8e4da', 1.8, 172, 0.3, 0.8); speck(x, w, h, 120, '#7a4a3a', 1.6, 173, 0.3, 0.7); });
  function faucet(x0, y0, z0) {
    const g = grp();
    g.add(C(0.012, 0.012, 0.05, K.brass, 0, 0, 0.02, { rx: HP, seg: 12 }));
    g.add(C(0.016, 0.014, 0.04, K.brass, 0, 0, 0.055, { seg: 12 }));
    g.add(rod([0, -0.01, 0.06], [0, -0.06, 0.09], 0.007, K.brass));
    g.add(B(0.05, 0.008, 0.008, K.brass, 0, 0.03, 0.055, { t: 0.001 })); g.add(B(0.008, 0.008, 0.05, K.brass, 0, 0.03, 0.055, { t: 0.001 }));
    g.add(C(0.004, 0.004, 0.012, K.brass, 0, 0.022, 0.055, { seg: 6 }));
    g.position.set(x0, y0, z0); return g;
  }
  R('senmen-nagashi', {
    name: '공동 세면장 개수대(테라초, 수도꼭지 셋)', room: '7 2층 공동 세면장', kind: 'floor', size: [1.83, 1.84, 0.5],
    desc: '원작 六 「早起きの止宿人達が、洗面所へ通う為に廊下を歩く跫音が聞え出すと」 — 2층의 공동 洗面所. 다이쇼 하숙의 긴 人造石研出し(테라초) 개수대(길이 1.82m, 깊이 0.5m, 높이 0.8m, 고증 추정): 받침 셋, 놋쇠 십자 손잡이 수도꼭지 셋과 뒤 수도관, 개수대 위 긴 거울과 선반(가루 치약 봉지 「齒磨」·비누 그릇·양철 컵), 개수대 안의 양철 金盥, 끝 막대의 수건. 상태 없음.',
    build: () => {
      const g = grp(), tz = TERRAZZO(), top = 0.8;
      [-0.8, 0, 0.8].forEach((xx) => g.add(B(0.1, top - 0.16, 0.4, 0xffffff, xx, (top - 0.16) / 2, 0.02, { mat: tz })));
      g.add(B(1.82, 0.04, 0.5, 0xffffff, 0, top - 0.14, 0, { mat: tz }));
      g.add(B(1.82, 0.16, 0.05, 0xffffff, 0, top - 0.08, 0.225, { mat: tz }));
      g.add(B(1.82, 0.16, 0.05, 0xffffff, 0, top - 0.08, -0.225, { mat: tz }));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.16, 0.4, 0xffffff, s * 0.885, top - 0.08, 0, { mat: tz })));
      g.add(B(1.72, 0.005, 0.4, 0x4a4a46, 0, top - 0.117, 0, { ink: false }));
      [-0.6, 0, 0.6].forEach((xx) => g.add(C(0.02, 0.02, 0.003, K.brassD, xx, top - 0.113, 0.02, { seg: 12, ink: false })));
      g.add(B(1.82, 0.32, 0.04, 0xffffff, 0, top + 0.16, -0.23, { mat: tz }));
      g.add(C(0.012, 0.012, 1.8, K.iron, 0, top + 0.23, -0.2, { rz: HP, seg: 10 }));
      [-0.6, 0, 0.6].forEach((xx) => g.add(faucet(xx, top + 0.23, -0.21)));
      g.add(B(1.7, 0.75, 0.02, 0xffffff, 0, 1.47, -0.24, { mat: grainMat('backboard', '#b08a5a', '#7a5a36', { n: 14, seed: 175 }) }));
      g.add(B(1.5, 0.42, 0.006, 0, 0, 1.6, -0.227, { mat: MIRROR, t: 0.002 }));
      g.add(B(1.56, 0.03, 0.02, 0x6a4a2a, 0, 1.39, -0.22)); g.add(B(1.56, 0.03, 0.02, 0x6a4a2a, 0, 1.82, -0.22));
      g.add(B(1.6, 0.02, 0.13, K.sugi, 0, 1.18, -0.17));
      g.add(B(0.07, 0.1, 0.035, 0xe8ddc4, -0.5, 1.24, -0.17, { t: 0.001 }));
      g.add(S(0.06, 0.07, tex('hamigaki', 64, 80, (x, w, h) => { x.fillStyle = '#e8ddc4'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8322a'; x.fillRect(0, 0, w, 14); x.fillStyle = '#1d1a17'; x.font = `bold 20px ${FM}`; x.textAlign = 'center'; vt(x, '치약', w / 2, 34, 20); }), -0.5, 1.24, -0.152));
      g.add(C(0.04, 0.035, 0.015, K.porcelain, -0.2, 1.198, -0.17, { seg: 14 })); g.add(B(0.06, 0.02, 0.035, 0xe8e2c8, -0.2, 1.212, -0.17, { t: 0.001 }));
      g.add(C(0.032, 0.028, 0.08, K.tin, 0.2, 1.23, -0.17, { seg: 14 }));
      g.add(lathe([[0, 0], [0.1, 0], [0.15, 0.06], [0.152, 0.07], [0.146, 0.07], [0.096, 0.006], [0, 0.006]], 0, 0.45, top - 0.115, 0.03, { mat: dmat(0xb8b8b0), seg: 24, t: 0.002 }));
      g.add(C(0.01, 0.01, 0.4, K.sugiD, 0.91, 1.0, 0.0, { rx: HP, seg: 8 }));
      g.add(B(0.006, 0.5, 0.32, 0xece6d6, 0.915, 0.76, 0.0, { t: 0.001 }));
      return at(g, -0.3, top - 0.11, 0.03);
    },
  });
  R('benjo-kobetsu', {
    name: '공동 변소 한 칸(쪼그려 앉는 사기 변기)', room: '7 2층 공동 변소', kind: 'floor', size: [0.91, 2.1, 1.37],
    desc: '원작 五 「遠藤が便所に立って行きました。それはもう、夜の十時頃」 — 이 틈에 병을 훔친다. 다이쇼 하숙 2층의 공동 변소 한 칸(고증 추정): 폭 0.91×깊이 1.37m 杉 판자 칸, 한 단(12cm) 높인 마루에 흰 사기 和式 便器와 金隠し, 벽 선반의 落し紙 상자, 위에 환기 격자를 낸 여닫이 板戸와 안쪽 掛金. 汲み取り식이라 크레졸 냄새(설계서). 상태: o.open(문이 안으로 열림).',
    build: (o = {}) => {
      const g = grp(), W = 0.91, D = 1.37, H = 2.1, pm = grainMat('benjo-ita', '#b89466', '#7e5c38', { n: 16, seed: 181 });
      [-1, 1].forEach((s) => g.add(B(0.018, H, D, 0xffffff, s * (W / 2 - 0.009), H / 2, 0, { mat: pm })));
      g.add(B(W, H, 0.018, 0xffffff, 0, H / 2, -D / 2 + 0.009, { mat: pm }));
      g.add(B(W - 0.036, 0.12, D - 0.12, K.sugiL, 0, 0.06, -0.05, { t: 0.003 }));
      g.add(B(W - 0.036, 0.12, 0.02, K.sugiD, 0, 0.06, D / 2 - 0.11));
      const bx = 0, bz = -0.2, by = 0.12;
      g.add(M(new THREE.CylinderGeometry(0.13, 0.11, 0.06, 24, 1, true), dmat(K.porcelain), bx, by + 0.03, bz, { s: [1, 1, 2.0], t: 0.002 }));
      g.add(M(new THREE.TorusGeometry(0.13, 0.012, 8, 28), K.porcelain, bx, by + 0.06, bz, { rx: HP, s: [1, 2.0, 1], t: 0.002 }));
      g.add(M(new THREE.CircleGeometry(0.11, 24), DARK, bx, by + 0.005, bz, { rx: -HP, s: [1, 1, 2.0], ink: false }));
      g.add(M(new THREE.SphereGeometry(0.13, 18, 10, 0, PI, 0, HP), dmat(K.porcelain), bx, by + 0.06, bz - 0.24, { rx: -HP, s: [1, 1, 0.9], t: 0.002 }));
      g.add(B(0.25, 0.012, 0.18, K.sugiD, W / 2 - 0.15, 1.0, -0.4));
      g.add(B(0.2, 0.08, 0.14, 0x9a7a52, W / 2 - 0.15, 1.046, -0.4, { t: 0.002 }));
      g.add(B(0.18, 0.02, 0.12, 0x8e8a80, W / 2 - 0.15, 1.096, -0.4, { t: 0.001 }));
      g.add(B(0.06, H, 0.06, K.sugiD, -W / 2 + 0.03, H / 2, D / 2 - 0.03)); g.add(B(0.06, H, 0.06, K.sugiD, W / 2 - 0.03, H / 2, D / 2 - 0.03));
      g.add(B(W, 0.06, 0.06, K.sugiD, 0, 1.83, D / 2 - 0.03));
      for (let i = 0; i < 6; i++) g.add(B(0.012, 0.2, 0.02, K.sugiD, -0.34 + i * 0.136, 1.96, D / 2 - 0.03, { t: 0.0015 }));
      const door = grp(), dw = 0.79, dh = 1.78;
      door.add(B(dw, dh, 0.025, 0xffffff, dw / 2, dh / 2, 0, { mat: pm }));
      [0.3, 1.4].forEach((yy) => door.add(B(dw - 0.04, 0.06, 0.012, K.sugiD, dw / 2, yy, 0.018)));
      door.add(torus(0.018, 0.003, K.iron, dw - 0.06, 0.95, 0.03, { ts: 10 }));
      door.add(B(0.05, 0.008, 0.008, K.iron, dw - 0.06, 0.95, -0.02, { t: 0.001 }));
      door.position.set(-dw / 2, 0.02, D / 2 - 0.03); if (o.open) door.rotation.y = 1.4; g.add(door);
      return g;
    },
  });
  R('asagao', {
    name: '소변기(나팔꽃형)', room: '7 2층 공동 변소', kind: 'wall', size: [0.34, 1, 0.36],
    desc: '다이쇼~쇼와 초 공동 변소의 흰 사기 「朝顔」 소변기(고증 추정): 나팔꽃처럼 벌어진 입(지름 32cm)이 비스듬히 위를 보고 벽판에 붙어 있다. 아래로 무쇠 배수관이 바닥 홈통까지. 높이 입 가운데 0.78m. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(B(0.34, 1.0, 0.015, 0xffffff, 0, 0.5, 0.0075, { mat: grainMat('asagao-ita', '#b89466', '#7e5c38', { n: 10, seed: 191 }) }));
      const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([0.025 + Math.pow(t, 1.6) * 0.135, t * 0.3]); }
      const fun = M(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 26), dmat(K.porcelain), 0, 0, 0, { t: 0.003, rx: 0.75 });
      fun.position.set(0, 0.72, 0.18); g.add(fun);
      g.add(torus(0.16, 0.009, K.porcelain, 0, 0.783, 0.234, { rx: -(HP - 0.75), ts: 28 }));
      g.add(rod([0, 0.57, 0.035], [0, 0.05, 0.035], 0.022, K.iron));
      g.add(B(0.3, 0.05, 0.2, 0x6e6b64, 0, 0.025, 0.12));
      return g;
    },
  });
  R('chouzu-ki', {
    name: '매단 손 씻는 물통과 수건걸이', room: '7 2층 공동 변소 앞', kind: 'wall', size: [0.34, 0.87, 0.23],
    desc: '변소 앞 손 씻는 양철 吊り 手水器(고증 추정): 벽판에 매단 원통 물통(지름 18cm, 높이 28cm, 뚜껑), 밑의 꼭지를 손바닥으로 밀어 올리면 물이 조금씩 나온다. 아래 사기 받침 그릇과 배수 깔때기, 옆에 대나무 수건걸이와 젖은 手拭い. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(B(0.3, 0.8, 0.02, 0xffffff, -0.04, 1.05, 0.01, { mat: grainMat('chouzu-ita', '#b89466', '#7e5c38', { n: 10, seed: 193 }) }));
      g.add(B(0.04, 0.04, 0.13, K.iron, -0.04, 1.33, 0.085));
      g.add(C(0.09, 0.09, 0.28, K.tin, -0.04, 1.14, 0.12, { seg: 22 }));
      g.add(C(0.094, 0.094, 0.02, K.tinD, -0.04, 1.29, 0.12, { seg: 22 }));
      g.add(T.ball(0.012, K.tinD, -0.04, 1.31, 0.12, { t: 0.001 }));
      [1.06, 1.22].forEach((yy) => g.add(torus(0.091, 0.003, K.tinD, -0.04, yy, 0.12, { rx: HP, ts: 22, ink: false })));
      g.add(lathe([[0.03, 0], [0.012, -0.02], [0.006, -0.03], [0.006, -0.06], [0, -0.06]], K.tinD, -0.04, 1.0, 0.12, { seg: 12, t: 0.0015 }));
      g.add(B(0.26, 0.02, 0.2, K.sugiD, -0.04, 0.78, 0.11));
      g.add(lathe([[0, 0], [0.07, 0], [0.11, 0.05], [0.105, 0.05], [0.066, 0.006], [0, 0.006]], 0, -0.04, 0.79, 0.12, { mat: dmat(K.porcelain), seg: 22, t: 0.0015 }));
      g.add(rod([0.14, 1.0, 0.03], [0.14, 1.0, 0.18], 0.008, 0x9a8a4a));
      g.add(B(0.006, 0.42, 0.09, 0xe9e3d3, 0.145, 0.79, 0.13, { t: 0.001 }));
      g.add(S(0.088, 0.4, tex('tenugui', 64, 256, (x, w, h) => { x.fillStyle = '#e9e3d3'; x.fillRect(0, 0, w, h); x.fillStyle = '#2e4a7a'; for (let j = 0; j < h; j += 32) { x.fillRect(0, j, w, 6); } }), 0.149, 0.79, 0.13, { ry: HP }));
      return g;
    },
  });
  R('hashira-dokei', {
    name: '복도 괘종시계', room: '7 2층 복도(계단참)', kind: 'wall', size: [0.32, 0.74, 0.12],
    desc: '하숙 복도 계단참의 태엽 柱時計(고증 추정 — 원작에는 없다. 이튿날 아침의 시각 퍼즐용 게임 배치): 니스 칠 나무 상자, 위는 둥근 유리 문자판(로마 숫자), 아래는 유리문 너머 놋쇠 흔들이. 문자판 가운데 1.95m에 건다. 상태: o.time=\'HH:MM\'(기본 \'06:00\').',
    build: (o = {}) => {
      const g = grp(), cy = 1.95, [hh, mm] = String(o.time || '06:00').split(':').map(Number), wc = 0x5a3620;
      g.add(B(0.3, 0.3, 0.11, wc, 0, cy, 0.055));
      g.add(B(0.32, 0.04, 0.12, 0x4a2a18, 0, cy + 0.17, 0.06));
      g.add(B(0.22, 0.03, 0.08, 0x4a2a18, 0, cy + 0.205, 0.05));
      g.add(S(0.22, 0.22, tex('hashira-face', 256, 256, (x, w, h) => {
        x.fillStyle = '#4a2a18'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#efe8d6'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
        x.strokeStyle = '#2a2420'; x.lineWidth = 2; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke();
        for (let i = 0; i < 60; i++) { const a = i * PI / 30, r0 = i % 5 ? 106 : 100; x.lineWidth = i % 5 ? 1 : 3; x.beginPath(); x.moveTo(128 + Math.sin(a) * r0, 128 - Math.cos(a) * r0); x.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112); x.stroke(); }
        x.fillStyle = '#1d1a16'; x.font = `bold 20px ${FE}`; x.textAlign = 'center'; x.textBaseline = 'middle';
        ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i * PI / 6; x.fillText(s, 128 + Math.sin(a) * 82, 128 - Math.cos(a) * 82); });
      }), 0, cy, 0.1105));
      g.add(torus(0.112, 0.008, K.brass, 0, cy, 0.112, { ts: 30 }));
      const hand = (len, wd, ang) => { const p = grp(); p.position.set(0, cy, 0.115); p.rotation.z = -ang; p.add(B(wd, len, 0.003, 0x14110e, 0, len / 2 - 0.01, 0, { ink: false })); return p; };
      g.add(hand(0.065, 0.01, ((hh % 12) + mm / 60) * PI / 6)); g.add(hand(0.09, 0.006, mm * PI / 30));
      g.add(B(0.26, 0.34, 0.1, wc, 0, cy - 0.32, 0.05));
      g.add(B(0.18, 0.26, 0.004, 0, 0, cy - 0.32, 0.101, { mat: gmat(0xc8d4d0, 0.3), ink: false }));
      g.add(B(0.005, 0.2, 0.004, K.brass, 0, cy - 0.29, 0.08, { ink: false }));
      g.add(C(0.032, 0.032, 0.006, K.brass, 0, cy - 0.4, 0.082, { rx: HP, seg: 18 }));
      g.add(B(0.12, 0.03, 0.06, 0x4a2a18, 0, cy - 0.505, 0.04));
      return g;
    },
  });

  // ======================================================================
  // 0. 프롤로그 — 浅草 活動小屋 사이 뒷골목과 공동변소 뒤 공터
  // ======================================================================
  const tinTex = () => tex('totan', 512, 256, (x, w, h) => {
    x.fillStyle = '#6e6c66'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 10) { const gr = x.createLinearGradient(i, 0, i + 10, 0); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(0.5, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(0,0,0,.35)'); x.fillStyle = gr; x.fillRect(i, 0, 10, h); }   // 波板
    const r = rng(201);
    for (let i = 0; i < 26; i++) { const x0 = r() * w, len = 40 + r() * 140; const gr = x.createLinearGradient(0, 0, 0, len); gr.addColorStop(0, 'rgba(120,60,30,.55)'); gr.addColorStop(1, 'rgba(120,60,30,0)'); x.fillStyle = gr; x.fillRect(x0, r() * 60, 3 + r() * 6, len); }   // 녹물
    x.fillStyle = 'rgba(30,26,22,.8)'; for (let j = 18; j < h; j += 80) for (let i = 5; i < w; i += 40) x.fillRect(i, j, 2, 2);
  });
  const posterTex = (k) => tex('poster-' + k, 160, 240, (x, w, h) => {
    const P = {
      a: { bg: '#d8c8a0', fg: '#1d1a17', ac: '#a8322c', l: ['여도적', '프로테아'], s: '6구 전기관' },
      b: { bg: '#e0d8c0', fg: '#1d1a17', ac: '#2e4a7a', l: ['연속 모험', '대활극'], s: '활동사진' },
      c: { bg: '#c8b888', fg: '#2a1a10', ac: '#7a2a1e', l: ['신파 비극', '주야 2회'], s: '입장료 30전' },
    }[k];
    x.fillStyle = P.bg; x.fillRect(0, 0, w, h);
    x.fillStyle = P.ac; x.fillRect(0, 0, w, 36); x.fillStyle = '#efe6cf'; x.font = `bold 20px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('활동사진', w / 2, 19);
    x.fillStyle = P.fg; x.font = `bold 26px ${FM}`; P.l.forEach((s, i) => vt(x, s, w / 2 + 22 - i * 44, 56, 26, 1.05));
    if (k === 'a') { x.fillStyle = '#1d1a17'; x.beginPath(); x.ellipse(40, 150, 14, 40, 0, 0, 7); x.fill(); x.beginPath(); x.arc(40, 102, 12, 0, 7); x.fill(); }
    x.fillStyle = P.ac; x.font = `12px ${FM}`; x.fillText(P.s, w / 2, h - 16);
    x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.moveTo(w, h - 50); x.lineTo(w - 40, h); x.lineTo(w, h); x.fill();   // 찢긴 귀퉁이
    speck(x, w, h, 80, '#5a4a30', 2, k.charCodeAt(0), 0.05, 0.2);
  });
  const chalkArrowTex = () => tex('chalk-arrow', 256, 96, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.strokeStyle = 'rgba(240,238,228,.9)'; x.lineWidth = 7; x.lineCap = 'round';
    const r = rng(207); x.beginPath(); x.moveTo(16, 50); for (let i = 1; i <= 8; i++) x.lineTo(16 + i * 24, 50 + (r() - 0.5) * 4); x.stroke();
    x.beginPath(); x.moveTo(206, 50); x.lineTo(176, 24); x.moveTo(206, 50); x.lineTo(178, 78); x.stroke();
    x.lineWidth = 2; x.strokeStyle = 'rgba(240,238,228,.4)'; for (let i = 0; i < 20; i++) { x.beginPath(); const xx = 20 + r() * 190; x.moveTo(xx, 46 + r() * 8); x.lineTo(xx + 6, 47 + r() * 8); x.stroke(); }
  });
  R('barrack-kabe', {
    name: '활동사진관 뒤 함석벽(판잣집)', room: '0 프롤로그 浅草 뒷골목', kind: 'wall', size: [3.74, 3.2, 0.12],
    desc: '원작 一 「おもちゃ箱をぶちまけて、その上から色々のあくどい絵具をたらしかけた様な浅草の遊園地」 「活動小屋と活動小屋の間の、人一人漸く通れる位の細い暗い路地」 「白墨でその辺の壁に矢の印を書いて廻ったり」. 관동대지진(1923) 뒤 급히 다시 세운 浅草 六区 活動小屋의 뒷벽(고증 추정): 나무 기둥에 녹슨 함석 波板, 아래 杉 下見板, 위 갓널, 찢긴 활동사진 포스터 셋(「女賊プロテア」 재상영 등, 문구는 게임 창작). 두 장을 0.7m 띄워 마주 세우면 골목. 상태: o.arrow=false 면 분필 화살표를 지운다, o.flip 이면 화살표가 왼쪽을 향한다.',
    build: (o = {}) => {
      const g = grp(), W = 3.64, H = 3.2;
      const tm = MC.totan || (MC.totan = T.mat(0xffffff, { map: tinTex() }));
      g.add(B(W, H - 0.45, 0.02, 0xffffff, 0, 0.45 + (H - 0.45) / 2, 0.05, { mat: tm, edges: false }));
      g.add(B(W, 0.45, 0.025, 0xffffff, 0, 0.225, 0.05, { mat: grainMat('shitami', '#6a5a46', '#3a2e22', { n: 10, seed: 211, dust: 80 }) }));
      for (let i = 0; i < 4; i++) g.add(B(W, 0.012, 0.012, 0x4a3e30, 0, 0.06 + i * 0.11, 0.068, { t: 0.0015 }));
      [-W / 2, 0, W / 2].forEach((xx) => g.add(B(0.1, H, 0.1, 0x5a4a38, xx, H / 2, 0.05)));
      g.add(B(W + 0.1, 0.06, 0.12, 0x4a3e30, 0, H - 0.03, 0.06));
      [['a', -1.1, 1.55, 0.04], ['b', -0.55, 1.6, -0.05], ['c', 0.9, 1.45, 0.06]].forEach(([k, xx, yy, rz]) => g.add(S(0.5, 0.75, posterTex(k), xx, yy, 0.062, { rz })));
      if (o.arrow !== false) g.add(asheet(0.55, 0.2, chalkArrowTex(), 0.6, 1.2, 0.0625, { ry: o.flip ? PI : 0 }));
      g.add(rod([1.5, 3.1, 0.08], [1.5, 0.1, 0.08], 0.03, 0x4a4a46));
      return g;
    },
  });
  R('kouen-bench', {
    name: '아사쿠사 공원 벤치(암호 쪽지)', room: '0 프롤로그 공원', kind: 'floor', size: [1.8, 0.85, 0.57],
    desc: '원작 一 「妙な暗号文を書いた紙切れを…公園のベンチの板の間へ挟んで置いて、樹蔭に隠れて、誰かがそれを発見するのを待構えていたり」. 다이쇼 공원의 긴 의자(길이 1.8m, 고증 추정): 무쇠 다리 틀 둘, 앉음 널 셋과 등널 둘(페인트 벗겨진 녹색). 상태: o.note 면 앉음 널 사이에 접은 종이가 1cm 삐져나와 있다(ango-memo).',
    build: (o = {}) => {
      const g = grp(), iron = 0x2a2c2a, slat = grainMat('bench', '#5a6a4a', '#2e3a26', { n: 10, seed: 221, dust: 60 });
      [-0.8, 0.8].forEach((xx) => {
        g.add(rod([xx, 0, 0.24], [xx, 0.42, 0.2], 0.018, iron));
        g.add(rod([xx, 0, -0.24], [xx, 0.42, -0.2], 0.018, iron));
        g.add(rod([xx, 0.4, 0.24], [xx, 0.4, -0.22], 0.016, iron));
        g.add(rod([xx, 0.42, -0.2], [xx, 0.84, -0.3], 0.016, iron));
        g.add(tube([[xx, 0.42, 0.22], [xx, 0.6, 0.18], [xx, 0.64, 0.0], [xx, 0.63, -0.18]], 0.014, iron, { ts: 16, rs: 6 }));
        g.add(T.ball(0.022, iron, xx, 0.6, 0.2, { t: 0.002 }));
      });
      [-0.12, 0.0, 0.12].forEach((zz) => g.add(B(1.8, 0.03, 0.1, 0xffffff, 0, 0.43, zz, { mat: slat })));
      [0.62, 0.76].forEach((yy, i) => g.add(B(1.8, 0.1, 0.025, 0xffffff, 0, yy, -0.24 - i * 0.03, { mat: slat, rx: -0.2 })));
      if (o.note) g.add(B(0.07, 0.03, 0.002, 0xeee8d6, 0.3, 0.44, -0.06, { t: 0.0006, rz: 0.08 }));
      return at(g, 0.3, 0.45, -0.06);
    },
  });
  const angoTex = () => tex('ango', 200, 280, (x, w, h) => {
    x.fillStyle = '#ece4cc'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(150,130,90,.4)'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
    speck(x, w, h, 60, '#9a8a60', 2, 231, 0.05, 0.15);
    x.fillStyle = '#1e1a22'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 22px ${FM}`;
    [['33', '15', '44'], ['44', '7', '12'], ['33', '2', '47']].forEach((col, i) => { const cx = w - 44 - i * 52; col.forEach((s, j) => x.fillText(s, cx, 34 + j * 74 + 11)); });   // 세로 줄 안에서 두 자리 수는 가로로(12-03)
    x.fillStyle = 'rgba(168,50,44,.8)'; x.font = `11px ${FM}`; x.fillText('이로하', 30, h - 18);
  });
  R('ango-memo', {
    name: '벤치에 끼워 둔 암호 쪽지(게임 창작)', room: '0 프롤로그 공원', kind: 'hand', size: [0.12, 0.011, 0.17],
    desc: '원작 一 「妙な暗号文を書いた紙切れを――それにはいつも恐ろしい殺人に関する事柄などを認めてあるのです――公園のベンチの板の間へ挟んで置いて」. 반으로 접었다 편 半紙 쪽지(12×17cm). 세로로 쓴 한자 숫자 「三三 一五 四四 / 四四 七 一二 / 三三 二 四七」과 귀퉁이의 붉은 「いろは」 — いろは 순번 암호로, 풀면 「こよひ ひとを ころす」(게임 창작 프롤로그 퍼즐). 상태 없음.',
    build: () => {
      const g = grp(), t0 = angoTex();
      [-1, 1].forEach((s) => g.add(B(0.12, 0.0008, 0.085, K.paper, 0, 0.002 + (s > 0 ? 0.004 : 0), s * 0.0425, { t: 0.0005, rx: s * 0.06 })));
      const top = T.sheet(0.12, 0.085, null, 0, 0.0035 + 0.0045, 0.0425, { rx: -HP + 0.06, ink: false }); top.material = T.mat(0xffffff, { map: t0 }); top.geometry.attributes.uv.setY(0, 0.5); top.geometry.attributes.uv.setY(1, 0.5); g.add(top);
      const bot = T.sheet(0.12, 0.085, null, 0, 0.0035, -0.0425, { rx: -HP - 0.06, ink: false }); bot.material = top.material.clone(); bot.geometry.attributes.uv.setY(2, 0.5); bot.geometry.attributes.uv.setY(3, 0.5); g.add(bot);
      return settle(g);
    },
  });
  R('hakuboku', {
    name: '분필', room: '0 프롤로그 浅草 뒷골목', kind: 'hand', size: [0.084, 0.011, 0.02],
    desc: '원작 一 「白墨でその辺の壁に矢の印を書いて廻ったり」. 흰 분필 한 자루(길이 7.8cm, 지름 1.1cm), 한쪽 끝이 비스듬히 닳았고 하얀 가루가 묻었다. 상태 없음.',
    build: () => {
      const g = grp();
      g.add(C(0.0055, 0.0055, 0.068, 0xf2efe6, -0.005, 0.0055, 0, { rz: HP, seg: 14, t: 0.0008 }));
      g.add(M(new THREE.CylinderGeometry(0.0025, 0.0055, 0.01, 14), 0xf2efe6, 0.034, 0.0055, 0, { rz: HP, t: 0.0008 }));
      g.add(bsheet(0.03, 0.02, lmatT(0xf2efe6, 0.35), 0.03, 0.0003, 0.004, { rx: -HP }));
      return settle(g);
    },
  });
  R('kyoudou-benjo-asakusa', {
    name: '아사쿠사 공동변소(뒤쪽 공터에서 본 모습)', room: '0 프롤로그 공동변소 뒤 공터', kind: 'floor', size: [3.05, 2.89, 2.32],
    desc: '원작 一 「共同便所の背後などにある、浅草にもこんな余裕があるのかと思われる様な、妙にガランとした空地を好んでさ迷いました」. 다이쇼 浅草公園의 목조 공동변소(2.7×1.8×2.6m, 고증 추정): 비바람에 바랜 下見板, 기와 박공지붕, 앞(+z)이 공터 쪽 뒷벽 — 높은 無双窓 환기창과 바닥의 汲み取り口 작은 문, 옆벽 세로 간판 「共同便所」. 상태: o.arrow 면 뒷벽에 분필 화살표.',
    build: (o = {}) => {
      const g = grp(), W = 2.7, D = 1.8, H = 2.2, wm = grainMat('benjo-shitami', '#7a6a54', '#3e3226', { n: 14, seed: 241, dust: 120 });
      g.add(B(W, H, D, 0xffffff, 0, H / 2, 0, { mat: wm }));
      for (let i = 0; i < 12; i++) g.add(B(W + 0.01, 0.014, 0.012, 0x4a3e30, 0, 0.1 + i * 0.18, D / 2 + 0.004, { t: 0.0015, edges: false }));
      const tile = MC.kawara || (MC.kawara = T.mat(0xffffff, { map: tex('kawara', 256, 128, (x, w, h) => { x.fillStyle = '#3e4044'; x.fillRect(0, 0, w, h); for (let j = 0; j < h; j += 16) for (let i = 0; i < w; i += 24) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(i, j + 12, 24, 4); x.fillStyle = 'rgba(255,255,255,.08)'; x.beginPath(); x.arc(i + 12, j + 8, 10, PI, 0); x.fill(); } }) }));
      const ang = 0.5, sl = (D / 2 + 0.25) / Math.cos(ang);
      [-1, 1].forEach((s) => g.add(B(W + 0.3, 0.05, sl, 0xffffff, 0, H + Math.sin(ang) * sl / 2, s * Math.cos(ang) * sl / 2, { mat: tile, rx: s * ang })));
      g.add(C(0.07, 0.07, W + 0.35, 0x34363a, 0, H + Math.sin(ang) * sl, 0, { rz: HP, seg: 10 }));
      g.add(B(1.0, 0.24, 0.04, 0x3a3026, 0.4, 1.85, D / 2 + 0.02));
      for (let i = 0; i < 9; i++) g.add(B(0.05, 0.2, 0.03, 0x5a4a38, 0.4 - 0.45 + i * 0.112, 1.85, D / 2 + 0.045, { t: 0.002 }));
      g.add(B(0.55, 0.42, 0.04, 0x4a3a2a, -0.6, 0.25, D / 2 + 0.02));
      g.add(B(0.06, 0.08, 0.02, K.iron, -0.36, 0.32, D / 2 + 0.05, { t: 0.001 }));
      g.add(B(0.02, 0.9, 0.24, 0xe8e0c8, W / 2 + 0.012, 1.4, 0.4, { t: 0.0015 }));
      g.add(S(0.22, 0.86, tex('benjo-sign', 64, 256, (x, w, h) => { x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d1a17'; x.font = `bold 40px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; vt(x, '공동변소', w / 2, 34, 40, 1.15); }), W / 2 + 0.023, 1.4, 0.4, { ry: HP }));
      if (o.arrow) g.add(asheet(0.55, 0.2, chalkArrowTex(), 0.2, 1.1, D / 2 + 0.008));
      return g;
    },
  });
  R('kouen-ki', {
    name: '아사쿠사 공원의 은행나무(숨는 그늘)', room: '0 프롤로그 공원', kind: 'floor', size: [3.56, 5.94, 2.87],
    desc: '원작 一 「樹蔭に隠れて、誰かがそれを発見するのを待構えていたり」. 浅草公園의 은행나무 한 그루(높이 약 6m, 줄기 지름 35cm, 고증 추정 — 수종은 원작에 없음). 갈라진 껍질의 줄기, 굵은 가지 셋, 봄의 연두 새잎 덩어리, 뿌리 둘레 흙. 상태: o.night 면 잎이 짙은 그늘색.',
    build: (o = {}) => {
      // 봄의 연두 새잎 은행나무(밤에는 그늘색), 뿌리 둘레 흙
      const leaves = o.night ? ['#1e2a1c', '#18221a', '#24301f'] : ['#8aa04a', '#7c9444', '#6f8a3a', '#9bb257'];
      const g = G.Toon.tree({ species: 'ginkgo', height: 5.94, width: 3.56, depth: 2.87, seed: o.seed || 8, leaves, bark: '#5a4a3a' });
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.75, 0.04, 18), G.Toon.mat(0x5a4a36));
      soil.position.y = 0.02; g.add(soil);
      return g;
    },
  });
  R('denchu', {
    name: '나무 전봇대와 갓 가로등', room: '0 프롤로그 浅草 뒷골목·공터', kind: 'floor', size: [0.9, 5.5, 0.96],
    desc: '1920년대 浅草 뒷길의 杉 통나무 전봇대(높이 5.5m, 밑동 지름 20cm, 아래 1m는 방부 콜타르, 고증 추정): 꼭대기 腕木에 사기 碍子 넷과 전선 토막, 3.6m 높이 쇠 팔에 흰 법랑 갓 백열등, 번호판 「六區 一二三」(게임 창작). 골목의 유일한 빛. 상태: o.lit=false 면 꺼짐.',
    build: (o = {}) => {
      const g = grp(), lit = o.lit !== false;
      g.add(C(0.08, 0.1, 5.5, 0x7a6a54, 0, 2.75, 0, { seg: 14 }));
      g.add(C(0.101, 0.101, 1.0, 0x2a2420, 0, 0.5, 0, { seg: 14, ink: false }));
      g.add(B(0.9, 0.08, 0.1, 0x5a4a38, 0, 5.25, 0));
      [-0.38, -0.18, 0.18, 0.38].forEach((xx) => { g.add(C(0.006, 0.006, 0.1, K.iron, xx, 5.33, 0, { seg: 6 })); g.add(lathe([[0, 0], [0.03, 0], [0.028, 0.04], [0.018, 0.07], [0, 0.07]], K.porcelain, xx, 5.37, 0, { seg: 12, t: 0.0015 })); });
      g.add(rod([0, 3.55, 0.08], [0, 3.6, 0.65], 0.015, K.iron));
      g.add(rod([0, 3.4, 0.09], [0, 3.58, 0.45], 0.01, K.iron));
      g.add(lathe([[0.03, 0.1], [0.06, 0.08], [0.17, 0.02], [0.18, 0.0]], 0, 0, 3.47, 0.68, { mat: dmat(0xe8e4d8), seg: 22, t: 0.003 }));
      g.add(lit ? glowBox(0xffe8b0, 0.05, 0.06, 0.05, 0, 3.47, 0.68) : T.ball(0.03, 0xd9d4c4, 0, 3.49, 0.68, { t: 0.001 }));
      g.add(B(0.12, 0.18, 0.01, 0xe8e0c8, 0, 2.0, 0.1, { t: 0.001 }));
      g.add(S(0.11, 0.17, tex('denchu-no', 64, 96, (x, w, h) => { x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d1a17'; x.font = `bold 16px ${FM}`; x.textAlign = 'center'; x.textBaseline = 'middle'; vt(x, '6구', w / 2, 16, 16); x.font = `12px ${FM}`; vt(x, '123', w / 2, 52, 12); }), 0, 2.0, 0.106));
      return g;
    },
  });
})();
