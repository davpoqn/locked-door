// 〈노란 방〉 소품 — 원작: Le Mystère de la chambre jaune (Gaston Leroux, 1907). 근거: research/originals/01-yellow-room.md, design/themes/01-yellow-room.md
// 단위 m. 바닥·손 소품은 밑면 y=0·가로세로 중심이 원점·앞면 +z. 벽 소품은 등이 z=0, 실제 높이에 만든다.
// 기본 상태(옵션 없음)는 '평상시'다. 사건 상태는 o.open, o.lit, o.broken, o.overturned 같은 옵션으로 켠다.
(() => {
  const T = G.Toon;
  const ID = '01-yellow-room';
  G.PropLib.theme(ID, { title: '노란 방', desc: '1892년 10~11월 글랑디에 성과 숲속 별채. 노란 방의 밀실, 설명할 수 없는 갤러리, 안뜰 끝의 시체.' });
  const R = (key, def) => G.PropLib.register(ID, key, def);
  const PI = Math.PI, H = PI / 2;

  // ---------- 방 이름(설계서 1-2와 같다) ----------
  const RM = {
    park: '1. 정원과 떡갈나무 숲', vest: '2. 별채 현관·세면실', lab: '3. 실험실', yellow: '4. 노란 방', attic: '5. 별채 다락',
    pond: '6. 연못가', inn: '7. 동종 여관', hut: '8. 숲속 오두막', gallery: '9. 성 2층 갤러리', court: '10. 안뜰 끝과 망루',
  };

  // ---------- 색(설계서 1-1 팔레트) ----------
  const C = {
    saffron: 0xc99a35, natte: 0xc4a35e, plank: 0x86643f, tomette: 0x9a4b33, lime: 0xe4ded0, whitewash: 0xd9d2c2,
    brick: 0x8c4a35, brickDk: 0x6a3628, soot: 0x2b2622, plaster: 0xcfc6b2,
    oak: 0x5c4229, oakDk: 0x3f2c1b, oakLt: 0x8a6a45, walnut: 0x4e3424, mahog: 0x6a3523, mahogDk: 0x4a2418,
    pine: 0xa07a4c, pineDk: 0x7d5c37, chestnut: 0x7a5636, rosewood: 0x4f2721, beech: 0x9a7350,
    iron: 0x2f3031, ironLt: 0x4a4b4d, rust: 0x6b4630, steel: 0x6f747a, tin: 0x8e9294, zinc: 0x9a9d9c,
    brass: 0xb08b3e, brassDk: 0x86672a, copper: 0xa5643c, gold: 0xc9a34a, gilt: 0xb8963f, silver: 0xb9bcbd,
    marble: 0xe2ddd2, stone: 0xb0a794, stoneDk: 0x7a7367, meuliere: 0x9a7b55, sandstone: 0xb39a74,
    glass: 0xa9bfb7, glassDk: 0x55706a, glassBrown: 0x5a3a1e, glassGreen: 0x2e4a32, opal: 0xe9e4d6,
    paper: 0xece4cf, paperOld: 0xd9cba6, wax: 0xeee6cf,
    blood: 0x6a1a14, bloodRed: 0x8c1d17, bone: 0xd8ccae,
    mud: 0x3d3227, earth: 0x5a4632, gravel: 0x9a9284, water: 0x2f3d36,
    bark: 0x4a4036, barkDk: 0x2e2822, leafOak: 0x8a6a2c, leafDry: 0x9a5f2a, laurel: 0x2f4a2c, fuchsiaLeaf: 0x4a6a3a, fuchsia: 0x8a2a4a,
    hedge: 0x4f5a2e, reed: 0x8c8456, reedDk: 0x6a5f3a,
    velvetGreen: 0x3f5a3a, velvetRed: 0x6a2a2a, wool: 0x2b2e35, leather: 0x5a3a24, leatherDk: 0x3a2618,
    linen: 0xe6e0d0, ticking: 0xd8d2c0, blanket: 0x6e5c48, straw: 0xc8ab62, felt: 0x4f4338,
    bamboo: 0xc9a85a, horn: 0x6a5434, stag: 0x8a7458, clay: 0xb98a5c, stoneware: 0x8a7a64, faience: 0xe8e2d2,
    cat: 0x4a4640, catLt: 0x8a8378, carpet: 0x7a2e2a, doorGreen: 0x3c4636, ironPaint: 0x3b4136, shutter: 0x6f6a52,
  };

  // ---------- 도우미 ----------
  const tk = (s) => Math.max(0.0015, Math.min(0.014, s * 0.012));
  const mx = (...a) => Math.max(...a.map(Math.abs));
  const grp = (...p) => { const g = new THREE.Group(); p.forEach((m) => m && g.add(m)); return g; };
  const at = (g, x, y, z) => { g.userData.itemAt = new THREE.Vector3(x, y, z); return g; };
  const bx = (w, h, d, c, x = 0, y = 0, z = 0, o = {}) => T.box(w, h, d, c, x, y, z, Object.assign({ t: tk(mx(w, h, d)) }, o));
  const cy = (rt, rb, h, c, x = 0, y = 0, z = 0, o = {}) => T.cyl(rt, rb, h, c, x, y, z, Object.assign({ t: tk(mx(rt * 2, rb * 2, h)) }, o));
  const bl = (r, c, x = 0, y = 0, z = 0, o = {}) => T.ball(r, c, x, y, z, Object.assign({ t: tk(r * 2) }, o));
  function fin(m, o = {}) {
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t, o.edges === true);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    return m;
  }
  function mesh(geo, c, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, o.mat || T.mat(c));
    m.position.set(x, y, z);
    if (o.t == null) { geo.computeBoundingBox(); const s = new THREE.Vector3(); geo.boundingBox.getSize(s); o = Object.assign({}, o, { t: tk(Math.max(s.x, s.y, s.z)) }); }
    return fin(m, o);
  }
  const V2 = (a) => a.map(([r, h]) => new THREE.Vector2(Math.max(0, r), h));
  const lathe = (pts, c, x = 0, y = 0, z = 0, o = {}) => mesh(new THREE.LatheGeometry(V2(pts), o.seg || 20), c, x, y, z, o);
  const torus = (r, tb, c, x = 0, y = 0, z = 0, o = {}) => mesh(new THREE.TorusGeometry(r, tb, o.rs || 8, o.seg || 24, o.arc || PI * 2), c, x, y, z, o);
  const tube = (pts, r, c, o = {}) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]))), o.seg || 20, r, o.rs || 6, false), c, 0, 0, 0, o);
  const ell = (rx, ry, rz, c, x = 0, y = 0, z = 0, o = {}) => mesh(new THREE.SphereGeometry(1, o.ws || 16, o.hs || 12).scale(rx, ry, rz), c, x, y, z, o);
  const cone = (r, h, c, x, y, z, o = {}) => cy(0, r, h, c, x, y, z, Object.assign({ seg: 4 }, o));
  function shape(pts, holes) {
    const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath();
    (holes || []).forEach((h) => s.holes.push(h));
    return s;
  }
  // 앞에서 본 모양을 z 방향 두께로 뽑는다(가운데 정렬)
  const extrude = (shp, depth, c, x = 0, y = 0, z = 0, o = {}) => {
    const g = new THREE.ExtrudeGeometry(shp, { depth, bevelEnabled: false, curveSegments: o.cs || 12 });
    g.translate(0, 0, -depth / 2);
    return mesh(g, c, x, y, z, Object.assign({ edges: true }, o));
  };
  const rng = (seed) => { let s = (seed * 7919) % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  // 무늬(캔버스 텍스처)
  const tex = (k, w, h, draw) => T.canvasTex(ID + ':' + k, w, h, draw);
  const tmat = (t, extra) => T.mat(0xffffff, Object.assign({ map: t }, extra));
  const amat = (t) => T.mat(0xffffff, { map: t, transparent: true, depthWrite: false, alphaTest: 0.03, side: THREE.DoubleSide });
  const glass = (op = 0.3, c = C.glass) => T.mat(c, { transparent: true, opacity: op, depthWrite: false });
  const basic = (c) => new THREE.MeshBasicMaterial({ color: c });
  const basicT = (c, op) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false });
  // 면마다 다른 재질 상자: 0 +x, 1 -x, 2 위, 3 아래, 4 앞, 5 뒤
  function faceBox(w, h, d, c, faces, x = 0, y = 0, z = 0, o = {}) {
    const s = T.mat(c);
    const arr = [0, 1, 2, 3, 4, 5].map((i) => (faces[i] ? tmat(faces[i]) : s));
    return bx(w, h, d, c, x, y, z, Object.assign({ mat: arr }, o));
  }
  const topBox = (w, h, d, c, t, x, y, z, o) => faceBox(w, h, d, c, { 2: t }, x, y, z, o);
  const frontBox = (w, h, d, c, t, x, y, z, o) => faceBox(w, h, d, c, { 4: t }, x, y, z, o);
  // 바닥에 눕힌 무늬판(투명 배경), 세운 무늬판(앞 +z)
  function decal(w, d, t, x = 0, y = 0.003, z = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), amat(t));
    m.rotation.x = -H; m.rotation.z = rz; m.position.set(x, y, z); m.receiveShadow = true; m.renderOrder = 2;
    return m;
  }
  function card(w, h, t, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), o.alpha ? amat(t) : T.mat(0xffffff, { map: t, side: THREE.DoubleSide }));
    m.position.set(x, y, z); if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    m.receiveShadow = true; if (o.alpha) m.renderOrder = 2;
    return m;
  }
  const glowBox = (c, w, h, d, x, y, z) => T.glow(c, w, h, d, x, y, z);
  function glowBall(r, c, x, y, z, op) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), op ? basicT(c, op) : basic(c)); m.position.set(x, y, z); return m; }
  function flame(x, y, z, s = 1) {
    const g = grp();
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.006 * s, 10, 8).scale(1, 2.4, 1), basic(0xffd27a)); f.position.set(x, y + 0.012 * s, z); g.add(f);
    g.add(glowBall(0.016 * s, 0xffb347, x, y + 0.012 * s, z, 0.25));
    return g;
  }
  // 구겨진 천: 밑면 y≈0, 가운데 정렬
  function cloth(w, d, mat, amp, seed, o = {}) {
    const n = o.seg || 16, geo = new THREE.PlaneGeometry(w, d, n, n), p = geo.attributes.position, r = rng(seed);
    const k1 = 5 + r() * 5, k2 = 4 + r() * 6, k3 = 9 + r() * 6, a = r() * 6, b = r() * 6;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / w, v = p.getY(i) / d;
      const e = Math.max(0, 1 - Math.max(Math.abs(u), Math.abs(v)) * 2);
      let z = (Math.sin(u * k1 + a) * Math.cos(v * k2 + b) * 0.5 + 0.5) * 0.7 + (Math.sin((u + v) * k3) * 0.5 + 0.5) * 0.3;
      z *= amp * (0.25 + 0.75 * Math.pow(e, o.peak || 0.6));
      p.setZ(i, z);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.rotation.x = -H; m.position.y = 0.002; m.castShadow = true; m.receiveShadow = true;
    if (o.ink !== false) T.ink(m, o.t || 0.002, false);
    return m;
  }
  // 쓰러뜨리기: 밑면 y=0·높이 h·깊이 d인 바닥 소품을 앞(+z, dir=1) 또는 뒤(dir=-1)로 눕힌다
  function topple(inner, h, d, dir = 1) { const g = grp(inner); inner.rotation.x = dir * H; inner.position.set(0, d / 2, -dir * h / 2); return g; }
  // 옆(+x)으로 눕힌다(폭 w)
  function toppleSide(inner, h, w) { const g = grp(inner); inner.rotation.z = -H; inner.position.set(h / 2, w / 2, 0); return g; }
  const legs4 = (g, w, d, h, s, c, inset = 0.02) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(bx(s, h, s, c, a * (w / 2 - inset - s / 2), h / 2, b * (d / 2 - inset - s / 2))));
  const turned = (h, r, c, x, z, y0 = 0) => lathe([[r * 0.7, 0], [r * 0.8, h * 0.05], [r * 0.55, h * 0.1], [r * 0.85, h * 0.22], [r * 0.5, h * 0.4], [r * 0.6, h * 0.7], [r, h * 0.8], [r, h * 0.98], [r * 0.6, h]], c, x, y0, z, { seg: 12 });

  // ---------- 캔버스 그리기 ----------
  function paperBg(x, w, h, col = '#ece3cc', age = 0.25) {
    x.fillStyle = col; x.fillRect(0, 0, w, h);
    const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(120,90,40,${age})`);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  }
  function scrawl(x, x0, y0, w, n, lh, col = '#2a241e', seed = 1) {
    const r = rng(seed); x.strokeStyle = col; x.lineWidth = Math.max(1, lh * 0.09); x.lineJoin = 'round';
    for (let i = 0; i < n; i++) {
      const y = y0 + i * lh, len = w * (i === n - 1 ? 0.45 : 0.82 + r() * 0.18);
      x.beginPath(); x.moveTo(x0, y);
      for (let t = 0; t < len; t += lh * 0.16) x.lineTo(x0 + t, y - Math.abs(Math.sin(t * 0.7 + r() * 3)) * lh * (r() > 0.25 ? 0.38 : 0.08));
      x.stroke();
    }
  }
  function wrap(x, text, x0, y0, maxW, lh) {
    let line = '', y = y0;
    text.split(' ').forEach((wd) => { const t = line ? line + ' ' + wd : wd; if (x.measureText(t).width > maxW && line) { x.fillText(line, x0, y); line = wd; y += lh; } else line = t; });
    if (line) x.fillText(line, x0, y);
    return y;
  }
  function greyCols(x, x0, y0, w, h, cols, lh = 8, seed = 3) {
    const r = rng(seed), cw = w / cols;
    x.fillStyle = 'rgba(40,36,30,.55)';
    for (let c = 0; c < cols; c++) for (let y = y0; y < y0 + h; y += lh) {
      const lw = (cw - 10) * (r() < 0.12 ? 0.5 + r() * 0.4 : 1);
      x.fillRect(x0 + c * cw + 4, y, lw, lh * 0.45);
    }
    x.strokeStyle = 'rgba(40,36,30,.5)'; x.lineWidth = 1;
    for (let c = 1; c < cols; c++) { x.beginPath(); x.moveTo(x0 + c * cw, y0); x.lineTo(x0 + c * cw, y0 + h); x.stroke(); }
  }
  // 종이 본의 윤곽(THREE.Shape, m 단위, 앞코 +y)
  function soleShape(L, W, pointed) {
    const s = new THREE.Shape(), hw = W / 2, hh = W * 0.39;
    s.moveTo(0, -L / 2); s.quadraticCurveTo(hh, -L / 2, hh, -L * 0.35); s.lineTo(W * 0.31, -L * 0.1);
    s.quadraticCurveTo(hw, L * 0.05, hw, L * 0.2);
    if (pointed) s.quadraticCurveTo(hw * 0.85, L * 0.42, 0, L / 2); else s.quadraticCurveTo(hw, L / 2, 0, L / 2);
    if (pointed) s.quadraticCurveTo(-hw * 0.8, L * 0.4, -hw * 0.95, L * 0.2); else s.quadraticCurveTo(-hw, L / 2, -hw, L * 0.2);
    s.quadraticCurveTo(-hw, L * 0.05, -W * 0.31, -L * 0.1); s.lineTo(-hh, -L * 0.35); s.quadraticCurveTo(-hh, -L / 2, 0, -L / 2);
    return s;
  }
  // 같은 물증을 현장, 확대, 본 대조(fieldwork.sole)에서 같은 방향으로 읽는다.
  // 아래 좌표는 앞코가 위인 120단위 본이다. 우측 뒤꿈치 바깥 징만 비어 있다.
  const studs = [[0,-53],[-14,-46],[14,-46],[-19,-29],[19,-29],[-15,-10],[15,-10],[-12,32],[12,32],[-12,51],[12,51]];
  function bootPath(x) {
    x.beginPath(); x.moveTo(-20,-44); x.bezierCurveTo(-11,-69,13,-69,21,-44);
    x.quadraticCurveTo(30,-23,17,2); x.lineTo(13,21); x.lineTo(-14,21); x.lineTo(-18,3);
    x.quadraticCurveTo(-29,-21,-20,-44); x.closePath();
    x.moveTo(-15,26); x.lineTo(15,26); x.lineTo(17,52); x.quadraticCurveTo(0,68,-17,52); x.closePath();
  }
  function fleck(x,u,v,a,b,angle,color) {
    x.fillStyle=color; x.beginPath(); x.ellipse(u,v,a,b,angle,0,2*PI); x.fill();
  }
  function drop(x,u,v,s,angle=0) {
    x.save(); x.translate(u,v); x.rotate(angle); x.scale(s,s);
    fleck(x,0,0,6,11,.05,'#4e120edb');
    fleck(x,.3,1,5,9,.07,'#9e2016'); fleck(x,1,-3,2,4,.07,'#c54c30');
    fleck(x,-1,6,3,3,0,'#65110b'); x.restore();
  }
  function impression(x,r,s,soil) {
    const boot=s.kind==='boot',dry=soil==='soot',mud=soil==='rug',right=s.right??(s.dx>0);
    const dark=dry?'#100f0e':'#26160d',edge=dry?'#49423a':mud?'#c29a67':'#c29a68';
    const path=()=>{
      if(boot)return bootPath(x);
      // 독립된 굽 뒤쪽 바깥 모서리만 닳은 신사 구두.
      x.beginPath(); x.moveTo(-10,10); x.quadraticCurveTo(-29,-25,0,-60);
      x.quadraticCurveTo(29,-23,11,9); x.lineTo(8,14); x.lineTo(-9,14); x.closePath();
      x.moveTo(-15,28); x.lineTo(15,28); x.lineTo(15,43); x.lineTo(6,56);
      x.quadraticCurveTo(-13,62,-15,49); x.closePath();
    };
    x.save(); x.translate(s.dx,s.z); x.rotate(s.ang||0);
    x.scale((!boot&&!right?-1:1)*s.W/(boot?48:32),s.L/120);
    x.lineJoin='round';
    if(s.drag){
      for(let k=0;k<22;k++){
        const u=(r()-.5)*32;x.fillStyle=k%3?'#311b1366':'#dcb88865';
        x.fillRect(u,50,.6+r()*2,18+r()*40);
      }
    }
    path(); x.strokeStyle=dark+'70'; x.lineWidth=7; x.stroke();
    x.strokeStyle=edge+(dry?'77':'dd'); x.lineWidth=3.3; x.stroke();
    const grad=x.createLinearGradient(-21,36,15,-34);
    grad.addColorStop(0,dark); grad.addColorStop(.47,dry?'#2c2724':mud?'#906541':'#92714d');
    grad.addColorStop(.82,dry?'#1d1a17':mud?'#694321':'#694c32'); grad.addColorStop(1,dark);
    x.fillStyle=grad; x.fill(); x.save(); x.clip();
    if(s.press){
      const dent=x.createLinearGradient(0,-59*s.press,0,57*s.press);
      dent.addColorStop(0,'#100b05bf');dent.addColorStop(.55,'#26160d00');dent.addColorStop(1,'#e0bc842b');
      x.fillStyle=dent;x.fillRect(-26,-60,52,120);
    }
    x.lineWidth=4; x.strokeStyle=dark+'be'; x.stroke();
    for(let i=0;i<190;i++){
      x.fillStyle=i%3?dark+'6b':edge+'87';
      x.fillRect(r()*52-26,r()*122-61,.65+r()*2.6,.25+r()*1.3);
    }
    if(boot){
      x.lineWidth=1.6; x.strokeStyle=dark;
      for(let i=0;i<4;i++){
        const y=i*10-36; x.beginPath(); x.moveTo(-10,y); x.lineTo(0,y+5); x.lineTo(10,y); x.stroke();
      }
      for(let i=0;i<3;i++)x.fillRect(-7,35+i*4,14,1.1);
      for(const [u,v] of studs){
        if(right&&!s.intact&&u===12&&v===51)continue;
        fleck(x,u,v+1,3.3,3.35,0,dry?'#796c59':'#e0bd82');
        fleck(x,u,v,3.2,3.2,0,'#190f08');
      }
    }else{
      x.strokeStyle=dark; x.lineWidth=1.25;
      for(let j=0;j<3;j++){
        x.beginPath(); x.moveTo(2+j*2,53); x.lineTo(13,39+j*2); x.stroke();
      }
    }
    x.restore();
    for(let i=0;i<46;i++){
      const u=(r()-.5)*56,v=(r()-.5)*131;
      if(Math.abs(u)<17&&Math.abs(v)<55)continue;
      fleck(x,u,v,.3+r()*1.7,.4+r(),r()*PI,i%3?dark+'9a':edge+'a5');
    }
    if(s.lifted){
      const fade=x.createLinearGradient(0,-6,0,49);
      fade.addColorStop(0,'#0000');fade.addColorStop(1,'#000000db');
      x.globalCompositeOperation='destination-out';x.fillStyle=fade;x.fillRect(-34,-6,68,77);
    }
    x.restore();
  }
  function trailTex(key,len,steps,opt={}) {
    // Physical widths vary from 45 to 80 cm. A fixed 50 cm texture cut
    // one walker off the double track and stretched both heel patterns.
    const scale=640, width=opt.width||.5;
    return tex('trail-'+key,Math.round(width*scale),Math.round(len*scale),(x,w,h)=>{
      const r=rng(opt.seed||5);
      x.translate(w*.5,h); x.scale(scale,scale);
      for(const s of steps){
        impression(x,r,{...s,z:-s.z},opt.soil);
        if(opt.blood && s.dx>0){
          drop(x,.205,-s.z+.044,.0029,-.28);
          drop(x,.214,-s.z+.11,.00135,-.19);
        }
      }
    });
  }
  function traceDecal(width,len,t,x=0,y=.007,z=0,angle=0){
    const mark=decal(width,len,t,x,y,z,angle);
    // Preserve relief at grazing angles without a floating billboard.
    Object.assign(mark.material,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    mark.userData.imprint=true; mark.renderOrder=6;
    return mark;
  }

  // Inspect has already measured and centered the field model when
  // "added" fires. Include the extra sample in this copy's bounds only.
  function fitStudy(group,extra,arrange){
    const box=()=>{
      const bounds=new THREE.Box3();
      group.updateMatrixWorld(true);
      group.traverse(m=>{
        if(!m.isMesh||m.userData.hull)return;
        if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
        bounds.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
      });
      const size=bounds.getSize(new THREE.Vector3());
      return {span:Math.max(.01,size.x,size.y,size.z),center:bounds.getCenter(new THREE.Vector3())};
    };
    const before=box();
    arrange?.();
    group.add(extra);
    const after=box(),ratio=before.span/after.span;
    group.position.sub(after.center).multiplyScalar(ratio).add(before.center);
    group.scale.multiplyScalar(ratio);
  }
  // Full trail for stride and direction, one optical sample for comparison.
  // Only the isolated PropLib copy gets the lens. The level and evidence
  // photos retain the original geometry, material, UVs and picking surface.
  function trailStudy(mark,name,u,v,span=.5){
    const group=grp(mark);
    group.addEventListener('added',function prepare(){
      group.removeEventListener('added',prepare);
      if(!group.userData.propDef || group.userData.spaceEntry)return;
      const raw=mark.material.map.image;
      const {width,height:length}=mark.geometry.parameters;
      const detail=tex('lens-'+name,880,920,(x,w,h)=>{
        const r=rng(63),light=name==='soot',dx=530,dy=416,radius=277;
        const density=808/length;
        function ground(u,v,rx,ry){
          x.save();x.translate(u,v);x.scale(rx,ry);
          const g=x.createRadialGradient(-.09,-.15,.1,0,0,1.15);
          g.addColorStop(0,light?'#e1bc72':'#b29874');
          g.addColorStop(.76,light?'#b7904f':'#83664c');
          g.addColorStop(1,light?'#88633600':'#65463100');
          x.fillStyle=g;x.fillRect(-1.17,-1.17,2.34,2.34);x.restore();
        }
        function grain(cx,cy,rx,ry,n){
          for(let i=0;i<n;i++){
            const a=r()*PI*2,k=Math.sqrt(r());
            fleck(x,cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k,1+r()*4,.65+r()*2,a,i%3?'#35210f40':'#f9e6bd61');
          }
        }
        // The pressure marks on both sides come from the very same map.
        // A single disturbed strip, with a feathered edge, not separate
        // little patches that might be mistaken for additional prints.
        const strip=x.createLinearGradient(25,0,243,0);
        const soil=light?'#ccaa65':'#9e8565';
        strip.addColorStop(0,soil+'00');strip.addColorStop(.19,soil);
        strip.addColorStop(.78,soil);strip.addColorStop(1,soil+'00');
        x.fillStyle=strip;x.fillRect(25,22,218,876);
        const ends=x.createLinearGradient(0,22,0,898);
        ends.addColorStop(0,'#000');ends.addColorStop(.061,'#0000');
        ends.addColorStop(.94,'#0000');ends.addColorStop(1,'#000');
        x.globalCompositeOperation='destination-out';x.fillStyle=ends;
        x.fillRect(25,22,218,876);x.globalCompositeOperation='source-over';
        grain(134,460,100,425,930);
        const left=134-width*density/2;
        x.drawImage(raw,left,56,width*density,808);
        const ax=134+u*density,ay=864-v*density;
        const line=(a,b,c,d,l,color)=>{
          x.beginPath(); x.moveTo(a,b);x.lineTo(c,d);x.lineCap='round';x.lineWidth=l;x.strokeStyle=color;x.stroke();
        };
        line(ax+44,ay,dx,dy,5,'#51351b'); line(ax+44,ay,dx,dy,2,'#c9a675');
        x.beginPath();x.arc(ax,ay,span*density*.44,0,2*PI);
        x.strokeStyle='#d5bb8d';x.lineWidth=3;x.stroke();
        line(699,636,801,788,57,'#372117');line(699,636,801,788,47,'#67412a');
        line(704,633,797,772,8,'#996546');line(790,772,797,781,57,'#b0844c');
        const metal=x.createLinearGradient(341,128,732,662);
        ['#654026','#ecd49e','#936238','#432d1c','#d8b57e','#704720'].forEach((c,i)=>metal.addColorStop(i/5,c));
        for(const [rad,c] of [[299,'#392719'],[294,metal],[281,'#311f13']]){
          x.fillStyle=c;x.beginPath();x.arc(dx,dy,rad,0,PI*2);x.fill();
        }
        x.beginPath();x.arc(dx,dy,radius,0,PI*2);x.clip();
        ground(dx,dy,353,353);grain(dx,dy,radius,radius,1300);
        const scale=radius*2/span;
        x.drawImage(raw,dx-(width/2+u)*scale,dy-(length-v)*scale,width*scale,length*scale);
        const lens=x.createRadialGradient(dx,dy,radius*.79,dx,dy,radius);
        lens.addColorStop(0,'#221e1700');lens.addColorStop(1,'#21160fa8');
        x.fillStyle=lens;x.fillRect(0,0,w,h);
        x.beginPath();x.arc(dx,dy,radius-16,3.55,4.55);x.strokeStyle='#fff3d068';x.lineWidth=7;x.stroke();
      });
      mark.scale.x=length*880/(920*width);
      mark.rotation.z=0;
      mark.material.map=detail;
      if(mark.material.emissiveMap){mark.material.emissiveMap=detail;mark.material.emissive.setHex(0x383026);}
      mark.material.needsUpdate=true;
    });
    return group;
  }
  // 열쇠: 길이 len, 바닥에 눕힘(고리 -x, 날 +x). kind: 'forged' 단조 쇠 열쇠, 'safety' 안전 자물쇠 열쇠, 'cabinet' 놋쇠 머리
  function makeKey(len, bowC, shankC, kind) {
    const g = grp(), th = Math.max(0.003, len * 0.045), y = th / 2;
    if (kind === 'cabinet') { // 놋쇠 머리: 꽃잎 모양 고리
      g.add(torus(len * 0.14, len * 0.04, bowC, -len * 0.33, y, 0, { rx: H, seg: 18 }));
      [0, 1, 2, 3].forEach((i) => g.add(ell(len * 0.06, th * 0.5, len * 0.06, bowC, -len * 0.33 + Math.cos(i * H) * len * 0.17, y, Math.sin(i * H) * len * 0.17)));
      g.add(cy(len * 0.035, len * 0.035, len * 0.06, bowC, -len * 0.14, y, 0, { rz: H }));
    } else {
      g.add(torus(len * 0.15, len * 0.035, bowC, -len * 0.34, y, 0, { rx: H, seg: 18 }));
      g.add(cy(len * 0.03, len * 0.03, len * 0.05, bowC, -len * 0.15, y, 0, { rz: H }));
    }
    const sl = len * 0.55;
    g.add(cy(len * 0.022, len * 0.022, sl, shankC, -len * 0.12 + sl / 2, y, 0, { rz: H, seg: kind === 'forged' ? 8 : 12 }));
    const bxX = len * 0.4, bw = len * 0.13, bd = len * (kind === 'forged' ? 0.2 : 0.17);
    if (kind === 'forged') {
      g.add(bx(bw, th, bd, shankC, bxX, y, bd / 2));
      g.add(bx(bw * 0.25, th * 1.02, bd * 0.5, 0x161616, bxX - bw * 0.15, y, bd * 0.6, { ink: false }));
      g.add(bx(bw * 0.25, th * 1.02, bd * 0.35, 0x161616, bxX + bw * 0.25, y, bd * 0.75, { ink: false }));
    } else {
      const steps = kind === 'safety' ? [0.9, 0.5, 1, 0.65, 0.8, 0.4] : [1, 0.55, 0.85, 0.35, 1];
      const sw = bw * 1.6 / steps.length;
      steps.forEach((s, i) => g.add(bx(sw * 0.98, th, bd * s, shankC, bxX - bw * 0.3 + i * sw, y, bd * s / 2)));
    }
    return g;
  }

  // =====================================================================
  // 1. 정원과 떡갈나무 숲 (정문·문지기 숙소 → 두브 강 다리 → 떡갈나무 숲 → 별채 앞)
  // =====================================================================
  R('le-matin', {
    name: '『르 마탱』 1892년 10월 26일자', room: RM.park, kind: 'hand', size: [0.43, 0.01, 0.3],
    desc: '1장의 신문 기사 「Un crime surnaturel」. 반으로 접은 일간지(43×60 cm 판의 위쪽 절반). 게임 첫 단서: 밀실의 조건이 모두 적혀 있다.',
    build: () => {
      const t = tex('matin', 512, 358, (x, w, h) => {
        paperBg(x, w, h, '#e8e0cb', 0.2);
        x.fillStyle = '#1d1a16'; x.textAlign = 'center';
        x.font = 'bold 66px Georgia, serif'; x.fillText('LE MATIN', w / 2, 68);
        x.font = '14px Georgia, serif'; x.fillText('MERCREDI 26 OCTOBRE 1892', w * 0.22, 92); x.fillText('CINQ CENTIMES', w * 0.8, 92);
        x.fillRect(14, 100, w - 28, 3); x.fillRect(14, 106, w - 28, 1);
        x.font = 'bold 30px Georgia, serif'; x.fillText('UN CRIME SURNATUREL', w / 2, 140);
        x.font = 'italic 14px Georgia, serif'; x.fillText('« il faudra bien croire au diable, comme dit le père Jacques ! »', w / 2, 162);
        x.textAlign = 'left'; greyCols(x, 14, 176, w - 28, 170, 4, 8, 11);
      });
      const g = grp(bx(0.43, 0.004, 0.3, 0xe3dac4, 0, 0.002, 0));
      g.add(card(0.43, 0.3, t, 0, 0.0042, 0, { rx: -H }));
      g.add(bx(0.43, 0.003, 0.012, 0xd4cab2, 0, 0.0055, 0.144, { ink: false }));
      return at(g, 0, 0.01, 0);
    },
  });

  R('park-gate', {
    name: '정원 정문(철창살 문)', room: RM.park, kind: 'floor', size: [4.52, 3.4, 0.72],
    desc: '5장: 정원 정문은 열쇠로 잠그는 철창살 문, 옆에 문지기 숙소. 돌기둥 둘과 두 짝 연철 문. 상태: o.open 이면 두 짝이 안쪽(+z)으로 열린다.',
    build: (o = {}) => {
      const g = grp(), gap = 3.2, pw = 0.6, ph = 2.9;
      [-1, 1].forEach((s) => {
        const px = s * (gap / 2 + pw / 2);
        g.add(bx(pw, ph, pw, C.stone, px, ph / 2, 0));
        g.add(bx(pw + 0.12, 0.14, pw + 0.12, C.stoneDk, px, ph + 0.07, 0));
        g.add(bx(0.3, 0.06, 0.3, C.stoneDk, px, ph + 0.17, 0));
        g.add(bl(0.17, C.stone, px, ph + 0.2 + 0.17, 0));
        const L = grp(), lw = gap / 2 - 0.02, lh = 2.45;
        L.position.set(s * gap / 2, 0, 0);
        const cx = -s * lw / 2;
        [0.18, 1.05, lh - 0.12].forEach((yy) => L.add(bx(lw, 0.05, 0.035, C.iron, cx, yy, 0)));
        L.add(bx(0.05, lh, 0.05, C.iron, -s * 0.03, lh / 2 + 0.05, 0));
        const n = Math.floor(lw / 0.12);
        for (let i = 1; i <= n; i++) {
          const bxp = -s * (0.03 + i * (lw - 0.04) / n);
          L.add(cy(0.011, 0.011, lh + 0.05, C.iron, bxp, lh / 2 + 0.12, 0, { seg: 6 }));
          L.add(cone(0.024, 0.09, C.iron, bxp, lh + 0.19, 0));
        }
        if (s > 0) L.add(bx(0.16, 0.2, 0.06, C.ironLt, -lw + 0.1, 1.05, 0.03));
        if (o.open) L.rotation.y = s * 1.3;
        g.add(L);
      });
      return g;
    },
  });

  R('snare', {
    name: '올무 스프링과 놋쇠 철사', room: RM.park, kind: 'hand', size: [0.25, 0.02, 0.09],
    desc: '19장: 문지기 숙소 침대 밑에서 나온 « ressort de collet » 와 놋쇠 철사. 베르니에 부부가 그 밤 밀렵 중이었다는 증거(공범설을 깬다).',
    build: () => {
      const g = grp(), pts = [];
      for (let i = 0; i <= 70; i++) { const a = i * 0.55; pts.push([-0.085 + i * 0.0012, 0.012 + Math.sin(a) * 0.009, Math.cos(a) * 0.009]); }
      g.add(tube(pts, 0.0011, C.steel, { seg: 160, t: 0.0008 }));
      g.add(tube([[0.0, 0.012, 0], [0.04, 0.006, 0.02], [0.07, 0.003, 0.03]], 0.0012, C.steel, { t: 0.0008 }));
      g.add(tube([[-0.085, 0.012, 0], [-0.1, 0.006, -0.02], [-0.12, 0.003, -0.025]], 0.0012, C.steel, { t: 0.0008 }));
      g.add(torus(0.035, 0.0008, C.brass, 0.095, 0.003, 0.0, { rx: H, seg: 28, t: 0.0006 }));
      g.add(tube([[0.06, 0.003, 0.0], [0.07, 0.003, 0.004], [0.08, 0.003, -0.002], [0.095, 0.003, 0.0]], 0.0008, C.brass, { t: 0.0006 }));
      g.add(cy(0.006, 0.004, 0.12, C.pineDk, 0.02, 0.006, -0.045, { rz: H, rx: 0.2 }));
      return g;
    },
  });

  R('douve-bridge', {
    name: '두브 강의 오래된 다리', room: RM.park, kind: 'floor', size: [6.05, 2.52, 2.6],
    desc: '6장 « un vieux pont jeté sur la Douve ». 성에서 떡갈나무 숲으로 건너가는 아치 하나짜리 돌다리. 이끼 낀 난간.',
    build: () => {
      const s = new THREE.Shape();
      s.moveTo(-3, 0); s.lineTo(-1.3, 0); s.absarc(0, 0, 1.3, PI, 0, true); s.lineTo(3, 0); s.lineTo(3, 1.55); s.lineTo(0, 1.85); s.lineTo(-3, 1.55); s.closePath();
      const g = grp(extrude(s, 2.3, C.stone, 0, 0, 0, { cs: 18 }));
      const ang = Math.atan2(0.3, 3), len = Math.hypot(3, 0.3);
      [-1, 1].forEach((side) => [-1, 1].forEach((half) => {
        const cxp = half * 1.5, cyp = 1.7 + 0.3;
        g.add(bx(len, 0.6, 0.3, C.stoneDk, cxp, cyp, side * 1.15, { rz: -half * ang }));
        g.add(bx(len, 0.07, 0.36, C.stone, cxp, cyp + 0.33, side * 1.15, { rz: -half * ang }));
      }));
      g.add(bx(0.32, 0.4, 2.32, C.stoneDk, 0, 1.38, 0));
      const r = rng(4);
      for (let i = 0; i < 9; i++) g.add(ell(0.25 + r() * 0.3, 0.03, 0.12, 0x4a5a32, -2.6 + r() * 5.2, 0.4 + r() * 1.1, (r() > 0.5 ? 1 : -1) * 1.16, { rx: H, ink: false }));
      return g;
    },
  });

  R('oak-tree', {
    name: '백 년 묵은 떡갈나무', room: RM.park, kind: 'floor', size: [11.2, 12.3, 10.7],
    desc: '6장 « Il y avait là des chênes centenaires. » 10월 말의 시든 황갈색·올리브색 잎, 뒤틀린 검은 가지. 뿌리가 퍼진 굵은 줄기와 갈라지는 큰 가지가 잎 뭉치 사이로 보인다. 자갈길 굽이의 세 그루(9장)도 이것으로 놓는다. 상태: o.bare 면 잎이 다 진 모습, o.seed 로 모양을 바꾼다.',
    build: (o = {}) => G.Toon.tree({ species: 'oak', height: 12.3, width: 11.2, depth: 10.7, seed: o.seed || 7, bare: !!o.bare, bark: '#3f3329', barkDk: '#231b15' }),
  });

  R('laurel-bush', {
    name: '월계수·푸크시아 덤불', room: RM.park, kind: 'floor', size: [2.4, 1.8, 1.6],
    desc: '9장: 별채 앞 자갈길 오른쪽의 작은 덤불. 범인이 숨어 기다린 곳. 상태: o.trampled 면 안쪽이 눌리고 꺾인 가지와 장화 자국이 드러난다.',
    build: (o = {}) => {
      const g = grp(), r = rng(12);
      for (let i = 0; i < 6; i++) g.add(cy(0.025, 0.035, 0.6, C.bark, -0.8 + i * 0.32, 0.3, (r() - 0.5) * 0.6, { rz: (r() - 0.5) * 0.4 }));
      const clumps = [[-0.75, 0.85, -0.2, 0.55], [-0.2, 1.05, -0.35, 0.62], [0.45, 0.95, -0.25, 0.6], [0.85, 0.8, 0.1, 0.45], [-0.5, 0.65, 0.35, 0.45], [0.3, 1.35, -0.1, 0.45]];
      clumps.forEach(([x0, y0, z0, s], i) => {
        if (o.trampled && i === 4) return;
        g.add(G.Toon.leafClump(s * 0.7, i === 3 || i === 5 ? C.fuchsiaLeaf : C.laurel, x0, y0, o.trampled && i === 1 ? z0 - 0.15 : z0, 0.85, 31 + i));
      });
      for (let i = 0; i < 16; i++) { const a = r() * PI * 2; g.add(ell(0.018, 0.04, 0.018, C.fuchsia, 0.7 + Math.cos(a) * 0.35, 0.7 + r() * 0.6, 0.1 + Math.sin(a) * 0.35, { ink: false })); }
      if (o.trampled) {
        // Opening the bush reveals a stationary pair. Leave the heel and
        // toe areas clear of the snapped twigs.
        for(let i=0;i<3;i++)g.add(cy(.012,.015,.38,C.bark,-.74+i*.42,.075,.33+i*.024,{rz:H*.8+r()*.4,rx: 0.3}));
        const pair=[{kind:'boot',L: 0.36,W: 0.148,dx:-.092,z: 0.33,ang:-.08},
                    {kind:'boot',L: 0.36,W: 0.148,dx: 0.092,z: 0.34,ang: 0.095}];
        g.add(traceDecal(.5,.9,trailTex('bush',.9,pair),-.4,.008,.45));
      }
      return g;
    },
  });

  function meuliereTex() {
    return tex('meuliere', 512, 384, (x, w, h) => {
      x.fillStyle = '#cdbf9f'; x.fillRect(0, 0, w, h);
      const r = rng(9);
      for (let yy = 0; yy < h; yy += 40) for (let xx = -20; xx < w; xx += 50) {
        const c = 120 + Math.floor(r() * 50);
        x.fillStyle = `rgb(${c + 20},${c - 5},${c - 45})`;
        x.beginPath(); const cx = xx + r() * 20, cyy = yy + r() * 12;
        x.moveTo(cx, cyy); x.lineTo(cx + 40 + r() * 10, cyy + r() * 8); x.lineTo(cx + 44, cyy + 30 + r() * 6); x.lineTo(cx + r() * 6, cyy + 34); x.closePath(); x.fill();
        x.fillStyle = 'rgba(40,30,20,.25)'; for (let k = 0; k < 6; k++) x.fillRect(cx + r() * 40, cyy + r() * 30, 3, 3);
      }
      const gr = x.createLinearGradient(0, h * 0.7, 0, h); gr.addColorStop(0, 'rgba(60,70,40,0)'); gr.addColorStop(1, 'rgba(60,70,40,.45)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    });
  }
  R('park-wall', {
    name: '영지 담장(맷돌돌 담)', room: RM.park, kind: 'floor', size: [4.0, 2.9, 0.62],
    desc: '1장: 정원 담이 별채에 맞닿아 노란 방 창은 담 바깥에 있다. 일드프랑스에 흔한 맷돌돌(pierre meulière) 막돌 담에 석회 줄눈, 기와 지붕돌. 한 구간 4 m.',
    build: () => {
      const t = meuliereTex();
      const g = grp(faceBox(4.0, 2.55, 0.5, C.meuliere, { 4: t, 5: t }, 0, 1.275, 0));
      g.add(bx(4.04, 0.1, 0.62, C.stoneDk, 0, 2.6, 0));
      g.add(bx(4.04, 0.24, 0.36, C.brickDk, 0, 2.72, -0.12, { rx: 0.55 }));
      g.add(bx(4.04, 0.24, 0.36, C.brickDk, 0, 2.72, 0.12, { rx: -0.55 }));
      const r = rng(21);
      for (let i = 0; i < 5; i++) g.add(ell(0.25 + r() * 0.2, 0.15 + r() * 0.12, 0.04, 0x3e5230, -1.5 + r() * 3.0, 0.4 + r() * 0.5, 0.26, { ink: false }));
      return g;
    },
  });

  R('hedge-ditch', {
    name: '산울타리와 마른 도랑', room: RM.park, kind: 'floor', size: [4.0, 1.95, 2.6],
    desc: '9장: 범인은 담을 따라 « haie » 와 마른 도랑을 넘어 연못 쪽으로 갔다. 둑 위 산사나무 울타리와 낙엽 깔린 마른 도랑 한 구간(4 m).',
    build: () => {
      const prof = shape([[-1.3, 0], [1.3, 0], [1.3, 0.4], [0.9, 0.45], [0.45, 0.05], [-0.45, 0.05], [-0.9, 0.6], [-1.3, 0.55]]);
      const bank = extrude(prof, 4.0, C.earth, 0, 0, 0, { edges: true });
      bank.rotation.y = H;
      const g = grp(bank);
      const leaves = tex('ditch-leaves', 256, 128, (x, w, h) => { x.clearRect(0, 0, w, h); const r = rng(31); for (let i = 0; i < 160; i++) { x.fillStyle = ['#8a5a2a', '#6f4a22', '#a0703a', '#4a3a22'][i % 4]; x.beginPath(); x.ellipse(r() * w, r() * h, 3 + r() * 4, 2 + r() * 2, r() * 3, 0, 7); x.fill(); } });
      const bed=decal(3.9,.9,leaves,0,.055,0);
      g.add(bed);
      // The adjacent scenery uses this mesh too. Never add a second
      // footprint there. The inspection copy has no spaceEntry.
      g.addEventListener('added',function assignTrack(){
        g.removeEventListener('added',assignTrack);
        const p=g.userData.spaceEntry?.p;
        if(p && p.id!=='hedge')return;
        bed.material.map=tex('ditch-scuff',1560,360,(x,w,h)=>{
          x.drawImage(leaves.image,0,0,w,h);
          const r=rng(128);
          for(let i=0;i<92;i++){
            const u=r()*372+920, v=175+(r()-.5)*88;
            fleck(x,u,v,13+r()*33,2+r()*6,-.07,i%3?'#4e3925bc':'#b288534a');
          }
          impression(x,r,{kind:'boot',L:189,W:76,dx:943,z:180,ang:-1.51,drag:true,right:true});
        });
      });
      const r = rng(17);
      for (let i = 0; i < 7; i++) g.add(ell(0.45 + r() * 0.15, 0.6 + r() * 0.2, 0.4, C.hedge, -1.65 + i * 0.55, 1.2 + r() * 0.15, -1.05, { t: 0.01 }));
      return g;
    },
  });

  R('pavilion-steps', {
    name: '별채 현관 계단 3단', room: RM.park, kind: 'floor', size: [2.05, 0.51, 0.95],
    desc: '6장 « où l’on accédait par quelques marches » (영역 3단). 석회암 디딤돌 3단과 옆의 쇠 진흙털이(décrottoir). 뒤(-z)가 현관문 쪽.',
    build: () => {
      const g = grp();
      // 계단의 결은 쌓은 돌마다 다르고, 가장자리에 자갈과 흙이 남는다.
      function surface(k,w,h,base){
        return tmat(tex('steps-'+k,w,h,(x,w,h)=>{
          let seed=745+k;
          const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
          x.fillStyle=base;x.fillRect(0,0,w,h);
          const gravel=k===4, iron=k===3;
          for(let j=0;j<80;j++){
            const u=r()*w,v=r()*h,s=3+r()*w*.16;
            const wash=x.createRadialGradient(u,v,0,u,v,s);
            wash.addColorStop(0,iron?'#b3512070':j%2?'#54442b2c':'#fff1c333');
            wash.addColorStop(1,'#68493000');
            x.fillStyle=wash;x.fillRect(u-s,v-s,s*2,s*2);
          }
          if(!gravel){
            const edge=x.createLinearGradient(0,0,0,h);
            [[0,'#21190fb5'],[.11,'#59462d29'],[.53,'#cfba9100'],[.965,'#f7e3ba47'],[1,'#33221366']].forEach(([a,c])=>edge.addColorStop(a,c));
            x.fillStyle=edge;x.fillRect(0,0,w,h);
          }
          for(let i=0;i<w*h/20;i++){
            x.fillStyle=iron?(r()<.36?'#dc743678':'#160e0970'):r()<.68?'#362c2145':'#fff5d575';
            x.fillRect(r()*w,r()*h,r()*2+.7,r()*2+.4);
          }
          if(iron)return;
          for(let i=0;i<(gravel?1750:155);i++){
            const u=gravel?w*r():(r()>.5?w:0)+(r()-.5)*w*.34*r(),v=h*r();
            const s=gravel?1+r()**2*8:1+r()**3*5;
            x.save();x.translate(u,v);x.rotate(r()*3);
            x.fillStyle='#211e16a1';x.beginPath();x.ellipse(0,1,s*1.22,s*.84,0,0,PI*2);x.fill();
            x.fillStyle=['#af9c7d','#726653','#95866e','#665444','#c9b393'][Math.floor(r()*5)];
            x.beginPath();x.moveTo(-s,0);x.lineTo(-s*.55,-s*.68);x.lineTo(.4*s,-s*.81);
            x.lineTo(s,0);x.lineTo(.16*s,.5*s);x.lineTo(-.63*s,.42*s);x.closePath();x.fill();
            x.fillStyle='#fff2d756';x.fillRect(-s*.48,-.49*s,s*.84,s*.22);x.restore();
          }
        }));
      }
      [[0.17, 0.95, 0], [0.34, 0.65, -0.15], [0.51, 0.35, -0.3]].forEach(([h,d,z],i)=>{
        g.add(bx(1.6,h,d,C.stone,-.22,h/2,z,{mat:surface(i,640,Math.round(d*400),'#b7ab93')}));
      });
      g.add(bx(1.6, 0.02, 0.06, C.stoneDk, -0.22, 0.17, 0.45, { ink: false }));
      const oxide={mat:surface(3,128,128,'#342e2b')};
      [-0.09, 0.09].forEach((dz) => g.add(bx(0.03, 0.22, 0.03, C.iron, 0.78, 0.11, 0.2 + dz,oxide)));
      g.add(bx(0.03, 0.2, 0.22, C.iron, 0.78, 0.1, 0.2,oxide));
      g.add(bx(0.2, 0.03, 0.24, C.iron, 0.78, 0.015, 0.2,oxide));
      g.add(bx(.30,.012,.94,C.gravel,.73,.006,0,{ink:false,mat:surface(4,136,420,'#6e5f4d')}));
      return g;
    },
  });

  R('boot-prints', {
    name: '징 박힌 장화 자국', room: RM.park, kind: 'floor', size: [0.5, 0.01, 3.0],
    desc: '1·9장: 큰 발의 새 발자국, 밑창에 그을음 같은 검은 자국(숯 굽는 마을 길의 숯가루). 자크가 버린 낡은 장화(godillots)의 징 자국. 상태: o.soot 면 실내(노란 방 깔개·현관)의 검은 그을음 자국, o.blood 면 옆에 핏방울.',
    build: (o = {}) => {
      if(o.garden){
        // +x is the wall. The short steps turn towards it. The bloodied
        // run recedes from the window on the rotated strip of ground.
        const layout=o.scuffed?
          [[.37,-.025,.78],[.43,.042,-.62],[1.42,-.036,.59],[1.52,.034,-.74],[2.48,-.052,.37],[2.58,.043,-.64]]:
          o.blood?[[.23,.074,.055],[1.08,-.075,-.05],[1.95,.074,.05],[2.79,-.069,-.06]]:
          [[.24,-.078,-.074],[.78,.08,.08],[1.31,-.08,-.07],[1.84,.074,.09],[2.36,-.058,.5],[2.76,.064,.79]];
        const steps=layout.map(([z,dx,ang])=>({kind:o.scuffed?'shoe':'boot',L: 0.35,W: 0.146,dx,z,ang}));
        if(!o.scuffed){
          if(o.blood)steps.forEach(s=>s.press=-1);
          else Object.assign(steps[steps.length-1],{press:1,lifted:true});
        }
        const t=trailTex('garden-'+(o.scuffed?'cross':o.blood?'out':'in'),3,steps,{width: 0.54,blood:o.blood,seed:17});
        const mark=new THREE.Mesh(new THREE.PlaneGeometry(.54,3),
          new THREE.MeshPhongMaterial({map:t,specular:0x342e29,shininess:19,color:0xbdb6ad,emissiveMap:t,emissive:0x978979,transparent:true,depthWrite:false,alphaTest: 0.03,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,userData:{fieldwork:true}}));
        mark.rotation.x=-H;mark.position.y=.007;mark.userData.imprint=true;
        mark.renderOrder=6;
        if(o.scuffed)return trailStudy(mark,'crowd',0,1.47,.63);
        return o.blood?trailStudy(mark,'running',.074,1.95):trailStudy(mark,'inbound',.074,1.84);
      }
      if(o.blood && G.Play?.cur?.n===10){
        // The court and the pond share a model ID. The gravel records
        // where the man fell, not another trail of the suspect's boots.
        const t=tex('court-gravel',320,768,(x,w,h)=>{
          const r=rng(362);
          for(let i=0;i<130;i++){
            const u=w*.5+(r()-.5)*192,v=h*.5+(r()-.5)*118;
            fleck(x,u,v,3+r()*14,2+r()*5,r()*PI,i%4?'#4b2d2677':'#a3826377');
          }
          for(let k=0;k<19;k++)drop(x,160+(r()-.5)*88,384+(r()-.5)*44,.5+r()*1.7,r()*PI);
        });
        return trailStudy(traceDecal(.5,3,t),'gravel',0,1.5,.61);
      }
      const pond=o.blood&&!o.soot;
      const steps=(pond?[.25,1.01,1.84,2.67,2.68]:[.35,1.1,1.85,2.6]).map((z,i)=>({
        kind:'boot',L: 0.324,W: 0.132,dx:i%2? 0.079:-.079,z,ang:i%2? 0.08:-.06
      }));
      const t=trailTex(pond?'pond':o.soot?'soot':'earth',3,steps,{soil:o.soot?'soot':'earth',blood:o.blood,seed:8});
      const mark=traceDecal(.5,3,t,0,o.soot? 0.011: 0.007,0,pond?PI:0);
      return trailStudy(mark,pond?'pond':o.soot?'soot':'earth',.079,pond?1.01:1.1);
    },
  });

  // The attic has a separate dust rubbing under this existing prop ID.
  // Keep the physical footprint unchanged and refresh it if the candle
  // is lit while the scene stays mounted.
  function atticDust(){
    function rubbing(lit){
      return tex(lit?'attic-wax':'attic-dust',640,544,(x,w,h)=>{
        const r=rng(58);
        const glow=x.createRadialGradient(398,168,14,352,248,382);
        glow.addColorStop(0,lit?'#e0bd79':'#947450');glow.addColorStop(1,'#37291e00');
        x.fillStyle=glow; x.fillRect(0,0,w,h);
        for(let i=0;i<2900;i++)fleck(x,r()*w,r()*h,.8+r()*2.4,.3+r(),r()*PI,'#c7aa7e4e');
        if(!lit)return;
        for(const [u,v,a] of [[304,175,.09],[442,340,PI+.06]]){
          x.save(); x.translate(u,v);x.rotate(a);
          fleck(x,0,-42,42,72,0,'#694627bd');fleck(x,0,68,34,38,0,'#513b26');
          // The heel patch was cut from leaf-embossed leather.
          x.fillStyle='#d5ad67';x.beginPath();x.moveTo(-17,86);
          x.quadraticCurveTo(-26,50,17,46);x.quadraticCurveTo(23,86,-17,86);x.fill();
          x.strokeStyle='#493422';x.lineWidth=3;x.beginPath();
          x.moveTo(-22,91);x.lineTo(12,52);x.moveTo(-7,74);x.lineTo(-10,59);
          x.moveTo(-6,74);x.lineTo(12,72);x.stroke(); x.restore();
        }
        x.save();x.translate(141,295);x.rotate(-.11);
        x.beginPath();x.ellipse(0,0,50,136,0,0,PI*2);x.clip();
        for(let i=-48;i<50;i+=10){x.fillStyle='#3b2b1a82';x.fillRect(i,-134,6,268);}
        x.restore();
      });
    }
    const lit=()=>!!G.Play?.cur?.st?.flags?.candle;
    let last=lit();
    const floor=traceDecal(.397,.339,rubbing(last));
    floor.onBeforeRender=()=>{
      if(lit()!==last){last=lit();floor.material.map=rubbing(last);}
    };
    return grp(floor);
  }
  R('paper-templates', {
    name: '종이 발자국 본과 가위', room: RM.park, kind: 'hand', size: [0.4, 0.02, 0.34],
    desc: '7장 « un morceau de papier blanc, ouvrit une paire de ciseaux ». 루르타비유가 발자국에 대고 오린 본 2장(징 장화, 뾰족 구두)과 가위. 9장에서 다르작의 발과 같다는 것이 드러난다.',
    build: () => {
      const g = grp();
      if(G.Play?.cur?.n===5)return atticDust();
      const a = mesh(new THREE.ShapeGeometry(soleShape(0.3, 0.11, false), 16), C.paper, -0.09, 0.002, 0.0, { rx: -H, rz: 0.12, t: 0.001, edges: true });
      const b = mesh(new THREE.ShapeGeometry(soleShape(0.28, 0.095, true), 16), 0xf2ede0, 0.06, 0.004, 0.02, { rx: -H, rz: -0.18, t: 0.001, edges: true });
      g.add(a, b);
      const sc = grp();
      [-0.1, 0.1].forEach((r) => sc.add(bx(0.11, 0.003, 0.009, C.steel, 0.05, 0.004, 0, { rz: 0, ry: r, t: 0.001 })));
      [-1, 1].forEach((s) => sc.add(torus(0.014, 0.0025, C.iron, -0.02, 0.003, s * 0.013, { rx: H, seg: 16, t: 0.001 })));
      sc.add(cy(0.004, 0.004, 0.006, C.brass, 0.0, 0.005, 0, { t: 0.001 }));
      sc.position.set(0.12, 0.004, -0.11); sc.rotation.y = 0.6;
      g.add(sc);
      return g;
    },
  });

  // =====================================================================
  // 2. 별채 현관·세면실·다락 계단
  // =====================================================================
  R('pavilion-door', {
    name: '별채 현관문(자동으로 닫히는 문)', room: RM.vest, kind: 'wall', size: [1.35, 2.42, 0.16],
    desc: '3·6장: 별채의 유일한 출입구. 저절로 닫히고 늘 닫혀 있으며, 안팎 모두 특수 열쇠 2개(자크·교수)로만 연다. 돌 문틀, 짙은 초록 칠 떡갈나무 문, 위쪽 용수철 도어클로저. 상태: o.open 이면 안쪽으로 열린다.',
    build: (o = {}) => {
      const g = grp(), dw = 0.95, dh = 2.25;
      [-1, 1].forEach((s) => g.add(bx(0.2, dh + 0.17, 0.08, C.stone, s * (dw / 2 + 0.1), (dh + 0.17) / 2, 0.04)));
      g.add(bx(dw + 0.4, 0.17, 0.09, C.stone, 0, dh + 0.085, 0.045));
      g.add(bx(dw + 0.04, 0.03, 0.1, C.stoneDk, 0, 0.015, 0.05));
      const L = grp(); L.position.set(-dw / 2, 0, 0.035);
      L.add(bx(dw, dh, 0.055, C.doorGreen, dw / 2, dh / 2, 0));
      [[0.62, 1.55], [0.62, 0.55]].forEach(([ph, py]) => L.add(bx(dw * 0.66, ph, 0.02, 0x46523f, dw / 2, py, 0.035)));
      L.add(bx(0.07, 0.16, 0.012, C.brass, dw - 0.12, 1.02, 0.034));
      L.add(bx(0.008, 0.03, 0.004, 0x111111, dw - 0.12, 0.99, 0.042, { ink: false }));
      L.add(bl(0.028, C.brass, dw - 0.12, 1.12, 0.06));
      L.add(bx(0.22, 0.06, 0.05, C.ironLt, dw - 0.25, dh - 0.08, 0.05));
      L.add(bx(0.3, 0.02, 0.02, C.ironLt, dw - 0.42, dh - 0.02, 0.06, { rz: 0.12 }));
      if (o.open) L.rotation.y = -1.4;
      g.add(L);
      return g;
    },
  });

  R('special-key', {
    name: '별채 특수 열쇠', room: RM.vest, kind: 'hand', size: [0.11, 0.01, 0.04],
    desc: '3장: 현관문은 특수 열쇠 2개로만 열린다(하나는 자크, 하나는 교수가 늘 지님). 1880년대 안전 자물쇠(serrure de sûreté) 강철 열쇠, 계단식 홈.',
    build: () => makeKey(0.105, C.steel, C.steel, 'safety'),
  });

  function ironShutterTex(blood) {
    return tex('ishutter' + (blood ? 'b' : ''), 256, 320, (x, w, h) => {
      x.fillStyle = '#5c6458'; x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 3;
      for (let y = 20; y < h; y += 26) { x.beginPath(); x.moveTo(8, y); x.lineTo(w - 8, y); x.stroke(); }
      x.fillStyle = 'rgba(110,70,40,.35)'; const r = rng(3); for (let i = 0; i < 30; i++) x.fillRect(r() * w, r() * h, 4 + r() * 8, 2 + r() * 4);
      if (blood) { x.fillStyle = 'rgba(100,18,12,.85)'; x.beginPath(); x.ellipse(w * 0.75, h * 0.45, 22, 40, 0.3, 0, 7); x.fill(); for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(w * 0.7 + (r() - 0.5) * 60, h * 0.55 + r() * 90, 3 + r() * 5, 0, 7); x.fill(); } }
    });
  }
  R('vestibule-window', {
    name: '현관 창(창살 없음, 쇠 덧문)', room: RM.vest, kind: 'wall', size: [1.44, 1.57, 0.14],
    desc: '3·6장: 정원 쪽 창이라 창살이 없고 대신 튼튼한 쇠 덧문과 « loquet de fer »(쇠 걸쇠). 범인의 출입구. 유리 여닫이 두 짝 뒤에 쇠 덧문이 보인다. 상태: o.open 이면 유리창과 덧문이 열린다(17:30 자크가 열어 둔 상태), o.blood 면 덧문 안쪽과 창턱에 피.',
    build: (o = {}) => {
      const g = grp(), ww = 1.2, wh = 1.45, y0 = 0.95, yc = y0 + wh / 2;
      g.add(bx(ww + 0.14, 0.07, 0.06, C.whitewash, 0, y0 + wh + 0.035, 0.03));
      [-1, 1].forEach((s) => g.add(bx(0.07, wh, 0.06, C.whitewash, s * (ww / 2 + 0.035), yc, 0.03)));
      g.add(bx(ww + 0.24, 0.05, 0.14, C.stone, 0, y0 - 0.025, 0.07));
      if (!o.open) {
        // Leave the inside latch clean. The two leaves share a base finish,
        // but only one exterior leaf carries a stain.
        [-1, 1].forEach((s) => {
          const st=ironShutterTex(o.blood && s>0 && G.Play?.cur?.n!==2);
          g.add(frontBox(ww / 2 - 0.01, wh - 0.02, 0.012, 0x5c6458, st, s * ww / 4, yc, 0.008));
        });
        g.add(bx(0.22, 0.025, 0.012, C.iron, 0, yc + 0.1, 0.02));
        g.add(bx(0.03, 0.05, 0.02, C.iron, 0.12, yc + 0.1, 0.025));
      }
      [-1, 1].forEach((s) => {
        const L = grp(); L.position.set(s * ww / 2, 0, 0.045);
        const lw = ww / 2, cx = -s * lw / 2;
        L.add(bx(lw, 0.05, 0.04, C.whitewash, cx, y0 + 0.025, 0)); L.add(bx(lw, 0.05, 0.04, C.whitewash, cx, y0 + wh - 0.025, 0));
        L.add(bx(0.05, wh, 0.04, C.whitewash, -s * 0.025, yc, 0)); L.add(bx(0.05, wh, 0.04, C.whitewash, -s * (lw - 0.025), yc, 0));
        [1, 2].forEach((k) => L.add(bx(lw - 0.08, 0.025, 0.03, C.whitewash, cx, y0 + k * wh / 3, 0)));
        L.add(new THREE.Mesh(new THREE.BoxGeometry(lw - 0.08, wh - 0.08, 0.004), glass(0.22)).translateX(cx).translateY(yc));
        if (s > 0) { L.add(cy(0.008, 0.008, wh - 0.1, C.brass, -lw + 0.035, yc, 0.03)); L.add(bx(0.02, 0.1, 0.02, C.brass, -lw + 0.045, yc, 0.045)); }
        if (o.open) L.rotation.y = s * 1.35;
        g.add(L);
      });
      if(G.Play?.cur?.n===2){
        const t=tex(o.blood?'sill-traces':'sill-ash',990,108,(x,w,h)=>{
          const r=rng(222);
          // Rear half sits beneath the sash. The near half must remain
          // readable with the shutters closed, from inside the vestibule.
          for(let i=0;i<4200;i++)fleck(x,12+r()*(w-24),r()*h,.3+r()*3,.3+r()*1.3,r()-.5,i%7?'#f3f0df9a':'#634d3b79');
          if(!o.blood)return;
          for(let i=0;i<108;i++){
            const u=538+r()*166,v=31+r()*21;
            x.fillStyle=i%4?'#53341ce0':'#a2764da8';
            x.beginPath();x.moveTo(u,v);x.lineTo(u+2+r()*6,v);
            x.lineTo(u+31+r()*22,73+r()*33);x.fill();
          }
          fleck(x,667,85,37,14,-.13,'#742017ef');
          for(let i=0;i<4;i++){
            const u=642+i*18,v=24+Math.abs(1.6-i)*11;
            fleck(x,u,v,7,9,.18,'#972716ef');
            for(let k=0;k<7;k++){
              x.strokeStyle=k%3?'#6b110ae8':'#bf40259c';x.lineWidth=1+r()*1.8;
              x.beginPath();x.moveTo(u-6+2*k,v+r()*4);
              x.quadraticCurveTo(u-4+2*k,52,u-14+2*k,68+r()*10);x.stroke();
            }
          }
        });
        g.add(traceDecal(1.1,.12,t,0,y0+.002,.078));
        // The top of the sill is edge-on at the initial inspection angle.
        // In the isolated copy, show a perpendicular crop of the actual
        // surface directly below the frame. Both phases share this crop.
        g.addEventListener('added',function detail(){
          g.removeEventListener('added',detail);
          if(g.userData.spaceEntry||!g.userData.propDef)return;
          const strip=tex(o.blood?'sill-smear-study':'sill-ash-study',768,288,(x,w,h)=>{
            const r=rng(444);
            const brass=x.createLinearGradient(0,0,w,h);
            ['#4d2b17','#edc183','#83623f','#edc183','#603c21'].forEach((c,i)=>brass.addColorStop(i/4,c));
            x.fillStyle='#302219';x.fillRect(0,0,w,h);
            x.fillStyle=brass;x.fillRect(4,4,w-8,h-8);
            x.fillStyle='#392c1e';x.fillRect(12,12,w-24,h-24);
            x.fillStyle='#948578';x.fillRect(18,18,w-36,h-36);
            for(let i=0;i<4000;i++)fleck(x,20+r()*(w-40),20+r()*(h-40),1+r()*2,r(),r()*PI,i%2?'#eadbc048':'#4e422e66');
            x.drawImage(t.image,464,0,314,108,18,18,w-36,h-36);
          });
          fitStudy(g,card(1.39,.52,strip,0,y0-.345,.078));
        });
      }else if (o.blood) g.add(decal(0.4, 0.12, bloodTex('sill', 3), 0.3, y0 + 0.002, 0.08));
      return g;
    },
  });
  function bloodTex(k, seed) {
    return tex('blood-' + k, 256, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h); const r = rng(seed);
      x.fillStyle = 'rgba(105,20,14,.9)';
      for (let i = 0; i < 10; i++) { x.beginPath(); x.ellipse(w * 0.2 + r() * w * 0.6, h * 0.2 + r() * h * 0.6, 3 + r() * 9, 3 + r() * 6, r() * 3, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(70,12,8,.8)'; x.beginPath(); x.ellipse(w * 0.45, h * 0.5, 20, 12, 0.4, 0, 7); x.fill();
    });
  }

  R('tomette-floor', {
    name: '현관 붉은 타일 바닥(1 m²)', room: RM.vest, kind: 'floor', size: [1.0, 0.03, 1.0],
    desc: '6장 « petite pièce assez claire, pavée de carreaux rouges ». 16.5 cm 정사각 붉은 테라코타 타일(tomettes) 1 m² 판. 바닥 전체는 이 판을 깔아 만든다. 상태: o.wet 면 17:30 물청소 직후의 젖은 얼룩, o.blood 면 현관 창 아래의 피.',
    build: (o = {}) => {
      const t = tex('tomette', 384, 384, (x, w, h) => {
        x.fillStyle = '#5e3a2a'; x.fillRect(0, 0, w, h);
        const n = 6, s = w / n, r = rng(2);
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const v = r(); x.fillStyle = v < 0.33 ? '#9a4b33' : v < 0.66 ? '#a65438' : '#8c4430';
          x.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
          x.fillStyle = 'rgba(255,220,180,.07)'; x.fillRect(i * s + 6, j * s + 6, s - 18, 6);
          if (r() < 0.25) { x.fillStyle = 'rgba(40,20,10,.35)'; x.beginPath(); x.arc(i * s + r() * s, j * s + 4, 4 + r() * 4, 0, 7); x.fill(); }
        }
      });
      const g = grp(topBox(1.0, 0.025, 1.0, C.tomette, t, 0, 0.0125, 0));
      if (o.wet) g.add(decal(0.9, 0.8, tex('wet', 256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(40,20,14,.28)'; x.beginPath(); x.ellipse(r() * w, r() * h, 30 + r() * 50, 15 + r() * 30, r() * 3, 0, 7); x.fill(); } }), 0, 0.027, 0));
      if (o.blood) g.add(decal(0.6, 0.3, bloodTex('floor', 7), 0.1, 0.028, -0.1));
      if(o.wet===false && !o.blood && G.Play?.cur?.n===2){
        const base=t.image;
        g.addEventListener('added',function addSock(){
          g.removeEventListener('added',addSock);
          const p=g.userData.spaceEntry?.p;
          if(p ? p.id!=='tiles' : !g.userData.propDef)return;
          const t=tex('stocking',384,680,(x,w,h)=>{
            const r=rng(47);
            fleck(x,281,212,33,27,.19,'#64120a');
            fleck(x,286,211,24,22,.19,'#9b2b16');
            fleck(x,311,177,6,6,0,'#64120a');
            x.beginPath();x.moveTo(113,122);
            x.bezierCurveTo(138,59,257,85,269,178);
            x.bezierCurveTo(291,248,220,351,236,476);
            x.bezierCurveTo(266,648,83,610,136,464);
            x.bezierCurveTo(173,334,62,217,113,122);
            x.clip();x.fillStyle='#39231e98';x.fillRect(0,0,w,h);
            x.lineCap='round';
            for(let v=72;v<603;v+=10)for(let u=84;u<293;u+=13){
              const a=u+5*Math.sin(v*.022+u*.003),b=v+3*Math.cos(u*.053);
              x.strokeStyle=r()<.16?'#c7865982':a>177&&b<325?'#5d170f':'#271a17';
              x.lineWidth=3+r()*3;
              x.beginPath();x.moveTo(a-4,b);x.lineTo(a,b+7);x.lineTo(a+4,b);x.stroke();
            }
          });
          // Crop the same tile and its stain together for inspection.
          // The worn joints still pass under the print at the same points.
          if(!p){
            const crop=tex('tile-centre',416,416,(x,w,h)=>{
              const k=768;
              x.translate(w/2,h/2);x.drawImage(base,-k/2,-k/2,k,k);
              x.rotate(.21);x.drawImage(t.image,-.1475*k,-.26*k,.295*k,.52*k);
            });
            g.add(traceDecal(.998,.998,crop,0,.027,0));
          }else g.add(traceDecal(.295,.52,t,0,.027,0,-.21));
        });
      }
      return g;
    },
  });

  R('sabots', {
    name: '자크 영감의 나막신', room: RM.vest, kind: 'hand', size: [0.27, 0.12, 0.3],
    desc: '6·7장 « des sabots ». 자크는 나막신을 현관에 벗어 두고 실내에선 양말로 다닌다. 호두나무를 깎아 검게 그을린 나막신 한 켤레, 발등 가죽끈.',
    build: () => {
      const one = (x, ry) => {
        const s = grp();
        s.add(ell(0.055, 0.05, 0.13, C.walnut, 0, 0.05, 0));
        s.add(ell(0.045, 0.035, 0.05, C.walnut, 0, 0.06, 0.1));
        s.add(ell(0.04, 0.012, 0.075, 0x1a1410, 0, 0.097, -0.035, { ink: false }));
        s.add(bx(0.1, 0.012, 0.03, C.leatherDk, 0, 0.096, 0.035));
        s.add(bx(0.06, 0.02, 0.05, C.oakDk, 0, 0.01, -0.09));
        s.position.x = x; s.rotation.y = ry; return s;
      };
      return grp(one(-0.07, 0.05), one(0.075, -0.12));
    },
  });

  R('lavatory-door', {
    name: '세면실 유리문', room: RM.vest, kind: 'wall', size: [0.87, 2.16, 0.1],
    desc: '11장 « recevait du jour par sa porte vitrée ». 현관 안쪽 뒤편 세면실의 위쪽 유리 6칸, 아래 판자 문. 열면 안이 환히 보인다. 상태: o.open.',
    build: (o = {}) => {
      const g = grp(), dw = 0.75, dh = 2.1;
      [-1, 1].forEach((s) => g.add(bx(0.06, dh + 0.06, 0.03, C.whitewash, s * (dw / 2 + 0.03), (dh + 0.06) / 2, 0.015)));
      g.add(bx(dw + 0.12, 0.06, 0.03, C.whitewash, 0, dh + 0.03, 0.015));
      const L = grp(); L.position.set(-dw / 2, 0, 0.03);
      const cx = dw / 2;
      L.add(bx(dw, 0.8, 0.04, C.pine, cx, 0.4, 0));
      L.add(bx(dw * 0.7, 0.55, 0.01, C.pineDk, cx, 0.42, 0.022));
      L.add(bx(dw, 0.08, 0.04, C.pine, cx, dh - 0.04, 0));
      [0.04, dw - 0.04].forEach((xx) => L.add(bx(0.08, dh - 0.8, 0.04, C.pine, xx, 0.8 + (dh - 0.8) / 2, 0)));
      L.add(bx(0.025, dh - 0.88, 0.03, C.pine, cx, 0.8 + (dh - 0.88) / 2, 0));
      [1, 2].forEach((k) => L.add(bx(dw - 0.16, 0.025, 0.03, C.pine, cx, 0.8 + k * (dh - 0.88) / 3, 0)));
      L.add(new THREE.Mesh(new THREE.BoxGeometry(dw - 0.16, dh - 0.88, 0.004), glass(0.25)).translateX(cx).translateY(0.8 + (dh - 0.88) / 2));
      L.add(bl(0.025, C.faience, dw - 0.08, 1.0, 0.045));
      if (o.open) L.rotation.y = -1.3;
      g.add(L);
      return g;
    },
  });

  R('lavatory-dust', {
    name: '세면실 먼지 바닥(장화·꾸러미 자국)', room: RM.vest, kind: 'floor', size: [1.2, 0.03, 1.0],
    desc: '11장: 한동안 닦지 않은 돌바닥 먼지 위에 나란히 놓인 장화 두 짝 자국(걸어온 자국 없음), 숯가루, « l’empreinte fraîche d’un lourd paquet rectangulaire » 와 끈 자국. 문지방 앞 피 한 방울(6장). 절도 동기의 물증.',
    build: () => {
      const t = tex('lavdust',960,800,(x)=>{
        const r=rng(4);
        x.scale(2,2); x.fillStyle='#b7aa96'; x.fillRect(0,0,480,400);
        x.strokeStyle='#584c3880'; x.lineWidth=3;
        for(const [u,v,a,b] of [[0,212,480,212],[240,0,240,212],[124,212,124,400],[360,212,360,400]]){
          x.beginPath();x.moveTo(u,v);x.lineTo(a,b);x.stroke();
        }
        for(let i=0;i<8700;i++)fleck(x,r()*480,r()*400,.45+r()*1.75,.35+r(),r()*PI,i%3?'#f7e9d942':'#563e3260');
        // Dust has been pressed into the stone. An alpha hole in an opaque
        // box used to turn both contact patches black in the close-up.
        x.fillStyle='#867767'; x.fillRect(249,167,201,144);
        x.lineWidth=4; x.strokeStyle='#d4c7af'; x.strokeRect(248,166,203,146);
        x.strokeStyle='#534339'; x.lineWidth=2; x.strokeRect(249,167,201,144);
        x.fillStyle='#c0ad8e'; x.fillRect(249,232,201,6); x.fillRect(346,167,6,144);
        x.fillStyle='#473c32'; x.fillRect(249,233,201,2); x.fillRect(347,167,2,144);
        for(let i=0;i<520;i++)fleck(x,249+r()*201,167+r()*144,r()*2,.35+r(),r()*PI,'#3b30261e');
        for(const [dx,z,ang] of [[79,145,.05],[170,143,-.03]]){
          impression(x,r,{kind:'boot',L:176,W:70,dx,z,ang,right:dx>100},'soot');
          for(let i=0;i<132;i++)fleck(x,dx+(r()-.5)*89,z+(r()-.5)*186,r()*2,r()*1.3,r()*PI,'#1815119c');
        }
        // The larger drop stops against the heel. The second has a full
        // perimeter inside the dust-free patch. Preserve the gap.
        x.save();x.beginPath();x.rect(142,230,61,42);x.clip();
        fleck(x,173,229,21,17,.04,'#69150b');fleck(x,172,228,19,14,.04,'#ab291b');
        fleck(x,168,234,8,1.7,.03,'#d55c37');x.restore();
        fleck(x,167,121,11,11,0,'#69150b');
        fleck(x,167,121,9,9,0,'#ad2615');fleck(x,164,118,4.7,3.5,-.48,'#d85934');
      });
      return grp(topBox(1.2, 0.025, 1.0, C.stoneDk, t, 0, 0.0125, 0));
    },
  });

  R('wall-fountain', {
    name: '세면실 벽 급수기(구리 물통과 대야)', room: RM.vest, kind: 'wall', size: [0.4, 0.8, 0.36],
    desc: '고증 추정: 19세기 프랑스 집 세면실에 흔한 벽걸이 구리 물통(fontaine murale)과 대야. 나무 등판, 놋쇠 꼭지.',
    build: () => {
      const g = grp(bx(0.4, 0.8, 0.025, C.oak, 0, 1.3, 0.0125));
      g.add(lathe([[0, 0], [0.09, 0.01], [0.12, 0.06], [0.12, 0.2], [0.1, 0.25], [0.08, 0.26], [0, 0.27]], C.copper, 0, 1.36, 0.14, { seg: 18 }));
      g.add(cy(0.07, 0.08, 0.03, C.copper, 0, 1.64, 0.14));
      g.add(bl(0.015, C.brass, 0, 1.67, 0.14));
      g.add(cy(0.008, 0.008, 0.08, C.brass, 0, 1.36, 0.25, { rx: H }));
      g.add(bx(0.015, 0.03, 0.015, C.brass, 0, 1.39, 0.28));
      g.add(lathe([[0, 0], [0.08, 0.005], [0.15, 0.05], [0.17, 0.085], [0.165, 0.09]], C.copper, 0, 0.92, 0.18, { seg: 20 }));
      g.add(bx(0.3, 0.025, 0.12, C.oak, 0, 0.91, 0.06));
      return g;
    },
  });

  R('attic-stair', {
    name: '다락으로 오르는 가파른 나무 계단', room: RM.vest, kind: 'floor', size: [1.27, 3.6, 1.73],
    desc: '평면도 5번 « escalier montant au grenier »(계단 띠 깊이 약 1.6 m). 고증 추정: 좁은 자리에 맞춘 가파른 방앗간식 계단(escalier de meunier), 디딤판 13개, 한쪽 손잡이. 앞(+z)이 첫 단, 뒤로 올라간다.',
    build: () => {
      const g = grp(), rise = 3.45, run = 1.55, L = Math.hypot(rise, run), tilt = Math.atan2(run, rise);
      [-0.6, 0.6].forEach((x) => g.add(bx(0.05, L, 0.2, C.pine, x, rise / 2 + 0.045, 0, { rx: -tilt })));
      for (let i = 1; i <= 13; i++) { const y = i * rise / 14, z = run / 2 - i * run / 14; g.add(bx(1.15, 0.035, 0.17, C.pineDk, 0, y, z)); }
      g.add(bx(0.045, L * 0.8, 0.05, C.oak, 0.62, rise / 2 + 0.45, 0.05, { rx: -tilt }));
      g.add(bx(0.04, 0.9, 0.04, C.oak, 0.62, 0.45, run / 2 - 0.06));
      return g;
    },
  });

  // =====================================================================
  // 3. 실험실
  // =====================================================================
  function brickTex(k, soot) {
    return tex('brick-' + k, 512, 256, (x, w, h) => {
      x.fillStyle = '#5a4a3e'; x.fillRect(0, 0, w, h);
      const r = rng(13), bw = 64, bh = 22;
      for (let row = 0; row * bh < h; row++) for (let col = -1; col * bw < w; col++) {
        const off = row % 2 ? bw / 2 : 0, v = r();
        x.fillStyle = v < 0.3 ? '#8c4a35' : v < 0.7 ? '#97553c' : '#7a3f2e';
        x.fillRect(col * bw + off + 2, row * bh + 2, bw - 4, bh - 4);
      }
      if (soot) { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(20,18,16,.75)'); g.addColorStop(1, 'rgba(20,18,16,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    });
  }
  const glowDisk = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.01, 18), basic(c)); m.position.set(x, y, z); return m; };

  R('lab-chimney', {
    name: '실험실 큰 굴뚝과 화로·가마', room: RM.lab, kind: 'wall', size: [4.04, 3.2, 1.16],
    desc: '6장 « Tout un côté du laboratoire était occupé par une vaste cheminée », « des creusets, par des fours propres à toutes expériences de chimie ». 벽돌 화덕(가마 둘, 도가니 바람 화로, 모래 중탕), 위로 좁아지는 회칠 후드와 연도. 자크가 헌 신문지로 숯불을 피운 곳. 상태: o.lit 이면 가마와 화로에 불.',
    build: (o = {}) => {
      const g = grp();
      g.add(frontBox(4.0, 0.85, 1.1, C.brick, brickTex('hearth', false), 0, 0.425, 0.55));
      g.add(bx(4.04, 0.03, 1.13, C.iron, 0, 0.865, 0.565));
      [-1.3, -0.4].forEach((xx, i) => {
        g.add(bx(0.46, 0.36, 0.02, C.soot, xx, 0.45, 1.105, { ink: false }));
        const d = bx(0.42, 0.32, 0.025, C.iron, xx, 0.45, 1.12);
        if (o.lit && i === 0) { g.add(glowBox(0xff7a2a, 0.36, 0.26, 0.01, xx, 0.45, 1.112)); d.position.set(xx + 0.27, 0.45, 1.25); d.rotation.y = -1.2; }
        g.add(d);
        g.add(bx(0.06, 0.03, 0.03, C.brass, d.position.x + (o.lit && i === 0 ? 0.0 : 0.15), 0.45, d.position.z + 0.02));
      });
      g.add(cy(0.26, 0.29, 0.45, C.brick, 1.2, 1.105, 0.55, { seg: 16 }));
      g.add(torus(0.24, 0.025, C.iron, 1.2, 1.33, 0.55, { rx: H }));
      g.add(o.lit ? glowDisk(0.2, 0xff8a3a, 1.2, 1.33, 0.55) : cy(0.2, 0.2, 0.01, C.soot, 1.2, 1.33, 0.55, { ink: false }));
      g.add(bx(0.6, 0.06, 0.45, C.iron, 0.2, 0.91, 0.5));
      g.add(bx(0.54, 0.02, 0.39, 0xc2ad84, 0.2, 0.935, 0.5, { ink: false }));
      const r = rng(27);
      for (let i = 0; i < 9; i++) g.add(bx(0.05, 0.035, 0.04, i % 3 ? C.soot : 0x111111, -1.7 + r() * 0.5, 0.9, 0.3 + r() * 0.5, { ry: r() * 3, t: 0.002 }));
      if (o.lit) g.add(glowBox(0xff6a20, 0.4, 0.015, 0.3, -1.45, 0.89, 0.55));
      g.add(ell(0.13, 0.03, 0.2, C.leather, 1.75, 0.91, 0.55));
      g.add(cy(0.008, 0.015, 0.12, C.brass, 1.75, 0.91, 0.8, { rx: H }));
      [-0.03, 0.03].forEach((dx) => g.add(bx(0.015, 0.75, 0.012, C.iron, 1.85 + dx, 0.4, 1.14, { rz: 0.06 + dx })));
      g.add(bx(4.0, 0.12, 1.08, C.whitewash, 0, 1.84, 0.54));
      g.add(extrude(shape([[-2, 0], [2, 0], [0.6, 0.8], [-0.6, 0.8]]), 1.05, C.whitewash, 0, 1.9, 0.525));
      g.add(card(1.8, 0.8, tex('soot', 256, 128, (x, w, h) => { x.clearRect(0, 0, w, h); const gr = x.createRadialGradient(w / 2, h, 10, w / 2, h, w * 0.6); gr.addColorStop(0, 'rgba(25,22,20,.7)'); gr.addColorStop(1, 'rgba(25,22,20,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }), 0, 2.15, 1.056, { alpha: true }));
      g.add(bx(1.2, 0.5, 0.7, C.whitewash, 0, 2.95, 0.35));
      g.add(bx(1.0, 0.012, 0.55, C.soot, 0, 1.775, 0.5, { ink: false }));
      return g;
    },
  });

  R('flue-plate', {
    name: '굴뚝 출구의 철판과 연통 3개', room: RM.lab, kind: 'floor', size: [1.0, 0.36, 0.6],
    desc: '6장 « des plaques de fer scellées dans la brique … trois tuyaux d’une quinzaine de centimètres de diamètre ». 굴뚝 꼭대기를 막은 철판과 지름 15 cm 연통 3개 — 사람은 지나갈 수 없다. 루르타비유가 올라가 확인하는 굴뚝 끝(지붕 높이)에 둔다.',
    build: () => {
      const g = grp(), bt = brickTex('flue', true);
      g.add(frontBox(1.0, 0.12, 0.06, C.brick, bt, 0, 0.06, 0.27)); g.add(frontBox(1.0, 0.12, 0.06, C.brick, bt, 0, 0.06, -0.27));
      g.add(bx(0.06, 0.12, 0.48, C.brick, -0.47, 0.06, 0)); g.add(bx(0.06, 0.12, 0.48, C.brick, 0.47, 0.06, 0));
      g.add(bx(0.88, 0.015, 0.48, C.iron, 0, 0.1, 0));
      [-0.27, 0, 0.27].forEach((x) => { g.add(cy(0.075, 0.075, 0.3, C.ironLt, x, 0.21, 0, { seg: 16 })); g.add(cy(0.065, 0.065, 0.004, C.soot, x, 0.362, 0, { ink: false })); });
      for (let i = 0; i < 10; i++) g.add(bl(0.005, C.iron, -0.4 + i * 0.09, 0.109, 0.21, { ink: false }));
      return g;
    },
  });

  R('crucible', {
    name: '도가니(헤센 도가니)', room: RM.lab, kind: 'hand', size: [0.09, 0.095, 0.08],
    desc: '6장: 화로의 도가니 속에서 반쯤 탄 종이가 나온다. 고증 추정: 19세기 화학실의 삼각 주둥이 헤센 도가니(creuset de Hesse), 내화 점토, 그을음. 상태: o.empty 면 종이 없이 재만.',
    build: (o = {}) => {
      const g = grp(cy(0.05, 0.033, 0.09, C.clay, 0, 0.045, 0, { seg: 3 }));
      g.add(cy(0.043, 0.043, 0.003, C.soot, 0, 0.0905, 0, { seg: 3, ink: false }));
      g.add(cy(0.035, 0.03, 0.03, 0x4a3a2a, 0, 0.02, 0, { seg: 3, ink: false }));
      if (!o.empty) {
        g.add(bx(0.04, 0.002, 0.03, 0xd8c8a2, 0.004, 0.094, 0.004, { rz: 0.3, rx: 0.2, t: 0.0008 }));
        g.add(bx(0.025, 0.002, 0.02, 0x1b1612, -0.01, 0.093, -0.006, { rz: -0.4, t: 0.0008 }));
      }
      return g;
    },
  });

  R('burnt-letter', {
    name: '반쯤 탄 편지 조각', room: RM.lab, kind: 'hand', size: [0.13, 0.01, 0.09],
    desc: '6·13장: 도가니에서 나온 종이. 남은 글 « …presbytère n’a rien perdu de son charme, ni le jardin de son éclat. », 아래쪽에 불길이 남긴 날짜 « 23 octobre. ». 장 루셀(=라르상)의 협박 편지 조각. 윗부분은 타서 검게 말렸다.',
    build: () => {
      const r = rng(19), top = [];
      for (let xx = 0; xx <= 512; xx += 24) top.push([xx, 40 + r() * 90]);
      const t = tex('burnt', 1024, 680, (x) => {
        const w=512,h=340; x.scale(2,2);
        x.clearRect(0, 0, w, h);
        const path = () => { x.beginPath(); x.moveTo(0, h); top.forEach(([a, b]) => x.lineTo(a, b)); x.lineTo(w, h); x.closePath(); };
        x.save(); path(); x.clip();
        paperBg(x, w, h, '#e6dcc0', 0.35);
        const gr = x.createLinearGradient(0, 30, 0, 210); gr.addColorStop(0, 'rgba(30,18,8,.95)'); gr.addColorStop(0.35, 'rgba(110,70,30,.55)'); gr.addColorStop(1, 'rgba(110,70,30,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.fillStyle = '#302116'; x.font = 'italic 32px Georgia, serif';
        x.fillText('… presbytère n’a rien perdu', 22, 171);
        x.fillText('de son charme, ni le jardin', 30, 211);
        x.fillText('de son éclat.', 42, 251);
        x.font = 'italic bold 34px Georgia, serif'; x.fillText('23 octobre.', 276, 306);
        x.restore();
        x.strokeStyle = 'rgba(15,10,6,.95)'; x.lineWidth = 7; x.beginPath(); top.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
      });
      const g = grp(decal(0.13, 0.086, t, 0, 0.003, 0));
      g.add(bx(0.02, 0.003, 0.012, 0x1b1612, 0.03, 0.006, -0.035, { rz: 0.4, t: 0.0008 }));
      return g;
    },
  });

  function labelTex(text, col = '#efe8d4') {
    return tex('label-' + text, 160, 80, (x, w, h) => {
      x.fillStyle = col; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2a1a'; x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10);
      x.fillStyle = '#1d1a16'; x.textAlign = 'center'; x.font = 'bold 15px Georgia, serif';
      const words = text.split(' '); words.forEach((wd, i) => x.fillText(wd, w / 2, h / 2 + 6 + (i - (words.length - 1) / 2) * 18));
    });
  }
  function bottle(g, x, y, z, c, label, hgt = 0.13) {
    g.add(cy(0.03, 0.03, hgt, c, x, y + hgt / 2, z, { seg: 14 }));
    g.add(cy(0.012, 0.022, 0.03, c, x, y + hgt + 0.015, z, { seg: 12 }));
    g.add(cy(0.014, 0.012, 0.025, C.glassDk, x, y + hgt + 0.04, z, { seg: 10 }));
    if (label) g.add(card(0.045, 0.03, labelTex(label), x, y + hgt * 0.5, z + 0.031));
  }
  R('lab-bench', {
    name: '실험대', room: RM.lab, kind: 'floor', size: [2.0, 1.35, 0.85],
    desc: '6장: 탁자 위 약병·서류·보고서. 고증 추정: 떡갈나무 실험대(paillasse), 서랍 둘과 아래 선반. 시험관대, 둥근 플라스크, 라벨 붙은 약병(프랑스어), 알코올 램프, 증류 레토르트를 건 받침대, 서류 더미. 상태: o.bare 면 빈 탁자.',
    build: (o = {}) => {
      const g = grp(), W = 2.0, D = 0.85, top = 0.9;
      g.add(bx(W, 0.05, D, C.oak, 0, top - 0.025, 0));
      g.add(bx(W - 0.1, 0.12, D - 0.1, C.oakDk, 0, top - 0.11, 0));
      legs4(g, W, D, top - 0.05, 0.08, C.oakDk, 0.04);
      g.add(bx(W - 0.14, 0.03, D - 0.14, C.oak, 0, 0.2, 0));
      [-0.5, 0.5].forEach((xx) => { g.add(bx(0.5, 0.09, 0.015, C.oak, xx, top - 0.11, D / 2 - 0.045)); g.add(bl(0.015, C.brass, xx, top - 0.11, D / 2 - 0.03)); });
      if (!o.bare) {
        g.add(bx(0.26, 0.05, 0.08, C.pine, -0.75, top + 0.025, -0.22)); g.add(bx(0.26, 0.012, 0.08, C.pine, -0.75, top + 0.09, -0.22));
        for (let i = 0; i < 6; i++) g.add(cy(0.008, 0.008, 0.14, null, -0.85 + i * 0.04, top + 0.075, -0.22, { mat: glass(0.45), ink: false }));
        [[-0.45, -0.15, 0x9ab38a], [-0.3, 0.1, 0xc9b36a]].forEach(([x0, z0, lc]) => {
          g.add(lathe([[0, 0], [0.05, 0.005], [0.065, 0.04], [0.05, 0.08], [0.014, 0.1], [0.014, 0.17], [0.017, 0.175]], null, x0, top, z0, { mat: glass(0.35), ink: false }));
          g.add(lathe([[0, 0.003], [0.048, 0.008], [0.058, 0.035], [0.0, 0.036]], lc, x0, top, z0, { ink: false }));
        });
        bottle(g, 0.0, top, -0.25, C.glassBrown, 'ACIDE SULFURIQUE');
        bottle(g, 0.09, top, -0.25, C.glassGreen, 'ALCOOL');
        bottle(g, 0.18, top, -0.25, C.glassBrown, 'NITRATE D’ARGENT', 0.1);
        bottle(g, 0.27, top, -0.25, 0x8fa4a0, 'MERCURE', 0.09);
        const rep = tex('report', 256, 320, (x, w, h) => { paperBg(x, w, h, '#ece4cf', 0.15); x.fillStyle = '#1d1a16'; x.fillRect(30, 30, w - 60, 4); scrawl(x, 26, 70, w - 52, 12, 20, '#2a241e', 4); });
        g.add(bx(0.3, 0.02, 0.22, C.paper, 0.45, top + 0.01, 0.12, { ry: 0.1 }));
        g.add(card(0.21, 0.27, rep, 0.47, top + 0.022, 0.12, { rx: -H, rz: -0.25 }));
        g.add(lathe([[0, 0], [0.035, 0.002], [0.04, 0.03], [0.02, 0.055], [0.006, 0.06], [0.006, 0.075]], null, 0.75, top, 0.15, { mat: glass(0.4), ink: false }));
        g.add(bx(0.18, 0.015, 0.12, C.iron, 0.75, top + 0.0075, -0.2));
        g.add(cy(0.006, 0.006, 0.45, C.iron, 0.69, top + 0.225, -0.2, { seg: 8 }));
        g.add(torus(0.045, 0.004, C.iron, 0.75, top + 0.25, -0.2, { rx: H }));
        g.add(bx(0.06, 0.006, 0.006, C.iron, 0.72, top + 0.25, -0.2));
        g.add(ell(0.05, 0.045, 0.05, null, 0.75, top + 0.29, -0.2, { mat: glass(0.4), ink: false }));
        g.add(cy(0.01, 0.014, 0.2, null, 0.84, top + 0.3, -0.2, { mat: glass(0.4), ink: false, rz: 1.2 }));
      }
      return g;
    },
  });

  R('alembic', {
    name: '구리 증류기(알람빅)', room: RM.lab, kind: 'floor', size: [0.85, 0.55, 0.32],
    desc: '6장 « fours propres à toutes expériences de chimie » 의 실험실 설비. 고증 추정: 탁상용 구리 알람빅 — 쇠 화로 위 증류솥, 투구형 덮개, 백조목 관, 냉각 나선통, 받는 플라스크. 상태: o.lit 이면 화로에 불.',
    build: (o = {}) => {
      const g = grp();
      g.add(cy(0.13, 0.14, 0.2, C.iron, -0.2, 0.1, 0, { seg: 16 }));
      g.add(bx(0.08, 0.06, 0.01, o.lit ? 0x000000 : C.soot, -0.2, 0.08, 0.137, { ink: false }));
      if (o.lit) g.add(glowBox(0xff7a2a, 0.07, 0.05, 0.01, -0.2, 0.08, 0.14));
      g.add(lathe([[0, 0], [0.09, 0.005], [0.125, 0.05], [0.13, 0.12], [0.1, 0.17], [0.05, 0.185]], C.copper, -0.2, 0.2, 0));
      g.add(lathe([[0.06, 0], [0.1, 0.04], [0.09, 0.09], [0.04, 0.12], [0, 0.125]], C.copper, -0.2, 0.37, 0));
      g.add(tube([[-0.16, 0.48, 0], [-0.05, 0.52, 0], [0.12, 0.47, 0], [0.24, 0.36, 0]], 0.012, C.copper, { seg: 24 }));
      g.add(cy(0.11, 0.11, 0.3, C.copper, 0.28, 0.15, 0, { seg: 18 }));
      g.add(torus(0.11, 0.008, C.brassDk, 0.28, 0.25, 0, { rx: H }));
      g.add(cy(0.1, 0.1, 0.005, C.water, 0.28, 0.297, 0, { ink: false }));
      g.add(cy(0.006, 0.006, 0.08, C.copper, 0.39, 0.06, 0, { rz: H }));
      g.add(lathe([[0, 0], [0.04, 0.004], [0.05, 0.04], [0.035, 0.07], [0.01, 0.085], [0.01, 0.11]], null, 0.44, 0, 0, { mat: glass(0.35), ink: false }));
      return g;
    },
  });

  R('electric-machine', {
    name: '전기 기계(윔즈허스트 정전기 발생기와 전지)', room: RM.lab, kind: 'floor', size: [0.8, 0.52, 0.26],
    desc: '6장 « une machine électrique… des piles… » — 태양광에 의한 물질 해리를 시연하는 장치. 고증 추정: 1880년대 윔즈허스트 원판 기계(유리 원판 둘, 놋쇠 집전빗, 라이덴 병, 방전구)와 분젠 전지 3개. 상태: o.spark 면 방전구 사이에 불꽃.',
    build: (o = {}) => {
      const g = grp();
      g.add(bx(0.45, 0.04, 0.26, C.mahog, 0, 0.02, 0));
      [-0.075, 0.075].forEach((z) => g.add(bx(0.035, 0.31, 0.025, C.mahog, 0, 0.195, z)));
      g.add(cy(0.006, 0.006, 0.18, C.steel, 0, 0.32, 0, { rx: H }));
      const dt = tex('wims', 256, 256, (x, w, h) => { x.fillStyle = '#7f948e'; x.fillRect(0, 0, w, h); x.fillStyle = '#cfcfc8'; for (let i = 0; i < 16; i++) { x.save(); x.translate(w / 2, h / 2); x.rotate(i * PI / 8); x.fillRect(w * 0.24, -6, w * 0.23, 12); x.restore(); } x.fillStyle = '#2a2a2a'; x.beginPath(); x.arc(w / 2, h / 2, 14, 0, 7); x.fill(); });
      const dm = T.mat(0xffffff, { map: dt, transparent: true, opacity: 0.85 });
      [-0.015, 0.015].forEach((z) => g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.006, 32), null, 0, 0.32, z, { mat: [glass(0.4), dm, dm], rx: H, t: 0.002 })));
      [-0.035, 0.035].forEach((z, i) => g.add(bx(0.34, 0.006, 0.006, C.brass, 0, 0.32, z, { rz: i ? 0.78 : -0.78 })));
      [-1, 1].forEach((s) => {
        g.add(cy(0.012, 0.012, 0.26, null, s * 0.21, 0.17, 0, { mat: glass(0.5, 0x6a5a3a), t: 0.002 }));
        g.add(bl(0.02, C.brass, s * 0.21, 0.32, 0));
        g.add(torus(0.03, 0.004, C.brass, s * 0.185, 0.32, 0, { arc: PI, rz: s > 0 ? -H : H, ry: H }));
        g.add(tube([[s * 0.21, 0.34, 0], [s * 0.17, 0.44, 0], [s * 0.04, 0.5, 0]], 0.004, C.brass));
        g.add(bl(0.015, C.brass, s * 0.03, 0.5, 0));
        g.add(cy(0.03, 0.03, 0.13, null, s * 0.15, 0.105, 0.095, { mat: glass(0.45), t: 0.002 }));
        g.add(cy(0.031, 0.031, 0.07, C.silver, s * 0.15, 0.075, 0.095));
        g.add(cy(0.003, 0.003, 0.08, C.brass, s * 0.15, 0.2, 0.095)); g.add(bl(0.01, C.brass, s * 0.15, 0.245, 0.095));
      });
      g.add(cy(0.035, 0.035, 0.012, C.mahog, 0.0, 0.08, -0.105, { rx: H })); g.add(bx(0.01, 0.06, 0.01, C.iron, 0.0, 0.1, -0.115)); g.add(cy(0.008, 0.008, 0.03, C.oakDk, 0.0, 0.13, -0.125, { rx: H }));
      [0.33, 0.43, 0.53].forEach((x, i) => {
        g.add(cy(0.035, 0.035, 0.14, C.stoneware, x, 0.07, 0, { seg: 16 }));
        g.add(cy(0.03, 0.03, 0.02, C.zinc, x, 0.15, 0, { seg: 14 }));
        g.add(bx(0.015, 0.05, 0.015, C.soot, x, 0.17, 0));
        if (i < 2) g.add(tube([[x + 0.005, 0.195, 0], [x + 0.05, 0.22, 0], [x + 0.095, 0.16, 0]], 0.0025, C.copper, { seg: 10 }));
      });
      g.add(tube([[0.325, 0.195, 0], [0.27, 0.23, 0.05], [0.21, 0.36, 0.0]], 0.0025, C.copper, { seg: 12 }));
      if (o.spark) { g.add(glowBall(0.007, 0xe8f0ff, 0, 0.5, 0)); g.add(glowBall(0.02, 0x9ab8ff, 0, 0.5, 0, 0.35)); }
      return g;
    },
  });

  R('glass-cabinet', {
    name: '유리문 장(현미경·사진기·결정)', room: RM.lab, kind: 'floor', size: [1.16, 2.1, 0.5],
    desc: '6장 « des armoires-vitrines, laissant apercevoir des microscopes », 특수 사진기, 많은 결정. 호두나무 유리문 장. 상태: o.open 이면 유리문 두 짝이 열린다.',
    build: (o = {}) => {
      const g = grp(), W = 1.1, Hh = 2.1, D = 0.45;
      [-1, 1].forEach((s) => g.add(bx(0.04, Hh - 0.18, D, C.walnut, s * (W / 2 - 0.02), 0.1 + (Hh - 0.18) / 2, 0)));
      g.add(bx(W + 0.06, 0.08, D + 0.05, C.walnut, 0, Hh - 0.04, 0));
      g.add(bx(W + 0.02, 0.1, D + 0.02, C.walnut, 0, 0.05, 0));
      g.add(bx(W - 0.08, Hh - 0.18, 0.02, C.oakDk, 0, 0.1 + (Hh - 0.18) / 2, -D / 2 + 0.01));
      [0.55, 0.95, 1.35, 1.72].forEach((y) => g.add(bx(W - 0.08, 0.02, D - 0.06, C.walnut, 0, y, -0.02)));
      // 현미경(놋쇠)
      const mx0 = -0.25, my = 1.36;
      g.add(bx(0.08, 0.015, 0.07, C.iron, mx0, my + 0.0075, 0)); g.add(bx(0.02, 0.08, 0.02, C.brass, mx0, my + 0.055, -0.02));
      g.add(bx(0.06, 0.006, 0.06, C.iron, mx0, my + 0.1, 0.01)); g.add(bx(0.018, 0.12, 0.018, C.brass, mx0, my + 0.16, -0.025, { rx: 0.15 }));
      g.add(cy(0.016, 0.016, 0.14, C.brass, mx0, my + 0.19, 0.01, { rx: 0.12 })); g.add(cy(0.012, 0.012, 0.03, C.brassDk, mx0, my + 0.275, 0.0));
      // 사진기
      g.add(bx(0.16, 0.14, 0.14, C.mahog, 0.2, 0.96 + 0.07, -0.05)); g.add(bx(0.13, 0.12, 0.08, 0x1f1d1b, 0.2, 0.96 + 0.07, 0.06)); g.add(bx(0.14, 0.13, 0.015, C.mahog, 0.2, 0.96 + 0.07, 0.105));
      g.add(cy(0.03, 0.03, 0.05, C.brass, 0.2, 0.96 + 0.07, 0.13, { rx: H }));
      // 결정
      const cols = [0xd9dcd4, 0xc9b44a, 0x6f8fa6, 0xb7a6c4, 0xd4c9b0];
      for (let i = 0; i < 5; i++) g.add(mesh(new THREE.OctahedronGeometry(0.03 + (i % 2) * 0.012), cols[i], -0.4 + i * 0.18, 0.56 + 0.035 + (i % 2) * 0.012, 0.0, { edges: true, ry: i }));
      for (let i = 0; i < 3; i++) g.add(cy(0.012, 0.012, 0.08, 0xe6e8e2, 0.1 + i * 0.05, 0.6, -0.1, { seg: 6, rz: 0.2 * (i - 1) }));
      for (let i = 0; i < 4; i++) { g.add(lathe([[0, 0], [0.035, 0.002], [0.035, 0.1], [0.02, 0.115], [0.02, 0.13]], null, -0.35 + i * 0.22, 1.73, 0, { mat: glass(0.4), ink: false })); g.add(cy(0.022, 0.018, 0.02, C.glassDk, -0.35 + i * 0.22, 1.87, 0)); }
      [-1, 1].forEach((s) => {
        const L = grp(), lw = (W - 0.08) / 2; L.position.set(s * (W / 2 - 0.04), 0, D / 2);
        const cx = -s * lw / 2, y0 = 0.1, lh = Hh - 0.2;
        L.add(bx(lw, 0.05, 0.03, C.walnut, cx, y0 + 0.025, 0)); L.add(bx(lw, 0.05, 0.03, C.walnut, cx, y0 + lh - 0.025, 0));
        L.add(bx(0.05, lh, 0.03, C.walnut, -s * 0.025, y0 + lh / 2, 0)); L.add(bx(0.05, lh, 0.03, C.walnut, -s * (lw - 0.025), y0 + lh / 2, 0));
        L.add(new THREE.Mesh(new THREE.BoxGeometry(lw - 0.1, lh - 0.1, 0.004), glass(0.2)).translateX(cx).translateY(y0 + lh / 2));
        if (s > 0) L.add(bx(0.02, 0.04, 0.008, C.brass, -lw + 0.035, 1.05, 0.018));
        if (o.open) L.rotation.y = s * 1.6;
        g.add(L);
      });
      return g;
    },
  });

  R('iron-cabinet', {
    name: '내화 철제 캐비닛(책장 모양 금고)', room: RM.lab, kind: 'floor', size: [1.26, 2.06, 0.53],
    desc: '11장: 특별 주문한 « sorte de meuble-bibliothèque » 철제 금고, « porte de fer », 아주 작은 열쇠 구멍. 20년 연구 서류가 들어 있다가 도둑맞는다. 상태: o.key 면 놋쇠 머리 열쇠가 꽂힘(루르타비유가 처음 본 모습), o.open 이면 문이 열림, o.empty 면 속이 텅 빔.',
    build: (o = {}) => {
      const g = grp(), W = 1.2, Hh = 2.0, D = 0.5, c = C.ironPaint;
      [-1, 1].forEach((s) => g.add(bx(0.03, Hh - 0.1, D, c, s * (W / 2 - 0.015), 0.1 + (Hh - 0.1) / 2, 0)));
      g.add(bx(W, 0.1, D, c, 0, 0.05, 0));
      g.add(bx(W + 0.06, 0.06, D + 0.03, c, 0, Hh + 0.03, 0));
      g.add(bx(W - 0.06, Hh - 0.1, 0.02, c, 0, 1.05, -D / 2 + 0.01));
      [0.6, 1.1, 1.6].forEach((y) => g.add(bx(W - 0.06, 0.02, D - 0.06, c, 0, y, -0.02)));
      if (!o.empty) {
        const r = rng(41);
        [0.12, 0.62, 1.12, 1.62].forEach((y, k) => { for (let i = 0; i < 4; i++) { const h = 0.12 + r() * 0.15; g.add(bx(0.22, h, 0.3, k % 2 ? C.paperOld : C.paper, -0.4 + i * 0.27, y + h / 2, -0.03)); g.add(bx(0.225, 0.008, 0.012, 0x8a7a5a, -0.4 + i * 0.27, y + h * 0.6, 0.12, { ink: false })); } });
        g.add(cy(0.035, 0.035, 0.5, C.paper, 0.0, 1.66, -0.05, { rz: H }));
      }
      for (let i = 0; i < 12; i++) [-1, 1].forEach((s) => g.add(bl(0.006, C.ironLt, s * (W / 2 - 0.015), 0.15 + i * 0.16, D / 2 + 0.003, { ink: false })));
      [-1, 1].forEach((s) => {
        const L = grp(), lw = (W - 0.06) / 2; L.position.set(s * (W / 2 - 0.03), 0, D / 2 - 0.015);
        const cx = -s * lw / 2;
        L.add(bx(lw, Hh - 0.14, 0.03, c, cx, 0.12 + (Hh - 0.14) / 2, 0));
        [0.6, 1.5].forEach((py) => { L.add(bx(lw - 0.12, 0.7, 0.012, 0x464c40, cx, py, 0.02)); L.add(bx(lw - 0.16, 0.66, 0.004, C.gilt, cx, py, 0.026, { ink: false })); L.add(bx(lw - 0.18, 0.64, 0.004, 0x464c40, cx, py, 0.028, { ink: false })); });
        L.add(cy(0.015, 0.015, 0.12, C.ironLt, -s * 0.0, 1.6, 0.0)); L.add(cy(0.015, 0.015, 0.12, C.ironLt, 0, 0.5, 0));
        if (s > 0) {
          L.add(bx(0.03, 0.05, 0.006, C.brass, -lw + 0.05, 1.1, 0.017));
          L.add(bx(0.004, 0.012, 0.004, 0x0a0a0a, -lw + 0.05, 1.1, 0.021, { ink: false }));
          if (o.key) { const k = makeKey(0.075, C.brass, C.steel, 'cabinet'); k.rotation.order = 'YXZ'; k.rotation.x = H; k.rotation.y = H; k.position.set(-lw + 0.05, 1.1, 0.03); L.add(k); }
        }
        if (o.open) L.rotation.y = s * 1.75;
        g.add(L);
      });
      return g;
    },
  });

  R('brass-key', {
    name: '놋쇠 머리 캐비닛 열쇠', room: RM.lab, kind: 'hand', size: [0.08, 0.01, 0.06],
    desc: '11장 « petite clef, à tête de cuivre, des plus compliquées ». 마틸드가 늘 지니던 하나뿐인 열쇠 → 10월 20일 백화점에서 손가방째 잃음 → 범인이 금고를 열고 꽂아 둔 채 떠남.',
    build: () => makeKey(0.075, C.brass, C.steel, 'cabinet'),
  });

  function leatherTex() { return tex('leathertop', 256, 128, (x, w, h) => { x.fillStyle = '#2f3b2b'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8963f'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = 'rgba(0,0,0,.15)'; const r = rng(2); for (let i = 0; i < 60; i++) x.fillRect(r() * w, r() * h, 6, 2); }); }
  R('professor-desk', {
    name: '스탕제르송 교수의 책상', room: RM.lab, kind: 'floor', size: [1.6, 0.92, 0.8],
    desc: '11장 « fait glisser mon bureau jusqu’ici »: 밤 11시경 노란 방 문 가까이로 옮겼고, 비명 뒤 벽 쪽으로 밀었다. 딸도 같은 책상에서 일했다. 고증 추정: 양쪽에 서랍이 있는 마호가니 평책상(bureau plat), 가죽 상판, 놋쇠 발굽. 잉크병·서류·책. 상태: o.bare 면 빈 상판.',
    build: (o = {}) => {
      const g = grp(), W = 1.6, D = 0.8, top = 0.76;
      g.add(bx(W, 0.035, D, C.mahog, 0, top + 0.0175, 0));
      g.add(topBox(W - 0.12, 0.003, D - 0.12, 0x2f3b2b, leatherTex(), 0, top + 0.036, 0, { ink: false }));
      g.add(bx(W - 0.04, 0.14, D - 0.04, C.mahog, 0, top - 0.07, 0));
      [-1, 1].forEach((sz) => [-0.5, 0, 0.5].forEach((xx) => { g.add(bx(0.44, 0.1, 0.012, C.mahogDk, xx, top - 0.07, sz * (D / 2 - 0.014))); g.add(bl(0.012, C.brass, xx, top - 0.07, sz * (D / 2 - 0.004))); }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { g.add(cy(0.032, 0.022, top - 0.14, C.mahog, a * (W / 2 - 0.06), 0.04 + (top - 0.18) / 2, b * (D / 2 - 0.06), { seg: 8 })); g.add(cy(0.024, 0.024, 0.04, C.brass, a * (W / 2 - 0.06), 0.02, b * (D / 2 - 0.06))); });
      if (!o.bare) {
        const y = top + 0.04;
        g.add(bx(0.24, 0.015, 0.14, C.brassDk, -0.45, y + 0.0075, -0.2));
        [-0.5, -0.4].forEach((xx) => { g.add(bx(0.06, 0.05, 0.06, null, xx, y + 0.04, -0.2, { mat: glass(0.5) })); g.add(bx(0.065, 0.012, 0.065, C.brass, xx, y + 0.07, -0.2)); });
        g.add(cy(0.004, 0.003, 0.17, C.oakDk, -0.45, y + 0.02, -0.11, { rz: H, ry: 0.3 }));
        g.add(bx(0.3, 0.03, 0.22, C.paper, 0.1, y + 0.015, 0.05, { ry: -0.08 }));
        g.add(bx(0.24, 0.05, 0.17, 0x4a3226, 0.55, y + 0.025, -0.15)); g.add(bx(0.22, 0.05, 0.16, 0x2f3a4a, 0.56, y + 0.075, -0.15, { ry: 0.15 }));
      }
      return g;
    },
  });

  R('lab-armchair', {
    name: '교수의 큰 안락의자(볼테르 의자)', room: RM.lab, kind: 'floor', size: [0.66, 1.16, 0.7],
    desc: '11장: 책상 앞의 큰 안락의자. 고증 추정: 19세기 프랑스 서재에 흔한 등받이 높은 볼테르 의자, 마호가니 틀과 짙은 초록 벨벳.',
    build: () => {
      const g = grp();
      g.add(bx(0.64, 0.08, 0.6, C.mahog, 0, 0.32, 0.02));
      g.add(bx(0.58, 0.12, 0.54, C.velvetGreen, 0, 0.42, 0.03));
      g.add(bx(0.58, 0.68, 0.1, C.velvetGreen, 0, 0.78, -0.27, { rx: -0.12 }));
      g.add(bx(0.62, 0.06, 0.08, C.mahog, 0, 1.12, -0.31, { rx: -0.12 }));
      [-1, 1].forEach((s) => {
        g.add(bx(0.06, 0.05, 0.5, C.mahog, s * 0.31, 0.66, 0.02));
        g.add(bx(0.06, 0.02, 0.28, C.velvetGreen, s * 0.31, 0.695, 0.0));
        g.add(bx(0.05, 0.22, 0.05, C.mahog, s * 0.31, 0.53, 0.24));
        g.add(turned(0.28, 0.03, C.mahog, s * 0.27, 0.27));
        g.add(bx(0.04, 0.3, 0.04, C.mahog, s * 0.27, 0.15, -0.25, { rx: 0.15 }));
      });
      return g;
    },
  });

  function clockDial() {
    return tex('cuckoo-dial', 256, 256, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      x.fillStyle = '#e8dfc4'; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 2, 0, 7); x.fill();
      x.strokeStyle = '#3a2a1a'; x.lineWidth = 4; x.stroke();
      x.fillStyle = '#1d1a16'; x.font = 'bold 26px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { const a = i * PI / 6; x.fillText(t, w / 2 + Math.sin(a) * 96, h / 2 - Math.cos(a) * 96); });
      for (let i = 0; i < 60; i++) { const a = i * PI / 30; x.fillRect(w / 2 + Math.sin(a) * 120 - 1, h / 2 - Math.cos(a) * 120 - 1, 2, 2); }
    });
  }
  R('cuckoo-clock', {
    name: '실험실 뻐꾸기시계', room: RM.lab, kind: 'wall', size: [0.34, 1.2, 0.18],
    desc: '1장 « les douze coups de minuit sonnés au coucou du laboratoire »: 자정과 0시 30분을 친다. 고증 추정: 1860~1900년 슈바르츠발트 ‘철도원 집’ 모양 뻐꾸기시계, 솔방울 추 둘. 게임의 시간 전환 장치. 상태: o.time = \'HH:MM\'(기본 \'00:30\'), o.cuckoo 면 뻐꾸기가 문 밖으로 나온다.',
    build: (o = {}) => {
      const g = grp(), cyc = 2.05, w = 0.28, h = 0.34, d = 0.14;
      g.add(bx(w, h, d, C.walnut, 0, cyc, d / 2));
      [-1, 1].forEach((s) => g.add(bx(0.2, 0.014, d + 0.02, C.oakDk, s * 0.08, cyc + h / 2 + 0.05, d / 2 + 0.01, { rz: -s * 0.55 })));
      g.add(bx(w - 0.04, 0.1, d - 0.02, C.walnut, 0, cyc + h / 2 + 0.03, d / 2));
      [-1, 0, 1].forEach((i) => g.add(ell(0.035, 0.05, 0.012, C.oakDk, i * 0.045, cyc + h / 2 + 0.14 - Math.abs(i) * 0.03, d / 2 + 0.03, { rz: i * 0.5 })));
      [-1, 1].forEach((s) => g.add(ell(0.03, 0.06, 0.01, C.oakDk, s * 0.12, cyc - 0.05, d + 0.006, { rz: s * 0.3 })));
      g.add(card(0.21, 0.21, clockDial(), 0, cyc - 0.04, d + 0.002, { alpha: true }));
      const [hh, mm] = String(o.time || '00:30').split(':').map(Number);
      const hand = (len, wid, ang, z) => { const p = grp(bx(wid, len, 0.002, 0x15120e, 0, len / 2 - 0.01, 0, { t: 0.0008 })); p.position.set(0, cyc - 0.04, d + z); p.rotation.z = -ang; return p; };
      g.add(hand(0.062, 0.008, ((hh % 12) + mm / 60) / 12 * 2 * PI, 0.006));
      g.add(hand(0.09, 0.006, mm / 60 * 2 * PI, 0.009));
      g.add(bl(0.006, C.brass, 0, cyc - 0.04, d + 0.01, { ink: false }));
      const door = bx(0.06, 0.065, 0.008, C.walnut, 0, cyc + 0.125, d + 0.004);
      if (o.cuckoo) { door.position.x = -0.05; door.position.z = d + 0.03; door.rotation.y = 1.3; g.add(ell(0.022, 0.018, 0.03, 0x7a6a4a, 0, cyc + 0.125, d + 0.035)); g.add(cone(0.006, 0.02, C.gold, 0, cyc + 0.128, d + 0.07, { rx: H })); }
      g.add(door);
      g.add(bx(0.006, 0.32, 0.004, C.brass, 0, cyc - h / 2 - 0.16, d * 0.5));
      g.add(ell(0.035, 0.045, 0.006, C.oakDk, 0, cyc - h / 2 - 0.32, d * 0.5));
      [-0.06, 0.06].forEach((x, i) => {
        const wy = i ? 1.3 : 1.42;
        g.add(bx(0.004, cyc - h / 2 - wy - 0.08, 0.004, C.brassDk, x, (cyc - h / 2 + wy + 0.08) / 2, d * 0.6, { ink: false }));
        g.add(lathe([[0, 0], [0.02, 0.01], [0.03, 0.05], [0.028, 0.11], [0.015, 0.15], [0, 0.16]], 0x3a2e22, x, wy - 0.08, d * 0.6, { seg: 10 }));
      });
      return g;
    },
  });

  R('lab-lamp', {
    name: '실험실 석유램프', room: RM.lab, kind: 'hand', size: [0.22, 0.6, 0.22],
    desc: '1장 « la concierge tenait la lampe du laboratoire » — 방 전체를 밝힐 만큼 강한 램프. 고증 추정: 놋쇠 기둥, 유리 기름통, 둥근 심지 버너, 유리 등피, 젖빛 유리 갓의 석유램프. 상태: o.lit 이면 켜짐.',
    build: (o = {}) => {
      const g = grp();
      g.add(lathe([[0, 0], [0.075, 0], [0.075, 0.012], [0.05, 0.03], [0.022, 0.045], [0.018, 0.2], [0.03, 0.235], [0.0, 0.245]], C.brass, 0, 0, 0));
      g.add(lathe([[0, 0.24], [0.06, 0.25], [0.075, 0.3], [0.06, 0.35], [0.025, 0.36], [0, 0.361]], null, 0, 0, 0, { mat: glass(0.55, 0xb9c9a8) }));
      g.add(lathe([[0, 0.245], [0.055, 0.255], [0.068, 0.29], [0, 0.291]], 0x8a6a2a, 0, 0, 0, { ink: false }));
      g.add(cy(0.03, 0.032, 0.04, C.brass, 0, 0.38, 0));
      g.add(torus(0.06, 0.005, C.brass, 0, 0.405, 0, { rx: H }));
      g.add(lathe([[0.02, 0.4], [0.026, 0.43], [0.03, 0.46], [0.02, 0.5], [0.017, 0.6]], null, 0, 0, 0, { mat: glass(0.25), ink: false }));
      const sm = o.lit ? new THREE.MeshBasicMaterial({ color: 0xfff1cf, side: THREE.DoubleSide }) : T.mat(C.opal, { side: THREE.DoubleSide });
      g.add(lathe([[0.04, 0.41], [0.09, 0.44], [0.11, 0.5], [0.1, 0.56], [0.075, 0.58]], null, 0, 0, 0, { mat: sm }));
      if (o.lit) g.add(flame(0, 0.425, 0, 1.6));
      return g;
    },
  });

  R('lab-window', {
    name: '실험실 큰 창(쇠창살)', room: RM.lab, kind: 'wall', size: [2.7, 2.32, 0.14],
    desc: '6장 « Deux grandes fenêtres, presque des baies, garnies de barreaux ». 들판 쪽 거의 퇴창만 한 창 2개(남벽·서벽). 폭 2.5 m 유리 여닫이 4짝 뒤로 튼튼한 쇠창살. 상태: o.open 이면 가운데 두 짝이 열린다(17:30 환기).',
    build: (o = {}) => {
      const g = grp(), ww = 2.5, wh = 2.2, y0 = 0.8, yc = y0 + wh / 2;
      g.add(bx(ww + 0.16, 0.08, 0.05, C.whitewash, 0, y0 + wh + 0.04, 0.025));
      [-1, 1].forEach((s) => g.add(bx(0.08, wh, 0.05, C.whitewash, s * (ww / 2 + 0.04), yc, 0.025)));
      g.add(bx(ww + 0.2, 0.04, 0.14, C.oak, 0, y0 - 0.02, 0.07));
      for (let i = 0; i <= 20; i++) g.add(cy(0.012, 0.012, wh, C.iron, -ww / 2 + 0.06 + i * (ww - 0.12) / 20, yc, 0.008, { seg: 6, t: 0.003 }));
      [-0.55, 0.55].forEach((dy) => g.add(bx(ww, 0.04, 0.012, C.iron, 0, yc + dy, 0.012)));
      const lw = ww / 4;
      [-1.5, -0.5, 0.5, 1.5].forEach((k, i) => {
        const L = grp(), hingeX = i === 1 ? -lw : i === 2 ? lw : k * lw; L.position.set(hingeX, 0, 0.04);
        const cx = k * lw - hingeX;
        L.add(bx(lw, 0.05, 0.035, C.whitewash, cx, y0 + 0.025, 0)); L.add(bx(lw, 0.05, 0.035, C.whitewash, cx, y0 + wh - 0.025, 0));
        L.add(bx(0.05, wh, 0.035, C.whitewash, cx - lw / 2 + 0.025, yc, 0)); L.add(bx(0.05, wh, 0.035, C.whitewash, cx + lw / 2 - 0.025, yc, 0));
        [1, 2, 3].forEach((n) => L.add(bx(lw - 0.08, 0.025, 0.03, C.whitewash, cx, y0 + n * wh / 4, 0)));
        L.add(new THREE.Mesh(new THREE.BoxGeometry(lw - 0.08, wh - 0.08, 0.004), glass(0.18)).translateX(cx).translateY(yc));
        if (o.open && (i === 1 || i === 2)) L.rotation.y = i === 1 ? -1.45 : 1.45;
        g.add(L);
      });
      return g;
    },
  });

  R('iron-bar', {
    name: '문을 부순 쇠막대', room: RM.lab, kind: 'hand', size: [1.25, 0.03, 0.05],
    desc: '11장 « cette barre de fer »: 교수·자크·베르니에 부부 넷이 노란 방 문을 부술 때 쓴 쇠막대. 한쪽 끝을 납작하게 두드린 3 cm 각철, 녹, 끝에 박힌 떡갈나무 부스러기.',
    build: () => {
      const g = grp(bx(1.2, 0.03, 0.03, C.iron, 0, 0.015, 0));
      g.add(bx(0.08, 0.012, 0.045, C.iron, 0.63, 0.008, 0.0));
      const r = rng(5); for (let i = 0; i < 5; i++) g.add(bx(0.05 + r() * 0.06, 0.002, 0.026, C.rust, -0.5 + r() * 1.0, 0.031, 0, { ink: false }));
      g.add(bx(0.03, 0.006, 0.01, C.oakLt, 0.66, 0.017, 0.012, { ry: 0.5, t: 0.001 }));
      return g;
    },
  });

  R('newspaper-ad', {
    name: '『에포크』 10월 21일자 분실물 광고', room: RM.lab, kind: 'hand', size: [0.3, 0.01, 0.42],
    desc: '11장: 검은 공단 손가방과 놋쇠 머리 열쇠 분실 광고, 유치우편 40호 창구, 수신 « M. A. T. H. S. N. »(=Mathilde Stangerson). 루르타비유가 실험실 회의에서 내민다. 광고 문안은 1910년 라피트판 원문 그대로.',
    build: () => {
      const t = tex('epoque', 512, 716, (x, w, h) => {
        paperBg(x, w, h, '#e9e1cb', 0.2);
        x.fillStyle = '#1d1a16'; x.textAlign = 'center';
        x.font = 'bold 58px Georgia, serif'; x.fillText('L’ÉPOQUE', w / 2, 64);
        x.font = '14px Georgia, serif'; x.fillText('VENDREDI 21 OCTOBRE 1892', w * 0.25, 88); x.fillText('CINQ CENTIMES', w * 0.8, 88);
        x.fillRect(14, 96, w - 28, 3);
        x.textAlign = 'left'; greyCols(x, 14, 110, w - 28, 330, 3, 8, 23);
        x.textAlign = 'center'; x.font = 'bold 18px Georgia, serif'; x.fillText('PETITES ANNONCES', w / 2, 468);
        x.strokeStyle = '#1d1a16'; x.lineWidth = 2; x.strokeRect(96, 482, 320, 214);
        x.textAlign = 'left'; x.font = '13px Georgia, serif';
        wrap(x, 'Il a été perdu hier un réticule de satin noir dans les grands magasins de la Louve. Ce réticule contenait divers objets dont une petite clef à tête de cuivre. Il sera donné une forte récompense à la personne qui l’aura trouvée. Cette personne devra écrire, poste restante, au bureau 40, à cette adresse : M. A. T. H. S. N.', 106, 502, 300, 16);
        greyCols(x, 14, 482, 76, 214, 1, 8, 29); greyCols(x, 422, 482, 76, 214, 1, 8, 31);
      });
      const g = grp(bx(0.3, 0.004, 0.42, 0xe3dac4, 0, 0.002, 0));
      g.add(card(0.3, 0.42, t, 0, 0.0042, 0, { rx: -H }));
      return g;
    },
  });

  R('visiting-card', {
    name: '루르타비유의 명함', room: RM.lab, kind: 'hand', size: [0.09, 0.01, 0.055],
    desc: '11장: 실험실 회의에 들어가려고 판사에게 보낸 명함. 손글씨 « L’un des mobiles du crime a été le vol ! ».',
    build: () => {
      const t = tex('vcard', 360, 220, (x, w, h) => {
        paperBg(x, w, h, '#f3efe4', 0.08);
        x.fillStyle = '#1d1a16'; x.textAlign = 'center'; x.font = 'bold 28px Georgia, serif'; x.fillText('JOSEPH ROULETABILLE', w / 2, 70);
        x.font = '15px Georgia, serif'; x.fillText('L’ÉPOQUE', w / 2, 96);
        x.fillStyle = '#24304a'; x.font = 'italic 22px Georgia, serif'; x.fillText('L’un des mobiles du crime', w / 2, 150); x.fillText('a été le vol !', w / 2, 180);
      });
      const g = grp(bx(0.09, 0.0008, 0.055, 0xf3efe4, 0, 0.0004, 0, { t: 0.0005 }));
      g.add(card(0.09, 0.055, t, 0, 0.0009, 0, { rx: -H }));
      return g;
    },
  });

  // =====================================================================
  // 4. 노란 방
  // =====================================================================
  function wallpaperTex(stripped) {
    return tex('wallpaper' + (stripped ? '-s' : ''), 320, 1024, (x, w, h) => {
      const r = rng(stripped ? 61 : 60);
      if (stripped) {
        x.fillStyle = '#6a5446'; x.fillRect(0, 0, w, h);
        for (let row = 0; row * 22 < h; row++) for (let col = -1; col * 64 < w; col++) { const off = row % 2 ? 32 : 0, v = r(); x.fillStyle = v < 0.4 ? '#8c4a35' : v < 0.8 ? '#97553c' : '#7a3f2e'; x.fillRect(col * 64 + off + 2, row * 22 + 2, 60, 18); }
        x.fillStyle = 'rgba(210,200,180,.5)'; for (let i = 0; i < 40; i++) x.fillRect(r() * w, r() * h, 10 + r() * 30, 4 + r() * 10);
        x.fillStyle = '#c99a35'; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(r() * w, h - r() * 80); x.lineTo(r() * w, h - 120 - r() * 60); x.lineTo(r() * w, h - r() * 40); x.fill(); }
        x.strokeStyle = 'rgba(40,25,18,.7)'; x.lineWidth = 3; for (let i = 0; i < 14; i++) { const a = r() * w, b = r() * h; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 8, b + 14); x.stroke(); }
        return;
      }
      if (G.Patina) G.Patina.paper(x,w,h);
      else { x.fillStyle = "#c99a35"; x.fillRect(0,0,w,h); }
    });
  }
  function holeTex() {
    return tex('bullethole', 128, 128, (x, w, h) => {
      x.clearRect(0, 0, w, h); const r = rng(77);
      x.strokeStyle = 'rgba(60,40,25,.7)'; x.lineWidth = 2;
      for (let i = 0; i < 9; i++) { const a = r() * PI * 2, l = 20 + r() * 38; x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + Math.cos(a) * l * 0.5, h / 2 + Math.sin(a) * l * 0.5 + 3); x.lineTo(w / 2 + Math.cos(a) * l, h / 2 + Math.sin(a) * l); x.stroke(); }
      x.fillStyle = 'rgba(225,215,195,.9)'; x.beginPath(); x.arc(w / 2, h / 2, 16, 0, 7); x.fill();
      x.fillStyle = '#120e0b'; x.beginPath(); x.arc(w / 2, h / 2, 9, 0, 7); x.fill();
    });
  }
  R('yellow-wallpaper', {
    name: '노란 벽지 벽(1 m 구간)', room: RM.yellow, kind: 'wall', size: [1.0, 3.2, 0.05],
    desc: '7장 « des murs de safran », « partout de brique épaisse »: 두꺼운 벽돌 벽 위 사프란색 노란 벽지, 짙은 갈색 걸레받이, 회반죽 천장 몰딩. 천장 높이 3.2 m(화장대 위에 의자를 올려 손이 닿는 높이). 상태: o.bullet 면 1.70 m 높이에 총알 구멍, o.stripped 면 판사가 벽지를 벗기고 곡괭이로 두드린 뒤(11장)의 벽돌.',
    build: (o = {}) => {
      const g = grp(frontBox(1.0, 3.2, 0.012, C.saffron, wallpaperTex(o.stripped), 0, 1.6, 0.006, { t: 0.002 }));
      g.add(bx(1.0, 0.16, 0.02, 0x4a3324, 0, 0.08, 0.022));
      g.add(bx(1.0, 0.08, 0.05, C.plaster, 0, 3.16, 0.025));
      if (o.bullet && !o.stripped) g.add(card(0.07, 0.07, holeTex(), 0.15, 1.7, 0.0135, { alpha: true }));
      return g;
    },
  });

  R('handprint', {
    name: '엄지 없는 피 묻은 손자국', room: RM.yellow, kind: 'wall', size: [0.32, 0.42, 0.01],
    desc: '7장 « Quant au pouce, il manque ! », « Nous n’avons que la marque de la paume. » 손가락 길이가 고른 ‘이상한 손’ — 다친 손을 노란 벽에 짚고 닦다 미끄러진 자국과 흐린 자국들. 높이로 범인 키를 잰다(불 1.80 m). 중심 높이 1.62 m.',
    build: () => {
      const t=tex('handprint',512,672,(x)=>{
        const r=rng(88); x.scale(2,2);
        // Four pads, no thumb. Vary the pressure, leaving pale seams
        // between the heel of the hand and the pads above the palm.
        const pad=(cx,cy,w,h,angle)=>{
          x.save(); x.translate(cx,cy); x.rotate(angle);
          for(let k=0;k<15;k++)fleck(x,0,k*3,w*(1-k*.019),h,0,'#62160f12');
          fleck(x,0,0,w,h,0,'#68140ec7');
          for(let i=0;i<290;i++){
            const a=r()*2*PI,b=Math.sqrt(r())*1.04;
            fleck(x,w*b*Math.cos(a),h*b*Math.sin(a),r()*1.4+.25,r()*.9+.25,a,i%3?'#390e0e5e':'#af49354d');
          }
          x.restore();
        };
        pad(95,191,29,62,-.22); pad(147,190,32,58,.18); pad(123,146,56,18,.04);
        for(let i=0;i<4;i++){
          const u=73+34*i,a=(i-1.5)*.064;
          pad(u,71+(i%2)*3,12,24,a);pad(u-29*a,110,11,12,a);
        }
        for(let i=0;i<82;i++){
          const u=71+r()*104;
          x.fillStyle=i%4?'#69120d55':'#4d0d0d7a';x.fillRect(u,218+r()*15,1+r()*2,r()*78);
        }
        x.globalCompositeOperation='destination-out';
        for(let j=0;j<80;j++)fleck(x,68+r()*112,70+r()*180,r()*1.2,2+r()*4,.05,'#0006');
      });
      return grp(card(0.32, 0.42, t, 0, 1.62, 0.004, { alpha: true }));
    },
  });

  R('bullet-hole', {
    name: '총알 구멍', room: RM.yellow, kind: 'wall', size: [0.07, 0.07, 0.01],
    desc: '3·7장: 둥근 구멍 두 개 — 벽(손자국 근처, 수평으로 쏜 18시의 총알)과 천장(0시 30분 떨어진 권총이 저절로 발사). 벽용은 o.y(기본 1.70 m). 천장용은 엔진이 x축으로 -90° 돌려 3.2 m에 붙인다.',
    build: (o = {}) => {
      const y = o.y || 1.7;
      if(y===1.25){
        const shot=tex('buckshot',224,224,(x)=>{
          const r=rng(721);
          for(const [u,v,s] of [[104,104,19],[74,51,11],[170,79,12],[46,141,15],[141,172,13],[96,155,8]]){
            x.save();x.translate(u,v);x.rotate(r()*.7-.35);
            for(let i=0;i<5;i++){
              const a=r()*PI*2;
              x.save();x.rotate(a);
              x.beginPath();x.moveTo(s*.57,0);x.lineTo(s*1.4,2);
              x.lineTo(s*(1.4+r()*1.15),r()*10-5);
              x.lineWidth=.7+r();x.strokeStyle='#342113bf';x.stroke();
              x.restore();
            }
            const chips=Array.from({length:19},()=>.68+r()*.53);
            for(const [k,dy,c] of [[1.35,0,'#583727'],[1.21,1.2,'#c1956a'],[.99,-1,'#674431'],[.76,-2,'#1f130e']]){
              x.beginPath();
              chips.forEach((v,j)=>{
                const a=2*PI*j/chips.length;
                x.lineTo(Math.cos(a)*s*k*v,Math.sin(a)*s*k*v*.91+dy);
              });
              x.fillStyle=c;x.fill();
            }
            for(let i=0;i<30;i++){
              const a=r()*2*PI,d=s*(1+r()*.76);
              fleck(x,d*Math.cos(a),d*Math.sin(a),.3+r(),.4+r(),a,i%2?'#e3be91be':'#5d3724cb');
            }
            x.restore();
          }
        });
        return grp(card(.07,.07,shot,0,y,.003,{alpha:true}));
      }
      const g = grp(card(0.07, 0.07, holeTex(), 0, y, 0.003, { alpha: true }));
      g.add(torus(0.008, 0.0015, 0xd8cdb4, 0, y, 0.004, { seg: 12, t: 0.0008 }));
      return g;
    },
  });

  R('barred-window', {
    name: '노란 방 창(쇠창살·안쪽 덧문)', room: RM.yellow, kind: 'wall', size: [1.65, 1.9, 0.12],
    desc: '1·7장: 들판 쪽 유일한 창. 바깥 쇠창살 « les barreaux étaient intacts », 유리 여닫이, 방 안쪽 판자 덧문과 « loquet de fer ». 자크가 밤 10시에 닫았다(마틸드는 말렸다). 개구부 1.45×1.65 m, 창턱 0.85 m(평면도 비율 추정). 상태: o.open 이면 덧문이 열려 방 안으로 접힘, o.casement 면 유리창도 열림.',
    build: (o = {}) => {
      const g = grp(), ww = 1.45, wh = 1.65, y0 = 0.85, yc = y0 + wh / 2;
      g.add(bx(ww + 0.16, 0.08, 0.04, C.whitewash, 0, y0 + wh + 0.04, 0.02));
      [-1, 1].forEach((s) => g.add(bx(0.08, wh, 0.04, C.whitewash, s * (ww / 2 + 0.04), yc, 0.02)));
      g.add(bx(ww + 0.2, 0.04, 0.12, C.oak, 0, y0 - 0.02, 0.06));
      for (let i = 0; i <= 9; i++) g.add(cy(0.012, 0.012, wh, C.iron, -ww / 2 + 0.07 + i * (ww - 0.14) / 9, yc, 0.005, { seg: 6, t: 0.003 }));
      [-0.45, 0.45].forEach((dy) => g.add(bx(ww, 0.035, 0.01, C.iron, 0, yc + dy, 0.008)));
      [-1, 1].forEach((s) => {
        const L = grp(), lw = ww / 2, cx = -s * lw / 2; L.position.set(s * ww / 2, 0, 0.03);
        L.add(bx(lw, 0.05, 0.035, C.whitewash, cx, y0 + 0.025, 0)); L.add(bx(lw, 0.05, 0.035, C.whitewash, cx, y0 + wh - 0.025, 0));
        L.add(bx(0.05, wh, 0.035, C.whitewash, -s * 0.025, yc, 0)); L.add(bx(0.05, wh, 0.035, C.whitewash, -s * (lw - 0.025), yc, 0));
        [1, 2].forEach((k) => L.add(bx(lw - 0.08, 0.025, 0.03, C.whitewash, cx, y0 + k * wh / 3, 0)));
        L.add(new THREE.Mesh(new THREE.BoxGeometry(lw - 0.08, wh - 0.08, 0.004), glass(0.2)).translateX(cx).translateY(yc));
        if (o.casement) L.rotation.y = s * 1.35;
        g.add(L);
        const S = grp(); S.position.set(s * ww / 2, 0, 0.075);
        S.add(bx(lw - 0.005, wh - 0.02, 0.025, 0xb9a77a, cx, yc, 0));
        [yc - 0.38, yc + 0.38].forEach((py) => { S.add(bx(lw - 0.14, 0.6, 0.008, 0xa8966a, cx, py, 0.016)); });
        S.add(cy(0.01, 0.01, 0.1, C.iron, -s * 0.0, yc + 0.6, 0.0)); S.add(cy(0.01, 0.01, 0.1, C.iron, 0, yc - 0.6, 0.0));
        if (o.open) S.rotation.y = s * H; else if (s > 0) { S.add(bx(0.2, 0.022, 0.012, C.iron, -lw, yc + 0.12, 0.02)); S.add(bl(0.012, C.iron, -lw + 0.07, yc + 0.12, 0.03)); }
        g.add(S);
      });
      return g;
    },
  });

  const pyramid = (w, h, d, c, x, y, z) => mesh(new THREE.CylinderGeometry(0, Math.SQRT1_2, 1, 4, 1).rotateY(PI / 4).translate(0, 0.5, 0).rotateX(H).scale(w, h, d), c, x, y, z, { edges: true });
  R('oak-door', {
    name: '노란 방 떡갈나무 문(자물쇠·빗장)', room: RM.yellow, kind: 'wall', size: [1.0, 2.1, 0.16],
    desc: '7·11장 « une solide et épaisse porte de chêne », « une vieille et solide porte du château », « munie d’une serrure et d’un verrou très solides ». 성에서 떼어 온 루이 13세풍 다이아몬드 돌기 판문, 좁다(0.80 m). 노란 방 쪽에 쇠 띠경첩, 상자 자물쇠(열쇠는 안쪽에 꽂힘), 빗장. 문은 방 안쪽으로 열린다. 상태: o.locked 면 열쇠를 돌리고 빗장을 지른 상태(자정), o.broken 이면 쇠막대로 부숴 반쯤 열린 상태(0시 40분).',
    build: (o = {}) => {
      const g = grp(), dw = 0.8, dh = 2.0;
      [-1, 1].forEach((s) => g.add(bx(0.1, dh + 0.1, 0.03, C.oakDk, s * (dw / 2 + 0.05), (dh + 0.1) / 2, 0.015)));
      g.add(bx(dw + 0.2, 0.1, 0.03, C.oakDk, 0, dh + 0.05, 0.015));
      const keeper = bx(0.04, 0.07, 0.03, C.iron, dw / 2 + 0.03, 1.4, 0.045);
      if (o.broken) { keeper.rotation.z = 0.7; keeper.position.set(dw / 2 + 0.05, 1.33, 0.06); }
      g.add(keeper);
      const L = grp(); L.position.set(-dw / 2, 0, 0.03);
      L.add(bx(dw, dh, 0.06, C.oak, dw / 2, dh / 2, 0));
      [[0.5, 0.42], [1.15, 0.62], [1.72, 0.36]].forEach(([py, ph]) => {
        L.add(bx(dw - 0.2, ph, 0.01, C.oakDk, dw / 2, py, 0.034));
        L.add(pyramid(dw - 0.26, ph - 0.06, 0.035, C.oakLt, dw / 2, py, 0.036));
      });
      [0.35, 1.65].forEach((y) => { L.add(bx(0.52, 0.045, 0.006, C.iron, 0.28, y, 0.033)); L.add(bl(0.02, C.iron, 0.54, y, 0.034)); L.add(cy(0.012, 0.012, 0.09, C.iron, 0.0, y, 0.0)); });
      const lock = grp(bx(0.2, 0.14, 0.035, C.iron, 0, 0, 0)); lock.add(bx(0.008, 0.026, 0.004, 0x050505, 0.05, -0.02, 0.019, { ink: false })); lock.add(bl(0.022, C.iron, -0.05, 0.02, 0.03));
      lock.position.set(dw - 0.14, 1.0, 0.048);
      const key = makeKey(0.14, C.iron, C.iron, 'forged'); key.rotation.order = 'YXZ'; key.rotation.x = o.locked ? 0 : H; key.rotation.y = H; key.position.set(0.05, -0.02, 0.024); lock.add(key);
      if (o.broken) { lock.rotation.z = -0.35; lock.position.set(dw - 0.1, 0.95, 0.07); }
      L.add(lock);
      L.add(bx(0.18, 0.05, 0.008, C.iron, dw - 0.12, 1.4, 0.034));
      L.add(cy(0.01, 0.01, 0.16, C.iron, dw - 0.12 + (o.locked ? 0.08 : 0), 1.4, 0.045, { rz: H }));
      L.add(bx(0.012, 0.04, 0.012, C.iron, dw - 0.16 + (o.locked ? 0.08 : 0), 1.42, 0.05));
      if (o.broken) {
        const r = rng(91);
        for (let i = 0; i < 7; i++) L.add(bx(0.015 + r() * 0.02, 0.08 + r() * 0.14, 0.012, C.oakLt, dw - 0.01 - r() * 0.03, 1.0 + (r() - 0.5) * 0.7, 0.02 + r() * 0.03, { rz: (r() - 0.5) * 0.6 }));
        L.rotation.y = -1.15;
      }
      g.add(L);
      return g;
    },
  });

  R('door-key', {
    name: '노란 방 문 열쇠(안쪽에 꽂혀 있던 것)', room: RM.yellow, kind: 'hand', size: [0.14, 0.01, 0.06],
    desc: '7장: 열쇠는 « dans la serrure, à l’intérieur » — 안쪽에 열쇠가 꽂혀 있으면 밖에서 다른 열쇠로 못 연다. 성에서 문과 함께 온 단조 쇠 열쇠. 자물쇠와 빗장에는 피가 없다.',
    build: () => makeKey(0.14, C.iron, C.iron, 'forged'),
  });

  function tickingTex() { return tex('ticking', 256, 256, (x, w, h) => { x.fillStyle = '#ddd6c2'; x.fillRect(0, 0, w, h); x.fillStyle = '#7d8696'; for (let xx = 0; xx < w; xx += 24) { x.fillRect(xx, 0, 4, h); x.fillRect(xx + 8, 0, 2, h); } }); }
  function strawTex() { return tex('strawbits', 256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); const r = rng(14); x.strokeStyle = '#c8ab62'; x.lineWidth = 2; for (let i = 0; i < 120; i++) { const a = r() * w, b = r() * h, an = r() * 3; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(an) * 14, b + Math.sin(an) * 14); x.stroke(); } }); }
  R('iron-bed', {
    name: '마틸드의 쇠 침대', room: RM.yellow, kind: 'floor', size: [1.28, 1.2, 2.06],
    desc: '1·7장 « un lit en fer assez large », 매트리스 한 장, 그 밑은 « sommier métallique »(철망). 방 왼쪽 아래 구석(평면도 Bed). 고증 추정: 1890년대 검은 칠 관형 쇠 침대, 놋쇠 공 장식, 줄무늬 매트리스, 긴 베개(traversin). 상태: o.stripped 면 매트리스를 실험실로 옮긴 뒤의 철망만, o.straw 면 침대 밑 새로 뜯긴 짚 부스러기(범인이 숨은 흔적, 11장).',
    build: (o = {}) => {
      const g = grp(), W = 1.2, L = 2.0, fc = 0x262826;
      const end = (z, hgt, n, low) => {
        [-1, 1].forEach((s) => { g.add(cy(0.018, 0.018, hgt, fc, s * W / 2, hgt / 2, z, { seg: 10 })); g.add(bl(0.03, C.brass, s * W / 2, hgt + 0.02, z)); });
        [hgt - 0.04, low].forEach((y) => g.add(cy(0.014, 0.014, W, fc, 0, y, z, { rz: H, seg: 8 })));
        for (let i = 1; i <= n; i++) g.add(cy(0.007, 0.007, hgt - 0.04 - low, fc, -W / 2 + i * W / (n + 1), (hgt - 0.04 + low) / 2, z, { seg: 6 }));
        g.add(torus(0.06, 0.009, C.brass, 0, (hgt - 0.04 + low) / 2, z, { seg: 18 }));
      };
      end(-L / 2, 1.15, 9, 0.55); end(L / 2, 0.85, 7, 0.45);
      [-1, 1].forEach((s) => g.add(bx(0.04, 0.05, L, fc, s * (W / 2 - 0.01), 0.4, 0)));
      const mt = tex('bedmesh', 128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(70,72,72,.95)'; x.lineWidth = 2; for (let k = -h; k < w + h; k += 12) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + h, h); x.stroke(); x.beginPath(); x.moveTo(k, h); x.lineTo(k + h, 0); x.stroke(); } });
      g.add(card(W - 0.06, L - 0.06, mt, 0, 0.42, 0, { rx: -H, alpha: true }));
      if (!o.stripped) {
        g.add(faceBox(W - 0.06, 0.15, L - 0.08, 0xd2cbb7, { 2: tickingTex() }, 0, 0.505, 0));
        g.add(cloth(1.12, 1.45, T.mat(C.linen, { side: THREE.DoubleSide }), 0.06, 3), );
        g.children[g.children.length - 1].position.set(0, 0.585, 0.22);
        g.add(cy(0.09, 0.09, 1.08, C.linen, 0, 0.67, -0.82, { rz: H }));
      }
      if (o.straw) {
        g.add(decal(1.0, 1.7, strawTex(), 0, 0.004, 0));
        const r = rng(15); for (let i = 0; i < 8; i++) g.add(cy(0.0015, 0.0015, 0.06, C.straw, (r() - 0.5) * 0.9, 0.003, (r() - 0.5) * 1.5, { rz: H, ry: r() * 3, ink: false }));
      }
      return g;
    },
  });

  R('yellow-mat', {
    name: '노란 깔개(한 장짜리 짚 돗자리)', room: RM.yellow, kind: 'floor', size: [3.3, 0.01, 3.2],
    desc: '7장 « était recouvert d’une natte jaune, d’un seul morceau » — 방을 거의 다 덮고 침대·화장대 밑까지. 바닥은 이 방만 나무 마루. 상태: o.blood 면 관자놀이에서 흐른 피 웅덩이와 범인의 핏방울, o.shifted 면 바닥 구멍을 찾느라 밀린 상태(모서리 접힘).',
    build: (o = {}) => {
      const nt = tex('natte', 512, 512, (x, w, h) => {
        if (G.Patina) return G.Patina.straw(x,w,h);
        x.fillStyle = '#c4a35e'; x.fillRect(0, 0, w, h);
        for (let yy = 0; yy < h; yy += 8) for (let xx = 0; xx < w; xx += 16) { x.fillStyle = ((xx / 16 + yy / 8) % 2) ? 'rgba(150,115,50,.35)' : 'rgba(230,205,140,.25)'; x.fillRect(xx + ((yy / 8) % 2) * 8, yy, 12, 6); }
        x.strokeStyle = '#8a6a32'; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14);
      });
      const g = grp(topBox(3.3, 0.008, 3.2, C.natte, nt, 0, 0.004, 0, { t: 0.002 }));
      if (o.blood) {
        const bt = tex('matblood', 512, 512, (x, w, h) => {
          x.clearRect(0, 0, w, h); const r = rng(33);
          x.fillStyle = 'rgba(95,16,10,.92)'; x.beginPath(); x.ellipse(170, 400, 70, 46, 0.3, 0, 7); x.fill(); x.beginPath(); x.ellipse(220, 380, 40, 30, -0.4, 0, 7); x.fill();
          for (let i=0;i<26;i++) {
            const u=150+i*12+(r()-.5)*19, v=330-i*9+(r()-.5)*18, s=1.7+r()**2*5;
            x.fillStyle='rgba(79,21,13,.88)';x.beginPath();x.ellipse(u,v,s*1.3,s,-.63,0,7);x.fill();
            x.fillStyle='rgba(83,19,12,.65)';for(let j=0;j<4;j++){x.beginPath();x.arc(u+r()*9,v-r()*10,.5+r(),0,7);x.fill()}
          }
        });
        g.add(decal(3.2, 3.1, bt, 0, 0.0095, 0));
      }
      if (o.shifted) { g.rotation.y = 0.05; g.add(mesh(new THREE.ShapeGeometry(shape([[0, 0], [0.45, 0], [0, 0.4]])), C.natte, 1.2, 0.01, 1.2, { rx: -H + 0.25, t: 0.002, edges: true })); }
      return g;
    },
  });

  R('round-table', {
    name: '가운데 둥근 탁자(야간등을 올린 것)', room: RM.yellow, kind: 'floor', size: [0.8, 0.72, 0.8],
    desc: '7장 « La table ronde du milieu » 에 야간등을 올려 두었다(« Loin du lit »). 고증 추정: 마호가니 외다리 삼발 원탁(guéridon), 지름 0.8 m. 상태: o.overturned 면 옆으로 넘어짐(0시 30분 이후).',
    build: (o = {}) => {
      const t = grp();
      t.add(cy(0.4, 0.4, 0.03, C.mahog, 0, 0.705, 0, { seg: 28 }));
      t.add(cy(0.37, 0.37, 0.05, C.mahogDk, 0, 0.665, 0, { seg: 28 }));
      t.add(lathe([[0.03, 0.12], [0.06, 0.16], [0.045, 0.22], [0.035, 0.45], [0.05, 0.55], [0.035, 0.62], [0.06, 0.64]], C.mahog, 0, 0, 0, { seg: 14 }));
      for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; t.add(tube([[0, 0.16, 0], [Math.cos(a) * 0.18, 0.1, Math.sin(a) * 0.18], [Math.cos(a) * 0.32, 0.03, Math.sin(a) * 0.32]], 0.022, C.mahog, { seg: 10 })); t.add(ell(0.03, 0.02, 0.03, C.mahogDk, Math.cos(a) * 0.33, 0.02, Math.sin(a) * 0.33)); }
      return o.overturned ? toppleSide(t, 0.72, 0.8) : t;
    },
  });

  function marbleTex() { return tex('marble', 256, 256, (x, w, h) => { x.fillStyle = '#e4dfd4'; x.fillRect(0, 0, w, h); const r = rng(8); x.strokeStyle = 'rgba(130,125,115,.55)'; x.lineWidth = 2; for (let i = 0; i < 7; i++) { x.beginPath(); let a = r() * w, b = 0; x.moveTo(a, b); while (b < h) { a += (r() - 0.5) * 40; b += 20; x.lineTo(a, b); } x.stroke(); } }); }
  function revolverModel(fired) {
    const p = grp(), st = C.steel, dk = 0x3a3d40;
    p.add(cy(0.008, 0.008, 0.085, dk, 0.058, 0.036, 0, { rz: H, seg: 8 }));
    p.add(cy(0.0035, 0.0035, 0.07, st, 0.05, 0.024, 0, { rz: H, seg: 8 }));
    p.add(bx(0.03, 0.008, 0.02, dk, 0.0, 0.052, 0));
    p.add(bx(0.022, 0.03, 0.022, dk, -0.024, 0.035, 0));
    p.add(cy(0.0165, 0.0165, 0.032, st, 0.0, 0.034, 0, { rz: H, seg: 6 }));
    for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.add(cy(0.0012, 0.0012, 0.008, fired && i < 2 ? 0x5a4a2a : C.brass, -0.012, 0.034 + Math.cos(a) * 0.02, Math.sin(a) * 0.02, { rx: a, t: 0.0006 })); }
    p.add(bx(0.012, 0.022, 0.008, dk, -0.036, 0.058, 0, { rz: 0.5 }));
    p.add(bx(0.024, 0.06, 0.02, C.walnut, -0.046, 0.002, 0, { rz: 0.35 }));
    p.add(torus(0.006, 0.0015, st, -0.058, -0.03, 0, { ry: H, t: 0.0006 }));
    p.add(bx(0.004, 0.014, 0.004, st, -0.014, 0.012, 0, { rz: 0.3 }));
    p.rotation.x = -H; p.position.set(0, 0.0175, 0.012);
    return grp(p);
  }
  R('night-table', {
    name: '대리석 상판 협탁(권총 서랍)', room: RM.yellow, kind: 'floor', size: [0.45, 0.78, 0.38],
    desc: '1·8·27장: 침대 옆 « table de nuit » — 서랍에 자크의 권총, 상판은 대리석. 0시 30분 악몽 중 넘어지며 « un des coins de marbre » 에 관자놀이를 찧었다(피 묻은 금발 한 올). 고증 추정: 루이필리프풍 마호가니 협탁(위 서랍, 아래 문). 상태: o.open 서랍 열림(권총 보임, o.empty 면 빈 서랍), o.overturned 앞으로 넘어짐, o.hair 모서리의 금발과 핏자국.',
    build: (o = {}) => {
      const t = grp(), W = 0.44, D = 0.36;
      t.add(bx(W, 0.08, D, C.mahogDk, 0, 0.04, 0));
      [-1, 1].forEach((s) => t.add(bx(0.02, 0.675, D - 0.02, C.mahog, s * (W / 2 - 0.01), 0.4175, -0.01)));
      t.add(bx(W - 0.04, 0.675, 0.015, C.mahog, 0, 0.4175, -D / 2 + 0.0075));
      t.add(bx(W - 0.04, 0.015, D - 0.03, C.mahog, 0, 0.585, -0.01));
      t.add(bx(W - 0.05, 0.46, 0.02, C.mahog, 0, 0.33, D / 2 - 0.03)); t.add(bl(0.012, C.brass, 0.13, 0.35, D / 2 - 0.012));
      const dz = o.open ? 0.22 : 0;
      t.add(bx(W - 0.05, 0.13, 0.02, C.mahog, 0, 0.665, D / 2 - 0.03 + dz)); t.add(bl(0.012, C.brass, 0, 0.665, D / 2 - 0.012 + dz));
      if (o.open) {
        t.add(bx(W - 0.08, 0.008, D - 0.08, C.pine, 0, 0.607, dz - 0.0)); [-1, 1].forEach((s) => t.add(bx(0.01, 0.1, D - 0.08, C.pine, s * (W / 2 - 0.045), 0.655, dz)));
        if (!o.empty) { const rv = revolverModel(false); rv.position.set(0, 0.611, dz); t.add(rv); }
      }
      t.add(topBox(W + 0.01, 0.025, D + 0.015, C.marble, marbleTex(), 0, 0.7675, 0.004));
      if (o.hair) {
        t.add(tube([[-0.21, 0.781, 0.188], [-0.18, 0.781, 0.17], [-0.15, 0.7805, 0.185], [-0.13, 0.781, 0.172]], 0.0005, 0xd9c07a, { ink: false, seg: 12 }));
        t.add(tube([[-0.21, 0.781, 0.188], [-0.222, 0.77, 0.19], [-0.226, 0.74, 0.192]], 0.0005, 0xd9c07a, { ink: false, seg: 8 }));
        t.add(ell(0.006, 0.0008, 0.005, C.bloodRed, -0.208, 0.7805, 0.186, { ink: false }));
      }
      return o.overturned ? topple(t, 0.78, 0.38, 1) : t;
    },
  });

  function strawChair() {
    const g = grp(), sw = 0.42, sd = 0.4, sh = 0.45, c = C.beech;
    const rush = tex('rush', 256, 256, (x, w, h) => { x.fillStyle = '#b89a52'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(110,85,40,.6)'; x.lineWidth = 3; for (let k = 8; k < w / 2; k += 10) x.strokeRect(k, k, w - 2 * k, h - 2 * k); x.beginPath(); x.moveTo(0, 0); x.lineTo(w, h); x.moveTo(w, 0); x.lineTo(0, h); x.stroke(); });
    [-1, 1].forEach((s) => g.add(cy(0.017, 0.015, sh, c, s * (sw / 2 - 0.02), sh / 2, sd / 2 - 0.02, { seg: 8 })));
    [-1, 1].forEach((s) => g.add(cy(0.017, 0.016, 0.9, c, s * (sw / 2 - 0.03), 0.45, -sd / 2 + 0.035, { seg: 8, rx: -0.06 })));
    g.add(topBox(sw, 0.03, sd, C.straw, rush, 0, sh, 0));
    [0.64, 0.8].forEach((y) => g.add(bx(sw - 0.06, 0.06, 0.015, c, 0, y, -sd / 2 + 0.035 - (y - 0.45) * 0.06)));
    [0.12, 0.24].forEach((y) => { g.add(cy(0.008, 0.008, sw - 0.04, c, 0, y, sd / 2 - 0.02, { rz: H })); [-1, 1].forEach((s) => g.add(cy(0.008, 0.008, sd - 0.05, c, s * (sw / 2 - 0.025), y + 0.04, 0, { rx: H }))); });
    return g;
  }
  R('straw-chair', {
    name: '짚 방석 의자', room: RM.yellow, kind: 'floor', size: [0.44, 0.9, 0.44],
    desc: '1·7장: 노란 방의 의자 둘(« deux chaises »), 사건 뒤 둘 다 넘어져 있었다. 고증 추정: 너도밤나무 선반 다리에 골풀을 엮은 시골풍 의자(chaise paillée). 상태: o.overturned 면 뒤로 넘어짐.',
    build: (o = {}) => (o.overturned ? topple(strawChair(), 0.9, 0.44, -1) : strawChair()),
  });

  R('toilette-table', {
    name: '화장대(다리 넷짜리 단순한 탁자)', room: RM.yellow, kind: 'floor', size: [0.8, 1.06, 0.5],
    desc: '7장 « La table-toilette était une simple tablette sur quatre pieds » — 숨을 곳 없고 넘어지지도 않았다. 루르타비유는 이 위에 의자를 올려 천장을 더듬는다. 고증 추정: 전나무 탁자, 파이앙스 대야와 물주전자, 수건. 상태: o.chair 면 위에 의자를 올린 모습, o.bare 면 빈 탁자.',
    build: (o = {}) => {
      const g = grp(), W = 0.8, D = 0.5, top = 0.75;
      g.add(bx(W, 0.025, D, C.pine, 0, top - 0.0125, 0));
      g.add(bx(W - 0.08, 0.08, D - 0.08, C.pineDk, 0, top - 0.065, 0));
      legs4(g, W, D, top - 0.025, 0.04, C.pine, 0.02);
      if (!o.bare && !o.chair) {
        g.add(lathe([[0, 0], [0.08, 0.004], [0.15, 0.05], [0.17, 0.085], [0.165, 0.09]], C.faience, -0.12, top, 0));
        g.add(lathe([[0, 0.01], [0.06, 0.012], [0.075, 0.08], [0.06, 0.18], [0.04, 0.24], [0.05, 0.29], [0.065, 0.31]], C.faience, -0.12, top, 0));
        g.add(torus(0.05, 0.008, C.faience, -0.2, top + 0.2, 0, { arc: PI, rz: H }));
        g.add(bx(0.28, 0.25, 0.004, C.linen, 0.22, top - 0.12, D / 2 + 0.004));
        g.add(bx(0.28, 0.004, 0.12, C.linen, 0.22, top + 0.002, D / 2 - 0.06));
        g.add(ell(0.045, 0.012, 0.03, C.faience, 0.22, top + 0.012, -0.12));
      }
      if (o.chair) { const c = strawChair(); c.position.y = top; g.add(c); }
      return g;
    },
  });

  R('wall-mirror', {
    name: '침대 곁 벽거울', room: RM.yellow, kind: 'wall', size: [0.56, 0.87, 0.04],
    desc: '7장 « le reflet d’une glace, pendue au mur, près du lit » — 루르타비유의 성냥불에 번득였다. 고증 추정: 루이필리프풍 금박 틀 거울, 끈으로 못에 건다. 중심 1.55 m.',
    build: () => {
      const g = grp(), mw = 0.56, mh = 0.74, yc = 1.55;
      [-1, 1].forEach((s) => { g.add(bx(mw, 0.06, 0.035, C.gilt, 0, yc + s * (mh / 2 - 0.03), 0.0175)); g.add(bx(0.06, mh - 0.12, 0.035, C.gilt, s * (mw / 2 - 0.03), yc, 0.0175)); });
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(bl(0.02, C.gilt, a * (mw / 2 - 0.03), yc + b * (mh / 2 - 0.03), 0.035))));
      const mt = tex('mirror', 128, 192, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#c9d0cf'); gr.addColorStop(0.5, '#8f9897'); gr.addColorStop(1, '#5d6564'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.moveTo(20, 0); x.lineTo(50, 0); x.lineTo(10, h); x.lineTo(-20, h); x.fill(); x.fillStyle = 'rgba(80,70,50,.25)'; const r = rng(5); for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(r() * w, r() * h, 2 + r() * 4, 0, 7); x.fill(); } });
      g.add(card(mw - 0.12, mh - 0.12, mt, 0, yc, 0.02));
      const ln = Math.hypot(0.2, 0.12), an = Math.atan2(0.12, 0.2);
      g.add(bx(ln, 0.004, 0.004, 0x8a7a5a, -0.1, yc + mh / 2 + 0.06, 0.006, { rz: an, t: 0.001 }));
      g.add(bx(ln, 0.004, 0.004, 0x8a7a5a, 0.1, yc + mh / 2 + 0.06, 0.006, { rz: -an, t: 0.001 }));
      g.add(bl(0.006, C.iron, 0, yc + mh / 2 + 0.12, 0.006));
      return g;
    },
  });

  R('veilleuse', {
    name: '야간등(기름 램프)', room: RM.yellow, kind: 'hand', size: [0.09, 0.16, 0.09],
    desc: '7장 « une veilleuse sur sa table », 아주 희미하다. 자크가 매일 밤 켠다. 사건 때 깨지고 기름이 쏟아졌다. 고증 추정: 놋쇠 받침, 기름 잔에 뜬 심지, 젖빛 분홍 유리 갓. 상태: o.lit 켜짐(빛 반경이 작다), o.broken 깨져 쓰러지고 기름이 번짐.',
    build: (o = {}) => {
      const v = grp();
      v.add(lathe([[0, 0], [0.04, 0], [0.04, 0.006], [0.02, 0.012], [0.008, 0.03], [0.02, 0.035], [0, 0.036]], C.brass, 0, 0, 0, { seg: 16 }));
      v.add(lathe([[0, 0.035], [0.03, 0.04], [0.036, 0.07], [0.035, 0.085]], null, 0, 0, 0, { mat: glass(0.5, 0xc9a05a), ink: false }));
      v.add(cy(0.032, 0.032, 0.03, 0x9a7a3a, 0, 0.055, 0, { ink: false }));
      v.add(cy(0.008, 0.008, 0.003, C.paper, 0, 0.071, 0, { ink: false }));
      if (!o.broken) v.add(lathe([[0.03, 0.08], [0.046, 0.1], [0.045, 0.14], [0.036, 0.16]], null, 0, 0, 0, { mat: o.lit ? basicT(0xffd9c0, 0.75) : glass(0.6, 0xe8cfc4), ink: false }));
      if (o.lit && !o.broken) v.add(flame(0, 0.072, 0, 0.7));
      if (!o.broken) return v;
      const g = grp(); v.rotation.z = H; v.position.set(0.04, 0.04, 0); g.add(v);
      const r = rng(23); for (let i = 0; i < 7; i++) g.add(bx(0.01 + r() * 0.015, 0.002, 0.008 + r() * 0.01, null, (r() - 0.5) * 0.18, 0.002, (r() - 0.5) * 0.16, { mat: glass(0.6, 0xe8cfc4), ry: r() * 3, ink: false }));
      g.add(decal(0.26, 0.18, tex('oil', 128, 96, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(70,50,20,.55)'; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.45, h * 0.38, 0.2, 0, 7); x.fill(); }), 0.06, 0.002, 0.0));
      return g;
    },
  });

  R('mutton-bone', {
    name: '양 뼈다귀(흉기)', room: RM.yellow, kind: 'hand', size: [0.26, 0.056, 0.06],
    desc: '6장 « C’est un énorme os de mouton dont la tête… », « un vieil os de mouton qui a dû servir déjà à quelques crimes ». 침대 발치에서 발견. 관절 끝이 피로 붉고 오래 마른 피가 있다 — 발메예르의 표식 흉기. 18시 습격 때 손에 총을 맞아 떨어뜨렸다.',
    build: () => {
      const g = grp();
      g.add(lathe([[0, 0], [0.02, 0.005], [0.028, 0.02], [0.022, 0.04], [0.013, 0.07], [0.011, 0.13], [0.013, 0.19], [0.02, 0.215], [0.025, 0.235], [0.018, 0.25], [0, 0.255]], C.bone, -0.1275, 0.028, 0, { rz: -H, seg: 12 }));
      [-1, 1].forEach((s) => g.add(ell(0.022, 0.02, 0.016, C.bloodRed, 0.112, 0.028, s * 0.012)));
      const r = rng(66); for (let i = 0; i < 5; i++) g.add(ell(0.012 + r() * 0.01, 0.003, 0.006, C.blood, -0.06 + r() * 0.14, 0.046 - r() * 0.006, (r() - 0.5) * 0.01, { ink: false }));
      return g;
    },
  });

  R('beret', {
    name: '낡은 바스크 베레모', room: RM.yellow, kind: 'hand', size: [0.27, 0.054, 0.27],
    desc: '1·7장 « un vieux béret basque » — 자크가 쓰는 것과 같은 종류, 기름 낀 낡은 것. 자크가 숯 굽는 친구에게 주려고 손수건에 싸 둔 것을 라르상이 훔쳐 남겼다(27장). 짙은 감색 펠트, 꼭지(txertena), 가죽 안띠.',
    build: () => {
      const g = grp(lathe([[0, 0.04], [0.05, 0.039], [0.09, 0.036], [0.12, 0.028], [0.135, 0.017], [0.13, 0.007], [0.11, 0.002], [0.095, 0]], C.wool, 0, 0, 0, { seg: 24 }));
      g.add(cy(0.095, 0.095, 0.003, C.leatherDk, 0, 0.0015, 0, { ink: false }));
      g.add(cy(0.0025, 0.004, 0.014, C.wool, 0, 0.046, 0, { ink: false }));
      g.add(ell(0.06, 0.004, 0.04, 0x3a3e44, 0.03, 0.037, -0.02, { ink: false, ry: 0.4 }));
      g.scale.set(1, 1, 0.97);
      return g;
    },
  });

  R('handkerchief', {
    name: '파란 바탕 붉은 줄 손수건(피투성이)', room: RM.yellow, kind: 'hand', size: [0.34, 0.075, 0.32],
    desc: '1·7장 « Le mouchoir est un gros mouchoir bleu à raies rouges », « sans aucune initiale », 피범벅. 원래 자크가 장화와 베레모를 싸 둔 손수건(27장). 루르타비유: 파란색에 붉은 줄이 아니었다면 남겨지지 않았을 것.',
    build: () => {
      const t = tex('kerchief', 256, 256, (x, w, h) => {
        x.fillStyle = '#2f4a78'; x.fillRect(0, 0, w, h);
        x.fillStyle = '#a63a30'; [14, 30, w - 34, w - 18].forEach((p) => { x.fillRect(p, 0, 5, h); x.fillRect(0, p, w, 5); });
        x.fillStyle = 'rgba(166,58,48,.6)'; for (let p = 60; p < w - 60; p += 28) { x.fillRect(p, 0, 2, h); x.fillRect(0, p, w, 2); }
        const r = rng(44); x.fillStyle = 'rgba(70,10,8,.85)'; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(60 + r() * 140, 60 + r() * 140, 18 + r() * 26, 12 + r() * 20, r() * 3, 0, 7); x.fill(); }
      });
      return grp(cloth(0.34, 0.32, T.mat(0xffffff, { map: t, side: THREE.DoubleSide }), 0.075, 11, { peak: 0.9 }));
    },
  });

  R('revolver', {
    name: '자크 영감의 권총', room: RM.yellow, kind: 'hand', size: [0.17, 0.035, 0.1],
    desc: '1장 « m’avait pris mon revolver dans mon tiroir », « tiré deux coups de revolver »: 마틸드가 다락 서랍에서 몰래 빌려 협탁 서랍에 둔 것. 18시에 범인의 손을 쏜 한 발 + 0시 30분 바닥에 떨어져 저절로 나간 한 발. 고증 추정: 떨어뜨리면 터지기 쉬운 르포쇠식 7 mm 핀파이어 리볼버(접이 방아쇠, 팔각 총열, 탄창에서 튀어나온 핀). 상태: o.fired 면 핀 둘이 쏜 탄.',
    build: (o = {}) => revolverModel(!!o.fired),
  });

  R('blond-hair', {
    name: '피 묻은 금발 한 올(종이에 싼 것)', room: RM.yellow, kind: 'hand', size: [0.09, 0.012, 0.06],
    desc: '7·27장 « un cheveu blond de femme » — 넘어진 협탁의 « un des coins de marbre » 에 붙어 있었다. 루르타비유가 종이에 싸서 조끼 주머니에 넣은 것. 관자놀이 상처가 0시 30분 협탁 모서리에서 생겼다는 물증.',
    build: () => {
      const g = grp();
      g.add(bx(0.085, 0.0008, 0.03, C.paper, 0, 0.0006, -0.014, { t: 0.0005 }));
      g.add(bx(0.085, 0.0008, 0.03, C.paper, 0, 0.0045, 0.0145, { rx: -0.25, t: 0.0005 }));
      g.add(tube([[-0.04, 0.0016, -0.01], [-0.02, 0.0019, -0.004], [0.0, 0.0016, -0.013], [0.02, 0.002, -0.006], [0.042, 0.0017, -0.015]], 0.00055, 0xd9c07a, { ink: false, seg: 24 }));
      g.add(bl(0.0013, C.bloodRed, -0.04, 0.0016, -0.01, { ink: false }));
      return g;
    },
  });

  R('mathilde-hat', {
    name: '마틸드의 외출 모자', room: RM.yellow, kind: 'hand', size: [0.26, 0.15, 0.25],
    desc: '8장: 17시 산책 전 교수가 노란 방에서 가져다준 모자. 18시 마틸드는 « 모자를 벗으러 » 혼자 노란 방에 들어갔다가 범인과 마주친다(27장) — 1단계 습격의 시각을 정하는 단서. 고증 추정: 1892년풍 작은 펠트 토크, 벨벳 리본과 짧은 깃털, 모자 핀.',
    build: () => {
      const g = grp(lathe([[0, 0.1], [0.06, 0.099], [0.085, 0.09], [0.09, 0.05], [0.095, 0.03], [0.12, 0.025], [0.125, 0.015], [0.11, 0.012], [0.09, 0.01]], C.felt, 0, 0, 0, { seg: 22 }));
      g.add(cy(0.093, 0.094, 0.025, 0x1f1a1c, 0, 0.045, 0, { seg: 22 }));
      [-1, 1].forEach((s) => g.add(ell(0.03, 0.018, 0.012, 0x1f1a1c, 0.07 + s * 0.022, 0.06, 0.07, { rz: s * 0.5, ry: -0.6 })));
      g.add(bl(0.01, 0x1f1a1c, 0.07, 0.06, 0.07));
      g.add(tube([[0.06, 0.07, 0.06], [0.0, 0.12, 0.08], [-0.08, 0.13, 0.05], [-0.12, 0.11, 0.02]], 0.003, 0x6a5a4a, { seg: 16 }));
      g.add(ell(0.06, 0.012, 0.025, 0x7a6a58, -0.06, 0.125, 0.06, { rz: 0.3, ry: 0.4 }));
      g.add(cy(0.0012, 0.0012, 0.2, C.steel, 0, 0.08, 0, { rz: 1.45, ry: 0.5, t: 0.0005 }));
      g.add(bl(0.006, 0xe8e0d0, -0.098, 0.088, 0.046, { ink: false }));
      return g;
    },
  });

  R('wax-vestas', {
    name: '성냥갑(초 성냥)', room: RM.yellow, kind: 'hand', size: [0.09, 0.02, 0.045],
    desc: '7장 « il alluma une allumette-bougie » — 루르타비유가 자크에게 성냥을 들려 야간등 자리에 세워 그날 밤의 어둠을 재현한다. 고증 추정: 국영 전매 성냥 서랍갑. 상태: o.lit 이면 낱개 성냥에 불.',
    build: (o = {}) => {
      const lt = tex('matchbox', 220, 140, (x, w, h) => { x.fillStyle = '#c9b98a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2a1a'; x.lineWidth = 4; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#1d1a16'; x.textAlign = 'center'; x.font = 'bold 19px Georgia, serif'; x.fillText('ALLUMETTES-', w / 2, 55); x.fillText('BOUGIES', w / 2, 80); x.font = '13px Georgia, serif'; x.fillText('MONOPOLE DE L’ÉTAT', w / 2, 110); });
      const g = grp(topBox(0.055, 0.016, 0.035, 0xc9b98a, lt, -0.012, 0.008, 0));
      g.add(bx(0.05, 0.012, 0.033, 0xd8cfb4, 0.013, 0.007, 0));
      for (let i = 0; i < 5; i++) { g.add(bx(0.04, 0.0025, 0.0025, C.wax, 0.016, 0.0125, -0.012 + i * 0.006, { t: 0.0005 })); g.add(bl(0.002, 0x7a1e18, 0.037, 0.0125, -0.012 + i * 0.006, { ink: false })); }
      g.add(bx(0.045, 0.0025, 0.0025, C.wax, 0.0, 0.0013, 0.03, { t: 0.0005, ry: 0.1 }));
      g.add(bl(0.003, 0x7a1e18, 0.0225, 0.0015, 0.0277, { ink: false }));
      if (o.lit) g.add(flame(0.024, 0.002, 0.0277, 0.8));
      return g;
    },
  });

  // =====================================================================
  // 5. 별채 다락
  // =====================================================================
  R('attic-skylight', {
    name: '다락 천창(창살과 안쪽 덧문)', room: RM.attic, kind: 'wall', size: [0.66, 0.82, 0.09],
    desc: '3장: 다락의 들판 쪽 천창 — 창살과 안쪽 덧문이 멀쩡했고 다락엔 자크의 발자국뿐. 고증 추정: 경사 지붕의 주철 천창(tabatière) 0.60×0.75 m, 쇠창살 3개, 안쪽 판자 덧문. 엔진이 지붕 경사에 맞춰 기울인다. 상태: o.open 이면 덧문이 아래로 젖혀진다.',
    build: (o = {}) => {
      const g = grp(), yc = 2.0, w = 0.6, h = 0.75;
      [-1, 1].forEach((s) => { g.add(bx(0.03, h + 0.07, 0.04, C.iron, s * (w / 2 + 0.015), yc, 0.02)); g.add(bx(w + 0.06, 0.035, 0.04, C.iron, 0, yc + s * (h / 2 + 0.0175), 0.02)); });
      [-0.15, 0, 0.15].forEach((x) => g.add(cy(0.01, 0.01, h, C.iron, x, yc, 0.006, { seg: 6 })));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.004), glass(0.25)).translateY(yc).translateZ(0.014));
      const S = grp(); S.position.set(0, yc - h / 2, 0.055);
      S.add(bx(w - 0.01, h - 0.01, 0.02, C.pine, 0, h / 2, 0));
      [0.15, h - 0.15].forEach((y) => S.add(bx(w - 0.06, 0.06, 0.015, C.pineDk, 0, y, 0.016)));
      S.add(bx(0.03, 0.06, 0.02, C.iron, 0, h - 0.04, 0.025));
      if (o.open) S.rotation.x = 1.45;
      g.add(S);
      return g;
    },
  });

  R('jacques-bed', {
    name: '자크 영감의 침대', room: RM.attic, kind: 'floor', size: [1.01, 0.85, 2.0],
    desc: '1장: 자크는 10월 말까지 노란 방 바로 위 다락에서 잔다(딸을 외딴 정원에 혼자 두지 않으려고). 고증 추정: 하인용 전나무 침대, 짚 매트(paillasse)와 양모 매트리스, 거친 갈색 담요, 긴 베개, 침대 밑 요강.',
    build: () => {
      const g = grp(), W = 0.95, L = 1.95, c = C.pine;
      g.add(bx(W + 0.06, 0.85, 0.05, c, 0, 0.425, -L / 2 + 0.025));
      g.add(bx(W + 0.06, 0.55, 0.05, c, 0, 0.275, L / 2 - 0.025));
      [-1, 1].forEach((s) => g.add(bx(0.05, 0.18, L - 0.1, c, s * (W / 2), 0.3, 0)));
      g.add(bx(W - 0.04, 0.14, L - 0.12, 0xc9bfa5, 0, 0.42, 0));
      g.add(bx(W - 0.06, 0.1, L - 0.14, 0xd8d0bc, 0, 0.54, 0));
      const b = cloth(W + 0.02, 1.35, T.mat(C.blanket, { side: THREE.DoubleSide }), 0.05, 7); b.position.set(0, 0.592, 0.22); g.add(b);
      g.add(cy(0.08, 0.08, 0.86, C.linen, 0, 0.66, -0.8, { rz: H }));
      g.add(lathe([[0, 0], [0.09, 0], [0.11, 0.06], [0.1, 0.13], [0.12, 0.15]], C.faience, 0.2, 0, 0.35));
      return g;
    },
  });

  R('jacques-commode', {
    name: '자크의 서랍장(권총이 있던 서랍)', room: RM.attic, kind: 'floor', size: [0.93, 0.87, 0.5],
    desc: '1장 « m’avait pris mon revolver dans mon tiroir »: 마틸드가 자크 몰래 권총을 꺼내 간 다락 서랍. 고증 추정: 호두나무 3단 서랍장, 놋쇠 늘어진 손잡이, 위에 흙 파이프와 담배쌈지. 상태: o.open 이면 맨 위 서랍이 열려 핀파이어 탄약 상자와 빈 헝겊이 보인다.',
    build: (o = {}) => {
      const g = grp(), W = 0.9, D = 0.45, Hh = 0.82;
      g.add(bx(W, Hh - 0.05, D, C.walnut, 0, 0.05 + (Hh - 0.05) / 2, 0));
      g.add(bx(W + 0.03, 0.03, D + 0.02, C.walnut, 0, Hh + 0.015, 0.005));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(bl(0.032, C.mahogDk, a * (W / 2 - 0.05), 0.032, b * (D / 2 - 0.05))));
      [0.68, 0.43, 0.18].forEach((y, i) => {
        const dz = o.open && i === 0 ? 0.25 : 0;
        g.add(bx(W - 0.04, 0.22, 0.02, C.walnut, 0, y, D / 2 + 0.005 + dz));
        [-0.25, 0.25].forEach((x) => g.add(torus(0.025, 0.004, C.brass, x, y + 0.01, D / 2 + 0.02 + dz, { arc: PI, rz: PI })));
        g.add(bx(0.02, 0.03, 0.004, C.brass, 0, y + 0.03, D / 2 + 0.016 + dz));
        if (dz) {
          g.add(bx(W - 0.1, 0.01, 0.3, C.pine, 0, 0.6, D / 2 - 0.15 + dz)); [-1, 1].forEach((s) => g.add(bx(0.012, 0.16, 0.3, C.pine, s * (W / 2 - 0.06), 0.67, D / 2 - 0.15 + dz)));
          const cb = tex('cartridges', 160, 96, (x, w, h) => { x.fillStyle = '#b8a26a'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d1a16'; x.textAlign = 'center'; x.font = 'bold 18px Georgia, serif'; x.fillText('CARTOUCHES', w / 2, 38); x.font = '16px Georgia, serif'; x.fillText('à broche — 7 m/m', w / 2, 66); });
          g.add(topBox(0.1, 0.035, 0.06, 0xb8a26a, cb, -0.2, 0.623, D / 2 - 0.12 + dz));
          const wrapC = cloth(0.22, 0.16, T.mat(0x8a7a62, { side: THREE.DoubleSide }), 0.02, 21); wrapC.position.set(0.12, 0.607, D / 2 - 0.15 + dz); g.add(wrapC);
          // One hair lies across the inside rail only after the drawer opens.
          const strand=tube([[.391,.751,.243],[.392,.752,.323],[.385,.756,.399],[.376,.791,.441],[.373,.796,.488],[.359,.751,.496],[.315,.723,.496],[.294,.742,.496]],.0023,0xfad07c,{ink:false,rs:5,seg:28});
          strand.userData.noPick=true;g.add(strand);
        }
      });
      g.add(cy(0.004, 0.004, 0.16, 0xe8e2d4, 0.15, Hh + 0.04, 0.0, { rz: H, ry: 0.4 }));
      g.add(cy(0.014, 0.011, 0.025, 0xe8e2d4, 0.22, Hh + 0.045, -0.03));
      g.add(ell(0.06, 0.02, 0.045, C.leather, -0.2, Hh + 0.05, -0.02));
      return g;
    },
  });

  function candlestickModel(lit) {
    const g = grp();
    g.add(lathe([[0, 0], [0.065, 0], [0.065, 0.008], [0.06, 0.014], [0.02, 0.016], [0.012, 0.02], [0.014, 0.05], [0.02, 0.056], [0.018, 0.06]], C.brass, 0, 0, 0, { seg: 20 }));
    g.add(torus(0.016, 0.004, C.brass, 0.075, 0.016, 0, { seg: 14 }));
    g.add(cy(0.011, 0.011, 0.12, C.wax, 0, 0.12, 0, { seg: 12 }));
    g.add(ell(0.004, 0.012, 0.003, C.wax, 0.011, 0.165, 0.0));
    g.add(cy(0.001, 0.001, 0.008, 0x111111, 0, 0.184, 0, { ink: false }));
    if (lit) g.add(flame(0, 0.186, 0, 1));
    return g;
  }
  R('candlestick', {
    name: '손촛대(놋쇠 바치 촛대)', room: RM.attic, kind: 'hand', size: [0.16, 0.19, 0.13],
    desc: '15장 « L’homme est là, assis au petit bureau… » 의 촛불, 다락과 성 침실에서 쓰는 손잡이 달린 놋쇠 촛대(bougeoir à main)와 밀랍초. 상태: o.lit 이면 켜짐.',
    build: (o = {}) => candlestickModel(!!o.lit),
  });

  R('attic-trunk', {
    name: '다락 궤짝', room: RM.attic, kind: 'floor', size: [0.92, 0.56, 0.51],
    desc: '고증 추정: 다락의 쇠띠 두른 둥근 뚜껑 나무 궤짝(옷은 성에 두었으므로 헌 옷가지만). 상태: o.open 이면 뚜껑이 뒤로 열린다.',
    build: (o = {}) => {
      const g = grp(), W = 0.9, D = 0.5, Hb = 0.42;
      g.add(bx(W, Hb, D, C.pineDk, 0, Hb / 2, 0));
      [-0.3, 0.3].forEach((x) => g.add(bx(0.04, Hb + 0.004, D + 0.006, C.iron, x, Hb / 2, 0)));
      [-1, 1].forEach((s) => g.add(torus(0.035, 0.006, C.iron, s * (W / 2 + 0.006), Hb * 0.7, 0, { ry: H, arc: PI, rz: PI })));
      g.add(bx(0.05, 0.08, 0.01, C.iron, 0, Hb - 0.03, D / 2 + 0.005));
      const lid = grp(); lid.position.set(0, Hb, -D / 2);
      lid.add(mesh(new THREE.CylinderGeometry(D / 2, D / 2, W, 18, 1, false, 0, PI).rotateZ(H).scale(1, 0.5, 1), C.pineDk, 0, 0, D / 2));
      [-0.3, 0.3].forEach((x) => lid.add(mesh(new THREE.CylinderGeometry(D / 2 + 0.004, D / 2 + 0.004, 0.04, 18, 1, true, 0, PI).rotateZ(H).scale(1, 0.5, 1), C.iron, x, 0, D / 2)));
      if (o.open) { lid.rotation.x = -1.9; const cl = cloth(W - 0.1, D - 0.1, T.mat(0x6a5a48, { side: THREE.DoubleSide }), 0.06, 5); cl.position.y = Hb - 0.08; g.add(cl); }
      g.add(lid);
      return g;
    },
  });

  // =====================================================================
  // 6. 연못가
  // =====================================================================
  R('pond-edge', {
    name: '연못가(갈대와 시든 수련)', room: RM.pond, kind: 'floor', size: [4.0, 1.66, 3.0],
    desc: '9장: 떡갈나무 숲 안의 작은 늪 같은 연못, 갈대에 둘러싸이고 시든 수련 잎이 떠 있다. 14장 « cette eau stagnante ». 라르상은 이 둘레를 맴돌며 지팡이로 휘젓는다. 물가 한 구간(4×3 m): 고인 물(뒤), 진흙 둑(앞), 갈대·부들.',
    build: () => {
      const g = grp(), r = rng(101);
      const wt = tex('pondwater', 256, 128, (x, w, h) => { x.fillStyle = '#2f3d36'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,170,150,.18)'; x.lineWidth = 2; for (let i = 0; i < 14; i++) { const y = 8 + i * 9; x.beginPath(); x.moveTo(10 + (i % 3) * 20, y); x.lineTo(w - 30 + (i % 2) * 20, y); x.stroke(); } });
      g.add(card(4.0, 1.9, wt, 0, 0.012, -0.55, { rx: -H }));
      const mt = tex('pondmud', 256, 128, (x, w, h) => { x.fillStyle = '#3d3227'; x.fillRect(0, 0, w, h); const rr = rng(4); for (let i = 0; i < 120; i++) { x.fillStyle = ['#8a5a2a', '#6f4a22', '#2a2018', '#4a3a28'][i % 4]; x.beginPath(); x.ellipse(rr() * w, rr() * h, 2 + rr() * 4, 1 + rr() * 3, rr() * 3, 0, 7); x.fill(); } });
      g.add(topBox(4.0, 0.05, 1.15, C.mud, mt, 0, 0.025, 0.925));
      for (let i = 0; i < 7; i++) g.add(ell(0.35 + r() * 0.2, 0.03, 0.12, C.mud, -1.7 + i * 0.57, 0.02, 0.36 + (r() - 0.5) * 0.06, { ink: false }));
      for (let k = 0; k < 6; k++) {
        const cx = -1.7 + k * 0.68 + (r() - 0.5) * 0.2, cz = 0.2 + (r() - 0.5) * 0.3;
        for (let i = 0; i < 5; i++) { const h = 1.05 + r() * 0.5; g.add(cy(0.005, 0.008, h, i % 2 ? C.reed : C.reedDk, cx + (r() - 0.5) * 0.18, h / 2, cz + (r() - 0.5) * 0.18, { seg: 5, rz: (r() - 0.5) * 0.25, rx: (r() - 0.5) * 0.25, t: 0.002 })); }
        if (k % 2 === 0) g.add(ell(0.013, 0.06, 0.013, 0x5a3a22, cx, 1.2 + r() * 0.2, cz, { ink: false }));
      }
      for (let i = 0; i < 9; i++) g.add(cy(0.1 + r() * 0.08, 0.1 + r() * 0.08, 0.004, i % 2 ? 0x5a5a2a : 0x7a6a3a, -1.7 + r() * 3.4, 0.016, -1.3 + r() * 1.3, { seg: 14, ink: false }));
      return g;
    },
  });

  R('stone-hollow', {
    name: '돌을 빼낸 네모난 구덩이', room: RM.pond, kind: 'floor', size: [0.48, 0.045, 0.38],
    desc: '12장 « un creux rectangulaire dans la terre fraîche attestait qu’il y avait eu là, récemment une pierre ». 범인이 그 돌로 장화를 연못 바닥에 가라앉혔다 — 라르상이 이 구덩이로 장화를 ‘찾아낸다’.',
    build: () => {
      const g = grp();
      [-1, 1].forEach((s) => { g.add(bx(0.48, 0.04, 0.06, C.earth, 0, 0.02, s * 0.16)); g.add(bx(0.06, 0.04, 0.26, C.earth, s * 0.21, 0.02, 0)); });
      const bt = tex('hollow', 160, 120, (x, w, h) => { x.fillStyle = '#2e2418'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,130,90,.6)'; x.lineWidth = 2; const r = rng(3); for (let i = 0; i < 10; i++) { x.beginPath(); x.moveTo(r() * w, r() * h); x.quadraticCurveTo(r() * w, r() * h, r() * w, r() * h); x.stroke(); } });
      g.add(topBox(0.36, 0.004, 0.26, 0x2e2418, bt, 0, 0.002, 0, { ink: false }));
      const r = rng(8); for (let i = 0; i < 4; i++) g.add(ell(0.025, 0.012, 0.02, C.earth, -0.2 + r() * 0.4, 0.03, (r() > 0.5 ? 1 : -1) * 0.17, { ink: false }));
      return g;
    },
  });

  R('shoe-prints', {
    name: '말끔한 구두 자국(앞코 뾰족)', room: RM.pond, kind: 'floor', size: [0.45, 0.01, 2.6],
    desc: '9장: 연못가에서 큰 장화 자국이 끊기고 이어지는 « 말끔한 신사 구두 » 자국 — 다르작의 발자국과 똑같다(라르상이 다르작의 발 본으로 맞춘 구두, 27장). 에피네 큰길 쪽 오솔길로. 15장 갤러리 카펫의 진흙 자국도 같은 구두.',
    build: () => {
      const steps = [0, 1, 2, 3].map((i) => ({ kind: 'shoe', L: 0.28, W: 0.095, dx: i % 2 ? 0.07 : -0.07, z: 0.3 + i * 0.68, ang: i % 2 ? 0.05 : -0.05 }));
      const t=trailTex('shoe',2.6,steps,{width: 0.45,seed:9});
      return trailStudy(traceDecal(.45,2.6,t,0,.007,0,PI),'heel',.07,.98,.415);
    },
  });

  R('double-prints', {
    name: '나란히 걸은 두 사람의 발자국', room: RM.pond, kind: 'floor', size: [0.8, 0.01, 2.6],
    desc: '23장 « La double piste »: 투박한 장화(자크)와 말끔한 구두가 나란히 안뜰 → 떡갈나무 숲 → 연못가 → 에피네 큰길로. 말끔한 쪽은 여자치고 길고 큰 마티외 부인의 발(27장) — 한쪽 엄지발가락 크기가 다르다.',
    build: () => {
      const steps = [];
      for (let i=0;i<4;i++)steps.push({kind:'boot',L: 0.29,W: 0.11,dx:-.2+(i%2? 0.07:-.07),right:!!(i%2),intact:true,z: 0.3+i*.68,ang: 0.03});
      for (let i=0;i<5;i++)steps.push({kind:'shoe',L: 0.27,W: 0.085,dx: 0.2+(i%2? 0.06:-.06),right:!!(i%2),z: 0.22+i*.55,ang:-.04});
      return grp(traceDecal(.8,2.6,trailTex('double',2.6,steps,{width: 0.8,seed:12})));
    },
  });

  R('bicycle-track', {
    name: '끌고 간 자전거 바퀴 자국', room: RM.pond, kind: 'floor', size: [0.6, 0.01, 3.0],
    desc: '9장: 연못가에서 에피네 큰길로 가는 오솔길의 얕은 바퀴 자국과 그 옆 구두 자국 — 타지 않고 끌고 갔다(사람이 탔다면 진흙에 깊이 박혔을 것). 고증 추정: 1890년대 공기 타이어(폭 약 4 cm).',
    build: () => {
      const t = tex('bike', 320, 1536, (x, w, h) => {
        x.clearRect(0, 0, w, h);
        x.strokeStyle = 'rgba(30,22,15,.55)'; x.lineWidth = 18; x.beginPath(); x.moveTo(110, h);
        for (let y = h; y >= 0; y -= 40) x.lineTo(110 + Math.sin(y / 180) * 14, y); x.stroke();
        x.strokeStyle = 'rgba(15,10,6,.35)'; x.lineWidth = 3; for (let y = 0; y < h; y += 14) { const xx = 110 + Math.sin(y / 180) * 14; x.beginPath(); x.moveTo(xx - 7, y); x.lineTo(xx + 7, y + 6); x.stroke(); }
        const r=rng(91);
        fleck(x,100,1057,13,36,.05,'#281c1290');
        for(let j=0;j<5;j++){
          x.fillStyle='#c7a16b85';x.fillRect(88+r()*4,1036+j*9,18,1.8);
        }
        for(let i=0;i<4;i++)impression(x,r,{kind:'shoe',dx:230+(i%2?30:-10),z:h-180-i*360,L:140,W:48,right:!!(i%2),ang: 0.05});
      });
      return trailStudy(traceDecal(.6,3,t,0,.007,0,PI),'tyre',.028,1.055,.59);
    },
  });

  function godillot(wet,right) {
    const g = grp(), lc = wet ? 0x2a1d14 : C.leather;
    g.add(bx(0.11, 0.025, 0.3, 0x1c1a18, 0, 0.0125, 0));
    g.add(bx(0.085, 0.03, 0.075, 0x1c1a18, 0, 0.015, -0.11));
    g.add(ell(0.055, 0.05, 0.11, lc, 0, 0.06, 0.04));
    g.add(bx(0.095, 0.08, 0.1, lc, 0, 0.065, -0.085));
    g.add(cy(0.05, 0.055, 0.1, lc, 0, 0.15, -0.07, { seg: 12 }));
    g.add(bx(0.04, 0.09, 0.012, lc, 0, 0.14, -0.02, { rx: -0.3 }));
    // Put studs on the underside, aligned with the plaster impression.
    for(const [u,v] of studs){
      if(right && u===12 && v===51)continue;
      g.add(cy(.0055,.0055,.004,C.steel,u*.00215,.001,-v*.00247,{ink:false,seg:8}));
    }
    for (let i = 0; i < 6; i++) [-1, 1].forEach((s) => g.add(bl(0.0035, C.steel, s * 0.052, 0.006, -0.12 + i * 0.05, { ink: false })));
    if(wet){
      // Anchor each bead to the ellipsoid of the toe even after the
      // right boot has been turned up to display its sole.
      for(const [u,v,s] of [[-.57,.41,.003],[.12,.63,.0036],[.25,.62,.002],[-.32,.23,.004],[.52,.34,.0022]]){
        const y=.059+.05*Math.sqrt(1-u*u-v*v);
        g.add(ell(s,s*.84,s*1.25,0x657576,u*.055,y,.04+v*.11,{ink:false}));
      }
      g.add(ell(.03,.015,.03,C.mud,.02,.03,.1));
    }
    return g;
  }
  R('old-boots', {
    name: '자크의 낡은 징 장화(연못에서 건진 것)', room: RM.pond, kind: 'hand', size: [0.3, 0.2, 0.33],
    desc: '1·11·27장 « une vieille paire de godillots »: 자크가 다락 구석에 버려 두었다가 숯 굽는 친구에게 주려고 손수건에 싸 둔 장화. 라르상이 훔쳐 신고 와 세면실에 벗어 두었다가, 도주 때 연못가에서 벗어 돌로 가라앉힌다. 밑창에 숯가루. 상태: o.wet 면 연못에서 건져 젖고 진흙 묻은 모습(11장 라르상이 던진 것).',
    build: (o = {}) => {
      const a=godillot(!!o.wet,true),b=godillot(!!o.wet,false);
      a.position.x=-.07;b.position.set(.075,0,.01);b.rotation.y=-.25;
      const pair=grp(a,b);
      if(o.wet)pair.addEventListener('added',function recovered(){
        pair.removeEventListener('added',recovered);
        if(pair.userData.spaceEntry||!pair.userData.propDef)return;
        // The original depression is .36 by .26 m. In the isolated
        // examination lay out the removed weight beside the two boots.
        const slab=grp(),r=rng(71);
        const outline=shape([[-.18,-.097],[-.156,-.13],[.128,-.13],[.18,-.104],[.18,.086],[.14,.13],[-.151,.13],[-.18,.106]]);
        const block=extrude(outline,.103,0x70695a,0,.052,0,{rx:-H,t:.0013});
        slab.add(block);
        for(let i=0;i<14;i++)slab.add(ell(.004+r()*.022,.001+r()*.002,.003+r()*.008,i%3?0x4d483d:0x92856a,r()*.29-.145,.103,r()*.2-.1,{ink:false}));
        for(const u of [-.067,-.055,.072]){
          slab.add(tube([[u,-.002,.113],[u,.004,.132],[u,.098,.132],[u,.106,.117],[u,.106,-.119],[u,.095,-.132],[u,.007,-.132],[u,-.002,-.115],[u,-.002,.113]],.0046,0xb49b71,{ink:false,rs:5,seg:42}));
        }
        slab.rotation.y=H;slab.position.set(-.287,0,0);
        fitStudy(pair,slab,()=>{
          a.rotation.x=-H;a.position.set(-.07,.15,.10);
        });
      });
      return pair;
    },
  });

  R('larsan-cane', {
    name: '라르상의 노란 대나무 지팡이', room: RM.pond, kind: 'hand', size: [0.97, 0.03, 0.18],
    desc: '12장 « une grande canne bambou jaune à bec de corbin, ornée d’une bague d’or », 각인 « Cassette, 6 bis, Opéra ». 범행 당일 20시경 다르작 같은 차림(« pardessus mastic, chapeau melon »)의 남자가 산 것. 라르상은 “런던에서 받은 선물”이라 거짓말 — 총 맞은 손을 오므리고 다니려고 산 것(28장).',
    build: () => {
      const g = grp(), y = 0.014;
      g.add(cy(0.0125, 0.011, 0.9, C.bamboo, 0, y, 0, { rz: H, seg: 12 }));
      for (let i = 0; i < 6; i++) g.add(torus(0.0128, 0.0022, 0xa8883a, -0.36 + i * 0.15, y, 0, { ry: H, seg: 14, t: 0.0006 }));
      g.add(cy(0.011, 0.0095, 0.04, C.brassDk, 0.47, y, 0, { rz: H }));
      const it = tex('cane-ring', 512, 48, (x, w, h) => { x.fillStyle = '#c9a34a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,240,190,.4)'; x.fillRect(0, 4, w, 6); x.fillStyle = '#5a4210'; x.font = 'italic 26px Georgia, serif'; x.textAlign = 'center'; x.fillText('Cassette, 6 bis, Opéra', w / 2, 34); });
      g.add(mesh(new THREE.CylinderGeometry(0.0145, 0.0145, 0.026, 24, 1, true), null, -0.43, y, 0, { mat: T.mat(0xffffff, { map: it, side: THREE.DoubleSide }), rz: H, t: 0.0008 }));
      g.add(cy(0.014, 0.0145, 0.12, 0xb08a48, -0.466, y, 0.0, { rx: H, seg: 12 }));
      g.add(ell(0.016, 0.0145, 0.035, 0xb08a48, -0.466, y, 0.07, { rx: 0.2 }));
      g.add(ell(0.015, 0.014, 0.02, 0xb08a48, -0.466, y, -0.062));
      return g;
    },
  });

  // =====================================================================
  // 7. 동종 여관(Auberge du Donjon)
  // =====================================================================
  R('inn-sign', {
    name: '여관 쇠 간판', room: RM.inn, kind: 'wall', size: [0.1, 0.62, 0.97],
    desc: '10장 « Au-dessus de la porte d’entrée, une enseigne de fer gémissait sous le vent d’automne. » 문 위 벽에서 내민 쇠 팔에 매단 철판 간판(양면 « AUBERGE DU DONJON »과 망루 그림). 상태: o.swing 이면 바람에 흔들린 각도.',
    build: (o = {}) => {
      const g = grp(), y = 2.9;
      g.add(bx(0.1, 0.3, 0.02, C.iron, 0, y - 0.05, 0.01));
      g.add(bx(0.03, 0.03, 0.95, C.iron, 0, y, 0.495));
      g.add(tube([[0, y - 0.18, 0.02], [0, y - 0.1, 0.15], [0, y - 0.03, 0.4]], 0.009, C.iron, { seg: 12 }));
      [0.25, 0.75].forEach((z) => g.add(torus(0.02, 0.004, C.iron, 0, y - 0.03, z, { ry: H, seg: 12 })));
      const st = tex('innsign', 320, 216, (x, w, h) => {
        x.fillStyle = '#2f3d2e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8963f'; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16);
        x.fillStyle = '#1a1d18'; x.fillRect(w / 2 - 22, 50, 44, 90); for (let i = 0; i < 4; i++) x.fillRect(w / 2 - 26 + i * 15, 40, 9, 12);
        x.fillStyle = '#d8c48a'; x.textAlign = 'center'; x.font = 'bold 26px Georgia, serif'; x.fillText('AUBERGE', w / 2, 34); x.fillText('DU DONJON', w / 2, 180);
        x.fillStyle = 'rgba(110,70,40,.45)'; const r = rng(6); for (let i = 0; i < 30; i++) x.fillRect(r() * w, r() * h, 3 + r() * 8, 2 + r() * 5);
      });
      const S = grp(); S.position.set(0, y - 0.03, 0.5);
      [-0.25, 0.25].forEach((z) => S.add(bx(0.006, 0.06, 0.006, C.iron, 0, -0.03, z)));
      S.add(faceBox(0.02, 0.42, 0.62, C.iron, { 0: st, 1: st }, 0, -0.27, 0));
      if (o.swing) S.rotation.z = 0.25;
      g.add(S);
      return g;
    },
  });

  R('inn-fireplace', {
    name: '여관 큰 벽난로', room: RM.inn, kind: 'wall', size: [2.4, 2.7, 0.95],
    desc: '10장 « un grand feu de bois flambait dans la cheminée », 선반에 « un grand nombre de pots et de cruches en grès et en faïence ». 서까래가 그을린 2백 년 된 역참 여관. 루르타비유가 여기서 프라이팬과 석쇠를 꺼내 오믈렛과 스테이크를 굽는다. 돌 문설주, 떡갈나무 들보, 회칠 후드, 무쇠 판, 장작 받침, 자재 고리와 솥. 상태: o.lit 이면 불.',
    build: (o = {}) => {
      const g = grp(), W = 2.2;
      [-1, 1].forEach((s) => g.add(bx(0.35, 1.45, 0.75, C.stone, s * (W / 2 - 0.175), 0.725, 0.375)));
      g.add(bx(W + 0.1, 0.25, 0.8, C.oakDk, 0, 1.575, 0.4));
      g.add(bx(W + 0.2, 0.06, 0.3, C.oakDk, 0, 1.73, 0.78));
      g.add(extrude(shape([[-1.15, 0], [1.15, 0], [0.75, 1.0], [-0.75, 1.0]]), 0.7, 0xa89a80, 0, 1.7, 0.35));
      g.add(bx(W - 0.7, 1.45, 0.05, C.soot, 0, 0.725, 0.025));
      g.add(bx(0.6, 0.5, 0.025, C.iron, 0, 0.45, 0.06));
      g.add(bx(W + 0.1, 0.06, 0.95, C.stoneDk, 0, 0.03, 0.475));
      [-0.35, 0.35].forEach((x) => { g.add(cy(0.02, 0.02, 0.3, C.iron, x, 0.21, 0.62)); g.add(bl(0.03, C.iron, x, 0.38, 0.62)); g.add(bx(0.03, 0.03, 0.45, C.iron, x, 0.1, 0.42)); });
      [[-0.15, 0.25], [0.12, -0.2], [0.0, 0.05]].forEach(([dx, ry], i) => g.add(cy(0.06, 0.07, 0.6, C.bark, dx, 0.15 + i * 0.07, 0.42, { rz: H, ry })));
      if (o.lit) { const f = G.PropLib.fire({ w: 0.72, d: 0.34, h: 0.62, kind: 'wood', power: 1.3, back: 0.33, gw: 1.2, gh: 1.0, seed: 3 }); f.position.set(0, 0.09, 0.42); g.add(f); }
      g.add(bx(0.015, 0.75, 0.01, C.iron, 0, 1.1, 0.32));
      g.add(lathe([[0, 0], [0.1, 0.01], [0.14, 0.07], [0.13, 0.16], [0.12, 0.18]], C.iron, 0, 0.5, 0.32));
      g.add(torus(0.13, 0.005, C.iron, 0, 0.7, 0.32, { arc: PI }));
      const r = rng(71);
      for (let i = 0; i < 7; i++) {
        const x = -1.0 + i * 0.33, h = 0.14 + r() * 0.12, gres = i % 2 === 0, c = gres ? C.stoneware : C.faience;
        g.add(lathe([[0, 0], [0.05, 0.005], [0.06, h * 0.5], [0.04, h * 0.85], [0.03, h], [0.035, h + 0.01]], c, x, 1.76, 0.78, { seg: 14 }));
        if (!gres) g.add(torus(0.058, 0.006, 0x3a5a8a, x, 1.76 + h * 0.5, 0.78, { rx: H, ink: false }));
        if (gres) g.add(torus(0.03, 0.006, c, x + 0.05, 1.76 + h * 0.6, 0.78, { arc: PI, rz: -H }));
      }
      g.add(cy(0.12, 0.1, 0.03, C.iron, -0.95, 1.05, 0.77, { rx: H })); g.add(bx(0.025, 0.3, 0.012, C.iron, -0.95, 1.3, 0.77));
      for (let i = 0; i < 6; i++) g.add(bx(0.006, 0.28, 0.006, C.iron, 0.85 + i * 0.04, 1.05, 0.765, { t: 0.001 }));
      [0.92, 1.18].forEach((y) => g.add(bx(0.24, 0.008, 0.008, C.iron, 0.95, y, 0.765)));
      g.add(bx(0.012, 0.3, 0.012, C.iron, 0.95, 1.33, 0.765));
      return g;
    },
  });

  R('inn-table', {
    name: '여관의 두꺼운 나무 탁자', room: RM.inn, kind: 'floor', size: [2.0, 0.76, 0.8],
    desc: '10장 « deux épaisses tables de bois, quelques escabeaux ». 칼자국과 컵 자국이 밴 떡갈나무 탁자. 식대 5프랑을 두고 나온다.',
    build: () => {
      const tt = tex('inntable', 512, 204, (x, w, h) => { x.fillStyle = '#6a4c30'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(40,26,14,.4)'; x.lineWidth = 2; for (let y = 6; y < h; y += 9) { x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + 4, w * 0.6, y - 4, w, y + 2); x.stroke(); } x.strokeStyle = 'rgba(30,20,10,.6)'; const r = rng(17); for (let i = 0; i < 14; i++) { const a = r() * w, b = r() * h; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 20 + r() * 30, b + (r() - 0.5) * 10); x.stroke(); } for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(r() * w, r() * h, 14, 0, 7); x.stroke(); } x.fillStyle = 'rgba(40,26,14,.35)'; x.fillRect(0, 98, w, 3); });
      const g = grp(topBox(2.0, 0.07, 0.8, C.oak, tt, 0, 0.725, 0));
      legs4(g, 2.0, 0.8, 0.69, 0.1, C.oakDk, 0.08);
      g.add(bx(1.6, 0.06, 0.05, C.oakDk, 0, 0.12, 0));
      [-1, 1].forEach((s) => g.add(bx(0.05, 0.06, 0.5, C.oakDk, s * 0.83, 0.12, 0)));
      return g;
    },
  });

  R('escabeau', {
    name: '등받이 없는 의자(에스카보)', room: RM.inn, kind: 'floor', size: [0.4, 0.48, 0.28],
    desc: '10장 « quelques escabeaux ». 다리가 벌어진 떡갈나무 걸상.',
    build: () => {
      const g = grp(bx(0.4, 0.045, 0.28, C.oak, 0, 0.4575, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(cy(0.018, 0.022, 0.46, C.oakDk, sx * 0.15, 0.235, sz * 0.09, { rz: sx * 0.12, rx: -sz * 0.12 })));
      return g;
    },
  });

  R('inn-counter', {
    name: '여관 카운터(시럽·술병)', room: RM.inn, kind: 'floor', size: [2.04, 1.25, 0.6],
    desc: '10장 « un comptoir, où s’alignaient des bouteilles de sirop et d’alcool ». 떡갈나무 판재 카운터, 함석 덧댄 상판, 시럽(석류·박하·편도)과 술(압생트·브랜디·코냑·럼) 병, 작은 잔. 병 라벨은 프랑스어.',
    build: () => {
      const g = grp(bx(2.0, 1.0, 0.55, C.oak, 0, 0.5, 0));
      [-0.72, -0.24, 0.24, 0.72].forEach((x) => g.add(bx(0.42, 0.7, 0.012, C.oakDk, x, 0.48, 0.28)));
      g.add(bx(2.04, 0.03, 0.6, C.zinc, 0, 1.015, 0.01));
      const items = [[0x7a1e2a, 'GRENADINE'], [0x2e6a3a, 'MENTHE'], [0xd8d0c0, 'ORGEAT'], [0x6a8a3a, 'ABSINTHE'], [C.glass, 'EAU-DE-VIE'], [0x7a4a1e, 'COGNAC'], [0x4a2a12, 'RHUM'], [0xc9b44a, 'CITRON']];
      items.forEach(([c, l], i) => bottle(g, -0.85 + i * 0.13, 1.03, -0.16, c, l, 0.15));
      for (let i = 0; i < 4; i++) g.add(cy(0.022, 0.018, 0.06, null, 0.35 + i * 0.07, 1.06, 0.12, { mat: glass(0.45), t: 0.001 }));
      g.add(lathe([[0, 0], [0.05, 0.005], [0.06, 0.06], [0.03, 0.15], [0.018, 0.2], [0.022, 0.21]], null, 0.8, 1.03, 0.08, { mat: glass(0.4), ink: false }));
      return g;
    },
  });

  R('vermouth-chromo', {
    name: '베르무트 컬러 광고지', room: RM.inn, kind: 'wall', size: [0.5, 0.7, 0.012],
    desc: '10장 « Une chromo-réclame, sur le mur, vantait » 새 베르무트. 고증 추정: 1890년대 다색 석판 광고 — 잔을 든 여인, 큰 글씨 « VERMOUTH »(상표는 지어낸 것). 연기에 그을리고 압정 넷으로 고정. 중심 1.65 m.',
    build: () => {
      const t = tex('vermouth', 360, 504, (x, w, h) => {
        const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d8b46a'); gr.addColorStop(1, '#9a3a2a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.fillStyle = '#2a3a4a'; x.beginPath(); x.ellipse(w / 2, 260, 70, 120, 0, 0, 7); x.fill();
        x.fillStyle = '#e8d2b0'; x.beginPath(); x.arc(w / 2, 150, 34, 0, 7); x.fill();
        x.fillStyle = '#5a2a1a'; x.beginPath(); x.ellipse(w / 2, 128, 40, 22, 0, 0, 7); x.fill();
        x.fillStyle = '#c9a34a'; x.beginPath(); x.moveTo(w / 2 + 50, 200); x.lineTo(w / 2 + 80, 200); x.lineTo(w / 2 + 65, 230); x.closePath(); x.fill(); x.fillRect(w / 2 + 63, 230, 4, 26);
        x.textAlign = 'center'; x.fillStyle = '#f2e6c8'; x.strokeStyle = '#1d1a16'; x.lineWidth = 4; x.font = 'bold 54px Georgia, serif'; x.strokeText('VERMOUTH', w / 2, 70); x.fillText('VERMOUTH', w / 2, 70);
        x.font = 'bold 22px Georgia, serif'; x.fillStyle = '#f2e6c8'; x.fillText('LE ROI DES APÉRITIFS', w / 2, 430); x.font = '16px Georgia, serif'; x.fillText('Exiger la marque', w / 2, 462);
        const sm = x.createLinearGradient(0, 0, 0, h); sm.addColorStop(0, 'rgba(40,30,20,.4)'); sm.addColorStop(0.5, 'rgba(40,30,20,.05)'); sm.addColorStop(1, 'rgba(40,30,20,.25)'); x.fillStyle = sm; x.fillRect(0, 0, w, h);
      });
      const g = grp(card(0.5, 0.7, t, 0, 1.65, 0.004));
      [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(bl(0.006, C.brass, a * 0.23, 1.65 + b * 0.33, 0.006, { ink: false }))));
      return g;
    },
  });

  R('cider-set', {
    name: '사과주 병과 토기 잔', room: RM.inn, kind: 'hand', size: [0.23, 0.31, 0.09],
    desc: '10장 « Donnez-moi un verre de cidre, père Mathieu. » 루르타비유와 화자가 마신 조금 시큼한 사과주. 고증 추정: 끈으로 묶은 코르크의 짙은 초록 병과 회색 사암 잔.',
    build: () => {
      const g = grp(lathe([[0, 0], [0.04, 0], [0.042, 0.02], [0.042, 0.17], [0.036, 0.2], [0.016, 0.24], [0.015, 0.28], [0.018, 0.285]], C.glassGreen, -0.01, 0, 0));
      g.add(cy(0.012, 0.012, 0.02, 0xb59a6a, -0.01, 0.295, 0));
      g.add(torus(0.017, 0.0025, 0xc9b89a, -0.01, 0.27, 0, { rx: H, t: 0.0008 }));
      g.add(card(0.05, 0.06, labelTex('CIDRE'), -0.01, 0.1, 0.0425));
      g.add(lathe([[0, 0], [0.04, 0], [0.045, 0.01], [0.042, 0.09], [0.045, 0.1], [0.038, 0.1]], C.stoneware, 0.1, 0, 0));
      g.add(torus(0.025, 0.006, C.stoneware, 0.145, 0.055, 0, { arc: PI, rz: -H }));
      g.add(cy(0.039, 0.039, 0.002, 0xc9a24a, 0.1, 0.085, 0, { ink: false }));
      return g;
    },
  });

  // =====================================================================
  // 8. 숲속 오두막(앙주누 할멈)과 숯 굽는 길
  // =====================================================================
  function roughStoneTex() {
    return tex('roughstone', 384, 384, (x, w, h) => { x.fillStyle = '#5a5246'; x.fillRect(0, 0, w, h); const r = rng(51); for (let i = 0; i < 70; i++) { const c = 100 + Math.floor(r() * 50); x.fillStyle = `rgb(${c},${c - 8},${c - 20})`; x.beginPath(); x.ellipse(r() * w, r() * h, 18 + r() * 22, 12 + r() * 14, r() * 3, 0, 7); x.fill(); } const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(20,18,16,.7)'); gr.addColorStop(0.6, 'rgba(20,18,16,.1)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
  }
  R('hut-hearth', {
    name: '오두막 화덕', room: RM.hut, kind: 'wall', size: [1.5, 2.36, 0.6],
    desc: '고증 추정: 생트주느비에브 숲속 앙주누 할멈의 오두막 — 막돌 뒷벽, 바닥보다 높인 화덕돌, 떡갈나무 들보와 흙벽 후드, 자재 고리에 건 무쇠 솥. 할멈은 넝마 차림으로 지팡이를 짚는다(10장). 상태: o.lit 이면 잔불.',
    build: (o = {}) => {
      const g = grp(frontBox(1.4, 1.5, 0.12, C.stoneDk, roughStoneTex(), 0, 0.75, 0.06));
      g.add(bx(1.4, 0.1, 0.6, C.stone, 0, 0.05, 0.3));
      g.add(bx(1.5, 0.16, 0.2, C.oakDk, 0, 1.38, 0.5));
      g.add(extrude(shape([[-0.75, 0], [0.75, 0], [0.35, 0.9], [-0.35, 0.9]]), 0.55, 0xa8987a, 0, 1.46, 0.3));
      g.add(bx(0.015, 0.7, 0.01, C.iron, 0, 1.1, 0.3));
      g.add(lathe([[0, 0], [0.1, 0.01], [0.14, 0.07], [0.13, 0.16], [0.12, 0.18]], C.iron, 0, 0.36, 0.3));
      g.add(torus(0.125, 0.005, C.iron, 0, 0.54, 0.3, { arc: PI }));
      [[-0.1, 0.4], [0.12, -0.3]].forEach(([dx, ry]) => g.add(cy(0.035, 0.04, 0.45, C.bark, dx, 0.14, 0.32, { rz: H, ry })));
      if (o.lit) { const f = G.PropLib.fire({ w: 0.42, d: 0.22, h: 0.22, kind: 'wood', power: 0.6, sparks: 4, back: 0.19, gw: 0.7, gh: 0.45, seed: 4 }); f.position.set(0, 0.11, 0.32); g.add(f); }   // 잔불: 낮은 불꽃
      return g;
    },
  });

  R('straw-pallet', {
    name: '짚 잠자리(파야스)', room: RM.hut, kind: 'floor', size: [0.86, 0.3, 1.86],
    desc: '고증 추정: 할멈 오두막의 낮은 판자 틀 위 짚 매트와 기운 누더기 담요. 범행 밤 « 신의 짐승 »은 내내 할멈 무릎 위에 있었다(10장).',
    build: () => {
      const g = grp();
      [-1, 1].forEach((s) => { g.add(bx(0.86, 0.12, 0.04, 0x6a5a44, 0, 0.06, s * 0.91)); g.add(bx(0.04, 0.12, 1.78, 0x6a5a44, s * 0.41, 0.06, 0)); });
      g.add(bx(0.78, 0.13, 1.76, 0xb8a882, 0, 0.165, 0));
      const pt = tex('patch', 256, 256, (x, w, h) => { x.fillStyle = '#5a4a3a'; x.fillRect(0, 0, w, h); const r = rng(9); ['#6a5a3a', '#4a4a52', '#7a5a42', '#3a3a32'].forEach((c, i) => { x.fillStyle = c; x.fillRect(r() * w * 0.6, r() * h * 0.6, 60 + r() * 60, 50 + r() * 60); }); x.strokeStyle = 'rgba(20,16,12,.5)'; x.setLineDash([4, 4]); x.lineWidth = 2; x.strokeRect(30, 30, 120, 90); });
      const b = cloth(0.84, 1.2, T.mat(0xffffff, { map: pt, side: THREE.DoubleSide }), 0.06, 9); b.position.set(0, 0.232, 0.25); g.add(b);
      const r = rng(4); for (let i = 0; i < 6; i++) g.add(cy(0.0015, 0.0015, 0.08, C.straw, -0.38 + r() * 0.05, 0.2, -0.8 + r() * 1.6, { rz: H + (r() - 0.5), ink: false }));
      return g;
    },
  });

  R('bete-du-bon-dieu', {
    name: '« 신의 짐승 » — 앙주누 할멈의 큰 고양이', room: RM.hut, kind: 'floor', size: [0.54, 0.69, 0.67],
    desc: '1·7·10장 « la Bête du Bon Dieu! », « si énorme que je ne soupçonnais pas qu’il pût en exister de cette taille », 불어판 « quasiment comme un gros chien basset ». 사건 밤마다 들린 울음은 이 고양이가 아니라 마티외 부인의 흉내(27장). 앉은 자세. 털색은 원작에 없어 짙은 회색 줄무늬로 추정.',
    build: () => {
      const tt = tex('tabby', 256, 128, (x, w, h) => { x.fillStyle = '#5a554e'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(25,22,20,.7)'; for (let i = 0; i < 18; i++) { x.beginPath(); x.ellipse(i * 15, h / 2, 4, h * 0.45, 0.2, 0, 7); x.fill(); } });
      const fur = T.mat(0xffffff, { map: tt });
      const g = grp();
      g.add(ell(0.17, 0.22, 0.26, null, 0, 0.3, -0.05, { mat: fur, rx: -0.35 }));
      g.add(ell(0.14, 0.17, 0.12, C.catLt, 0, 0.3, 0.13));
      g.add(ell(0.12, 0.105, 0.11, null, 0, 0.53, 0.16, { mat: fur }));
      [-1, 1].forEach((s) => {
        g.add(cone(0.04, 0.08, C.cat, s * 0.065, 0.64, 0.15, { rz: -s * 0.25, ry: PI / 4 }));
        g.add(cy(0.035, 0.035, 0.24, null, s * 0.07, 0.12, 0.17, { mat: fur }));
        g.add(ell(0.045, 0.025, 0.06, C.catLt, s * 0.07, 0.025, 0.21));
        g.add(ell(0.12, 0.12, 0.16, null, s * 0.12, 0.12, -0.08, { mat: fur }));
        g.add(glowBall(0.014, 0xc9d14a, s * 0.042, 0.55, 0.255));
        g.add(bx(0.004, 0.018, 0.004, 0x111111, s * 0.042, 0.55, 0.268, { ink: false }));
        [-0.01, 0.01].forEach((dy) => g.add(bx(0.13, 0.0015, 0.0015, 0xe8e2d4, s * 0.09, 0.5 + dy, 0.26, { rz: s * dy * 8, ink: false })));
      });
      g.add(ell(0.05, 0.035, 0.04, C.catLt, 0, 0.5, 0.25));
      g.add(ell(0.012, 0.008, 0.008, 0x3a2a2a, 0, 0.515, 0.29, { ink: false }));
      g.add(tube([[0, 0.06, -0.3], [0.2, 0.04, -0.26], [0.27, 0.035, -0.04], [0.22, 0.035, 0.17], [0.12, 0.035, 0.24]], 0.035, C.cat, { seg: 20 }));
      return g;
    },
  });

  R('agenoux-staff', {
    name: '앙주누 할멈의 지팡이', room: RM.hut, kind: 'hand', size: [1.16, 0.05, 0.06],
    desc: '10장 « habillée de haillons, appuyée sur un bâton ». 손때 묻은 마디진 밤나무 지팡이.',
    build: () => {
      const g = grp(tube([[-0.58, 0.02, 0], [-0.3, 0.022, 0.012], [0, 0.02, -0.006], [0.3, 0.02, 0.01], [0.58, 0.018, 0]], 0.016, C.chestnut, { seg: 24 }));
      const r = rng(2); for (let i = 0; i < 6; i++) g.add(ell(0.02, 0.02, 0.018, C.chestnut, -0.45 + i * 0.18 + r() * 0.05, 0.022, (r() - 0.5) * 0.01));
      g.add(ell(0.026, 0.024, 0.024, 0x5a4026, -0.57, 0.024, 0));
      return g;
    },
  });

  R('hut-table', {
    name: '오두막 탁자(나무 사발·빵)', room: RM.hut, kind: 'floor', size: [1.04, 0.78, 0.64],
    desc: '고증 추정: 다리가 벌어진 거친 판자 탁자, 나무 사발과 숟가락, 빵 껍질, 받침 접시의 몽당초. 할멈은 여관에서 고양이 먹일 찌꺼기를 구걸한다(10장).',
    build: () => {
      const g = grp(bx(1.0, 0.05, 0.6, 0x7a6a52, 0, 0.695, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(cy(0.025, 0.03, 0.68, 0x5a4a38, sx * 0.4, 0.345, sz * 0.22, { rz: sx * 0.08, rx: -sz * 0.08 })));
      g.add(lathe([[0, 0], [0.05, 0], [0.07, 0.03], [0.075, 0.05], [0.07, 0.052]], C.chestnut, -0.2, 0.72, 0.0, { seg: 16 }));
      g.add(bx(0.13, 0.006, 0.015, C.beech, -0.05, 0.725, 0.12, { ry: 0.4 })); g.add(ell(0.02, 0.006, 0.014, C.beech, 0.0, 0.726, 0.145));
      g.add(ell(0.08, 0.03, 0.05, 0xa8743a, 0.2, 0.735, -0.1));
      g.add(cy(0.05, 0.04, 0.012, C.faience, 0.35, 0.726, 0.12)); g.add(cy(0.012, 0.012, 0.04, C.wax, 0.35, 0.752, 0.12));
      return g;
    },
  });

  R('charcoal-path', {
    name: '숯 굽는 마을의 검은 길(숯가루)', room: RM.hut, kind: 'floor', size: [1.75, 0.6, 4.0],
    desc: '10장: 숲속 숯 굽는 사람들의 오두막 옆, 그을음으로 검은 좁은 길 — 범인의 장화 밑창 검은 가루가 여기서 왔다(에피네에서 글랑디에로 바로 오는 지름길). 바퀴 홈, 숯 덩이, 숯 자루.',
    build: () => {
      const t=tex('sootpath',448,1280,(x,w,h)=>{
        // Wheel ruts meet at the same points along adjacent sections.
        const r=rng(16);
        for(let y=0;y<h;y+=2){
          const inset=23+9*Math.sin(y*2*PI/h)+9*Math.sin(y*8*PI/h)+r()*8;
          const g=x.createLinearGradient(0,0,w,0);
          g.addColorStop(0,'#1e191200');g.addColorStop(.16,'#393631e8');
          g.addColorStop(.78,'#302f2cf7');g.addColorStop(1,'#16151400');
          x.fillStyle=g; x.fillRect(inset,y,w-2*inset,2);
        }
        for(const u of [118,w-118]){
          x.beginPath();
          for(let j=0;j<=64;j++)x.lineTo(u+Math.sin(j*PI/16)*5,j*h/64);
          for(const [weight,color] of [[29,'#978d78a0'],[18,'#0c0c0bea'],[7,'#1a1715']]){
            x.lineWidth=weight;x.strokeStyle=color;x.stroke();
          }
        }
        for(let i=0;i<4300;i++){
          const u=r()*w,v=r()*h,sz=1+r()**4*8;
          const inRut=Math.abs(Math.abs(u-w*.5)-(w*.5-118))<15;
          fleck(x,u,v,sz,.55*sz,r()*PI,inRut?'#63544170':'#100f0ed2');
          if(!inRut&&sz>4)fleck(x,u,v-1,sz*.66,sz*.23,-.5,'#a49f96b0');
        }
      });
      const g=grp(traceDecal(1.4,4,t,-.17,.005));
      const r = rng(22); for (let i = 0; i < 10; i++) g.add(bx(0.03 + r() * 0.04, 0.025, 0.03 + r() * 0.03, 0x161412, -0.7 + r() * 1.1, 0.0125, -1.8 + r() * 3.6, { ry: r() * 3 }));
      g.add(ell(0.25, 0.28, 0.2, 0x6a5a42, 0.58, 0.28, 1.2));
      g.add(cy(0.06, 0.1, 0.08, 0x6a5a42, 0.58, 0.58, 1.2)); g.add(torus(0.065, 0.008, 0xb8a882, 0.58, 0.56, 1.2, { rx: H }));
      return g;
    },
  });

  // =====================================================================
  // 9. 성 2층 갤러리(오른쪽·꺾인·왼쪽 갤러리, 층계참, 마틸드의 처소)
  // =====================================================================
  R('gallery-runner', {
    name: '갤러리 왁스 마루와 좁은 카펫', room: RM.gallery, kind: 'floor', size: [2.2, 0.03, 3.0],
    desc: '14장 « Un tapis étroit, jeté sur le parquet ciré, qui luisait comme une glace, étouffait le bruit de nos pas. » 고증 추정: 루이 14세 때 다시 지은 본채에 맞춘 빗살(point de Hongrie) 떡갈나무 마루와 붉은 카펫, 2.2×3.0 m 구간. 상태: o.mud 면 15장 « des traces de pas ont apporté la boue du dehors » — 마틸드 방 쪽(-z)으로만 난 진흙 구두 자국.',
    build: (o = {}) => {
      const pt = tex('parquet', 512, 512, (x, w, h) => {
        x.fillStyle = '#4a321c'; x.fillRect(0, 0, w, h); const r = rng(3);
        for (let row = -2; row < 18; row++) for (let col = -1; col < 10; col++) [1, -1].forEach((dir) => { x.save(); x.translate(col * 64 + dir * 14, row * 36 + (col % 2) * 18); x.rotate(dir * PI / 4); x.fillStyle = r() < 0.5 ? '#8a6238' : '#7a5530'; x.fillRect(-36, -9, 70, 16); x.restore(); });
        const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0.3, 'rgba(255,240,210,0)'); gr.addColorStop(0.5, 'rgba(255,240,210,.18)'); gr.addColorStop(0.7, 'rgba(255,240,210,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      });
      const rt = tex('runner', 128, 512, (x, w, h) => {
        x.fillStyle = '#7a2e2a'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f3354'; x.fillRect(0, 0, 14, h); x.fillRect(w - 14, 0, 14, h);
        x.fillStyle = '#b8963f'; x.fillRect(18, 0, 3, h); x.fillRect(w - 21, 0, 3, h);
        for (let y = 30; y < h; y += 64) { x.fillStyle = '#5a2220'; x.beginPath(); x.moveTo(w / 2, y - 24); x.lineTo(w / 2 + 26, y); x.lineTo(w / 2, y + 24); x.lineTo(w / 2 - 26, y); x.fill(); x.fillStyle = '#b8963f'; x.beginPath(); x.arc(w / 2, y, 5, 0, 7); x.fill(); }
      });
      const g = grp(topBox(2.2, 0.02, 3.0, C.oak, pt, 0, 0.01, 0));
      g.add(topBox(0.9, 0.006, 3.0, C.carpet, rt, 0, 0.023, 0, { t: 0.002 }));
      if (o.mud) {
        const steps = [0, 1, 2, 3].map((i) => ({ kind: 'shoe', L: 0.28, W: 0.095, dx: i % 2 ? 0.07 : -0.07, z: 0.4 + i * 0.7 }));
        g.add(traceDecal(.5,3,trailTex('galmud',3,steps,{soil:'rug',seed:14}),0,.027,0));
      }
      return g;
    },
  });

  R('reflector-lamp', {
    name: '갤러리 반사경 램프', room: RM.gallery, kind: 'wall', size: [0.32, 0.33, 0.25],
    desc: '15장 « une lampe à réflecteur l’éclaire parfaitement » — 갤러리 모퉁이를 대낮처럼 밝혀 숨을 곳이 없음을 보여 준다. 고증 추정: 벽 받침에 얹은 석유램프와 뒤의 은빛 오목 반사판. 2.0 m 높이. 상태: o.lit 이면 켜짐(밤 장면).',
    build: (o = {}) => {
      const g = grp(), y = 2.0;
      g.add(bx(0.1, 0.16, 0.015, C.brassDk, 0, y, 0.0075));
      g.add(lathe([[0, 0], [0.08, 0.01], [0.14, 0.035], [0.16, 0.05]], null, 0, y + 0.07, 0.02, { mat: o.lit ? new THREE.MeshBasicMaterial({ color: 0xf2e6c6, side: THREE.DoubleSide }) : T.mat(C.silver, { side: THREE.DoubleSide }), rx: H, seg: 24 }));
      g.add(bx(0.02, 0.02, 0.18, C.brassDk, 0, y - 0.05, 0.11));
      g.add(torus(0.05, 0.006, C.brass, 0, y - 0.05, 0.2, { rx: H }));
      g.add(lathe([[0, 0], [0.045, 0.01], [0.05, 0.05], [0.03, 0.08], [0, 0.085]], C.brass, 0, y - 0.07, 0.2));
      g.add(cy(0.02, 0.022, 0.03, C.brass, 0, y + 0.03, 0.2));
      g.add(lathe([[0.016, 0], [0.022, 0.03], [0.026, 0.06], [0.016, 0.1], [0.014, 0.15]], null, 0, y + 0.045, 0.2, { mat: glass(0.25), ink: false }));
      if (o.lit) { g.add(flame(0, y + 0.06, 0.2, 1.4)); g.add(glowBall(0.06, 0xffe0a0, 0, y + 0.08, 0.12, 0.18)); }
      return g;
    },
  });

  R('gallery-fauteuil', {
    name: '갤러리 모퉁이 안락의자(루이 13세 ‘양 뼈’ 다리)', room: RM.gallery, kind: 'floor', size: [0.66, 1.17, 0.62],
    desc: '15장 « trois fauteuils et quelques tableaux pendus aux murs » — 루르타비유가 의자를 옮기고 그림을 들춰 봐도 아무도 없다. 고증 추정: 루이 13세풍 높은 등받이 안락의자 — 다리와 팔받침이 바로 ‘양 뼈(os de mouton)’라 불리는 S자 곡선, H자 버팀대, 호두나무와 붉은 벨벳, 놋쇠 징.',
    build: () => {
      const g = grp(), w = 0.62, d = 0.55, sh = 0.46, c = C.walnut, v = C.velvetRed;
      g.add(bx(w + 0.02, 0.06, d + 0.02, c, 0, sh - 0.08, 0));
      g.add(bx(w, 0.1, d, v, 0, sh, 0));
      for (let i = 0; i < 9; i++) g.add(bl(0.006, C.brass, -w / 2 + 0.05 + i * (w - 0.1) / 8, sh - 0.03, d / 2 + 0.003, { ink: false }));
      [-1, 1].forEach((s) => g.add(bx(0.045, 1.15, 0.045, c, s * (w / 2 - 0.0), 0.575, -d / 2 + 0.02)));
      g.add(bx(w - 0.04, 0.62, 0.08, v, 0, 0.84, -d / 2 + 0.04));
      g.add(bx(w + 0.04, 0.05, 0.05, c, 0, 1.145, -d / 2 + 0.02));
      [-1, 1].forEach((s) => {
        const x = s * (w / 2 - 0.02), z0 = d / 2 - 0.04;
        g.add(tube([[x, 0.38, z0], [x, 0.28, z0 + 0.05], [x, 0.17, z0 - 0.02], [x, 0.06, z0 + 0.03], [x, 0.02, z0 + 0.03]], 0.022, c, { seg: 16 }));
        g.add(tube([[x, sh + 0.04, z0 - 0.02], [x, 0.58, z0 + 0.03], [x, 0.7, z0 - 0.04]], 0.018, c, { seg: 12 }));
        g.add(tube([[x, 0.7, z0 - 0.02], [x, 0.73, 0.0], [x, 0.72, -d / 2 + 0.05]], 0.02, c, { seg: 12 }));
        g.add(bl(0.025, c, x, 0.71, z0 + 0.0));
        g.add(cy(0.015, 0.015, d - 0.04, c, x, 0.1, 0, { rx: H }));
      });
      g.add(cy(0.015, 0.015, w - 0.04, c, 0, 0.1, 0, { rz: H }));
      return g;
    },
  });

  R('gallery-painting', {
    name: '갤러리 벽의 초상화', room: RM.gallery, kind: 'wall', size: [0.98, 1.0, 0.07],
    desc: '15장 « quelques tableaux pendus aux murs » — 들춰 봐도 비밀문은 없다. 고증 추정: 금박 틀에 넣은 17세기 영주 초상(어두운 니스). 줄로 걸었다. 중심 1.95 m. 상태: o.lifted 면 아래쪽을 들어 뒤를 확인한 모습.',
    build: (o = {}) => {
      const g = grp(), pw = 0.98, ph = 0.78, yc = 1.95;
      const P = grp(); P.position.set(0, yc + ph / 2, 0);
      [-1, 1].forEach((s) => { P.add(bx(pw, 0.08, 0.06, C.gilt, 0, -ph / 2 + s * (ph / 2 - 0.04), 0.03)); P.add(bx(0.08, ph - 0.16, 0.06, C.gilt, s * (pw / 2 - 0.04), -ph / 2, 0.03)); });
      [-1, 1].forEach((s) => { P.add(bx(pw - 0.16, 0.02, 0.02, 0x8a6e2e, 0, -ph / 2 + s * (ph / 2 - 0.09), 0.05)); P.add(bx(0.02, ph - 0.2, 0.02, 0x8a6e2e, s * (pw / 2 - 0.09), -ph / 2, 0.05)); });
      const pt = tex('portrait', 256, 192, (x, w, h) => {
        const gr = x.createRadialGradient(w / 2, h * 0.4, 10, w / 2, h / 2, w * 0.7); gr.addColorStop(0, '#5a4630'); gr.addColorStop(1, '#1e1610'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.fillStyle = '#16120e'; x.beginPath(); x.ellipse(w / 2, h * 0.95, 80, 70, 0, 0, 7); x.fill();
        x.fillStyle = '#d8cfbc'; x.beginPath(); x.ellipse(w / 2, h * 0.62, 44, 12, 0, 0, 7); x.fill();
        x.fillStyle = '#b08a6a'; x.beginPath(); x.ellipse(w / 2, h * 0.42, 24, 30, 0, 0, 7); x.fill();
        x.fillStyle = '#2a1e14'; x.beginPath(); x.ellipse(w / 2, h * 0.3, 30, 18, 0, 0, 7); x.fill();
        x.fillStyle = 'rgba(200,170,90,.15)'; x.fillRect(0, 0, w, h);
      });
      P.add(card(pw - 0.16, ph - 0.16, pt, 0, -ph / 2, 0.03));
      if (o.lifted) { P.rotation.x = -0.35; P.rotation.z = 0.08; }
      g.add(P);
      const ln = Math.hypot(0.4, 0.2), an = Math.atan2(0.2, 0.4);
      g.add(bx(ln, 0.005, 0.005, 0x8a7a5a, -0.2, yc + ph / 2 + 0.1, 0.005, { rz: an, t: 0.001 }));
      g.add(bx(ln, 0.005, 0.005, 0x8a7a5a, 0.2, yc + ph / 2 + 0.1, 0.005, { rz: -an, t: 0.001 }));
      g.add(bx(0.03, 0.03, 0.015, C.brass, 0, yc + ph / 2 + 0.205, 0.0075));
      return g;
    },
  });

  function drape(w, h, mat, folds) {
    const geo = new THREE.PlaneGeometry(w, h, Math.max(8, folds * 4), 4), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + 0.5; p.setZ(i, (Math.sin(u * folds * 2 * PI) * 0.5 + 0.5) * 0.06); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; T.ink(m, 0.004, false); return m;
  }
  R('gallery-window', {
    name: '갤러리 높은 창(커튼과 커튼 끈)', room: RM.gallery, kind: 'wall', size: [2.19, 3.78, 0.27],
    desc: '14·15·21장: 북쪽 정면의 높은 창들. 동쪽 끝 창(2번, 자크) 아래에만 « une sorte de contrefort » 가 있어 뛰어내릴 수 있다. 꺾인 갤러리 끝 창(5번)에서 약 1 m 아래가 테라스(불 « À un mètre environ »). 21장 신호: 벽장 옆 창의 커튼 끈을 풀어 밝은 사각형을 그늘 사각형으로 바꾼다. 고증 추정: 작은 유리칸 여닫이(1.35×3.0 m, 창턱 0.55 m), 다마스크 커튼, 묶음 끈과 술. 상태: o.curtain 커튼이 내려 창을 가림, o.open 유리창이 열림(5번 창).',
    build: (o = {}) => {
      const g = grp(), ww = 1.35, wh = 3.0, y0 = 0.55, yc = y0 + wh / 2;
      g.add(bx(ww + 0.2, 0.1, 0.05, C.plaster, 0, y0 + wh + 0.05, 0.025));
      [-1, 1].forEach((s) => g.add(bx(0.1, wh, 0.05, C.plaster, s * (ww / 2 + 0.05), yc, 0.025)));
      g.add(bx(ww + 0.24, 0.05, 0.12, C.oak, 0, y0 - 0.025, 0.06));
      [-1, 1].forEach((s) => {
        const L = grp(), lw = ww / 2, cx = -s * lw / 2; L.position.set(s * ww / 2, 0, 0.04);
        L.add(bx(lw, 0.06, 0.04, C.plaster, cx, y0 + 0.03, 0)); L.add(bx(lw, 0.06, 0.04, C.plaster, cx, y0 + wh - 0.03, 0));
        L.add(bx(0.05, wh, 0.04, C.plaster, -s * 0.025, yc, 0)); L.add(bx(0.05, wh, 0.04, C.plaster, -s * (lw - 0.025), yc, 0));
        L.add(bx(0.02, wh - 0.1, 0.03, C.plaster, cx, yc, 0));
        [1, 2, 3, 4].forEach((k) => L.add(bx(lw - 0.08, 0.02, 0.03, C.plaster, cx, y0 + k * wh / 5, 0)));
        L.add(new THREE.Mesh(new THREE.BoxGeometry(lw - 0.08, wh - 0.1, 0.004), glass(0.18)).translateX(cx).translateY(yc));
        if (s > 0) { L.add(cy(0.008, 0.008, wh - 0.1, C.brass, -lw + 0.035, yc, 0.03)); L.add(bx(0.02, 0.12, 0.02, C.brass, -lw + 0.05, 1.4, 0.05)); }
        if (o.open) L.rotation.y = s * 1.35;
        g.add(L);
      });
      const py = y0 + wh + 0.22;
      g.add(cy(0.02, 0.02, ww + 0.7, C.gilt, 0, py, 0.15, { rz: H }));
      [-1, 1].forEach((s) => g.add(bl(0.04, C.gilt, s * (ww / 2 + 0.38), py, 0.15)));
      const dm = tex('damask', 128, 256, (x, w, h) => { x.fillStyle = '#5a2a24'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(150,90,50,.35)'; for (let y = 20; y < h; y += 50) for (let xx = 16; xx < w; xx += 48) { x.beginPath(); x.ellipse(xx, y, 10, 18, 0, 0, 7); x.fill(); } });
      const dmat = T.mat(0xffffff, { map: dm, side: THREE.DoubleSide });
      [-1, 1].forEach((s) => {
        const dw = o.curtain ? ww / 2 + 0.3 : 0.42, cx = o.curtain ? s * (dw / 2 - 0.02) : s * (ww / 2 + 0.2);
        const d = drape(dw, py - 0.05, dmat, o.curtain ? 6 : 3); d.position.set(cx, (py - 0.05) / 2 + 0.03, 0.1); g.add(d);
        for (let i = 0; i < 4; i++) g.add(torus(0.025, 0.004, C.gilt, cx - dw / 2 + 0.05 + i * (dw - 0.1) / 3, py - 0.02, 0.15, { seg: 12 }));
        if (!o.curtain) { g.add(torus(0.12, 0.008, 0xb8963f, cx, 1.2, 0.14, { rx: H, seg: 16 })); g.add(cy(0.015, 0.03, 0.12, 0xb8963f, cx + s * 0.13, 1.1, 0.16)); }
      });
      return g;
    },
  });

  R('stair-balustrade', {
    name: '큰 계단 층계참 난간', room: RM.gallery, kind: 'floor', size: [3.04, 1.03, 0.25],
    desc: '14장: 웅장한 계단 → 2층 층계참 → 좌우 날개로 갈리는 갤러리. 교수가 선 3번 자리(딸의 대기실 문 근처). 고증 추정: 루이 14세풍 연철 소용돌이 난간, 돌 디딤판 위 떡갈나무 손잡이. 3 m 구간.',
    build: () => {
      const g = grp(bx(3.0, 0.12, 0.25, C.stone, 0, 0.06, 0));
      g.add(bx(3.04, 0.06, 0.09, C.oak, 0, 1.0, 0));
      [0.16, 0.95].forEach((y) => g.add(bx(3.0, 0.02, 0.02, C.iron, 0, y, 0)));
      [-1.5, -0.5, 0.5, 1.5].forEach((x) => g.add(bx(0.025, 0.8, 0.025, C.iron, x, 0.555, 0)));
      [-1, 0, 1].forEach((p) => {
        const cx = p * 1.0;
        g.add(torus(0.15, 0.008, C.iron, cx, 0.555, 0, { seg: 24 }));
        g.add(torus(0.05, 0.008, C.iron, cx, 0.555, 0, { seg: 16 }));
        [-1, 1].forEach((s) => [0.32, 0.79].forEach((y, j) => g.add(torus(0.14, 0.008, C.iron, cx + s * 0.33, y, 0, { arc: PI, rz: (j ? PI : 0) + (s > 0 ? 0 : 0), seg: 16 }))));
        [-1, 1].forEach((s) => g.add(bx(0.016, 0.79, 0.016, C.iron, cx + s * 0.18, 0.555, 0)));
      });
      return g;
    },
  });

  R('mathilde-desk', {
    name: '마틸드의 작은 책상(보뇌르 뒤 주르)', room: RM.gallery, kind: 'floor', size: [0.85, 1.17, 0.5],
    desc: '15장 « L’homme est là, assis au petit bureau de Mlle Stangerson » — 붉은 수염의 사내가 촛불 아래 편지를 쓴다(세 번째 밀회 요구). 24장 마틸드는 이 책상 위로 « à moitié renversée » 된 채 발견되고, 옆 바닥에 도둑맞은 서류 꾸러미. 고증 추정: 나폴레옹 3세풍 자단 보뇌르 뒤 주르, 금동 장식. 상태: o.letter 면 편지, o.lit 면 촛불 켜짐.',
    build: (o = {}) => {
      const g = grp(), W = 0.85, D = 0.48, top = 0.74, c = C.rosewood;
      g.add(bx(W, 0.025, D, c, 0, top - 0.0125, 0));
      g.add(topBox(W - 0.1, 0.002, D - 0.2, 0x3a2a22, leatherTex(), 0, top + 0.001, 0.07, { ink: false }));
      g.add(bx(W - 0.04, 0.1, D - 0.04, c, 0, top - 0.075, 0));
      g.add(bx(0.4, 0.07, 0.01, c, 0, top - 0.075, D / 2 - 0.015)); g.add(torus(0.02, 0.003, C.gilt, 0, top - 0.08, D / 2 - 0.006, { arc: PI, rz: PI }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const x = sx * (W / 2 - 0.04), z = sz * (D / 2 - 0.04);
        g.add(tube([[x, top - 0.12, z], [x + sx * 0.025, top - 0.3, z + sz * 0.025], [x - sx * 0.005, 0.15, z - sz * 0.005], [x + sx * 0.008, 0.03, z + sz * 0.008]], 0.018, c, { seg: 14 }));
        g.add(bl(0.02, C.gilt, x + sx * 0.008, 0.02, z + sz * 0.008));
      });
      g.add(bx(W - 0.04, 0.4, 0.2, c, 0, top + 0.2, -D / 2 + 0.1));
      [-1, 1].forEach((s) => { g.add(bx(0.36, 0.3, 0.01, c, s * 0.2, top + 0.2, -D / 2 + 0.205)); g.add(bx(0.32, 0.26, 0.004, C.gilt, s * 0.2, top + 0.2, -D / 2 + 0.211, { ink: false })); g.add(bx(0.3, 0.24, 0.004, c, s * 0.2, top + 0.2, -D / 2 + 0.213, { ink: false })); });
      g.add(bx(W - 0.04, 0.03, 0.006, C.gilt, 0, top + 0.415, -D / 2 + 0.2)); g.add(bx(0.006, 0.03, 0.2, C.gilt, -(W / 2 - 0.02), top + 0.415, -D / 2 + 0.1)); g.add(bx(0.006, 0.03, 0.2, C.gilt, W / 2 - 0.02, top + 0.415, -D / 2 + 0.1));
      g.add(cy(0.02, 0.022, 0.04, null, 0.28, top + 0.022, -0.02, { mat: glass(0.5) })); g.add(cy(0.018, 0.018, 0.008, C.silver, 0.28, top + 0.046, -0.02));
      g.add(cy(0.003, 0.0025, 0.16, 0x1a1a1a, 0.18, top + 0.006, 0.08, { rz: H, ry: 0.5 }));
      if (o.letter) g.add(card(0.21, 0.27, letterTex(), -0.12, top + 0.004, 0.08, { rx: -H, rz: 0.12 }));
      const cs = candlestickModel(!!o.lit); cs.position.set(0.3, top, 0.14); g.add(cs);
      return g;
    },
  });
  function letterTex() { return tex('letter-full', 256, 330, (x, w, h) => { paperBg(x, w, h, '#efe9db', 0.12); scrawl(x, 24, 50, w - 48, 13, 20, '#20283a', 7); }); }

  R('binocle', {
    name: '원시용 코안경(binocle de presbyte)', room: RM.gallery, kind: 'hand', size: [0.08, 0.01, 0.06],
    desc: '14·27장: 루르타비유 방 탁자에서 발견된 « un binocle », « binocle de presbyte ». 갤러리 사건 밤 라르상이 마틸드의 책상에서 편지를 쓰다 떨어뜨린 것을 문지기 부인이 « Dans la rainure du parquet ! »(마루 틈새에서) 찾았다 — 라르상을 범인과 묶는 물증. 강철 C자 스프링 코걸이, 볼록 렌즈, 검은 비단 끈. 상태: o.groove 면 마루 틈에 끼어 있는 모습.',
    build: (o = {}) => {
      const b = grp(), y = 0.004;
      [-1, 1].forEach((s) => {
        b.add(mesh(new THREE.TorusGeometry(0.017, 0.0009, 6, 28).scale(1, 0.8, 1), C.steel, s * 0.022, y, 0, { rx: H, t: 0.0005 }));
        b.add(mesh(new THREE.SphereGeometry(1, 16, 8).scale(0.017, 0.0022, 0.0136), null, s * 0.022, y, 0, { mat: glass(0.4, 0xd8e4e0), ink: false }));
        b.add(ell(0.003, 0.002, 0.006, 0x6a4a2a, s * 0.006, y, 0.006, { ink: false }));
      });
      b.add(torus(0.006, 0.0008, C.steel, 0, y, -0.006, { arc: PI, rx: -H, t: 0.0005 }));
      b.add(torus(0.0025, 0.0006, C.steel, -0.04, y, 0, { rx: H, t: 0.0004 }));
      b.add(tube([[-0.042, y, 0.002], [-0.048, 0.0015, 0.02], [-0.03, 0.0015, 0.035], [0.0, 0.0015, 0.04], [0.03, 0.0015, 0.045]], 0.0007, 0x111111, { ink: false, seg: 20 }));
      if (!o.groove) return b;
      const g = grp();
      [-0.065, 0.0, 0.065].forEach((z) => g.add(bx(0.2, 0.012, 0.06, C.oak, 0, 0.006, z)));
      b.position.set(0, 0.006, 0.0325); b.rotation.z = 0.25; g.add(b);
      return g;
    },
  });

  R('ladder', {
    name: '망루 헛간의 사다리', room: RM.gallery, kind: 'floor', size: [0.61, 6.5, 0.09],
    desc: '14·15장: 망루 1층 헛간(자크와 정원사의 사다리 보관)에서 사라져 « une échelle appuyée contre les corbeaux qui soutenaient la terrasse ». 루르타비유가 마틸드 침실 창(4번) 밑으로 옮겨 오르다 « 벽을 긁으며 » 넘어진다(16장). 고증 추정: 밤나무 사다리 6.5 m, 위로 좁아짐, 발에 진흙. 상태: o.lying 이면 넘어져 누운 모습.',
    build: (o = {}) => {
      const g = grp(), Lh = 6.5;
      [-1, 1].forEach((s) => g.add(bx(0.06, Lh, 0.09, C.chestnut, s * 0.25, Lh / 2, 0, { rz: s * 0.008 })));
      for (let i = 0; i < 23; i++) { const y = 0.25 + i * 0.28, half = 0.27 - (y / Lh) * 0.05; g.add(cy(0.016, 0.016, half * 2, C.chestnut, 0, y, 0, { rz: H, seg: 8 })); }
      [-1, 1].forEach((s) => g.add(bx(0.065, 0.15, 0.095, C.mud, s * 0.252, 0.075, 0, { ink: false })));
      return o.lying ? topple(g, Lh, 0.09, 1) : g;
    },
  });

  R('red-beard', {
    name: '가짜 붉은 수염과 가발', room: RM.gallery, kind: 'hand', size: [0.28, 0.06, 0.42],
    desc: '16·17장: 긴 머리, 무성한 턱수염, 큰 구레나룻, 붉은색 — 라르상 “수염과 머리가 너무 많다”. 교차점에 2초 먼저 닿은 범인이 꺾인 갤러리에서 떼어 주머니에 넣은 변장(27장). 망사 받침에 심은 붉은 털.',
    build: () => {
      const g = grp(), rc = 0x8a3a1e, rd = 0x6a2a14;
      for (let i = 0; i < 10; i++) { const a = PI * (0.08 + 0.84 * i / 9); g.add(ell(0.035, 0.022 + (i % 3) * 0.004, 0.045, i % 2 ? rc : rd, Math.cos(a) * 0.08, 0.025, 0.06 + Math.sin(a) * 0.08)); }
      [-1, 1].forEach((s) => { g.add(ell(0.03, 0.015, 0.012, rc, s * 0.028, 0.03, 0.03, { rz: s * 0.2 })); g.add(ell(0.025, 0.02, 0.06, rd, s * 0.1, 0.02, -0.0)); });
      g.add(ell(0.11, 0.003, 0.09, 0xd8cfc0, 0, 0.003, 0.08, { ink: false }));
      g.add(mesh(new THREE.SphereGeometry(0.085, 16, 8, 0, PI * 2, 0, PI / 2).scale(1, 0.55, 1), rd, 0, 0, -0.1));
      for (let i = 0; i < 8; i++) { const a = PI * (0.9 + i * 0.17); g.add(tube([[Math.cos(a) * 0.06, 0.02, -0.1 + Math.sin(a) * 0.06], [Math.cos(a) * 0.1, 0.012, -0.1 + Math.sin(a) * 0.1], [Math.cos(a + 0.2) * 0.14, 0.008, -0.1 + Math.sin(a + 0.2) * 0.13]], 0.008, i % 2 ? rc : rd, { seg: 8 })); }
      return g;
    },
  });

  R('gourdin', {
    name: '굵은 막대기', room: RM.gallery, kind: 'hand', size: [0.85, 0.06, 0.06],
    desc: '15장 « Je prends un gros gourdin » — 루르타비유의 유일한 무기. 라르상이 “내 권총을 가져가고 막대기를 달라”며 바꿔 든다(신뢰 연출). 마디진 굵은 막대.',
    build: () => {
      const g = grp(lathe([[0, 0], [0.016, 0.01], [0.018, 0.3], [0.022, 0.6], [0.03, 0.78], [0.028, 0.84], [0, 0.85]], C.chestnut, -0.425, 0.03, 0, { rz: -H, seg: 12 }));
      const r = rng(5); for (let i = 0; i < 5; i++) g.add(ell(0.012, 0.012, 0.01, 0x5a4026, -0.3 + i * 0.15, 0.03 + (r() - 0.5) * 0.02, 0.017 * (i % 2 ? 1 : -1)));
      return g;
    },
  });

  R('threat-letter', {
    name: '책상 위의 편지(세 번째 밀회 요구)', room: RM.gallery, kind: 'hand', size: [0.21, 0.025, 0.26],
    desc: '16·17·29장: 붉은 수염의 사내가 마틸드의 작은 책상에서 쓰고 두고 간 편지 — 만나지 않으면 아버지의 서류를 태우겠다는 협박. 마틸드가 챙겨 사라진다. 원문에 글이 없어 읽히지 않는 필기체로 그렸다. 세 겹으로 접은 편지지.',
    build: () => {
      const slice = (i) => tex('threat-' + i, 256, 110, (x, w, h) => { x.save(); x.translate(0, -i * h); paperBg(x, w, h * 3, '#efe9db', 0.12); scrawl(x, 24, 40, w - 48, 15, 20, '#20283a', 13); x.restore(); x.fillStyle = 'rgba(0,0,0,.06)'; x.fillRect(0, i ? 0 : h - 2, w, 2); });
      const a = 0.25, g = grp(card(0.21, 0.09, slice(1), 0, 0.002, 0, { rx: -H }));
      g.add(card(0.21, 0.09, slice(0), 0, 0.002 + 0.045 * Math.sin(a), -0.045 - 0.045 * Math.cos(a), { rx: -H + a }));
      g.add(card(0.21, 0.09, slice(2), 0, 0.002 + 0.045 * Math.sin(a), 0.045 + 0.045 * Math.cos(a), { rx: -H - a }));
      return g;
    },
  });

  R('glass-closet', {
    name: '랜스 방 옆 삼각 벽장(유리칸 문)', room: RM.gallery, kind: 'wall', size: [0.84, 2.12, 0.1],
    desc: '20·21장 « petit cabinet noir triangulaire », 문은 « garnie de carreaux non dépolis ». 왼쪽 날개 갤러리 끝 랜스 방 문(« juste en face de la fenêtre « est » ») 왼편 벽 굴곡에 있다. 11월 2일 밤 화자의 감시 자리. 상태: o.open.',
    build: (o = {}) => {
      const g = grp(), dw = 0.7, dh = 2.0;
      [-1, 1].forEach((s) => g.add(bx(0.07, dh + 0.06, 0.03, C.plaster, s * (dw / 2 + 0.035), (dh + 0.06) / 2, 0.015)));
      g.add(bx(dw + 0.14, 0.06, 0.03, C.plaster, 0, dh + 0.03, 0.015));
      g.add(bx(dw, dh, 0.01, 0x0e0d0c, 0, dh / 2, 0.005, { ink: false }));
      const L = grp(); L.position.set(-dw / 2, 0, 0.035); const cx = dw / 2, pc = 0xc9bfa5;
      L.add(bx(dw, 0.75, 0.04, pc, cx, 0.375, 0)); L.add(bx(dw * 0.7, 0.5, 0.01, 0xb8ad92, cx, 0.39, 0.022));
      L.add(bx(dw, 0.08, 0.04, pc, cx, dh - 0.04, 0));
      [0.04, dw - 0.04].forEach((xx) => L.add(bx(0.08, dh - 0.75, 0.04, pc, xx, 0.75 + (dh - 0.75) / 2, 0)));
      L.add(bx(0.02, dh - 0.83, 0.03, pc, cx, 0.75 + (dh - 0.83) / 2, 0));
      [1, 2, 3].forEach((k) => L.add(bx(dw - 0.16, 0.02, 0.03, pc, cx, 0.75 + k * (dh - 0.83) / 4, 0)));
      L.add(new THREE.Mesh(new THREE.BoxGeometry(dw - 0.16, dh - 0.83, 0.004), glass(0.15)).translateX(cx).translateY(0.75 + (dh - 0.83) / 2));
      L.add(bl(0.02, C.brass, dw - 0.08, 1.0, 0.04));
      if (o.open) L.rotation.y = -1.4;
      g.add(L);
      return g;
    },
  });

  R('telegram', {
    name: '루르타비유의 전보', room: RM.gallery, kind: 'hand', size: [0.2, 0.01, 0.13],
    desc: '13장: 11월 2일 화자가 받은 전보 « Venez au Glandier, par premier train. Apportez revolvers. Amitiés. Rouletabille. » — 2부의 시작. 고증 추정: 1890년대 프랑스 전신국 양식(인쇄 머리, 직원 손글씨), 접힌 자국.',
    build: () => {
      const t = tex('telegram', 400, 260, (x, w, h) => {
        paperBg(x, w, h, '#d6dde0', 0.15);
        x.fillStyle = '#1d2a3a'; x.textAlign = 'center'; x.font = 'bold 22px Georgia, serif'; x.fillText('TÉLÉGRAPHIE', w / 2, 32); x.font = '13px Georgia, serif'; x.fillText('TÉLÉGRAMME', w / 2, 50);
        x.fillRect(16, 58, w - 32, 2); x.textAlign = 'left'; x.font = '12px Georgia, serif'; x.fillText('Origine : Épinay-sur-Orge', 20, 78);
        x.fillStyle = '#20283a'; x.font = 'italic 20px Georgia, serif';
        ['Venez au Glandier, par premier train.', 'Apportez revolvers. Amitiés.', 'Rouletabille.'].forEach((l, i) => x.fillText(l, 30, 120 + i * 34));
        x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = 2; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
      });
      return grp(bx(0.2, 0.001, 0.13, 0xd6dde0, 0, 0.0005, 0, { t: 0.0005 }), card(0.2, 0.13, t, 0, 0.0012, 0, { rx: -H }));
    },
  });

  R('chablis', {
    name: '샤블리 와인과 잔(수면제가 든 것)', room: RM.gallery, kind: 'hand', size: [0.24, 0.31, 0.09],
    desc: '22장: 라르상 방 저녁 식탁에서 집사가 권한 교수 식탁의 샤블리 — 약이 들어 있어 루르타비유가 잠든다(화자는 술을 안 마셔 무사). 라르상도 약에 취한 척한다. 고증 추정: 부르고뉴형 짙은 초록 병, 굽 잔 둘.',
    build: () => {
      const g = grp(lathe([[0, 0], [0.04, 0], [0.041, 0.02], [0.04, 0.15], [0.03, 0.2], [0.016, 0.24], [0.015, 0.29], [0.017, 0.295]], C.glassGreen, -0.06, 0, 0));
      g.add(cy(0.0165, 0.016, 0.03, 0x8a6a2a, -0.06, 0.29, 0));
      g.add(card(0.055, 0.06, labelTex('CHABLIS'), -0.06, 0.09, 0.0415));
      [0.05, 0.13].forEach((x, i) => {
        g.add(lathe([[0, 0], [0.035, 0], [0.034, 0.004], [0.004, 0.01], [0.004, 0.08], [0.02, 0.09], [0.032, 0.12], [0.03, 0.16]], null, x, 0, i ? 0.01 : -0.01, { mat: glass(0.35), ink: false }));
        g.add(lathe([[0, 0.09], [0.02, 0.092], [0.028, 0.115], [0, 0.116]], 0xd8c27a, x, 0, i ? 0.01 : -0.01, { ink: false }));
      });
      return g;
    },
  });

  R('narcotic-phial', {
    name: '작은 약병(수면제)', room: RM.gallery, kind: 'hand', size: [0.026, 0.085, 0.026],
    desc: '20장: 마틸드가 « versait hâtivement le contenu d’une fiole dans le verre de M. Stangerson » — 아버지를 재우고 범인과 만나려고. 고증 추정: 갈색 유리 약병, 코르크, 읽히지 않는 손글씨 라벨.',
    build: () => {
      const g = grp(lathe([[0, 0], [0.012, 0], [0.013, 0.005], [0.013, 0.05], [0.007, 0.06], [0.006, 0.07], [0.007, 0.072]], C.glassBrown, 0, 0, 0, { seg: 14 }));
      g.add(cy(0.006, 0.005, 0.014, 0xb59a6a, 0, 0.077, 0));
      g.add(card(0.02, 0.025, tex('phial-label', 64, 80, (x, w, h) => { paperBg(x, w, h, '#efe8d4', 0.1); scrawl(x, 8, 26, w - 16, 3, 16, '#2a241e', 3); }), 0, 0.03, 0.0132));
      return g;
    },
  });

  R('stolen-papers', {
    name: '도둑맞은 연구 서류 꾸러미', room: RM.gallery, kind: 'hand', size: [0.36, 0.17, 0.28],
    desc: '11·24장: 끈으로 묶은 무거운 직사각형 꾸러미(세면실 먼지 자국). 11월 2일 밤 마틸드 책상 옆 바닥에 « un paquet… énorme… un ballot… » 로 돌아온다. 맨 위 장 « Nouvel électroscope condensateur différentiel… Propriétés fondamentales de la substance intermédiaire entre la matière pondérable et l’éther impondérable. » 사진 몇 장이 삐져나온다.',
    build: () => {
      const et = tex('paperedge', 128, 64, (x, w, h) => { x.fillStyle = '#e6ddc6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,100,70,.5)'; x.lineWidth = 1; for (let y = 2; y < h; y += 3) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + (y % 7) * 0.2); x.stroke(); } });
      const dt = tex('electroscope', 320, 236, (x, w, h) => {
        paperBg(x, w, h, '#ece4cf', 0.15); x.fillStyle = '#1d1a16'; x.font = 'bold 15px Georgia, serif';
        let y = wrap(x, 'Nouvel électroscope condensateur différentiel…', 18, 30, w - 36, 18);
        x.font = 'italic 13px Georgia, serif'; y = wrap(x, 'Propriétés fondamentales de la substance intermédiaire entre la matière pondérable et l’éther impondérable.', 18, y + 22, w - 36, 16);
        scrawl(x, 18, y + 28, w - 120, 5, 16, '#2a241e', 21);
        x.strokeStyle = '#2a241e'; x.lineWidth = 2; x.strokeRect(w - 90, y + 12, 70, 60); x.beginPath(); x.arc(w - 55, y + 42, 18, 0, 7); x.stroke();
      });
      const g = grp(faceBox(0.34, 0.15, 0.26, C.paper, { 0: et, 1: et, 4: et, 5: et }, 0, 0.075, 0));
      g.add(card(0.3, 0.22, dt, 0, 0.1508, 0, { rx: -H, rz: 0.04 }));
      g.add(bx(0.345, 0.004, 0.006, 0xb8a882, 0, 0.153, 0, { t: 0.001 })); g.add(bx(0.006, 0.004, 0.265, 0xb8a882, 0, 0.153, 0, { t: 0.001 }));
      [-1, 1].forEach((s) => { g.add(bx(0.004, 0.15, 0.006, 0xb8a882, s * 0.1715, 0.075, 0, { t: 0.001 })); g.add(bx(0.006, 0.15, 0.004, 0xb8a882, 0, 0.075, s * 0.1315, { t: 0.001 })); });
      g.add(bl(0.009, 0xb8a882, 0, 0.157, 0));
      g.add(bx(0.12, 0.002, 0.09, 0x3a3530, 0.15, 0.06, 0.06, { ry: 0.3 })); g.add(bx(0.1, 0.002, 0.08, 0x4a443c, 0.14, 0.1, -0.05, { ry: -0.2 }));
      return g;
    },
  });

  R('silk-bandage', {
    name: '얇은 비단 붕대', room: RM.gallery, kind: 'hand', size: [0.22, 0.036, 0.07],
    desc: '28장: 약에 취한 척하던 밤 라르상의 손에서 본 « 얇은 비단 붕대 » 아래 아물어 가는 상처 — 마틸드가 18시에 쏜 총상. 지팡이를 산 진짜 이유와 이어진다. 반쯤 풀린 상아색 비단 붕대, 옅은 갈색 얼룩.',
    build: () => {
      const st = tex('silk', 256, 64, (x, w, h) => { x.fillStyle = '#ece4d2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,150,130,.4)'; for (let xx = 0; xx < w; xx += 6) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); } x.fillStyle = 'rgba(120,70,40,.35)'; x.beginPath(); x.ellipse(w * 0.4, h / 2, 30, 16, 0, 0, 7); x.fill(); });
      const g = grp(cy(0.018, 0.018, 0.05, 0xece4d2, 0.08, 0.018, 0, { rx: H }));
      const c = cloth(0.17, 0.05, T.mat(0xffffff, { map: st, side: THREE.DoubleSide }), 0.01, 3, { seg: 10 }); c.position.x = -0.025; g.add(c);
      return g;
    },
  });

  R('valise', {
    name: '랜스의 여행 가방', room: RM.gallery, kind: 'hand', size: [0.56, 0.37, 0.21],
    desc: '21·24장: 11시 30분 랜스 방에서 산지기가 « 큼직한 꾸러미 »처럼 들고 나온 것 — 랜스는 « sa valise qu’il devait transporter le lendemain matin » 생미셸 역까지 날라 주기로 했다고 진술(레드 헤링). 고증 추정: 가죽 여행 가방, 끈 둘, 놋쇠 자물쇠.',
    build: () => {
      const g = grp(bx(0.56, 0.3, 0.2, C.leather, 0, 0.15, 0));
      [-1, 1].forEach((s) => { g.add(bx(0.04, 0.304, 0.204, C.leatherDk, s * 0.14, 0.15, 0)); g.add(bx(0.04, 0.03, 0.01, C.brass, s * 0.2, 0.26, 0.105)); g.add(bx(0.03, 0.03, 0.03, C.brass, s * 0.06, 0.305, 0)); });
      g.add(torus(0.06, 0.012, C.leatherDk, 0, 0.3, 0, { arc: PI }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(bx(0.03, 0.03, 0.205, C.brassDk, a * 0.27, b > 0 ? 0.285 : 0.015, 0)));
      return g;
    },
  });

  // =====================================================================
  // 10. 안뜰 끝(bout de cour)과 망루
  // =====================================================================
  function ashlarTex() {
    return tex('ashlar', 512, 384, (x, w, h) => { x.fillStyle = '#8f8676'; x.fillRect(0, 0, w, h); const r = rng(33); for (let row = 0; row * 48 < h; row++) for (let col = -1; col * 96 < w; col++) { const off = row % 2 ? 48 : 0, c = 160 + Math.floor(r() * 25); x.fillStyle = `rgb(${c},${c - 8},${c - 26})`; x.fillRect(col * 96 + off + 2, row * 48 + 2, 92, 44); } const gr = x.createLinearGradient(0, h * 0.75, 0, h); gr.addColorStop(0, 'rgba(50,60,40,0)'); gr.addColorStop(1, 'rgba(50,60,40,.4)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
  }
  R('terrace-corbels', {
    name: '반원형 돌출 방과 테라스(돌 받침·코니스)', room: RM.court, kind: 'wall', size: [5.0, 4.65, 2.52],
    desc: '14·27장: 오른쪽 날개 끝 1층의 « pièce en encorbellement »(망루 수리 동안 산지기 숙소)와 그 위 테라스. 테라스는 « corbeaux » 위에 얹혔고, 그중 하나의 구멍에 « une cheville qui s’adapte parfaitement dans un trou ». 등반로: « Un pied sur la borne qui est au coin du château, un autre pied sur la cheville », 한 손은 산지기 방 문 위 코니스, 한 손은 테라스. 테라스 높이 3.6 m(고증 추정). 상태: o.peg 면 받침 구멍에 말뚝이 박힘, o.open 이면 산지기 방 문이 반쯤 열림.',
    build: (o = {}) => {
      const g = grp(), R0 = 2.2, Hr = 3.6, at0 = ashlarTex();
      g.add(mesh(new THREE.CylinderGeometry(R0, R0, Hr, 32, 1, false, -H, PI), null, 0, Hr / 2, 0, { mat: tmat(at0) }));
      g.add(mesh(new THREE.CylinderGeometry(R0 + 0.06, R0 + 0.06, 0.4, 32, 1, false, -H, PI), C.stoneDk, 0, 0.2, 0));
      [-1, 1].forEach((s) => g.add(bx(0.12, 2.2, 0.14, C.stone, s * 0.51, 1.1, R0 - 0.02)));
      const D = grp(); D.position.set(-0.45, 0, R0 + 0.03);
      D.add(bx(0.9, 2.1, 0.06, C.oakDk, 0.45, 1.05, 0)); [0.5, 1.6].forEach((y) => D.add(bx(0.6, 0.04, 0.008, C.iron, 0.3, y, 0.034))); D.add(bl(0.025, C.iron, 0.78, 1.05, 0.05));
      if (o.open) D.rotation.y = -0.6;
      g.add(D);
      g.add(bx(1.3, 0.12, 0.2, C.stone, 0, 2.35, R0 + 0.04)); g.add(bx(1.36, 0.04, 0.24, C.stoneDk, 0, 2.43, R0 + 0.05));
      g.add(mesh(new THREE.CylinderGeometry(R0 + 0.3, R0 + 0.3, 0.18, 32, 1, false, -H, PI), C.stone, 0, Hr + 0.09, 0));
      for (let i = 1; i <= 6; i++) {
        const th = -H + i * PI / 7, K = grp(); K.position.set(R0 * Math.sin(th), Hr - 0.06, R0 * Math.cos(th)); K.rotation.y = th;
        [[0.15, 0, 0.3], [0.1, -0.12, 0.2], [0.05, -0.24, 0.1]].forEach(([zc, yy, dd]) => K.add(bx(0.22, 0.12, dd, C.stone, 0, yy, zc)));
        if (i === 4) { K.add(cy(0.02, 0.02, 0.01, 0x111111, 0, -0.12, 0.2, { rx: H, ink: false })); if (o.peg) K.add(cy(0.015, 0.015, 0.16, C.iron, 0, -0.12, 0.26, { rx: H, seg: 4 })); }
        g.add(K);
      }
      const rr = R0 + 0.25, top = Hr + 0.18;
      for (let k = 1; k <= 7; k++) { const th = -H + k * PI / 8; g.add(cy(0.015, 0.015, 0.85, C.iron, rr * Math.sin(th), top + 0.425, rr * Math.cos(th), { seg: 6 })); }
      g.add(torus(rr, 0.018, C.iron, 0, top + 0.85, 0, { rx: H, arc: PI, seg: 32 }));
      return g;
    },
  });

  R('iron-peg', {
    name: '쇠말뚝(cheville)', room: RM.court, kind: 'hand', size: [0.31, 0.04, 0.04],
    desc: '27장 « une cheville qui s’adapte parfaitement dans un trou » — 라르상이 미리 테라스 받침 구멍에 박아 둔 발판. 루르타비유가 회수해 법정에 낸다. 원문은 재질을 말하지 않는다(영역 iron) — 사람 무게를 받는 네모 단면 쇠말뚝으로 추정, 녹과 돌가루.',
    build: () => {
      const g = grp(cy(0.014, 0.009, 0.28, C.iron, 0.01, 0.017, 0, { rz: H, seg: 4 }));
      g.add(bx(0.035, 0.035, 0.035, C.iron, -0.135, 0.0175, 0));
      const r = rng(9); for (let i = 0; i < 4; i++) g.add(bx(0.03 + r() * 0.03, 0.002, 0.02, C.rust, -0.08 + i * 0.06, 0.03, 0, { ink: false }));
      g.add(bx(0.07, 0.002, 0.018, 0xd8d0bc, 0.11, 0.024, 0, { ink: false }));
      return g;
    },
  });

  R('corner-borne', {
    name: '성 모퉁이의 갓돌(borne)', room: RM.court, kind: 'floor', size: [0.5, 0.65, 0.5],
    desc: '27장 « la borne qui est au coin du château » — 수직 탈출의 첫 발판. 고증 추정: 마차 바퀴를 막는 사암 모퉁이 돌, 높이 0.65 m, 닳고 이끼.',
    build: () => {
      const sandstone=tex('borne-sandstone',512,256,(ctx,w,h)=>{
        const r=rng(251), band=ctx.createLinearGradient(0,0,0,h);
        for(const [y,c] of [[0,'#a59478'],[.26,'#85765d'],[.58,'#675d4d'],[.8,'#4a4935'],[1,'#29271f']])band.addColorStop(y,c);
        ctx.fillStyle=band;ctx.fillRect(0,0,w,h);
        for(let i=0;i<270;i++){
          const y=80+r()*170;
          ctx.fillStyle=r()<.5?'#181e163a':'#c8b08f27';ctx.beginPath();
          ctx.ellipse(w*r(),y,7+24*r(),r()*3,.05+r()*.15,0,7);ctx.fill();
        }
        for(let i=0;i<10500;i++){
          const u=w*r(),v=r()*h;
          ctx.fillStyle=v>h*.64+12*Math.sin(u*.05)+r()*28?(r()<.6?'#1f271876':'#73804370'):(r()<.53?'#35291c70':'#ebd6ad71');
          ctx.fillRect(u,v,.55+2*r(),.5+1.5*r());
        }
      });
      const mat=new THREE.MeshPhongMaterial({map:sandstone,specular:0x060503,shininess:8,userData:{fieldwork:true}});
      const g=grp(lathe([[0,0],[.25,0],[.25,.05],[.22,.4],[.18,.58],[.10,.64],[0,.65]],C.sandstone,0,0,0,{seg:24,mat,t:.003}));
      return g;
    },
  });

  R('courtyard-railing', {
    name: '안뜰 끝의 높은 철책과 도랑', room: RM.court, kind: 'floor', size: [3.04, 3.0, 1.62],
    desc: '27장 « C’est un pauvre petit bout de cour de rien du tout, un carré entouré de fossés et de hautes grilles. » 출구는 산지기 방 문뿐 — 들어간 길로 나갔다면 누군가와 부딪혔을 것. 고증 추정: 낮은 돌담 위 2.4 m 창살 철책, 뒤(-z, 바깥)로 물 고인 도랑. 3 m 구간.',
    build: () => {
      const g = grp(bx(3.0, 0.5, 0.35, C.stone, 0, 0.25, 0));
      g.add(bx(3.04, 0.06, 0.4, C.stoneDk, 0, 0.53, 0));
      for (let i = 0; i < 23; i++) { const x = -1.43 + i * 0.13; g.add(cy(0.012, 0.012, 2.4, C.iron, x, 1.76, 0, { seg: 4 })); g.add(cone(0.025, 0.08, C.iron, x, 3.0, 0)); }
      [0.75, 2.75].forEach((y) => g.add(bx(3.0, 0.04, 0.03, C.iron, 0, y, 0)));
      g.add(bx(3.0, 0.15, 0.12, C.stoneDk, 0, 0.075, -1.36));
      const wt = tex('ditchwater', 256, 96, (x, w, h) => { x.fillStyle = '#2a332c'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,110,60,.4)'; const r = rng(6); for (let i = 0; i < 30; i++) { x.beginPath(); x.ellipse(r() * w, r() * h, 6, 3, r() * 3, 0, 7); x.fill(); } });
      g.add(topBox(3.0, 0.01, 1.0, C.water, wt, 0, 0.005, -0.8, { ink: false }));
      return g;
    },
  });

  R('donjon-door', {
    name: '망루 1층 문(옛 감옥, 지금 헛간)', room: RM.court, kind: 'wall', size: [1.8, 2.8, 0.3],
    desc: '6·14·22장: 필리프 미남왕 시대 망루, 둘레에 « eau stagnante dans les fossés ». 1층은 옛 감옥(사건 직후 문지기 부부 구금) → 자크와 정원사의 사다리 헛간. 22장 베르니에가 이 문간에서 엽총을 쏜다. 고증 추정: 반원 아치 돌문틀, 쇠징 박은 판자 문, 띠경첩, 쇠고리. 상태: o.open.',
    build: (o = {}) => {
      const s = new THREE.Shape(); s.moveTo(-0.9, 0); s.lineTo(-0.55, 0); s.lineTo(-0.55, 1.65); s.absarc(0, 1.65, 0.55, PI, 0, true); s.lineTo(0.55, 0); s.lineTo(0.9, 0); s.lineTo(0.9, 2.8); s.lineTo(-0.9, 2.8); s.closePath();
      const g = grp(extrude(s, 0.3, null, 0, 0, 0.15, { mat: tmat(ashlarTex()), cs: 16 }));
      const L = grp(); L.position.set(-0.55, 0, 0.08);
      for (let i = 0; i < 5; i++) L.add(bx(0.22, 1.65, 0.07, i % 2 ? C.oakDk : 0x352517, 0.11 + i * 0.22, 0.825, 0));
      L.add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.07, 20, 1, false, -H, PI), C.oakDk, 0.55, 1.65, 0, { rx: -H }));
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) L.add(bl(0.012, C.iron, 0.15 + a * 0.26, 0.3 + b * 0.45, 0.04, { ink: false }));
      [0.4, 1.4].forEach((y) => L.add(bx(0.8, 0.05, 0.01, C.iron, 0.4, y, 0.04)));
      L.add(torus(0.06, 0.008, C.iron, 0.88, 1.0, 0.05));
      if (o.open) L.rotation.y = -1.3;
      g.add(L);
      return g;
    },
  });

  R('fowling-piece', {
    name: '엽총(쌍대 공이치기 총)', room: RM.court, kind: 'hand', size: [1.14, 0.05, 0.16],
    desc: '10·22장: 산지기의 « fusil en bandoulière », 문지기 베르니에가 망루 문간에서 쏜 엽총(« Fire, Bernier! »). 쓰러지는 ‘그림자’가 맞았다고 착각하게 한다. 고증 추정: 1890년대 프랑스 수평 쌍대 공이치기 엽총, 호두나무 개머리.',
    build: () => {
      const p = grp(), dk = 0x3a3d40;
      [-0.0115, 0.0115].forEach((z) => p.add(cy(0.011, 0.011, 0.7, dk, 0.24, 0.05, z, { rz: H, seg: 12 })));
      p.add(bx(0.7, 0.006, 0.006, dk, 0.24, 0.062, 0));
      p.add(bx(0.12, 0.05, 0.04, C.steel, -0.17, 0.035, 0));
      [-0.012, 0.012].forEach((z) => p.add(bx(0.012, 0.03, 0.008, dk, -0.2, 0.07, z, { rz: 0.4 })));
      p.add(bx(0.22, 0.025, 0.035, C.walnut, 0.0, 0.025, 0));
      p.add(extrude(shape([[-0.23, 0.058], [-0.23, 0.0], [-0.33, -0.02], [-0.55, -0.075], [-0.55, 0.05], [-0.33, 0.055]]), 0.04, C.walnut, 0, 0, 0));
      p.add(bx(0.01, 0.125, 0.042, C.horn, -0.555, -0.012, 0));
      p.add(torus(0.022, 0.003, C.steel, -0.19, 0.005, 0, { arc: PI, rz: PI }));
      [-0.185, -0.2].forEach((x) => p.add(bx(0.004, 0.018, 0.004, C.steel, x, 0.002, 0)));
      p.rotation.x = -H; p.position.set(0, 0.0225, 0.0);
      return grp(p);
    },
  });

  R('kitchen-lantern', {
    name: '부엌 랜턴', room: RM.court, kind: 'hand', size: [0.13, 0.37, 0.13],
    desc: '22장: 자크가 부엌에서 가져온 랜턴 — 현관 계단 맨 아래 단에 눕힌 시체의 얼굴을 비추니 초록 옷 사내(산지기). 고증 추정: 양철 사각 랜턴, 유리 넷, 초. 상태: o.lit 이면 켜짐.',
    build: (o = {}) => {
      const g = grp(bx(0.13, 0.02, 0.13, C.tin, 0, 0.01, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(bx(0.01, 0.2, 0.01, C.tin, a * 0.06, 0.12, b * 0.06)));
      const pm = o.lit ? basicT(0xffd59a, 0.35) : glass(0.25);
      [0, 1, 2, 3].forEach((i) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.002), pm); p.position.set(Math.sin(i * H) * 0.06, 0.12, Math.cos(i * H) * 0.06); p.rotation.y = i * H; g.add(p); });
      g.add(bx(0.13, 0.015, 0.13, C.tin, 0, 0.225, 0));
      g.add(mesh(new THREE.CylinderGeometry(0, 0.092, 0.08, 4).rotateY(PI / 4), C.tin, 0, 0.27, 0, { edges: true }));
      g.add(cy(0.02, 0.02, 0.03, C.tin, 0, 0.32, 0));
      g.add(torus(0.03, 0.004, C.tin, 0, 0.34, 0));
      g.add(cy(0.01, 0.01, 0.07, C.wax, 0, 0.055, 0));
      if (o.lit) g.add(flame(0, 0.093, 0, 1.2));
      return g;
    },
  });

  R('knife', {
    name: '칼(사냥칼)', room: RM.court, kind: 'hand', size: [0.32, 0.026, 0.05],
    desc: '22·24·27장: 마틸드의 가슴을 « trois coups de couteau » 로 찌르고, 모퉁이에서 붙잡으려던 산지기의 심장을 찌른 칼. 발메예르는 « 칼과 양 뼈 »를 써 온 신사 강도. 원작에 모양이 없어 사슴뿔 자루 사냥칼로 추정. 상태: o.blood 면 날에 피.',
    build: (o = {}) => {
      const g = grp();
      const bl0 = extrude(shape([[0, -0.012], [0.15, -0.008], [0.18, 0.0], [0.15, 0.006], [0, 0.012]]), 0.004, C.steel, 0.006, 0.006, 0, { rx: -H });
      g.add(bl0);
      g.add(bx(0.012, 0.012, 0.05, C.brass, 0, 0.008, 0));
      g.add(ell(0.06, 0.012, 0.014, C.stag, -0.065, 0.013, 0));
      const r = rng(4); for (let i = 0; i < 5; i++) g.add(bl(0.004, 0x6a5a44, -0.1 + i * 0.018, 0.022, (r() - 0.5) * 0.012, { ink: false }));
      g.add(bl(0.012, C.brass, -0.128, 0.012, 0));
      if (o.blood) g.add(bx(0.08, 0.0008, 0.016, C.bloodRed, 0.09, 0.0085, 0, { ink: false }));
      return g;
    },
  });

  R('black-shawl', {
    name: '큰 검은 숄', room: RM.court, kind: 'hand', size: [0.62, 0.1, 0.48],
    desc: '23·27장 « enveloppée dans un grand châle noir qui lui servait autant que possible à dissimuler sa personnalité » — 자크가 본 ‘검은 유령’의 정체(마티외 부인). 산지기와의 밀회 신호로 고양이 울음을 흉내 냈다. 술 달린 검은 모직 숄.',
    build: () => {
      // Match the thread and woven border in both scenes. Only torn
      // fringe remains at the fence. There is no blood on either piece.
      const torn=G.Play?.cur?.n===10;
      const t=tex(torn?'shawl-torn':'shawl',620,480,(x,w,h)=>{
        const r=rng(204);
        if(torn)x.translate(0,-153);
        const weave=()=>{
          x.fillStyle='#191923'; x.fillRect(14,44,w-28,h-88);
          for(let i=16;i<w-14;i+=3){
            x.fillStyle=i%2?'#66657854':'#0909107a';x.fillRect(i,44,1,h-88);
          }
          for(let i=45;i<h-44;i+=4){
            x.fillStyle='#8883912e';x.fillRect(14,i,w-28,1);
          }
          for(let j=0;j<6;j++){
            const d=j*4+18;
            x.strokeStyle=j===3?'#777182':'#4b4958';x.lineWidth=j===3?3:1;
            x.strokeRect(d,d+30,w-d*2,h-d*2-60);
          }
        };
        if(torn){
          x.save(); x.beginPath(); x.moveTo(67,467);x.lineTo(67,360);
          for(let i=67;i<567;i+=7)x.lineTo(i,332+Math.sin(i/38)*13+r()*36);
          x.lineTo(567,467);x.closePath();x.clip();weave();x.restore();
        }else weave();
        for(let i=torn?67:19;i<(torn?566:604);i+=12){
          for(const y of torn?[436]:[44,436]){
            x.save();x.translate(i,y);if(y===44)x.rotate(PI);
            fleck(x,0,2,5,5,0,'#3f3b46');
            for(let j=-2;j<=2;j++){
              x.strokeStyle=j%2?'#201e27':'#4f4a59';x.lineWidth=2;
              x.beginPath();x.moveTo(0,2);x.quadraticCurveTo(j-4,18,j*2+r()*7,29+r()*12);x.stroke();
            }
            x.restore();
          }
        }
        if(torn)return;
        for(let i=0;i<45;i++)fleck(x,110+r()*170,314+r()*80,4+r()*17,6+r()*12,r()*PI,'#07071165');
        x.translate(440,395);x.rotate(-.56);
        x.beginPath();x.moveTo(0,52);
        for(const side of [1,-1]){
          if(side<0)x.lineTo(0,-49);
          for(let j=0;j<5;j++){
            const k=side>0?j:4-j;
            const y=side>0?40-j*18:-34+j*18;
            x.quadraticCurveTo(side*(29+6*Math.sin(k)),y-9*side,side*10,y-18*side);
          }
        }
        x.closePath(); x.fillStyle='#926533'; x.fill();
        x.strokeStyle='#d7a568';x.lineWidth=2; x.beginPath(); x.moveTo(0,-48);x.lineTo(0,61);
        for(let y=-26;y<=38;y+=16)for(const d of [-1,1]){x.moveTo(0,y);x.lineTo(d*14,y-12);}
        x.stroke();
      });
      const m=cloth(.62,.48,T.mat(0xffffff,{map:t,side:THREE.DoubleSide,transparent:true,alphaTest: 0.3}),torn? 0.026: 0.1,31,{peak: 0.8,ink:false});
      return grp(m);
    },
  });

  function watchDial() {
    return tex('watch-dial', 256, 256, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.fillStyle = '#f2eee2'; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 2, 0, 7); x.fill();
      x.fillStyle = '#1d1a16'; x.font = 'bold 24px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { const a = i * PI / 6; x.fillText(t, w / 2 + Math.sin(a) * 98, h / 2 - Math.cos(a) * 98); });
      x.strokeStyle = '#1d1a16'; x.lineWidth = 2; x.beginPath(); x.arc(w / 2, h / 2 + 50, 18, 0, 7); x.stroke();
    });
  }
  R('oignon-watch', {
    name: '루르타비유의 큰 회중시계(« énorme oignon »)', room: RM.court, kind: 'hand', size: [0.08, 0.03, 0.15],
    desc: '27장 « en tira un énorme oignon » — “6시 30분 전에는 범인 이름을 댈 수 없다.” 라르상이 4시 17분 기차로 달아날 시간을 주는 피날레 장치. 고증 추정: 두툼한 은 회중시계, 법랑 문자판, 사슬. 상태: o.time = \'HH:MM\'(기본 \'18:30\').',
    build: (o = {}) => {
      const g = grp(lathe([[0, 0], [0.026, 0.002], [0.032, 0.008], [0.033, 0.015], [0.03, 0.02], [0, 0.021]], C.silver, 0, 0, 0, { seg: 28 }));
      g.add(card(0.054, 0.054, watchDial(), 0, 0.0215, 0, { rx: -H, alpha: true }));
      const [hh, mm] = String(o.time || '18:30').split(':').map(Number);
      const hand = (len, wid, ang, y) => { const p = grp(bx(wid, 0.0008, len, 0x15120e, 0, 0, -len / 2 + 0.003, { t: 0.0004 })); p.position.set(0, y, 0); p.rotation.y = -ang; return p; };
      g.add(hand(0.014, 0.0025, ((hh % 12) + mm / 60) / 12 * 2 * PI, 0.0225));
      g.add(hand(0.021, 0.0018, mm / 60 * 2 * PI, 0.0232));
      g.add(mesh(new THREE.SphereGeometry(0.03, 20, 8, 0, PI * 2, 0, 0.5), null, 0, -0.005, 0, { mat: glass(0.25), ink: false }));
      g.add(cy(0.005, 0.005, 0.01, C.silver, 0, 0.012, -0.037, { rx: H }));
      g.add(cy(0.006, 0.006, 0.006, C.silver, 0, 0.012, -0.045, { rx: H }));
      g.add(torus(0.011, 0.0025, C.silver, 0, 0.012, -0.058, { rx: H, seg: 16 }));
      for (let i = 0; i < 8; i++) g.add(torus(0.004, 0.001, C.silver, 0.005 + i * 0.004, 0.003, -0.069 - i * 0.008, { rx: i % 2 ? H : 0, ry: 0.4, seg: 10, t: 0.0004 }));
      return g;
    },
  });

  R('sealed-letter', {
    name: '범인 이름을 적은 봉인 편지', room: RM.court, kind: 'hand', size: [0.16, 0.01, 0.11],
    desc: '26장: 루르타비유가 다르작 체포 날 『에포크』에 맡긴 봉인 편지 — 재판일까지 돌아오지 않으면 모든 증인 신문 뒤 법정에서 읽게 했다. 원문에 겉봉 글이 없어 겉봉 문구는 지어낸 것(고증 추정). 붉은 밀랍 봉인.',
    build: () => {
      const t = tex('sealed', 320, 220, (x, w, h) => { paperBg(x, w, h, '#e8e0cc', 0.12); x.strokeStyle = 'rgba(80,60,40,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(w / 2, h * 0.55); x.lineTo(w, 0); x.stroke(); x.fillStyle = '#24304a'; x.font = 'italic 16px Georgia, serif'; x.textAlign = 'center'; x.fillText('Pli confié à l’Époque', w / 2, h - 52); x.fillText('à ouvrir à l’audience', w / 2, h - 28); });
      const g = grp(bx(0.16, 0.003, 0.11, 0xe8e0cc, 0, 0.0015, 0, { t: 0.0008 }));
      g.add(card(0.16, 0.11, t, 0, 0.0032, 0, { rx: -H }));
      g.add(cy(0.013, 0.014, 0.004, 0x8a1a14, 0, 0.005, 0.005, { seg: 16 }));
      g.add(torus(0.008, 0.0012, 0x6a120e, 0, 0.0072, 0.005, { rx: H, t: 0.0005 }));
      return g;
    },
  });
})();
