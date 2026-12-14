// 처음 화면(앱을 켤 때): 로딩바가 차는 빠르기 그대로 탐정이 그 위를 걷는다 → 다 차면 바가 금가루로 흩어져 탐정 손에서 열쇠가 되고,
// 어둠 속에 등불이 켜지며 아치형 서재 문이 드러난다 → 탐정이 문 앞으로 걸어가 열쇠로 자물쇠를 따고, 빛 속으로 들어간다 → 서재.
// 서재에서 "처음"으로 돌아오면(title) 불 켜진 문 앞에 탐정이 서 있고, 버튼을 누르면 그때부터 걸어가 문을 연다.
// 앱을 켤 때(boot)는 바가 차는 동안 두 탐정(남·여)이 바 왼쪽 끝에 나란히 서 있고, 누르는 탐정이 함께 간다(아래 "탐정 고르기").
// 실을 것이 따로 없어 바는 연출이다. 다만 탐정 모델(VRM)은 바가 움직이기 전에 실제로 불러 둔다.
// 장면은 시각 t 하나로 정해진다(같은 t 면 같은 그림): 건너뛰기·영상 찍기(tools/record_intro.mjs)가 쉽다.
//   G.Intro3D.start('boot' | 'title')   stop()   go(after)   — go: 처음 화면 버튼(문을 열고 들어간 뒤 after())
window.G = window.G || {};

G.Intro3D = (() => {
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const win = (a, b, t) => clamp((t - a) / (b - a), 0, 1);
  const ss = (k) => k * k * (3 - 2 * k);
  const io = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const out3 = (k) => 1 - Math.pow(1 - k, 3);
  const bump = (k) => Math.sin(clamp(k, 0, 1) * Math.PI);
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ───────── 크기(미터) ─────────
  const Y0 = 0.3;                        // 층계참(문턱) 높이
  const DW = 1.9, DH = 2.5, R = DW / 2;  // 문 폭, 문짝 높이, 아치 반지름
  const DZ = -0.2;                       // 문짝 앞면(벽 앞면 z=0 보다 안쪽)
  const LOCK = new THREE.Vector3(0, Y0 + 1.02, DZ + 0.05);   // 열쇠 구멍
  const BAR_Z = 2.4, BAR_Y = 0.62, BAR_H = 0.15;
  const STAND = new THREE.Vector3(-0.15, Y0, 0.3);           // 자물쇠 앞에 서는 자리
  const INSIDE = new THREE.Vector3(0.05, Y0, -3.0);
  let BAR_L = 2.5;
  const REM = 0.5;   // 두 사람 장면: 하이파이브 뒤에도 두 탐정 발밑에 남는 바 토막의 반 길이(뛰어내릴 때 부서진다)

  // ───────── 시간표(초) ─────────
  // 문을 연 뒤 들어가는 걸음: 갑자기 빨리 걸어 들어가지 않게, 평범하고 차분한 걸음으로 천천히(12-10). enter 부터 veil·end 까지
  const ENTER_VEIL = 3.0, ENTER_END = 3.9;
  const FILL0 = 0.35;   // 바가 차기 시작하는 시각(장면이 나타난 뒤 잠깐 숨을 고르고)
  // 한 사람(TL_SOLO: 이미 선택한 탐정의 재입장, 처음 화면(title)과, 두 탐정 중 하나라도 못 불러왔을 때의 boot)
  const TL_SOLO = {
    // 바가 다 차면(fill) 바 끝에서 모자 챙을 잡아 내리며 화면을 흘깃 보고 씨익(tip) → 몸을 돌려(turn) 모자 정수리를 누른 채 뛰어내린다(hop·land)
    // → 바가 금가루로 흩어져 손에서 열쇠가 되고(dis·key) → 등불이 켜지면(lamp) 문으로 걸어가(walk) 꽂으면(insert) 열쇠가 저절로 딸칵(twist), 문이 열린다(open)
    fill: 4.6, tip: 4.95, turn: 6.6, hop: 7.15, land: 7.65, dis: 7.75, key: 8.8, lookIn: 8.8, lookEnd: 9.8,
    lamp: 9.1, walk: 10.35, arrive: 12.45, reach: 12.9, insert: 13.45, twist: 13.95, ring: 14.25,
    seam: 14.7, open: 15.0, enter: 15.7, veil: 15.7 + ENTER_VEIL, end: 15.7 + ENTER_END,
  };
  // 두 사람(TL_PAIR: 앱을 켤 때 두 탐정을 다 불러왔으면): 바가 양 끝에서 가운데로 차고(fill) 남·여 탐정이 차오르는 끝을 따라 걸어와
  // 가운데서 하이파이브(hi5) → 그 순간 바가 금가루로 흩어져(dis) 맞댄 손에서 열쇠가 되고(key) 둘이 함께 쥔다 → 몸을 카메라 쪽으로 열고(vee)
  // 카메라를 흘깃 보며 씨익(tip) → 함께 뛰어내려(hop·land) 나란히 선 채 고르기를 기다린다(pick: 누를 때까지 시각이 멈춘다)
  // → 고른 뒤: 다른 탐정이 열쇠를 넘겨받아 두 걸음 물러나 밑으로 던지고(toss) 고른 탐정이 낚아채(catch) 검지에 한 바퀴 돌려 쥔다
  // → 다른 탐정은 모자 챙 인사(salute) 뒤 어둠 속으로 물러나(exit) 빠지고(gone), 등불이 켜지면(lamp) 고른 탐정이 문으로(walk …)
  // 12-10 사용자: 하이파이브 뒤 열쇠는 남자 혼자 쥔다. 여자를 고르면 남자가 던져 주고, 남자를 고르면 남자가 혼자 하늘로 던져(두 바퀴) 받는다.
  // 바는 양 끝에서 같은 빠르기로 차고(FILL0 → fill 3.6초), 두 탐정은 각자 네 걸음 정도로 일정하게 걸어 가운데서 만난다.
  const F2 = FILL0 + 3.6, PICK = F2 + 4.7, WALK = PICK + 5.2, ARR = WALK + 2.5, ENT = ARR + 3.45;
  const TL_PAIR = {
    fill: F2, hi5: F2 + 0.45, dis: F2 + 0.45, key: F2 + 1.35, vee: F2 + 1.45, tip: F2 + 1.95, hop: F2 + 3.65, land: F2 + 4.1, pick: PICK,
    // 12-10 사용자: 열쇠를 건넨 탐정은 모자 앞챙을 잡아 살짝 내리며 고개를 기울여 목례(salute, 약 1.2초)한 뒤
    // 몸을 돌려 어둠 속으로 천천히 걸어 들어가 사라진다(exit → gone, 약 1.5초). 너무 빨리 사라지지 않게
    toss: PICK + 1.3, catch: PICK + 2.0, salute: PICK + 2.25, exit: PICK + 3.55, gone: PICK + 5.05,
    lamp: PICK + 5.1, lookIn: -10, lookEnd: -9, turn: 0,
    walk: WALK, arrive: ARR, reach: ARR + 0.45, insert: ARR + 1.0, twist: ARR + 1.5, ring: ARR + 1.8,
    seam: ARR + 2.25, open: ARR + 2.55, enter: ENT, veil: ENT + ENTER_VEIL, end: ENT + ENTER_END,
  };
  const TL = Object.assign({}, TL_SOLO);   // 지금 쓰는 시간표(start 에서 고른다)
  const IDLE_T = 9.85;   // title: 이 시각에 멈춰 서서 기다린다(열쇠는 손에, 몸은 카메라 쪽)
  // 바 차오르기: 멈칫 없이 처음부터 끝까지 같은 빠르기(앞뒤만 살짝 부드럽게). 12-10 사용자: 버퍼링 걸린 것처럼 멈칫하지 않게,
  // 탐정도 그 끝을 따라 일정한 걸음으로 걷는다(바는 연출이라 실을 것이 없다. 탐정 모델은 장면이 보이기 전에 다 불러 둔다)
  function fillAt(t) { return trap(win(FILL0, TL.fill, t), 0.12); }
  const MSGS = [[0.25, '사건 파일을 펼치는 중'], [0.5, '돋보기를 닦는 중'], [0.8, '발자국을 따라가는 중'], [0.999, '서재 열쇠를 찾는 중'], [2, '준비 완료']];

  let renderer, scene, camera, envTex = null, built = false, failed = false;
  let running = false, mode = 'boot', booted = false, going = false, finishing = false, after = null;
  let T = 0, clock = 0, last = 0, heroWait = 0, heroReady = false, readyAt = -1, walkT = 0, amp = 0, shake = 0, doorW0 = null;
  const prevP = new THREE.Vector3(), HP = new THREE.Vector3();
  let bar, barU, sparks, parts, partSeed = [], motes, key, keyStage = -1, keyFlash, hero, body, sprite = null, blob;
  let lamps = [], leafL, leafR, medal, ring, engrave, seams = [], slitPool, shaft, inSpot, inLight, hemi, moon, stage, tipLight, tipGlow, fanMat, glowTex;
  let tipLight2, tipGlow2, burst, burstSeed = [], hi5Flash, hero2, body2, blob2, trail;
  const shots = {};

  // ───────── 그림(캔버스) ─────────
  function ctex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  function shade(hex, l) {
    const n = parseInt(hex.slice(1), 16), f = (v) => clamp(Math.round(v * l), 0, 255);
    return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
  }
  const woodTex = () => ctex(256, 1024, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#4b2b17'); g.addColorStop(0.5, '#5c341c'); g.addColorStop(1, '#45261a');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 170; i++) {
      const x0 = rnd() * w, a = 2 + rnd() * 7, f = 0.003 + rnd() * 0.01, ph = rnd() * 6;
      c.strokeStyle = rnd() < 0.55 ? `rgba(22,10,4,${0.12 + rnd() * 0.3})` : `rgba(150,95,52,${0.06 + rnd() * 0.14})`;
      c.lineWidth = 0.6 + rnd() * 2.4; c.beginPath();
      for (let y = 0; y <= h; y += 8) { const x = x0 + Math.sin(y * f + ph) * a; if (y) c.lineTo(x, y); else c.moveTo(x, y); }
      c.stroke();
    }
  }, true);
  // 마름돌 벽(줄눈 + 돌마다 다른 밝기 + 얼룩 + 윗변 빛/아랫변 그늘)
  const stoneTex = (base, rows, cols, mortar = '#121318') => ctex(512, 512, (c, w, h) => {
    c.fillStyle = mortar; c.fillRect(0, 0, w, h);
    const bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) {
      for (let k = -1; k <= cols; k++) {
        const x0 = (k + (r % 2) * 0.5) * bw, y0 = r * bh;
        c.fillStyle = shade(base, 0.8 + rnd() * 0.35); c.fillRect(x0 + 3, y0 + 3, bw - 6, bh - 6);
        for (let s = 0; s < 34; s++) {
          c.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,240,220'},${rnd() * 0.06})`;
          c.beginPath(); c.arc(x0 + rnd() * bw, y0 + rnd() * bh, 2 + rnd() * 12, 0, 7); c.fill();
        }
        c.fillStyle = 'rgba(255,240,220,0.08)'; c.fillRect(x0 + 3, y0 + 3, bw - 6, 3);
        c.fillStyle = 'rgba(0,0,0,0.28)'; c.fillRect(x0 + 3, y0 + bh - 6, bw - 6, 3);
      }
    }
  }, true);
  // 부채꼴 채광창 스테인드글라스(아래 가운데가 중심)
  const glassTex = () => ctex(512, 256, (c, w, h) => {
    const cx = w / 2, cy = h, Rr = h - 2;
    c.fillStyle = '#120a05'; c.fillRect(0, 0, w, h);
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI + (i / n) * Math.PI, a1 = Math.PI + ((i + 1) / n) * Math.PI;
      const g = c.createRadialGradient(cx, cy, Rr * 0.25, cx, cy, Rr);
      g.addColorStop(0, ['#ffe2a0', '#ffd27a', '#ffe9b8'][i % 3]); g.addColorStop(1, i % 2 ? '#c2622c' : '#d98a38');
      c.fillStyle = g; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, Rr, a0, a1); c.closePath(); c.fill();
    }
    c.fillStyle = '#8f2a1e'; c.beginPath(); c.arc(cx, cy, Rr * 0.27, Math.PI, 0); c.fill();
    c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(cx, cy - Rr * 0.12, Rr * 0.06, 0, 7); c.fill();
    for (let i = 0; i < 17; i++) {   // 청록 구슬 띠
      const a = Math.PI + ((i + 0.5) / 17) * Math.PI;
      c.fillStyle = '#4aa39a'; c.beginPath(); c.arc(cx + Math.cos(a) * Rr * 0.88, cy + Math.sin(a) * Rr * 0.88, 7, 0, 7); c.fill();
    }
    c.strokeStyle = '#1b120b'; c.lineWidth = 5;
    [0.27, 0.62, 0.82, 0.94].forEach((f) => { c.beginPath(); c.arc(cx, cy, Rr * f, Math.PI, 0); c.stroke(); });
    for (let i = 1; i < n; i++) {
      const a = Math.PI + (i / n) * Math.PI;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * Rr * 0.27, cy + Math.sin(a) * Rr * 0.27); c.lineTo(cx + Math.cos(a) * Rr * 0.82, cy + Math.sin(a) * Rr * 0.82); c.stroke();
    }
  });
  // 자물쇠 가운데 원판의 새김: 바탕(청동, 선은 어둡게)과 빛(선만 하얗게)
  function engraving(c, w, h, lit) {
    const cx = w / 2, cy = h / 2;
    if (!lit) {
      const g = c.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, w / 2);
      g.addColorStop(0, '#b08a4a'); g.addColorStop(1, '#4a321a');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    } else { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); }
    c.strokeStyle = lit ? '#fff' : 'rgba(30,18,8,0.85)'; c.lineWidth = 4;
    [0.46, 0.4, 0.2].forEach((f) => { c.beginPath(); c.arc(cx, cy, w * f, 0, 7); c.stroke(); });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2, r0 = w * (i % 2 ? 0.41 : 0.38), r1 = w * 0.455;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
    }
    for (let i = 0; i < 8; i++) {   // 나침반 별
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2, r = w * (i % 2 ? 0.27 : 0.36);
      c.beginPath(); c.moveTo(cx + Math.cos(a - 0.22) * w * 0.2, cy + Math.sin(a - 0.22) * w * 0.2);
      c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.lineTo(cx + Math.cos(a + 0.22) * w * 0.2, cy + Math.sin(a + 0.22) * w * 0.2); c.stroke();
    }
  }
  const shelfTex = () => ctex(512, 512, (c, w, h) => {
    c.fillStyle = '#2b170b'; c.fillRect(0, 0, w, h);
    const rows = 5, rh = h / rows, cols = ['#7a2a20', '#2e4a3a', '#8a6a30', '#3a2a4a', '#6a3a1a', '#24384f', '#9a7a4a', '#5a1e1a'];
    for (let r = 0; r < rows; r++) {
      const y1 = (r + 1) * rh - 12;
      for (let x0 = 6; x0 < w - 6;) {
        const bw = 9 + rnd() * 16, bh = rh * (0.58 + rnd() * 0.3);
        c.fillStyle = cols[(rnd() * cols.length) | 0]; c.fillRect(x0, y1 - bh, bw - 1.5, bh);
        c.fillStyle = 'rgba(255,214,140,0.45)'; c.fillRect(x0 + 2, y1 - bh + 7, bw - 5, 2); c.fillRect(x0 + 2, y1 - 12, bw - 5, 2);
        x0 += bw;
      }
      c.fillStyle = '#4d2b14'; c.fillRect(0, y1, w, 12);
    }
  }, true);
  const radial = (stops) => ctex(128, 128, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });

  // ───────── 재질 ─────────
  let M = null;
  function mats() {
    const wt = woodTex(); wt.repeat.set(2, 0.5);
    const st = stoneTex('#3d424e', 4, 3); st.repeat.set(1 / 1.8, 1 / 1.35);
    const sand = stoneTex('#7a6c5c', 3, 2, '#2a241e'); sand.repeat.set(1 / 1.2, 1 / 0.9);
    const fl = stoneTex('#30343c', 3, 3, '#0d0e12'); fl.repeat.set(1 / 2.4, 1 / 2.4);
    const metal = (color, rough) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough, envMap: envTex, envMapIntensity: 1.25 });
    M = {
      wood: new THREE.MeshStandardMaterial({ color: 0xffffff, map: wt, bumpMap: wt, bumpScale: 0.004, roughness: 0.55, metalness: 0.05, envMap: envTex, envMapIntensity: 0.35 }),
      wall: new THREE.MeshStandardMaterial({ color: 0xffffff, map: st, bumpMap: st, bumpScale: 0.02, roughness: 0.92 }),
      sand: new THREE.MeshStandardMaterial({ color: 0xffffff, map: sand, bumpMap: sand, bumpScale: 0.015, roughness: 0.85 }),
      floor: new THREE.MeshStandardMaterial({ color: 0xffffff, map: fl, bumpMap: fl, bumpScale: 0.02, roughness: 0.8, metalness: 0.05, envMap: envTex, envMapIntensity: 0.25 }),
      brass: metal(0xd9a64e, 0.3),
      brassDark: metal(0x8c6630, 0.42),
      iron: new THREE.MeshStandardMaterial({ color: 0x23262d, metalness: 0.7, roughness: 0.45, envMap: envTex }),
      black: new THREE.MeshBasicMaterial({ color: 0x050403 }),
    };
  }
  // 상자 면마다 UV 를 미터 단위로(무늬 크기가 상자 크기에 따라 늘어나지 않게)
  function worldUV(g, w, h, d) {
    const uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let i = 0; i < uv.count; i++) { const [a, b] = dims[Math.floor(i / 4)]; uv.setXY(i, uv.getX(i) * a, uv.getY(i) * b); }
    return g;
  }
  function box(w, h, d, mat, x, y, z, parent) {
    const m = new THREE.Mesh(worldUV(new THREE.BoxGeometry(w, h, d), w, h, d), mat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    (parent || scene).add(m);
    return m;
  }
  function glowSprite(color, size, parent, opacity = 1, fog = false) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog }));
    s.scale.set(size, size, 1); (parent || scene).add(s);
    return s;
  }
  // 아치(바닥 가운데 기준): 폭 w, 직선 높이 h, 위는 반원
  function arch(w, h, p) {
    const r = w / 2;
    p.moveTo(-r, 0); p.lineTo(r, 0); p.lineTo(r, h); p.absarc(0, h, r, 0, Math.PI, false); p.lineTo(-r, 0);
    return p;
  }

  // 금속 반사용 환경(따뜻한 등 두 개 + 차가운 하늘)
  function makeEnv() {
    const es = new THREE.Scene();
    es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), new THREE.MeshBasicMaterial({ color: 0x161924, side: THREE.BackSide })));
    const warm = new THREE.MeshBasicMaterial({ color: 0xffc27a, side: THREE.DoubleSide }), cool = new THREE.MeshBasicMaterial({ color: 0x7d8cba, side: THREE.DoubleSide });
    [[-4, 2, 4, warm, 2.4], [4, 2.5, 3, warm, 2], [0, 6, 1, cool, 4], [0, 1.5, -6, warm, 3], [5, -1, -2, cool, 2]].forEach(([x, y, z, m, s]) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.6), m); p.position.set(x, y, z); p.lookAt(0, 0, 0); es.add(p);
    });
    const pm = new THREE.PMREMGenerator(renderer);
    const rt = pm.fromScene(es, 0.04);
    pm.dispose();
    return rt.texture;
  }

  // ───────── 문(아치형 서재 문) ─────────
  function buildDoor() {
    // 벽(문 구멍이 뚫린 두꺼운 돌벽)
    const ws = new THREE.Shape(); ws.moveTo(-8, 0); ws.lineTo(8, 0); ws.lineTo(8, 8.5); ws.lineTo(-8, 8.5); ws.lineTo(-8, 0);
    ws.holes.push(arch(DW + 0.02, DH + Y0, new THREE.Path()));
    const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(ws, { depth: 0.6, bevelEnabled: false, curveSegments: 40 }), M.wall);
    wall.position.z = -0.6; wall.receiveShadow = true; scene.add(wall);
    // 아치 테(사암, 돋을새김)
    const band = arch(DW + 0.58, DH + Y0, new THREE.Shape()); band.holes.push(arch(DW + 0.02, DH + Y0, new THREE.Path()));
    const surround = new THREE.Mesh(new THREE.ExtrudeGeometry(band, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2, curveSegments: 40 }), M.sand);
    surround.receiveShadow = true; scene.add(surround);
    const band2 = arch(DW + 0.2, DH + Y0, new THREE.Shape()); band2.holes.push(arch(DW + 0.02, DH + Y0, new THREE.Path()));
    const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(band2, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1, curveSegments: 40 }), M.brassDark);
    inner.position.z = 0.12; scene.add(inner);
    // 이맛돌
    const ks = new THREE.Shape(); ks.moveTo(-0.13, 0); ks.lineTo(0.13, 0); ks.lineTo(0.19, 0.46); ks.lineTo(-0.19, 0.46); ks.lineTo(-0.13, 0);
    const keystone = new THREE.Mesh(new THREE.ExtrudeGeometry(ks, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2 }), M.sand);
    keystone.position.set(0, Y0 + DH + R - 0.08, 0.02); keystone.castShadow = true; scene.add(keystone);
    // 기둥(좌우), 받침, 머리
    [-1, 1].forEach((s) => {
      const x = s * 1.5;
      box(0.38, 4.15, 0.22, M.sand, x, 2.08, 0.11);
      box(0.5, 0.34, 0.32, M.sand, x, 0.17, 0.13);
      box(0.48, 0.12, 0.3, M.sand, x, 0.4, 0.13);
      box(0.52, 0.16, 0.34, M.sand, x, 4.12, 0.14);
      for (let i = -1; i <= 1; i++) box(0.035, 3.2, 0.02, M.wall, x + i * 0.1, 2.15, 0.225);
    });
    // 들보와 처마
    box(3.6, 0.36, 0.3, M.sand, 0, 4.38, 0.13);
    box(3.9, 0.12, 0.42, M.sand, 0, 4.62, 0.17);
    box(3.3, 0.045, 0.05, M.brassDark, 0, 4.25, 0.3);
    // 들보 가운데 문장: 돋보기
    const emb = new THREE.Group(); emb.position.set(0, 4.4, 0.3); scene.add(emb);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 40), M.brassDark); disc.rotation.x = Math.PI / 2; emb.add(disc);
    const lens = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.017, 10, 32), M.brass); lens.position.set(-0.025, 0.025, 0.03); emb.add(lens);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.11, 10), M.brass); handle.position.set(0.065, -0.065, 0.03); handle.rotation.z = Math.PI / 4; emb.add(handle);
    // 층계(층계참 + 아래 한 칸)
    const landing = box(3.3, Y0, 1.3, M.floor, 0, Y0 / 2, 0.05); landing.material = M.sand;
    box(3.6, 0.15, 0.36, M.sand, 0, 0.075, 0.88);
    // 바닥
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), M.floor);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 14.4); floor.receiveShadow = true; scene.add(floor);

    // 문짝 두 장(안쪽으로 열린다): 경첩 축 그룹 안에 문짝
    const LW = R - 0.004;
    const panel = (w, h) => {
      const s = new THREE.Shape(); s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.lineTo(-w / 2, -h / 2);
      return new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.022, bevelSegments: 2 });
    };
    const pLow = panel(0.56, 0.78), pHigh = panel(0.56, 1.0);
    function leaf(side) {   // side: -1 왼쪽, +1 오른쪽
      const piv = new THREE.Group(); piv.position.set(side * R, Y0, DZ - 0.04); scene.add(piv);
      const g = new THREE.Group(); g.position.x = -side * LW / 2; piv.add(g);
      box(LW, DH, 0.08, M.wood, 0, DH / 2, 0, g);
      [[pLow, 0.58], [pHigh, 1.78]].forEach(([geo, y]) => {
        const m = new THREE.Mesh(geo, M.wood); m.position.set(0, y, 0.04); m.castShadow = m.receiveShadow = true; g.add(m);
        const hh = geo === pLow ? 0.45 : 0.56;   // 판 둘레 놋쇠 띠(네모)와 모서리 징
        [[0, hh, 0.68, 0.016], [0, -hh, 0.68, 0.016], [0.34, 0, 0.016, hh * 2], [-0.34, 0, 0.016, hh * 2]].forEach(([dx, dy, w, h]) => { box(w, h, 0.01, M.brassDark, dx, y + dy, 0.045, g).castShadow = false; });
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => {
          const st = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 6), M.brass);
          st.position.set(a * 0.34, y + b * hh, 0.05); g.add(st);
        });
      });
      box(LW, 0.04, 0.012, M.brass, 0, 1.18, 0.046, g);   // 가운데 띠
      for (let i = 0; i < 7; i++) { const st = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), M.brass); st.position.set(-LW / 2 + 0.07 + i * ((LW - 0.14) / 6), 1.18, 0.056); g.add(st); }
      // 경첩 쪽 장식 띠쇠
      [0.3, 2.25].forEach((y) => {
        const strap = box(0.36, 0.05, 0.012, M.iron, side * (LW / 2 - 0.18), y, 0.047, g);
        strap.castShadow = false;
        const end = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.012, 16), M.iron); end.rotation.x = Math.PI / 2; end.position.set(side * (LW / 2 - 0.36), y, 0.047); g.add(end);
      });
      // 고리 손잡이
      const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.03, 20), M.brass); boss.rotation.x = Math.PI / 2; boss.position.set(-side * (LW / 2 - 0.42), LOCK.y - Y0 + 0.04, 0.055); g.add(boss);
      const ringPull = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.011, 10, 28), M.brass); ringPull.position.set(-side * (LW / 2 - 0.42), LOCK.y - Y0 - 0.025, 0.07); ringPull.rotation.x = 0.2; g.add(ringPull);
      return { piv, g };
    }
    leafL = leaf(-1); leafR = leaf(1);
    // 가운데 자물쇠(오른 문짝에 달려 왼 문짝 위로 걸친다): 받침판, 도는 바깥 고리, 새김 원판, 열쇠 구멍
    medal = new THREE.Group(); medal.position.set(-R + 0.004 + LW / 2, LOCK.y - Y0, 0.04); leafR.g.add(medal);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.02, 48), M.brassDark); back.rotation.x = Math.PI / 2; back.position.z = 0.01; medal.add(back);
    for (let i = 0; i < 16; i++) {   // 받침판 가장자리 물결
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 6), M.brassDark); const a = (i / 16) * Math.PI * 2;
      b.position.set(Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0.01); b.scale.z = 0.5; medal.add(b);
    }
    ring = new THREE.Group(); ring.position.z = 0.025; medal.add(ring);
    const tor = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.024, 12, 48), M.brass); ring.add(tor);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, n = new THREE.Mesh(new THREE.SphereGeometry(i % 3 ? 0.011 : 0.017, 10, 6), i % 3 ? M.brassDark : M.brass);
      n.position.set(Math.cos(a) * 0.195, Math.sin(a) * 0.195, 0.022); ring.add(n);
    }
    const eBase = ctex(256, 256, (c, w, h) => engraving(c, w, h, false)), eLit = ctex(256, 256, (c, w, h) => engraving(c, w, h, true));
    engrave = new THREE.MeshStandardMaterial({ map: eBase, emissiveMap: eLit, emissive: 0xffb347, emissiveIntensity: 0, metalness: 0.85, roughness: 0.38, envMap: envTex });
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 48), engrave); face.rotation.x = Math.PI / 2; face.rotation.y = Math.PI / 2; face.position.z = 0.035; medal.add(face);
    const kh = new THREE.Shape(); kh.moveTo(-0.012, 0.005); kh.lineTo(-0.02, -0.05); kh.lineTo(0.02, -0.05); kh.lineTo(0.012, 0.005); kh.absarc(0, 0.016, 0.02, -0.95, Math.PI + 0.95, false);
    const hole = new THREE.Mesh(new THREE.ShapeGeometry(kh), M.black); hole.position.set(0, 0.008, 0.0505); medal.add(hole);
    // 채광창(문짝 위 반원 스테인드글라스)과 가로대, 살
    const gt = glassTex(); gt.repeat.set(1, 2); gt.offset.set(0, -1);
    fanMat = new THREE.MeshBasicMaterial({ map: gt, color: 0x888888, fog: true });
    const fan = new THREE.Mesh(new THREE.CircleGeometry(R + 0.01, 48, 0, Math.PI), fanMat); fan.position.set(0, Y0 + DH, DZ - 0.06); scene.add(fan);
    box(DW + 0.04, 0.1, 0.16, M.wood, 0, Y0 + DH + 0.02, DZ - 0.02);
    for (let i = 1; i < 6; i++) {
      const a = (i / 6) * Math.PI, bar2 = box(0.025, R * 0.95, 0.03, M.iron, Math.cos(a) * R * 0.47, Y0 + DH + Math.sin(a) * R * 0.47, DZ - 0.04);
      bar2.rotation.z = a - Math.PI / 2; bar2.castShadow = false;
    }
    // 문틈 빛(아래·가운데·위·양옆)과 문턱 앞에 번진 빛
    const seamMat = new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 0.4, depthWrite: false, fog: false });
    [[0.016, DH, 0, Y0 + DH / 2], [DW, 0.018, 0, Y0 + 0.009], [DW, 0.014, 0, Y0 + DH - 0.007], [0.012, DH, -R + 0.006, Y0 + DH / 2], [0.012, DH, R - 0.006, Y0 + DH / 2]].forEach(([w, h, x, y]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), seamMat); m.position.set(x, y, DZ + 0.004); scene.add(m); seams.push(m);
    });
    slitPool = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.8), new THREE.MeshBasicMaterial({ map: ctex(64, 64, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,190,100,0.9)'); g.addColorStop(1, 'rgba(255,190,100,0)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.3, fog: false }));
    slitPool.rotation.x = -Math.PI / 2; slitPool.position.set(0, Y0 + 0.004, DZ + 0.4); scene.add(slitPool);

    // 등불 둘(기둥 바깥)
    lamps = [-1, 1].map((s, i) => {
      const g = new THREE.Group(); g.position.set(s * 1.98, 2.55, 0.42); scene.add(g);
      box(0.04, 0.04, 0.44, M.iron, 0, 0.22, -0.26, g);
      const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.014, 6, 20, Math.PI), M.iron); scroll.rotation.y = Math.PI / 2; scroll.position.set(0, 0.1, -0.3); g.add(scroll);
      const glassM = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.92 });
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.095, 0.32, 6), glassM));
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; box(0.018, 0.34, 0.018, M.iron, Math.cos(a) * 0.112, 0, Math.sin(a) * 0.112, g).castShadow = false; }
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.16, 0.13, 6), M.iron); roof.position.y = 0.23; g.add(roof);
      const fin = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), M.brass); fin.position.y = 0.31; g.add(fin);
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.04, 0.07, 6), M.iron); bot.position.y = -0.195; g.add(bot);
      const flame = glowSprite(0xffd27a, 0.22, g, 0); flame.position.y = -0.02;
      const halo = glowSprite(0xffa040, 1.6, g, 0);
      const light = new THREE.PointLight(0xffb05a, 0, 7.5, 1.6); light.position.set(0, -0.05, 0.25); g.add(light);
      return { g, glassM, flame, halo, light, dt0: i * 0.28 };   // 켜지는 때: TL.lamp + dt0(시간표가 장면마다 달라 그때그때 더한다)
    });
  }

  // ───────── 문 안(서재 복도) ─────────
  function buildInside() {
    const st = shelfTex(); st.repeat.set(1 / 2.2, 1 / 3.8);
    const shelfM = new THREE.MeshStandardMaterial({ map: st, color: 0xffffff, roughness: 0.8, emissive: 0x3a2410, emissiveMap: st, emissiveIntensity: 0.6 });
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 9), new THREE.MeshStandardMaterial({ color: 0x7a5232, roughness: 0.5, map: M.wood.map }));
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, Y0, -5.1); fl.receiveShadow = true; scene.add(fl);
    [-1, 1].forEach((s) => { const m = box(0.5, 3.8, 8, shelfM, s * 1.55, Y0 + 1.9, -5); m.castShadow = false; });
    const backM = shelfM.clone(); backM.map = st.clone(); backM.map.needsUpdate = true; backM.map.repeat.set(1.55, 1); backM.emissiveMap = backM.map;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.8), backM); back.position.set(0, Y0 + 1.9, -8.6); scene.add(back);
    // 안쪽 샹들리에: 빛 번짐 그림(스프라이트)은 아이폰에서 색 점으로 깨져 보여 쓰지 않는다. 놋쇠 고리 + 전구 알.
    const ch = new THREE.Group(); ch.position.set(0, Y0 + 3.1, -3.4); scene.add(ch);
    const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.022, 8, 40), new THREE.MeshLambertMaterial({ color: 0xc89a48 })); ringM.rotation.x = Math.PI / 2; ch.add(ringM);
    const bulbM = new THREE.MeshBasicMaterial({ color: 0xffe6b0 });
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), bulbM); b.position.set(Math.cos(a) * 0.5, 0.05, Math.sin(a) * 0.5); ch.add(b); }
    inLight = new THREE.PointLight(0xffc27a, 0, 9, 1.4); inLight.position.set(0, 2.6, -2.6); scene.add(inLight);
    inSpot = new THREE.SpotLight(0xffc98a, 0, 16, 0.62, 0.55, 1.2);
    inSpot.position.set(0, Y0 + 2.3, -2.4); inSpot.target.position.set(0, 0, 4); inSpot.castShadow = true;
    inSpot.shadow.mapSize.set(1024, 1024); inSpot.shadow.bias = -0.0008; inSpot.shadow.camera.near = 0.5; inSpot.shadow.camera.far = 14;
    scene.add(inSpot, inSpot.target);
    // 문에서 밖으로 퍼지는 빛기둥(옆면 네 장, 문 쪽이 밝다)
    const near = [[-R, Y0, DZ], [R, Y0, DZ], [R, Y0 + DH, DZ], [-R, Y0 + DH, DZ]];
    const farP = [[-2.3, 0, 4.6], [2.3, 0, 4.6], [1.9, 3.6, 4.6], [-1.9, 3.6, 4.6]];
    const pos = [], al = [];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, q = [near[i], near[j], farP[j], farP[i]], a = [1, 1, 0, 0];
      [[0, 1, 2], [0, 2, 3]].forEach((tri) => tri.forEach((v) => { pos.push(...q[v]); al.push(a[v]); }));
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sg.setAttribute('al', new THREE.Float32BufferAttribute(al, 1));
    shaft = new THREE.Mesh(sg, new THREE.ShaderMaterial({
      uniforms: { uK: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'attribute float al; varying float vA; void main(){ vA = al; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uK; varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0, 0.74, 0.42) * vA * vA * uK * 0.32, 1.0); }',
    }));
    scene.add(shaft);
  }

  // ───────── 로딩바(둥근 막대, 셰이더) ─────────
  const BAR_VS = 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const BAR_FS = `
    uniform float uLen, uH, uFill, uDis, uGlint, uTime, uA, uTwo, uRem, uDis2;
    varying vec2 vP;
    float sdR(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + vec2(r); return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    void main(){
      vec2 p = vP; float hl = uLen * 0.5, hh = uH * 0.5;
      float din = sdR(p, vec2(hl, hh), hh), dout = din - 0.02, aa = 0.004;
      // 두 사람(uTwo): 양 끝에서 가운데로 차고, 흩어질 때도 양 끝에서 가운데(맞댄 손)로 타 들어간다. 아래 x 는 "왼쪽 끝에서 잰 거리"로 바꿔 쓴다
      float px = uTwo > 0.5 ? -hl + (hl - abs(p.x)) : p.x, span = uTwo > 0.5 ? hl : uLen;
      float dx = -hl - 0.05 + (span + 0.1) * uDis;
      if (uTwo > 0.5) dx = uDis2 > 0.0 ? -uRem - 0.02 + (uRem + 0.07) * uDis2 : -hl - 0.05 + (hl - uRem + 0.05) * uDis;   // 발밑 토막은 남는다
      if (uDis > 0.0 && px < dx) discard;
      float burn = uDis > 0.0 ? 1.0 - smoothstep(0.0, 0.09, px - dx) : 0.0;
      vec3 c = vec3(1.0, 0.7, 0.28); float a = exp(-max(dout, 0.0) * 26.0) * (0.1 + 0.45 * uFill) * step(0.0, dout) * 0.7;
      float inRim = smoothstep(aa, -aa, dout);
      vec3 rim = mix(vec3(0.5, 0.33, 0.12), vec3(1.0, 0.88, 0.56), clamp(p.y / uH + 0.6, 0.0, 1.0));
      c = mix(c, rim, inRim); a = mix(a, 1.0, inRim);
      float inT = smoothstep(aa, -aa, din);
      vec3 tr = mix(vec3(0.02, 0.025, 0.04), vec3(0.07, 0.08, 0.11), smoothstep(-hh, hh, p.y)) * (0.6 + 0.4 * smoothstep(0.0, -0.03, din));
      c = mix(c, tr, inT);
      float fx = -hl + span * uFill;
      float inF = inT * smoothstep(fx + 0.004, fx - 0.004, px) * step(0.0005, uFill);
      float vy = p.y / hh;
      vec3 gold = mix(vec3(0.72, 0.4, 0.1), vec3(1.0, 0.8, 0.4), 1.0 - abs(vy) * 0.85);
      gold *= 0.7 + 0.3 * smoothstep(-hl, fx, px);
      gold += vec3(0.07, 0.05, 0.015) * (0.5 + 0.5 * sin((p.x - p.y * 0.9) * 55.0 - uTime * 5.0));
      gold += vec3(1.0, 0.9, 0.7) * exp(-abs(px - fx) * 28.0) * 0.75;
      c = mix(c, gold, inF);
      c += vec3(0.22) * inT * smoothstep(hh * 0.1, hh * 0.5, p.y) * smoothstep(hh * 0.95, hh * 0.55, p.y);
      float gx = -hl - 0.4 + (span + 0.8) * uGlint;
      c += vec3(1.0, 0.95, 0.8) * exp(-pow(px + p.y * 0.6 - gx, 2.0) * 60.0) * step(0.001, uGlint) * step(uGlint, 0.999) * inRim;
      c += vec3(1.0, 0.62, 0.22) * burn * 1.6 * inRim;
      gl_FragColor = vec4(c, a * uA);
    }`;
  function buildBar() {
    barU = { uLen: { value: BAR_L }, uH: { value: BAR_H }, uFill: { value: 0 }, uDis: { value: 0 }, uGlint: { value: 0 }, uTime: { value: 0 }, uA: { value: 1 }, uTwo: { value: 0 }, uRem: { value: REM }, uDis2: { value: 0 } };
    bar = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: barU, vertexShader: BAR_VS, fragmentShader: BAR_FS, transparent: true, depthWrite: false, extensions: { derivatives: true },
    }));
    bar.position.set(0, BAR_Y - BAR_H / 2, BAR_Z + 0.1); bar.renderOrder = 2; scene.add(bar);
    tipLight = new THREE.PointLight(0xffb44d, 0, 2.2, 1.5); scene.add(tipLight);
    tipGlow = glowSprite(0xffc870, 0.5, scene, 0);
    tipLight2 = new THREE.PointLight(0xffb44d, 0, 2.2, 1.5); scene.add(tipLight2);   // 두 사람: 오른쪽 끝에서 차오르는 끝
    tipGlow2 = glowSprite(0xffc870, 0.5, scene, 0);
    // 차오르는 끝에서 튀는 불티
    const n = 36, sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    sg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    sparks = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.05, map: glowTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    sparks.frustumCulled = false; scene.add(sparks);
    // 바가 흩어진 금가루(→ 열쇠)
    const m = 260, pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(m * 3), 3));
    pg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(m * 3), 3));
    parts = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.06, map: glowTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    parts.frustumCulled = false; scene.add(parts);
    for (let i = 0; i < m; i++) partSeed.push({ u: rnd(), v: rnd() - 0.5, sp: 0.6 + rnd() * 0.8, ph: rnd() * 6.28, r: 0.15 + rnd() * 0.35, d: rnd() * 0.12 });
    // 공중 먼지(문 앞)
    const k = 170, mg = new THREE.BufferGeometry(), mp = new Float32Array(k * 3);
    for (let i = 0; i < k; i++) { mp[i * 3] = (rnd() - 0.5) * 5; mp[i * 3 + 1] = rnd() * 3.8; mp[i * 3 + 2] = -0.2 + rnd() * 4.5; }
    mg.setAttribute('position', new THREE.Float32BufferAttribute(mp, 3));
    motes = new THREE.Points(mg, new THREE.PointsMaterial({ size: 0.025, map: glowTex, color: 0xffe6b8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    motes.userData.base = mp.slice(); motes.frustumCulled = false; scene.add(motes);
    // 하이파이브: 손바닥이 닿는 순간 터지는 금빛 불꽃과 번쩍임(난수는 맨 끝에서 뽑아 한 사람 장면의 무늬는 그대로)
    const nb = 46, bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(nb * 3), 3));
    bg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(nb * 3), 3));
    burst = new THREE.Points(bg, new THREE.PointsMaterial({ size: 0.075, map: glowTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    burst.frustumCulled = false; scene.add(burst);
    for (let i = 0; i < nb; i++) {   // 고르게 퍼지는 방향(위쪽으로 조금 더)
      const a = rnd() * Math.PI * 2, e = Math.asin(rnd() * 1.6 - 0.6), sp = 0.7 + rnd() * 1.1;
      burstSeed.push({ x: Math.cos(e) * Math.cos(a) * sp, y: Math.sin(e) * sp, z: Math.cos(e) * Math.sin(a) * sp, life: 0.35 + rnd() * 0.4 });
    }
    hi5Flash = glowSprite(0xfff0c8, 0.6, scene, 0);
  }
  // 첫 장면(A) 구도: 탐정은 화면 높이의 23%(세로 화면)~30%(가로 화면), 바는 화면 폭의 92%~62%, 바(발밑)는 화면 위에서 62%~72% 자리
  // → 제목·부제 밑에 놓이고, 바 길이는 화면 비율에서 나온다. 12-10 사용자: 캐릭터는 살짝 작게, 바는 더 길게, 가로에서 제목과 겹치지 않게
  let LAY = { d: 6, yc: 1 };
  function sizeBar() {
    const a = camera.aspect, w = clamp((a - 0.5) / (1.5 - 0.5), 0, 1);
    camera.fov = lerp(50, 38, w); camera.updateProjectionMatrix();
    const tan = Math.tan((camera.fov * Math.PI) / 360), chF = lerp(0.23, 0.3, w), barF = lerp(0.92, 0.62, w), yb = lerp(0.62, 0.72, w);
    const d = 1.75 / (chF * 2 * tan);
    BAR_L = clamp(barF * 2 * tan * a * d, 2.2, 7);
    LAY = { d, yc: BAR_Y + (2 * yb - 1) * d * tan };   // 카메라는 수평으로 본다: 높이 y 는 화면에서 (y - yc) / (d·tan)
    barU.uLen.value = BAR_L;
    bar.geometry.dispose(); bar.geometry = new THREE.PlaneGeometry(BAR_L + 0.5, BAR_H + 0.5);
  }

  // ───────── 열쇠 ─────────
  function buildKey() {
    key = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: 0xf0c060, metalness: 1, roughness: 0.22, envMap: envTex, envMapIntensity: 1.5, emissive: 0x6a4410, emissiveIntensity: 0.35 });
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.115, 12), gold); sh.rotation.x = Math.PI / 2; sh.position.z = -0.0575; key.add(sh);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 14), gold); col.rotation.x = Math.PI / 2; col.position.z = 0.002; key.add(col);
    box(0.004, 0.03, 0.022, gold, 0, -0.019, -0.1, key).castShadow = false;
    box(0.004, 0.018, 0.012, gold, 0, -0.016, -0.072, key).castShadow = false;
    const bowC = new THREE.Group(); bowC.position.z = 0.04; key.add(bowC);
    const tor = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0065, 8, 24), gold); bowC.add(tor);
    [0, 1, 2].forEach((i) => {   // 세잎 고리
      const a = Math.PI + (i - 1) * 1.35, t2 = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.005, 8, 20), gold);
      t2.position.set(Math.cos(a) * 0.034, Math.sin(a) * 0.034, 0); bowC.add(t2);
    });
    bowC.rotation.set(0, Math.PI / 2, 0);   // 고리 면이 열쇠 날과 같은 세로면, 세 잎은 축 바깥쪽
    key.userData.gold = gold;
    key.scale.setScalar(1.2);
    key.visible = false; scene.add(key);
    keyFlash = glowSprite(0xfff0c0, 0.5, scene, 0);
    // 던진 열쇠의 옅은 금빛 꼬리
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(16 * 3), 3));
    tg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(16 * 3), 3));
    trail = new THREE.Points(tg, new THREE.PointsMaterial({ size: 0.035, map: glowTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    trail.frustumCulled = false; scene.add(trail);
  }

  // ───────── 장면 만들기 ─────────
  function build() {
    const cv = $('intro-canvas');
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04060b);
    scene.fog = new THREE.Fog(0x04060b, 8, 10);
    camera = new THREE.PerspectiveCamera(50, 1, 0.05, 80);
    seed = 11;
    envTex = makeEnv();
    glowTex = radial([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]);
    mats();
    hemi = new THREE.HemisphereLight(0x4a5878, 0x0b0d12, 0.05); scene.add(hemi);
    moon = new THREE.DirectionalLight(0x93a6dc, 0); moon.position.set(-4, 7, 6); scene.add(moon);
    stage = new THREE.SpotLight(0xe6ecff, 1.2, 22, 0.24, 0.85, 1.0);
    stage.target.position.set(0, BAR_Y + 0.8, BAR_Z); scene.add(stage, stage.target);
    buildDoor(); buildInside(); buildBar(); buildKey();
    // 탐정 자리
    hero = new THREE.Group(); body = new THREE.Group(); hero.add(body); scene.add(hero);
    blob = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(0,0,0,0.7)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; scene.add(blob);
    hero2 = new THREE.Group(); body2 = new THREE.Group(); hero2.add(body2); scene.add(hero2);   // 두 사람 장면의 다른 탐정(저장된 탐정은 hero)
    blob2 = blob.clone(); blob2.material = blob.material.clone(); scene.add(blob2); blob2.visible = false;
    window.addEventListener('resize', resize);
    $('screen-intro').addEventListener('pointerdown', pickTap, true);   // 탐정을 누르면 돌려 보기·고르기(건너뛰기보다 먼저 받아 막는다)
    window.addEventListener('pointermove', dragMove);
    window.addEventListener('pointerup', dragEnd); window.addEventListener('pointercancel', () => { drag = null; });

    built = true;
  }

  // 다른 화면(서재·방)의 렌더러가 같은 VRM 재질을 그리면 three r128 이 재질(ShaderMaterial)의 빛 uniform 배열을 그 렌더러 것으로
  // 바꿔 놓아 이 화면 그리기가 깨진다(shadowBias of undefined, 서재 → 처음). 탐정을 붙일 때마다 이 렌더러가 빛 배열을 다시 걸게 한다.
  // (material.needsUpdate 로는 안 된다: 같은 프로그램·같은 빛 상태면 r128 은 빛 배열을 다시 걸지 않고 돌아간다)
  function freshMats(v) {
    if (v && renderer) v.scene.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { renderer.properties.get(m).lightsStateVersion = -1; }); });
    if (renderer && G.Hero3D && G.Hero3D.fresh) G.Hero3D.fresh(renderer);   // 옷을 갈아입힐 때(freshAll) 이 화면도 다시 걸게 등록
  }

  // 탐정: VRM 을 빌려 오거나(없으면 평면 그림)
  function attachHero() {
    if (G.Hero3D && G.Hero3D.ready && G.Hero3D.attach(body)) { freshMats(G.Hero3D.model()); heroReady = true; readyAt = clock; if (sprite) sprite.visible = false; return; }
    if (!sprite) {
      const sex = G.Avatar && G.Avatar.sex ? G.Avatar.sex() : 'm';
      const cv = document.createElement('canvas'); cv.width = 330; cv.height = 660;
      const tex = new THREE.CanvasTexture(cv), img = new Image();
      img.onload = () => { cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); tex.needsUpdate = true; };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(G.Detective.svg(sex));
      sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, alphaTest: 0.05 }));
      const H = 1.75 * 440 / 400; sprite.scale.set(H / 2, H, 1); sprite.center.set(100 / 220, 1 - 424 / 440);
      body.add(sprite);
    }
    sprite.visible = true; heroReady = true; readyAt = clock;
  }

  // ───────── 시각 t 의 탐정 자리·방향 ─────────
  const LAND = new THREE.Vector3(), CTRL = new THREE.Vector3();
  function barX(t) { const x0 = -BAR_L / 2 + 0.12, xe = BAR_L / 2 - 0.3; return clamp(-BAR_L / 2 + BAR_L * fillAt(t) - 0.06, x0, xe); }
  function trap(k, a = 0.2) {   // 가속 → 등속 → 감속
    if (k < a) return (k * k) / (2 * a * (1 - a));
    if (k > 1 - a) return 1 - ((1 - k) * (1 - k)) / (2 * a * (1 - a));
    return (k - a / 2) / (1 - a);
  }
  const stepY = (z) => 0.15 * ss(win(1.12, 0.98, z)) + 0.15 * ss(win(0.76, 0.62, z));
  function bez(u, a, c, b, out) {
    const v = 1 - u;
    out.set(v * v * a.x + 2 * v * u * c.x + u * u * b.x, 0, v * v * a.z + 2 * v * u * c.z + u * u * b.z);
    return out;
  }
  function heroPos(t, out) {
    const xe = BAR_L / 2 - 0.3;
    LAND.set(landX !== null ? landX : xe - 0.38, 0, BAR_Z + 0.62); CTRL.set(LAND.x * 0.55, 0, 1.9);   // 두 사람: 고른 탐정이 내려선 자리에서 문으로
    if (t < TL.hop) return out.set(barX(t), BAR_Y, BAR_Z);
    if (t < TL.land) {
      const k = win(TL.hop, TL.land, t), e = ss(k);
      out.set(lerp(xe, LAND.x, e), lerp(BAR_Y, 0, k * k) + bump(k) * 0.3 * (1 - k * 0.4), lerp(BAR_Z, LAND.z, e));
      return out;
    }
    if (t < TL.walk) return out.copy(LAND);
    if (t < TL.enter) {
      bez(trap(win(TL.walk, TL.arrive, t)), LAND, CTRL, STAND, out); out.y = stepY(out.z);
      return out;
    }
    out.lerpVectors(STAND, INSIDE, trap(win(TL.enter, TL.end + 0.4, t), 0.25)); out.y = Y0;
    return out;
  }
  const _a = new THREE.Vector3(), _b = new THREE.Vector3();
  const wrapNeg = (a) => (a > 0.5 ? a - Math.PI * 2 : a);
  function heroYaw(t) {
    if (landX !== null && t < TL.walk + 0.1) {   // 두 사람: 고른 뒤 던지는 쪽으로 살짝 돌아 받고 → 문 쪽으로 돈다(가까운 쪽으로)
      const ck = G.Avatar.sex(), cy = -sideOf(ck) * 0.45;
      if (t < TL.catch + 0.6) return lerp(pairYaw(ck, t) + spinOf(ck, t), cy, ss(win(TL.pick + 0.2, TL.pick + 0.7, t)));
      heroPos(TL.walk + 0.05, _a); heroPos(TL.walk + 0.11, _b);
      let wd = Math.atan2(_b.x - _a.x, _b.z - _a.z);
      while (wd - cy > Math.PI) wd -= Math.PI * 2;
      while (wd - cy < -Math.PI) wd += Math.PI * 2;
      return lerp(cy, wd, ss(win(TL.walk - 0.55, TL.walk + 0.05, t)));   // 다른 탐정이 인사하고 사라지는 동안은 그쪽을 보고 서 있다가 문 쪽으로
    }
    if (t < TL.turn) return Math.PI / 2;
    if (t < TL.walk - 0.45) return lerp(Math.PI / 2, 0, ss(win(TL.turn, TL.turn + 0.35, t)));
    // 걷는 방향(바로 다음 순간 쪽)
    const tt = clamp(t, TL.walk + 0.05, TL.arrive - 0.05);
    heroPos(tt - 0.03, _a); heroPos(tt + 0.03, _b);
    const walkDir = wrapNeg(Math.atan2(_b.x - _a.x, _b.z - _a.z));
    if (t < TL.walk + 0.1) return lerp(0, walkDir, ss(win(TL.walk - 0.45, TL.walk + 0.1, t)));
    if (t < TL.enter) {
      heroPos(t - 0.03, _a); heroPos(t + 0.03, _b);
      const d = _a.distanceTo(_b) > 1e-4 ? wrapNeg(Math.atan2(_b.x - _a.x, _b.z - _a.z)) : walkDir;
      return lerp(d, -Math.PI, ss(win(TL.arrive - 0.35, TL.arrive + 0.15, t)));
    }
    return wrapNeg(Math.atan2(INSIDE.x - STAND.x, INSIDE.z - STAND.z));
  }

  // ───────── 팔·고개(뼈를 원하는 방향으로) ─────────
  const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _w = new THREE.Vector3(), _rest = new THREE.Vector3();
  function aim(b, child, dirWorld, w) {
    if (!b || w <= 0) return;
    b.parent.getWorldQuaternion(_q).invert();
    _v.copy(dirWorld).applyQuaternion(_q).normalize();
    _rest.copy(child ? child.position : _v).normalize();
    if (!child) _rest.set(0, 0, -1);
    _q2.setFromUnitVectors(_rest, _v);
    b.quaternion.slerp(_q2, w);
    b.updateMatrixWorld(true);
  }
  // 두 마디 팔: 손목이 W 에 닿도록 팔꿈치 자리를 구해(pole 쪽으로 굽힌다) 위팔·아래팔을 돌린다
  const _bow = new THREE.Vector3(), _S = new THREE.Vector3(), _E = new THREE.Vector3(), _D = new THREE.Vector3(), _P = new THREE.Vector3(), _v2 = new THREE.Vector3();
  function ikArm(uA, lA, hand, W, pole, w) {
    uA.getWorldPosition(_S);
    const a = lA.position.length(), b = hand.position.length();
    _D.copy(W).sub(_S); let d = _D.length(); _D.normalize();
    d = clamp(d, Math.abs(a - b) + 1e-3, (a + b) * 0.995);
    const ca = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
    _P.copy(pole).addScaledVector(_D, -pole.dot(_D)).normalize();
    _E.copy(_S).addScaledVector(_D, a * ca).addScaledVector(_P, a * sa);
    const Wx = _v2.copy(_S).addScaledVector(_D, d);
    _E.sub(_S); aim(uA, lA, _E, w);
    lA.getWorldPosition(_E);
    aim(lA, hand, Wx.sub(_E), w);
  }
  const hb = (n) => G.Hero3D.bone(n);
  const heroSpace = (x, y, z) => _w.set(x, y, z).applyQuaternion(hero.quaternion);   // 탐정 기준(앞 +z, 오른쪽 -x) → 월드

  // 뼈의 월드 회전을 q 로(무게 w). 손은 X = 손가락 방향, Z = 엄지 반대쪽(엄지 쪽이 -Z)으로 맞춘다.
  const _m4 = new THREE.Matrix4(), _ax = new THREE.Vector3(), _ay = new THREE.Vector3(), _az = new THREE.Vector3(), _hq = new THREE.Quaternion();
  function worldQuat(b, q, w) {
    b.parent.getWorldQuaternion(_q).invert().multiply(q);
    b.quaternion.slerp(_q, w);
    b.updateMatrixWorld(true);
  }
  function orientHand(b, X, Z, w) {
    _ax.copy(X).normalize(); _ay.copy(Z).cross(_ax).normalize(); _az.copy(_ax).cross(_ay);
    worldQuat(b, _hq.setFromRotationMatrix(_m4.makeBasis(_ax, _ay, _az)), w);
  }
  // 열쇠는 주먹 안: 고리를 손가락으로 감싸 쥐고 날은 엄지 쪽(-z)으로 나온다
  const KEY_S = 1.2, GRIP_P = new THREE.Vector3(0.06, -0.035, -0.03), GRIP_Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2));
  const Z_AXIS = new THREE.Vector3(0, 0, 1), _S2 = new THREE.Vector3();
  const _gi = GRIP_Q.clone().invert(), _kp = new THREE.Vector3(), _kq = new THREE.Quaternion(), _ks = new THREE.Vector3(), _hp = new THREE.Vector3(), _hq3 = new THREE.Quaternion();
  // 꽂고 돌릴 때는 엄지와 굽힌 검지 옆면으로 고리를 집는다(날은 손가락 쪽 +x 로, 고리 면은 손 x-y 면)
  const PINCH_P = new THREE.Vector3(0.118, -0.005, -0.045), PINCH_Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0));
  const gripP = new THREE.Vector3(), gripQ = new THREE.Quaternion(), _gq = new THREE.Quaternion();
  function setGrip(k) { gripP.lerpVectors(GRIP_P, PINCH_P, k); gripQ.copy(GRIP_Q).slerp(PINCH_Q, k); }
  function handFromKey(Pk, Qk) { _hq3.copy(Qk).multiply(_gq.copy(gripQ).invert()); _hp.copy(gripP).applyQuaternion(_hq3).negate().add(Pk); }
  // 손가락·엄지: 주먹 ↔ 집기 ↔ 편 손(문 밀기)
  const TH_FIST = [[0.45, -0.7, -0.55], [0.35, -0.35, 0.87], [0, -0.15, 1]], TH_PINCH = [[0.55, -0.25, -0.8], [0.85, -0.05, -0.5], [0.95, 0.05, -0.3]];
  const TH_FLAT = [[0.6, -0.1, -0.8], [0.8, 0, -0.6], [0.9, 0, -0.45]];
  const mixTh = (A, B, k) => A.map((a, i) => a.map((v, j) => lerp(v, B[i][j], k)));
// One IK target travels around the brim to the crown. Head coordinates: +X right, -Z forward.
  const hatW = new THREE.Vector3(), hatPole = new THREE.Vector3(), hatRest = new THREE.Vector3();
  const hatFore = new THREE.Vector3(), hatDir = new THREE.Vector3(), hatAcross = new THREE.Vector3();
  function steadyHat(head, upper, lower, wrist, fem, hold, slide, flex) {
    head.getWorldQuaternion(_hw); head.getWorldPosition(_b);
    const arc = 4 * slide * (1 - slide);
    const sweep = 4 * hold * (1 - hold);
    const height = fem ? 0.258 : 0.277;
    hatW.set(lerp(0.155, 0.132, slide) + 0.049 * arc,
      lerp(fem ? 0.103 : 0.113, height - 0.037, slide) + 0.018 * arc,
      lerp(fem ? -0.130 : -0.151, -0.025, slide) - 0.025 * arc);
    hatW.applyQuaternion(_hw).add(_b);
    // Raise and lower to the outside of the cheek, away from the brim and the chest.
    wrist.getWorldPosition(hatRest);
    hatW.lerp(hatRest, 1 - hold).addScaledVector(heroSpace(0, 0, 1), 0.256 * sweep)
      .addScaledVector(heroSpace(-1, 0, 0), (0.053 + 0.065 * slide) * sweep);
    hatPole.set(1, -0.44 + 0.27 * slide, -0.13 + 0.15 * slide - 0.09 * flex)
      .applyQuaternion(_hw).addScaledVector(heroSpace(0, -1, 0), sweep);
    ikArm(upper, lower, wrist, hatW, hatPole, ss(win(0, 0.12, hold)));
    // Ease the fingertips over the edge; do not force the palm perpendicular to the forearm.
    wrist.getWorldPosition(hatFore); lower.getWorldPosition(hatRest);
    hatFore.sub(hatRest).normalize();
    hatDir.set(-0.78, lerp(0.59, 0.48, slide), lerp(-0.18, -0.12, slide)).normalize().applyQuaternion(_hw);
    const limit = 0.58;   // 손등 방향과 팔뚝 사이 약 33도
    const dot = hatFore.dot(hatDir);
    if (dot < Math.cos(limit)) {
      hatDir.addScaledVector(hatFore, -dot).normalize().multiplyScalar(Math.sin(limit))
        .addScaledVector(hatFore, Math.cos(limit));
    }
    hatAcross.set(-0.14, -0.08, -1).applyQuaternion(_hw);
    orientHand(wrist, hatDir, hatAcross, hold);
  }

  const _x2 = new THREE.Vector3(), _z2 = new THREE.Vector3(), _hw = new THREE.Quaternion(), _F = new THREE.Vector3(), _U = new THREE.Vector3(), _L = new THREE.Vector3();

  function poseHero(t, dt) {
    const vrm = G.Hero3D && G.Hero3D.ready && G.Hero3D.owner() === body, boot = mode === 'boot' && !pair;   // boot: 한 사람 장면의 바 위 몸짓(두 사람 장면은 posePair)
    // 걷기 세기: 앞뒤 순간의 속도
    heroPos(t - 0.06, _a); heroPos(t + 0.06, _b);
    const sp = Math.hypot(_b.x - _a.x, _b.z - _a.z) / 0.12;
    const hop = t > TL.hop - 0.2 && t < TL.land + 0.25;
    amp += ((hop ? 0 : clamp(sp / 0.45, 0, 1)) - amp) * Math.min(1, dt * 7);
    _a.copy(hero.position);   // = heroPos(t)
    const moved = Math.hypot(_a.x - prevP.x, _a.z - prevP.z);
    const doorWalk = t >= TL.walk && t < TL.arrive;
    if (doorWalk) {   // 착지한 곳에서 문까지는 성큼성큼 딱 세 걸음(구두 소리 세 번)
      if (doorW0 === null) doorW0 = Math.ceil(walkT / Math.PI) * Math.PI;
      walkT = doorW0 + trap(win(TL.walk, TL.arrive, t)) * 3 * Math.PI;
    } else if (moved < 0.5) walkT += moved * (t < TL.hop ? 10.5 : t >= TL.enter ? 5.0 : 7.5);   // 바 위에서는 종종걸음, 문 안으로는 차분하게 한 걸음 60cm 남짓
    if (t < TL.walk) doorW0 = null;
    prevP.copy(_a);
    // 뛰기 전 웅크림, 착지: 무릎을 가볍게 굽혀 받고(0.12초) 천천히 일어선다(0.6초). 두 사람 장면과 같은 깊이(BEND_MAX):
    // 깊게 앉으면 무릎·종아리가 코트·치마를 뚫고 나온다(12-10)
    const crouch = boot ? bump(win(TL.hop - 0.3, TL.hop + 0.04, t)) * BEND_MAX : 0;
    const squat = !boot || t < TL.land ? 0 : (t < TL.land + 0.12 ? ss((t - TL.land) / 0.12) : 1 - ss(win(TL.land + 0.12, TL.land + 0.72, t))) * BEND_MAX;
    const bend = Math.max(crouch, squat);
    body.position.y = (1 - Math.abs(Math.sin(walkT))) * 0.025 * amp - bend * 0.24; body.position.z = 0;
    // 바 끝에서: 모자 챙을 잡아 살짝 내리고, 화면 쪽을 흘깃 보며 입꼬리를 올린다 → 그 손으로 모자 정수리를 누르고 뛴다
    const g0 = TL.tip;
    const hatHold = boot ? ss(win(g0 - 0.10, g0 + 0.38, t)) * (1 - ss(win(TL.land + 0.19, TL.land + 0.80, t))) : 0;
    const slide = ss(win(g0 + 1.23, g0 + 1.94, t));
    const grab = hatHold * (1 - slide);
    const pull = boot ? ss(win(g0 + 0.3, g0 + 0.62, t)) * (1 - ss(win(g0 + 1.5, g0 + 1.85, t))) : 0;
    const glance = boot ? ss(win(g0 + 0.28, g0 + 0.66, t)) * (1 - ss(win(g0 + 1.6, g0 + 2.0, t))) : 0;
    const smirk = boot ? ss(win(g0 + 0.55, g0 + 0.85, t)) * (1 - ss(win(g0 + 1.55, g0 + 1.85, t))) : 0;
    const press = hatHold * slide;
    if (!vrm) { if (sprite) sprite.material.rotation = Math.sin(walkT) * 0.04 * amp; return; }
    const fem = G.Hero3D.kind === 'f';
    const ps = pair && pair.chosen ? 0.55 * ss(win(TL.catch + 0.05, TL.catch + 0.3, t)) * (1 - ss(win(TL.catch + 0.8, TL.catch + 1.1, t))) : 0;   // 두 사람: 받고 나서 씨익
    G.Hero3D.face(smirkFace(G.Hero3D.kind, Math.max(smirk, ps)));
    G.Hero3D.look(glance > 0.35 || ps > 0.2 ? camera : null);
    const inside = t >= TL.enter;   // 문을 연 뒤: 평범하고 조신한 걸음(팔 흔들림·보폭을 줄여 차분하게, 12-10)
    G.Hero3D.pose(dt, walkT, inside ? amp * 0.75 : amp, clock, doorWalk ? 1.6 : inside ? 1.1 : 1);
    capLegs(hb);
    const tuck = boot ? bump(win(TL.hop, TL.land, t)) * TUCK_MAX : 0;
    if (bend > 0 || tuck > 0) {   // 무릎을 굽히면 엉덩이가 내려가고(위 body.y) 몸은 앞으로 숙여 균형을 잡는다
      const k = Math.max(bend, tuck);
      ['leftUpperLeg', 'rightUpperLeg'].forEach((n) => { hb(n).rotation.x += 0.78 * k; });
      ['leftLowerLeg', 'rightLowerLeg'].forEach((n) => { hb(n).rotation.x -= 1.5 * k; });
      ['leftFoot', 'rightFoot'].forEach((n) => { hb(n).rotation.x += 0.7 * k; });
      hb('spine').rotation.x -= 0.28 * bend; hb('chest').rotation.x -= 0.1 * bend;
      hb('leftUpperArm').rotation.x += 0.35 * bend; hb('leftUpperArm').rotation.z -= 0.25 * tuck;
    }
    hero.updateMatrixWorld(true);
    const head = hb('head'), uA = hb('rightUpperArm'), lA = hb('rightLowerArm'), hand = hb('rightHand');
    // 손가락: 열쇠를 쥐는 동안 주먹, 챙을 잡을 땐 반쯤
    // 열쇠를 놓는 때: 자물쇠에서 다 돌린 뒤(TL.twist + 0.3). 그 전까지는 꽂는 동안에도 돌리는 동안에도 고리를 집고 있다
    const letGo = ss(win(TL.twist + 0.3, TL.twist + 0.45, t));
    const hold = ss(win(TL.key - 0.05, TL.key + 0.25, t)) * (1 - letGo);
    const pinchG = ss(win(TL.reach - 0.05, TL.reach + 0.35, t)), pinch = pinchG * (1 - letGo);
    setGrip(pinchG);
    if (hatHold > 0) {
      G.Hero3D.hand('r', lerp(0.35, lerp(0.33, 0.145, slide), hatHold), lerp(0.5, 0.46, hatHold), { thumb: mixTh(TH_FIST, TH_FLAT, press) });
    } else {
      const fk = lerp(0.35, 1, hold), per = [lerp(fk, 0.72, pinch), lerp(fk, 0.95, pinch), lerp(fk, 1.0, pinch), lerp(fk, 1.05, pinch)];
      G.Hero3D.hand('r', fk, lerp(0.5, 0.9, hold), pinch > 0 ? { per, thumb: mixTh(TH_FIST, TH_PINCH, pinch) } : undefined);
    }
    const opn = letGo * (1 - ss(win(TL.twist + 0.75, TL.twist + 1.05, t)));   // 다 돌리고 놓을 때: 손가락을 활짝 폈다가 천천히 푼다
    if (opn > 0 && grab === 0 && press === 0) G.Hero3D.hand('r', lerp(0.35, 0.05, opn), lerp(0.5, 0.15, opn), { thumb: mixTh(TH_FIST, TH_FLAT, opn) });
    hero.updateMatrixWorld(true);
    if (pair && pair.chosen) pairPostArms(t);   // 두 사람 장면: 고른 뒤 함께 쥐던 열쇠를 혼자 쥔다
    // 고개: 흘깃(카메라 쪽), 챙을 내리며 살짝 숙인다
    if (glance > 0) aim(head, null, _v.copy(camera.position).sub(head.getWorldPosition(_b)), glance * 0.72);
    if (pull > 0) { head.rotateX(-0.14 * pull); head.updateMatrixWorld(true); }
    if (fem && smirk > 0) { head.rotateX(0.1 * smirk); head.rotateZ(0.06 * smirk); head.updateMatrixWorld(true); }   // 여자 탐정: 턱을 살짝 들고 고개를 갸웃(도도하게)
    if (hatHold > 0) steadyHat(head,uA,lA,hand,fem,hatHold,slide,bend+tuck);
    // 열쇠를 들어 본다(날이 위로)
    const look = ss(win(TL.lookIn - 0.15, TL.lookIn + 0.3, t)) * (1 - ss(win(TL.lookEnd - 0.4, TL.lookEnd, t)));
    if (look > 0) {
      const W = _b.copy(hero.position).add(heroSpace(-0.1, 1.18, 0.3)), pole = _a.copy(heroSpace(-0.7, -1, -0.3));
      ikArm(uA, lA, hand, W, pole, look);
      _x2.copy(heroSpace(0.75, 0.1, 0.6)); _z2.set(0, -1, 0);
      orientHand(hand, _x2, _z2, look);
      aim(head, null, _v.copy(key.getWorldPosition(_b)).sub(head.getWorldPosition(_a)), look * 0.8);
    }
    // 자물쇠: 쥔 열쇠를 구멍 앞에 맞추고(손이 열쇠를 따라간다) → 고리를 집은 채 밀어 넣고 → 손목째 함께 돌린다(딸칵)
    // → 다 돌린 뒤에야 손가락을 펴며 손을 살짝 물린다(그 전에는 열쇠가 혼자 자물쇠에 있는 일이 없게)
    const reach = ss(win(TL.reach, TL.reach + 0.45, t)) * (1 - ss(win(TL.twist + 0.55, TL.twist + 0.95, t)));
    if (reach > 0) {
      const tw = io(win(TL.twist, TL.twist + 0.2, t)), back = ss(win(TL.twist + 0.3, TL.twist + 0.55, t));
      _kp.copy(LOCK).add(_w.set(0, 0, lerp(0.15, 0.03, ss(win(TL.insert, TL.insert + 0.25, t))))); _kq.setFromAxisAngle(Z_AXIS, -tw * Math.PI / 2);   // placeKey 의 열쇠 돌림과 같다
      handFromKey(_kp, _kq);
      _hp.add(_w.set(0, -0.01 * back, 0.07 * back));   // 놓을 때: 문에서 손을 살짝 떼어 물린다
      // 팔이 모자라면(키 큰 탐정은 어깨가 높다) 상체를 조금 숙여 손이 열쇠 고리에서 떨어지지 않게
      const arm = (lA.position.length() + hand.position.length()) * 0.985;
      let gap = uA.getWorldPosition(_S2).distanceTo(_hp) - arm;
      if (gap > 0) {
        const lean = Math.min(0.3, gap / 0.3 + 0.02) * reach;
        hb('spine').rotation.x -= lean * 0.6; hb('chest').rotation.x -= lean * 0.4;
        hero.updateMatrixWorld(true);
        gap = uA.getWorldPosition(_S2).distanceTo(_hp) - arm;
      }
      if (gap > 0) { body.position.z += Math.min(0.08, gap * 1.5) * reach; hero.updateMatrixWorld(true); }   // 그래도 모자라면 몸을 몇 cm 문 쪽으로
      ikArm(uA, lA, hand, _hp, _a.copy(heroSpace(-0.8, -1, 0)), reach);
      worldQuat(hand, _hq3, reach);
      aim(head, null, _v.copy(LOCK).sub(head.getWorldPosition(_a)), reach * 0.5);
    }
  }

  // 열쇠가 어디 붙는가: 0 없음, 1 손(주먹 안), 3 자물쇠(문짝과 함께 열린다)
  function placeKey(t) {
    if (pair && pair.keyHost !== 'main' && t < TL.insert && pairKey(t)) return;   // 두 사람이 함께 쥐는 동안(또는 옮겨 쥐는 중)
    const stage = t < TL.key ? 0 : t < TL.insert ? 1 : 3;
    const hand = heroReady && G.Hero3D.ready && G.Hero3D.owner() === body ? hb('rightHand') : null;
    if (stage !== keyStage) {
      keyStage = stage;
      if (stage === 1) {
        if (hand) hand.add(key);
        else { body.add(key); key.position.set(-0.24, 0.98, 0.16); key.rotation.set(-Math.PI / 2, 0, 0); }
      } else if (stage === 3) medal.attach(key);
      else scene.add(key);
    }
    key.visible = stage > 0;
    key.userData.gold.emissiveIntensity = 0.35 + 1.4 * Math.exp(-Math.max(0, t - TL.key) * 3) + (stage === 3 ? 0.25 : 0);
    if (stage === 1) {
      key.scale.setScalar(KEY_S * Math.max(0.01, out3(win(TL.key, TL.key + 0.35, t))));   // 금가루가 모여 생겨난다
      if (hand) { setGrip(ss(win(TL.reach - 0.05, TL.reach + 0.35, t))); key.position.copy(gripP); key.quaternion.copy(gripQ); }
    }
    if (stage === 3) {   // 자물쇠 안: 밀어 넣고 → 돌린다
      const ins = ss(win(TL.insert, TL.insert + 0.25, t)), tw = io(win(TL.twist, TL.twist + 0.2, t));   // 손을 떼면 저절로 딸칵
      key.position.set(LOCK.x - 0.004, 0, LOCK.z - DZ + lerp(0.15, 0.03, ins));
      key.rotation.set(0, 0, -tw * Math.PI / 2);
      key.scale.setScalar(KEY_S);
    }
  }

  // ───────── 두 탐정(앱을 켤 때, 둘 다 불러왔으면) ─────────
  // 남자 탐정(m)은 바 왼쪽 끝, 여자 탐정(f)은 오른쪽 끝에서 각자 차오르는 끝을 따라 가운데로 걸어와 마주 보고 하이파이브(남 오른손·여 왼손)
  // → 맞댄 손에서 열쇠가 생겨 남자 오른 주먹(고리 쪽)과 여자 왼손(날 끝을 집는다)이 함께 쥔다 → 몸을 카메라 쪽으로 열고 씨익
  // → 함께 뛰어내려 나란히 선 채 고르기를 기다린다(누를 때까지. 저절로 고르지 않는다).
  // 저장된 탐정은 hero(body), 다른 탐정은 hero2(body2). 서는 자리는 종류로 정한다(남 왼쪽, 여 오른쪽). 다른 쪽을 고르면 두 모델이 그룹을 바꾼다.
  // 고르면 다른 탐정이 열쇠를 넘겨받아 두 걸음 물러나 밑으로 던지고, 고른 탐정이 한 손으로 낚아채 검지에 한 바퀴 돌려 쥔다
  // → 다른 탐정은 모자 챙 인사를 하며 어둠 속으로 물러나 빠지고, 고른 탐정은 열쇠를 어깨 앞에 든 채 문으로(heroPos·poseHero·placeKey).
  // 다리: 코트·치마를 뚫지 않게 무릎은 pose() 의 걷기 한도(위다리 앞 0.42, 무릎 -0.55) 안에서만 굽힌다(뛰기 전 웅크림·착지는 가볍게).
  // 위다리 앞쪽 흔들림 상한: 0.3 rad 까지는 그대로, 그 위는 부드럽게 눌러 0.42(pose() 걷기 한도)를 넘지 않는다 → 코트·치마 밖으로 무릎이 나오지 않게
  const LEG_FWD = 0.42, LEG_SOFT = 0.3;
  function capLegs(B) {
    ['leftUpperLeg', 'rightUpperLeg'].forEach((n) => {
      const b = B(n); if (!b) return;
      const x = b.rotation.x;
      if (x > LEG_SOFT) b.rotation.x = LEG_SOFT + (LEG_FWD - LEG_SOFT) * Math.tanh((x - LEG_SOFT) / (LEG_FWD - LEG_SOFT));
    });
  }
  const MEET = 0.3, LAND_Z = BAR_Z + 0.62, VEE = 0.7, HI5_H = 1.52, HOLD_H = 1.0, HOLD_Z = 0.25, BEND_MAX = 0.3, TUCK_MAX = 0.3;
  let pair = null, pairToken = 0, pairSeq = 0, pairWait = 0, landX = null, blink2 = 0, blinkT2 = 1.3;
  // 탐정별 씨익(바 위에서 카메라를 흘깃 볼 때): 남자는 예전 그대로, 여자는 입을 다문 반쪽 미소에 눈을 가늘게, 눈썹을 살짝 내린 도도한 얼굴
  const SMIRK = {
    m: (s) => ({ fun: s * 0.62, blink_l: s * 0.12 }),
    f: (s) => ({ fun: s * 0.5, angry: s * 0.45, blink_l: s * 0.5, blink_r: s * 0.26 }),   // angry 는 눈썹을 내리지만 입꼬리를 눌러 0.6 넘으면 웃음이 사라진다(12-10 맞춤)
  };
  const FACE0 = { fun: 0, joy: 0, angry: 0, blink_l: 0, blink_r: 0 };
  const smirkFace = (k, s) => Object.assign({}, FACE0, (SMIRK[k] || SMIRK.m)(s));
  const sideOf = (k) => (k === 'm' ? -1 : 1);
  const otherOf = (k) => (k === 'm' ? 'f' : 'm');
  const boneOf = (k, n) => { const v = G.Hero3D.modelOf(k); return v ? v.humanoid.getBoneNode(n) : null; };
  const grpOf = (k) => (pair && k === pair.mainK ? hero : hero2);
  const PAIR_Q = new THREE.Quaternion();   // 함께 쥘 때 주먹 속 열쇠: 고리 면이 손등과 같은 쪽(카메라에서 고리가 보이게), 날은 엄지 쪽
  function setTL(src) { Object.keys(TL).forEach((k) => { delete TL[k]; }); Object.assign(TL, src); }

  // 바 위(차오르는 끝을 따라) → 뛰어내려 나란히
  function pairPos(k, t, out) {
    const s = sideOf(k), hl = BAR_L / 2;
    if (t < TL.hop) {
      const f = fillAt(t), front = s < 0 ? -hl + hl * f : hl - hl * f;
      return out.set(s < 0 ? clamp(front - 0.06, -hl + 0.12, -MEET) : clamp(front + 0.06, MEET, hl - 0.12), BAR_Y, BAR_Z);
    }
    const k2 = win(TL.hop, TL.land, t);
    return out.set(s * MEET, lerp(BAR_Y, 0, k2 * k2) + bump(k2) * 0.22 * (1 - k2 * 0.4), lerp(BAR_Z, LAND_Z, ss(k2)));
  }
  // 서로 마주 보다가(하이파이브) 열쇠가 생기면 몸을 카메라 쪽으로 조금 연다(V 자)
  function pairYaw(k, t) {
    const s = sideOf(k);
    return -s * Math.PI / 2 + s * VEE * ss(win(TL.vee, TL.vee + 0.45, t));
  }

  // 돌려 본 각도(고르기 전 끌어서). 고르면 0.5초 동안 가까운 쪽으로 되돌아온다
  function spinOf(k, t) {
    if (!pair) return 0;
    if (!pair.chosen) return pair.spin[k];
    return pair.spin0[k] * (1 - ss(win(pair.chosenAt, pair.chosenAt + 0.5, t)));
  }
  function setupPair() {
    const mainK = G.Avatar.sex(), otherK = otherOf(mainK), v = G.Hero3D.modelOf(otherK);
    if (!v) return;
    freshMats(v);
    if (v.scene.parent) v.scene.parent.remove(v.scene);
    body2.add(v.scene); body2.position.set(0, 0, 0);
    setTL(TL_PAIR); barU.uTwo.value = 1;
    const st = () => ({ walkT: 0, amp: 0, prev: new THREE.Vector3(), ph: 0 });
    pair = { mainK, otherK, chosen: null, s: { m: st(), f: st() }, keyHost: 'mR', spin: { m: 0, f: 0 }, spin0: { m: 0, f: 0 }, chosenAt: 0, seen: !!((G.Save?.data?.introSeen || G.Avatar?.saved())),
      holdWm: new THREE.Vector3(), holdQm: new THREE.Quaternion(), holdWf: new THREE.Vector3(), holdQf: new THREE.Quaternion(), gone: false,
      passW: new THREE.Vector3(), passQ: new THREE.Quaternion() };
    ['m', 'f'].forEach((k) => pairPos(k, 0, pair.s[k].prev));
    const mh = boneOf('m', 'rightHand');   // 열쇠는 남자 오른 주먹에서 생긴다
    if (mh) { mh.add(key); key.position.copy(GRIP_P); key.quaternion.copy(PAIR_Q); }
    key.visible = false; keyStage = -1;
    pairWait = 0;
  }
  function dropOther() {   // 다른 탐정을 장면에서 뺀다(표정·눈길은 되돌려 둔다)
    if (!pair || pair.gone) return;
    pair.gone = true; blob2.visible = false;
    const k = pair.chosen ? otherOf(pair.chosen) : pair.otherK, v = G.Hero3D.modelOf(k);
    if (v) {
      G.Hero3D.withModel(k, () => { G.Hero3D.face(FACE0); G.Hero3D.look(null); });
      if (v.scene.parent === body2) body2.remove(v.scene);
    }
  }
  function clearPair() {
    if (pair) {
      dropOther();
      if (key && pair.keyHost !== 'main') { scene.add(key); key.visible = false; }   // 함께 쥐던·날아가던·돌리던 열쇠는 거둔다
    }
    pair = null; landX = null; pairToken = 0;
    if (barU) barU.uTwo.value = 0;
    setTL(TL_SOLO);
  }
  // 고르기: k 가 함께 간다
  function choosePair(k, quiet) {
    if (!pair || pair.chosen) return;
    const t = T;
    pairHold(t, pair.holdWm, pair.holdQm, pair.holdWf, pair.holdQf);   // 고른 순간 함께 쥔 손 자리(그 뒤 놓거나 옮겨 쥘 때 여기서 시작)
    if (k !== pair.mainK && G.Hero3D.modelOf(k)) {   // 다른 쪽을 골랐다: 고른 탐정이 hero(body)로
      const pm = hero.position.clone(), rm = hero.rotation.y, y1 = body.position.y, y2 = body2.position.y;
      G.Avatar.save(k);
      G.Hero3D.attach(body);
      body2.add(G.Hero3D.modelOf(pair.mainK).scene);
      hero.position.copy(hero2.position); hero.rotation.y = hero2.rotation.y; hero2.position.copy(pm); hero2.rotation.y = rm;
      body.position.y = y2; body2.position.y = y1;
      pair.otherK = pair.mainK; pair.mainK = k;
    } else G.Avatar.save(k);
    pair.chosen = k;
    const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));   // 돌려 본 각도는 가까운 쪽으로 풀어 되돌린다
    pair.spin0 = { m: wrap(pair.spin.m), f: wrap(pair.spin.f) }; pair.chosenAt = T;
    landX = sideOf(k) * MEET;
    walkT = pair.s[k].walkT; amp = 0; prevP.copy(hero.position); doorW0 = null;
    pair.keyHost = 'mR';   // 12-10: 열쇠는 처음부터 남자 오른 주먹에(여자를 고르면 남자가 던져 주고, 남자를 고르면 혼자 하늘로 던져 받는다)
    if (!quiet && G.FX) G.FX.tick();
  }
  // 함께 쥔 손 자리(시각 t): 남자 오른손(주먹 속 열쇠 고리) 손목 Wm·회전 Qm, 여자 왼손(날 끝을 집는다) 손목 Wf·회전 Qf
  const _hc = new THREE.Vector3(), _ko = new THREE.Vector3(), _f1 = new THREE.Vector3(), _f2 = new THREE.Vector3(), _f3 = new THREE.Vector3();
  function pairHold(t, Wm, Qm, Wf, Qf) {
    pairPos('m', t, _f1); pairPos('f', t, _f2);
    // 12-10: 열쇠는 남자 혼자, 편하게 든다 → 오른 옆구리 앞에서 팔꿈치를 굽혀 손을 옆으로 세우고(엄지 위) 검지를 앞으로 편 채
    // 열쇠 고리를 검지에 걸어 늘어뜨린다(pairKey 의 dangle). 여자 손 자리(Wf·Qf)는 더 쓰지 않는다
    const yaw = pairYaw('m', t) + spinOf('m', t);   // 고르기 전 끌어서 돌린 각도까지: 손·열쇠가 몸과 함께 한 바퀴 돈다(12-11)
    Wm.copy(_f2.set(-0.33, 0.92, 0.12).applyAxisAngle(UP, yaw)).add(_f1);   // 코트 앞이 아니라 옆구리 바깥: 열쇠가 다리 옆 어둠에 또렷이
    basisQ(_f3.set(-0.25, 0, 1).applyAxisAngle(UP, yaw).normalize(), _ax2.set(0, -1, 0), Qm);   // 손가락: 앞(조금 바깥), 엄지는 위
    _ko.copy(Wm);
    // 여자: 왼손 엄지·검지로 날 끝을 집는다(손가락은 남자 쪽·아래·카메라 쪽, 엄지는 위)
    const F = _f3.set(-0.7, -0.25, 0.65).normalize(), Tm = _f1.set(0, 1, 0).addScaledVector(F, -F.y).normalize();
    const pinch = _ko.add(_f2.set(0.12, 0, 0));
    Wf.copy(pinch).addScaledVector(F, -0.11).addScaledVector(Tm, -0.02);
    basisQ(_ax2.copy(F).negate(), _f2.copy(Tm).negate(), Qf);
  }
  const _ax2 = new THREE.Vector3(), _bq = new THREE.Matrix4(), _bx = new THREE.Vector3(), _by = new THREE.Vector3(), _bz = new THREE.Vector3();
  function basisQ(X, Z, out) {   // 손: 로컬 x 가 X, 로컬 z 가 Z 쪽이 되는 월드 회전
    _bx.copy(X).normalize(); _by.copy(Z).cross(_bx).normalize(); _bz.copy(_bx).cross(_by);
    return out.setFromRotationMatrix(_bq.makeBasis(_bx, _by, _bz));
  }
  // 하이파이브: 손바닥 가운데가 C(두 사람 가운데 앞 위)에서 맞닿는다(o 만큼 떨어져 있다가 탁). s: -1 남(오른손), +1 여(왼손)
  const _hW = new THREE.Vector3();
  function hi5Hand(s, o, W, Q) {
    const F = _f3.set(-s * 0.18, 1, 0).normalize();   // 손가락: 위로, 상대 쪽으로 살짝
    W.set(s * (0.012 + o), BAR_Y + HI5_H, BAR_Z + 0.12).addScaledVector(F, -0.08);
    if (s < 0) basisQ(F, _ax2.set(0, 0, 1), Q); else basisQ(_f2.copy(F).negate(), _ax2.set(0, 0, 1), Q);   // 둘 다 엄지는 몸 가운데(-z), 손바닥은 상대 쪽
  }

  // 한 탐정의 자리·몸짓(고르기 전, 또는 고른 뒤의 다른 탐정 O). 고른 탐정 C 는 고른 뒤부터 poseHero 가 맡는다.
  // 고른 뒤: O 가 맞쥔 열쇠를 넘겨받고(C 는 놓는다) 바깥 뒤로 두 걸음 → 밑으로 가볍게 던진다(TL.toss) → C 가 한 손으로 낚아채(TL.catch)
  // 검지에 한 바퀴 돌린 뒤 쥔다 → O 는 모자 챙 인사(TL.salute) 뒤 어둠 속으로 물러나(TL.exit) 빠지고(TL.gone), 등불이 켜지면 C 가 문으로.
  const HT = { Wm: new THREE.Vector3(), Qm: new THREE.Quaternion(), Wf: new THREE.Vector3(), Qf: new THREE.Quaternion() };
  const _pp = new THREE.Vector3(), _pa = new THREE.Vector3(), _pb = new THREE.Vector3(), _Wa = new THREE.Vector3(), _Wb = new THREE.Vector3(), _Qa = new THREE.Quaternion(), _Qb = new THREE.Quaternion(), _pole = new THREE.Vector3();
  const grpSpace = (grp, x, y, z, out) => out.set(x, y, z).applyQuaternion(grp.quaternion);
  const UP = new THREE.Vector3(0, 1, 0);
  // O 의 자리: 바깥 뒤로 두 걸음(0.35m씩) → 인사 뒤 어둠 속으로(뒤 1.7m)
  function otherPos(k, t, out) {
    const s = sideOf(k), b1 = ss(win(TL.pick + 0.25, TL.pick + 0.85, t)), b2 = trap(win(TL.exit + 0.3, TL.gone, t), 0.25);
    pairPos(k, TL.pick, out);
    out.x += s * (0.35 * b1 + 0.45 * b2); out.z -= 0.35 * b1 + 2.2 * b2;   // 인사 뒤: 돌아서 바깥 뒤쪽 어둠으로 걸어간다
    return out;
  }
  // 던지는 곳 → 받는 곳: C 는 내려선 자리(landX, LAND_Z), 받는 손은 가슴~어깨 높이에서 O 쪽으로 조금 내민 곳
  const _cpos = new THREE.Vector3(), _opos = new THREE.Vector3(), _toC = new THREE.Vector3(), _catchP = new THREE.Vector3();
  function tossFrame() {
    const ck = pair.chosen, ok = otherOf(ck);
    _cpos.set(sideOf(ck) * MEET, 0, LAND_Z); otherPos(ok, TL.toss, _opos);
    _toC.copy(_cpos).sub(_opos).setY(0).normalize();   // O → C
    _catchP.copy(_cpos).addScaledVector(_toC, -0.22).add(_pb.set(0, 1.3, 0.12));
  }
  // 손바닥이 위를 보는 밑던지기 손(손가락 F): 오른손 X=F, Z=-(F×위), 왼손 X=-F, Z=F×위
  function underQ(right, F, out) {
    _pb.copy(F).cross(UP);
    return right ? basisQ(F, _pa.copy(_pb).negate(), out) : basisQ(_pa.copy(F).negate(), _pb, out);
  }
  // 날아가는 열쇠: 놓은 곳 R 에서 받는 곳까지 0.35m 솟았다 내려오며 한 바퀴 돈다
  const flight = { R: new THREE.Vector3(), Q0: new THREE.Quaternion(), axis: new THREE.Vector3(), C: new THREE.Vector3(), self: false, h: 0.75, turns: 1 };
  function flightAt(u, out) {
    return out.lerpVectors(flight.R, _catchP, u).addScaledVector(UP, 4 * 0.35 * u * (1 - u));
  }
  function posePair(k, t, dt) {
    const v = G.Hero3D.modelOf(k), grp = grpOf(k), bod = grp === hero ? body : body2, st = pair.s[k], s = sideOf(k), fem = k === 'f';
    if (!v || v.scene.parent !== bod) return;
    const leaving = !!pair.chosen && k !== pair.chosen, isMain = k === pair.mainK;
    if (leaving && t > TL.gone) { dropOther(); return; }
    // 자리
    let walkAmp;
    if (!leaving) {
      pairPos(k, t, _pp); grp.position.copy(_pp); grp.rotation.y = pairYaw(k, t) + spinOf(k, t);
      pairPos(k, t - 0.06, _pa); pairPos(k, t + 0.06, _pb);
      const sp = Math.hypot(_pb.x - _pa.x, _pb.z - _pa.z) / 0.12, hop = t > TL.hop - 0.2 && t < TL.land + 0.25;
      st.amp += ((hop ? 0 : clamp(sp / 0.45, 0, 1)) - st.amp) * Math.min(1, dt * 7);
      const moved = Math.hypot(_pp.x - st.prev.x, _pp.z - st.prev.z);
      if (moved < 0.5) st.walkT += moved * (t < TL.hop ? (4 * Math.PI) / Math.max(0.6, BAR_L / 2 - 0.12 - MEET) : 7.5);   // 바 위: 끝에서 가운데까지 네 걸음(12-10)
      st.prev.copy(_pp); walkAmp = st.amp;
    } else {   // O: 뒷걸음(걸음 위상을 거꾸로)
      otherPos(k, t, _pp);
      const moved = Math.hypot(_pp.x - grp.position.x, _pp.z - grp.position.z);
      // 인사가 끝나면 걸어갈 쪽(바깥 뒤, 어둠)으로 몸을 돌린다
      const away = Math.atan2(s * 0.45, -2.2), y0 = pairYaw(k, t) + spinOf(k, t), turn = ss(win(TL.exit - 0.05, TL.exit + 0.5, t));
      let dy = away - y0; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
      grp.position.copy(_pp); grp.rotation.y = y0 + dy * turn;
      if (moved < 0.5) st.walkT += moved * (t < TL.exit ? -6 : 6.5);   // 두 걸음 뒷걸음 → 돌아서 앞으로 걷는다
      walkAmp = Math.max(0.7 * bump(win(TL.pick + 0.25, TL.pick + 0.85, t)), 0.85 * ss(win(TL.exit + 0.2, TL.exit + 0.5, t)) * (1 - ss(win(TL.gone - 0.3, TL.gone, t))));
    }
    // 걸음 소리(앞발이 닿을 때)
    const ph = Math.floor((st.walkT - Math.PI / 2) / Math.PI);
    if (ph !== st.ph) { if (ph > st.ph && walkAmp > 0.1 && G.Sound && running) G.Sound.play('step'); st.ph = ph; }
    // 무릎: 뛰기 전 가볍게 웅크림, 공중에서 살짝 접고, 착지는 가볍게(0.1초에 굽혀 받고 0.45초에 편다)
    const crouch = bump(win(TL.hop - 0.3, TL.hop + 0.04, t)) * BEND_MAX;
    const squat = t < TL.land ? 0 : (t < TL.land + 0.1 ? ss((t - TL.land) / 0.1) : 1 - ss(win(TL.land + 0.1, TL.land + 0.55, t))) * BEND_MAX;
    const bend = leaving ? 0 : Math.max(crouch, squat), tuck = leaving ? 0 : bump(win(TL.hop, TL.land, t)) * TUCK_MAX;
    bod.position.y = (1 - Math.abs(Math.sin(st.walkT))) * 0.025 * walkAmp - bend * 0.24;
    // 표정·눈길: 바 위에서 씨익(TL.tip), 고르기를 기다리며 가끔 카메라 쪽을 흘깃. O 는 던질 때 C 를, 인사할 때 카메라를 보며 살짝 웃는다
    const g0 = TL.tip;
    const glance = ss(win(g0, g0 + 0.35, t)) * (1 - ss(win(g0 + 1.25, g0 + 1.6, t)));
    const smirk = leaving ? 0.45 * ss(win(TL.salute + 0.1, TL.salute + 0.4, t)) * (1 - ss(win(TL.salute + 1.05, TL.salute + 1.3, t))) : ss(win(g0 + 0.25, g0 + 0.55, t)) * (1 - ss(win(g0 + 1.2, g0 + 1.5, t)));
    const idle = !leaving && t > TL.land + 0.3 ? (0.5 + 0.5 * Math.sin(clock * 0.9 + (fem ? 1.9 : 0))) * ss(win(TL.land + 0.3, TL.pick, t)) : 0;
    const watchC = leaving ? 0.45 * ss(win(TL.pick + 0.6, TL.pick + 0.9, t)) * (1 - ss(win(TL.salute - 0.1, TL.salute + 0.15, t))) : 0;   // O: C 를 본다
    const watchCam = leaving ? 0.45 * ss(win(TL.salute - 0.1, TL.salute + 0.2, t)) * (1 - ss(win(TL.salute + 1.0, TL.salute + 1.3, t))) : Math.max(glance * 0.72, idle * 0.3);
    grp.updateMatrixWorld(true);
    G.Hero3D.withModel(k, () => {
      G.Hero3D.face(smirkFace(k, smirk));
      G.Hero3D.look(glance > 0.35 || idle > 0.45 || watchCam > 0.2 ? camera : null);
      G.Hero3D.pose(isMain ? dt : 0, st.walkT, walkAmp, clock + (isMain ? 0 : 2.1));   // 다른 탐정은 깜빡임을 따로(아래)
      capLegs((n) => v.humanoid.getBoneNode(n));
    });
    const B = (n) => v.humanoid.getBoneNode(n);
    if (bend > 0 || tuck > 0) {   // 무릎을 굽히면 엉덩이가 내려가고(위 bod.y) 몸은 앞으로 조금 숙여 균형을 잡는다
      const kk = Math.max(bend, tuck);
      ['leftUpperLeg', 'rightUpperLeg'].forEach((n) => { B(n).rotation.x += 0.78 * kk; });
      ['leftLowerLeg', 'rightLowerLeg'].forEach((n) => { B(n).rotation.x -= 1.5 * kk; });
      ['leftFoot', 'rightFoot'].forEach((n) => { B(n).rotation.x += 0.7 * kk; });
      B('spine').rotation.x -= 0.28 * bend; B('chest').rotation.x -= 0.1 * bend;
    }
    grp.updateMatrixWorld(true);
    const S = s < 0 ? 'right' : 'left', uA = B(S + 'UpperArm'), lA = B(S + 'LowerArm'), hand = B(S + 'Hand');
    grpSpace(grp, s < 0 ? -0.55 : 0.55, -1, -0.25, _pole);   // 팔꿈치는 바깥 아래로
    if (!leaving) {
      // 팔(남 오른팔, 여 왼팔): 하이파이브 → 함께 쥔 열쇠
      // 12-10: 하이파이브 뒤 열쇠는 남자 오른 주먹에만 생긴다 → 여자는 손을 맞댄 뒤 자연스럽게 내린다
      const rw = ss(win(TL.fill - 0.1, TL.hi5 - 0.12, t)) * (s > 0 ? 1 - ss(win(TL.hi5 + 0.1, TL.hi5 + 0.6, t)) : 1);
      if (rw > 0) {
        const o = 0.13 * (1 - ss(win(TL.hi5 - 0.14, TL.hi5, t))), kh = s > 0 ? 0 : ss(win(TL.key - 0.1, TL.key + 0.4, t));
        hi5Hand(s, o, _Wa, _Qa);
        if (kh > 0) { pairHold(t, HT.Wm, HT.Qm, HT.Wf, HT.Qf); _Wa.lerp(HT.Wm, kh); _Qa.slerp(HT.Qm, kh); }
        ikArm(uA, lA, hand, _Wa, _pole, rw); worldQuat(hand, _Qa, rw);
        // 손가락: 하이파이브는 편 손, 남자는 열쇠를 주먹에 쥔다
        if (s < 0) G.Hero3D.withModel(k, () => { const b = lerp(0.35, 0.05, rw); G.Hero3D.hand('r', b, lerp(lerp(0.5, 0.15, rw), HOOK_TH, kh), { per: HOOK_PER.map((v) => lerp(b, v, kh)) }); });
        else G.Hero3D.withModel(k, () => G.Hero3D.hand('l', lerp(0.35, 0.05, rw), lerp(0.5, 0.15, rw)));
        grp.updateMatrixWorld(true);
      }
    } else {
      otherArms(k, t, B, grp, uA, lA, hand);
      const rel = ss(win(TL.salute + 1.2, TL.salute + 1.5, t));   // 인사가 끝나면 양손을 편하게 편 채 걷는다(12-10: 손이 어색하지 않게)
      if (rel > 0) G.Hero3D.withModel(k, () => { G.Hero3D.hand('r', lerp(0.06, 0.12, rel), 0.18); G.Hero3D.hand('l', lerp(0.35, 0.12, rel), lerp(0.5, 0.18, rel)); });
    }
    // 고개: 카메라 쪽(씨익·기다리며 흘깃·인사), O 는 던지는 동안 C 쪽. 여자는 씨익할 때 턱을 살짝 들고 갸웃
    const head = B('head');
    if (watchCam > 0) aim(head, null, _v.copy(camera.position).sub(head.getWorldPosition(_b)), watchCam);
    if (watchC > 0) { _pa.set(sideOf(pair.chosen) * MEET, 1.35, LAND_Z); aim(head, null, _v.copy(_pa).sub(head.getWorldPosition(_b)), watchC); }
    if (fem && smirk > 0 && !leaving) { head.rotateX(0.1 * smirk); head.rotateZ(0.06 * smirk); head.updateMatrixWorld(true); }
    if (!isMain) {   // 다른 탐정: 깜빡임은 따로 돌리고 마지막에 한 번 더 update(흔들리는 머리카락·눈길)
      blinkT2 -= dt; if (blinkT2 < 0) { blink2 = 0.16; blinkT2 = 2.4 + Math.random() * 3; }
      let bv = 0; if (blink2 > 0) { blink2 -= dt; bv = Math.sin((Math.max(0, blink2) / 0.16) * Math.PI); }
      try { v.blendShapeProxy.setValue(THREE.VRMSchema.BlendShapePresetName.Blink, bv); } catch (er) { /* 표정 없음 */ }
      v.update(dt);
    }
  }
  // O 의 팔: 안쪽 손(남 오른손·여 왼손)으로 열쇠를 넘겨받아 허리 앞 → 뒤로 낮게 → 앞으로 퍼 올리며 놓는다(TL.toss) → 팔을 내린다.
  // 그 뒤 오른손으로 모자 챙을 살짝 잡았다 놓는 인사(TL.salute)
  const _pc = new THREE.Vector3(), _restW = new THREE.Vector3(), _restQ = new THREE.Quaternion(), _brimQ = new THREE.Quaternion(), _carry = new THREE.Vector3(), _wind = new THREE.Vector3(), _rel = new THREE.Vector3(), _fol = new THREE.Vector3(), _Fd = new THREE.Vector3(), _Fu = new THREE.Vector3(), _Qd = new THREE.Quaternion(), _Qu = new THREE.Quaternion();
  function otherArms(k, t, B, grp, uA, lA, hand) {
    const s = sideOf(k), P0 = TL.pick, right = s < 0;
    tossFrame();
    const toC = _f3.copy(_cpos).sub(grp.position).setY(0).normalize();
    _carry.copy(grp.position).add(grpSpace(grp, s * 0.2, 0.95, 0.22, _pa));
    _wind.copy(grp.position).add(grpSpace(grp, s * 0.18, 0.74, -0.16, _pa));
    _rel.copy(grp.position).addScaledVector(toC, 0.3).add(_pa.set(0, 1.05, 0.06));
    _fol.copy(_rel).addScaledVector(toC, 0.06).add(_pa.set(0, 0.14, 0));
    basisQ(_Fd.copy(toC).setY(0).normalize(), _Fu.set(0, -1, 0), _Qd); _Qu.copy(_Qd);   // 손은 옆으로 세운 채(엄지 위) 검지에 건 열쇠를 휙 놓는다
    const a = ss(win(P0 + 0.3, P0 + 0.85, t)), b = ss(win(P0 + 0.85, P0 + 1.15, t)), c = io(win(P0 + 1.15, TL.toss, t)), d = ss(win(TL.toss, TL.toss + 0.15, t));
    const w = k === 'm' ? 1 - ss(win(TL.toss + 0.15, TL.toss + 0.6, t)) : 0;   // 열쇠는 남자만 쥔다: 여자 O 는 던지지 않고 인사만
    if (w > 0) {
      pairHold(t, HT.Wm, HT.Qm, HT.Wf, HT.Qf);   // 고른 뒤 0.5초 동안 돌린 몸이 앞으로 돌아오는 것을 손도 따라간다
      _Wa.copy(right ? HT.Wm : HT.Wf).lerp(_carry, a).lerp(_wind, b).lerp(_rel, c).lerp(_fol, d);
      _Qa.copy(right ? HT.Qm : HT.Qf).slerp(_Qd, a).slerp(_Qu, c);
      ikArm(uA, lA, hand, _Wa, _pole, w); worldQuat(hand, _Qa, w);
      const held = t < TL.toss, op = ss(win(TL.toss, TL.toss + 0.08, t));
      if (right) G.Hero3D.withModel(k, () => G.Hero3D.hand('r', 0.35, HOOK_TH, { per: HOOK_PER.map((v) => (held ? v : lerp(v, 0.12, op))) }));
      else if (held) G.Hero3D.withModel(k, () => G.Hero3D.hand('l', 0.8, 1, { per: [0.72, 0.95, 1.0, 1.05], thumb: TH_PINCH }));
      else G.Hero3D.withModel(k, () => G.Hero3D.hand('l', lerp(0.8, 0.2, op), lerp(1, 0.3, op)));
      grp.updateMatrixWorld(true);
    }
    // 놓는 순간: 열쇠를 장면으로(날아간다)
    if (k === 'm' && t >= TL.toss && pair.keyHost === 'mR') {
      scene.attach(key); key.getWorldPosition(flight.R); flight.Q0.copy(key.quaternion); flight.self = false; flight.turns = 1;
      flight.axis.copy(_toC).cross(UP).normalize();   // 날아가는 쪽에 수직인 가로축으로 돈다
      pair.keyHost = 'fly';
    }
    // 모자 챙 인사(오른손): 앞챙을 잡아(0.35초) 살짝 끌어내리며 고개를 숙이고 옆으로 살짝 기울여 목례 → 챙을 놓고 손을 내린다
    // (손은 머리를 따라가므로 고개를 숙이면 챙을 쥔 손도 함께 내려간다)
    const sw = ss(win(TL.salute, TL.salute + 0.35, t)) * (1 - ss(win(TL.salute + 1.3, TL.salute + 1.55, t)));
    // 챙을 놓으면 손을 쭉 펴며 몸 옆 제자리(걷기·숨쉬기 자세가 정한 자리·방향)로 곧게 내린다 → 거기서 손을 놓으니 팔이 튀지 않는다(12-10: 손목이 꺾인 채 멈추지 않게)
    const drop = ss(win(TL.salute + 0.95, TL.salute + 1.25, t));
    if (sw > 0) {
      const head = B('head'), rUA = B('rightUpperArm'), rLA = B('rightLowerArm'), rH = B('rightHand');
      rH.getWorldPosition(_restW);   // 손을 대기 전, 걷기·숨쉬기 자세가 정한 제자리
      const nod = bump(win(TL.salute + 0.3, TL.salute + 1.05, t));
      head.rotateX(-0.22 * nod); head.rotateZ(-s * 0.09 * nod); head.updateMatrixWorld(true);
      head.getWorldQuaternion(_hw); head.getWorldPosition(_b);
      _F.set(0, 0, -1).applyQuaternion(_hw); _U.set(0, 1, 0).applyQuaternion(_hw); _L.set(-1, 0, 0).applyQuaternion(_hw);
      _x2.copy(_L).multiplyScalar(0.85).addScaledVector(_F, 0.4).addScaledVector(_U, -0.2);
      _z2.copy(_U).multiplyScalar(0.75).addScaledVector(_F, 0.35);
      const W = _b.addScaledVector(_F, 0.17).addScaledVector(_U, 0.15).addScaledVector(_L, -0.03).addScaledVector(_pa.copy(_x2).normalize(), -0.075);
      if (drop > 0) W.lerp(_restW, drop);
      ikArm(rUA, rLA, rH, W, grpSpace(grp, -0.9, -0.6, 0.2, _pb), sw);
      orientHand(rH, _x2, _z2, sw * (1 - drop));   // 챙을 놓으면 손목은 팔과 일직선(자세가 정한 손목)으로 돌아간다 → 꺾이지 않는다
      G.Hero3D.withModel(k, () => G.Hero3D.hand('r', lerp(lerp(0.35, 0.62, sw), 0.06, drop), lerp(0.5, 0.15, drop)));   // 놓을 땐 손가락을 쭉 편다
      grp.updateMatrixWorld(true);
    }
  }
  // 남자를 고르면(12-10 사용자): 쥐고 있던 열쇠를 혼자 하늘로 던져(면은 카메라 쪽, 두 바퀴) 떨어지는 것을 같은 손바닥으로 받아 쥔다
  // → 잠깐 앞에 쥐고 있다가 어깨 앞에 들고 문으로(그 뒤는 여자를 골랐을 때와 같다). 여자는 던지지 않고 인사하며 물러난다(otherArms)
  const _dipW = new THREE.Vector3(), _relW = new THREE.Vector3(), _catW = new THREE.Vector3(), _palmQ = new THREE.Quaternion(), _fwd = new THREE.Vector3();
  function selfToss(t) {
    const P0 = TL.pick, rUA = hb('rightUpperArm'), rLA = hb('rightLowerArm'), rH = hb('rightHand');
    _fwd.copy(heroSpace(-0.25, 0, 1)).setY(0).normalize();   // 손가락: 앞쪽(조금 오른쪽 바깥)
    underQ(true, _fwd, _palmQ);                                 // 손바닥이 위
    _dipW.copy(hero.position).add(heroSpace(-0.33, 0.86, 0.16));  // 던지기 전에 살짝 내렸다가
    _relW.copy(hero.position).add(heroSpace(-0.27, 1.34, 0.3)); // 위로 튕기며 놓는다(얼굴 앞이 아니라 오른쪽 어깨 바깥으로: 열쇠가 얼굴에 겹치지 않게)
    _catW.copy(hero.position).add(heroSpace(-0.26, 1.22, 0.3)); // 어깨 앞에서 받는다
    const a = ss(win(P0 + 0.25, P0 + 0.8, t)), b = io(win(P0 + 0.8, TL.toss, t)), c = ss(win(TL.toss + 0.05, TL.catch - 0.15, t));
    const w = 1 - ss(win(TL.catch + 0.5, TL.catch + 0.9, t));   // 그 뒤는 어깨 앞에 드는 팔(carry)이 넘겨받는다
    if (w > 0) {
      pairHold(t, HT.Wm, HT.Qm, HT.Wf, HT.Qf);
      _Wa.copy(HT.Wm).lerp(_dipW, a).lerp(_relW, b).lerp(_catW, c);
      _Wa.y -= 0.05 * bump(win(TL.catch - 0.02, TL.catch + 0.25, t));   // 받을 때 손이 살짝 눌린다
      _Qa.copy(HT.Qm);   // 손은 옆으로 세운 채(검지에 건 열쇠를 위로 튕겨 올린다)
      ikArm(rUA, rLA, rH, _Wa, heroSpace(-0.6, -1, -0.2), w); worldQuat(rH, _Qa, w);
      hero.updateMatrixWorld(true);
    }
    // 손가락: 검지에 건 손 → 놓을 때 살짝 편다 → 받는 순간 탁 쥔다
    if (t < TL.catch + 0.3) {
      const op = ss(win(TL.toss - 0.02, TL.toss + 0.08, t)), snap = ss(win(TL.catch - 0.02, TL.catch + 0.06, t));
      G.Hero3D.hand('r', 0.35, lerp(HOOK_TH, 0.9, snap), { per: HOOK_PER.map((v) => lerp(lerp(v, 0.12, op), 1, snap)) });
      hero.updateMatrixWorld(true);
    }
    // 놓는 순간: 열쇠를 장면으로(위로 솟았다 떨어진다. pairKey 가 날린다)
    if (pair.keyHost === 'mR' && t >= TL.toss) {
      scene.attach(key); key.getWorldPosition(flight.R); flight.Q0.copy(key.quaternion);
      flight.self = true; flight.turns = 2; flight.h = 0.7;   // 모자 위까지 솟았다 떨어진다
      flight.C.copy(_catW).addScaledVector(_fwd, 0.085).add(_pa.set(0, 0.05, 0));   // 받는 손바닥 위
      pair.keyHost = 'fly';
    }
    // 받는 순간: 손바닥 위의 열쇠를 주먹 속 자리로
    if (pair.keyHost === 'fly' && t >= TL.catch) {
      key.position.copy(flight.C); rH.attach(key); pair.caughtP = key.position.clone(); pair.caughtQ = key.quaternion.clone(); pair.keyHost = 'seat';
    }
    if (pair.keyHost === 'seat') {
      const g = ss(win(TL.catch, TL.catch + 0.14, t));
      key.position.copy(pair.caughtP).lerp(GRIP_P, g); key.quaternion.copy(pair.caughtQ).slerp(GRIP_Q, g); key.scale.setScalar(KEY_S);
      if (t >= TL.catch + 0.14) { pair.keyHost = 'main'; keyStage = 1; }
    }
    // 어깨 앞에 날을 위로 세워 든 채 문으로
    const carry = ss(win(TL.catch + 0.5, TL.catch + 0.9, t)) * (1 - ss(win(TL.reach - 0.1, TL.reach + 0.35, t)));
    if (carry > 0) {
      ikArm(rUA, rLA, rH, _cW.copy(hero.position).add(heroSpace(-0.21, 1.36, 0.1)), heroSpace(-0.7, -1, -0.3), carry);
      orientHand(rH, _pa.copy(heroSpace(0.35, 0.15, 0.9)), _pb.set(0, -1, 0), carry);
      hero.updateMatrixWorld(true);
    }
    // 고개: 던진 열쇠를 위아래로 따라보고, 받고 나서 카메라를 흘깃
    const head = hb('head');
    const fw = 0.6 * ss(win(TL.toss - 0.1, TL.toss + 0.1, t)) * (1 - ss(win(TL.catch, TL.catch + 0.2, t)));
    if (fw > 0) aim(head, null, _v.copy(key.getWorldPosition(_pa)).sub(head.getWorldPosition(_b)), fw);
    const cw = 0.5 * ss(win(TL.catch + 0.1, TL.catch + 0.35, t)) * (1 - ss(win(TL.catch + 0.65, TL.catch + 1.0, t)));
    if (cw > 0) aim(head, null, _v.copy(camera.position).sub(head.getWorldPosition(_b)), cw);
  }
  // 고른 뒤 C 의 팔(poseHero 안에서): 맞쥔 손을 놓는다 → 오른손을 가슴~어깨 높이로 내밀어 날아오는 열쇠를 낚아챈다(TL.catch)
  // → 검지에 걸어 한 바퀴 돌린 뒤 주먹에 쥐고 손을 내린다(그 뒤는 한 사람 장면과 같다)
  const _cW = new THREE.Vector3(), _cQ = new THREE.Quaternion(), _e = new THREE.Vector3(), _spinP = new THREE.Vector3(), _spinQ = new THREE.Quaternion(), _kx = new THREE.Vector3(), _ky = new THREE.Vector3(), _kz = new THREE.Vector3(), _km = new THREE.Matrix4();
  const SPIN_F = new THREE.Vector3(0.115, -0.005, -0.03);   // 검지(손 로컬): 열쇠 고리를 걸어 돌리는 곳
  // 열쇠를 검지에 걸어 든 손(12-10 사용자: 주먹으로 꽉 쥔 게 어색하다 → 손을 쭉 펴고 검지에 열쇠 고리를 걸어 둔 듯이)
  const HOOK_PER = [0.32, 0.42, 0.48, 0.55], HOOK_TH = 0.3;
  const _dq = new THREE.Quaternion(), _dq2 = new THREE.Quaternion(), _dz = new THREE.Vector3(), _dx = new THREE.Vector3(), _dp = new THREE.Vector3();
  // 손(hand 뼈)에 붙은 열쇠를 검지 고리에 걸어 늘어뜨린다: 고리는 위, 날은 아래, 면은 카메라 쪽, 걸음·숨에 살짝 흔들린다
  function dangleKey(hand, t) {
    hand.updateMatrixWorld(true);
    hand.localToWorld(_dp.copy(SPIN_F));
    _dx.copy(camera.position).sub(_dp).setY(0).normalize();
    _dq2.setFromAxisAngle(_dx, 0.12 * Math.sin(clock * 2.3) + 0.05 * Math.sin(clock * 5.1));
    _dz.set(0, 1, 0).applyQuaternion(_dq2);
    basisQ(_dx, _dz, _dq);
    _dp.addScaledVector(_dz, -0.073 * KEY_S / 1.2);   // 고리 안쪽 윗변이 검지에 걸린다
    key.position.copy(hand.worldToLocal(_dp));
    hand.getWorldQuaternion(_dq2);
    key.quaternion.copy(_dq2.invert().multiply(_dq));
  }
  function pairPostArms(t) {
    if (pair.chosen === 'm') { selfToss(t); return; }   // 남자를 골랐다: 혼자 던져 받는다(아래). 여자를 고르면 남자가 던져 준 것을 받는다(여기)
    // 오른손으로 받기: 손바닥은 날아오는 쪽(O), 손가락은 위로
    tossFrame();
    const rUA = hb('rightUpperArm'), rLA = hb('rightLowerArm'), rH = hb('rightHand');
    const reach = ss(win(TL.catch - 0.3, TL.catch - 0.04, t)) * (1 - ss(win(TL.catch + 0.5, TL.catch + 0.9, t)));
    if (reach > 0) {
      _e.copy(_toC).negate();   // C → O
      basisQ(_pa.copy(UP).addScaledVector(_e, 0.25).normalize(), _pb.copy(UP).cross(_e.clone().negate()), _cQ);
      _cW.copy(_catchP).sub(_pa.set(0.085, -0.03, 0).applyQuaternion(_cQ));   // 손바닥 가운데가 받는 곳에
      ikArm(rUA, rLA, rH, _cW, heroSpace(-0.6, -1, -0.2), reach); worldQuat(rH, _cQ, reach);
      hero.updateMatrixWorld(true);
    }
    // 손가락: 펴고 기다림 → 탁 쥠 → 검지를 펴고 돌림 → 주먹
    if (t < TL.catch + 0.62 && t > TL.catch - 0.45) {
      const snap = ss(win(TL.catch - 0.02, TL.catch + 0.05, t)), sp = ss(win(TL.catch + 0.06, TL.catch + 0.14, t)) * (1 - ss(win(TL.catch + 0.45, TL.catch + 0.6, t)));
      const fk = lerp(0.15, 0.75, snap), fist = ss(win(TL.catch + 0.45, TL.catch + 0.6, t));
      G.Hero3D.hand('r', lerp(fk, 1, fist), lerp(lerp(0.2, 0.6, snap), 0.9, fist), sp > 0 ? { per: [lerp(fk, 0.1, sp), lerp(fk, 0.9, sp), lerp(fk, 1.0, sp), lerp(fk, 1.05, sp)] } : undefined);
      hero.updateMatrixWorld(true);
    }
    // 받는 순간: 열쇠를 오른손에
    if (pair.keyHost === 'fly' && t >= TL.catch) {
      key.position.copy(_catchP);   // 돌던 방향 그대로 잡는다(그 뒤 검지에서 한 바퀴 돌려 주먹 속으로)
      rH.attach(key); pair.caughtP = key.position.clone(); pair.caughtQ = key.quaternion.clone(); pair.keyHost = 'spin';
    }
    if (pair.keyHost === 'spin') {   // 검지에 걸어 한 바퀴 → 주먹 속으로
      const th = out3(win(TL.catch + 0.06, TL.catch + 0.45, t)) * Math.PI * 2, kin = ss(win(TL.catch, TL.catch + 0.08, t)), kgr = ss(win(TL.catch + 0.45, TL.catch + 0.6, t));
      _kx.set(1, 0, 0); _kz.set(0, Math.cos(th + 0.6), Math.sin(th + 0.6)); _ky.copy(_kz).cross(_kx);
      _spinQ.setFromRotationMatrix(_km.makeBasis(_kx, _ky, _kz));
      _spinP.copy(SPIN_F).addScaledVector(_kz, -0.073 * KEY_S / 1.2);
      key.position.copy(pair.caughtP).lerp(_spinP, kin).lerp(GRIP_P, kgr);
      key.quaternion.copy(pair.caughtQ).slerp(_spinQ, kin).slerp(GRIP_Q, kgr);
      if (t >= TL.catch + 0.6) { pair.keyHost = 'main'; keyStage = 1; }
    }
    // 받은 열쇠는 오른 어깨 앞에 날을 위로 세워 든 채 문으로 걸어간다(뒤에서도 열쇠가 보이게) → 자물쇠 앞에서 예전 손 뻗기로
    const carry = ss(win(TL.catch + 0.5, TL.catch + 0.9, t)) * (1 - ss(win(TL.reach - 0.1, TL.reach + 0.35, t)));
    if (carry > 0) {
      ikArm(rUA, rLA, rH, _cW.copy(hero.position).add(heroSpace(-0.21, 1.36, 0.1)), heroSpace(-0.7, -1, -0.3), carry);
      orientHand(rH, _pa.copy(heroSpace(0.35, 0.15, 0.9)), _pb.set(0, -1, 0), carry);
      hero.updateMatrixWorld(true);
    }
    // 고개: 날아오는 열쇠를 살짝 따라보고, 받고 나서 카메라를 흘깃
    const head = hb('head');
    const fw = 0.35 * ss(win(TL.toss, TL.toss + 0.15, t)) * (1 - ss(win(TL.catch - 0.05, TL.catch + 0.1, t)));
    if (fw > 0) aim(head, null, _v.copy(key.getWorldPosition(_pa)).sub(head.getWorldPosition(_b)), fw);
    const cw = 0.5 * ss(win(TL.catch + 0.05, TL.catch + 0.3, t)) * (1 - ss(win(TL.catch + 0.6, TL.catch + 0.95, t)));
    if (cw > 0) aim(head, null, _v.copy(camera.position).sub(head.getWorldPosition(_b)), cw);
  }
  // 열쇠: 고르기 전에는 남자 오른 주먹 속(함께 쥔다), 고른 뒤 O 의 안쪽 손 → 날아감 → C 의 검지에서 한 바퀴 → C 의 주먹
  const _fp = new THREE.Vector3(), _fq = new THREE.Quaternion(), _fq2 = new THREE.Quaternion(), _fd = new THREE.Vector3(), _fz = new THREE.Vector3();
  function pairKey(t) {
    if (pair.keyHost === 'spin' || pair.keyHost === 'seat') return true;   // C 의 손에서 pairPostArms·selfToss 가 맡는다
    key.visible = t >= TL.key;
    if (pair.keyHost === 'fly') {
      const u = clamp((t - TL.toss) / (TL.catch - TL.toss), 0, 1);
      if (flight.self) _fp.lerpVectors(flight.R, flight.C, u).addScaledVector(UP, 4 * flight.h * u * (1 - u));
      else { tossFrame(); flightAt(u, _fp); }
      key.position.copy(_fp);
      // 날아가는 동안 열쇠 면(고리 면)이 늘 카메라를 보고 그 면 안에서 돈다: 옆으로 서서 얇게 보이다 사라지는 일이 없게(12-10 "열쇠 그림이 깨지지 않게")
      _fd.copy(camera.position).sub(_fp).normalize(); _fz.copy(UP).cross(_fd).normalize();
      basisQ(_fd, _fz, _fq2); _fq.setFromAxisAngle(_fd, -u * Math.PI * 2 * flight.turns); _fq.multiply(_fq2);
      key.quaternion.copy(flight.Q0).slerp(_fq, ss(win(0, 0.12, u)));
      key.scale.setScalar(KEY_S * (1 + 0.2 * ss(win(0, 0.15, u)) * (1 - ss(win(0.85, 1, u)))));   // 날 때는 조금 크게(작은 화면에서도 또렷하게)
      key.userData.gold.emissiveIntensity = 0.9;
      return true;
    }
    key.userData.gold.emissiveIntensity = 0.35 + 1.4 * Math.exp(-Math.max(0, t - TL.key) * 3);
    if (pair.keyHost === 'mR' && key.parent && key.parent !== scene) dangleKey(key.parent, t);   // 남자 오른손 검지에 걸어 늘어뜨린다
    key.scale.setScalar(KEY_S * Math.max(0.01, out3(win(TL.key, TL.key + 0.35, t))));   // 금가루가 모여 생겨난다
    return true;
  }
  // 누른 곳에서 가장 가까운 탐정(발~머리 위 선분까지 화면 거리, 넉넉한 반경 안에서)을 고른다. 고르면 건너뛰기로 넘기지 않는다.
  const _s1 = new THREE.Vector3(), _s2 = new THREE.Vector3();
  function pickTap(ev) {
    if (!pair || pair.chosen || !running || !heroReady || finishing || T < TL.land + 0.2) return;
    const r = renderer.domElement.getBoundingClientRect();
    const scr = (p) => [r.left + ((p.x + 1) / 2) * r.width, r.top + ((1 - p.y) / 2) * r.height];
    let best = null, bd = Math.max(56, Math.min(r.width, r.height) * 0.17);
    ['m', 'f'].forEach((k) => {
      const grp = grpOf(k);
      grp.updateMatrixWorld(true);
      const [ax, ay] = scr(grp.localToWorld(_s1.set(0, 0.1, 0)).project(camera)), [bx, by] = scr(grp.localToWorld(_s2.set(0, 1.7, 0)).project(camera));
      const dx = bx - ax, dy = by - ay, u = clamp(((ev.clientX - ax) * dx + (ev.clientY - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      const dist = Math.hypot(ev.clientX - (ax + dx * u), ev.clientY - (ay + dy * u));
      if (dist < bd) { bd = dist; best = k; }
    });
    if (!best || askOpen) return;
    ev.stopImmediatePropagation(); ev.stopPropagation();
    // 12-10 사용자: 스치기만 해도 골라졌다 → 끌면 그 탐정을 360도 돌려 보고, 톡 누르면(거의 안 움직이고 짧게) 묻는 창을 띄운다
    drag = { k: best, x0: ev.clientX, y0: ev.clientY, x: ev.clientX, t0: performance.now(), moved: 0, id: ev.pointerId };
  }
  let drag = null, askOpen = false;
  const NAME = { m: '한결', f: '윤설' };
  function dragMove(ev) {
    if (!drag || (drag.id !== undefined && ev.pointerId !== drag.id) || !pair || pair.chosen) return;
    const dx = ev.clientX - drag.x; drag.x = ev.clientX;
    drag.moved = Math.max(drag.moved, Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0));
    pair.spin[drag.k] += dx * 0.014;   // 화면 폭만큼 끌면 몇 바퀴
  }
  function dragEnd(ev) {
    if (!drag || (drag.id !== undefined && ev.pointerId !== drag.id)) return;
    const d = drag; drag = null;
    if (!pair || pair.chosen || d.moved > 10 || performance.now() - d.t0 > 600) return;
    askPick(d.k);
  }
  // 고르기 묻기: "한결로 선택하시겠습니까?" → 선택하면 열쇠를 받고 문으로, 취소하면 계속 돌려 보며 고른다
  function askPick(k) {
    if (!G.UI || !G.UI.modal) { choosePair(k, false); return; }
    askOpen = true;
    G.UI.modal({ title: '누구로 선택하시겠습니까?', cls: 'shop pickask', html: `<p><b>${NAME[k]}</b>로 시작할까요?</p><p class="shop-note">설정에서 언제든 바꿀 수 있어요.</p>`,
      actions: [{ label: '취소', quiet: true }, { label: `${NAME[k]}로 선택`, primary: true, onClick: () => { askOpen = false; if (pair && !pair.chosen) choosePair(k, false); } }],
      close: () => { askOpen = false; } });
  }

  // ───────── 카메라 ─────────
  function makeShots() {
    const a = camera.aspect, w = clamp((a - 0.5) / (1.5 - 0.5), 0, 1);   // fov 는 sizeBar 가 정한다
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const mix = (p, l) => V(lerp(p[0], l[0], w), lerp(p[1], l[1], w), lerp(p[2], l[2], w));
    const dB = Math.max(4.7 / (2 * tan * a), 6.2 / (2 * tan));
    shots.A = { p: V(0, LAY.yc, BAR_Z + LAY.d), l: V(0, LAY.yc, BAR_Z) };   // 제목 밑, 화면 아래쪽에 바(sizeBar 의 구도)
    shots.B = { p: mix([0, 1.85, dB], [0, 2.4, dB]), l: mix([0, 2.15, 0], [0, 1.75, 0]) };
    shots.C = { p: mix([1.3, 1.95, 2.7], [1.55, 1.9, 2.5]), l: mix([-0.05, 1.32, 0], [-0.1, 1.3, 0]) };
    shots.K = { p: mix([0.9, 1.45, 1.1], [0.95, 1.45, 0.95]), l: V(-0.05, LOCK.y - 0.03, DZ) };
    shots.D = { p: mix([0.22, 1.8, 3.9], [0.25, 1.85, 3.6]), l: V(0, 1.55, -2) };
    shots.E = { p: V(0, 1.62, 0.15), l: V(0, 1.55, -4) };
    shots.F = shots.F || { p: V(0, 0, 0), l: V(0, 0, 0) };   // 바 위의 탐정 상반신(매 장면 탐정을 따라 정한다)
    // 두 사람 장면: 가운데서 하이파이브·열쇠(H), 두 얼굴(S), 바닥에 내려서 고르기(P)
    const dH = Math.max(0.8 / (tan * a), 1.5 / tan), dS = Math.max(0.48 / (tan * a), 0.8 / tan), dP = Math.max(0.85 / (tan * a), 1.85 / tan);
    shots.H = { p: V(0, BAR_Y + 1.3, BAR_Z + dH), l: V(0, BAR_Y + 1.2, BAR_Z) };
    shots.S = { p: V(0, BAR_Y + 1.5, BAR_Z + dS), l: V(0, BAR_Y + 1.42, BAR_Z) };
    const pY = lerp(0.95, 0.72, w);   // 가로 화면은 탐정을 조금 위로(발밑 이름과 아래 '선택하세요'가 겹치지 않게)
    shots.P = { p: V(0, pY + 0.15, LAND_Z + dP), l: V(0, pY, LAND_Z) };   // 고르기: 두 탐정 발밑에 이름, 화면 아래에 '선택하세요'가 들어갈 자리를 남긴다
  }
  const CAM = [[0, 'A'], [4.75, 'A'], [5.25, 'F'], [6.7, 'F'], [7.1, 'A'], [8.9, 'A'], [11.05, 'B'], [11.25, 'B'], [12.95, 'C'], [13.2, 'C'], [13.65, 'K'], [14.7, 'K'],
    [TL_SOLO.enter - 0.2, 'D'], [TL_SOLO.enter + 0.05, 'D'], [TL_SOLO.end + 0.05, 'E']];
  const W2 = TL_PAIR.walk, P2 = TL_PAIR, A2 = TL_PAIR.arrive;
  const CAM_PAIR = [[0, 'A'], [P2.fill - 0.15, 'A'], [P2.hi5 - 0.05, 'H'], [P2.key + 0.35, 'H'], [P2.vee + 0.6, 'S'], [P2.hop - 0.4, 'S'], [P2.land - 0.3, 'P'], [P2.gone - 0.3, 'P'],
    [W2 + 0.7, 'B'], [W2 + 0.9, 'B'], [A2 + 0.5, 'C'], [A2 + 0.75, 'C'], [A2 + 1.2, 'K'], [A2 + 2.25, 'K'], [P2.enter - 0.2, 'D'], [P2.enter + 0.05, 'D'], [P2.end + 0.05, 'E']];
  const _cp = new THREE.Vector3(), _cl = new THREE.Vector3();
  let camOverride = null;   // 확인용(capture.view)
  function placeCamera(t) {
    if (camOverride) { camera.position.set(...camOverride[0]); camera.lookAt(...camOverride[1]); return; }
    const nm = (s) => (mode === 'title' && s === 'A' ? 'B' : s);
    const cams = pair ? CAM_PAIR : CAM;
    let i = 0; while (i < cams.length - 2 && t > cams[i + 1][0]) i++;
    const [t0, s0] = cams[i], [t1, s1] = cams[i + 1], k = io(win(t0, t1, t));
    const A = shots[nm(s0)], B = shots[nm(s1)];
    _cp.lerpVectors(A.p, B.p, k); _cl.lerpVectors(A.l, B.l, k);
    if (pair) _cp.z -= Math.min(t, TL.fill) * 0.05 * (1 - ss(win(TL.fill, TL.fill + 0.6, t)));   // 차오르는 동안 아주 조금 다가간다
    else if (t < TL.lamp && mode === 'boot') _cp.z -= t * 0.05;
    _cp.x += Math.sin(clock * 0.53) * 0.03; _cp.y += Math.sin(clock * 0.71) * 0.02;
    if (shake > 0) { _cp.x += Math.sin(clock * 90) * shake; _cp.y += Math.cos(clock * 77) * shake; }
    camera.position.copy(_cp); camera.lookAt(_cl);
  }

  // ───────── 한 장면 그리기(시각 t) ─────────
  function update(t, dt) {
    clock += dt;
    const boot = mode === 'boot';
    // 바
    const f = boot ? fillAt(t) : 1;
    barU.uFill.value = f; barU.uTime.value = clock;
    barU.uGlint.value = win(TL.fill + 0.02, TL.fill + 0.55, t);
    barU.uDis.value = win(TL.dis, TL.dis + 0.45, t);
    barU.uDis2.value = pair ? win(TL.hop - 0.05, TL.hop + 0.35, t) : 0;   // 두 사람: 발밑 토막은 뛰어내릴 때 부서진다
    bar.visible = boot && t < (pair ? TL.hop + 0.4 : TL.dis + 0.5);
    const two = !!pair, hl = BAR_L / 2;   // 두 사람: 양 끝에서 가운데로 차오르는 끝이 둘
    const front = (ff, r) => (two ? (r ? hl - hl * ff : -hl + hl * ff) : -hl + BAR_L * ff);
    const tipX = front(f, false), tipOn = bar.visible ? (f > 0 ? 0.9 : 0.2) * (1 - barU.uDis.value) + (two ? 0.35 * barU.uDis.value * (1 - barU.uDis2.value) : 0) : 0;
    tipLight.position.set(tipX, BAR_Y + 0.05, BAR_Z + 0.25);
    tipLight.intensity = tipOn;
    tipGlow.position.set(tipX, BAR_Y - BAR_H / 2, BAR_Z + 0.12);
    tipGlow.material.opacity = bar.visible && f > 0.003 && f < 0.999 ? 0.55 + 0.15 * Math.sin(clock * 9) : 0;
    tipGlow.scale.setScalar(0.42 + 0.06 * Math.sin(clock * 7));
    tipLight2.position.set(front(f, true), BAR_Y + 0.05, BAR_Z + 0.25); tipLight2.intensity = two ? tipOn : 0;
    tipGlow2.position.set(front(f, true), BAR_Y - BAR_H / 2, BAR_Z + 0.12);
    tipGlow2.material.opacity = two ? tipGlow.material.opacity : 0; tipGlow2.scale.copy(tipGlow.scale);
    // 불티(두 사람: 번갈아 양쪽 끝에서, 바깥쪽으로 흘러내린다)
    {
      const P = sparks.geometry.attributes.position, C = sparks.geometry.attributes.color, n = P.count, per = 0.9, ts = t;
      for (let i = 0; i < n; i++) {
        const age = ((ts - (i / n) * per) % per + per) % per, born = ts - age, ok = boot && born > 0.05 && born < TL.fill;
        if (!ok) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
        const r = two && i % 2 === 1, bx = front(fillAt(born), r), s = (i * 7.31) % 1;
        P.setXYZ(i, bx + (s - 0.5) * 0.08 - age * 0.12 * (r ? -1 : 1), BAR_Y - 0.02 + age * (0.35 + s * 0.4) - age * age * 0.3, BAR_Z + 0.14 + (s - 0.5) * 0.1);
        const v = (1 - age / per) * 0.9; C.setXYZ(i, v, v * 0.75, v * 0.4);
      }
      P.needsUpdate = true; C.needsUpdate = true;
    }
    // 탐정
    heroPos(t, HP);
    hero.position.copy(HP);
    hero.rotation.y = heroYaw(t);
    if (pair && heroReady && !pair.chosen) {   // 두 사람: 고르기 전에는 둘 다 posePair(HP 는 두 사람 가운데)
      posePair(pair.mainK, t, dt); posePair(pair.otherK, t, dt);
      pairPos('m', t, _a); pairPos('f', t, _b); HP.lerpVectors(_a, _b, 0.5);
      placeKey(t);
    } else {   // 한 사람, 또는 고른 뒤: 고른 탐정은 예전처럼(poseHero), 다른 탐정은 열쇠를 놓고 물러난다
      placeKey(t); poseHero(t, dt);
      if (pair && pair.chosen && !pair.gone) posePair(otherOf(pair.chosen), t, dt);
    }
    blob.position.set(hero.position.x, stepY(hero.position.z) + 0.006, hero.position.z);
    blob.visible = t > TL.hop + 0.05; blob.material.opacity = 0.75 * ss(win(TL.hop, TL.land, t));
    if (pair && !pair.gone) { blob2.position.set(hero2.position.x, 0.006, hero2.position.z); blob2.visible = blob.visible; blob2.material.opacity = blob.material.opacity; } else blob2.visible = false;
    // 하이파이브: 손바닥이 닿는 순간 금빛 불꽃이 터지고 번쩍
    {
      const P = burst.geometry.attributes.position, C = burst.geometry.attributes.color, age = t - (TL.hi5 || 0);
      const cx = 0, cy = BAR_Y + HI5_H, cz = BAR_Z + 0.12;
      for (let i = 0; i < P.count; i++) {
        const b = burstSeed[i], a = age / b.life;
        if (!pair || age < 0 || a > 1) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
        const d = 1 - Math.pow(1 - a, 2.2);   // 확 퍼졌다가 느려진다
        P.setXYZ(i, cx + b.x * d * 0.55, cy + b.y * d * 0.55 - a * a * 0.15, cz + b.z * d * 0.55);
        const v = (1 - a) * (0.75 + 0.25 * Math.sin(clock * 30 + i)); C.setXYZ(i, v, v * 0.8, v * 0.45);
      }
      P.needsUpdate = true; C.needsUpdate = true;
      const fa = pair ? win(TL.hi5 - 0.02, TL.hi5 + 0.3, t) : 0;
      hi5Flash.position.set(cx, cy, cz + 0.03); hi5Flash.material.opacity = bump(fa) * 0.9; hi5Flash.scale.setScalar(0.3 + fa * 0.9);
    }
    // 던진 열쇠의 꼬리: 지나온 길을 따라 옅어지는 금빛 점
    {
      const P = trail.geometry.attributes.position, C = trail.geometry.attributes.color, on = !!pair && pair.keyHost === 'fly';
      const u = on ? clamp((t - TL.toss) / (TL.catch - TL.toss), 0, 1) : 0;
      if (on) tossFrame();
      for (let i = 0; i < P.count; i++) {
        const ui = u - (i + 1) * 0.03;
        if (!on || ui < 0) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
        flightAt(ui, _a); P.setXYZ(i, _a.x, _a.y, _a.z);
        const v = 0.5 * (1 - i / P.count); C.setXYZ(i, v, v * 0.8, v * 0.45);
      }
      P.needsUpdate = true; C.needsUpdate = true;
    }
    // 금가루: 바에서 일어나 소용돌이치며 손으로(두 사람: 양 끝에서 타 들어가며 맞댄 손으로)
    {
      const P = parts.geometry.attributes.position, C = parts.geometry.attributes.color;
      const mh = pair ? boneOf('m', 'rightHand') : null;
      const handP = key.visible || t > TL.dis ? (mh ? mh.localToWorld(_b.copy(GRIP_P)) : heroReady && G.Hero3D.ready && G.Hero3D.owner() === body ? hb('rightHand').localToWorld(_b.copy(GRIP_P)) : _b.copy(hero.position).add(_w.set(-0.24, 1.0, 0.16))) : _b.set(0, 0, 0);
      for (let i = 0; i < P.count; i++) {
        const s = partSeed[i], sx = -BAR_L / 2 + BAR_L * s.u;
        if (two && Math.abs(sx) < REM) {   // 발밑 토막: 바깥쪽부터 바스러져 아래로 흩날린다
          const b0 = TL.hop - 0.05 + ((REM - Math.abs(sx)) / REM) * 0.4 + s.d * 0.5, a = (t - b0) / 0.9;
          if (!boot || a < 0 || a > 1) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
          P.setXYZ(i, sx + Math.sin(s.ph) * 0.12 * a, BAR_Y - BAR_H / 2 + s.v * BAR_H + 0.08 * a - 0.9 * a * a, BAR_Z + 0.1 + Math.cos(s.ph) * 0.12 * a);
          const v = (1 - a) * (0.6 + 0.4 * Math.sin(clock * 20 + i)); C.setXYZ(i, v, v * 0.78, v * 0.42);
          continue;
        }
        const born = TL.dis + (two ? (hl - Math.abs(sx) + 0.05) / (hl - REM + 0.05) : s.u) * 0.45 + s.d, end = TL.key - 0.02 + s.d * 0.4;
        if (!boot || t < born || t > end + 0.05) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
        const k = win(born, end, t), e = k * k * (3 - 2 * k);
        const sy = BAR_Y - BAR_H / 2 + s.v * BAR_H, sz = BAR_Z + 0.1;
        const sw = (1 - e) * s.r, ang = s.ph + k * 9 * s.sp;
        P.setXYZ(i, lerp(sx, handP.x, e) + Math.cos(ang) * sw, lerp(sy, handP.y, e) + Math.sin(ang) * sw * 0.6 + bump(k) * 0.35, lerp(sz, handP.z, e) + Math.sin(ang) * sw);
        const v = (0.55 + 0.45 * Math.sin(clock * 20 + i)) * (k < 0.9 ? 1 : (1 - k) * 10);
        C.setXYZ(i, v, v * 0.78, v * 0.42);
      }
      P.needsUpdate = true; C.needsUpdate = true;
      keyFlash.position.copy(handP);
      const fk = win(TL.key - 0.08, TL.key + 0.5, t);
      keyFlash.material.opacity = boot ? bump(fk) * 0.95 : 0; keyFlash.scale.setScalar(0.25 + fk * 0.9);
    }
    // 빛: 등불이 켜지면 문이 드러난다
    const hold=pair?TL.walk-.02:IDLE_T;
    const lightTime=boot?Math.max(t,reveal>0?hold+reveal:t):t;
    const lit = boot ? ss(win(TL.lamp - 0.15, TL.lamp + 1.1, lightTime)) : 1;
    hemi.intensity = lerp(0.04, 0.42, lit);
    moon.intensity = lerp(0, 0.42, lit);
    stage.intensity = lerp(1.25, 0.25, lit);
    stage.position.set(HP.x * 0.5 + 0.6, 5.5, BAR_Z + 4.2);
    lamps.forEach((L, i) => {
      const t0 = TL.lamp + L.dt0, k = boot ? win(t0, t0 + 0.55, lightTime) : 1, on = k >= 1 ? 1 : k * (1 + 0.8 * bump(k));
      const fl = 0.86 + 0.09 * Math.sin(clock * 11.3 + i * 2) + 0.05 * Math.sin(clock * 27.1 + i);
      L.light.intensity = 1.7 * on * fl;
      L.flame.material.opacity = Math.min(1, on) * fl; L.flame.scale.setScalar(0.2 + 0.03 * fl);
      L.halo.material.opacity = 0.35 * Math.min(1, on) * fl;
      L.glassM.color.setRGB(1.0 * on * fl, 0.72 * on * fl, 0.38 * on * fl);
    });
    // 자물쇠: 돌리면 고리가 반 바퀴, 새김에 불이 들어오고, 문틈이 밝아진다
    const rk = io(win(TL.ring, TL.ring + 0.75, t));
    ring.rotation.z = -rk * Math.PI;
    engrave.emissiveIntensity = 1.6 * ss(win(TL.twist + 0.15, TL.ring + 0.5, t)) * (1 - 0.6 * ss(win(TL.open + 0.3, TL.open + 1.2, t)));
    shake = 0.028 * Math.exp(-Math.max(0, t - (TL.twist + 0.2)) * 9) * (t > TL.twist + 0.2 ? 1 : 0) + 0.012 * bump(win(TL.open, TL.open + 0.4, t));
    // 문이 열린다(먼저 살짝 덜컥, 그다음 묵직하게)
    const pop = 0.035 * ss(win(TL.seam, TL.seam + 0.2, t));
    const open = io(win(TL.open, TL.open + 1.6, t));
    const ang = pop + open * 1.72;
    leafL.piv.rotation.y = ang; leafR.piv.rotation.y = -ang * 0.98;
    const seam = (boot ? lerp(0, 0.45, lit) : 0.45) + 0.55 * ss(win(TL.seam - 0.3, TL.seam + 0.25, t));
    seams.forEach((m) => { m.visible = open < 0.08; });
    seams[0].material.opacity = seam;
    slitPool.material.opacity = seam * 0.55 * (1 - open);
    fanMat.color.setScalar(lerp(0.12, 0.85, lit) + open * 0.15);
    inSpot.intensity = 2.6 * open; inLight.intensity = 0.4 + 1.6 * open;
    shaft.material.uniforms.uK.value = open * (1 - ss(win(TL.enter + 0.2, TL.enter + 1.0, t)));
    // 먼지
    {
      const P = motes.geometry.attributes.position, B = motes.userData.base;
      for (let i = 0; i < P.count; i++) {
        P.setXYZ(i, B[i * 3] + Math.sin(clock * 0.3 + i) * 0.15, (B[i * 3 + 1] + clock * 0.03 * (1 + (i % 5) * 0.2)) % 3.8, B[i * 3 + 2] + Math.cos(clock * 0.25 + i * 1.7) * 0.12);
      }
      P.needsUpdate = true;
      motes.material.opacity = (0.35 * lit + 0.45 * open) * (1 - ss(win(TL.enter, TL.enter + 0.8, t)));   // 문 안으로 들어가면 먼지는 걷는다
    }
    shots.A.p.x = shots.A.l.x = pair ? 0 : HP.x * 0.3;   // 바 위에서는 카메라가 탐정을 조금 따라간다(두 사람은 가운데)
    const wF = clamp((camera.aspect - 0.5) / 1.0, 0, 1);
    shots.F.l.set(HP.x + 0.05, HP.y + lerp(1.4, 1.5, wF), HP.z); shots.F.p.set(HP.x + 0.55, HP.y + 1.5, HP.z + lerp(1.6, 1.9, wF));
    const close = !boot ? 0 : pair ? ss(win(TL.tip - 0.15, TL.tip + 0.15, t)) * (1 - ss(win(TL.land + 0.1, TL.land + 0.5, t))) : ss(win(4.75, 5.25, t)) * (1 - ss(win(6.7, 7.1, t)));   // 가까이 볼 때는 글자를 걷는다
    placeCamera(reveal>0?Math.max(t,Math.min(lightTime,TL.walk+.7)):t);
    // 안개: 불이 켜지기 전에는 탐정 바로 뒤부터 짙게(가까이 찍어도 문이 보이지 않게)
    const fogK = boot ? ss(win(TL.lamp - 0.3, TL.lamp + 1.4, lightTime)) : 1, dH = camera.position.distanceTo(HP);
    scene.fog.near = lerp(dH + 0.45, 14, fogK); scene.fog.far = lerp(dH + 1.6, 40, fogK);
    if (pair && pair.chosen) {   // 두 사람: 고른 직후 어둠을 고른 탐정 바로 뒤로 당겨, 물러나는 탐정이 빠지기 전에 완전히 어둠에 묻히게
      const kf = ss(win(TL.exit + 0.2, TL.exit + 1.3, t)) * (1 - ss(win(TL.gone, TL.gone + 0.3, lightTime)));   // 돌아서 걸어가는 동안 천천히 어둠에 묻힌다
      scene.fog.near = lerp(scene.fog.near, dH + 0.4, kf); scene.fog.far = lerp(scene.fog.far, dH + 1.05, kf);
    }
    // 글자: 제목, 로딩 문구·숫자, 버튼, 베일
    const head = $('intro-head');
    // 첫 화면: 탐정 모델을 다 불러올 때까지는 어둠(빈 화면에 바만 잘려 보이지 않게) → 다 되면 제목·바·두 탐정이 한꺼번에 나타난다(12-10)
    const appear = !boot ? 1 : heroReady && readyAt >= 0 ? ss(clamp((clock - readyAt) / 0.35, 0, 1)) : 0;
    // 제목: 처음부터 보이고, 두 사람은 하이파이브 하러 다가갈 때 걷힌다(그 뒤 가까이 찍거나 고르는 장면에서 탐정과 겹치지 않게)
    if (head) head.style.opacity = boot ? String((pair ? 1 - ss(win(TL.hi5 - 0.6, TL.hi5 - 0.15, t)) : 1 - ss(win(TL.walk + 0.4, TL.walk + 1.2, t))) * (1 - close)) : String(1 - ss(win(IDLE_T + 0.1, IDLE_T + 0.7, t)));
    if(head&&boot&&pair&&t>=hold)head.style.opacity=String(ss(win(0,.45,reveal))*(1-ss(win(TL.walk+.1,TL.walk+.7,t))));
    const ld = $('intro-load'), ph = $('intro-pick');
    if (ld) {
      const a = boot ? (1 - ss(win(TL.fill + 0.4, TL.fill + 0.9, t))) * (1 - close) : 0;
      ld.style.opacity = String(a);
      if (a > 0) {
        _v.set(0, BAR_Y - BAR_H - 0.06, BAR_Z + 0.1).project(camera);
        ld.style.top = `${((1 - _v.y) / 2) * window.innerHeight + 10}px`;
        const pct = Math.floor(f * 100), msg = heroReady ? (MSGS.find((m) => f < m[0]) || MSGS[MSGS.length - 1])[1] : '탐정을 부르는 중';
        $('il-msg').textContent = msg; $('il-pct').textContent = heroReady ? `${pct}%` : '';
      }
    }
    // 고르기: 두 탐정 발밑에 이름(남 한결·여 윤설), 화면 아래에 작게 '선택하세요'(12-10). 내려서면 나타나고, 고르면 곧 걷힌다
    const pa = boot && pair ? ss(win(TL.land + 0.35, TL.pick, t)) * (pair.chosen ? 1 - ss(win(TL.pick, TL.pick + 0.3, t)) : 1) : 0, pon = pa > 0;
    if (ph) { ph.style.opacity = String(pa); if (ph.hidden === pon) ph.hidden = !pon; }
    const nm = $('intro-names');
    if (nm) {
      nm.style.opacity = String(pa); if (nm.hidden === pon) nm.hidden = !pon;
      if (pon) nm.querySelectorAll('[data-k]').forEach((el) => {
        const g = grpOf(el.dataset.k); g.updateMatrixWorld(true);
        g.localToWorld(_v.set(0, -0.04, 0.12)).project(camera);
        el.style.left = `${((_v.x + 1) / 2) * sizeW}px`; el.style.top = `${((1 - _v.y) / 2) * sizeH + 6}px`;
      });
    }
    const sk = $('intro-skip');   // 고를 때는 눌러도 건너뛰지 않으니 '건너뜁니다'를 걷는다
    if(sk)sk.style.visibility=doorReady||boot&&pair&&!going&&t>TL.hop?'hidden':'';
    const veil = $('intro-veil');
    if (veil && !finishing) veil.style.opacity = String(Math.max(1 - appear, ss(win(TL.veil, TL.end, t))));
  }

  // ───────── 돌리기 ─────────
  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    checkSize();
    step(dt);
  }
  // 소리: 착지 쿵, 열쇠가 생길 때 금가루가 모여 쇠가 되는 소리(사락 → 찰칵), 꽂을 때 스르륵, 저절로 딸깍딸깍 철컥, 자물쇠 고리 톱니, 문 삐걱. 문이 열리면 서재 곡을 튼다.
  function cue(a, b) {
    const at = (x, fn) => { if (a < x && b >= x) fn(); }, play = (n) => () => { if (G.Sound) G.Sound.play(n); };
    if (pair) { at(TL.hi5, play('tap')); at(TL.toss, play('pass')); at(TL.catch, play('grip')); }
    at(TL.hop - 0.08, play('coat'));
    at(TL.land, play('land'));
    at(TL.dis, play('brassDust'));
    at(TL.key - 0.77, play('keyform'));
    at(TL.key + 0.025, play('grip'));
    at(TL.insert, play('keyin')); at(TL.twist - 0.11, play('keyturn'));   // 녹음의 첫 찰칵이 열쇠가 돌기 시작할 때
    for (let i = 0; i < 8; i++) at(TL.ring + 0.05 + i * 0.085, play('tick'));
    at(TL.open, play('door'));
    at(TL.open + 0.35, () => { if (G.Music) G.Music.scene('library'); });
    at(TL.veil - 0.2, play('doorclose'));   // 화면이 어두워지며 뒤에서 문이 닫힌다(녹음은 0.8초 뒤에 쿵: 거의 깜깜할 때)
  }
  function step(dt) {
    const before = T;
    if (!heroReady) {
      heroWait += dt;
      // 두 사람 장면을 하려고 다른 탐정까지 기다리는 중이면: 저장된 탐정이 준비된 뒤 3초까지만(늦으면 예전처럼 한 사람만)
      if (pairToken && G.Hero3D && G.Hero3D.ready && (pairWait += dt) > 3) { pairToken = 0; attachHero(); }
      if (heroWait > 8 || !(G.Hero3D && G.Hero3D.load)) { pairToken = 0; attachHero(); }
    } else if (mode === 'boot' || going) {
      let nt = T + dt;
      if (pair && !pair.chosen && nt > TL.pick) nt = Math.max(T, TL.pick);   // 고를 때까지 그대로 기다린다(저절로 고르지 않는다, 12-10)
      const hold=pair?TL.walk-.02:IDLE_T;
      if(!going&&nt>=hold){
        nt=hold;setDoorReady(true);
        reveal=Math.min(reveal+dt,1.45);
      }
      T = nt;
    }
    cue(before, T);
    const w0 = walkT;
    update(T, dt);
    // 구두 소리: 앞발이 땅에 닿을 때마다(걷는 세기가 있을 때만)
    const ph = (w) => Math.floor((w - Math.PI / 2) / Math.PI);
    if (ph(walkT) > ph(w0) && amp > 0.1 && heroReady && G.Sound) G.Sound.play('step');
    renderer.render(scene, camera);
    if (T >= TL.end && !finishing) finish();
  }
  function finish() {
    finishing = true; running = false;
    if (mode === 'boot' && G.Save && G.Save.data && !G.Save.data.introSeen) { G.Save.data.introSeen = true; G.Save.persist(); }
    const fn = after || G.Screens.afterDoor;
    after = null;
    const veil = $('intro-veil');
    if (veil) veil.style.opacity = '1';
    fn();
    if (veil) {   // 서재가 뜨면 0.9초에 걸쳐 걷힌다
      let t0 = 0;
      const fade = (now) => { t0 = t0 || now; const k = Math.min(1, (now - t0) / 900); veil.style.opacity = String(1 - ss(k)); if (k < 1) requestAnimationFrame(fade); };
      requestAnimationFrame(fade);
    }
  }
  // Pause at the door, but let the lights, camera and breathing settle.
  let reveal=0,doorReady=false;
  function setDoorReady(v){
    if(doorReady===v)return;
    doorReady=v;$('screen-intro').classList.toggle('door-ready',v);
  }
  function enter(){
    if(failed){G.Screens.afterDoor();return}
    if(!running||finishing||askOpen||pair&&!pair.chosen)return;
    if(going){skip();return}
    if(!doorReady){
      if(!heroReady||pair||!G.Avatar.saved()||T<.25)return;
      G.Sound?.stopIntro?.();T=IDLE_T;
    }
    go(G.Screens.afterDoor);
  }
  function skip() {
    if (!running || finishing) return;
    const priorTime = T;
    if(going&&T>TL.walk+.25&&T<TL.veil)T=Math.max(T,TL.end-.3);
    if (T > priorTime) G.Sound?.stopIntro?.();
  }
  // 크기: 캔버스가 실제로 화면에 놓인 크기로 맞춘다. 폰을 돌리면 innerWidth/innerHeight 가 늦게 바뀌어 옛 비율로 그린 그림이
  // 새 화면에 늘어나 탐정이 납작해졌다(12-10 사용자: 가로 화면) → 매 장면 크기를 확인해 달라졌으면 다시 맞춘다
  let sizeW = 0, sizeH = 0;
  function resize() {
    if (!renderer) return;
    const cv = renderer.domElement, w = cv.clientWidth || window.innerWidth, h = cv.clientHeight || window.innerHeight;
    if (!w || !h) return;
    sizeW = w; sizeH = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    sizeBar(); makeShots();
  }
  function checkSize() {
    const cv = renderer && renderer.domElement;
    if (cv && cv.clientWidth && cv.clientHeight && (cv.clientWidth !== sizeW || cv.clientHeight !== sizeH)) resize();
  }

  function start(m) {
    try { if (!built) build(); } catch (e) { console.warn('인트로 3D 실패', e); failed = true; }
    mode = m || (booted ? 'title' : 'boot'); booted = true;
    going = false; finishing = false; after = null;
    reveal=0;setDoorReady(mode==='title'||failed);
    $('intro-skip').hidden = !(mode === 'boot' && (G.Save?.data?.introSeen || G.Avatar?.saved()));
    if (failed) { const h = $('intro-head'); if (h) h.style.opacity = '1'; $('intro-load').style.opacity = '0'; return; }
    T = mode === 'title' ? IDLE_T : 0; keyStage = -1; walkT = 0; amp = 0; heroWait = 0;
    heroReady = false;
    clearPair(); pairWait = 0;
    if (G.Hero3D && G.Hero3D.load) {
      if (mode === 'boot' && !G.Avatar.saved() && G.Hero3D.modelOf && G.Hero3D.withModel) {   // 첫 선택 때만 두 탐정을 함께 불러 둔 뒤 바 양 끝에 세운다
        const cur = G.Avatar ? G.Avatar.sex() : 'm', oth = otherOf(cur), tok = pairToken = ++pairSeq;
        Promise.all([G.Hero3D.load(cur), G.Hero3D.load(oth)]).then(([a, b]) => {
          if (!running || pairToken !== tok || heroReady) return;
          pairToken = 0;
          attachHero();
          if (a && b && G.Avatar.sex() === cur && G.Hero3D.owner() === body) setupPair();   // 하나라도 못 불러오면 예전처럼 한 사람만
        });
      } else if (G.Hero3D.ready) attachHero();
      else G.Hero3D.load().then(() => { if (running && !heroReady) attachHero(); });
    } else attachHero();
    resize();
    heroPos(T, prevP);
    if (G.Sound && G.Sound.tryStart) G.Sound.tryStart().then((ok) => { if (ok && G.Music && G.Music.unlock) G.Music.unlock(); });
    if (running) return;
    running = true; last = 0; requestAnimationFrame(frame);
  }
  function stop() {
    setDoorReady(false);G.Sound?.stopIntro?.();
    running = false;
    // 탐정을 불러오는 동안(첫 화면 어둠) 다른 화면으로 넘어가면 어둠 막이 그대로 남아 화면이 새까맣다 → 끝내는 중이 아니면 걷는다
    const vl = $('intro-veil'); if (vl && !finishing) vl.style.opacity = '0';
    clearPair();
    if (G.Hero3D && G.Hero3D.ready) { G.Hero3D.face(FACE0); G.Hero3D.look(null); }
    if (key && key.parent && key.parent !== scene && keyStage === 1) { scene.add(key); key.visible = false; }
    keyStage = -1;
  }
  // 제목 화면 터치: 문으로 걸어가 열고 들어간 뒤 fn()
  function go(fn) {
    if (failed || !running) { fn(); return; }
    if (going) return;
    after = fn; going = true;
    setDoorReady(false);
    $('intro-skip').hidden = false;   // 화면을 누르면 건너뜁니다
  }
  // 영상 찍기: t 초로 바로 건너뛰지 않고 dt 만큼 진행해서 그린다(tools/record_intro.mjs)
  const capture = { step: (dt) => step(dt), get t() { return T; }, view: (p, l) => { camOverride = p ? [p, l] : null; }, render: () => { placeCamera(T); renderer.render(scene, camera); }, get hero() { return hero; },
    get pair() { return pair && { main: pair.mainK, chosen: pair.chosen, gone: pair.gone, keyHost: pair.keyHost }; }, choose: (k) => choosePair(k, true) };
  return { start, stop, go, enter, refreshHero() {}, capture };
})();
