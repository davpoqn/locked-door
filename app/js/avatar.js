// 사람 캐릭터.
// 플레이어: 탐정(남·여) 중 하나를 고른다. 고른 것은 브라우저에 저장된다. 그림은 js/detective.js(평면 만화풍).
//   load() 의 색(topColor=코트, skin)은 1인칭 손과 조감 시점의 말 색에 쓴다.
// build(cfg): 등장인물 소품(props/common.js 'person')이 쓰는 3D 사람 모델.
window.G = window.G || {};

G.Avatar = (() => {
  const KEY = 'lockeddoor.detective.v2';   // 값: 'm' | 'f'. v1 은 고르기를 없애기 전(12-02)의 값이라 버린다
  // 범용 기본값(등장인물 소품·갤러리용)
  const DEFAULT = {
    skin: '#f0cfae', hair: 'short', hairColor: '#2b2019', eyes: '#2a1c12',
    top: 'hoodie', topColor: '#3f6d9c', bottom: 'pants', bottomColor: '#28324a', shoes: '#e8e4da',
    glasses: false, cap: false, headphones: false, scarf: false, backpack: false,
  };
  // 플레이어 탐정 두 사람(3D 로 세울 일이 있으면 코트 차림 사람으로 보인다)
  const PRESET = {
    m: { sex: 'm', skin: '#f6cfae', hair: 'short', hairColor: '#3a2a22', eyes: '#2a1c12', top: 'coat', topColor: '#d4a256', bottom: 'pants', bottomColor: '#2b3152', shoes: '#1d1b22' },
    f: { sex: 'f', skin: '#f6cfae', hair: 'bob', hairColor: '#6a3a24', eyes: '#2a1c12', top: 'coat', topColor: '#d4a256', bottom: 'skirt', bottomColor: '#4a3a4e', shoes: '#1d1b22' },
  };

  // 고른 탐정. 2026-12-02 에 고르기를 없앴다가, 여자 탐정 3D 모델(models/detective_f.vrm)을 만들며 설정의 "탐정" 칸으로 되살렸다(12-09).
  function sex() {
    try { return localStorage.getItem(KEY) === 'f' ? 'f' : 'm'; } catch (e) { return 'm'; }
  }
  const look = (s) => Object.assign({}, PRESET[s === 'f' ? 'f' : 'm']);
  function load() { return look(sex()); }
  function save(s) { try { localStorage.setItem(KEY, s === 'f' ? 'f' : 'm'); } catch (e) { /* 저장 공간 없음 */ } }
  function saved() { try { return !!localStorage.getItem(KEY); } catch (e) { return true; } }

  const hex = (s) => parseInt(String(s).slice(1), 16);
  const shade = (n, f) => {
    const r = Math.min(255, Math.round(((n >> 16) & 255) * f)), g = Math.min(255, Math.round(((n >> 8) & 255) * f)), b = Math.min(255, Math.round((n & 255) * f));
    return (r << 16) | (g << 8) | b;
  };

  // 머리 위를 덮는 반구 껍질. tilt 만큼 뒤로 젖혀 이마는 드러나고 뒤통수는 덮인다.
  function cap(r, thetaLen, tilt, color, y = 0, z = 0) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18, 0, Math.PI * 2, 0, thetaLen), G.Toon.mat(color, { side: THREE.DoubleSide }));
    m.rotation.x = -tilt; m.position.set(0, y, z);
    m.castShadow = true;
    G.Toon.ink(m, 0.008, false);
    return m;
  }
  function build(cfg) {
    const T = G.Toon;
    const c = Object.assign({}, DEFAULT, cfg || {});
    const skin = hex(c.skin), hair = hex(c.hairColor), top = hex(c.topColor), bot = hex(c.bottomColor), shoe = hex(c.shoes);
    const longSleeve = c.top !== 'tshirt';
    const HIP = 0.8;
    const g = new THREE.Group();
    const body = new THREE.Group(); g.add(body);
    const o = { t: 0.011, edges: false };

    // 다리
    const legs = [-1, 1].map((side) => {
      const hip = new THREE.Group(); hip.position.set(side * 0.085, HIP, 0);
      hip.add(T.cyl(0.074, 0.062, 0.39, c.bottom === 'skirt' ? skin : bot, 0, -0.195, 0, o));
      if (c.bottom === 'shorts') hip.add(T.cyl(0.078, 0.07, 0.2, bot, 0, -0.1, 0, o));
      const knee = new THREE.Group(); knee.position.y = -0.39; hip.add(knee);
      knee.add(T.cyl(0.058, 0.046, 0.34, c.bottom === 'pants' ? bot : skin, 0, -0.17, 0, o));
      knee.add(T.box(0.1, 0.075, 0.23, shoe, 0, -0.36, 0.045, { t: 0.011 }));
      knee.add(T.box(0.104, 0.02, 0.234, shade(shoe, 0.6), 0, -0.392, 0.045, { ink: false }));
      body.add(hip);
      return { hip, knee };
    });

    // 몸통
    body.add(T.cyl(0.15, 0.15, 0.14, bot, 0, HIP + 0.03, 0, o));
    const torso = T.cyl(0.168, 0.148, 0.46, top, 0, HIP + 0.27, 0, o); torso.scale.z = 0.74; body.add(torso);
    if (c.bottom === 'skirt') body.add(T.cyl(0.15, 0.25, 0.3, bot, 0, HIP - 0.1, 0, o));
    if (c.top === 'coat') { const s = T.cyl(0.17, 0.215, 0.36, top, 0, HIP - 0.08, 0, o); s.scale.z = 0.78; body.add(s); }
    if (c.top === 'jacket' || c.top === 'coat') {
      body.add(T.box(0.07, 0.4, 0.02, 0xe8e4da, 0, HIP + 0.28, 0.118, { ink: false }));
      body.add(T.box(0.06, 0.08, 0.03, shade(top, 0.75), -0.06, HIP + 0.46, 0.105, { ink: false, rz: 0.5 }));
      body.add(T.box(0.06, 0.08, 0.03, shade(top, 0.75), 0.06, HIP + 0.46, 0.105, { ink: false, rz: -0.5 }));
    }
    if (c.top === 'hoodie') {
      const hood = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.045, 10, 20), T.mat(shade(top, 0.85)));
      hood.position.set(0, HIP + 0.5, -0.06); hood.rotation.x = Math.PI / 2 + 0.5; T.ink(hood, 0.008, false); body.add(hood);
      body.add(T.box(0.2, 0.09, 0.02, shade(top, 0.82), 0, HIP + 0.13, 0.112, { ink: false }));
      body.add(T.box(0.008, 0.12, 0.008, 0xe8e4da, -0.04, HIP + 0.4, 0.115, { ink: false }));
      body.add(T.box(0.008, 0.12, 0.008, 0xe8e4da, 0.04, HIP + 0.4, 0.115, { ink: false }));
    }
    if (c.top === 'tshirt') body.add(T.box(0.11, 0.02, 0.02, shade(top, 0.7), 0, HIP + 0.49, 0.1, { ink: false }));

    // 팔
    const arms = [-1, 1].map((side) => {
      const sh = new THREE.Group(); sh.position.set(side * 0.215, HIP + 0.44, 0); sh.rotation.z = side * 0.07;
      sh.add(T.ball(0.068, top, 0, 0.0, 0, { t: 0.01 }));
      if (longSleeve) sh.add(T.cyl(0.05, 0.045, 0.28, top, 0, -0.14, 0, o));
      else { sh.add(T.cyl(0.058, 0.054, 0.12, top, 0, -0.06, 0, o)); sh.add(T.cyl(0.044, 0.041, 0.18, skin, 0, -0.19, 0, o)); }
      const el = new THREE.Group(); el.position.y = -0.28; sh.add(el);
      el.add(T.cyl(0.043, 0.037, 0.25, longSleeve ? top : skin, 0, -0.125, 0, o));
      el.add(T.ball(0.045, skin, 0, -0.27, 0.005, { t: 0.008 }));
      body.add(sh);
      return { sh, el };
    });

    // 목, 머리
    body.add(T.cyl(0.05, 0.056, 0.09, skin, 0, HIP + 0.53, 0, o));
    const head = new THREE.Group(); head.position.set(0, HIP + 0.68, 0.005); head.rotation.x = -0.12; body.add(head);
    const skull = T.ball(0.14, skin, 0, 0, 0, { t: 0.01 }); skull.scale.set(0.93, 1.05, 0.97); head.add(skull);
    [-1, 1].forEach((s) => {
      const ear = T.ball(0.03, skin, s * 0.13, -0.005, 0, { t: 0.006 }); ear.scale.set(0.6, 1, 0.8); head.add(ear);
      const white = T.ball(0.031, 0xffffff, s * 0.05, 0.012, 0.117, { ink: false }); white.scale.set(1, 1.2, 0.45); head.add(white);
      head.add(T.ball(0.021, hex(c.eyes), s * 0.05, 0.01, 0.13, { ink: false }));
      head.add(T.ball(0.006, 0xffffff, s * 0.05 + 0.006, 0.017, 0.144, { ink: false }));
      head.add(T.box(0.056, 0.016, 0.014, shade(hair, 0.8), s * 0.05, 0.06, 0.124, { ink: false, rz: -s * 0.12 }));
      head.add(T.ball(0.02, 0xec9d8f, s * 0.085, -0.04, 0.105, { ink: false }));
    });
    head.add(T.ball(0.018, shade(skin, 0.9), 0, -0.022, 0.137, { ink: false }));
    head.add(T.box(0.045, 0.01, 0.01, 0x9a4a4a, 0, -0.068, 0.124, { ink: false }));

    // 머리카락
    if (c.hair === 'buzz') head.add(cap(0.147, 1.75, 0.38, hair, 0.005, -0.005));
    if (c.hair === 'short' || c.hair === 'ponytail') {
      head.add(cap(0.153, 1.78, 0.55, hair, 0.012, -0.008));
      head.add(T.box(0.2, 0.05, 0.05, hair, 0, 0.1, 0.1, { t: 0.008, rx: -0.55 }));
    }
    if (c.hair === 'bob' || c.hair === 'long') {
      head.add(cap(0.158, 2.25, 0.72, hair, 0.01, -0.01));
      head.add(T.box(0.22, 0.05, 0.05, hair, 0, 0.1, 0.1, { t: 0.008, rx: -0.55 }));
    }
    if (c.hair === 'long') {
      const back = T.box(0.25, 0.3, 0.06, hair, 0, -0.2, -0.1, { t: 0.01, rx: 0.12 }); head.add(back);
    }
    if (c.hair === 'ponytail') {
      head.add(T.ball(0.03, shade(hair, 0.7), 0, 0.02, -0.15, { t: 0.006 }));
      head.add(T.cyl(0.04, 0.022, 0.26, hair, 0, -0.1, -0.2, { rx: 0.35, t: 0.008 }));
    }
    if (c.hair === 'curly') {
      for (let i = 0; i < 26; i++) {
        const th = (i / 26) * Math.PI * 2 * 3.1, ph = 0.25 + (i % 7) * 0.2;
        const x = Math.sin(ph) * Math.cos(th) * 0.14, y = Math.cos(ph) * 0.14 + 0.02, z = Math.sin(ph) * Math.sin(th) * 0.14 - 0.02;
        if (z > 0.06 && y < 0.09) continue;
        head.add(T.ball(0.05, hair, x, y, z, { t: 0.006 }));
      }
    }

    // 소품
    if (c.glasses) {
      [-1, 1].forEach((s) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.006, 8, 20), T.mat(0x1a1a1a));
        ring.position.set(s * 0.05, 0.012, 0.142); head.add(ring);
        head.add(T.box(0.06, 0.006, 0.006, 0x1a1a1a, s * 0.105, 0.015, 0.09, { ink: false, ry: s * 0.9 }));
      });
      head.add(T.box(0.03, 0.006, 0.006, 0x1a1a1a, 0, 0.018, 0.146, { ink: false }));
    }
    if (c.cap) {
      head.add(cap(0.16, 1.45, 0.3, shade(top, 0.9), 0.02, -0.005));
      const brim = T.cyl(0.11, 0.11, 0.014, shade(top, 0.75), 0, 0.085, 0.13, { t: 0.006 }); brim.scale.z = 0.8; brim.rotation.x = 0.12; head.add(brim);
    }
    if (c.headphones) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.014, 8, 24, Math.PI), T.mat(0x26292f));
      band.position.set(0, 0.0, -0.01); T.ink(band, 0.006, false); head.add(band);
      [-1, 1].forEach((s) => head.add(T.cyl(0.05, 0.05, 0.04, 0x26292f, s * 0.15, -0.01, 0, { rz: Math.PI / 2, t: 0.008 })));
    }
    if (c.scarf) {
      const sc = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.035, 10, 20), T.mat(0xc94a3d));
      sc.position.set(0, HIP + 0.52, 0.0); sc.rotation.x = Math.PI / 2; T.ink(sc, 0.008, false); body.add(sc);
      body.add(T.box(0.06, 0.2, 0.03, 0xc94a3d, 0.05, HIP + 0.4, 0.11, { t: 0.008, rz: 0.1 }));
    }
    if (c.backpack) {
      body.add(T.box(0.27, 0.33, 0.13, 0xd0a13a, 0, HIP + 0.27, -0.17, { t: 0.011 }));
      body.add(T.box(0.2, 0.1, 0.03, 0xb88a2a, 0, HIP + 0.18, -0.24, { t: 0.008 }));
      [-1, 1].forEach((s) => body.add(T.box(0.035, 0.36, 0.03, 0x6b4a1d, s * 0.09, HIP + 0.32, 0.105, { ink: false })));
    }

    // 걷기 애니메이션
    function animate(t, amp) {
      const sw = Math.sin(t) * 0.5 * amp;
      legs[0].hip.rotation.x = sw; legs[1].hip.rotation.x = -sw;
      legs[0].knee.rotation.x = Math.max(0, -Math.sin(t)) * 0.8 * amp;
      legs[1].knee.rotation.x = Math.max(0, Math.sin(t)) * 0.8 * amp;
      if (!g.userData.posed) {
        arms[0].sh.rotation.x = -sw * 0.85; arms[1].sh.rotation.x = sw * 0.85;
        arms[0].el.rotation.x = -0.15 - amp * 0.25; arms[1].el.rotation.x = -0.15 - amp * 0.25;
      }
      body.position.y = Math.abs(Math.sin(t)) * 0.025 * amp;
    }
    function pose(name) {
      if (name === 'torch') {
        g.userData.posed = true;
        arms[1].sh.rotation.x = -1.35; arms[1].el.rotation.x = -0.1;
        const torch = T.cyl(0.03, 0.025, 0.17, 0x3a3d44, 0, -0.29, 0.03, { rx: Math.PI / 2, t: 0.008 });
        arms[1].el.add(torch);
        return torch;
      }
      return null;
    }
    g.userData.animate = animate;
    g.userData.pose = pose;
    g.userData.head = head;
    animate(0, 0);
    return g;
  }

  return { DEFAULT, PRESET, sex, look, load, save, saved, build };
})();
