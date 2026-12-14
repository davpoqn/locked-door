// 3D 서재: 처음 화면의 문 안쪽과 같은 밝고 따뜻한 서재(양옆·뒤가 책장). 3D 탐정(처음 화면·방과 같은 VRM)이 책장으로 걸어가면 사건 책들이 짜라락 빠져나와
// 공중에 둥글게 늘어선다. 좌우로 밀어 돌리고, 앞에 온 책을 누르면 책이 펼쳐지며 그 책 색의 블랙홀 회오리가 생기고
// 탐정이 빨려 들어간다. 번쩍인 뒤 onPick(테마)로 넘긴다(바로 그 사건의 이어할 공간으로 들어간다).
// 하던 책(진행 중)은 위로 책갈피가 삐죽 나와 있다. 고르면 쪽이 촤라락 넘어가다 책갈피 쪽에서 멈추고,
// 책갈피 카드(장·멈춘 곳)와 추리 노트(게임 안 수첩 메모)를 보여 준 뒤 "여기서부터 이어 하기"를 누르면 회오리로 들어간다.
// 시안: design/prototypes/library-intro.src.html, bookmark-stamp.src.html
//   G.Library3D.show({ walk, focus, open })  서재를 연다. walk=true 면 걸어 들어오는 장면부터,
//                                            open=true 면 둘러선 뒤 focus 책을 바로 고른다(처음 화면의 "이어하기").
//   G.Library3D.show({ clear: 테마 })         방금 해결한 사건: 책에서 튕겨 나와 헥헥 → 마지막 장 → 책을 덮으면 원작 공개 → 이름 → 도장.
//   G.Library3D.show({ close: 테마 })         게임에서 나왔다: 펼친 책(멈춘 쪽, 책갈피)이 덮이고 다시 둘러선다.
//   해결한 책을 고르면 덮인 채 앞으로 나와 사건 기록 카드(도장)를 보여 준다.
//   "지나온 기록"(책갈피 카드·기록 카드): 연 공간의 이야기 조각을 한 장씩 넘겨 본다(G.Screens.fragmentsOf).
// 해결 전 표지와 이름표에는 한국어 사건 이름과 나라·시대만 보인다(원제·작가는 해결하면 드러난다).
//   G.Library3D.screen(name)            화면이 바뀔 때 Screens 가 알린다(번쩍임 걷기·멈추기).
//   G.Library3D.refreshHero()           탐정을 바꿨을 때
//   G.Library3D.onPick = (themeId) => …
window.G = window.G || {};

G.Library3D = (() => {
  const $ = (id) => document.getElementById(id);
  const TAU = Math.PI * 2;
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const wrapA = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
  const ease = {
    lin: (k) => k,
    io: (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
    out: (k) => 1 - Math.pow(1 - k, 3),
    in: (k) => k * k * k,
    back: (k) => { const c = 1.6; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  };
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  let renderer, scene, camera, cv, built = false, ready = null, running = false, raf = 0;
  let list = [];   // 테마(G.Themes.all())
  const books = [];
  let phase = 'idle', run = 0, tweens = [], focusIdx = 0;
  let hero, heroMat, glow, vortex, diskMat, coreMat, pMat, pGeo, pts, dotT;
  const heroTex = {}, heroBack = {};   // 앞모습은 성별+약장 진행마다, 뒷모습은 성별마다
  const cam = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 45, roll: 0, shake: 0 };
  const base = { pos: new THREE.Vector3(), look: new THREE.Vector3(0, 1.2, -1), fov: 45 };
  let portrait = false;

  // ───────── 그림 도우미 ─────────
  function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
  function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t; }
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
  function loadImg(svg) { return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }

  // ───────── 장면 ─────────
  const INKC = 0x1b1612;
  let lineMat;
  const outline = (m) => { m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), lineMat)); return m; };
  const SH = { x0: -3.0, x1: 3.0, rows: [0.12, 0.62, 1.12, 1.62, 2.12, 2.62, 3.12] };

  // 처음 화면에서 문을 열면 보이던 밝은 서재: 따뜻한 등불, 밝은 나무 바닥, 뒤와 양옆이 책장
  function spinesCanvas(w, h, rows, seedv) {
    let sd = seedv; const r = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    const cols = ['#8a2f24', '#2f5440', '#a07a38', '#46345a', '#7a4420', '#2c4660', '#b08a52', '#6a2420', '#3c5a5a'];
    return canvas(w, h, (x) => {
      x.fillStyle = '#3a2212'; x.fillRect(0, 0, w, h);
      const rh = h / rows;
      for (let k = 0; k < rows; k++) {
        const y1 = (k + 1) * rh - 12;
        for (let x0 = 6; x0 < w - 6;) {
          const bw = 9 + r() * 16, bh = rh * (0.58 + r() * 0.3);
          x.fillStyle = cols[(r() * cols.length) | 0]; x.fillRect(x0, y1 - bh, bw - 1.5, bh);
          x.fillStyle = 'rgba(255,220,150,0.5)'; x.fillRect(x0 + 2, y1 - bh + 7, bw - 5, 2); x.fillRect(x0 + 2, y1 - 12, bw - 5, 2);
          x0 += bw;
        }
        x.fillStyle = '#6a3e1e'; x.fillRect(0, y1, w, 12);
      }
    });
  }
  function buildRoom() {
    scene.add(new THREE.HemisphereLight(0xffe8c8, 0x4a3018, 0.62));
    scene.add(new THREE.AmbientLight(0x5a4028, 0.3));
    const lamp = new THREE.SpotLight(0xffe2b4, 1.25, 16, 0.75, 0.8, 1.0);
    lamp.position.set(0.4, 4.8, 2.6); lamp.target.position.set(0, 1.2, -2.6); scene.add(lamp, lamp.target);
    const chand = new THREE.PointLight(0xffc98a, 0.7, 12, 1.2); chand.position.set(0, 3.5, 0.2); scene.add(chand);
    const fillL = new THREE.PointLight(0xffb070, 0.45, 8); fillL.position.set(-2.6, 2.2, 1.6); scene.add(fillL);
    lineMat = new THREE.LineBasicMaterial({ color: INKC });

    const floorT = tex(canvas(512, 512, (x, w, h) => {   // 밝은 나무 마루
      x.fillStyle = '#7a4c2a'; x.fillRect(0, 0, w, h);
      for (let r = 0; r < 8; r++) {
        const y = r * 64, off = (r % 2) * 180 + (r * 37) % 90;
        for (let c = -1; c < 3; c++) { x.fillStyle = `hsl(26, 42%, ${30 + ((r * 7 + c * 13) % 7)}%)`; x.fillRect(off + c * 256 + 2, y + 2, 252, 60); }
        x.fillStyle = 'rgba(40,22,10,.55)'; x.fillRect(0, y, w, 2);
        for (let c = -1; c < 3; c++) x.fillRect(off + c * 256, y, 2, 64);
        x.fillStyle = 'rgba(255,220,170,.06)'; for (let k = 0; k < 6; k++) x.fillRect(0, y + 8 + k * 9, w, 1);
      }
    }));
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshLambertMaterial({ map: floorT }));
    floor.rotation.x = -Math.PI / 2; floor.position.z = 2; scene.add(floor);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.9, 48), new THREE.MeshLambertMaterial({ map: tex(canvas(256, 256, (x) => {
      x.fillStyle = '#3c1512'; x.fillRect(0, 0, 256, 256);
      x.strokeStyle = '#9a7440'; x.lineWidth = 5; x.beginPath(); x.arc(128, 128, 116, 0, TAU); x.stroke();
      x.lineWidth = 2; x.beginPath(); x.arc(128, 128, 100, 0, TAU); x.stroke();
      x.strokeStyle = 'rgba(154,116,64,.45)';
      for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; x.beginPath(); x.moveTo(128 + Math.cos(a) * 30, 128 + Math.sin(a) * 30); x.lineTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); x.stroke(); }
    })) }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.005, 0.2); rug.scale.set(1.25, 1, 1); scene.add(rug);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(18, 7), new THREE.MeshLambertMaterial({ color: 0x4a2e1a }));
    wall.position.set(0, 3.5, -3.05); scene.add(wall);

    const woodM = new THREE.MeshLambertMaterial({ color: 0x8a5a32 }), woodD = new THREE.MeshLambertMaterial({ color: 0x4a2c18 });
    const shelf = new THREE.Group(); scene.add(shelf);
    shelf.add(new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.3, 0.05), woodD).translateY(1.65).translateZ(-3.0));
    [-3.06, 3.06].forEach((x) => shelf.add(outline(new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.36, 0.5), woodM)).translateX(x).translateY(1.68).translateZ(-2.78)));
    SH.rows.forEach((y) => shelf.add(outline(new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.06, 0.5), woodM)).translateY(y).translateZ(-2.78)));
    shelf.add(outline(new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.16, 0.6), woodM)).translateY(3.3).translateZ(-2.76));
    // 양옆 벽도 천장까지 책장(문 안쪽에서 보던 복도처럼)
    const sideT = tex(spinesCanvas(1024, 512, 5, 11)); sideT.wrapS = THREE.RepeatWrapping; sideT.repeat.set(2.2, 1);
    const sideM = new THREE.MeshLambertMaterial({ map: sideT, color: 0xd8c8b4 });
    [-1, 1].forEach((sd) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.4), sideM);
      p.rotation.y = -sd * Math.PI / 2; p.position.set(sd * 3.25, 1.7, 0.9); scene.add(p);
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 8), woodM); top.position.set(sd * 3.2, 3.46, 0.9); scene.add(top);
      for (let k = 0; k < 5; k++) { const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.4, 0.1), woodM); post.position.set(sd * 3.2, 1.7, -3.0 + k * 2); scene.add(post); }
    });

    // 책장을 채운 다른 책들(한 덩어리)
    const pal = ['#6b2e28', '#2f3f52', '#5a4428', '#2d4636', '#7a6038', '#3e3250', '#84462e', '#2a3a40', '#6a6450', '#957040', '#4a2830', '#264646'];
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const items = [];
    SH.rows.slice(0, 6).forEach((y0, r) => {
      let x = SH.x0 + 0.03;
      while (x < SH.x1 - 0.06) {
        if (r === 2 && x > -1.02 && x < 1.0) { x = 1.0; continue; }   // 사건 책 자리
        const w = 0.035 + rnd() * 0.05, h = 0.27 + rnd() * 0.16;
        if (rnd() < 0.06) { x += 0.05 + rnd() * 0.08; continue; }
        items.push({ x: x + w / 2, y: y0 + 0.03 + h / 2, w, h, lean: rnd() < 0.08 ? (rnd() - 0.5) * 0.3 : 0, c: pal[(rnd() * pal.length) | 0], k: 0.85 + rnd() * 0.3 });
        x += w + 0.003;
      }
    });
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xffffff }), items.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
    items.forEach((it, i) => {
      q.setFromEuler(e.set(0, 0, it.lean));
      m4.compose(new THREE.Vector3(it.x, it.y, -2.75), q, new THREE.Vector3(it.w, it.h, 0.32));
      im.setMatrixAt(i, m4); col.set(it.c).multiplyScalar(it.k); im.setColorAt(i, col);
    });
    im.instanceColor.needsUpdate = true; shelf.add(im);
    // 천장 샹들리에(빛 번짐 그림 대신 놋쇠 고리와 전구 알: 아이폰에서 번짐 그림이 깨져 보였다)
    const ch = new THREE.Group(); ch.position.set(0, 3.55, 0.2); scene.add(ch);
    ch.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.025, 8, 40), new THREE.MeshLambertMaterial({ color: 0xc89a48 })).rotateX(Math.PI / 2));
    const bulbM = new THREE.MeshBasicMaterial({ color: 0xffe6b0 });
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), bulbM); b.position.set(Math.cos(a) * 0.55, 0.06, Math.sin(a) * 0.55); ch.add(b); }

    dotT = tex(canvas(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }));
    glow = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.9), new THREE.MeshBasicMaterial({ map: dotT, color: 0xffc26a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.set(0, 1.36, -2.47); scene.add(glow);
    buildVortex(dotT);
  }

  // ───────── 책 ─────────
  const W = 0.46, H = 0.66, D = 0.11, SHELF_S = 0.62;
  let edgeV, edgeH;
  // 표지 바탕: 천 결, 가장자리 그늘, 책등 쪽 그늘, 이중 테두리
  function coverFrame(x, c, w, h) {
    x.fillStyle = c.bg; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.035})`; x.fillRect(Math.random() * w, 0, 1 + Math.random() * 2, h); }
    for (let i = 0; i < 180; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`; x.fillRect(Math.random() * w, 0, 1 + Math.random() * 3, h); }
    const vg = x.createRadialGradient(w / 2, h / 2, 140, w / 2, h / 2, 470); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.38)'); x.fillStyle = vg; x.fillRect(0, 0, w, h);
    const sg = x.createLinearGradient(0, 0, 44, 0); sg.addColorStop(0, 'rgba(0,0,0,.5)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = sg; x.fillRect(0, 0, 44, h);
    x.strokeStyle = hexA(c.accent, 0.65); x.lineWidth = 3; x.strokeRect(36, 36, w - 72, h - 72); x.lineWidth = 1.3; x.strokeRect(48, 48, w - 96, h - 96);
  }
  const eraShort = (t) => String(t.era || '').split(',')[0].trim();
  // 해결 전 표지: 한국어 사건 이름과 나라·시대만. 원제·작가는 숨긴다(해결하면 드러난다).
  function hiddenCoverCanvas(t, icon) {
    const c = t.cover;
    return canvas(512, 736, (x, w, h) => {
      coverFrame(x, c, w, h);
      x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.fillStyle = c.accent; x.font = '400 24px "Gowun Batang", serif';
      x.fillText(`${(G.COUNTRY && G.COUNTRY[t.country]) || ''} · ${eraShort(t)}`, w / 2, 116, w - 120);
      x.fillRect(w / 2 - 60, 140, 120, 1.6);
      x.fillStyle = c.ink;
      if ([...t.title].length <= 5) { x.font = '700 76px "Gowun Batang", serif'; x.fillText(t.title, w / 2, 290, w - 110); }
      else {
        x.font = '700 62px "Gowun Batang", serif';
        const words = t.title.split(' '); let l1 = '', l2 = '';
        words.forEach((wd) => { if (!l2 && x.measureText((l1 ? l1 + ' ' : '') + wd).width < 380) l1 = (l1 ? l1 + ' ' : '') + wd; else l2 = (l2 ? l2 + ' ' : '') + wd; });
        if (!l1) { l1 = l2; l2 = ''; }
        x.fillText(l1, w / 2, l2 ? 252 : 290, w - 110); if (l2) x.fillText(l2, w / 2, 330, w - 110);
      }
      if (icon) x.drawImage(icon, w / 2 - 58, 400, 116, 116);
      x.fillStyle = hexA(c.accent, 0.9); x.font = '400 21px "Gowun Batang", serif'; x.fillText('원작 · ? ? ?', w / 2, 620);
      x.fillStyle = hexA(c.ink, 0.55); x.font = '400 16px "Gowun Dodum", sans-serif'; x.fillText('사건을 해결하면 드러납니다', w / 2, 652);
    });
  }
  // 잠긴 책(세 권씩 열리는 서재): 숨긴 표지를 어둡게 덮고 사슬과 자물쇠를 건다. 제목은 보인다.
  function lockedCoverCanvas(t, icon) {
    const base = hiddenCoverCanvas(t, icon);
    return canvas(512, 736, (x, w, h) => {
      x.drawImage(base, 0, 0);
      x.fillStyle = 'rgba(6,6,10,.58)'; x.fillRect(0, 0, w, h);
      // 사슬: 표지를 가로지르는 고리 띠 둘
      const chain = (y0, y1) => {
        const n = 13;
        for (let i = 0; i <= n; i++) {
          const k = i / n, cx = 20 + (w - 40) * k, cy = y0 + (y1 - y0) * k;
          x.save(); x.translate(cx, cy); x.rotate(Math.atan2(y1 - y0, w - 40));
          x.strokeStyle = '#1b1d22'; x.lineWidth = 11; x.beginPath(); x.ellipse(0, 0, 22, i % 2 ? 7 : 12, 0, 0, Math.PI * 2); x.stroke();
          x.strokeStyle = '#9aa3b2'; x.lineWidth = 6; x.stroke(); x.restore();
        }
      };
      chain(330, 470); chain(470, 330);
      // 자물쇠
      x.save(); x.translate(w / 2, 400);
      x.strokeStyle = '#1b1d22'; x.lineWidth = 22; x.beginPath(); x.arc(0, -18, 40, Math.PI, 0); x.lineTo(40, 10); x.moveTo(-40, -18); x.lineTo(-40, 10); x.stroke();
      x.strokeStyle = '#8d96a6'; x.lineWidth = 13; x.stroke();
      x.fillStyle = '#d4a63a'; x.strokeStyle = '#1b1d22'; x.lineWidth = 6;
      x.beginPath(); x.roundRect ? x.roundRect(-62, 4, 124, 96, 16) : x.rect(-62, 4, 124, 96); x.fill(); x.stroke();
      x.fillStyle = '#1b1d22'; x.beginPath(); x.arc(0, 40, 11, 0, Math.PI * 2); x.fill(); x.fillRect(-6, 44, 12, 30);
      x.restore();
      x.fillStyle = 'rgba(6,6,10,.75)'; x.fillRect(40, 588, w - 80, 78);
      x.textAlign = 'center'; x.fillStyle = '#f3ead8'; x.font = '700 30px "Gowun Batang", serif'; x.fillText('잠긴 책', w / 2, 624);
      x.fillStyle = 'rgba(243,234,216,.75)'; x.font = '400 17px "Gowun Dodum", sans-serif'; x.fillText('골라야 열리는 책', w / 2, 654);
    });
  }
  // 도장(표지 오른쪽 아래와 사건 기록 카드): 붉은 잉크, 해결 날짜·시각과 탐정 이름. 군데군데 잉크가 덜 묻었다.
  const pad2 = (n) => String(n).padStart(2, '0');
  const dstr = (d) => `${d.getFullYear()}. ${pad2(d.getMonth() + 1)}. ${pad2(d.getDate())}`;
  const tstr = (d) => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  function stampCanvas(d, who) {
    return canvas(240, 240, (x, w, h) => {
      x.save(); x.translate(w / 2, h / 2); x.scale(w / 200, h / 200);
      const R = '#c3322b'; x.strokeStyle = R; x.fillStyle = R;
      x.lineWidth = 7; x.beginPath(); x.arc(0, 0, 92, 0, TAU); x.stroke();
      x.lineWidth = 2.5; x.beginPath(); x.arc(0, 0, 80, 0, TAU); x.stroke();
      x.beginPath(); x.moveTo(-70, -24); x.lineTo(70, -24); x.moveTo(-70, 24); x.lineTo(70, 24); x.stroke();
      x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.font = '600 17px "Cormorant Garamond", Georgia, serif'; x.fillText('C A S E   C L O S E D', 0, -34);
      x.font = '700 34px "Gowun Batang", serif'; x.fillText('사건 해결', 0, 12, 150);
      x.font = '700 16px "Gowun Batang", serif'; x.fillText(`${dstr(d)} ${tstr(d)}`, 0, 46, 150);
      x.font = '400 15px "Gowun Batang", serif'; x.fillText(`탐정 ${who}`, 0, 68, 124);
      x.restore();
      x.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 900; i++) { x.globalAlpha = Math.random() * 0.65; x.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2.2, 1 + Math.random() * 2.2); }
      x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    });
  }
  // 해결 뒤 표지: 원제·작가. stamp(캔버스)가 있으면 오른쪽 아래에 도장.
  function realCoverCanvas(t, icon, stamp) {
    const c = t.cover, latin = t.script === 'latin';
    return canvas(512, 736, (x, w, h) => {
      coverFrame(x, c, w, h);
      const kick = `${(G.COUNTRY && G.COUNTRY[t.country]) || ''} · ${t.year}`;
      if (latin) {
        x.textAlign = 'center'; x.textBaseline = 'alphabetic';
        x.fillStyle = c.accent; x.font = '400 24px "Gowun Batang", serif'; x.fillText(kick, w / 2, 116);
        x.fillRect(w / 2 - 60, 140, 120, 1.6);
        x.fillStyle = c.ink; x.font = '600 56px "Cormorant Garamond", Georgia, serif';
        const lines = []; let cur = '';
        t.original.split(' ').forEach((wd) => { const s = cur ? cur + ' ' + wd : wd; if (x.measureText(s).width > 360 && cur) { lines.push(cur); cur = wd; } else cur = s; });
        lines.push(cur);
        const y0 = 214 + (3 - lines.length) * 26;
        lines.forEach((ln, i) => x.fillText(ln, w / 2, y0 + i * 60));
        x.fillStyle = c.accent; x.fillRect(w / 2 - 60, y0 + (lines.length - 1) * 60 + 30, 120, 1.6);
        if (icon) x.drawImage(icon, w / 2 - 62, 432, 124, 124);
        x.fillStyle = c.ink; x.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif'; x.fillText(t.author, w / 2, 648);
      } else {
        x.textAlign = 'left'; x.fillStyle = c.accent; x.font = '400 24px "Gowun Batang", serif'; x.fillText(kick, 76, 108);
        const chars = [...t.original].filter((ch) => ch !== ' '), n = chars.length;
        const size = n <= 2 ? 116 : n <= 4 ? 88 : n <= 5 ? 74 : n <= 7 ? 60 : 50;
        x.textAlign = 'center'; x.textBaseline = 'top'; x.fillStyle = c.ink;
        x.font = `700 ${size}px "Noto Serif JP", "Hiragino Mincho ProN", "Yu Mincho", serif`;
        chars.forEach((ch, i) => x.fillText(ch, 392, 148 + i * size * 1.03));
        x.globalAlpha = 0.92; x.font = '700 34px "Noto Serif JP", "Hiragino Mincho ProN", "Yu Mincho", serif';
        [...t.author].filter((ch) => ch !== ' ').forEach((ch, i) => x.fillText(ch, 150, 176 + i * 38));
        x.globalAlpha = 1;
        if (icon) x.drawImage(icon, w / 2 - 58, 560, 116, 116);
      }
      if (stamp) { x.save(); x.translate(w - 133, h - 149); x.rotate(-0.21); x.drawImage(stamp, -113, -113, 226, 226); x.restore(); }
    });
  }
  function spineCanvas(t) {
    const c = t.cover;
    return canvas(96, 576, (x, w, h) => {
      x.fillStyle = c.bg; x.fillRect(0, 0, w, h);
      const sg = x.createLinearGradient(0, 0, w, 0); sg.addColorStop(0, 'rgba(0,0,0,.35)'); sg.addColorStop(0.45, 'rgba(255,255,255,.08)'); sg.addColorStop(1, 'rgba(0,0,0,.35)'); x.fillStyle = sg; x.fillRect(0, 0, w, h);
      x.fillStyle = c.accent; [40, 52, h - 58, h - 46].forEach((y) => x.fillRect(8, y, w - 16, 4));
      x.fillStyle = c.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 40px "Gowun Batang", serif';
      const chars = [...t.title].filter((ch) => ch !== ' '), step = Math.min(46, 400 / chars.length);
      const y0 = h / 2 - (chars.length - 1) * step / 2;
      chars.forEach((ch, i) => x.fillText(ch, w / 2, y0 + i * step));
    });
  }
  // 쪽 그림: 머리말(작게) + 제목(굵게) + 버금 줄 + 본문 줄. 펼친 첫 장과 넘어가는 쪽(촤라락)에 쓴다.
  //   opts.sub 제목 아래 작은 줄, opts.short 짧은 쪽(넘어가는 쪽), opts.left 왼쪽 쪽(제본 그림자가 오른쪽)
  function drawPage(cvs, head, title, opts = {}) {
    const x = cvs.getContext('2d'), w = cvs.width, h = cvs.height;
    x.fillStyle = '#f2e8d2'; x.fillRect(0, 0, w, h);
    const g = x.createLinearGradient(opts.left ? w : 0, 0, opts.left ? w - 60 : 60, 0); g.addColorStop(0, 'rgba(90,60,30,.28)'); g.addColorStop(1, 'rgba(90,60,30,0)');
    x.fillStyle = g; x.fillRect(opts.left ? w - 60 : 0, 0, 60, h);
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    const fit = (s,px)=>{
      if(x.measureText(s).width<=w-px)return s;
      const words=String(s).trim().split(/\s+/);
      if(words.length===1)return words[0];
      do{words.pop()}while(words.length>1&&x.measureText(words.join(' ')+'…').width>w-px);
      return words.join(' ')+'…';
    };
    const big = w >= 300;
    if (head) { x.fillStyle = '#8a6a3a'; x.font = `400 ${big ? 18 : 16}px "Gowun Batang", serif`; x.fillText(fit(head, 60), w / 2, big ? 86 : 74,w-60); }
    if (title) { x.fillStyle = '#2a2016'; x.font = `700 ${big ? 30 : 24}px "Gowun Batang", serif`; x.fillText(fit(title, 56), w / 2, big ? 132 : 112,w-56); }
    if (opts.sub) { x.fillStyle = '#6b5536'; x.font = `400 ${big ? 19 : 16}px "Gowun Batang", serif`; x.fillText(fit(opts.sub, 60), w / 2, big ? 170 : 144,w-60); }
    x.fillStyle = 'rgba(42,32,22,.22)';
    const top = (big ? 186 : 166) + (opts.sub ? 24 : 0), lh = big ? 22 : 20;
    const end = opts.fin ? h - 110 : h - 40;
    for (let i = 0; top + i * lh < end; i++) x.fillRect(big ? 52 : 36, top + i * lh, w - (big ? 104 : 72) - (i % 5 === 4 ? w * 0.24 : (i * 17) % 30), big ? 6 : 5);
    if (opts.fin) { x.fillStyle = '#8a6a3a'; x.font = `400 ${big ? 21 : 17}px "Gowun Batang", serif`; x.fillText('— 끝 —', w / 2, h - 66); }
  }
  function endCanvas(t) {
    const c = t.cover;
    return canvas(256, 368, (x, w, h) => {
      x.fillStyle = c.bg; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, 0, w, h);
      x.strokeStyle = hexA(c.accent, 0.35); x.lineWidth = 1.5;
      for (let yy = -20; yy < h + 20; yy += 24) for (let xx = ((yy / 24) % 2) * 12 - 12; xx < w + 12; xx += 24) { x.beginPath(); x.moveTo(xx, yy - 9); x.lineTo(xx + 9, yy); x.lineTo(xx, yy + 9); x.lineTo(xx - 9, yy); x.closePath(); x.stroke(); }
    });
  }
  // ───────── 하던 책: 책갈피 ─────────
  const HAND = '"Nanum Pen Script", "Gowun Dodum", cursive';
  const solved = (t) => { if (G.Themes.locked(t.id)) return false; const s = G.Save.theme(t.id); return t.rooms.length > 0 && t.rooms.every((r) => s.cleared[r.n]); };
  // 책갈피에 적을 것. 다 풀었거나 아직 손대지 않은 책은 null.
  function progressOf(t) {
    if (G.Themes.locked(t.id)) return null;
    if (solved(t)) return null;
    const save = G.Save.theme(t.id);
    const st = G.Themes.stages(t.id);
    // 장 묶음(themes/<테마>/index.js)이 아직 안 왔으면 저장해 둔 장 번호로
    const room = save.at !== undefined ? t.rooms.find((r) => r.n === save.at) : null;
    // 책갈피는 멈춘 곳(마지막 공간)의 장에 꽂는다. 지도로 앞 공간에 다녀왔으면 그 장. 장 정보가 없으면 저장해 둔 장 번호.
    const atCh = st && room ? G.Themes.chapterOf(t.id, room.n) : -1;
    const k = atCh >= 0 ? atCh : st ? G.Themes.chapterNow(t.id) : typeof save.chapter === 'number' ? save.chapter : -1;
    const done = t.rooms.filter((r) => save.cleared[r.n]);
    if (!room && k < 0 && !done.length) return null;
    const ri = room ? t.rooms.indexOf(room) : -1;
    return {
      ch: k >= 0 ? k + 1 : 0,
      head: k >= 0 ? `제 ${k + 1} 장` : ri >= 0 ? `${ri + 1}번째 공간` : '책갈피',
      chTitle: k >= 0 && st && st[k] ? st[k].title || '' : '',
      at: room ? room.title : '',
      memo: String(save.memo || '').trim(),
      done: done.map((r) => r.title).slice(-8),   // 촤라락 넘어갈 쪽: 지나온 공간(최근 8곳)
    };
  }
  // 책갈피 카드(책 위로 삐죽 나온 부분이 보인다): 빨간 머리, 장 번호, 수첩 메모 앞부분
  function bookmarkLines(x, source, maxWidth=108) {
    const lines=[];
    for(const paragraph of source.split('\n')){
      const words=paragraph.replace(/^[\s·•*\-]+/,'').trim().split(/\s+/).filter(Boolean);
      let line='';
      for(const word of words){
        const next=line?line+' '+word:word;
        if(line&&x.measureText(next).width>maxWidth){lines.push(line);line=word}
        else line=next;
      }
      if(line)lines.push(line);
      if(lines.length>4)break;
    }
    if(lines.length>4)lines[3]+='…';
    return lines.slice(0,4);
  }
  function bookmarkCanvas(p) {
    return canvas(128, 320, (x, w, h) => {
      x.fillStyle = '#f6eedb'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#1b1612'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
      x.fillStyle = '#b8202e'; x.fillRect(0, 0, w, 54);
      x.fillStyle = '#f6eedb'; x.beginPath(); x.arc(w / 2, 28, 9, 0, TAU); x.fill();
      x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.fillStyle = '#8a2c24'; x.font = `400 ${p.ch ? 40 : 30}px ${HAND}`;
      x.fillText(p.ch ? `제${p.ch}장` : p.head, w / 2, 104, 110);
      x.fillStyle = 'rgba(34,48,63,.85)'; x.font = `400 26px ${HAND}`;
      bookmarkLines(x,p.memo||p.at||'').forEach((ln,i)=>x.fillText(ln,w/2,150+i*36,108));
    });
  }
  let markGeo = null;
  function homeMark(m) { m.position.set(W * 0.12, H / 2 + 0.035, D / 2 - 0.035); m.rotation.set(0, 0, 0); m.visible = true; }
  // 책 하나의 책갈피를 진행에 맞춘다(없으면 만들고, 끝났거나 새 책이면 뺀다). redraw: 글꼴이 늦게 준비됐을 때 그림만 다시
  function setMark(bk, redraw) {
    const u = bk.userData, p = progressOf(u.t);
    const key = p ? JSON.stringify([p.ch, p.head, p.at, p.memo.slice(0, 160)]) : '';
    if (u.mark && u.markKey === key) {
      if (redraw) { u.mark.material.map.dispose(); u.mark.material.map = tex(bookmarkCanvas(p)); u.mark.material.needsUpdate = true; }
      return p;
    }
    u.markKey = key;
    if (u.mark) { bk.remove(u.mark); u.mark.material.map.dispose(); u.mark.material.dispose(); u.mark = null; }
    if (!p) return null;
    markGeo = markGeo || new THREE.PlaneGeometry(0.085, 0.21);
    const m = new THREE.Mesh(markGeo, new THREE.MeshBasicMaterial({ map: tex(bookmarkCanvas(p)), side: THREE.DoubleSide }));
    outline(m); m.traverse((o) => { o.userData.book = bk; });
    bk.add(m); u.mark = m; homeMark(m);
    return p;
  }
  // 모든 책의 책갈피. 손글씨 글꼴(메모에 쓴 글자 조각)이 늦게 오면 그림만 다시 그린다.
  async function refreshMarks() {
    books.forEach((bk) => setMark(bk));
    const txt = books.map((bk) => { const p = progressOf(bk.userData.t); return p ? p.memo.slice(0, 160) + p.at + p.head : ''; }).join('');
    if (!txt || !document.fonts || !document.fonts.load) return;
    if (document.fonts.check(`400 26px "Nanum Pen Script"`, txt + '제장…')) return;
    try { await Promise.race([document.fonts.load(`400 26px "Nanum Pen Script"`, txt + '제장…'), new Promise((r) => setTimeout(r, 3000))]); } catch (e) { return; }
    books.forEach((bk) => setMark(bk, true));
  }

  // 휘리릭 넘어가는 쪽들(책갈피까지): 지나온 공간마다 "기록 n" 한 장씩
  const riffle = [];
  function clearRiffle() {
    riffle.forEach((pg) => {
      if (pg.parent) pg.parent.remove(pg);
      pg.children.forEach((m) => { m.material.map.dispose(); m.material.dispose(); m.geometry.dispose(); });
    });
    riffle.length = 0;
  }
  function buildRiffle(bk, titles) {
    clearRiffle();
    const n = Math.max(8, titles.length * 2);
    for (let j = 0; j < n; j++) {
      const grp = new THREE.Group(); grp.position.set(-W / 2, 0, D / 2 - 0.004 + 0.0012 * (n - j));
      const fi = j >> 1, on = j % 2 === 0 && titles[fi];
      const fc = canvas(256, 368, () => {}); drawPage(fc, on ? `기록 ${fi + 1}` : '', on ? titles[fi] : '', { short: true });
      const bc = canvas(256, 368, () => {}); drawPage(bc, '', '', { short: true, left: true });
      const front = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.012, H - 0.012), new THREE.MeshBasicMaterial({ map: tex(fc) }));
      front.position.x = W / 2;
      const back = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.012, H - 0.012), new THREE.MeshBasicMaterial({ map: tex(bc) }));
      back.position.set(W / 2, 0, -0.0005); back.rotation.y = Math.PI;
      grp.add(front, back); bk.add(grp); riffle.push(grp);
    }
  }

  function makeBook(t, i, icon) {
    const g = new THREE.Group();
    const bg = new THREE.MeshBasicMaterial({ color: t.cover.bg });
    const page = canvas(384, 552, () => {}); drawPage(page, '', '');
    const pageT = tex(page);
    const block = new THREE.Mesh(new THREE.BoxGeometry(W, H, D - 0.012), [
      new THREE.MeshBasicMaterial({ map: edgeV }), new THREE.MeshBasicMaterial({ map: tex(spineCanvas(t)) }),
      new THREE.MeshBasicMaterial({ map: edgeH }), new THREE.MeshBasicMaterial({ map: edgeH }),
      new THREE.MeshBasicMaterial({ map: pageT }), bg,
    ]);
    block.position.z = -0.006; outline(block); g.add(block);
    const pivot = new THREE.Group(); pivot.position.set(-W / 2, 0, D / 2 - 0.006); g.add(pivot);
    const coverMat = new THREE.MeshBasicMaterial();
    const cover = new THREE.Mesh(new THREE.BoxGeometry(W + 0.008, H + 0.012, 0.012), [bg, bg, bg, bg, coverMat, new THREE.MeshBasicMaterial({ map: tex(endCanvas(t)) })]);
    cover.position.x = W / 2 + 0.004; outline(cover); pivot.add(cover);
    // 표지 위를 지나가는 빛 띠(원작이 드러날 때)
    const shine = new THREE.Mesh(new THREE.PlaneGeometry(0.1, H * 1.1), new THREE.MeshBasicMaterial({ map: dotT, color: 0xfff0c0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    shine.position.set(0, 0, 0.008); shine.rotation.z = 0.35; cover.add(shine);
    const n = list.length, x0 = -(n - 1) * 0.095 / 2;
    g.userData = { t, i, pivot, page, pageT, icon, coverMat, coverKey: null, shine, mark: null, markKey: null, mode: 'shelf', shelf: { pos: new THREE.Vector3(x0 + i * 0.095, SH.rows[2] + 0.03 + H * SHELF_S / 2, -2.53 - W * SHELF_S / 2 - 0.01), rotY: Math.PI / 2, s: SHELF_S } };
    g.traverse((m) => { if (m.isMesh) m.userData.book = g; });
    scene.add(g); g.visible=!inStudy; books.push(g); putOnShelf(g);
    refreshCover(g);
  }
  // 표지: 해결 전에는 숨긴 표지, 해결하면 원작 표지 + 도장. 연습 사건은 원작이 없으니 늘 그대로.
  const solvedInfo = (t) => (!G.Themes.locked(t.id) && G.Themes.solvedInfo ? G.Themes.solvedInfo(t.id) : null);
  const playerName = () => (G.Screens && G.Screens.playerName ? G.Screens.playerName() : '무명 탐정');
  function setCover(bk, cvs) { const m = bk.userData.coverMat; if (m.map) m.map.dispose(); m.map = tex(cvs); m.needsUpdate = true; }
  function refreshCover(bk, force) {
    const u = bk.userData, t = u.t, info = solvedInfo(t);
    const lock = !info && !t.legacy && G.Themes.locked && G.Themes.locked(t.id);
    const key = info ? `s:${info.at}:${info.by || playerName()}` : t.legacy ? 'open' : lock ? 'locked' : 'hidden';
    if (!force && u.coverKey === key) return;
    u.coverKey = key;
    setCover(bk, info ? realCoverCanvas(t, u.icon, stampCanvas(new Date(info.at), info.by || playerName()))
      : t.legacy ? realCoverCanvas(t, u.icon) : lock ? lockedCoverCanvas(t, u.icon) : hiddenCoverCanvas(t, u.icon));
  }
  function putOnShelf(g) {
    const s = g.userData.shelf; g.position.copy(s.pos); g.rotation.set(0, s.rotY, 0); g.scale.setScalar(s.s);
    g.userData.pivot.rotation.y = 0; g.userData.mode = 'shelf';
  }

  // 둥근 진열
  const RING = { c: new THREE.Vector3(0, 2.25, -0.25), R: 1.65, angle: 0, target: 0 };   // 탐정 머리 위로 둘러선다(탐정을 가리지 않게)
  let STEP = TAU / 20;
  const slot = { pos: new THREE.Vector3(), rotY: 0, s: 1 };
  function ringSlot(i) {
    const th = wrapA(i * STEP + RING.angle), boost = Math.pow(Math.max(0, Math.cos(th)), 12);
    slot.pos.set(RING.c.x + RING.R * Math.sin(th), RING.c.y + boost * 0.06, RING.c.z + RING.R * Math.cos(th));
    slot.rotY = th; slot.s = 1 + boost * 0.16; return slot;
  }
  const frontIndex = () => ((Math.round(-RING.angle / STEP) % list.length) + list.length) % list.length;

  // ───────── 탐정 ─────────
  const HERO_H = 1.75 * 440 / 400, FEET = { x: 100 / 220, y: 1 - 424 / 440 };
  const sex = () => (G.Avatar && G.Avatar.sex ? G.Avatar.sex() : 'm');
  async function heroTexture(svg) { const img = await loadImg(svg); return tex(canvas(440, 880, (x) => { if (img) x.drawImage(img, 0, 0, 440, 880); })); }
  const medal = () => (G.Medal && G.Medal.progress ? G.Medal.progress() : { count: 0, total: 0, season: false, key: '' });
  const heroKey = (s) => `${s}:${medal().key}`;
  async function loadHero(s) {
    const k = heroKey(s);
    if (heroTex[k]) return;
    const fig = G.Detective.svg(s);
    if (!heroBack[s]) heroBack[s] = await heroTexture(G.Detective.backSvg(s));
    heroTex[k] = await heroTexture(G.Medal && G.Medal.dress ? G.Medal.dress(fig) : fig);
  }
  // 탐정은 처음 화면·방과 같은 3D 모델(VRM). 장면 코드는 예전 평면 그림처럼 hero(position·scale·center·visible)와
  // heroMat(rotation·opacity)을 만지고, heroSync() 가 매 프레임 그것을 3D 모델에 옮긴다(모델이 없으면 평면 그림에).
  //   position: center 가 발(FEET)이면 발 자리, (0.5, 0.5)면 몸 가운데 / scale: 키 비율(찌그러뜨리기) / rotation: 화면에서 도는 각
  const MID = 0.9;
  // 서 있을 때는 앞(카메라 쪽)을 본다. 2026-12-10: 뒷모습(머리카락·모자·코트 등)만 보여 거의 검은 그림자처럼 보였다 → 얼굴이 보이게.
  // 뒷모습은 처음 걸어 들어올 때(멀어지는 쪽으로 걷는 동안)만.
  let heroSprite = null, spriteMat = null, heroRoot, heroPivot, heroBody, heroLight, use3D = false, heroYaw = 0, heroYawT = 0, heroAmp = 0;
  let heroSide = 'front';
  function heroView(view) {
    heroSide = view;
    if (!walking) heroYawT = view === 'back' ? Math.PI : 0;   // 걷는 동안은 걷는 쪽을 본 채로(늦게 끝난 refreshHero 등이 돌려 세우지 않게)
    const s = sex(), t = view === 'back' ? heroBack[s] : heroTex[heroKey(s)];
    if (t && spriteMat && spriteMat.map !== t) { spriteMat.map = t; spriteMat.needsUpdate = true; }
  }
  function heroSync(dt, t) {
    if (G.Hero3D && G.Hero3D.ready && G.Hero3D.owner() !== heroBody && running && G.Hero3D.attach(heroBody) && G.Hero3D.fresh) G.Hero3D.fresh(renderer);   // 방이 그리던 모델: 빛을 서재 것으로 다시 건다
    use3D = !!(G.Hero3D && G.Hero3D.ready && G.Hero3D.owner() === heroBody);
    if (!use3D) {
      heroRoot.visible = false; heroLight.intensity = 0;
      heroSprite.visible = hero.visible; heroSprite.position.copy(hero.position); heroSprite.scale.copy(hero.scale); heroSprite.center.copy(hero.center);
      spriteMat.rotation = heroMat.rotation; spriteMat.opacity = heroMat.opacity;
      return;
    }
    heroSprite.visible = false;
    heroRoot.visible = hero.visible && heroMat.opacity > 0.3;
    const sx = hero.scale.x / (HERO_H / 2), sy = hero.scale.y / HERO_H;
    heroRoot.position.copy(hero.position);
    if (hero.center.y < 0.25) heroRoot.position.y += MID * sy;   // 발 기준이면 몸 가운데로 올려 둔다(돌고 찌그러지는 축)
    heroLight.position.set(heroRoot.position.x + 0.35, heroRoot.position.y + 0.75 * sy, heroRoot.position.z + 1.0);   // 얼굴 앞 위(카메라 쪽)
    heroLight.intensity = heroRoot.visible ? 0.6 : 0;
    heroPivot.rotation.z = heroMat.rotation;
    heroPivot.scale.set(sx, sy, sx);
    heroYaw += wrapA(heroYawT - heroYaw) * Math.min(1, dt * 8); heroBody.rotation.y = heroYaw;
    heroAmp += ((walking ? 1 : 0) - heroAmp) * Math.min(1, dt * 6);
    G.Hero3D.pose(dt, walkT, heroAmp, t);
  }
  function heroReset() { hero.center.set(FEET.x, FEET.y); hero.scale.set(HERO_H / 2, HERO_H, 1); heroMat.rotation = 0; heroMat.opacity = 1; hero.visible = true; hero.position.y = 0; }
  function heroB() {
    const asp = camera.aspect > 0.2 ? camera.aspect : 1.6;
    const hw = Math.tan((base.fov * Math.PI) / 360) * (base.pos.z + 1.55) * asp;
    return new THREE.Vector3(portrait?-clamp(hw-.45,.9,2.15):-hw*.68,0,-1.55);
  }

  // ───────── 소용돌이 ─────────
  const VS = 2.8, NP = 1400;
  const parts = { r: new Float32Array(NP), th: new Float32Array(NP), z: new Float32Array(NP) };
  let pPos, pCol;
  const scraps = [];
  const accentC = new THREE.Color();
  let grow = 0, spin = 1, outflow = false;   // outflow: 거꾸로 돈다(책 밖으로)
  function buildVortex(dotT) {
    vortex = new THREE.Group(); vortex.visible = false; scene.add(vortex);
    const vsh = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
    diskMat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uG: { value: 0 }, uDir: { value: 1 }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() } },
      vertexShader: vsh,
      fragmentShader: `varying vec2 vUv; uniform float uT, uG, uDir; uniform vec3 uA, uB;
        void main(){
          vec2 p = vUv * 2.0 - 1.0; float g = max(uG, 0.001);
          float r = length(p) / g; float a = atan(p.y, p.x);
          float arms = 0.5 + 0.5 * sin(5.0 * a + 8.0 * log(r + 0.04) - uT * 7.0 * uDir);
          float fine = 0.5 + 0.5 * sin(13.0 * a + 15.0 * log(r + 0.04) - uT * 11.0 * uDir);
          arms = pow(arms, 2.2) * (0.75 + 0.25 * fine);
          float outer = smoothstep(1.0, 0.18, r);
          float hot = exp(-pow((r - 0.2) / 0.05, 2.0));
          vec3 col = mix(uB, uA, arms) * arms * outer * 1.6 + vec3(1.0, 0.93, 0.8) * hot * 1.6;
          col *= smoothstep(0.1, 0.19, r) + hot;
          gl_FragColor = vec4(col * min(1.0, uG * 1.5), 1.0);
        }`,
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    const disk = new THREE.Mesh(new THREE.PlaneGeometry(VS, VS), diskMat); disk.renderOrder = 10; vortex.add(disk);
    coreMat = new THREE.ShaderMaterial({
      uniforms: { uR: { value: 0 } }, vertexShader: vsh,
      fragmentShader: 'varying vec2 vUv; uniform float uR; void main(){ float r = length(vUv * 2.0 - 1.0); gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(uR, uR * 0.62, r)); }',
      transparent: true, depthWrite: false, depthTest: false,
    });
    const core = new THREE.Mesh(new THREE.PlaneGeometry(VS, VS), coreMat); core.renderOrder = 12; vortex.add(core);
    pPos = new Float32Array(NP * 3); pCol = new Float32Array(NP * 3);
    pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    pMat = new THREE.PointsMaterial({ size: 0.045, map: dotT, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending });
    pts = new THREE.Points(pGeo, pMat); pts.renderOrder = 11; vortex.add(pts);
    for (let i = 0; i < NP; i++) spawn(i, false);
    const scrapT = tex(canvas(64, 88, (x) => { x.fillStyle = '#f2e8d2'; x.fillRect(0, 0, 64, 88); x.fillStyle = 'rgba(42,32,22,.3)'; for (let i = 0; i < 8; i++) x.fillRect(8, 12 + i * 9, 40 + (i * 7) % 12, 3); }));
    for (let i = 0; i < 46; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.12), new THREE.MeshBasicMaterial({ map: scrapT, side: THREE.DoubleSide, transparent: true, depthTest: false }));
      m.renderOrder = 13; m.visible = false; vortex.add(m);
      scraps.push({ m, r: 0, th: 0, z: 0, spin: new THREE.Vector3() });
    }
  }
  function spawn(i, far) { parts.r[i] = outflow ? 0.16 + Math.random() * 0.3 : far ? 1.1 + Math.random() * 1.4 : 0.2 + Math.random() * 2.3; parts.th[i] = Math.random() * TAU; parts.z[i] = (Math.random() - 0.5) * 0.3; }
  function respawnScrap(s) { if (outflow) { s.r = 0.1 + Math.random() * 0.2; s.z = 0; } else { s.r = 1.6 + Math.random() * 2.4; s.z = 0.4 + Math.random() * 1.6; } s.th = Math.random() * TAU; s.spin.set(Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3); }
  function setGrow(g) { grow = g; diskMat.uniforms.uG.value = g; coreMat.uniforms.uR.value = 0.19 * g; pMat.opacity = clamp(g * 1.4, 0, 1); }
  function vortexTick(dt, t) {
    const dir = outflow ? -1 : 1;
    diskMat.uniforms.uT.value = t; diskMat.uniforms.uDir.value = dir;
    for (let i = 0; i < NP; i++) {
      let r = parts.r[i];
      parts.th[i] += dt * spin * dir * 2.2 / (r + 0.18);
      r -= dt * spin * dir * (0.25 + 0.5 / (r + 0.15));
      if ((!outflow && r < 0.16) || (outflow && r > 2.6)) { spawn(i, true); r = parts.r[i]; }
      parts.r[i] = r;
      const rr = r * grow * 0.55, th = parts.th[i];
      pPos[i * 3] = Math.cos(th) * rr; pPos[i * 3 + 1] = Math.sin(th) * rr; pPos[i * 3 + 2] = parts.z[i] * r * 0.4;
      const hot = clamp(1.2 - r * 0.5, 0.2, 1) * 0.7;
      pCol[i * 3] = lerp(accentC.r, 1, hot); pCol[i * 3 + 1] = lerp(accentC.g, 0.95, hot); pCol[i * 3 + 2] = lerp(accentC.b, 0.85, hot);
    }
    pGeo.attributes.position.needsUpdate = true; pGeo.attributes.color.needsUpdate = true;
    scraps.forEach((s) => {
      if (!s.m.visible) return;
      s.th += dt * spin * dir * 1.8 / (s.r + 0.2);
      if (outflow) { s.r += dt * spin * (0.5 + 0.4 * s.r); s.z += dt * spin * 0.5; if (s.r > 3.2) respawnScrap(s); }
      else { s.r -= dt * spin * (0.35 + 0.6 / (s.r + 0.2)); s.z = Math.max(0, s.z - dt * spin * 0.6); if (s.r < 0.12) respawnScrap(s); }
      s.m.position.set(Math.cos(s.th) * s.r, Math.sin(s.th) * s.r, s.z);
      s.m.rotation.x += s.spin.x * dt; s.m.rotation.y += s.spin.y * dt; s.m.rotation.z += s.spin.z * dt;
      s.m.scale.setScalar(0.3 + 0.7 * clamp(s.r / 0.8, 0, 1));
    });
  }

  // ───────── 시간 ─────────
  const SPEED = reduce ? 0.7 : 1;
  function tween(dur, fn, ez = ease.io) { return new Promise((res) => { tweens.push({ t: 0, dur: Math.max(0.001, dur * SPEED), fn, ez, res }); }); }
  const wait = (s) => tween(s, () => {}, ease.lin);
  function stepTweens(dt) {
    const done = [];
    tweens.forEach((tw) => { tw.t += dt; const k = Math.min(1, tw.t / tw.dur); tw.fn(tw.ez(k), k); if (k >= 1) done.push(tw); });
    if (done.length) { tweens = tweens.filter((tw) => !done.includes(tw)); done.forEach((tw) => tw.res()); }
  }
  const alive = (id) => id === run;

  // ───────── 글자(아래 이름표) ─────────
  let shownIdx = -1;
  // 아래 이름표와 도구(책 목록·이어하기)는 책이 둘러서 있을 때만
  function showInfo(on) {
    const el = $('lib-info'); if (el) el.classList.toggle('off', !on);
    const tl = $('lib-tools'); if (tl) tl.classList.toggle('off', !on);
    const sc = $('screen-library'); if (sc) sc.classList.toggle('ui-on', !!on);
    if (on) refreshResume();
  }
  // 노란 단추: 지금 앞에 온 책으로 들어간다(하던 책이면 "이어하기 · 노란 방 · 제 1 장", 새 책이면 "이 책 열기 · …")
  function refreshResume() {
    const b = $('lib-resume'); if (!b || !list.length) return;
    const i = frontIndex(), t = list[i]; if (!t) { b.hidden = true; return; }
    const p = progressOf(t), done = solved(t), lock = !done && !t.legacy && G.Themes.locked && G.Themes.locked(t.id);
    const e = G.UI.esc;
    b.hidden = false;
    b.innerHTML = p ? `이어하기 · <b>${e(t.title)} · ${e(p.head)}</b>` : done ? `사건 기록 · <b>${e(t.title)}</b>` : lock ? `${G.Themes.picksLeft()?'고르기':'미리보기'} · <b>${e(t.title)}</b>` : `이 책 열기 · <b>${e(t.title)}</b>`;
  }
  // 고리를 그 책 쪽으로(가까운 방향으로) 돌린다
  function turnTo(i) { RING.target = RING.angle + wrapA(-i * STEP - RING.angle); }
  function resume() { if (phase === 'ring') choose(frontIndex()); }
  // 책 목록: 19권을 표지 격자로 한눈에(해결·진행 중·잠김 표시). 누르면 그 책으로 고리가 돈다.
  function openList() {
    if (phase !== 'ring') return;
    if(!G.Themes.chosen().length && G.Themes.picksLeft())return G.Screens.pickBooks();
    const grid = $('lib-grid'); grid.innerHTML = '';
    const front = frontIndex();
    let nDone = 0, nProg = 0;
    books.forEach((bk, i) => {
      const t = list[i], p = progressOf(t), done = solved(t), locked = !done && !t.legacy && G.Themes.locked && G.Themes.locked(t.id);
      if (done) nDone++; else if (p) nProg++;
      const src = bk.userData.coverMat && bk.userData.coverMat.map && bk.userData.coverMat.map.image;
      let url = '';
      if (src) { const c = document.createElement('canvas'); c.width = 138; c.height = 198; c.getContext('2d').drawImage(src, 0, 0, 138, 198); url = c.toDataURL('image/jpeg', 0.82); }
      const cell = document.createElement('button');
      cell.className = 'lib-cell' + (locked ? ' locked' : '') + (i === front ? ' front' : '');
      const [cls, txt] = done ? ['done', '해결'] : p ? ['prog', `진행 중 · ${p.ch ? p.ch + '장' : '책갈피'}`] : locked ? ['lock', '🔒 잠김'] : ['', '새 책'];
      cell.innerHTML = `${url ? `<img src="${url}" alt="">` : ''}<span class="nm">${G.UI.esc(t.title)}</span>${G.Honors.level(t)}<span class="st ${cls}">${txt}</span>`;
      cell.onclick = () => { closeList(); if(locked && G.Themes.picksLeft())return G.Screens.pickBooks(t.id); turnTo(i); };
      grid.appendChild(cell);
    });
    $('lib-list-sum').textContent = `해결 ${nDone} · 진행 중 ${nProg} · 모두 ${list.length}권`;
    $('lib-listsheet').hidden = false;
  }
  function closeList() { $('lib-listsheet').hidden = true; }
  function fillInfo(i) {
    if (i === shownIdx || !list[i]) return; shownIdx = i;
    const pos = $('lib-pos'); if (pos) pos.innerHTML = `<b>${i + 1}</b> / ${list.length}`;
    refreshResume();
    const t = list[i], ch = G.Themes.stages(t.id), p = progressOf(t), done = solved(t);
    const state = p ? (p.ch ? `제${p.ch}장에 책갈피` : '책갈피') : (G.Screens.stateLine && G.Screens.stateLine(t)) || (t.legacy ? '연습 사건' : '새 사건');
    const hint = $('lib-hint');
    if (hint) hint.textContent = p ? '누르면 책갈피 끼운 쪽이 펼쳐집니다' : done ? '누르면 사건 기록과 도장을 봅니다' : '책을 누르면 사건 속으로 들어갑니다';
    // 원제·작가는 해결한 책에만(해결 전에는 나라·시대만)
    const info = done ? solvedInfo(t) : null, country = (G.COUNTRY && G.COUNTRY[t.country]) || '';
    $('lib-kick').textContent = t.legacy ? `연습 사건 · ${eraShort(t)}` : info ? `${t.original} · ${t.authorKo} · ${t.year}` : `${country} · ${eraShort(t)} · 원작은 해결하면 공개`;
    if (!info && !t.legacy && G.Themes.locked && G.Themes.locked(t.id)) {
      const canPick = G.Themes.picksLeft() > 0;
      $('lib-kick').textContent = '아직 고르지 않은 책';
      $('lib-name').textContent = t.title;
      $('lib-sub').innerHTML = G.Honors.level(t)+' · '+(canPick ? '줄거리 · 삽화 보기' : G.Sampler.pass(t.id) ? '1장 체험 열림' : '무료 삽화 · 1장 체험');
      if (hint) hint.textContent = canPick ? '읽고 싶은 책을 골라 여세요' : '책을 눌러 미리 보세요';
      return;
    }
    $('lib-name').textContent = t.title;
    const stateHtml = info ? `<i>사건 해결 ${dstr(new Date(info.at))}</i>` : G.UI.esc(state);
    $('lib-sub').innerHTML = `${G.Honors.level(t)} · ${ch ? `총 ${ch.length}장` : `방 ${t.rooms.length}`} · ${stateHtml}${G.Shop && G.Shop.owns(t.id) ? ' · <em>소장</em>' : ''}`;
  }

  // ───────── 연출 ─────────
  let walkT = 0, walking = false;
// The room is a painted set. Unproject floor taps into a perspective
  // ground plane so depth, stride, footfalls and the shadow agree.
  let inStudy=false, roomSet, studyArt, shadow, destination=null;
  const ground=new THREE.Plane(new THREE.Vector3(0,1,0),0);
  const standing=new THREE.Vector2(.49,.836);
  function buildStudy(){
    roomSet=scene.children.filter(o=>!o.isLight && o.visible && o!==glow);

    studyArt=new THREE.TextureLoader().load('img/study.webp?v=2');
    shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.14,.58),new THREE.MeshBasicMaterial({
      map:dotT,color:0x130907,transparent:true,opacity:.94,depthWrite:false
    }));
    shadow.rotation.x=-Math.PI/2;shadow.visible=false;scene.add(shadow);
  }
  function floorAt(u,v){
    ndc.set(2*u-1,1-2*v);ray.setFromCamera(ndc,camera);
    return ray.ray.intersectPlane(ground,new THREE.Vector3());
  }
  function studyLayout(){
    cam.pos.set(0,3.08,6.8);cam.look.set(0,1.45,0);cam.fov=48;
    camera.position.copy(cam.pos);camera.lookAt(cam.look);camera.fov=cam.fov;
    camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
    if(lastStop)standing.set(...mapSpot(lastStop));
    if(destination&&['dress','shelf'].includes(destination.action)){
      [destination.u,destination.v]=mapSpot(destination.action);
    }
    hero.position.copy(floorAt(standing.x,standing.y));
    if(destination){
      destination.point=floorAt(destination.u,destination.v);
      heroYawT=Math.atan2(destination.point.x-hero.position.x,destination.point.z-hero.position.z);
    }
  }
// Background and walk targets use the same centre crop in landscape.
  const panoramaAspect=1914/822;
  let wideArt=null, wide=false, cropX=1, cropY=1, lastStop='';
  function mapSpot(action){
    if(!wide)return action==='shelf'?[.31,.695]:[.78,.685];
    return [.5+((action==='shelf'?.294:.74)-.5)/cropX,.5+.246/cropY];
  }
  function frameRoom(){
    if(!studyArt)return;
    wide=camera.aspect>=1;
    if(wide&&!wideArt)wideArt=new THREE.TextureLoader().load('img/study-wide.webp?v=2');
    const art=wide?wideArt:studyArt;
    scene.background=art;
    roomSet.forEach(o=>o.visible=false);
    if(!wide){
      art.repeat.set(inStudy?1:.52,inStudy?1:.74);
      art.offset.set(inStudy?0:.022,inStudy?0:.13);
      return;
    }
    const scale=camera.aspect/panoramaAspect;
    cropX=Math.min(1,scale);cropY=Math.min(1,1/scale);
    if(!inStudy){
      const w=.53*cropX,h=.53*cropY;
      art.repeat.set(w,h);art.offset.set(.294-w/2,1-.71-.30*h);
      return;
    }
    art.repeat.set(cropX,cropY);art.offset.set((1-cropX)/2,(1-cropY)/2);
    const box=$('study-actions');
    box.style.setProperty('--case-x',mapSpot('shelf')[0]*100+'%');
    box.style.setProperty('--door-x',mapSpot('dress')[0]*100+'%');
    box.style.setProperty('--case-w',28/cropX+'%');
    box.style.setProperty('--door-w',17/cropX+'%');
  }

  function setStudy(active){
    if(active===inStudy)return;
    inStudy=active;destination=null;walking=false;drag=null;
    $('screen-library').classList.toggle('explore',active);
    $('study-actions').hidden=!active;$('study-actions').dataset.target='';
    $('study-mark').hidden=true;
    $('lib-tools').inert=active;
    $('lib-info').inert=active;

    books.forEach(o=>o.visible=!active);
    shadow.visible=active;layout();
  }
  let firstTour=false,moveTimer=0,pendingDoor=null;
  function enterStudy(walk=false,fromShelf=false){
    phase='study';resetWorld();setStudy(true);studyLayout();
    const data=G.Save.data;
    // Only returning from the shelf continues the first visit.
    if(!fromShelf){
      firstTour=!data.studyEntered && !(data.studyHints&1);
      if(!data.studyEntered){data.studyEntered=true;G.Save.persist()}
    }
    const gift=G.Atelier.pending()&&!data.coatGuideSeen;
    const reward=gift||(!data.dressGuideSeen&&G.Atelier.chapterDone()&&!G.Atelier.awarded());
    const hints=reward?1:firstTour&&!(data.studyHints&1)?0:3;
    // A resume dialog may cover the study. Consume the guide only when it can be seen.
    pendingDoor=reward?{gift,after:performance.now()+350}:null;
    clearTimeout(moveTimer);
    const tip=$('study-move');
    tip.hidden=reward||!firstTour||fromShelf;
    if(!tip.hidden)moveTimer=setTimeout(()=>{tip.hidden=true},5200);
    const guide=$('study-guide');
    guide.hidden=(hints&3)===3;
    guide.dataset.at=(hints&1)?'dress':'shelf';
    if(reward)firstTour=false;
    guide.querySelector('span').textContent=guide.hidden?'':(hints&1)?(gift?'첫 사건 해결 선물이 도착했어요. 의상실 문을 눌러 보세요.':'의상실이 열렸어요. 문을 눌러 보세요.'):'책장을 눌러 추리 연습을 시작하세요.';
    heroYaw=heroYawT=0;
    if(walk&&!reduce){
      lastStop='';
      hero.position.copy(floorAt(.39,.96));
      goTo(.49,.836,'enter');
      heroYaw=heroYawT;
    }
  }
  function goTo(u,v,action){
    if(phase!=='study'||G.UI.isOpen())return;
    if(action!=='enter')$('study-move').hidden=true;
    if(action==='shelf'||action==='dress'){
      const bit=action==='shelf'?1:2;
      const data=G.Save.data;
      if(!(data.studyHints&bit)){data.studyHints|=bit;G.Save.persist()}
      if($('study-guide').dataset.at===action)$('study-guide').hidden=true;
    }
    const point=floorAt(u,v);
    destination={u,v,action,point};
    const d=point.clone().sub(hero.position);
    heroYawT=Math.atan2(d.x,d.z);
    const pin=$('study-mark');
    pin.hidden=!!action;
    pin.style.left=u*100+'%';pin.style.top=v*100+'%';
    $('study-actions').dataset.target=action||'';
  }
  function floorTap(e){
    const r=cv.getBoundingClientRect();
    const u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;
    if(v<(wide?.71:.64))return;
    goTo(clamp(u,.13,.87),clamp(v,wide?.739:.673,.915),null);
  }
  function studyStep(dt){
    if(pendingDoor&&performance.now()>=pendingDoor.after&&phase==='study'&&!G.UI.isOpen()&&!$('study-guide').hidden){
      const data=G.Save.data;
      data.dressGuideSeen=true;
      if(pendingDoor.gift)data.coatGuideSeen=true;
      pendingDoor=null;G.Save.persist();snd('knock');
    }
    if(destination&&!G.UI.isOpen()){
      const {point,action}=destination;
      const distance=hero.position.distanceTo(point);
      const step=reduce?distance:Math.min(distance,dt*(wide?1.85:1.35));
      walking=distance>step;
      if(distance>0)hero.position.lerp(point,step/distance);
      const before=Math.floor(walkT/Math.PI);
      walkT+=step*5.1;
      if(!reduce&&before!==Math.floor(walkT/Math.PI))snd('step');
      if(!walking){
        lastStop=action==='dress'||action==='shelf'?action:'';
        standing.set(destination.u,destination.v);
        destination=null;hero.position.y=0;heroMat.rotation=0;heroView('front');
        $('study-mark').hidden=true;$('study-actions').dataset.target='';
        if(action==='dress'){heroAmp=0;G.Hero3D?.pose(0,0,0,0);G.Atelier.open()}
        if(action==='shelf'&&!G.Tutorial?.offer())revealShelf(run)
      }
    }
    shadow.position.copy(hero.position);shadow.position.y=.006;
  }
  async function revealShelf(id){
    phase='arrive';

    $('study-actions').dataset.target='shelf';
    await ready;
    if(!alive(id))return;
    await tween(.32,k=>{
      if(!reduce&&portrait){
        studyArt.repeat.set(1-.48*k,1-.26*k);studyArt.offset.set(.022*k,.13*k);
      }
      cv.style.opacity=String(1-k*.8);
    });
    if(!alive(id))return;
    setStudy(false);resetWorld();heroYaw=heroYawT=0;
    glow.material.opacity=.85;
    tween(.27,k=>{cv.style.opacity=String(.2+.8*k)});
    snd('page');
    await booksOut(id,focusIdx);
    if(alive(id)&&phase==='ring')api.onBrowse?.();
  }
  function returnStudy(){
    if(phase!=='ring'||!$('lib-listsheet').hidden)return;
    focusIdx=frontIndex();++run;
    lastStop='shelf';enterStudy(false,true);
  }

  async function booksOut(id, focus) {
    await ready;
    if (!alive(id)) return;
    refreshMarks(); books.forEach((bk) => refreshCover(bk));
    phase = 'out';
    RING.angle = RING.target = -focus * STEP;
    const jobs = books.map((bk, i) => wait(i * 0.045).then(() => alive(id) && flyOut(bk, id)));
    wait(0.5).then(() => { if (alive(id)) tween(0.9, (k) => { glow.material.opacity = 0.85 * (1 - k); }); });
    await Promise.all(jobs);
    if (!alive(id)) return;
    phase = 'ring'; shownIdx = -1; fillInfo(frontIndex()); showInfo(true);
    if (needBadge()) badgeScene();
  }
  async function flyOut(bk, id) {
    const s = bk.userData.shelf; bk.userData.mode = 'fly';
    await tween(0.16, (k) => { bk.position.z = s.pos.z + 0.3 * k; }, ease.out);
    if (!alive(id)) return;
    const from = bk.position.clone(), r0 = bk.rotation.y, s0 = bk.scale.x, flip = (bk.userData.i % 2 ? 1 : -1) * 0.7;
    await tween(0.8, (k) => {
      const t = ringSlot(bk.userData.i);
      bk.position.lerpVectors(from, t.pos, k); bk.position.y += Math.sin(k * Math.PI) * 0.55;
      bk.rotation.y = r0 + wrapA(t.rotY - r0) * k; bk.rotation.x = Math.sin(k * Math.PI) * flip;
      bk.scale.setScalar(lerp(s0, t.s, k));
    }, ease.out);
    if (!alive(id)) return;
    bk.rotation.x = 0; bk.userData.mode = 'ring';
  }
  // 둘러선 상태로 바로(설정·처음 화면 등에서 돌아올 때)
  async function ringNow(id, focus) {
    await ready;
    if (!alive(id)) return;
    refreshMarks(); books.forEach((bk) => refreshCover(bk));
    RING.angle = RING.target = -focus * STEP;
    books.forEach((bk) => { bk.userData.pivot.rotation.y = 0; bk.rotation.x = 0; bk.userData.mode = 'ring'; });
    phase = 'ring'; shownIdx = -1; fillInfo(frontIndex()); showInfo(true);
    if (needBadge()) badgeScene();
  }
  function backToShelf(bk, delay, id) {
    bk.userData.mode = 'fly';
    return wait(delay).then(() => {
      if (!alive(id)) return null;
      const s = bk.userData.shelf, from = bk.position.clone(), r0 = bk.rotation.y, s0 = bk.scale.x;
      return tween(0.6, (k) => {
        bk.position.lerpVectors(from, s.pos, k); bk.position.y += Math.sin(k * Math.PI) * 0.4;
        bk.rotation.y = r0 + wrapA(s.rotY - r0) * k; bk.scale.setScalar(lerp(s0, s.s, k));
      }, ease.io).then(() => { if (alive(id)) putOnShelf(bk); });
    });
  }
  // 펼칠 첫 장에 적을 것: 이어할 장(없으면 제1장)
  function pageText(t) {
    const st = G.Themes.stages(t.id);
    if (!st) return ['', t.rooms[0] ? t.rooms[0].title : t.title];
    const k = Math.max(0, G.Themes.chapterNow(t.id));
    return [`제 ${k + 1} 장`, (st[k] && st[k].title) || ''];
  }

  const snd = (name) => { try { if (G.Sound && G.Sound.play) G.Sound.play(name); } catch (e) { /* 소리 없음 */ } };
  function setVortexColors(t) {
    accentC.set(t.cover.accent);
    diskMat.uniforms.uA.value.set(t.cover.accent).lerp(new THREE.Color(0xffffff), 0.15);
    diskMat.uniforms.uB.value.set(t.cover.bg).lerp(new THREE.Color(t.cover.accent), 0.35);
  }
  // 고른 책을 앞으로 가져와 펼친다(다른 책은 책장으로 돌아간다)
  async function bringOpen(i, id, open = true) {
    const bk = books[i];
    books.forEach((o, j) => { if (o !== bk) backToShelf(o, Math.abs(wrapA((j - i) * STEP)) * 0.06, id); });
    bk.userData.mode = 'fly';
    const S = portrait ? 1.42 : 1.5, to = new THREE.Vector3(W / 2 * S, portrait ? 1.5 : 1.42, 1.3);
    const from = bk.position.clone(), r0 = bk.rotation.y, s0 = bk.scale.x;
    await tween(0.95, (k) => {
      bk.position.lerpVectors(from, to, k); bk.position.y += Math.sin(k * Math.PI) * 0.15;
      bk.rotation.y = r0 + wrapA(0 - r0) * k; bk.scale.setScalar(lerp(s0, S, k));
    }, ease.io);
    if (!alive(id) || !open) return;
    snd('flip');
    await tween(0.85, (k) => { bk.userData.pivot.rotation.y = -Math.PI * 0.93 * k; }, ease.back);
  }

  async function choose(i) {
    if (phase !== 'ring') return;
    const t = list[i];
    if (G.Themes.locked && G.Themes.locked(t.id)) {
      return G.Sampler.lockedBook(t);
    }
    setVortexColors(t);
    if (solved(t)) { viewSolved(i); return; }
    const p = progressOf(t);
    if (p) { reenter(i, p); return; }
    const id = ++run; phase = 'chosen'; showInfo(false);
    const bk = books[i];
    const [ph, pt] = pageText(t); drawPage(bk.userData.page, ph, pt); bk.userData.pageT.needsUpdate = true;
    heroView('front');
    await bringOpen(i, id);
    if (!alive(id)) return;
    suckIn(i, id);
  }

  // 하던 책: 책이 펼쳐지고 지나온 쪽들이 촤라락 넘어가다 책갈피 쪽에서 멈춘다 → 책갈피 카드
  let bmCtx = null;
  async function reenter(i, p) {
    const id = ++run; phase = 'chosen'; showInfo(false);
    const bk = books[i], t = list[i];
    bmCtx = { i, t, p };
    setMark(bk);
    drawPage(bk.userData.page, '', ''); bk.userData.pageT.needsUpdate = true;   // 펼치는 동안은 빈 쪽(책갈피 쪽은 넘긴 뒤에 드러난다)
    heroView('front');
    await bringOpen(i, id);
    if (!alive(id)) return;
    drawPage(bk.userData.page, p.head + (p.chTitle ? ` · ${p.chTitle}` : ''), '여기서 멈췄다', { sub: p.at });
    bk.userData.pageT.needsUpdate = true;
    buildRiffle(bk, p.done);
    await Promise.all(riffle.map((pg, j) => wait(j * (0.05 + j * 0.006)).then(() => {
      if (!alive(id)) return null;
      if (j % 3 === 0) snd('flip');
      return tween(0.32 + j * 0.02, (k) => { pg.rotation.y = -Math.PI * (0.9 - j * 0.004) * k; }, ease.out);
    })));
    if (!alive(id)) return;
    // 책갈피가 쪽 사이에서 솟아올라 멈춘 쪽 위에 눕는다
    const mk = bk.userData.mark;
    if (mk) {
      const y0 = mk.position.y;
      await tween(0.5, (k) => { mk.position.set(W * 0.34, lerp(y0, H / 2 - 0.01, k), D / 2 + 0.004); mk.rotation.z = -0.12 * k; }, ease.back);
      if (!alive(id)) return;
    }
    phase = 'bookmark';
    $('lib-bm-ch').textContent = p.head + (p.chTitle ? ` · ${p.chTitle}` : '');
    $('lib-bm-at').textContent = p.at ? `${p.at}에서 멈췄습니다` : '여기서 멈췄습니다';
    $('lib-bm').hidden = false;
    try { $('lib-bm-go').focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
  }
  function openNote() {
    if (!bmCtx) return;
    const { t, p } = bmCtx, box = $('lib-note-lines');
    box.textContent = p.memo || '아직 적은 것이 없습니다.\n사건 속 추리 노트(가방 맨 앞, 또는 노트 단추)에 적은 내용이 여기에 그대로 남습니다.';
    box.classList.toggle('empty', !p.memo);
    const sk = G.Save.loadDrawing(t.id, 'note', 'sketch'), img = $('lib-note-sketch');
    img.hidden = !sk; if (sk) img.src = sk; else img.removeAttribute('src');
    $('lib-bm').hidden = true; $('lib-note').hidden = false;
    try { $('lib-note-close').focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
  }
  function closeNote() {
    $('lib-note').hidden = true;
    if (phase !== 'bookmark') return;
    $('lib-bm').hidden = false;
    try { $('lib-bm-note').focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
  }
  function hideSheets() {
    ['lib-listsheet', 'lib-bm', 'lib-note', 'lib-pages', 'lib-last', 'lib-rec', 'lib-bubble', 'lib-badge', 'lib-fly'].forEach((k) => { const el = $(k); if (el) el.hidden = true; });
    const rv = $('lib-reveal'); if (rv) rv.classList.add('off');
  }
  // "여기서부터 이어 하기"
  function goOn() {
    if (phase !== 'bookmark' || !bmCtx) return;
    hideSheets();
    suckIn(bmCtx.i, ++run);
  }
  // "서재로": 책을 덮고 다시 둘러선다
  async function backToRing() {
    if (!['bookmark', 'record'].includes(phase) || !bmCtx) return;
    const i = bmCtx.i, id = ++run, bk = books[i], u = bk.userData;
    hideSheets(); phase = 'out';
    clearRiffle(); if (u.mark) homeMark(u.mark);
    const r0 = u.pivot.rotation.y;
    await tween(0.45, (k) => { u.pivot.rotation.y = r0 * (1 - k); }, ease.io);
    if (!alive(id)) return;
    heroView('front');
    RING.angle = RING.target = -i * STEP;
    await Promise.all(books.map((o, j) => (o.userData.mode === 'shelf'
      ? wait(Math.abs(wrapA((j - i) * STEP)) * 0.04).then(() => alive(id) && flyOut(o, id))
      : flyTo(o, id))));
    if (!alive(id)) return;
    phase = 'ring'; shownIdx = -1; fillInfo(frontIndex()); showInfo(true);
    if (needBadge()) badgeScene();
  }
  async function flyTo(bk, id) {
    bk.userData.mode = 'fly';
    const from = bk.position.clone(), r0 = bk.rotation.y, s0 = bk.scale.x;
    await tween(0.8, (k) => {
      const t = ringSlot(bk.userData.i);
      bk.position.lerpVectors(from, t.pos, k); bk.position.y += Math.sin(k * Math.PI) * 0.2;
      bk.rotation.y = r0 + wrapA(t.rotY - r0) * k; bk.scale.setScalar(lerp(s0, t.s, k));
    }, ease.io);
    if (!alive(id)) return;
    bk.rotation.x = 0; bk.userData.mode = 'ring';
  }

  // ───────── 해결한 책: 사건 기록 카드와 도장 ─────────
  const veilText = (txt) => { const sp = $('warp-veil') && $('warp-veil').querySelector('span'); if (sp) sp.textContent = txt; };
  const click = (el) => new Promise((res) => { const f = () => { el.removeEventListener('click', f); res(); }; el.addEventListener('click', f); });
  const esc = (v) => G.UI.esc(v);
  function stampSvgHtml(d, who) {
    const f = `rf${Math.random().toString(36).slice(2, 7)}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="사건 해결 도장 ${dstr(d)} ${tstr(d)} 탐정 ${esc(who)}">
      <defs><filter id="${f}"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>
      <g filter="url(#${f})" fill="none" stroke="#c3322b">
        <circle cx="100" cy="100" r="92" stroke-width="7"/><circle cx="100" cy="100" r="80" stroke-width="2.5"/>
        <path d="M30 76 H170 M30 124 H170" stroke-width="2.5"/>
        <g fill="#c3322b" stroke="none" text-anchor="middle">
          <text x="100" y="66" font-family="Cormorant Garamond, Georgia, serif" font-size="17" font-weight="600" letter-spacing="4">CASE CLOSED</text>
          <text x="100" y="112" font-family="Gowun Batang, serif" font-size="34" font-weight="700" letter-spacing="2">사건 해결</text>
          <text x="100" y="146" font-family="Gowun Batang, serif" font-size="16" font-weight="700">${dstr(d)} ${tstr(d)}</text>
          <text x="100" y="168" font-family="Gowun Batang, serif" font-size="15" textLength="${Math.min(124, 28 + [...String(who)].length * 13)}" lengthAdjust="spacingAndGlyphs">탐정 ${esc(who)}</text>
        </g>
      </g></svg>`;
  }
  // 사건 기록 카드. drop: 도장이 위에서 쾅 찍힌다
  function fillRecord(t, info, drop) {
    const st = G.Themes.stages(t.id), d = new Date(info.at), who = info.by || playerName();
    $('lib-rec-dl').innerHTML = `<dt>사건</dt><dd>${esc(t.title)} · ${st ? `총 ${st.length}장, ` : ''}공간 ${t.rooms.length}곳</dd>
      ${t.legacy ? '' : `<dt>원작</dt><dd lang="und">${esc(t.original)}</dd><dt>작가</dt><dd>${esc(t.authorKo)} (${esc(t.author)}), ${t.year}</dd>`}
      <dt>해결</dt><dd>${dstr(d)} ${tstr(d)}</dd>${spentRow(t)}<dt>탐정</dt><dd>${esc(who)}</dd>${G.Honors.record(t)}${ribbonRow(t, drop)}`;
    $('lib-rec-slot').innerHTML = `<div class="lib-stamp${drop ? ' drop' : ''}">${stampSvgHtml(d, who)}</div>`;
    $('lib-rec').hidden = false;
  }
  function spentRow(t) {
    const sec = G.Screens && G.Screens.spentOf ? G.Screens.spentOf(t.id) : 0;
    return sec > 0 ? `<dt>들인 시간</dt><dd>${G.Screens.fmtTime(sec)}</dd>` : '';
  }
  function ribbonRow(t, drop) {
    if (t.legacy || !G.Medal || !G.Medal.ribbon) return '';
    const m = medal(), all = m.total && m.count >= m.total;
    const note = drop ? (all ? `+1 · 약장 ${m.total}개를 다 모았습니다` : '+1 · 약장 보관함에 추가') : '약장 보관함에서 착용 가능';
    return `<dt>약장</dt><dd><span class="lib-rib">${G.Medal.ribbon(Object.assign({}, t.cover, { diff: t.diff, id:t.id }), 'width="108" height="53" aria-hidden="true"')}</span><b class="pin-name">${G.Insignia.title(t)}</b>${note}</dd>`;
  }
  // 위쪽 "도장 n / 19"
  function updateCount(pop) {
    const el = $('lib-count'); if (!el) return;
    const m = medal();
    if (!m.total) { el.hidden = true; return; }
    el.hidden = false;
    el.onclick=()=>{if(phase==='ring'&&$('lib-listsheet').hidden)G.Honors.collection()};
    el.innerHTML = m.season ? `<span class="medal-dot" aria-hidden="true"></span>명탐정 · 도장 <b>${m.count}</b> / ${m.total}` : `도장 <b>${m.count}</b> / ${m.total}`;
    el.insertAdjacentHTML('beforeend','<span aria-hidden="true">약장 ›</span>');
    if (pop) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  }
  const needBadge = () => { const m = medal(); return m.total > 0 && m.count >= m.total && !m.season; };
  // 원작 19권을 다 해결하면: 책들이 한 바퀴 돌고 시즌 1 명탐정 훈장 → "훈장 걸기" → 훈장이 탐정의 목으로 → 걸어 나온다
  async function badgeScene() {
    const id = ++run; phase = 'badge'; showInfo(false); hideSheets();
    const a0 = RING.angle;
    await tween(2.2, (k) => { RING.target = RING.angle = a0 - TAU * ease.io(k); }, ease.lin);
    if (!alive(id)) return;
    RING.angle = RING.target = a0;
    $('lib-medal').innerHTML = G.Medal.svg('aria-hidden="true"');
    const bd = $('lib-badge'); bd.hidden = false; bd.classList.remove('in'); void bd.offsetWidth; bd.classList.add('in');
    try { $('lib-badge-wear').focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
    await click($('lib-badge-wear'));
    if (!alive(id)) return;
    G.Save.data.medal = Object.assign({}, G.Save.data.medal, { s1: Date.now() }); G.Save.persist();
    const host = cv.getBoundingClientRect(), r = $('lib-medal').getBoundingClientRect();
    const fly = $('lib-fly'); fly.innerHTML = G.Medal.svg('width="100%" height="100%"', false);
    Object.assign(fly.style, { left: `${r.left - host.left}px`, top: `${r.top - host.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    fly.hidden = false; bd.hidden = true;
    heroView('front');
    const neck = hero.position.clone().add(new THREE.Vector3(0, use3D ? 1.42 : 1.11, 0)).project(camera);
    const tx = ((neck.x + 1) / 2) * cv.clientWidth, ty = ((1 - neck.y) / 2) * cv.clientHeight;
    requestAnimationFrame(() => Object.assign(fly.style, { left: `${tx - 9}px`, top: `${ty - 22}px`, width: '18px', height: '29px' }));
    await wait(1.0);
    fly.hidden = true;
    await refreshHero(); heroView('front');
    if (!alive(id)) return;
    snd('surprise');
    // 훈장을 단 탐정이 책들 앞으로 걸어 나온다
    const from = hero.position.clone(), to = portrait ? new THREE.Vector3(-0.72, 0, 1.55) : new THREE.Vector3(-1.55, 0, 1.0);
    await tween(0.9, (k) => { hero.position.lerpVectors(from, to, k); hero.position.y = Math.abs(Math.sin(k * Math.PI * 4)) * 0.05; }, ease.io);
    if (!alive(id)) return;
    await tween(0.35, (k) => { hero.position.y = Math.sin(k * Math.PI) * 0.18; }, ease.lin);
    if (!alive(id)) return;
    phase = 'ring'; shownIdx = -1; fillInfo(frontIndex());
    $('lib-kick').textContent = `시즌 1 명탐정 훈장 · 약장 ${medal().total + 1}개`;
    showInfo(true); updateCount(true);
  }

  // 마지막 장(결말 글). again: 기록 카드에서 다시 읽기
  function showLastPage(t, again) {
    return new Promise((res) => {
      const put = (e) => {
        $('lib-last-title').textContent = (e && e.title) || '사건의 전모';
        const txt = String((e && e.text) || '');
        const paras = txt.split(/(?:<br\s*\/?>\s*){2,}|\n\s*\n/).map((x) => x.trim()).filter(Boolean);
        $('lib-last-text').innerHTML = paras.map((x) => `<p>${x}</p>`).join('');
        const notes = G.closingNotes[t.id.slice(0, 2)];
        if (notes && G.Themes.solved(t.id)) {
          const block = document.createElement('details');
          block.innerHTML = '<summary>진상 다시 짚기</summary>' + notes.map((text,i) => '<h4>'+['관찰','반전','마지막 장'][i]+'</h4><p>'+G.UI.esc(text)+'</p>').join('');
          $('lib-last-text').append(block);
        }
        if (G.Themes.solved(t.id)) {
          const host=$('lib-last-text');host.dataset.caseId=t.id;
          const after=G.afterword?.[t.id.slice(0,2)];
          if(after){
            const detail=document.createElement('details');
            detail.innerHTML='<summary>사건 뒷이야기</summary><p>'+esc(after)+'</p>';
            host.append(detail);
          }
          G.loadRooms(t.id,()=>{ if(host.isConnected && host.dataset.caseId===t.id && !host.querySelector('.cb-replay')) G.Rebuild?.replay(t,host); });
        }
        $('lib-last-text').scrollTop = 0;
        $('lib-last-close').textContent = again ? '덮기' : '책을 덮는다';
        $('lib-last').hidden = false;
        try { $('lib-last-close').focus({ preventScroll: true }); } catch (err) { /* 무시 */ }
        click($('lib-last-close')).then(() => { $('lib-last').hidden = true; res(); });
      };
      if (G.Screens && G.Screens.endingOf) G.Screens.endingOf(t.id, put); else put(null);
    });
  }
  // 이름을 아직 안 정했으면 도장 찍기 전에 묻는다(설정에서 바꿀 수 있다)
  function askName() {
    if (G.Save.data.name) return Promise.resolve(G.Save.data.name);
    return new Promise((res) => {
      const box = $('lib-rec-name'), inp = $('lib-pname');
      box.hidden = false; inp.value = '';
      try { inp.focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
      const done = () => {
        const v = [...inp.value.trim()].slice(0, 10).join('') || '무명 탐정';
        G.Save.data.name = v; G.Save.persist();
        box.hidden = true; inp.onkeydown = null; $('lib-pname-ok').onclick = null;
        res(v);
      };
      $('lib-pname-ok').onclick = done;
      inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); done(); } };
    });
  }
  function recButtons(mode) {   // mode: 'clear'(방금 해결: 서재로만) | 'view'(다시 볼 때)
    $('lib-rec-last').hidden = mode !== 'view';
    $('lib-rec-pages').hidden = mode !== 'view';
    $('lib-rec-btns').style.visibility = 'visible';
  }
  // 해결한 책을 고르면: 앞으로 나와(덮인 채) 사건 기록 카드
  async function viewSolved(i) {
    const id = ++run; phase = 'chosen'; showInfo(false);
    const bk = books[i], t = list[i];
    bmCtx = { i, t };
    refreshCover(bk);
    heroView('front');
    await bringOpen(i, id, false);
    if (!alive(id)) return;
    phase = 'record';
    fillRecord(t, solvedInfo(t), false);
    recButtons('view');
    try { $('lib-rec-back').focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
  }
  async function rereadLast() {
    if (phase !== 'record' || !bmCtx) return;
    $('lib-rec').hidden = true;
    await showLastPage(bmCtx.t, true);
    if (phase === 'record') $('lib-rec').hidden = false;
  }
  // ───────── 지나온 기록: 책 넘겨 보기(연 공간의 이야기 조각) ─────────
  let pages = [], pageAt = 0, pagesBack = null;
  const parasHtml = (txt) => String(txt || '').split(/(?:<br\s*\/?>\s*){2,}|\n\s*\n/).map((x) => x.trim()).filter(Boolean).map((x) => `<p>${x}</p>`).join('');
  function openPages() {
    if (!bmCtx || !['bookmark', 'record'].includes(phase)) return;
    const back = phase === 'bookmark' ? 'lib-bm' : 'lib-rec', want = phase;
    G.Screens.fragmentsOf(bmCtx.t.id, (list) => {
      if (phase !== want) return;
      pages = list; pageAt = 0; pagesBack = back;
      $(back).hidden = true; $('lib-note').hidden = true;
      renderPage(0);
      $('lib-pages').hidden = false;
      try { $('lib-pg-close').focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
    });
  }
  function renderPage(dir) {
    const box = $('lib-pages'), prev = $('lib-pg-prev'), next = $('lib-pg-next');
    if (!pages.length) {
      $('lib-pg-k').textContent = '지 나 온 기 록';
      $('lib-pg-title').textContent = '아직 기록이 없습니다';
      $('lib-pg-text').innerHTML = '<p>공간을 열 때마다 이야기 조각이 한 장씩 쌓입니다.</p>';
      prev.disabled = true; next.disabled = true;
      return;
    }
    const pg = pages[pageAt];
    $('lib-pg-k').textContent = `기록 ${pageAt + 1} / ${pages.length} · ${pg.place}`;
    $('lib-pg-title').textContent = pg.title;
    $('lib-pg-text').innerHTML = parasHtml(pg.text);
    $('lib-pg-text').scrollTop = 0;
    prev.disabled = pageAt === 0; next.disabled = pageAt >= pages.length - 1;
    if (dir) { box.classList.remove('flip-l', 'flip-r'); void box.offsetWidth; box.classList.add(dir > 0 ? 'flip-r' : 'flip-l'); snd('flip'); }
  }
  function flipPage(d) { const n = pageAt + d; if (n < 0 || n >= pages.length) return; pageAt = n; renderPage(d); }
  function closePages() {
    $('lib-pages').hidden = true;
    if (pagesBack && (phase === 'bookmark' || phase === 'record')) $(pagesBack).hidden = false;
  }
  const pagesOpen = () => !$('lib-pages').hidden;

  // ───────── 게임에서 나왔을 때: 펼친 책(멈춘 쪽, 책갈피)이 덮이며 다시 둘러선다 ─────────
  async function closeScene(i) {
    const id = ++run; resetWorld(); phase = 'chosen'; showInfo(false);
    refreshMarks(); books.forEach((b) => refreshCover(b));
    const bk = books[i], t = list[i], u = bk.userData, p = progressOf(t);
    u.mode = 'fly';
    const S = portrait ? 1.42 : 1.5;
    bk.position.set(W / 2 * S, portrait ? 1.5 : 1.42, 1.3); bk.rotation.set(0, 0, 0); bk.scale.setScalar(S); u.pivot.rotation.y = -Math.PI * 0.93;
    if (p) drawPage(u.page, p.head + (p.chTitle ? ` · ${p.chTitle}` : ''), '여기서 멈췄다', { sub: p.at }); else drawPage(u.page, '', '');
    u.pageT.needsUpdate = true;
    const mk = u.mark;
    if (mk) { mk.position.set(W * 0.34, H / 2 - 0.01, D / 2 + 0.004); mk.rotation.z = -0.12; }
    heroView('front');
    const veil = $('warp-veil');
    veilText('서재로'); veil.classList.remove('fade'); veil.hidden = false; veil.style.opacity = 1;
    await tween(0.5, (k) => { veil.style.opacity = 1 - k; }, ease.out);
    veil.hidden = true;
    if (!alive(id)) return;
    await wait(0.3);
    if (!alive(id)) return;
    // 책갈피가 쪽 사이로 들어가고 책이 덮인다
    if (mk) { const a = mk.position.clone(), b = new THREE.Vector3(W * 0.12, H / 2 + 0.035, D / 2 - 0.035); tween(0.4, (k) => { mk.position.lerpVectors(a, b, k); mk.rotation.z = -0.12 * (1 - k); }, ease.io); }
    snd('flip');
    await tween(0.6, (k) => { u.pivot.rotation.y = -Math.PI * 0.93 * (1 - k); }, ease.io);
    if (!alive(id)) return;
    if (mk) homeMark(mk);
    RING.angle = RING.target = -i * STEP;
    phase = 'out';
    await Promise.all(books.map((o, j) => (o === bk ? flyTo(o, id) : wait(Math.abs(wrapA((j - i) * STEP)) * 0.04).then(() => alive(id) && flyOut(o, id)))));
    if (!alive(id)) return;
    phase = 'ring'; shownIdx = -1; fillInfo(frontIndex()); showInfo(true);
    if (needBadge()) badgeScene();
  }

  // ───────── 다 깼을 때: 책에서 튕겨 나와 헥헥 → 마지막 장 → 책을 덮으면 원작 공개 → 도장 ─────────
  let panting = false;
  const drops = [];
  async function clearScene(i) {
    const id = ++run; resetWorld(); phase = 'clear';
    const bk = books[i], t = list[i], u = bk.userData;
    bmCtx = { i, t };
    setVortexColors(t);
    if (!t.legacy) setCover(bk, hiddenCoverCanvas(t, u.icon));   // 원작은 책을 덮은 뒤에 드러난다
    u.coverKey = null;
    if (u.mark) u.mark.visible = false;
    // 책이 펼쳐진 채 앞에 떠 있고, 소용돌이가 거꾸로 돈다
    u.mode = 'fly';
    const S = portrait ? 1.42 : 1.5;
    bk.position.set(W / 2 * S, portrait ? 1.5 : 1.42, 1.3); bk.rotation.set(0, 0, 0); bk.scale.setScalar(S); u.pivot.rotation.y = -Math.PI * 0.93;
    drawPage(u.page, '', '', { fin: true }); u.pageT.needsUpdate = true;
    bk.updateMatrixWorld(true);
    const c = bk.localToWorld(new THREE.Vector3(-W / 2, 0, D / 2 + 0.03));
    outflow = true; vortex.position.copy(c); vortex.visible = true; spin = 1.4; setGrow(1);
    for (let k = 0; k < NP; k++) { parts.r[k] = Math.random() * 2.4; parts.th[k] = Math.random() * TAU; }
    scraps.forEach((s) => { respawnScrap(s); s.r = Math.random() * 2.5; s.m.visible = true; });
    hero.visible = false;
    const veil = $('warp-veil');
    veilText('책 밖으로'); veil.classList.remove('fade'); veil.hidden = false; veil.style.opacity = 1;
    await tween(0.6, (k) => { veil.style.opacity = 1 - k; }, ease.out);
    veil.hidden = true;
    if (!alive(id)) return;
    await wait(0.35);
    if (!alive(id)) return;
    // 탐정이 튕겨 나와 바닥에 떨어진다
    const land = portrait ? new THREE.Vector3(-0.42, 0, 1.95) : new THREE.Vector3(-1.3, 0, 0.75);
    heroView('front'); hero.visible = true; hero.center.set(0.5, 0.5); heroMat.opacity = 1;
    const mid = HERO_H * (0.5 - FEET.y);
    snd('flap');
    await tween(1.0, (k) => {
      const q = new THREE.Vector3().lerpVectors(c, new THREE.Vector3(land.x, mid, land.z), k);
      q.y += Math.sin(k * Math.PI) * 0.9;
      hero.position.copy(q);
      const sc = lerp(0.08, 1, ease.out(k));
      hero.scale.set(HERO_H / 2 * sc, HERO_H * sc, 1);
      heroMat.rotation = (1 - k) * TAU * 2.2;
    }, ease.lin);
    if (!alive(id)) return;
    heroMat.rotation = 0; hero.center.set(FEET.x, FEET.y); hero.position.set(land.x, 0, land.z);
    snd('knock');
    cam.shake = reduce ? 0 : 0.03;
    tween(0.45, (k) => { const sq = Math.sin(k * Math.PI) * (1 - k); hero.scale.set(HERO_H / 2 * (1 + 0.35 * sq), HERO_H * (1 - 0.3 * sq), 1); cam.shake = reduce ? 0 : 0.03 * (1 - k); }, ease.lin);
    tween(0.7, (k) => { setGrow(1 - k); spin = 1.4 * (1 - k); }, ease.in).then(() => { if (alive(id)) { vortex.visible = false; outflow = false; scraps.forEach((sc) => { sc.m.visible = false; }); } });
    await wait(0.5);
    if (!alive(id)) return;
    // 헥헥
    panting = true; $('lib-bubble').hidden = false;
    drops.forEach((d, k) => { d.s.visible = true; d.t = k / 3; });
    await wait(2.6);
    if (!alive(id)) return;
    // 마지막 장: 카메라가 책으로 다가가고 탐정은 옆으로 비켜선다
    const camFrom = cam.pos.clone(), lookFrom = cam.look.clone(), bc = bk.localToWorld(new THREE.Vector3(-W / 2, 0, 0));
    tween(0.9, (k) => { cam.pos.lerpVectors(camFrom, new THREE.Vector3(bc.x, bc.y + 0.15, bc.z + (portrait ? 2.4 : 2.0)), k); cam.look.lerpVectors(lookFrom, bc, k); }, ease.io);
    const hx = hero.position.x;
    tween(0.9, (k) => { hero.position.x = lerp(hx, hx - (portrait ? 1.6 : 0.9), k); }, ease.io);
    await wait(0.6);
    if (!alive(id)) return;
    $('lib-bubble').hidden = true; panting = false; drops.forEach((d) => { d.s.visible = false; }); heroReset(); hero.position.set(hx - (portrait ? 1.6 : 0.9), 0, land.z);
    await showLastPage(t, false);
    if (!alive(id)) return;
    // 책을 덮는다 → 빛 띠가 지나가며 원작 표지가 드러난다
    snd('flip');
    await tween(0.7, (k) => { u.pivot.rotation.y = -Math.PI * 0.93 * (1 - k); }, ease.io);
    if (!alive(id)) return;
    const sh = u.shine;
    await tween(1.0, (k) => { sh.position.x = lerp(-W * 0.7, W * 0.7, k); sh.material.opacity = Math.sin(k * Math.PI); }, ease.io);
    if (!alive(id)) return;
    setCover(bk, realCoverCanvas(t, u.icon));
    await tween(0.5, (k) => { sh.position.x = lerp(W * 0.7, -W * 0.2, k); sh.material.opacity = Math.sin(k * Math.PI) * 0.6; }, ease.out);
    sh.material.opacity = 0;
    if (!alive(id)) return;
    if (!t.legacy) {
      $('lib-rv-t').textContent = t.original;
      $('lib-rv-a').textContent = `${t.authorKo} (${t.author}) · ${t.year}`;
      $('lib-reveal').classList.toggle('portrait', portrait);
      $('lib-reveal').classList.remove('off');
      await wait(1.2);
      if (!alive(id)) return;
    }
    // 사건 기록 카드: 이름(처음 한 번) → 도장 쾅
    const info = solvedInfo(t) || { at: Date.now(), by: '' };
    phase = 'record';
    $('lib-rec-dl').innerHTML = ''; $('lib-rec-slot').innerHTML = '';
    $('lib-rec-btns').style.visibility = 'hidden'; $('lib-rec').hidden = false;
    if (!info.by) {
      $('lib-rec').classList.add('naming');   // 이름 칸만 작게(뒤의 원작 표지가 보이게)
      const who = await askName();
      $('lib-rec').classList.remove('naming');
      if (!alive(id)) return;
      info.by = who;
      const sv = G.Save.theme(t.id); sv.solved = Object.assign({ at: info.at }, sv.solved || {}, { by: who }); G.Save.persist();
    }
    if (document.fonts && document.fonts.load) { try { await Promise.race([document.fonts.load('700 16px "Gowun Batang"', `탐정 ${info.by}0123456789.:`), new Promise((r) => setTimeout(r, 1500))]); } catch (e) { /* 무시 */ } }
    if (!alive(id)) return;
    fillRecord(t, info, true);
    await wait(0.42);
    if (!alive(id)) return;
    snd('knock');
    const rec = $('lib-rec'); rec.classList.remove('thud'); void rec.offsetWidth; rec.classList.add('thud');
    cam.shake = reduce ? 0 : 0.025; tween(0.3, (k) => { cam.shake = reduce ? 0 : 0.025 * (1 - k); }, ease.lin);
    refreshCover(bk, true);
    updateCount(true); refreshHero();
    await wait(0.5);
    if (!alive(id)) return;
    recButtons('clear');
    try { $('lib-rec-back').focus({ preventScroll: true }); } catch (e) { /* 무시 */ }
  }
  // 기록 카드의 "서재로": 방금 해결했으면 그 자리에서 다시 둘러서고, 다시 보던 중이면 책을 돌려보낸다
  function recBack() {
    if (phase !== 'record' || !bmCtx) return;
    if ($('lib-rec-last').hidden) { const i = bmCtx.i; hideSheets(); show({ focus: i }); return; }
    backToRing();
  }

  // 회오리: 펼친 책 위에 그 책 색의 블랙홀이 생기고 탐정이 빨려 들어간다 → onPick
  async function suckIn(i, id) {
    const bk = books[i], t = list[i];
    heroView('front');
    phase = 'vortex';
    const c = bk.localToWorld(new THREE.Vector3(-W / 2, 0, D / 2 + 0.03));
    vortex.position.copy(c); vortex.visible = true; spin = 1; setGrow(0);
    scraps.forEach((s) => { respawnScrap(s); s.m.visible = false; });
    await tween(1.1, (k) => setGrow(k * 0.55), ease.out);
    if (!alive(id)) return;
    scraps.forEach((s, j) => wait(j * 0.03).then(() => { if (alive(id)) s.m.visible = true; }));
    const bookAt = bk.position.clone(), camFrom = cam.pos.clone(), lookFrom = cam.look.clone(), fov0 = cam.fov;
    const camTo = c.clone().add(new THREE.Vector3(0, 0.02, portrait ? 1.0 : 0.85));
    const pull = pullHero(c, id);
    await tween(3.0, (k) => {
      setGrow(0.55 + 0.45 * Math.min(1, k * 1.6)); spin = 1 + k * 2.2;
      cam.pos.lerpVectors(camFrom, camTo, ease.in(k));
      cam.look.lerpVectors(lookFrom, c, Math.min(1, k * 1.5));
      cam.fov = lerp(fov0, reduce ? fov0 : 78, ease.in(k));
      cam.roll = reduce ? 0 : ease.in(k) * 0.9;
      cam.shake = reduce ? 0 : k * 0.018;
      bk.position.set(bookAt.x + (Math.random() - 0.5) * 0.01 * k, bookAt.y + (Math.random() - 0.5) * 0.01 * k, bookAt.z);
    }, ease.lin);
    await pull;
    if (!alive(id)) return;
    const veil = $('warp-veil');
    veilText('사건 속으로'); veil.hidden = false; veil.classList.remove('fade');
    await tween(0.22, (k) => { veil.style.opacity = k; }, ease.in);
    if (!alive(id)) return;
    phase = 'warped';
    clearTimeout(warpGuard);
    warpGuard = setTimeout(() => { if (phase === 'warped' && running) { liftVeil(); show({ focus: i }); } }, 12000);   // 들어가지 못했으면(방 준비 중 등) 서재로
    if (api.onPick) api.onPick(t.id);
  }
  let warpGuard = 0;
  function liftVeil() {
    const veil = $('warp-veil'); if (!veil || veil.hidden) return;
    veil.classList.add('fade'); veil.style.opacity = 0;
    setTimeout(() => { if (veil.style.opacity === '0') veil.hidden = true; }, 700);
  }
  async function pullHero(c, id) {
    hero.center.set(0.5, 0.5); hero.position.y += HERO_H * (0.5 - FEET.y);
    const p0 = hero.position.clone(), z0 = p0.z - c.z;
    await tween(0.5, (k) => { hero.position.y = p0.y + Math.sin(k * Math.PI * 3) * 0.05 + k * 0.25; heroMat.rotation = Math.sin(k * 20) * 0.08 * k; }, ease.lin);
    if (!alive(id)) return;
    const d1 = hero.position.clone().sub(c), r1 = Math.hypot(d1.x, d1.y), th1 = Math.atan2(d1.y, d1.x);
    await tween(2.4, (k) => {
      const e = ease.in(k), zk = Math.min(1, k * 2.2);
      const r = r1 * Math.pow(1 - e, 1.4) * (1 + 0.25 * Math.sin(k * Math.PI) * (1 - zk));
      const th = th1 + TAU * 2.6 * Math.pow(k, 1.5);
      const z = lerp(z0, 0.45, ease.out(zk)) * (1 - e) + 0.03;
      hero.position.set(c.x + Math.cos(th) * r, c.y + Math.sin(th) * r, c.z + z);
      const sh = Math.pow(1 - e, 0.9) * 0.9 + 0.02;
      hero.scale.set(HERO_H / 2 * sh * (1 - 0.5 * e), HERO_H * sh * (1 + 0.7 * e), 1);
      heroMat.rotation = th - Math.PI / 2 + Math.sin(k * 30) * 0.1 * (1 - k);
      heroMat.opacity = k > 0.88 ? 1 - (k - 0.88) / 0.12 : 1;
    }, ease.lin);
    if (alive(id)) hero.visible = false;
  }

  function resetWorld() {
    tweens = []; walking = false;
    hideSheets(); clearRiffle(); bmCtx = null;
    panting = false; drops.forEach((d) => { d.s.visible = false; }); outflow = false;
    const rec = $('lib-rec'); if (rec) rec.classList.remove('thud', 'naming');
    books.forEach((bk) => { putOnShelf(bk); bk.userData.shine.material.opacity = 0; if (bk.userData.mark) homeMark(bk.userData.mark); });
    vortex.visible = false; setGrow(0); spin = 1;
    scraps.forEach((s) => { s.m.visible = false; });
    heroReset(); heroView('front'); hero.position.copy(heroB());
    glow.material.opacity = 0;
    cam.pos.copy(base.pos); cam.look.copy(base.look); cam.fov = base.fov; cam.roll = 0; cam.shake = 0;
    showInfo(false); $('lib-skip').hidden = true;
  }

  // ───────── 입력 ─────────
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let drag = null;
  // 누른 자리의 책: 화면에 보이는 면에 맞은 가장 앞의 고리 책. 2026-12-10 시험: 옆 책(레번워스)을 눌렀는데 가운데 책이 열렸다.
  // 원인: 가운데 책의 외곽선(선 도형)은 광선이 1 m 안만 지나가도 맞았다(three.js 선 판정 기본 폭). 면(메시)에 맞은 것만 센다.
  // 숨긴 판(넘김 종이)·다 투명한 빛 띠도 건너뛴다.
  const shownMesh = (o) => {
    if (!o.isMesh) return false;
    for (let p = o; p; p = p.parent) if (!p.visible) return false;
    const ms = [].concat(o.material || []);
    return !ms.length || ms.some((m) => !(m.transparent && m.opacity < 0.05));
  };
  function bookAt(x, y) {
    const r = cv.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(books, true).find((h) => { const bk = h.object.userData.book; return bk && bk.userData.mode === 'ring' && shownMesh(h.object); });
    return hit ? hit.object.userData.book.userData.i : -1;
  }
  function bindInput() {
    cv.addEventListener('pointerdown', (e) => {
      if(phase==='study'){floorTap(e);return}
      if (phase !== 'ring') return;
      drag = { x: e.clientX, a: RING.angle, last: e.clientX, t: performance.now(), moved: false, v: 0 };
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
      cv.classList.add('drag');
    });
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) drag.moved = true;
      const now = performance.now(), dt = Math.max(1, now - drag.t);
      drag.v = (e.clientX - drag.last) / dt; drag.last = e.clientX; drag.t = now;
      RING.angle = RING.target = drag.a + dx * (portrait ? 0.009 : 0.0055);
    });
    const end = (e) => {
      if (!drag) return;
      const d = drag; drag = null; cv.classList.remove('drag');
      if (!d.moved && e && e.type === 'pointerup') {
        const i = bookAt(e.clientX, e.clientY);
        if (i >= 0) { if (i === frontIndex()) choose(i); else turnTo(i); }   // 옆 책은 가운데로 돌려 오기만(열지 않는다)
        return;
      }
      RING.target = Math.round((RING.angle + d.v * (portrait ? 0.009 : 0.0055) * 160) / STEP) * STEP;
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    $('study-shelf').onclick=()=>goTo(...mapSpot('shelf'),'shelf');
    $('study-door').onclick=()=>goTo(...mapSpot('dress'),'dress');
    $('lib-return').onclick=returnStudy;
    $('lib-prev').onclick = () => { if (phase === 'ring') RING.target += STEP; };
    $('lib-list').onclick = openList; $('lib-list-close').onclick = closeList; $('lib-resume').onclick = resume;
    $('lib-next').onclick = () => { if (phase === 'ring') RING.target -= STEP; };
    $('lib-bm-go').onclick = goOn;
    $('lib-bm-back').onclick = backToRing;
    $('lib-bm-note').onclick = openNote;
    $('lib-note-close').onclick = closeNote;
    $('lib-rec-back').onclick = recBack;
    $('lib-rec-last').onclick = rereadLast;
    $('lib-rec-pages').onclick = openPages;
    $('lib-bm-pages').onclick = openPages;
    $('lib-pg-close').onclick = closePages;
    $('lib-pg-prev').onclick = () => flipPage(-1);
    $('lib-pg-next').onclick = () => flipPage(1);
    {   // 넘겨 보기: 좌우로 밀어도 넘어간다
      let sx = null;
      $('lib-pages').addEventListener('pointerdown', (e) => { sx = e.clientX; });
      $('lib-pages').addEventListener('pointerup', (e) => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) flipPage(dx < 0 ? 1 : -1); });
    }
    window.addEventListener('keydown', (e) => {
      if (!running || (G.UI && G.UI.isOpen && G.UI.isOpen())) return;
      if ((phase === 'bookmark' || phase === 'record') && pagesOpen()) {   // 지나온 기록: ← → 로 넘기고 Esc 로 덮는다
        if (e.key === 'ArrowLeft') flipPage(-1); else if (e.key === 'ArrowRight') flipPage(1); else if (e.key === 'Escape') closePages();
        return;
      }
      if (phase === 'bookmark') {   // 단추는 Enter·Space 로 누른다. Esc: 노트 덮기 → 서재로
        if (e.key === 'Escape') { if (!$('lib-note').hidden) closeNote(); else backToRing(); }
        return;
      }
      if (phase === 'record' || phase === 'clear') {   // Esc: 다시 읽던 마지막 장 덮기 → (다시 보던 중이면) 서재로
        if (e.key === 'Escape' && e.target.tagName !== 'INPUT' && phase === 'record') {
          if (!$('lib-last').hidden) $('lib-last-close').click(); else if (!$('lib-rec-last').hidden) backToRing();
        }
        return;
      }
      if (phase !== 'ring') return;
      if(e.key==='Escape')returnStudy();
      if (e.key === 'ArrowLeft') RING.target += STEP;
      else if (e.key === 'ArrowRight') RING.target -= STEP;
      else if (e.key === 'Enter') choose(frontIndex());
    });
    window.addEventListener('resize', layout);
    if(window.ResizeObserver)new ResizeObserver(()=>{if(running&&cv.clientWidth&&cv.clientHeight)layout()}).observe(cv);
  }

  function layout() {
    if (!renderer) return;
    const w = cv.clientWidth || window.innerWidth, h = cv.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
    portrait = camera.aspect < 0.9;
    frameRoom();
    base.fov = portrait ? 58 : 45;
    base.pos.set(0, portrait ? 1.85 : 1.92, portrait ? 4.3 : 4.45);
    base.look.set(0, portrait ? 1.45 : 1.61, -1);
    if(inStudy){studyLayout();return}
    if (!['vortex', 'warped', 'walk'].includes(phase)) { cam.pos.copy(base.pos); cam.look.copy(base.look); cam.fov = base.fov; }
    if (['arrive', 'out', 'ring', 'idle'].includes(phase) && hero) hero.position.x = heroB().x;
  }

  // ───────── 매 프레임 ─────────
  const clock = new THREE.Clock();
  const tmpV = new THREE.Vector3();
  let T = 0;
  function update(dt) {
    T += dt; const t = T;
    stepTweens(dt);
    if(inStudy)studyStep(dt);
    else if(shadow){shadow.visible=hero.visible&&['ring','out'].includes(phase);shadow.position.copy(hero.position);shadow.position.y=.006;}
    if (walking && !use3D) { hero.position.y = Math.abs(Math.sin(walkT)) * 0.05; heroMat.rotation = Math.sin(walkT) * 0.05; }
    if (panting) {
      hero.position.y = Math.abs(Math.sin(t * 11)) * 0.025;
      hero.scale.set(HERO_H / 2 * (1 + Math.sin(t * 11) * 0.015), HERO_H * (1 - Math.sin(t * 11) * 0.02), 1);
      drops.forEach((d, k) => {
        d.t = (d.t + dt * 0.9) % 1;
        const side = k === 1 ? 1 : -1;
        d.s.position.set(hero.position.x + side * (0.22 + d.t * 0.25), 1.62 + d.t * 0.12 - d.t * d.t * 0.5, hero.position.z + 0.05);
        d.s.material.opacity = 1 - d.t;
      });
      tmpV.set(hero.position.x + 0.15, 2.05, hero.position.z).project(camera);
      const bb = $('lib-bubble');
      bb.style.left = `${((tmpV.x + 1) / 2) * cv.clientWidth}px`; bb.style.top = `${((1 - tmpV.y) / 2) * cv.clientHeight}px`;
    }
    if (phase === 'ring' && !drag) { RING.angle += (RING.target - RING.angle) * Math.min(1, dt * 9); fillInfo(frontIndex()); }
    books.forEach((bk) => {
      if (bk.userData.mode !== 'ring') return;
      const s = ringSlot(bk.userData.i);
      bk.position.copy(s.pos); bk.position.y += Math.sin(t * 1.3 + bk.userData.i) * 0.015;
      bk.rotation.set(0, s.rotY, 0); bk.scale.setScalar(s.s);
    });
    if (vortex.visible) { vortexTick(dt, t); vortex.quaternion.copy(camera.quaternion); }
    heroSync(dt, t);
    camera.position.copy(cam.pos);
    if (cam.shake) camera.position.add(new THREE.Vector3((Math.random() - 0.5) * cam.shake, (Math.random() - 0.5) * cam.shake, 0));
    camera.up.set(Math.sin(cam.roll), Math.cos(cam.roll), 0);
    camera.lookAt(cam.look);
    if (camera.fov !== cam.fov) { camera.fov = cam.fov; camera.updateProjectionMatrix(); }
  }
  function frame() {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    update(Math.min(0.05, clock.getDelta()));
    renderer.render(scene, camera);
  }

  // ───────── 준비 ─────────
  function init() {
    if (built) return;
    built = true;
    cv = $('library-canvas');
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x2a1a0e);
    scene.fog = new THREE.Fog(0x2a1a0e, 10, 22);
    camera = new THREE.PerspectiveCamera(45, 1, 0.05, 60);
    edgeV = tex(canvas(64, 64, (x) => { x.fillStyle = '#efe4cb'; x.fillRect(0, 0, 64, 64); x.fillStyle = 'rgba(120,96,60,.35)'; for (let i = 0; i < 64; i += 3) x.fillRect(i, 0, 1, 64); }));
    edgeH = tex(canvas(64, 64, (x) => { x.fillStyle = '#efe4cb'; x.fillRect(0, 0, 64, 64); x.fillStyle = 'rgba(120,96,60,.35)'; for (let i = 0; i < 64; i += 3) x.fillRect(0, i, 64, 1); }));
    buildRoom();buildStudy();
    spriteMat = new THREE.SpriteMaterial({ transparent: true, alphaTest: 0.04 });
    heroSprite = new THREE.Sprite(spriteMat); heroSprite.renderOrder = 11; scene.add(heroSprite);
    heroRoot = new THREE.Group(); heroPivot = new THREE.Group(); heroBody = new THREE.Group();
    heroBody.position.y = -MID; heroPivot.add(heroBody); heroRoot.add(heroPivot); scene.add(heroRoot);
    // 탐정 얼굴 앞에서 따라다니는 작은 등불. 탐정 모델(MToon)은 반구·주변광을 10%만 받고 점·스포트 빛으로만 밝아져,
    // 그 빛이 약한 자리에서는 검게 보인다. 거리가 짧아(2.4 m) 책장·바닥은 거의 그대로이고, 책은 MeshBasic 이라 빛을 받지 않는다.
    heroLight = new THREE.PointLight(0xfff2e4, 0, 2.4, 2); scene.add(heroLight);
    hero = { position: new THREE.Vector3(), scale: new THREE.Vector3(HERO_H / 2, HERO_H, 1), center: new THREE.Vector2(FEET.x, FEET.y), visible: true };
    heroMat = { rotation: 0, opacity: 1 };
    // 땀방울(헥헥)
    const dropT = tex(canvas(64, 96, (x) => { x.fillStyle = '#9fd3ff'; x.strokeStyle = '#1f1b24'; x.lineWidth = 6; x.beginPath(); x.moveTo(32, 6); x.bezierCurveTo(52, 40, 58, 58, 58, 66); x.arc(32, 66, 26, 0, Math.PI); x.bezierCurveTo(6, 58, 12, 40, 32, 6); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(24, 62, 6, 0, TAU); x.fill(); }));
    for (let k = 0; k < 3; k++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dropT, transparent: true, depthTest: false }));
      sp.scale.set(0.07, 0.105, 1); sp.visible = false; sp.renderOrder = 14; scene.add(sp); drops.push({ s: sp, t: Math.random() });
    }
    heroReset();
    list = G.Themes.all();
    STEP = TAU / list.length;
    bindInput();
    layout();
    // 표지 글꼴과 문양이 준비되면 책을 만든다
    ready = (async () => {
      await loadHero(sex());
      heroView(heroSide);   // 그사이 걸어 들어오기가 시작됐으면 그 방향 그대로
      const fonts = (async () => {
        if (!document.fonts || !document.fonts.load) return;
        const cjk = list.filter((t) => t.script !== 'latin').map((t) => t.original + t.author).join('');
        const ko = list.map((t) => t.title + t.authorKo + eraShort(t)).join('') + '프랑스미국영국일본한국 ·0123456789제장원작?사건해결탐정.:' + playerName();
        await Promise.all([
          document.fonts.load('400 16px "Gowun Dodum"', '사건을 해결하면 드러납니다'),
          document.fonts.load('600 17px "Cormorant Garamond"', 'CASE CLOSED'),
          document.fonts.load('600 56px "Cormorant Garamond"', list.map((t) => t.original).join(' ')),
          document.fonts.load('italic 600 32px "Cormorant Garamond"', list.map((t) => t.author).join(' ')),
          document.fonts.load('700 60px "Noto Serif JP"', cjk),
          document.fonts.load('700 40px "Gowun Batang"', ko),
          document.fonts.load('400 24px "Gowun Batang"', ko),
          document.fonts.load('400 18px "Gowun Batang"', '기록여기서멈췄다번째공간'),
          document.fonts.load(`400 40px "Nanum Pen Script"`, '제0123456789장책갈피번째공간…'),
        ]);
      })();
      await Promise.race([fonts.catch(() => {}), new Promise((r) => setTimeout(r, 3500))]);
      const icons = await Promise.all(list.map((t) => loadImg(G.ICON(t.icon).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" `).replace('stroke="currentColor"', `stroke="${t.cover.accent}"`))));
      list.forEach((t, i) => makeBook(t, i, icons[i]));
    })();
  }

  // ───────── 밖에서 부르는 것 ─────────
  function show(opts = {}) {
    try { showIn(opts); } catch (e) {   // 무엇이 잘못돼도 "서재로" 덮개에 갇히지 않게
      console.warn('서재 열기 실패', e);
      const v = $('warp-veil'); if (v) { v.classList.add('fade'); v.style.opacity = 0; setTimeout(() => { v.hidden = true; }, 700); }
    }
  }
  function showIn(opts) {
    init();
    running = true; cancelAnimationFrame(raf); clock.getDelta();
    if (G.Hero3D) { if (G.Hero3D.ready) { if (G.Hero3D.attach(heroBody) && G.Hero3D.fresh) G.Hero3D.fresh(renderer); } else G.Hero3D.load(); }
    setStudy(false);cv.style.opacity='';
    const id = ++run;
    resetWorld(); layout(); updateCount(false); refreshHero();
    const focusId = opts.focus !== undefined ? opts.focus : null;
    focusIdx = typeof focusId === 'number' ? focusId : Math.max(0, list.findIndex((t) => t.id === focusId));
    if (opts.clear) {   // 방금 사건을 해결했다: 책에서 튕겨 나오는 장면
      phase = 'idle';
      ready.then(() => { if (!alive(id)) return; const ci = list.findIndex((t) => t.id === opts.clear); if (ci >= 0) clearScene(ci); else ringNow(id, focusIdx); });
    } else if (opts.close) {   // 게임에서 나왔다: 펼친 책이 덮이며 둘러선다
      phase = 'idle';
      ready.then(() => { if (!alive(id)) return; const ci = list.findIndex((t) => t.id === opts.close); if (ci >= 0) closeScene(ci); else ringNow(id, focusIdx); });
    } else if (!opts.open && !opts.browse) enterStudy(opts.walk);
    else {
      phase = 'idle';
      ringNow(id, focusIdx).then(() => {
        if(opts.afterPractice && alive(id) && phase==='ring')api.onBrowse?.();
        if (opts.open && alive(id) && phase === 'ring') choose(focusIdx); });
    }
    frame();
  }
  function stop() { firstTour=false;clearTimeout(moveTimer);setStudy(false);cv.style.opacity='';running = false; cancelAnimationFrame(raf); ++run; tweens = []; walking = false; hideSheets(); }
  function screen(name) {
    if (name === 'library') return;
    if (running) stop();
    if (phase === 'warped') { phase = 'idle'; clearTimeout(warpGuard); setTimeout(liftVeil, 120); }
  }
  async function refreshHero() {
    if (!built) return;
    if(G.Hero3D?.ready)G.Honors.dress(G.Hero3D.model(),G.Hero3D.kind);
    await loadHero(sex());
    heroView(heroSide);
  }
  const api = { show, stop, screen, returnStudy, refreshHero, refreshLighting:()=>{if(running)G.Hero3D?.fresh(renderer)}, onPick: null, get phase() { return phase; } };
  // 점검용: 화면이 가려져 프레임이 느릴 때 시간을 흘린다
  api._advance = (s) => { for (let i = 0; i < s * 60; i++) update(1 / 60); if (renderer) renderer.render(scene, camera); return phase; };
  api._choose = (i) => choose(i);
  api._clear = (i) => clearScene(i);
  api._badge = () => badgeScene();
  api._marks = () => books.filter((bk) => bk.userData.mark).map((bk) => bk.userData.t.id);
  api._cam = () => ({ pos: camera.position.toArray(), fov: camera.fov, aspect: camera.aspect, base: base.pos.toArray(), cam: cam.pos.toArray(), hero: hero.position.toArray() });
  api._hits = (x, y) => {   // 점검용: 그 자리를 누르면 어느 책이 잡히나(앞 책 번호, 맞은 책 번호들)
    const r = cv.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return { front: frontIndex(), pick: bookAt(x, y), hits: ray.intersectObjects(books, true).filter((h) => h.object.userData.book).map((h) => [h.object.userData.book.userData.i, h.object.visible, h.object.geometry.type, +h.distance.toFixed(2)]) };
  };
  return api;
})();
