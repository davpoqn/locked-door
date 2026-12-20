// 〈D언덕의 헌책방〉 소품 — 원작: Ｄ坂の殺人事件 (江戸川乱歩, 1925). 근거: research/originals/16-d-zaka.md, design/themes/16-d-zaka.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0·y=0은 그 방 바닥.
// 매다는 전등과 지붕 위 物干은 밑면 y=0으로 만들고, 설계서 배치표의 「매다는 높이」·「설치 높이」에 올린다.
// 글자는 青空文庫 원문 표기 그대로. 원작에 없는 글자(간판 문구·가격·표제)는 설계서에 「고증 추정」으로 적었다.
// 다이쇼 시대의 가로 간판은 오른쪽에서 왼쪽으로 쓴다(右横書き) — htext(o.rtl).
(() => {
  const T = G.Toon;
  const ID = '16-d-zaka';
  G.PropLib.theme(ID, { title: 'D언덕의 헌책방', desc: '大正13년 9월 도쿄 D坂 — 언덕길 상점가의 헌책방(가게·六畳·부엌·마당·2층), 맞은편 카페 白梅軒, 一方口 뒷골목, 蕎麦屋 旭屋, 明智의 책 방' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, HP = PI / 2;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    sugi: 0x8a6a4c, sugiL: 0xb48a5c, susu: 0x5a4232, susuD: 0x3e2e23, hinoki: 0xd4b88c, tsuchi: 0xa8916c, shikkui: 0xe6e0d0,
    tatami: 0xc2ae78, heri: 0x2b2722, shoji: 0xece6d4, shojiOld: 0xe0d5b8, fusuma: 0xd8ccae, tataki: 0x6e6658, earth: 0x7a6e5e, mud: 0x4b3f33,
    kawara: 0x4a4c50, kawaraL: 0x62656a, itabei: 0x7d7466, urushi: 0x1f1915, ebonite: 0x1a1816, brass: 0xb08d4a, brassD: 0x7a6232,
    iron: 0x34312d, tin: 0x8c8f8c, milk: 0xefeee6, enamel: 0xf0efe8, marble: 0xe8e6e0, bent: 0x4a2e1e, cream: 0xe6dfc8, green: 0x46604e,
    wains: 0x5c3d24, ai: 0x2c3e63, aiD: 0x1f2a44, yukata: 0xeeeae0, washi: 0xd9c9a0, bRed: 0x6b2a24, bNavy: 0x2a3550, bGreen: 0x34472f,
    bBrown: 0x5c3d24, sumi: 0x151312, suzuri: 0x2a2a2c, hanshi: 0xf1ede2, copper: 0x9a5f3c, bamboo: 0xb39a5e, straw: 0xb49a62,
    paper: 0xece4cf, kraft: 0xb08a5a, white: 0xf1eee6, black: 0x161514, stone: 0x8b8880, stoneD: 0x6a6760, leaf: 0x3f5a38, leafD: 0x2f4a33,
    porcelain: 0xf2efe8, nickel: 0xb9b8b0, glassG: 0x6f8c7a,
  };
  const GLASS = T.mat(0xc9dadb, { transparent: true, opacity: 0.22, depthWrite: false });
  const BULB = T.mat(0xe6eeee, { transparent: true, opacity: 0.35, depthWrite: false });
  const MILK = T.mat(C.milk, { side: THREE.DoubleSide });
  const DARK = new THREE.MeshBasicMaterial({ color: 0x0b0a09 });
  const LIT = (c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });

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
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.004 : o.t, o.edges === true);
    return m;
  }
  // 회전체: 윤곽점을 아래→위로 맞춘다(외곽선 껍질이 안쪽을 덮지 않게)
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
  function plank(a, b, w, h, c, o = {}) {  // a→b 방향으로 길게 놓인 판(처마·지붕)
    const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, A.distanceTo(Bv)), o.mat || T.mat(c));
    m.position.copy(A).add(Bv).multiplyScalar(0.5); m.lookAt(Bv);
    m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.008 : o.t, o.edges !== false);
    return m;
  }
  const glass = (w, h, d, x, y, z, o) => T.box(w, h, d, 0, x, y, z, Object.assign({ mat: GLASS, ink: false, shadow: false }, o));
  const TX = (k, w, h, f) => T.canvasTex('dzaka-' + k, w, h, f);
  const TM = (c, tex) => T.mat(c, { map: tex });
  const vsheet = (w, h, tex, x, y, z, o) => T.sheet(w, h, tex, x, y, z, Object.assign({ ink: false }, o));        // 세운 면(+z)
  const flat = (w, d, tex, x, y, z, o = {}) => T.sheet(w, d, tex, x, y, z, Object.assign({ rx: -HP, ink: false }, o)); // 눕힌 면(+y), 윗변 -z
  function bsheet(w, h, matOpt, x, y, z, o = {}) {        // 빛을 안 받는 면(창밖·불빛)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(Object.assign({ side: THREE.DoubleSide }, matOpt)));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  const aSheet = (w, h, tex, x, y, z, o = {}) => bsheet(w, h, { map: tex, transparent: true, depthWrite: false, opacity: o.opacity === undefined ? 1 : o.opacity }, x, y, z, o);
  function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }

  // ---------- 글자·종이 ----------
  const MIN = '"Gowun Batang",serif';
  const GOTH = '"Gowun Dodum",sans-serif';
  function vtext(x, str, cx, top, size, o = {}) {   // 세로 한 줄
    x.fillStyle = o.color || '#1d1a17'; x.font = `${o.weight || ''} ${size}px ${o.font || MIN}`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    const lh = size * (o.lh || 1.05); let y = top + size / 2;
    for (const ch of str) {
      if (ch === ' ' || ch === '　') { y += lh; continue; }
      if (('ー「」『』（）〜' + '―…').includes(ch)) { x.save(); x.translate(cx, y); x.rotate(HP); x.fillText(ch, 0, 0); x.restore(); }
      else if ('、。'.includes(ch)) x.fillText(ch, cx + size * 0.3, y - size * 0.3);
      else x.fillText(ch, cx, y);
      y += lh;
    }
  }
  function htext(x, str, cx, cy, size, o = {}) {   // 가로 한 줄. o.rtl = 오른쪽→왼쪽(右横書き). 한글이 든 글은 번역 뒤 늘 왼쪽→오른쪽
    const ch = Array.from(str); if (o.rtl && !/[가-힣]/.test(str)) ch.reverse();
    x.fillStyle = o.color || '#1d1a17'; x.font = `${o.weight || ''} ${size}px ${o.font || MIN}`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    const step = size * (o.sp || 1.05), x0 = cx - ((ch.length - 1) * step) / 2;
    ch.forEach((c, i) => x.fillText(c, x0 + i * step, cy));
  }
  function agePaper(x, w, h, base, seed, n = 6, tone = '120,90,40') {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${tone},${0.03 + r() * 0.05})`; x.beginPath(); x.arc(r() * w, r() * h, 6 + r() * w * 0.14, 0, 7); x.fill(); }
  }
  function scribble(x, x0, y0, len, seed, color = 'rgba(30,26,22,.75)', vert = true) {   // 읽을 수 없는 잔글씨 한 줄
    const r = rng(seed); x.strokeStyle = color; x.lineWidth = 1.2; x.beginPath();
    let p = vert ? y0 : x0; x.moveTo(x0, y0);
    while (p < (vert ? y0 : x0) + len) { p += 2 + r() * 3; if (vert) x.lineTo(x0 + (r() - 0.5) * 5, p); else x.lineTo(p, y0 + (r() - 0.5) * 5); }
    x.stroke();
  }
  // 책등이 늘어선 면(헌책방 책장 한 칸)
  function spinesTex(k, seed) {
    return TX('spines-' + k, 512, 96, (x, w, h) => {
      const r = rng(seed), pal = ['#6b2a24', '#2a3550', '#34472f', '#5c3d24', '#7a6a4a', '#d9c9a0', '#8a7a5e', '#3a2c22', '#a08660', '#c9b48a'];
      x.fillStyle = '#120d0a'; x.fillRect(0, 0, w, h);
      let px = 1;
      while (px < w - 3) {
        const bw = 7 + Math.floor(r() * 20), bh = h * (0.62 + r() * 0.38), c = pal[Math.floor(r() * pal.length)];
        x.fillStyle = c; x.fillRect(px, h - bh, bw - 1, bh);
        x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(px + bw - 3, h - bh, 2, bh);
        x.fillStyle = 'rgba(255,240,210,.06)'; x.fillRect(px + 1, h - bh, 2, bh);
        if (r() > 0.35) { x.fillStyle = r() > 0.5 ? 'rgba(206,172,90,.8)' : 'rgba(235,225,200,.75)'; for (let j = 0; j < 4; j++) x.fillRect(px + bw / 2 - 1.5, h - bh + 8 + j * 6, 3, 4); }
        if (r() > 0.82) { x.fillStyle = '#efe9da'; x.fillRect(px + 1, h - 18, bw - 3, 9); }   // 値札
        px += bw + (r() > 0.88 ? 5 : 0);
      }
    });
  }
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
  function tileTex() {     // いぶし瓦 줄
    return TX('kawara', 256, 128, (x, w, h) => {
      x.fillStyle = '#4a4c50'; x.fillRect(0, 0, w, h);
      for (let j = 0; j < 4; j++) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, j * 32 + 28, w, 4); }
      for (let i = 0; i < w; i += 32) for (let j = 0; j < 4; j++) { x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(i + (j % 2) * 16, j * 32, 3, 28); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(i + (j % 2) * 16 + 26, j * 32, 4, 28); }
    });
  }
  function signTex(k, text, o = {}) {   // 나무 간판(가로 rtl 또는 세로)
    return TX('sign-' + k, o.w || 512, o.h || 128, (x, w, h) => {
      x.fillStyle = o.bg || '#5a4232'; x.fillRect(0, 0, w, h);
      if (o.grain !== false) { const r = rng(o.seed || 3); x.strokeStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 14; i++) { x.beginPath(); const yy = r() * h; x.moveTo(0, yy); x.lineTo(w, yy + (r() - 0.5) * 6); x.stroke(); } }
      x.strokeStyle = o.frame || 'rgba(20,14,10,.8)'; x.lineWidth = Math.max(4, h * 0.05); x.strokeRect(3, 3, w - 6, h - 6);
      if (o.vert) vtext(x, text, w / 2, h * 0.08, Math.min(w * 0.7, (h * 0.84) / Array.from(text).length), { color: o.fg || '#f1e8d0', weight: 'bold' });
      else htext(x, text, w / 2, h * (o.sub ? 0.42 : 0.53), Math.min(h * 0.62, (w * 0.86) / Array.from(text).length), { color: o.fg || '#f1e8d0', weight: 'bold', rtl: o.rtl !== false });
      if (o.sub) htext(x, o.sub, w / 2, h * 0.82, h * 0.18, { color: o.fg || '#f1e8d0', rtl: o.rtl !== false });
    });
  }

  // ======================================================================
  // 1. カフェ 白梅軒 — 上
  // ======================================================================
  function nightViewTex() {      // 지정석과 마주 보는 서쪽 창으로 헌책방과 안쪽 장지가 보인다.
    return TX('nightview', 512, 256, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#16181e'); g.addColorStop(0.6, '#24252a'); g.addColorStop(1, '#2e2a24');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#0d0e11'; x.fillRect(0, 40, w, 150);                 // 건물 줄
      [[30, 96], [126, 72], [198, 116], [314, 72], [386, 96]].forEach(([sx, sw], i) => {
        x.fillStyle = '#1b1b1e'; x.fillRect(sx, 30, sw, 12);
        x.fillStyle = i === 2 ? 'rgba(234,196,118,.95)' : 'rgba(214,170,100,.45)'; x.fillRect(sx + 4, 104, sw - 8, 76);
        x.fillStyle = 'rgba(40,30,20,.6)'; for (let k = 0; k < 6; k++) x.fillRect(sx + 6 + k * (sw - 12) / 6, 108, 3, 70);
      });
      // The middle of the backdrop is occluded by the entrance panel.
      // Keep the closed inner shoji and the old book stacks in the
      // seated narrator's line of sight. No additional signs or people.
      const r=rng(1516);
      const rect=(a,b,u,v,c)=>{x.fillStyle=c;x.fillRect(a,b,u,v)};
      rect(0,186,w,70,'#25232a');rect(16,32,180,154,'#1d1719');
      rect(24,38,164,42,'#534238');
      for(let a=25;a<186;a+=4)rect(a,38,2.7,42,'#141620');
      rect(13,76,186,11,'#12141c');
      for(let a=14;a<197;a+=6)rect(a,79,4,1.5,'#786456');
      const gold=x.createLinearGradient(0,97,0,186);
      gold.addColorStop(0,'#63452f');gold.addColorStop(.26,'#f9cb78');gold.addColorStop(1,'#93613a');
      rect(20,97,170,81,gold);
      for(const u of [25,145]){
        rect(u,104,40,76,'#25191a');
        for(let b=120;b<181;b+=14){
          for(let a=u+2;a<u+37;){
            const n=1+r()*2.8,h=7+r()*5;
            rect(a,b-h,n,h,['#9c6e44','#644b39','#a55a42','#5c5549','#be985f'][Math.floor(r()*5)]);
            if(r()>.35)rect(a,b-h+2,n,.7,'#efca8e');
            a+=n+.65;
          }
          rect(u-1,b,42,1.2,'#967248');
        }
      }
      rect(74,116,62,59,'#392519');rect(77,119,56,52,'#dcc590');
      for(let a=82;a<134;a+=6)rect(a,119,1,52,'#755d40');
      for(let b=127;b<171;b+=9)rect(77,b,56,1,'#785639');
      rect(103,116,3,59,'#352219');rect(71,175,65,4,'#5f432f');
      for(const a of [20,66,139,187])rect(a,94,3,90,'#281a18');
      rect(10,182,193,3,'#483028');rect(14,186,180,2,'#967050');
      const spill=x.createLinearGradient(0,186,0,242);
      spill.addColorStop(0,'#d597489c');spill.addColorStop(1,'#7d584000');
      rect(30,186,154,56,spill);
      for(let i=0;i<175;i++)rect(15+r()*179,187+r()*46,3+r()*13,.9,i%2?'#14182444':'#f3c98525');
      x.fillStyle = '#0a0a0b'; x.fillRect(330, 20, 5, 170); x.fillStyle = 'rgba(255,230,170,.8)'; x.beginPath(); x.arc(342, 60, 3, 0, 7); x.fill();
    });
  }
  function glassLetterTex(k, text) {     // 유리에 그린 금문자. 바깥에서 오른쪽→왼쪽으로 읽히게 쓰고, 안에서는 거울상으로 보인다
    return TX('glassletter-' + k, 512, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.save(); x.translate(w, 0); x.scale(-1, 1);
      htext(x, text, w / 2, h / 2, 80, { color: 'rgba(196,160,80,.92)', weight: 'bold', rtl: true, sp: 1.25 });
      x.restore();
    });
  }
  R('hakubaiken-mado', {
    name: '하쿠바이켄 가게 앞면(안쪽)', room: '1 白梅軒', kind: 'wall', size: [5.46, 3, 0.17], role: '장치',
    desc: '원작 上: 私의 지정석은 길에 면한 테이블, 창으로 큰길 건너 「丁度真向う」의 헌책방을 본다. 3間 앞면 — 서쪽 창(지정석 앞)·가운데 유리문·동쪽 창, 창대 0.75m·머리 2.5m, 녹색 페인트 틀과 판 징두리, 위 채광창에 거울상 금문자 「白梅軒」「洋食喫茶」(문구 둘째는 고증 추정). 창밖에 길 건너 헌책방 줄의 밤 풍경(가운데 古本屋의 노란 불빛과 안쪽 無窓 障子)을 그려 넣었다. 상태: o.view=false 면 창밖 그림을 뺀다(실제 거리 공간을 붙일 때).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 5.46, H = 3.0, fr = C.green;
      const plaster=0xae997d;
      add(g, B(W, H - 2.56, 0.12, plaster, 0, 2.78, 0.06), B(0.3, 2.56, 0.12, plaster, -2.58, 1.28, 0.06), B(0.3, 2.56, 0.12, plaster, 2.58, 1.28, 0.06));
      [-1, 1].forEach((s) => {
        const cx = s * 1.48;
        add(g, B(1.9, 0.75, 0.1, C.wains, cx, 0.375, 0.05), S(0.8, 0.45, 0.012, 0x4f3420, cx - 0.47, 0.38, 0.106), S(0.8, 0.45, 0.012, 0x4f3420, cx + 0.47, 0.38, 0.106));
        add(g, B(1.98, 0.04, 0.17, fr, cx, 0.77, 0.085), B(0.06, 1.8, 0.1, fr, cx - 0.98, 1.66, 0.05), B(0.06, 1.8, 0.1, fr, cx + 0.98, 1.66, 0.05));
        add(g, B(1.9, 0.05, 0.08, fr, cx, 2.06, 0.05), B(0.04, 1.27, 0.07, fr, cx, 1.42, 0.05), B(0.03, 0.42, 0.06, fr, cx - 0.32, 2.29, 0.05), B(0.03, 0.42, 0.06, fr, cx + 0.32, 2.29, 0.05));
        add(g, glass(1.88, 1.76, 0.006, cx, 1.66, 0.05));
        g.add(aSheet(1.2, 0.3, glassLetterTex(s < 0 ? 'a' : 'b', s < 0 ? '하쿠바이켄' : '양식다방'), cx, 2.29, 0.056));
        g.add(Y(0.008, 0.008, 1.96, C.brass, cx, 2.5, 0.12, { rz: HP }));
        [-1, 1].forEach((t) => g.add(B(0.16, 1.5, 0.03, 0xb7ae99, cx + t * 0.86, 1.72, 0.125, { t: 0.003 })));
      });
      add(g, B(W - 0.6, 0.06, 0.12, fr, 0, 2.53, 0.06), B(0.04, 2.5, 0.1, fr, -0.51, 1.25, 0.05), B(0.04, 2.5, 0.1, fr, 0.51, 1.25, 0.05));
      const d = grp(B(0.96, 2.2, 0.045, fr, 0, 1.1, 0, { t: 0.005 }), S(0.82, 0.78, 0.012, C.wains, 0, 0.5, 0.027), glass(0.8, 1.15, 0.006, 0, 1.5, 0.024), S(0.03, 0.22, 0.012, C.brass, 0.38, 1.05, 0.03));
      d.position.z = 0.06; g.add(d);
      add(g, glass(0.96, 0.26, 0.006, 0, 2.38, 0.05), B(0.96, 0.04, 0.08, fr, 0, 2.23, 0.05));
      if (o.view !== false) g.add(bsheet(W - 0.62, 2.0, { map: nightViewTex() }, 0, 1.6, 0.004));
      return g;
    },
  });

  function veinTex() {
    return TX('marble', 256, 256, (x, w, h) => {
      x.fillStyle = '#e8e6e0'; x.fillRect(0, 0, w, h); const r = rng(17);
      x.strokeStyle = 'rgba(120,120,128,.35)';
      for (let i = 0; i < 9; i++) { x.lineWidth = 0.6 + r() * 1.6; x.beginPath(); let px = r() * w, py = 0; x.moveTo(px, py); while (py < h) { py += 10 + r() * 20; px += (r() - 0.5) * 40; x.lineTo(px, py); } x.stroke(); }
      x.fillStyle = 'rgba(90,70,40,.12)'; x.beginPath(); x.arc(170, 120, 18, 0, 7); x.fill();   // 커피 잔 자국
    });
  }
  R('hakubaiken-table', {
    name: '카페 대리석 탁자', room: '1 白梅軒', kind: 'floor', size: [0.9, 0.87, 0.6], role: '분위기',
    desc: '다이쇼 카페의 흰 대리석 상판 탁자(0.9 × 0.6m, 높이 0.73m), 짙은 갈색 다리와 H자 가로대. 위에 유리 설탕 단지·놋쇠 재떨이·세운 메뉴 카드. 잔 자국이 남은 상판. 고증 추정(원작 上: 길에 면한 늘 앉는 테이블). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), top = 0.73;
      add(g, B(0.9, 0.025, 0.6, C.marble, 0, top - 0.0125, 0, { t: 0.004 }), flat(0.88, 0.58, veinTex(), 0, top + 0.001, 0), B(0.8, 0.07, 0.5, C.bent, 0, top - 0.06, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(Y(0.016, 0.022, top - 0.09, C.bent, sx * 0.36, (top - 0.09) / 2, sz * 0.21, { seg: 10 })));
      add(g, rod([-0.36, 0.16, 0], [0.36, 0.16, 0], 0.01, C.bent), rod([-0.36, 0.16, -0.21], [-0.36, 0.16, 0.21], 0.01, C.bent), rod([0.36, 0.16, -0.21], [0.36, 0.16, 0.21], 0.01, C.bent));
      g.add(lathe([[0.03, 0], [0.04, 0.01], [0.042, 0.06], [0.03, 0.075], [0.032, 0.085], [0, 0.09]], 0, 0.3, top, -0.15, { mat: GLASS, ink: false }));
      add(g, ball(0.012, C.brass, 0.3, top + 0.096, -0.15), sY(0.045, 0.04, 0.015, C.brass, -0.28, top + 0.0075, -0.16));
      const card = grp(S(0.1, 0.14, 0.004, 0xeee6d2, 0, 0.07, 0)); card.position.set(0.05, top, -0.24); card.rotation.x = -0.15; g.add(card);
      return at(g, -0.15, top + 0.01, 0.12);
    },
  });

  function caneTex() {
    return TX('cane', 128, 128, (x, w, h) => {
      x.fillStyle = '#c9a76a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,55,25,.55)'; x.lineWidth = 2;
      for (let i = -h; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i + h, 0); x.lineTo(i, h); x.stroke(); }
      x.fillStyle = 'rgba(40,25,10,.5)'; for (let i = 4; i < w; i += 8) for (let j = 4; j < h; j += 8) x.fillRect(i - 1, j - 1, 2, 2);
    });
  }
  R('kyokumoku-isu', {
    name: '휜 나무 의자', room: '1 白梅軒', kind: 'floor', size: [0.44, 0.9, 0.48], role: '분위기',
    desc: '다이쇼 카페의 흔한 曲木椅子(토네트 14번형): 둥근 등나무 엮음 좌판(높이 0.46m), 증기로 휜 너도밤나무 등받이 고리 두 겹, 다리 고리. 짙은 갈색 니스. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = C.bent, sy = 0.46;
      add(g, Y(0.2, 0.2, 0.022, c, 0, sy, 0.02, { seg: 24 }), M(new THREE.CircleGeometry(0.185, 24), TM(0xc9a76a, caneTex()), 0, sy + 0.0115, 0.02, { rx: -HP, ink: false }), tor(0.2, 0.011, c, 0, sy, 0.02, { rx: HP, ts: 28 }));
      [-1, 1].forEach((s) => {
        g.add(rod([s * 0.15, sy - 0.01, 0.15], [s * 0.19, 0, 0.21], 0.013, c));
        g.add(rod([s * 0.15, 0, -0.22], [s * 0.14, sy, -0.15], 0.013, c));
        g.add(rod([s * 0.14, sy, -0.15], [s * 0.15, 0.75, -0.2], 0.012, c));
        g.add(rod([s * 0.09, sy + 0.01, -0.17], [s * 0.1, 0.66, -0.19], 0.009, c));
      });
      add(g, tor(0.15, 0.012, c, 0, 0.75, -0.2, { arc: PI }), tor(0.1, 0.009, c, 0, 0.66, -0.19, { arc: PI }), tor(0.19, 0.008, c, 0, 0.2, 0, { rx: HP, ts: 28 }));
      return at(g, 0, sy + 0.02, 0.02);
    },
  });

  R('hiyashi-coffee', {
    name: '냉커피 한 잔', room: '1 白梅軒', kind: 'hand', size: [0.14, 0.2, 0.15], role: '분위기',
    desc: '원작 上 「冷しコーヒー」 — 私는 한 잔을 10분 걸려 마시며 싼 커피를 리필한다. 얼음 상자에 식힌 커피를 두꺼운 유리컵에, 얼음 한 조각·밀짚 빨대(麦わら)·긴 숟가락, 받침 접시. 고증 추정. 상태: o.empty 이면 바닥에 조금만 남는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), lv = o.empty ? 0.006 : 0.1;
      // Three spent glasses at the narrator's place, one investigation.
      // The ashtray is tucked just behind the first saucer. Keep the
      // fourth glass and Akechi's order separate on the other side.
      if (o.empty) {
        const batch = grp();
        const shell = lathe([[.03,.01],[.034,.012],[.038,.13],[.04,.132],[.036,.132],[.032,.02],[0,.02]],0,0,0,0,{mat:GLASS,ink:false,seg:24});
        const cup=grp();
        add(cup, sY(.069,.065,.01,C.porcelain,0,.005,0,{seg:24,ink:false}),shell,
          sY(.031,.029,lv,0x3c2214,0,.02+lv/2,0,{seg:24,ink:false}),
          tor(.038,.0011,0xc6d3ce,0,.131,0,{rx:HP,ts:24,ink:false}),
          tor(.031,.0012,0x895132,0,.02+lv,0,{rx:HP,ts:24,ink:false}),
          rod([.008,.023,0],[.023,.185,.03],.0028,0xc3a06d,{ink:false}));
        // The room already has two decorative glasses and one active
        // glass. Only reconstruct that set on the isolated work surface.
        cup.position.set(.024,.001,0);batch.add(cup);
        batch.addEventListener('added',function arrange(){
          batch.removeEventListener('added',arrange);
          if(batch.userData.spaceEntry||!batch.userData.propDef)return;
          const row=G.Space?.debug?.room?.props?.filter(p=>p.model==='hiyashi-coffee'&&p.opts?.empty);
          const slots=row?.length===3?row.map(p=>p.at):[[.85,.5],[.98,.72],[1.12,.46]];
          slots.forEach(([x,z],i)=>{
            const item=i?cup.clone():cup;
            item.position.set(x-slots[0][0]+.024,.001,z-slots[0][1]);
            if(i)batch.add(item);
          });
          const box=new THREE.Box3().setFromObject(batch);
          const center=box.getCenter(new THREE.Vector3());
          const span=box.getSize(new THREE.Vector3());
          const ratio=.186/Math.max(span.x,span.z);
          batch.position.sub(center).multiplyScalar(ratio);
          batch.scale.setScalar(ratio);
        });
        return batch;
      }
      add(g, sY(0.07, 0.065, 0.01, C.porcelain, 0, 0.005, 0, { seg: 24 }));
      g.add(lathe([[0.03, 0.01], [0.034, 0.012], [0.038, 0.13], [0.04, 0.132], [0.036, 0.132], [0.032, 0.02], [0, 0.02]], 0, 0, 0, 0, { mat: GLASS, ink: false, seg: 18 }));
      add(g, sY(0.031, 0.029, lv, 0x2b1a10, 0, 0.02 + lv / 2, 0, { seg: 16, ink: false }));
      const ice=T.mat(0xcdd7cd,{transparent:true,opacity:.79,depthWrite:false});
      g.add(S(.022,.018,.022,0xdfeef2,-.01,.02+lv-.002,.005,{mat:ice,ink:false,rz:.24,ry:.41}));
      g.add(tor(.038,.0011,0xc6d3ce,0,.131,0,{rx:HP,ts:24,ink:false}));
      g.add(tor(.03,.0014,0x985631,0,.02+lv,0,{rx:HP,ts:24,ink:false}));
      add(g, rod([0.008, 0.03, 0], [0.03, 0.2, 0.02], 0.0035, 0xd8c07a), rod([-0.01, 0.02, 0.005], [-0.035, 0.17, 0.03], 0.002, C.nickel), S(0.012, 0.003, 0.02, C.nickel, -0.037, 0.171, 0.032, { t: 0.001 }));
      add(g, S(0.025, 0.004, 0.012, 0xf3f0e6, 0.05, 0.012, 0.045, { t: 0.001 }));    // 설탕 각
      return g;
    },
  });

  function clockDial(h, m) {
    return TX('dial-' + h + '-' + m, 512, 512, (x) => {
      x.scale(2,2);
      x.fillStyle = '#efe9d8'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
      x.strokeStyle = '#2a2622'; x.lineWidth = 2; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke();
      x.fillStyle = '#1d1a17'; x.font = `bold 30px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      const RN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2 - HP; x.save(); x.translate(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); x.font = `bold 22px ${MIN}`; x.fillText(RN[i], 0, 0); x.restore(); }
      for (let i = 0; i < 60; i++) { const a = (i / 60) * PI * 2; x.fillRect(128 + Math.cos(a) * 108 - 1, 128 + Math.sin(a) * 108 - 1, 2, 2); }
      const hand = (ang, len, wd) => { x.save(); x.translate(128, 128); x.rotate(ang); x.fillStyle = '#111'; x.beginPath(); x.moveTo(-wd / 2, 10); x.lineTo(0, -len); x.lineTo(wd / 2, 10); x.fill(); x.restore(); };
      hand((((h % 12) + m / 60) / 12) * PI * 2, 57, 13); hand((m / 60) * PI * 2, 82, 9);
      x.beginPath(); x.arc(128, 128, 6, 0, 7); x.fill();
      x.beginPath(); x.arc(92, 160, 4, 0, 7); x.arc(164, 160, 4, 0, 7); x.fill();       // 태엽 구멍
    });
  }
  R('hachikaku-dokei', {
    name: '팔각 벽시계', room: '1 白梅軒', kind: 'wall', size: [0.39, 0.83, 0.09], role: '단서',
    desc: '원작 上: 明智가 들어왔을 때 私가 우연히 시계를 보았다 — 8시 반쯤. 다이쇼의 흔한 八角 괘종시계(문자판 지름 약 26cm, 로마 숫자), 아래 진자 상자의 유리창으로 놋쇠 진자가 보인다. 판 중심 2.1m. 고증 추정(시계 모양). 상태: o.time=[시,분] (기본 [8,30]), o.pendulum 진자 기울기(라디안).',
    build: (o = {}) => {
      const g = new THREE.Group(), [h, m] = o.time || [8, 30], cy = 2.1, wd = 0x4a2e1e;
      add(g, M(new THREE.CylinderGeometry(0.21, 0.21, 0.06, 8).rotateY(PI / 8).rotateX(HP), wd, 0, cy, 0.03, { t: 0.005, edges: true }), Y(0.17, 0.17, 0.02, 0x3a2416, 0, cy, 0.065, { rx: HP, seg: 24 }));
      add(g, M(new THREE.CircleGeometry(0.13, 32), TM(0xffffff, clockDial(h, m)), 0, cy, 0.077, { ink: false }), tor(0.135, 0.008, C.brass, 0, cy, 0.077, { ts: 32 }), M(new THREE.CircleGeometry(0.135, 32), GLASS, 0, cy, 0.085, { ink: false }));
      add(g, B(0.26, 0.38, 0.08, wd, 0, cy - 0.38, 0.04), B(0.18, 0.26, 0.004, 0x2a1a10, 0, cy - 0.39, 0.081, { ink: false }), glass(0.18, 0.26, 0.004, 0, cy - 0.39, 0.084));
      const pd = grp(sY(0.002, 0.002, 0.2, C.brassD, 0, -0.1, 0, { ink: false }), Y(0.03, 0.03, 0.006, C.brass, 0, -0.2, 0, { rx: HP, seg: 18, t: 0.002 }));
      pd.position.set(0, cy - 0.27, 0.075); pd.rotation.z = o.pendulum || 0.12; g.add(pd);
      add(g, B(0.3, 0.03, 0.09, wd, 0, cy - 0.585, 0.045), B(0.3, 0.03, 0.09, wd, 0, cy - 0.185, 0.045), ball(0.02, wd, 0, cy - 0.62, 0.045));
      return g;
    },
  });

  R('hakubaiken-counter', {
    name: '하쿠바이켄 카운터', room: '1 白梅軒', kind: 'floor', size: [2.5, 1.43, 0.64], role: '분위기',
    desc: '다이쇼 카페의 판벽 카운터(길이 2.4m, 높이 0.97m): 위에 유리 진열장(샌드위치·카스텔라), 니켈 커피 항아리, 포갠 커피잔, 놋쇠 금전등록기. 뒤에서 ウエトレス들이 「おかしいわねえ」 하며 소문을 나눈다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), w = C.wains;
      add(g, B(2.4, 0.9, 0.55, w, 0, 0.5, 0), B(2.4, 0.08, 0.5, 0x2a1d14, 0, 0.04, 0), B(2.5, 0.04, 0.64, 0x7b5634, 0, 0.97, 0.02));
      for (let i = 0; i < 4; i++) g.add(S(0.5, 0.6, 0.014, 0x4f3420, -0.9 + i * 0.6, 0.5, 0.282, { t: 0.003 }));
      add(g, B(0.9, 0.02, 0.42, 0x3a2416, -0.65, 1.0, -0.02), glass(0.88, 0.3, 0.4, -0.65, 1.16, -0.02), B(0.9, 0.02, 0.42, 0x3a2416, -0.65, 1.32, -0.02));
      [[-0.95, 0], [-0.8, 0.05], [-0.62, -0.05], [-0.46, 0.04]].forEach(([x, z], i) => { const p = i % 2 ? S(0.1, 0.05, 0.08, 0xe5c477, x, 1.04, z) : S(0.12, 0.035, 0.07, 0xefe6cf, x, 1.03, z); g.add(p); });
      g.add(lathe([[0.1, 0], [0.11, 0.02], [0.11, 0.32], [0.08, 0.38], [0.03, 0.42], [0.035, 0.46], [0, 0.46]], C.nickel, 0.35, 0.99, -0.08, { t: 0.003 }));
      add(g, rod([0.35, 1.07, 0.02], [0.35, 1.05, 0.08], 0.01, C.brass), ball(0.018, C.black, 0.35, 1.46, -0.08));
      for (let i = 0; i < 3; i++) add(g, sY(0.06, 0.055, 0.008, C.porcelain, 0.7, 1.0 + i * 0.06, 0.05), sY(0.04, 0.032, 0.05, C.porcelain, 0.7, 1.033 + i * 0.06, 0.05));
      add(g, B(0.3, 0.22, 0.28, C.brass, 1.0, 1.1, -0.05, { t: 0.004 }), B(0.26, 0.08, 0.12, C.brassD, 1.0, 1.24, -0.03), S(0.22, 0.03, 0.1, 0xe8e0c8, 1.0, 1.17, 0.1, { rx: -0.6 }));
      return at(g, 0.05, 1.0, 0.15);
    },
  });

  R('takujo-senpuki', {
    name: '탁상 선풍기', room: '1 白梅軒', kind: 'floor', size: [0.32, 0.45, 0.27], role: '분위기',
    desc: '「蒸し暑い晩」의 카페 카운터 위 놋쇠 날개 卓上 扇風機(1920년대형): 무쇠 받침, 검은 모터 몸통, 날개 넷, 철사 덮개. 고증 추정. 상태: o.on 이면 날개가 흐릿한 원판이 된다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.11, 0.13, 0.03, C.iron, 0, 0.015, 0), Y(0.018, 0.022, 0.16, C.iron, 0, 0.11, 0), lathe([[0.07, 0], [0.075, 0.05], [0.06, 0.12], [0, 0.13]], C.black, 0, 0.27, -0.06, { rx: HP, seg: 16 }));
      if (o.on) g.add(M(new THREE.CircleGeometry(0.13, 24), T.mat(C.brass, { transparent: true, opacity: 0.5 }), 0, 0.27, 0.08, { ink: false }));
      else for (let i = 0; i < 4; i++) { const b = S(0.05, 0.12, 0.006, C.brass, 0, 0.065, 0, { t: 0.002 }); const p = grp(b); p.position.set(0, 0.27, 0.075); p.rotation.z = (i / 4) * PI * 2 + 0.3; b.rotation.y = 0.35; g.add(p); }
      add(g, tor(0.15, 0.004, C.brassD, 0, 0.27, 0.095, { ts: 32 }), tor(0.15, 0.004, C.brassD, 0, 0.27, 0.06, { ts: 32 }));
      for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2; g.add(rod([Math.cos(a) * 0.15, 0.27 + Math.sin(a) * 0.15, 0.06], [Math.cos(a) * 0.15, 0.27 + Math.sin(a) * 0.15, 0.095], 0.002, C.brassD, { ink: false })); }
      g.add(ball(0.015, C.brass, 0, 0.27, 0.1));
      return g;
    },
  });

  R('kafe-tou', {
    name: '카페 젖빛 사발갓 펜던트', room: '1 白梅軒', kind: 'floor', size: [0.36, 1.0, 0.36], role: '분위기',
    desc: '천장 3.0m에서 놋쇠 관으로 내려온 젖빛 유리 사발갓(지름 36cm) 전등. 밑면 y=0, 매다는 높이 2.0m. 고증 추정. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.06, 0.07, 0.03, C.brassD, 0, 0.985, 0), Y(0.008, 0.008, 0.76, C.brass, 0, 0.6, 0), lathe([[0, 0], [0.03, 0.02], [0.035, 0.05], [0.02, 0.07], [0, 0.07]], C.brass, 0, 0.17, 0));
      g.add(lathe([[0, 0], [0.08, 0.008], [0.14, 0.04], [0.175, 0.1], [0.18, 0.15], [0.17, 0.155]], 0, 0, 0, 0, { mat: o.lit ? LIT(0xfff3d6) : MILK, seg: 24, t: 0.003 }));
      add(g, tor(0.178, 0.006, C.brass, 0, 0.15, 0, { rx: HP, ts: 28 }), rod([-0.17, 0.155, 0], [0, 0.2, 0], 0.003, C.brass), rod([0.17, 0.155, 0], [0, 0.2, 0], 0.003, C.brass));
      if (o.lit) g.add(T.glow(0xffe2a0, 0.06, 0.06, 0.06, 0, 0.11, 0));
      return g;
    },
  });

  // ======================================================================
  // 2. D坂 大通り — 上
  // ======================================================================
  // 2층 長屋 가게 앞면(벽 소품): 아래층 개구부·差鴨居·小壁·瓦 庇·2층 벽과 창·2층 처마
  function machiya(W, o = {}) {
    const g = new THREE.Group(), post = o.post || C.susu, wall = o.wall || C.tsuchi;
    const tile = TM(C.kawara, tileTex());
    [-1, 1].forEach((s) => g.add(L(0.12, 5.6, 0.12, post, s * (W / 2 - 0.06), 2.8, 0.06)));
    add(g, L(W, 0.2, 0.14, post, 0, 2.3, 0.07), L(W - 0.24, 0.45, 0.05, wall, 0, 2.625, 0.025));
    g.add(plank([0, 2.98, 0.02], [0, 2.74, 0.95], W + 0.1, 0.06, 0, { mat: tile, t: 0.01 }));
    add(g, L(W + 0.1, 0.06, 0.06, C.kawaraL, 0, 2.72, 0.96), L(W + 0.1, 0.05, 0.05, C.kawara, 0, 3.0, 0.03));
    for (let i = 0; i <= Math.round(W / 0.9); i++) g.add(plank([-W / 2 + (i * W) / Math.round(W / 0.9), 2.88, 0.04], [-W / 2 + (i * W) / Math.round(W / 0.9), 2.7, 0.9], 0.04, 0.05, C.susuD, { t: 0.004 }));
    add(g, L(W - 0.24, 2.5, 0.05, wall, 0, 4.3, 0.025), L(W, 0.08, 0.1, post, 0, 3.08, 0.05));
    if (o.ita !== false) g.add(B(W - 0.24, 0.9, 0.02, C.sugi, 0, 3.55, 0.06, { t: 0.004 }));            // 2층 아래 下見板
    for (let i = 0; i < 5; i++) g.add(B(0.1, 0.1, 0.6, post, -W / 2 + 0.3 + (i * (W - 0.6)) / 4, 5.48, 0.3, { t: 0.006 }));   // 出桁
    add(g, L(W + 0.1, 0.12, 0.1, post, 0, 5.56, 0.6), plank([0, 5.95, 0.02], [0, 5.64, 0.85], W + 0.2, 0.07, 0, { mat: tile, t: 0.01 }), L(W + 0.2, 0.07, 0.07, C.kawaraL, 0, 5.62, 0.86));
    return g;
  }
  function koushiWin(W, H, y, o = {}) {    // 2층 창: o.fixed = 붙박이 竪繁格子, 아니면 유리 장지 + 난간
    const g = new THREE.Group(), fr = o.fr || C.susu;
    add(g, B(W + 0.08, 0.06, 0.14, fr, 0, y - H / 2 - 0.03, 0.07), B(W + 0.08, 0.06, 0.14, fr, 0, y + H / 2 + 0.03, 0.07), B(0.05, H, 0.12, fr, -W / 2 - 0.015, y, 0.06), B(0.05, H, 0.12, fr, W / 2 + 0.015, y, 0.06));
    g.add(bsheet(W, H, { color: o.lit ? 0xd9b878 : 0x141418 }, 0, y, 0.054));
    if (o.fixed) { const n = Math.round(W / 0.06); for (let i = 1; i < n; i++) g.add(B(0.025, H, 0.04, fr, -W / 2 + (i * W) / n, y, 0.12, { t: 0.003, edges: false })); g.add(B(W, 0.03, 0.045, fr, 0, y, 0.125, { t: 0.003 })); }
    else { g.add(glass(W, H, 0.004, 0, y, 0.07)); for (let i = 1; i < 4; i++) g.add(B(0.02, H, 0.03, C.hinoki, -W / 2 + (i * W) / 4, y, 0.075, { t: 0.002 })); add(g, B(W + 0.1, 0.04, 0.05, fr, 0, y - H / 2 + 0.25, 0.2), B(0.04, 0.3, 0.04, fr, -W / 2, y - H / 2 + 0.12, 0.2), B(0.04, 0.3, 0.04, fr, W / 2, y - H / 2 + 0.12, 0.2)); }
    return g;
  }
  function shopInsideTex(k, kind) {     // 열린 아래층 너머의 가게 안(그림)
    return TX('inside-' + k, 256, 128, (x, w, h) => {
      x.fillStyle = '#2a2018'; x.fillRect(0, 0, w, h);
      const r = rng(k.length * 7 + 3);
      if (kind === 'books') {
        for (let j = 0; j < 6; j++) for (let i = 0; i < 40; i++) { x.fillStyle = ['#6b2a24', '#2a3550', '#5c3d24', '#a08660', '#d9c9a0', '#34472f'][Math.floor(r() * 6)]; x.fillRect(i * 6.4, 6 + j * 15, 5, 13); }
        x.fillStyle = 'rgba(255,210,130,.35)'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#e8dfc8'; x.fillRect(150, 40, 26, 62); x.fillStyle = 'rgba(40,30,20,.8)'; for (let i = 0; i < 6; i++) x.fillRect(152 + i * 4, 58, 2, 26);
      } else {
        x.fillStyle = 'rgba(255,214,150,.3)'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(30,22,16,.7)'; x.fillRect(i * 30 + 6, 20 + r() * 20, 16, 60); }
      }
    });
  }
  R('furuhonya-omote', {
    name: '헌책방 앞면(두 간 반)', room: '2 D坂 큰길', kind: 'wall', size: [4.75, 6.06, 0.98], role: '구조',
    desc: '원작 上 「二間半間口」의 좁은 가게, 2층 앞쪽 창에 붙박이 格子. 다이쇼 長屋 상점의 出桁 2층 앞면: 아래층은 통째로 열린 가게(差鴨居 높이 2.2m), 瓦 庇 위 屋根看板 「古本」·「賣買」(右横書き, 문구는 고증 추정), 2층 竪繁格子 붙박이창. 상태: o.closed 이면 表の戸(板戸 넉 짝)를 닫는다, o.inside=false 면 열린 가게 안 그림을 뺀다(가게 공간을 붙일 때), o.lit 이면 2층 창이 밝다.',
    build: (o = {}) => {
      const W = 4.55, g = machiya(W);
      g.add(koushiWin(2.4, 0.9, 4.25, { fixed: true, lit: o.lit }));
      const sg = grp(B(1.7, 0.5, 0.05, C.susu, 0, 0.25, 0), vsheet(1.6, 0.42, signTex('furuhon', '헌책', { sub: '사고팝니다', w: 512, h: 128 }), 0, 0.25, 0.027));
      sg.position.set(0.6, 2.98, 0.45); sg.rotation.x = -0.1; g.add(sg);
      if (o.closed) for (let i = 0; i < 4; i++) { const p = itadoPanel(1.1, 2.12, i === 1); p.position.set(-1.65 + i * 1.1, 0, 0.1 + (i % 2) * 0.03); g.add(p); }
      else if (o.inside !== false) g.add(bsheet(W - 0.24, 2.2, { map: shopInsideTex('furuhon', 'books') }, 0, 1.1, 0.004));
      add(g, B(W, 0.06, 0.14, C.susuD, 0, 0.03, 0.07));
      return g;
    },
  });
  // 板戸 한 짝(表の戸·雨戸). kuguri = 潜り戸가 달린 짝
  function itadoPanel(w, h, kuguri) {
    const g = new THREE.Group(), c = C.sugi;
    add(g, B(0.04, h, 0.03, C.susu, -w / 2 + 0.02, h / 2, 0, { t: 0.004 }), B(0.04, h, 0.03, C.susu, w / 2 - 0.02, h / 2, 0, { t: 0.004 }), B(w, 0.05, 0.03, C.susu, 0, h - 0.025, 0, { t: 0.004 }), B(w, 0.06, 0.03, C.susu, 0, 0.03, 0, { t: 0.004 }));
    const n = 5; for (let i = 0; i < n; i++) g.add(B((w - 0.08) / n - 0.004, h - 0.11, 0.018, i % 2 ? 0x846650 : 0x7d604a, -w / 2 + 0.04 + ((w - 0.08) / n) * (i + 0.5), h / 2, 0, { t: 0.003, edges: false }));
    [0.35, 1.05, 1.75].forEach((y) => g.add(B(w - 0.08, 0.05, 0.012, C.susu, 0, y, 0.02, { t: 0.003 })));
    if (kuguri) add(g, B(0.62, 0.92, 0.012, 0x6e543f, 0, 0.5, 0.028, { t: 0.003 }), S(0.04, 0.06, 0.012, C.iron, 0.25, 0.55, 0.036));
    return g;
  }
  function neighborGoods(g, kind, W) {
    const r = rng(kind.length * 31);
    if (kind === 'tokei') {          // 유리 진열창과 걸린 시계들
      add(g, B(W - 0.3, 0.9, 0.5, C.susu, 0, 0.45, 0.35), glass(W - 0.32, 0.5, 0.48, 0, 1.15, 0.35), B(W - 0.3, 0.03, 0.5, C.susu, 0, 1.41, 0.35));
      for (let i = 0; i < 5; i++) { const x = -W / 2 + 0.45 + i * ((W - 0.9) / 4); add(g, Y(0.11, 0.11, 0.04, 0x4a2e1e, x, 1.85, 0.08, { rx: HP, seg: 8 }), M(new THREE.CircleGeometry(0.08, 20), TM(0xffffff, clockDial(10 - i, (i * 13) % 60)), x, 1.85, 0.101, { ink: false })); }
      for (let i = 0; i < 6; i++) g.add(sY(0.025, 0.025, 0.012, C.nickel, -0.9 + i * 0.36, 1.0, 0.3, { seg: 14 }));
    } else if (kind === 'kashi') {   // 경사진 臺 위 뚜껑 유리병과 유리 뚜껑 상자
      g.add(plank([0, 0.85, 0.15], [0, 0.55, 0.85], W - 0.4, 0.04, C.sugiL));
      add(g, B(0.05, 0.85, 0.05, C.susu, -W / 2 + 0.25, 0.425, 0.15), B(0.05, 0.55, 0.05, C.susu, -W / 2 + 0.25, 0.275, 0.85), B(0.05, 0.85, 0.05, C.susu, W / 2 - 0.25, 0.425, 0.15), B(0.05, 0.55, 0.05, C.susu, W / 2 - 0.25, 0.275, 0.85));
      for (let i = 0; i < 8; i++) { const x = -W / 2 + 0.5 + i * ((W - 1.0) / 7), z = 0.3 + (i % 2) * 0.35, y = 0.85 - (z - 0.15) * 0.43 + 0.02; add(g, lathe([[0.07, 0], [0.08, 0.02], [0.08, 0.2], [0.05, 0.23], [0, 0.23]], 0, x, y, z, { mat: GLASS, ink: false, seg: 14 }), sY(0.05, 0.05, 0.12, [0xc94c3c, 0xe8c470, 0xf2efe4, 0x7aa35a, 0xa0582e][i % 5], x, y + 0.07, z, { ink: false, seg: 12 }), ball(0.03, 0x8a6a4c, x, y + 0.25, z)); }
    } else if (kind === 'tabi') {    // 흰 足袋 상자 선반
      for (let j = 0; j < 3; j++) { g.add(B(W - 0.4, 0.03, 0.4, C.sugiL, 0, 0.4 + j * 0.45, 0.3)); for (let i = 0; i < 7; i++) g.add(B(0.32, 0.09, 0.22, j === 2 ? 0xf3efe4 : (i % 3 ? 0xe9e2cf : 0x2b2f3a), -W / 2 + 0.45 + i * ((W - 0.9) / 6), 0.46 + j * 0.45, 0.3, { t: 0.003 })); }
    } else if (kind === 'soba') {    // 格子戸와 행등 간판
      for (let i = 0; i < 4; i++) { const pw = (W - 0.24) / 4, gx = -W / 2 + 0.12 + pw * (i + 0.5) + (i === 1 ? 0.5 : 0); const p = new THREE.Group(); add(p, B(pw, 2.0, 0.03, C.susu, 0, 1.0, 0, { t: 0.004 }), bsheet(pw - 0.08, 1.4, { color: 0xd9b878 }, 0, 1.25, -0.012)); for (let k = 1; k < 8; k++) p.add(B(0.018, 1.4, 0.03, C.susu, -pw / 2 + (k * pw) / 8, 1.25, 0.004, { t: 0.002, edges: false })); p.add(B(pw - 0.06, 0.45, 0.02, C.sugi, 0, 0.27, 0.006)); p.position.set(gx, 0.05, 0.16 + (i % 2) * 0.03); g.add(p); }
    }
    return r;
  }
  function noren(text, W, n, col) {
    const tex = TX('noren-' + text, 384, 256, (x, w, h) => { x.fillStyle = '#24344f'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < w; i += 4) x.fillRect(i, 0, 1, h); htext(x, text, w / 2, h * 0.55, Math.min(96, (w * 0.8) / Array.from(text).length), { color: '#efe9da', weight: 'bold', rtl: true, sp: 1.15 }); });
    const g = new THREE.Group(), pw = W / n;
    g.add(Y(0.015, 0.015, W + 0.2, C.bamboo, 0, 0, 0, { rz: HP, seg: 8 }));
    for (let i = 0; i < n; i++) { const m = vsheet(pw - 0.02, 0.8, tex, -W / 2 + pw * (i + 0.5), -0.42, 0.01); m.material = TM(col || 0xffffff, tex); m.geometry = new THREE.PlaneGeometry(pw - 0.02, 0.8); const uv = m.geometry.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / n); g.add(m); }
    return g;
  }
  const NEIGHBOR = {
    tokei: { W: 3.64, sign: '시계', sub: '수리', name: '시계방 앞면', near: '헌책방 오른쪽(동쪽) 바로 옆. 주인은 "…가니까요. 예" 하며 헌책방 주인이 매일 밤 야시장에 간다고 진술' },
    kashi: { W: 4.55, sign: '과자', sub: '', name: '과자 가게 앞면', near: '헌책방 한 집 건너 오른쪽. 주인이 해 질 녘부터 지붕 위 빨래대에서 퉁소를 불었다' },
    tabi: { W: 3.64, sign: '버선', sub: '', name: '버선 가게 앞면', near: '헌책방 왼쪽(서쪽) 바로 옆. 안주인도 소리를 못 들었다' },
    soba: { W: 5.46, sign: '아사히야', sub: '생메밀', name: '메밀국숫집 아사히야 앞면', near: '헌책방 한 집 건너 왼쪽. 그 밤 안주인은 없고 주인 혼자 가게에 있었다' },
  };
  function neighborFront(kind, o) {
    const n = NEIGHBOR[kind], W = n.W, g = machiya(W, { ita: kind !== 'kashi' });
    g.add(koushiWin(Math.min(2.6, W - 0.9), 0.9, 4.25, { fixed: kind === 'soba', lit: o.lit }));
    g.add(bsheet(W - 0.24, 2.2, { map: shopInsideTex(kind, 'shop') }, 0, 1.1, 0.004));
    neighborGoods(g, kind, W);
    const sg = grp(B(Math.min(1.9, W - 0.8), 0.5, 0.05, C.susu, 0, 0.25, 0), vsheet(Math.min(1.8, W - 0.9), 0.42, signTex(kind, n.sign, { sub: n.sub || undefined, w: 512, h: 128, bg: kind === 'soba' ? '#2e2620' : '#5a4232' }), 0, 0.25, 0.027));
    sg.position.set(0, 2.98, 0.45); sg.rotation.x = -0.1; g.add(sg);
    if (kind === 'tabi') {           // 足袋 모양 매단 간판(나무에 흰 칠)
      const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.34, 0); s.quadraticCurveTo(0.56, 0, 0.56, 0.16); s.quadraticCurveTo(0.56, 0.26, 0.42, 0.26); s.lineTo(0.3, 0.26); s.lineTo(0.3, 0.9); s.lineTo(0, 0.9); s.lineTo(0, 0);
      const t = M(new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }), C.white, -W / 2 + 0.35, 1.45, 0.95, { t: 0.005, edges: true });
      add(g, t, rod([-W / 2 + 0.5, 2.36, 0.98], [-W / 2 + 0.5, 2.7, 0.98], 0.006, C.iron));
      const lb = vsheet(0.2, 0.5, signTex('tabi-v', '버선', { vert: true, w: 96, h: 256, bg: '#f1eee6', fg: '#1d1a17', grain: false }), -W / 2 + 0.5, 1.95, 1.012); g.add(lb);
    }
    if (kind === 'soba') {
      const nr = noren('아사히야', 2.2, 3); nr.position.set(0.5, 2.15, 0.2); g.add(nr);
      const an = grp(B(0.36, 0.9, 0.36, C.susu, 0, 0.45, 0, { t: 0.005 }), B(0.3, 0.8, 0.3, 0xeee6cf, 0, 1.25, 0, { mat: o.lit ? LIT(0xf6e6bd) : undefined, t: 0.004 }), B(0.38, 0.04, 0.38, C.susu, 0, 1.67, 0));
      [[0, 0.151, 0], [0, -0.151, PI]].forEach(([dx, dz, ry]) => an.add(vsheet(0.22, 0.7, signTex('andon', '생메밀', { vert: true, w: 96, h: 320, bg: '#f1e8cf', fg: '#1d1a17', grain: false }), dx, 1.25, dz, { ry })));
      an.position.set(-W / 2 + 0.5, 0, 0.7); g.add(an);
    }
    if (kind === 'tokei') { add(g, Y(0.2, 0.2, 0.07, 0x3a2416, W / 2 - 0.45, 2.0, 1.0, { rx: HP, seg: 24 }), M(new THREE.CircleGeometry(0.17, 24), TM(0xffffff, clockDial(8, 0)), W / 2 - 0.45, 2.0, 1.036, { ink: false }), rod([W / 2 - 0.45, 2.2, 1.0], [W / 2 - 0.45, 2.7, 0.98], 0.008, C.iron)); }
    add(g, B(W, 0.06, 0.14, C.susuD, 0, 0.03, 0.07));
    return g;
  }
  Object.keys(NEIGHBOR).forEach((kind) => {
    const n = NEIGHBOR[kind], key = { tokei: 'tokeiya-omote', kashi: 'kashiya-omote', tabi: 'tabiya-omote', soba: 'asahiya-omote' }[kind];
    const sz = { tokei: [3.84, 6.06, 1.06], kashi: [4.75, 6.06, 0.98], tabi: [3.84, 6.06, 1.01], soba: [5.66, 6.06, 0.98] }[kind];
    R(key, {
      name: n.name, room: '2 D坂 큰길', kind: 'wall', size: sz, role: '구조',
      desc: `원작 上 가게 줄: 「古本屋 오른쪽으로 時計屋 → 菓子屋, 왼쪽으로 足袋屋 → 旭屋」. ${n.near}. 間口 ${n.W}m의 出桁 2층 長屋 앞면, 瓦 庇 위 屋根看板 「${n.sign}」${n.sub ? '·「' + n.sub + '」' : ''}(右横書き).${kind === 'soba' ? ' 가게 이름 旭屋은 원작, 暖簾·行燈看板 「生蕎麦」·格子戸는 고증 추정.' : ' 간판 문구와 진열은 고증 추정.'} 상태: o.lit 이면 2층 창${kind === 'soba' ? '과 行燈' : ''}이 밝다.`,
      build: (o = {}) => neighborFront(kind, o),
    });
  });

  R('hakubaiken-omote', {
    name: '하쿠바이켄 앞면(바깥)', room: '2 D坂 큰길', kind: 'wall', size: [5.66, 6.3, 1.12], role: '구조',
    desc: '원작 上: 큰길 중간쯤의 카페 白梅軒, 헌책방의 「丁度真向う」. 관동대지진 뒤 유행한 看板建築풍 2층 앞면(크림 모르타르·녹색 띠), 옥상 난간벽에 「カフエー 白梅軒」(右横書き, 「カフエー」는 고증 추정), 아래층 큰 창 둘과 가운데 유리문 위에 녹백 줄무늬 천 차양, 2층 오르내리창 둘. 상태: o.lit 이면 아래층 창이 밝다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 5.46;
      add(g, L(W, 3.0, 0.08, C.cream, 0, 4.6, 0.04), L(0.3, 3.1, 0.12, C.cream, -2.58, 1.55, 0.06), L(0.3, 3.1, 0.12, C.cream, 2.58, 1.55, 0.06), L(W, 0.5, 0.12, C.cream, 0, 2.85, 0.06));
      add(g, L(W + 0.1, 0.1, 0.18, C.green, 0, 3.12, 0.09), L(W + 0.1, 0.12, 0.16, C.green, 0, 5.62, 0.08), L(W, 0.6, 0.1, C.cream, 0, 6.0, 0.05), B(W + 0.1, 0.05, 0.14, C.green, 0, 6.32, 0.07));
      g.add(vsheet(3.6, 0.5, signTex('cafe', '하쿠바이켄', { sub: '카페', w: 768, h: 128, bg: '#e6dfc8', fg: '#2f4436', frame: '#46604e', grain: false }), 0, 6.0, 0.103));
      [-1, 1].forEach((s) => {
        const cx = s * 1.48;
        add(g, B(1.9, 0.75, 0.1, C.green, cx, 0.375, 0.05), B(0.06, 1.8, 0.1, C.green, cx - 0.98, 1.66, 0.05), B(0.06, 1.8, 0.1, C.green, cx + 0.98, 1.66, 0.05), B(1.98, 0.04, 0.16, C.green, cx, 0.77, 0.08), B(1.9, 0.05, 0.08, C.green, cx, 2.06, 0.05));
        g.add(bsheet(1.86, 1.76, { color: o.lit ? 0xf1d9a2 : 0x2a261f }, cx, 1.66, 0.01));
        add(g, glass(1.88, 1.76, 0.006, cx, 1.66, 0.05), aSheet(1.2, 0.3, glassLetterTex(s < 0 ? 'oa' : 'ob', s < 0 ? '양식다방' : '하쿠바이켄'), cx, 2.29, 0.06, { ry: PI }));
        const win = grp(B(1.0, 1.2, 0.08, C.green, 0, 0, 0, { t: 0.005 }), glass(0.86, 1.06, 0.004, 0, 0, 0.042), B(0.86, 0.04, 0.05, C.green, 0, 0, 0.045));
        win.position.set(s * 1.4, 4.55, 0.1); g.add(win);
      });
      add(g, B(1.06, 2.5, 0.1, C.green, 0, 1.25, 0.05), bsheet(0.86, 2.0, { color: o.lit ? 0xf1d9a2 : 0x2a261f }, 0, 1.15, 0.11), glass(0.86, 1.2, 0.006, 0, 1.5, 0.12));
      const aw = TX('awning', 256, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#efe9d8' : '#4c6650'; x.fillRect(i * 16, 0, 16, h); } x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(0, h - 10, w, 10); });
      g.add(plank([0, 2.75, 0.1], [0, 2.4, 1.05], W - 0.2, 0.02, 0, { mat: TM(0xffffff, aw), t: 0.004 }));
      for (let i = 0; i < 18; i++) g.add(S(0.28, 0.14, 0.01, i % 2 ? 0xefe9d8 : 0x4c6650, -W / 2 + 0.25 + i * 0.29, 2.33, 1.07, { t: 0.002 }));
      add(g, rod([-W / 2 + 0.15, 2.75, 0.12], [-W / 2 + 0.15, 2.42, 1.04], 0.008, C.iron), rod([W / 2 - 0.15, 2.75, 0.12], [W / 2 - 0.15, 2.42, 1.04], 0.008, C.iron));
      return g;
    },
  });

  R('jidou-denwa', {
    name: '공중전화 부스', room: '2 D坂 큰길', kind: 'floor', size: [1.1, 2.86, 1.1], role: '장치',
    desc: '원작 上: 明智가 古本屋에서 「半町」 떨어진 「自動電話」로 경찰에 알린다. 다이쇼의 나무 공중전화 부스(0.9m 사방, 높이 2.3m): 짙은 녹색 칠, 아래 판벽·위 작은 유리창, 사모지붕 위 둥근 유리 등, 문 위 판에 「自動電話」(右横書き). 안 뒷벽에 나무 상자 전화기(송화구·수화기·종 둘·동전 넣는 상자). 부스 모양은 고증 추정. 상태: o.lit 이면 지붕 등이 켜진다, o.open 이면 문이 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 0.9, H = 2.3, c = 0x34483c;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.06, H, 0.06, c, sx * (W / 2 - 0.03), H / 2, sz * (W / 2 - 0.03))));
      [[0, -W / 2 + 0.01, 0], [-W / 2 + 0.01, 0, HP], [W / 2 - 0.01, 0, HP]].forEach(([x, z, ry]) => {
        add(g, B(W - 0.06, 0.95, 0.02, c, x, 0.5, z, { ry }), glass(W - 0.06, 1.0, 0.004, x, 1.55, z, { ry }));
        for (let i = 1; i < 3; i++) g.add(B(i === 1 ? 0.025 : W - 0.06, i === 1 ? 1.0 : 0.025, 0.025, c, x + (ry ? 0 : 0), i === 1 ? 1.55 : 1.55, z, { ry, t: 0.003 }));
      });
      const door = grp(B(W - 0.08, 0.95, 0.025, c, (W - 0.08) / 2, 0.5, 0), glass(W - 0.12, 1.0, 0.004, (W - 0.08) / 2, 1.55, 0), B(0.03, 1.0, 0.03, c, 0.02, 1.55, 0), B(0.03, 1.0, 0.03, c, W - 0.1, 1.55, 0), B(W - 0.08, 0.03, 0.03, c, (W - 0.08) / 2, 2.06, 0), B(0.02, 0.12, 0.03, C.brass, W - 0.16, 1.05, 0.03, { t: 0.002 }));
      door.position.set(-W / 2 + 0.04, 0, W / 2 - 0.01); door.rotation.y = o.open ? -1.2 : 0; g.add(door);
      add(g, B(W + 0.1, 0.18, W + 0.1, c, 0, H + 0.09, 0), vsheet(0.7, 0.14, signTex('denwa', '공중전화', { w: 512, h: 100, bg: '#e9e3cf', fg: '#1d1a17', grain: false }), 0, H + 0.09, W / 2 + 0.052));
      add(g, M(new THREE.CylinderGeometry(0, 0.78, 0.3, 4).rotateY(PI / 4), 0x2c3a30, 0, H + 0.33, 0, { t: 0.006, edges: true }), Y(0.03, 0.04, 0.06, C.brass, 0, H + 0.51, 0));
      g.add(o.lit ? T.glow(0xffe8b0, 0.18, 0.2, 0.18, 0, H + 0.64, 0) : ball(0.1, 0xdfe6e6, 0, H + 0.64, 0, { mat: MILK }));
      const ph = grp(B(0.2, 0.34, 0.1, 0x6b4a2e, 0, 0, 0), ball(0.025, C.nickel, -0.04, 0.12, 0.06), ball(0.025, C.nickel, 0.04, 0.12, 0.06), rod([0, 0.0, 0.05], [0, -0.02, 0.14], 0.015, C.black), Y(0.03, 0.025, 0.03, C.black, 0, -0.02, 0.15, { rx: HP }), Y(0.015, 0.02, 0.16, C.black, 0.13, 0.02, 0.06), B(0.12, 0.12, 0.08, C.black, 0, -0.26, 0.01));
      ph.position.set(0, 1.45, -W / 2 + 0.08); g.add(ph);
      return g;
    },
  });

  R('gaitou-denchu', {
    name: '전봇대와 가로등', room: '2 D坂 큰길', kind: 'floor', size: [1.2, 8, 1.01], role: '분위기',
    desc: '다이쇼 거리의 크레오소트 칠 삼나무 전봇대(높이 8m), 위 腕木 둘에 사기 애자, 4.6m 높이에 쇠 팔을 내밀고 법랑 갓 전등 하나. 밤 큰길의 띄엄띄엄한 불빛. 고증 추정. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x3d3026;
      add(g, Y(0.1, 0.13, 8.0, c, 0, 4.0, 0, { seg: 12 }));
      [7.6, 7.1].forEach((y, j) => { g.add(B(1.2 - j * 0.2, 0.09, 0.09, c, 0, y, 0)); for (let i = 0; i < 4 - j; i++) g.add(Y(0.035, 0.04, 0.09, C.porcelain, -0.5 + j * 0.1 + i * (1.0 - j * 0.2) / (3 - j), y + 0.09, 0, { seg: 10 })); });
      add(g, rod([0, 4.7, 0], [0, 4.75, 0.65], 0.02, C.iron), rod([0, 4.45, 0], [0, 4.72, 0.4], 0.012, C.iron));
      g.add(lathe([[0, 0.08], [0.06, 0.07], [0.18, 0.02], [0.2, 0]], 0, 0, 4.6, 0.68, { mat: T.mat(C.enamel, { side: THREE.DoubleSide }), seg: 20, t: 0.003 }));
      add(g, Y(0.02, 0.02, 0.06, C.brass, 0, 4.65, 0.68), o.lit ? T.glow(0xffe2a0, 0.06, 0.08, 0.06, 0, 4.57, 0.68) : ball(0.035, 0xdddcd0, 0, 4.57, 0.68, { mat: BULB }));
      add(g, B(0.16, 0.5, 0.02, 0xe8e2d0, 0, 2.3, 0.13, { t: 0.003 }), vsheet(0.14, 0.46, signTex('denchu', '혼고구 센다기초', { vert: true, w: 64, h: 256, bg: '#e8e2d0', fg: '#1d1a17', grain: false }), 0, 2.3, 0.141));
      return g;
    },
  });

  R('dobu-ita', {
    name: '도랑 덮개 판자 1간', room: '2 D坂 큰길 / 8 뒷골목', kind: 'floor', size: [1.82, 0.08, 0.46], role: '구조',
    desc: '처마 밑과 長屋 路地 가운데를 흐르는 側溝(폭 0.3m)에 얹은 삼나무 덮개판 1間 토막. 판 사이로 검은 물이 보이고 밟으면 덜컹거린다. 양옆은 돌·나무 갓. 고증 추정. 상태: o.lift 이면 한 장이 들려 있다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(1.82, 0.06, 0.07, C.stoneD, 0, 0.03, -0.195), B(1.82, 0.06, 0.07, C.stoneD, 0, 0.03, 0.195), M(new THREE.PlaneGeometry(1.8, 0.32), T.mat(0x1d1f1c), 0, 0.005, 0, { rx: -HP, ink: false }));
      for (let i = 0; i < 9; i++) {
        const p = B(0.19, 0.022, 0.36, i % 3 ? 0x6e6050 : 0x75685a, -0.81 + i * 0.2025, 0.071, 0, { t: 0.003 });
        if (o.lift && i === 4) { p.position.y = 0.09; p.rotation.z = 0.4; }
        g.add(p);
      }
      return g;
    },
  });

  R('akichi-kakoi', {
    name: '빈터 대나무 울타리와 ‘토지매매’ 팻말', room: '2 D坂 큰길', kind: 'floor', size: [3.71, 1.55, 0.44], role: '분위기',
    desc: '원작 上: 市区改正으로 넓힌 큰길 양쪽에 군데군데 「空地」. 路地口 동쪽 空地 앞의 四つ目垣(대나무 격자 울타리, 높이 1.1m) 2間과 「売地」 팻말, 발치의 잡초. 팻말 문구는 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), W = 3.64;
      for (let i = 0; i <= 4; i++) g.add(Y(0.03, 0.035, 1.15, C.bamboo, -W / 2 + (i * W) / 4, 0.575, 0, { seg: 8 }));
      [0.3, 0.65, 1.0].forEach((y) => g.add(Y(0.015, 0.015, W, C.bamboo, 0, y, 0.035, { rz: HP, seg: 8 })));
      for (let i = 0; i < 16; i++) g.add(Y(0.012, 0.012, 1.0, 0xa08a50, -W / 2 + 0.11 + i * 0.23, 0.6, 0.055, { seg: 6, t: 0.002 }));
      const sg = grp(B(0.04, 1.4, 0.04, C.sugiL, 0, 0.7, 0), B(0.32, 0.5, 0.02, 0xe6dfcc, 0, 1.3, 0.03, { t: 0.003 }), vsheet(0.3, 0.48, signTex('urichi', '토지매매', { vert: true, w: 128, h: 200, bg: '#e6dfcc', fg: '#1d1a17', grain: false }), 0, 1.3, 0.041));
      sg.position.set(1.2, 0, 0.25); sg.rotation.y = -0.15; g.add(sg);
      const r = rng(5); for (let i = 0; i < 9; i++) { const rr = 0.1 + r() * 0.08, b = ball(rr, i % 2 ? C.leaf : C.leafD, -W / 2 + 0.2 + r() * (W - 0.4), rr * 0.6, 0.12 + r() * 0.12); b.scale.y = 0.6; g.add(b); }
      return g;
    },
  });

  // ======================================================================
  // 3. 古本屋 店の間(土間) — 上
  // ======================================================================
  const BOOKC = [C.bRed, C.bNavy, C.bGreen, C.bBrown, C.washi, 0x7a6a4a, 0xa08660, 0x3a2c22, 0xc9b48a, 0x8a7a5e];
  function flatStacks(g, W, D, y, z0, o = {}) {      // 臺 위에 눕혀 쌓은 책 무더기
    const r = rng(o.seed || 11), cols = Math.max(2, Math.floor(W / 0.24)), rows = o.rows || 2, gaps = o.gaps || 0;
    let k = 0;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      k++;
      const x = -W / 2 + (W / cols) * (i + 0.5), z = z0 + (D / rows) * (j + 0.5) - D / 2;
      if (gaps && j === rows - 1 && (i * 7 + 3) % cols < gaps) { g.add(S(0.17, 0.002, 0.22, 0x9a8a6e, x, y + 0.001, z, { ink: false, edges: false })); continue; }   // 책 도둑이 빼 간 빈자리(먼지 자국)
      const h = 0.03 + Math.floor(r() * 4) * 0.025;
      g.add(S(0.16 + r() * 0.04, h, 0.21 + r() * 0.03, BOOKC[Math.floor(r() * BOOKC.length)], x + (r() - 0.5) * 0.02, y + h / 2, z, { ry: (r() - 0.5) * 0.12, edges: false }));
      if (k % 3 === 0) g.add(S(0.15, 0.03, 0.2, BOOKC[Math.floor(r() * BOOKC.length)], x, y + h + 0.015, z, { ry: (r() - 0.5) * 0.3, edges: false }));
    }
  }
  function hondana(W, o = {}) {
    const g = new THREE.Group(), H = 2.85, Dl = 0.45, Du = 0.28, dy = 0.75, c = C.susu;
    g.add(B(W, H, 0.02, C.susuD, 0, H / 2, 0.01));
    [-1, 1].forEach((s) => add(g, B(0.03, dy, Dl, c, s * (W / 2 - 0.015), dy / 2, Dl / 2), B(0.03, H - dy, Du, c, s * (W / 2 - 0.015), dy + (H - dy) / 2, Du / 2)));
    add(g, B(W - 0.06, dy - 0.1, 0.02, C.sugi, 0, dy / 2 + 0.03, Dl - 0.01, { t: 0.004 }), B(W, 0.06, Dl - 0.02, c, 0, 0.03, Dl / 2), B(W, 0.035, Dl + 0.02, C.sugi, 0, dy, Dl / 2 + 0.01));
    flatStacks(g, W - 0.08, Dl - 0.06, dy + 0.0175, Dl / 2, { seed: o.seed || 3, gaps: o.gaps });
    const n = 6, sh = (H - dy - 0.08) / n;
    for (let i = 0; i < n; i++) {
      const y = dy + 0.06 + i * sh, bh = sh - 0.05 - (i % 3) * 0.015;
      add(g, B(W - 0.06, 0.025, Du, c, 0, y, Du / 2, { t: 0.004 }), B(W - 0.07, bh, 0.2, 0x2a2018, 0, y + 0.0125 + bh / 2, 0.12, { ink: false }), vsheet(W - 0.07, bh, spinesTex('s' + (((o.seed || 3) + i) % 7), 31 + (((o.seed || 3) + i) % 7) * 17), 0, y + 0.0125 + bh / 2, 0.221));
    }
    add(g, B(W, 0.04, Du, c, 0, H - 0.02, Du / 2), B(W - 0.04, 0.08, 0.02, c, 0, H - 0.06, Du - 0.01));
    if (W > 1.2) { g.add(B(0.025, H - dy - 0.06, Du - 0.02, c, 0, dy + (H - dy) / 2, Du / 2 - 0.01, { t: 0.004 })); }
    const tag = TX('pricetag', 64, 96, (x, w, h) => { x.fillStyle = '#f1ece0'; x.fillRect(0, 0, w, h); vtext(x, '30전', w / 2, 6, 18, { color: '#2a2622' }); });
    [[-W * 0.3, 1.34], [W * 0.18, 1.98]].forEach(([x, y]) => g.add(vsheet(0.03, 0.045, tag, x, y, 0.223)));
    return at(g, 0, dy + 0.06, Dl / 2);
  }
  R('hondana-ikken', {
    name: '천장까지 닿는 책장 1간', room: '3 헌책방 가게', kind: 'wall', size: [1.82, 2.85, 0.47], role: '구조',
    desc: '원작 上: 가게 정면과 좌우에 천장까지 닿는 책장, 그 허리 부분이 책을 늘어놓는 臺. 그을린 삼나무 틀, 허리(0.75m) 아래는 깊이 0.45m 닫힌 장, 臺 위에 책을 눕혀 쌓고, 위로 깊이 0.28m 선반 여섯 칸에 洋装本·和本·잡지 묶음, 군데군데 연필 값표(「金参拾銭」, 고증 추정). 상태: o.gaps=n 이면 臺 앞줄에서 책 n 무더기가 빠져 먼지 자국만 남는다(책 도둑).',
    build: (o = {}) => hondana(1.82, { seed: 3, gaps: o.gaps }),
  });
  R('hondana-hanken', {
    name: '천장까지 닿는 책장 반 간', room: '3 헌책방 가게', kind: 'wall', size: [0.91, 2.85, 0.47], role: '구조',
    desc: '같은 책장의 半間(0.91m) 짝. 정면 오른쪽, 3尺 통로 동쪽, 좌우 벽 앞쪽 끝에 선다(원작 上: 정면 책장의 오른쪽 3尺이 통로). 상태: o.gaps=n (hondana-ikken 과 같음).',
    build: (o = {}) => hondana(0.91, { seed: 5, gaps: o.gaps }),
  });

  R('shima-dai', {
    name: '가운데 책 받침대', room: '3 헌책방 가게', kind: 'floor', size: [1.82, 0.97, 0.9], role: '단서',
    desc: '원작 上: 土間 한가운데 섬처럼 놓인 직사각형 臺(책 진열·적재). 1.82 × 0.9m, 높이 0.75m 삼나무 臺, 위에 평대 진열(세 줄)과 가운데 세운 全集 한 줄, 아래 선반에 끈 묶음. 상태: o.gaps=n 이면 앞줄에서 n 무더기가 빠진 먼지 자국(30분 새 「これで四人目」의 책 도둑 — 원작 上).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.82, D = 0.9, h = 0.75, c = C.sugi;
      add(g, B(W, 0.04, D, c, 0, h - 0.02, 0), B(W - 0.1, 0.1, D - 0.1, C.susu, 0, h - 0.09, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.07, h - 0.04, 0.07, C.susu, sx * (W / 2 - 0.06), (h - 0.04) / 2, sz * (D / 2 - 0.06))));
      add(g, B(W - 0.12, 0.025, D - 0.12, c, 0, 0.15, 0, { t: 0.004 }));
      flatStacks(g, W - 0.06, 0.32, h, -0.25, { seed: 21, rows: 1 });
      flatStacks(g, W - 0.06, 0.32, h, 0.25, { seed: 23, rows: 1, gaps: o.gaps === undefined ? 0 : o.gaps });
      add(g, B(W - 0.1, 0.22, 0.16, 0x2a2018, 0, h + 0.11, 0, { ink: false }), vsheet(W - 0.1, 0.22, spinesTex('shima', 77), 0, h + 0.11, 0.081), vsheet(W - 0.1, 0.22, spinesTex('shima2', 79), 0, h + 0.11, -0.081, { ry: PI }));
      for (let i = 0; i < 3; i++) { const b = S(0.36, 0.1, 0.24, C.kraft, -0.55 + i * 0.55, 0.215, 0.05, { ry: (i - 1) * 0.1 }); g.add(b); add(g, S(0.37, 0.004, 0.012, 0xd8cba8, -0.55 + i * 0.55, 0.267, 0.05, { ry: (i - 1) * 0.1, edges: false }), S(0.012, 0.004, 0.25, 0xd8cba8, -0.55 + i * 0.55, 0.267, 0.05, { ry: (i - 1) * 0.1, edges: false })); }
      return at(g, 0.3, h + 0.08, 0.28);
    },
  });

  const MAGS = [['신청년', '#b8432f', '#efe0b8'], ['개조', '#e9e2d0', '#8a2a20'], ['고락', '#2f4a6a', '#f1e8cf'], ['부인공론', '#e8d7b0', '#3a2a5a'], ['중앙공론', '#efe9d8', '#1d1a17'], ['소년구락부', '#d0a23a', '#3a2010']];
  function magTex(i) {
    const [t, bg, fg] = MAGS[i % MAGS.length];
    return TX('mag-' + i, 128, 180, (x, w, h) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      const r = rng(i * 13 + 5);
      x.fillStyle = `rgba(${Math.floor(r() * 120)},${Math.floor(r() * 90)},${Math.floor(r() * 80)},.45)`; x.beginPath(); x.arc(40 + r() * 40, 100 + r() * 30, 26 + r() * 18, 0, 7); x.fill();
      x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(10, 120, 60, 3); x.fillRect(10, 130, 44, 3);
      vtext(x, t, w - 24, 10, Math.min(30, 150 / Array.from(t).length), { color: fg, weight: 'bold' });
      x.font = `12px ${MIN}`; x.fillStyle = fg; x.textAlign = 'left'; x.fillText(i % 2 ? '9월호' : '8월호', 8, h - 10);
    });
  }
  R('zasshi-dai', {
    name: '가게 앞 잡지대', room: '3 헌책방 가게 / 2 D坂 큰길', kind: 'floor', size: [1.2, 0.94, 0.86], role: '단서',
    desc: '원작 上: 학생 둘이 8시쯤 가게 앞 臺의 잡지를 펼쳐 보다가 안쪽 소리에 障子를 보았다. 처마 밑에 내놓는 2단 경사 臺(폭 1.2m, 앞 0.55·뒤 0.85m), 철 지난 잡지를 표지가 보이게 겹쳐 놓았다. 잡지 이름은 당시 실제 잡지(新青年·改造·苦楽·婦人公論·中央公論·少年倶楽部, 고증 추정). 상태: o.open 이면 앞줄 한 권이 펼쳐져 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.2, c = C.sugi;
      [[0.55, 0.25], [0.85, -0.2]].forEach(([y, z], j) => {
        g.add(plank([0, y + 0.08, z - 0.2], [0, y - 0.06, z + 0.2], W, 0.025, c));
        for (let i = 0; i < 6; i++) { const m = grp(S(0.15, 0.01, 0.21, 0xd8cfb8, 0, 0.005, 0, { edges: false }), flat(0.15, 0.21, magTex(i + j * 6), 0, 0.011, 0)); m.position.set(-0.47 + i * 0.19, y + 0.02 - 0.0, z + 0.01); m.rotation.x = 0.34; if (o.open && j === 0 && i === 2) { m.scale.x = 2; } g.add(m); }
      });
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz]) => g.add(B(0.045, sz > 0 ? 0.55 : 0.85, 0.045, C.susu, sx * (W / 2 - 0.03), (sz > 0 ? 0.55 : 0.85) / 2, sz > 0 ? 0.42 : -0.38)));
      add(g, B(W - 0.06, 0.03, 0.8, C.susu, 0, 0.12, 0.02, { t: 0.004 }));
      return at(g, 0, 0.62, 0.25);
    },
  });

  function tatamiTex() {
    return TX('tatami', 256, 128, (x, w, h) => {
      x.fillStyle = '#c2ae78'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < w; i += 3) { x.fillStyle = i % 6 ? 'rgba(90,80,40,.12)' : 'rgba(255,250,220,.1)'; x.fillRect(i, 0, 1.5, h); }
      x.fillStyle = 'rgba(120,100,50,.08)'; [0.25, 0.5, 0.75].forEach((f) => x.fillRect(0, h * f, w, 1));
      x.fillStyle = 'rgba(80,60,30,.08)'; x.fillRect(w * 0.3, h * 0.2, w * 0.4, h * 0.6);   // 닳은 자리
    });
  }
  function ledgerTex() {
    return TX('ledger', 160, 220, (x, w, h) => {
      agePaper(x, w, h, '#efe6cf', 41, 4);
      x.strokeStyle = 'rgba(150,60,50,.45)'; for (let cx = 140; cx > 10; cx -= 16) { x.beginPath(); x.moveTo(cx, 30); x.lineTo(cx, h - 10); x.stroke(); }
      vtext(x, '매상장', 150, 4, 18, { color: '#2a2622', weight: 'bold' });
      for (let i = 0; i < 7; i++) scribble(x, 128 - i * 16, 34, 120 + (i % 3) * 30, 50 + i);
    });
  }
  R('chouba-hanjo', {
    name: '가게 보는 자리(다다미 반 장)와 계산대 책상', room: '3 헌책방 가게', kind: 'floor', size: [1, 0.82, 1.33], role: '단서',
    desc: '원작 上: 3尺 통로의 障子 앞 半畳 정도의 다다미 자리에 평소 주인이나 안주인이 「チョコンと」 앉아 가게를 본다. 土間에서 0.45m 올린 半畳(0.88m 사방, 검은 畳縁)에 그을린 낮은 帳場机, 그 위 장부 「賣上帳」(고증 추정)·주판·나무 돈통·団扇, 앞에 沓脱石. 그 밤은 비어 있었다. 상태: o.open 이면 장부가 펼쳐진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), fh = 0.45;
      add(g, B(0.91, fh - 0.06, 0.91, C.susu, 0, (fh - 0.06) / 2, 0), B(0.93, 0.05, 0.06, C.urushi, 0, fh - 0.08, 0.455), B(0.88, 0.055, 0.88, C.tatami, 0, fh - 0.0275, 0, { t: 0.003, edges: false }), flat(0.86, 0.86, tatamiTex(), 0, fh + 0.001, 0));
      [-1, 1].forEach((s) => g.add(S(0.03, 0.056, 0.88, C.heri, s * 0.425, fh - 0.028, 0, { t: 0.001, edges: false })));
      add(g, B(0.5, 0.18, 0.42, C.stone, 0.05, 0.09, 0.66, { t: 0.006 }));
      const desk = grp(B(0.6, 0.025, 0.3, C.susuD, 0, 0.3, 0), B(0.03, 0.29, 0.28, C.susuD, -0.28, 0.145, 0), B(0.03, 0.29, 0.28, C.susuD, 0.28, 0.145, 0), B(0.54, 0.12, 0.02, C.susuD, 0, 0.23, -0.13));
      desk.position.set(0, fh, -0.15); g.add(desk);
      const top = fh + 0.3125;
      if (o.open) add(g, S(0.32, 0.006, 0.22, 0xefe6cf, -0.08, top + 0.003, -0.16, { edges: false }), flat(0.16, 0.22, ledgerTex(), -0.0, top + 0.0065, -0.16), flat(0.16, 0.22, ledgerTex(), -0.16, top + 0.0065, -0.16));
      else add(g, S(0.16, 0.012, 0.22, 0x8a6a3c, -0.1, top + 0.006, -0.16), flat(0.15, 0.21, ledgerTex(), -0.1, top + 0.0125, -0.16));
      add(g, S(0.26, 0.018, 0.07, 0x3a2416, 0.15, top + 0.009, -0.2), S(0.18, 0.06, 0.12, 0x6b4a2e, 0.18, top + 0.03, -0.06));
      for (let i = 0; i < 9; i++) g.add(sY(0.004, 0.004, 0.06, C.bamboo, 0.04 + i * 0.028, top + 0.02, -0.2, { rx: HP, seg: 6, ink: false }));
      add(g, S(0.2, 0.003, 0.003, C.black, 0.15, top + 0.021, -0.2, { ink: false }));
      const fan = grp(M(new THREE.CircleGeometry(0.11, 18), TM(0xffffff, TX('uchiwa-s', 64, 64, (x, w, h) => { x.fillStyle = '#e9e2cf'; x.fillRect(0, 0, w, h); x.fillStyle = '#2c3e63'; x.beginPath(); x.arc(40, 26, 12, 0, 7); x.fill(); })), 0, 0.15, 0, { ink: false }), rod([0, 0, 0], [0, 0.05, 0], 0.006, C.bamboo));
      fan.position.set(-0.3, fh + 0.005, 0.2); fan.rotation.x = -HP; fan.rotation.z = 0.6; g.add(fan);
      return at(g, 0.1, fh + 0.04, 0.15);
    },
  });

  // 無窓 障子: 가운데가 잘고 세로인 二重 격자. 바깥(+z, 가게 쪽) 살은 고정, 안쪽(6畳 쪽) 살이 미끄러져 틈을 여닫는다
  R('muso-shoji', {
    name: '격자 장지문(이중 세로 격자)', room: '3 헌책방 가게 / 4 奥の間', kind: 'wall', size: [0.91, 2.42, 0.1], role: '장치',
    desc: '원작 上: 가게와 奥の間 경계의 障子 한 장, 「無窓」(むそう) — 보통 종이를 바를 가운데 부분이 잘고 세로로 된 「二重の格子」라 여닫을 수 있다. 헌책방은 이 틈으로 안에서 가게를 감시한다. 8시쯤 그 격자가 「ピッシャリ」 닫혔다. 폭 3尺 개구부(기둥·敷居·鴨居 1.76m·小壁), 노송나무 障子 한 짝(0.86 × 1.74m): 아래 腰板 0.3m, 가운데 0.8 × 0.8m 격자(살 폭 12mm·간격 12mm, 33개씩 두 겹), 위 0.5m 종이. y=0은 6畳 바닥(문지방 윗면) — 가게에서는 +0.45에 놓는다. 상태: o.open 이면 안쪽 살이 바깥 살 뒤로 겹쳐 틈이 열린다(기본 닫힘), o.slide 이면 障子 자체가 0.45m 밀려 열린다, o.lit 이면 6畳 쪽 전등이 켜져 종이와 틈이 밝다.',
    build: (o = {}) => {
      const g = new THREE.Group(), fr = C.hinoki, W = 0.91, pw = 0.86, ph = 1.74, kmo = 1.76;
      add(g, B(0.06, 2.42, 0.1, C.sugi, -W / 2 + 0.03, 1.21, 0.05), B(0.06, 2.42, 0.1, C.sugi, W / 2 - 0.03, 1.21, 0.05));
      add(g, B(W - 0.12, 0.02, 0.1, C.hinoki, 0, 0.01, 0.05), B(W - 0.12, 0.045, 0.1, C.sugi, 0, kmo + 0.0225, 0.05), B(W - 0.12, 2.42 - kmo - 0.045, 0.05, C.tsuchi, 0, kmo + 0.045 + (2.42 - kmo - 0.045) / 2, 0.025));
      const p = new THREE.Group(), st = 0.03, iw = pw - 2 * st;
      add(p, B(st, ph, 0.03, fr, -pw / 2 + st / 2, ph / 2, 0, { t: 0.003 }), B(st, ph, 0.03, fr, pw / 2 - st / 2, ph / 2, 0, { t: 0.003 }), B(pw, 0.035, 0.03, fr, 0, ph - 0.0175, 0, { t: 0.003 }), B(pw, 0.3, 0.02, fr, 0, 0.15, 0, { t: 0.003 }), B(pw, 0.03, 0.03, fr, 0, 0.315, 0, { t: 0.003 }));
      const ly0 = 0.33, lh = 0.8, ly1 = ly0 + lh;
      add(p, B(pw, 0.03, 0.03, fr, 0, ly1 + 0.015, 0, { t: 0.003 }));
      const paperY = ly1 + 0.03, paperH = ph - 0.035 - paperY;
      p.add(bsheet(iw, paperH, { color: o.lit ? 0xfff0cc : C.shoji }, 0, paperY + paperH / 2, -0.004));
      for (let i = 1; i < 3; i++) p.add(S(0.01, paperH, 0.014, fr, -iw / 2 + (iw / 3) * i, paperY + paperH / 2, 0, { edges: false }));
      for (let j = 1; j < 3; j++) p.add(S(iw, 0.01, 0.014, fr, 0, paperY + (paperH / 3) * j, 0, { edges: false }));
      p.add(bsheet(iw, lh, { color: o.lit ? 0xf3d48c : 0x0d0c0b }, 0, ly0 + lh / 2, -0.014));   // 격자 너머(6畳)
      const n = 33, pitch = iw / n, sw = pitch / 2;
      for (let i = 0; i < n; i++) p.add(S(sw, lh, 0.008, fr, -iw / 2 + pitch * (i + 0.25), ly0 + lh / 2, 0.006, { edges: false, t: 0.001 }));
      const shift = o.open ? 0 : sw;
      for (let i = 0; i < n; i++) p.add(S(sw, lh, 0.008, 0xc9ab7e, -iw / 2 + pitch * (i + 0.25) + shift, ly0 + lh / 2, -0.004, { edges: false, t: 0.001 }));
      add(p, S(0.03, 0.03, 0.012, fr, -iw / 2 + 0.06, ly0 + lh / 2, -0.012, { t: 0.001 }));       // 안쪽 살 손잡이
      add(p, B(0.04, 0.012, 0.006, C.brassD, pw / 2 - 0.06, 0.95, 0.017, { t: 0.001 }));
      p.position.set(-(o.slide ? 0.45 : 0), 0.02, 0.05); g.add(p);
      return g;
    },
  });

  function bareBulb(o, y, r = 0.03) {
    if (o.lit) return T.glow(0xffe2a0, r * 1.7, r * 2.2, r * 1.7, 0, y, 0);
    const g = new THREE.Group();
    g.add(lathe([[0, -r * 1.25], [r * 0.55, -r * 1.1], [r, -r * 0.4], [r * 0.95, r * 0.25], [r * 0.45, r * 0.8], [r * 0.4, r * 1.1]], 0, 0, y, 0, { mat: BULB, ink: false, seg: 16 }));
    g.add(rod([-r * 0.4, y - r * 0.2, 0], [r * 0.4, y - r * 0.2, 0], 0.0012, 0x3a3a3a, { ink: false }));
    return g;
  }
  R('mise-dento', {
    name: '가게 맨 전구(법랑 평갓)', room: '3 헌책방 가게 / 10 旭屋', kind: 'floor', size: [0.38, 0.85, 0.38], role: '분위기',
    desc: '다이쇼 상점의 흔한 전등: 천장 ローゼット에서 꼰 코드로 내린 놋쇠 키 소켓, 안팎이 흰 법랑 평갓(지름 38cm), 32燭 맨 전구. 책등을 노랗게 비추고 구석은 어둡다. 밑면 y=0, 천장 2.85m 가게에서는 2.0m, 旭屋(2.6m)에서는 1.8m에 단다. 고증 추정. 상태: o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, Y(0.045, 0.05, 0.03, C.porcelain, 0, 0.835, 0), rod([0.003, 0.82, 0], [-0.003, 0.2, 0], 0.003, 0x3a2a20, { ink: false }), rod([-0.003, 0.82, 0.002], [0.003, 0.2, -0.002], 0.003, 0x4a3a2a, { ink: false }));
      add(g, Y(0.02, 0.022, 0.07, C.brass, 0, 0.17, 0), B(0.03, 0.012, 0.008, C.ebonite, 0.03, 0.18, 0, { t: 0.001 }));
      g.add(lathe([[0.025, 0.14], [0.06, 0.12], [0.16, 0.06], [0.19, 0.04]], 0, 0, 0, 0, { mat: o.lit ? LIT(0xfff5dc) : T.mat(C.enamel, { side: THREE.DoubleSide }), seg: 24, t: 0.003 }));
      add(g, tor(0.19, 0.004, 0x2b3a33, 0, 0.04, 0, { rx: HP, ts: 28 }), bareBulb(o, 0.08, 0.035));
      return g;
    },
  });

  R('omote-to', {
    name: '가게 앞문(판자문 넉 짝)', room: '3 헌책방 가게', kind: 'wall', size: [4.55, 2.4, 0.15], role: '장치',
    desc: '원작 上: 小林刑事가 「表の戸を閉めましょう」 하며 가게 앞을 막아 구경꾼을 물린다. 二間半 개구부(높이 2.12m)의 삼나무 板戸 넉 짝, 두 홈에 번갈아 끼우고 한 짝에 潜り戸(쪽문)와 무쇠 고리. 가게 안쪽에서 본 면(설치 회전 180). 상태: 기본은 영업 중 — 넉 짝을 양끝으로 밀어 겹쳐 둔다. o.closed 이면 넉 짝을 다 닫는다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 4.55, ow = W - 0.24, pw = ow / 4 + 0.02;
      add(g, B(0.12, 2.4, 0.15, C.susu, -W / 2 + 0.06, 1.2, 0.075), B(0.12, 2.4, 0.15, C.susu, W / 2 - 0.06, 1.2, 0.075), B(W, 0.2, 0.15, C.susu, 0, 2.3, 0.075), B(W - 0.24, 0.04, 0.15, C.sugi, 0, 0.02, 0.075));
      const xs = o.closed ? [-1.5, -0.5, 0.5, 1.5].map((f) => f * (ow / 4)) : [-ow / 2 + pw / 2, -ow / 2 + pw / 2 + 0.08, ow / 2 - pw / 2 - 0.08, ow / 2 - pw / 2];
      xs.forEach((x, i) => { const p = itadoPanel(pw, 2.12, i === 1); p.position.set(x, 0.04, 0.04 + (i % 2) * 0.05); g.add(p); });
      return g;
    },
  });

  R('furuhon-taba', {
    name: '끈으로 묶은 헌책 더미', room: '3 헌책방 가게', kind: 'floor', size: [0.68, 0.45, 0.38], role: '분위기',
    desc: '사들여 아직 값을 매기지 않은 헌책 묶음: 종이끈으로 십자로 묶은 洋装本 두 묶음, 和本 한 묶음(남색 표지에 題簽), 위에 풀어 놓은 몇 권. 土間 구석 책장 발치에 쌓는다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), r = rng(91);
      const bundle = (x, z, ry, n, w, d, c0) => {
        const b = new THREE.Group(); let y = 0;
        for (let i = 0; i < n; i++) { const h = 0.025 + r() * 0.02; b.add(S(w + (r() - 0.5) * 0.02, h, d + (r() - 0.5) * 0.02, c0 !== undefined ? c0 : BOOKC[Math.floor(r() * BOOKC.length)], (r() - 0.5) * 0.01, y + h / 2, 0, { edges: false })); y += h; }
        add(b, S(w + 0.012, 0.004, 0.012, 0xd8cba8, 0, y + 0.002, 0, { edges: false }), S(0.012, 0.004, d + 0.012, 0xd8cba8, 0, y + 0.002, 0, { edges: false }), S(0.012, y, 0.004, 0xd8cba8, 0, y / 2, d / 2 + 0.006, { edges: false }), S(0.004, y, 0.012, 0xd8cba8, w / 2 + 0.006, y / 2, 0, { edges: false }));
        b.position.set(x, 0, z); b.rotation.y = ry; g.add(b); return y;
      };
      const h1 = bundle(-0.16, 0.0, 0.1, 9, 0.22, 0.3, undefined);
      bundle(0.17, 0.05, -0.15, 7, 0.19, 0.27, undefined);
      const wb = new THREE.Group(); let y = 0; for (let i = 0; i < 8; i++) { wb.add(S(0.17, 0.014, 0.25, i % 2 ? C.ai : 0x3a4a6a, 0, y + 0.007, 0, { edges: false })); y += 0.0145; } wb.add(S(0.03, 0.002, 0.11, 0xefe6cf, 0.05, y + 0.001, -0.04, { edges: false })); wb.position.set(0.04, h1, -0.02); wb.rotation.y = 0.5; g.add(wb);
      for (let i = 0; i < 3; i++) g.add(S(0.15, 0.03, 0.21, BOOKC[i * 3], 0.2 + i * 0.03, 0.21 + i * 0.03, 0.08, { ry: 0.3 + i * 0.4, edges: false }));
      return g;
    },
  });

  function bookCoverTex(k, title, o = {}) {
    return TX('cover-' + k, 160, 220, (x, w, h) => {
      x.fillStyle = o.bg || '#5c3d24'; x.fillRect(0, 0, w, h);
      const r = rng(k.length * 17); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.05})`; x.fillRect(r() * w, r() * h, 2 + r() * 8, 1); }
      x.strokeStyle = 'rgba(200,170,90,.7)'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20);
      if (o.label) { x.fillStyle = '#efe6cf'; x.fillRect(w - 52, 18, 34, 120); vtext(x, title, w - 35, 24, 22, { color: '#1d1a17' }); }
      else htext(x, title, w / 2, h * 0.3, o.size || 20, { color: o.fg || 'rgba(214,182,100,.95)', weight: 'bold', font: o.font || MIN, rtl: false });
      if (o.sub) htext(x, o.sub, w / 2, h * 0.7, 13, { color: o.fg || 'rgba(214,182,100,.95)', font: o.font || MIN, rtl: false });
      x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(0, h - 12, w, 12); x.fillRect(w - 8, 0, 8, h);   // 닳은 모서리
    });
  }
  R('furuhon', {
    name: '헌책 한 권(값표 붙은)', room: '3 헌책방 가게', kind: 'hand', size: [0.15, 0.03, 0.22], role: '분위기',
    desc: '섬 臺에서 집어 든 菊判 클로스 장정 헌책: 귀가 닳은 갈색 표지에 금박 테, 등에 제목 『探偵小説集』(가상의 책, 고증 추정), 뒤 면지에 연필 값 「金参拾銭」. 상태: o.open 이면 펼쳐져 면지의 값과 이전 주인의 장서인(붉은 도장)이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.152, d = 0.218, cov = bookCoverTex('tantei', '탐정소설집', { sub: '다이쇼 10년 간행', bg: '#5c3d24' });
      if (!o.open) {
        add(g, S(w, 0.028, d, 0xe9e0c8, 0, 0.014, 0, { edges: false }), S(w + 0.004, 0.003, d + 0.004, 0x5c3d24, 0, 0.0285, 0), S(w + 0.004, 0.003, d + 0.004, 0x5c3d24, 0, 0.0015, 0), S(0.004, 0.03, d + 0.004, 0x4a3020, -w / 2 - 0.002, 0.015, 0), flat(w, d, cov, 0, 0.0302, 0));
        return g;
      }
      const end = TX('endpaper', 160, 220, (x, w2, h) => { agePaper(x, w2, h, '#ece2c8', 71, 5); vtext(x, '30전', 30, 20, 20, { color: 'rgba(60,60,70,.8)' }); x.strokeStyle = '#a8352a'; x.lineWidth = 3; x.strokeRect(96, 150, 40, 40); x.fillStyle = 'rgba(168,53,42,.85)'; x.font = `bold 15px ${MIN}`; x.fillText('장', 116, 170); x.fillText('서', 116, 186); });
      [-1, 1].forEach((s) => add(g, S(w, 0.008, d, 0xe9e0c8, s * (w / 2 + 0.002), 0.008, 0, { edges: false }), S(w + 0.004, 0.002, d + 0.004, 0x5c3d24, s * (w / 2 + 0.002), 0.001, 0)));
      add(g, flat(w - 0.006, d - 0.006, end, -w / 2, 0.0125, 0), flat(w - 0.006, d - 0.006, TX('page-blank', 64, 90, (x, w2, h) => { agePaper(x, w2, h, '#efe8d6', 72, 3); for (let i = 0; i < 9; i++) scribble(x, 56 - i * 6, 8, 70, 80 + i); }), w / 2, 0.0125, 0));
      return g;
    },
  });

  R('zasshi', {
    name: '철 지난 잡지 묶음', room: '3 헌책방 가게', kind: 'hand', size: [0.16, 0.04, 0.23], role: '단서',
    desc: '잡지 臺에서 집어 든 菊判 잡지 세 권(맨 위 『新青年』 표지 — 이 소설이 실린 잡지, 고증 추정의 장난). 학생들이 펼쳐 보던 그 臺의 물건. 상태: o.open 이면 맨 위 한 권이 펼쳐져 목차 면이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.152, d = 0.218;
      for (let i = 0; i < 3; i++) { const m = grp(S(w, 0.008, d, 0xd8cfb8, 0, 0.004, 0, { edges: false }), flat(w, d, magTex(2 - i), 0, 0.0082, 0)); m.position.set((i - 1) * 0.004, i * 0.0085, (1 - i) * 0.003); m.rotation.y = (i - 1) * 0.06; g.add(m); }
      if (o.open) { const toc = TX('toc', 128, 180, (x, w2, h) => { agePaper(x, w2, h, '#ece4cf', 33, 3); vtext(x, '차례', 112, 8, 18, { weight: 'bold' }); for (let i = 0; i < 6; i++) scribble(x, 92 - i * 14, 14, 140, 60 + i); }); add(g, S(w, 0.003, d, 0xece4cf, w, 0.0262, 0, { edges: false }), flat(w, d, toc, w, 0.0278, 0)); g.position.x = -w / 2; }
      return g;
    },
  });

  R('yomise-nimotsu', {
    name: '노점 짐(보자기 보따리·카바이드 램프)', room: '3 헌책방 가게', kind: 'floor', size: [1.11, 0.58, 0.54], role: '분위기',
    desc: '원작 上: 주인은 매일 밤 古本 夜店(주로 上野の広小路)을 내고 보통 12시쯤 돌아온다. 그가 새벽에 지고 돌아온 짐: 감색 風呂敷로 싼 책 보따리, 말아 묶은 莚, 접는 다리 나무 臺, 놋쇠 アセチレン灯(カーバイドランプ) — 다이쇼 夜店의 불. 고증 추정. 상태: o.lit 이면 램프 불꽃이 켜져 있다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      const fur = lathe([[0, 0], [0.2, 0.01], [0.24, 0.08], [0.23, 0.2], [0.18, 0.27], [0, 0.28]], C.aiD, -0.18, 0, 0.05, { s: [1.15, 1, 0.8], seg: 16, t: 0.004 });
      add(g, fur, ball(0.06, C.aiD, -0.18, 0.31, 0.05), ball(0.04, C.aiD, -0.24, 0.32, 0.02, { s: [1, 0.6, 1.4] }), ball(0.04, C.aiD, -0.12, 0.32, 0.08, { s: [1, 0.6, 1.4] }));
      g.add(M(new THREE.TorusGeometry(0.21, 0.003, 4, 24), T.mat(0x8a9ab8), -0.18, 0.15, 0.05, { rx: HP, ink: false, s: [1.15, 0.8, 1] }));   // 風呂敷 무늬 띠
      add(g, Y(0.09, 0.09, 0.8, C.straw, 0.25, 0.09, -0.15, { rz: HP, seg: 14 }), Y(0.092, 0.092, 0.02, 0x8a6a3a, 0.0, 0.09, -0.15, { rz: HP, seg: 14 }), Y(0.092, 0.092, 0.02, 0x8a6a3a, 0.5, 0.09, -0.15, { rz: HP, seg: 14 }));
      add(g, B(0.7, 0.03, 0.35, C.sugi, 0.1, 0.2, 0.12, { rz: 0.03 }), B(0.03, 0.18, 0.3, C.susu, -0.2, 0.09, 0.12), B(0.03, 0.18, 0.3, C.susu, 0.4, 0.09, 0.12));
      const lp = grp(Y(0.04, 0.045, 0.12, C.brass, 0, 0.06, 0), Y(0.035, 0.04, 0.08, C.brassD, 0, 0.16, 0), Y(0.006, 0.006, 0.05, C.brass, 0, 0.225, 0), lathe([[0.005, 0], [0.06, 0.02], [0.1, 0.07]], C.nickel, 0, 0.21, 0.02, { rx: -HP, seg: 18 }), rod([0, 0.22, -0.02], [0, 0.32, -0.04], 0.004, C.iron), tor(0.03, 0.003, C.iron, 0, 0.33, -0.04));
      if (o.lit) lp.add(T.glow(0xfff2c0, 0.02, 0.04, 0.02, 0, 0.26, 0.01));
      lp.position.set(0.25, 0.215, 0.12); g.add(lp);
      return g;
    },
  });

  // ======================================================================
  // 4. 奥の間 六畳 — 上(발견·검시), 下(필라멘트)
  // ======================================================================
  function tatamiFloor(cells) {     // cells: [cx, cz, 가로?]
    const g = new THREE.Group(), tex = tatamiTex();
    cells.forEach(([cx, cz, horiz]) => {
      const w = horiz ? 1.76 : 0.88, d = horiz ? 0.88 : 1.76;
      add(g, B(w - 0.004, 0.05, d - 0.004, C.tatami, cx, 0.025, cz, { t: 0.003, edges: false }), flat(1.75, 0.87, tex, cx, 0.0505, cz, horiz ? {} : { rz: HP }));
      if (horiz) [-1, 1].forEach((s) => g.add(S(1.76, 0.052, 0.03, C.heri, cx, 0.026, cz + s * 0.425, { t: 0.001, edges: false })));
      else [-1, 1].forEach((s) => g.add(S(0.03, 0.052, 1.76, C.heri, cx + s * 0.425, 0.026, cz, { t: 0.001, edges: false })));
    });
    return g;
  }
  R('tatami-6jo', {
    name: '다다미 여섯 장 방', room: '4 奥の間 / 7 2층', kind: 'floor', size: [2.64, 0.05, 3.52], role: '구조',
    desc: '원작 上 「一間切りの六畳」 — 江戸間 다다미(1.76 × 0.88m) 6장을 네 귀가 한 점에 모이지 않게 깐 六畳(2.64 × 3.52m), 검은 무명 畳縁, 오래 써서 누렇고 가운데가 닳았다. 고증 추정(깔기). 상태 없음.',
    build: () => tatamiFloor([[-0.44, -1.32, 1], [-0.44, -0.44, 1], [0.88, -0.88, 0], [-0.88, 0.88, 0], [0.44, 0.44, 1], [0.44, 1.32, 1]]),
  });

  function karakamiTex(k) {      // 싸구려 唐紙: 엷은 菱 무늬
    return TX('karakami-' + k, 128, 256, (x, w, h) => {
      agePaper(x, w, h, '#d8ccae', 61, 5);
      x.strokeStyle = 'rgba(150,130,90,.4)'; x.lineWidth = 1.5;
      for (let j = 0; j < 12; j++) for (let i = 0; i < 4; i++) { const cx = 16 + i * 32 + (j % 2) * 16, cy = 12 + j * 22; x.beginPath(); x.moveTo(cx, cy - 9); x.lineTo(cx + 9, cy); x.lineTo(cx, cy + 9); x.lineTo(cx - 9, cy); x.closePath(); x.stroke(); }
      x.fillStyle = 'rgba(90,70,40,.12)'; x.fillRect(0, h * 0.62, w, h * 0.06);   // 손때
    });
  }
  function fusumaPanel(w, h, k, pull) {
    const g = new THREE.Group(), d = 0.025;
    add(g, B(w - 0.03, h - 0.03, d * 0.8, C.fusuma, 0, h / 2, 0, { t: 0.003 }), vsheet(w - 0.03, h - 0.03, karakamiTex(k), 0, h / 2, d * 0.41));
    add(g, B(0.015, h, d, C.urushi, -w / 2 + 0.0075, h / 2, 0, { t: 0.002 }), B(0.015, h, d, C.urushi, w / 2 - 0.0075, h / 2, 0, { t: 0.002 }), B(w, 0.015, d, C.urushi, 0, h - 0.0075, 0, { t: 0.002 }), B(w, 0.015, d, C.urushi, 0, 0.0075, 0, { t: 0.002 }));
    const hx = pull === 'left' ? -w / 2 + 0.08 : w / 2 - 0.08;
    add(g, Y(0.025, 0.025, 0.005, C.brassD, hx, 0.8, d / 2, { rx: HP, seg: 16, t: 0.0015 }), M(new THREE.CircleGeometry(0.016, 16), DARK, hx, 0.8, d / 2 + 0.003, { ink: false }));
    return g;
  }
  R('fusuma-4', {
    name: '맹장지 네 짝(계단·광 앞)', room: '4 奥の間', kind: 'wall', size: [3.64, 2.42, 0.1], role: '장치',
    desc: '원작 上: 6畳 안쪽을 보고 오른쪽는 닫힌 襖 네 장, 안은 2층 계단과 物入場. 2間 폭, 鴨居 1.76m, 위 小壁은 그을린 土壁, 검은 칠 테의 싸구려 唐紙(엷은 菱 무늬, 손때). 상태: o.open=[번호…](0~3, 남쪽부터) 이면 그 짝을 옆 짝 뒤로 민다 — 0·1 뒤는 계단 발치, 2·3 뒤는 物入場(어둠).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 3.64, kmo = 1.76, pw = W / 4 + 0.012, open = Array.isArray(o.open) ? o.open : (o.open ? [1] : []);
      add(g, B(0.08, 2.42, 0.1, C.sugi, -W / 2 + 0.04, 1.21, 0.05), B(0.08, 2.42, 0.1, C.sugi, W / 2 - 0.04, 1.21, 0.05), B(0.08, 2.42, 0.1, C.sugi, 0, 1.21, 0.05, { t: 0.006 }));
      add(g, B(W, 0.02, 0.1, C.hinoki, 0, 0.01, 0.05), B(W, 0.045, 0.1, C.sugi, 0, kmo + 0.0225, 0.05), B(W - 0.16, 2.42 - kmo - 0.045, 0.04, C.tsuchi, 0, kmo + 0.045 + (2.42 - kmo - 0.045) / 2, 0.02));
      g.add(bsheet(W - 0.1, kmo, { color: 0x0e0d0c }, 0, kmo / 2, 0.004));
      for (let i = 0; i < 4; i++) {
        let x = -W / 2 + 0.04 + pw / 2 + i * ((W - 0.08 - pw) / 3);
        if (open.includes(i)) x += (i % 2 ? -1 : 1) * ((W - 0.08 - pw) / 3) * 0.95;
        const p = fusumaPanel(pw, kmo - 0.02, i < 2 ? 'a' : 'b', i % 2 ? 'left' : 'right');
        p.position.set(x, 0.02, 0.035 + (i % 2) * 0.03); g.add(p);
      }
      return g;
    },
  });

  // 오래된 진공 텅스텐 전구: 지지선에 지그재그로 건 필라멘트. state = ok | broken | rejoined
  function oldBulb(s, state, lit) {
    const g = new THREE.Group();
    const thread = (y) => tor(0.0125 * s, 0.0012 * s, C.brass, 0, y, 0, { rx: HP, ink: false, ts: 16 });
    add(g, sY(0.0035 * s, 0.004 * s, 0.003 * s, C.brassD, 0, 0.0015 * s, 0, { seg: 10 }), sY(0.009 * s, 0.009 * s, 0.003 * s, C.black, 0, 0.0045 * s, 0, { seg: 14, ink: false }));
    add(g, sY(0.0125 * s, 0.0125 * s, 0.022 * s, C.brass, 0, 0.017 * s, 0, { seg: 16 }));
    [0.01, 0.016, 0.022].forEach((y) => g.add(thread(y * s)));
    g.add(lathe([[0.012, 0.028], [0.016, 0.034], [0.026, 0.05], [0.031, 0.068], [0.03, 0.086], [0.022, 0.1], [0.009, 0.107], [0.003, 0.108], [0.002, 0.114], [0, 0.115]].map(([a, b]) => [a * s, b * s]), 0, 0, 0, 0, { mat: lit ? LIT(0xfff4d2) : BULB, ink: false, seg: 20 }));
    if (!lit) g.add(lathe([[0.022, 0.1], [0.026, 0.094], [0.029, 0.084], [0.001, 0.098]].map(([a, b]) => [a * s, b * s]), 0, 0, 0, 0, { mat: T.mat(0x2c2a26, { transparent: true, opacity: 0.45, depthWrite: false }), ink: false, seg: 20 }));   // 검게 그을린 꼭대기
    const wire = 0x4a4642, fil = lit ? LIT(0xfff0b0) : T.mat(0x2a2622);
    add(g, sY(0.0025 * s, 0.004 * s, 0.03 * s, 0, 0, 0.042 * s, 0, { mat: BULB, ink: false }), rod([0, 0.056 * s, 0], [0, 0.084 * s, 0], 0.0008 * s, wire, { ink: false }));
    const n = 8, rt = 0.017 * s, yt = 0.084 * s, yb = 0.058 * s, pts = [];
    for (let i = 0; i <= n; i++) { const a = (i / n) * PI * 1.8 - PI * 0.9 + HP, up = i % 2 === 0; pts.push([Math.cos(a) * rt, up ? yt : yb, Math.sin(a) * rt]); if (up) g.add(rod([0, yt, 0], [Math.cos(a) * rt, yt, Math.sin(a) * rt], 0.0004 * s, wire, { ink: false })); }
    for (let i = 0; i < n; i++) {
      const A = pts[i], Bp = pts[i + 1];
      if (i === 4 && state === 'broken') { const m1 = [A[0] + (Bp[0] - A[0]) * 0.42, A[1] + (Bp[1] - A[1]) * 0.42, A[2] + (Bp[2] - A[2]) * 0.42], m2 = [A[0] + (Bp[0] - A[0]) * 0.58, A[1] + (Bp[1] - A[1]) * 0.58 - 0.003 * s, A[2] + (Bp[2] - A[2]) * 0.58]; g.add(rod(A, m1, 0.0005 * s, fil, { ink: false })); g.add(rod(m2, Bp, 0.0005 * s, fil, { ink: false })); continue; }
      if (i === 4 && state === 'rejoined') { const mid = [(A[0] + Bp[0]) / 2 + 0.002 * s, (A[1] + Bp[1]) / 2 - 0.0025 * s, (A[2] + Bp[2]) / 2 + 0.002 * s]; add(g, rod(A, mid, 0.0005 * s, fil, { ink: false }), rod(mid, Bp, 0.0005 * s, fil, { ink: false }), ball(0.0012 * s, lit ? 0xfff0b0 : 0x1a1816, mid[0], mid[1], mid[2], { ink: false })); continue; }
      g.add(rod(A, Bp, 0.0005 * s, fil, { ink: false }));
    }
    [pts[0], pts[n]].forEach((p) => g.add(rod([0, 0.05 * s, 0], [p[0], p[1], p[2]], 0.0006 * s, wire, { ink: false })));
    return g;
  }
  function frillShade(lit) {     // 주름진 乳白 유리갓(아래 테두리가 물결)
    const pts = [[0.032, 0.115], [0.05, 0.105], [0.09, 0.07], [0.125, 0.03], [0.14, 0.008], [0.145, 0]].reverse().map(([a, b]) => new THREE.Vector2(a, b));
    const geo = new THREE.LatheGeometry(pts, 36), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < 0.04) { const a = Math.atan2(z, x), f = 1 + 0.06 * Math.sin(a * 12) * (1 - y / 0.04); p.setX(i, x * f); p.setZ(i, z * f); p.setY(i, y + 0.006 * Math.cos(a * 12) * (1 - y / 0.04)); } }
    geo.computeVertexNormals();
    return M(geo, lit ? LIT(0xfff3d6) : MILK, 0, 0, 0, { t: 0.002 });
  }
  function keySocket(o = {}) {    // 놋쇠 키 소켓 + 검은 エボナイト 비트는 손잡이
    const g = new THREE.Group();
    add(g, sY(0.018, 0.02, 0.012, C.brassD, 0, 0.069, 0, { seg: 16 }), sY(0.007, 0.009, 0.012, C.ebonite, 0, 0.081, 0, { seg: 12 }));
    add(g, sY(0.02, 0.02, 0.05, C.brass, 0, 0.038, 0, { seg: 18 }), tor(0.02, 0.0015, C.brassD, 0, 0.045, 0, { rx: HP, ink: false, ts: 18 }), sY(0.023, 0.023, 0.006, C.brassD, 0, 0.011, 0, { seg: 18 }), sY(0.021, 0.021, 0.008, C.porcelain, 0, 0.004, 0, { seg: 18 }));
    const key = new THREE.Group();
    add(key, sY(0.003, 0.003, 0.014, C.brassD, 0, 0, 0.007, { rx: HP, seg: 8 }), sY(0.006, 0.006, 0.005, C.ebonite, 0, 0, 0.016, { rx: HP, seg: 12 }), S(0.006, 0.022, 0.012, C.ebonite, 0, 0, 0.024, { t: 0.001 }));
    if (o.powder) {
      const fp = TX('fp-key', 64, 128, (x, w, h) => { x.clearRect(0, 0, w, h); fpPaint(x, 32, 60, 22, 40, 0.3, 'rgba(245,244,236,.9)', 7, 1.6); x.fillStyle = 'rgba(240,238,230,.35)'; x.fillRect(0, 0, w, h); });
      [-1, 1].forEach((sd) => key.add(aSheet(0.012, 0.021, fp, sd * 0.0032, 0, 0.024, { ry: sd * HP })));
      add(g, M(new THREE.CircleGeometry(0.021, 18), T.mat(0xf0eee6, { transparent: true, opacity: 0.4, depthWrite: false }), 0, 0.0635, 0, { rx: -HP, ink: false }));
    }
    key.position.set(0, 0.04, 0.019); key.rotation.z = o.turn || 0; g.add(key);
    return g;
  }
  function fpPaint(x, cx, cy, rx, ry, rot, color, seed, lw) {    // 지문 융선(와상문 + 고리)
    const r=rng(seed);x.save();x.translate(cx,cy);x.rotate(rot);
    x.beginPath();x.ellipse(0,0,rx,ry,0,0,2*PI);x.clip();
    x.strokeStyle=color;x.lineWidth=lw*.69;x.lineCap='round';
    const lean=(r()-.5)*.27;
    // Uneven ridges bend around the core. A second contact must leave
    // the first print readable on both sides of the overlap.
    for(let j=1;j<=15;j++){
      const edge=j/15,skip=r()*PI*2;
      x.beginPath();
      for(let i=0;i<=70;i++){
        const a=i*PI/35+skip,dh=edge*(1+.034*Math.sin(3*a+j*.16));
        const u=rx*(Math.cos(a)*dh+lean*(1-edge)+Math.sin(2*a)*.11*edge);
        const v=ry*(Math.sin(a)*dh*.83-.165+Math.cos(a)*.12*edge);
        if(i===0||r()<.029)x.moveTo(u,v);else x.lineTo(u,v);
      }
      x.stroke();
    }
    for(let i=0;i<7;i++){
      x.beginPath();x.moveTo(-rx,ry*(.33+i*.061));
      x.quadraticCurveTo(rx*.15,ry*(1.18+i*.05),rx,ry*(.22+i*.07));x.stroke();
    }
    x.restore();
  }
  R('tsuri-dento', {
    name: '안방 매단 전등(키 소켓·주름 갓)', room: '4 奥の間 / 7 2층 / 9 明智의 하숙', kind: 'floor', size: [0.3, 0.8, 0.3], role: '장치',
    desc: '원작 上: 발견 때 奥の間는 電燈이 꺼져 캄캄, 明智가 검은 エボナイト 스위치를 비틀자(ひねる) 켜진다. 형사는 스위치에 흰 가루를 뿌리고 電燈째 떼어 가져간다 → 스위치가 소켓에 달린 매단 전등. 下: 「電球の線が切れていたのです」 — 낡은 텅스텐 필라멘트가 저절로 끊어졌고, 明智가 당황해 전등을 움직이자 다시 붙었다. 천장 사기 ローゼット, 꼰 코드, 놋쇠 키 소켓(검은 エボナイト 날개 손잡이), 주름진 乳白 유리갓(지름 29cm), 16燭 진공 전구(배기 꼭지, 꼭대기가 검게 그을림). 밑면 y=0, 천장 2.42m에서 1.64m에 단다(서서 손이 닿는 높이). 갓·소켓 모양은 고증 추정. 상태: o.lit 이면 켜진다, o.swing=각도(라디안)면 코드째 흔들린다(흔들면 켜지는 연출), o.state=ok|broken|rejoined 필라멘트(기본 broken = 꺼진 동안).',
    build: (o = {}) => {
      const g = new THREE.Group(), top = 0.78;
      add(g, Y(0.04, 0.045, 0.025, C.porcelain, 0, top + 0.0125, 0, { seg: 16 }), Y(0.018, 0.02, 0.015, C.porcelain, 0, top - 0.007, 0, { seg: 12 }));
      const hang = new THREE.Group();
      add(hang, rod([0.002, -0.01, 0], [-0.002, -0.6, 0], 0.0028, 0x3a2a20, { ink: false }), rod([-0.002, -0.01, 0.002], [0.002, -0.6, -0.002], 0.0028, 0x4a3a2a, { ink: false }));
      const ks = keySocket({ powder: o.powder }); ks.position.y = -0.69; hang.add(ks);
      const sh = frillShade(o.lit); sh.position.y = -top; hang.add(sh);
      add(hang, tor(0.033, 0.003, C.brassD, 0, -0.67, 0, { rx: HP, ink: false, ts: 16 }));
      const b = oldBulb(0.9, o.lit ? 'ok' : (o.state || 'broken'), o.lit); b.rotation.x = PI; b.position.y = -0.69; hang.add(b);
      if (o.lit) hang.add(T.glow(0xffe2a0, 0.03, 0.03, 0.03, 0, -0.745, 0));
      hang.position.y = top; hang.rotation.z = o.swing || 0; g.add(hang);
      return g;
    },
  });

  R('furui-denkyu', {
    name: '떼어 간 낡은 전구(텅스텐 필라멘트)', room: '4 奥の間', kind: 'hand', size: [0.07, 0.12, 0.07], role: '단서',
    desc: '원작 下 「電球の線が切れていたのです。誰も消しやしなかったのですよ」, 낡은 전구는 저절로 끊어지기도 한다. 경찰이 전등째 떼어 간 16燭 진공 텅스텐 전구(지름 6cm, 높이 11.5cm, 1:1): 놋쇠 나사 꼭지와 검은 유리 절연, 서양배꼴 유리 끝의 배기 꼭지, 가운데 유리 줄기와 지지선에 지그재그로 건 필라멘트 여덟 토막. 오래 써서 꼭대기 안쪽이 검게 그을렸다. 유리 각인 「16 C.P. 100V」는 고증 추정. 상태: o.state=rejoined(기본, 끊어졌다 다시 붙어 한 토막이 꺾이고 작은 방울이 맺힌 자국) | broken(틈이 벌어짐) | ok, o.lit 이면 켜진다.',
    build: (o = {}) => {
      const g = oldBulb(1, o.lit ? 'ok' : (o.state || 'rejoined'), o.lit);
      const stamp = TX('bulbstamp', 64, 32, (x, w, h) => { x.clearRect(0, 0, w, h); htext(x, '16 C.P. 100V', w / 2, h / 2, 9, { color: 'rgba(250,250,250,.75)', font: GOTH, rtl: false, sp: 0.55 }); });
      g.add(aSheet(0.024, 0.012, stamp, 0, 0.05, 0.0255, { rx: -0.25 }));
      return g;
    },
  });

  R('key-socket', {
    name: '검은 에보나이트 스위치(키 소켓)', room: '4 奥の間', kind: 'hand', size: [0.05, 0.09, 0.06], role: '단서',
    desc: '원작 上: 유일한 물증 검은 エボナイト 스위치, 형사가 흰 가루를 뿌리자 明智의 지문만 여러 개. 私는 「明智 지문이 범인 지문을 덮었다」고 보지만(下), 실은 아무도 끄지 않았다. 전등에서 떼어 낸 놋쇠 키 소켓(지름 4cm): 위 코드 부싱, 옆으로 나온 날개 모양 エボナイト 손잡이, 아래 사기 갓 받침. 상태: o.powder(기본 true)면 손잡이에 흰 가루와 와상문 지문이 드러난다, o.turn=각도(라디안) 손잡이를 비튼 정도.',
    build: (o = {}) => keySocket({ powder: o.powder !== false, turn: o.turn }),
  });

  R('shimon-ko', {
    name: '지문 채취 도구(흰 가루·깃털 솔)', room: '4 奥の間', kind: 'hand', size: [0.25, 0.06, 0.14], role: '단서',
    desc: '원작 上: 형사가 검은 스위치에 흰 가루를 뿌려 지문을 본다. 다이쇼 경찰의 지문 채취 도구(1911년 警視庁 지문법 도입 뒤): 흰 가루 양철통(종이 라벨 「指紋粉」은 고증 추정), 깃털 솔, 확대경, 채취한 지문을 붙여 두는 검은 종이 카드. 상태: o.open 이면 통 뚜껑이 열려 흰 가루가 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      const lab = TX('fplabel', 128, 48, (x, w, h) => { x.fillStyle = '#e9e2cc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a22'; x.lineWidth = 2; x.strokeRect(3, 3, w - 6, h - 6); htext(x, '지문 가루', w / 2, h / 2, 20, { color: '#1d1a17', weight: 'bold', rtl: true }); });
      add(g, sY(0.03, 0.03, 0.05, C.tin, -0.07, 0.025, 0, { seg: 18 }), M(new THREE.CylinderGeometry(0.0302, 0.0302, 0.025, 18, 1, true), TM(0xffffff, lab), -0.07, 0.025, 0, { ink: false }));
      if (o.open) add(g, M(new THREE.CircleGeometry(0.028, 18), T.mat(0xf3f1ea), -0.07, 0.0505, 0, { rx: -HP, ink: false }), sY(0.032, 0.032, 0.008, C.tin, -0.02, 0.004, 0.05, { seg: 18 }));
      else g.add(sY(0.032, 0.032, 0.01, C.tin, -0.07, 0.054, 0, { seg: 18 }));
      add(g, rod([0.0, 0.006, -0.03], [0.1, 0.008, 0.0], 0.003, 0x6b4a2e), lathe([[0, 0], [0.008, 0.01], [0.012, 0.03], [0.006, 0.045], [0, 0.05]], 0xeae6dc, 0.12, 0.006, 0.006, { rz: -HP + 0.28, seg: 10, t: 0.001 }));
      add(g, tor(0.022, 0.003, C.black, 0.06, 0.004, -0.045, { rx: HP, ts: 18 }), M(new THREE.CircleGeometry(0.021, 18), GLASS, 0.06, 0.004, -0.045, { rx: -HP, ink: false }), rod([0.08, 0.004, -0.045], [0.12, 0.004, -0.045], 0.004, C.black));
      const card = TX('fpcard', 128, 80, (x, w, h) => { x.fillStyle = '#1b1a18'; x.fillRect(0, 0, w, h); fpPaint(x, 34, 40, 16, 26, 0.2, 'rgba(240,238,230,.85)', 3, 1.2); fpPaint(x, 90, 40, 16, 26, -0.3, 'rgba(240,238,230,.85)', 5, 1.2); });
      add(g, S(0.11, 0.002, 0.07, C.black, 0.02, 0.001, 0.035, { ry: 0.12, edges: false }), flat(0.105, 0.066, card, 0.02, 0.0022, 0.035, { rz: 0.12 }));
      return g;
    },
  });

  R('kaichu-dento', {
    name: '손전등(켜진 채)', room: '4 奥の間 / 8 뒷골목', kind: 'hand', size: [0.06, 0.06, 0.22], role: '분위기',
    desc: '원작 上: 형사가 뒷골목을 조사하고 10분쯤 뒤 켜진 채인 懐中電燈을 들고 アイスクリーム屋를 데려온다 — 路地가 캄캄하다는 것. 다이쇼의 니켈 도금 원통 손전등(길이 22cm): 굵은 머리에 반사경과 렌즈, 몸통의 미끄럼 스위치, 끈 고리. 고증 추정(모양). 상태: o.lit 이면 렌즈가 빛난다(기본 true).',
    build: (o = {}) => {
      const g = new THREE.Group(), lit = o.lit !== false, cy = 0.026;
      add(g, sY(0.018, 0.018, 0.15, C.nickel, 0, cy, -0.03, { rx: HP, seg: 18 }), lathe([[0.018, 0], [0.022, 0.015], [0.028, 0.04], [0.029, 0.05]], C.nickel, 0, cy, 0.045, { rx: HP, seg: 18, t: 0.0015 }));
      for (let i = 0; i < 5; i++) g.add(tor(0.0182, 0.0008, 0x8a8a84, 0, cy, -0.09 + i * 0.03, { ink: false, ts: 18 }));
      add(g, sY(0.019, 0.019, 0.01, 0x8a8a84, 0, cy, -0.106, { rx: HP, seg: 18 }), S(0.008, 0.005, 0.02, C.black, 0, cy + 0.019, -0.01, { t: 0.001 }), tor(0.006, 0.0012, C.nickel, 0, cy, -0.114, { ry: HP, ink: false }));
      g.add(M(new THREE.CircleGeometry(0.027, 20), lit ? LIT(0xfff2c4) : GLASS, 0, cy, 0.0955, { ink: false }));
      if (lit) g.add(T.glow(0xffeeb8, 0.03, 0.03, 0.006, 0, cy, 0.097));
      return g;
    },
  });

  R('oshiire', {
    name: '벽장 1간', room: '4 奥の間', kind: 'wall', size: [1.82, 2.42, 0.91], role: '구조',
    desc: '6畳 왼쪽(서) 半間 줄의 벽장(원문에 없음 — 安長屋 6畳의 흔한 꾸밈, 고증 추정). 폭 1間·깊이 半間, 中段 위에 무명 이불과 모기장 상자, 아래 고리짝. 안주인은 이 벽장 앞 다다미 위, 왼쪽 벽 쪽에 쓰러져 있었다(원작 上 왼쪽 벽 쪽 — 시신은 만들지 않는다). 벽 안쪽 공간을 방 쪽으로 내밀어 만들었다(앞면 z=0.91이 방 벽선). 상태: o.open 이면 왼쪽 襖가 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), H = 2.42, D = 0.91, W = 1.82, kmo = 1.76, w = C.sugiL;
      add(g, B(W, kmo, 0.02, w, 0, kmo / 2, 0.01), B(0.02, kmo, D - 0.1, w, -W / 2 + 0.01, kmo / 2, (D - 0.1) / 2), B(0.02, kmo, D - 0.1, w, W / 2 - 0.01, kmo / 2, (D - 0.1) / 2), B(W - 0.04, 0.02, D - 0.1, w, 0, 0.01, (D - 0.1) / 2), B(W - 0.04, 0.015, D - 0.1, w, 0, kmo - 0.01, (D - 0.1) / 2));
      add(g, B(W - 0.04, 0.03, D - 0.12, C.sugi, 0, 0.78, (D - 0.12) / 2), B(W - 0.04, 0.05, 0.02, C.sugi, 0, 0.77, D - 0.13));
      [[0x6a4e44, 0.85], [0xd8cfbc, 0.97], [0x3e4a5a, 1.09], [0x8a6a58, 1.21]].forEach(([c, y], i) => g.add(B(0.95, 0.12, 0.68, c, -0.35 + (i % 2) * 0.03, y, 0.38, { t: 0.005 })));
      add(g, B(0.5, 0.28, 0.4, 0xa88a5a, 0.5, 0.94, 0.35, { t: 0.004 }), B(0.72, 0.3, 0.45, 0xa88a5a, 0.4, 0.17, 0.32, { t: 0.005 }), B(0.74, 0.06, 0.47, 0x9a7c4c, 0.4, 0.33, 0.32, { t: 0.004 }));
      add(g, B(W, 0.02, 0.1, C.hinoki, 0, 0.01, D - 0.05), B(W, 0.045, 0.1, C.sugi, 0, kmo + 0.0225, D - 0.05), B(W, H - kmo - 0.045, 0.04, C.tsuchi, 0, kmo + 0.045 + (H - kmo - 0.045) / 2, D - 0.02), B(0.08, H, 0.1, C.sugi, W / 2 - 0.04, H / 2, D - 0.05));
      const pw = W / 2 + 0.01;
      [0, 1].forEach((i) => { const p = fusumaPanel(pw, kmo - 0.02, 'c', i ? 'left' : 'right'); p.position.set(-W / 4 + i * (W / 2) + (o.open && i === 0 ? W / 2 - 0.02 : 0), 0.02, D - 0.085 + i * 0.03); g.add(p); });
      return at(g, -0.45, 0.82, 0.5);
    },
  });

  R('tokonoma', {
    name: '벽감(싸구려 셋집의 낮은 벽감) 1간', room: '4 奥の間', kind: 'wall', size: [1.82, 2.42, 0.91], role: '구조',
    desc: '원문에 없음 — 安長屋 6畳에 흔한 다다미와 같은 높이의 踏込床(고증 추정). 그을린 삼나무 각 床柱, 落とし掛け, 삼나무 床板, 위 小壁. 값싼 산수 인쇄 족자와 대나무 一輪挿し에 도라지꽃(9월). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), H = 2.42, D = 0.88;
      add(g, B(1.82, H, 0.03, 0xa48c68, 0, H / 2, 0.015), B(0.03, H, D, C.tsuchi, -0.895, H / 2, D / 2), B(0.03, H, D, C.tsuchi, 0.895, H / 2, D / 2));
      add(g, B(1.76, 0.03, D - 0.04, C.sugiL, 0, 0.035, (D - 0.04) / 2), B(1.82, 0.05, 0.05, C.susu, 0, 0.025, D - 0.025));
      add(g, B(0.09, H, 0.09, C.sugi, 0.865, H / 2, D - 0.045), B(1.74, 0.07, 0.06, C.sugi, -0.04, 1.85, D - 0.03), B(1.82, H - 1.885, 0.04, C.tsuchi, 0, 1.885 + (H - 1.885) / 2, D + 0.01));
      const kj = TX('kakejiku', 128, 384, (x, w, h) => { x.fillStyle = '#6a5a40'; x.fillRect(0, 0, w, h); x.fillStyle = '#e6dcc4'; x.fillRect(14, 50, w - 28, h - 110); x.strokeStyle = 'rgba(40,36,30,.7)'; x.lineWidth = 2; x.beginPath(); x.moveTo(24, 210); x.quadraticCurveTo(50, 130, 70, 170); x.quadraticCurveTo(90, 110, 104, 200); x.stroke(); x.fillStyle = 'rgba(40,36,30,.3)'; x.beginPath(); x.moveTo(18, 260); x.quadraticCurveTo(64, 220, 110, 262); x.lineTo(110, 300); x.lineTo(18, 300); x.fill(); x.fillStyle = 'rgba(160,50,40,.8)'; x.fillRect(88, 280, 9, 9); });
      add(g, vsheet(0.42, 1.26, kj, -0.25, 1.15, 0.034), Y(0.011, 0.011, 0.5, C.urushi, -0.25, 0.51, 0.04, { rz: HP }), Y(0.008, 0.008, 0.44, C.sugi, -0.25, 1.79, 0.036, { rz: HP }));
      add(g, Y(0.03, 0.032, 0.28, C.bamboo, 0.38, 0.19, 0.3, { seg: 10 }), rod([0.38, 0.33, 0.3], [0.34, 0.55, 0.32], 0.003, C.leafD), ball(0.022, 0x5a5aa0, 0.34, 0.56, 0.32), ball(0.018, 0x6a6ab0, 0.4, 0.5, 0.3));
      return g;
    },
  });

  // The opening itself remains a single selectable sheet. The shaded
  // corridor behind the open leaf and the yard seen from the tatami room
  // are different places, so they need different vanishing points.
  function duskView(court) {
    return TX(court?'engawa-night':'kitchen-night',512,512,(x,w,h)=>{
      const r=rng(153);
      function poly(c,...pts){
        x.fillStyle=c;x.beginPath();for(const [u,v] of pts)x.lineTo(u,v);x.closePath();x.fill();
      }
      function rect(c,a,b,W,H){x.fillStyle=c;x.fillRect(a,b,W,H)}
      function grad(a,b,y,v){
        const m=x.createLinearGradient(0,y,0,v);m.addColorStop(0,a);m.addColorStop(1,b);return m;
      }
      if(court){
        rect(grad('#1c2940','#7c8b94',0,299),0,0,w,h);
        // The rear roofs and vegetation sit behind the plank fence.
        for(let i=0;i<8;i++){
          const u=i*94-38,v=154+r()*40;
          rect('#252939',u,v,107,98);
          poly('#1a2131',[u-15,v],[u+49,v-43],[u+122,v],[u+120,v+5],[u-13,v+5]);
          if(i%3)rect('#976e46',u+66,v+16,12,13);
        }
        rect('#11191e',0,198,w,146);
        for(let j=0;j<32;j++)rect(j%3?'#363331':'#363839',j*16,201+r()*4,15,141);
        for(const j of [0,6,15,22,30])rect('#222528',j*16,192,8,154);
        for(const y of [196,237,318]){rect('#252323',0,y,w,8);rect('#59473c',0,y,w,1)}
        rect(grad('#21282b','#41433e',342,438),0,340,w,172);
        rect('#282523',327,197,175,166);
        for(let i=0;i<18;i++)rect(i%2?'#4a3d36':'#433930',329+i*9.5,200,9,157);
        poly('#101925',[297,212],[334,161],[479,161],[524,212]);
        rect('#181b20',316,208,196,9);rect('#171d1c',367,222,72,138);rect('#302d2a',370,226,64,131);
        for(let j=0;j<6;j++)rect('#8a6946',376+j*9,235,6,10);
        // A bough hangs above the yard rather than across the opening.
        poly('#191b19',[34,380],[62,355],[89,148],[73,52],[81,0],[50,0],[60,135]);
        poly('#18191b',[62,170],[145,108],[218,72],[134,124],[75,196]);
        for(let j=0;j<480;j++){
          const a=r()*6.28,t=Math.sqrt(r()),u=91+196*Math.cos(a)*t,v=50+101*Math.sin(a)*t;
          x.fillStyle=j%6?'#162123':'#293733';x.beginPath();x.ellipse(u,v,12+r()*13,4+r()*8,a,0,7);x.fill();
        }
        for(let i=0;i<650;i++){
          const u=w*r(),v=360+76*r();rect(i%5?'#151c2055':'#86786445',u,v,1+r()*6,1+r()*1.5);
        }
        for(let i=0;i<7;i++){
          const u=139+i*34,v=426-i*9;
          poly('#252526',[u-23,v],[u+8,v-5],[u+26,v],[u+14,v+6],[u-21,v+3]);
          poly('#5b5750',[u-23,v-3],[u+8,v-7],[u+26,v-3],[u+14,v+1],[u-21,v]);
        }
        for(const u of [21,478]){rect('#1d1b1b',u,0,23,h);rect('#534137',u+1,0,3,h)}
        for(let i=0;i<4;i++){rect('#292321',0,439+i*20,512,20);rect('#5c4536',0,440+i*20,512,18)}
        for(let i=0;i<110;i++)rect('#271c1866',w*r(),440+r()*74,18+r()*56,1);
      }else{
        rect(grad('#191719','#423431',0,410),0,0,w,h);
        for(let i=0;i<24;i++)rect(i%2?'#242126':'#292327',i*22,108,21,256);
        for(let j=0;j<2;j++){
          const u=130+127*j;
          rect('#14151a',u,142,123,227);rect(grad('#374051','#6d6760',142,321),u+6,149,111,166);
          for(let k=0;k<4;k++)rect('#25242b',u+6+28*k,148,3,168);
          for(let k=0;k<6;k++)rect('#232229',u+6,149+28*k,111,3);
          rect('#342927',u+5,318,112,42);
        }
        for(const t of [0,1]){
          const u=t?512:0,v=t?399:103;
          poly('#241f1e',[u,0],[v,101],[v,370],[u,512]);
          for(const a of [.01,.27,.52,.75,.94]){
            const m=v+(u-v)*a;
            rect('#141216',m,104*(1-a),8,270+146*a);
          }
          poly('#141218',[u,42],[v,130],[v,151],[u,84]);
        }
        poly('#171616',[103,365],[399,365],[512,512],[0,512]);
        for(let j=0;j<10;j++)poly(j%2?'#443531':'#40302a',[105+j*29,366],[132+j*29,366],[-54+(j+1)*62,512],[-51+j*62,512]);
        for(const v of [369,405,473])rect('#1d1918',0,v,w,3);
      }
      const vig=x.createRadialGradient(258,253,68,258,253,330);
      vig.addColorStop(0,'#100f1200');vig.addColorStop(1,'#0f0d0dbd');rect(vig,0,0,w,h);
    });
  }

  R('hiraki-do', {
    name: '여닫이문 반 간(마루방 쪽)', room: '4 奥の間 / 5 부엌', kind: 'wall', size: [0.91, 2.42, 0.1], role: '장치',
    desc: '원작 上: 6畳 안쪽 안쪽 왼쪽 半間은 開き戸, 그 안이 二畳의 板の間. 폭 3尺 개구부에 그을린 삼나무 판문 한 짝(0.8 × 1.72m), 가로 띠장 셋, 무쇠 경첩 둘, 나무 손잡이와 걸쇠, 위 小壁. 상태: o.open 이면 앞쪽(보는 쪽)으로 70° 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 0.91, kmo = 1.76, dw = 0.8, dh = 1.72;
      add(g, B(0.06, 2.42, 0.1, C.sugi, -W / 2 + 0.03, 1.21, 0.05), B(0.06, 2.42, 0.1, C.sugi, W / 2 - 0.03, 1.21, 0.05), B(W - 0.12, 0.02, 0.1, C.hinoki, 0, 0.01, 0.05), B(W - 0.12, 0.045, 0.1, C.sugi, 0, kmo + 0.0225, 0.05), B(W - 0.12, 2.42 - kmo - 0.045, 0.04, C.tsuchi, 0, kmo + 0.045 + (2.42 - kmo - 0.045) / 2, 0.02));
      g.add(bsheet(W - 0.12, kmo, { map:duskView(false) }, 0, kmo / 2, 0.003));
      const d = new THREE.Group();
      for (let i = 0; i < 4; i++) d.add(B(dw / 4 - 0.004, dh, 0.022, i % 2 ? 0x6e543f : 0x654c38, dw / 8 + (i * dw) / 4, dh / 2, 0, { t: 0.003, edges: false }));
      [0.2, 0.86, 1.52].forEach((y) => d.add(B(dw - 0.04, 0.06, 0.016, C.susu, dw / 2, y, 0.019, { t: 0.003 })));
      [0.25, 1.47].forEach((y) => d.add(S(0.03, 0.08, 0.006, C.iron, 0.02, y, 0.014)));
      add(d, B(0.025, 0.12, 0.03, C.susu, dw - 0.07, 0.95, 0.025, { t: 0.002 }), S(0.05, 0.012, 0.008, C.iron, dw - 0.03, 0.88, 0.014));
      d.position.set(-dw / 2, 0.02, 0.06); d.rotation.y = o.open ? -1.22 : 0; g.add(d);
      return g;
    },
  });

  R('engawa-shoji', {
    name: '툇마루 쪽 한 간 개구부(여름)', room: '4 奥の間', kind: 'wall', size: [1.82, 2.42, 0.17], role: '구조',
    desc: '원작 上: 6畳 안쪽 안쪽 오른쪽 一間은 폭 좁은 縁側 너머 마당과 便所, 마당 건너 板塀 — 여름이라 열어 두어 다 보인다. 1間 개구부(敷居·鴨居 1.76m·小壁), 여름이라 腰障子는 떼어 두고 鴨居에 말아 올린 簾만 걸었다(고증 추정). 개구부 너머로 흐린 밤하늘. 상태: o.closed 이면 腰障子 두 짝을 끼워 닫는다, o.sudare 이면 簾을 내린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.82, kmo = 1.76;
      add(g, B(0.08, 2.42, 0.12, C.sugi, -W / 2 + 0.04, 1.21, 0.06), B(0.08, 2.42, 0.12, C.sugi, W / 2 - 0.04, 1.21, 0.06), B(W, 0.025, 0.12, C.hinoki, 0, 0.0125, 0.06), B(W, 0.05, 0.12, C.sugi, 0, kmo + 0.025, 0.06), B(W - 0.16, 2.42 - kmo - 0.05, 0.04, C.tsuchi, 0, kmo + 0.05 + (2.42 - kmo - 0.05) / 2, 0.02));
      if (!o.closed) g.add(bsheet(W - 0.16, kmo, { map:duskView(true) }, 0, kmo / 2, 0.003));
      if (o.closed) [0, 1].forEach((i) => { const p = new THREE.Group(), pw = W / 2 - 0.03; add(p, B(0.03, kmo - 0.03, 0.03, C.hinoki, -pw / 2 + 0.015, (kmo - 0.03) / 2, 0), B(0.03, kmo - 0.03, 0.03, C.hinoki, pw / 2 - 0.015, (kmo - 0.03) / 2, 0), B(pw, 0.35, 0.02, C.hinoki, 0, 0.175, 0), B(pw, 0.03, 0.03, C.hinoki, 0, kmo - 0.045, 0), bsheet(pw - 0.06, kmo - 0.42, { color: C.shoji }, 0, 0.35 + (kmo - 0.42) / 2, -0.004)); for (let k = 1; k < 3; k++) p.add(S(0.01, kmo - 0.42, 0.012, C.hinoki, -pw / 2 + 0.03 + ((pw - 0.06) / 3) * k, 0.35 + (kmo - 0.42) / 2, 0, { edges: false })); for (let k = 1; k < 6; k++) p.add(S(pw - 0.06, 0.01, 0.012, C.hinoki, 0, 0.35 + ((kmo - 0.42) / 6) * k, 0, { edges: false })); p.position.set(-W / 4 + 0.02 + i * (W / 2 - 0.04), 0.025, 0.04 + i * 0.04); g.add(p); });
      const sd = TX('sudare', 128, 128, (x, w, h) => { x.fillStyle = '#b8a070'; x.fillRect(0, 0, w, h); for (let j = 0; j < h; j += 3) { x.fillStyle = j % 6 ? 'rgba(90,70,40,.35)' : 'rgba(255,240,200,.15)'; x.fillRect(0, j, w, 1); } [20, 64, 108].forEach((cx) => { x.fillStyle = '#5a4030'; x.fillRect(cx, 0, 2, h); }); });
      if (o.sudare) g.add(M(new THREE.PlaneGeometry(W - 0.2, 1.5), T.mat(0xffffff, { map: sd, transparent: true, opacity: 0.85, side: THREE.DoubleSide }), 0, kmo - 0.75, 0.13, { ink: false }));
      else add(g, Y(0.04, 0.04, W - 0.2, C.straw, 0, kmo - 0.04, 0.13, { rz: HP, seg: 12 }), rod([-0.5, kmo + 0.02, 0.12], [-0.5, kmo - 0.08, 0.13], 0.003, 0x5a4030), rod([0.5, kmo + 0.02, 0.12], [0.5, kmo - 0.08, 0.13], 0.003, 0x5a4030));
      return g;
    },
  });

  R('kaidan', {
    name: '2층 계단(맹장지 뒤)', room: '4 奥の間 / 7 2층', kind: 'floor', size: [0.87, 2.78, 2.39], role: '구조',
    desc: '원작 上: 襖 안은 2층 계단과 物入場, 형사가 2층에 올라갔다 내려온다. 安長屋의 가파른 삼나무 계단(폭 0.75m, 12단, 한 단 높이 0.227m, 경사 약 50°), 옆판 둘과 디딤판만 있고 챌판은 없다. 오른쪽에 새끼줄 난간. 앞(+z)이 발치, 뒤가 2층 바닥(6畳 바닥에서 2.72m). 계단 밑이 物入場. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), n = 12, rise = 2.72 / n, run = 2.2 / n, W = 0.75;
      [-1, 1].forEach((s) => g.add(plank([s * (W / 2 + 0.02), 0.06, 1.12], [s * (W / 2 + 0.02), 2.7, -1.1], 0.04, 0.22, C.sugi, { t: 0.006 })));
      for (let i = 0; i < n; i++) g.add(B(W, 0.035, run + 0.04, i % 2 ? C.sugiL : 0x9e7a52, 0, rise * (i + 1) - 0.0175, 1.15 - run * (i + 0.5), { t: 0.004 }));
      add(g, rod([W / 2 + 0.06, 1.0, 1.05], [W / 2 + 0.06, 3.0 - 0.3, -1.05], 0.008, C.straw), rod([W / 2 + 0.06, 0.0, 1.1], [W / 2 + 0.06, 1.0, 1.05], 0.02, C.sugi));
      return g;
    },
  });

  R('chadansu', {
    name: '찻장', room: '4 奥の間', kind: 'floor', size: [0.76, 0.95, 0.36], role: '분위기',
    desc: '서민 6畳의 작은 삼나무 茶箪笥(폭 0.75·높이 0.9m): 위 미닫이 작은 장, 가운데 터진 선반에 찻잔, 아래 서랍 둘과 미닫이. 위에 양철 茶筒과 흙 急須. 고증 추정. 상태: o.open 이면 위 미닫이가 열린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 0.75, H = 0.9, D = 0.35, c = 0x8a6040;
      add(g, B(W, 0.03, D, c, 0, H - 0.015, 0), B(0.02, H - 0.03, D, c, -W / 2 + 0.01, (H - 0.03) / 2, 0), B(0.02, H - 0.03, D, c, W / 2 - 0.01, (H - 0.03) / 2, 0), B(W - 0.04, H - 0.03, 0.01, 0x6e4a30, 0, (H - 0.03) / 2, -D / 2 + 0.005), B(W, 0.04, D, 0x5a3c24, 0, 0.02, 0));
      [0.3, 0.52, 0.66].forEach((y) => g.add(B(W - 0.04, 0.015, D - 0.02, c, 0, y, 0)));
      [-1, 1].forEach((s) => { const p = S(W / 2 - 0.03, 0.2, 0.01, 0xa07a52, s * (W / 4) + (o.open && s < 0 ? W / 2 - 0.04 : 0), 0.77, D / 2 - (s < 0 ? 0.01 : 0.02)); g.add(p); g.add(S(0.012, 0.03, 0.004, C.black, s * (W / 4) + (o.open && s < 0 ? W / 2 - 0.04 : 0) + s * -0.1, 0.77, D / 2 - (s < 0 ? 0.004 : 0.014), { ink: false })); });
      for (let i = 0; i < 3; i++) g.add(sY(0.035, 0.025, 0.05, C.porcelain, -0.22 + i * 0.12, 0.555, 0, { seg: 12 }));
      [0.14, 0.24].forEach((y, i) => add(g, S(W - 0.06, 0.085, 0.01, 0xa07a52, 0, y, D / 2 - 0.005), ball(0.01, C.brassD, 0, y, D / 2 + 0.005)));
      add(g, sY(0.04, 0.04, 0.12, C.tin, -0.2, H + 0.06, 0, { seg: 14 }), lathe([[0.04, 0], [0.065, 0.03], [0.065, 0.07], [0.03, 0.09], [0, 0.09]], 0x7a5a44, 0.15, H, 0, { seg: 14 }), rod([0.21, H + 0.05, 0], [0.25, H + 0.07, 0], 0.008, 0x7a5a44));
      return at(g, 0, H + 0.02, 0);
    },
  });

  R('kyodai', {
    name: '안주인의 경대', room: '4 奥の間', kind: 'floor', size: [0.46, 0.88, 0.33], role: '분위기',
    desc: '앉아서 쓰는 다이쇼의 작은 鏡台: 서랍 셋 달린 받침 위 기둥 둘에 걸린 네모 거울, 거울을 덮는 꽃무늬 천(鏡掛け)을 반쯤 걷었다. 위에 회양목 빗, 화장수 병, 白粉 단지. 고증 추정. 상태: o.covered 이면 천을 다 내린다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x7a4e30;
      add(g, B(0.44, 0.26, 0.3, c, 0, 0.13, 0), B(0.46, 0.02, 0.32, 0x5a3420, 0, 0.27, 0));
      [0.06, 0.13, 0.2].forEach((y) => add(g, S(0.4, 0.055, 0.01, 0x8a5a38, 0, y, 0.152), ball(0.008, C.brassD, 0, y, 0.16)));
      add(g, B(0.025, 0.55, 0.025, c, -0.18, 0.55, -0.08), B(0.025, 0.55, 0.025, c, 0.18, 0.55, -0.08), B(0.32, 0.42, 0.02, c, 0, 0.6, -0.07, { rx: -0.08 }), M(new THREE.PlaneGeometry(0.28, 0.38), T.mat(0xaebcc2, { emissive: 0x18242a }), 0, 0.6, -0.058, { rx: -0.08, ink: false }));
      const cl = TX('kyokake', 64, 128, (x, w, h) => { x.fillStyle = '#7a3a3a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(240,220,190,.7)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc((i * 23) % w, 10 + i * 15, 5, 0, 7); x.fill(); } });
      g.add(M(new THREE.PlaneGeometry(0.34, o.covered ? 0.44 : 0.2), T.mat(0xffffff, { map: cl, side: THREE.DoubleSide }), 0, o.covered ? 0.6 : 0.72, -0.045, { rx: -0.08, ink: false }));
      add(g, S(0.07, 0.012, 0.025, 0xd8b878, -0.12, 0.286, 0.08), lathe([[0.015, 0], [0.018, 0.05], [0.008, 0.07], [0.006, 0.09], [0, 0.09]], 0, 0.1, 0.28, 0.05, { mat: T.mat(0x8aa0a0, { transparent: true, opacity: 0.6 }), ink: false, seg: 10 }), sY(0.025, 0.025, 0.03, C.porcelain, 0.16, 0.295, 0.08, { seg: 12 }));
      return g;
    },
  });

  R('zabuton', {
    name: '방석', room: '4 奥の間', kind: 'floor', size: [0.55, 0.08, 0.59], role: '분위기',
    desc: '무명 줄무늬 겉감의 방석(0.55 × 0.59m), 네 귀에 술, 가운데 실매듭. 고증 추정. 발견 뒤 6畳에 남은 「사람이 있었던 흔적」으로만 쓴다(수위: 시신 대신). 상태: o.askew 이면 한 귀가 접혀 젖혀져 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), tex = TX('zabuton', 128, 128, (x, w, h) => { x.fillStyle = '#7a4a34'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 12) { x.fillStyle = 'rgba(30,20,15,.35)'; x.fillRect(i, 0, 4, h); x.fillStyle = 'rgba(230,200,150,.18)'; x.fillRect(i + 6, 0, 2, h); } });
      const top = TM(0xffffff, tex);
      add(g, B(0.55, 0.07, 0.59, 0x7a4a34, 0, 0.035, 0, { mat: top, t: 0.004, edges: false }), ball(0.012, 0x3a2a20, 0, 0.072, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(ball(0.014, 0x3a2a20, sx * 0.27, 0.04, sz * 0.29)));
      if (o.askew) { const f = M(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.2, 0), new THREE.Vector2(0, 0.2)])), top, 0.27, 0.076, 0.29, { rx: -HP, ry: PI, ink: false }); g.add(f); }
      return g;
    },
  });

  R('uchiwa', {
    name: '떨어진 부채', room: '4 奥の間', kind: 'hand', size: [0.25, 0.01, 0.39], role: '분위기',
    desc: '다다미에 떨어진 대나무 살 団扇(지름 25cm, 자루 14cm): 흰 종이에 남색 금붕어 그림, 테두리 종이띠. 9월 무더운 밤, 6畳에 사람이 있었다는 흔적(수위: 시신 대신). 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const tex = TX('uchiwa', 128, 128, (x, w, h) => { x.fillStyle = '#efe9da'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,120,70,.4)'; for (let i = 0; i < 24; i++) { const a = (i / 24) * PI * 2; x.beginPath(); x.moveTo(64, 120); x.lineTo(64 + Math.cos(a) * 80, 64 + Math.sin(a) * 80); x.stroke(); } x.fillStyle = '#2c3e63'; x.beginPath(); x.ellipse(60, 58, 18, 10, 0.4, 0, 7); x.fill(); x.beginPath(); x.moveTo(44, 48); x.lineTo(30, 38); x.lineTo(34, 60); x.fill(); x.fillStyle = '#b8432f'; x.beginPath(); x.ellipse(82, 82, 10, 6, -0.3, 0, 7); x.fill(); });
      add(g, M(new THREE.CircleGeometry(0.125, 28), TM(0xffffff, tex), 0, 0.004, -0.07, { rx: -HP, ink: false }), tor(0.125, 0.0025, 0x2c3e63, 0, 0.004, -0.07, { rx: HP, ts: 28 }));
      add(g, rod([0, 0.004, 0.05], [0, 0.004, 0.19], 0.006, C.bamboo), rod([0, 0.004, -0.07], [0, 0.004, 0.05], 0.003, C.bamboo));
      return g;
    },
  });

  R('kayari', {
    name: '모기향 그릇', room: '4 奥の間', kind: 'floor', size: [0.16, 0.24, 0.18], role: '분위기',
    desc: '縁側 쪽 다다미 끝에 둔 흙 蚊遣り豚(常滑풍 질그릇), 안에 渦巻 蚊取り線香(1902년 발매 뒤 보편), 입에서 가는 연기. 9월 초의 모기 소리와 냄새. 고증 추정. 상태: o.smoke=false 면 꺼져 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x8a5a3a;
      g.add(lathe([[0.0, -0.075], [0.05, -0.07], [0.075, -0.04], [0.08, 0], [0.075, 0.04], [0.05, 0.07], [0.03, 0.08]], c, 0, 0.085, -0.01, { rx: HP, seg: 18, s: [1, 1, 1] }));
      add(g, M(new THREE.CircleGeometry(0.03, 16), DARK, 0, 0.085, 0.072, { ink: false }), ball(0.012, c, -0.04, 0.15, -0.06), ball(0.012, c, 0.04, 0.15, -0.06));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(Y(0.012, 0.014, 0.025, c, sx * 0.04, 0.0125, sz * 0.03 - 0.01, { seg: 8 })));
      add(g, M(new THREE.CircleGeometry(0.008, 8), DARK, 0.025, 0.11, -0.07, { ink: false }));
      if (o.smoke !== false) { let p = [0, 0.09, 0.075]; for (let i = 0; i < 5; i++) { const q = [Math.sin(i * 1.3) * 0.02, p[1] + 0.03, 0.075 + i * 0.004]; g.add(rod(p, q, 0.0015, T.mat(0xcfcac0, { transparent: true, opacity: 0.45 - i * 0.07, depthWrite: false }), { ink: false })); p = q; } }
      return g;
    },
  });

  function yukataTex(k, kind) {
    return TX('yukata-' + k, 256, 256, (x, w, h) => {
      x.fillStyle = '#eeeae0'; x.fillRect(0, 0, w, h);
      if (kind === 'chugata') {      // 荒い中形 — 흰 바탕에 굵게 물들인 남색 국화·물결
        x.fillStyle = '#2c3e63'; const r = rng(77);
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const cx = 32 + i * 64 + (j % 2) * 32, cy = 32 + j * 64; for (let p = 0; p < 10; p++) { x.beginPath(); x.ellipse(cx + Math.cos((p / 10) * PI * 2) * 12, cy + Math.sin((p / 10) * PI * 2) * 12, 9, 4, (p / 10) * PI * 2, 0, 7); x.fill(); } x.fillStyle = '#eeeae0'; x.beginPath(); x.arc(cx, cy, 5, 0, 7); x.fill(); x.fillStyle = '#2c3e63'; }
        x.strokeStyle = '#2c3e63'; x.lineWidth = 6; for (let j = 0; j < 4; j++) { x.beginPath(); for (let px = 0; px <= w; px += 16) x.lineTo(px, 64 + j * 64 + Math.sin(px / 16 + r()) * 5); x.stroke(); }
      } else if (kind === 'bojima') {  // 明智의 「荒い棒縞」 — 굵은 남색 세로줄 둘씩
        for (let i = 0; i < w; i += 64) { x.fillStyle = '#1f2a44'; x.fillRect(i + 6, 0, 18, h); x.fillRect(i + 30, 0, 6, h); }
      } else {                         // 宿屋の貸浴衣 — 굵은 검은 棒縞(흰 바탕과 같은 폭)
        for (let i = 0; i < w; i += 32) { x.fillStyle = '#141414'; x.fillRect(i, 0, 16, h); }
      }
      x.fillStyle = 'rgba(80,70,50,.05)'; for (let i = 0; i < 30; i++) x.fillRect((i * 37) % w, (i * 53) % h, 20, 2);
    });
  }
  function foldedYukata(k, kind, o = {}) {      // 개어 놓은 浴衣(本だたみ) + 띠
    const g = new THREE.Group(), tex = yukataTex(k, kind), mat = TM(0xffffff, tex), w = 0.4, d = 0.3;
    add(g, B(w, 0.04, d, 0, 0, 0.02, 0, { mat, t: 0.003 }), B(w - 0.02, 0.012, d - 0.02, 0, 0.005, 0.046, 0.004, { mat, t: 0.002 }));
    add(g, B(0.04, 0.054, d - 0.02, kind === 'chugata' ? C.ai : 0x2a2a2a, -w / 2 + 0.05, 0.027, 0, { t: 0.002 }), B(0.012, 0.012, d - 0.06, C.yukata, -w / 2 + 0.05, 0.058, 0, { t: 0.001 }));
    if (o.obi) { const ob = Y(0.03, 0.03, 0.16, o.obi, w / 2 - 0.06, 0.08, -0.06, { rz: HP, seg: 16 }); g.add(ob); }
    return g;
  }
  R('yukata-chugata', {
    name: '안주인의 큼직한 무늬 유카타(증거로 개어 둔 것)', room: '4 奥の間', kind: 'hand', size: [0.62, 0.11, 0.62], role: '단서',
    desc: '원작 上: 안주인은 「荒い中形模様の湯衣」 차림이었다(棒縞가 아니다). 경찰이 증거로 걷어 風呂敷 위에 개어 둔 것(게임 설정 — 수위: 시신 대신): 흰 바탕에 남색으로 굵게 물들인 국화·물결 中形, 감색 깃, 위에 말아 둔 붉은 半幅帯, 아래 감색 唐草 風呂敷. 무늬 도안은 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      const fr = TX('furoshiki', 128, 128, (x, w, h) => { x.fillStyle = '#2b4a3a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(220,230,210,.55)'; x.lineWidth = 3; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(16 + i * 32, 16 + j * 32, 10, 0, 4.5); x.stroke(); } });
      add(g, M(new THREE.PlaneGeometry(0.62, 0.62), TM(0xffffff, fr), 0, 0.002, 0, { rx: -HP, ink: false }));
      const y = foldedYukata('chugata', 'chugata', { obi: 0x8a3a34 }); y.position.y = 0.003; y.rotation.y = 0.15; g.add(y);
      return g;
    },
  });

  function techouPage(k, cols, o = {}) {
    return TX('techou-' + k, 192, 280, (x, w, h) => {
      agePaper(x, w, h, '#ece6d4', o.seed || 51, 3);
      x.strokeStyle = 'rgba(90,110,150,.3)'; for (let cx = w - 16; cx > 8; cx -= 22) { x.beginPath(); x.moveTo(cx, 10); x.lineTo(cx, h - 10); x.stroke(); }
      cols.forEach((t, i) => vtext(x, t, w - 27 - i * 22, 16, 15, { color: 'rgba(50,50,60,.88)' }));
    });
  }
  R('shunin-techou', {
    name: '사법 주임의 수첩(흑백 증언)', room: '4 奥の間', kind: 'hand', size: [0.2, 0.01, 0.14], role: '단서',
    desc: '원작 上: K警察署 司法主任이 진술을 받아 적는다. 工業学校 학생 둘은 8시쯤 격자 틈의 남자를 보았는데 한 명은 「着物は黒いものでした」, 한 명은 「確かに白い着物を着ていました」. 私의 진술 — 8시쯤 격자가 닫혔고 그때 전등은 켜져 있었다, 8시 반쯤 明智 입장. 검은 클로스 표지 경찰 수첩을 펼친 면, 연필 세로쓰기. 증언 두 줄은 원문 요지, 나머지 문면 배치는 게임 설정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), pw = 0.095, pd = 0.135;
      const L1 = techouPage('r', ['9월 5일 밤 헌책방', '1. 발견자: 나', '8시쯤 격자 닫힘', '그때 전등 켜져 있었음', '8시 반쯤 아케치 들어옴', '1. 책 도둑 넷'], { seed: 51 });
      const L2 = techouPage('l', ['1. 공업학교 학생', 'A 옷은 검은 것이었습니다', 'B 분명히 흰 옷을', '  입고 있었습니다', '허리띠로 보아 남자', '허리 아래만 보임'], { seed: 53 });
      [-1, 1].forEach((s) => add(g, S(pw + 0.003, 0.003, pd + 0.004, 0x1d1c1a, s * (pw / 2 + 0.002), 0.0015, 0), S(pw, 0.004, pd, 0xece6d4, s * (pw / 2 + 0.002), 0.005, 0, { edges: false })));
      add(g, flat(pw - 0.004, pd - 0.004, L1, pw / 2 + 0.002, 0.0072, 0), flat(pw - 0.004, pd - 0.004, L2, -pw / 2 - 0.002, 0.0072, 0), rod([0.02, 0.009, 0.072], [0.1, 0.009, 0.06], 0.0035, 0x5a7a4a));
      return g;
    },
  });

  // ======================================================================
  // 5. 板の間 二畳·流し場·裏口 — 上
  // ======================================================================
  R('itanoma', {
    name: '마루방(다다미 두 장 넓이)', room: '5 부엌', kind: 'floor', size: [1.82, 0.45, 1.82], role: '구조',
    desc: '원작 上: 開き戸 안의 二畳 정도의 板の間. 土間에서 0.45m 올린 송판 마루 1間 사방(널 여섯 장, 닳고 그을림), 앞(+z, 流し場 쪽)에 그을린 上がり框, 밑은 어두운 틈. 설치 때 앞면이 流し場(북)을 보게 돌린다. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), W = 1.82, h = 0.45, tex = grainTex('itanoma', '#7d6048', 'rgba(40,25,15,.5)', { seams: 6, seed: 13 });
      add(g, B(W, h - 0.03, W, C.susuD, 0, (h - 0.03) / 2, 0, { t: 0.006 }), B(W, 0.03, W, 0x7d6048, 0, h - 0.015, 0, { mat: TM(0xffffff, tex), t: 0.004 }), B(W, 0.08, 0.1, C.susu, 0, h - 0.04, W / 2 - 0.05));
      g.add(M(new THREE.PlaneGeometry(W - 0.1, h - 0.12), DARK, 0, (h - 0.12) / 2 + 0.02, W / 2 + 0.001, { ink: false }));
      return at(g, 0.3, h + 0.02, 0.2);
    },
  });

  R('nagashi', {
    name: '개수대(나무 개수대·수도꼭지·물독)', room: '5 부엌', kind: 'floor', size: [1.15, 1.1, 0.51], role: '분위기',
    desc: '원작 上 裏口에 이어진 좁은 流し場. 다이쇼 長屋의 나무 개수대(길이 0.9m, 높이 0.75m, 안을 함석으로 덧댐)와 벽에서 나온 놋쇠 수도꼭지, 옆에 뚜껑 덮은 물독과 대나무 국자, 도마·수세미·나무 양동이. 고증 추정. 상태: o.wet 이면 개수대 바닥에 물이 고여 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.9, h = 0.75, d = 0.5, c = 0x6e5440;
      add(g, B(w, 0.18, d, c, -0.05, h - 0.09, 0), B(w - 0.06, 0.02, d - 0.06, C.tin, -0.05, h - 0.16, 0, { t: 0.003 }));
      if (o.wet) g.add(M(new THREE.PlaneGeometry(w - 0.1, d - 0.1), T.mat(0x6a7a7a, { transparent: true, opacity: 0.6 }), -0.05, h - 0.145, 0, { rx: -HP, ink: false }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.05, h - 0.18, 0.05, c, -0.05 + sx * (w / 2 - 0.04), (h - 0.18) / 2, sz * (d / 2 - 0.04))));
      add(g, B(w - 0.08, 0.02, d - 0.08, c, -0.05, 0.12, 0), rod([-0.2, h + 0.3, -d / 2 + 0.01], [-0.2, h + 0.3, -d / 2 + 0.1], 0.012, C.brass), rod([-0.2, h + 0.3, -d / 2 + 0.1], [-0.2, h + 0.2, -d / 2 + 0.12], 0.01, C.brass), B(0.05, 0.02, 0.02, C.brass, -0.2, h + 0.34, -d / 2 + 0.06));
      add(g, rod([-0.2, h + 0.3, -d / 2 + 0.005], [-0.2, 0.05, -d / 2 + 0.005], 0.012, C.iron));
      add(g, S(0.3, 0.025, 0.2, 0xc8b08a, 0.15, h + 0.0125, 0.05), ball(0.03, 0x8a7a4a, -0.3, h - 0.03, 0.12, { s: [1.2, 0.6, 0.8] }));
      const jar = grp(lathe([[0.1, 0], [0.14, 0.06], [0.15, 0.22], [0.12, 0.32], [0.11, 0.34]], 0x5a4a3a, 0, 0, 0, { seg: 18, t: 0.005 }), Y(0.125, 0.125, 0.025, C.sugiL, 0, 0.35, 0, { seg: 18 }), rod([-0.05, 0.37, 0], [0.1, 0.4, 0.05], 0.006, C.bamboo), Y(0.03, 0.03, 0.04, C.bamboo, -0.06, 0.38, 0, { seg: 10 }));
      jar.position.set(0.5, 0, 0.05); g.add(jar);   // 물독(개수대 오른쪽 옆)
      add(g, Y(0.12, 0.1, 0.2, C.sugiL, -0.35, 0.1, 0.12, { seg: 16 }), tor(0.115, 0.006, C.bamboo, -0.35, 0.15, 0.12, { rx: HP, ink: false }), tor(0.105, 0.006, C.bamboo, -0.35, 0.04, 0.12, { rx: HP, ink: false }));
      return g;
    },
  });

  R('hettsui', {
    name: '흙 아궁이(한 구멍)와 풍로', room: '5 부엌', kind: 'floor', size: [0.85, 0.62, 0.55], role: '분위기',
    desc: '좁은 流し場 土間의 한 구멍짜리 흙 へっつい(0.55m 사방, 높이 0.45m, 회반죽 바름, 앞에 아궁이)에 무쇠 羽釜와 나무 뚜껑, 옆 바닥에 둥근 흙 七輪과 渋団扇. 그날 밤 불은 꺼져 있다. 고증 추정. 상태: o.lit 이면 아궁이에 숯불.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.55, 0.45, 0.55, 0xc9bfa8, -0.12, 0.225, 0), B(0.57, 0.04, 0.57, 0x9a8f7a, -0.12, 0.45, 0), M(new THREE.PlaneGeometry(0.2, 0.16), o.lit ? LIT(0xd2562a) : DARK, -0.12, 0.13, 0.276, { ink: false }));
      add(g, lathe([[0.12, 0], [0.17, 0.05], [0.19, 0.1], [0.215, 0.11], [0.215, 0.12], [0.17, 0.13], [0.16, 0.16]], C.iron, -0.12, 0.44, 0, { seg: 20 }), Y(0.17, 0.17, 0.025, C.sugiL, -0.12, 0.6, 0, { seg: 20 }), B(0.1, 0.03, 0.03, C.sugi, -0.12, 0.625, 0));
      add(g, Y(0.12, 0.1, 0.22, 0xb07850, 0.3, 0.11, 0.08, { seg: 16 }), M(new THREE.CircleGeometry(0.1, 16), DARK, 0.3, 0.221, 0.08, { rx: -HP, ink: false }), M(new THREE.PlaneGeometry(0.07, 0.05), DARK, 0.3, 0.06, 0.19, { ink: false }));
      const fan = grp(B(0.18, 0.005, 0.2, 0x5a3a22, 0, 0.0025, 0, { t: 0.002 }), rod([0, 0.003, 0.1], [0, 0.003, 0.2], 0.005, C.bamboo));
      fan.position.set(0.28, 0.225, 0.02); fan.rotation.y = 0.6; g.add(fan);
      return g;
    },
  });

  // 腰高障子 한 짝(半間, 裏口). 바깥 면(路地)에서도 같은 소품을 돌려 쓴다
  R('koshidaka-shoji', {
    name: '뒷문 허리판 장지문(반 간)', room: '5 부엌 / 8 뒷골목', kind: 'wall', size: [0.91, 2.0, 0.1], role: '장치',
    desc: '원작 上: 流し場의 裏口 腰高障子는 닫혀 있었다. 아랫도리 0.6m를 판으로 막은 腰高障子 한 짝(0.86 × 1.74m), 노송나무 살, 찢어진 데를 네모 종이로 덧바른 자국 셋, 기둥·敷居·鴨居, 위 小壁. 걸쇠 없는 싸구려 미닫이(고증 추정 — 밖에서도 열 수 있다). 상태: o.open 이면 0.5m 밀려 열린다, o.lit 이면 안쪽 불빛으로 종이가 밝다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 0.91, kmo = 1.76, pw = 0.86, ph = 1.73, fr = C.hinoki;
      add(g, B(0.06, 2.0, 0.1, C.sugi, -W / 2 + 0.03, 1.0, 0.05), B(0.06, 2.0, 0.1, C.sugi, W / 2 - 0.03, 1.0, 0.05), B(W - 0.12, 0.025, 0.1, C.sugi, 0, 0.0125, 0.05), B(W - 0.12, 0.045, 0.1, C.sugi, 0, kmo + 0.0225, 0.05), B(W - 0.12, 2.0 - kmo - 0.045, 0.04, C.tsuchi, 0, kmo + 0.045 + (2.0 - kmo - 0.045) / 2, 0.02));
      const p = new THREE.Group(), st = 0.03, iw = pw - 2 * st, kh = 0.6;
      add(p, B(st, ph, 0.03, fr, -pw / 2 + st / 2, ph / 2, 0, { t: 0.003 }), B(st, ph, 0.03, fr, pw / 2 - st / 2, ph / 2, 0, { t: 0.003 }), B(pw, 0.035, 0.03, fr, 0, ph - 0.0175, 0, { t: 0.003 }), B(pw, kh, 0.02, 0xb8a07a, 0, kh / 2, 0, { t: 0.003 }), B(pw, 0.03, 0.03, fr, 0, kh + 0.015, 0, { t: 0.003 }));
      const py = kh + 0.03, phh = ph - 0.035 - py;
      p.add(bsheet(iw, phh, { color: o.lit ? 0xf6e2b0 : C.shojiOld }, 0, py + phh / 2, -0.004));
      for (let i = 1; i < 3; i++) p.add(S(0.01, phh, 0.014, fr, -iw / 2 + (iw / 3) * i, py + phh / 2, 0, { edges: false }));
      for (let j = 1; j < 5; j++) p.add(S(iw, 0.01, 0.014, fr, 0, py + (phh / 5) * j, 0, { edges: false }));
      [[-0.2, 0.9], [0.12, 1.25], [0.25, 0.75]].forEach(([x, y]) => p.add(bsheet(0.09, 0.08, { color: 0xf3eedf }, x, y, 0.0075)));
      p.add(S(0.035, 0.07, 0.008, 0x5a4232, pw / 2 - 0.06, 1.0, 0.018, { t: 0.001 }));
      p.position.set(o.open ? -0.5 : 0, 0.025, 0.05); g.add(p);
      return g;
    },
  });

  R('shokki-dana', {
    name: '그릇 선반(매단 선반)', room: '5 부엌', kind: 'wall', size: [0.9, 0.83, 0.28], role: '분위기',
    desc: '板の間 벽에 단 두 단 삼나무 선반(폭 0.9m, 1.15·1.55m 높이, 무쇠 받침쇠): 포갠 밥공기·접시, 간장 됫병, 술병(徳利), 소쿠리, 밑 못에 걸린 국자와 행주. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), W = 0.9;
      [1.15, 1.55].forEach((y) => { g.add(B(W, 0.022, 0.28, C.sugiL, 0, y, 0.14)); [-1, 1].forEach((s) => g.add(rod([s * 0.35, y - 0.012, 0.005], [s * 0.35, y - 0.16, 0.005], 0.006, C.iron), rod([s * 0.35, y - 0.16, 0.005], [s * 0.35, y - 0.012, 0.22], 0.005, C.iron))); });
      for (let i = 0; i < 3; i++) g.add(sY(0.055, 0.035, 0.04, i % 2 ? 0xe9e2d0 : 0x3c4a6a, -0.32 + i * 0.012, 1.181 + i * 0.035, 0.14, { seg: 14 }));
      for (let i = 0; i < 4; i++) g.add(sY(0.075, 0.07, 0.012, 0xe8e2d4, -0.08, 1.167 + i * 0.013, 0.14, { seg: 16 }));
      add(g, lathe([[0.04, 0], [0.045, 0.15], [0.02, 0.2], [0.012, 0.24], [0, 0.24]], 0x6a4a2e, 0.2, 1.161, 0.12, { seg: 12 }), lathe([[0.03, 0], [0.04, 0.06], [0.03, 0.11], [0.008, 0.15], [0, 0.15]], 0x4a5a6a, 0.34, 1.161, 0.14, { seg: 12 }));
      add(g, Y(0.12, 0.09, 0.06, C.bamboo, -0.2, 1.591, 0.14, { seg: 16 }), sY(0.05, 0.04, 0.09, 0xc9a77a, 0.2, 1.606, 0.14, { seg: 12 }));
      add(g, rod([-0.1, 1.12, 0.02], [-0.1, 0.85, 0.06], 0.004, C.bamboo), lathe([[0, 0], [0.03, 0.01], [0.035, 0.03]], C.sugiL, -0.1, 0.82, 0.065, { seg: 12 }), B(0.12, 0.25, 0.005, 0xe8e2d0, 0.15, 0.98, 0.03, { t: 0.002 }));
      return g;
    },
  });

  // ======================================================================
  // 6. 縁側·庭(二坪)·便所 — 上
  // ======================================================================
  R('engawa', {
    name: '폭 좁은 툇마루(1간)', room: '6 縁側·마당·便所', kind: 'floor', size: [1.82, 0.42, 0.85], role: '구조',
    desc: '원작 上: 6畳 안쪽 오른쪽 一間은 폭 좁은 縁側 너머 마당과 便所. 폭 0.6m 삼나무 쪽마루(널 넷, 닳아 회색), 앞 縁框, 밑 束과 束石, 앞(+z, 마당 쪽)에 沓脱石과 마당용 庭下駄 한 켤레. 설치 때 앞이 마당(북)을 보게 돌린다. 고증 추정(높이·널). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), W = 1.82, h = 0.42, d = 0.6, tex = grainTex('engawa', '#857463', 'rgba(40,30,20,.45)', { seams: 4, seed: 19 });
      add(g, B(W, 0.03, d, 0x857463, 0, h - 0.015, 0, { mat: TM(0xffffff, tex), t: 0.004 }), B(W, 0.06, 0.06, C.susu, 0, h - 0.06, d / 2 - 0.03), B(W, 0.06, 0.06, C.susu, 0, h - 0.06, -d / 2 + 0.03));
      [-0.8, 0, 0.8].forEach((x) => add(g, B(0.08, h - 0.1, 0.08, C.susu, x, (h - 0.1) / 2 + 0.05, d / 2 - 0.06), B(0.16, 0.06, 0.16, C.stone, x, 0.03, d / 2 - 0.06)));
      add(g, B(0.5, 0.2, 0.3, C.stone, 0.3, 0.1, d / 2 + 0.12, { t: 0.006 }));
      [-1, 1].forEach((s) => { const gt = grp(B(0.09, 0.015, 0.22, C.sugiL, 0, 0.06, 0, { t: 0.002 }), B(0.08, 0.04, 0.015, C.sugi, 0, 0.032, 0.06), B(0.08, 0.04, 0.015, C.sugi, 0, 0.032, -0.06), rod([-0.03, 0.068, -0.03], [0, 0.07, 0.08], 0.003, 0x3a3a3a, { ink: false }), rod([0.03, 0.068, -0.03], [0, 0.07, 0.08], 0.003, 0x3a3a3a, { ink: false })); gt.position.set(0.3 + s * 0.07, 0.2, d / 2 + 0.12); gt.rotation.y = s * 0.12; g.add(gt); });
      return g;
    },
  });

  R('niwa-benjo', {
    name: '마당 변소(두 칸)', room: '6 縁側·마당·便所', kind: 'floor', size: [2.02, 2.13, 1.38], role: '구조',
    desc: '원작 上 二坪쯤의 마당과 便所. 縁側 끝에 붙은 長屋의 汲み取り式 便所(0.91 × 1.82m, 높이 2.1m): 삼나무 판벽, 함석 외쪽지붕, 앞에 문 둘(왼쪽 小便所·오른쪽 大便所), 높은 데 작은 격자창, 문 옆 돌 手水鉢과 국자, 手拭い 걸이, 옆면 아래 汲取口 덮개. 설치 때 문이 縁側 쪽(서)을 보게 돌린다. 고증 추정. 상태: o.open 이면 오른쪽 문이 열려 빈 안(나무 金隠し)이 보인다 — 숨은 사람 없음.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.82, D = 0.91, H = 2.0, c = 0x7d6a56;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.07, H, 0.07, C.susu, sx * (W / 2 - 0.035), H / 2, sz * (D / 2 - 0.035))));
      add(g, B(W - 0.07, H, 0.02, c, 0, H / 2, -D / 2 + 0.01), B(0.02, H, D - 0.07, c, -W / 2 + 0.01, H / 2, 0), B(0.02, H, D - 0.07, c, W / 2 - 0.01, H / 2, 0), B(0.05, H, 0.05, C.susu, 0, H / 2, D / 2 - 0.03));
      add(g, B(W - 0.1, 0.25, 0.02, c, 0, H - 0.125, D / 2 - 0.01), B(W - 0.1, 0.04, 0.03, C.susu, 0, 1.73, D / 2 - 0.01));
      g.add(plank([0, H + 0.12, -D / 2 - 0.1], [0, H - 0.04, D / 2 + 0.12], W + 0.2, 0.03, C.tin, { t: 0.006 }));
      const door = (x, half, open) => { const dw = W / 2 - 0.08, dh = half ? 1.1 : 1.7, d = new THREE.Group(); for (let i = 0; i < 4; i++) d.add(B(dw / 4 - 0.004, dh, 0.02, i % 2 ? 0x846650 : 0x7a5e48, dw / 8 + (i * dw) / 4, dh / 2, 0, { t: 0.003, edges: false })); [0.15, dh - 0.15].forEach((y) => d.add(B(dw - 0.02, 0.05, 0.015, C.susu, dw / 2, y, 0.017, { t: 0.002 }))); d.add(S(0.03, 0.06, 0.012, C.iron, dw - 0.05, dh * 0.55, 0.02)); d.position.set(x - dw / 2, half ? 0.5 : 0.03, D / 2); d.rotation.y = open ? -1.1 : 0; g.add(d); };
      door(-W / 4, true, false); door(W / 4, false, o.open);
      g.add(M(new THREE.PlaneGeometry(W / 2 - 0.1, 1.7), DARK, W / 4, 0.88, D / 2 - 0.02, { ink: false }));
      if (o.open) add(g, B(0.3, 0.12, 0.35, C.sugiL, W / 4, 0.09, 0.0), B(0.3, 0.12, 0.03, C.sugi, W / 4, 0.17, -0.16));
      const win = grp(B(0.3, 0.2, 0.03, C.susu, 0, 0, 0)); for (let i = 1; i < 5; i++) win.add(B(0.015, 0.18, 0.02, C.susu, -0.15 + i * 0.06, 0, 0.02)); win.add(M(new THREE.PlaneGeometry(0.27, 0.17), DARK, 0, 0, 0.016, { ink: false })); win.position.set(W / 4, 1.88, D / 2 + 0.005); g.add(win);
      add(g, B(0.3, 0.25, 0.02, 0x6e5a48, -W / 2 + 0.25, 0.18, -D / 2 - 0.005), S(0.05, 0.03, 0.03, C.iron, -W / 2 + 0.25, 0.32, -D / 2 - 0.02));
      const ch = grp(Y(0.17, 0.2, 0.45, C.stone, 0, 0.225, 0, { seg: 12 }), M(new THREE.CircleGeometry(0.11, 14), T.mat(0x3a4440), 0, 0.452, 0, { rx: -HP, ink: false }), Y(0.035, 0.03, 0.05, C.sugiL, 0.09, 0.5, 0.0, { seg: 10 }), rod([0.09, 0.48, 0], [0.24, 0.47, 0.05], 0.005, C.bamboo));
      ch.position.set(-W / 2 + 0.3, 0, D / 2 + 0.2); ch.scale.set(0.85, 0.85, 0.85); g.add(ch);
      add(g, rod([-W / 2 - 0.0, 1.45, D / 2 + 0.02], [-W / 2 + 0.4, 1.45, D / 2 + 0.02], 0.008, C.bamboo), B(0.3, 0.32, 0.005, 0xe8e2d4, -W / 2 + 0.2, 1.29, D / 2 + 0.03, { t: 0.002 }));
      return g;
    },
  });

  R('itabei', {
    name: '판자 담 1간', room: '6 縁側·마당·便所 / 8 뒷골목', kind: 'wall', size: [1.82, 1.86, 0.1], role: '구조',
    desc: '원작 上: 마당 마당 건너는 板塀. 長屋 뒤 경계의 삼나무 판자 담(높이 1.8m): 기둥과 가로 띠장 둘에 세로 널을 붙이고 바깥에 누름대(押縁), 위에 笠木. 비바람에 회색으로 바래고 아래쪽은 진흙이 튀어 검다. 木戸 없음. 상태: o.w 로 폭을 바꾼다(기본 1.82m).',
    build: (o = {}) => {
      const g = new THREE.Group(), W = o.w || 1.82, H = 1.8, n = Math.round(W / 0.15);
      [-1, 1].forEach((s) => g.add(B(0.08, H, 0.08, C.susu, s * (W / 2 - 0.04), H / 2, 0.04)));
      if (W > 2.0) g.add(B(0.08, H, 0.08, C.susu, 0, H / 2, 0.04));
      [0.35, 1.45].forEach((y) => g.add(B(W, 0.06, 0.03, C.sugi, 0, y, 0.015, { t: 0.004 })));
      for (let i = 0; i < n; i++) g.add(B(W / n - 0.006, H - 0.04, 0.015, i % 3 ? C.itabei : 0x86796a, -W / 2 + (W / n) * (i + 0.5), (H - 0.04) / 2, 0.038, { t: 0.002, edges: false }));
      for (let i = 0; i <= Math.floor(W / 0.45); i++) g.add(B(0.03, H - 0.1, 0.012, 0x6e6252, -W / 2 + 0.06 + i * ((W - 0.12) / Math.floor(W / 0.45)), H / 2, 0.052, { t: 0.002 }));
      add(g, B(W + 0.04, 0.05, 0.1, C.susu, 0, H + 0.025, 0.05), M(new THREE.PlaneGeometry(W, 0.25), T.mat(0x4a3e32, { transparent: true, opacity: 0.55 }), 0, 0.125, 0.047, { ink: false }));
      return g;
    },
  });

  R('asagao-hachi', {
    name: '나팔꽃 화분', room: '6 縁側·마당·便所', kind: 'floor', size: [0.28, 0.66, 0.29], role: '분위기',
    desc: '다이쇼 長屋 마당의 흔한 朝顔 화분(行灯仕立て — 대나무 셋에 고리 둘): 붉은 질화분, 하트꼴 잎, 밤이라 오그라든 꽃 둘과 내일 필 꽃봉오리. 고증 추정. 상태: o.bloom 이면 아침처럼 꽃이 핀다.',
    build: (o = {}) => {
      const g = new THREE.Group(), r = rng(29);
      add(g, lathe([[0.08, 0], [0.1, 0.02], [0.13, 0.17], [0.14, 0.18]], 0xa0583a, 0, 0, 0, { seg: 16 }), M(new THREE.CircleGeometry(0.125, 16), T.mat(0x3a2e24), 0, 0.165, 0, { rx: -HP, ink: false }));
      for (let i = 0; i < 3; i++) { const a = (i / 3) * PI * 2; g.add(rod([Math.cos(a) * 0.09, 0.16, Math.sin(a) * 0.09], [Math.cos(a) * 0.1, 0.66, Math.sin(a) * 0.1], 0.004, C.bamboo)); }
      [0.38, 0.6].forEach((y) => g.add(tor(0.1, 0.003, C.bamboo, 0, y, 0, { rx: HP, ink: false, ts: 20 })));
      for (let i = 0; i < 12; i++) { const a = r() * PI * 2, y = 0.2 + r() * 0.42, l = ball(0.035, i % 2 ? C.leaf : C.leafD, Math.cos(a) * 0.11, y, Math.sin(a) * 0.11, { ink: false }); l.scale.set(1, 0.9, 0.2); l.rotation.y = -a; g.add(l); }
      [[0.3, 0.5], [2.4, 0.42], [4.2, 0.58]].forEach(([a, y], i) => { const x = Math.cos(a) * 0.12, z = Math.sin(a) * 0.12; if (o.bloom && i < 2) g.add(lathe([[0, 0], [0.006, 0.01], [0.03, 0.045], [0.045, 0.05]], 0x4a4aa8, x, y, z, { rx: 1.2, ry: a, seg: 14, t: 0.002 })); else g.add(lathe([[0, 0], [0.008, 0.01], [0.009, 0.03], [0, 0.045]], i === 2 ? 0x6a8a4a : 0x6a4a8a, x, y, z, { rx: 1.0, ry: a, seg: 8, t: 0.002 })); });
      return g;
    },
  });

  // ======================================================================
  // 7. 2층 — 上(형사의 2층 조사, 物干의 尺八). 방 구조는 고증 추정
  // ======================================================================
  function uraViewTex() {     // 2층 뒤창 밖: 지붕들과 菓子屋 지붕 物干의 尺八 부는 그림자
    return TX('uraview', 512, 192, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#22252c'); gr.addColorStop(1, '#33343a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = '#121316'; x.beginPath(); x.moveTo(0, 150); for (let i = 0; i <= 8; i++) { x.lineTo(i * 64, 150 - (i % 2 ? 26 : 10)); } x.lineTo(w, h); x.lineTo(0, h); x.fill();
      x.strokeStyle = '#0d0e10'; x.lineWidth = 3; x.strokeRect(370, 70, 90, 56); x.beginPath(); x.moveTo(360, 60); x.lineTo(470, 60); x.stroke();
      x.fillStyle = '#0b0b0d'; x.beginPath(); x.arc(412, 86, 7, 0, 7); x.fill(); x.fillRect(404, 93, 16, 26); x.lineWidth = 2; x.beginPath(); x.moveTo(410, 92); x.lineTo(432, 112); x.stroke();
      x.fillStyle = 'rgba(230,200,140,.5)'; x.fillRect(90, 132, 18, 10); x.fillRect(220, 128, 14, 10);
    });
  }
  function omoteViewTex() {   // 2층 앞창 밖: 길 건너 白梅軒의 밝은 창
    return TX('omoteview', 512, 192, (x, w, h) => {
      x.fillStyle = '#1b1c20'; x.fillRect(0, 0, w, h); x.fillStyle = '#101113'; x.fillRect(0, 60, w, h);
      x.fillStyle = 'rgba(243,214,150,.9)'; x.fillRect(150, 118, 80, 60); x.fillRect(282, 118, 80, 60); x.fillRect(240, 112, 34, 66);
      x.fillStyle = '#d9cfb2'; x.fillRect(170, 70, 172, 26); htext(x, '하쿠바이켄', 256, 83, 18, { color: '#2f4436', weight: 'bold', rtl: true });
      x.fillStyle = 'rgba(200,170,110,.35)'; x.fillRect(20, 140, 60, 40); x.fillRect(420, 140, 70, 40);
    });
  }
  function niWindow(W, H, sill, o) {
    const g = new THREE.Group(), fr = C.susu, head = sill + H;
    add(g, B(W + 0.1, 0.05, 0.14, fr, 0, sill - 0.025, 0.07), B(W + 0.1, 0.06, 0.12, fr, 0, head + 0.03, 0.06), B(0.06, H, 0.12, fr, -W / 2 - 0.02, sill + H / 2, 0.06), B(0.06, H, 0.12, fr, W / 2 + 0.02, sill + H / 2, 0.06));
    add(g, B(W + 0.16, sill - 0.05, 0.04, C.tsuchi, 0, (sill - 0.05) / 2, 0.02), B(W + 0.16, 2.3 - head - 0.06, 0.04, C.tsuchi, 0, head + 0.06 + (2.3 - head - 0.06) / 2, 0.02));
    g.add(bsheet(W, H, { map: o.view }, 0, sill + H / 2, 0.003));
    return g;
  }
  function glassShojiPanel(pw, ph) {
    const p = new THREE.Group(), fr = C.hinoki;
    add(p, B(0.03, ph, 0.03, fr, -pw / 2 + 0.015, ph / 2, 0, { t: 0.003 }), B(0.03, ph, 0.03, fr, pw / 2 - 0.015, ph / 2, 0, { t: 0.003 }), B(pw, 0.03, 0.03, fr, 0, ph - 0.015, 0, { t: 0.003 }), B(pw, 0.03, 0.03, fr, 0, 0.015, 0, { t: 0.003 }), glass(pw - 0.06, ph - 0.06, 0.004, 0, ph / 2, 0), B(pw - 0.06, 0.02, 0.025, fr, 0, ph / 2, 0, { t: 0.002 }));
    return p;
  }
  R('nikai-uramado', {
    name: '2층 뒤창(열린 허리 높이 창)', room: '7 2층', kind: 'wall', size: [2.95, 2.3, 0.14], role: '단서',
    desc: '원작 上: 2층 뒤쪽 창은 더위로 열려 있었지만, 집집이 2층을 열어 두고 物干에서 바람을 쐬는 사람도 있어 지붕으로 빠져나가기는 어렵다 — 菓子屋 주인이 해 질 녘부터 지붕 物干에서 尺八를 불며 이 창을 볼 수 있는 자리에 있었다. 1.5間 腰窓(창대 0.7m, 높이 0.9m), 유리 장지 넉 짝을 양끝으로 밀어 두었다. 창밖에 지붕들과 物干의 尺八 부는 사람 그림자(그림). 고증 추정(창 구조). 상태: o.closed 이면 넉 짝을 닫는다.',
    build: (o = {}) => {
      const W = 2.73, H = 0.9, sill = 0.7, g = niWindow(W, H, sill, { view: uraViewTex() }), pw = W / 4 + 0.02;
      const xs = o.closed ? [-1.5, -0.5, 0.5, 1.5].map((f) => (f * W) / 4) : [-W / 2 + pw / 2, -W / 2 + pw / 2 + 0.04, W / 2 - pw / 2 - 0.04, W / 2 - pw / 2];
      xs.forEach((x, i) => { const p = glassShojiPanel(pw, H); p.position.set(x, sill, 0.04 + (i % 2) * 0.035); g.add(p); });
      return g;
    },
  });
  R('nikai-degoushi', {
    name: '2층 앞창(붙박이 격자)', room: '7 2층', kind: 'wall', size: [2.95, 2.3, 0.15], role: '단서',
    desc: '원작 上: 앞쪽 창에는 붙박이 格子가 끼워져 있어 움직인 흔적이 없다 — 앞으로는 나갈 수 없다. 1.5間 창(창대 0.75m, 높이 0.9m) 바깥에 竪繁格子(살 폭 2.5cm, 간격 6cm)를 기둥에 못 박아 붙였고(못 머리와 먼지 그대로), 안쪽 유리 장지는 닫혀 있다. 격자 너머로 길 건너 白梅軒의 밝은 창(그림). 상태 없음(붙박이).',
    build: () => {
      const W = 2.73, H = 0.9, sill = 0.75, g = niWindow(W, H, sill, { view: omoteViewTex() }), n = Math.round(W / 0.06);
      for (let i = 1; i < n; i++) g.add(B(0.025, H, 0.03, C.susu, -W / 2 + (i * W) / n, sill + H / 2, 0.02, { t: 0.002, edges: false }));
      add(g, B(W, 0.04, 0.04, C.susu, 0, sill + H - 0.03, 0.025), B(W, 0.04, 0.04, C.susu, 0, sill + 0.03, 0.025));
      for (let i = 0; i < 6; i++) g.add(sY(0.004, 0.004, 0.006, C.iron, -W / 2 + 0.2 + i * ((W - 0.4) / 5), sill + H - 0.03, 0.047, { rx: HP, seg: 6, ink: false }));
      [0, 1, 2, 3].forEach((i) => { const p = glassShojiPanel(W / 4 + 0.02, H); p.position.set(((i - 1.5) * W) / 4, sill, 0.08 + (i % 2) * 0.035); g.add(p); });
      g.add(M(new THREE.PlaneGeometry(W, 0.06), T.mat(0x8a8070, { transparent: true, opacity: 0.5 }), 0, sill + 0.005, 0.07, { rx: -HP, ink: false }));
      return g;
    },
  });
  R('tansu', {
    name: '2층 삼나무 옷장(두 짝 포갬)', room: '7 2층', kind: 'floor', size: [1.0, 1.23, 0.46], role: '분위기',
    desc: '2층 앞방의 삼나무 두 짝 箪笥(폭 1.0m, 높이 1.2m): 무쇠 반달 고리 손잡이와 귀 장식, 위 짝 왼쪽에 자물쇠 판. 형사가 2층을 뒤졌지만 숨은 사람은 없었다(원작 上: 縁の下から天井裏まで 재수색). 고증 추정. 상태: o.open 이면 가운데 서랍이 열려 개어 둔 옷이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), k = 0xb08a5e, ir = C.iron;
      add(g, B(1.0, 0.04, 0.44, 0x6e5038, 0, 0.02, 0), B(0.98, 0.58, 0.42, k, 0, 0.33, 0), B(0.98, 0.58, 0.42, k, 0, 0.91, 0), S(0.98, 0.006, 0.42, 0x8a6a48, 0, 0.622, 0, { edges: false }));
      const drawer = (x, y, w, h, lock, open) => { const z = 0.216 + (open ? 0.25 : 0); g.add(S(w, h, 0.014, 0xc29a6a, x, y, z, { t: 0.002 })); if (open) add(g, B(w - 0.02, h - 0.03, 0.4, k, x, y - 0.01, z - 0.21, { t: 0.003 }), S(w - 0.12, 0.04, 0.32, 0x3e4a5a, x, y + 0.01, z - 0.21, { t: 0.002 })); (w > 0.6 ? [-w / 4, w / 4] : [0]).forEach((dx) => add(g, S(0.07, 0.03, 0.006, ir, x + dx, y + 0.02, z + 0.01, { t: 0.0015 }), tor(0.026, 0.004, ir, x + dx, y + 0.012, z + 0.016, { arc: PI, rz: PI }))); if (lock) g.add(Y(0.03, 0.03, 0.006, ir, x, y - 0.02, z + 0.01, { rx: HP, seg: 12, t: 0.002 })); };
      [0.13, 0.33, 0.52].forEach((y, i) => drawer(0, y, 0.92, 0.17, false, o.open && i === 1));
      drawer(-0.235, 1.1, 0.45, 0.17, true, false); drawer(0.235, 1.1, 0.45, 0.17, false, false); drawer(0, 0.9, 0.92, 0.18, false, false); drawer(0, 0.7, 0.92, 0.17, false, false);
      [[-1, 1], [1, 1]].forEach(([sx]) => [0.06, 0.6, 0.64, 1.18].forEach((y) => g.add(S(0.05, 0.05, 0.006, ir, sx * 0.465, y, 0.214, { t: 0.0015 }))));
      return at(g, 0, 1.23, 0);
    },
  });

  // ======================================================================
  // 8. 路地(一方口)·アイスクリーム屋·지붕 物干 — 上·下
  // ======================================================================
  R('ura-nagaya', {
    name: '뒷골목 셋집 앞면(9자 한 채)', room: '8 뒷골목', kind: 'wall', size: [2.83, 3.32, 0.7], role: '구조',
    desc: '원작 上: 路地를 둘러싼 「裏表」 長屋 합쳐 11채, 학생 둘은 뒤쪽 長屋에 間借り. 9尺2間 단층 裏長屋 한 채의 路地 쪽 앞면(폭 2.73m): 腰高障子 입구 半間, 竪格子 붙은 창 半間, 아래 下見板, 판자 庇(높이 2.1m), 처마 끝 함석 물받이, 입구 옆 화분과 빨래 장대 받침. 고증 추정. 상태: o.lit 이면 장지가 안쪽 불빛으로 밝다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 2.73, kd = G.PropLib.get(ID + ':koshidaka-shoji');
      [-1, 1].forEach((s) => g.add(B(0.1, 3.0, 0.1, C.susu, s * (W / 2 - 0.05), 1.5, 0.05)));
      add(g, B(1.675, 0.8, 0.03, C.sugi, 0.4775, 0.4, 0.015), B(W - 0.2, 1.0, 0.03, C.tsuchi, 0, 2.5, 0.015), B(W, 0.12, 0.1, C.susu, 0, 2.0, 0.05));
      const ent = kd.build({ lit: o.lit }); ent.position.set(-W / 2 + 0.55, 0, 0); g.add(ent);
      const win = new THREE.Group(); add(win, B(0.91, 0.04, 0.12, C.susu, 0, 0.82, 0.06), B(0.91, 0.04, 0.12, C.susu, 0, 1.72, 0.06), bsheet(0.85, 0.86, { color: o.lit ? 0xe6c88e : 0xcfc6b0 }, 0, 1.27, 0.01)); for (let i = 1; i < 12; i++) win.add(B(0.022, 0.9, 0.03, C.susu, -0.455 + i * 0.076, 1.27, 0.1, { t: 0.002, edges: false })); win.position.set(0.55, 0, 0); g.add(win);
      g.add(plank([0, 2.25, 0.02], [0, 2.08, 0.65], W + 0.1, 0.03, 0x6e6050, { t: 0.006 }));
      add(g, Y(0.04, 0.04, W + 0.1, C.tin, 0, 2.06, 0.66, { rz: HP, seg: 10 }), plank([0, 3.3, 0.02], [0, 3.05, 0.4], W + 0.1, 0.05, 0, { mat: TM(C.kawara, tileTex()), t: 0.008 }));
      add(g, lathe([[0.07, 0], [0.09, 0.02], [0.11, 0.16]], 0xa0583a, 1.05, 0, 0.35, { seg: 12 }), ball(0.1, C.leafD, 1.05, 0.25, 0.35));
      return g;
    },
  });

  R('kyodo-benjo', {
    name: '뒷골목 공동 변소(두 칸)', room: '8 뒷골목', kind: 'floor', size: [2.05, 2.11, 1.09], role: '분위기',
    desc: '뒷줄 裏長屋 사람들이 함께 쓰는 汲み取り式 共同便所(원문에 없음 — 다이쇼 도쿄 裏長屋의 흔한 설비, 고증 추정). 삼나무 판벽 두 칸, 윗부분이 트인 반쪽 문, 함석 지붕, 옆에 매단 양철 手水器와 汲取口. 냄새의 근원. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), W = 1.82, D = 0.91, H = 2.0, c = 0x7a6652;
      [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1]].forEach(([sx, sz]) => g.add(B(0.07, H, 0.07, C.susu, sx * (W / 2 - 0.035), H / 2, sz * (D / 2 - 0.035))));
      add(g, B(W - 0.07, H, 0.02, c, 0, H / 2, -D / 2 + 0.01), B(0.02, H, D - 0.07, c, -W / 2 + 0.01, H / 2, 0), B(0.02, H, D - 0.07, c, W / 2 - 0.01, H / 2, 0), B(0.02, H, D - 0.07, c, 0, H / 2, 0));
      g.add(plank([0, H + 0.1, -D / 2 - 0.08], [0, H - 0.05, D / 2 + 0.1], W + 0.2, 0.03, C.tin, { t: 0.006 }));
      [-1, 1].forEach((s) => { const dw = W / 2 - 0.1; add(g, B(dw, 1.2, 0.025, 0x846650, s * (W / 4), 0.75, D / 2 - 0.01, { t: 0.003 }), B(dw, 0.05, 0.03, C.susu, s * (W / 4), 1.35, D / 2), M(new THREE.PlaneGeometry(dw, 0.5), DARK, s * (W / 4), 1.65, D / 2 - 0.02, { ink: false }), S(0.03, 0.05, 0.012, C.iron, s * (W / 4) + dw / 2 - 0.06, 0.85, D / 2 + 0.01)); });
      add(g, lathe([[0, 0], [0.06, 0.02], [0.07, 0.2], [0.05, 0.24], [0, 0.25]], C.tin, W / 2 + 0.06, 1.0, 0.2, { seg: 12 }), rod([W / 2 + 0.06, 1.0, 0.2], [W / 2 + 0.06, 0.94, 0.2], 0.006, C.tin), rod([W / 2, 1.3, 0.2], [W / 2 + 0.06, 1.25, 0.2], 0.004, C.iron));
      add(g, B(0.3, 0.25, 0.02, 0x6e5a48, -W / 4, 0.16, -D / 2 - 0.005), B(0.3, 0.25, 0.02, 0x6e5a48, W / 4, 0.16, -D / 2 - 0.005));
      return g;
    },
  });

  R('kyoyo-sen', {
    name: '공용 수도', room: '8 뒷골목', kind: 'floor', size: [0.62, 1.12, 0.55], role: '분위기',
    desc: '다이쇼 도쿄 裏長屋의 共用栓(원문에 없음, 고증 추정): 나무 상자로 감싼 쇠 수도관 기둥(높이 0.9m)에 놋쇠 꼭지, 밑에 콘크리트 물받이와 배수 구멍, 나무 양동이, 기둥에 「共用栓」 팻말. 늘 젖어 있어 둘레가 진창이다. 상태 없음.',
    build: () => {
      const g = new THREE.Group();
      add(g, B(0.6, 0.15, 0.5, 0x8e8a80, 0, 0.075, 0), B(0.48, 0.02, 0.38, 0x5a5a56, 0, 0.145, 0, { ink: false }), M(new THREE.CircleGeometry(0.03, 10), DARK, 0.15, 0.156, 0.1, { rx: -HP, ink: false }));
      add(g, B(0.2, 0.95, 0.2, 0x6e5a46, 0, 0.6, -0.17), rod([0, 0.85, -0.07], [0, 0.85, 0.03], 0.018, C.brass), rod([0, 0.85, 0.03], [0, 0.78, 0.05], 0.014, C.brass), B(0.06, 0.02, 0.02, C.brass, 0, 0.89, -0.04));
      add(g, B(0.16, 0.24, 0.01, 0xe6dfcc, 0, 0.88, -0.064, { t: 0.002 }), vsheet(0.14, 0.22, signTex('kyoyosen', '공용수도', { vert: true, w: 64, h: 192, bg: '#e6dfcc', fg: '#1d1a17', grain: false }), 0, 0.88, -0.058));
      add(g, Y(0.11, 0.09, 0.22, C.sugiL, -0.15, 0.27, 0.08, { seg: 14 }), tor(0.105, 0.006, C.bamboo, -0.15, 0.33, 0.08, { rx: HP, ink: false }), M(new THREE.CircleGeometry(0.1, 14), T.mat(0x6a7a7a), -0.15, 0.37, 0.08, { rx: -HP, ink: false }));
      return g;
    },
  });

  R('gomibako', {
    name: '쓰레기 상자', room: '8 뒷골목', kind: 'floor', size: [0.9, 0.62, 0.55], role: '분위기',
    desc: '다이쇼 도쿄 골목마다 둔 나무 芥箱(원문에 없음, 고증 추정): 삼나무 상자(0.9 × 0.55m, 높이 0.6m), 위 뚜껑 두 쪽, 앞 아래 꺼내는 쪽널, 먹으로 쓴 「芥箱」. 썩은 채소 냄새. 상태: o.open 이면 뚜껑 한 쪽이 젖혀져 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x7d6a52;
      add(g, B(0.9, 0.55, 0.55, c, 0, 0.3, 0), B(0.94, 0.04, 0.06, C.susu, 0, 0.02, 0.25), B(0.94, 0.04, 0.06, C.susu, 0, 0.02, -0.25), B(0.6, 0.2, 0.012, 0x6e5a46, 0, 0.17, 0.28, { t: 0.003 }));
      g.add(vsheet(0.4, 0.14, signTex('gomi', '쓰레기통', { w: 256, h: 90, bg: '#7d6a52', fg: '#1a1612', grain: false, frame: 'rgba(0,0,0,0)' }), 0, 0.43, 0.277));
      const lid = (s, open) => { const l = grp(B(0.45, 0.025, 0.56, 0x6e5a46, s * 0.225, 0, 0, { t: 0.003 })); l.position.set(0, 0.59, 0); if (open) { l.position.set(s * 0.45, 0.59, 0); l.rotation.z = s * 1.9; } g.add(l); };
      lid(-1, false); lid(1, o.open);
      if (o.open) add(g, ball(0.06, 0x6a7a3a, 0.2, 0.56, 0.05), ball(0.05, 0x9a7a4a, 0.1, 0.55, -0.1));
      return g;
    },
  });

  R('ura-kido', {
    name: '뒤 쪽문(판자)', room: '8 뒷골목 / 10 旭屋', kind: 'wall', size: [0.91, 1.86, 0.11], role: '단서',
    desc: '원작 下: 旭屋은 가게에서 土間으로 裏木戸까지 갈 수 있고 裏木戸 바로 옆에 便所. 路地 쪽에서 본 旭屋의 裏木戸(半間, 높이 1.8m): 삼나무 판문에 가로 띠장, 무쇠 경첩, 안쪽 落とし猿(나무 빗장) 구멍, 발치에 튄 진흙. 바로 옆이 便所 벽(汲取口). 상태: o.open 이면 안쪽으로 60° 열려 土間이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 0.91, H = 1.8, dw = 0.79;
      add(g, B(0.06, H, 0.08, C.susu, -W / 2 + 0.03, H / 2, 0.04), B(0.06, H, 0.08, C.susu, W / 2 - 0.03, H / 2, 0.04), B(W, 0.06, 0.1, C.susu, 0, H + 0.03, 0.05));
      g.add(bsheet(W - 0.12, H - 0.02, { color: 0x1a1612 }, 0, H / 2, 0.002));
      const d = new THREE.Group();
      for (let i = 0; i < 5; i++) d.add(B(dw / 5 - 0.004, H - 0.04, 0.02, i % 2 ? 0x7d6a56 : 0x76624e, dw / 10 + (i * dw) / 5, (H - 0.04) / 2, 0, { t: 0.003, edges: false }));
      [0.25, 1.5].forEach((y) => d.add(B(dw - 0.02, 0.07, 0.016, C.susu, dw / 2, y, 0.018, { t: 0.002 })));
      add(d, S(0.03, 0.08, 0.006, C.iron, 0.02, 0.27, 0.028), S(0.03, 0.08, 0.006, C.iron, 0.02, 1.52, 0.028), M(new THREE.CircleGeometry(0.012, 10), DARK, dw - 0.08, 1.0, 0.012, { ink: false }), M(new THREE.PlaneGeometry(dw, 0.25), T.mat(0x4a3e32, { transparent: true, opacity: 0.6 }), dw / 2, 0.13, 0.0115, { ink: false }));
      d.position.set(-dw / 2, 0.02, 0.06); d.rotation.y = o.open ? 1.05 : 0; g.add(d);
      return g;
    },
  });

  function mudTex() {
    return TX('mud', 512, 360, (x, w, h) => {
      x.clearRect(0, 0, w, h); const r = rng(101);
      x.fillStyle = '#4b3f33'; x.beginPath(); for (let i = 0; i <= 24; i++) { const a = (i / 24) * PI * 2, rr = 0.42 + r() * 0.08; x.lineTo(w / 2 + Math.cos(a) * w * rr, h / 2 + Math.sin(a) * h * rr); } x.fill();
      x.fillStyle = 'rgba(30,24,18,.6)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(80 + r() * 350, 60 + r() * 240, 20 + r() * 40, 10 + r() * 20, r() * 3, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(120,130,130,.35)'; for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(100 + r() * 300, 80 + r() * 200, 18 + r() * 20, 8, r() * 3, 0, 7); x.fill(); }   // 물웅덩이
      for (let i = 0; i < 42; i++) {    // 겹쳐 엉망이 된 下駄 자국(앞뒤 굽 두 줄)
        const cx = 60 + r() * 390, cy = 40 + r() * 280, a = r() * PI * 2;
        x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = `rgba(20,15,10,${0.35 + r() * 0.35})`; x.fillRect(-14, -16, 28, 6); x.fillRect(-14, 10, 28, 6); x.restore();
      }
    });
  }
  R('nukarumi', {
    name: '뒷문 앞 진창과 게다 자국', room: '8 뒷골목', kind: 'floor', size: [2.0, 0.04, 1.4], role: '단서',
    desc: '원작 上: 뒷문 근처는 해가 안 들어 심한 진창, 下駄 자국이 어지러워 판별할 수 없다. 古本屋 裏口 앞의 진창(약 2.0 × 1.4m): 검은 진흙과 물웅덩이, 두 줄 굽 자국 수십 개가 겹치고 방향도 제각각. 진흙 덩어리 몇. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), r = rng(103);
      g.add(M(new THREE.PlaneGeometry(2.0, 1.4), new THREE.MeshToonMaterial({ map: mudTex(), transparent: true, depthWrite: false }), 0, 0.004, 0, { rx: -HP, ink: false }));
      for (let i = 0; i < 7; i++) { const b = ball(0.06 + r() * 0.05, C.mud, (r() - 0.5) * 1.6, 0.012, (r() - 0.5) * 1.0, { ink: false }); b.scale.y = 0.2; g.add(b); }
      return g;
    },
  });

  R('monohoshi-dai', {
    name: '과자 가게 지붕 위 빨래대', room: '8 뒷골목', kind: 'floor', size: [1.9, 2.3, 1.9], role: '단서',
    desc: '원작 上: 古本屋 한 집 건너 菓子屋 주인은 해 질 녘부터 지붕 위 物干에서 尺八를 불고 있었다 — 古本屋 2층 창의 일을 놓칠 수 없는 자리. 기와지붕 위에 束을 세운 1間 사방 판자 物干台(바닥 0.6m), 난간, 대나무 物干竿 둘, 걸터앉은 작은 걸상과 尺八 한 자루. 밑면 y=0은 지붕 면, 설치 높이 y 6.4. 고증 추정(구조). 상태: o.laundry 이면 浴衣·수건이 널려 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.82, dh = 0.6, c = 0x7a6852;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.07, dh + 1.0, 0.07, C.susu, sx * (W / 2 - 0.04), (dh + 1.0) / 2, sz * (W / 2 - 0.04))));
      for (let i = 0; i < 8; i++) g.add(B(W / 8 - 0.01, 0.025, W, i % 2 ? c : 0x6e5e4a, -W / 2 + (W / 8) * (i + 0.5), dh, 0, { t: 0.003, edges: false }));
      [[0, -W / 2 + 0.04, 0], [0, W / 2 - 0.04, 0], [-W / 2 + 0.04, 0, HP], [W / 2 - 0.04, 0, HP]].forEach(([x, z, ry]) => { g.add(B(W, 0.05, 0.05, C.susu, x, dh + 0.9, z, { ry })); g.add(B(W, 0.04, 0.04, C.susu, x, dh + 0.45, z, { ry })); });
      [-0.5, 0.5].forEach((z) => g.add(Y(0.018, 0.018, W + 0.1, C.bamboo, 0, dh + 1.6, z, { rz: HP, seg: 8 })));
      [-1, 1].forEach((s) => [-0.5, 0.5].forEach((z) => g.add(rod([s * (W / 2 - 0.04), dh + 1.0, z * 0], [s * (W / 2 - 0.04), dh + 1.6, z], 0.012, C.susu))));
      add(g, B(0.4, 0.3, 0.3, 0x6e5a46, 0.2, dh + 0.165, 0.3), B(0.42, 0.03, 0.32, c, 0.2, dh + 0.33, 0.3));
      const sk = grp(Y(0.017, 0.021, 0.54, C.bamboo, 0, 0, 0, { seg: 10 })); sk.position.set(0.0, dh + 0.04, 0.35); sk.rotation.z = HP; sk.rotation.y = 0.4; g.add(sk);
      if (o.laundry) { add(g, B(0.5, 1.1, 0.01, C.yukata, -0.3, dh + 1.05, 0.5, { t: 0.002 }), B(0.3, 0.6, 0.01, 0xe8e2d0, 0.4, dh + 1.3, -0.5, { t: 0.002 })); }
      g.add(B(W + 0.08, 0.2, W + 0.08, C.kawara, 0, 0.1, 0, { mat: TM(C.kawara, tileTex()), t: 0.006 }));
      return g;
    },
  });

  R('shakuhachi', {
    name: '퉁소', room: '8 뒷골목', kind: 'hand', size: [0.05, 0.05, 0.55], role: '단서',
    desc: '원작 上: 菓子屋 주인이 해 질 녘부터 지붕 物干에서 불던 「尺八」 — 그가 그 자리를 떠나지 않았다는 증거(소리가 계속 났다). 一尺八寸(54.5cm) 대나무, 굵은 뿌리 쪽, 마디 일곱, 앞 구멍 넷·뒤 구멍 하나, 歌口에 쇠뿔 조각, 등나무 감은 띠. 고증 추정(세부). 상태 없음.',
    build: () => {
      const g = new THREE.Group(), L = 0.545, cy = 0.024;
      g.add(lathe([[0.0175, 0], [0.019, 0.1], [0.02, 0.3], [0.022, 0.45], [0.025, 0.51], [0.024, 0.535], [0.018, 0.545]], C.bamboo, 0, cy, L / 2, { rx: -HP, seg: 14, t: 0.002 }));
      for (let i = 0; i < 7; i++) g.add(tor(0.019 + i * 0.0008, 0.0015, 0x9a804a, 0, cy, L / 2 - 0.06 - i * 0.07, { ink: false, ts: 14 }));
      [0.2, 0.24, 0.28, 0.32].forEach((d) => g.add(M(new THREE.CircleGeometry(0.004, 10), DARK, 0, cy + 0.02, L / 2 - d, { rx: -HP, ink: false })));
      add(g, M(new THREE.CircleGeometry(0.004, 10), DARK, 0, cy - 0.0201, L / 2 - 0.37, { rx: HP, ink: false }), S(0.012, 0.003, 0.01, 0xe8e0c8, 0, cy + 0.017, -L / 2 + 0.006, { t: 0.001 }), tor(0.0185, 0.002, 0x5a3a22, 0, cy, -L / 2 + 0.06, { ink: false, ts: 14 }));
      return g;
    },
  });

  R('icecream-yatai', {
    name: '아이스크림 노점', room: '8 뒷골목', kind: 'floor', size: [1.5, 2.0, 0.85], role: '단서',
    desc: '원작 上: 路地를 나간 모퉁이에 오래 가게를 낸 「アイスクリーム屋」(40세쯤, 「クレップシャツ」에 「カーキ色のズボン」) — 8시 전후 路地를 드나든 사람은 없었고, 손님은 다 눈앞에서 먹고 원래 방향으로 돌아갔다. 다이쇼의 바퀴 둘 달린 나무 屋台(폭 1.4m): 얼음과 소금을 채운 나무 통 속 함석 통에 손잡이 돌리는 아이스크림 제조기, 작은 유리 그릇과 웨하스 상자, カーバイドランプ, 세로 깃발 「アイスクリーム」. 장수의 걸상. 고증 추정(屋台 모양). 상태: o.lit 이면 램프가 켜진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.3, D = 0.62, h = 0.85, c = 0x8a6a48;
      add(g, B(W, 0.04, D, c, 0, h, 0), B(W - 0.04, 0.5, D - 0.04, 0x7a5c40, 0, h - 0.27, 0), B(W - 0.1, 0.36, 0.01, 0xe6dfcc, 0, h - 0.27, D / 2 - 0.01, { t: 0.002 }));
      g.add(vsheet(W - 0.2, 0.3, signTex('ice', '아이스크림', { w: 512, h: 100, bg: '#e6dfcc', fg: '#2a4a7a', grain: false, frame: '#2a4a7a' }), 0, h - 0.27, D / 2 - 0.003));
      [-1, 1].forEach((s) => add(g, Y(0.28, 0.28, 0.04, 0x5a4a3a, s * (W / 2 + 0.03), 0.28, 0, { rz: HP, seg: 20 }), tor(0.28, 0.012, C.iron, s * (W / 2 + 0.05), 0.28, 0, { ry: HP, ts: 24 })));
      add(g, rod([-W / 2, h - 0.05, -D / 2 + 0.05], [-W / 2 - 0.0, 0.3, -D / 2 + 0.05], 0.02, c), rod([W / 2, h - 0.05, -D / 2 + 0.05], [W / 2, 0.3, -D / 2 + 0.05], 0.02, c));
      add(g, Y(0.16, 0.14, 0.4, C.sugiL, -0.3, h + 0.22, 0, { seg: 16 }), tor(0.155, 0.008, C.bamboo, -0.3, h + 0.35, 0, { rx: HP, ink: false }), tor(0.145, 0.008, C.bamboo, -0.3, h + 0.1, 0, { rx: HP, ink: false }), Y(0.1, 0.1, 0.06, C.tin, -0.3, h + 0.45, 0, { seg: 16 }), rod([-0.3, h + 0.48, 0], [-0.3, h + 0.56, 0], 0.008, C.iron), rod([-0.3, h + 0.56, 0], [-0.16, h + 0.56, 0], 0.008, C.iron), Y(0.012, 0.012, 0.06, 0x3a2a20, -0.16, h + 0.59, 0, { seg: 8 }));
      for (let i = 0; i < 5; i++) g.add(lathe([[0.02, 0], [0.025, 0.01], [0.04, 0.04], [0.042, 0.045]], 0, 0.1 + (i % 3) * 0.1, h + 0.02 + Math.floor(i / 3) * 0.045, -0.1 + Math.floor(i / 3) * 0.02, { mat: GLASS, ink: false, seg: 12 }));
      add(g, B(0.22, 0.1, 0.15, 0xd8c08a, 0.35, h + 0.07, 0.12, { t: 0.003 }), sY(0.01, 0.01, 0.12, C.nickel, 0.45, h + 0.08, -0.15, { rz: 0.3 }));
      const lp = grp(Y(0.035, 0.04, 0.1, C.brass, 0, 0.05, 0), lathe([[0.005, 0], [0.05, 0.02], [0.08, 0.06]], C.nickel, 0, 0.16, 0.02, { rx: -HP, seg: 14 }));
      if (o.lit) lp.add(T.glow(0xfff2c0, 0.02, 0.04, 0.02, 0, 0.17, 0.01));
      lp.position.set(W / 2 - 0.12, h + 0.02, 0.15); g.add(lp);
      add(g, Y(0.012, 0.012, 1.15, C.bamboo, -W / 2 + 0.05, h + 0.575, -D / 2 + 0.05, { seg: 8 }), vsheet(0.24, 0.8, signTex('icenobori', '아이스크림', { vert: true, w: 96, h: 400, bg: '#efe9da', fg: '#2a4a7a', grain: false, frame: '#2a4a7a' }), -W / 2 + 0.18, h + 0.75, -D / 2 + 0.05));
      add(g, B(0.3, 0.42, 0.25, C.sugi, W / 2 - 0.15, 0.21, -D / 2 - 0.05));
      return at(g, 0.1, h + 0.05, 0);
    },
  });

  // ======================================================================
  // 9. 明智の下宿 — 煙草屋 店先と二階の四畳半 — 下
  // ======================================================================
  R('tabakoya-mise', {
    name: '담뱃가게 앞면(아케치의 하숙)', room: '9 明智의 하숙', kind: 'wall', size: [3.84, 6.06, 1.0], role: '구조',
    desc: '원작 下: 明智는 煙草屋 2층에 間借り, お上さん이 「エエ、いらっしゃいます」 하고 가게 앞에서 보이는 계단 입구로 부르면 계단이 「ミシミシ」. 2間 長屋 가게 앞면: 왼쪽에 유리 진열장 판매 창구(담뱃갑·성냥), 창구 안 방석, 오른쪽 열린 입구 안에 2층 계단 발치, 瓦 庇 위 간판 「煙草」(右横書き)와 매단 「たばこ」 팻말, 2층에 明智 방의 유리 장지 창. 간판 문구·진열은 고증 추정(관영 전매 시절). 상태: o.lit 이면 2층 창이 밝다.',
    build: (o = {}) => {
      const W = 3.64, g = machiya(W);
      g.add(koushiWin(2.2, 0.9, 4.25, { fixed: false, lit: o.lit }));
      const inside = TX('inside-tabako', 256, 128, (x, w, h) => {      // 열린 가게 안: 왼쪽 창구 뒤 방석, 오른쪽 입구 안 2층 계단 발치
        x.fillStyle = '#2a2018'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,214,150,.28)'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#7a4a34'; x.fillRect(40, 92, 50, 10);
        for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#a07a52' : '#8a6a48'; x.fillRect(170 + i * 4, 112 - i * 14, 56, 5); x.fillStyle = 'rgba(20,14,10,.6)'; x.fillRect(170 + i * 4, 117 - i * 14, 56, 9); }
        x.fillStyle = '#3a2a1e'; x.save(); x.translate(232, 120); x.rotate(-1.27); x.fillRect(0, 0, 120, 4); x.restore();
      });
      g.add(bsheet(W - 0.24, 2.2, { map: inside }, 0, 1.1, 0.004));
      add(g, B(1.8, 0.85, 0.5, C.susu, -0.75, 0.425, 0.3), glass(1.78, 0.3, 0.48, -0.75, 1.0, 0.3), B(1.8, 0.03, 0.5, C.susu, -0.75, 1.165, 0.3));
      const pk = [0xe8dcc0, 0x9a3a2e, 0x2f4a6a, 0xd0b060, 0x3a5a3a];
      for (let i = 0; i < 10; i++) g.add(S(0.07, 0.02, 0.1, pk[i % 5], -1.45 + i * 0.15, 0.88, 0.25 + (i % 2) * 0.12));
      const sg = grp(B(1.5, 0.48, 0.05, C.susu, 0, 0.24, 0), vsheet(1.4, 0.4, signTex('tabako', '담배', { w: 512, h: 128 }), 0, 0.24, 0.027)); sg.position.set(-0.6, 2.98, 0.45); sg.rotation.x = -0.1; g.add(sg);
      add(g, rod([0.55, 2.4, 0.9], [0.55, 2.7, 0.92], 0.005, C.iron), vsheet(0.22, 0.55, signTex('tabako-v', '담배', { vert: true, w: 96, h: 256, bg: '#9a3a2e', fg: '#f1e8d0', grain: false }), 0.55, 2.1, 0.92), vsheet(0.22, 0.55, signTex('tabako-v', '담배', { vert: true, w: 96, h: 256, bg: '#9a3a2e', fg: '#f1e8d0', grain: false }), 0.55, 2.1, 0.918, { ry: PI }));
      add(g, B(W, 0.06, 0.14, C.susuD, 0, 0.03, 0.07));
      return g;
    },
  });

  R('yojohan', {
    name: '다다미 넉 장 반 방', room: '9 明智의 하숙', kind: 'floor', size: [2.64, 0.05, 2.64], role: '구조',
    desc: '원작 下: 明智의 四畳半은 책으로 메워져 가운데에만 다다미가 조금 보인다. 江戸間 다다미 넷을 바람개비꼴로 돌려 깔고 가운데 半畳(0.88m 사방). 고증 추정(깔기). 상태 없음.',
    build: () => {
      const g = tatamiFloor([[-0.44, -0.88, 1], [0.88, -0.44, 0], [0.44, 0.88, 1], [-0.88, 0.44, 0]]), tex = tatamiTex();
      add(g, B(0.876, 0.05, 0.876, C.tatami, 0, 0.025, 0, { t: 0.003, edges: false }), flat(0.87, 0.87, tex, 0, 0.0505, 0), S(0.876, 0.052, 0.03, C.heri, 0, 0.026, -0.425, { t: 0.001, edges: false }), S(0.876, 0.052, 0.03, C.heri, 0, 0.026, 0.425, { t: 0.001, edges: false }));
      return g;
    },
  });

  function stackTex(k, seed) {      // 눕혀 쌓은 책 더미의 앞면(책등·책배가 층층이)
    return TX('stack-' + k, 256, 256, (x, w, h) => {
      const r = rng(seed), pal = ['#6b2a24', '#2a3550', '#34472f', '#5c3d24', '#d9c9a0', '#e8dfc8', '#8a7a5e', '#3a2c22', '#c9b48a', '#a08660'];
      let y = 0;
      // Mixed page edges and raised bands, with the sewing wear concentrated
      // on spine caps. Keep all shelves free of writing and readable codes.
      x.fillStyle='#160f0c';x.fillRect(0,0,w,h);
      while(y<h){
        const bh=10+Math.floor(r()*21),c=pal[Math.floor(r()*pal.length)],left=3+r()*23,bw=w-left-2-r()*26;
        x.save();x.translate(left,y+1);x.transform(1,(r()-.5)*.018,0,1,0,0);
        x.fillStyle=c;x.fillRect(0,0,bw,bh-2);
        const pages=r()>.51;
        if(pages){
          x.fillStyle=r()<.4?'#b39b71':'#c6af87';x.fillRect(3,2,bw-7,bh-6);
          for(let j=3;j<bh-4;j+=1.4){
            x.fillStyle=r()>.5?'#62402662':'#f6dba880';x.fillRect(3+r()*20,j,bw-29,.7);
          }
        }else{
          for(const u of [8,14,bw-18,bw-11]){
            x.fillStyle='#160f0c77';x.fillRect(u,0,3,bh-2);
            x.fillStyle='#c8a56dbd';x.fillRect(u+2,0,1.6,bh-3);
          }
          if(bh>16){
            x.fillStyle='#2519179c';x.fillRect(37,2,bw*.58,bh-5);
            x.strokeStyle='#c39b5e94';x.strokeRect(38,3,bw*.58-2,bh-7);
          }
        }
        const round=x.createLinearGradient(0,0,0,bh);
        for(const [v,q] of [[0,'#170c0749'],[.24,'#f4d8a51c'],[.6,'#51332111'],[1,'#10090bd6']])round.addColorStop(v,q);
        x.fillStyle=round;x.fillRect(0,0,bw,bh-1);
        for(let j=0;j<22;j++){
          const z=j%2?bw-r()*14:r()*14;
          x.fillStyle=j%3?'#26140868':'#e0c49e86';x.fillRect(z,r()*(bh-2),1+r()*4,.8);
        }
        x.restore();y+=bh;
      }
    });
  }
  R('hon-dote', {
    name: '책 둑(벽을 따라 쌓인 책)', room: '9 明智의 하숙', kind: 'wall', size: [1.365, 2.2, 0.9], role: '구조',
    desc: '원작 下: 사방 벽과 襖를 따라 아래는 방 가득, 위로 갈수록 좁아지며 천장 가까이까지 쌓인 「書物の土手」 — 움직이면 책 산사태가 날 듯하다. 벽 한 면의 절반(1.365m) 토막: 바닥 깊이 0.9m에서 꼭대기 0.2m로 좁아지는 일곱 층의 책 더미(洋装本·和本·잡지·낡은 洋書가 섞임), 군데군데 삐져나온 책. 상태: o.window 이면 위 두 층 가운데가 비어 뒤의 창이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), W = 1.365, r = rng(o.seed || 61), n = 7;
      for (let i = 0; i < n; i++) {
        const y0 = i * 0.31, d = 0.9 - i * 0.1, hh = 0.3, parts = 3;
        for (let j = 0; j < parts; j++) {
          if (o.window && i >= n - 2 && j === 1) continue;
          const pw = W / parts - 0.02, x = -W / 2 + (W / parts) * (j + 0.5) + (r() - 0.5) * 0.04, dd = d - r() * 0.08, h2 = hh - r() * 0.04;
          add(g, B(pw, h2, dd, 0x2a2018, x, y0 + h2 / 2, dd / 2, { t: 0.003, edges: false }), vsheet(pw, h2, stackTex('d' + ((i * 3 + j) % 9), 300 + ((i * 3 + j) % 9) * 7), x, y0 + h2 / 2, dd + 0.002));
        }
        if (i % 2 === 0) g.add(S(0.17, 0.03, 0.23, BOOKC[i % BOOKC.length], -W / 2 + 0.3 + r() * 0.7, y0 + hh + 0.015, d - 0.18, { ry: (r() - 0.5) * 0.8, edges: false }));
      }
      return g;
    },
  });

  R('hon-yama', {
    name: '앉을 만한 책 무더기', room: '9 明智의 하숙', kind: 'floor', size: [0.55, 0.42, 0.47], role: '분위기',
    desc: '원작 下: 방석이 없어 明智가 「柔か相な本の上へでも坐って下さい」. 다다미 위에 무너진 듯 쌓인 부드러운 표지 책·잡지 더미(높이 0.4m), 맨 위는 和本과 잡지. 위에 硯·半紙 같은 손 소품을 올려 둔다. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), r = rng(71); let y = 0;
      for (let i = 0; i < 12; i++) { const h = 0.02 + r() * 0.03; g.add(S(0.2 + r() * 0.12, h, 0.25 + r() * 0.1, i > 8 ? C.ai : BOOKC[Math.floor(r() * BOOKC.length)], (r() - 0.5) * 0.12, y + h / 2, (r() - 0.5) * 0.1, { ry: (r() - 0.5) * 0.9, edges: false })); y += h; }
      for (let i = 0; i < 3; i++) { const m = grp(S(0.15, 0.008, 0.21, 0xd8cfb8, 0, 0.004, 0, { edges: false }), flat(0.15, 0.21, magTex(i + 2), 0, 0.0085, 0)); m.position.set(0.14 + i * 0.03, 0.02 + i * 0.01, 0.12); m.rotation.y = 0.5 + i * 0.4; m.rotation.z = 0.12; g.add(m); }
      return at(g, 0, y + 0.01, 0);
    },
  });

  R('suzuri', {
    name: '아케치의 벼루·먹·연적', room: '9 明智의 하숙', kind: 'hand', size: [0.2, 0.04, 0.18], role: '단서',
    desc: '원작 下: 私는 明智에게 「硯」를 빌려 오른손 엄지에 먹을 묻힌다(이중 지문 실험). 검은 벼루돌(10 × 17cm) — 갈아 쓰는 陸와 먹물 고이는 海, 막 간 먹물, 비스듬히 걸친 墨 한 자루(금박 띠 흔적), 흰 자기 水滴. 고증 추정(모양). 상태: o.dry 이면 먹물이 말라 있다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.1, d = 0.17;
      add(g, S(w, 0.022, d, C.suzuri, -0.04, 0.011, 0), S(w - 0.016, 0.004, d - 0.05, 0x202022, -0.04, 0.02, 0.012, { edges: false }), S(w - 0.02, 0.006, 0.03, 0x0c0c0d, -0.04, 0.019, -0.06, { edges: false, ink: false }));
      if (!o.dry) add(g, M(new THREE.PlaneGeometry(w - 0.024, 0.024), T.mat(0x0a0908, { emissive: 0x050505 }), -0.04, 0.0222, -0.06, { rx: -HP, ink: false }), M(new THREE.CircleGeometry(0.018, 14), T.mat(0x0d0c0b), -0.04, 0.0222, 0.02, { rx: -HP, ink: false }));
      add(g, S(0.016, 0.012, 0.075, C.sumi, -0.03, 0.03, 0.035, { ry: 0.5, rz: 0.15, t: 0.0015 }), S(0.0165, 0.0125, 0.012, 0xb09040, -0.025, 0.0302, 0.045, { ry: 0.5, rz: 0.15, t: 0.0008, edges: false }));
      g.add(lathe([[0.02, 0], [0.026, 0.008], [0.025, 0.018], [0.012, 0.024], [0.005, 0.026], [0.003, 0.032], [0, 0.032]], C.porcelain, 0.06, 0, 0.03, { seg: 14 }));
      add(g, rod([0.06, 0.025, 0.03], [0.08, 0.025, 0.03], 0.002, C.porcelain), M(new THREE.CircleGeometry(0.008, 10), T.mat(0x3a4a6a), 0.06, 0.0185, 0.0505, { ink: false }));
      return g;
    },
  });

  R('hanshi-shimon', {
    name: '화선지의 이중 지문', room: '9 明智의 하숙', kind: 'hand', size: [0.24, 0.002, 0.33], role: '단서',
    desc: '원작 下: 私가 「懐」에서 꺼낸 半紙에 오른손 엄지로 지문 하나를 찍고, 마른 뒤 같은 손가락에 다시 먹을 묻혀 방향을 바꿔 그 위에 꾹 누르자 서로 엇갈린 이중 지문이 또렷이 남았다 — 지문은 선이라 선 사이에 앞 지문이 남는다(덮어 지울 수 없다). 半紙 한 장(24 × 33cm), 품에 넣었던 네 겹 접힌 자국, 먹물 엄지 지문 둘이 약 50° 엇갈려 겹쳤다. 상태: o.stage=0(빈 종이)|1(하나)|2(겹침, 기본).',
    build: (o = {}) => {
      const st = o.stage === undefined ? 2 : o.stage;
      const tex = TX('hanshi-' + st, 768, 1056, (x) => {
        x.scale(3,3);const w=256,h=352;
        agePaper(x, w, h, '#f1ede2', 83, 4); x.strokeStyle = 'rgba(160,150,130,.35)'; x.lineWidth = 1; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
        if (st >= 1) { fpPaint(x, 128, 170, 34, 50, 0.1, 'rgba(22,20,18,.82)', 11, 2.4); x.fillStyle = 'rgba(20,18,16,.12)'; x.beginPath(); x.ellipse(128, 170, 36, 52, 0.1, 0, 7); x.fill(); }
        if (st >= 2) { fpPaint(x, 143, 180, 34, 50, 1.12, 'rgba(45,34,24,.76)', 13, 2.2); }
      });
      return grp(flat(0.24, 0.33, tex, 0, 0.001, 0), M(new THREE.PlaneGeometry(0.24, 0.33), T.mat(0xf1ede2, { side: THREE.DoubleSide }), 0, 0.0005, 0, { rx: -HP, ink: false }));
    },
  });

  R('munsterberg', {
    name: '뮌스터베르크 『심리학과 범죄』(낡은 서양 책)', room: '9 明智의 하숙', kind: 'hand', size: [0.14, 0.04, 0.2], role: '단서',
    desc: '원작 下: 明智가 책 산에서 파낸 낡은 洋書 「ミュンスターベルヒの『心理学と犯罪』」, 「錯覚」 장 첫머리와 「証人の記憶」 장 가운데(괴팅겐 학회의 실험 — 黒人은 실제로 「白ズボンに黒の上衣」)를 私에게 읽힌다. 짙은 녹색 클로스 장정(13.5 × 20cm), 금박 표제 「PSYCHOLOGY AND CRIME」·「MÜNSTERBERG」, 모서리가 닳고 등이 바랬다. 영문 표제는 원작이 일본어 번역 제목만 적어 정한 고증 추정(뮌스터베르크의 증언 심리학 책 영국판 표제). 상태: o.open 이면 장 제목 「THE MEMORY OF THE WITNESS」 면이 펼쳐진다.',
    build: (o = {}) => {
      const g = new THREE.Group(), w = 0.135, d = 0.2, t = 0.035;
      const cov = TX('munster-cover', 160, 236, (x, w2, h) => { x.fillStyle = '#34472f'; x.fillRect(0, 0, w2, h); const r = rng(5); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.06})`; x.fillRect(r() * w2, r() * h, 3 + r() * 10, 1); } x.strokeStyle = 'rgba(200,170,90,.8)'; x.lineWidth = 2; x.strokeRect(10, 10, w2 - 20, h - 20); htext(x, 'PSYCHOLOGY', w2 / 2, 70, 15, { color: 'rgba(214,182,100,.95)', font: 'serif', weight: 'bold', rtl: false, sp: 0.7 }); htext(x, 'AND CRIME', w2 / 2, 92, 15, { color: 'rgba(214,182,100,.95)', font: 'serif', weight: 'bold', rtl: false, sp: 0.7 }); htext(x, 'MÜNSTERBERG', w2 / 2, 170, 12, { color: 'rgba(214,182,100,.9)', font: 'serif', rtl: false, sp: 0.62 }); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, 0, 6, h); x.fillRect(w2 - 14, 0, 14, 20); });
      if (!o.open) {
        add(g, S(w, t - 0.006, d - 0.006, 0xe6dcc2, 0.002, t / 2, 0, { edges: false }), S(w + 0.004, 0.003, d, 0x34472f, 0, t - 0.0015, 0), S(w + 0.004, 0.003, d, 0x34472f, 0, 0.0015, 0), S(0.006, t, d, 0x2c3c28, -w / 2 - 0.001, t / 2, 0), flat(w, d, cov, 0, t + 0.0001, 0));
        return g;
      }
      const pg = (k, head) => TX('munster-' + k, 160, 236, (x, w2, h) => { agePaper(x, w2, h, '#ece2c8', 91 + k.length, 6); if (head) { htext(x, head, w2 / 2, 34, 9.5, { color: '#2a2622', font: 'serif', weight: 'bold', rtl: false, sp: 0.6 }); x.fillRect(40, 44, w2 - 80, 1); } for (let i = 0; i < 18; i++) scribble(x, 14, (head ? 60 : 20) + i * 9.5, w2 - 28 - (i % 4) * 6, 40 + i + k.length, 'rgba(40,36,30,.6)', false); });
      [-1, 1].forEach((s) => add(g, S(w, 0.012, d, 0xe6dcc2, s * (w / 2 + 0.002), 0.008, 0, { edges: false }), S(w + 0.004, 0.003, d + 0.004, 0x34472f, s * (w / 2 + 0.002), 0.0015, 0)));
      add(g, flat(w - 0.006, d - 0.006, pg('l', ''), -w / 2, 0.0142, 0), flat(w - 0.006, d - 0.006, pg('r', 'THE MEMORY OF THE WITNESS'), w / 2, 0.0142, 0));
      return g;
    },
  });

  R('yukan', {
    name: '석간(사회면의 작은 표제)', room: '9 明智의 하숙', kind: 'hand', size: [0.27, 0.006, 0.4], role: '단서',
    desc: '원작 下 끝: 아래층 煙草屋 お上さん이 가져온 夕刊의 社会面, 작은 표제에 10줄쯤 — 蕎麦屋 주인의 자수. 明智 「アア、とうとう耐え切れなくなったと見えて、自首しましたよ」. 네 번 접은 세로쓰기 夕刊: 날짜 「九月十六日」(夕刊은 다음 날 날짜, 고증), 표제 「Ｄ坂の古本屋殺し」·「犯人自首す」와 부제 「蕎麦屋の主人」, 본문 10줄은 읽을 수 없는 잔글씨(표제 문구는 고증 추정, 신문 이름은 넣지 않음). 사진·삽화 없음. 상태 없음.',
    build: () => {
      const tex = TX('yukan', 270, 400, (x, w, h) => {
        agePaper(x, w, h, '#e9e2cf', 97, 5, '110,100,80');
        x.fillStyle = '#1d1a17'; x.fillRect(0, 26, w, 2); htext(x, '석간', w - 40, 14, 18, { weight: 'bold', rtl: true }); htext(x, '9월 16일', 60, 14, 11, { rtl: false, sp: 1.0 });
        for (let c = 0; c < 3; c++) { x.fillRect(0, 140 + c * 86, w, 1); }
        vtext(x, 'D언덕 헌책방 살인', 196, 40, 15, { weight: 'bold' }); vtext(x, '범인 자수', 174, 44, 18, { weight: 'bold' }); vtext(x, '메밀국숫집 주인', 152, 52, 11);
        for (let i = 0; i < 10; i++) scribble(x, 134 - i * 9, 44, 88, 200 + i);
        for (let col = 0; col < 26; col++) { if (col > 4 && col < 11) continue; scribble(x, w - 10 - col * 10, 150, 70, 300 + col); scribble(x, w - 10 - col * 10, 236, 70, 400 + col); scribble(x, w - 10 - col * 10, 322, 70, 500 + col); }
        for (let col = 0; col < 8; col++) scribble(x, w - 10 - col * 10, 40, 92, 600 + col);
        x.strokeStyle = '#1d1a17'; x.lineWidth = 1.5; x.strokeRect(10, 330, 80, 60); vtext(x, '매약', 70, 340, 14); vtext(x, '광고', 40, 340, 14);
      });
      return grp(S(0.27, 0.004, 0.4, 0xe9e2cf, 0, 0.002, 0, { edges: false }), flat(0.27, 0.4, tex, 0, 0.0042, 0), S(0.27, 0.0015, 0.004, 0xd4ccb6, 0, 0.0045, 0, { ink: false, edges: false }));
    },
  });

  R('yukata-bojima', {
    name: '아케치의 굵은 줄무늬 유카타(옷걸이)', room: '9 明智의 하숙', kind: 'wall', size: [1.3, 1.47, 0.08], role: '단서',
    desc: '원작 上: 사건 밤 明智는 「いつもの荒い棒縞の浴衣」 차림 — 헤어질 때 어둠 속에서도 화려한 줄무늬가 또렷이 떠올랐다. 私는 이것을 흑백 증언의 「棒縞 옷」으로 의심했다(下). 鴨居 못에 건 대나무 衣紋掛け(1.3m)에 건 흰 바탕 굵은 남색 세로줄 浴衣, 어깨에 걸쳐 둔 「よれよれの兵児帯」(쥐색). 줄 폭은 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), tex = yukataTex('bojima', 'bojima'), mat = TM(0xffffff, tex), top = 1.82;
      add(g, Y(0.012, 0.012, 1.3, C.bamboo, 0, top, 0.04, { rz: HP, seg: 8 }), rod([0, top, 0.04], [0, top + 0.05, 0.005], 0.004, 0x5a4a3a));
      add(g, B(0.62, 1.35, 0.02, 0, 0, top - 0.68, 0.045, { mat, t: 0.003 }), B(0.32, 0.42, 0.018, 0, -0.47, top - 0.24, 0.045, { mat, t: 0.003 }), B(0.32, 0.42, 0.018, 0, 0.47, top - 0.24, 0.045, { mat, t: 0.003 }));
      const band = (x0, y0, x1, y1, w, d, c, z) => { const L = Math.hypot(x1 - x0, y1 - y0); return B(w, L, d, c, (x0 + x1) / 2, (y0 + y1) / 2, z, { rz: Math.atan2(-(x1 - x0), y1 - y0), t: 0.002 }); };   // 기울어진 띠(깃·띠 늘어짐)
      add(g, band(-0.08, top - 0.02, 0.1, top - 0.9, 0.06, 0.006, C.aiD, 0.058), band(0.08, top - 0.02, -0.04, top - 0.6, 0.06, 0.006, C.aiD, 0.06));
      add(g, B(0.66, 0.1, 0.03, 0x5a5a5e, 0, top - 0.08, 0.06, { t: 0.003 }), band(0.25, top - 0.06, 0.32, top - 0.75, 0.14, 0.012, 0x5a5a5e, 0.068), band(0.12, top - 0.06, 0.15, top - 0.55, 0.12, 0.01, 0x55555a, 0.066));
      return g;
    },
  });

  R('kashi-yukata', {
    name: '여관의 대여 유카타(굵은 검은 줄무늬)', room: '9 明智의 하숙', kind: 'hand', size: [0.4, 0.06, 0.3], role: '단서',
    desc: '원작 下: 私의 가설 — 두 증언이 다 맞으려면 범인은 흰 바탕과 검은 줄이 같은 폭으로 번갈아 있는 옷, 宿屋의 貸浴衣에 흔한 굵은 검은 棒縞를 입었고, 격자 틈에서 한 학생 눈엔 흰 바탕이, 다른 학생 눈엔 검은 줄이 맞물렸다. 그 가설을 시험하려고 私가 구해 온 貸浴衣(게임 설정): 흰 바탕에 폭 3cm 검은 줄, 깃에 먹 도장 「宿」(고증 추정). muso-shoji 너머에 걸어 학생 A·B 자리에서 보는 퍼즐용. 상태 없음.',
    build: () => {
      const g = foldedYukata('kashi', 'kashi');
      const st = TX('yado-stamp', 64, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(30,26,22,.85)'; x.lineWidth = 4; x.beginPath(); x.arc(32, 32, 24, 0, 7); x.stroke(); htext(x, '여관', 32, 33, 17, { color: 'rgba(30,26,22,.85)', weight: 'bold' }); });
      g.add(aSheet(0.035, 0.035, st, -0.15, 0.0585, -0.08, { rx: -HP }));
      return g;
    },
  });

  R('kansoku-chizu', {
    name: '나의 감시선 지도(연필 스케치)', room: '9 明智의 하숙', kind: 'hand', size: [0.33, 0.002, 0.24], role: '단서',
    desc: '「관측된 밀실」을 정리하려고 私가 半紙에 연필로 그린 거리 배치도(게임 설정, 배치와 거리는 설계서 1-2의 0절): 위에 裏長屋·路地(一方口), 가운데 旭屋·足袋屋·古本屋·時計屋·菓子屋, 아래 큰길과 白梅軒, 오른쪽 路地口의 アイスクリーム屋, 菓子屋 지붕의 物干. 상태: o.cones 이면 붉은 연필로 감시자들의 시야를 칠한다, o.blind 이면 시야가 닿지 않는 旭屋 裏木戸 → 古本屋 裏口 구간에 동그라미.',
    build: (o = {}) => {
      const k = 'map' + (o.cones ? 'c' : '') + (o.blind ? 'b' : '');
      const tex = TX(k, 330, 240, (x, w, h) => {
        agePaper(x, w, h, '#f1ede2', 37, 4); const sx = 12.5, ox = 14, oy = 10, P = (X, Z) => [ox + X * sx, oy + Z * 6.2];
        x.strokeStyle = 'rgba(60,60,70,.85)'; x.lineWidth = 1.4; x.fillStyle = 'rgba(60,60,70,.85)';
        const rect = (X0, Z0, X1, Z1) => { const [a, b] = P(X0, Z0), [c, d] = P(X1, Z1); x.strokeRect(a, b, c - a, d - b); };
        for (let i = 0; i < 6; i++) rect(i * 2.73, 0, (i + 1) * 2.73, 3.64);
        [[0, 5.46], [5.46, 9.1], [9.1, 13.65], [13.65, 17.29], [17.29, 21.84]].forEach(([a, b]) => rect(a, 5.46, b, 16.06));
        rect(8.645, 25.15, 14.105, 32.43);
        const lab = (t, X, Z, s = 11) => { const [a, b] = P(X, Z); x.font = `${s}px ${MIN}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, a, b); };
        lab('셋집', 8, 1.8); lab('골목', 11, 4.55, 10); lab('아사히야', 2.73, 11); lab('버선', 7.28, 11); lab('헌책방', 11.37, 11); lab('시계', 15.47, 11); lab('과자', 19.56, 11); lab('하쿠바이켄', 11.37, 28.8); lab('D언덕', 4, 20.6, 12); lab('아이스', 24.2, 18.2, 9); lab('빨래대', 19.6, 8.2, 9);
        const [m1, m2] = P(21.84, 5.46), [m3, m4] = P(23.66, 16.06); x.setLineDash([3, 3]); x.strokeRect(m1, m2, m3 - m1, m4 - m2); x.setLineDash([]);
        if (o.cones) {
          x.fillStyle = 'rgba(190,50,40,.22)';
          const cone = (A, Bs) => { x.beginPath(); x.moveTo(...P(A[0], A[1])); Bs.forEach((b) => x.lineTo(...P(b[0], b[1]))); x.closePath(); x.fill(); };
          cone([9.65, 26.2], [[9.1, 12.42], [13.65, 12.42]]); cone([24.6, 16.6], [[21.84, 5.46], [23.66, 5.46], [23.66, 16.06]]); cone([19.6, 9.5], [[9.1, 8.0], [13.65, 7.5], [21.84, 9.0]]);
        }
        if (o.blind) { x.strokeStyle = 'rgba(190,50,40,.9)'; x.lineWidth = 2; const [a, b] = P(7.5, 4.55); x.beginPath(); x.ellipse(a, b, 52, 12, 0, 0, 7); x.stroke(); lab('?', 7.5, 2.8, 14); }
      });
      return grp(flat(0.33, 0.24, tex, 0, 0.001, 0), M(new THREE.PlaneGeometry(0.33, 0.24), T.mat(0xf1ede2, { side: THREE.DoubleSide }), 0, 0.0005, 0, { rx: -HP, ink: false }));
    },
  });

  // ======================================================================
  // 10. 蕎麦屋 旭屋 — 下
  // ======================================================================
  R('asahiya-uraguchi', {
    name: '아사히야 변소와 뒤 쪽문(나란히)', room: '10 旭屋', kind: 'wall', size: [1.84, 2.16, 1.06], role: '단서',
    desc: '원작 下: 旭屋은 가게에서 土間으로 이어져 裏木戸까지 갈 수 있고, 裏木戸 바로 옆에 便所가 있다 — 便所를 빌리는 척 뒷문으로 나갔다 들어오기 쉽다(私의 盲点 추리). 通り土間 끝 북벽: 서쪽 半間은 土間으로 내민 便所 칸(판벽·판문·높은 격자창, 문 옆에 매단 양철 手水器와 手拭い), 동쪽 半間은 路地로 나가는 판자 裏木戸, 둘이 기둥 하나를 나눠 쓴다. 고증 추정(모양). 상태: o.open 이면 裏木戸가 土間 쪽으로 열려 캄캄한 路地가 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), H = 2.0, D = 0.91, c = 0x7a6652;
      add(g, B(0.08, 2.16, 0.08, C.susu, 0, 1.08, 0.04), B(0.08, 2.16, 0.08, C.susu, 0.87, 1.08, 0.04), B(0.08, H, 0.08, C.susu, -0.87, H / 2, D - 0.04), B(0.08, H, 0.08, C.susu, -0.04, H / 2, D - 0.04));
      add(g, B(0.91, H, 0.02, c, -0.455, H / 2, 0.01), B(0.02, H, D, c, -0.9, H / 2, D / 2), B(0.02, H, D, c, -0.01, H / 2, D / 2), B(0.95, 0.03, D + 0.04, C.susu, -0.455, H + 0.015, D / 2));
      const dw = 0.6, d1 = new THREE.Group(); for (let i = 0; i < 4; i++) d1.add(B(dw / 4 - 0.004, 1.7, 0.02, i % 2 ? 0x846650 : 0x7a5e48, dw / 8 + (i * dw) / 4, 0.85, 0, { t: 0.003, edges: false })); [0.2, 1.5].forEach((y) => d1.add(B(dw - 0.02, 0.05, 0.015, C.susu, dw / 2, y, 0.017, { t: 0.002 }))); d1.add(S(0.03, 0.06, 0.012, C.iron, dw - 0.05, 0.95, 0.02)); d1.position.set(-0.81, 0.03, D); g.add(d1);
      const win = grp(B(0.3, 0.18, 0.03, C.susu, 0, 0, 0)); for (let i = 1; i < 5; i++) win.add(B(0.015, 0.16, 0.02, C.susu, -0.15 + i * 0.06, 0, 0.02)); win.add(M(new THREE.PlaneGeometry(0.27, 0.15), DARK, 0, 0, 0.016, { ink: false })); win.position.set(-0.455, 1.85, D + 0.005); g.add(win);
      add(g, lathe([[0, 0], [0.05, 0.02], [0.06, 0.18], [0.04, 0.22], [0, 0.23]], C.tin, -0.13, 1.0, D + 0.07, { seg: 12 }), rod([-0.13, 1.0, D + 0.07], [-0.13, 0.94, D + 0.07], 0.006, C.tin), rod([-0.06, 1.3, D + 0.005], [-0.13, 1.24, D + 0.07], 0.004, C.iron));   // 便所 문 옆에 매단 手水器
      add(g, rod([0.003, 1.42, D - 0.6], [0.003, 1.42, D - 0.3], 0.006, C.bamboo), B(0.004, 0.32, 0.24, 0xe8e2d4, 0.006, 1.26, D - 0.45, { t: 0.002 }));   // 便所 옆벽(土間 쪽)의 手拭い
      g.add(bsheet(0.79, 1.8, { color: 0x0d0e10 }, 0.435, 0.92, 0.002));
      const d = new THREE.Group(), kw = 0.79;
      for (let i = 0; i < 5; i++) d.add(B(kw / 5 - 0.004, 1.76, 0.02, i % 2 ? 0x7d6a56 : 0x76624e, kw / 10 + (i * kw) / 5, 0.88, 0, { t: 0.003, edges: false }));
      [0.25, 1.5].forEach((y) => d.add(B(kw - 0.02, 0.07, 0.016, C.susu, kw / 2, y, 0.018, { t: 0.002 })));
      add(d, B(0.3, 0.05, 0.04, C.sugi, kw - 0.12, 1.0, 0.03, { t: 0.002 }), S(0.03, 0.08, 0.006, C.iron, 0.02, 0.27, 0.028), S(0.03, 0.08, 0.006, C.iron, 0.02, 1.52, 0.028));
      d.position.set(0.04, 0.02, 0.05); d.rotation.y = o.open ? -1.0 : 0; g.add(d);
      add(g, B(0.82, 0.06, 0.1, C.susu, 0.435, 1.83, 0.05), B(0.82, 0.3, 0.04, C.tsuchi, 0.435, 2.0, 0.02));
      return g;
    },
  });

  R('kamaba', {
    name: '아사히야 솥자리(국수 솥과 장국 냄비)', room: '10 旭屋', kind: 'floor', size: [1.55, 2.6, 0.85], role: '분위기',
    desc: '蕎麦屋의 심장: 회반죽 바른 두 구멍 竈(폭 1.5m, 높이 0.75m)에 지름 60cm 무쇠 茹で釜(나무 뚜껑을 반쯤 밀고 김이 오름)과 구리 つゆ 냄비, 앞 아궁이 둘, 竈 위로 천장까지 함석 연통, 옆에 대나무 振りざる와 나무 국자. 그날 밤에도 주인 혼자 가게를 보며 불을 지켰다(원작 下: 주인만 店の間에). 고증 추정. 상태: o.lit 이면 아궁이에 불, o.steam=false 면 김이 없다.',
    build: (o = {}) => {
      const g = new THREE.Group(), h = 0.75;
      add(g, B(1.5, h, 0.8, 0xc9bfa8, 0, h / 2, 0), B(1.54, 0.05, 0.84, 0x9a8f7a, 0, h + 0.025, 0));
      [-0.4, 0.4].forEach((x) => g.add(M(new THREE.PlaneGeometry(0.26, 0.2), o.lit ? LIT(0xd2562a) : DARK, x, 0.2, 0.401, { ink: false })));
      add(g, lathe([[0.15, 0], [0.26, 0.06], [0.3, 0.16], [0.33, 0.17], [0.33, 0.18], [0.3, 0.19], [0.29, 0.28]], C.iron, -0.4, h + 0.02, 0, { seg: 24 }), Y(0.29, 0.29, 0.03, C.sugiL, -0.32, h + 0.315, -0.05, { seg: 24 }), B(0.2, 0.04, 0.04, C.sugi, -0.32, h + 0.35, -0.05));
      add(g, Y(0.17, 0.16, 0.28, C.copper, 0.4, h + 0.19, 0, { seg: 20 }), Y(0.175, 0.175, 0.02, C.copper, 0.4, h + 0.33, 0, { seg: 20 }), rod([0.57, h + 0.28, 0], [0.7, h + 0.3, 0], 0.012, C.sugi));
      if (o.steam !== false) for (let i = 0; i < 4; i++) g.add(ball(0.08 + i * 0.03, 0xf0f0ea, -0.55 + i * 0.05, h + 0.4 + i * 0.12, 0.05, { mat: T.mat(0xf0f0ea, { transparent: true, opacity: 0.35 - i * 0.06, depthWrite: false }), ink: false }));
      add(g, Y(0.08, 0.08, 2.6 - h - 0.35, C.tin, 0.1, h + 0.35 + (2.6 - h - 0.35) / 2, -0.32, { seg: 14 }), B(0.3, 0.12, 0.3, C.tin, 0.1, h + 0.3, -0.3));
      add(g, Y(0.12, 0.09, 0.08, C.bamboo, 0.72, h + 0.09, 0.3, { seg: 14 }), rod([0.72, h + 0.12, 0.3], [0.72, h + 0.5, 0.36], 0.008, C.bamboo));
      return g;
    },
  });

  R('asahiya-chouba', {
    name: '아사히야 계산대(낮은 격자 칸막이)', room: '10 旭屋', kind: 'floor', size: [0.93, 1.15, 0.94], role: '단서',
    desc: '원작 下: 그 밤 旭屋은 お上さん이 없고 주인 혼자 「店の間」에 있었다 — 私의 탐문에 그는 그 시간쯤 便所를 빌린 손님이 있었다고 하지만 얼굴도 옷 무늬도 기억 못 한다(실은 유도 질문에 맞춘 거짓말). 가게 土間 옆 0.45m 올린 半畳 帳場: 낮은 帳場格子(높이 0.45m) 안의 帳場机, 銭箱, 주판, 매단 大福帳 「大福帳」, 煙草盆. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), fh = 0.45;
      add(g, B(0.91, fh - 0.06, 0.91, C.susu, 0, (fh - 0.06) / 2, 0), B(0.88, 0.055, 0.88, C.tatami, 0, fh - 0.0275, 0, { t: 0.003, edges: false }), flat(0.86, 0.86, tatamiTex(), 0, fh + 0.001, 0), B(0.93, 0.05, 0.06, C.urushi, 0, fh - 0.08, 0.455));
      const gx = new THREE.Group(), gh = 0.45; add(gx, B(0.85, 0.03, 0.03, 0x3a2416, 0, gh, 0), B(0.85, 0.03, 0.03, 0x3a2416, 0, 0.05, 0)); for (let i = 0; i < 15; i++) gx.add(B(0.015, gh - 0.04, 0.02, 0x3a2416, -0.42 + i * 0.06, gh / 2 + 0.025, 0, { t: 0.002, edges: false })); add(gx, B(0.03, gh, 0.4, 0x3a2416, -0.42, gh / 2, -0.2), B(0.03, gh, 0.4, 0x3a2416, 0.42, gh / 2, -0.2)); gx.position.set(0, fh, 0.38); g.add(gx);
      add(g, B(0.55, 0.025, 0.3, C.susuD, 0, fh + 0.3, 0.1), B(0.03, 0.29, 0.28, C.susuD, -0.26, fh + 0.145, 0.1), B(0.03, 0.29, 0.28, C.susuD, 0.26, fh + 0.145, 0.1));
      add(g, B(0.22, 0.12, 0.16, 0x5a3a22, 0.2, fh + 0.06, -0.2), S(0.12, 0.01, 0.006, C.black, 0.2, fh + 0.122, -0.2, { ink: false }), S(0.24, 0.018, 0.07, 0x3a2416, -0.1, fh + 0.322, 0.08));
      const dfc = TX('daifuku', 96, 160, (x, w, h) => { x.fillStyle = '#c9a05a'; x.fillRect(0, 0, w, h); vtext(x, '외상장부', w / 2, 20, 26, { weight: 'bold' }); });
      add(g, B(0.12, 0.2, 0.03, 0xc9a05a, -0.3, fh + 0.52, -0.38, { t: 0.003 }), vsheet(0.11, 0.19, dfc, -0.3, fh + 0.52, -0.364), rod([-0.3, fh + 0.62, -0.38], [-0.3, fh + 0.7, -0.42], 0.003, 0x5a4a3a));
      add(g, B(0.2, 0.12, 0.14, 0x7a4e30, -0.25, fh + 0.06, -0.15), Y(0.04, 0.035, 0.06, C.porcelain, -0.28, fh + 0.15, -0.15, { seg: 12 }));
      return at(g, 0, fh + 0.33, 0.1);
    },
  });

  R('soba-dai', {
    name: '메밀국숫집 탁자와 걸상', room: '10 旭屋', kind: 'floor', size: [1.2, 0.89, 1.3], role: '분위기',
    desc: '가게 土間의 삼나무 손님 탁자(1.2 × 0.6m, 높이 0.72m)와 양쪽 긴 걸상(높이 0.42m), 위에 대나무 七味 통·젓가락 꽂이·이쑤시개 통. 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), c = 0x8a6a48, h = 0.72;
      add(g, B(1.2, 0.04, 0.6, c, 0, h - 0.02, 0), B(1.1, 0.08, 0.5, 0x6e5038, 0, h - 0.08, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.06, h - 0.04, 0.06, 0x6e5038, sx * 0.54, (h - 0.04) / 2, sz * 0.24)));
      [-1, 1].forEach((s) => { add(g, B(1.2, 0.04, 0.24, c, 0, 0.4, s * 0.53), B(0.05, 0.38, 0.2, 0x6e5038, -0.5, 0.19, s * 0.53), B(0.05, 0.38, 0.2, 0x6e5038, 0.5, 0.19, s * 0.53)); });
      add(g, Y(0.02, 0.02, 0.07, C.bamboo, 0.4, h + 0.035, -0.05, { seg: 10 }), Y(0.035, 0.035, 0.1, C.bamboo, 0.48, h + 0.05, 0.05, { seg: 12 }), Y(0.015, 0.015, 0.06, C.bamboo, 0.36, h + 0.03, 0.08, { seg: 8 }));
      for (let i = 0; i < 6; i++) g.add(rod([0.48 + (i % 3 - 1) * 0.012, h + 0.08, 0.05 + (i > 2 ? 0.01 : -0.01)], [0.48 + (i % 3 - 1) * 0.02, h + 0.17, 0.05 + (i > 2 ? 0.02 : -0.02)], 0.003, 0xd8c08a, { ink: false }));
      return at(g, -0.2, h + 0.01, 0);
    },
  });

  R('okamochi', {
    name: '배달 상자', room: '10 旭屋', kind: 'floor', size: [0.46, 0.6, 0.31], role: '분위기',
    desc: '蕎麦屋의 배달 상자 岡持(0.45 × 0.3m, 높이 0.42m): 검붉은 칠 삼나무 상자, 위로 들어 올리는 앞판, 꼭대기 손잡이 막대, 옆면에 흰 칠 「旭屋」(가게 이름은 원작, 칠 글씨는 고증 추정). 상태: o.open 이면 앞판을 빼서 안의 蒸籠이 보인다.',
    build: (o = {}) => {
      const g = new THREE.Group(), c = 0x5a2a22, w = 0.45, d = 0.3, h = 0.42;
      add(g, B(w, h, 0.02, c, 0, h / 2, -d / 2 + 0.01), B(0.02, h, d, c, -w / 2 + 0.01, h / 2, 0), B(0.02, h, d, c, w / 2 - 0.01, h / 2, 0), B(w, 0.02, d, c, 0, 0.01, 0), B(w, 0.02, d, c, 0, h - 0.01, 0));
      if (!o.open) g.add(B(w - 0.03, h - 0.04, 0.015, 0x6a3228, 0, h / 2, d / 2 - 0.01, { t: 0.003 }));
      else for (let i = 0; i < 3; i++) add(g, B(w - 0.06, 0.06, d - 0.05, C.urushi, 0, 0.05 + i * 0.12, 0, { t: 0.003 }), B(w - 0.08, 0.01, d - 0.07, 0xb49a62, 0, 0.081 + i * 0.12, 0, { t: 0.001 }));
      add(g, B(0.02, 0.16, 0.02, c, -w / 2 + 0.03, h + 0.08, 0), B(0.02, 0.16, 0.02, c, w / 2 - 0.03, h + 0.08, 0), Y(0.015, 0.015, w - 0.04, 0x3a2416, 0, h + 0.17, 0, { rz: HP, seg: 10 }));
      g.add(vsheet(0.2, 0.26, signTex('okamochi', '아사히야', { vert: true, w: 96, h: 192, bg: '#5a2a22', fg: '#efe9da', grain: false, frame: 'rgba(0,0,0,0)' }), w / 2 + 0.0005, h / 2, 0, { ry: HP }));
      return g;
    },
  });

  R('oshinagaki', {
    name: '아사히야 차림표', room: '10 旭屋', kind: 'wall', size: [1.2, 0.46, 0.04], role: '분위기',
    desc: '가게 벽 높이 1.8m의 가로대에 매단 나무 品書き札 여섯 장: 「もり」「かけ」「花まき」「おかめ」「天ぷら」「親子南蛮」과 값(八銭~二十銭). 다이쇼 말 도쿄 蕎麦 값에 맞춘 고증 추정. 상태 없음.',
    build: () => {
      const g = new THREE.Group(), items = [['판메밀', '8전'], ['온메밀', '8전'], ['김메밀', '12전'], ['모둠메밀', '15전'], ['튀김메밀', '20전'], ['닭파메밀', '18전']];
      add(g, B(1.2, 0.03, 0.03, C.susu, 0, 2.02, 0.015));
      items.forEach(([t, p], i) => {
        const tex = TX('fuda-' + i, 64, 224, (x, w, h) => { x.fillStyle = '#e6dcc2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(60,40,20,.5)'; x.strokeRect(2, 2, w - 4, h - 4); vtext(x, t, w / 2, 10, Math.min(30, 150 / Array.from(t).length), { weight: 'bold' }); vtext(x, p, w / 2 + 14, 160, 13, { color: '#8a2a20' }); });
        const x = -0.5 + i * 0.2;
        add(g, B(0.15, 0.42, 0.012, 0xd8ccae, x, 1.79, 0.03, { t: 0.002 }), vsheet(0.14, 0.41, tex, x, 1.79, 0.0365), rod([x, 2.0, 0.025], [x, 2.03, 0.02], 0.003, 0x3a2a20));
      });
      return g;
    },
  });

  R('seiro', {
    name: '판메밀 한 판(채반)', room: '10 旭屋', kind: 'hand', size: [0.26, 0.06, 0.18], role: '분위기',
    desc: '탁자 위 もり 한 판: 검은 칠 네모 蒸籠(15cm 사방)에 대나무 발, 그 위 메밀국수, 옆에 つゆ 猪口와 파·와사비 종지, 젓가락. 明智가 시시한 世間話를 걸며 주인의 반응을 보던 자리(원작 下의 연상 진단 — 대화 내용은 원문에 없음). 고증 추정. 상태: o.eaten 이면 국수를 다 먹었다.',
    build: (o = {}) => {
      const g = new THREE.Group();
      add(g, B(0.16, 0.035, 0.16, C.urushi, -0.05, 0.0175, 0, { t: 0.003 }), B(0.15, 0.004, 0.15, 0xb49a62, -0.05, 0.037, 0, { t: 0.001, edges: false }));
      if (!o.eaten) for (let i = 0; i < 4; i++) { const b = ball(0.05, 0x9a8a72, -0.05 + (i % 2 - 0.5) * 0.04, 0.045, (Math.floor(i / 2) - 0.5) * 0.04, { ink: false }); b.scale.set(1.2, 0.35, 1); g.add(b); }
      add(g, lathe([[0.025, 0], [0.032, 0.01], [0.036, 0.055], [0.034, 0.056]], C.porcelain, 0.08, 0, 0.03, { seg: 16, t: 0.002 }), M(new THREE.CircleGeometry(0.032, 16), T.mat(0x3a2418), 0.08, 0.045, 0.03, { rx: -HP, ink: false }));
      add(g, sY(0.03, 0.025, 0.012, C.porcelain, 0.1, 0.006, -0.05, { seg: 14 }), ball(0.008, 0x7aa05a, 0.095, 0.014, -0.05, { ink: false }), ball(0.006, 0x9ab86a, 0.108, 0.014, -0.045, { ink: false }));
      add(g, rod([-0.13, 0.004, 0.08], [0.13, 0.004, 0.09], 0.0035, 0xd8c08a), rod([-0.13, 0.004, 0.088], [0.13, 0.004, 0.098], 0.0035, 0xd8c08a));
      return g;
    },
  });
})();
