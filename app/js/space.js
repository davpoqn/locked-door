// 실제 치수(m) 방 엔진: 공간 설계서의 배치표를 그대로 3D 방으로 조립한다.
// 방 좌표: 방 왼쪽 위 모서리가 원점, x 오른쪽, z 아래(설계서와 같다). 소품 회전 rot는 도(°), 0 = 앞면이 +z.
// 시점은 방마다 둘 중 하나(방 데이터 view, 없으면 바깥 'top', 실내 'fp'):
//   'top' 약 60° 기울인 조감. 작은 말이 걷고, 화면 가운데 40% 영역을 벗어날 때만 카메라가 따라간다.
//         실내를 조감으로 볼 때는 잘라 낼 벽(cut)이 카메라 쪽(화면 아래)으로 오게 방을 돌려 놓는다.
//   'fp'  제자리 1인칭. 서 있는 자리(stand, 없으면 방 가운데)에서 동서남북을 보고, 물건을 누르면 다가간다.
//         네 벽과 천장을 모두 세운다(cut 무시). 선택한 물건의 표면과 부품이 반응한다.
// 칸 좌표로 만든 연습 사건(13동)은 room.js + r3d.js 가 그대로 맡는다.
window.G = window.G || {};

G.Space = (() => {
  const V = THREE.Vector3;
  const RADIUS = 0.2;     // 몸 반지름(m)
  const SPEED = 1.7;      // 걷는 속도(m/s)
  const REACH = 0.78;     // 조사 가능한 거리(m)
  const WALL_T = 0.14;
  // 조감 카메라: 땅에서 잰 기울기, 짧은 변이 보이는 너비(m)의 절반, 카메라가 겨누는 높이(m, 탐정 가슴께)
  // 2026-12-07: 60°는 머리만 보여서 45°로 낮추고 가슴께를 겨눈다. 세로 화면은 조금 더 가깝게.
  const TOP = { elev: 45, half: 3.2, halfPortrait: 2.4, lookY: 0.8, follow: 0.25 };
  let ELEV = (TOP.elev * Math.PI) / 180;
  const Q = Math.PI / 2;               // 1인칭 방향 한 칸(90°)
  const PITCH = [-1.34, 0.94];          // 1인칭 위아래 한계(rad)
  const PITCH0 = -0.3;                 // 1인칭 기본: 살짝 내려다봐 바닥의 것도 보이게
  const FP_SPEED = 1.5;                // 1인칭 걷는 속도(m/s)
  // One footfall per 70 cm at full speed. A short first step gives feedback
  // even on a small nudge. Only collision-resolved travel winds this clock.
  const pace={count:0,speed:0};
  const STRIDE=.70, FIRST_STEP=.135;
  const FP_REACH = 1.5;                // 1인칭: 이만큼(바닥 거리) 안의 것은 그 자리에서 손을 뻗어 조사한다
  const CUT_ANG = { s: 0, n: Math.PI, w: Math.PI / 2, e: -Math.PI / 2 };
  const FACE = { n: 0, e: -Math.PI / 2, s: Math.PI, w: Math.PI / 2 };
  const MOOD = {
    day:   { hemi: [0xdfe8f5, 0x4a4438, 0.85], amb: [0x8a8f99, 0.35], key: [0xfff1d8, 0.9] },
    dusk:  { hemi: [0xb7a8c9, 0x2a2026, 0.6], amb: [0x4c4058, 0.3], key: [0xffc995, 0.75] },
    // 밤·등불(갱도 등): 폰에서 아무것도 안 보인다는 말(2026-12-09)에 바탕 빛을 올리고, 탐정 둘레에 손등불(hero)을 둔다
    night: { hemi: [0x6d7fa8, 0x1a1d26, 0.62], amb: [0x3a4258, 0.42], key: [0xc4d2ff, 0.45], hero: 0.9 },
    lamp:  { hemi: [0x8a8296, 0x261c13, 0.6], amb: [0x4d3c2b, 0.45], key: [0xffd7a0, 0.42], hero: 1.3 },
  };

  let renderer, scene, camera, canvas, pivot, roomG, token, keyLight, hemi, amb, heroLight;
  let lensRenderer = null, lensCam, focusE = null, finishes = null, shot = null;
  let room = null, st = null, onExamine = null, cond = () => false;
  let entries = [], solids = [], lightObjs = [], wallBoxes = [], voidBoxes = [], bldgs = [], pickList = [];
  let near = null, target = null, stuck = 0, aimE = null;   // aimE: 방금 누른 물건(가까이 있으면 이름표가 이것을 가리킨다)
  const lockTags = new Map();   // 안 푼 자물쇠의 이름표(🔒)
  // Only complete outdoor building shells can become a cutaway. Partitions,
  // doors and the collision boxes remain in the reach and path tests.
  const shells = new WeakMap();
  let zoom = 0.35, first = true, viewAng = 0, viewBase = 0, W = 4, D = 4, mode = 'top';
  let lastX = 0, lastZ = 0, walkT = 0, walkAmp = 0, hiE = null, floorMesh = null, lastT = 0;
  const camT = new V();   // 조감: 카메라가 내려다보는 땅의 점(월드)
  // 조감에서 손으로 옮겨 둔 지도: on 이면 카메라가 탐정을 따라가지 않고 그 자리(x, z: 월드)에 머문다.
  // 키보드로 걸으면 다시 따라가고, 누른 곳으로 걷는 중에는 탐정이 화면 가장자리에 닿을 때만 따라 밀린다.
  const PAN = { on: false, drag: false, x: 0, z: 0, px: 0, pz: 0 };
  let camD = 10;
  // 1인칭 상태: yaw(0 = 북쪽 -z, -π/2 = 동쪽), 다가가기(ap)와 그 섞임(blend)
  const FP = { yaw: 0, yawT: 0, pitch: PITCH0, pitchT: PITCH0, hold: false, blend: 0, ap: null, apPos: new V(), apQuat: new THREE.Quaternion(),
    stand: new V(), drag: null, mouse: null, pickAt: 0, target: null, stuck: 0, walkT: 0, walkAmp: 0 };
  let hands = null, hctx = null, look = null, backBtn = null, moodName = 'day';
  let lamps = [], parts = [], sky = null, outer = null;   // 장식 등불의 점광원, 흔들기 파티클, 바깥 1인칭의 하늘과 방 밖 땅
  let fires = [];   // 소품 속 타는 불(G.PropLib.fire): { e, on, light, base, shared } — 깜박이는 불빛과 장작 소리
  // 시점 바꾸기(조감이 기본인 실내만): 말이 마지막으로 걸은 방향(방 좌표 [dx, dz])과, 1인칭에서 돌아왔을 때 말이 볼 방향
  let tokDir = null, pendFace = null;
  const switchable = () => false;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const UP = new V(0, 1, 0);
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);
  const fpMode = () => mode === 'fp';

  function init(cv) {
    canvas = cv;
    watchFieldHud();
    // The left-50% toast otherwise shrink-wraps to half of a phone. Keep
    // this measure local to the field and leave modal/shelf styling alone.
    if(!document.getElementById('field-measure')){
      const sheet=document.createElement('style');
      sheet.id='field-measure';
      sheet.textContent=`
        body.view-fp > #toast {
          width:max-content; max-width:min(520px,calc(100vw - 24px - env(safe-area-inset-left) - env(safe-area-inset-right)));
          font-family:"Gowun Batang",Batang,serif; white-space:normal; word-break:keep-all; text-wrap:wrap;
        }
        body.view-fp #screen-play :is(#obj-label,.lock-tag) {
          max-width:calc(100vw - 24px - env(safe-area-inset-left) - env(safe-area-inset-right));
          text-wrap:wrap;
        }
        body.view-fp #screen-play #post-guide p { text-wrap:pretty; word-break:keep-all; }
        body.view-fp > #place-name.case-place {
          max-width:calc(100vw - 146px - env(safe-area-inset-left) - env(safe-area-inset-right));
          padding-block:4px;
        }
        body.view-fp > #place-name b { line-height:1.55; text-wrap:wrap; word-break:keep-all; }
      `;
      document.head.append(sheet);
    }
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05060a);
    camera = new THREE.PerspectiveCamera(34, 1, 0.05, 300);
    camera.rotation.order = 'YXZ';
    hemi = new THREE.HemisphereLight(0x8fa4cc, 0x10131b, 0.5);
    amb = new THREE.AmbientLight(0x2c3446, 0.22);
    keyLight = new THREE.DirectionalLight(0xffeccc, 1.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0005;
    heroLight = new THREE.PointLight(0xffdcaa, 0, 7.5, 1.4);   // 손등불: 늘 장면에 두고 밝기만 바꾼다(빛 개수가 바뀌면 셰이더를 다시 만든다)
    scene.add(hemi, amb, keyLight, keyLight.target, heroLight);
    pivot = new THREE.Group();
    roomG = new THREE.Group();
    pivot.add(roomG);
    scene.add(pivot);
    token = buildToken();
    roomG.add(token);
    if (G.Hero3D) G.Hero3D.load().then((ok) => { if (ok && token.userData.key !== tokenKey()) refreshPlayer(); if (G.Npc3D) G.Npc3D.preload(); });   // 탐정 다음에 등장인물 모델

    lensCam = new THREE.PerspectiveCamera(30, 1, 0.02, 60);
    let lc = $('lens-canvas2');
    if (!lc && $('lens')) { lc = document.createElement('canvas'); lc.id = 'lens-canvas2'; lc.style.display = 'none'; $('lens').appendChild(lc); }
    if (lc) {
      lensRenderer = new THREE.WebGLRenderer({ canvas: lc, antialias: true });
      lensRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      lensRenderer.shadowMap.enabled = true;
    }
    hands = $('hands'); hctx = hands ? hands.getContext('2d') : null;
    backBtn = $('fp-back');
    if (backBtn) backBtn.onclick = () => back();
    bindPointer();
  }

  // 조감 시점의 말: 밝은 원판 + 앞을 가리키는 쐐기 + 작은 모자. 앞 = +z.
  // 조감의 플레이어: 서재와 같은 탐정 그림(평면 만화풍 종이 인형, 늘 카메라를 본다). 해결한 책만큼 약장도 달린다.
  const sexOf = () => (G.Avatar && G.Avatar.sex ? G.Avatar.sex() : 'm');
  const use3D = () => !!(G.Hero3D && G.Hero3D.ready);   // 고른 탐정의 3D 모델(VRM)을 불러왔으면 3D, 아직이면 그림
  const tokenKey = () => `${sexOf()}:${G.Medal && G.Medal.progress ? G.Medal.progress().key : ''}:${use3D() ? '3d' : '2d'}`;
  function svgTexture(svgStr) {
    const cv = document.createElement('canvas'); cv.width = 330; cv.height = 660;
    const tex = new THREE.CanvasTexture(cv);
    const img = new Image();
    img.onload = () => { cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); tex.needsUpdate = true; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
    return tex;
  }
  function buildToken() {
    const g = new THREE.Group(), body = new THREE.Group();
    // A soft grounding shadow moves with the detective, including whilst
    // changing direction. Keep it independent of the VRM rig and its pose.
    const shade=G.Patina?.bootShadow?.();
    if(shade)g.add(shade);
    if (use3D() && G.Hero3D.attach(body)) {   // 애니풍 탐정(VRM): 걷는 쪽으로 몸을 돌린다
      if (G.Hero3D.fresh) G.Hero3D.fresh(renderer);   // 서재·처음 화면이 그리던 모델: 빛 uniform 을 이 방 것으로 다시 건다
      g.add(body);
      g.userData = { body, vrm: true, yaw: 0, yawT: 0, key: tokenKey() };
      return g;
    }
    const sex = G.Avatar && G.Avatar.sex ? G.Avatar.sex() : 'm';
    const fig = G.Detective.svg(sex);
    const front = svgTexture(G.Medal && G.Medal.dress ? G.Medal.dress(fig) : fig), back = svgTexture(G.Detective.backSvg(sex));
    const mat = new THREE.SpriteMaterial({ map: front, transparent: true, alphaTest: 0.05 });
    const sp = new THREE.Sprite(mat);
    const H = 1.75 * 440 / 400;   // 그림 위아래 여백을 넣은 높이(키 1.75 m)
    sp.scale.set(H / 2, H, 1); sp.center.set(100 / 220, 1 - 424 / 440);   // 발 밑이 기준점
    sp.renderOrder = 5;
    body.add(sp); g.add(body);
    g.userData = { body, sp, mat, front, back, H, side: 'front', flip: 1, key: tokenKey() };
    return g;
  }
  // 걷는 방향으로 앞모습·뒷모습, 좌우 뒤집기(조감 카메라 기준)
  const _cam = new THREE.Vector3();
  function faceToken(dx, dz) {
    const u = token.userData;
    if (u.vrm) { u.yawT = Math.atan2(dx, dz); return; }
    if (!u.sp) return;
    _cam.copy(camera.position); roomG.worldToLocal(_cam);
    let fx = token.position.x - _cam.x, fz = token.position.z - _cam.z; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    const l = Math.hypot(dx, dz) || 1, mx = dx / l, mz = dz / l;
    const away = mx * fx + mz * fz, right = mx * -fz + mz * fx;
    const side = away > 0.45 ? 'back' : 'front';
    if (side !== u.side) { u.side = side; u.mat.map = side === 'back' ? u.back : u.front; u.mat.needsUpdate = true; }
    if (Math.abs(right) > 0.3) u.flip = right < 0 ? -1 : 1;
  }

  // Cases and practice share a camera. Temporary inspection poses are never saved.
  const obs={active:false,zoom:1,home:null,stops:null,phase:'idle',held:false,touching:false,coached:null,deferred:null};
  const observationActive=()=>obs.active;
  // The skylight is over 5 m high. At arm's length it is outside the
  // normal upward pan, so allow the same sky angle on drag and on reload.
  const pitchCeiling=()=>room?.theme==='12-crystal-stopper'&&+G.Play.cur?.n===9 ? 1.34 : PITCH[1];
  function setFieldZoom(value){
    obs.zoom=clamp(value,1,2.65);
    const fov=fpFov(camera.aspect);
    camera.fov=360/Math.PI*Math.atan(Math.tan(fov*Math.PI/360)/obs.zoom);
    camera.updateProjectionMatrix();
  }
  function rememberView(){
    if(!obs.active||obs.home)return;
    st.fpx=FP.stand.x;st.fpz=FP.stand.z;
    st.yaw=FP.yaw;st.viewPitch=FP.pitch;st.fieldZoom=obs.zoom;
  }
  function practiceClose(id){
    if(!obs.active||room?.theme!=='00-tutorial')return false;
    const e=entries.find(a=>a.id===id);
    return !!(e?.interactive&&e.visible&&e.group?.visible&&canReach(e,FP.stand.x,FP.stand.z,FP_REACH));
  }
  // The practice guide can turn the current view once after a completed
  // manual step. It cannot approach an item, grant it or run in a live case.
  function practiceFocus(id){
    if(!obs.active||room?.theme!=='00-tutorial'||!fpMode()||obs.home||obs.touching||
      FP.drag||FP.target||FP.gesture||G.UI.blocking()||G.Menu?.isOpen)return false;
    const e=entries.find(a=>a.id===id);
    if(!e?.interactive||!e.visible||!e.group?.visible||e.behindDoor||!e.box)return false;
    const r=canvas.getBoundingClientRect();
    if(!r.width||!r.height)return false;
    const guide=$('post-guide'),bottom=guide&&!guide.hidden?guide.getBoundingClientRect().bottom:0;
    const p=e.center.clone();
    if(id==='clock')p.y=e.box.min.y+.74*(e.box.max.y-e.box.min.y);
    const dx=FP.stand.x-p.x,dz=FP.stand.z-p.z;
    const distance=Math.hypot(dx,dz);
    if(distance<.01)return false;
    const y=clamp(Math.max(.56,((bottom-r.top)+r.height)*.5/r.height),.56,.78);
    setFieldZoom(id==='clock'?clamp(distance*.39,1,1.6):1);
    const correction=Math.atan((2*y-1)*Math.tan(camera.fov*Math.PI/360));
    const angle=Math.atan2(dx,dz)-FP.yaw;
    FP.yaw=FP.yawT=FP.yaw+Math.atan2(Math.sin(angle),Math.cos(angle));
    FP.pitch=FP.pitchT=clamp(Math.atan2(p.y-FP.stand.y,distance)+correction,...PITCH);
    obs.coached=id;
    FP.mouse=null;FP.pickAt=-1e6;near=aimE=null;
    rememberView();return true;
  }
  function restoreView(){
    const o=obs.home;
    obs.home=null;obs.phase='idle';
    if(!o||!room)return;
    const safe=blocked(o.x,o.z)?freeNear(o.x,o.z):[o.x,o.z];
    if(safe){FP.stand.x=safe[0];FP.stand.z=safe[1]}
    FP.yaw=FP.yawT=o.yaw;FP.pitch=FP.pitchT=o.pitch;
    FP.walkAmp=FP.walkT=0;FP.pickAt=-1e6;near=null;
    setFieldZoom(o.zoom);rememberView();
  }
  function settleInspection(){
    if(obs.phase==='reading'&&!G.UI.blocking()&&!G.Menu?.isOpen)stopApproach();
  }
  // 1인칭 조사로 서 있는 위치는 바뀌지 않는다. 길게 이어진 발자국은
  // 가장 가까운 자국이 아니라 손가락으로 짚은 부분까지의 거리를 본다.
  function inspectTrip(e,point){
    if(!e?.interactive||!e.visible||e.behindDoor||!entries.includes(e)||!e.group.visible)return;
    const x=FP.stand.x,z=FP.stand.z;
    if(!canReach(e,x,z,FP_REACH))return;
    if(point){
      const p=roomG.worldToLocal(point.clone());
      const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);
      // A note and a trail need the actual point under the finger. A large
      // piece of furniture is still reachable at its near edge. In either
      // case a partition cannot be bypassed via a nearer corner of its box.
      if((floorDetail(e)||e.def.kind==='hand')&&d>FP_REACH)return;
      if(!armClear(x,z,dx,dz,d))return;
    }
    return {e,point};
  }
  function steerStart(){
    if(obs.active&&obs.touching)suppressFieldTap?.();
    if(obs.active&&obs.home&&obs.phase!=='reading')stopApproach();
  }
  function beginTrip(t,returnTo=null){
    if(!obs.active||obs.home||G.UI.blocking()||G.Menu?.isOpen)return;
    if(!t?.e){G.UI.toast('조금 더 가까이 다가가 보세요.',1400);return}
    G.Input.clear();
    const x=FP.stand.x,z=FP.stand.z;
    t.from={x,z,yaw:FP.yaw,pitch:FP.pitch,zoom:obs.zoom};
    obs.home=returnTo||t.from;
    obs.phase='aim';FP.target=t;aimE=t.e;near=null;
    const u=x,v=z;
    if(t.e){
      const p=t.point?roomG.worldToLocal(t.point.clone()):t.e.center;
      const angle=Math.atan2(u-p.x,v-p.z),r=Math.hypot(u-p.x,v-p.z);
      t.yaw=FP.yaw+Math.atan2(Math.sin(angle-FP.yaw),Math.cos(angle-FP.yaw));
      const pitchMax=pitchCeiling();
      t.pitch=clamp(Math.atan2(p.y-FP.stand.y,r),PITCH[0],pitchMax);
      t.zoom=Math.max(obs.home.zoom,1.24);
      // Optional per-object framing may change only the view, never the route
      // or the point used for reach and contact. Keep the validated defaults.
      // Frame a confirmed floor detail against its *arrival* view. The
      // temporary hinge pose must not leak to the next tap or saved state.
      const leaf=detailHinge(t.e),rest=leaf?.rotation.y;
      try{
        if(leaf){leaf.rotation.y=-1.3;leaf.updateMatrixWorld(true)}
        const frame=G.Framing19?.aim?.({room,n:G.Play.cur?.n,entry:t.e,point:p.clone(),
          x:u,z:v,eye:FP.stand.y,yaw:t.yaw,pitch:t.pitch,pitchMax,zoom:t.zoom,aspect:camera.aspect});
        if(frame&&[frame.yaw,frame.pitch,frame.zoom].every(Number.isFinite)){
          const pitch=clamp(frame.pitch,PITCH[0],pitchMax);
          if(!blockedFraming(t,frame.yaw,pitch)){
            const delta=frame.yaw-FP.yaw;
            t.yaw=FP.yaw+Math.atan2(Math.sin(delta),Math.cos(delta));
            t.pitch=pitch;
          }
          t.zoom=clamp(frame.zoom,1,2.65);
        }
      }catch(error){
        if(!obs.badFrame){obs.badFrame=true;console.warn('Observation framing unavailable',error)}
      }finally{
        if(leaf){leaf.rotation.y=rest;leaf.updateMatrixWorld(true)}
      }
      t.elapsed=0;
      t.duration=window.matchMedia('(prefers-reduced-motion:reduce)').matches ? .01 : .115;
    }
    FP.walkT=FP.walkAmp=0;
  }
  // 침대 위 인물과 종이 아래 탁자처럼 확대 중심이 다른 대상이나
  // 허공으로 바뀌면 실제로 짚은 면을 유지한다. 시선만 바꾸고 걷지 않는다.
  function blockedFraming(t,yaw,pitch){
    if(!t.point||Math.abs(yaw-t.yaw)+Math.abs(pitch-t.pitch)<1e-6)return false;
    const p=new V(0,0,-1).applyEuler(new THREE.Euler(pitch,yaw,0,'YXZ'));
    const at=project(p.add(camera.position));
    if(at.behind)return true;
    if(t.e.p.model==='common:person'){
      const front=pickAt(at.x,at.y,true).e;
      return front&&front!==t.e&&(front.def.kind==='wall'||opaqueTrim.has(front.p.model));
    }
    const hit=pickAt(at.x,at.y);
    return hit.e!==t.e||!!bareSurface(hit);
  }
  function detailHinge(entry){
    if(entry?.p.model!=='benjo-ana'||entry.behindDoor||!entry.visible||!obs.active||
       room?.theme!=='04-injuu'||G.Play.cur?.n!==7)return;
    const shell=entries.find(e=>e.id==='benjo');
    if(shell?.visible&&!shell.opts.open&&!shell.p.lock)return shell.detailLeaf;
  }
  function approachSurvey(t,dt){
    const e=t.e;
    if(!e?.visible||!e.group.visible||!entries.includes(e)||!canReach(e,FP.stand.x,FP.stand.z,FP_REACH)){
      stopApproach();return;
    }
    t.elapsed=Math.min(t.duration,t.elapsed+dt);
    const blend=ease(t.elapsed/t.duration),from=t.from;
    FP.yaw=FP.yawT=from.yaw+(t.yaw-from.yaw)*blend;
    FP.pitch=FP.pitchT=from.pitch+(t.pitch-from.pitch)*blend;
    setFieldZoom(from.zoom+(t.zoom-from.zoom)*blend);
    if(t.elapsed<t.duration)return;
    obs.phase='opening';
    examineFp(e,t.point);
  }
  function updateObserver(dt,frozen){
    if(obs.phase==='reading'){settleInspection();return}
    if(frozen||G.Menu?.isOpen||G.UI.blocking()){
      cancelGesture?.();
      if(obs.home)stopApproach();
      if(G.Input.stickHeld?.())G.Input.clear();
      if(obs.moving||FP.walkAmp){G.Input.clear();endWalk();FP.walkAmp=0}
      return;
    }
    if(obs.held)return;
    const inp=G.Input.fp();
    if(obs.home&&(inp.turn||inp.x||inp.y))stopApproach();
    if(FP.target)return approachSurvey(FP.target,dt);
    if(obs.home)return;
    const moved=!!(inp.turn||inp.x||inp.y);
    if(moved&&!obs.moving&&obs.touching)suppressFieldTap?.();
    if(moved||FP.walkAmp)updateFp(dt,false,inp);
    if(moved){obs.moving=true;rememberView()}
    else if(obs.moving)endWalk();
  }
  function endWalk(){
    if(obs.moving&&!obs.home){rememberView();G.Save.persist()}
    obs.moving=false;
  }
  // ---------- 입력: 탭, 휠 확대, 두 손가락 확대, 1인칭 끌어 돌리기 ----------
  let cancelGesture=null,suppressFieldTap=null;
  // Some architectural models are built as one mesh group with their floor.
  // Only their bare, horizontal walking surface counts. Doors, windows, props
  // on the boards, and the separate name label keep their own inspection.
  function bareSurface(raw){
    if(!raw.e||!raw.point)return;
    const e=raw.e,model=e.p.model,p=roomG.worldToLocal(raw.point.clone());
    if(!e.interactive){
      const ground=(room.eye||1.6)-1.6;
      if(Math.abs(p.y-ground)<.13&&e.box.max.y<ground+.18&&e.def.kind!=='wall')return p;
      if(model==='roundhouse-bay'&&Math.abs(p.y-1.2)<.09)return p;
      if((model==='yaneura-bay'||model==='yaneura-corner')&&p.y>=.52&&p.y<.60)return p;
      if(['hatchakujo','tower-wall','lantern-room','gallery-deck','coach-bay'].includes(model)&&Math.abs(p.y)<.13)return p;
      if(model==='shop-floor'&&[.04,.18,.45].some(y=>Math.abs(p.y-y)<.006))return p;
    }
    if(!raw.surface?.face)return;
    const up=raw.surface.face.normal.clone().transformDirection(raw.surface.object.matrixWorld).y;
    if(up<.96)return;
    if((model==='yaneura-bay'||model==='yaneura-corner')&&p.y>=.52&&p.y<.60)return p;
    if(G.Play.cur?.n===8&&(model==='car-unten-dai'||model==='car-koubu-za')&&p.y<=.041&&p.z>1.15)return p;
    if(model==='coach-bay'&&p.y<=.055)return p;
  }
  // 이름표 갱신은 매 프레임 일어나지 않는다. 눌렀을 때와 뗐을 때
  // 실제로 보이는 지점을 재확인해 가려진 물건과 먼 발자국을 거른다.
  function labelSurface(label){
    const r=canvas.getBoundingClientRect();
    const trace=(x,y)=>{
      if(x<r.left||y<r.top||x>=r.right||y>=r.bottom)return;
      const hit=pickAt(x,y);
      if(hit.e===label&&!bareSurface(hit))return hit.point;
    };
    const underMouse=FP.mouse&&!FP.drag&&trace(FP.mouse.x,FP.mouse.y);
    if(underMouse)return underMouse;
    const center=trace(r.left+r.width/2,r.top+r.height/2);
    if(center)return center;
    // 화면 중앙에서 벗어난 자물쇠도 현재 화면에서 직접 닿는 면만 허용한다.
    for(const part of [null,.78,.22]){
      const p=label.center.clone();
      if(part!==null)p.y=label.box.min.y+(label.box.max.y-label.box.min.y)*part;
      const q=project(roomG.localToWorld(p));
      if(q.behind)continue;
      const point=trace(q.x,q.y);
      if(point)return point;
    }
  }
  function fieldHit(x,y,label){
    if(label){
      // A lock tag may briefly outlive the view that produced it. A wall
      // between us and the lock must invalidate that old contact too.
      if(!label.visible||!label.group.visible||!label.interactive||label.behindDoor||!entries.includes(label))return {id:null};
      if(!canReach(label,FP.stand.x,FP.stand.z,Infinity))return {id:null};
      const point=labelSurface(label);
      return point?{id:label.id,e:label,point}:{id:null};
    }
    if(FP.target?.shade>.64)return {id:null};
    const raw=pickAt(x,y);
    if(raw.x!==undefined)return {id:'@floor',x:raw.x,z:raw.z};
    if(!raw.e)return {id:null};
    const ground=bareSurface(raw);
    if(ground)return {id:'@floor',x:ground.x,z:ground.z};
    const hit=pickTap(x,y,raw),e=hit.e;
    if(!e?.interactive||!e.visible||!e.group.visible||e.behindDoor)return {id:null};
    if(!canReach(e,FP.stand.x,FP.stand.z,Infinity))return {id:null};
    return {id:e.id,e,point:hit.point};
  }
  function touchPulse(x,y){
    const ring=$('touch-focus');
    if(ring){
      ring.classList.remove('show','inspect-pulse');
      ring.style.left=x+'px';ring.style.top=y+'px';
      void ring.offsetWidth;ring.classList.add('show','inspect-pulse');
    }
    // FX owns support detection and the saved vibration preference. Rejected
    // native calls must not interrupt the trip or double-fire on arrival.
    try{G.FX?.haptic?.('light')?.catch?.(()=>{})}catch{}
  }
  function fieldTap(hit,x,y){
    if(!hit?.id||G.UI.blocking()||G.Menu?.isOpen)return;
    if(obs.home&&hit.e&&(FP.target?.e===hit.e||FP.gesture?.entry===hit.e)){
      const resume=obs.deferred;obs.deferred=null;resume?.();return;
    }
    if(!hit.e){if(obs.home)stopApproach();return}
    const t=inspectTrip(hit.e,hit.point);
    const returnTo=obs.home;
    if(returnTo)stopApproach(!!t);
    beginTrip(t,returnTo);
    if(t?.e&&FP.target===t)touchPulse(x,y);
  }
  function bindPointer() {
    const pts = new Map();
    let gesture=null;
    const tracked=new Map();
    suppressFieldTap=()=>{
      gesture?.suppressTap?.();
      // A subsequent release may still rotate the camera but cannot
      // resolve the old object, even if the steering finger lifted first.
      for(const id of tracked.keys())tracked.set(id,{id:null});
    };
    function resetField(){
      gesture?.cancel();tracked.clear();FP.drag=null;
      obs.touching=false;
      if(obs.held)stopApproach();
    }
    function contactHit(e){
      // Touch browsers can retarget a contact outside a nearby label to the
      // label itself. Resolve both ends at the actual pixel, before capture
      // or browser hit slop can replace the visible object under the finger.
      const el=document.elementFromPoint(e.clientX,e.clientY);
      const tag=el?.closest?.('#obj-label,.lock-tag');
      if(el===canvas)return fieldHit(e.clientX,e.clientY);
      return tag?._entry?fieldHit(e.clientX,e.clientY,tag._entry):{id:null};
    }
    function beginField(e,label){
      if(!gesture)gesture=G.Input.observeGesture();
      settleInspection();
      // Freeze moving targets between pointer down and up. A contact timer
      // cannot issue a clue while a second tap, drag or pinch is unresolved.
      if(obs.home)obs.held=true;
      // A stick gesture or second finger can only change the view. Never
      // resolve a clue under that finger, including after the stick lifts.
      const viewOnly=tracked.size>0||G.Input.stickHeld?.();
      const hit=viewOnly?{id:null}:label?contactHit(e):fieldHit(e.clientX,e.clientY);
      if(tracked.size){suppressFieldTap();if(obs.home)stopApproach(true)}
      tracked.set(e.pointerId,hit);
      obs.touching=true;
      gesture.down(e.pointerId,e.clientX,e.clientY,hit.id);
      // 왼손부터 짚은 경우에도 오른손은 시선·배율 전용이다. 두 손을
      // 어느 순서로 떼더라도 이미 시작한 동작을 조사로 바꾸지 않는다.
      if(G.Input.stickHeld?.())gesture.suppressTap();
    }
    function moveField(e){
      if(!room||G.UI.blocking()||G.Menu?.isOpen)return resetField();
      const samples=!FP.drag&&tracked.size===1&&e.getCoalescedEvents?.();
      const m=gesture.move(e.pointerId,e.clientX,e.clientY,samples||undefined);
      if(!m)return;
      if(obs.home)stopApproach(true);
      FP.drag=true;near=aimE=null;
      if(m.kind==='look'){
        const k=Q/Math.max(380,Math.min(canvas.clientWidth,canvas.clientHeight))/obs.zoom;
        FP.yaw=FP.yawT=FP.yaw-m.dx*k;
        FP.pitch=FP.pitchT=clamp(FP.pitch-m.dy*k*.84,PITCH[0],pitchCeiling());
      }else if(m.kind==='zoom'&&Number.isFinite(m.ratio))setFieldZoom(obs.zoom*m.ratio);
      rememberView();
    }
    function endField(e){
      // Some touch screens deliver the last displacement only on release.
      // Give that movement the same priority and slop as a regular drag.
      if(tracked.size===1)moveField(e);
      const hit=tracked.get(e.pointerId);tracked.delete(e.pointerId);
      if(!room||G.UI.blocking()||G.Menu?.isOpen)return resetField();
      const end=hit?.id&&!FP.drag&&!G.Input.stickHeld?.()?contactHit(e):null;
      const result=gesture.up(e.pointerId,e.clientX,e.clientY,end?.id??null);
      if(!tracked.size){FP.drag=null;FP.pickAt=-1e6;obs.held=false;obs.touching=false}
      if(result==='tap'&&end?.id&&end.id===hit?.id)fieldTap(hit,e.clientX,e.clientY);
      else if(!tracked.size){
        if(obs.home)stopApproach();
        G.Save.persist();
      }
    }
    let pinch0 = 0, zoom0 = 0, downAt = null;
    // 두 번째 탭이 막 떠오른 선택지를 대신 눌러 버리지 않도록 같은 자리만 보호한다.
    let opened = null;
    document.addEventListener('click', ev => {
      if (!opened || !ev.detail || ev.target === canvas) return;
      const tap = opened; opened = null;
      if (tap.owner === room && performance.now()-tap.time < 285 && G.UI.blocking() &&
          Math.hypot(ev.clientX-tap.x,ev.clientY-tap.y) < 28) {
        ev.preventDefault(); ev.stopImmediatePropagation();
      }
    },true);
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      if(obs.active&&!obs.home&&!G.UI.blocking()&&!G.Menu?.isOpen){
        setFieldZoom(obs.zoom*Math.exp(-e.deltaY*.0011));rememberView();
      }else if(!fpMode())zoom=clamp(zoom+e.deltaY*.0011,0,1);
    }, { passive: false });
    function press(e,label=null) {
      if(!room||G.UI.blocking()||G.Menu?.isOpen||e.button!==0)return;
      try{canvas.setPointerCapture(e.pointerId)}catch{}
      if(obs.active&&!MAG.on)return beginField(e,label);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      // 자유 탐색(시험)의 돋보기 모드: 한 손가락은 렌즈, 두 손가락이 되면 렌즈를 접고 확대로
      if (MAG.on && room && !G.UI.blocking()) {
        if (pts.size === 1) { downAt = null; magStart(e); return; }
        magEnd(false);
      }
      if (pts.size === 1) {
        // Bind the tap to what was under the finger before the camera or actor moved.
        const reached=(!target&&!FP.target)?aimE:null;
        stopApproach();
        downAt = { reached, label, owner:room,fp:fpMode(),hit:label?{e:label}:pickAt(e.clientX,e.clientY),slop:e.pointerType==='touch'?12:6,x: e.clientX, y: e.clientY, yaw: FP.yaw, pitch: FP.pitch, cx: camT.x, cz: camT.z, moved: false };
      }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoom; downAt = null; FP.drag = null; PAN.drag = false; }
    }
    canvas.addEventListener('pointerdown',e=>press(e));
    // Labels move with the camera. Bind their object at contact, then hand the
    // same pointer to the canvas for drag, pinch, release and cancellation.
    canvas.parentElement?.addEventListener('pointerdown',e=>{
      const label=e.target.closest?.('#obj-label,.lock-tag');
      if(!label||label.hidden||!entries.includes(label._entry))return;
      e.preventDefault();
      press(e,label._entry);
    });
    window.addEventListener('pointermove', (e) => {
      if(tracked.has(e.pointerId))return moveField(e);
      if(e.target!==canvas&&!pts.has(e.pointerId))return;
      if (e.pointerType === 'mouse') FP.mouse = { x: e.clientX, y: e.clientY };
      if (MAG.press) { if (e.pointerId === MAG.press.id) { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); magMove(e.clientX, e.clientY); } return; }
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && pinch0) { if (!fpMode()) { const [a, b] = [...pts.values()]; zoom = clamp(zoom0 - (Math.hypot(a.x - b.x, a.y - b.y) - pinch0) / 400, 0, 1); } return; }
      if (!downAt || !room || G.UI.blocking()) return;
      const dx = e.clientX - downAt.x, dy = e.clientY - downAt.y;
      if (!downAt.moved && Math.hypot(dx, dy) < downAt.slop) return;
      downAt.moved = true;
      // 조감: 끌면 지도가 손가락을 따라 상하좌우로만 밀린다. 돌리거나 기울이지 않는다.
      // 2026-12-08 사용자 요청: 끌 때 탐정 둘레로 빙글 돌고 기울기까지 바뀌어 화면 움직임이 너무 컸다.
      // 손가락 밑의 땅이 손가락을 따라오게 화면 1 px 을 땅 위 거리로 바꾼다(화면 가운데 기준).
      if (!fpMode()) {
        const tanV = Math.tan((camera.fov * Math.PI) / 360);
        const hw = camD * tanV * camera.aspect, hd = (camD * tanV) / Math.sin(ELEV);
        target = null; PAN.on = PAN.drag = true;
        PAN.x = downAt.cx - dx * (2 * hw / Math.max(1, canvas.clientWidth));
        PAN.z = downAt.cz - dy * (2 * hd / Math.max(1, canvas.clientHeight));
        return;
      }
      if (FP.ap) { if (FP.ap.temp) return; back(); }   // 잠깐 밑을 비추는 동안만 돌리지 않는다
      // 1인칭: 손가락을 미는 쪽을 본다(오른쪽으로 밀면 오른쪽, 위로 밀면 위). 2026-12-07 사용자 요청으로 방향을 뒤집고
      // 감도를 낮췄다: 화면 폭만큼 끌어야 90°(예전은 60%). 놓은 자리에서 그대로 멈춘다.
      const k = Q / Math.max(400, canvas.clientWidth);
      FP.drag = true; FP.target = null;
      st.yaw=FP.yaw = FP.yawT = downAt.yaw - dx * k;
      const vertical=Q/Math.max(400,Math.min(canvas.clientWidth,canvas.clientHeight));
      st.viewPitch=FP.pitchT = FP.pitch = clamp(downAt.pitch - dy * vertical * 0.68, PITCH[0], PITCH[1]);
    });
    const up = (e) => {
      if (MAG.press && e.pointerId === MAG.press.id) {
        MAG.x = e.clientX; MAG.y = e.clientY; magEnd(true);
        pts.delete(e.pointerId); if (!pts.size) downAt = null;
        return;
      }
      if (downAt && downAt.owner===room && downAt.fp===fpMode() && pts.has(e.pointerId) && pts.size === 1) {
        const dx = e.clientX - downAt.x, dy = e.clientY - downAt.y;
        if (!downAt.moved && Math.hypot(dx, dy) < downAt.slop && !G.UI.blocking()) {
          onTapAt(downAt.x,downAt.y,downAt.hit,downAt.reached,downAt.label);
          if (G.UI.blocking()) opened={owner:room,x:e.clientX,y:e.clientY,time:performance.now()};
        }
      }
      FP.drag = null; PAN.drag = false;
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch0 = 0;
      if (!pts.size) downAt = null;
    };
    window.addEventListener('pointerup',e=>{
      if(tracked.has(e.pointerId))endField(e);
      else if(pts.has(e.pointerId))up(e);
    },true);
    window.addEventListener('pointercancel', (e) => {
      if(tracked.has(e.pointerId))return abandon();
      if(!pts.has(e.pointerId))return;
      if (MAG.press && e.pointerId === MAG.press.id) magEnd(false);
      abandon();
    });
    // 앱 전환·알림창으로 pointerup을 놓쳐도 다음 한 손 탭이 핀치로 남지 않게 한다.
    const abandon=()=>{
      resetField();
      pts.clear();downAt=null;pinch0=0;FP.drag=null;PAN.drag=false;
      if(MAG.press)magEnd(false);
      stopApproach();
    };
    window.addEventListener('blur',abandon);
    cancelGesture=()=>{if(pts.size||tracked.size)abandon()};
    window.addEventListener('pagehide',interruptField);
    window.addEventListener('orientationchange',interruptField);
    window.screen?.orientation?.addEventListener?.('change',interruptField);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)abandon()});
    canvas.addEventListener('lostpointercapture',e=>{if(pts.has(e.pointerId)||tracked.has(e.pointerId))abandon()});
    canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') FP.mouse = null; });
  }
  function zoomBy(d) { if (!fpMode()) zoom = clamp(zoom + d, 0, 1); }

  // ---------- 방 만들기 ----------
  // 떼어 낸 물건의 모양(geometry)과 그림(texture)을 GPU 에서 내린다. NPC 모델 모양·그림은 여러 사람이 같이 쓴다.
  // 그림도 내린다(12-14): 벽·칸막이·바닥·소품 그림이 방마다 새로 복제돼 올라가고 내리지 않아, 책 11권 첫 공간을 두 번 돌면
  // 텍스처가 47 → 950개로 늘었다(iOS 에서 오래 하면 메모리로 앱이 꺼질 수 있다). three 는 내린 그림을 다시 쓰면 저절로 다시 올린다.
  const texOf = (mt, out) => {
    for (const k in mt) { const v = mt[k]; if (v && v.isTexture) out.add(v); }
    if (mt.uniforms) for (const k in mt.uniforms) { const v = mt.uniforms[k] && mt.uniforms[k].value; if (v && v.isTexture) out.add(v); }
  };
  function disposeTree(o) {
    releaseFade(o);
    o.userData.fieldMaterials?.forEach(m=>m.dispose());   // 조사 소품(field-props.js) 재질: 그룹에 모아 둔 것을 함께 내린다
    const texs = new Set();
    o.traverse((m) => {
      // NPC: 모양·그림은 같이 쓰지만 뼈대(skeleton)는 사람마다 복제한 것 → 뼈 행렬 텍스처(4·8·16칸)를 내린다(안 하면 방마다 수십 개씩 쌓였다)
      if (m.isSkinnedMesh && m.skeleton && m.userData.npcShared) m.skeleton.dispose();
      if (m.userData.npcShared || m.userData.hull) return;
      if (m.geometry) m.geometry.dispose();
      [].concat(m.material || []).forEach((mt) => { if (mt&&!mt.userData?.studio) { texOf(mt, texs); if(mt.userData?.fieldwork || mt.map?.userData?.fieldwork) mt.dispose(); } });
    });
    texs.forEach((t) => t.dispose());
  }

  let reachTimer=0,reachFrame=0;
  function stopApproach(keepView=false){
    clearTimeout(reachTimer);
    cancelAnimationFrame(reachFrame);reachFrame=0;
    if(obs.active)$('touch-focus')?.classList.remove('show','inspect-pulse');
    obs.deferred=null;obs.held=false;
    if(obs.home){
      if(keepView){
        obs.home=null;obs.phase='idle';FP.walkT=FP.walkAmp=0;FP.pickAt=-1e6;near=null;
      }else restoreView();
    }
    G.Contact194.end(FP.gesture);FP.gesture=null;
    FP.target=target=aimE=null;
    FP.stuck=stuck=0;
    if(mark)mark.visible=false;
  }
  function clear() {
    G.Input.clear(); G.Scenery192?.clear();
    cancelGesture?.();
    scene.fog = null;
    G.Macro?.clear();
    G.Direction?.clear();
    finishes?.dispose();finishes=null;
    stopApproach();
    obs.active=false;obs.moving=false;obs.stops=null;obs.zoom=1;obs.coached=null;
    walkT=walkAmp=FP.walkT=FP.walkAmp=pace.count=pace.speed=lastT=0;
    G.Casebook?.clear();
    if (G.dress?.made) { G.dress.made.forEach(m=>m.dispose()); G.dress.made=[]; }
    if (MAG.press) magEnd(false);
    [...roomG.children].forEach((c) => { if (c !== token) { roomG.remove(c); disposeTree(c); } });
    lightObjs.forEach((l) => { if (l.parent) l.parent.remove(l); }); lightObjs = [];   // 방 조명은 pivot 에 붙어 있다(scene.remove 로는 안 빠져 방을 옮길수록 쌓였다)
    entries = []; solids = []; wallBoxes = []; voidBoxes = []; bldgs = []; pickList = []; hiE = null; focusE = null; room = null; near = null; target = null; aimE = null;
    lockTags.forEach((el) => el.remove()); lockTags.clear();
    const label=$('obj-label');
    if(label){label.hidden=true;label._entry=null;label.onclick=null;}
    if (mark) { mark.material.dispose(); mark = null; }   // 누른 자리 고리(위에서 방과 함께 떼어 냈다)
    parts.forEach((q) => { if (q.own) q.s.material.dispose(); }); parts = []; lamps = []; fires = [];
    if (sky) sky.visible = false;
    scene.background.setHex(0x05060a);
    FP.ap = null; FP.blend = 0; FP.drag = null; FP.target = null; FP.walkAmp = 0;
    if (hands) hands.hidden = true;
    if (backBtn) backBtn.hidden = true;
  }
  function stop() { clear(); magSet(false); if (G.Sound && G.Sound.ambience) G.Sound.ambience(null); }   // 공간을 나가면 환경음을 서서히 끈다

  const modelId = (m) => (m.includes(':') ? m : `${room.theme}:${m}`);

  function start(rm, state, examineCb, condFn) {
    clear();
    room = rm; st = state; onExamine = examineCb; cond = condFn || (() => false);
    obs.active=/^(0[1-9]|1[0-9])-/.test(room.theme)||
      (room.theme==='00-tutorial'&&[1,2,3].includes(Number(G.Play.cur?.n)));
    // 이 공간의 환경음은 소품을 다 만든 뒤 refresh → syncFires 에서 켠다(타는 불이 있으면 장작 소리를 얹는다). 앞 공간과 겹치는 소리는 끊기지 않고 이어진다
    [W, D] = rm.size;
    shot = G.Artisan?.shot?.(rm,G.Play?.cur?.n);
    const H = rm.height || 2.8;
    // 시점 서명: 방 데이터의 view·stand·face·eye·size 등이 바뀌었으면 저장된 시선(yaw)·말 자리를 버리고 방 데이터로 시작한다(다른 상태는 그대로).
    // 서명이 없는 옛 저장도 한 번은 다른 것으로 본다.
    {
      const sig = [rm.view || '', JSON.stringify(rm.stand || ''), rm.face || '', rm.eye || '', JSON.stringify(rm.size || ''), rm.outdoor ? 'o' : '', JSON.stringify(rm.start || ''), rm.cut || ''].join('|');
      if (st.vsig !== sig) {
        delete st.yaw; delete st.fpx; delete st.fpz;
        delete st.viewPitch;delete st.viewPan;delete st.viewZoom;delete st.viewCenter;delete st.fieldZoom;
        const s0 = Array.isArray(rm.start) ? { x: rm.start[0], y: rm.start[1] } : rm.start;
        if (s0 && typeof s0.x === 'number') { st.px = s0.x; st.py = s0.y; st.face = 'down'; }
        st.vsig = sig;
        try { G.Save.persist(); } catch (e) { /* 저장소 막힘 */ }
      }
    }
    // Keep the old floor position when migrating a saved overhead scene.
    const sw = rm.view === 'top' || (rm.outdoor && rm.view !== 'fp');
    mode = 'fp';
    tokDir = null; pendFace = null;
    const fp = fpMode();
    viewAng = viewBase = fp ? 0 : G.Artisan?.garden(rm) ? .32 : (CUT_ANG[rm.cut || 's'] || 0);
    PAN.on = PAN.drag = false;   // 조감 기울기는 TOP.elev(45°)로 고정한다(예전에 끌어서 바꿔 저장한 camElev 는 이제 쓰지 않는다)
    pivot.rotation.y = viewAng;
    roomG.position.set(-W / 2, 0, -D / 2);
    pivot.updateMatrixWorld(true);   // 소품의 월드 상자(가림 판정)를 이 방의 회전으로 잰다(앞 방 회전이 남아 있으면 가림이 엉뚱한 곳에서 일어난다)
    first = true; lastT = 0;
    zoom = Number.isFinite(st.viewZoom)?clamp(st.viewZoom,0,1):shot?.zoom ?? rm.zoom ?? (Math.max(W, D) > 8 ? 0.12 : 0.29);
    if(!fp&&Array.isArray(st.viewPan)&&st.viewPan.length===2&&st.viewPan.every(Number.isFinite)){
      [PAN.x,PAN.z]=st.viewPan;PAN.on=true;
    }
    // 처음 화면이 3D 탐정을 빌려 갔으면(G.Intro3D) 말에 도로 붙인다
    if (token.userData.key !== tokenKey() || (token.userData.vrm && G.Hero3D.owner() !== token.userData.body)) refreshPlayer();
    token.visible = !fp;
    const T = G.Toon;

    const style = rm.floorStyle || (rm.outdoor ? 'earth' : 'tile');
    voidBoxes = voidsOf(rm);
    roomG.add(outer = outerGround(rm, style));
    if (!fp && !voidBoxes.length && !G.Artisan?.garden(rm)) G.surround?.(roomG,rm,W,D);

    const baseFloor = (style === 'tile' ? T.floorTex(rm.floor || '#5b4a38') : groundTex(style, rm.floor || '#3d3227'));
    const ft = voidBoxes.length ? baseFloor.clone() : baseFloor;
    if (voidBoxes.length) {   // 구멍 난 바닥: 결 좌표를 미터로 직접 준다(구멍 없는 바닥과 같은 무늬)
      ft.needsUpdate=true; ft.wrapS=ft.wrapT=THREE.RepeatWrapping; ft.repeat.set(1, 1);
      floorMesh = new THREE.Mesh(holedGround(0, 0, W, D, rm.floorTile || 1), T.mat(0xffffff, { map: ft }));
    } else {
      floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(W, D), G.Patina.ground(rm, style, ft));
      floorMesh.rotation.x = -Math.PI / 2; floorMesh.position.set(W / 2, 0, D / 2);
    }
    floorMesh.receiveShadow = true; floorMesh.userData.floor = true;
    roomG.add(floorMesh);
    if (G.Casebook?.active(G.Play.cur) || G.fieldNotes[rm.theme + "@" + G.Play.cur?.n]) G.dress(roomG, rm, W, D, H, fp);
    buildVoidBeds();

    if (!rm.outdoor) buildWalls(rm, H, fp);
    // Protruding name plates on the two continuous concrete walls.
    if(rm.theme==='19-dogura-magura'&&G.Play.cur?.n===2){
      wallBoxes.push(new THREE.Box3(new V(0,0,0),new V(W,H,.26)),
        new THREE.Box3(new V(0,0,D-.26),new V(W,H,D)));
    }
    if (!rm.outdoor && fp) buildCeiling(rm, H);
    finishes=G.Artisan?.finishes?.(rm,scene);
    buildPartitions(rm, H);
    buildBuildings(rm);
    (rm.props || []).forEach((p, i) => addEntry(p, i));
    G.Artisan?.dress(rm, roomG, floorMesh, scene, H, fp);
    G.Casebook?.setup(G.Play.cur,roomG,entries);
    buildLights(rm);
    makeLamps();
    if (fp && rm.outdoor) { buildSky(); sky.visible = true; }
    G.Scenery192?.dress({rm,roomG,scene,H,W,D,entries,floorMesh,sky,n:G.Play.cur?.n});

    const R = Math.max(W, D);
    // 1인칭 실내는 해를 거의 머리 위에 두어 네 벽이 고르게 밝고 그림자가 짧다
    if (fp && !rm.outdoor) keyLight.position.set(-R * 0.48, R * 1.2 + 4, R * 0.51);
    else keyLight.position.set(-R * 0.87, R * 1.04 + 3, R * 0.72 + 2);
    keyLight.target.position.set(0, 0, 0);
    const sc = keyLight.shadow.camera, s = R * 0.9 + 1;
    // The shadow frustum is resized per room. Keep the receiver offset near
    // one shadow texel, rather than lifting feet off the floor in large halls.
    keyLight.shadow.normalBias = clamp(1.45*s/keyLight.shadow.mapSize.x,.003,.018);
    keyLight.shadow.bias = -.00021;
    sc.left = -s; sc.right = s; sc.top = s; sc.bottom = -s; sc.near = 0.5; sc.far = R * 4 + 20;
    sc.updateProjectionMatrix();

    if (hands) hands.hidden = !fp;

    refresh(true);
    if (fp) {
      // 걸어 다닌 자리가 남아 있으면 거기서(이어하기), 없으면 방 데이터의 서는 자리에서
      const okAt = (x, z) => typeof x === 'number' && typeof z === 'number' && isFinite(x) && isFinite(z) && !blocked(x, z);
      let sp;
      if (okAt(st.fpx, st.fpz)) sp = [st.fpx, st.fpz];
      else if (sw) {
        // 조감 기본 방을 1인칭으로: 말이 서 있던 자리 → 들어온 자리(start) → 방의 서는 자리. 벽·가구 속이면 가장 가까운 빈 바닥으로
        const s0 = Array.isArray(rm.start) ? { x: rm.start[0], y: rm.start[1] } : rm.start || {};
        sp = okAt(st.px, st.py) ? [st.px, st.py] : okAt(s0.x, s0.y) ? [s0.x, s0.y] : standPoint(rm);
      } else sp = standPoint(rm);
      // First entry only. Preserve both the old save's exact footprint and
      // a returning player's camera. Reframe narrow passages along the path.
      const introView={
        '7.11':[9,9,-3.647,.32],
        '0.1':[.9,3.3,-.54,-.32],
        '1.1':[5.65,14.32,-.43,-.185],
        '1.5':[3.8,4.5,0.4887,-0.3316],
        '1.8':[3.7,6.05,.12,-.185],
        '3.2':[.9,2.7,-1.38,-.16],
        '3.3':[1.4,2.1,-1.4486,-0.1396],
        '3.4':[1.7,7.6,-0.8901,-0.1571],
        '3.6':[1,2.1,-1.3963,-0.1745],
        '4.6':[.45,2.2,-.50,-.43],
        '5.3':[11.18,13.32,.44,-.16],
        '6.8':[.62,2.89,-.6632,-.4014],
        '7.2':[2.49,5.73,3.07,-.4],
        '8.0':[0.5,1.4,Math.PI,-0.1396],
        '8.3':[1.42,2.4,-2.9147,-.1396],
        '2.5':[7.3,6.3,1.5,-.06],
        '6.3':[1.3,3.4,-.12,-.1],
        '8.6':[12.74,1.82,1.52,-.16],
        '9.3':[6,16.2,.93,.03],
        '10.1':[9.85,7.04,-2.8798,-0.0873],
        '10.7':[4.58,3.88,2.07,-.16],
        '11.9':[2.7,2.56,0.2094,-0.2094],
        '13.2':[2.75,11.6,-.795,-.062],
        '15.1':[8.1,0.9,-2.0769,-0.1047],
        '17.3':[.59,5.16,-.8552,-.2793],
        '17.7':[6,2.9,-1.79,-.16],
        '18.8':[7.7,0.88,1.501,-0.192],
        '18.9':[10.5,10.3,0.6458,-0.192],
        '19.5':[8.8,5.45,-1.5359,-0.1571],
        '19.7':[2.6,2.8,.66,-.65],
        '19.9':[8.95,4.15,-2.0071,-0.192]
      }[parseInt(rm.theme,10)+'.'+G.Play.cur?.n];
      const fresh=introView&&!okAt(st.fpx,st.fpz)&&!Number.isFinite(st.yaw)
        &&Array.isArray(rm.start)&&Math.hypot(st.px-rm.start[0],st.py-rm.start[1])<.02;
      if(fresh)sp=introView.slice(0,2);
      // A save at the butler's new mark would otherwise fall back to the
      // foyer entrance. Restore on the same side, never through the arch wall.
      if(rm.theme==='13-kokushikan'&&G.Play.cur?.n===2&&Number.isFinite(st.fpx)&&Number.isFinite(st.fpz)){
        const actor=entries.find(e=>e.id==='butler'&&e.visible&&e.foot);
        if(actor){
          const x=st.fpx,z=st.fpz,a=actor.group.position,dx=x-a.x,dz=z-a.z,r=Math.hypot(dx,dz);
          const overlap=hitsRect(x,z,RADIUS,actor.foot),yaw=Number.isFinite(st.yaw)?st.yaw:0;
          // Leave ordinary resumes alone, including a player looking away.
          // A face filling the lens gets one clear step of talking distance.
          if(overlap||(r<.9&&dx*Math.sin(yaw)+dz*Math.cos(yaw)>.86*r)){
            const u=a.x+1.55*(r>.01?dx/r:Math.sin(yaw)),v=a.z+1.55*(r>.01?dz/r:Math.cos(yaw));
            if(okAt(u,v)&&clearLine(x,z,u,v,overlap?solids.filter(e=>e!==actor):solids)){
              sp=[u,v];st.fieldZoom=1;
            }
          }
        }
      }
      if (blocked(sp[0], sp[1])) sp = freeNear(sp[0], sp[1]) || sp;
      // 조감 기본 방은 1인칭 눈높이를 따로 정하지 않았다: 천장이 낮은 다락·천장 위(1.6~1.9 m)는 몸을 숙인 눈높이로
      if(!G.Hero3D?.modelOf(sexOf()))G.Hero3D?.load(sexOf());
      FP.stand.set(sp[0], rm.eye || (sw ? Math.min(1.6, H * 0.65) : 1.6), sp[1]);
      FP.yaw = FP.yawT = typeof st.yaw === 'number' ? st.yaw : rm.face && FACE[rm.face] !== undefined ? FACE[rm.face] : -(CUT_ANG[rm.cut || 's'] || 0);
      if(sw&&!rm.face&&!Number.isFinite(st.yaw)&&Math.hypot(sp[0]-W/2,sp[1]-D/2)>.5) FP.yaw=FP.yawT=Math.atan2(sp[0]-W/2,sp[1]-D/2);
      // An authored view is an opening direction only. A saved yaw or a
      // player's switch from overview has priority over the initial pan.
      const opening = shot && shot.angle<0 && typeof st.yaw !== 'number';
      if(opening) FP.yaw = FP.yawT = FP.yaw - shot.pan*Math.PI/180;
      FP.pitch = FP.pitchT = opening ? shot.angle*Math.PI/180 : Number.isFinite(st.viewPitch)?clamp(st.viewPitch,PITCH[0],pitchCeiling()):PITCH0;
      if(fresh){FP.yaw=FP.yawT=introView[2];FP.pitch=FP.pitchT=introView[3];st.fpx=sp[0];st.fpz=sp[1];}
      FP.blend = 0; FP.ap = null; FP.target = null; FP.walkAmp = 0;
      try { look = G.Avatar ? G.Avatar.load() : null; } catch (e) { look = null; }
    } else if (blocked(st.px, st.py)) {
      const q = freeNear(st.px, st.py); if (q) { st.px = q[0]; st.py = q[1]; }   // 1인칭에서 돌아온 자리가 가구에 걸리면 비켜 선다
    }
    lastX = st.px; lastZ = st.py;
    G.Direction?.start(G.Play.cur,G.Space.debug);
    resize();
    if(obs.active){setFieldZoom(Number.isFinite(st.fieldZoom)?st.fieldZoom:1);rememberView()}
  }

  // (x, z)에서 가장 가까운 빈 바닥(blocked 아님). 5 cm 간격 고리로 3 m 까지 찾는다
  function freeNear(x, z, accept=null) {
    x = clamp(x, RADIUS + 0.01, W - RADIUS - 0.01); z = clamp(z, RADIUS + 0.01, D - RADIUS - 0.01);
    if (!blocked(x, z) && (!accept||accept(x,z))) return [x, z];
    for (let r = 0.05; r <= (accept ? .851 : 3); r += 0.05) {
      const n = Math.max(8, Math.round((2 * Math.PI * r) / 0.05));
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        if (!blocked(px, pz) && (!accept||accept(px,pz))) return [px, pz];
      }
    }
    return null;
  }
  // 1인칭 눈높이에서 yaw 쪽으로 트인 거리(벽·칸막이·키 큰 가구까지, 최대 6 m)
  function aheadDist(x, z, yaw, wallsOnly) {
    const dx = -Math.sin(yaw), dz = -Math.cos(yaw);
    let d = Math.min(dx > 1e-6 ? (W - x) / dx : dx < -1e-6 ? -x / dx : 99, dz > 1e-6 ? (D - z) / dz : dz < -1e-6 ? -z / dz : 99);
    const r = new THREE.Ray(new V(x, 1.5, z), new V(dx, 0, dz)), hit = new V();
    for (const b of wallBoxes) if (b.max.y > 1.5 && r.intersectBox(b, hit)) d = Math.min(d, hit.distanceTo(r.origin));
    if (!wallsOnly) for (const e of entries) if (e.visible && !e.p.finish && e.box.max.y > 1.5 && e.box.min.y < 1.6 && r.intersectBox(e.box, hit)) d = Math.min(d, hit.distanceTo(r.origin));
    return Math.min(d, 6);
  }
  // 보던 쪽 바로 앞이 막혀 있으면(복도에서 벽을 보고 선 말 등) 45°씩 돌려 가장 트인 쪽을 본다(가까이 돌수록 조금 낫게).
  // free: 말이 아직 걷지 않아 보던 쪽에 뜻이 없으면, 막히지 않았어도 가장 트인 쪽(긴 복도·갱도의 길이 방향)을 본다
  function openYaw(x, z, yaw, free) {
    if (!free && aheadDist(x, z, yaw) >= 1.2) return yaw;
    let best = yaw, bs = -Infinity;
    for (let k = 0; k <= 4; k++) for (const s of k === 0 || k === 4 ? [1] : [1, -1]) {
      // free 는 방의 생김(벽·칸막이)으로 길이 방향을 고르되, 코앞(0.8 m)을 가구·사람이 막은 쪽은 뺀다
      const a = yaw + s * k * (Math.PI / 4), nd = aheadDist(x, z, a);
      const sc = free ? (nd < 0.8 ? nd - 9 : aheadDist(x, z, a, true)) - 0.15 * k : nd - 0.25 * k;
      if (sc > bs) { bs = sc; best = a; }
    }
    return Math.atan2(Math.sin(best), Math.cos(best));
  }

  // 시점 바꾸기: 조감이 기본인 실내에서 조감 ↔ 1인칭. 고른 시점은 방 상태(st.viewPick)에 남아 다시 들어와도 그대로다.
  // 조감 → 1인칭: 말이 선 자리에서 말이 보던 쪽을 본다. 1인칭 → 조감: 서 있던 자리에 말을 세우고 보던 쪽으로 돌려 둔다.
  function switchView(want) {
    stopApproach();
    if (!room || !switchable(room) || !st) return null;
    const next = want === 'fp' || want === 'top' ? want : fpMode() ? 'top' : 'fp';
    if (next === mode) return mode;
    if (next === 'fp') {
      st.fpx = st.px; st.fpz = st.py;
      if (tokDir) st.yaw = Math.atan2(-tokDir[0], -tokDir[1]);
      else if (token.userData.vrm && typeof token.userData.yawT === 'number') st.yaw = Math.atan2(-Math.sin(token.userData.yawT), -Math.cos(token.userData.yawT));
      else delete st.yaw;
    } else {
      st.px = FP.stand.x; st.py = FP.stand.z;
      st.fpx = FP.stand.x; st.fpz = FP.stand.z; st.yaw = FP.yawT;
      delete st.viewPan;delete st.viewCenter;
    }
    const face = next === 'top' ? [-Math.sin(FP.yawT), -Math.cos(FP.yawT)] : null, walked = !!tokDir;
    st.viewPick = next;
    try { G.Save.persist(); } catch (e) { /* 저장소 막힘 */ }
    const r = room;
    start(r, st, onExamine, cond);
    pendFace = face;
    if (fpMode()) { FP.yaw = FP.yawT = st.yaw = openYaw(FP.stand.x, FP.stand.z, FP.yaw, !walked); }
    return mode;
  }

  // 1인칭으로 서 있을 자리: 데이터 stand, 없으면 방 가운데. 가운데가 가구(탁자 위 램프 등)로 막혀 있거나
  // 칸막이 사이 좁은 통로라 앞이 트이지 않으면, 가구에서 40 cm(안 되면 20 cm) 떨어진 빈 바닥 가운데
  // 사방이 가장 트인 곳(눈높이에서 8방향으로 벽·칸막이·키 큰 가구까지 잰 거리)을 고른다. 가운데에 가까울수록, cut 쪽일수록 조금 낫게.
  function standPoint(rm) {
    if (Array.isArray(rm.stand)) return rm.stand;
    const dir = { s: [0, 1], n: [0, -1], w: [-1, 0], e: [1, 0] }[rm.cut || 's'] || [0, 1];
    const cx = W / 2, cz = D / 2;
    const near = (b, x, z, m) => x > b.min.x - m && x < b.max.x + m && z > b.min.z - m && z < b.max.z + m;
    const tall = entries.filter((e) => e.visible && !e.p.finish && e.box.max.y > 0.3 && e.box.min.y < 1.85);
    const free = (x, z, m) => !tall.some((e) => near(e.box, x, z, m)) && !wallBoxes.some((b) => near(b, x, z, m * 0.75)) && !voidBoxes.some((b) => near(b, x, z, m * 0.75));
    const walls = wallBoxes.filter((b) => b.max.y > 1.5).concat(tall.filter((e) => e.box.max.y > 1.5).map((e) => e.box));
    const r = new THREE.Ray(), hit = new V(), o = new V(), dv = new V();
    const open = (x, z) => {
      let sum = 0;
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4, dx = Math.cos(a), dz = Math.sin(a);
        let d = Math.min(dx > 1e-6 ? (W - x) / dx : dx < -1e-6 ? -x / dx : 99, dz > 1e-6 ? (D - z) / dz : dz < -1e-6 ? -z / dz : 99);
        r.set(o.set(x, 1.5, z), dv.set(dx, 0, dz));
        for (const b of walls) if (r.intersectBox(b, hit)) d = Math.min(d, hit.distanceTo(o));
        sum += Math.min(d, 6);
      }
      return sum / 8;
    };
    const step = Math.max(0.15, Math.max(W, D) / 50);
    for (const m of [0.4, 0.2]) {
      if (free(cx, cz, m) && open(cx, cz) > 1.4) return [cx, cz];
      let best = null, bs = -Infinity;
      for (let x = 0.45; x <= W - 0.45 + 1e-6; x += step) for (let z = 0.45; z <= D - 0.45 + 1e-6; z += step) {
        if (!free(x, z, m)) continue;
        const back = (x - cx) * dir[0] + (z - cz) * dir[1];
        const s = open(x, z) - 0.3 * Math.hypot(x - cx, z - cz) + 0.05 * back;
        if (s > bs) { bs = s; best = [x, z]; }
      }
      if (best) return best;
    }
    return [cx, cz];
  }

  // 방 밖 땅. 실내는 어두운 단면(잘라 낸 집의 바깥). 바깥 공간은 지도 경계 밖이 허공으로 보이지 않게
  // 같은 결의 땅을 조금 어둡게 넓게 이어 깐다(빛을 받아 시각에 맞게 밝고 어두워진다).
  // 방 데이터 around: { style, color } 로 바꿀 수 있다(예: 갯바위 둘레의 물빛). tile 바닥의 바깥(옥상·등실)은 무늬 없이 바닥색만.
  function outerGround(rm, style) {
    const S = rm.outdoor ? 240 : 80, tile = rm.floorTile || 1, holed = voidBoxes.length > 0;
    let mat;
    if (rm.outdoor) {
      const ar = rm.around || {}, st2 = ar.style || style, col = ar.color || rm.floor || '#3d3227';
      const k = ar.color ? 1 : 0.86;
      if (st2 === 'tile' || st2 === 'plain') mat = G.Toon.mat(0xffffff, { color: new THREE.Color(col).multiplyScalar(k * 0.8) });
      else {
        const t = groundTex(st2, col).clone();
        t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping;
        if (holed) t.repeat.set(1, 1);   // 구멍 난 땅은 결 좌표가 미터 단위다
        else {
          t.repeat.set((W + S) / tile, (D + S) / tile);
          t.offset.set(((-S / 2) / tile) % 1, ((-S / 2) / tile) % 1);   // 방 바닥의 결과 이음매 없이 맞춘다
        }
        mat = G.Toon.mat(0xffffff, { map: t, color: new THREE.Color(k, k, k) });
      }
    } else mat = new THREE.MeshBasicMaterial({ color: 0x05060a });
    let g;
    if (holed) {
      g = new THREE.Mesh(holedGround(-S / 2, -S / 2, W + S / 2, D + S / 2, tile), mat);
      g.position.y = -0.02;
    } else {
      g = new THREE.Mesh(new THREE.PlaneGeometry(W + S, D + S), mat);
      g.rotation.x = -Math.PI / 2; g.position.set(W / 2, -0.02, D / 2);
    }
    g.receiveShadow = !!rm.outdoor; g.userData.outer = true;
    return g;
  }

  // 바닥 구멍(voids): 방 데이터 [[x, z, w, d], …] 방 좌표 사각형(방 밖으로 나가도 된다). 그 자리에는 방 바닥도
  // 방 밖 땅(around)도 깔지 않아 밑(y < 0)에 놓은 소품(벼랑, 강)이 보이고, 말은 떨어지지 않게 벽처럼 막힌다.
  // 다섯째 칸(선택) { y, color, style }: 구멍 밑 y 높이(기본 -1)에 그 색 판을 깐다(벼랑 밑 강물, 구덩이 바닥).
  function voidsOf(rm) {
    return (Array.isArray(rm.voids) ? rm.voids : [])
      .filter((v) => Array.isArray(v) && v.length >= 4 && v.slice(0, 4).every((n) => typeof n === 'number' && isFinite(n)) && v[2] > 0 && v[3] > 0)
      .map(([x, z, w, d, bed]) => Object.assign(new THREE.Box3(new V(x, -1e3, z), new V(x + w, 1e3, z + d)), { bed: bed && typeof bed === 'object' ? bed : null }));
  }
  // 사각형 [x1, z1]–[x2, z2] 에서 구멍을 뺀 위 보는 평면(y 0, 방 좌표). 구멍 경계로 자른 격자 칸을 모두 깔아 틈(T자 이음)이 없다.
  // 결 좌표 u = x / tile, v = (D - z) / tile: 구멍 없는 바닥(PlaneGeometry + repeat)과 같은 무늬가 같은 자리에 온다.
  function holedGround(x1, z1, x2, z2, tile) {
    const cuts = (lo, hi, a, b) => [...new Set([lo, hi, ...voidBoxes.flatMap((h) => [h.min[a], h.max[a]]).filter((v) => v > lo && v < hi)])].sort((p, q) => p - q);
    const xs = cuts(x1, x2, 'x'), zs = cuts(z1, z2, 'z');
    const holeAt = (x, z) => voidBoxes.some((h) => x > h.min.x && x < h.max.x && z > h.min.z && z < h.max.z);
    const pos = [], nrm = [], uv = [], idx = [];
    for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1], za = zs[j], zb = zs[j + 1];
      if (holeAt((xa + xb) / 2, (za + zb) / 2)) continue;
      const n = pos.length / 3;
      [[xa, za], [xb, za], [xb, zb], [xa, zb]].forEach(([x, z]) => { pos.push(x, 0, z); nrm.push(0, 1, 0); uv.push(x / tile, (D - z) / tile); });
      idx.push(n, n + 3, n + 2, n, n + 2, n + 1);   // 위(+y)를 보는 면
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    return g;
  }
  // 구멍 밑판(다섯째 칸을 준 구멍만)
  function buildVoidBeds() {
    voidBoxes.forEach((b) => {
      if (!b.bed) return;
      const o = b.bed, w = b.max.x - b.min.x, d = b.max.z - b.min.z, col = o.color || '#1e2a30';
      let mat;
      if (o.style && o.style !== 'plain') {
        const t = groundTex(o.style, col).clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w, d);
        mat = G.Toon.mat(0xffffff, { map: t });
      } else mat = G.Toon.mat(col);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
      m.rotation.x = -Math.PI / 2; m.position.set(b.min.x + w / 2, typeof o.y === 'number' ? o.y : -1, b.min.z + d / 2);
      m.receiveShadow = true; m.userData.voidBed = true;
      roomG.add(m);
    });
  }
  const inVoid = (x, z, r) => voidBoxes.some((b) => hitsRect(x, z, r, b));

  // 바깥 바닥: 흙(earth), 자갈(gravel), 풀(grass), 판자(boards). 줄눈 없는 결 텍스처(1 m 반복).
  function groundTex(style, color) {
    return G.Toon.canvasTex(`ground-${style}-${color}`, 256, 256, (x, w, h) => {
      let s = 1234567;
      const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
      x.fillStyle = color; x.fillRect(0, 0, w, h);
      const c = new THREE.Color(color);
      const shade = (k, a) => `rgba(${Math.round(c.r * 255 * k)},${Math.round(c.g * 255 * k)},${Math.round(c.b * 255 * k)},${a})`;
      if (style === 'boards') {
        for (let i = 0; i < 4; i++) { x.fillStyle = shade(0.85 + rnd() * 0.25, 1); x.fillRect(0, i * 64, w, 62); x.fillStyle = shade(0.5, 1); x.fillRect(0, i * 64 + 62, w, 2); }
        for (let i = 0; i < 60; i++) { x.strokeStyle = shade(0.75, 0.35); x.beginPath(); const y = rnd() * h; x.moveTo(0, y); x.bezierCurveTo(80, y + 3, 160, y - 3, 256, y); x.stroke(); }
        return;
      }
      const n = style === 'gravel' ? 900 : style === 'grass' ? 700 : 500;
      for (let i = 0; i < n; i++) {
        const px = rnd() * w, py = rnd() * h, r = style === 'gravel' ? 1.5 + rnd() * 3 : 1 + rnd() * 2.5;
        x.fillStyle = shade(rnd() < 0.5 ? 0.7 + rnd() * 0.2 : 1.1 + rnd() * 0.25, style === 'grass' ? 0.55 : 0.7);
        if (style === 'grass') { x.fillRect(px, py, 1.2, 3 + rnd() * 5); continue; }
        x.beginPath(); x.ellipse(px, py, r, r * (0.6 + rnd() * 0.4), rnd() * 3, 0, Math.PI * 2); x.fill();
      }
      if (style === 'earth') for (let i = 0; i < 40; i++) {   // 낙엽
        x.fillStyle = ['rgba(150,96,40,.7)', 'rgba(110,70,30,.7)', 'rgba(170,120,50,.6)'][i % 3];
        x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 3, 2 + rnd() * 2, rnd() * 3, 0, Math.PI * 2); x.fill();
      }
    });
  }

  // 벽: 조감 실내는 잘라 낸 쪽(cut)이 낮은 턱만, 1인칭(full)은 네 벽 모두 천장까지. 벽 두께는 방 바깥으로.
  // 1인칭에서는 벽이 그림자를 드리우지 않는다(해가 방 안을 가리지 않게).
  function buildWalls(rm, H, full) {
    const T = G.Toon;
    const color = (side) => (rm.walls && rm.walls[side]) || rm.wall || '#8d8a82';
    const mat = (side, len, h) => {
      const map=G.Patina.wall(color(side),len,h,rm.title+side);
      G.Artisan?.wall(rm,map,len,h,side);
      return new THREE.MeshPhongMaterial({map,bumpMap:map,bumpScale:.017,specular:0x090805,shininess:14,userData:{fieldwork:true}});
    };
    const lip = 0.22;
    const spec = {
      n: { w: W + WALL_T * 2, d: WALL_T, x: W / 2, z: -WALL_T / 2, len: W },
      s: { w: W + WALL_T * 2, d: WALL_T, x: W / 2, z: D + WALL_T / 2, len: W },
      w: { w: WALL_T, d: D, x: -WALL_T / 2, z: D / 2, len: D },
      e: { w: WALL_T, d: D, x: W + WALL_T / 2, z: D / 2, len: D },
    };
    const cut = full ? null : (rm.cut || 's');
    Object.entries(spec).forEach(([side, s]) => {
      const h = side === cut ? lip : H;
      const wall = T.box(s.w, h, s.d, 0, s.x, h / 2, s.z, { mat: mat(side, s.len, h), shadow: !full });
      wall.userData.wall = true; roomG.add(wall);
      if (!full) roomG.add(T.box(s.w + 0.01, 0.03, s.d + 0.02, 0x15171d, s.x, h + 0.015, s.z, { edges: false }));
      if (side !== cut) {
        // 걸레받이
        const bw = side === 'n' || side === 's' ? W : 0.025, bd = side === 'n' || side === 's' ? 0.025 : D;
        const off = { n: [0, 0.0125], s: [0, -0.0125], w: [0.0125, 0], e: [-0.0125, 0] }[side];
        roomG.add(T.box(bw, 0.14, bd, rm.skirting || 0x2b2219, s.x + off[0] + (side === 'w' ? WALL_T / 2 : side === 'e' ? -WALL_T / 2 : 0), 0.07, s.z + off[1] + (side === 'n' ? WALL_T / 2 : side === 's' ? -WALL_T / 2 : 0), { edges: false, shadow: !full }));
      }
    });
    // 벽 마감 소품(벽지 1 m 구간 등)을 벽을 따라 반복해 붙인다.
    if (rm.finish) {
      const f = rm.finish, step = f.step || 1;
      (f.sides || ['n', 'e', 'w', 's'].filter((x) => x !== cut)).forEach((side) => {
        const len = side === 'n' || side === 's' ? W : D;
        const k = Math.max(1, Math.ceil(len / step - 1e-6)), stp = len / k;   // 벽 길이에 맞게 고르게 나눈다
        for (let i = 0; i < k; i++) {
          const a = stp * (i + 0.5);
          const at = { n: [a, 0], s: [W - a, D], w: [0, D - a], e: [W, a] }[side];
          addEntry({ model: f.model, at, rot: { n: 0, s: 180, w: 90, e: -90 }[side], deco: true, opts: f.opts, state: f.state, finish: true, sx: stp / step }, `finish-${side}-${i}`);
        }
      });
    }
  }

  // 1인칭 실내의 천장(그림자는 드리우지 않는다)
  function buildCeiling(rm, H) {
    const T = G.Toon;
    const c = new THREE.Mesh(new THREE.PlaneGeometry(W + WALL_T * 2, D + WALL_T * 2), G.Patina.ceiling?.(rm) || T.mat(rm.ceiling || '#cbc3b1'));
    c.rotation.x = Math.PI / 2; c.position.set(W / 2, H, D / 2);
    c.userData.wall = true; c.castShadow = false; c.receiveShadow = false;
    roomG.add(c);
    // 천장 둘레 몰딩: 벽과 천장의 경계를 잉크 선처럼 또렷하게
    const m = 0x2a2620, t = 0.05;
    roomG.add(T.box(W, t, t, m, W / 2, H - t / 2, t / 2, { edges: false, shadow: false }));
    roomG.add(T.box(W, t, t, m, W / 2, H - t / 2, D - t / 2, { edges: false, shadow: false }));
    roomG.add(T.box(t, t, D, m, t / 2, H - t / 2, D / 2, { edges: false, shadow: false }));
    roomG.add(T.box(t, t, D, m, W - t / 2, H - t / 2, D / 2, { edges: false, shadow: false }));
  }

  // 방 안 칸막이 벽: { from: [x, z], to: [x, z], gaps: [[a, b]](문 자리, 벽 방향 좌표), h, t, color, full, head }
  // 난간·낮은 칸막이의 기본 높이는 1.1 m. 방과 방 사이 벽은 full: true 로 천장까지 올리고,
  // head(문 자리마다 다르면 배열)로 문틀 윗변 높이를 주면 그 위를 벽으로 메운다.
  function buildPartitions(rm, H) {
    const T = G.Toon;
    const hut=rm.theme==='01-yellow-room'&&G.Play.cur?.n===8;
    if(hut)buildCottage();
    // Long outdoor railings share one texture. Put repeat distance in the
    // UVs so individual wall lengths, touch surfaces and gaps stay exact.
    const strips=rm.outdoor && rm.partitions?.length>30 ? new Map():null;
    const fixed=[];
    (rm.partitions || []).forEach((w) => {
      const [x1, z1] = w.from, [x2, z2] = w.to;
      const horiz = Math.abs(z2 - z1) < 1e-6;
      const s0 = horiz ? Math.min(x1, x2) : Math.min(z1, z2), s1 = horiz ? Math.max(x1, x2) : Math.max(z1, z2);
      const t = w.t || 0.12, h = w.h || (w.full ? H : 1.1);
      const gaps = (w.gaps || []).map((g, i) => [Math.min(g[0], g[1]), Math.max(g[0], g[1]), Array.isArray(w.head) ? w.head[i] : w.head]).sort((a, b) => a[0] - b[0]);
      const segs = []; let pos = s0;
      gaps.forEach(([a, b]) => { if (a > pos) segs.push([pos, a]); pos = Math.max(pos, b); });
      if (pos < s1) segs.push([pos, s1]);
      const tex = T.wallTex(w.color || rm.wall || '#8d8a82').clone(); tex.needsUpdate = true; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      segs.forEach(([a, b]) => {
        const L = b - a, c = (a + b) / 2;
        const cx = horiz ? c : x1, cz = horiz ? z1 : c;
        const sx = horiz ? L : t, sz = horiz ? t : L;
        const detail=hut?cottageStone(L,h):!rm.outdoor&&G.Artisan?.partition(rm,tex,L,h);
        const shared=strips && !detail && h<=1.5, color=w.color||rm.wall||'#8d8a82';
        let mat=shared&&strips.get(color);
        if(!mat){
          const m=detail||tex.clone();
          if(!detail){m.needsUpdate=true;m.repeat.set(shared?1:L/1.2,shared?1:h/1.2)}
          mat=detail?new THREE.MeshPhongMaterial({map:m,bumpMap:m,bumpScale:.016,specular:0x171510,shininess:22,userData:{fieldwork:true}}):T.mat(0xffffff,{map:m});
          if(shared){mat.userData.fieldwork=true;strips.set(color,mat)}
        }
        const box = T.box(sx, h, sz, 0, cx, h / 2, cz, {mat});
        if(shared){
          const uv=box.geometry.attributes.uv;
          for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*L/1.2,uv.getY(i)*h/1.2);
        }
        box.userData.wall = true;
        const cap=T.box(sx + 0.01, 0.03, sz + 0.01, 0x15171d, cx, h + 0.015, cz, { edges: false });
        if(!fpMode() && shot && h>1.5){
          // A tall partition in front of the detective can obscure their
          // whole body. Fade just that segment, keeping its picking mesh and
          // physical blocking box (including the doorway gaps) unchanged.
          const panel=new THREE.Group();
          panel.add(box,cap);roomG.add(panel);
          const wb=new THREE.Box3(new V(cx-sx/2,0,cz-sz/2),new V(cx+sx/2,h+.03,cz+sz/2)).applyMatrix4(roomG.matrixWorld);
          bldgs.push({group:panel,wbox:wb,top:h,faded:false,fade:1,visible:true,p:{}});
        }else {roomG.add(box,cap);if(shared)fixed.push(box,cap)}
        wallBoxes.push(new THREE.Box3(new V(cx - sx / 2, 0, cz - sz / 2), new V(cx + sx / 2, h, cz + sz / 2)));
      });
      // 문 위 벽과 문틀 윗변. 지나다니는 자리라 충돌·시선 판정에는 넣지 않는다.
      gaps.forEach(([a, b, head]) => {
        if (!head || h - head < 0.06) return;
        const L = b - a, c = (a + b) / 2, up = h - head;
        // 옆 벽과 같은 마감을 입혀야 문 위만 떠 보이지 않는다.
        const m = G.Artisan?.partition(rm, tex, L, up) || tex.clone();
        const over = T.box(horiz ? L : t, up, horiz ? t : L, 0, horiz ? c : x1, head + up / 2, horiz ? z1 : c, {
          mat: new THREE.MeshPhongMaterial({ map: m, bumpMap: m, bumpScale: 0.016, specular: 0x171510, shininess: 22, userData: { fieldwork: true } }), edges: false });
        const rail = T.box(horiz ? L : t + 0.05, 0.09, horiz ? t + 0.05 : L, 0x3b2a1e, horiz ? c : x1, head + 0.045, horiz ? z1 : c, { edges: false });
        over.userData.wall = rail.userData.wall = true;
        roomG.add(over, rail);
      });
    });
    if(fixed.length)finishes?.batch?.(roomG,fixed);
  }

  // The charcoal burner's hut is a walk-in building, not a solid block.
  // Keep the authored doorway open and retain the original collision walls.
  function cottageStone(L,h){
    const cv=document.createElement('canvas'),ctx=cv.getContext('2d');
    const w=cv.width=Math.max(64,Math.round(L*218)),v=cv.height=Math.round(h*218);
    let seed=7530;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    ctx.fillStyle='#413a31';ctx.fillRect(0,0,w,v);
    for(let y=0;y<v;){
      const dy=23+Math.floor(rand()*22);
      for(let x=-rand()*40;x<w;){
        const dx=29+rand()*53,c=95+rand()*49;
        const fill=ctx.createLinearGradient(0,y,0,y+dy);
        fill.addColorStop(0,'rgb('+(c+32)+','+(c+20)+','+(c+7)+')');
        fill.addColorStop(.14,'rgb('+c+','+(c-10)+','+(c-24)+')');
        fill.addColorStop(1,'rgb('+(c-22)+','+(c-31)+','+(c-41)+')');
        ctx.fillStyle=fill;ctx.beginPath();
        ctx.moveTo(x+6,y+1);ctx.lineTo(x+dx-6,y+rand()*3);
        ctx.lineTo(x+dx-1,y+6);ctx.lineTo(x+dx-2,y+dy-6);
        ctx.lineTo(x+dx-5,y+dy-1);ctx.lineTo(x+4,y+dy-2);
        ctx.lineTo(x+1,y+dy-7);ctx.lineTo(x+2,y+rand()*6+2);
        ctx.closePath();ctx.fill();x+=dx;
      }
      y+=dy;
    }
    const pixels=ctx.getImageData(0,0,w,v);
    for(let i=0;i<pixels.data.length;i+=4){
      const height=i/(4*w*v),n=rand()*26-13-38*(height**5+(1-height)**7);
      for(let c=0;c<3;c++)pixels.data[i+c]+=n;
    }
    ctx.putImageData(pixels,0,0);
    return new THREE.CanvasTexture(cv);
  }
  function buildCottage(){
    const group=new THREE.Group(),T=G.Toon;
    const beam=(w,h,d,x,y,z,c,angle=0)=>{
      const o=T.box(w,h,d,c,x,y,z,{ink:false});o.rotation.x=angle;
      o.castShadow=o.receiveShadow=true;group.add(o);
    };
    for(const side of [-1,1]){
      beam(5.23,.12,2.44,2.55,2.34,2.10+side*1.125,0x443431,side*.35);
      for(let i=0;i<13;i++){
        const z=.115+i*.183;
        beam(5.28,.046,.213,2.55,2.835-z*.366,2.10+side*z,[0x50413a,0x544339,0x493832][i%3],side*.29);
      }
      beam(.135,1.95,.362,3.4+side*.465,.97,3.90,0x4e3626);
      beam(.105,1.935,.102,2.55+side*2.39,.968,4.06,0x493426);
      for(let i=0;i<9;i++)beam(.125,.121,4.72-i*.515,2.55+side*2.31,1.954+i*.10,2.10,0x463526);
    }
    beam(1.28,.175,.436,3.4,1.90,3.9,0x39291d);
    beam(5.23,.122,.139,2.55,1.922,4.31,0x422f24);
    beam(5.33,.105,.18,2.55,2.86,2.1,0x392825);
    beam(.37,1.43,.42,1.52,2.43,.53,0x635342);
    beam(.45,.12,.49,1.52,3.13,.53,0x43382e);
    for(let x=.24;x<5.1;x+=.51)beam(.09,.135,.48,x,1.89,4.18,0x503629,.30);
    roomG.add(group);finishes?.batch?.(group);
  }

  // 바깥 공간의 건물(겉모습만): { rect: [x1, z1, x2, z2], h: 처마 높이, roof: 'gable'|'hip'|'flat'|'shed', roofH, axis: 'x'|'z',
  //   wall: '#hex', roofColor: '#hex', plinth: '#hex', overhang, chimneys: [[x, z], …] }
  // 벽과 지붕이 막혀 있어 안이 보이지 않고, 몸도 지나가지 못한다. 문·창은 벽 선에 벽 소품으로 붙인다(바깥을 보게 회전).
  function buildBuildings(rm) {
    const T = G.Toon;
    (rm.buildings || []).forEach((b) => {
      const [x1, z1, x2, z2] = b.rect, w = x2 - x1, d = z2 - z1, h = b.h || 3, cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
      const ov = b.overhang !== undefined ? b.overhang : 0.35, rH = b.roofH !== undefined ? b.roofH : Math.min(w, d) * 0.45;
      const grp = new THREE.Group();
      const wt = G.Patina.wall(b.wall || '#d9d2c2',Math.max(w,d),h,rm.title+cx,true);
      grp.add(T.box(w, h, d, 0, cx, h / 2, cz, { mat: new THREE.MeshLambertMaterial({map:wt,color:0xd6d2c6}) }));
      grp.add(T.box(w + 0.08, 0.45, d + 0.08, b.plinth || '#8c8476', cx, 0.225, cz, { edges: false }));
      grp.add(T.box(w + 0.14, 0.12, d + 0.14, b.trim || '#bdb3a0', cx, h - 0.06, cz, { edges: false }));
      const rc = b.roofColor || '#5b4d47';
      const rt = G.Patina.roof(rc);
      const roofMat = new THREE.MeshPhongMaterial({map:rt,color:0xa1a5aa,specular:0x161a24,shininess:18});
      const kind = b.roof || 'gable';
      if (kind === 'flat') {
        grp.add(T.box(w + ov * 2, 0.2, d + ov * 2, rc, cx, h + 0.1, cz));
      } else if (kind === 'hip') {
        // 네 처마는 벽에서 같은 거리만큼 내밀고 마룻대는 긴 축과 평행하게 놓는다.
        const a=w/2+ov, c=d/2+ov, dx=Math.max(0,a-c), dz=Math.max(0,c-a);
        const corners=[[-a,0,c],[a,0,c],[a,0,-c],[-a,0,-c]];
        const ridge=corners.map(([x,,z])=>[Math.sign(x)*dx,rH,Math.sign(z)*dz]);
        const xyz=[],uv=[];
        for(let i=0;i<4;i++){
          const j=(i+1)%4, axis=i%2?2:0, sign=i===1||i===2?-1:1;
          const vertex=p=>{xyz.push(...p);uv.push(.5+sign*p[axis]/8,p[1]/rH)};
          vertex(corners[i]);vertex(corners[j]);vertex(ridge[j]);
          if(ridge[j][axis]!==ridge[i][axis]){vertex(corners[i]);vertex(ridge[j]);vertex(ridge[i])}
        }
        const geo=new THREE.BufferGeometry();
        geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
        geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
        geo.computeVertexNormals();
        const m=new THREE.Mesh(geo,roofMat); m.position.set(cx,h,cz);
        m.castShadow=true; T.ink(m,.025,true); grp.add(m);
        grp.add(T.box(2*a,.1,2*c,0x343438,cx,h-.05,cz,{edges:false}));
        if(dx+dz>.01)grp.add(T.box(2*dx+.12,.105,2*dz+.12,0x49464a,cx,h+rH,cz,{edges:false}));
      } else {
        // 박공(gable) 또는 외쪽(shed): 단면 삼각형을 길이 방향으로 민다
        const along = b.axis || (w >= d ? 'x' : 'z');
        const span = (along === 'x' ? d : w) + ov * 2, len = (along === 'x' ? w : d) + ov * 2;
        const sh = new THREE.Shape();
        if (kind === 'shed') { sh.moveTo(-span / 2, 0); sh.lineTo(span / 2, 0); sh.lineTo(-span / 2, rH); }
        else { sh.moveTo(-span / 2, 0); sh.lineTo(span / 2, 0); sh.lineTo(0, rH); }
        sh.closePath();
        const geo = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false });
        geo.translate(0, 0, -len / 2);
        const {uv,position}=geo.attributes;
        for(let i=0;i<uv.count;i++)uv.setXY(i,position.getZ(i)/Math.max(1,len),position.getY(i)/Math.max(.1,rH));
        const m = new THREE.Mesh(geo, roofMat);
        m.castShadow = true; T.ink(m, 0.03, true);
        const hold = new THREE.Group(); hold.add(m);
        hold.position.set(cx, h, cz);
        if (along === 'x') hold.rotation.y = Math.PI / 2;
        grp.add(hold);
        // 박공 벽(지붕 밑 삼각형 벽)
        if (kind === 'gable') {
          const gs = new THREE.Shape(); const sp2 = (along === 'x' ? d : w);
          gs.moveTo(-sp2 / 2, 0); gs.lineTo(sp2 / 2, 0); gs.lineTo(0, rH * (sp2 / span)); gs.closePath();
          const gg = new THREE.ExtrudeGeometry(gs, { depth: (along === 'x' ? w : d) - 0.02, bevelEnabled: false });
          gg.translate(0, 0, -((along === 'x' ? w : d) - 0.02) / 2);
          const gm = new THREE.Mesh(gg, T.mat(b.wall || '#d9d2c2'));
          const gh = new THREE.Group(); gh.add(gm); gh.position.set(cx, h, cz); if (along === 'x') gh.rotation.y = Math.PI / 2;
          grp.add(gh);
        }
      }
      G.Patina.architecture(grp,b,T);
      if (G.Artisan?.garden(rm)) G.Artisan.pavilion(grp,b,roofMat,wt);
      (b.chimneys || []).forEach(([x, z]) => grp.add(T.box(0.6, rH + 1.0, 0.5, b.chimney || '#7a4a3a', x, h + (rH + 1.0) / 2, z)));
      grp.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.castShadow = true; m.receiveShadow = true; } });
      grp.userData.wall = true;
      grp.traverse((m) => { m.userData.wall = m.userData.wall || m.isMesh; });
      roomG.add(grp);
      wallBoxes.push(new THREE.Box3(new V(x1, 0, z1), new V(x2, h, z2)));
      roomG.updateMatrixWorld(true);
      const wb = new THREE.Box3(new V(x1 - ov, 0, z1 - ov), new V(x2 + ov, h + rH, z2 + ov)).applyMatrix4(roomG.matrixWorld);
      const shell={ group: grp, wbox: wb, lbox: new THREE.Box3(new V(x1 - ov, 0, z1 - ov), new V(x2 + ov, h + rH, z2 + ov)), top: h + rH, faded: false, fade: 1, visible: true, p: {} };
      bldgs.push(shell);
      grp.traverse(m=>{if(m.isMesh)shells.set(m,shell)});
    });
  }

  function buildLights(rm) {
    (rm.lights || []).forEach((L) => {
      const l = new THREE.PointLight(new THREE.Color(L.color || '#ffcf8a'), (L.power || 1) * .82 * (L.if ? 1 : shot?.power ?? 1), L.range || 6, 2);
      l.position.set(L.at[0] - W / 2, L.at[1], L.at[2] - D / 2);
      l.userData.def = L;
      pivot.add(l); lightObjs.push(l);
    });
  }

  // 소품 옵션: 늘 켜 둔 opts + 조건식 state. 장식 소품은 플레이어가 바꾼 열림·불(st.deco)을 얹는다.
  function optsFor(e) {
    const p = e.p;
    const o = Object.assign({}, p.opts || {});
    if(room.theme==='14-main' && room.title==='명수대 무도회 홀' && p.id==='chair' && p.model==='palgeori-uija')o.powder=true;
    if (p.state) Object.entries(p.state).forEach(([k, expr]) => { o[k] = typeof expr === 'function' ? expr(st) : cond(expr); });
    if (!e.interactive && st && st.deco && st.deco[e.id]) Object.assign(o, st.deco[e.id]);
    return o;
  }

  function addEntry(p, i) {
    const def = G.PropLib && G.PropLib.get(modelId(p.model));
    if (!def) { console.warn('소품 없음:', p.model); return; }
    const e = { p, def, id: p.id || `${p.model}#${i}`, group: null, key: '', box: null, solid: false, sparkle: null, visible: true };
    // interactive: 방 데이터에 조사 문구·행동·자물쇠가 있는 단서 소품. 나머지(장식)도 누를 수 있고, 반응 멘트를 보여 준다.
    e.interactive = !p.deco && !!(p.name || p.look || p.looks || p.actions || p.take || p.lock || p.use);
    p._id = e.id; p._clue = e.interactive;
    entries.push(e);
    buildEntry(e);
    if (e.interactive) {
      e.sparkle = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkleTex(), depthTest: false, transparent: true }));
      e.sparkle.renderOrder = 5;
      roomG.add(e.sparkle);
    }
  }

  function buildEntry(e) {
    const opts = optsFor(e);
    const key = JSON.stringify(opts);
    if (e.group && key === e.key) return false;
    if (e.group) { roomG.remove(e.group); disposeTree(e.group); }
    const restingPaper=obs.active&&room.theme==='14-main'&&G.Play.cur?.n===17&&e.p.model==='sinmun-gumeong';
    const g = e.def.build(e.p.model === 'common:person' ? Object.assign({ _who: { theme: room.theme, id: e.p.id, name: e.p.name } }, opts) : restingPaper?{...opts,held:false}:opts);
    G.Artisan?.foliage(g, e.p, opts);
    finishes?.apply(g,e.p,opts);
    const off = digOf(e, true).off || [0, 0];   // 플레이어가 밀어 둔 만큼
    g.position.set(e.p.at[0] + off[0], e.p.y || 0, e.p.at[1] + off[1]);
    g.rotation.y = ((e.p.rot || 0) * Math.PI) / 180;
    if (e.p.rx) g.rotation.x = (e.p.rx * Math.PI) / 180;   // 천장에 붙는 것(총알 구멍 등)
    if (e.p.scale) g.scale.setScalar(e.p.scale);
    if (e.p.sx) g.scale.x = e.p.sx;
    // Expose the timber strip between the two runs of clue panels rather
    // than silently repurposing a tap on a trace to mean movement.
    if(obs.active&&room.theme==='04-injuu'&&e.p.model==='tenjo-ura-ita'){
      g.scale[e.p.rot===90?'z':'x']=.87;
      g.position.x+=e.p.at[0]<W/2?-.118:.118;
    }
    // Align the rendered prop and its collision and picking bounds together.
    // Scene coordinates only. Inventory miniatures and puzzle data stay intact.
    if(obs.active&&room.theme==='16-d-zaka'&&G.Play.cur?.n===9&&e.p.deco&&e.p.model==='hon-yama')
      g.position.set(1.68,0,.968);
    // Adjacent carriage bays have a 1.7 m pitch. Keep the two upholstered
    // backrests in their own bays so a tap cannot reach the seat behind.
    if(obs.active&&room.theme==='14-main'&&G.Play.cur?.n===17&&e.p.model==='ideung-jwaseok')g.scale.z=.954;
    if(obs.active)switch(parseInt(room.theme,10)+'.'+G.Play.cur?.n+'.'+e.id){
      case '0.1.letter':g.position.set(2.55,.875,1.75);break; // on top of the ledger
      case '1.1.astra3':if(e.p.model==='common:astra-pot')g.position.x-=1.01;break;
      case '1.4.mat':g.scale.set(.84,1,.84);break;
      case '1.4.hand':case '1.4.bwall':g.position.x-=.012;break; // wallpaper face
      case '1.4.soot':g.position.y=.012;break;  // above the woven rug
      case '1.9.r2':case '1.9.r0':g.position.y=.031;break;
      case '1.9.m6':g.position.y=.034;break;
      case '1.9.pr2':case '1.9.pr6':g.position.y=.029;break;
      case '1.9.r6':g.position.y=.021;break;
      case '4.1.kake':case '4.13.map':case '16.4.uchiwa':g.position.y=.051;break;
      case '4.9.gloves':g.position.y=.511;break; // chair cushion
      case '4.12.kushi':case '4.12.map':g.position.y=.013;break;
      case '4.12.henso':g.position.set(1.38,.014,2.52);break; // clear the stair
      case '2.1.pdoor':case '4.6.door':{
        // Opaque scenic backdrops close an otherwise open, connected passage
        // when viewed at eye level. Keep the real door, jamb and curtain.
        const passage=e.id==='pdoor';
        if(passage?!opts.closed:opts.open)for(const m of g.children){
          if(!m.isMesh)continue;
          const s=m.geometry.parameters;
          if(passage?s?.width===1.07&&s.height===2.7&&s.depth===.004:
              s?.width===.8&&s.height===1.74&&m.position.z===.003)m.visible=false;
        }
        break;
      }
      case '4.10.outside':g.position.set(5.265,.565,3.1);g.scale.setScalar(.037);break;
      case '4.7.benjo':{
        // The full-size floor and dark rectangle are proxies for rooms
        // without the separate aperture model. Keep the hinge independently
        // renderable for the brief authorised close-up of the floor.
        const leaf=g.children.find(m=>m.isGroup&&Math.abs(m.position.x+.43)<.001&&Math.abs(m.position.z-.6)<.001);
        if(leaf&&room.props.some(p=>p.id==='hole'&&p.model==='benjo-ana')){
          e.detailLeaf=leaf;
          for(const m of g.children){
            if(!m.isMesh||m.position.y>.021||m.position.y<.009)continue;
            const w=m.geometry?.parameters?.width;
            if(w===.9||w===.26||w===.2)m.visible=false;
          }
        }
        break;
      }
      case '4.7.hole':
        // The pier's continuous deck masks the water 30cm down. Bring its
        // surface and debris just above the deck, still below the raised rim.
        for(const m of g.children)if(m.position.y>=.006&&m.position.y<.018)m.position.y+=.302;
        break;
      case '5.4.rug':g.scale.set(.86,1,.87);break;
      case '5.5.board':g.position.y=0;break;   // built-in mount height
      // 휘발유 통을 관통하지 않도록 작업대의 비어 있는 끝에 놓는다.
      case '5.10.book':g.position.set(6.1,.861,1.71);break;
      // 벽지 두께까지 포함한 마감면에 벽난로 뒷판과 전단을 맞춘다.
      case '6.5.grate':g.position.x-=.013;break;
      case '6.11.reward':g.position.x+=.017;break;
      case '6.9.heap':g.position.z+=.25;break;
      // Only visible after lifting the papers. Rest the timetable at the
      // lip of the sofa, clear of its opaque cushion and the loose papers.
      case '6.9.brad':g.position.set(1.05,.008,.92);break;
      case '7.1.sketch':g.position.set(3.485,.701,1.217);g.rotation.y=0;break;
      case '7.1.key':g.position.set(3.61,.701,1.285);break;
      case '7.2.foil':g.position.set(2.863,.056,4.8);break; // beside the futon
      case '7.6.scene':g.position.y=.481;break; // on the seat cushion
      case '7.2.front':case '7.3.shopfront':g.rotation.y=Math.PI;g.position.z-=.025;break;
      case '7.3.crawl': // reveal the joists through the opened .91 m hatch
        g.scale.setScalar(.46);g.position.set(4.75,-.17,3.185);break;
      // 찻잔과 작은 접시 사이의 빈 지면에 두고 탁자와의 겹침을 뺀다.
      case '7.4.threat':g.position.set(3.495,.754,2.32);g.rotation.y=0;break;
      case '7.12.cutend':g.position.set(6.61,.035,4.05);break;
      case '7.12.refP':g.position.set(12.08,.606,7);break;
      case '8.2.astra0':g.position.y=.58;break;
      // 정오에 문설주 뒤에 어깨만 보이던 투기꾼을 같은 복도 안쪽의
      // 빈 폭으로 반걸음 옮긴다. 실제 발 위치와 충돌 범위도 함께 잰다.
      case '8.7.soba':
        if(e.p.model==='common:person'&&e.p.at[0]===4.2&&e.p.at[1]===1.8){
          g.position.x+=.15;g.position.z-=.19;g.rotation.y=-2.5;
        }
        break;
      case '8.5.tatami':g.scale.z=.91;g.position.z-=.117;break; // expose the entry sill
      case '8.8.shiki':g.position.set(1.82,.072,2.33);break; // cushion
      case '11.3.kutsu':g.position.z=1.68;break; // in front of the veranda
      case '16.8.nukarumi':g.position.z=4.964;g.scale.z=.65;break; // between drain and gate
      case '9.9.wills':g.position.y=.675;break;
      case '10.3.astra0':g.position.set(3.17,0,2.62);break;
      // Keep the sample on the gallery, just inside the bent railing and
      // reachable from the free stretch beside the lighthouse keeper.
      case '10.7.knotspot':g.position.set(3.342,0,4.636);g.rotation.y=.32;break;
      case '10.3.glass':g.scale.set(.62,1,.63);g.position.z+=.19;g.position.y=.034;break;
      // Keep the hand axe in the same dark corner, visible from the aisle
      // beside Azumaya. Its appearance still depends on placing the candle.
      case '10.3.axeprop':g.position.x-=.225;g.position.z+=.39;g.position.y=.031;break;
      case '10.8.sewing':g.position.y=.056;break;
      case '12.12.specs':g.position.set(2.56,.786,2.93);g.scale.setScalar(1.38);break;
      case '13.1.rose':g.position.y=0;break;
      case '13.4.wall':g.position.x=4.534;break;
      case '13.6.sylph':g.rotation.x=Math.PI/2;g.position.z=.126;break;
      case '13.8.arrow':g.position.z=5.69;break;
      case '14.11.safe':g.position.set(3.15,.696,1.76);break;
      case '14.13.stairs':g.position.set(1.04,-2.345,2.86);g.rotation.y=-Math.PI/2;break;
      case '14.13.pildamp':g.position.y=.041;break;
      case '14.14.cliffx':g.position.y=-5.91;break;
      case '14.17.seized':g.position.set(.72,.423,1.49);break;
      case '14.17.paper':g.position.set(2.11,.421,1.449);break;
      case '18.5.tray':g.position.y=.056;break;
      case '19.5.emaki':g.position.y=.765;break; // baize, 4 mm above timber
      case '19.5.genko':case '19.9.genko':g.position.y=1.165;break;
      case '15.1.can':g.position.set(10.53,1.93,3.22);break;
      case '15.3.postend':g.position.set(13.68,.365,7.98);break;
      case '15.5.crumbp':g.position.y=.011;break;
      case '15.5.prints':g.position.y=.0165;break;
      // 하숙방의 벽 책더미는 아래쪽이 90cm 깊다. 벼루와 고발 메모가
      // 책 속에 묻히지 않도록 각각 받침을 안쪽에 두고 실제 높이에 얹는다.
      case '16.9.yama':{
        g.position.set(1.055,0,1.128);
        const cover=g.children.filter(m=>m.isMesh&&!m.userData.hull&&m.geometry.parameters?.height>.018)
          .sort((a,b)=>b.position.y-a.position.y)[0];
        if(cover){
          const {width,depth}=cover.geometry.parameters;
          if(width>0&&depth>0){
            cover.scale.set(.464/width,1,.344/depth);
            cover.position.x=cover.position.z=0;cover.rotation.y=-g.rotation.y;
          }
        }
        break;
      }
      case '16.9.suzuri':
      case '16.9.hanshi0':case '16.9.hanshi1':case '16.9.hanshi2':
      case '16.9.verdict':{
        const note=e.id==='verdict',ink=e.id==='suzuri';
        const stack=entries.find(a=>a.p.model==='hon-yama'&&!!a.p.deco===note);
        if(stack?.top)g.position.set(note?stack.group.position.x:(ink ? .928 : 1.165),
          stack.top+.001,note?stack.group.position.z:1.128);
        break;
      }
      case '16.9.bojima':g.position.x=1.705;break;
      // 다다미의 골과 검은 테두리보다 위에 신문 지면과 쪽지를 놓는다.
      case '17.4.paper':case '17.4.yohaku':
      case '17.9.yohaku':case '17.9.bouten':g.position.y=.0535;break;
      case '17.9.satsu':g.position.z=1.25;g.position.y=.052;break;
      case '18.3.dust':g.position.x+=.39;break;
      case '19.1.tray':g.position.y=.0285;break; // above the terrazzo finish
      case '19.3.tokei':g.position.set(.35,.219,2.18);break;
    }
    if(room.theme==='14-main'&&G.Play.cur?.n===1){
      // The original card was encased by the marble shelf (1.15–1.21 m).
      if(e.id==='cardp'&&e.p.model==='chodaejang'){
        const tilt=1.12;
        g.rotation.set(tilt,Math.PI/2,0,'YXZ');
        g.position.set(.042+.07*Math.cos(tilt)+off[0],1.211+.07*Math.sin(tilt),g.position.z);
      }
      if(e.p.model==='palgeori-uija'&&e.p.deco&&e.p.at[0]===1.7&&e.p.at[1]===11.2)
        g.rotation.y=Math.PI;
      if(e.id==='prog'&&e.p.model==='akbo-2'){
        g.rotation.y=Math.PI;g.scale.setScalar(.76);g.position.set(1.7+off[0],.432,11.14+off[1]);
      }
    }
    g.userData.spaceEntry = e;
    g.traverse((m) => { if (m.isMesh && !m.userData.hull) { m.castShadow = !e.p.finish && !m.userData.imprint && !(fpMode()&&m.userData.wallLining); m.receiveShadow = true; } });
    roomG.add(g);
    e.group = g; e.key = key; e.opts = opts;
    measure(e);
    if(e.p.model!=='common:person'&&!e.p.finish&&!e.detailLeaf)finishes?.batch?.(g);
    return true;
  }

  // 방 좌표계에서 잰 소품의 실제 모양(외곽선 껍질 제외)
  function measure(e) {
    roomG.updateMatrixWorld(true);
    const inv = roomG.matrixWorld.clone().invert();
    const bb = new THREE.Box3(), local = new THREE.Matrix4();
    // The two quarter-turn stairs have walkable floor inside the curve.
    // Keep the full visual box for picking, but collide with the actual
    // floor-supported treads and newel post, including the mirrored flight.
    const steps=room.theme==='13-kokushikan'&&e.p.model==='horseshoe-stair-leg'?[]:null;
    e.group.traverse((m) => {
      if (!m.isMesh || m.userData.hull || m.userData.noMeasure) return;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      // Compute the box once in room axes. Reboxing the world AABB after rotation inflates the collision hull.
      const part=m.geometry.boundingBox.clone().applyMatrix4(local.multiplyMatrices(inv,m.matrixWorld));
      bb.union(part);
      if(steps&&part.min.y<.02&&part.max.y>.08)steps.push({box:part,visible:true});
    });
    if(steps)e.walkParts=steps.length?steps:null;
    e.box = bb;
    e.wbox = bb.clone().applyMatrix4(roomG.matrixWorld);   // 가림 판정용(월드 좌표)
    releaseFade(e.group);
    e.faded = false; e.fade = 1;
    const h = bb.max.y - bb.min.y;
    const deep = e.def.kind === 'wall' ? (e.def.size[2] || 0) > 0.3 : true;
    e.solid = !e.p.finish && e.p.solid !== false && e.def.kind !== 'hand' && !(e.p.y > 0.05) && h > 0.3 && deep;
    if(e.p.model==='monooki-itado'&&room.theme==='04-injuu'&&G.Play.cur?.n===6)e.solid=!e.opts.open;
    // 나뭇잎의 그림자는 통과할 수 있지만 밑동은 통과할 수 없다.
    // 나무 전체의 상자 대신 실제 밑동을 이동·길찾기·조사 거리의 공통 기준으로 쓴다.
    const model = e.p.model.split(':').pop();
    const trunk = e.group.userData.trunk ||
      (model === 'pine-tree' ? { x:0, z:0, radius:0.26 * (e.opts.h || 11) / 11 } :
       model === 'garden-pine' ? { x:0.15, z:0.04, radius:0.42 } : null);
    e.foot = null;
    if (trunk && !e.p.finish && !(e.p.y > 0.05)) {
      const c = new V(trunk.x, 0, trunk.z).applyMatrix4(e.group.matrix);
      const r = trunk.radius * Math.max(Math.abs(e.group.scale.x), Math.abs(e.group.scale.z));
      e.foot = new THREE.Box3(new V(c.x-r,0,c.z-r), new V(c.x+r,bb.max.y,c.z+r));
      e.solid = true;
    } else if (e.p.model === 'common:person' && !e.p.finish && !(e.p.y > .05)) {
      // 옷자락 전체를 비워 놓은 군중도 발 두 짝이 있는 좁은 범위만은 피해 간다.
      // 위층과 옥상 사람은 도로의 동선을 가로막지 않는다.
      const {x,z} = e.group.position, r = (e.solid ? .19 : .09) * Math.abs(e.group.scale.x);
      e.foot = new THREE.Box3(new V(x-r,0,z-r),new V(x+r,bb.max.y,z+r));
      e.solid = true;
    } else if (e.solid && model === 'akaritori-cord') {
      // 부엌 천장의 채광창 아래는 통로다. 바닥까지 이어진 기둥과 벽체만 막는다.
      e.foot = new THREE.Box3(new V(-.3,0,0),new V(.303,2.42,.105)).applyMatrix4(e.group.matrix);
    }
    e.center = bb.getCenter(new V());
    e.top = bb.max.y;
  }

  // 빛의 분위기: 방 기본값, 또는 시각별(moodBy: { '1805': 'dusk', ... })
  function applyMood() {
    const name = (room.moodBy && room.moodBy[st.phase]) || room.mood || 'night';
    const m = MOOD[name] || MOOD.night;
    moodName = MOOD[name] ? name : 'night';   // 1인칭 손 그림의 밝기
    hemi.color.setHex(m.hemi[0]); hemi.groundColor.setHex(m.hemi[1]); hemi.intensity = m.hemi[2];
    amb.color.setHex(m.amb[0]); amb.intensity = m.amb[1];
    keyLight.color.setHex(m.key[0]); keyLight.intensity = m.key[1];
    if (name === "day") {
      hemi.color.setHex(0xb4c6dd); hemi.intensity = room.outdoor ? .67 : .55;
      keyLight.color.setHex(0xffe5bf); keyLight.intensity = room.outdoor ? .77 : .66;
      amb.intensity = .23;
      if (G.Artisan?.garden(room)) {
        hemi.color.setHex(0xb1d2ea); hemi.groundColor.setHex(0x51443a);
        hemi.intensity=.78; keyLight.color.setHex(0xffdda9); keyLight.intensity=.88;
      }
    }
    if (heroLight) heroLight.intensity = m.hero || 0;
    G.Artisan?.illuminate?.(shot,hemi,amb,keyLight,heroLight);
    if (sky && sky.visible) {   // 하늘과 방 밖 땅을 시각에 맞춘다
      const k = MOOD[name] ? name : 'night';
      sky.material.map = skyTex(k); sky.material.needsUpdate = true; scene.background.set(SKY[k][0]);
      if (outer && !outer.material.map && !(room.around && room.around.color)) outer.material.color.set(SKY[k][2]).multiplyScalar(0.8);
    }
  }

  // ---------- 바깥 1인칭의 하늘: 시각(분위기)에 맞춘 위→지평선→땅 그라데이션 공 ----------
  const SKY = { day: ['#6f95bd', '#d3dce2', '#5f6650'], dusk: ['#3b3760', '#e8a27a', '#3d302c'], night: ['#04060c', '#1d2944', '#0a0c0f'], lamp: ['#06070b', '#1b1b28', '#0a0a0c'] };
  function skyTex(name) {
    const c = SKY[name] || SKY.night;
    return G.Toon.canvasTex('sky-' + name, 4, 256, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, c[0]); g.addColorStop(0.47, c[1]); g.addColorStop(0.53, c[2]); g.addColorStop(1, c[2]);
      x.fillStyle = g; x.fillRect(0, 0, w, h);
    });
  }
  function buildSky() {
    if (sky) return;
    sky = new THREE.Mesh(new THREE.SphereGeometry(140, 24, 16), new THREE.MeshBasicMaterial({ map: skyTex('day'), side: THREE.BackSide, depthWrite: false, fog: false }));
    sky.renderOrder = -1; sky.visible = false;
    scene.add(sky);
  }

  // ---------- 장식 등불: 플레이어가 켜면(st.deco[id].lit) 그 자리에 점광원. 방 데이터의 lights 와는 따로. ----------
  // 빛 개수가 바뀌면 셰이더를 다시 만들어 끊기므로, 방에 들어올 때 미리 만들어 두고 밝기만 바꾼다(방마다 4개까지).
  function makeLamps() {
    lamps = [];
    entries.forEach((e) => {
      if (lamps.length >= 4 || e.interactive || !('lit' in toggles(e.p))) return;
      e.lamp = new THREE.PointLight(0xffc98a, 0, 6, 1.5);
      roomG.add(e.lamp); lamps.push(e);
    });
  }
  function placeLamp(e) {
    const on = e.visible && !!(st.deco && st.deco[e.id] && st.deco[e.id].lit);
    e.lamp.intensity = on ? 2.0 : 0;
    let x = e.center.x, z = e.center.z;
    if (e.def.kind === 'wall') { const n = new V(0, 0, 1).applyAxisAngle(UP, ((e.p.rot || 0) * Math.PI) / 180); x += n.x * 0.2; z += n.z * 0.2; }
    // 불빛 자리: 매단 등은 아래쪽 등갓, 벽등은 조금 앞, 탁자·바닥 등은 꼭대기 바로 밑
    const y = e.def.kind === 'wall' ? e.center.y + 0.1 : e.box.min.y > 1.0 ? e.box.min.y + 0.15 : e.top - 0.12;
    e.lamp.position.set(x, Math.max(0.3, y), z);
  }

  // ---------- 타는 불: 소품 속 불(G.PropLib.fire 가 userData.fireFx 를 단 것)에 깜박이는 불빛과 장작 타는 소리 ----------
  // 불빛: 그 소품의 장식 등불(makeLamps)이 있으면 그것을, 방 데이터 lights 중 불 앞 1.6 m 안의 낮은 빛이 있으면 그것을 깜박이고,
  // 둘 다 없으면 점광원을 하나 둔다(그림자 없음). 불이 꺼지면(다시 만든 소품에 불이 없으면) 불빛을 끄고 소리를 뺀다.
  function fireOf(e) {
    if (e.fxFor !== e.group) { e.fxFor = e.group; e.fx = null; if (e.group) e.group.traverse((m) => { if (!e.fx && m.userData.fireFx) e.fx = m; }); }
    return e.visible ? e.fx : null;
  }
  function syncFires() {
    roomG.updateMatrixWorld(true);
    entries.forEach((e) => {
      const fx = fireOf(e);
      let F = fires.find((x) => x.e === e);
      if (!fx) { if (F) F.on = false; return; }
      const p = roomG.worldToLocal(fx.getWorldPosition(new V()));
      p.addScaledVector(new V(0, 0, 1).applyAxisAngle(UP, ((e.p.rot || 0) * Math.PI) / 180), 0.35); p.y += 0.15;
      if (!F) {
        const pw = fx.userData.fireFx.power || 1;
        const near = lightObjs.find((l) => { const d = l.userData.def; return d.at[1] < 1.4 && Math.hypot(d.at[0] - p.x, d.at[2] - p.z) < 1.6; });
        F = { e, ph: Math.random() * 10, n: 0.5 };
        if (e.lamp) { F.light = e.lamp; F.base = 1.5 * pw; e.lamp.color.setHex(0xffa060); }
        else if (near) { F.light = near; F.base = near.intensity; F.shared = true; }
        else { F.light = new THREE.PointLight(0xffa060, 0, 4.5, 2); roomG.add(F.light); F.base = 1.4 * pw; }
        fires.push(F);
      }
      F.on = true;
      if (!F.shared) F.light.position.copy(p);
    });
    // 환경음: 이 방에 새 불(fx)이 있으면 방 데이터의 'fire' 대신 실제로 타는지에 따라 장작 소리를 맨 앞에 얹는다(최대 3개라 앞에 둔다)
    if (G.Sound && G.Sound.ambience) {
      const base = G.RoomTone?.forRoom(room,room.ambience) || room.ambience || [];
      G.Sound.ambience(fires.length ? (fires.some((F) => F.on) ? ['fire'] : []).concat(base.filter((k) => k !== 'fire')) : base);
    }
  }
  function tickFires(time) {
    const t = time / 1000;
    for (const F of fires) {
      if (!F.on) { F.light.intensity = F.shared ? F.base : 0; continue; }
      F.n += (Math.random() - F.n) * 0.25;   // 잔 떨림
      F.light.intensity = F.base * (0.82 + 0.09 * Math.sin(t * 7.3 + F.ph) + 0.06 * Math.sin(t * 12.9 + F.ph * 1.7) + 0.12 * (F.n - 0.5));
    }
  }

  // 깃발·시각이 바뀌면 상태가 달라진 소품만 다시 만든다.
  function refresh(initial=false) {
    if (!room) return;
    obs.stops=null;
    const fp=fpMode(),px=fp?FP.stand.x:st.px,pz=fp?FP.stand.z:st.py;
    // Keep previous boxes by reference. measure() replaces, never mutates them.
    const before=!initial && Number.isFinite(px+pz) && !blocked(px,pz)
      ? solids.map(e=>({box:e.box,foot:e.foot})) : null;
    applyMood();
    // The locked door fills the partition gap. Objects inside the cross room
    // cannot be inspected from the corridor or by switching to a longer reach.
    const sealed = room.theme==='02-leavenworth' && entries.some(e =>
      e.p.model==='pine-door' && e.p.state?.locked && cond(e.p.state.locked));
    solids = [];
    entries.forEach((e) => {
      const p = e.p;
      e.behindDoor = (sealed && p.at[0] < 3.1 && p.at[1] < 2.2) ||
        (room.theme==='04-injuu'&&G.Play.cur?.n===6&&(e.id==='wall'||e.id==='shizuko')&&!cond('door.open')) ||
        (room.theme==='04-injuu'&&G.Play.cur?.n===7&&e.id==='hole'&&!cond('bj.open|@0800')) ||
        (room.theme==='08-yaneura'&&G.Play.cur?.n===4&&e.id==='kouA'&&!cond('oshi.open'));
      e.visible = (!p.if || cond(p.if)) && !(p.take && st.flags['got_' + p.take]);
      if (e.visible) buildEntry(e);
      e.group.visible = e.visible;
      if (e.visible && e.solid) {
        if(e.walkParts)solids.push(...e.walkParts);
        else solids.push(e);
      }
    });
    // A Yellow Room witness may share a door or desk's investigation ID
    // but stands beside it. Reserve their actual position, including while
    // loading their outfit. Do not turn the gap to their prop into a wall.
    if(obs.active&&room.theme==='01-yellow-room'){
      for(const e of entries)e.witnessBox=null;
      roomG.traverse(holder=>{
        const w=holder.userData.witness;
        if(!w?.box||w.still||!entries.includes(w.entry)||!w.current?.())return;
        const p=roomG.worldToLocal(holder.localToWorld(new V()));
        const half=new V(.14,0,.12);
        const b=w.entry.witnessBox=new THREE.Box3(p.clone().sub(half),p.clone().add(half));
        b.max.y+=2*w.box.position.y;
        solids.push({box:b,foot:b});
      });
    }
    if(before && blocked(px,pz)){
      // An opening door or new prop can envelop the player. Retreat only over previously free ground.
      const q=freeNear(px,pz,(x,z)=>Math.hypot(x-px,z-pz)<=.85 && clearLine(px,pz,x,z,before));
      if(q) {
        target=FP.target=null;
        if(fp){FP.stand.x=q[0];FP.stand.z=q[1];if(!obs.home){st.fpx=q[0];st.fpz=q[1]}}
        else{lastX=st.px=q[0];lastZ=st.py=q[1]}
      }
    }
    lightObjs.forEach((l) => { const d = l.userData.def; l.visible = !d.if || cond(d.if); });
    if (!voidBoxes.length) G.Patina.contacts(floorMesh,roomG,entries,room);
    lamps.forEach(placeLamp);
    syncFires();
    if (hiE && !hiE.visible) { setHighlight(hiE, false); hiE = null; }
    if (FP.ap && !FP.ap.e.visible) back();
    collectPick();
  }

  // 누를 수 있는 메시 목록(외곽선 껍질·선 제외). 매 프레임 겨냥에 쓰므로 미리 모아 둔다.
  const npcHolder = (m) => { for (let o = m.parent; o; o = o.parent) { if (o.userData.npc) return o; if (o.userData.spaceEntry) return null; } return null; };
  function collectPick() {
    pickList = [];
    roomG.traverse((m) => {
      if (!m.isMesh || m.userData.hull || m.userData.noPick || m === token) return;
      // 등장인물의 뼈대 메시(SkinnedMesh)는 빼고 자리 상자(npcBox)로 고른다: r128 은 뼈대 메시를 꼭짓점마다 뼈 변환해 레이캐스트해
      // 사람 둘 있는 방에서 겨냥 한 번이 ~115ms(헤드리스), 1인칭이 초당 6~7장으로 끊겼다(12-15 사진 보드 교차검증, 10편 3번 방).
      if (m.isSkinnedMesh && npcHolder(m)) return;
      if (m.userData.floor || m.userData.wall || m.userData.outer || entryOf(m)) pickList.push(m);   // outer: 야외 둘레 땅(누른 곳으로 걷기)
    });
  }

  let _spark = null;
  function sparkleTex() {
    if (_spark) return _spark;
    _spark = G.Toon.canvasTex('sparkle', 64, 64, (x, w, h) => {
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 30);
      g.addColorStop(0, 'rgba(255,230,150,1)'); g.addColorStop(0.35, 'rgba(255,200,90,.6)'); g.addColorStop(1, 'rgba(255,200,90,0)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#fff6d8';
      x.beginPath(); x.moveTo(32, 4); x.lineTo(36, 28); x.lineTo(60, 32); x.lineTo(36, 36); x.lineTo(32, 60); x.lineTo(28, 36); x.lineTo(4, 32); x.lineTo(28, 28); x.closePath(); x.fill();
    });
    return _spark;
  }

  // 1인칭 시야각: 가로 화면은 세로 60°, 세로 화면은 가로가 너무 좁아지지 않게 넓힌다
  function fpFov(aspect) {
    const want = (2 * Math.atan(Math.tan((31 * Math.PI) / 180) / Math.max(0.3, aspect)) * 180) / Math.PI;
    return clamp(Math.max(60, want), 60, 96);
  }

  // Cancel an unfinished touch or delayed contact at its source. An already
  // open investigation retains its home pose until the player closes it.
  function interruptField(){
    if(!room||!obs.active)return;
    G.Input.clear();
    cancelGesture?.();
    if(obs.home&&obs.phase!=='reading')stopApproach();
    if(obs.moving)endWalk();
    FP.walkAmp=0;
    FP.mouse=null;aimE=near=null;FP.pickAt=-1e6;
  }
  function resize() {
    if (!renderer) return;
    const r = canvas.parentElement.getBoundingClientRect();
    if(Math.abs(camera.aspect-r.width/Math.max(1,r.height))>.001){
      if(obs.active)interruptField();
      else cancelGesture?.();
    }
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
    camera.aspect = r.width / Math.max(1, r.height);
    camera.fov = fpMode() ? fpFov(camera.aspect) : 34;
    if(obs.active)setFieldZoom(obs.zoom);
    camera.updateProjectionMatrix();
    if (lensRenderer) { const c = lensRenderer.domElement; const s = c.clientWidth || 300; lensRenderer.setSize(s, s, false); }
    if (hands) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      hands.width = Math.max(1, Math.round(r.width * dpr)); hands.height = Math.max(1, Math.round(r.height * dpr));
    }
  }

  // ---------- 이동·충돌(조감) ----------
  function hitsRect(cx, cz, r, b) {
    const nx = clamp(cx, b.min.x, b.max.x), nz = clamp(cz, b.min.z, b.max.z);
    return (cx - nx) ** 2 + (cz - nz) ** 2 < r * r;
  }
  function blocked(x, z) {
    if (x < RADIUS || z < RADIUS || x > W - RADIUS || z > D - RADIUS) return true;
    if(room?.theme==='10-toudaiki'&&G.Play.cur?.n===7){
      const radius=Math.hypot(x-2.7,z-2.7);
      if(radius<1.95||radius>2.41)return true;
    }
    for (const e of solids) if (hitsRect(x, z, e.foot ? RADIUS : RADIUS - 0.04, e.foot || e.box)) return true;
    for (const b of wallBoxes) if (hitsRect(x, z, RADIUS - 0.02, b)) return true;
    if (inVoid(x, z, RADIUS - 0.02)) return true;   // 바닥 구멍: 떨어지지 않게 막는다
    return false;
  }
  // 같은 벽에 붙은 물건은 조사할 수 있지만, 뒷방에 있는 물건을 벽 너머로 집지는 않는다.
  const armRay = new THREE.Ray(), armHit = new V();
  // Distant scenery with a specific observation point. Keep the physical collider intact.
  function reachBox(e) {
    const at=e.p.model==='park-wall' && room.theme==='01-yellow-room' && e.id==='wall' ? 'hedge' : null;
    if(at && !e.p.lock && !e.p.take && !e.p.actions && !e.p.use) {
      const other=entries.find(o=>o.id===at && o.visible);
      if(other) return other.foot || other.box;
    }
    return e.foot || e.box;
  }
  function canReach(e,x,z,range) {
    if(e.behindDoor)return false;
    const b = reachBox(e);
    const dx = clamp(x,b.min.x,b.max.x)-x, dz = clamp(z,b.min.z,b.max.z)-z;
    const d = Math.hypot(dx,dz);
    if (d > range) return false;
    return armClear(x,z,dx,dz,d);
  }
  function armClear(x,z,dx,dz,d) {
    if (d < .03 || !wallBoxes.length) return true;
    armRay.origin.set(x,.85,z);
    armRay.direction.set(dx/d,0,dz/d);
    for (const w of wallBoxes) {
      // 칸막이 중심선에 붙어 있는 달력·쪽지 등은 그 벽 자체가 가리지 않는다.
      if (x+dx>=w.min.x && x+dx<=w.max.x && z+dz>=w.min.z && z+dz<=w.max.z) continue;
      if (armRay.intersectBox(w,armHit) && armHit.distanceTo(armRay.origin)<d-.03) return false;
    }
    return true;
  }
  const dist = e => boxDist(reachBox(e), st.px, st.py);

  function update(dt, frozen) {
    if (!room) return;
    if(obs.active)return updateObserver(dt,frozen);
    if (fpMode()) return updateFp(dt, frozen);
    const inp = frozen ? { x: 0, y: 0 } : G.Input.dir();
    let mx = 0, mz = 0, mag = 1;
    if (inp.x || inp.y) {
      aimE=null;target = null; mag = Math.min(1, Math.hypot(inp.x, inp.y));   // 토글은 민 만큼 빠르게
      PAN.on = false;   // 키보드로 걸으면 카메라가 다시 탐정을 따라간다
      const v = new V(inp.x, 0, inp.y).applyAxisAngle(UP, -viewAng);   // 화면 방향 → 방 좌표 방향
      mx = v.x; mz = v.z;
    } else if (target && !frozen) {
      if (target.e && (!target.e.visible || !entries.includes(target.e) || target.e.behindDoor)) { stopApproach(); return; }
      if (target.e && atSpot(target,st.px,st.py) && canReach(target.e,st.px,st.py,target.extended ? .9 : REACH)) { arrive(target); return; }
      // 길찾기로 얻은 꺾이는 점들을 차례로 지나 목표로 간다
      while (target.path && target.path.length && Math.hypot(target.path[0].x - st.px, target.path[0].z - st.py) < 0.008) target.path.shift();
      const w = target.path && target.path.length ? target.path[0] : target;
      const dx = w.x - st.px, dz = w.z - st.py, d = Math.hypot(dx, dz);
      if (d < 0.008) target = null; else { mx = dx / d; mz = dz / d; }
      if (target) {
        // 마지막 한 걸음은 남은 거리로 제한해 낮은 프레임에서도 목표를 지나치지 않는다.
        const far = target.spot ? Math.max(0,Math.hypot(target.spot.x-st.px,target.spot.z-st.py)-.64) :
          target.e ? Math.max(0,dist(target.e)-REACH) : Math.hypot(target.x-st.px,target.z-st.py);
        const pace=target.path?.length>1?1: .48+.52*clamp(far/.46,0,1);
        mag = Math.min(pace + .43 * clamp((far-1.25)/2,0,1),d/Math.max(.001,SPEED*dt));
      }
    }
    if (mx || mz) {
      const len = Math.hypot(mx, mz); mx /= len; mz /= len;
      const step = Math.min(SPEED * dt * mag, 0.15);
      const bx = st.px, bz = st.py;
      if (target && clearLine(bx,bz,bx+mx*step,bz+mz*step)) {
        st.px += mx*step; st.py += mz*step;
      } else {
        if (!blocked(st.px + mx * step, st.py)) st.px += mx * step;
        if (!blocked(st.px, st.py + mz * step)) st.py += mz * step;
      }
      if (target) {
        stuck = Math.hypot(st.px - bx, st.py - bz) < step * 0.2 ? stuck + dt : 0;
        if (stuck > 0.4) {
          if (target.e) G.UI.toast('길이 막혀 있어요. 다른 쪽에서 다가가 보세요.');
          target = null; stuck = 0;
        }
      }
    }
    // 가까운 물건(이름표·조사 단추): 손 닿는 거리 안에서, 방금 누른 물건 → 안 푼 자물쇠 → 가장 가까운 것 순으로 고른다.
    // 2026-12-10 시험: 현관문 옆에 서면 더 가까운 계단 이름표가 문 위에 떠서 "문을 눌렀는데 계단이 잡힌다"고 느꼈다.
    if (mx || mz) { if (!target || !target.e) aimE = null; }
    near = null;
    let best = Infinity;
    for (const e of entries) {
      if (!e.interactive || !e.visible) continue;
      const d = dist(e);
      if (!canReach(e,st.px,st.py,e===aimE ? .9:REACH)) continue;
      const s = d - (e === aimE ? 2 : 0) - (lockLive(e) ? 0.3 : 0);
      if (s < best) { best = s; near = e; }
    }
  }

  // ---------- 1인칭: 걷기·둘러보기·손 뻗어 조사 ----------
  // 토글·WASD 로 걷고(앞뒤·옆걸음), 화면을 끌거나 ← → 로 몸을 돌린다. 가까운 물건은 그 자리에서 손을 뻗어 조사하고,
  // 먼 물건을 누르면 조사 가능한 거리까지만 다가간다.
  const fpDist = (e) => boxDist(reachBox(e), FP.stand.x, FP.stand.z);
  const _fw = new V(), _rt = new V();
  function updateFp(dt, frozen, input) {
    const inp = frozen ? { x: 0, y: 0, turn: 0 } : input||G.Input.fp();
    if(inp.turn||inp.x||inp.y){if(FP.target||FP.gesture)stopApproach();aimE=null;}
    if (inp.turn && !FP.drag) { FP.yaw = FP.yawT = FP.yawT - inp.turn * dt * 1.9; FP.target = null; }
    _fw.set(-Math.sin(FP.yaw), 0, -Math.cos(FP.yaw)); _rt.set(Math.cos(FP.yaw), 0, -Math.sin(FP.yaw));
    let mx = 0, mz = 0, mag = 0;
    if (inp.x || inp.y) {
      FP.target = null;
      mag = Math.min(1, Math.hypot(inp.x, inp.y));
      mx = _rt.x * inp.x - _fw.x * inp.y; mz = _rt.z * inp.x - _fw.z * inp.y;   // inp.y 가 음수면 앞으로
    } else if (FP.target && !frozen) {
      const t = FP.target;
      if (t.e && (!t.e.visible || !entries.includes(t.e) || t.e.behindDoor)) { stopApproach(); return; }
      if (t.e && atSpot(t,FP.stand.x,FP.stand.z) && canReach(t.e,FP.stand.x,FP.stand.z,t.extended ? FP_REACH : .9)) { arrive(t); }
      else {
        while (t.path && t.path.length && Math.hypot(t.path[0].x - FP.stand.x, t.path[0].z - FP.stand.z) < 0.008) t.path.shift();
        const w = t.path && t.path.length ? t.path[0] : t;   // 길찾기로 꺾는 점이 있으면 그 점부터
        const dx = w.x - FP.stand.x, dz = w.z - FP.stand.z, d = Math.hypot(dx, dz);
        if (d < 0.008) { FP.target = null; if (t.e && canReach(t.e,FP.stand.x,FP.stand.z,FP_REACH)) arrive(t); }
        else {
          mx = dx / d; mz = dz / d; mag = Math.min(1,d/Math.max(.001,FP_SPEED*dt));
          // 걸어가는 쪽으로 천천히 몸을 돌린다
          // 꺾이는 길을 따라 카메라까지 흔들지 않는다. 물건을 향할 때만 부드럽게 보정한다.
          if (t.e) {
            const a=Math.atan2(FP.stand.x-t.x,FP.stand.z-t.z);
            const delta=Math.atan2(Math.sin(a-FP.yaw),Math.cos(a-FP.yaw));
            FP.yawT=FP.yaw+clamp(delta,-.22,.22);
          }
          mag = Math.min(1, d / Math.max(.001,FP_SPEED*dt));
        }
      }
    }
    if (mx || mz) {
      if (FP.ap && !FP.ap.temp) back();
      const len = Math.hypot(mx, mz); mx /= len; mz /= len;
      const step = Math.min(FP_SPEED * dt * mag, 0.12);
      if(blocked(FP.stand.x,FP.stand.z)){
        const q=freeNear(FP.stand.x,FP.stand.z);
        if(!q){stopApproach();return;}
        FP.stand.x=q[0]; FP.stand.z=q[1];
      }
      const bx = FP.stand.x, bz = FP.stand.z;
      // Avoid accumulated floating point drift on a path tangent to a
      // collider. Collision radius and sweep rules stay unchanged.
      const a=Math.round((bx+mx*step)*1e10)/1e10,b=Math.round((bz+mz*step)*1e10)/1e10;
      if (clearLine(bx,bz,a,b)) {
        FP.stand.x=a;FP.stand.z=b;
      } else {
        // Sweep the whole step, including the slide. Do not cut a rounded
        // corner by joining two independently legal x/z endpoints.
        if(Math.abs(mx)>=Math.abs(mz)&&clearLine(bx,bz,a,bz))FP.stand.x=a;
        else if(clearLine(bx,bz,bx,b))FP.stand.z=b;
        else if(clearLine(bx,bz,a,bz))FP.stand.x=a;
      }
      const moved = Math.hypot(FP.stand.x - bx, FP.stand.z - bz);
      if(moved>1e-4){
        if(!FP.walkAmp)FP.walkT=0;
        const before=FP.walkT,offset=Math.PI*FIRST_STEP/STRIDE;
        FP.walkT+=moved*Math.PI/STRIDE;
        if(Math.floor((before-offset)/Math.PI)!==Math.floor((FP.walkT-offset)/Math.PI)){
          pace.count++;pace.speed=moved/Math.max(.001,dt);
        }
      }
      FP.walkAmp = clamp(FP.walkAmp+dt*(moved>1e-4?5:-4),0,1);
      if (FP.target) {
        FP.stuck = moved < step * 0.2 ? FP.stuck + dt : 0;
        if (FP.stuck > 0.35) {
          const t = FP.target; FP.target = null; FP.stuck = 0;
          if (t.e && canReach(t.e,FP.stand.x,FP.stand.z,FP_REACH)) arrive(t);
          else G.UI.toast('길이 막혀 있어요. 다른 쪽에서 다가가 보세요.');
        }
      }
      st.fpx = FP.stand.x; st.fpz = FP.stand.z;   // 걸어 다닌 자리를 방 상태에 남긴다(이어하기)
    } else FP.walkAmp = Math.max(0, FP.walkAmp - dt * 4);
  }
  // 눌렀거나 겨냥한 물건: 닿으면 바로 조사, 멀면 그쪽으로 걸어간다
  function fpUse(e) {
    if (!e || (e.p.finish && !e.interactive)) return;
    if(obs.active)return approachObject(e,true);
    if (canReach(e,FP.stand.x,FP.stand.z,FP_REACH)) { examineFp(e); return; }
    const t = { x: e.center.x, z: e.center.z, e };
    t.path = findPath(t, FP.stand.x, FP.stand.z);
    if (!t.path) { FP.target = null; return G.UI.toast('길이 막혀 있어요. 다른 쪽에서 다가가 보세요.'); }
    FP.target = t; FP.stuck = 0;
  }
  function examineFp(e,point) {
    if(!room||!e?.visible||!entries.includes(e)||e.behindDoor||G.UI.blocking())return;
    FP.target = null;aimE=near=e;
    clearTimeout(reachTimer);
    G.Contact194.end(FP.gesture);
    const gesture=FP.gesture=G.Contact194.begin(e.p,e.group,contactPoint(e,point),{seen:!!st.seen?.[e.id]});
    gesture.entry=e;
    if(gesture.duration){
      if(!obs.active)G.FX?.haptic?.('light');
      if(!st.held)G.Foley?.inspect?.(G.Play.cur,e.p);
    }
    const finish=(settled=false) => {
      if(FP.gesture!==gesture)return;
      if(document.hidden){stopApproach();return}
      if(obs.held||obs.touching){obs.deferred=()=>finish(true);return}
      // Never commit a delayed clue in the same busy task that expired its
      // timer. Give pending input one paint boundary and recheck identity.
      if(obs.active&&!settled){
        reachFrame=requestAnimationFrame(()=>{
          reachFrame=0;
          if(FP.gesture===gesture)reachTimer=setTimeout(()=>finish(true),0);
        });
        return;
      }
      G.Contact194.end(gesture);FP.gesture=null;
      if(room&&fpMode()&&entries.includes(e)&&e.visible&&e.group?.visible&&!e.behindDoor&&!G.UI.blocking()&&!G.Menu?.isOpen&&canReach(e,FP.stand.x,FP.stand.z,FP_REACH)){
        if(obs.home)obs.phase='reading';
        onExamine(e.p);
      }else if(obs.home)stopApproach();
    };
    reachTimer=setTimeout(finish,gesture.duration);
  }
  function contactPoint(e,point){
    // Use the local knob when the hinged leaf is closed. A tap on the
    // name of a different object still has a sensible centre to reach for.
    if(e.p.model==='pavilion-door'&&!e.opts?.open)
      return e.group.localToWorld(new V(.355,1.12,.095));
    return point||roomG.localToWorld(e.center.clone());
  }
  function back() {
    if(obs.active&&obs.home){stopApproach();return true}
    if (!FP.ap) return false;
    FP.ap = null;
    if (backBtn) backBtn.hidden = true;
    return true;
  }
  function reach(p,action) {
    if(!fpMode()||FP.gesture&&!FP.gesture.preview)return;
    const e=p?entries.find(e=>e.p===p||e.id===p._id):near;
    if(!e?.visible)return;
    G.Contact194.end(FP.gesture);
    const g=FP.gesture=G.Contact194.begin(e.p,e.group,contactPoint(e),{cmd:action});
    g.entry=e;
    g.preview=true;
  }

  // ---------- 뒤지기 손맛: 밀어 보기, 밑 보기, 흔들기, 깜짝 효과 ----------
  // 장식 소품마다 플레이어가 한 일(밀어 둔 거리, 꺼내 본 것)은 방 저장 st.dig[id]에 둔다.
  function digOf(e, peek) {
    if (!st) return {};
    if (peek) return (st.dig && st.dig[e.id]) || {};
    st.dig = st.dig || {};
    return (st.dig[e.id] = st.dig[e.id] || {});
  }
  const overlapXZ = (a, b) => a.min.x < b.max.x && a.max.x > b.min.x && a.min.z < b.max.z && a.max.z > b.min.z;
  // 밀 수 있는 것: 단서가 아닌 바닥의 작은 가구(가로·세로 1.4 m, 높이 1.7 m 이하)
  function canMove(e) {
    if (!e || e.foot || e.interactive || e.p.finish || e.def.kind !== 'floor' || e.p.y > 0.05) return false;
    const s = e.box.getSize(new V());
    return Math.max(s.x, s.z) <= 1.4 && s.y <= 1.7 && s.y > 0.05;
  }
  function slideFree(e, dx, dz) {
    const b = e.box.clone().translate(new V(dx, 0, dz)).expandByVector(new V(-0.03, 0, -0.03));
    if (b.min.x < 0.02 || b.min.z < 0.02 || b.max.x > W - 0.02 || b.max.z > D - 0.02) return false;
    for (const o of solids) if (o !== e && o.visible && overlapXZ(o.foot || o.box, b)) return false;
    for (const w of wallBoxes) if (overlapXZ(w, b)) return false;
    for (const w of voidBoxes) if (overlapXZ(w, b)) return false;
    if (fpMode() ? hitsRect(FP.stand.x, FP.stand.z, RADIUS, b) : hitsRect(st.px, st.py, RADIUS, b)) return false;
    return true;
  }
  // 한 번 누르면 보는 쪽에서 멀어지게 25 cm 밀고(막히면 옆으로), 다시 누르면 제자리로. 충돌 상자도 같이 옮긴다.
  function nudge(p) {
    const e = entryOfProp(p);
    if (!canMove(e) || e.slide) return false;
    const d = digOf(e), from = d.off || [0, 0];
    let to = null;
    if (d.off) {
      if (!slideFree(e, -from[0], -from[1])) return false;
      to = [0, 0];
    }
    else {
      const cam = roomG.worldToLocal(camera.position.clone());
      const a = new V(e.center.x - cam.x, 0, e.center.z - cam.z);
      if (a.lengthSq() < 1e-4) a.set(0, 0, 1);
      a.normalize();
      for (const v of [a, new V(-a.z, 0, a.x), new V(a.z, 0, -a.x), a.clone().negate()]) {
        if (slideFree(e, v.x * 0.25, v.z * 0.25)) { to = [v.x * 0.25, v.z * 0.25]; break; }
      }
      if (!to) return false;
    }
    d.off = to[0] || to[1] ? to : null;
    e.slide = { from, to, t: 0 };
    reach(p,'push');
    return true;
  }
  // 1인칭: 카메라를 바닥 가까이 낮춰 그 밑을 잠깐 비춘다. 돌아오는 데 걸리는 시간(ms)을 돌려준다.
  function lookUnder(p, ms = 1500) {
    const e = entryOfProp(p);
    if (!e || !fpMode()) return 0;
    const prev = FP.ap, c = e.center, size = e.box.getSize(new V());
    const cam = roomG.worldToLocal(camera.position.clone());
    const n = new V(cam.x - c.x, 0, cam.z - c.z);
    if (n.lengthSq() < 1e-4) n.set(0, 0, 1);
    n.normalize();
    const ext = Math.abs(n.x) * size.x / 2 + Math.abs(n.z) * size.z / 2;
    const pos = new V(c.x + n.x * (ext + 0.42), 0.26, c.z + n.z * (ext + 0.42));
    if (!room.outdoor) { pos.x = clamp(pos.x, 0.15, W - 0.15); pos.z = clamp(pos.z, 0.15, D - 0.15); }
    const posW = roomG.localToWorld(pos), lookW = roomG.localToWorld(new V(c.x - n.x * 0.15, 0.02, c.z - n.z * 0.15));
    const quat = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(posW, lookW, UP));
    if (!prev || FP.blend < 0.02) { FP.apPos.copy(posW); FP.apQuat.copy(quat); }
    const tmp = { e, pos: posW, quat, temp: true };
    FP.ap = tmp; reach(p,'seat');
    setTimeout(() => { if (FP.ap === tmp) { FP.ap = prev; if (!prev && backBtn) backBtn.hidden = true; } }, ms);
    return ms;
  }
  // 흔들기: 물건이 흔들리고, 잎이 있으면 잎이 떨어진다. fx 가 있으면 그 효과도.
  function shake(p, kind) {
    const e = entryOfProp(p);
    if (!e) return;
    if (!e.wob) e.wob = { t: 0, x: e.group.rotation.x, z: e.group.rotation.z };
    else e.wob.t = 0;
    let leafy = false;
    e.group.traverse((m) => { if (m.userData.canopy) leafy = true; });
    if (leafy || /덤불|관목|나무|산울타리|풀|bush|hedge|shrub|tree/i.test((e.def.name || '') + e.def.key)) spawn('leaf', e, leafy ? 14 : 8);
    if (kind) fx(kind, p); else jolt(0.5);
    reach(p,'shake');
  }
  function fx(kind, p) {
    const e = entryOfProp(p);
    if (!e) return;
    const n = { leaves: ['leaf', 26], dust: ['dust', 10], bug: ['bug', 1], bird: ['bird', 1], mouse: ['mouse', 1] }[kind] || ['dust', 6];
    spawn(n[0], e, n[1]);
    if (kind === 'leaves' || kind === 'bug') spawn('leaf', e, 6);
    jolt(1);
  }
  // 화면을 살짝 흔든다
  function jolt(k) {
    const w = $('stage-wrap');
    if (!w) return;
    w.classList.remove('jolt', 'jolt-sm'); void w.offsetWidth; w.classList.add(k >= 1 ? 'jolt' : 'jolt-sm');
  }

  // ---------- 파티클(잎, 먼지, 벌레, 새, 쥐): 작은 스프라이트 몇십 개 ----------
  function fxTex(kind) {
    return G.Toon.canvasTex('fx-' + kind, 64, 64, (x) => {
      x.lineWidth = 3; x.strokeStyle = '#151710'; x.lineJoin = 'round';
      if (kind.startsWith('leaf')) {
        x.fillStyle = ['#7c8a3a', '#c99a30', '#b5602a'][+kind.slice(4) || 0];
        x.beginPath(); x.moveTo(32, 6); x.quadraticCurveTo(58, 30, 32, 58); x.quadraticCurveTo(6, 30, 32, 6); x.fill(); x.stroke();
        x.beginPath(); x.moveTo(32, 12); x.lineTo(32, 54); x.lineWidth = 2; x.stroke();
      } else if (kind === 'dust') {
        const g = x.createRadialGradient(32, 32, 2, 32, 32, 30);
        g.addColorStop(0, 'rgba(190,176,150,.85)'); g.addColorStop(1, 'rgba(190,176,150,0)');
        x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      } else if (kind === 'bug') {
        for (let i = 0; i < 5; i++) { x.fillStyle = i ? '#7fa83c' : '#4c6b26'; x.beginPath(); x.arc(14 + i * 9, 32 + (i % 2 ? 3 : -3), i ? 8 : 9, 0, Math.PI * 2); x.fill(); x.stroke(); }
      } else if (kind === 'bird') {
        x.fillStyle = '#1b1c22'; x.beginPath(); x.moveTo(4, 24); x.quadraticCurveTo(18, 14, 32, 34); x.quadraticCurveTo(46, 14, 60, 24); x.quadraticCurveTo(46, 24, 32, 44); x.quadraticCurveTo(18, 24, 4, 24); x.fill();
      } else if (kind === 'mouse') {
        x.strokeStyle = '#3a3532'; x.lineWidth = 2; x.beginPath(); x.moveTo(12, 40); x.quadraticCurveTo(2, 50, 6, 58); x.stroke();
        x.lineWidth = 3; x.strokeStyle = '#151710'; x.fillStyle = '#8d857c';
        x.beginPath(); x.ellipse(32, 38, 20, 12, 0, 0, Math.PI * 2); x.fill(); x.stroke();
        x.beginPath(); x.arc(46, 26, 7, 0, Math.PI * 2); x.fill(); x.stroke();
        x.fillStyle = '#151710'; x.beginPath(); x.arc(53, 37, 2, 0, Math.PI * 2); x.fill();
      }
    });
  }
  const rnd = (a, b) => a + Math.random() * (b - a);
  function spawn(kind, e, n) {
    const b = e.box, big = fpMode() ? 1 : 2.2, cam = roomG.worldToLocal(camera.position.clone());
    for (let i = 0; i < n; i++) {
      const tex = fxTex(kind === 'leaf' ? 'leaf' + (i % 3) : kind);
      // 잎은 제각기 돌고 먼지는 제각기 흐려지므로 스프라이트마다 재질을 따로 둔다
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
      const s = new THREE.Sprite(mat);
      const q = { s, kind, own: true, v: new V(), t: 0, life: 2, ph: Math.random() * 6, size: 0.1 * big };
      const h = b.max.y - b.min.y;
      if (kind === 'leaf') {
        s.position.set(rnd(b.min.x, b.max.x), rnd(b.min.y + h * 0.45, b.max.y * 0.95), rnd(b.min.z, b.max.z));
        q.v.set(rnd(-0.3, 0.3), rnd(-0.2, 0.1), rnd(-0.3, 0.3)); q.life = rnd(2.4, 3.4); q.size = rnd(0.07, 0.11) * big; q.spin = rnd(-4, 4);
      } else if (kind === 'dust') {
        s.position.set(rnd(b.min.x, b.max.x), rnd(b.min.y, b.min.y + Math.max(0.2, h * 0.6)), rnd(b.min.z, b.max.z));
        q.v.set(rnd(-0.25, 0.25), rnd(0.05, 0.3), rnd(-0.25, 0.25)); q.life = rnd(1.0, 1.6); q.size = 0.2 * big;
      } else if (kind === 'bug') {
        s.position.set(e.center.x + rnd(-0.1, 0.1), lerp(b.min.y, b.max.y, 0.75), e.center.z + rnd(-0.1, 0.1));
        q.life = 2.6; q.size = 0.09 * big;
      } else if (kind === 'bird') {
        s.position.set(e.center.x, b.max.y * 0.9, e.center.z);
        const a = Math.random() * Math.PI * 2; q.v.set(Math.cos(a) * 2.2, 1.6, Math.sin(a) * 2.2); q.life = 2.4; q.size = 0.3 * big;
      } else if (kind === 'mouse') {
        // 물건 밑에서 나와 보는 사람 앞을 가로질러 달아난다
        const toCam = new V(cam.x - e.center.x, 0, cam.z - e.center.z).normalize();
        const ext = Math.abs(toCam.x) * (b.max.x - b.min.x) / 2 + Math.abs(toCam.z) * (b.max.z - b.min.z) / 2;
        s.position.set(e.center.x + toCam.x * ext, 0.05 * big, e.center.z + toCam.z * ext);
        q.v.set(-toCam.z, 0, toCam.x).multiplyScalar(Math.random() < 0.5 ? 1.5 : -1.5); q.life = 1.6; q.size = 0.16 * big;
      }
      s.scale.set(q.size, q.size, 1);
      s.renderOrder = 4;
      roomG.add(s); parts.push(q);
    }
  }
  function updateParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i], s = q.s, p = s.position;
      q.t += dt;
      const left = q.life - q.t;
      if (left <= 0) { roomG.remove(s); if (q.own) s.material.dispose(); parts.splice(i, 1); continue; }
      const fade = clamp(left / 0.6, 0, 1);
      if (q.kind === 'leaf') {
        if (p.y > 0.02) {
          q.v.y = Math.max(q.v.y - 1.1 * dt, -0.5);
          p.x += (q.v.x + Math.sin(q.t * 3 + q.ph) * 0.35) * dt; p.z += (q.v.z + Math.cos(q.t * 2.6 + q.ph) * 0.25) * dt; p.y += q.v.y * dt;
          s.material.rotation += q.spin * dt;
        } else p.y = 0.02;
        s.material.opacity = fade;
      } else if (q.kind === 'dust') {
        p.addScaledVector(q.v, dt); q.v.multiplyScalar(0.95);
        const k = q.size * (1 + q.t * 1.4); s.scale.set(k, k, 1);
        s.material.opacity = 0.6 * (1 - q.t / q.life);
      } else if (q.kind === 'bug') {
        if (p.y > 0.04) { q.v.y -= 9.8 * dt; p.y = Math.max(0.04, p.y + q.v.y * dt); }
        else { p.x += Math.sin(q.t * 14) * 0.05 * dt; p.z += 0.06 * dt; }
        s.material.opacity = fade;
      } else if (q.kind === 'bird') {
        p.addScaledVector(q.v, dt);
        s.scale.set(q.size, q.size * (0.45 + 0.55 * Math.abs(Math.sin(q.t * 16))), 1);
        s.material.opacity = fade;
      } else if (q.kind === 'mouse') {
        p.addScaledVector(q.v, dt); p.y = 0.05 * (fpMode() ? 1 : 2.2) + Math.abs(Math.sin(q.t * 22)) * 0.015;
        s.scale.set(q.size, q.size * 0.6, 1);
        s.material.opacity = fade;
      }
    }
    // 흔들림·밀림
    for (const e of entries) {
      if (e.wob) {
        e.wob.t += dt;
        const k = Math.max(0, 1 - e.wob.t / 1.3), a = 0.045 * k;
        e.group.rotation.z = e.wob.z + a * Math.sin(e.wob.t * 21);
        e.group.rotation.x = e.wob.x + a * 0.6 * Math.cos(e.wob.t * 17);
        if (k <= 0) { e.group.rotation.z = e.wob.z; e.group.rotation.x = e.wob.x; e.wob = null; }
      }
      if (e.slide) {
        e.slide.t = Math.min(1, e.slide.t + dt / 0.45);
        const k = ease(e.slide.t), f = e.slide.from, to = e.slide.to;
        e.group.position.x = e.p.at[0] + lerp(f[0], to[0], k);
        e.group.position.z = e.p.at[1] + lerp(f[1], to[1], k);
        if (e.slide.t >= 1) { e.slide = null; measure(e); }
      }
    }
  }

  // E 키·조사 버튼
  function act() {
    if (!room || G.UI.blocking()) return;
    if(obs.active){if(!obs.home&&near?.visible&&near.interactive)approachObject(near,true);return}
    const fp = fpMode();
    const pending = fp ? FP.target : target;
    const selected = pending?.e?.visible ? pending.e : near?.visible && (!fp || near.interactive) ? near : null;
    if (selected) return goToEntity(selected);
    // 빈 땅이나 책상 바로 위를 보고 있어도 보이는 물건으로 다가간다.
    // 1인칭은 화면에 실제로 보이는 면만 후보로 삼아 벽 뒤 단서를 고르지 않는다.
    const r = canvas.getBoundingClientRect();
    let choice = fp && near?.visible ? near : null;
    let best = choice ? 1.4 + fpDist(choice)*.25 : Infinity;
    if (fp) {
      for (const [u,v] of [[.5,.5],[.5,.63],[.38,.5],[.62,.5],[.5,.37],[.5,.76],
          [.34,.66],[.66,.66],[.3,.4],[.7,.4],[.2,.55],[.8,.55],[.5,.25],[.5,.85],[.38,.84],[.62,.84],[.25,.88],[.75,.88]]) {
        const e = pickAt(r.left+r.width*u, r.top+r.height*v).e;
        if (!e || !e.visible || (e.p.finish && !e.interactive)) continue;
        const score = Math.hypot(u-.5,v-.5)*2 + fpDist(e)*.52 + (e.interactive ? 0 : 1.4) - (lockLive(e) && fpDist(e)<FP_REACH ? .38 : 0);
        if (score < best) { choice = e; best = score; }
      }
    } else {
      for (const e of entries) {
        if (!e.visible || e.p.finish || (!e.interactive && dist(e) > REACH)) continue;
        const point = roomG.localToWorld(e.center.clone()).project(camera);
        if (Math.abs(point.x)>1 || Math.abs(point.y)>1 || point.z>1 || point.z< -1) continue;
        const score = dist(e) + (e.interactive ? 0 : 2) + (st.seen?.[e.id] ? .5 : 0);
        if (score < best) { choice = e; best = score; }
      }
    }
    if (choice) return goToEntity(choice);
    G.UI.toast(fp ? '조사할 물건이 보이도록 시선을 돌려 보세요.' : '가까운 물건을 향해 조금 더 걸어 보세요.');
  }

  // ---------- 선택 ----------
  function entryOf(m) { while (m) { if (m.userData && m.userData.spaceEntry) return m.userData.spaceEntry; m = m.parent; } return null; }
  const flat = (e) => e.box.max.y - e.box.min.y < 0.12 && e.def.kind !== 'wall';
  // 가장 가까운 것을 고르되, 바로 뒤(12 cm 안)에 단서 소품이 있으면 그것을 고른다(벽지 위 손자국 등).
  // Opaque trim on top of a usable surface. A support can help pick a
  // small object on it, but the reverse must not look through the trim.
  const opaqueTrim=new Set(['koya-bari','denki-kasa','zabuton','seiro','dobu-ita','dozo-kaidan','hedge-ditch','tower-wall']);
  function pickAt(clientX, clientY, frontOnly=false) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(pickList, false);
    // 낮은 다락 들보와 좁은 복도의 인물이 눈에 닿는 곳에서는 카메라 앞
    // 잘린 면이 화면에 보이지 않는데도 광선을 먼저 가로챌 수 있다.
    const clip=obs.active&&room?.theme==='08-yaneura'&&(G.Play.cur?.n===6||G.Play.cur?.n===7);
    const view=clip&&camera.matrixWorldInverse.elements;
    let found = null;
    let net=null;
    for (const h of hits) {
      const m = h.object;
      if (!m.visible) continue;
      const shell=m.userData.wall&&shells.get(m);
      if(shell?.faded && shell.fade<.5 && !fpMode() && room?.outdoor)continue;
      let e = entryOf(m);
      if(clip&&(e?.p.model==='yaneura-bay'||e?.p.model==='common:person')){
        const p=h.point;
        if(-(view[2]*p.x+view[6]*p.y+view[10]*p.z+view[14])<camera.near)continue;
      }
      if(e && (!e.visible || !e.group.visible || (e.faded && e.fade < .5 && (!e.canopy || m.userData.canopy))))continue;
      // Raycaster also intersects meshes below a closed/hidden group.
      let parent=m.parent;
      while(parent && parent!==roomG && parent.visible)parent=parent.parent;
      if(parent && !parent.visible)continue;
      // A translucent mosquito net frames the bedding. Only the bed fabric
      // physically under this exact ray can be picked through the netting.
      if(obs.active&&room.theme==='18-furenzoku'&&G.Play.cur?.n===5){
        if(e?.id==='kaya'&&m.material?.transparent){
          net=net||{e,point:h.point,surface:h};continue;
        }
        if(net&&e?.id!=='futon')return net;
      }
      // A continuous curtain spans three meshes. Use the one shared inspection,
      // keeping the actual hit point and the visibility checks on both parts.
      if(e?.p.deco && e.p.pickAs && !e.behindDoor){
        const owner=entries.find(a=>a.id===e.p.pickAs && a.p.model===e.p.model);
        if(owner?.interactive && owner.visible && owner.group.visible && !owner.behindDoor &&
           !owner.p.lock && !(owner.faded && owner.fade<.5))e=owner;
      }
      if (found) {
        // A finish (e.g. wallpaper with a handprint) is decorative. Only
        // a real wall mesh must stop even the short surface picking ray.
        if(obs.active&&m.userData.wall)break;
        if(obs.active&&opaqueTrim.has(found.e.p.model))break;
        // 변소 옆 부잔교를 눌렀을 때 바닥 아래 장선까지 조사하지 않는다.
        if(obs.active&&found.e.p.model==='hatchakujo'&&e?.p.model==='benjo-ana')break;
        if(obs.active&&found.e.p.model==='shoji-pair'&&e?.p.model==='ageita-floor')break;
        if (h.distance > found.d + 0.12) break;
        if (e && e.visible && e.interactive && e !== found.e) return { e, point: h.point };
        continue;
      }
      if (e) {
        if (e.interactive || frontOnly) return { e, point: h.point, surface:h };
        found = { e, d: h.distance, point: h.point };
        continue;
      }
      if (m === floorMesh || (m.userData.outer && room && room.outdoor)) { const p = roomG.worldToLocal(h.point.clone()); return { x: p.x, z: p.z }; }
      if (m.userData.wall) return {};
    }
    return net|| (found ? { e: found.e, point: found.point } : {});
  }
  // 아직 안 푼 자물쇠(문·답하는 사람)인가: 보이고, lock.if 가 참이고, 열리지 않았다
  const lockLive = (e) => !!(e && e.p.lock && e.visible && e.interactive && (!e.p.lock.if || cond(e.p.lock.if)) && !(st && st.flags && st.flags[`${e.p.lock.id}_open`]));
  // 작은 쪽지나 열쇠는 실제로 보이는 부분을 확인한 뒤 손끝 오차만큼만 넓힌다.
  // 가려진 단서, 자물쇠, 캐릭터는 주변을 탭해도 대신 선택하지 않는다.
  function smallTarget(x,y,c) {
    const r=canvas.getBoundingClientRect();
    const focal=.5*r.height*camera.projectionMatrix.elements[5];
    // Only assist a miss on the horizontal top of a large support. A tap on
    // its front, a raised item, a person or a mechanism has its own meaning.
    const base=c.e?.interactive?c.e:null;
    let local;
    if(base){
      if(!c.surface?.face||base.behindDoor||base.p.lock||base.p.model==='common:person'||base.p.y>.1)return;
      const size=base.box.getSize(new V());
      if(Math.min(size.x,size.z)<.23||Math.max(size.x,size.z)<.44)return;
      if(c.surface.face.normal.clone().transformDirection(c.surface.object.matrixWorld).y<.92)return;
      local=roomG.worldToLocal(c.point.clone());
      if(local.y<.3)return;
    }
    let best=base?12.5:19,chosen=null;
    for(const e of entries){
      if(!e.visible||!e.interactive||!e.group.visible||e.p.lock||e.behindDoor||e===c.e||e.p.model==='common:person')continue;
      // The prop must sit over this support, not on an adjacent piece of furniture.
      if(base&&(!(e.p.y>0)||Math.abs(e.group.position.y-local.y)>.04||
          boxDist(base.box,e.center.x,e.center.z)>.01||boxDist(e.box,local.x,local.z)>.085))continue;
      const center=roomG.localToWorld(e.center.clone()).applyMatrix4(camera.matrixWorldInverse);
      const scale=focal/-center.z;
      const span=e.box.getSize(new V()).length()*scale;
      if(-center.z<=camera.near||span>(base?46:39))continue;
      center.applyMatrix4(camera.projectionMatrix);
      if(Math.abs(center.x)>1||Math.abs(center.y)>1||Math.abs(center.z)>1)continue;
      const u=r.left+(1+center.x)*r.width*.5,v=r.top+(1-center.y)*r.height*.5;
      const d=Math.hypot(x-u,y-v);
      if(d>=best)continue;
      let h=pickAt(u,v,true);
      // A candlestick can cover the centre of a purse. Accept a nearby
      // *visible* point of that purse, never its projected box alone.
      if(base&&h.e!==e&&h.e?.p.deco&&!h.e.behindDoor&&h.e.p.model!=='common:person'&&!h.e.p.lock){
        const step=Math.min(5,span*.14);
        for(const [du,dv] of [[0,step],[-step,0],[step,0],[0,-step]]){
          if(u+du<r.left||u+du>=r.right||v+dv<r.top||v+dv>=r.bottom)continue;
          const edge=pickAt(u+du,v+dv,true);
          if(edge.e===e){h=edge;break}
        }
      }
      if(h.e!==e)continue;
      // Never select a different object beyond the surface that was actually touched.
      if(c.point&&h.point.distanceTo(c.point)>(base ? .18 : .13+19/scale))continue;
      best=d;chosen=h;
    }
    return chosen;
  }
  function pickTap(x,y,c=pickAt(x,y)){
    if(obs.active&&c.e?.p.deco&&opaqueTrim.has(c.e.p.model))return c;
    if(!c.e&&c.x===undefined)return c;
    const small=smallTarget(x,y,c);
    if(small)return small;
    if(c.e?.interactive)return c;
    const floor=c.x!==undefined||!!(c.e&&flat(c.e));
    // Preserve neighbours only for small flat details on a walkable surface.
    // A single ray on the hem of a coat should never override a floor tap.
    const bounds=canvas.getBoundingClientRect();
    for(const r of [6,11,16]){
      if(r>6&&!entries.some(e=>e.visible&&e.p.model?.endsWith('boot-prints')))break;
      const counts=new Map();let best=null,score=0;
      for(let k=0;k<8;k++){
        const a=k*Math.PI/4;
        const u=x+Math.cos(a)*r,v=y+Math.sin(a)*r;
        if(u<bounds.left||u>=bounds.right||v<bounds.top||v>=bounds.bottom)continue;
        const h=pickAt(u,v,true);
        if(!h.e?.interactive||!h.e.visible)continue;
        const trace=h.e.p.model?.endsWith('boot-prints');
        if(h.e.behindDoor||h.e.p.lock||h.e.p.model==='common:person'||(!trace&&(r>6||floor&&!flat(h.e))))continue;
        if(c.point&&c.point.distanceTo(h.point)>.32)continue;
        const votes=(counts.get(h.e)||0)+1;
        counts.set(h.e,votes);
        if(votes>score){best=h;score=votes}
      }
      if(best&&(score>=2||best.e.p.model?.endsWith('boot-prints')))return best;
    }
    return c;
  }
  // Restoring an already opened desk only checks access. A new scene tap must walk.
  function mayInspect(e){
    if(!e?.interactive || !e.visible || e.behindDoor)return false;
    const fp=fpMode(), x=fp?FP.stand.x:st.px,z=fp?FP.stand.z:st.py;
    return canReach(e,x,z,fp?FP_REACH:REACH) || !!findPath({e,x:e.center.x,z:e.center.z},x,z);
  }
  function inspectHere(e,point){
    if(e.behindDoor)return G.UI.toast('문이 잠겨 있어 안쪽은 살펴볼 수 없어요.',1600);
    if(!mayInspect(e)){
      G.UI.toast('여기서는 닿지 않아요. 다른 쪽을 살펴보세요.',1600);
      return;
    }
    stopApproach();aimE=e;
    if(fpMode()){
      // A turn toward the destination must not continue behind an open notebook.
      st.yaw=FP.yawT=FP.yaw;
      st.viewPitch=FP.pitchT=FP.pitch;
      return examineFp(e,point);
    }else if(!PAN.on){
      // Keep the exact view the player tapped when the notebook opens.
      const pos=roomG.localToWorld(new V(st.px,0,st.py));
      Object.assign(PAN,{on:true,x:camT.x,z:camT.z,px:pos.x,pz:pos.z});
    }
    onExamine(e.p);
  }
  // Only explicit object requests examine on arrival. Manual movement never records clues.
  function arrive(t) {
    const e=t.e;
    stopApproach();
    if(!e?.visible||!entries.includes(e)||e.behindDoor)return;
    if(!t.walkOnly)return fpMode()?examineFp(e,t.point):onExamine(e.p);
    aimE=near=e;
    if(!fpMode()){
      const dx=e.center.x-st.px,dz=e.center.z-st.py;
      if(Math.hypot(dx,dz)>.03){faceToken(dx,dz);tokDir=[dx,dz]}
    }
  }
  // A trail can span several metres. Approach the tapped print, not the
  // closest corner of the bounding box for the entire trail.
  const atSpot=(t,x,z)=>!t.spot||Math.hypot(t.spot.x-x,t.spot.z-z)<=.68;
  function approachObject(e,confirmed=false,point=null) {
    if(!room||!e?.interactive||!e.visible||!entries.includes(e)||G.UI.blocking())return;
    if(e.behindDoor)return G.UI.toast('문이 잠겨 있어 안쪽은 살펴볼 수 없어요.',1600);
    if(obs.active){
      const contact=point||labelSurface(e);
      if(contact)return beginTrip(inspectTrip(e,contact));
      return;
    }
    const fp=fpMode(),x=fp?FP.stand.x:st.px,z=fp?FP.stand.z:st.py;
    const t={e,x:e.center.x,z:e.center.z,walkOnly:!fp,point};
    if(!confirmed&&point&&floorDetail(e))t.spot=roomG.worldToLocal(point.clone());
    if(atSpot(t,x,z)&&canReach(e,x,z,fp?FP_REACH:confirmed ? .9 : REACH)){
      // Ground traces share the walking plane. A first step on one should not
      // steal the floor tap, even if the detective already stands beside it.
      if(!fp&&!confirmed&&floorDetail(e))return arrive(t);
      return inspectHere(e,point);
    }
    stopApproach();
    t.path=findPath(t,x,z);
    if(!t.path&&t.spot){
      // An elevated stair or an obstacle may rule out the exact spot.
      t.spot=null;t.extended=false;t.path=findPath(t,x,z);
    }
    if(!t.path)return G.UI.toast('여기서는 닿지 않아요. 다른 쪽을 살펴보세요.',1600);
    if(!t.path.length&&canReach(e,x,z,fp?FP_REACH:.9))return arrive(t);
    aimE=e;
    if(fp)FP.target=t;
    else {target=t;PAN.on=false;}
    const end=t.path[t.path.length-1];
    if(end){t.mark=end;showMark(end.x,end.z)}
  }
  const floorDetail=e=>e.p.model?.endsWith('boot-prints')||e.p.model==='pavilion-steps'||
    (flat(e)&&e.box.max.y<.22&&e.p.model!=='common:person');
  function onTapAt(x, y, first, reached, label) {
    if (!room || G.UI.blocking()) return;
    // Preserve a clear patch of floor even inside a nearby prop's hit slop.
    const hit = label ? {e:label} : first?.x!==undefined ? first : pickTap(x,y,first);
    const confirm=!!label||!!(hit.e && hit.e===reached);
    if(hit.e && (!hit.e.visible||!hit.e.group.visible||!entries.includes(hit.e)))return;
    if(fpMode()||hit.e?.interactive){
      const ring=$('touch-focus');
      if(ring){
        ring.style.left=x+'px';ring.style.top=y+'px';
        ring.classList.remove('show');void ring.offsetWidth;ring.classList.add('show');
      }
    }
    aimE = hit.e || null;   // 누른 물건: 가까이 서 있는 동안 이름표·조사 단추가 이것을 가리킨다
    if (fpMode()) {
      if(!hit.e?.interactive)return;
      G.Input.clear();
      return approachObject(hit.e,confirm,hit.point);
    }
    target=null; stuck=0; if(mark)mark.visible=false;
    const inRoom = (x, z, e) => ({ x: clamp(x, RADIUS + 0.05, W - RADIUS - 0.05), z: clamp(z, RADIUS + 0.05, D - RADIUS - 0.05), e });
    if (hit.e) {
      if(hit.e.interactive)return approachObject(hit.e,confirm,hit.point);
      if(flat(hit.e)&&hit.point){
        const pt=roomG.worldToLocal(hit.point.clone());
        walkTo(inRoom(pt.x,pt.z,null));return;
      }
      // Decoration is never an investigation target, even at arm’s length.
      // 단서가 아닌 장식(깔개·자갈·나무·담장 등)을 멀리서 누르면 그 물건 한가운데가 아니라 누른 자리의 땅으로 걷는다.
      // 2026-12-10 시험: 덤불 오른쪽 땅을 눌렀는데 장식의 한가운데(별채 벽 쪽)로 갔다.
      const g = groundAt(x, y) || (hit.point && roomG.worldToLocal(hit.point.clone()));
      if (g) walkTo(inRoom(g.x, g.z, null));
    } else if (hit.x !== undefined) walkTo(inRoom(hit.x, hit.z, null));
    else if (room.outdoor) {   // 건물 벽·지붕을 누른 것: 누른 자리 밑의 땅(막혔으면 가장 가까운 빈 칸)으로 걷는다. 예전에는 아무 일도 없어 "터치가 먹혔다"
      const g = groundAt(x, y);
      if (g) walkTo(inRoom(g.x, g.z, null));
    }
  }
  // 누른 자리를 지나는 시선이 땅(y = 0)과 만나는 점(방 좌표). 땅 밑을 향하지 않으면 null
  const _gp = new THREE.Plane(new V(0, 1, 0), 0), _gv = new V();
  function groundAt(cx, cy) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    _gp.constant = -roomG.localToWorld(new V(0, 0, 0)).y;
    if (!ray.ray.intersectPlane(_gp, _gv)) return null;
    const p = roomG.worldToLocal(_gv.clone());
    return p.x > -1 && p.x < W + 1 && p.z > -1 && p.z < D + 1 ? p : null;
  }

  // ---------- 길찾기(조감): 누른 곳까지 막힌 것(건물·담·가구)을 돌아서 걷는다 ----------
  // 방을 0.2 m 칸으로 나눠 A*로 찾고, 곧게 갈 수 있는 구간은 이어 붙여 꺾는 점만 남긴다.
  // 물건이면 손이 닿는 칸 아무 데나, 땅이면 누른 자리(막혀 있으면 1.5 m 안의 가장 가까운 빈 칸)가 목표다.
  // 길이 없으면 null: 예전처럼 곧장 걷다가 막히면 멈춘다.
  const boxDist = (b, x, z) => Math.hypot(x - clamp(x, b.min.x, b.max.x), z - clamp(z, b.min.z, b.max.z));
  // A swept disc against room rectangles. Endpoints alone miss rounded corners.
  function clearLine(ax, az, bx, bz, shapes=solids) {
    if(bx<RADIUS || bz<RADIUS || bx>W-RADIUS || bz>D-RADIUS)return false;
    const dx=bx-ax,dz=bz-az,len2=dx*dx+dz*dz;
    if(room?.theme==='10-toudaiki'&&G.Play.cur?.n===7){
      const u=clamp(((2.7-ax)*dx+(2.7-az)*dz)/(len2||1),0,1);
      if(Math.hypot(bx-2.7,bz-2.7)>2.41||Math.hypot(ax+u*dx-2.7,az+u*dz-2.7)<1.95)return false;
    }
    const minX=Math.min(ax,bx),maxX=Math.max(ax,bx),minZ=Math.min(az,bz),maxZ=Math.max(az,bz);
    function cuts(b,r){
      const x0=b.min.x,x1=b.max.x,z0=b.min.z,z1=b.max.z;
      if(maxX<=x0-r||minX>=x1+r||maxZ<=z0-r||minZ>=z1+r)return false;
      if(hitsRect(bx,bz,r,b)||hitsRect(ax,az,r,b))return true;
      if(!len2)return false;
      // A segment entering the box or its side strips crosses an original face axis.
      for(let i=0;i<2;i++){
        const x=(i?x1:x0)-ax,z=(i?z1:z0)-az;
        if(dx!==0){const t=x/dx,y=az+t*dz;if(t>0&&t<1&&y>z0-r&&y<z1+r)return true;}
        if(dz!==0){const t=z/dz,y=ax+t*dx;if(t>0&&t<1&&y>x0-r&&y<x1+r)return true;}
        for(let j=0;j<2;j++){
          const w=(j?z1:z0)-az,u=x*dx+w*dz;
          if(u>0&&u<len2&&(x*dz-w*dx)**2 < r*r*len2)return true;
        }
      }
      return false;
    }
    for(const e of shapes)if(cuts(e.foot||e.box,e.foot?RADIUS:RADIUS-.04))return false;
    for(const b of wallBoxes)if(cuts(b,RADIUS-.02))return false;
    for(const b of voidBoxes)if(cuts(b,RADIUS-.02))return false;
    return true;
  }
  function findPath(t, startX = st.px, startZ = st.py) {
    if(t.e?.behindDoor)return null;
    if(!t.e && clearLine(startX,startZ,t.x,t.z))return [];
    const path = routeGrid(t,startX,startZ,.2,fpMode() ? .82 : REACH*.85);
    if (path) return path;
    // 좁은 통로에서는 격자를 한 번 더 잘게 나누고 손이 닿는 실제 거리까지 허용한다.
    // 큰 야외 맵은 탐색할 칸 수를 제한한다.
    // The seated passenger and the aisle leave a valid centre line only
    // between z=1.251 and 1.270. Sample it without shrinking either body.
    const aisle=obs.active&&room.theme==='15-tomurai'&&G.Play.cur?.n===0;
    const spacing = aisle ? .04 : clamp(Math.sqrt(W*D/120000),.08,.2);
    t.extended = true;
    // 조감에서도 벽난로 선반 안쪽의 작은 물건에는 제자리에서 팔을 뻗는다.
    return routeGrid(t,startX,startZ,spacing,fpMode() ? FP_REACH-.025 : .88);
  }
  function routeGrid(t,startX,startZ,CELL,reach) {
    const nx = Math.max(1, Math.ceil(W / CELL)), nz = Math.max(1, Math.ceil(D / CELL)), N = nx * nz;
    const cx = (k) => ((k % nx) + 0.5) * CELL, cz = (k) => (((k / nx) | 0) + 0.5) * CELL;
    const free = new Int8Array(N).fill(-1);
    const ok = (k) => { if (free[k] < 0) free[k] = blocked(cx(k), cz(k)) ? 0 : 1; return free[k] === 1; };
    const cellOf = (x, z) => clamp(Math.floor(z / CELL), 0, nz - 1) * nx + clamp(Math.floor(x / CELL), 0, nx - 1);
    let goal = -1;
    if (!t.e) {
      const i0 = clamp(Math.floor(t.x / CELL), 0, nx - 1), j0 = clamp(Math.floor(t.z / CELL), 0, nz - 1), R = Math.ceil(1.5 / CELL);
      let best = Infinity;
      for (let j = Math.max(0, j0 - R); j <= Math.min(nz - 1, j0 + R); j++) {
        for (let i = Math.max(0, i0 - R); i <= Math.min(nx - 1, i0 + R); i++) {
          const k = j * nx + i, d = Math.hypot(cx(k) - t.x, cz(k) - t.z);
          if (d < best && ok(k)) { best = d; goal = k; }
        }
      }
      if (goal < 0) return null;
      if (blocked(t.x, t.z)) { t.x = cx(goal); t.z = cz(goal); }   // 누른 자리가 막혀 있으면 가장 가까운 빈 칸으로
    }
    const box = t.e && reachBox(t.e);
    const isGoal = t.e ? (k) => ok(k) && atSpot(t,cx(k),cz(k)) && canReach(t.e,cx(k),cz(k),reach) : (k) => k === goal;
    const h = t.e ? (k) => Math.max(0, boxDist(box, cx(k), cz(k)) - reach) : (k) => Math.hypot(cx(k) - cx(goal), cz(k) - cz(goal));
    let s = cellOf(startX, startZ);
    if (blocked(startX, startZ)) { const q = freeNear(startX, startZ); if (q) s = cellOf(q[0], q[1]); }   // 가구·사람 속에 끼었으면 가장 가까운 빈 자리에서 길을 찾는다(빠져나가는 첫걸음은 1인칭 tick 의 free 가 허용)
    const g = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
    const heap = [];
    const push = (f, k) => {
      heap.push([f, k]);
      for (let i = heap.length - 1; i > 0;) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
    };
    const pop = () => {
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        for (let i = 0; ;) {
          const l = 2 * i + 1, r = l + 1; let m = i;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === i) break;
          [heap[m], heap[i]] = [heap[i], heap[m]]; i = m;
        }
      }
      return top[1];
    };
    g[s] = 0; push(h(s), s);
    let end = -1;
    while (heap.length) {
      const k = pop();
      if (closed[k]) continue;
      closed[k] = 1;
      if (isGoal(k)) { end = k; break; }
      const i = k % nx, j = (k / nx) | 0;
      for (let dj = -1; dj <= 1; dj++) {
        for (let di = -1; di <= 1; di++) {
          if (!di && !dj) continue;
          const ii = i + di, jj = j + dj;
          if (ii < 0 || jj < 0 || ii >= nx || jj >= nz) continue;
          const n = jj * nx + ii;
          if (closed[n] || !ok(n)) continue;
          if (di && dj && (!ok(j * nx + ii) || !ok(jj * nx + i))) continue;   // 모서리를 비스듬히 깎아 지나가지 않게
          const ng = g[k] + (di && dj ? Math.SQRT2 : 1) * CELL;
          if (ng < g[n]) { g[n] = ng; from[n] = k; push(ng + h(n), n); }
        }
      }
    }
    if (end < 0) return null;
    const cells = [];
    for (let k = end; k !== s && k >= 0; k = from[k]) cells.push({ x: cx(k), z: cz(k) });
    cells.reverse();
    if (!t.e && cells.length) cells.pop();   // 땅을 눌렀으면 마지막 칸 대신 누른 자리(target 자체)로 간다
    // 곧게 이어 갈 수 있는 칸은 건너뛰고 꺾는 점만 남긴다
    const out = [];
    let ax = startX, az = startZ;
    for (let i = 0; i < cells.length;) {
      let j = i;
      while (j + 1 < cells.length && clearLine(ax, az, cells[j + 1].x, cells[j + 1].z)) j++;
      if (j === cells.length - 1 && !t.e && clearLine(ax, az, t.x, t.z)) break;   // 남은 길을 곧장 갈 수 있으면 끝까지 바로 간다
      out.push(cells[j]); ax = cells[j].x; az = cells[j].z; i = j + 1;
    }
    return out;
  }
  function walkTo(t) {
    const p = findPath(t);
    if(!p){target=null;return G.UI.toast('길이 막혀 있어요. 가까운 곳을 눌러 보세요.',1600);}
    target=t; stuck=0; t.path=p;
    if (!t.e) { PAN.on=false;showMark(t.x, t.z); }
  }
  // 누른 땅 자리에 작은 금빛 고리를 띄운다(걸어가는 동안 깜박이고, 닿으면 사라진다)
  let mark = null;
  function showMark(x, z) {
    if (!mark) {
      mark = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.19, 32), new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.9, depthWrite: false }));
      mark.rotation.x = -Math.PI / 2; mark.renderOrder = 4;
    }
    if (mark.parent !== roomG) roomG.add(mark);
    mark.position.set(x, 0.04 + (fpMode() ? (room.eye || 1.6)-1.6 : 0), z); mark.material.opacity = 0.9; mark.visible = true;
  }
  function tickMark(dt, time) {
    if (!mark || !mark.visible) return;
    const goal=fpMode()?FP.target:target;
    const point=goal?.mark||(!goal?.e&&goal);
    const on=point && Math.hypot(point.x-mark.position.x, point.z-mark.position.z)<.001;
    if (on) { mark.material.opacity = 0.6 + 0.3 * Math.sin(time / 150); mark.scale.setScalar((fpMode() ? .51 : 1) * (1 + 0.08 * Math.sin(time / 150))); } else {
      mark.material.opacity -= dt * 3;
      if (mark.material.opacity <= 0) mark.visible = false;
    }
  }

  function project(v) {
    const p = v.clone().project(camera);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height, behind: p.z > 1 };
  }
  // Clamping a name below the HUD can put it straight across a witness's
  // eyes in a shallow view. Keep the anchor above the person if possible,
  // otherwise offset the tag beside the head, then below the chin.
  function personTag(e,el,sp,r,hw){
    // At the annex the witness and the door share a single target. The
    // landscape HUD pushes the tag down onto Darzac's hat before the actor
    // finishes loading. Keep that initial label beside the right jamb.
    if(!sp.behind&&e.id==='pdoor'&&room.theme==='01-yellow-room'&&G.Play.cur?.n===1&&
       r.width>r.height&&sp.y<=r.top+el.offsetHeight+104&&sp.x+2*hw+16<r.right){
      sp.x+=hw+16;return;
    }
    if((!e.witnessBox&&e.p.model!=='common:person')||sp.behind)return;
    const box=e.witnessBox||e.box,h=box.max.y-box.min.y;
    if(!(h>0))return;
    const center=e.witnessBox?box.getCenter(new V()):e.center;
    const at=f=>project(roomG.localToWorld(new V(center.x,box.min.y+f*h,center.z)));
    const top=at(1),chin=at(.73);
    if(top.behind||chin.behind||sp.y<=top.y-5||sp.y-el.offsetHeight>chin.y+5)return;
    const gap=Math.max(17,Math.abs(chin.y-top.y)*.51+10);
    const x=(chin.x+top.x)/2;
    if(e.witnessBox&&Math.abs(sp.x-x)>gap+hw)return;
    const right=x+gap+hw,left=x-gap-hw;
    if(right<=r.right-hw)sp.x=right;
    else if(left>=r.left+hw)sp.x=left;
    else sp.y=Math.min(r.bottom-12,Math.max(sp.y,chin.y+el.offsetHeight+8));
  }
  function setHighlight(e, on) { if (e && e.group) e.group.traverse((m) => { if (m.userData.hull) m.material = on ? (m.userData.glow || G.Toon.glowMat) : (m.userData.ink || G.Toon.inkMat); }); }

  // ---------- 매 프레임 ----------
  // 등장인물이 바라볼 곳: 1인칭이면 눈(카메라), 위에서 볼 때는 탐정 머리
  const _npcEye = new THREE.Vector3();
  function npcEye() {
    if (fpMode()) return camera.getWorldPosition(_npcEye);
    if (!token) return null;
    return roomG.localToWorld(_npcEye.copy(token.position).setY(token.position.y + 1.55));
  }
  function fieldLabel(el,txt){
    if(el.textContent===txt)return;
    el.textContent=txt;
    if(obs.active)el.style.fontFamily='"Gowun Batang", Batang, serif';
    G.Typeset?.apply(el);
    if(!obs.active||!txt.includes('('))return;
    // Browsers permit line breaks just before opening parentheses even
    // with keep-all. Preserve both the spoken string and the full word.
    const nodes=Array.from(el.childNodes);
    for(const n of nodes){
      if(n.nodeType!==3||!n.data.includes('('))continue;
      const frag=document.createDocumentFragment();
      for(const word of n.data.split(/(\s+)/)){
        if(!word.includes('(')){frag.append(word);continue}
        const span=document.createElement('span');span.className='ko-group ko-unit';
        span.textContent=word;frag.append(span);
      }
      n.replaceWith(frag);
    }
  }
  // Stack the actual line boxes. Entry captions, held items, and hints can all
  // change height independently of the viewport, including after a font swap.
  function watchFieldHud(){
    const safe=document.createElement('div');
    safe.id='field-safe';safe.setAttribute('aria-hidden','true');
    canvas.parentElement.append(safe);
    const watch=new ResizeObserver(()=>{if(obs.active)layoutFieldHud()});
    for(const el of [safe,$('place-name'),$('play-title')?.parentElement,
      $('btn-menu'),$('screen-play')?.querySelector('.hud-bag'),$('held'),$('todo')]){
      if(el)watch.observe(el);
    }
  }
  function layoutFieldHud(){
    const obstacles=[];
    let y=0;
    const include=node=>{
      if(!node||node.hidden)return;
      const r=node.getBoundingClientRect();
      if(r.width&&r.height){obstacles.push(r);y=Math.max(y,r.bottom)}
    };
    const place=$('place-name');
    include($('btn-menu'));include($('screen-play')?.querySelector('.hud-bag'));
    include(place);
    const title=$('play-title')?.parentElement;
    if(!title?.classList.contains('case-place')||place?.hidden||!place?.classList.contains('show'))include(title);
    for(const node of [$('held'),$('todo')]){
      if(!node||node.hidden)continue;
      if(node.id==='held'){
        const label=node.querySelector('b');
        if(label&&!label.classList.contains('ko-sentence')){
          label.classList.add('ko-sentence');
          G.Typeset?.apply(label);
        }
      }
      const row=Math.ceil(y+6)+'px';
      if(node.style.getPropertyValue('--field-row')!==row)node.style.setProperty('--field-row',row);
      include(node);
    }
    include($('field-stick'));include($('post-guide'));include($('toast'));
    return obstacles;
  }
  // Fit in the intersection of the canvas, its host and the safe area.
  // Try the projected point first. In a crowded corner an earlier tag may
  // also need to move, so solve the visible set together as a last resort.
  const tagBounds=[];
  function fitFieldTag(el,sp,r,host){
    const safe=$('field-safe').getBoundingClientRect();
    const left=Math.max(r.left,host.left,safe.left,0)+8;
    const right=Math.min(r.right,host.right,safe.right,innerWidth)-8;
    const top=Math.max(r.top,host.top,safe.top,0)+6;
    const bottom=Math.min(r.bottom,host.bottom,safe.bottom,innerHeight)-8;
    const hud=layoutFieldHud(),boxes=hud.concat(tagBounds.map(t=>t.box));
    const size=el.getBoundingClientRect();
    const target={el,box:size,x:clamp(sp.x-size.width/2,left,right-size.width),y:clamp(sp.y-size.height,top,bottom-size.height)};
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    const reticle={left:cx-12,right:cx+12,top:cy-12,bottom:cy+12};
    const move=(t,u,v)=>{
      t.el.style.left=(u+t.box.width/2-host.left)+'px';
      t.el.style.top=(v+t.box.height-host.top)+'px';
      t.box=t.el.getBoundingClientRect();
    };
    // For axis-aligned rectangles a free area starts at an edge or an obstacle.
    function options(t,obstacles,gap,pack=false){
      const {width:w,height:h}=t.box;
      const free=(u,v)=>obstacles.every(b=>u+w+gap<=b.left||u-gap>=b.right||
        v+h+gap<=b.top||v-gap>=b.bottom);
      if(!pack&&free(t.x,t.y))return [[t.x,t.y]];
      const xs=new Set(pack?[left,right-w]:[t.x]),ys=new Set(pack?[top,bottom-h]:[t.y]);
      for(const b of obstacles){
        for(const x of [b.left-w-gap,b.right+gap])if(x>=left&&x+w<=right)xs.add(x);
        for(const y of [b.top-h-gap,b.bottom+gap])if(y>=top&&y+h<=bottom)ys.add(y);
      }
      const points=[];
      for(const x of xs)for(const y of ys)if(free(x,y))points.push([x,y,(x-t.x)**2+(y-t.y)**2]);
      return points.sort((a,b)=>a[2]-b[2]);
    }
    const point=options(target,[...boxes,reticle],6)[0]||options(target,boxes,6)[0]||options(target,boxes,1)[0];
    if(point)move(target,...point);
    else{
      // There are at most three locks and one nearby object in the same room.
      const tags=[...tagBounds,target].sort((a,b)=>b.box.width-a.box.width);
      let attempts=0;
      function pack(i,gap){
        if(i===tags.length)return true;
        if(++attempts>250)return false;
        const t=tags[i];
        for(const [x,y] of options(t,hud,gap,true)){
          hud.push({left:x,top:y,right:x+t.box.width,bottom:y+t.box.height});
          const ok=pack(i+1,gap);
          hud.pop();
          if(ok){move(t,x,y);return true}
        }
        return false;
      }
      if(!pack(0,4)&&!pack(0,1))move(target,target.x,target.y);
    }
    tagBounds.push(target);
  }
  function draw(time) {
    if (!room || !renderer) return;
    const dt = lastT ? Math.min(0.1, Math.max(0, (time - lastT) / 1000)) : 0.016;   // 시각이 뒤로 가도(음수) 카메라가 튀지 않게
    lastT = time;
    G.Direction?.frame(dt,time);
    if (fpMode()) drawFp(dt, time); else drawTop(dt, time);
    if (parts.length || entries.some((e) => e.wob || e.slide)) updateParts(dt);
    if (G.Npc3D) G.Npc3D.tick(dt, time, npcEye());   // 등장인물 숨쉬기·깜빡임·쳐다보기
    if (fires.length) tickFires(time);   // 벽난로 불빛 깜박임(불꽃 그림은 셰이더가 스스로 움직인다)
    // 자유 탐색(시험, G.FREE): 가까운 물건의 금빛 테두리·반짝이·이름표 같은 "여기 조사" 안내를 모두 끈다
    const fp=fpMode(), journey=fp?FP.target:target;
    const chosen=G.FREE?null:journey?journey.e:fp?FP.gesture?.entry||null:near===aimE?near:null;
    if(obs.active&&room.theme==='04-injuu'&&G.Play.cur?.n===7){
      const leaf=detailHinge(entries.find(e=>e.id==='hole'));
      if(leaf){
        // Show the interior only during an accepted inspection, without
        // mutating the puzzle flag or the entrance collider.
        const u=chosen?.id==='hole'
          ? journey?ease(clamp((journey.elapsed/journey.duration-.15)/.5,0,1)):1 :0;
        leaf.rotation.y=-1.3*u;
      }
    }
    if(chosen!==hiE){setHighlight(hiE,false);setHighlight(chosen,true);hiE=chosen;}
    for (const e of entries) {
      if (!e.sparkle) continue;
      const lk = lockLive(e);   // 안 푼 자물쇠는 한 번 보았어도 풀 때까지 더 크게 반짝인다
      // Keep existing idle guidance in practice and on requested hints. During
      // an approach, only the selected outline and label should respond.
      const quiet=obs.active&&(journey||FP.gesture||FP.drag||obs.held||e.behindDoor);
      e.sparkle.visible = !quiet && !G.FREE && e.visible && (G.Post?.isCase(G.Play.cur)||G.Play.cur?.themeId==='00-tutorial'||journey?.e===e||st.hints>=2) && (!st.seen[e.id] || lk) && !(fp && FP.ap && FP.ap.e === e);
      e.sparkle.position.set(e.center.x, e.top + (fp ? 0.1 : 0.22) + Math.sin(time / 300 + e.center.x) * 0.03, e.center.z);
      const sz = ((fp ? 0.075 : 0.15) + Math.sin(time / 180 + e.center.z) * (fp ? 0.02 : 0.035)) * (lk ? 1.6 : 1); e.sparkle.scale.set(sz, sz, 1);
    }
    G.Casebook?.frame(G.Play.cur,roomG,camera,time,fp);
    if (heroLight && heroLight.intensity > 0) {   // 손등불: 조감에선 탐정 머리 위, 1인칭에선 눈높이
      if (fp) heroLight.position.copy(camera.position);
      else { heroLight.position.set(token.position.x, token.position.y + 2.4, token.position.z); roomG.localToWorld(heroLight.position); }
    }
    const a=fp?FP.gesture:null;
    const phase=a?clamp((performance.now()-a.start)/Math.max(1,a.duration),0,1):1;
    if(a?.preview&&phase>=1){G.Contact194.end(a);FP.gesture=null;}
    G.Contact194.draw(a&&phase<1&&a.root?.parent&&(a.preview||!G.UI.blocking())?a:null,renderer,scene,camera,phase);

    tagBounds.length=0;
    const lab = $('obj-label');
    if (lab) {
      const moving=(fp?FP.target:target)?.e;
      const canLabel=fp||G.Play.cur?.themeId==='00-tutorial'||near===aimE;
      const shown=journey?(moving?.visible?moving:null):(canLabel&&near?.interactive?near:null);
      lab.classList.toggle('walking',!!moving);
      lab.classList.toggle('inspect-selected',!!(obs.active&&chosen&&shown===chosen));
      if(lab._entry!==shown){
        lab._entry=shown;
        lab.onclick=shown?ev=>{if(!ev.detail&&entries.includes(shown)&&shown.visible)shown.interactive?approachObject(shown,true):goToEntity(shown);}:null;
      }
      const magnifying=a?.style==='trail'&&a.point&&!a.quiet&&phase<1;
      if (shown && !magnifying && !focusE && !G.FREE && !G.UI.blocking()) {
        const sp = project(roomG.localToWorld(new V(shown.center.x, shown.top + (fp ? 0.05 : 0.12), shown.center.z)));
        const r = canvas.getBoundingClientRect();
        const txt = (moving?'› ':'')+nameOf(shown.p);
        fieldLabel(lab,txt);
        lab.hidden = sp.behind;
        if(obs.active&&((shown.def.kind==='hand'&&shown.box.max.y-shown.box.min.y<.16)||
            ['bradshaw','daubrecq-spectacles','benjo-ana','threat-letter','will-copy',
            'glass-shards','hand-axe','hoof-prints','shinbun-shinshi','shinbun-yohaku','bouten-kaidoku'].includes(shown.p.model))){
          const box=shown.box;
          for(const x of [box.min.x,box.max.x])for(const z of [box.min.z,box.max.z]){
            const p=project(roomG.localToWorld(new V(x,box.max.y,z)));
            if(!p.behind)sp.y=Math.min(sp.y,p.y-10);
          }
        }
        // 화면 끝의 물건이어도 이름표가 접히지 않게 이름표 폭의 절반만큼 안으로 당긴다(2026-12-10 시험: "현관/계단/과/자갈/길")
        const hw = Math.min((lab.offsetWidth || 160) / 2 + 8, r.width / 2);
        sp.x = clamp(sp.x, r.left + hw, r.right - hw);
        if (fp) sp.y = clamp(sp.y, r.top + 110, r.bottom - 30); else sp.y = clamp(sp.y, r.top + 96, r.bottom - 10);
        const guide=$('post-guide');
        if (guide && !guide.hidden) sp.y=Math.max(sp.y,guide.getBoundingClientRect().bottom+lab.offsetHeight+6);
        personTag(shown,lab,sp,r,hw);
        // The sloped skylight projects above its centre on approach.
        if(fp && (moving || obs.phase==='opening') && shown.p.model==='lucarne-grille')
          sp.y=Math.min(sp.y,r.top+r.height*.34);
        if(fp){
          const stick=$('field-stick').getBoundingClientRect();
          sp.y=clamp(sp.y, r.top+lab.offsetHeight+8,r.bottom-10);
          if(stick.width&&sp.x-hw < stick.right+6 && sp.y > stick.top-6)sp.y=stick.top-6;
        }
        if(!fp&&token&&shown===aimE&&!sp.behind){
          const foot=project(roomG.localToWorld(token.position.clone()));
          const hat=project(roomG.localToWorld(token.position.clone().add(new V(0,1.93,0))));
          const above=hat.y-Math.max(18,(foot.y-hat.y)*.16);
          if(Math.abs(foot.x-sp.x)<hw+15&&sp.y>above&&sp.y-lab.offsetHeight<foot.y+5){
            const top=r.top+lab.offsetHeight+12;
            if(above>=top)sp.y=above;
            else if(foot.y+lab.offsetHeight+8<r.bottom-15)sp.y=foot.y+lab.offsetHeight+8;
          }
        }
        if(obs.active)fitFieldTag(lab,sp,r,canvas.parentElement.getBoundingClientRect());
        else {lab.style.left=sp.x+'px';lab.style.top=sp.y+'px'}
      } else lab.hidden = true;
    }
    drawLockTags(fp);
    if (focusE) renderLens();
    if (MAG.press) renderMag();
    if (fp) drawReticle();
  }

  // 물건 하나로 가서 조사한다(자물쇠 이름표·"지금 할 일" 줄을 눌렀을 때): 닿으면 바로, 멀면 걸어가서
  function goToEntity(e) {
    if (!room || !e || !e.visible || G.UI.blocking()) return;
    if(e.behindDoor)return G.UI.toast('문이 잠겨 있어 안쪽은 살펴볼 수 없어요.',1600);
    stopApproach();aimE = e;
    if (fpMode()) { fpUse(e); return; }
    target = null;
    if (canReach(e,st.px,st.py,REACH)) { onExamine(e.p); return; }
    const b = reachBox(e);
    walkTo({ x: clamp((b.min.x + b.max.x) / 2, RADIUS + 0.05, W - RADIUS - 0.05), z: clamp((b.min.z + b.max.z) / 2, RADIUS + 0.05, D - RADIUS - 0.05), e });
  }
  // 안 푼 자물쇠 이름표: 자물쇠(답하는 문·사람) 위에 "🔒 이름"을 늘 띄운다. 단서를 충분히 본 뒤(풀 준비)에는 금빛으로 숨쉰다.
  // 누르면 그리로 걸어가 조사한다. 2026-12-10 시험: 자물쇠(별채 현관문)가 어디인지 몰라 힌트 3과 정답 창까지 열었다.
  function drawLockTags(fp) {
    const host = canvas && canvas.parentElement;
    if (!host) return;
    const r = canvas.getBoundingClientRect(), hr = host.getBoundingClientRect();
    const show = !G.FREE && !focusE && !G.UI.blocking() && !(obs.active&&(FP.target||FP.gesture||FP.drag));
    entries.forEach((e) => {
      if (!e.p.lock) return;
      let el = lockTags.get(e);
      const live = show && (G.Play.cur?.themeId === '00-tutorial' || (st.hints>=2 && st.seen[e.id])) && lockLive(e) && (!e.p.lock.need||G.Play.lockReady(e.p)) && e !== near && e !== (fp?FP.target:target)?.e;
      if (!live||e.behindDoor) { if (el) el.hidden = true; return; }
      // Keep the next exercise's lock off the current subject (the office
      // desk tag can otherwise look like a second label on the clock).
      if(obs.coached&&obs.coached!==e.id&&$('post-guide')?.hidden===false){if(el)el.hidden=true;return}
      if (fp && Math.hypot(e.center.x - FP.stand.x, e.center.z - FP.stand.z) > 8) { if (el) el.hidden = true; return; }
      if(obs.active&&!canReach(e,FP.stand.x,FP.stand.z,Infinity)){if(el)el.hidden=true;return}
      const sp = project(roomG.localToWorld(new V(e.center.x, e.top + (fp ? 0.08 : 0.5), e.center.z)));
      if (sp.behind || sp.x < r.left - 20 || sp.x > r.right + 20 || sp.y < r.top || sp.y > r.bottom) { if (el) el.hidden = true; return; }
      if (!el) {
        el = document.createElement('button');
        el.type = 'button'; el.className = 'lock-tag';
        el._entry=e;
        el.addEventListener('click', ev=>{if(!ev.detail&&entries.includes(e)&&e.visible)approachObject(e,true)});
        host.appendChild(el); lockTags.set(e, el);
      }
      const txt = `🔒 ${nameOf(e.p)}`;
      fieldLabel(el,txt);
      el.classList.toggle('ready', !!(G.Play && G.Play.lockReady && G.Play.lockReady(e.p)));
      el.hidden = false;
      const hw=Math.min(r.width*.5,el.offsetWidth*.5+8);
      sp.x=clamp(sp.x,r.left+hw,r.right-hw);
      sp.y=clamp(sp.y,r.top+120,r.bottom-40);
      personTag(e,el,sp,r,hw);
      if(fp){
        const stick=$('field-stick').getBoundingClientRect();
        sp.y=clamp(sp.y,r.top+el.offsetHeight+8,r.bottom-10);
        if(stick.width&&sp.x-hw < stick.right+6 && sp.y > stick.top-6)sp.y=stick.top-6;
      }
      if(obs.active)fitFieldTag(el,sp,r,hr);
      else {el.style.left = `${sp.x-hr.left}px`;el.style.top = `${sp.y-hr.top}px`}
    });
  }

  // 조감: 말이 걷고, 카메라는 화면 가운데 영역(TOP.follow)을 벗어날 때만 따라간다.
  function drawTop(dt, time = 0) {
    const body = token.userData.body;
    const dx = st.px - lastX, dz = st.py - lastZ, step = Math.hypot(dx, dz);
    token.position.set(st.px, 0, st.py);
    if (step > 1e-4) {
      faceToken(dx, dz); tokDir = [dx, dz];
      walkT += step * 7.5; walkAmp = Math.min(1,walkAmp+dt*12);
    } else walkAmp *= Math.exp(-13*dt);
    const k = clamp(camD / 14, 1, 1.3), u = token.userData;
    if (u.vrm) {
      let d = u.yawT - u.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); u.yaw += d * (1-Math.exp(-11*dt));
      token.rotation.y = u.yaw;
      body.position.y = (1 - Math.abs(Math.sin(walkT))) * 0.025 * walkAmp;
      G.Hero3D.pose(dt, walkT, walkAmp, time / 1000);
    } else body.position.y = Math.abs(Math.sin(walkT)) * 0.05 * walkAmp;   // 멀리서 볼 때도 탐정이 묻히지 않게(조금만 키운다)
    if (u.sp) { u.sp.scale.set(u.H / 2 * k * u.flip, u.H * k, 1); u.sp.material.rotation = Math.sin(walkT) * 0.04 * walkAmp; } else token.scale.setScalar(k);
    lastX = st.px; lastZ = st.py;

    const garden = G.Artisan?.garden(room);
    const frame = shot?.angle > 0 ? shot : null;
    // Keep the driver below the lintel when a shallow viewport sees
    // the train from further back. Ease into the wider lens on tablets.
    const blend = clamp((camera.aspect-1)*1.8,0,1);
    ELEV = ((frame ? lerp(frame.angle,frame.wideAngle ?? frame.angle,blend) : garden ? 32 : room.buildings?.length && camera.aspect < 1 ? 34 : TOP.elev) * Math.PI) / 180;
    const tanV = Math.tan((camera.fov * Math.PI) / 360), asp = camera.aspect, se = Math.sin(ELEV), ce = Math.cos(ELEV);
    const c = Math.abs(Math.cos(viewAng)), s = Math.abs(Math.sin(viewAng));
    const ew = c * W + s * D, ed = s * W + c * D;
    // 가까이 볼 때의 거리: 짧은 변이 약 (half×2) m. 세로로 좁은 화면은 너비를 다 맞추면 너무 멀어져 탐정이 콩알만 해지므로 너비는 0.75 비율까지만 맞춘다
    const wide = lerp(1,frame?.wide ?? 1,blend);
    const close = (asp < 1 ? TOP.halfPortrait : TOP.half*wide) / Math.min(tanV * Math.max(asp, 0.75), tanV / se);
    const fit = Math.max((ew / 2 + 0.8) / (tanV * asp), ((ed / 2 + 0.8) * se) / tanV);    // 방 전체가 보이는 거리
    const framing=garden&&asp<1 ? zoom*(.52+.48*zoom) : room.buildings?.length&&asp<1 ? zoom+.045*(1-zoom) : zoom;
    const want = lerp(close, Math.max(close, fit), framing);
    camD = first ? want : camD + (want - camD) * (1 - Math.exp(-dt * 6));
    if (garden && scene.fog) {
      scene.fog.near = camD + 1;
      scene.fog.far = camD + 16;
    }
    const hw = camD * tanV * asp, hd = (camD * tanV) / se;
    const pw = roomG.localToWorld(new V(st.px, 0, st.py));
    let gx = first ? pw.x : camT.x, gz = first ? pw.z : camT.z;
    const restoring=first&&Array.isArray(st.viewCenter)&&st.viewCenter.length===2&&st.viewCenter.every(Number.isFinite);
    if(restoring){[gx,gz]=st.viewCenter}
    else if(first && PAN.on){gx=PAN.x;gz=PAN.z}
    else if(first && frame){gx+=hw*frame.pan*.01;gz+=hd*frame.depth*.01}
    if (PAN.on && !first) {
      // 손으로 옮겨 둔 지도: 그 자리에 머문다. 걷는 탐정이 화면 가장자리에 닿아 바깥쪽으로 가면 그만큼만 밀어 준다
      // (화면 밖에 있던 탐정은 들어올 때까지 기다린다. 아래쪽은 원근으로 땅이 덜 보이고 조사 단추가 있어 더 일찍 민다).
      gx = PAN.x; gz = PAN.z;
      const mvx = pw.x - PAN.px, mvz = pw.z - PAN.pz, ml = Math.hypot(mvx, mvz), ox = pw.x - gx, oz = pw.z - gz;
      if (!PAN.drag && ml > 1e-4 && Math.abs(ox) <= hw && Math.abs(oz) <= hd) {
        // 그 쪽으로 분명히 걸어갈 때만(걸음 방향의 30% 넘게) 민다. 옆으로 걷다 조금 비끼는 것으로는 밀지 않는다
        const ux = mvx / ml, uz = mvz / ml, ex = hw * 0.8, up = hd * 0.75, down = hd * 0.5;
        if (ox > ex && ux > 0.3) gx = pw.x - ex; else if (ox < -ex && ux < -0.3) gx = pw.x + ex;
        if (oz > down && uz > 0.3) gz = pw.z - down; else if (oz < -up && uz < -0.3) gz = pw.z + up;
      }
    } else if (!PAN.on&&!restoring) {
      const zx = hw * TOP.follow, zz = hd * TOP.follow;   // 탐정이 화면 가운데 이 비율 밖으로 나가면 카메라가 따라간다
      if (pw.x - gx > zx) gx = pw.x - zx; if (gx - pw.x > zx) gx = pw.x + zx;
      if (pw.z - gz > zz) gz = pw.z - zz; if (gz - pw.z > zz) gz = pw.z + zz;
    }
    PAN.px = pw.x; PAN.pz = pw.z;
    // 방 밖을 너무 많이 비추지 않게 붙잡되, 화면 아래쪽(+z)은 조작 버튼에 말이 가리지 않게 조금 더 내려 준다
    const fitc = (v, half, size, more = 0) => { const lo = -size / 2 + half - 1, hi = size / 2 - half + 1 + more; return lo > hi ? (lo + hi) / 2 : clamp(v, lo, hi); };
    gx = fitc(gx, hw, ew); gz = fitc(gz, hd, ed, hd * (garden&&asp<1 ? .17 : .35));
    // In shallow rooms a strict floor fit puts the character behind the
    // upper HUD. Avoid that first-view trap without overriding manual pans.
    if(frame && !PAN.on){
      gx=clamp(gx,pw.x-.58*hw,pw.x+.58*hw);
      gz=clamp(gz,pw.z-.42*hd,pw.z+.40*hd);
    }
    if (PAN.on) { PAN.x = gx; PAN.z = gz; }   // 방 끝 너머로 끈 만큼은 쌓이지 않게
    if(PAN.on){
      if(st.viewPan?.[0]!==gx||st.viewPan?.[1]!==gz)st.viewPan=[gx,gz];
    }else if(st.viewPan)delete st.viewPan;
    st.viewZoom=zoom;
    if (first || PAN.drag) camT.set(gx, TOP.lookY, gz);   // 끄는 동안은 손가락에 바로 붙는다
    else { const k = 1 - Math.exp(-dt * 6); camT.x += (gx - camT.x) * k; camT.z += (gz - camT.z) * k; }
    // Save the actual eased position, not a future point on a walking path.
    if(step>1e-4||PAN.on||restoring||Array.isArray(st.viewCenter)){
      if(!Array.isArray(st.viewCenter))st.viewCenter=[];
      st.viewCenter[0]=camT.x;st.viewCenter[1]=camT.z;
    }
    tickMark(dt, time);
    camT.y = TOP.lookY;
    const entering=first; first=false;
    camera.position.set(camT.x, camT.y + se * camD, camT.z + ce * camD);
    camera.lookAt(camT);
    if (pendFace) {   // 1인칭에서 막 돌아왔으면 말을 보던 쪽으로 돌려 세운다(카메라를 놓은 뒤라야 그림 말의 앞뒤가 맞다)
      const [fx, fz] = pendFace, u = token.userData; pendFace = null; tokDir = [fx, fz];
      faceToken(fx, fz);
      if (u.vrm) { u.yaw = u.yawT; token.rotation.y = u.yaw; }
    }
    fadeOccluders(dt,entering);
  }

  // 1인칭: 서 있는 자리의 방향(yaw, pitch)과 다가간 자리를 섞는다.
  const _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');
  function drawFp(dt, time) {
    tickMark(dt,time);
    const k = 1 - Math.exp(-dt * 9);
    if (!FP.drag) { FP.yaw += (FP.yawT - FP.yaw) * k; if (!obs.home&&st.yaw !== FP.yawT) st.yaw = FP.yawT; }
    FP.pitch += (FP.pitchT - FP.pitch) * k;
    if(!obs.home)st.viewPitch=FP.pitchT;
    FP.blend = clamp(FP.blend + (FP.ap ? 1 : -1) * dt / 0.55, 0, 1);
    if (FP.ap) { const k2 = 1 - Math.exp(-dt * 7); FP.apPos.lerp(FP.ap.pos, k2); FP.apQuat.slerp(FP.ap.quat, k2); }
    const b = ease(FP.blend);
    const sw = roomG.localToWorld(FP.stand.clone().setY(FP.stand.y - Math.sin(FP.walkT * 2) * 0.012 * FP.walkAmp));
    _q.setFromEuler(_e.set(FP.pitch, FP.yaw, 0, 'YXZ'));
    camera.position.lerpVectors(sw, FP.apPos, b);
    camera.quaternion.copy(_q).slerp(FP.apQuat, b);
    camera.updateMatrixWorld();
    // 겨냥: 마우스가 있으면 마우스 아래, 없으면(터치) 화면 가운데
    if (time - FP.pickAt > 90) {
      FP.pickAt = time;
      const r = canvas.getBoundingClientRect();
      const pt = FP.mouse && !FP.drag ? FP.mouse : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      const hit = G.UI.blocking() || FP.drag || (FP.blend > 0.02 && FP.blend < 0.98) ? {} : pickAt(pt.x, pt.y);
      near = hit.e && !hit.e.p.finish ? hit.e : (FP.ap && hit.e === FP.ap.e ? hit.e : null);
      if(obs.active&&near&&!canReach(near,FP.stand.x,FP.stand.z,Infinity))near=null;
      if(!FP.target&&aimE?.visible&&canReach(aimE,FP.stand.x,FP.stand.z,FP_REACH))near=aimE;
      // 책상 앞에서는 시선 정중앙의 먼 의자보다 바로 아래의 책상이 우선이다.
      if (!obs.active&&!near?.interactive && !G.UI.blocking() && !FP.drag && !FP.mouse && !FP.ap) {
        const lower = pickAt(pt.x, pt.y + r.height * .21).e;
        if (lower?.interactive && fpDist(lower) <= FP_REACH) near = lower;
      }
    }
  }

  // Sample only the already visible frame. No ray through foreground props.
  function drawReticle(){
    if(!hctx)return;
    const x=hctx,Wp=hands.width,Hp=hands.height;
    const dpr=Wp/Math.max(1,hands.clientWidth||Wp);
    x.clearRect(0,0,Wp,Hp);
    if(obs.active&&FP.target?.shade>0){
      x.fillStyle='rgba(17,14,12,'+FP.target.shade+')';x.fillRect(0,0,Wp,Hp);
      return;
    }
    if(obs.active&&(FP.target||FP.drag||obs.held))return;
    const a=FP.gesture;
    if(a){
      if(a.style==='trail'&&!a.quiet&&a.point&&!G.UI.blocking()){
        const t=clamp((performance.now()-a.start)/a.duration,0,1);
        const q=project(a.point),r=hands.getBoundingClientRect();
        const cx=(q.x-r.left)*dpr,cy=(q.y-r.top)*dpr;
        const radius=Math.min(53*dpr,.145*Wp,.16*Hp)*Math.min(1,t*5,(1-t)*5);
        if(!q.behind&&radius>1&&cx>=0&&cy>=0&&cx<=Wp&&cy<=Hp){
          x.save();
          x.beginPath();x.arc(cx,cy,radius,0,Math.PI*2);
          x.clip();x.globalAlpha=Math.min(1,6*t,6*(1-t));
          x.drawImage(canvas,-.6*cx,-.6*cy,1.6*Wp,1.6*Hp);
          x.strokeStyle='rgba(58,32,16,.85)';x.lineWidth=5*dpr;x.stroke();
          x.strokeStyle='#f2cf88';x.lineWidth=2.8*dpr;x.stroke();
          x.restore();
        }
      }
      return;
    }
    // 겨냥 고리(터치·키보드는 화면 가운데를 겨냥한다)
    if (!FP.mouse && !FP.ap && !G.UI.blocking() && !MAG.press) {
      const hot = near && !G.FREE;   // 자유 탐색(시험): 겨냥 고리가 물건 위에서 빛나지 않는다
      x.lineWidth = 2 * dpr; x.strokeStyle = hot ? '#e3b55c' : 'rgba(235,228,210,.6)';
      x.beginPath(); x.arc(Wp / 2, Hp / 2, (hot ? 8 : 5) * dpr, 0, Math.PI * 2); x.stroke();
    }
  }

  // 카메라와 말 사이를 가리는 큰 소품(나무, 장롱, 기둥)은 반투명하게 비친다.
  // 높은 소품(키 3 m 이상, 다리·나무) 밑도 가림으로 본다: 말이 그 발자국 안에 들어가거나, 가까이(손 닿는 거리의 두 배 안,
  // 또는 들여다보는 중) 있는 단서 소품이 그 밑에 있고 카메라에서 그 소품까지 그 상자를 지나면 비친다(陸橋 밑의 巡査 등).
  const occRay = new THREE.Ray(), occRay2 = new THREE.Ray();
  const OVER_TOP = 3.0, OVER_GAP = 1.5;
  const insideXZ = (b, x, z) => x > b.min.x + 0.05 && x < b.max.x - 0.05 && z > b.min.z + 0.05 && z < b.max.z - 0.05;
  // 가린 물체만 임시 재질로 그린다. 유리·창살과 숨겨 둔 선의 원래 상태를 보존한다.
  const fades=new WeakMap();
  function releaseFade(group){
    const state=fades.get(group);
    if(!state)return;
    for(const [m,base] of state.meshes)m.material=base;
    for(const [m,visible] of state.edges)m.visible=visible;
    for(const copy of state.materials.values())copy.dispose();
    fades.delete(group);
  }
  function fadeObject(e,want,dt,first){
    if(!e.faded&&want===1)return;
    const g=e.group;
    let state=fades.get(g);
    if(!state){
      state={materials:new Map(),meshes:[],edges:[]};
      const tint=mat=>{
        if(!state.materials.has(mat)){
          const copy=mat.clone();copy.transparent=true;copy.depthWrite=false;
          state.materials.set(mat,copy);
        }
        return state.materials.get(mat);
      };
      e.canopy=false;
      g.traverse(m=>{if(m.userData.canopy)e.canopy=true});
      g.traverse(m=>{
        if(!m.isMesh&&!m.isLineSegments)return;
        const edge=m.userData.hull||m.isLineSegments;
        if(e.canopy&&!(edge?m.parent:m)?.userData.canopy)return;
        if(edge)state.edges.push([m,m.visible]);
        else state.meshes.push([m,m.material,Array.isArray(m.material)?m.material.map(tint):tint(m.material)]);
      });
      fades.set(g,state);
    }
    if(!e.faded){
      for(const row of state.edges)row[1]=row[0].visible;
      for(const [m,,tinted] of state.meshes)m.material=tinted;
      e.faded=true;
    }
    const f=first?want:want+(e.fade-want)*Math.exp(-dt*15);
    e.fade=Math.abs(f-want)<.004?want:f;
    for(const [m,visible] of state.edges)m.visible=visible&&e.fade>.9;
    if(e.fade===1){
      for(const [m,base] of state.meshes)m.material=base;
      e.faded=false;
    }else{
      for(const [base,copy] of state.materials){
        copy.opacity=base.opacity*e.fade;
        // A fixed cutout threshold would abruptly remove the entire crown.
        if(base.userData?.sprigs) {
          copy.opacity=Math.pow(e.fade,.69);
          copy.alphaTest=base.alphaTest*copy.opacity;
        }
      }
    }
  }
  function fadeOccluders(dt,first) {
    const head = roomG.localToWorld(new V(st.px, 0.45, st.py));
    const to = head.clone().sub(camera.position); const len = to.length(); to.normalize();
    occRay.set(camera.position, to);
    const hitP = new V(), aim = new V();
    const close = entries.filter((t) => t.visible && t.interactive && !t.p.finish && (t === focusE || t===target?.e || dist(t) < REACH * 2));
    const under = (e) => {
      // A roof bay can cross the character's shoulders while the centre
      // ray falls in the narrow seam between two adjacent rafters.
      if(e.p.model==='yaneura-bay' && e.box && hitsRect(st.px,st.py,.30,e.box))return true;
      if (!e.box || e.top < OVER_TOP) return false;
      if (insideXZ(e.box, st.px, st.py)) return true;
      for (const t of close) {
        if(t===e)continue;
        const tracking=t===target?.e||t===focusE;
        if(!tracking&&(e.top-t.top<OVER_GAP||!insideXZ(e.box,t.center.x,t.center.z)))continue;
        if(tracking&&e.interactive&&!e.canopy)continue;
        roomG.localToWorld(aim.copy(t.center));
        const l2 = aim.distanceTo(camera.position);
        occRay2.set(camera.position, aim.sub(camera.position).normalize());
        if (occRay2.intersectBox(e.wbox, hitP) && hitP.distanceTo(camera.position) < l2 - 0.25) return true;
      }
      return false;
    };
    for (const e of entries.concat(bldgs)) {
      if (!e.group || !e.visible || e.p.finish || e.top < 1.5) continue;
      let want = 1;
      // 나무 밑에 선 경우처럼 말 위를 덮는 것도 가림으로 본다
      if ((occRay.intersectBox(e.wbox, hitP) && hitP.distanceTo(camera.position) < len - 0.25) || under(e)) want = 0.12;
      fadeObject(e,want,dt,first);
    }
  }

  const nameOf = (p) => {
    if (p.name) return p.name;
    const def = G.PropLib.get(modelId(p.model));
    return def ? def.name.replace(/\(.*$/, '').trim() : p.model;
  };

  // ---------- 손전등 원(조사할 때 확대) ----------
  // Small, isolated renders of journalled objects. Share geometry with the room,
  // never move its objects, change their materials or allocate another GL context.
  const prints = new Map();
  // 등장인물(MToon, 빛 받는 ShaderMaterial)은 재질의 빛 uniform 을 renderer 끼리 같이 쓴다. 사진을 lensRenderer·사진용 빛으로 찍으면
  // uniform 이 사진 장면의 빛 배열을 가리키는데, 방 renderer 는 자기 빛 구성이 그대로라 다시 걸지 않아 다음 프레임에
  // 'shadowBias' 오류로 그리기가 멈춘다(탐정 모델의 Hero3D.fresh 와 같은 문제, 12-15 사진 보드 교차검증) → 찍은 뒤 두 renderer 모두 다시 걸게 한다.
  function relight(root){root.traverse(o=>[].concat(o.material||[]).forEach(m=>{if(m&&m.lights)[renderer,lensRenderer].forEach(x=>{if(x)x.properties.get(m).lightsStateVersion=-1;});}));}
  function evidencePhoto(id) {
    const e=entries.find(o=>o.id===id);
    if(!e?.group || !lensRenderer || !room || !e.center)return '';
    const key=JSON.stringify([room.theme,room.n,room.title,id,e.p.model,e.key,!!e.group.userData.npc]);
    if(prints.has(key))return prints.get(key);
    const r=lensRenderer,cv=r.domElement;
    if(cv.width<16||cv.height<16||r.getContext().isContextLost())return '';
    const stage=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.001,1000);
    const sun=new THREE.DirectionalLight(0xffefda,.73);
    sun.position.set(3,6,5);
    stage.add(sun,new THREE.HemisphereLight(0xc4d3ea,0x493831,.68));
    const flat=e.def.kind!=='wall'&&e.box.max.y-e.box.min.y<.16;
    stage.background=new THREE.Color(flat?0xd6b98c:0x786854);
    const inv=new THREE.Matrix4();
    e.group.updateWorldMatrix(true,true);
    inv.copy(e.group.matrixWorld).invert();
    const box=new THREE.Box3();
    function visit(node){
      if(node!==e.group&&!node.visible)return;
      if(node.isMesh&&!node.userData.npcBox&&!node.userData.hull&&(!node.userData.noMeasure||node.userData.portrait)){
        const mesh=new THREE.Mesh(node.geometry,node.material);
        mesh.matrixAutoUpdate=false;
        mesh.matrix.multiplyMatrices(inv,node.matrixWorld);
        if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
        box.union(mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrix));
        stage.add(mesh);
      }
      for(const child of node.children)visit(child);
    }
    try{
      const person=e.group.userData.npc;
      if(person){
        // Skinning needs the original skeleton and parent transforms.
        stage.children.push(person.model);
        const height=person.s.height||1.7;
        const from=e.group.localToWorld(new V(0,height*.835,0));
        cam.position.copy(e.group.localToWorld(new V(.18,height*.85,3)));
        cam.lookAt(from);
        const width=height*.31;
        cam.left=cam.bottom=-width;cam.right=cam.top=width;
        cam.updateProjectionMatrix();
        sun.position.copy(cam.position).sub(from).add(new V(-1,1,0));
        r.render(stage,cam);
      }else{
      visit(e.group);
      if(box.isEmpty())return '';
      const center=box.getCenter(new V()),size=box.getSize(new V());
      let axis=flat?new V(.08,1,.13):e.def.kind==='wall'?new V(.1,.1,1):new V(.38,.48,1);
      const boot=e.p.model.endsWith('boot-prints');
      if(boot){
        center.z+=e.id==='pin'?-.4:.4;
        axis=new V(0,1,.02);
        cam.up.set(e.id==='pin'?-.55:.55,0,-1);
      }
      cam.position.copy(center).addScaledVector(axis.normalize(),Math.max(5,size.length()*2));
      cam.lookAt(center);cam.updateMatrixWorld();
      const rect=box.clone().applyMatrix4(cam.matrixWorldInverse).getSize(new V());
      const span=boot ? .37 : Math.max(rect.x,rect.y*1.5,.01)*.56;
      cam.left=cam.bottom=-span;cam.right=cam.top=span;cam.updateProjectionMatrix();
      r.render(stage,cam);
      }
      const out=document.createElement('canvas');out.width=300;out.height=200;
      const g=out.getContext('2d');
      g.drawImage(cv,0,cv.height/6,cv.width,cv.height*2/3,0,0,300,200);
      const light=g.createRadialGradient(147,88,36,148,90,188);
      light.addColorStop(0,'rgba(255,234,180,.03)');light.addColorStop(1,'rgba(31,15,9,.47)');
      g.fillStyle=light;g.fillRect(0,0,300,200);
      const url=out.toDataURL('image/jpeg',.86);
      if(prints.size>=96)prints.delete(prints.keys().next().value);
      prints.set(key,url);
      return url;
    }catch(err){console.warn('Evidence photograph',id,err);return '';}
    finally{if(e.group.userData.npc)relight(e.group.userData.npc.model);}
  }


  // Keep the viewing point on the room side of the enclosing walls/ceiling.
  // A lens on a tall door may otherwise be in the next room. Widen it only
  // when moving the eye closer, so the subject keeps its original framing.
  function frameLens(eye, aim) {
    const span=eye.distanceTo(aim);
    if(fpMode()&&!room.outdoor){
      const local=roomG.worldToLocal(eye), h=room.height||2.8;
      local.set(clamp(local.x,.16,W-.16),clamp(local.y,.13,h-.19),clamp(local.z,.16,D-.16));
      roomG.localToWorld(local);
    }
    const dist=Math.max(.05,eye.distanceTo(aim));
    const fov=clamp(360/Math.PI*Math.atan(Math.tan(Math.PI/12)*span/dist),30,68);
    if(Math.abs(lensCam.fov-fov)>.001){lensCam.fov=fov;lensCam.updateProjectionMatrix()}
    lensCam.userData.aim=aim;
    lensCam.position.copy(eye);
    lensCam.lookAt(aim);
  }
  function focus(p) {
    const e = entries.find((x) => x.p === p || (p && p._id && x.id === p._id));
    if (!e || !lensRenderer) return;
    if (MAG.press) magEnd(false);
    if (lensRenderer.domElement.parentNode !== $('lens')) $('lens').appendChild(lensRenderer.domElement);   // 돋보기 렌즈에 빌려 줬던 캔버스를 되찾는다
    focusE = e;
    G.Macro?.apply(e.group,e.p.model);
    $('lens').hidden = false; $('lens-line').hidden = false;
    const lc0 = $('lens-canvas'); if (lc0) lc0.style.display = 'none';
    lensRenderer.domElement.style.display = 'block';
    resize();
    const size = e.box.getSize(new V());
    let sMax = Math.max(size.x, size.y * 0.9, size.z, 0.12);
    // 바닥에 길게 난 자국(발자국 줄 3 m 등)은 한가운데 1.2 m 남짓만 당겨 본다. 2026-12-10 시험: 5 m 밖에서 비춰 원 안이 탐정 등판으로 찼다
    if (e.def.kind !== 'wall' && size.y < 0.15) sMax = Math.min(sMax, 0.9);
    const d = 0.35 + sMax * 1.6;
    const cw = roomG.localToWorld(e.center.clone());
    // Match the recorded portrait, facing the person in their local frame.
    // The old high, fixed world angle could see only the ceiling or their back.
    if (e.group.userData.npc && e.p.model==='common:person') {
      const h=e.group.userData.npc.s?.height||1.7;
      return frameLens(e.group.localToWorld(new V(.11,h*.85,h*.88)),
        e.group.localToWorld(new V(0,h*.82,0)));
    }
    // The broken leaf is almost perpendicular to its frame. Its box centre
    // points through the doorway. Look across the edge of the leaf instead.
    if (e.p.model==='bedroom-door' && e.p.opts?.broken) {
      return frameLens(e.group.localToWorld(new V(.46,1.15,1.31)),
        e.group.localToWorld(new V(-.35,.965,.796)));
    }
    let dirW;
    if (e.def.kind === 'wall') {
      const n = new V(0, 0, 1).applyAxisAngle(UP, ((e.p.rot || 0) * Math.PI) / 180).applyAxisAngle(UP, viewAng);
      dirW = n.add(new V(0.06, 0.28, 0)).normalize();
    } else dirW = new V(0.15, 1.0, 0.9).normalize();
    // Frame the surface described in the case notes, using prop-local coordinates.
    if (e.p.model === "library-table" || e.p.model === "shaft-cage") {
      const table = e.p.model === "library-table";
      const target = e.group.localToWorld(table ? new V(1.08,.766,.08) : new V(0,3.405,1.97));
      const eye = e.group.localToWorld(table ? new V(1.15,2.24,.50) : new V(.06,3.28,5.22));
      return frameLens(eye,target);
    }
    frameLens(cw.clone().addScaledVector(dirW,d),cw);
  }
  function unfocus() {
    if(obs.phase==='reading')queueMicrotask(settleInspection);
    G.Macro?.clear();
    focusE = null;
    if ($('lens')) { $('lens').hidden = true; $('lens-line').hidden = true; }
    if (lensRenderer && !(MAG.el && lensRenderer.domElement.parentNode === MAG.el)) lensRenderer.domElement.style.display = 'none';
    const lc0 = $('lens-canvas'); if (lc0) lc0.style.display = '';
  }
  function renderLens() {
    // 돋보기 원은 단서만 비춘다: 탐정(조감의 말)과, 원과 단서 사이를 가리는 큰 소품·건물은 원을 그리는 동안만 숨긴다
    const tv = token.visible; token.visible = false;
    const hid = [];
    if (focusE.center) {
      const cw = lensCam.userData.aim || roomG.localToWorld(focusE.center.clone()), dir = cw.clone().sub(lensCam.position), len = dir.length();
      occRay.set(lensCam.position, dir.normalize());
      const hp = new V();
      for (const o of entries.concat(bldgs)) {
        if (o === focusE || !o.group || !o.group.visible || !o.wbox) continue;
        if (o.wbox.containsPoint(cw)) continue;
        if (occRay.intersectBox(o.wbox, hp) && hp.distanceTo(lensCam.position) < len - 0.15) { o.group.visible = false; hid.push(o); }
      }
    }
    try { lensRenderer.render(scene, lensCam); }
    finally {
      hid.forEach((o) => { o.group.visible = true; });
      token.visible = tv;
    }
    const lens = $('lens').getBoundingClientRect();
    const cxl = lens.left + lens.width / 2, cyl = lens.top + lens.height / 2, r = lens.width / 2;
    const tp = project(roomG.localToWorld(focusE.center.clone()));
    const ang = Math.atan2(tp.y - cyl, tp.x - cxl);
    const line = $('lens-line');
    const ln = line.querySelector('line'), ci = line.querySelector('circle');
    ln.setAttribute('x1', cxl + Math.cos(ang) * r); ln.setAttribute('y1', cyl + Math.sin(ang) * r);
    ln.setAttribute('x2', tp.x); ln.setAttribute('y2', tp.y);
    ci.setAttribute('cx', tp.x); ci.setAttribute('cy', tp.y);
    line.style.opacity = !tp.behind && Math.hypot(tp.x - cxl, tp.y - cyl) > r + 6 ? 1 : 0;
  }

  // ---------- 자유 탐색(시험, G.FREE): 돋보기 ----------
  // 돋보기 모드에서 화면을 누르고 있으면 손가락 밑 자리를 약 2.5배로 당겨 본 둥근 렌즈가 따라온다(터치는 손가락에 가리지 않게 위로).
  // 렌즈 가운데에 단서 소품이 있으면 렌즈 안에서만 금빛 테두리로 또렷해지고, 손을 떼면 조사한다. 없으면 렌즈만 닫힌다(글 없음).
  // 그리는 곳은 조사 확대(focus)의 lensRenderer 캔버스를 빌려 쓴다(WebGL 문맥을 하나 더 만들지 않는다).
  const MAG_ZOOM = 2.5;
  const MAG = { on: false, press: null, el: null, cam: null, hit: null, size: 0, x: 0, y: 0, pickAt: 0 };
  function magEl() {
    if (MAG.el) return MAG.el;
    const el = document.createElement('div');
    el.id = 'mag-lens'; el.hidden = true;
    el.innerHTML = '<i class="mag-aim"></i>';
    document.body.appendChild(el);
    MAG.el = el;
    MAG.cam = new THREE.PerspectiveCamera(20, 1, 0.05, 300);
    return el;
  }
  function magSet(on) {
    MAG.on = !!on && !!lensRenderer;
    if (!MAG.on && MAG.press) magEnd(false);
    document.body.classList.toggle('mag-mode', MAG.on);
    const b = $('btn-mag');
    if (b) { b.classList.toggle('on', MAG.on); b.setAttribute('aria-pressed', MAG.on ? 'true' : 'false'); }
    return MAG.on;
  }
  function magStart(e) {
    const el = magEl();
    MAG.press = { id: e.pointerId, touch: e.pointerType !== 'mouse' };
    const s = Math.round(clamp(window.innerHeight * 0.38, 140, 460));
    MAG.size = s;
    el.style.width = el.style.height = s + 'px';
    const c = lensRenderer.domElement;
    if (c.parentNode !== el) el.insertBefore(c, el.firstChild);
    c.style.display = 'block';
    el.hidden = false;
    lensRenderer.setSize(s, s, false);
    MAG.pickAt = 0;
    magMove(e.clientX, e.clientY);
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* 이미 놓았다 */ }
  }
  function magMove(x, y) {
    if (!MAG.press) return;
    MAG.x = x; MAG.y = y;
    const s = MAG.size;
    let cy = y;
    if (MAG.press.touch) { cy = y - s * 0.62; if (cy - s / 2 < 4) cy = y + s * 0.62; }   // 손가락에 가리지 않게 위로(자리가 없으면 아래로)
    // 화면 가장자리에서는 렌즈 틀만 안으로 들인다(렌즈 속 장면은 그대로 손가락 밑 자리)
    const cx = clamp(x, s / 2 + 2, Math.max(s / 2 + 2, window.innerWidth - s / 2 - 2));
    cy = clamp(cy, s / 2 + 2, Math.max(s / 2 + 2, window.innerHeight - s / 2 - 2));
    MAG.el.style.transform = `translate(${Math.round(cx - s / 2)}px, ${Math.round(cy - s / 2)}px)`;
    const now = performance.now();
    if (now - MAG.pickAt > 60) { MAG.pickAt = now; MAG.hit = magPick(x, y); MAG.el.classList.toggle('found', !!MAG.hit); }
  }
  // 렌즈 가운데(손가락 밑)의 단서 소품. 가운데 한 점이 빗나가도 렌즈 가운데 작은 원 안이면 찾는다.
  function magPick(x, y) {
    const r = ((MAG.size / 2) / MAG_ZOOM) * 0.22;
    for (let k = -1; k < 8; k++) {
      const dx = k < 0 ? 0 : Math.cos((k * Math.PI) / 4) * r, dy = k < 0 ? 0 : Math.sin((k * Math.PI) / 4) * r;
      const h = pickAt(x + dx, y + dy);
      if (h.e && h.e.interactive && h.e.visible) return h.e;
    }
    return null;
  }
  function magEnd(open) {
    const p = MAG.press;
    MAG.press = null;
    if (MAG.el) { MAG.el.hidden = true; MAG.el.classList.remove('found'); }
    const e = open && p && room ? magPick(MAG.x, MAG.y) : null;
    MAG.hit = null;
    if (!e || G.UI.blocking()) return;
    approachObject(e,aimE===e);
  }
  // 본 화면 카메라 자리에서, 손가락을 지나는 시선 쪽으로 화각만 좁혀(망원) 렌즈에 그린다
  const _md = new V();
  function renderMag() {
    const r = canvas.getBoundingClientRect();
    ndc.set(((MAG.x - r.left) / r.width) * 2 - 1, -((MAG.y - r.top) / r.height) * 2 + 1);
    camera.updateMatrixWorld();
    ray.setFromCamera(ndc, camera);
    const f = r.height / 2 / Math.tan((camera.fov * Math.PI) / 360);   // 본 화면의 초점 거리(px)
    const cam = MAG.cam;
    cam.fov = (2 * Math.atan(MAG.size / 2 / MAG_ZOOM / f) * 180) / Math.PI;
    cam.near = camera.near; cam.far = camera.far; cam.aspect = 1;
    cam.updateProjectionMatrix();
    cam.position.copy(camera.position);
    cam.lookAt(_md.copy(camera.position).add(ray.ray.direction));
    lensRenderer.render(scene, cam);
    if (MAG.hit && MAG.hit.group) magOutline(MAG.hit, cam);
  }
  // 렌즈 속 단서의 외곽선: 그 소품의 메시만(층 1) 흰 실루엣으로 따로 그린 뒤, 실루엣 가장자리를 금빛으로 얹고 안쪽은 살짝 밝힌다.
  // 소품 껍질(hull)은 1.8 cm 라 작은 물건은 테두리가 거의 안 보여서 화면 공간에서 따로 긋는다.
  let magRT = null, magMask = null, magQuad = null, magQuadScene = null, magQuadCam = null;
  const magMasks = new WeakMap();
  // 실루엣 재질: 보통은 흰색 하나. 무늬에 투명이 있는 재질(손자국·발자국 그림 등)은 무늬의 알파대로 자른다.
  function maskOf(mat) {
    const m0 = Array.isArray(mat) ? mat[0] : mat;
    if (!m0 || !m0.map || !(m0.transparent || m0.alphaTest > 0)) return magMask;
    let k = magMasks.get(m0);
    if (!k) {
      k = new THREE.ShaderMaterial({
        uniforms: { map: { value: m0.map }, uvT: { value: new THREE.Matrix3() } },
        vertexShader: 'uniform mat3 uvT; varying vec2 vUv; void main() { vUv = (uvT * vec3(uv, 1.0)).xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { if (texture2D(map, vUv).a < 0.3) discard; gl_FragColor = vec4(1.0); }',
        side: THREE.DoubleSide,
      });
      magMasks.set(m0, k);
    }
    if (m0.map.matrixAutoUpdate) m0.map.updateMatrix();
    k.uniforms.uvT.value.copy(m0.map.matrix);
    return k;
  }
  function magOutline(e, cam) {
    const dpr = lensRenderer.getPixelRatio(), w = Math.max(1, Math.round(MAG.size * dpr));
    if (!magRT) {
      magRT = new THREE.WebGLRenderTarget(w, w);
      magMask = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, fog: false });
      magQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
        uniforms: { tMask: { value: magRT.texture }, px: { value: new THREE.Vector2() }, color: { value: new THREE.Color(0xffd36b) } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
        fragmentShader: [
          'uniform sampler2D tMask; uniform vec2 px; uniform vec3 color; varying vec2 vUv;',
          'void main() {',
          '  float c = texture2D(tMask, vUv).r, m = c;',
          '  for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) { if (i * i + j * j > 5) continue; m = max(m, texture2D(tMask, vUv + vec2(float(i), float(j)) * px).r); }',
          '  float a = clamp(m - c, 0.0, 1.0);',
          '  if (a < 0.01) discard;',
          '  gl_FragColor = vec4(color, a);',
          '}',
        ].join('\n'),
        transparent: true, depthTest: false, depthWrite: false,
      }));
      magQuad.frustumCulled = false;
      magQuadScene = new THREE.Scene(); magQuadScene.add(magQuad);
      magQuadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    }
    if (magRT.width !== w) magRT.setSize(w, w);
    magQuad.material.uniforms.px.value.set((1.6 * dpr) / w, (1.6 * dpr) / w);   // 테두리 두께 약 3 px(CSS)
    // 그 소품의 메시만 층 1에 올리고 흰 재질로 바꿔 그린다(투명 무늬 종이·자국은 무늬 모양대로)
    // 빛도 층 1에 함께 올린다: 빛 개수가 달라지면 three r128 이 ShaderMaterial(lights, 예: 3D 탐정 VRM)과 나눠 쓰는
    // 빛 배열의 길이가 바뀌어 본 화면 그리기가 깨진다(shadowBias of undefined).
    const ms = [], ls = [];
    e.group.traverse((m) => { if (m.isMesh && !m.userData.hull && m.visible) { ms.push([m, m.material]); m.material = maskOf(m.material); m.layers.enable(1); } });
    scene.traverse((o) => { if (o.isLight) { o.layers.enable(1); ls.push(o); } });
    const bg = scene.background, au = lensRenderer.shadowMap.autoUpdate;
    scene.background = null; lensRenderer.shadowMap.autoUpdate = false;
    cam.layers.set(1);
    lensRenderer.setRenderTarget(magRT);
    lensRenderer.render(scene, cam);
    lensRenderer.setRenderTarget(null);
    cam.layers.set(0);
    scene.background = bg; lensRenderer.shadowMap.autoUpdate = au;
    ms.forEach(([m, mat]) => { m.material = mat; m.layers.disable(1); });
    ls.forEach((o) => o.layers.disable(1));
    const ac = lensRenderer.autoClear;
    lensRenderer.autoClear = false;
    lensRenderer.render(magQuadScene, magQuadCam);
    lensRenderer.autoClear = ac;
  }

  // 꾸미기를 바꾸면 말의 모자 색·손 색을 다시 맞춘다
  function refreshPlayer() {
    if (!roomG) return;
    const t = buildToken();
    t.position.copy(token.position); t.rotation.copy(token.rotation); t.visible = token.visible;
    if (t.userData.vrm) { t.userData.yaw = t.userData.yawT = token.userData.yaw != null ? token.userData.yaw : token.rotation.y; }
    roomG.remove(token); disposeTree(token); token = t; roomG.add(token);
    try { look = G.Avatar ? G.Avatar.load() : look; } catch (e) { /* 저장소 막힘 */ }
  }

  const entryOfProp = (p) => entries.find((x) => x.p === p || (p && p._id && x.id === p._id));
  // 들여다보기에서 쓰는 지금 상태의 소품 옵션
  const optsOf = (p) => { const e = entryOfProp(p); return e ? e.opts : {}; };

  // 장식 소품에서 플레이어가 바꿀 수 있는 상태(열림 open, 불 lit): 소품 설명에 그 옵션이 있고, 방 데이터의 state 조건이 쥐고 있지 않은 것만.
  function toggles(p) {
    const e = entryOfProp(p);
    if (!e || e.interactive) return {};
    const desc = e.def.desc || '', out = {};
    ['open', 'lit'].forEach((k) => {
      if (!new RegExp('\\bo\\.' + k + '\\b').test(desc)) return;
      if (e.p.state && k in e.p.state) return;
      out[k] = !!(e.opts && e.opts[k]);
    });
    return out;
  }
  function setLocal(p, k, v) {
    const e = entryOfProp(p);
    if (!e || e.interactive || !st) return {};
    st.deco = st.deco || {};
    (st.deco[e.id] = st.deco[e.id] || {})[k] = !!v;
    refresh();
    return e.opts;
  }

  return {
    evidencePhoto, init, start, stop, clear, resize, fit: resize, update, draw, refresh, focus, unfocus, zoomBy, refreshPlayer, nameOf, optsOf,
    act, back, reach, toggles, setLocal, pick: pickAt, pickTap, nudge, under: lookUnder, shake, fx, jolt,
    goTo: (p) => goToEntity(entryOfProp(p)),   // "지금 할 일" 줄을 누르면 그 물건으로
    canMove: (p) => canMove(entryOfProp(p)),
    canInspect: (p) => mayInspect(entryOfProp(p)),
    get near() { return near ? near.p : null; }, get zoom() { return zoom; }, get canvas() { return canvas; },
    get mode() { return mode; }, get outdoor() { return !!(room && room.outdoor); },
    get approached() { return !!FP.ap; }, get stand() { return [FP.stand.x, FP.stand.z, FP.yaw]; },
    switchView, get canSwitch() { return switchable(room); },   // 시점 바꾸기(조감이 기본인 실내만)
    get verb() { return '조사'; },
    mag: magSet, get magOn() { return MAG.on; },   // 자유 탐색(시험)의 돋보기 모드
    // 점검용(콘솔·자동 검사): 장면, 카메라, 그리는 곳, 소품 목록
    observationActive,practiceFocus,practiceClose,steerStart,cancelWalk(){G.Input.clear();cancelGesture?.();stopApproach()},
    get exploring(){return !!(FP.drag||FP.walkAmp||FP.target||FP.gesture);},
    top: TOP,   // 조감 카메라 값(점검용)
    get debug() { return { scene, camera, renderer, lensRenderer, roomG, pace, entries, room, W, D }; },
  };
})();
