// 테마별 소품 라이브러리.
// 각 테마 파일(js/props/<테마>.js)이 G.PropLib.register 로 소품을 등록한다.
// 방 데이터에서는 model: '<테마>:<소품키>' 로 불러 쓴다(예: model: '09-greene:linen-closet').
window.G = window.G || {};

G.PropLib = (() => {
  const lib = {};      // themeId -> key -> def
  const meta = {};     // themeId -> { title }

  // def: { name, desc, room, kind: 'floor'|'wall'|'hand', size: [w, h, d](m), build: (o) => THREE.Object3D }
  function register(themeId, key, def) {
    if (!lib[themeId]) lib[themeId] = {};
    lib[themeId][key] = Object.assign({ key, themeId, kind: 'floor' }, def);
  }
  function theme(themeId, info) { meta[themeId] = Object.assign(meta[themeId] || {}, info); }
  function get(id) {
    const i = id.indexOf(':');
    if (i < 0) return null;
    const t = id.slice(0, i), k = id.slice(i + 1);
    return (lib[t] && lib[t][k]) || null;
  }
  function build(id, o) {
    const d = get(id);
    if (!d) return null;
    const g = d.build(o || {});
    g.userData.propDef = d;
    return g;
  }
  const themes = () => Object.keys(lib).sort();
  const list = (themeId) => Object.values(lib[themeId] || {});
  const info = (themeId) => meta[themeId] || {};

  return { register, theme, get, build, themes, list, info };
})();

// ---------- 타는 불(벽난로 공용) ----------
// G.PropLib.fire({ w, d, h, kind, power, seed, back, gw, gh, sparks, bed }) → THREE.Group
//   원점 = 불땀 바닥 가운데(숯·장작 윗면), 앞이 +z. w·d 불땀 너비·깊이, h 불꽃 높이(m), kind 'coal'(석탄, 낮고 촘촘) | 'wood'(장작, 높고 굵다),
//   power 불빛 세기(기본 1), back 뒤벽까지 거리(뒤벽에 번지는 불빛 판 자리), gw·gh 그 판의 크기, sparks 불티 수, bed=false 면 숯불 바닥을 뺀다,
//   spread 불꽃 판이 앞에서 비틀린 정도(기본 0.8 rad, 얕은 화구는 작게).
// 불꽃: 엇갈려 선 세로 판 몇 장(한 번에 그림)에 위로 흐르는 잡음 셰이더 — 밑동은 흰노랑, 위로 주황, 끝은 붉게 사라진다. 색은 몇 단으로 살짝 나눠 만화 그림에 맞춘다.
// 그 밖에 맥박 치는 숯불 바닥, 뒤벽에 번지는 불빛, 위로 날리는 불티. 모두 빛을 받지 않는 더하기 섞기라 가볍고(불 하나에 4번 그리기) 그림자를 만들지 않는다.
// 시간은 그릴 때마다(onBeforeRender) 넣으므로 방 화면·들여다보기·소품 갤러리 어디서나 움직인다.
// 방 엔진(space.js)은 userData.fireFx 를 찾아 깜박이는 불빛(점광원)과 장작 타는 소리(환경음 'fire')를 붙인다.
G.PropLib.fire = (() => {
  const NOISE = [
    'float fhash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
    'float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(fhash(i), fhash(i + vec2(1.0, 0.0)), f.x), mix(fhash(i + vec2(0.0, 1.0)), fhash(i + vec2(1.0, 1.0)), f.x), f.y); }',
    'float fbm(vec2 p) { return 0.55 * vnoise(p) + 0.3 * vnoise(p * 2.1 + 1.7) + 0.15 * vnoise(p * 4.3 + 3.1); }',
  ].join('\n');
  // vFace: 판이 눈을 얼마나 마주 보는지(0 = 옆으로 선 판). 옆으로 선 불꽃 판은 가는 빛줄로 보이므로 흐리게 한다.
  const VS = [
    'attribute float aSeed; varying vec2 vUv; varying float vSeed; varying float vFace;',
    'void main() { vUv = uv; vSeed = aSeed; vec4 mv = modelViewMatrix * vec4(position, 1.0);',
    '  vFace = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }',
  ].join('\n');
  const HEAD = 'uniform float uTime; uniform float uAlpha; varying vec2 vUv; varying float vSeed; varying float vFace;\n' + NOISE + '\n';
  // 불꽃 한 장: v > 0 이 불 속. 혀 모양(가운데 높고 가장자리 낮은 갈래 몇)을 흐르는 잡음으로 일렁이고, 높이도 숨 쉬듯 오르내린다.
  const FLAME_FS = HEAD + [
    'void main() {',
    '  float t = uTime, s = vSeed * 17.0;',
    '  float lift = 0.8 + 0.35 * vnoise(vec2(t * 1.9 + s, s));',
    '  float y = vUv.y / lift;',
    '  float n = fbm(vec2(vUv.x * 3.0 + s, vUv.y * 2.2 - t * 2.1));',
    '  float n2 = vnoise(vec2(vUv.x * 7.0 - s, vUv.y * 5.0 - t * 3.6));',
    '  float x = abs((vUv.x - 0.5) * 2.0 + (n - 0.5) * 0.9 * y);',
    '  float tongue = 0.5 + 0.5 * sin(vUv.x * 10.0 + s + (n - 0.5) * 6.0);',
    '  float top = mix(0.42, 1.0, tongue) * (1.0 - x * x * 0.75);',
    '  float v = (top - y) * 2.3 + (n2 - 0.5) * 0.7 - x * 0.55;',
    '  v *= smoothstep(0.0, 0.1, vUv.y);',
    '  v = clamp(v, 0.0, 1.0);',
    '  float q = floor(v * 4.0) / 4.0; v = q + smoothstep(0.55, 1.0, fract(v * 4.0)) * 0.25;',   // 색 띠(만화 느낌)
    '  vec3 c = mix(vec3(0.62, 0.07, 0.02), vec3(1.0, 0.36, 0.05), smoothstep(0.0, 0.3, v));',
    '  c = mix(c, vec3(1.0, 0.7, 0.2), smoothstep(0.3, 0.6, v));',
    '  c = mix(c, vec3(1.0, 0.95, 0.72), smoothstep(0.65, 1.0, v));',
    '  gl_FragColor = vec4(c, smoothstep(0.0, 0.22, v) * 0.9 * smoothstep(0.08, 0.45, vFace) * uAlpha);',
    '}',
  ].join('\n');
  // 숯불 바닥: 갈라진 틈이 느리게 밝아졌다 어두워진다
  const EMBER_FS = HEAD + [
    'void main() {',
    '  float t = uTime, s = vSeed * 13.0;',
    '  float n = fbm(vUv * vec2(7.0, 4.0) + vec2(s, t * 0.15));',
    '  float p = 0.7 + 0.3 * sin(t * 2.4 + n * 9.0 + s);',
    '  vec2 e = abs(vUv - 0.5) * 2.0;',
    '  float edge = 1.0 - smoothstep(0.5, 1.0, max(e.x, e.y));',
    '  float v = smoothstep(0.35, 0.8, n) * p;',
    '  vec3 c = mix(vec3(0.55, 0.07, 0.02), vec3(1.0, 0.55, 0.12), v);',
    '  gl_FragColor = vec4(c, (0.3 + 0.7 * v) * edge * uAlpha);',
    '}',
  ].join('\n');
  // 뒤벽에 번지는 불빛: 불땀 쪽이 밝은 둥근 번짐, 불길 따라 깜박인다
  const GLOW_FS = HEAD + [
    'void main() {',
    '  float t = uTime;',
    '  float f = 0.78 + 0.22 * vnoise(vec2(t * 5.0, vSeed * 9.0));',
    '  float r = length((vUv - vec2(0.5, 0.28)) * vec2(2.0, 2.4));',
    '  float a = 1.0 - smoothstep(0.0, 1.0, r);',
    '  gl_FragColor = vec4(1.0, 0.42, 0.1, a * a * f * 0.95 * uAlpha);',
    '}',
  ].join('\n');
  // 불티: 점 하나가 aRise 만큼 흔들리며 올라가다 사라진다. 몇 번에 한 번은 쉬어서 띄엄띄엄 날린다.
  const SPARK_VS = [
    'attribute float aSeed; attribute float aRise; uniform float uTime; uniform float uPx; varying float vA;',
    'void main() {',
    '  float life = 0.9 + fract(aSeed * 3.7) * 1.4;',
    '  float k = uTime / life + aSeed;',
    '  float ph = fract(k);',
    '  vec3 p = position;',
    '  p.y += ph * aRise;',
    '  p.x += sin(ph * 5.0 + aSeed * 40.0) * 0.25 * aRise * ph;',
    '  p.z += cos(ph * 4.0 + aSeed * 25.0) * 0.1 * aRise * ph;',
    '  vA = (1.0 - ph) * smoothstep(0.0, 0.08, ph) * step(0.45, fract(sin(floor(k) * 12.9898 + aSeed * 78.233) * 43758.5453));',
    '  vec4 mv = modelViewMatrix * vec4(p, 1.0);',
    '  gl_Position = projectionMatrix * mv;',
    '  gl_PointSize = clamp(0.014 * projectionMatrix[1][1] * uPx * 0.5 / max(0.05, -mv.z), 1.5, 9.0);',
    '}',
  ].join('\n');
  const SPARK_FS = [
    'uniform float uAlpha; varying float vA;',
    'void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(1.0, 0.72, 0.32, (1.0 - smoothstep(0.15, 0.5, d)) * vA * uAlpha); }',
  ].join('\n');

  let mats = null;
  const px = new THREE.Vector2();
  function materials() {
    if (mats) return mats;
    const mk = (vs, fs, extra) => new THREE.ShaderMaterial(Object.assign({
      uniforms: { uTime: { value: 0 }, uAlpha: { value: 1 }, uPx: { value: 800 } }, vertexShader: vs, fragmentShader: fs,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    }, extra || {}));
    mats = { flame: mk(VS, FLAME_FS), ember: mk(VS, EMBER_FS), glow: mk(VS, GLOW_FS), spark: mk(SPARK_VS, SPARK_FS) };
    return mats;
  }
  // 그리기 직전: 시간·투명도(조감에서 가림 때문에 흐려질 때 재질이 복제되어도)·화면 높이를 넣는다
  function beforeRender(renderer, scene, camera, geo, mat) {
    const u = mat && mat.uniforms; if (!u || !u.uTime) return;
    u.uTime.value = (performance.now() / 1000) % 1000;
    u.uAlpha.value = mat.opacity;
    mat.depthWrite = false;
    if (u.uPx && renderer.getDrawingBufferSize) u.uPx.value = renderer.getDrawingBufferSize(px).y;
  }
  // 판 여러 장을 한 기하로: [가운데 x, y, z, 가로 벡터(x, z), 세로 벡터(y 또는 z), 씨앗]
  function quads(list, flat) {
    const pos = [], uv = [], seed = [], nrm = [], idx = [];
    list.forEach(([cx, cy, cz, rx, rz, up, sd], i) => {
      const ux = 0, uy = flat ? 0 : up, uz = flat ? -up : 0, nl = Math.hypot(rx, rz) || 1;
      [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].forEach(([a, b]) => {
        pos.push(cx + rx * a + ux * b, cy + uy * b, cz + rz * a + uz * b); uv.push(a + 0.5, b + 0.5); seed.push(sd);
        if (flat) nrm.push(0, 1, 0); else nrm.push(-rz / nl, 0, rx / nl);
      });
      const o = i * 4; idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    g.setIndex(idx);
    return g;
  }
  function fxMesh(geo, mat, order) {
    const m = new THREE.Mesh(geo, mat);
    m.onBeforeRender = beforeRender; m.renderOrder = order;
    m.userData.fx = true;
    // 빛이 아니라 그림이므로 그림자를 만들지 않는다(방 엔진·들여다보기가 모든 메시에 castShadow 를 켜도 꺼진 채로)
    Object.defineProperty(m, 'castShadow', { get: () => false, set: () => {}, configurable: true });
    return m;
  }

  return (o = {}) => {
    const M = materials(), wood = o.kind === 'wood';
    const w = o.w || 0.4, d = o.d || 0.16, h = o.h || (wood ? 0.42 : 0.24), power = o.power || 1;
    let s = (Math.abs(Math.floor((o.seed || 1) * 9973)) % 2147483646) + 1;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const g = new THREE.Group();
    g.name = 'fire';
    g.userData.fireFx = { power, kind: wood ? 'wood' : 'coal' };
    // 불꽃 판: 석탄은 낮은 판 여럿이 고르게, 장작은 높은 판 몇 장이 엇갈려
    const n = o.n || (wood ? 4 : 5), fl = [];
    for (let i = 0; i < n; i++) {
      const pw = w * (wood ? 0.5 + r() * 0.3 : 0.38 + r() * 0.25), ph = h * (0.65 + r() * 0.35);
      const x = n > 1 ? (-0.5 + i / (n - 1)) * (w - pw) * 0.9 : 0, a = (i % 2 ? 1 : -1) * (0.15 + r() * (o.spread !== undefined ? o.spread : 0.8));
      fl.push([x, ph / 2 - h * 0.04, (r() - 0.5) * d * 0.4, Math.cos(a) * pw, -Math.sin(a) * pw, ph, r()]);
    }
    g.add(fxMesh(quads(fl), M.flame, 4));
    if (o.bed !== false) g.add(fxMesh(quads([[0, 0.004, 0, w * 1.05, 0, d * 1.1, r()]], true), M.ember, 3));
    const back = o.back !== undefined ? o.back : d * 0.6, gw = o.gw || w * 1.5, gh = o.gh || h * 1.5;
    g.add(fxMesh(quads([[0, gh * 0.5 - h * 0.15, -back, gw, 0, gh, r()]]), M.glow, 2));
    // 불티
    const ns = o.sparks !== undefined ? o.sparks : (wood ? 12 : 7);
    if (ns > 0) {
      const sp = [], sd = [], rs = [];
      for (let i = 0; i < ns; i++) { sp.push((r() - 0.5) * w * 0.7, h * 0.2, (r() - 0.5) * d * 0.5); sd.push(r()); rs.push(h * (1.3 + r() * 1.4)); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
      geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(sd, 1));
      geo.setAttribute('aRise', new THREE.Float32BufferAttribute(rs, 1));
      const pts = new THREE.Points(geo, M.spark);
      pts.onBeforeRender = beforeRender; pts.renderOrder = 5; pts.frustumCulled = false; pts.userData.fx = true;
      g.add(pts);
    }
    return g;
  };
})();

// 19개 테마의 소품 파일 이름. 갤러리와 게임이 이 목록으로 소품 파일을 불러온다.
G.PROP_THEMES = [
  '01-yellow-room', '02-leavenworth', '03-koki', '04-injuu', '05-trent', '06-big-bow', '07-kotou-no-oni',
  '08-yaneura', '09-greene', '10-toudaiki', '11-shinri-shiken', '12-crystal-stopper', '13-kokushikan',
  '14-main', '15-tomurai', '16-d-zaka', '17-nisen-douka', '18-furenzoku', '19-dogura-magura',
];

// 테마 하나의 소품 파일을 필요할 때 불러온다(게임은 방에 들어갈 때만 그 테마 소품을 받는다).
G.loadPropTheme = (() => {
  const state = {};   // id -> 'loading' | 'done'
  const waiting = {};
  return (id, done) => {
    if (state[id] === 'done' || (G.PropLib.list(id).length && !state[id])) { state[id] = 'done'; if (done) done(); return; }
    (waiting[id] = waiting[id] || []).push(done);
    if (state[id] === 'loading') return;
    state[id] = 'loading';
    const s = document.createElement('script');
    s.src = `js/props/${id}.js?v=185`;
    s.onload = s.onerror = () => { state[id] = 'done'; (waiting[id] || []).forEach((f) => f && f()); waiting[id] = []; };
    document.head.appendChild(s);
  };
})();

// 소품 파일을 있는 것만 불러온다(없는 파일은 건너뛴다). 갤러리용.
G.loadPropThemes = (base, done) => {
  let left = G.PROP_THEMES.length;
  G.PROP_THEMES.forEach((t) => {
    const s = document.createElement('script');
    s.src = `${base}js/props/${t}.js?t=${Date.now()}`;
    s.onload = s.onerror = () => { if (--left === 0 && done) done(); };
    document.head.appendChild(s);
  });
};
