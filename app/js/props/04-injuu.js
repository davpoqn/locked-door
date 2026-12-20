// 〈음수〉 소품 — 원작: 陰獣 (江戸川乱歩, 1928). 근거: research/originals/04-injuu.md, design/themes/04-injuu.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0·y=0은 방바닥.
// 매다는 소품(전등)과 천장판 구간은 밑면 y=0으로 만들고, 설계서에 적은 높이(천장 높이 - 소품 높이)에 올린다.
// 글자는 青空文庫 원문 표기 그대로 쓴다. 원작에 없는 글자(주소·간판 등)는 설계서에 "고증 추정"으로 적었다.
(() => {
  const T = G.Toon;
  const ID = '04-injuu';
  G.PropLib.theme(ID, { title: '음수', desc: '쇼와 초기 도쿄 — 아사쿠사 山の宿 오야마다 저택(일본관·서양관)과 천장 위, 아즈마바시 기선 발착소, 根岸 御行の松의 土蔵' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, HP = PI / 2;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    sugi: 0xa57b52, sugiOld: 0x8a6a4c, sugiL: 0xc8a77c, hinoki: 0xd4b88c, matsu: 0x86664a, matsuD: 0x5e4834,
    keyaki: 0x74482a, shitan: 0x4a2219, kiri: 0xd6c39c, kuwa: 0x86592f, urushi: 0x1f1915, shu: 0x9a3a2a,
    sunakabe: 0xc2ab84, shikkui: 0xe8e1cf, tatami: 0xc4b27c, heri: 0x2b2722, shoji: 0xeee8d8, fusuma: 0xe2d6b8,
    brass: 0xb08d4a, brassD: 0x7a6232, iron: 0x34312d, nickel: 0xb9b8b0, silver: 0xc3c4c2, copper: 0x9a5f3c, gold: 0xc4a24c,
    mahog: 0x4a2a1c, mahogD: 0x33190f, oak: 0x7b5634, oakD: 0x5a3c24, walnut: 0x4f3524, plaster: 0xe2d6bc, ivory: 0xddd5c0,
    leather: 0x5b3a26, leatherK: 0x231d19, oxblood: 0x5a2a22, velvet: 0x5e3134, velvetG: 0x45503f, moquette: 0x6b6158,
    linen: 0xe8e2d4, white: 0xf1eee6, cloth: 0x8d846f, concrete: 0x9a968d, concreteD: 0x7d7a73, stone: 0x8b8880,
    water: 0x3b4a44, waterD: 0x26302c, dust: 0x9a9286, paper: 0xece4cf, kraft: 0xb08a5a, sumi: 0x1d1a17,
    glove: 0x4a3121, gloveL: 0x8a7458, btn: 0x7c7e7f, wig: 0x161413, navy: 0x2b3242, black: 0x151515, porcelain: 0xf2efe8,
    milk: 0xefeee6, tar: 0x2a2622, tin: 0x6b6e6a, straw: 0xb49a62, leaf: 0x3f5a38, leafD: 0x2f4a33,
  };
  const GLASS = T.mat(0xc9dadb, { transparent: true, opacity: 0.24, depthWrite: false });
  const GLASSG = T.mat(0x3d5a3e, { transparent: true, opacity: 0.85 });          // 녹색 병유리
  const MIRROR = T.mat(0xaebcc2, { emissive: 0x18242a });
  const SHADE = T.mat(C.milk, { side: THREE.DoubleSide });                       // 乳白 유리갓(안팎)
  const DARK = new THREE.MeshBasicMaterial({ color: 0x0b0a09 });

  // ---------- 도우미 ----------
  const add = (g, ...ps) => { ps.forEach((p) => p && g.add(p)); return g; };
  const grp = (...ps) => add(new THREE.Group(), ...ps);
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  const B = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.008 }, o));   // 가구 부품
  const S = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.0025 }, o)); // 손 소품 부품
  const L = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.014 }, o));  // 건물 구조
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
  // 선반 회전체: 윤곽점이 위→아래로 적혀도 바깥면이 앞면이 되게 아래→위로 맞춘다(외곽선 껍질이 갓을 덮지 않게)
  const lathe = (pts, c, x, y, z, o = {}) => { const q = pts[0][1] > pts[pts.length - 1][1] ? pts.slice().reverse() : pts; return M(new THREE.LatheGeometry(q.map(([a, b]) => new THREE.Vector2(Math.max(0, a), b)), o.seg || 20), c, x, y, z, o); };
  const tor = (r, tube, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(r, tube, o.rs || 6, o.ts || 20, o.arc || PI * 2), c, x, y, z, o);
  // a→b 를 잇는 원기둥(다리·살·실)
  function rod(a, b, r, c, o = {}) {
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const d = Bv.clone().sub(A), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 !== undefined ? o.r2 : r, r, len, o.seg || 10), c && c.isMaterial ? c : T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? Math.min(0.004, r * 0.5) : o.t, false);
    return m;
  }
  // a→b 방향으로 길게 놓인 각재(서까래·널)
  function plank(a, b, w, h, c, o = {}) {
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, A.distanceTo(Bv)), T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5); m.lookAt(Bv);
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.006 : o.t, o.edges !== false);
    return m;
  }
  // 단면(u=-z, v=y)을 x 방향으로 len 만큼 밀어낸 덩어리
  function prism(pts, len, c, x = 0, o = {}) {
    const s = new THREE.Shape(); pts.forEach(([u, v], i) => (i ? s.lineTo(-u, v) : s.moveTo(-u, v)));
    const m = M(new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }), c, x - len / 2, 0, 0, o);
    m.rotation.y = HP; return m;
  }
  const glass = (w, h, d, x, y, z, o) => T.box(w, h, d, 0, x, y, z, Object.assign({ mat: GLASS, ink: false, shadow: false }, o));
  const TX = (k, w, h, f) => T.canvasTex('injuu-' + k, w, h, f);
  const vsheet = (w, h, tex, x, y, z, o) => T.sheet(w, h, tex, x, y, z, Object.assign({ ink: false }, o));       // 세운 면(+z)
  const flat = (w, d, tex, x, y, z, o = {}) => T.sheet(w, d, tex, x, y, z, Object.assign({ rx: -HP, ink: false }, o)); // 눕힌 면(+y), 글 윗변은 -z
  function bsheet(w, h, matOpt, x, y, z, o = {}) {        // 빛을 안 받는 면(창밖·투명 무늬)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(Object.assign({ side: THREE.DoubleSide }, matOpt)));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  const aSheet = (w, h, tex, x, y, z, o = {}) => bsheet(w, h, { map: tex, transparent: true, depthWrite: false, opacity: o.opacity === undefined ? 1 : o.opacity }, x, y, z, o);
  function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }

  // ---------- 글자·종이 ----------
  const MIN = '"Gowun Batang",serif';
  const GOTH = '"Gowun Dodum",sans-serif';
  // 줄 바꿈: n 자씩 자르되 、。」 로 시작하는 줄은 만들지 않는다
  function wrapV(str, n) {
    const out = [];
    str.split('\n').forEach((para) => {
      const ch = Array.from(para); let i = 0;
      if (!ch.length) { out.push(''); return; }
      while (i < ch.length) {
        const seg = ch.slice(i, i + n); i += n;
        while (i < ch.length && '、。」』）'.includes(ch[i])) { seg.push(ch[i]); i++; }
        out.push(seg.join(''));
      }
    });
    return out;
  }
  // 세로쓰기: cols 를 오른쪽부터 왼쪽으로
  function vwrite(x, cols, o) {
    const s = o.size, lh = s * (o.lh || 1.08), step = o.step || s * 1.45, r = rng(o.seed || 7);
    x.fillStyle = o.color || '#1d1a17';
    x.font = `${o.weight || ''} ${s}px ${o.font || MIN}`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    cols.forEach((line, i) => {
      const cx = o.right - i * step;
      let y = (o.top || 0) + s / 2;
      for (const ch of line) {
        if (ch === ' ' || ch === '　') { y += lh; continue; }
        const j = o.hand ? (r() - 0.5) * s * 0.12 : 0;
        if ('、。，．'.includes(ch)) x.fillText(ch, cx + s * 0.32, y - s * 0.3);
        else if ('\u30fc\u2015\u2026\u300c\u300d\u300e\u300f\uff08\uff09\u301c\uff1a-'.includes(ch)) { x.save(); x.translate(cx + j, y); x.rotate(HP); x.fillText(ch, 0, 0); x.restore(); }
        else if ('\u3083\u3085\u3087\u3063\u3041\u3043\u3045\u3047\u3049\u30e3\u30e5\u30e7\u30c3\u30a1\u30a3\u30a5\u30a7\u30a9'.includes(ch)) x.fillText(ch, cx + s * 0.12, y - s * 0.1);
        else if (o.hand) { x.save(); x.translate(cx + j, y); x.rotate((r() - 0.5) * 0.14); x.fillText(ch, 0, 0); x.restore(); }
        else x.fillText(ch, cx, y);
        y += lh;
      }
    });
  }
  function agePaper(x, w, h, base, seed, n = 6, tone = '120,90,40') {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${tone},${0.03 + r() * 0.05})`; x.beginPath(); x.arc(r() * w, r() * h, 6 + r() * w * 0.14, 0, 7); x.fill(); }
  }
  function scribble(x, x0, y0, len, seed, color = 'rgba(30,26,22,.75)') {   // 읽을 수 없는 잔글씨 한 줄(세로)
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = 1.2;
    let y = y0; x.beginPath(); x.moveTo(x0, y);
    while (y < y0 + len) { y += 2 + r() * 3; x.lineTo(x0 + (r() - 0.5) * 5, y); }
    x.stroke();
  }
  // 便箋 한 장: 세로 괘선 + 손글씨
  function binsenTex(k, text, o = {}) {
    return TX('binsen-' + k, 400, 560, (x, w, h) => {
      agePaper(x, w, h, o.base || '#efe8d6', o.seed || 3);
      x.strokeStyle = o.rule || 'rgba(160,70,60,.35)'; x.lineWidth = 1;
      for (let cx = 372; cx > 20; cx -= 27) { x.beginPath(); x.moveTo(cx, 26); x.lineTo(cx, h - 26); x.stroke(); }
      x.strokeRect(18, 26, w - 36, h - 52);
      vwrite(x, wrapV(text, o.n || 23), { right: 358, top: 34, size: 20, lh: 1.08, step: 27, color: o.ink || '#1e1a24', hand: true, seed: o.seed || 5 });
    });
  }
  // 櫛型 소인
  function postmark(x, cx, cy, r, office, date, time) {
    x.save(); x.strokeStyle = 'rgba(40,32,62,.72)'; x.fillStyle = 'rgba(40,32,62,.72)'; x.lineWidth = 2;
    x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
    x.beginPath(); x.moveTo(cx - r * 0.95, cy - r * 0.3); x.lineTo(cx + r * 0.95, cy - r * 0.3); x.moveTo(cx - r * 0.95, cy + r * 0.3); x.lineTo(cx + r * 0.95, cy + r * 0.3); x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `${Math.round(r * 0.42)}px ${MIN}`; x.fillText(office, cx, cy - r * 0.62);
    x.font = `${Math.round(r * 0.36)}px ${MIN}`; x.fillText(date, cx, cy); x.fillText(time, cx, cy + r * 0.62);
    x.restore();
  }
  function stamp(x, sx, sy, color = '#8e6b97') {     // 3전 우표(도안은 고증 추정)
    x.fillStyle = '#f3efe4'; x.fillRect(sx - 2, sy - 2, 38, 44);
    x.fillStyle = color; x.fillRect(sx, sy, 34, 40);
    x.fillStyle = '#efe6ee'; x.font = `9px ${MIN}`; x.textAlign = 'center'; x.fillText('우편', sx + 17, sy + 10); x.font = `bold 11px ${MIN}`; x.fillText('3전', sx + 17, sy + 32);
    x.strokeStyle = '#efe6ee'; x.lineWidth = 1; x.beginPath(); x.arc(sx + 17, sy + 20, 6, 0, 7); x.stroke();
  }
  // 和封筒 앞면
  function envTex(k, o) {
    return TX('env-' + k, 180, 400, (x, w, h) => {
      agePaper(x, w, h, o.base || '#e9dfc6', o.seed || 11, 5);
      stamp(x, 12, 14);
      if (o.office) postmark(x, 40, 52, 30, o.office, o.date, o.time || '오후4-8');
      if (o.sokutatsu) {
        x.strokeStyle = '#b8352c'; x.lineWidth = 3; x.strokeRect(124, 12, 44, 104);
        vwrite(x, ['속달'], { right: 146, top: 26, size: 34, lh: 1.1, color: '#b8352c', font: GOTH, weight: 'bold' });
      }
      vwrite(x, [o.addr || ''], { right: o.sokutatsu ? 112 : 150, top: 128, size: 15, lh: 1.05, hand: true, seed: o.seed });
      vwrite(x, [o.name || ''], { right: 92, top: 120, size: 30, lh: 1.1, hand: true, seed: (o.seed || 1) + 3, weight: 'bold' });
    });
  }
  // 책등이 늘어선 면(책장 한 칸)
  function spinesTex(k, seed, pal, o = {}) {
    return TX('spines-' + k, 512, 128, (x, w, h) => {
      const r = rng(seed); x.fillStyle = '#16110d'; x.fillRect(0, 0, w, h);
      let px = 2;
      while (px < w - 4) {
        const bw = 10 + Math.floor(r() * 18), bh = h * (0.7 + r() * 0.3), c = pal[Math.floor(r() * pal.length)];
        x.fillStyle = c; x.fillRect(px, h - bh, bw - 1, bh);
        x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(px + bw - 3, h - bh, 2, bh);
        if (o.gold !== false && r() > 0.3) { x.fillStyle = 'rgba(206,172,90,.85)'; x.fillRect(px + 1, h - bh + 8, bw - 3, 2); x.fillRect(px + 1, h - 12, bw - 3, 2); }
        if (o.title && r() > 0.5) { x.fillStyle = 'rgba(230,220,190,.8)'; x.fillRect(px + bw / 2 - 2, h - bh + 16, 3, bh * 0.4); }
        px += bw + (r() > 0.85 ? 4 : 0);
      }
    });
  }
  // 나뭇결 판
  function grainTex(k, base, line, o = {}) {
    return TX('grain-' + k, 256, 256, (x, w, h) => {
      x.fillStyle = base; x.fillRect(0, 0, w, h);
      const r = rng(o.seed || 9); x.strokeStyle = line; x.lineWidth = 1;
      for (let i = 0; i < (o.n || 26); i++) {
        const y0 = r() * h; x.globalAlpha = 0.25 + r() * 0.4; x.beginPath(); x.moveTo(0, y0);
        for (let px = 0; px <= w; px += 32) x.lineTo(px, y0 + Math.sin(px / 40 + i) * (o.wave || 3));
        x.stroke();
      }
      x.globalAlpha = 1;
      if (o.seams) { x.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 1; i < o.seams; i++) x.fillRect(0, (h / o.seams) * i - 1, w, 2); }
    });
  }

  // ======================================================================
  // 0. 帝室博物館 陳列室(表慶館) — 一
  // ======================================================================
  const CASEW = 0x3b2a1e, CASED = 0x2a1d14;
  function bosatsu() {
    const g = new THREE.Group(), wood = 0x6c4a30, robe = 0x6a4c39, gold = 0x8f7a4a, face = 0x5f412a;
    add(g, Y(0.26, 0.27, 0.08, 0x3d2b1e, 0, 0.04, 0, { seg: 8 }), Y(0.21, 0.25, 0.08, 0x4a3424, 0, 0.12, 0, { seg: 8 }));
    g.add(lathe([[0.1, 0], [0.19, 0.02], [0.21, 0.06], [0.19, 0.1], [0.14, 0.12], [0, 0.12]], 0x5b412b, 0, 0.16, 0, { seg: 16 }));
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * PI * 2, p = ball(0.055, 0x6e5034, Math.cos(a) * 0.16, 0.24, Math.sin(a) * 0.16);
      p.scale.set(0.9, 0.55, 1.4); p.rotation.y = HP - a; g.add(p);
    }
    g.add(lathe([[0.09, 0], [0.12, 0.05], [0.125, 0.3], [0.112, 0.6], [0.108, 0.8], [0.135, 0.92], [0.125, 0.98], [0.07, 1.02], [0.035, 1.04], [0, 1.04]], robe, 0, 0.28, 0, { s: [1, 1, 0.72] }));
    add(g, ball(0.072, face, 0, 1.39, 0.005), Y(0.032, 0.044, 0.1, wood, 0, 1.5, 0), tor(0.07, 0.009, gold, 0, 1.42, 0, { rx: HP }));
    add(g, rod([-0.13, 1.27, 0], [-0.165, 0.86, 0.02], 0.028, robe), ball(0.028, face, -0.168, 0.84, 0.025));
    add(g, rod([0.13, 1.27, 0], [0.17, 1.03, 0.04], 0.028, robe), rod([0.17, 1.03, 0.04], [0.185, 1.2, 0.15], 0.025, robe), ball(0.027, face, 0.186, 1.22, 0.155));
    add(g, tor(0.13, 0.01, robe, 0, 0.82, 0.09, { arc: PI, rz: PI }), tor(0.15, 0.009, robe, 0, 0.62, 0.08, { arc: PI, rz: PI }));
    add(g, Y(0.2, 0.2, 0.012, wood, 0, 1.41, -0.1, { rx: HP, seg: 24 }), tor(0.2, 0.012, gold, 0, 1.41, -0.093));
    add(g, B(0.04, 0.012, 0.012, gold, 0, 0.98, 0.09), ball(0.02, gold, 0, 1.13, 0.085));    // 胸飾(금박 흔적)
    return g;
  }
  R('bosatsu-zou', {
    name: '목조 보살 입상', room: '0 제실박물관 진열실', kind: 'floor', size: [0.54, 1.62, 0.53],
    desc: '원작 一 「古めかしい木彫の菩薩像の、夢の様なエロティク」. 연화좌 위 입상, 오른손 시무외인, 두광. 채색이 바래 나뭇결이 드러남. 중앙 진열장 안에 들어간다.',
    build: () => bosatsu(),
  });

  function nafudaTex() {
    return TX('nafuda', 256, 128, (x, w, h) => {
      agePaper(x, w, h, '#ece6d4', 21, 3);
      x.strokeStyle = '#6a5a44'; x.lineWidth = 2; x.strokeRect(6, 6, w - 12, h - 12);
      x.fillStyle = '#1d1a17'; x.textAlign = 'center'; x.font = `bold 34px ${MIN}`; x.fillText('목조보살입상', w / 2, 58);
      x.font = `20px ${MIN}`; x.fillText('후지와라 시대', w / 2, 98);
    });
  }
  R('museum-nafuda', {
    name: '진열품 명찰', room: '0 제실박물관 진열실', kind: 'hand', size: [0.2, 0.07, 0.07],
    desc: '진열장 안의 작은 나무 받침 명찰. 글자 「木造菩薩立像 藤原時代」는 고증 추정(원작은 「木彫の菩薩像」만 적음).',
    build: () => {
      const g = new THREE.Group();
      g.add(S(0.2, 0.012, 0.06, CASEW, 0, 0.006, 0));
      const card = new THREE.Group(); card.add(S(0.19, 0.095, 0.004, 0x3a2a1e, 0, 0, 0), vsheet(0.18, 0.088, nafudaTex(), 0, 0, 0.0025));
      card.position.set(0, 0.045, 0.005); card.rotation.x = -0.75; g.add(card);
      return g;
    },
  });

  function reflTex() {    // 유리에 비친 丸髷 여인의 흐린 그림자(형체만)
    return TX('refl', 128, 300, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(42,40,50,.9)';
      x.beginPath(); x.ellipse(64, 34, 30, 17, 0, 0, 7); x.fill();
      x.beginPath(); x.ellipse(64, 62, 19, 23, 0, 0, 7); x.fill();
      x.beginPath(); x.moveTo(52, 82); x.lineTo(76, 82); x.lineTo(120, 130); x.lineTo(124, 300); x.lineTo(4, 300); x.lineTo(8, 130); x.closePath(); x.fill();
      x.fillStyle = 'rgba(200,190,170,.5)'; x.beginPath(); x.moveTo(52, 98); x.lineTo(64, 140); x.lineTo(76, 98); x.closePath(); x.fill();
    });
  }
  R('museum-center-case', {
    name: '중앙 독립 진열장', room: '0 제실박물관 진열실', kind: 'floor', size: [1.38, 2.7, 1.38],
    desc: '원작 一 「陳列棚の大きなガラスが冷く光り」. 마호가니색 틀에 사방 유리, 안에 목조 보살 입상과 명찰. 상태: o.statue=false 면 비운다, o.reflection 이면 앞유리에 등 뒤 丸髷 여인의 흐린 그림자가 비친다(프롤로그 연출).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(1.36, 0.08, 1.36, CASED, 0, 0.04, 0), B(1.3, 0.52, 1.3, CASEW, 0, 0.34, 0), B(1.34, 0.04, 1.34, CASED, 0, 0.62, 0), B(1.22, 0.02, 1.22, C.cloth, 0, 0.65, 0));
      [-1, 1].forEach((s) => { g.add(S(0.9, 0.3, 0.01, CASED, 0, 0.34, s * 0.652)); g.add(S(0.01, 0.3, 0.9, CASED, s * 0.652, 0.34, 0)); });
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.05, 1.86, 0.05, CASEW, sx * 0.615, 1.57, sz * 0.615))));
      g.add(glass(1.2, 1.86, 1.2, 0, 1.57, 0));
      add(g, B(1.32, 0.1, 1.32, CASEW, 0, 2.55, 0), B(1.38, 0.06, 1.38, CASED, 0, 2.63, 0), B(1.3, 0.04, 1.3, CASEW, 0, 2.68, 0));
      if (o.statue !== false) { const b = bosatsu(); b.position.y = 0.66; g.add(b); }
      const card = new THREE.Group(); card.add(S(0.15, 0.075, 0.004, 0x3a2a1e, 0, 0, 0), vsheet(0.14, 0.068, nafudaTex(), 0, 0, 0.0025));
      card.position.set(0.38, 0.7, 0.46); card.rotation.set(-0.7, -0.3, 0); g.add(card);
      if (o.reflection) g.add(aSheet(0.5, 1.15, reflTex(), 0.18, 1.5, 0.603, { opacity: 0.32 }));
      return at(g, 0, 1.4, 0.4);
    },
  });

  R('museum-wall-case', {
    name: '벽붙이 진열장', room: '0 제실박물관 진열실', kind: 'wall', size: [3.06, 2.7, 0.8],
    desc: '원작 一 「陳列棚の大きなガラス」. 폭 3m의 벽붙이 유리장, 아랫단은 닫힌 장, 안에 작은 불상 둘과 명찰, 바랜 천 배경. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(3.0, 0.08, 0.78, CASED, 0, 0.04, 0.39), B(2.96, 0.67, 0.72, CASEW, 0, 0.415, 0.37), B(3.02, 0.04, 0.78, CASED, 0, 0.77, 0.39));
      [-1, 0, 1].forEach((i) => g.add(S(0.86, 0.42, 0.01, CASED, i * 0.98, 0.42, 0.735)));
      add(g, B(2.96, 1.66, 0.02, 0x9a927c, 0, 1.62, 0.01), B(2.9, 0.02, 0.68, C.cloth, 0, 0.8, 0.38));
      [-1.475, -0.49, 0.49, 1.475].forEach((x) => g.add(B(0.05, 1.68, 0.05, CASEW, x, 1.63, 0.745)));
      [-1.475, 1.475].forEach((x) => g.add(B(0.05, 1.68, 0.05, CASEW, x, 1.63, 0.05)));
      g.add(glass(2.9, 1.66, 0.01, 0, 1.63, 0.745)); [-1, 1].forEach((s) => g.add(glass(0.01, 1.66, 0.68, s * 1.475, 1.63, 0.39)));
      add(g, B(3.02, 0.16, 0.78, CASEW, 0, 2.55, 0.39), B(3.06, 0.06, 0.8, CASED, 0, 2.66, 0.4));
      // 작은 좌상·불두
      const seated = (x) => grp(Y(0.1, 0.11, 0.05, 0x4a3424, x, 0.835, 0.38, { seg: 8 }), lathe([[0.1, 0], [0.11, 0.06], [0.07, 0.16], [0.06, 0.22], [0, 0.23]], 0x6c4a30, x, 0.86, 0.38), ball(0.045, 0x5f412a, x, 1.12, 0.385));
      add(g, seated(-0.95), seated(0.95));
      add(g, Y(0.05, 0.06, 0.18, 0x3d2b1e, 0, 0.9, 0.36), ball(0.08, 0x5f412a, 0, 1.06, 0.37), ball(0.04, 0x5f412a, 0, 1.15, 0.36));
      [-0.95, 0, 0.95].forEach((x) => g.add(flat(0.1, 0.05, nafudaTex(), x, 0.812, 0.62)));
      return g;
    },
  });

  R('museum-bench', {
    name: '진열실 긴 의자', room: '0 제실박물관 진열실', kind: 'floor', size: [1.8, 0.45, 0.45],
    desc: '전시실 가운데 놓인 떡갈나무 긴 의자, 녹색 가죽 깔개. 고증 추정(원작은 사람 없는 「ガランとした部屋」만 적음).',
    build: () => {
      const g = new THREE.Group();
      add(g, B(1.8, 0.04, 0.45, C.oakD, 0, 0.4, 0), B(1.7, 0.03, 0.38, 0x3f4a3a, 0, 0.435, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(lathe([[0.025, 0], [0.03, 0.05], [0.022, 0.12], [0.03, 0.2], [0.02, 0.3], [0.03, 0.38], [0, 0.38]], C.oakD, sx * 0.82, 0, sz * 0.18, { seg: 10 }))));
      add(g, B(1.6, 0.06, 0.03, C.oakD, 0, 0.34, 0.18), B(1.6, 0.06, 0.03, C.oakD, 0, 0.34, -0.18), B(0.03, 0.04, 0.34, C.oakD, -0.82, 0.12, 0), B(0.03, 0.04, 0.34, C.oakD, 0.82, 0.12, 0), B(1.6, 0.03, 0.03, C.oakD, 0, 0.12, 0));
      return g;
    },
  });

  R('museum-window', {
    name: '진열실 높은 창', room: '0 제실박물관 진열실', kind: 'wall', size: [2, 3.59, 0.36],
    desc: '표경관(表慶館) 진열실의 키 큰 창(창대 1.3m, 머리 4.8m, 반원 아치). 아래 두 단은 젖빛 유리, 위는 맑은 유리로 흐린 10월 하늘빛이 든다. 고증 추정. 상태: o.night 이면 바깥이 어둡다.',
    build: (o = {}) => {
      const g = new THREE.Group(), fr = 0x3a2c22, sky = o.night ? 0x1b2330 : 0xc7cfd2, frost = o.night ? 0x2a2f36 : 0xdfe2df;
      add(g, L(2.0, 0.08, 0.36, 0xd2cbbb, 0, 1.3, 0.18), L(0.2, 2.6, 0.32, 0xd8d2c2, -0.9, 2.6, 0.16), L(0.2, 2.6, 0.32, 0xd8d2c2, 0.9, 2.6, 0.16));
      const arch = new THREE.Shape(); arch.moveTo(-1.0, 0); arch.lineTo(-1.0, 0.95); arch.lineTo(1.0, 0.95); arch.lineTo(1.0, 0); arch.lineTo(0.8, 0); arch.absarc(0, 0, 0.8, 0, PI, false); arch.lineTo(-1.0, 0);
      g.add(M(new THREE.ExtrudeGeometry(arch, { depth: 0.32, bevelEnabled: false }), 0xd8d2c2, 0, 3.9, 0, { t: 0.01 }));
      g.add(bsheet(1.6, 1.0, { color: frost }, 0, 1.84, 0.06)); g.add(bsheet(1.6, 1.62, { color: sky }, 0, 3.15, 0.06));
      g.add(M(new THREE.CircleGeometry(0.8, 24, 0, PI), new THREE.MeshBasicMaterial({ color: sky, side: THREE.DoubleSide }), 0, 3.9, 0.06, { ink: false }));
      [-0.4, 0.4].forEach((x) => g.add(B(0.04, 2.6, 0.05, fr, x, 2.6, 0.08)));
      [1.36, 2.3, 3.0, 3.9].forEach((y) => g.add(B(1.6, 0.05, 0.05, fr, 0, y, 0.08)));
      g.add(tor(0.8, 0.025, fr, 0, 3.9, 0.08, { arc: PI }));
      return g;
    },
  });

  R('museum-pendant', {
    name: '진열실 천장등', room: '0 제실박물관 진열실', kind: 'floor', size: [0.38, 2.6, 0.38],
    desc: '높이 6m 천장에서 사슬로 2.4m 내려온 젖빛 유리 구형 전등. 밑면 y=0, 천장 6.0m 기준 3.4m 높이에 단다. 상태: o.lit 이면 켜진다(원작의 어둑한 전시실을 위해 기본은 꺼짐).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.09, 0.09, 0.04, C.brassD, 0, 2.58, 0), Y(0.008, 0.008, 2.25, C.brassD, 0, 1.45, 0), Y(0.035, 0.05, 0.08, C.brass, 0, 0.32, 0));
      g.add(lathe([[0.05, 0.36], [0.12, 0.33], [0.18, 0.22], [0.19, 0.16], [0.17, 0.07], [0.1, 0.01], [0, 0]], o.lit ? C.white : C.milk, 0, 0, 0, { seg: 24, mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xfff1d0 }) : SHADE }));
      return g;
    },
  });

  // ======================================================================
  // 1. 寒川の下宿 二階 八畳 — 一·二·十·十二
  // ======================================================================
  function genkouTex(k, cols, o = {}) {      // 400자 원고지(朱罫 20×20, 가운데 柱)
    return TX('genkou-' + k, 520, 368, (x, w, h) => {
      agePaper(x, w, h, '#f1ead8', o.seed || 31, 4);
      const red = 'rgba(184,82,58,.75)', cw = 22, top = 34, rows = 20, rh = 15;
      x.strokeStyle = red; x.lineWidth = 1;
      const col = (i) => (i < 10 ? w - 26 - i * cw : w - 26 - i * cw - 28);
      for (let i = 0; i < 20; i++) { x.strokeRect(col(i) - cw, top, cw, rows * rh); for (let j = 1; j < rows; j++) { x.beginPath(); x.moveTo(col(i) - cw, top + j * rh); x.lineTo(col(i), top + j * rh); x.stroke(); } }
      x.strokeRect(col(9) - cw - 28, top, 28, rows * rh);
      x.fillStyle = red; x.beginPath(); x.moveTo(w / 2 - 6, 150); x.lineTo(w / 2 + 6, 150); x.lineTo(w / 2, 158); x.fill();
      if (cols) {
        x.fillStyle = '#1d1a17'; x.font = `13px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle';
        cols.forEach((line, i) => { if (i >= 20) return; const cx = col(i) - cw / 2; Array.from(line).slice(0, 20).forEach((ch, j) => {
          if (ch === '　' || ch === ' ') return;
          if ('\u30fc\u300c\u300d\u2026'.includes(ch)) { x.save(); x.translate(cx, top + j * rh + rh / 2); x.rotate(HP); x.fillText(ch, 0, 0); x.restore(); } else x.fillText(ch, cx, top + j * rh + rh / 2);
        }); });
      }
      if (o.draw) o.draw(x, w, h);
    });
  }
  R('zatsukue', {
    name: '작업 책상(앉은뱅이책상)', room: '1 寒川의 하숙', kind: 'floor', size: [1.05, 0.7, 0.6],
    desc: '원작 二 「私は仕事机の傍に紫檀の長火鉢を置いていた」. 다다미에 앉아 쓰는 느티나무 座机(높이 33cm), 오른쪽 아래 서랍, 위에 400자 원고지 묶음·잉크병·펜과 놋쇠 탁상 전등. 상태: o.lit 이면 탁상 전등이 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.keyaki;
      add(g, B(1.05, 0.035, 0.6, k, 0, 0.3125, 0), B(0.98, 0.06, 0.02, k, 0, 0.265, 0.27), B(0.98, 0.06, 0.02, k, 0, 0.265, -0.27));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.045, 0.295, 0.045, k, sx * 0.48, 0.1475, sz * 0.25))));
      add(g, B(0.42, 0.09, 0.5, 0x6a3f22, 0.25, 0.25, 0), S(0.4, 0.075, 0.01, 0x7a4b2a, 0.25, 0.25, 0.255), tor(0.014, 0.0025, C.iron, 0.25, 0.235, 0.262, { arc: PI, rz: PI }));
      g.add(S(0.364, 0.012, 0.257, C.paper, -0.18, 0.336, 0.04, { edges: false }));
      g.add(flat(0.364, 0.257, genkouTex('desk', ['제3장', '　오에 슌데이의 주소를', '나는 혼다에게서 들었다']), -0.18, 0.343, 0.04));
      add(g, lathe([[0.025, 0], [0.028, 0.03], [0.012, 0.045], [0.01, 0.06], [0, 0.06]], 0x22303a, 0.12, 0.33, -0.15, { t: 0.002 }), sY(0.006, 0.006, 0.14, C.sumi, 0.06, 0.336, 0.15, { rz: HP, ry: 0.4 }));
      // 놋쇠 탁상 전등(乳白 갓)
      add(g, Y(0.06, 0.07, 0.025, C.brass, 0.4, 0.343, -0.18), Y(0.008, 0.008, 0.28, C.brass, 0.4, 0.49, -0.18));
      g.add(lathe([[0.03, 0.11], [0.06, 0.09], [0.1, 0.03], [0.11, 0]], 0, 0.4, 0.58, -0.18, { mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xfff1d0, side: THREE.DoubleSide }) : SHADE, t: 0.003 }));
      if (o.lit) g.add(T.glow(0xffe6b0, 0.04, 0.04, 0.04, 0.4, 0.6, -0.18));
      return at(g, -0.18, 0.35, 0.04);
    },
  });

  R('nagahibachi', {
    name: '자단 긴 화로', room: '1 寒川의 하숙', kind: 'floor', size: [0.88, 0.52, 0.54],
    desc: '원작 二 「紫檀の長火鉢」, 시즈코가 「両手の指を火鉢の縁へかけている」. 자단 상자에 재 칸·銅壺(물데우개)·五徳 위 鉄瓶·火箸, 오른쪽 猫板과 서랍 둘. 상태: o.lit 이면 숯불이 붉다(2월·에필로그 12월).',
    build: (o = {}) => {
      const g = new THREE.Group(), sh = C.shitan;
      add(g, B(0.88, 0.04, 0.54, 0x34160f, 0, 0.02, 0), B(0.86, 0.25, 0.03, sh, 0, 0.165, 0.245), B(0.86, 0.25, 0.03, sh, 0, 0.165, -0.245), B(0.03, 0.25, 0.46, sh, -0.415, 0.165, 0), B(0.03, 0.25, 0.46, sh, 0.415, 0.165, 0));
      add(g, B(0.86, 0.035, 0.06, sh, 0, 0.307, 0.24), B(0.86, 0.035, 0.06, sh, 0, 0.307, -0.24), B(0.06, 0.035, 0.42, sh, -0.4, 0.307, 0), B(0.27, 0.035, 0.42, sh, 0.27, 0.307, 0));
      add(g, B(0.03, 0.24, 0.42, sh, 0.12, 0.16, 0), B(0.52, 0.02, 0.42, 0xb9b3a6, -0.14, 0.27, 0, { edges: false }));
      [[-0.37, 0], [0.09, 0]].forEach(([x]) => g.add(S(0.02, 0.05, 0.42, C.copper, x, 0.27, 0)));
      add(g, B(0.13, 0.07, 0.13, C.copper, -0.33, 0.29, -0.15), Y(0.035, 0.035, 0.012, C.copper, -0.33, 0.33, -0.15), ball(0.01, C.brass, -0.33, 0.342, -0.15));
      g.add(tor(0.075, 0.006, C.iron, -0.12, 0.3, 0.03, { rx: HP }));
      [0, 2.1, 4.2].forEach((a) => g.add(rod([-0.12 + Math.cos(a) * 0.075, 0.3, 0.03 + Math.sin(a) * 0.075], [-0.12 + Math.cos(a) * 0.06, 0.27, 0.03 + Math.sin(a) * 0.06], 0.005, C.iron)));
      g.add(lathe([[0.04, 0], [0.085, 0.02], [0.095, 0.06], [0.08, 0.11], [0.045, 0.13], [0.03, 0.135], [0, 0.135]], 0x2a2724, -0.12, 0.305, 0.03, { seg: 18 }));
      add(g, rod([-0.03, 0.37, 0.03], [0.02, 0.41, 0.03], 0.009, 0x2a2724, { r2: 0.005 }), tor(0.07, 0.006, 0x2a2724, -0.12, 0.44, 0.03, { arc: PI }), Y(0.035, 0.035, 0.01, 0x2a2724, -0.12, 0.445, 0.03), ball(0.01, 0x2a2724, -0.12, 0.455, 0.03));
      add(g, rod([0.02, 0.27, -0.12], [0.06, 0.52, -0.16], 0.004, C.nickel), rod([0.035, 0.27, -0.13], [0.075, 0.52, -0.15], 0.004, C.nickel));
      [[-0.22, 0.12], [-0.26, -0.04], [-0.03, -0.1]].forEach(([x, z], i) => g.add(o.lit ? T.glow(i % 2 ? 0xd2542a : 0xe8702e, 0.05, 0.03, 0.04, x, 0.29, z) : S(0.05, 0.03, 0.04, 0x2a2522, x, 0.29, z)));
      [0.2, 0.1].forEach((y) => { g.add(S(0.25, 0.08, 0.01, 0x5a2a1e, 0.27, y, 0.265)); g.add(tor(0.011, 0.0025, C.brass, 0.27, y - 0.012, 0.272, { arc: PI, rz: PI })); });
      return at(g, 0.27, 0.33, 0);
    },
  });

  function meisenTex(k, a, b, c) {
    return TX('meisen-' + k, 128, 128, (x, w, h) => {
      x.fillStyle = a; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? b : c; x.fillRect(i * 16 + 2, 0, 9, h); }
      x.fillStyle = 'rgba(0,0,0,.08)'; for (let j = 0; j < h; j += 4) x.fillRect(0, j, w, 1);
    });
  }
  R('zabuton', {
    name: '방석', room: '1 寒川의 하숙 / 3 시즈코의 거실 / 11 불간', kind: 'floor', size: [0.55, 0.08, 0.59],
    desc: '銘仙 줄무늬 겉감의 방석, 네 귀에 술, 가운데 실매듭. 고증 추정(원작 二: 시즈코가 화로 맞은편에 「行儀よく坐って」). 상태: o.color 로 겉감 색(기본 감·밤색 줄).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.55, 0.07, 0.59, 0x6a3e34, 0, 0.035, 0, { edges: false, t: 0.006 }), flat(0.53, 0.57, meisenTex(o.color || 'a', '#5a3a36', '#7a4e3c', '#3a3448'), 0, 0.0705, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(ball(0.012, 0x7a2a22, sx * 0.27, 0.04, sz * 0.29))));
      g.add(tor(0.012, 0.004, 0x2a2420, 0, 0.074, 0, { rx: HP }));
      return g;
    },
  });

  R('honbako', {
    name: '본바코(책장 두 짝 포갬)', room: '1 寒川의 하숙', kind: 'floor', size: [0.9, 1.22, 0.33],
    desc: '작가 하숙의 오동나무 빛 本箱 두 짝 포갬, 미닫이 유리문. 안에 일본 책·양서와 잡지. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = 0x8a6038;
      [0, 0.61].forEach((y0, u) => {
        add(g, B(0.9, 0.025, 0.32, w, 0, y0 + 0.0125, 0), B(0.9, 0.025, 0.32, w, 0, y0 + 0.5875, 0), B(0.025, 0.6, 0.32, w, -0.4375, y0 + 0.3, 0), B(0.025, 0.6, 0.32, w, 0.4375, y0 + 0.3, 0), B(0.85, 0.57, 0.01, 0x5a3c24, 0, y0 + 0.3, -0.155));
        add(g, B(0.85, 0.02, 0.3, w, 0, y0 + 0.3, 0));
        [0.025, 0.31].forEach((yy, i) => g.add(vsheet(0.84, 0.25, spinesTex('hb' + u + i, 40 + u * 3 + i, ['#5a2a22', '#2f3a2a', '#6b5a3a', '#2a2a32', '#8a7a5a', '#4a3a2a']), 0, y0 + yy + 0.135, 0.12)));
        [-0.21, 0.21].forEach((x, i) => { add(g, glass(0.42, 0.55, 0.006, x, y0 + 0.3, 0.145 + i * 0.012), S(0.42, 0.02, 0.012, w, x, y0 + 0.035, 0.145 + i * 0.012), S(0.42, 0.02, 0.012, w, x, y0 + 0.565, 0.145 + i * 0.012), S(0.015, 0.55, 0.012, w, x + (i ? -0.2 : 0.2), y0 + 0.3, 0.145 + i * 0.012)); });
      });
      return g;
    },
  });

  R('ikou-vest', {
    name: '횃대와 겨울 양복 조끼', room: '1 寒川의 하숙', kind: 'floor', size: [1.54, 1.55, 0.45],
    desc: '원작 八 「あの品は今でも私の冬服のチョッキのポケットに入っている筈なのだ」. 검은 칠 衣桁에 감색 겨울 양복 윗도리와 조끼가 걸려 있고, 조끼 시계 주머니에 천장에서 주운 장식 단추가 들어 있다. 상태: o.empty 이면 옷을 걷는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.urushi;
      [-0.7, 0.7].forEach((x) => { add(g, B(0.06, 0.05, 0.45, k, x, 0.025, 0), B(0.04, 1.45, 0.04, k, x, 0.75, 0)); });
      add(g, B(1.5, 0.05, 0.06, k, 0, 1.5, 0), B(0.08, 0.04, 0.06, k, -0.73, 1.53, 0), B(0.08, 0.04, 0.06, k, 0.73, 1.53, 0), B(1.4, 0.035, 0.04, k, 0, 1.08, 0), B(1.4, 0.03, 0.03, k, 0, 0.2, 0));
      if (!o.empty) {
        add(g, B(0.56, 0.64, 0.05, C.navy, -0.28, 1.2, 0.04, { t: 0.006 }), B(0.6, 0.08, 0.1, C.navy, -0.28, 1.5, 0), B(0.16, 0.5, 0.04, 0x252b38, -0.28, 1.25, 0.07, { t: 0.004 }));
        add(g, B(0.44, 0.48, 0.04, 0x30343c, 0.35, 0.86, 0.04, { t: 0.006 }), B(0.46, 0.04, 0.08, 0x30343c, 0.35, 1.08, 0));
        [0.98, 0.9, 0.82, 0.74].forEach((y) => g.add(ball(0.007, 0x1a1a1a, 0.35, y, 0.064)));
        add(g, S(0.09, 0.012, 0.006, 0x24282f, 0.22, 0.86, 0.063), S(0.09, 0.012, 0.006, 0x24282f, 0.48, 0.86, 0.063), S(0.09, 0.012, 0.006, 0x24282f, 0.22, 0.74, 0.063));
      }
      return at(g, 0.22, 0.86, 0.07);
    },
  });

  // 미닫이 한 짝: kind = shoji | garasu | fusuma | glassdoor | ita
  function fusumaTex(k) {
    return TX('fusuma-' + k, 128, 256, (x, w, h) => {
      agePaper(x, w, h, '#e4d8ba', 61, 4);
      x.strokeStyle = 'rgba(190,170,120,.45)'; x.lineWidth = 2;
      for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) { const cx = 16 + i * 32 + (j % 2) * 16, cy = 14 + j * 30; x.beginPath(); x.arc(cx, cy, 13, 0, 7); x.stroke(); }
    });
  }
  function slidePanel(kind, w, h, o = {}) {
    const g = new THREE.Group(), d = o.d || 0.03;
    if (kind === 'fusuma') {
      add(g, B(w - 0.04, h - 0.04, d * 0.8, C.fusuma, 0, h / 2, 0, { t: 0.004 }), vsheet(w - 0.04, h - 0.04, fusumaTex(o.pat || 'a'), 0, h / 2, d * 0.41));
      add(g, B(0.02, h, d, C.urushi, -w / 2 + 0.01, h / 2, 0), B(0.02, h, d, C.urushi, w / 2 - 0.01, h / 2, 0), B(w, 0.02, d, C.urushi, 0, h - 0.01, 0), B(w, 0.02, d, C.urushi, 0, 0.01, 0));
      const hx = o.pull === 'left' ? -w / 2 + 0.09 : w / 2 - 0.09;
      add(g, Y(0.028, 0.028, 0.006, C.brassD, hx, 0.8, d / 2, { rx: HP, seg: 16, t: 0.002 }), M(new THREE.CircleGeometry(0.018, 16), DARK, hx, 0.8, d / 2 + 0.0035, { ink: false }));
      return g;
    }
    const fc = kind === 'ita' ? C.sugiOld : (kind === 'glassdoor' ? 0x9a7a52 : C.hinoki);
    const st = kind === 'glassdoor' ? 0.035 : 0.03;
    add(g, B(st, h, d, fc, -w / 2 + st / 2, h / 2, 0, { t: 0.004 }), B(st, h, d, fc, w / 2 - st / 2, h / 2, 0, { t: 0.004 }), B(w, 0.04, d, fc, 0, h - 0.02, 0, { t: 0.004 }));
    if (kind === 'ita') {
      for (let i = 0; i < 5; i++) g.add(B((w - 0.06) / 5 - 0.004, h - 0.08, 0.02, i % 2 ? 0x8e7a62 : 0x857058, -w / 2 + 0.03 + ((w - 0.06) / 5) * (i + 0.5), h / 2, 0, { t: 0.003 }));
      add(g, B(w - 0.06, 0.06, 0.012, fc, 0, h * 0.3, d / 2 + 0.006), B(w - 0.06, 0.06, 0.012, fc, 0, h * 0.75, d / 2 + 0.006), B(w, 0.04, d, fc, 0, 0.02, 0));
      g.add(S(0.03, Math.min(0.09, h * 0.15), 0.006, 0x2a2420, w / 2 - 0.08, h * 0.54, d / 2 + 0.014));
      return g;
    }
    const koshi = kind === 'glassdoor' ? 0.28 : (o.koshi === undefined ? 0.24 : o.koshi);
    add(g, B(w, koshi, d * 0.6, fc, 0, koshi / 2, 0, { t: 0.004 }), B(w, 0.035, d, fc, 0, koshi + 0.0175, 0, { t: 0.004 }));
    const iw = w - 2 * st, y0 = koshi + 0.035, ih = h - 0.04 - y0;
    if (kind === 'glassdoor') {
      [1, 2].forEach((i) => g.add(B(iw, 0.02, d * 0.7, fc, 0, y0 + (ih / 3) * i, 0, { t: 0.003 })));
      g.add(glass(iw, ih, 0.004, 0, y0 + ih / 2, 0));
      return g;
    }
    const gl = kind === 'garasu' ? (o.glassH || 0.45) : 0;
    if (gl) { g.add(glass(iw, gl, 0.004, 0, y0 + gl / 2, 0)); g.add(B(iw, 0.025, d * 0.7, fc, 0, y0 + gl, 0, { t: 0.003 })); }
    const py0 = y0 + gl, ph = ih - gl;
    g.add(bsheet(iw, ph, { color: o.lit ? 0xfff3d6 : C.shoji }, 0, py0 + ph / 2, -d * 0.2));
    for (let i = 1; i < 3; i++) g.add(S(0.012, ph, 0.016, fc, -iw / 2 + (iw / 3) * i, py0 + ph / 2, 0, { edges: false }));
    const nh = Math.max(2, Math.round(ph / 0.21));
    for (let j = 1; j < nh; j++) g.add(S(iw, 0.012, 0.016, fc, 0, py0 + (ph / nh) * j, 0, { edges: false }));
    return g;
  }
  // 敷居·鴨居·長押가 달린 미닫이 한 칸(벽 소품). 짝은 앞뒤 두 홈을 번갈아 쓴다.
  function slideUnit(kind, W, n, o = {}) {
    const g = new THREE.Group(), sill = o.sill || 0, H = o.H || 1.75, dep = 0.105;
    const pw = W / n + 0.015, tz = [0.03, 0.07];
    add(g, B(W, 0.012 + (sill ? 0.04 : 0), dep, C.hinoki, 0, sill + 0.006, dep / 2));
    const yk = sill + 0.012 + H;
    g.add(B(W, 0.045, dep, C.hinoki, 0, yk + 0.0225, dep / 2));
    if (o.nageshi !== false) g.add(B(W, 0.1, 0.035, C.sugi, 0, yk + 0.12, dep + 0.0175));
    for (let i = 0; i < n; i++) {
      let x = -W / 2 + pw / 2 + (i * (W - pw)) / (n - 1);
      if (o.open && (o.openIdx || [0]).includes(i)) x += (W - pw) / (n - 1) * (i === n - 1 ? -1 : 1);
      const p = slidePanel(kind, pw, H, Object.assign({ pull: i < n / 2 ? 'right' : 'left' }, o));
      p.position.set(x, sill + 0.012, tz[i % 2] + (kind === 'fusuma' ? 0 : 0)); g.add(p);
    }
    if (o.outside) g.add(bsheet(W, H, o.outside.map ? { map: o.outside.map } : { color: o.outside }, 0, sill + 0.012 + H / 2, 0.004));
    return g;
  }
  R('garasu-shoji', {
    name: '하숙 2층 허리창(유리 장지)', room: '1 寒川의 하숙', kind: 'wall', size: [1.82, 1.38, 0.14],
    desc: '하숙 2층의 허리창: 창턱 높이 0.55m, 1間 폭 장지 두 짝, 아래쪽에 맑은 유리를 넣은 「ガラス障子」(대정~쇼와 초 유행). 고증 추정. 상태: o.open 이면 한 짝을 연다, o.night 면 바깥이 어둡다.',
    build: (o = {}) => slideUnit('garasu', 1.82, 2, { sill: 0.55, H: 1.17, open: o.open, outside: o.night ? 0x161c26 : 0xc6cfd2, glassH: 0.42 }),
  });

  function bulb(o, y) { return o.lit ? T.glow(0xffe2a0, 0.05, 0.06, 0.05, 0, y, 0) : ball(0.028, 0xd9d4c4, 0, y, 0); }
  R('denki-kasa', {
    name: '코드 매단 전등(젖빛 갓)', room: '1 寒川의 하숙 / 4 일본관 부부 침실 / 11 복도', kind: 'floor', size: [0.32, 0.82, 0.32],
    desc: '쇼와 초 서민 가정의 흔한 전등: 천장 碍子에서 꼰 코드로 내려온 놋쇠 소켓, 나팔꽃 모양 乳白 유리갓, 10~16燭 백열구. 밑면 y=0, 천장 2.4m면 1.58m에 단다(앉은키 생활). 고증 추정. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.04, 0.045, 0.03, C.porcelain, 0, 0.805, 0), Y(0.004, 0.004, 0.63, 0x3a2a20, 0, 0.475, 0), Y(0.018, 0.02, 0.06, C.brass, 0, 0.14, 0));
      g.add(lathe([[0.03, 0.12], [0.05, 0.1], [0.11, 0.05], [0.15, 0.012], [0.16, 0]], 0, 0, 0, 0, { mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xfff1d0, side: THREE.DoubleSide }) : SHADE, seg: 24, t: 0.003 }));
      g.add(bulb(o, 0.07));
      return g;
    },
  });

  // ---- 1번 방의 손 소품(편지·원고·책) ----
  const LETTER1A = '이를테면 나는 사흘 전, 곧 1월 31일 밤 그대 신변에 일어난 온갖 자잘한 일을 한 치 틀림없이 일러 줄 수 있다.\n오후 7시부터 7시 반까지 그대는 침실의 작은 책상에 기대어 히로쓰 류로의 단편집 『변목전』 중 표제작만 다 읽었다. 7시 반부터 7시 40분까지 하녀에게 차와 과자를 시켜 후게쓰당 모나카 두 개, 차 세 잔. 7시 40분 화장실에 약 5분. 그 뒤 9시 10분쯤까지 뜨개질을 하며 생각에 잠겼다. 9시 10분 주인 귀가. 9시 20분쯤부터 10시 조금 넘어까지 주인의 반주 상대.';
  const LETTER1B = '그대는 권하는 대로 포도주를 반 잔쯤 마셨고, 막 딴 병이라 잔에 든 코르크 조각을 손가락으로 집어냈다. 이어 하녀에게 이부자리 두 채를 깔게 하고 둘 다 화장실에 다녀와 누웠다. 11시까지 두 사람 모두 잠들지 않았다. 그대가 다시 그대의 잠자리에 누웠을 때 그대 집의 늦은 괘종시계가 11시를 알렸다.\n그대는 이 기차 시간표처럼 충실한 기록을 읽고도 두려움을 느끼지 않을 수 있겠는가.\n　　　　　2월 3일 심야\n　　　　　　복수자로부터\n내 생애에서 사랑을 앗아 간 여자에게';
  const LETTER5A = '시즈코. 네가 괴로워하는 모습이 눈에 보이는 듯하다. 네가 주인 몰래 내 행방을 알아내려 애쓰는 것도 나는 다 알고 있다. 그러나 헛일이니 그만두는 게 좋다.\n지금 이 순간에도, 네가 이 편지를 읽으며 떨고 있는 모습을, 네 그림자인 나는 어딘가 구석에서 눈을 가늘게 뜨고 가만히 지켜보고 있을지 모른다.';
  const LETTER5B = '너를 죽이기에 앞서, 네가 사랑하는 남편의 목숨을 네 눈앞에서 빼앗고, 그 비탄을 충분히 맛보게 한 다음 네 차례로 하는 편이 꽤 효과적이지 않을까 생각하게 되었다. 그리고 나는 그렇게 정했다. 그러나 서두를 것은 없다. 나는 언제나 서두르지 않는다.\n\n　　　　　3월 16일 심야\n　　　　　　복수귀로부터\n시즈코 앞';
  const ADDR = '아사쿠사구 야마노슈쿠초';
  function letterSet(k, env, pages, o = {}) {      // 봉투 + 펼친 편지(기본), o.open===false 면 봉투만
    const g = new THREE.Group(), ew = 0.09, ed = 0.2;
    const e = grp(S(ew, 0.0016, ed, C.paper, 0, 0.0008, 0, { edges: false }), flat(ew, ed, env, 0, 0.0017, 0));
    if (o.open === false) { g.add(e); return g; }
    e.position.set(-0.24, 0, 0.02); e.rotation.y = 0.12; g.add(e);
    pages.forEach((tex, i) => {
      const p = grp(S(0.18, 0.0008, 0.25, 0xefe8d6, 0, 0.0004 + i * 0.001, 0, { edges: false }), flat(0.18, 0.25, tex, 0, 0.0009 + i * 0.001, 0));
      p.position.set(0.11 - i * 0.17, 0, -0.005 + i * 0.01); p.rotation.y = -0.03 + i * 0.05; g.add(p);
      // 접힌 자국
      g.add(S(0.18, 0.0004, 0.002, 0xd9d0bb, 0.11 - i * 0.17, 0.0015 + i * 0.001, -0.005 + i * 0.01 - 0.04, { edges: false, ink: false }));
    });
    return g;
  }
  R('kyouhaku-1', {
    name: '첫 협박장(2월 3일 심야)', room: '1 寒川의 하숙', kind: 'hand', size: [0.5, 0.004, 0.27],
    desc: '원작 二 전문 수록: 1월 31일 밤 시즈코의 행동을 분 단위로 적은 편지. 끝 「二月三日深夜 / 復讐者より / 我が生涯より恋を奪いし女へ」. 슌데이 필적의 便箋 두 장 + 和封筒(소인 日本橋, 우체국 이름은 고증 추정). 상태: o.open=false 면 봉투만 보인다.',
    build: (o = {}) => letterSet('1', envTex('k1', { addr: ADDR, name: '오야마다시즈코님', office: '니혼바시', date: '·2.4', seed: 13 }), [binsenTex('1a', LETTER1A, { seed: 4 }), binsenTex('1b', LETTER1B, { seed: 6 })], o),
  });
  R('kyouhaku-2-4', {
    name: '협박장 봉투 세 통(②~④)', room: '1 寒川의 하숙', kind: 'hand', size: [0.3, 0.006, 0.21],
    desc: '원작 二: 그 뒤로도 비슷한 편지가 몇 통 더 왔고 소인이 매번 다른 우체국이었다. 내용은 대동소이하고 소인이 京橋·神田·下谷로 모두 다르다(우체국 이름·날짜는 고증 추정). 봉투 소인 대조 퍼즐용. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [['교바시', '·2.13', 17], ['간다', '·2.22', 19], ['시타야', '·3.4', 23]].forEach(([of, d, s], i) => {
        const e = grp(S(0.09, 0.0016, 0.2, C.paper, 0, 0.0008 + i * 0.0018, 0, { edges: false }), flat(0.09, 0.2, envTex('k' + (i + 2), { addr: ADDR, name: '오야마다시즈코님', office: of, date: d, time: i === 1 ? '오전8-12' : '오후0-4', seed: s }), 0, 0.0017 + i * 0.0018, 0));
        e.position.set(-0.09 + i * 0.09, 0, 0); e.rotation.y = 0.18 - i * 0.18; g.add(e);
      });
      return g;
    },
  });

  R('genkou-zukei', {
    name: '도형을 그렸다 지운 원고지', room: '1 寒川의 하숙', kind: 'hand', size: [0.48, 0.09, 0.26],
    desc: '원작 十: 혼다와 통화한 밤, 화자는 아침까지 원고지에 기하 문제 풀듯 도형·글자·공식을 쓰고 지운다. 원·U자·화살표·날짜(11/28, 12/25)가 그어진 400자 원고지와 구겨 던진 두 장. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const tex = genkouTex('zukei', null, { seed: 37, draw: (x) => {
        x.strokeStyle = 'rgba(30,26,22,.85)'; x.lineWidth = 2;
        x.beginPath(); x.arc(150, 170, 80, 0, 7); x.stroke(); x.beginPath(); x.moveTo(140, 160); x.lineTo(160, 180); x.moveTo(160, 160); x.lineTo(140, 180); x.stroke();
        x.beginPath(); x.moveTo(330, 60); x.lineTo(330, 230); x.quadraticCurveTo(380, 300, 430, 230); x.lineTo(430, 60); x.stroke();
        x.beginPath(); x.moveTo(380, 80); x.lineTo(380, 250); x.lineTo(372, 236); x.moveTo(380, 250); x.lineTo(388, 236); x.stroke();
        x.font = `bold 22px ${GOTH}`; x.fillStyle = 'rgba(30,26,22,.9)'; x.fillText('11/28', 60, 310); x.fillText('12/25', 220, 310); x.fillText('<', 165, 310);
        x.lineWidth = 3; x.beginPath(); x.moveTo(40, 290); x.lineTo(300, 330); x.stroke();
        x.font = `18px ${MIN}`; x.fillText('야마노슈쿠', 310, 40); x.fillText('고우메', 440, 40); x.fillText('아즈마바시', 360, 300);
      } });
      add(g, S(0.364, 0.006, 0.257, C.paper, -0.06, 0.003, 0, { edges: false }), flat(0.364, 0.257, tex, -0.06, 0.0062, 0));
      const crump = (x, z, r) => { const m = M(new THREE.IcosahedronGeometry(r, 0), 0xe9e1cc, x, r * 0.85, z, { t: 0.002, edges: true }); m.rotation.set(x * 9, z * 7, 0.4); return m; };
      add(g, crump(0.19, -0.08, 0.035), crump(0.2, 0.06, 0.03));
      return g;
    },
  });

  function bookClosed(w, d, t, cloth, cover, o = {}) {
    const g = new THREE.Group(), b = 0.0022, sp = o.left ? -1 : 1;   // 일본 세로쓰기 책은 오른쪽 철(등이 +x)
    add(g, S(w - 0.005, t - 2 * b, d - 0.006, o.paper || 0xe9e0c8, -sp * 0.0025, t / 2, 0, { edges: false, t: 0.0015 }), S(w, b, d, cloth, 0, b / 2, 0, { t: 0.0015 }), S(w, b, d, cloth, 0, t - b / 2, 0, { t: 0.0015 }), S(0.004, t, d, cloth, sp * (w / 2 - 0.002), t / 2, 0, { t: 0.0015 }));
    if (cover) g.add(flat(w * 0.985, d * 0.985, cover, 0, t + 0.0004, 0));
    if (o.worn) { [-1, 1].forEach((sz) => g.add(S(0.012, 0.0008, 0.012, 0xb9a98a, -sp * (w / 2 - 0.006), t + 0.0006, sz * (d / 2 - 0.006), { ink: false }))); }
    return g;
  }
  function bookOpen(w, d, t, cloth, texL, texR) {
    const g = new THREE.Group();
    add(g, S(2 * w + 0.012, 0.003, d + 0.006, cloth, 0, 0.0015, 0, { t: 0.0015 }), S(w, t / 2, d, 0xe9e0c8, -w / 2 - 0.002, 0.003 + t / 4, 0, { edges: false, t: 0.0015 }), S(w, t / 2, d, 0xe9e0c8, w / 2 + 0.002, 0.003 + t / 4, 0, { edges: false, t: 0.0015 }));
    add(g, flat(w * 0.97, d * 0.97, texL, -w / 2 - 0.002, 0.003 + t / 2 + 0.0005, 0), flat(w * 0.97, d * 0.97, texR, w / 2 + 0.002, 0.003 + t / 2 + 0.0005, 0));
    return g;
  }
  function coverTex(k, base, title, sub, o = {}) {
    return TX('cover-' + k, 256, 372, (x, w, h) => {
      agePaper(x, w, h, base, o.seed || 51, 4, '0,0,0');
      x.fillStyle = 'rgba(0,0,0,.12)'; for (let j = 0; j < h; j += 3) x.fillRect(0, j, w, 1);
      if (o.label) { x.fillStyle = '#e8dfc6'; x.fillRect(w - 78, 22, 52, 262); x.strokeStyle = '#6a5a44'; x.strokeRect(w - 78, 22, 52, 262); }
      vwrite(x, [title], { right: o.label ? w - 52 : w / 2 + (sub ? 18 : 0), top: o.label ? 34 : 50, size: o.size || 36, lh: 1.15, color: o.label ? '#1d1a17' : (o.ink || '#cdb06a'), weight: 'bold' });
      if (sub) vwrite(x, [sub], { right: o.label ? w - 52 : w / 2 - 30, top: o.label ? 34 + Array.from(title).length * 42 : 120, size: 18, lh: 1.1, color: o.label ? '#1d1a17' : (o.ink || '#cdb06a') });
      if (o.draw) o.draw(x, w, h);
    });
  }
  function printPage(k, cols, o = {}) {
    return TX('page-' + k, 256, 372, (x, w, h) => {
      agePaper(x, w, h, o.base || '#ece3cc', o.seed || 71, 3);
      if (o.head) o.head(x, w, h);
      if (cols) vwrite(x, wrapV(cols, o.n || 22), { right: w - 26, top: o.top || 30, size: o.size || 12, lh: 1.15, step: o.step || 17, color: o.ink || '#221d18', font: o.font || MIN });
      if (o.fill) for (let i = 0; i < o.fill; i++) scribble(x, (o.fillRight || w - 30) - i * 17, o.top || 30, h - 70, 300 + i + (o.seed || 0), 'rgba(40,34,28,.5)');
      if (o.draw) o.draw(x, w, h);
    });
  }
  const HANZAI = '다이쇼 6년 5월 중순경, 시가현 오쓰시 다이코 기선회사 방파제 부근에 남자 익사체가 표착한 일이 있음. 사체 머리에는 예리한 날붙이로 벤 듯한 상처가 있음. ';
  R('hanzai-sousahou', {
    name: '난바 모쿠사부로 『최신 범죄 수사법』', room: '1 寒川의 하숙', kind: 'hand', size: [0.155, 0.04, 0.225],
    desc: '원작 九 「南波杢三郎氏著「最新犯罪捜査法」」. 화자가 추리소설 참고서로 쓰는 菊判 클로스 장정 책. 상태: o.open 이면 오쓰(大津) 표착 시체 실례 쪽(가타카나 문어체)이 펼쳐진다.',
    build: (o = {}) => o.open
      ? bookOpen(0.152, 0.222, 0.036, 0x2e3a2e, printPage('hz-l', null, { fill: 12, seed: 3 }), printPage('hz-r', HANZAI + '검안한 의사가 이는 생전의 상처로서', { seed: 5 }))
      : bookClosed(0.155, 0.225, 0.04, 0x2e3a2e, coverTex('hanzai', '#2e3a2e', '최신 범죄 수사법', '난바 모쿠사부로 저', { size: 28 }), { worn: true, left: true }),
  });

  R('samukawa-nikki', {
    name: '화자의 낡은 일기장', room: '1 寒川의 하숙(에필로그)', kind: 'hand', size: [0.13, 0.03, 0.19],
    desc: '원작 一 「正月のところ丈けで、あとは余白になっている古い日記帳」. 화자가 이 기록을 적는 일기장. 상태: o.open 이면 정월 몇 쪽 뒤 빈 쪽에 이야기의 첫 줄이 쓰여 있다.',
    build: (o = {}) => o.open
      ? bookOpen(0.13, 0.19, 0.026, 0x4a3a2a, printPage('nk-l', null, { fill: 4, seed: 7, head: (x) => { x.fillStyle = '#5a4a3a'; x.font = `14px ${MIN}`; x.fillText('1월 7일', 180, 22); } }), printPage('nk-r', '나는 가끔 생각한다. 탐정소설가라는 것에는 두 종류가 있어서,', { seed: 9, size: 13, ink: '#1e1a24', font: MIN }))
      : bookClosed(0.13, 0.19, 0.03, 0x4a3a2a, coverTex('nikki-s', '#4a3a2a', '일기장', null, { size: 30 }), { worn: true, left: true }),
  });

  const YUKAN = '오야마다 부인은 아마도 남편 로쿠로 씨와 같은 범인의 손에 걸려 허망한 최후를 맞은 것이리라';
  R('yukan', {
    name: '석간 신문', room: '1 寒川의 하숙(에필로그)', kind: 'hand', size: [0.27, 0.006, 0.4],
    desc: '원작 十二 「その翌日の夕刊で、私は静子の自殺を知ったのだった」 — 기자가 덧붙인 문장 「小山田夫人は恐らく、夫六郎氏と同じ犯人の手にかかって、あえない最期をとげたものであろう」. 반으로 접은 세로쓰기 석간. 표제 「小山田夫人 吾妻橋下に漂着」은 고증 추정, 사진·삽화 없음. 상태 없음.',
    build: () => {
      const tex = TX('yukan', 300, 444, (x, w, h) => {
        agePaper(x, w, h, '#ddd6c4', 81, 6, '90,80,60');
        x.fillStyle = '#1d1a17'; x.font = `bold 30px ${MIN}`; x.textAlign = 'center'; x.fillText('석　간', w / 2, 36);
        x.fillRect(10, 46, w - 20, 2);
        vwrite(x, ['오야마다 부인', '아즈마바시 표착'], { right: w - 30, top: 60, size: 30, lh: 1.05, step: 38, weight: 'bold' });
        vwrite(x, wrapV('남편의 괴사로부터 석 달, ' + YUKAN + '.', 18), { right: w - 110, top: 64, size: 12, lh: 1.12, step: 16 });
        for (let i = 0; i < 9; i++) scribble(x, 110 - i * 12, 64, 230, 500 + i, 'rgba(30,26,22,.55)');
        x.fillRect(10, 312, w - 20, 1); for (let i = 0; i < 16; i++) scribble(x, w - 20 - i * 17, 322, 100, 600 + i, 'rgba(30,26,22,.5)');
      });
      return grp(S(0.27, 0.005, 0.4, 0xddd6c4, 0, 0.0025, 0, { edges: false }), flat(0.27, 0.4, tex, 0, 0.0052, 0));
    },
  });

  R('shizuoka-houkoku', {
    name: '시즈오카 조사 보고 편지', room: '1 寒川의 하숙(에필로그)', kind: 'hand', size: [0.5, 0.004, 0.27],
    desc: '원작 十二: 사람을 시켜 히라타의 고향 시즈오카를 조사했더니 행방불명된 平田一郎이 실재했다는 보고가 왔다고만 적힌다. 봉투와 便箋 한 장의 문면 「平田一郎ナル者 確カニ実在ス 数年来行方不明」은 원작에 없는 고증 추정 문장. 상태: o.open=false 면 봉투만.',
    build: (o = {}) => letterSet('shz', envTex('shz', { addr: '도쿄시 혼고구', name: '사무카와님', office: '시즈오카', date: '·9.12', seed: 29 }), [binsenTex('shz', '삼가 아룁니다. 의뢰하신 건\n히라타 이치로라는 자 확실히 실재함\n수년래 행방불명\n그 뒤의 소식 일절 알 수 없음\n\n　　　　　　　경구', { seed: 33, rule: 'rgba(60,80,120,.3)', ink: '#22202a' })], o),
  });

  R('kakefuda', {
    name: '슌데이 집 문의 팻말 세 장', room: '1 寒川의 하숙', kind: 'hand', size: [0.44, 0.014, 0.36],
    desc: '원작 三 「「病中面会謝絶」とか、「旅行中」とか、「雑誌記者諸君。原稿の依頼は凡て手紙で願います。面会はお断りです」などという手厳しい掛け札」. 얇은 삼나무판에 종이를 바르고 끈 고리를 단 팻말. 화자가 桜木町 빈집 탐문에서 가져온 것으로 두는 것은 게임 설정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const board = (k, text, w, d, x, z, ry, n) => {
        const tex = TX('kf-' + k, Math.round(w * 1000), Math.round(d * 1000), (c, cw, ch) => {
          agePaper(c, cw, ch, '#e9e1c8', 91 + n, 3);
          vwrite(c, wrapV(text, n), { right: cw - 26, top: 18, size: 26, lh: 1.05, step: 34, weight: 'bold', hand: true, seed: n });
        });
        const b = grp(S(w, 0.008, d, C.sugiL, 0, 0.004, 0), flat(w - 0.012, d - 0.012, tex, 0, 0.0085, 0), tor(0.025, 0.002, 0xc9b98a, 0, 0.003, -d / 2 - 0.02, { rx: HP }));
        b.position.set(x, 0, z); b.rotation.y = ry; return b;
      };
      add(g, board('a', '병중 면회 사절', 0.1, 0.3, -0.16, 0.02, 0.05, 6), board('b', '여행 중', 0.08, 0.2, -0.05, -0.02, -0.08, 3), board('c', '잡지 기자 제군. 원고 청탁은 모두 편지로 하시오. 면회는 사절합니다', 0.2, 0.3, 0.11, 0.02, 0.04, 8));
      return g;
    },
  });
  // ======================================================================
  // 2. 洋館 一階 応接間 — 四
  // ======================================================================
  function lace(k) {
    return TX('lace-' + k, 128, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(245,242,232,.95)'; x.lineWidth = 2;
      for (let r = 60; r > 6; r -= 9) { x.beginPath(); for (let a = 0; a <= 64; a++) { const t = (a / 64) * PI * 2, rr = r + Math.sin(t * 12) * 3; x.lineTo(64 + Math.cos(t) * rr, 64 + Math.sin(t) * rr); } x.stroke(); }
    });
  }
  const legT = (h, c, x, z) => lathe([[0.022, 0], [0.028, 0.03], [0.02, h * 0.3], [0.032, h * 0.55], [0.024, h * 0.8], [0.03, h], [0, h]], c, x, 0, z, { seg: 10 });
  function upholstered(W, o = {}) {        // 1920년대 응접 세트(마호가니 틀 + 모켓)
    const g = new THREE.Group(), f = C.mahog, u = o.color || C.velvet, D = o.D || 0.8;
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(legT(0.24, f, sx * (W / 2 - 0.07), sz * (D / 2 - 0.08)))));
    add(g, B(W - 0.06, 0.12, D - 0.1, f, 0, 0.3, 0), B(W - 0.24, 0.15, D - 0.2, u, 0, 0.435, 0.04, { t: 0.006 }));
    add(g, B(W - 0.2, 0.44, 0.13, u, 0, 0.73, -D / 2 + 0.12, { t: 0.006 }), B(W - 0.1, 0.06, 0.14, f, 0, 0.97, -D / 2 + 0.11), B(Math.min(0.42, W * 0.35), 0.07, 0.1, f, 0, 1.03, -D / 2 + 0.1));
    [-1, 1].forEach((s) => add(g, B(0.12, 0.24, D - 0.16, u, s * (W / 2 - 0.09), 0.48, 0.02, { t: 0.006 }), Y(0.05, 0.05, D - 0.12, f, s * (W / 2 - 0.09), 0.63, 0.03, { rx: HP, seg: 12 }), legT(0.32, f, s * (W / 2 - 0.09), D / 2 - 0.08)));
    if (o.lace !== false) g.add(aSheet(Math.min(0.42, W * 0.4), 0.22, lace('a'), 0, 0.86, -D / 2 + 0.188));
    return g;
  }
  R('settee', {
    name: '응접실 긴 의자', room: '2 서양관 응접실', kind: 'floor', size: [1.84, 1.06, 0.73],
    desc: '쇼와 초 洋館 응접실의 3인용 소파: 마호가니 틀, 팥색 모켓, 등받이에 레이스 덮개. 고증 추정(원작 四: 「洋館の方の応接間へ案内された」). 상태 없음.',
    build: () => upholstered(1.9),
  });
  R('armchair', {
    name: '응접실 팔걸이의자', room: '2 서양관 응접실 / 9 서재', kind: 'floor', size: [0.76, 1.06, 0.73],
    desc: '긴 의자와 한 벌인 1인용 팔걸이의자. 상태: o.color 로 천 색(서재는 가죽색 0x5b3a26).',
    build: (o = {}) => upholstered(0.82, { color: o.color, lace: !o.color }),
  });
  R('center-table', {
    name: '응접실 원탁', room: '2 서양관 응접실', kind: 'floor', size: [0.9, 0.73, 0.9],
    desc: '원작 四 「何故か私にそれをはずさせ、テーブルの上へ置きに帰った」 — 화자의 손목시계를 내려놓는 탁자. 마호가니 원탁, 선반 달린 네 다리, 레이스 깔개. 상태 없음(손목시계는 따로 놓는다).',
    build: () => {
      const g = new THREE.Group(), f = C.mahog;
      add(g, Y(0.45, 0.45, 0.035, f, 0, 0.7125, 0, { seg: 32 }), Y(0.41, 0.41, 0.07, C.mahogD, 0, 0.66, 0, { seg: 32 }), Y(0.3, 0.3, 0.02, f, 0, 0.16, 0, { seg: 24 }));
      [0, 1, 2, 3].forEach((i) => { const a = PI / 4 + i * HP; g.add(legT(0.63, f, Math.cos(a) * 0.32, Math.sin(a) * 0.32)); });
      g.add(M(new THREE.CircleGeometry(0.3, 32), new THREE.MeshToonMaterial({ map: lace('t'), transparent: true }), 0, 0.731, 0, { rx: -HP, ink: false }));
      return at(g, 0.12, 0.735, 0.15);
    },
  });
  R('kazaridana', {
    name: '유리 장식장', room: '2 서양관 응접실', kind: 'floor', size: [1, 1.75, 0.44],
    desc: '아래는 닫힌 장, 위는 유리문 장식장. 로쿠로가 런던 체재(2년)에서 가져온 듯한 본차이나 찻잔·은컵·도자 인형. 고증 추정(원작 九: 로쿠로의 런던 체재). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), f = C.mahog;
      add(g, B(1.0, 0.06, 0.42, C.mahogD, 0, 0.03, 0), B(0.98, 0.64, 0.4, f, 0, 0.38, 0), B(1.0, 0.03, 0.42, C.mahogD, 0, 0.715, 0));
      [-0.24, 0.24].forEach((x) => add(g, S(0.44, 0.56, 0.01, 0x5a3424, x, 0.38, 0.205), ball(0.012, C.brass, x + (x < 0 ? 0.18 : -0.18), 0.42, 0.215)));
      add(g, B(0.03, 0.95, 0.38, f, -0.485, 1.205, 0), B(0.03, 0.95, 0.38, f, 0.485, 1.205, 0), B(0.98, 0.95, 0.02, 0x3a2016, 0, 1.205, -0.18), B(1.0, 0.07, 0.42, f, 0, 1.715, 0));
      [0.98, 1.28].forEach((y) => g.add(glass(0.93, 0.008, 0.34, 0, y, 0)));
      add(g, glass(0.93, 0.92, 0.006, 0, 1.2, 0.19), B(0.03, 0.92, 0.02, f, 0, 1.2, 0.195), glass(0.006, 0.92, 0.34, -0.47, 1.2, 0), glass(0.006, 0.92, 0.34, 0.47, 1.2, 0));
      const cup = (x, y, z) => grp(Y(0.045, 0.045, 0.006, C.porcelain, x, y + 0.003, z, { t: 0.002 }), lathe([[0.02, 0], [0.035, 0.02], [0.042, 0.05], [0, 0.05]], C.porcelain, x, y + 0.006, z, { t: 0.002 }), tor(0.012, 0.003, C.porcelain, x + 0.045, y + 0.035, z, { t: 0.001 }));
      add(g, cup(-0.28, 0.734, 0), cup(-0.1, 0.734, 0.02), cup(0.25, 0.988, 0));
      g.add(lathe([[0.035, 0], [0.035, 0.012], [0.008, 0.03], [0.008, 0.07], [0.05, 0.1], [0.055, 0.17], [0, 0.17]], C.silver, 0.18, 0.734, -0.04, { t: 0.002 }));
      add(g, lathe([[0.035, 0], [0.03, 0.08], [0.018, 0.14], [0, 0.15]], 0xe6dfd2, -0.25, 0.988, 0.02, { t: 0.002 }), ball(0.022, 0xe6dfd2, -0.25, 1.15, 0.02));
      g.add(lathe([[0.05, 0], [0.07, 0.06], [0.05, 0.16], [0.025, 0.2], [0.03, 0.22], [0, 0.22]], 0x2c4a6a, 0.1, 1.288, 0, { t: 0.002 }));
      return g;
    },
  });
  R('mantel-gasstove', {
    name: '맨틀피스와 가스 스토브', room: '2 서양관 응접실', kind: 'wall', size: [1.6, 1.92, 0.45],
    desc: '대리석 결 맨틀피스, 화구 안에 무쇠 가스 스토브(도쿄가스 보급형 고증 추정), 위에 오버맨틀 거울. 시계는 두지 않는다(시계 소리 퍼즐 혼동 방지). 상태: o.lit 이면 스토브 방열주가 붉다.',
    build: (o = {}) => {
      const g = new THREE.Group(), mb = 0xd8d0c2, mbD = 0xa79e8e;
      add(g, B(1.5, 0.04, 0.45, mbD, 0, 0.02, 0.225), B(0.2, 1.02, 0.26, mb, -0.65, 0.53, 0.13), B(0.2, 1.02, 0.26, mb, 0.65, 0.53, 0.13), B(1.5, 0.18, 0.28, mb, 0, 0.98, 0.14), B(1.6, 0.05, 0.34, mbD, 0, 1.095, 0.17));
      add(g, B(1.1, 0.92, 0.02, 0x1b1714, 0, 0.5, 0.01), B(0.56, 0.44, 0.2, C.iron, 0, 0.26, 0.12), B(0.6, 0.04, 0.22, 0x2a2724, 0, 0.5, 0.12));
      for (let i = 0; i < 5; i++) g.add(o.lit ? T.glow(i % 2 ? 0xe3662e : 0xf08a3a, 0.05, 0.26, 0.02, -0.2 + i * 0.1, 0.27, 0.225) : S(0.05, 0.26, 0.02, 0xd7cdbf, -0.2 + i * 0.1, 0.27, 0.225));
      [-0.27, 0.27].forEach((x) => g.add(ball(0.025, C.brass, x, 0.06, 0.21)));
      add(g, B(1.0, 0.8, 0.04, C.mahog, 0, 1.52, 0.02), M(new THREE.PlaneGeometry(0.88, 0.68), MIRROR, 0, 1.52, 0.042, { ink: false }));
      g.add(lathe([[0.04, 0], [0.06, 0.06], [0.04, 0.16], [0.03, 0.2], [0.045, 0.24], [0, 0.24]], 0x3a5a6a, 0.5, 1.12, 0.16, { t: 0.003 }));
      return g;
    },
  });
  function yokanWindow(o) {
    const g = new THREE.Group(), W = 0.9, sill = o.sill, head = o.head, Hh = head - sill, cas = 0x4a3020, fr = 0x5a3b26;
    add(g, B(0.1, Hh + 0.12, 0.03, cas, -W / 2 - 0.05, sill + Hh / 2, 0.015), B(0.1, Hh + 0.12, 0.03, cas, W / 2 + 0.05, sill + Hh / 2, 0.015), B(W + 0.24, 0.12, 0.035, cas, 0, head + 0.06, 0.0175));
    add(g, B(W + 0.3, 0.035, 0.18, cas, 0, sill - 0.0175, 0.09), B(W + 0.2, 0.1, 0.025, cas, 0, sill - 0.085, 0.0125));
    g.add(bsheet(W, Hh, { color: o.night ? 0x141b25 : 0xc6d0d3 }, 0, sill + Hh / 2, 0.004));
    const sh = Hh / 2 + 0.02;
    [[head - sh / 2, 0.045], [sill + sh / 2 + (o.open ? Math.min(0.4, sh - 0.1) : 0), 0.075]].forEach(([cy, z]) => {
      add(g, B(0.045, sh, 0.035, fr, -W / 2 + 0.0225, cy, z, { t: 0.004 }), B(0.045, sh, 0.035, fr, W / 2 - 0.0225, cy, z, { t: 0.004 }), B(W, 0.05, 0.035, fr, 0, cy + sh / 2 - 0.025, z, { t: 0.004 }), B(W, 0.05, 0.035, fr, 0, cy - sh / 2 + 0.025, z, { t: 0.004 }));
      add(g, B(0.02, sh - 0.1, 0.03, fr, 0, cy, z, { t: 0.003 }), glass(W - 0.09, sh - 0.1, 0.004, 0, cy, z));
    });
    g.add(B(0.06, 0.03, 0.02, C.brass, 0, sill + sh + (o.open ? 0.4 : 0) - 0.02, 0.1, { t: 0.002 }));
    const blind = o.blind || 'down';
    const len = blind === 'up' ? 0.12 : (blind === 'gap' ? Hh - 0.08 - 0.303 : Hh - 0.08);
    add(g, Y(0.03, 0.03, W + 0.06, 0xb9ad94, 0, head - 0.04, 0.125, { rz: HP, seg: 12 }), B(W - 0.02, len, 0.004, 0xd8cdb2, 0, head - 0.07 - len / 2, 0.125, { t: 0.003 }), B(W, 0.022, 0.014, 0x8a7a5a, 0, head - 0.07 - len, 0.125, { t: 0.003 }), tor(0.014, 0.003, 0xc9b98a, 0, head - 0.1 - len, 0.13, { t: 0.001 }));
    if (o.curtain) {
      add(g, Y(0.012, 0.012, W + 0.6, C.brass, 0, head + 0.17, 0.16, { rz: HP }), ball(0.025, C.brass, -W / 2 - 0.3, head + 0.17, 0.16), ball(0.025, C.brass, W / 2 + 0.3, head + 0.17, 0.16));
      [-1, 1].forEach((s) => g.add(B(0.28, Hh + 0.3, 0.05, o.curtain === true ? C.velvetG : o.curtain, s * (W / 2 + 0.14), sill + Hh / 2 + 0.02, 0.16, { t: 0.006 })));
    }
    return g;
  }
  R('yokan-mado', {
    name: '서양관 1층 오르내리창', room: '2 서양관 응접실 / 9 서재', kind: 'wall', size: [1.2, 1.86, 0.18],
    desc: '콘크리트 2층 洋館의 오르내리창(창대 0.8m, 머리 2.4m), 니스칠 틀, 천 롤 블라인드. 고증 추정. 상태: o.blind = up|down|gap, o.open 이면 아래 창을 올린다, o.curtain 이면 커튼, o.night 면 바깥이 어둡다.',
    build: (o = {}) => yokanWindow(Object.assign({ sill: 0.8, head: 2.4, blind: 'up' }, o)),
  });
  R('yokan-doa', {
    name: '서양관 판문', room: '2 서양관 응접실 / 9 서재 / 10 2층 침실', kind: 'wall', size: [1.06, 2.15, 0.1],
    desc: '니스칠 떡갈나무 4장 판문, 놋쇠 손잡이와 열쇠 구멍. 고증 추정. 상태: o.open 이면 70° 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = C.oakD, dw = 0.82, dh = 2.0;
      add(g, B(0.1, 2.1, 0.04, 0x4a3020, -0.48, 1.05, 0.02), B(0.1, 2.1, 0.04, 0x4a3020, 0.48, 1.05, 0.02), B(1.06, 0.12, 0.045, 0x4a3020, 0, 2.09, 0.0225));
      const d = new THREE.Group();
      add(d, B(dw, dh, 0.04, c, dw / 2, dh / 2, 0, { t: 0.005 }));
      [[0.47, 0.75], [1.4, 0.75]].forEach(([y, h]) => [-0.19, 0.19].forEach((x) => d.add(S(0.3, h, 0.012, 0x6a4a2c, dw / 2 + x, y + 0.1, 0.024, { t: 0.003 }))));
      add(d, ball(0.028, C.brass, dw - 0.08, 1.0, 0.05), Y(0.035, 0.035, 0.008, C.brass, dw - 0.08, 1.0, 0.024, { rx: HP, t: 0.002 }), S(0.025, 0.06, 0.006, C.brass, dw - 0.08, 0.9, 0.023));
      d.position.set(-dw / 2, 0, 0.02); d.rotation.y = o.open ? -1.22 : 0; g.add(d);
      return g;
    },
  });
  function pendant3(o) {
    const g = new THREE.Group(), n = o.n || 3, lit = o.lit;
    add(g, Y(0.08, 0.06, 0.04, C.brassD, 0, 0.83, 0), Y(0.01, 0.01, 0.5, C.brassD, 0, 0.56, 0), lathe([[0, 0], [0.05, 0.02], [0.06, 0.06], [0.03, 0.1], [0, 0.11]], C.brass, 0, 0.22, 0));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * PI * 2 + 0.3, r = n === 1 ? 0 : 0.26, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (n > 1) g.add(rod([0, 0.27, 0], [x, 0.2, z], 0.008, C.brass));
      g.add(lathe([[0.025, 0.17], [0.05, 0.15], [0.08, 0.09], [0.09, 0.03], [0.085, 0]], 0, x, 0, z, { mat: lit ? new THREE.MeshBasicMaterial({ color: 0xfff1d0, side: THREE.DoubleSide }) : SHADE, t: 0.003 }));
      if (lit) g.add(T.glow(0xffe2a0, 0.04, 0.05, 0.04, x, 0.06, z));
    }
    return g;
  }
  R('pendant-3', {
    name: '세 가닥 놋쇠 샹들리에', room: '2 서양관 응접실 / 9 서재 / 10 2층 침실', kind: 'floor', size: [0.62, 0.85, 0.61],
    desc: '1920년대 洋館의 놋쇠 3등 매단 등, 아래로 향한 젖빛 튤립 갓. 밑면 y=0, 천장 2.7m면 1.85m에 단다. 고증 추정. 상태: o.lit 이면 켜진다, o.n=1 이면 외등.',
    build: (o = {}) => pendant3(o),
  });

  function watchDial(h, m) {
    return TX('wdial-' + h + '-' + m, 96, 128, (x, w, hh) => {
      x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, hh); x.strokeStyle = '#333'; x.lineWidth = 2; x.strokeRect(4, 4, w - 8, hh - 8);
      x.fillStyle = '#222'; x.font = `bold 14px ${GOTH}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) { const a = (i / 12) * PI * 2 - HP; x.fillText(String(i), w / 2 + Math.cos(a) * 34, hh / 2 - 6 + Math.sin(a) * 46); }
      x.beginPath(); x.arc(w / 2, hh * 0.72, 10, 0, 7); x.stroke();
      const hand = (ang, len, wd) => { x.save(); x.translate(w / 2, hh / 2 - 6); x.rotate(ang); x.fillStyle = '#1b2a52'; x.fillRect(-wd / 2, -len, wd, len); x.restore(); };
      hand(((h % 12) + m / 60) / 12 * PI * 2, 24, 4); hand((m / 60) * PI * 2, 36, 3);
    });
  }
  R('udedokei', {
    name: '화자의 손목시계', room: '2 서양관 응접실', kind: 'hand', size: [0.04, 0.012, 0.2],
    desc: '원작 四 「私の腕時計に気づくと、何故か私にそれをはずさせ」. 1920년대 유행한 사각 니켈 케이스 손목시계, 아라비아 숫자판과 작은 초침판, 갈색 가죽 줄. 상태: o.time=[시,분] (기본 [2,15], 오후).',
    build: (o = {}) => {
      const g = new THREE.Group(), [h, m] = o.time || [2, 15];
      add(g, S(0.026, 0.008, 0.034, C.nickel, 0, 0.004, 0, { t: 0.0012 }), flat(0.022, 0.03, watchDial(h, m), 0, 0.0083, 0), glass(0.023, 0.002, 0.031, 0, 0.009, 0));
      add(g, sY(0.0025, 0.0025, 0.004, C.nickel, 0.015, 0.004, 0, { rz: HP }), S(0.018, 0.003, 0.082, C.leather, 0, 0.0015, -0.058, { t: 0.001 }), S(0.018, 0.003, 0.082, C.leather, 0, 0.0015, 0.058, { t: 0.001 }));
      add(g, S(0.022, 0.003, 0.003, C.nickel, 0, 0.004, 0.097, { t: 0.001 }), S(0.003, 0.003, 0.012, C.nickel, -0.0095, 0.004, 0.092, { t: 0.001 }), S(0.003, 0.003, 0.012, C.nickel, 0.0095, 0.004, 0.092, { t: 0.001 }));
      [-0.07, -0.08, -0.09].forEach((z) => g.add(M(new THREE.CircleGeometry(0.0015, 8), DARK, 0, 0.0031, z, { rx: -HP, ink: false })));
      return g;
    },
  });
  R('kyouhaku-5', {
    name: '마지막 협박장(3월 16일 심야)', room: '2 서양관 응접실 / 3 시즈코의 거실', kind: 'hand', size: [0.5, 0.004, 0.27],
    desc: '원작 四 전문 수록: 호칭이 「お前」로 바뀌고 남편 살해를 예고, 「だが慌てることはない。私はいつも急がないのだ」, 끝 「三月十六日深夜 / 復讐鬼より / 静子殿」. 소인 本所(고증 추정). 상태: o.open=false 면 봉투만.',
    build: (o = {}) => letterSet('5', envTex('k5', { addr: ADDR, name: '오야마다시즈코님', office: '혼조', date: '·3.17', time: '오전8-12', seed: 41 }), [binsenTex('5a', LETTER5A, { seed: 8 }), binsenTex('5b', LETTER5B, { seed: 10 })], o),
  });

  // ======================================================================
  // 3. 日本建 静子の居間 — 四·五·十
  // ======================================================================
  function tatamiTex() {
    return TX('tatami', 256, 128, (x, w, h) => {
      x.fillStyle = '#c4b27c'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < w; i += 3) { x.fillStyle = i % 6 ? 'rgba(90,80,40,.12)' : 'rgba(255,250,220,.1)'; x.fillRect(i, 0, 1.5, h); }
      x.fillStyle = 'rgba(120,100,50,.08)'; [0.25, 0.5, 0.75].forEach((f) => x.fillRect(0, h * f, w, 1));
    });
  }
  function tatamiFloor(cells) {     // cells: [cx, cz, 가로?] (0.88 단위 칸 중심)
    const g = new THREE.Group(), tex = tatamiTex();
    cells.forEach(([cx, cz, horiz]) => {
      const w = horiz ? 1.76 : 0.88, d = horiz ? 0.88 : 1.76;
      add(g, B(w - 0.004, 0.05, d - 0.004, C.tatami, cx, 0.025, cz, { t: 0.003, edges: false }), flat(1.75, 0.87, tex, cx, 0.0505, cz, horiz ? {} : { rz: HP }));
      if (horiz) [-1, 1].forEach((s) => g.add(S(1.76, 0.052, 0.03, C.heri, cx, 0.026, cz + s * 0.425, { t: 0.001, edges: false })));
      else [-1, 1].forEach((s) => g.add(S(0.03, 0.052, 1.76, C.heri, cx + s * 0.425, 0.026, cz, { t: 0.001, edges: false })));
    });
    return g;
  }
  R('tatami-8jo', {
    name: '다다미 8장', room: '1 하숙 / 3 시즈코의 거실 / 4 일본관 침실', kind: 'floor', size: [3.52, 0.052, 3.52],
    desc: '江戸間 다다미(1.76×0.88m) 8장을 네 귀가 한 점에 모이지 않게 깐 八畳(3.52m 사방), 검은 畳縁. 오래 써서 누렇게 바랜 색. 고증 추정. 상태 없음.',
    build: () => tatamiFloor([[-0.88, -1.32, 1], [0.88, -1.32, 1], [-1.32, 0, 0], [0, -0.44, 1], [0, 0.44, 1], [1.32, 0, 0], [-0.88, 1.32, 1], [0.88, 1.32, 1]]),
  });
  R('fusuma-2', {
    name: '맹장지 두 짝(한 칸)', room: '1 하숙 / 3 시즈코의 거실 / 4 일본관 침실 / 11 복도·불간', kind: 'wall', size: [1.82, 1.93, 0.14],
    desc: '원작 四 「そこの襖を開ける時、静子は、すぐその向側に曲者が隠れてでもいる様な、恐怖を示した」. 검은 칠 테에 鳥の子 종이(엷은 운모 七宝 무늬), 둥근 놋쇠 引手, 敷居·鴨居·長押. 상태: o.open 이면 한 짝을 연다.',
    build: (o = {}) => slideUnit('fusuma', 1.82, 2, { open: o.open, pat: o.pat }),
  });
  R('shoji-2', {
    name: '장지 두 짝(한 칸)', room: '3 시즈코의 거실 / 4 일본관 침실 / 11 복도', kind: 'wall', size: [1.82, 1.93, 0.14],
    desc: '툇마루(縁側)와 방 사이의 腰付 장지, 노송나무 살대와 美濃紙. 낮엔 뜰빛이 고르게 비친다. 고증 추정. 상태: o.open 이면 한 짝을 연다, o.lit 이면 종이가 밝다(바깥 해).',
    build: (o = {}) => slideUnit('shoji', 1.82, 2, { open: o.open, lit: o.lit }),
  });
  R('oshiire', {
    name: '벽장(한 칸)', room: '3 시즈코의 거실 / 1 하숙 / 4 일본관 침실', kind: 'wall', size: [1.82, 2.6, 0.94],
    desc: '원작 五 「押入れの天井板をはがして、電燈工夫の様にその穴の中へもぐって行った」. 폭 1間·깊이 半間, 中段에 이부자리와 고리짝, 안 천장판 한 장이 떨어진다. 벽 안쪽으로 들어간 공간을 방 쪽으로 내밀어 만들었다(앞면 z=0.9가 방 벽선). 상태: o.open 이면 왼쪽 襖가 열린다, o.hatch 이면 천장판이 떼어져 검은 구멍이 난다. o.h 천장 높이(기본 2.6).',
    build: (o = {}) => {
      const g = new THREE.Group(), H = o.h || 2.6, D = 0.9, W = 1.82, inH = H - 0.06, w = C.sugiL;
      add(g, B(W, inH, 0.02, w, 0, inH / 2, 0.01), B(0.02, inH, D - 0.11, w, -W / 2 + 0.01, inH / 2, (D - 0.11) / 2), B(0.02, inH, D - 0.11, w, W / 2 - 0.01, inH / 2, (D - 0.11) / 2), B(W - 0.04, 0.02, D - 0.11, w, 0, 0.01, (D - 0.11) / 2));
      add(g, B(W - 0.04, 0.03, D - 0.13, C.sugi, 0, 0.8, (D - 0.13) / 2), B(W - 0.04, 0.05, 0.02, C.sugi, 0, 0.79, D - 0.14));
      for (let i = 0; i < 4; i++) {
        const x = -W / 2 + 0.02 + 0.445 * (i + 0.5);
        if (o.hatch && i === 1) {
          g.add(M(new THREE.PlaneGeometry(0.44, D - 0.12), DARK, x, inH - 0.001, (D - 0.11) / 2, { rx: HP, ink: false }));
          const bd = B(0.44, 0.012, D - 0.15, w, 0, 0, 0); bd.position.set(0.55, 1.25, 0.06); bd.rotation.set(-1.25, 0, 0); g.add(bd);
        } else g.add(B(0.44, 0.012, D - 0.11, w, x, inH + 0.006, (D - 0.11) / 2, { t: 0.003 }));
      }
      [[0x7a4e3c, 0.875], [0xd8cfbc, 0.995], [0x3a3448, 1.115]].forEach(([c, y], i) => g.add(B(0.95, 0.12, 0.68, c, -0.35 + i * 0.02, y, 0.38, { t: 0.005 })));
      add(g, B(0.7, 0.3, 0.45, 0xa88a5a, 0.4, 0.17, 0.32, { t: 0.005 }), B(0.72, 0.06, 0.47, 0x9a7c4c, 0.4, 0.33, 0.32, { t: 0.004 }));
      const fr = slideUnit('fusuma', W, 2, { open: o.open, pat: 'b' }); fr.position.z = D - 0.105; g.add(fr);
      g.add(B(W, H - 1.93, 0.04, C.sunakabe, 0, 1.93 + (H - 1.93) / 2, D - 0.02, { t: 0.006 }));
      return at(g, -0.47, 0.83, 0.5);
    },
  });
  function kakejikuTex() {
    return TX('kakejiku', 128, 384, (x, w, h) => {
      x.fillStyle = '#5c5240'; x.fillRect(0, 0, w, h); x.fillStyle = '#b7a77e'; x.fillRect(10, 40, w - 20, h - 90);
      x.fillStyle = '#e6dcc4'; x.fillRect(18, 60, w - 36, h - 130);
      x.strokeStyle = 'rgba(40,36,30,.75)'; x.lineWidth = 2; x.beginPath(); x.moveTo(26, 200); x.quadraticCurveTo(50, 120, 70, 160); x.quadraticCurveTo(90, 100, 104, 190); x.stroke();
      x.fillStyle = 'rgba(40,36,30,.35)'; x.beginPath(); x.moveTo(20, 250); x.quadraticCurveTo(64, 200, 108, 250); x.lineTo(108, 300); x.lineTo(20, 300); x.fill();
      x.fillStyle = 'rgba(160,50,40,.8)'; x.fillRect(86, 270, 10, 10);
    });
  }
  R('tokonoma', {
    name: '벽감(한 칸)', room: '3 시즈코의 거실 / 1 하숙', kind: 'wall', size: [1.82, 2.6, 0.9],
    desc: '寮풍 고가의 거실에 딸린 床の間: 북산 삼나무 床柱, 검은 칠 床框, 느티 床板, 落とし掛け 위 小壁, 산수 족자와 청자 花入에 동백 한 가지. 원작에 묘사 없음 — 고증 추정. 상태: o.h 천장 높이(기본 2.6).',
    build: (o = {}) => {
      const g = new THREE.Group(), H = o.h || 2.6, D = 0.85;
      add(g, B(1.82, H, 0.03, 0xb39b72, 0, H / 2, 0.015), B(0.03, H, D, C.sunakabe, -0.895, H / 2, D / 2), B(0.03, H, D, C.sunakabe, 0.895, H / 2, D / 2));
      add(g, B(1.76, 0.03, D - 0.08, C.keyaki, 0, 0.105, (D - 0.08) / 2), B(1.82, 0.12, 0.08, C.urushi, 0, 0.06, D - 0.04));
      add(g, Y(0.055, 0.058, H, 0xc9a172, 0.855, H / 2, D - 0.02, { seg: 14 }), B(1.76, 0.06, 0.06, C.sugi, -0.03, 1.95, D - 0.03), B(1.82, H - 1.98, 0.04, C.sunakabe, 0, 1.98 + (H - 1.98) / 2, D + 0.02));
      add(g, vsheet(0.48, 1.44, kakejikuTex(), -0.2, 1.08, 0.034), Y(0.012, 0.012, 0.56, C.urushi, -0.2, 0.35, 0.04, { rz: HP }), Y(0.008, 0.008, 0.5, C.sugi, -0.2, 1.81, 0.036, { rz: HP }));
      g.add(lathe([[0.05, 0], [0.07, 0.04], [0.075, 0.12], [0.05, 0.2], [0.03, 0.24], [0.035, 0.27], [0, 0.27]], 0x8fa58e, 0.42, 0.12, 0.35, { t: 0.003 }));
      add(g, rod([0.42, 0.38, 0.35], [0.33, 0.68, 0.33], 0.005, 0x3a2a1e), rod([0.42, 0.38, 0.35], [0.5, 0.6, 0.36], 0.004, 0x3a2a1e), ball(0.022, 0x9c2f2f, 0.34, 0.66, 0.34), ball(0.018, 0x9c2f2f, 0.49, 0.6, 0.37));
      [[0.36, 0.6, 0.36], [0.46, 0.55, 0.33]].forEach(([x, y, z]) => { const l = ball(0.03, C.leafD, x, y, z); l.scale.set(1, 0.4, 0.6); g.add(l); });
      return g;
    },
  });
  R('kiri-tansu', {
    name: '오동나무 옷장(두 짝 포갬)', room: '3 시즈코의 거실', kind: 'floor', size: [1.02, 1.6, 0.48],
    desc: '원작 四 「丁度箪笥の前に立止った時、頭の上から、非常に幽かな地虫の鳴声でもある様な、物音が聞えて来る」. 시즈코 혼수인 오동나무 두 짝 箪笥, 무쇠 고리 손잡이·귀 장식·자물쇠판, 옆 운반 손잡이. 바로 위 천장판이 휘어 틈이 있다. 상태: o.open 이면 가운데 서랍이 열려 畳紙에 싼 기모노가 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.kiri, ir = C.iron;
      add(g, B(1.02, 0.04, 0.46, 0x8a6a48, 0, 0.02, 0), B(1.0, 0.78, 0.44, k, 0, 0.43, 0), B(1.0, 0.78, 0.44, k, 0, 1.21, 0), S(1.0, 0.006, 0.44, 0x9a845e, 0, 0.822, 0, { edges: false }));
      const drawer = (x, y, w, h, i, open) => {
        const z = 0.226 + (open ? 0.3 : 0);
        g.add(S(w, h, 0.014, 0xdcc9a3, x, y, z, { t: 0.002 }));
        if (open) add(g, B(w - 0.02, h - 0.03, 0.42, k, x, y - 0.01, z - 0.22, { t: 0.003 }), S(w - 0.12, 0.05, 0.34, 0xe9e2cf, x, y + 0.02, z - 0.22, { t: 0.002 }), S(0.02, 0.052, 0.34, 0xb9a77a, x - 0.1, y + 0.02, z - 0.22, { t: 0.001 }));
        const hs = w > 0.6 ? [-w / 4, w / 4] : [0];
        hs.forEach((dx) => add(g, S(0.07, 0.03, 0.006, ir, x + dx, y + 0.02, z + 0.01, { t: 0.0015 }), tor(0.028, 0.004, ir, x + dx, y + 0.012, z + 0.016, { arc: PI, rz: PI })));
        if (i === 'lock') add(g, Y(0.035, 0.035, 0.006, ir, x, y - 0.02, z + 0.01, { rx: HP, seg: 12, t: 0.002 }), S(0.006, 0.016, 0.004, 0x0b0a09, x, y - 0.02, z + 0.015, { ink: false }));
      };
      [0.17, 0.43, 0.69].forEach((y, i) => drawer(0, y, 0.94, 0.235, i, o.open && i === 1));
      drawer(-0.24, 1.47, 0.46, 0.2, 'lock'); drawer(0.24, 1.47, 0.46, 0.2, 0); drawer(0, 1.22, 0.94, 0.25, 0); drawer(0, 0.95, 0.94, 0.25, 0);
      [0.04, 0.82].forEach((y0) => [-1, 1].forEach((sx) => [y0 + 0.03, y0 + 0.75].forEach((y) => g.add(S(0.06, 0.06, 0.006, ir, sx * 0.47, y, 0.224, { t: 0.0015 })))));
      [0.43, 1.21].forEach((y) => [-1, 1].forEach((s) => g.add(B(0.014, 0.05, 0.12, ir, s * 0.507, y + 0.25, 0, { t: 0.002 }))));
      return at(g, 0, 1.63, 0);
    },
  });
  R('kyodai', {
    name: '경대', room: '3 시즈코의 거실', kind: 'floor', size: [0.45, 0.82, 0.32],
    desc: '丸髷를 매만지는 느티나무 칠 경대: 작은 서랍 둘, 기울인 거울에 무늬 거울덮개, 위에 회양목 빗과 鬢付け油 단지. 고증 추정. 상태: o.cover=false 면 덮개를 걷는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = 0x5a2e1e;
      add(g, B(0.45, 0.22, 0.3, k, 0, 0.11, 0), S(0.2, 0.08, 0.01, 0x6a3a26, -0.105, 0.15, 0.152), S(0.2, 0.08, 0.01, 0x6a3a26, 0.105, 0.15, 0.152), ball(0.008, C.brass, -0.105, 0.15, 0.16), ball(0.008, C.brass, 0.105, 0.15, 0.16));
      add(g, B(0.03, 0.5, 0.03, k, -0.18, 0.47, -0.06), B(0.03, 0.5, 0.03, k, 0.18, 0.47, -0.06));
      const mir = grp(B(0.32, 0.4, 0.025, k, 0, 0, 0), M(new THREE.PlaneGeometry(0.28, 0.36), MIRROR, 0, 0, 0.0135, { ink: false }));
      if (o.cover !== false) mir.add(B(0.34, 0.24, 0.006, 0x7a3a30, 0, 0.09, 0.018, { t: 0.002 }));
      mir.position.set(0, 0.6, -0.06); mir.rotation.x = -0.08; g.add(mir);
      add(g, S(0.07, 0.008, 0.03, 0xc9a46a, 0.1, 0.224, 0.06), lathe([[0.025, 0], [0.028, 0.03], [0.015, 0.04], [0, 0.045]], 0xe6dfd2, -0.12, 0.22, 0.06, { t: 0.002 }));
      return g;
    },
  });
  R('saihou-bako', {
    name: '바느질 상자와 바느질감', room: '3 시즈코의 거실', kind: 'floor', size: [0.57, 0.45, 0.31],
    desc: '원작 四 「その時彼女は居間で一寸した縫物をしていた」. 느티나무 바느질 상자(서랍·위에 빨간 바늘꽂이), 옷감을 고정하는 くけ台, 黄八丈 격자 옷감과 가위. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.32, 0.18, 0.24, C.keyaki, -0.12, 0.09, 0), S(0.28, 0.06, 0.01, 0x6a3f22, -0.12, 0.12, 0.122), S(0.28, 0.06, 0.01, 0x6a3f22, -0.12, 0.05, 0.122), ball(0.007, C.brass, -0.12, 0.12, 0.13), ball(0.007, C.brass, -0.12, 0.05, 0.13));
      const pin = ball(0.05, 0x9a3a3a, -0.12, 0.19, 0); pin.scale.set(1, 0.45, 1); g.add(pin);
      add(g, B(0.12, 0.03, 0.12, C.keyaki, 0.2, 0.015, -0.08), Y(0.012, 0.012, 0.4, C.keyaki, 0.2, 0.23, -0.08), B(0.06, 0.03, 0.03, C.keyaki, 0.2, 0.43, -0.065));
      const kTex = TX('kihachijo', 64, 64, (x, w, h) => { x.fillStyle = '#b08a3a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(70,40,20,.55)'; for (let i = 0; i < w; i += 16) { x.fillRect(i, 0, 4, h); x.fillRect(0, i, w, 4); } });
      add(g, B(0.3, 0.03, 0.22, 0xb08a3a, 0.14, 0.015, 0.06, { t: 0.003 }), flat(0.3, 0.22, kTex, 0.14, 0.0305, 0.06));
      add(g, S(0.07, 0.004, 0.01, C.iron, 0.05, 0.034, 0.12), S(0.07, 0.004, 0.01, C.iron, 0.05, 0.034, 0.135));
      return g;
    },
  });
  function saoTenjo(o) {     // 竿縁天井 1間 사방(밑면 y=0 = 竿縁 밑)
    const g = new THREE.Group(), tex = grainTex('sugi-masa', '#c9a77c', '#8a6a48', { n: 40, wave: 1 });
    for (let i = 0; i < 6; i++) {
      const x = -0.91 + 0.3033 * (i + 0.5), warped = o.gap && i === 3;
      const b = grp(B(0.31, 0.009, 1.82, C.sugiL, 0, 0, 0, { t: 0.003 }), flat(0.3, 1.8, tex, 0, -0.0046, 0, { rx: HP }));
      b.position.set(x, 0.04 + (warped ? 0.006 : 0), 0); if (warped) b.rotation.z = 0.035; g.add(b);
    }
    if (o.gap) g.add(M(new THREE.PlaneGeometry(0.014, 1.5), DARK, 0.15, 0.033, 0, { rx: HP, ink: false }));
    [-0.68, -0.23, 0.23, 0.68].forEach((z) => g.add(B(1.82, 0.034, 0.03, 0x9c7a52, 0, 0.017, z, { t: 0.003 })));
    g.add(B(1.82, 0.04, 0.045, 0x8a6a48, 0, 0.025, 0.9, { t: 0.003 }));
    return g;
  }
  R('saobuchi-tenjo', {
    name: '반자틀 천장(한 칸 사방)', room: '3 시즈코의 거실 / 4 일본관 침실 / 1 하숙', kind: 'floor', size: [1.82, 0.05, 1.83],
    desc: '원작 四 「丁度そこの天井板が少しそり返って、隙間が出来ている」. 삼나무 柾目 판을 竿縁(@455mm) 위에 겹쳐 깐 천장 한 칸. 밑면 y=0, 천장 높이 2.6m면 2.55m에 단다. 지난해 12/25 물청소로 판이 휘었다. 상태: o.gap 이면 한 장이 휘어 검은 틈이 난다(箪笥 위·침실 위).',
    build: (o = {}) => saoTenjo(o),
  });
  R('wa-tou', {
    name: '종이 바른 나무틀 전등', room: '3 시즈코의 거실', kind: 'floor', size: [0.3, 0.6, 0.3],
    desc: '쇼와 초 일본 방의 각진 나무틀 매단 등(행등풍, 美濃紙). 밑면 y=0, 천장 2.6m면 1.95m에 단다. 고증 추정. 상태: o.lit 이면 종이가 환하다.',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.sugi, pm = o.lit ? { color: 0xfff0cf } : { color: C.shoji };
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(S(0.014, 0.24, 0.014, f, sx * 0.143, 0.12, sz * 0.143)));
      [0.007, 0.233].forEach((y) => [-1, 1].forEach((s) => { g.add(S(0.3, 0.014, 0.014, f, 0, y, s * 0.143)); g.add(S(0.014, 0.014, 0.3, f, s * 0.143, y, 0)); }));
      [0, HP, PI, -HP].forEach((a) => g.add(bsheet(0.272, 0.21, pm, Math.sin(a) * 0.14, 0.12, Math.cos(a) * 0.14, { ry: a })));
      add(g, B(0.2, 0.02, 0.2, f, 0, 0.25, 0), Y(0.004, 0.004, 0.32, 0x3a2a20, 0, 0.42, 0), Y(0.04, 0.045, 0.03, C.porcelain, 0, 0.585, 0));
      if (o.lit) g.add(T.glow(0xffe2a0, 0.05, 0.06, 0.05, 0, 0.12, 0));
      return g;
    },
  });
  R('yoshu-bon', {
    name: '양주 쟁반', room: '3 시즈코의 거실', kind: 'hand', size: [0.34, 0.25, 0.34],
    desc: '원작 十: 의견서를 읽어 준 날 저녁 시즈코가 양주를 내오고, 술에 약한 화자는 금방 붉어진다. 검은 칠 둥근 쟁반에 커트글라스 디캔터(호박색)와 리큐어 잔 둘. 상태: o.empty 이면 잔이 비었다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.17, 0.165, 0.015, C.urushi, 0, 0.0075, 0, { seg: 32 }), tor(0.165, 0.006, C.urushi, 0, 0.018, 0, { rx: HP, ts: 32 }));
      g.add(lathe([[0.06, 0], [0.065, 0.02], [0.065, 0.1], [0.05, 0.13], [0.02, 0.15], [0.017, 0.19], [0.022, 0.2], [0, 0.2]], 0, -0.04, 0.015, -0.03, { mat: GLASS, ink: false }));
      g.add(lathe([[0.058, 0], [0.062, 0.02], [0.062, 0.08], [0, 0.08]], 0x9a5a1e, -0.04, 0.017, -0.03, { t: 0.002 }));
      add(g, ball(0.022, 0xd8e2e2, -0.04, 0.235, -0.03, { mat: GLASS, ink: false }));
      [[0.08, 0.06], [0.1, -0.06]].forEach(([x, z]) => {
        g.add(lathe([[0.02, 0], [0.004, 0.005], [0.004, 0.035], [0.018, 0.045], [0.022, 0.075], [0, 0.075]], 0, x, 0.015, z, { mat: GLASS, ink: false, seg: 14 }));
        if (!o.empty) g.add(lathe([[0.004, 0], [0.017, 0.012], [0.019, 0.025], [0, 0.025]], 0x9a5a1e, x, 0.06, z, { t: 0.001, seg: 14 }));
      });
      return g;
    },
  });

  // ======================================================================
  // 4. 日本建 夫婦の寝室(一月三十一日の夜) — 二·五
  // ======================================================================
  R('kozukue', {
    name: '작은 책상', room: '4 일본관 부부 침실', kind: 'floor', size: [0.75, 0.33, 0.36],
    desc: '원작 二 「君達の寝室にあてられている部屋の小机に凭れて小説を読んだ」. 뽕나무 文机, 양끝 筆返し, 판다리에 나막신굽 받침. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), k = C.kuwa;
      add(g, B(0.75, 0.025, 0.36, k, 0, 0.3075, 0), B(0.02, 0.02, 0.36, k, -0.365, 0.33, 0), B(0.02, 0.02, 0.36, k, 0.365, 0.33, 0));
      [-1, 1].forEach((s) => add(g, B(0.025, 0.265, 0.3, k, s * 0.32, 0.1625, 0), B(0.05, 0.03, 0.36, 0x6a4422, s * 0.32, 0.015, 0)));
      g.add(B(0.62, 0.04, 0.015, k, 0, 0.27, -0.14));
      return at(g, 0, 0.32, 0.02);
    },
  });
  R('futon-2', {
    name: '깔아 둔 이부자리 두 채', room: '4 일본관 부부 침실', kind: 'floor', size: [2.1, 0.27, 2.0],
    desc: '원작 二 「女中に命じて二つの床をのべさせ」. 흰 요잇을 씌운 요, 銘仙 이불에 검은 우단 깃, 남편의 메밀 括り枕와 丸髷를 지키는 시즈코의 箱枕. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [[-0.53, 'a', 0], [0.53, 'b', 1]].forEach(([x, k, wife]) => {
        add(g, B(1.0, 0.08, 2.0, 0xefece4, x, 0.04, 0, { t: 0.005 }), B(1.04, 0.09, 1.7, 0x6a4a4a, x, 0.125, 0.14, { t: 0.005 }), flat(1.02, 1.68, meisenTex(k, wife ? '#6a4050' : '#3a4050', wife ? '#8a5a62' : '#4a5468', '#2e2a36'), x, 0.1705, 0.14));
        g.add(B(1.04, 0.095, 0.16, 0x161414, x, 0.13, -0.66, { t: 0.004 }));
        if (wife) add(g, B(0.22, 0.1, 0.09, C.urushi, x, 0.13, -0.86, { t: 0.003 }), Y(0.04, 0.04, 0.2, 0xd8b8a8, x, 0.22, -0.86, { rz: HP, t: 0.002 }));
        else g.add(Y(0.07, 0.07, 0.42, 0xe9e4d8, x, 0.15, -0.86, { rz: HP, t: 0.003 }));
      });
      return g;
    },
  });
  function clockDial(h, m) {
    return TX('cdial-' + h + '-' + m, 192, 192, (x, w) => {
      x.fillStyle = '#ece4cc'; x.beginPath(); x.arc(96, 96, 94, 0, 7); x.fill();
      x.strokeStyle = '#2a2420'; x.lineWidth = 2; x.beginPath(); x.arc(96, 96, 80, 0, 7); x.stroke(); x.beginPath(); x.arc(96, 96, 66, 0, 7); x.stroke();
      const R12 = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      x.fillStyle = '#1d1a17'; x.font = `bold 15px serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      R12.forEach((t, i) => { const a = (i / 12) * PI * 2 - HP; x.save(); x.translate(96 + Math.cos(a) * 73, 96 + Math.sin(a) * 73); x.rotate(a + HP); x.fillText(t, 0, 0); x.restore(); });
      for (let i = 0; i < 60; i++) { const a = (i / 60) * PI * 2; x.fillRect(96 + Math.cos(a) * 80 - 1, 96 + Math.sin(a) * 80 - 1, 2, 2); }
      [[-30, 34], [30, 34]].forEach(([dx, dy]) => { x.fillStyle = '#8a7a5a'; x.beginPath(); x.arc(96 + dx, 96 + dy, 6, 0, 7); x.fill(); x.fillStyle = '#111'; x.fillRect(96 + dx - 2, 96 + dy - 2, 4, 4); });
      const hand = (ang, len, wd) => { x.save(); x.translate(96, 96); x.rotate(ang); x.fillStyle = '#111'; x.beginPath(); x.moveTo(-wd, 8); x.lineTo(0, -len); x.lineTo(wd, 8); x.fill(); x.restore(); };
      hand(((h % 12) + m / 60) / 12 * PI * 2, 42, 4); hand((m / 60) * PI * 2, 62, 3);
      x.beginPath(); x.arc(96, 96, 5, 0, 7); x.fill();
    });
  }
  R('bonbon-dokei', {
    name: '늦게 가는 괘종시계', room: '4 일본관 부부 침실', kind: 'wall', size: [0.4, 0.81, 0.1],
    desc: '원작 二 「君の家のおくれたボンボン時計が十一時を報じた」. 쇼와 초 집집이 걸던 팔각 꼬리 긴(八角尾長) 태엽 괘종시계, 로마 숫자판·태엽 구멍 둘·유리창 너머 놋쇠 추. 판 중심 높이 1.95m. 상태: o.time=[시,분] (기본 [11,0]), o.swing 추 각도(라디안).',
    build: (o = {}) => {
      const g = new THREE.Group(), [h, m] = o.time || [11, 0], c = 0x4b2e1c, y0 = 1.95;
      add(g, Y(0.2, 0.2, 0.08, c, 0, y0, 0.04, { rx: HP, seg: 8 }), vsheet(0.3, 0.3, clockDial(h, m), 0, y0, 0.081), tor(0.15, 0.008, C.brass, 0, y0, 0.083, { ts: 32 }), glass(0.3, 0.3, 0.004, 0, y0, 0.088));
      add(g, B(0.22, 0.4, 0.09, c, 0, y0 - 0.35, 0.045), B(0.26, 0.03, 0.1, c, 0, y0 - 0.56, 0.05), B(0.14, 0.04, 0.08, c, 0, y0 - 0.59, 0.045));
      add(g, M(new THREE.PlaneGeometry(0.15, 0.28), DARK, 0, y0 - 0.36, 0.0905, { ink: false }), glass(0.15, 0.28, 0.004, 0, y0 - 0.36, 0.093));
      const pend = grp(S(0.006, 0.2, 0.004, C.brassD, 0, -0.1, 0), Y(0.035, 0.035, 0.006, C.brass, 0, -0.2, 0, { rx: HP, seg: 16, t: 0.002 }));
      pend.position.set(0, y0 - 0.24, 0.092); pend.rotation.z = o.swing || 0; g.add(pend);
      g.add(vsheet(0.12, 0.04, TX('clocklabel', 96, 32, (x, w, hh) => { x.fillStyle = '#1b1310'; x.fillRect(0, 0, w, hh); x.fillStyle = '#c9a75a'; for (let i = 0; i < 5; i++) x.fillRect(10 + i * 16, 14, 10, 3); }), 0, y0 - 0.48, 0.0915));
      return g;
    },
  });
  function monakaTex() {
    return TX('monaka', 64, 64, (x, w, h) => {
      x.fillStyle = '#c8975a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(90,60,30,.6)'; x.lineWidth = 2;
      for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2; x.beginPath(); x.ellipse(32 + Math.cos(a) * 14, 32 + Math.sin(a) * 14, 9, 5, a, 0, 7); x.stroke(); }
      x.beginPath(); x.arc(32, 32, 6, 0, 7); x.stroke();
    });
  }
  R('cha-bon', {
    name: '찻쟁반과 후게쓰당 모나카', room: '4 일본관 부부 침실', kind: 'hand', size: [0.36, 0.11, 0.36],
    desc: '원작 二 「女中に茶菓を命じ、風月の最中を二箇、お茶を三碗喫した」. 朱塗り 둥근 쟁반에 急須, 茶托 위 萩焼 찻종, 懐紙 깐 과자 접시에 국화 문양 最中 두 개. 상태: o.eaten 이면 最中를 다 먹고 부스러기만 남는다(7시 40분 이후).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.18, 0.175, 0.015, C.shu, 0, 0.0075, 0, { seg: 32 }), tor(0.175, 0.006, C.shu, 0, 0.018, 0, { rx: HP, ts: 32 }));
      g.add(lathe([[0.03, 0], [0.05, 0.02], [0.055, 0.05], [0.045, 0.075], [0.025, 0.085], [0, 0.085]], 0x6a4a3a, -0.08, 0.015, -0.06, { t: 0.002 }));
      add(g, rod([-0.03, 0.05, -0.06], [0.0, 0.08, -0.06], 0.008, 0x6a4a3a, { r2: 0.005 }), Y(0.012, 0.012, 0.09, 0x3a2a20, -0.13, 0.06, -0.06, { rz: HP, t: 0.002 }), ball(0.01, 0x6a4a3a, -0.08, 0.105, -0.06));
      add(g, Y(0.05, 0.05, 0.008, C.urushi, 0.08, 0.019, -0.07, { seg: 20, t: 0.002 }), lathe([[0.025, 0], [0.034, 0.01], [0.038, 0.07], [0, 0.07]], 0xd7c2a8, 0.08, 0.023, -0.07, { t: 0.002 }));
      g.add(lathe([[0.03, 0], [0.065, 0.012], [0.075, 0.02], [0, 0.02]], 0xe7e0d0, 0, 0.015, 0.08, { t: 0.002 }));
      g.add(S(0.09, 0.0008, 0.09, 0xf4f0e6, 0, 0.033, 0.08, { ink: false }));
      if (!o.eaten) [[-0.02, 0.07], [0.025, 0.09]].forEach(([x, z]) => add(g, Y(0.028, 0.028, 0.02, 0xc8975a, x, 0.044, z, { seg: 16, t: 0.002 }), M(new THREE.CircleGeometry(0.027, 16), new THREE.MeshToonMaterial({ map: monakaTex() }), x, 0.0545, z, { rx: -HP, ink: false })));
      else [[-0.01, 0.07], [0.02, 0.09], [0.0, 0.1]].forEach(([x, z]) => g.add(S(0.006, 0.003, 0.005, 0xb8874a, x, 0.035, z, { ink: false })));
      return g;
    },
  });
  R('budoushu', {
    name: '막 딴 포도주와 코르크 조각', room: '4 일본관 부부 침실', kind: 'hand', size: [0.19, 0.3, 0.14],
    desc: '원작 二 「その葡萄酒は口をあけたばかりのもので、コルクの小片がグラスに入ったのを、君は指でつまみ出した」. 국산 감미 포도주(라벨 「葡萄酒」, 상표는 고증 추정 없이 비움) 병, 코르크와 T자 마개뽑이, 반쯤 채운 잔. 상태: o.cork=false 면 잔 속 코르크 조각을 집어내 잔 받침 옆에 둔다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      g.add(lathe([[0.038, 0], [0.04, 0.005], [0.04, 0.19], [0.03, 0.23], [0.013, 0.25], [0.012, 0.29], [0.015, 0.295], [0, 0.295]], 0, -0.05, 0, 0, { mat: GLASSG, t: 0.003 }));
      g.add(vsheet(0.05, 0.07, TX('wine-label', 64, 96, (x, w, h) => { x.fillStyle = '#efe6cc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a2a2a'; x.lineWidth = 3; x.strokeRect(4, 4, w - 8, h - 8); vwrite(x, ['포도주'], { right: w / 2, top: 14, size: 20, lh: 1.1, color: '#5a1a1a', weight: 'bold' }); }), -0.05, 0.11, 0.0405));
      add(g, sY(0.011, 0.011, 0.04, 0xb08a5a, 0.03, 0.011, 0.04, { rz: HP }), sY(0.003, 0.003, 0.07, C.iron, 0.03, 0.004, -0.04, { rz: HP }), sY(0.005, 0.005, 0.08, 0x6a4a2a, 0.03, 0.006, -0.04, { rx: HP }));
      g.add(lathe([[0.03, 0], [0.005, 0.006], [0.004, 0.06], [0.02, 0.07], [0.032, 0.1], [0.033, 0.13], [0, 0.13]], 0, 0.07, 0, 0.02, { mat: GLASS, ink: false, seg: 16 }));
      g.add(lathe([[0.012, 0], [0.026, 0.02], [0.03, 0.03], [0, 0.03]], 0x5a1a24, 0.07, 0.07, 0.02, { t: 0.001, seg: 16 }));
      g.add(S(0.006, 0.003, 0.004, 0x9a7448, o.cork === false ? 0.11 : 0.075, o.cork === false ? 0.002 : 0.1, o.cork === false ? 0.05 : 0.025, { t: 0.0008 }));
      return g;
    },
  });
  R('amimono', {
    name: '뜨개질감', room: '4 일본관 부부 침실', kind: 'hand', size: [0.37, 0.11, 0.15],
    desc: '원작 二 「それより九時十分頃まで、編物をしながら物思いに耽った」. 장밋빛 털실 뭉치, 대바늘 두 개에 걸린 뜨다 만 편물. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), knit = TX('knit', 64, 64, (x, w, h) => { x.fillStyle = '#a9726b'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,40,40,.5)'; for (let j = 0; j < h; j += 6) for (let i = 0; i < w; i += 6) { x.beginPath(); x.moveTo(i, j); x.lineTo(i + 3, j + 5); x.lineTo(i + 6, j); x.stroke(); } });
      const yb = ball(0.045, 0xa9726b, -0.11, 0.045, -0.02); g.add(yb);
      [0, 1, 2].forEach((i) => g.add(tor(0.044, 0.002, 0x8a5a54, -0.11, 0.045, -0.02, { rx: i * 0.9, ry: i * 0.6, t: 0.0005 })));
      add(g, S(0.15, 0.012, 0.12, 0xa9726b, 0.06, 0.006, 0.02, { t: 0.002 }), flat(0.148, 0.118, knit, 0.06, 0.0122, 0.02));
      add(g, rod([-0.06, 0.012, -0.045], [0.21, 0.016, -0.07], 0.0025, 0xd9c08a), rod([-0.05, 0.016, -0.04], [0.2, 0.01, -0.01], 0.0025, 0xd9c08a), ball(0.004, 0xd9c08a, 0.21, 0.016, -0.07), ball(0.004, 0xd9c08a, 0.2, 0.01, -0.01));
      g.add(rod([-0.075, 0.03, -0.01], [0.0, 0.01, 0.0], 0.0015, 0x8a5a54));
      return g;
    },
  });
  R('henmeden', {
    name: '히로쓰 류로 단편집 『변목전』', room: '4 일본관 부부 침실', kind: 'hand', size: [0.13, 0.025, 0.19],
    desc: '원작 二 「小説は広津柳浪の短篇集「変目伝」その中の「変目伝」丈けを読了した」. 메이지 작가의 단편집, 팥색 천 표지에 종이 題簽. 상태: o.open 이면 펼친 본문(활자는 읽을 수 없는 잔글씨)과 읽다 꽂은 끈 갈피.',
    build: (o = {}) => {
      if (!o.open) return bookClosed(0.13, 0.19, 0.025, 0x6a3434, coverTex('henmeden', '#6a3434', '변목전', '히로쓰 류로', { label: true, size: 30 }), { worn: true });
      const g = bookOpen(0.13, 0.19, 0.022, 0x6a3434, printPage('hm-l', null, { fill: 13, seed: 11 }), printPage('hm-r', null, { fill: 13, seed: 13 }));
      g.add(S(0.004, 0.0006, 0.12, 0x9a2a2a, 0.01, 0.0145, 0.05, { ink: false }));
      return g;
    },
  });
  // ======================================================================
  // 5. 天井裏(屋根裏) — 五
  // ======================================================================
  function dustTex(k, trace, o = {}) {      // 먼지 앉은 판 위면(+흔적)
    return TX('dust-' + k + (trace ? '-t' : ''), 256, 256, (x, w, h) => {
      x.fillStyle = '#8f877b'; x.fillRect(0, 0, w, h);
      const r = rng(o.seed || 101);
      for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '60,55,48' : '170,162,150'},${0.08 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
      if (o.seams) { x.fillStyle = 'rgba(30,26,22,.55)'; for (let i = 1; i < o.seams; i++) x.fillRect((w / o.seams) * i - 1, 0, 2, h); }
      if (trace) {
        x.fillStyle = 'rgba(165,131,90,.55)';
        for (let j = 0; j < 7; j++) {
          const cy = 18 + j * 36, cx = w / 2 + (j % 2 ? 28 : -28) + (r() - 0.5) * 10;
          x.beginPath(); x.ellipse(cx, cy, 13, 18, (r() - 0.5) * 0.6, 0, 7); x.fill();
          for (let f = 0; f < 4; f++) { x.beginPath(); x.ellipse(cx - 9 + f * 6, cy - 22, 2.5, 5, 0, 0, 7); x.fill(); }
        }
        if (o.linger) { x.fillStyle = 'rgba(160,126,86,.5)'; x.beginPath(); x.ellipse(w * 0.62, h * 0.55, 46, 34, 0.4, 0, 7); x.fill(); }
      }
    });
  }
  function webTex() {
    return TX('web', 128, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(225,222,215,.7)'; x.lineWidth = 1;
      for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; x.beginPath(); x.moveTo(8, 8); x.lineTo(8 + Math.cos(a * 0.25) * 130, 8 + Math.sin(a * 0.25) * 130); x.stroke(); }
      for (let r = 14; r < 120; r += 11) { x.beginPath(); x.arc(8, 8, r, 0.05, HP - 0.05); x.stroke(); }
    });
  }
  function koyaBay(o = {}) {        // 和小屋 한 칸(梁·束·母屋·棟木·垂木·野地板, 아래에 吊木·野縁受け)
    const g = new THREE.Group(), span = o.span || 3.64, half = span / 2, base = o.base || 0, bY = base + 0.55, top = bY + 0.12;
    const rise = o.rise || 0.88, wood = o.wood || C.matsu, sw = o.sawn || C.sugiOld, yr = (z) => top + rise * (1 - Math.abs(z) / half);
    if (o.beam !== false) g.add(Y(0.12, 0.13, span, wood, 0, bY, 0, { rx: HP, seg: 12, t: 0.008 }));
    if (o.dust !== false && o.beam !== false) g.add(S(0.12, 0.008, span - 0.04, C.dust, 0, top + 0.002, 0, { edges: false }));
    if (o.ceiling !== false && o.beam !== false) {
      g.add(B(1.82, 0.045, 0.06, sw, 0, 0.0225, 0));
      [-0.91, 0.91].forEach((z) => add(g, B(1.82, 0.045, 0.06, sw, 0, 0.0225, z), B(0.045, bY - 0.17, 0.045, sw, 0, 0.045 + (bY - 0.17) / 2, z)));
    }
    const purl = yr(half / 2) - 0.11, ridge = yr(0) - 0.12;
    [-half / 2, half / 2].forEach((z) => add(g, B(0.105, purl - top - 0.05, 0.105, sw, 0, top + (purl - top - 0.05) / 2, z), B(1.82, 0.105, 0.105, sw, 0, purl, z)));
    add(g, B(0.105, ridge - top - 0.06, 0.105, sw, 0, top + (ridge - top - 0.06) / 2, 0), B(1.82, 0.12, 0.12, sw, 0, ridge, 0));
    [-1, 1].forEach((s) => {
      [-0.88, -0.44, 0, 0.44, 0.88].forEach((x) => g.add(plank([x, yr(half) - 0.03, s * half], [x, yr(0) - 0.03, 0], 0.045, 0.06, sw, { t: 0.003 })));
      g.add(plank([0, yr(half) + 0.006, s * half], [0, yr(0) + 0.006, 0], 1.82, 0.012, o.board || 0x6e5a44, { t: 0.004 }));
    });
    if (o.web !== false) add(g, aSheet(0.6, 0.45, webTex(), 0.3, top + 0.25, -half / 2 + 0.06, { ry: 0.2 }), aSheet(0.5, 0.4, webTex(), -0.4, top + 0.5, 0.06, { ry: -0.4, rz: PI / 2 }));
    return g;
  }
  R('koya-bari', {
    name: '천장 위 들보(두 칸)', room: '5 천장 위', kind: 'floor', size: [3.64, 0.68, 0.26],
    desc: '원작 五 「苦心をして梁を伝いながら」, 「梁のほこりの上に残った手だか足だかの跡を追って行った」. 껍질 벗긴 소나무 통나무 들보(지름 25cm), 吊木 둘이 천장의 野縁受け를 매단다. 위에 석 달 먼지, 들보와 吊木 사이 거미줄. 밑면 y=0 = 천장판 윗면. 상태: o.trace=false 면 먼지 자국이 없다(12/25 직후).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.12, 0.13, 3.64, C.matsu, 0, 0.55, 0, { rz: HP, seg: 12, t: 0.008 }), S(3.6, 0.008, 0.12, C.dust, 0, 0.674, 0, { edges: false }), flat(3.6, 0.12, dustTex('beam', o.trace !== false, { seed: 5 }), 0, 0.679, 0));
      add(g, B(3.64, 0.045, 0.06, C.sugiOld, 0, 0.0225, 0));
      [-0.91, 0.91].forEach((x) => add(g, B(0.045, 0.38, 0.045, C.sugiOld, x, 0.235, 0), S(0.008, 0.008, 0.05, 0x3a3a3a, x, 0.4, 0.03)));
      add(g, aSheet(0.55, 0.36, webTex(), 1.2, 0.28, 0.03, { ry: 0.25 }), aSheet(0.4, 0.3, webTex(), -0.6, 0.28, -0.02, { ry: PI - 0.3 }));
      return g;
    },
  });
  function atticFloor(o) {
    const g = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const x = -0.91 + 0.3033 * (i + 0.5);
      if (o.lifted && i === 1) {
        g.add(T.glow(o.below === 'dark' ? 0x0b0a09 : 0x3a3026, 0.3, 0.002, 1.82, x, 0.001, 0));
        const bd = B(0.3, 0.009, 1.7, C.sugiL, 0, 0, 0, { t: 0.003 }); bd.position.set(x + 0.32, 0.05, 0.02); bd.rotation.z = 0.12; g.add(bd);
        continue;
      }
      g.add(B(0.303, 0.009, 1.82, 0x9a8a72, x, 0.0045, 0, { t: 0.003, edges: false }));
      g.add(flat(0.3, 1.82, dustTex('board' + (i % 3), !!o.trace && (i === 2 || i === 3), { seed: 120 + i, linger: o.linger && i === 3 }), x, 0.0092, 0));
    }
    if (o.gap) add(g, T.glow(0xffe9b8, 0.012, 0.003, 1.5, 0, 0.0105, 0), T.glow(0xfff4d8, 0.004, 0.004, 1.2, 0, 0.012, 0));
    [-0.45, 0.45].forEach((z) => g.add(B(1.82, 0.045, 0.06, C.sugiOld, 0, 0.0315, z)));
    return g;
  }
  R('tenjo-ura-ita', {
    name: '천장판 윗면(한 칸 사방)', room: '5 천장 위', kind: 'floor', size: [1.82, 0.06, 1.82],
    desc: '원작 五 「天井板に隙間が出来ていて、多分灰汁洗をした為に、そんなに板がそり返ったのであろう、下から薄い光がさしていた」. 천장 위에서 본 삼나무 판(먼지·거미줄), 野縁受け 두 줄. 상태: o.trace 손발 자국, o.linger 오래 머문 자리의 크게 흐트러진 먼지(시계 소리 자리), o.gap 아래 방 불빛이 새는 틈, o.lifted 판 한 장을 들어낸 구멍(o.below=dark 면 押入れ·헛간 위처럼 어둡다).',
    build: (o = {}) => atticFloor(o),
  });
  function buttonFace(){
    return TX('botan',384,384,(x)=>{
      x.scale(3,3);
      const steel=x.createLinearGradient(10,5,111,123);
      ['#848786','#c7c8c1','#999e9e','#b5b3ab','#67696d'].forEach((c,i)=>steel.addColorStop(i*.25,c));
      x.fillStyle=steel;x.fillRect(0,0,128,128);
      x.lineWidth=1.8;
      for(const [radius,col] of [[61,'#e7e5da'],[59,'#585956'],[31,'#e7e2d6'],[29,'#666965']]){
        x.strokeStyle=col;x.beginPath();x.arc(64,64,radius,0,2*PI);x.stroke();
      }
      const letters='R.K.BROS.CO.';
      x.font='bold 19px Georgia,serif';x.textAlign='center';x.textBaseline='middle';
      Array.from(letters).forEach((ch,i)=>{
        const a=i/letters.length*2*PI-HP;
        x.save();x.translate(64+Math.cos(a)*45,64+Math.sin(a)*45);x.rotate(a+HP);
        x.fillStyle='#e6e6df';x.fillText(ch,-.65,-.5);x.fillStyle='#272a2c';x.fillText(ch,.5,.6);x.restore();
      });
      const r=rng(432);
      for(let i=0;i<38;i++){
        const a=r()*2*PI;x.strokeStyle=i%2?'#34333126':'#f5f1d04a';x.lineWidth=.32;
        x.beginPath();x.arc(64,64,3+r()*58,a,a+r()*.75);x.stroke();
      }
    });
  }
  function botan(o = {}) {
    const g = new THREE.Group(), mat = T.mat(C.btn, { side: THREE.DoubleSide });
    const tex=buttonFace();
    g.add(M(new THREE.LatheGeometry([[0.0068, 0], [0.007, 0.0028], [0.0064, 0.0042], [0.0055, 0.0047], [0, 0.0048]].map(([a, b]) => new THREE.Vector2(a, b)), 20), mat, 0, 0, 0, { t: 0.0004 }));
    g.add(M(new THREE.CircleGeometry(0.0056, 24), new THREE.MeshToonMaterial({ map: tex }), 0, 0.00485, 0, { rx: -HP, ink: false }));
    g.add(M(new THREE.CylinderGeometry(0.0062, 0.0066, 0.0026, 20, 1, true), mat, 0, 0.0013, 0, { ink: false }));
    if (o.flip) { g.rotation.x = PI; g.position.y = 0.0048; }
    return g;
  }
  R('kazari-botan', {
    name: '‘R.K.BROS.CO.’ 장갑 장식 단추', room: '5 천장 위(→ 화자의 조끼 주머니)', kind: 'hand', size: [0.014, 0.005, 0.014],
    desc: '원작 五 「艶消の金属で、うつろな椀の形をしたボタンみたいなもので、表面にＲ・Ｋ・ＢＲＯＳ・ＣＯ・という文字が浮彫りになっていた」. 지름 14mm, 쥐색 무광 금속, 가장자리를 따라 돋을새김 글자. 정체는 영국제 겨울 장갑 똑딱이(ホック)의 장식 머리. 상태: o.flip 이면 뒤집어 속 빈 안쪽을 보인다.',
    build: (o = {}) => botan(o),
  });
  R('tsurigi-ne', {
    name: '달대 밑동(단추 발견 자리)', room: '5 천장 위', kind: 'floor', size: [0.6, 0.68, 0.6],
    desc: '원작 五 「丁度静子の居間の上の、梁から天井をつるした支え木の根元の、一寸目につかぬ場所に、小さな鼠色の丸いものが落ちていた」. 시즈코 거실 바로 위, 들보에서 내려온 吊木가 野縁受け에 못 박힌 밑동 그늘에 단추가 떨어져 있다. 상태: o.taken 이면 단추를 집어 간 뒤(먼지에 동그란 자국만).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.6, 0.009, 0.6, 0x9a8a72, 0, 0.0045, 0, { t: 0.003, edges: false }), flat(0.6, 0.6, dustTex('tsuri', true, { seed: 77, linger: true }), 0, 0.0092, 0));
      add(g, B(0.6, 0.045, 0.06, C.sugiOld, 0, 0.0315, 0), B(0.045, 0.46, 0.045, C.sugiOld, 0, 0.284, 0), Y(0.12, 0.13, 0.6, C.matsu, 0, 0.55, 0, { rz: HP, seg: 12, t: 0.006 }), S(0.56, 0.008, 0.12, C.dust, 0, 0.674, 0, { edges: false }));
      [0.07, 0.1].forEach((y) => g.add(S(0.006, 0.006, 0.04, 0x3a3a3a, 0, y, 0.035)));
      const seat=TX('button-seat',128,128,(x)=>{
        const grad=x.createRadialGradient(64,64,2,64,64,64);
        ['#bb996c','#bd9869','#50341c','#6d492b00'].forEach((c,i)=>grad.addColorStop([0,.51,.61,1][i],c));
        x.fillStyle=grad;x.fillRect(0,0,128,128);
      });
      g.add(aSheet(.023,.023,seat,.05,.0096,.06,{rx:-HP}));
      if (!o.taken) { const b = botan(); b.position.set(.05,.0097,.06); g.add(b); }
      g.add(aSheet(0.3, 0.25, webTex(), 0.12, 0.3, -0.02, { ry: 0.3 }));
      return at(g, 0.05, 0.015, 0.06);
    },
  });
  R('koya-gumi', {
    name: '지붕 밑 틀 한 칸', room: '5 천장 위', kind: 'floor', size: [1.82, 1.56, 3.67],
    desc: '천장 위 공간의 지붕틀 1間 폭: 소나무 들보 위 小屋束·母屋·棟木, 삼나무 서까래(@450)와 野地板. 기와 아래라 용마루 밑 높이가 1.5m 남짓, 사람은 기거나 웅크려야 한다. 거미줄. 고증 추정. 상태: o.beam=false 면 들보·吊木를 빼고 지붕틀만(같은 자리에 koya-bari 를 놓을 때).',
    build: (o = {}) => koyaBay({ beam: o.beam }),
  });
  R('tesage-dentou', {
    name: '손전등', room: '5 천장 위', kind: 'hand', size: [0.08, 0.15, 0.06],
    desc: '원작 五 「私は静子の家にあった手提電燈を借りて」. 쇼와 초 상자형 건전지 손전등: 검은 칠 양철 몸통, 니켈 테 렌즈, 철사 손잡이, 옆 미닫이 스위치. 상태: o.lit 이면 켜져 앞으로 빛줄기가 나간다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, S(0.075, 0.11, 0.05, 0x1f1f1d, 0, 0.055, 0), tor(0.028, 0.004, C.nickel, 0, 0.07, 0.026, { t: 0.001 }), Y(0.026, 0.026, 0.004, 0, 0, 0.07, 0.027, { rx: HP, mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xfff4c8 }) : GLASS, ink: false }));
      add(g, tor(0.034, 0.002, C.nickel, 0, 0.11, 0, { arc: PI, t: 0.0008 }), S(0.006, 0.02, 0.012, C.nickel, 0.039, 0.07, 0), S(0.06, 0.03, 0.002, 0xc9b98a, 0, 0.03, 0.0255, { t: 0.001 }));
      if (o.lit) g.add(M(new THREE.ConeGeometry(0.12, 0.4, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c0, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }), 0, 0.07, 0.226, { rx: -HP, ink: false }));
      return g;
    },
  });

  // ======================================================================
  // 6. 玄関横の物置 と 塀 — 五
  // ======================================================================
  R('monooki-itado', {
    name: '헛간 판자문(자물쇠 없음)', room: '6 현관 옆 헛간', kind: 'wall', size: [1.1, 1.9, 0.1],
    desc: '원작 五 「内部から物置きの戸を開けて見たが、その戸には錠前がなくて、訳もなく開いた」. 비바람에 바랜 삼나무 판자 미닫이, 안쪽 띠장, 손 넣는 홈. 걸쇠를 달 나사 구멍만 있고 자물쇠가 없다. 상태: o.open 이면 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.1, 1.9, 0.1, 0x7a6a56, -0.5, 0.95, 0.05), B(0.1, 1.9, 0.1, 0x7a6a56, 0.5, 0.95, 0.05), B(1.1, 0.08, 0.1, 0x7a6a56, 0, 1.82, 0.05), B(1.1, 0.03, 0.1, 0x6a5a48, 0, 0.015, 0.05));
      const d = slidePanel('ita', 0.92, 1.76, { d: 0.025 }); d.position.set(o.open ? -0.72 : 0.0, 0.03, 0.06); g.add(d);
      [1.0, 1.06].forEach((y) => g.add(M(new THREE.CircleGeometry(0.004, 8), DARK, 0.42, y, 0.1, { ink: false })));
      if (o.open) g.add(bsheet(0.8, 1.74, { color: 0x8a8a84 }, 0.0, 0.9, 0.003));
      return g;
    },
  });
  function caneTex() {
    return TX('cane', 128, 128, (x, w, h) => {
      x.fillStyle = '#b89a62'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(90,70,40,.7)'; x.lineWidth = 2;
      for (let i = -128; i < 256; i += 10) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 128, 128); x.stroke(); x.beginPath(); x.moveTo(i + 128, 0); x.lineTo(i, 128); x.stroke(); }
      x.fillStyle = '#0d0b09'; x.beginPath(); x.moveTo(40, 50); x.lineTo(70, 38); x.lineTo(92, 62); x.lineTo(78, 90); x.lineTo(48, 84); x.closePath(); x.fill();
    });
  }
  R('kowareta-isu', {
    name: '부서진 곡목 의자', room: '6 현관 옆 헛간', kind: 'floor', size: [0.41, 0.92, 0.42],
    desc: '원작 五 「そこに投込んである椅子のこわれを足場にして」. 대정기 유행한 곡목(曲木) 의자: 등 고리 한쪽이 부러지고 앞다리 하나가 짧게 꺾였으며 등나무 좌판이 찢어졌다. 발판으로 디딜 수는 있다. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = 0x3b2618;
      add(g, tor(0.19, 0.014, c, 0, 0.45, 0, { rx: HP, ts: 28 }), M(new THREE.CircleGeometry(0.185, 24), new THREE.MeshToonMaterial({ map: caneTex() }), 0, 0.455, 0, { rx: -HP, ink: false }));
      add(g, rod([-0.13, 0.44, 0.12], [-0.17, 0, 0.17], 0.014, c), rod([0.13, 0.44, 0.12], [0.15, 0.2, 0.15], 0.014, c), rod([0.15, 0.2, 0.15], [0.17, 0.17, 0.19], 0.008, 0xa07a50));
      [-1, 1].forEach((s) => g.add(rod([s * 0.13, 0.44, -0.12], [s * 0.17, 0, -0.2], 0.014, c)));
      add(g, rod([-0.13, 0.44, -0.12], [-0.14, 0.74, -0.17], 0.013, c), rod([0.13, 0.44, -0.12], [0.135, 0.62, -0.15], 0.013, c), rod([0.135, 0.62, -0.15], [0.14, 0.65, -0.14], 0.007, 0xa07a50));
      g.add(tor(0.14, 0.012, c, 0, 0.74, -0.17, { arc: PI * 0.55, rz: PI * 0.45 }));
      g.add(tor(0.19, 0.01, c, 0, 0.22, 0, { rx: HP, arc: PI * 1.4, ts: 24 }));
      return at(g, 0, 0.46, 0);
    },
  });
  R('monooki-tenjo', {
    name: '헛간 거친 천장판', room: '6 현관 옆 헛간', kind: 'floor', size: [1.82, 0.08, 1.82],
    desc: '원작 五 「物置きの粗末な天井板は、持上げて見ると何なくとれた」. 대패질 안 한 폭 제각각의 삼나무 막판 다섯 장을 根太 두 줄에 얹었을 뿐. 밑면 y=0, 헛간 천장 2.1m에 단다. 상태: o.lifted 이면 한 장이 들려 위로 검은 틈이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), ws = [0.4, 0.33, 0.38, 0.36, 0.35], tex = grainTex('rough', '#8e7658', '#5a4632', { n: 50, wave: 6 });
      let x = -0.91;
      ws.forEach((w, i) => {
        const th = 0.012 + (i % 3) * 0.003, cx = x + w / 2; x += w;
        const b = grp(B(w - 0.006, th, 1.82, 0x8e7658, 0, 0, 0, { t: 0.003 }), flat(w - 0.01, 1.8, tex, 0, -th / 2 - 0.0005, 0, { rx: HP }));
        if (o.lifted && i === 2) { b.position.set(cx + 0.05, 0.12, 0.1); b.rotation.set(0.08, 0, 0.25); g.add(b); g.add(M(new THREE.PlaneGeometry(w - 0.01, 1.8), DARK, cx, 0.055, 0, { rx: HP, ink: false })); }
        else { b.position.set(cx, 0.06 + th / 2, 0); g.add(b); }
      });
      [-0.6, 0.6].forEach((z) => g.add(B(1.82, 0.06, 0.045, 0x6e5a44, 0, 0.03, z)));
      return g;
    },
  });
  R('monooki-tana', {
    name: '헛간 선반과 잡동사니', room: '6 현관 옆 헛간', kind: 'floor', size: [1.6, 1.6, 0.53],
    desc: '헛간 안쪽 막판 선반: 숯섬(炭俵), 고리짝, 절임통, 대빗자루, 양철 들통. 고증 추정(원작은 부서진 의자만 적음). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = 0x8a7458;
      [-0.77, 0.77].forEach((x) => g.add(B(0.05, 1.6, 0.45, w, x, 0.8, 0)));
      [0.8, 1.55].forEach((y) => g.add(B(1.6, 0.03, 0.45, w, 0, y, 0)));
      const straw = TX('straw', 64, 64, (x, cw, ch) => { x.fillStyle = '#b49a62'; x.fillRect(0, 0, cw, ch); x.strokeStyle = 'rgba(90,70,30,.5)'; for (let i = 0; i < cw; i += 3) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 2, ch); x.stroke(); } });
      const tawara = M(new THREE.CylinderGeometry(0.17, 0.2, 0.5, 14), new THREE.MeshToonMaterial({ map: straw }), -0.4, 0.25, 0.02, { t: 0.005 });
      add(g, tawara, tor(0.19, 0.008, 0x6a5a3a, -0.4, 0.12, 0.02, { rx: HP }), tor(0.18, 0.008, 0x6a5a3a, -0.4, 0.38, 0.02, { rx: HP }));
      add(g, B(0.7, 0.28, 0.42, 0xa88a5a, 0.3, 0.955, 0, { t: 0.005 }), B(0.72, 0.06, 0.44, 0x9a7c4c, 0.3, 1.1, 0, { t: 0.004 }));
      g.add(lathe([[0.17, 0], [0.19, 0.2], [0.18, 0.38], [0, 0.38]], 0x8a6a44, 0.35, 0, 0.02));
      [0.06, 0.32].forEach((y) => g.add(tor(0.186, 0.008, 0x6a5a3a, 0.35, y, 0.02, { rx: HP })));
      add(g, rod([0.7, 0, 0.2], [0.62, 1.4, 0.18], 0.012, 0xc8b07a), lathe([[0.1, 0], [0.05, 0.3], [0.015, 0.32], [0, 0.32]], 0x9a8a4a, 0.7, 0, 0.21));
      add(g, lathe([[0.1, 0], [0.13, 0.25], [0.125, 0.26], [0, 0.26]], C.tin, -0.1, 0.815, 0.0, { seg: 16 }), tor(0.12, 0.003, C.iron, -0.1, 1.08, 0.0, { arc: PI, t: 0.001 }));
      return g;
    },
  });
  function shards(g, len, y, seed, big = 4) {      // 담 위 맥주병 유리 파편
    const r = rng(seed), cols = [0x6b3f1e, 0x7a4a24, 0x3f5e3a, 0x587a52, 0xb9c9c4];
    for (let i = 0; i < 26; i++) {
      const h = i < big ? 0.1 + r() * 0.06 : 0.03 + r() * 0.05, w = 0.02 + r() * 0.06;
      const s = T.box(w, h, 0.004, cols[Math.floor(r() * cols.length)], -len / 2 + 0.05 + r() * (len - 0.1), y + h / 2 - 0.01, (r() - 0.5) * 0.08, { t: 0.0015, rz: (r() - 0.5) * 0.7, ry: r() * PI });
      g.add(s);
    }
  }
  function formTex(k) {
    return TX('form-' + k, 256, 256, (x, w, h) => {
      x.fillStyle = '#9a968d'; x.fillRect(0, 0, w, h); const r = rng(55);
      for (let j = 0; j < h; j += 26) { x.fillStyle = 'rgba(60,58,54,.25)'; x.fillRect(0, j, w, 2); }
      for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '70,68,64' : '190,186,178'},.15)`; x.fillRect(r() * w, r() * h, 2, 2); }
      x.fillStyle = 'rgba(70,74,60,.25)'; x.fillRect(0, h - 30, w, 30);
    });
  }
  R('concrete-hei', {
    name: '유리 파편을 박은 콘크리트 담(한 칸)', room: '6 헛간 밖 / 10 서양관 강 쪽', kind: 'floor', size: [1.86, 2.05, 0.26],
    desc: '원작 四 「邸を取囲んだ甚だしく野暮なコンクリート塀と（その塀の上部には盗賊よけのガラスの破片さえ植えつけてあった）」, 五 「人の背よりは少し高いコンクリートの塀」. 높이 1.85m, 판 거푸집 자국, 위에 갈색·녹색 맥주병 조각(군데군데 아주 큰 것). 상태 없음. 피는 표현하지 않는다.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(1.86, 0.1, 0.25, C.concreteD, 0, 0.05, 0, { t: 0.01 }), B(1.82, 1.75, 0.15, C.concrete, 0, 0.975, 0, { t: 0.01 }), B(1.86, 0.06, 0.19, C.concreteD, 0, 1.88, 0, { t: 0.008 }));
      add(g, vsheet(1.8, 1.72, formTex('a'), 0, 0.97, 0.0755), vsheet(1.8, 1.72, formTex('a'), 0, 0.97, -0.0755, { ry: PI }));
      shards(g, 1.82, 1.91, 9);
      return g;
    },
  });

  // ======================================================================
  // 7. 吾妻橋 汽船発着所 — 六·十二
  // ======================================================================
  function deckTex() {
    return TX('deck', 256, 256, (x, w, h) => {
      x.fillStyle = '#6e604e'; x.fillRect(0, 0, w, h); const r = rng(61);
      for (let j = 0; j < h; j += 21) { x.fillStyle = 'rgba(20,16,12,.6)'; x.fillRect(0, j, w, 2); for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '40,34,28' : '150,138,118'},.15)`; x.fillRect(r() * w, j + 3, 40 + r() * 60, 16); } }
    });
  }
  R('hatchakujo', {
    name: '기선 발착소 부잔교', room: '7 아즈마바시 기선 발착소', kind: 'floor', size: [6.1, 2.72, 4.1],
    desc: '원작 六 「隅田川の水の上に浮んでいる、四角な船の様なもので、待合客のベンチも、客用の便所も、皆そのブカブカと動く船の上に設けられている」. 타르 칠한 나무 함선 6×4m, 갑판은 물 위 1尺(0.33m), 나무 방현재·무쇠 계선주·쇠사슬 난간, 모서리 전등. 밑면 y=0 = 수면. 상태: o.lit 이면 전등이 켜진다(엔진은 출렁임을 준다).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(6.0, 0.32, 4.0, C.tar, 0, 0.16, 0, { t: 0.012 }), flat(5.98, 3.98, deckTex(), 0, 0.3205, 0));
      [-1, 1].forEach((s) => add(g, B(6.1, 0.1, 0.06, 0x4a3a2a, 0, 0.2, s * 2.02), B(0.06, 0.1, 4.0, 0x4a3a2a, s * 3.02, 0.2, 0)));
      [[-2.4, 1.85], [2.4, 1.85]].forEach(([x, z]) => add(g, Y(0.07, 0.08, 0.3, C.iron, x - 0.12, 0.47, z), Y(0.07, 0.08, 0.3, C.iron, x + 0.12, 0.47, z), Y(0.09, 0.09, 0.03, C.iron, x - 0.12, 0.635, z), Y(0.09, 0.09, 0.03, C.iron, x + 0.12, 0.635, z)));
      [-1, 1].forEach((s) => { [-1.8, -0.6, 0.6, 1.8].forEach((z) => g.add(B(0.06, 0.8, 0.06, C.tin, s * 2.95, 0.72, z))); g.add(Y(0.012, 0.012, 3.6, C.iron, s * 2.95, 1.05, 0, { rx: HP })); g.add(Y(0.01, 0.01, 3.6, C.iron, s * 2.95, 0.75, 0, { rx: HP })); });
      add(g, Y(0.05, 0.06, 2.4, 0x4a4a46, 2.85, 1.52, -1.85), B(0.5, 0.05, 0.05, 0x4a4a46, 2.7, 2.6, -1.85), lathe([[0.03, 0.12], [0.08, 0.08], [0.13, 0.01], [0.14, 0]], 0, 2.48, 2.48, -1.85, { mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xfff1d0, side: THREE.DoubleSide }) : SHADE }));
      if (o.lit) g.add(T.glow(0xffe2a0, 0.05, 0.06, 0.05, 2.48, 2.5, -1.85));
      return g;
    },
  });
  function hTextRTL(x, text, cx, cy, size, color = '#1d1a17') {    // 전전 가로 간판: 오른쪽→왼쪽
    x.fillStyle = color; x.font = `bold ${size}px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    const ch = Array.from(text), step = size * 1.1;
    ch.forEach((c, i) => x.fillText(c, cx + ((ch.length - 1) / 2 - i) * step, cy));
  }
  R('machiai', {
    name: '발착소 대합 지붕과 벤치', room: '7 아즈마바시 기선 발착소', kind: 'floor', size: [3.8, 2.52, 2.3],
    desc: '부잔교 위의 함석지붕 대합소: 기둥 여섯, 뒤판벽에 오른쪽부터 읽는 가로 간판 「汽船発着所」, 정류장 판 「吾妻橋 言問 白鬚 千住大橋」(원작 六에 나오는 정류장), 긴 벤치. 간판 서체·배치는 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), wd = 0x5a4a3a;
      [-1.75, 0, 1.75].forEach((x) => [-0.95, 0.95].forEach((z) => g.add(B(0.1, 2.3, 0.1, wd, x, 1.15, z))));
      const roof = B(3.8, 0.05, 2.3, C.tin, 0, 2.4, 0, { t: 0.01 }); roof.rotation.x = 0.08; g.add(roof);
      g.add(B(3.6, 1.9, 0.03, 0x6a5a48, 0, 1.25, -0.97));
      g.add(vsheet(1.6, 0.36, TX('hatch-sign', 400, 90, (x, w, h) => { x.fillStyle = '#e8dfc6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2420'; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8); hTextRTL(x, '기선발착소', w / 2, h / 2 + 2, 56); }), 0, 2.0, -0.95));
      g.add(vsheet(0.5, 0.9, TX('route', 128, 230, (x, w, h) => { x.fillStyle = '#efe8d4'; x.fillRect(0, 0, w, h); vwrite(x, ['아즈마바시', '고토토이', '시라히게', '센주오하시'], { right: w - 18, top: 14, size: 24, lh: 1.1, step: 30, weight: 'bold' }); }), -1.2, 1.35, -0.95));
      add(g, B(3.4, 0.05, 0.4, 0x7a6448, 0, 0.45, -0.72), B(3.4, 0.3, 0.04, 0x7a6448, 0, 0.7, -0.92));
      [-1.5, 0, 1.5].forEach((x) => g.add(B(0.05, 0.43, 0.36, wd, x, 0.215, -0.72)));
      return g;
    },
  });
  R('benjo', {
    name: '부인용 한 칸 변소', room: '7 아즈마바시 기선 발착소', kind: 'floor', size: [1, 2.14, 1.3],
    desc: '원작 六 「便所と云っても婦人用の一つきりの箱みたいなもの」. 부잔교 한쪽의 판자 상자(0.9×1.2m), 위에 환기 살창, 문에 「婦人用」 팻말(글자는 고증 추정). 바닥 구멍 자세한 모습은 benjo-ana. 상태: o.open 이면 문이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), wd = 0x7a6852;
      add(g, B(0.9, 2.0, 0.02, wd, 0, 1.0, -0.59), B(0.02, 2.0, 1.2, wd, -0.44, 1.0, 0), B(0.02, 2.0, 1.2, wd, 0.44, 1.0, 0), B(0.9, 0.02, 1.2, 0x6a5a48, 0, 0.01, 0));
      add(g, B(1.0, 0.04, 1.3, C.tin, 0, 2.08, 0, { rx: -0.06 }), B(0.9, 0.12, 0.02, wd, 0, 1.94, 0.59));
      for (let i = 0; i < 5; i++) g.add(S(0.6, 0.012, 0.02, 0x4a3a2a, 0, 1.6 + i * 0.05, -0.58));
      add(g, M(new THREE.PlaneGeometry(0.2, 0.45), DARK, 0, 0.0205, -0.1, { rx: -HP, ink: false }), B(0.26, 0.02, 0.51, 0x5a4a3a, 0, 0.02, -0.1));
      const d = new THREE.Group(); add(d, B(0.86, 1.86, 0.025, 0x857058, 0.43, 0.93, 0), vsheet(0.12, 0.2, TX('fujinyo', 64, 110, (x, w, h) => { x.fillStyle = '#ece4cf'; x.fillRect(0, 0, w, h); vwrite(x, ['부인용'], { right: w / 2, top: 8, size: 28, lh: 1.15, weight: 'bold' }); }), 0.43, 1.55, 0.014));
      d.position.set(-0.43, 0.02, 0.6); d.rotation.y = o.open ? -1.3 : 0; g.add(d);
      return g;
    },
  });
  function riverTex(k) {
    return TX('river-' + k, 256, 256, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2c3a36'); gr.addColorStop(1, '#1d2724'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      const r = rng(k.length * 7); x.strokeStyle = 'rgba(120,140,130,.25)'; x.lineWidth = 2;
      for (let i = 0; i < 18; i++) { const y0 = r() * h; x.beginPath(); x.moveTo(0, y0); x.bezierCurveTo(w * 0.3, y0 - 10, w * 0.6, y0 + 10, w, y0); x.stroke(); }
    });
  }
  R('benjo-ana', {
    name: '변소 바닥 구멍과 한 자 아래 강물', room: '7 아즈마바시 기선 발착소', kind: 'floor', size: [0.9, 0.33, 1.2],
    desc: '원작 六 「木の床が長方形に切抜いてあって、その下をすぐ、一尺ばかりの所を、大川の水がドブリドブリと流れている」, 「時々ごもくなどが、検微鏡の中の微生物の様に、穴の端から現われて」. 장선 위 바닥판에 20×45cm 직사각 구멍, 30cm 아래 검푸른 물과 지푸라기·잎 부스러기. 밑면 y=0 = 수면. 시체는 직접 보여 주지 않는다. 상태: o.shadow 물속에 형체 없는 어두운 그림자만, o.hair 수면에 검은 머리털 한 줌(가발 암시).',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.9, 0.012, 1.2, C.waterD, 0, 0.006, 0, { ink: false }), flat(0.9, 1.2, riverTex('benjo'), 0, 0.0125, 0));
      [[-0.06, -0.15, 0x9a8a4a], [0.04, 0.1, 0x6a5a3a], [0.0, 0.3, 0xd8d0bc]].forEach(([x, z, c], i) => g.add(S(i === 2 ? 0.03 : 0.05, 0.002, i === 2 ? 0.02 : 0.006, c, x, 0.014, z, { ry: i, ink: false })));
      if (o.shadow) g.add(aSheet(0.28, 0.5, TX('shadow', 64, 128, (x, w, h) => { x.clearRect(0, 0, w, h); const gr = x.createRadialGradient(32, 50, 4, 32, 64, 60); gr.addColorStop(0, 'rgba(5,8,8,.75)'); gr.addColorStop(1, 'rgba(5,8,8,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }), 0, 0.009, -0.1, { rx: -HP }));
      if (o.hair) for (let i = 0; i < 9; i++) g.add(rod([-0.04 + i * 0.01, 0.0135, -0.12], [-0.06 + i * 0.018, 0.0135, 0.02 + (i % 3) * 0.02], 0.002, C.wig));
      const fl = 0x6a5a48;
      [[-1, 0.35], [1, 0.35]].forEach(([s, w]) => g.add(B(w, 0.03, 1.2, fl, s * (0.1 + w / 2), 0.315, 0, { t: 0.004 })));
      [[-1], [1]].forEach(([s]) => g.add(B(0.2, 0.03, 0.375, fl, 0, 0.315, s * 0.4125, { t: 0.004 })));
      [-0.42, 0.42].forEach((x) => g.add(B(0.05, 0.28, 1.2, 0x4a3a2a, x, 0.16, 0)));
      [-0.4, 0.4].forEach((z) => g.add(B(0.84, 0.06, 0.05, 0x4a3a2a, 0, 0.27, z)));
      return g;
    },
  });
  R('kippu-uriba', {
    name: '표 파는 곳', room: '7 아즈마바시 기선 발착소', kind: 'floor', size: [1.1, 2.36, 1.2],
    desc: '원작 六 「切符切りのお爺さん」이 앉는 판자 매표 칸: 앞창과 받침대, 위 간판 「きつぷ」(옛 가나 표기, 고증 추정), 안에 걸상. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), wd = 0x7a6852;
      add(g, B(1.0, 2.1, 0.03, wd, 0, 1.05, -0.5), B(0.03, 2.1, 1.0, wd, -0.5, 1.05, 0), B(0.03, 2.1, 1.0, wd, 0.5, 1.05, 0));
      add(g, B(1.0, 0.95, 0.03, wd, 0, 0.475, 0.5), B(1.0, 0.55, 0.03, wd, 0, 1.825, 0.5), B(0.2, 0.6, 0.03, wd, -0.4, 1.25, 0.5), B(0.2, 0.6, 0.03, wd, 0.4, 1.25, 0.5), B(0.7, 0.04, 0.2, 0x5a4a3a, 0, 0.97, 0.55));
      add(g, B(1.1, 0.05, 1.1, C.tin, 0, 2.15, 0), vsheet(0.6, 0.18, TX('kippu', 200, 60, (x, w, h) => { x.fillStyle = '#e8dfc6'; x.fillRect(0, 0, w, h); hTextRTL(x, '매표소', w / 2, h / 2 + 2, 38); }), 0, 2.27, 0.52));
      add(g, Y(0.15, 0.15, 0.04, 0x6a5a48, 0, 0.5, -0.1), Y(0.02, 0.02, 0.48, 0x5a4a3a, 0, 0.24, -0.1));
      return g;
    },
  });
  R('watari-ita', {
    name: '둑으로 오르는 건널판', room: '7 아즈마바시 기선 발착소', kind: 'floor', size: [1.12, 2.32, 4.85],
    desc: '원작 六: 발착소는 吾妻橋 서쪽 끝, 雷門 전차 정류장에서 조금 북쪽으로 가 둑을 내려간 곳. 부잔교와 둑을 잇는 경사 판, 미끄럼막이 가로대와 양쪽 손잡이. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), rise = 1.4, run = 4.8;
      g.add(plank([0, 0.03, run / 2], [0, rise + 0.03, -run / 2], 1.0, 0.05, 0x6a5a48));
      for (let i = 1; i < 12; i++) { const t = i / 12; g.add(plank([-0.45, 0.065 + rise * t, run / 2 - run * t], [0.45, 0.065 + rise * t, run / 2 - run * t], 0.04, 0.025, 0x4a3a2a, { t: 0.003 })); }
      [-0.53, 0.53].forEach((x) => { [0, 0.5, 1].forEach((t) => g.add(B(0.05, 0.9, 0.05, 0x4a3a2a, x, rise * t + 0.45, run / 2 - run * t))); g.add(rod([x, 0.9, run / 2], [x, rise + 0.9, -run / 2], 0.025, 0x5a4a3a)); });
      return g;
    },
  });
  function wig(o = {}) {
    const g = new THREE.Group(), wet = o.wet !== false, c = wet ? 0x15181c : C.wig;
    g.add(M(new THREE.SphereGeometry(0.1, 16, 10, 0, PI * 2, 0, PI * 0.55), c, 0, 0, 0, { s: [1, 0.7, 1.18], t: 0.003 }));
    const r = rng(17);
    for (let i = 0; i < 44; i++) {
      const a = r() * PI * 2, el = r() * 0.9, rr = 0.1 * Math.sin(el + 0.6), len = 0.06 + r() * (wet ? 0.08 : 0.1);
      const sx = Math.cos(a) * rr, sz = Math.sin(a) * rr * 1.18, sy = Math.cos(el + 0.6) * 0.07;
      const ex = sx * (1.5 + r() * 0.4), ez = sz * (1.5 + r() * 0.4), ey = Math.max(0.004, sy - len * (wet ? 0.6 : 0.2));
      g.add(rod([sx, sy, sz], [ex, ey, ez], 0.011 * (wet ? 0.8 : 1.1), r() > 0.5 ? c : 0x22201e, { r2: 0.003, seg: 6, t: 0.002 }));
    }
    if (wet) for (let i = 0; i < 6; i++) g.add(ball(0.004, 0xbfd4d6, (r() - 0.5) * 0.2, 0.06 + r() * 0.02, (r() - 0.5) * 0.2, { mat: GLASS, ink: false }));
    g.position.y = 0.0;
    return g;
  }
  R('nure-katsura', {
    name: '젖은 가발', room: '7 아즈마바시 기선 발착소', kind: 'hand', size: [0.33, 0.1, 0.4],
    desc: '원작 六 「モジャモジャした死骸の頭の毛を掴んで引上げようとすると、その頭髪が頭の地肌から、ズルズルとはがれて来た」, 「ふさふさとした鬘」. 숱 많고 덥수룩한 검은 머리 가발(千束町 松居에서 로쿠로가 본명으로 주문). 시체 대신 이 소품만 보여 준다. 상태: o.wet=false 면 마른 상태(부풀어 덥수룩).',
    build: (o = {}) => wig(o),
  });

  // ======================================================================
  // 8. 帳場の自動車 車内(四月二十日の夜) — 八·十
  // ======================================================================
  function gaugeTex(k) {
    return TX('gauge-' + k, 64, 64, (x, w, h) => {
      x.fillStyle = '#1a1714'; x.fillRect(0, 0, w, h); x.fillStyle = '#e2d8c0'; x.beginPath(); x.arc(32, 32, 28, 0, 7); x.fill();
      x.strokeStyle = '#222'; for (let i = 0; i < 9; i++) { const a = PI * 0.75 + (i / 8) * PI * 1.5; x.beginPath(); x.moveTo(32 + Math.cos(a) * 22, 32 + Math.sin(a) * 22); x.lineTo(32 + Math.cos(a) * 27, 32 + Math.sin(a) * 27); x.stroke(); }
      x.strokeStyle = '#8a2a1a'; x.lineWidth = 2; x.beginPath(); x.moveTo(32, 32); x.lineTo(14, 22); x.stroke();
    });
  }
  R('car-unten-dai', {
    name: '전세 자동차 앞자리(운전대)', room: '8 帳場 자동차 안', kind: 'floor', size: [1.42, 1.46, 1.3],
    desc: '원작 八 「運転手台の上に小さな鏡に映っている、彼の顔をじっと見つめた」. 1920년대 미국제 4문 세단을 帳場가 전세로 굴리는 차(차종은 고증 추정), 좌측통행이라 오른쪽 운전대: 나무 계기판·계기 둘, 네 살 나무 핸들, 위아래로 나뉜 앞유리와 그 위 작은 거울, 검은 가죽 앞 벤치, 변속·주차 레버, 페달 셋. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), body = 0x1d1f22, dash = 0x5a3a22;
      add(g, B(1.4, 0.04, 1.3, 0x2b2b2b, 0, 0.02, 0), B(1.36, 0.44, 0.06, dash, 0, 0.64, -0.62), B(1.36, 0.04, 0.16, body, 0, 0.88, -0.58));
      [[0.22, 'a'], [0.4, 'b']].forEach(([x, k]) => g.add(vsheet(0.08, 0.08, gaugeTex(k), x, 0.72, -0.589)));
      add(g, S(0.03, 0.03, 0.02, C.nickel, -0.05, 0.7, -0.585), S(0.06, 0.03, 0.01, C.brass, 0.1, 0.62, -0.588));
      [-1, 1].forEach((s) => add(g, rod([s * 0.68, 0.86, -0.6], [s * 0.67, 1.4, -0.52], 0.022, body), B(0.03, 0.55, 1.2, body, s * 0.69, 0.5, 0.02), B(0.03, 0.05, 1.2, body, s * 0.69, 0.82, 0.02)));
      add(g, B(1.4, 0.05, 0.3, body, 0, 1.425, -0.45), B(1.34, 0.03, 0.03, body, 0, 1.13, -0.56), glass(1.3, 0.25, 0.006, 0, 1.0, -0.565), glass(1.3, 0.25, 0.006, 0, 1.27, -0.545));
      add(g, S(0.008, 0.05, 0.008, C.nickel, 0, 1.375, -0.5), S(0.15, 0.055, 0.012, C.nickel, 0, 1.34, -0.49), M(new THREE.PlaneGeometry(0.135, 0.042), MIRROR, 0, 1.34, -0.483, { ink: false, ry: PI }));
      g.add(rod([0.33, 0.52, -0.6], [0.33, 0.86, -0.3], 0.022, C.black));
      const wh = new THREE.Group();
      add(wh, tor(0.19, 0.013, 0x4a2a1a, 0, 0, 0, { ts: 32 }), Y(0.03, 0.03, 0.03, C.black, 0, 0, 0, { rx: HP }));
      [0, 1, 2, 3].forEach((i) => { const sp = S(0.38, 0.012, 0.012, 0x4a2a1a, 0, 0, 0); sp.rotation.z = (i * PI) / 4 + PI / 8; if (i < 2) wh.add(sp); });
      add(wh, S(0.1, 0.008, 0.008, C.nickel, 0.05, 0.02, 0.02), S(0.08, 0.008, 0.008, C.nickel, -0.04, 0.025, 0.02));
      wh.position.set(0.33, 0.87, -0.29); wh.rotation.x = -0.8; g.add(wh);
      add(g, B(1.3, 0.14, 0.5, C.leatherK, 0, 0.42, 0.18, { t: 0.006 }), B(1.3, 0.5, 0.12, C.leatherK, 0, 0.72, 0.45, { t: 0.006 }), B(1.3, 0.35, 0.45, 0x1a1a1a, 0, 0.175, 0.2));
      add(g, rod([0.03, 0.04, -0.28], [-0.02, 0.45, -0.16], 0.01, C.nickel), ball(0.022, C.black, -0.02, 0.46, -0.16), rod([0.6, 0.04, -0.1], [0.58, 0.5, -0.04], 0.01, C.nickel));
      [0.22, 0.32, 0.42].forEach((x) => g.add(S(0.06, 0.012, 0.09, C.black, x, 0.1, -0.5, { rx: -0.7 })));
      return g;
    },
  });
  R('car-koubu-za', {
    name: '전세 자동차 뒷좌석', room: '8 帳場 자동차 안', kind: 'floor', size: [1.42, 1.5, 1.0],
    desc: '원작 十: 한 달 뒤 같은 차에 다시 탄 화자는 슌데이가 옆자리 쿠션에 앉아 있는 듯한 기분에 사로잡힌다. 그 뒷좌석: 단추 누빔 모켓 쿠션과 등받이, 문 안쪽 손잡이·창 손잡이, 기둥의 손잡이 고리, 작은 뒷유리, 밝은 천장 내장. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), body = 0x1d1f22, uph = C.moquette;
      const tuft = TX('tuft', 128, 64, (x, w, h) => { x.fillStyle = '#6b6158'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(30,26,22,.45)'; for (let j = 8; j < h; j += 16) for (let i = 8 + ((j / 16) % 2) * 8; i < w; i += 16) { x.beginPath(); x.arc(i, j, 2, 0, 7); x.fill(); } });
      add(g, B(1.4, 0.04, 1.0, 0x2b2b2b, 0, 0.02, 0), B(1.3, 0.18, 0.55, uph, 0, 0.45, 0.12, { t: 0.006 }), B(1.3, 0.36, 0.5, 0x2a2a2a, 0, 0.18, 0.14), B(1.3, 0.55, 0.15, uph, 0, 0.82, 0.42, { t: 0.006 }), vsheet(1.28, 0.53, tuft, 0, 0.82, 0.344));
      [-1, 1].forEach((s) => add(g, B(0.03, 1.0, 1.0, body, s * 0.69, 0.5, 0), B(0.012, 0.4, 0.9, 0x5a5048, s * 0.67, 0.5, 0), rod([s * 0.66, 0.74, -0.3], [s * 0.66, 0.74, -0.2], 0.008, C.nickel), Y(0.02, 0.02, 0.012, C.nickel, s * 0.665, 0.62, -0.1, { rz: HP }), B(0.03, 0.45, 1.0, body, s * 0.69, 1.25, 0), glass(0.006, 0.36, 0.6, s * 0.685, 1.2, -0.1), tor(0.04, 0.006, 0x5a5048, s * 0.65, 1.3, 0.35, { ry: HP, t: 0.002 })));
      add(g, B(1.4, 0.45, 0.03, body, 0, 1.25, 0.49), glass(0.36, 0.14, 0.006, 0, 1.28, 0.475), B(1.4, 0.04, 1.0, body, 0, 1.48, 0), B(1.36, 0.01, 0.96, 0xc9bfae, 0, 1.455, 0, { t: 0.002 }));
      return g;
    },
  });
  function glove(thumbSide, btn, o = {}) {       // 손바닥을 아래로 놓은 장갑, 손가락이 -z
    const g = new THREE.Group(), c = o.color || C.glove, t = 0.002;
    const palm = ball(0.05, c, 0, 0.013, 0, { t }); palm.scale.set(0.92, 0.27, 1.05); g.add(palm);
    [[0.031, 0.07], [0.011, 0.08], [-0.009, 0.077], [-0.029, 0.062]].forEach(([dx, len], i) => {
      const x = dx * thumbSide, z0 = -.031, z1 = -.045 - len;
      add(g, rod([x, 0.012, z0], [x * 1.06, 0.011, z1], 0.0095, c, { r2: 0.0085, seg: 8, t }), ball(0.0085, c, x * 1.06, 0.011, z1, { t }));
      if (i < 3) g.add(S(0.002, 0.0005, 0.03, 0x2a1a10, x, 0.0225, z0 + 0.03, { ink: false }));
    });
    add(g, rod([thumbSide * .034, 0.011, -0.005], [thumbSide * .057, 0.011, -0.05], 0.011, c, { r2: 0.0095, seg: 8, t }), ball(0.0095, c, thumbSide * .057, 0.011, -0.05, { t }));
    const cuff = Y(0.042, 0.045, 0.075, c, 0, 0.016, 0.085, { rx: HP, seg: 14, t }); cuff.scale.set(1, 1, 0.42); g.add(cuff);
    g.add(M(new THREE.CircleGeometry(0.04, 14), T.mat(C.gloveL), 0, 0.016, 0.1226, { s: [1, 0.42, 1], ink: false }));
    add(g, S(0.002, 0.0006, 0.035, 0x2a1a10, thumbSide * 0.012, 0.0335, 0.065, { ink: false }), S(0.022, 0.003, 0.016, c, thumbSide * 0.012, 0.034, 0.072, { t: 0.001 }));
    const sx = thumbSide * 0.019, sy = 0.035, sz = 0.072;
    g.add(tor(0.0045, 0.0012, 0x8a8a84, sx, sy + 0.0012, sz, { rx: HP, ts: 14, t: 0.0004 }));
    if(btn){const b=botan();b.position.set(sx,sy+.0015,sz);g.add(b);}
    else g.add(Y(.0035,.0035,.0015,0x19120d,sx,sy+.0007,sz,{ink:false,seg:12}));
    return g;
  }
  function glovePair(rBtn, lBtn, o = {}) {
    const g = new THREE.Group();
    const lg = glove(1, lBtn, o); lg.position.set(-0.07, 0, 0); lg.rotation.y = 0.08; g.add(lg);
    const rg = glove(-1, rBtn, o); rg.position.set(0.07, 0, 0.01); rg.rotation.y = -0.1; g.add(rg);
    if (o.tissue) g.add(S(0.34, 0.0008, 0.32, 0xf2efe6, 0, 0.0004, -0.01, { ink: false }));
    return g;
  }
  function driverGloves(fitted){
    const pair=glovePair(fitted,true);
    pair.addEventListener('added',function compare(){
      pair.removeEventListener('added',compare);
      if(pair.userData.spaceEntry||!pair.userData.propDef)return;
      // Same fasteners, same order and states, seen under a magnifier.
      const plate=TX('wrists-'+Number(fitted),928,388,(x)=>{
        const r=rng(163);
        for(const [u,cap] of [[231,true],[697,fitted]]){
          x.save();x.translate(u,190);
          x.fillStyle='#372419';x.beginPath();x.ellipse(0,0,191,187,0,0,7);x.fill();
          x.strokeStyle='#aa8048';x.lineWidth=6;x.stroke();x.clip();
          x.fillStyle='#513221';x.fillRect(-191,-128,385,258);
          for(let j=0;j<1250;j++){
            x.fillStyle=j%2?'#be977234':'#23160d59';x.fillRect(r()*370-185,r()*250-125,1+r()*5,2);
          }
          x.strokeStyle='#a17957';x.lineWidth=4;x.setLineDash([11,7]);
          for(const y of [-117,117]){x.beginPath();x.moveTo(-180,y);x.lineTo(180,y);x.stroke();}
          x.setLineDash([]);
          if(cap){
            x.beginPath();x.arc(0,0,137,0,7);x.clip();x.drawImage(buttonFace().image,-137,-137,274,274);
          }else{
            for(const [radius,tint] of [[107,'#22160f'],[100,'#868077'],[93,'#ccc1ab'],[83,'#63584b'],[75,'#19110b']]){
              x.fillStyle=tint;x.beginPath();x.arc(0,0,radius,0,7);x.fill();
            }
          }
          x.restore();
        }
      });
      pair.add(aSheet(.26,.109,plate,0,.021,.199,{rx:-HP}));
      pair.position.z-=.039;pair.scale.setScalar(.73);
    });
    return pair;
  }
  R('unten-tebukuro', {
    name: '운전수의 겨울 장갑(오른손 단추 없음)', room: '8 帳場 자동차 안', kind: 'hand', size: [0.24, 0.04, 0.27],
    desc: '원작 八 「武骨な手先に似合わしからぬ上等の手袋」, 「時候はずれの冬物」, 「運転手の右手にはめた手袋の飾釦がとれてしまって、ホックの坐金丈けしか残っていない」. 짙은 밤색 영국제(泉屋 감정) 가죽 겨울 장갑, 안감 양모. 왼손에는 「R・K・BROS・CO・」 장식 단추, 오른손은 坐金만. 11/28 로쿠로가 아오키에게 줌. 상태: o.fitted 이면 천장에서 주운 단추를 오른손 坐金에 끼운다(꼭 맞음).',
    build: (o = {}) => driverGloves(!!o.fitted),
  });
  // ======================================================================
  // 9. 洋館 一階 六郎の書斎 — 九
  // ======================================================================
  const bail = (g, x, y, z) => add(g, S(0.07, 0.022, 0.004, C.brass, x, y + 0.008, z, { t: 0.001 }), tor(0.026, 0.003, C.brass, x, y + 0.004, z + 0.006, { arc: PI, rz: PI, t: 0.001 }));
  R('ryousode-tsukue', {
    name: '로쿠로의 양수 책상', room: '9 서양관 서재', kind: 'floor', size: [1.5, 0.86, 0.8],
    desc: '원작 九 「書棚という書棚、抽斗という抽斗を調べ廻った」. 떡갈나무 양수(兩袖) 책상: 녹색 가죽 상판, 좌우 서랍 셋씩과 가운데 서랍(놋쇠 손잡이·열쇠 구멍), 위에 압지대·놋쇠 잉크 스탠드·편지칼. 고증 추정. 상태: o.open 이면 오른쪽 위 서랍이 빠진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = C.oak, cd = C.oakD;
      add(g, B(1.5, 0.04, 0.8, cd, 0, 0.76, 0), S(1.3, 0.003, 0.6, 0x3d4a36, 0, 0.7815, 0, { t: 0.001 }));
      [-0.54, 0.54].forEach((x, side) => {
        add(g, B(0.42, 0.05, 0.74, cd, x, 0.025, 0), B(0.42, 0.69, 0.72, c, x, 0.395, 0));
        [0.62, 0.42, 0.18].forEach((y, i) => { const open = o.open && side === 1 && i === 0, z = 0.362 + (open ? 0.25 : 0), h = i === 2 ? 0.26 : 0.17; g.add(S(0.36, h, 0.014, 0x8a6440, x, y, z, { t: 0.002 })); if (open) g.add(B(0.34, h - 0.03, 0.6, c, x, y - 0.01, z - 0.31, { t: 0.003 })); bail(g, x, y, z + 0.007); g.add(S(0.01, 0.016, 0.003, 0x1a1410, x, y + 0.045, z + 0.008, { ink: false })); });
      });
      add(g, S(0.6, 0.07, 0.014, 0x8a6440, 0, 0.7, 0.362), B(0.62, 0.5, 0.02, c, 0, 0.42, -0.3));
      bail(g, 0, 0.69, 0.369);
      add(g, S(0.5, 0.012, 0.34, 0x2e3a2c, 0, 0.788, 0.1), S(0.46, 0.002, 0.3, 0xe6e0cc, 0, 0.795, 0.1, { ink: false }), S(0.06, 0.013, 0.34, 0x5a2a1e, -0.22, 0.789, 0.1), S(0.06, 0.013, 0.34, 0x5a2a1e, 0.22, 0.789, 0.1));
      add(g, S(0.3, 0.015, 0.14, C.brass, 0.0, 0.79, -0.22), lathe([[0.03, 0], [0.032, 0.04], [0.015, 0.05], [0, 0.05]], 0xb8c8c8, -0.07, 0.797, -0.22, { mat: GLASS, ink: false }), lathe([[0.03, 0], [0.032, 0.04], [0.015, 0.05], [0, 0.05]], 0xb8c8c8, 0.07, 0.797, -0.22, { mat: GLASS, ink: false }), ball(0.012, C.brass, -0.07, 0.85, -0.22), ball(0.012, C.brass, 0.07, 0.85, -0.22));
      add(g, S(0.18, 0.003, 0.02, C.silver, 0.45, 0.782, 0.15, { ry: 0.4, t: 0.001 }), sY(0.005, 0.005, 0.14, C.black, 0.15, 0.79, -0.12, { rz: HP, ry: 0.2 }));
      return at(g, 0.54, 0.65, 0.5);
    },
  });
  R('kaiten-isu', {
    name: '떡갈나무 회전의자', room: '9 서양관 서재', kind: 'floor', size: [0.53, 0.87, 0.5],
    desc: '1920년대 사무용 떡갈나무 회전의자(banker\'s chair): 안장형 좌판, 살대 등받이와 팔걸이, 가운데 기둥에 네 발과 바퀴. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = C.oak;
      add(g, B(0.48, 0.04, 0.44, c, 0, 0.48, 0), Y(0.06, 0.07, 0.08, C.iron, 0, 0.42, 0), Y(0.025, 0.025, 0.3, C.iron, 0, 0.25, 0));
      [0, 1, 2, 3].forEach((i) => { const a = PI / 4 + i * HP; add(g, rod([0, 0.12, 0], [Math.cos(a) * 0.29, 0.04, Math.sin(a) * 0.29], 0.018, c), ball(0.025, C.iron, Math.cos(a) * 0.29, 0.025, Math.sin(a) * 0.29)); });
      g.add(tor(0.24, 0.025, c, 0, 0.84, 0.0, { rx: HP, arc: PI, rz: PI, ts: 20 }));
      for (let i = 0; i < 7; i++) { const a = PI + (i + 0.5) / 7 * PI; g.add(rod([Math.cos(a) * 0.2, 0.5, -Math.sin(a) * 0.2 * -1], [Math.cos(a) * 0.235, 0.84, Math.sin(a) * 0.235], 0.009, c)); }
      [-1, 1].forEach((s) => g.add(rod([s * 0.22, 0.5, 0.12], [s * 0.24, 0.84, 0.02], 0.012, c)));
      return g;
    },
  });
  function bookcase(W, H, D, o = {}) {
    const g = new THREE.Group(), c = o.wood || C.oak, cd = C.oakD, n = o.shelves || 4;
    add(g, B(W, 0.08, D, cd, 0, 0.04, 0), B(0.03, H - 0.08, D, c, -W / 2 + 0.015, 0.04 + (H - 0.08) / 2, 0), B(0.03, H - 0.08, D, c, W / 2 - 0.015, 0.04 + (H - 0.08) / 2, 0), B(W - 0.06, H - 0.08, 0.015, 0x4a3420, 0, 0.04 + (H - 0.08) / 2, -D / 2 + 0.0075), B(W + 0.04, 0.07, D + 0.03, cd, 0, H - 0.035, 0.0));
    const sh = (H - 0.15) / n;
    for (let i = 0; i < n; i++) {
      const y = 0.08 + i * sh; g.add(B(W - 0.06, 0.02, D - 0.02, c, 0, y + 0.01, 0));
      if (o.books !== false) g.add(vsheet(W - 0.08, sh * 0.82, spinesTex((o.key || 'bc') + i, (o.seed || 200) + i, o.pal || ['#4a2a1e', '#2a3a2a', '#5a4a2a', '#1e2230', '#6a2a22', '#7a6a4a', '#2a2220'], { title: true }), 0, y + 0.02 + sh * 0.41, D / 2 - 0.08));
    }
    return { g, sh };
  }
  R('garasu-hondana', {
    name: '유리문 책장', room: '9 서양관 서재', kind: 'floor', size: [1.24, 1.95, 0.46],
    desc: '원작 九 「数ある本棚の中に」 — 서재의 여러 책장 가운데 열려 있는 유리문 떡갈나무 책장. 양서·실무서·소설(로쿠로는 「仲々の小説好き」). 상태: o.open 이면 왼쪽 유리문이 열린다.',
    build: (o = {}) => {
      const { g } = bookcase(1.2, 1.95, 0.4, { key: 'gh', seed: 210 });
      [-0.3, 0.3].forEach((x, i) => {
        const d = new THREE.Group(); add(d, glass(0.56, 1.76, 0.006, 0.3, 0, 0), B(0.035, 1.8, 0.025, C.oak, 0.0175, 0, 0), B(0.035, 1.8, 0.025, C.oak, 0.5825, 0, 0), B(0.6, 0.035, 0.025, C.oak, 0.3, 0.88, 0), B(0.6, 0.035, 0.025, C.oak, 0.3, -0.88, 0), ball(0.01, C.brass, i ? 0.03 : 0.57, 0, 0.02));
        d.position.set(x - 0.3, 0.97, 0.215); if (o.open && i === 0) d.rotation.y = -1.1; g.add(d);
      });
      return g;
    },
  });
  R('jouzen-hondana', {
    name: '단 하나 잠긴 책장', room: '9 서양관 서재', kind: 'floor', size: [0.92, 1.85, 0.46],
    desc: '원작 九 「数ある本棚の中に、たった一つ丈け、さも厳重に鍵のかかっている箇所のあるのを発見しました」, 「やっとその本棚の戸を破壊する許しを得ました」. 판문 두 짝의 떡갈나무 책장, 가운데 놋쇠 자물쇠(열쇠는 로쿠로 시곗줄과 함께 사라짐). 안에 수년간의 일기장, 서류 봉투, 편지 다발, 책. 상태: o.broken 이면 문이 부서져 열리고 자물쇠 언저리가 쪼개져 있다.',
    build: (o = {}) => {
      const { g, sh } = bookcase(0.88, 1.85, 0.4, { key: 'jz', books: false, shelves: 3 });
      const y = (i) => 0.1 + i * sh;
      for (let i = 0; i < 8; i++) g.add(S(0.045, 0.22, 0.16, 0x3a2a1e, -0.36 + i * 0.05, y(2) + 0.11, 0.05, { t: 0.002 }));
      g.add(vsheet(0.4, 0.04, TX('nikki-spines', 256, 32, (x, w, h) => { x.fillStyle = '#3a2a1e'; x.fillRect(0, 0, w, h); x.fillStyle = '#c9a75a'; for (let i = 0; i < 8; i++) x.fillRect(4 + i * 32, 12, 22, 6); }), -0.185, y(2) + 0.18, 0.131));
      [[0.18, 0.02], [0.27, -0.03]].forEach(([x, rz]) => g.add(S(0.24, 0.3, 0.012, C.kraft, x, y(2) + 0.15, 0.02, { rz, t: 0.002 })));
      add(g, S(0.24, 0.06, 0.17, 0xe6dcc4, -0.2, y(1) + 0.03, 0.06, { t: 0.002 }), S(0.012, 0.062, 0.172, 0x8a7a5a, -0.2, y(1) + 0.031, 0.06, { ink: false }), S(0.24, 0.002, 0.012, 0x8a7a5a, -0.2, y(1) + 0.061, 0.06, { ink: false }));
      add(g, S(0.13, 0.19, 0.03, 0x2a2232, 0.12, y(1) + 0.095, 0.05, { t: 0.002 }), S(0.15, 0.02, 0.22, 0xd9cfb4, 0.26, y(1) + 0.01, 0.05, { t: 0.002 }), S(0.15, 0.016, 0.22, 0xc9bfa4, 0.26, y(1) + 0.028, 0.05, { t: 0.002 }));
      g.add(vsheet(0.8, sh * 0.8, spinesTex('jz0', 230, ['#3a2a1e', '#5a2a22', '#2a2a32', '#6a5a3a']), 0, y(0) + 0.02 + sh * 0.4, 0.12));
      const door = (side) => {
        const d = new THREE.Group(); add(d, B(0.42, 1.68, 0.025, C.oak, side * 0.21, 0, 0, { t: 0.004 }), S(0.3, 0.7, 0.01, 0x8a6440, side * 0.21, 0.38, 0.016), S(0.3, 0.7, 0.01, 0x8a6440, side * 0.21, -0.42, 0.016));
        if (side > 0) add(d, S(0.04, 0.09, 0.005, C.brass, 0.4, 0.05, 0.015), S(0.008, 0.02, 0.003, 0x0b0a09, 0.4, 0.05, 0.019, { ink: false }));
        if (o.broken) for (let i = 0; i < 4; i++) d.add(S(0.012, 0.05 + i * 0.02, 0.008, 0xc9a77a, side * (0.4 - i * 0.012), 0.08 - i * 0.04, 0.013, { rz: 0.3 * side, t: 0.001 }));
        d.position.set(-side * 0.42, 0.92, 0.21 + 0.0125); d.rotation.y = o.broken ? side * 1.75 : 0; return d;
      };
      add(g, door(1), door(-1));
      if (o.broken) g.add(S(0.04, 0.09, 0.005, C.brass, 0.05, 0.85, 0.28, { rz: 0.6 }));
      return at(g, -0.2, y(2) + 0.25, 0.12);
    },
  });
  R('takujo-lamp', {
    name: '녹색 갓 탁상 전등', room: '9 서양관 서재', kind: 'floor', size: [0.36, 0.42, 0.18],
    desc: '1910~20년대 사무실·서재에 흔한 놋쇠 받침에 녹색 겹유리 반원통 갓을 단 탁상등(고증 추정). 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, lathe([[0.1, 0], [0.1, 0.01], [0.06, 0.03], [0.02, 0.04], [0, 0.04]], C.brass, 0, 0, 0, { s: [1, 1, 0.7] }), Y(0.01, 0.012, 0.28, C.brass, 0, 0.18, -0.03), rod([0, 0.32, -0.03], [0, 0.33, 0.02], 0.008, C.brass));
      const sh = M(new THREE.CylinderGeometry(0.075, 0.075, 0.34, 18, 1, true, 0, PI), T.mat(0x2f5a3a, { side: THREE.DoubleSide }), 0, 0.34, 0.03, { rz: HP, t: 0.003 });
      g.add(sh);
      add(g, Y(0.077, 0.077, 0.006, C.brass, -0.17, 0.34, 0.03, { rz: HP, t: 0.002 }), Y(0.077, 0.077, 0.006, C.brass, 0.17, 0.34, 0.03, { rz: HP, t: 0.002 }));
      g.add(o.lit ? T.glow(0xfff0c8, 0.22, 0.03, 0.03, 0, 0.3, 0.03) : Y(0.015, 0.015, 0.22, 0xd9d4c4, 0, 0.3, 0.03, { rz: HP }));
      return g;
    },
  });
  function globeTex() {
    return TX('globe', 256, 128, (x, w, h) => {
      x.fillStyle = '#c8c09a'; x.fillRect(0, 0, w, h); x.fillStyle = '#a08a5a';
      [[40, 40, 26, 18], [60, 85, 14, 22], [130, 38, 34, 16], [140, 70, 16, 22], [200, 45, 30, 20], [215, 95, 14, 9]].forEach(([cx, cy, rx, ry]) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0.3, 0, 7); x.fill(); });
      x.strokeStyle = 'rgba(80,60,40,.4)'; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(0, (h / 6) * i); x.lineTo(w, (h / 6) * i); x.stroke(); } for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo((w / 12) * i, 0); x.lineTo((w / 12) * i, h); x.stroke(); }
    });
  }
  R('chikyugi', {
    name: '바닥 지구의', room: '9 서양관 서재', kind: 'floor', size: [0.58, 1.09, 0.52],
    desc: '런던에 2년 머문 실업가의 서재다운 바닥형 지구의, 세 발 받침과 놋쇠 자오환. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = C.oakD;
      [0, 1, 2].forEach((i) => { const a = (i / 3) * PI * 2; g.add(rod([0, 0.35, 0], [Math.cos(a) * 0.28, 0, Math.sin(a) * 0.28], 0.018, c)); });
      add(g, lathe([[0.03, 0], [0.05, 0.05], [0.03, 0.2], [0.045, 0.3], [0.02, 0.38], [0, 0.38]], c, 0, 0.3, 0));
      const gl = M(new THREE.SphereGeometry(0.2, 24, 16), new THREE.MeshToonMaterial({ map: globeTex() }), 0, 0.78, 0, { t: 0.004 }); gl.rotation.z = 0.41; g.add(gl);
      add(g, tor(0.215, 0.006, C.brass, 0, 0.78, 0, { rz: 0.41, ts: 32 }), Y(0.23, 0.23, 0.012, c, 0, 0.7, 0, { seg: 28 }));
      return g;
    },
  });
  R('shorui-tegami', {
    name: '서류 봉투와 편지 다발', room: '9 서양관 서재', kind: 'hand', size: [0.38, 0.04, 0.4],
    desc: '원작 九 「幾つかの袋に入った書類、手紙の束」 — 잠긴 책장 안의 크라프트 서류 봉투 둘과 끈으로 묶은 편지 다발. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [[-0.06, -0.02, 0.1], [0.04, 0.03, -0.08]].forEach(([x, z, ry], i) => { const e = grp(S(0.24, 0.006, 0.33, C.kraft, 0, 0.003 + i * 0.006, 0, { t: 0.0015 }), S(0.24, 0.002, 0.05, 0x9a7448, 0, 0.007 + i * 0.006, -0.14, { ink: false }), Y(0.012, 0.012, 0.002, 0x8a2a2a, 0, 0.008 + i * 0.006, -0.12, { t: 0.0005 })); e.position.set(x, 0, z); e.rotation.y = ry; g.add(e); });
      for (let i = 0; i < 8; i++) g.add(S(0.09, 0.0025, 0.2, i % 2 ? 0xe6dcc4 : 0xd9cfb4, 0.13 + (i % 3) * 0.003, 0.015 + i * 0.0026, 0.05 + (i % 2) * 0.004, { t: 0.0008 }));
      add(g, S(0.094, 0.026, 0.004, 0x8a7a5a, 0.13, 0.026, 0.05, { ink: false }), S(0.004, 0.026, 0.204, 0x8a7a5a, 0.13, 0.026, 0.05, { ink: false }));
      return g;
    },
  });
  const AKA = '(전략) 나는 히라타 이치로라는 청년과 시즈코의 관계를 알았노라. 그러나 시즈코는 도중에 그를 싫어하게 되어, 아버지의 파산을 기회로 그의 앞에서 자취를 감추었다 한다. 그것으로 족하다. 나는 지난 일을 캐묻지 않을 작정이다 운운';
  R('kekkon-nikki', {
    name: '결혼한 해의 일기장(빨간 잉크 난외)', room: '9 서양관 서재', kind: 'hand', size: [0.13, 0.03, 0.19],
    desc: '원작 九 「婚礼の三日前の日記の欄外に、赤インキで、次の様な注意すべき文句が記入してあった」 — 「余は平田一郎なる青年と静子との関係を知れり。…それにてよし。余は既往の詮議立てはせぬ積りなり云々」. 갈색 클로스 장정 当用日記풍 일기장. 상태: o.open 이면 그 쪽이 펼쳐지고 윗난에 빨간 잉크 세로글씨가 보인다.',
    build: (o = {}) => {
      if (!o.open) return bookClosed(0.13, 0.19, 0.03, 0x5a3a26, coverTex('kekkon', '#5a3a26', '일기', null, { size: 34 }), { worn: true, left: true });
      const head = (x, w) => { x.strokeStyle = 'rgba(60,80,120,.45)'; x.lineWidth = 1; x.beginPath(); x.moveTo(12, 96); x.lineTo(w - 12, 96); x.stroke(); x.fillStyle = 'rgba(60,80,120,.7)'; x.font = `11px ${MIN}`; x.fillText('난외', w - 36, 10); x.fillText('월 일 요일', w - 50, 110); };
      const right = printPage('kekkon-r', null, { seed: 21, top: 124, fill: 12, fillRight: 226, head, draw: (x) => vwrite(x, wrapV(AKA, 7), { right: 238, top: 18, size: 10, lh: 1.05, step: 11.6, color: '#b02a2a', hand: true, seed: 3 }) });
      const left = printPage('kekkon-l', null, { seed: 23, top: 124, fill: 12, head });
      return bookOpen(0.13, 0.19, 0.026, 0x5a3a26, left, right);
    },
  });
  function portraitTex() {
    return TX('portrait', 256, 372, (x, w, h) => {
      agePaper(x, w, h, '#ece3cc', 33, 2);
      const gr = x.createRadialGradient(128, 170, 20, 128, 170, 110); gr.addColorStop(0, '#b59a74'); gr.addColorStop(1, 'rgba(236,227,204,1)');
      x.fillStyle = gr; x.beginPath(); x.ellipse(128, 170, 92, 120, 0, 0, 7); x.fill();
      x.fillStyle = '#3a2a1c'; x.beginPath(); x.ellipse(128, 118, 46, 34, 0, PI, 0); x.fill(); x.beginPath(); x.ellipse(128, 112, 50, 26, 0, 0, 7); x.fill();
      x.fillStyle = '#c9ad86'; x.beginPath(); x.ellipse(128, 150, 36, 46, 0, 0, 7); x.fill();
      x.fillStyle = '#2a1e14'; x.beginPath(); x.moveTo(60, 290); x.quadraticCurveTo(128, 200, 196, 290); x.lineTo(196, 300); x.lineTo(60, 300); x.fill();
      x.fillStyle = '#e6dcc4'; x.beginPath(); x.moveTo(112, 210); x.lineTo(128, 250); x.lineTo(144, 210); x.fill();
      vwrite(x, ['오에슌데이'], { right: 128, top: 312, size: 11, lh: 1.0, color: '#3a2a1c' });
    });
  }
  function okuduke() {
    return TX('okuduke', 256, 372, (x, w, h) => {
      agePaper(x, w, h, '#ece3cc', 35, 2);
      x.strokeStyle = '#3a2a1c'; x.lineWidth = 2; x.strokeRect(40, 70, 176, 230);
      vwrite(x, ['　년　월　일 인쇄', '　년　월　일 발행'], { right: 196, top: 86, size: 11, lh: 1.1, step: 18, color: '#3a2a1c' });
      vwrite(x, ['저자　히라타 이치로'], { right: 150, top: 96, size: 17, lh: 1.15, color: '#1d1a17', weight: 'bold' });
      ['발행자', '인쇄자', '발행소'].forEach((t, i) => { vwrite(x, [t], { right: 116 - i * 24, top: 96, size: 11, lh: 1.1, color: '#3a2a1c' }); x.fillStyle = 'rgba(58,42,28,.35)'; x.fillRect(110 - i * 24, 140, 12, 120); });
      x.strokeStyle = '#3a2a1c'; x.strokeRect(48, 228, 40, 40); x.fillStyle = 'rgba(176,42,42,.85)'; x.beginPath(); x.arc(68, 248, 15, 0, 7); x.fill();
      vwrite(x, ['히라타'], { right: 68, top: 231, size: 11, lh: 1.0, color: '#f1e6d6', weight: 'bold' });
      vwrite(x, ['정가　1엔 50전'], { right: 56, top: 90, size: 10, lh: 1.1, color: '#3a2a1c' });
    });
  }
  R('yaneura-no-yugi', {
    name: '오에 슌데이 단편집 『천장 위의 유희』', room: '9 서양관 서재', kind: 'hand', size: [0.128, 0.028, 0.188],
    desc: '원작 九 「この短篇集の巻頭にはコロタイプ版の春泥の肖像が掲げられ、奥附には著者平田一郎と彼の本名が印刷されてあった」, 손때(手摺れ)가 많다. 검보라 클로스 四六判. 권두 사진은 숱 많은 흑발의 젊은 남자(가발과 이어지는 단서). 상태: o.open = portrait(권두 초상·속표지) | colophon(奥附: 著者 平田一郎, 검인 「平田」). 奥附의 다른 칸·정가는 고증 추정.',
    build: (o = {}) => {
      if (o.open === 'portrait') return bookOpen(0.125, 0.185, 0.024, 0x2e2232, printPage('yy-title', null, { draw: (x, w) => { vwrite(x, ['천장 위의 유희'], { right: w / 2 + 10, top: 70, size: 24, lh: 1.15, weight: 'bold' }); vwrite(x, ['오에 슌데이 지음'], { right: w / 2 - 30, top: 160, size: 14, lh: 1.1 }); } }), portraitTex());
      if (o.open === 'colophon') return bookOpen(0.125, 0.185, 0.024, 0x2e2232, okuduke(), printPage('yy-end', null, { fill: 6, seed: 41 }));
      return bookClosed(0.128, 0.188, 0.028, 0x2e2232, coverTex('yaneura', '#2e2232', '천장 위의 유희', '오에 슌데이', { size: 30, ink: '#c9b27a' }), { worn: true });
    },
  });
  function shinseinenCover() {
    return TX('shinseinen-cover', 256, 368, (x, w, h) => {
      agePaper(x, w, h, '#e9dfc2', 44, 4);
      x.fillStyle = '#2a3a4a'; x.fillRect(0, 120, w, 190);
      x.fillStyle = '#e9dfc2'; x.beginPath(); x.arc(90, 210, 46, 0, 7); x.fill();
      x.fillStyle = '#1a1612'; x.beginPath(); x.moveTo(110, 310); x.lineTo(130, 190); x.lineTo(170, 170); x.lineTo(200, 200); x.lineTo(205, 310); x.fill(); x.fillRect(140, 150, 50, 16); x.fillRect(150, 128, 30, 24);
      x.strokeStyle = 'rgba(233,223,194,.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(176, 176); x.quadraticCurveTo(200, 150, 190, 125); x.stroke();
      vwrite(x, ['신청년'], { right: 216, top: 8, size: 34, lh: 1.0, color: '#b03a2a', weight: 'bold', font: GOTH });
      vwrite(x, ['제6권 제12호'], { right: 30, top: 10, size: 13, lh: 1.05, color: '#1d1a17' });
      x.fillStyle = '#1d1a17'; x.font = `bold 16px ${MIN}`; x.textAlign = 'center'; x.fillText('하쿠분칸', w / 2, h - 22);
    });
  }
  function kuchieTex(nail) {
    return TX('kuchie' + (nail ? '-n' : ''), 256, 368, (x, w, h) => {
      x.fillStyle = '#f2eee4'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#9a968c'; x.fillRect(22, 30, 212, 270);
      x.fillStyle = '#d4d0c4'; x.fillRect(30, 38, 196, 254);
      x.strokeStyle = 'rgba(120,70,60,.7)'; x.lineWidth = 1;
      for (let i = 0; i < 10; i++) { x.strokeRect(36 + i * 19, 46, 18, 238); for (let j = 1; j < 14; j++) { x.beginPath(); x.moveTo(36 + i * 19, 46 + j * 17); x.lineTo(54 + i * 19, 46 + j * 17); x.stroke(); } }
      for (let i = 0; i < 8; i++) scribble(x, 216 - i * 19, 52, 120 + (i % 3) * 60, 900 + i, 'rgba(20,18,16,.9)');
      vwrite(x, ['오에 슌데이 씨의 필적'], { right: 14, top: 120, size: 11, lh: 1.05, color: '#1d1a17' });
      if (nail) { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 1; const r = rng(5); for (let i = 0; i < 40; i++) { const px = 40 + r() * 180, py = 50 + r() * 230; x.beginPath(); x.moveTo(px, py); r() > 0.5 ? x.lineTo(px + 10 + r() * 14, py + (r() - 0.5) * 3) : x.lineTo(px + (r() - 0.5) * 3, py + 10 + r() * 14); x.stroke(); } }
    });
  }
  R('shinseinen', {
    name: '『신청년』 제6권 제12호', room: '9 서양관 서재', kind: 'hand', size: [0.152, 0.014, 0.218],
    desc: '원작 九 「博文館発行の雑誌「新青年」第六巻第十二号」, 「口絵に彼の原稿の写真版が原寸のまま原稿紙半枚分程、大きく出ていて、余白に「大江春泥氏の筆蹟」と説明がついていました」, 「厚いアートペーパの上に、縦横に爪の跡の様なものがついている」. 표지 그림은 원작에 없어 새로 그린 시대풍 도안. 상태: o.open 이면 口絵가 펼쳐진다, o.light(비스듬한 빛)이면 아트지 위 가로세로 손톱자국(연필로 덧그린 자국)이 드러난다.',
    build: (o = {}) => o.open
      ? bookOpen(0.15, 0.216, 0.012, 0xe9dfc2, printPage('sn-l', null, { fill: 14, seed: 51 }), kuchieTex(!!o.light))
      : bookClosed(0.152, 0.218, 0.014, 0xe9dfc2, shinseinenCover(), { worn: true }),
  });
  R('yakata-tebukuro', {
    name: '저택에서 나온 같은 장갑 한 켤레', room: '9 서양관 서재', kind: 'hand', size: [0.33, 0.04, 0.32],
    desc: '원작 九: 같은 날 부인에게 부탁해 로쿠로가 외국에서 가져온 장갑을 찾게 하니 운전수 것과 똑같은 한 켤레가 나왔고, 부인은 한 켤레 더 있었을 텐데 하고 의아해한다. 양손 장식 단추가 다 붙은 같은 영국제 장갑, 얇은 종이 위. 상태 없음.',
    build: () => glovePair(true, true, { tissue: true, color: 0x46301f }),
  });

  // ======================================================================
  // 10. 洋館 二階 寝室 と 窓の外 — 六·九·十二
  // ======================================================================
  function brassBed(o = {}) {
    const g = new THREE.Group(), br = C.brass, W = 1.4;
    [[-0.98, 1.25], [0.98, 0.95]].forEach(([z, h]) => {
      [-1, 1].forEach((s) => add(g, Y(0.022, 0.022, h, br, s * 0.68, h / 2, z), ball(0.035, br, s * 0.68, h + 0.025, z)));
      add(g, Y(0.016, 0.016, 1.36, br, 0, h - 0.07, z, { rz: HP }), Y(0.014, 0.014, 1.36, br, 0, h - 0.45, z, { rz: HP }));
      for (let i = 0; i < 5; i++) g.add(Y(0.008, 0.008, 0.38, br, -0.4 + i * 0.2, h - 0.26, z));
    });
    [-1, 1].forEach((s) => g.add(B(0.04, 0.12, 1.92, C.iron, s * 0.67, 0.38, 0)));
    add(g, B(1.34, 0.2, 1.92, 0xe6e0d0, 0, 0.54, 0, { t: 0.006 }));
    const cover = B(1.42, 0.05, 1.5, o.white ? C.white : 0xd9cdb8, 0, 0.665, 0.2, { t: 0.006 });
    if (o.messy) { cover.rotation.y = 0.12; cover.position.x = 0.12; cover.position.z = 0.32; }
    add(g, cover, B(1.36, 0.055, 0.3, C.white, 0, 0.665, -0.6, { t: 0.004 }));
    [-0.32, 0.32].forEach((x, i) => { const p = ball(0.3, C.white, x, 0.72, -0.8); p.scale.set(0.9, 0.22, 0.6); if (o.messy && i) { p.rotation.y = 0.5; p.position.z = -0.6; } g.add(p); });
    return g;
  }
  R('shinchu-bed', {
    name: '손님용 침실의 놋쇠 침대', room: '10 서양관 2층 침실', kind: 'floor', size: [1.43, 1.3, 2.03],
    desc: '원작 六 「昨夜は十二時頃、ベッドに入ったのは入ったのですけれど」. 3/18부터 부부 침실이 된 서양관 2층 손님용 침실의 놋쇠 더블 침대, 상아색 덮개. 고증 추정. 상태: o.messy 이면 덮개와 베개가 흐트러진다.',
    build: (o = {}) => brassBed(o),
  });
  R('youfuku-dansu', {
    name: '떡갈나무 양복장', room: '10 서양관 2층 침실', kind: 'floor', size: [1.25, 2.05, 0.65],
    desc: '오른쪽 문에 거울을 단 떡갈나무 양복장, 아래 서랍 둘, 위 처마돌림. 승마 채찍이 나온 「彼女の寝室」의 장. 고증 추정. 상태: o.open 이면 왼쪽 문이 열려 양복과 기모노가 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = C.oak, cd = C.oakD;
      add(g, B(1.22, 0.08, 0.6, cd, 0, 0.04, 0), B(1.2, 1.85, 0.58, c, 0, 1.005, 0), B(1.25, 0.12, 0.62, cd, 0, 1.99, 0));
      [0.2, 0.38].forEach((y) => { g.add(S(1.12, 0.16, 0.014, 0x8a6440, 0, y, 0.297)); [-0.3, 0.3].forEach((x) => bail(g, x, y, 0.304)); });
      add(g, B(0.56, 1.5, 0.025, c, 0.29, 1.22, 0.3, { t: 0.004 }), M(new THREE.PlaneGeometry(0.42, 1.3), MIRROR, 0.29, 1.22, 0.3135, { ink: false }), ball(0.012, C.brass, 0.05, 1.2, 0.32));
      if (o.open) add(g, B(0.04, 0.9, 0.36, C.navy, -0.35, 1.4, 0, { t: 0.004 }), B(0.04, 0.85, 0.34, 0x30343c, -0.25, 1.42, 0, { t: 0.004 }), B(0.04, 1.1, 0.38, 0x6a4050, -0.12, 1.3, 0, { t: 0.004 }), Y(0.01, 0.01, 0.56, C.brass, -0.29, 1.9, 0, { rz: HP }));
      const d = new THREE.Group(); add(d, B(0.56, 1.5, 0.025, c, 0.28, 0, 0, { t: 0.004 }), S(0.42, 1.3, 0.01, 0x8a6440, 0.28, 0, 0.015), ball(0.012, C.brass, 0.52, -0.02, 0.025));
      d.position.set(-0.57, 1.22, 0.3); d.rotation.y = o.open ? -1.4 : 0; g.add(d);
      return g;
    },
  });
  R('nedai-yoko', {
    name: '침대 옆 탁자와 비단 갓 전등', room: '10 서양관 2층 침실', kind: 'floor', size: [0.45, 1.02, 0.4],
    desc: '떡갈나무 침대 옆 탁자(서랍·아래 선반), 술 달린 비단 갓 전등, 물병과 컵. 시즈코가 혼자 남편을 기다리던 밤의 불빛. 고증 추정. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = C.oak;
      add(g, B(0.45, 0.03, 0.4, C.oakD, 0, 0.685, 0), B(0.42, 0.14, 0.37, c, 0, 0.6, 0), S(0.38, 0.11, 0.01, 0x8a6440, 0, 0.6, 0.19), ball(0.01, C.brass, 0, 0.6, 0.2), B(0.42, 0.02, 0.37, c, 0, 0.2, 0));
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.035, 0.67, 0.035, c, sx * 0.19, 0.335, sz * 0.165))));
      add(g, lathe([[0.06, 0], [0.065, 0.02], [0.03, 0.08], [0.04, 0.16], [0.012, 0.24], [0, 0.24]], 0x7a5a3a, -0.08, 0.7, -0.05), lathe([[0.07, 0.16], [0.1, 0.12], [0.14, 0.02], [0.145, 0]], 0, -0.08, 0.86, -0.05, { mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xffd9a8, side: THREE.DoubleSide }) : T.mat(0xc9a088, { side: THREE.DoubleSide }), t: 0.003 }));
      g.add(Y(0.146, 0.146, 0.04, 0xb08a5a, -0.08, 0.845, -0.05, { seg: 24, t: 0.002 }));
      add(g, lathe([[0.04, 0], [0.045, 0.1], [0.02, 0.14], [0.018, 0.17], [0, 0.17]], 0, 0.12, 0.7, 0.06, { mat: GLASS, ink: false }), lathe([[0.025, 0], [0.028, 0.08], [0, 0.08]], 0, 0.12, 0.87, 0.06, { mat: GLASS, ink: false }));
      return g;
    },
  });
  R('shinshitsu-mado', {
    name: '강 쪽 침실 창(블라인드 한 자 틈)', room: '10 서양관 2층 침실', kind: 'wall', size: [1.2, 2.36, 0.18],
    desc: '원작 六 「窓のブラインドが、一つ丈けおり切っていないで、一尺ばかり下があいているので、そこから真暗な外の見えているのが」. 스미다강 쪽의 키 큰 오르내리창(창대 0.55m, 머리 2.65m, 밀폐 유리), 천 롤 블라인드. 상태: o.blind = gap(기본, 아래 1尺≈30cm 열림)|down|up, o.night(기본 true) 밤, o.open 아래 창을 올린다.',
    build: (o = {}) => yokanWindow(Object.assign({ sill: 0.55, head: 2.65, blind: 'gap', night: true }, o)),
  });
  function stoneTex() {
    return TX('ishigaki', 256, 256, (x, w, h) => {
      x.fillStyle = '#6a6862'; x.fillRect(0, 0, w, h); const r = rng(73);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) { x.fillStyle = `rgb(${130 + r() * 30},${128 + r() * 28},${120 + r() * 26})`; x.fillRect(i * 52 + (j % 2) * 26 - 20 + 2, j * 32 + 2, 48, 28); }
      x.fillStyle = 'rgba(70,90,60,.4)'; x.fillRect(0, h - 40, w, 40);
    });
  }
  R('kawagawa-gaiheki', {
    name: '서양관 강 쪽 외벽 단면(창·처마 돌림띠·담·석축·수면)', room: '10 서양관 2층 침실 창밖', kind: 'floor', size: [3.1, 8.7, 2.9],
    desc: '원작 九 「その窓は隅田川に面していて、外は殆ど軒下程の空地もなく」, 「水面から塀の上部までは約二間、塀の上部から二階の窓までは一間程あります」, 「軒蛇腹（それは巾が非常に細いのです）」, 「地面を倹約する為に、塀は石崖のはずれに立ててある」, 「人一人やっと通れる位の細い空地」. 수면(y=0)–석축 위 1.8m–담 위 3.6m(2間)–2층 창대 5.55m(약 1間 위), 2층 바닥 높이의 폭 12cm 蛇腹, 담과 벽 사이 55cm 틈. 밑면 y=0 = 수면. 상태: o.night(기본 true)이면 창 안 불빛이 블라인드 아래 틈으로 샌다.',
    build: (o = {}) => {
      const g = new THREE.Group(), night = o.night !== false, wall = 0xb9b2a2;
      add(g, B(3.0, 0.02, 1.5, C.water, 0, 0.01, 0.55, { ink: false }), flat(3.0, 1.5, riverTex('kawa'), 0, 0.0205, 0.55));
      g.add(prism([[0.3, 0], [-1.3, 0], [-1.3, 1.8], [-0.6, 1.8]], 3.0, 0x7a7770, 0, { t: 0.01 }));
      const face = vsheet(3.0, 2.01, stoneTex(), 0, 0.9, -0.15 + 0.004); face.rotation.x = -Math.atan2(0.9, 1.8); g.add(face);
      add(g, B(3.0, 1.8, 0.15, C.concrete, 0, 2.7, -0.675, { t: 0.01 }), B(3.0, 0.05, 0.19, C.concreteD, 0, 3.6, -0.675));
      shards(g, 3.0, 3.62, 21, 6);
      add(g, B(3.0, 6.9, 0.3, wall, 0, 5.25, -1.45, { t: 0.012 }), B(3.0, 0.08, 0.12, 0xa8a090, 0, 4.98, -1.24), B(3.0, 0.04, 0.15, 0x9a9282, 0, 5.04, -1.225), B(3.1, 0.25, 0.4, 0xa8a090, 0, 8.58, -1.4));
      const win = (sill, head, lit) => {
        add(g, B(1.1, 0.06, 0.1, 0x9a9282, 0, sill - 0.03, -1.27), B(1.0, head - sill + 0.1, 0.02, 0x4a3020, 0, (sill + head) / 2, -1.295));
        if (lit) { g.add(bsheet(0.86, head - sill - 0.36, { color: 0x8a6e48 }, 0, (head + sill + 0.3) / 2 + 0.03, -1.28)); g.add(bsheet(0.86, 0.3, { color: 0xffe2a8 }, 0, sill + 0.18, -1.28)); }
        else g.add(bsheet(0.86, head - sill - 0.06, { color: night ? 0x141b25 : 0x8a959a }, 0, (sill + head) / 2, -1.28));
        g.add(B(0.03, head - sill, 0.03, 0x4a3020, 0, (sill + head) / 2, -1.275));
      };
      win(2.9, 4.4, false); win(5.55, 7.65, night);
      return g;
    },
  });
  R('tachiki', {
    name: '서양관 옆 모밀잣밤나무', room: '10 서양관 2층 침실 창밖', kind: 'floor', size: [3.65, 6.57, 2.85],
    desc: '원작 九 「立木を伝って洋館の軒蛇腹に上り」. 서양관 모퉁이의 상록 모밀잣밤나무(椎, 수종은 고증 추정), 2층 蛇腹(5m) 높이까지 굵은 가지가 뻗는다. 상태 없음.',
    build: (o = {}) => G.Toon.tree({ species: 'evergreen', height: 6.57, width: 3.65, depth: 2.85, seed: o.seed || 4 }),
  });
  R('jouba-muchi', {
    name: '외국제 소형 승마 채찍', room: '10 서양관 2층 침실', kind: 'hand', size: [0.66, 0.03, 0.07],
    desc: '원작 七 「外国製らしい小型の鞭」, 九 「外国製乗馬鞭」. 길이 66cm의 승마용 크롭: 가죽 감은 자루, 은 끝마개, 손목 고리, 끝의 가죽 혀. 용도는 설명하지 않고 존재만 보인다(수위: 휘두르는 장면 없음). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, rod([-0.3, 0.012, 0], [0.22, 0.008, 0], 0.006, C.leatherK, { r2: 0.0035, seg: 8 }), rod([-0.33, 0.014, 0], [-0.2, 0.013, 0], 0.011, 0x3a2a1e, { seg: 10 }));
      for (let i = 0; i < 6; i++) g.add(tor(0.0112, 0.0012, 0x2a1e14, -0.32 + i * 0.022, 0.014, 0, { ry: HP, ts: 12, t: 0.0004 }));
      add(g, lathe([[0.012, 0], [0.014, 0.01], [0.01, 0.02], [0, 0.022]], C.silver, -0.33, 0.014, 0, { rz: HP, t: 0.001 }), tor(0.012, 0.0015, C.silver, -0.2, 0.013, 0, { ry: HP, t: 0.0005 }));
      add(g, tor(0.03, 0.0025, C.leather, -0.36, 0.004, 0.025, { rx: HP, t: 0.001 }), S(0.045, 0.002, 0.018, C.leatherK, 0.245, 0.007, 0, { t: 0.0008 }));
      return g;
    },
  });
  const IKENSHO = '우리가 이제껏 범인이라 굳게 믿어 온 오에 슌데이, 곧 히라타 이치로는, 뜻밖에도 처음부터 이 사건에 존재하지 않았다고 볼 수밖에 없습니다.';
  R('ikensho', {
    name: '검사에게 보낼 의견서 초고', room: '10 서양관 2층 침실 / 3 시즈코의 거실', kind: 'hand', size: [0.37, 0.012, 0.26],
    desc: '원작 九 의견서 원문 「…大江春泥こと平田一郎は、意外にも、最初からこの事件に存在しなかったと考える外はありません」, 十 날짜 4월 28일, 정서하지 않은 초고. 400자 원고지 묶음을 오른쪽 가장자리 종이끈(紙縒り)으로 철했다. 빨간 연필 고침. 가짜 해결(중간 엔딩)의 제출물. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), cols = ['　　　　의견서', '　　　　　　　　　사무카와', '　　　　　　4월 28일', ''].concat(wrapV(IKENSHO, 20));
      const tex = genkouTex('ikensho', cols, { seed: 39, draw: (x) => { x.strokeStyle = 'rgba(190,40,40,.8)'; x.lineWidth = 2; x.beginPath(); x.moveTo(360, 120); x.lineTo(380, 250); x.stroke(); x.beginPath(); x.moveTo(318, 80); x.lineTo(330, 90); x.lineTo(310, 104); x.stroke(); } });
      add(g, S(0.364, 0.008, 0.257, C.paper, 0, 0.004, 0, { edges: false }), flat(0.364, 0.257, tex, 0, 0.0082, 0));
      [-0.07, 0.07].forEach((z) => g.add(tor(0.008, 0.0015, 0xd8ccb0, 0.17, 0.009, z, { rx: HP, t: 0.0005 })));
      return g;
    },
  });

  // ======================================================================
  // 11. 日本建 廊下·玄関·仏壇 — 六·八·十
  // ======================================================================
  function gardenTex(night) {
    return TX('garden' + (night ? '-n' : ''), 512, 256, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, night ? '#0e1420' : '#a9b8b4'); gr.addColorStop(1, night ? '#1a2226' : '#7d8f7a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = night ? '#070a0e' : '#3e5440'; const r = rng(88);
      for (let i = 0; i < 9; i++) { const cx = r() * w, cy = h * (0.3 + r() * 0.3), rr = 30 + r() * 50; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.fill(); x.fillRect(cx - 4, cy, 8, h - cy); }
      x.fillStyle = night ? '#141a1c' : '#6a6a5a'; x.fillRect(0, h - 26, w, 26);
    });
  }
  R('engawa-garasudo', {
    name: '뜰에 면한 복도 유리문(두 칸)과 덧문 통', room: '11 일본관 복도·현관', kind: 'wall', size: [4.59, 1.93, 0.18],
    desc: '원작 八 「廊下には庭に面して、幾つかのガラス窓が開いていたが」, 「窓の外の庭の樹立の間を、一匹の白犬が」. 대정~쇼와 초 툇마루 복도의 얇은 나무틀 유리 미닫이 네 짝(아래 腰板), 끝에 덧문(雨戸)을 넣는 戸袋. 뒤에 뜰 나무 그림자. 흰 개는 엔진의 움직이는 그림자로 둔다. 상태: o.open 이면 가운데 두 짝을 연다, o.night 면 밤 뜰.',
    build: (o = {}) => {
      const g = slideUnit('glassdoor', 3.64, 4, { open: o.open, openIdx: [1], outside: { map: gardenTex(!!o.night) } });
      g.position.x = -0.48;
      const wrap = grp(g, B(0.95, 1.88, 0.18, 0x5a4a3a, 1.82 + 0.475 - 0.48, 0.94, 0.09, { t: 0.008 }), vsheet(0.9, 1.8, grainTex('tobukuro', '#6a5a48', '#3a2e24', { seams: 0, n: 20, wave: 2 }), 1.82 + 0.475 - 0.48, 0.94, 0.181));
      return wrap;
    },
  });
  R('genkan', {
    name: '현관 토방·마루턱·귀틀', room: '11 일본관 복도·현관', kind: 'floor', size: [1.82, 0.3, 1.73],
    desc: '원작 八 「静子は私を玄関まで見送る為に」, 十 현관에서 하녀에게 12월 25일 대청소를 묻는 장면. 다진 흙 토방(三和土)에 화강암 신돌과 나막신 한 켤레, 느티 式台, 검은 칠 上り框, 그 위 마루. 밑면 y=0 = 토방. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(1.82, 0.02, 0.7, 0x8f857a, 0, 0.01, 0.475), B(0.6, 0.14, 0.36, C.stone, -0.3, 0.09, 0.4, { t: 0.008 }));
      [-0.38, -0.24].forEach((x) => add(g, S(0.09, 0.02, 0.22, 0xb08a5a, x, 0.17, 0.42), S(0.08, 0.025, 0.02, 0x6a5a48, x, 0.145, 0.36), S(0.08, 0.025, 0.02, 0x6a5a48, x, 0.145, 0.48), S(0.006, 0.006, 0.06, 0x8a2a2a, x, 0.183, 0.36)));
      add(g, B(1.82, 0.15, 0.45, C.keyaki, 0, 0.075 + 0.01, 0.0, { t: 0.006 }), B(1.82, 0.12, 0.12, C.urushi, 0, 0.24, -0.25), B(1.82, 0.03, 0.6, 0xa07a50, 0, 0.285, -0.6));
      return g;
    },
  });
  R('tsuitate', {
    name: '현관 가리개', room: '11 일본관 복도·현관', kind: 'floor', size: [0.98, 1.22, 0.4],
    desc: '현관 마루에 세우는 느티 틀의 衝立, 대나무 묵화. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), tex = TX('tsuitate', 192, 220, (x, w, h) => { agePaper(x, w, h, '#e6dcc4', 15, 3); x.strokeStyle = 'rgba(30,28,24,.8)'; x.lineWidth = 5; [50, 90, 140].forEach((cx, i) => { x.beginPath(); x.moveTo(cx, h); x.lineTo(cx + 6, 10 + i * 20); x.stroke(); for (let j = 0; j < 4; j++) { x.fillStyle = 'rgba(30,28,24,.7)'; x.beginPath(); x.ellipse(cx + 20, 40 + j * 40 + i * 10, 22, 5, -0.4, 0, 7); x.fill(); } }); });
      add(g, B(0.95, 0.05, 0.05, C.keyaki, 0, 1.195, 0), B(0.05, 1.1, 0.05, C.keyaki, -0.45, 0.65, 0), B(0.05, 1.1, 0.05, C.keyaki, 0.45, 0.65, 0), B(0.9, 0.05, 0.05, C.keyaki, 0, 0.2, 0), B(0.86, 0.95, 0.012, C.fusuma, 0, 0.7, 0), vsheet(0.84, 0.93, tex, 0, 0.7, 0.007), vsheet(0.84, 0.93, tex, 0, 0.7, -0.007, { ry: PI }));
      [-0.45, 0.45].forEach((x) => g.add(B(0.08, 0.08, 0.4, C.keyaki, x, 0.04, 0)));
      return g;
    },
  });
  R('butsudan', {
    name: '불단과 흰 천 덮은 대(급조한 위패)', room: '11 일본관 복도·현관(불간)', kind: 'floor', size: [0.94, 1.2, 1.1],
    desc: '원작 六 「仏壇の前の白布で覆われた台には急拵えの位牌ばかりが置かれ、それに物々しく香華がたむけてあった」. 검은 칠·금박 안쪽의 불단(문 열림), 그 앞 흰 천을 씌운 대에 흰 나무 임시 위패 「小山田六郎之霊」(글자는 고증 추정), 향로와 선향, 흰 국화 화병 둘, 촛대 둘, 경쇠. 시신은 해부로 경찰에 있어 위패뿐. 상태: o.lit 이면 촛불과 선향 끝이 빛난다.',
    build: (o = {}) => {
      const g = new THREE.Group(), z0 = -0.32;
      add(g, B(0.62, 0.3, 0.45, C.urushi, 0, 0.15, z0), B(0.6, 0.85, 0.42, C.urushi, 0, 0.725, z0), B(0.54, 0.8, 0.02, 0xa88c4a, 0, 0.72, z0 - 0.19), B(0.5, 0.03, 0.3, 0xa88c4a, 0, 0.55, z0 - 0.02), B(0.4, 0.03, 0.2, 0xa88c4a, 0, 0.8, z0 - 0.07), B(0.64, 0.06, 0.46, C.urushi, 0, 1.18, z0));
      add(g, lathe([[0.03, 0], [0.04, 0.03], [0.02, 0.1], [0.025, 0.13], [0, 0.14]], 0xc4a24c, 0, 0.82, z0 - 0.08), B(0.05, 0.14, 0.01, C.urushi, -0.15, 0.64, z0 - 0.05), B(0.05, 0.14, 0.01, C.urushi, 0.15, 0.64, z0 - 0.05));
      [-1, 1].forEach((s) => { const d = B(0.29, 0.8, 0.02, C.urushi, 0, 0, 0); d.position.set(s * (0.3 + 0.12), 0.72, z0 + 0.25); d.rotation.y = s * -1.3; g.add(d); });
      add(g, B(0.72, 0.42, 0.46, C.white, 0, 0.21, 0.3, { t: 0.006 }), B(0.76, 0.02, 0.5, C.white, 0, 0.43, 0.3, { t: 0.004 }));
      const ihai = TX('ihai', 32, 160, (x, w, h) => { x.fillStyle = '#e8d8b8'; x.fillRect(0, 0, w, h); vwrite(x, ['오야마다로쿠로영위'], { right: w / 2, top: 6, size: 16, lh: 1.05, weight: 'bold' }); });
      add(g, B(0.1, 0.04, 0.06, 0xd8c8a4, 0, 0.46, 0.18), B(0.05, 0.24, 0.012, 0xe8d8b8, 0, 0.6, 0.18), vsheet(0.045, 0.23, ihai, 0, 0.6, 0.1862));
      add(g, lathe([[0.04, 0], [0.06, 0.02], [0.06, 0.06], [0.05, 0.07], [0, 0.07]], 0x5a4a30, 0, 0.44, 0.36));
      [-0.015, 0, 0.015].forEach((dx) => { g.add(rod([dx, 0.5, 0.36], [dx * 2, 0.66, 0.36], 0.0015, 0x4a5a3a, { t: 0.0004 })); if (o.lit) g.add(T.glow(0xff6a2a, 0.005, 0.006, 0.005, dx * 2, 0.663, 0.36)); });
      [-0.25, 0.25].forEach((x) => { add(g, lathe([[0.03, 0], [0.035, 0.12], [0.025, 0.16], [0.03, 0.18], [0, 0.18]], 0x5a4a30, x, 0.44, 0.22)); [[0, 0.66], [0.03, 0.63], [-0.03, 0.64]].forEach(([dx, y]) => add(g, rod([x, 0.6, 0.22], [x + dx, y - 0.02, 0.22], 0.003, 0x4a5a3a), ball(0.03, 0xefece0, x + dx, y, 0.22))); });
      [-0.14, 0.14].forEach((x) => { add(g, Y(0.025, 0.035, 0.04, 0x5a4a30, x, 0.46, 0.44), Y(0.01, 0.01, 0.12, C.white, x, 0.54, 0.44)); if (o.lit) g.add(T.glow(0xffc060, 0.012, 0.025, 0.012, x, 0.615, 0.44)); });
      add(g, Y(0.05, 0.05, 0.03, 0x8a2a2a, 0.3, 0.455, 0.44), lathe([[0.02, 0], [0.04, 0.03], [0.04, 0.045], [0, 0.045]], 0x9a7a3a, 0.3, 0.47, 0.44, { t: 0.002 }));
      return g;
    },
  });
  function ryakurekiTex(marks) {
    return TX('ryakureki' + (marks ? '-m' : ''), 360, 520, (x, w, h) => {
      agePaper(x, w, h, '#ece4cc', 19, 4);
      x.fillStyle = '#1d1a17'; x.font = `bold 26px ${MIN}`; x.textAlign = 'center'; x.fillText('쇼와 2년 달력', w / 2, 34);
      const hol = { '1-1': 1, '1-3': 1, '1-5': 1, '2-11': 1, '3-21': 1, '4-3': 1, '4-29': 1, '9-24': 1, '10-17': 1, '11-3': 1, '11-23': 1, '12-25': 1 };
      for (let m = 0; m < 12; m++) {
        const cx = 10 + (m % 3) * 116, cy = 50 + Math.floor(m / 3) * 116; x.fillStyle = '#1d1a17'; x.font = `bold 12px ${MIN}`; x.textAlign = 'left'; x.fillText(`${m + 1}월`, cx + 2, cy + 12);
        const first = new Date(1927, m, 1).getDay(), days = new Date(1927, m + 1, 0).getDate();
        x.font = `9px ${GOTH}`; x.textAlign = 'center';
        for (let d = 1; d <= days; d++) {
          const p = first + d - 1, col = p % 7, row = Math.floor(p / 7), px = cx + 8 + col * 15, py = cy + 26 + row * 14;
          x.fillStyle = col === 0 || hol[`${m + 1}-${d}`] ? '#b02a2a' : '#1d1a17'; x.fillText(String(d), px, py);
          if (marks && ((m === 10 && d === 28) || (m === 11 && d === 25))) { x.strokeStyle = 'rgba(176,42,42,.9)'; x.lineWidth = 2; x.beginPath(); x.arc(px, py - 3, 8, 0, 7); x.stroke(); }
        }
      }
    });
  }
  R('ryakureki', {
    name: '부엌 앞 벽에 건 달력', room: '11 일본관 복도·현관', kind: 'wall', size: [0.36, 0.58, 0.02],
    desc: '날짜 대조(十: 장갑을 받은 날 11월 28일 帳場 월급날 / 천장판 물청소 12월 25일)를 보여 주는 한 장짜리 약력. 연도는 원작에 없어 발표 연도 1928 기준 전년 「昭和二年」(1927)로 가정 — 그해 12/25는 새로 생긴 大正天皇祭 휴일, 11/3 明治節도 이해부터. 일요일·축제일은 붉은 글씨. 종이 중심 1.5m. 상태: o.marks 이면 두 날짜에 붉은 동그라미.',
    build: (o = {}) => grp(S(0.004, 0.004, 0.012, C.iron, 0, 1.79, 0.006), S(0.36, 0.52, 0.002, C.paper, 0, 1.5, 0.004, { edges: false }), vsheet(0.36, 0.52, ryakurekiTex(!!o.marks), 0, 1.5, 0.0055), tor(0.04, 0.0012, 0xc9b98a, 0, 1.775, 0.004, { arc: PI, t: 0.0004 })),
  });

  // ======================================================================
  // 12. 根岸 御行の松 土蔵 二階 — 十·十一
  // ======================================================================
  R('dozo-mado', {
    name: '흙벽 창고의 작은 쇠창살 창', room: '12 根岸 土蔵 2층', kind: 'wall', size: [1.44, 0.84, 0.4],
    desc: '두께 35cm 회벽에 낸 60cm 사방 창: 계단식 테(掛子), 쇠창살 넷, 안쪽 미닫이 판자문. 원작 十一: 작은 창으로 쥐색의 낮은 하늘이 보인다. 土蔵 벽이 두꺼워 방 쪽 벽선은 z=0.35. 상태: o.open=false 면 판자문을 닫는다(기본 열림).',
    build: (o = {}) => {
      const g = new THREE.Group(), pl = C.shikkui;
      add(g, L(1.0, 0.12, 0.35, pl, 0, 0.94, 0.175), L(1.0, 0.12, 0.35, pl, 0, 1.66, 0.175), L(0.2, 0.6, 0.35, pl, -0.4, 1.3, 0.175), L(0.2, 0.6, 0.35, pl, 0.4, 1.3, 0.175));
      add(g, B(0.68, 0.04, 0.05, 0xd8d0bc, 0, 0.98, 0.33), B(0.68, 0.04, 0.05, 0xd8d0bc, 0, 1.62, 0.33), B(0.04, 0.64, 0.05, 0xd8d0bc, -0.32, 1.3, 0.33), B(0.04, 0.64, 0.05, 0xd8d0bc, 0.32, 1.3, 0.33));
      g.add(bsheet(0.6, 0.6, { color: 0x8e9294 }, 0, 1.3, 0.01));
      [-0.18, -0.06, 0.06, 0.18].forEach((x) => g.add(Y(0.012, 0.012, 0.6, C.iron, x, 1.3, 0.12)));
      g.add(B(0.6, 0.02, 0.02, C.iron, 0, 1.3, 0.12));
      add(g, B(1.3, 0.03, 0.04, C.sugiOld, -0.15, 0.99, 0.37), B(1.3, 0.03, 0.04, C.sugiOld, -0.15, 1.61, 0.37));
      const sh = slidePanel('ita', 0.64, 0.6, { d: 0.02 }); sh.position.set(o.open === false ? 0 : -0.62, 1.0, 0.37); g.add(sh);
      return g;
    },
  });
  R('dozo-hari', {
    name: '흙벽 창고 2층 드러난 들보와 지붕틀', room: '12 根岸 土蔵 2층', kind: 'floor', size: [1.82, 1.21, 3.67],
    desc: '천장을 막지 않은 土蔵 2층의 굵은 소나무 들보·束·母屋·서까래 한 칸, 그을려 검다. 밑면 y=0 = 들보 밑, 土蔵 2층 바닥에서 1.9m에 단다. 고증 추정. 상태 없음.',
    build: () => koyaBay({ base: -0.42, ceiling: false, dust: false, wood: 0x4e3e2e, sawn: 0x4a3a2a, board: 0x3a3026, rise: 0.95 }),
  });
  R('dozo-kaidan', {
    name: '흙벽 창고 계단 구멍과 난간', room: '12 根岸 土蔵 2층', kind: 'floor', size: [1.06, 0.88, 1.96],
    desc: '1층에서 올라오는 가파른 箱階段의 바닥 구멍(0.9×1.8m), 낮은 턱과 두 면의 나무 난간. 구멍 아래는 어둡다. 원작 十: 1층 출입구에 귀를 대면 안의 소리가 들린다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = 0x5a4632;
      add(g, M(new THREE.PlaneGeometry(0.9, 1.8), DARK, 0, 0.004, 0, { rx: -HP, ink: false }));
      [-1, 1].forEach((s) => { g.add(B(0.08, 0.05, 1.96, c, s * 0.49, 0.025, 0)); g.add(B(0.98, 0.05, 0.08, c, 0, 0.025, s * 0.94)); });
      [-0.9, 0, 0.9].forEach((z) => g.add(B(0.05, 0.85, 0.05, c, -0.49, 0.425, z)));
      [-0.49, 0, 0.49].forEach((x) => g.add(B(0.05, 0.85, 0.05, c, x, 0.425, -0.94)));
      add(g, B(0.06, 0.04, 1.9, c, -0.49, 0.86, 0), B(1.04, 0.04, 0.06, c, 0, 0.86, -0.94));
      return g;
    },
  });
  R('juutan', {
    name: '중국식 두꺼운 융단', room: '12 根岸 土蔵 2층', kind: 'floor', size: [2.7, 0.013, 3.6],
    desc: '원작 十一 「土蔵の二階には絨氈を敷きつめ」. 시즈코가 아낌없이 사들인 비싼 기성품 — 대정~쇼와 초 응접실에 유행한 남색 바탕 중국 緞通(문양은 고증 추정). 상태 없음.',
    build: () => {
      const tex = TX('dantsu', 256, 340, (x, w, h) => {
        x.fillStyle = '#2a3452'; x.fillRect(0, 0, w, h); x.fillStyle = '#c9b48a'; x.fillRect(10, 10, w - 20, h - 20); x.fillStyle = '#2a3452'; x.fillRect(24, 24, w - 48, h - 48);
        x.strokeStyle = '#a8684a'; x.lineWidth = 4; x.beginPath(); x.arc(w / 2, h / 2, 60, 0, 7); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, 36, 0, 7); x.stroke();
        x.fillStyle = '#c9b48a'; [[50, 50], [w - 50, 50], [50, h - 50], [w - 50, h - 50]].forEach(([cx, cy]) => { x.beginPath(); x.arc(cx, cy, 16, 0, 7); x.fill(); });
        x.strokeStyle = 'rgba(201,180,138,.6)'; x.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * 64, h / 2 + Math.sin(a) * 64); x.lineTo(w / 2 + Math.cos(a) * 90, h / 2 + Math.sin(a) * 90); x.stroke(); }
      });
      return grp(B(2.7, 0.012, 3.6, 0x2a3452, 0, 0.006, 0, { t: 0.002, edges: false }), flat(2.7, 3.6, tex, 0, 0.0125, 0));
    },
  });
  R('naga-isu', {
    name: '긴 의자(카우치)', room: '12 根岸 土蔵 2층', kind: 'floor', size: [1.8, 0.86, 0.67],
    desc: '원작 十一 「ベッドや長椅子を置き」. 한쪽 머리받이가 말려 올라간 마호가니 다리 카우치, 짙은 녹색 우단. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), f = C.mahog, u = C.velvetG;
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(legT(0.22, f, sx * 0.84, sz * 0.28))));
      add(g, B(1.8, 0.12, 0.66, f, 0, 0.28, 0), B(1.7, 0.14, 0.6, u, 0.05, 0.41, 0, { t: 0.006 }), B(0.16, 0.42, 0.62, u, -0.82, 0.55, 0, { t: 0.006 }), Y(0.09, 0.09, 0.64, u, -0.78, 0.78, 0, { rx: HP, seg: 14 }), B(0.9, 0.3, 0.1, u, -0.4, 0.62, -0.28, { t: 0.006 }), B(0.95, 0.05, 0.12, f, -0.4, 0.79, -0.28));
      return g;
    },
  });
  function mirrorTex() {
    return TX('mirror', 64, 160, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#c9d4d8'); gr.addColorStop(0.45, '#9aa8ae'); gr.addColorStop(0.5, '#dfe8ea'); gr.addColorStop(0.55, '#9aa8ae'); gr.addColorStop(1, '#7a888e'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
  }
  R('sugatami', {
    name: '대형 체경', room: '12 根岸 土蔵 2층', kind: 'floor', size: [0.75, 1.82, 0.5],
    desc: '원작 十一 「幾つも大型の鏡を並べなどして」, 시즈코는 돌아갈 때 「鏡の前で三十分も費すのが常であった」. 두 기둥 사이에 기울여 거는 마호가니 틀 체경(0.55×1.4m). 여러 개 늘어놓는다. 상태: o.tilt 거울 기울기(라디안, 기본 -0.06).',
    build: (o = {}) => {
      const g = new THREE.Group(), f = C.mahog;
      [-1, 1].forEach((s) => add(g, B(0.08, 0.06, 0.5, f, s * 0.34, 0.03, 0), B(0.05, 1.7, 0.05, f, s * 0.34, 0.9, 0), ball(0.03, f, s * 0.34, 1.78, 0)));
      g.add(B(0.62, 0.04, 0.04, f, 0, 0.12, 0));
      const m = new THREE.Group(); add(m, B(0.62, 1.48, 0.035, f, 0, 0, 0), vsheet(0.55, 1.4, mirrorTex(), 0, 0, 0.018));
      m.position.set(0, 0.95, 0); m.rotation.x = o.tilt === undefined ? -0.06 : o.tilt; g.add(m);
      return g;
    },
  });
  R('dozo-bed', {
    name: '흙벽 창고의 새하얀 시트 침대', room: '12 根岸 土蔵 2층', kind: 'floor', size: [1.43, 1.3, 2.03],
    desc: '원작 十一 「ベッドの純白のシーツの上に、フーワリと腰をおろしていた」, 「出来合ではあったけれど、馬鹿馬鹿しく高価な品」. 놋쇠 더블 침대, 새하얀 시트. 밀회 장면은 보여 주지 않고 흐트러진 침대로만 암시한다. 상태: o.messy 이면 시트와 베개가 흐트러진다.',
    build: (o = {}) => brassBed(Object.assign({ white: true }, o)),
  });
  R('shakuyaku', {
    name: '작약 큰 꽃다발', room: '12 根岸 土蔵 2층', kind: 'hand', size: [0.41, 0.21, 0.73],
    desc: '원작 十 「静子が芍薬の大きな花束の中に隠して、例の六郎氏常用の外国製乗馬鞭を持って来た」. 분홍·흰 작약 여섯 송이를 종이로 싼 큰 꽃다발, 눕혀 둔다. 수위: 채찍은 꽃줄기 사이로 은 끝마개만 비친다. 상태: o.muchi=false 면 채찍 없이 꽃만.',
    build: (o = {}) => {
      const g = new THREE.Group();
      g.add(lathe([[0.03, 0], [0.06, 0.12], [0.13, 0.32], [0.17, 0.4], [0.16, 0.4]], 0, 0, 0.09, 0.28, { mat: T.mat(0xe6dcc4, { side: THREE.DoubleSide }), rx: -HP, s: [1, 1, 0.55], t: 0.003 }));
      for (let i = 0; i < 9; i++) g.add(rod([(i - 4) * 0.008, 0.05, 0.28], [(i - 4) * 0.012, 0.06, -0.1], 0.004, 0x4f6b3f, { t: 0.001 }));
      const r = rng(31);
      [[-0.09, 0.1, -0.18], [0.07, 0.11, -0.2], [0, 0.14, -0.26], [-0.12, 0.08, -0.28], [0.12, 0.09, -0.29], [0.02, 0.1, -0.34]].forEach(([x, y, z], i) => {
        const col = i % 3 === 1 ? 0xefe4e1 : 0xd99aa5;
        g.add(ball(0.028, 0xe8d27a, x, y, z));
        for (let p = 0; p < 8; p++) { const a = (p / 8) * PI * 2 + r(), pt = ball(0.034, col, x + Math.cos(a) * 0.035, y + Math.sin(a) * 0.025, z + (r() - 0.5) * 0.02); pt.scale.set(1, 0.8, 0.5); pt.rotation.z = a; g.add(pt); }
      });
      [[-0.15, -0.1], [0.15, -0.12], [0.1, -0.02], [-0.1, 0.0]].forEach(([x, z], i) => { const l = ball(0.05, 0x4f6b3f, x, 0.06, z); l.scale.set(0.5, 0.15, 1.2); l.rotation.y = i - 1.5; g.add(l); });
      if (o.muchi !== false) add(g, rod([0.02, 0.07, 0.34], [0.01, 0.075, 0.05], 0.009, 0x3a2a1e), lathe([[0.012, 0], [0.014, 0.01], [0.01, 0.02], [0, 0.022]], C.silver, 0.02, 0.07, 0.34, { rx: HP, t: 0.001 }));
      return g;
    },
  });
  R('kushi', {
    name: '대모갑 빗과 비녀', room: '12 根岸 土蔵 2층', kind: 'hand', size: [0.18, 0.012, 0.12],
    desc: '원작 十一: 흐트러진 丸髷를 다시 빗느라 거울 앞에서 30분을 쓴다. 懐紙 위에 대모갑(鼈甲) 빗과 산호 구슬 비녀. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), tex = TX('bekko', 64, 32, (x, w, h) => { x.fillStyle = '#7a4a22'; x.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 20; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '40,20,8' : '200,150,70'},.5)`; x.beginPath(); x.arc(r() * w, r() * h, 2 + r() * 5, 0, 7); x.fill(); } x.fillStyle = 'rgba(0,0,0,.5)'; for (let i = 2; i < w; i += 3) x.fillRect(i, h * 0.55, 1, h * 0.45); });
      g.add(S(0.17, 0.0008, 0.11, 0xf4f0e6, 0, 0.0004, 0, { ink: false }));
      const shp = new THREE.Shape(); shp.moveTo(-0.045, 0); shp.lineTo(0.045, 0); shp.lineTo(0.045, 0.015); shp.quadraticCurveTo(0, 0.05, -0.045, 0.015); shp.lineTo(-0.045, 0);
      g.add(M(new THREE.ExtrudeGeometry(shp, { depth: 0.004, bevelEnabled: false }), new THREE.MeshToonMaterial({ map: tex }), -0.02, 0.001, 0.02, { rx: -HP, t: 0.0008 }));
      add(g, rod([0.0, 0.004, -0.03], [0.09, 0.004, -0.04], 0.0018, C.silver, { t: 0.0005 }), ball(0.006, 0xc0504a, -0.002, 0.006, -0.03), S(0.008, 0.002, 0.004, C.silver, 0.093, 0.004, -0.04, { t: 0.0004 }));
      return g;
    },
  });
  const MAP = { '이케부쿠로': [60, 90], '우시고메 기쿠이초': [95, 250], '닛포리 가나스기': [370, 74], '무코지마 스사키초': [480, 117], '혼조 야나기시마초': [490, 248], '간다 스에히로초': [332, 282], '우에노 사쿠라기초': [292, 214], '야나카 하쓰네초': [282, 164], '네기시': [312, 111] };
  const RING = ['닛포리 가나스기', '무코지마 스사키초', '혼조 야나기시마초', '간다 스에히로초', '우에노 사쿠라기초', '야나카 하쓰네초', '네기시'];
  function mapTex(center) {
    return TX('tokyo-map' + (center ? '-c' : ''), 550, 400, (x, w, h) => {
      agePaper(x, w, h, '#e8dfc4', 47, 5);
      x.strokeStyle = 'rgba(140,120,90,.35)'; x.lineWidth = 1; [w / 3, (2 * w) / 3].forEach((px) => { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, h); x.stroke(); }); x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
      x.strokeStyle = '#6f8a9a'; x.lineWidth = 9; x.beginPath(); [[432, 0], [428, 80], [418, 160], [420, 230], [445, 300], [480, 400]].forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py))); x.stroke();
      x.lineWidth = 3; x.beginPath(); x.moveTo(140, 330); x.quadraticCurveTo(300, 300, 440, 290); x.stroke();
      x.fillStyle = '#9aac86'; x.beginPath(); x.ellipse(322, 238, 24, 18, 0, 0, 7); x.fill();
      x.strokeStyle = '#2a2420'; x.lineWidth = 2; x.setLineDash([8, 5]); x.beginPath(); x.moveTo(330, 60); x.lineTo(340, 180); x.lineTo(330, 300); x.lineTo(310, 400); x.stroke(); x.beginPath(); x.moveTo(330, 60); x.quadraticCurveTo(120, 20, 60, 120); x.quadraticCurveTo(40, 260, 120, 360); x.stroke(); x.setLineDash([]);
      x.strokeStyle = '#2a2420'; x.lineWidth = 4; x.beginPath(); x.moveTo(402, 222); x.lineTo(440, 222); x.stroke();
      x.fillStyle = '#1d1a17'; x.font = `12px ${MIN}`; x.textAlign = 'left';
      Object.entries(MAP).forEach(([k, [px, py]]) => k.split(' ').forEach((t, li) => x.fillText(t, Math.min(px + 7, w - 4 - x.measureText(t).width), py + 4 + li * 12)));
      x.font = `bold 13px ${MIN}`; x.fillText('야마노슈쿠', 342, 182); x.font = `11px ${MIN}`; x.fillText('아즈마바시', 400, 240); x.fillText('고우메', 456, 208); x.fillText('우에노', 308, 260); x.fillText('스미다강', 440, 330); x.fillText('아사쿠사', 372, 160);
      x.font = `bold 18px ${MIN}`; x.textAlign = 'center'; x.fillText('도쿄 시가 약도', 120, 30);
      if (center) { x.strokeStyle = 'rgba(40,40,40,.7)'; x.lineWidth = 1.5; x.beginPath(); x.arc(400, 185, 112, 0, 7); x.stroke(); x.strokeStyle = 'rgba(176,42,42,.9)'; x.lineWidth = 3; x.beginPath(); x.moveTo(390, 175); x.lineTo(410, 195); x.moveTo(410, 175); x.lineTo(390, 195); x.stroke(); }
    });
  }
  R('tokyo-chizu', {
    name: '간단한 도쿄 지도(슌데이 주소 9곳)', room: '12 根岸 土蔵 2층', kind: 'hand', size: [0.55, 0.015, 0.4],
    desc: '원작 十一 「私はポケットから用意して来た簡単な東京地図を取出して」, 주소 池袋·牛込喜久井町·根岸·谷中初音町·日暮里金杉·神田末広町·上野桜木町·本所柳島町·向島須崎町. 池袋·牛込를 빼고 根岸 이하 일곱 곳을 이으면 원, 중심은 浅草山の宿. 지도는 원작대로 「簡単な」 약도라 배치를 단순화했다(축척 아님). 상태: o.pins 핀 9개, o.thread 일곱 곳을 잇는 붉은 실, o.center 컴퍼스 원과 중심 표시.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = (p) => [(p[0] - 275) / 1000, (p[1] - 200) / 1000];
      add(g, S(0.55, 0.0012, 0.4, 0xe8dfc4, 0, 0.0006, 0, { edges: false }), flat(0.55, 0.4, mapTex(!!o.center), 0, 0.0013, 0));
      if (o.pins || o.thread) Object.values(MAP).forEach((p) => { const [x, z] = W(p); add(g, sY(0.0006, 0.0006, 0.012, C.nickel, x, 0.006, z), ball(0.004, 0xb02a2a, x, 0.013, z)); });
      if (o.thread) RING.forEach((k, i) => { const [x1, z1] = W(MAP[k]), [x2, z2] = W(MAP[RING[(i + 1) % RING.length]]); g.add(rod([x1, 0.009, z1], [x2, 0.009, z2], 0.0007, 0xb02a2a, { seg: 5, t: 0.0002 })); });
      return g;
    },
  });
  R('henso-dougu', {
    name: '슌데이 아내의 변장 도구(추리 시각화)', room: '12 根岸 土蔵 2층', kind: 'hand', size: [0.25, 0.03, 0.18],
    desc: '원작 十·十一의 혼다 증언과 화자의 추리 — 슌데이 아내의 둥근 얼굴·洋髪·근시 안경·금니·오른뺨 치통 고약과, 『パノラマ国』의 머리 모양 바꾸기·含み綿, 『一銭銅貨』의 야시장 도금 금니. 원작에 실물로 나오지는 않는다: 화자의 추리를 보여 주는 게임용 소품. 흰 손수건 위 둥근 검은테 근시 안경, 도금 금니 씌우개, 검은 膏薬 한 장, 솜 두 뭉치, 머리핀. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      g.add(S(0.25, 0.001, 0.18, C.white, 0, 0.0005, 0, { ink: false }));
      [-0.028, 0.028].forEach((dx) => add(g, tor(0.021, 0.0016, C.black, -0.05 + dx, 0.004, -0.03, { rx: HP, ts: 20, t: 0.0004 }), M(new THREE.CircleGeometry(0.02, 20), GLASS, -0.05 + dx, 0.0035, -0.03, { rx: -HP, ink: false })));
      add(g, tor(0.008, 0.0013, C.black, -0.05, 0.004, -0.042, { rx: HP, arc: PI, t: 0.0004 }), S(0.002, 0.002, 0.1, C.black, -0.099, 0.003, 0.02, { t: 0.0004 }), S(0.002, 0.002, 0.1, C.black, -0.001, 0.003, 0.02, { t: 0.0004 }));
      add(g, lathe([[0.004, 0], [0.005, 0.006], [0.0035, 0.009], [0, 0.009]], C.gold, 0.05, 0.001, -0.04, { t: 0.0005 }), S(0.04, 0.0008, 0.04, 0xe9e2cf, 0.07, 0.0012, 0.04, { ink: false }), S(0.034, 0.001, 0.034, 0x161412, 0.07, 0.0022, 0.04, { t: 0.0005 }));
      [[0.1, -0.04], [0.11, 0.0]].forEach(([x, z]) => g.add(ball(0.012, 0xf4f2ec, x, 0.011, z, { t: 0.0008 })));
      [0, 1, 2].forEach((i) => g.add(S(0.05, 0.0015, 0.002, C.black, -0.02 + i * 0.006, 0.002, 0.07 + i * 0.008, { ry: 0.3, t: 0.0003 })));
      return g;
    },
  });
  R('sokutatsu', {
    name: '시즈코의 속달(두루마리 편지)', room: '12 根岸 土蔵 2층 / 1 하숙', kind: 'hand', size: [0.56, 0.03, 0.2],
    desc: '원작 十一: 내일 오후 세 시쯤 꼭 그 은신처로 와 달라는 速達, 「私という女の、余りにもみだらな正体を知って、あなたはもう私がいやになったのではありませんか、私が怖くなったのではありませんか」. 붉은 「速達」 표시 봉투와 반쯤 풀린 巻紙의 붓글씨. 앞 세 줄(시각·장소)은 원작 서술을 편지글로 옮긴 재구성. 상태: o.open=false 면 봉투만.',
    build: (o = {}) => {
      const g = new THREE.Group();
      const e = grp(S(0.09, 0.0016, 0.2, C.paper, 0, 0.0008, 0, { edges: false }), flat(0.09, 0.2, envTex('soku', { addr: '도쿄시 혼고구', name: '사무카와님', office: '아사쿠사', date: '·6.', time: '오전8-12', sokutatsu: true, seed: 53 }), 0, 0.0017, 0));
      if (o.open === false) { g.add(e); return g; }
      e.position.set(-0.24, 0, 0); g.add(e);
      const txt = '내일 오후 세 시쯤\n꼭 그 은신처로\n와 주셔요\n저라는 여자의 너무나도 음란한 정체를 아시고, 당신은 이제 제가 싫어지신 게 아닌가요, 제가 무서워지신 게 아닌가요\n\n　　　　　　　　시즈';
      const tex = TX('makigami', 440, 180, (x, w, h) => { agePaper(x, w, h, '#f2ecdc', 57, 3); vwrite(x, wrapV(txt, 11), { right: w - 20, top: 10, size: 14, lh: 1.08, step: 22, color: '#22202a', hand: true, seed: 9 }); });
      add(g, S(0.38, 0.0008, 0.18, 0xf2ecdc, 0.09, 0.0004, 0, { edges: false }), flat(0.38, 0.18, tex, 0.09, 0.0009, 0), Y(0.015, 0.015, 0.18, 0xf2ecdc, -0.1, 0.015, 0, { rx: HP, t: 0.001 }));
      return g;
    },
  });
  R('ishiyu-lamp', {
    name: '놋쇠 탁상 석유램프', room: '12 根岸 土蔵 2층', kind: 'floor', size: [0.22, 0.52, 0.22],
    desc: '전기가 들지 않은 낡은 土蔵을 밝히는 놋쇠 석유램프: 유리 기름통, 심지 꼭지, 유리 등피, 乳白 갓. 원작에 조명 묘사가 없어 고증 추정(낮에도 어둡다는 묘사에 맞춤). 상태: o.lit 이면 불꽃이 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, lathe([[0.08, 0], [0.08, 0.015], [0.04, 0.04], [0.025, 0.12], [0.04, 0.14], [0, 0.14]], C.brass, 0, 0, 0), lathe([[0.04, 0], [0.07, 0.03], [0.07, 0.07], [0.03, 0.1], [0, 0.1]], 0, 0, 0.14, 0, { mat: GLASS, ink: false }), lathe([[0.06, 0.02], [0.065, 0.05], [0.06, 0.07]], 0xa88a4a, 0, 0.16, 0, { ink: false }));
      add(g, Y(0.03, 0.035, 0.04, C.brass, 0, 0.26, 0), sY(0.008, 0.008, 0.02, C.brass, 0.04, 0.26, 0, { rz: HP }));
      g.add(lathe([[0.025, 0], [0.03, 0.04], [0.035, 0.08], [0.02, 0.18], [0.02, 0.24], [0, 0.24]], 0, 0, 0.28, 0, { mat: GLASS, ink: false }));
      g.add(lathe([[0.04, 0.12], [0.08, 0.08], [0.11, 0.02], [0.11, 0]], 0, 0, 0.33, 0, { mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xffe6b8, side: THREE.DoubleSide }) : SHADE, t: 0.003 }));
      if (o.lit) g.add(T.glow(0xffb84a, 0.015, 0.035, 0.015, 0, 0.31, 0));
      return g;
    },
  });
})();
