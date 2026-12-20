// 〈흑사관〉 소품 — 원작: 黒死館殺人事件 (小栗虫太郎, 1934). 근거: research/originals/13-kokushikan.md, design/themes/13-kokushikan.md
// 단위 m, 실제 치수. 바닥·손 소품은 밑면 y=0·중심 원점·앞면 +z, 벽 소품은 등이 z=0. 매다는 소품(샹들리에·종)은 밑면 y=0으로 만들고 설계서의 매다는 높이에 올린다.
// 수위: 시신·유해는 만들지 않는다(설계서 0절). 원작 글자는 원문 그대로 쓴다.
(() => {
  const T = G.Toon;
  const ID = '13-kokushikan';
  G.PropLib.theme(ID, { title: '흑사관', desc: '昭和7년 1월 가나가와 분지의 고딕 성관 — 開けずの間, 종루의 카리용과 十二宮 円華窓, 古代時計室, 具足 拱廊, 礼拝堂과 殯室, 地下墓窖' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI;

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    basalt: 0x3e3d3b, basaltL: 0x57534d, basaltM: 0x5a5650, rose: 0xb98a7a, mortar: 0xcbbba5, granite: 0x8a8680, lime: 0xcfc6b0, limeD: 0xa89f8a,
    oak: 0x5a4028, oakL: 0x7a5a3a, oakD: 0x3a2a1a, mah: 0x5b2a1c, mahL: 0x7a3a26, mahD: 0x3d1b12, walnut: 0x4e3524, vdb: 0x4a3424, beech: 0x8a7258, cedar: 0xb08a5a,
    marble: 0xe6e0d2, marbleV: 0xbdb5a5, marbleG: 0x8a7a6a, plaster: 0xc9bfae, terra: 0xb0553a, mortarG: 0x8a8780, rugG: 0x7a7670, lead: 0x6e7075, concrete: 0x9a968e,
    brass: 0xb08d3c, brassD: 0x8a6a2e, gilt: 0xb8923e, bronze: 0x6a5a38, patina: 0x4f6b5a, iron: 0x2e2c2a, ironL: 0x4a4744, rust: 0x7a4a2a, tin: 0xb8b8b0, silver: 0xc0bdb4, plat: 0xd8d6d0, copper: 0xa8643a,
    lacq: 0x141210, lacqR: 0x6a1a14, velvet: 0x151214, moegi: 0x8a9a3a, hi: 0xa8322a, nameshi: 0x7a5a38, kuro: 0x1a1714, hemp: 0xb8a67e, silk: 0xd8ccb0,
    scarlet: 0xc8462e, indigo: 0x33507a, blond: 0xc8a050, wax: 0xead8c0, waxS: 0xd8cfae, pink: 0xd8b0a8, kikyo: 0x5a4a8a,
    paper: 0xe8e0c8, paperY: 0xd9c9a0, paperB: 0xc8b48a, ink: 0x1a1a1a, leather: 0x3a2418, leatherB: 0x6a4a2a, rubber: 0x1e1e1f, cloth: 0x2a2a2e,
    orange: 0xd8862a, blood: 0x8a2a1a, pear: 0xc8b060, lemon: 0xe8dc8a, green: 0x3f5a3a, leaf: 0x3a5a32, bark: 0x5a4632, soil: 0x2a241e, grassY: 0xb89a4a, snow: 0xeef0f2,
    porcelain: 0xeeeae0, flame: 0xffc060, bulb: 0xffd890, carbon: 0xe8a050,
  };
  const GLASS = T.mat(0xcfe0e4, { transparent: true, opacity: 0.3, depthWrite: false });
  const FROST = T.mat(0xe8e4d8, { transparent: true, opacity: 0.85 });
  const WATER = T.mat(0x8aa2a8, { transparent: true, opacity: 0.55, depthWrite: false });
  const MIST = T.mat(0xf0f4f6, { transparent: true, opacity: 0.25, depthWrite: false });
  const YELLOWG = T.mat(0xe8c832, { transparent: true, opacity: 0.55, depthWrite: false });
  const LACQ = T.mat(C.lacq, { emissive: 0x0c0a08 });
  const DARK = T.mat(0x0a0908);
  const FJ = '"Gowun Batang",serif';   // 한글 명조(표면 글자가 모두 한국어)
  const FG = '"UnifrakturMaguntia","Old English Text MT","Goudy Old Style",serif';

  // ---------- 도우미 ----------
  const grp = (...ps) => { const g = new THREE.Group(); ps.forEach((p) => p && g.add(p)); return g; };
  const B = T.box, Y = T.cyl;
  // 공(T.ball은 o.s 축척을 받지 않으므로 직접 만든다)
  const S = (r, c, x = 0, y = 0, z = 0, o = {}) => M(new THREE.SphereGeometry(r, 18, 12), c, x, y, z, Object.assign({ t: 0.006 }, o));
  function M(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, c && c.isMaterial ? c : (o.mat || T.mat(c)));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t === undefined ? 0.006 : o.t, o.edges === true);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]);
    return m;
  }
  const V2 = (pts) => pts.map(([a, b]) => new THREE.Vector2(Math.max(0, a), b));
  const lathe = (pts, c, x, y, z, o = {}) => M(new THREE.LatheGeometry(V2(pts), o.seg || 18, o.phi0 || 0, o.phi || PI * 2), c, x, y, z, o);
  const tor = (r, tube, c, x, y, z, o = {}) => M(new THREE.TorusGeometry(r, tube, o.rs || 8, o.ts || 24, o.arc || PI * 2), c, x, y, z, Object.assign({ ink: false }, o));
  const cone = (r, h, c, x, y, z, o = {}) => M(new THREE.ConeGeometry(r, h, o.seg || 12, 1, false, o.theta || 0), c, x, y, z, o);
  const shape = (pts) => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); return s; };
  function ext(shp, depth, c, x, y, z, o = {}) {
    const geo = new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: false, steps: 1, curveSegments: o.cs || 12 });
    if (o.center !== false) geo.center();
    return M(geo, c, x, y, z, o);
  }
  // 두 점을 잇는 원통(줄·막대·철사)
  function rod(a, b, r, c, o = {}) {
    const va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
    const m = M(new THREE.CylinderGeometry(r, r, va.distanceTo(vb), o.seg || 8), c, (va.x + vb.x) / 2, (va.y + vb.y) / 2, (va.z + vb.z) / 2, Object.assign({ edges: false, t: 0.003 }, o));
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
    return m;
  }
  // 텍스처
  const tx = (k, w, h, f) => T.canvasTex(ID + ':' + k, w, h, f);
  const mcache = {};
  const tmat = (k, tex, extra) => mcache[k] || (mcache[k] = T.mat(0xffffff, Object.assign({ map: tex }, extra || {})));
  const amat = (k, tex) => tmat('a-' + k, tex, { transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });
  const bmat = (k, tex, extra) => mcache['b-' + k] || (mcache['b-' + k] = new THREE.MeshBasicMaterial(Object.assign({ map: tex, side: THREE.DoubleSide }, extra || {})));
  function plane(w, h, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = !!o.shadow;
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  const flat = (w, d, mat, x, y, z, o = {}) => plane(w, d, mat, x, y, z, Object.assign({ rx: -PI / 2 }, o));
  const rnd = (seed) => { let s = seed % 2147483647 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  function textLines(x, arr, cx, y0, lh, font, color, align = 'center') {
    x.fillStyle = color; x.font = font; x.textAlign = align; x.textBaseline = 'middle';
    arr.forEach((s, i) => x.fillText(s, cx, y0 + i * lh));
  }
  // 세로쓰기(오른쪽 줄부터)
  function vtext(x, lines, x0, y0, size, color, gap = 1.25) {
    x.fillStyle = color; x.font = `${size}px ${FJ}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    lines.forEach((s, j) => { let yy = y0; [...s].forEach((ch) => { if (ch !== ' ') x.fillText(ch, x0 - j * size * gap, yy); yy += size * 1.02; }); });
  }
  // 종이 바탕(누런 정도, 얼룩)
  function paperBg(x, w, h, base = '#e8e0c8', seed = 3, stains = 4) {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rnd(seed);
    for (let i = 0; i < stains; i++) { x.fillStyle = `rgba(120,90,50,${0.05 + r() * 0.08})`; x.beginPath(); x.arc(r() * w, r() * h, 6 + r() * w * 0.12, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(90,70,40,.35)'; x.lineWidth = 2; x.strokeRect(1, 1, w - 2, h - 2);
  }
  // 손글씨처럼 흔들리는 줄
  function scrawl(x, x0, y0, len, seed, color = 'rgba(40,30,25,.75)', amp = 3) {
    const r = rnd(seed); x.strokeStyle = color; x.lineWidth = 1.6; x.beginPath(); x.moveTo(x0, y0);
    for (let t = 0; t < len; t += 4) x.lineTo(x0 + t, y0 + Math.sin(t * 0.5 + r() * 3) * amp * r());
    x.stroke();
  }
  // 降矢木家 문장: 「FRCO」를 28잎 올리브관이 감싼다(序)
  function drawCrest(x, cx, cy, r, col) {
    x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = Math.max(1, r * 0.05);
    x.beginPath(); x.arc(cx, cy, r * 0.74, 0, 7); x.stroke();
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * PI * 2;
      x.save(); x.translate(cx + Math.cos(a) * r * 0.87, cy + Math.sin(a) * r * 0.87); x.rotate(a + 0.7);
      x.beginPath(); x.ellipse(0, 0, r * 0.14, r * 0.05, 0, 0, 7); x.fill(); x.restore();
    }
    x.font = `bold ${Math.round(r * 0.4)}px serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FRCO', cx, cy + 1);
    x.restore();
  }
  // 종이 한 장(hand): 얇은 판 + 윗면 텍스처
  function sheetDoc(w, d, mat, o = {}) {
    const g = grp(B(w, 0.0016, d, o.col || C.paper, 0, 0.0008, 0, { t: 0.0015, edges: false }));
    g.add(flat(w * 0.99, d * 0.99, mat, 0, 0.0018, 0));
    return g;
  }
  // 책등 줄 텍스처
  function spines(k, seed, pal, dusty) {
    return tx('spines-' + k, 256, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      const r = rnd(seed); let px = 0;
      while (px < w) {
        const bw = 6 + Math.floor(r() * 12), bh = h * (0.6 + r() * 0.4);
        x.fillStyle = pal[Math.floor(r() * pal.length)]; x.fillRect(px, h - bh, bw - 1, bh);
        x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(px + bw - 2, h - bh, 1, bh);
        x.fillStyle = r() > 0.4 ? 'rgba(200,170,90,.75)' : 'rgba(20,15,10,.5)';
        x.fillRect(px + 1, h - bh + 6, bw - 3, 2); x.fillRect(px + 1, h - 12, bw - 3, 2);
        if(dusty){
          x.fillStyle='#a4987845';x.fillRect(px,h-bh,bw-1,bh);
          if(k.startsWith('stack-')){
            const cap=h-bh;
            x.fillStyle='#170f10a9';x.fillRect(px,cap,1,bh);
            x.fillStyle='#e1c29264';x.fillRect(px+1,cap+1,1,bh-1);
            if(bw>=9){
              const band=Math.round(cap+bh*.37);
              x.fillStyle='#29150fae';x.fillRect(px+1,band,bw-3,14);
              x.fillStyle='#d1a465aa';
              for(const y of [band,band+14,h-18,h-9])x.fillRect(px+1,y,bw-3,1.6);
            }
          }
        }
        px += bw + (r() > 0.93 ? 8 : 0);
      }
    });
  }
  const PAL_OLD = ['#4a2a22', '#5a3a26', '#2f3a2c', '#3a2a3a', '#6a5232', '#7a6a4a', '#2a2a30', '#5e2a22', '#80704e', '#8a7a5a'];
  // 촛불(심지 + 빛)
  function candle(g, x, y, z, h = 0.16, r = 0.012, lit = true, col = C.wax) {
    g.add(Y(r, r, h, col, x, y + h / 2, z, { seg: 10, t: 0.002 }));
    if (lit) { g.add(T.glow(C.flame, r * 0.9, 0.035, r * 0.9, x, y + h + 0.02, z)); g.add(T.glow(0xfff2c0, r * 0.4, 0.016, r * 0.4, x, y + h + 0.014, z)); }
    else g.add(Y(0.0015, 0.0015, 0.012, C.ink, x, y + h + 0.006, z, { ink: false, seg: 4 }));
  }
  // 서양 판금 갑옷(바닥 y=0, 높이 약 1.85)
  function euroArmor(col, colD, flute) {
    const g = grp(); const o = flute ? { mat: tmat('flute', flute) } : {};
    [-1, 1].forEach((s) => {
      g.add(B(0.1, 0.06, 0.26, colD, s * 0.11, 0.03, 0.04, { t: 0.004 }));
      g.add(Y(0.055, 0.05, 0.42, col, s * 0.11, 0.27, 0, o));
      g.add(S(0.064, col, s * 0.11, 0.5, 0.02, { s: [1, 0.8, 1.1] }));
      g.add(Y(0.07, 0.058, 0.36, col, s * 0.11, 0.72, 0, o));
    });
    g.add(lathe([[0.2, 0], [0.215, 0.08], [0.2, 0.16], [0.17, 0.2]], col, 0, 0.86, 0, { seg: 14 }));
    g.add(lathe([[0.16, 0], [0.2, 0.08], [0.215, 0.22], [0.19, 0.36], [0.12, 0.44], [0.07, 0.46]], col, 0, 1.06, 0, Object.assign({ seg: 16, s: [1, 1, 0.75] }, o)));
    [-1, 1].forEach((s) => {
      g.add(S(0.1, col, s * 0.22, 1.45, 0, { s: [1.1, 0.8, 1] }));
      g.add(Y(0.05, 0.045, 0.3, col, s * 0.25, 1.25, 0));
      g.add(S(0.05, col, s * 0.26, 1.08, 0.02));
      g.add(Y(0.045, 0.04, 0.26, col, s * 0.27, 0.94, 0.05, { rx: -0.3 }));
      g.add(B(0.07, 0.09, 0.07, colD, s * 0.28, 0.79, 0.09, { t: 0.004 }));
    });
    g.add(Y(0.08, 0.1, 0.06, col, 0, 1.53, 0));
    g.add(S(0.12, col, 0, 1.68, 0, { s: [0.95, 1.1, 1.05] }));
    g.add(B(0.17, 0.035, 0.05, colD, 0, 1.67, 0.105, { t: 0.003 }));
    g.add(B(0.02, 0.12, 0.03, col, 0, 1.6, 0.12, { t: 0.002 }));
    g.add(Y(0.012, 0.02, 0.1, colD, 0, 1.82, -0.02));
    return g;
  }
  const fluteTex = () => tx('flute', 64, 128, (x, w, h) => {
    x.fillStyle = '#9aa0a4'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 8) { x.fillStyle = 'rgba(30,34,38,.45)'; x.fillRect(i, 0, 2, h); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(i + 3, 0, 2, h); }
  });

  // =====================================================================
  // 방 1. 前庭과 驚駭噴泉
  // =====================================================================
  R('thistle-vine-gate', {
    name: '엉겅퀴·포도잎 무늬 정문 철문', room: '前庭', kind: 'wall', size: [5.54, 4.51, 0.92],
    desc: '원작 一-一: 壁廓의 主楼 아래 "薊と葡萄の葉"를 새긴 철문, 정문까지 손질된 자동차 길. 고증 추정: 폭 4.0×높이 3.4m 양여닫이 단철문(문살 + 덩굴 장식판), 玄武岩 문기둥 둘과 갓돌. 상태: o.open(0~1) 만큼 안쪽(+z)으로 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 4.0, H = 3.4;
      [-1, 1].forEach((s) => {
        const px = s * (W / 2 + 0.35);
        g.add(B(0.7, 4.2, 0.9, C.basalt, px, 2.1, 0.45, { t: 0.01 }));
        g.add(B(0.84, 0.16, 0.9, C.basaltL, px, 4.28, 0.45, { t: 0.008 }));
        g.add(lathe([[0.18, 0], [0.2, 0.04], [0.12, 0.1], [0.04, 0.14], [0, 0.15]], C.basaltL, px, 4.36, 0.45, { seg: 12 }));
        [0.8, 2.0, 3.2].forEach((y) => g.add(B(0.74, 0.02, 0.92, C.basaltM, px, y, 0.45, { ink: false })));
      });
      const orn = amat('gate-orn', tx('gate-orn', 256, 512, (x, w, h) => {
        x.clearRect(0, 0, w, h); x.strokeStyle = '#22201c'; x.fillStyle = '#22201c'; x.lineWidth = 7;
        x.beginPath(); for (let t = 0; t <= 1.001; t += 0.02) { const yy = h * 0.05 + t * h * 0.9, xx = w / 2 + Math.sin(t * PI * 5) * w * 0.27; t ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke();
        for (let i = 0; i < 5; i++) {
          const t = (i + 0.5) / 5, yy = h * 0.05 + t * h * 0.9, xx = w / 2 + Math.sin(t * PI * 5) * w * 0.27, sd = i % 2 ? 1 : -1;
          // 포도잎(다섯 갈래)
          x.save(); x.translate(xx + sd * 46, yy - 8);
          for (let k = 0; k < 5; k++) { x.save(); x.rotate((k - 2) * 0.55 + (sd > 0 ? 0 : PI)); x.beginPath(); x.ellipse(0, -16, 9, 18, 0, 0, 7); x.fill(); x.restore(); }
          x.restore();
          // 엉겅퀴(둥근 꽃받침 + 가시 술)
          const tx0 = xx - sd * 44, ty0 = yy + 34; x.beginPath(); x.arc(tx0, ty0, 11, 0, 7); x.fill();
          x.lineWidth = 3; for (let k = 0; k < 9; k++) { const a = -PI / 2 + (k - 4) * 0.22; x.beginPath(); x.moveTo(tx0, ty0 - 8); x.lineTo(tx0 + Math.cos(a) * 26, ty0 - 8 + Math.sin(a) * 26); x.stroke(); }
          x.lineWidth = 7;
        }
      }));
      [-1, 1].forEach((s) => {
        const lw = W / 2, leaf = grp(), cx = -s * lw / 2;
        [0.12, H - 0.06, H * 0.36].forEach((y) => leaf.add(B(lw, 0.06, 0.05, C.iron, cx, y, 0, { t: 0.004 })));
        leaf.add(B(0.07, H, 0.06, C.iron, -s * 0.035, H / 2, 0, { t: 0.004 }));
        leaf.add(B(0.07, H, 0.06, C.iron, -s * (lw - 0.035), H / 2, 0, { t: 0.004 }));
        for (let i = 1; i < 9; i++) { const bx = -s * (i * lw / 9); leaf.add(Y(0.012, 0.012, H - 0.1, C.iron, bx, H / 2, 0, { seg: 6, t: 0.003 })); leaf.add(cone(0.03, 0.09, C.iron, bx, H + 0.03, 0, { seg: 6, t: 0.003 })); }
        leaf.add(plane(lw * 0.82, H * 0.56, orn, cx, H * 0.67, 0.01));
        leaf.add(tor(0.07, 0.012, C.ironL, -s * (lw - 0.18), 1.2, 0.05));
        leaf.position.set(s * W / 2, 0.02, 0.45); leaf.rotation.y = -s * (o.open || 0) * 1.3;
        g.add(leaf);
      });
      return g;
    },
  });

  // The projecting chapel and the arch are architectural finishes. No
  // stand-alone pickable meshes or additional stops in the forecourt.
  function chapelStone(){
    return tmat('front-masonry',T.canvasTex('kokushi-travertine',768,768,(x,w,h)=>{
      const r=(()=>{let s=1928;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)})();
      x.fillStyle='#75695a';x.fillRect(0,0,w,h);
      for(let k=0;k<12;k++)for(let j=-1;j<4;j++){
        const y=64*k,u=j*192+(k%2)*96;
        x.fillStyle=['#a49077','#9e8873','#ad9781','#968573','#97836e'][Math.floor(5*r())];
        x.fillRect(u+1,y+1,190,62);
        x.fillStyle='rgba(236,222,198,.34)';x.fillRect(u+3,y+2,186,2);
        x.fillStyle='rgba(68,50,36,.24)';x.fillRect(u+2,y+59,188,3);
        for(let l=0;l<60;l++){
          x.fillStyle=l%3?'rgba(55,49,38,.065)':'rgba(227,216,169,.14)';
          x.fillRect(u+r()*187,y+r()*60,2+r()*6,r()*2+1);
        }
      }
      const shade=x.createLinearGradient(0,0,0,h);
      shade.addColorStop(0,'rgba(44,33,26,.38)');shade.addColorStop(.15,'rgba(44,33,26,.03)');
      shade.addColorStop(.7,'rgba(65,52,33,.01)');shade.addColorStop(1,'rgba(44,40,26,.36)');
      x.fillStyle=shade;x.fillRect(0,0,w,h);
    }));
  }
  // Only plain, immutable masonry in these two decorative groups. Assemble
  // like-coloured stones before uploading them, preserving both normals and
  // the orientation of the voussoirs seen from the far end of the hall.
  function masonry(group){
    const sets=new Map();
    for(const m of group.children){
      if(!m.isMesh||m.children.length||m.material.map||m.material.transparent||!m.geometry.index)continue;
      const bucket=sets.get(m.material)||[];
      bucket.push(m);sets.set(m.material,bucket);
    }
    for(const [material,parts] of sets){
      if(parts.length<2)continue;
      const vertices=[],normals=[],uvs=[],indices=[],v=new THREE.Vector3();
      for(const m of parts){
        const {position,normal,uv}=m.geometry.attributes,offset=vertices.length/3;
        m.updateMatrix();
        for(let i=0;i<position.count;i++){
          v.fromBufferAttribute(position,i).applyMatrix4(m.matrix);vertices.push(v.x,v.y,v.z);
          v.fromBufferAttribute(normal,i).applyQuaternion(m.quaternion);normals.push(v.x,v.y,v.z);
          uvs.push(uv.getX(i),uv.getY(i));
        }
        for(const i of m.geometry.index.array)indices.push(i+offset);
        group.remove(m);
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
      geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
      geo.setIndex(indices);
      group.add(M(geo,material,0,0,0,{ink:false}));
    }
    group.traverse(m=>{m.userData.noPick=true});
    return group;
  }
  R('chapel-plinth',{
    name:'예배당 정면 석조 기단',room:'앞뜰과 분수',kind:'wall',size:[5.2,9.9,1.4],
    desc:'예배당 하부 쌓은 돌, 빗물받이 턱과 모서리 돌기둥.',
    build(){
      const g=grp(),stone=chapelStone(),trim=0xa8967d,shade=0x695744;
      const block=(w,h,d,x,y,z,c)=>g.add(B(w,h,d,c,x,y,z,{ink:false}));
      g.add(B(5.2,4.64,.032,0xffffff,0,2.55,.028,{mat:stone,ink:false}));
      for(const [h,y,d,c] of [[.29,.155,.092,shade],[.12,.355,.13,trim],[.04,.439,.093,shade],[.11,4.69,.093,shade],[.17,4.83,.155,trim],[.04,4.942,.118,shade]])
        block(5.24,h,d,0,y,d*.5+.013,c);
      for(const s of [-1,1]){
        g.add(B(.035,4.64,1.39,0xffffff,2.61*s,2.55,-.68,{mat:stone,ink:false}));
        // Return the plinth around the buttress. The side wall starts
        // above grade, unlike the painted backing wall of the nave.
        for(const [h,y,w,c] of [[.29,.155,.078,shade],[.12,.355,.08,trim],[.04,.439,.052,shade]])
          block(w,h,1.384,s*(2.64-w/2),y,-.68,c);
        for(const y of [.19,.51,1.18,2.08,3.07,4.1])
          block(.04,.018,1.37,2.611*s,y,-.674,shade);
        for(const x of [s*2.39,s*.785]){
          const outer=Math.abs(x)>2;
          block(outer?.33:.2,4.13,.092,x,2.53,.089,shade);
          block(outer?.27:.155,4.13,.096,x,2.53,.099,trim);
          block(outer?.46:.31,.5,.159,x,.69,.106,trim);
          block(outer?.44:.3,.075,.183,x,.96,.11,shade);
          block(outer?.48:.31,.15,.184,x,4.54,.11,trim);
          block(outer?.5:.33,.043,.194,x,4.45,.11,shade);
          for(let i=0;i<8;i++)block(outer?.29:.17,.017,.016,x,1.21+i*.428,.148,0x85705b);
        }
        block(.3,4.92,.16,2.39*s,7.34,.067,shade);
        block(.22,4.92,.17,2.39*s,7.34,.079,trim);
      }
      return masonry(g);
    }
  });
  R('hall-arcade',{
    name:'대계단실의 석조 아치',room:'큰 홀과 대계단',kind:'wall',size:[4.7,9,.32],
    desc:'아치 위는 벽으로 막혀 있고 아래는 큰 홀과 계단실이 이어진다.',
    build(){
      const g=grp(),arch=new THREE.Shape(),r=2,y=2.12;
      arch.moveTo(-r,9);arch.lineTo(-r,y);arch.absarc(0,y,r,PI,0,true);arch.lineTo(r,9);arch.closePath();
      const cut=new THREE.ExtrudeGeometry(arch,{depth:.13,bevelEnabled:false,curveSegments:30});
      g.add(M(cut,0x68523b,0,0,-.065,{ink:false}));
      for(let i=0;i<21;i++){
        const edge=i===10,a=i*PI/21+.003;
        const geo=new THREE.RingGeometry(r-.01,r+(edge?.41:.28),5,1,a,PI/21-.006);
        for(const side of [-1,1]){
          const m=M(geo,edge?0xd1b38a:i%2?0xb1966d:0xa78e69,0,y,.073*side,{ink:false});
          if(side<0)m.rotation.y=PI;
          g.add(m);
        }
      }
      for(const s of [-1,1]){
        const center=s*2.15;
        // Reveal on both hall faces, springer course and the narrow fillet
        // at the junction between limestone and painted panelling.
        for(const face of [-1,1]){
          g.add(B(.045,1.69,.035,0xc5a675,center+s*.09,1.12,face*.132,{ink:false}));
          g.add(B(.04,4.31,.046,0x886c48,2.319*s,2.47,face*.086,{ink:false}));
          for(const y of [.65,1.06,1.47,1.88])g.add(B(.305,.012,.008,0x675034,center,y,face*.132,{ink:false}));
        }
        for(const [w,h,z,d,col] of [[.31,2.12,1.06,.26,0xaa916f],[.38,.22,.11,.36,0x675034],[.35,.077,.24,.34,0xc3a77d],[.37,.12,2.08,.37,0xc0a076],[.4,.05,2.15,.4,0x806343],[.32,.07,1.99,.3,0x846846]]){
          g.add(B(w,h,d,col,center,z,0,{ink:false}));
        }
      }
      g.add(B(4.8,.17,.26,0x987649,0,4.68,0,{ink:false}));
      return masonry(g);
    }
  });

  function fountainWater(){
    return tmat('basin-reflections',T.canvasTex('kokushi-basin',512,512,(c,w,h)=>{
      const gradient=c.createRadialGradient(245,260,32,256,256,256);
      for(const [p,col] of [[0,'#344746'],[.25,'#788e89'],[.65,'#71867e'],[.93,'#546965'],[1,'#273c3b']])gradient.addColorStop(p,col);
      c.fillStyle=gradient;c.fillRect(0,0,w,h);
      for(let i=0;i<550;i++){
        const y=(i*127.49)%h,u=(i*69.5)%w;
        c.strokeStyle=i%3?'rgba(211,222,207,.23)':'rgba(40,50,43,.17)';
        c.lineWidth=1+(i%4)*.45;c.beginPath();c.moveTo(u,y);
        c.bezierCurveTo(u+7,y+2,u+12,y-4,u+17+(i%14),y+1);c.stroke();
      }
      for(let i=0;i<42;i++){
        c.beginPath();c.arc(256,256,60+i*4.5,i*1.28,i*1.28+.37+(i%5)*.11);
        c.strokeStyle=i%3?'rgba(217,219,181,.23)':'rgba(29,51,54,.22)';c.lineWidth=1.5;c.stroke();
      }
    }));
  }

  R('surprise-fountain', {
    name: '깜짝 분수(파르나스 군상 분수와 디딤돌 4개)', room: '前庭', kind: 'floor', size: [7.75, 3.32, 7.75],
    desc: '원작 一-一·五-二·六-一: 刈込垣 앞 "パルナス群像"의 수압 장난 분수. 꼭대기 黄銅 군상, 水盤 사방에 踏み石 4개, 밟은 쪽 상의 머리 위로 물줄기가 약 10초 솟고 "突如奇妙な音響"이 난다. 고증 추정: 水盤 지름 6m 석회암, 가운데 받침 위 뮤즈 넷이 사방을 보고 꼭대기에 리라를 든 아폴론. 踏み石은 1=북(본관 쪽 정면) 2=남 3=동 4=서. 상태: o.jet(번호 또는 배열)의 물줄기가 솟는다, o.mist 면 북쪽(2층 창)으로 흐르는 물안개, o.prints 면 踏み石 위 서리 녹은 진흙 발자국.',
    build: (o = {}) => {
      const g = grp();
      // Turned lip, recessed drum and two chamfers. Keep the stepping
      // stones, water line and outer radius exactly where they were.
      g.add(lathe([[0,0],[3,0],[3.08,.08],[3.08,.12],[3.018,.155],
        [3.018,.405],[3.08,.46],[3.08,.508],[3.026,.56],[2.89,.56],
        [2.86,.538],[2.86,.12],[0,.12]], C.lime,0,0,0,{seg:64,edges:false}));
      g.add(Y(2.85, 2.85, 0.02, null, 0, 0.44, 0, { mat: fountainWater(), ink: false, seg: 48 }));
      g.add(lathe([[0.62, 0], [0.62, 0.45], [0.46, 0.58], [0.3, 1.15], [0.44, 1.3], [0.58, 1.42], [0.58, 1.52], [0, 1.52]], C.limeD, 0, 0.12, 0, { seg: 20 }));
      const top = 1.64, jets = [].concat(o.jet || []);
      // 뮤즈 넷(북·남·동·서)
      [[0, -1, 1], [0, 1, 2], [1, 0, 3], [-1, 0, 4]].forEach(([dx, dz, n]) => {
        const fx = dx * 0.4, fz = dz * 0.4, ry = Math.atan2(dx, dz);
        g.add(lathe([[0.14, 0], [0.13, 0.3], [0.1, 0.6], [0.11, 0.72], [0.05, 0.8]], C.brass, fx, top, fz, { seg: 12 }));
        g.add(S(0.075, C.brass, fx, top + 0.88, fz));
        g.add(Y(0.025, 0.022, 0.36, C.brass, fx + dz * 0.12, top + 0.62, fz - dx * 0.12, { rz: dz * 0.5, rx: -dx * 0.5 }));
        g.add(B(0.12, 0.05, 0.03, C.brassD, fx + dx * 0.1, top + 0.4, fz + dz * 0.1, { ry, t: 0.003 }));
        if (jets.includes(n)) g.add(Y(0.03, 0.07, 3.2, null, fx, top + 0.96 + 1.6, fz, { mat: MIST, ink: false }));
      });
      g.add(Y(0.16, 0.2, 0.7, C.limeD, 0, top + 0.35, 0));
      g.add(lathe([[0.13, 0], [0.12, 0.35], [0.09, 0.62], [0.1, 0.74], [0.05, 0.82]], C.brass, 0, top + 0.7, 0, { seg: 12 }));
      g.add(S(0.075, C.brass, 0, top + 1.6, 0));
      g.add(tor(0.07, 0.01, C.brassD, 0.1, top + 1.2, 0.08, { ry: 0.6, arc: PI * 1.4 }));
      g.add(Y(0.008, 0.008, 0.14, C.brassD, 0.1, top + 1.2, 0.08, { ink: false }));
      // 踏み石 4개
      [[0, -3.6, 0], [0, 3.6, 0], [3.6, 0, PI / 2], [-3.6, 0, PI / 2]].forEach(([x, z, ry], i) => {
        g.add(B(0.8, 0.14, 0.55, C.limeD, x, 0.07, z, { ry, t: 0.006 }));
        if (o.prints) g.add(B(0.11, 0.004, 0.26, 0x4a3e30, x + (i < 2 ? 0.12 : 0), 0.142, z + (i < 2 ? 0 : 0.12), { ry, ink: false }));
      });
      if (o.mist) g.add(S(1.6, null, 0, top + 3.0, -2.0, { mat: MIST, ink: false, s: [1.2, 0.6, 1.6] }));
      return g;
    },
  });

  R('bark-house', {
    name: '나무껍질 정자(보르켄 하우스)와 남오미자 울타리', room: '前庭', kind: 'floor', size: [3.81, 3.44, 3.49],
    desc: '원작 二-一·六-一·八-三: 본관 왼쪽(서쪽) 끝 가까이, 美男桂(사네카즈라) 袖垣에 둘러싸여 밖에서 안이 보이지 않는 樹皮亭. 안쪽 틀에 시구가 새겨져 있다 — 伸子의 말실수 "丁抹国旗(Danebrog)"의 근원인 フィッツナー의 "Dann, Nebel-loh-guckten"(その時霧は輝きて入りぬ). 고증 추정: 2.4m 각 통나무 정자, 나무껍질 판벽과 사모지붕, 앞이 트였다. 1/30 伸子는 여기서 武具室 창에 기체 같은 것이 드는 것을 보았다.',
    build: () => {
      const g = grp();
      const barkT = tmat('bark', tx('bark', 128, 256, (x, w, h) => {
        x.fillStyle = '#5a4632'; x.fillRect(0, 0, w, h); const r = rnd(11);
        for (let i = 0; i < 70; i++) { x.fillStyle = r() > 0.5 ? 'rgba(30,22,14,.5)' : 'rgba(140,120,90,.3)'; x.fillRect(r() * w, r() * h, 2 + r() * 5, 12 + r() * 40); }
      }));
      g.add(B(2.6, 0.12, 2.6, C.limeD, 0, 0.06, 0, { t: 0.006 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(Y(0.09, 0.1, 2.2, null, sx * 1.15, 1.22, sz * 1.15, { mat: barkT })));
      g.add(B(2.3, 2.0, 0.08, null, 0, 1.12, -1.15, { mat: barkT }));
      [-1, 1].forEach((s) => g.add(B(0.08, 2.0, 2.3, null, s * 1.15, 1.12, 0, { mat: barkT })));
      [-1, 1].forEach((s) => g.add(B(0.62, 2.0, 0.08, null, s * 0.85, 1.12, 1.15, { mat: barkT })));
      g.add(B(2.3, 0.22, 0.12, C.oakD, 0, 2.2, 1.15, { t: 0.005 }));
      const verse = tx('verse', 512, 64, (x, w, h) => { x.fillStyle = '#4a3a28'; x.fillRect(0, 0, w, h); textLines(x, ['Dann, Nebel-loh-guckten'], w / 2, h / 2, 0, `italic bold 34px ${FG}`, '#c8b48a'); });
      g.add(plane(1.6, 0.18, tmat('verse', verse), 0, 2.2, 1.09, { ry: PI }));
      g.add(cone(1.98, 1.15, null, 0, 2.86, 0, { mat: barkT, seg: 4, theta: PI / 4 }));
      g.add(B(1.2, 0.06, 0.45, C.oak, 0, 0.5, -0.85, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(0.06, 0.44, 0.4, C.oakD, s * 0.55, 0.28, -0.85)));
      // 美男桂 袖垣(대나무 틀 + 덩굴)
      const vine = amat('vine', tx('vine', 128, 128, (x, w, h) => {
        x.clearRect(0, 0, w, h); const r = rnd(5);
        x.strokeStyle = '#8a7a50'; x.lineWidth = 4; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(i * 30 + 6, 0); x.lineTo(i * 30 + 6, h); x.stroke(); }
        for (let i = 0; i < 90; i++) { x.fillStyle = r() > 0.3 ? '#2f4a2a' : '#4a6a3a'; x.beginPath(); x.ellipse(r() * w, r() * h, 7, 4, r() * 3, 0, 7); x.fill(); }
      }));
      [-1, 1].forEach((s) => {
        const sg = grp(B(0.05, 1.7, 0.05, C.beech, 0, 0.85, 0), B(0.05, 1.7, 0.05, C.beech, 0, 0.85, 1.1), B(0.04, 0.04, 1.15, C.beech, 0, 1.68, 0.55));
        sg.add(plane(1.1, 1.6, vine, 0, 0.85, 0.55, { ry: PI / 2 }));
        sg.position.set(s * 1.25, 0, 1.15); sg.rotation.y = s * 0.6; g.add(sg);
      });
      return g;
    },
  });

  R('twin-shutter-window', {
    name: '높이 10자 2단 덧문 창', room: '前庭·開けずの間 외', kind: 'wall', size: [1.6, 3.35, 0.3],
    desc: '원작 一-一: 玄武岩 외벽의 창은 높이 10척쯤 되는 二段鎧扉, 開けずの間은 横庭으로 열린 二段鎧窓 2개(걸쇠에 버섯 같은 녹). 고증 추정: 창 1.3×3.0m(창턱 0.9), 안쪽 여닫이 유리창, 바깥 위·아래 2단 덧문(鎧扉). 상태: o.open 이면 유리창이 안으로 열린다, o.shutter 이면 덧문이 열려 바깥 빛이 든다, o.lead 이면 납틀 마름모 유리(礼拝堂 동쪽 벽).',
    build: (o = {}) => {
      const g = grp(); const W = 1.3, H = 3.0, sill = 0.9, top = sill + H;
      g.add(B(W + 0.3, 0.15, 0.3, C.basaltL, 0, sill - 0.075, 0.15, { t: 0.006 }));
      [-1, 1].forEach((s) => g.add(B(0.15, H, 0.18, C.basaltL, s * (W / 2 + 0.075), sill + H / 2, 0.09, { t: 0.006 })));
      g.add(B(W + 0.3, 0.2, 0.18, C.basaltL, 0, top + 0.1, 0.09, { t: 0.006 }));
      const louv = tmat('louvre', tx('louvre', 64, 256, (x, w, h) => { x.fillStyle = '#3a3226'; x.fillRect(0, 0, w, h); for (let i = 0; i < h; i += 10) { x.fillStyle = '#5a4a36'; x.fillRect(0, i, w, 6); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(0, i + 6, w, 2); } }));
      const sky = tmat('sky', tx('sky', 32, 64, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9aa6ae'); gr.addColorStop(1, '#c8ccc8'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }));
      [[sill + H * 0.26, H * 0.5], [sill + H * 0.76, H * 0.46]].forEach(([cy, th]) => {
        [-1, 1].forEach((s) => g.add(plane(W / 2 - 0.01, th, o.shutter ? sky : louv, s * W / 4, cy, 0.02)));
      });
      const glassM = o.lead ? amat('leadglass', tx('leadglass', 128, 256, (x, w, h) => {
        x.fillStyle = 'rgba(200,214,200,.35)'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2a2a'; x.lineWidth = 3;
        for (let i = -h; i < w + h; i += 24) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h * 0.5, h); x.stroke(); x.beginPath(); x.moveTo(i, 0); x.lineTo(i - h * 0.5, h); x.stroke(); }
      })) : GLASS;
      [-1, 1].forEach((s) => {
        const leaf = grp(); const lw = W / 2;
        [0.03, H - 0.03, H * 0.52].forEach((y) => leaf.add(B(lw, 0.05, 0.05, C.oakD, -s * lw / 2, y, 0, { t: 0.003 })));
        leaf.add(B(0.05, H, 0.05, C.oakD, -s * 0.025, H / 2, 0, { t: 0.003 }));
        leaf.add(B(0.05, H, 0.05, C.oakD, -s * (lw - 0.025), H / 2, 0, { t: 0.003 }));
        leaf.add(B(0.025, H, 0.03, C.oakD, -s * lw / 2, H / 2, 0, { ink: false }));
        leaf.add(plane(lw - 0.05, H - 0.06, glassM, -s * lw / 2, H / 2, 0));
        leaf.add(B(0.02, 0.07, 0.02, C.rust, -s * (lw - 0.04), H * 0.5, 0.035, { t: 0.002 }));
        leaf.position.set(s * W / 2, sill, 0.12); leaf.rotation.y = s * (o.open ? 1.2 : 0); g.add(leaf);
      });
      return g;
    },
  });

  // =====================================================================
  // 방 2. 広間·大階段室·階段廊
  // =====================================================================
  const POT_GLAZE = [0x2a4a7a, 0x4a6a4a, 0xa8743a, 0xd8ccb0, 0x6a3a2a, 0x3a5a6a, 0xb89a5a];
  function potGeo(k = 1) { return new THREE.LatheGeometry(V2([[0, 0], [0.045 * k, 0], [0.05 * k, 0.01 * k], [0.06 * k, 0.05 * k], [0.062 * k, 0.09 * k], [0.05 * k, 0.13 * k], [0.04 * k, 0.145 * k], [0.044 * k, 0.155 * k]]), 14); }

  R('salon-fireplace', {
    name: '큰 홀의 벽난로와 선반(물망초 단지 줄)', room: '広間', kind: 'wall', size: [2.7, 3.25, 0.7],
    desc: '원작 八-一·八-三·七-二: 広間 벽난로 선반에 관과 인연 깊은 사람마다 만든 스페인풍 유약 항아리 "忘れな壺(ポッツ・オブ・メモリー)" 20여 개와 로댕 「接吻」 모형, 藤花蘭(덴드로비움) 꽃꽂이. 고증 추정: 르네상스풍 석회석 벽난로(아궁이 1.2×1.1m, 선반 높이 1.45m) 위로 오크 띠장식 판벽. 선반의 항아리 19개는 이 소품에 들어 있고, 算哲의 항아리(memory-pot)와 「接吻」(rodin-kiss-model)은 따로 놓는다(빈자리 x −0.9, +0.4). 상태: o.lit === false 면 불이 꺼진다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(2.6, 0.06, 0.7, C.limeD, 0, 0.03, 0.35, { t: 0.005 }));
      [-1, 1].forEach((s) => {
        g.add(B(0.36, 1.12, 0.4, C.lime, s * 0.98, 0.62, 0.2, { t: 0.006 }));
        g.add(B(0.42, 0.08, 0.44, C.limeD, s * 0.98, 0.1, 0.22, { t: 0.004 }));
        g.add(B(0.4, 0.1, 0.44, C.limeD, s * 0.98, 1.17, 0.22, { t: 0.004 }));
      });
      g.add(B(2.36, 0.24, 0.42, C.lime, 0, 1.29, 0.21, { t: 0.006 }));
      g.add(B(2.7, 0.08, 0.46, C.limeD, 0, 1.45, 0.23, { t: 0.006 }));
      g.add(B(1.6, 1.12, 0.04, null, 0, 0.62, 0.02, { mat: DARK, ink: false }));
      [-1, 1].forEach((s) => { g.add(B(0.04, 0.3, 0.04, C.iron, s * 0.35, 0.21, 0.32)); g.add(B(0.04, 0.04, 0.3, C.iron, s * 0.35, 0.1, 0.2)); g.add(S(0.03, C.brass, s * 0.35, 0.38, 0.32)); });
      [[-0.1, 0.0], [0.12, 0.3]].forEach(([dx, rot]) => g.add(Y(0.06, 0.06, 0.7, C.bark, dx, 0.16, 0.22, { rz: PI / 2, ry: rot })));
      if (o.lit !== false) { const f = G.PropLib.fire({ w: 0.75, d: 0.3, h: 0.6, kind: 'wood', power: 1.3, back: 0.17, gw: 1.3, gh: 1.0, seed: 13 }); f.position.set(0, 0.12, 0.22); g.add(f); }
      const strap = tmat('strap', tx('strap', 256, 192, (x, w, h) => {
        x.fillStyle = '#5a4028'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2a1a'; x.lineWidth = 6;
        for (let i = 0; i < 3; i++) { x.strokeRect(14 + i * 80, 16, 66, h - 32); x.beginPath(); x.ellipse(47 + i * 80, h / 2, 22, 40, 0, 0, 7); x.stroke(); }
        x.strokeStyle = 'rgba(140,110,70,.6)'; x.lineWidth = 2; for (let i = 0; i < 3; i++) x.strokeRect(20 + i * 80, 22, 54, h - 44);
      }));
      g.add(B(2.3, 1.7, 0.06, null, 0, 2.35, 0.03, { mat: strap }));
      g.add(B(2.4, 0.1, 0.12, C.oakD, 0, 3.2, 0.06, { t: 0.005 }));
      [-1, 1].forEach((s) => g.add(B(0.1, 1.7, 0.1, C.oakD, s * 1.15, 2.35, 0.06, { t: 0.004 })));
      // 忘れな壺 19개
      const r = rnd(9); let n = 0;
      for (let i = 0; i < 21 && n < 19; i++) {
        const px = -1.25 + i * 0.125; if (Math.abs(px + 0.9) < 0.1 || Math.abs(px - 0.4) < 0.08 || px > 1.0) continue;
        const k = 0.8 + r() * 0.35; g.add(M(potGeo(k), POT_GLAZE[i % POT_GLAZE.length], px, 1.49, 0.24 + (i % 2) * 0.08, { edges: false }));
        n++;
      }
      // 藤花蘭 꽃꽂이
      g.add(lathe([[0.05, 0], [0.07, 0.06], [0.05, 0.16], [0.04, 0.2]], 0xd8ccb0, 1.2, 1.49, 0.25, { seg: 12 }));
      for (let i = 0; i < 5; i++) {
        const a = -0.5 + i * 0.25, sx = 1.2 + Math.sin(a) * 0.12, sy = 1.69 + Math.cos(a) * 0.3;
        g.add(rod([1.2, 1.68, 0.25], [sx, sy, 0.25 + (i % 2) * 0.04], 0.005, C.leaf));
        for (let k = 0; k < 3; k++) g.add(S(0.018, k % 2 ? 0xe8d8e8 : 0x9a5a8a, sx - Math.sin(a) * k * 0.05, sy - 0.03 - k * 0.04, 0.26, { ink: false }));
      }
      return g;
    },
  });

  R('memory-pot', {
    name: '물망초 단지(산테쓰의 것)', room: '広間', kind: 'hand', size: [0.13, 0.16, 0.12],
    desc: '원작 八-一: 관과 관계 깊은 사람마다 만들게 한 추억의 항아리. 스페인풍 고운 유약, 소인 손작업이라 고졸하고, 안쪽에 평상시 찍은 엄지 지문, 굽(糸底)에 이름. 算哲의 항아리를 깨면 몸통의 지그재그 금을 따라 둘로 갈라지고, 안쪽 가장자리 약간 아래 엄지 자국이 レヴェズ 목의 것과 같다. 상태: o.broken 이면 둘로 갈라져 안쪽 지문이 보인다, o.name 으로 굽의 이름을 바꾼다(기본 降矢木算哲, 예 クロード・ディグスビイ).',
    build: (o = {}) => {
      const g = grp(); const name = o.name || '후리야기 산테쓰';
      const foot = tx('pot-foot-' + name, 128, 128, (x, w, h) => { x.fillStyle = '#c8b090'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a5a3a'; x.lineWidth = 4; x.beginPath(); x.arc(w / 2, h / 2, 56, 0, 7); x.stroke(); vtext(x, [name], w / 2, 26, name.length > 6 ? 11 : 15, '#3a2818'); });
      const thumb = amat('thumbprint', tx('thumbprint', 64, 80, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(60,40,30,.8)'; x.lineWidth = 1.5; for (let i = 3; i < 30; i += 3) { x.beginPath(); x.ellipse(w / 2, h / 2 + 4, i * 0.8, i, 0.15, PI * 1.1, PI * 3.0); x.stroke(); } }));
      const glaze = POT_GLAZE[0];
      if (!o.broken) {
        g.add(M(potGeo(1), glaze, 0, 0, 0, { edges: false }));
        g.add(Y(0.04, 0.04, 0.004, 0x1a1a22, 0, 0.152, 0, { ink: false }));
        for (let i = 0; i < 6; i++) g.add(tor(0.061, 0.0015, 0xd8c890, 0, 0.06 + (i % 2) * 0.03, 0, { rx: PI / 2, ts: 18, s: [1, 1, 1] }));
      } else {
        const inner = T.mat(0x8a6a4a, { side: THREE.DoubleSide });
        [-1, 1].forEach((s) => {
          const h = grp(M(new THREE.LatheGeometry(V2([[0, 0], [0.045, 0], [0.05, 0.01], [0.06, 0.05], [0.062, 0.09], [0.05, 0.13], [0.04, 0.145], [0.044, 0.155]]), 14, s > 0 ? 0 : PI, PI), inner, 0, 0, 0, { edges: false }));
          h.position.x = s * 0.012; h.rotation.y = s * 0.15; g.add(h);
        });
        g.add(plane(0.03, 0.04, thumb, 0.03, 0.12, 0.0, { ry: -PI / 2 }));
      }
      g.add(flat(0.088, 0.088, tmat('pot-foot-' + name, foot), 0, 0.001, 0, { rx: PI / 2 }));
      return g;
    },
  });

  R('rodin-kiss-model', {
    name: '로댕 ‘입맞춤’ 모형', room: '広間', kind: 'hand', size: [0.38, 0.47, 0.3],
    desc: '원작 八-三: 広間 벽난로 선반의 로댕 「接吻」 모형. KÜSS(Kobold·Undinus·Salamander/Sylphus·Suicide의 머리글자 = 독일어 "입맞춤")가 가리키는 곳으로, 몸통 속에 伸子가 乾板 파편(고백)을 숨겼다. 고증 추정: 높이 46cm 청동 축소 모형, 바위 위에 앉은 두 사람. 상태: o.open 이면 등 쪽 판이 빠져 속의 乾板 파편이 보인다.',
    build: (o = {}) => {
      const g = grp(); const c = C.bronze;
      g.add(B(0.38, 0.05, 0.26, 0x4a3e2a, 0, 0.025, 0, { t: 0.003 }));
      g.add(ext(shape([[-0.17, 0], [0.16, 0], [0.18, 0.08], [0.12, 0.16], [-0.06, 0.18], [-0.18, 0.12]]), 0.22, c, 0, 0.14, 0, { t: 0.003 }));
      g.add(lathe([[0.07, 0], [0.08, 0.08], [0.065, 0.16], [0.04, 0.2]], c, -0.05, 0.23, 0, { seg: 12, rz: -0.25 }));
      g.add(S(0.04, c, -0.02, 0.46 - 0.04, 0.0));
      g.add(lathe([[0.06, 0], [0.07, 0.07], [0.055, 0.14], [0.035, 0.17]], c, 0.05, 0.24, 0.02, { seg: 12, rz: 0.35 }));
      g.add(S(0.036, c, 0.01, 0.43, 0.02));
      g.add(Y(0.018, 0.016, 0.16, c, 0.02, 0.35, 0.06, { rz: 1.1 }));
      g.add(Y(0.018, 0.016, 0.15, c, -0.02, 0.36, -0.04, { rz: -1.0 }));
      [[-0.07, 0.07], [0.09, 0.08]].forEach(([x, z]) => g.add(Y(0.022, 0.018, 0.2, c, x, 0.17, z, { rx: 0.9 })));
      if (o.open) {
        g.add(B(0.07, 0.1, 0.004, null, -0.03, 0.31, -0.06, { mat: DARK, ink: false }));
        for (let i = 0; i < 3; i++) g.add(B(0.03, 0.04, 0.002, 0x9aa4a8, -0.045 + i * 0.015, 0.31, -0.055 + i * 0.004, { rz: i * 0.4, ink: false }));
        g.add(B(0.07, 0.1, 0.006, c, -0.03, 0.05 + 0.003, -0.1, { rx: -PI / 2 }));
      }
      return g;
    },
  });

  R('yellow-filter', {
    name: '노란 필터 유리(건판 촬영용 K2 황색 필터)', room: '広間', kind: 'hand', size: [0.16, 0.04, 0.1],
    desc: '게임 추가(정독 노트 10-2 ①): 산토닌 黄視症을 재현하는 도구. 고증 추정: 昭和 초 건판 사진기용 황색 필터(지름 5cm 유리, 놋쇠 테)와 가죽 케이스. 広間 사이드테이블의 사진기 상자에 들어 있다. 대고 보면 시야 전체가 노래져 배·오렌지·은 접시가 한 색이 되고 블러드 오렌지만 붉게 남는다(開けずの間), 裏庭의 타다 남은 노란 잔디는 물웅덩이처럼 보인다.',
    build: () => {
      const g = grp();
      g.add(B(0.09, 0.022, 0.09, C.leather, -0.03, 0.011, 0, { t: 0.002 }));
      g.add(B(0.09, 0.004, 0.09, 0x6a2a2a, -0.03, 0.023, 0, { ink: false }));
      g.add(B(0.09, 0.022, 0.006, C.leather, -0.03, 0.033, -0.048, { rx: -0.25, t: 0.002 }));
      const f = grp(tor(0.026, 0.004, C.brass, 0, 0, 0, { rx: PI / 2, ts: 28 }), Y(0.025, 0.025, 0.003, null, 0, 0, 0, { mat: YELLOWG, ink: false, seg: 24 }));
      f.add(Y(0.027, 0.027, 0.006, C.brassD, 0, -0.004, 0, { seg: 24, ink: false }));
      f.position.set(0.05, 0.03, 0.01); f.rotation.x = 0.35; g.add(f);
      return g;
    },
  });

  R('horseshoe-stair-leg', {
    name: '말굽형 대계단의 한쪽 다리', room: '大階段室', kind: 'floor', size: [4.91, 3.66, 4.87],
    desc: '원작 一-一: "馬蹄形に両肢を拡げた階段" — 두 다리가 홀 바닥에서 안쪽으로 휘며 階段廊(층계참)에서 만난다. 고증 추정: 한 다리 15단(챌판 0.18, 폭 1.8m, 안쪽 반지름 3.0m의 4분원), 오크 디딤판에 暗紅 융단, 바깥쪽 돌림 난간. 앞면(+z)이 맨 아랫단이고 북쪽(−z)으로 오르며 동쪽(+x)으로 휜다. 상태: o.mirror 면 좌우가 뒤집힌다(동쪽 다리).',
    build: (o = {}) => {
      const g = grp(); const n = 15, rise = 0.18, Ri = 3.0, Ro = 4.8, Rm = 3.9, W = Ro - Ri;
      const inner = grp(); const ox = 2.45, oz = 2.3;
      let prev = null;
      for (let i = 0; i < n; i++) {
        const th = ((i + 0.5) / n) * (PI / 2), top = (i + 1) * rise;
        const px = -Rm * Math.cos(th) + ox, pz = -Rm * Math.sin(th) + oz, run = Rm * (PI / 2) / n + 0.04;
        inner.add(B(W, top, run, C.oak, px, top / 2, pz, { ry: -th, t: 0.005 }));
        inner.add(B(W * 0.62, 0.012, run - 0.02, C.lacqR, px, top + 0.006, pz, { ry: -th, ink: false }));
        const bx = -(Ro - 0.08) * Math.cos(th) + ox, bz = -(Ro - 0.08) * Math.sin(th) + oz;
        if (i % 2 === 0) inner.add(lathe([[0.03, 0], [0.04, 0.06], [0.025, 0.2], [0.042, 0.5], [0.028, 0.84], [0.035, 0.9]], C.oakL, bx, top, bz, { seg: 8 }));
        const rp = [bx, top + 0.92, bz];
        if (prev) inner.add(rod(prev, rp, 0.035, C.oakD, { seg: 8 }));
        prev = rp;
      }
      const nx = -(Ro - 0.08) + ox, nz = oz - 0.2;
      inner.add(B(0.24, 1.15, 0.24, C.oakD, nx, 0.575, nz, { t: 0.006 }));
      inner.add(S(0.09, C.oakL, nx, 1.24, nz));
      g.add(inner); if (o.mirror) g.scale.x = -1;
      return g;
    },
  });

  // 階段廊 복제화 3점: 액자 + 그림 + 그림등
  function landingPainting(key, W, H, draw, lamp, o) {
    const g = grp(); const cy = 2.6;
    const tex = tx('ptg-' + key + (o.halation ? '-h' : ''), 320, Math.round(320 * H / W), (x, w, h) => { draw(x, w, h); if (o.halation) { x.fillStyle = 'rgba(255,250,235,.35)'; x.fillRect(0, 0, w, h * 0.32); } });
    g.add(B(W + 0.24, H + 0.24, 0.08, C.gilt, 0, cy, 0.04, { t: 0.006 }));
    g.add(B(W + 0.08, H + 0.08, 0.02, C.oakD, 0, cy, 0.085, { ink: false }));
    g.add(plane(W, H, tmat('ptg-' + key + (o.halation ? '-h' : ''), tex), 0, cy, 0.097));
    const lit = o.lit !== false;
    if (lamp === 'top') {
      g.add(B(0.06, 0.06, 0.3, C.brassD, 0, cy + H / 2 + 0.25, 0.15, { t: 0.003 }));
      g.add(Y(0.06, 0.06, W * 0.6, C.brass, 0, cy + H / 2 + 0.22, 0.32, { rz: PI / 2, seg: 10 }));
      if (lit) g.add(T.glow(C.bulb, W * 0.56, 0.02, 0.04, 0, cy + H / 2 + 0.17, 0.32));
    } else if (lamp === 'oblique') {
      g.add(rod([W / 2 - 0.2, cy + H / 2 + 0.15, 0.02], [W / 2 - 0.5, cy + H / 2 + 0.3, 0.42], 0.012, C.brassD));
      g.add(cone(0.1, 0.18, C.brass, W / 2 - 0.5, cy + H / 2 + 0.25, 0.42, { rx: 0.6, rz: -0.5 }));
      if (lit) g.add(T.glow(C.bulb, 0.06, 0.06, 0.06, W / 2 - 0.5, cy + H / 2 + 0.18, 0.46));
    } else if (lamp === 'side') {
      g.add(rod([W / 2 + 0.16, cy + 0.2, 0.02], [W / 2 + 0.16, cy + 0.2, 0.5], 0.014, C.brassD));
      g.add(Y(0.07, 0.05, 0.16, C.brass, W / 2 + 0.16, cy + 0.2, 0.55, { rz: PI / 2 }));
      if (lit) g.add(T.glow(C.bulb, 0.03, 0.08, 0.08, W / 2 + 0.07, cy + 0.2, 0.55));
    }
    return g;
  }

  R('painting-anatomy', {
    name: '계단 위 회랑 가운데 ‘해부도’(가브리엘 막스 복제화)', room: '階段廊', kind: 'wall', size: [3.54, 2.7, 0.38],
    desc: '원작 一-一·四-一: 階段廊 세 벽 높은 곳의 확대 모사 복제화 중 가운데 ガブリエル・マックス 「腑分図」(세로 7척 이상). 윗부분은 색 줄무늬가 어지러운 배경 — 실은 점묘라 일정 거리에서만 색이 종합된다. 계단 아래 스위치의 수평등 하나만 남기면 헐레이션이 일어나 뒤쪽 古代時計室 옻칠 철문에 테레즈 얼굴이 뜬다(黒鏡). 그림 내용은 해부학자와 흰 천을 덮은 탁자로만 추상화했다(설계서 0절). 고증 추정: 3.3×2.3m 캔버스, 금박 액자, 위에 막대형 그림등. 중심 높이 2.6m(층계참 바닥 기준). 상태: o.lit === false 면 그림등이 꺼진다, o.halation 이면 윗부분 줄무늬가 하얗게 일어난다, o.covered 면 甲冑武者 두 기의 깃발이 그 부분을 가린다.',
    build: (o = {}) => {
      const g = landingPainting('anatomy', 3.3, 2.3, (x, w, h) => {
        x.fillStyle = '#2a2018'; x.fillRect(0, 0, w, h);
        const r = rnd(29); const cols = ['#d8c040', '#b8c84a', '#8a5aa0', '#c86a3a', '#e8e070', '#5a7a9a', '#a8d060'];
        for (let i = 0; i < 1400; i++) { x.fillStyle = cols[Math.floor(r() * cols.length)]; x.fillRect(r() * w, r() * h * 0.32, 3, 2 + r() * 6); }
        x.fillStyle = '#d8d0c0'; x.beginPath(); x.moveTo(w * 0.36, h * 0.62); x.lineTo(w * 0.9, h * 0.6); x.lineTo(w * 0.92, h * 0.72); x.lineTo(w * 0.34, h * 0.74); x.fill();
        x.fillStyle = '#4a3a2a'; x.fillRect(w * 0.36, h * 0.74, w * 0.56, h * 0.18);
        x.fillStyle = '#1a1410'; x.beginPath(); x.ellipse(w * 0.2, h * 0.58, w * 0.07, h * 0.2, 0, 0, 7); x.fill();
        x.fillStyle = '#c8a888'; x.beginPath(); x.arc(w * 0.22, h * 0.38, w * 0.035, 0, 7); x.fill();
        x.fillStyle = '#c8a888'; x.fillRect(w * 0.25, h * 0.52, w * 0.06, h * 0.03);
      }, 'top', o);
      if (o.covered) {
        const f = tmat('flag-cover', tx('flag-cover', 64, 64, (x, w, h) => { x.fillStyle = '#6a4a3a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(200,170,110,.4)'; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); }));
        g.add(plane(1.55, 0.75, f, -0.8, 3.38, 0.12)); g.add(plane(1.55, 0.75, f, 0.8, 3.38, 0.12));
      }
      return g;
    },
  });

  R('painting-sisamnes', {
    name: '계단 위 회랑 왼쪽 ‘시삼네스의 가죽 벗기는 형벌’(다비드 복제화)', room: '階段廊', kind: 'wall', size: [3.46, 2.44, 0.62],
    desc: '원작 一-一·四-一: 왼쪽 벽의 ジェラール・ダビッド 「シサムネス皮剥死刑の図」. 이 그림 옆에서 「腑分図」를 수평으로 쓸듯 비추는 등(스위치만 계단 아래)이 黒鏡의 광원이다. 그림 내용은 홀 안에 모인 군중과 재판관석으로만 추상화했다(잔혹 장면 생략). 고증 추정: 3.1×2.2m, 오른쪽(腑分図 쪽) 옆에 수평으로 뻗은 팔등. 상태: o.lit === false 면 수평등이 꺼진다.',
    build: (o = {}) => landingPainting('sisamnes', 3.1, 2.2, (x, w, h) => {
      x.fillStyle = '#3a3226'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#6a5a42'; x.fillRect(0, h * 0.62, w, h * 0.38);
      x.fillStyle = '#5a4a36'; for (let i = 0; i < 4; i++) x.fillRect(w * (0.08 + i * 0.24), h * 0.05, w * 0.05, h * 0.58);
      x.fillStyle = '#7a2a22'; x.fillRect(w * 0.08, h * 0.18, w * 0.16, h * 0.3);
      const r = rnd(41);
      for (let i = 0; i < 14; i++) { const px = w * (0.3 + r() * 0.65), py = h * (0.55 + r() * 0.12); x.fillStyle = ['#2a2a40', '#6a2a22', '#4a4a2a', '#2a3a2a'][i % 4]; x.fillRect(px, py, w * 0.035, h * 0.28); x.fillStyle = '#c8a888'; x.beginPath(); x.arc(px + w * 0.017, py - 6, 7, 0, 7); x.fill(); }
      x.fillStyle = '#8a7a5a'; x.fillRect(w * 0.45, h * 0.74, w * 0.3, h * 0.06);
    }, 'side', o),
  });

  R('painting-marseille', {
    name: '계단 위 회랑 오른쪽 ‘1720년 마르세유의 흑사병’(드 트루아 복제화)', room: '階段廊', kind: 'wall', size: [3.34, 2.73, 0.57],
    desc: '원작 一-一·四-一: 오른쪽 벽의 ド・トリー 「一七二〇年マルセーユの黒死病」. 위에서 오른쪽으로 비스듬히 비추는 등이 달렸다. 法水: 疫病·刑罰·解剖에 범인이 하나를 더했다 = 殺人. 그림은 항구 거리와 사람들의 실루엣으로만 추상화했다. 고증 추정: 3.1×2.2m. 상태: o.lit === false 면 비스듬한 등이 꺼진다.',
    build: (o = {}) => landingPainting('marseille', 3.1, 2.2, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8a7a5a'); gr.addColorStop(1, '#3a3022'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = '#5a4a3a'; [[0.02, 0.1, 0.18, 0.6], [0.72, 0.05, 0.26, 0.65]].forEach(([a, b, c, d]) => x.fillRect(w * a, h * b, w * c, h * d));
      x.fillStyle = '#2a3a4a'; x.fillRect(w * 0.2, h * 0.5, w * 0.52, h * 0.1);
      x.strokeStyle = '#2a2018'; x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(w * (0.3 + i * 0.15), h * 0.5); x.lineTo(w * (0.3 + i * 0.15), h * 0.2); x.stroke(); }
      const r = rnd(53); for (let i = 0; i < 18; i++) { const px = w * (0.05 + r() * 0.9), py = h * (0.66 + r() * 0.1); x.fillStyle = ['#2a2420', '#5a3a2a', '#3a3a4a'][i % 3]; x.fillRect(px, py, w * 0.025, h * 0.18); }
      x.fillStyle = '#4a3a2a'; x.fillRect(w * 0.4, h * 0.8, w * 0.16, h * 0.06);
    }, 'oblique', o),
  });

  R('armored-knight', {
    name: '갑옷 무사(장식 갑옷)와 투르네 깃발', room: '階段廊', kind: 'floor', size: [1.04, 3.12, 0.45],
    desc: '원작 一-一·四-一: 장식용 가벼운 중세 갑옷 2기, 각자 旌旗 깃대를 쥐고 두 깃발(ツルネー 綴織)이 그림 위에서 맞닿는다. 오른쪽 깃발 = 퀘이커 복장의 잉글랜드 지주가 영지 지도와 エーカー尺을 든 그림(acre), 왼쪽 = 로마교회 미사(Mass). 어젯밤 7시 전엔 계단 양 끝에 있다가 8시 넘어 階段廊으로 올라왔다. 오른쪽 것은 오른손, 왼쪽 것은 왼손에 깃대 → 좌우가 바뀌어 왼쪽부터 Mass+acre = Massacre. 실제 목적은 「腑分図」 윗부분을 가려 黒鏡을 막는 것. 상태: o.flag = "mass"(기본) / "acre", o.hand = "left"(기본, 깃대가 −x 쪽) / "right".',
    build: (o = {}) => {
      const g = grp(); const side = o.hand === 'right' ? 1 : -1, kind = o.flag === 'acre' ? 'acre' : 'mass';
      g.add(B(0.55, 0.08, 0.45, C.oakD, 0, 0.04, 0, { t: 0.004 }));
      const a = euroArmor(0x8a9094, 0x4a4e52); a.position.y = 0.08; g.add(a);
      const px = side * 0.3;
      g.add(Y(0.018, 0.018, 3.0, C.oakD, px, 1.58, 0.1, { seg: 8 }));
      g.add(cone(0.035, 0.12, C.brass, px, 3.06, 0.1, { seg: 8 }));
      g.add(Y(0.012, 0.012, 1.0, C.oakD, px - side * 0.5, 2.92, 0.1, { rz: PI / 2, seg: 6 }));
      const flag = tx('flag-' + kind, 160, 220, (x, w, h) => {
        x.fillStyle = '#6a4a3a'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a6a4a'; x.fillRect(8, 8, w - 16, h - 16);
        x.strokeStyle = '#c8a870'; x.lineWidth = 4; x.strokeRect(10, 10, w - 20, h - 20);
        if (kind === 'acre') {
          x.fillStyle = '#5a7a4a'; x.fillRect(16, h * 0.55, w - 32, h * 0.38);
          x.fillStyle = '#1a1a1a'; x.fillRect(w * 0.42, h * 0.3, w * 0.16, h * 0.4); x.fillRect(w * 0.36, h * 0.24, w * 0.28, 6); x.fillRect(w * 0.42, h * 0.16, w * 0.16, h * 0.09);
          x.fillStyle = '#d8b898'; x.beginPath(); x.arc(w / 2, h * 0.28, 9, 0, 7); x.fill();
          x.fillStyle = '#e8dcb0'; x.fillRect(w * 0.16, h * 0.4, w * 0.22, h * 0.16);
          x.strokeStyle = '#3a2a1a'; x.lineWidth = 4; x.beginPath(); x.moveTo(w * 0.68, h * 0.2); x.lineTo(w * 0.72, h * 0.86); x.stroke();
          for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(w * 0.69, h * (0.26 + i * 0.1)); x.lineTo(w * 0.75, h * (0.26 + i * 0.1)); x.stroke(); }
        } else {
          x.fillStyle = '#4a3a3a'; x.beginPath(); x.moveTo(w * 0.2, h * 0.88); x.lineTo(w * 0.2, h * 0.3); x.quadraticCurveTo(w / 2, h * 0.05, w * 0.8, h * 0.3); x.lineTo(w * 0.8, h * 0.88); x.fill();
          x.fillStyle = '#d8ccb0'; x.fillRect(w * 0.3, h * 0.66, w * 0.4, h * 0.08);
          x.fillStyle = '#a83a2a'; x.beginPath(); x.moveTo(w * 0.4, h * 0.66); x.lineTo(w * 0.6, h * 0.66); x.lineTo(w * 0.56, h * 0.4); x.lineTo(w * 0.44, h * 0.4); x.fill();
          x.fillStyle = '#d8b898'; x.beginPath(); x.arc(w / 2, h * 0.36, 8, 0, 7); x.fill();
          x.fillStyle = '#f0e8c8'; x.beginPath(); x.arc(w / 2, h * 0.24, 7, 0, 7); x.fill();
          [0.28, 0.72].forEach((t) => { x.fillStyle = '#e8dcb0'; x.fillRect(w * t - 3, h * 0.48, 6, h * 0.18); x.fillStyle = '#ffd070'; x.fillRect(w * t - 2, h * 0.44, 4, 8); });
        }
      });
      g.add(plane(0.9, 1.25, tmat('flag-' + kind, flag, { side: THREE.DoubleSide }), px - side * 0.5, 2.28, 0.1));
      return g;
    },
  });

  R('rotary-switch', {
    name: '사기 회전 스위치(벽 스위치)', room: '階段廊 외 공용', kind: 'wall', size: [0.09, 0.41, 0.07],
    desc: '원작 四-一: 階段廊 조명은 스위치 3개(그림 등 2 + 머리 위 등)와 계단 아래 스위치 1개(수평등). 그 밖에 古代時計室·礼拝堂 문 옆 벽 스위치. 고증 추정: 昭和 초기 일본 서양관에 흔한 흰 사기 회전 스위치(나무 원판 받침, 비틀어 켜는 손잡이), 천 감은 전선이 위로 올라간다. 높이 1.3m. 상태: o.on 이면 손잡이가 90° 돌아 있다.',
    build: (o = {}) => {
      const g = grp(); const y = 1.3;
      g.add(Y(0.045, 0.045, 0.018, C.oakL, 0, y, 0.009, { rx: PI / 2, seg: 16 }));
      g.add(Y(0.03, 0.033, 0.034, C.porcelain, 0, y, 0.035, { rx: PI / 2, seg: 16 }));
      g.add(B(0.044, 0.012, 0.016, 0x2a2420, 0, y, 0.058, { rz: o.on ? PI / 2 : 0, t: 0.002 }));
      g.add(Y(0.004, 0.004, 0.33, 0x3a3226, 0.02, y + 0.2, 0.012, { ink: false, seg: 5 }));
      g.add(Y(0.004, 0.004, 0.33, 0x3a3226, -0.02, y + 0.2, 0.012, { ink: false, seg: 5 }));
      return g;
    },
  });

  R('gas-electric-bracket', {
    name: '가스등을 전기로 고친 벽 브래킷', room: '広間·복도 공용', kind: 'wall', size: [0.15, 0.38, 0.39],
    desc: '고증 추정(설계서 1-1): 明治18년 준공 때의 자가 석탄가스 등을 明治23년 대개수로 전등화하면서 가스 브래킷에 전구 소켓을 넣은 것. 놋쇠 받침판, 굽은 팔, 남겨 둔 가스 콕 손잡이, 젖빛 튤립 갓. 높이 2.2m. 상태: o.lit === false 면 꺼진다.',
    build: (o = {}) => {
      const g = grp(); const y = 2.2;
      g.add(lathe([[0.07, 0], [0.07, 0.012], [0.04, 0.03], [0.02, 0.04]], C.brassD, 0, y, 0.0, { rx: PI / 2, seg: 14 }));
      g.add(rod([0, y, 0.03], [0, y - 0.03, 0.17], 0.012, C.brass));
      g.add(rod([0, y - 0.03, 0.17], [0, y + 0.13, 0.31], 0.012, C.brass));
      g.add(Y(0.012, 0.012, 0.1, C.brass, 0, y - 0.07, 0.07, { rx: PI / 2 }));
      g.add(B(0.05, 0.012, 0.012, C.brassD, 0, y - 0.07, 0.08, { t: 0.002 }));
      g.add(Y(0.018, 0.022, 0.05, C.brassD, 0, y + 0.16, 0.31));
      g.add(lathe([[0.025, 0], [0.06, 0.03], [0.075, 0.1], [0.07, 0.12]], null, 0, y + 0.18, 0.31, { mat: FROST, seg: 14 }));
      if (o.lit !== false) g.add(T.glow(C.bulb, 0.05, 0.06, 0.05, 0, y + 0.24, 0.31));
      return g;
    },
  });

  // =====================================================================
  // 방 3. 開けずの間
  // =====================================================================
  // 부조 문(틀 + 여닫는 문짝 + 부조판 + 자물쇠). 경첩은 왼쪽(−x), 방 안쪽(+z)으로 열린다.
  function reliefDoor(key, W, H, col, colD, draw, o, opt = {}) {
    const g = grp(); const fw = opt.fw || 0.2, fd = opt.fd || 0.2;
    [-1, 1].forEach((s) => g.add(B(fw, H + fw, fd, opt.frame || C.oakD, s * (W / 2 + fw / 2), (H + fw) / 2, fd / 2, { t: 0.005 })));
    g.add(B(W + 2 * fw, fw, fd, opt.frame || C.oakD, 0, H + fw / 2, fd / 2, { t: 0.005 }));
    const leaf = grp(); const rh = opt.rh || H * 0.42, ry0 = opt.ry0 || H * 0.68;
    leaf.add(B(W - 0.01, H - 0.01, 0.07, col, W / 2, H / 2, 0, { t: 0.004 }));
    if (draw) {
      const tex = tx('relief-' + key, 256, Math.round(256 * rh / (W * 0.74)), draw);
      leaf.add(B(W * 0.8, rh + 0.04, 0.03, colD, W / 2, ry0, 0.045, { t: 0.003 }));
      leaf.add(plane(W * 0.74, rh, tmat('relief-' + key, tex), W / 2, ry0, 0.0605));
    }
    leaf.add(B(W * 0.7, H * 0.26, 0.012, colD, W / 2, H * 0.2, 0.041, { ink: false }));
    leaf.add(B(0.1, 0.2, 0.012, C.iron, W - 0.13, 1.02, 0.041, { t: 0.002 }));
    leaf.add(B(0.012, 0.03, 0.004, null, W - 0.13, 0.97, 0.048, { mat: DARK, ink: false }));
    leaf.add(S(0.03, C.brassD, W - 0.13, 1.1, 0.07));
    leaf.position.set(-W / 2, 0, 0.07); leaf.rotation.y = -(o.open || 0) * 1.3; g.add(leaf);
    return { g, leaf };
  }
  // 부조 그림(갈색 돋을새김처럼): figs = [[x, y, h, 굽음, 광배]...] (0~1 좌표)
  function reliefDraw(figs, extra) {
    return (x, w, h) => {
      x.fillStyle = '#6a4a2c'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#8a6a44'; x.lineWidth = 6; x.beginPath(); x.moveTo(8, h - 8); x.lineTo(8, h * 0.2); x.quadraticCurveTo(w / 2, -h * 0.05, w - 8, h * 0.2); x.lineTo(w - 8, h - 8); x.stroke();
      figs.forEach(([fx, fy, fh, bend, halo]) => {
        const px = fx * w, py = fy * h, ph = fh * h;
        if (halo) { x.strokeStyle = '#c8a060'; x.lineWidth = 3; x.beginPath(); x.arc(px + bend * ph * 0.3, py - ph * 0.85, ph * 0.13, 0, 7); x.stroke(); }
        x.fillStyle = '#3e2a18'; x.beginPath(); x.moveTo(px - ph * 0.12, py); x.lineTo(px + ph * 0.12, py); x.lineTo(px + ph * 0.07 + bend * ph * 0.25, py - ph * 0.72); x.lineTo(px - ph * 0.07 + bend * ph * 0.25, py - ph * 0.72); x.fill();
        x.fillStyle = '#a07a4a'; x.beginPath(); x.arc(px + bend * ph * 0.3, py - ph * 0.85, ph * 0.09, 0, 7); x.fill();
        x.strokeStyle = 'rgba(220,190,140,.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(px - ph * 0.12, py); x.lineTo(px - ph * 0.07 + bend * ph * 0.25, py - ph * 0.72); x.stroke();
      });
      if (extra) extra(x, w, h);
    };
  }

  R('healing-relief-door', {
    name: '열지 않는 방의 치유 기적 부조 문', room: '開けずの間', kind: 'wall', size: [1.6, 2.9, 0.2],
    desc: '원작 一-一·二-二: 袋廊下 오른쪽 다섯째 문, 두꺼운 문 양면에 「耶蘇が佝僂を癒やしている聖画」 부조(オットー三世福音書 삽화). 안쪽은 튼튼한 용수철식 落し金, 열쇠구멍은 녹이 엉겨 있다. 算哲의 隠顕扉 — 열쇠구멍으로 뜨거운 물을 부으면 머리카락이 늘어나 걸쇠가 일어나고, 잦은 건습으로 부조 인물의 눈 뒤(장치 구멍)가 움푹 꺼졌다. 고증 추정: 문 1.2×2.7m 오크. 상태: o.open(0~1) 만큼 안으로 열린다, o.wet 이면 열쇠구멍 아래로 물 자국과 젖은 얼룩.',
    build: (o = {}) => {
      const d = reliefDoor('healing', 1.2, 2.7, C.oak, C.oakD, reliefDraw([[0.3, 0.92, 0.8, 0.15, true], [0.7, 0.92, 0.55, 0.9, false]], (x, w, h) => {
        x.fillStyle = '#1a120a'; x.beginPath(); x.ellipse(w * 0.7 + 0.9 * 0.55 * h * 0.3 + 3, h * 0.92 - 0.55 * h * 0.85 - 2, 4, 3, 0, 0, 7); x.fill();
        x.strokeStyle = '#3e2a18'; x.lineWidth = 5; x.beginPath(); x.moveTo(w * 0.36, h * 0.5); x.lineTo(w * 0.58, h * 0.55); x.stroke();
      }), o);
      if (o.wet) {
        d.leaf.add(plane(0.05, 0.9, tmat('wetstreak', tx('wetstreak', 16, 128, (x, w, h) => { x.fillStyle = 'rgba(30,20,10,.55)'; x.fillRect(4, 0, 8, h); })), 1.2 - 0.13, 0.5, 0.0365));
        d.g.add(flat(0.4, 0.3, tmat('wetspot', tx('wetspot', 64, 48, (x, w, h) => { x.fillStyle = '#2a2018'; x.fillRect(0, 0, w, h); })), 0.47, 0.003, 0.3));
      }
      return d.g;
    },
  });

  R('hair-latch-mechanism', {
    name: '걸쇠 장치(머리카락 습도 걸쇠) 시연판', room: '開けずの間', kind: 'hand', size: [0.32, 0.24, 0.1],
    desc: '원작 二-二: マームズベリー卿 『ジョン・デイ博士鬼説』의 隠顕扉. 용수철 落し金의 지점 근처 한 점에 끈을 매어 걸쇠가 누웠을 때 수평이 되게 치고, 그 한가운데 위에 머리카락 다발로 매단 추. 열쇠구멍으로 뜨거운 물 → 습도 상승 → 머리카락이 늘어 추가 끈에 얹힘 → 끈이 휘며 걸쇠의 최소 내각을 밀어 일으킨다. 문 속 장치를 꺼내 보이는 시연판으로 만들었다(게임 추가 형식). 상태: o.wet 이면 머리카락이 늘어 추가 끈을 누르고 걸쇠가 일어난다.',
    build: (o = {}) => {
      const g = grp(); const wet = !!o.wet;
      g.add(B(0.32, 0.02, 0.1, C.oakD, 0, 0.01, 0, { t: 0.003 }));
      g.add(B(0.32, 0.22, 0.014, C.oak, 0, 0.13, -0.04, { t: 0.003 }));
      const piv = [-0.1, 0.08, -0.028];
      g.add(Y(0.008, 0.008, 0.02, C.brassD, piv[0], piv[1], piv[2] + 0.005, { rx: PI / 2, seg: 8 }));
      const latch = grp(B(0.17, 0.016, 0.005, C.brass, 0.085, 0, 0, { t: 0.002 }), B(0.012, 0.03, 0.005, C.brass, 0.165, -0.008, 0, { t: 0.002 }));
      latch.position.set(piv[0], piv[1], piv[2] + 0.014); latch.rotation.z = wet ? 0.45 : 0; g.add(latch);
      g.add(B(0.03, 0.05, 0.02, C.iron, 0.1, 0.075, -0.024, { t: 0.002 }));
      g.add(B(0.02, 0.012, 0.012, C.iron, 0.1, 0.095, -0.012, { t: 0.002 }));
      const sy = 0.1, mid = wet ? sy - 0.018 : sy;
      g.add(rod([-0.085, sy, -0.02], [0.0, mid, -0.02], 0.0012, C.hemp));
      g.add(rod([0.0, mid, -0.02], [0.12, sy, -0.02], 0.0012, C.hemp));
      g.add(S(0.004, C.brassD, 0.12, sy, -0.022, { ink: false }));
      g.add(S(0.004, C.brassD, 0.0, 0.215, -0.022, { ink: false }));
      const wy = wet ? mid + 0.014 : sy + 0.03;
      [-0.003, 0, 0.003].forEach((dx) => g.add(rod([dx, 0.214, -0.02], [dx * 0.5, wy + 0.012, -0.02], 0.0006, 0x2a2018)));
      g.add(Y(0.009, 0.009, 0.024, C.lead, 0, wy, -0.02, { seg: 10 }));
      return g;
    },
  });

  R('jonah-rug-floor', {
    name: '요나와 큰 물고기 콥트 깔개와 수레바퀴 무늬 모자이크 바닥', room: '開けずの間', kind: 'floor', size: [3.6, 0.02, 2.6],
    desc: '원작 一-一·一-三·八-二: 바닥 중앙에 "大魚の腹中にある約拿(ヨナ)"를 도안한 コプト織 깔개, 그 밑은 색대리석과 櫨 나무조각을 번갈아 짠 車輪模様 모자이크, 양옆은 호두·떡갈나무 짜맞춤 상감. 깔개 밑에 물로 찍힌 길이 약 2척의 타원 덩어리가 번갈아 帷幕 쪽(+z)으로 — 櫨는 발수성이라 물방울이 튀며 대리석 쪽으로 옮겨 가므로 "음화"로 되돌려야 원형(인형 발)이 보인다. 고증 추정: 모자이크 3.6×2.6m, 깔개 3.0×2.0m(리넨 바탕, 꼭두서니·남색). 상태: o.rolled 면 깔개가 북쪽 끝까지 말려 올라간다, o.prints = "drops"(흩어진 물점) / "negative"(되돌린 인형 발 모양).',
    build: (o = {}) => {
      const g = grp();
      const mos = tmat('wheel-mosaic', tx('wheel-mosaic', 360, 260, (x, w, h) => {
        x.fillStyle = '#5a3e26'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 14; i++) { x.fillStyle = i % 2 ? '#7a5a36' : '#4a3020'; x.fillRect(i * 26, 0, 13, 22); x.fillRect(i * 26 + 13, h - 22, 13, 22); }
        const cx = w / 2, cy = h / 2;
        for (let r = 6; r > 0; r--) {
          const rr = r * 17;
          for (let k = 0; k < 24; k++) { x.fillStyle = (k + r) % 2 ? '#c9bfae' : (r % 2 ? '#b08a3a' : '#8a7a6a'); x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, rr, (k / 24) * PI * 2, ((k + 1) / 24) * PI * 2); x.fill(); }
        }
        x.strokeStyle = '#3a2a1a'; x.lineWidth = 2; for (let r = 1; r <= 6; r++) { x.beginPath(); x.arc(cx, cy, r * 17, 0, 7); x.stroke(); }
      }));
      g.add(B(3.6, 0.01, 2.6, null, 0, 0.005, 0, { mat: mos, ink: false }));
      if (o.prints) {
        const neg = o.prints === 'negative';
        const pr = amat('rug-prints-' + (neg ? 'n' : 'd'), tx('rug-prints-' + (neg ? 'n' : 'd'), 256, 180, (x, w, h) => {
          x.clearRect(0, 0, w, h); const r = rnd(17);
          for (let i = 0; i < 5; i++) {
            const cx = w * (0.4 + (i % 2) * 0.2), cy = h * (0.12 + i * 0.19);
            if (neg) { x.strokeStyle = 'rgba(40,40,60,.75)'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy, 13, 27, 0, 0, 7); x.stroke(); x.fillStyle = 'rgba(40,40,60,.3)'; x.fill(); }
            else for (let k = 0; k < 26; k++) { x.fillStyle = 'rgba(30,30,40,.55)'; x.beginPath(); x.arc(cx + (r() - 0.5) * 50, cy + (r() - 0.5) * 70, 1 + r() * 2.5, 0, 7); x.fill(); }
          }
        }));
        g.add(flat(3.0, 2.0, pr, 0, 0.0115, 0));
      }
      const rug = tmat('coptic-rug', tx('coptic-rug', 300, 200, (x, w, h) => {
        x.fillStyle = '#d8ccb0'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#8a3a2a'; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16); x.fillRect(0, 0, 16, h); x.fillRect(w - 16, 0, 16, h);
        x.fillStyle = '#2e3a5a'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(30 + i * 22, 8, 4, 0, 7); x.fill(); x.beginPath(); x.arc(30 + i * 22, h - 8, 4, 0, 7); x.fill(); }
        x.fillStyle = '#2e3a5a'; x.beginPath(); x.ellipse(w * 0.48, h * 0.52, w * 0.3, h * 0.2, -0.1, 0, 7); x.fill();
        x.beginPath(); x.moveTo(w * 0.76, h * 0.5); x.lineTo(w * 0.88, h * 0.34); x.lineTo(w * 0.88, h * 0.66); x.fill();
        x.fillStyle = '#d8ccb0'; x.beginPath(); x.arc(w * 0.3, h * 0.48, 5, 0, 7); x.fill();
        x.fillStyle = '#8a3a2a'; x.beginPath(); x.arc(w * 0.22, h * 0.52, 9, 0, 7); x.fill(); x.fillRect(w * 0.1, h * 0.5, w * 0.12, 7);
        x.strokeStyle = '#6a7a4a'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(w * (0.15 + i * 0.23), h * 0.2, 12, 0, 7); x.stroke(); }
      }));
      if (o.rolled) {
        g.add(B(3.0, 0.012, 0.6, null, 0, 0.016, -0.7, { mat: rug, ink: false }));
        g.add(Y(0.09, 0.09, 3.0, null, 0, 0.1, -0.32, { mat: rug, rz: PI / 2, seg: 14 }));
      } else g.add(B(3.0, 0.012, 2.0, null, 0, 0.016, 0, { mat: rug, ink: false }));
      return g;
    },
  });

  R('crest-stone-fireplace', {
    name: '문장 돌로 쌓은 큰 벽난로(문장 없는 돌)', room: '開けずの間', kind: 'wall', size: [2.6, 2.38, 0.6],
    desc: '원작 一-一·八-一·八-二: 降矢木家 문장을 가운데 새긴, 수십 개 석재로 쌓은 큰 壁炉. 선반 먼지 5푼. 홀바인 암호의 "crestless stone" — 오른쪽 積石 중 문장 없는 돌 하나를 누르면 그 단의 積石이 소리 없이 뒤로 물러나 바닥에 네모난 어둠(坑道 입구)이 열린다. 고증 추정: 폭 2.6m, 선반 1.84m, 玄武岩 받침 위 석회석 마름돌. 상태: o.open 이면 오른쪽 맨 아랫단이 물러나고 그 앞 바닥에 구멍이 열린다.',
    build: (o = {}) => {
      const g = grp();
      const blocks = tmat('crest-blocks', tx('crest-blocks', 128, 256, (x, w, h) => {
        x.fillStyle = '#b8ae98'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a6252'; x.lineWidth = 3;
        for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { x.strokeRect(c * 64 + 2, r * 64 + 2, 60, 60); drawCrest(x, c * 64 + 32, r * 64 + 32, 22, '#5a5242'); }
      }));
      const blank = tmat('blank-block', tx('blank-block', 64, 64, (x, w, h) => { x.fillStyle = '#b4aa94'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a6252'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); }));
      g.add(B(2.6, 0.06, 0.6, C.basalt, 0, 0.03, 0.3, { t: 0.005 }));
      g.add(B(0.55, 1.0, 0.55, null, -1.025, 0.86, 0.275, { mat: blocks }));
      g.add(B(0.55, 0.3, 0.55, null, -1.025, 0.21, 0.275, { mat: blocks }));
      g.add(B(0.55, 1.0, 0.55, null, 1.025, 0.86, 0.275, { mat: blocks }));
      const course = o.open ? B(0.55, 0.3, 0.12, null, 1.025, 0.21, 0.06, { mat: blank }) : B(0.55, 0.3, 0.55, null, 1.025, 0.21, 0.275, { mat: blank });
      g.add(course);
      if (o.open) g.add(flat(0.5, 0.42, DARK, 1.025, 0.065, 0.36));
      const lint = tmat('crest-lintel', tx('crest-lintel', 256, 48, (x, w, h) => { x.fillStyle = '#b8ae98'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a6252'; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.strokeRect(i * 43 + 1, 2, 41, h - 4); if (i !== 2 && i !== 3) drawCrest(x, i * 43 + 22, h / 2, 17, '#5a5242'); } }));
      g.add(B(2.6, 0.45, 0.55, null, 0, 1.585, 0.275, { mat: lint }));
      const big = tmat('crest-big', tx('crest-big', 128, 128, (x, w, h) => { x.fillStyle = '#c2b8a2'; x.fillRect(0, 0, w, h); drawCrest(x, w / 2, h / 2, 56, '#4a4234'); }));
      g.add(B(0.5, 0.42, 0.03, null, 0, 1.585, 0.565, { mat: big }));
      g.add(B(2.6, 0.08, 0.6, C.limeD, 0, 1.85, 0.3, { t: 0.005 }));
      g.add(B(2.5, 0.015, 0.5, 0x9a968a, 0, 1.897, 0.3, { ink: false }));
      g.add(B(2.2, 0.48, 0.35, null, 0, 2.14, 0.175, { mat: blocks }));
      g.add(B(1.5, 1.3, 0.04, null, 0, 0.71, 0.02, { mat: DARK, ink: false }));
      [-1, 1].forEach((s) => { g.add(B(0.04, 0.32, 0.04, C.iron, s * 0.4, 0.22, 0.36)); g.add(B(0.04, 0.04, 0.32, C.iron, s * 0.4, 0.08, 0.22)); });
      g.add(B(1.1, 0.03, 0.4, 0x7a766e, 0, 0.075, 0.25, { ink: false }));
      return g;
    },
  });

  R('back-to-back-statues', {
    name: '등을 맞댄 두 조각상(서기 좌상과 에키스케를 본뜬 노인 입상)', room: '開けずの間', kind: 'floor', size: [1, 1.64, 0.66],
    desc: '원작 一-一·一-二·一-三: 문~벽난로 사이 벽, 높이 3척 받침대 위에 이집트 "立法者(スクライブ)" 좌상과, 易介를 모델로 한 등이 굽은 인물상이 등을 맞댄다(マリエット가 네크로폴리스 미궁 입구에서 발견한 서기상 = 미궁의 암시). 3년간 몰래 드나든 자가 늘 받침대에 손촛을 놓아, 불꽃 기류가 입상 어깨 위 가장 울퉁불퉁한 곳의 먼지만 조금씩 떨어뜨렸다. 게임에서는 존중해 "등이 굽은 노인 입상"으로 만들고 단서는 "어깨의 먼지가 한 군데만 매끈하다"(설계서 0절). 고증 추정: 서기상은 채색 석회암(높이 0.53m), 노인상은 석고(0.78m). 상태: o.dust === false 면 먼지가 없다(청소 뒤).',
    build: (o = {}) => {
      const g = grp();
      g.add(B(1.0, 0.08, 0.6, C.basaltL, 0, 0.04, 0, { t: 0.005 }));
      g.add(B(0.9, 0.75, 0.5, C.basalt, 0, 0.455, 0, { t: 0.006 }));
      g.add(B(1.0, 0.08, 0.6, C.basaltL, 0, 0.87, 0, { t: 0.005 }));
      const b = 0.91;
      // 서기 좌상(앞, +z)
      const skin = 0x9a5a3a;
      g.add(S(0.17, 0xe8e0d0, 0, b + 0.06, 0.12, { s: [1.2, 0.4, 0.9] }));
      g.add(lathe([[0.1, 0], [0.11, 0.1], [0.09, 0.2], [0.05, 0.26]], skin, 0, b + 0.1, 0.1, { seg: 12 }));
      g.add(S(0.065, skin, 0, b + 0.42, 0.11));
      g.add(B(0.12, 0.05, 0.1, 0x1a1a1a, 0, b + 0.47, 0.1, { t: 0.003 }));
      g.add(B(0.16, 0.012, 0.1, 0xe8e0c0, 0, b + 0.12, 0.22, { t: 0.002 }));
      [-1, 1].forEach((s) => g.add(Y(0.022, 0.02, 0.16, skin, s * 0.1, b + 0.2, 0.17, { rx: 1.0 })));
      // 노인 입상(뒤, −z를 본다)
      const pl = 0xd8d2c4;
      [-1, 1].forEach((s) => g.add(Y(0.03, 0.025, 0.34, pl, s * 0.06, b + 0.17, -0.12)));
      g.add(lathe([[0.1, 0], [0.11, 0.1], [0.12, 0.22], [0.1, 0.3], [0.05, 0.34]], pl, 0, b + 0.33, -0.1, { seg: 12, rx: -0.45 }));
      g.add(S(0.075, pl, 0, b + 0.66, -0.26, { s: [1, 0.95, 1.05] }));
      g.add(S(0.085, pl, 0, b + 0.55, -0.05, { s: [1.2, 0.8, 1] }));
      [-1, 1].forEach((s) => g.add(Y(0.022, 0.02, 0.3, pl, s * 0.13, b + 0.42, -0.2, { rx: -0.3 })));
      g.add(S(0.11, 0xc8c0b0, 0, b + 0.3, -0.1, { s: [1.1, 0.6, 1] }));
      if (o.dust !== false) {
        [[-0.07, -0.03], [0.07, -0.03], [0, -0.1]].forEach(([dx, dz]) => g.add(B(0.07, 0.008, 0.05, 0xa8a49a, dx, b + 0.635, dz, { ink: false })));
        g.add(B(0.05, 0.006, 0.04, 0xe8e2d4, 0.0, b + 0.637, -0.02, { ink: false }));
        g.add(B(0.85, 0.006, 0.45, 0xa8a49a, 0, 0.913, 0, { ink: false }));
      }
      return g;
    },
  });

  R('screened-nook', {
    name: '높은 가리개 안의 긴 의자·의자·탁자', room: '開けずの間', kind: 'floor', size: [2.4, 2.1, 1.47],
    desc: '원작 一-一·一-三: 창가 한 구획은 높은 衝立으로 막고 그 안에 長椅子와 의자·탁자. 사건 밤 鎮子와 易介는 衝立 뒤 長椅子에 누웠다(방울 소리는 못 들었다). 고증 추정: 높이 2.1m 6폭 오크 틀 衝立(바랜 태피스트리), 바랜 진홍 벨벳 長椅子(1.5m), 작은 원탁, 의자 하나.',
    build: () => {
      const g = grp();
      const scr = tmat('screen-panel', tx('screen-panel', 64, 192, (x, w, h) => { x.fillStyle = '#3a2a1a'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a5a42'; x.fillRect(6, 8, w - 12, h - 16); x.fillStyle = 'rgba(90,40,30,.5)'; for (let i = 0; i < 6; i++) x.fillRect(10, 20 + i * 28, w - 20, 10); }));
      for (let i = 0; i < 4; i++) g.add(B(0.6, 2.1, 0.03, null, -0.9 + i * 0.6, 1.05, -0.83 + (i % 2) * 0.03, { mat: scr }));
      for (let i = 0; i < 2; i++) g.add(B(0.03, 2.1, 0.6, null, -1.185 + (i % 2) * 0.03, 1.05, -0.5 + i * 0.6, { mat: scr }));
      const vel = 0x6a2a2a;
      g.add(B(1.5, 0.12, 0.6, C.mahD, 0, 0.32, -0.45, { t: 0.004 }));
      g.add(B(1.46, 0.12, 0.56, vel, 0, 0.44, -0.44, { t: 0.004 }));
      g.add(B(1.5, 0.45, 0.1, vel, 0, 0.72, -0.72, { t: 0.004 }));
      [-1, 1].forEach((s) => { g.add(B(0.1, 0.3, 0.56, vel, s * 0.72, 0.55, -0.45, { t: 0.004 })); g.add(B(0.05, 0.26, 0.05, C.mahD, s * 0.7, 0.13, -0.2)); g.add(B(0.05, 0.26, 0.05, C.mahD, s * 0.7, 0.13, -0.7)); });
      g.add(Y(0.26, 0.26, 0.03, C.mah, 0.1, 0.66, 0.35, { seg: 20 }));
      g.add(Y(0.03, 0.04, 0.6, C.mahD, 0.1, 0.33, 0.35));
      g.add(Y(0.16, 0.18, 0.03, C.mahD, 0.1, 0.015, 0.35));
      g.add(B(0.44, 0.05, 0.42, vel, 0.9, 0.46, 0.4, { t: 0.004 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.04, 0.44, 0.04, C.mahD, 0.9 + sx * 0.18, 0.22, 0.4 + sz * 0.17)));
      g.add(B(0.44, 0.5, 0.05, C.mahD, 0.9, 0.73, 0.6, { t: 0.004 }));
      return g;
    },
  });

  R('velvet-curtain', {
    name: '검은 벨벳 휘장(한 구간 3m)', room: '開けずの間', kind: 'wall', size: [3.01, 4.35, 0.15],
    desc: '원작 一-一·一-二: 앞방과 침소를 가르는 "鉛のように重い" 검은 벨벳 帷幕. 건드리면 미세한 먼지가 은빛으로 떨어진다. 고증 추정: 천장 4.5m 아래 무쇠 레일, 한 구간 폭 3m(방 폭 9m = 3구간), 깊은 주름. 神意審問会 방의 검은 막도 같은 소품을 쓴다. 상태: o.open 이면 주름이 한쪽(−x)으로 몰린다.',
    build: (o = {}) => {
      const g = grp(); const H = 4.32, n = 12, W = 3.0;
      g.add(Y(0.02, 0.02, W, C.iron, 0, 4.4, 0.09, { rz: PI / 2, seg: 8 }));
      [-1, 1].forEach((s) => g.add(B(0.04, 0.06, 0.1, C.iron, s * (W / 2 - 0.02), 4.4, 0.05)));
      for (let i = 0; i < n; i++) {
        const fw = o.open ? 0.07 : W / n, x0 = o.open ? -W / 2 + 0.04 + i * 0.07 : -W / 2 + fw * (i + 0.5);
        g.add(B(fw * 1.05, H, 0.05, C.velvet, x0, 0.08 + H / 2, 0.09 + (i % 2 ? 0.035 : -0.03), { t: 0.004, edges: false }));
        g.add(tor(0.025, 0.005, C.iron, x0, 4.4, 0.09, { ry: PI / 2, ts: 10 }));
      }
      return g;
    },
  });

  R('galley-bed', {
    name: '루이조풍 마호가니 침대(솔방울 꼭지 장식, 30노 갤리선 부조)', room: '開けずの間', kind: 'floor', size: [1.74, 2.75, 2.3],
    desc: '원작 一-一·五-二·八-二·八-三: 帷幕 바로 안쪽의 루이조풍 마호가니 침대. 기둥 4개 위 松毬形 頂花, 레이스 天蓋, 기둥 아래 전체에 15세기 베네치아 30노 누선(ブチントーロ) 부조, 뱃머리 가운데에 머리 없는 "ブランデンブルクの荒鷲"가 날개를 편다. 두 사람 이상의 무게가 실리면 頂花가 입을 벌려 ストラモニヒナス 흰 가루가 쏟아진다("Cone"). 도료(ニス) 밑에 피치블렌드(우라늄)가 섞인 瀝青층. 시신은 만들지 않고 시트에 눌린 자국만(설계서 0절). 고증 추정: 1.6×2.2m, 기둥 높이 2.45m. 앞면(+z)이 발치. 상태: o.cone 이면 네 頂花가 갈라지고 매트 위에 흰 가루, o.glow 면 블랙라이트 아래 시트 위 1촌에 청백색 빛 띠.',
    build: (o = {}) => {
      const g = grp(); const W = 1.6, L = 2.2, bh = 0.55;
      const relief = tmat('bucintoro', tx('bucintoro', 512, 64, (x, w, h) => {
        x.fillStyle = '#4a2014'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a3020';
        x.beginPath(); x.moveTo(20, 30); x.quadraticCurveTo(w / 2, 62, w - 20, 26); x.lineTo(w - 60, 20); x.lineTo(60, 22); x.fill();
        x.strokeStyle = '#2a0e08'; x.lineWidth = 2; for (let i = 0; i < 30; i++) { const px = 60 + i * 13; x.beginPath(); x.moveTo(px, 40); x.lineTo(px - 10, 60); x.stroke(); }
        x.fillStyle = '#7a3a26'; for (let i = 0; i < 6; i++) x.fillRect(90 + i * 60, 6, 30, 14);
      }));
      g.add(B(W, bh - 0.12, L, null, 0, 0.12 + (bh - 0.12) / 2, 0, { mat: relief }));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.12, L, C.mahD, s * (W / 2 - 0.03), 0.06, 0)));
      g.add(B(1.5, 0.22, 2.05, 0xd8d4cc, 0, bh + 0.11, 0.02, { t: 0.004 }));
      const sheet = tmat('sheet-press', tx('sheet-press', 128, 160, (x, w, h) => { x.fillStyle = '#d8d4cc'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,115,105,.35)'; x.beginPath(); x.ellipse(w * 0.62, h * 0.32, 14, 16, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(w * 0.6, h * 0.58, 22, 36, 0.05, 0, 7); x.fill(); x.fillRect(w * 0.82, h * 0.4, 26, 8); }));
      g.add(flat(1.46, 2.0, sheet, 0, bh + 0.222, 0.02));
      [-0.4, 0.4].forEach((x) => g.add(B(0.6, 0.12, 0.35, 0xe8e4dc, x, bh + 0.28, -0.82, { t: 0.004 })));
      g.add(B(W, 1.05, 0.08, C.mah, 0, 0.6 + 0.5, -L / 2 + 0.04, { t: 0.005 }));
      g.add(B(W * 0.8, 0.6, 0.02, C.mahL, 0, 1.25, -L / 2 + 0.09, { ink: false }));
      g.add(B(W, 0.55, 0.06, C.mah, 0, 0.5, L / 2 - 0.03, { t: 0.005 }));
      // 머리 없는 독수리
      const wing = shape([[0, 0], [0.32, 0.08], [0.42, 0.2], [0.3, 0.16], [0.36, 0.28], [0.2, 0.2], [0.04, 0.16]]);
      [-1, 1].forEach((s) => { const w = ext(wing, 0.03, C.mahL, s * 0.2, 0.62, L / 2 + 0.02, { t: 0.003 }); w.scale.x = s; g.add(w); });
      g.add(S(0.07, C.mahL, 0, 0.58, L / 2 + 0.03, { s: [1, 1.3, 0.5] }));
      const fin = [[0.05, 0], [0.07, 0.06], [0.075, 0.14], [0.06, 0.22], [0.03, 0.28], [0, 0.3]];
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const px = sx * (W / 2 - 0.0), pz = sz * (L / 2 - 0.04);
        g.add(lathe([[0.055, 0], [0.06, 0.6], [0.045, 0.7], [0.055, 1.2], [0.04, 1.6], [0.05, 2.2], [0.06, 2.4], [0.05, 2.45]], C.mah, px, 0, pz, { seg: 10 }));
        if (o.cone) {
          [-1, 1].forEach((h) => { const half = M(new THREE.LatheGeometry(V2(fin), 10, h > 0 ? 0 : PI, PI), C.mahL, px, 2.45, pz, { edges: false }); half.rotation.z = h * 0.35; g.add(half); });
          for (let i = 0; i < 4; i++) g.add(B(0.006, 0.12, 0.006, 0xf0f0ea, px - sx * 0.08, 2.1 - i * 0.35, pz - sz * 0.08, { ink: false }));
        } else g.add(lathe(fin, C.mahL, px, 2.45, pz, { seg: 10, edges: false }));
      });
      [-1, 1].forEach((s) => { g.add(B(0.04, 0.06, L, C.mah, s * W / 2, 2.4, 0)); g.add(B(W, 0.06, 0.04, C.mah, 0, 2.4, s * (L / 2 - 0.04))); });
      const lace = amat('lace', tx('lace', 128, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(240,236,226,.95)'; x.lineWidth = 2; for (let i = 0; i < w; i += 16) for (let j = 0; j < h; j += 16) { x.beginPath(); x.arc(i + 8, j + 8, 6, 0, 7); x.stroke(); } }));
      g.add(flat(W, L, lace, 0, 2.43, 0));
      [-1, 1].forEach((s) => { g.add(plane(L, 0.3, lace, s * (W / 2 + 0.01), 2.27, 0, { ry: PI / 2 })); g.add(plane(W, 0.3, lace, 0, 2.27, s * (L / 2 - 0.02))); });
      if (o.cone) { g.add(cone(0.16, 0.05, 0xf0f0ea, 0.4, bh + 0.245, 0.4, { seg: 14, edges: false })); g.add(cone(0.1, 0.03, 0xf0f0ea, -0.5, bh + 0.235, -0.6, { seg: 12, edges: false })); }
      if (o.glow) g.add(M(new THREE.BoxGeometry(0.5, 0.03, 1.5), new THREE.MeshBasicMaterial({ color: 0xa8d8f0, transparent: true, opacity: 0.45, depthWrite: false }), 0.15, bh + 0.26, 0.1, { ink: false }));
      return g;
    },
  });

  R('wine-jar-cabinet', {
    name: '큰 술독 모양 캐비닛과 탄소 전구 탁상등', room: '開けずの間', kind: 'floor', size: [0.61, 1.4, 0.64],
    desc: '원작 一-二: 침소의 유일한 가구, 침대 옆 "大酒甕形 立卓笥(캐비닛)". 그 위에 심 부러진 연필을 단 메모, 근시 24도 鼈甲 안경, 그림 비단 갓의 卓子灯 — 전구는 요즘 보기 힘든 炭素(カーボン)球라 갈색 빛, 갓이 그리는 반원으로 法水가 막다른 벽 1척 앞 바닥을 표시했다. 고증 추정: 술독 모양 마호가니 캐비닛(높이 0.9m, 앞에 작은 문), 놋쇠 卓子灯(높이 0.48m). 메모·안경은 cabinet-memo-set. 상태: o.lit 이면 탄소 필라멘트가 갈색으로 빛난다.',
    build: (o = {}) => {
      const g = grp();
      [0, 2.1, 4.2].forEach((a) => g.add(B(0.07, 0.06, 0.07, C.mahD, Math.sin(a) * 0.2, 0.03, Math.cos(a) * 0.2)));
      g.add(lathe([[0.2, 0], [0.27, 0.1], [0.31, 0.34], [0.3, 0.58], [0.24, 0.76], [0.2, 0.82], [0.22, 0.86]], C.mah, 0, 0.06, 0, { seg: 22 }));
      g.add(Y(0.24, 0.24, 0.03, C.mahL, 0, 0.935, 0, { seg: 22 }));
      const door = tmat('jar-door', tx('jar-door', 64, 96, (x, w, h) => { x.fillStyle = '#5b2a1c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a120a'; x.lineWidth = 3; x.beginPath(); x.ellipse(w / 2, h / 2, 26, 40, 0, 0, 7); x.stroke(); }));
      g.add(plane(0.3, 0.42, door, 0, 0.45, 0.311));
      g.add(S(0.014, C.brass, 0.1, 0.45, 0.32));
      const lt = 0.95;
      g.add(lathe([[0.09, 0], [0.09, 0.015], [0.05, 0.03], [0.02, 0.06]], C.brassD, 0, lt, 0, { seg: 14 }));
      g.add(Y(0.012, 0.014, 0.25, C.brass, 0, lt + 0.18, 0));
      const shade = tmat('silk-shade', tx('silk-shade', 256, 64, (x, w, h) => { x.fillStyle = '#c8b48a'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a3a2a'; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(16 + i * 32, h / 2, 7, 0, 7); x.fill(); } x.strokeStyle = '#4a5a3a'; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(i * 32, h * 0.8); x.quadraticCurveTo(i * 32 + 16, h * 0.2, i * 32 + 32, h * 0.8); x.stroke(); } }), { side: THREE.DoubleSide });
      g.add(M(new THREE.CylinderGeometry(0.1, 0.16, 0.18, 18, 1, true), shade, 0, lt + 0.36, 0, { ink: false }));
      g.add(S(0.028, null, 0, lt + 0.33, 0, { mat: GLASS, ink: false }));
      if (o.lit) { g.add(T.glow(C.carbon, 0.012, 0.03, 0.004, 0, lt + 0.33, 0)); g.add(T.glow(0x8a5a2a, 0.05, 0.004, 0.05, 0, lt + 0.27, 0)); }
      else g.add(B(0.012, 0.03, 0.002, 0x3a2a1a, 0, lt + 0.33, 0, { ink: false }));
      return g;
    },
  });

  R('cabinet-memo-set', {
    name: '심 부러진 연필을 단 메모와 근시 24도 대모갑 안경', room: '開けずの間', kind: 'hand', size: [0.28, 0.03, 0.2],
    desc: '원작 一-二: 캐비닛 위의 메모(심 부러진 연필이 끈으로 달림)와 근시 24도 鼈甲 안경 — 근시 그 정도면 식별엔 문제없다. 「テレーズ」 쪽지와 대조하는 기준 필적: ダンネベルグ는 연필 중간을 새끼손가락과 약지 사이에 끼우고 비스듬히 엄지·검지로 집어 쓴다. 고증 추정: 10×15cm 메모장(앞장에 독일어 몇 줄), 6각 연필, 두꺼운 오목렌즈의 둥근 대모갑 안경.',
    build: () => {
      const g = grp();
      const memo = tmat('memo', tx('memo', 96, 144, (x, w, h) => { paperBg(x, w, h, '#ece4cc', 21, 2); for (let i = 0; i < 6; i++) scrawl(x, 10, 24 + i * 16, 60 + (i % 3) * 10, 30 + i, 'rgba(60,60,70,.8)', 2.5); }));
      g.add(B(0.1, 0.008, 0.15, C.paper, -0.08, 0.004, 0, { t: 0.002 }));
      g.add(flat(0.098, 0.148, memo, -0.08, 0.0085, 0));
      g.add(Y(0.0045, 0.0045, 0.15, 0x3a4a6a, 0.0, 0.006, 0.0, { rx: PI / 2, rz: 0.3, seg: 6 }));
      g.add(cone(0.0045, 0.012, 0xd8b88a, -0.022, 0.006, -0.071, { rx: -PI / 2, seg: 6 }));
      g.add(rod([-0.03, 0.006, 0.075], [-0.07, 0.009, 0.06], 0.0008, C.hemp));
      const tort = 0x6a3a1a;
      [-1, 1].forEach((s) => {
        g.add(tor(0.022, 0.003, tort, 0.1 + s * 0.027, 0.012, 0, { rx: PI / 2, ts: 20 }));
        g.add(Y(0.021, 0.021, 0.004, null, 0.1 + s * 0.027, 0.012, 0, { mat: GLASS, ink: false, seg: 18 }));
        g.add(B(0.003, 0.003, 0.12, tort, 0.1 + s * 0.05, 0.01, -0.06, { ink: false }));
      });
      g.add(tor(0.007, 0.0025, tort, 0.1, 0.016, 0, { arc: PI, ts: 8 }));
      return g;
    },
  });

  R('therese-note', {
    name: '‘테레즈’ 쪽지', room: '開けずの間', kind: 'hand', size: [0.13, 0.002, 0.09],
    desc: '원작 一-二·八-三: 침대 밑에 떨어져 있던 종이 — 고풍 서체("半大字形(アイリッシュ)か波斯文字(ネスキー)みたい")로 쓴 테레즈의 이름. 부러진 연필 끝·긁힘이 메모와 일치하고 피해자 특유의 연필 쥐는 법이 남았다. 진상: 伸子가 마비된 오른손을 몰래 쥐고 두세 번 쓰게 한 自働手記. 法水가 나중에 쓴 표기대로 "Thérèse". 고증 추정: 13×9cm 메모 한 장, 연필.',
    build: () => {
      const tex = tmat('therese-note', tx('therese-note', 208, 144, (x, w, h) => {
        paperBg(x, w, h, '#ece4cc', 23, 3);
        x.save(); x.translate(w / 2, h / 2); x.rotate(-0.06);
        textLines(x, ['Thérèse'], 0, 0, 0, `bold 44px "Uncial Antiqua","American Uncial",${FG}`, 'rgba(50,50,60,.85)'); x.restore();
        x.strokeStyle = 'rgba(60,60,70,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(30, h * 0.75); x.lineTo(60, h * 0.72); x.stroke();
        x.fillStyle = 'rgba(60,60,70,.6)'; x.fillRect(w * 0.78, h * 0.62, 3, 3);
      }));
      return sheetDoc(0.13, 0.09, tex, { col: 0xece4cc });
    },
  });

  R('silver-fruit-bowl', {
    name: '은제 과일 접시(순록 사냥 부조, 물구나무선 파충류 받침)', room: '開けずの間', kind: 'hand', size: [0.71, 0.38, 0.6],
    desc: '원작 一-二·一-三·八-三: 易介가 広間에서 가져온 과일 접시, 침대 밑에서 꺼냈다. 은제, 직경 2척 가까운 잔(盞) 모양, 바깥에 러시아 비잔틴풍 선으로 アイヴァソウフスキー의 "匈奴族 순록 사냥" 부조, 바닥에 공상화된 파충류 한 마리가 물구나무서서(머리와 앞발이 받침, 가시 돋은 몸통이 く자로 휘어 뒷발·꼬리로 접시를 받침), く자 반대편에 반원형 손잡이. 배·오렌지, 그중 "熔岩色" 블러드 오렌지. 노란 필터로 보면 블러드 오렌지만 붉게 남는다. 상태: o.empty 면 과일이 없다, o.cut 이면 감식으로 반 갈린 과일.',
    build: (o = {}) => {
      const g = grp(); const by = 0.22;
      g.add(S(0.05, C.silver, 0.02, 0.035, 0, { s: [1.3, 0.7, 1] }));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.02, 0.09, C.silver, 0.06, 0.01, s * 0.05, { ry: s * 0.4 })));
      g.add(rod([0.03, 0.06, 0], [-0.06, 0.13, 0], 0.024, C.silver, { seg: 10 }));
      g.add(rod([-0.06, 0.13, 0], [0.03, by, 0], 0.024, C.silver, { seg: 10 }));
      for (let i = 0; i < 5; i++) g.add(cone(0.008, 0.03, C.silver, -0.03 - (i < 3 ? i * 0.012 : (5 - i) * 0.012), 0.08 + i * 0.03, 0, { rz: 1.2, seg: 5, ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.015, 0.015, 0.07, C.silver, 0.04, by - 0.01, s * 0.035)));
      g.add(lathe([[0, 0], [0.14, 0], [0.25, 0.04], [0.29, 0.1], [0.3, 0.125], [0.285, 0.128], [0.27, 0.065], [0.14, 0.022], [0, 0.022]], C.silver, 0, by, 0, { seg: 32, edges: false }));
      const hunt = tmat('reindeer', tx('reindeer', 512, 48, (x, w, h) => { x.fillStyle = '#c0bdb4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a665e'; x.lineWidth = 2; for (let i = 0; i < 8; i++) { const px = i * 64 + 10; x.beginPath(); x.moveTo(px, 34); x.lineTo(px + 30, 34); x.moveTo(px + 6, 34); x.lineTo(px + 4, 44); x.moveTo(px + 26, 34); x.lineTo(px + 28, 44); x.moveTo(px + 30, 34); x.lineTo(px + 36, 20); x.lineTo(px + 30, 8); x.moveTo(px + 36, 20); x.lineTo(px + 44, 10); x.stroke(); } }), { side: THREE.DoubleSide });
      g.add(M(new THREE.CylinderGeometry(0.297, 0.27, 0.06, 32, 1, true), hunt, 0, by + 0.085, 0, { ink: false }));
      g.add(tor(0.07, 0.01, C.silver, -0.33, by + 0.08, 0, { arc: PI, rz: PI / 2, ts: 14 }));
      if (!o.empty) {
        const cut = !!o.cut, fy = by + 0.022;
        const fruit = (r, c, x, z) => cut ? M(new THREE.SphereGeometry(r, 14, 8, 0, PI * 2, 0, PI / 2), c, x, fy, z, { edges: false }) : S(r, c, x, fy + r * 0.9, z);
        [[0.08, -0.08], [-0.1, 0.06], [0.0, 0.14]].forEach(([x, z]) => g.add(fruit(0.04, C.orange, x, z)));
        g.add(fruit(0.041, C.blood, 0.12, 0.08));
        [[-0.06, -0.1], [0.14, -0.06]].forEach(([x, z]) => g.add(cut ? fruit(0.04, C.pear, x, z) : lathe([[0.04, 0], [0.042, 0.03], [0.028, 0.07], [0.018, 0.1], [0, 0.105]], C.pear, x, fy, z, { seg: 12, edges: false })));
      }
      return g;
    },
  });

  R('blood-orange', {
    name: '용암색 블러드 오렌지', room: '開けずの間', kind: 'hand', size: [0.08, 0.08, 0.08],
    desc: '원작 一-二·八-三: 과일 접시의 "熔岩色"으로 붉은 대립 ブラッド・オレンジ, 지나치게 익어 응고하는 피 같다. 꼭지 없는 자리로 독이 들어갔다(방법·분량은 쓰지 않는다, 설계서 0절). 산토닌 黄視症의 시야에서는 이것만 도드라진다. 고증 추정: 지름 8cm, 우툴두툴한 껍질, 꼭지 자리에 작은 구멍. 상태: o.cut 이면 반 갈려 짙은 적자색 과육이 보인다.',
    build: (o = {}) => {
      const g = grp(); const r = 0.04;
      const peel = tmat('blood-peel', tx('blood-peel', 64, 32, (x, w, h) => { x.fillStyle = '#8a2a1a'; x.fillRect(0, 0, w, h); const q = rnd(7); for (let i = 0; i < 160; i++) { x.fillStyle = q() > 0.5 ? 'rgba(40,10,5,.35)' : 'rgba(200,90,40,.3)'; x.fillRect(q() * w, q() * h, 1.5, 1.5); } }));
      if (!o.cut) {
        g.add(M(new THREE.SphereGeometry(r, 18, 12), peel, 0, r, 0, { edges: false }));
        g.add(Y(0.004, 0.004, 0.004, 0x2a1a10, 0, 2 * r - 0.001, 0, { ink: false, seg: 8 }));
      } else {
        const flesh = tmat('blood-flesh', tx('blood-flesh', 64, 64, (x, w, h) => { x.fillStyle = '#e8c890'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a1a2a'; x.beginPath(); x.arc(w / 2, h / 2, 29, 0, 7); x.fill(); x.strokeStyle = '#e8c890'; x.lineWidth = 2; for (let k = 0; k < 10; k++) { x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + Math.cos(k * 0.628) * 29, h / 2 + Math.sin(k * 0.628) * 29); x.stroke(); } }));
        [-1, 1].forEach((s) => {
          g.add(M(new THREE.SphereGeometry(r, 16, 8, 0, PI * 2, PI / 2, PI / 2), peel, s * 0.042, r, 0, { edges: false }));
          g.add(M(new THREE.CircleGeometry(r * 0.99, 20), flesh, s * 0.042, r + 0.0005, 0, { ink: false, rx: -PI / 2 }));
        });
      }
      return g;
    },
  });

  R('lemonade-glass', {
    name: '레모네이드 잔과 보릿짚 빨대 다발', room: '開けずの間', kind: 'hand', size: [0.07, 0.27, 0.07],
    desc: '원작 一-三·八-三: 11시 무렵 易介가 가져온 レモナーデ. 부인이 毒味를 명해 伸子가 맛보았고, 안심한 부인은 잔을 세 번 바꿔 마셨다 — 독미한 伸子도 같은 것(산토닌)을 먹었다는 것이 결말의 첫 단서. 伸子의 말실수 "麦藁を束にして吸うのが習慣". 남은 레모네이드는 이미 씻겼다. 고증 추정: 높이 15cm 압착 유리잔, 보릿짚 빨대 4개를 실로 묶은 다발. 상태: o.empty 면 빈 잔.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0.025, 0], [0.03, 0.005], [0.032, 0.15], [0.034, 0.15], [0.03, 0.002], [0, 0.002]], null, 0, 0, 0, { mat: GLASS, seg: 18, ink: false }));
      g.add(Y(0.029, 0.026, 0.012, 0xd8e0e0, 0, 0.006, 0, { ink: false, seg: 16 }));
      if (!o.empty) g.add(Y(0.029, 0.027, 0.1, null, 0, 0.06, 0, { mat: T.mat(C.lemon, { transparent: true, opacity: 0.6 }), ink: false, seg: 16 }));
      [[0.004, 0.004], [-0.004, 0.004], [0.004, -0.004], [-0.004, -0.004]].forEach(([dx, dz]) => g.add(rod([dx, 0.02, dz], [0.03 + dx, 0.265, 0.01 + dz], 0.0025, 0xd8b870, { seg: 6 })));
      g.add(tor(0.008, 0.0012, 0x8a2a2a, 0.022, 0.19, 0.008, { rx: PI / 2 - 0.12, ts: 10 }));
      return g;
    },
  });

  R('apocalypse-scroll', {
    name: '묵시도(시체 모양 그림) 반 장', room: '開けずの間', kind: 'hand', size: [0.52, 0.002, 0.32],
    desc: '원작 一-三·二-一: 鎮子가 품에서 꺼낸 두 겹 접은 巻紙形 상질지. 접은 오른쪽에 이집트 "死者の船", 왼쪽에 여섯 칸 — 칸마다 네모난 光背를 단 算哲이 서서 곁의 기묘한 인물을 바라보고, 아래에 6인 이름(칸 안쪽 세로쓰기). 뒷면에 예언 6구. 전체 윤곽이 "右肩下がりのナイフの刀身" = 고대 이집트의 "1/2" 기호 → 나머지 반 장이 따로 있다(태워진 遺言書 1장). 그림은 판화풍 실루엣으로만(설계서 0절). 상태: o.back 이면 뒷면 예언문.',
    build: (o = {}) => {
      const back = !!o.back;
      const tex = amat('mokuji-' + (back ? 'b' : 'f'), tx('mokuji-' + (back ? 'b' : 'f'), 416, 256, (x, w, h) => {
        x.clearRect(0, 0, w, h);
        x.save(); x.beginPath(); x.moveTo(0, 26); x.lineTo(w * 0.62, 26); x.lineTo(w, 0); x.lineTo(w, h); x.lineTo(0, h); x.closePath(); x.clip();
        paperBg(x, w, h, '#e8dfc4', 31, 5);
        x.strokeStyle = 'rgba(90,70,40,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke();
        if (!back) {
          x.fillStyle = '#2a2018'; x.beginPath(); x.moveTo(w * 0.56, h * 0.62); x.quadraticCurveTo(w * 0.78, h * 0.78, w * 0.96, h * 0.6); x.lineTo(w * 0.92, h * 0.66); x.quadraticCurveTo(w * 0.78, h * 0.72, w * 0.6, h * 0.66); x.fill();
          x.fillRect(w * 0.74, h * 0.45, 3, h * 0.17); x.strokeStyle = '#2a2018'; x.lineWidth = 2; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(w * (0.6 + i * 0.06), h * 0.86, 5, PI, 0); x.stroke(); }
          const names = [['그레테 단네베르크', '오토카르 레베즈', '가리발다 세레나'], ['올가 크리보프', '후리야기 하타타로', '가와나베 에키스케']];
          for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) {
            const cx = w * (0.38 - c * 0.24), cy = 38 + r * 72, cw = w * 0.22, ch = 68;
            x.strokeStyle = '#2a2018'; x.lineWidth = 2; x.strokeRect(cx - cw / 2, cy, cw, ch);
            x.fillStyle = '#2a2018'; x.strokeRect(cx - cw * 0.3 - 8, cy + 8, 16, 16); x.fillRect(cx - cw * 0.3 - 3, cy + 24, 6, 30); x.beginPath(); x.arc(cx - cw * 0.3, cy + 16, 4, 0, 7); x.fill();
            const k = c * 3 + r, fx = cx + cw * 0.08, fy = cy + ch * 0.55;
            if (k === 0) x.fillRect(fx - 16, fy + 14, 32, 5);
            else if (k === 1) { x.fillRect(fx - 18, cy + 8, 2, ch - 12); x.fillRect(fx + 16, cy + 8, 2, ch - 12); x.fillRect(fx - 18, cy + 10, 36, 2); x.fillRect(fx - 2, cy + 12, 4, 30); }
            else if (k === 2) { x.fillRect(fx - 2, fy - 16, 4, 30); x.beginPath(); x.arc(fx, fy + 16, 4, 0, 7); x.fill(); }
            else if (k === 3) { x.fillRect(fx + 12, cy + 8, 3, ch - 12); x.fillRect(fx - 4, fy, 6, 18); x.fillRect(fx - 6, fy - 6, 12, 3); }
            else if (k === 4) x.fillRect(fx - 16, cy + 14, 32, 5);
            else { x.fillRect(fx - 14, fy - 18, 4, 36); x.fillRect(fx + 10, fy - 18, 4, 36); x.fillRect(fx - 4, fy - 14, 6, 28); }
            vtext(x, [names[c][r]], cx + cw / 2 - 8, cy + 6, 6.2, '#2a2018', 1);
          }
        } else {
          vtext(x, ['그레테는 영광에 빛나며 죽으리라.', '오토카르는 매달려 죽으리라.', '가리발다는 거꾸로 되어 죽으리라.', '올가는 눈이 가려져 죽으리라.', '하타타로는 허공에 떠서 죽으리라.', '에키스케는 끼여서 죽으리라.'], w * 0.82, 40, 11, '#2a2018', 2.4);
        }
        x.restore();
      }));
      return sheetDoc(0.52, 0.32, tex, { col: 0xe8dfc4 });
    },
  });

  // =====================================================================
  // 방 4. 大階段の裏 (테레즈 인형 방 + 빈방)
  // =====================================================================
  R('herod-relief-door', {
    name: '테레즈 인형 방 문(‘헤롯 왕의 베들레헴 영아 학살’ 부조)', room: '大階段の裏', kind: 'wall', size: [1.4, 2.7, 0.24],
    desc: '원작 一-二: 大階段 뒤쪽, 「腑分図」 바로 뒤 袋廊下 막다른 곳의 문. 부조는 オットー三世福音書 삽화 「ヘロデ王ベテレヘム嬰児虐殺之図」(병사와 어머니들의 실루엣으로만 추상화). 안쪽 열쇠구멍에 장식 달린 긴 자루 열쇠가 꽂힌 채 잠겨 꿈쩍 않아, 부조가 아까워 문 아래 판자에 네모 구멍을 잘라 기어 들어갔다. 고증 추정: 1.0×2.5m 오크. 상태: o.hole 이면 아래 판자에 0.5×0.45m 구멍과 잘라 낸 판, o.key === false 면 열쇠가 없다, o.open(0~1).',
    build: (o = {}) => {
      const d = reliefDoor('herod', 1.0, 2.5, C.oak, C.oakD, reliefDraw([[0.18, 0.9, 0.7, 0.1, false], [0.4, 0.92, 0.55, -0.2, false], [0.62, 0.9, 0.72, 0.2, false], [0.84, 0.92, 0.5, -0.3, false]], (x, w, h) => {
        x.strokeStyle = '#2e1e10'; x.lineWidth = 3; [[0.2, 0.3], [0.64, 0.28]].forEach(([a, b]) => { x.beginPath(); x.moveTo(w * a, h * 0.92); x.lineTo(w * (a + 0.14), h * b); x.stroke(); });
        x.fillStyle = '#4a3220'; x.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.06);
      }), o, { rh: 0.95, ry0: 1.75 });
      if (o.key !== false) { d.leaf.add(Y(0.006, 0.006, 0.12, C.iron, 1.0 - 0.13, 0.97, 0.1, { rx: PI / 2 })); d.leaf.add(tor(0.025, 0.005, C.iron, 1.0 - 0.13, 0.97, 0.165, { ts: 14 })); }
      if (o.hole) {
        d.leaf.add(plane(0.5, 0.45, DARK, 0.5, 0.25, 0.0365));
        d.g.add(B(0.5, 0.03, 0.45, C.oak, 0.2, 0.015, 0.5, { t: 0.003 }));
      }
      return d.g;
    },
  });

  R('long-shank-key', {
    name: '장식 달린 긴 자루 열쇠(실 트릭)', room: '大階段の裏', kind: 'hand', size: [0.23, 0.01, 0.07],
    desc: '원작 一-二: 인형 방 안쪽 열쇠구멍에 꽂혀 있던 옛날식 자루가 긴 열쇠 — 손잡이에서 멀리 튀어나와 실을 걸기 좋다. 法水의 실연: 바깥에서 열쇠구멍으로 넣은 긴 실을 고리 왼쪽에 감고 → 아래에서 떠서 오른쪽을 얽고 → 위에서 고리 왼쪽 뿌리에 건 뒤, 남은 실을 인형 몸통에 둘러 다시 구멍으로 복도에. 인형이 문과 평행하게 걸어가면 열쇠가 돌고 걸쇠가 내려가는 순간 실이 끊긴다(범인의 미끼). 고증 추정: 길이 23cm 단철, 사엽 장식 고리. 상태: o.thread 면 실이 감겨 있다.',
    build: (o = {}) => {
      const g = grp(); const yy = 0.01;
      g.add(Y(0.0055, 0.0055, 0.15, C.iron, 0.01, yy, 0, { rz: PI / 2, seg: 8 }));
      g.add(tor(0.028, 0.005, C.iron, -0.085, yy, 0, { rx: PI / 2, ts: 16 }));
      [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([a, b]) => g.add(S(0.007, C.ironL, -0.085 + a * 0.028, yy, b * 0.028, { ink: false })));
      g.add(B(0.012, 0.008, 0.012, C.iron, -0.052, yy, 0, { t: 0.002 }));
      g.add(B(0.03, 0.008, 0.026, C.iron, 0.098, yy, 0.016, { t: 0.002 }));
      g.add(B(0.008, 0.009, 0.01, 0x101010, 0.094, yy, 0.026, { ink: false }));
      if (o.thread) {
        const c = 0xe8e0d0;
        g.add(rod([-0.115, yy + 0.002, 0.0], [-0.1, yy + 0.004, 0.03], 0.0008, c));
        g.add(rod([-0.1, yy + 0.004, 0.03], [-0.06, yy - 0.002, 0.024], 0.0008, c));
        g.add(rod([-0.06, yy - 0.002, 0.024], [-0.06, yy + 0.004, -0.024], 0.0008, c));
        g.add(rod([-0.06, yy + 0.004, -0.024], [-0.114, yy + 0.002, -0.004], 0.0008, c));
        g.add(rod([-0.1, yy + 0.004, 0.03], [0.1, yy + 0.003, 0.034], 0.0008, c));
      }
      return g;
    },
  });

  R('therese-automaton', {
    name: '테레즈 자동인형(밀랍 입힌 인형)', room: '大階段の裏', kind: 'floor', size: [0.76, 1.7, 0.76],
    desc: '원작 序·一-二: 算哲이 보헤미아의 조종인형 공방 コペツキイ一家에게 만들게 한 테레즈 부인의 "記憶像". 키 5척 5~6촌의 밀랍 입힌 인형, 青藍色 トレリス형 층주름 스커트와 같은 색 프록, 곱슬 금발, 반달형 눈썹과 입꼬리 올라간 覆舟口. 안정을 위해 어깨 아래가 크고 발바닥이 보통의 약 3배. 등의 호크를 풀면 観音開き — 톱니, 여러 단의 자동 方舵機, 관절을 움직이는 가는 真鍮棒이 後光처럼 방사, 태엽 돌기와 제동기. 걷기·멈추기·손 흔들기·쥐었다 놓기만 할 수 있다. 상태: o.open 이면 등 문짝이 열려 기계가 보인다.',
    build: (o = {}) => {
      const g = grp(); const ind = C.indigo;
      const trellis = tmat('trellis', tx('trellis', 128, 128, (x, w, h) => { x.fillStyle = '#33507a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(200,210,230,.35)'; x.lineWidth = 2; for (let i = -h; i < w + h; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i, 0); x.lineTo(i - h, h); x.stroke(); } }));
      [-1, 1].forEach((s) => g.add(B(0.16, 0.05, 0.36, 0x2a2420, s * 0.12, 0.025, 0.04, { t: 0.004 })));
      g.add(lathe([[0.38, 0.05], [0.37, 0.25], [0.33, 0.27], [0.32, 0.5], [0.28, 0.52], [0.26, 0.74], [0.21, 0.76], [0.18, 0.94], [0.13, 0.97]], null, 0, 0, 0, { mat: trellis, seg: 24 }));
      [0.26, 0.51, 0.75].forEach((y, i) => g.add(tor([0.335, 0.285, 0.215][i], 0.012, 0xc8d0e0, 0, y, 0, { rx: PI / 2, ts: 28 })));
      g.add(lathe([[0.13, 0], [0.12, 0.1], [0.14, 0.24], [0.12, 0.32], [0.05, 0.36]], ind, 0, 0.97, 0, { seg: 16 }));
      g.add(tor(0.07, 0.02, 0xf0ece0, 0, 1.3, 0, { rx: PI / 2, ts: 18 }));
      g.add(Y(0.035, 0.04, 0.12, C.wax, 0, 1.38, 0));
      g.add(S(0.095, C.wax, 0, 1.53, 0.01, { s: [0.92, 1.1, 1] }));
      [-1, 1].forEach((s) => {
        g.add(S(0.011, 0x3a5a7a, s * 0.035, 1.55, 0.09, { ink: false }));
        g.add(tor(0.018, 0.003, 0x8a6a3a, s * 0.035, 1.565, 0.088, { arc: PI, ts: 10 }));
        g.add(S(0.016, 0xe8b0a0, s * 0.05, 1.5, 0.08, { ink: false }));
      });
      g.add(tor(0.022, 0.004, 0xb05a5a, 0, 1.478, 0.088, { arc: PI, rz: PI, ts: 10 }));
      [[0, 1.63, -0.02, 0.07], [-0.07, 1.6, -0.04, 0.05], [0.07, 1.6, -0.04, 0.05], [0, 1.56, -0.09, 0.07], [-0.06, 1.52, -0.08, 0.05], [0.06, 1.52, -0.08, 0.05]].forEach(([x, y, z, r]) => g.add(S(r, C.blond, x, y, z)));
      [-1, 1].forEach((s) => [0.07, 0.1].forEach((dx) => g.add(Y(0.022, 0.016, 0.24, C.blond, s * dx, 1.36, -0.04, { rz: s * 0.1 }))));
      [-1, 1].forEach((s) => {
        g.add(Y(0.035, 0.03, 0.28, ind, s * 0.17, 1.15, 0.02, { rz: s * 0.25 }));
        g.add(Y(0.028, 0.022, 0.25, ind, s * 0.22, 0.92, 0.07, { rz: s * 0.1, rx: -0.4 }));
        g.add(S(0.03, C.wax, s * 0.23, 0.78, 0.13));
      });
      if (o.open) {
        const back = grp(); const by = 1.12, bz = -0.13;
        back.add(B(0.18, 0.26, 0.01, null, 0, by, bz, { mat: DARK, ink: false }));
        [[0, by, 0.05], [-0.05, by + 0.07, 0.03], [0.05, by - 0.06, 0.035]].forEach(([x, y, r]) => back.add(Y(r, r, 0.008, C.brass, x, y, bz - 0.006, { rx: PI / 2, seg: 14, t: 0.002 })));
        for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2; back.add(rod([0, by, bz - 0.01], [Math.cos(a) * 0.12, by + Math.sin(a) * 0.15, bz - 0.012], 0.002, C.brass)); }
        [-1, 1].forEach((s) => back.add(B(0.09, 0.26, 0.008, ind, s * 0.17, by, bz - 0.04, { ry: s * 1.1 })));
        g.add(back);
      }
      return g;
    },
  });

  R('dust-footprints', {
    name: '인형 방 바닥의 크고 납작한 발자국', room: '大階段の裏', kind: 'floor', size: [4.4, 0.002, 4.4],
    desc: '원작 一-二·八-二: 문~정면 창가 사이에 크고 납작한 발자국이 2회 왕복한 4줄, 문에서 지금 인형 위치까지 1줄, 사람 발자국은 없다. 범인이 인형 보폭대로 걷고 그 위를 인형이 밟으면 자기 발자국을 지울 수 있다 — 출발점이 창가였다고 보면 한 줄이 남는다. 이 소품의 원점은 방 (2.5, 2.2): 문(−1.3, +2.2), 창(0, −2.2), 인형(+1.9, +1.4). 고증 추정: 오크 마루에 얇게 앉은 먼지 위 자국.',
    build: () => {
      const tex = tmat('doll-trail',tx('doll-trail',896,896,(c,w,h)=>{
        // The south door, north window and doll are (-1.1,2.2), (.1,-2.2)
        // and (2.1,1.2) relative to this floor leaf. Keep the tread count
        // measurable. Do not stamp numbers, arrows or a dial answer.
        const scale=w/4.4;
        c.translate(w/2,h/2); c.scale(scale,scale);
        const sole=new Path2D('M -.084 -.139 Q 0 -.167 .084 -.139 L .08 .119 Q 0 .137 -.08 .119 Z');
        const edge=new Path2D('M -.062 -.115 Q 0 -.131 .062 -.115 M -.058 .098 Q 0 .11 .058 .098');
        let seed=1913;
        const grit=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
        function tread(x,z,heading){
          c.save(); c.translate(x,z); c.rotate(heading);
          c.lineJoin='round'; c.lineWidth=.024;
          c.strokeStyle='rgba(224,195,146,.46)'; c.stroke(sole);
          c.fillStyle='rgba(51,33,22,.87)'; c.fill(sole);
          c.lineWidth=.009;c.strokeStyle='rgba(220,182,134,.52)';c.stroke(edge);
          for(let k=0;k<58;k++){
            c.fillStyle=k%2?'rgba(250,225,177,.18)':'rgba(71,47,26,.4)';
            c.fillRect((grit()-.5)*.218,(grit()-.5)*.324,.004+grit()*.019,.005+grit()*.021);
          }
          c.fillStyle='rgba(195,160,111,.65)';
          for(const s of [-1,1]) {
            c.beginPath(); c.arc(s*.044,.072,.008,0,Math.PI*2); c.fill();
          }
          c.restore();
        }
        const stride=.5, dx=-1.2/4, dz=Math.sqrt(1-dx*dx), angle=Math.atan2(dx,-dz);
        for(let row=0;row<4;row++){
          const back=row%2;
          for(let j=1;j<=8;j++){
            const step=(back?8-j:j)*stride;
            const side=(row-1.5)*.374 + (j%2===back ? .06 : -.06);
            tread(.10+dx*step+dz*side,-1.815+dz*step-dx*side,angle+back*Math.PI);
          }
        }
        for(const x of [-.12,.12])tread(x-.496,-1.976,angle);
        const heading=Math.atan2(3,.91);
        for(let j=0;j<6;j++)tread(-.51+.478*j,1.976-.145*j+(j%2 ? .046 : -.046),heading);
      }),{transparent:true,depthWrite:false,alphaTest:.04,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
      return grp(flat(4.4,4.4,tex,0,.002,0));
    },
  });

  R('double-wall-strings', {
    name: '이중벽 공동의 판벽(양금의 잘린 현)', room: '大階段の裏', kind: 'wall', size: [2.02, 1.04, 0.05],
    desc: '원작 六-二: "Behind stairs"는 인형 방과 빈방 사이의 벽. 숨은 문은 없고, 두 벽 사이 공동에 펠리페 2세가 하사한 梯状琴(クラヴィ・チェムバロ)의 잘린 현이 남아 사람·인형이 벽가를 걸으면 "リリンリリン" 떨린다. 손도끼로 판벽을 부수자 현들이 "狂った鳥のような" 소리를 내고, 홀바인 『死の舞踏』 한 권이 나왔다. 고증 추정: 높이 1.0m 오크 판벽 한 구간(2.0m). 상태: o.broken 이면 가운데 판이 부서져 공동 속 현과 梯状琴 틀 조각, 바닥의 책이 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 2.0, H = 1.0;
      g.add(B(W, 0.08, 0.05, C.oakD, 0, H - 0.04 + 0.04, 0.025, { t: 0.004 }));
      g.add(B(W, 0.1, 0.04, C.oakD, 0, 0.05, 0.02, { t: 0.004 }));
      [-1, 0, 1].forEach((i) => {
        const px = i * 0.66;
        if (o.broken && i === 0) {
          g.add(plane(0.6, 0.8, DARK, px, 0.5, 0.004));
          g.add(B(0.6, 0.04, 0.012, 0x7a6a4a, px, 0.18, 0.01, { t: 0.002 }));
          for (let k = 0; k < 16; k++) g.add(rod([px - 0.28 + k * 0.035, 0.2, 0.012], [px - 0.2 + k * 0.03, 0.88 - (k % 4) * 0.12, 0.012], 0.0009, k % 3 ? C.brass : C.silver, { seg: 4 }));
          [[-0.25, 0.75, 0.6], [0.24, 0.3, -0.8], [0.0, 0.86, 0.3]].forEach(([dx, y, rz]) => g.add(B(0.18, 0.06, 0.02, C.oak, px + dx, y, 0.02, { rz, t: 0.003 })));
          g.add(B(0.4, 0.03, 0.26, C.oak, px + 0.15, 0.015, 0.3, { ry: 0.5, t: 0.003 }));
          g.add(B(0.19, 0.035, 0.14, 0x6a4a2a, px - 0.1, 0.0175, 0.12, { t: 0.002 }));
        } else {
          g.add(B(0.62, 0.82, 0.03, C.oak, px, 0.5, 0.015, { t: 0.003 }));
          g.add(B(0.48, 0.66, 0.012, C.oakL, px, 0.5, 0.034, { ink: false }));
        }
        g.add(B(0.05, H, 0.05, C.oakD, px + 0.335, H / 2, 0.025, { t: 0.003 }));
      });
      g.add(B(0.05, H, 0.05, C.oakD, -W / 2 + 0.025, H / 2, 0.025, { t: 0.003 }));
      return g;
    },
  });

  R('dance-of-death', {
    name: '홀바인 『죽음의 무도』 1538년 리옹 초판(디그스비 자필 여백)', room: '大階段の裏', kind: 'hand', size: [0.28, 0.02, 0.2],
    desc: '원작 六-二·七-二: 이중벽 공동에서 나온 茶色 송아지 가죽 장정의 홀바인 『死の舞踏』 1538년 리옹 초판(잔 드 투제르 부인 헌정문, 리첸부르거 1530년 바젤 목판 증명문). 왼쪽은 大身槍을 휘두른 해골이 기사를 꿰는 그림, 오른쪽은 해골 무리의 승리 난무 — 그 위 여백에 디그스비 자필 영문 "Quean locked in Kains. Jew yawning in knot. Knell karagoz! Jainists underlie below inferno." 머리글자 qlikjyikkk|jubi 를 창세기 패러디 열쇠로 풀면 crestless stone(설계서 방 11). 아래 여백의 창세기 패러디는 원작이 일본어로만 전하므로 그 문구로 적었다. 목판화는 막대 인물로 추상화했다. 상태: o.open === false 면 덮인 책.',
    build: (o = {}) => {
      const g = grp(); const cw = 0.14, ch = 0.2;
      if (o.open === false) {
        g.add(B(cw, 0.032, ch, 0x6a4028, 0, 0.016, 0, { t: 0.003 }));
        g.add(B(cw - 0.006, 0.026, ch - 0.008, C.paperY, 0.003, 0.016, 0, { ink: false }));
        return g;
      }
      const pages = tmat('dod-pages', tx('dod-pages', 512, 360, (x, w, h) => {
        paperBg(x, w / 2, h, '#e4d8b8', 41, 3); x.save(); x.translate(w / 2, 0); paperBg(x, w / 2, h, '#e4d8b8', 43, 3); x.restore();
        [[0.07, 'L'], [0.57, 'R']].forEach(([px, side]) => {
          const bx = w * px, by = h * 0.22, bw = w * 0.36, bh = h * 0.46;
          x.strokeStyle = '#1a1410'; x.lineWidth = 3; x.strokeRect(bx, by, bw, bh);
          x.lineWidth = 2;
          const skel = (cx, cy, s) => { x.beginPath(); x.arc(cx, cy, 6 * s, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx, cy + 6 * s); x.lineTo(cx, cy + 34 * s); x.moveTo(cx - 12 * s, cy + 14 * s); x.lineTo(cx + 12 * s, cy + 14 * s); x.moveTo(cx, cy + 34 * s); x.lineTo(cx - 9 * s, cy + 52 * s); x.moveTo(cx, cy + 34 * s); x.lineTo(cx + 9 * s, cy + 52 * s); x.stroke(); for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(cx - 6 * s, cy + (18 + k * 5) * s); x.lineTo(cx + 6 * s, cy + (18 + k * 5) * s); x.stroke(); } };
          if (side === 'L') { skel(bx + bw * 0.3, by + 30, 1.2); x.beginPath(); x.moveTo(bx + bw * 0.1, by + 40); x.lineTo(bx + bw * 0.85, by + 80); x.stroke(); x.fillStyle = '#3a3026'; x.fillRect(bx + bw * 0.62, by + 60, 30, 60); }
          else for (let k = 0; k < 4; k++) { skel(bx + bw * (0.16 + k * 0.22), by + 34 + (k % 2) * 10, 0.9); x.beginPath(); x.moveTo(bx + bw * (0.16 + k * 0.22) + 10, by + 46); x.lineTo(bx + bw * (0.16 + k * 0.22) + 26, by + 34); x.stroke(); }
        });
        x.fillStyle = 'rgba(40,30,60,.85)'; x.font = 'italic 15px "Brush Script MT","Segoe Script",cursive'; x.textAlign = 'left'; x.textBaseline = 'middle';
        x.fillText('Quean locked in Kains. Jew yawning in knot.', w * 0.04, h * 0.1);
        x.fillText('Knell karagoz! Jainists underlie below inferno.', w * 0.53, h * 0.1);
        x.font = `11px ${FJ}`; x.fillStyle = 'rgba(40,30,60,.7)';
        ['여호와는 남녀 한 몸이었으니', '쌍둥이를 낳으셨다', '하와가 잉태하여 딸을 낳다'].forEach((s, i) => x.fillText(s, w * 0.05, h * (0.78 + i * 0.06)));
        ['배꼽 위는 해를 따라 뒤에 그림자를 지으나,', '배꼽 아래는 해를 거슬러 앞에 그림자를 떨궜다'].forEach((s, i) => x.fillText(s, w * 0.54, h * (0.8 + i * 0.07)));
        x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(w / 2 - 2, 0, 4, h);
      }));
      [-1, 1].forEach((s) => g.add(B(cw, 0.006, ch, 0x6a4028, s * cw / 2, 0.003, 0, { t: 0.002 })));
      [-1, 1].forEach((s) => g.add(B(cw - 0.01, 0.014, ch - 0.012, C.paperY, s * (cw / 2 - 0.004), 0.013, 0, { ink: false })));
      g.add(flat(cw * 2 - 0.02, ch - 0.014, pages, 0, 0.0205, 0));
      g.add(Y(0.012, 0.012, ch, 0x5a3420, 0, 0.012, 0, { rx: PI / 2, seg: 8 }));
      return g;
    },
  });

  // =====================================================================
  // 방 5. 具足 拱廊과 円廊
  // =====================================================================
  const odoshi = (k, base, lace) => tmat('odoshi-' + k, tx('odoshi-' + k, 64, 64, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) { x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, r * 8 + 6, w, 2); }
    x.strokeStyle = lace; x.lineWidth = 2; for (let c = 0; c < w; c += 6) { x.beginPath(); x.moveTo(c, 0); x.lineTo(c, h); x.stroke(); }
  }));
  const ARMOR = {
    moegi: { lace: '#8a9a3a', plate: C.kuro, cloth: 0x3a4a2a },
    hi: { lace: '#a8322a', plate: C.kuro, cloth: 0x5a2020 },
    nameshi: { lace: '#7a5a38', plate: 0x6a4a2a, cloth: 0x4a3a28 },
  };
  // 투구: kind = 'kuwagata5'(鍬形五枚立) / 'shishigami'(獅子噛台星前立脇細鍬) / 'kuroge'(黒毛三枚鹿角立)
  function kabuto(kind, laceTex) {
    const g = grp();
    g.add(M(new THREE.SphereGeometry(0.13, 18, 10, 0, PI * 2, 0, PI / 2), C.kuro, 0, 0.05, 0, { edges: false }));
    for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2; g.add(rod([Math.cos(a) * 0.13, 0.05, Math.sin(a) * 0.13], [Math.cos(a) * 0.02, 0.175, Math.sin(a) * 0.02], 0.004, C.gilt, { seg: 4 })); }
    g.add(Y(0.025, 0.03, 0.02, C.gilt, 0, 0.185, 0));
    [0, 1, 2].forEach((i) => g.add(M(new THREE.CylinderGeometry(0.14 + i * 0.025, 0.16 + i * 0.03, 0.05, 18, 1, true), laceTex, 0, 0.03 - i * 0.045, -0.01, { ink: false })));
    [-1, 1].forEach((s) => g.add(B(0.06, 0.05, 0.015, C.kuro, s * 0.15, 0.07, 0.08, { ry: s * 0.6, t: 0.003 })));
    if (kind === 'kuwagata5') {
      [-2, -1, 0, 1, 2].forEach((i) => { const p = ext(shape([[-0.012, 0], [0.012, 0], [0.02, 0.18], [0, 0.22], [-0.02, 0.18]]), 0.004, C.gilt, i * 0.035, 0.18, 0.12, { rz: -i * 0.18, t: 0.002 }); g.add(p); });
    } else if (kind === 'shishigami') {
      g.add(S(0.04, C.gilt, 0, 0.1, 0.13, { s: [1.1, 0.9, 0.6] }));
      g.add(M(new THREE.OctahedronGeometry(0.03), C.gilt, 0, 0.17, 0.13, { ink: false }));
      [-1, 1].forEach((s) => g.add(rod([s * 0.04, 0.1, 0.12], [s * 0.12, 0.3, 0.1], 0.005, C.gilt)));
    } else {
      g.add(S(0.12, 0x101010, 0, 0.09, -0.01, { s: [1.05, 0.75, 1.05] }));
      [-1, 0, 1].forEach((i) => { const bx = i * 0.07; g.add(rod([bx, 0.15, 0.06], [bx * 1.6, 0.36, 0.08], 0.006, 0x8a7a5a)); g.add(rod([bx * 1.3, 0.26, 0.07], [bx * 1.3 + (i || 1) * 0.05, 0.32, 0.08], 0.005, 0x8a7a5a)); });
    }
    return g;
  }
  // 和式 具足 한 벌(바닥 y=0이 신발 밑, 높이 약 1.72). seated 면 다리 없이 鎧櫃 위에 앉힌 형태.
  function jpArmor(kind, kab, seated) {
    const a = ARMOR[kind] || ARMOR.moegi; const g = grp(); const lace = odoshi(kind, '#1a1714', a.lace);
    const y0 = seated ? -0.62 : 0;
    if (!seated) {
      [-1, 1].forEach((s) => {
        g.add(B(0.09, 0.07, 0.22, 0x3a2418, s * 0.09, 0.035, 0.03, { t: 0.003 }));
        g.add(Y(0.055, 0.05, 0.32, C.kuro, s * 0.09, 0.24, 0));
        g.add(B(0.12, 0.3, 0.02, null, s * 0.1, 0.57, 0.1, { mat: lace }));
      });
    }
    [[0, 0.16, 0], [0, -0.16, PI], [0.17, 0, PI / 2], [-0.17, 0, PI / 2]].forEach(([x, z, ry]) => g.add(B(0.22, 0.3, 0.02, null, x, y0 + 0.8, z, { mat: lace, ry })));
    g.add(B(0.36, 0.42, 0.3, null, 0, y0 + 1.15, 0, { mat: lace }));
    g.add(B(0.37, 0.06, 0.31, a.plate, 0, y0 + 1.38, 0, { t: 0.003 }));
    [-1, 1].forEach((s) => {
      g.add(B(0.03, 0.32, 0.24, null, s * 0.25, y0 + 1.22, 0, { mat: lace, rz: -s * 0.18 }));
      g.add(Y(0.04, 0.035, 0.42, a.cloth, s * 0.22, y0 + 1.0, 0.03, { rz: s * 0.12 }));
      g.add(B(0.05, 0.06, 0.06, 0x2a2018, s * 0.25, y0 + 0.78, 0.05, { t: 0.003 }));
    });
    g.add(tor(0.07, 0.025, a.plate, 0, y0 + 1.43, 0, { rx: PI / 2, ts: 14 }));
    g.add(B(0.12, 0.1, 0.06, C.kuro, 0, y0 + 1.5, 0.08, { t: 0.003 }));
    g.add(cone(0.02, 0.04, C.kuro, 0, y0 + 1.51, 0.12, { rx: PI / 2, seg: 6 }));
    const kb = kabuto(kab, lace); kb.position.set(0, y0 + 1.53, 0); g.add(kb);
    return g;
  }

  R('hanging-armor', {
    name: '매단 갑옷(천장에서 삼끈으로 매단 일본식 갑옷)', room: '具足拱廊', kind: 'floor', size: [0.66, 2.8, 0.81],
    desc: '원작 一-一·二-三·四-二·fig07: 拱廊 한쪽 벽 열의 吊具足. 한가운데 것이 萌黄匂 갑옷 + 鍬形五枚立 투구, 毘沙門篠 籠手, 小袴, 脛当, 鞠沓, 咽輪, 흑칠 面当, 등에 軍配 日月 가운데 "南無日輪摩利支天"이라 쓴 母衣(鯨筋 幌骨)와 龍虎 旗差物. 의식을 잃은 사람의 중심이 幌骨 쪽으로 옮겨 갑옷이 돌고, 소매판이 옆 갑옷을 밀어 하나 걸러 같은 방향으로 도미노처럼 돌았다. 투구의 忍緒(턱끈)만 작법에서 벗어났다. 갑옷 속은 비어 있다(설계서 0절). 고증 추정: 갑옷 높이 1.72m, 綿貫에서 천장 고리까지 삼끈 2줄. 매다는 높이 = 바닥 위 0.35m. 상태: o.kind = "moegi"(기본) / "hi" / "nameshi", o.kabuto 로 투구를 바꾼다, o.turn(라디안)만큼 몸통이 돈다.',
    build: (o = {}) => {
      const g = grp(); const kind = o.kind || 'moegi';
      const kab = o.kabuto || (kind === 'moegi' ? 'kuwagata5' : kind === 'nameshi' ? 'shishigami' : 'kuroge');
      const body = jpArmor(kind, kab, false);
      if (kind === 'moegi') {
        const horoT = tmat('horo', tx('horo', 128, 160, (x, w, h) => {
          x.fillStyle = '#d8ccb0'; x.fillRect(0, 0, w, h); x.fillStyle = '#a8322a'; x.beginPath(); x.arc(w * 0.35, 30, 14, 0, 7); x.fill(); x.fillStyle = '#c8b060'; x.beginPath(); x.arc(w * 0.65, 30, 12, 0, 7); x.fill(); x.fillStyle = '#d8ccb0'; x.beginPath(); x.arc(w * 0.69, 27, 10, 0, 7); x.fill();
          vtext(x, ['나무일륜마리지천'], w / 2, 58, 12, '#1a1a1a');
        }));
        const horo = S(0.26, null, 0, 1.05, -0.3, { mat: horoT, s: [1.2, 1.4, 0.8] });
        body.add(horo);
        [0, 1].forEach((i) => body.add(tor(0.24, 0.006, 0x8a7a5a, 0, 1.05, -0.3, { ry: i * PI / 2, arc: PI, rz: PI / 2, s: [1, 1.4, 0.8] })));
        body.add(Y(0.008, 0.008, 1.0, C.oakD, 0.12, 1.55, -0.5, { seg: 6 }));
        const flagT = tmat('ryuko', tx('ryuko', 48, 160, (x, w, h) => { x.fillStyle = '#e8e0c8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a3a5a'; x.lineWidth = 3; x.beginPath(); for (let t = 0; t < 1; t += 0.05) x.lineTo(w / 2 + Math.sin(t * 12) * 12, 10 + t * 70); x.stroke(); x.fillStyle = '#a8742a'; x.beginPath(); x.ellipse(w / 2, 120, 14, 24, 0, 0, 7); x.fill(); }), { side: THREE.DoubleSide });
        body.add(plane(0.2, 0.62, flagT, 0.23, 1.7, -0.5, { ry: PI / 2 }));
        body.add(rod([-0.03, 1.47, 0.1], [0.04, 1.43, 0.11], 0.004, 0xd8ccb0));
        body.add(S(0.012, 0xd8ccb0, 0.045, 1.43, 0.11, { ink: false }));
      }
      body.rotation.y = o.turn || 0; g.add(body);
      [-1, 1].forEach((s) => g.add(rod([s * 0.13, 1.38, 0], [s * 0.1, 2.8, 0], 0.006, C.hemp)));
      return g;
    },
  });

  R('seated-armor', {
    name: '앉힌 갑옷(갑옷 궤 위에 앉힌 일본식 갑옷)', room: '具足拱廊', kind: 'floor', size: [0.64, 1.76, 0.52],
    desc: '원작 一-一·四-一: 拱廊 맞은편 벽 열은 鎧櫃 위에 앉힌 据具足. 円廊 문에서 가장 가까운 緋縅錣 갑옷 위에 黒毛三枚鹿角立 투구(사나운 것)가 얹혀 있고, 맞은편 吊具足 둘째(鞣革胴)에는 獅子噛台星前立脇細鍬 투구가 — 서로 바뀌었다(집사: 어제 저녁까지 정상). 고증 추정: 흑칠 鎧櫃 0.6×0.5×0.45m(금 문장), 위에 胴·草摺·袖·투구·面当. 상태: o.kind = "hi"(기본) / "moegi" / "nameshi", o.kabuto = "kuroge"(기본, 바뀐 상태) / "kuwagata5" / "shishigami".',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.6, 0.45, 0.5, C.kuro, 0, 0.225, 0, { t: 0.004 }));
      g.add(B(0.62, 0.05, 0.52, C.kuro, 0, 0.47, 0, { t: 0.003 }));
      const kamon = tmat('kamon', tx('kamon', 64, 64, (x, w, h) => { x.fillStyle = '#141210'; x.fillRect(0, 0, w, h); drawCrest(x, w / 2, h / 2, 26, '#b8923e'); }));
      g.add(plane(0.16, 0.16, kamon, 0, 0.25, 0.251));
      [-1, 1].forEach((s) => g.add(tor(0.04, 0.008, C.gilt, s * 0.31, 0.3, 0, { ry: PI / 2, ts: 12 })));
      const a = jpArmor(o.kind || 'hi', o.kabuto || 'kuroge', true); a.position.y = 0.49; g.add(a);
      return g;
    },
  });

  R('swapped-kabuto', {
    name: '서로 바뀐 투구 둘(검은 털 사슴뿔 셋 / 사자 머리 별 앞장식)', room: '具足拱廊', kind: 'hand', size: [0.83, 0.5, 0.44],
    desc: '원작 一-一·四-一: 투구 교체의 진짜 목적 — 六弁形 壁燈의 기포가 모은 빛이 獅子噛台星前立의 前立星에 맞아, 그 반사를 받는 5피트 4인치 눈높이에서 複視가 일어나 円廊 건너 「処女受胎」의 성모와 「カルバリ山の翌朝」의 십자가가 겹친다("聖母磔刑" 환영). 별이 달린 투구를 다른 자리로 옮겨 반사를 막았다. 고증 추정: 두 투구를 받침 위에 나란히(비교용).',
    build: () => {
      const g = grp();
      [[-0.2, 'kuroge', 'hi'], [0.2, 'shishigami', 'nameshi']].forEach(([x, k, c]) => {
        g.add(Y(0.06, 0.08, 0.04, C.oakD, x, 0.02, 0));
        const kb = kabuto(k, odoshi(c, '#1a1714', ARMOR[c].lace)); kb.position.set(x, 0.14, 0); g.add(kb);
      });
      return g;
    },
  });

  R('six-petal-sconce', {
    name: '여섯 잎 벽등(평평한 잎과 볼록한 잎, 기포 하나)', room: '具足拱廊', kind: 'wall', size: [0.24, 0.39, 0.33],
    desc: '원작 一-一·四-一: 拱廊 입구 좌우의 六弁形 壁燈 — 바깥면이 무광 유리, 평면 弁과 볼록 弁이 번갈아 있고, 緋縅錣 쪽 등의 평면 弁 하나에 기포. コクチウス 검안경 원리처럼 천장 샹들리에 빛이 볼록 弁에 모여 기포를 지나 맞은편 투구의 前立星을 비춘다. 고증 추정: 놋쇠 틀 육각등(지름 0.24m), 25W 전구, 높이 2.0m. 상태: o.lit === false 면 꺼진다, o.bubble === false 면 기포 없는 쪽 등, o.beam 이면 기포에서 나가는 가는 빛줄기(拱廊 서쪽 둘째 갑옷 쪽).',
    build: (o = {}) => {
      const g = grp(); const y = 2.0, z = 0.2;
      g.add(B(0.1, 0.16, 0.02, C.brassD, 0, y, 0.01, { t: 0.003 }));
      g.add(rod([0, y, 0.02], [0, y + 0.02, z - 0.06], 0.01, C.brass));
      g.add(M(new THREE.CylinderGeometry(0.12, 0.12, 0.26, 6, 1, true), FROST, 0, y, z, { ink: false }));
      for (let k = 0; k < 3; k++) { const a = (k / 3) * PI * 2 + PI / 6; g.add(S(0.06, null, Math.cos(a) * 0.105, y, z + Math.sin(a) * 0.105, { mat: FROST, s: [0.45, 1.8, 0.45], ink: false })); }
      g.add(Y(0.13, 0.13, 0.025, C.brass, 0, y + 0.14, z, { seg: 6 }));
      g.add(Y(0.13, 0.08, 0.03, C.brass, 0, y - 0.145, z, { seg: 6 }));
      g.add(cone(0.035, 0.08, C.brassD, 0, y - 0.2, z, { rx: PI, seg: 6 }));
      if (o.lit !== false) g.add(T.glow(C.bulb, 0.07, 0.12, 0.07, 0, y, z));
      if (o.bubble !== false) {
        g.add(S(0.007, 0xffffff, -0.06, y + 0.03, z + 0.1, { ink: false }));
        if (o.beam) g.add(rod([-0.06, y + 0.03, z + 0.1], [-3.0, y - 0.25, z + 3.3], 0.01, null, { mat: MIST, ink: false }));
      }
      return g;
    },
  });

  R('rotunda-double-door', {
    name: '갑옷 회랑의 원형 회랑 쪽 양여닫이 문', room: '具足拱廊', kind: 'wall', size: [1.9, 2.75, 0.15],
    desc: '원작 二-一·二-三: 拱廊 입구는 大階段室 둥근 천장 아래 円廊으로 열린 문 두 짝. 1/28 아침엔 왼쪽 한 짝만 열려 있었고, 1시 조금 넘어 吊具足의 연쇄 회전으로 마지막 소매판이 손잡이를 쳐서 닫혔다 → 이 구획이 無響室처럼 되어 카리용이 테라스 쪽에서 맑게 들렸다. 고증 추정: 각 0.8×2.6m 오크, 3단 판, 무쇠 고리 손잡이. 상태: o.open = "none"(기본) / "left" / "both".',
    build: (o = {}) => {
      const g = grp(); const W = 1.6, H = 2.6;
      [-1, 1].forEach((s) => g.add(B(0.15, H + 0.15, 0.15, C.oakD, s * (W / 2 + 0.075), (H + 0.15) / 2, 0.075, { t: 0.004 })));
      g.add(B(W + 0.3, 0.15, 0.15, C.oakD, 0, H + 0.075, 0.075, { t: 0.004 }));
      [-1, 1].forEach((s) => {
        const leaf = grp(); const lw = W / 2;
        leaf.add(B(lw - 0.01, H - 0.01, 0.05, C.oak, -s * lw / 2, H / 2, 0, { t: 0.003 }));
        [0.45, 1.25, 2.05].forEach((y) => leaf.add(B(lw - 0.16, 0.6, 0.012, C.oakL, -s * lw / 2, y, 0.028, { ink: false })));
        leaf.add(tor(0.05, 0.008, C.iron, -s * (lw - 0.1), 1.1, 0.04, { ts: 12 }));
        const open = o.open === 'both' || (o.open === 'left' && s < 0);
        leaf.position.set(s * W / 2, 0, 0.06); leaf.rotation.y = s * (open ? -1.3 : 0); g.add(leaf);
      });
      return g;
    },
  });

  R('rotunda-fresco', {
    name: '원형 회랑 맞은편 벽 프레스코(‘처녀 수태’ / ‘갈보리 산의 이튿날 아침’)', room: '具足拱廊', kind: 'wall', size: [2.5, 1.9, 0.02],
    desc: '원작 一-二·四-一: 拱廊 입구에서 円廊 맞은편 벽에 보이는 프레스코 2점. 오른쪽 "処女受胎" — 빈혈기 있는 성모가 왼쪽 끝, 오른쪽에 구약 성인들이 손바닥으로 두 눈을 가리고 그 사이 여호와가 성모를 응시. 왼쪽 "カルバリ山の翌朝" — 오른쪽 끝에 십자가의 예수, 사도들이 조심조심 다가간다. 複視로 성모(오른쪽 그림 왼쪽 끝)와 십자가(왼쪽 그림 오른쪽 끝)가 겹친다. 고증 추정: 2.4×1.8m 회벽 프레스코, 바랜 색, 중심 높이 2.2m. 상태: o.subject = "annunciation"(기본) / "calvary".',
    build: (o = {}) => {
      const sub = o.subject === 'calvary' ? 'calvary' : 'annunciation';
      const tex = tmat('fresco-' + sub, tx('fresco-' + sub, 320, 240, (x, w, h) => {
        x.fillStyle = '#c8b898'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,140,160,.35)'; x.fillRect(0, 0, w, h * 0.55);
        const r = rnd(sub === 'calvary' ? 61 : 67); for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,250,235,.2)'; x.fillRect(r() * w, r() * h, 20, 6); }
        const fig = (cx, cy, hh, col, head = '#d8b898') => { x.fillStyle = col; x.beginPath(); x.moveTo(cx - hh * 0.18, cy); x.lineTo(cx + hh * 0.18, cy); x.lineTo(cx + hh * 0.08, cy - hh * 0.75); x.lineTo(cx - hh * 0.08, cy - hh * 0.75); x.fill(); x.fillStyle = head; x.beginPath(); x.arc(cx, cy - hh * 0.85, hh * 0.1, 0, 7); x.fill(); };
        if (sub === 'annunciation') {
          fig(w * 0.1, h * 0.9, h * 0.6, '#3a5a8a', '#e0c8b0');
          x.strokeStyle = '#c8a040'; x.lineWidth = 2; x.beginPath(); x.arc(w * 0.1, h * 0.9 - h * 0.51, 14, 0, 7); x.stroke();
          x.fillStyle = 'rgba(240,240,230,.8)'; x.beginPath(); x.ellipse(w * 0.48, h * 0.22, 60, 26, 0, 0, 7); x.fill(); fig(w * 0.48, h * 0.4, h * 0.3, '#8a6a4a');
          for (let i = 0; i < 4; i++) { fig(w * (0.66 + i * 0.09), h * 0.9, h * 0.52, ['#6a4a3a', '#4a5a3a', '#7a3a2a', '#5a4a6a'][i]); x.fillStyle = '#d8b898'; x.fillRect(w * (0.66 + i * 0.09) - 8, h * 0.9 - h * 0.46, 16, 6); }
        } else {
          x.fillStyle = '#5a4a3a'; x.fillRect(w * 0.86, h * 0.12, 7, h * 0.8); x.fillRect(w * 0.8, h * 0.24, w * 0.13, 6);
          x.fillStyle = '#d8c8b0'; x.fillRect(w * 0.86 - 1, h * 0.27, 9, h * 0.3);
          for (let i = 0; i < 5; i++) fig(w * (0.1 + i * 0.13), h * 0.92, h * (0.46 + (i % 2) * 0.05), ['#5a4a3a', '#3a4a5a', '#6a3a2a', '#4a4a3a', '#5a3a4a'][i]);
          x.fillStyle = '#6a5a42'; x.beginPath(); x.moveTo(0, h); x.lineTo(w * 0.7, h * 0.86); x.lineTo(w, h * 0.92); x.lineTo(w, h); x.fill();
        }
      }));
      const g = grp(B(2.5, 1.9, 0.02, 0x9a8a6a, 0, 2.2, 0.01, { t: 0.003 }));
      g.add(plane(2.4, 1.8, tex, 0, 2.2, 0.0205));
      return g;
    },
  });

  R('arcade-column-bay', {
    name: '갑옷 회랑 열주 한 칸(기둥 둘과 가로 아치)', room: '具足拱廊', kind: 'floor', size: [3.02, 4.6, 0.4],
    desc: '원작 一-一: 짧은 列柱 회랑(拱廊) — 列柱 뒤에 和式 具足 열. 고증 추정: 통로 양쪽 벽에서 1.2m 안쪽의 돌기둥 한 쌍(높이 2.6m, 지름 0.26m)과 그 위 반원 가로 아치(반지름 1.3m), 3.5m 간격. 천장 4.5m.',
    build: () => {
      const g = grp();
      [-1, 1].forEach((s) => {
        const px = s * 1.3;
        g.add(B(0.36, 0.2, 0.36, C.granite, px, 0.1, 0, { t: 0.005 }));
        g.add(lathe([[0.16, 0], [0.16, 0.05], [0.13, 0.1], [0.13, 0.12]], C.granite, px, 0.2, 0, { seg: 16 }));
        g.add(Y(0.13, 0.13, 2.6, C.granite, px, 0.32 + 1.3, 0, { seg: 16 }));
        g.add(lathe([[0.13, 0], [0.18, 0.12], [0.2, 0.16]], C.granite, px, 2.92, 0, { seg: 16 }));
        g.add(B(0.42, 0.08, 0.4, C.granite, px, 3.12, 0, { t: 0.004 }));
      });
      g.add(M(new THREE.TorusGeometry(1.3, 0.14, 8, 28, PI), C.granite, 0, 3.16, 0, { edges: false }));
      return g;
    },
  });

  R('niche-lamp', {
    name: '직사각형 벽감형 벽등(2층 복도)', room: '具足拱廊', kind: 'wall', size: [0.34, 0.64, 0.08],
    desc: '원작 一-一·五-一: 한 구획마다 区劃扉가 있어 터널처럼 어두운 2층 복도는 낮에도 龕 전등이 켜진다. 벽은 테라코타 朱線뿐. 法水의 오답 노선에서는 이 長方形 壁灯을 끄면 비틀거리는 눈에 잔상이 겹겹이 남아 "어둠 속 자작나무 숲"이 된다. 고증 추정: 0.34×0.64m 테라코타 틀, 젖빛 유리, 높이 1.7m. 상태: o.lit === false 면 꺼진다.',
    build: (o = {}) => {
      const g = grp(); const y = 1.7;
      g.add(B(0.34, 0.64, 0.05, C.terra, 0, y, 0.025, { t: 0.004 }));
      g.add(B(0.26, 0.52, 0.01, null, 0, y, 0.05, { mat: DARK, ink: false }));
      g.add(plane(0.25, 0.5, o.lit === false ? FROST : new THREE.MeshBasicMaterial({ color: 0xf0d8a0 }), 0, y, 0.07));
      g.add(B(0.3, 0.03, 0.08, C.terra, 0, y - 0.3, 0.04, { t: 0.003 }));
      return g;
    },
  });

  // =====================================================================
  // 방 6. 鐘鳴器室(종루)
  // =====================================================================
  R('tower-stair', {
    name: '원형 회랑에서 종루로 오르는 두 번 꺾인 계단', room: '鐘鳴器室', kind: 'floor', size: [2.4, 5.72, 4.1],
    desc: '원작 二-三·三-一: 円廊을 돌아 礼拝堂 円蓋에 접한 鐘楼 계단 아래 — "두 번 꺾인 계단"을 다 오르면 거의 반원형의 鍵形 복도. 고증 추정: 2층 바닥에서 +4.8m, 13단씩 두 판(챌판 0.185, 디딤판 0.25, 폭 1.1m) + 북쪽 층계참으로 U자로 꺾는 석조 계단, 가운데 틈에 무쇠 난간. 앞면(+z)이 첫 단, 서쪽 판으로 올라 동쪽 판으로 내려다보며 다 오른다.',
    build: () => {
      const g = grp(); const n = 13, rise = 0.185, run = 0.25, W = 1.1;
      const posts = [];
      for (let i = 0; i < n; i++) {
        const top = (i + 1) * rise, z = 1.9 - run / 2 - i * run;
        g.add(B(W, top, run, C.granite, -0.65, top / 2, z, { t: 0.004 }));
        if (i % 4 === 0) posts.push([-0.08, top, z]);
      }
      g.add(B(2.4, n * rise, 0.85, C.granite, 0, n * rise / 2, -1.775, { t: 0.005 }));
      for (let i = 0; i < n; i++) {
        const top = n * rise + (i + 1) * rise, z = -1.35 + run / 2 + i * run;
        g.add(B(W, top, run, C.granite, 0.65, top / 2, z, { t: 0.004 }));
        if (i % 4 === 0 || i === n - 1) posts.push([0.08, top, z]);
      }
      posts.forEach((p) => g.add(Y(0.012, 0.012, 0.9, C.iron, p[0], p[1] + 0.45, p[2], { seg: 6, t: 0.003 })));
      for (let i = 1; i < posts.length; i++) if (Math.sign(posts[i][0]) === Math.sign(posts[i - 1][0])) g.add(rod([posts[i - 1][0], posts[i - 1][1] + 0.9, posts[i - 1][2]], [posts[i][0], posts[i][1] + 0.9, posts[i][2]], 0.015, C.iron));
      return g;
    },
  });

  R('tower-center-door', {
    name: 'ㄱ자 복도 가운데의 큰 문(‘Sylphus Verschwinden’)', room: '鐘鳴器室', kind: 'wall', size: [1.8, 3.22, 0.1],
    desc: '원작 二-三·三-一·七-二·八-三: 반원형 鍵形 복도 가운데·좌우 문 3개 중 가운데 문은 위치가 부자연스럽고 나중에 벽을 잘라 만든 흔적, 혼자 높이가 3m 가까이 된다. 卵色 도료 위 높은 곳에 네모난 흰 종이 "Sylphus Verschwinden". 범인은 이 문을 竜舌蘭 섬유로 서서히 닫아, 둘레 오목 타원 벽이 카리용 굉음을 건반 앞 연주자의 오른쪽 귀에 모으게 했다(인공 迷路震蕩). 고증 추정: 문짝 1.5×3.1m, 거칠게 잘린 회반죽 가장자리. 상태: o.open(0~1), o.note === false 면 종이가 없다, o.fiber 면 문 끝과 문틀을 잇는 竜舌蘭 섬유 줄.',
    build: (o = {}) => {
      const g = grp(); const W = 1.5, H = 3.1, egg = 0xe8dcb0;
      [-1, 1].forEach((s) => g.add(B(0.15, H + 0.12, 0.1, C.plaster, s * (W / 2 + 0.075), (H + 0.12) / 2, 0.05, { t: 0.004 })));
      g.add(B(W + 0.3, 0.12, 0.1, C.plaster, 0, H + 0.06, 0.05, { t: 0.004 }));
      const leaf = grp(B(W - 0.01, H - 0.01, 0.05, egg, W / 2, H / 2, 0, { t: 0.003 }));
      for (let i = 1; i < 5; i++) leaf.add(B(0.006, H - 0.1, 0.004, 0xc8bc90, i * W / 5, H / 2, 0.027, { ink: false }));
      [0.5, 2.6].forEach((y) => leaf.add(B(0.5, 0.05, 0.012, C.iron, 0.25, y, 0.03, { t: 0.002 })));
      leaf.add(tor(0.05, 0.008, C.iron, W - 0.12, 1.1, 0.035, { ts: 12 }));
      if (o.note !== false) {
        const nt = tmat('warn-sylphus-door', tx('warn-sylphus-door', 160, 120, (x, w, h) => { paperBg(x, w, h, '#f0ece0', 71, 1); textLines(x, ['Sylphus', 'Verschwinden'], w / 2, h * 0.36, 40, `bold 28px ${FG}`, '#141414'); }));
        leaf.add(B(0.16, 0.12, 0.002, 0xf0ece0, W / 2, 2.6, 0.027, { ink: false }));
        leaf.add(plane(0.158, 0.118, nt, W / 2, 2.6, 0.0285));
      }
      if (o.fiber) leaf.add(rod([W - 0.02, 1.6, 0.03], [W + 0.15, 1.62, 0.06], 0.002, 0xd8c89a));
      leaf.position.set(-W / 2, 0, 0.06); leaf.rotation.y = -(o.open || 0) * 1.4; g.add(leaf);
      return g;
    },
  });

  R('carillon-clavier', {
    name: '카리용 막대 건반대(2옥타브)와 페달', room: '鐘鳴器室', kind: 'floor', size: [2, 1.28, 0.93],
    desc: '원작 二-二·三-一·五-一·六-一: 남쪽 벽을 刳形으로 파낸 칸 안의 鍵盤과 蹈板. 바로 앞 천장의 33개 종을 친다. 음역은 2옥타브뿐이라 그 위의 倍音은 종의 질량상 불가능. 평소 レヴェズ가 치고, 무거워 여자 힘에 버겁다(3회 반복이면 녹초). 法水의 착시 설명: 상하 2단 건반 중 자주 쓰는 아랫단이 오르내리는 것을 윗단 사이로 보면 양끝이 가늘어진다. 칸 천장에 겨울잠 자는 박쥐와 흰 나방. 고증 추정: 유럽식 막대 건반(아랫단 15·윗단 10 = 25음, 2옥타브), 페달 8개(저음 종 8개 전용 — 설계서 1-4 "33개 종과 2옥타브"), 오크 틀, 뒤로 종에 이어지는 철사. 상태: o.played 면 막대 몇 개가 눌려 있다.',
    build: (o = {}) => {
      const g = grp(); const W = 2.0, D = 0.8;
      g.add(B(W, 0.12, D, C.oakD, 0, 0.06, 0, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(0.08, 1.25, D, C.oak, s * (W / 2 - 0.04), 0.625, 0, { t: 0.004 })));
      g.add(B(W, 0.06, D, C.oak, 0, 1.25, 0, { t: 0.004 }));
      g.add(B(W - 0.16, 1.1, 0.04, C.oakD, 0, 0.67, -D / 2 + 0.02, { ink: false }));
      g.add(B(W - 0.16, 0.05, 0.3, C.oak, 0, 0.8, 0.22, { t: 0.003 }));
      g.add(B(W - 0.16, 0.04, 0.26, C.oak, 0, 0.94, 0.16, { t: 0.003 }));
      const pressed = o.played ? [2, 4, 7, 9] : [];
      for (let i = 0; i < 15; i++) { const px = -0.735 + i * 0.105, dn = pressed.includes(i) ? 0.035 : 0; g.add(Y(0.013, 0.013, 0.16, 0xd8c8a0, px, 0.86 - dn, 0.45, { rx: PI / 2, seg: 8, t: 0.002 })); g.add(rod([px, 0.86, 0.0], [px, 1.24, -0.2], 0.0015, C.iron, { ink: false })); }
      let k = 0; for (let i = 0; i < 14; i++) { if ([2, 6, 9, 13].includes(i)) continue; if (k >= 10) break; const px = -0.735 + (i + 0.5) * 0.105; g.add(Y(0.011, 0.011, 0.13, 0x3a2a1a, px, 1.0, 0.36, { rx: PI / 2, seg: 8, t: 0.002 })); k++; }
      for (let i = 0; i < 8; i++) g.add(B(0.06, 0.04, 0.42, C.oakL, -0.56 + i * 0.16, 0.16, 0.12, { t: 0.003 }));
      g.add(B(0.6, 0.3, 0.02, C.oakL, 0, 1.08, 0.05, { rx: -0.3, t: 0.003 }));
      return g;
    },
  });

  R('carillon-bells', {
    name: '카리용 종 33개와 종틀', room: '鐘鳴器室', kind: 'floor', size: [3.31, 1.6, 1.27],
    desc: '원작 二-二·三-一·七-二: 33개 종이 각 음계로 조율되어 건반 바로 앞 천장에 매달렸다(베를린 パロヒアル 사원 모방). 피아노 같은 진동 정지 장치가 없어 잔향이 크고, 가까이서 들으면 종마다 다른 음색이 뒤섞여 회색 소음이 된다. 종소리의 맥놀이("唸り")를 가운데 큰 문이 닫힌 타원 벽이 한쪽 귀로 모은다. 고증 추정: 청동 종(지름 0.14~0.5m) 세 줄, 오크 들보 틀, 종마다 추와 아래로 내려가는 철사. 천장에서 매다는 높이 = 3.9 − 1.62. 상태: o.ringing 이면 추가 흔들려 종에 닿아 있다.',
    build: (o = {}) => {
      const g = grp();
      [-0.55, 0.55].forEach((z) => g.add(B(3.2, 0.12, 0.1, C.oakD, 0, 1.56, z, { t: 0.004 })));
      [-1.55, -0.5, 0.5, 1.55].forEach((x) => g.add(B(0.1, 0.1, 1.2, C.oakD, x, 1.5, 0, { t: 0.004 })));
      const bell = new THREE.LatheGeometry(V2([[0, 1.0], [0.2, 0.98], [0.28, 0.86], [0.3, 0.6], [0.36, 0.3], [0.48, 0.06], [0.5, 0], [0.46, 0.02], [0.33, 0.3], [0.26, 0.6], [0.24, 0.86], [0, 0.9]]), 16);
      const rows = [[8, -0.42, 0.5, 0.32], [11, 0.0, 0.3, 0.2], [14, 0.42, 0.2, 0.14]];
      rows.forEach(([n, z, d0, d1]) => {
        for (let i = 0; i < n; i++) {
          const d = d0 + (d1 - d0) * (i / (n - 1)), h = d * 0.9, x = -1.45 + (2.9 / (n - 1)) * i, top = 1.5;
          g.add(M(bell, C.bronze, x, top - h, z, { s: [d, h, d], edges: false, t: 0.004 }));
          const sw = o.ringing ? d * 0.4 : 0;
          g.add(rod([x, top - h * 0.1, z], [x + sw * 0.5, top - h * 0.85, z], 0.004, C.iron));
          g.add(S(d * 0.08, C.iron, x + sw * 0.55, top - h * 0.88, z, { ink: false }));
          g.add(rod([x + d * 0.3, top - h * 0.5, z], [x + d * 0.3, 0.02, z], 0.0015, C.iron, { ink: false }));
        }
      });
      return g;
    },
  });

  R('swivel-stool', {
    name: '둥근 회전의자(오른나사, 끝까지 조여짐)', room: '鐘鳴器室', kind: 'floor', size: [0.38, 0.49, 0.38],
    desc: '원작 三-一·七-二: 伸子는 연주 의자에 허리 아래만 남긴 채 뒤로 젖혀져 쓰러졌다. 의자 나사는 오른나사, 심봉이 나사구멍에 완전히 들어가 오른쪽으로 낮아지는 회전이 끝까지 조여진 상태인데, 자세는 약간 왼쪽으로 돌며 쓰러진 형태 → 왼쪽으로 돌면 의자가 떠올라야 하므로 모순. 진상은 "熱と右の耳は左へ"(오른쪽 귀에 몰린 굉음). 고증 추정: 무쇠 네 발 받침, 나사 기둥, 지름 0.38m 가죽 좌판. 상태: o.height(기본 0.48 = 끝까지 조임, 최대 0.64).',
    build: (o = {}) => {
      const g = grp(); const h = Math.max(0.48, Math.min(0.64, o.height || 0.48));
      [0, 1, 2, 3].forEach((k) => { const a = k * PI / 2 + PI / 4; g.add(rod([Math.cos(a) * 0.04, 0.2, Math.sin(a) * 0.04], [Math.cos(a) * 0.23, 0.0, Math.sin(a) * 0.23], 0.014, C.iron)); g.add(S(0.02, C.iron, Math.cos(a) * 0.23, 0.02, Math.sin(a) * 0.23)); });
      g.add(tor(0.13, 0.008, C.iron, 0, 0.1, 0, { rx: PI / 2, ts: 20 }));
      g.add(Y(0.05, 0.05, 0.12, C.iron, 0, 0.18, 0));
      const screw = tmat('screw', tx('screw', 32, 64, (x, w, h2) => { x.fillStyle = '#5a5654'; x.fillRect(0, 0, w, h2); x.strokeStyle = '#2a2826'; x.lineWidth = 2; for (let i = -h2; i < h2; i += 6) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i + 8); x.stroke(); } }));
      g.add(Y(0.022, 0.022, h - 0.24, null, 0, 0.24 + (h - 0.24) / 2, 0, { mat: screw }));
      g.add(Y(0.19, 0.19, 0.03, C.iron, 0, h - 0.04, 0, { seg: 22 }));
      g.add(Y(0.19, 0.18, 0.04, 0x3a2418, 0, h - 0.02, 0, { seg: 22 }));
      return g;
    },
  });

  // 十二宮 円華窓 텍스처: 정독 노트 7-1 규칙 그대로
  const ZODIAC = [
    // [이름, 기호, 헤브라이/피그펜, 유리색]  — 고리 12칸(맨 위 = 여왕), 磨羯宮은 한가운데
    ['양자리', '♈', 'pig:E', '#9a2a2a'], ['황소자리', '♉', 'א', '#2a4a8a'], ['쌍둥이자리', '♊', 'ה', '#3a6a3a'], ['게자리', '♋', 'pig:R', '#5a3a6a'],
    ['사자자리', '♌', 'י', '#c8a030'], ['처녀자리', '♍', 'ע', '#2a4a8a'], ['천칭자리', '♎', 'pig:D', '#9a2a2a'], ['전갈자리', '♏', 'ל', '#3a6a3a'],
    ['궁수자리', '♐', 'ש', '#5a3a6a'], ['물병자리', '♒', 'ת', '#c8a030'], ['물고기자리', '♓', 'נ', '#2a4a8a'],
  ];
  function pigpen(x, kind, cx, cy, s, col) {
    x.strokeStyle = col; x.lineWidth = s * 0.16; x.lineCap = 'square';
    const L = cx - s / 2, Rr = cx + s / 2, T0 = cy - s / 2, Bt = cy + s / 2;
    x.beginPath();
    if (kind === 'B') { x.moveTo(L, T0); x.lineTo(L, Bt); x.lineTo(Rr, Bt); }
    else if (kind === 'E') { x.moveTo(L, Bt); x.lineTo(L, T0); x.lineTo(Rr, T0); x.lineTo(Rr, Bt); }
    else { x.rect(L, T0, s, s); }
    x.stroke();
    if (kind === 'R') { x.fillStyle = col; x.beginPath(); x.arc(cx, cy, s * 0.12, 0, 7); x.fill(); }
  }
  function roseTex(mode) {
    return tx('rose-' + mode, 512, 512, (x, w, h) => {
      const cx = w / 2, cy = h / 2, Rr = w * 0.49, r1 = Rr * 0.64, rc = Rr * 0.2, rm = Rr * 0.25;
      x.clearRect(0, 0, w, h); x.save(); x.beginPath(); x.arc(cx, cy, Rr, 0, 7); x.clip();
      x.fillStyle = '#1e1c1a'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 24; k++) { x.fillStyle = k % 2 ? '#3a5a7a' : '#6a3a3a'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, Rr * 0.97, (k / 24) * PI * 2, ((k + 1) / 24) * PI * 2); x.fill(); }
      x.fillStyle = '#1e1c1a'; x.beginPath(); x.arc(cx, cy, Rr * 0.86, 0, 7); x.fill();
      const pos = []; for (let i = 0; i < 12; i++) { const a = -PI / 2 + (i / 12) * PI * 2; pos.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]); }
      // 맨 위: 엘리자베스조풍 여왕 상반신
      const [qx, qy] = pos[0]; x.fillStyle = '#c8a030'; x.beginPath(); x.arc(qx, qy, rc, 0, 7); x.fill();
      x.fillStyle = '#5a3a6a'; x.fillRect(qx - rc * 0.55, qy + rc * 0.1, rc * 1.1, rc * 0.8); x.fillStyle = '#f0ece0'; x.beginPath(); x.ellipse(qx, qy + rc * 0.12, rc * 0.6, rc * 0.2, 0, 0, 7); x.fill();
      x.fillStyle = '#e8c8a8'; x.beginPath(); x.arc(qx, qy - rc * 0.22, rc * 0.25, 0, 7); x.fill(); x.fillStyle = '#e0b030'; x.fillRect(qx - rc * 0.25, qy - rc * 0.62, rc * 0.5, rc * 0.18);
      const glyphAt = (g, gx, gy, s) => { if (g.startsWith('pig:')) pigpen(x, g.slice(4), gx, gy, s, '#f4f0e4'); else { x.fillStyle = '#f4f0e4'; x.font = `bold ${Math.round(s * 1.25)}px "Times New Roman","David",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(g, gx, gy); } };
      ZODIAC.forEach(([nm, sym, gl, col], i) => {
        const [px, py] = pos[i + 1];
        x.fillStyle = col; x.beginPath(); x.arc(px, py, rc, 0, 7); x.fill();
        x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.arc(px - rc * 0.3, py - rc * 0.3, rc * 0.4, 0, 7); x.fill();
        x.fillStyle = 'rgba(20,20,20,.6)'; x.font = `${Math.round(rc * 0.42)}px serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(sym, px, py - rc * 0.62);
        glyphAt(gl, px, py + rc * 0.1, rc * 0.62);
      });
      // 한가운데: 磨羯宮(L형 = B)
      x.fillStyle = '#3a6a3a'; x.beginPath(); x.arc(cx, cy, rm, 0, 7); x.fill();
      x.fillStyle = 'rgba(20,20,20,.6)'; x.font = `${Math.round(rm * 0.4)}px serif`; x.fillText('♑', cx, cy - rm * 0.62);
      pigpen(x, 'B', cx, cy + rm * 0.08, rm * 0.62, '#f4f0e4');
      // 납틀
      x.strokeStyle = '#141414'; x.lineWidth = 5;
      pos.forEach(([px, py]) => { x.beginPath(); x.arc(px, py, rc, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + (px - cx) * (rm / r1), cy + (py - cy) * (rm / r1)); x.lineTo(cx + (px - cx) * ((r1 - rc) / r1), cy + (py - cy) * ((r1 - rc) / r1)); x.stroke(); });
      x.beginPath(); x.arc(cx, cy, rm, 0, 7); x.stroke(); x.beginPath(); x.arc(cx, cy, Rr * 0.86, 0, 7); x.stroke();
      // 흰 지그재그 = 楽玻璃용 空隙. 磨羯宮 B에서 출발: B-E-H-I-N-D-S-T-A-I-R-S
      const idx = { B: -1, E: 1, A: 2, H: 3, R: 4, I: 5, D: 7, S: 9, T: 10, N: 11 };
      const P = (k) => (k < 0 ? [cx, cy] : pos[k]);
      const seq = 'BEHINDSTAIRS'.split('').map((c) => idx[c]);
      const sealed = mode === 'sealed';
      x.strokeStyle = sealed ? 'rgba(120,116,108,.9)' : 'rgba(250,250,245,.95)'; x.lineWidth = sealed ? 4 : 3;
      for (let i = 1; i < seq.length; i++) {
        const [ax, ay] = P(seq[i - 1]), [bx, by] = P(seq[i]); const n = 7, nx = -(by - ay), ny = bx - ax, nl = Math.hypot(nx, ny) || 1;
        x.beginPath(); x.moveTo(ax, ay);
        for (let k = 1; k < n; k++) { const t = k / n, z = (k % 2 ? 1 : -1) * 7; x.lineTo(ax + (bx - ax) * t + (nx / nl) * z, ay + (by - ay) * t + (ny / nl) * z); }
        x.lineTo(bx, by); x.stroke();
      }
      if (mode === 'overlay') { x.strokeStyle = 'rgba(10,10,10,.9)'; x.lineWidth = 9; x.beginPath(); seq.forEach((k, i) => { const [px, py] = P(k); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); }
      x.restore();
    });
  }

  R('zodiac-rose-window', {
    name: '12궁 장미창(황도 12궁 스테인드글라스)', room: '鐘鳴器室', kind: 'wall', size: [2.8, 2.8, 0.18],
    desc: '원작 一-一·三-一·五-一·七-二(fig29·fig32): 정면 礼拝堂 벽 높이 보이는 황도 12궁 彩色硝子 円華窓 — 실은 鐘鳴器室 천장 구멍 위 긴 각기둥 공간의 양 끝. 그림 칸마다 본판에서 떨어진 가는 틈이 있어 공기 진동에 떨며 잔향을 누그러뜨린다. 위쪽에 엘리자베스조풍 주름 칼라와 왕관의 여왕 상반신, 중심이 白羊宮이 아니라 磨羯宮. 해독(노트 7-1): 人馬宮 ש(S)·天蝎宮 ל(L)·処女宮 ע(Aa)·獅子宮 י(I)·双子宮 ה(H)·金牛宮 א(A)·双魚宮 נ(N)·宝瓶宮 ת(T), 피그펜 磨羯宮 L형=B·天秤宮 □=D·巨蟹宮 점□=R·白羊宮 Π=E. 磨羯宮의 B에서 흰 지그재그 틈("白線は楽玻璃用の空隙")을 따라 읽으면 "Behind stairs". 고증 추정: 지름 2.4m 납틀 유리, 사방 2.8m 석조 틀, 중심 높이 6.3m(종루 바닥 기준). 상태: o.lit === false 면 역광 없이 어둡다, o.sealed 면 틈이 竜舌蘭 섬유로 막혀 회색(倍音), o.overlay 면 원작 삽도의 검은 "肉眼的星形" 선을 덧그린다.',
    build: (o = {}) => {
      const g = grp(); const y = 6.3, mode = o.sealed ? 'sealed' : o.overlay ? 'overlay' : 'plain';
      const frame = amat('rose-frame', tx('rose-frame', 256, 256, (x, w, h) => { x.fillStyle = '#b98a7a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a6a5a'; x.lineWidth = 2; for (let i = 0; i < h; i += 22) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.43, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over'; }));
      g.add(B(2.8, 0.14, 0.12, C.rose, 0, y - 1.33, 0.06, { t: 0.005 }));
      g.add(B(2.8, 0.14, 0.12, C.rose, 0, y + 1.33, 0.06, { t: 0.005 }));
      [-1, 1].forEach((s) => g.add(B(0.14, 2.52, 0.12, C.rose, s * 1.33, y, 0.06, { t: 0.005 })));
      g.add(plane(2.52, 2.52, frame, 0, y, 0.115));
      const tex = roseTex(mode);
      const gm = o.lit === false ? tmat('rose-' + mode, tex) : bmat('rose-' + mode, tex);
      g.add(M(new THREE.CircleGeometry(1.2, 48), gm, 0, y, 0.05, { ink: false }));
      g.add(tor(1.2, 0.06, C.rose, 0, y, 0.12, { ts: 48 }));
      g.add(tor(0.82, 0.025, C.iron, 0, y, 0.09, { ts: 40 }));
      if (o.sealed) for (let i = 0; i < 6; i++) g.add(rod([-0.5 + i * 0.2, y - 0.3 + (i % 2) * 0.4, 0.07], [-0.4 + i * 0.2, y - 0.1 + (i % 2) * 0.4, 0.07], 0.004, 0xd8c89a));
      return g;
    },
  });

  R('zodiac-cipher-card', {
    name: '12궁 해독표(헤브라이 문자표와 프리메이슨 암호 격자)', room: '鐘鳴器室', kind: 'hand', size: [0.21, 0.002, 0.15],
    desc: '원작 五-一(fig32): 法水가 円華窓 사진을 푼 규칙. 격자1 "A F B / G D H / I E C", X1 위 L·왼 K·오른 M·아래 J, 점 격자2 "N Q T / S R U / O V P", 점 X2 위 Y·왼 X·오른 Z·아래 W, 삽도 오른쪽 "即ち Freemason と書くには". 별자리 → 헤브라이 문자 대응표. 게임 추가 형식: 플레이어 수첩에 끼우는 카드.',
    build: () => {
      const tex = tmat('cipher-card', tx('cipher-card', 420, 300, (x, w, h) => {
        paperBg(x, w, h, '#ece6d4', 77, 2);
        const grid = (gx, gy, s, L, dot) => {
          x.strokeStyle = '#1a1a1a'; x.lineWidth = 2;
          [1, 2].forEach((k) => { x.beginPath(); x.moveTo(gx + k * s, gy); x.lineTo(gx + k * s, gy + 3 * s); x.stroke(); x.beginPath(); x.moveTo(gx, gy + k * s); x.lineTo(gx + 3 * s, gy + k * s); x.stroke(); });
          L.forEach((c, i) => { const px = gx + (i % 3 + 0.5) * s, py = gy + (Math.floor(i / 3) + 0.5) * s; textLines(x, [c], px, py, 0, 'bold 15px serif', '#1a1a1a'); if (dot) { x.fillStyle = '#1a1a1a'; x.beginPath(); x.arc(px + 9, py + 9, 2.2, 0, 7); x.fill(); } });
        };
        const xg = (gx, gy, s, L, dot) => {
          x.strokeStyle = '#1a1a1a'; x.lineWidth = 2; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + s, gy + s); x.moveTo(gx + s, gy); x.lineTo(gx, gy + s); x.stroke();
          [[0.5, 0.18], [0.18, 0.5], [0.82, 0.5], [0.5, 0.82]].forEach(([a, b], i) => { textLines(x, [L[i]], gx + a * s, gy + b * s, 0, 'bold 14px serif', '#1a1a1a'); if (dot) { x.fillStyle = '#1a1a1a'; x.beginPath(); x.arc(gx + a * s + 8, gy + b * s + 6, 2, 0, 7); x.fill(); } });
        };
        grid(14, 16, 26, ['A', 'F', 'B', 'G', 'D', 'H', 'I', 'E', 'C'], false); xg(104, 16, 70, ['L', 'K', 'M', 'J'], false);
        grid(14, 106, 26, ['N', 'Q', 'T', 'S', 'R', 'U', 'O', 'V', 'P'], true); xg(104, 106, 70, ['Y', 'X', 'Z', 'W'], true);
        x.font = `13px ${FJ}`; x.fillStyle = '#1a1a1a'; x.textAlign = 'left'; x.fillText('Freemason이라 쓰려면', 14, 206);
        const rows = [['궁수자리', 'ש', 'S'], ['전갈자리', 'ל', 'L'], ['처녀자리', 'ע', 'Aa'], ['사자자리', 'י', 'I'], ['쌍둥이자리', 'ה', 'H'], ['황소자리', 'א', 'A'], ['물고기자리', 'נ', 'N'], ['물병자리', 'ת', 'T']];
        rows.forEach(([a, b, c], i) => { x.font = `12px ${FJ}`; x.fillText(a, 200, 26 + i * 22); x.font = 'bold 17px "Times New Roman",serif'; x.fillText(b, 268, 26 + i * 22); x.font = 'bold 13px serif'; x.fillText(c, 300, 26 + i * 22); });
        x.font = `12px ${FJ}`; ['염소자리 = B', '천칭자리 = D', '게자리 = R', '양자리 = E'].forEach((s, i) => x.fillText(s, 200 + (i % 2) * 100, 214 + Math.floor(i / 2) * 20));
        pigpen(x, 'B', 30, 250, 18, '#1a1a1a'); pigpen(x, 'D', 62, 250, 18, '#1a1a1a'); pigpen(x, 'R', 94, 250, 18, '#1a1a1a'); pigpen(x, 'E', 126, 250, 18, '#1a1a1a');
      }));
      return sheetDoc(0.21, 0.15, tex, { col: 0xece6d4 });
    },
  });

  R('elemental-warning', {
    name: '4정령 예고장(파우스트 주문 쪽지)', room: '鐘鳴器室 외 공용', kind: 'hand', size: [0.16, 0.002, 0.12],
    desc: '원작 二-一·二-三·四-二·七-一·八-三: 괴테 『파우스트』의 칼데아 오망성 주문에서 딴 고딕(古アイルランド풍 각진) 글씨, 필적 특징 없음. ①"Undinus sich winden" — 張出縁 아래 유리 파편 위, 빗물·진흙에 젖은 용지 조각 ②"Sylphus Verschwinden" — 鐘鳴器室 가운데 문 높이 붙은 흰 종이 ③"Salamander soll gluhen" — 法水에게 온 속달 ④"Kobold sich mühen" — 伸子 格子底机 서랍. 水·風은 여성형을 남성형으로 바꿨다(머리카락·각도 암시), 火는 그대로. 머리글자 K·Ü·S + Suicide의 S → KÜSS. 상태: o.kind = "sylphus"(기본) / "undinus" / "salamander" / "kobold".',
    build: (o = {}) => {
      const k = ['undinus', 'salamander', 'kobold'].includes(o.kind) ? o.kind : 'sylphus';
      const txt = { undinus: ['Undinus', 'sich winden'], sylphus: ['Sylphus', 'Verschwinden'], salamander: ['Salamander', 'soll gluhen'], kobold: ['Kobold', 'sich mühen'] }[k];
      const tex = tmat('warn-' + k, tx('warn-' + k, 240, 180, (x, w, h) => {
        paperBg(x, w, h, k === 'undinus' ? '#d8ccb0' : '#f0ece0', 80 + k.length, k === 'undinus' ? 9 : 1);
        if (k === 'undinus') { x.fillStyle = 'rgba(70,55,35,.35)'; x.beginPath(); x.ellipse(w * 0.2, h * 0.8, 50, 26, 0.4, 0, 7); x.fill(); x.fillStyle = 'rgba(70,55,35,.25)'; x.fillRect(w * 0.6, 0, 40, h); }
        if (k === 'salamander') { x.strokeStyle = '#b02a2a'; x.lineWidth = 6; x.beginPath(); x.moveTo(w - 60, 6); x.lineTo(w - 60, 46); x.stroke(); textLines(x, ['속달'], w - 30, 26, 0, `bold 18px ${FJ}`, '#b02a2a'); }
        textLines(x, txt, w / 2, h * 0.38, 46, `bold 36px ${FG}`, '#121212');
      }));
      return sheetDoc(0.16, 0.12, tex, { col: k === 'undinus' ? 0xd8ccb0 : 0xf0ece0 });
    },
  });

  R('yoroidoshi', {
    name: '갑옷뚫이 단도(성관에 한 자루뿐인 단도)', room: '鐘鳴器室', kind: 'hand', size: [0.33, 0.02, 0.03],
    desc: '원작 二-三·三-一·三-三: 종루 건반 앞에 쓰러진 伸子가 오른손에 꽉 쥐고 있던 기름기 뜬 鎧通し — 실신했는데도 팔을 흔들어도 빠지지 않았다. 관에 한 자루뿐. 法水의 오답 노선에서는 猫の前肢 매듭에 묶여 내려오며 칼날 빛으로 눈을 감겼다. 고증 추정: 칼날 21cm의 두꺼운 삼각 단면 단도, 놋쇠 하바키, 검은 실로 감은 자루 10cm.',
    build: () => {
      const g = grp(); const y = 0.012;
      g.add(ext(shape([[0, -0.012], [0.2, -0.004], [0.212, 0], [0.2, 0.004], [0, 0.012]]), 0.014, 0xb8bcc0, 0.045, y, 0, { rx: PI / 2, t: 0.002 }));
      g.add(B(0.018, 0.022, 0.026, C.brass, -0.06, y, 0, { t: 0.002 }));
      const ito = tmat('ito', tx('ito', 64, 16, (x, w, h) => { x.fillStyle = '#d8d0c0'; x.fillRect(0, 0, w, h); x.fillStyle = '#141414'; for (let i = 0; i < w; i += 10) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 5, h / 2); x.lineTo(i, h); x.lineTo(i + 10, h); x.lineTo(i + 5, h / 2); x.lineTo(i + 10, 0); x.fill(); } }));
      g.add(Y(0.012, 0.012, 0.1, null, -0.12, y, 0, { mat: ito, rz: PI / 2, seg: 10 }));
      g.add(Y(0.013, 0.013, 0.012, C.kuro, -0.175, y, 0, { rz: PI / 2, seg: 10 }));
      return g;
    },
  });

  R('agave-fiber', {
    name: '용설란 섬유 다발', room: '鐘鳴器室 외 공용', kind: 'hand', size: [0.3, 0.01, 0.02],
    desc: '원작 八-三: 물을 먹으면 크게 오그라드는 竜舌蘭(リネゾルム・オルキデエ) 섬유("全長の八倍も縮む" — 설계서 1-4). 鐘鳴器室 가운데 문과 十二宮 창 틈, 殯室 本開閉器 손잡이와 レヴェズ의 칼라, 伸子 방 문에 쓰였다. 고증 추정: 길이 30cm 연갈색 섬유 10가닥을 가운데에서 묶은 다발. 상태: o.wet 이면 젖어 짙어지고 약 1/8로 오그라들어 꼬인다.',
    build: (o = {}) => {
      const g = grp(); const wet = !!o.wet, L = wet ? 0.04 : 0.3, c = wet ? 0x8a7a4a : 0xd8c89a;
      for (let i = 0; i < 10; i++) { const dz = (i - 4.5) * 0.002, dy = (i % 3) * 0.002; g.add(rod([-L / 2, 0.004 + dy, dz * (wet ? 3 : 1)], [L / 2, 0.004 + dy, -dz * (wet ? 2 : 0.5)], 0.0011, c, { seg: 4, ink: false })); }
      g.add(tor(0.004, 0.0012, 0x6a5a3a, 0, 0.006, 0, { ry: PI / 2, ts: 8 }));
      return g;
    },
  });

  R('nobuko-signature', {
    name: '깨어난 노부코의 서명 ‘후리야기 노부코’', room: '鐘鳴器室', kind: 'hand', size: [0.2, 0.01, 0.14],
    desc: '원작 四-一·八-三: 실신에서 깬 직후 몽롱 상태의 伸子가 쓴 서명은 紙谷가 아니라 "降矢木伸子". 法水는 グロース의 "マリア・ブルネル의 기억" 사례로 범인 지목을 노렸지만, 실은 자기 정체(算哲의 친딸). 고증 추정: 熊城의 검은 표지 수첩을 펼친 면, 연필의 흔들린 세로쓰기.',
    build: () => {
      const g = grp();
      const pg = tmat('nobu-sig', tx('nobu-sig', 256, 180, (x, w, h) => { paperBg(x, w / 2, h, '#ece6d4', 91, 1); x.save(); x.translate(w / 2, 0); paperBg(x, w / 2, h, '#ece6d4', 93, 1); x.restore(); x.strokeStyle = 'rgba(90,110,150,.4)'; x.lineWidth = 1; for (let i = 18; i < h; i += 14) { x.beginPath(); x.moveTo(6, i); x.lineTo(w - 6, i); x.stroke(); } x.save(); x.rotate(0.03); vtext(x, ['후리야기 노부코'], w * 0.72, 30, 18, 'rgba(50,50,60,.85)'); x.restore(); scrawl(x, 14, 40, 90, 95); scrawl(x, 14, 60, 70, 96); }));
      [-1, 1].forEach((s) => g.add(B(0.1, 0.006, 0.14, 0x1a1a1a, s * 0.05, 0.003, 0, { t: 0.002 })));
      g.add(B(0.196, 0.004, 0.136, C.paper, 0, 0.008, 0, { ink: false }));
      g.add(flat(0.195, 0.135, pg, 0, 0.0102, 0));
      return g;
    },
  });

  // =====================================================================
  // 방 7. 古代時計室
  // =====================================================================
  R('iron-grille-gate', {
    name: '고대 시계실 앞 철책문', room: '古代時計室', kind: 'wall', size: [1.96, 2.75, 0.08],
    desc: '원작 一-一·四-一: 계단을 다 오른 정면 복도 건너, 鉄柵扉 뒤 몇 단의 石段, 그 안에 黒漆의 金庫扉. 黒鏡 장치: 도둑이 주변 등을 끄고 이 鉄柵扉를 열면 철문에 여인 얼굴이 떠오른다. 고증 추정: 양여닫이 단철 창살문 1.8×2.6m, 위 덩굴 장식. 상태: o.open(0~1) 만큼 바깥(+z)으로 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.8, H = 2.6;
      [-1, 1].forEach((s) => g.add(B(0.08, H + 0.15, 0.08, C.iron, s * (W / 2 + 0.04), (H + 0.15) / 2, 0.05, { t: 0.004 })));
      g.add(B(W + 0.16, 0.08, 0.08, C.iron, 0, H + 0.11, 0.05, { t: 0.004 }));
      const scroll = amat('grille-scroll', tx('grille-scroll', 128, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#26231f'; x.lineWidth = 5; [0.25, 0.75].forEach((t) => { x.beginPath(); x.arc(w * t, h * 0.55, 18, PI * 0.2, PI * 1.9); x.stroke(); x.beginPath(); x.arc(w * t, h * 0.55, 8, 0, PI * 1.5); x.stroke(); }); }));
      [-1, 1].forEach((s) => {
        const leaf = grp(); const lw = W / 2;
        [0.1, H * 0.5, H - 0.4, H - 0.05].forEach((y) => leaf.add(B(lw, 0.04, 0.035, C.iron, -s * lw / 2, y, 0, { t: 0.003 })));
        for (let i = 0; i <= 6; i++) leaf.add(Y(0.011, 0.011, H, C.iron, -s * (0.03 + i * (lw - 0.06) / 6), H / 2, 0, { seg: 6, t: 0.002 }));
        leaf.add(plane(lw - 0.06, 0.33, scroll, -s * lw / 2, H - 0.22, 0.005));
        leaf.position.set(s * W / 2, 0, 0.05); leaf.rotation.y = -s * (o.open || 0) * 1.4; g.add(leaf);
      });
      return g;
    },
  });

  R('vault-stone-steps', {
    name: '철책문과 강철문 사이의 돌계단 3단', room: '古代時計室', kind: 'floor', size: [1.82, 0.51, 1.2],
    desc: '원작 一-一·四-一: 鉄柵扉 → "몇 단의 石段" → 옻칠 鋼鉄扉. 고증 추정: 화강암 3단(챌판 0.17, 디딤판 0.3, 폭 1.8m)과 철문 앞 0.3m 층계참. 앞면(+z)이 첫 단.',
    build: () => {
      const g = grp();
      for (let i = 0; i < 3; i++) { const top = (i + 1) * 0.17; g.add(B(1.8, top, 0.3, C.granite, 0, top / 2, 0.45 - i * 0.3, { t: 0.005 })); g.add(B(1.82, 0.02, 0.04, 0x9a968e, 0, top - 0.01, 0.58 - i * 0.3, { ink: false })); }
      g.add(B(1.8, 0.51, 0.3, C.granite, 0, 0.255, -0.45, { t: 0.005 }));
      return g;
    },
  });

  function thereseFace() {
    return tx('therese-face', 256, 256, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(235,235,230,.9)'; x.fillStyle = 'rgba(235,235,230,.85)'; x.lineWidth = 3;
      x.beginPath(); x.ellipse(w / 2, h * 0.5, w * 0.24, h * 0.32, 0, 0, 7); x.stroke();
      for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(w * (0.22 + i * 0.07), h * (0.2 + (i % 2) * 0.04), 16, 0, 7); x.stroke(); }
      [-1, 1].forEach((s) => { x.beginPath(); x.arc(w / 2 + s * w * 0.09, h * 0.42, 16, PI * 1.1, PI * 1.9); x.stroke(); x.beginPath(); x.ellipse(w / 2 + s * w * 0.09, h * 0.47, 9, 5, 0, 0, 7); x.fill(); });
      x.beginPath(); x.moveTo(w / 2, h * 0.5); x.lineTo(w / 2 - 6, h * 0.6); x.lineTo(w / 2 + 4, h * 0.61); x.stroke();
      x.beginPath(); x.moveTo(w / 2 - 22, h * 0.7); x.quadraticCurveTo(w / 2, h * 0.68, w / 2 + 22, h * 0.66); x.stroke();
    });
  }

  R('lacquer-steel-door', {
    name: '옻칠 검은 거울 같은 강철문(양여닫이)과 쇠함', room: '古代時計室', kind: 'wall', size: [2, 2.6, 0.26],
    desc: '원작 一-一·四-一·四-二·七-二: 古代時計室의 옻칠로 검은 거울처럼 빛나는 관음개 강철문. 오른쪽 문 손잡이 아래 鉄函(열쇠로 엶) 속에 羅針儀式 문자반. 黒鏡: 「腑分図」의 점묘 줄무늬에 수평광만 남기면 이 옻칠 문이 색을 빼고 흑백으로 분리해 테레즈 얼굴이 뜬다. 안에서는 人形時計 오르골이 문자반 조작을 역재생해 童子가 종을 치는 순간 열린다. 고증 추정: 문짝 각 0.8×2.4m, 리벳, 놋쇠 손잡이. 앞면(+z)이 복도 쪽. 상태: o.open(0~1) 만큼 바깥으로 열린다, o.boxOpen 이면 鉄函 뚜껑이 열려 문자반이 보인다, o.face 면 흑백 테레즈 얼굴이 뜬다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.6, H = 2.4;
      [-1, 1].forEach((s) => g.add(B(0.2, H + 0.2, 0.12, C.iron, s * (W / 2 + 0.1), (H + 0.2) / 2, 0.06, { t: 0.004 })));
      g.add(B(W + 0.4, 0.2, 0.12, C.iron, 0, H + 0.1, 0.06, { t: 0.004 }));
      [-1, 1].forEach((s) => {
        const leaf = grp(); const lw = W / 2;
        leaf.add(B(lw - 0.01, H - 0.01, 0.07, null, -s * lw / 2, H / 2, 0, { mat: LACQ, t: 0.004 }));
        for (let r = 0; r < 5; r++) leaf.add(S(0.012, C.ironL, -s * 0.05, 0.25 + r * 0.48, 0.036, { ink: false }));
        for (let r = 0; r < 5; r++) leaf.add(S(0.012, C.ironL, -s * (lw - 0.05), 0.25 + r * 0.48, 0.036, { ink: false }));
        leaf.add(B(0.03, 0.3, 0.03, C.brass, -s * (lw - 0.12), 1.25, 0.06, { t: 0.002 }));
        leaf.position.set(s * W / 2, 0, 0.12); leaf.rotation.y = s * (o.open || 0) * 1.3; g.add(leaf);
      });
      g.add(B(0.2, 0.2, 0.1, C.iron, 0.44, 0.95, 0.21, { t: 0.003 }));
      g.add(B(0.012, 0.03, 0.004, null, 0.44, 0.92, 0.262, { mat: DARK, ink: false }));
      if (o.boxOpen) { g.add(B(0.2, 0.012, 0.1, C.iron, 0.44, 1.06, 0.3, { rx: -1.2 })); g.add(Y(0.07, 0.07, 0.01, C.brass, 0.44, 0.95, 0.262, { rx: PI / 2, seg: 20 })); }
      if (o.face) g.add(plane(1.1, 1.1, new THREE.MeshBasicMaterial({ map: thereseFace(), transparent: true, depthWrite: false }), 0, 1.6, 0.17));
      return g;
    },
  });

  R('compass-dial', {
    name: '나침반식(Mariner\'s Compass) 금고 문자반', room: '古代時計室', kind: 'hand', size: [0.27, 0.07, 0.27],
    desc: '원작 四-一·七-二: 鉄函 속 빅토리아조 유행 "羅針儀式" 문자반. 둘레에 잉글랜드 근위 용기병 연대의 4王標(헨리 5세·6세·8세·엘리자베스 여왕의 소매 휘장) 세각, 손잡이에 "the Right Hon\'ble. JOHN Lord CHURCHIL" 흉상. 잠글 때의 역순으로 우→좌→우 3회 — 잠글 때 마지막 문자가 열 때 첫 문자. 문 안쪽엔 이 문자반의 기계 뒷면이 드러나 있어, 장식 돌기에 실을 감으면 오르골 원통이 조작을 기록한다. 고증 추정: 지름 26cm 놋쇠, 32방위 나침 무늬와 글자 눈금. 상태: o.angle(라디안)만큼 문자반이 돈다, o.back 이면 뒷면 기계와 실이 감긴 돌기.',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(0.13, 0.13, 0.02, C.brassD, 0, 0.01, 0, { seg: 32 }));
      g.add(tor(0.125, 0.008, C.brass, 0, 0.022, 0, { rx: PI / 2, ts: 40 }));
      if (o.back) {
        [[0, 0, 0.06], [0.06, 0.04, 0.035], [-0.05, -0.05, 0.03]].forEach(([x, z, r]) => g.add(Y(r, r, 0.008, C.brass, x, 0.026, z, { seg: 16, t: 0.002 })));
        for (let k = 0; k < 4; k++) { const a = k * PI / 2 + 0.4; g.add(Y(0.008, 0.008, 0.02, C.brassD, Math.cos(a) * 0.1, 0.032, Math.sin(a) * 0.1, { seg: 8 })); }
        g.add(tor(0.1, 0.0008, 0xe8e0d0, 0, 0.04, 0, { rx: PI / 2, ts: 40 }));
        g.add(rod([0.1, 0.04, 0], [0.13, 0.05, 0.12], 0.0008, 0xe8e0d0));
        return g;
      }
      const face = tmat('compass-face', tx('compass-face', 256, 256, (x, w, h) => {
        const cx = w / 2, cy = h / 2; x.fillStyle = '#d8c48a'; x.beginPath(); x.arc(cx, cy, 126, 0, 7); x.fill();
        x.strokeStyle = '#3a2a14'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, 100, 0, 7); x.stroke(); x.beginPath(); x.arc(cx, cy, 122, 0, 7); x.stroke();
        for (let k = 0; k < 32; k++) { const a = (k / 32) * PI * 2, L = k % 8 === 0 ? 96 : k % 4 === 0 ? 74 : 56; x.fillStyle = k % 2 ? '#7a2a1a' : '#1a1a3a'; x.beginPath(); x.moveTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.lineTo(cx + Math.cos(a + 0.09) * 18, cy + Math.sin(a + 0.09) * 18); x.lineTo(cx + Math.cos(a - 0.09) * 18, cy + Math.sin(a - 0.09) * 18); x.fill(); }
        'ABCDEFGHIKLMNOPQRSTVWXYZ'.split('').forEach((c, k) => { const a = (k / 24) * PI * 2 - PI / 2; textLines(x, [c], cx + Math.cos(a) * 111, cy + Math.sin(a) * 111, 0, 'bold 13px serif', '#2a1a0a'); });
        [0, 1, 2, 3].forEach((k) => { const a = k * PI / 2 + PI / 4; x.save(); x.translate(cx + Math.cos(a) * 84, cy + Math.sin(a) * 84); x.fillStyle = ['#8a1a1a', '#1a2a6a', '#8a1a1a', '#1a2a6a'][k]; x.beginPath(); x.moveTo(-9, -10); x.lineTo(9, -10); x.lineTo(9, 2); x.lineTo(0, 12); x.lineTo(-9, 2); x.fill(); x.fillStyle = '#d8b040'; textLines(x, [['H5', 'H6', 'H8', 'E'][k]], 0, -2, 0, 'bold 8px serif', '#e8c860'); x.restore(); });
        x.save(); x.translate(cx, cy); x.font = 'italic 9px serif'; x.fillStyle = '#2a1a0a'; const s = "the Right Hon'ble. JOHN Lord CHURCHIL"; [...s].forEach((ch, i) => { x.save(); x.rotate(-PI * 0.9 + i * 0.05); x.fillText(ch, 0, -30); x.restore(); }); x.restore();
      }));
      const dial = grp(M(new THREE.CircleGeometry(0.12, 40), face, 0, 0.0205, 0, { ink: false, rx: -PI / 2 }));
      dial.add(lathe([[0.03, 0], [0.032, 0.012], [0.02, 0.025], [0.016, 0.03]], C.brass, 0, 0.02, 0, { seg: 16 }));
      dial.add(S(0.012, C.brass, 0, 0.062, 0));
      dial.add(lathe([[0.018, 0], [0.012, 0.012], [0.006, 0.016]], C.brass, 0, 0.05, 0, { seg: 12 }));
      dial.rotation.y = o.angle || 0; g.add(dial);
      return g;
    },
  });

  // 하를럼풍 童子 인형(boy=true 남자아이). 높이 약 0.22, 오른팔에 망치. raised 면 팔을 든다.
  function childFigure(boy, raised, relic) {
    const g = grp(); const coat = boy ? 0x2a3a5a : 0x7a2a2a;
    [-1, 1].forEach((s) => g.add(Y(0.007, 0.007, 0.06, 0xe8e0d0, s * 0.012, 0.03, 0, { seg: 6 })));
    if (boy) g.add(S(0.03, 0x4a3a2a, 0, 0.075, 0, { s: [1.2, 0.9, 1] })); else g.add(lathe([[0.04, 0], [0.032, 0.05], [0.022, 0.07]], 0x7a2a2a, 0, 0.04, 0, { seg: 10 }));
    g.add(lathe([[0.024, 0], [0.026, 0.04], [0.018, 0.07]], coat, 0, 0.1, 0, { seg: 10 }));
    g.add(Y(0.022, 0.026, 0.008, 0xf0ece0, 0, 0.172, 0, { seg: 10 }));
    g.add(S(0.022, C.wax, 0, 0.195, 0));
    g.add(boy ? Y(0.026, 0.024, 0.012, 0x1a1a1a, 0, 0.215, 0, { seg: 10 }) : S(0.024, 0xf0ece0, 0, 0.205, -0.004, { s: [1, 0.7, 1] }));
    g.add(Y(0.006, 0.006, 0.06, coat, -0.03, 0.135, 0, { rz: 0.3, seg: 6 }));
    const arm = grp(Y(0.0065, 0.0065, 0.06, relic ? C.brass : coat, 0, -0.03, 0, { seg: 6 }), Y(0.002, 0.002, 0.05, C.oakD, 0, -0.06, 0.02, { rx: PI / 2, seg: 4 }), B(0.014, 0.01, 0.01, C.iron, 0, -0.06, 0.045));
    if (relic) arm.add(B(0.008, 0.016, 0.004, null, 0, -0.025, 0.006, { mat: GLASS, ink: false }));
    arm.position.set(0.032, 0.165, 0); arm.rotation.z = raised ? 2.4 : 0.25; g.add(arm);
    return g;
  }
  const RELIEF_R = '덴쇼 14년 5월 19일(로마력 주 탄생 이래 1586년) 에스파냐 왕 펠리페 2세에게서 양금과 함께 이를 받다.';
  const RELIEF_L = '덴쇼 15년 11월 27일(로마력 주 탄생 이래 1587년). 고아의 예수회 성 바울 성당에서 프란시스코 사비에르 성인의 유골을 받아 이 성유물함에 넣고 동자의 한 팔로 삼다.';
  function splitN(s, n) { const out = []; for (let i = 0; i < s.length; i += n) out.push(s.slice(i, i + n)); return out; }

  R('doll-clock', {
    name: '인형 시계(상감 기둥 위, 동자 둘이 종을 친다)', room: '古代時計室', kind: 'floor', size: [0.8, 2.36, 0.8],
    desc: '원작 四-二·七-二: 방 가운데 큰 象嵌 柱身 위의 人形時計 — 黄銅 대좌에 오스만풍 檣楼, 羽目에 海人獣 상감, 그 위 コートレイ식 탑형, 문자반 없음. 탑 위 円柵 안에 종 하나를 사이에 두고 하를럼풍 옷차림의 남녀 童子가 마주 보고, 정각마다 오르골 미뉴에트(반대로 도는 두 원통의 가시가 梯状 音鋼을 튕김)가 끝나면 번갈아 撞木으로 종을 친다. 옆구리 관음개 위가 오르골, 아래가 시계 기계실. 문 안쪽 篆刻 두 줄(괄호 안 서식은 오른쪽과 같게 맞춤). 오른쪽 童子의 한 팔 = 사비에르 성인 遺物筐. 고증 추정: 柱身 지름 0.8×높이 1.1m, 시계 높이 1.55m. 상태: o.open 이면 앞 관음개가 열려 오르골·기계와 篆刻이 보인다, o.strike 면 오른쪽 童子가 팔을 든다.',
    build: (o = {}) => {
      const g = grp();
      const inlay = tmat('intarsia', tx('intarsia', 256, 128, (x, w, h) => { x.fillStyle = '#5a3a22'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#c8a870' : '#2a1a10'; x.beginPath(); x.moveTo(i * 32 + 16, 10); x.lineTo(i * 32 + 30, h / 2); x.lineTo(i * 32 + 16, h - 10); x.lineTo(i * 32 + 2, h / 2); x.fill(); } }));
      g.add(Y(0.4, 0.4, 0.08, C.oakD, 0, 0.04, 0, { seg: 24 }));
      g.add(M(new THREE.CylinderGeometry(0.34, 0.36, 0.94, 24), inlay, 0, 0.55, 0));
      g.add(Y(0.4, 0.36, 0.08, C.oakD, 0, 1.06, 0, { seg: 24 }));
      const sea = tmat('seabeast', tx('seabeast', 128, 96, (x, w, h) => { x.fillStyle = '#b08d3c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a4214'; x.lineWidth = 3; x.beginPath(); for (let t = 0; t < 1; t += 0.05) x.lineTo(10 + t * 100, h / 2 + Math.sin(t * 9) * 18); x.stroke(); x.beginPath(); x.arc(108, h / 2 - 10, 9, 0, 7); x.stroke(); }));
      const by = 1.1, bh = 0.32;
      g.add(B(0.6, bh, 0.6, null, 0, by + bh / 2, 0, { mat: sea }));
      if (o.open) {
        g.add(B(0.4, 0.24, 0.01, null, 0, by + bh / 2, 0.301, { mat: DARK, ink: false }));
        [-1, 1].forEach((s) => g.add(Y(0.025, 0.025, 0.16, C.brass, -0.0, by + bh / 2 + s * 0.05, 0.27, { rz: PI / 2, seg: 12 })));
        g.add(B(0.18, 0.03, 0.02, 0xc0bdb4, 0, by + bh / 2, 0.29, { t: 0.002 }));
        [[-1, RELIEF_L], [1, RELIEF_R]].forEach(([s, txt]) => {
          const tk = 'tenkoku-' + (s > 0 ? 'r' : 'l');
          const tex = tmat(tk, tx(tk, 128, 112, (x, w, h) => { x.fillStyle = '#b08d3c'; x.fillRect(0, 0, w, h); vtext(x, splitN(txt, 10), w - 10, 8, 9.5, '#3a2a0a', 1.15); }));
          const lf = grp(B(0.2, 0.24, 0.01, C.brass, -s * 0.1, 0, 0, { t: 0.002 }), plane(0.18, 0.2, tex, -s * 0.1, 0, -0.006, { ry: PI }));
          lf.position.set(s * 0.2, by + bh / 2, 0.305); lf.rotation.y = s * 1.75; g.add(lf);
        });
      } else [-1, 1].forEach((s) => g.add(B(0.2, 0.24, 0.01, C.brass, s * 0.1, by + bh / 2, 0.305, { t: 0.002 })));
      const gy = by + bh;
      g.add(Y(0.33, 0.33, 0.04, C.brassD, 0, gy + 0.02, 0, { seg: 24 }));
      for (let k = 0; k < 12; k++) { const a = (k / 12) * PI * 2; g.add(Y(0.005, 0.005, 0.1, C.brass, Math.cos(a) * 0.3, gy + 0.09, Math.sin(a) * 0.3, { seg: 4, ink: false })); }
      g.add(tor(0.3, 0.008, C.brass, 0, gy + 0.14, 0, { rx: PI / 2, ts: 32 }));
      const ty = gy + 0.04, th = 0.62;
      const tw = tmat('courtrai', tx('courtrai', 64, 128, (x, w, h) => { x.fillStyle = '#b08d3c'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a2a0a'; [[16, 20], [40, 20], [16, 70], [40, 70]].forEach(([a, b]) => { x.fillRect(a, b, 9, 30); x.beginPath(); x.arc(a + 4.5, b, 4.5, PI, 0); x.fill(); }); }));
      g.add(B(0.3, th, 0.3, null, 0, ty + th / 2, 0, { mat: tw }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(cone(0.03, 0.16, C.brass, sx * 0.15, ty + th + 0.08, sz * 0.15, { seg: 6 })));
      const pt = ty + th;
      g.add(Y(0.17, 0.17, 0.03, C.brassD, 0, pt + 0.015, 0, { seg: 20 }));
      g.add(tor(0.16, 0.006, C.brass, 0, pt + 0.1, 0, { rx: PI / 2, ts: 24 }));
      for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2; g.add(Y(0.004, 0.004, 0.08, C.brass, Math.cos(a) * 0.16, pt + 0.065, Math.sin(a) * 0.16, { seg: 4, ink: false })); }
      g.add(tor(0.07, 0.008, C.brass, 0, pt + 0.2, 0, { arc: PI, ts: 12 }));
      g.add(lathe([[0, 0.07], [0.02, 0.068], [0.03, 0.05], [0.035, 0.02], [0.045, 0], [0.04, 0.004], [0.03, 0.02], [0, 0.06]], C.bronze, 0, pt + 0.1, 0, { seg: 14, edges: false }));
      const boy = childFigure(true, !!o.strike, true); boy.position.set(0.1, pt + 0.03, 0); boy.rotation.y = -PI / 2; g.add(boy);
      const girl = childFigure(false, false, false); girl.position.set(-0.1, pt + 0.03, 0); girl.rotation.y = PI / 2; g.add(girl);
      return g;
    },
  });

  R('xavier-child-figure', {
    name: '종 치는 동자 인형(오른팔 = 사비에르 성인 성유물함)', room: '古代時計室', kind: 'hand', size: [0.13, 0.31, 0.11],
    desc: '원작 四-二·七-一·七-二: 人形時計 탑 위의 하를럼풍 남자 童子. 篆刻: 1587년 고아의 耶蘇会 聖パウロ会堂에서 聖フランシスコ・シャヴィエル上人의 腸丸을 받아 遺物筐에 넣어 "童子の片腕"으로 삼았다 — "シャビエル上人の右手が振り下されると、同時にこの鉄扉が…開かれた". 고증 추정: 확대 관찰용으로 받침째 떼어 낸 높이 0.22m 인형(×1.3), 놋쇠 팔에 수정 작은 창. 상태: o.raised 면 망치를 든 오른팔이 올라가 있다.',
    build: (o = {}) => {
      const g = grp(B(0.12, 0.02, 0.09, C.brassD, 0, 0.01, 0, { t: 0.002 }));
      const f = childFigure(true, !!o.raised, true); f.scale.set(1.3, 1.3, 1.3); f.position.y = 0.02; g.add(f);
      return g;
    },
  });

  R('music-cylinder', {
    name: '인형 시계의 오르골 원통(가시 원통)', room: '古代時計室', kind: 'hand', size: [0.24, 0.06, 0.06],
    desc: '원작 四-二·七-二: 人形時計 관음개 속 오르골의 회전 원통. 法水의 실연 — 報時 장치에서 떼어 낸 원통의 무수한 가시 하나에 실 끝을 묶어, 바깥에서 문자반을 돌려 잠그는 동안 우→좌 전환점마다 실이 다른 가시에 걸려 3회 조작이 "기록"되고, 다시 연결하면 정각에 태엽이 풀려 역회전해 문을 연다. 고증 추정: 길이 18cm·지름 5cm 놋쇠 원통, 끝에 톱니바퀴와 굴대. 상태: o.thread 면 가시에 묶인 실이 감겨 있다.',
    build: (o = {}) => {
      const g = grp(); const y = 0.03;
      const pins = tmat('cyl-pins', tx('cyl-pins', 256, 64, (x, w, h) => { x.fillStyle = '#b08d3c'; x.fillRect(0, 0, w, h); const r = rnd(101); x.fillStyle = '#3a2a0a'; for (let i = 0; i < 240; i++) x.fillRect(r() * w, r() * h, 2, 2); }));
      g.add(M(new THREE.CylinderGeometry(0.025, 0.025, 0.18, 20), pins, 0, y, 0, { rz: PI / 2 }));
      g.add(Y(0.004, 0.004, 0.24, C.iron, 0, y, 0, { rz: PI / 2, seg: 6 }));
      g.add(Y(0.03, 0.03, 0.008, C.brassD, 0.094, y, 0, { rz: PI / 2, seg: 24 }));
      const r = rnd(103); for (let i = 0; i < 14; i++) { const a = r() * PI * 2, px = -0.08 + r() * 0.16; g.add(B(0.0015, 0.004, 0.0015, C.silver, px, y + Math.cos(a) * 0.027, Math.sin(a) * 0.027, { ink: false, rx: a })); }
      if (o.thread) { g.add(tor(0.0265, 0.0007, 0xe8e0d0, 0.02, y, 0, { ry: PI / 2, ts: 24, arc: PI * 1.6 })); g.add(rod([0.02, y + 0.027, 0], [0.02, y + 0.03, 0.15], 0.0007, 0xe8e0d0)); }
      return g;
    },
  });

  R('long-pendulum-clock', {
    name: '긴 판 진자의 고대 추시계', room: '古代時計室', kind: 'floor', size: [0.55, 2.3, 0.32],
    desc: '원작 四-二: 좌우 벽가에 기묘한 고대 시계가 줄지어, 바깥빛이 어둠과 섞이는 곳에 문자반 유리가 비늘처럼 빛나고 긴 短冊振子가 맥박처럼 명멸한다. 각기 다른 초침 소리. 重錘식 20여 개. 고증 추정: 17~18세기형 오크 롱케이스(높이 2.3m), 유리창 너머 띠 모양 긴 진자와 추 두 개, 놋쇠 문자반에 바늘 하나. 상태: o.swing(라디안)만큼 진자가 기운다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.55, 0.32, 0.32, C.oakD, 0, 0.16, 0, { t: 0.004 }));
      g.add(B(0.42, 1.4, 0.26, C.oak, 0, 1.02, 0, { t: 0.004 }));
      g.add(B(0.3, 1.1, 0.01, null, 0, 1.05, 0.131, { mat: GLASS, ink: false }));
      g.add(B(0.3, 1.12, 0.01, null, 0, 1.05, -0.05, { mat: DARK, ink: false }));
      const pend = grp(B(0.025, 0.95, 0.004, C.brass, 0, -0.47, 0, { ink: false }), Y(0.06, 0.06, 0.012, C.brass, 0, -0.95, 0, { rx: PI / 2, seg: 18 }));
      pend.position.set(0, 1.62, 0.06); pend.rotation.z = o.swing || 0; g.add(pend);
      [-0.08, 0.08].forEach((x, i) => { g.add(Y(0.025, 0.025, 0.16, C.lead, x, 1.25 - i * 0.2, 0.0, { seg: 10 })); g.add(rod([x, 1.33 - i * 0.2, 0], [x, 1.68, 0], 0.001, C.hemp)); });
      g.add(B(0.5, 0.52, 0.3, C.oakD, 0, 1.98, 0, { t: 0.004 }));
      const dial = tmat('old-dial', tx('old-dial', 128, 128, (x, w, h) => { x.fillStyle = '#c8a860'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2a10'; x.lineWidth = 2; x.beginPath(); x.arc(64, 64, 52, 0, 7); x.stroke(); x.beginPath(); x.arc(64, 64, 38, 0, 7); x.stroke(); ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, k) => { const a = (k / 12) * PI * 2 - PI / 2; textLines(x, [s], 64 + Math.cos(a) * 45, 64 + Math.sin(a) * 45, 0, 'bold 10px serif', '#2a1a08'); }); x.strokeStyle = '#1a1208'; x.lineWidth = 4; x.beginPath(); x.moveTo(64, 64); x.lineTo(84, 34); x.stroke(); }));
      g.add(plane(0.36, 0.36, dial, 0, 1.98, 0.151));
      [-0.18, 0, 0.18].forEach((x) => g.add(S(0.035, C.brass, x, 2.27, 0)));
      return g;
    },
  });

  R('clock-vitrine', {
    name: '고대 시계 진열장(모래시계·기름시계·불끈시계·해시계·물시계·바이킹선 시계)', room: '古代時計室', kind: 'floor', size: [1.2, 1.9, 0.5],
    desc: '원작 四-二: 칼데아 ロッサス 해시계, 트레미조 이집트 왕과 신들을 새긴 クテシビウス형 물시계, 호엔슈타우펜 가문 문장의 디아볼로형 모래시계, 油時計·火繩時計(ピヤリ・パシャ 전리품, 기즈공 앙리 헌상품), 거대한 바이킹선 옆구리의 시계·七曜円(머천트 어드벤처러스사가 윌리엄 세실 경에게) 등. 고증 추정: 이 중 작은 것들을 모아 둔 유리 진열장(1.2×1.9m, 3단), 축소 견본과 이름표. 상태: o.open 이면 앞 유리문이 열린다.',
    build: (o = {}) => {
      const g = grp(); const W = 1.2, D = 0.5;
      g.add(B(W, 0.4, D, C.oakD, 0, 0.2, 0, { t: 0.004 }));
      g.add(B(W, 0.06, D, C.oakD, 0, 1.87, 0, { t: 0.004 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.04, 1.44, 0.04, C.oakD, sx * (W / 2 - 0.02), 1.12, sz * (D / 2 - 0.02))));
      [-1, 1].forEach((s) => g.add(B(0.005, 1.44, D - 0.06, null, s * (W / 2 - 0.02), 1.12, 0, { mat: GLASS, ink: false })));
      g.add(B(W - 0.06, 1.44, 0.005, null, 0, 1.12, -D / 2 + 0.02, { mat: GLASS, ink: false }));
      [0.42, 0.9, 1.38].forEach((y) => g.add(B(W - 0.08, 0.02, D - 0.06, C.oak, 0, y, 0, { t: 0.002 })));
      const s1 = 0.43, s2 = 0.91, s3 = 1.39;
      // 디아볼로형 모래시계
      g.add(cone(0.06, 0.12, null, -0.35, s1 + 0.07 + 0.06, 0, { mat: GLASS, ink: false })); g.add(cone(0.06, 0.12, null, -0.35, s1 + 0.07 + 0.18, 0, { mat: GLASS, ink: false, rx: PI }));
      g.add(cone(0.04, 0.05, 0xd8b878, -0.35, s1 + 0.04, 0, { ink: false }));
      [-1, 1].forEach((s) => g.add(Y(0.006, 0.006, 0.26, C.brass, -0.35 + s * 0.065, s1 + 0.13, 0, { seg: 6 })));
      g.add(Y(0.075, 0.075, 0.015, C.brass, -0.35, s1 + 0.27, 0, { seg: 16 }));
      // 油時計
      g.add(Y(0.05, 0.06, 0.02, C.brass, 0, s1 + 0.01, 0, { seg: 14 })); g.add(Y(0.008, 0.008, 0.1, C.brass, 0, s1 + 0.07, 0));
      g.add(Y(0.035, 0.035, 0.12, null, 0, s1 + 0.18, 0, { mat: GLASS, ink: false })); g.add(Y(0.03, 0.03, 0.07, 0xc8a030, 0, s1 + 0.155, 0, { ink: false }));
      // 火繩時計(향 끈 시계)
      g.add(B(0.26, 0.02, 0.12, C.kuro, 0.33, s1 + 0.01, 0, { t: 0.002 })); g.add(tor(0.04, 0.005, 0x6a5a3a, 0.33, s1 + 0.025, 0, { rx: PI / 2, ts: 20 }));
      // 해시계
      g.add(Y(0.1, 0.1, 0.02, C.limeD, -0.3, s2 + 0.01, 0, { seg: 18 })); g.add(ext(shape([[0, 0], [0.08, 0], [0, 0.06]]), 0.004, C.brass, -0.3, s2 + 0.05, 0, { ry: PI / 2 }));
      // 바이킹선 시계(축소)
      g.add(ext(shape([[-0.18, 0.06], [-0.12, 0], [0.12, 0], [0.18, 0.06], [0.14, 0.05], [-0.14, 0.05]]), 0.08, 0x5a3a22, 0.2, s2 + 0.04, 0));
      g.add(Y(0.03, 0.03, 0.006, 0xd8c48a, 0.2, s2 + 0.05, 0.043, { rx: PI / 2, seg: 16 }));
      g.add(Y(0.004, 0.004, 0.2, C.oakD, 0.2, s2 + 0.18, 0)); g.add(B(0.14, 0.1, 0.004, 0xa83a2a, 0.2, s2 + 0.2, 0, { ink: false }));
      // クテシビウス형 물시계(축소)
      g.add(Y(0.06, 0.06, 0.24, null, 0, s3 + 0.12, 0, { mat: GLASS, ink: false })); g.add(Y(0.055, 0.055, 0.1, null, 0, s3 + 0.05, 0, { mat: WATER, ink: false }));
      g.add(Y(0.008, 0.008, 0.3, C.brass, 0.08, s3 + 0.15, 0)); g.add(S(0.02, C.gilt, 0, s3 + 0.12, 0));
      const lab = tmat('vit-label', tx('vit-label', 64, 24, (x, w, h) => { x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h); scrawl(x, 6, h / 2, 50, 111, '#2a2018', 1.5); }));
      [[-0.35, s1], [0, s1], [0.33, s1], [-0.3, s2], [0.2, s2], [0, s3]].forEach(([x, y]) => g.add(flat(0.07, 0.025, lab, x, y + 0.002, 0.17)));
      const door = grp(B(W - 0.06, 1.44, 0.005, null, (W - 0.06) / 2, 0, 0, { mat: GLASS, ink: false }), B(0.02, 1.44, 0.02, C.oakD, W - 0.07, 0, 0), B(0.02, 1.44, 0.02, C.oakD, 0, 0, 0));
      door.position.set(-W / 2 + 0.03, 1.12, D / 2 - 0.02); door.rotation.y = o.open ? -1.2 : 0; g.add(door);
      return g;
    },
  });

  R('long-chest', {
    name: '긴 궤(쓰타코가 누워 있던 긴 캐비닛)', room: '古代時計室', kind: 'floor', size: [1.94, 0.73, 0.62],
    desc: '원작 四-二·七-二: 안쪽 長櫃 위에 津多子가 두 손을 가슴에 모으고 길게 누워 있었다 — 얼굴만 빼고 毛布로 미라처럼 감겨, 抱水クロラール로 깊이 잠든 채(살아 있음). 범인에게 죽일 뜻은 없었다(창만 열면 동사할 방에서 담요로 감쌈). 진상은 라듐을 훔친 津多子의 자작. 사람은 만들지 않고 개켜진 담요와 베개만 둔다. 고증 추정: 1.9×0.6×0.62m 오크 궤, 무쇠 띠와 들손. 상태: o.blanket === false 면 담요가 없다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(1.9, 0.56, 0.6, C.oakD, 0, 0.3, 0, { t: 0.005 }));
      [-0.8, -0.3, 0.3, 0.8].forEach((x) => g.add(B(0.05, 0.58, 0.62, C.iron, x, 0.3, 0, { t: 0.002 })));
      g.add(B(1.92, 0.06, 0.62, C.oak, 0, 0.61, 0, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(tor(0.05, 0.008, C.iron, s * 0.96, 0.4, 0, { ry: PI / 2, arc: PI, rz: PI, ts: 12 })));
      [[-0.95, 0.04], [0.95, 0.04]].forEach(([x, h]) => g.add(B(0.06, h, 0.06, C.iron, x * 0.95, h / 2, 0.25)));
      if (o.blanket !== false) {
        g.add(B(0.62, 0.08, 0.46, 0x6a6a62, 0.35, 0.68, 0, { t: 0.003 }));
        g.add(B(0.6, 0.012, 0.44, 0x8a2a2a, 0.35, 0.69, 0.0, { ink: false }));
        g.add(B(0.38, 0.09, 0.3, 0xe8e4dc, -0.7, 0.685, 0, { t: 0.003 }));
      }
      return g;
    },
  });

  // =====================================================================
  // 방 8. 武具室
  // =====================================================================
  R('sash-window-bubble', {
    name: '18세기 말 2단 오르내리창(기포 유리, 주석 입힌 잔 장식, 덧문)', room: '武具室', kind: 'wall', size: [1.5, 2.9, 0.31],
    desc: '원작 五-二·七-二: 武具室 창 2개는 다른 곳과 달리 18세기 말 二段上下式. 안쪽 유리 위쪽에 焼泡(기포)가 있고 바깥 창틀에 錫張り 잔(盞) 모양 刳り飾り — 햇빛이 기포에서 한 번, 주석 잔에서 또 한 번 모여 시위 근처 벽돌에 초점을 맺는다. 그 바깥은 창살을 수평으로 둔 채 반쯤 열린 鎧扉(화살이 박힌 곳, 창유리엔 분수 물방울). 고증 추정: 창 1.2×2.6m(창턱 0.75), 6×6칸 창살, 玄武岩 문틀. 상태: o.open 이면 아래 창이 0.6m 올라간다, o.focus 면 기포에서 들어오는 햇빛 줄기와 초점, o.drops 면 창유리에 물방울.',
    build: (o = {}) => {
      const g = grp(); const W = 1.2, H = 2.6, sill = 0.75;
      g.add(B(W + 0.3, 0.12, 0.3, C.basaltL, 0, sill - 0.06, 0.15, { t: 0.005 }));
      [-1, 1].forEach((s) => g.add(B(0.15, H, 0.16, C.basalt, s * (W / 2 + 0.075), sill + H / 2, 0.08, { t: 0.005 })));
      g.add(B(W + 0.3, 0.18, 0.16, C.basalt, 0, sill + H + 0.09, 0.08, { t: 0.005 }));
      const louv = tmat('half-louvre', tx('half-louvre', 64, 256, (x, w, h) => { x.fillStyle = '#c8d4dc'; x.fillRect(0, 0, w, h); for (let i = 0; i < h; i += 14) { x.fillStyle = '#4a3e30'; x.fillRect(0, i, w, 5); } }));
      g.add(plane(W - 0.02, H - 0.02, louv, 0, sill + H / 2, 0.012));
      [-0.4, 0.4].forEach((x) => g.add(lathe([[0.0, 0], [0.03, 0.005], [0.04, 0.03], [0.035, 0.04]], C.tin, x, sill + H - 0.12, 0.03, { seg: 12 })));
      const sash = (zz, y0, glassBubble) => {
        const s = grp(); const sh = H / 2;
        [0.02, sh - 0.02].forEach((y) => s.add(B(W - 0.02, 0.04, 0.04, 0xe0dccc, 0, y, 0, { t: 0.002 })));
        [-1, 1].forEach((k) => s.add(B(0.04, sh, 0.04, 0xe0dccc, k * (W / 2 - 0.03), sh / 2, 0, { t: 0.002 })));
        [1, 2].forEach((k) => s.add(B(0.016, sh, 0.02, 0xe0dccc, -W / 2 + k * W / 3, sh / 2, 0, { ink: false })));
        s.add(B(W - 0.04, 0.016, 0.02, 0xe0dccc, 0, sh / 2, 0, { ink: false }));
        s.add(plane(W - 0.06, sh - 0.06, GLASS, 0, sh / 2, 0));
        if (glassBubble) s.add(S(0.009, 0xffffff, -0.25, sh - 0.14, 0.004, { ink: false }));
        if (o.drops) for (let i = 0; i < 12; i++) s.add(S(0.004, 0xd8e8f0, -0.5 + (i * 0.083), 0.2 + (i % 4) * 0.25, 0.006, { ink: false }));
        s.position.set(0, y0, zz); return s;
      };
      g.add(sash(0.06, sill + H / 2, false));
      g.add(sash(0.11, sill + (o.open ? 0.6 : 0), true));
      if (o.focus) {
        const by = sill + (o.open ? 0.6 : 0) + H / 2 - 0.14;
        g.add(rod([-0.25, by, 0.115], [-1.2, by - 0.4, 1.6], 0.012, null, { mat: new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.4, depthWrite: false }), ink: false }));
        g.add(T.glow(0xfff6d0, 0.03, 0.03, 0.03, -1.2, by - 0.4, 1.6));
      }
      return g;
    },
  });

  R('stone-table', {
    name: '무구실의 큰 돌 탁자', room: '武具室', kind: 'floor', size: [1.8, 0.78, 0.9],
    desc: '원작 五-二: 가구는 거대한 石卓과 天蓋 없는 背長椅子 하나뿐. クリヴォフ는 오후 햇볕을 받으며 창가 石卓에서 책을 읽다가 등 뒤의 火術弩에 저격당했다. 法水는 압수한 火術弩의 本弭를 이 탁자에 내리쳐 시위 속의 흰 가루(타 버린 라미)를 쏟았다. 고증 추정: 玄武岩 1.8×0.9m, 두께 12cm 판과 받침 둘.',
    build: () => {
      const g = grp();
      g.add(B(1.8, 0.12, 0.9, C.basaltL, 0, 0.72, 0, { t: 0.006 }));
      g.add(B(1.7, 0.04, 0.8, C.basalt, 0, 0.64, 0, { ink: false }));
      [-1, 1].forEach((s) => { g.add(B(0.3, 0.6, 0.6, C.basalt, s * 0.6, 0.34, 0, { t: 0.006 })); g.add(B(0.4, 0.06, 0.7, C.basaltL, s * 0.6, 0.03, 0, { t: 0.004 })); });
      g.add(B(0.9, 0.12, 0.2, C.basalt, 0, 0.2, 0, { t: 0.004 }));
      return g;
    },
  });

  R('high-back-chair', {
    name: '천개 없는 등 높은 의자', room: '武具室', kind: 'floor', size: [0.63, 1.76, 0.56],
    desc: '원작 五-二: 武具室의 天蓋 없는 背長椅子(バルダキン). クリヴォフ는 창을 정면으로, 의자 등을 문 쪽으로 앉아 있어 범인을 보지 못했다. 고증 추정: 오크 고딕풍 높은 등받이(1.65m), 꼭대기 조각 꽃장식, 팔걸이.',
    build: () => {
      const g = grp();
      g.add(B(0.6, 0.06, 0.52, C.oak, 0, 0.48, 0.02, { t: 0.004 }));
      [[-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(B(0.06, 0.48, 0.06, C.oakD, sx * 0.27, 0.24, sz * 0.23)));
      [-1, 1].forEach((s) => g.add(B(0.07, 1.62, 0.07, C.oakD, s * 0.28, 0.81, -0.24, { t: 0.004 })));
      g.add(B(0.5, 1.0, 0.04, C.oak, 0, 1.05, -0.24, { t: 0.003 }));
      const lin = tmat('linenfold', tx('linenfold', 64, 128, (x, w, h) => { x.fillStyle = '#5a4028'; x.fillRect(0, 0, w, h); for (let i = 6; i < w; i += 12) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(i, 10, 3, h - 20); x.fillStyle = 'rgba(255,230,190,.15)'; x.fillRect(i + 4, 10, 3, h - 20); } }));
      g.add(plane(0.44, 0.9, lin, 0, 1.05, -0.218));
      g.add(B(0.62, 0.08, 0.08, C.oakD, 0, 1.6, -0.24, { t: 0.004 }));
      [-1, 0, 1].forEach((i) => g.add(cone(0.035, 0.12, C.oakD, i * 0.25, 1.7, -0.24, { seg: 6 })));
      [-1, 1].forEach((s) => { g.add(B(0.06, 0.04, 0.46, C.oakD, s * 0.28, 0.75, 0.0)); g.add(B(0.05, 0.25, 0.05, C.oakD, s * 0.28, 0.62, 0.22)); });
      return g;
    },
  });

  R('fire-crossbow', {
    name: '핀란드식 불화살 쇠뇌(벽의 평두 못 3개)', room: '武具室', kind: 'wall', size: [0.93, 0.93, 0.11],
    desc: '원작 五-二·七-一(fig44)·七-二: 전장 3척, 화약 묶은 鬼箭을 쏘아 요새를 불태우는 무기. 꼰 끈 시위를 중앙 把手까지 당기고, 발사는 把手를 옆으로 눕히는 13세기쯤의 유치한 장치. 화살을 메긴 채 약간 위로, 창 쪽으로 촉을 향해 가슴 높이에 平頭 못 3개(시위 꼰 매듭 2곳 + 把手 바로 아래)로 걸려 있었다. 시위 속에 길이가 다른 라미 꼰줄 2가닥을 표주박형(∪/∩)으로 숨겨, 햇빛 초점에 짧은 가닥이 끊기면 활이 벽에서 벌어지고(약 20°) 마지막 가닥이 끊기면 발사, 반동으로 활은 바닥에. 고증 추정: 활채 0.91m(물푸레나무와 뿔), 개머리 0.7m, 중심 높이 1.3m. 상태: o.fired 면 화살이 없고 활이 벽에서 20° 벌어진다, o.ramie 면 시위 속 흰 라미 두 가닥이 보인다.',
    build: (o = {}) => {
      const g = grp(); const y = 1.3, z = 0.06;
      [[0.24, y + 0.44], [0.24, y - 0.44], [-0.05, y - 0.06]].forEach(([x, yy]) => { g.add(Y(0.01, 0.01, 0.01, C.iron, x, yy, 0.005, { rx: PI / 2, seg: 8 })); g.add(Y(0.003, 0.003, 0.06, C.iron, x, yy, 0.03, { rx: PI / 2, seg: 4, ink: false })); });
      const bow = grp();
      bow.add(B(0.7, 0.05, 0.05, C.oak, 0, 0, 0, { t: 0.003 }));
      bow.add(B(0.05, 0.1, 0.04, C.oakD, -0.05, -0.06, 0, { t: 0.002 }));
      bow.add(rod([0.28, 0, 0], [0.24, 0.45, 0], 0.016, 0x8a6a3a));
      bow.add(rod([0.28, 0, 0], [0.24, -0.45, 0], 0.016, 0x8a6a3a));
      [0.45, -0.45].forEach((yy) => bow.add(S(0.014, 0xd8c8a8, 0.24, yy, 0)));
      bow.add(rod([0.24, 0.44, 0.0], [-0.03, 0.0, 0.0], 0.004, C.hemp));
      bow.add(rod([0.24, -0.44, 0.0], [-0.03, 0.0, 0.0], 0.004, C.hemp));
      if (o.ramie) [0.004, -0.004].forEach((d) => { bow.add(rod([0.2, 0.37 + d, 0.006], [0.02, 0.06 + d, 0.006], 0.0016, 0xf0ece0)); bow.add(rod([0.2, -0.37 + d, 0.006], [0.02, -0.06 + d, 0.006], 0.0016, 0xf0ece0)); });
      if (!o.fired) {
        bow.add(Y(0.011, 0.011, 0.56, 0x6a5a3a, 0.24, 0.0, 0.035, { rz: PI / 2, seg: 8 }));
        [0, 1, 2, 3].forEach((k) => bow.add(cone(0.008, 0.06, C.bronze, 0.55, 0.0 + (k % 2 ? 0.01 : -0.01), 0.035 + (k > 1 ? 0.01 : -0.01), { rz: -PI / 2, seg: 4 })));
      }
      bow.position.set(0.1, y, z);
      if (o.fired) { bow.rotation.y = -0.35; bow.position.z = 0.18; }
      g.add(bow);
      return g;
    },
  });

  R('ogre-arrow', {
    name: '도깨비 화살(청동 4갈래 촉, 황새 깃)', room: '武具室', kind: 'hand', size: [0.78, 0.1, 0.06],
    desc: '원작 五-二: 화살대 2cm 남짓, 촉은 청동제 4갈래, 깃은 황새(鴻) 깃털 矢筈. 머리를 스치며 머리카락을 꿰고 クリヴォフ를 매단 채 창 鎧扉 창살 사이에 단단히 박혔다 — 활·화살 모두 지문은커녕 손댄 흔적도 없다. 사람은 만들지 않고 화살 끝에 붉은 머리카락 몇 가닥만(설계서 0절). 고증 추정: 길이 0.75m. 상태: o.hair === false 면 머리카락이 없다.',
    build: (o = {}) => {
      const g = grp(); const y = 0.05;
      g.add(Y(0.011, 0.011, 0.6, 0x7a6a4a, -0.02, y, 0, { rz: PI / 2, seg: 10 }));
      g.add(Y(0.014, 0.012, 0.05, C.bronze, 0.3, y, 0, { rz: PI / 2, seg: 8 }));
      [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([a, b]) => g.add(rod([0.32, y + a * 0.006, b * 0.006], [0.37, y + a * 0.022, b * 0.022], 0.004, C.bronze)));
      g.add(cone(0.01, 0.05, C.bronze, 0.355, y, 0, { rz: -PI / 2, seg: 6 }));
      [0, 2.1, 4.2].forEach((a) => g.add(B(0.12, 0.002, 0.024, 0xd8d4c8, -0.26, y + Math.sin(a) * 0.022, Math.cos(a) * 0.022, { rx: a, ink: false })));
      g.add(Y(0.012, 0.012, 0.02, C.kuro, -0.33, y, 0, { rz: PI / 2, seg: 8 }));
      if (o.hair !== false) for (let i = 0; i < 6; i++) g.add(rod([-0.34, y + 0.005 * (i - 3), 0], [-0.38 - (i % 3) * 0.01, y + 0.02 * (i - 2.5), 0.02 * Math.sin(i)], 0.0008, 0xa8422a, { ink: false }));
      return g;
    },
  });

  R('ramie-cord', {
    name: '라미(모시) 꼰줄 2가닥(표주박형 ∪/∩)', room: '武具室', kind: 'hand', size: [0.5, 0.01, 0.08],
    desc: '원작 七-二: 火術弩 시위 속에 숨긴 길이가 다른 라미 꼰줄 2가닥 — ∪/∩ 표주박형으로 짜 넣고 짧은 쪽으로 시위를 미리 줄여 둔다(줄였다 풀면 당겨 쏜 것과 같은 효과). 라미는 토륨·세륨 용액에 담그면 가스등 맨틀 재료가 될 만큼 질기지만 약한 열에도 변질되어 흰 가루가 된다. 고증 추정: 꼰 삼끈 시위 0.5m 한 토막과 흰 라미 두 가닥. 상태: o.burnt 면 두 가닥이 끊겨 흰 가루가 쏟아져 있다.',
    build: (o = {}) => {
      const g = grp(); const y = 0.008;
      for (let k = 0; k < 3; k++) { let prev = null; for (let i = 0; i <= 10; i++) { const x = -0.25 + i * 0.05, p = [x, y + Math.sin(i * 1.3 + k * 2.1) * 0.003, Math.cos(i * 1.3 + k * 2.1) * 0.003]; if (prev) g.add(rod(prev, p, 0.0022, C.hemp, { seg: 5, ink: false })); prev = p; } }
      if (!o.burnt) {
        g.add(tor(0.025, 0.0015, 0xf0ece0, -0.05, y, 0.012, { rx: PI / 2, arc: PI, ts: 12 }));
        g.add(tor(0.025, 0.0015, 0xf0ece0, 0.05, y, -0.012, { rx: -PI / 2, arc: PI, ts: 12 }));
      } else {
        g.add(S(0.022, 0xf4f2ec, 0.0, 0.004, 0.02, { s: [1.4, 0.25, 1], ink: false }));
        [-0.06, 0.04].forEach((x) => g.add(rod([x, y, 0.012], [x + 0.015, y, 0.03], 0.0015, 0xf0ece0)));
      }
      return g;
    },
  });

  R('weapon-wall', {
    name: '무구실 벽의 무구 진열(창·도끼·검·방패·바이킹 투구)', room: '武具室', kind: 'wall', size: [3.6, 2.96, 0.23],
    desc: '원작 五-二: 벽에 각 시대 무구 — 모르가르텐 전쟁기 投石機, 屯田兵 乗入梯子, 元代 投火機, 手砲用 鞍形楯 등 방패 12~13개, テオドシウス 鉄鞭, アラゴン 戦槌, ゲルマン 連枷, ノルマン 大身鎗~16세기 鎗 10여 종, 歩兵用 戦斧, 각 시대 サーベル, 초기 手砲. 물소 뿔과 바다표범이 달린 바이킹풍 투구 옆 벽에 어울리지 않는 빈 공간. 고증 추정: 폭 3.6m 벽 한 구간에 오크 걸이대 두 줄, 그중 대표 무구.',
    build: () => {
      const g = grp();
      [1.2, 2.6].forEach((y) => g.add(B(3.6, 0.1, 0.04, C.oakD, 0, y, 0.02, { t: 0.003 })));
      [-1.6, -1.35, -1.1, 1.1, 1.35, 1.6].forEach((x, i) => {
        g.add(Y(0.016, 0.016, 2.7, C.oakD, x, 1.7, 0.08, { seg: 6 }));
        if (i === 2) g.add(ext(shape([[0, 0], [0.18, 0.06], [0.18, 0.28], [0, 0.22]]), 0.01, C.ironL, x + 0.09, 2.75, 0.08));
        g.add(cone(0.03, i % 2 ? 0.28 : 0.2, C.ironL, x, 3.12 + (i % 2 ? 0.04 : 0), 0.08, { seg: 4 }));
      });
      [[-0.3, 0.6], [0.3, -0.6]].forEach(([x, rz]) => g.add(rod([x - Math.sin(rz) * 0.45, 2.0 - Math.cos(rz) * 0.45, 0.06], [x + Math.sin(rz) * 0.45, 2.0 + Math.cos(rz) * 0.45, 0.06], 0.008, 0xb8bcc0)));
      g.add(Y(0.11, 0.11, 0.02, C.iron, -0.7, 0.8, 0.03, { rx: PI / 2, seg: 20 }));
      g.add(S(0.03, C.brass, -0.7, 0.8, 0.045));
      g.add(ext(shape([[-0.2, 0.3], [0.2, 0.3], [0.2, 0.0], [0, -0.3], [-0.2, 0.0]]), 0.03, 0x6a2a22, 0.0, 0.75, 0.03));
      g.add(ext(shape([[-0.15, 0.35], [0.15, 0.35], [0, -0.4]]), 0.03, 0x2a3a5a, 0.65, 0.72, 0.03));
      g.add(B(0.36, 0.5, 0.03, 0x5a4a32, -1.25, 0.6, 0.03, { t: 0.003 }));
      g.add(B(0.04, 0.55, 0.04, C.oakD, 0.0, 1.7, 0.06));
      g.add(B(0.12, 0.08, 0.08, C.iron, 0.0, 2.0, 0.08, { t: 0.003 }));
      g.add(rod([0.45, 1.5, 0.06], [0.45, 1.95, 0.06], 0.012, C.oakD));
      for (let i = 0; i < 4; i++) g.add(tor(0.018, 0.004, C.iron, 0.45, 1.47 - i * 0.03, 0.06, { ts: 8 }));
      g.add(S(0.05, C.iron, 0.45, 1.32, 0.07));
      // 바이킹풍 투구와 빈 걸이
      g.add(B(0.16, 0.04, 0.12, C.oakD, -0.4, 2.62, 0.08));
      g.add(M(new THREE.SphereGeometry(0.11, 14, 8, 0, PI * 2, 0, PI / 2), C.ironL, -0.4, 2.66, 0.12, { edges: false }));
      [-1, 1].forEach((s) => { g.add(rod([-0.4 + s * 0.09, 2.72, 0.12], [-0.4 + s * 0.2, 2.86, 0.12], 0.018, 0xd8ccb0)); g.add(cone(0.012, 0.08, 0xd8ccb0, -0.4 + s * 0.22, 2.92, 0.12, { seg: 6 })); });
      g.add(S(0.04, 0x5a5a52, -0.4, 2.8, 0.12, { s: [1.6, 0.8, 1] }));
      g.add(B(0.16, 0.04, 0.12, C.oakD, 0.2, 2.62, 0.08));
      g.add(Y(0.008, 0.008, 0.02, C.iron, 0.2, 2.7, 0.05, { rx: PI / 2 }));
      return g;
    },
  });

  R('maximilian-armor', {
    name: '막시밀리안식 홈줄 판금 갑옷(구석의 기마 갑옷)', room: '武具室', kind: 'floor', size: [0.7, 1.97, 0.5],
    desc: '원작 五-二: ヌーシャテル·マキシミリアン·ファルネス·バイヤール형 甲冑. 熊城: 자연 발사였다면 화살은 벽과 평행으로 날아 구석의 기마 갑옷에 맞았을 것. 고증 추정: 16세기 초 막시밀리안식 홈줄(fluted) 갑옷을 받침대 위에 세움(높이 1.97m).',
    build: () => {
      const g = grp();
      g.add(B(0.7, 0.1, 0.5, C.oakD, 0, 0.05, 0, { t: 0.004 }));
      g.add(Y(0.02, 0.02, 1.0, C.iron, 0, 0.6, -0.12));
      const a = euroArmor(0x9aa0a4, 0x5a5e62, fluteTex()); a.position.y = 0.1; g.add(a);
      return g;
    },
  });

  // =====================================================================
  // 방 9. 図書室·書庫 / 2층 뒤쪽 방들 / 裏庭
  // =====================================================================
  R('caryatid-column', {
    name: '채광층의 이오니아식 여인상 기둥', room: '図書室', kind: 'floor', size: [0.6, 2.18, 0.45],
    desc: '원작 三-二: 図書室 벽 위층을 둘러싼 採光層(クリアストーリー)에 늘어선 이오니아식 女像柱가 천장 迫持를 머리로 받친다. 채광층 빛이 천장화 「ダナエの金雨受胎」를 생동시킨다. 고증 추정: 乳白大理石 2.2m, 이오니아 소용돌이 주두, 서가 처마(+5.0m) 위에 놓는다.',
    build: () => {
      const g = grp(); const m = C.marble;
      g.add(B(0.5, 0.15, 0.45, C.marbleV, 0, 0.075, 0, { t: 0.004 }));
      g.add(lathe([[0.2, 0], [0.19, 0.4], [0.16, 0.9], [0.15, 1.2], [0.17, 1.4], [0.12, 1.55], [0.06, 1.62]], m, 0, 0.15, 0, { seg: 16 }));
      for (let k = 0; k < 6; k++) g.add(B(0.012, 1.0, 0.012, C.marbleV, Math.cos(k * 0.5 - 1.2) * 0.18, 0.7, 0.04 + Math.sin(k * 0.5 - 1.2) * 0.06, { ink: false }));
      g.add(Y(0.04, 0.045, 0.1, m, 0, 1.82, 0));
      g.add(S(0.095, m, 0, 1.92, 0.01, { s: [0.9, 1.1, 1] }));
      [-1, 1].forEach((s) => g.add(Y(0.035, 0.03, 0.55, m, s * 0.17, 1.38, 0.03, { rz: s * 0.08 })));
      g.add(lathe([[0.1, 0], [0.16, 0.06], [0.2, 0.08]], m, 0, 2.0, 0, { seg: 16 }));
      g.add(B(0.6, 0.1, 0.45, C.marbleV, 0, 2.13, 0, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(tor(0.05, 0.015, m, s * 0.25, 2.05, 0.0, { ry: PI / 2, ts: 14 })));
      return g;
    },
  });

  R('panelled-bookcase', {
    name: '곤다르도풍 판넬 붙박이 서가(1구간)', room: '図書室', kind: 'wall', size: [1.7, 5, 0.55],
    desc: '원작 三-二: 図書室 사방 벽이 ゴンダルド풍 판넬로 구획되고, 기조색은 乳白大理石과 焦褐色(ヴァンダイクブラウン), チュイルレー식 組字(모노그램). 18세기 빈풍. 의학사 약 1,500권, 신비종교, 마법서 70여 권(본질적인 것은 算哲 焚書로 사라짐), 범죄학·심령학, 고대문헌학. 고증 추정: 폭 1.6m 높이 5.0m(採光層 아래까지) 반다이크 브라운 오크, 乳白大理石 굽, 처마 가운데 금박 모노그램.',
    build: () => {
      const g = grp(); const W = 1.6, D = 0.5;
      g.add(B(W + 0.1, 0.28, D + 0.05, C.marble, 0, 0.14, (D + 0.05) / 2, { t: 0.005 }));
      g.add(B(W, 4.6, 0.04, C.vdb, 0, 2.58, 0.02, { ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.1, 4.6, D, C.vdb, s * (W / 2 - 0.05), 2.58, D / 2, { t: 0.004 })));
      for (let i = 0; i < 8; i++) {
        const y = 0.3 + i * 0.57;
        g.add(B(W - 0.2, 0.03, D - 0.04, C.vdb, 0, y, D / 2, { t: 0.002 }));
        g.add(plane(W - 0.22, 0.48, amat('lib-sp-' + (i % 4), spines('lib-' + (i % 4), 200 + i, PAL_OLD, false)), 0, y + 0.255, D - 0.06));
      }
      g.add(B(W + 0.1, 0.22, D + 0.05, C.vdb, 0, 4.89, (D + 0.05) / 2, { t: 0.005 }));
      const mono = amat('monogram', tx('monogram', 128, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#c8a040'; x.lineWidth = 3; x.beginPath(); x.ellipse(w / 2, h / 2, 50, 26, 0, 0, 7); x.stroke(); textLines(x, ['F'], w / 2 - 8, h / 2, 0, `italic bold 40px ${FG}`, '#d8b040'); textLines(x, ['S'], w / 2 + 10, h / 2 + 2, 0, `italic bold 36px ${FG}`, '#c8a040'); }));
      g.add(plane(0.4, 0.2, mono, 0, 4.89, D + 0.031));
      return g;
    },
  });

  R('monogram-desk', {
    name: '튈르리식 모노그램 서실 책상', room: '図書室', kind: 'floor', size: [1.6, 0.86, 0.85],
    desc: '원작 三-二: 図書室 바닥의 チュイルレー식 組字(모노그램)가 붙은 서실 가구. 고증 추정: 제정 양식 평판 책상(1.6×0.85m), 반다이크 브라운 마호가니, 녹색 가죽 상판, 금박 청동 모노그램 장식과 기둥 다리, 위에 잉크 스탠드.',
    build: () => {
      const g = grp();
      g.add(B(1.6, 0.04, 0.85, C.mahD, 0, 0.76, 0, { t: 0.004 }));
      g.add(B(1.45, 0.006, 0.7, C.green, 0, 0.783, 0, { ink: false }));
      g.add(B(1.5, 0.12, 0.75, C.mahD, 0, 0.68, 0, { t: 0.004 }));
      [-0.45, 0, 0.45].forEach((x) => { g.add(B(0.38, 0.08, 0.01, C.mah, x, 0.68, 0.376, { ink: false })); g.add(S(0.012, C.gilt, x, 0.68, 0.385)); });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { g.add(Y(0.035, 0.025, 0.6, C.mahD, sx * 0.7, 0.32, sz * 0.34, { seg: 10 })); g.add(Y(0.03, 0.03, 0.04, C.gilt, sx * 0.7, 0.02, sz * 0.34, { seg: 10 })); g.add(B(0.08, 0.08, 0.01, C.gilt, sx * 0.7, 0.68, sz * 0.38, { ink: false })); });
      g.add(B(0.3, 0.03, 0.16, C.brass, 0.4, 0.8, -0.2, { t: 0.002 }));
      [0.33, 0.47].forEach((x) => g.add(Y(0.025, 0.028, 0.05, null, x, 0.84, -0.2, { mat: GLASS, ink: false })));
      g.add(rod([0.4, 0.82, -0.15], [0.3, 0.86, -0.05], 0.003, 0xe8e0d0));
      return g;
    },
  });

  R('acanthus-candlestick', {
    name: '아칸서스 받침 촛대', room: '図書室', kind: 'hand', size: [0.15, 0.57, 0.14],
    desc: '원작 八-一: 惨事 시각 鎮子는 図書室에서 저술 중 — 밤엔 아칸서스 받침 촛대 하나만 켜고 쓴다. 고증 추정: 높이 0.36m 놋쇠 세발 받침(아칸서스 잎), 밀랍 초. 상태: o.lit === false 면 꺼진다.',
    build: (o = {}) => {
      const g = grp();
      const leafS = shape([[0, 0], [0.03, 0.02], [0.05, 0.07], [0.03, 0.06], [0.02, 0.1], [0, 0.07]]);
      [0, 2.09, 4.19].forEach((a) => { const l = ext(leafS, 0.006, C.brass, Math.sin(a) * 0.05, 0.05, Math.cos(a) * 0.05, { ry: a, t: 0.002 }); g.add(l); g.add(S(0.012, C.brassD, Math.sin(a) * 0.075, 0.012, Math.cos(a) * 0.075)); });
      g.add(lathe([[0.04, 0], [0.025, 0.04], [0.015, 0.12], [0.025, 0.18], [0.012, 0.26], [0.03, 0.3], [0.05, 0.31]], C.brass, 0, 0.02, 0, { seg: 14 }));
      candle(g, 0, 0.33, 0, 0.2, 0.013, o.lit !== false);
      return g;
    },
  });

  R('stack-shelf', {
    name: '서고의 20단 서가(양면, 사다리, 쪽문 칸)', room: '書庫', kind: 'floor', size: [2.4, 4.85, 1.28],
    desc: '원작 三-二: 図書室 막다른 문 너머 書庫 — 20층 남짓으로 구획된 서가, 안쪽에 鎮子의 사무 책상. 서고 오른쪽 潜り戸를 들어 올리면 "製本に出す雑書"가 ABC순 — 法水가 U부에서 レッサー 표지의 책을 찾았다. 최근 1주일 이 潜り戸를 드나든 건 ダンネベルグ뿐. 고증 추정: 폭 2.4m·높이 4.85m 양면 오크 서가(20층, 층고 0.23m), 앞에 기대 세운 사다리, 오른쪽 아래에 들어 올리는 문짝 칸. 상태: o.hatch 면 潜り戸가 들려 ABC 칸막이가 보인다.',
    build: (o = {}) => {
      const g = grp(); const W = 2.4, D = 0.62, n = 20, step = 0.235;
      [-1, 1].forEach((s) => g.add(B(0.05, 4.85, D, C.oakD, s * (W / 2 - 0.025), 2.425, 0, { t: 0.004 })));
      g.add(B(W - 0.1, 4.7, 0.02, C.oakD, 0, 2.4, 0, { ink: false }));
      for (let i = 0; i <= n; i++) g.add(B(W - 0.1, 0.025, D, C.oak, 0, 0.05 + i * step, 0, { t: 0.002, edges: false }));
      for (let i = 0; i < n; i++) {
        const y = 0.05 + i * step + 0.12, sp = amat('stack-' + (i % 5), spines('stack-' + (i % 5), 300 + i, PAL_OLD, true));
        [-1, 1].forEach((s) => g.add(plane(i < 3 && s > 0 ? W * 0.55 : W - 0.12, 0.2, sp, i < 3 && s > 0 ? -W * 0.2 : 0, y, s * (D / 2 - 0.02), { ry: s > 0 ? 0 : PI })));
      }
      const hy = 0.05 + 1.5 * step;
      if (o.hatch) {
        g.add(B(0.9, 0.012, 0.6, C.oak, W / 2 - 0.55, 0.75, D / 2 + 0.3, { t: 0.002 }));
        const tab = tmat('abc-tabs', tx('abc-tabs', 128, 32, (x, w, h) => { x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h); 'RSTUV'.split('').forEach((c, i) => textLines(x, [c], 12 + i * 26, h / 2, 0, 'bold 18px serif', '#2a2018')); }));
        g.add(plane(0.8, 0.12, tab, W / 2 - 0.55, 0.62, D / 2 - 0.05));
      } else g.add(B(0.9, 0.7, 0.03, C.oak, W / 2 - 0.55, hy, D / 2 + 0.015, { t: 0.003 }));
      [-0.5, 0.5].forEach((dx) => g.add(rod([dx - 0.2, 0, 0.95], [dx - 0.2, 4.2, 0.33], 0.02, C.oakL)));
      for (let k = 1; k < 13; k++) { const t = k / 13, z = 0.95 - t * 0.62, yy = t * 4.2; g.add(Y(0.012, 0.012, 1.0, C.oakL, -0.2, yy, z, { rz: PI / 2, seg: 6, t: 0.002 })); }
      return g;
    },
  });

  R('tartuffe-book', {
    name: '레서 표지의 『타르튀프』와 약품실 열쇠', room: '書庫', kind: 'hand', size: [0.17, 0.04, 0.24],
    desc: '원작 三-二: 潜り戸 안 U부의 レッサー 『死後機械的暴力の結果に就いて』(검은 클로스 장정) — 표지만 그렇고 속은 몰리에르 『タルチュフ』(도미에 삽화의 악당 수도사가 웃고 있다), 그 한가운데에 旆斧(깃발 도끼) 모양 금속 열쇠, 고리에 「薬物室」 꼬리표 = 분실된 약물실 열쇠. 범인의 조롱. 고증 추정: 17×24cm, 등에 書庫 분류 딱지(일본어 서명). 상태: o.open 이면 펼쳐져 책장 가운데를 파낸 홈의 열쇠가 보인다.',
    build: (o = {}) => {
      const g = grp(); const w = 0.17, d = 0.24;
      const lab = tmat('lesser-label', tx('lesser-label', 96, 128, (x, w2, h) => { x.fillStyle = '#1a1a1c'; x.fillRect(0, 0, w2, h); textLines(x, ['LESSER'], w2 / 2, 22, 0, 'bold 16px serif', '#c8b48a'); x.fillStyle = '#ece6d4'; x.fillRect(18, 40, 60, 80); vtext(x, ['사후 기계적', '폭력의 결과에', '관하여'], 60, 48, 8.5, '#2a2018', 1.4); }));
      if (!o.open) {
        g.add(B(w, 0.04, d, 0x1a1a1c, 0, 0.02, 0, { t: 0.003 }));
        g.add(B(w - 0.008, 0.032, d - 0.01, C.paperY, 0.004, 0.02, 0, { ink: false }));
        g.add(flat(w * 0.9, d * 0.9, lab, 0, 0.0405, 0));
        return g;
      }
      const ttl = tmat('tartuffe-page', tx('tartuffe-page', 128, 180, (x, w2, h) => { paperBg(x, w2, h, '#e8dfc4', 121, 2); textLines(x, ['LE TARTUFFE', 'MOLIÈRE'], w2 / 2, 26, 22, 'bold 14px serif', '#1a1410'); x.fillStyle = '#2a2018'; x.beginPath(); x.moveTo(w2 / 2 - 24, h - 20); x.lineTo(w2 / 2 + 24, h - 20); x.lineTo(w2 / 2 + 12, h - 90); x.lineTo(w2 / 2 - 12, h - 90); x.fill(); x.beginPath(); x.arc(w2 / 2, h - 100, 12, 0, 7); x.fill(); x.strokeStyle = '#e8dfc4'; x.lineWidth = 2; x.beginPath(); x.arc(w2 / 2, h - 98, 6, 0.2, PI - 0.2); x.stroke(); }));
      g.add(B(w, 0.006, d, 0x1a1a1c, -w / 2, 0.003, 0, { t: 0.002 }));
      g.add(B(w, 0.006, d, 0x1a1a1c, w / 2, 0.003, 0, { t: 0.002 }));
      g.add(B(w - 0.01, 0.012, d - 0.012, C.paperY, -w / 2, 0.012, 0, { ink: false }));
      g.add(flat(w - 0.012, d - 0.014, ttl, -w / 2, 0.0185, 0));
      g.add(B(w - 0.01, 0.03, d - 0.012, C.paperY, w / 2, 0.021, 0, { ink: false }));
      g.add(B(0.05, 0.004, 0.16, null, w / 2, 0.035, 0, { mat: DARK, ink: false }));
      const key = grp(Y(0.004, 0.004, 0.11, C.ironL, 0, 0, 0, { rx: PI / 2, seg: 6 }), ext(shape([[0, 0], [0.025, 0.012], [0.025, 0.04], [0, 0.03]]), 0.004, C.ironL, 0.012, 0, -0.06, { rx: PI / 2 }), tor(0.012, 0.003, C.ironL, 0, 0, 0.06, { rx: PI / 2, ts: 12 }));
      key.position.set(w / 2, 0.037, 0); g.add(key);
      const tag = tmat('tag-yakubutsu', tx('tag-yakubutsu', 48, 96, (x, w2, h) => { x.fillStyle = '#e8dcb8'; x.fillRect(0, 0, w2, h); x.fillStyle = '#3a2a1a'; x.beginPath(); x.arc(w2 / 2, 10, 4, 0, 7); x.fill(); vtext(x, ['약품실'], w2 / 2, 30, 16, '#1a1410'); }));
      g.add(flat(0.025, 0.05, tag, w / 2 + 0.03, 0.041, 0.09, { rz: 0.3 }));
      return g;
    },
  });

  R('sanetsu-diary', {
    name: '산테쓰의 일과 기록(3월 10일 "마법서를 불살랐다")', room: '書庫', kind: 'hand', size: [0.34, 0.02, 0.24],
    desc: '원작 二-一·五-一: 算哲 日課書, 자살 전달(작년 3월 10일)의 기록 "吾、隠されねばならぬ隠密の力を求めてそれを得たれば、この日魔法書を焚けり". 鎮子: 무기물을 유기적으로 움직이는 생체조직 같은 것이 건물 안에 숨겨져 있는 느낌. 서고에서 마법서 본질적인 것은 이 焚書로 사라진 듯하다. 고증 추정: 가죽 장정 일기장을 펼친 면(오른쪽 면 세로쓰기).',
    build: () => {
      const g = grp();
      const pg = tmat('diary', tx('diary', 384, 272, (x, w, h) => {
        paperBg(x, w, h, '#e4dcc0', 131, 4); x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(w / 2 - 2, 0, 4, h);
        vtext(x, ['3월 10일', '나는 숨겨져야 할 은밀한', '힘을 구하여 그것을 얻었기에', '이날 마법서를 불살랐다'], w - 26, 22, 15, '#1a1410', 1.55);
        for (let j = 0; j < 7; j++) for (let k = 0; k < 9; k++) x.fillRect(w * 0.42 - j * 22, 24 + k * 24, 10, 2 + (k % 3));
      }));
      [-1, 1].forEach((s) => g.add(B(0.17, 0.008, 0.24, C.leather, s * 0.085, 0.004, 0, { t: 0.002 })));
      [-1, 1].forEach((s) => g.add(B(0.16, 0.012, 0.23, C.paperY, s * 0.082, 0.014, 0, { ink: false })));
      g.add(flat(0.33, 0.228, pg, 0, 0.0205, 0));
      return g;
    },
  });

  R('will-safe', {
    name: '유언장을 넣었던 큰 금고', room: '図書室', kind: 'floor', size: [1, 1.66, 0.95],
    desc: '원작 三-三·六-二·八-二: 算哲은 작년 3월 12일 遺言書 2장을 써서 금고 서랍에 넣고 그날 밤 엄중히 보초를 세웠다. 열쇠와 문자 조합 부표는 押鐘 박사가 보관. 伸子는 장난삼아 금고 서랍 바닥에 乾板을 깔아 두었고, 遺言書 편지지에 뿌린 군령장용 구리 가루의 自光性 때문에 찢을 쪽(아래)의 글이 乾板에 찍혔다. 금고의 원래 자리는 서술이 없어 図書室 벽 매립으로 정했다(고증 추정). 고증 추정: 昭和 초 국산 내화 금고(1.0×1.6×0.85m), 짙은 녹색에 금선, 다이얼과 손잡이. 상태: o.open 이면 문이 열리고 서랍이 나온다, o.plate 면 서랍 바닥에 乾板.',
    build: (o = {}) => {
      const g = grp(); const W = 1.0, H = 1.6, D = 0.85, col = 0x2e3a2e;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(Y(0.03, 0.03, 0.06, C.iron, sx * 0.42, 0.03, sz * 0.36, { rx: PI / 2, seg: 10 })));
      g.add(B(W, H, D, col, 0, 0.06 + H / 2, 0, { t: 0.005 }));
      const face = tmat('safe-face', tx('safe-face', 128, 200, (x, w, h) => { x.fillStyle = '#2e3a2e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c8a040'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 1; x.strokeRect(16, 16, w - 32, h - 32); drawCrest(x, w / 2, 40, 18, '#c8a040'); }));
      const door = grp(B(W - 0.08, H - 0.08, 0.06, null, (W - 0.08) / 2, 0, 0, { mat: face }));
      door.add(Y(0.07, 0.07, 0.03, C.brass, (W - 0.08) / 2, 0.1, 0.045, { rx: PI / 2, seg: 20 }));
      door.add(B(0.2, 0.03, 0.04, C.brass, (W - 0.08) / 2, -0.15, 0.05, { t: 0.002 }));
      door.add(B(0.02, 0.04, 0.005, null, (W - 0.08) / 2 + 0.15, 0.1, 0.034, { mat: DARK, ink: false }));
      door.position.set(-W / 2 + 0.04, 0.06 + H / 2, D / 2 + 0.03); door.rotation.y = o.open ? -1.6 : 0; g.add(door);
      if (o.open) {
        g.add(B(W - 0.1, H - 0.1, 0.01, 0x8a8478, 0, 0.06 + H / 2, D / 2 + 0.002, { ink: false }));
        g.add(B(0.7, 0.12, 0.5, C.oak, 0, 0.9, D / 2 + 0.1, { t: 0.003 }));
        if (o.plate) g.add(B(0.24, 0.004, 0.18, 0x9aa4a8, 0, 0.965, D / 2 + 0.12, { ink: false }));
      }
      return g;
    },
  });

  R('will-letter', {
    name: '유언장(옥타보판 편지지, 문장 둘과 구리 가루)', room: '図書室', kind: 'hand', size: [0.15, 0.002, 0.23],
    desc: '원작 三-三·六-二·八-二: 옥타보판 편지지 2장에 쓰고 金粉(실은 군령장용 구리 가루)을 뿌려 回転封輪(실린더 인장)으로 날인. 1장은 가족 앞에서 찢어 태워 재를 빗속에 뿌렸다. 남은 1장 요지: 유산은 旗太郎와 グレーテ・ダンネベルグ 이하 4인에게 균등 배분, 관 구역 밖 외출·연애·결혼·이 문서 누설 시 권리 박탈. 상단 좌우 문장 2개 중 하나가 創紋 사진과 완전히 일치한다. 원문 본문은 원작에 인용되지 않아 글줄은 판독되지 않는 필적으로만. 고증 추정: 15×23cm.',
    build: () => {
      const tex = tmat('will-letter', tx('will-letter', 150, 230, (x, w, h) => {
        paperBg(x, w, h, '#ece4cc', 141, 2);
        drawCrest(x, 26, 26, 17, '#5a4a2a'); drawCrest(x, w - 26, 26, 17, '#5a4a2a');
        for (let i = 0; i < 12; i++) scrawl(x, 16, 60 + i * 11, w - 34 - (i % 4) * 6, 150 + i, 'rgba(30,30,40,.7)', 1.8);
        const r = rnd(151); x.fillStyle = 'rgba(200,110,50,.75)'; for (let i = 0; i < 90; i++) x.fillRect(r() * w, r() * h, 1.5, 1.5);
        x.fillStyle = '#8a2a22'; x.fillRect(16, h - 30, w - 32, 14); x.fillStyle = 'rgba(255,200,170,.4)'; for (let i = 0; i < 8; i++) x.fillRect(20 + i * 14, h - 27, 6, 8);
      }));
      return sheetDoc(0.15, 0.23, tex, { col: 0xece4cc });
    },
  });

  const bottleGeo = new THREE.LatheGeometry(V2([[0, 0], [0.035, 0], [0.038, 0.01], [0.038, 0.1], [0.03, 0.12], [0.014, 0.135], [0.014, 0.155], [0.017, 0.16], [0, 0.16]]), 12);
  function drugLabel(name) { return tmat('drug-' + name, tx('drug-' + name, 48, 96, (x, w, h) => { x.fillStyle = '#ece6d4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a24'; x.lineWidth = 2; x.strokeRect(2, 2, w - 4, h - 4); vtext(x, [name], w / 2, 12, name.length > 7 ? 8 : 10, '#1a1410'); })); }

  R('pharmacy-shelf', {
    name: '약품실의 약품 선반(먼지 5푼)', room: '薬物室', kind: 'floor', size: [1.8, 2.2, 0.42],
    desc: '원작 三-二·七-二: 2층 뒤쪽 薬物室, 약품 선반 10여 열과 약상자, 먼지 5푼 덕분에 움직인 병을 가려낼 수 있다. 움직인 것: 마개 빠진 青酸加里, 硫酸マグネシウム, 沃度フォルム, 抱水クロラール(法水: 수사진의 피로를 비꼰 조롱), 密陀僧 큰 병의 개봉 흔적. 바닥엔 슬리퍼 자국. 라벨에는 약 이름만(설계서 0절). 고증 추정: 1.8×2.2m 오크 선반 6단, 갈색·투명·청색 약병. 상태: o.disturbed 면 앞줄에 움직인 병 4개와 먼지 위 둥근 빈자리.',
    build: (o = {}) => {
      const g = grp(); const W = 1.8, D = 0.42;
      [-1, 1].forEach((s) => g.add(B(0.04, 2.2, D, C.oakD, s * (W / 2 - 0.02), 1.1, 0, { t: 0.004 })));
      g.add(B(W - 0.08, 2.15, 0.02, C.oakD, 0, 1.1, -D / 2 + 0.01, { ink: false }));
      const cols = [0x6a3a1a, 0xcfd8d8, 0x2a3a6a, 0x5a4a2a];
      for (let i = 0; i < 6; i++) {
        const y = 0.06 + i * 0.36;
        g.add(B(W - 0.08, 0.025, D, C.oak, 0, y, 0, { t: 0.002 }));
        g.add(B(W - 0.1, 0.004, D - 0.04, 0xa8a49a, 0, y + 0.015, 0, { ink: false }));
        if (i < 5) for (let k = 0; k < 7; k++) { if (o.disturbed && i === 2 && (k === 2 || k === 4)) continue; g.add(M(bottleGeo, cols[(k + i) % 4], -0.72 + k * 0.24, y + 0.0125, (k % 2) * 0.06 - 0.04, { edges: false, s: [1, 1 + (k % 3) * 0.2, 1] })); }
      }
      if (o.disturbed) {
        const y = 0.06 + 2 * 0.36 + 0.018;
        [-0.24, 0.24].forEach((x) => g.add(Y(0.038, 0.038, 0.002, 0x4a3a2a, x, y, 0.0, { ink: false, seg: 14 })));
        ['청산가리', '황산마그네슘', '요오드포름', '포수클로랄'].forEach((nm, k) => {
          const bx = -0.45 + k * 0.3, by = 0.06 + 1 * 0.36 + 0.0125;
          g.add(M(bottleGeo, cols[k % 4], bx, by, 0.14, { edges: false }));
          g.add(plane(0.03, 0.06, drugLabel(nm), bx, by + 0.06, 0.14 + 0.0385));
          if (k === 0) g.add(Y(0.016, 0.012, 0.03, 0xcfd8d8, bx + 0.06, by + 0.015, 0.16, { rz: PI / 2, ink: false }));
        });
      }
      return g;
    },
  });

  R('digsby-empty-bottle', {
    name: '산테쓰 필적이 붙은 빈 병', room: '薬物室', kind: 'hand', size: [0.08, 0.22, 0.08],
    desc: '원작 三-二·八-二: 薬物室 안쪽의 빈 병 옆구리에 算哲 필적 「ディグスビイ所在を仄めかすも、遂に指示する事なくこの世を去れり」. 算哲이 디그스비에게서 받기를 기다린 약물(ストラモニヒナス) — 디그스비는 그 소재를 끝내 알려 주지 않고 죽었다. 고증 추정: 높이 20cm 갈색 유리 약병, 갈아 맞춘 유리 마개, 손글씨 라벨.',
    build: () => {
      const g = grp();
      g.add(M(bottleGeo, null, 0, 0, 0, { mat: T.mat(0x6a3a1a, { transparent: true, opacity: 0.75 }), edges: false, s: [1.05, 1.2, 1.05] }));
      g.add(lathe([[0.016, 0], [0.02, 0.01], [0.022, 0.025], [0, 0.03]], 0xcfd8d8, 0, 0.192, 0, { seg: 10, edges: false }));
      const lab = tmat('digsby-label', tx('digsby-label', 96, 128, (x, w, h) => { x.fillStyle = '#ece4cc'; x.fillRect(0, 0, w, h); vtext(x, ['디그스비는 있는 곳을', '넌지시 비쳤으나 끝내', '가리키지 않고 세상을', '떠났다'], w - 12, 10, 10, '#1a1410', 1.9); }));
      g.add(M(new THREE.CylinderGeometry(0.0405, 0.0405, 0.08, 16, 1, true, -0.7, 1.4), lab, 0, 0.07, 0, { ink: false }));
      return g;
    },
  });

  R('litharge-jar', {
    name: '밀타승(산화연) 큰 병과 라듐 용기', room: '薬物室', kind: 'hand', size: [0.21, 0.38, 0.21],
    desc: '원작 三-二·七-二: 密陀僧(酸化鉛) 큰 병에 개봉 흔적 — 그 속 용기에 라듐 2그램(伯父 算哲에게서 들어 앎). 津多子가 남편의 자선 병원을 살리려 한 달 전부터 관에 머물며 노렸고, 그날 밤 古代時計室에서 나와 훔쳤다(살인과는 무관). 고증 추정: 높이 35cm 광구 유리병에 누런 주황 가루, 라벨 「密陀僧」, 납 용기. 상태: o.open 이면 뚜껑이 옆에 놓이고 가루 속 납 용기가 보인다, o.empty 면 용기가 빠진 자국만.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.1, 0], [0.105, 0.02], [0.105, 0.28], [0.08, 0.31], [0.07, 0.33], [0.075, 0.34]], null, 0, 0, 0, { mat: GLASS, seg: 20, ink: false }));
      g.add(Y(0.098, 0.098, 0.22, 0xd8a04a, 0, 0.12, 0, { ink: false, seg: 18 }));
      g.add(plane(0.09, 0.12, drugLabel('밀타승'), 0, 0.16, 0.106));
      if (!o.open) g.add(lathe([[0, 0], [0.085, 0], [0.085, 0.03], [0.04, 0.04], [0, 0.042]], 0xcfd8d8, 0, 0.34, 0, { seg: 16, edges: false }));
      else {
        g.add(lathe([[0, 0], [0.085, 0], [0.085, 0.03], [0.04, 0.04], [0, 0.042]], 0xcfd8d8, 0.12, 0, 0.06, { seg: 16, edges: false }));
        if (o.empty) g.add(Y(0.022, 0.022, 0.002, 0x5a3a1a, 0, 0.231, 0, { ink: false, seg: 12 }));
        else g.add(Y(0.02, 0.02, 0.05, C.lead, 0, 0.22, 0, { seg: 12 }));
      }
      return g;
    },
  });

  R('glory-hand', {
    name: '영광의 손과 시체 양초 5개(쇠 상자, 작은 구멍)', room: '神意審問会の室', kind: 'hand', size: [0.36, 0.38, 0.26],
    desc: '원작 一-三·八-二: 算哲이 남긴 神意審問会 도구. 교수형 시체 손목을 식초에 절여 말린 "栄光の手" — 실물은 인체였던 흔적 없이 잡색·잡형이 뒤섞인 盆景 같은 나무뿌리 세공, 잔금 간 양피지색 피부로 보인다(그 모습대로 뿌리 세공으로만 만들었다, 설계서 0절). 손가락마다 방향 표시가 있는 死体蝋燭(외견 白蝋). 켜면 "ジイジイ", 피를 엷게 한 듯한 붉은 빛과 특별한 냄새의 안개. 범인은 초 밑동에 微孔(가운데 3개는 양쪽, 양끝 2개는 안쪽)을 뚫어 증기의 벽을 만들고 가운데·양끝 사람 얼굴을 지웠다. 고증 추정: 무쇠 상자 0.36×0.22m. 상태: o.lit 이면 불이 붙고 증기가 오른다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.36, 0.08, 0.22, C.iron, 0, 0.04, 0, { t: 0.004 }));
      g.add(B(0.34, 0.005, 0.2, 0x4a1a1a, 0, 0.081, 0, { ink: false }));
      g.add(B(0.36, 0.2, 0.012, C.iron, 0, 0.18, -0.115, { rx: -0.25, t: 0.003 }));
      const parch = 0xc8b088;
      g.add(S(0.06, parch, 0, 0.11, 0.0, { s: [1.3, 0.7, 1] }));
      const tips = [];
      for (let k = 0; k < 5; k++) {
        const a = -0.9 + k * 0.45, tx0 = Math.sin(a) * 0.12, ty = 0.24 + (k === 2 ? 0.04 : k % 2 ? 0.02 : 0), tz = Math.cos(a) * 0.03 - 0.01;
        const mid = [Math.sin(a) * 0.06 + 0.01, 0.17, tz + 0.01];
        g.add(rod([0, 0.12, 0], mid, 0.014, parch, { seg: 6 })); g.add(rod(mid, [tx0, ty, tz], 0.011, parch, { seg: 6 }));
        g.add(S(0.012, 0xa88a68, mid[0], mid[1], mid[2], { ink: false }));
        tips.push([tx0, ty, tz, k]);
      }
      tips.forEach(([x, y, z, k]) => {
        candle(g, x, y, z, 0.09, 0.011, !!o.lit, 0xe8e2d0);
        g.add(B(0.003, 0.012, 0.001, 0x4a2a1a, x, y + 0.05, z + 0.0112, { ink: false }));
        const holes = k === 0 ? [1] : k === 4 ? [-1] : [-1, 1];
        holes.forEach((s) => g.add(S(0.0018, 0x1a1410, x + s * 0.0105, y + 0.008, z, { ink: false })));
        if (o.lit) { g.add(T.glow(0xd86a5a, 0.012, 0.03, 0.012, x, y + 0.112, z)); g.add(plane(0.05, 0.12, MIST, x, y + 0.18, z)); }
      });
      return g;
    },
  });

  R('acanthus-balcony', {
    name: '빈방 창 밖의 아칸서스 아라베스크 철제 발코니', room: '張出縁の室', kind: 'wall', size: [2.01, 1.41, 0.81],
    desc: '원작 二-一·三-二: 神意審問会 방 왼쪽 옆 빈방의 오른쪽 끝 창 바깥 고풍 鉄柵縁(張出縁) — 아칸서스 잎 아라베스크. 神意審問会 때 易介가 裏玄関 石畳에서 이 張出窓에 시커먼 인영이 움직이고 땅에 뭔가 떨어지는 소리를 들었다(伸子가 乾板 파편과 「Undinus」 쪽지를 떨어뜨림). 아래 땅은 최근 태운 잔디. 고증 추정: 2.0×0.8m 돌판, 높이 1.0m 단철 난간, 아래 받침 까치발 셋. y=0 이 까치발 밑이므로 방 바닥보다 0.35m 낮게 놓는다.',
    build: () => {
      const g = grp(); const W = 2.0, D = 0.8, sy = 0.35;
      [-0.8, 0, 0.8].forEach((x) => g.add(ext(shape([[0, 0], [0.6, 0], [0, -0.35]]), 0.06, C.iron, x, sy - 0.1, 0.3, { ry: -PI / 2 })));
      g.add(B(W, 0.12, D, C.limeD, 0, sy + 0.06, D / 2, { t: 0.005 }));
      const ac = amat('acanthus-rail', tx('acanthus-rail', 256, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#22201c'; x.fillStyle = '#22201c'; x.lineWidth = 5; for (let i = 0; i < 4; i++) { const cx = 32 + i * 64; x.beginPath(); x.arc(cx, h / 2, 26, 0, 7); x.stroke(); for (let k = 0; k < 5; k++) { x.save(); x.translate(cx, h / 2); x.rotate(k * 1.25); x.beginPath(); x.ellipse(0, -14, 5, 12, 0, 0, 7); x.fill(); x.restore(); } } x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); }));
      g.add(plane(W - 0.04, 0.9, ac, 0, sy + 0.12 + 0.45, D - 0.02));
      [-1, 1].forEach((s) => g.add(plane(D - 0.04, 0.9, ac, s * (W / 2 - 0.02), sy + 0.12 + 0.45, D / 2, { ry: PI / 2 })));
      g.add(B(W, 0.04, 0.05, C.iron, 0, sy + 1.12, D - 0.02, { t: 0.003 }));
      [-1, 1].forEach((s) => { g.add(B(0.05, 0.04, D, C.iron, s * (W / 2 - 0.02), sy + 1.12, D / 2, { t: 0.003 })); g.add(B(0.04, 1.0, 0.04, C.iron, s * (W / 2 - 0.02), sy + 0.62, D - 0.02)); });
      return g;
    },
  });

  R('dry-plate-shards', {
    name: '사진 건판 파편(요오드화은판)', room: '裏庭·広間', kind: 'hand', size: [0.24, 0.002, 0.18],
    desc: '원작 三-一·三-二·八-二·八-三: 張出縁 아래 탄 땅에서 잘게 깨져 발견된, 이미 감광된 沃化銀板 파편. 遺言書의 구리 가루로 감광된 "태운 반쪽"의 사본 — 伸子는 그 일부로 創紋 틀을 만들고 흉골 글자를 새겼다. 로댕 「接吻」 몸통에서 나온 파편을 이으면 남은 글 세 줄(원문 그대로): 「一、ダ　　ベ　　　　　砒石の　　　　。」 「一、川那部　　　　、胸腺死の危　　　　。」 「一、余は、吾児　犠牲とするに忍　　　　を以て、生れた女児を男児に換えて、生長後余が秘書として手許　　　　　紙谷伸子なり。それ故、旗太郎は　　　　血系には全然触れざるものなり。」 상태: o.assembled 면 파편을 맞춰 이은 판과 글자.',
    build: (o = {}) => {
      const g = grp();
      if (o.assembled) {
        const tex = tmat('plate-text', tx('plate-text', 500, 380, (x, w, h) => {
          x.fillStyle = '#5a6066'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(220,226,230,.6)'; x.lineWidth = 2;
          const r = rnd(161); for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(r() * w, 0); x.lineTo(r() * w, h * 0.5); x.lineTo(r() * w, h); x.stroke(); }
          vtext(x, ['하나, 단　　베　　　　　비소의　　　　.', '하나, 가와나베　　　　, 흉선사의 위　　　.', '하나, 나는 내 자식을　제물로 삼는 것을', '차마　　　　여, 태어난 여아를 남아로', '바꾸고, 자란 뒤 나의 비서로 곁에　　　　　', '가미타니 노부코이다. 그러므로 하타타로는', '　　　　핏줄에는 전혀 닿지 않는 자이다.'], w - 30, 16, 14.5, '#e8ecef', 2.2);
        }));
        g.add(B(0.24, 0.004, 0.18, 0x7a8288, 0, 0.002, 0, { ink: false }));
        g.add(flat(0.238, 0.178, tex, 0, 0.0042, 0));
        return g;
      }
      const r = rnd(167);
      for (let i = 0; i < 7; i++) { const s = 0.03 + r() * 0.04; g.add(ext(shape([[0, 0], [s, r() * 0.01], [s * 0.4, s * (0.6 + r() * 0.5)]]), 0.002, 0x7a8288, -0.1 + r() * 0.2, 0.002, -0.07 + r() * 0.14, { rx: -PI / 2, rz: r() * 6, t: 0.001 })); }
      return g;
    },
  });

  R('garden-boots', {
    name: '에키스케의 순고무 원예 장화(허벅지까지, 나팔형)', room: '裏庭', kind: 'hand', size: [0.33, 0.7, 0.25],
    desc: '원작 三-二·七-二·八-三: 造園倉庫 쪽 본관 출입문 옆에서 발견된, 끝이 나팔처럼 벌어진 허벅지 중간까지 오는 순고무제 園芸靴(약 20cm, 易介 소유). 바닥 진흙에 乾板 미립자가 사금처럼. 진상: 보통 체격의 伸子가 이것을 거꾸로 신고(발끝을 뒤꿈치 쪽에 넣어 들어 올리듯) 걸어, 작은 발이 큰 신을 신은 듯한 불규칙한 자국이 났다. 고증 추정: 검은 고무 한 켤레. 상태: o.reversed 면 뒤꿈치 가죽이 안으로 접혀 받침처럼 눌려 있다.',
    build: (o = {}) => {
      const g = grp();
      [-1, 1].forEach((s) => {
        const x = s * 0.075;
        g.add(B(0.085, 0.035, 0.2, C.rubber, x, 0.0175, 0.02, { t: 0.003 }));
        g.add(S(0.045, C.rubber, x, 0.04, 0.09, { s: [1, 0.7, 1.1] }));
        g.add(lathe([[0.045, 0], [0.05, 0.2], [0.055, 0.4], [0.075, 0.6], [0.09, 0.66]], C.rubber, x, 0.035, -0.02, { seg: 14, edges: false }));
        g.add(B(0.07, 0.004, 0.16, 0x5a4a32, x, 0.001, 0.02, { ink: false }));
        for (let k = 0; k < 4; k++) g.add(B(0.004, 0.002, 0.004, 0xd8b850, x - 0.02 + k * 0.012, 0.003, 0.0 + k * 0.02, { ink: false }));
        if (o.reversed) g.add(B(0.07, 0.06, 0.02, 0x2a2a2a, x, 0.06, -0.075, { rx: 0.9, t: 0.002 }));
      });
      return g;
    },
  });

  R('overshoes', {
    name: '레베즈의 덧신(오버슈즈) 26~27cm', room: '裏庭', kind: 'hand', size: [0.22, 0.09, 0.28],
    desc: '원작 三-二·七-一·七-二: 裏庭의 둘째 자국 — 길이 26~27cm 보통 체격 남자의 套靴, 본관 오른쪽 끝 출입문에서 張出間 바깥을 활 모양으로 따라 현장으로, 앞코와 뒤꿈치 양 끝만 깊고 가운데로 갈수록 얕은 내번형. 裏階段 아래 벽장에서 발견, レヴェズ 소유. 진상: 작은 易介가 갑옷의 鞠沓 위에 이것을 억지로 신었다. 고증 추정: 검은 고무 덧신 한 켤레.',
    build: () => {
      const g = grp();
      [-1, 1].forEach((s) => {
        const x = s * 0.06;
        g.add(B(0.095, 0.03, 0.27, C.rubber, x, 0.015, 0, { t: 0.003 }));
        g.add(S(0.05, C.rubber, x, 0.04, 0.09, { s: [0.95, 0.75, 1.2] }));
        g.add(B(0.09, 0.07, 0.12, C.rubber, x, 0.055, -0.06, { t: 0.003 }));
        g.add(B(0.07, 0.004, 0.1, 0x101010, x, 0.092, -0.04, { ink: false }));
      });
      return g;
    },
  });

  R('burnt-lawn-prints', {
    name: '발코니 아래 탄 잔디밭과 두 종류 발자국', room: '裏庭', kind: 'floor', size: [10, 0.06, 8],
    desc: '원작 三-二(fig11)·七-二·八-三: 張出縁 바로 아래 최근 枯芝를 태운 땅, 검은 흙이 비로 질척하고 타다 남은 노란 잔디. ① 약 20cm 장화 자국 — 造園倉庫(서쪽)에서 시작해 건물을 따라 와서, 복로에 창고로 직진하다 7~8보째 폭 3척 노란 잔디 띠를 이유 없이 넘고 두 걸음째 번개형으로 꺾여 건물 쪽으로 붙는다(黄視症의 사람이 노란 잔디를 물웅덩이로 착각). ② 26~27cm 套靴 자국 — 동쪽 출입문에서 張出間 바깥을 활 모양으로 따라 온다. 둘 다 乾板 파편 있는 곳과 왕복, 빗자국 없음(11시 반 이후). 원점은 裏庭 (10, 4), 북쪽(−z) 끝이 본관 벽.',
    build: () => {
      const g = grp();
      const tex = tmat('burnt-lawn', tx('burnt-lawn', 400, 320, (x, w, h) => {
        x.fillStyle = '#2a241e'; x.fillRect(0, 0, w, h); const r = rnd(171);
        for (let i = 0; i < 300; i++) { x.fillStyle = r() > 0.6 ? 'rgba(80,70,50,.4)' : 'rgba(10,8,6,.4)'; x.fillRect(r() * w, r() * h, 3, 3); }
        x.fillStyle = '#b89a4a'; x.fillRect(0, h * 0.52, w, h * 0.11);
        for (let i = 0; i < 160; i++) { x.fillStyle = 'rgba(200,170,90,.7)'; x.fillRect(r() * w, h * (0.5 + r() * 0.15), 2, 5); }
        x.fillStyle = 'rgba(200,210,215,.8)'; for (let i = 0; i < 12; i++) x.fillRect(w * 0.5 + r() * 20, h * 0.1 + r() * 20, 3, 2);
        const pr = (px, pz, len, wid, col) => { x.fillStyle = col; x.beginPath(); x.ellipse(px, pz, wid, len, 0, 0, 7); x.fill(); };
        for (let i = 0; i < 9; i++) pr(8 + i * 22, h * 0.08 + (i % 2) * 6, 5, 2.5, 'rgba(10,8,6,.9)');
        for (let i = 0; i < 7; i++) pr(w * 0.5 - i * 22, h * 0.22 + i * 14, 5, 2.5, 'rgba(10,8,6,.9)');
        pr(w * 0.5 - 7 * 22 - 8, h * 0.72, 5, 2.5, 'rgba(10,8,6,.9)'); pr(w * 0.5 - 8 * 22, h * 0.6 - 60, 5, 2.5, 'rgba(10,8,6,.9)');
        x.strokeStyle = 'rgba(10,8,6,.6)'; x.lineWidth = 1; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(w * 0.5 - 7 * 22, h * 0.36); x.lineTo(w * 0.5 - 7 * 22 - 8, h * 0.72); x.lineTo(w * 0.5 - 8 * 22 + 6, h * 0.66); x.lineTo(w * 0.5 - 8 * 22, h * 0.1); x.stroke(); x.setLineDash([]);
        for (let i = 0; i < 12; i++) { const t = i / 11, a = PI * t; pr(w - 10 - t * (w * 0.5 - 10), h * 0.1 + Math.sin(a) * h * 0.35, 6.5, 3, 'rgba(0,0,0,.85)'); }
      }));
      g.add(B(10, 0.02, 8, null, 0, 0.01, 0, { mat: tex, ink: false }));
      const r = rnd(173); for (let i = 0; i < 14; i++) g.add(B(0.12, 0.04, 0.05, C.grassY, -4.6 + r() * 9.2, 0.04, 0.3 + r() * 0.75, { ink: false }));
      return g;
    },
  });

  // =====================================================================
  // 방 10. 礼拝堂·殯室
  // =====================================================================
  R('chapel-great-door', {
    name: '예배당 큰 문(십자가와 방패형 부조)', room: '礼拝堂', kind: 'wall', size: [2.6, 4.3, 0.3],
    desc: '원작 二-二: 広間을 가로질러 십자가와 방패형 부조가 붙은 大扉 — 문 앞에 召使 보초. 연주회 밤 암전 직전 津多子가 이 입구로 들어와 문 옆 스위치 곁을 지나 최전열에 앉았다(스위치 바로 아래 바닥에 羽織紐 고리). 고증 추정: 양여닫이 각 1.0×3.6m 오크, 장밋빛 切石 첨두 아치 문틀, 무쇠 띠 경첩과 고리 손잡이. 상태: o.open(0~1).',
    build: (o = {}) => {
      const g = grp(); const W = 2.0, H = 3.6;
      [-1, 1].forEach((s) => g.add(B(0.3, H, 0.3, C.rose, s * (W / 2 + 0.15), H / 2, 0.15, { t: 0.005 })));
      const arch = amat('pointed-arch', tx('pointed-arch', 256, 96, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#b98a7a'; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.6); x.quadraticCurveTo(w * 0.1, 0, w / 2, 0); x.quadraticCurveTo(w * 0.9, 0, w, h * 0.6); x.lineTo(w, h); x.lineTo(w - 30, h); x.quadraticCurveTo(w * 0.8, h * 0.2, w / 2, h * 0.22); x.quadraticCurveTo(w * 0.2, h * 0.2, 30, h); x.fill(); x.strokeStyle = '#8a6a5a'; x.lineWidth = 3; x.stroke(); }));
      g.add(plane(2.6, 0.7, arch, 0, H + 0.35, 0.28));
      g.add(B(2.6, 0.7, 0.26, 0x6a4a3a, 0, H + 0.35, 0.13, { ink: false }));
      [-1, 1].forEach((s) => {
        const leaf = grp(); const lw = W / 2;
        leaf.add(B(lw - 0.01, H - 0.01, 0.08, C.oak, -s * lw / 2, H / 2, 0, { t: 0.004 }));
        leaf.add(B(0.08, 0.9, 0.03, C.oakD, -s * lw / 2, 2.55, 0.05, { t: 0.002 })); leaf.add(B(0.5, 0.08, 0.03, C.oakD, -s * lw / 2, 2.75, 0.05, { t: 0.002 }));
        leaf.add(ext(shape([[-0.22, 0.25], [0.22, 0.25], [0.22, -0.05], [0, -0.3], [-0.22, -0.05]]), 0.03, C.oakD, -s * lw / 2, 1.3, 0.055));
        [0.5, 1.8, 3.1].forEach((y) => leaf.add(B(lw * 0.8, 0.05, 0.012, C.iron, -s * lw * 0.4, y, 0.046, { t: 0.002 })));
        leaf.add(tor(0.07, 0.012, C.iron, -s * (lw - 0.15), 1.25, 0.07, { ts: 14 }));
        leaf.position.set(s * W / 2, 0, 0.1); leaf.rotation.y = s * -(o.open || 0) * 1.3; g.add(leaf);
      });
      return g;
    },
  });

  R('fan-vault-shaft', {
    name: '불화살처럼 늘어선 작은 원기둥 다발과 부채꼴 궁륭의 시작부', room: '礼拝堂', kind: 'floor', size: [1.63, 8.97, 0.87],
    desc: '원작 二-二: 乳香 연기와 빛이 火箭처럼 늘어선 小円柱를 타고 올라 扇形으로 모이는 穹窿까지. 음이 기둥에서 기둥으로 반사된다. 고증 추정: 장밋빛 切石 벽에 붙은 지름 12cm 小円柱 5개 다발(높이 6.8m), 柱頭 띠에서 부채꼴로 퍼지는 갈비 7개가 꼭대기 9.0m로. 벽에 등을 대고(−z) 방 안쪽(+z)으로 펼쳐진다.',
    build: () => {
      const g = grp(); const c = C.rose;
      g.add(B(0.9, 0.3, 0.5, C.limeD, 0, 0.15, 0, { t: 0.005 }));
      [-0.3, -0.15, 0, 0.15, 0.3].forEach((x, i) => g.add(Y(0.06, 0.06, 6.5, c, x, 0.3 + 3.25, (i % 2) * 0.08 - 0.05, { seg: 10 })));
      g.add(B(1.0, 0.15, 0.55, C.limeD, 0, 6.88, 0, { t: 0.004 }));
      for (let k = 0; k < 7; k++) { const a = -PI / 2 + (k / 6) * PI; g.add(rod([0, 6.95, 0], [Math.sin(a) * 0.78, 8.95, Math.max(0, Math.cos(a)) * 0.5 + 0.05], 0.045, c, { seg: 6 })); }
      return g;
    },
  });

  R('prism-candelabrum', {
    name: '세모기둥 큰 촛대와 유향 향로', room: '礼拝堂', kind: 'floor', size: [1.28, 2.3, 0.5],
    desc: '원작 二-二·八-三: 성단의 약한 촛불, 三稜形 큰 촛대 앞에 乳香, 褐色 증기 미립자가 자욱하다. 연주 중 クリヴォフ가 薔薇乳香을 피웠다(レヴェズ의 연상 "Rosen Weihrauch"). 고증 추정: 성주간 테네브레 촛대 같은 삼각형 촛대(초 15개, 높이 2.3m)와 앞의 놋쇠 향로. 상태: o.lit === false 면 초가 꺼지고 연기가 없다.',
    build: (o = {}) => {
      const g = grp(); const lit = o.lit !== false;
      [0, 2.09, 4.19].forEach((a) => g.add(rod([0, 0.3, -0.05], [Math.sin(a) * 0.3, 0.0, -0.05 + Math.cos(a) * 0.2], 0.02, C.brassD)));
      g.add(lathe([[0.05, 0], [0.03, 0.3], [0.05, 0.6], [0.03, 0.9], [0.06, 0.95]], C.brass, 0, 0.3, -0.05, { seg: 12 }));
      const top = [0, 2.08, -0.05], L = [-0.62, 1.25, -0.05], Rr = [0.62, 1.25, -0.05];
      g.add(rod(L, top, 0.022, C.brass)); g.add(rod(Rr, top, 0.022, C.brass)); g.add(rod(L, Rr, 0.022, C.brass));
      for (let i = 0; i < 7; i++) { const t = (i + 0.5) / 7; [L, Rr].forEach((p) => candle(g, p[0] + (top[0] - p[0]) * t, p[1] + (top[1] - p[1]) * t, -0.05, 0.12, 0.012, lit)); }
      candle(g, 0, 2.1, -0.05, 0.14, 0.013, lit);
      g.add(Y(0.025, 0.04, 0.6, C.brassD, 0, 0.3, 0.2));
      g.add(lathe([[0.02, 0], [0.09, 0.04], [0.1, 0.09], [0.06, 0.1]], C.brass, 0, 0.6, 0.2, { seg: 14 }));
      if (lit) g.add(cone(0.12, 0.9, null, 0, 1.15, 0.2, { mat: MIST, ink: false, rx: PI }));
      return g;
    },
  });

  R('concert-dais', {
    name: '성단 앞 반원형 연주대(의자와 보면대)', room: '礼拝堂', kind: 'floor', size: [7.2, 1.67, 4.25],
    desc: '원작 二-二·七-二·八-一(fig49): 성단 앞 반원형 演奏台와 객석으로 내려가는 가운데 계단. 연주회 밤 왼쪽부터 旗太郎·セレナ·クリヴォフ, 오른쪽 끝 하프 伸子. 평소엔 4인이 도미니코회 흑백 수도복으로 연주. 고증 추정: 반지름 3.6m·높이 0.54m 오크 단(暗紅 융단), 앞 가운데 3단 계단(폭 1.4m), 의자 4·보면대 3. 평평한 쪽(−z)이 성단 쪽.',
    build: () => {
      const g = grp(); const zc = -2.15, Rr = 3.6, h = 0.54;
      g.add(M(new THREE.CylinderGeometry(Rr, Rr, h, 32, 1, false, -PI / 2, PI), C.oakD, 0, h / 2, zc, { edges: false }));
      g.add(M(new THREE.CylinderGeometry(Rr - 0.15, Rr - 0.15, 0.01, 32, 1, false, -PI / 2, PI), C.lacqR, 0, h + 0.005, zc, { ink: false }));
      g.add(B(2 * Rr, h, 0.05, C.oakD, 0, h / 2, zc + 0.025, { ink: false }));
      for (let i = 0; i < 3; i++) g.add(B(1.4, h - i * 0.18, 0.25, C.oak, 0, (h - i * 0.18) / 2, zc + Rr + 0.125 + i * 0.25 - 0.1, { t: 0.004 }));
      [[-2.6, 1.4], [-1.3, 2.6], [1.3, 2.6], [2.8, 1.4]].forEach(([x, z]) => {
        const cg = grp(B(0.44, 0.04, 0.42, C.oakD, 0, 0.46, 0), B(0.44, 0.5, 0.04, C.oakD, 0, 0.72, -0.2));
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => cg.add(B(0.035, 0.46, 0.035, C.oakD, sx * 0.19, 0.23, sz * 0.18)));
        cg.position.set(x, h, zc + z); cg.rotation.y = Math.atan2(-x, -(z - 1.0)) + PI; g.add(cg);
      });
      [[-2.2, 1.9], [-0.9, 3.0], [0.9, 3.0]].forEach(([x, z]) => { g.add(Y(0.012, 0.012, 1.0, C.iron, x, h + 0.5, zc + z, { seg: 6 })); g.add(B(0.4, 0.28, 0.01, C.iron, x, h + 1.0, zc + z, { rx: -0.4, t: 0.002 })); g.add(Y(0.15, 0.15, 0.015, C.iron, x, h + 0.008, zc + z, { seg: 3 })); });
      return g;
    },
  });

  R('concert-harp', {
    name: '노부코의 페달 하프', room: '礼拝堂', kind: 'floor', size: [0.4, 1.8, 0.86],
    desc: '원작 七-二·八-一·八-三: 두 번째 곡(クリヴォフ 작곡 변ロ조 하프와 현악3중주)의 하프는 伸子. 소등 직전 전 현 글리산도 중, 소등 순간 반동으로 페달을 모두 밟아 잔향 속에 하프의 唸り가 밟은 순서대로 일어나 "다가오는 기척"처럼 들렸다 — 그 소리에 クリヴォフ가 물러서다 伸子 쪽으로 왔다. 伸子는 하프 앞틀에 손을 걸고 숨죽였다고 말한다. 고증 추정: 높이 1.8m 더블 액션 페달 하프(페달 7개), 금박 기둥. 상태: o.pedals 면 페달 7개가 모두 밟혀 있다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.4, 0.12, 0.5, C.gilt, 0, 0.06, 0, { t: 0.004 }));
      for (let i = 0; i < 7; i++) { const x = -0.18 + i * 0.06; g.add(B(0.025, 0.015, 0.1, C.brassD, x, o.pedals ? 0.025 : 0.05, 0.28, { t: 0.002 })); }
      g.add(Y(0.035, 0.03, 1.62, C.gilt, 0, 0.12 + 0.81, 0.18, { seg: 12 }));
      g.add(lathe([[0.03, 0], [0.06, 0.06], [0.05, 0.12], [0.02, 0.16]], C.gilt, 0, 1.74, 0.18, { seg: 12, s: [1, 0.4, 1] }));
      const sb = ext(shape([[0, 0], [0.12, 0], [0.04, 1.45], [0, 1.45]]), 0.2, 0xb08a5a, 0, 0.82, -0.18, { ry: PI / 2, rx: -0.42 });
      g.add(sb);
      g.add(rod([0, 1.72, 0.18], [0, 1.6, -0.48], 0.03, C.gilt));
      const st = amat('harp-strings', tx('harp-strings', 128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); for (let i = 0; i < 30; i++) { x.strokeStyle = i % 7 === 0 ? 'rgba(160,40,40,.9)' : i % 7 === 4 ? 'rgba(40,40,120,.8)' : 'rgba(240,230,200,.9)'; x.lineWidth = 1.5; const px = 4 + i * 4; x.beginPath(); x.moveTo(px, h * (0.02 + i * 0.012)); x.lineTo(px, h * (0.98 - (i / 30) * 0.4)); x.stroke(); } }));
      g.add(plane(0.6, 1.4, st, 0, 1.0, -0.15, { ry: PI / 2 }));
      return g;
    },
  });

  R('chapel-pew', {
    name: '예배당 객석 장의자', room: '礼拝堂', kind: 'floor', size: [3.06, 0.97, 0.6],
    desc: '원작 七-二·八-一(fig49): 성단을 향한 객석 의자 열 — 최전열 왼쪽 끝이 津多子의 자리, 맨 뒷줄이 法水 일행. 연주회 초대객 약 20명. 고증 추정: 길이 3.0m 오크 장의자, 고딕 첨두형 양끝 판. 앞면(+z)이 앉는 쪽이므로 성단(북)을 보려면 ry 180.',
    build: () => {
      const g = grp();
      g.add(B(3.0, 0.05, 0.42, C.oak, 0, 0.44, 0.04, { t: 0.004 }));
      g.add(B(3.0, 0.5, 0.04, C.oak, 0, 0.72, -0.2, { t: 0.004 }));
      g.add(B(2.9, 0.08, 0.04, C.oakD, 0, 0.16, 0.0, { ink: false }));
      [-1, 1].forEach((s) => g.add(ext(shape([[-0.3, 0], [0.3, 0], [0.3, 0.75], [0, 0.95], [-0.3, 0.75]]), 0.06, C.oakD, s * 1.5, 0.475, 0.0, { ry: PI / 2 })));
      return g;
    },
  });

  R('grand-chandelier', {
    name: '연주회 밤의 임시 큰 샹들리에', room: '礼拝堂', kind: 'floor', size: [1.64, 2, 1.64],
    desc: '원작 七-二·八-一: 공개 연주회 밤만 천장에 다는 임시 大装飾灯. 하프 글리산도가 사라지고 旗太郎의 제1바이올린이 주제를 켜는 순간 꺼졌다 — 本開閉器는 礼拝堂에서 복도 건너 殯室 前室. 고증 추정: 놋쇠 3단 고리 텅스텐 전구 24구와 유리 드롭, 사슬. 천장 9.0m에서 사슬을 늘여 바닥 위 약 5m에 건다. 상태: o.lit === false 면 꺼진다.',
    build: (o = {}) => {
      const g = grp(); const lit = o.lit !== false;
      g.add(Y(0.012, 0.012, 1.1, C.brassD, 0, 1.55, 0, { seg: 6 }));
      g.add(lathe([[0, 0], [0.12, 0.05], [0.15, 0.15], [0.06, 0.3], [0.03, 0.45]], C.brass, 0, 0.1, 0, { seg: 16 }));
      [[0.8, 0.45, 12], [0.55, 0.75, 8], [0.3, 1.0, 4]].forEach(([r, y, n]) => {
        g.add(tor(r, 0.015, C.brass, 0, y, 0, { rx: PI / 2, ts: 32 }));
        for (let k = 0; k < n; k++) { const a = (k / n) * PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r; g.add(Y(0.012, 0.016, 0.05, C.brass, x, y + 0.03, z, { seg: 6, ink: false })); g.add(lit ? T.glow(C.bulb, 0.035, 0.05, 0.035, x, y + 0.08, z) : S(0.02, 0xe8e4d8, x, y + 0.08, z, { ink: false })); g.add(M(new THREE.OctahedronGeometry(0.018), GLASS, x, y - 0.05, z, { ink: false })); }
        for (let k = 0; k < 4; k++) { const a = (k / 4) * PI * 2 + 0.4; g.add(rod([0, y + 0.2, 0], [Math.cos(a) * r, y, Math.sin(a) * r], 0.008, C.brassD)); }
      });
      return g;
    },
  });

  R('washstand-row', {
    name: '예배당 뒤 복도의 세면대 3개', room: '礼拝堂 뒤 복도', kind: 'wall', size: [2.8, 0.76, 0.54],
    desc: '원작 八-一·八-三(fig49): 복도 한쪽 벽에 壁灯 하나, 맞은편 벽에 洗手台 3개. 융단이 없어 발소리가 나므로 연주 중엔 表廊下를 쓴다. 범인은 꼭지 3개를 다 틀어 넘친 물이 경사를 따라 문지방의 漆喰 틈으로 殯室 계단에 폭포처럼 떨어지게 했다(電気煖炉와 함께 증기). 고증 추정: 흰 사기 세면대 3개(폭 0.6m, 높이 0.8m), 무쇠 까치발, 대리석 등판, 놋쇠 꼭지. 상태: o.running 이면 물이 넘쳐 바닥으로 흐른다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(2.8, 0.45, 0.03, C.marble, 0, 1.02, 0.015, { t: 0.004 }));
      [-0.9, 0, 0.9].forEach((x) => {
        g.add(lathe([[0.0, 0], [0.18, 0.02], [0.27, 0.12], [0.28, 0.16], [0.25, 0.16], [0.16, 0.05], [0, 0.04]], C.porcelain, x, 0.66, 0.3, { seg: 18, edges: false, s: [1, 1, 0.85] }));
        [-1, 1].forEach((s) => g.add(ext(shape([[0, 0], [0.32, 0], [0, -0.28]]), 0.03, C.iron, x + s * 0.18, 0.62, 0.17, { ry: -PI / 2 })));
        g.add(rod([x, 1.0, 0.03], [x, 1.0, 0.16], 0.012, C.brass)); g.add(rod([x, 1.0, 0.16], [x, 0.9, 0.2], 0.01, C.brass)); g.add(B(0.05, 0.02, 0.02, C.brass, x, 1.06, 0.06, { t: 0.002 }));
        if (o.running) { g.add(Y(0.006, 0.006, 0.08, null, x, 0.86, 0.21, { mat: WATER, ink: false })); g.add(B(0.2, 0.66, 0.01, null, x + 0.1, 0.33, 0.52, { mat: WATER, ink: false })); }
      });
      if (o.running) g.add(B(2.6, 0.004, 0.5, null, 0, 0.002, 0.4, { mat: WATER, ink: false }));
      return g;
    },
  });

  R('mortuary-door', {
    name: '안치실 문(예수 수난과 성 패트릭 십자가, 텀블러 자물쇠)', room: '殯室', kind: 'wall', size: [1.4, 2.5, 0.2],
    desc: '원작 八-一: 塗油式 전에 시체를 두던 殯室(モーチュアリー・ルーム), 지금은 잡구실. 문엔 예수 수난과 성 패트릭 십자가, 구식 槓杵(텀블러) 자물쇠. 문 아래 틈으로 물이 기어 나오고, 熊城이 도끼로 손잡이 위 판을 부수자 자물쇠가 나사째 늘어지고 쐐기형 구멍으로 온천 같은 증기가 뿜어졌다. 열쇠는 前室 안에서 レヴェズ의 주머니에. 고증 추정: 1.0×2.3m 오크, 쇠 상자 자물쇠. 상태: o.broken 이면 손잡이 위 판이 부서지고 자물쇠가 늘어지며 증기, o.open(0~1).',
    build: (o = {}) => {
      const d = reliefDoor('mortuary', 1.0, 2.3, C.oak, C.oakD, reliefDraw([[0.5, 0.95, 0.7, 0, true]], (x, w, h) => { x.fillStyle = '#3e2a18'; x.fillRect(w * 0.47, h * 0.08, w * 0.06, h * 0.85); x.fillRect(w * 0.25, h * 0.25, w * 0.5, h * 0.05); }), o, { rh: 0.7, ry0: 1.75 });
      const sp = tmat('st-patrick-cross', tx('st-patrick-cross', 64, 64, (x, w, h) => { x.fillStyle = '#e8e0d0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a8322a'; x.lineWidth = 12; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, h); x.moveTo(w, 0); x.lineTo(0, h); x.stroke(); }));
      d.leaf.add(plane(0.4, 0.4, sp, 0.5, 0.55, 0.0485));
      d.leaf.add(B(0.16, 0.22, 0.06, C.iron, 0.82, 1.02, 0.065, { t: 0.003 }));
      if (o.broken) {
        d.leaf.add(plane(0.3, 0.22, DARK, 0.75, 1.3, 0.0365));
        [[0.62, 1.36, 0.5], [0.86, 1.22, -0.6]].forEach(([x, y, rz]) => d.leaf.add(B(0.14, 0.03, 0.02, C.oakL, x, y, 0.05, { rz })));
        d.g.add(B(0.16, 0.22, 0.06, C.iron, 0.4, 0.9, 0.18, { rz: 0.5, t: 0.003 }));
        d.g.add(S(0.25, null, 0.3, 1.35, 0.35, { mat: MIST, ink: false, s: [1, 1.4, 0.8] }));
      }
      return d.g;
    },
  });

  R('electric-heater', {
    name: '앞방의 전기난로(반사경식)', room: '殯室', kind: 'floor', size: [0.37, 0.56, 0.34],
    desc: '원작 八-一·八-三: 前室 문 옆 点滅器 아래의 電気煖炉. 熊城이 플러그를 뽑았다. 洗手台 물(湯滝)과 함께 前室을 증기·고온으로 채워, 竜舌蘭 섬유를 수축시키고 열쇠구멍으로 증기 고리를 中室로 밀어 올렸다. 고증 추정: 昭和 초 국산 반사경식 전기난로 — 구리 포물면 반사판(지름 0.36m), 가운데 사기 원뿔 발열체에 니크롬선, 철망 가드, 받침대. 상태: o.on 이면 발열체가 주황으로 빛난다.',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(0.15, 0.17, 0.03, C.iron, 0, 0.015, 0, { seg: 18 }));
      g.add(Y(0.015, 0.015, 0.2, C.iron, 0, 0.13, 0));
      const dish = M(new THREE.LatheGeometry(V2([[0.0, 0], [0.08, 0.01], [0.14, 0.05], [0.18, 0.11]]), 22), T.mat(C.copper, { side: THREE.DoubleSide }), 0, 0.38, -0.02, { rx: PI / 2, edges: false });
      g.add(dish);
      g.add(cone(0.03, 0.09, C.porcelain, 0, 0.38, 0.03, { rx: PI / 2, seg: 10 }));
      for (let i = 0; i < 4; i++) g.add(tor(0.025 - i * 0.004, 0.002, o.on ? 0xff7a2a : 0x5a4a3a, 0, 0.38, 0.0 + i * 0.016, { ts: 12 }));
      if (o.on) g.add(T.glow(0xff8a3a, 0.05, 0.05, 0.05, 0, 0.38, 0.04));
      g.add(tor(0.18, 0.004, C.iron, 0, 0.38, 0.1, { ts: 28 }));
      [0, 1, 2, 3].forEach((k) => { const a = k * PI / 4; g.add(rod([Math.cos(a) * 0.18, 0.38 + Math.sin(a) * 0.18, 0.1], [-Math.cos(a) * 0.18, 0.38 - Math.sin(a) * 0.18, 0.1], 0.0025, C.iron)); });
      return g;
    },
  });

  R('knife-switch-box', {
    name: '앞방의 주 개폐기 함(나이프 스위치)', room: '殯室', kind: 'wall', size: [0.4, 0.5, 0.15],
    desc: '원작 八-一·八-三: 前室 벽의 本開閉器 函 — 뚜껑이 열리고 接触刃(나이프 스위치)의 자루가 아래로 내려가 있었다(검사가 다시 올림). 竜舌蘭 섬유를 손잡이에 감아 두면 습기로 수축해 스위치를 내리고, 손잡이가 아래로 가면 섬유가 쑥 빠져 물에 떨어져 배수구로 흘러간다. 고증 추정: 철함 0.4×0.5×0.15m, 사기 받침 위 2극 나이프 스위치와 퓨즈, 검은 절연 손잡이. 높이 1.6m. 상태: o.open 이면 뚜껑이 열린다, o.off 면 칼날이 내려간다, o.fiber 면 손잡이에 섬유가 감겨 있다.',
    build: (o = {}) => {
      const g = grp(); const y = 1.6;
      g.add(B(0.4, 0.5, 0.02, C.iron, 0, y, 0.01, { t: 0.003 }));
      [-1, 1].forEach((s) => { g.add(B(0.02, 0.5, 0.13, C.iron, s * 0.19, y, 0.075, { t: 0.002 })); g.add(B(0.4, 0.02, 0.13, C.iron, 0, y + s * 0.24, 0.075, { t: 0.002 })); });
      g.add(B(0.3, 0.38, 0.02, C.porcelain, 0, y, 0.03, { t: 0.002 }));
      [-0.06, 0.06].forEach((x) => { g.add(B(0.03, 0.04, 0.03, C.copper, x, y + 0.1, 0.05, { t: 0.002 })); g.add(B(0.03, 0.04, 0.03, C.copper, x, y - 0.12, 0.05, { t: 0.002 })); g.add(Y(0.012, 0.012, 0.06, C.porcelain, x, y - 0.06, 0.05, { seg: 8 })); });
      const blades = grp(B(0.012, 0.16, 0.006, C.copper, -0.06, 0.08, 0, { t: 0.001 }), B(0.012, 0.16, 0.006, C.copper, 0.06, 0.08, 0, { t: 0.001 }), B(0.16, 0.02, 0.02, 0x1a1a1a, 0, 0.16, 0, { t: 0.002 }), Y(0.012, 0.012, 0.05, 0x1a1a1a, 0, 0.16, 0.03, { rx: PI / 2, seg: 8 }));
      if (o.fiber) blades.add(tor(0.016, 0.003, 0xd8c89a, 0, 0.16, 0.03, { ts: 10 }));
      blades.position.set(0, y - 0.12, 0.065); blades.rotation.x = o.off ? -2.4 : 0; g.add(blades);
      const lid = grp(B(0.4, 0.5, 0.012, C.ironL, 0.2, 0, 0, { t: 0.002 }));
      lid.position.set(-0.2, y, 0.145); lid.rotation.y = o.open ? -1.9 : 0; g.add(lid);
      return g;
    },
  });

  R('st-patrick-door', {
    name: '가운데 방과 시신실 사이의 성 패트릭 찬시를 새긴 문', room: '殯室', kind: 'wall', size: [1.4, 2.4, 0.2],
    desc: '원작 八-一: 石灰石 積石의 中室(霊舞室) 막다른 곳, 문면에 성 패트릭 찬시 "異教徒の凶律に対し、また女人・鍛工及びドルイド呪僧の呪文に対して" 전문. 의외로 스윽 열렸고, 그 너머 屍室에 새 구두 자국 몇 줄이 垂幕 뒤로. 고증 추정: 1.0×2.2m 오크 문짝에 새긴 글(원작 인용 구절), 위에 켈트 십자가, 석회석 문틀. 상태: o.open(0~1).',
    build: (o = {}) => {
      const d = reliefDoor('st-patrick', 1.0, 2.2, C.oak, C.oakD, (x, w, h) => {
        x.fillStyle = '#6a4a2c'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#3e2a18'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, 34, 18, 0, 7); x.stroke(); x.fillStyle = '#3e2a18'; x.fillRect(w / 2 - 5, 8, 10, 60); x.fillRect(w / 2 - 28, 30, 56, 9);
        vtext(x, ['이교도의 흉한 율법에 맞서,', '또 여인과 대장장이와', '드루이드 주술사의', '주문에 맞서'], w * 0.8, 90, 17, '#e8d0a0', 1.45);
      }, o, { rh: 1.4, ry0: 1.35, frame: C.lime });
      return d.g;
    },
  });

  R('bier-curtain', {
    name: '시신실의 휘장과 쇠막대', room: '殯室', kind: 'floor', size: [4.81, 3.55, 0.1],
    desc: '원작 八-一: 屍室 안쪽 垂幕 너머가 最奥 棺室. 熊城이 垂幕을 젖히는 순간 머리 위 垂幕 鉄棒이 삐걱였다 — レヴェズ는 棺台 끝에 서서 이 쇠막대에 가죽끈으로 목을 맸다(쇠막대 탄성으로 몸이 돌아 끈 꼬임 결절). 사람과 끈은 만들지 않고 쇠막대·垂幕만(설계서 0절). 고증 추정: 방 폭 4.8m 무쇠 막대(높이 3.4m, 양끝 천장 고정쇠), 짙은 회자색 무거운 천. 상태: o.open 이면 垂幕이 한쪽으로 젖혀진다.',
    build: (o = {}) => {
      const g = grp(); const W = 4.8, n = 16;
      g.add(Y(0.02, 0.02, W, C.iron, 0, 3.4, 0, { rz: PI / 2, seg: 8 }));
      [-1, 1].forEach((s) => g.add(B(0.05, 0.2, 0.05, C.iron, s * (W / 2 - 0.05), 3.5, 0)));
      for (let i = 0; i < n; i++) {
        const fw = o.open ? 0.07 : W / n, x0 = o.open ? -W / 2 + 0.05 + i * 0.07 : -W / 2 + fw * (i + 0.5);
        g.add(B(fw * 1.04, 3.3, 0.04, 0x3a2a32, x0, 0.05 + 1.65, (i % 2 ? 0.03 : -0.03), { t: 0.003, edges: false }));
      }
      return g;
    },
  });

  R('bier-table', {
    name: '시신실의 관 받침대(다리 4개)', room: '殯室', kind: 'floor', size: [2, 0.75, 0.8],
    desc: '원작 八-一: 最奥 棺室에 다리 4개의 棺台뿐. レヴェズ는 그 끝에 서서 두 손으로 끈을 잡고 발을 뗐다. 증거품(칼라)은 이 위에 놓는다. 고증 추정: 2.0×0.8m 오크 판, 돌림 다리 4개와 가로대. 상태: o.shoe 면 벗겨진 구두 한 짝이 놓여 있다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(2.0, 0.08, 0.8, C.oakD, 0, 0.71, 0, { t: 0.004 }));
      g.add(B(1.9, 0.1, 0.7, C.oak, 0, 0.62, 0, { t: 0.003 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0.05, 0], [0.06, 0.05], [0.035, 0.15], [0.05, 0.3], [0.035, 0.5], [0.045, 0.57]], C.oakD, sx * 0.88, 0, sz * 0.3, { seg: 10 })));
      [-1, 1].forEach((s) => g.add(B(1.7, 0.04, 0.04, C.oakD, 0, 0.15, s * 0.3)));
      if (o.shoe) { g.add(B(0.1, 0.06, 0.27, 0x1a1412, 0.6, 0.78, 0.1, { ry: 0.4, t: 0.003 })); g.add(S(0.05, 0x1a1412, 0.66, 0.79, 0.22, { s: [0.9, 0.6, 1.1] })); }
      return g;
    },
  });

  R('crown-pins', {
    name: '왕관 핀 2개(알렉산드라이트와 루비)', room: '礼拝堂', kind: 'hand', size: [0.16, 0.04, 0.1],
    desc: '원작 八-二·八-三: レヴェズ는 공개 청혼의 답을 王冠(クラウン) 핀 2개로 달라 했다 — 백금 台에 120~130캐럿쯤 마키즈형 凸刻面, 하나는 루비(피 = 거절), 하나는 알렉산드라이트(노랑 = 승낙). 伸子는 알렉산드라이트를 달았다고 말하지만, 알렉산드라이트는 낮빛에선 녹황, 백열 전등빛에선 진홍 — 연주회 전등 아래에서 거절로 보였다. "色は黄なる秋、夜の灯を過ぎれば紅き春の花とならん". 고증 추정: 보석 3.5×2cm, 벨벳 받침. 상태: o.lamp 면 백열 전등 아래(알렉산드라이트가 진홍으로 보인다).',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.16, 0.015, 0.1, 0x2a1a2a, 0, 0.0075, 0, { t: 0.002 }));
      [[-0.04, o.lamp ? 0x9a2a4a : 0x4f8a5e], [0.04, 0x9a1a2a]].forEach(([x, col]) => {
        g.add(Y(0.0015, 0.0015, 0.08, C.plat, x, 0.018, 0.0, { rx: PI / 2, seg: 6, ink: false }));
        g.add(tor(0.016, 0.0025, C.plat, x, 0.022, -0.03, { rx: PI / 2, ts: 14 }));
        for (let k = 0; k < 5; k++) { const a = (k / 5) * PI * 2; g.add(cone(0.003, 0.012, C.plat, x + Math.cos(a) * 0.016, 0.03, -0.03 + Math.sin(a) * 0.016, { seg: 4, ink: false })); }
        g.add(M(new THREE.OctahedronGeometry(0.012), T.mat(col, { emissive: col, emissiveIntensity: 0.25 }), x, 0.034, -0.03, { ink: false, s: [1.0, 0.7, 1.7] }));
      });
      return g;
    },
  });

  R('musician-costume', {
    name: '주홍 궁정 악사 의상과 탈레랑식 짧은 가발', room: '礼拝堂', kind: 'floor', size: [0.64, 1.73, 0.39],
    desc: '원작 七-二·八-一: 연주회 밤 악사 모두 탈레랑식 짧은 下髪 가발과 눈부신 朱色 궁정악사(シュヴェツィンゲン풍) 의상 — 의상이 같아 암전 중엔 누가 쓰러졌는지 알 수 없었다(가발 틈의 흰 붕대로 クリヴォフ를 알아봄). 고증 추정: 换衣室 옷걸이 마네킹, 금몰 두른 진홍 긴 저고리와 조끼, 흰 가발.',
    build: () => {
      const g = grp();
      [0, 2.09, 4.19].forEach((a) => g.add(rod([0, 0.25, 0], [Math.sin(a) * 0.25, 0.0, Math.cos(a) * 0.2], 0.012, C.oakD)));
      g.add(Y(0.012, 0.012, 0.9, C.oakD, 0, 0.6, 0));
      g.add(lathe([[0.26, 0], [0.24, 0.25], [0.2, 0.45], [0.19, 0.6], [0.22, 0.72], [0.12, 0.8]], C.scarlet, 0, 0.62, 0, { seg: 18, s: [1, 1, 0.7] }));
      [0.7, 0.98, 1.3].forEach((y) => g.add(tor(y < 1 ? 0.22 : 0.2, 0.008, C.gilt, 0, y, 0, { rx: PI / 2, ts: 24, s: [1, 0.7, 1] })));
      g.add(B(0.12, 0.45, 0.01, 0xe8d8a0, 0, 1.15, 0.14, { ink: false }));
      [-1, 1].forEach((s) => g.add(Y(0.045, 0.04, 0.5, C.scarlet, s * 0.24, 1.15, 0, { rz: s * 0.15 })));
      g.add(Y(0.04, 0.05, 0.08, C.porcelain, 0, 1.46, 0));
      g.add(S(0.1, 0xe8e4dc, 0, 1.6, 0.0, { s: [0.9, 1.05, 1] }));
      [[0, 1.66, -0.03], [-0.07, 1.6, -0.03], [0.07, 1.6, -0.03], [-0.08, 1.55, 0.0], [0.08, 1.55, 0.0]].forEach(([x, y, z]) => g.add(S(0.055, 0xf0ece4, x, y, z)));
      g.add(Y(0.015, 0.01, 0.12, 0xf0ece4, 0, 1.47, -0.1));
      return g;
    },
  });

  R('agave-collar', {
    name: '레베즈의 윙칼라(속에 용설란 그물, 엄지 모양 타원 둘)', room: '殯室', kind: 'hand', size: [0.12, 0.06, 0.14],
    desc: '원작 八-一·八-三: 검시에서 レヴェズ 목의 연골 아래 기관 양쪽에 두 엄지 자국 — 算哲의 忘れな壺 지문과 같아 "算哲 생존설"이 일었다. 法水가 칼라(襟布)를 찢자 합친 천 사이에서 오그라든 갈색 그물 띠, 앞면에 여러 겹 엮은 엄지 모양 타원 2개 = 竜舌蘭 섬유. 前室의 湯滝로 습도가 오르자 수축해 목을 서서히 조였다. 고증 추정: 풀 먹인 흰 윙칼라(둘레 38cm). 상태: o.open 이면 찢어 펼친 칼라와 그물 띠.',
    build: (o = {}) => {
      const g = grp();
      if (!o.open) {
        g.add(M(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 24, 1, true), T.mat(0xf4f2ea, { side: THREE.DoubleSide }), 0, 0.025, 0, { ink: false }));
        [-1, 1].forEach((s) => g.add(B(0.025, 0.002, 0.025, 0xf4f2ea, s * 0.016, 0.05, 0.062, { rx: -0.6, rz: s * 0.5, ink: false })));
        return g;
      }
      g.add(B(0.38, 0.003, 0.05, 0xf4f2ea, 0, 0.0015, -0.02, { ink: false }));
      const net = amat('agave-net', tx('agave-net', 256, 48, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#7a5a32'; x.lineWidth = 2; for (let i = 0; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 8, h); x.stroke(); x.beginPath(); x.moveTo(i + 8, 0); x.lineTo(i, h); x.stroke(); } [0.38, 0.62].forEach((t) => { x.lineWidth = 4; for (let k = 0; k < 3; k++) { x.beginPath(); x.ellipse(w * t, h / 2, 12 - k * 3, 18 - k * 4, 0, 0, 7); x.stroke(); } }); }));
      g.add(flat(0.3, 0.04, net, 0, 0.0035, -0.02));
      g.add(B(0.38, 0.003, 0.05, 0xf4f2ea, 0, 0.0015, 0.04, { ink: false }));
      return g;
    },
  });

  R('flame-spearhead', {
    name: '두 갈래 불꽃 모양 창끝(몬페라토 가문 문장)', room: '礼拝堂', kind: 'hand', size: [0.44, 0.04, 0.08],
    desc: '원작 八-一: 암전 중 クリヴォフ를 등 뒤에서 관통한 흉기. 자루에 지문 없음, 뿌리에 モントフェラット家 문장, 뽑으니 두 갈래로 갈라진 火焔形 槍尖. 핏자국은 만들지 않는다(설계서 0절). 고증 추정: 날 길이 32cm의 물결진 두 갈래 강철 창끝과 짧은 소켓, 은 바탕 붉은 상단의 문장 방패.',
    build: () => {
      const g = grp(); const y = 0.015;
      const blade = shape([[0, -0.03], [0.1, -0.035], [0.16, -0.015], [0.22, -0.04], [0.3, -0.01], [0.26, -0.005], [0.2, 0.0], [0.26, 0.005], [0.3, 0.01], [0.22, 0.04], [0.16, 0.015], [0.1, 0.035], [0, 0.03]]);
      g.add(ext(blade, 0.008, 0xb8bcc0, 0.06, y, 0, { rx: PI / 2, t: 0.002 }));
      g.add(Y(0.016, 0.02, 0.12, C.iron, -0.15, y, 0, { rz: PI / 2, seg: 10 }));
      g.add(Y(0.016, 0.016, 0.02, C.oakD, -0.215, y, 0, { rz: PI / 2, seg: 10 }));
      const crest = tmat('montferrat', tx('montferrat', 32, 40, (x, w, h) => { x.fillStyle = '#d8d8d0'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, h * 0.6); x.lineTo(w / 2, h); x.lineTo(0, h * 0.6); x.fill(); x.fillStyle = '#a8322a'; x.fillRect(0, 0, w, h * 0.35); }));
      g.add(plane(0.026, 0.032, crest, -0.1, y + 0.0205, 0, { rx: -PI / 2 }));
      return g;
    },
  });

  R('requiem-score', {
    name: '디그스비 작 진혼곡 원본 악보(앤 여왕 투명무늬)', room: '礼拝堂', kind: 'hand', size: [0.28, 0.002, 0.36],
    desc: '원작 二-二·三-二: 설계자 クロード・ディグスビイ의 忌斎日에 연주하는 "声のない鎮魂楽" — 디그스비 자작. 法水가 요청한 원보: 焦茶色으로 변색, 앤 여왕 투명무늬(透し刷), 가사는 거의 판독 불가, 古式 声音符記号로 기보. Con sordino 기호는 바그너 『파르지팔』에서 호른 약음기에 쓰인 「＋」. 고증 추정: 28×36cm 수제지, 4선 보표와 네모 음표, 비쳐 보이는 왕관과 AR 무늬.',
    build: () => {
      const tex = tmat('requiem', tx('requiem', 280, 360, (x, w, h) => {
        paperBg(x, w, h, '#b89a6a', 181, 7);
        x.strokeStyle = 'rgba(255,240,210,.35)'; x.lineWidth = 4; x.beginPath(); x.arc(w / 2, h / 2 - 20, 40, PI, 0); x.stroke(); textLines(x, ['AR'], w / 2, h / 2 + 20, 0, 'bold 44px serif', 'rgba(255,240,210,.3)');
        for (let s = 0; s < 8; s++) {
          const y0 = 30 + s * 40; x.strokeStyle = 'rgba(120,30,20,.7)'; x.lineWidth = 1; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(16, y0 + k * 6); x.lineTo(w - 16, y0 + k * 6); x.stroke(); }
          const r = rnd(190 + s); x.fillStyle = '#1a1208'; for (let k = 0; k < 14; k++) { x.fillRect(24 + k * 17, y0 + Math.floor(r() * 4) * 6 - 3, 6, 6); if (r() > 0.85) textLines(x, ['+'], 30 + k * 17, y0 - 9, 0, 'bold 11px serif', '#1a1208'); }
          scrawl(x, 20, y0 + 28, w - 50, 200 + s, 'rgba(40,30,20,.45)', 1.5);
        }
      }));
      return sheetDoc(0.28, 0.36, tex, { col: 0xb89a6a });
    },
  });

  R('violin-and-bow', {
    name: '하타타로의 바이올린과 활', room: '礼拝堂', kind: 'hand', size: [0.72, 0.05, 0.25],
    desc: '원작 三-三·八-三: 旗太郎는 왼손잡이 바이올리니스트인데 연주회 암전 직후 활을 오른손에, 바이올린을 왼손에 들고 있었다(法水의 거짓 지목 — 급격한 力働 뒤 骨間筋 경련). 평론가는 旗太郎(왼손잡이)와 セレナ(오른손잡이)의 활이 비스듬히 스친 唸り를 들었다. 고증 추정: 4/4 바이올린(몸통 36cm)과 활(75cm).',
    build: () => {
      const g = grp();
      const body = shape([[0, -0.1], [0.06, -0.1], [0.09, -0.07], [0.085, -0.04], [0.06, -0.035], [0.06, 0.035], [0.085, 0.04], [0.1, 0.075], [0.08, 0.105], [0, 0.105], [-0.08, 0.105], [-0.1, 0.075], [-0.085, 0.04], [-0.06, 0.035], [-0.06, -0.035], [-0.085, -0.04], [-0.09, -0.07], [-0.06, -0.1]]);
      const top = tmat('violin-top', tx('violin-top', 64, 96, (x, w, h) => { x.fillStyle = '#8a4a1a'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a0a04'; [[0.3, 1], [0.7, -1]].forEach(([t, s]) => { x.save(); x.translate(w * t, h * 0.52); x.scale(s, 1); x.beginPath(); x.moveTo(0, -14); x.quadraticCurveTo(4, 0, 0, 14); x.lineWidth = 2; x.strokeStyle = '#1a0a04'; x.stroke(); x.restore(); }); }));
      const v = grp(ext(body, 0.035, 0x7a3a14, 0, 0, 0, { t: 0.002 }));
      v.add(plane(0.18, 0.2, top, 0, 0, 0.0181));
      v.add(B(0.024, 0.24, 0.02, 0x1a1410, 0, 0.21, 0.02, { t: 0.002 }));
      v.add(S(0.016, 0x7a3a14, 0, 0.34, 0.015));
      for (let i = 0; i < 4; i++) v.add(rod([-0.009 + i * 0.006, -0.08, 0.03], [-0.006 + i * 0.004, 0.32, 0.025], 0.0006, 0xd8d4c8, { ink: false }));
      v.add(B(0.04, 0.014, 0.003, 0xd8b88a, 0, -0.02, 0.03, { ink: false }));
      v.rotation.x = -PI / 2; v.rotation.z = -PI / 2; v.position.set(-0.1, 0.0185, -0.04); g.add(v);
      g.add(Y(0.004, 0.003, 0.72, 0x5a2a14, 0, 0.012, 0.1, { rz: PI / 2, seg: 6 }));
      g.add(B(0.68, 0.001, 0.008, 0xece8dc, 0.0, 0.004, 0.1, { ink: false }));
      g.add(B(0.04, 0.02, 0.012, 0x1a1410, -0.34, 0.012, 0.1, { t: 0.002 }));
      return g;
    },
  });

  R('kikimimi-note', {
    name: '노부코의 쪽지 ‘옛날 툴레에 엿듣는 대롱이 있었네’', room: '礼拝堂', kind: 'hand', size: [0.1, 0.002, 0.14],
    desc: '원작 八-二: 遺言書 발표 자리에서 먼저 나간 사람을 묻자 伸子는 "のちほど――紙片でお伝えいたしますわ" 하고, 이름 대신 이 쪽지를 건넸다 — 괴테 『파우스트』 그레트헨의 툴레 왕 노래 첫머리 + 스페인 종교재판소의 도청관(聴耳筒). "이 관의 벽에는 이상한 귀가 있다". 고증 추정: 10×14cm 편지지, 만년필 세로쓰기.',
    build: () => {
      const tex = tmat('kikimimi', tx('kikimimi', 100, 140, (x, w, h) => { paperBg(x, w, h, '#f0eadc', 211, 1); vtext(x, ['옛날 툴레에', '엿듣는 대롱이', '있었네.'], w - 24, 14, 12.5, '#1a1a3a', 1.8); }));
      return sheetDoc(0.1, 0.14, tex, { col: 0xf0eadc });
    },
  });

  // =====================================================================
  // 방 11. 坑道·地下墓窖·墓地 / 伸子의 방
  // =====================================================================
  R('tunnel-section', {
    name: '갱도 한 구간(6m, 먼지 종유석)', room: '坑道', kind: 'floor', size: [1.2, 2.02, 6],
    desc: '원작 八-二: 開けずの間 벽난로의 문장 없는 돌 밑 작은 계단 → 반 장 판자 바닥 → 좁은 통로. 천장에서 먼지 퇴적이 종유석처럼 늘어지고, 숨 쉴 때마다 미세먼지, 발밑은 눈 밟듯 먼지가 무너지고 그 아래 樫 판자의 냉기. 좌우로 꺾이고 비탈도 있는 약 20여 분 길(게임: 이 구간 8개를 이은 미로). 관 안의 소리가 갈림길이나 사람 소리처럼 울린다. 고증 추정: 폭 0.9m·높이 1.9m, 거친 돌과 흙벽, 樫 판자 바닥.',
    build: () => {
      const g = grp(); const L = 6.0;
      const plank = tmat('tunnel-plank', tx('tunnel-plank', 64, 256, (x, w, h) => { x.fillStyle = '#4a3a28'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(200,190,170,.35)'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2018'; x.lineWidth = 2; for (let i = 0; i < w; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let i = 0; i < h; i += 48) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } }));
      const earth = tmat('tunnel-earth', tx('tunnel-earth', 128, 256, (x, w, h) => { x.fillStyle = '#5a5044'; x.fillRect(0, 0, w, h); const r = rnd(221); for (let i = 0; i < 120; i++) { x.fillStyle = r() > 0.5 ? 'rgba(30,26,20,.4)' : 'rgba(160,150,130,.3)'; x.fillRect(r() * w, r() * h, 6 + r() * 14, 4 + r() * 10); } }));
      g.add(B(0.9, 0.04, L, null, 0, 0.02, 0, { mat: plank, ink: false }));
      [-1, 1].forEach((s) => g.add(B(0.15, 1.9, L, null, s * 0.525, 0.95, 0, { mat: earth })));
      g.add(B(1.2, 0.12, L, null, 0, 1.96, 0, { mat: earth }));
      const r = rnd(223); for (let i = 0; i < 12; i++) g.add(cone(0.02 + r() * 0.025, 0.1 + r() * 0.2, 0xb8b0a0, -0.35 + r() * 0.7, 1.9 - 0.1, -2.8 + r() * 5.6, { rx: PI, seg: 6, ink: false }));
      return g;
    },
  });

  R('bali-mask', {
    name: '마왕 발리 목각 가면(왼눈 막대)', room: '坑道', kind: 'wall', size: [0.4, 0.55, 0.18],
    desc: '원작 八-二: 坑道 입구 판자 바닥 오른쪽 위의 魔王バリ(인도 비슈누 화신 전설의 악마) 木彫 가면 — 왼눈 눈동자가 5푼쯤 막대처럼 튀어나와, 누르면 반대로 오른쪽이 올라오며 積石이 원위치로 닫힌다. 반대편 막다른 벽장에도 같은 가면이 있어 한쪽 눈을 누르면 地下墓窖 문이 열린다. 고증 추정: 0.4×0.5m 붉은 칠 목각, 금 불꽃 관, 송곳니. 높이 1.5m. 상태: o.pressed 면 왼눈 막대가 들어가고 오른눈 막대가 나온다.',
    build: (o = {}) => {
      const g = grp(); const y = 1.5;
      g.add(S(0.2, 0xa8322a, 0, y, 0.04, { s: [1, 1.2, 0.3] }));
      [-1, 1].forEach((s) => { g.add(S(0.045, 0xf0e8d0, s * 0.08, y + 0.05, 0.085)); g.add(B(0.1, 0.025, 0.03, C.kuro, s * 0.08, y + 0.12, 0.08, { rz: s * 0.3 })); });
      const out = (left) => (o.pressed ? !left : left);
      [-1, 1].forEach((s) => { const left = s < 0; g.add(Y(0.012, 0.012, out(left) ? 0.03 : 0.006, C.kuro, s * 0.08, y + 0.05, 0.13 + (out(left) ? 0.015 : 0), { rx: PI / 2, seg: 8 })); });
      g.add(S(0.04, 0x8a2a20, 0, y - 0.02, 0.1, { s: [0.8, 1, 0.8] }));
      g.add(B(0.18, 0.05, 0.04, 0x2a0a08, 0, y - 0.12, 0.08));
      [-1, 1].forEach((s) => g.add(cone(0.012, 0.06, 0xf0e8d0, s * 0.06, y - 0.15, 0.09, { rx: PI, seg: 6 })));
      for (let k = 0; k < 5; k++) g.add(cone(0.035, 0.12, C.gilt, -0.16 + k * 0.08, y + 0.22 + (k === 2 ? 0.03 : 0), 0.03, { seg: 6 }));
      return g;
    },
  });

  R('crypt-atlas', {
    name: '지하 묘실의 조각 기둥(아틀란테스: 성 바울·이그나티우스·호시우스)', room: '地下墓窖', kind: 'floor', size: [0.7, 3, 0.6],
    desc: '원작 八-二: 회중전등을 위로 비추니 聖パウロ, 殉教者イグナチウス, コルドバの老証道人ホシウス 등 벽면 彫像柱 — "墓窖だよ、とうとう僕等は算哲の墓窖にやって来てしまった". 고증 추정: 높이 3.0m 석회석 성인상 기둥, 머리 위 받침돌로 궁륭을 받친다. 상태: o.saint = "paul"(기본, 칼) / "ignatius"(책) / "hosius"(지팡이).',
    build: (o = {}) => {
      const g = grp(); const c = C.lime, sn = o.saint || 'paul';
      g.add(B(0.6, 0.25, 0.5, C.limeD, 0, 0.125, 0, { t: 0.005 }));
      g.add(lathe([[0.24, 0], [0.23, 0.6], [0.2, 1.3], [0.18, 1.7], [0.2, 1.95], [0.12, 2.1], [0.07, 2.18]], c, 0, 0.25, 0, { seg: 16 }));
      g.add(S(0.11, c, 0, 2.55, 0.02));
      g.add(S(0.09, C.limeD, 0, 2.45, 0.08, { s: [1, 1.4, 0.7] }));
      [-1, 1].forEach((s) => g.add(rod([s * 0.2, 2.2, 0], [s * 0.22, 2.8, 0.02], 0.04, c)));
      g.add(B(0.7, 0.2, 0.6, C.limeD, 0, 2.9, 0, { t: 0.005 }));
      if (sn === 'paul') g.add(rod([0.12, 0.9, 0.2], [0.05, 1.8, 0.22], 0.012, C.limeD));
      else if (sn === 'ignatius') g.add(B(0.16, 0.2, 0.05, C.limeD, 0.0, 1.6, 0.22, { rx: 0.3 }));
      else g.add(rod([0.22, 0.25, 0.15], [0.2, 2.2, 0.18], 0.015, C.limeD));
      return g;
    },
  });

  R('sanetsu-bier', {
    name: '산테쓰의 관 받침대(대리석 돌쌓기, 가벼운 쇠 성 게오르크 뚜껑)', room: '地下墓窖', kind: 'floor', size: [2.4, 1.19, 1],
    desc: '원작 六-一·八-二: 石棺 여럿 가운데 가장 큰 算哲의 棺台 — 다리 없이 대리석 石積, 뚜껑에 軽鉄製 수호신 聖ゲオルヒ가 누워 가볍게 들린다(관 뚜껑과 지상 葬龕 뚜껑 모두 안에서 열 수 있게 한 조기매장 대비). 안의 유해(무릎을 세우고 허공을 할퀸 해골, 흉골의 글자, 이 사이의 작은 새 해골)는 만들지 않는다 — 관은 비었고 뚜껑 안쪽에 손톱으로 긁은 줄만(설계서 0절). 고증 추정: 2.3×0.95m. 상태: o.open 이면 뚜껑이 옆으로 밀려 비스듬히 걸치고 안쪽 긁힌 자국이 보인다.',
    build: (o = {}) => {
      const g = grp();
      const blocks = tmat('bier-blocks', tx('bier-blocks', 128, 64, (x, w, h) => { x.fillStyle = '#e0dace'; x.fillRect(0, 0, w, h); x.strokeStyle = '#9a9284'; x.lineWidth = 2; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) x.strokeRect(c * 32 + (r % 2) * 16 - 16, r * 32, 32, 32); }));
      g.add(B(2.3, 0.88, 0.95, null, 0, 0.44, 0, { mat: blocks }));
      const lid = grp(B(2.4, 0.1, 1.0, C.marble, 0, 0.05, 0, { t: 0.004 }));
      const ir = C.ironL;
      lid.add(lathe([[0.12, 0], [0.13, 0.5], [0.11, 1.1], [0.07, 1.3]], ir, -0.15, 0.17, 0, { seg: 12, rz: -PI / 2 }));
      lid.add(S(0.09, ir, 0.75, 0.18, 0));
      lid.add(ext(shape([[-0.18, 0.2], [0.18, 0.2], [0.18, 0], [0, -0.25], [-0.18, 0]]), 0.03, ir, 0.0, 0.3, 0.0, { rx: -PI / 2 }));
      lid.add(ext(shape([[0, 0], [0.3, 0.06], [0.24, 0.14], [0.1, 0.1]]), 0.06, ir, -0.95, 0.15, 0));
      lid.add(rod([-0.4, 0.2, 0.12], [0.6, 0.2, 0.12], 0.012, ir));
      if (o.open) {
        lid.position.set(0.55, 0.88, 0.3); lid.rotation.z = -0.12;
        g.add(B(2.1, 0.01, 0.75, null, 0, 0.885, 0, { mat: DARK, ink: false }));
        const sc = tmat('scratches', tx('scratches', 128, 64, (x, w, h) => { x.fillStyle = '#d8d2c4'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(60,50,40,.8)'; x.lineWidth = 1.5; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(30 + i * 5, 10 + (i % 3) * 4); x.lineTo(36 + i * 5, 52 - (i % 2) * 6); x.stroke(); } }));
        lid.add(plane(0.9, 0.5, sc, -0.3, -0.001, 0, { rx: PI / 2 }));
      } else lid.position.set(0, 0.88, 0);
      g.add(lid);
      return g;
    },
  });

  R('sternum-rubbing', {
    name: '흉골 글자 탁본 기록지 ‘PATER! HOMO SUM!’', room: '地下墓窖', kind: 'hand', size: [0.2, 0.002, 0.32],
    desc: '원작 八-二·八-三: 算哲 해골의 흉골에 세로로 새긴 글자 「ＰＡＴＥＲ！　ＨＯＭＯ　ＳＵＭ！」(父よ、吾も人の子なり), 글자 가장자리에 금색 미립자 = 乾板으로 새긴 것. 伸子의 친부 살해와 복수 의지. 유해 대신 감식의가 뜬 탁본으로 보여 준다(설계서 0절). 고증 추정: 20×32cm 화지 탁본(흉골 윤곽 안 흰 글자), 붉은 감식 도장과 연필 메모.',
    build: () => {
      const tex = tmat('sternum', tx('sternum', 200, 320, (x, w, h) => {
        paperBg(x, w, h, '#ece6d6', 231, 1);
        x.fillStyle = '#1e1c1a'; x.beginPath(); x.moveTo(w * 0.35, 30); x.lineTo(w * 0.65, 30); x.lineTo(w * 0.62, 100); x.lineTo(w * 0.6, 250); x.lineTo(w / 2, 290); x.lineTo(w * 0.4, 250); x.lineTo(w * 0.38, 100); x.fill();
        vtext(x, ['PATER!', 'HOMO', 'SUM!'], w / 2 + 16, 44, 15, '#e8e4dc', 1.05);
        x.fillStyle = 'rgba(210,170,60,.8)'; const r = rnd(233); for (let i = 0; i < 30; i++) x.fillRect(w * 0.4 + r() * w * 0.2, 40 + r() * 200, 1.5, 1.5);
        x.strokeStyle = '#a8322a'; x.lineWidth = 3; x.strokeRect(w - 46, h - 46, 34, 34); textLines(x, ['감'], w - 29, h - 29, 0, `bold 20px ${FJ}`, '#a8322a');
        scrawl(x, 14, h - 24, 100, 235, 'rgba(60,60,70,.6)', 2);
      }));
      return sheetDoc(0.2, 0.32, tex, { col: 0xece6d6 });
    },
  });

  R('catafalque', {
    name: '묘실의 석관묘(우는 남자 부조, 선으로 새긴 삼각 하프, 책형 그리스 십자가)', room: '墓地', kind: 'floor', size: [2.3, 2.35, 1.05],
    desc: '원작 三-二·六-一·八-二(fig12): 디그스비 설계 墓窖 가운데의 葬龕(カタファルコ) — 성 갈 사원·남웨일스 펨브로크 사원의 露地式 葬龕 모방. 우움브리아 泣儒(우는 남자) 부조의 薬研石 대좌, 위에 白大理石 棺蓋, 降矢木 표장인 三角琴(プサルテリウム) 筋彫, 그 위에 鍛鉄製 그리스 십자가와 弓状硬直한 책형 예수(고개 약간 왼쪽, 두 손가락을 거꾸로 젖혀 비틈). 눈을 털면 상이 梵字 ラン 모양으로 하얗게 남았다. 地下墓窖 계단 위 뚜껑은 안에서 열린다. 고증 추정: 2.2×0.95×0.8m 대좌. 상태: o.open 이면 대리석 뚜껑이 밀려 계단 입구가 보인다, o.snow 면 눈이 덮였다.',
    build: (o = {}) => {
      const g = grp();
      const relief = tmat('weeping', tx('weeping', 256, 96, (x, w, h) => { x.fillStyle = '#7a7670'; x.fillRect(0, 0, w, h); const r = rnd(241); for (let i = 0; i < 200; i++) { x.fillStyle = 'rgba(40,40,36,.3)'; x.fillRect(r() * w, r() * h, 2, 2); } [0.3, 0.7].forEach((t) => { x.fillStyle = '#5a5650'; x.beginPath(); x.moveTo(w * t - 16, h - 8); x.lineTo(w * t + 16, h - 8); x.lineTo(w * t + 8, 30); x.lineTo(w * t - 8, 30); x.fill(); x.beginPath(); x.arc(w * t + 6, 24, 9, 0, 7); x.fill(); x.fillRect(w * t, 26, 16, 6); }); }));
      g.add(B(2.2, 0.8, 0.95, null, 0, 0.4, 0, { mat: relief }));
      const lid = grp(B(2.3, 0.15, 1.05, C.marble, 0, 0.075, 0, { t: 0.004 }));
      const psal = tmat('psaltery', tx('psaltery', 128, 64, (x, w, h) => { x.fillStyle = '#e6e0d2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a6458'; x.lineWidth = 2; x.beginPath(); x.moveTo(20, h - 10); x.lineTo(w - 20, h - 10); x.lineTo(w / 2, 8); x.closePath(); x.stroke(); for (let i = 1; i < 9; i++) { x.beginPath(); x.moveTo(20 + i * 10, h - 10); x.lineTo(20 + i * 10 + (w / 2 - 20 - i * 10) * 0.6, h - 10 - (h - 18) * 0.6 * (1 - Math.abs(i - 4.5) / 6)); x.stroke(); } }));
      lid.add(flat(1.2, 0.6, psal, 0.4, 0.151, 0));
      lid.add(B(0.08, 1.4, 0.06, C.iron, -0.5, 0.85, 0, { t: 0.003 }));
      lid.add(B(1.0, 0.08, 0.06, C.iron, -0.5, 1.05, 0, { t: 0.003 }));
      lid.add(lathe([[0.04, 0], [0.05, 0.25], [0.04, 0.45], [0.02, 0.5]], 0x3a3836, -0.5, 0.6, 0.05, { seg: 10 }));
      lid.add(S(0.04, 0x3a3836, -0.53, 1.15, 0.05));
      [-1, 1].forEach((s) => lid.add(rod([-0.5, 1.03, 0.05], [-0.5 + s * 0.42, 1.12, 0.05], 0.014, 0x3a3836)));
      if (o.snow) lid.add(B(2.2, 0.03, 1.0, C.snow, 0, 0.165, 0, { ink: false }));
      lid.position.set(o.open ? 0.6 : 0, 0.8, o.open ? 0.25 : 0); g.add(lid);
      if (o.open) g.add(flat(0.7, 0.6, DARK, -0.6, 0.802, 0));
      return g;
    },
  });

  R('apostle-fence', {
    name: '12사도 상징 조수 머리의 묘지 철책(1구간 3m)', room: '墓地', kind: 'floor', size: [3.04, 1.86, 0.3],
    desc: '원작 三-二(fig12): 墓窖 둘레의 鉄柵 — 12사도의 상징 조수(요한과 독수리, 누가와 날개 달린 송아지 등)를 머리 조각했다. 안에 無花果·糸杉·胡桃·合歓樹·桃葉珊瑚·巴旦杏·水蝋木犀 7그루. 고증 추정: 돌 연석 위 높이 1.6m 단철 울타리, 3m 구간마다 조수 머리 기둥(독수리·송아지·사자·천사).',
    build: () => {
      const g = grp();
      g.add(B(3.0, 0.2, 0.3, C.limeD, 0, 0.1, 0, { t: 0.005 }));
      [0.45, 1.5].forEach((y) => g.add(B(3.0, 0.03, 0.03, C.iron, 0, 0.2 + y, 0, { t: 0.002 })));
      for (let i = 0; i < 13; i++) { const x = -1.3 + i * (2.6 / 12); g.add(Y(0.011, 0.011, 1.42, C.iron, x, 0.91, 0, { seg: 6, t: 0.002 })); g.add(cone(0.025, 0.08, C.iron, x, 1.66, 0, { seg: 4, t: 0.002 })); }
      [-1.45, 0, 1.45].forEach((x, i) => {
        g.add(B(0.08, 1.5, 0.08, C.iron, x, 0.95, 0, { t: 0.003 }));
        const hy = 1.78;
        g.add(S(0.06, C.ironL, x, hy, 0));
        if (i === 0) g.add(cone(0.025, 0.07, C.ironL, x, hy, 0.07, { rx: PI / 2, seg: 6 }));
        else if (i === 1) { [-1, 1].forEach((s) => g.add(cone(0.012, 0.06, C.ironL, x + s * 0.045, hy + 0.05, 0, { rz: -s * 0.6, seg: 5 }))); g.add(ext(shape([[0, 0], [0.12, 0.05], [0.02, 0.08]]), 0.01, C.ironL, x - 0.08, hy - 0.02, -0.04)); }
        else g.add(tor(0.065, 0.02, C.ironL, x, hy, 0, { ts: 14 }));
      });
      return g;
    },
  });

  R('coffin-gate', {
    name: '너도밤나무 기둥 둘의 관 쉼문(종과 종추)', room: '墓地', kind: 'floor', size: [3.05, 4.24, 0.9],
    desc: '원작 三-二: 七葉樹 숲 사이 굵은 椈(너도밤나무) 기둥 2개의 棺駐門 — 장례 때 관을 멈추고 그 아래서 머리 위 격자의 종을 울린다. 바람이 멎을 때 錘舌이 진동 없는 종에 닿아 "三角錘 같은" 맑은 소리, 바람 속에선 "狂った鳥のような陰惨な叫声". 고증 추정: 지름 0.36m 기둥(높이 3.2m), 들보 위 격자틀과 맞배 지붕, 가운데 종(지름 0.3m).',
    build: () => {
      const g = grp();
      [-1, 1].forEach((s) => { g.add(Y(0.18, 0.2, 3.2, C.beech, s * 1.3, 1.6, 0, { seg: 14 })); g.add(B(0.45, 0.1, 0.45, C.limeD, s * 1.3, 0.05, 0)); });
      g.add(B(3.0, 0.22, 0.3, C.oakD, 0, 3.3, 0, { t: 0.005 }));
      g.add(B(2.4, 0.08, 0.2, C.oakD, 0, 4.05, 0, { t: 0.004 }));
      for (let i = 0; i < 7; i++) g.add(B(0.05, 0.65, 0.05, C.oakD, -1.1 + i * (2.2 / 6), 3.73, 0));
      [-1, 1].forEach((s) => g.add(B(1.6, 0.05, 0.9, 0x4a4036, s * 0.72, 4.12, 0, { rz: s * -0.12, t: 0.004 })));
      g.add(lathe([[0, 0.3], [0.08, 0.29], [0.11, 0.24], [0.12, 0.12], [0.16, 0.02], [0.17, 0], [0.15, 0.01], [0.1, 0.12], [0, 0.27]], C.bronze, 0, 3.42, 0, { seg: 16, edges: false }));
      g.add(rod([0, 3.7, 0], [0.04, 3.46, 0], 0.006, C.iron)); g.add(S(0.025, C.iron, 0.045, 3.45, 0));
      return g;
    },
  });

  R('burial-alarm', {
    name: '조기매장 경보 전기 벨 스위치(칠엽수 덤불 속)', room: '墓地', kind: 'hand', size: [0.13, 0.45, 0.09],
    desc: '원작 六-一·八-二: 算哲은 조기 매장을 몹시 두려워해 コルニツェ・カルニツキー식 장치를 두었다 — 관 속 끈을 당기면 지하를 지나 七葉樹 덤불 속 스위치가 電鈴을 울린다. 매장 다음 날 아침 鎮子가 보니 스위치 사이에 山雀 새끼가 끼어 있고 끈이 끊겨 있었다(伸子의 소행). 새는 깃털 뭉치로만 나타낸다(설계서 0절). 고증 추정: 말뚝 위 무쇠 접점함(레버), 땅속에서 올라온 끈과 전선. 상태: o.jammed === false 면 깃털이 없다, o.cut === false 면 끈이 이어져 있다.',
    build: (o = {}) => {
      const g = grp();
      g.add(B(0.05, 0.35, 0.05, C.oakD, 0, 0.175, 0, { t: 0.003 }));
      g.add(B(0.1, 0.12, 0.07, C.iron, 0, 0.39, 0.01, { t: 0.003 }));
      g.add(B(0.07, 0.012, 0.012, C.brassD, 0.02, 0.36, 0.05, { rz: o.jammed === false ? 0 : 0.35, t: 0.002 }));
      g.add(B(0.03, 0.012, 0.012, C.copper, -0.035, 0.36, 0.05, { t: 0.002 }));
      g.add(rod([0.05, 0.36, 0.05], [0.06, 0.0, 0.03], 0.002, 0x2a2420));
      if (o.cut !== false) g.add(rod([0.05, 0.36, 0.05], [0.065, 0.3, 0.05], 0.003, C.hemp));
      else g.add(rod([0.05, 0.36, 0.05], [0.06, 0.0, 0.04], 0.003, C.hemp));
      g.add(rod([-0.03, 0.4, 0.04], [-0.06, 0.0, 0.0], 0.0015, 0x1a1a1a));
      if (o.jammed !== false) [[0.0, 0.365, 0.055, 0x8a7a6a], [0.01, 0.372, 0.06, 0x5a5048], [-0.008, 0.37, 0.058, 0xd8d0c0]].forEach(([x, y, z, c]) => g.add(S(0.009, c, x, y, z, { s: [1.4, 0.6, 1], ink: false })));
      return g;
    },
  });

  R('double-slipper', {
    name: '이중 슬리퍼(밑에 두 짝을 뒤집어 엇갈려 붙임)', room: '坑道', kind: 'hand', size: [0.09, 0.12, 0.38],
    desc: '원작 一-三·八-二: 인형 발자국 트릭의 "＋－" — 슬리퍼 밑에 슬리퍼 두 짝을 뒤집어 서로 엇갈려 붙이고, 문 여는 데 쓴 물을 듬뿍 먹인다. 뒤꿈치로 뒤 덮개를 밟으면 물이 ")"형, 앞꿈치로 앞 덮개(말굽형)를 밟으면 "("형 → 두 괄호 사이가 보통의 3배인 인형 발처럼 보인다. 坑道의 슬리퍼 자국 보폭 = 인형 발 길이. 원작은 실물을 찾지 않고 추리로만 밝힌다 — 게임 추가로 坑道에 떨어진 실물을 둔다. 고증 추정: 가죽 실내화 세 짝, 젖은 얼룩.',
    build: () => {
      const g = grp(); const lea = 0x5a3a24;
      const slip = (z, flip, y) => { const s = grp(B(0.09, 0.015, 0.26, lea, 0, 0, 0, { t: 0.002 }), S(0.045, lea, 0, 0.02 * flip, 0.07, { s: [1, 0.5, 1.2] })); s.position.set(0, y, z); if (flip < 0) s.rotation.z = PI; return s; };
      g.add(slip(0.0, 1, 0.075));
      g.add(slip(-0.06, -1, 0.04));
      g.add(slip(0.06, -1, 0.025));
      g.add(B(0.085, 0.002, 0.3, 0x2a2018, 0, 0.001, 0.0, { ink: false }));
      return g;
    },
  });

  R('crest-brand-mold', {
    name: '건판으로 만든 상처 무늬 틀(문장 두 개를 맞붙인 홈)', room: '坑道', kind: 'hand', size: [0.08, 0.01, 0.06],
    desc: '원작 一-一·八-二: ダンネベルグ 양쪽 관자놀이의 創紋(직경 약 1촌 원 + 지네 다리 같은 짧은 선 = 28잎 올리브관). 범인은 遺言書 문장이 감광된 乾板에서 문장 두 개를 오려 윤곽대로 산으로 관 무늬 홈을 파고, 둘을 맞붙인 공동 안에서 発火鉛을 만들어 쇼크사 직전의 관자놀이에 댔다. 원작은 실물이 나오지 않는다 — 게임 추가로 坑道 판자 바닥에 남은 것으로 둔다(제작법 분량은 쓰지 않음). 고증 추정: 지름 3.3cm 유리 원판 둘을 납 띠로 맞붙임, 헝겊 위.',
    build: () => {
      const g = grp();
      g.add(B(0.08, 0.002, 0.06, 0x8a7a6a, 0, 0.001, 0, { ink: false }));
      const ct = tmat('crest-glass', tx('crest-glass', 64, 64, (x, w, h) => { x.fillStyle = '#7a8288'; x.fillRect(0, 0, w, h); drawCrest(x, w / 2, h / 2, 26, '#d8dce0'); }));
      [0.004, 0.008].forEach((y) => g.add(M(new THREE.CylinderGeometry(0.0165, 0.0165, 0.003, 24), GLASS, 0.0, y, 0, { ink: false })));
      g.add(M(new THREE.CircleGeometry(0.016, 24), ct, 0, 0.0096, 0, { ink: false, rx: -PI / 2 }));
      g.add(tor(0.0168, 0.0012, C.lead, 0, 0.006, 0, { rx: PI / 2, ts: 24 }));
      return g;
    },
  });

  R('nobuko-door', {
    name: '노부코 방의 양여닫이 문과 분홍 판벽(가시, 바늘과 섬유)', room: '伸子の室', kind: 'wall', size: [2.96, 2.6, 0.12],
    desc: '원작 六-二·八-三: 퐁파두르풍, 분홍 판벽을 금색 포도덩굴 무늬로 테두리한 방. 문에서 오른쪽 3척 떨어진 판벽의 나무결 가시에 검은 옷 섬유 — ダンネベルグ 옷 오른 어깨 鉤裂き와 이어진다(마비된 오른손). 결말: 바늘에 竜舌蘭 섬유를 묶어 한쪽 문짝에 꽂고 다른 끝을 열쇠구멍에 넣어 물을 부으면 섬유가 줄어 문이 서서히 닫히고, 미리 세운 起倒閂(빗장)이 떨어진다. 게임에서는 시신 대신 K·Ü·S를 문에 남긴다(설계서 0절). 고증 추정: 문짝 각 0.7×2.4m, 오른쪽 판벽 1.2m. 상태: o.thread === false 면 가시의 섬유가 없다, o.kuss 면 문짝의 바늘·젖은 섬유 U자, 바닥의 S자 긁힘, 문틀의 분필 K.',
    build: (o = {}) => {
      const g = grp(); const W = 1.4, H = 2.4, dx = -0.7;
      const pink = tmat('pink-vine', tx('pink-vine', 128, 256, (x, w, h) => { x.fillStyle = '#d8b0a8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8923e'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); x.beginPath(); for (let t = 0; t <= 1; t += 0.02) x.lineTo(14 + Math.sin(t * 30) * 4, 14 + t * (h - 28)); x.stroke(); for (let k = 0; k < 10; k++) { x.fillStyle = '#b8923e'; x.beginPath(); x.arc(20, 24 + k * 22, 3, 0, 7); x.fill(); } }));
      [-1, 1].forEach((s) => g.add(B(0.12, H + 0.12, 0.12, 0xe8d8c8, dx + s * (W / 2 + 0.06), (H + 0.12) / 2, 0.06, { t: 0.004 })));
      g.add(B(W + 0.24, 0.12, 0.12, 0xe8d8c8, dx, H + 0.06, 0.06, { t: 0.004 }));
      [-1, 1].forEach((s) => g.add(B(W / 2 - 0.01, H - 0.01, 0.05, null, dx + s * W / 4, H / 2, 0.05, { mat: pink })));
      g.add(S(0.025, C.gilt, dx + 0.08, 1.05, 0.09)); g.add(S(0.025, C.gilt, dx - 0.08, 1.05, 0.09));
      g.add(B(0.012, 0.03, 0.004, null, dx + 0.15, 0.97, 0.077, { mat: DARK, ink: false }));
      g.add(B(1.2, 2.6, 0.03, null, 0.84, 1.3, 0.015, { mat: pink }));
      g.add(ext(shape([[0, 0], [0.03, 0.004], [0, 0.008]]), 0.004, C.oakL, dx + W / 2 + 0.12 + 0.9, 1.3, 0.032));
      if (o.thread !== false) g.add(rod([dx + W / 2 + 1.05, 1.302, 0.035], [dx + W / 2 + 1.06, 1.27, 0.04], 0.0008, 0x101010));
      if (o.kuss) {
        g.add(rod([dx + 0.5, 2.1, 0.08], [dx + 0.5, 2.1, 0.11], 0.0012, C.silver));
        g.add(tor(0.22, 0.002, 0x8a7a4a, dx + 0.3, 1.55, 0.08, { arc: PI, rz: PI + 0.2, ts: 20 }));
        g.add(flat(0.6, 0.4, amat('s-scratch', tx('s-scratch', 96, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(40,30,20,.8)'; x.lineWidth = 3; x.beginPath(); x.moveTo(80, 8); x.bezierCurveTo(10, 10, 90, 54, 16, 56); x.stroke(); })), dx, 0.003, 0.3));
        g.add(plane(0.08, 0.1, amat('chalk-k', tx('chalk-k', 32, 40, (x, w, h) => { x.clearRect(0, 0, w, h); textLines(x, ['K'], w / 2, h / 2, 0, 'bold 32px sans-serif', 'rgba(240,240,236,.9)'); })), dx + W / 2 + 0.06, 1.7, 0.122));
      }
      return g;
    },
  });

  R('lattice-desk', {
    name: '노부코의 격자 바닥 책상(볼드 루베)', room: '伸子の室', kind: 'floor', size: [1.1, 0.9, 0.6],
    desc: '원작 七-一·七-二: 法水가 レヴェズ의 눈이 그린 포물선+쌍곡선(K)·타원(O)과 말실수 Bohr(ボール)+Rübe(蕪菁)로 끌어낸 지정 장소 = 「格子底机(ボールド・ルーベ)」, 伸子의 방에 있다. 그 서랍에서 地精의 패 "Kobold sich mühen"이 나왔다(伸子: 언제의 사이에 들어 있었다, レヴェズ様にだけお話しした). 고증 추정: 퐁파두르풍 크림색 칠에 금선, 서랍 둘, 아래에 격자 바닥 선반. 상태: o.open 이면 서랍이 나와 「Kobold sich mühen」 쪽지가 보인다.',
    build: (o = {}) => {
      const g = grp(); const cr = 0xe8dcc8;
      g.add(B(1.1, 0.04, 0.6, cr, 0, 0.76, 0, { t: 0.004 }));
      g.add(B(1.04, 0.002, 0.54, 0x6a4a5a, 0, 0.781, 0, { ink: false }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lathe([[0.025, 0], [0.018, 0.2], [0.03, 0.5], [0.025, 0.74]], cr, sx * 0.5, 0, sz * 0.25, { seg: 10 })));
      g.add(B(1.0, 0.14, 0.5, cr, 0, 0.67, 0, { t: 0.003 }));
      [-0.25, 0.25].forEach((x, i) => {
        const dz = o.open && i === 1 ? 0.3 : 0;
        g.add(B(0.42, 0.1, 0.04, cr, x, 0.67, 0.25 + dz, { t: 0.002 })); g.add(B(0.4, 0.012, 0.01, C.gilt, x, 0.67, 0.271 + dz, { ink: false })); g.add(S(0.012, C.gilt, x, 0.67, 0.28 + dz));
        if (dz) { g.add(B(0.4, 0.01, 0.44, cr, x, 0.62, 0.05 + dz, { t: 0.002 })); const nt = G.PropLib.build(ID + ':elemental-warning', { kind: 'kobold' }); nt.position.set(x, 0.625, 0.08 + dz); g.add(nt); }
      });
      for (let i = 0; i <= 8; i++) g.add(B(0.008, 0.008, 0.5, C.gilt, -0.48 + i * 0.12, 0.15, 0, { ink: false }));
      for (let i = 0; i <= 4; i++) g.add(B(0.96, 0.008, 0.008, C.gilt, 0, 0.15, -0.24 + i * 0.12, { ink: false }));
      g.add(B(1.1, 0.12, 0.02, cr, 0, 0.84, -0.29, { t: 0.002 }));
      [-1, 1].forEach((s) => g.add(B(0.02, 0.12, 0.3, cr, s * 0.54, 0.84, -0.15)));
      return g;
    },
  });

  R('qianlong-vase', {
    name: '건륭 유리 큰 꽃병', room: '伸子の室', kind: 'floor', size: [0.38, 0.75, 0.38],
    desc: '원작 六-二·七-一(fig43): 伸子 방 書室의 반대편 끝(입구 반대)의 乾隆 유리 큰 화병. 伸子는 『聖ウルスラ記』를 부딪쳐 넘어뜨렸다고 했지만, 위치상 오른손의 책으로 맞힐 수 없다 → エルブ点 반사(『予言の薫烟』이 오른 어깨에 떨어짐) → 書棚 유리문에 비친, 침실에서 나오는 レヴェズ. 고증 추정: 높이 0.6m 황색 페킹 유리(乾隆 어요풍), 자단 받침. 상태: o.fallen 이면 받침에서 넘어져 바닥에 누워 있다.',
    build: (o = {}) => {
      const g = grp();
      g.add(Y(0.17, 0.19, 0.12, 0x3a1a12, 0, 0.06, 0, { seg: 8 }));
      g.add(Y(0.15, 0.15, 0.03, 0x2a120c, 0, 0.135, 0, { seg: 8 }));
      const pts = [[0.08, 0], [0.13, 0.08], [0.18, 0.25], [0.16, 0.4], [0.08, 0.5], [0.06, 0.55], [0.09, 0.6]];
      const vm = T.mat(0xd8b030, { transparent: true, opacity: 0.85 });
      if (o.fallen) g.add(lathe(pts, null, 0.0, 0.18, 0.35, { mat: vm, seg: 20, rx: PI / 2, edges: false }));
      else g.add(lathe(pts, null, 0, 0.15, 0, { mat: vm, seg: 20, edges: false }));
      return g;
    },
  });

  R('ursula-incense-books', {
    name: '『예언의 연기』(나무 표지 책)과 『성 우르술라기』', room: '伸子の室', kind: 'hand', size: [0.44, 0.13, 0.33],
    desc: '원작 六-二·七-一·七-二: 伸子 방 書室 입구 바로 옆 書棚 상단에 カイゼルスベルヒ 『聖ウルスラ記』(図書室에 돌려줄 책)와 나란히 ハンス・シェーンスペルガー 『予言の薫烟(Weissagend Rauch)』 — 천 쪽 넘는 무거운 木表紙本. Weissagend Rauch + Rosen = Rosen Weihrauch(レヴェズ가 의식한 그 책). 고증 추정: 『予言の薫烟』 24×32×12cm 나무판 표지에 가죽 등·놋쇠 걸쇠, 『聖ウルスラ記』 15×21cm. 書庫 분류 딱지는 일본어.',
    build: () => {
      const g = grp();
      g.add(B(0.24, 0.11, 0.32, C.paperY, -0.08, 0.065, 0, { ink: false }));
      [0.01, 0.12].forEach((y) => g.add(B(0.25, 0.012, 0.33, 0x6a4a2a, -0.08, y + 0.006, 0, { t: 0.002 })));
      g.add(B(0.03, 0.124, 0.33, 0x4a2a1a, -0.2, 0.068, 0, { t: 0.002 }));
      [-0.08, 0.08].forEach((z) => g.add(B(0.04, 0.12, 0.02, C.brass, 0.045, 0.068, z, { t: 0.002 })));
      const cov = tmat('weissagend', tx('weissagend', 128, 160, (x, w, h) => { x.fillStyle = '#6a4a2a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2410'; x.lineWidth = 4; x.strokeRect(10, 10, w - 20, h - 20); textLines(x, ['Weissagend', 'Rauch'], w / 2, 50, 26, `bold 17px ${FG}`, '#d8c08a'); x.fillStyle = '#ece6d4'; x.fillRect(40, 100, 48, 40); vtext(x, ['예언의', '연기'], 68, 108, 7, '#1a1410'); }));
      g.add(flat(0.24, 0.31, cov, -0.08, 0.1325, 0));
      const ur = grp(B(0.15, 0.035, 0.21, 0x5a2a22, 0, 0.0175, 0, { t: 0.002 }), B(0.14, 0.028, 0.2, C.paperY, 0.004, 0.0175, 0, { ink: false }));
      const ul = tmat('ursula-label', tx('ursula-label', 64, 96, (x, w, h) => { x.fillStyle = '#5a2a22'; x.fillRect(0, 0, w, h); x.fillStyle = '#ece6d4'; x.fillRect(14, 16, 36, 64); vtext(x, ['성 우르술라기'], 32, 22, 8, '#1a1410'); }));
      ur.add(flat(0.14, 0.2, ul, 0, 0.0355, 0));
      ur.position.set(0.13, 0, 0.0); ur.rotation.y = 0.25; g.add(ur);
      return g;
    },
  });
})();
