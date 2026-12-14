// 등장인물(NPC) 3D — 탐정(한결·윤설)과 같은 VRoid 그림체 모델에 옷·머리·수염·모자를 골라 입힌다(12-11 사용자: NPC 도 탐정처럼).
//   모델: models/npc_m.vrm · npc_f.vrm + 같은 이름의 .json(어떤 메시가 어떤 옷인지·기본 색·프리셋). 약속은 design/prototypes/vrm/npc/CONTRACT.md
//   G.Npc3D.preload()          → 두 모델을 미리 불러 둔다(Promise<boolean>)
//   G.Npc3D.usable()           → 아직 실패하지 않았는지(파일이 없거나 못 읽으면 false → 옛 사람 모형을 쓴다)
//   G.Npc3D.make(o, who)       → THREE.Group. 모델을 다 불러왔으면 바로, 아니면 자리 상자만 두었다가 불러오면 채운다.
//                                o: 방 데이터의 opts(top·topColor·bottom·hair·hairColor·hat·glasses·height·skin·ghost …)
//                                who: { theme, id, name } — 사건(나라·시대)과 이름으로 차림을 고른다. G.NpcLooks[theme][id|name] 이 있으면 그것이 먼저.
//   G.Npc3D.tick(dt, time, eye) → 숨쉬기·눈 깜빡임·고개 돌려 쳐다보기(eye: 바라볼 월드 좌표, 없으면 먼 곳)
(() => {
  const URL = { m: 'models/npc_m.vrm?v=3', f: 'models/npc_f.vrm?v=3' };
  const base = {}, loading = {};
  let failed = false;
  const live = new Set();
  const V = THREE.Vector3;
  const canLoad = () => !!(window.THREE && THREE.GLTFLoader && THREE.VRM);

  // ---------- 불러오기 ----------
  function load(k) {
    if (base[k]) return Promise.resolve(base[k]);
    if (loading[k]) return loading[k];
    loading[k] = new Promise((res) => {
      if (!canLoad()) { failed = true; return res(null); }
      // G.NPC_TEST = { url: {m,f}, meta: {m,f} } 이면 그것으로(시험용: 다른 모델로 미리 돌려 본다)
      const T = G.NPC_TEST || {}, url = (T.url && T.url[k]) || URL[k];
      const meta = T.meta && T.meta[k] ? Promise.resolve(T.meta[k]) : fetch(url.replace(/\.vrm/, '.json')).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
      const buf = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)));
      Promise.all([meta, buf]).then(([m, b]) => new THREE.GLTFLoader().parse(b, '', (gltf) => {
        try { THREE.VRMUtils.removeUnnecessaryJoints(gltf.scene); } catch (e) { /* 그대로 */ }
        THREE.VRM.from(gltf).then((v) => {
          v.scene.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.userData.npcShared = true; } });
          base[k] = { vrm: v, meta: m };
          res(base[k]);
        }).catch(() => { failed = true; res(null); });
      }, () => { failed = true; res(null); })).catch(() => { failed = true; res(null); });
    });
    return loading[k];
  }
  const preload = () => Promise.all([load('m'), load('f')]).then((r) => r.every(Boolean));
  const usable = () => canLoad();   // 한쪽(남·여) 모델만 못 읽어도 그쪽 사람만 옛 모형으로(make 가 알아서)

  // 뼈까지 따로 갖는 복제(three.js SkeletonUtils.clone 과 같은 일): 모양·텍스처는 같이 쓰고 뼈·모프 세기는 사람마다 따로
  function cloneSkinned(src) {
    const srcOf = new Map(), cloneOf = new Map();
    const c = src.clone();
    (function walk(a, b) { srcOf.set(b, a); cloneOf.set(a, b); for (let i = 0; i < a.children.length; i++) walk(a.children[i], b.children[i]); })(src, c);
    c.traverse((n) => {
      if (!n.isSkinnedMesh) return;
      const s = srcOf.get(n);
      n.skeleton = s.skeleton.clone();
      n.skeleton.bones = s.skeleton.bones.map((b) => cloneOf.get(b));
      n.bind(n.skeleton, s.bindMatrix);
    });
    return c;
  }

  // ---------- 차림 고르기 ----------
  const WEST = ['00-tutorial', '01-yellow-room', '02-leavenworth', '05-trent', '06-big-bow', '09-greene', '12-crystal-stopper'];
  const cult = (theme) => (!theme || WEST.includes(theme) ? 'west' : theme === '14-main' ? 'kr' : 'jp');
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }
  const pick = (r, arr) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];
  const has = (tbl, k) => !!(tbl && k && tbl[k]);
  function lightness(hex) { const c = new THREE.Color(hex || '#333'); const hsl = {}; c.getHSL(hsl); return hsl; }

  function resolve(o, who, kindHint) {
    const look = (who && G.NpcLooks && G.NpcLooks[who.theme] && (G.NpcLooks[who.theme][who.id] || G.NpcLooks[who.theme][who.name])) || {};
    const name = (who && (who.name || who.id)) || '';
    const r = (salt) => hash(name + '|' + salt + '|' + (o.topColor || '') + (o.height || ''));
    const k = look.sex || o.sex || kindHint || (o.bottom === 'skirt' ? 'f' : 'm');
    const meta = base[k] && base[k].meta; if (!meta) return null;
    const cu = look.cult || cult(who && who.theme);
    const hsl = lightness(o.hairColor);
    const grey = hsl.s < 0.25 && hsl.l > 0.5;
    const old = look.old != null ? look.old : (grey || /영감|노인|노부인|노주인|늙은|할머니|할아버지/.test(name) ? 0.85 : 0);
    const s = { k, morph: {}, colors: {}, accs: [] };
    if (k === 'm') {
      const police = o.hat === 'kepi' || /순경|순사|경관|순찰|경찰관/.test(name);
      const plain = /영감|노인|주인|머슴|하인|장수|안마|번인|갱부|운반부|인부|기관수|직원|역무원|배달/.test(name);
      s.top = police && has(meta.tops, 'police') ? 'police' : cu === 'jp' && plain && has(meta.tops, 'kimono') ? 'kimono' : 'suit';
      s.hair = old > 0.5 && has(meta.hair, 'receding') ? 'receding' : pick(r('hair'), ['short', 'slick']);
      s.beard = old > 0.5 ? pick(r('beard'), [null, 'moustache', 'full']) : (r('beard2') < 0.22 ? 'moustache' : null);
      s.hat = police ? 'police' : o.hat === 'bowler' || o.hat === 'top' ? o.hat : null;
    } else {
      const maid = /하녀|가정부|여급|maid|하인/.test(name);
      s.top = maid && has(meta.tops, 'maid') ? 'maid' : cu === 'jp' && has(meta.tops, 'kimono') ? 'kimono' : 'dress';
      s.hair = o.hair === 'bob' ? 'bob' : cu === 'jp' && has(meta.hair, 'nihon') ? 'nihon' : 'bun';
      s.hat = o.hat === 'cloche' ? 'cloche' : null;
    }
    // 사람별 차림표(G.NpcLooks)가 먼저. 옷·머리 같은 칸은 ['whitecoat', 'suit'] 처럼 바라는 순서로 적으면 모델에 있는 첫 것을 쓰고,
    // 하나도 없으면 여기서 고른 것을 그대로 둔다(아직 안 만든 옷 때문에 속옷 차림이 되지 않게). null 은 '없음'(수염·모자 없음)
    const TBL = { top: 'tops', bottom: 'bottoms', shoes: 'shoes', hair: 'hair', beard: 'beards', hat: 'hats' };
    const prefer = (key) => {
      if (!(key in look)) return false;
      const v = look[key];
      if (v === null) { if (key !== 'top' && key !== 'hair') s[key] = null; return true; }
      const got = [].concat(v).find((x) => has(meta[TBL[key]], x));
      if (got) s[key] = got;
      return !!got;
    };
    prefer('top');
    const topDef = meta.tops[s.top] || {};
    s.bottom = topDef.bottom === false ? null : (s.top === 'kimono' ? (has(meta.bottoms, 'hakama') && k === 'm' && !/머슴|하인|갱부|운반부|인부/.test(name) ? 'hakama' : null) : has(meta.bottoms, 'trousers') ? 'trousers' : null);
    s.shoes = s.top === 'kimono' && has(meta.shoes, 'zori') ? 'zori' : has(meta.shoes, 'boots') ? 'boots' : null;
    if (topDef.bottom !== false) prefer('bottom');
    ['shoes', 'hair', 'beard', 'hat'].forEach(prefer);
    // 색: 방 데이터의 색을 그대로 옮긴다(윗옷·아래옷·머리·피부·모자)
    if (o.topColor) s.colors.npc_top = o.topColor;
    if (o.bottomColor) s.colors.npc_bottom = o.bottomColor;
    if (o.hairColor) s.colors.npc_hair = o.hairColor;
    if (o.skin) s.colors.npc_skin = o.skin;
    if (o.hatColor) s.colors.npc_hat = o.hatColor;
    // 얼굴: 이름으로 정해지는 작은 차이 + 나이
    s.morph = k === 'm'
      ? { npc_long: r('l') * 0.6, npc_square: r('s') * 0.7, npc_eye_narrow: r('e') * 0.6, npc_nose: r('n') * 0.5, npc_brow_thick: 0.2 + r('b') * 0.6, npc_heavy: r('h') < 0.3 ? 0.4 + r('h2') * 0.5 : 0, npc_old: old }
      : { npc_long: r('l') * 0.4, npc_eye_narrow: r('e') * 0.4, npc_soft: r('so') * 0.5, npc_heavy: r('h') < 0.2 ? 0.4 : 0, npc_old: old };
    if (s.morph.npc_heavy > 0.3) s.morph.npc_belly = s.morph.npc_heavy;
    s.height = o.height || (k === 'm' ? 1.72 : 1.58);
    if (s.height < 1.35) s.morph.npc_soft = 1;   // 아이
    s.glasses = !!(look.glasses != null ? look.glasses : o.glasses);
    s.ghost = o.ghost ? (o.ghostColor || '#9fc3ff') : null;
    Object.keys(look).forEach((key) => {
      const v = look[key];
      if (key === 'morph' || key === 'colors') Object.assign(s[key], v);
      else if (key === 'accs') s.accs = [].concat(v).filter((x) => has(meta.accs, x));
      else if (!TBL[key] && !['sex', 'cult', 'old', 'note', 'want', 'ghost'].includes(key)) s[key] = v;
    });
    return s;
  }

  // ---------- 입히기 ----------
  const PART = /^(Top|Bottom|Shoes|Hair|Beard|Hat|Acc|Lines|Skin)_/;
  // 재질이 여럿인 메시는 GLTFLoader 가 그룹(Top_maid) 아래 Top_maid_1·Top_maid_2 … 로 나눈다 → 그룹 이름을 쓴다
  const partOf = (m) => {
    for (let n = m; n; n = n.parent) {
      if (!PART.test(n.name)) continue;
      const b = n.name.replace(/_\d+$/, '');
      if (b !== n.name && n.parent && n.parent.name === b) continue;
      return n.name;
    }
    return null;
  };
  const BONES = { hips: 'J_Bip_C_Hips', spine: 'J_Bip_C_Spine', chest: 'J_Bip_C_Chest', upper: 'J_Bip_C_UpperChest', neck: 'J_Bip_C_Neck', head: 'J_Bip_C_Head',
    lUA: 'J_Bip_L_UpperArm', rUA: 'J_Bip_R_UpperArm', lLA: 'J_Bip_L_LowerArm', rLA: 'J_Bip_R_LowerArm', lH: 'J_Bip_L_Hand', rH: 'J_Bip_R_Hand' };
  const hullOff = new THREE.MeshBasicMaterial({ visible: false });
  const glowCache = {};
  function glowMat(skin, morph) {
    const key = (skin ? 1 : 0) + (morph ? 2 : 0);
    if (!glowCache[key]) {
      const m = new THREE.MeshBasicMaterial({ color: 0xf2b544, side: THREE.BackSide, skinning: skin, morphTargets: morph });
      m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = vec3( position ) + normal * 0.012;'); };
      glowCache[key] = m;
    }
    return glowCache[key];
  }
  function tint(mat, hex) {
    const c = new THREE.Color(hex);
    if (mat.color && mat.color.isVector4) mat.color.set(c.r, c.g, c.b, mat.color.w);
    else if (mat.color && mat.color.isColor) mat.color.copy(c);
    if (mat.shadeColor && mat.shadeColor.isVector4) mat.shadeColor.set(c.r * 0.62, c.g * 0.58, c.b * 0.62, mat.shadeColor.w);
    // MToon 은 속성을 바꿔도 셰이더 값(uniforms)은 updateVRMMaterials 때만 옮긴다 → 복제본은 그 호출이 없으니 여기서 한 번 옮긴다
    if (mat.updateVRMMaterials) { mat.shouldApplyUniforms = true; mat.updateVRMMaterials(0); }
  }

  function dress(holder, s) {
    const B0 = base[s.k]; if (!B0) return false;
    const meta = B0.meta;
    const model = cloneSkinned(B0.vrm.scene);
    model.rotation.y = Math.PI;   // VRM 0.x 는 -z 를 본다 → 방 소품의 앞(+z)으로
    const want = new Set();
    const addSet = (tbl, key) => { const d = key && tbl && tbl[key]; if (d) (d.meshes || []).forEach((n) => want.add(n)); return d; };
    const top = addSet(meta.tops, s.top), bot = addSet(meta.bottoms, s.bottom), sho = addSet(meta.shoes, s.shoes);
    const hair = addSet(meta.hair, s.hair); addSet(meta.beards, s.beard); const hat = addSet(meta.hats, s.hat);
    (s.accs || []).forEach((a) => addSet(meta.accs, a));
    if (s.morph.npc_old > 0.5) addSet(meta.lines, 'old');
    const hide = new Set([].concat((top && top.hides) || [], (bot && bot.hides) || [], (sho && sho.hides) || []));
    if (hat && hat.hideHair) hat.hideHair.forEach((n) => want.delete(n));
    // 기본 색(json) 위에 이 사람 색
    const colors = Object.assign({}, meta.defaults || {}, (top && top.colors) || {}, (bot && bot.colors) || {}, (sho && sho.colors) || {}, (hair && hair.colors) || {}, (hat && hat.colors) || {}, s.colors);
    const matCache = new Map();
    const ghostMat = s.ghost ? new THREE.MeshBasicMaterial({ color: new THREE.Color(s.ghost), transparent: true, opacity: 0.42, depthWrite: false, skinning: true }) : null;
    const hulls = [];
    model.traverse((m) => {
      if (!m.isMesh) return;
      const part = partOf(m);
      if (part) m.visible = part.startsWith('Skin_') ? !hide.has(part) : want.has(part);
      if (!m.visible) return;
      m.userData.noMeasure = true; m.castShadow = true; m.receiveShadow = false;
      const morph = !!m.morphTargetInfluences;
      const swap = (mt) => {
        if (ghostMat) { const g = mt.name && mt.name.includes('(Outline)') ? hullOff : ghostMat; if (morph && g === ghostMat) { const gm = g.clone(); gm.morphTargets = true; return gm; } return g; }
        const nm = (mt.name || '').replace(/ \(Outline\)$/, '');
        if (!/^npc_/.test(nm) || !colors[nm]) return mt;
        if (!matCache.has(mt)) {
          const c = mt.clone(); if (!mt.name.includes('(Outline)')) tint(c, colors[nm]);
          // 재질 복제(cloneUniforms)는 그림(texture)까지 복제해 사람마다 같은 그림이 GPU 에 따로 올라갔다(방을 떠나도 남음, 12-14). 원래 그림을 같이 쓴다
          if (mt.uniforms && c.uniforms) for (const k in c.uniforms) { const o = mt.uniforms[k]; if (o && o.value && o.value.isTexture) c.uniforms[k].value = o.value; }
          matCache.set(mt, c);
        }
        return matCache.get(mt);
      };
      m.material = Array.isArray(m.material) ? m.material.map(swap) : swap(m.material);
      if (m.isSkinnedMesh && !ghostMat) hulls.push(m);
      // 모프: 얼굴·몸 모양 + 눈 감기(깜빡임)
      if (morph && m.morphTargetDictionary) {
        Object.entries(m.morphTargetDictionary).forEach(([key, i]) => {
          const short = key.replace(/^.*?(npc_\w+)$/, '$1');
          if (s.morph[short] != null) m.morphTargetInfluences[i] = Math.max(0, Math.min(1, s.morph[short]));
          if (/Fcl_EYE_Close$/.test(key)) (holder.userData.blink = holder.userData.blink || []).push([m, i]);
        });
      }
    });
    // 조사할 때 금빛 테두리: 옷 그대로 살짝 부풀린 뒷면(평소엔 안 보임). space.js setHighlight 가 userData.glow/ink 로 갈아 끼운다
    hulls.forEach((m) => {
      const h = new THREE.SkinnedMesh(m.geometry, hullOff);
      h.userData.hull = true; h.userData.noMeasure = true; h.userData.ink = hullOff; h.userData.glow = glowMat(true, !!m.morphTargetInfluences);
      if (m.morphTargetInfluences) h.morphTargetInfluences = m.morphTargetInfluences;
      h.frustumCulled = false; h.bind(m.skeleton, m.bindMatrix);
      m.parent.add(h); h.position.copy(m.position); h.quaternion.copy(m.quaternion); h.scale.copy(m.scale);
    });
    const B = { fing: [] }; model.traverse((n) => {
      for (const key in BONES) if (n.name === BONES[key]) B[key] = n;
      const f = n.name.match(/^J_Bip_([LR])_(Index|Middle|Ring|Little|Thumb)([123])$/);
      if (f) B.fing.push([n, f[1] === 'R' ? -1 : 1, f[2], +f[3] - 1]);
    });
    // 안경: 가는 철테 두 알(머리 뼈에). VRoid 뼈는 쉬는 자세에서 돌아가 있지 않아 모델 좌표 차이가 곧 머리 뼈 기준 자리다
    if (s.glasses && B.head && meta.eyes) {
      const gl = new THREE.Group(), mt = new THREE.MeshBasicMaterial({ color: 0x2a2622 });
      [-1, 1].forEach((sd) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.019, 0.0016, 6, 20), mt); r.position.x = sd * 0.032; gl.add(r); });
      const br = new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.026, 5), mt); br.rotation.z = Math.PI / 2; gl.add(br);
      model.rotation.y = 0; model.updateMatrixWorld(true);
      const hp = new V(); B.head.getWorldPosition(hp);
      gl.position.set(meta.eyes[0] - hp.x, meta.eyes[1] - hp.y, meta.eyes[2] - hp.z - 0.012);
      gl.traverse((m) => { m.userData.noMeasure = true; });
      B.head.add(gl);
      model.rotation.y = Math.PI;
    }
    const k = s.height / (meta.height || 1.7);
    model.scale.setScalar(k);
    holder.add(model);
    holder.userData.npc = { model, B, s, ph: hash(JSON.stringify(s.morph)) * 10, look: 0, lookY: 0, lookX: 0, blinkT: 1 + Math.random() * 3, blink: 0, rest: {} };
    if (B.lH) holder.userData.npc.rest.lH = B.lH.quaternion.clone();
    if (B.rH) holder.userData.npc.rest.rH = B.rH.quaternion.clone();
    pose(holder.userData.npc, 0, 0, null);
    return true;
  }

  function make(o = {}, who = null) {
    const holder = new THREE.Group();
    const s0 = { h: o.height || (o.bottom === 'skirt' ? 1.58 : 1.72) };
    // 자리 상자(안 보임): 방이 크기를 재고 부딪힘을 잡는 데 쓴다(팔 벌린 T자 모양으로 재지 않게)
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, s0.h, 0.32), hullOff);
    box.position.y = s0.h / 2; box.userData.npcBox = true; holder.add(box);
    const kind = (who && G.NpcLooks && G.NpcLooks[who.theme] && ((G.NpcLooks[who.theme][who.id] || G.NpcLooks[who.theme][who.name] || {}).sex)) || o.sex || (o.bottom === 'skirt' ? 'f' : 'm');
    const go = () => { const s = resolve(o, who, kind); if (s && dress(holder, s)) { live.add(holder); return true; } return false; };
    if (base[kind]) go();
    else load(kind).then((b) => { if (!(b && go()) && G.Npc3D.fallback) holder.add(G.Npc3D.fallback(o)); });
    return holder;
  }

  // ---------- 매 프레임: 팔 내리고 서서 숨쉬고, 눈을 깜빡이고, 가까이 오면 고개를 돌려 본다 ----------
  const _hw = new V(), _d = new V(), _q = new THREE.Quaternion();
  function pose(n, dt, time, eye, holder) {
    const B = n.B, t = time + n.ph, br = Math.sin(t * 1.6);
    if (B.lUA) B.lUA.rotation.set(0.06, 0, 1.28 + 0.01 * br);
    if (B.rUA) B.rUA.rotation.set(0.06, 0, -1.28 - 0.01 * br);
    if (B.lLA) B.lLA.rotation.set(0, -0.12, 0);
    if (B.rLA) B.rLA.rotation.set(0, 0.12, 0);
    if (B.lH && n.rest.lH) B.lH.quaternion.copy(n.rest.lH);
    if (B.rH && n.rest.rH) B.rH.quaternion.copy(n.rest.rH);
    // 손가락: 힘을 뺀 손(검지가 가장 덜, 새끼가 가장 많이 굽는다). 엄지는 살짝 안으로
    for (const [b, sg, f, j] of B.fing) {
      if (f === 'Thumb') b.rotation.set(0, -sg * [0.25, 0.2, 0.1][j], 0);
      else b.rotation.set(0, 0, sg * [1.35, 1.6, 1.05][j] * 0.3 * ({ Index: 0.8, Middle: 1, Ring: 1.12, Little: 1.25 })[f]);
    }
    if (B.chest) B.chest.rotation.set(-br * 0.014, 0, 0);
    if (B.spine) B.spine.rotation.set(0.01 * br, Math.sin(t * 0.21) * 0.025, 0);
    if (B.hips) B.hips.rotation.set(0, 0, Math.sin(t * 0.17) * 0.012);
    // 고개: 3.5 m 안에 들어오면 그쪽을 본다(좌우 ±0.8, 위아래 ±0.3), 아니면 천천히 둘러본다
    let wantY = Math.sin(t * 0.23) * 0.22, wantX = Math.sin(t * 0.31) * 0.04;
    if (eye && holder && B.head) {
      B.head.getWorldPosition(_hw);
      _d.copy(eye).sub(_hw);
      const dist = _d.length();
      if (dist < 3.5 && dist > 0.2) {
        n.model.getWorldQuaternion(_q); _d.applyQuaternion(_q.invert());   // 모델 좌표(앞 -z)
        const yaw = Math.atan2(-_d.x, -_d.z), pitch = Math.atan2(_d.y, Math.hypot(_d.x, _d.z));
        if (Math.abs(yaw) < 1.6) { wantY = Math.max(-0.8, Math.min(0.8, yaw)); wantX = Math.max(-0.3, Math.min(0.3, pitch)); }
      }
    }
    const kk = Math.min(1, dt * 3);
    n.lookY += (wantY - n.lookY) * kk; n.lookX += (wantX - n.lookX) * kk;
    if (B.neck) B.neck.rotation.set(n.lookX * 0.4, n.lookY * 0.4, 0);
    if (B.head) B.head.rotation.set(n.lookX * 0.6, n.lookY * 0.6, 0);
  }
  function tick(dt, time, eye) {
    const t = time / 1000;
    for (const h of live) {
      if (!h.parent) { if ((h.userData.gone = (h.userData.gone || 0) + dt) > 3) live.delete(h); continue; }
      h.userData.gone = 0;
      const n = h.userData.npc; if (!n) continue;
      pose(n, dt, t, eye, h);
      n.blinkT -= dt; if (n.blinkT < 0) { n.blink = 0.16; n.blinkT = 2.4 + Math.random() * 3.5; }
      let bv = 0; if (n.blink > 0) { n.blink -= dt; bv = Math.sin(Math.max(0, n.blink) / 0.16 * Math.PI); }
      (h.userData.blink || []).forEach(([m, i]) => { m.morphTargetInfluences[i] = bv; });
    }
  }

  G.Npc3D = { preload, usable, make, tick, resolve, fallback: null, all: () => [...live] };
})();
