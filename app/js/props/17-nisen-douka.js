// 〈2전 동화〉 소품 — 원작: 二銭銅貨 (江戸川乱歩, 1923). 근거: research/originals/17-nisen-douka.md, design/themes/17-nisen-douka.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0·y=0은 방바닥.
// 매다는 소품(전등)은 밑면 y=0으로 만들고 설계서에 적은 높이(천장 높이 - 소품 높이)에 올린다.
// 원작의 글자(암호문·해독문·「團」·명함 직함)는 青空文庫 원문 표기 그대로. 원작에 없는 글자는 설계서에 "고증 추정"으로 적었다.
(() => {
  const T = G.Toon;
  const ID = '17-nisen-douka';
  G.PropLib.theme(ID, { title: '2전 동화', desc: '다이쇼 11년 봄 도쿄 — 芝区 전기공장 사무소, 神楽坂下 여관 앞, 場末 下駄屋와 2층 6畳, 飯屋 옆 담배 가게, 縁日 밤거리, 神田区 五軒町 인쇄소 正直堂' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, HP = PI / 2;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    sugi: 0xa57b52, sugiOld: 0x8a6a4c, sugiD: 0x6e5238, sugiL: 0xc8a77c, hinoki: 0xd4b88c, keyaki: 0x74482a, kiri: 0xd8c29a, kiriOld: 0xb59c74,
    ikkan: 0x5a3424, ikkanD: 0x3e2418, ikkanP: 0xa88a62, tsuchi: 0xb8a07a, tsuchiD: 0x9c8664, tatami: 0xb5a06a, heri: 0x3a3128,
    shoji: 0xe6dfcb, fusuma: 0xcdbf9c, urushi: 0x1f1915, shu: 0x8e3a2a,
    oak: 0x7b5634, oakD: 0x4f3524, mahog: 0x4a2a1c, plaster: 0xddd3bd, lino: 0x6b4a3a, leather: 0x5b3a26, leatherR: 0x6e3b22, leatherK: 0x231d19,
    brass: 0xb08d4a, brassD: 0x7a6232, iron: 0x34312d, nickel: 0xb9b8b0, silver: 0xc3c4c2, copper: 0x8a5a38, copperD: 0x6a4228, gold: 0xc9a54c, tin: 0x8a8d88, enamel: 0xe8e6de,
    paper: 0xece4cf, washi: 0xefe9da, news: 0xd8d1bd, kraft: 0xb08a5a, sumi: 0x1d1a17,
    granite: 0x9a958d, graniteD: 0x75716b, earth: 0x7a6a55, earthD: 0x5e5244,
    kon: 0x2a3348, black: 0x161515, white: 0xf1eee6, porcelain: 0xf2efe8, cloth: 0x8d846f, karakusa: 0x2e5a3e,
    shimaA: 0x3a3a4a, shimaB: 0x6a5a48, obi: 0x5a4632, kasuri: 0x3b4152, cha: 0x6a4a34, wool: 0x2b2a2c,
    green: 0x3d5a45, red: 0x9a3328, bekko: 0x6a3d1c, ash: 0xb9b3a6, char: 0x2a2522,
  };
  const GLASS = T.mat(0xc9dadb, { transparent: true, opacity: 0.24, depthWrite: false });
  const MILK = T.mat(0xefeee6, { side: THREE.DoubleSide });
  const LITM = new THREE.MeshBasicMaterial({ color: 0xfff1d0, side: THREE.DoubleSide });
  const DARK = new THREE.MeshBasicMaterial({ color: 0x0b0a09 });

  // ---------- 도우미 ----------
  const add = (g, ...ps) => { ps.forEach((p) => p && g.add(p)); return g; };
  const grp = (...ps) => add(new THREE.Group(), ...ps);
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  const B = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.008 }, o));    // 가구 부품
  const S = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.0025 }, o));  // 손 소품 부품
  const Q = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.0004, edges: false }, o)); // 아주 작은 단서 부품
  const L = (w, h, d, c, x, y, z, o) => T.box(w, h, d, c, x, y, z, Object.assign({ t: 0.014 }, o));   // 건물 구조
  const Y = (rt, rb, h, c, x, y, z, o) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: 0.005 }, o));
  const sY = (rt, rb, h, c, x, y, z, o) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: 0.0015 }, o));
  const qY = (rt, rb, h, c, x, y, z, o) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: 0.0003, edges: false, seg: 32 }, o));
  const ball = (r, c, x, y, z, o) => T.ball(r, c, x, y, z, Object.assign({ t: Math.min(0.006, r * 0.15) }, o));
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, c && c.isMaterial ? c : (o.mat || T.mat(c)));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.005 : o.t, o.edges === true);
    return m;
  }
  // 회전체: 윤곽점을 아래→위로 맞춰 바깥면이 앞면이 되게 한다
  const lathe = (pts, c, x, y, z, o = {}) => { const q = pts[0][1] > pts[pts.length - 1][1] ? pts.slice().reverse() : pts; return M(new THREE.LatheGeometry(q.map(([a, b]) => new THREE.Vector2(Math.max(0, a), b)), o.seg || 20), c, x, y, z, o); };
  const tor = (r, tube, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(r, tube, o.rs || 6, o.ts || 20, o.arc || PI * 2), c, x, y, z, o);
  function rod(a, b, r, c, o = {}) {      // a→b 를 잇는 원기둥
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const d = Bv.clone().sub(A), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 !== undefined ? o.r2 : r, r, len, o.seg || 10), c && c.isMaterial ? c : T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? Math.min(0.004, r * 0.5) : o.t, false);
    return m;
  }
  function plank(a, b, w, h, c, o = {}) { // a→b 방향으로 길게 놓인 각재
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, A.distanceTo(Bv)), T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5); m.lookAt(Bv);
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.006 : o.t, o.edges !== false);
    return m;
  }
  const glass = (w, h, d, x, y, z, o) => T.box(w, h, d, 0, x, y, z, Object.assign({ mat: GLASS, ink: false, shadow: false }, o));
  const TX = (k, w, h, f) => T.canvasTex('nisen-' + k, w, h, f);
  const vsheet = (w, h, tex, x, y, z, o) => T.sheet(w, h, tex, x, y, z, Object.assign({ ink: false }, o));        // 세운 면(+z)
  const flat = (w, d, tex, x, y, z, o = {}) => T.sheet(w, d, tex, x, y, z, Object.assign({ rx: -HP, ink: false }, o)); // 눕힌 면(+y), 글 윗변은 -z
  function bsheet(w, h, matOpt, x, y, z, o = {}) {        // 빛을 안 받는 면(창밖·불빛)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(Object.assign({ side: THREE.DoubleSide }, matOpt)));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  const disc = (r, tex, x, y, z, o = {}) => {             // 위를 보는 둥근 면(동전 면·접시)
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, o.seg || 40), tex && tex.isTexture ? new THREE.MeshToonMaterial({ map: tex }) : T.mat(tex));
    m.position.set(x, y, z); m.rotation.x = o.down ? HP : -HP; if (o.rz) m.rotation.z = o.rz; m.receiveShadow = true; return m;
  };
  function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }

  // ---------- 글자·종이 ----------
  const MIN = '"Gowun Batang","AppleMyungjo","Batang",serif';      // 글자를 한국어로 옮겨 한글 글꼴로(12-03)
  const GOTH = '"Gowun Dodum","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  function wrapV(str, n) {           // n 자씩 자르되 、。」 로 시작하는 줄은 만들지 않는다
    const out = [];
    str.split('\n').forEach((para) => {
      const ch = Array.from(para); let i = 0;
      if (!ch.length) { out.push(''); return; }
      while (i < ch.length) {
        const seg = ch.slice(i, i + n); i += n;
        while (i < ch.length && '\u3001\u3002\u300d\u300f\uff09,'.includes(ch[i])) { seg.push(ch[i]); i++; }
        out.push(seg.join(''));
      }
    });
    return out;
  }
  function vwrite(x, cols, o) {      // 세로쓰기: cols 를 오른쪽부터 왼쪽으로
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
        if ('\u3001\u3002\uff0c\uff0e,'.includes(ch)) x.fillText(ch, cx + s * 0.32, y - s * 0.3);
        else if ('\u30fc\u2015\u2026\u300c\u300d\u300e\u300f\uff08\uff09\u301c\uff1a-'.includes(ch)) { x.save(); x.translate(cx + j, y); x.rotate(HP); x.fillText(ch, 0, 0); x.restore(); }
        else if ('\u3083\u3085\u3087\u3063\u3041\u3043\u3045\u3047\u3049\u30e3\u30e5\u30e7\u30c3\u30a1\u30a3\u30a5\u30a7\u30a9'.includes(ch)) x.fillText(ch, cx + s * 0.12, y - s * 0.1);
        else if (o.hand) { x.save(); x.translate(cx + j, y); x.rotate((r() - 0.5) * 0.14); x.fillText(ch, 0, 0); x.restore(); }
        else x.fillText(ch, cx, y);
        y += lh;
      }
    });
  }
  function rtl(x, str, cx, cy, step) {   // 전전(戰前)식 가로쓰기: 오른쪽에서 왼쪽으로
    const ch = Array.from(str), n = ch.length;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    ch.forEach((c, i) => x.fillText(c, cx + ((n - 1) / 2 - i) * step, cy));
  }
  function agePaper(x, w, h, base, seed, n = 6, tone = '120,90,40') {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${tone},${0.03 + r() * 0.05})`; x.beginPath(); x.arc(r() * w, r() * h, 6 + r() * w * 0.14, 0, 7); x.fill(); }
  }
  function scribble(x, x0, y0, len, seed, color = 'rgba(30,26,22,.7)', horiz) {   // 읽을 수 없는 잔글씨 한 줄
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = 1.1;
    let p = 0; x.beginPath(); x.moveTo(x0, y0);
    while (p < len) { p += 2 + r() * 3; if (horiz) x.lineTo(x0 + p, y0 + (r() - 0.5) * 4); else x.lineTo(x0 + (r() - 0.5) * 4, y0 + p); }
    x.stroke();
  }
  function grainTex(k, base, line, o = {}) {   // 나뭇결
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
  // 신문 지면(세로쓰기 다단 조판): heads = [[제목, 크기], …] 는 오른쪽 위부터
  function newsTex(k, heads, o = {}) {
    return TX('news-' + k, o.w || 512, o.h || 720, (x, w, h) => {
      agePaper(x, w, h, o.base || '#d8d1bd', o.seed || 51, 8, '110,90,50');
      const r = rng((o.seed || 51) + 7);
      x.strokeStyle = 'rgba(40,36,30,.6)'; x.lineWidth = 1;
      const bands = o.bands || 6, bh = (h - 40) / bands;
      for (let b = 1; b < bands; b++) { x.beginPath(); x.moveTo(14, 20 + b * bh); x.lineTo(w - 14, 20 + b * bh); x.stroke(); }
      for (let b = 0; b < bands; b++) for (let cx = w - 22; cx > 18; cx -= 9) if (r() > 0.04) scribble(x, cx, 26 + b * bh, bh - 14, Math.floor(r() * 1e6), 'rgba(35,32,28,.55)');
      let right = w - 18;
      heads.forEach(([t, s, top, bold], i) => {
        x.fillStyle = o.base || '#d8d1bd'; const len = Array.from(t).length * s * 1.04 + 10;
        x.fillRect(right - s - 6, (top || 24) - 4, s + 12, len);
        vwrite(x, [t], { right: right - s / 2, top: top || 24, size: s, lh: 1.04, weight: bold === false ? '' : 'bold', color: '#1d1a17' });
        right -= s + 14;
      });
      if (o.draw) o.draw(x, w, h);
    });
  }

  // 바깥 풍경(창·문 너머)
  function outsideTex(kind) {
    return TX('out-' + kind, 256, 256, (x, w, h) => {
      const sky = (a, b) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, w, h); };
      if (kind === 'factory') {
        sky('#b8c4ca', '#dad6c6');
        x.fillStyle = '#6e6a64';
        for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(i * 42 - 10, 196); x.lineTo(i * 42 + 26, 160); x.lineTo(i * 42 + 26, 196); x.fill(); }
        x.fillRect(0, 194, w, h - 194);
        x.fillStyle = '#4a4440'; x.fillRect(186, 50, 15, 150); x.fillRect(62, 92, 11, 106);
        x.fillStyle = 'rgba(96,92,86,.35)'; x.beginPath(); x.ellipse(206, 34, 44, 15, -0.3, 0, 7); x.fill();
        x.strokeStyle = 'rgba(40,40,40,.6)'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, 120); x.quadraticCurveTo(128, 135, 256, 118); x.stroke();
      } else if (kind === 'street-day' || kind === 'street-night') {
        const night = kind === 'street-night';
        sky(night ? '#141a26' : '#c9d0cf', night ? '#232833' : '#e0dccd');
        x.fillStyle = night ? '#0c0e13' : '#5d564c';
        x.beginPath(); x.moveTo(0, 150); x.lineTo(60, 120); x.lineTo(130, 150); x.lineTo(150, 136); x.lineTo(220, 112); x.lineTo(256, 132); x.lineTo(256, h); x.lineTo(0, h); x.fill();
        x.fillStyle = night ? '#191c22' : '#7a7062'; x.fillRect(0, 160, w, 96);
        for (let i = 0; i < 8; i++) { x.fillStyle = night ? (i % 3 ? 'rgba(240,200,120,.75)' : '#1a1c20') : 'rgba(40,36,30,.5)'; x.fillRect(14 + i * 31, 180 + (i % 2) * 18, 16, 20); }
        x.strokeStyle = night ? 'rgba(120,120,130,.4)' : 'rgba(40,40,40,.6)'; x.lineWidth = 1;
        x.beginPath(); x.moveTo(0, 70); x.quadraticCurveTo(128, 92, 256, 66); x.moveTo(0, 82); x.quadraticCurveTo(128, 104, 256, 80); x.stroke();
        x.fillStyle = night ? '#0a0b0e' : '#3b342c'; x.fillRect(200, 30, 7, 150);
      } else {
        sky('#1a1f2a', '#2a2d36');
      }
    });
  }

  // ---------- 화폐(지폐·동전) ----------
  // 지폐: 원작 下 「二十圓、十圓ではなくて、二十團、十團であった」. 도안은 고증 추정(초상·무늬는 실존 지폐를 본뜨지 않은 일반형).
  const NOTE = {
    20: { w: 0.155, d: 0.093, ink: '#5e4c66', tint: '#d8cfd8', num: '20', small: '20' },
    10: { w: 0.142, d: 0.085, ink: '#4c5a40', tint: '#d6d8c6', num: '10', small: '10' },
    5: { w: 0.13, d: 0.078, ink: '#3e5264', tint: '#ced6dc', num: '5', small: '5' },
  };
  function noteTex(v, unit, seed = 1) {
    const N = NOTE[v];
    return TX(`note-${v}-${unit}-${seed}`, 512, 308, (x, w, h) => {
      x.fillStyle = N.tint; x.fillRect(0, 0, w, h);
      x.strokeStyle = N.ink; x.globalAlpha = 0.35; x.lineWidth = 1;
      for (let i = 0; i < 70; i++) { x.beginPath(); x.ellipse(w / 2, h / 2, 40 + i * 3.4, 20 + i * 2.1, 0, 0, 7); x.stroke(); }
      x.globalAlpha = 1; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 2; x.strokeRect(22, 22, w - 44, h - 44);
      for (let i = 0; i < 44; i++) { x.beginPath(); x.arc(28 + i * 10.6, 16, 4, 0, PI); x.stroke(); x.beginPath(); x.arc(28 + i * 10.6, h - 16, 4, PI, 0); x.stroke(); }
      x.fillStyle = N.ink; x.font = `bold 30px ${MIN}`; rtl(x, '일본은행태환권', w / 2, 46, 34);
      // 초상 타원(가운데 왼쪽)
      x.fillStyle = '#efe8d8'; x.beginPath(); x.ellipse(150, 160, 62, 78, 0, 0, 7); x.fill(); x.strokeStyle = N.ink; x.lineWidth = 3; x.stroke();
      x.fillStyle = N.ink; x.globalAlpha = 0.75; x.beginPath(); x.ellipse(150, 140, 26, 32, 0, 0, 7); x.fill();
      x.beginPath(); x.moveTo(100, 236); x.quadraticCurveTo(150, 170, 200, 236); x.fill(); x.globalAlpha = 1;
      // 큰 액면(세로 칸)
      [[w - 74, 1], [w - 160, 0]].forEach(([cx, big]) => {
        x.strokeStyle = N.ink; x.lineWidth = 2; x.strokeRect(cx - 34, 72, 68, 210);
        const t = N.num + unit, s = big ? (Array.from(t).length > 2 ? 52 : 64) : 26;
        vwrite(x, [t], { right: cx, top: big ? 84 : 96, size: s, lh: 1.08, weight: 'bold', color: N.ink });
      });
      vwrite(x, [`금화 ${N.small}${unit}과 바꿔 줌`], { right: 268, top: 78, size: 15, lh: 1.05, color: N.ink });
      x.font = `bold 20px ${MIN}`; x.fillStyle = N.ink; rtl(x, '일본은행', 300, 262, 22);
      x.font = `16px serif`; x.fillText(`No ${String(100000 + Math.floor(rng(seed + v)() * 800000))}`, 120, 270);
      x.fillStyle = 'rgba(170,40,30,.8)'; x.fillRect(320, 220, 30, 30); x.fillStyle = N.tint; x.font = `bold 13px ${MIN}`; x.fillText('총재', 335, 235);
    });
  }
  function note(v, unit, seed, o = {}) {        // 지폐 한 장(눕힘)
    const N = NOTE[v], g = new THREE.Group();
    add(g, Q(N.w, 0.0002, N.d, 0xe0dbcc, 0, 0.0001, 0, { ink: false }), flat(N.w, N.d, noteTex(v, unit, seed), 0, 0.00025, 0));
    if (o.fold) g.add(Q(0.0015, 0.0001, N.d, 0x9a9488, 0, 0.0003, 0, { ink: false }));
    return g;
  }
  function bundle(v, unit, seed, o = {}) {      // 100장 다발 + 帯封
    const N = NOTE[v], g = new THREE.Group(), th = o.th || 0.012;
    add(g, Q(N.w, th, N.d, 0xd9d3c3, 0, th / 2, 0, { t: 0.0008 }), flat(N.w, N.d, noteTex(v, unit, seed), 0, th + 0.0002, 0));
    add(g, Q(0.034, th + 0.0012, N.d + 0.002, 0xe9e2cc, 0.02, th / 2, 0, { ink: false }), flat(0.034, N.d, TX('obifuu', 64, 160, (x, w, h) => {
      x.fillStyle = '#ebe4cd'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(160,40,30,.75)'; x.beginPath(); x.arc(32, 48, 18, 0, 7); x.fill();
      x.fillStyle = '#ebe4cd'; x.font = `bold 13px ${MIN}`; x.textAlign = 'center'; x.fillText('은행', 32, 52); x.fillStyle = '#2a2420'; x.font = `16px ${MIN}`; x.fillText('100장', 32, 110);
    }), 0.02, th + 0.0009, 0));
    return g;
  }
  // 동전: 竜二銭銅貨(지름 31.8mm, 약 14.3g, 두께 약 2mm) — 각인 문구·도안 배치는 고증 추정(원작은 「普通の二銭銅貨」만 적음)
  function coinFace(kind, seed = 1) {
    return TX('coin-' + kind + '-' + seed, 512, 512, (x, w, h) => {
      x.scale(2,2);
      const base = kind === 'one' ? '#7c5a3a' : '#8a5c3a';
      const gr = x.createRadialGradient(110, 100, 10, 128, 128, 128); gr.addColorStop(0, '#c88858');gr.addColorStop(.58,'#b4764a');gr.addColorStop(.95,base);gr.addColorStop(1,'#dfa368');
      x.fillStyle = gr; x.beginPath(); x.arc(128, 128, 128, 0, 7); x.fill();
      x.strokeStyle = 'rgba(50,28,14,.75)'; x.lineWidth = 5; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.stroke();
      x.fillStyle = 'rgba(60,34,18,.7)'; for (let i = 0; i < 72; i++) { const a = (i / 72) * PI * 2; x.beginPath(); x.arc(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110, 2.4, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(55,30,15,.85)'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const arcText = (t, r, a0, step, sz, up) => { Array.from(t).forEach((c, i) => { const a = a0 + i * step; x.save(); x.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); x.rotate(a + (up ? HP : -HP)); x.font = `bold ${sz}px ${MIN}`; x.fillText(c, 0, 0); x.restore(); }); };
      if (kind === 'dragon') {
        x.shadowColor='rgba(255,204,128,.74)';x.shadowOffsetY=1.7;
        arcText('대일본',91,-HP-.40,.40,23,true);
        arcText('메이지10년',91,-HP+.77,.255,18,true);
        arcText('NES OWT',91,HP-.63,.21,18,false);
        x.lineCap='round';x.lineJoin='round';
        // Coiled relief. The same die is used on the ordinary comparison coin.
        x.strokeStyle='#482c20';x.lineWidth=2.3;x.beginPath();x.arc(128,128,74,0,7);x.stroke();
        const coil=new Path2D('M 87 172 C 59 153 65 86 119 72 C 175 60 211 128 169 169 C 145 192 98 178 97 145 C 96 122 106 105 126 102');
        x.lineWidth=17;x.stroke(coil);x.shadowOffsetY=0;
        x.strokeStyle='#cb8d5f';x.lineWidth=12;x.stroke(coil);
        x.strokeStyle='#613722';x.lineWidth=8;x.setLineDash([2.6,3.4]);x.stroke(coil);x.setLineDash([]);
        x.strokeStyle='#4b2b1a';x.lineWidth=3.6;
        x.stroke(new Path2D('M 113 104 L 100 94 L 103 87 M 100 94 L 92 96 M 130 104 L 134 88 L 144 82 M 134 88 L 130 80 M 144 121 C 162 111 172 126 166 133 M 141 135 Q 150 149 135 157 M 111 159 L 126 152 L 116 147 M 111 159 L 119 167 M 167 164 L 159 150 L 162 143 M 159 150 L 153 142'));
        x.fillStyle='#47291a';
        x.fill(new Path2D('M 102 114 L 111 100 L 126 93 L 138 108 L 151 110 L 148 121 L 129 121 L 138 128 L 145 124 L 144 132 L 128 133 L 116 120 L 106 124 Z'));
        x.fillStyle='#efbb7c';x.beginPath();x.arc(129,110,3,0,7);x.fill();
        x.beginPath();x.arc(153,132,5.8,0,7);x.fill();x.stroke();
      } else if (kind === 'kiku') {
        x.save(); x.translate(128, 56); for (let i = 0; i < 16; i++) { x.rotate(PI / 8); x.beginPath(); x.ellipse(0, -10, 3.4, 9, 0, 0, 7); x.fill(); } x.restore();
        x.font = `bold 56px ${MIN}`; x.fillText('2전',128,128);
        x.strokeStyle = 'rgba(55,30,15,.8)'; x.lineWidth = 3;
        [-1, 1].forEach((s) => { x.beginPath(); x.arc(128 + s * 6, 140, 76, s > 0 ? -0.9 : PI - 0.9 * -1, s > 0 ? 1.4 : PI - 1.4); x.stroke(); for (let i = 0; i < 6; i++) { const a = (s > 0 ? -0.6 : PI + 0.6) + s * i * 0.3; x.beginPath(); x.ellipse(128 + s * 6 + Math.cos(a) * 76, 140 + Math.sin(a) * 76, 4, 9, a, 0, 7); x.fill(); } });
      } else if (kind === 'one') {
        x.font = `bold 54px ${MIN}`; x.fillText('1전',128,128);
        arcText('대일본', 96, -HP - 0.36, 0.36, 22, true);
        x.strokeStyle = 'rgba(55,30,15,.8)'; x.lineWidth = 3; x.beginPath(); x.arc(128, 136, 70, 0.3, PI - 0.3); x.stroke();
      }
      // 닳은 자국·때
      const r = rng(seed * 13 + kind.length);
      for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(${r() > 0.5 ? '200,150,110' : '40,24,12'},${0.12 + r() * 0.18})`; x.lineWidth = 1; x.beginPath(); const a = r() * 7, rr = r() * 110; x.moveTo(128 + Math.cos(a) * rr, 128 + Math.sin(a) * rr); x.lineTo(128 + Math.cos(a) * rr + (r() - 0.5) * 26, 128 + Math.sin(a) * rr + (r() - 0.5) * 26); x.stroke(); }
      x.fillStyle = 'rgba(52,80,60,.18)'; x.beginPath(); x.arc(70 + r() * 100, 80 + r() * 90, 18, 0, 7); x.fill();
    });
  }
  function plainCoin(kind, rad, th, seed) {      // 보통 동전(엎어 둔 면 포함)
    const g = new THREE.Group();
    add(g, qY(rad, rad, th, kind === 'one' ? 0x7c5a3a : C.copper, 0, th / 2, 0), disc(rad * 0.995, coinFace(kind, seed), 0, th + 0.00005, 0));
    return g;
  }

  // ======================================================================
  // 0. 芝区 電気工場 事務所 支配人室 — 上
  // ======================================================================
  function feltTex() {
    return TX('felt', 256, 128, (x, w, h) => { x.fillStyle = '#3f5546'; x.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.05})`; x.fillRect(r() * w, r() * h, 2, 2); } x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(150, 30, 70, 50); });
  }
  function bail(g, x, y, z, w = 0.025) { add(g, S(w * 2.2, 0.012, 0.006, C.brass, x, y + 0.016, z), tor(w, 0.003, C.brass, x, y + 0.004, z + 0.008, { arc: PI, rz: PI, t: 0.0015 })); }
  R('shihainin-tsukue', {
    name: '지배인 양쪽 서랍 책상', room: '0 電気工場 支配人室', kind: 'floor', size: [1.5, 0.82, 0.8],
    desc: '원작 上: 신사가 支配人 앞 의자에 앉아 30분 대담한 방. 다이쇼기 사무소의 떡갈나무 両袖机(높이 74cm), 양쪽 서랍 셋씩·가운데 서랍, 상판에 녹색 라사 깔개·압지·놋쇠 잉크스탠드·서류함. 고증 추정. 상태: o.open 이면 가운데 서랍이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.oak, kd = C.oakD, fr = 0x8a6240;
      add(g, B(1.5, 0.035, 0.8, kd, 0, 0.7225, 0), flat(1.1, 0.56, feltTex(), 0, 0.7405, 0.04));
      [-1, 1].forEach((s) => {
        const x = s * 0.53;
        add(g, B(0.42, 0.04, 0.72, kd, x, 0.02, 0), B(0.42, 0.665, 0.72, k, x, 0.3725, 0));
        [[0.61, 0.15], [0.44, 0.15], [0.2, 0.26]].forEach(([y, h]) => { g.add(B(0.38, h, 0.014, fr, x, y, 0.367, { t: 0.004 })); bail(g, x, y, 0.376); });
      });
      add(g, B(0.64, 0.6, 0.02, k, 0, 0.4, -0.34), B(0.64, 0.02, 0.7, kd, 0, 0.62, 0));
      const dz = o.open ? 0.3 : 0;
      add(g, B(0.6, 0.075, 0.014, fr, 0, 0.665, 0.367 + dz, { t: 0.004 }), B(0.58, 0.06, 0.6, k, 0, 0.665, 0.07 + dz, { t: 0.004 }));
      bail(g, 0, 0.655, 0.376 + dz, 0.02);
      // 압지판·잉크스탠드·서류함
      add(g, S(0.46, 0.012, 0.32, 0x2a2420, 0, 0.746, 0.12), S(0.42, 0.004, 0.28, 0xe9e3d3, 0, 0.754, 0.12, { edges: false }));
      add(g, S(0.26, 0.018, 0.13, C.brass, 0.45, 0.749, -0.18), lathe([[0.028, 0], [0.03, 0.035], [0.016, 0.05], [0, 0.05]], 0x2a3440, 0.39, 0.758, -0.18, { t: 0.002 }), lathe([[0.028, 0], [0.03, 0.035], [0.016, 0.05], [0, 0.05]], 0x5a2a22, 0.51, 0.758, -0.18, { t: 0.002 }));
      add(g, sY(0.004, 0.004, 0.16, C.sumi, 0.45, 0.762, -0.14, { rz: HP }), ball(0.012, C.brass, 0.39, 0.82, -0.18), ball(0.012, C.brass, 0.51, 0.82, -0.18));
      add(g, B(0.34, 0.06, 0.26, kd, -0.5, 0.77, -0.2, { t: 0.004 }), S(0.3, 0.025, 0.22, C.paper, -0.5, 0.785, -0.2, { edges: false }));
      return at(g, 0, 0.76, 0.12);
    },
  });

  R('kaiten-isu', {
    name: '떡갈나무 회전의자', room: '0 電気工場 支配人室', kind: 'floor', size: [0.59, 0.86, 0.54],
    desc: '支配人의 사무용 회전의자: 안장형 좌판, 둥근 등받이 살대, 팔걸이, 네 갈래 다리에 바퀴. 다이쇼기 관공서·회사의 흔한 형태(고증 추정). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), k = C.oak;
      [0, 1, 2, 3].forEach((i) => { const a = i * HP + PI / 4; add(g, rod([0, 0.1, 0], [Math.cos(a) * 0.29, 0.04, Math.sin(a) * 0.29], 0.018, C.iron), ball(0.022, C.iron, Math.cos(a) * 0.29, 0.022, Math.sin(a) * 0.29)); });
      add(g, Y(0.035, 0.03, 0.34, C.iron, 0, 0.27, 0), Y(0.06, 0.06, 0.03, C.iron, 0, 0.44, 0));
      g.add(M(new THREE.CylinderGeometry(0.23, 0.22, 0.04, 24), k, 0, 0.475, 0, { s: [1, 1, 0.95] }));
      const spindles = 9;
      for (let i = 0; i < spindles; i++) { const a = PI + 0.25 + (i / (spindles - 1)) * (PI - 0.5); g.add(rod([Math.cos(a) * 0.2, 0.5, -Math.abs(Math.sin(a)) * 0.2], [Math.cos(a) * 0.22, 0.82, -Math.abs(Math.sin(a)) * 0.22], 0.008, k)); }
      g.add(tor(0.23, 0.025, k, 0, 0.84, 0, { arc: PI + 0.5, rx: HP, rz: -0.25, rs: 6, ts: 24 }));
      [-1, 1].forEach((s) => g.add(rod([s * 0.2, 0.5, 0.12], [s * 0.23, 0.68, 0.14], 0.012, k)));
      return at(g, 0, 0.5, 0.02);
    },
  });

  R('kyaku-isu', {
    name: '손님용 가죽 팔걸이의자', room: '0 電気工場 支配人室', kind: 'floor', size: [0.72, 0.9, 0.76],
    desc: '원작 上: 신사는 「支配人の前の椅子に腰をおろし」 이야기한다. 짙은 갈색 가죽에 놋쇠 징, 떡갈나무 다리. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), l = C.leather;
      [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].forEach(([x, z]) => g.add(Y(0.025, 0.02, 0.14, C.oakD, x, 0.07, z)));
      add(g, B(0.72, 0.22, 0.72, l, 0, 0.25, 0, { t: 0.006 }), B(0.56, 0.08, 0.58, 0x6a442c, 0, 0.4, 0.05, { t: 0.005 }), B(0.72, 0.5, 0.16, l, 0, 0.62, -0.3, { t: 0.006 }));
      [-1, 1].forEach((s) => { add(g, B(0.13, 0.28, 0.72, l, s * 0.295, 0.5, 0.02, { t: 0.006 }), Y(0.065, 0.065, 0.72, l, s * 0.295, 0.64, 0.02, { rx: HP, t: 0.005 })); for (let i = 0; i < 7; i++) g.add(ball(0.006, C.brass, s * 0.36, 0.43, -0.3 + i * 0.1, { ink: false })); });
      return g;
    },
  });

  function phone() {      // 卓上 共電式 전화기(촛대형)
    const g = new THREE.Group(), b = C.black;
    add(g, lathe([[0.06, 0], [0.058, 0.02], [0.03, 0.035], [0.016, 0.05], [0, 0.05]], b, 0, 0, 0, { t: 0.002 }), Y(0.012, 0.014, 0.24, b, 0, 0.17, 0, { t: 0.002 }));
    add(g, Y(0.022, 0.022, 0.03, b, 0, 0.3, 0.02, { rx: HP / 1.6, t: 0.002 }), lathe([[0.012, 0], [0.026, 0.03], [0.03, 0.045], [0, 0.045]], b, 0, 0.3, 0.035, { rx: 1.1, t: 0.002 }));
    add(g, S(0.008, 0.06, 0.012, C.nickel, 0.022, 0.25, 0, { t: 0.001 }), S(0.03, 0.006, 0.012, C.nickel, 0.035, 0.22, 0, { t: 0.001 }));
    add(g, Y(0.016, 0.016, 0.12, b, 0.055, 0.22, 0, { t: 0.002 }), Y(0.03, 0.022, 0.03, b, 0.055, 0.15, 0, { t: 0.002 }));
    g.add(rod([0.055, 0.28, 0], [0.09, 0.05, 0.04], 0.003, 0x3a2a22, { t: 0.001 }));
    g.add(rod([0, 0.01, -0.06], [-0.04, 0.005, -0.09], 0.003, 0x3a2a22, { t: 0.001 }));
    return g;
  }
  R('takujou-denwa', {
    name: '탁상 전화기', room: '0 電気工場 支配人室', kind: 'hand', size: [0.15, 0.35, 0.18],
    desc: '원작 上: 도난 뒤 「直ちに新聞社へ電話をかけて見ると」 그런 기자는 없다는 답. 다이쇼기 도쿄 회사의 촛대형 卓上 共電式 전화기(검은 칠 받침, 송화구, 걸쇠에 건 수화기, 면 코드). 고증 추정. 상태 없음.',
    build: () => phone(),
  });

  function matchTex() {
    return TX('matchbox', 160, 100, (x, w, h) => {
      x.fillStyle = '#c9a65a'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a2a22'; x.fillRect(8, 8, w - 16, h - 16);
      x.fillStyle = '#e9d9a8'; x.beginPath(); x.arc(52, 50, 26, 0, 7); x.fill(); x.fillStyle = '#2a2420'; x.beginPath(); x.moveTo(40, 58); x.quadraticCurveTo(52, 30, 66, 48); x.lineTo(60, 62); x.fill();
      x.fillStyle = '#e9d9a8'; x.font = `bold 18px ${MIN}`; x.textAlign = 'center'; x.fillText('안전성냥', 116, 46); x.font = '10px serif'; x.fillText('SAFETY MATCHES', 116, 66);
    });
  }
  function matchBox(o = {}) {
    const g = new THREE.Group();
    add(g, S(0.055, 0.016, 0.036, 0x6a4a2a, 0, 0.008, 0, { t: 0.001 }), flat(0.054, 0.035, matchTex(), 0, 0.0162, 0));
    [-1, 1].forEach((s) => g.add(Q(0.055, 0.012, 0.0005, 0x4a2a1e, 0, 0.008, s * 0.0182)));
    if (o.open) { add(g, S(0.05, 0.012, 0.033, 0xd9c59a, 0.026, 0.006, 0, { t: 0.001 })); for (let i = 0; i < 6; i++) g.add(Q(0.045, 0.002, 0.002, 0xe0cfa0, 0.03, 0.013, -0.012 + i * 0.005)); }
    return g;
  }
  function figaroButt(o = {}) {      // 이집트 담배 꽁초: 납작한 타원 단면, 금빛 물부리 띠에 FIGARO
    const g = new THREE.Group(), len = o.len || 0.026;
    const body = M(new THREE.CylinderGeometry(0.0045, 0.0045, len, 18), 0xefe9dc, 0, 0.003, 0, { rz: HP, s: [0.68, 1, 1], t: 0.0003 });
    g.add(body);
    g.add(M(new THREE.CylinderGeometry(0.0046, 0.0046, 0.009, 18), C.gold, len / 2 - 0.0045, 0.003, 0, { rz: HP, s: [0.68, 1, 1], t: 0.0003 }));
    g.add(M(new THREE.CylinderGeometry(0.0044, 0.0038, 0.003, 18), 0x3a2f28, -len / 2 - 0.0012, 0.003, 0, { rz: HP, s: [0.68, 1, 1], ink: false }));
    g.add(T.sheet(0.008, 0.0035, TX('figaro-band', 128, 48, (x, w, h) => { x.fillStyle = '#c9a54c'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a2a14'; x.font = 'bold 30px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FIGARO', w / 2, h / 2 + 2); }), len / 2 - 0.0045, 0.0061, 0, { rx: -HP, ink: false }));
    g.add(Q(0.004, 0.0004, 0.005, 0x9a958d, -len / 2 - 0.004, 0.0002, 0.001));
    return g;
  }
  R('figaro-suigara', {
    name: 'FIGARO 꽁초', room: '0 電気工場 支配人室 / 2 神楽坂下 旅館 앞', kind: 'hand', size: [0.034, 0.006, 0.009],
    desc: '원작 上: 범인이 支配人 방에 남긴 「珍らしい煙草の吸殻」, 이집트 담배 중에서도 덜 팔리는 「FIGARO」. 형사가 飯田橋 근처 旅館 앞 御影石 敷石 위에서 같은 꽁초를 찾는다. 납작한 타원 단면의 이집트 궐련, 금빛 물부리 띠에 상표, 타다 남은 끝과 재 한 점. 띠 도안은 고증 추정. 상태 없음.',
    build: () => figaroButt(),
  });

  R('takujou-haizara', {
    name: '탁상 재떨이와 성냥', room: '0 電気工場 支配人室', kind: 'hand', size: [0.16, 0.06, 0.14],
    desc: '원작 上: 신사는 「卓上の灰皿に添えてあった燐寸を」 능숙하게 그어 푸른 연기를 支配人 코앞에 뿜는다. 놋쇠 받침 재떨이에 성냥갑을 세워 꽂는 燐寸立て, 재와 FIGARO 꽁초. 상태: o.butt=false 면 꽁초를 치운다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      g.add(lathe([[0.065, 0], [0.07, 0.006], [0.068, 0.02], [0.06, 0.022], [0.055, 0.008], [0, 0.008]], C.brass, -0.015, 0, 0, { t: 0.002, seg: 28 }));
      g.add(disc(0.054, 0xa9a397, -0.015, 0.0085, 0));
      [0, 2.1, 4.2].forEach((a) => g.add(S(0.022, 0.006, 0.008, C.brassD, -0.015 + Math.cos(a) * 0.062, 0.024, Math.sin(a) * 0.062, { ry: -a, t: 0.001 })));
      add(g, S(0.04, 0.05, 0.024, C.brass, 0.065, 0.025, 0, { t: 0.0015 }));
      const mb = matchBox(); mb.rotation.z = HP; mb.position.set(0.073, 0.028, 0); g.add(mb);
      if (o.butt !== false) { const b = figaroButt(); b.position.set(-0.02, 0.008, 0.01); b.rotation.y = 0.5; g.add(b); }
      return g;
    },
  });

  function meishiTex() {
    return TX('meishi', 220, 364, (x, w, h) => {
      agePaper(x, w, h, '#f1ede2', 71, 2);
      vwrite(x, ['도쿄아사히신문'], { right: 186, top: 40, size: 17, lh: 1.05 });
      vwrite(x, ['사회부 기자'], { right: 160, top: 66, size: 17, lh: 1.05 });
      vwrite(x, ['사와다 신키치'], { right: 108, top: 70, size: 34, lh: 1.02, weight: 'bold' });
      vwrite(x, ['전화 긴자'], { right: 40, top: 230, size: 12, lh: 1.05 });
    });
  }
  R('kisha-meishi', {
    name: '가짜 신문기자 명함', room: '0 電気工場 支配人室', kind: 'hand', size: [0.055, 0.0004, 0.091],
    desc: '원작 上: 受付에 내민 명함 「東京朝日新聞社会部記者」 직함. 다이쇼기 名刺 4호(55×91mm) 세로 활판. 직함은 원작대로, 이름 「澤田信吉」과 전화 칸은 원작에 없는 게임용 가명(고증 추정). 상태 없음.',
    build: () => grp(Q(0.055, 0.0003, 0.091, 0xf1ede2, 0, 0.00015, 0, { ink: false }), flat(0.055, 0.091, meishiTex(), 0, 0.00035, 0)),
  });

  R('bifuteki-zen', {
    name: '양식집 배달 비프스테이크', room: '0 電気工場 支配人室', kind: 'hand', size: [0.42, 0.048, 0.3],
    desc: '원작 上: 신사가 사라진 뒤 支配人은 「近所の洋食屋から取寄せたビフテキを頬張って」 있다가 도난 소식을 듣는다. 검은 칠 배달 쟁반에 흰 접시의 비프스테이크·감자·완두, 포크·나이프, 빵 접시. 고증 추정. 상태: o.eaten 이면 반쯤 먹었다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.42, 0.012, 0.3, C.urushi, 0, 0.006, 0, { t: 0.003 }), B(0.42, 0.025, 0.012, C.urushi, 0, 0.02, -0.144, { t: 0.002 }), B(0.42, 0.025, 0.012, C.urushi, 0, 0.02, 0.144, { t: 0.002 }));
      g.add(lathe([[0.03, 0], [0.11, 0.006], [0.125, 0.016], [0.12, 0.018], [0.1, 0.01], [0, 0.01]], C.porcelain, -0.06, 0.012, 0, { t: 0.002, seg: 28 }));
      const st = B(o.eaten ? 0.07 : 0.11, 0.018, 0.075, 0x5a321e, -0.07, 0.03, 0, { t: 0.002, edges: false }); st.rotation.y = 0.3; g.add(st);
      [[-0.01, 0.04], [0.0, 0.055], [-0.02, 0.06]].forEach(([x, z]) => g.add(ball(0.012, 0xd9b45a, x, 0.03, z)));
      [[-0.12, 0.04], [-0.11, 0.05], [-0.125, 0.055], [-0.115, 0.03]].forEach(([x, z]) => g.add(ball(0.006, 0x5a8a3a, x, 0.027, z, { ink: false })));
      add(g, S(0.19, 0.004, 0.012, C.silver, 0.12, 0.016, 0.06, { t: 0.001 }), S(0.19, 0.004, 0.01, C.silver, 0.12, 0.016, 0.085, { t: 0.001 }));
      g.add(lathe([[0.02, 0], [0.055, 0.004], [0.06, 0.01], [0, 0.006]], C.porcelain, 0.13, 0.012, -0.06, { t: 0.0015 }));
      const bread = ball(0.03, 0xc08a4a, 0.13, 0.03, -0.06); bread.scale.set(1.2, 0.6, 0.9); g.add(bread);
      return g;
    },
  });

  R('kinko', {
    name: '내화 금고', room: '0 電気工場 支配人室', kind: 'floor', size: [0.62, 1.18, 0.66],
    desc: '평소 급료를 넣어 두는 사무소 내화 금고(원작 上: 개축 중이라 「平常は厳重に戸締りの出来る特別の部屋」 대신 응접실에서 계산했다). 짙은 녹색 칠에 금선, 놋쇠 다이얼·손잡이·열쇠판, 작은 바퀴 받침. 고증 추정. 상태: o.open 이면 문이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), gr = 0x2f4434;
      add(g, B(0.62, 0.06, 0.58, C.iron, 0, 0.03, 0), B(0.6, 1.1, 0.56, gr, 0, 0.61, 0), B(0.62, 0.04, 0.58, 0x26382b, 0, 1.16, 0));
      const door = new THREE.Group();
      add(door, B(0.5, 0.96, 0.05, gr, 0.25, 0, 0.025, { t: 0.005 }), S(0.44, 0.9, 0.003, 0xb89a4a, 0.25, 0, 0.051, { edges: false, ink: false }), S(0.43, 0.89, 0.004, gr, 0.25, 0, 0.052, { ink: false }));
      add(door, Y(0.05, 0.05, 0.025, C.brass, 0.25, 0.18, 0.065, { rx: HP, seg: 24 }), Y(0.032, 0.035, 0.02, C.brassD, 0.25, 0.18, 0.085, { rx: HP, seg: 20 }), B(0.04, 0.12, 0.03, C.brass, 0.42, -0.05, 0.07, { t: 0.003 }), S(0.07, 0.1, 0.006, C.brass, 0.25, -0.12, 0.055));
      door.position.set(-0.25, 0.61, 0.28); if (o.open) door.rotation.y = -1.6; g.add(door);
      [-0.2, 0.2].forEach((x) => [-0.2, 0.2].forEach((z) => g.add(ball(0.02, C.iron, x, 0.02, z))));
      return g;
    },
  });

  // 상하 오르내리창(사무소): 창대 0.85m
  function sashWindow(o = {}) {
    const g = new THREE.Group(), W = o.W || 0.9, H = o.H || 1.7, sill = o.sill || 0.85, fc = o.frame || 0xe6dfcc, cs = o.casing || C.oakD;
    const y0 = sill, y1 = sill + H;
    g.add(bsheet(W, H, { map: outsideTex(o.out || 'factory') }, 0, (y0 + y1) / 2, 0.004));
    add(g, B(W + 0.16, 0.08, 0.03, cs, 0, y1 + 0.04, 0.015), B(0.08, H + 0.16, 0.03, cs, -W / 2 - 0.04, (y0 + y1) / 2, 0.015), B(0.08, H + 0.16, 0.03, cs, W / 2 + 0.04, (y0 + y1) / 2, 0.015));
    add(g, B(W + 0.2, 0.03, 0.13, cs, 0, y0 - 0.015, 0.065), B(W + 0.1, 0.05, 0.02, cs, 0, y0 - 0.055, 0.02));
    const sh = H / 2, lift = o.open ? sh * 0.45 : 0;
    [[y0 + sh * 1.5, 0.03], [y0 + sh * 0.5 + lift, 0.06]].forEach(([cy, z]) => {
      add(g, S(W, 0.04, 0.035, fc, 0, cy + sh / 2 - 0.02, z), S(W, 0.05, 0.035, fc, 0, cy - sh / 2 + 0.025, z), S(0.04, sh, 0.035, fc, -W / 2 + 0.02, cy, z), S(0.04, sh, 0.035, fc, W / 2 - 0.02, cy, z));
      g.add(S(0.022, sh - 0.08, 0.025, fc, 0, cy, z));
      g.add(glass(W - 0.08, sh - 0.08, 0.004, 0, cy, z));
    });
    g.add(S(0.06, 0.012, 0.02, C.brass, 0, y0 + sh + lift + 0.02, 0.085));
    if (o.blind) g.add(S(W, 0.4, 0.004, 0xcfc4a6, 0, y1 - 0.25, 0.09, { edges: false }));
    return g;
  }
  R('jimusho-mado', {
    name: '사무소 오르내리창', room: '0 電気工場 支配人室 / 1 応接間', kind: 'wall', size: [1.1, 1.92, 0.13],
    desc: '목조 양풍 사무소의 상하 오르내리창(창대 0.85m, 높이 1.7m), 크림색 칠 창살·짙은 떡갈나무 문선과 창대판. 창밖으로 공장의 톱날 지붕과 굴뚝이 보인다. 고증 추정. 상태: o.open 이면 아래 창을 올린다, o.blind 이면 차양을 조금 내린다.',
    build: (o = {}) => sashWindow(o),
  });

  function panelDoor(o = {}) {         // 4장 판문 + 문선. 경첩은 왼쪽.
    const g = new THREE.Group(), W = o.W || 0.86, H = o.H || 2.0, dc = o.color || C.oak, cs = o.casing || C.oakD;
    add(g, B(0.08, H + 0.08, 0.03, cs, -W / 2 - 0.04, (H + 0.08) / 2, 0.015), B(0.08, H + 0.08, 0.03, cs, W / 2 + 0.04, (H + 0.08) / 2, 0.015), B(W + 0.16, 0.08, 0.03, cs, 0, H + 0.04, 0.015));
    g.add(bsheet(W, H, { color: o.beyond || 0x2a2622 }, 0, H / 2, 0.004));
    const leaf = new THREE.Group(), d = 0.04;
    add(leaf, B(0.12, H, d, dc, 0.06, H / 2, 0), B(0.12, H, d, dc, W - 0.06, H / 2, 0), B(W - 0.24, 0.12, d, dc, W / 2, H - 0.06, 0), B(W - 0.24, 0.2, d, dc, W / 2, 0.1, 0), B(W - 0.24, 0.16, d, dc, W / 2, H * 0.48, 0));
    [[H * 0.48 + 0.08, H - 0.12], [0.2, H * 0.48 - 0.08]].forEach(([a, b]) => [0.25, 0.75].forEach((f) => add(leaf, B(W * 0.5 - 0.17, b - a, d * 0.5, o.panel || 0x6e4c2e, W * f + (f < 0.5 ? 0.025 : -0.025), (a + b) / 2, 0, { t: 0.004 }))));
    [1].forEach((s) => { add(leaf, ball(0.028, C.brass, W - 0.08, 1.0, s * (d / 2 + 0.03)), Y(0.008, 0.008, 0.03, C.brass, W - 0.08, 1.0, s * (d / 2 + 0.012), { rx: HP, t: 0.002 }), S(0.04, 0.12, 0.004, C.brass, W - 0.08, 0.96, s * (d / 2 + 0.002), { t: 0.001 }), Q(0.008, 0.018, 0.002, 0x0b0a09, W - 0.08, 0.92, s * (d / 2 + 0.005), { ink: false })); });
    [0.25, H - 0.25].forEach((y) => leaf.add(Y(0.009, 0.009, 0.1, C.brassD, 0, y, d / 2, { t: 0.002 })));
    leaf.position.set(-W / 2, 0, 0.03 + d / 2); if (o.open) leaf.rotation.y = -(o.open === true ? 1.2 : o.open);
    g.add(leaf);
    return g;
  }
  R('jimusho-doa', {
    name: '사무소 판문(열쇠 없음)', room: '0 電気工場 支配人室 / 1 応接間', kind: 'wall', size: [1.02, 2.08, 0.13],
    desc: '원작 上: 支配人室과 옆 応接間 사이 — 개축 중 임시 계산실이 된 응접실은 점심때 「鍵もかけない部屋」였다. 니스칠 떡갈나무 4장 판문, 놋쇠 둥근 손잡이와 열쇠판(열쇠는 꽂혀 있지 않다). 고증 추정. 상태: o.open 이면 안으로 70° 열린다(숫자를 주면 그 각도, 라디안).',
    build: (o = {}) => panelDoor(o),
  });

  function pendantGlobe(o = {}) {      // 사무소 매단 전등: 코드 + 乳白 유리 구형 갓
    const g = new THREE.Group(), len = o.len || 0.6;
    add(g, Y(0.05, 0.055, 0.03, C.porcelain, 0, len + 0.235, 0), Y(0.004, 0.004, len, 0x3a2a20, 0, 0.22 + len / 2, 0), Y(0.025, 0.03, 0.05, C.brass, 0, 0.215, 0));
    g.add(lathe([[0.03, 0.2], [0.09, 0.18], [0.14, 0.12], [0.15, 0.07], [0.12, 0.02], [0.07, 0]], 0, 0, 0, 0, { mat: o.lit ? LITM : MILK, seg: 24, t: 0.003 }));
    if (o.lit) g.add(T.glow(0xffe6b0, 0.06, 0.07, 0.06, 0, 0.1, 0));
    return g;
  }
  R('jimusho-pendant', {
    name: '사무소 젖빛 유리 매단 전등', room: '0 電気工場 支配人室 / 1 応接間', kind: 'floor', size: [0.3, 0.85, 0.3],
    desc: '다이쇼기 회사 사무실의 코드 매단 전등: 사기 천장 꽃받침, 놋쇠 소켓, 乳白 유리 구형 갓(32燭 전구). 밑면 y=0, 천장 3.0m면 2.15m에 단다. 고증 추정. 상태: o.lit 이면 켜진다(원작의 사건은 낮이라 기본 꺼짐).',
    build: (o = {}) => pendantGlobe(o),
  });

  // ======================================================================
  // 1. 電気工場 応接間(임시 賃銀計算室) — 上
  // ======================================================================
  function bukuroTex(k, n) {
    return TX('bukuro-' + k, 180, 330, (x, w, h) => {
      agePaper(x, w, h, '#b9925e', 80 + n, 4, '70,50,20');
      x.strokeStyle = 'rgba(60,40,20,.8)'; x.lineWidth = 2; x.strokeRect(12, 50, w - 24, h - 70);
      vwrite(x, ['급료봉투'], { right: w / 2, top: 10, size: 30, lh: 1.05, weight: 'bold', color: '#3a2414' });
      [['직공 번호', `제${n % 10}${(n * 3) % 10}호`], ['이름', ''], ['다이쇼 11년 3월분', ''], ['지급액', '금  엔  전']].forEach(([a, b], i) => {
        const cx = w - 34 - i * 38; x.beginPath(); x.moveTo(cx - 19, 50); x.lineTo(cx - 19, h - 20); x.stroke();
        vwrite(x, [a], { right: cx, top: 60, size: 14, lh: 1.05, color: '#3a2414' });
        if (b) vwrite(x, [b], { right: cx, top: 170, size: 14, lh: 1.05, color: '#3a2414' });
      });
      vwrite(x, [['야마다', '사토', '스즈키', '다카하시', '나카무라'][n % 5] + ['사쿠조', '긴지', '도메키치', '도쿠마쓰', '다쓰조'][(n * 2) % 5]], { right: w - 72, top: 150, size: 18, lh: 1.05, hand: true, seed: n, color: '#1d1a24' });
    });
  }
  function bukuroStack(n, seed, tilt = 0) {
    const g = new THREE.Group(), th = 0.0016 * n;
    add(g, Q(0.11, th, 0.2, C.kraft, 0, th / 2, 0, { t: 0.0008 }), flat(0.11, 0.2, bukuroTex('s' + seed, seed), 0, th + 0.0002, 0));
    g.rotation.y = tilt; return g;
  }
  R('kyuryo-bukuro', {
    name: '급료 봉투', room: '1 応接間(임시 賃銀計算室)', kind: 'hand', size: [0.24, 0.013, 0.22],
    desc: '원작 上: 賃銀計算係 10여 명이 1만에 가까운 직공의 タイム・カード로 임금을 계산해 「山の様な給料袋」에 지폐를 넣는다. 갈색 크라프트 봉투에 활판 양식(職工番號·氏名·大正十一年三月分·支給額). 이름과 번호는 고증 추정. 상태 없음(한 묶음과 낱장 둘).',
    build: () => {
      const g = new THREE.Group(); const s = bukuroStack(6, 1, 0.08); s.position.set(-0.04, 0, 0); g.add(s);
      [[0.05, 2, -0.25], [0.06, 3, 0.3]].forEach(([x, k, r], i) => { const e = bukuroStack(1, k + 4, r); e.position.set(x, 0.0098 + i * 0.0016, 0.004); g.add(e); });
      return g;
    },
  });

  function cardTex(n) {
    return TX('tcard-' + n, 180, 400, (x, w, h) => {
      agePaper(x, w, h, '#ece6d2', 90 + n, 3);
      x.fillStyle = '#2a2a4a'; x.font = `bold 18px serif`; x.textAlign = 'center'; x.fillText('TIME CARD', w / 2, 24);
      x.font = `14px ${MIN}`; x.fillText(`번호 ${1200 + n * 37}  이름`, w / 2, 46);
      x.strokeStyle = 'rgba(60,60,90,.7)'; x.lineWidth = 1;
      const top = 60, rh = 10.5;
      for (let i = 0; i <= 31; i++) { x.beginPath(); x.moveTo(10, top + i * rh); x.lineTo(w - 10, top + i * rh); x.stroke(); }
      [10, 30, 66, 102, 138, w - 10].forEach((cx) => { x.beginPath(); x.moveTo(cx, top); x.lineTo(cx, top + 31 * rh); x.stroke(); });
      x.font = '8px serif'; x.fillStyle = '#2a2a4a';
      for (let i = 0; i < 31; i++) x.fillText(String(i + 1), 20, top + i * rh + 8);
      const r = rng(n + 5); x.fillStyle = 'rgba(90,40,110,.8)';
      for (let i = 0; i < 24; i++) { if (i % 7 === 6) continue; ['6:5', '12:0', '12:4', '5:0'].forEach((t, j) => x.fillText(t.replace(/:(\d)/, (m, d) => ':' + d + Math.floor(r() * 9)), 48 + j * 36, top + i * rh + 8)); }
    });
  }
  R('time-card', {
    name: '출근 카드 묶음', room: '1 応接間(임시 賃銀計算室)', kind: 'hand', size: [0.16, 0.004, 0.21],
    desc: '원작 上 「一万に近い職工のタイム・カード」. 영문 TIME CARD 머리에 번호·이름 칸, 1~31일 줄에 보라색 출퇴근 각인. 서식은 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [[-0.02, -0.12], [0.0, 0.0], [0.02, 0.14]].forEach(([x, r], i) => g.add(grp(Q(0.085, 0.0004, 0.19, 0xece6d2, x, 0.0003 + i * 0.0011, 0, { ry: r, ink: false }), flat(0.085, 0.19, cardTex(i), x, 0.0008 + i * 0.0011, 0, { rz: r }))));
      return g;
    },
  });

  R('satsutaba', {
    name: '지폐 다발(20엔·10엔·5엔)', room: '1 応接間(임시 賃銀計算室)', kind: 'hand', size: [0.33, 0.027, 0.19],
    desc: '원작 上: 은행에서 찾아온 「二十円札、十円札、五円札」. 도둑은 20엔·10엔 다발만 가져갔다. 100장 다발마다 은행 帯封. 지폐 도안은 고증 추정(초상·무늬는 일반형). 상태: o.only5 이면 5엔 다발만 남는다(도난 뒤).',
    build: (o = {}) => {
      const g = new THREE.Group();
      const list = o.only5 ? [[5, 0, 0, 0]] : [[20, -0.085, 0, 0], [10, 0.085, 0, 0], [5, -0.08, 0.012, 0.05], [5, 0.08, 0.012, -0.05]];
      list.forEach(([v, x, y, z], i) => { const b = bundle(v, '엔', 11 + i); b.position.set(x, y, z); b.rotation.y = (i % 2 ? -1 : 1) * 0.06; g.add(b); });
      return g;
    },
  });

  R('shina-kaban', {
    name: '가장 큰 가죽 가방', room: '1 応接間(임시 賃銀計算室)', kind: 'floor', size: [0.78, 0.46, 0.44],
    desc: '원작 上 「一番の支那鞄に一杯」 — 그날 은행에서 찾은 지폐를 가득 넣은 가장 큰 支那鞄(돼지가죽 상자형 가방). 붉은 갈색 가죽, 놋쇠 모서리쇠·자물쇠, 가죽 띠 둘과 손잡이. 상태: o.open 이면 뚜껑이 열린다, o.robbed 이면 20엔·10엔 다발 자리가 비고 5엔 다발만 남는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), l = C.leatherR, W = 0.76, H = 0.3, D = 0.42;
      add(g, B(W, H, D, l, 0, H / 2 + 0.01, 0, { t: 0.006 }), B(W + 0.01, 0.02, D + 0.01, 0x4a2414, 0, 0.01, 0, { t: 0.004 }));
      if (o.open) {
        add(g, S(W - 0.04, 0.005, D - 0.04, 0xb89a72, 0, 0.03, 0, { edges: false }));
        const cells = [[-0.24, -0.09, 20], [-0.08, -0.09, 20], [0.08, -0.09, 10], [0.24, -0.09, 10], [-0.24, 0.09, 5], [-0.08, 0.09, 5], [0.08, 0.09, 20], [0.24, 0.09, 10]];
        cells.forEach(([x, z, v], i) => { if (o.robbed && v !== 5) return; for (let k = 0; k < 4; k++) { const b = bundle(v, '엔', 30 + i * 4 + k, { th: 0.012 }); b.rotation.y = HP; b.position.set(x, 0.035 + k * 0.0125, z); b.scale.set(1, 1, 1); g.add(b); } });
      }
      const lid = new THREE.Group();
      add(lid, B(W, 0.14, D, l, 0, 0.07, D / 2, { t: 0.006 }), B(W + 0.01, 0.02, D + 0.01, 0x4a2414, 0, 0.0, D / 2, { t: 0.004 }));
      [-1, 1].forEach((s) => add(lid, S(0.05, 0.142, 0.42, 0x3e2014, s * 0.2, 0.072, D / 2, { t: 0.002 })));
      add(lid, B(0.2, 0.03, 0.04, 0x3e2014, 0, 0.155, D / 2, { t: 0.003 }), S(0.012, 0.03, 0.03, C.brass, -0.1, 0.15, D / 2), S(0.012, 0.03, 0.03, C.brass, 0.1, 0.15, D / 2));
      lid.position.set(0, H + 0.01, -D / 2); if (o.open) lid.rotation.x = -1.85; g.add(lid);
      [-1, 1].forEach((s) => { add(g, S(0.05, H, 0.006, 0x3e2014, s * 0.2, H / 2 + 0.01, D / 2 + 0.003), S(0.06, 0.05, 0.01, C.brass, s * 0.2, H - 0.03, D / 2 + 0.008)); });
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => [0.03, H - 0.02].forEach((y) => g.add(S(0.04, 0.04, 0.04, C.brass, sx * (W / 2 - 0.012), y, sz * (D / 2 - 0.012), { t: 0.0015 })))));
      add(g, S(0.07, 0.06, 0.01, C.brass, 0, H - 0.02, D / 2 + 0.006), Q(0.008, 0.014, 0.003, 0x0b0a09, 0, H - 0.03, D / 2 + 0.012));
      return at(g, 0, H + 0.02, 0);
    },
  });

  function soroban(o = {}) {          // 1·5 주판(다이쇼기 표준), 17자리
    const g = new THREE.Group(), n = o.n || 17, w = n * 0.0175 + 0.03, d = 0.075, f = 0x4a2a1c;
    add(g, S(w, 0.016, 0.008, f, 0, 0.008, -d / 2 + 0.004, { t: 0.001 }), S(w, 0.016, 0.008, f, 0, 0.008, d / 2 - 0.004, { t: 0.001 }), S(0.008, 0.016, d, f, -w / 2 + 0.004, 0.008, 0, { t: 0.001 }), S(0.008, 0.016, d, f, w / 2 - 0.004, 0.008, 0, { t: 0.001 }), S(w - 0.01, 0.01, 0.005, f, 0, 0.009, -d / 2 + 0.024, { t: 0.001 }));
    const r = rng(o.seed || 3);
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + 0.024 + i * 0.0175;
      g.add(Q(0.0016, 0.0016, d - 0.012, C.sugiD, x, 0.008, 0));
      const up = r() > 0.6;
      g.add(M(new THREE.CylinderGeometry(0.0072, 0.0072, 0.009, 6), 0x2a1a12, x, 0.008, -d / 2 + (up ? 0.016 : 0.012), { rx: HP, s: [1, 1, 0.75], t: 0.0006 }));
      const k = Math.floor(r() * 6);
      for (let j = 0; j < 5; j++) g.add(M(new THREE.CylinderGeometry(0.0072, 0.0072, 0.009, 6), 0x2a1a12, x, 0.008, -d / 2 + 0.034 + j * 0.0085 + (j < k ? 0 : 0.008), { rx: HP, s: [1, 1, 0.75], t: 0.0006 }));
    }
    return g;
  }
  function sorobanFlat(seed) {       // 탁자 위에 늘어놓은 주판(알을 그림으로 줄인 것)
    const g = new THREE.Group();
    add(g, S(0.29, 0.016, 0.075, 0x4a2a1c, 0, 0.008, 0, { t: 0.001 }), flat(0.28, 0.067, TX('soroban-flat-' + seed, 256, 64, (x, w, h) => {
      x.fillStyle = '#3a2418'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a3a26'; x.fillRect(0, 14, w, 3);
      const r = rng(seed + 9);
      for (let i = 0; i < 15; i++) { const cx = 10 + i * 16.5; x.fillStyle = '#b89a6a'; x.fillRect(cx - 0.7, 0, 1.4, h); x.fillStyle = '#1e120c'; const up = r() > 0.6; x.beginPath(); x.ellipse(cx, up ? 11 : 6, 7, 3.6, 0, 0, 7); x.fill(); const k = Math.floor(r() * 6); for (let j = 0; j < 5; j++) { x.beginPath(); x.ellipse(cx, 24 + j * 7.5 + (j < k ? 0 : 6), 7, 3.4, 0, 0, 7); x.fill(); } }
    }), 0, 0.0162, 0));
    return g;
  }
  R('soroban', {
    name: '주판(위 한 알·아래 다섯 알)', room: '1 応接間(임시 賃銀計算室)', kind: 'hand', size: [0.33, 0.016, 0.075],
    desc: '賃銀計算係의 주판. 다이쇼기 표준인 위 1알·아래 5알, 17자리, 흑단색 틀과 대나무 살. 원작은 「賃銀計算係」만 적음 — 고증 추정. 상태 없음.',
    build: () => soroban(),
  });

  R('keisan-dai', {
    name: '임시 계산 탁자(급료 봉투 더미)', room: '1 応接間(임시 賃銀計算室)', kind: 'floor', size: [2.4, 0.86, 0.9],
    desc: '원작 上: 사무실 개축 중이라 支配人室 옆 応接間을 임시 계산실로 썼다. 응접실 가구를 밀어내고 들인 긴 탁자 두 개에 흰 천, 위에 산더미 같은 給料袋·タイム・カード 상자·주판·잉크병·帳簿. 점심시간에 모두 食堂으로 가 「約半時間」 비었다. 고증 추정. 상태: o.lunch 이면 의자를 뒤로 밀어 둔 빈자리 모습(펜을 놓아 둠).',
    build: (o = {}) => {
      const g = new THREE.Group(), k = 0x6a4a30;
      [-0.6, 0.6].forEach((x0) => {
        add(g, B(1.2, 0.03, 0.9, k, x0, 0.725, 0), S(1.18, 0.005, 0.88, 0xe8e2d2, x0, 0.743, 0, { edges: false }));
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.05, 0.71, 0.05, k, x0 + sx * 0.54, 0.355, sz * 0.39))));
        add(g, B(1.08, 0.06, 0.02, k, x0, 0.68, 0.39), B(1.08, 0.06, 0.02, k, x0, 0.68, -0.39));
      });
      const r = rng(7);
      for (let i = 0; i < 14; i++) { const st = bukuroStack(8 + Math.floor(r() * 50), 100 + i, (r() - 0.5) * 0.2); st.position.set(-1.05 + (i % 7) * 0.33, 0.746, i < 7 ? -0.26 : -0.02); g.add(st); }
      [[-0.75, 0.25], [0.15, 0.25], [0.85, 0.22]].forEach(([x, z], i) => { const s = sorobanFlat(i); s.position.set(x, 0.746, z); s.rotation.y = 0.05 * (i - 1); g.add(s); });
      [[0.45, 0.22], [-0.3, 0.28]].forEach(([x, z]) => { add(g, B(0.22, 0.08, 0.3, 0x8a6a48, x, 0.786, z, { t: 0.003 }), S(0.2, 0.06, 0.26, 0xece6d2, x, 0.806, z, { edges: false })); });
      add(g, lathe([[0.025, 0], [0.028, 0.03], [0.012, 0.045], [0, 0.045]], 0x22303a, 1.05, 0.746, 0.3, { t: 0.002 }), S(0.26, 0.03, 0.36, 0x3a2a20, -1.05, 0.761, 0.22, { t: 0.003 }));
      if (o.lunch) [-0.4, 0.4].forEach((x) => g.add(sY(0.004, 0.004, 0.15, C.sumi, x, 0.75, 0.32, { rz: HP, ry: 0.6 })));
      return at(g, 1.0, 0.75, -0.1);
    },
  });

  R('ousetsu-sofa', {
    name: '밀어 둔 응접 소파', room: '1 応接間(임시 賃銀計算室)', kind: 'floor', size: [1.86, 0.91, 0.78],
    desc: '원래 응접실 가구. 계산실로 쓰느라 벽 쪽으로 밀어 두고 위에 팔걸이의자 하나를 거꾸로 올려 두었다. 짙은 갈색 가죽 3인 소파, 떡갈나무 다리. 고증 추정. 상태: o.chair=false 면 의자를 내린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), l = C.leather;
      [[-0.82, -0.3], [0.82, -0.3], [-0.82, 0.3], [0.82, 0.3]].forEach(([x, z]) => g.add(Y(0.025, 0.02, 0.12, C.oakD, x, 0.06, z)));
      add(g, B(1.86, 0.22, 0.78, l, 0, 0.23, 0, { t: 0.006 }), B(1.86, 0.5, 0.16, l, 0, 0.6, -0.31, { t: 0.006 }));
      [-1, 1].forEach((s) => add(g, B(0.16, 0.3, 0.78, l, s * 0.85, 0.47, 0, { t: 0.006 })));
      [-0.53, 0, 0.53].forEach((x) => g.add(B(0.52, 0.08, 0.6, 0x6a442c, x, 0.38, 0.06, { t: 0.005 })));
      if (o.chair !== false) {
        const c = new THREE.Group();
        add(c, B(0.5, 0.05, 0.48, 0x6a442c, 0, 0, 0, { t: 0.004 }), B(0.5, 0.3, 0.05, C.oak, 0, -0.18, -0.22, { t: 0.004 }));
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => c.add(B(0.04, 0.42, 0.04, C.oak, sx * 0.21, 0.23, sz * 0.2, { t: 0.003 }))));
        c.position.set(0.2, 0.47, 0.05); g.add(c);
      }
      return g;
    },
  });

  // ======================================================================
  // 2. 飯田橋→神楽坂下 큰길, 어느 旅館 앞 — 上(형사의 꽁초 추적)
  // ======================================================================
  function graniteTex() {
    return TX('granite', 256, 256, (x, w, h) => { x.fillStyle = '#9a958d'; x.fillRect(0, 0, w, h); const r = rng(17); for (let i = 0; i < 1400; i++) { const c = r(); x.fillStyle = c > 0.7 ? 'rgba(30,30,30,.55)' : c > 0.4 ? 'rgba(240,236,226,.5)' : 'rgba(150,120,110,.4)'; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } x.strokeStyle = 'rgba(40,40,40,.25)'; x.beginPath(); x.moveTo(30, 200); x.lineTo(120, 170); x.stroke(); });
  }
  function roadTex() {
    return TX('road', 256, 256, (x, w, h) => { x.fillStyle = '#7a6a55'; x.fillRect(0, 0, w, h); const r = rng(23); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '40,34,28' : '170,156,130'},${0.2 + r() * 0.4})`; x.beginPath(); x.arc(r() * w, r() * h, 0.8 + r() * 2.6, 0, 7); x.fill(); } x.fillStyle = 'rgba(40,30,20,.25)'; x.fillRect(0, 120, w, 10); });
  }
  R('mikage-shikiishi', {
    name: '여관 앞 화강석 디딤돌(하수 뚜껑)', room: '2 神楽坂下 旅館 앞', kind: 'floor', size: [1.6, 0.09, 1.0],
    desc: '원작 上 「ある旅館の前の、下水の蓋を兼ねた御影石の敷石」 위에, 매우 주의 깊은 사람만 볼 꽁초 하나 — 찾던 FIGARO. 흙·자갈 길에 얕은 돌 도랑(側溝)이 지나고, 旅館 입구에서 그 위를 덮은 두꺼운 御影石 판. 치수는 고증 추정. 상태: o.butt=false 면 꽁초가 없다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(1.6, 0.03, 1.0, C.earth, 0, 0.015, 0, { t: 0.004, edges: false }), flat(1.6, 1.0, roadTex(), 0, 0.0305, 0));
      [-0.16, 0.16].forEach((z) => g.add(B(1.6, 0.06, 0.1, C.graniteD, 0, 0.03, z, { t: 0.004 })));
      g.add(M(new THREE.PlaneGeometry(1.6, 0.22), 0x1e1c19, 0, 0.032, 0, { rx: -HP, ink: false }));
      const slab = grp(B(0.92, 0.08, 0.6, C.granite, 0, 0, 0, { t: 0.005 }), flat(0.9, 0.58, graniteTex(), 0, 0.0405, 0));
      slab.position.set(0.05, 0.05, 0); slab.rotation.y = 0.03; g.add(slab);
      if (o.butt !== false) { const b = figaroButt({ len: 0.024 }); b.position.set(0.22, 0.09, 0.12); b.rotation.y = -0.7; g.add(b); }
      return at(g, 0.22, 0.09, 0.12);
    },
  });

  function koshiTex() {
    return TX('ryokan-andon', 128, 256, (x, w, h) => { x.fillStyle = '#efe6cc'; x.fillRect(0, 0, w, h); vwrite(x, ['여관'], { right: 64, top: 30, size: 52, lh: 1.08, weight: 'bold' }); vwrite(x, ['마쓰바야'], { right: 64, top: 178, size: 18, lh: 1.0, color: '#7a2a22' }); });
  }
  R('ryokan-omote', {
    name: '여관 입구(격자문과 걸이 등롱)', room: '2 神楽坂下 旅館 앞', kind: 'wall', size: [3.9, 2.98, 0.63],
    desc: '원작 上: 형사가 꽁초를 보고 「当て推量で、その旅館を訪ねて」 범인을 찾아낸 집. 목조 2층 여관의 1층 입구(間口 2間): 가운데 격자 미닫이 두 짝, 양옆 出格子 창, 下見板 징두리, 처마와 掛け行灯 「御旅館」. 屋号 「松葉屋」는 원작에 없는 고증 추정. 상태: o.open 이면 격자문 한 짝을 연다, o.night 면 행등이 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = C.sugiOld, wd = C.sugiD;
      add(g, L(3.64, 0.6, 0.06, 0x4a3a2c, 0, 0.3, 0.03), L(3.64, 2.3, 0.04, 0x8a7a62, 0, 1.75, 0.02));
      [-1.82 + 0.06, -0.91, 0.91, 1.82 - 0.06].forEach((x) => g.add(L(0.12, 2.75, 0.12, wd, x, 1.375, 0.08)));
      add(g, L(3.64, 0.14, 0.14, wd, 0, 2.62, 0.08), L(3.9, 0.06, 0.62, 0x3a3430, 0, 2.95, 0.31), L(3.9, 0.12, 0.05, wd, 0, 2.88, 0.6));
      g.add(bsheet(1.6, 2.0, { color: 0x2a2420 }, 0, 1.08, 0.065));
      [0, 1].forEach((i) => {
        const p = new THREE.Group(), pw = 0.83;
        add(p, B(0.04, 2.0, 0.035, w, -pw / 2 + 0.02, 1.0, 0), B(0.04, 2.0, 0.035, w, pw / 2 - 0.02, 1.0, 0), B(pw, 0.05, 0.035, w, 0, 1.975, 0), B(pw, 0.3, 0.03, w, 0, 0.15, 0));
        for (let k = 1; k < 14; k++) p.add(S(0.012, 1.65, 0.02, w, -pw / 2 + (pw / 14) * k, 1.12, 0.005, { edges: false }));
        p.add(bsheet(pw - 0.08, 1.65, { color: o.night ? 0xf0d9a0 : 0xd9cfb6 }, 0, 1.12, -0.012));
        p.position.set(-0.4 + i * 0.8 + (o.open && i === 0 ? 0.8 : 0), 0.06, 0.1 + i * 0.04); g.add(p);
      });
      g.add(B(1.7, 0.06, 0.16, C.granite, 0, 0.03, 0.12));
      [-1, 1].forEach((s) => {
        const cx = s * 1.37;
        add(g, B(0.8, 0.06, 0.3, w, cx, 0.86, 0.18), B(0.8, 0.06, 0.3, w, cx, 2.06, 0.18), bsheet(0.76, 1.14, { color: o.night ? 0xe8c890 : 0xcfc6ae }, cx, 1.46, 0.07));
        for (let k = 0; k < 11; k++) g.add(S(0.025, 1.14, 0.04, wd, cx - 0.36 + k * 0.072, 1.46, 0.3, { edges: false }));
        for (let k = 0; k < 6; k++) g.add(S(0.12, 0.6, 0.012, k % 2 ? 0x5a4632 : 0x4e3d2c, cx - 0.33 + k * 0.13, 0.3, 0.07, { edges: false }));
      });
      const an = new THREE.Group();
      add(an, B(0.22, 0.4, 0.22, C.urushi, 0, 0, 0, { t: 0.004 }), vsheet(0.18, 0.34, koshiTex(), 0, 0, 0.111), B(0.25, 0.03, 0.25, C.urushi, 0, 0.215, 0, { t: 0.003 }), B(0.03, 0.03, 0.2, C.iron, 0, 0.12, -0.2));
      if (o.night) an.add(T.glow(0xffd890, 0.16, 0.3, 0.16, 0, 0, 0));
      an.position.set(1.0, 2.1, 0.32); g.add(an);
      return g;
    },
  });

  R('ryokan-hibachi', {
    name: '여관 방 상자 화로(밑바닥 은닉)', room: '2 神楽坂下 旅館 앞(투숙 방)', kind: 'floor', size: [0.45, 0.53, 0.34],
    desc: '원작 上: 그 남자의 방 「火鉢の底から」 モーニング 등 옷과 鼈甲縁 안경, つけ髭가 나와 체포의 증거가 된다. 느티 箱火鉢(1尺5寸×1尺1寸)에 구리 落とし(재 그릇), 재·숯·五徳·火箸. 落とし 밑 빈 칸에 변장 도구를 숨겼다는 해석은 고증 추정. 상태: o.open 이면 落とし를 들어 옆에 놓아 밑바닥의 검은 옷과 안경·수염이 보인다(이때 폭이 넓어진다).',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.keyaki, W = 0.45, D = 0.34, H = 0.3;
      add(g, B(W, 0.03, D, 0x4a2c1a, 0, 0.015, 0), B(W, H - 0.03, 0.025, k, 0, H / 2 + 0.015, D / 2 - 0.0125), B(W, H - 0.03, 0.025, k, 0, H / 2 + 0.015, -D / 2 + 0.0125), B(0.025, H - 0.03, D - 0.05, k, -W / 2 + 0.0125, H / 2 + 0.015, 0), B(0.025, H - 0.03, D - 0.05, k, W / 2 - 0.0125, H / 2 + 0.015, 0));
      add(g, B(W, 0.025, 0.05, k, 0, H + 0.0125, D / 2 - 0.025), B(W, 0.025, 0.05, k, 0, H + 0.0125, -D / 2 + 0.025), B(0.05, 0.025, D - 0.1, k, -W / 2 + 0.025, H + 0.0125, 0), B(0.05, 0.025, D - 0.1, k, W / 2 - 0.025, H + 0.0125, 0));
      const liner = new THREE.Group();
      add(liner, B(0.35, 0.2, 0.24, C.copper, 0, 0.1, 0, { t: 0.003 }), S(0.34, 0.01, 0.23, C.ash, 0, 0.195, 0, { edges: false }));
      add(liner, tor(0.06, 0.005, C.iron, 0, 0.215, 0, { rx: HP }), ...[0, 2.1, 4.2].map((a) => rod([Math.cos(a) * 0.06, 0.215, Math.sin(a) * 0.06], [Math.cos(a) * 0.05, 0.19, Math.sin(a) * 0.05], 0.004, C.iron)));
      [[-0.08, 0.05], [0.07, -0.04], [-0.02, -0.07]].forEach(([x, z]) => liner.add(S(0.04, 0.025, 0.03, C.char, x, 0.205, z)));
      add(liner, rod([0.12, 0.2, 0.06], [0.16, 0.42, 0.09], 0.004, C.iron), rod([0.13, 0.2, 0.07], [0.175, 0.42, 0.08], 0.004, C.iron));
      if (o.open) {
        liner.position.set(W / 2 + 0.22, 0, 0);
        g.add(S(W - 0.06, 0.03, D - 0.06, 0x141313, 0, 0.05, 0, { t: 0.002 }));
        const gl = glasses(); gl.position.set(-0.06, 0.066, 0.02); g.add(gl);
        const mu = mustache(); mu.position.set(0.09, 0.066, -0.04); g.add(mu);
      } else liner.position.set(0, H - 0.19, 0);
      g.add(liner);
      return g;
    },
  });

  function glasses() {          // 큰 鼈甲縁 안경
    const g = new THREE.Group(), bk = C.bekko;
    [-1, 1].forEach((s) => { g.add(tor(0.025, 0.0035, bk, s * 0.032, 0.004, 0, { rx: HP, ts: 24, t: 0.001 })); g.add(M(new THREE.CircleGeometry(0.024, 20), GLASS, s * 0.032, 0.004, 0, { rx: -HP, ink: false })); g.add(Q(0.004, 0.003, 0.12, bk, s * 0.058, 0.004, -0.06, { ry: s * 0.05 })); });
    g.add(tor(0.008, 0.0025, bk, 0, 0.004, 0.004, { rx: HP, arc: PI, t: 0.001 }));
    return g;
  }
  function mustache() {         // 가짜 콧수염(つけ髭)
    const g = new THREE.Group();
    [-1, 1].forEach((s) => { const m = ball(0.016, 0x1c1714, s * 0.016, 0.004, 0, { t: 0.0008 }); m.scale.set(1.5, 0.35, 0.6); m.rotation.y = s * 0.25; g.add(m); });
    g.add(Q(0.05, 0.0006, 0.012, 0xd8c8a8, 0, 0.0003, 0.002));
    return g;
  }
  R('shinshi-henso', {
    name: '신사 도둑의 변장 한 벌', room: '2 神楽坂下 旅館 앞(투숙 방)', kind: 'hand', size: [0.6, 0.05, 0.63],
    desc: '원작 上: 압수된 「黒のモーニング」에는 「手品使いの使う様な隠し袋」가 달 수 있는 만큼 달려 있었고, 범인은 「私共は、からだ中が袋で出来上っています」 하며 웃는다. 펼쳐 놓은 검은 모닝코트(회색 견 안감에 숨은 주머니 여덟), 큰 鼈甲縁 안경, つけ髭. 상태: o.pockets=false 면 안감을 덮는다(겉만 보임).',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.wool;
      add(g, S(0.24, 0.03, 0.46, k, -0.16, 0.015, 0, { t: 0.003 }), S(0.24, 0.03, 0.46, k, 0.16, 0.015, 0, { t: 0.003 }), S(0.14, 0.024, 0.26, k, 0, 0.012, -0.08, { t: 0.003 }));
      [-1, 1].forEach((s) => { const tail = S(0.14, 0.02, 0.2, k, s * 0.2, 0.01, 0.28, { ry: s * 0.25, t: 0.002 }); g.add(tail); const lap = S(0.05, 0.034, 0.22, 0x1a191b, s * 0.06, 0.017, -0.12, { ry: -s * 0.3, t: 0.002 }); g.add(lap); });
      if (o.pockets !== false) {
        [-1, 1].forEach((s) => { g.add(S(0.2, 0.004, 0.4, 0x8a8a8e, s * 0.15, 0.031, 0.01, { edges: false, t: 0.001 })); for (let i = 0; i < 4; i++) { g.add(S(0.075, 0.006, 0.07, 0x6e6e74, s * (0.11 + (i % 2) * 0.08), 0.034, -0.14 + Math.floor(i / 2) * 0.11 + (i % 2) * 0.05, { t: 0.001 })); g.add(Q(0.065, 0.001, 0.003, 0x3a3a40, s * (0.11 + (i % 2) * 0.08), 0.0375, -0.17 + Math.floor(i / 2) * 0.11 + (i % 2) * 0.05)); } });
      }
      const gl = glasses(); gl.position.set(0.22, 0.034, 0.18); gl.rotation.y = 0.4; g.add(gl);
      const mu = mustache(); mu.position.set(-0.2, 0.036, 0.2); g.add(mu);
      return g;
    },
  });

  R('oribaka', {
    name: '유행 서류 가방과 레인코트·사냥모', room: '2 神楽坂下 旅館 앞(투숙 방)', kind: 'hand', size: [0.42, 0.093, 0.32],
    desc: '원작 上: 신사는 「流行の折鞄」 안에 「それ丈けを入れて来たレーンコートとハンチング」를 넣어 왔다가, 지폐 일부와 바꿔 넣고 モーニング 위에 レーンコート를 걸치고 中折 대신 ハンチング을 쓰고 다른 출구로 나갔다. 검은 소가죽 서류가방(놋쇠 잠금쇠)에 접은 베이지 비옷과 회색 사냥모. 상태: o.open 이면 가방을 펼쳐 내용물이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), l = C.leatherK;
      if (!o.open) {
        add(g, S(0.42, 0.07, 0.29, l, 0, 0.035, 0, { t: 0.003 }), S(0.42, 0.02, 0.12, 0x2a2420, 0, 0.08, 0.085, { t: 0.002 }), S(0.05, 0.016, 0.03, C.brass, 0, 0.085, 0.14), S(0.14, 0.012, 0.03, l, 0, 0.073, -0.15, { t: 0.002 }));
        return g;
      }
      add(g, S(0.42, 0.04, 0.29, l, 0, 0.02, 0, { t: 0.003 }), S(0.42, 0.012, 0.25, 0x2a2420, 0, 0.006, -0.27, { t: 0.002 }));
      add(g, S(0.36, 0.04, 0.24, 0xb8a47e, 0, 0.06, 0.01, { t: 0.003 }), S(0.34, 0.01, 0.02, 0x8a7a5a, 0, 0.081, -0.06, { t: 0.001 }));
      const cap = new THREE.Group(); const c1 = ball(0.1, 0x6a6660, 0, 0, 0, { t: 0.002 }); c1.scale.set(1, 0.28, 1.1); cap.add(c1); cap.add(S(0.16, 0.008, 0.06, 0x5a5650, 0, -0.01, 0.12, { rx: 0.15, t: 0.0015 }));
      cap.position.set(0.05, 0.088, 0.02); g.add(cap);
      return g;
    },
  });

  R('figaro-case', {
    name: '은 궐련갑과 FIGARO', room: '2 神楽坂下 旅館 앞(투숙 방)', kind: 'hand', size: [0.19, 0.023, 0.075],
    desc: '원작 上: 신사는 「シガレット・ケースから、高価な埃及煙草を取出して」 卓上 燐寸로 불을 붙인다. 펼친 은 담뱃갑(덩굴 새김, 고무끈)에 납작한 이집트 궐련 일곱 개비와 성냥갑. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), s = C.silver;
      [-0.045, 0.045].forEach((x, i) => { add(g, S(0.085, 0.006, 0.075, s, x, 0.003, 0, { t: 0.0012 }), flat(0.08, 0.07, TX('case-' + i, 128, 112, (c, w, h) => { c.fillStyle = '#c3c4c2'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(60,60,60,.45)'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(w / 2, h / 2, 10 + k * 9, k, k + 3.6); c.stroke(); } }), x, 0.0062, 0)); });
      for (let i = 0; i < 7; i++) { const z = -0.027 + i * 0.009; g.add(M(new THREE.CylinderGeometry(0.0045, 0.0045, 0.072, 14), 0xefe9dc, -0.045, 0.0092, z, { rz: HP, s: [0.68, 1, 1], t: 0.0003 })); g.add(M(new THREE.CylinderGeometry(0.0046, 0.0046, 0.008, 14), C.gold, -0.045 + 0.032, 0.0092, z, { rz: HP, s: [0.68, 1, 1], ink: false })); }
      [0, 1].forEach((i) => g.add(Q(0.08, 0.003, 0.004, 0x3a3a3a, -0.045, 0.014, -0.02 + i * 0.04)));
      const mb = matchBox({ open: true }); mb.position.set(0.05, 0.0065, 0.0); mb.rotation.y = 0.2; g.add(mb);
      return g;
    },
  });

  R('denchu-gaitou', {
    name: '나무 전봇대와 갓 가로등', room: '2 神楽坂下 旅館 앞 / 7 縁日 밤거리', kind: 'floor', size: [1.1, 6.0, 0.78],
    desc: '다이쇼기 도쿄 큰길·골목의 삼나무 전봇대: 콜타르 칠한 밑동, 腕木 둘에 사기 碍子와 전선 고정, 높이 4.2m에 법랑 갓 가로등(裸電球), 번호판. 원작은 비오는 날 전등 언급이 없어 고증 추정. 상태: o.lit 이면 가로등이 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.11, 0.13, 1.2, 0x2a2420, 0, 0.6, 0, { seg: 12 }), Y(0.09, 0.11, 4.8, C.sugiOld, 0, 3.6, 0, { seg: 12 }));
      [5.3, 5.75].forEach((y, j) => { g.add(B(1.1, 0.08, 0.1, C.sugiD, 0, y, 0, { t: 0.006 })); [-0.48, -0.2, 0.2, 0.48].forEach((x) => g.add(lathe([[0.02, 0], [0.035, 0.03], [0.03, 0.06], [0.02, 0.075], [0, 0.08]], C.porcelain, x, y + 0.04, 0, { t: 0.002, seg: 10 }))); });
      add(g, S(0.12, 0.18, 0.01, C.enamel, 0, 1.7, 0.1), rod([0, 4.4, 0.09], [0, 4.55, 0.5], 0.015, C.iron), Y(0.004, 0.004, 0.12, C.iron, 0, 4.36, 0.5));
      g.add(lathe([[0.02, 0.06], [0.07, 0.045], [0.14, 0.012], [0.15, 0]], C.enamel, 0, 4.22, 0.5, { seg: 20, t: 0.003, mat: T.mat(0x3d4a3e) }));
      g.add(o.lit ? T.glow(0xffe2a0, 0.05, 0.07, 0.05, 0, 4.2, 0.5) : ball(0.03, 0xd9d4c4, 0, 4.2, 0.5));
      return g;
    },
  });

  // ======================================================================
  // 3. 場末の下駄屋 1층(가게와 茶の間, 梯子段) — 中
  // ======================================================================
  function glassDoorPanel(w, h, o = {}) {      // 가게 유리 미닫이 한 짝: 腰板 + 유리 4칸
    const g = new THREE.Group(), f = o.frame || C.sugiOld, d = 0.03, koshi = o.koshi || 0.36;
    add(g, B(0.04, h, d, f, -w / 2 + 0.02, h / 2, 0, { t: 0.004 }), B(0.04, h, d, f, w / 2 - 0.02, h / 2, 0, { t: 0.004 }), B(w, 0.045, d, f, 0, h - 0.0225, 0, { t: 0.004 }), B(w, koshi, d * 0.7, 0x6e5238, 0, koshi / 2, 0, { t: 0.004 }), B(w, 0.035, d, f, 0, koshi + 0.0175, 0, { t: 0.004 }));
    const y0 = koshi + 0.035, ih = h - 0.045 - y0, n = o.panes || 3;
    for (let i = 1; i < n; i++) g.add(B(w - 0.08, 0.02, d * 0.7, f, 0, y0 + (ih / n) * i, 0, { t: 0.003 }));
    g.add(glass(w - 0.08, ih, 0.004, 0, y0 + ih / 2, 0));
    return g;
  }
  R('getaya-omote', {
    name: '게다 가게 앞 유리 미닫이(너비 두 칸)', room: '3 下駄屋 1층 가게', kind: 'wall', size: [3.64, 2.6, 0.13],
    desc: '원작 上 「場末の貧弱な下駄屋」. 다이쇼기 서민 상점의 길 쪽 전면: 2間 폭에 유리 미닫이 네 짝(腰板·유리 3칸), 위에 格子 欄間, 기둥과 小壁. 유리 너머 場末의 낮 거리. 안쪽에서 본 모습이며 간판은 바깥에 있어 보이지 않는다. 고증 추정. 상태: o.open 이면 가운데 두 짝을 연다, o.night 면 바깥이 어둡다(덧문 대신 유리만).',
    build: (o = {}) => {
      const g = new THREE.Group(), w = C.sugiD;
      g.add(bsheet(3.44, 2.3, { map: outsideTex(o.night ? 'street-night' : 'street-day') }, 0, 1.15, 0.004));
      add(g, L(0.12, 2.6, 0.13, w, -1.76, 1.3, 0.065), L(0.12, 2.6, 0.13, w, 1.76, 1.3, 0.065), L(3.4, 0.04, 0.13, C.sugiOld, 0, 0.02, 0.065), L(3.4, 0.08, 0.13, w, 0, 1.86, 0.065), L(3.4, 0.06, 0.13, w, 0, 2.3, 0.065), L(3.4, 0.27, 0.04, C.tsuchi, 0, 2.465, 0.02));
      for (let i = 1; i < 34; i++) g.add(S(0.018, 0.4, 0.03, C.sugiOld, -1.7 + i * 0.1, 2.08, 0.08, { edges: false }));
      const pw = 0.87;
      [0, 1, 2, 3].forEach((i) => {
        let x = -1.7 + pw / 2 + i * ((3.4 - pw) / 3);
        if (o.open && i === 1) x -= 0.84; if (o.open && i === 2) x += 0.84;
        const p = glassDoorPanel(pw, 1.8); p.position.set(x, 0.04, i % 2 ? 0.11 : 0.07); g.add(p);
      });
      return g;
    },
  });

  function getaOne(o = {}) {            // 下駄 한 짝(桐 台 + 이 둘 + 鼻緒)
    const g = new THREE.Group(), L2 = o.len || 0.215, W = o.w || 0.09, wood = o.wood || C.kiri;
    add(g, B(W, 0.022, L2, wood, 0, (o.teeth === false ? 0.011 : 0.051), 0, { t: 0.002, edges: false }));
    if (o.teeth !== false) [-1, 1].forEach((s) => g.add(B(W * 0.95, 0.04, 0.016, o.toothC || C.kiriOld, 0, 0.02, s * L2 * 0.3, { t: 0.0015, edges: false })));
    if (o.hanao) {
      const y = (o.teeth === false ? 0.022 : 0.062), c = new THREE.CatmullRomCurve3([[-W * 0.42, y, L2 * 0.08], [-W * 0.3, y + 0.025, -L2 * 0.12], [0, y + 0.012, -L2 * 0.36], [W * 0.3, y + 0.025, -L2 * 0.12], [W * 0.42, y, L2 * 0.08]].map((p) => new THREE.Vector3(p[0], p[1], p[2])));
      g.add(M(new THREE.TubeGeometry(c, 16, 0.0055, 6), o.hanao, 0, 0, 0, { t: 0.0012 }));
      g.add(ball(0.006, o.hanao, 0, y + 0.004, -L2 * 0.36, { ink: false }));
    }
    return g;
  }
  R('kiri-geta', {
    name: '오동나무 낮은 굽 게다 한 켤레', room: '3 下駄屋 1층 가게', kind: 'hand', size: [0.22, 0.09, 0.22],
    desc: '下駄屋의 물건. 오동나무 台(길이 21.5cm)에 이가 둘 달린 日和下駄, 검은 우단 鼻緒. 원작은 가게의 업종만 적음 — 고증 추정. 상태: o.hanao 로 鼻緒 색(기본 검정).',
    build: (o = {}) => {
      const g = new THREE.Group();
      [-0.055, 0.055].forEach((x, i) => { const s = getaOne({ hanao: o.hanao || 0x1e1a1a }); s.position.set(x, 0, i ? 0.004 : -0.004); s.rotation.y = i ? -0.06 : 0.06; g.add(s); });
      return g;
    },
  });

  R('geta-dana', {
    name: '게다 진열 계단대', room: '3 下駄屋 1층 가게', kind: 'floor', size: [1.8, 1.1, 0.72],
    desc: '土間 쪽 벽에 기대 둔 4단 계단식 진열대. 아래 두 단은 鼻緒를 아직 끼우지 않은 白木 台, 위 두 단은 鼻緒를 끼운 日和下駄·駒下駄. 다이쇼기 場末 下駄屋의 흔한 진열(고증 추정). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = C.sugiOld;
      [-0.88, 0.88].forEach((x) => g.add(B(0.04, 1.1, 0.72, w, x, 0.55, 0)));
      g.add(B(1.8, 1.0, 0.02, C.sugiD, 0, 0.6, -0.35));
      const cols = [0x1e1a1a, 0x8a2e2a, 0x2a3348, 0x6a4a2a, 0x4a5a3a, 0x7a2a4a];
      for (let t = 0; t < 4; t++) {
        const y = 0.22 + t * 0.26, z = 0.24 - t * 0.17;
        add(g, B(1.72, 0.025, 0.2, w, 0, y, z), B(1.72, y - 0.012, 0.02, C.sugiD, 0, (y - 0.012) / 2, z + 0.09));
        for (let i = 0; i < 6; i++) [-1, 1].forEach((s) => {
          const ge = getaOne({ teeth: t > 0, hanao: t >= 2 ? cols[(i + t) % cols.length] : null, wood: t === 0 ? 0xe0cfa8 : C.kiri, len: t === 3 ? 0.2 : 0.215 });
          ge.position.set(-0.72 + i * 0.29 + s * 0.05, y + 0.0125, z); g.add(ge);
        });
      }
      return g;
    },
  });

  R('hanao-dai', {
    name: '게다 끈 끼우는 일감 상자', room: '3 下駄屋 1층 가게', kind: 'floor', size: [0.58, 0.65, 0.34],
    desc: '板の間 가장자리에서 お上さん이 손님 발에 맞춰 鼻緒를 끼우는(すげる) 자리. 서랍 둘 달린 낮은 일감 상자, 위에 송곳·작은 칼·나무망치와 白木 台, 뒤 막대 걸이에 색색의 우단 鼻緒 다발. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = C.keyaki;
      add(g, B(0.5, 0.2, 0.3, w, 0, 0.1, 0), S(0.22, 0.07, 0.01, 0x6a3f22, -0.12, 0.1, 0.155), S(0.22, 0.07, 0.01, 0x6a3f22, 0.12, 0.1, 0.155), ball(0.007, C.brass, -0.12, 0.1, 0.162), ball(0.007, C.brass, 0.12, 0.1, 0.162));
      add(g, B(0.02, 0.45, 0.02, w, -0.28, 0.43, -0.16), B(0.02, 0.45, 0.02, w, 0.28, 0.43, -0.16), Y(0.008, 0.008, 0.58, w, 0, 0.64, -0.16, { rz: HP }));
      [0x1e1a1a, 0x8a2e2a, 0x2a3348, 0x7a2a4a, 0x6a4a2a, 0xb8a070].forEach((c, i) => { const x = -0.24 + i * 0.095; for (let k = 0; k < 3; k++) g.add(rod([x - 0.012 + k * 0.012, 0.64, -0.16], [x - 0.02 + k * 0.016, 0.42, -0.15 + k * 0.005], 0.004, c, { t: 0.0012 })); });
      const ge = getaOne({ wood: 0xe0cfa8 }); ge.position.set(0.1, 0.2, 0.02); ge.rotation.y = 0.4; g.add(ge);
      add(g, rod([-0.18, 0.205, 0.06], [-0.05, 0.205, 0.09], 0.004, C.iron), Y(0.01, 0.01, 0.06, w, -0.19, 0.205, 0.06, { rz: HP, ry: -0.2 }), S(0.1, 0.006, 0.015, C.nickel, -0.1, 0.203, -0.03, { ry: 0.3 }));
      add(g, Y(0.025, 0.025, 0.07, 0x8a6a48, -0.15, 0.215, -0.06, { rz: HP }), Y(0.008, 0.008, 0.14, 0x8a6a48, -0.15, 0.215, 0.0, { rx: HP }));
      return at(g, 0.1, 0.25, 0.02);
    },
  });

  function dialTex(h, m) {
    return TX(`dial-${h}-${m}`, 192, 192, (x) => {
      x.fillStyle = '#ece4cc'; x.beginPath(); x.arc(96, 96, 94, 0, 7); x.fill();
      x.strokeStyle = '#2a2420'; x.lineWidth = 2; x.beginPath(); x.arc(96, 96, 80, 0, 7); x.stroke(); x.beginPath(); x.arc(96, 96, 64, 0, 7); x.stroke();
      const R12 = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      x.fillStyle = '#1d1a17'; x.font = 'bold 15px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      R12.forEach((t, i) => { const a = (i / 12) * PI * 2 - HP; x.save(); x.translate(96 + Math.cos(a) * 72, 96 + Math.sin(a) * 72); x.rotate(a + HP); x.fillText(t, 0, 0); x.restore(); });
      for (let i = 0; i < 60; i++) { const a = (i / 60) * PI * 2; x.fillRect(96 + Math.cos(a) * 80 - 1, 96 + Math.sin(a) * 80 - 1, 2, 2); }
      [[-28, 32], [28, 32]].forEach(([dx, dy]) => { x.fillStyle = '#8a7a5a'; x.beginPath(); x.arc(96 + dx, 96 + dy, 6, 0, 7); x.fill(); x.fillStyle = '#111'; x.fillRect(96 + dx - 2, 96 + dy - 2, 4, 4); });
      x.font = `11px ${MIN}`; x.fillStyle = '#5a4a3a'; x.fillText('세이코샤형', 96, 56);
      const hand = (ang, len, wd) => { x.save(); x.translate(96, 96); x.rotate(ang); x.fillStyle = '#111'; x.beginPath(); x.moveTo(-wd, 8); x.lineTo(0, -len); x.lineTo(wd, 8); x.fill(); x.restore(); };
      hand((((h % 12) + m / 60) / 12) * PI * 2, 40, 4); hand((m / 60) * PI * 2, 60, 3);
      x.beginPath(); x.arc(96, 96, 5, 0, 7); x.fill();
    });
  }
  R('hashira-dokei', {
    name: '아래층 기둥시계', room: '3 下駄屋 1층 茶の間', kind: 'wall', size: [0.34, 0.74, 0.13],
    desc: '원작 中 「階下の時計が九時を打つ」 — 松村가 10엔을 청하는 신호가 되는 시계. 다이쇼기 서민 집 기둥에 거는 태엽 괘종시계: 느티 상자, 로마 숫자판, 아래 유리창 너머 놋쇠 추. 문자판의 「精工舎型」은 형태를 뜻하는 고증 추정 표기. 판 중심 높이 1.95m. 상태: o.time=[시,분] (기본 [9,0]), o.swing 추 각도(라디안).',
    build: (o = {}) => {
      const g = new THREE.Group(), k = 0x5a3420, [h, m] = o.time || [9, 0], cy = 1.95;
      add(g, B(0.3, 0.62, 0.1, k, 0, cy - 0.12, 0.05), B(0.34, 0.06, 0.13, 0x4a2a18, 0, cy + 0.215, 0.065), B(0.24, 0.05, 0.11, 0x4a2a18, 0, cy + 0.27, 0.055), B(0.34, 0.04, 0.12, 0x4a2a18, 0, cy - 0.43, 0.06));
      add(g, Y(0.115, 0.115, 0.02, 0x4a2a18, 0, cy + 0.05, 0.105, { rx: HP, seg: 28 }), M(new THREE.CircleGeometry(0.1, 28), new THREE.MeshToonMaterial({ map: dialTex(h, m) }), 0, cy + 0.05, 0.116, { ink: false }));
      g.add(M(new THREE.CircleGeometry(0.1, 28), GLASS, 0, cy + 0.05, 0.12, { ink: false }));
      add(g, B(0.22, 0.28, 0.01, 0x2a1a10, 0, cy - 0.24, 0.101, { ink: false }), glass(0.2, 0.26, 0.004, 0, cy - 0.24, 0.108));
      const pend = grp(Y(0.003, 0.003, 0.2, C.brassD, 0, -0.1, 0, { t: 0.001 }), Y(0.035, 0.035, 0.008, C.brass, 0, -0.21, 0, { rx: HP, seg: 20, t: 0.002 }));
      pend.position.set(0, cy - 0.11, 0.104); pend.rotation.z = o.swing || 0.12; g.add(pend);
      return g;
    },
  });

  R('hashigo-dan', {
    name: '가파른 사다리 계단', room: '3 下駄屋 1층 茶の間', kind: 'floor', size: [0.83, 2.81, 1.66],
    desc: '원작 中 「ギシギシいう梯子段」 — 2층 6畳로 오르는 유일한 길. 발소리가 2층에서 다 들린다(松村가 私의 발소리에 2전 동화를 숨긴다). 폭 2尺5寸(0.75m), 높이 2.75m를 12단으로 오르는 60° 남짓의 판 계단, 챌판 없는 디딤판과 닳은 옆판. 앞(+z)이 아랫단. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = C.sugiOld, H = 2.75, run = 1.6, n = 12;
      [-1, 1].forEach((s) => g.add(plank([s * 0.395, 0.08, run / 2 - 0.02], [s * 0.395, H + 0.0, -run / 2 + 0.03], 0.04, 0.22, C.sugiD)));
      for (let i = 1; i < n; i++) {
        const y = (H / n) * i, z = run / 2 - (run / n) * i;
        add(g, B(0.75, 0.03, 0.2, i % 3 ? w : 0x9a7a58, 0, y - 0.015, z, { t: 0.004 }), Q(0.5, 0.002, 0.06, 0x6a5038, 0, y + 0.0005, z + 0.04));
      }
      return g;
    },
  });

  R('chanoma-nagahibachi', {
    name: '안방 긴 화로', room: '3 下駄屋 1층 茶の間', kind: 'floor', size: [0.8, 0.5, 0.46],
    desc: '아래층 お上さん의 자리. 느티 長火鉢에 재 칸·五徳 위 무쇠 鉄瓶·火箸, 오른쪽 猫板과 서랍 둘. 원작에 묘사 없음 — 고증 추정. 상태: o.lit 이면 숯불이 붉다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = C.keyaki;
      add(g, B(0.8, 0.03, 0.45, 0x4a2c1a, 0, 0.015, 0), B(0.78, 0.24, 0.025, k, 0, 0.15, 0.21), B(0.78, 0.24, 0.025, k, 0, 0.15, -0.21), B(0.025, 0.24, 0.4, k, -0.38, 0.15, 0), B(0.025, 0.24, 0.4, k, 0.38, 0.15, 0));
      add(g, B(0.8, 0.03, 0.05, k, 0, 0.285, 0.2), B(0.8, 0.03, 0.05, k, 0, 0.285, -0.2), B(0.05, 0.03, 0.35, k, -0.375, 0.285, 0), B(0.25, 0.03, 0.35, k, 0.275, 0.285, 0));
      add(g, B(0.02, 0.22, 0.35, k, 0.14, 0.14, 0), S(0.48, 0.02, 0.35, C.ash, -0.12, 0.25, 0, { edges: false }));
      g.add(tor(0.065, 0.005, C.iron, -0.12, 0.28, 0, { rx: HP }));
      g.add(lathe([[0.04, 0], [0.08, 0.02], [0.09, 0.06], [0.075, 0.1], [0.04, 0.12], [0, 0.12]], 0x2a2724, -0.12, 0.285, 0, { seg: 18 }));
      add(g, tor(0.065, 0.005, 0x2a2724, -0.12, 0.42, 0, { arc: PI }), rod([-0.04, 0.35, 0], [0.0, 0.38, 0], 0.008, 0x2a2724, { r2: 0.005 }));
      add(g, rod([0.03, 0.25, -0.1], [0.07, 0.5, -0.14], 0.004, C.nickel), rod([0.045, 0.25, -0.11], [0.085, 0.5, -0.13], 0.004, C.nickel));
      [[-0.22, 0.1], [-0.25, -0.05], [-0.04, -0.09]].forEach(([x, z], i) => g.add(o.lit ? T.glow(i % 2 ? 0xd2542a : 0xe8702e, 0.045, 0.025, 0.035, x, 0.265, z) : S(0.045, 0.025, 0.035, C.char, x, 0.265, z)));
      [0.19, 0.09].forEach((y) => { g.add(S(0.22, 0.075, 0.01, 0x5a2a1e, 0.275, y, 0.225)); g.add(tor(0.01, 0.0025, C.brass, 0.275, y - 0.01, 0.232, { arc: PI, rz: PI })); });
      return at(g, 0.275, 0.31, 0);
    },
  });

  // ======================================================================
  // 4·6·9. 下駄屋 2층 6畳(私와 松村의 셋방) — 上·中·下
  // ======================================================================
  function tatamiTex(k, o = {}) {
    return TX('tatami-' + k, 256, 128, (x, w, h) => {
      x.fillStyle = o.base || '#b5a06a'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < w; i += 3) { x.fillStyle = i % 6 ? 'rgba(90,76,40,.14)' : 'rgba(255,248,215,.08)'; x.fillRect(i, 0, 1.5, h); }
      x.fillStyle = 'rgba(110,90,50,.1)'; [0.25, 0.5, 0.75].forEach((f) => x.fillRect(0, h * f, w, 1));
      const r = rng(o.seed || 5);
      for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(80,60,30,${0.05 + r() * 0.08})`; x.beginPath(); x.ellipse(r() * w, r() * h, 10 + r() * 40, 6 + r() * 18, r(), 0, 7); x.fill(); }
      if (o.burn) { x.fillStyle = 'rgba(40,24,12,.8)'; x.beginPath(); x.ellipse(170, 60, 6, 3, 0.3, 0, 7); x.fill(); x.fillStyle = 'rgba(60,36,16,.45)'; x.beginPath(); x.ellipse(170, 60, 11, 6, 0.3, 0, 7); x.fill(); }
      if (o.fray) { x.strokeStyle = 'rgba(230,220,180,.5)'; x.lineWidth = 1; for (let i = 0; i < 30; i++) { const px = 20 + r() * 80; x.beginPath(); x.moveTo(px, h); x.lineTo(px + (r() - 0.5) * 6, h - 4 - r() * 8); x.stroke(); } }
    });
  }
  R('tatami-6jo', {
    name: '낡은 다다미 6장', room: '4·6·9 下駄屋 2층 6畳', kind: 'floor', size: [3.52, 0.052, 2.64],
    desc: '원작 上 「場末の貧弱な下駄屋の二階の、ただ一間しかない六畳」. 江戸間 다다미(1.76×0.88m) 6장을 네 귀가 한 점에 모이지 않게 깐 六畳(3.52×2.64m). 누렇게 바래고 얼룩진 겉, 닳아 실이 풀린 검은 畳縁, 담뱃불 탄 자국 하나. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [[-0.88, -0.88, 1, 'a', {}], [0.88, -0.88, 1, 'b', { seed: 8 }], [-1.32, 0.44, 0, 'c', { seed: 11, fray: true }], [0, 0, 1, 'd', { seed: 14, burn: true }], [0, 0.88, 1, 'e', { seed: 17 }], [1.32, 0.44, 0, 'f', { seed: 21, fray: true }]].forEach(([cx, cz, horiz, k, op]) => {
        const w = horiz ? 1.76 : 0.88, d = horiz ? 0.88 : 1.76;
        add(g, B(w - 0.004, 0.05, d - 0.004, C.tatami, cx, 0.025, cz, { t: 0.003, edges: false }), flat(1.75, 0.87, tatamiTex(k, op), cx, 0.0505, cz, horiz ? {} : { rz: HP }));
        if (horiz) [-1, 1].forEach((s) => g.add(S(1.76, 0.052, 0.03, C.heri, cx, 0.026, cz + s * 0.425, { t: 0.001, edges: false })));
        else [-1, 1].forEach((s) => g.add(S(0.03, 0.052, 1.76, C.heri, cx + s * 0.425, 0.026, cz, { t: 0.001, edges: false })));
      });
      return g;
    },
  });

  function worn6Tex(k, seed, o = {}) {     // 찢어지고 신문지로 기운 襖 종이
    return TX('fusuma6-' + k, 128, 256, (x, w, h) => {
      agePaper(x, w, h, '#cdbf9c', seed, 9, '100,80,40');
      x.strokeStyle = 'rgba(150,130,90,.35)'; x.lineWidth = 2;
      for (let j = 0; j < 8; j++) for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(22 + i * 42 + (j % 2) * 21, 18 + j * 32, 9, 0, 7); x.stroke(); }
      const r = rng(seed + 3);
      for (let p = 0; p < (o.patches || 2); p++) {
        const px = 10 + r() * 70, py = 40 + r() * 170, pw = 30 + r() * 26, ph = 24 + r() * 30;
        x.fillStyle = '#d2cab4'; x.fillRect(px, py, pw, ph);
        for (let cx = px + pw - 4; cx > px + 2; cx -= 4) scribble(x, cx, py + 3, ph - 6, Math.floor(r() * 1e5), 'rgba(40,36,30,.5)');
        x.strokeStyle = 'rgba(80,70,50,.5)'; x.lineWidth = 1; x.strokeRect(px, py, pw, ph);
      }
      if (o.hole) { x.fillStyle = '#2a2420'; x.beginPath(); x.moveTo(70, 200); x.lineTo(86, 194); x.lineTo(92, 210); x.lineTo(78, 220); x.lineTo(66, 212); x.fill(); }
      x.fillStyle = 'rgba(90,60,30,.18)'; x.fillRect(0, 225, w, 31);
    });
  }
  function fusumaPanel(w, h, tex, o = {}) {
    const g = new THREE.Group(), d = 0.025;
    add(g, B(w - 0.04, h - 0.04, d * 0.8, C.fusuma, 0, h / 2, 0, { t: 0.004 }), vsheet(w - 0.04, h - 0.04, tex, 0, h / 2, d * 0.41));
    add(g, B(0.02, h, d, C.urushi, -w / 2 + 0.01, h / 2, 0), B(0.02, h, d, C.urushi, w / 2 - 0.01, h / 2, 0), B(w, 0.02, d, C.urushi, 0, h - 0.01, 0), B(w, 0.02, d, C.urushi, 0, 0.01, 0));
    const hx = o.pull === 'left' ? -w / 2 + 0.08 : w / 2 - 0.08;
    add(g, Y(0.025, 0.025, 0.006, C.brassD, hx, 0.78, d / 2, { rx: HP, seg: 14, t: 0.002 }), M(new THREE.CircleGeometry(0.016, 14), DARK, hx, 0.78, d / 2 + 0.0035, { ink: false }));
    return g;
  }
  function futonFolded(w, d, n, cols) {   // 개어 쌓은 煎餅布団
    const g = new THREE.Group();
    for (let i = 0; i < n; i++) {
      const c = cols[i % cols.length], y = 0.04 + i * 0.075;
      add(g, B(w, 0.07, d, c, 0, y, 0, { t: 0.004, edges: false }), Y(0.035, 0.035, d, c, w / 2, y, 0, { rx: HP, seg: 10, t: 0.003 }));
    }
    return g;
  }
  R('oshiire-6jo', {
    name: '여섯 장 방의 벽장(한 칸)', room: '4·6·9 下駄屋 2층 6畳', kind: 'wall', size: [1.82, 2.27, 0.92],
    desc: '셋방 북쪽 1間 벽장. 찢어진 곳을 헌 신문지로 기운 襖 두 짝, 中段(0.8m) 위에 낮에 개어 넣은 얇은 煎餅布団과 括り枕, 아래에 柳行李와 헌 신문 더미. 원작 中: 겨울 夜具는 질에 잡혀 벽장이 휑하다. 벽 안으로 들어간 공간을 방 쪽으로 내밀어 만들었다(앞면 z=0.9가 방 벽선). 고증 추정. 상태: o.open 이면 왼쪽 襖가 열린다, o.futon=false 면 이불을 꺼냈다(밤·아침). o.h 천장 높이(기본 2.27).',
    build: (o = {}) => {
      const g = new THREE.Group(), H = o.h || 2.27, D = 0.9, W = 1.82, w = C.sugiL, yk = 1.76;
      add(g, B(W, yk, 0.02, w, 0, yk / 2, 0.01), B(0.02, yk, D - 0.1, w, -W / 2 + 0.01, yk / 2, (D - 0.1) / 2), B(0.02, yk, D - 0.1, w, W / 2 - 0.01, yk / 2, (D - 0.1) / 2), B(W - 0.04, 0.02, D - 0.1, w, 0, 0.01, (D - 0.1) / 2), B(W - 0.04, 0.02, D - 0.1, w, 0, yk - 0.01, (D - 0.1) / 2));
      add(g, B(W - 0.04, 0.03, D - 0.12, C.sugi, 0, 0.8, (D - 0.12) / 2), B(W - 0.04, 0.05, 0.02, C.sugi, 0, 0.79, D - 0.13));
      if (o.futon !== false) { const f = futonFolded(0.95, 0.62, 3, [0x6a5a48, 0xd8cfbc, 0x4a4a58]); f.position.set(-0.35, 0.815, 0.38); g.add(f); g.add(Y(0.06, 0.06, 0.38, 0xe0d8c4, 0.45, 0.875, 0.3, { rz: HP, t: 0.003 })); }
      add(g, B(0.66, 0.26, 0.44, 0xa88a5a, -0.45, 0.15, 0.32, { t: 0.005 }), B(0.68, 0.06, 0.46, 0x9a7c4c, -0.45, 0.3, 0.32, { t: 0.004 }));
      for (let i = 0; i < 4; i++) g.add(B(0.4, 0.03, 0.3, C.news, 0.45 + (i % 2) * 0.02, 0.035 + i * 0.03, 0.32, { t: 0.002, edges: false, ry: (i - 1.5) * 0.08 }));
      g.add(B(W, 0.045, 0.105, C.hinoki, 0, yk + 0.0225, D - 0.05));
      g.add(B(W, 0.012, 0.105, C.hinoki, 0, 0.006, D - 0.05));
      [0, 1].forEach((i) => { let x = -W / 4 + i * (W / 2); if (o.open && i === 0) x += W / 2 - 0.02; const p = fusumaPanel(W / 2 + 0.01, yk - 0.012, worn6Tex('o' + i, 40 + i * 7, { patches: 2 + i, hole: i === 1 }), { pull: i ? 'left' : 'right' }); p.position.set(x, 0.012, D - 0.08 + (i ? 0.035 : 0)); g.add(p); });
      g.add(B(W, H - yk - 0.045, 0.04, C.tsuchi, 0, yk + 0.045 + (H - yk - 0.045) / 2, D - 0.02, { t: 0.006 }));
      return at(g, 0.45, 0.13, 0.32);
    },
  });

  R('nikai-mado', {
    name: '2층 길 쪽 허리창(유리 미닫이·난간)', room: '4·6·9 下駄屋 2층 6畳', kind: 'wall', size: [1.92, 1.42, 0.15],
    desc: '셋방의 길 쪽 창 1間(원작에는 창 구조 묘사가 없다): 창턱 0.6m, 유리 미닫이 두 짝(4칸), 바깥에 나무 手すり. 저녁엔 이 창으로 豆腐屋のラッパ, 縁日 인파, 支那蕎麦屋のチャルメラ가 들려온다(中). 고증 추정. 상태: o.open 이면 한 짝을 연다, o.night 면 바깥이 밤.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.82, sill = 0.6, yk = 1.76, w = C.sugiOld;
      g.add(bsheet(W - 0.1, yk - sill, { map: outsideTex(o.night ? 'street-night' : 'street-day') }, 0, (sill + yk) / 2, 0.004));
      add(g, B(W - 0.1, 0.03, 0.03, w, 0, sill + 0.36, 0.02), B(W - 0.1, 0.03, 0.03, w, 0, sill + 0.06, 0.02));
      for (let i = 0; i < 13; i++) g.add(S(0.02, 0.3, 0.02, w, -W / 2 + 0.1 + i * 0.135, sill + 0.21, 0.02, { edges: false }));
      add(g, L(0.1, 1.42, 0.12, C.sugiD, -W / 2, sill - 0.05 + 0.71, 0.06), L(0.1, 1.42, 0.12, C.sugiD, W / 2, sill - 0.05 + 0.71, 0.06));
      add(g, B(W - 0.1, 0.05, 0.15, C.hinoki, 0, sill - 0.025, 0.075), B(W - 0.1, 0.045, 0.11, C.hinoki, 0, yk + 0.0225, 0.055), B(W, 0.1, 0.035, C.sugi, 0, yk + 0.12, 0.13));
      const pw = (W - 0.1) / 2 + 0.015;
      [0, 1].forEach((i) => { let x = -(W - 0.1) / 4 + i * ((W - 0.1) / 2); if (o.open && i === 1) x -= (W - 0.1) / 2 - 0.02; const p = glassDoorPanel(pw, yk - sill, { koshi: 0.12, panes: 4, frame: 0x9a7a52 }); p.position.set(x, sill, 0.045 + i * 0.04); g.add(p); });
      return g;
    },
  });

  R('kaidan-guchi', {
    name: '계단 구멍과 난간', room: '4·6·9 下駄屋 2층 6畳', kind: 'floor', size: [1.82, 0.8, 0.91],
    desc: '아래층에서 올라오는 梯子段의 2층 구멍. 북쪽 줄 동쪽 1間, 판자 테두리 안이 검게 뚫려 있고 방 쪽(남)에 나무 난간. 맨 윗단은 서쪽 끝에 닿아, 거기서 다다미로 올라선다. 원작 中: 松村는 발소리로 私의 귀가를 알고, 私가 「梯子段を上って来る間に」 옥중 통신을 착상한다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = C.sugiOld;
      add(g, B(1.82, 0.02, 0.07, w, 0, 0.01, -0.42), B(1.82, 0.02, 0.07, w, 0, 0.01, 0.42), B(0.12, 0.02, 0.77, w, 0.85, 0.01, 0), B(0.06, 0.02, 0.77, 0x9a7a58, -0.88, 0.01, 0));
      g.add(M(new THREE.PlaneGeometry(1.64, 0.77), DARK, -0.03, 0.004, 0, { rx: -HP, ink: false }));
      [-0.45, 0.85].forEach((x) => g.add(B(0.06, 0.8, 0.06, C.sugiD, x, 0.4, 0.42)));
      add(g, B(1.36, 0.045, 0.06, C.sugiD, 0.2, 0.78, 0.42), B(1.3, 0.03, 0.03, w, 0.2, 0.12, 0.42));
      for (let i = 1; i < 6; i++) g.add(S(0.02, 0.62, 0.02, w, -0.45 + i * 0.217, 0.44, 0.42, { edges: false }));
      return g;
    },
  });

  function ikkanTex(k, seed, worn) {    // 一閑張: 종이를 겹쳐 바르고 柿渋·漆를 먹인 겉, 닳아 종이가 드러남
    return TX('ikkan-' + k, 256, 128, (x, w, h) => {
      x.fillStyle = '#4a2c1e'; x.fillRect(0, 0, w, h);
      const r = rng(seed);
      for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '120,80,50' : '20,12,8'},${0.08 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 2 + r() * 10, 1); }
      for (let i = 0; i < (worn ? 9 : 4); i++) { x.fillStyle = `rgba(168,138,98,${0.4 + r() * 0.4})`; x.beginPath(); x.ellipse(r() * w, r() * h, 4 + r() * (worn ? 22 : 10), 2 + r() * 8, r() * 3, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(190,160,120,.5)'; x.lineWidth = 1;
      for (let i = 0; i < (worn ? 26 : 10); i++) { const px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 50, py + (r() - 0.5) * 12); x.stroke(); }
      if (worn) { x.fillStyle = 'rgba(30,18,10,.6)'; x.beginPath(); x.arc(70, 80, 9, 0, 7); x.fill(); x.strokeStyle = 'rgba(20,12,8,.9)'; x.lineWidth = 2; x.beginPath(); x.moveTo(150, 0); x.lineTo(162, 50); x.lineTo(158, 128); x.stroke(); }
    });
  }
  function ikkanDesk(o) {
    const g = new THREE.Group(), W = 0.84, D = 0.42, H = 0.33, k = C.ikkan, worn = o.worn;
    add(g, B(W, 0.028, D, k, 0, H - 0.014, 0, { t: 0.004 }), flat(W - 0.004, D - 0.004, ikkanTex(o.k, o.seed, worn), 0, H + 0.0002, 0));
    [-1, 1].forEach((s) => add(g, B(0.028, H - 0.028, D - 0.04, k, s * (W / 2 - 0.03), (H - 0.028) / 2, 0), B(0.05, 0.03, D, C.ikkanD, s * (W / 2 - 0.03), 0.015, 0)));
    g.add(B(W - 0.1, 0.06, 0.015, k, 0, H - 0.058, -D / 2 + 0.03));
    const dz = o.open ? 0.24 : 0;
    add(g, B(0.4, 0.06, D - 0.06, C.ikkanD, 0.15, H - 0.058, 0.0 + dz, { t: 0.003 }), B(0.4, 0.062, 0.012, k, 0.15, H - 0.058, D / 2 - 0.02 + dz, { t: 0.003 }), tor(0.012, 0.0025, C.iron, 0.15, H - 0.064, D / 2 - 0.012 + dz, { arc: PI, rz: PI }));
    if (worn) {     // 찢어져 들뜬 귀퉁이와 부러져 묶은 다리
      const flap = Q(0.08, 0.002, 0.06, C.ikkanP, -W / 2 + 0.05, H + 0.008, D / 2 - 0.04, { rx: 0.25 }); g.add(flap);
      add(g, Q(0.05, 0.003, 0.05, 0xb89a72, -W / 2 + 0.05, H + 0.0012, D / 2 - 0.035), tor(0.022, 0.003, 0xb8a070, -(W / 2 - 0.03), 0.12, 0.0, { rx: HP, t: 0.001 }));
    }
    return g;
  }
  R('tsukue-matsumura', {
    name: '마쓰무라의 옻칠 종이 책상', room: '4·6·9 下駄屋 2층 6畳', kind: 'floor', size: [0.84, 0.39, 0.42],
    desc: '원작 上 「一閑張りの破れ机を二つ並べて」. 종이를 겹쳐 바르고 柿渋·漆를 먹인 가벼운 座机(높이 33cm), 오른쪽에 抽斗. 私가 이 위에 2전 동화를 올려 두었다(中 「僕の机の上に二銭銅貨をのせて置いたのは君だろう」). 위에 잉크병·펜·노트. 松村는 2전 동화·점자표·해독 결과를 抽斗에 넣는다. 상태: o.open 이면 抽斗가 열려 접은 종이들이 보인다.',
    build: (o = {}) => {
      const g = ikkanDesk({ k: 'm', seed: 61, open: o.open });
      add(g, lathe([[0.025, 0], [0.028, 0.03], [0.012, 0.045], [0.01, 0.06], [0, 0.06]], 0x22303a, 0.3, 0.33, -0.12, { t: 0.002 }), sY(0.005, 0.005, 0.15, C.sumi, 0.22, 0.336, -0.04, { rz: HP, ry: 0.5 }));
      add(g, S(0.16, 0.025, 0.22, 0x5a2a22, -0.27, 0.3455, -0.08, { t: 0.002 }), S(0.15, 0.02, 0.21, 0x2a3a4a, -0.27, 0.368, -0.08, { t: 0.002, ry: 0.1 }));
      if (o.open) [0, 1, 2].forEach((i) => g.add(Q(0.16, 0.002, 0.12, C.washi, 0.15 + (i - 1) * 0.06, 0.25 + i * 0.002, 0.24, { ry: (i - 1) * 0.2 })));
      return at(g, 0.05, 0.335, 0.08);
    },
  });
  R('tsukue-watashi', {
    name: '친구의 옻칠 종이 책상(부서져 가는)', room: '4·6·9 下駄屋 2층 6畳', kind: 'floor', size: [0.84, 0.36, 0.42],
    desc: '원작 中 「傷だらけの、こわれかかった一閑張りの机」 — 목욕에서 돌아온 私가 털썩 앉는 책상. 긁힌 자국·담뱃불 자국·금 간 상판, 찢어져 들뜬 귀퉁이, 노끈으로 묶은 다리. 위에 講談本 두 권과 양철 재떨이. 상태: o.open 이면 抽斗가 열린다(게임: 正直堂 봉투가 들어 있다).',
    build: (o = {}) => {
      const g = ikkanDesk({ k: 'w', seed: 67, worn: true, open: o.open });
      add(g, S(0.09, 0.013, 0.125, 0x9a4a2a, -0.2, 0.3395, -0.06, { t: 0.0015, ry: 0.2 }), S(0.09, 0.013, 0.125, 0x6a3a2a, -0.19, 0.3525, -0.05, { t: 0.0015, ry: -0.1 }));
      add(g, Y(0.045, 0.04, 0.014, C.tin, 0.25, 0.341, -0.1, { seg: 16, t: 0.0015 }), Y(0.038, 0.038, 0.002, C.ash, 0.25, 0.348, -0.1, { seg: 16, ink: false }));
      return at(g, 0.05, 0.335, 0.08);
    },
  });

  R('kiri-hibachi', {
    name: '낡은 오동나무 둥근 화로', room: '4·6·9 下駄屋 2층 6畳', kind: 'floor', size: [0.36, 0.44, 0.36],
    desc: '가난한 셋방의 오동나무 통 丸火鉢(지름 36cm), 금 간 몸통과 구리 落とし, 재와 五徳·火箸. 원작 中: 봄이 되어 「羽織、下着、夜具、それから火鉢まで」 질에 잡혀 지금은 없다 — 질에 잡히기 전 겨울 모습과 빈자리를 함께 둔다. 상태: o.pawned 이면 화로는 없고 다다미 위 둥근 재 자국과 눌린 자리만 남는다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      if (o.pawned) { g.add(disc(0.18, TX('hibachi-mark', 128, 128, (x, w) => { x.clearRect(0, 0, w, w); x.fillStyle = 'rgba(120,100,60,.0)'; x.fillRect(0, 0, w, w); x.strokeStyle = 'rgba(70,56,32,.55)'; x.lineWidth = 9; x.beginPath(); x.arc(64, 64, 56, 0, 7); x.stroke(); x.fillStyle = 'rgba(160,150,130,.35)'; for (let i = 0; i < 30; i++) { x.beginPath(); x.arc(30 + Math.random() * 70, 30 + Math.random() * 70, 1.5, 0, 7); x.fill(); } }), 0, 0.0015, 0)); g.children[0].material.transparent = true; return g; }
      g.add(lathe([[0.16, 0], [0.175, 0.04], [0.18, 0.13], [0.175, 0.22], [0.165, 0.26], [0.135, 0.265], [0.13, 0.22]], C.kiriOld, 0, 0, 0, { seg: 24, t: 0.004 }));
      g.add(M(new THREE.CylinderGeometry(0.13, 0.13, 0.005, 24), C.ash, 0, 0.225, 0, { ink: false }));
      g.add(tor(0.132, 0.006, C.copper, 0, 0.255, 0, { rx: HP, ts: 28, t: 0.002 }));
      add(g, S(0.004, 0.18, 0.004, 0x5a4630, 0.178, 0.12, 0, { edges: false, ink: false, rz: 0.04 }), S(0.004, 0.1, 0.004, 0x5a4630, -0.12, 0.16, 0.13, { edges: false, ink: false, ry: 0.8 }));
      g.add(tor(0.06, 0.005, C.iron, 0, 0.255, 0, { rx: HP }));
      [0, 2.1, 4.2].forEach((a) => g.add(rod([Math.cos(a) * 0.06, 0.255, Math.sin(a) * 0.06], [Math.cos(a) * 0.05, 0.228, Math.sin(a) * 0.05], 0.004, C.iron)));
      add(g, rod([0.07, 0.23, 0.05], [0.12, 0.44, 0.08], 0.004, C.iron), rod([0.08, 0.23, 0.06], [0.135, 0.44, 0.07], 0.004, C.iron));
      return g;
    },
  });

  function futonTex(k, a, b) {
    return TX('futon-' + k, 128, 256, (x, w, h) => {
      x.fillStyle = a; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { x.fillStyle = b; x.fillRect(i * 15 + 3, 0, 5, h); }
      x.fillStyle = 'rgba(0,0,0,.08)'; for (let j = 0; j < h; j += 4) x.fillRect(0, j, w, 1);
      x.fillStyle = '#7a6a54'; x.fillRect(70, 150, 34, 40); x.strokeStyle = 'rgba(40,30,20,.6)'; x.setLineDash && x.setLineDash([3, 3]); x.strokeRect(70, 150, 34, 40);
      const r = rng(k.length * 7); for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(90,70,40,${0.08 + r() * 0.08})`; x.beginPath(); x.ellipse(r() * w, r() * h, 20, 12, 0, 0, 7); x.fill(); }
    });
  }
  R('senbei-buton', {
    name: '얇은 이불 한 채', room: '4·6·9 下駄屋 2층 6畳', kind: 'floor', size: [1.06, 0.17, 1.9],
    desc: '원작 中 「私は床をとって寝転んで」 講談本을 다시 읽고, 다음 날 아침엔 이불 속에서 松村의 턱을 올려다본다(下). 두꺼운 夜具는 질에 잡혀 남은 것은 솜이 눌린 煎餅布団과 얇은 掛け布団, 메밀 括り枕. 바랜 줄무늬 무명에 기운 자국. 고증 추정. 상태: o.folded 이면 개어 쌓는다(낮), o.slept 이면 掛け布団을 젖혀 둔다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      if (o.folded) { const f = futonFolded(0.95, 0.65, 2, [0x6a5a48, 0x4a4a58]); g.add(f); g.add(Y(0.06, 0.06, 0.38, 0xe0d8c4, 0, 0.21, 0, { rz: HP, t: 0.003 })); return g; }
      add(g, B(0.95, 0.045, 1.9, 0x8a7a64, 0, 0.0225, 0, { t: 0.004, edges: false }), flat(0.94, 1.88, futonTex('shiki', '#8a7a64', '#6e604e'), 0, 0.0455, 0));
      const kake = grp(B(1.06, 0.045, 1.5, 0x4a4a58, 0, 0, 0, { t: 0.004, edges: false }), flat(1.05, 1.49, futonTex('kake', '#4a4a58', '#3a3a46'), 0, 0.0228, 0), B(1.06, 0.05, 0.14, 0x1c1a1a, 0, 0.002, -0.68, { t: 0.003, edges: false }));
      if (o.slept) { kake.position.set(0.05, 0.09, 0.38); kake.rotation.x = 0.05; kake.scale.set(1, 1, 0.75); } else kake.position.set(0, 0.07, 0.18);
      g.add(kake);
      g.add(Y(0.065, 0.065, 0.4, 0xe0d8c4, 0, 0.11, -0.78, { rz: HP, t: 0.003 }));
      return g;
    },
  });

  function awaseTex() {
    return TX('furuawase', 256, 256, (x, w, h) => {
      x.fillStyle = '#5a4a3a'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 32; i++) { x.fillStyle = i % 4 === 0 ? 'rgba(150,130,100,.35)' : 'rgba(30,24,18,.18)'; x.fillRect(i * 8, 0, 2, h); }
      x.fillStyle = 'rgba(200,180,140,.12)'; x.fillRect(40, 150, 60, 50); x.fillStyle = '#4a3c30'; x.fillRect(150, 180, 34, 30);
      x.strokeStyle = 'rgba(200,180,140,.4)'; x.lineWidth = 1; x.strokeRect(150, 180, 34, 30);
    });
  }
  R('kabe-kugi', {
    name: '벽 못에 건 낡은 겹옷과 사냥모', room: '4·6·9 下駄屋 2층 6畳', kind: 'wall', size: [1.5, 1.5, 0.11],
    desc: '원작 中: 松村는 10엔을 받아 「古袷を一枚引っかけて、皺くちゃのハンチングを冠ると」 말없이 나간다. 흙벽에 박은 못 둘 — 대나무 衣紋掛け에 건 바랜 밤색 줄무늬 무명 袷(팔꿈치에 기운 자국)와 다른 못의 구겨진 회색 사냥모. 상태: o.empty 이면 옷과 모자가 없다(밤 9시 이후).',
    build: (o = {}) => {
      const g = new THREE.Group();
      [-0.25, 0.5].forEach((x) => g.add(Y(0.004, 0.004, 0.05, C.iron, x, 1.78, 0.025, { rx: HP, t: 0.001 })));
      add(g, Y(0.008, 0.008, 1.24, 0xc8b07a, -0.25, 1.62, 0.04, { rz: HP, t: 0.002 }), rod([-0.25, 1.78, 0.04], [-0.55, 1.625, 0.04], 0.0015, 0x8a7a5a, { t: 0.0005 }), rod([-0.25, 1.78, 0.04], [0.05, 1.625, 0.04], 0.0015, 0x8a7a5a, { t: 0.0005 }));
      if (!o.empty) {
        const tex = awaseTex();
        add(g, B(1.26, 0.36, 0.03, 0x5a4a3a, -0.25, 1.44, 0.06, { t: 0.004, edges: false }), vsheet(1.24, 0.34, tex, -0.25, 1.44, 0.076));
        add(g, B(0.6, 1.08, 0.035, 0x5a4a3a, -0.25, 0.86, 0.065, { t: 0.004, edges: false }), vsheet(0.58, 1.06, tex, -0.25, 0.86, 0.083));
        [-1, 1].forEach((s) => g.add(B(0.05, 0.5, 0.04, 0x3a2e24, -0.25 + s * 0.04, 1.36, 0.08, { ry: s * 0.3, t: 0.003 })));
        const cap = new THREE.Group(); const c1 = ball(0.1, 0x6a6660, 0, 0, 0, { t: 0.002 }); c1.scale.set(1, 0.95, 0.3); cap.add(c1); cap.add(S(0.15, 0.06, 0.008, 0x5a5650, 0, -0.085, 0.03, { rx: -0.3, t: 0.0015 }));
        cap.position.set(0.5, 1.7, 0.035); cap.rotation.z = 0.25; g.add(cap);
      }
      return g;
    },
  });

  R('teigaku-dentou', {
    name: '정액등(10촉 백열등과 법랑 갓)', room: '4·6·9 下駄屋 2층 6畳 / 3 下駄屋 1층 / 5 담배 가게', kind: 'floor', size: [0.26, 0.62, 0.26],
    desc: '원작 中 「電燈がついて」 — 다이쇼기 셋방의 定額燈: 해 질 녘 전기회사가 송전을 시작하면 저절로 켜지는 한 등짜리 10燭 백열전구. 천장 사기 꽃받침에서 꼰 코드로 내린 놋쇠 소켓, 흰 법랑 平笠, 투명 전구 속 탄소 필라멘트. 밑면 y=0, 천장 2.27m면 1.65m에 단다. 고증 추정. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.035, 0.04, 0.025, C.porcelain, 0, 0.6075, 0), Y(0.0035, 0.0035, 0.46, 0x3a2a20, 0, 0.365, 0), Y(0.016, 0.018, 0.05, C.brass, 0, 0.11, 0));
      g.add(lathe([[0.02, 0.1], [0.05, 0.09], [0.11, 0.05], [0.13, 0.035]], 0, 0, 0, 0, { mat: T.mat(C.enamel, { side: THREE.DoubleSide }), seg: 24, t: 0.003 }));
      g.add(tor(0.13, 0.003, 0x2a3440, 0, 0.035, 0, { rx: HP, ts: 28, t: 0.001 }));
      g.add(lathe([[0.006, 0.085], [0.022, 0.06], [0.026, 0.035], [0.02, 0.015], [0.005, 0.0], [0, 0]], 0, 0, 0, 0, { mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xffe2a0 }) : GLASS, ink: false, seg: 16 }));
      if (o.lit) g.add(T.glow(0xfff0c0, 0.012, 0.016, 0.004, 0, 0.04, 0));
      else g.add(Q(0.012, 0.012, 0.001, 0x6a5a40, 0, 0.04, 0));
      return g;
    },
  });

  function spinesTex(k, seed, pal) {
    return TX('spines-' + k, 256, 64, (x, w, h) => {
      const r = rng(seed); x.fillStyle = '#16110d'; x.fillRect(0, 0, w, h);
      let px = 0; while (px < w) { const bw = 6 + Math.floor(r() * 10); x.fillStyle = pal[Math.floor(r() * pal.length)]; x.fillRect(px, 0, bw - 1, h); px += bw; }
    });
  }
  R('koudan-yama', {
    name: '야담책·헌 신문 더미', room: '4·6·9 下駄屋 2층 6畳', kind: 'floor', size: [0.55, 0.17, 0.36],
    desc: '원작 中: 私는 「古本屋で買って来た講談本」을 읽는 척 松村를 엿본다. 방구석에 쌓인 작은 판형 講談本 수십 권(붉고 누런 표지), 헌 잡지, 끈으로 묶은 헌 신문. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), r = rng(31), pal = [0x9a4a2a, 0x6a3a2a, 0xb08a4a, 0x5a5a3a, 0x8a2e2a];
      for (let s = 0; s < 3; s++) { let y = 0; const n = 5 + s * 3; for (let i = 0; i < n; i++) { const t = 0.012 + r() * 0.006; g.add(S(0.09, t, 0.125, pal[Math.floor(r() * pal.length)], -0.2 + s * 0.1 + (r() - 0.5) * 0.01, y + t / 2, -0.08 + (r() - 0.5) * 0.01, { t: 0.0012, ry: (r() - 0.5) * 0.3 })); y += t; } }
      for (let i = 0; i < 6; i++) g.add(B(0.4, 0.02, 0.28, i % 2 ? C.news : 0xcfc6ae, 0.08 + (r() - 0.5) * 0.02, 0.01 + i * 0.02, 0.06, { t: 0.002, edges: false, ry: (r() - 0.5) * 0.12 }));
      add(g, Q(0.42, 0.004, 0.01, 0xb8a070, 0.08, 0.122, 0.06), Q(0.01, 0.004, 0.3, 0xb8a070, 0.08, 0.122, 0.06));
      add(g, S(0.18, 0.012, 0.25, 0x6a5a48, 0.16, 0.128, 0.04, { t: 0.0015, ry: 0.15 }), S(0.18, 0.01, 0.25, 0x7a3a2a, 0.15, 0.139, 0.05, { t: 0.0015, ry: -0.1 }));
      return g;
    },
  });

  // ---- 4번 공간(1일차 늦은 오후)의 손 소품 ----
  // 한국어판: 암호는 '나무아미타불' 여섯 자로 쓴 한글 점자 75묶음(tools/puzzles/17-nisen-douka/_tenji.py 의 GROUPS 와 같다).
  const ANGOU = '미,나아불,나무미,나아미타,무타,타불,나아불,나아미타,미,나무불,불,무아미,미,나아불,아타,미불,나무불,무아타불,불,아미불,미불,나아타,나무미,나아타,무미,나아불,나아미타,불,무아미,미불,나무불,무아타불,나미,나무불,무타,미,나무불,무불,미불,나아타,나미타,아미,타,무미불,무,미타,나무불,아타,나무불,타,나무불,나아타,타,무미불,무불,무미불,무타,불,미,나아불,나,무미,나무불,나아타,나무미,나아불,나무미,나아미,아미타,불,나무불,무아타불,미불,무아미,무불,';
  const GROUPS = ANGOU.split(',').filter(Boolean);           // 75묶음
  const DOT = { 나: 1, 무: 2, 아: 3, 미: 4, 타: 5, 불: 6 };     // 나무아미타불을 3자씩 2줄: 왼쪽 열 1·2·3, 오른쪽 열 4·5·6
  function angouTex(o = {}) {
    return TX('angou' + (o.k || ''), 512, 512, (x, w, h) => {
      agePaper(x, w, h, '#f3eee0', 101, 5, '140,120,80');
      x.strokeStyle = 'rgba(150,135,100,.35)'; x.lineWidth = 1;
      for (let i = 1; i < 15; i++) { x.beginPath(); x.moveTo(i * (w / 15), 0); x.lineTo(i * (w / 15), h); x.stroke(); }
      vwrite(x, wrapV(ANGOU, 19), { right: w - 26, top: 22, size: 22, lh: 1.08, step: 34, hand: true, seed: 9, color: '#1c1a26' });
    });
  }
  R('angou-shi', {
    name: '나무아미타불 암호 종이(얇은 종이)', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.06, 0.0015, 0.06],
    desc: '원작 下: 2전 동화 속에서 나온 「二寸四方位の、薄葉の日本紙」에 가는 글씨로 南無阿弥陀仏 조각 50묶음(원문 그대로: 「陀、無弥仏、南無弥仏、阿陀仏、弥、…南無阿弥陀、阿陀仏、」). 읽점으로 나뉜 한 묶음이 점자 한 칸. 동전에 넣으려고 폭 4mm 띠로 열다섯 번 접었던 자국이 세로로 남는다(접는 법은 고증 추정). 상태: o.fold=\'strip\' 이면 접은 종이띠를 둥글게 말아 둔 모습(동전 속 상태).',
    build: (o = {}) => {
      if (o.fold === 'strip') return paperCoil(0.0128, 0.0088, 0);
      const g = new THREE.Group();
      g.add(flat(0.06, 0.06, angouTex(), 0, 0.0006, 0));
      for (let i = 1; i < 15; i++) g.add(Q(0.0008, 0.0004, 0.06, i % 2 ? 0xd8d2c0 : 0xfbf8ee, -0.03 + i * 0.004, 0.0002 + (i % 2) * 0.0005, 0, { ink: false }));
      return g;
    },
  });
  function stripTex() {
    return TX('angou-strip', 512, 48, (x, w, h) => {
      agePaper(x, w, h, '#f1ecdc', 103, 3);
      x.fillStyle = 'rgba(28,26,38,.7)'; x.font = `22px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      Array.from('미나아불나무미나아미타무타타불나아불').forEach((c, i) => x.fillText(c, 16 + i * 26, h / 2));
      x.strokeStyle = 'rgba(160,150,120,.6)'; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 + 4, h); x.stroke(); }
    });
  }
  function paperCoil(ro, ri, y0) {        // 접은 薄葉 띠를 동전 안에 둥글게 만 것
    const g = new THREE.Group(), th = 0.00045, arc = PI * 2 * 0.88, tex = stripTex();
    const top = new THREE.Mesh(new THREE.RingGeometry(ri, ro, 40, 1, 0.3, arc), new THREE.MeshToonMaterial({ map: tex, side: THREE.DoubleSide }));
    top.rotation.x = -HP; top.position.y = y0 + th; g.add(top);
    [ro, ri].forEach((r) => { const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r, th, 40, 1, true, HP - 0.3 - arc + PI, arc), T.mat(0xe6e0cc, { side: THREE.DoubleSide })); wall.position.y = y0 + th / 2; g.add(wall); });
    const end = Q(0.0003, th, ro - ri, 0xd8d2c0, 0, y0 + th / 2, 0); end.position.set(Math.cos(0.3) * (ro + ri) / 2, y0 + th / 2, -Math.sin(0.3) * (ro + ri) / 2); end.rotation.y = 0.3 + HP; g.add(end);
    return g;
  }

  R('nisen-douka', {
    name: '속 빈 2전 동화', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.032, 0.0021, 0.032],
    desc: '원작 下: 언뜻 보통 2전 동화와 똑같지만 「銅貨の周囲に一本の筋がついている」, 조사하니 둘로 갈라지고 「丁度宝丹の容器の様に、ネジになって」 위아래로 열린다. 속이 빈 동화 용기 안에 접은 薄葉 암호 종이. 실물은 竜二銭銅貨(지름 31.8mm, 두께 약 2mm) — 각인 배치는 고증 추정. 상태: o.open 이면 두 쪽으로 갈라져 나란히 놓인다(왼쪽: 菊面을 밑에 둔 아랫쪽 — 암나사 홈과 빈 속, 둥글게 만 종이띠 / 오른쪽: 뒤집은 윗쪽 — 수나사 턱). o.paper=false 면 종이띠를 꺼냈다.',
    build: (o = {}) => {
      const g = new THREE.Group(), Rr = 0.0159, cu = C.copper;
      // The inventory entry supplies no options. Read the existing flags only
      // for this room. Explicit catalogue variants always override progress.
      const play=G.Play?.cur, here=play?.themeId===ID;
      const flags=here&&play.n===4?play.st?.flags:null;
      const extracted=!!flags?.got_angou||(here&&play.n===9);
      const open=o.open??extracted,seam=o.seam??!!flags?.seam;
      // The ink bottle reaches .39 m, the writing surface reaches .3302.
      // Preserve the room anchor for the save, the label and camera target.
      g.addEventListener('added',function restOnDesk(){
        g.removeEventListener('added',restOnDesk);
        if(!g.userData.spaceEntry)return;
        for(const c of g.children)c.position.y-=.0595;
        g.userData.itemAt.y-=.0595;
      });
      if (!open) {
        const rim={ink:false,seg:72};
        add(g,qY(Rr,Rr,.00096,cu,0,.00048,0,rim),qY(Rr,Rr,.00096,0x8e5e3c,0,.00152,0,rim));
        g.add(M(new THREE.TorusGeometry(Rr-.00002,seam?.000118:.000063,6,72),0x301b0f,0,.001,0,{rx:HP,ink:false}));
        if(seam)g.add(M(new THREE.TorusGeometry(Rr,.000045,5,68,PI*.72),0xeab87a,0,.00115,0,{rx:HP,ry:0,rz:-PI*.7,ink:false}));
        add(g,disc(Rr*.995,coinFace('dragon',3),0,.00205,0,{seg:72}),disc(Rr*.995,coinFace('kiku',3),0,-.00002,0,{down:true,seg:72}));
        if(seam)g.addEventListener('added',function rake(){
          g.removeEventListener('added',rake);
          if(g.userData.spaceEntry||!g.userData.propDef)return;
          g.rotation.x=-.45;g.position.applyAxisAngle(new THREE.Vector3(1,0,0),-.45);
        });
        return at(g,0,.003,0);
      }
      const ri = 0.0137, wallH = 0.0007, floorH = 0.0003;
      const turned=TX('machined-copper',256,256,(x)=>{
        const radial=x.createRadialGradient(112,101,4,128,128,129);
        radial.addColorStop(0,'#96674a');radial.addColorStop(.77,'#774a32');
        radial.addColorStop(1,'#321b13');x.fillStyle=radial;x.fillRect(0,0,256,256);
        const r=rng(81);
        for(let j=5;j<127;j+=3){
          x.strokeStyle=j%2?'rgba(246,203,142,.25)':'rgba(56,24,12,.45)';
          x.beginPath();x.arc(128,128,j,r()*.45,6.3+r()*.34);x.stroke();
        }
        for(let k=0;k<3;k++){
          x.strokeStyle='#b88755';x.lineWidth=2;
          x.beginPath();x.arc(128,128,110+k*6,1.85*k,1.85*k+2.72);x.stroke();
        }
      });
      const low = new THREE.Group();
      add(low, qY(Rr,Rr,floorH,cu,0,floorH/2,0,{seg:56,ink:false}), disc(Rr * 0.995, coinFace('kiku', 3), 0, -0.00002, 0, { down: true }));
      low.add(M(new THREE.CylinderGeometry(Rr, Rr, wallH, 48, 1, true), T.mat(cu, { side: THREE.DoubleSide }), 0, floorH + wallH / 2, 0, { ink: false }));
      low.add(M(new THREE.CylinderGeometry(ri, ri, wallH, 48, 1, true), T.mat(0x7a4c2e, { side: THREE.DoubleSide }), 0, floorH + wallH / 2, 0, { ink: false }));
      const rim = new THREE.Mesh(new THREE.RingGeometry(ri, Rr, 48), T.mat(0xa06a44, { side: THREE.DoubleSide })); rim.rotation.x = -HP; rim.position.y = floorH + wallH; low.add(rim);
      low.add(disc(ri,turned,0,floorH+.00009,0));
      [0.2, 0.45, 0.7].forEach((f) => low.add(M(new THREE.TorusGeometry(ri, 0.00005, 4, 48), 0x5a3a22, 0, floorH + wallH * f, 0, { rx: HP, ink: false })));
      if (o.paper ?? !extracted) low.add(paperCoil(0.0128, 0.0088, floorH));
      low.position.x = -0.0175; g.add(low);
      const lid = new THREE.Group();
      add(lid, qY(Rr,Rr,.0008,0x8e5e3c,0,.0004,0,{seg:56,ink:false}), disc(Rr * 0.995, coinFace('dragon', 3), 0, -0.00002, 0, { down: true }));
      lid.add(M(new THREE.CylinderGeometry(ri - 0.0002, ri - 0.0002, 0.0005, 48, 1, true), T.mat(0x9a6440, { side: THREE.DoubleSide }), 0, 0.00105, 0, { ink: false }));
      [0.25, 0.65].forEach((f) => lid.add(M(new THREE.TorusGeometry(ri - 0.0001, 0.00006, 4, 48), 0x6a4426, 0, 0.0008 + 0.0005 * f, 0, { rx: HP, ink: false })));
      const lr = new THREE.Mesh(new THREE.RingGeometry(ri - 0.0012, ri - 0.0002, 48), T.mat(0xa06a44, { side: THREE.DoubleSide })); lr.rotation.x = -HP; lr.position.y = 0.0013; lid.add(lr);
      lid.add(disc(ri-.0012,turned,0,.00089,0));
      lid.position.x = 0.0175; g.add(lid);
      return at(g, -0.0175, 0.002, 0);
    },
  });

  function batTex() {
    return TX('bat', 160, 200, (x, w, h) => {
      x.fillStyle = '#2f5a48'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#c9a54c'; x.lineWidth = 4; x.strokeRect(8, 8, w - 16, h - 16);
      x.fillStyle = '#c9a54c';
      const bat = (cx, cy, s) => { x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx - 12 * s, cy - 10 * s, cx - 24 * s, cy - 2 * s); x.quadraticCurveTo(cx - 16 * s, cy + 2 * s, cx - 14 * s, cy + 8 * s); x.quadraticCurveTo(cx - 6 * s, cy + 2 * s, cx, cy + 6 * s); x.quadraticCurveTo(cx + 6 * s, cy + 2 * s, cx + 14 * s, cy + 8 * s); x.quadraticCurveTo(cx + 16 * s, cy + 2 * s, cx + 24 * s, cy - 2 * s); x.quadraticCurveTo(cx + 12 * s, cy - 10 * s, cx, cy); x.fill(); };
      bat(80, 70, 1.6); bat(40, 130, 0.8); bat(118, 120, 0.7); bat(70, 160, 0.6);
      x.font = 'bold 22px serif'; x.textAlign = 'center'; x.fillText('GOLDEN', w / 2, 34); x.fillText('BAT', w / 2, 102);
    });
  }
  R('tabako-tsurisen', {
    name: '사 온 담배와 거스름돈', room: '4·6·9 下駄屋 2층 6畳 / 5 담배 가게', kind: 'hand', size: [0.1, 0.012, 0.08],
    desc: '원작 中: 「アア、俺だよ。さっき煙草を買ったおつりさ」 — 私는 2전 동화를 飯屋 옆 담배 가게의 거스름돈이라고 둘러댄다. 가난한 서생이 사는 10개비들이 종이갑 ゴールデンバット(녹색 바탕 금빛 박쥐)를 뜯어 두 개비를 뺐고, 옆에 같이 받은 桐一銭 동화. 상표·가격은 고증 추정(원작은 「煙草」라고만 적음). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const pack = grp(S(0.057, 0.011, 0.074, 0x2f5a48, 0, 0.0055, 0, { t: 0.0012 }), flat(0.056, 0.073, batTex(), 0, 0.0112, 0), Q(0.05, 0.004, 0.012, 0xd8c8a0, 0, 0.009, -0.037));
      [-0.008, 0.006].forEach((x) => pack.add(M(new THREE.CylinderGeometry(0.0038, 0.0038, 0.012, 12), 0xefe9dc, x, 0.0055, -0.04, { rx: HP, t: 0.0003 })));
      pack.position.set(-0.02, 0, 0); pack.rotation.y = 0.15; g.add(pack);
      const c1 = plainCoin('one', 0.01165, 0.0015, 5); c1.position.set(0.038, 0, 0.022); g.add(c1);
      return g;
    },
  });

  R('shinbun-shinshi', {
    name: '신사 도둑 사건 신문', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.41, 0.006, 0.55],
    desc: '원작 上: 「世間を騒がせた」 紳士泥坊 사건 — 芝区 전기공장 급료 약 5만 엔, 범인은 체포됐으나 은닉처를 끝내 자백하지 않고, 공장은 「発見者には発見額の一割の賞金を」 건다. 두 사람이 매일 화제로 삼던 기사. 접힌 자국과 얼룩이 있는 세로쓰기 지면 한 장. 표제 문구 「紳士盜賊 白晝電氣工場を襲ふ」「職工給料五萬圓」「發見者に一割 五千圓の懸賞」 등은 원작에 없는 고증 추정(구자체). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const tex = newsTex('shinshi', [['신사 도둑, 대낮의 공장 습격', 30, 26], ['시바 직공 급료 5만 엔 사라져', 21, 30], ['신문기자라 속이고 지배인과 대담', 17, 30], ['5만 엔의 행방', 30, 270], ['범인 끝내 자백 않아', 19, 270], ['찾는 이에게 1할 5천 엔 현상', 21, 270]], { seed: 57, draw: (x, w) => { x.fillStyle = 'rgba(90,70,40,.15)'; x.beginPath(); x.ellipse(120, 560, 50, 30, 0.4, 0, 7); x.fill(); x.strokeStyle = 'rgba(40,36,30,.7)'; x.lineWidth = 2; x.strokeRect(w - 210, 262, 196, 200); } });
      add(g, Q(0.41, 0.0005, 0.55, C.news, 0, 0.0003, 0, { ink: false }), flat(0.41, 0.55, tex, 0, 0.0007, 0));
      g.add(Q(0.41, 0.0004, 0.002, 0xb8b09a, 0, 0.0012, 0));
      const fold = flat(0.41, 0.12, tex, 0, 0.004, 0.24, { rx: -HP + 0.08 }); g.add(fold);
      return g;
    },
  });

  function shichiTex(k, items, amt, seed) {
    return TX('shichi-' + k, 160, 320, (x, w, h) => {
      agePaper(x, w, h, '#e9e0c6', seed, 4);
      x.strokeStyle = 'rgba(120,40,30,.75)'; x.lineWidth = 2; x.strokeRect(8, 8, w - 16, h - 16);
      vwrite(x, ['전당표'], { right: w / 2, top: 16, size: 26, weight: 'bold', color: '#7a2a20' });
      vwrite(x, ['마루야 전당포'], { right: 30, top: 24, size: 15, color: '#7a2a20' });
      vwrite(x, [items], { right: 112, top: 100, size: 18, hand: true, seed, color: '#1d1a24' });
      vwrite(x, [amt], { right: 78, top: 100, size: 18, hand: true, seed: seed + 1, color: '#1d1a24' });
      vwrite(x, ['다이쇼11년 4월 기한 3개월'], { right: 46, top: 96, size: 11, color: '#7a2a20' });
      x.fillStyle = 'rgba(170,40,30,.7)'; x.fillRect(100, 270, 26, 26);
      x.fillStyle = '#1d1a17'; x.font = 'bold 16px serif'; x.textAlign = 'center'; x.fillText(`No ${seed * 37}`, w / 2, h - 18);
    });
  }
  R('shichi-fuda', {
    name: '전당표 석 장', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.17, 0.001, 0.16],
    desc: '원작 中: 봄이 되자 「羽織、下着、夜具、それから火鉢まで」를 質屋の蔵로 보내고, 어제는 番頭를 반강제로 설득해 「二十円なにがし」를 마련했다. 그 質札 석 장: 「羽織壹 下着壹」 金七圓, 「夜具壹組」 金八圓, 「火鉢壹」 金五圓五十錢(합 20엔 50전). 질옥 이름 「丸屋質店」과 금액·번호는 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [['a', '겉옷1 속옷1', '금 7엔', 3, -0.035, 0.2], ['b', '이부자리 1벌', '금 8엔', 5, 0, 0], ['c', '화로 1', '금 5엔 50전', 7, 0.035, -0.22]].forEach(([k, it, am, s, x, r], i) => {
        const t = grp(Q(0.075, 0.0003, 0.15, 0xe9e0c6, 0, 0.0002 + i * 0.0005, 0, { ink: false }), flat(0.075, 0.15, shichiTex(k, it, am, s), 0, 0.0004 + i * 0.0005, 0));
        t.position.set(x, 0, 0); t.rotation.y = r; g.add(t);
      });
      return g;
    },
  });

  function koudanCover() {
    return TX('koudan-cover', 180, 250, (x, w, h) => {
      x.fillStyle = '#b4532e'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#e8d8b0'; x.fillRect(14, 14, w - 28, h - 28); x.fillStyle = '#b4532e'; x.fillRect(20, 20, w - 40, h - 40);
      vwrite(x, ['지모'], { right: 140, top: 34, size: 22, color: '#f0e2b8', weight: 'bold' });
      vwrite(x, ['사나다', '유키무라'], { right: 108, top: 50, size: 30, step: 38, color: '#f0e2b8', weight: 'bold' });
      x.fillStyle = '#1d1a17'; [[52, 196], [80, 196], [108, 196], [52, 220], [80, 220], [108, 220]].forEach(([cx, cy]) => { x.beginPath(); x.arc(cx, cy, 10, 0, 7); x.fill(); x.fillStyle = '#b4532e'; x.fillRect(cx - 3, cy - 3, 6, 6); x.fillStyle = '#1d1a17'; });
      vwrite(x, ['다치카와 문고'], { right: 34, top: 120, size: 14, color: '#f0e2b8' });
    });
  }
  function rokurenTex() {
    return TX('koudan-page', 360, 250, (x, w, h) => {
      agePaper(x, w, h, '#e6dcc2', 121, 5);
      for (let cx = 160; cx > 20; cx -= 12) scribble(x, cx, 20, 210, cx * 3, 'rgba(30,26,22,.6)');
      x.strokeStyle = '#2a2420'; x.lineWidth = 2; x.strokeRect(196, 18, 146, 214);
      x.beginPath(); x.moveTo(214, 230); x.lineTo(214, 30); x.stroke();
      x.fillStyle = '#c9b48a'; x.fillRect(216, 36, 110, 120);
      x.fillStyle = '#1d1a17'; [0, 1].forEach((r) => [0, 1, 2].forEach((c) => { const cx = 240 + c * 32, cy = 70 + r * 46; x.beginPath(); x.arc(cx, cy, 13, 0, 7); x.fill(); x.fillStyle = '#c9b48a'; x.fillRect(cx - 4, cy - 4, 8, 8); x.fillStyle = '#1d1a17'; }));
      x.beginPath(); x.moveTo(240, 230); x.lineTo(262, 180); x.lineTo(300, 172); x.lineTo(318, 230); x.fill();
      x.font = `13px ${MIN}`; vwrite(x, ['육련전 깃발'], { right: 334, top: 160, size: 12 });
    });
  }
  R('koudan-bon', {
    name: '야담책 『사나다 유키무라』', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.09, 0.013, 0.125],
    desc: '원작 中·下: 私가 古本屋에서 산 講談本을 읽는 척하고, 松村는 「講談本で覚えた真田幸村の旗印の六連銭」을 중얼거리다 点字를 떠올린다(六連銭을 줄이면 점자 한 칸). 다이쇼기 소형 講談本(四六半截판 9×12.5cm)의 붉은 표지에 「智謀 真田幸村」, 아래 六連銭. 총서명 「立川文庫」는 고증 추정. 상태: o.open 이면 六連銭 깃발 삽화 쪽이 펼쳐진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      if (!o.open) { add(g, S(0.09, 0.013, 0.125, 0xe6dcc2, 0, 0.0065, 0, { t: 0.0012 }), S(0.092, 0.0008, 0.127, 0xb4532e, 0, 0.0134, 0, { ink: false }), flat(0.09, 0.125, koudanCover(), 0, 0.0139, 0), S(0.0012, 0.013, 0.127, 0xa04a28, -0.0455, 0.0065, 0, { ink: false })); return g; }
      [-1, 1].forEach((s) => { const p = S(0.09, 0.006, 0.125, 0xe6dcc2, s * 0.045, 0.003, 0, { t: 0.0012, rz: -s * 0.04 }); g.add(p); g.add(S(0.092, 0.0008, 0.127, 0xb4532e, s * 0.045, 0.0003, 0, { ink: false })); });
      g.add(flat(0.18, 0.125, rokurenTex(), 0, 0.0068, 0));
      return g;
    },
  });

  R('juuen-satsu', {
    name: '10엔 지폐 두 장(전 재산)', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.17, 0.002, 0.11],
    desc: '원작 中: 9시, 松村가 「君、一寸、十円ばかり出して呉れないか」 — 私는 「全財産の半分」인 10엔 지폐를 선뜻 내준다. 質屋에서 받은 20엔 남짓 중 진짜 十圓札 두 장(뒤의 장난감 지폐와 대조용으로 「圓」이 똑똑히 찍혔다). 도안은 고증 추정(일반형). 상태: o.one 이면 한 장만 남는다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      const a = note(10, '엔', 2, { fold: true }); a.position.set(-0.012, 0, -0.01); a.rotation.y = 0.12; g.add(a);
      if (!o.one) { const b = note(10, '엔', 3, { fold: true }); b.position.set(0.012, 0.0006, 0.01); b.rotation.y = -0.1; g.add(b); }
      return g;
    },
  });

  // ---- 6번 공간(1일차 저녁~밤 9시: 按摩·점자·지도)의 손 소품 ----
  // 한글 점자(한국어판, 게임 설정): 첫소리·모음·받침을 한 칸씩, 약자 없이. 표는 tools/puzzles/17-nisen-douka/_tenji.py 와 같다.
  const KO_TENJI = [
    ['첫소리', [['ㄱ', [4]], ['ㄴ', [1, 4]], ['ㄷ', [2, 4]], ['ㄹ', [5]], ['ㅁ', [1, 5]], ['ㅂ', [4, 5]], ['ㅅ', [6]], ['ㅈ', [4, 6]], ['ㅊ', [5, 6]], ['ㅋ', [1, 2, 4]], ['ㅌ', [1, 2, 5]], ['ㅍ', [1, 4, 5]], ['ㅎ', [2, 4, 5]]]],
    ['모음', [['ㅏ', [1, 2, 6]], ['ㅑ', [3, 4, 5]], ['ㅓ', [2, 3, 4]], ['ㅕ', [1, 5, 6]], ['ㅗ', [1, 3, 6]], ['ㅛ', [3, 4, 6]], ['ㅜ', [1, 3, 4]], ['ㅠ', [1, 4, 6]], ['ㅡ', [2, 4, 6]], ['ㅣ', [1, 3, 5]], ['ㅐ', [1, 2, 3, 5]], ['ㅔ', [1, 3, 4, 5]], ['ㅖ', [3, 4]], ['ㅘ', [1, 2, 3, 6]], ['ㅚ', [1, 3, 4, 5, 6]], ['ㅝ', [1, 2, 3, 4]], ['ㅢ', [2, 4, 5, 6]]]],
    ['받침', [['ㄱ', [1]], ['ㄴ', [2, 5]], ['ㄷ', [3, 5]], ['ㄹ', [2]], ['ㅁ', [2, 6]], ['ㅂ', [1, 2]], ['ㅅ', [3]], ['ㅇ', [2, 3, 5, 6]], ['ㅈ', [1, 3]], ['ㅊ', [2, 3]], ['ㅋ', [2, 3, 5]], ['ㅌ', [2, 3, 6]], ['ㅍ', [2, 5, 6]], ['ㅎ', [3, 5, 6]]]],
  ];
  function brailleCell(x, cx, cy, dots, s, o = {}) {   // 점자 한 칸(왼쪽 열 1·2·3, 오른쪽 열 4·5·6)
    for (let k = 1; k <= 6; k++) {
      const px = cx + (k > 3 ? s * 0.5 : -s * 0.5), py = cy + (((k - 1) % 3) - 1) * s;
      if (dots.includes(k)) { x.fillStyle = o.ink || '#1d1a24'; x.beginPath(); x.arc(px, py, s * 0.3, 0, 7); x.fill(); }
      else if (o.empty !== false) { x.strokeStyle = 'rgba(80,70,60,.45)'; x.lineWidth = 1; x.beginPath(); x.arc(px, py, s * 0.18, 0, 7); x.stroke(); }
    }
  }
  function tenjiTex() {
    return TX('tenji-hyou', 720, 1000, (x, w, h) => {
      agePaper(x, w, h, '#efe9da', 131, 6);
      x.fillStyle = '#1d1a17'; x.font = `bold 34px ${MIN}`; x.textAlign = 'center'; x.fillText('점자표', w / 2, 52);
      x.strokeStyle = 'rgba(60,50,40,.5)'; x.lineWidth = 1;
      let y = 84;
      KO_TENJI.forEach(([title, list]) => {
        x.fillStyle = '#1d1a17'; x.font = `bold 22px ${MIN}`; x.textAlign = 'left'; x.fillText(title, 24, y + 22);
        x.beginPath(); x.moveTo(16, y + 32); x.lineTo(w - 16, y + 32); x.stroke();
        list.forEach(([k, d], i) => {
          const cx = 46 + (i % 10) * 68, cy = y + 74 + Math.floor(i / 10) * 92;
          brailleCell(x, cx, cy, d, 16);
          x.fillStyle = '#1d1a17'; x.font = `26px ${MIN}`; x.textAlign = 'center'; x.fillText(k, cx + 26, cy + 9);
        });
        y += 40 + Math.ceil(list.length / 10) * 92;
      });
      x.beginPath(); x.moveTo(16, y); x.lineTo(w - 16, y); x.stroke();
      brailleCell(x, 46, y + 44, [6], 16);
      x.fillStyle = '#1d1a17'; x.font = `20px ${MIN}`; x.textAlign = 'left';
      x.fillText('된소리표: 뒤에 첫소리가 오면 된소리(ㄱ→ㄲ)', 80, y + 40);
      x.fillText('⑥ 뒤에 모음이 오면 첫소리 ㅅ', 80, y + 68);
      x.fillText('첫소리 ㅇ은 적지 않는다', 24, y + 120);
      x.fillText('한 글자 = 첫소리 + 모음 (+ 받침)', 24, y + 152);
      x.font = `15px ${MIN}`; x.fillStyle = 'rgba(30,26,22,.8)'; x.textAlign = 'center'; x.fillText('(약자 없이 자모만 적음)', w / 2, 980);
    });
  }
  R('tenji-hyou', {
    name: '점자표(안마사에게 배운 것)', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.243, 0.002, 0.334],
    desc: '원작 下: 松村는 점자를 잘 몰라 예전 단골인 젊은 盲唖学校 생도 按摩를 불러(60銭) 배우고, 抽斗에서 꺼낸 종이 한 장에 「点字の五十音、濁音符、半濁音符、拗音符、促音符、長音符、数字」를 죽 적어 두었다. 半紙(24.3×33.4cm)에 연필로 그린 가나 점자 五十音(ヰ·ヱ 포함)·ン·부호 여섯·숫자. 점 배열은 표준 일본어 점자. 상태 없음.',
    build: () => grp(Q(0.243, 0.0003, 0.334, C.washi, 0, 0.00015, 0, { ink: false }), flat(0.243, 0.334, tenjiTex(), 0, 0.0004, 0), Q(0.243, 0.0004, 0.002, 0xd8d0bc, 0, 0.0007, 0.02)),
  });

  // 해독 결과 3단 표(한국어판): 위 원문 글자를 점 자리에, 가운데 점자, 아래 한글 자모. 25칸씩 세 단.
  const JAMO_ROW = ['ㄱ', 'ㅗ', 'ㅋ', 'ㅔ', 'ㄴ', 'ㅊ', 'ㅗ', 'ㅔ', 'ㄱ', 'ㅏ', 'ㅅ', 'ㅓ', 'ㄱ', 'ㅗ', 'ㄷ', 'ㅈ', 'ㅏ', 'ㅇ', 'ㅅ', 'ㅛ', 'ㅈ', 'ㅣ', 'ㅋ', 'ㅣ', 'ㄷ', 'ㅗ', 'ㅔ', 'ㅅ', 'ㅓ', 'ㅈ', 'ㅏ', 'ㅇ', 'ㄴ', 'ㅏ', 'ㄴ', 'ㄱ', 'ㅏ', 'ㅁ', 'ㅈ', 'ㅣ', 'ㅍ', 'ㅖ', 'ㄹ', 'ㅡ', 'ㄹ', 'ㅂ', 'ㅏ', 'ㄷ', 'ㅏ', 'ㄹ', 'ㅏ', 'ㅣ', 'ㄹ', 'ㅡ', 'ㅁ', 'ㅡ', 'ㄴ', '된소리표', 'ㄱ', 'ㅗ', 'ㄱ', 'ㄷ', 'ㅏ', 'ㅣ', 'ㅋ', 'ㅗ', 'ㅋ', 'ㅜ', 'ㅑ', 'ㅅ', 'ㅏ', 'ㅇ', 'ㅈ', 'ㅓ', 'ㅁ'];
  function kekkaTex() {
    return TX('kaidoku-kekka', 1400, 1000, (x, w, h) => {
      agePaper(x, w, h, '#efe9da', 141, 7);
      const cw = 54, x0 = (w - cw * 25) / 2;
      [0, 1, 2].forEach((tier) => {
        const top = 30 + tier * 320;
        x.strokeStyle = 'rgba(40,36,30,.7)'; x.lineWidth = 1.5;
        [0, 110, 210, 300].forEach((dy) => { x.beginPath(); x.moveTo(x0, top + dy); x.lineTo(x0 + cw * 25, top + dy); x.stroke(); });
        for (let i = 0; i <= 25; i++) { x.beginPath(); x.moveTo(x0 + i * cw, top); x.lineTo(x0 + i * cw, top + 300); x.stroke(); }
        for (let i = 0; i < 25; i++) {
          const n = tier * 25 + i, grpStr = GROUPS[n], cx = x0 + i * cw + cw / 2, dots = Array.from(grpStr).map((c) => DOT[c]);
          x.fillStyle = '#1d1a24'; x.font = `18px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle';
          Array.from(grpStr).forEach((c) => { const k = DOT[c]; x.fillText(c, cx + (k > 3 ? 12 : -12), top + 22 + ((k - 1) % 3) * 32); });
          brailleCell(x, cx, top + 160, dots, 20, { empty: false });
          const kn = JAMO_ROW[n];
          if (kn.length > 1) vwrite(x, [kn], { right: cx, top: top + 216, size: 18, lh: 1.05, color: '#1d1a24' });
          else { x.fillStyle = '#1d1a24'; x.font = `bold 40px ${MIN}`; x.fillText(kn, cx, top + 255); }
        }
      });
    });
  }
  R('kaidoku-kekka', {
    name: '마쓰무라의 해독 결과표(75칸)', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.334, 0.002, 0.243],
    desc: '원작 下: 「一番上の行が原文の南無阿弥陀仏を点字と同じ配列にしたもの、真中が点字、一番下が翻訳文」 — 南無阿弥陀仏을 왼쪽부터 3자씩 2줄(南無阿 / 弥陀仏)로 놓아 한 묶음을 점자 한 칸으로 읽은 종이. 25칸씩 두 단, 위: 원문 글자를 점 자리에, 가운데: 점자, 아래: 가나(拗音符 칸에 「チ」「シ」, 다음 칸에 「ヨ」「ヤ」를 적는 원 이미지 표기 그대로). 이어 읽으면 「ゴケンチヨーシヨージキドーカラオモチヤノサツヲウケトレウケトリニンノナハダイコクヤシヨーテン」. 半紙 가로. 상태 없음.',
    build: () => grp(Q(0.334, 0.0003, 0.243, C.washi, 0, 0.00015, 0, { ink: false }), flat(0.334, 0.243, kekkaTex(), 0, 0.0004, 0), Q(0.002, 0.0004, 0.243, 0xd8d0bc, 0.04, 0.0007, 0)),
  });

  function yohakuTex() {
    return newsTex('yohaku', [['시내 전차 운전 시간 개정', 22, 140], ['쌀값 또 올라', 22, 140]], { w: 512, h: 360, bands: 3, seed: 61, draw: (x, w, h) => {
      x.fillStyle = '#ddd6c2'; x.fillRect(0, 0, w, 120); x.fillRect(0, 0, 150, h);
      x.fillStyle = 'rgba(70,70,76,.85)'; x.font = '17px serif'; x.textAlign = 'left';
      x.fillText('fly → aabab, aabba, ababa', 14, 30); x.fillText('A    B    C    D', 14, 58); x.fillText('1111 1112 1121 1211', 14, 80);
      x.fillText('e ?  Gold bug', 14, 108);
      x.font = `17px ${MIN}`; ['나', '무', '아'].forEach((c, i) => x.fillText(c, 24, 150 + i * 24)); ['미', '타', '불'].forEach((c, i) => x.fillText(c, 50, 150 + i * 24));
      x.strokeStyle = 'rgba(70,70,76,.8)'; x.lineWidth = 1.2; x.strokeRect(16, 132, 60, 76);
      [0, 1].forEach((r) => [0, 1, 2].forEach((c) => { x.beginPath(); x.arc(100 + c * 16, 150 + r * 18, 6, 0, 7); x.stroke(); }));
      x.fillText('육련전', 94, 200);
      x.fillStyle = 'rgba(120,120,126,.35)'; x.fillRect(240, 30, 220, 26); x.fillRect(200, 70, 180, 20);
      x.fillStyle = 'rgba(70,70,76,.85)'; x.fillText('고켄초 쇼지키도', 240, 100);
      x.fillText('점자 ㄱ은 미, ㄴ은 나미', 16, 250); x.fillText('= ? 고켄초', 300, 112);
    } });
  }
  R('shinbun-yohaku', {
    name: '연필 자국투성이 신문지 여백과 연필', room: '4·6·9 下駄屋 2층 6畳', kind: 'hand', size: [0.41, 0.008, 0.29],
    desc: '원작 中: 松村는 종이쪽 두 장을 비교하며 「鉛筆を以て新聞紙の余白に」 무언가 쓰고 지우고 한다. 下의 苦心談에 나온 시도 그대로 — Bacon의 two letter 암호(「fly → aabab, aabba, ababa」), チャールス一世 시대 숫자 암호(「A B C D / 1111 1112 1121 1211」), ポオ 「Gold bug」의 e, 南無阿弥陀仏 3×2 배치와 六連銭, 해독 첫머리. 반으로 접은 신문(기사 표제는 고증 추정)과 침 묻혀 쓴 짧은 연필. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, Q(0.41, 0.0005, 0.29, C.news, 0, 0.0003, 0, { ink: false }), flat(0.41, 0.29, yohakuTex(), 0, 0.0007, 0));
      const p = new THREE.Group();
      p.add(M(new THREE.CylinderGeometry(0.0038, 0.0038, 0.09, 6), 0x3a5a3a, 0, 0, 0, { t: 0.0006 }));
      p.add(M(new THREE.ConeGeometry(0.0038, 0.014, 6), 0xd8b88a, 0, 0.052, 0, { t: 0.0004 }));
      p.add(M(new THREE.ConeGeometry(0.0013, 0.005, 6), 0x2a2a2e, 0, 0.0575, 0, { ink: false }));
      p.rotation.z = HP; p.rotation.y = 0.4; p.position.set(0.08, 0.0045, 0.08); g.add(p);
      return g;
    },
  });

  // 東京市 지도(1920년대 15区): 접힌 8칸을 칸마다 그린다
  function drawTokyo(x) {
    const W = 1024, H = 708;
    agePaper(x, W, H, '#e6dcbf', 151, 10);
    x.strokeStyle = 'rgba(120,100,70,.25)'; x.lineWidth = 1; for (let i = 0; i < W; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 64) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
    x.fillStyle = '#9fb7b8'; x.strokeStyle = '#6a8a8c'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(735, 0); x.bezierCurveTo(700, 200, 760, 380, 700, 708); x.lineTo(760, 708); x.bezierCurveTo(820, 380, 760, 200, 790, 0); x.fill();
    x.lineWidth = 7; x.strokeStyle = '#9fb7b8'; x.beginPath(); x.moveTo(60, 330); x.bezierCurveTo(220, 320, 300, 300, 340, 300); x.bezierCurveTo(430, 300, 520, 250, 600, 262); x.bezierCurveTo(660, 270, 690, 300, 735, 300); x.stroke();
    x.fillStyle = '#c9d4b0'; x.beginPath(); x.ellipse(440, 410, 90, 72, 0, 0, 7); x.fill(); x.strokeStyle = '#6a8a8c'; x.lineWidth = 4; x.stroke();
    x.fillStyle = '#3a3428'; x.font = `bold 20px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('궁성', 440, 410);
    x.strokeStyle = 'rgba(150,50,40,.6)'; x.lineWidth = 2;
    [[[120, 420], [340, 330], [560, 300], [700, 250]], [[300, 620], [520, 470], [690, 420]], [[500, 60], [520, 300], [560, 700]]].forEach((ln) => { x.beginPath(); ln.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
    x.setLineDash && x.setLineDash([6, 5]); x.strokeStyle = 'rgba(60,50,40,.55)'; x.lineWidth = 1.5;
    [[[240, 160], [400, 250], [540, 240], [640, 120]], [[200, 330], [330, 460], [330, 700]], [[560, 330], [640, 470], [560, 700]]].forEach((ln) => { x.beginPath(); ln.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
    x.setLineDash && x.setLineDash([]);
    x.fillStyle = '#2a2420'; x.font = `bold 19px ${MIN}`;
    [['고지마치구', 320, 410], ['간다구', 540, 320], ['니혼바시구', 630, 390], ['교바시구', 630, 520], ['시바구', 480, 620], ['아자부구', 340, 600], ['아카사카구', 280, 510], ['요쓰야구', 200, 410], ['우시고메구', 250, 270], ['고이시카와구', 380, 190], ['혼고구', 520, 170], ['시타야구', 640, 150], ['아사쿠사구', 870, 130], ['혼조구', 880, 340], ['후카가와구', 870, 530]].forEach(([t, a, b]) => x.fillText(t, a, b));
    x.font = `15px ${MIN}`; x.fillText('이이다바시', 340, 322); x.fillText('가구라자카', 285, 300); x.fillText('스미다강', 800, 250); x.fillText('간다강', 450, 270);
    x.font = `14px ${MIN}`; x.fillText('고켄초', 590, 214);
    x.strokeStyle = 'rgba(70,70,80,.85)'; x.lineWidth = 2.5; x.beginPath(); x.ellipse(585, 222, 34, 22, 0.2, 0, 7); x.stroke();
    x.font = `bold 40px ${MIN}`; x.fillStyle = '#3a2a20'; rtl(x, '도쿄시 전도', 880, 640, 44);
    x.strokeStyle = 'rgba(60,40,20,.35)'; x.lineWidth = 3; [256, 512, 768].forEach((a) => { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, H); x.stroke(); }); x.beginPath(); x.moveTo(0, 354); x.lineTo(W, 354); x.stroke();
  }
  function mapPanel(i) {
    const c = i % 4, r = Math.floor(i / 4);
    return TX('tokyo-' + i, 256, 354, (x, w, h) => {
      x.save(); x.translate(-c * 256, -r * 354); drawTokyo(x); x.restore();
      if (r === 0 && c === 1) { x.fillStyle = '#20180f'; x.beginPath(); x.moveTo(w - 4, h); x.lineTo(w, h - 30); x.lineTo(w, h); x.fill(); }
      if (r === 1 && c === 2) { x.fillStyle = '#20180f'; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 0); x.lineTo(0, 4); x.fill(); }
    });
  }
  R('tokyo-chizu', {
    name: '아래층에서 빌린 도쿄 지도', room: '4·6·9 下駄屋 2층 6畳 / 3 下駄屋 1층', kind: 'hand', size: [0.78, 0.009, 0.54],
    desc: '원작 中: 「君、東京地図はなかったかしら」 — 松村는 아래층 お上さん에게서 「折目から破れそうになった東京地図」를 빌려 와 五軒町이 神田区에 있음을 찾는다. 다이쇼기 15区 東京市 지도(78×54cm)를 8칸으로 접었다 편 것, 접힌 자리가 해지고 귀퉁이가 찢어짐. 五軒町에 연필 동그라미, 飯田橋·神楽坂 표기. 표제 「東京市全圖」와 도안은 고증 추정. 상태: o.folded 이면 접어 둔다.',
    build: (o = {}) => {
      const g = new THREE.Group(), pw = 0.195, pd = 0.27;
      if (o.folded) { add(g, Q(pw, 0.0016, pd, 0xe6dcbf, 0, 0.0008, 0, { t: 0.0004 }), flat(pw, pd, mapPanel(3), 0, 0.0017, 0)); return g; }
      for (let i = 0; i < 8; i++) {
        const c = i % 4, r = Math.floor(i / 4), s = c % 2 ? -1 : 1, tilt = 0.04;
        const p = flat(pw, pd, mapPanel(i), -0.2925 + c * pw, 0.0045, -0.135 + r * pd, { rx: -HP });
        p.rotation.set(-HP, s * tilt * 0, 0); p.rotation.y = 0; p.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), s * tilt); g.add(p);
        if (c < 3) g.add(Q(0.003, 0.0004, pd - 0.01, 0xcfc4a4, -0.195 + c * pw, c % 2 ? 0.0002 : 0.008, -0.135 + r * pd));
      }
      return g;
    },
  });

  // ======================================================================
  // 5. 飯屋の隣 煙草屋(婆さんの店) — 中
  // ======================================================================
  function packTex(kind) {
    return TX('pack-' + kind, 96, 128, (x, w, h) => {
      const P = { shikishima: ['#efe8d8', '#2a3a6a', '시키시마'], asahi: ['#f1ece0', '#b8352c', '아사히'], bat: ['#2f5a48', '#c9a54c', '배트'], cherry: ['#8a2a2a', '#efe0c0', '체리'], kizami: ['#d8c8a0', '#5a3a20', '살담배'] }[kind];
      x.fillStyle = P[0]; x.fillRect(0, 0, w, h); x.strokeStyle = P[1]; x.lineWidth = 4; x.strokeRect(6, 6, w - 12, h - 12);
      if (kind === 'asahi') { x.fillStyle = P[1]; x.beginPath(); x.arc(48, 44, 18, 0, 7); x.fill(); for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; x.fillRect(48 + Math.cos(a) * 24 - 2, 44 + Math.sin(a) * 24 - 2, 4, 4); } }
      if (kind === 'cherry') { x.fillStyle = P[1]; [[38, 50], [58, 54]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); }); }
      if (kind === 'shikishima') { x.fillStyle = P[1]; x.beginPath(); x.moveTo(48, 24); x.lineTo(62, 50); x.lineTo(34, 50); x.fill(); }
      vwrite(x, [P[2]], { right: w / 2, top: kind === 'kizami' ? 40 : 70, size: Array.from(P[2]).length > 3 ? 13 : Array.from(P[2]).length > 2 ? 15 : 20, weight: 'bold', color: P[1] });
    });
  }
  function pack(kind, o = {}) {
    const w = o.w || 0.057, d = o.d || 0.074, h = o.h || 0.011;
    return grp(S(w, h, d, 0xd8d0bc, 0, h / 2, 0, { t: 0.0012, edges: false }), flat(w - 0.001, d - 0.001, packTex(kind), 0, h + 0.0002, 0));
  }
  R('tabako-hako', {
    name: '진열 담배 네 가지', room: '5 담배 가게', kind: 'hand', size: [0.25, 0.012, 0.08],
    desc: '다이쇼기 専売局 궐련 — 敷島·朝日(20개비 종이갑), ゴールデンバット·チェリー(10개비). 할머니 가게 진열장의 물건. 상표 고르기는 고증 추정(원작은 「煙草」라고만 적음). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [['shikishima', -0.093], ['asahi', -0.031], ['bat', 0.031], ['cherry', 0.093]].forEach(([k, x], i) => { const p = pack(k); p.position.set(x, 0, (i % 2) * 0.004); p.rotation.y = (i - 1.5) * 0.04; g.add(p); });
      return g;
    },
  });

  R('tabakoya-omote', {
    name: '담배 가게 길 쪽 진열창과 유리문', room: '5 담배 가게', kind: 'wall', size: [2.73, 2.5, 0.54],
    desc: '원작 中: 飯屋 옆 「婆さんのいる不景気なうち」. 1.5間 폭 길 쪽 전면을 안에서 본 모습 — 왼쪽은 허리 높이 판벽 위 유리 진열창과 그 앞의 나무틀 유리 陳列ケース(담배갑이 줄지어 있다), 오른쪽은 손님이 드나드는 유리 미닫이 한 칸, 위에 格子 欄間. 고증 추정. 상태: o.open 이면 유리문을 연다, o.night 면 바깥이 어둡다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = C.sugiD, W = 2.73;
      g.add(bsheet(W - 0.2, 2.0, { map: outsideTex(o.night ? 'street-night' : 'street-day') }, 0, 1.05, 0.004));
      add(g, L(0.1, 2.5, 0.12, w, -W / 2 + 0.05, 1.25, 0.06), L(0.1, 2.5, 0.12, w, W / 2 - 0.05, 1.25, 0.06), L(0.1, 2.0, 0.12, w, 0.4, 1.0, 0.06), L(W - 0.2, 0.08, 0.12, w, 0, 2.04, 0.06), L(W - 0.2, 0.42, 0.04, C.tsuchi, 0, 2.29, 0.02));
      for (let i = 1; i < 25; i++) g.add(S(0.016, 0.3, 0.025, C.sugiOld, -W / 2 + 0.1 + i * 0.1, 2.0, 0.09, { edges: false, ink: false }));
      add(g, B(1.66, 0.8, 0.06, 0x6e5238, -0.47, 0.4, 0.05), B(1.7, 0.04, 0.3, C.sugiOld, -0.47, 0.82, 0.15));
      for (let i = 0; i < 3; i++) { const p = glassDoorPanel(0.56, 1.16, { koshi: 0.05, panes: 2 }); p.position.set(-1.12 + i * 0.54, 0.84, 0.03 + (i % 2) * 0.03); g.add(p); }
      const cs = new THREE.Group();
      add(cs, B(1.5, 0.04, 0.4, C.keyaki, 0, 0.02, 0), glass(1.46, 0.3, 0.004, 0, 0.19, 0.198), glass(1.46, 0.004, 0.38, 0, 0.34, 0), glass(0.004, 0.3, 0.38, -0.73, 0.19, 0), glass(0.004, 0.3, 0.38, 0.73, 0.19, 0));
      [[-0.75, 0.2], [0.75, 0.2], [-0.75, -0.2], [0.75, -0.2]].forEach(([x, z]) => cs.add(S(0.02, 0.34, 0.02, C.keyaki, x, 0.17, z)));
      add(cs, S(1.52, 0.02, 0.42, C.keyaki, 0, 0.35, 0), S(1.4, 0.012, 0.16, 0x8a6a48, 0, 0.14, -0.05, { rx: -0.3 }));
      ['shikishima', 'asahi', 'bat', 'cherry', 'kizami'].forEach((k, i) => { [0, 1, 2].forEach((j) => { const p = pack(k); p.position.set(-0.6 + i * 0.3 + (j - 1) * 0.07, 0.04, 0.08); g; cs.add(p); }); const up = pack(k); up.rotation.x = -0.9; up.position.set(-0.6 + i * 0.3, 0.17, -0.07); cs.add(up); });
      cs.position.set(-0.47, 0.84, 0.32); g.add(cs);
      let dx = 0.95; if (o.open) dx -= 0.5;
      const door = glassDoorPanel(0.86, 1.96, { koshi: 0.3 }); door.position.set(dx, 0.04, 0.07); g.add(door);
      g.add(B(0.92, 0.04, 0.12, C.sugiOld, 0.9, 0.02, 0.07));
      return at(g, -0.47, 1.2, 0.32);
    },
  });

  R('tabakoya-agari', {
    name: '할머니가 조는 가게 마루(귀틀·화로)', room: '5 담배 가게', kind: 'floor', size: [2.73, 0.81, 1.43],
    desc: '원작 中: 私가 담배를 샀을 때 「婆さんは居眠りをしていた」, 다른 손님은 없었다. 土間에서 한 자 남짓 높인 다다미 두 장의 店の間: 닳은 느티 上がり框, 할머니 자리의 방석, 陶器 丸火鉢에 鉄瓶, 煙草盆(재떨이·담뱃대), 茶盆의 急須와 湯呑. 고증 추정. 상태: o.lit 이면 숯불이 붉다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 2.73, D = 1.4, H = 0.4;
      add(g, B(W, H - 0.05, D, 0x6e5238, 0, (H - 0.05) / 2, 0), B(W, 0.1, 0.12, C.keyaki, 0, H - 0.05, D / 2 - 0.06));
      [-0.68, 0.68].forEach((x) => add(g, B(1.36, 0.05, D - 0.12, C.tatami, x, H - 0.025, -0.06, { t: 0.003, edges: false }), flat(1.34, D - 0.14, tatamiTex('mise' + x, { seed: 41 }), x, H + 0.0005, -0.06, { rz: HP }), S(0.03, 0.052, D - 0.12, C.heri, x - 0.665, H - 0.024, -0.06, { edges: false, t: 0.001 })));
      add(g, B(0.55, 0.07, 0.59, 0x5a3a36, -0.4, H + 0.035, -0.1, { t: 0.005, edges: false }));
      g.add(lathe([[0.15, 0], [0.17, 0.05], [0.175, 0.17], [0.16, 0.22], [0.14, 0.225], [0.135, 0.2]], 0x6a7a8a, 0.15, H, -0.1, { seg: 24, t: 0.004 }));
      g.add(M(new THREE.CylinderGeometry(0.135, 0.135, 0.004, 24), C.ash, 0.15, H + 0.19, -0.1, { ink: false }));
      g.add(lathe([[0.04, 0], [0.085, 0.02], [0.095, 0.06], [0.08, 0.1], [0.04, 0.12], [0, 0.12]], 0x2a2724, 0.15, H + 0.2, -0.1, { seg: 18 }));
      g.add(tor(0.065, 0.005, 0x2a2724, 0.15, H + 0.34, -0.1, { arc: PI }));
      [[0.08, -0.06], [0.2, -0.16]].forEach(([x, z], i) => g.add(o.lit ? T.glow(i ? 0xd2542a : 0xe8702e, 0.04, 0.02, 0.03, x, H + 0.2, z) : S(0.04, 0.02, 0.03, C.char, x, H + 0.2, z)));
      add(g, B(0.3, 0.12, 0.2, C.keyaki, -0.85, H + 0.06, 0.1), Y(0.045, 0.045, 0.08, 0x4a5a5a, -0.92, H + 0.16, 0.1, { seg: 14 }), Y(0.004, 0.004, 0.24, 0x2a2420, -0.78, H + 0.13, 0.16, { rz: HP, ry: 0.3 }));
      add(g, Y(0.12, 0.12, 0.015, C.urushi, 0.6, H + 0.008, 0.1, { seg: 24 }), lathe([[0.04, 0], [0.055, 0.03], [0.05, 0.06], [0, 0.065]], 0x8a6a4a, 0.56, H + 0.015, 0.08, { seg: 16, t: 0.002 }), lathe([[0.025, 0], [0.032, 0.06], [0, 0.06]], 0xe8e2d2, 0.66, H + 0.015, 0.13, { seg: 14, t: 0.002 }));
      return at(g, -0.4, H + 0.08, -0.1);
    },
  });

  R('tabakoya-tana', {
    name: '살담배·곰방대 선반', room: '5 담배 가게', kind: 'wall', size: [1.2, 1.43, 0.3],
    desc: '店の間 옆 벽 선반 세 단: 종이봉지 刻み煙草 묶음, 대나무 걸이에 늘어 놓은 煙管, 성냥 다발, 맨 위에 招き猫. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = C.sugiOld;
      add(g, B(1.2, 1.2, 0.02, C.sugiD, 0, 1.5, 0.01), B(0.03, 1.2, 0.3, w, -0.585, 1.5, 0.15), B(0.03, 1.2, 0.3, w, 0.585, 1.5, 0.15));
      [0.92, 1.3, 1.68, 2.08].forEach((y) => g.add(B(1.17, 0.025, 0.28, w, 0, y, 0.15)));
      for (let i = 0; i < 9; i++) { const p = pack('kizami', { w: 0.08, d: 0.11, h: 0.03 }); p.rotation.x = -HP + 0.2; p.position.set(-0.5 + i * 0.125, 0.94, 0.18); g.add(p); }
      g.add(Y(0.008, 0.008, 1.1, 0xc8b07a, 0, 1.6, 0.26, { rz: HP }));
      for (let i = 0; i < 10; i++) { const x = -0.48 + i * 0.105; add(g, rod([x, 1.6, 0.26], [x + 0.04, 1.36, 0.25], 0.004, i % 3 ? 0x6a4a2a : 0x2a2420), Y(0.007, 0.006, 0.02, C.brass, x + 0.042, 1.355, 0.25), Y(0.004, 0.004, 0.02, C.brass, x, 1.61, 0.26)); }
      for (let i = 0; i < 6; i++) g.add(matchBoxAt(-0.45 + i * 0.09, 1.69, 0.12));
      const cat = new THREE.Group(); const b = ball(0.06, C.porcelain, 0, 0.07, 0); b.scale.set(1, 1.1, 0.85); add(cat, b, ball(0.045, C.porcelain, 0, 0.16, 0.01), ball(0.012, C.red, 0, 0.11, 0.05), rod([0.04, 0.12, 0.02], [0.06, 0.22, 0.02], 0.012, C.porcelain));
      cat.position.set(0.4, 2.09, 0.15); g.add(cat);
      return g;
    },
  });
  function matchBoxAt(x, y, z) { const m = matchBox(); m.position.set(x, y, z); return m; }

  function photoTex() {
    return TX('kazoku-shashin', 240, 300, (x, w, h) => {
      x.fillStyle = '#e8e0cc'; x.fillRect(0, 0, w, h);
      const gr = x.createLinearGradient(0, 0, 0, 230); gr.addColorStop(0, '#8a7a62'); gr.addColorStop(1, '#5e5040'); x.fillStyle = gr; x.fillRect(18, 18, w - 36, 220);
      x.fillStyle = '#3a3026'; x.fillRect(18, 170, w - 36, 68);
      [[82, 0x2a2420], [158, 0x2a2420]].forEach(([cx], i) => {
        x.fillStyle = '#2a221c'; x.beginPath(); x.moveTo(cx - 36, 238); x.quadraticCurveTo(cx - 34, 130, cx, 120); x.quadraticCurveTo(cx + 34, 130, cx + 36, 238); x.fill();
        x.fillStyle = '#c8b494'; x.beginPath(); x.ellipse(cx, 98, 17, 21, 0, 0, 7); x.fill();
        x.fillStyle = i ? '#2a221c' : '#d8d0c0'; x.beginPath(); x.ellipse(cx, i ? 80 : 84, 18, i ? 12 : 8, 0, PI, 0); x.fill();
      });
      x.fillStyle = 'rgba(120,90,50,.25)'; x.fillRect(18, 18, w - 36, 220);
      x.fillStyle = '#5a4a3a'; x.font = `13px ${MIN}`; x.textAlign = 'center'; x.fillText('다이쇼 9년 고희 기념', w / 2, 266);
    });
  }
  R('kazoku-shashin', {
    name: '노부부의 사진 액자', room: '5 담배 가게', kind: 'wall', size: [0.3, 0.42, 0.03],
    desc: '게임 설정(원작에 없음): 店の間 벽에 걸린 사진 — 할머니와 할아버지 둘뿐, 딸은 없다. 원작 下의 後日譚 「その煙草屋に娘なんかいるかどうか」 — 私가 「監獄の差入屋に嫁いだ娘」를 지어냈다는 고백을 뒷받침하는 물증. 검은 칠 액자에 세피아 사진, 대지에 「大正九年 古稀祝」(고증 추정). 액자 중심 높이 1.75m. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.3, 0.36, 0.025, C.urushi, 0, 1.75, 0.0125, { t: 0.003 }), vsheet(0.25, 0.31, photoTex(), 0, 1.75, 0.026), glass(0.25, 0.31, 0.002, 0, 1.75, 0.028), rod([-0.1, 1.93, 0.01], [0, 1.99, 0.005], 0.0015, 0x8a7a5a, { t: 0.0005 }), rod([0.1, 1.93, 0.01], [0, 1.99, 0.005], 0.0015, 0x8a7a5a, { t: 0.0005 }));
      return g;
    },
  });

  R('tabako-kanban', {
    name: '담배 간판(내건 나무판)', room: '5 담배 가게 / 7 縁日 밤거리', kind: 'wall', size: [0.41, 1.23, 0.57],
    desc: '담배 가게 처마에 내거는 세로 나무 간판 「煙草」(먹 글씨, 위에 専売局 표식). 벽에서 쇠 팔로 내민다. 원작에 없음 — 다이쇼기 소매점 간판 고증 추정. 간판 밑 1.9m. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.06, 0.06, 0.4, C.iron, 0, 2.75, 0.2), S(0.06, 0.08, 0.01, C.iron, 0, 2.75, 0.005));
      const bd = new THREE.Group();
      add(bd, B(0.3, 0.8, 0.035, 0x8a6a48, 0, 0, 0, { t: 0.004 }), B(0.38, 0.05, 0.05, C.urushi, 0, 0.42, 0, { t: 0.003 }), B(0.38, 0.05, 0.05, C.urushi, 0, -0.42, 0, { t: 0.003 }));
      const tex = TX('kanban-tabako', 128, 340, (x, w, h) => { agePaper(x, w, h, '#c9b088', 161, 6, '80,60,30'); x.fillStyle = '#8a2a22'; x.beginPath(); x.arc(64, 44, 22, 0, 7); x.fill(); x.fillStyle = '#e8d8b0'; x.font = `bold 15px ${MIN}`; x.textAlign = 'center'; x.fillText('전매', 64, 49); vwrite(x, ['담배'], { right: 64, top: 96, size: 92, lh: 1.15, weight: 'bold' }); });
      bd.add(vsheet(0.28, 0.76, tex, 0, 0, 0.018)); bd.add(vsheet(0.28, 0.76, tex, 0, 0, -0.018, { ry: PI }));
      bd.add(rod([-0.1, 0.45, 0], [-0.1, 0.73, 0.38], 0.003, C.iron)); bd.add(rod([0.1, 0.45, 0], [0.1, 0.73, 0.38], 0.003, C.iron));
      bd.position.set(0, 2.0, 0.38); bd.rotation.y = HP; g.add(bd);
      return g;
    },
  });

  // ======================================================================
  // 7. 縁日の夜の通り(飯屋 앞, 夜店, 屋台) — 中
  // ======================================================================
  R('meshiya-omote', {
    name: '밥집 앞(새끼줄 발·허리 높은 장지문)', room: '7 縁日 밤거리', kind: 'wall', size: [2.73, 2.62, 0.48],
    desc: '원작 中: 두 사람이 늘 「味噌汁と香の物」를 먹고, 형편 좋을 땐 「さしみで一合」을 奮発하는 飯屋, 담배 가게 바로 옆. 1.5間 폭 길 쪽: 「一ぜんめし」를 먹글씨로 쓴 腰高障子 두 짝, 처마 끝 縄のれん, 문 옆 掛け行灯 「めし」. 글자는 고증 추정. 상태: o.night 이면 장지와 행등이 안에서 밝다(기본 밤), o.day 면 꺼짐.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = C.sugiD, W = 2.73, lit = !o.day;
      add(g, L(0.1, 2.5, 0.12, w, -W / 2 + 0.05, 1.25, 0.06), L(0.1, 2.5, 0.12, w, W / 2 - 0.05, 1.25, 0.06), L(W, 0.1, 0.12, w, 0, 1.9, 0.06), L(W, 0.55, 0.04, 0x6e6252, 0, 2.2, 0.02), L(W + 0.1, 0.06, 0.48, 0x3a3430, 0, 2.5, 0.24));
      const stex = TX('meshi-shoji', 128, 256, (x, w2, h) => { x.fillStyle = lit ? '#f2dca0' : '#e2dac6'; x.fillRect(0, 0, w2, h); x.strokeStyle = 'rgba(90,70,40,.6)'; x.lineWidth = 2; for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo(i * w2 / 3, 0); x.lineTo(i * w2 / 3, h); x.stroke(); } for (let j = 1; j < 6; j++) { x.beginPath(); x.moveTo(0, j * h / 6); x.lineTo(w2, j * h / 6); x.stroke(); } vwrite(x, ['밥한그릇'], { right: 64, top: 20, size: 40, lh: 1.05, weight: 'bold', color: '#1d1a17' }); });
      [0, 1].forEach((i) => {
        const p = new THREE.Group(), pw = 1.28;
        add(p, B(0.04, 1.84, 0.03, C.sugiOld, -pw / 2 + 0.02, 0.92, 0), B(0.04, 1.84, 0.03, C.sugiOld, pw / 2 - 0.02, 0.92, 0), B(pw, 0.04, 0.03, C.sugiOld, 0, 1.82, 0), B(pw, 0.6, 0.025, 0x5e4a36, 0, 0.3, 0));
        p.add(bsheet(pw - 0.08, 1.2, lit ? { color: 0xffffff, map: stex } : { map: stex }, 0, 1.2, 0.002));
        p.position.set(-0.64 + i * 1.28, 0.02, 0.06 + i * 0.03); g.add(p);
      });
      for (let i = 0; i < 26; i++) g.add(rod([-1.1 + i * 0.088, 2.46, 0.44], [-1.1 + i * 0.088 + 0.01, 1.85, 0.45], 0.007, 0x8a7a52, { t: 0.0015, seg: 6 }));
      g.add(B(2.3, 0.04, 0.04, C.sugiD, 0, 2.47, 0.44));
      const an = new THREE.Group(); add(an, B(0.24, 0.42, 0.24, C.urushi, 0, 0, 0, { t: 0.003 }), vsheet(0.2, 0.36, TX('meshi-andon', 96, 192, (x, w2, h) => { x.fillStyle = lit ? '#fbe3a8' : '#e9e0c8'; x.fillRect(0, 0, w2, h); vwrite(x, ['밥'], { right: 48, top: 26, size: 60, lh: 1.1, weight: 'bold' }); }), 0, 0, 0.121));
      if (lit) an.add(T.glow(0xffd890, 0.18, 0.32, 0.18, 0, 0, 0));
      an.position.set(1.15, 1.55, 0.25); g.add(an);
      return g;
    },
  });

  function acetylene(o = {}) {          // 夜店의 アセチレン燈(카바이드 램프)
    const g = new THREE.Group();
    add(g, Y(0.035, 0.035, 0.12, C.brass, 0, 0.06, 0, { seg: 14, t: 0.002 }), Y(0.02, 0.035, 0.03, C.brassD, 0, 0.135, 0, { seg: 14, t: 0.002 }), Y(0.004, 0.004, 0.05, C.brass, 0, 0.17, 0.02, { rx: 0.4 }));
    g.add(lathe([[0.01, 0], [0.05, 0.03], [0.07, 0.07]], 0, 0, 0.16, 0.045, { mat: T.mat(C.nickel, { side: THREE.DoubleSide }), rx: -HP + 0.2, seg: 16, t: 0.002 }));
    if (o.lit !== false) g.add(T.glow(0xf2f6ff, 0.016, 0.04, 0.016, 0, 0.21, 0.04));
    add(g, tor(0.02, 0.003, C.iron, 0, 0.29, 0, { t: 0.001 }), rod([0, 0.27, 0], [0.0, 0.135, 0.0], 0.002, C.iron));
    return g;
  }
  function yomiseStall(o) {             // 戸板 + 台 + 대나무 장대
    const g = new THREE.Group();
    [-0.7, 0.7].forEach((x) => { add(g, B(0.06, 0.58, 0.06, C.sugiOld, x, 0.29, -0.3), B(0.06, 0.58, 0.06, C.sugiOld, x, 0.29, 0.3), B(0.06, 0.05, 0.7, C.sugiOld, x, 0.6, 0)); });
    add(g, B(1.8, 0.03, 0.9, C.sugiOld, 0, 0.64, 0), B(1.82, 0.006, 0.92, o.cloth || 0x2a3348, 0, 0.659, 0, { edges: false }));
    g.add(Y(0.018, 0.02, 2.0, 0xb8a070, 0.85, 1.0, -0.4, { seg: 8 }));
    g.add(rod([0.85, 1.92, -0.4], [0.2, 1.95, -0.1], 0.012, 0xb8a070, { seg: 8 }));
    const lamp = acetylene(o); lamp.position.set(0.25, 1.66, -0.12); g.add(lamp);
    g.add(rod([0.25, 1.95, -0.1], [0.25, 1.95, -0.12], 0.002, C.iron));
    return g;
  }
  function priceTex(k, lines) {
    return TX('price-' + k, 128, 200, (x, w, h) => { agePaper(x, w, h, '#efe6cc', 171, 3); vwrite(x, lines, { right: w - 30, top: 14, size: 24, lh: 1.08, step: 34, weight: 'bold' }); });
  }
  R('yomise-kinba', {
    name: '잿날 밤 노점 — 도금 금니', room: '7 縁日 밤거리', kind: 'floor', size: [1.82, 2.0, 0.92],
    desc: '원작 下: 松村의 변장용 金歯는 「夜店で売っている、ブリキに鍍金をしたもので、ただ歯の上に冠せる丈けの代物」, 값 「二十銭」. 戸板를 걸친 노점 좌판에 검은 천, 쟁반 위 도금 金歯 수십 개·싸구려 안경·반지, 가격표 「金齒 一個二十錢」, 대나무 장대에 매단 アセチレン燈. 노점 구성은 고증 추정. 상태: o.lit=false 면 등불을 끈다.',
    build: (o = {}) => {
      const g = yomiseStall({ cloth: 0x1e1e26, lit: o.lit });
      add(g, B(0.4, 0.02, 0.3, C.urushi, -0.4, 0.672, 0.05, { t: 0.003 }), S(0.36, 0.004, 0.26, 0x8a2a2a, -0.4, 0.684, 0.05, { edges: false }));
      for (let i = 0; i < 24; i++) g.add(Q(0.009, 0.011, 0.008, C.gold, -0.55 + (i % 8) * 0.042, 0.692, -0.04 + Math.floor(i / 8) * 0.06, { t: 0.0005 }));
      [[0.1, 0.1], [0.25, 0.12], [0.4, 0.08]].forEach(([x, z]) => { const gl = glasses(); gl.position.set(x, 0.662, z); gl.scale.set(0.9, 1, 0.9); g.add(gl); });
      for (let i = 0; i < 6; i++) g.add(tor(0.009, 0.0018, i % 2 ? C.gold : C.silver, 0.1 + i * 0.05, 0.663, 0.3, { rx: HP, t: 0.0006 }));
      const pc = grp(B(0.14, 0.22, 0.01, 0xefe6cc, 0, 0, 0, { t: 0.002 }), vsheet(0.13, 0.2, priceTex('kinba', ['금니', '한 개 20전']), 0, 0, 0.0055));
      pc.position.set(-0.75, 0.78, -0.3); pc.rotation.x = -0.2; g.add(pc);
      return at(g, -0.4, 0.7, 0.05);
    },
  });

  function shimaTex(k, a, b, c) {
    return TX('shima-' + k, 128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? b : c; x.fillRect(i * 8, 0, 3, h); } x.fillStyle = 'rgba(0,0,0,.06)'; for (let j = 0; j < h; j += 3) x.fillRect(0, j, w, 1); });
  }
  R('yomise-furugi', {
    name: '잿날 밤 노점 — 헌옷', room: '7 縁日 밤거리', kind: 'floor', size: [1.82, 2.0, 0.92],
    desc: '원작 中: 松村는 10엔을 들고 밤에 나가 다음 날 아침 「縞の着物に角帯を締めて、紺の前垂れ」 차림의 番頭풍으로 돌아온다(어디서 샀는지는 원작에 없다). 縁日의 헌옷 노점 — 대나무 장대에 건 줄무늬 무명 着物, 접어 쌓은 헌옷, 角帯 두루마리, 紺 앞치마, アセチレン燈. 고증 추정. 상태: o.sold 이면 줄무늬 着物·角帯·앞치마 한 벌이 빠져 있다, o.lit=false 면 등불을 끈다.',
    build: (o = {}) => {
      const g = yomiseStall({ cloth: 0x3a3428, lit: o.lit });
      g.add(rod([-0.85, 1.55, 0.38], [0.6, 1.55, 0.38], 0.01, 0xb8a070, { seg: 8 }));
      [-0.85].forEach((x) => g.add(Y(0.014, 0.016, 1.55, 0xb8a070, x, 0.775, 0.38, { seg: 8 })));
      const items = o.sold ? [[-0.1, 'b', '#5a4a3a', '#3a3028', '#7a6a52']] : [[-0.45, 'a', C.shimaA === 0 ? '#000' : '#3a3a4a', '#6a5a48', '#2a2a36'], [-0.1, 'b', '#5a4a3a', '#3a3028', '#7a6a52']];
      items.forEach(([x, k, a, b, c]) => { add(g, B(0.3, 0.8, 0.02, 0x3a3a4a, x, 1.12, 0.4, { t: 0.003, edges: false }), vsheet(0.29, 0.78, shimaTex(k, a, b, c), x, 1.12, 0.412)); });
      if (!o.sold) add(g, B(0.2, 0.42, 0.012, C.kon, 0.3, 1.33, 0.4, { t: 0.002 }), Y(0.003, 0.003, 0.24, 0xd8d0bc, 0.3, 1.54, 0.4, { rz: HP }));
      for (let i = 0; i < 5; i++) g.add(B(0.38, 0.04, 0.3, [0x5a4a3a, 0x3a3a4a, 0x6a5a48, 0x4a4038, 0x2a3348][i], -0.4 + (i % 2) * 0.02, 0.682 + i * 0.04, -0.15, { t: 0.003, edges: false }));
      if (!o.sold) add(g, Y(0.04, 0.04, 0.1, C.obi, 0.15, 0.7, -0.1, { rz: HP, t: 0.003 }), Y(0.04, 0.04, 0.1, 0x3a3226, 0.28, 0.7, -0.12, { rz: HP, t: 0.003 }));
      return at(g, 0.15, 0.72, -0.1);
    },
  });

  R('shinasoba-yatai', {
    name: '중국 국수 포장마차와 날라리', room: '7 縁日 밤거리', kind: 'floor', size: [1.89, 1.95, 1.06],
    desc: '원작 中: 縁日 인파가 끊기자 「支那蕎麦屋の、物淋しいチャルメラの音」이 지나가고 밤이 깊어 간다. 두 바퀴 끄는 屋台: 지붕, 붉은 提灯 「支那そば」, 숯불 위 寸胴 국솥, 사발·젓가락통, 손잡이 막대에 건 놋쇠 チャルメラ. 고증 추정. 상태: o.lit=false 면 提灯을 끈다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0x6a4a30;
      add(g, B(1.2, 0.7, 0.7, w, 0, 0.55, 0), B(1.24, 0.04, 0.74, 0x5a3a24, 0, 0.92, 0));
      [-1, 1].forEach((s) => { const z = s * 0.38; g.add(tor(0.3, 0.025, 0x3a2a1e, 0.15, 0.325, z, { ts: 16 })); g.add(Y(0.03, 0.03, 0.06, C.iron, 0.15, 0.325, z, { rx: HP })); for (let i = 0; i < 4; i++) g.add(S(0.012, 0.58, 0.012, 0x3a2a1e, 0.15, 0.325, z, { rz: (i * PI) / 4, edges: false })); });
      add(g, B(0.05, 0.05, 0.84, C.iron, 0.15, 0.325, 0), rod([-0.6, 0.5, -0.25], [-0.95, 0.42, -0.25], 0.02, w), rod([-0.6, 0.5, 0.25], [-0.95, 0.42, 0.25], 0.02, w), B(0.04, 0.4, 0.04, w, -0.55, 0.2, 0));
      [[-0.58, -0.33], [0.58, -0.33], [-0.58, 0.33], [0.58, 0.33]].forEach(([x, z]) => g.add(B(0.04, 0.95, 0.04, w, x, 1.42, z)));
      add(g, B(1.4, 0.05, 0.9, 0x4a3a2c, 0, 1.92, 0), B(1.4, 0.12, 0.02, 0x4a3a2c, 0, 1.85, 0.45));
      add(g, Y(0.15, 0.15, 0.3, C.tin, -0.25, 1.09, -0.05, { seg: 18 }), Y(0.155, 0.155, 0.02, C.tin, -0.25, 1.25, -0.05, { seg: 18 }), Y(0.18, 0.16, 0.12, 0x2a2420, -0.25, 0.88, -0.05, { seg: 14 }));
      for (let i = 0; i < 4; i++) g.add(lathe([[0.03, 0], [0.065, 0.05], [0.07, 0.06], [0, 0.04]], 0xe8e2d2, 0.15 + (i % 2) * 0.15, 0.94 + Math.floor(i / 2) * 0.06, 0.1, { seg: 14, t: 0.002 }));
      add(g, Y(0.035, 0.035, 0.14, 0x8a6a48, 0.45, 1.01, -0.1, { seg: 10 }));
      for (let i = 0; i < 8; i++) g.add(Y(0.003, 0.003, 0.2, 0xd8c8a0, 0.43 + (i % 4) * 0.012, 1.1, -0.11 + Math.floor(i / 4) * 0.02, { seg: 4, t: 0.0005 }));
      const ch = new THREE.Group(); add(ch, lathe([[0.004, 0], [0.006, 0.18], [0.012, 0.24], [0.035, 0.28]], C.brass, 0, 0, 0, { seg: 14, t: 0.0015 }), Y(0.008, 0.008, 0.03, 0x5a3a24, 0, -0.015, 0, { seg: 8 }));
      ch.rotation.z = -1.2; ch.position.set(0.66, 1.25, 0.34); g.add(ch);
      const lan = new THREE.Group(); const body = ball(0.15, 0xc83a2a, 0, 0, 0, { mat: o.lit === false ? T.mat(0x9a3a2a) : new THREE.MeshBasicMaterial({ color: 0xe8603a }) }); body.scale.set(1, 1.3, 1); lan.add(body);
      add(lan, Y(0.07, 0.07, 0.04, C.urushi, 0, 0.2, 0, { seg: 12 }), Y(0.07, 0.07, 0.04, C.urushi, 0, -0.2, 0, { seg: 12 }), vsheet(0.12, 0.24, TX('soba-chochin', 64, 160, (x, w2, h) => { x.clearRect(0, 0, w2, h); vwrite(x, ['중국국수'], { right: 32, top: 6, size: 34, lh: 1.08, weight: 'bold', color: '#1d1a17' }); }), 0, 0, 0.151, {}));
      lan.children[lan.children.length - 1].material.transparent = true;
      lan.position.set(0.4, 1.62, 0.46); g.add(lan);
      return g;
    },
  });

  R('toufuya-ninai', {
    name: '두부 장수 멜대와 나팔', room: '7 縁日 밤거리', kind: 'floor', size: [1.65, 0.64, 0.48],
    desc: '원작 中: 電燈이 켜질 무렵 「表通りを豆腐屋のラッパが通り過ぎ」. 땅에 내려놓은 天秤棒 한 짐 — 물을 채운 나무통 둘(두부·유부·がんもどき), 덮개 판, 어깨에 메는 떡갈나무 멜대, 통 손잡이에 끼운 놋쇠 ラッパ. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [-0.58, 0.58].forEach((x, i) => {
        add(g, Y(0.22, 0.2, 0.36, C.sugi, x, 0.18, 0, { seg: 18 }), tor(0.215, 0.008, 0x8a7a5a, x, 0.08, 0, { rx: HP, ts: 24 }), tor(0.22, 0.008, 0x8a7a5a, x, 0.3, 0, { rx: HP, ts: 24 }));
        g.add(M(new THREE.CylinderGeometry(0.2, 0.2, 0.004, 18), 0x6a8a8c, x, 0.33, 0, { ink: false }));
        if (!i) for (let k = 0; k < 4; k++) g.add(S(0.08, 0.04, 0.06, 0xf2efe2, x - 0.08 + (k % 2) * 0.1, 0.325, -0.06 + Math.floor(k / 2) * 0.1, { t: 0.002 }));
        else add(g, S(0.36, 0.02, 0.2, C.sugiL, x, 0.36, 0.06, { t: 0.002 }), S(0.09, 0.03, 0.06, 0xc89a4a, x - 0.08, 0.335, -0.1, { t: 0.002 }));
        add(g, rod([x - 0.2, 0.3, 0], [x, 0.56, 0], 0.005, 0x8a7a5a), rod([x + 0.2, 0.3, 0], [x, 0.56, 0], 0.005, 0x8a7a5a));
      });
      g.add(Y(0.022, 0.022, 1.65, C.oak, 0, 0.58, 0, { rz: HP, seg: 10 }));
      const rp = new THREE.Group(); add(rp, lathe([[0.004, 0], [0.006, 0.22], [0.012, 0.28], [0.04, 0.32]], C.brass, 0, 0, 0, { seg: 14, t: 0.0015 }));
      rp.rotation.z = HP; rp.position.set(0.2, 0.6, 0.03); g.add(rp);
      return g;
    },
  });

  // ======================================================================
  // 8. 神田区 五軒町 印刷屋 正直堂 — 下
  // ======================================================================
  const IRON = 0x2e3430, IRONL = 0x4a524c;
  function mirrorWordTex(k, word) {      // 유리에 금박으로 쓴 글자를 안에서 본 것(좌우 반전)
    return TX('glassword-' + k, 256, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.save(); x.translate(w, 0); x.scale(-1, 1);
      x.fillStyle = 'rgba(201,165,76,.95)'; x.font = `bold ${Array.from(word).length > 2 ? 54 : 70}px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      rtl(x, word, w / 2, h / 2, Array.from(word).length > 2 ? 64 : 92); x.restore();
    });
  }
  R('shoujikidou-omote', {
    name: '쇼지키도 가게 앞(금박 글자 유리문)', room: '8 五軒町 正直堂', kind: 'wall', size: [3.64, 2.6, 0.13],
    desc: '원작 中·下: 松村가 東京地図에서 찾아낸 「神田区五軒町」의 인쇄소 正直堂(私의 먼 친척, 「極く原始的な、ルーズなやり方」의 가게). 2間 폭 길 쪽 유리 미닫이 네 짝, 유리에 금박 글자 「活版」「石版」「印刷」「正直堂」(안에서 보면 좌우가 뒤집힘), 格子 欄間. 가게 이름 외 글자는 고증 추정. 상태: o.open 이면 가운데 두 짝을 연다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = C.sugiD;
      g.add(bsheet(3.44, 2.3, { map: outsideTex('street-day') }, 0, 1.15, 0.004));
      add(g, L(0.12, 2.6, 0.13, w, -1.76, 1.3, 0.065), L(0.12, 2.6, 0.13, w, 1.76, 1.3, 0.065), L(3.4, 0.04, 0.13, C.sugiOld, 0, 0.02, 0.065), L(3.4, 0.08, 0.13, w, 0, 1.86, 0.065), L(3.4, 0.06, 0.13, w, 0, 2.3, 0.065), L(3.4, 0.27, 0.04, C.tsuchi, 0, 2.465, 0.02));
      for (let i = 1; i < 34; i++) g.add(S(0.018, 0.4, 0.03, C.sugiOld, -1.7 + i * 0.1, 2.08, 0.08, { edges: false }));
      const pw = 0.87, words = ['쇼지키도', '인쇄', '석판', '활판'];
      [0, 1, 2, 3].forEach((i) => {
        let x = -1.7 + pw / 2 + i * ((3.4 - pw) / 3);
        if (o.open && i === 1) x -= 0.84; if (o.open && i === 2) x += 0.84;
        const p = glassDoorPanel(pw, 1.8); p.add(bsheet(pw - 0.1, 0.4, { map: mirrorWordTex(String(i), words[i]), transparent: true, depthWrite: false }, 0, 1.38, 0.006));
        p.position.set(x, 0.04, i % 2 ? 0.11 : 0.07); g.add(p);
      });
      return g;
    },
  });

  function uncutTex(k, v) {             // 재단 전 장난감 지폐 4장 1판
    const N = NOTE[v];
    return TX('uncut-' + k, 512, 340, (x, w, h) => {
      x.fillStyle = '#ece6d6'; x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(60,60,60,.5)'; x.lineWidth = 1;
      [[8, 8], [258, 8], [8, 172], [258, 172]].forEach(([px, py], i) => {
        x.fillStyle = N.tint; x.fillRect(px, py, 246, 158);
        x.strokeStyle = N.ink; x.lineWidth = 4; x.strokeRect(px + 6, py + 6, 234, 146);
        x.globalAlpha = 0.3; x.lineWidth = 1; for (let r = 0; r < 26; r++) { x.beginPath(); x.ellipse(px + 123, py + 79, 18 + r * 4, 10 + r * 2.4, 0, 0, 7); x.stroke(); } x.globalAlpha = 1;
        x.fillStyle = N.ink; x.font = `bold 15px ${MIN}`; rtl(x, '일본은행태환권', px + 123, py + 24, 17);
        x.fillStyle = '#efe8d8'; x.beginPath(); x.ellipse(px + 70, py + 82, 30, 38, 0, 0, 7); x.fill();
        vwrite(x, [N.num + '단'], { right: px + 205, top: py + 36, size: Array.from(N.num).length > 1 ? 28 : 34, weight: 'bold', color: N.ink });
      });
      x.fillStyle = 'rgba(30,30,30,.6)'; x.fillRect(w / 2 - 1, 0, 2, 6); x.fillRect(0, h / 2 - 1, 6, 2);
    });
  }
  R('omocha-satsu-shiito', {
    name: '재단 전 장난감 지폐 인쇄지', room: '8 五軒町 正直堂', kind: 'hand', size: [0.33, 0.001, 0.22],
    desc: '원작 下(後日譚): 私는 돈을 빌리러 갔다가 正直堂에서 「印刷中の本物と少しも違わない様な玩具の札」를 본다 — 大黒屋 주문품. 한 판에 二十團 넷을 찍고 아직 자르지 않은 인쇄지, 재단 표시. 도안은 고증 추정(「圓」 자리에 「團」). 상태: o.kind=\'10\' 이면 十團 판.',
    build: (o = {}) => grp(Q(0.33, 0.0003, 0.22, 0xece6d6, 0, 0.00015, 0, { ink: false }), flat(0.33, 0.22, uncutTex(o.kind === '10' ? 'b' : 'a', o.kind === '10' ? 10 : 20), 0, 0.0004, 0)),
  });

  R('futo-insatsuki', {
    name: '발판 활판 인쇄기', room: '8 五軒町 正直堂', kind: 'floor', size: [1.3, 1.5, 1.03],
    desc: '다이쇼기 동네 인쇄소의 발판식 平圧 활판 인쇄기(「フート」): 무쇠 옆틀, 세운 版盤과 앞으로 젖혀지는 圧盤, 위의 둥근 잉크판과 고무 롤러, 오른쪽 큰 플라이휠, 아래 발판, 왼쪽 급지대. 원작 下는 「印刷中」만 적음 — 고증 추정. 상태: o.printing=false 면 圧盤에 종이가 없다(기본은 장난감 지폐 인쇄지가 물려 있음).',
    build: (o = {}) => {
      const g = new THREE.Group();
      [-0.3, 0.3].forEach((x) => { add(g, B(0.08, 1.05, 0.12, IRON, x, 0.6, -0.15), B(0.08, 0.12, 0.8, IRON, x, 0.06, 0), B(0.08, 0.7, 0.1, IRON, x, 0.5, 0.25, { rx: -0.3 })); });
      add(g, B(0.68, 0.08, 0.1, IRON, 0, 0.3, -0.15), B(0.68, 0.08, 0.1, IRON, 0, 1.1, -0.15));
      add(g, B(0.46, 0.56, 0.08, IRONL, 0, 0.95, -0.1, { rx: -0.08 }), B(0.4, 0.48, 0.02, 0x6a6e70, 0, 0.96, -0.05, { rx: -0.08 }));
      const plat = new THREE.Group(); add(plat, B(0.44, 0.52, 0.07, IRONL, 0, 0.26, 0), B(0.03, 0.4, 0.05, IRON, -0.2, 0.0, 0.03, { rx: 0.4 }), B(0.03, 0.4, 0.05, IRON, 0.2, 0.0, 0.03, { rx: 0.4 }));
      if (o.printing !== false) plat.add(vsheet(0.33, 0.22, uncutTex('a', 20), 0, 0.3, 0.036, { rz: HP }));
      plat.position.set(0, 0.68, 0.16); plat.rotation.x = 0.28; g.add(plat);
      const disc = new THREE.Group(); add(disc, Y(0.18, 0.18, 0.025, 0x1a1a1c, 0, 0, 0, { seg: 28 }), Y(0.03, 0.03, 0.08, IRON, 0, -0.05, 0));
      disc.position.set(0, 1.4, -0.3); disc.rotation.x = 0.5; g.add(disc);
      [1.28, 1.2].forEach((y, i) => add(g, Y(0.025, 0.025, 0.44, 0x2a2a2e, 0, y, -0.12 + i * 0.03, { rz: HP, seg: 12 }), rod([-0.24, y, -0.12 + i * 0.03], [-0.3, 1.05, -0.15], 0.012, IRON), rod([0.24, y, -0.12 + i * 0.03], [0.3, 1.05, -0.15], 0.012, IRON)));
      g.add(Y(0.025, 0.025, 0.4, IRON, 0.42, 0.75, -0.15, { rz: HP }));
      g.add(tor(0.38, 0.03, IRON, 0.56, 0.75, -0.15, { ry: HP, ts: 28 }));
      for (let i = 0; i < 6; i++) g.add(B(0.03, 0.74, 0.035, IRON, 0.56, 0.75, -0.15, { rx: (i * PI) / 6, edges: false }));
      add(g, Y(0.06, 0.06, 0.06, IRON, 0.56, 0.75, -0.15, { rz: HP }), rod([0.36, 0.75, -0.15], [0.3, 0.12, 0.35], 0.015, IRON), B(0.5, 0.03, 0.14, C.oakD, 0.0, 0.13, 0.4, { rx: 0.15 }));
      add(g, B(0.3, 0.02, 0.4, C.sugiOld, -0.48, 0.92, 0.0, { rz: -0.35 }), S(0.24, 0.04, 0.3, 0xece6d6, -0.48, 0.95, 0.0, { rz: -0.35, edges: false }));
      add(g, B(0.08, 0.05, 0.06, C.sugiOld, -0.58, 0.84, 0.0), rod([-0.58, 0.82, 0], [-0.58, 0.0, 0.0], 0.015, IRON), B(0.2, 0.02, 0.2, IRON, -0.58, 0.01, 0));
      return at(g, 0, 0.92, 0.24);
    },
  });

  function caseTex(k) {                   // 활자 케이스: 칸마다 납 활자
    return TX('katsuji-case-' + k, 256, 160, (x, w, h) => {
      x.fillStyle = '#5a3a24'; x.fillRect(0, 0, w, h);
      const r = rng(k.length * 31 + 3);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) { const cx = 4 + i * 18, cy = 4 + j * 19.5; x.fillStyle = '#2a1a10'; x.fillRect(cx, cy, 16, 17); if (r() > 0.12) { x.fillStyle = `rgba(150,152,150,${0.6 + r() * 0.3})`; x.fillRect(cx + 2, cy + 2 + r() * 4, 12, 10); } }
      x.fillStyle = '#e8dcc0'; x.fillRect(w / 2 - 20, 2, 40, 10);
    });
  }
  R('katsuji-uma', {
    name: '활자 케이스 선반', room: '8 五軒町 正直堂', kind: 'floor', size: [1.8, 1.75, 0.7],
    desc: '활판소의 文選·植字 자리: 경사진 상판에 활자 케이스(칸마다 납 활자)를 늘어놓고, 아래 칸에 예비 케이스를 꽂아 두는 나무 선반(속칭 ウマ), 뒤 세움 선반에 작은 케이스 줄. 납 먼지와 잉크 손때. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = 0x6a4a30;
      [-0.88, 0, 0.88].forEach((x) => add(g, B(0.04, 0.95, 0.7, w, x, 0.475, 0), B(0.04, 0.8, 0.06, w, x, 1.35, -0.32)));
      add(g, B(1.8, 0.03, 0.7, w, 0, 0.06, 0), B(1.8, 0.04, 0.06, w, 0, 1.73, -0.32));
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) g.add(B(0.84, 0.035, 0.6, 0x5a3a24, -0.44 + c * 0.88, 0.12 + r * 0.12, 0.0, { t: 0.003 }));
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        const cs = grp(B(0.56, 0.035, 0.32, 0x5a3a24, 0, 0, 0, { t: 0.003 }), flat(0.54, 0.3, caseTex('t' + r + c), 0, 0.0177, 0));
        cs.position.set(-0.58 + c * 0.58, 1.02 + r * 0.14, 0.18 - r * 0.32); cs.rotation.x = 0.42; g.add(cs);
      }
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) g.add(grp(B(0.27, 0.12, 0.02, 0x5a3a24, -0.73 + c * 0.29, 1.3 + r * 0.14, -0.29, { t: 0.002 }), vsheet(0.25, 0.1, caseTex('u' + ((r + c) % 4)), -0.73 + c * 0.29, 1.3 + r * 0.14, -0.279)));
      return at(g, 0, 1.08, 0.12);
    },
  });

  function formeTex() {                   // 장난감 지폐 版(凸版) — 좌우가 뒤집힌 글자
    return TX('forme', 512, 308, (x, w, h) => {
      x.fillStyle = '#5c6062'; x.fillRect(0, 0, w, h); x.save(); x.translate(w, 0); x.scale(-1, 1);
      x.strokeStyle = 'rgba(210,214,214,.75)'; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 1;
      for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse(w / 2, h / 2, 40 + i * 5, 20 + i * 3, 0, 0, 7); x.stroke(); }
      x.fillStyle = 'rgba(225,228,228,.9)'; x.font = `bold 30px ${MIN}`; rtl(x, '일본은행태환권', w / 2, 46, 34);
      vwrite(x, ['20단'], { right: w - 74, top: 84, size: 52, weight: 'bold', color: 'rgba(225,228,228,.95)' });
      x.restore(); x.fillStyle = 'rgba(20,20,20,.25)'; for (let i = 0; i < 60; i++) x.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    });
  }
  R('kumihan-dai', {
    name: '조판대와 장난감 지폐 판', room: '8 五軒町 正直堂', kind: 'floor', size: [1.1, 0.95, 0.66],
    desc: '판을 짜는 무쇠 상판 탁자. 쇠틀(チェース) 안에 장난감 지폐 二十團의 凸版을 나무 込め物·쐐기로 죄어 두었고(글자가 좌우로 뒤집혀 「團」이 보인다), 옆에 따로 깎은 큰 木活字 「團」, 植字 ステッキ, 손 롤러, 잉크 깡통. 원작에 없는 인쇄 공정 — 고증 추정(게임에서 「圓」이 아니라 「團」임을 먼저 확인하는 장치). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = 0x6a4a30, top = 0.86;
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => g.add(B(0.06, top - 0.04, 0.06, w, sx * 0.5, (top - 0.04) / 2, sz * 0.28))));
      add(g, B(1.1, 0.04, 0.66, w, 0, top - 0.02, 0), B(1.0, 0.025, 0.6, 0x6a6e70, 0, top + 0.0125, 0), B(1.0, 0.03, 0.56, w, 0, 0.15, 0));
      const t0 = top + 0.025;
      add(g, B(0.42, 0.025, 0.3, C.iron, -0.12, t0 + 0.0125, 0, { t: 0.003 }), B(0.34, 0.024, 0.205, 0x5c6062, -0.12, t0 + 0.012, 0, { t: 0.002 }), flat(0.33, 0.2, formeTex(), -0.12, t0 + 0.0245, 0));
      [[-0.12, 0.122, 0.36, 0.04], [-0.12, -0.122, 0.36, 0.04]].forEach(([x, z, a, b]) => g.add(B(a, 0.02, b, C.sugiL, x, t0 + 0.01, z, { t: 0.002 })));
      [-0.31, 0.07].forEach((x) => g.add(B(0.03, 0.02, 0.2, C.sugiL, x, t0 + 0.01, 0, { t: 0.002 })));
      const dan = grp(B(0.05, 0.045, 0.05, 0xc8a070, 0, 0.0225, 0, { t: 0.0015 }), flat(0.046, 0.046, TX('mokukatsuji-dan', 128, 128, (x, w2, h) => { x.fillStyle = '#c8a070'; x.fillRect(0, 0, w2, h); x.save(); x.translate(w2, 0); x.scale(-1, 1); x.fillStyle = '#1a1614'; x.font = `bold 104px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('단', w2 / 2, h / 2 + 4); x.restore(); }), 0, 0.0452, 0));
      dan.position.set(0.25, t0, 0.12); dan.rotation.y = 0.3; g.add(dan);
      add(g, B(0.22, 0.02, 0.05, C.nickel, 0.26, t0 + 0.01, -0.12, { t: 0.0015 }), B(0.22, 0.03, 0.006, C.nickel, 0.26, t0 + 0.015, -0.145, { t: 0.001 }));
      for (let i = 0; i < 8; i++) g.add(Q(0.004, 0.022, 0.004, 0x9a9c9a, 0.18 + i * 0.006, t0 + 0.031, -0.125));
      add(g, Y(0.025, 0.025, 0.12, 0x1a1a1c, 0.42, t0 + 0.03, 0.05, { rx: HP, seg: 14 }), rod([0.42, t0 + 0.03, 0.12], [0.42, t0 + 0.05, 0.26], 0.008, C.iron), Y(0.012, 0.012, 0.1, 0x6a4a30, 0.42, t0 + 0.06, 0.3, { rx: HP }));
      add(g, Y(0.05, 0.05, 0.07, C.tin, -0.42, t0 + 0.035, 0.2, { seg: 16 }), disc(0.046, 0x111112, -0.42, t0 + 0.0705, 0.2));
      return at(g, 0.25, t0 + 0.05, 0.12);
    },
  });

  R('kansou-dana', {
    name: '인쇄지 말리는 줄', room: '8 五軒町 正直堂', kind: 'floor', size: [2.0, 1.9, 0.4],
    desc: '갓 찍은 인쇄지를 말리는 줄 두 가닥. 두 기둥 사이 줄에 장난감 지폐 인쇄지(二十團·十團 4장 1판)를 나무 집게로 줄줄이 걸어 두었다 — 원작 下 「印刷中の」 玩具の札. 고증 추정. 상태: o.empty 이면 줄만 남는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = C.sugiOld;
      [-0.98, 0.98].forEach((x) => add(g, B(0.05, 1.9, 0.05, w, x, 0.95, 0), B(0.05, 0.04, 0.4, w, x, 0.02, 0)));
      [1.78, 1.36].forEach((y, r) => {
        g.add(Y(0.0025, 0.0025, 1.96, 0xd8d0bc, 0, y, 0, { rz: HP, t: 0.0008 }));
        if (o.empty) return;
        for (let i = 0; i < 5; i++) {
          const x = -0.76 + i * 0.38, v = (i + r) % 3 ? 20 : 10;
          add(g, vsheet(0.33, 0.22, uncutTex(v === 20 ? 'a' : 'b', v), x, y - 0.115, 0.002 * (i % 2)), Q(0.012, 0.04, 0.012, 0xc8b07a, x - 0.11, y - 0.01, 0.006, { t: 0.0008 }), Q(0.012, 0.04, 0.012, 0xc8b07a, x + 0.11, y - 0.01, 0.006, { t: 0.0008 }));
        }
      });
      return g;
    },
  });

  R('dansaiki', {
    name: '무쇠 종이 재단기', room: '8 五軒町 正直堂', kind: 'floor', size: [0.95, 1.37, 0.74],
    desc: '인쇄지 더미를 한꺼번에 자르는 손잡이식 재단기: 무쇠 받침대, 양 기둥 사이를 비스듬히 내려오는 칼, 종이를 누르는 나사와 둥근 손잡이 바퀴, 긴 칼 손잡이. 칼 밑에 장난감 지폐 인쇄지 더미. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.8, 0.7, 0.6, IRON, 0, 0.35, 0), B(0.84, 0.04, 0.7, IRONL, 0, 0.72, 0), B(0.7, 0.04, 0.03, C.nickel, 0, 0.745, 0.18, { t: 0.002 }));
      [-0.38, 0.38].forEach((x) => g.add(B(0.08, 0.55, 0.12, IRON, x, 1.0, -0.05)));
      add(g, B(0.84, 0.08, 0.14, IRON, 0, 1.3, -0.05), B(0.72, 0.12, 0.02, C.nickel, 0, 0.86, 0.04, { rz: 0.08, t: 0.002 }), B(0.72, 0.05, 0.1, IRONL, 0, 0.95, -0.02, { rz: 0.08 }));
      add(g, S(0.33, 0.07, 0.22, 0xece6d6, 0.0, 0.775, -0.08, { edges: false }), flat(0.33, 0.22, uncutTex('a', 20), 0.0, 0.811, -0.08));
      add(g, Y(0.015, 0.015, 0.3, C.nickel, 0, 1.2, -0.05), tor(0.15, 0.015, IRON, 0, 1.36, -0.05, { rx: HP }), rod([-0.15, 1.36, -0.05], [0.15, 1.36, -0.05], 0.01, IRON), rod([0, 1.36, -0.2], [0, 1.36, 0.1], 0.01, IRON));
      add(g, rod([0.38, 0.98, 0.02], [0.5, 1.1, 0.35], 0.022, IRON), ball(0.035, 0x2a2420, 0.5, 1.1, 0.36));
      return g;
    },
  });

  function chumonTex() {
    return TX('chumon', 512, 340, (x, w, h) => {
      agePaper(x, w, h, '#ece3c8', 181, 6);
      x.fillStyle = 'rgba(60,40,20,.25)'; x.fillRect(w / 2 - 2, 0, 4, h);
      x.strokeStyle = 'rgba(170,60,40,.4)'; x.lineWidth = 1; for (let cx = w - 20; cx > 10; cx -= 30) { if (Math.abs(cx - w / 2) < 8) continue; x.beginPath(); x.moveTo(cx, 16); x.lineTo(cx, h - 16); x.stroke(); }
      for (let cx = w - 34; cx > w / 2 + 40; cx -= 30) scribble(x, cx, 30, 240, cx * 7, 'rgba(30,26,22,.6)');
      vwrite(x, ['4월 다이코쿠야 귀하 주문', '하나, 장난감 지폐', '  20단 1천 장', '하나, 같은 것', '  10단 1천 장', '  외상 미인도'], { right: w / 2 - 22, top: 22, size: 21, lh: 1.06, step: 32, hand: true, seed: 12, color: '#1d1a24' });
      x.fillStyle = 'rgba(170,40,30,.7)'; x.beginPath(); x.arc(70, 290, 18, 0, 7); x.fill(); x.fillStyle = '#ece3c8'; x.font = `bold 12px ${MIN}`; x.textAlign = 'center'; x.fillText('쇼지', 70, 294);
    });
  }
  R('chumon-chou', {
    name: '쇼지키도 주문 장부', room: '8 五軒町 正直堂', kind: 'hand', size: [0.25, 0.02, 0.17],
    desc: '원작 下(後日譚): 장난감 지폐는 正直堂의 오랜 단골 「大黒屋といふ」 가게의 주문품이고, 둘 사이는 「延取引」(외상 거래)라 대금 이야기 없이 물건이 나간다. 펼친 横長 和綴じ 장부 — 「四月 大黒屋殿 御注文 / 一、玩具札 二十團 千枚 / 一、同 十團 千枚 / 延 未渡」. 매수·문구는 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      [-1, 1].forEach((s) => add(g, S(0.125, 0.012, 0.17, 0xe2d8bc, s * 0.0625, 0.006, 0, { t: 0.0012, rz: s * 0.03 }), S(0.127, 0.002, 0.172, 0x6a5a3a, s * 0.0625, 0.001, 0, { ink: false })));
      g.add(flat(0.25, 0.17, chumonTex(), 0, 0.0135, 0));
      [-0.06, 0, 0.06].forEach((z) => g.add(Q(0.002, 0.004, 0.006, 0xd8d0bc, 0, 0.013, z)));
      return g;
    },
  });

  R('choba-goushi', {
    name: '계산대(격자 가리개와 낮은 책상)', room: '8 五軒町 正直堂', kind: 'floor', size: [1.2, 0.52, 0.82],
    desc: '板の間 한쪽 주인 자리. ㄷ자로 둘러친 낮은 帳場格子, 안에 낮은 帳場 책상(벼루 상자·주판·大福帳), 장부를 펼쳐 둔다. 원작 下: 영수증도 없이 물건을 내주는 「ルーズ」한 가게. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = 0x5a3a24;
      const screen = (x, z, len, ry) => { const s = new THREE.Group(); add(s, B(len, 0.03, 0.03, w, 0, 0.49, 0), B(len, 0.03, 0.03, w, 0, 0.05, 0), B(0.03, 0.5, 0.03, w, -len / 2, 0.25, 0), B(0.03, 0.5, 0.03, w, len / 2, 0.25, 0)); for (let i = 1; i < Math.round(len / 0.06); i++) s.add(S(0.012, 0.42, 0.015, w, -len / 2 + i * 0.06, 0.27, 0, { edges: false })); s.position.set(x, 0, z); s.rotation.y = ry; return s; };
      add(g, screen(0, 0.39, 1.2, 0), screen(-0.59, 0.0, 0.8, HP), screen(0.59, 0.0, 0.8, HP));
      add(g, B(0.7, 0.025, 0.36, C.keyaki, 0, 0.3, 0.12), B(0.66, 0.27, 0.025, C.keyaki, 0, 0.15, 0.28), B(0.025, 0.27, 0.34, C.keyaki, -0.33, 0.15, 0.12), B(0.025, 0.27, 0.34, C.keyaki, 0.33, 0.15, 0.12));
      add(g, B(0.2, 0.035, 0.12, C.urushi, -0.2, 0.33, 0.12, { t: 0.002 }), sorobanFlat(5));
      g.children[g.children.length - 1].position.set(0.12, 0.3125, 0.2);
      const ch = grp(S(0.125, 0.01, 0.17, 0xe2d8bc, -0.0625, 0.005, 0, { t: 0.001 }), S(0.125, 0.01, 0.17, 0xe2d8bc, 0.0625, 0.005, 0, { t: 0.001 }), flat(0.25, 0.17, chumonTex(), 0, 0.0102, 0));
      ch.position.set(0.05, 0.3125, 0.04); g.add(ch);
      return at(g, 0.05, 0.33, 0.04);
    },
  });

  function wrapTex(k, label) {            // 신문지로 싼 꾸러미 겉면(+꼬리표)
    return newsTex('wrap-' + k, label ? [[label, 22, 120, true]] : [], { w: 256, h: 180, bands: 2, seed: 70 + k.length * 3 + (k.charCodeAt(0) || 0), draw: (x, w, h) => {
      if (label) { x.fillStyle = '#efe6cc'; x.fillRect(w / 2 - 22, 20, 44, 120); vwrite(x, [label], { right: w / 2, top: 28, size: 20, hand: true, seed: 5 }); }
      x.strokeStyle = 'rgba(150,130,90,.9)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.moveTo(w * 0.35, 0); x.lineTo(w * 0.35, h); x.stroke();
    } });
  }
  function parcel(w, h, d, k, label) {
    return grp(S(w, h, d, C.news, 0, h / 2, 0, { t: 0.0015, edges: false }), flat(w, d, wrapTex(k, label), 0, h + 0.0003, 0));
  }
  R('seihin-tana', {
    name: '완성품 꾸러미 선반', room: '8 五軒町 正直堂', kind: 'floor', size: [1.2, 1.8, 0.45],
    desc: '찍어서 신문지로 싸 끈을 묶어 둔 완성품 꾸러미 선반. 맨 아래 칸의 네모난 꾸러미 둘에 꼬리표 「大黒屋様」 — 松村는 이것을 「印刷屋の物置」에 숨긴 5만 엔이라 믿는다(下). 私가 가장 걱정한 것은 이 물건이 松村가 가기 전에 배달되어 버리는 일이었다. 고증 추정. 상태: o.taken 이면 大黒屋 꾸러미 둘이 없다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = C.sugiOld;
      add(g, B(0.03, 1.8, 0.45, w, -0.585, 0.9, 0), B(0.03, 1.8, 0.45, w, 0.585, 0.9, 0), B(1.2, 1.8, 0.02, C.sugiD, 0, 0.9, -0.215));
      [0.04, 0.48, 0.92, 1.36, 1.78].forEach((y) => g.add(B(1.17, 0.025, 0.43, w, 0, y, 0)));
      const r = rng(19);
      [0.48, 0.92, 1.36].forEach((y, s) => { let x = -0.5; while (x < 0.42) { const pw = 0.14 + r() * 0.16, ph = 0.06 + r() * 0.12, pd = 0.18 + r() * 0.15; const p = parcel(pw, ph, pd, 's' + s + Math.round(x * 100), null); p.position.set(x + pw / 2, y + 0.0125, (r() - 0.5) * 0.06); p.rotation.y = (r() - 0.5) * 0.1; g.add(p); x += pw + 0.03; } });
      if (!o.taken) [[-0.25, 0], [-0.25, 0.095]].forEach(([x, dy], i) => { const p = parcel(0.17, 0.09, 0.105 * 2 - 0.1 + 0.0, 'daikoku' + i, i ? null : '다이코쿠야'); p.position.set(x, 0.0525 + dy, 0.02); p.rotation.y = i * 0.06; g.add(p); });
      g.add(parcel(0.3, 0.12, 0.3, 'low', null)); g.children[g.children.length - 1].position.set(0.28, 0.0525, 0);
      return at(g, -0.25, 0.25, 0.02);
    },
  });

  // ======================================================================
  // 9. 2일차 아침 10시쯤, 다시 6畳 — 下(반전)
  // ======================================================================
  function karakusaTex() {
    return TX('karakusa', 256, 256, (x, w, h) => {
      x.fillStyle = '#2e5a3e'; x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(230,236,226,.85)'; x.lineWidth = 5; x.lineCap = 'round';
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const cx = 32 + i * 64 + (j % 2) * 32, cy = 32 + j * 64; x.beginPath(); for (let t = 0; t < 40; t++) { const a = t * 0.32, r = 3 + t * 0.6; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; t ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
    });
  }
  function tornTex(v) {                   // 한 귀퉁이가 찢어져 지폐가 보이는 신문지
    return TX('torn-' + v, 256, 180, (x, w, h) => {
      agePaper(x, w, h, '#d8d1bd', 191, 5); const r = rng(7);
      for (let cx = w - 10; cx > 8; cx -= 8) scribble(x, cx, 6, h - 12, Math.floor(r() * 1e5), 'rgba(35,32,28,.5)');
      x.strokeStyle = 'rgba(150,130,90,.9)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.moveTo(w * 0.35, 0); x.lineTo(w * 0.35, h); x.stroke();
      const N = NOTE[v];
      x.save(); x.beginPath(); x.moveTo(w, h * 0.35); x.lineTo(w - 30, h * 0.42); x.lineTo(w - 46, h * 0.6); x.lineTo(w - 80, h * 0.66); x.lineTo(w - 96, h * 0.86); x.lineTo(w - 120, h); x.lineTo(w, h); x.closePath(); x.clip();
      x.fillStyle = N.tint; x.fillRect(0, 0, w, h); x.strokeStyle = N.ink; x.lineWidth = 3; x.strokeRect(w - 150, h * 0.3, 140, h * 0.68);
      vwrite(x, [N.num + '단'], { right: w - 36, top: h * 0.42, size: 30, weight: 'bold', color: N.ink }); x.restore();
      x.strokeStyle = 'rgba(90,80,60,.8)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(w, h * 0.35); x.lineTo(w - 30, h * 0.42); x.lineTo(w - 46, h * 0.6); x.lineTo(w - 80, h * 0.66); x.lineTo(w - 96, h * 0.86); x.lineTo(w - 120, h); x.stroke();
    });
  }
  function newsPacket(o = {}) {          // 장난감 지폐 100장들이 신문지 꾸러미(17×6×10.5cm)
    const g = new THREE.Group(), w = 0.17, h = 0.06, d = 0.105, v = o.v || 20;
    add(g, S(w, h, d, C.news, 0, h / 2, 0, { t: 0.0015, edges: false }), flat(w, d, o.torn ? tornTex(v) : wrapTex('pk' + v, null), 0, h + 0.0003, 0));
    if (o.torn) { const f = Q(0.05, 0.0006, 0.035, 0xcfc8b2, w / 2 - 0.035, h + 0.012, d / 2 - 0.02, { rx: -0.6, ry: 0.4 }); g.add(f); }
    add(g, Q(w + 0.002, 0.003, 0.004, 0xb8a070, 0, h / 2, 0, { t: 0.0005 }), Q(0.004, h + 0.003, d + 0.002, 0xb8a070, -0.02, h / 2, 0, { t: 0.0005 }));
    return g;
  }
  R('shinbun-tsutsumi', {
    name: '신문지로 싼 네모난 꾸러미', room: '9 아침 6畳 / 8 五軒町 正直堂', kind: 'hand', size: [0.17, 0.062, 0.105],
    desc: '원작 下: 보자기 속에서 나온 「新聞紙で丁寧に包んだ方形の包みが二つ」 중 하나, 한쪽은 「新聞が破れて中味が現われていた」 — 松村는 「俺は途中でこれを開いて、この眼で見たんだ」. 장난감 지폐 100장 다발을 헌 신문으로 싸 노끈을 십자로 묶은 것(크기는 지폐 크기에 맞춘 고증 추정). 상태: o.torn 이면 귀퉁이가 찢겨 「團」이 찍힌 지폐가 드러난다, o.v=10 이면 十團 다발.',
    build: (o = {}) => newsPacket({ torn: o.torn, v: o.v === 10 ? 10 : 20 }),
  });

  R('furoshiki-zutsumi', {
    name: '당초무늬 보자기 꾸러미(‘5만 엔’)', room: '9 아침 6畳', kind: 'hand', size: [0.34, 0.21, 0.23],
    desc: '원작 中·下: 상인 차림의 松村가 짊어지고 온 작은 風呂敷包 — 「この風呂敷包の中には、君、五万円という金が這入っているのだよ」. 녹색 唐草 무명 보자기, 위에서 맺은 매듭. 고증 추정(색·무늬). 상태: o.open 이면 보자기를 풀어 펼치고 신문지 꾸러미 둘이 놓인다(하나는 찢어져 「團」이 보인다 — 이때 폭 0.72m).',
    build: (o = {}) => {
      const g = new THREE.Group(), tex = karakusaTex();
      if (o.open) {
        g.add(B(0.72, 0.003, 0.72, C.karakusa, 0, 0.0015, 0, { t: 0.001, edges: false, ry: PI / 4 }));
        g.add(flat(0.7, 0.7, tex, 0, 0.0035, 0, { rz: PI / 4 }));
        const a = newsPacket({ v: 20 }); a.position.set(-0.05, 0.004, -0.06); a.rotation.y = 0.1; g.add(a);
        const b = newsPacket({ v: 20, torn: true }); b.position.set(0.04, 0.004, 0.08); b.rotation.y = -0.25; g.add(b);
        return g;
      }
      const body = grp(B(0.34, 0.13, 0.23, C.karakusa, 0, 0.065, 0, { t: 0.004, edges: false }), flat(0.33, 0.22, tex, 0, 0.1305, 0), vsheet(0.33, 0.12, tex, 0, 0.065, 0.1155));
      g.add(body);
      const k1 = ball(0.035, C.karakusa, 0, 0.145, 0, { t: 0.002 }); k1.scale.set(1.3, 0.6, 1); g.add(k1);
      [-1, 1].forEach((s) => { const e = ball(0.03, C.karakusa, s * 0.06, 0.165, 0, { t: 0.002 }); e.scale.set(1.4, 0.8, 0.5); e.rotation.z = s * 0.6; g.add(e); });
      return g;
    },
  });

  R('omocha-satsu', {
    name: '장난감 지폐 20단·10단', room: '9 아침 6畳 / 8 五軒町 正直堂', kind: 'hand', size: [0.18, 0.001, 0.12],
    desc: '원작 下: 「本物に近い偽物、一寸見たのでは凡ての点が本物であった」, 그러나 표면에 「圓」 대신 「團」이 크게 — 「二十圓、十圓ではなくて、二十團、十團であった」. 花柳界 粋人의 장난감으로 유행한 실물 크기 장난감 지폐(大黒屋 주문, 正直堂 인쇄). 二十團(15.5×9.3cm) 위에 十團(14.2×8.5cm)을 엇갈려 놓음. 도안은 고증 추정. 상태: o.kind=\'20\'／\'10\' 이면 한 장만.',
    build: (o = {}) => {
      const g = new THREE.Group();
      if (o.kind !== '20') { const b = note(10, '단', 7); b.position.set(0.012, 0, 0.01); b.rotation.y = -0.12; g.add(b); }
      if (o.kind !== '10') { const a = note(20, '단', 8); a.position.set(-0.01, 0.0005, -0.006); a.rotation.y = 0.08; g.add(a); }
      return g;
    },
  });

  function boutenTex() {                 // 한국어판: 여덟 자씩 끊은 해독문, 줄마다 여덟째 글자 옆에 ● — 장난이야
    return TX('bouten', 360, 720, (x, w, h) => {
      agePaper(x, w, h, '#efe9da', 201, 5);
      const cols = ['고켄초에가서곧장', '쇼지키도에서장난', '감지폐를받아라이', '름은꼭다이코쿠야', '상점'];
      vwrite(x, cols, { right: w - 50, top: 40, size: 40, lh: 1.25, step: 52, hand: true, seed: 21, color: '#2a2a32' });
      x.fillStyle = '#16141a'; cols.forEach((c, i) => { if (Array.from(c).length < 8) return; x.beginPath(); x.arc(w - 50 - i * 52 + 26, 40 + 7 * 50 + 25, 7, 0, 7); x.fill(); });
      x.strokeStyle = 'rgba(60,60,70,.85)'; x.lineWidth = 2;
      vwrite(x, ['장난이야'], { right: 34, top: 330, size: 30, lh: 1.1, hand: true, seed: 4, color: '#3a3a44' });
      x.beginPath(); x.ellipse(34, 396, 24, 80, 0, 0, 7); x.stroke();
    });
  }
  R('bouten-kaidoku', {
    name: '친구가 ●를 찍은 해독문', room: '9 아침 6畳', kind: 'hand', size: [0.12, 0.001, 0.24],
    desc: '원작 下: 「この翻訳文を、もう一度翻訳する」 — 私는 작은 가나를 넣어 쓴 해독문 46자를 「八字ずつ飛ばして読む」, 즉 1·10·19·28·37·46번째 글자에 ●(원문의 검은 동그라미 傍点)를 찍어 보인다. 아홉 자씩 여섯 줄(「●ゴケンチョーショー ●ジキドーカラオモチ ●ャノサツヲウケトレ ●ウケトリニンノナハ ●ダイコクヤショーテ ●ン」)로 쓴 연필 메모, 왼쪽에 동그라미 친 「ゴジャウダン」(御冗談). 상태 없음.',
    build: () => grp(Q(0.12, 0.0003, 0.24, C.washi, 0, 0.00015, 0, { ink: false }), flat(0.12, 0.24, boutenTex(), 0, 0.0004, 0)),
  });

  R('henso-ippin', {
    name: '마쓰무라의 점원 차림 한 벌(벗어 둔 것)', room: '9 아침 6畳', kind: 'hand', size: [0.58, 0.1, 0.32],
    desc: '원작 中: 아침 10시, 머리맡의 「縞の着物に角帯を締めて、紺の前垂れをつけた」 商人風の男 = 松村(10엔으로 산 변장, 「どこかの番頭さん」 같은 모습). 개어 둔 갈색·감색 줄무늬 무명 着物, 감아 둔 博多풍 角帯, 끈 달린 紺 무명 앞치마. 고증 추정(무늬). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.38, 0.06, 0.3, 0x5a4a3a, -0.1, 0.03, 0, { t: 0.004, edges: false }), flat(0.37, 0.29, shimaTex('b', '#5a4a3a', '#3a3028', '#7a6a52'), -0.1, 0.0605, 0), vsheet(0.37, 0.055, shimaTex('b', '#5a4a3a', '#3a3028', '#7a6a52'), -0.1, 0.03, 0.1505));
      add(g, B(0.34, 0.012, 0.26, C.kon, -0.08, 0.066, 0.02, { t: 0.002, ry: 0.12 }), rod([0.07, 0.072, -0.08], [0.2, 0.005, -0.14], 0.003, 0xd8d0bc), rod([0.07, 0.072, 0.1], [0.22, 0.005, 0.16], 0.003, 0xd8d0bc));
      add(g, Y(0.05, 0.05, 0.1, C.obi, 0.24, 0.05, 0.0, { rx: HP, seg: 16 }), disc(0.049, TX('kakuobi', 64, 64, (x, w) => { x.fillStyle = '#5a4632'; x.fillRect(0, 0, w, w); x.strokeStyle = '#3a2a1e'; x.lineWidth = 2; for (let r = 6; r < 32; r += 5) { x.beginPath(); x.arc(32, 32, r, 0, 7); x.stroke(); } }), 0.24, 0.05, 0.0505, { rz: 0 }));
      g.children[g.children.length - 1].rotation.set(0, 0, 0);
      return g;
    },
  });

  R('kinba', {
    name: '밤 노점에서 산 도금 금니', room: '9 아침 6畳 / 7 縁日 밤거리', kind: 'hand', size: [0.06, 0.011, 0.05],
    desc: '원작 下: 松村는 가지런한 앞니에서 金歯 하나를 손끝으로 빼 보인다 — 「夜店で売っている、ブリキに鍍金をしたもので、ただ歯の上に冠せる丈けの代物」, 「たった二十銭」. 금니는 사람 눈을 끄니 훗날 찾는 자는 금니를 표식으로 삼을 것이라는 계산. 懐紙 위에 놓인 앞니 모양 양철 도금 덮개(벗겨진 자리에 양철 빛). 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, Q(0.06, 0.0006, 0.05, 0xf2efe6, 0, 0.0003, 0), Q(0.06, 0.0004, 0.001, 0xd8d4c8, 0, 0.0008, 0.0));
      const cap = new THREE.Group();
      cap.add(lathe([[0.0042, 0], [0.0046, 0.004], [0.0044, 0.008], [0.0034, 0.0098], [0, 0.0102]], C.gold, 0, 0, 0, { seg: 14, t: 0.0002, s: [1, 1, 0.55] }));
      cap.add(Q(0.002, 0.0016, 0.0008, C.tin, 0.0018, 0.004, 0.0022));
      cap.position.set(0.006, 0.0006, 0.002); cap.rotation.z = 0.1; g.add(cap);
      return g;
    },
  });

  R('shoujikidou-fuutou', {
    name: '쇼지키도 이름 박힌 봉투(친구의 서랍)', room: '9 아침 6畳', kind: 'hand', size: [0.09, 0.002, 0.2],
    desc: '게임 설정(원작 下의 後日譚을 물증으로 옮김): 私의 책상 抽斗 속 — 「神田區五軒町 活版石版印刷 正直堂」이 붉게 박힌 和封筒. 私가 먼 친척 正直堂에 돈을 빌리러 갔다가 인쇄 중인 장난감 지폐를 보고 장난을 꾸몄다는 고백의 증거. 봉투 문안은 고증 추정. 상태 없음.',
    build: () => grp(Q(0.09, 0.0012, 0.2, 0xe9dfc6, 0, 0.0006, 0, { ink: false }), flat(0.09, 0.2, TX('shoujikidou-env', 180, 400, (x, w, h) => {
      agePaper(x, w, h, '#e9dfc6', 211, 5);
      x.strokeStyle = 'rgba(170,50,36,.85)'; x.lineWidth = 2; x.strokeRect(10, 250, 54, 140);
      vwrite(x, ['쇼지키도'], { right: 37, top: 262, size: 24, weight: 'bold', color: '#aa3224' });
      vwrite(x, ['활판 석판 인쇄'], { right: 80, top: 280, size: 12, color: '#aa3224' });
      vwrite(x, ['간다구 고켄초'], { right: 100, top: 280, size: 12, color: '#aa3224' });
      x.fillStyle = 'rgba(60,40,20,.2)'; x.fillRect(0, 0, w, 24);
    }), 0, 0.0013, 0)),
  });
})();
