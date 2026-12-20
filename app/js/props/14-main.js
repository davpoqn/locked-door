// 〈마인〉 소품 — 원작: 마인(魔人) (김내성, 조선일보 1939). 근거: research/originals/14-main.md, design/themes/14-main.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0·y=0은 방바닥.
// 매다는 소품(샹들리에·전등·천장판·새초롱)과 단면 소품(벼랑·계단)은 밑면 y=0으로 만들고 설계서의 높이에 올린다.
// 글자는 정독 노트에 옮긴 위키문헌 원문 표기 그대로(1930년대 맞춤법·장음 부호 '─'). 원작에 없는 글자는 설계서에 고증 추정으로 적었다.
// 수위: 살해 장면·시신은 만들지 않는다(설계서 「수위 처리 방안」).
(() => {
  const T = G.Toon;
  const ID = '14-main';
  G.PropLib.theme(ID, { title: '마인', desc: '1938년 경성 — 명수대·삼청동 양옥, 태평통 막다른 골목, 부민관, ×천 부부암, 노조미 이등객실, M백화점 광고 풍선, 홍제리 초가' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, HP = PI / 2;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    plaster: 0xe4dccb, damask: 0xcdbf98, oak: 0x8a6440, oakD: 0x5e4128, oakL: 0xa27a50,
    mahog: 0x4a2a1c, mahogD: 0x33190f, walnut: 0x5a3c28, walnutD: 0x3f2a1c, ebony: 0x1f1915, teak: 0x7a5233,
    marble: 0xd8d2c4, marbleD: 0xa9a294, brass: 0xb08d4a, brassD: 0x7a6232, nickel: 0xb9b8b0, silver: 0xc3c4c2,
    iron: 0x34312d, ironL: 0x55524c, gold: 0xc4a24c, gilt: 0xa3843f, bronze: 0x7a6a3e, copper: 0x9a5f3c,
    cast: 0xece8de, castD: 0xd2ccbe, ju: 0xb8412c, juD: 0x8e2f22, bloodP: 0xa8382e, amnok: 0x2f4a3a, velvetG: 0x34473a,
    seat2: 0x3e5a55, sheetW: 0xf1eee6, pink: 0xd9aaa6, hanji: 0xe8dfc8, wongoji: 0xefe9da, news: 0xddd5c2,
    jangpan: 0xc8964e, jangpanD: 0x9a6a34, straw: 0xa8925e, strawD: 0x7a6a44, mud: 0xa88c68, mudL: 0xd8cfbc,
    granite: 0x9c978d, rock: 0x8a8478, rockD: 0x6e695f, concrete: 0x9a968d, concreteD: 0x7d7a73, stone: 0x857f74,
    pine: 0x3d5a3a, pineD: 0x2f4630, bark: 0x5a4636, ginkgo: 0x6f8f3a, ginkgoD: 0x55732c, willow: 0x7a9a4a, willowD: 0x5e7c38,
    tile: 0x4e5053, dcG: 0x3f6b5a, dcR: 0x8a3a2a, han: 0x3b4a50, road: 0x4a4a48, rail: 0x5a5a58,
    black: 0x151515, white: 0xf1eee6, cream: 0xe9e1cc, leather: 0x5b3a26, leatherK: 0x231d19, cloth: 0x8d846f, linen: 0xe8e2d4,
    dust: 0xa59d8e, soil: 0x6b5a44, grass: 0x5d7a3e, water: 0x3e5a4e, waterD: 0x2a3f36, felt: 0x3a5a3e, rubber: 0x2a2826,
    porcelain: 0xf2efe8, celadon: 0x9fb8a0, glassBr: 0x6b3f1e, bamboo: 0xb59a5c, pinewood: 0xb08a5c, pinewoodD: 0x7a5a3c,
  };
  const GLASS = T.mat(0xc9dadb, { transparent: true, opacity: 0.22, depthWrite: false });
  const CRYSTAL = T.mat(0xe8f0f4, { transparent: true, opacity: 0.6 });
  const MIRROR = T.mat(0xaebcc2, { emissive: 0x18242a });
  const DARK = new THREE.MeshBasicMaterial({ color: 0x0b0a09 });
  const LIT = new THREE.MeshBasicMaterial({ color: 0xfff1d0 });
  const FLAME = new THREE.MeshBasicMaterial({ color: 0xffc25a });

  // ---------- 도우미 ----------
  const add = (g, ...ps) => { ps.forEach((p) => p && g.add(p)); return g; };
  const grp = (...ps) => add(new THREE.Group(), ...ps);
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  const B = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.008 }, o));    // 가구 부품
  const S = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.0025 }, o));  // 손 소품 부품
  const L = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.014 }, o));   // 건물 구조
  const Y = (rt, rb, h, c, x, y, z, o) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: 0.005 }, o));
  const sY = (rt, rb, h, c, x, y, z, o) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: 0.0015 }, o));
  const ball = (r, c, x, y, z, o) => T.ball(r, c, x, y, z, Object.assign({ t: Math.min(0.006, r * 0.15) }, o));
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, c && c.isMaterial ? c : (o.mat || T.mat(c)));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.005 : o.t, o.edges === true);
    return m;
  }
  const lathe = (pts, c, x, y, z, o = {}) => { const q = pts[0][1] > pts[pts.length - 1][1] ? pts.slice().reverse() : pts; return M(new THREE.LatheGeometry(q.map(([a, b]) => new THREE.Vector2(Math.max(0, a), b)), o.seg || 20), c, x, y, z, o); };
  const tor = (r, tube, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(r, tube, o.rs || 6, o.ts || 20, o.arc || PI * 2), c, x, y, z, o);
  function rod(a, b, r, c, o = {}) {
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const d = Bv.clone().sub(A), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 !== undefined ? o.r2 : r, r, len, o.seg || 8), c && c.isMaterial ? c : T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? Math.min(0.004, r * 0.5) : o.t, false);
    return m;
  }
  function plank(a, b, w, h, c, o = {}) {
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, A.distanceTo(Bv)), T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5); m.lookAt(Bv);
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.006 : o.t, o.edges !== false);
    return m;
  }
  // 단면(u=z, v=y)을 x 방향으로 len 만큼 밀어낸 덩어리(중심 x)
  function prism(pts, len, c, x = 0, o = {}) {
    const s = new THREE.Shape(); pts.forEach(([u, v], i) => (i ? s.lineTo(-u, v) : s.moveTo(-u, v)));
    const m = M(new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }), c, x - len / 2, 0, 0, o);
    m.rotation.y = HP; return m;
  }
  // 평면 윤곽(x, y)을 z 두께로 민 판(중심 z)
  function slab(pts, depth, c, x = 0, y = 0, z = 0, o = {}) {
    const s = new THREE.Shape(); pts.forEach(([u, v], i) => (i ? s.lineTo(u, v) : s.moveTo(u, v)));
    (o.holes || []).forEach((hp) => { const h = new THREE.Path(); hp.forEach(([u, v], i) => (i ? h.lineTo(u, v) : h.moveTo(u, v))); s.holes.push(h); });
    const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 10 }); geo.translate(0, 0, -depth / 2);
    return M(geo, c, x, y, z, o);
  }
  const octGeo = (rt, rb, h) => { const q = new THREE.CylinderGeometry(rt, rb, h, 8); q.rotateY(PI / 8); return q; };   // 팔각 기둥(외접 상자가 커지지 않게 형상 자체를 돌림)
  const glass = (w, h, d, x, y, z, o) => T.box(w, h, d, 0, x, y, z, Object.assign({ mat: GLASS, ink: false, shadow: false }, o));
  const TX = (k, w, h, f) => T.canvasTex('main-' + k, w, h, f);
  const vsheet = (w, h, tex, x, y, z, o) => T.sheet(w, h, tex, x, y, z, Object.assign({ ink: false }, o));       // 세운 면(+z)
  const flat = (w, d, tex, x, y, z, o = {}) => T.sheet(w, d, tex, x, y, z, Object.assign({ rx: -HP, ink: false }, o)); // 눕힌 면(+y), 윗변은 -z
  function bsheet(w, h, matOpt, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(Object.assign({ side: THREE.DoubleSide }, matOpt)));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  const aSheet = (w, h, tex, x, y, z, o = {}) => bsheet(w, h, { map: tex, transparent: true, depthWrite: false }, x, y, z, o);
  function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
  // 울퉁불퉁한 덩어리(바위·잎뭉치): 밑면 기준(base) 또는 중심 기준
  function lumpGeo(r, seed, sx = 1, sy = 1, sz = 1, detail = 1, amp = 0.3) {
    const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, rr = rng(seed), map = new Map();
    for (let i = 0; i < p.count; i++) {
      const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
      let f = map.get(k); if (f === undefined) { f = 1 - amp / 2 + rr() * amp; map.set(k, f); }
      p.setXYZ(i, p.getX(i) * f * sx, p.getY(i) * f * sy, p.getZ(i) * f * sz);
    }
    g.computeVertexNormals(); return g;
  }
  function rock(r, c, x, y, z, o = {}) {        // y = 밑면
    const g = lumpGeo(r, o.seed || 3, o.sx || 1, o.sy || 1, o.sz || 1, o.detail === undefined ? 1 : o.detail, o.amp || 0.32);
    g.computeBoundingBox(); g.translate(0, -g.boundingBox.min.y, 0);
    return M(g, c, x, y, z, Object.assign({ t: o.t || 0.012 }, o));
  }
  const blob = (r, c, x, y, z, seed, s = [1, 1, 1], o = {}) => M(lumpGeo(r, seed, s[0], s[1], s[2], 1, o.amp || 0.36), c, x, y, z, Object.assign({ t: o.t || 0.01 }, o));
  // 주름진 천(커튼·막): y = 아래 끝
  function drape(w, h, c, x, y, z, o = {}) {
    const g = new THREE.Group(), n = o.n || Math.max(3, Math.round(w / 0.11)), pw = w / n;
    for (let i = 0; i < n; i++) g.add(T.box(pw * 1.04, h, o.d || 0.025, c, x - w / 2 + pw * (i + 0.5), y + h / 2, z + (i % 2 ? (o.d || 0.025) : 0), { mat: o.mat, t: 0.004, edges: false }));
    return g;
  }

  // ---------- 글자·종이 ----------
  const MJ = '"Batang","바탕","Nanum Myeongjo","Noto Serif KR","AppleMyungjo",serif';
  const GT = '"Malgun Gothic","맑은 고딕","Gulim","Nanum Gothic","Noto Sans KR",sans-serif';
  const VROT = '─―…『』()〜~-:';
  const VPUN = '.,';
  function wrapV(str, n) {
    const out = [];
    str.split('\n').forEach((para) => {
      const ch = Array.from(para); let i = 0;
      if (!ch.length) { out.push(''); return; }
      while (i < ch.length) {
        const seg = ch.slice(i, i + n); i += n;
        while (i < ch.length && '.,!?』)…’”'.includes(ch[i])) { seg.push(ch[i]); i++; }
        out.push(seg.join(''));
      }
    });
    return out;
  }
  // 세로쓰기(오른쪽 줄부터)
  function vwrite(x, cols, o) {
    const s = o.size, lh = s * (o.lh || 1.12), step = o.step || s * 1.5, r = rng(o.seed || 7);
    x.fillStyle = o.color || '#1d1a17';
    x.font = `${o.weight || ''} ${s}px ${o.font || MJ}`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    cols.forEach((line, i) => {
      const cx = o.right - i * step; let y = (o.top || 0) + s / 2;
      for (const ch of line) {
        if (ch === ' ') { y += lh * 0.6; continue; }
        const j = o.hand ? (r() - 0.5) * s * (o.jit || 0.12) : 0;
        if (VPUN.includes(ch)) x.fillText(ch, cx + s * 0.3, y - s * 0.3);
        else if (VROT.includes(ch)) { x.save(); x.translate(cx + j, y); x.rotate(HP); x.fillText(ch, 0, 0); x.restore(); }
        else if (o.hand) { x.save(); x.translate(cx + j, y + j * 0.5); x.rotate((r() - 0.5) * (o.rot || 0.14)); x.fillText(ch, 0, 0); x.restore(); }
        else x.fillText(ch, cx, y);
        y += lh;
      }
    });
  }
  // 가로쓰기
  function hwrite(x, lines, o) {
    const s = o.size, r = rng(o.seed || 3);
    x.fillStyle = o.color || '#1d1a17'; x.font = `${o.weight || ''} ${s}px ${o.font || MJ}`;
    x.textAlign = o.align || 'left'; x.textBaseline = 'middle';
    lines.forEach((l, i) => {
      const y = o.top + i * (o.lh || s * 1.45);
      if (!o.hand) { x.fillText(l, o.left, y); return; }
      x.textAlign = 'left'; let px = o.left;
      for (const ch of l) { x.save(); x.translate(px, y + (r() - 0.5) * s * 0.16); x.rotate((r() - 0.5) * (o.rot || 0.12)); x.fillText(ch, 0, 0); x.restore(); px += s * (/[ -~]/.test(ch) ? 0.55 : 1.0) * (o.sp || 1); }
    });
  }
  function agePaper(x, w, h, base, seed, n = 6, tone = '120,90,40') {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${tone},${0.03 + r() * 0.05})`; x.beginPath(); x.arc(r() * w, r() * h, 6 + r() * w * 0.14, 0, 7); x.fill(); }
  }
  function scribV(x, x0, y0, len, seed, color = 'rgba(30,26,22,.7)', lw = 1.2) {   // 읽을 수 없는 잔글씨 한 줄(세로)
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = lw;
    let y = y0; x.beginPath(); x.moveTo(x0, y);
    while (y < y0 + len) { y += 2 + r() * 3; x.lineTo(x0 + (r() - 0.5) * 5, y); }
    x.stroke();
  }
  function scribH(x, x0, y0, len, seed, color = 'rgba(30,26,22,.7)', lw = 1.2) {
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = lw;
    let px = x0; x.beginPath(); x.moveTo(px, y0);
    while (px < x0 + len) { px += 2 + r() * 3; x.lineTo(px, y0 + (r() - 0.5) * 5); }
    x.stroke();
  }
  // 일부인(우체국 소인): 국명·날짜·시간대
  function postmark(x, cx, cy, r, office, date, time) {
    x.save(); x.strokeStyle = 'rgba(30,26,52,.75)'; x.fillStyle = 'rgba(30,26,52,.75)'; x.lineWidth = 2;
    x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
    x.beginPath(); x.moveTo(cx - r * 0.95, cy - r * 0.3); x.lineTo(cx + r * 0.95, cy - r * 0.3); x.moveTo(cx - r * 0.95, cy + r * 0.3); x.lineTo(cx + r * 0.95, cy + r * 0.3); x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `${Math.round(r * 0.42)}px ${MJ}`; x.fillText(office, cx, cy - r * 0.62);
    x.font = `${Math.round(r * 0.36)}px ${MJ}`; x.fillText(date, cx, cy); x.fillText(time, cx, cy + r * 0.62);
    x.restore();
  }
  function stamp(x, sx, sy, color = '#7e5f8e', val = '삼전') {
    x.fillStyle = '#f3efe4'; x.fillRect(sx - 2, sy - 2, 38, 44);
    x.fillStyle = color; x.fillRect(sx, sy, 34, 40);
    x.fillStyle = '#efe6ee'; x.font = `9px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('우편', sx + 17, sy + 8);
    x.font = `bold 10px ${MJ}`; x.fillText(val, sx + 17, sy + 33);
    x.strokeStyle = '#efe6ee'; x.lineWidth = 1; x.beginPath(); x.arc(sx + 17, sy + 20, 6, 0, 7); x.stroke();
  }
  // 세로 봉투 앞면(o.red 면 주홍 봉투)
  function envTex(k, o) {
    return TX('env-' + k, 180, 400, (x, w, h) => {
      agePaper(x, w, h, o.red ? '#a8382e' : (o.base || '#ece4cf'), o.seed || 11, 5, o.red ? '60,10,5' : '120,90,40');
      if (o.stamp !== false) stamp(x, 12, 14, o.red ? '#4f6a5a' : '#7e5f8e');
      if (o.pm) postmark(x, 42, 60, 30, o.pm[0], o.pm[1], o.pm[2] || '후4-8');
      if (o.sokdal) { x.strokeStyle = '#c2352c'; x.lineWidth = 3; x.strokeRect(126, 12, 42, 100); vwrite(x, ['속달'], { right: 147, top: 26, size: 32, color: '#c2352c', font: GT, weight: 'bold' }); }
      if (o.addr) vwrite(x, wrapV(o.addr, 18), { right: o.sokdal ? 112 : 152, top: 124, size: 14, lh: 1.05, step: 18, hand: true, seed: o.seed, color: o.red ? '#140c0a' : '#1d1a17' });
      if (o.name) vwrite(x, [o.name], { right: 92, top: o.addr ? 128 : 110, size: 30, lh: 1.12, hand: true, seed: (o.seed || 1) + 3, weight: 'bold', color: o.red ? '#140c0a' : '#1d1a17' });
      if (o.from) vwrite(x, [o.from], { right: 36, top: 250, size: 13, hand: true, seed: (o.seed || 1) + 5 });
    });
  }
  // 세로 괘선 편지지(o.red 면 핏빛 주홍)
  function letterTex(k, text, o = {}) {
    return TX('let-' + k, 400, 560, (x, w, h) => {
      agePaper(x, w, h, o.red ? '#a8382e' : (o.base || '#efe8d6'), o.seed || 3, 6, o.red ? '60,10,5' : '120,90,40');
      x.strokeStyle = o.red ? 'rgba(40,8,6,.35)' : (o.rule || 'rgba(70,90,140,.32)'); x.lineWidth = 1;
      for (let cx = 372; cx > 20; cx -= 27) { x.beginPath(); x.moveTo(cx, 26); x.lineTo(cx, h - 26); x.stroke(); }
      x.strokeRect(18, 26, w - 36, h - 52);
      vwrite(x, wrapV(text, o.n || 22), { right: 358, top: 36, size: o.size || 20, lh: 1.1, step: 27, color: o.red ? '#120a08' : (o.ink || '#1e1a24'), hand: true, seed: o.seed || 5, font: o.font });
    });
  }
  // 세로 원고지(20자 × 10줄): 한 칸에 한 자
  function wongojiTex(k, text, o = {}) {
    return TX('wgj-' + k, o.w || 360, o.h || 500, (x, w, h) => {
      agePaper(x, w, h, o.base || '#efe9da', o.seed || 4, 5);
      const cols = o.cols || 10, rows = o.rows || 20, m = 16, cw = (w - m * 2) / cols, ch = (h - m * 2) / rows;
      x.strokeStyle = o.rule || 'rgba(170,60,50,.55)'; x.lineWidth = 1;
      for (let i = 0; i <= cols; i++) { x.beginPath(); x.moveTo(m + i * cw, m); x.lineTo(m + i * cw, h - m); x.stroke(); }
      for (let j = 0; j <= rows; j++) { x.beginPath(); x.moveTo(m, m + j * ch); x.lineTo(w - m, m + j * ch); x.stroke(); }
      const lines = wrapV(text, rows), r = rng(o.seed || 9);
      x.fillStyle = o.ink || '#2a2622'; x.textAlign = 'center'; x.textBaseline = 'middle';
      lines.slice(0, cols).forEach((ln, i) => {
        const cx = w - m - cw * (i + 0.5);
        Array.from(ln).forEach((c, j) => {
          if (j >= rows) return; const s = Math.min(cw, ch) * (o.big || 0.78);
          x.font = `${s}px ${o.font || MJ}`;
          x.save(); x.translate(cx + (r() - 0.5) * cw * (o.jit || 0.1), m + ch * (j + 0.5) + (r() - 0.5) * ch * (o.jit || 0.1)); x.rotate((r() - 0.5) * (o.rot || 0.1));
          if (VROT.includes(c)) x.rotate(HP);
          x.fillText(c, 0, 0); x.restore();
        });
      });
    });
  }
  // 빛바랜 처녀 사진(엄여분): 머리를 길게 땋아 늘인 갸름한 얼굴
  function photoTex(k, o = {}) {
    return TX('photo-' + k, 160, 220, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bba886'); gr.addColorStop(1, '#8c785a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = '#3e3022'; x.beginPath(); x.moveTo(w * 0.14, h); x.quadraticCurveTo(w * 0.2, h * 0.78, w * 0.5, h * 0.76); x.quadraticCurveTo(w * 0.8, h * 0.78, w * 0.86, h); x.fill();            // 치마
      x.fillStyle = '#e6dcc5'; x.beginPath(); x.moveTo(w * 0.2, h * 0.86); x.quadraticCurveTo(w * 0.22, h * 0.6, w * 0.5, h * 0.57); x.quadraticCurveTo(w * 0.78, h * 0.6, w * 0.8, h * 0.86); x.closePath(); x.fill(); // 저고리
      x.strokeStyle = '#7a6a54'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(w * 0.44, h * 0.58); x.lineTo(w * 0.56, h * 0.74); x.stroke();
      x.fillStyle = '#5a3a30'; x.fillRect(w * 0.5, h * 0.7, w * 0.04, h * 0.14);                                              // 고름
      x.fillStyle = '#cdb692'; x.fillRect(w * 0.45, h * 0.47, w * 0.1, h * 0.1);                                               // 목
      x.beginPath(); x.ellipse(w / 2, h * 0.37, w * 0.135, h * 0.125, 0, 0, 7); x.fill();                                    // 갸름한 얼굴
      x.fillStyle = '#2a2018'; x.beginPath(); x.ellipse(w / 2, h * 0.3, w * 0.15, h * 0.085, 0, PI, 0); x.fill();             // 가르마 탄 머리
      x.fillRect(w * 0.355, h * 0.3, w * 0.03, h * 0.12); x.fillRect(w * 0.615, h * 0.3, w * 0.03, h * 0.12);
      for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(w * (0.63 + i * 0.006), h * (0.45 + i * 0.05), w * 0.028, h * 0.03, 0.4, 0, 7); x.fill(); } // 길게 땋은 머리
      x.fillStyle = '#6a3a30'; x.fillRect(w * 0.66, h * 0.9, w * 0.05, h * 0.07);                                              // 댕기
      x.strokeStyle = '#3a2c20'; x.lineWidth = 1.6;
      [-1, 1].forEach((s) => { x.beginPath(); x.moveTo(w / 2 + s * w * 0.025, h * 0.335); x.quadraticCurveTo(w / 2 + s * w * 0.07, h * 0.322, w / 2 + s * w * 0.11, h * 0.338); x.stroke(); x.beginPath(); x.moveTo(w / 2 + s * w * 0.035, h * 0.36); x.lineTo(w / 2 + s * w * 0.085, h * 0.36); x.stroke(); });
      x.beginPath(); x.moveTo(w * 0.475, h * 0.435); x.lineTo(w * 0.525, h * 0.435); x.stroke();
      const r = rng(o.seed || 31);
      x.fillStyle = `rgba(245,236,214,${0.18 + (o.fade || 0) * 0.3})`; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 8 + (o.fade || 0) * 10; i++) { x.fillStyle = `rgba(250,244,230,${0.1 + r() * 0.2})`; x.beginPath(); x.arc(r() * w, r() * h, 2 + r() * 12, 0, 7); x.fill(); }
      if (o.oval) { x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.48, h * 0.48, 0, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over'; }
    });
  }
  // 봉투 + 펼친 편지지 묶음(눕힌다). o.open=false 면 봉투만
  function letterSet(env, sheets, o = {}) {
    const g = new THREE.Group(), ew = o.ew || 0.1, ed = o.ed || 0.22, pw = o.pw || 0.19, pd = o.pd || 0.27;
    add(g, S(ew, 0.002, ed, o.red ? C.bloodP : 0xe6ddc6, 0, 0.001, 0, { t: 0.001 }), flat(ew * 0.98, ed * 0.98, env, 0, 0.0022, 0));
    if (o.open === false) return g;
    g.children.forEach((c) => { c.position.x -= 0.12; c.rotation.y = 0.12; });
    sheets.forEach((t, i) => add(g, S(pw, 0.0012, pd, o.red ? C.bloodP : 0xece4cf, 0.05 + i * 0.05, 0.003 + i * 0.0014, 0.01 * i, { t: 0.0008, ry: -0.05 * i }), flat(pw * 0.98, pd * 0.98, t, 0.05 + i * 0.05, 0.0039 + i * 0.0014, 0.01 * i, { rz: 0.05 * i })));
    if (o.blade) g.add(o.blade);
    return g;
  }
  // 창밖 그림(빛을 받지 않는 면)
  function skyTex(kind) {
    return TX('sky-' + kind, 160, 240, (x, w, h) => {
      const G2 = (a, b) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, h); };
      if (kind === 'day') { G2('#a9c1d0', '#d9e2dc'); x.fillStyle = 'rgba(70,100,70,.75)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(i * 32, h * 0.82, 30, 0, 7); x.fill(); } }
      else if (kind === 'fog') { G2('#9aa3a6', '#c7cbc8'); x.fillStyle = 'rgba(80,90,90,.25)'; x.beginPath(); x.arc(w * 0.3, h * 0.8, 40, 0, 7); x.fill(); }
      else if (kind === 'dawn') { G2('#8fa4b8', '#e6c9a4'); x.fillStyle = 'rgba(70,90,110,.6)'; x.fillRect(0, h * 0.8, w, h * 0.2); x.fillStyle = 'rgba(40,50,60,.6)'; x.fillRect(0, h * 0.76, w, 6); }
      else if (kind === 'eve') { G2('#6d7f96', '#d69a6a'); x.fillStyle = 'rgba(40,50,40,.7)'; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.74); x.lineTo(w * 0.4, h * 0.68); x.lineTo(w, h * 0.78); x.lineTo(w, h); x.fill(); }
      else if (kind === 'han') {   // 발코니: 달빛 어린 한강 + 멀리 서울 네온
        G2('#0f1724', '#2a3a4c'); x.fillStyle = '#e8eef2'; x.beginPath(); x.arc(w * 0.75, h * 0.16, 9, 0, 7); x.fill();
        x.fillStyle = '#26323e'; x.fillRect(0, h * 0.46, w, h * 0.06);
        const r = rng(5); ['#e05a4a', '#e8c25a', '#5ab0e0', '#e88ac2', '#f0e6c8'].forEach((c, i) => { for (let j = 0; j < 4; j++) { x.fillStyle = c; x.fillRect(r() * w, h * (0.42 + r() * 0.05), 2 + r() * 4, 2); } });
        x.fillStyle = '#3b4a50'; x.fillRect(0, h * 0.52, w, h * 0.2); x.fillStyle = 'rgba(220,230,240,.45)'; for (let i = 0; i < 9; i++) x.fillRect(w * 0.6 + r() * 30, h * (0.53 + i * 0.02), 14 - i, 1.5);
        x.fillStyle = '#c8c0b0'; x.fillRect(0, h * 0.72, w, 8); for (let i = 0; i < 8; i++) x.fillRect(6 + i * 20, h * 0.72 + 8, 7, h * 0.16); x.fillRect(0, h * 0.88, w, h * 0.12);
      } else if (kind === 'stream') { G2('#c5d2cc', '#8fa79a'); x.fillStyle = '#5d7a66'; x.fillRect(0, h * 0.62, w, h * 0.38); x.fillStyle = 'rgba(220,235,230,.5)'; for (let i = 0; i < 10; i++) x.fillRect(i * 17, h * (0.66 + (i % 3) * 0.08), 12, 2); x.fillStyle = '#8b8478'; x.fillRect(w * 0.1, h * 0.55, w * 0.8, 6); }
      else if (kind === 'crowd') { G2('#6a6458', '#4a443a'); const r = rng(8); for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(${20 + r() * 40},${20 + r() * 30},${20 + r() * 20},.9)`; const cx = r() * w, cy = h * (0.35 + r() * 0.5); x.beginPath(); x.arc(cx, cy, 9, 0, 7); x.fill(); x.fillRect(cx - 12, cy + 8, 24, 60); } }
      else if (kind === 'country') { G2('#b8cfdc', '#e8ecd8'); x.fillStyle = '#7f9a5a'; x.fillRect(0, h * 0.55, w, h * 0.45); x.fillStyle = '#5d7a46'; x.beginPath(); x.moveTo(0, h * 0.55); x.lineTo(w * 0.3, h * 0.42); x.lineTo(w * 0.7, h * 0.52); x.lineTo(w, h * 0.45); x.lineTo(w, h * 0.56); x.lineTo(0, h * 0.6); x.fill(); x.fillStyle = '#c8b060'; x.fillRect(0, h * 0.72, w, h * 0.08); }
      else { G2('#0e1520', '#22303f'); x.fillStyle = '#e8eef2'; x.beginPath(); x.arc(w * 0.72, h * 0.2, 8, 0, 7); x.fill(); x.fillStyle = 'rgba(10,16,12,.9)'; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(i * 40 + 10, h * 0.86, 34, 0, 7); x.fill(); } }
    });
  }

  // ======================================================================
  // 공용 구조물·가구 (여러 방)
  // ======================================================================
  // 양옥 쌍여닫이 들창: 위 채광창 + 안으로 여는 두 짝, 커튼
  function casement(o = {}) {
    const g = new THREE.Group(), W = o.w || 1.2, door = !!o.door, sill = door ? 0 : (o.sill === undefined ? 0.8 : o.sill), head = o.head || 2.4, H = head - sill;
    const cas = o.frame || C.oakD, fr = o.sash || C.oakD, tr = H > 1.5 ? 0.38 : 0;
    const jy = door ? (H + 0.14) / 2 : sill + H / 2 + 0.07;
    add(g, B(0.1, H + 0.14, 0.05, cas, -W / 2 - 0.05, jy, 0.025), B(0.1, H + 0.14, 0.05, cas, W / 2 + 0.05, jy, 0.025), B(W + 0.3, 0.14, 0.06, cas, 0, head + 0.07, 0.03));
    if (!door) add(g, B(W + 0.3, 0.04, 0.2, cas, 0, sill - 0.02, 0.1), B(W + 0.2, 0.12, 0.025, cas, 0, sill - 0.1, 0.0125));
    else g.add(B(W + 0.1, 0.03, 0.12, C.marbleD, 0, 0.015, 0.06));
    g.add(bsheet(W, H, { map: skyTex(o.view || 'night') }, 0, sill + H / 2, 0.004));
    if (tr) add(g, B(W, 0.05, 0.05, fr, 0, head - tr, 0.03, { t: 0.004 }), B(0.04, tr, 0.05, fr, 0, head - tr / 2, 0.03, { t: 0.004 }), glass(W - 0.04, tr - 0.04, 0.004, 0, head - tr / 2, 0.03));
    const lh = H - tr - (tr ? 0.025 : 0), lw = W / 2, ang = o.open === true ? 1.3 : (o.open || 0), cy = sill + lh / 2, rows = door ? 5 : 3;
    [-1, 1].forEach((s) => {
      const leaf = new THREE.Group();
      add(leaf, B(0.05, lh, 0.04, fr, s * -0.025, 0, 0, { t: 0.004 }), B(0.05, lh, 0.04, fr, s * -(lw - 0.025), 0, 0, { t: 0.004 }), B(lw, 0.06, 0.04, fr, s * -lw / 2, lh / 2 - 0.03, 0, { t: 0.004 }), B(lw, door ? 0.2 : 0.07, 0.04, fr, s * -lw / 2, -lh / 2 + (door ? 0.1 : 0.035), 0, { t: 0.004 }));
      add(leaf, glass(lw - 0.08, lh - 0.12, 0.004, s * -lw / 2, 0.02, 0), B(0.018, lh - 0.12, 0.03, fr, s * -lw / 2, 0, 0, { t: 0.002 }));
      for (let i = 1; i < rows; i++) leaf.add(B(lw - 0.08, 0.018, 0.03, fr, s * -lw / 2, -lh / 2 + (door ? 0.2 : 0.07) + (lh - (door ? 0.26 : 0.13)) * i / rows, 0, { t: 0.002 }));
      leaf.add(B(0.02, 0.1, 0.02, C.brass, s * -(lw - 0.06), 0, 0.03, { t: 0.002 }));
      leaf.position.set(s * W / 2, cy, 0.03); leaf.rotation.y = s * -ang; g.add(leaf);
    });
    if (o.curtain) {
      const k = o.curtain, cc = o.ccolor || (k === 'heavy' ? C.velvetG : 0xc9b48a), top = head + 0.2, ch = (door ? head : H + 0.35) + 0.15, y0 = top - ch;
      const mat = o.glow ? new THREE.MeshBasicMaterial({ color: 0xe6c07a }) : undefined;
      add(g, Y(0.012, 0.012, W + 0.56, C.brass, 0, top + 0.03, 0.17, { rz: HP }), ball(0.025, C.brass, -W / 2 - 0.28, top + 0.03, 0.17), ball(0.025, C.brass, W / 2 + 0.28, top + 0.03, 0.17));
      if (k === 'closed') { g.add(drape(W / 2 + 0.14, ch, cc, -W / 4 - 0.07, y0, 0.16, { mat })); g.add(drape(W / 2 + 0.14, ch, cc, W / 4 + 0.07, y0, 0.16, { mat })); }
      else { const pw = k === 'heavy' ? 0.42 : 0.3; [-1, 1].forEach((s) => g.add(drape(pw, ch, cc, s * (W / 2 + 0.14 - pw / 2 + 0.1), y0, 0.16))); if (k === 'heavy') g.add(drape(W + 0.5, 0.28, cc, 0, top - 0.28, 0.19, { n: 14 })); }
    }
    return g;
  }
  R('yang-deulchang', {
    name: '양옥 쌍여닫이 들창', room: '2 명수대 화장실·침실 / 6 아뜨리에 / 7 은몽 침실 / 8 수집실 / 10 관철동 / 11 교장실 / 12 청운동 서재 / 16 명수대 응접실', kind: 'wall', size: [1.5, 1.98, 0.2],
    desc: '1930년대 경성 양옥의 니스칠 나무 쌍여닫이 유리창(창대 0.8m, 머리 2.4m), 위 채광창, 놋쇠 걸쇠. 2장 화장실 「활짝 열린 달빛 어린 창밖」, 6장 「들창문 "벙싯하게"」, 9장 아뜨리에 커튼, 11장 「치렁치렁한 커튼」, 26장 수양버들 쪽 들창. 고증 추정(모양). 상태: o.open(true=활짝, 숫자=라디안), o.view=night|day|fog|dawn|eve(창밖), o.curtain=open|closed|heavy, o.glow 커튼이 안쪽 불빛에 환하다(밖에서 보는 실루엣용), o.w·o.sill·o.head 치수.',
    build: (o = {}) => casement(o),
  });
  R('balcony-door', {
    name: '발코니 프렌치 도어', room: '1 명수대 무도회 홀', kind: 'wall', size: [1.7, 2.94, 0.12],
    desc: '원작 2장: 이선배가 공작부인을 홀 밖 발코니로 데려가 「달빛 아래 한강, 멀리 서울 시가의 울긋불긋한 네온」. 바닥까지 내려온 유리 쌍여닫이(폭 1.4, 높이 2.8m), 위 채광창, 창밖은 대리석 난간과 한강·네온을 그린 면. 상태: o.open 이면 안으로 열린다, o.view(기본 han).',
    build: (o = {}) => casement(Object.assign({ door: true, w: 1.4, head: 2.8, view: 'han' }, o)),
  });

  // 판문(한 짝): o.open, o.lock(열쇠 꽂힘), o.color
  function panelDoor(o = {}) {
    const g = new THREE.Group(), dw = o.w || 0.86, dh = o.h || 2.1, c = o.color || C.oakD, cas = o.frame || C.walnutD;
    add(g, B(0.1, dh + 0.1, 0.05, cas, -dw / 2 - 0.05, (dh + 0.1) / 2, 0.025), B(0.1, dh + 0.1, 0.05, cas, dw / 2 + 0.05, (dh + 0.1) / 2, 0.025), B(dw + 0.3, 0.12, 0.06, cas, 0, dh + 0.06, 0.03), B(dw, 0.02, 0.03, C.oakD, 0, 0.01, 0.015));
    const d = new THREE.Group();
    d.add(B(dw, dh, 0.045, c, dw / 2, dh / 2, 0, { t: 0.005 }));
    [[0.5, 0.72], [1.42, 0.82]].forEach(([y, h]) => [-0.19, 0.19].forEach((x) => d.add(S(0.3, h, 0.014, o.panel || C.walnut, dw / 2 + x, y + 0.04, 0.026, { t: 0.003 }))));
    add(d, ball(0.03, C.brass, dw - 0.08, 1.0, 0.06), Y(0.035, 0.035, 0.01, C.brass, dw - 0.08, 1.0, 0.026, { rx: HP, t: 0.002 }), S(0.035, 0.09, 0.006, C.brass, dw - 0.08, 0.88, 0.026));
    d.add(M(new THREE.CircleGeometry(0.006, 8), DARK, dw - 0.08, 0.87, 0.03, { ink: false }));
    if (o.lock) add(d, S(0.012, 0.05, 0.03, C.brassD, dw - 0.08, 0.87, 0.045), tor(0.018, 0.004, C.brassD, dw - 0.08, 0.91, 0.06, { t: 0.001 }));
    d.position.set(-dw / 2, 0, 0.025); d.rotation.y = o.open ? -(o.open === true ? 1.25 : o.open) : 0; g.add(d);
    return g;
  }
  R('yang-panmun', {
    name: '양옥 판문(한 짝)', room: '2 명수대 화장실 / 6 아뜨리에 / 8 미술품 수집실 / 10 관철동 / 11 교장실 / 16 명수대 응접실', kind: 'wall', size: [1.16, 2.22, 0.07],
    desc: '1930년대 양옥 실내의 니스칠 참나무 네 칸 판문, 놋쇠 둥근 손잡이와 열쇠 구멍. 8장 미술품 수집실 「평소 자물쇠 잠금」·「도어가 "벙긋하니" 열려 있음」(9장), 13장 「도어가 약 한 치 열리고」, 17장 「들창과 도어 전부 잠가」. 고증 추정(모양). 상태: o.open(true=70°, 숫자=라디안, 0.03 = 한 치), o.lock 이면 열쇠가 꽂혀 있다, o.color.',
    build: (o = {}) => panelDoor(o),
  });
  // 쌍여닫이 판문(o.glass 면 위쪽 유리)
  function doubleDoor(o = {}) {
    const g = new THREE.Group(), lw = o.lw || 0.8, dh = o.h || 2.4, c = o.color || C.oakD, cas = o.frame || C.walnutD, W = lw * 2;
    add(g, B(0.12, dh + 0.12, 0.06, cas, -W / 2 - 0.06, (dh + 0.12) / 2, 0.03), B(0.12, dh + 0.12, 0.06, cas, W / 2 + 0.06, (dh + 0.12) / 2, 0.03), B(W + 0.4, 0.16, 0.07, cas, 0, dh + 0.08, 0.035), B(W + 0.24, 0.05, 0.1, cas, 0, dh + 0.185, 0.05));
    const ang = o.open === true ? 1.2 : (o.open || 0);
    [-1, 1].forEach((s) => {
      const d = new THREE.Group();
      d.add(B(lw, dh, 0.045, c, s * -lw / 2, dh / 2, 0, { t: 0.005 }));
      if (o.glass) { d.add(glass(lw - 0.2, dh * 0.42, 0.006, s * -lw / 2, dh * 0.68, 0.025)); d.add(S(lw - 0.16, 0.03, 0.02, c, s * -lw / 2, dh * 0.68, 0.03)); d.add(S(0.03, dh * 0.42, 0.02, c, s * -lw / 2, dh * 0.68, 0.03)); }
      else d.add(S(lw - 0.2, dh * 0.38, 0.014, C.walnut, s * -lw / 2, dh * 0.68, 0.026, { t: 0.003 }));
      add(d, S(lw - 0.2, dh * 0.3, 0.014, C.walnut, s * -lw / 2, dh * 0.24, 0.026, { t: 0.003 }), S(0.03, 0.26, 0.03, C.brass, s * -(lw - 0.07), 1.05, 0.04));
      d.position.set(s * W / 2, 0, 0.025); d.rotation.y = s * -ang; g.add(d);
    });
    return g;
  }
  R('yang-ssangmun', {
    name: '쌍여닫이 판문', room: '1 명수대 홀 / 5 부민관 중강당 / 6 아뜨리에(중문)', kind: 'wall', size: [1.84, 2.62, 0.1],
    desc: '두 짝 판문(한 짝 0.8m, 높이 2.4m), 놋쇠 막대 손잡이. 1장 홀로 들어가는 문, 4장 부민관 「앞문·뒷문」(임경부가 봉쇄, 「뚜껑을 덮은 커다란 모말 안」), 9장 아뜨리에와 침실 사이 「중문」. 고증 추정(모양). 상태: o.open(true=약 70°), o.glass 이면 위쪽에 유리, o.lw 한 짝 폭, o.h 높이, o.color.',
    build: (o = {}) => doubleDoor(o),
  });

  // 1930년대 소파(둥근 팔걸이·단추 누빔)
  function sofa(W, c, o = {}) {
    const g = new THREE.Group(), D = o.D || 0.82, f = C.mahogD;
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(lathe([[0.03, 0], [0.04, 0.03], [0.03, 0.09], [0.035, 0.1], [0, 0.1]], f, sx * (W / 2 - 0.08), 0, sz * (D / 2 - 0.08), { seg: 10 }))));
    add(g, B(W - 0.04, 0.2, D - 0.04, c, 0, 0.2, 0, { t: 0.007 }));
    const n = Math.max(1, Math.round((W - 0.4) / 0.55)), cw = (W - 0.4) / n;
    for (let i = 0; i < n; i++) g.add(B(cw - 0.01, 0.13, D - 0.24, c, -W / 2 + 0.2 + cw * (i + 0.5), 0.365, 0.06, { t: 0.006 }));
    add(g, B(W - 0.1, 0.46, 0.18, c, 0, 0.57, -D / 2 + 0.11, { t: 0.007 }));
    [-1, 1].forEach((s) => add(g, B(0.18, 0.36, D - 0.06, c, s * (W / 2 - 0.1), 0.42, 0.0, { t: 0.007 }), Y(0.1, 0.1, D - 0.06, c, s * (W / 2 - 0.1), 0.6, 0, { rx: HP, seg: 14 })));
    const r = rng(7); for (let i = 0; i < 2 * n + 1; i++) g.add(ball(0.012, C.leatherK, -W / 2 + 0.25 + (W - 0.5) * i / (2 * n), 0.66 + (r() - 0.5) * 0.06, -D / 2 + 0.205));
    return g;
  }
  R('yang-sofa', {
    name: '1930년대 양식 소파', room: '1 명수대 홀 / 4 유불란 서재 / 6 아뜨리에 / 16 명수대 응접실', kind: 'floor', size: [1.9, 0.83, 0.82],
    desc: '둥근 팔걸이와 단추 누빔 등받이의 3인용 소파, 마호가니 둥근 발. 13장 「암록색 소파」(유불란 서재, 기본색), 1장 「종려수·파초 그늘 아래 소파」, 9장 아뜨리에 소파. 고증 추정(모양). 상태: o.color 천 색(기본 암록 0x2f4a3a), o.w 폭.',
    build: (o = {}) => sofa(o.w || 1.9, o.color || C.amnok, o),
  });
  // The described powder transfer belongs to one velvet armrest. Paint
  // it on the cylinder's own UVs, so no hovering plane or extra hit area.
  function powderTransfer() {
    return TX('armrest-powder',384,512,(x,w,h)=>{
      const r=rng(17);
      x.fillStyle='#5d392a';x.fillRect(0,0,w,h);
      for(let i=0;i<5900;i++){
        x.fillStyle=r()>.5?'#24141736':'#a5795942';
        x.fillRect(r()*w,r()*h,1,1+r()*4);
      }
      x.save();x.translate(w*.5,h*.36);x.rotate(-.28);
      const press=(u,v,a,b,t)=>{
        x.save();x.translate(u,v);x.rotate(t);
        for(let i=0;i<a*b*3;i++){
          const dx=r()*2-1,dy=r()*2-1;
          if(dx*dx+dy*dy>1||r()<.2)continue;
          x.fillStyle=i%4?'#ead7b489':'#fff8e7a3';
          x.fillRect(dx*a,dy*b,1.7,1+r()*2);
        }
        x.restore();
      };
      press(1,7,24,22,0);press(3,25,18,9,.15);
      for(let j=0;j<4;j++)press(19-12*j,-24-(j===1?8:j===3?-6:3),4.9,j===3?13:19,.07*(2-j));
      press(-23,-3,6,14,-.51);x.restore();
    });
  }
  function armchair(c, o = {}) {
    const g = new THREE.Group(), W = 0.78, D = 0.8;
    add(g, B(W - 0.04, 0.2, D - 0.04, c, 0, 0.2, 0, { t: 0.007 }), B(W - 0.36, 0.13, D - 0.24, c, 0, 0.365, 0.06, { t: 0.006 }), B(W - 0.1, 0.5, 0.18, c, 0, 0.6, -D / 2 + 0.11, { t: 0.007 }));
    [-1, 1].forEach((s) => add(g, B(0.16, 0.34, D - 0.06, c, s * (W / 2 - 0.09), 0.42, 0, { t: 0.007 }), Y(0.09, 0.09, D - 0.06, c, s * (W / 2 - 0.09), 0.6, 0, { rx: HP, seg: 14 })));
    if(o.powder){
      const arm=g.children.find(m=>m.geometry?.parameters?.radiusTop===.09 && m.position.x<0);
      if(arm)arm.material=new THREE.MeshPhongMaterial({map:powderTransfer(),specular:0x16110e,shininess:11,userData:{fieldwork:true}});
    }
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(Y(0.03, 0.025, 0.1, C.mahogD, sx * (W / 2 - 0.07), 0.05, sz * (D / 2 - 0.07), { seg: 10 }))));
    return g;
  }
  R('palgeori-uija', {
    name: '팔걸이 의자', room: '1 명수대 홀 / 4 유불란 서재 / 11 교장실 / 12 청운동 서재 / 16 명수대 응접실', kind: 'floor', size: [0.78, 0.85, 0.8],
    desc: '1930년대 클럽형 팔걸이 의자(둥근 팔걸이, 짧은 마호가니 다리). 5장 오상억 사무소 「팔걸이 의자」, 16장 「서재 팔걸이 의자」(황세민). 고증 추정(모양). 상태: o.color 천·가죽 색(기본 밤색 가죽 0x5b3a26).',
    build: (o = {}) => armchair(o.color || C.leather, o),
  });
  // 침대
  function bed(o = {}) {
    const g = new THREE.Group(), W = 1.4, Lb = 2.0, f = o.wood || C.mahog, cover = o.color || C.sheetW;
    add(g, B(W, 0.12, Lb, f, 0, 0.3, 0), B(W - 0.06, 0.2, Lb - 0.08, C.white, 0, 0.46, 0.02, { t: 0.006 }));
    [-1, 1].forEach((s) => [-1, 1].forEach((t) => g.add(Y(0.035, 0.03, 0.24, f, s * (W / 2 - 0.05), 0.12, t * (Lb / 2 - 0.05), { seg: 10 }))));
    g.add(slab([[-W / 2, 0], [W / 2, 0], [W / 2, 0.95], [W * 0.3, 1.08], [0, 1.15], [-W * 0.3, 1.08], [-W / 2, 0.95]], 0.06, f, 0, 0.24, -Lb / 2 + 0.03));
    g.add(S(W - 0.3, 0.5, 0.01, C.mahogD, 0, 0.82, -Lb / 2 + 0.065, { t: 0.003 }));
    g.add(B(W, 0.5, 0.05, f, 0, 0.49, Lb / 2 - 0.025));
    if (o.sheet) g.add(B(W + 0.02, 0.05, Lb - 0.3, C.sheetW, 0, 0.585, 0.12, { t: 0.004 }));
    else {
      const mess = o.messy ? 0.12 : 0;
      add(g, B(W - 0.02, 0.06, Lb - 0.55 - mess, cover, 0, 0.59, 0.24 + mess / 2, { t: 0.005, rz: mess * 0.2 }), B(W - 0.02, 0.07, 0.25, C.sheetW, 0, 0.6, -0.2 + mess, { t: 0.004 }));
      [-0.32, 0.32].forEach((x, i) => g.add(B(0.55, 0.12, 0.34, C.sheetW, x + (mess ? i * 0.1 : 0), 0.62, -Lb / 2 + 0.28, { t: 0.005, ry: mess * (i ? 0.6 : -0.3) })));
    }
    return g;
  }
  R('chimdae', {
    name: '양식 침대', room: '2 명수대 침실 / 7 삼청동 은몽의 침실', kind: 'floor', size: [1.42, 1.39, 2.0],
    desc: '2장 「하얀 시트 침대」(명수대 화장실 옆 침실), 6장 은몽과 정란이 같이 잔 침대, 13장 은몽이 분홍빛 파자마로 누운 침대. 마호가니 머리판(둥근 꼭대기)·발판, 흰 요, 덮개와 베개 둘. 고증 추정(모양). 상태: o.color 덮개 색(삼청동은 분홍 0xd9aaa6), o.messy 흐트러짐, o.sheet 이면 흰 시트만 반듯이 덮인 빈 침대(최후의 밤 — 시신은 만들지 않는다).',
    build: (o = {}) => bed(o),
  });
  // 작은 원탁(사이드 테이블)
  function smallTable(o = {}) {
    const g = new THREE.Group(), f = o.wood || C.mahog, r = o.r || 0.3, h = o.h || 0.66;
    add(g, Y(r, r, 0.03, f, 0, h - 0.015, 0, { seg: 28 }), Y(r - 0.03, r - 0.03, 0.05, C.mahogD, 0, h - 0.055, 0, { seg: 28 }), lathe([[0.03, 0], [0.04, 0.1], [0.025, 0.3], [0.04, 0.42], [0.03, h - 0.08], [0, h - 0.08]], f, 0, 0, 0, { seg: 12 }));
    [0, 1, 2].forEach((i) => { const a = i * PI * 2 / 3; g.add(plank([0, 0.1, 0], [Math.cos(a) * r * 0.85, 0.015, Math.sin(a) * r * 0.85], 0.04, 0.03, f)); });
    return at(g, 0, h, 0);
  }
  R('side-table', {
    name: '사이드 테이블', room: '10 관철동 응접실 / 16 명수대 응접실', kind: 'floor', size: [0.6, 0.66, 0.6],
    desc: '17장 「사이드 테이블 위 파나마모」, 11장 「조그만 탁자」. 마호가니 원판, 선반 깎은 기둥과 세 발. 고증 추정(모양). 상태: o.r 반지름, o.h 높이.',
    build: (o = {}) => smallTable(o),
  });
  // 공전식 탁상 전화기(교환 경유, 다이얼 없음)
  R('takusang-jeonhwa', {
    name: '탁상 전화기', room: '4 유불란 서재 / 10 관철동 / 16 명수대 2층 서재', kind: 'hand', size: [0.23, 0.15, 0.21],
    desc: '8장 「전화 "본국××××번"」, 24장 「광화문국 ××××번 오상억 댁」 — 교환을 거쳐 거는 전화. 1930년대 검은 칠 공전식 탁상 전화기(다이얼 없음): 사다리꼴 몸체, 갈고리 받침에 얹은 수화기, 직물 감은 코드. 모양은 고증 추정. 상태: o.off 이면 수화기를 들어 옆에 내려놓는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.ebony;
      add(g, S(0.16, 0.012, 0.15, k, 0, 0.006, 0), M(new THREE.CylinderGeometry(0.05, 0.075, 0.075, 4), k, 0, 0.049, 0, { ry: PI / 4, t: 0.002 }), S(0.11, 0.04, 0.012, C.nickel, 0, 0.04, 0.052, { t: 0.001 }));
      add(g, S(0.02, 0.04, 0.02, k, -0.045, 0.105, 0), S(0.02, 0.04, 0.02, k, 0.045, 0.105, 0));
      const hs = new THREE.Group();
      add(hs, rod([-0.075, 0, 0], [0.075, 0, 0], 0.011, k), lathe([[0.0, 0], [0.028, 0.004], [0.03, 0.02], [0.018, 0.03], [0, 0.03]], k, -0.085, -0.01, 0, { rz: HP, t: 0.002 }), lathe([[0.0, 0], [0.024, 0.004], [0.026, 0.024], [0.016, 0.03], [0, 0.03]], k, 0.085, -0.01, 0, { rz: -HP, t: 0.002 }));
      if (o.off) { hs.position.set(0.02, 0.02, 0.1); hs.rotation.y = 0.5; } else hs.position.set(0, 0.135, 0);
      g.add(hs);
      add(g, tor(0.02, 0.004, 0x3a3228, -0.07, 0.02, -0.08, { t: 0.001, rx: HP }), rod([-0.07, 0.01, -0.06], [-0.07, 0.006, -0.1], 0.004, 0x3a3228));
      return g;
    },
  });
  // 팔각 괘종시계
  function clockTex(h, m) {
    return TX('clock-' + h + '-' + m, 128, 128, (x, w) => {
      x.fillStyle = '#ece6d4'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.strokeStyle = '#333'; x.lineWidth = 2; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.stroke();
      x.fillStyle = '#222'; x.font = `bold 15px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { const a = (i / 12) * PI * 2 - HP; x.fillText(t, 64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); });
      const hand = (ang, len, wd) => { x.save(); x.translate(64, 64); x.rotate(ang); x.fillStyle = '#1b1b1b'; x.fillRect(-wd / 2, -len, wd, len + 6); x.restore(); };
      hand(((h % 12) + m / 60) / 12 * PI * 2, 30, 4); hand((m / 60) * PI * 2, 44, 2.5);
      [[44, 82], [84, 82]].forEach(([cx, cy]) => { x.fillStyle = '#555'; x.beginPath(); x.arc(cx, cy, 3, 0, 7); x.fill(); });
    });
  }
  R('byeoksigye', {
    name: '팔각 괘종시계', room: '7 삼청동 은몽의 침실 / 12 청운동 황세민 서재', kind: 'wall', size: [0.4, 0.8, 0.12],
    desc: '6장 「벽시계 12시」, 13장 복도의 괘종 「뗑─뗑─」, 15장 「9시 괘종에 결심」. 1930년대 집집이 걸던 팔각 꼬리 긴 태엽 괘종시계: 로마 숫자판, 태엽 구멍 둘, 유리창 너머 놋쇠 추. 판 중심 높이 1.95m. 고증 추정(모양). 상태: o.time=[시,분](기본 [12,0]), o.swing 추 각도.',
    build: (o = {}) => {
      const g = new THREE.Group(), [h, m] = o.time || [12, 0], c = C.walnut, cy = 1.95;
      const oct = new THREE.CylinderGeometry(0.2, 0.2, 0.08, 8); oct.rotateY(PI / 8); oct.rotateX(HP);
      add(g, M(oct, c, 0, cy, 0.04, { t: 0.005 }), Y(0.155, 0.155, 0.01, C.brassD, 0, cy, 0.085, { rx: HP, seg: 24 }));
      add(g, M(new THREE.CircleGeometry(0.145, 24), new THREE.MeshToonMaterial({ map: clockTex(h, m) }), 0, cy, 0.091, { ink: false }), glass(0.27, 0.27, 0.004, 0, cy, 0.096));
      add(g, B(0.26, 0.46, 0.07, c, 0, cy - 0.42, 0.035), B(0.3, 0.04, 0.09, c, 0, cy - 0.65, 0.045), B(0.18, 0.28, 0.01, 0x2a2018, 0, cy - 0.42, 0.071, { ink: false }), glass(0.16, 0.26, 0.004, 0, cy - 0.42, 0.075));
      const pend = new THREE.Group(); add(pend, S(0.006, 0.2, 0.004, C.brassD, 0, -0.1, 0), Y(0.032, 0.032, 0.006, C.brass, 0, -0.2, 0, { rx: HP }));
      pend.position.set(0, cy - 0.3, 0.06); pend.rotation.z = o.swing || 0.12; g.add(pend);
      return g;
    },
  });
  // 샹들리에(크리스털 드롭)
  function chandelier(o = {}) {
    const g = new THREE.Group(), k = o.small ? 0.62 : 1, n = o.small ? 5 : 8, lit = o.lit, H = 1.2 * k;
    const bulbM = lit ? LIT : T.mat(0xe8e2d0);
    add(g, Y(0.12 * k, 0.08 * k, 0.05 * k, C.brassD, 0, H - 0.025 * k, 0), Y(0.012, 0.012, 0.3 * k, C.brassD, 0, H - 0.2 * k, 0));
    g.add(lathe([[0, 0.3], [0.05, 0.32], [0.07, 0.38], [0.04, 0.46], [0.06, 0.58], [0.03, 0.7], [0.045, 0.8], [0.02, 0.85], [0, 0.86]].map(([a, b]) => [a * k, b * k]), C.brass, 0, 0, 0));
    g.add(lathe([[0, 0.06], [0.06, 0.1], [0.14, 0.2], [0.17, 0.27], [0.12, 0.3], [0, 0.3]].map(([a, b]) => [a * k, b * k]), CRYSTAL, 0, 0, 0, { t: 0.002 }));
    g.add(M(new THREE.OctahedronGeometry(0.035 * k), CRYSTAL, 0, 0.04 * k, 0, { t: 0.002, s: [1, 1.6, 1] }));
    const tier = (cnt, r, y, cup) => {
      for (let i = 0; i < cnt; i++) {
        const a = (i / cnt) * PI * 2, cx = Math.cos(a) * r, cz = Math.sin(a) * r;
        add(g, rod([0, y + 0.04 * k, 0], [cx * 0.9, y - 0.03 * k, cz * 0.9], 0.008, C.brass), rod([cx * 0.9, y - 0.03 * k, cz * 0.9], [cx, y + 0.06 * k, cz], 0.008, C.brass));
        add(g, Y(0.035 * k, 0.025 * k, 0.015, C.brass, cx, y + 0.07 * k, cz, { seg: 10 }), Y(0.012 * k, 0.012 * k, 0.07 * k, 0xece6d6, cx, y + 0.11 * k, cz, { seg: 8 }));
        g.add(M(new THREE.SphereGeometry(0.02 * k, 10, 8), bulbM, cx, y + 0.165 * k, cz, { s: [1, 1.5, 1], t: 0.002 }));
        if (cup) g.add(M(new THREE.OctahedronGeometry(0.016 * k), CRYSTAL, cx, y + 0.02 * k, cz, { s: [1, 1.8, 1], t: 0.001 }));
        const a2 = a + PI / cnt; g.add(tor(r * 0.42, 0.004, CRYSTAL, Math.cos(a2) * r * 0.56, y - 0.02 * k, Math.sin(a2) * r * 0.56, { arc: PI, rx: PI, ry: -a2 + HP, t: 0.001 }));
      }
    };
    tier(n, 0.45 * k, 0.48 * k, true);
    if (!o.small) tier(6, 0.25 * k, 0.72 * k, false);
    return g;
  }
  R('syandeul-rie', {
    name: '크리스털 샹들리에', room: '1 명수대 무도회 홀 / 16 명수대 2층 응접실', kind: 'floor', size: [1.0, 1.2, 1.0],
    desc: '원작 1장 「샹들리에」(음악과 웃음이 터지는 넓은 홀). 놋쇠 기둥에 두 단 촛대형 팔(8+6), 초 모양 전구, 크리스털 사발과 늘어진 구슬 줄. 밑면 y=0, 홀 천장 4.2m면 2.9m에 단다. 모양은 고증 추정. 상태: o.lit 이면 켜진다, o.small 이면 다섯 팔짜리 작은 것(2층 응접실, 0.62배).',
    build: (o = {}) => chandelier(o),
  });

  // ======================================================================
  // 1. 명수대 무도회 홀 — 1·2장
  // ======================================================================
  // Feed one ribbon through the pleats, so light gathers in the nap and the
  // hollow of each fold stays dark. The facing occupies the original 4 cm.
  function bandValance(w,h){
    const geo=new THREE.PlaneGeometry(w,h,184,8),pos=geo.attributes.position;
    const texture=TX('velvet',512,128,(x,a,b)=>{
      const r=rng(941);
      x.fillStyle='#7e2934';x.fillRect(0,0,a,b);
      for(let i=0;i<2800;i++){
        x.fillStyle=i%3?'#1b101428':'#fba57619';x.fillRect(r()*a,r()*b,.8,r()*26);
      }
      for(const v of [6,110,114,121]){
        x.fillStyle='#401617';x.fillRect(0,v,a,3);
        x.fillStyle='#c69049';x.fillRect(0,v,a,1.4);
      }
      for(let i=0;i<a;i+=8){
        x.fillStyle='#c18849';x.fillRect(i,113,2,11);
      }
    });
    for(let i=0;i<pos.count;i++){
      const t=pos.getX(i)/w+.5,v=.5-pos.getY(i)/h;
      const theta=t*32*PI+.42*Math.sin(t*29)*v;
      pos.setZ(i,.015*Math.cos(theta)+.003*Math.cos(theta*2));
      pos.setY(i,pos.getY(i)-.007*v*v*Math.cos(theta));
    }
    geo.computeVertexNormals();
    const mat=new THREE.MeshPhongMaterial({map:texture,specular:0x26120a,shininess:11,userData:{fieldwork:true}});
    return M(geo,mat,0,h/2+.012,1.225,{ink:false});
  }
  R('band-dan', {
    name: '밴드 무대(상단)', room: '1 명수대 무도회 홀', kind: 'floor', size: [4.01, 2.3, 3],
    desc: '원작 1장 「한쪽 상단(무대)에 밴드」, 2장 어릿광대가 「밴드 옆 한구석에서 히죽히죽」. 높이 0.45m 나무 단, 앞에 주름 천 휘장, 옆 계단 두 칸. 위에 1930년대 댄스 밴드의 업라이트 피아노, 드럼(큰북·작은북·심벌), 세워 둔 콘트라베이스, 보면대 넷과 의자 넷(연주자는 엔진이 둔다). 편성은 고증 추정.',
    build: () => {
      const g = new THREE.Group(), W = 4.0, D = 2.4, h = 0.45, top = h;
      add(g, B(W, 0.05, D, C.oak, 0, h - 0.025, 0), B(W - 0.04, h - 0.05, D - 0.04, C.oakD, 0, (h - 0.05) / 2, 0));
      g.add(bandValance(W,h-.06));
      [0, 1].forEach((i) => g.add(B(0.6, h / 2 * (i + 1) - 0.02, 0.3, C.oak, W / 2 - 0.4, (h / 2 * (i + 1)) / 2, D / 2 + 0.3 - i * 0.3 + 0.15)));
      // 업라이트 피아노
      add(g, B(1.4, 1.2, 0.55, C.ebony, -1.1, top + 0.6, -D / 2 + 0.35), B(1.3, 0.04, 0.25, C.ebony, -1.1, top + 0.72, -D / 2 + 0.72), S(1.2, 0.02, 0.14, C.white, -1.1, top + 0.745, -D / 2 + 0.7, { t: 0.002 }));
      const keys=TX('upright-keys',832,96,(x,w,h)=>{
        x.fillStyle='#ded8bf';x.fillRect(0,0,w,h);
        for(let j=0;j<52;j++){
          x.fillStyle='#352a22';x.fillRect(16*j,0,2,h);
          if(j%7!==1&&j%7!==4&&j<51){
            x.fillStyle='#19171c';x.fillRect(j*16+12,0,10,59);
            x.fillStyle='#584642';x.fillRect(j*16+13,0,2,55);
          }
        }
      });
      g.add(flat(1.2,.14,keys,-1.1,top+.756,-.50));
      const panel=TX('upright-case',512,152,(x,w,h)=>{
        x.fillStyle='#291b1c';x.fillRect(0,0,w,h);
        for(const [i,c] of [[2,'#936635'],[6,'#0c0909'],[13,'#65462c']]){
          x.strokeStyle=c;x.lineWidth=2;x.strokeRect(i,i,w-i*2,h-2*i);
          for(const a of [24,345])x.strokeRect(a+i,22+i,142-2*i,108-2*i);
        }
        x.strokeStyle='#a67b47';x.lineWidth=1.9;
        for(let i=0;i<12;i++){
          x.save();x.translate(w/2,h/2);x.rotate(i*PI/6);x.beginPath();
          x.ellipse(19,0,23,7,0,0,2*PI);x.stroke();x.restore();
        }
      });
      g.add(vsheet(1.36,.39,panel,-1.1,top+.969,-.571));
      // 드럼
      add(g, Y(0.28, 0.28, 0.36, 0xd8cfb8, 0.5, top + 0.3, -0.6, { rx: HP, seg: 20 }), Y(0.18, 0.18, 0.14, C.silver, 0.95, top + 0.55, -0.45, { seg: 16 }), rod([0.95, top, -0.45], [0.95, top + 0.48, -0.45], 0.01, C.nickel));
      add(g, rod([0.15, top, -0.75], [0.15, top + 0.95, -0.75], 0.01, C.nickel), Y(0.2, 0.2, 0.006, C.gold, 0.15, top + 0.96, -0.75, { seg: 18 }));
      g.add(tor(.272,.015,0x935c35,.5,top+.3,-.414,{ink:false,ts:32}));
      g.add(tor(.249,.005,0x493428,.5,top+.3,-.416,{ink:false,ts:32}));
      // 콘트라베이스의 잘록한 옆판과 지판, 줄받침, 현과 줄감개
      const bass=new THREE.Group(), body=new THREE.Shape();
      body.moveTo(0,.16);
      body.bezierCurveTo(-.31,.16,-.36,.39,-.24,.57);
      body.bezierCurveTo(-.16,.63,-.16,.77,-.23,.8);
      body.bezierCurveTo(-.31,1.04,-.11,1.02,-.04,1.18);
      body.lineTo(.04,1.18);
      body.bezierCurveTo(.11,1.02,.31,1.04,.23,.8);
      body.bezierCurveTo(.16,.77,.16,.63,.24,.57);
      body.bezierCurveTo(.36,.39,.31,.16,0,.16);
      bass.add(M(new THREE.ExtrudeGeometry(body,{depth:.16,bevelSize:.012,bevelThickness:.014,bevelSegments:2,curveSegments:7}),0x9d491f,0,0,-.08,{t:.004}));
      bass.add(rod([0,0,0],[0,.18,0],.009,C.nickel),rod([0,1.13,0],[0,1.89,.02],.034,0x7f391b));
      bass.add(S(.078,.99,.024,C.ebony,0,1.31,.113,{rx:-.047}),S(.122,.029,.067,0xd5a65e,0,.60,.123),S(.066,.245,.018,C.ebony,0,.335,.105));
      bass.add(ball(.054,0x723c1c,0,1.91,.029));
      for(let i=0;i<4;i++){
        const x=.014*(i-1.5);
        bass.add(rod([x,.435,.118],[x,.613,.158],.002,C.silver,{seg:4}),rod([x,.613,.158],[x,1.814,.108],.002,C.silver,{seg:4}));
        bass.add(sY(.016,.016,.055,C.gold,(i%2?1:-1)*.05,1.73+.038*i,.03,{rz:HP,ink:false}));
      }
      for(const a of [-1,1]){
        const curve=new THREE.CatmullRomCurve3([[.12,.51],[.15,.53],[.115,.638],[.105,.709],[.13,.725]].map(([x,y])=>new THREE.Vector3(a*x,y,.097)));
        bass.add(M(new THREE.TubeGeometry(curve,12,.008,5,false),C.ebony,0,0,0,{ink:false}));
      }
      bass.position.set(1.55,top,-.65);bass.rotation.y=-.27;g.add(bass);
      // 브러시 자국이 남은 금속 보면대 뒷판. 연주자는 관객 반대쪽에서 악보를 읽는다.
      const music=TX('band-brass',384,256,(ctx,w,h)=>{
        const paint=ctx.createLinearGradient(0,0,w,h);
        paint.addColorStop(0,'#344847');paint.addColorStop(.5,'#17292a');paint.addColorStop(1,'#243435');
        ctx.fillStyle=paint;ctx.fillRect(0,0,w,h);
        for(const pad of [6,17]){
          ctx.strokeStyle=pad===6?'#ca955e':'#8b6944';ctx.lineWidth=pad===6?6:3;
          ctx.strokeRect(pad,pad,w-2*pad,h-2*pad);
        }
        ctx.translate(w/2,h*.77);ctx.strokeStyle='#c79964';ctx.lineWidth=4;
        for(let i=-4;i<=4;i++){
          ctx.save();ctx.rotate(i*.235);ctx.beginPath();ctx.moveTo(0,-10);
          ctx.lineTo(-11,-108);ctx.lineTo(0,-145);ctx.lineTo(11,-108);ctx.closePath();ctx.stroke();ctx.restore();
        }
      });
      [-1.28,-.58,.012,.94].forEach((x, i) => {
        const z = .69 + (i % 2) * .14, height=[1,.88,1.09,.96][i];
        add(g, rod([x, top+.035, z], [x, top + height, z], 0.012, C.ironL), S(.394,.268,.016,0x2a2622,x,top+height,z,{rx:-.29}), B(0.4, 0.04, 0.4, C.walnut, x, top + 0.45, z - 0.55));
        g.add(vsheet(.39,.263,music,x,top+height+.003,z+.011,{rx:-.29}));
        for(let j=0;j<3;j++){
          const a=j*PI*2/3;
          g.add(rod([x,top+.115,z],[x+.165*Math.sin(a),top+.012,z+.165*Math.cos(a)],.011,C.ironL));
        }
        g.add(sY(.021,.021,.062,C.gold,x,top+.58,z,{ink:false}));
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.03, 0.44, 0.03, C.walnutD, x + sx * 0.17, top + 0.22, z - 0.55 + sz * 0.17, { t: 0.003 }))));
        g.add(B(0.4, 0.4, 0.03, C.walnut, x, top + 0.67, z - 0.74));
      });
      return g;
    },
  });
  function fanFrond(g, x, y, z, ang, tilt, len, c) {   // 종려 잎: 부채꼴 잎 조각
    const f = new THREE.Group();
    f.add(rod([0, 0, 0], [0, len * 0.6, len * 0.2], 0.01, C.bark));
    for (let i = -4; i <= 4; i++) f.add(B(0.05, 0.006, len * 0.5, c, i * 0.04, len * 0.66 + Math.abs(i) * -0.02, len * 0.42, { t: 0.002, ry: i * 0.16, rx: 0.3, edges: false }));
    f.position.set(x, y, z); f.rotation.y = ang; f.rotation.x = tilt; g.add(f);
  }
  R('jongryeo-pacho', {
    name: '종려수·파초 화분', room: '1 명수대 무도회 홀', kind: 'floor', size: [1.07, 2.27, 0.99],
    desc: '원작 1장 「한 모퉁이에 종려수(棕梠樹)/파초 그늘 아래 소파」, 3장 다방 백구 「파초나무 그늘」. 청화 무늬 큰 사기 화분과 나무 받침. 상태: o.kind=jongryeo(기본: 털 감긴 줄기와 부채꼴 잎) | pacho(넓은 노 모양 잎). 화분 무늬는 고증 추정.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.32, 0.32, 0.08, C.walnut, 0, 0.04, 0, { seg: 8 }), lathe([[0.2, 0], [0.3, 0.08], [0.33, 0.25], [0.3, 0.44], [0.34, 0.48], [0, 0.48]], 0xe6e2d8, 0, 0.08, 0, { seg: 18 }), Y(0.3, 0.3, 0.02, 0x2f5a8a, 0, 0.35, 0, { seg: 18, ink: false }), Y(0.29, 0.29, 0.02, C.soil, 0, 0.55, 0, { seg: 16 }));
      if (o.kind === 'pacho') {
        add(g, Y(0.07, 0.09, 0.9, 0x6a7a3a, 0, 0.98, 0));
        for (let i = 0; i < 6; i++) { const a = i * 1.05, lf = new THREE.Group(); lf.add(rod([0, 0, 0], [0, 0.45, 0.25], 0.012, 0x6a8a3a)); lf.add(B(0.32, 0.01, 0.95, 0x5a8a3e, 0, 0.62, 0.68, { rx: -0.55 + (i % 2) * 0.2, t: 0.003, edges: false })); lf.position.set(0, 1.35, 0); lf.rotation.y = a; g.add(lf); }
      } else {
        add(g, Y(0.06, 0.08, 1.1, 0x4a3a2a, 0, 1.1, 0, { seg: 10 }));
        for (let i = 0; i < 5; i++) g.add(tor(0.075, 0.012, 0x6a5238, 0, 0.7 + i * 0.2, 0, { rx: HP, t: 0.002 }));
        for (let i = 0; i < 9; i++) fanFrond(g, 0, 1.62, 0, i * 0.7, 0.35 + (i % 3) * 0.2, 0.75, i % 2 ? C.pine : 0x4a6a3e);
      }
      return g;
    },
  });
  R('hall-byeongnallo', {
    name: '홀 대리석 벽난로', room: '1 명수대 무도회 홀', kind: 'wall', size: [1.8, 2.36, 0.48],
    desc: '1930년대 경성 부호 양옥 홀의 대리석 벽난로: 좌우 기둥, 선반, 무쇠 화격자와 장작 받침, 놋쇠 난로망, 위에 금테 거울. 3월 보름밤이라 불은 약하게. 원작에 묘사 없음 — 고증 추정. 상태: o.lit 이면 장작불이 빛난다.',
    build: (o = {}) => {
      const g = new THREE.Group(), mb = C.marble, mbD = C.marbleD;
      add(g, B(1.7, 0.05, 0.48, mbD, 0, 0.025, 0.24), B(0.24, 1.1, 0.3, mb, -0.68, 0.6, 0.15), B(0.24, 1.1, 0.3, mb, 0.68, 0.6, 0.15), B(1.6, 0.2, 0.3, mb, 0, 1.05, 0.15), B(1.8, 0.06, 0.38, mbD, 0, 1.18, 0.19));
      add(g, B(1.12, 0.94, 0.02, 0x161210, 0, 0.52, 0.01), B(0.7, 0.05, 0.3, C.iron, 0, 0.18, 0.18), B(0.7, 0.2, 0.02, C.iron, 0, 0.27, 0.3));
      [-0.25, 0.25].forEach((x) => add(g, B(0.04, 0.26, 0.04, C.iron, x, 0.18, 0.34), ball(0.03, C.brass, x, 0.33, 0.34)));
      for (let i = 0; i < 3; i++) g.add(Y(0.045, 0.045, 0.55, 0x5a3a22, -0.05 + i * 0.05, 0.25 + (i % 2) * 0.06, 0.2, { rz: HP, ry: 0.2 * (i - 1) }));
      if (o.lit) { const f = G.PropLib.fire({ w: 0.55, d: 0.22, h: 0.34, kind: 'wood', power: 0.8, sparks: 6, back: 0.17, gw: 0.9, gh: 0.7, seed: 14 }); f.position.set(0, 0.22, 0.19); g.add(f); }   // 보름밤의 약한 불
      g.add(slab([[-0.62, 0], [0.62, 0], [0.62, 0.85], [0, 1.0], [-0.62, 0.85]], 0.04, C.gilt, 0, 1.25, 0.02));
      g.add(M(new THREE.PlaneGeometry(1.1, 0.78), MIRROR, 0, 1.68, 0.041, { ink: false }));
      add(g, Y(0.05, 0.06, 0.22, C.brass, -0.6, 1.32, 0.25, { seg: 12 }), Y(0.05, 0.06, 0.22, C.brass, 0.6, 1.32, 0.25, { seg: 12 }));
      return g;
    },
  });
  function cardTex(k, lines, o = {}) {
    return TX('card-' + k, o.w || 320, o.h || 220, (x, w, h) => {
      agePaper(x, w, h, o.base || '#f2ece0', o.seed || 2, 3);
      if (o.border) { x.strokeStyle = o.border; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); x.lineWidth = 1; x.strokeRect(14, 14, w - 28, h - 28); }
      lines.forEach(([t, s, y, wt, col]) => { x.fillStyle = col || '#2a2018'; x.font = `${wt || ''} ${s}px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, y); });
      if (o.peacock) { x.strokeStyle = '#3f6b5a'; x.lineWidth = 2; for (let i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(w / 2, 62); x.lineTo(w / 2 + i * 14, 24); x.stroke(); x.beginPath(); x.arc(w / 2 + i * 14, 22, 4, 0, 7); x.stroke(); } }
    });
  }
  // The conductor's programme and the guest's pencil marks are separate
  // observations. Neither sheet states which tune answers the question.
  function danceSheet(card) {
    const W=card?800:1024, H=card?556:610;
    const paper=TX(card?'dance-reservations':'dance-programme',W,H,(c,w,h)=>{
      const ink='#302621', gold='#99692c', green='#214c45';
      const draw=(s,x,y,sz,color=ink,align='left')=>{
        c.font='bold '+sz+'px "Gowun Batang",'+MJ;
        c.textBaseline='middle'; c.textAlign=align; c.fillStyle=color; c.fillText(s,x,y);
      };
      agePaper(c,w,h,card?'#fcf0ce':'#f8e7c9',42,9);
      c.strokeStyle=card?gold:green; c.lineWidth=4;
      c.strokeRect(14,14,w-28,h-28);c.lineWidth=1.5;c.strokeRect(22,22,w-44,h-44);
      if(card){
        c.save(); c.translate(84,72); c.rotate(-.65);
        for (const [rx,ry,dy,color] of [[25,41,0,gold],[18,27,-6,'#dabb6e'],[11,16,-9,green]]){
          c.fillStyle=color;c.beginPath();c.ellipse(0,dy,rx,ry,0,0,Math.PI*2);c.fill();
        }
        c.restore(); draw('주은몽  ·  1938. 3. 15.',448,76,54,green,'center');
      }else draw('명수대 생일 무도회  ·  연주 순서',w/2,75,52,green,'center');
      c.fillStyle=gold;c.fillRect(35,126,w-70,3);
      const songs=['왈츠','폭스트롯','파소 도블레','왈츠','폭스트롯','블루스'];
      const partners=['오상억','백남수','문학수','백남수','이선배','백영호'];
      const times=['9:30','9:42','9:54','10:06','10:18','10:30'];
      songs.forEach((name,i)=>{
        const y=(card?165:172)+i*(card?65:74);
        c.fillStyle='rgba(132,84,46,.43)'; c.fillRect(42,y+31,w-84,1.6);
        draw(i+1,card?70:243,y,44,gold,'center');
        draw(name,card?132:326,y,48);
        if(card){
          draw(partners[i],475,y,48,green);
          if([0,3,5].includes(i)){
            c.save();c.translate(704,y);c.rotate((i-3)*.077);
            c.strokeStyle='#484447';c.lineWidth=6;c.lineCap='round';
            c.beginPath();c.moveTo(-19,1);c.lineTo(-6,18);c.lineTo(22,-21);c.stroke();c.restore();
          }
        }else{
          draw(times[i],172,y,47,ink,'right');
          if(i===2)draw('(캐스터네츠)',952,y,44,ink,'right');
        }
      });
    });
    const w=card ? .20:.52, d=card ? .14:.31;
    const g=grp(S(w,.002,d,0xcaa976,0,.001,0,{t:.0006}),flat(w-.003,d-.003,paper,0,.00225,0));
    // Only the recentered inspection copy needs to face the hand camera.
    g.addEventListener('added', function facePage() {
      g.removeEventListener('added', facePage);
      if (g.userData.spaceEntry || !g.userData.propDef) return;
      g.rotation.set(0.69, 0.355, 0, 'YXZ');
      g.position.applyEuler(g.rotation);
    });
    return g;
  }
  R('chodaejang', {
    name: '공작부인의 춤 카드', room: '1 명수대 무도회 홀', kind: 'hand', size: [0.2, 0.003, 0.14],
    desc: '금박 공작 깃이 있는 상아빛 춤 카드. 예약한 상대와 연필로 남긴 표식이 있다.',
    build: () => danceSheet(true),
  });
  R('iseonbae-myeongham', {
    name: '이선배의 명함', room: '1 명수대 무도회 홀', kind: 'hand', size: [0.055, 0.0015, 0.091],
    desc: '원작 1장 명함 「화가 이선배(李宣培)」 한 줄 — 「청년화가 김수일군을 대신하여 찾아온 사람」. 경찰서 「경성시민 직업별 장부」 화가란에 없는 이름(공간 4). 흰 명함지에 한자 세로 인쇄(배치는 고증 추정).',
    build: () => {
      const tex = TX('meishi', 132, 220, (x, w, h) => { agePaper(x, w, h, '#f4f1e8', 12, 2); vwrite(x, ['이선배'], { right: w / 2, top: 40, size: 34, lh: 1.25 }); vwrite(x, ['화가'], { right: w / 2 + 40, top: 46, size: 15 }); });
      return grp(S(0.055, 0.0015, 0.091, 0xf4f1e8, 0, 0.00075, 0, { t: 0.0008 }), flat(0.054, 0.09, tex, 0, 0.0016, 0));
    },
  });
  R('geomeun-mask', {
    name: '검은 비로드 마스크', room: '1 명수대 무도회 홀', kind: 'hand', size: [0.2, 0.03, 0.1],
    desc: '1장 백남수는 「가장 없이 눈에 검은 마스크만」, 2장 이선배는 「큰 마스크로 눈·이마 가리고」. 눈구멍 둘을 뚫은 검은 비로드 반가면과 검은 끈. 상태: o.big 이면 이마까지 덮는 큰 것(이선배).',
    build: (o = {}) => {
      const g = new THREE.Group(), hgt = o.big ? 0.085 : 0.06;
      const pts = [[-0.09, 0], [-0.07, -hgt * 0.45], [-0.02, -hgt * 0.5], [0, -hgt * 0.3], [0.02, -hgt * 0.5], [0.07, -hgt * 0.45], [0.09, 0], [0.07, hgt * 0.5], [0, hgt * 0.45], [-0.07, hgt * 0.5]];
      const holes = [-1, 1].map((s) => { const h = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; h.push([s * 0.042 + Math.cos(a) * 0.022, Math.sin(a) * 0.012]); } return h; });
      const m = slab(pts, 0.006, 0x16141a, 0, 0.02, 0, { holes, t: 0.002 }); m.rotation.x = -HP + 0.25; g.add(m);
      [-1, 1].forEach((s) => g.add(rod([s * 0.088, 0.02, 0], [s * 0.1, 0.003, 0.07], 0.002, 0x16141a)));
      return g;
    },
  });
  R('eun-siga-case', {
    name: '은 시가렛 케이스', room: '1 명수대 홀 / 16 명수대 2층 응접실', kind: 'hand', size: [0.086, 0.012, 0.072],
    desc: '1장 오상억의 「은 시가렛케이스」, 26장 이층 응접실 시가렛 케이스의 「시끼시마」(敷島, 종이 물부리 달린 궐련). 엔진 터닝 무늬 은 케이스. 상태: o.open 이면 뚜껑이 서고 궐련이 고무줄 밑에 가지런하다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.086, d = 0.072;
      add(g, S(w, 0.006, d, C.silver, 0, 0.003, 0, { t: 0.001 }));
      const lid = new THREE.Group(); lid.add(S(w, 0.006, d, C.silver, 0, 0.003, d / 2, { t: 0.001 })); for (let i = 0; i < 6; i++) lid.add(S(w * 0.9, 0.0008, 0.002, 0x9a9b98, 0, 0.0062, d / 2 - 0.03 + i * 0.012, { ink: false }));
      lid.position.set(0, 0.006, -d / 2); if (o.open) lid.rotation.x = -1.9; g.add(lid);
      if (o.open) for (let i = 0; i < 7; i++) add(g, sY(0.0042, 0.0042, w * 0.86, 0xf1ece0, 0, 0.0065, -d / 2 + 0.008 + i * 0.0094, { rz: HP, seg: 8 }), sY(0.0043, 0.0043, 0.03, 0xe2d6b6, -w * 0.28, 0.0065, -d / 2 + 0.008 + i * 0.0094, { rz: HP, seg: 8 }));
      return g;
    },
  });

  // ======================================================================
  // 2. 명수대 화장실과 옆 침실 — 2·22·25장
  // ======================================================================
  R('sammyeongyeong', {
    name: '삼면경 화장대와 의자', room: '2 명수대 화장실', kind: 'floor', size: [1.11, 1.76, 1.16],
    desc: '원작 2장 「커다란 삼면경(三面鏡) 앞에 쓰러진 은몽」, 은몽의 진술 「삼면경 앞에서 얼굴 고치는데 주홍 도화복 어릿광대가 바람처럼 등 뒤에 나타나 거울에 비침」. 마호가니 화장대(서랍 다섯), 가운데 큰 거울과 경첩 단 날개 거울 둘, 향수병·분갑·크림 단지, 앞에 둥근 의자. 상태: o.angle 날개 거울 각도(라디안, 기본 0.6 — 돌려 가며 등 뒤 들창이 비치는지 맞추는 퍼즐).',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.mahog, W = 1.1, D = 0.48, top = 0.72, ang = o.angle === undefined ? 0.6 : o.angle;
      add(g, B(W, 0.04, D, f, 0, top - 0.02, 0), B(0.34, top - 0.04, D - 0.04, f, -W / 2 + 0.17, (top - 0.04) / 2, 0), B(0.34, top - 0.04, D - 0.04, f, W / 2 - 0.17, (top - 0.04) / 2, 0), B(W - 0.7, 0.14, D - 0.04, f, 0, top - 0.11, 0));
      [-1, 1].forEach((s) => [0, 1].forEach((i) => add(g, S(0.3, 0.26, 0.01, C.mahogD, s * (W / 2 - 0.17), 0.18 + i * 0.3, D / 2 - 0.015), ball(0.012, C.brass, s * (W / 2 - 0.17), 0.18 + i * 0.3, D / 2 - 0.005))));
      add(g, S(0.34, 0.1, 0.01, C.mahogD, 0, top - 0.11, D / 2 - 0.015), ball(0.012, C.brass, 0, top - 0.11, D / 2 - 0.005));
      const mH = 0.86, cy = top + 0.08 + mH / 2;
      add(g, B(0.6, mH + 0.08, 0.04, f, 0, cy, -D / 2 + 0.06), M(new THREE.PlaneGeometry(0.54, mH), MIRROR, 0, cy, -D / 2 + 0.081, { ink: false }), B(0.66, 0.06, 0.05, f, 0, cy + mH / 2 + 0.07, -D / 2 + 0.06));
      [-1, 1].forEach((s) => {
        const wing = new THREE.Group();
        add(wing, B(0.3, mH - 0.06, 0.035, f, s * 0.15, 0, 0), M(new THREE.PlaneGeometry(0.25, mH - 0.12), MIRROR, s * 0.15, 0, 0.018, { ink: false }));
        wing.position.set(s * 0.3, cy - 0.03, -D / 2 + 0.06); wing.rotation.y = -s * ang; g.add(wing);
      });
      add(g, lathe([[0.03, 0], [0.032, 0.05], [0.012, 0.07], [0.012, 0.09], [0, 0.09]], 0xd9b8c8, -0.3, top, 0.05, { t: 0.002 }), lathe([[0.025, 0], [0.03, 0.06], [0.01, 0.08], [0, 0.08]], 0xb8d0c8, -0.22, top, 0.1, { t: 0.002 }));
      add(g, Y(0.06, 0.06, 0.04, 0xe8d8c4, 0.25, top + 0.02, 0.05, { seg: 18 }), Y(0.035, 0.035, 0.05, C.porcelain, 0.38, top + 0.025, -0.02, { seg: 14 }), ball(0.03, 0xf2e8ec, 0.25, top + 0.05, 0.05));
      add(g, Y(0.2, 0.2, 0.1, 0xcaa6a6, 0, 0.44, 0.72, { seg: 20 }), Y(0.18, 0.18, 0.03, f, 0, 0.375, 0.72, { seg: 20 }));
      [0, 1, 2].forEach((i) => { const a = i * PI * 2 / 3 + 0.5; g.add(plank([Math.cos(a) * 0.12, 0.37, 0.72 + Math.sin(a) * 0.12], [Math.cos(a) * 0.17, 0, 0.72 + Math.sin(a) * 0.17], 0.03, 0.03, f)); });
      return at(g, 0.1, top + 0.01, 0.12);
    },
  });
  R('ot-jang', {
    name: '양복장(옷장)', room: '2 명수대 화장실', kind: 'floor', size: [1.2, 2.04, 0.6],
    desc: '분장실 겸 드레스룸인 화장실의 마호가니 양복장: 오른쪽 문에 거울, 아래 서랍 둘, 위 처마돌림. 22장 추리 「화장실에서 드레스 벗고 미리 장만한 주홍 도화복, 주홍 수건」을 숨겨 둔 자리(게임용 배치, 원문은 숨긴 곳을 밝히지 않음). 상태: o.open 이면 왼쪽 문이 열려 걸린 주홍 도화복과 주홍 수건이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.mahog, W = 1.2, D = 0.58, H = 2.0;
      add(g, B(W, 0.1, D, C.mahogD, 0, 0.05, 0), B(0.03, H - 0.1, D, f, -W / 2 + 0.015, H / 2 + 0.05, 0), B(0.03, H - 0.1, D, f, W / 2 - 0.015, H / 2 + 0.05, 0), B(W, H - 0.1, 0.02, C.mahogD, 0, H / 2 + 0.05, -D / 2 + 0.01), B(W + 0.04, 0.06, D + 0.04, f, 0, H + 0.02, 0));
      [0, 1].forEach((i) => add(g, B(W - 0.06, 0.2, 0.02, f, 0, 0.22 + i * 0.22, D / 2 - 0.01), ball(0.014, C.brass, -0.2, 0.22 + i * 0.22, D / 2 + 0.005), ball(0.014, C.brass, 0.2, 0.22 + i * 0.22, D / 2 + 0.005)));
      const dh = H - 0.62, dy = 0.56 + dh / 2;
      const right = grp(B(W / 2 - 0.03, dh, 0.025, f, -(W / 2 - 0.03) / 2, 0, 0), M(new THREE.PlaneGeometry(0.4, dh - 0.3), MIRROR, -(W / 2 - 0.03) / 2, 0, 0.014, { ink: false }), ball(0.014, C.brass, -(W / 2 - 0.08), 0, 0.02));
      right.position.set(W / 2 - 0.03, dy, D / 2 - 0.0125); g.add(right);
      const left = grp(B(W / 2 - 0.03, dh, 0.025, f, (W / 2 - 0.03) / 2, 0, 0), S(0.4, dh - 0.3, 0.008, C.mahogD, (W / 2 - 0.03) / 2, 0, 0.014), ball(0.014, C.brass, W / 2 - 0.08, 0, 0.02));
      left.position.set(-W / 2 + 0.03, dy, D / 2 - 0.0125); left.rotation.y = o.open ? -1.6 : 0; g.add(left);
      g.add(Y(0.01, 0.01, W - 0.08, C.brass, 0, H - 0.2, 0, { rz: HP }));
      if (o.open) {
        const cos = new THREE.Group();
        add(cos, rod([-0.2, 0, 0], [0.2, 0, 0], 0.006, C.walnut), rod([0, 0, 0], [0, 0.06, 0], 0.004, C.nickel));
        add(cos, B(0.42, 0.95, 0.16, C.ju, 0, -0.52, 0, { t: 0.005 }), tor(0.11, 0.04, C.ju, 0, -0.06, 0, { rx: HP, t: 0.004 }));
        [0.25, 0.45, 0.65].forEach((y) => cos.add(ball(0.025, 0xf0e6d0, 0, -y, 0.085)));
        cos.position.set(-0.28, H - 0.26, 0); g.add(cos);
        g.add(B(0.3, 0.25, 0.04, C.ju, -0.05, H - 0.65, 0.05, { t: 0.003, rz: 0.1 }));
      }
      return g;
    },
  });
  R('dohwabok', {
    name: '주홍 도화복과 주홍 수건', room: '2 명수대 화장실', kind: 'hand', size: [0.64, 0.12, 0.5],
    desc: '원작 1장 「목에 큰 깃 달린 주홍색 도화복, 붉은 수건으로 머리 동여맴」(파리앗치 = pagliacci). 22장: 은몽이 화장실에서 갈아입었다가 벗은 1인 2역 의상. 개켜 놓은 주홍 공단 광대옷(흰 방울 단추 셋), 목에 두르는 큰 주름 깃, 머리 동이는 주홍 수건.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.42, 0.06, 0.48, C.ju, -0.06, 0.03, 0, { t: 0.004 }), B(0.38, 0.03, 0.3, C.juD, -0.06, 0.075, 0.05, { t: 0.003 }));
      [-0.1, 0.02, 0.14].forEach((z) => g.add(ball(0.02, 0xf0e6d0, -0.06, 0.09, z)));
      const ruff = new THREE.Group(); for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2; ruff.add(B(0.05, 0.03, 0.025, i % 2 ? C.ju : 0xc95a40, Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1, { ry: -a, t: 0.002 })); }
      ruff.position.set(-0.06, 0.105, -0.16); g.add(ruff);
      add(g, B(0.16, 0.012, 0.42, C.ju, 0.24, 0.006, 0.02, { ry: 0.3, t: 0.002 }), B(0.06, 0.02, 0.06, C.juD, 0.27, 0.016, -0.12, { t: 0.002 }));
      return g;
    },
  });
  R('bunchup', {
    name: '분갑·분첩과 광대 물감', room: '2 명수대 화장실', kind: 'hand', size: [0.32, 0.06, 0.2],
    desc: '원작 1장 어릿광대 얼굴 「흰떡 같은 분칠 얼굴에 빨강·파랑·노랑으로 눈·코·입을 간판처럼 그림」, 22장 「흰떡 분칠에 간판 색칠」. 화장대 위 백분 분갑과 분첩, 빨강·파랑·노랑 무대 물감 접시 셋과 붓, 손거울(1장 이선배도 거울로 얼굴 확인). 물건 구성은 고증 추정.',
    build: () => {
      const g = new THREE.Group();
      // 화장대 위 묶음의 한가운데에는 빈 상판 대신 손이 가는 분첩이 놓인다.
      add(g, Y(0.05, 0.05, 0.03, 0xe6d6c4, 0.01, 0.015, -0.006, { seg: 20 }), Y(0.045, 0.045, 0.004, 0xfaf6f0, 0.01, 0.032, -0.006, { seg: 20 }), M(new THREE.SphereGeometry(0.035, 14, 8), T.mat(0xf2e4ea), 0.01, 0.04, -0.006, { s: [1, 0.35, 1], t: 0.002 }));
      [[0xb8412c, -0.056], [0x3a5a9a, 0], [0xd8b040, 0.056]].forEach(([c, z]) => add(g, Y(0.022, 0.02, 0.012, C.porcelain, -0.09, 0.006, z, { seg: 14 }), Y(0.018, 0.018, 0.004, c, -0.09, 0.013, z, { seg: 14, ink: false })));
      add(g, rod([-0.053, 0.003, -0.089], [0.087, 0.003, -0.069], 0.003, C.walnut), rod([0.087, 0.003, -0.069], [0.107, 0.0035, -0.066], 0.0035, 0x2a2018));
      add(g, Y(0.045, 0.045, 0.008, C.silver, 0.112, 0.004, 0.014, { seg: 18 }), M(new THREE.CircleGeometry(0.04, 18), MIRROR, 0.112, 0.0085, 0.014, { rx: -HP, ink: false }), S(0.08, 0.008, 0.016, C.silver, 0.112, 0.004, 0.063));
      return g;
    },
  });
  // 비수(양날) / 단도(외날, 칼집)
  function dagger(o = {}) {
    const g = new THREE.Group();
    if (o.kind === 'dando') {
      add(g, S(0.12, 0.003, 0.02, C.silver, 0.06, 0.012, 0, { t: 0.001 }), S(0.11, 0.022, 0.026, 0x6a4a2c, -0.055, 0.013, 0, { t: 0.002 }), S(0.012, 0.026, 0.03, C.brassD, 0.002, 0.013, 0, { t: 0.001 }));
      add(g, S(0.14, 0.02, 0.026, 0x3a2a1e, 0.09, 0.012, 0.06, { t: 0.002, ry: 0.08 }));
      return g;
    }
    g.add(slab([[0, -0.012], [0.16, -0.002], [0.17, 0], [0.16, 0.002], [0, 0.012]], 0.004, C.silver, 0.01, 0.0055, 0, { rx: -HP, t: 0.001 }));
    add(g, S(0.012, 0.012, 0.07, C.brassD, 0.004, 0.0055, 0, { t: 0.001 }), Y(0.008, 0.009, 0.09, 0x2a1e18, -0.048, 0.0055, 0, { rz: HP, seg: 10 }), ball(0.011, C.brassD, -0.096, 0.0055, 0));
    for (let i = 0; i < 5; i++) g.add(tor(0.0088, 0.0012, C.brassD, -0.015 - i * 0.017, 0.0055, 0, { ry: HP, t: 0.0005 }));
    if (o.wrapped) add(g, B(0.16, 0.022, 0.12, 0xf0ece2, -0.04, 0.011, 0.01, { t: 0.002, ry: 0.2 }), B(0.1, 0.03, 0.06, 0xece6da, -0.05, 0.02, 0.0, { t: 0.002, ry: -0.3 }));
    return g;
  }
  R('bisu', {
    name: '비수(단도)', room: '2 명수대 화장실 / 17 노조미 이등객실', kind: 'hand', size: [0.29, 0.011, 0.07],
    desc: '원작 2장 「왼편 어깨에 비수」, 이선배가 「손수건으로 칼자루를 쥐고 뽑으며 "경찰 당국이 올 때까지는 누구든지 이 칼에 손을 대지 마시요"」, 감정 결과 지문 없음(헝겊으로 싸 쥔 듯). 양날 강철 날, 놋쇠 코등이, 놋쇠 띠 감은 흑단 자루. 피는 표현하지 않는다. 상태: o.wrapped 이면 손수건에 싸여 있다(압수 상태), o.kind=dando 면 26장 오첨지 포켓에서 나온 「예리한 단도」(외날, 나무 자루와 칼집).',
    build: (o = {}) => dagger(o),
  });
  R('gongjak-yahoebok', {
    name: '공작 관과 흰 야회복(인대)', room: '2 명수대 화장실', kind: 'floor', size: [0.76, 2.0, 0.92],
    desc: '원작 1장 공작부인 「머리에 꼬리를 활짝 편 공작의 관, 흰 바탕에 금실 수놓은 야회복」. 22장: 은몽은 이 드레스를 벗고 도화복으로 갈아입었다. 나무 받침 인대에 입힌 끌리는 흰 공단 야회복(금실 덩굴 수), 머리 자리에 공작 꼬리를 부채처럼 편 관. 인대 모양은 고증 추정.',
    build: () => {
      const g = new THREE.Group();
      add(g, Y(0.18, 0.2, 0.04, C.walnut, 0, 0.02, 0, { seg: 16 }), rod([0, 0.04, 0], [0, 0.5, 0], 0.015, C.walnut));
      g.add(lathe([[0.0, 0.0], [0.36, 0.0], [0.3, 0.3], [0.2, 0.7], [0.13, 0.95], [0.12, 1.05], [0.15, 1.2], [0.14, 1.3], [0.06, 1.38], [0, 1.38]], 0xf3efe6, 0, 0.04, 0.02, { seg: 24, s: [1, 1, 1.15] }));
      g.add(B(0.5, 0.012, 0.5, 0xf3efe6, 0, 0.046, 0.3, { rx: 0.05, t: 0.003 }));
      for (let i = 0; i < 6; i++) g.add(B(0.02, 0.5, 0.006, C.gold, -0.15 + i * 0.06, 0.42, 0.24 - Math.abs(i - 2.5) * 0.02, { rx: -0.3, t: 0.001, edges: false }));
      add(g, ball(0.09, 0xd8c8b0, 0, 1.52, 0.02, { s: [0.9, 1.15, 0.95] }), Y(0.035, 0.04, 0.08, 0xd8c8b0, 0, 1.42, 0.02));
      add(g, tor(0.075, 0.01, C.gold, 0, 1.6, 0.02, { rx: HP }));
      for (let i = -6; i <= 6; i++) {
        const a = i * 0.2, len = 0.32 - Math.abs(i) * 0.008, ex = Math.sin(a) * len, ey = 1.62 + Math.cos(a) * len;
        add(g, rod([Math.sin(a) * 0.05, 1.63, -0.02], [ex, ey, -0.05], 0.003, 0x6a7a4a), M(new THREE.SphereGeometry(0.032, 10, 8), T.mat(0x2f6a62), ex, ey, -0.05, { s: [0.7, 1.1, 0.3], t: 0.002 }), M(new THREE.CircleGeometry(0.012, 10), T.mat(0x1f2f6a), ex, ey, -0.04, { ink: false }));
      }
      return g;
    },
  });
  R('chotdae', {
    name: '놋쇠 촛대', room: '2 명수대 침실(최후의 밤) / 7 삼청동 은몽의 침실', kind: 'hand', size: [0.11, 0.31, 0.11],
    desc: '7장 정전 「어멈! 양초를 가져와요!」, 25장 최후의 밤 「식모가 촛불 켜 들고 흐느낌」. 받침 접시 달린 놋쇠 촛대와 흰 양초. 상태: o.lit 이면 불꽃이 켜진다.',
    build: (o = {}) => {
      const g = grp(lathe([[0.055, 0], [0.055, 0.01], [0.02, 0.025], [0.012, 0.1], [0.018, 0.14], [0.03, 0.15], [0.03, 0.16], [0, 0.16]], C.brass, 0, 0, 0, { t: 0.002 }), sY(0.011, 0.011, 0.12, 0xf0ece0, 0, 0.22, 0, { seg: 10 }));
      g.add(tor(0.02, 0.004, C.brass, 0.06, 0.05, 0, { ry: HP, t: 0.001 }));
      if (o.lit) add(g, M(new THREE.SphereGeometry(0.008, 8, 6), FLAME, 0, 0.295, 0, { s: [1, 2, 1], ink: false }));
      else g.add(sY(0.001, 0.001, 0.01, 0x222222, 0, 0.285, 0));
      return g;
    },
  });

  // ======================================================================
  // 3. 태평동 막다른 골목 — 2·10장
  // ======================================================================
  function wallTex(kind) {
    return TX('wall-' + kind, 256, 256, (x, w, h) => {
      const r = rng(kind.length * 7);
      if (kind === 'stone') {
        x.fillStyle = '#857f74'; x.fillRect(0, 0, w, h);
        // One grey family across the course, with split granite edges.
        // Independent RGB noise left conspicuous pink and green blocks.
        x.fillStyle='#403b34'; x.fillRect(0,0,w,h);
        for(let row=0;row<8;row++)for(let c=-1;c<5;c++){
          const bx=c*64+(row%2)*32,by=row*32,k=Math.floor(88+r()*17);
          x.fillStyle='rgb('+(k+6)+','+(k+2)+','+(k-4)+')';x.fillRect(bx+1,by+1,63,31);
          x.fillStyle='#e1cfab54';x.fillRect(bx+2,by+2,60,1.4);x.fillRect(bx+2,by+2,1,28);
          x.fillStyle='#0c111268';x.fillRect(bx+2,by+30,62,2);
          for(let i=0;i<156;i++){
            x.fillStyle=i%3?'#23252a44':'#e4deca45';
            x.fillRect(bx+1+r()*62,by+2+r()*29,.4+r()*1.5,.38+r());
          }
        }
        const damp=x.createLinearGradient(0,0,0,h);
        damp.addColorStop(0,'#1f20269e');damp.addColorStop(.14,'#060b1315');
        damp.addColorStop(.6,'#2a282500');damp.addColorStop(1,'#222c22db');
        x.fillStyle=damp;x.fillRect(0,0,w,h);
      } else if (kind === 'board') {
        x.fillStyle = '#6a5236'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(${40 + r() * 30},${28 + r() * 20},${16},.5)`; x.fillRect(i * 16, 0, 2, h); x.fillStyle = `rgba(255,240,210,${0.04 + r() * 0.05})`; x.fillRect(i * 16 + 3, 0, 10, h); }
      } else {
        x.fillStyle = '#9a968d'; x.fillRect(0, 0, w, h);
        x.strokeStyle = 'rgba(60,58,52,.35)'; x.lineWidth = 1.5; for (let y = 18; y < h; y += 22) { x.beginPath(); x.moveTo(0, y + (r() - 0.5) * 2); x.lineTo(w, y + (r() - 0.5) * 2); x.stroke(); }
        for (let i = 0; i < 14; i++) { x.fillStyle = `rgba(70,66,58,${0.05 + r() * 0.12})`; const sx = r() * w; x.fillRect(sx, 0, 3 + r() * 10, h * (0.2 + r() * 0.6)); }
        x.fillStyle = 'rgba(50,70,40,.3)'; x.fillRect(0, h - 26, w, 26);
      }
    });
  }
  R('golmok-dam', {
    name: '골목 담장 한 칸(3m)', room: '3 태평동 막다른 골목 / 9 삼청동 정원', kind: 'floor', size: [3.02, 3.6, 0.36],
    desc: '원작 2장 막다른 골목 「가·나·다·라 = 양옥을 둘러싼 두 길(약 3~3.6m) 콘크리트 담장, 마·바·사 = 고등여학교의 두 길 이상 돌담, 갑·을·병·정 = 주인 다른 외채집」, 5장 삼청동 「높은 콘크리트 담장」. 길이 3m 한 칸, 앞면(+z)이 골목 쪽. 상태: o.kind=concrete(기본, 높이 3.6m, 거푸집 자국과 빗물 얼룩) | stone(화강암 마름돌 3.8m) | house(외채집: 회벽·판자벽에 기와 처마, 작은 대문), o.h 높이(삼청동 3.0m). 실제 배치는 원문 그림이 없어 추정 복원.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = o.kind || 'concrete', Wl = 3.0;
      if (k === 'house') {
        const h = o.h || 2.4;
        add(g, L(Wl, 0.3, 0.32, C.granite, 0, 0.15, 0), L(Wl, h - 0.3, 0.2, C.mudL, 0, 0.3 + (h - 0.3) / 2, -0.04));
        g.add(vsheet(1.0, h - 0.6, wallTex('board'), -0.9, 0.3 + (h - 0.6) / 2, 0.062));
        for (let i = 0; i < 4; i++) g.add(L(0.12, h - 0.3, 0.06, C.pinewoodD, -1.44 + i * 0.96, 0.3 + (h - 0.3) / 2, 0.07));
        g.add(prism([[-0.2, h], [0.55, h - 0.25], [0.55, h - 0.18], [-0.2, h + 0.18]], Wl + 0.2, C.tile, 0, { t: 0.01 }));
        for (let i = 0; i < 14; i++) g.add(Y(0.05, 0.05, 0.12, C.tile, -1.5 + i * 0.23, h - 0.22, 0.6, { rx: HP, seg: 8, t: 0.003 }));
        if (o.gate !== false) {
          add(g, L(0.12, 2.1, 0.12, C.pinewoodD, 0.45, 1.05, 0.16), L(0.12, 2.1, 0.12, C.pinewoodD, 1.35, 1.05, 0.16), L(1.06, 0.12, 0.14, C.pinewoodD, 0.9, 2.12, 0.16));
          [0.67, 1.13].forEach((x) => g.add(B(0.44, 1.95, 0.05, 0x6a5236, x, 0.98, 0.14)));
          add(g, ball(0.02, C.iron, 0.86, 1.1, 0.18), ball(0.02, C.iron, 0.94, 1.1, 0.18), S(0.12, 0.2, 0.01, 0xd8cfb8, 1.32, 1.7, 0.225));
        }
        return g;
      }
      const h = o.h || (k === 'stone' ? 3.8 : 3.6);
      if (k === 'stone') {
        // The slab casts the shadow. Its flush facing should receive
        // that shadow, not cast a second one onto itself at grazing angles.
        const face=vsheet(Wl,h-.12,wallTex('stone'),0,(h-.12)/2,.212);
        face.userData.imprint=true;
        face.material.polygonOffset=true;face.material.polygonOffsetFactor=-1;face.material.polygonOffsetUnits=-1;
        add(g,L(Wl,h-.12,.42,C.stone,0,(h-.12)/2,0),face,L(Wl+.04,.12,.5,C.granite,0,h-.06,0));
        const r = rng(4); for (let i = 0; i < 5; i++) g.add(S(0.5, 0.26, 0.04, C.granite, -1.2 + r() * 2.4, 0.3 + r() * (h - 0.8), 0.23, { t: 0.004 }));
      } else {
        add(g, L(Wl, 0.2, 0.36, C.concreteD, 0, 0.1, 0), L(Wl, h - 0.26, 0.25, C.concrete, 0, 0.2 + (h - 0.26) / 2, 0), vsheet(Wl, h - 0.26, wallTex('concrete'), 0, 0.2 + (h - 0.26) / 2, 0.126), L(Wl + 0.02, 0.06, 0.3, C.concreteD, 0, h - 0.03, 0));
      }
      return g;
    },
  });
  R('yuburan-jeongmun', {
    name: '유불란 양옥 정문', room: '3 태평동 막다른 골목', kind: 'floor', size: [2.83, 2.86, 0.67],
    desc: '원작 2장: 이선배는 자기 집 정문까지 달렸으나 경찰 시선 때문에 그대로 지나쳤다(10장). 「오른편 양옥이 유불란 자택」. 콘크리트 문기둥 둘(모자 돌), 창살 끝이 창 모양인 쇠 대문 두 짝, 문기둥에 작은 문등. 문패는 원문에 없어 비워 둔다. 고증 추정(모양). 상태: o.open 이면 한 짝이 안으로 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), pw = 0.46, gw = 1.8;
      [-1, 1].forEach((s) => add(g, L(pw, 2.6, pw, C.concrete, s * (gw / 2 + pw / 2), 1.3, 0), L(pw + 0.08, 0.12, pw + 0.08, C.concreteD, s * (gw / 2 + pw / 2), 2.66, 0), M(new THREE.ConeGeometry(0.2, 0.14, 4), C.concreteD, s * (gw / 2 + pw / 2), 2.79, 0, { ry: PI / 4, t: 0.006 })));
      add(g, Y(0.06, 0.08, 0.16, C.iron, gw / 2 + pw / 2, 2.2, pw / 2 + 0.08, { seg: 8 }), ball(0.05, 0xe8e0c8, gw / 2 + pw / 2, 2.3, pw / 2 + 0.08));
      [-1, 1].forEach((s) => {
        const lf = new THREE.Group(), lw = gw / 2;
        add(lf, S(lw, 0.04, 0.03, C.iron, s * -lw / 2, 0.1, 0), S(lw, 0.04, 0.03, C.iron, s * -lw / 2, 1.0, 0), S(lw, 0.04, 0.03, C.iron, s * -lw / 2, 1.7, 0), S(0.04, 1.8, 0.03, C.iron, s * -0.02, 0.9, 0), S(0.04, 1.8, 0.03, C.iron, s * -(lw - 0.02), 0.9, 0));
        for (let i = 1; i < 8; i++) { const x = s * -(i * lw / 8); add(lf, S(0.016, 1.9, 0.016, C.iron, x, 0.95, 0, { t: 0.001 }), M(new THREE.ConeGeometry(0.02, 0.07, 4), C.iron, x, 1.93, 0, { t: 0.001 })); }
        lf.add(tor(0.12, 0.01, C.iron, s * -lw / 2, 1.35, 0, { t: 0.001 }));
        lf.position.set(s * gw / 2, 0, 0); if (o.open && s < 0) lf.rotation.y = 1.1; g.add(lf);
      });
      return g;
    },
  });
  R('golmok-jeondeung', {
    name: '전봇대 갓 전등 / 가로등', room: '3 태평동 막다른 골목 / 9 삼청동 정원 / 15 남대문 앞', kind: 'floor', size: [0.9, 6.0, 1.05],
    desc: '원작 2장 「조는 듯한 전등」(골목), 9장 삼청동 「드문드문 전등」·정문의 「전등 어스름한 정문」, 8장 「우유빛 전등불 명멸」, 2장 「가로등 아래 택시 잡는 이선배」. 기본: 타르 칠한 나무 전봇대(6m), 가로대와 사기 애자 넷, 법랑 반사갓 전등(높이 4.2m). 상태: o.lit 이면 켜진다, o.kind=garo 면 1930년대 도심의 무쇠 기둥 가로등(4.2m, 우유빛 유리구). 모양은 고증 추정.',
    build: (o = {}) => {
      const g = new THREE.Group(), lit = o.lit;
      if (o.kind === 'garo') {
        add(g, Y(0.2, 0.24, 0.5, C.iron, 0, 0.25, 0, { seg: 8 }), Y(0.09, 0.14, 0.3, C.iron, 0, 0.65, 0, { seg: 12 }), Y(0.06, 0.08, 3.0, C.iron, 0, 2.3, 0, { seg: 12 }), Y(0.1, 0.07, 0.12, C.iron, 0, 3.86, 0, { seg: 12 }));
        add(g, M(new THREE.SphereGeometry(0.2, 18, 12), lit ? LIT : T.mat(0xe9e6dc), 0, 4.1, 0, { t: 0.003 }), Y(0.06, 0.03, 0.08, C.iron, 0, 4.33, 0));
        return g;
      }
      add(g, Y(0.08, 0.11, 6.0, 0x5a4a3a, 0, 3.0, 0, { seg: 10 }), Y(0.115, 0.115, 1.2, 0x2a2420, 0, 0.6, 0, { seg: 10 }), B(0.9, 0.08, 0.1, 0x5a4a3a, 0, 5.6, 0));
      [-0.4, -0.2, 0.2, 0.4].forEach((x) => add(g, Y(0.025, 0.035, 0.08, C.porcelain, x, 5.69, 0, { seg: 8 })));
      add(g, rod([0, 4.4, 0.05], [0, 4.45, 0.85], 0.018, C.iron), rod([0, 4.1, 0.06], [0, 4.4, 0.6], 0.012, C.iron));
      add(g, lathe([[0.03, 0.12], [0.08, 0.1], [0.18, 0.02], [0.2, 0]], 0x2f4a3a, 0, 4.24, 0.85, { t: 0.003 }), M(new THREE.SphereGeometry(0.045, 10, 8), lit ? LIT : T.mat(0xe8e2d0), 0, 4.27, 0.85, { t: 0.002 }));
      g.add(S(0.12, 0.18, 0.01, 0xd8d0b8, 0, 1.8, 0.115));
      return g;
    },
  });
  // 이선배 변장 소품들
  function silkHat(x, y, z, ry = 0, tip = 0) {
    const h = new THREE.Group(), k = 0x141414;
    add(h, lathe([[0, 0], [0.083, 0], [0.088, 0.02], [0.085, 0.14], [0.09, 0.15], [0, 0.15]], k, 0, 0.012, 0, { seg: 22 }), Y(0.087, 0.087, 0.03, 0x2a2a2e, 0, 0.03, 0, { seg: 22, t: 0.001 }));
    h.add(M(new THREE.CylinderGeometry(0.15, 0.15, 0.008, 24), T.mat(k), 0, 0.01, 0, { s: [1, 1, 0.85], t: 0.002 }));
    h.position.set(x, y, z); h.rotation.y = ry; h.rotation.z = tip; return h;
  }
  function glove(x, y, z, ry = 0) {
    const g = new THREE.Group(), c = 0xf1eee6;
    g.add(S(0.085, 0.018, 0.1, c, 0, 0.009, 0, { t: 0.001 }));
    [-0.032, -0.012, 0.01, 0.03].forEach((fx, i) => g.add(Y(0.009, 0.009, 0.075 - Math.abs(i - 1.5) * 0.008, c, fx, 0.009, -0.088, { rx: HP, seg: 8, t: 0.001 })));
    g.add(Y(0.01, 0.01, 0.055, c, 0.05, 0.009, -0.02, { rx: HP, rz: 0.7, seg: 8, t: 0.001 }));
    g.add(S(0.09, 0.016, 0.05, c, 0, 0.008, 0.07, { t: 0.001 }));
    g.position.set(x, y, z); g.rotation.y = ry; return g;
  }
  function monocle(x, y, z) {
    return grp(tor(0.019, 0.0025, 0x101010, x, y + 0.003, z, { rx: HP, t: 0.0008 }), M(new THREE.CircleGeometry(0.018, 18), T.mat(0x1a1c22, { transparent: true, opacity: 0.85 }), x, y + 0.003, z, { rx: -HP, ink: false }), rod([x + 0.019, y + 0.002, z], [x + 0.08, y + 0.002, z + 0.05], 0.0012, 0x101010));
  }
  function beard(x, y, z, ry = 0) {
    const g = new THREE.Group();
    g.add(tor(0.06, 0.016, 0x1a1612, 0, 0.012, 0, { arc: PI * 1.1, rx: HP, rz: PI * 0.95, t: 0.002, rs: 6, ts: 16 }));
    g.add(M(lumpGeo(0.03, 6, 1.2, 0.4, 0.8, 1, 0.3), 0x1a1612, 0, 0.012, 0.055, { t: 0.002 }));
    g.position.set(x, y, z); g.rotation.y = ry; return g;
  }
  function cane(x, y, z, ry = 0) {
    const g = new THREE.Group();
    add(g, rod([-0.42, 0.012, 0], [0.42, 0.012, 0], 0.011, C.ebony, { r2: 0.008 }), ball(0.018, C.silver, -0.44, 0.017, 0), Y(0.013, 0.013, 0.03, C.silver, -0.41, 0.014, 0, { rz: HP, seg: 10 }), Y(0.009, 0.009, 0.025, C.brassD, 0.435, 0.01, 0, { rz: HP, seg: 8 }));
    g.position.set(x, y, z); g.rotation.y = ry; return g;
  }
  R('byeonjang-ilche', {
    name: '담 너머로 던진 변장 일체', room: '3 태평동 막다른 골목(유불란 집 담 안 마당)', kind: 'floor', size: [2.91, 0.29, 1.64],
    desc: '원작 10장 오상억 논문 「다음 모퉁이 돌아 시선을 벗어나자 실크햇·단장·장갑·붙인 수염·모노클·칼라·넥타이·택시도를 하나씩 자기 집 담장 안으로 던지고」. 담 안 마당 흙 위에 흩어진 이선배(뤼팽 가장)의 소품: 실크햇, 흑칠 단장, 흰 장갑 두 짝, 붙인 수염, 검은 모노클, 칼라와 나비넥타이, 구겨진 택시도 웃옷, 큰 검은 마스크. 상태: o.scatter=false 면 던진 순서대로 한 줄로 늘어놓는다(순서 퍼즐 정답 표시).',
    build: (o = {}) => {
      const g = new THREE.Group(), sc = o.scatter !== false;
      const P = sc ? [[-1.25, 0.4, 0.3], [-0.7, -0.4, 1.1], [-0.2, 0.55, 0.4], [0.15, -0.5, 2.2], [0.45, 0.3, 0], [0.8, -0.2, 0.9], [1.1, 0.5, 1.9], [1.25, -0.45, 0.2]] : [-1.3, -0.95, -0.6, -0.25, 0.1, 0.45, 0.8, 1.2].map((x) => [x, 0, 0]);
      g.add(silkHat(P[0][0], sc ? 0.145 : 0, P[0][1], 0, sc ? 1.2 : 0));
      g.add(cane(P[1][0], 0, P[1][1], P[1][2]));
      add(g, glove(P[2][0], 0, P[2][1], P[2][2]), glove(P[2][0] + 0.12, 0, P[2][1] + 0.08, P[2][2] + 0.8));
      g.add(beard(P[3][0], 0, P[3][1], P[3][2]));
      g.add(monocle(P[4][0], 0, P[4][1]));
      add(g, tor(0.06, 0.012, 0xf4f1e8, P[5][0], 0.012, P[5][1], { rx: HP, t: 0.001 }), S(0.08, 0.02, 0.03, 0x101010, P[5][0] + 0.09, 0.01, P[5][1] + 0.05, { t: 0.001 }));
      const jk = new THREE.Group(); add(jk, B(0.5, 0.08, 0.62, 0x15151a, 0, 0.04, 0, { t: 0.004 }), B(0.14, 0.02, 0.4, 0x2a2a30, -0.1, 0.09, -0.05, { ry: 0.3, t: 0.002 }), B(0.14, 0.02, 0.4, 0x2a2a30, 0.1, 0.09, -0.05, { ry: -0.3, t: 0.002 }), B(0.2, 0.07, 0.5, 0x15151a, 0.3, 0.035, 0.1, { ry: 0.6, t: 0.004 }));
      jk.position.set(P[6][0], 0, P[6][1]); jk.rotation.y = P[6][2]; g.add(jk);
      const mk = slab([[-0.1, 0], [-0.08, -0.05], [0, -0.035], [0.08, -0.05], [0.1, 0], [0.08, 0.06], [0, 0.05], [-0.08, 0.06]], 0.006, 0x16141a, P[7][0], 0.004, P[7][1], { rx: -HP, t: 0.001 }); g.add(mk);
      return g;
    },
  });
  R('iseonbae-sopum', {
    name: '이선배의 실크햇·장갑·모노클·수염', room: '3 태평동 막다른 골목', kind: 'hand', size: [0.61, 0.16, 0.48],
    desc: '원작 1장 수수께끼 신사 「실크햇, 택시도(연미복), 흰 장갑, 흑칠 단장, 귀밑~턱 아래 검은 수염(가짜 같지 않음), 검은 모노클(외알안경)」 → 아르센 뤼팽 가장. 담 안 마당에서 주워 모은 것: 실크햇(뒤집어 놓음), 흰 장갑 한 켤레, 검은 모노클과 끈, 귀밑~턱을 두르는 붙인 수염(뒷면에 고무풀 자국).',
    build: () => grp(silkHat(-0.12, 0, 0, 0.3), glove(0.12, 0, -0.1, 0.4), glove(0.2, 0, 0.05, 1.0), monocle(0.05, 0, 0.15), beard(-0.12, 0, 0.17, 0.2)),
  });
  R('heukchil-danjang', {
    name: '흑칠 단장', room: '3 태평동 막다른 골목 / 4 유불란 서재', kind: 'hand', size: [0.9, 0.035, 0.03],
    desc: '원작 1장 「흑칠 단장」, 2장 「단장 거꾸로 잡고 달림」. 흑단 같은 검은 칠 지팡이(길이 0.9m), 은 둥근 손잡이와 깃, 놋쇠 물미. 공간 4 단장장의 빈자리에 꼭 맞는다.',
    build: () => cane(0, 0, 0, 0),
  });
  R('golmok-yakdo', {
    name: '막다른 골목 약도', room: '3 태평동 막다른 골목 / 4 유불란 서재', kind: 'hand', size: [0.3, 0.002, 0.21],
    desc: '원작 2장 「간단한 그림」(위키문헌에 그림이 없어 서술로 복원): ㄷ자로 양옥을 두른 골목, 가·나·다·라(콘크리트 담), 마·바·사(여학교 돌담), 갑·을·병·정(외채집), 정문, 막다른 끝 라. 10장 오상억 논문을 오려 붙인 신문지 위에 연필로 그린 약도. 상태: o.route 이면 경찰 시선(가→나)과 이선배 동선(정문 지나 나 → 담 안으로 던짐 → 다에서 돌아 나옴)을 붉은 연필로 덧그린다.',
    build: (o = {}) => {
      const tex = TX('yakdo-' + (o.route ? 1 : 0), 420, 300, (x, w, h) => {
        agePaper(x, w, h, '#e8e0cc', 17, 4);
        x.strokeStyle = '#3a3630'; x.lineWidth = 3;
        x.strokeRect(70, 40, 290, 220); x.strokeRect(40, 12, 350, 278);
        x.fillStyle = 'rgba(120,110,90,.18)'; x.fillRect(73, 43, 284, 214);
        x.lineWidth = 6; x.beginPath(); x.moveTo(360, 230); x.lineTo(392, 230); x.stroke();
        x.fillStyle = '#2a2622'; x.font = `bold 20px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle';
        [['가', 56, 268], ['나', 56, 28], ['다', 374, 28], ['라', 376, 244]].forEach(([t, a, b]) => x.fillText(t, a, b));
        x.font = `15px ${MJ}`; [['마', 200, 8], ['바', 396, 120], ['사', 396, 200]].forEach(([t, a, b]) => x.fillText(t, a, b + 4));
        [['갑', 24, 60], ['을', 24, 120], ['병', 24, 180], ['정', 24, 240]].forEach(([t, a, b]) => x.fillText(t, a, b));
        x.fillText('양옥', 215, 150); x.fillText('정문', 96, 150); x.fillRect(66, 136, 8, 28);
        x.fillText('큰길 →', 50, 292);
        if (o.route) {
          x.strokeStyle = '#b8352c'; x.lineWidth = 2.5; x.setLineDash([6, 4]); x.beginPath(); x.moveTo(56, 268); x.lineTo(56, 40); x.stroke(); x.setLineDash([]);
          x.beginPath(); x.moveTo(56, 250); x.lineTo(56, 26); x.lineTo(300, 26); x.stroke();
          [120, 170, 220, 270].forEach((px) => { x.beginPath(); x.moveTo(px, 26); x.lineTo(px + 6, 52); x.stroke(); });
          x.beginPath(); x.moveTo(374, 40); x.lineTo(330, 26); x.stroke();
        }
      });
      return grp(S(0.3, 0.0015, 0.21, 0xe8e0cc, 0, 0.00075, 0, { t: 0.0008 }), flat(0.296, 0.206, tex, 0, 0.0016, 0));
    },
  });

  // ======================================================================
  // 4. 태평동 유불란 서재(탐정 사무소) — 8·10·13·25장
  // ======================================================================
  function spinesTex(k, seed, pal, titles = []) {
    return TX('spines-' + k, 512, 128, (x, w, h) => {
      const r = rng(seed); x.fillStyle = '#16110d'; x.fillRect(0, 0, w, h);
      let px = 2, i = 0;
      while (px < w - 4) {
        const bw = 14 + Math.floor(r() * 20), bh = h * (0.72 + r() * 0.28), c = pal[Math.floor(r() * pal.length)];
        x.fillStyle = c; x.fillRect(px, h - bh, bw - 1, bh);
        x.fillStyle = 'rgba(206,172,90,.8)'; x.fillRect(px + 1, h - bh + 6, bw - 3, 2); x.fillRect(px + 1, h - 10, bw - 3, 2);
        if (titles[i]) vwrite(x, [titles[i]], { right: px + bw / 2, top: h - bh + 12, size: Math.min(13, bw - 4), lh: 1.05, color: '#e6d6a6' });
        px += bw + (r() > 0.85 ? 4 : 0); i++;
      }
    });
  }
  R('gyeongdae-big', {
    name: '커다란 경대(분장대)', room: '4 유불란 서재', kind: 'floor', size: [1.4, 2.0, 0.6],
    desc: '원작 8장 「커다란 경대(거울 화장대)」 — 유불란은 이 앞에서 「싯누런 노안경, 희끗희끗한 머리, 덥수룩한 수염의 중늙은이」로 변장한다. 21장 「거울 앞에서 넥타이·머리 고치고」. 호두나무 경대, 큰 거울 양옆 작은 전등, 가발 받침 머리, 고무풀 병, 분장 물감 통과 붓, 카드에 붙인 수염들. 소품 구성은 고증 추정. 상태: o.lit 이면 거울 양옆 전등이 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.walnut, W = 1.3, D = 0.55, top = 0.76;
      add(g, B(W, 0.04, D, f, 0, top - 0.02, 0), B(0.36, top - 0.04, D - 0.04, f, -W / 2 + 0.18, (top - 0.04) / 2, 0), B(0.36, top - 0.04, D - 0.04, f, W / 2 - 0.18, (top - 0.04) / 2, 0));
      [-1, 1].forEach((s) => [0, 1, 2].forEach((i) => add(g, S(0.32, 0.2, 0.01, C.walnutD, s * (W / 2 - 0.18), 0.14 + i * 0.22, D / 2 - 0.015), ball(0.012, C.brass, s * (W / 2 - 0.18), 0.14 + i * 0.22, D / 2 - 0.005))));
      add(g, B(1.0, 1.12, 0.05, f, 0, top + 0.62, -D / 2 + 0.05), M(new THREE.PlaneGeometry(0.9, 1.0), MIRROR, 0, top + 0.62, -D / 2 + 0.077, { ink: false }), B(1.1, 0.08, 0.07, f, 0, top + 1.21, -D / 2 + 0.05));
      [-1, 1].forEach((s) => add(g, rod([s * 0.52, top + 0.9, -D / 2 + 0.06], [s * 0.6, top + 0.9, -D / 2 + 0.16], 0.008, C.brass), lathe([[0.02, 0.09], [0.05, 0.0], [0, 0]], 0, s * 0.6, top + 0.86, -D / 2 + 0.16, { mat: o.lit ? LIT : T.mat(0xefe6d0), t: 0.002 })));
      add(g, Y(0.03, 0.05, 0.08, C.walnutD, -0.42, top + 0.04, 0.05), rod([-0.42, top + 0.08, 0.05], [-0.42, top + 0.2, 0.05], 0.01, C.walnutD), ball(0.085, 0xd8c8b0, -0.42, top + 0.29, 0.05, { s: [0.85, 1.1, 0.95] }), M(new THREE.SphereGeometry(0.09, 14, 8, 0, PI * 2, 0, PI * 0.55), T.mat(0x9a9890), -0.42, top + 0.3, 0.05, { t: 0.002 }));
      add(g, Y(0.022, 0.025, 0.08, C.glassBr, 0.1, top + 0.04, 0.0, { seg: 10 }), Y(0.012, 0.012, 0.02, C.black, 0.1, top + 0.09, 0.0, { seg: 8 }));
      [[0.25, 0xb8412c], [0.31, 0xe8d8c0], [0.37, 0x8a6a54], [0.43, 0x3a3a3a]].forEach(([x, c]) => g.add(Y(0.025, 0.025, 0.02, c, x, top + 0.01, 0.12, { seg: 12, t: 0.001 })));
      g.add(vsheet(0.14, 0.1, TX('beardcard', 128, 96, (x, w, h) => { x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2420'; for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(32 + i * 32, 30 + (i % 2) * 34, 14, 6, 0, 0, 7); x.fill(); } x.fillStyle = '#8a8478'; x.beginPath(); x.ellipse(96, 72, 16, 7, 0, 0, 7); x.fill(); }), 0.3, top + 0.15, -D / 2 + 0.082));
      return at(g, 0.0, top + 0.01, 0.1);
    },
  });
  R('danjang-jang', {
    name: '단장장(유리문 장)', room: '4 유불란 서재', kind: 'floor', size: [1.0, 1.9, 0.44],
    desc: '원작 8장 「왼편에 양복장처럼 생긴 유리문 장 = 단장 약 20개가 가지런히 걸린 단장장」. 호두나무 유리문 장, 위 가로대에 손잡이를 건 단장 20자리(흑칠·밤색·등나무·은 손잡이 등). 한 자리가 비어 있다(공간 3의 흑칠 단장 자리). 상태: o.open 이면 유리문이 열린다, o.full 이면 빈자리 없이 20개.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.walnut, W = 1.0, D = 0.42, H = 1.9;
      add(g, B(W, 0.08, D, C.walnutD, 0, 0.04, 0), B(0.03, H - 0.08, D, f, -W / 2 + 0.015, H / 2 + 0.04, 0), B(0.03, H - 0.08, D, f, W / 2 - 0.015, H / 2 + 0.04, 0), B(W, H - 0.08, 0.02, C.walnutD, 0, H / 2 + 0.04, -D / 2 + 0.01), B(W + 0.02, 0.05, D + 0.02, f, 0, H - 0.025, 0));
      add(g, Y(0.012, 0.012, W - 0.06, C.brass, 0, H - 0.18, -0.05, { rz: HP }), B(W - 0.06, 0.03, 0.12, f, 0, 0.3, 0.06));
      const pal = [C.ebony, 0x5a3a22, 0xa8885a, 0x3a2a1e, 0x6a5038];
      for (let i = 0; i < 20; i++) {
        if (i === 7 && !o.full) continue;
        const x = -W / 2 + 0.07 + i * 0.045, c = pal[i % 5];
        g.add(rod([x, 0.34, 0.06 - (i % 2) * 0.05], [x, H - 0.2, -0.05], 0.009, c));
        if (i % 3 === 0) g.add(tor(0.025, 0.007, c, x + 0.025, H - 0.2, -0.05, { arc: PI, t: 0.001 }));
        else g.add(ball(0.016, i % 3 === 1 ? C.silver : C.brass, x, H - 0.19, -0.05));
      }
      const ang = o.open ? 1.3 : 0;
      [-1, 1].forEach((s) => { const d = grp(B(0.03, H - 0.16, 0.025, f, s * -0.015, 0, 0), B(0.03, H - 0.16, 0.025, f, s * -(W / 2 - 0.03), 0, 0), B(W / 2 - 0.02, 0.04, 0.025, f, s * -(W / 4), (H - 0.16) / 2 - 0.02, 0), B(W / 2 - 0.02, 0.04, 0.025, f, s * -(W / 4), -(H - 0.16) / 2 + 0.02, 0), glass(W / 2 - 0.07, H - 0.24, 0.004, s * -(W / 4), 0, 0)); d.position.set(s * (W / 2 - 0.01), H / 2 + 0.04, D / 2 - 0.0125); d.rotation.y = s * -ang; g.add(d); });
      return g;
    },
  });
  R('gajangpum-jinyeoljang', {
    name: '가장품 진열장', room: '4 유불란 서재', kind: 'floor', size: [1.8, 2.0, 0.45],
    desc: '원작 10장 「가장술·의성학 책이 산더미, 수백 종 가장품 진열」, 8장 노인 변장(싯누런 노안경, 희끗한 가발, 덥수룩한 수염, 노인용 스틱), 11장 중절모·검은 안경. 호두나무 다섯 단 진열장: 가발 받침 머리(검은·희끗한·흰 머리), 중절모·캡·실크햇·파나마모·갓, 안경과 노안경, 카드에 붙인 수염들, 개켜 둔 옷. 소품 구성은 고증 추정.',
    build: () => {
      const g = new THREE.Group(), f = C.walnut, W = 1.8, D = 0.42, H = 2.0;
      add(g, B(W, 0.08, D, C.walnutD, 0, 0.04, 0), B(0.04, H, D, f, -W / 2 + 0.02, H / 2, 0), B(0.04, H, D, f, W / 2 - 0.02, H / 2, 0), B(W, H, 0.02, C.walnutD, 0, H / 2, -D / 2 + 0.01), B(W + 0.04, 0.05, D + 0.04, f, 0, H - 0.025, 0), B(0.03, H - 0.1, D - 0.04, f, 0, H / 2, 0));
      const shelves = [0.42, 0.8, 1.18, 1.56];
      shelves.forEach((y) => g.add(B(W - 0.08, 0.025, D - 0.04, f, 0, y, 0)));
      [[-0.6, 0x1a1612], [-0.25, 0x8a8478], [0.25, 0xe6e2d8], [0.6, 0x4a3a2a]].forEach(([x, c]) => add(g, Y(0.035, 0.05, 0.06, C.walnutD, x, 1.6, 0), rod([x, 1.63, 0], [x, 1.7, 0], 0.01, C.walnutD), ball(0.075, 0xd8c8b0, x, 1.79, 0, { s: [0.85, 1.1, 0.95] }), M(new THREE.SphereGeometry(0.08, 12, 8, 0, PI * 2, 0, PI * 0.6), T.mat(c), x, 1.8, 0, { t: 0.002 })));
      g.add(silkHat(-0.7, 1.193, 0.02));
      add(g, lathe([[0, 0], [0.09, 0], [0.092, 0.08], [0.06, 0.12], [0, 0.11]], 0x4a4038, -0.35, 1.205, 0, { seg: 16, t: 0.002 }), Y(0.15, 0.15, 0.006, 0x4a4038, -0.35, 1.2, 0, { seg: 18 }));
      add(g, lathe([[0, 0], [0.085, 0], [0.087, 0.07], [0, 0.075]], 0xd8c89a, 0.05, 1.205, 0, { seg: 16, t: 0.002 }), Y(0.16, 0.16, 0.006, 0xd8c89a, 0.05, 1.2, 0, { seg: 18 }), Y(0.087, 0.087, 0.015, 0x2a2420, 0.05, 1.215, 0, { seg: 16, t: 0.001 }));
      add(g, Y(0.06, 0.08, 0.14, 0x101010, 0.42, 1.27, 0, { seg: 16, t: 0.002 }), Y(0.2, 0.2, 0.004, 0x101010, 0.42, 1.2, 0, { seg: 20 }));
      add(g, Y(0.085, 0.09, 0.07, 0x3a3a3e, 0.72, 1.23, 0, { seg: 14 }), B(0.18, 0.012, 0.1, 0x3a3a3e, 0.72, 1.205, 0.09));
      for (let i = 0; i < 6; i++) { const x = -0.75 + i * 0.13; add(g, tor(0.018, 0.0025, i % 2 ? 0xb0902a : 0x101010, x - 0.022, 0.84, 0.05, { t: 0.0008 }), tor(0.018, 0.0025, i % 2 ? 0xb0902a : 0x101010, x + 0.022, 0.84, 0.05, { t: 0.0008 })); }
      g.add(vsheet(0.8, 0.28, TX('beards', 256, 96, (x, w, h) => { x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 10; i++) { x.fillStyle = ['#1a1612', '#5a4a3a', '#9a948a', '#e6e2d8'][i % 4]; x.beginPath(); x.ellipse(20 + (i % 5) * 50, 28 + Math.floor(i / 5) * 44, 16 + r() * 6, 7 + r() * 5, 0, 0, 7); x.fill(); } }), 0.45, 0.98, -D / 2 + 0.03));
      for (let i = 0; i < 4; i++) g.add(B(0.36, 0.06, 0.3, [0x3a3a44, 0x6a5a44, 0xe6e2d8, 0x2a2a30][i], -0.65 + i * 0.42, 0.11 + 0.03 + (i % 2) * 0.0, 0.0, { t: 0.004 }));
      for (let i = 0; i < 3; i++) g.add(B(0.36, 0.06, 0.3, [0x5a4a3a, 0xb8412c, 0x2a3a4a][i], -0.45 + i * 0.42, 0.47, 0.0, { t: 0.004 }));
      return g;
    },
  });
  R('yuburan-chaeksang', {
    name: '유불란의 양수 책상', room: '4 유불란 서재', kind: 'floor', size: [1.5, 1.27, 0.8],
    desc: '원작 25장 「책상 서랍(열쇠) 속 조그만 서류함」, 「서생에게 열쇠 주며 "만일 내가 죽고 … 이 설합속에 들어있는 탐정일기를 임경부께"」; 10장 「가장술·의성학 책이 산더미」. 호두나무 양수 책상, 녹색 가죽 상판, 녹색 갓 탁상등, 책 더미(등 글자 「假裝術」·「擬聲學」 등은 고증 추정), 잉크 스탠드. 상태: o.open 이면 잠긴 가운데 서랍이 빠지고 서류함이 보인다, o.lit 탁상등.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.walnut, W = 1.5, D = 0.8, top = 0.76;
      add(g, B(W, 0.04, D, f, 0, top - 0.02, 0), B(W - 0.1, 0.006, D - 0.1, C.felt, 0, top + 0.003, 0, { t: 0.002 }));
      [-1, 1].forEach((s) => { add(g, B(0.42, top - 0.04, D - 0.04, f, s * (W / 2 - 0.21), (top - 0.04) / 2, 0)); [0, 1, 2].forEach((i) => add(g, S(0.38, 0.2, 0.01, C.walnutD, s * (W / 2 - 0.21), 0.14 + i * 0.22, D / 2 - 0.015), ball(0.012, C.brass, s * (W / 2 - 0.21), 0.14 + i * 0.22, D / 2 - 0.005))); });
      const dr = grp(B(0.6, 0.1, D - 0.08, C.walnutD, 0, 0, 0), ball(0.012, C.brass, 0, 0, D / 2 - 0.03), S(0.03, 0.04, 0.006, C.brass, 0.08, 0, D / 2 - 0.035));
      if (o.open) { dr.position.set(0, top - 0.1, 0.32); add(dr, B(0.36, 0.06, 0.26, 0x6a4a30, 0, 0.06, 0.02, { t: 0.003 }), B(0.3, 0.025, 0.24, 0x2a2018, 0, 0.1, 0.02, { t: 0.002 })); }
      else dr.position.set(0, top - 0.1, 0.02);
      g.add(dr);
      add(g, Y(0.07, 0.08, 0.02, C.brass, 0.5, top + 0.01, -0.22, { seg: 14 }), rod([0.5, top + 0.02, -0.22], [0.5, top + 0.34, -0.22], 0.008, C.brass), M(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 14, 1, false, 0, PI), o.lit ? LIT : T.mat(0x2f6a4a, { transparent: true, opacity: 0.9 }), 0.5, top + 0.4, -0.2, { rz: HP, t: 0.002 }));
      const tit = ['가장술', '의성학', '변장', '범죄학', '지문법', 'DISGUISE'];
      for (let i = 0; i < 6; i++) g.add(B(0.2, 0.045, 0.28, [0x5a2a22, 0x2a3a5a, 0x3a5a3a, 0x6a5a3a, 0x3a2a2a, 0x4a4a2a][i], -0.5 + (i % 2) * 0.03, top + 0.0225 + i * 0.046, -0.12 + (i % 3) * 0.01, { t: 0.003, ry: (i % 3 - 1) * 0.08 }));
      g.add(vsheet(0.05, 0.27, spinesTex('desk', 4, ['#5a2a22'], tit), -0.39, top + 0.14, -0.12, { ry: HP }));
      add(g, B(0.24, 0.03, 0.12, C.brassD, 0.05, top + 0.015, -0.28), Y(0.022, 0.022, 0.04, 0x2a3a6a, 0.0, top + 0.05, -0.28, { seg: 10 }), Y(0.022, 0.022, 0.04, 0x1a1a1a, 0.1, top + 0.05, -0.28, { seg: 10 }));
      return at(g, 0.15, top + 0.01, 0.12);
    },
  });
  R('tamjeong-ilgi', {
    name: '‘탐정일기’ 노트', room: '4 유불란 서재', kind: 'hand', size: [0.26, 0.04, 0.34],
    desc: '원작 25장 「조그만 서류함 → 등에 금자로 「탐정일기(探偵日記)」라 쓴 커다란 노트」 — 유불란은 출발 전 20분간 기록하고 「만일 내가 죽고 … 돌아오지 못하게 되는 때는 이 설합속에 들어있는 탐정일기를 임경부께」. 검은 가죽 장정, 등과 표지에 금박 글씨. 상태: o.open 이면 펼친 면(만년필 잔글씨, 마지막 장에 「해월은 항상 임경부와 같이 있다」 — 25장 전화 대사를 옮겨 적은 것, 게임용 재구성), o.box 이면 뚜껑 열린 나무 서류함에 들어 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.24, d = 0.32;
      if (o.box) add(g, B(0.3, 0.08, 0.38, 0x6a4a30, 0, 0.04, 0, { t: 0.003 }), B(0.3, 0.012, 0.38, 0x6a4a30, 0, 0.13, -0.2, { rx: -1.2, t: 0.002 }));
      const by = o.box ? 0.04 : 0;
      if (o.open) {
        const pg = TX('ilgi-page', 512, 340, (x, ww, hh) => { agePaper(x, ww, hh, '#f0ead8', 9, 4); x.strokeStyle = 'rgba(80,100,150,.3)'; for (let y = 30; y < hh; y += 22) { x.beginPath(); x.moveTo(10, y); x.lineTo(ww - 10, y); x.stroke(); } for (let y = 40; y < hh - 60; y += 22) { scribH(x, 24, y, 200, y); scribH(x, 280, y, 200, y + 3); } hwrite(x, ['해월은 항상 임경부와', '같이 있다.'], { left: 280, top: hh - 50, size: 18, hand: true, color: '#1a2a5a' }); });
        add(g, S(w * 2, 0.012, d, C.leatherK, 0, by + 0.006, 0, { t: 0.002 }), S(w * 2 - 0.02, 0.01, d - 0.02, 0xf0ead8, 0, by + 0.016, 0, { t: 0.001 }), flat(w * 2 - 0.03, d - 0.03, pg, 0, by + 0.0215, 0));
        return g;
      }
      add(g, S(w, 0.034, d, C.leatherK, 0, by + 0.017, 0, { t: 0.002 }), S(w - 0.01, 0.028, d - 0.008, 0xf0ead8, 0.006, by + 0.017, 0, { t: 0.001 }));
      g.add(flat(0.16, 0.06, TX('ilgi-cover', 256, 96, (x, ww, hh) => { x.fillStyle = '#231d19'; x.fillRect(0, 0, ww, hh); x.fillStyle = '#d6b45a'; x.font = `bold 48px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('탐정일기', ww / 2, hh / 2); }), 0, by + 0.0345, -0.05));
      g.add(vsheet(0.03, 0.2, TX('ilgi-spine', 48, 320, (x, ww, hh) => { x.fillStyle = '#231d19'; x.fillRect(0, 0, ww, hh); vwrite(x, ['탐정일기'], { right: ww / 2, top: 40, size: 34, lh: 1.6, color: '#d6b45a', weight: 'bold' }); }), -w / 2 - 0.0005, by + 0.017, 0, { ry: -HP, rz: HP }));
      return g;
    },
  });
  R('sukbakbu', {
    name: '중앙아파─트 숙박부', room: '4 유불란 서재(경찰 압수품)', kind: 'hand', size: [0.5, 0.025, 0.3],
    desc: '원작 2장 서린정 중앙아파트 숙박부: 「성명 김수일, 연령 33세, 본적 평안부(평양부) 남문동 ××번지, 직업 화가, 투숙일 소화 십×년 정월 팔일, 빨간 잉크 "방세 사 개월 분 선납"」. 3장은 같은 본적을 「평양부 남문정」으로 말한다(원문 불일치 — "평안부 남문동"은 실재하지 않는 표기라는 단서로 쓴다). 펼친 장부, 가로 칸 양식은 고증 추정.',
    build: () => {
      const tex = TX('sukbak', 600, 360, (x, w, h) => {
        agePaper(x, w, h, '#ece4cf', 21, 5); x.fillStyle = 'rgba(40,30,20,.25)'; x.fillRect(w / 2 - 2, 0, 4, h);
        x.strokeStyle = 'rgba(60,90,70,.6)'; x.lineWidth = 1; const cols = [12, 92, 130, 240, 288];
        [0, 1].forEach((p) => { const ox = p * (w / 2); for (let y = 40; y < h; y += 34) { x.beginPath(); x.moveTo(ox + 10, y); x.lineTo(ox + w / 2 - 10, y); x.stroke(); } cols.forEach((c) => { x.beginPath(); x.moveTo(ox + c, 40); x.lineTo(ox + c, h - 10); x.stroke(); }); hwrite(x, ['성명   연령   본적                  직업   투숙일'], { left: ox + 16, top: 28, size: 12, color: '#2a3a2a' }); });
        for (let y = 57; y < h - 30; y += 34) { if (y === 125) continue; scribH(x, 20, y, 60, y); scribH(x, 140, y, 90, y + 1); scribH(x, 300, y, 80, y + 2); scribH(x, 440, y, 120, y + 3); }
        hwrite(x, ['김수일', '33', '평안부 남문동 ××번지', '화가'], { left: 18, top: 142, size: 13, hand: true, lh: 0, color: '#1e1a24' });
        hwrite(x, ['33'], { left: 100, top: 142, size: 13, hand: true }); hwrite(x, ['평안부 남문동 ××번지'], { left: 134, top: 142, size: 11, hand: true }); hwrite(x, ['화가'], { left: 246, top: 142, size: 13, hand: true });
        hwrite(x, ['소화 십×년 정월 팔일'], { left: 312, top: 142, size: 12, hand: true }); hwrite(x, ['방세 사 개월 분 선납'], { left: 312, top: 170, size: 13, hand: true, color: '#b8352c' });
      });
      return grp(S(0.5, 0.02, 0.3, 0x3a4a3a, 0, 0.01, 0, { t: 0.002 }), S(0.48, 0.006, 0.29, 0xece4cf, 0, 0.022, 0, { t: 0.001 }), flat(0.48, 0.29, tex, 0, 0.0252, 0));
    },
  });
  R('jigeopbyeol-jangbu', {
    name: '경성시민 직업별 장부', room: '4 유불란 서재(경찰서 장부를 옮겨 적음)', kind: 'hand', size: [0.56, 0.06, 0.38],
    desc: '원작 2장 「경찰서 "경성시민 직업별 장부"의 화가란에 김수일도 이선배도 없음」 → 「가짜 화가」. 두꺼운 크로스 장정 장부를 화가(畵家)란에 펼쳐 둔다. 이름들은 읽을 수 없는 잔글씨(실명 창작을 피함). 표지 글자는 원문, 면 양식은 고증 추정. 상태: o.closed 이면 덮은 표지.',
    build: (o = {}) => {
      if (o.closed) return grp(S(0.28, 0.06, 0.38, 0x2a3a4a, 0, 0.03, 0, { t: 0.003 }), flat(0.2, 0.3, TX('jangbu-cover', 200, 300, (x, w, h) => { x.fillStyle = '#2a3a4a'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8dfc8'; x.fillRect(60, 30, 80, 230); vwrite(x, ['경성시민 직업별 장부'], { right: 100, top: 40, size: 20, lh: 1.08 }); }), 0, 0.0605, 0));
      const tex = TX('jangbu', 600, 400, (x, w, h) => {
        agePaper(x, w, h, '#ece4cf', 23, 5); x.fillStyle = 'rgba(40,30,20,.22)'; x.fillRect(w / 2 - 2, 0, 4, h);
        x.strokeStyle = 'rgba(160,60,50,.45)'; for (let cx = w - 30; cx > 20; cx -= 26) { x.beginPath(); x.moveTo(cx, 60); x.lineTo(cx, h - 20); x.stroke(); }
        vwrite(x, ['화가'], { right: w - 40, top: 70, size: 22, weight: 'bold', color: '#2a2622' });
        for (let cx = w - 70; cx > 30; cx -= 26) if (Math.abs(cx - w / 2) > 14) scribV(x, cx, 80, 120 + ((cx * 7) % 160), cx);
      });
      return grp(S(0.56, 0.05, 0.38, 0x2a3a4a, 0, 0.025, 0, { t: 0.003 }), S(0.54, 0.008, 0.37, 0xece4cf, 0, 0.054, 0, { t: 0.001 }), flat(0.54, 0.37, tex, 0, 0.0582, 0));
    },
  });

  // ======================================================================
  // 5. 부민관 2층 중강당 — 3·4장
  // ======================================================================
  function keysTex() {
    return TX('keys', 512, 64, (x, w, h) => {
      x.fillStyle = '#f2eee2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a857a'; x.lineWidth = 1;
      const n = 52, kw = w / n; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * kw, 0); x.lineTo(i * kw, h); x.stroke(); }
      x.fillStyle = '#141414'; for (let i = 0; i < n - 1; i++) { const m = i % 7; if (m === 2 || m === 6) continue; x.fillRect((i + 1) * kw - kw * 0.3, 0, kw * 0.6, h * 0.6); }
    });
  }
  R('grand-piano', {
    name: '그랜드 피아노와 의자', room: '5 부민관 2층 중강당', kind: 'floor', size: [1.52, 1.25, 2.62],
    desc: '원작 4장: 대리 피아니스트 김마리야가 웨딩마치를 치다 손을 멈추고 「콰앙」 → 쇼팽 장송행진곡을 「납인형처럼」 친다. 3장 정란 앞 명령서 「퇴장 때는 쇼팽 "퓨─네랄 마─치(장송행진곡)"를 쳐라」. 흑단 칠 그랜드 피아노(길이 2.0m), 세 다리와 페달 받침, 보면대, 앞에 긴 의자. 상태: o.open 이면 뚜껑을 받침대로 세운다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.ebony, rimY = 0.62, rimH = 0.3;
      const shape = [[-0.75, 0], [0.75, 0], [0.75, 0.85], [0.62, 1.08], [0.4, 1.32], [0.2, 1.56], [0.06, 1.82], [-0.18, 1.98], [-0.5, 2.0], [-0.7, 1.95], [-0.75, 1.85]];
      const body = slab(shape, rimH, k, 0, rimY + rimH / 2, 0.7, { rx: -HP, t: 0.006 }); g.add(body);
      const lid = slab(shape, 0.02, k, 0, 0, 0, { rx: -HP, t: 0.004 });
      const lidG = new THREE.Group(); lidG.add(lid); lid.position.set(0.75, 0, 0);
      lidG.position.set(-0.75, rimY + rimH + 0.01, 0.7); if (o.open) lidG.rotation.z = 0.7; g.add(lidG);
      if (o.open) g.add(rod([0.6, rimY + rimH, -0.2], [0.42, rimY + rimH + 0.72, -0.25], 0.008, k));
      add(g, B(1.5, 0.12, 0.2, k, 0, rimY + 0.06, 0.8), flat(1.2, 0.14, keysTex(), 0, rimY + 0.121, 0.8), B(0.1, 0.16, 0.2, k, -0.65, rimY + 0.08, 0.8), B(0.1, 0.16, 0.2, k, 0.65, rimY + 0.08, 0.8), B(1.3, 0.1, 0.03, k, 0, rimY + 0.2, 0.69));
      add(g, B(0.7, 0.28, 0.02, k, 0, rimY + rimH + 0.17, 0.62, { rx: -0.25 }));
      [[-0.6, 0.78], [0.6, 0.78], [0.15, -0.95]].forEach(([x, z]) => g.add(lathe([[0.045, 0], [0.05, 0.04], [0.035, 0.12], [0.06, 0.3], [0.05, 0.5], [0.065, rimY], [0, rimY]], k, x, 0, -z + 0.7 - 0.7 + (z > 0 ? 0 : 0), { seg: 12 })));
      add(g, B(0.2, 0.5, 0.06, k, 0, 0.3, 0.5), B(0.24, 0.04, 0.1, k, 0, 0.05, 0.53), S(0.03, 0.01, 0.08, C.brass, -0.05, 0.08, 0.58), S(0.03, 0.01, 0.08, C.brass, 0.05, 0.08, 0.58));
      add(g, B(0.9, 0.08, 0.36, k, 0, 0.5, 1.42), B(0.86, 0.05, 0.32, 0x2a2a2a, 0, 0.565, 1.42, { t: 0.003 }));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.04, 0.46, 0.04, k, sx * 0.4, 0.23, 1.42 + sz * 0.14, { t: 0.003 }))));
      return g;
    },
  });
  R('akbo-2', {
    name: '악보 두 장(웨딩마치 / 장송행진곡)', room: '5 부민관 2층 중강당', kind: 'hand', size: [0.53, 0.004, 0.32],
    desc: '원작 4장 「웨딩마치 잠깐 → 손 멈춤 → "콰앙" → 쇼팽 장송행진곡」, 3장 「입장 때는 웨딩마치, 퇴장 때는 쇼팽 "퓨─네랄 마─치(葬送行進曲)"」. 수입 악보 두 권: 멘델스존 「WEDDING MARCH」와 쇼팽 「MARCHE FUNÈBRE」(소나타 2번 3악장). 표지 도안은 고증 추정. 상태: o.open=funeral 이면 장송행진곡 첫 장을 펼친다.',
    build: (o = {}) => {
      if (!o.open && !(G.Play?.cur?.themeId===ID && G.Play.cur.n===5)) return danceSheet(false);
      const cover = (k, t1, t2, col) => TX('akbo-' + k, 240, 320, (x, w, h) => { agePaper(x, w, h, '#efe6d0', k.length, 3); x.strokeStyle = col; x.lineWidth = 4; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `bold 24px ${MJ}`; t1.split(' ').forEach((word,i)=>x.fillText(word,w/2,86+i*33)); x.font = `16px ${MJ}`; x.fillText(t2, w / 2, 160); x.font = `13px ${MJ}`; x.fillText('PIANO SOLO', w / 2, 260); });
      const staff = TX('akbo-staff', 240, 320, (x, w, h) => { agePaper(x, w, h, '#f2ead6', 5, 3); x.strokeStyle = '#2a2622'; x.lineWidth = 1; for (let s = 0; s < 6; s++) for (let l = 0; l < 5; l++) { const y = 40 + s * 46 + l * 5; x.beginPath(); x.moveTo(16, y); x.lineTo(w - 16, y); x.stroke(); } x.fillStyle = '#1a1a1a'; const r = rng(2); for (let s = 0; s < 6; s++) for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(40 + i * 22, 44 + s * 46 + r() * 16, 4, 3, -0.3, 0, 7); x.fill(); } x.font = `bold 14px ${MJ}`; x.textAlign='center'; x.fillText('F. CHOPIN · Marche funèbre', 120, 22); });
      const a = cover('w', 'WEDDING MARCH', 'F. MENDELSSOHN', '#7a5a2a');
      return grp(S(0.24, 0.002, 0.31, 0xefe6d0, -0.135, 0.001, 0, { t: 0.001 }), flat(0.236, 0.306, a, -0.135, 0.0022, 0), S(0.24, 0.002, 0.31, 0xefe6d0, 0.145, 0.003, 0.005, { t: 0.001, ry: -0.04 }), flat(0.236, 0.306, o.open==='funeral' ? staff : cover('f', 'MARCHE FUNÈBRE', 'F. CHOPIN  Op.35', '#2a2622'), 0.145, 0.0042, 0.005, { rz: 0.04 }));
    },
  });
  R('judan', {
    name: '단상과 주례 탁자', room: '5 부민관 2층 중강당', kind: 'floor', size: [6.0, 2.25, 2.95],
    desc: '원작 4장 「팔십 넘은 듯한 늙은 주례」, 「예물 교환, 축사, 축전 낭독 후 퇴장」. 높이 0.6m 나무 단상(앞 계단 둘, 붉은 깔개), 흰 보 덮은 주례 탁자와 꽃병, 뒤에 여섯 폭 금빛 병풍. 병풍·깔개는 1930년대 신식 결혼식의 고증 추정.',
    build: () => {
      const g = new THREE.Group(), W = 6.0, D = 2.4, h = 0.6;
      add(g, B(W, h, D, C.oakD, 0, h / 2, 0), B(W + 0.04, 0.05, D + 0.04, C.oak, 0, h - 0.025, 0), B(2.0, 0.006, D - 0.2, 0x7a2a2a, 0, h + 0.003, 0.05, { t: 0.002 }));
      [0, 1].forEach((i) => g.add(B(1.6, h / 2 * (i + 1), 0.28, C.oak, 0, h / 4 * (i + 1), D / 2 + 0.14 + (1 - i) * 0.28 - 0.0)));
      for (let i = 0; i < 6; i++) { const x = -1.5 + i * 0.6, z = -D / 2 + 0.2 + (i % 2) * 0.06; add(g, B(0.6, 1.6, 0.025, 0xb8984a, x, h + 0.8, z, { ry: (i % 2 ? -0.18 : 0.18), t: 0.004 }), B(0.62, 0.05, 0.035, C.ebony, x, h + 1.6, z, { ry: (i % 2 ? -0.18 : 0.18) }), B(0.62, 0.05, 0.035, C.ebony, x, h + 0.02, z, { ry: (i % 2 ? -0.18 : 0.18) })); }
      add(g, B(1.2, 0.04, 0.6, C.mahog, 0, h + 0.78, 0.2), B(1.24, 0.6, 0.64, C.white, 0, h + 0.49, 0.2, { t: 0.004 }));
      add(g, lathe([[0.04, 0], [0.07, 0.1], [0.05, 0.2], [0.06, 0.25], [0, 0.25]], C.celadon, 0.4, h + 0.8, 0.15, { t: 0.002 }));
      for (let i = 0; i < 7; i++) g.add(ball(0.04, i % 2 ? 0xf2f0e8 : 0xe8d8b8, 0.4 + Math.cos(i) * 0.08, h + 1.1 + (i % 3) * 0.04, 0.15 + Math.sin(i) * 0.08));
      g.add(S(0.25, 0.004, 0.32, 0xf0ead8, -0.25, h + 0.802, 0.2, { t: 0.001 }));
      return g;
    },
  });
  R('hwahwan', {
    name: '축하 화환', room: '5 부민관 2층 중강당', kind: 'floor', size: [0.92, 1.95, 0.6],
    desc: '원작 4장 「2층 중강당 넓은 홀, 화환 행렬」. 대나무 세 발 받침에 세운 지름 0.9m 둥근 생화 화환(흰 백합·국화·장미), 늘어뜨린 두 갈래 리본(「祝 結婚」, 「×× 一同」). 리본 글자는 고증 추정.',
    build: (o = {}) => {
      const g = new THREE.Group(), cy = 1.4;
      add(g, rod([-0.3, 0, 0.2], [0, 1.95, -0.02], 0.014, C.bamboo), rod([0.3, 0, 0.2], [0, 1.95, -0.02], 0.014, C.bamboo), rod([0, 0, -0.32], [0, 1.9, -0.04], 0.014, C.bamboo));
      g.add(tor(0.38, 0.06, 0x4a6a3a, 0, cy, 0.04, { t: 0.004, rs: 8, ts: 24 }));
      const pal = [0xf4f2ea, 0xf0e6b8, 0xe8c8c8, 0xf4f2ea, 0xd8b8d0];
      for (let i = 0; i < 22; i++) { const a = (i / 22) * PI * 2; g.add(ball(0.065, pal[i % 5], Math.cos(a) * 0.38, cy + Math.sin(a) * 0.38, 0.1)); }
      add(g, ball(0.1, 0xf4f2ea, 0, cy, 0.06), ball(0.06, 0xe8c8c8, 0.08, cy - 0.08, 0.1));
      const rib = (t, x, rz) => g.add(vsheet(0.11, 1.05, TX('ribbon-' + t, 48, 460, (c, w, h) => { c.fillStyle = '#f2ece0'; c.fillRect(0, 0, w, h); c.fillStyle = '#b03a2e'; c.fillRect(0, 0, 4, h); c.fillRect(w - 4, 0, 4, h); vwrite(c, [t], { right: w / 2, top: 40, size: 30, lh: 1.35, color: '#1d1a17' }); }), x, cy - 0.85, 0.14, { rz }));
      rib('축 결혼', -0.14, 0.04); rib('×× 일동', 0.14, -0.04);
      return g;
    },
  });
  R('hagaek-uija', {
    name: '하객석 의자 한 줄(6석)', room: '5 부민관 2층 중강당', kind: 'floor', size: [3.0, 0.88, 0.48],
    desc: '원작 4장 「맨 앞줄 가족석」, 「수백 명 하객」. 공회당 강당의 니스칠 나무 의자 여섯이 가로대로 이어진 한 줄(앉는 판, 등 가로살 둘). 고증 추정(모양). 상태: o.n 의자 수(기본 6).',
    build: (o = {}) => {
      const g = new THREE.Group(), n = o.n || 6, sp = 0.5, c = C.oak, cD = C.oakD;
      for (let i = 0; i < n; i++) {
        const x = -sp * (n - 1) / 2 + i * sp;
        add(g, B(0.44, 0.03, 0.4, c, x, 0.44, 0.02), B(0.44, 0.08, 0.02, c, x, 0.83, -0.2), B(0.44, 0.06, 0.02, c, x, 0.64, -0.2));
        [-1, 1].forEach((s) => add(g, B(0.03, 0.88, 0.03, cD, x + s * 0.2, 0.44, -0.2, { t: 0.003 }), B(0.03, 0.44, 0.03, cD, x + s * 0.2, 0.22, 0.2, { t: 0.003 })));
      }
      add(g, B(sp * (n - 1) + 0.44, 0.03, 0.03, cD, 0, 0.1, -0.2, { t: 0.003 }), B(sp * (n - 1) + 0.44, 0.03, 0.03, cD, 0, 0.1, 0.2, { t: 0.003 }));
      return g;
    },
  });
  R('gyoui', {
    name: '출입구 옆 교의', room: '5 부민관 2층 중강당', kind: 'floor', size: [0.66, 1.12, 0.62],
    desc: '원작 4장 「임경부가 홀 문을 봉쇄, 신부를 출입구 옆 교의(의자)에 앉히고 손님 하나씩 필적·주소·성명 남기고 지나가게 함」. 공회당 빈객용의 무거운 참나무 팔걸이 의자, 가죽 앉는 판과 등판, 놋쇠 징. 고증 추정(모양).',
    build: () => {
      const g = new THREE.Group(), c = C.oakD;
      add(g, B(0.6, 0.05, 0.55, c, 0, 0.45, 0), B(0.54, 0.06, 0.48, C.leather, 0, 0.5, 0.01, { t: 0.004 }), B(0.56, 0.55, 0.05, c, 0, 0.82, -0.25), B(0.46, 0.42, 0.02, C.leather, 0, 0.8, -0.22, { t: 0.003 }), B(0.6, 0.08, 0.06, c, 0, 1.12 - 0.04, -0.25));
      [-1, 1].forEach((s) => add(g, B(0.05, 0.45, 0.05, c, s * 0.27, 0.225, 0.24), B(0.05, 1.1, 0.05, c, s * 0.27, 0.55, -0.25), B(0.06, 0.04, 0.6, c, s * 0.3, 0.72, 0.0), B(0.04, 0.25, 0.04, c, s * 0.3, 0.6, 0.24)));
      for (let i = 0; i < 6; i++) g.add(ball(0.008, C.brass, -0.2 + i * 0.08, 0.6, -0.208));
      return g;
    },
  });
  R('bangmyeong-chaeksang', {
    name: '하객 서명 책상과 명부', room: '5 부민관 2층 중강당', kind: 'floor', size: [1.5, 0.8, 0.72],
    desc: '원작 4장 「손님 하나씩 필적·주소·성명 남기고 지나가게 함 → 없음」. 흰 보를 늘어뜨린 긴 책상, 펼친 서명 명부(세로 칸에 붓·만년필 잔글씨), 벼루와 먹·붓, 잉크병과 만년필. 명부 양식은 고증 추정.',
    build: () => {
      const g = new THREE.Group(), top = 0.74;
      add(g, B(1.5, 0.04, 0.7, C.walnut, 0, top - 0.02, 0), B(1.52, 0.5, 0.72, C.white, 0, top - 0.25, 0, { t: 0.004 }));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.05, top - 0.5, 0.05, C.walnutD, sx * 0.7, (top - 0.5) / 2, sz * 0.3))));
      const pg = TX('bangmyeong', 512, 320, (x, w, h) => { agePaper(x, w, h, '#f2ece0', 13, 4); x.fillStyle = 'rgba(40,30,20,.22)'; x.fillRect(w / 2 - 2, 0, 4, h); x.strokeStyle = 'rgba(170,60,50,.45)'; for (let cx = w - 20; cx > 10; cx -= 24) { x.beginPath(); x.moveTo(cx, 12); x.lineTo(cx, h - 12); x.stroke(); } for (let cx = w - 32; cx > 20; cx -= 24) if (Math.abs(cx - w / 2) > 12) scribV(x, cx, 20, 60 + ((cx * 13) % 150), cx, 'rgba(20,18,16,.75)', 1.6); });
      add(g, S(0.52, 0.02, 0.33, 0x6a2a2a, 0, top + 0.01, 0.05, { t: 0.002 }), flat(0.5, 0.31, pg, 0, top + 0.0205, 0.05));
      add(g, S(0.12, 0.02, 0.18, 0x2a2622, 0.5, top + 0.01, 0.0), S(0.06, 0.012, 0.016, 0x1a1a1a, 0.5, top + 0.026, -0.04), rod([0.36, top + 0.006, 0.12], [0.36, top + 0.006, 0.32], 0.004, C.bamboo));
      add(g, Y(0.025, 0.03, 0.05, 0x2a3a6a, -0.5, top + 0.025, -0.1, { seg: 10 }), rod([-0.42, top + 0.006, 0.0], [-0.42, top + 0.006, 0.13], 0.005, C.black));
      return g;
    },
  });
  // 붉은 봉투 협박장(공통 문구)
  const TXT = {
    jeongran: '초열흘 오후 두 시 부민관에서 거행되는 결혼식에서 너는 피아노를 쳐라. 입장할 때는 웨딩마치를, 퇴장할 때는 쇼팽의 ‘퓨─네랄·마─치(장송행진곡)’를 쳐라. 이 명령을 거역하는 날 너의 목숨은 없을 것이다. 다른 피아니스트를 세워도 아니 된다.\n\n공작부인에게 칼을 던진 ‘도화역자’로부터',
    mariya: '이번이 세번째의 명령이다. ……백정란이 한달 후 피뭉치로 변해버릴 운명……한달 안에 나는 정란의 죽은 넋을 위하여 장송곡을 칠 터이니……자연을 초월한 마술사의 재주를 너는 결혼식장에서 목격할 것이다.',
  };
  R('bulgeun-bongtu', {
    name: '붉은 봉투 협박장(명령서)', room: '5 부민관 2층 중강당', kind: 'hand', size: [0.34, 0.006, 0.28],
    desc: '원작 3장 첫 협박장: 「새빨간(주홍빛) 봉투, "백정란 앞", 발신인 없음, 광화문국 일부인. 편지지도 핏빛 주홍」, 서명 「공작부인에게 칼을 던진 「도화역자」로부터」. 4장 마리야가 받은 3통 「이번이 세번째의 명령」, 「붉은 봉투와 편지는 피(血)를 의미한다」. 편지 본문은 노트의 요지·인용을 이어 붙인 재구성(원문 전문이 노트에 없음). 상태: o.to=jeongran(기본) | mariya(봉투 세 통 중 셋째를 편 것), o.open=false 면 봉투만.',
    build: (o = {}) => {
      if (o.to === 'mariya') {
        const g = letterSet(envTex('mariya', { red: true, name: '김마리야 앞', pm: ['광화문', '13.5.8'], seed: 33 }), [letterTex('mariya', TXT.mariya, { red: true, seed: 6 })], Object.assign({ red: true }, o));
        [0.03, 0.06].forEach((d, i) => add(g, S(0.1, 0.002, 0.22, C.bloodP, -0.15 - d, 0.0002 - (i + 1) * 0.0001 + 0.0001, -d, { t: 0.001, ry: 0.2 + i * 0.15 })));
        return g;
      }
      return letterSet(envTex('jeongran', { red: true, name: '백정란 앞', pm: ['광화문', '13.5.3'], seed: 31 }), [letterTex('jeongran', TXT.jeongran, { red: true, seed: 4 })], Object.assign({ red: true }, o));
    },
  });
  R('sokdal-yeopseo', {
    name: '정란의 속달 엽서', room: '5 부민관 2층 중강당(3장 다방 백구로 부른 엽서)', kind: 'hand', size: [0.09, 0.0015, 0.14],
    desc: '원작 3장 정란이 문학수에게 보낸 속달 엽서: 「오늘 밤 여덟 시에 다방 「백구」로 꼭 와 주세요 … 까닭 모를 어떤 무서운 처지 … ── 백 정 란」. 관제엽서 뒷면 펜글씨(가운데 생략은 원문 인용 그대로). 상태: o.front 이면 앞면(붉은 「速達」 표시와 주소 — 주소는 고증 추정).',
    build: (o = {}) => {
      const tex = o.front
        ? TX('sokdal-f', 180, 280, (x, w, h) => { agePaper(x, w, h, '#efe8d4', 8, 3); x.fillStyle = '#c2352c'; x.font = `bold 22px ${GT}`; x.textAlign = 'center'; x.fillText('우편엽서', w / 2, 24); x.strokeStyle = '#c2352c'; x.lineWidth = 3; x.strokeRect(120, 40, 46, 88); vwrite(x, ['속달'], { right: 143, top: 50, size: 30, color: '#c2352c', font: GT, weight: 'bold' }); vwrite(x, ['문 학 수 씨'], { right: 80, top: 70, size: 26, hand: true, weight: 'bold' }); postmark(x, 40, 70, 24, '광화문', '13.5.3', '전8-12'); })
        : TX('sokdal-b', 180, 280, (x, w, h) => { agePaper(x, w, h, '#efe8d4', 9, 3); vwrite(x, wrapV('오늘 밤 여덟 시에 다방 ‘백구’로 꼭 와 주세요 … 까닭 모를 어떤 무서운 처지 …', 12), { right: 160, top: 20, size: 16, lh: 1.08, step: 22, hand: true, color: '#1a2a5a' }); vwrite(x, ['── 백 정 란'], { right: 30, top: 140, size: 15, hand: true, color: '#1a2a5a' }); });
      return grp(S(0.09, 0.0012, 0.14, 0xefe8d4, 0, 0.0006, 0, { t: 0.0006 }), flat(0.088, 0.138, tex, 0, 0.0013, 0));
    },
  });

  // ======================================================================
  // 6. 삼청동 아뜨리에 — 5·9·23장
  // ======================================================================
  function plasterFigure(g, x, z, ry, pose, h = 1.0) {
    const f = new THREE.Group(), c = C.cast;
    add(f, B(0.22, 0.04, 0.16, c, 0, 0.02, 0.02, { t: 0.003 }));
    f.add(lathe([[0.17, 0], [0.16, 0.25], [0.14, 0.6], [0.12, 0.88], [0.135, 1.02], [0.15, 1.18], [0.13, 1.3], [0.07, 1.37], [0, 1.37]], c, 0, 0.04, 0, { seg: 16, s: [1, 1, 0.72], t: 0.004 }));
    for (let i = 0; i < 3; i++) f.add(tor(0.15 - i * 0.008, 0.012, C.castD, 0, 0.3 + i * 0.22, 0, { rx: HP, s: [1, 0.72, 1], t: 0.001 }));
    add(f, Y(0.035, 0.04, 0.09, c, 0, 1.45, 0, { seg: 10 }), ball(0.095, c, 0, 1.56, -0.02, { s: [0.85, 1.05, 0.95] }));
    const sh = 1.33;
    if (pose === 'reach') add(f, rod([0.14, sh, 0], [0.24, sh + 0.42, -0.04], 0.03, c), rod([-0.14, sh, 0], [-0.17, sh - 0.4, 0.04], 0.03, c));
    else if (pose === 'shade') add(f, rod([0.14, sh, 0], [0.2, sh + 0.06, 0.12], 0.03, c), rod([0.2, sh + 0.06, 0.12], [0.06, sh + 0.24, 0.1], 0.028, c), rod([-0.14, sh, 0], [-0.2, sh - 0.38, 0.02], 0.03, c));
    else add(f, rod([0.14, sh, 0], [0.18, sh - 0.4, 0.06], 0.03, c), rod([-0.14, sh, 0], [-0.1, sh - 0.3, 0.14], 0.03, c), rod([-0.1, sh - 0.3, 0.14], [0.05, sh - 0.22, 0.14], 0.028, c));
    f.position.set(x, h, z); f.rotation.y = ry; g.add(f);
  }
  R('yeoin-gunsang', {
    name: '석고상 ‘여인군상’', room: '6 삼청동 아뜨리에', kind: 'floor', size: [1.6, 2.16, 0.96],
    desc: '원작 9장 「등신대 석고상 「여인군상」 = 포즈 다른 벌거벗은 여인 셋이 먼 천공을 바라보며 선 군상, 작년 초가을 착수, 6월 초순 제일미술전람회 출품 예정」, 백영호가 그 앞에 쓰러졌다(시신은 만들지 않는다). 타원 석고 받침(높이 0.4m 나무 대 포함) 위 등신대 세 인물. 수위: 세부 묘사 없이 단순화하고 옷 주름 띠를 둘러 원작의 구도(포즈가 다른 셋, 하늘을 우러름)만 살린다.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(1.6, 0.25, 0.96, C.oakD, 0, 0.125, 0), M(new THREE.CylinderGeometry(0.72, 0.76, 0.15, 24), T.mat(C.cast), 0, 0.325, 0, { s: [1, 1, 0.58], t: 0.005 }));
      plasterFigure(g, -0.42, 0.05, 0.35, 'shade', 0.4); plasterFigure(g, 0.02, -0.12, 0, 'reach', 0.4); plasterFigure(g, 0.44, 0.08, -0.4, 'rest', 0.4);
      return g;
    },
  });
  R('jogakdae', {
    name: '조소대와 조각 도구', room: '6 삼청동 아뜨리에', kind: 'floor', size: [1.15, 1.62, 0.8],
    desc: '백영호(제일미술전람회 조각부 심사원, 파리 유학)의 작업대: 세 발 회전 조소대 위에 젖은 천을 덮은 점토 흉상, 옆 작은 탁자에 철사 고리 주걱·나무 주걱·스펀지, 물 양동이. 원작에 도구 묘사는 없음 — 고증 추정.',
    build: () => {
      const g = new THREE.Group(), w = C.pinewood;
      [0, 1, 2].forEach((i) => { const a = i * PI * 2 / 3; g.add(plank([-0.2 + Math.cos(a) * 0.04, 0.75, Math.sin(a) * 0.04], [-0.2 + Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32], 0.05, 0.04, w)); });
      add(g, Y(0.05, 0.05, 0.3, w, -0.2, 0.88, 0), B(0.42, 0.04, 0.42, w, -0.2, 1.05, 0), M(lumpGeo(0.17, 8, 0.9, 1.2, 0.85, 1, 0.2), 0x8a7a64, -0.2, 1.27, 0, { t: 0.004 }), M(lumpGeo(0.21, 9, 1, 1.25, 0.9, 1, 0.35), 0xd8d2c4, -0.2, 1.33, 0, { t: 0.004 }));
      add(g, B(0.5, 0.03, 0.4, w, 0.32, 0.7, 0.1), B(0.04, 0.7, 0.04, C.pinewoodD, 0.12, 0.35, -0.05), B(0.04, 0.7, 0.04, C.pinewoodD, 0.52, 0.35, -0.05), B(0.04, 0.7, 0.04, C.pinewoodD, 0.12, 0.35, 0.25), B(0.04, 0.7, 0.04, C.pinewoodD, 0.52, 0.35, 0.25));
      [0, 1, 2, 3].forEach((i) => g.add(rod([0.2 + i * 0.06, 0.72, 0.0], [0.24 + i * 0.06, 0.72, 0.2], 0.005, i % 2 ? C.pinewoodD : C.iron)));
      add(g, B(0.08, 0.04, 0.06, 0xc8b060, 0.45, 0.735, 0.2), lathe([[0.12, 0], [0.14, 0.26], [0, 0.26]], 0x6a7070, 0.4, 0, -0.25, { t: 0.003 }), Y(0.13, 0.13, 0.01, 0x5a6a6a, 0.4, 0.23, -0.25, { ink: false }));
      return g;
    },
  });
  R('doa-switch', {
    name: '도어 옆 회전 스위치', room: '6 삼청동 아뜨리에 / 7 은몽의 침실', kind: 'wall', size: [0.1, 0.62, 0.06],
    desc: '원작 9장 「도어 옆에 달린 스위치를 눌러 소등」, 「전등 켜짐, 스위치에 매달린 은몽」. 1930년대 양옥의 노출 배선 도자기 회전(비틀이) 스위치: 둥근 나무 받침, 흰 사기 몸체, 검은 손잡이, 위로 올라가는 면 감은 전선과 사기 애자 둘. 높이 1.3m. 고증 추정. 상태: o.on=false 면 손잡이가 90° 돌아가 꺼진 상태(기본 켜짐).',
    build: (o = {}) => {
      const g = new THREE.Group(), y = 1.3;
      add(g, Y(0.05, 0.05, 0.02, C.walnut, 0, y, 0.01, { rx: HP, seg: 18 }), Y(0.036, 0.04, 0.032, C.porcelain, 0, y, 0.036, { rx: HP, seg: 18 }));
      const k = grp(S(0.05, 0.014, 0.014, C.ebony, 0, 0, 0, { t: 0.001 }), Y(0.012, 0.012, 0.012, C.ebony, 0, 0, -0.006, { rx: HP, seg: 10 })); k.position.set(0, y, 0.058); k.rotation.z = o.on === false ? HP : 0; g.add(k);
      [[0.012, 0.36], [-0.012, 0.36]].forEach(([x, ly]) => add(g, rod([x, y + 0.04, 0.02], [x, y + 0.6, 0.02], 0.003, 0x3a3228), Y(0.01, 0.012, 0.018, C.porcelain, x, y + ly, 0.012, { rx: HP, seg: 8 })));
      return g;
    },
  });
  R('moktak', {
    name: '목탁', room: '6 삼청동 아뜨리에(침실 침대 밑)', kind: 'hand', size: [0.21, 0.11, 0.13],
    desc: '원작 9장 은몽의 진술 「"똑딱똑딱" 금속성이 아닌 목성(木性) 소리 = 목탁」, 「한손에 목탁을 들고 한손에 비수를」 — 소리를 들었다는 증인은 은몽뿐(23장: 꾸며 낸 대사). 살구나무 결의 둥근 목탁(아래 틈과 손잡이)과 채. 고증 추정(크기).',
    build: () => {
      const g = new THREE.Group(), c = 0x9a6a3a;
      g.add(M(new THREE.SphereGeometry(0.06, 18, 12), T.mat(c), -0.01, 0.055, 0, { s: [1.1, 0.9, 1], t: 0.003 }));
      add(g, S(0.07, 0.006, 0.012, 0x2a1a10, -0.01, 0.03, 0.05, { ink: false }), tor(0.025, 0.009, c, -0.072, 0.075, 0, { ry: HP, arc: PI * 1.3, t: 0.002 }));
      add(g, rod([0.03, 0.012, 0.05], [0.13, 0.012, 0.03], 0.006, 0x7a5a32), ball(0.018, 0x7a5a32, 0.03, 0.018, 0.05));
      return g;
    },
  });
  R('haewol-mantto', {
    name: '해월의 주홍 만또', room: '6 삼청동 아뜨리에(침실 침대 밑) / 16 명수대', kind: 'hand', size: [0.56, 0.13, 0.44],
    desc: '원작 9장 「붉은 만또를 기다랗게 두르고」, 13장 「머리부터 발뒤축까지 치렁치렁한 주홍색 만또」, 「빨간 만또를 박쥐처럼 펄럭이며」. 23장: 은몽이 가장을 벗어 침대 아래 감췄다. 25장 문학수에게 씌워진 것도 같은 차림(시신은 만들지 않음). 두건 달린 주홍 모직 망토를 둘둘 개어 놓은 모양, 목 끈.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.5, 0.05, 0.4, C.ju, 0, 0.025, 0, { t: 0.004, ry: 0.06 }), B(0.46, 0.04, 0.34, C.juD, 0.01, 0.07, 0.01, { t: 0.003, ry: -0.05 }), B(0.4, 0.035, 0.3, C.ju, -0.01, 0.105, 0.0, { t: 0.003, ry: 0.1 }));
      g.add(M(new THREE.SphereGeometry(0.11, 14, 10, 0, PI * 2, 0, PI / 2), T.mat(C.ju), 0.16, 0.0, -0.12, { s: [1, 0.9, 1.2], t: 0.003 }));
      add(g, rod([-0.1, 0.12, 0.12], [0.05, 0.12, 0.2], 0.004, 0xd8b040), rod([0.05, 0.12, 0.2], [0.12, 0.124, 0.15], 0.004, 0xd8b040));
      return g;
    },
  });
  function maskTex() {
    return TX('dohwatal', 200, 260, (x, w, h) => {
      x.fillStyle = '#efe8dc'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#c8402c'; x.beginPath(); x.arc(w * 0.27, h * 0.56, 22, 0, 7); x.fill(); x.beginPath(); x.arc(w * 0.73, h * 0.56, 22, 0, 7); x.fill();
      x.fillStyle = '#3a5a9a'; [0.3, 0.7].forEach((cx) => { x.beginPath(); x.moveTo(w * cx, h * 0.2); x.lineTo(w * cx + 14, h * 0.4); x.lineTo(w * cx, h * 0.48); x.lineTo(w * cx - 14, h * 0.4); x.fill(); });
      x.fillStyle = '#d8b040'; x.beginPath(); x.moveTo(w * 0.5, h * 0.4); x.lineTo(w * 0.57, h * 0.6); x.lineTo(w * 0.43, h * 0.6); x.fill();
      x.strokeStyle = '#141010'; x.lineWidth = 5; [0.3, 0.7].forEach((cx) => { x.beginPath(); x.moveTo(w * cx - 22, h * 0.39); x.quadraticCurveTo(w * cx, h * 0.36, w * cx + 22, h * 0.39); x.stroke(); });
      x.strokeStyle = '#8e1f18'; x.lineWidth = 6; x.beginPath(); x.moveTo(w * 0.04, h * 0.6); x.quadraticCurveTo(w * 0.5, h * 0.86, w * 0.96, h * 0.6); x.stroke();
      x.strokeStyle = '#141010'; x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.04, h * 0.6); x.quadraticCurveTo(w * 0.5, h * 0.84, w * 0.96, h * 0.6); x.stroke();
    });
  }
  R('dohwa-tal', {
    name: '도화역자(어릿광대) 탈', room: '6 삼청동 아뜨리에(침실 침대 밑) / 16 명수대', kind: 'hand', size: [0.17, 0.07, 0.24],
    desc: '원작 9장 「얼굴에는 울긋불긋한 도화역자의 탈」, 「조는 듯한 가는 눈과 귀밑까지 찢어진 가는 입을 가진 도화역자의 가면」. 종이를 바른 탈에 흰 바탕, 빨강 볼·파랑 눈꼬리·노랑 코, 가는 눈틈(구멍)과 귀밑까지 그은 입, 뒤의 끈. 얼굴이 위로 오게 눕힌다.',
    build: () => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 22, 14, 0, PI, 0, PI), new THREE.MeshToonMaterial({ map: maskTex(), side: THREE.DoubleSide }));
      m.scale.set(0.85, 1.2, 0.5); m.rotation.set(-HP, 0, 0); m.position.set(0, 0.001, 0); m.castShadow = true; T.ink(m, 0.002, false);
      g.add(m);
      [-1, 1].forEach((s) => g.add(rod([s * 0.085, 0.005, 0], [s * 0.08, 0.002, 0.13], 0.0015, 0x2a2a2a)));
      return g;
    },
  });

  // ======================================================================
  // 7. 삼청동 은몽의 침실 — 6·7·13장
  // ======================================================================
  R('meorimat-tak', {
    name: '머리맡 작은 탁자와 장미 화병', room: '7 삼청동 은몽의 침실 / 2 명수대 침실', kind: 'floor', size: [0.46, 1.0, 0.46],
    desc: '원작 13장 「총알은 침대 머리맡 조그만 탁자 위 화병을 깨뜨림, 장미꽃과 가루처럼 부서진 화병」 — 23장: 은몽 자신이 쏜 「빗나간 총알」 연출. 상감 무늬 마호가니 원탁, 크리스털 화병에 붉은 장미 다섯 송이. 상태: o.broken 이면 화병이 가루처럼 부서지고 장미가 흩어진다, o.vase=false 면 화병 없이(명수대 침실, 촛대를 얹는다).',
    build: (o = {}) => {
      const g = smallTable({ r: 0.23, h: 0.6 }), top = 0.6;
      if (o.vase === false) return g;
      if (o.broken) {
        const r = rng(13); for (let i = 0; i < 14; i++) g.add(S(0.012 + r() * 0.02, 0.004, 0.01 + r() * 0.015, 0xdfe8ec, (r() - 0.5) * 0.36, top + 0.003, (r() - 0.5) * 0.36, { ry: r() * 3, t: 0.0008 }));
        for (let i = 0; i < 5; i++) { const a = r() * 6, d = 0.08 + r() * 0.12; add(g, rod([Math.cos(a) * d, top + 0.01, Math.sin(a) * d], [Math.cos(a) * d + 0.2, top + 0.01, Math.sin(a) * d + 0.05], 0.003, 0x3a5a2a), ball(0.025, 0x9a1f28, Math.cos(a) * d, top + 0.02, Math.sin(a) * d)); }
        for (let i = 0; i < 6; i++) g.add(S(0.015, 0.002, 0.012, 0x9a1f28, (r() - 0.5) * 0.4, top + 0.002, (r() - 0.5) * 0.4, { t: 0.0005 }));
        return g;
      }
      g.add(lathe([[0.04, 0], [0.06, 0.04], [0.045, 0.14], [0.03, 0.2], [0.042, 0.24], [0, 0.24]], CRYSTAL, 0, top, 0, { t: 0.002 }));
      for (let i = 0; i < 5; i++) { const a = i * 1.26, ex = Math.cos(a) * 0.08, ez = Math.sin(a) * 0.08, ey = top + 0.34 + (i % 2) * 0.05; add(g, rod([0, top + 0.18, 0], [ex, ey, ez], 0.003, 0x3a5a2a), ball(0.03, 0x9a1f28, ex, ey + 0.02, ez), S(0.04, 0.004, 0.02, 0x3a5a2a, ex * 0.7, ey - 0.08, ez * 0.7, { ry: a, rz: 0.5, t: 0.001 })); }
      return g;
    },
  });
  R('byeok-bisu-bongtu', {
    name: '침대 옆 벽에 박힌 비수와 붉은 봉투', room: '7 삼청동 은몽의 침실', kind: 'wall', size: [0.12, 0.24, 0.18],
    desc: '원작 6장 「비수가 붉은 봉투와 함께 침대 옆 벽에 박힘, 들창문 "벙싯하게" 열림」. 23장: 정란보다 반 시간 늦게 잠든 은몽이 꽂았다. 회벽에 꽂힌 비수 자루(날은 벽 속), 그 날에 꿰인 주홍 봉투(엘레지 편지가 든), 갈라진 회칠. 높이 1.3m. 상태: o.taken 이면 비수와 봉투를 뽑아 간 뒤의 칼자국과 회칠 부스러기만.',
    build: (o = {}) => {
      const g = new THREE.Group(), y = 1.3;
      g.add(aSheet(0.12, 0.12, TX('crack', 64, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(60,50,40,.7)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(32, 32); x.lineTo(10, 18); x.moveTo(32, 32); x.lineTo(52, 12); x.moveTo(32, 32); x.lineTo(40, 58); x.stroke(); x.fillStyle = '#1a1410'; x.fillRect(28, 30, 8, 3); }), 0, y, 0.002));
      if (o.taken) return g;
      add(g, flat(0.1, 0.22, envTex('wall', { red: true, stamp: false, seed: 51 }), 0, y - 0.01, 0.006, { rx: 0, rz: 0.08 }), S(0.1, 0.22, 0.002, C.bloodP, 0, y - 0.01, 0.004, { rz: 0.08, t: 0.001 }));
      add(g, S(0.012, 0.07, 0.012, C.brassD, 0, y + 0.05, 0.03, { t: 0.001 }), S(0.004, 0.02, 0.03, C.silver, 0, y + 0.05, 0.012, { t: 0.001 }), Y(0.009, 0.009, 0.1, 0x2a1e18, 0, y + 0.05, 0.085, { rx: HP, seg: 10 }), ball(0.012, C.brassD, 0, y + 0.05, 0.14));
      return g;
    },
  });
  const ELEGY = [
    '십 삼년 전 ── 비로봉 밑 산골짜기, 그 바위 위에서 나는 삼백예순 닷새하고 또 두달을 기다렸다. 바위를 주먹으로 두드리며 통곡하였다. 바랑을 메고 목탁을 들고 팔년 동안 너를 찾았다. ……사월 초 열흘 밤 공작부인의 생일날 밤 ── 나에게는 비상한 재주가 있다. 나의 위대한 악마의 눈을 보라.',
    '오늘 아침 일곱시 사십 삼분 너는 잠을 깨었다. 여덟시 십 오분까지 천장을 쳐다보며 백도사를 생각하였다. ……열한시 십분 아뜨리에에서 석고상 ‘여인군상’을 보았다. 한시 삼십분 점심 ── 달걀 두 알과 커피 한 잔. 정란의 방에서 ‘항가리안 랍소디’에 맞추어 이분 동안 춤을 추었다. 네시 오상억. 다섯시 삼십분 남수가 김수일의 편지를. 여섯시 오십분 임경부. 여덟시 삼십 오분 임경부가 돌아갔다.',
    '이 편지는 칼에 꽂혀 일분 후에는 너의 침대 옆 벽 위에 박힐 것이다.\n나는 여기 있다! 나는 항상 너와 같이 있는 것이다.\n\n복수귀 해월로부터 나에게 절망과 암흑을 던져준 계집에게',
  ];
  R('elegy-pyeonji', {
    name: '해월의 ‘엘레지’ 편지', room: '7 삼청동 은몽의 침실', kind: 'hand', size: [0.43, 0.008, 0.31],
    desc: '원작 7장 비수에 꿰여 벽에 박힌 붉은 봉투 속 편지: 13년 전 회상과 8년 방랑, 그리고 은몽의 그날 하루를 분 단위로 기록(7:43 기상 … 11:10 아뜨리에 「여인군상」 … 1:30 점심 달걀 두 알과 커피 한 잔 … 「항가리안 랍소디」에 맞춰 2분 춤 … 4:00 오상억 … 5:30 남수 … 6:50 임경부 … 8:35 퇴장), 「나는 여기 있다! 나는 항상 너와 같이 있는 것이다.」, 서명 「복수귀 해월로부터 나에게 절망과 암흑을 던져준 계집에게」. 세 장의 핏빛 편지지 — 인용 부분은 원문, 그 사이 문장은 노트 요지를 편지글로 옮긴 재구성. 비수 구멍이 봉투와 편지를 꿰뚫었다. 상태: o.open=false 면 봉투만.',
    build: (o = {}) => {
      const g = letterSet(envTex('elegy', { red: true, stamp: false, seed: 52 }), ELEGY.map((t, i) => letterTex('elegy' + i, t, { red: true, seed: 20 + i, n: 20, size: 19 })), Object.assign({ red: true }, o));
      g.add(M(new THREE.CircleGeometry(0.004, 6), DARK, -0.12, 0.0032, -0.08, { rx: -HP, ink: false }));
      return g;
    },
  });
  R('cheonjang-hoechil', {
    name: '회칠 벗겨진 천장 한 칸과 옹이 구멍', room: '7 삼청동 은몽의 침실', kind: 'floor', size: [1.8, 0.05, 1.8],
    desc: '원작 7장 침실 천장 「하얀 회칠이 여기저기 벗겨져 누렇고 거무튀튀한 널판자 드러남」, 남수가 천장을 응시. 그 위가 미술품 수집실이고, 바닥 옹이가 빠진 「십전짜리만한 구멍」이 가운데에 뚫려 있다(아래서 보면 검은 점). 아랫면(−y)이 방 쪽: 회칠 판, 벗겨진 자리의 널판, 들뜬 회칠 조각. 밑면 y=0, 천장 3.3m면 3.25m에 단다. 상태: o.hole=false 면 구멍이 없다(사건 전), o.lit 이면 위층 불빛이 구멍으로 새어 빛 한 점.',
    build: (o = {}) => {
      const g = new THREE.Group();
      for (let i = 0; i < 6; i++) g.add(B(1.8, 0.03, 0.295, i % 2 ? C.pinewood : 0xa88a5a, 0, 0.032, -0.75 + i * 0.3, { t: 0.003 }));
      const tex = TX('hoechil-' + (o.hole === false ? 0 : 1), 256, 256, (x, w, h) => {
        x.clearRect(0, 0, w, h); x.fillStyle = '#ece6d8'; x.fillRect(0, 0, w, h);
        const r = rng(19); x.globalCompositeOperation = 'destination-out';
        for (let i = 0; i < 9; i++) { x.beginPath(); const cx = r() * w, cy = r() * h; x.moveTo(cx, cy); for (let k = 0; k < 7; k++) x.lineTo(cx + (r() - 0.3) * 60, cy + (r() - 0.5) * 50); x.fill(); }
        x.globalCompositeOperation = 'source-over';
        if (o.hole !== false) { x.clearRect(w / 2 - 8, h / 2 - 8, 16, 16); }
      });
      g.add(M(new THREE.PlaneGeometry(1.8, 1.8), new THREE.MeshToonMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), 0, 0.012, 0, { rx: HP, ink: false }));
      const r = rng(5); for (let i = 0; i < 5; i++) g.add(S(0.1 + r() * 0.1, 0.008, 0.08 + r() * 0.08, 0xe6e0d2, (r() - 0.5) * 1.4, 0.006, (r() - 0.5) * 1.4, { rx: (r() - 0.5) * 0.4, t: 0.001 }));
      if (o.hole !== false) g.add(M(new THREE.CircleGeometry(0.011, 12), o.lit ? LIT : DARK, 0, 0.0155, 0, { rx: HP, ink: false }));
      return g;
    },
  });

  // ======================================================================
  // 8. 삼청동 2층 미술품 수집실(과 옆 응접실) — 7·9·12·13·14장
  // ======================================================================
  function seatedBuddha(g, x, y, z, k, c, o = {}) {
    const f = new THREE.Group();
    f.add(M(lumpGeo(0.3, 21, 1, 0.32, 0.72, 1, 0.12), c, 0, 0.09, 0.02, { t: 0.004 }));
    f.add(lathe([[0.16, 0], [0.2, 0.08], [0.19, 0.24], [0.17, 0.38], [0.12, 0.44], [0, 0.44]], c, 0, 0.12, -0.04, { seg: 16, s: [1, 1, 0.7], t: 0.004 }));
    add(f, Y(0.05, 0.06, 0.07, c, 0, 0.59, -0.04, { seg: 12 }), ball(0.11, c, 0, 0.71, -0.03, { s: [0.92, 1.05, 0.95] }));
    if (o.crown) add(f, Y(0.06, 0.09, 0.12, c, 0, 0.84, -0.04, { seg: 12 }), S(0.1, 0.09, 0.02, C.gold, 0, 0.82, 0.05, { t: 0.002 }), ball(0.03, C.gold, 0, 0.92, -0.04));
    else f.add(ball(0.07, c, 0, 0.8, -0.04));
    if (o.halo) f.add(Y(0.24, 0.24, 0.015, c, 0, 0.72, -0.2, { rx: HP, seg: 28 }));
    add(f, rod([0.15, 0.5, -0.04], [0.2, 0.3, 0.06], 0.035, c), rod([0.2, 0.3, 0.06], [0.08, 0.34, 0.2], 0.03, c), S(0.08, 0.016, 0.1, c, 0.06, 0.35, 0.25, { t: 0.002 }));
    add(f, rod([-0.15, 0.5, -0.04], [-0.2, 0.26, 0.05], 0.035, c), rod([-0.2, 0.26, 0.05], [-0.14, 0.17, 0.2], 0.03, c));
    f.position.set(x, y, z); f.scale.setScalar(k); g.add(f);
    return f;
  }
  R('gwaneum-jwasang', {
    name: '관음보살 좌상(신라 중엽)', room: '8 삼청동 미술품 수집실', kind: 'floor', size: [0.92, 1.53, 0.92],
    desc: '원작 9장 「붉은 봉투가 다섯 불상 중 가장 큰 "신라 중엽에 주조되었다는 좌상 관음보살"의 손바닥 위에」. 금박이 거의 벗겨진 금동 좌상(높이 약 0.95m, 보관과 두광), 연꽃잎 대좌, 팔각 2단 나무 대. 오른손을 가슴 앞으로 내밀어 손바닥을 위로 폈다(봉투를 놓는 자리). 원작은 생김새를 적지 않음 — 통일신라 금동 관음상 양식으로 고증 추정. 상태: o.letter=false 면 손바닥이 비었다(기본: 붉은 봉투).',
    build: (o = {}) => {
      const g = new THREE.Group(), c = C.gilt;
      add(g, M(octGeo(0.44, 0.46, 0.14), C.walnutD, 0, 0.07, 0, { t: 0.005 }), M(octGeo(0.38, 0.4, 0.14), C.walnut, 0, 0.21, 0, { t: 0.005 }));
      for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2, p = ball(0.08, C.bronze, Math.cos(a) * 0.3, 0.33, Math.sin(a) * 0.3); p.scale.set(0.8, 0.5, 1.3); p.rotation.y = HP - a; g.add(p); }
      add(g, Y(0.3, 0.33, 0.06, C.bronze, 0, 0.35, 0, { seg: 20 }));
      seatedBuddha(g, 0, 0.38, 0.03, 1.18, c, { crown: true, halo: true });
      if (o.letter !== false) add(g, S(0.1, 0.006, 0.17, C.bloodP, 0.08, 0.83, 0.33, { ry: 0.3, rx: -0.1, t: 0.001 }));
      return at(g, 0.08, 0.83, 0.32);
    },
  });
  R('bulsang-gun', {
    name: '불상 네 구와 진열 대', room: '8 삼청동 미술품 수집실', kind: 'floor', size: [1.6, 1.1, 0.52],
    desc: '원작 7장 「부처님(불상) 5개」 중 관음보살 좌상을 뺀 넷: 「싯누런」 청동 좌상 둘과 입상 둘을 두 단 나무 대에 늘어놓았다. 양식(통일신라·고려풍)은 고증 추정.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(1.6, 0.3, 0.5, C.walnutD, 0, 0.15, 0), B(1.6, 0.25, 0.25, C.walnut, 0, 0.425, -0.125));
      seatedBuddha(g, -0.55, 0.3, 0.12, 0.42, C.bronze, { halo: true }); seatedBuddha(g, 0.45, 0.3, 0.12, 0.38, 0x8a7a48, {});
      [[-0.2, 0x7a6a3e], [0.2, 0x9a8448]].forEach(([x, c]) => add(g, Y(0.06, 0.07, 0.04, c, x, 0.57, -0.12, { seg: 10 }), lathe([[0.06, 0], [0.07, 0.15], [0.055, 0.35], [0.06, 0.42], [0.03, 0.46], [0, 0.46]], c, x, 0.59, -0.12, { seg: 12, t: 0.003 }), ball(0.045, c, x, 1.09, -0.12), Y(0.11, 0.11, 0.008, c, x, 1.0, -0.2, { rx: HP, seg: 18 })));
      return g;
    },
  });
  function bust(g, x, y, z, k = 1) {
    add(g, lathe([[0.16, 0], [0.18, 0.04], [0.14, 0.08], [0.15, 0.14], [0.2, 0.2], [0.18, 0.28], [0.1, 0.32], [0, 0.32]].map(([a, b]) => [a * k, b * k]), C.cast, x, y, z, { seg: 14, s: [1, 1, 0.65], t: 0.003 }), Y(0.045 * k, 0.05 * k, 0.08 * k, C.cast, x, y + 0.36 * k, z, { seg: 10 }), ball(0.1 * k, C.cast, x, y + 0.48 * k, z, { s: [0.85, 1.05, 0.95] }));
  }
  R('seokgo-sang', {
    name: '하얀 석고상 무리', room: '8 삼청동 미술품 수집실', kind: 'floor', size: [1.2, 1.59, 0.6],
    desc: '원작 7장 「하얀 석고상 10여 개」, 9장 「하얀 석고상, 싯누런 불상」. 미술학교 교재용 석고 흉상 둘(대 위), 토르소 조각 하나, 작은 입상 하나, 바닥에 내려놓은 두상 하나(한 무리 다섯, 방에 두 무리를 둔다). 모양은 고증 추정.',
    build: () => {
      const g = new THREE.Group();
      [[-0.4, 1.0], [0.05, 0.85]].forEach(([x, h]) => { add(g, B(0.3, h, 0.3, 0x4a4a44, x, h / 2, -0.1), B(0.34, 0.04, 0.34, 0x3a3a34, x, h + 0.02, -0.1)); });
      bust(g, -0.4, 1.04, -0.1, 0.9); bust(g, 0.05, 0.89, -0.1, 1);
      add(g, B(0.34, 0.5, 0.3, 0x5a5a50, 0.42, 0.25, 0.05), lathe([[0.14, 0], [0.12, 0.15], [0.15, 0.3], [0.13, 0.4], [0, 0.42]], C.cast, 0.42, 0.5, 0.05, { seg: 12, s: [1, 1, 0.7], t: 0.003 }));
      g.add(ball(0.11, C.castD, -0.05, 0.11, 0.18, { s: [0.85, 1.0, 0.95] }));
      add(g, Y(0.06, 0.07, 0.04, C.cast, 0.32, 0.02, -0.18, { seg: 10 }), lathe([[0.06, 0], [0.05, 0.25], [0.06, 0.4], [0.03, 0.48], [0, 0.5]], C.cast, 0.32, 0.04, -0.18, { seg: 10, t: 0.002 }), ball(0.045, C.cast, 0.32, 0.58, -0.18));
      return g;
    },
  });
  function figuresTex() {
    return TX('figs', 512, 128, (x, w, h) => {
      x.fillStyle = '#3a3d36'; x.fillRect(0, 0, w, h); const r = rng(27);
      for (let i = 0; i < 46; i++) { const cx = 6 + i * 11 + r() * 3, hh = 30 + r() * 60, c = ['#9a7a3e', '#c8c2b4', '#7a6a4e', '#a89060', '#5a5040'][Math.floor(r() * 5)]; x.fillStyle = c; x.fillRect(cx - 3, h - hh, 6, hh); x.beginPath(); x.arc(cx, h - hh - 4, 4, 0, 7); x.fill(); }
    });
  }
  R('jinyeoljang-half', {
    name: '벽을 반 두른 진열장(입상·좌상 수백 개)', room: '8 삼청동 미술품 수집실', kind: 'wall', size: [3.6, 2.04, 0.46],
    desc: '원작 7장 「벽을 반 둘러싼 진열장에 크고 작은 입상·좌상 수백 개, 싯누런 구리손」. 호두나무 유리문 진열장 한 칸(길이 3.6m, 높이 2.0m) 네 단, 뒤판까지 빼곡한 작은 금동·청동·석고·목조 소상(뒤쪽 줄은 그린 면), 셋째 단에 커다란 「싯누런 구리손」. 두 칸을 동벽과 북벽에 잇대어 「반 두른」 모양을 만든다. 상태: o.open 이면 가운데 유리문 하나가 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 3.6, D = 0.44, H = 2.0, f = C.walnut;
      add(g, B(W, 0.3, D, C.walnutD, 0, 0.15, D / 2), B(W, H - 0.3, 0.02, 0x2a2622, 0, 0.3 + (H - 0.3) / 2, 0.01), B(W + 0.04, 0.06, D + 0.04, f, 0, H + 0.0, D / 2));
      for (let i = 0; i <= 4; i++) g.add(B(0.05, H - 0.3, D, f, -W / 2 + 0.025 + i * (W - 0.05) / 4, 0.3 + (H - 0.3) / 2, D / 2));
      const ys = [0.32, 0.72, 1.12, 1.52];
      ys.forEach((y, si) => {
        g.add(B(W - 0.04, 0.025, D - 0.04, f, 0, y, D / 2));
        g.add(vsheet(W - 0.06, 0.34, figuresTex(), 0, y + 0.19, 0.025));
        const r = rng(40 + si);
        for (let i = 0; i < 12; i++) { const x = -W / 2 + 0.15 + i * 0.29 + r() * 0.05, hh = 0.1 + r() * 0.2, c = [C.gilt, C.bronze, C.cast, 0x6a5038][Math.floor(r() * 4)]; add(g, Y(0.025, 0.03, hh, c, x, y + 0.012 + hh / 2, 0.22 + r() * 0.1, { seg: 8, t: 0.002 }), ball(0.022, c, x, y + 0.012 + hh + 0.02, 0.22 + r() * 0.1)); }
      });
      const hand = new THREE.Group(), cp = 0xa88a3e;
      add(hand, S(0.12, 0.04, 0.14, cp, 0, 0.02, 0, { t: 0.002 }), Y(0.045, 0.05, 0.12, cp, 0, 0.04, 0.12, { rx: HP, seg: 10 }));
      [-0.045, -0.015, 0.015, 0.045].forEach((fx, i) => hand.add(Y(0.013, 0.014, 0.11 - Math.abs(i - 1.5) * 0.015, cp, fx, 0.03, -0.12, { rx: HP, seg: 8, t: 0.001 })));
      hand.add(Y(0.015, 0.016, 0.08, cp, 0.075, 0.03, -0.02, { rx: HP, rz: 0.8, seg: 8, t: 0.001 }));
      hand.position.set(0.6, 1.137, 0.25); hand.rotation.y = 0.4; g.add(hand);
      for (let i = 0; i < 4; i++) { const cx = -W / 2 + (W / 4) * (i + 0.5), dr = grp(glass(W / 4 - 0.08, H - 0.36, 0.004, 0, 0, 0), B(W / 4 - 0.06, 0.03, 0.02, f, 0, (H - 0.36) / 2, 0), B(W / 4 - 0.06, 0.03, 0.02, f, 0, -(H - 0.36) / 2, 0)); dr.position.set(cx, 0.3 + (H - 0.3) / 2, D - 0.01); if (o.open && i === 1) { dr.position.x -= 0.35; dr.position.z += 0.3; dr.rotation.y = 1.2; } g.add(dr); }
      return g;
    },
  });
  R('maedeup-neolpan', {
    name: '옹이 구멍 난 바닥 널판과 먼지 자국', room: '8 삼청동 미술품 수집실', kind: 'floor', size: [1.8, 0.03, 1.8],
    desc: '원작 7장 「바닥에 "십전짜리만한 구멍" = 박혔던 옹이(매듭, 節)가 빠진 자리, 아래층 침실이 환히 보임」, 「두 달 청소 안 해 희끄무레한 먼지 → 구멍을 중심으로 무언가 기어다닌 흔적, 발자국 형태 없음」. 23장: 은몽이 열쇠를 훔쳐 들어와 꾸민 연출. 옹이 많은 소나무 널판 여섯 장(1.8m 구간), 가운데 지름 22mm 구멍(10전 백동화 크기), 먼지 막. 상태: o.trace=false 면 먼지만 고르게(흔적 전), o.plug 이면 빠진 옹이 마개를 구멍에 도로 끼운다(기본: 구멍 옆에 놓임).',
    build: (o = {}) => {
      const g = new THREE.Group();
      const boards = TX('neol', 256, 256, (x, w, h) => { const r = rng(14); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#b08a5c' : '#a8845a'; x.fillRect(0, i * h / 6, w, h / 6); x.fillStyle = 'rgba(40,24,10,.5)'; x.fillRect(0, i * h / 6, w, 2); x.strokeStyle = 'rgba(90,60,30,.4)'; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(0, i * h / 6 + 8 + k * 9); x.bezierCurveTo(w * 0.3, i * h / 6 + 4 + k * 9, w * 0.6, i * h / 6 + 14 + k * 9, w, i * h / 6 + 8 + k * 9); x.stroke(); } for (let k = 0; k < 2; k++) { x.fillStyle = 'rgba(80,46,20,.7)'; x.beginPath(); x.ellipse(r() * w, i * h / 6 + 21, 6, 4, 0, 0, 7); x.fill(); } } });
      add(g, B(1.8, 0.025, 1.8, C.pinewood, 0, 0.0125, 0, { t: 0.004, edges: false }), flat(1.8, 1.8, boards, 0, 0.0255, 0));
      const dust = TX('dust-' + (o.trace === false ? 0 : 1), 256, 256, (x, w, h) => {
        x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(200,192,176,.55)'; x.fillRect(0, 0, w, h);
        if (o.trace !== false) { x.globalCompositeOperation = 'destination-out'; const r = rng(3); for (let i = 0; i < 16; i++) { const a = r() * 7, d = 10 + r() * 70; x.fillStyle = `rgba(0,0,0,${0.5 + r() * 0.4})`; x.beginPath(); x.ellipse(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 14 + r() * 20, 5 + r() * 6, a, 0, 7); x.fill(); } x.beginPath(); x.ellipse(w / 2 + 50, h / 2 + 10, 60, 18, 0.3, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over'; }
      });
      g.add(flat(1.8, 1.8, dust, 0, 0.027, 0, { mat: undefined }));
      g.children[g.children.length - 1].material = new THREE.MeshToonMaterial({ map: dust, transparent: true, depthWrite: false });
      g.add(M(new THREE.CircleGeometry(0.011, 14), DARK, 0, 0.0275, 0, { rx: -HP, ink: false }));
      if (o.plug) g.add(sY(0.011, 0.011, 0.025, 0x6a4420, 0, 0.0135, 0, { seg: 12 }));
      else g.add(sY(0.011, 0.012, 0.025, 0x6a4420, 0.07, 0.0255 + 0.006, 0.03, { rz: HP, seg: 12 }));
      return at(g, 0, 0.03, 0);
    },
  });
  R('sujipsil-yeolsoe', {
    name: '미술품 수집실 열쇠(단 하나)', room: '8 삼청동 미술품 수집실', kind: 'hand', size: [0.115, 0.008, 0.036],
    desc: '원작 9장 「평소 자물쇠 잠금, 지난번 일 이후 백영호가 열쇠 직접 소지(열쇠 단 1개, 출입자는 아버지 혼자). 남수가 아버지 포켓에서 열쇠 꺼내 올라감」, 23장 은몽이 이 열쇠를 훔쳤다. 1930년대 판문용 놋쇠 막대 열쇠: 둥근 고리, 긴 대, 홈 판 이빨. 손때로 고리가 밝다.',
    build: () => grp(tor(0.016, 0.004, C.brass, -0.04, 0.004, 0, { rx: HP, t: 0.001 }), rod([-0.024, 0.004, 0], [0.052, 0.004, 0], 0.0035, C.brassD), S(0.014, 0.004, 0.018, C.brassD, 0.044, 0.004, 0.009, { t: 0.0008 }), S(0.004, 0.004, 0.006, C.brassD, 0.04, 0.004, 0.02, { t: 0.0005 })),
  });
  R('hobak-locket', {
    name: '호박 로켓트', room: '8 삼청동 미술품 수집실', kind: 'hand', size: [0.1, 0.015, 0.07],
    desc: '원작 9장 「문학수가 불상 뒤에서 발견. 뚜껑 안에 사진: 스물이 될락말락, 갸름한 얼굴, 머리를 길게 땋아 늘인 처녀」, 23장 「은몽이 다년간 지니던 것」 — 은몽의 「치명적 실수」. 금테 두른 타원 호박 로켓과 가는 금 사슬, 안쪽 타원 사진(사진 1, 엄여분). 상태: o.open 이면 뚜껑이 열려 사진이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), amber = T.mat(0xc07a24, { transparent: true, opacity: 0.88 });
      add(g, M(new THREE.CylinderGeometry(0.019, 0.019, 0.006, 22), amber, 0, 0.003, 0, { s: [1, 1, 1.3], t: 0.001 }), tor(0.019, 0.0012, C.gold, 0, 0.006, 0, { rx: HP, s: [1, 1.3, 1], t: 0.0004 }));
      const lid = grp(M(new THREE.CylinderGeometry(0.019, 0.019, 0.004, 22), amber, 0, 0.002, -0.0247, { s: [1, 1, 1.3], t: 0.001 }));
      lid.position.set(0, 0.006, 0.0247);
      if (o.open) { lid.rotation.x = -2.8; lid.position.z = 0.0247; g.add(flat(0.03, 0.04, photoTex('locket', { oval: true, fade: 0.3 }), 0, 0.0063, 0)); }
      g.add(lid);
      for (let i = 0; i < 10; i++) g.add(tor(0.0025, 0.0006, C.gold, 0.022 + i * 0.005, 0.001, -0.02 - Math.sin(i * 0.7) * 0.01, { ry: i % 2 ? HP : 0, t: 0.0002 }));
      g.add(tor(0.003, 0.0008, C.gold, 0, 0.004, -0.03, { t: 0.0002 }));
      return g;
    },
  });
  R('gwaneum-pyeonji', {
    name: '관음보살 손바닥 위의 붉은 편지', room: '8 삼청동 미술품 수집실', kind: 'hand', size: [0.34, 0.006, 0.28],
    desc: '원작 9장 편지: 「나는 너의 남편 백영호씨를 죽였노라 … 나의 하고자 하는 일을 방해한 벌」, 「십 삼년 동안」, 복수 방법 변경(은몽이 사랑하는 존재를 한 사람씩 죽이고 마지막에 은몽을), 「백남수, 백정란, 그리고 너의 애인 김수일……또 없는가? 또 없는가?」, 서명 「해 월」. 인용 사이 문장은 요지를 옮긴 재구성. 상태: o.open=false 면 봉투만.',
    build: (o = {}) => letterSet(envTex('gwaneum', { red: true, stamp: false, seed: 53 }), [letterTex('gwaneum', '나는 너의 남편 백영호씨를 죽였노라. 나의 하고자 하는 일을 방해한 벌이다. 십 삼년 동안 나는 너 하나만을 노려 왔다. 이제부터 나는 방법을 바꾸리라. 너를 귀여워하는 사람, 네가 사랑하는 사람을 하나씩 하나씩 죽이고 맨 마지막에 너를 죽이리라. 백남수, 백정란, 그리고 너의 애인 김수일……또 없는가? 또 없는가?\n\n해 월', { red: true, seed: 24 })], Object.assign({ red: true }, o)),
  });
  R('myeonghampan-sajin', {
    name: '명함판 처녀 사진', room: '8 삼청동(이층 응접실, 남수의 포켓)', kind: 'hand', size: [0.066, 0.0025, 0.104],
    desc: '원작 12장 남수가 수첩에서 꺼낸 명함판 사진: 「머리 길게 땋아 늘인 시골처녀 상반신, 갸름한 얼굴, 긴 눈썹, 부옇게 퇴색」, 유불란 「적어도 이십년 전, 아니 근 삼십년 전에 찍은 사진」. 14장: 원소유자는 백영호, 19장: 문호 책상 서랍에서 없어졌던 평양서 찍은 여분 사진(사진 2). 두꺼운 대지 아래 사진관 금박 글자 「平壤 ××寫眞館」은 고증 추정.',
    build: () => {
      const mount = TX('mount', 132, 208, (x, w, h) => { x.fillStyle = '#5a4a3a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a3843f'; x.lineWidth = 1.5; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = '#b8984a'; x.font = `11px ${MJ}`; x.textAlign = 'center'; x.fillText('평양 ××사진관', w / 2, h - 14); });
      return grp(S(0.066, 0.002, 0.104, 0x5a4a3a, 0, 0.001, 0, { t: 0.0008 }), flat(0.065, 0.103, mount, 0, 0.0021, 0), flat(0.054, 0.076, photoTex('meishi', { fade: 0.9 }), 0, 0.0023, -0.008));
    },
  });
  R('namsu-sucheop', {
    name: '남수의 수첩(‘부부암의 비밀’)', room: '8 삼청동(이층 응접실, 남수의 포켓)', kind: 'hand', size: [0.2, 0.012, 0.13],
    desc: '원작 13장 「처녀 사진 끼운 수첩 페이지에 남수 글씨로 "부부암(夫婦岩)의 비밀"이 여기저기 너저분하게 가득」 — 유불란이 사진과 함께 자기 포켓에 넣었다. 검은 가죽 수첩을 펼친 면, 연필로 휘갈긴 같은 글귀와 물음표, 사진을 끼웠던 모서리 홈. 핏자국은 표현하지 않는다.',
    build: () => {
      const pg = TX('sucheop', 400, 260, (x, w, h) => { agePaper(x, w, h, '#efe8d8', 15, 4); x.fillStyle = 'rgba(40,30,20,.25)'; x.fillRect(w / 2 - 2, 0, 4, h); const r = rng(6); x.fillStyle = '#3a3a40'; [[20, 30, -0.1], [210, 60, 0.15], [40, 120, 0.05], [230, 160, -0.2], [60, 210, 0.1], [180, 230, 0]].forEach(([px, py, a], i) => { x.save(); x.translate(px, py); x.rotate(a); x.font = `${i === 0 ? 'bold ' : ''}${17 + r() * 5}px ${MJ}`; x.fillText(i === 0 ? '부부암의 비밀' : '부부암의 비밀' + (i % 2 ? '?' : ''), 0, 0); x.restore(); }); x.strokeStyle = '#3a3a40'; x.beginPath(); x.moveTo(300, 100); x.lineTo(380, 90); x.stroke(); x.strokeRect(310, 20, 70, 50); });
      return grp(S(0.2, 0.006, 0.13, C.leatherK, 0, 0.003, 0, { t: 0.001 }), S(0.19, 0.005, 0.12, 0xefe8d8, 0, 0.0085, 0, { t: 0.0006 }), flat(0.188, 0.118, pg, 0, 0.0111, 0));
    },
  });

  // ======================================================================
  // 9. 삼청동 정원 — 은행나무와 '풀' — 6·9·14장
  // ======================================================================
  R('eunhaeng-namu', {
    name: '은행나무', room: '9 삼청동 정원', kind: 'floor', size: [6.9, 11.0, 6.6],
    desc: '원작 14장 「화단 옆 정란과 문학수 → 은행나무 밑 벤치」, 「무성한 은행잎 사이로 범나비처럼 팔락팔락 떨어지는 주홍 봉투 → 잔디 위」, 「은행나무 가지 사이 들창 = 은몽 침실 바로 윗층 미술품 수집실」. 초여름의 짙은 초록 은행나무(높이 11m), 굵은 줄기와 위로 뻗은 가지, 2층 높이(4.5~6m)의 가지 하나가 집 쪽(−z)으로 뻗는다. 상태: o.envelope 이면 잎 사이로 떨어지는 붉은 봉투(높이 3.5m).',
    build: (o = {}) => {
      // 초여름의 짙은 초록 은행나무: 곧은 줄기, 위로 뻗는 가지, 가지 끝의 잎 뭉치(공용 나무 만들기)
      const g = G.Toon.tree({ species: 'ginkgo', height: 11.0, width: 6.9, depth: 6.6, seed: o.seed || 14, leaves: ['#4f7a34', '#5c8a3c', '#456e2e', '#3c6128'], bark: '#5a4c40' });
      if (o.envelope) {
        const env = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.003, 0.22), G.Toon.mat(0xb0322a));
        env.position.set(0.6, 3.5, 1.4); env.rotation.set(0.7, 0, 0.4); g.add(G.Toon.ink(env, 0.001, false));
      }
      return g;
    },
  });
  R('eunhaeng-bench', {
    name: '은행나무 밑 벤치', room: '9 삼청동 정원', kind: 'floor', size: [1.5, 0.84, 0.62],
    desc: '원작 14장 「은행나무 밑 벤치」(정란과 문학수, 공동전선 협의). 무쇠 주물 다리(덩굴 무늬 판)와 니스칠 나무 살 다섯(앉는 판 셋, 등 둘)의 정원 벤치. 고증 추정(모양).',
    build: () => {
      const g = new THREE.Group();
      [-0.68, 0.68].forEach((x) => { const s = slab([[-0.28, 0], [-0.2, 0], [-0.18, 0.4], [0.2, 0.4], [0.24, 0], [0.3, 0], [0.24, 0.46], [-0.24, 0.84], [-0.3, 0.84], [-0.22, 0.46]], 0.04, C.iron, x, 0, 0, { ry: HP, t: 0.003 }); g.add(s); });
      for (let i = 0; i < 3; i++) g.add(B(1.5, 0.03, 0.1, C.oak, 0, 0.44, -0.15 + i * 0.13, { t: 0.003 }));
      for (let i = 0; i < 2; i++) g.add(B(1.5, 0.09, 0.025, C.oak, 0, 0.6 + i * 0.13, -0.2 - i * 0.04, { rx: -0.25, t: 0.003 }));
      return g;
    },
  });
  R('eunhaengip-hyeopbak', {
    name: '은행잎 사이로 떨어진 붉은 봉투', room: '9 삼청동 정원', kind: 'hand', size: [0.34, 0.01, 0.28],
    desc: '원작 14장 「무성한 은행잎 사이로 범나비처럼 팔락팔락 떨어지는 주홍 봉투 → 잔디 위」. 편지(유불란·오상억에게): 「너와 은몽의 관계보다도 오상억과 은몽의 관계가 열 배나 스무 배나 더 깊어 졌다」, 「나의 계획은 기계처럼 정확하게 일보일보」, 「나는 항상 너희들과 같이 있다!」, 서명 「해 월」. 봉투에 초여름 은행잎 한 장이 붙었다. 수신 표기 「유불란·오상억 앞」과 인용 사이 문장은 재구성. 상태: o.open=false 면 봉투만.',
    build: (o = {}) => {
      const g = letterSet(envTex('eunhaeng', { red: true, stamp: false, name: '유불란·오상억 앞', seed: 54 }), [letterTex('eunhaeng', '손을 떼라. 너와 은몽의 관계보다도 오상억과 은몽의 관계가 열 배나 스무 배나 더 깊어 졌다. 나의 계획은 기계처럼 정확하게 일보일보 진행되고 있다. 나는 항상 너희들과 같이 있다!\n\n해 월', { red: true, seed: 25 })], Object.assign({ red: true }, o));
      const leaf = [[0, 0]]; for (let i = 0; i <= 10; i++) { const a = -0.9 + i * 0.18; leaf.push([Math.sin(a) * 0.04, 0.012 + Math.cos(a) * 0.035 - (i === 5 ? 0.012 : 0)]); }
      add(g, slab(leaf, 0.0015, C.ginkgo, -0.12, 0.006, 0.03, { rx: -HP, t: 0.0006 }), rod([-0.12, 0.006, 0.03], [-0.12, 0.006, 0.06], 0.0012, 0x7a8a3a));
      return g;
    },
  });
  R('pool-mot', {
    name: '삼청동 \'풀\'(이끼 낀 푸른 못) 가장자리', room: '9 삼청동 정원(담 밖)', kind: 'floor', size: [6.49, 1.08, 4.31],
    desc: '원작 9장 「컴컴한 삼청동 "풀"(연못) 옆, 드문드문 전등」, 정대호 회견 「삼청동 "풀" 위에 암록색 도영(倒影)을 그리며 솟은 3층 양옥」, 14장 「풀(이끼 낀 푸른 못) 가에서 조약돌 걷어차며」, 6장 「저편 "풀"에 접한 담장 밑」 그림자. 자연석으로 두른 못 한쪽(6×4m 구간), 이끼 낀 검푸른 물, 갈대와 연잎, 물가 조약돌. 모양은 고증 추정.',
    build: () => {
      const g = new THREE.Group();
      const wt = TX('pondwater', 256, 192, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a3f36'); gr.addColorStop(1, '#3e5a4e'); x.fillStyle = gr; x.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(110,140,70,${0.15 + r() * 0.25})`; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 16, 3 + r() * 6, r(), 0, 7); x.fill(); } });
      add(g, B(6.0, 0.1, 4.0, C.soil, 0, 0.05, 0, { t: 0.006 }), flat(5.6, 3.4, wt, 0, 0.12, 0.1));
      const r = rng(31);
      for (let i = 0; i < 18; i++) { const t = i / 18, onEdge = i < 9; const x = onEdge ? -2.8 + t * 2 * 5.6 : (i % 2 ? -2.85 : 2.85), z = onEdge ? -1.85 + (r() - 0.5) * 0.2 : -1.6 + (i - 9) * 0.38; g.add(rock(0.22 + r() * 0.18, i % 3 ? C.rock : 0x6a7a5a, x, 0.05, z, { seed: 100 + i, sy: 0.7 })); }
      for (let i = 0; i < 10; i++) g.add(rod([2.4 + (r() - 0.5) * 0.4, 0.1, 1.2 + (r() - 0.5) * 0.6], [2.4 + (r() - 0.5) * 0.6, 0.7 + r() * 0.4, 1.2 + (r() - 0.5) * 0.6], 0.008, 0x7a8a4a));
      for (let i = 0; i < 5; i++) g.add(M(new THREE.CircleGeometry(0.14, 12, 0.3, PI * 1.8), T.mat(0x4a7a3a), -1.5 + i * 0.6, 0.125, 0.6 + (i % 2) * 0.5, { rx: -HP, ink: false }));
      for (let i = 0; i < 12; i++) g.add(ball(0.03 + r() * 0.02, 0xb0aa9c, (r() - 0.5) * 5.6, 0.12, 1.85 + r() * 0.1));
      return g;
    },
  });
  function newsTex(k, heads, o = {}) {
    return TX('news-' + k, 420, 600, (x, w, h) => {
      agePaper(x, w, h, '#ddd5c2', o.seed || 7, 6, '110,90,50');
      x.fillStyle = '#1d1a17'; x.fillRect(w - 96, 10, 86, 150);
      vwrite(x, [o.title || '××일보'], { right: w - 53, top: 18, size: 30, lh: 1.05, color: '#ddd5c2', weight: 'bold' });
      if (o.extra) { x.strokeStyle = '#1d1a17'; x.lineWidth = 3; x.strokeRect(w - 96, 168, 86, 70); vwrite(x, [o.extra], { right: w - 53, top: 176, size: 22, lh: 1.1, weight: 'bold' }); }
      let cx = w - 130;
      heads.forEach(([t, s], i) => { vwrite(x, wrapV(t, Math.floor((h - 40) / (s * 1.1))), { right: cx, top: 20, size: s, lh: 1.08, step: s * 1.25, weight: 'bold', font: GT }); cx -= s * 1.3 * Math.ceil(Array.from(t).length / Math.floor((h - 40) / (s * 1.1))) + 8; });
      for (; cx > 14; cx -= 14) scribV(x, cx, 24, h - 50, cx, 'rgba(30,26,22,.55)', 1);
    });
  }
  R('hoeoe', {
    name: '호외', room: '9 삼청동 정원 / 16 명수대 응접실', kind: 'hand', size: [0.3, 0.002, 0.42],
    desc: '원작 9장 「방울 소리 울리는 호외」: 「홍의의 복수귀는 드디어 백영호씨를 죽였다」, 「복수귀의 눈초리! 난무하는 복수귀의 칼날!」, 「악마의 명령서, 붉은 봉투는 또 무엇을 말하는가?」, 「미술품 수집실에서 얻은 이상한 로켓트!」. 26장 제1·2·3 호외: 「공작부인 주은몽의 살해!」, 「해월의 최후의 발악!」, 「폭로된 해월의 정체!」, 「살인귀 의학박사 문학수!」. 신문 이름은 원문대로 「××일보」, 판형·배치는 고증 추정. 상태: o.ho=9(기본) | 26.',
    build: (o = {}) => {
      const heads = o.ho === 26 ? [['공작부인 주은몽의 살해!', 34], ['해월의 최후의 발악!', 30], ['폭로된 해월의 정체!', 26], ['살인귀 의학박사 문학수!', 22]] : [['홍의의 복수귀는 드디어 백영호씨를 죽였다', 30], ['복수귀의 눈초리! 난무하는 복수귀의 칼날!', 22], ['악마의 명령서, 붉은 봉투는 또 무엇을 말하는가?', 18], ['미술품 수집실에서 얻은 이상한 로켓트!', 18]];
      return grp(S(0.3, 0.0012, 0.42, C.news, 0, 0.0006, 0, { t: 0.0006 }), flat(0.298, 0.418, newsTex('hoeoe' + (o.ho || 9), heads, { extra: o.ho === 26 ? '제삼호외' : '호외', seed: o.ho || 9 }), 0, 0.0013, 0));
    },
  });

  // ======================================================================
  // 10. 관철동 오상억 사무소 응접실 — 5·11장
  // ======================================================================
  R('velvet-uija', {
    name: '심녹색 비로─드 등받이 의자', room: '10 관철동 오상억 사무소 응접실', kind: 'floor', size: [0.5, 1.02, 0.52],
    desc: '원작 11장 「의자 등받이는 "심노색 비로─드"」, 「은몽이 앉았던 의자 등받이 벨벳에 조그만 단도와 함께 주홍 봉투가 박혀 있음」 — 바람도 없이 커튼이 흔들리고 유불란이 창밖으로 뛰어나간 사이. 마호가니 틀 의자, 짙은 녹색 우단 앉는 판과 등판, 놋쇠 징. 상태: o.letter 이면 등판 뒤쪽(들창 쪽, −z)에 단도와 주홍 봉투가 꽂혀 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.mahog;
      add(g, B(0.48, 0.05, 0.46, f, 0, 0.44, 0.02), B(0.44, 0.07, 0.42, C.velvetG, 0, 0.5, 0.03, { t: 0.004 }));
      [-1, 1].forEach((s) => add(g, lathe([[0.022, 0], [0.026, 0.1], [0.018, 0.3], [0.024, 0.42], [0, 0.42]], f, s * 0.2, 0, 0.22, { seg: 10 }), B(0.04, 1.0, 0.04, f, s * 0.21, 0.5, -0.2)));
      add(g, B(0.46, 0.06, 0.05, f, 0, 0.98, -0.2), B(0.38, 0.4, 0.04, C.velvetG, 0, 0.74, -0.2, { t: 0.004 }));
      for (let i = 0; i < 7; i++) g.add(ball(0.007, C.brass, -0.18 + i * 0.06, 0.53, -0.178));
      if (o.letter) {
        add(g, S(0.1, 0.22, 0.002, C.bloodP, 0.02, 0.74, -0.224, { rz: 0.1, t: 0.001 }), Y(0.008, 0.008, 0.08, 0x2a1e18, 0.02, 0.8, -0.27, { rx: HP, seg: 10 }), S(0.012, 0.04, 0.012, C.brassD, 0.02, 0.8, -0.232, { t: 0.001 }));
      }
      return g;
    },
  });
  R('uija-hyeopbak', {
    name: '의자에 꽂힌 붉은 편지', room: '10 관철동 오상억 사무소 응접실', kind: 'hand', size: [0.34, 0.006, 0.28],
    desc: '원작 11장 편지: 「가장 미워하기 때문에 너를 죽이려고 … 가장 귀애하기 때문에 아직도 죽이지 못하고」, 방금 오상억 품안에서 「피난소」라 한 것을 앎, 「요부! 요부!」, 「제 이차의 참극의 주인공은 누구냐?」, 서명 「복수귀 해월」. 단도 구멍이 봉투를 꿰뚫었다. 인용 사이 문장은 재구성. 원문은 꽂은 사람을 밝히지 않는다. 상태: o.open=false 면 봉투만.',
    build: (o = {}) => {
      const g = letterSet(envTex('uija', { red: true, stamp: false, seed: 55 }), [letterTex('uija', '가장 미워하기 때문에 너를 죽이려고 하면서도 가장 귀애하기 때문에 아직도 죽이지 못하고 있는 나다. 너는 방금 오상억의 품안을 피난소라 하였다. 요부! 요부! 제 이차의 참극의 주인공은 누구냐?\n\n복수귀 해월', { red: true, seed: 26 })], Object.assign({ red: true }, o));
      g.add(M(new THREE.CircleGeometry(0.004, 6), DARK, -0.12, 0.0032, -0.07, { rx: -HP, ink: false }));
      return g;
    },
  });

  // ======================================================================
  // 11. 효자동 혜성전문학교 교장실 — 3·12·13장
  // ======================================================================
  R('gyojang-teibeul', {
    name: '교장실 큰 테이블과 서류함', room: '11 혜성전문학교 교장실', kind: 'floor', size: [1.8, 0.95, 0.96],
    desc: '원작 3장 「효자동 혜성전문학교 교장실, 큰 테이블」, 13장 「테이블 위 서류함(書類函) → 테이블 서랍 속 조그만 수금고(手金庫)」. 니스칠 참나무 큰 테이블(앞쪽 +z가 앉는 쪽, 가운데 서랍과 양옆 서랍), 위에 놋쇠 모서리 댄 나무 서류함, 압지대, 잉크 스탠드, 「校長」 명패(고증 추정). 상태: o.open 이면 가운데 서랍이 빠지고 손금고가 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.oak, W = 1.8, D = 0.95, top = 0.76;
      add(g, B(W, 0.05, D, f, 0, top - 0.025, 0), B(W - 0.1, 0.12, D - 0.1, C.oakD, 0, top - 0.11, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(lathe([[0.04, 0], [0.035, 0.05], [0.045, 0.2], [0.035, 0.5], [0.045, top - 0.17], [0, top - 0.17]], C.oakD, sx * (W / 2 - 0.08), 0, sz * (D / 2 - 0.08), { seg: 12 }))));
      [-0.55, 0.55].forEach((x) => add(g, S(0.4, 0.09, 0.01, f, x, top - 0.11, D / 2 - 0.045), ball(0.012, C.brass, x, top - 0.11, D / 2 - 0.035)));
      const dr = grp(B(0.6, 0.09, D - 0.14, f, 0, 0, 0), ball(0.012, C.brass, 0, 0, (D - 0.14) / 2 + 0.01), S(0.03, 0.04, 0.006, C.brass, 0.08, 0, (D - 0.14) / 2 + 0.003));
      dr.position.set(0, top - 0.11, o.open ? 0.4 : 0.02); g.add(dr);
      if (o.open) add(g, B(0.25, 0.1, 0.17, 0x2f4a3a, 0, top - 0.06, 0.5, { t: 0.003 }), S(0.1, 0.012, 0.012, C.gold, 0, top - 0.05, 0.586, { t: 0.001 }));
      add(g, B(0.5, 0.2, 0.32, 0x6a4a2c, -0.45, top + 0.1, -0.22), S(0.5, 0.012, 0.32, C.brassD, -0.45, top + 0.2, -0.22, { t: 0.001 }), S(0.1, 0.03, 0.01, C.brass, -0.45, top + 0.14, -0.06));
      add(g, S(0.6, 0.008, 0.4, 0x3a5a3e, 0.15, top + 0.004, 0.12, { t: 0.001 }), B(0.24, 0.03, 0.12, C.brassD, 0.55, top + 0.015, -0.3), Y(0.022, 0.022, 0.04, 0x2a3a6a, 0.5, top + 0.05, -0.3, { seg: 10 }));
      g.add(B(0.24, 0.07, 0.05, C.walnutD, 0.15, top + 0.035, -0.38)); g.add(vsheet(0.2, 0.05, TX('gyojang', 160, 40, (x, w, h) => { x.fillStyle = '#3f2a1c'; x.fillRect(0, 0, w, h); x.fillStyle = '#d6b45a'; x.font = `bold 26px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('교 장', w / 2, h / 2); }), 0.15, top + 0.04, -0.354));
      return at(g, 0.15, top + 0.01, 0.12);
    },
  });
  R('songeumgo', {
    name: '수금고', room: '11 혜성전문학교 교장실', kind: 'hand', size: [0.26, 0.13, 0.18],
    desc: '원작 13장 「테이블 서랍 속 조그만 수금고 → 편지 뭉치 중 필적 같은 영문 편지 2통」. 짙은 녹색 칠에 금줄을 넣은 무쇠 손금고(들손, 놋쇠 열쇠 구멍판). 상태: o.open 이면 뚜껑이 열려 끈으로 묶은 편지 뭉치가 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.25, h = 0.1, d = 0.17, c = 0x2f4a3a;
      add(g, S(w, h, d, c, 0, h / 2, 0), S(w + 0.002, 0.004, d + 0.002, C.gold, 0, h - 0.012, 0, { ink: false }), S(0.03, 0.04, 0.004, C.brass, 0, h * 0.6, d / 2 + 0.002));
      const lid = grp(S(w, 0.02, d, c, 0, 0.01, d / 2), rod([-0.05, 0.03, d / 2], [0.05, 0.03, d / 2], 0.004, C.brassD), rod([-0.05, 0.02, d / 2], [-0.05, 0.03, d / 2], 0.004, C.brassD), rod([0.05, 0.02, d / 2], [0.05, 0.03, d / 2], 0.004, C.brassD));
      lid.position.set(0, h, -d / 2); if (o.open) lid.rotation.x = -1.7; g.add(lid);
      if (o.open) for (let i = 0; i < 4; i++) g.add(S(0.21, 0.012, 0.11, i % 2 ? 0xe6dcc4 : 0xf0ead8, 0, h - 0.04 + i * 0.012, 0, { ry: (i - 1.5) * 0.06, t: 0.0008 }));
      return g;
    },
  });
  R('yeongmun-pyeonji', {
    name: '윌리엄 앤더슨의 영문 편지 2통', room: '11 혜성전문학교 교장실', kind: 'hand', size: [0.48, 0.006, 0.36],
    desc: '원작 13장 「같은 필적의 영문 편지 2통」, 유불란의 수첩 기록 「▲ 월리엄·엔더─슨 ▲ 샌프란시스코·해안통(海岸通) 삼백 오십 칠 번지」, 내용: 혜성전문학교를 구하려 약 50만원 돌려 달라는 황세민의 청탁을 완곡하고 친절하게 거절. 미국 우표·샌프란시스코 소인의 봉투 둘과 펜글씨 편지(본문은 읽을 수 없는 필기체, 머리글 「Rev. William Anderson」·「357 The Embarcadero」 — 「해안통」을 옮긴 영문 표기는 고증 추정). 상태: o.open=false 면 봉투만 겹쳐 둔다.',
    build: (o = {}) => {
      const env = (k) => TX('usenv-' + k, 380, 200, (x, w, h) => { agePaper(x, w, h, '#ece6d6', 40 + k, 3); x.fillStyle = '#7a3a3a'; x.fillRect(w - 52, 10, 40, 46); x.fillStyle = '#efe6ee'; x.font = `9px ${MJ}`; x.textAlign = 'center'; x.fillText('U.S.', w - 32, 24); x.fillText('5 CENTS', w - 32, 48); x.strokeStyle = 'rgba(30,26,52,.7)'; x.lineWidth = 1.5; x.beginPath(); x.arc(w - 92, 40, 24, 0, 7); x.stroke(); for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(w - 60, 26 + i * 7); x.lineTo(w - 4, 26 + i * 7); x.stroke(); } x.fillStyle = 'rgba(30,26,52,.75)'; x.font = `9px ${MJ}`; x.fillText('SAN FRANCISCO', w - 92, 36); x.fillText('CALIF.', w - 92, 48); hwrite(x, ['Mr. S. M. Whang', 'Hyesung College', 'Seoul,  Korea'], { left: 120, top: 100, size: 17, hand: true, font: '"Times New Roman",serif', color: '#1a2a5a' }); hwrite(x, ['Rev. W. Anderson, 357 The Embarcadero, S.F.'], { left: 12, top: 18, size: 10, font: '"Times New Roman",serif' }); });
      const letter = TX('usletter', 300, 400, (x, w, h) => { agePaper(x, w, h, '#f2eee2', 44, 3); x.fillStyle = '#2a2622'; x.font = `bold 15px "Times New Roman",serif`; x.textAlign = 'center'; x.fillText('Rev. WILLIAM ANDERSON', w / 2, 30); x.font = `11px "Times New Roman",serif`; x.fillText('357 THE EMBARCADERO · SAN FRANCISCO', w / 2, 46); hwrite(x, ['My dear friend,'], { left: 24, top: 84, size: 15, hand: true, font: '"Times New Roman",serif', color: '#1a2a5a' }); for (let y = 110; y < h - 70; y += 18) scribH(x, 30 + (y === 110 ? 30 : 0), y, w - 70, y, 'rgba(26,42,90,.75)'); hwrite(x, ['W. Anderson'], { left: w - 120, top: h - 40, size: 16, hand: true, font: '"Times New Roman",serif', color: '#1a2a5a' }); });
      const g = new THREE.Group();
      add(g, S(0.24, 0.002, 0.125, 0xece6d6, -0.1, 0.001, -0.1, { ry: 0.1, t: 0.0008 }), flat(0.238, 0.123, env(1), -0.1, 0.0022, -0.1, { rz: -0.1 }), S(0.24, 0.002, 0.125, 0xece6d6, -0.08, 0.0032, -0.04, { ry: -0.05, t: 0.0008 }), flat(0.238, 0.123, env(2), -0.08, 0.0043, -0.04, { rz: 0.05 }));
      if (o.open !== false) add(g, S(0.2, 0.0012, 0.27, 0xf2eee2, 0.13, 0.005, 0.03, { ry: -0.08, t: 0.0006 }), flat(0.198, 0.268, letter, 0.13, 0.0058, 0.03, { rz: 0.08 }));
      return g;
    },
  });
  R('hoejung-sigye', {
    name: '황세민의 회중시계', room: '11 교장실 / 12 청운동 서재 (12장 M백화점 식당)', kind: 'hand', size: [0.13, 0.016, 0.07],
    desc: '원작 12장 「황교장이 런치 그릇 앞에 놓고 들여다보는 커다란 회중시계 뒷뚜껑 안에 같은 처녀 사진」, 15장 「회중시계 뒷뚜껑을 손톱으로 열어 처녀 사진」(사진 3, 엄여분). 니켈 케이스의 커다란 회중시계(지름 55mm), 용두, 사슬과 고리. 상태: o.open 이면 뒷뚜껑이 열려 타원 사진이 보인다, o.time=[시,분](기본 [12,10]).',
    build: (o = {}) => {
      const g = new THREE.Group(), [h, m] = o.time || [12, 10], r = 0.0275;
      add(g, sY(r, r, 0.012, C.nickel, 0, 0.006, 0, { seg: 28 }), Y(0.005, 0.005, 0.008, C.nickel, 0, 0.006, -r - 0.004, { rx: HP, seg: 10, t: 0.001 }), tor(0.007, 0.0015, C.nickel, 0, 0.006, -r - 0.011, { rx: HP, t: 0.0005 }));
      if (o.open) { g.add(M(new THREE.CircleGeometry(r * 0.92, 24), new THREE.MeshToonMaterial({ map: photoTex('watch', { oval: true, fade: 0.5 }) }), 0, 0.0122, 0, { rx: -HP, ink: false })); const lid = grp(sY(r, r, 0.003, C.nickel, 0, 0.0015, -r, { seg: 28 })); lid.position.set(0, 0.012, r); lid.rotation.x = -2.6; g.add(lid); }
      else g.add(M(new THREE.CircleGeometry(r * 0.88, 24), new THREE.MeshToonMaterial({ map: clockTex(h, m) }), 0, 0.0122, 0, { rx: -HP, ink: false }));
      for (let i = 0; i < 12; i++) g.add(tor(0.004, 0.001, C.nickel, 0.012 + i * 0.006, 0.002, -0.03 - Math.sin(i * 0.5) * 0.015, { ry: i % 2 ? HP : 0, rx: HP, t: 0.0003 }));
      return g;
    },
  });

  // ======================================================================
  // 12. 청운동 황세민 서재 — 15·16·24장
  // ======================================================================
  function pistol(o = {}) {
    const g = new THREE.Group(), c = o.color || 0x3a3a3c;
    add(g, S(0.15, 0.03, 0.022, c, 0.0, 0.07, 0, { t: 0.001 }), Y(0.006, 0.006, 0.012, 0x101010, 0.078, 0.072, 0, { rz: HP, seg: 8, t: 0.0005 }));
    add(g, S(0.035, 0.08, 0.026, 0x4a3628, -0.05, 0.03, 0, { rz: -0.25, t: 0.001 }), tor(0.014, 0.0025, c, -0.015, 0.045, 0, { arc: PI, rz: PI, t: 0.0005 }), S(0.004, 0.016, 0.006, c, -0.018, 0.05, 0, { t: 0.0004 }));
    return g;
  }
  R('guseok-chaeksang', {
    name: '구석 책상(맨 밑 서랍)', room: '12 청운동 황세민 서재', kind: 'floor', size: [1.1, 1.1, 0.61],
    desc: '원작 15장 「구석 책상 맨 밑 서랍(열쇠)에서 손수건에 싼 권총」. 오른쪽에 서랍 셋을 둔 편수 호두나무 책상, 위에 책 몇 권과 전기 스탠드. 고증 추정(모양). 상태: o.open 이면 맨 밑 서랍이 빠지고 손수건 뭉치가 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.walnut, W = 1.1, D = 0.6, top = 0.76;
      add(g, B(W, 0.04, D, f, 0, top - 0.02, 0), B(0.42, top - 0.04, D - 0.04, f, W / 2 - 0.21, (top - 0.04) / 2, 0), B(0.04, top - 0.04, D - 0.04, f, -W / 2 + 0.02, (top - 0.04) / 2, 0), B(W - 0.46, 0.04, 0.02, f, -0.2, top - 0.08, -D / 2 + 0.03));
      [0, 1].forEach((i) => add(g, S(0.38, 0.2, 0.01, C.walnutD, W / 2 - 0.21, 0.4 + i * 0.22, D / 2 - 0.015), ball(0.012, C.brass, W / 2 - 0.21, 0.4 + i * 0.22, D / 2 - 0.005)));
      const dr = grp(B(0.38, 0.2, D - 0.06, C.walnutD, 0, 0, 0), ball(0.012, C.brass, 0, 0, (D - 0.06) / 2 + 0.01), S(0.03, 0.04, 0.005, C.brass, 0, 0.06, (D - 0.06) / 2 + 0.003));
      dr.position.set(W / 2 - 0.21, 0.15, o.open ? 0.3 : 0.0); g.add(dr);
      if (o.open) g.add(B(0.2, 0.05, 0.16, 0xf0ece2, W / 2 - 0.21, 0.27, 0.32, { t: 0.002 }));
      for (let i = 0; i < 3; i++) g.add(B(0.16, 0.04, 0.24, [0x5a3a2a, 0x2a3a4a, 0x4a4a2a][i], -0.3, top + 0.02 + i * 0.04, -0.1, { ry: i * 0.1, t: 0.002 }));
      add(g, Y(0.06, 0.07, 0.02, C.brass, 0.35, top + 0.01, -0.18, { seg: 14 }), rod([0.35, top + 0.02, -0.18], [0.35, top + 0.3, -0.18], 0.007, C.brass), lathe([[0.03, 0.1], [0.11, 0.0], [0, 0]], 0x4a6a4a, 0.35, top + 0.24, -0.18, { t: 0.002 }));
      return g;
    },
  });
  R('gwonchong-sonsugeon', {
    name: '손수건에 싼 권총', room: '12 청운동 황세민 서재', kind: 'hand', size: [0.26, 0.06, 0.24],
    desc: '원작 15장 「구석 책상 맨 밑 서랍(열쇠)에서 손수건에 싼 권총 → 벽시계 겨누며 "책칵" → 탄환 장전, 포켓에」, 16장 커튼 사이 주먹이 손목을 쳐서 총알이 머리 위 전등을 맞힘. 흰 무명 손수건 뭉치. 총 모양(1930년대 소형 자동권총)은 고증 추정. 상태: o.unwrap 이면 펼친 손수건 위에 권총이 놓인다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      if (!o.unwrap) { add(g, B(0.2, 0.05, 0.14, 0xf0ece2, 0, 0.025, 0, { t: 0.003, ry: 0.2 }), B(0.1, 0.03, 0.08, 0xece6da, 0.06, 0.055, 0.02, { t: 0.002, ry: -0.4 }), B(0.06, 0.02, 0.12, 0xece6da, -0.1, 0.01, 0.06, { ry: 0.8, t: 0.001 })); return g; }
      g.add(S(0.26, 0.002, 0.24, 0xf0ece2, 0, 0.001, 0, { ry: 0.3, t: 0.0008 }));
      const p = pistol(); p.rotation.x = -HP; p.position.set(0, 0.016, 0.03); g.add(p);
      return g;
    },
  });
  R('meori-jeondeung', {
    name: '머리 위 전등(젖빛 유리갓)', room: '12 청운동 황세민 서재', kind: 'floor', size: [0.36, 0.7, 0.36],
    desc: '원작 16장 「커튼 사이로 양복 입은 사나이 주먹이 손목을 쳐서 총알이 머리 위 전등을 맞힘 → 암흑」. 천장 받침에서 꼰 전선으로 내린 젖빛 유리 사발 갓 전등. 밑면 y=0, 천장 2.9m면 2.2m에 단다. 고증 추정(모양). 상태: o.lit 이면 켜진다, o.broken 이면 갓 아래쪽이 깨져 나가고 전구가 부서져 꺼져 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), lit = o.lit && !o.broken;
      add(g, Y(0.07, 0.05, 0.03, C.porcelain, 0, 0.685, 0, { seg: 14 }), rod([0, 0.67, 0], [0, 0.3, 0], 0.005, 0x3a3228), Y(0.02, 0.025, 0.05, C.brassD, 0, 0.28, 0, { seg: 10 }));
      g.add(lathe(o.broken ? [[0.03, 0.25], [0.1, 0.2], [0.16, 0.12], [0.17, 0.08]] : [[0.03, 0.25], [0.1, 0.2], [0.16, 0.12], [0.18, 0.05], [0.12, 0.0], [0, 0]], 0, 0, 0, 0, { mat: lit ? LIT : T.mat(0xeeeae0, { side: THREE.DoubleSide }), seg: 20, t: 0.002 }));
      if (o.broken) { const r = rng(3); for (let i = 0; i < 6; i++) g.add(S(0.03, 0.002, 0.02, 0xeeeae0, Math.cos(i) * 0.15, 0.06 + r() * 0.03, Math.sin(i) * 0.15, { rz: r(), t: 0.0005 })); }
      else g.add(M(new THREE.SphereGeometry(0.035, 10, 8), lit ? LIT : T.mat(0xe8e2d0), 0, 0.15, 0, { t: 0.002 }));
      return g;
    },
  });
  R('saechorong', {
    name: '추녀 끝 새초롱', room: '12 청운동 황세민 집(서재 창밖 추녀)', kind: 'floor', size: [0.32, 0.6, 0.32],
    desc: '원작 15장 「좁은 정원에 화단, 조그만 연못, 새 조롱(추녀에 새초롱)」, 「뜰에 면한 커튼, 추녀 새초롱」. 대나무 살 둥근 새장, 횃대 위 작은 새 한 마리(동박새 빛), 물·모이 종지, 걸고리. 밑면 y=0, 추녀 아래 1.9m에 단다. 고증 추정(모양).',
    build: () => {
      const g = new THREE.Group(), bam = C.bamboo;
      add(g, Y(0.15, 0.15, 0.03, 0x7a5a32, 0, 0.015, 0, { seg: 16 }), tor(0.15, 0.005, bam, 0, 0.32, 0, { rx: HP, t: 0.001 }));
      for (let i = 0; i < 14; i++) { const a = (i / 14) * PI * 2; add(g, rod([Math.cos(a) * 0.15, 0.03, Math.sin(a) * 0.15], [Math.cos(a) * 0.15, 0.32, Math.sin(a) * 0.15], 0.002, bam), rod([Math.cos(a) * 0.15, 0.32, Math.sin(a) * 0.15], [0, 0.43, 0], 0.002, bam)); }
      add(g, rod([0, 0.43, 0], [0, 0.52, 0], 0.003, C.iron), tor(0.03, 0.003, C.iron, 0, 0.55, 0, { t: 0.001 }), rod([-0.12, 0.14, 0], [0.12, 0.14, 0], 0.004, bam));
      add(g, M(new THREE.SphereGeometry(0.03, 12, 8), T.mat(0x7a8a3a), 0, 0.175, 0, { s: [1, 0.9, 1.4], t: 0.002 }), ball(0.018, 0x7a8a3a, 0, 0.205, 0.03), S(0.01, 0.006, 0.05, 0x5a6a2a, 0, 0.17, -0.05, { t: 0.001 }), Y(0.02, 0.015, 0.02, C.porcelain, 0.09, 0.04, 0.05, { seg: 10 }));
      return g;
    },
  });
  R('eopseo-bangmun', {
    name: '밤 10시 방문 예고 엽서', room: '12 청운동 황세민 집(현관 문틈)', kind: 'hand', size: [0.09, 0.0015, 0.14],
    desc: '원작 15장 우편배달부가 유불란을 주인으로 착각해 건넨 엽서: 「오늘밤 열시 정각에 귀하를 방문할 예정이오니 준비는 착실히 해 두었을 것으로 믿습니다.」 서명·주소 없음 → 유불란은 엽서를 현관 문틈에 던져 둔다. 뒷면 만년필 글씨(본문 원문). 상태: o.front 이면 앞면(받는 이 「청운정 ×× 황세민 귀하」와 소인 — 고증 추정, 보낸 이 칸은 비어 있다).',
    build: (o = {}) => {
      const tex = o.front
        ? TX('bangmun-f', 180, 280, (x, w, h) => { agePaper(x, w, h, '#efe8d4', 18, 3); x.fillStyle = '#c2352c'; x.font = `bold 22px ${GT}`; x.textAlign = 'center'; x.fillText('우편엽서', w / 2, 24); vwrite(x, ['청운정 ×× 번지'], { right: 150, top: 56, size: 14, hand: true }); vwrite(x, ['황 세 민 귀하'], { right: 100, top: 70, size: 26, hand: true, weight: 'bold' }); postmark(x, 40, 72, 24, '광화문', '13.7.5', '전8-12'); })
        : TX('bangmun-b', 180, 280, (x, w, h) => { agePaper(x, w, h, '#efe8d4', 19, 3); vwrite(x, wrapV('오늘밤 열시 정각에 귀하를 방문할 예정이오니 준비는 착실히 해 두었을 것으로 믿습니다.', 11), { right: 150, top: 30, size: 17, lh: 1.08, step: 26, hand: true, color: '#1d1a17' }); });
      return grp(S(0.09, 0.0012, 0.14, 0xefe8d4, 0, 0.0006, 0, { t: 0.0006 }), flat(0.088, 0.138, tex, 0, 0.0013, 0));
    },
  });
  const DEN = {
    peter: ['샌프란시스코', '윌리엄·엔더─슨은 당시의 명망있는 목사 ── 이십 년 전까지 남지나해에서 해적생활을 계속하던 황(세민) ── 상세한 것은 후보로 ── 피─터', '경성 태평통 유불란'],
    park1: ['진남포', '평양 영문사를 떠난 해월은 진남포서 약 오리 쯤 떨어져 있는 ×도라는 섬에서 일년 동안 생굴을 까먹다가 다시 ×도를 떠나 구월산 어떤 절간으로 들어간 자취가 판명. ×도를 떠날 때엔 해월의 폐병이 거의 절망적이었다고 ── 상세한 것은 명일 다시', '경성 태평통 유불란'],
    park2: ['해주', '해월은 지금으로부터 오년 전 구월산 계명사에서 확실히 죽었다, 박태일', '경성 태평통 유불란'],
    baek: ['하르빈', '하르빈에서 우연히 아버지와 남수 군의 횡사 소식을 듣고 놀랐다. 오늘 오후 두 시 오십 분 차로 경성역 도착. ─ 백남철', '경성 삼청정 백정란'],
  };
  R('jeonbo', {
    name: '전보', room: '12 청운동 / 16 명수대 / 17 노조미', kind: 'hand', size: [0.19, 0.002, 0.13],
    desc: '원작 전보들의 원문: 16장 존 피터 「윌리엄·엔더─슨은 당시(當時)의 명망있는 목사(牧師) ── 二十年 전까지 남지나해(南支那海)에서 해적(海賊)생활을 계속하던 황(세민) ── 상세한 것은 후보로 ── 피─터」, 25장 박태일 진남포 발(×도·구월산), 25장 박태일 「해월은 지금으로부터 오년 전 구월산 계명사(鷄鳴寺)에서 확실히 죽었다」, 26장 가짜 「하르빈 … 오후 두 시 오십 분 차로 경성역 도착. ─ 백남철」(유불란이 친 함정). 체신국 전보 용지(붉은 테, 발신국·수신인 칸, 받아 적은 펜글씨). 용지 양식·발신국 한자(桑港·鎭南浦·海州·哈爾濱)·수신 주소는 고증 추정. 상태: o.which=peter(기본) | park1 | park2 | baek.',
    build: (o = {}) => {
      const [from, text, to] = DEN[o.which] || DEN.peter;
      const tex = TX('denbo-' + (o.which || 'peter'), 380, 260, (x, w, h) => {
        agePaper(x, w, h, '#efe6d0', 5, 3); x.strokeStyle = '#b8352c'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); x.lineWidth = 1; x.strokeRect(14, 50, w - 28, h - 64);
        x.fillStyle = '#b8352c'; x.font = `bold 26px ${MJ}`; x.textAlign = 'center'; x.fillText('전  보', w / 2, 36); x.font = `11px ${MJ}`; x.textAlign = 'left'; x.fillText('발신국  ' + from, 20, 30); x.fillText('수신인  ' + to, w - 150, 30);
        const lines = []; const ch = Array.from(text); for (let i = 0; i < ch.length; i += 25) lines.push(ch.slice(i, i + 25).join(''));
        hwrite(x, lines.slice(0, 9), { left: 22, top: 68, size: 13, lh: 20, hand: true, color: '#1a2a5a' });
      });
      return grp(S(0.19, 0.0012, 0.13, 0xefe6d0, 0, 0.0006, 0, { t: 0.0006 }), flat(0.188, 0.128, tex, 0, 0.0013, 0));
    },
  });

  // ======================================================================
  // 13. ×천 홍서방 술집 층층대와 이층방 — 18·27장
  // ======================================================================
  function jangpanTex(k) {
    return TX('jangpan-' + k, 256, 256, (x, w, h) => {
      x.fillStyle = '#c8964e'; x.fillRect(0, 0, w, h); const r = rng(k.length + 3);
      for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(${150 + r() * 40},${100 + r() * 30},${40 + r() * 20},.35)`; x.fillRect(i * 64 + 1, j * 43 + 1, 62, 41); x.strokeStyle = 'rgba(110,70,20,.45)'; x.strokeRect(i * 64 + 1, j * 43 + 1, 62, 41); }
      if (k === 'araet') { const gr = x.createLinearGradient(0, 0, 0, h * 0.5); gr.addColorStop(0, 'rgba(90,40,10,.55)'); gr.addColorStop(1, 'rgba(90,40,10,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h * 0.5); }
    });
  }
  R('ondol-bang', {
    name: '장판 깐 온돌방 바닥(두 칸)', room: '13 ×천 홍서방 술집 이층방', kind: 'floor', size: [3.6, 0.05, 3.6],
    desc: '원작 18장 「아래층 온돌방에서 술꾼들 희롱」, 「이층 개울에 면한 시원한 방」. 콩기름 먹인 노란 장판지를 겹쳐 바른 바닥 두 칸(3.6m 사방), 가장자리 걸레받이. 이층에도 온돌을 놓았는지는 원문에 없다 — 고증 추정(장판 마루). 상태: o.araet 이면 아랫목 쪽(−z)이 불기에 거뭇하게 그을렸다.',
    build: (o = {}) => grp(B(3.6, 0.04, 3.6, C.jangpan, 0, 0.02, 0, { t: 0.004, edges: false }), flat(3.58, 3.58, jangpanTex(o.araet ? 'araet' : 'plain'), 0, 0.0405, 0), ...[-1, 1].map((s) => B(3.6, 0.05, 0.02, C.pinewoodD, 0, 0.025, s * 1.79, { t: 0.002 }))),
  });
  R('sul-cheungcheungdae', {
    name: '좁고 컴컴한 층층대', room: '13 ×천 홍서방 술집', kind: 'floor', size: [0.85, 2.4, 1.98],
    desc: '원작 27장 「홍서방과 오상억이 이층에서 이야기할 때 컴컴한 층층대에 쭈그리고 앉아 엿들었음」, 18장 「젊은 아내가 이층으로 뛰어올라감」. 폭 0.75m, 높이 2.4m, 디딤판 열 장의 가파른 소나무 계단, 양옆 옆판, 한쪽 굵은 새끼 손잡이. 밑면 y=0 = 아래층 바닥, 맨 위(−z)가 이층방 바닥 구멍. 고증 추정(치수). 맨 위 칸에 앉으면 이층방 술상의 두 사람 입만 보인다(독순술 시야 퍼즐).',
    build: () => {
      const g = new THREE.Group(), n = 10, rise = 0.24, run = 0.19, W = 0.75, c = C.pinewood;
      for (let i = 0; i < n; i++) { const y = rise * (i + 1), z = 0.95 - run * (i + 0.5); add(g, B(W, 0.035, run + 0.03, i % 2 ? c : 0xa8825a, 0, y - 0.0175, z, { t: 0.003 })); }
      [-1, 1].forEach((s) => g.add(plank([s * (W / 2 + 0.025), 0.16, 0.95], [s * (W / 2 + 0.025), 2.38, -0.95], 0.05, 0.28, C.pinewoodD)));
      add(g, rod([0.42, 0.9, 0.95], [0.42, 3.0 - 0.6, -0.95], 0.018, 0xa8925e), rod([0.42, 0.9, 0.95], [0.42, 0.0, 0.98], 0.012, 0xa8925e));
      return g;
    },
  });
  R('changho-deulchang', {
    name: '개울 쪽 창호지 들창', room: '13 ×천 홍서방 술집 이층방', kind: 'wall', size: [1.7, 1.06, 0.1],
    desc: '원작 18장 「조그만 개울 끼고 다릿목 옆」, 「이층 개울에 면한 시원한 방」. 소나무 문틀에 띠살 창호지 들창 한 짝(폭 1.5m, 창대 0.6m), 위 경첩으로 들어 올려 걸쇠에 건다. 창밖은 개울과 다릿목(그린 면). 고증 추정. 상태: o.open 이면 들어 올려 걸었다(기본 닫힘), o.view(기본 stream).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.5, sill = 0.6, Hh = 0.9, f = C.pinewoodD;
      add(g, B(0.1, Hh + 0.16, 0.08, f, -W / 2 - 0.05, sill + Hh / 2, 0.04), B(0.1, Hh + 0.16, 0.08, f, W / 2 + 0.05, sill + Hh / 2, 0.04), B(W + 0.2, 0.08, 0.08, f, 0, sill + Hh + 0.04, 0.04), B(W + 0.2, 0.08, 0.1, f, 0, sill - 0.04, 0.05));
      g.add(bsheet(W, Hh, { map: skyTex(o.view || 'stream') }, 0, sill + Hh / 2, 0.003));
      const leaf = new THREE.Group(), paper = T.mat(0xefe6cf, { transparent: true, opacity: 0.88, side: THREE.DoubleSide });
      add(leaf, B(W, 0.04, 0.035, C.pinewood, 0, -0.02, 0), B(W, 0.04, 0.035, C.pinewood, 0, -Hh + 0.02, 0), B(0.04, Hh, 0.035, C.pinewood, -W / 2 + 0.02, -Hh / 2, 0), B(0.04, Hh, 0.035, C.pinewood, W / 2 - 0.02, -Hh / 2, 0));
      for (let i = 1; i < 24; i++) leaf.add(S(0.012, Hh - 0.08, 0.02, C.pinewood, -W / 2 + i * W / 24, -Hh / 2, -0.004, { t: 0.0005, edges: false }));
      [0.22, 0.45, 0.68].forEach((f2) => leaf.add(S(W - 0.08, 0.012, 0.02, C.pinewood, 0, -Hh * f2, -0.004, { t: 0.0005, edges: false })));
      leaf.add(M(new THREE.PlaneGeometry(W - 0.08, Hh - 0.08), paper, 0, -Hh / 2, -0.016, { ink: false }));
      leaf.position.set(0, sill + Hh, 0.05); if (o.open) leaf.rotation.x = -1.2; g.add(leaf);
      if (o.open) g.add(rod([0.6, sill + Hh + 0.06, 0.06], [0.6, sill + Hh - 0.1, 0.7], 0.006, C.iron));
      return g;
    },
  });
  R('gyeja-sulsang', {
    name: '술상과 합죽선', room: '13 ×천 홍서방 술집 이층방', kind: 'floor', size: [0.93, 0.61, 0.85],
    desc: '원작 18장 「홍서방은 3시간 잡아떼다 백원짜리 10장 받고 … 술상 차려 이야기 시작」, 「호잠방이를 무릎까지 걷고 부채질」. 붉은 칠 교자상(다리 짧은 사각상)에 백자 술병, 놋 잔 둘, 지짐·나물 접시, 수저, 옆에 펴 둔 합죽선. 상차림은 고증 추정.',
    build: () => {
      const g = new THREE.Group(), red = 0x7a2a1e, top = 0.33;
      add(g, B(0.9, 0.03, 0.6, red, 0, top - 0.015, 0), B(0.86, 0.06, 0.56, 0x5a1e16, 0, top - 0.06, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.05, top - 0.06, 0.05, 0x5a1e16, sx * 0.4, (top - 0.06) / 2, sz * 0.25))));
      add(g, lathe([[0.03, 0], [0.06, 0.05], [0.065, 0.12], [0.03, 0.2], [0.018, 0.26], [0.024, 0.28], [0, 0.28]], C.porcelain, -0.25, top, -0.1, { t: 0.002 }));
      [[-0.05, 0.1], [0.12, 0.14]].forEach(([x, z]) => g.add(lathe([[0.015, 0], [0.03, 0.03], [0, 0.03]], C.brass, x, top, z, { t: 0.001 })));
      [[0.15, -0.12, 0xb8893a], [0.32, 0.05, 0x5a7a3a]].forEach(([x, z, c]) => add(g, Y(0.08, 0.06, 0.02, C.porcelain, x, top + 0.01, z, { seg: 16 }), Y(0.06, 0.06, 0.012, c, x, top + 0.024, z, { seg: 12, ink: false })));
      add(g, rod([-0.38, top + 0.004, 0.15], [-0.18, top + 0.004, 0.2], 0.003, C.brass), rod([-0.38, top + 0.004, 0.18], [-0.2, top + 0.004, 0.22], 0.0025, C.brass));
      const fan = [[0, 0]]; for (let i = 0; i <= 12; i++) { const a = -0.9 + i * 0.15; fan.push([Math.sin(a) * 0.26, Math.cos(a) * 0.26]); }
      const fg = new THREE.Group(); fg.add(slab(fan, 0.004, 0xe8dcc0, 0, 0, 0, { holes: [Array.from({ length: 13 }, (_, i) => { const a = -0.9 + (12 - i) * 0.15; return [Math.sin(a) * 0.08, Math.cos(a) * 0.08]; }).concat([[0, 0.02]])], t: 0.001 }));
      for (let i = 0; i <= 12; i += 2) { const a = -0.9 + i * 0.15; fg.add(rod([0, 0, 0.003], [Math.sin(a) * 0.255, Math.cos(a) * 0.255, 0.003], 0.002, C.bamboo)); }
      fg.rotation.x = -HP; fg.position.set(0.3, 0.004, 0.45); fg.rotation.z = 0.5; g.add(fg);
      return g;
    },
  });
  R('nampo-deung', {
    name: '남포등(석유램프)', room: '13 ×천 홍서방 술집 / 19 홍제리 초가', kind: 'hand', size: [0.16, 0.44, 0.16],
    desc: '전기가 들지 않았을 시골 술집·초가를 밝히는 남포등: 유리 기름통, 놋쇠 심지 꼭지, 길쭉한 유리 등피. 원작은 ×천 술집의 조명을 적지 않음 — 고증 추정. 상태: o.lit 이면 불꽃이 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, lathe([[0.075, 0], [0.08, 0.012], [0.045, 0.03], [0.035, 0.06], [0, 0.06]], C.brassD, 0, 0, 0, { t: 0.002 }), lathe([[0.03, 0], [0.065, 0.04], [0.07, 0.09], [0.04, 0.13], [0, 0.13]], T.mat(0x8aa0a0, { transparent: true, opacity: 0.7 }), 0, 0.06, 0, { t: 0.002 }), Y(0.035, 0.03, 0.04, C.brass, 0, 0.21, 0, { seg: 14 }));
      g.add(lathe([[0.03, 0], [0.04, 0.03], [0.045, 0.07], [0.028, 0.12], [0.022, 0.21], [0, 0.21]], GLASS, 0, 0.23, 0, { t: 0.001 }));
      if (o.lit) g.add(M(new THREE.SphereGeometry(0.012, 8, 6), FLAME, 0, 0.27, 0, { s: [1.4, 2, 0.6], ink: false }));
      g.add(Y(0.008, 0.008, 0.02, C.brass, 0.045, 0.21, 0, { rz: HP, seg: 8 }));
      return g;
    },
  });
  R('baegwon-jipye', {
    name: '‘시퍼런 백원짜리’ 열 장', room: '13 ×천 홍서방 술집 이층방', kind: 'hand', size: [0.26, 0.012, 0.18],
    desc: '원작 18장 「홍서방은 3시간 잡아떼다 백원짜리 10장(1,000원) 받고 "열 장도 눅은(싼) 셈이지요. 히히"」, 노트 8 「"시퍼런 백원짜리"」. 부채꼴로 편 조선은행권 백원권 열 장(시퍼런 바탕, 「朝鮮銀行券」·「百圓」, 초상 테두리). 도안은 고증 추정(실물 도안을 옮기지 않은 근사).',
    build: () => {
      const tex = TX('baegwon', 340, 200, (x, w, h) => { x.fillStyle = '#5a7a8a'; x.fillRect(0, 0, w, h); x.fillStyle = '#8aa8b0'; x.fillRect(8, 8, w - 16, h - 16); x.strokeStyle = '#2a4a5a'; x.lineWidth = 2; x.strokeRect(14, 14, w - 28, h - 28); for (let i = 0; i < 30; i++) { x.beginPath(); x.arc(70, 100, 20 + i * 1.5, 0, 7); x.stroke(); } x.fillStyle = '#e8e2d0'; x.beginPath(); x.ellipse(250, 100, 50, 62, 0, 0, 7); x.fill(); x.fillStyle = '#4a5a5a'; x.beginPath(); x.ellipse(250, 92, 22, 28, 0, 0, 7); x.fill(); x.fillStyle = '#1a3040'; x.font = `bold 22px ${MJ}`; x.textAlign = 'center'; x.fillText('조선은행권', 150, 44); x.font = `bold 42px ${MJ}`; x.fillText('백원', 150, 120); x.font = `14px ${MJ}`; x.fillText('100', 40, 180); x.fillText('100', w - 40, 30); });
      const g = new THREE.Group();
      for (let i = 0; i < 10; i++) { const a = -0.45 + i * 0.1; add(g, S(0.17, 0.0008, 0.1, 0x8aa8b0, Math.sin(a) * 0.05, 0.0005 + i * 0.001, -Math.cos(a) * 0.05 + 0.05, { ry: -a, t: 0.0003 }), flat(0.168, 0.098, tex, Math.sin(a) * 0.05, 0.0010 + i * 0.001, -Math.cos(a) * 0.05 + 0.05, { rz: -a })); }
      return g;
    },
  });
  R('pildam-wongoji', {
    name: '벙어리 딸의 필담 원고지', room: '13 ×천 홍서방 술집 이층방(층층대 맨 위 칸)', kind: 'hand', size: [0.38, 0.008, 0.26],
    desc: '원작 27장 유불란이 ×천 홍서방 집에서 얻은 원고지 조각 — 곡마단에서 독순술(讀唇術)을 배운 홍서방 전처의 딸이 「소학교 2~3학년보다 유치한 필적」으로 쓴 필담 넉 줄: 「예 아버지는 분명히 에미나이(계집애란말)라고 그랬어요.」, 「애기중이 찾아왔다는 말은 한마디도 안했어요.」, 「그런데 아버지는 왜 죽었는지 몰라요. 순사가 그러는데 무서운 중놈이 죽였대요.」, 「예 그 양복쟁이(오상억을 가리침)하고 둘이서 어디로 나갔다가 부부암에서 중놈한테 총에 맞아 죽었대요」. 원고지 두 조각(세로 칸), 연필, 그녀가 증언자로서 쓴 글씨를 또박또박 보여 준다(존중하는 연출 — 설계서 수위 참조). 문구는 원문 그대로.',
    build: () => {
      const g = new THREE.Group(), big = { big: 0.9, jit: 0.22, rot: 0.3, ink: '#3a3a44', rule: 'rgba(60,110,80,.5)' };
      const t1 = wongojiTex('pil1', '예 아버지는 분명히 에미나이(계집애란말)라고 그랬어요.\n애기중이 찾아왔다는 말은 한마디도 안했어요.', Object.assign({ cols: 6, rows: 14, w: 300, h: 420, seed: 3 }, big));
      const t2 = wongojiTex('pil2', '그런데 아버지는 왜 죽었는지 몰라요. 순사가 그러는데 무서운 중놈이 죽였대요.\n예 그 양복쟁이(오상억을 가리침)하고 둘이서 어디로 나갔다가 부부암에서 중놈한테 총에 맞아 죽었대요', Object.assign({ cols: 9, rows: 14, w: 300, h: 420, seed: 5 }, big));
      add(g, S(0.16, 0.0012, 0.224, C.wongoji, -0.1, 0.0006, 0, { ry: 0.06, t: 0.0006 }), flat(0.158, 0.222, t1, -0.1, 0.0013, 0, { rz: -0.06 }), S(0.16, 0.0012, 0.224, C.wongoji, 0.09, 0.0018, 0.01, { ry: -0.08, t: 0.0006 }), flat(0.158, 0.222, t2, 0.09, 0.0025, 0.01, { rz: 0.08 }));
      add(g, rod([0.03, 0.004, 0.12], [0.17, 0.004, 0.09], 0.0035, 0x3a6a3a), M(new THREE.ConeGeometry(0.0035, 0.012, 8), T.mat(0xd8b890), 0.176, 0.004, 0.089, { rz: -HP, ry: 0.2, t: 0.0005 }));
      return g;
    },
  });

  // ======================================================================
  // 14. 부부암 — 19·20장
  // ======================================================================
  R('bubuam', {
    name: '부부암 두 바위', room: '14 부부암', kind: 'floor', size: [3.4, 2.6, 2.0],
    desc: '원작 19장 「대동강을 멀리 발밑에 내려다보는 절벽 위, 그리 크지 않은 두 바위가 나란히 앉아 강을 내려다봄(거의 한 길 높이)」, 전설: 재상 후손 처녀 보배와 하인 아들 길동이 신을 가지런히 벗어 놓고 투신, 신 벗은 자리에서 돌뿌리가 돋아 사흘 만에 한 길 바위 둘이 되었다. 넓적한 너럭바위 위에 서로 기대듯 선 화강암 두 덩이(높이 2.2·2.0m), 이끼와 틈의 풀. 앞면(+z)이 강 쪽.',
    build: () => {
      const g = new THREE.Group();
      g.add(rock(1.6, C.rockD, 0, 0, 0, { seed: 7, sx: 1.05, sy: 0.22, sz: 0.62, t: 0.012 }));
      g.add(rock(0.62, C.rock, -0.7, 0.25, 0.0, { seed: 11, sx: 1.0, sy: 1.75, sz: 0.85 }));
      g.add(rock(0.58, 0x948e82, 0.68, 0.25, 0.05, { seed: 13, sx: 0.95, sy: 1.65, sz: 0.85 }));
      const r = rng(9); for (let i = 0; i < 6; i++) g.add(blob(0.12 + r() * 0.08, 0x4a6a3a, (r() - 0.5) * 2.6, 0.3, (r() - 0.5) * 1.2, 90 + i, [1, 0.4, 1]));
      return g;
    },
  });
  R('hamjeong-bawi', {
    name: '함정 바위(밑을 파낸 작은 바위)', room: '14 부부암', kind: 'floor', size: [1.6, 0.85, 1.2],
    desc: '원작 19장 「영호가 한 달 전부터 만들어 둔, 바위 밑을 살짝 빼 놓아 간들간들 노는 조그만 바위 위에 나뭇가지를 덮은 것」 — 문호가 그 바위와 함께 벼랑으로 떨어졌다. 벼랑 끝 너럭바위 위의 작은 바위(폭 0.6m), 밑에 흙을 파낸 검은 틈, 위에 덮은 솔가지. 앞면(+z)이 벼랑 쪽. 상태: o.state=set(기본, 반듯이 놓임) | tilt(밟으면 벼랑 쪽으로 기우뚱) | fallen(바위가 떨어져 나가고 파낸 자리만), o.cover=false 면 솔가지를 걷는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), st = o.state || 'set';
      g.add(rock(0.9, C.rockD, 0, 0, -0.05, { seed: 21, sx: 0.95, sy: 0.3, sz: 0.68 }));
      g.add(M(new THREE.SphereGeometry(0.2, 12, 8, 0, PI * 2, 0, PI / 2), DARK, 0.05, 0.22, 0.2, { s: [1.4, 0.4, 1], ink: false }));
      if (st === 'fallen') { g.add(M(lumpGeo(0.25, 5, 1.2, 0.3, 1, 1, 0.3), C.soil, 0.05, 0.26, 0.2, { t: 0.004 })); return g; }
      const rk = rock(0.32, C.rock, 0, 0, 0, { seed: 23, sx: 1.0, sy: 0.8, sz: 0.85 }); const holder = new THREE.Group(); holder.add(rk); holder.position.set(0.05, 0.26, 0.18); if (st === 'tilt') holder.rotation.x = 0.3; g.add(holder);
      if (o.cover !== false) { const r = rng(4); for (let i = 0; i < 4; i++) { const a = r() * 6; add(g, rod([Math.cos(a) * 0.4, 0.62 + r() * 0.1, 0.18 + Math.sin(a) * 0.3], [-Math.cos(a) * 0.4, 0.55, 0.18 - Math.sin(a) * 0.3], 0.012, C.bark), blob(0.12, C.pine, Math.cos(a) * 0.3, 0.66, 0.18 + Math.sin(a) * 0.22, 70 + i, [1.2, 0.4, 1])); } }
      return g;
    },
  });
  function pineTree(g, x, z, H, seed, lean = 0.15) {
    const r = rng(seed), segs = 3; let px = x, pz = z, py = 0.06;
    for (let i = 0; i < segs; i++) { const nx = px + (r() - 0.4) * lean * H / segs, nz = pz + (r() - 0.5) * lean * H / segs, ny = py + H * 0.75 / segs; g.add(rod([px, py, pz], [nx, ny, nz], 0.16 - i * 0.04, i ? 0x8a4a2e : C.bark, { r2: 0.13 - i * 0.04 })); px = nx; pz = nz; py = ny; }
    for (let i = 0; i < 5; i++) { const a = r() * 6, d = 0.4 + r() * 1.1, y = H * (0.55 + i * 0.09); g.add(rod([px, Math.min(y, py), pz], [px + Math.cos(a) * d, y + 0.2, pz + Math.sin(a) * d], 0.04, 0x8a4a2e)); g.add(blob(0.7 + r() * 0.4, i % 2 ? C.pine : C.pineD, px + Math.cos(a) * d, y + 0.35, pz + Math.sin(a) * d, seed + i, [1.3, 0.45, 1.3])); }
    g.add(blob(0.9, C.pine, px, py + 0.5, pz, seed + 9, [1.4, 0.5, 1.4]));
  }
  R('byeorang', {
    name: '대동강 벼랑 끝과 벼랑 소나무', room: '14 부부암', kind: 'floor', size: [7.28, 6.07, 4.27],
    desc: '원작 19장 벼랑 「열 길」(약 25m)의 윗부분 6m 단면: 산마루 흙과 솔뿌리, 깎아지른 바위 면, 벼랑 끝에서 1.3m 아래 바위틈에 뿌리박은 「키 작은 소나무」 — 문호가 매달렸다가 「뿌리가 "툭! 툭!" 한 오라기씩 끊기고 흙덩이가 얼굴을 덮음」. 앞면(+z)이 강 쪽 낭떠러지, 밑면 y=0 = 산마루보다 6m 아래(산마루 높이 6.0m에 맞춰 놓는다). 강물 「참방」은 소리로만. 상태: o.roots 남은 뿌리 가닥 수(기본 6, 0 이면 소나무가 떨어져 나간 자리).',
    build: (o = {}) => {
      const g = new THREE.Group(), H = 6.0, roots = o.roots === undefined ? 6 : o.roots;
      add(g, L(6.0, H, 1.8, C.rockD, 0, H / 2, -0.7), L(6.0, 0.35, 2.6, C.soil, 0, H - 0.175, -0.3));
      const r = rng(17); for (let i = 0; i < 10; i++) g.add(rock(0.6 + r() * 0.5, i % 2 ? C.rock : C.rockD, -2.6 + (i % 5) * 1.3 + r() * 0.3, (i < 5 ? 0.2 : 2.8) + r() * 0.6, 0.15, { seed: 30 + i, sx: 1.1, sy: 1.3, sz: 0.6 }));
      for (let i = 0; i < 8; i++) g.add(blob(0.18, 0x5a7a3a, -2.8 + i * 0.8, H, 0.9, 50 + i, [1, 0.35, 1]));
      if (roots > 0) {
        const pg = new THREE.Group(); add(pg, rod([0, 0, 0], [0.4, 0.5, 0.9], 0.08, 0x8a4a2e, { r2: 0.06 }), rod([0.4, 0.5, 0.9], [0.6, 0.6, 1.3], 0.05, 0x8a4a2e), blob(0.45, C.pine, 0.55, 0.72, 1.3, 77, [1.4, 0.45, 1.2]), blob(0.35, C.pineD, 0.2, 0.55, 0.9, 78, [1.3, 0.45, 1.1]));
        for (let i = 0; i < roots; i++) { const a = -0.8 + i * 0.3; pg.add(rod([0, 0, 0], [Math.sin(a) * 0.5, 0.2 + (i % 3) * 0.15, -0.25], 0.012, 0x6a4a32)); }
        pg.position.set(0.8, H - 1.3, 0.75); g.add(pg);
      }
      return g;
    },
  });
  R('sup-namu', {
    name: '숲 사잇길 소나무', room: '14 부부암', kind: 'floor', size: [4.48, 7.19, 3.73],
    desc: '원작 19장 「개천이 넓어지는 곳에서 왼편 가파른 숲 사잇길 → 꼭대기」, 「달빛이 얼룩진 숲」, 「숲속에서 홍춘길이 목격」. 평안도 산마루의 굽은 적송(높이 약 7m), 윗줄기는 붉은 껍질, 우산처럼 층진 솔잎. 상태: o.seed 로 모양을 바꾼다.',
    build: (o = {}) => G.Toon.tree({ species: 'pine', height: 7.19, width: 4.48, depth: 3.73, seed: o.seed || 41, bark: '#8a4a32' }),
  });
  R('munho-pyeonji', {
    name: '문호의 연애편지(30년 전)', room: '14 부부암(30년 전 엄씨 집 글방)', kind: 'hand', size: [0.38, 0.006, 0.3],
    desc: '원작 19장 머슴 춘길이 담장 위에서 건넨 흰 봉투 편지(문호 글씨): 「달은 밝고 마음은 어둡고 그대 그리는 마음 비길데 없어서 오늘밤도 부부암에서 자정을 기다리노라 …」 — 여분은 편지를 젖가슴 밑에 넣고 옥색 치마에 장날 사 온 회신으로 갈아 신고 나섰다. 접힌 자국이 난 한지에 먹 붓글씨, 겉봉은 아무것도 쓰지 않은 흰 한지 봉투. 문구는 원문 그대로(끝의 「…」 포함).',
    build: (o = {}) => letterSet(envTex('munho', { base: '#ece6d4', stamp: false, seed: 61 }), [letterTex('munho', '달은 밝고 마음은 어둡고 그대 그리는 마음 비길데 없어서 오늘밤도 부부암에서 자정을 기다리노라 ……', { base: '#e8dfc8', rule: 'rgba(0,0,0,0)', seed: 62, n: 14, size: 26, ink: '#141210' })], o),
  });
  R('hoesin', {
    name: '벗겨진 회신 한 짝', room: '14 부부암(30년 전, 숲 사잇길)', kind: 'hand', size: [0.25, 0.09, 0.1],
    desc: '원작 19장 「장날 사 온 회신」(여분이 밀회에 신고 나간 신), 「숲새길에서 쫓겨 내려오는 여분(신 벗겨지고 옷 흐트러짐)」. 수위: 그날 밤의 일은 이 벗겨진 신 한 짝으로만 암시한다(노트 10-3). 1900년대 여인의 앞코가 살짝 들린 회색 가죽신(당혜풍) 한 짝이 솔잎 위에 모로 누웠다. 신의 모양은 고증 추정(「회신」의 정확한 뜻은 노트에서도 미확인).',
    build: () => {
      const g = new THREE.Group(), c = 0x7a7670;
      const sh = new THREE.Group();
      add(sh, S(0.22, 0.012, 0.07, 0x3a3228, 0, 0.006, 0, { t: 0.001 }), M(new THREE.SphereGeometry(0.11, 16, 10, 0, PI * 2, 0, PI / 2), T.mat(c), 0, 0.012, 0, { s: [1, 0.45, 0.33], t: 0.002 }), M(new THREE.TorusGeometry(0.05, 0.006, 6, 18, PI * 1.2), T.mat(0x4a3a2a), -0.02, 0.05, 0, { rx: HP, s: [1.3, 0.7, 1], ink: false }));
      add(sh, M(new THREE.ConeGeometry(0.012, 0.04, 8), T.mat(c), 0.115, 0.03, 0, { rz: -1.0, t: 0.001 }), S(0.03, 0.02, 0.05, 0x6a3a30, 0.07, 0.045, 0, { t: 0.001 }));
      sh.rotation.x = 1.2; sh.position.set(0, 0.035, 0.0); g.add(sh);
      for (let i = 0; i < 6; i++) g.add(rod([-0.1 + i * 0.04, 0.002, 0.04], [-0.07 + i * 0.04, 0.002, -0.04], 0.0012, 0x7a5a32));
      return g;
    },
  });

  // ======================================================================
  // 15. 남대문 앞 네거리 — 25·29장
  // ======================================================================
  // 위가 좁은 사각 뿔대(우진각 지붕·석축): 상자 꼭짓점을 직접 옮겨 외접 상자가 정확하다
  function frustumGeo(wb, db, wt, dt, h) {
    const q = new THREE.BoxGeometry(1, 1, 1), p = q.attributes.position;
    for (let i = 0; i < p.count; i++) { const top = p.getY(i) > 0; p.setXYZ(i, p.getX(i) * (top ? wt : wb), top ? h : 0, p.getZ(i) * (top ? dt : db)); }
    q.computeVertexNormals(); return q;
  }
  R('namdaemun', {
    name: '남대문(숭례문) 원경', room: '15 남대문 앞 네거리', kind: 'floor', size: [30.0, 21.4, 13.0],
    desc: '원작 25장 「본정 입구 지나 남대문 앞 네거리 "고오·스톱" 시그날」, 2장 「경성역 지나 남대문, 왼편 급커브로 부청 쪽」. 1930년대 성벽이 헐린 뒤 길 가운데 남은 숭례문: 무지개문(홍예) 뚫린 화강암 석축, 두 층 문루(붉은 기둥, 녹색 단청 띠, 우진각 기와지붕), 위층 세로 현판 「崇禮門」. 치수(석축 30×13×7.5m, 전체 높이 약 21m)와 단순화한 짜임은 고증 추정. 앞면(+z)이 남쪽(세브란스·경성역 쪽).',
    build: () => {
      const g = new THREE.Group(), W = 30, D = 13, H = 7.5;
      g.add(M(frustumGeo(W, D, W - 0.8, D - 0.6, H), C.granite, 0, 0, 0, { t: 0.03 }));
      g.add(vsheet(W - 1, H - 0.4, wallTex('stone'), 0, H / 2, D / 2 - 0.15 + 0.02, { rx: -0.04 }));
      add(g, B(5.0, 5.2, D + 0.1, 0x14120f, 0, 2.6, 0, { ink: false }), M(new THREE.CylinderGeometry(2.5, 2.5, D + 0.1, 20, 1, false, 0, PI), DARK, 0, 5.2, 0, { rx: HP, rz: -HP, ink: false }));
      add(g, L(W - 0.8, 0.25, D - 0.6, C.granite, 0, H + 0.125, 0), L(1.2, 1.1, D - 1.2, C.granite, -W / 2 + 1.2, H + 0.55, 0), L(1.2, 1.1, D - 1.2, C.granite, W / 2 - 1.2, H + 0.55, 0));
      const story = (y, w, d, ch, roofH, ov) => {
        for (let i = 0; i <= 5; i++) { const x = -w / 2 + i * w / 5; [-1, 1].forEach((s) => g.add(Y(0.28, 0.3, ch, 0x7a2a22, x, y + ch / 2, s * d / 2, { seg: 10, t: 0.01 }))); }
        add(g, L(w, 0.6, d, C.dcG, 0, y + ch + 0.3, 0), L(w + 0.6, 0.25, d + 0.6, C.dcR, 0, y + ch + 0.72, 0), L(w - 0.6, ch - 0.4, d - 0.6, 0x5a3a2a, 0, y + ch / 2, 0));
        g.add(M(frustumGeo(w + ov * 2, d + ov * 2, w * 0.62, 0.3, roofH), C.tile, 0, y + ch + 0.85, 0, { t: 0.03 }));
        g.add(L(w * 0.64, 0.45, 0.45, 0x3a3c3f, 0, y + ch + 0.85 + roofH, 0));
      };
      story(H + 0.25, 18, 8, 3.4, 2.4, 2.2); story(H + 0.25 + 3.4 + 0.85 + 1.2, 15, 6, 2.6, 3.0, 2.0);
      g.add(vsheet(1.2, 2.4, TX('hyeonpan', 64, 128, (x, w, h) => { x.fillStyle = '#1a1612'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c4a24c'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6); vwrite(x, ['숭례문'], { right: w / 2, top: 14, size: 30, lh: 1.15, color: '#d6c08a', weight: 'bold' }); }), 0, H + 0.25 + 3.4 + 0.85 + 1.2 + 1.6, 3.06));
      return g;
    },
  });
  function gostopTex(t, col) { return TX('gostop-' + t, 128, 128, (x, w, h) => { x.fillStyle = '#efe8d6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1a1a1a'; x.lineWidth = 6; x.strokeRect(4, 4, w - 8, h - 8); x.fillStyle = col; x.beginPath(); x.arc(w / 2, h / 2, 44, 0, 7); x.fill(); x.fillStyle = '#f4f0e4'; x.font = `bold ${t.length > 2 ? 30 : 40}px ${GT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 2); }); }
  R('gostop-singhogi', {
    name: '‘고오·스톱’ 신호기와 교통정리대', room: '15 남대문 앞 네거리 / 2장 광화문 네거리', kind: 'floor', size: [1.4, 3.3, 1.4],
    desc: '원작 25장 「남대문 앞 네거리 "고오·스톱" 시그날에서 택시만 건너고 경찰차는 스톱」, 16장 「"고스톱 시그날"(교통신호기) 선 광화문 네거리」, 27장 「신호 무시, 교통순경 고함」. 교통순경이 올라서는 둥근 흰 단, 기둥 위에서 손잡이로 돌리는 사각 표지통(두 면 붉은 「STOP」, 두 면 녹색 「GO」), 위에 햇볕 가리개. 1930년대 경성의 수동 회전식 표지를 본뜬 고증 추정. 상태: o.state=stop(기본, 남북 방향에 STOP) | go(90° 돌려 남북 방향에 GO).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.6, 0.65, 0.3, 0xe8e2d4, 0, 0.15, 0, { seg: 24 }), Y(0.61, 0.61, 0.06, 0x1a1a1a, 0, 0.28, 0, { seg: 24, ink: false }), Y(0.045, 0.05, 2.2, C.ironL, 0, 1.4, 0, { seg: 10 }));
      const box = new THREE.Group(); box.add(B(0.46, 0.46, 0.46, 0xe8e2d4, 0, 0, 0, { t: 0.006 }));
      [[0, 0.232, 0, 'STOP', '#b8352c'], [PI, -0.232, 0, 'STOP', '#b8352c'], [HP, 0, 0.232, 'GO', '#3a7a4a'], [-HP, 0, -0.232, 'GO', '#3a7a4a']].forEach(([ry, z, x, t, c]) => box.add(vsheet(0.42, 0.42, gostopTex(t, c), ry === HP ? 0.232 : ry === -HP ? -0.232 : 0, 0, ry === 0 ? 0.232 : ry === PI ? -0.232 : 0, { ry })));
      box.position.set(0, 2.55, 0); box.rotation.y = o.state === 'go' ? HP : 0; g.add(box);
      add(g, rod([0, 2.3, 0], [0.4, 2.0, 0], 0.012, C.iron), ball(0.03, C.ebony, 0.42, 1.99, 0));
      add(g, rod([0, 2.78, 0], [0, 3.05, 0], 0.012, C.iron), M(new THREE.ConeGeometry(0.62, 0.25, 12), T.mat(0xd8d0b8), 0, 3.17, 0, { t: 0.004 }));
      return g;
    },
  });
  function wheel(x, y, z, r = 0.36) {
    const w = new THREE.Group();
    add(w, Y(r, r, 0.14, 0x1a1a1a, 0, 0, 0, { rz: HP, seg: 22, t: 0.004 }), Y(r * 0.72, r * 0.72, 0.15, 0x3a3a3a, 0, 0, 0, { rz: HP, seg: 18, t: 0.002 }), Y(r * 0.2, r * 0.22, 0.18, C.nickel, 0, 0, 0, { rz: HP, seg: 12, t: 0.002 }));
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; w.add(rod([0, 0, 0], [0, Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7], 0.008, 0x9a9890)); }
    w.position.set(x, y, z); return w;
  }
  R('taxi-1930', {
    name: '1930년대 택시(4문 세단)', room: '15 남대문 앞 네거리 / 2장·16장·25장', kind: 'floor', size: [1.74, 1.86, 4.3],
    desc: '원작 25장 「택시(오상억·은몽) 앞, 경찰차(임경부·문학수) 약 50m 뒤」, 「뒷 글라스창으로 은몽이 오상억 품에 기댄 모습」, 「명수대 현관 전등에 비친 택시 운전수 = 황치인」, 29장 「옆을 천천히 지나가던 다른 택시」, 16장 빈 택시 「왼편 문으로 타며 … 바른편 문으로 내려」. 1930년대 경성에 흔했던 미국제 4문 세단(포드 A형급, 길이 4.2m)을 본뜸: 검은 칠 차체, 니켈 라디에이터, 둥근 전조등, 흙받기와 발판, 철사 바퀴, 뒤 예비 바퀴, 번호판 「京 ×××」. 앞이 +z. 차종·번호판·지붕 표지는 고증 추정. 상태: o.taxi=false 면 지붕 표지 없는 서용 자동차(경찰차), o.door 이면 뒷문(왼쪽)이 열린다, o.color 차체 색.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = o.color || 0x1c1c20, L2 = 4.2;
      add(g, B(0.9, 0.2, L2 - 0.4, 0x1a1a1a, 0, 0.42, 0, { t: 0.004 }));
      [[-0.66, 1.42], [0.66, 1.42], [-0.66, -1.32], [0.66, -1.32]].forEach(([x, z]) => g.add(wheel(x, 0.36, z)));
      [-1, 1].forEach((s) => {
        add(g, B(0.22, 0.04, 1.4, 0x2a2a2a, s * 0.75, 0.5, 0.05), M(new THREE.CylinderGeometry(0.37, 0.37, 0.24, 16, 1, false, -HP, PI), T.mat(c), s * 0.66, 0.38, 1.42, { rz: HP * s, s: [1, 1, 1.25], t: 0.004 }), M(new THREE.CylinderGeometry(0.37, 0.37, 0.24, 16, 1, false, -HP, PI), T.mat(c), s * 0.66, 0.38, -1.32, { rz: HP * s, s: [1, 1, 1.25], t: 0.004 }));
      });
      add(g, B(1.0, 0.55, 1.2, c, 0, 0.86, 1.4, { t: 0.006 }), B(0.84, 0.66, 0.08, C.nickel, 0, 0.9, 2.02, { t: 0.004 }), B(0.66, 0.5, 0.01, 0x2a2a2a, 0, 0.9, 2.065, { ink: false }), Y(0.035, 0.035, 0.08, C.nickel, 0, 1.25, 2.02, { seg: 10 }));
      [-1, 1].forEach((s) => add(g, lathe([[0.0, 0], [0.11, 0.02], [0.12, 0.08], [0, 0.09]], C.nickel, s * 0.48, 1.0, 2.0, { rx: HP, t: 0.002 }), M(new THREE.CircleGeometry(0.1, 14), T.mat(0xe8e2c8), s * 0.48, 1.0, 2.095, { ink: false }), rod([s * 0.48, 0.9, 1.98], [s * 0.2, 0.75, 1.98], 0.012, C.nickel)));
      add(g, B(1.66, 0.06, 0.06, C.nickel, 0, 0.42, 2.13), B(1.66, 0.06, 0.06, C.nickel, 0, 0.42, -2.13));
      add(g, B(1.5, 0.5, 2.3, c, 0, 0.88, -0.35, { t: 0.006 }), B(1.44, 0.62, 2.0, c, 0, 1.44, -0.45, { t: 0.006 }), B(1.48, 0.06, 2.1, c, 0, 1.78, -0.45, { t: 0.004 }));
      [-1, 1].forEach((s) => { g.add(glass(0.004, 0.42, 0.75, s * 0.723, 1.46, 0.08)); g.add(glass(0.004, 0.42, 0.75, s * 0.723, 1.46, -0.8)); add(g, S(0.01, 0.95, 0.01, 0x0a0a0a, s * 0.752, 1.22, -0.34, { ink: false }), S(0.01, 0.05, 0.08, C.nickel, s * 0.76, 1.12, 0.3)); });
      add(g, glass(1.3, 0.5, 0.004, 0, 1.47, 0.56, { rx: 0.1 }), glass(0.6, 0.25, 0.004, 0, 1.52, -1.46), B(0.08, 0.1, 0.06, 0x8a2a1e, 0.55, 0.85, -1.52));
      g.add(wheel(0, 0.95, -1.62, 0.34)); g.children[g.children.length - 1].rotation.y = HP;
      const plate = (z, ry) => g.add(vsheet(0.3, 0.12, TX('plate', 128, 52, (x, w, h) => { x.fillStyle = '#e8e2d0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1a1a1a'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = '#1a1a1a'; x.font = `bold 30px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('경 ×××', w / 2, h / 2 + 2); }), 0, 0.56, z, { ry }));
      plate(2.165, 0); plate(-2.165, PI);
      if (o.taxi !== false) add(g, B(0.34, 0.12, 0.12, 0xd8b860, 0, 1.87, 0.4, { t: 0.003 }), vsheet(0.3, 0.09, TX('taxisign', 128, 40, (x, w, h) => { x.fillStyle = '#d8b860'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1a1a'; x.font = `bold 28px ${GT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TAXI', w / 2, h / 2 + 2); }), 0, 1.87, 0.462));
      if (o.door) { const d = grp(B(0.04, 0.95, 0.75, c, 0, 0, -0.375, { t: 0.004 })); d.position.set(-0.75, 1.2, -0.42); d.rotation.y = -1.1; g.add(d); }
      return g;
    },
  });
  R('jeoncha-gwedo', {
    name: '전차 궤도 구간(복선)', room: '15 남대문 앞 네거리', kind: 'floor', size: [4.4, 0.07, 10.0],
    desc: '원작 8·15·16·22장의 전차(「우욱」, 「우웅」 궤도 소리), 남대문~경성역 길. 포장 도로 한 구간(폭 4.4m, 길이 10m)에 묻힌 전차 레일 두 쌍(궤간 1,067mm — 고증 추정), 레일 사이의 화강석 잔돌 포장, 이음매 판. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const sett = TX('sett', 128, 256, (x, w, h) => { x.fillStyle = '#7d786e'; x.fillRect(0, 0, w, h); const r = rng(6); for (let j = 0; j < 16; j++) for (let i = 0; i < 4; i++) { x.fillStyle = `rgb(${120 + r() * 30},${115 + r() * 26},${104 + r() * 22})`; x.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30, 14); } });
      g.add(B(4.4, 0.05, 10.0, C.road, 0, 0.025, 0, { t: 0.006, edges: false }));
      [-1.1, 1.1].forEach((cx) => { g.add(flat(1.25, 9.98, sett, cx, 0.0505, 0)); [-0.5335, 0.5335].forEach((dx) => { add(g, S(0.06, 0.02, 10.0, C.rail, cx + dx, 0.06, 0, { t: 0.001 })); for (let k = -4; k <= 4; k += 4) g.add(S(0.1, 0.012, 0.3, C.ironL, cx + dx, 0.055, k, { t: 0.001 })); }); });
      return g;
    },
  });
  function veilTex() { return TX('veil', 64, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(10,10,12,.85)'; x.lineWidth = 1; for (let i = -64; i < 128; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.stroke(); x.beginPath(); x.moveTo(i + 64, 0); x.lineTo(i, 64); x.stroke(); } }); }
  function heukjang(x0, z0) {
    const g = new THREE.Group(), k = 0x121214;
    add(g, B(0.38, 0.05, 0.44, k, 0, 0.025, 0, { t: 0.003 }), B(0.34, 0.04, 0.36, 0x1c1c20, 0, 0.07, -0.02, { t: 0.002 }), S(0.1, 0.015, 0.06, 0x2a2a30, 0.06, 0.097, -0.14, { t: 0.001 }));
    const hat = grp(lathe([[0, 0], [0.075, 0], [0.08, 0.05], [0.07, 0.08], [0, 0.085]], k, 0, 0, 0, { seg: 18, t: 0.002 }), Y(0.14, 0.14, 0.006, k, 0, 0.003, 0, { seg: 20 }), aSheet(0.26, 0.14, veilTex(), 0, 0.03, 0.13, { rx: -0.5 }));
    hat.position.set(-0.05, 0.09, 0.08); g.add(hat);
    g.position.set(x0, 0, z0); return g;
  }
  R('heukjang-yangbok', {
    name: '흑장 양장과 그물 베일 모자', room: '15 남대문 앞(오첨지 택시 뒷좌석) / 2·16 명수대', kind: 'hand', size: [0.38, 0.18, 0.46],
    desc: '원작 21장 「흑장(黑裝) 여인, 모자와 얼굴 가린 그물 베일」(은몽의 첫 방문), 25장 「은몽은 "새카만 양복"(검은 상복 차림)」, 29장 「그 택시 안에는 은몽과 똑같은 흑장(黑裝) 양복을 입은 예쁜이」 — 똑같은 옷 두 벌이 바꿔치기의 열쇠. 개켜 놓은 검은 크레이프 원피스와 그물 베일 달린 작은 검은 모자. 상태: o.pair 이면 같은 옷 두 벌을 나란히 놓는다(대조용).',
    build: (o = {}) => { const g = new THREE.Group(); g.add(heukjang(0, 0)); if (o.pair) g.add(heukjang(0.48, 0.02)); return g; },
  });
  R('machwi-yak', {
    name: '마취약 병과 거즈', room: '15 남대문 앞(오첨지 택시 뒷좌석)', kind: 'hand', size: [0.2, 0.15, 0.12],
    desc: '원작 29장 「예쁜이가 마취약에 정신을 잃고 쓰러져 있었고」. 갈색 유리 약병(유리 마개, 종이 상표 「Chloroformium」·「××藥房」)과 접은 거즈. 원문은 「마취약」만 적는다 — 약 이름과 상표는 1930년대 약방 병을 본뜬 고증 추정. 사용 장면은 보여 주지 않는다.',
    build: () => {
      const g = new THREE.Group();
      add(g, lathe([[0.03, 0], [0.035, 0.01], [0.035, 0.09], [0.015, 0.11], [0.012, 0.125], [0, 0.125]], T.mat(C.glassBr, { transparent: true, opacity: 0.85 }), -0.04, 0, 0, { t: 0.002 }), lathe([[0.012, 0], [0.016, 0.01], [0.01, 0.025], [0, 0.025]], T.mat(0x8a6a4a, { transparent: true, opacity: 0.8 }), -0.04, 0.125, 0, { t: 0.001 }));
      g.add(vsheet(0.045, 0.05, TX('chlorolabel', 64, 72, (x, w, h) => { x.fillStyle = '#efe8d4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a22'; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = '#1a1a1a'; x.font = `9px "Times New Roman",serif`; x.textAlign = 'center'; x.fillText('Chloro-', w / 2, 24); x.fillText('formium', w / 2, 36); x.font = `9px ${MJ}`; x.fillText('××약방', w / 2, 58); }), -0.04, 0.055, 0.0355));
      add(g, B(0.1, 0.012, 0.08, 0xf2eee6, 0.05, 0.006, 0.01, { ry: 0.3, t: 0.001 }), B(0.07, 0.01, 0.05, 0xf2eee6, 0.06, 0.017, 0.0, { ry: -0.2, t: 0.001 }));
      return g;
    },
  });
  R('sigol-otbottari', {
    name: '시골 부인네 옷 보따리', room: '15 남대문 앞(오첨지 택시) → 자하문 고갯마루', kind: 'hand', size: [0.46, 0.27, 0.38],
    desc: '원작 29장 은몽의 유서 「자하문 고갯턱에서 차를 내려 양장을 벗고, 오상억이 "싯누런 이빨을 가진 무서운 사나이"에게서 받아 준 보따리 속 시골 부인네 의복으로 갈아입고」. 쪽빛 무명 보자기로 싸 위에서 두 귀를 맨 보따리, 틈으로 흰 무명 저고리 깃과 검정 치마가 비친다. 색은 고증 추정.',
    build: () => {
      const g = new THREE.Group();
      add(g, M(lumpGeo(0.2, 12, 1.1, 0.62, 0.85, 1, 0.15), 0x3a4a6a, 0, 0.13, 0, { t: 0.004 }), M(lumpGeo(0.05, 13, 1.2, 1.4, 0.8, 1, 0.2), 0x3a4a6a, -0.03, 0.27 - 0.03, 0, { t: 0.002 }), M(lumpGeo(0.045, 14, 1.3, 1.2, 0.8, 1, 0.2), 0x3a4a6a, 0.05, 0.25, 0.01, { t: 0.002 }));
      add(g, B(0.12, 0.03, 0.02, 0xf0ece0, 0.06, 0.17, 0.17, { rz: 0.2, t: 0.001 }), B(0.1, 0.03, 0.02, 0x1a1a1e, -0.08, 0.1, 0.17, { rz: -0.1, t: 0.001 }));
      return g;
    },
  });

  // ======================================================================
  // 16. 명수대 2층 응접실과 현관 — 17·25·26·27장
  // ======================================================================
  R('gyeryanggi-switch', {
    name: '현관 옆 계량기와 메인 스위치', room: '16 명수대 현관', kind: 'wall', size: [0.5, 1.12, 0.16],
    desc: '원작 25장 「침실 스위치 안 켜짐 → 식모: 현관 바로 옆 담벽, 계량기 옆에 집 전체 전등 스위치 → 임경부가 누르니 켜짐 "전선을 끊은줄 알았더니……"」, 29장 「먼저 침실을 나가 현관(계량기 옆) 스위치를 끈 건 오상억」. 니스칠 나무 판(중심 높이 1.8m)에 둥근 유리 덮개 전력량계, 사기 받침 2극 칼날 개폐기(검은 손잡이)와 사기 퓨즈 둘, 위로 올라가는 면 감은 전선. 모양은 1930년대 일본식 옥내 배선을 본뜬 고증 추정. 상태: o.on=false 면 칼날을 젖혀 끊은 상태(기본 켜짐).',
    build: (o = {}) => {
      const g = new THREE.Group(), cy = 1.8;
      add(g, B(0.5, 0.7, 0.025, C.walnut, 0, cy, 0.0125), B(0.18, 0.22, 0.06, 0x1a1a1a, -0.1, cy + 0.16, 0.055), Y(0.075, 0.075, 0.06, 0, -0.1, cy + 0.16, 0.115, { rx: HP, mat: GLASS, ink: false, seg: 20 }));
      g.add(M(new THREE.CircleGeometry(0.06, 18), new THREE.MeshToonMaterial({ map: TX('meter', 96, 96, (x, w, h) => { x.fillStyle = '#efeadc'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1a1a'; x.font = `10px ${MJ}`; x.textAlign = 'center'; x.fillText('kWh', w / 2, 30); x.fillRect(22, 40, 52, 14); x.fillStyle = '#efeadc'; x.font = `bold 11px ${MJ}`; x.fillText('0 3 1 7', w / 2, 51); x.fillStyle = '#1a1a1a'; x.fillRect(26, 66, 44, 4); }) }), -0.1, cy + 0.16, 0.086, { ink: false }));
      add(g, S(0.18, 0.24, 0.025, C.porcelain, 0.12, cy - 0.12, 0.038), S(0.03, 0.03, 0.03, C.brass, 0.08, cy - 0.02, 0.06), S(0.03, 0.03, 0.03, C.brass, 0.16, cy - 0.02, 0.06), S(0.03, 0.03, 0.03, C.brass, 0.08, cy - 0.2, 0.06), S(0.03, 0.03, 0.03, C.brass, 0.16, cy - 0.2, 0.06));
      const kn = new THREE.Group(); add(kn, S(0.012, 0.18, 0.01, C.brass, -0.04, 0.09, 0), S(0.012, 0.18, 0.01, C.brass, 0.04, 0.09, 0), S(0.11, 0.02, 0.02, C.ebony, 0, 0.18, 0), Y(0.012, 0.012, 0.05, C.ebony, 0, 0.18, 0.03, { rx: HP, seg: 10 }));
      kn.position.set(0.12, cy - 0.2, 0.07); kn.rotation.x = o.on === false ? 1.2 : 0; g.add(kn);
      add(g, S(0.05, 0.08, 0.03, C.porcelain, -0.17, cy - 0.2, 0.04), S(0.05, 0.08, 0.03, C.porcelain, -0.05, cy - 0.2, 0.04));
      [-0.12, -0.08].forEach((x) => g.add(rod([x, cy + 0.27, 0.04], [x, cy + 0.72, 0.03], 0.004, 0x3a3228)));
      return g;
    },
  });
  R('panama-mo', {
    name: '총알 구멍 난 파나마모', room: '16 명수대 2층 응접실(사이드 테이블)', kind: 'hand', size: [0.36, 0.13, 0.32],
    desc: '원작 17장 「사이드 테이블 위 파나마모: 꼭대기 손잡이를 옆으로 꿰뚫은 총알 구멍(해월이 쏜 것이라 주장). 한 치만 낮았으면 이마」, 20장 부부암 「파나마모가 휙 떨어짐」, 29장: 오상억의 자작극. 흰빛 파나마 밀짚모자, 앞쪽이 집혀 들어간 꼭대기(손잡이)를 옆으로 꿰뚫은 구멍 둘, 검은 리본 띠. 모자 쓴 채 엎드렸다면 생기기 어려운 각도(게임용 추리 단서).',
    build: () => {
      const g = new THREE.Group(), straw = 0xe0d4aa;
      g.add(M(new THREE.CylinderGeometry(0.18, 0.18, 0.008, 28), T.mat(straw), 0, 0.012, 0, { s: [1, 1, 0.88], t: 0.002 }));
      g.add(lathe([[0, 0], [0.085, 0], [0.088, 0.02], [0.085, 0.09], [0.06, 0.12], [0, 0.11]], straw, 0, 0.012, 0, { seg: 22, s: [1, 1, 1.15], t: 0.002 }));
      add(g, Y(0.089, 0.089, 0.03, 0x141414, 0, 0.03, 0, { seg: 22, s: [1, 1, 1.15], t: 0.001 }), S(0.025, 0.03, 0.012, 0x141414, 0.07, 0.03, 0.05, { ry: 0.6, t: 0.0008 }));
      add(g, S(0.035, 0.03, 0.05, 0xc8bc94, 0, 0.115, 0.04, { t: 0.001 }));
      [-1, 1].forEach((s) => g.add(M(new THREE.CircleGeometry(0.006, 10), DARK, s * 0.03, 0.115, 0.045, { ry: s * HP, ink: false })));
      return g;
    },
  });
  R('geojit-yuseo', {
    name: '은몽의 거짓 유서(오상억 앞)', room: '16 명수대 2층 응접실', kind: 'hand', size: [0.34, 0.006, 0.28],
    desc: '원작 26장 은몽의 「유서」(오상억 앞, ×월 ×일, 주은몽): 유탐정의 「안전하다」는 단언은 허황한 공상, 「저의 일신에 속한 모든 것은 오선생의 것」, 목단강 유역 50만 평 개간에 10만원, 명수대 주택(현가 5만원)을 만주개발 자금으로, 「저에게 속한 모든 권리」를 오선생께. 29장: 오상억이 쓰게 한 미래권 양도(未來權讓渡). 흰 세로 괘선 편지지 한 장과 봉투 「오상억 선생 앞」. 인용 사이 문장은 요지를 옮긴 재구성. 상태: o.open=false 면 봉투만.',
    build: (o = {}) => letterSet(envTex('geojit', { name: '오상억 선생 앞', stamp: false, seed: 71 }), [letterTex('geojit', '×월 ×일\n유탐정의 "안전하다"는 말씀은 허황한 공상이옵니다. 저는 각오하였읍니다. 저의 일신에 속한 모든 것은 오선생의 것이옵니다. 목단강 유역 오십만 평 개간에 십만원이 필요하다 하시던 말씀 ── 제 명의의 명수대 주택(현가 오만원)을 만주개발 자금으로 써 주십시요. 저에게 속한 모든 권리를 오선생께 드립니다.\n주은몽', { seed: 72, n: 21, size: 19 })], o),
  });
  R('suyangbeodeul', {
    name: '이층 창밖 수양버들', room: '16 명수대 정원(2층 응접실 창밖)', kind: 'floor', size: [6.4, 9.0, 6.4],
    desc: '원작 26장 「들창 밖 높이 솟은 수양버들 가지」, 27장 「오상억이 … 이층 들창을 비조처럼 넘어 창밖에 늘어진 수양버들 가지를 잡고 그네처럼 정원 잔디밭에 착지」. 높이 9m, 굵은 줄기에서 늘어진 가지 수십 줄기, 2층 창 높이(약 5m)까지 내려온 굵은 가지 하나가 집 쪽(−z)으로 뻗는다. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, Y(0.24, 0.34, 4.5, C.bark, 0.0, 2.25, 0, { seg: 10 }), rod([0, 4.2, 0], [-0.9, 6.8, 0.4], 0.17, C.bark, { r2: 0.1 }), rod([0, 4.4, 0], [1.0, 7.0, -0.3], 0.16, C.bark, { r2: 0.1 }), rod([0, 4.6, 0], [0.2, 8.2, 0.2], 0.15, C.bark, { r2: 0.08 }), rod([0, 4.0, 0], [0.3, 5.3, -2.2], 0.12, C.bark, { r2: 0.07 }));
      [[-0.9, 7.2, 0.4, 1.4], [1.0, 7.4, -0.3, 1.4], [0.2, 8.3, 0.2, 1.2], [0.2, 6.6, 0, 1.6]].forEach(([x, y, z, r], i) => g.add(blob(r, i % 2 ? C.willow : C.willowD, x, y, z, 80 + i, [1.15, 0.6, 1.15])));
      const r = rng(23);
      for (let i = 0; i < 40; i++) { const a = r() * PI * 2, d = 1.0 + r() * 2.0, x = Math.cos(a) * d, z = Math.sin(a) * d, top = 6.6 + r() * 1.4, len = 2.2 + r() * 2.0; g.add(B(0.08, len, 0.02, i % 3 ? C.willow : C.willowD, x, top - len / 2, z, { ry: -a, t: 0.002, edges: false })); }
      for (let i = 0; i < 6; i++) g.add(B(0.07, 1.6, 0.02, C.willow, 0.3 + (i - 2.5) * 0.15, 4.5, -2.2 + (i % 2) * 0.1, { t: 0.002, edges: false }));
      return g;
    },
  });

  // ======================================================================
  // 17. 경의선 특급 「노조미」 이등객실 — 26장
  // ======================================================================
  R('ideung-jwaseok', {
    name: '이등객실 마주 보는 2인석 한 칸', room: '17 노조미 이등객실', kind: 'floor', size: [1.05, 1.2, 1.7],
    desc: '원작 26장 「이등은 빈자리 두셋」, 「이등객실 맨 구석의 유불란」, 오첨지가 「빈자리 두고 맨 구석 유불란 앞 좌석에 앉아」. 마주 보는 2인 걸상 둘(청록 우단 쿠션·등받이, 흰 머리 덮개, 통로 쪽 니스칠 팔걸이), 창 쪽 끝의 작은 접이 탁자. 1930년대 이등 객차 내장은 고증 추정(노트: 「좌석 배치와 천 색깔은 따로 확인이 필요」). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), W = 1.0, sc = C.seat2, tk = C.teak;
      [-1, 1].forEach((s) => {
        const z = s * 0.6;
        add(g, B(W, 0.3, 0.5, tk, 0, 0.15, z), B(W - 0.04, 0.12, 0.48, sc, 0, 0.36, z - s * 0.01, { t: 0.005 }), B(W - 0.04, 0.68, 0.12, sc, 0, 0.78, s * 0.79, { rx: s * 0.08, t: 0.005 }), B(W, 0.08, 0.14, tk, 0, 1.16, s * 0.8), S(W * 0.7, 0.16, 0.01, C.sheetW, 0, 1.0, s * 0.725, { rx: s * 0.08, t: 0.001 }));
        add(g, B(0.06, 0.32, 0.46, tk, W / 2 - 0.03, 0.55, z), Y(0.035, 0.035, 0.46, tk, W / 2 - 0.03, 0.72, z, { rx: HP, seg: 10 }));
      });
      add(g, B(0.22, 0.025, 0.36, tk, -W / 2 + 0.11, 0.72, 0), B(0.03, 0.12, 0.03, C.brassD, -W / 2 + 0.03, 0.65, 0));
      return g;
    },
  });
  R('gaekcha-chang', {
    name: '객차 창과 커튼', room: '17 노조미 이등객실', kind: 'wall', size: [0.95, 0.95, 0.1],
    desc: '원작 26장 「유불란은 플랫폼 쪽 커튼을 전부 내리고 하차」, 「개성역 혼잡한 플랫폼」. 니스칠 티크 테의 내리닫이 유리창(폭 0.8, 창대 0.75m), 놋쇠 걸쇠, 위에 말아 올린 천 커튼. 창밖은 7월 한낮의 황해도·경기도 들판(그린 면). 고증 추정. 상태: o.curtain 이면 커튼을 끝까지 내린다, o.open 이면 유리를 반쯤 내린다, o.view=country(기본) | crowd(플랫폼 군중).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 0.8, sill = 0.75, Hh = 0.75, f = C.teak;
      add(g, B(W + 0.15, 0.08, 0.1, f, 0, sill - 0.04, 0.05), B(0.075, Hh, 0.06, f, -W / 2 - 0.0375, sill + Hh / 2, 0.03), B(0.075, Hh, 0.06, f, W / 2 + 0.0375, sill + Hh / 2, 0.03), B(W + 0.15, 0.12, 0.06, f, 0, sill + Hh + 0.06, 0.03));
      g.add(bsheet(W, Hh, { map: skyTex(o.view || 'country') }, 0, sill + Hh / 2, 0.004));
      const gy = o.open ? sill + Hh / 2 - 0.3 : sill + Hh / 2;
      add(g, glass(W - 0.02, Hh - 0.04, 0.004, 0, gy, 0.02), B(W, 0.03, 0.02, f, 0, gy + Hh / 2 - 0.02, 0.02, { t: 0.002 }), S(0.06, 0.015, 0.02, C.brass, 0, gy + Hh / 2 - 0.02, 0.035));
      if (o.curtain) g.add(drape(W, Hh, 0x5a6a4a, 0, sill, 0.07, { n: 8, d: 0.015 }));
      else add(g, Y(0.035, 0.035, W, 0x5a6a4a, 0, sill + Hh - 0.03, 0.07, { rz: HP, seg: 10 }));
      return g;
    },
  });
  R('jim-seonban', {
    name: '객차 짐 선반', room: '17 노조미 이등객실', kind: 'wall', size: [1.6, 0.38, 0.4],
    desc: '이등 객차 창 위의 놋쇠 받침 짐 선반(높이 1.95m): 까치발 둘, 가로 놋쇠 막대 다섯, 위에 가죽 여행 가방 하나와 중절모. 원작 25장 유불란의 「조그만 손가방」. 고증 추정. 상태: o.bag=false 면 빈 선반.',
    build: (o = {}) => {
      const g = new THREE.Group(), y = 1.95;
      [-0.65, 0.65].forEach((x) => add(g, S(0.03, 0.2, 0.03, C.brass, x, y - 0.08, 0.015), rod([x, y - 0.16, 0.01], [x, y, 0.4], 0.008, C.brass), S(0.03, 0.02, 0.4, C.brass, x, y, 0.2)));
      for (let i = 0; i < 5; i++) g.add(Y(0.007, 0.007, 1.6, C.brass, 0, y + 0.01, 0.05 + i * 0.085, { rz: HP, seg: 8, t: 0.001 }));
      if (o.bag !== false) add(g, B(0.5, 0.15, 0.3, 0x6a4a2a, -0.3, y + 0.09, 0.2, { t: 0.004 }), S(0.12, 0.03, 0.02, C.brassD, -0.3, y + 0.18, 0.2), lathe([[0, 0], [0.08, 0], [0.085, 0.08], [0, 0.1]], 0x4a4038, 0.35, y + 0.015, 0.2, { seg: 14, t: 0.002 }), Y(0.14, 0.14, 0.005, 0x4a4038, 0.35, y + 0.018, 0.2, { seg: 16 }));
      return g;
    },
  });
  R('samdeung-doa', {
    name: '삼등실로 통하는 도어', room: '17 노조미 이등객실(끝벽)', kind: 'wall', size: [1.1, 2.16, 0.08],
    desc: '원작 26장 「신문 한복판에 "일전짜리만한 구멍"을 뚫어 삼등실로 통하는 도어를 감시」, 「삼등은 입추의 여지 없는 만원」. 객차 끝벽의 티크 미닫이 문(폭 0.7m), 위쪽 유리창 너머 붐비는 삼등칸(그린 면), 놋쇠 손잡이, 문 위 표찰 「三等」(고증 추정). 상태: o.open 이면 문이 옆으로 밀려 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), dw = 0.7, dh = 1.9, f = C.teak;
      add(g, B(0.2, dh + 0.1, 0.05, f, -dw / 2 - 0.1, (dh + 0.1) / 2, 0.025), B(0.2, dh + 0.1, 0.05, f, dw / 2 + 0.1, (dh + 0.1) / 2, 0.025), B(dw + 0.4, 0.16, 0.05, f, 0, dh + 0.08, 0.025));
      g.add(bsheet(dw, dh, { map: skyTex('crowd') }, 0, dh / 2, 0.003));
      const d = grp(B(dw, dh, 0.035, f, 0, dh / 2, 0, { t: 0.004 }), glass(dw - 0.2, 0.6, 0.004, 0, dh * 0.72, 0.02), S(0.03, 0.12, 0.02, C.brass, dw / 2 - 0.06, 1.0, 0.025));
      d.add(M(new THREE.PlaneGeometry(dw - 0.2, 0.6), new THREE.MeshBasicMaterial({ map: skyTex('crowd') }), 0, dh * 0.72, 0.0185, { ink: false }));
      d.position.set(o.open ? -0.62 : 0, 0, 0.05); g.add(d);
      g.add(vsheet(0.2, 0.08, TX('3deung', 96, 40, (x, w, h) => { x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a2a22'; x.font = `bold 26px ${MJ}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('삼 등', w / 2, h / 2); }), 0, dh + 0.08, 0.052));
      return g;
    },
  });
  R('sinmun-gumeong', {
    name: '‘일전짜리만한 구멍’을 뚫은 신문', room: '17 노조미 이등객실', kind: 'hand', size: [0.56, 0.004, 0.4],
    desc: '원작 26장 「해월 기사로 가득한 신문을 펴 얼굴을 가림, 신문 한복판에 "일전짜리만한 구멍"을 뚫어 삼등실로 통하는 도어를 감시」 → 「신문 구멍으로 나온 권총 부리 "오첨지! 손을 움직여서는 안된다!"」. 펼친 두 면 신문(세로쓰기, 큰 제목은 26장 호외 문구), 한복판에 1전 동전만 한(지름 23mm) 구멍. 신문 이름 「××일보」와 지면 배치는 고증 추정. 상태: o.held 이면 두 손으로 세워 든 모양(얼굴 높이 1.2m, 앉은 사람 기준).',
    build: (o = {}) => {
      const g = new THREE.Group();
      const base = newsTex('nozomi', [['폭로된 해월의 정체!', 30], ['살인귀 의학박사 문학수!', 26], ['공작부인 주은몽의 살해!', 22]], { seed: 26 });
      const tex = TX('nozomi-hole', 840, 600, (x, w, h) => { const img = base.image; if (img && img.getContext) x.drawImage(img, w / 2, 0, w / 2, h); else { x.fillStyle = '#ddd5c2'; x.fillRect(0, 0, w, h); } agePaper(x, w / 2, h, '#ddd5c2', 77, 5); for (let cx = w / 2 - 20; cx > 14; cx -= 14) scribV(x, cx, 24, h - 50, cx + 3, 'rgba(30,26,22,.55)', 1); x.fillStyle = 'rgba(30,26,22,.3)'; x.fillRect(w / 2 - 1, 0, 2, h); x.clearRect(w / 2 - 12, h / 2 - 12, 24, 24); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.39), new THREE.MeshToonMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
      const ring = M(new THREE.RingGeometry(0.0115, 0.0135, 16), T.mat(0x8a8272), 0, 0, 0.0005, { ink: false });
      const p = grp(m, ring);
      if (o.held) { p.position.set(0, 1.2, 0); } else { p.rotation.x = -HP; p.position.y = 0.002; }
      g.add(p);
      return g;
    },
  });
  R('mauser', {
    name: '오첨지의 ‘모─젤’ 권총', room: '17 노조미 이등객실', kind: 'hand', size: [0.31, 0.04, 0.14],
    desc: '원작 26장 「유불란이 오첨지 포켓에서 예리한 단도 1개와 "모─젤"(마우저) 권총 1자루 압수」(단도는 bisu o.kind=dando). 방아쇠 앞에 탄창이 붙은 1930년대 마우저 자동권총(전장 약 0.31m): 긴 총열, 각진 몸체와 공이치기, 홈 파인 둥근 나무 손잡이. 옆으로 눕혀 둔다. 모양은 고증 추정.',
    build: () => {
      const s = new THREE.Group(), c = 0x2e2e30;
      add(s, rod([0.02, 0.105, 0], [0.16, 0.105, 0], 0.008, c), S(0.13, 0.045, 0.02, c, -0.045, 0.095, 0, { t: 0.001 }), S(0.05, 0.055, 0.018, c, -0.015, 0.05, 0, { t: 0.001 }), tor(0.014, 0.0025, c, -0.05, 0.055, 0, { arc: PI, rz: PI, t: 0.0005 }));
      add(s, S(0.04, 0.09, 0.024, 0x5a3a22, -0.105, 0.04, 0, { rz: 0.15, t: 0.001 }), ball(0.016, 0x5a3a22, -0.115, 0.0, 0), S(0.012, 0.02, 0.012, c, -0.11, 0.122, 0, { rz: 0.4, t: 0.0005 }));
      for (let i = 0; i < 4; i++) s.add(S(0.04, 0.003, 0.025, 0x3a2a1a, -0.105 + Math.sin(0.15) * (i * 0.018 - 0.03), 0.01 + i * 0.018, 0, { rz: 0.15, ink: false }));
      s.rotation.x = -HP; s.position.set(-0.0, 0.0125, 0.06);
      return grp(s);
    },
  });
  R('madros-pipe', {
    name: '황치인의 마드로스 파이프', room: '12 청운동 서재 / 17 노조미 이등객실', kind: 'hand', size: [0.17, 0.06, 0.08],
    desc: '원작 16장 황치인 「"마드로스 파이프"(선원 파이프), 해상생활 하는 선부(船夫) 같음」, 26장 오첨지가 맞은편에 앉아 담배. 검게 그을린 굽은 브라이어 파이프(대통·휜 대·검은 물부리)와 기름 먹은 가죽 담배쌈지. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, lathe([[0.018, 0], [0.022, 0.01], [0.022, 0.04], [0.019, 0.045], [0, 0.045]], 0x4a2a18, -0.05, 0.005, 0, { t: 0.002 }), Y(0.014, 0.014, 0.002, 0x1a1210, -0.05, 0.05, 0, { seg: 12, ink: false }));
      add(g, rod([-0.035, 0.012, 0], [0.01, 0.02, 0], 0.006, 0x4a2a18), rod([0.01, 0.02, 0], [0.06, 0.03, 0], 0.005, 0x1a1a1a, { r2: 0.003 }));
      g.add(M(lumpGeo(0.035, 4, 1.2, 0.5, 1, 1, 0.2), 0x6a4a2a, 0.04, 0.017, 0.035, { t: 0.002 }));
      return g;
    },
  });

  // ======================================================================
  // 18. 본정 입구 M백화점 — 쇠창살 엘리베이터와 옥상 광고 풍선 — 27장
  // ======================================================================
  R('elevator-soe', {
    name: '쇠창살 문 엘리베이터', room: '18 M백화점 1층 엘리베이터 홀', kind: 'wall', size: [1.9, 3.04, 0.12],
    desc: '원작 27장 「막 올라가려는 엘리베이터 → 임경부 "멎어라!" → 엘리베이터 걸 가슴에 권총, 손님 없음 → 쇠창살 한 겹 사이 대치」, 「총부리를 경찰 쪽으로 돌리고 왼손으로 문 옆 스위치 → 위층으로」. 대리석 문틀(폭 1.2, 높이 2.2m), 접었다 펴는 쇠창살 문(세로 살과 X자 살), 문 위 반원 층 표시기(바늘), 문 옆 놋쇠 호출 단추판. 안쪽 칸은 그린 면(나무 벽과 조작 핸들). 1930년대 백화점 승강기를 본뜬 고증 추정. 상태: o.open 이면 쇠창살이 한쪽으로 접힌다, o.car=false 면 칸이 없는 검은 승강로, o.floor 표시기 바늘(1~4, 옥상 5).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.2, H = 2.2, fl = o.floor || 1;
      add(g, B(0.3, H + 0.3, 0.08, C.marble, -W / 2 - 0.15, (H + 0.3) / 2, 0.04), B(0.3, H + 0.3, 0.08, C.marble, W / 2 + 0.15, (H + 0.3) / 2, 0.04), B(W + 0.7, 0.3, 0.1, C.marbleD, 0, H + 0.15, 0.05), B(W + 0.7, 0.04, 0.12, C.brass, 0, H + 0.3, 0.06));
      g.add(o.car === false ? bsheet(W, H, { color: 0x0b0a09 }, 0, H / 2, 0.003) : bsheet(W, H, { map: TX('elcar', 128, 224, (x, w, h) => { x.fillStyle = '#6a4a2c'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a3c22'; for (let i = 0; i < 4; i++) x.fillRect(10 + i * 30, 20, 22, h - 60); x.fillStyle = '#3a2a1a'; x.fillRect(0, h - 30, w, 30); x.fillStyle = '#b08d4a'; x.beginPath(); x.arc(w - 26, 110, 12, 0, 7); x.fill(); x.fillRect(w - 28, 110, 4, 30); x.fillStyle = '#fff0c8'; x.fillRect(w / 2 - 20, 4, 40, 8); }) }, 0, H / 2, 0.003));
      const n = 14;
      for (let i = 0; i < n; i++) { const x = o.open ? -W / 2 + 0.03 + i * 0.012 : -W / 2 + 0.04 + i * (W - 0.08) / (n - 1); g.add(S(0.012, H - 0.06, 0.012, C.ironL, x, H / 2, 0.07, { t: 0.0008 })); }
      if (!o.open) for (let i = 0; i < n - 1; i++) { const x0 = -W / 2 + 0.04 + i * (W - 0.08) / (n - 1), x1 = x0 + (W - 0.08) / (n - 1); for (let k = 0; k < 4; k++) { const y0 = 0.2 + k * 0.5; g.add(rod([x0, y0, 0.075], [x1, y0 + 0.25, 0.075], 0.004, C.ironL)); g.add(rod([x1, y0, 0.075], [x0, y0 + 0.25, 0.075], 0.004, C.ironL)); } }
      add(g, S(W, 0.03, 0.03, C.ironL, 0, H - 0.02, 0.07), S(W, 0.03, 0.03, C.ironL, 0, 0.02, 0.07));
      const dial = TX('eldial-' + fl, 128, 72, (x, w, h) => { x.fillStyle = '#efe6d0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2622'; x.lineWidth = 2; x.beginPath(); x.arc(w / 2, h - 6, 56, PI, 0); x.stroke(); x.fillStyle = '#2a2622'; x.font = `bold 13px ${MJ}`; x.textAlign = 'center'; ['1', '2', '3', '4', '옥'].forEach((t, i) => { const a = PI + (i + 0.5) / 5 * PI; x.fillText(t, w / 2 + Math.cos(a) * 46, h - 6 + Math.sin(a) * 46); }); const a = PI + (fl - 0.5) / 5 * PI; x.strokeStyle = '#8a2a22'; x.lineWidth = 3; x.beginPath(); x.moveTo(w / 2, h - 6); x.lineTo(w / 2 + Math.cos(a) * 40, h - 6 + Math.sin(a) * 40); x.stroke(); });
      add(g, Y(0.22, 0.22, 0.04, C.brass, 0, H + 0.55, 0.03, { rx: HP, seg: 24 }), vsheet(0.38, 0.22, dial, 0, H + 0.52, 0.052));
      add(g, S(0.1, 0.22, 0.02, C.brass, W / 2 + 0.2, 1.3, 0.09), ball(0.018, C.ebony, W / 2 + 0.2, 1.36, 0.105), ball(0.018, C.ebony, W / 2 + 0.2, 1.26, 0.105), S(0.012, 0.06, 0.02, C.ebony, W / 2 + 0.2, 1.18, 0.105));
      return g;
    },
  });
  R('oksang-nanggan', {
    name: '옥상 난간 한 칸(3m)', room: '18 M백화점 옥상', kind: 'floor', size: [3.0, 1.1, 0.25],
    desc: '원작 27장 「엘리베이터는 옥상까지」, 「담·지붕·나무 위 구경꾼」. 백화점 옥상 가장자리의 인조석 낮은 벽(0.5m)과 그 위 쇠파이프 난간(높이 1.1m, 기둥 1m 간격). 고증 추정.',
    build: () => {
      const g = new THREE.Group();
      add(g, L(3.0, 0.5, 0.22, 0xc8c0b0, 0, 0.25, 0), L(3.04, 0.05, 0.25, 0xb0a898, 0, 0.525, 0));
      for (let i = 0; i < 4; i++) g.add(Y(0.022, 0.022, 0.55, C.ironL, -1.5 + i * 1.0, 0.825, 0, { seg: 10 }));
      [0.8, 1.08].forEach((y) => g.add(Y(0.02, 0.02, 3.0, C.ironL, 0, y, 0, { rz: HP, seg: 10 })));
      return g;
    },
  });
  R('winch', {
    name: '풍선 줄 감는 윈치', room: '18 M백화점 옥상', kind: 'floor', size: [1.44, 2.9, 0.82],
    desc: '원작 27장 「절반쯤에서 경찰이 줄을 감기 시작해 끌려 내려옴 → 오상억이 멈춰 발밑 줄을 칼로 끊음(망원경 든 점원이 목격)」. 광고 풍선을 매일 띄우고 내리는 손잡이 둘 달린 무쇠 윈치: 받침 각목, 양쪽 무쇠 틀, 줄이 감긴 나무 드럼, 톱니바퀴와 멈춤쇠. 줄은 위로 2m만 만든다. 모양은 고증 추정. 상태: o.line=false 면 줄이 끊겨 드럼에 짧은 끝만 남는다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      [-0.35, 0.35].forEach((z) => g.add(B(1.2, 0.1, 0.12, C.oakD, 0, 0.05, z)));
      [-0.45, 0.45].forEach((x) => { g.add(slab([[-0.35, 0], [0.35, 0], [0.08, 0.8], [-0.08, 0.8]], 0.04, C.iron, x, 0.1, 0, { ry: HP, t: 0.004 })); g.add(rod([x, 0.75, 0], [x + Math.sign(x) * 0.15, 0.75, 0], 0.02, C.iron)); g.add(rod([x + Math.sign(x) * 0.15, 0.75, 0], [x + Math.sign(x) * 0.15, 0.5, 0.18], 0.015, C.iron)); g.add(Y(0.025, 0.025, 0.12, C.oak, x + Math.sign(x) * 0.21, 0.5, 0.18, { rz: HP, seg: 8 })); });
      add(g, Y(0.18, 0.18, 0.8, 0x7a5a3a, 0, 0.75, 0, { rz: HP, seg: 18 }), Y(0.26, 0.26, 0.04, C.iron, 0.38, 0.75, 0, { rz: HP, seg: 24 }));
      for (let i = 0; i < 7; i++) g.add(tor(0.19, 0.012, 0xc8b88a, -0.33 + i * 0.11, 0.75, 0, { ry: HP, t: 0.001 }));
      g.add(rod([0.3, 0.98, 0.1], [0.38, 0.85, 0.2], 0.012, C.iron));
      if (o.line !== false) g.add(rod([0, 0.93, 0], [0, 2.9, 0.05], 0.01, 0xc8b88a));
      else g.add(rod([0, 0.93, 0], [0.1, 1.15, 0.12], 0.01, 0xc8b88a));
      return g;
    },
  });
  R('ad-balloon', {
    name: '광고 풍선(애드바룬)과 깃발', room: '18 M백화점 옥상 / 19 홍제리 하늘', kind: 'floor', size: [3.6, 14.3, 3.6],
    desc: '원작 27장 「광고 풍선(애드바룬, 廣告球): M백화점 창설 20주년 기념 할인 대매출 선전용, 매일 옥상에서 띄움, 깃발 문구 『창설 이십 주년 기념! 할인 대매출』」, 「아래는 외줄, 위는 풍선을 잡아맨 여러 줄(20여 오리)이 합쳐진 곳에 사람 하나 들어앉을 수 있음」, 「풍선까지 적어도 30m」, 「부유력 약 10시간짜리」; 28장 「약 150m, 눈으로 잴 수 있는 속도로 하강」, 「"탕──" 오상억이 자기 손으로 풍선을 쏘아 터뜨림」. 지름 3.6m 주홍 고무 풍선, 그물 줄 20오리가 모이는 쇠고리(사람이 그네처럼 앉는 자리 — 인물은 엔진이 둔다), 고리에서 늘어진 세로 깃발(7m)과 외줄. 밑면 y=0 = 외줄 끝(고리가 옥상 위 30m가 되도록 윈치 위 약 22.5m 지점에 둔다, 그 사이 외줄은 엔진이 잇는다). 크기·색은 고증 추정. 상태: o.state=tethered(기본) | free(외줄 끝이 칼에 끊겼다) | sagging(가스가 새어 쭈그러들며 내려온다) | burst(터진 고무 조각만 — 추락 장면은 만들지 않는다).',
    build: (o = {}) => {
      const g = new THREE.Group(), st = o.state || 'tethered', ringY = 7.5, R0 = 1.8, sag = st === 'sagging';
      const cy = ringY + 3.2 + R0 * (sag ? 0.72 : 1);
      if (st === 'burst') { const r = rng(9); for (let i = 0; i < 6; i++) g.add(M(new THREE.SphereGeometry(0.6, 8, 6, r() * 6, 1.2, 0.5, 1.2), T.mat(C.ju, { side: THREE.DoubleSide }), (r() - 0.5) * 1.2, ringY + 1.2 + r() * 1.2, (r() - 0.5) * 1.2, { t: 0.004 })); }
      else g.add(M(new THREE.SphereGeometry(R0, 28, 18), T.mat(C.ju), 0, cy, 0, { s: sag ? [1.05, 0.72, 1.05] : [1, 1, 1], t: 0.012 }));
      for (let i = 0; i < 20; i++) { const a = (i / 20) * PI * 2; const top = st === 'burst' ? [Math.cos(a) * 0.5, ringY + 1.5, Math.sin(a) * 0.5] : [Math.cos(a) * R0 * 0.93, cy - R0 * (sag ? 0.26 : 0.36), Math.sin(a) * R0 * 0.93]; g.add(rod([0, ringY, 0], top, 0.006, 0xd8d0b8, { t: 0.001 })); }
      g.add(tor(0.25, 0.025, C.ironL, 0, ringY, 0, { rx: HP, t: 0.003 }));
      g.add(vsheet(0.9, 7.0, TX('adbanner', 96, 760, (x, w, h) => { x.fillStyle = '#f2ece0'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8412c'; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10); vwrite(x, ['창설 이십 주년 기념!', ' 할인 대매출'].map((s) => s), { right: w * 0.68, top: 24, size: 34, lh: 1.04, step: 40, color: '#1d1a17', weight: 'bold', font: GT }); }), 0.5, ringY - 3.55, 0.0));
      add(g, Y(0.02, 0.02, 0.9, C.bamboo, 0.5, ringY - 0.03, 0, { rz: HP, seg: 6 }), Y(0.02, 0.02, 0.9, C.bamboo, 0.5, ringY - 7.07, 0, { rz: HP, seg: 6 }));
      if (st === 'free') g.add(rod([0, ringY, 0], [0.1, 1.0, 0.1], 0.008, 0xc8b88a));
      else g.add(rod([0, ringY, 0], [0, 0.0, 0], 0.008, 0xc8b88a));
      return g;
    },
  });
  R('jjokji-eunmong', {
    name: '풍선에서 뿌린 쪽지 “은몽아, 잘 있거라!”', room: '18 광화문 네거리 / 19 홍제리', kind: 'hand', size: [0.075, 0.002, 0.115],
    desc: '원작 27장 「광화문 네거리 상공에서 수첩에 만년필로 적어 수십 장을 뿌림: "은몽아, 잘 있거라!"」, 28장 「유불란이 떨어지는 종이 조각 "은몽아 잘있거라!"를 주움」 — 은몽이 살아 있음을 아는 자의 작별. 위 끝을 뜯어낸 수첩 한 장, 흔들린 만년필 세로글씨. 문구는 27장 원문. 상태: o.n 장 수(기본 1, 여러 장이면 흩어 놓는다).',
    build: (o = {}) => {
      const g = new THREE.Group(), n = o.n || 1, r = rng(5);
      const tex = TX('jjokji', 150, 230, (x, w, h) => { agePaper(x, w, h, '#efe9da', 3, 3); x.strokeStyle = 'rgba(80,100,150,.3)'; for (let y = 24; y < h; y += 18) { x.beginPath(); x.moveTo(6, y); x.lineTo(w - 6, y); x.stroke(); } vwrite(x, ['은몽아,', '잘 있거라!'], { right: w * 0.68, top: 30, size: 26, lh: 1.08, step: 40, hand: true, jit: 0.25, rot: 0.25, color: '#1a2a6a' }); x.clearRect(0, 0, w, 4); });
      for (let i = 0; i < n; i++) { const dx = i ? (r() - 0.5) * 0.6 : 0, dz = i ? (r() - 0.5) * 0.6 : 0, ry = i ? r() * 3 : 0; add(g, S(0.075, 0.001, 0.112, 0xefe9da, dx, 0.0005 + i * 0.0012, dz, { ry, t: 0.0004 }), flat(0.074, 0.11, tex, dx, 0.0011 + i * 0.0012, dz, { rz: ry })); for (let k = 0; k < 5; k++) g.add(S(0.012, 0.001, 0.004, 0xefe9da, dx - 0.03 + k * 0.015, 0.0005 + i * 0.0012, dz - 0.057, { ry, t: 0.0002 })); }
      return g;
    },
  });
  R('tamjodeung', {
    name: '탐조등(서치라이트)', room: '18·19 밤하늘(풍선을 비추는 탐조등)', kind: 'floor', size: [1.0, 1.65, 1.0],
    desc: '원작 27장 「밤엔 탐조등 두 줄기가 풍선에서 교차」, 28장 「두 줄기 서치라이트(탐조등)가 풍선을 중심으로 교차」. 바퀴 달린 받침 위 갈고리 틀에 매단 지름 0.6m 원통 탐조등(앞 유리, 뒤 냉각 살), 각도 손잡이. 누가 어디서 비췄는지는 원문에 없다 — 모양·배치는 고증 추정. 상태: o.lit 이면 렌즈가 빛나고 위쪽(앞 +z, 50°)으로 빛줄기가 뻗는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x4a5048;
      add(g, B(0.9, 0.12, 0.9, c, 0, 0.36, 0), Y(0.2, 0.2, 0.1, 0x1a1a1a, -0.4, 0.2, 0.3, { rz: HP, seg: 14 }), Y(0.2, 0.2, 0.1, 0x1a1a1a, 0.4, 0.2, 0.3, { rz: HP, seg: 14 }), Y(0.2, 0.2, 0.1, 0x1a1a1a, -0.4, 0.2, -0.3, { rz: HP, seg: 14 }), Y(0.2, 0.2, 0.1, 0x1a1a1a, 0.4, 0.2, -0.3, { rz: HP, seg: 14 }));
      add(g, Y(0.12, 0.15, 0.25, c, 0, 0.545, 0, { seg: 14 }), B(0.8, 0.06, 0.12, c, 0, 0.7, 0), B(0.05, 0.5, 0.1, c, -0.37, 0.95, 0), B(0.05, 0.5, 0.1, c, 0.37, 0.95, 0));
      const drum = new THREE.Group(); add(drum, Y(0.3, 0.3, 0.55, c, 0, 0, 0, { rx: HP, seg: 22 }), Y(0.31, 0.31, 0.04, C.iron, 0, 0, 0.29, { rx: HP, seg: 22 }), M(new THREE.CircleGeometry(0.28, 22), o.lit ? LIT : T.mat(0x9ab0b8), 0, 0, 0.311, { ink: false }));
      for (let i = 0; i < 5; i++) drum.add(Y(0.31, 0.31, 0.012, 0x3a3e38, 0, 0, -0.2 + i * 0.05, { rx: HP, seg: 22, t: 0.001 }));
      if (o.lit) drum.add(M(new THREE.CylinderGeometry(0.28, 1.6, 12, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff6d8, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }), 0, 0, 6.3, { rx: HP, ink: false }));
      drum.position.set(0, 1.2, 0); drum.rotation.x = -0.87; g.add(drum);
      return g;
    },
  });

  // ======================================================================
  // 19. 자하문 밖 홍제리 복술가 초가 — 28·29장
  // ======================================================================
  function thatch(w, d, h, x, y, z) {
    const g = new THREE.Group();
    g.add(M(frustumGeo(w, d, w - d * 0.55, d * 0.22, h), C.strawD, x, y, z, { t: 0.02 }));
    g.add(M(frustumGeo(w - 0.1, d - 0.1, w - d * 0.6, d * 0.18, h + 0.05), C.straw, x, y + 0.02, z, { t: 0.01 }));
    g.add(Y(d * 0.14, d * 0.14, w - d * 0.55, C.strawD, x, y + h + 0.03, z, { rz: HP, seg: 10, t: 0.008 }));
    for (let i = 1; i < 5; i++) g.add(S(0.025, 0.02, d * (1 - i * 0.12), 0x5a4a30, x - w / 2 + i * w / 5, y + h * 0.5, z, { rx: 0, t: 0.001, edges: false }));
    return g;
  }
  function hanjiDoor(w, h, x, y, z, ry, lit) {
    const d = new THREE.Group(), f = C.pinewoodD;
    add(d, B(w, 0.05, 0.05, f, 0, h, 0), B(w, 0.05, 0.05, f, 0, 0, 0), B(0.05, h, 0.05, f, -w / 2, h / 2, 0), B(0.05, h, 0.05, f, w / 2, h / 2, 0), B(0.035, h, 0.04, f, 0, h / 2, 0));
    for (let i = 1; i < 6; i++) d.add(S(w - 0.06, 0.012, 0.02, f, 0, h * i / 6, 0.005, { edges: false, t: 0.0005 }));
    d.add(M(new THREE.PlaneGeometry(w - 0.06, h - 0.06), lit ? new THREE.MeshBasicMaterial({ color: 0xf0c878 }) : T.mat(0xece2c8), 0, h / 2, 0.012, { ink: false }));
    d.position.set(x, y, z); d.rotation.y = ry; return d;
  }
  R('choga-samkan', {
    name: '홍제리 복술가 초가 삼칸(ㄱ자)', room: '19 홍제리 복술가 초가', kind: 'floor', size: [8.4, 3.84, 6.4],
    desc: '원작 28장 「마을에서 한참 떨어짐, 개천 하나 건넌 산비탈에 외따로 선 초가 삼칸」, 「건넌방 문에 친 발(簾), 마루, 소경 주인이 긴 담뱃대를 마루 끝에 툭툭」, 「뜰 저편에 부엌과 안방, 안방 문에 희미한 등불」, 「지붕 위 박꽃이 "소복한 여인처럼 요염하고도 청초"」. ㄱ자 초가: 안채(부엌 한 칸 + 안방 한 칸, 남향)와 동쪽 끝에서 남쪽으로 꺾인 건넌방 한 칸(서향, 앞에 툇마루), 흙벽과 소나무 기둥, 창호지 문, 부엌 판자문, 흙 굴뚝, 묵은 초가지붕 위 박넝쿨과 흰 박꽃·박. 배치(ㄱ자)·치수는 고증 추정. 상태: o.lamp=false 면 안방 문에 불빛이 없다(기본 희미한 등불), o.bal=false 면 건넌방 발을 걷는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), in2 = new THREE.Group(), wallH = 1.9, mud = C.mud;
      // 안채: x -3.6 ~ 1.2, z -1.2 ~ 1.2 / 건넌방: x 1.2 ~ 3.6, z 1.2 ~ 3.6 (+ 안채 동쪽 칸 x 1.2~3.6, z -1.2~1.2 는 건넌방 뒤 광)
      add(in2, L(7.4, 0.35, 2.6, C.granite, -0.0, 0.175, 0), L(2.6, 0.35, 2.4, C.granite, 2.4, 0.175, 2.4));
      add(in2, L(7.2, wallH, 0.2, mud, 0, 0.35 + wallH / 2, -1.1), L(0.2, wallH, 2.4, mud, -3.5, 0.35 + wallH / 2, 0), L(0.2, wallH, 4.8, mud, 3.5, 0.35 + wallH / 2, 1.2), L(2.4, wallH, 0.2, mud, 2.4, 0.35 + wallH / 2, 3.5));
      add(in2, L(2.3, wallH, 0.15, mud, -2.4, 0.35 + wallH / 2, 1.1), L(2.3, 0.5, 0.15, mud, 0, 0.35 + wallH - 0.25, 1.1), L(0.15, wallH, 2.3, mud, 1.25, 0.35 + wallH / 2, 2.4), L(0.15, wallH, 2.3, mud, 1.25, 0.35 + wallH / 2, 0.0));
      [[-3.6, -1.2], [-1.2, -1.2], [1.2, -1.2], [3.6, -1.2], [-3.6, 1.2], [-1.2, 1.2], [1.2, 1.2], [3.6, 1.2], [1.2, 3.6], [3.6, 3.6]].forEach(([x, z]) => in2.add(Y(0.09, 0.1, wallH, C.pinewoodD, x, 0.35 + wallH / 2, z, { seg: 8, t: 0.005 })));
      add(in2, B(1.2, 1.5, 0.05, 0x6a5236, -2.4, 0.35 + 0.75, 1.19), S(0.04, 0.04, 0.04, C.iron, -2.0, 1.1, 1.22));
      in2.add(hanjiDoor(0.9, 1.3, -0.3, 0.55, 1.2, 0, o.lamp !== false));
      add(in2, B(0.8, 0.12, 0.4, C.granite, -0.3, 0.41, 1.45), B(0.6, 0.45, 2.4, C.pinewood, 0.95, 0.375, 2.4), B(0.6, 0.06, 2.4, 0x9a7a4e, 0.95, 0.6, 2.4, { t: 0.003 }));
      in2.add(hanjiDoor(0.9, 1.3, 1.25, 0.6, 2.4, -HP, false));
      if (o.bal !== false) { in2.add(Y(0.012, 0.012, 1.0, C.bamboo, 1.22, 1.95, 2.4, { rx: HP, seg: 6 })); in2.add(B(0.01, 1.25, 1.0, 0xc8b070, 1.2, 1.32, 2.4, { t: 0.002, edges: false })); }
      add(in2, L(0.45, 1.2, 0.45, mud, -3.2, 0.6, -1.55), Y(0.12, 0.15, 0.4, 0x7a6a54, -3.2, 1.4, -1.55, { seg: 8 }));
      in2.add(thatch(8.2, 3.4, 1.55, 0, 0.35 + wallH - 0.1, 0));
      in2.add(thatch(3.4, 3.4, 1.4, 2.4, 0.35 + wallH - 0.12, 2.6));
      const r = rng(28);
      for (let i = 0; i < 6; i++) in2.add(rod([-2.5 + i * 0.7, 3.2, -0.6 + r() * 0.4], [-2.2 + i * 0.7, 3.25, 0.6 + r() * 0.4], 0.012, 0x5a7a3a));
      for (let i = 0; i < 10; i++) in2.add(blob(0.18, 0x4a7a3a, -2.8 + r() * 4.2, 3.1 + r() * 0.35, -0.9 + r() * 1.8, 200 + i, [1.2, 0.35, 1.2]));
      for (let i = 0; i < 9; i++) in2.add(M(new THREE.CircleGeometry(0.05, 5), T.mat(0xf4f2ea), -2.6 + r() * 4, 3.32 + r() * 0.3, -0.8 + r() * 1.6, { rx: -HP + 0.3, ink: false }));
      [[-1.6, 3.25, 0.3], [0.4, 3.3, -0.4]].forEach(([x, y, z]) => in2.add(ball(0.2, 0xdfe6c8, x, y, z, { s: [1, 0.85, 1] })));
      in2.position.set(0, 0, -1.2); g.add(in2);
      return g;
    },
  });
  R('ssarimun', {
    name: '싸리문과 ‘복술가 박영태’ 간판', room: '19 홍제리 복술가 초가', kind: 'floor', size: [1.49, 1.9, 0.16],
    desc: '원작 28장 「싸리문 옆에 조그만 널판자 간판 "복술가(卜術家) 박영태"」(같은 장 안에서 문영태·박영택으로도 나오지만 간판은 박영태 — 노트 1-3). 싸리 가지를 엮어 만든 사립문 한 짝과 굽은 통나무 문기둥 둘, 새끼로 묶은 돌쩌귀, 오른쪽 기둥에 못 박은 세로 널판자 간판(먹글씨). 간판 글씨 배치는 고증 추정. 상태: o.open 이면 사립문이 안쪽으로 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      [-0.68, 0.68].forEach((x) => g.add(rod([x, 0, 0], [x + (x < 0 ? 0.03 : -0.02), 1.9, 0], 0.06, C.bark, { r2: 0.045 })));
      const gate = new THREE.Group();
      for (let i = 0; i < 22; i++) gate.add(rod([0.03 + i * 0.055, 0.05, 0], [0.03 + i * 0.055 + (i % 3 - 1) * 0.02, 1.55, 0], 0.008, i % 2 ? 0x8a6a42 : 0x7a5a36));
      [0.3, 0.8, 1.3].forEach((y) => gate.add(rod([0, y, 0.015], [1.2, y + 0.02, 0.015], 0.012, 0x6a4a2a)));
      gate.position.set(-0.62, 0.05, 0); gate.rotation.y = o.open ? -1.2 : 0; g.add(gate);
      [0.5, 1.3].forEach((y) => g.add(tor(0.06, 0.012, C.straw, -0.64, y, 0, { rx: HP, t: 0.001 })));
      g.add(B(0.14, 0.62, 0.025, 0x9a7a52, 0.68, 1.35, 0.07));
      g.add(vsheet(0.13, 0.6, TX('bokseul', 52, 240, (x, w, h) => { agePaper(x, w, h, '#9a7a52', 4, 4, '40,24,10'); vwrite(x, ['복술가'], { right: w / 2, top: 10, size: 22, lh: 1.15, color: '#1a1410', weight: 'bold' }); vwrite(x, ['박영태'], { right: w / 2, top: 100, size: 28, lh: 1.2, color: '#1a1410', weight: 'bold' }); }), 0.68, 1.35, 0.0835));
      return g;
    },
  });
  R('ulbaja-oksusu', {
    name: '울바자와 옥수수·답싸리', room: '19 홍제리 복술가 초가', kind: 'floor', size: [3.0, 2.2, 1.0],
    desc: '원작 28장 「울파주(울타리) 안 옥수수 잎이 황혼에 팔락」, 「답싸리와 화초나무 무성한 그리 좁지 않은 뜰」. 수수깡·싸리를 엮어 세운 울바자 한 칸(3m, 높이 1.5m), 안쪽(+z)에 한여름 옥수수 다섯 대(수염 달린 이삭), 발치에 답싸리 덤불. 상태: o.corn=false 면 울바자만.',
    build: (o = {}) => {
      const g = new THREE.Group();
      for (let i = 0; i < 4; i++) g.add(rod([-1.5 + i * 1.0, 0, -0.3], [-1.5 + i * 1.0, 1.6, -0.3], 0.03, C.bark));
      for (let i = 0; i < 40; i++) g.add(rod([-1.48 + i * 0.075, 0, -0.32], [-1.48 + i * 0.075 + (i % 2 ? 0.02 : -0.02), 1.5, -0.32], 0.007, i % 3 ? 0xb8a070 : 0x9a8458));
      [0.4, 1.1].forEach((y) => g.add(rod([-1.5, y, -0.29], [1.5, y, -0.29], 0.012, 0x6a4a2a)));
      if (o.corn !== false) for (let i = 0; i < 5; i++) { const x = -1.2 + i * 0.6, z = 0.15 + (i % 2) * 0.15; g.add(rod([x, 0, z], [x + 0.03, 2.1, z], 0.016, 0x7a9a4a)); for (let k = 0; k < 4; k++) { const a = k * 1.7 + i; g.add(B(0.05, 0.004, 0.55, 0x6a8a3a, x + Math.cos(a) * 0.22, 0.7 + k * 0.35, z + Math.sin(a) * 0.22, { ry: -a + HP, rx: 0.5, t: 0.001, edges: false })); } g.add(M(new THREE.CylinderGeometry(0.03, 0.035, 0.18, 8), T.mat(0x9aaa5a), x + 0.05, 1.2, z, { rz: -0.3, t: 0.001 })); g.add(rod([x + 0.07, 1.29, z], [x + 0.1, 1.36, z], 0.006, 0x8a5a3a)); }
      [[-0.9, 0.35], [0.6, 0.45]].forEach(([x, z], i) => g.add(blob(0.32, 0x4a6a32, x, 0.3, z, 300 + i, [1.2, 0.9, 1])));
      return g;
    },
  });
  R('anbang-araetmok', {
    name: '안방 아랫목(요·자리·반닫이)', room: '19 홍제리 복술가 초가 안방', kind: 'floor', size: [2.4, 0.76, 2.4],
    desc: '원작 28장 「안방 광경: 아랫목에 누운 여인」(인물·시신은 만들지 않는다), 「손으로 자리 밑을 가리키고 절명」, 「자리 밑에서 은몽의 유서 봉투」. 그을린 아랫목이 있는 콩기름 장판 한 칸(2.4m 사방), 아랫목에 깐 돗자리와 무명 요, 개켜 밀어 둔 이불, 수놓은 베개, 윗목 벽 쪽 소나무 반닫이(무쇠 장석). 반닫이 위가 예쁜이의 점자 책 자리. 살림 구성은 고증 추정. 상태: o.letter 이면 자리 밑에서 유서 봉투 귀퉁이가 비죽 나온다(기본 true).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(2.4, 0.04, 2.4, C.jangpan, 0, 0.02, 0, { t: 0.004, edges: false }), flat(2.38, 2.38, jangpanTex('araet'), 0, 0.0405, 0));
      add(g, S(1.0, 0.008, 1.9, 0xc8b070, -0.55, 0.045, 0.1, { t: 0.001 }), B(0.9, 0.06, 1.8, 0xe8e0cc, -0.55, 0.079, 0.1, { t: 0.004 }), B(0.86, 0.02, 1.7, 0x9a5a5a, -0.55, 0.115, 0.15, { t: 0.002 }));
      add(g, B(0.9, 0.18, 0.4, 0x5a6a8a, -0.55, 0.13, 0.95, { t: 0.004 }), Y(0.08, 0.08, 0.4, 0xe8e0cc, -0.55, 0.19, -0.7, { rz: HP, seg: 12 }), Y(0.081, 0.081, 0.02, 0x8a3a2a, -0.35, 0.19, -0.7, { rz: HP, seg: 12, t: 0.001 }), Y(0.081, 0.081, 0.02, 0x8a3a2a, -0.75, 0.19, -0.7, { rz: HP, seg: 12, t: 0.001 }));
      add(g, B(0.9, 0.7, 0.42, C.pinewood, 0.65, 0.41, -0.95), B(0.92, 0.04, 0.44, C.pinewoodD, 0.65, 0.78, -0.95), S(0.36, 0.3, 0.01, C.pinewoodD, 0.65, 0.5, -0.735), S(0.12, 0.1, 0.012, C.iron, 0.65, 0.6, -0.728), S(0.06, 0.06, 0.012, C.iron, 0.4, 0.66, -0.728), S(0.06, 0.06, 0.012, C.iron, 0.9, 0.66, -0.728));
      if (o.letter !== false) add(g, S(0.12, 0.012, 0.22, 0xd8c8a0, -0.08, 0.052, -0.45, { ry: 0.4, t: 0.001 }));
      return at(g, 0.65, 0.8, -0.95);
    },
  });
  R('deungjan', {
    name: '등잔걸이와 사기 등잔', room: '19 홍제리 복술가 초가 안방', kind: 'floor', size: [0.26, 0.64, 0.26],
    desc: '원작 28장 「안방 문에 희미한 등불」. 전기가 들지 않았을 1930년대 경성 교외 초가의 등잔: 소나무 등잔걸이(네모 받침, 기둥, 위 받침대), 흰 사기 등잔에 석유 심지, 받침대 아래 걸린 작은 성냥갑 자리. 고증 추정. 상태: o.lit 이면 심지에 불꽃(기본 켜짐).',
    build: (o = {}) => {
      const g = new THREE.Group(), lit = o.lit !== false;
      add(g, B(0.26, 0.04, 0.26, C.pinewoodD, 0, 0.02, 0), Y(0.02, 0.025, 0.5, C.pinewood, 0, 0.29, 0, { seg: 8 }), B(0.16, 0.025, 0.16, C.pinewoodD, 0, 0.55, 0), B(0.1, 0.02, 0.06, C.pinewoodD, 0, 0.3, 0.04));
      add(g, lathe([[0.03, 0], [0.045, 0.02], [0.04, 0.04], [0.012, 0.05], [0.006, 0.06], [0, 0.06]], C.porcelain, 0, 0.5625, 0, { t: 0.001 }), sY(0.002, 0.002, 0.012, 0x3a3a3a, 0, 0.628, 0));
      if (lit) g.add(M(new THREE.SphereGeometry(0.008, 8, 6), FLAME, 0, 0.642, 0, { s: [1, 2.2, 1], ink: false }));
      return g;
    },
  });
  R('damaetdae', {
    name: '긴 담뱃대와 놋재떨이', room: '19 홍제리 복술가 초가(건넌방 마루)', kind: 'hand', size: [1.06, 0.06, 0.22],
    desc: '원작 28장 「소경 주인(40 될락 말락)이 긴 담뱃대를 마루 끝에 툭툭」 — 주인 박영태의 손때 묻은 물건. 놋쇠 대통과 물부리를 단 대나무 장죽(길이 약 1m)과 놋쇠 재떨이. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, rod([-0.46, 0.012, 0], [0.42, 0.012, 0], 0.006, C.bamboo), lathe([[0.008, 0], [0.016, 0.01], [0.016, 0.03], [0, 0.03]], C.brass, -0.48, 0.0, 0, { t: 0.001 }), Y(0.007, 0.005, 0.1, C.brass, 0.47, 0.012, 0, { rz: HP, seg: 8 }));
      add(g, lathe([[0.0, 0], [0.08, 0.005], [0.09, 0.03], [0.1, 0.04], [0.085, 0.04], [0.075, 0.012], [0, 0.012]], C.brass, -0.3, 0, 0.1, { t: 0.002 }));
      return g;
    },
  });
  R('santong', {
    name: '산통과 엽전', room: '19 홍제리 복술가 초가(건넌방 마루)', kind: 'hand', size: [0.16, 0.26, 0.1],
    desc: '복술가 박영태의 점구: 놋쇠 테를 두른 나무 산통에 꽂힌 산가지 여덟, 옆에 엽전 셋. 원작은 점구를 묘사하지 않는다 — 직업(간판 「卜術家」)과 그의 일상을 보여 주는 고증 추정(예쁜이의 남편으로서 존중해 다룬다).',
    build: () => {
      const g = new THREE.Group();
      add(g, Y(0.032, 0.034, 0.18, 0x6a4a2a, -0.03, 0.09, 0, { seg: 14 }), tor(0.034, 0.004, C.brass, -0.03, 0.02, 0, { rx: HP, t: 0.001 }), tor(0.033, 0.004, C.brass, -0.03, 0.17, 0, { rx: HP, t: 0.001 }));
      for (let i = 0; i < 8; i++) { const a = i * 0.78; g.add(rod([-0.03 + Math.cos(a) * 0.015, 0.15, Math.sin(a) * 0.015], [-0.03 + Math.cos(a) * 0.022, 0.255, Math.sin(a) * 0.022], 0.003, 0xd8c8a0)); }
      [[0.04, 0.02], [0.07, -0.02], [0.06, 0.035]].forEach(([x, z], i) => add(g, sY(0.012, 0.012, 0.0015, C.bronze, x, 0.001 + i * 0.0015, z, { seg: 14 }), S(0.005, 0.002, 0.005, 0x2a2018, x, 0.002 + i * 0.0015, z, { ink: false })));
      return g;
    },
  });
  R('jeomja-chaek', {
    name: '예쁜이의 점자 책', room: '19 홍제리 복술가 초가 안방(반닫이 위)', kind: 'hand', size: [0.42, 0.04, 0.3],
    desc: '원작 28·29장: 예쁜이는 날 때부터 앞을 보지 못했고, 서울 맹아학원(盲啞學院)을 거쳐 박영태에게 시집갔다. 예쁜이를 바꿔치기의 도구가 아니라 자기 살림을 가진 사람으로 남기기 위한 소품: 두꺼운 마분지에 오돌토돌한 점이 찍힌 점자 책을 펼쳐 두었다(1926년 박두성이 펴낸 한글 점자 「훈맹정음」 시절 — 고증 추정, 원작에 없음). 게임: 안방의 여인이 이 책을 읽지 못했다는 차이로 은몽과 예쁜이를 가르는 단서(추정).',
    build: () => {
      const tex = TX('jeomja', 512, 360, (x, w, h) => { agePaper(x, w, h, '#d8c8a4', 11, 4); x.fillStyle = 'rgba(40,30,20,.22)'; x.fillRect(w / 2 - 2, 0, 4, h); const r = rng(2); for (let row = 0; row < 14; row++) for (let c = 0; c < 18; c++) { const ox = 18 + c * 26 + (c >= 9 ? 16 : 0), oy = 20 + row * 24; for (let k = 0; k < 6; k++) if (r() > 0.5) { const px = ox + (k % 2) * 7, py = oy + Math.floor(k / 2) * 6; x.fillStyle = 'rgba(255,250,235,.9)'; x.beginPath(); x.arc(px - 1, py - 1, 2.2, 0, 7); x.fill(); x.fillStyle = 'rgba(90,70,40,.6)'; x.beginPath(); x.arc(px + 0.8, py + 0.8, 2, 0, 7); x.fill(); } } });
      return grp(S(0.42, 0.012, 0.3, 0x5a4a3a, 0, 0.006, 0, { t: 0.002 }), S(0.4, 0.026, 0.28, 0xd8c8a4, 0, 0.025, 0, { t: 0.001 }), flat(0.398, 0.278, tex, 0, 0.0382, 0));
    },
  });
  R('dokyak-geureut', {
    name: '엎어진 약그릇과 약봉지', room: '19 홍제리 복술가 초가 안방(아랫목 머리맡)', kind: 'hand', size: [0.21, 0.1, 0.19],
    desc: '원작 28·29장 은몽의 음독(유서엔 「독약 ××」, 이름이 가려짐). 수위: 음독 장면은 보여 주지 않고 상징물로만 — 머리맡에 엎어진 흰 사기 종지, 장판에 번진 얼룩, 펼쳐 둔 빈 약봉지(종이). 약 이름은 원문대로 쓰지 않는다.',
    build: () => {
      const g = new THREE.Group();
      g.add(M(new THREE.SphereGeometry(0.045, 16, 8, 0, PI * 2, 0, PI / 2), T.mat(C.porcelain, { side: THREE.DoubleSide }), -0.04, 0.04, 0, { rx: 2.0, t: 0.001 }));
      g.add(M(new THREE.CircleGeometry(0.06, 14), T.mat(0x7a5a3a, { transparent: true, opacity: 0.55 }), 0.0, 0.0015, 0.03, { rx: -HP, s: [1.4, 1, 1], ink: false }));
      add(g, S(0.09, 0.001, 0.09, 0xf0ead8, 0.07, 0.002, -0.04, { ry: 0.4, t: 0.0004 }), S(0.004, 0.0012, 0.09, 0xd8d0c0, 0.07, 0.0026, -0.04, { ry: 1.185, ink: false }));
      return g;
    },
  });
  R('jinjja-yuseo', {
    name: '은몽의 진짜 유서(원고지 약 30매)', room: '19 홍제리 복술가 초가 안방(자리 밑)', kind: 'hand', size: [0.4, 0.03, 0.28],
    desc: '원작 28장 「"……수……일……씨 ── 유……유서(遺書)……" 손으로 자리 밑을 가리키고 절명」, 29장 「원고지 약 30매, 복수 동기·범죄 수단·오상억 관계·유불란 추리에 쫓긴 공포를 섬세하고 센티멘털한 필치로」, 작가가 옮긴 대목 「청년화가 김수일씨는 저의 영원한 애인 … 저는 탐정 유불란을 미워했으나 화가 김수일을 미워하지 않았읍니다.」. 두툼한 누런 봉투와 실로 철한 원고지 묶음, 맨 윗장에 그 대목(인용 원문, 앞뒤는 생략). 상태: o.open=false 면 봉한 봉투만.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, S(0.12, 0.016, 0.25, 0xc8a878, -0.13, 0.008, 0, { ry: 0.08, t: 0.001 }));
      if (o.open === false) return g;
      add(g, S(0.2, 0.012, 0.27, C.wongoji, 0.09, 0.006, 0, { ry: -0.04, t: 0.0008 }), flat(0.198, 0.268, wongojiTex('yuseo', '청년화가 김수일씨는 저의 영원한 애인……저는 탐정 유불란을 미워했으나 화가 김수일을 미워하지 않았읍니다.', { seed: 41, ink: '#1a2a5a', jit: 0.06 }), 0.09, 0.0125, 0, { rz: 0.04 }), rod([0.0, 0.013, -0.12], [0.0, 0.013, 0.12], 0.0012, 0x8a3a2a));
      return g;
    },
  });
})();
