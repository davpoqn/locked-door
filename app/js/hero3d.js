// 탐정 3D 모델(VRM, 애니풍 사람). 한 번 불러 두고 방의 말(token)에 붙여 쓴다.
//   G.Hero3D.load()          → Promise(불러오면 true)
//   G.Hero3D.ready           → 불러왔는가
//   G.Hero3D.attach(group)   → 모델을 이 그룹으로 옮긴다(앞 그룹에서 빠진다)
//   G.Hero3D.pose(dt, walkT, amp, time) → 걷기·숨쉬기·눈 깜빡임
//   G.Hero3D.bone('rightHand') → 그 뼈(처음 화면에서 팔을 따로 움직일 때), G.Hero3D.owner() → 지금 모델이 붙은 그룹
//   G.Hero3D.hand('r', 1) 주먹, face({ fun: 0.6 }) 표정, look(camera) 눈동자
// 모델: 고른 탐정(G.Avatar.sex())에 따라 models/detective_m.vrm · detective_f.vrm (VRoid CC0 남·여 기본형 + 트렌치코트·모자,
//   design/prototypes/vrm/blender 의 build.py · build_f.py 로 만듦). 둘 다 한 번 불러 두고, 탐정을 바꾸면 붙어 있던 자리에서 바로 바꿔 낀다.
//   고른 탐정의 모델을 아직 못 불러왔으면 ready 가 false 라 각 화면이 예전 그림(2D)으로 그린다.
// 아티팩트 판은 .vrm 을 실을 수 없어 같은 이름의 .b64.txt(base64 글자)를 읽는다.
window.G = window.G || {};
G.Hero3D = (() => {
  const URLS = { m: 'models/detective_m.vrm', f: 'models/detective_f.vrm' };
  const kindNow = () => (G.Avatar && G.Avatar.sex ? G.Avatar.sex() : 'm');
  const cache = {}, loadingK = {};   // 탐정 종류 → { vrm, B } · 불러오는 중인 Promise
  let vrm = null, B = null, kind = null, blinkT = 2, blink = 0;

  const canLoad = () => !!(window.THREE && THREE.GLTFLoader && THREE.VRM && THREE.VRMSchema);
  function fromB64(txt) {
    const raw = atob(txt.trim()), bin = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i);
    return bin.buffer;
  }
  // 코트 아랫자락이 허벅지를 따라가게: 원래는 거의 엉덩이에만 붙어 있어(엉덩이 71%·다리 15%씩) 무릎을 굽히면 다리가 코트를 뚫고 나온다.
  // 허리 아래로 내려갈수록 그쪽 허벅지에 더 붙인다(가운데는 두 다리 반반, 맨 아래는 다리 85%).
  function coatFollowsLegs(root) {
    const m = new THREE.Matrix4();
    root.traverse((o) => {
      if (!o.isSkinnedMesh || !o.parent || o.parent.name !== 'DetectiveCoat') return;
      const bones = o.skeleton.bones, ix = (n) => bones.findIndex((b) => b.name === n);
      const H = ix('J_Bip_C_Hips'), L = ix('J_Bip_L_UpperLeg'), R = ix('J_Bip_R_UpperLeg');
      if (H < 0 || L < 0 || R < 0) return;
      const at = (j) => new THREE.Vector3().setFromMatrixPosition(m.copy(o.skeleton.boneInverses[j]).invert());
      const pL = at(L), pR = at(R), top = (pL.y + pR.y) / 2, mid = (pL.x + pR.x) / 2, half = Math.abs(pL.x - pR.x) / 2 || 0.08, sL = Math.sign(pL.x - mid) || 1;
      const pos = o.geometry.attributes.position, si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i); if (y > top + 0.08) continue;
        let other = 0;
        for (let k = 0; k < 4; k++) { const b = si.array[i * 4 + k]; if (sw.array[i * 4 + k] > 0 && b !== H && b !== L && b !== R) other += sw.array[i * 4 + k]; }
        if (other > 0.05) continue;   // 소매 끝 같은 다른 부분은 건드리지 않는다
        const dd = Math.min(1, Math.max(0, (top + 0.08 - y) / 0.3)), d = 0.88 * (1 - (1 - dd) ** 3);
        const sx = Math.min(1, Math.max(0, ((pos.getX(i) - mid) * sL) / half * 0.5 + 0.5)), k = sx * sx * (3 - 2 * sx);   // 1 = 왼다리 쪽
        si.array[i * 4] = H; si.array[i * 4 + 1] = L; si.array[i * 4 + 2] = R; si.array[i * 4 + 3] = H;
        sw.array[i * 4] = 1 - d; sw.array[i * 4 + 1] = d * k; sw.array[i * 4 + 2] = d * (1 - k); sw.array[i * 4 + 3] = 0;
      }
      si.needsUpdate = true; sw.needsUpdate = true;
    });
  }
  function setup(v) {
    vrm = v;
    try { coatFollowsLegs(v.scene); } catch (e) { /* 코트가 없는 모델 */ }
    v.scene.rotation.y = Math.PI;   // VRM 0.x 는 -z 를 본다 → 말의 앞(+z)으로
    v.scene.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = false; o.userData.hero = true; } });
    const N = THREE.VRMSchema.HumanoidBoneName, g = (n) => v.humanoid.getBoneNode(n);
    B = { hips: g(N.Hips), spine: g(N.Spine), chest: g(N.Chest), head: g(N.Head),
      lUA: g(N.LeftUpperArm), lLA: g(N.LeftLowerArm), rUA: g(N.RightUpperArm), rLA: g(N.RightLowerArm),
      lUL: g(N.LeftUpperLeg), lLL: g(N.LeftLowerLeg), lF: g(N.LeftFoot), rUL: g(N.RightUpperLeg), rLL: g(N.RightLowerLeg), rF: g(N.RightFoot) };
    if (Object.values(B).some((b) => !b)) { vrm = null; B = null; return false; }
    // 손목: 처음 불러온 모양(손등과 손목이 일자)을 기억해 두고 pose 때마다 되돌린다. 인트로의 하이파이브·열쇠·인사가 손목을 꺾은 뒤
    // 그 각도가 남아 손이 직각으로 꺾여 보였다(12-10 사용자: 서재에 서 있을 때처럼 일자로)
    B.hands = [g(N.LeftHand), g(N.RightHand)].filter(Boolean);
    B.hands.forEach((b) => { if (!b.userData.rest) b.userData.rest = b.quaternion.clone(); });
    pose(0, 0, 0, 0);
    return true;
  }
  // 그 종류 모델을 지금 모델로: 앞 모델이 어딘가 붙어 있었으면 그 자리에 새 모델을 끼운다(화면들은 owner() 로 같은 그룹을 본다)
  function activate(k) {
    const c = cache[k];
    if (!c) return false;
    if (vrm && vrm !== c.vrm && vrm.scene.parent) { const par = vrm.scene.parent; par.remove(vrm.scene); par.add(c.vrm.scene); }
    vrm = c.vrm; B = c.B; kind = k;
    G.Honors?.dress(vrm,kind);
    return true;
  }
  // load(k): 그 종류(기본은 지금 고른 탐정)를 불러 둔다. 지금 고른 탐정이면 바로 끼운다(다른 종류는 미리 불러 두기만)
  function load(k0) {
    const k = k0 || kindNow();
    if (cache[k]) { if (kindNow() === k) activate(k); return Promise.resolve(true); }
    if (loadingK[k]) return loadingK[k];
    loadingK[k] = new Promise((res) => {
      if (!canLoad()) return res(false);
      const done = (v) => {
        const prev = { vrm, B };
        G.Atelier?.prepare(v,k);
        const ok = setup(v);   // setup 은 vrm·B 를 채운다 → 이 종류 몫으로 떼어 두고 앞 모델로 되돌린다
        const entry = { vrm, B };
        vrm = prev.vrm; B = prev.B;
        if (!ok) return res(false);
        cache[k] = entry;
        if (kindNow() === k) activate(k);
        res(true);
      };
      const parse = (buf) => new THREE.GLTFLoader().parse(buf, '', (gltf) => {
        try { THREE.VRMUtils.removeUnnecessaryJoints(gltf.scene); } catch (e) { /* 그대로 */ }
        THREE.VRM.from(gltf).then(done).catch(() => res(false));
      }, () => res(false));
      const url = URLS[k];
      const asText = () => fetch(url.replace(/\.vrm$/, '.b64.txt'))
        .then((r) => (r.ok ? r.text() : Promise.reject(r.status))).then((t) => parse(fromB64(t))).catch(() => res(false));
      fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then(parse).catch(asText);
    });
    return loadingK[k];
  }
  function attach(group) {
    if (cache[kindNow()] && kind !== kindNow()) activate(kindNow());
    if (!vrm || kind !== kindNow()) return false;
    Object.values(cache).forEach((c) => { if (c.vrm !== vrm && c.vrm.scene.parent === group) group.remove(c.vrm.scene); });   // 다른 탐정이 붙어 있던 자리
    if (vrm.scene.parent) vrm.scene.parent.remove(vrm.scene);
    G.Honors?.dress(vrm,kind);
    group.add(vrm.scene);
    return true;
  }
  // 손가락: k 0(편 손)~1(주먹), th 엄지(0~1). 오른손은 손가락이 +x, 손바닥이 -y 라 z 를 음(-)으로 돌리면 손바닥 쪽으로 접힌다(왼손은 반대).
  const FING = ['Index', 'Middle', 'Ring', 'Little'], SEG = ['Proximal', 'Intermediate', 'Distal'];
  const THUMB = [[0.45, -0.7, -0.55], [0.35, -0.35, 0.87], [0, -0.15, 1]];   // 오른손 주먹일 때 엄지 세 마디 방향(손가락 +x, 손바닥 -y, 앞 -z)
  const _acc = new THREE.Quaternion(), _tq = new THREE.Quaternion(), _tv = new THREE.Vector3(), _tr = new THREE.Vector3();
  //   o.per = [검지, 중지, 약지, 새끼] 손가락마다 굽힘(주면 k 대신), o.thumb = 엄지 세 마디 방향(기본은 주먹)
  function hand(side, k, th = k, o) {
    if (!vrm) return;
    const S = side === 'r' ? 'right' : 'left', sg = side === 'r' ? -1 : 1, g = (n) => vrm.humanoid.getBoneNode(n);
    // 쉴 때는 검지가 가장 덜, 새끼손가락이 가장 많이 굽는다(사람 손이 힘을 빼면 그렇다). 손가락은 벌리지 않는다.
    const per = o && o.per;
    FING.forEach((f, i) => SEG.forEach((sgm, j) => {
      const b = g(S + f + sgm); if (!b) return;
      const fan=o?.openPalm&&j===0?-sg*[.089,.018,-.052,-.129][i]*Math.max(0,1-1.7*per[i]):0;
      b.rotation.set(0, fan, sg * [1.35, 1.6, 1.05][j] * (per ? per[i] : k * (1 + (1 - k) * (i * 0.25 - 0.15))));
    }));
    const TD = (o && o.thumb) || THUMB;
    // 엄지: 마디마다 손 좌표에서 가리킬 방향을 정해(주먹이면 손바닥 밑으로 내려와 접힌 손가락 앞을 가로지른다) 그쪽으로 돌린다
    const ts = ['ThumbProximal', 'ThumbIntermediate', 'ThumbDistal'].map((n) => g(S + n));
    _acc.identity();
    ts.forEach((b, i) => {
      if (!b) return;
      _tr.copy((ts[i + 1] || b).position).normalize();
      const D = TD[i];
      _tv.set(side === 'r' ? D[0] : -D[0], D[1], D[2]).normalize().applyQuaternion(_tq.copy(_acc).invert());
      _tq.setFromUnitVectors(_tr, _tv);
      b.quaternion.identity().slerp(_tq, th);
      _acc.multiply(b.quaternion);
    });
  }
  // 걷기: 팔은 몸 옆으로 내려 다리와 엇갈려 흔든다(팔꿈치는 늘 조금 굽힌다). 앞으로 넘어오는 다리는 무릎을 굽힌다.
  // 서 있으면 한쪽 무릎을 풀고 골반을 살짝 기울인다(꼿꼿한 차렷 자세가 되지 않게), 숨쉬기와 두리번. 손가락은 반쯤 굽힌다.
  function pose(dt, walkT, amp, time, stride = 1) {   // stride: 보폭(1 보통, 1.6 성큼성큼)
    if (!B) return;
    const a = amp, s = Math.sin(walkT), c = Math.cos(walkT), still = 1 - a, br = Math.sin(time * 1.7);
    B.lUA.rotation.set(-s * 0.42 * a + 0.06 * still, 0, 1.3 + 0.012 * br * still); B.rUA.rotation.set(s * 0.42 * a + 0.06 * still, 0, -1.3 - 0.012 * br * still);
    // 팔꿈치: 서 있을 땐 거의 쭉 편다(12-10 사용자: 팔꿈치가 굽지 않게). 걸을 때 앞으로 흔드는 팔만 살짝 굽는다
    B.lLA.rotation.set(0, -0.05 - Math.max(0, -s) * 0.18 * a, 0); B.rLA.rotation.set(0, 0.05 + Math.max(0, s) * 0.18 * a, 0);
    // 다리: 앞으로는 크게, 뒤로는 조금만 찬다. 뒤로 크게 차면 종아리·부츠가 트렌치코트 뒷자락을 뚫고 나온다(2026-12-07).
    const swing = (v) => (v > 0 ? v * 0.42 : v * 0.12) * a * stride;   // + 앞, - 뒤
    B.lUL.rotation.set(swing(s) + 0.04 * still, 0, 0); B.rUL.rotation.set(swing(-s), 0, 0);
    B.lLL.rotation.x = -Math.max(0, c) * 0.55 * a - 0.1 * still; B.rLL.rotation.x = -Math.max(0, -c) * 0.55 * a;
    B.lF.rotation.x = Math.max(0, c) * 0.3 * a + 0.05 * still; B.rF.rotation.x = Math.max(0, -c) * 0.3 * a;
    B.hips.rotation.set(0, s * 0.08 * a, 0.025 * still + s * 0.025 * a);
    B.spine.rotation.set(-0.05 * a, -s * 0.06 * a, -0.03 * still);
    B.chest.rotation.set(-br * 0.015 * still, s * 0.04 * a, 0);
    B.head.rotation.set(0.04 * a, Math.sin(time * 0.45) * 0.18 * still, 0.035 * still);
    hand('l', 0.35, 0.5); hand('r', 0.35, 0.5);
    if (B.hands) B.hands.forEach((b) => b.quaternion.copy(b.userData.rest));   // 손목은 일자로(장면이 꺾은 각도를 남기지 않는다)
    blinkT -= dt; if (blinkT < 0) { blink = 0.16; blinkT = 2.2 + Math.random() * 3; }
    let bv = 0; if (blink > 0) { blink -= dt; bv = Math.sin(Math.max(0, blink) / 0.16 * Math.PI); }
    try { vrm.blendShapeProxy.setValue(THREE.VRMSchema.BlendShapePresetName.Blink, bv); } catch (e) { /* 표정 없음 */ }
    vrm.update(dt);
  }
  // 표정(VRM 표정 이름: fun, joy, blink_l, blink_r, angry, sorrow, surprised, a·i·u·e·o): pose() 보다 먼저 부른다
  function face(w) { if (!vrm || !vrm.blendShapeProxy) return; for (const k in w) try { vrm.blendShapeProxy.setValue(k, w[k]); } catch (e) { /* 없는 표정 */ } }
  // 눈동자가 볼 곳(Object3D, 없으면 null): vrm.update 에서 따라간다
  function look(target) { if (vrm && vrm.lookAt) vrm.lookAt.target = target || null; }
  const bone = (n) => (vrm ? vrm.humanoid.getBoneNode(n) : null);
  const owner = () => (vrm ? vrm.scene.parent : null);
  // fresh(renderer): 이 renderer 가 모델을 다시 그릴 때 빛 uniform 을 자기 장면 것으로 다시 걸게 한다.
  // 재질(MToon, ShaderMaterial)의 빛 uniform 은 마지막으로 프로그램을 고른 renderer 의 빛 배열을 가리킨다(아래 fpShot·intro3d.js freshMats).
  // 서재가 모델을 그린 뒤 방이 빛 구성이 같은 방(같은 방 이어하기)을 다시 그리면 three 가 다시 걸지 않아
  // 서재의 짧은 그림자 배열을 읽다 오류로 그리기가 멈췄다(12-14: 서재로 나갔다 이어하기 → 검은 화면). 반대로 서재 열기도 실패했다.
  // 옷(atelier.js)을 화면 밖에서 갈아입히면(체험 6시간이 놀이 중에 끝남 등) 되돌린 원래 재질도 같은 문제가 생긴다 →
  // fresh 를 부른 renderer 를 기억해 두고 freshAll 로 모두 다시 걸게 한다. 버린 renderer 는 forget 으로 뺀다.
  const renderers = new Set();
  function forget(renderer) { renderers.delete(renderer); }
  function freshAll() { renderers.forEach(fresh); }
  function fresh(renderer) {
    if (!renderer || !renderer.properties) return;
    renderers.add(renderer);
    Object.values(cache).forEach((c) => c.vrm.scene.traverse((o) => {
      if (o.material) [].concat(o.material).forEach((m) => { if (m) renderer.properties.get(m).lightsStateVersion = -1; });
    }));
  }
  const model = () => vrm;
  // 다른 종류 모델(불러 둔 것만): 인트로 첫 장면처럼 두 탐정을 함께 세울 때
  const modelOf = (k) => (cache[k] ? cache[k].vrm : null);
  // 잠깐 그 종류 모델을 지금 모델로 삼아 fn 을 부른다(pose·face·look·hand·bone 이 그 모델에 적용). 끝나면 되돌린다
  function withModel(k, fn) {
    const c = cache[k];
    if (!c) return;
    const pv = vrm, pB = B, pk = kind;
    vrm = c.vrm; B = c.B; kind = k;
    try { fn(); } finally { vrm = pv; B = pB; kind = pk; }
  }
  // ---------- 1인칭 손: 그 탐정 모델의 팔(코트 소매·손)을 눈 자리에서 찍은 그림 ----------
  // fpShot(k, renderer, side, t, F) → { cv, x, y, F } (아직 못 불러왔거나 못 찍으면 null)
  //   side 'r'|'l': 그 팔만 앞으로 들고 다른 팔은 내린다. t: 0 쉬는 자세 → 1 물건 쪽으로 손을 뻗은 자세.
  //   눈 자리에서 F×F 정사각 화면(둘레 여유 20% 더)으로 찍어 팔이 보이는 곳만 잘라 낸다: cv 는 알파 있는 그림(canvas), x·y 는 그 그림이 F×F 화면에서 놓이는 왼쪽 위.
  //   머리(얼굴·머리카락·모자)는 머리뼈를 아주 작게 줄여 감춘다. 함께 쓰는 모델을 이 함수 안에서만 잠깐 빌린다:
  //   부모·자리·모든 뼈를 그대로 되돌리고, 같은 renderer 의 렌더 타깃에 그려 읽으므로 다른 화면에는 보이지 않는다.
  let fpRig = null;
  const _V = () => new THREE.Vector3();
  const _fa0 = _V(), _fu0 = _V(), _fc0 = _V(), _fa = _V(), _fu = _V(), _fc = _V(), _fd = _V(), _fp = _V();
  const _fm1 = new THREE.Matrix4(), _fm2 = new THREE.Matrix4(), _fpq = new THREE.Quaternion(), _fqw = new THREE.Quaternion();
  // 뼈 b 를 월드에서 along 쪽(그 뼈 → child)으로 겨누고, 뼈의 +y(손등 쪽, T자세에서 손바닥은 -y)가 up 쪽을 보게 돌린다
  function aimBone(b, child, along, up) {
    if (!b || !child) return;
    _fa0.copy(child.position).normalize(); _fu0.set(0, 1, 0).addScaledVector(_fa0, -_fa0.y).normalize(); _fc0.crossVectors(_fa0, _fu0);
    _fa.copy(along).normalize(); _fu.copy(up).addScaledVector(_fa, -up.dot(_fa)).normalize(); _fc.crossVectors(_fa, _fu);
    _fm1.makeBasis(_fa0, _fu0, _fc0).transpose(); _fm2.makeBasis(_fa, _fu, _fc).multiply(_fm1);
    _fqw.setFromRotationMatrix(_fm2);
    b.parent.getWorldQuaternion(_fpq);
    b.quaternion.copy(_fpq.invert().multiply(_fqw));
    b.updateMatrixWorld(true);
  }
  // 자세·카메라 값(점검용으로 G.Hero3D.fpTune 에서 바꿔 볼 수 있다). 자리는 눈에서 [옆(바깥), 위, 앞] m, 여자 모델 팔 길이 기준
  // 팔꿈치를 많이 굽히면 남자 모델 코트 소매가 팔꿈치에서 톱니처럼 접혀 보여(2026-12-10) 쉬는 자세도 팔을 꽤 뻗는다.
  // 쉬는 손(12-10 사용자: 걸을 때 손이 좀비 손 같다): 손등을 위로 든 채 앞으로 내민 갈고리 손 대신, 손을 더 낮고 몸 가까이 두고
  // 손바닥은 안쪽(엄지 위), 손가락은 힘을 빼 살짝만 굽혀 앞아래로. 뻗을 때(reach)만 손등을 위로 하고 편다
  const FPT = { eye: [0.07, 0.07], cam: 0.03, pitch: 0.38, fov: 55, rest: [0.17, -0.33, 0.28], reach: [0.07, -0.15, 0.43],
    twist: [1.0, 0.3], handUp: [-0.5, 0.08], handIn: 0.3, curl: [0.12, 0.06], thumb: [0.25, 0.12] };
  // 같은 모델의 재질(MToon, ShaderMaterial)을 여러 renderer(처음 화면·서재·방)가 함께 쓴다. three r128 은 재질의 빛 uniform 이
  // 마지막으로 프로그램을 고른 renderer·장면의 빛 배열을 가리키게 둔다(intro3d.js freshMats 참고). 그래서 찍기 전에 이 renderer 가
  // 이 장면의 빛을 다시 걸게 하고(안 하면 손이 새까맣게 찍힌다), 찍은 뒤에는 빛 uniform 을 찍기 전 것으로 되돌린다(다른 화면이 틀어지지 않게).
  const LIGHT_U = ['ambientLightColor', 'lightProbe', 'directionalLights', 'directionalLightShadows', 'spotLights', 'spotLightShadows', 'rectAreaLights', 'ltc_1', 'ltc_2',
    'pointLights', 'pointLightShadows', 'hemisphereLights', 'directionalShadowMap', 'directionalShadowMatrix', 'spotShadowMap', 'spotShadowMatrix', 'pointShadowMap', 'pointShadowMatrix'];
  function fpShot(k, renderer, side = 'r', t = 0, F = 880, motion = null) {
    const c = cache[k];
    if (!c || !renderer || !renderer.readRenderTargetPixels) return null;
    const v = c.vrm, root = v.scene, Nn = THREE.VRMSchema.HumanoidBoneName, g = (n) => v.humanoid.getBoneNode(Nn[n]);
    if (!fpRig) {
      const scn = new THREE.Scene(), key = new THREE.DirectionalLight(0xfff1d8, 0.9);
      scn.add(new THREE.HemisphereLight(0xdfe8f5, 0x4a4438, 0.85), new THREE.AmbientLight(0x8a8f99, 0.35), key, key.target);
      fpRig = { scn, key, cam: new THREE.PerspectiveCamera(60, 1, 0.02, 6) };
    }
    const R = fpRig, saved = [];
    root.traverse((o) => { if (o.isBone) saved.push([o, o.position.clone(), o.rotation.clone(), o.scale.clone()]); });
    const mats = [];
    root.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { if (m && mats.indexOf(m) < 0) mats.push(m); }); });
    const keepU = mats.map((m) => (m.uniforms ? LIGHT_U.map((n) => (m.uniforms[n] ? m.uniforms[n].value : undefined)) : null));
    const par = root.parent, rp = root.position.clone(), rr = root.rotation.clone(), rs = root.scale.clone(), rv = root.visible;
    const rt0 = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha();
    // 화면 둘레에 여유(Mg)를 더 찍는다: 손이 흔들리거나(돌기·걸음) 뻗을 때 그림이 밀려도 소매 잘린 끝이 화면 안에 드러나지 않게
    const Mg = Math.round(F * 0.2), Fr = F + 2 * Mg;
    const rt = motion ? null : renderer.capabilities && renderer.capabilities.isWebGL2 && THREE.WebGLMultisampleRenderTarget
      ? new THREE.WebGLMultisampleRenderTarget(Fr, Fr) : new THREE.WebGLRenderTarget(Fr, Fr);
    let out = null;
    try {
      R.scn.add(root);   // 앞 부모에서 잠깐 빠진다(끝나면 되돌린다)
      root.position.set(0, 0, 0); root.rotation.set(0, Math.PI, 0); root.scale.set(1, 1, 1); root.visible = true;
      ['Hips', 'Spine', 'Chest', 'UpperChest', 'Neck', 'Head', 'LeftShoulder', 'RightShoulder', 'LeftHand', 'RightHand'].forEach((n) => { const b = g(n); if (b) b.quaternion.identity(); });
      root.updateMatrixWorld(true);
      // 모델은 +z 를 보고 모델의 오른쪽은 -x. 눈은 머리뼈에서 조금 위·앞
      const fwd = new THREE.Vector3(0, 0, 1), up = new THREE.Vector3(0, 1, 0);
      const eye = g('Head').getWorldPosition(_V()).add(_V().set(0, FPT.eye[0], FPT.eye[1]));
      // Solve both wrists against the same shoulder rig. Offsets are in metres at model scale.
      function place(side,m){
        const S = side === 'l' ? 'Left' : 'Right';
        const sv = new THREE.Vector3(side === 'l' ? 1 : -1, 0, 0);   // 든 팔 쪽(바깥)
        const UA = g(S + 'UpperArm'), LA = g(S + 'LowerArm'), HD = g(S + 'Hand'), MID = g(S + 'MiddleProximal');
        if (!UA || !LA || !HD) return null;
        const a = LA.position.length(), b = HD.position.length(), sc = (a + b) / 0.433;   // 팔 길이(여자 모델 0.433 m)로 자리를 맞춘다
        const e = t * t * (3 - 2 * t), L = (p, q) => p + (q - p) * e;
        // 손목 자리(FPT.rest → FPT.reach): 쉬는 자세는 눈에서 옆 14 cm·아래 21 cm·앞 35 cm, 뻗으면 가운데 쪽 위로 더 앞에
        const P0 = FPT.rest, P1 = FPT.reach;
        const Wt = eye.clone().addScaledVector(sv, L(P0[0], P1[0]) * sc).addScaledVector(up, L(P0[1], P1[1]) * sc).addScaledVector(fwd, L(P0[2], P1[2]) * sc);
        if(m)Wt.copy(eye).addScaledVector(sv,m.out*sc).addScaledVector(up,m.y*sc).addScaledVector(fwd,m.z*sc);
        const Sp = UA.getWorldPosition(_V());
        // 두 마디 IK: 팔꿈치는 바깥·아래·조금 뒤로
        const d = _fd.subVectors(Wt, Sp); let dl = d.length(); d.normalize();
        dl = Math.min(Math.max(dl, Math.abs(a - b) + 1e-3), a + b - 1e-3);
        const x = (a * a - b * b + dl * dl) / (2 * dl), h = Math.sqrt(Math.max(0, a * a - x * x));
        const pole = _fp.copy(sv).addScaledVector(up, m ? -.24 : -1.2).addScaledVector(fwd, -0.3); pole.addScaledVector(d, -pole.dot(d)).normalize();
        const El = Sp.clone().addScaledVector(d, x).addScaledVector(pole, h), Wr = Sp.clone().addScaledVector(d, dl);
        // 손등은 위를 보되 엄지 쪽을 조금 들어 바깥으로 기운다. 손가락은 앞·조금 안쪽, 쉬면 살짝 처지고 뻗으면 든다
        const tw = m ? m.roll : L(FPT.twist[0], FPT.twist[1]), back = up.clone().multiplyScalar(Math.cos(tw)).addScaledVector(sv, Math.sin(tw));
        aimBone(UA, LA, El.clone().sub(Sp), back);
        aimBone(LA, HD, Wr.clone().sub(El), back);
        aimBone(HD, MID, fwd.clone().addScaledVector(sv, m ? -m.inward : -FPT.handIn).addScaledVector(up, m ? m.lift : L(FPT.handUp[0], FPT.handUp[1])), back);
        if(m){
          // Keep the hand's scale and centre unchanged while tapering the
          // foreshortened coat cuff. All bone transforms are restored below.
          const cuff=.83;
          LA.scale.multiplyScalar(cuff);HD.position.multiplyScalar(1/cuff);HD.scale.multiplyScalar(1/cuff);
          withModel(k,()=>hand(side,0,m.thumb,{per:m.curl,openPalm:true}));
        }
        return true;
      }
      if(motion){
        if(!place('l',motion.l)||!place('r',motion.r))return null;
      } else {
        if(!place(side,null))return null;
        const O = side==='l'?'Right':'Left', u=t*t*(3-2*t), L=(a,b)=>a+(b-a)*u;
        const oU = g(O + 'UpperArm'), oL = g(O + 'LowerArm');
        if (oU) oU.rotation.set(0.06, 0, side === 'l' ? -1.3 : 1.3);
        if (oL) oL.rotation.set(0, side === 'l' ? 0.32 : -0.32, 0);
        withModel(k, () => { hand(side, L(FPT.curl[0], FPT.curl[1]), L(FPT.thumb[0], FPT.thumb[1])); hand(side === 'l' ? 'r' : 'l', 0.35, 0.5); });
      }
      g('Head').scale.setScalar(1e-4);   // 얼굴·머리카락·모자가 눈앞을 가리지 않게
      root.updateMatrixWorld(true);
      const cam = R.cam, pitch = FPT.pitch;
      cam.fov = (2 * Math.atan(Math.tan((FPT.fov * Math.PI) / 360) * Fr / F) * 180) / Math.PI; cam.aspect = motion ? motion.aspect : 1;
      if(motion)cam.fov = motion.fov;
      cam.updateProjectionMatrix();
      cam.position.copy(eye).addScaledVector(fwd, FPT.cam);
      cam.up.set(0, 1, 0); cam.lookAt(cam.position.clone().addScaledVector(fwd, Math.cos(pitch)).addScaledVector(up, -Math.sin(pitch)));
      // Match the contact patch to the selected world point. This separate
      // projection only affects the arm. Never pan or zoom the player's view.
      const aim=motion?.aim;
      if(aim?.weight){
        cam.updateMatrixWorld(true);
        const side=aim.side==='l'?'Left':'Right';
        const bone=g(side+(aim.grip?'IndexIntermediate':'IndexDistal'));
        if(bone){
          const tip=bone.getWorldPosition(_V());
          if(aim.grip)tip.lerp(g(side+'ThumbDistal')?.getWorldPosition(_V())||tip,.43);
          tip.project(cam);
          const bound=v=>Math.max(-.42,Math.min(.42,v))*aim.weight;
          cam.projectionMatrix.elements[8]+=bound(tip.x-(2*aim.x-1));
          cam.projectionMatrix.elements[9]+=bound(tip.y-(1-2*aim.y));
          cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
        }
      }
      R.key.position.copy(eye).add(_V().set(0, 2.2, -0.8)); R.key.target.position.copy(eye).addScaledVector(fwd, 0.5).addScaledVector(up, -0.4);
      R.key.target.updateMatrixWorld();
      mats.forEach((m) => { renderer.properties.get(m).lightsStateVersion = -1; });
      if(motion){
        // Composite the skinned arms on the room framebuffer without GPU readback.
        const prev=renderer.autoClear, energy=R.key.intensity;
        try{
          R.key.intensity=motion.light;
          renderer.autoClear=false; renderer.clearDepth(); renderer.render(R.scn,cam);
        }finally{renderer.autoClear=prev;R.key.intensity=energy;}
        return true;
      }
      renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0);
      renderer.render(R.scn, cam);
      const buf = new Uint8Array(Fr * Fr * 4);
      renderer.readRenderTargetPixels(rt, 0, 0, Fr, Fr, buf);
      // 보이는 곳(알파)만 잘라 낸다. 읽은 줄 0 이 맨 아래
      let x0 = Fr, x1 = -1, y0 = Fr, y1 = -1;
      for (let yy = 0; yy < Fr; yy++) for (let xx = 0; xx < Fr; xx++) if (buf[(yy * Fr + xx) * 4 + 3] > 8) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
      if (x1 < 0) return null;
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, cv = document.createElement('canvas');
      cv.width = bw; cv.height = bh;
      const cx = cv.getContext('2d'), img = cx.createImageData(bw, bh), dd = img.data;
      for (let yy = 0; yy < bh; yy++) {
        const src = y1 - yy;   // 위에서부터
        for (let xx = 0; xx < bw; xx++) {
          const i = (src * Fr + x0 + xx) * 4, o = (yy * bw + xx) * 4, al = buf[i + 3];
          if (!al) continue;
          const m = al < 255 ? 255 / al : 1;   // 가장자리(MSAA)는 검은 바탕과 섞여 있어 되돌린다
          dd[o] = Math.min(255, buf[i] * m); dd[o + 1] = Math.min(255, buf[i + 1] * m); dd[o + 2] = Math.min(255, buf[i + 2] * m); dd[o + 3] = al;
        }
      }
      cx.putImageData(img, 0, 0);
      out = { cv, x: x0 - Mg, y: Fr - 1 - y1 - Mg, F };   // x·y 는 F×F 화면 기준(여유 쪽은 음수이거나 F 를 넘는다)
    } catch (err) {
      if(motion)console.warn("arm render",err);
      out = null;
    } finally {
      saved.forEach(([o, p, q, s]) => { o.position.copy(p); o.rotation.copy(q); o.scale.copy(s); });
      R.scn.remove(root);
      if (par) par.add(root);
      root.position.copy(rp); root.rotation.copy(rr); root.scale.copy(rs); root.visible = rv;
      root.updateMatrixWorld(true);
      mats.forEach((m, i) => { if (keepU[i]) LIGHT_U.forEach((n, j) => { if (m.uniforms[n]) m.uniforms[n].value = keepU[i][j]; }); });
      renderer.setRenderTarget(rt0); renderer.setClearColor(cc, ca);
      rt?.dispose();
    }
    return out;
  }
  return { load, attach, fresh, freshAll, forget, pose, hand, face, look, bone, owner, model, modelOf, withModel, fpShot, fpTune: FPT, get ready() { if (cache[kindNow()] && kind !== kindNow()) activate(kindNow()); return !!vrm && kind === kindNow(); }, get kind() { return kind; } };
})();
