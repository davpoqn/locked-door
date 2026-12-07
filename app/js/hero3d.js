// 탐정 3D 모델(VRM, 애니풍 사람). 한 번 불러 두고 방의 말(token)에 붙여 쓴다.
//   G.Hero3D.load()          → Promise(불러오면 true)
//   G.Hero3D.ready           → 불러왔는가
//   G.Hero3D.attach(group)   → 모델을 이 그룹으로 옮긴다(앞 그룹에서 빠진다)
//   G.Hero3D.pose(dt, walkT, amp, time) → 걷기·숨쉬기·눈 깜빡임
// 모델: models/detective_m.vrm (VRoid CC0 남자 기본형 + 트렌치코트·중절모, design/prototypes/vrm/blender 로 만듦).
// 아티팩트 판은 .vrm 을 실을 수 없어 같은 이름의 .b64.txt(base64 글자)를 읽는다.
window.G = window.G || {};
G.Hero3D = (() => {
  const URL_VRM = 'models/detective_m.vrm';
  let vrm = null, B = null, loading = null, blinkT = 2, blink = 0;

  const canLoad = () => !!(window.THREE && THREE.GLTFLoader && THREE.VRM && THREE.VRMSchema);
  function fromB64(txt) {
    const raw = atob(txt.trim()), bin = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i);
    return bin.buffer;
  }
  function setup(v) {
    vrm = v;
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
  function load() {
    if (loading) return loading;
    loading = new Promise((res) => {
      if (!canLoad()) return res(false);
      const parse = (buf) => new THREE.GLTFLoader().parse(buf, '', (gltf) => {
        try { THREE.VRMUtils.removeUnnecessaryJoints(gltf.scene); } catch (e) { /* 그대로 */ }
        THREE.VRM.from(gltf).then((v) => res(setup(v))).catch(() => res(false));
      }, () => res(false));
      const asText = () => fetch(URL_VRM.replace(/\.vrm$/, '.b64.txt'))
        .then((r) => (r.ok ? r.text() : Promise.reject(r.status))).then((t) => parse(fromB64(t))).catch(() => res(false));
      fetch(URL_VRM).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then(parse).catch(asText);
    });
    return loading;
  }
  function attach(group) {
    if (!vrm) return false;
    if (vrm.scene.parent) vrm.scene.parent.remove(vrm.scene);
    group.add(vrm.scene);
    return true;
  }
  // 걷기: 팔은 T자에서 내리고 다리와 엇갈려 흔든다. 앞으로 넘어오는 다리는 무릎을 굽힌다. 서 있으면 숨쉬기와 두리번.
  function pose(dt, walkT, amp, time) {
    if (!B) return;
    const a = amp, s = Math.sin(walkT), c = Math.cos(walkT), still = 1 - a;
    B.lUA.rotation.set(-s * 0.45 * a, 0, 1.2); B.rUA.rotation.set(s * 0.45 * a, 0, -1.2);
    B.lLA.rotation.set(0, -0.25 - Math.max(0, -s) * 0.3 * a, 0); B.rLA.rotation.set(0, 0.25 + Math.max(0, s) * 0.3 * a, 0);
    // 다리: 앞으로는 크게, 뒤로는 조금만 찬다. 뒤로 크게 차면 종아리·부츠가 트렌치코트 뒷자락을 뚫고 나온다(2026-12-07).
    const swing = (v) => (v > 0 ? v * 0.42 : v * 0.12) * a;   // + 앞, - 뒤
    B.lUL.rotation.x = swing(s); B.rUL.rotation.x = swing(-s);
    B.lLL.rotation.x = -Math.max(0, c) * 0.55 * a; B.rLL.rotation.x = -Math.max(0, -c) * 0.55 * a;
    B.lF.rotation.x = Math.max(0, c) * 0.3 * a; B.rF.rotation.x = Math.max(0, -c) * 0.3 * a;
    B.hips.rotation.y = s * 0.08 * a; B.spine.rotation.set(-0.04 * a, -s * 0.06 * a, 0);
    B.chest.rotation.x = -Math.sin(time * 1.7) * 0.015 * still;
    B.head.rotation.set(0.04 * a, Math.sin(time * 0.45) * 0.18 * still, 0);
    blinkT -= dt; if (blinkT < 0) { blink = 0.16; blinkT = 2.2 + Math.random() * 3; }
    let bv = 0; if (blink > 0) { blink -= dt; bv = Math.sin(Math.max(0, blink) / 0.16 * Math.PI); }
    try { vrm.blendShapeProxy.setValue(THREE.VRMSchema.BlendShapePresetName.Blink, bv); } catch (e) { /* 표정 없음 */ }
    vrm.update(dt);
  }
  return { load, attach, pose, get ready() { return !!vrm; } };
})();
