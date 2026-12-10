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

  // ───────── 시간표(초) ─────────
  const TL = {
    // 바가 다 차면(fill) 바 끝에서 모자 챙을 잡아 내리며 화면을 흘깃 보고 씨익(tip) → 몸을 돌려(turn) 모자 정수리를 누른 채 뛰어내린다(hop·land)
    // → 바가 금가루로 흩어져 손에서 열쇠가 되고(dis·key) → 등불이 켜지면(lamp) 문으로 걸어가(walk) 꽂으면(insert) 열쇠가 저절로 딸칵(twist), 문이 열린다(open)
    fill: 4.6, tip: 4.95, turn: 6.6, hop: 7.15, land: 7.65, dis: 7.75, key: 8.8, lookEnd: 9.8,
    lamp: 9.1, walk: 10.35, arrive: 12.45, reach: 12.9, insert: 13.45, twist: 13.95, ring: 14.25,
    seam: 14.7, open: 15.0, enter: 15.7, veil: 17.05, end: 17.85,
  };
  const IDLE_T = 9.85;   // title: 이 시각에 멈춰 서서 기다린다(열쇠는 손에, 몸은 카메라 쪽)
  // 바 차오르기: 빨리, 느리게, 멈칫, 확, 멈칫, 끝(진짜 로딩처럼)
  const FILL = [[0, 0.9, 0, 0.22, io], [0.9, 1.5, 0.22, 0.27, (k) => k], [1.5, 2.25, 0.27, 0.283, (k) => k],
    [2.25, 3.45, 0.283, 0.79, ss], [3.45, 3.85, 0.79, 0.8, (k) => k], [3.85, 4.6, 0.8, 1, io]];
  function fillAt(t) {
    for (const [a, b, v0, v1, e] of FILL) if (t <= b) return lerp(v0, v1, e(win(a, b, t)));
    return 1;
  }
  const MSGS = [[0.25, '사건 파일을 펼치는 중'], [0.5, '돋보기를 닦는 중'], [0.8, '발자국을 따라가는 중'], [0.999, '서재 열쇠를 찾는 중'], [2, '준비 완료']];

  let renderer, scene, camera, envTex = null, built = false, failed = false;
  let running = false, mode = 'boot', booted = false, going = false, finishing = false, after = null;
  let T = 0, clock = 0, last = 0, heroWait = 0, heroReady = false, walkT = 0, amp = 0, shake = 0, doorW0 = null;
  const prevP = new THREE.Vector3(), HP = new THREE.Vector3();
  let bar, barU, sparks, parts, partSeed = [], motes, key, keyStage = -1, keyFlash, hero, body, sprite = null, blob;
  let lamps = [], leafL, leafR, medal, ring, engrave, seams = [], slitPool, shaft, inSpot, inLight, hemi, moon, stage, tipLight, tipGlow, fanMat, glowTex;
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
      return { g, glassM, flame, halo, light, t0: TL.lamp + i * 0.28 };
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
    uniform float uLen, uH, uFill, uDis, uGlint, uTime, uA;
    varying vec2 vP;
    float sdR(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + vec2(r); return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    void main(){
      vec2 p = vP; float hl = uLen * 0.5, hh = uH * 0.5;
      float din = sdR(p, vec2(hl, hh), hh), dout = din - 0.02, aa = 0.004;
      float dx = -hl - 0.05 + (uLen + 0.1) * uDis;
      if (uDis > 0.0 && p.x < dx) discard;
      float burn = uDis > 0.0 ? 1.0 - smoothstep(0.0, 0.09, p.x - dx) : 0.0;
      vec3 c = vec3(1.0, 0.7, 0.28); float a = exp(-max(dout, 0.0) * 26.0) * (0.1 + 0.45 * uFill) * step(0.0, dout) * 0.7;
      float inRim = smoothstep(aa, -aa, dout);
      vec3 rim = mix(vec3(0.5, 0.33, 0.12), vec3(1.0, 0.88, 0.56), clamp(p.y / uH + 0.6, 0.0, 1.0));
      c = mix(c, rim, inRim); a = mix(a, 1.0, inRim);
      float inT = smoothstep(aa, -aa, din);
      vec3 tr = mix(vec3(0.02, 0.025, 0.04), vec3(0.07, 0.08, 0.11), smoothstep(-hh, hh, p.y)) * (0.6 + 0.4 * smoothstep(0.0, -0.03, din));
      c = mix(c, tr, inT);
      float fx = -hl + uLen * uFill;
      float inF = inT * smoothstep(fx + 0.004, fx - 0.004, p.x) * step(0.0005, uFill);
      float vy = p.y / hh;
      vec3 gold = mix(vec3(0.72, 0.4, 0.1), vec3(1.0, 0.8, 0.4), 1.0 - abs(vy) * 0.85);
      gold *= 0.7 + 0.3 * smoothstep(-hl, fx, p.x);
      gold += vec3(0.07, 0.05, 0.015) * (0.5 + 0.5 * sin((p.x - p.y * 0.9) * 55.0 - uTime * 5.0));
      gold += vec3(1.0, 0.9, 0.7) * exp(-abs(p.x - fx) * 28.0) * 0.75;
      c = mix(c, gold, inF);
      c += vec3(0.22) * inT * smoothstep(hh * 0.1, hh * 0.5, p.y) * smoothstep(hh * 0.95, hh * 0.55, p.y);
      float gx = -hl - 0.4 + (uLen + 0.8) * uGlint;
      c += vec3(1.0, 0.95, 0.8) * exp(-pow(p.x + p.y * 0.6 - gx, 2.0) * 60.0) * step(0.001, uGlint) * step(uGlint, 0.999) * inRim;
      c += vec3(1.0, 0.62, 0.22) * burn * 1.6 * inRim;
      gl_FragColor = vec4(c, a * uA);
    }`;
  function buildBar() {
    barU = { uLen: { value: BAR_L }, uH: { value: BAR_H }, uFill: { value: 0 }, uDis: { value: 0 }, uGlint: { value: 0 }, uTime: { value: 0 }, uA: { value: 1 } };
    bar = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: barU, vertexShader: BAR_VS, fragmentShader: BAR_FS, transparent: true, depthWrite: false, extensions: { derivatives: true },
    }));
    bar.position.set(0, BAR_Y - BAR_H / 2, BAR_Z + 0.1); bar.renderOrder = 2; scene.add(bar);
    tipLight = new THREE.PointLight(0xffb44d, 0, 2.2, 1.5); scene.add(tipLight);
    tipGlow = glowSprite(0xffc870, 0.5, scene, 0);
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
  }
  function sizeBar() {
    BAR_L = camera.aspect < 0.8 ? 2.3 : 3.4;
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
    hero2 = new THREE.Group(); body2 = new THREE.Group(); hero2.add(body2); scene.add(hero2);   // 고르기 동안 옆에 서는 다른 탐정
    window.addEventListener('resize', resize);
    $('screen-intro').addEventListener('pointerdown', pickTap, true);   // 탐정을 누르면 고르기(건너뛰기보다 먼저 받아 막는다)
    $('screen-intro').addEventListener('pointerdown', skip);
    built = true;
  }

  // 다른 화면(서재·방)의 렌더러가 같은 VRM 재질을 그리면 three r128 이 재질(ShaderMaterial)의 빛 uniform 배열을 그 렌더러 것으로
  // 바꿔 놓아 이 화면 그리기가 깨진다(shadowBias of undefined, 서재 → 처음). 탐정을 붙일 때마다 이 렌더러가 빛 배열을 다시 걸게 한다.
  // (material.needsUpdate 로는 안 된다: 같은 프로그램·같은 빛 상태면 r128 은 빛 배열을 다시 걸지 않고 돌아간다)
  function freshMats(v) {
    if (v && renderer) v.scene.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { renderer.properties.get(m).lightsStateVersion = -1; }); });
  }

  // 탐정: VRM 을 빌려 오거나(없으면 평면 그림)
  function attachHero() {
    if (G.Hero3D && G.Hero3D.ready && G.Hero3D.attach(body)) { freshMats(G.Hero3D.model()); heroReady = true; if (sprite) sprite.visible = false; return; }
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
    sprite.visible = true; heroReady = true;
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
    LAND.set(xe - 0.38, 0, BAR_Z + 0.62); CTRL.set(LAND.x * 0.55, 0, 1.9);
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
  const _x2 = new THREE.Vector3(), _z2 = new THREE.Vector3(), _hw = new THREE.Quaternion(), _F = new THREE.Vector3(), _U = new THREE.Vector3(), _L = new THREE.Vector3();

  function poseHero(t, dt) {
    const vrm = G.Hero3D && G.Hero3D.ready && G.Hero3D.owner() === body, boot = mode === 'boot';
    // 걷기 세기: 앞뒤 순간의 속도(고르기 동안은 실제로 움직인 빠르기)
    heroPos(t - 0.06, _a); heroPos(t + 0.06, _b);
    const sp = pick && !pick.caught ? (pick.st === 'wait' ? 0 : pick.sp) : Math.hypot(_b.x - _a.x, _b.z - _a.z) / 0.12;
    const hop = t > TL.hop - 0.2 && t < TL.land + 0.25;
    amp += ((hop ? 0 : clamp(sp / 0.45, 0, 1)) - amp) * Math.min(1, dt * 7);
    _a.copy(hero.position);   // = heroPos(t) (고르기 동안은 그 자리)
    const moved = Math.hypot(_a.x - prevP.x, _a.z - prevP.z);
    const doorWalk = t >= TL.walk && t < TL.arrive;
    if (doorWalk) {   // 착지한 곳에서 문까지는 성큼성큼 딱 세 걸음(구두 소리 세 번)
      if (doorW0 === null) doorW0 = Math.ceil(walkT / Math.PI) * Math.PI;
      walkT = doorW0 + trap(win(TL.walk, TL.arrive, t)) * 3 * Math.PI;
    } else if (moved < 0.5) walkT += moved * (t < TL.hop ? 10.5 : 7.5);   // 바 위에서는 종종걸음(또각또각)
    if (t < TL.walk) doorW0 = null;
    prevP.copy(_a);
    // 뛰기 전 웅크림, 착지: 무릎을 깊게 굽혀 받고(0.12초) 천천히 일어선다(0.6초)
    const crouch = bump(win(TL.hop - 0.3, TL.hop + 0.04, t)) * 0.65;
    const squat = t < TL.land ? 0 : t < TL.land + 0.12 ? ss((t - TL.land) / 0.12) : 1 - ss(win(TL.land + 0.12, TL.land + 0.72, t));
    const bend = Math.max(crouch, squat);
    body.position.y = (1 - Math.abs(Math.sin(walkT))) * 0.025 * amp - bend * 0.24;
    // 바 끝에서: 모자 챙을 잡아 살짝 내리고, 화면 쪽을 흘깃 보며 입꼬리를 올린다 → 그 손으로 모자 정수리를 누르고 뛴다
    const g0 = TL.tip;
    const grab = boot ? ss(win(g0, g0 + 0.32, t)) * (1 - ss(win(g0 + 1.45, g0 + 1.75, t))) : 0;
    const pull = boot ? ss(win(g0 + 0.3, g0 + 0.62, t)) * (1 - ss(win(g0 + 1.5, g0 + 1.85, t))) : 0;
    const glance = boot ? ss(win(g0 + 0.28, g0 + 0.66, t)) * (1 - ss(win(g0 + 1.6, g0 + 2.0, t))) : 0;
    const smirk = boot ? ss(win(g0 + 0.55, g0 + 0.85, t)) * (1 - ss(win(g0 + 1.55, g0 + 1.85, t))) : 0;
    const press = boot ? ss(win(g0 + 1.45, g0 + 1.8, t)) * (1 - ss(win(TL.land + 0.35, TL.land + 0.75, t))) : 0;
    if (!vrm) { if (sprite) sprite.material.rotation = Math.sin(walkT) * 0.04 * amp; return; }
    const pl = pickLook(), fem = G.Hero3D.kind === 'f';
    G.Hero3D.face(smirkFace(G.Hero3D.kind, Math.max(smirk, pl ? pl.s : 0)));
    G.Hero3D.look(glance > 0.35 || (pl && pl.head > 0.15) ? camera : null);
    G.Hero3D.pose(dt, walkT, amp, clock, doorWalk ? 1.6 : 1);
    const tuck = bump(win(TL.hop, TL.land, t));
    if (bend > 0 || tuck > 0) {   // 무릎을 굽히면 엉덩이가 내려가고(위 body.y) 몸은 앞으로 숙여 균형을 잡는다
      const k = Math.max(bend, tuck * 0.6);
      ['leftUpperLeg', 'rightUpperLeg'].forEach((n) => { hb(n).rotation.x += 0.78 * k; });
      ['leftLowerLeg', 'rightLowerLeg'].forEach((n) => { hb(n).rotation.x -= 1.5 * k; });
      ['leftFoot', 'rightFoot'].forEach((n) => { hb(n).rotation.x += 0.7 * k; });
      hb('spine').rotation.x -= 0.28 * bend; hb('chest').rotation.x -= 0.1 * bend;
      hb('leftUpperArm').rotation.x += 0.35 * bend; hb('leftUpperArm').rotation.z -= 0.25 * tuck;
    }
    hero.updateMatrixWorld(true);
    const head = hb('head'), uA = hb('rightUpperArm'), lA = hb('rightLowerArm'), hand = hb('rightHand');
    // 손가락: 열쇠를 쥐는 동안 주먹, 챙을 잡을 땐 반쯤
    const hold = ss(win(TL.key - 0.05, TL.key + 0.25, t)) * (1 - ss(win(TL.insert + 0.25, TL.insert + 0.5, t)));
    const pinchG = ss(win(TL.reach - 0.05, TL.reach + 0.35, t)), pinch = pinchG * (1 - ss(win(TL.insert + 0.25, TL.insert + 0.5, t)));
    setGrip(pinchG);
    if (grab > 0 || press > 0) {   // 챙을 잡을 땐 반쯤, 정수리를 누를 땐 편 손
      const g = Math.max(grab, press);
      G.Hero3D.hand('r', lerp(0.35, grab > press ? 0.62 : 0.15, g), lerp(0.5, 0.5, g), press > grab ? { thumb: mixTh(TH_FIST, TH_FLAT, press) } : undefined);
    } else {
      const fk = lerp(0.35, 1, hold), per = [lerp(fk, 0.72, pinch), lerp(fk, 0.95, pinch), lerp(fk, 1.0, pinch), lerp(fk, 1.05, pinch)];
      G.Hero3D.hand('r', fk, lerp(0.5, 0.9, hold), pinch > 0 ? { per, thumb: mixTh(TH_FIST, TH_PINCH, pinch) } : undefined);
    }
    hero.updateMatrixWorld(true);
    // 고개: 흘깃(카메라 쪽), 챙을 내리며 살짝 숙인다
    if (glance > 0) aim(head, null, _v.copy(camera.position).sub(head.getWorldPosition(_b)), glance * 0.72);
    if (pl && pl.head > 0) aim(head, null, _v.copy(camera.position).sub(head.getWorldPosition(_b)), pl.head);   // 고르기: 플레이어(카메라) 쪽을 본다
    if (pull > 0) { head.rotateX(-0.14 * pull); head.updateMatrixWorld(true); }
    if (fem && smirk > 0) { head.rotateX(0.1 * smirk); head.rotateZ(0.06 * smirk); head.updateMatrixWorld(true); }   // 여자 탐정: 턱을 살짝 들고 고개를 갸웃(도도하게)
    if (grab > 0) {   // 손목은 챙 앞 오른쪽, 손가락은 챙 위로 왼쪽을 향해, 엄지는 챙 밑
      head.getWorldQuaternion(_hw); head.getWorldPosition(_b);
      _F.set(0, 0, -1).applyQuaternion(_hw); _U.set(0, 1, 0).applyQuaternion(_hw); _L.set(-1, 0, 0).applyQuaternion(_hw);
      _x2.copy(_L).multiplyScalar(0.85).addScaledVector(_F, 0.4).addScaledVector(_U, -0.2);
      _z2.copy(_U).multiplyScalar(0.75).addScaledVector(_F, 0.35);
      const brim = _b.addScaledVector(_F, 0.17).addScaledVector(_U, 0.15).addScaledVector(_L, -0.03);
      const W = brim.addScaledVector(_x2.clone().normalize(), -0.075);
      ikArm(uA, lA, hand, W, _a.copy(heroSpace(-0.9, -0.6, 0.2)), grab);
      orientHand(hand, _x2, _z2, grab);
    }
    if (press > 0) {   // 모자 정수리를 손바닥으로 푹 누른다(뛰어내릴 때 날아가지 않게)
      head.getWorldQuaternion(_hw); head.getWorldPosition(_b);
      _F.set(0, 0, -1).applyQuaternion(_hw); _U.set(0, 1, 0).applyQuaternion(_hw);
      const crown = _b.addScaledVector(_U, 0.27 - 0.02 * press).addScaledVector(_F, 0.02);
      _x2.copy(_F); _z2.copy(_F).cross(_U);
      const W = crown.addScaledVector(_F, -0.06).addScaledVector(_U, 0.035);
      ikArm(uA, lA, hand, W, _a.copy(heroSpace(-1, -0.2, -0.3)), press);
      orientHand(hand, _x2, _z2, press);
    }
    // 열쇠를 들어 본다(날이 위로)
    const look = ss(win(TL.key - 0.15, TL.key + 0.3, t)) * (1 - ss(win(TL.lookEnd - 0.4, TL.lookEnd, t)));
    if (look > 0) {
      const W = _b.copy(hero.position).add(heroSpace(-0.1, 1.18, 0.3)), pole = _a.copy(heroSpace(-0.7, -1, -0.3));
      ikArm(uA, lA, hand, W, pole, look);
      _x2.copy(heroSpace(0.75, 0.1, 0.6)); _z2.set(0, -1, 0);
      orientHand(hand, _x2, _z2, look);
      aim(head, null, _v.copy(key.getWorldPosition(_b)).sub(head.getWorldPosition(_a)), look * 0.8);
    }
    // 자물쇠: 쥔 열쇠를 구멍 앞에 맞추고(손이 열쇠를 따라간다) → 밀어 넣고 → 손목째 돌린 뒤 놓는다
    const reach = ss(win(TL.reach, TL.reach + 0.45, t)) * (1 - ss(win(TL.insert + 0.3, TL.insert + 0.75, t)));
    if (reach > 0) {   // 꽂고 나면 손을 뗀다(열쇠는 저절로 돈다)
      _kp.copy(LOCK).add(_w.set(0, 0, lerp(0.15, 0.03, ss(win(TL.insert, TL.insert + 0.25, t))))); _kq.identity();
      handFromKey(_kp, _kq);
      ikArm(uA, lA, hand, _hp, _a.copy(heroSpace(-0.8, -1, 0)), reach);
      worldQuat(hand, _hq3, reach);
      aim(head, null, _v.copy(LOCK).sub(head.getWorldPosition(_a)), reach * 0.5);
    }
  }

  // 열쇠가 어디 붙는가: 0 없음, 1 손(주먹 안), 3 자물쇠(문짝과 함께 열린다)
  function placeKey(t) {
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

  // ───────── 탐정 고르기(앱을 켤 때만) ─────────
  // 바가 차는 동안 두 탐정이 바 왼쪽 끝에 나란히 서서(저장된 탐정이 늘 서던 자리, 다른 탐정은 그 오른쪽 조금 뒤) 숨 쉬며 카메라를 본다.
  // 누른 탐정은 카메라를 흘깃 보고 살짝 웃은 뒤 바 위를 걸어 차오르는 끝을 따라잡고, 다른 탐정은 뒷걸음쳐 어둠(안개) 속으로 사라진다.
  // 아무도 안 누르면 PICK_AUTO 에 저장된 탐정이 저절로 간다. 둘 중 하나라도 못 불러오면 예전처럼 한 사람만(글귀 없이).
  // 고른 탐정이 바 끝에 닿기 전에 바가 다 차면 시각 T 는 TL.fill 에서 기다린다(100% · 준비 완료) → 그 뒤는 예전 시간표 그대로.
  const PICK_AUTO = TL.fill - 0.4, PICK_GAP = 0.6, PICK_BACK = 0.08;   // 바는 납작한 판이라 많이 뒤에 서면 떠 보인다
  let pick = null, pickHold = 0, pickToken = 0, pickSeq = 0, pickWait = 0, hero2 = null, body2 = null, blink2 = 0, blinkT2 = 1.3, camFX = 0, camLag = false;
  // 탐정별 씨익(바 끝에서 모자 챙을 잡을 때·고른 순간): 남자는 예전 그대로, 여자는 입을 다문 반쪽 미소에 눈을 가늘게, 눈썹을 살짝 내린 도도한 얼굴
  const SMIRK = {
    m: (s) => ({ fun: s * 0.62, blink_l: s * 0.12 }),
    f: (s) => ({ fun: s * 0.5, angry: s * 0.45, blink_l: s * 0.5, blink_r: s * 0.26 }),   // angry 는 눈썹을 내리지만 입꼬리를 눌러 0.6 넘으면 웃음이 사라진다(12-10 맞춤)
  };
  const FACE0 = { fun: 0, joy: 0, angry: 0, blink_l: 0, blink_r: 0 };
  const smirkFace = (k, s) => Object.assign({}, FACE0, (SMIRK[k] || SMIRK.m)(s));
  const slotX = (s) => -BAR_L / 2 + 0.12 + (s ? PICK_GAP : 0);
  const slotZ = (s) => BAR_Z - (s ? PICK_BACK : 0);
  const slotYaw = (s) => (s ? -0.22 : 0.32);   // 서로 조금 마주 보게
  function setupPick(other) {
    const v = G.Hero3D.modelOf(other);
    if (!v) return;
    freshMats(v);
    if (v.scene.parent) v.scene.parent.remove(v.scene);
    body2.add(v.scene);
    pick = { st: 'wait', other, cSlot: 0, oSlot: 1, tc: 0, auto: false, cx: slotX(0), cz: slotZ(0), v: 0, sp: 0, caught: false, gone: false, wT2: 0, o2: new THREE.Vector3(slotX(1), BAR_Y, slotZ(1)) };
    hero2.position.copy(pick.o2); hero2.rotation.y = slotYaw(1); body2.position.set(0, 0, 0);
  }
  function choose(k, auto) {
    if (!pick || pick.st !== 'wait') return;
    const cur = G.Avatar.sex();
    pick.st = 'go'; pick.tc = clock; pick.auto = !!auto; pick.v = 0; pick.sp = 0;
    if (k !== cur && G.Hero3D.modelOf(k)) {   // 옆에 선 탐정을 골랐다: 두 모델이 서로 그룹을 바꾼다(고른 쪽이 body)
      G.Avatar.save(k);
      G.Hero3D.attach(body);
      body2.add(G.Hero3D.modelOf(cur).scene);
      pick.other = cur; pick.cSlot = 1; pick.oSlot = 0;
    } else { pick.cSlot = 0; pick.oSlot = 1; }
    pick.cx = slotX(pick.cSlot); pick.cz = slotZ(pick.cSlot);
    pick.o2.set(slotX(pick.oSlot), BAR_Y, slotZ(pick.oSlot));
    prevP.set(pick.cx, BAR_Y, pick.cz);
    if (!auto && G.FX) G.FX.tick();
  }
  function dropOther() {   // 다른 탐정을 장면에서 뺀다(표정·눈길은 되돌려 둔다)
    if (!pick || pick.gone) return;
    pick.gone = true;
    const v = G.Hero3D.modelOf(pick.other);
    if (v) {
      G.Hero3D.withModel(pick.other, () => { G.Hero3D.face(FACE0); G.Hero3D.look(null); });
      if (v.scene.parent === body2) body2.remove(v.scene);
    }
  }
  function clearPick() { if (pick) dropOther(); pick = null; }
  // 고르기 동안 탐정 자리: update 가 heroPos 로 정한 HP·hero 를 덮어쓴다
  function pickPlace(t, dt) {
    if (pick.st === 'wait' && t >= PICK_AUTO) choose(G.Avatar.sex(), true);
    if (pick.st !== 'wait' && !pick.caught && t > TL.fill + 0.05) { pick.caught = true; dropOther(); }   // 건너뛰기
    if (pick.st === 'wait') {
      pick.cx = slotX(0); pick.cz = slotZ(0); pick.o2.set(slotX(1), BAR_Y, slotZ(1));
      HP.set(pick.cx, BAR_Y, pick.cz); hero.position.copy(HP); hero.rotation.y = slotYaw(0);
      hero2.position.copy(pick.o2); hero2.rotation.y = slotYaw(1);
      return;
    }
    const e = clock - pick.tc;
    if (!pick.caught) {
      const x0 = pick.cx, z0 = pick.cz, go = pick.auto ? 0.15 : 0.6;
      pick.cz = lerp(slotZ(pick.cSlot), BAR_Z, ss(win(0.1, 0.55, e)));   // 옆자리였으면 바 가운데 줄로 한 걸음
      const target = barX(t), d = target - pick.cx;
      if (e > go && d > 0.005 && pick.ahead) pick.cx = target;   // 기다리던 자리를 끝이 막 지나갔다: 예전처럼 끝을 따라 걷기 시작
      else if (e > go && d > 0.005) {   // 차오르는 끝을 따라잡는다(빠른 걸음, 닿을 때 늦춘다)
        const vb = Math.max(0, (target - barX(t - dt)) / Math.max(dt, 1e-3)), A = 3.2;
        pick.v = Math.min(pick.v + A * dt, Math.max(vb, Math.min(1.45, vb + Math.sqrt(2 * A * d))));
        pick.cx = Math.min(target, pick.cx + pick.v * dt);
      } else if (e > go) pick.v = 0;   // 끝이 아직 뒤에 있으면 그 자리에서 기다린다
      pick.ahead = e > go && target - pick.cx <= 0.005;
      if (e > go + 0.15 && e > 0.55 && Math.abs(target - pick.cx) <= 0.005) pick.caught = true;   // 이제부터는 예전처럼 바 끝을 따라 걷는다
      pick.sp = dt > 0 ? Math.hypot(pick.cx - x0, pick.cz - z0) / dt : 0;
      if (!pick.caught) {
        HP.set(pick.cx, BAR_Y, pick.cz); hero.position.copy(HP);
        hero.rotation.y = lerp(slotYaw(pick.cSlot), Math.PI / 2, ss(win(go - 0.25, go + 0.15, e)));
      }
    }
    // 다른 탐정: 뒷걸음쳐 어둠 속으로(0.7초) → 빠진다
    if (!pick.gone) {
      const k = out3(win(0, 0.7, e)), side = pick.oSlot ? 1 : -1;
      const px = hero2.position.x, pz = hero2.position.z;
      // 물러나는 만큼 조금 낮춘다: 카메라가 내려다보므로 그래야 발이 바 윗줄에 붙어 보인다(뒤쪽 허공에 떠 보이지 않게)
      hero2.position.set(pick.o2.x + side * 0.3 * k, BAR_Y - 0.155 * 1.7 * k, pick.o2.z - 1.7 * k);
      hero2.rotation.y = slotYaw(pick.oSlot) + side * 0.25 * k;
      pick.wT2 -= Math.hypot(hero2.position.x - px, hero2.position.z - pz) * 6;   // 뒷걸음(걸음 위상을 거꾸로)
      if (e > 0.75) dropOther();
    }
    if (pick.caught && pick.gone) pick = null;   // 고르기 끝
  }
  // 고르기 동안 본 탐정의 눈길·미소: head = 고개를 카메라로 돌리는 무게, s = 씨익 세기
  function pickLook() {
    if (!pick || pick.caught) return null;
    if (pick.st === 'wait') return { head: 0.3, s: 0.15 };
    const e = clock - pick.tc;
    if (pick.auto) { const k = 1 - ss(win(0, 0.3, e)); return { head: 0.3 * k, s: 0.15 * k }; }
    const k = ss(win(0, 0.18, e)) * (1 - ss(win(0.75, 1.05, e)));
    return { head: lerp(0.3, 0.75, k) * (1 - ss(win(0.75, 1.05, e))), s: Math.max(0.15 * (1 - k), 0.7 * k) * (1 - ss(win(0.8, 1.05, e))) };
  }
  // 다른 탐정의 숨쉬기·깜빡임·눈길(본 탐정과 같은 깜빡임 시계를 쓰지 않게 pose 는 dt 0 으로 부르고, 깜빡임·update 는 따로)
  function poseOther(dt) {
    const k = pick.other, v = G.Hero3D.modelOf(k);
    if (!v || v.scene.parent !== body2) return;
    const e = pick.st === 'wait' ? -1 : clock - pick.tc;
    const watch = e < 0 ? 1 : 1 - ss(win(0, 0.25, e));
    const amp2 = e < 0 ? 0 : 0.85 * bump(win(0, 0.8, e));
    hero2.updateMatrixWorld(true);
    G.Hero3D.withModel(k, () => {
      G.Hero3D.face(smirkFace(k, 0.15 * watch));
      G.Hero3D.look(watch > 0.5 ? camera : null);
      G.Hero3D.pose(0, pick.wT2, amp2, clock + 2.1);
      if (watch > 0) {
        hero2.updateMatrixWorld(true);
        const h = G.Hero3D.bone('head');
        aim(h, null, _v.copy(camera.position).sub(h.getWorldPosition(_b)), 0.3 * watch);
      }
    });
    blinkT2 -= dt; if (blinkT2 < 0) { blink2 = 0.16; blinkT2 = 2.4 + Math.random() * 3; }
    let bv = 0; if (blink2 > 0) { blink2 -= dt; bv = Math.sin((Math.max(0, blink2) / 0.16) * Math.PI); }
    try { v.blendShapeProxy.setValue(THREE.VRMSchema.BlendShapePresetName.Blink, bv); } catch (er) { /* 표정 없음 */ }
    v.update(dt);
  }
  // 누른 곳에서 가장 가까운 탐정(발~머리 위 선분까지 화면 거리, 넉넉한 반경 안에서)을 고른다. 고르면 건너뛰기로 넘기지 않는다.
  const _s1 = new THREE.Vector3(), _s2 = new THREE.Vector3();
  function pickTap(ev) {
    if (!pick || pick.st !== 'wait' || !running || !heroReady || finishing) return;
    const r = renderer.domElement.getBoundingClientRect();
    const scr = (p) => [r.left + ((p.x + 1) / 2) * r.width, r.top + ((1 - p.y) / 2) * r.height];
    let best = null, bd = Math.max(56, Math.min(r.width, r.height) * 0.17);
    [[G.Avatar.sex(), hero], [pick.other, hero2]].forEach(([k, grp]) => {
      grp.updateMatrixWorld(true);
      const [ax, ay] = scr(grp.localToWorld(_s1.set(0, 0.1, 0)).project(camera)), [bx, by] = scr(grp.localToWorld(_s2.set(0, 1.75, 0)).project(camera));
      const dx = bx - ax, dy = by - ay, u = clamp(((ev.clientX - ax) * dx + (ev.clientY - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      const dist = Math.hypot(ev.clientX - (ax + dx * u), ev.clientY - (ay + dy * u));
      if (dist < bd) { bd = dist; best = k; }
    });
    if (!best) return;
    ev.stopImmediatePropagation(); ev.stopPropagation();
    choose(best, false);
  }

  // ───────── 카메라 ─────────
  function makeShots() {
    const a = camera.aspect, w = clamp((a - 0.5) / (1.5 - 0.5), 0, 1);
    camera.fov = lerp(50, 38, w); camera.updateProjectionMatrix();
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const dA = Math.max((BAR_L / 0.8) / (2 * tan * a), 1.75 / (lerp(0.36, 0.3, w) * 2 * tan));
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const mix = (p, l) => V(lerp(p[0], l[0], w), lerp(p[1], l[1], w), lerp(p[2], l[2], w));
    const dB = Math.max(4.7 / (2 * tan * a), 6.2 / (2 * tan));
    shots.A = { p: V(0, BAR_Y + lerp(0.85, 1.6, w), BAR_Z + dA), l: V(0, BAR_Y + lerp(0.58, 1.45, w), BAR_Z) };   // 가로 화면은 제목 밑으로 바를 내린다
    shots.B = { p: mix([0, 1.85, dB], [0, 2.4, dB]), l: mix([0, 2.15, 0], [0, 1.75, 0]) };
    shots.C = { p: mix([1.3, 1.95, 2.7], [1.55, 1.9, 2.5]), l: mix([-0.05, 1.32, 0], [-0.1, 1.3, 0]) };
    shots.K = { p: mix([0.9, 1.45, 1.1], [0.95, 1.45, 0.95]), l: V(-0.05, LOCK.y - 0.03, DZ) };
    shots.D = { p: mix([0.22, 1.8, 3.9], [0.25, 1.85, 3.6]), l: V(0, 1.55, -2) };
    shots.E = { p: V(0, 1.62, 0.15), l: V(0, 1.55, -4) };
    shots.F = shots.F || { p: V(0, 0, 0), l: V(0, 0, 0) };   // 바 위의 탐정 상반신(매 장면 탐정을 따라 정한다)
  }
  const CAM = [[0, 'A'], [4.75, 'A'], [5.25, 'F'], [6.7, 'F'], [7.1, 'A'], [8.9, 'A'], [11.05, 'B'], [11.25, 'B'], [12.95, 'C'], [13.2, 'C'], [13.65, 'K'], [14.7, 'K'], [15.5, 'D'], [15.75, 'D'], [17.9, 'E']];
  const _cp = new THREE.Vector3(), _cl = new THREE.Vector3();
  let camOverride = null;   // 확인용(capture.view)
  function placeCamera(t) {
    if (camOverride) { camera.position.set(...camOverride[0]); camera.lookAt(...camOverride[1]); return; }
    const nm = (s) => (mode === 'title' && s === 'A' ? 'B' : s);
    let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
    const [t0, s0] = CAM[i], [t1, s1] = CAM[i + 1], k = io(win(t0, t1, t));
    const A = shots[nm(s0)], B = shots[nm(s1)];
    _cp.lerpVectors(A.p, B.p, k); _cl.lerpVectors(A.l, B.l, k);
    if (t < TL.lamp && mode === 'boot') _cp.z -= t * 0.05;   // 차오르는 동안 아주 조금 다가간다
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
    bar.visible = boot && t < TL.dis + 0.5;
    const tipX = -BAR_L / 2 + BAR_L * f;
    tipLight.position.set(tipX, BAR_Y + 0.05, BAR_Z + 0.25);
    tipLight.intensity = bar.visible ? (f > 0 ? 0.9 : 0.2) * (1 - barU.uDis.value) : 0;
    tipGlow.position.set(tipX, BAR_Y - BAR_H / 2, BAR_Z + 0.12);
    tipGlow.material.opacity = bar.visible && f > 0.003 && f < 0.999 ? 0.55 + 0.15 * Math.sin(clock * 9) : 0;
    tipGlow.scale.setScalar(0.42 + 0.06 * Math.sin(clock * 7));
    // 불티
    {
      const P = sparks.geometry.attributes.position, C = sparks.geometry.attributes.color, n = P.count, per = 0.9, ts = t + pickHold;   // 바가 다 찬 채 기다리는 동안에도 불티는 떨어져 사라진다
      for (let i = 0; i < n; i++) {
        const age = ((ts - (i / n) * per) % per + per) % per, born = ts - age, ok = boot && born > 0.05 && born < TL.fill;
        if (!ok) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
        const bx = -BAR_L / 2 + BAR_L * fillAt(born), s = (i * 7.31) % 1;
        P.setXYZ(i, bx + (s - 0.5) * 0.08 - age * 0.12, BAR_Y - 0.02 + age * (0.35 + s * 0.4) - age * age * 0.3, BAR_Z + 0.14 + (s - 0.5) * 0.1);
        const v = (1 - age / per) * 0.9; C.setXYZ(i, v, v * 0.75, v * 0.4);
      }
      P.needsUpdate = true; C.needsUpdate = true;
    }
    // 탐정
    heroPos(t, HP);
    hero.position.copy(HP);
    hero.rotation.y = heroYaw(t);
    if (pick) pickPlace(t, dt);   // 고르기 동안은 고르기 자리로
    placeKey(t);
    poseHero(t, dt);
    if (pick && !pick.gone) poseOther(dt);
    blob.position.set(HP.x, stepY(HP.z) + 0.006, HP.z);
    blob.visible = t > TL.hop + 0.05; blob.material.opacity = 0.75 * ss(win(TL.hop, TL.land, t));
    // 금가루: 바에서 일어나 소용돌이치며 손으로
    {
      const P = parts.geometry.attributes.position, C = parts.geometry.attributes.color;
      const handP = key.visible || t > TL.dis ? (heroReady && G.Hero3D.ready && G.Hero3D.owner() === body ? hb('rightHand').localToWorld(_b.copy(GRIP_P)) : _b.copy(hero.position).add(_w.set(-0.24, 1.0, 0.16))) : _b.set(0, 0, 0);
      for (let i = 0; i < P.count; i++) {
        const s = partSeed[i], born = TL.dis + s.u * 0.45 + s.d, end = TL.key - 0.02 + s.d * 0.4;
        if (!boot || t < born || t > end + 0.05) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
        const k = win(born, end, t), e = k * k * (3 - 2 * k);
        const sx = -BAR_L / 2 + BAR_L * s.u, sy = BAR_Y - BAR_H / 2 + s.v * BAR_H, sz = BAR_Z + 0.1;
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
    const lit = boot ? ss(win(TL.lamp - 0.15, TL.lamp + 1.1, t)) : 1;
    hemi.intensity = lerp(0.04, 0.42, lit);
    moon.intensity = lerp(0, 0.42, lit);
    stage.intensity = lerp(1.25, 0.25, lit);
    stage.position.set(hero.position.x * 0.5 + 0.6, 5.5, BAR_Z + 4.2);
    lamps.forEach((L, i) => {
      const k = boot ? win(L.t0, L.t0 + 0.55, t) : 1, on = k >= 1 ? 1 : k * (1 + 0.8 * bump(k));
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
    // 바 위에서는 카메라가 탐정을 조금 따라간다(고르기에서 자리가 바뀌면 부드럽게 옮겨 가고, 따라잡으면 예전처럼 딱 붙는다)
    if (pick) camLag = true;
    if (camLag && !pick && Math.abs(camFX - HP.x) < 0.002) camLag = false;
    camFX = camLag ? camFX + (HP.x - camFX) * Math.min(1, dt * 5) : HP.x;
    shots.A.p.x = shots.A.l.x = camFX * 0.3;
    const wF = clamp((camera.aspect - 0.5) / 1.0, 0, 1);
    shots.F.l.set(HP.x + 0.05, HP.y + lerp(1.4, 1.5, wF), HP.z); shots.F.p.set(HP.x + 0.55, HP.y + 1.5, HP.z + lerp(1.6, 1.9, wF));
    const close = boot ? ss(win(4.75, 5.25, t)) * (1 - ss(win(6.7, 7.1, t))) : 0;   // 가까이 볼 때는 글자를 걷는다
    placeCamera(t);
    // 안개: 불이 켜지기 전에는 탐정 바로 뒤부터 짙게(가까이 찍어도 문이 보이지 않게)
    const fogK = boot ? ss(win(TL.lamp - 0.3, TL.lamp + 1.4, t)) : 1, dH = camera.position.distanceTo(HP);
    scene.fog.near = lerp(dH + 0.45, 14, fogK); scene.fog.far = lerp(dH + 1.6, 40, fogK);
    // 글자: 제목, 로딩 문구·숫자, 버튼, 베일
    const head = $('intro-head');
    if (head) head.style.opacity = boot ? String(ss(win(0, 0.6, t)) * (1 - ss(win(TL.walk + 0.4, TL.walk + 1.2, t))) * (1 - close)) : String(1 - ss(win(IDLE_T + 0.1, IDLE_T + 0.7, t)));
    const ld = $('intro-load'), ph = $('intro-pick');
    if (ld) {
      const a = boot ? ss(win(0.1, 0.5, t)) * (1 - ss(win(TL.fill + 0.4, TL.fill + 0.9, t))) * (1 - close) : 0;
      ld.style.opacity = String(a);
      // 고르기 글귀: 로딩 문구 바로 밑에 작게(고르면 곧 걷힌다)
      const pa = pick && pick.st === 'wait' ? a * ss(win(0.35, 0.9, t)) : pick && !pick.caught ? a * (1 - ss(win(0, 0.3, clock - pick.tc))) : 0;
      if (ph) { const on = pa > 0; ph.style.opacity = String(pa); if (ph.hidden === on) ph.hidden = !on; }
      if (a > 0) {
        _v.set(0, BAR_Y - BAR_H - 0.06, BAR_Z + 0.1).project(camera);
        ld.style.top = `${((1 - _v.y) / 2) * window.innerHeight + 10}px`;
        if (ph && pa > 0) ph.style.top = `${((1 - _v.y) / 2) * window.innerHeight + 36}px`;
        const pct = Math.floor(f * 100), msg = heroReady ? (MSGS.find((m) => f < m[0]) || MSGS[MSGS.length - 1])[1] : '탐정을 부르는 중';
        $('il-msg').textContent = msg; $('il-pct').textContent = heroReady ? `${pct}%` : '';
      }
    }
    const veil = $('intro-veil');
    if (veil && !finishing) veil.style.opacity = String(ss(win(TL.veil, TL.end, t)));
  }

  // ───────── 돌리기 ─────────
  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    step(dt);
  }
  // 소리: 착지 쿵, 열쇠가 생길 때 퐁, 꽂을 때 스르륵, 저절로 딸깍딸깍 철컥, 자물쇠 고리 톱니, 문 삐걱. 문이 열리면 서재 곡을 튼다.
  function cue(a, b) {
    const at = (x, fn) => { if (a < x && b >= x) fn(); }, play = (n) => () => { if (G.Sound) G.Sound.play(n); };
    at(TL.land, play('land')); at(TL.key, play('pop')); at(TL.insert, play('keyin')); at(TL.twist - 0.11, play('keyturn'));   // 녹음의 첫 찰칵이 열쇠가 돌기 시작할 때
    for (let i = 0; i < 8; i++) at(TL.ring + 0.05 + i * 0.085, play('tick'));
    at(TL.open, play('door'));
    at(TL.open + 0.35, () => { if (G.Music) G.Music.scene('library'); });
    at(TL.veil - 0.2, play('doorclose'));   // 화면이 어두워지며 뒤에서 문이 닫힌다(녹음은 0.8초 뒤에 쿵: 거의 깜깜할 때)
  }
  function step(dt) {
    const before = T;
    if (!heroReady) {
      heroWait += dt;
      // 고르기를 하려고 다른 탐정까지 기다리는 중이면: 고른 탐정이 준비된 뒤 3초까지만(늦으면 예전처럼 한 사람만)
      if (pickToken && G.Hero3D && G.Hero3D.ready && (pickWait += dt) > 3) { pickToken = 0; attachHero(); }
      if (heroWait > 8 || !(G.Hero3D && G.Hero3D.load)) { pickToken = 0; attachHero(); }
    } else if (mode === 'boot' || going) {
      let nt = T + dt;
      if (pick && !pick.caught && mode === 'boot' && T <= TL.fill && nt > TL.fill) {   // 고른 탐정이 바 끝에 닿을 때까지 바가 다 찬 채로 기다린다
        pickHold += nt - TL.fill; nt = TL.fill;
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
    const fn = after || (() => { G.Screens.walkNext = true; G.Screens.show('library'); });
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
  function skip() {
    if (!running || finishing) return;
    if (mode === 'boot' && G.Save && G.Save.data && G.Save.data.introSeen && T > 0.2 && T < TL.veil) T = Math.max(T, TL.end - 0.3);
    if (mode === 'title' && going && T > IDLE_T + 0.25 && T < TL.veil) T = Math.max(T, TL.end - 0.3);   // 처음 화면 버튼 뒤의 문 장면도
  }
  function resize() {
    if (!renderer) return;
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    sizeBar(); makeShots();
  }

  function start(m) {
    try { if (!built) build(); } catch (e) { console.warn('인트로 3D 실패', e); failed = true; }
    mode = m || (booted ? 'title' : 'boot'); booted = true;
    going = false; finishing = false; after = null;
    const btns = $('intro-buttons');
    if (btns) btns.hidden = !(mode === 'title' || failed);
    $('intro-skip').hidden = !(mode === 'boot' && G.Save && G.Save.data && G.Save.data.introSeen);
    if (failed) { const h = $('intro-head'); if (h) h.style.opacity = '1'; $('intro-load').style.opacity = '0'; return; }
    T = mode === 'title' ? IDLE_T : 0; keyStage = -1; walkT = 0; amp = 0; heroWait = 0;
    heroReady = false;
    clearPick(); pickHold = 0; pickWait = 0;
    if (G.Hero3D && G.Hero3D.load) {
      if (mode === 'boot' && G.Hero3D.modelOf && G.Hero3D.withModel) {   // 앱을 켤 때: 두 탐정을 함께 불러 둔 뒤 나란히 세운다(고르기)
        const cur = G.Avatar ? G.Avatar.sex() : 'm', oth = cur === 'f' ? 'm' : 'f', tok = pickToken = ++pickSeq;
        Promise.all([G.Hero3D.load(cur), G.Hero3D.load(oth)]).then(([a, b]) => {
          if (!running || pickToken !== tok || heroReady) return;
          pickToken = 0;
          attachHero();
          if (a && b && G.Avatar.sex() === cur && G.Hero3D.owner() === body) setupPick(oth);   // 하나라도 못 불러오면 예전처럼 한 사람만
        });
      } else if (G.Hero3D.ready) attachHero();
      else G.Hero3D.load().then(() => { if (running && !heroReady) attachHero(); });
    } else attachHero();
    resize();
    heroPos(T, prevP); camFX = prevP.x; camLag = false;
    if (G.Sound && G.Sound.tryStart) G.Sound.tryStart().then((ok) => { if (ok && G.Music && G.Music.unlock) G.Music.unlock(); });
    if (running) return;
    running = true; last = 0; requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    clearPick(); pickToken = 0;
    if (G.Hero3D && G.Hero3D.ready) { G.Hero3D.face(FACE0); G.Hero3D.look(null); }
    if (key && key.parent && key.parent !== scene && keyStage === 1) { scene.add(key); key.visible = false; }
    keyStage = -1;
  }
  // 처음 화면 버튼: 문으로 걸어가 열고 들어간 뒤 fn()
  function go(fn) {
    if (failed || !running) { fn(); return; }
    if (going) return;
    after = fn; going = true;
    const btns = $('intro-buttons'); if (btns) btns.hidden = true;
    $('intro-skip').hidden = false;   // 화면을 누르면 건너뜁니다
  }
  // 영상 찍기: t 초로 바로 건너뛰지 않고 dt 만큼 진행해서 그린다(tools/record_intro.mjs)
  const capture = { step: (dt) => step(dt), get t() { return T; }, view: (p, l) => { camOverride = p ? [p, l] : null; }, render: () => { placeCamera(T); renderer.render(scene, camera); }, get hero() { return hero; },
    get pick() { return pick && { st: pick.st, other: pick.other, caught: pick.caught, gone: pick.gone, hold: pickHold }; } };
  return { start, stop, go, refreshHero() {}, capture };
})();
