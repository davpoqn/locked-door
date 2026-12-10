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
    pose(0, 0, 0, 0);
    return true;
  }
  // 그 종류 모델을 지금 모델로: 앞 모델이 어딘가 붙어 있었으면 그 자리에 새 모델을 끼운다(화면들은 owner() 로 같은 그룹을 본다)
  function activate(k) {
    const c = cache[k];
    if (!c) return false;
    if (vrm && vrm !== c.vrm && vrm.scene.parent) { const par = vrm.scene.parent; par.remove(vrm.scene); par.add(c.vrm.scene); }
    vrm = c.vrm; B = c.B; kind = k;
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
      b.rotation.set(0, 0, sg * [1.35, 1.6, 1.05][j] * (per ? per[i] : k * (1 + (1 - k) * (i * 0.25 - 0.15))));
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
    B.lLA.rotation.set(0, -0.32 - Math.max(0, -s) * 0.35 * a, 0); B.rLA.rotation.set(0, 0.32 + Math.max(0, s) * 0.35 * a, 0);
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
  return { load, attach, pose, hand, face, look, bone, owner, model, modelOf, withModel, get ready() { if (cache[kindNow()] && kind !== kindNow()) activate(kindNow()); return !!vrm && kind === kindNow(); }, get kind() { return kind; } };
})();
