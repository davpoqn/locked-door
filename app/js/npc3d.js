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

  // r128 has no animated bounds for a skinned mesh. Keep a padded whole-
  // person envelope in each mesh's local bind space, shared by all clones.
  // The main, lens and shadow cameras cull independently: an off-screen NPC
  // can still cast a shadow across a visible table or doorway.
  function actorBounds(root, height) {
    root.updateMatrixWorld(true);
    const h=Number(height)||1.75, local=new THREE.Matrix4(), bounds=new Map();
    const body=new THREE.Sphere(new V(0,h*.5,0),h*.77+.17);
    root.traverse(o=>{
      if(!o.isMesh)return;
      o.userData.npcShared=true;
      o.frustumCulled=false;
      if(!o.isSkinnedMesh || !o.geometry || !o.matrixWorld.determinant())return;
      local.copy(o.matrixWorld).invert().multiply(root.matrixWorld);
      const sphere=body.clone().applyMatrix4(local);
      if(!Number.isFinite(sphere.radius + sphere.center.length()))return;
      const g=o.geometry, shared=bounds.get(g);
      if(shared)shared.radius=Math.max(shared.radius,shared.center.distanceTo(sphere.center)+sphere.radius);
      else {bounds.set(g,sphere);g.boundingSphere=sphere;}
      o.frustumCulled=true;
    });
  }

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
          actorBounds(v.scene, m.height);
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

  // The same witness can acquire a name, a chapter suffix or a different
  // outfit. The face must not change when one of those labels changes.
  const ensembles={
    '03-koki':{kikuchi2:'kikuchi',kantoku:'asakawa'},
    '07-kotou-no-oni':{hatsuyo2:'hatsuyo'},
    '13-kokushikan':{},
    '14-main':{oh0:'oh',doctor:'mun',gannan0:'gannan'},
    '18-furenzoku':{kami1:'kamiyama',kami2:'kamiyama',k1:'keibu',k2:'keibu',k3:'keibu',
      kose1:'kose',kose2:'kose',kose3:'kose'},
    '05-trent':{mghost:'martin'},
    '06-big-bow':{crowlrun:'crowl'},
    '09-greene':{rexghost:'rex'},
    '10-toudaiki':{mitamura:'mita',mita0:'mita',mita2:'mita',kazama0:'kazama',kazama1:'kazama',kazama2:'kazama',
      azumaya:'azu',azu0:'azu',azu1:'azu',azu2:'azu'},
    '15-tomurai':{sen0:'sen',sen1:'sen'},
    '17-nisen-douka':{}
  };
  function identity(who,o){
    const aliases=ensembles[who?.theme];
    if(!aliases)return '';
    if(o.seatedDoze)return 'passenger';
    if(Number.isInteger(o.platformCoat))return 'crowd'+o.platformCoat;
    if(!who.id||who.id==='ghost')return who.name||'';
    if(who.id==='banto'&&who.name==='밥집 앞의 점원')return 'vendor';
    return aliases[who.id]||who.id;
  }
  // Profiles adjust the same VRM rig as the rest of the library. Keep
  // authored evidence (disguises, age, uniform, glasses and hair) intact.
  const portraits={
    '03-koki':{
      kakari:[.62,.43,.56,.51,.45],banin:[.44,.56,.36,.58,.32],
      iwa:[.32,.64,.39,.62,.42],shina:[.23,.18,.29,.35,.26],
      father:[.71,.38,.54,.42,.49],mother:[.36,.19,.38,.29,.34],
      kogashira:[.42,.65,.51,.61,.37],asakawa:[.48,.66,.46,.73,.45],
      kikuchi:[.62,.13,.27,.34,.36],women:[.33,.16,.26,.33,.21]
    },
    '07-kotou-no-oni':{
      hatsuyo:[.17,.08,.15,.34,.24],miyamagi:[.67,.32,.56,.64,.48],
      oldman:[.62,.27,.53,.42,.61],oldwoman:[.23,.23,.39,.28,.34],
      moroto:[.40,.09,.17,.38,.30],toku:[.55,.5,.59,.41,.51]
    },
    '13-kokushikan':{
      kumashiro:[.41,.57,.55,.74,.43],hazekura:[.73,.17,.32,.44,.52],
      butler:[.65,.14,.69,.25,.48],shojuro:[.22,.24,.22,.49,.32],
      critic:[.42,.39,.47,.53,.64],guard:[.31,.55,.48,.56,.32],
      chizuko:[.35,.09,.13,.29,.20],tsutako:[.18,.17,.33,.24,.32]
    },
    '14-main':{
      usher:[.22,.15,.26,.40,.26],oh:[.30,.50,.49,.66,.49],
      mun:[.50,.14,.28,.30,.35],lim:[.53,.58,.55,.61,.39],
      park:[.52,.22,.60,.49,.49],gannan:[.19,.15,.16,.24,.25],
      driver:[.28,.41,.39,.44,.57],clerk:[.33,.19,.17,.44,.24],
      daughter:[.28,.11,.24,.21,.30],hwang:[.66,.34,.49,.52,.38]
    },
    '18-furenzoku':{
      genan:[.31,.35,.27,.49,.27],kamiyama:[.48,.61,.39,.57,.48],
      keibu:[.60,.33,.66,.47,.51],kose:[.26,.31,.56,.43,.29],
      hacchou:[.47,.35,.43,.59,.69],yomisugi:[.68,.18,.47,.26,.29],
      akiko:[.21,.07,.16,.27,.22],yae:[.33,.15,.28,.32,.26],
      kazuma:[.49,.19,.35,.48,.34],pika:[.51,.42,.34,.72,.53],
      hitomi:[.55,.31,.29,.37,.34],tamon:[.36,.18,.34,.42,.28]
    },
    '05-trent':{
      molloy:[.27,.73,.29,.78,.68], cupples:[.72,.04,.42,.25,.41],
      manager:[.52,.38,.64,.55,.47],stock:[.65,.16,.67,.35,.75],
      martin:[.62,.24,.37,.28,.48], marlowe:[.47,.10,.08,.35,.19],
      murch:[.30,.71,.57,.62,.69],bunner:[.23,.28,.49,.65,.27],
      mabel:[.42,.06,.21,.27,.35],maid:[.18,.03,.08,.22,.20],celestine:[.59,.20,.52,.4,.32]
    },
    '06-big-bow':{
      aunt:[.35,.17,.53,.43,.49],jane:[.26,.08,.18,.25,.28],mrscrowl:[.52,.25,.59,.49,.33],
      grodman:[.32,.70,.64,.81,.59],coroner:[.65,.21,.47,.38,.72],
      crowl:[.27,.62,.35,.75,.26],tom:[.54,.42,.23,.70,.54],
      denzil:[.72,.09,.54,.33,.23],wimp:[.41,.51,.59,.47,.74]
    },
    '09-greene':{
      chester:[.27,.62,.37,.44,.52],rex:[.65,.08,.13,.27,.35],
      sproot:[.74,.15,.61,.33,.57],markham:[.55,.39,.21,.58,.32],
      doremus:[.21,.59,.68,.28,.66],heath:[.38,.67,.53,.76,.58],
      nurse:[.51,.03,.42,.23,.30],obrien:[.22,.43,.14,.52,.45],
      sibella:[.45,.12,.59,.52,.27],cook:[.16,.23,.47,.37,.50]
    },
    '10-toudaiki':{
      kazama:[.72,.35,.63,.62,.67],mita:[.54,.06,.12,.34,.23],
      azu:[.29,.65,.41,.61,.62],sano:[.14,.11,.05,.35,.11],aki:[.42,.07,.29,.22,.28]
    },
    '15-tomurai':{
      oldman:[.17,.62,.32,.73,.52],passenger:[.63,.12,.50,.31,.32],
      osada:[.32,.53,.44,.79,.68],sugimoto:[.59,.14,.13,.38,.20],hirata:[.17,.71,.59,.57,.43],
      sen:[.56,.23,.50,.46,.66],yoshioka:[.25,.42,.23,.64,.41],
      ando:[.61,.38,.57,.80,.48],junsa:[.18,.67,.24,.48,.33],student:[.33,.06,.12,.43,.15]
    },
    '17-nisen-douka':{
      shihainin:[.24,.65,.59,.75,.68],shunin:[.66,.11,.14,.38,.28],
      banto:[.48,.53,.66,.61,.50],vendor:[.20,.23,.13,.44,.24],
      jochu:[.31,.06,.14,.24,.16],okami:[.43,.35,.58,.42,.46],
      kinbaya:[.57,.26,.45,.62,.61],shujin:[.18,.23,.61,.40,.47]
    }
  };
  function resolve(o, who, kindHint) {
    // The middle landing uses decorative holders without IDs. Keep the
    // same officer's uniform, hair and facial proportions at all three levels.
    if(who?.theme==='10-toudaiki'&&G.Play?.cur?.n===2){
      const key=o.hat==='cap'?'mita0':o.hat==='kepi'?'kazama0':o.hat==='hunting'?'azu0':null;
      if(key)who={theme:who.theme,id:key,name:{mita0:'미타무라',kazama0:'가자마',azu0:'아즈마야 소장'}[key]};
    }
    const look = (who && G.NpcLooks && G.NpcLooks[who.theme] && (G.NpcLooks[who.theme][who.id] || G.NpcLooks[who.theme][who.name])) || {};
    const name = (who && (who.name || who.id)) || '';
    const actor=identity(who,o);
    const r = (salt) => hash(actor ? who.theme+'|'+actor+'|'+salt : name + '|' + salt + '|' + (o.topColor || '') + (o.height || ''));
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
      s.hair = pick(r('hair'), ['short', 'slick']);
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
    // The witnesses are present only at the live crime scene. Keep their
    // features consistent when Jacques reappears at the end of the case.
    const witness=who?.theme==='01-yellow-room'&&o._yellow;
    if(witness?.role==='larsan'&&has(meta.tops,'coat'))s.top='coat';
    // A long overcoat would go through the cushion when the knees bend.
    if(o.seatedDoze && has(meta.tops,'suit'))s.top='suit';
    const topDef = meta.tops[s.top] || {};
    s.bottom = topDef.bottom === false ? null : (s.top === 'kimono' ? (has(meta.bottoms, 'hakama') && k === 'm' && !/머슴|하인|갱부|운반부|인부/.test(name) ? 'hakama' : null) : has(meta.bottoms, 'trousers') ? 'trousers' : null);
    s.shoes = s.top === 'kimono' && has(meta.shoes, 'zori') ? 'zori' : has(meta.shoes, 'boots') ? 'boots' : null;
    if (topDef.bottom !== false) prefer('bottom');
    ['shoes', 'hair', 'beard', 'hat'].forEach(prefer);
    if(witness){
      if(witness.role==='jacques'&&has(meta.beards,'moustache'))s.beard='moustache';
      if(witness.role==='darzac'){s.beard=null;if(has(meta.hair,'slick'))s.hair='slick'}
      if(witness.role==='professor'&&has(meta.beards,'full'))s.beard='full';
      if(witness.role==='keeper'&&has(meta.beards,'moustache'))s.beard='moustache';
    }
    // 색: 방 데이터의 색을 그대로 옮긴다(윗옷·아래옷·머리·피부·모자)
    if (o.topColor) s.colors.npc_top = o.topColor;
    if (o.bottomColor) s.colors.npc_bottom = o.bottomColor;
    if (o.hairColor) s.colors.npc_hair = o.hairColor;
    if (o.skin) s.colors.npc_skin = o.skin;
    if (o.hatColor) s.colors.npc_hat = o.hatColor;
    if(witness?.role==='jacques'){
      Object.assign(s.colors,{npc_white:'#cec4aa',npc_trim:'#4a3e35',npc_bottom:'#463e3a',npc_shoes:'#3d3839',npc_top2:'#382f2a'});
    }else if(witness?.role==='keeper'){
      Object.assign(s.colors,{npc_white:'#dccbb4',npc_trim:'#41302c',npc_top:'#614639',npc_top2:'#403934'});
    }else if(witness?.role==='elder'){
      Object.assign(s.colors,{npc_bottom:'#483c49',npc_trim:'#867660',npc_skin:'#deb89d',npc_hair:'#afa699'});
    }
    // 얼굴: 이름으로 정해지는 작은 차이 + 나이
    s.morph = k === 'm'
      ? { npc_long: r('l') * 0.6, npc_square: r('s') * 0.7, npc_eye_narrow: r('e') * 0.6, npc_nose: r('n') * 0.5, npc_brow_thick: 0.2 + r('b') * 0.6, npc_heavy: r('h') < 0.3 ? 0.4 + r('h2') * 0.5 : 0, npc_old: old }
      : { npc_long: r('l') * 0.4, npc_eye_narrow: r('e') * 0.4, npc_soft: r('so') * 0.5, npc_heavy: r('h') < 0.2 ? 0.4 : 0, npc_old: old };
    if(actor){
      // Do not let a random belly protrude through a fitted shirt or rail jacket.
      // Explicit builds below (including Molloy and the old man) still apply.
      s.morph.npc_heavy=0;
      const face=portraits[who.theme][actor];
      if(face){
        const [npc_long,npc_square,npc_eye_narrow,npc_brow_thick,npc_nose]=face;
        Object.assign(s.morph,{npc_long,npc_square,npc_eye_narrow,npc_brow_thick,npc_nose});
      }
    }
    if (s.morph.npc_heavy > 0.3) s.morph.npc_belly = s.morph.npc_heavy;
    if(witness?.role==='elder') Object.assign(s.morph,{npc_old:1,npc_soft:0,npc_long:.56,npc_eye_narrow:.43});
    s.height = o.height || (k === 'm' ? 1.72 : 1.58);
    if (s.height < 1.35) s.morph.npc_soft = 1;   // 아이
    s.glasses = !!(look.glasses != null ? look.glasses : o.glasses);
    s.silhouette=!!o.silhouette;
    s.ghost = o.ghost ? (o.ghostColor || '#9fc3ff') : null;
    Object.keys(look).forEach((key) => {
      const v = look[key];
      if (key === 'morph' || key === 'colors') Object.assign(s[key], v);
      else if (key === 'accs') s.accs = [].concat(v).filter((x) => has(meta.accs, x));
      else if (!TBL[key] && !['sex', 'cult', 'old', 'note', 'want', 'ghost'].includes(key)) s[key] = v;
    });
    // Preserve the undertaker's explicitly described bald crown. Other
    // mature characters keep their assigned grey or silver hair colours.
    if (k==='m' && (s.hair==='receding'||s.hair==='bald'&&!(who?.theme==='15-tomurai'&&who.id==='owner'))) {
      const cut=pick(hash((who?.theme||'')+'|'+(s.colors.npc_hair||name)),['short','slick','curly']);
      s.hair=has(meta.hair,cut)?cut:'short';
    }
    if(k==='m'&&old>=.54&&!look.colors?.npc_hair&&!o.hairColor)
      s.colors.npc_hair=old>.74?'#b6afa2':'#746f67';
    if(who && k==='m') tailor(s,who,o);
    if(actor){
      if(s.top==='shirt')s.waistcoat=true;
      // Preserve the eye colour and costumes from the room. Body mass is
      // intentional only on the men explicitly described as broad.
      if(who.theme==='13-kokushikan'&&actor==='kumashiro')
        Object.assign(s.morph,{npc_heavy:.24,npc_belly:.16});
      if(who.theme==='03-koki'&&actor==='asakawa')
        Object.assign(s.morph,{npc_old:.5,npc_broad:.9,npc_heavy:.5,npc_belly:.32});
      if(who.theme==='18-furenzoku'&&actor==='kamiyama')
        Object.assign(s.morph,{npc_heavy:.21,npc_belly:.14});
      if(who.theme==='14-main'&&actor==='mun')s.morph.npc_soft=.42;
      if(who.theme==='14-main'&&actor==='oh')s.beard=null;
      if(s.top==='rail')s.fixRail=true;
      if(who.theme==='15-tomurai'&&actor==='passenger')s.beard='stubble';
      if(who.theme==='09-greene'&&actor==='chester')
        Object.assign(s.morph,{npc_heavy:.26,npc_belly:.22});
      if(who.theme==='05-trent'&&actor==='mabel'&&o.topColor==='#4a3a52')
        s.colors.npc_top='#4a3a52';
      if(who.theme==='17-nisen-douka'&&actor==='okami'){
        // Same work apron as the inn maid; the shoemaker wears faded indigo.
        s.hair='bun';
        Object.assign(s.colors,{npc_white:'#b9c3be',npc_top:'#514238',npc_hair:'#372b29'});
      }
    }
    if(s.ghost && who?.theme==='11-shinri-shiken' && /^g[34]/.test(who.id)){
      // Testimony in cool monochrome. Do not draw the screen behind
      // the subject through the brow, eye whites or the fold of a sleeve.
      s.ghost=null;
      const elder=who.id.endsWith('old');
      Object.assign(s.colors,{npc_skin:'#c7ccda',npc_top:elder?'#576486':'#495875',
        npc_top2:elder?'#7e87ae':'#354568',npc_hair:elder?'#aaa9c7':'#404361',
        npc_white:'#cbd4ed',npc_trim:'#818fb7',npc_hat:'#434c70',npc_bottom:'#4a517a',npc_iris:'#343453'});
    }
    return s;
  }

  // Keep all appearances of the same uniformed character consistent,
  // including the alternate IDs used after clues and chapter changes.
  function tailor(s,who,o){
    const {theme,id}=who,c=s.colors,m=s.morph;
    if(theme==='03-koki' && id==='kakari'){
      s.capTrim='mine';
      s.hair='slick';
      Object.assign(m,{npc_long:.58,npc_brow_thick:.9,npc_nose:.68,npc_eye_narrow:.68});
      Object.assign(c,{npc_top:'#50493a',npc_top2:'#452723',npc_hat:'#393429',npc_white:'#c9b892',npc_trim:'#967143'});
    }else if(theme==='10-toudaiki'){
      if(/^kazama/.test(id)){
        s.capTrim='beacon';
        s.hair='short';
        Object.assign(m,{npc_long:.74,npc_brow_thick:.59,npc_nose:.68,npc_eye_narrow:.63});
        Object.assign(c,{npc_top:'#253957',npc_top2:'#6c5440',npc_trim:'#d4b366',npc_hair:'#d6d1c4'});
      }else if(/^mita/.test(id)){
        s.capTrim='signal';
        Object.assign(m,{npc_long:.58,npc_square:.08,npc_nose:.23,npc_eye_narrow:.08});
        Object.assign(c,{npc_top:'#354751',npc_top2:'#213439',npc_hat:'#243337',npc_trim:'#aab6b1'});
      }
    }else if(theme==='15-tomurai'){
      if(id==='ekiin'||id==='yakuin'){
        const senior=id==='yakuin';
        s.capTrim=senior?'master':'platform';
        s.hair=senior?'slick':'short';
        Object.assign(m,{npc_long:senior?.18:.75,npc_square:senior?.71:.09,npc_brow_thick:senior?.76:.30,npc_eye_narrow:senior?.56:.19});
        Object.assign(c,{npc_top:senior?'#243044':'#24293c',npc_top2:senior?'#583631':'#703635',npc_trim:'#c9a555'});
      }else if(id==='osada'){
        s.capTrim='engine';
        Object.assign(m,{npc_brow_thick:.82,npc_eye_narrow:.47,npc_nose:.72});
        Object.assign(c,{npc_top:'#2b3342',npc_top2:'#4c4441',npc_hat:'#252a33'});
      }else if(id==='sugimoto'){
        Object.assign(m,{npc_long:.49,npc_brow_thick:.35,npc_eye_narrow:.16});
        Object.assign(c,{npc_top:'#303948',npc_top2:'#293841',npc_trim:'#85795e'});
      }else if(id==='sen0'||id==='sen1'){
        s.hair='short';
        Object.assign(m,{npc_square:.21,npc_broad:.1,npc_eye_narrow:.49,npc_long:.76});
        Object.assign(c,{npc_top:'#5b4937',npc_hat:'#3f352b',npc_trim:'#a08265'});
      }
      if(Number.isInteger(o.platformCoat)){
        // A dark crowd from a distance, recognisable commuters up close.
        const i=o.platformCoat;
        s.ghost=null;
        s.crowd=true;
        s.hat=i%2?'cap':'bowler';
        s.hair=['slick','short','curly','crop','short'][i];
        s.beard=[null,'stubble','moustache',null,null][i];
        Object.assign(m,{npc_eye_narrow:.23+.11*i,npc_old:[.32,.58,.72,.19,.47][i],npc_square:i%2?.53:.23,npc_heavy:i===1?.31:0,npc_belly:i===1?.31:0});
        Object.assign(c,{npc_top:['#2c2b36','#363231','#242831','#353938','#29252b'][i],npc_top2:'#3a3533',npc_white:'#968778',npc_trim:'#735d47',npc_skin:['#b4957d','#ba9272','#af8972','#c4a489','#a9856a'][i],npc_hair:i===2?'#706861':'#312b2a'});
      }
    }else if(theme==='08-yaneura' && id==='sugi'){
      s.waistcoat=true;
      Object.assign(m,{npc_belly:0,npc_heavy:0});
    }else if(theme==='17-nisen-douka' && id==='anma'){
      s.hair='short';
      Object.assign(m,{npc_eye_narrow:.55,npc_soft:.83,npc_nose:.14,npc_long:.16,npc_brow_thick:.32});
      Object.assign(c,{npc_top:'#29292e',npc_hat:'#232329',npc_trim:'#ad9152'});
    }
  }

  // ---------- 입히기 ----------
  // A single small mesh follows the head. The metalwork sits on the
  // flat front of Hat_cap. No new maps, interaction bounds or lights.
  const capPatterns=new Map();
  function fitCap(model,head,pattern){
    if(!capPatterns.has(pattern)){
      const pos=[],col=[],silver=pattern==='signal';
      const edge=silver?0xc5c9be:pattern==='mine'?0xab8154:0xd5ae61;
      const dark=silver?0x324856:pattern==='master'?0x6c2c2e:0x342b24;
      function tri(a,b,c,tone){
        const tint=new THREE.Color(tone);
        for(const [x,y,z] of [a,b,c]){pos.push(x,y,z);col.push(tint.r,tint.g,tint.b)}
      }
      function seal(r,z,n,tone,inner=r){
        for(let j=0;j<n;j++){
          const v=k=>{
            const u=2*Math.PI*k/n,b=k%2?inner:r;
            return [b*Math.sin(u),1.74+b*Math.cos(u),z];
          };
          tri([0,1.74,z],v(j),v(j+1),tone);
        }
      }
      const beacon=pattern==='beacon'||silver, mine=pattern==='mine';
      const sides=mine?4:beacon?12:10;
      seal(.0128,-.1776,sides,edge);
      seal(.0104,-.1783,sides,dark);
      seal(.0088,-.179,beacon?10:mine?4:6,edge,beacon?.0038:.007);
      if(!mine){
        const low=pattern==='master'?1.671:1.675,high=pattern==='master'?1.686:1.682;
        const arc=(k,y)=>[.113*Math.sin(k),y,-.012-.126*Math.cos(k)];
        for(let j=-6;j<6;j++){
          const a=j*.14,b=(j+1)*.14;
          tri(arc(a,low),arc(b,low),arc(a,high),edge);
          tri(arc(b,low),arc(b,high),arc(a,high),edge);
        }
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
      capPatterns.set(pattern,geo);
    }
    const trim=new THREE.Mesh(capPatterns.get(pattern),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
    trim.userData.noMeasure=true;
    trim.userData.noPick=true;
    model.rotation.y=0;model.updateMatrixWorld(true);
    head.getWorldPosition(trim.position);trim.position.negate();head.add(trim);
    model.rotation.y=Math.PI;
  }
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
      // 가까이 다가갔을 때 얼굴보다 굵어지는 금선을 억제한다. 먼 조감에서는 기존 두께가 상한.
      m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', `
        float outlineSpan = abs(modelViewMatrix[3].z) / max(.1, projectionMatrix[1][1]);
        float outlineWidth = clamp(.0032 * outlineSpan, .0017, .012);
        vec3 transformed = vec3(position) + normal * outlineWidth;
      `); };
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

  // Reshape the existing hair shell, retaining UVs, bone weights and morphs.
  // Elevate bare crowns, deepen temples in front of the ear, taper behind
  // the pinna. Under a hat the top stays within the original mesh envelope.
  const combed = new WeakMap();
  function hairKnot(source){
    if(combed.has(source))return combed.get(source);
    const geo=source.clone(),p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      // The hairpin and folded knot share the knot's bottom plane.
      // Lower both pieces into the crown without moving the hairline.
      const y=p.getY(i);
      if(y>1.603 && Math.abs(p.getX(i))<.096)p.setY(i,y-.012);
    }
    combed.set(source,geo);
    return geo;
  }
  function comb(source,style,hat){
    let cache=combed.get(source);
    if(!cache){cache=[];combed.set(source,cache)}
    const hatted=!!hat,cap=hat==='cap'&&style==='crop';
    const index=cap?2:hatted?1:0;
    if(cache[index])return cache[index];
    const hair=source.clone(),p=hair.attributes.position;
    const ease=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));
    const peak=(u,c,w)=>Math.exp(-(((u-c)/w)**2));
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i)+.007;
      const angle=Math.atan2(x,-z),a=Math.abs(angle);
      const front=1-ease((a-.54)/.70),nape=ease((a-1.76)/.51);
      const high=ease((y-1.655)/.101);
      const curl=style==='curly'?.0035:.0018;
      const wave=Math.sin(14*angle+39*y+1.1*Math.sin(angle*4));
      const ridge=curl*wave*(1-ease((y-1.71)/.04));
      // The old ear cut rose to the top of the temple, leaving a strip
      // of scalp between the hat band and sideburns.
      const temple=.055*peak(a,1.56,.38)+.046*peak(a,1.96,.29);
      const taper=.020*nape+.021*peak(a,1.07,.28);
      const part=peak(angle,.39,.22);
      const fringe=front*(style==='slick'?.013:style==='crop'?.016:.009)*(.95-.58*part);
      const dip=(temple+taper+fringe)*(1-ease((y-1.679)/.068));
      const lift=hatted?0:(style==='crop'?.009:.013)*high*(1-.34*part);
      // Ease the apex under flat uniform caps, keeping the band in place.
      const yy=y+lift-dip-(hatted&&!cap?.009*ease((y-1.69)/.057):0);
      const below=hatted?1-ease((yy-1.64)/.044):1;
      const width=1+below*((style==='crop'?.062:.047)+ridge*8+.056*peak(a,1.93,.37));
      const sweep=hatted?0:-.009*high*(style==='slick'?1:.65);
      // Lay the lowered points back against the skull. Pulling them straight
      // down drove mid-temple vertices inside the skin below a police cap.
      const border=ease((a-.88)/.46);
      const r=Math.hypot(x,z);
      const cover=.103+.009*nape-.018*ease((1.624-yy)/.056);
      // At eye level the visor hides this strip, but looking up from
      // the corridor exposes the scalp between the fringe and cap band.
      const crown=style==='crop'
        ? hatted ? .087*peak(yy,1.682,.027)*(.68+.32*border)
                 : .10*border*peak(yy,1.697,.036)
        : 0;
      let k=width+crown+border*(1-ease((yy-1.662)/.034))*Math.max(0,cover/Math.max(r,.025)-width);
      if(cap && yy>1.65){
        // Preserve a rounded ridge beneath the band, even from below.
        // The head and cap are separate meshes on this rig.
        const shell=(.106+.010*front+.009*nape)*Math.sqrt(Math.max(0,1-((yy-1.665)/.097)**2));
        k+=ease((yy-1.65)/.018)*Math.max(0,shell/Math.max(r,.025)-k);
      }
      p.setXYZ(i,x*k+sweep,yy+ridge*below,z*k-.007);
    }
    hair.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(p.count*3),3));
    hair.computeVertexNormals();
    cache[index]=hair;
    return hair;
  }

  // The neck mesh includes a small shoulder root. Keep only this covered
  // edge inside high collars, preserving all exposed neck and hand vertices.
  const collarFits=new WeakMap();
  function underVest(source){
    if(collarFits.has(source))return collarFits.get(source);
    const geo=source.clone(),p=geo.attributes.position;
    // The trousers and the vest overlap between their bottom button and
    // the waistband. Taper the hidden edge instead of widening the waist.
    for(let i=0;i<p.count;i++){
      const y=p.getY(i);
      if(y<.966)continue;
      const t=Math.min(1,(y-.966)/.063),fit=1-.20*t*t*(3-2*t);
      p.setXYZ(i,p.getX(i)*fit,y,p.getZ(i)*fit);
    }
    collarFits.set(source,geo);
    return geo;
  }
  // The outer points of four lapels extend 11–14 cm forward despite
  // their neighbours sitting on the shoulder. Seat those points beside
  // the neck so the edge no longer projects through the chin in profile.
  function lapel(source,robe){
    if(collarFits.has(source))return collarFits.get(source);
    const p=source.attributes.position;
    let geo=source;
    for(let j=0,count=source.index?.count??p.count;j<count;j++){
      const i=source.index?source.index.getX(j):j;
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      // The kimono has a second, high-necked layer crossing the
      // V-shaped white collar. Fold its front edge beneath the lining.
      if(robe&&Math.abs(x)<.086&&y>1.425&&y<1.51&&z<-.019){
        if(geo===source)geo=source.clone();
        geo.attributes.position.setZ(i,-.015);
        continue;
      }
      if(y<1.426||y>1.48||Math.abs(x)>.115||z>-.103)continue;
      if(geo===source)geo=source.clone();
      const tip=z>-.12;
      geo.attributes.position.setXYZ(i,x,y-(tip?.008:.004),tip?-.053:-.028);
    }
    collarFits.set(source,geo);
    return geo;
  }
  // The white inset of the radio officer's jacket extended below the two
  // lapels. Taper it towards the first brass button; keep the source shared
  // by other occupations intact, including the original skin weights.
  const officerInsets=new WeakMap(),officerTies=new WeakMap();
  function officerShirt(source,tie){
    const cache=tie?officerTies:officerInsets;
    if(cache.has(source))return cache.get(source);
    const g=source.clone(),p=g.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      if(tie){
        // The knot divided into two pieces at the join between shirt
        // and tie. Keep the silk above the cotton, under the lapels.
        if(y>=1.337&&y<1.466&&z<-.06&&Math.abs(x)<.032){
          const a=Math.min(1,(y-1.337)/.035,(1.466-y)/.028);
          const tuck=Math.max(0,Math.min(1,(y-1.39)/.025,(1.438-y)/.014));
          p.setXYZ(i,x,y+.013*tuck,z-.004*a);
        }
        continue;
      }
      if(y<1.288||y>1.392||z>-.078||Math.abs(x)>.072)continue;
      const rise=Math.min(1,Math.max(0,(y-1.33)/.059));
      const width=.003+.044*rise;
      p.setXYZ(i,Math.min(width,Math.max(-width,x)),y,z+.016*(1-rise));
    }
    cache.set(source,g);return g;
  }
  function collar(source){
    if(collarFits.has(source))return collarFits.get(source);
    const geo=source.clone(),p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i);
      if(y>1.481||Math.abs(x)>.16)continue;
      const r=Math.max(0,Math.abs(x)-.048);
      p.setX(i,x-Math.sign(x)*r*.45);
      p.setY(i,y-r*.88);
    }
    collarFits.set(source,geo);
    return geo;
  }

  // The stock robe binds individual cuffs to the upper arm. Reuse the
  // two isolated sleeve islands, their vertex slots and the original rig.
  // Keep the source VRM and all other instances untouched.
  const cafeCloth=new WeakMap();
  function fitYukata(m){
    const source=m.geometry;
    if(cafeCloth.has(source))return cafeCloth.get(source);
    const bone=id=>m.skeleton.bones.findIndex(b=>b.name===id);
    const sides=['L','R'].map(side=>['UpperArm','LowerArm'].map(name=>bone('J_Bip_'+side+'_'+name)));
    if(sides.flat().some(k=>k<0)||!source.index)return source;
    const pos=source.attributes.position,ix=source.index.array,link=new Map();
    for(let i=0;i<ix.length;i+=3){
      const tri=[ix[i],ix[i+1],ix[i+2]];
      for(const v of tri){
        if(!link.has(v))link.set(v,new Set());
        for(const j of tri)link.get(v).add(j);
      }
    }
    const islands=[-1,1].map(side=>{
      const first=Array.from(link.keys()).find(v=>side*pos.getX(v)>.6&&pos.getY(v)>1.29);
      if(first===undefined)return [];
      const visits=new Set([first]);
      for(const v of visits)for(const other of link.get(v))visits.add(other);
      return Array.from(visits);
    });
    // Do not retopologize an updated asset with a different construction.
    if(islands.some((vs,i)=>vs.length!==226||vs.some(v=>pos.getX(v)*(i?1:-1)<.09)))return source;
    const sleeves=new Set(islands.flat()),indices=[];
    for(let i=0;i<ix.length;i+=3)if(!sleeves.has(ix[i]))indices.push(ix[i],ix[i+1],ix[i+2]);
    const cloth=source.clone(),{position:p,skinIndex:joint,skinWeight:weight}=cloth.attributes;
    const one=weight.normalized?weight.array.BYTES_PER_ELEMENT===1?255:65535:1;
    const tint=new THREE.BufferAttribute(new Float32Array(3*p.count).fill(1),3);
    // Cotton at the shoulder, ease around the elbow, then a turned
    // cuff. Radii are in metres in this model's T pose.
    const rings=[
      [.114,.043,.054],[.145,.064,.074],[.168,.074,.081],
      [.203,.078,.084],[.267,.073,.082],[.324,.069,.077],
      [.364,.067,.076],[.398,.066,.075],[.447,.063,.073],
      [.506,.060,.069],[.551,.055,.063],[.572,.055,.063],
      [.578,.052,.059],[.563,.048,.054]
    ];
    for(let arm=0;arm<2;arm++){
      const sign=arm?1:-1,vs=islands[arm],[upper,lower]=sides[arm];
      const add=(a,b,c)=>sign>0?indices.push(a,b,c):indices.push(a,c,b);
      for(let k=0;k<rings.length;k++){
        const [u,ry,rz]=rings[k],elbow=Math.min(1,Math.max(0,(u-.296)/.147));
        const mix=Math.round(one*elbow*elbow*(3-2*elbow));
        for(let j=0;j<16;j++){
          const idx=vs[16*k+j],a=j*Math.PI/8,co=Math.cos(a),si=Math.sin(a);
          const sag=.009*Math.sin(Math.PI*k/13);
          const ripple=1+.036*Math.sin(5*a+k*.31)+.017*Math.cos(3*a-k*.7);
          const y=1.394+Math.max(0,.36-u)*.082+ry*co*ripple-sag;
          const z=-.006-.018*elbow+rz*si*ripple;
          p.setXYZ(idx,sign*u,y,z);joint.setXYZW(idx,upper,lower,0,0);
          weight.setXYZW(idx,one-mix,mix,0,0);
          const tone=(k===13 ? .35 : k===12 ? .69 : k===11 ? .83 : .97)+.04*Math.sin(4*a-k*.25);
          tint.setXYZ(idx,tone,tone,tone);
          for(const attrs of Object.values(cloth.morphAttributes))for(const attr of attrs){
            if(cloth.morphTargetsRelative)attr.setXYZ(idx,0,0,0);
            else attr.setXYZ(idx,sign*u,y,z);
          }
          if(k===0)continue;
          const prev=16*(k-1),next=(j+1)%16;
          add(vs[prev+j],vs[prev+next],idx);add(idx,vs[prev+next],vs[prev+16+next]);
        }
      }
    }
    cloth.setIndex(indices);
    for(const part of cloth.groups){part.start=0;part.count=indices.length}
    cloth.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(p.count*3),3));
    cloth.setAttribute('color',tint);
    cloth.computeVertexNormals();cloth.computeBoundingBox();cloth.computeBoundingSphere();
    cafeCloth.set(source,cloth);return cloth;
  }
  function dress(holder, s) {
    const B0 = base[s.k]; if (!B0) return false;
    const preview = !!holder.userData.npcPreview;
    const cafe=!!holder.userData.cafeHost&&s.top==='kimono'&&!preview;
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
    const ghostMat = s.ghost ? new THREE.MeshBasicMaterial({ color: new THREE.Color(s.ghost), transparent: !s.silhouette, opacity: s.silhouette?1:.42, depthWrite: s.silhouette, skinning: true }) : null;
    const hulls = [], listening=[];
    // The r128 vertex path has eight position slots. Reserve one for
    // blinking and leave already dense identity morphs alone.
    const brow=holder.userData.studyHost ? 'Surprised' : s.top==='police' || s.top==='uniform' ? 'Angry' :
      s.morph.npc_old>.38 ? 'Sorrow' : 'Fun';
    model.traverse((m) => {
      if (!m.isMesh) return;
      const part = partOf(m);
      if (part) m.visible = part.startsWith('Skin_') ? !hide.has(part) : want.has(part);
      if (!m.visible) return;
      if (s.k==='m' && /^Hair_(short|slick|curly|crop)$/.test(part))
        m.geometry=comb(m.geometry,s.hair,s.hat);
      if(s.k==='f'&&part==='Hair_nihon')m.geometry=hairKnot(m.geometry);
      if(s.waistcoat&&part==='Bottom_trousers')m.geometry=underVest(m.geometry);
      if((s.capTrim==='signal'||s.fixRail)&&part==='Top_rail'){
        const mat=[].concat(m.material);
        if(mat.some(mt=>mt.name==='npc_white'))m.geometry=officerShirt(m.geometry,false);
        else if(s.capTrim==='signal'&&mat.some(mt=>mt.name==='npc_top2'))m.geometry=officerShirt(m.geometry,true);
      }
      if(part==='Skin_core'&&s.k==='m'&&hide.has('Skin_torso')&&s.top!=='kimono')
        m.geometry=collar(m.geometry);
      if(s.k==='m'&&/^Top_(tailcoat|kimono|happi|hanbok_m)$/.test(part))
        m.geometry=lapel(m.geometry,part==='Top_kimono'&&[].concat(m.material).some(mt=>mt.name==='npc_top'));
      m.userData.noMeasure = true; m.castShadow = true; m.receiveShadow = false;
      const robe=cafe&&part==='Top_kimono'&&[].concat(m.material).some(mt=>mt.name==='npc_top');
      if(robe)m.geometry=fitYukata(m);
      const morph = !!m.morphTargetInfluences;
      const swap = (mt) => {
        // Keep the five foreground coats from each adding another outline pass.
        if(s.crowd && mt.name?.includes('(Outline)'))return hullOff;
        if (ghostMat) { const g = mt.name && mt.name.includes('(Outline)') ? hullOff : ghostMat; if (morph && g === ghostMat) { const gm = g.clone(); gm.morphTargets = true; return gm; } return g; }
        const nm = (mt.name || '').replace(/ \(Outline\)$/, '');
        const custom = /^npc_/.test(nm) && colors[nm];
        // 들여다보기에는 별도의 렌더러와 손전등이 있다. 눈·입처럼 색을 바꾸지 않는
        // MToon 재질도 분리해야 두 장면의 그림자 uniform 배열이 섞이지 않는다.
        if (!custom && !preview) return mt;
        if (!matCache.has(mt)) {
          if(robe&&mt.name==='npc_top'&&m.geometry.attributes.color){
            const cloth=new THREE.MeshPhongMaterial({name:mt.name,color:0xa4aaac,side:THREE.DoubleSide,skinning:true,morphTargets:morph,vertexColors:true,specular:0x040404,shininess:8});
            matCache.set(mt,cloth);return cloth;
          }
          const c = mt.clone(); if (custom && !mt.name.includes('(Outline)')) tint(c, colors[nm]);
          // 재질 복제(cloneUniforms)는 그림(texture)까지 복제해 사람마다 같은 그림이 GPU 에 따로 올라갔다(방을 떠나도 남음, 12-14). 원래 그림을 같이 쓴다
          if (mt.uniforms && c.uniforms) for (const k in c.uniforms) { const o = mt.uniforms[k]; if (o && o.value && o.value.isTexture) c.uniforms[k].value = o.value; }
          matCache.set(mt, c);
        }
        return matCache.get(mt);
      };
      m.material = Array.isArray(m.material) ? m.material.map(swap) : swap(m.material);
      // 겹겹이 놓인 눈·입·수염까지 외곽선을 만들면 인물을 조준할 때 안경 안과 입술에 금색 줄이 생긴다.
      const detail = /^(Beard|Lines)_/.test(part || '') ||
        (/^Face/i.test(m.name) && ![].concat(m.material).some(mt => mt.name === 'npc_skin'));
      if (m.isSkinnedMesh && !ghostMat && !detail && !preview && !holder.userData.witness) hulls.push(m);
      // 모프: 얼굴·몸 모양 + 눈 감기(깜빡임)
      if (morph && m.morphTargetDictionary) {
        Object.entries(m.morphTargetDictionary).forEach(([key, i]) => {
          const short = key.replace(/^.*?(npc_\w+)$/, '$1');
          if (s.morph[short] != null) m.morphTargetInfluences[i] = Math.max(0, Math.min(1, s.morph[short]));
          if (/Fcl_EYE_Close$/.test(key)) (holder.userData.blink = holder.userData.blink || []).push([m, i]);
        });
        if(!s.ghost && m.morphTargetInfluences.filter(v=>v>0).length<=6){
          const key=Object.keys(m.morphTargetDictionary).find(k=>k.endsWith('Fcl_BRW_'+brow));
          if(key)listening.push([m,m.morphTargetDictionary[key]]);
        }
      }
    });
    // 조사할 때 금빛 테두리: 옷 그대로 살짝 부풀린 뒷면(평소엔 안 보임). space.js setHighlight 가 userData.glow/ink 로 갈아 끼운다
    hulls.forEach((m) => {
      const h = new THREE.SkinnedMesh(m.geometry, hullOff);
      h.userData.hull = true; h.userData.noMeasure = true; h.userData.ink = hullOff; h.userData.glow = glowMat(true, !!m.morphTargetInfluences);
      if (m.morphTargetInfluences) h.morphTargetInfluences = m.morphTargetInfluences;
      h.frustumCulled = m.frustumCulled; h.bind(m.skeleton, m.bindMatrix);
      m.parent.add(h); h.position.copy(m.position); h.quaternion.copy(m.quaternion); h.scale.copy(m.scale);
    });
    const B = { fing: [] }; model.traverse((n) => {
      if(n.name==='J_Bip_L_Shoulder')B.lS=n;
      if(n.name==='J_Bip_R_Shoulder')B.rS=n;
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
    if(s.hat==='cap'&&s.capTrim&&B.head)fitCap(model,B.head,s.capTrim);
    if(holder.userData.witness?.role==='jacques'&&B.head){
      // A soft Basque beret, including the off-centre crown. No military visor.
      const wool=new THREE.MeshLambertMaterial({color:0x39343a});
      const cap=new THREE.Mesh(new THREE.SphereGeometry(1,24,12),wool);
      cap.scale.set(.151,.064,.151);
      cap.rotation.z=-.118;
      model.rotation.y=0;model.updateMatrixWorld(true);
      B.head.getWorldPosition(cap.position).negate().add(new V(.008,1.733,-.012));
      B.head.add(cap);model.rotation.y=Math.PI;
      holder.userData.witness.cap=cap;
    }
    const k = s.height / (meta.height || 1.7);
    model.scale.setScalar(k);
    const doze=holder.userData.doze, witness=holder.userData.witness;
    if(doze||witness?.seat){
      for(const side of ['L','R']){
        const leg=model.getObjectByName('J_Bip_'+side+'_UpperLeg');
        const shin=model.getObjectByName('J_Bip_'+side+'_LowerLeg');
        if(leg&&shin){leg.rotation.x=1.49;shin.rotation.x=-1.38}
      }
      // Model centre of the thigh is 8 cm above the top of the upholstery.
      const thigh=model.getObjectByName('J_Bip_L_UpperLeg');
      if(thigh)model.position.y=(witness?.seat||.50)-thigh.getWorldPosition(new V()).y;
    }
    holder.add(model);
    const seed = hash(JSON.stringify(s.morph));
    const wide = s.k === 'f' || /kimono|happi|coat|hanbok/.test(s.top) || s.morph.npc_heavy > .3;
    // The two conversation states in the lodging are the same man.
    // Turn the whole stance slightly, keeping the pivot between the feet.
    const reading=holder.userData.studyHost && !preview;
    if(reading)model.rotation.y+=.69;
    if(cafe)model.rotation.y+=1.83;
    // Face the visitor from beside the instrument or desk. Retain the
    // authored interaction pivot, marker, collision box and preview pose.
    const turn=preview ? 0 : holder.userData.hostTurn||0;
    if(turn)model.rotation.y+=turn;
    const placement=holder.userData.stance;
    if(placement){
      // Keep the same local offset on the contact volume and shoe shadow.
      model.position.x+=placement[0];
      model.position.z+=placement[1];
      if(placement[2]){
        model.position.y+=placement[2];
        if(G.Toon?.canvasTex){
          const shade=shoeShade();
          shade.scale.set(.91,.82,1);
          shade.position.set(placement[0],placement[2]+.005,placement[1]+.035);
          shade.userData.noMeasure=true;
          shade.material.userData.fieldwork=true;
          holder.add(shade);
        }
      }
    }
    const idle = {
      reading,cafe,doze,storyteller:holder.userData.storyteller,
      side: reading ? 1 : seed < .5 ? 1 : -1, pace: 1.27 + seed * .44,
      drop: wide ? 1.26 : 1.33,
      bend: s.top === 'police' ? .215 : .26 + seed * .095,
      fold: s.top === 'police' ? .34 : .265 + .08 * seed,
    };
    holder.userData.npc = { model, B, s, idle, ph: seed * 10, look: 0, lookY: 0, lookX: preview ? .24 : 0, blinkT: 1 + Math.random() * 3, blink: 0, rest: {} };
    holder.userData.npc.listening=listening;
    if(witness){
      witness.materials=matCache;
      witness.pose=holder.userData.npc;
      witness.box.visible=true;
      if(witness.role==='darzac'&&B.rH)doorKey(witness,B.rH);
    }
    holder.userData.npc.focus=reading ? .7 : 0;
    if(cafe)holder.userData.npc.lookY=.33;
    else if(reading)holder.userData.npc.lookY=.35;
    else if(turn)holder.userData.npc.lookY=Math.sign(turn)*.21;
    if (B.lH) holder.userData.npc.rest.lH = B.lH.quaternion.clone();
    if (B.rH) holder.userData.npc.rest.rH = B.rH.quaternion.clone();
    pose(holder.userData.npc, 0, 0, null,witness?holder:null);
    return true;
  }

  const stances={
    '02-leavenworth/2/mary':[-.225,-.177], '02-leavenworth/2/molly':[-.027,.062],
    '04-injuu/3/shizuko':[.107,-.124],
    '03-koki/4/banin':[-.075,-.024], '03-koki/4/kogashira':[.023,.006],
    '03-koki/4/kakari':[-.197,.127],
    '03-koki/6/kakari':[.162,.015],
    '03-koki/8/kikuchi':[-.11,-.189],
    '03-koki/4/nurse':[.142,.103], '03-koki/6/women':[.018,.092],
    '07-kotou-no-oni/3/oldman':[.19,-.136], '07-kotou-no-oni/3/oldwoman':[-.164,.051],
    '18-furenzoku/11/keibu':[-.148,-.147],
    '18-furenzoku/7/kose':[.08,-.052], '18-furenzoku/7/kamiyama':[-.102,.07],
    // Leave a sliver of daylight between the two uniforms on the stair.
    '10-toudaiki/2/kazama':[.078,0], '10-toudaiki/2/azu':[-.092,.028],
    // Stand on the middle of the first 20 cm tread (30–54 degrees).
    '10-toudaiki/2/mita':[.254,-.104,.20],
    // Keep the outer sleeve and hat inside the gallery railing.
    '10-toudaiki/7/mita':[0,-.077], '10-toudaiki/7/azu':[0,.041],
    // Stand beside the open fusuma rather than in the path of the sightline.
    '10-toudaiki/8/mita':[-.045,.124], '10-toudaiki/8/azu':[.116,-.021],
    '09-greene/6/sproot':[.083,-.124], '09-greene/6/doremus':[-.078,-.085],
    '15-tomurai/0/passenger':[-.09,.031],
    '15-tomurai/5/ando':[-.142,-.073], '15-tomurai/5/farmer':[.105,.084]
  };
  const welcomeTurns={
    '02-leavenworth/3/molly':-.56,
    '04-injuu/11/shizuko':-1.68,
    '03-koki/4/father':-.86,'03-koki/4/mother':-.71,'03-koki/4/kogashira':-.68,
    '03-koki/4/nurse':-.87,'03-koki/4/junsa':.64,'03-koki/5/young':1.16,
    '03-koki/6/women':-1.24,'03-koki/6/kakari':2.68,
    '03-koki/7/kikuchi':.95,'03-koki/7/kakari':-.64,
    '03-koki/9/kikuchi':2.15,'03-koki/9/kakari':1.05,
    '07-kotou-no-oni/0/hatsuyo':-1.23,'07-kotou-no-oni/0/hatsuyo2':-1.23,
    '07-kotou-no-oni/4/miyamagi':-2.37,'07-kotou-no-oni/7/moroto':.65,
    // The opening camera is outside the rock dome. Listen toward the
    // accessible floor inside the hall, not through the cave wall.
    '07-kotou-no-oni/12/moroto':-2.16,
    '13-kokushikan/1/kumashiro':-2.29,'13-kokushikan/2/butler':-1.99,
    '13-kokushikan/5/shojuro':.68,'13-kokushikan/8/guard':-1.12,
    '13-kokushikan/10/critic':-.96,'13-kokushikan/10/kumashiro':.77,
    '13-kokushikan/11/kumashiro':.62,
    '14-main/2/doctor':2.28,'14-main/5/det':-1.33,'14-main/9/mun':1.23,
    '14-main/10/oh':.9,'14-main/15/driver':-1.25,'14-main/15/cop':1.38,
    '14-main/18/clerk':1.18,'14-main/19/park':1.84,
    '18-furenzoku/0/genan':.21,'18-furenzoku/1/kazuma':.66,
    '18-furenzoku/2/keibu':-1.81,'18-furenzoku/4/keibu':1.13,
    '18-furenzoku/5/keibu':1.89,'18-furenzoku/6/moroi':.84,
    '18-furenzoku/7/kose':-2.03,'18-furenzoku/7/kami1':-1.83,
    '18-furenzoku/7/kami2':-1.83,'18-furenzoku/8/k1':-1.16,
    '18-furenzoku/8/k2':-1.16,'18-furenzoku/8/k3':-1.16,
    '18-furenzoku/9/hitomi':.81,'18-furenzoku/11/k1':1.35,
    '18-furenzoku/11/k2':1.35,'18-furenzoku/11/master':.59,
    // Local stance only. Keep the authored prop transform and pick box.
    '05-trent/0/molloy':.66,'05-trent/1/cupples':.78,'05-trent/1/manager':1.16,
    '05-trent/3/murch':.9,'05-trent/4/martin':1.11,'05-trent/5/martin':1.42,
    '05-trent/7/maid':1.08,'05-trent/10/bunner':-1.19,'05-trent/10/marlowe':1.05,
    '05-trent/15/manager':.72,
    '06-big-bow/1/aunt':1.22,'06-big-bow/5/grodman':2.06,'06-big-bow/7/jane':.75,
    '06-big-bow/8/denzil':1.02,'06-big-bow/8/guest':1.26,'06-big-bow/11/aunt':-.74,
    '09-greene/0/chester':2.57,'09-greene/0/nurse':-1.12,'09-greene/2/vonblon':.64,
    '09-greene/3/snitkin':1.92,'09-greene/3/heath':-1.69,'09-greene/4/rex':1.19,
    '09-greene/6/sproot':.62,
    '10-toudaiki/1/sano':.76,'10-toudaiki/1/aki':.66,
    '10-toudaiki/3/azu':1.03,'10-toudaiki/5/azu':-.84,
    '10-toudaiki/7/mita':-1.54,'10-toudaiki/7/azu1':-.78,'10-toudaiki/7/azu2':-1.08,
    '10-toudaiki/8/mita':.88,'10-toudaiki/8/azu':.34,
    '15-tomurai/1/yakuin':.69,'15-tomurai/1/sugimoto':.64,
    '15-tomurai/3/sen0':-1.64,'15-tomurai/3/sen1':-1.64,'15-tomurai/3/yoshioka':1.55,
    '15-tomurai/6/yoshioka':1.46,'15-tomurai/9/yoshioka':1.44,'15-tomurai/12/junsa':2.35,
    '17-nisen-douka/0/shihainin':1.81,'17-nisen-douka/2/banto':-1.53,
    '17-nisen-douka/2/jochu':2.46,'17-nisen-douka/3/okami':1.82,
    '17-nisen-douka/4/watashi':2.08,'17-nisen-douka/7/banto':-1.71,'17-nisen-douka/8/shujin':-.89,
    '16-d-zaka/8/vendor':-.84,
    '07-kotou-no-oni/11/moroto':-1.78,
    '02-leavenworth/2/mary':1.77,'02-leavenworth/7/gryce':1.17,
    '04-injuu/4/shizuko':.92,'04-injuu/7/oldman':1.52,'04-injuu/9/shizuko':.71,
    '04-injuu/10/shizuko':1.79,'04-injuu/11/aoki':2.18,
    '08-yaneura/8/gouda':-.56,
    '11-shinri-shiken/3/otake':1.45,'11-shinri-shiken/6/kakari':-1.01,
    '11-shinri-shiken/9/kasa1':.33,
    '16-d-zaka/2/akechi':1.86,'16-d-zaka/8/kobayashi':-1.31,'16-d-zaka/8/kobayashi2':-1.31,
    '16-d-zaka/10/shujin':1.12,'16-d-zaka/10/akechi':-1.26,'16-d-zaka/10/akechi2':-1.26,
    '08-yaneura/7/kimi1':-.12, '08-yaneura/7/sugi':-.12,
    '11-shinri-shiken/2/g4old':1.14, '11-shinri-shiken/2/g3old':1.14,
    '15-tomurai/1/osada':.08, '18-furenzoku/5/yae':1.68, '18-furenzoku/12/keibu':-.65,
    '05-trent/12/mabel':2.32, '02-leavenworth/6/gryce':-.78,
    '11-shinri-shiken/8/shoki':.81, '15-tomurai/11/ekiin':.34,
    '06-big-bow/3/aunt':.79
  };
  function shoeShade(){
    const map=G.Toon.canvasTex('witness-shadow',64,64,x=>{
      const shade=x.createRadialGradient(32,32,0,32,32,32);
      shade.addColorStop(0,'rgba(18,9,7,.66)');shade.addColorStop(.54,'rgba(18,9,7,.29)');
      shade.addColorStop(1,'rgba(18,9,7,0)');x.fillStyle=shade;x.fillRect(0,0,64,64);
    });
    const shadow=new THREE.Mesh(new THREE.PlaneGeometry(.46,.46),
      new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
    shadow.rotation.x=-Math.PI/2;
    shadow.userData.noPick=true;
    return shadow;
  }
  function make(o = {}, who = null) {
    if (o.masque && G.CastMotion && !o._npcPreview) return G.CastMotion.guest(o);
    const holder = new THREE.Group();
    if (o._npcPreview) holder.userData.npcPreview = true;
    else if(who)holder.userData.hostTurn=welcomeTurns[who.theme+'/'+G.Play?.cur?.n+'/'+who.id];
    holder.userData.doze=o.seatedDoze&&!o._npcPreview;
    if(!o._npcPreview&&who){
      const n=G.Play?.cur?.n;
      const id=identity(who,o);
      if(id||who.theme==='10-toudaiki'&&n===2){
        holder.userData.stationary=!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const actor=who.theme==='10-toudaiki'&&n===2?
          (o.hat==='hunting'?'azu':o.hat==='kepi'?'kazama':'mita'):id;
        holder.userData.stance=stances[who.theme+'/'+n+'/'+actor];
        holder.userData.roleScene=who.theme;
        // An approach from the old doorway can be behind the new entrance
        // pose. Only live, standing witnesses turn a shoulder to listen.
        holder.userData.turnToListener=!!holder.userData.hostTurn &&
          /^(03|07|13|14|18)-/.test(who.theme)&&!o.ghost&&!holder.userData.stationary;
        holder.userData.coach=who.theme==='15-tomurai'&&n===0;
        holder.userData.profile=actor;
        if(who.theme==='10-toudaiki'&&n===2&&o.hat==='hunting')holder.userData.hostTurn=.54;
        if(who.theme==='15-tomurai'&&Number.isInteger(o.platformCoat)){
          // The witnesses are watching the train, not posing for the visitor.
          holder.userData.hostTurn=[.23,-.24,.29,-.55,-.66][o.platformCoat];
        }
      }
      if(who.theme==='10-toudaiki'&&n===2&&o.hat==='cap'){
        holder.userData.radioOfficer=true;
        holder.userData.hostTurn=-.34;
      }
      if(who.theme==='11-shinri-shiken'&&n===9&&who.id==='kasa1')holder.userData.judge=true;
      if(who.theme==='16-d-zaka'&&n===2&&who.id==='akechi')holder.userData.browsing=true;
    }
    holder.userData.cab=!o._npcPreview&&who?.theme==='15-tomurai'&&who.id==='osada'&&G.Play?.cur?.n===1;
    holder.userData.storyteller=!o._npcPreview&&who?.theme==='15-tomurai'&&who.id==='oldman'&&G.Play?.cur?.n===0;
    if(who?.theme==='16-d-zaka' && /^akechi2?$/.test(who.id) && G.Play?.cur?.n===9)holder.userData.studyHost=true;
    if(who?.theme==='16-d-zaka'&&who.id==='akechi'&&G.Play?.cur?.n===1)holder.userData.cafeHost=true;
    const scene=!o._npcPreview&&who?who.theme+'/'+G.Play?.cur?.n:'';
    if(scene&&!holder.userData.stance)holder.userData.stance=stances[scene+'/'+who.id];
    const s0 = { h: o.height || (o.bottom === 'skirt' ? 1.58 : 1.72) };
    // 자리 상자(안 보임): 방이 크기를 재고 부딪힘을 잡는 데 쓴다(팔 벌린 T자 모양으로 재지 않게)
    if(holder.userData.doze)s0.h=1.20;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, s0.h, 0.32), hullOff);
    box.position.y = s0.h / 2; box.userData.npcBox = true; holder.add(box);
    const crowded=scene==='02-leavenworth/2'||scene==='03-koki/4'||scene==='03-koki/6'||scene==='03-koki/8';
    if(holder.userData.stance||crowded){
      // The narrow entrance view through two rows of witnesses must hit
      // the visible body. Keep the authored box for navigation only.
      const contact=box.clone(),[x,z,rise=0]=holder.userData.stance||[0,0];
      box.userData.noPick=true;
      contact.userData.noMeasure=true;
      contact.position.x=x;contact.position.z=z;contact.position.y+=rise;
      if(crowded){
        // The empty space over a shoulder must not intercept a visible
        // face in the row behind. Both parts keep the same witness ID.
        const head=contact.clone(),neck=s0.h-.32;
        contact.scale.y=neck/s0.h;
        contact.position.y=rise+neck/2;
        head.scale.set(.55,.35/s0.h,.78);
        head.position.y=rise+neck+.175;
        holder.add(head);
      }
      holder.add(contact);
    }
    if(who?.theme==='01-yellow-room'&&o._yellow){
      const w=holder.userData.witness=o._yellow;
      w.box=box;
      box.visible=false;
      box.userData.spaceEntry=w.entry;
      box.scale.set(.88,w.seat?.83:1,.93);
      box.position.y=w.seat?s0.h*.415:s0.h/2;
    }
    const kind = (who && G.NpcLooks && G.NpcLooks[who.theme] && ((G.NpcLooks[who.theme][who.id] || G.NpcLooks[who.theme][who.name] || {}).sex)) || o.sex || (o.bottom === 'skirt' ? 'f' : 'm');
    const go = () => { const s = resolve(o, who, kind); if (s && dress(holder, s)) { live.add(holder); return true; } return false; };
    if (base[kind]) go();
    else load(kind).then((b) => {
      if (holder.userData.previewClosed) return;
      if (!(b && go()) && !holder.userData.witness && G.Npc3D.fallback) holder.add(G.Npc3D.fallback(o));
    });
    return holder;
  }

  // Live witnesses have an existing investigation (door, sabots, counter…),
  // not a second copy of its dialogue, conditions or save state. The two
  // reconstructions in the bedroom and gallery must not give away who was there.
  const jacques={name:'자크 영감',role:'jacques',height:1.65,topColor:'#575248',hairColor:'#b9b2a4',hatColor:'#393845'};
  const yellowCast={
    1:{role:'darzac',name:'로베르 다르작',owner:'pdoor',at:[7.16,.34,10.93,-.12],
       height:1.77,topColor:'#373a4b',bottomColor:'#302e38',hairColor:'#453327',change:'route_open'},
    2:{role:'guard',name:'헌병',owner:'labdoor',at:[3.38,0,1.909,-.51],phase:'1026',
       height:1.73,hat:'kepi',hatColor:'#292b41',topColor:'#343748',hairColor:'#422e26',change:'card_open'},
    3:{role:'professor',name:'스탕제르송 교수',owner:'deskW',at:[1.24,0,4.01,-1.41],phase:'1026',
       height:1.72,seat:.56,topColor:'#59473c',hairColor:'#a8a49c',change:'cab.open'},
    5:{...jacques,owner:'jac',at:[1.25,0,2.67,.22],seat:.66,change:'got_jtale2'},
    6:{role:'larsan',name:'프레데릭 라르상',owner:'cane',at:[10.86,.05,6.61,.55],
       height:1.76,topColor:'#51453b',hairColor:'#635749',hat:'bowler',hatColor:'#393430',change:'got_claims'},
    7:{role:'keeper',name:'마티외 영감',owner:'counter',at:[8.44,0,2.55,-1.44],
       height:1.69,topColor:'#654437',hairColor:'#9b968c',change:'meat'},
    8:{role:'elder',name:'앙주누 할멈',owner:'cat',at:[2.76,0,.89,-.29],
       height:1.49,sex:'f',topColor:'#564455',hairColor:'#b0a69d'},
    10:{...jacques,owner:'lantern',at:[4.30,.34,4.43,.47],phase:'night',change:'yard_ok'}
  };

  // Only the key is new. Its pivot is a finger on the rig, not the camera.
  function doorKey(w,hand){
    const brass=new THREE.MeshPhongMaterial({color:0xd6a959,specular:0xfad585,shininess:22});
    const key=w.key=new THREE.Group();
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.019,.0037,6,18),brass);
    const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.075,7),brass);
    const bit=new THREE.Mesh(new THREE.BoxGeometry(.022,.017,.007),brass);
    shaft.position.y=-.053;bit.position.set(.008,-.083,0);
    key.add(ring,shaft,bit);
    hand.add(key);key.position.set(.066,-.024,-.011);
  }
  function yellowWitness(c,d,root,still){
    const part=yellowCast[c.n];
    if(!part||!usable())return;
    const entry=d.entries.find(e=>e.id===part.owner&&e.interactive);
    if(!entry)return;
    const w={entry,still,seat:part.seat,role:part.role,time:0,respond:9,changed:9,
      met:0,near:false,done:!!c.st.flags?.[part.change],phase:part.phase};
    const actor=make({...part,_yellow:w},{theme:c.themeId,id:part.role,name:part.name});
    const [x,y,z,turn]=part.at;
    actor.position.set(x,y,z);actor.rotation.y=turn;actor.name='Witness '+part.role;
    if(!part.seat&&G.Toon?.canvasTex){
      w.shadow=shoeShade();
      w.shadow.position.set(0,.004,.035);
      w.shadow.visible=!!w.pose;actor.add(w.shadow);
    }
    w.current=()=>entry.visible&&(!part.phase||c.st.phase===part.phase);
    w.doneNow=()=>!!c.st.flags?.[part.change];
    actor.visible=w.current();root.add(actor);
    // Refresh once to include the holder's cheap hit box in the normal ray
    // cache. Never traverse the skinned meshes in a pointer handler.
    G.Space.refresh();
    function listen(p){
      if(!still&&actor.visible&&p&&(entry.p===p||part.owner===(p._id||p.id)))w.respond=0;
    }
    function close(){
      actor.userData.previewClosed=true;
      live.delete(actor);
      root.remove(actor);
      w.box.geometry.dispose();
      const bones=new Set();
      w.pose?.model.traverse(m=>{if(m.skeleton)bones.add(m.skeleton)});
      for(const bone of bones)bone.dispose();
      w.materials?.forEach(m=>m.dispose());
      if(w.key){
        for(const m of w.key.children)m.geometry.dispose();
        w.key.children[0].material.dispose();
      }
      for(const mesh of [w.cap,w.shadow])if(mesh){mesh.geometry.dispose();mesh.material.dispose()}
    }
    return {listen,close};
  }

  // 확대창이 떼어 낸 포장 그룹에 인물의 부모가 남아 있어 tick의 parent 검사만으로는
  // 해제되지 않는다. 빌린 메시와 텍스처는 남겨 두고 이 창의 뼈와 복제 재질만 반환한다.
  function releasePreview(root) {
    root?.traverse(h => {
      if (!h.userData.npcPreview || h.userData.previewClosed) return;
      h.userData.previewClosed = true;
      live.delete(h);
      const mats = new Set(), bones = new Set();
      h.userData.npc?.model.traverse(m => {
        if (m.skeleton) bones.add(m.skeleton);
        if (m.isMesh && m.visible) for (const mt of [].concat(m.material)) {
          if (mt && mt !== hullOff) mats.add(mt);
        }
      });
      for (const mt of mats) mt.dispose();
      for (const sk of bones) sk.dispose();
    });
  }

  // ---------- 매 프레임: 팔 내리고 서서 숨쉬고, 눈을 깜빡이고, 가까이 오면 고개를 돌려 본다 ----------
  const _hw = new V(), _d = new V(), _q = new THREE.Quaternion();
  const flex = [1.12, 1.42, .86], fingerWeight = { Index: .82, Middle: 1, Ring: 1.13, Little: 1.22 };
  const thumbTurn = [.39, .16, .12], thumbFold = [.16, .18, .105], thumbRoll = [-.32, -.045, 0];
  function arm(upper, lower, wrist, rest, sg, idle, breath, shift, settle) {
    if(idle.doze || (idle.storyteller && sg===1)){
      // A passenger rests both forearms over his knees. Across the aisle
      // the old man checks his inside pocket while he speaks.
      const nap=idle.doze;
      if(upper)upper.rotation.set((nap?.09:.21)+.012*breath,0,sg*(nap?1.286:1.274));
      if(lower)lower.rotation.set(0,-sg*(nap?.925:1.70+.08*settle),sg*(nap?.337:1.015+.03*shift));
      if(wrist&&rest){wrist.quaternion.copy(rest);wrist.rotateY(-sg*(nap?.13:.24));wrist.rotateX(.15*sg)}
      return;
    }
    // 팔꿈치가 몸통보다 약간 뒤에 있고 손은 그보다 앞으로 온다. 긴 소매는 옆선에서 띄운다.
    const lead = sg === idle.side;
    const lift = lead ? .12 * settle : 0;
    if(idle.cafe){
      upper?.rotation.set(.033+.01*breath,0,sg*((sg>0?1.314:1.28)+.013*shift));
      lower?.rotation.set(0,-sg*((sg>0 ? .26 : .23)+.035*settle),sg*.045);
      if(wrist&&rest){
        wrist.quaternion.copy(rest);wrist.rotateX(sg*.14);wrist.rotateY(sg*.07);
      }
      return;
    }
    if(idle.reading){
      // Offset elbows and relax the fingers along the sleeve. One hand
      // comes forward without reversing the wrist or rotating the legs.
      upper?.rotation.set(.07+.006*breath,0,sg*((lead ? 1.29 : 1.31)+.009*shift));
      lower?.rotation.set(0,-sg*((lead ? .24 : .19)+.021*settle),sg*.03);
      if(wrist && rest){
        wrist.quaternion.copy(rest);
        wrist.rotateX(sg*(lead ? .14 : .085));
        wrist.rotateY(sg*(lead ? .09 : .04));
        wrist.rotateZ(sg*.05);
      }
      return;
    }
    if (upper) upper.rotation.set(-.055 + .012 * breath + (lead ? .036 : -.018) + lift * .23,
      0, sg * (idle.drop + .009 * breath + .009 * shift - lift * .14));
    if (lower) lower.rotation.set(0, -sg * (idle.bend + (lead ? .068 : -.025) + lift + .014 * breath), sg * .034);
    if (wrist && rest) {
      wrist.quaternion.copy(rest);
      wrist.rotateX(sg * (.085 + lift * .34));
      wrist.rotateY(sg * (.035 - lift * .22));
    }
  }
  // Shoulder leads the forearm; the wrist and fingers follow later. A pause
  // between glances keeps nearby speakers from tracking like a camera turret.
  const beat=(t,up,hold,down)=>{
    const x=Math.min(1,Math.max(0,Math.min(t/up,(hold+down-t)/down)));
    return x*x*(3-2*x);
  };
  function speak(n,w,attention){
    const B=n.B, br=Math.sin(w.time*n.idle.pace);
    if(!w.near && attention>.32){w.near=true;w.met=0}
    if(w.near && attention<.08)w.near=false;
    const settled=w.still, t=w.time;
    const reply=settled?0:Math.min(w.respond,w.met+.12,w.changed);
    const look=beat(reply,.22,.44,.55);
    const reach=beat(reply-.06,.39,.94,.61);
    const move=beat(reply-.17,.35,.94,.64);
    const settle=beat(reply-.29,.38,1.05,.72);
    const relax=settled?0:beat((t+n.ph)%9.3,.78,1.2,1.05);
    const nod=settled?0:beat(reply-.35,.23,.66,.45);
    const finish=settled?0:beat(w.changed,.4,.98,.72);
    const armPose=(side,tilt,drop,bend,fold,wrist,turn)=>{
      const left=side===1, upper=left?B.lUA:B.rUA, lower=left?B.lLA:B.rLA;
      const hand=left?B.lH:B.rH, home=left?n.rest.lH:n.rest.rH;
      upper?.rotation.set(tilt+.009*br,0,side*drop);
      lower?.rotation.set(0,-side*bend,side*fold);
      if(home&&hand){
        hand.quaternion.copy(home);
        hand.rotateX(side*wrist);hand.rotateY(side*turn);
      }
    };
    // The poses are not tied to the correctness of a guess. A state change
    // can acknowledge an already earned event, never a partially guessed one.
    let turn=0, lean=.024, curl=0, side=n.idle.side;
    switch(w.role){
      case 'darzac':
        side=-1;
        armPose(-1,.13+.14*reach,1.32,1.62+.28*move+.06*br,.89-.5*finish,.18,.12+.14*settle);
        curl=.38;
        turn=.16*finish;lean=.04+look*.042;
        break;
      case 'guard':
        side=1;
        armPose(1,.03+.24*reach,1.31-.11*reach,.29+1.15*move,.14+.18*move,.11+.42*settle,.10);
        turn=-.052*reach;curl=-.17*settle;
        break;
      case 'professor':
      case 'jacques':
        if(w.seat){
          const reading=w.role==='professor';
          side=reading?1:-1;
          const lift=reading?.09:.33;
          armPose(side,.19+lift*reach,1.39,.89+lift*move,.44+.08*move,.11,.08+.13*settle);
          armPose(-side,.17,1.37,.91+.07*relax,.34,.12,.09);
          turn=reading?(.16+.21*n.focus):-.07*reach;
          lean=(reading?.15:.10)+.035*relax-.07*look;
        }else{
          side=1;armPose(1,.10+.08*reach,1.36,.57+.41*move,.35,.18,.09);
          lean=.06;
        }
        break;
      case 'larsan':
        side=1;
        armPose(1,.12+.10*reach,1.37,.42+.49*move,.21+.36*move,.12,.07+.13*settle);
        turn=.1*reach;lean=.065-.053*look;
        break;
      case 'keeper':
        // One arm rests just above the other, with the wrists inside the
        // sleeves' silhouette. The upper arm releases when he relents.
        side=-1;
        armPose(1,.19,1.33,2.18+.027*br,1.18,.1,-.17);
        armPose(-1,.43+.08*reach,1.33,2.22-.64*finish,1.01-.42*finish,.05,-.21);
        lean=.012+.062*reach;
        break;
      case 'elder':{
        side=-1;
        // Her attention returns to the cat between conversations.
        const stroke=settled?0:beat((t+.4)%8.6,1.25,3.12,1.35)*(1-.76*look);
        const brush=stroke*Math.sin(5*t);
        lean=.10+.56*stroke-.05*look;turn=-.11*stroke;
        armPose(-1,.22+.76*stroke+.13*brush,1.37+.12*stroke,.37-.16*stroke,.14+.013*brush,.12,.10);
        armPose(1,.06+.34*stroke,1.28,.34+.27*stroke,.12,.11,.07);
        if(B.head)B.head.rotation.x-=.3*stroke;
        curl=-.13*stroke;
        break;
      }
    }
    if(curl)for(const [b,sg,f,j] of B.fing){
      if(sg===side&&f!=='Thumb')b.rotation.z+=sg*curl*flex[j]*fingerWeight[f];
    }
    if(B.spine){B.spine.rotation.x-=lean;B.spine.rotation.y+=turn}
    if(B.neck)B.neck.rotation.x+=.48*lean;
    if(B.chest)B.chest.rotation.x+=.017*nod;
    if(B.head){B.head.rotation.x-=.083*nod;B.head.rotation.z+=.031*look*side}
    if(w.key){
      w.key.parent.getWorldQuaternion(_q);
      w.key.quaternion.copy(_q.invert());
      w.key.rotateY(.46+.24*settle);w.key.rotateZ(.13*(move-settle)+.025*br);
    }
  }
  // A glance, a late nod and the hand following it. Give the reply a
  // cooldown: brushing past the character should not restart the gesture.
  function acknowledge(n,dt,attention){
    if(n.answerTime==null)n.answerTime=10;
    n.answerTime+=Math.min(dt,.085);
    if(!n.attending&&attention>.39){
      n.attending=true;
      if(n.answerTime>3.5)n.answerTime=0;
    }else if(attention<.11)n.attending=false;
    return n.answerTime;
  }
  function pose(n, dt, time, eye, holder) {
    const B = n.B, idle = n.idle, t = time + n.ph, br = Math.sin(t * idle.pace);
    const shift = Math.sin(t * .42), settle = Math.pow(.5 + .5 * Math.sin(t * .67 + n.ph), 8);
    arm(B.lUA, B.lLA, B.lH, n.rest.lH, 1, idle, br, shift, settle);
    arm(B.rUA, B.rLA, B.rH, n.rest.rH, -1, idle, br, -shift, settle);
    // 엄지의 기본 축은 검지와 달리 이미 손바닥 바깥을 향한다. 엄지 밑동을 안으로 모으고 끝은 편다.
    for (const [b, sg, f, j] of B.fing) {
      const ease = sg === idle.side ? settle : 0;
      if (f === 'Thumb') b.rotation.set(thumbRoll[j], sg * (thumbTurn[j] + .024 * ease), sg * thumbFold[j]);
      else b.rotation.set(0, 0, sg * flex[j] * fingerWeight[f] * (idle.fold - .048 * ease + .008 * br));
    }
    // 무게 이동은 발이 밀리지 않도록 골반 위에서만 표현한다.
    if (B.lS) B.lS.rotation.z=(idle.reading ? .064 : .032)+.009*br;
    if (B.rS) B.rS.rotation.z=-(idle.reading ? .031 : .026)-.006*br;
    if (B.chest) B.chest.rotation.set(-br * .014, .022 * idle.side * settle+(idle.reading ? .083 : 0), -.009 * shift);
    if (B.spine) B.spine.rotation.set(.01 * br, Math.sin(t * .21) * .025, .014 * idle.side + .017 * shift);
    // 고개: 3.5 m 안에 들어오면 그쪽을 본다(좌우 ±0.8, 위아래 ±0.3), 아니면 천천히 둘러본다
    let wantY = Math.sin(t * 0.23) * 0.22, wantX = Math.sin(t * 0.31) * 0.04;
    // 확대창의 위쪽 카메라를 향해 시선을 조금 들어 모자챙에 눈이 가리지 않게 한다.
    if (holder?.userData.npcPreview) wantX += .24;
    let attention=holder?.userData.npcPreview ? .74 : 0;
    let shoulder=0, ear=0;
    if (eye && holder && B.head) {
      B.head.getWorldPosition(_hw);
      _d.copy(eye).sub(_hw);
      const dist = _d.length();
      if (dist < 3.5 && dist > 0.2) {
        n.model.getWorldQuaternion(_q); _d.applyQuaternion(_q.invert());   // 모델 좌표(앞 -z)
        const yaw = Math.atan2(-_d.x, -_d.z), pitch = Math.atan2(_d.y, Math.hypot(_d.x, _d.z));
        if (Math.abs(yaw) < 1.6) {
          wantY = Math.max(-0.8, Math.min(0.8, yaw)); wantX = Math.max(-0.3, Math.min(0.3, pitch));
          attention=Math.min(1,(3.5-dist)/1.45)*(1-Math.abs(yaw)*.18);
        }
        if(holder.userData.turnToListener&&dist<2.68&&!n.s.ghost){
          // Lock the side through the +/- pi seam to avoid a snap when
          // the camera crosses directly behind the listener.
          if(!n.earSide||Math.abs(yaw)<2.72)n.earSide=yaw<0?-1:1;
          const amount=Math.min(1,(2.68-dist)/.96);
          ear=n.earSide*Math.abs(yaw);
          shoulder=n.earSide*Math.min(.82,Math.max(0,Math.abs(yaw)-.58)*.72)*amount;
          if(Math.abs(ear)>=1.6){
            wantY=n.earSide*.91*amount;
            wantX=Math.min(.17,Math.max(-.11,pitch))*amount;
            attention=.57*amount;
          }
        }
      }
    }
    if(holder?.userData.turnToListener){
      if(!shoulder)n.earSide=0;
      n.turn=(n.turn||0)+(shoulder-(n.turn||0))*(1-Math.exp(-3.6*dt));
      B.spine.rotation.y+=n.turn*.45;
      B.chest.rotation.y+=n.turn*.55;
      if(ear&&Math.abs(ear)<1.6)wantY=Math.min(.82,Math.max(-.82,ear-n.turn));
    }
    if(holder?.userData.cab){
      // The driver is almost two metres above the platform.
      B.spine.rotation.x-=.075;
      wantX=-.42+.018*br;
    }
    if(holder?.userData.radioOfficer){
      // At the stair landing the listener is close, just above eye level.
      // Keep the head from pitching into the collar as the camera passes.
      wantX=Math.min(.19,Math.max(-.13,wantX));
      wantY=Math.min(.55,Math.max(-.55,wantY));
      B.spine.rotation.x-=.035;
    }
    if(holder?.userData.judge){
      // Pause with one sleeve held at the wrist. The desk and the visiting
      // card must stay readable while his attention shifts to the guest.
      const hold=.5+.5*Math.sin(t*.64);
      B.rUA?.rotation.set(.25+.02*br,0,-1.32);
      B.rLA?.rotation.set(0,1.87+.13*hold,-1.05);
      B.lUA?.rotation.set(.10+.01*br,0,1.37);
      B.lLA?.rotation.set(0,-1.55-.09*hold,.77);
      B.chest.rotation.y+=.034*hold;
      wantX-=.101*settle;
    }
    if(holder?.userData.browsing){
      // He is looking into the empty shop and turns to address the player.
      const glance=beat((t+1)%8.3,.9,2.04,1.15);
      B.chest.rotation.y-=.18*glance;
      wantY-=.88*glance;
    }
    if(idle.doze){
      const nod=(.5+.5*Math.sin(t*1.15))**4;
      B.spine.rotation.x=.071+.013*br;
      B.chest.rotation.x=.038+.027*nod;
      wantY=.038*shift;wantX=-.23-.24*nod;attention=0;
    }
    const actor=holder?.userData.profile;
    if(actor&&!holder.userData.stationary&&!n.s.ghost){
      const reply=acknowledge(n,dt,attention), listen=beat(reply,.42,.95,.82);
      const nod=beat(reply-.22,.28,.36,.49);
      const glance=beat(t%9.7,.86,1.57,1.23)*(1-attention);
      if(holder.userData.coach){
        // One chassis motion with two different lags. Neither the feet nor
        // the pick volumes move as the carriage runs across the rail joints.
        const phase=time*2.04-(idle.doze?.32:.13);
        const roll=.016*Math.sin(phase)+.008*Math.sin(phase*2.36);
        B.spine.rotation.z+=roll;B.chest.rotation.z+=roll*.76;
        if(idle.doze){
          wantY+=.12*Math.sin(t*.69);
          wantX-=.047*Math.cos(phase);
        }else{
          const press=beat(t%6.8,.62,1.16,.92);
          B.lUA.rotation.x+=.057*press;
          B.lLA.rotation.y-=.081*press;
          wantX-=.093*nod+.16*press;
        }
      }else if(actor==='park'){
        // The blind fortune teller turns an ear to the voice, never his eyes.
        wantY=(n.earSide||1)*(.19+.17*listen)+.017*br;wantX=-.11-.07*nod;
        B.chest.rotation.y+=.081*listen;
        B.lLA.rotation.y-=.46+.044*br;
        attention=0;
      }else if(holder.userData.roleScene==='03-koki'){
        const listening=actor==='kikuchi'||actor==='kakari';
        const worker=actor==='women'||actor==='banin'||actor==='kogashira';
        if(listening){
          B.chest.rotation.y+=.12*glance;
          B.rUA.rotation.x+=.094*listen;B.rLA.rotation.y+=.49*listen;
          wantX-=.068*nod;wantY+=.37*glance;
        }else if(worker||actor==='shina'||actor==='mother'||actor==='father'){
          const fatigue=.44+.27*br+.15*shift;
          B.spine.rotation.x+=.093*fatigue;
          B.lLA.rotation.y-=.25*fatigue+.17*listen;
          wantX-=.15*glance+.072*nod;
          wantY+=.21*glance*idle.side;
        }
      }else if(actor==='kumashiro'||actor==='keibu'||actor==='kose'||actor==='hazekura'){
        const inward=actor==='kose'||actor==='hazekura';
        B.chest.rotation.y+=(inward?-.063:.094)*listen;
        B.rUA.rotation.x+=.13*listen;
        B.rLA.rotation.y+=(inward?.34:.65)*listen;
        wantY+=(inward?-.33:.25)*glance;
        wantX-=.103*nod+.076*glance;
      }else if(actor==='moroto'||actor==='miyamagi'||actor==='mun'||actor==='oh'){
        const studying=actor==='mun'||actor==='miyamagi';
        B.chest.rotation.x+=(studying?.069:.026)*listen;
        B.lLA.rotation.y-=(studying?.39:.16)*listen;
        wantX-=(studying?.21:.067)*glance+.05*nod;
        wantY+=.32*glance*idle.side;
      }else if(actor==='genan'||actor==='usher'||actor==='butler'||actor==='yae'){
        B.spine.rotation.x+=.081*listen;
        B.chest.rotation.x+=.052*nod;
        wantX-=.118*nod;
        wantY+=(actor==='genan'?-.36:.17)*glance;
      }else if(actor==='anma'){
        // Listen with one ear. Do not have the blind student track the lens.
        wantY=.22+.13*listen;wantX=-.086-.052*nod;
        B.chest.rotation.y+=.10*listen;
      }else if(actor==='kazama'||actor==='shunin'){
        // Unsteady hands described in the candle and payroll statements.
        const tremor=.016*Math.sin(29*t)+.008*Math.sin(34.7*t);
        B.rUA.rotation.x+=.23+.052*listen;
        B.rLA.rotation.y+=.62+.27*listen+tremor;
        B.rLA.rotation.z-=.17+.1*listen;
        B.rH.rotation.z+=tremor;
        wantX-=.19*glance+.097*nod;
      }else if(actor==='mita'||actor==='sano'||actor==='sugimoto'||actor==='sen'){
        wantY+=.32*glance;
        wantX-=.10*nod+.14*glance;
        B.chest.rotation.y+=.119*glance;
        B.rUA.rotation.x+=.095*listen;
        B.rLA.rotation.y+=.36*listen;
      }else if(actor==='azu'||actor==='grodman'||actor==='heath'||actor==='molloy'){
        // A measured half-raised forearm while speaking. Clear of the coat.
        B.lUA.rotation.x+=.20*listen;
        B.lLA.rotation.y-=.72*listen;
        B.lLA.rotation.z+=.19*listen;
        wantX-=.063*nod;
        B.chest.rotation.y-=.066*listen;
      }else if(actor==='aunt'||actor==='cupples'||actor==='mabel'||actor==='rex'){
        B.chest.rotation.x+=.039+.027*listen;
        B.rUA.rotation.x+=.064;B.rLA.rotation.y+=.21+.13*listen;
        wantX-=.22*glance+.092*nod;
        wantY-=.28*glance;
      }else if(actor==='martin'||actor==='sproot'||actor==='waiter'||actor==='banto'||actor==='jochu'||actor==='okami'){
        B.spine.rotation.x+=.071*listen;
        wantX-=.13*nod+.045*listen;
        B.chest.rotation.x+=.04*nod;
      }else if(actor==='nurse'||actor==='obrien'||actor==='jane'||actor==='maid'){
        const cover=actor==='nurse'||actor==='jane';
        wantX-=.187*glance+.09*nod;
        B.chest.rotation.y+=(cover?-.093:.086)*glance;
        if(cover)B.rLA.rotation.y+=.34;
        else B.lLA.rotation.y-=.28;
      }else if(n.s.crowd||actor==='yoshioka'||actor==='ekiin'||actor==='junsa'){
        wantY+=.36*glance*idle.side;wantX-=.067*nod;
        B.chest.rotation.y+=.118*glance*idle.side;
      }else if(!holder.userData.cab){
        wantX-=.072*nod;wantY+=.18*glance*idle.side;
      }
    }
    if(actor==='park'&&holder.userData.stationary){wantY=.12;wantX=-.11;attention=0}
    const w=holder?.userData.witness;
    if(w){
      const stray=w.still?0:beat((w.time+n.ph*2)%7.8,.58,1.02,.9);
      const down=w.role==='elder'||w.role==='larsan'||w.seat;
      const away=(1-Math.min(1,attention*1.62));
      const rest=(down?-.24:-.07)+.032*br;
      wantX+=(rest-wantX)*away-.062*stray;
      wantY+=.107*stray*idle.side;
      if(w.still){wantX=rest;wantY=0;attention=0}
    }
    n.focus+=(attention-n.focus)*(1-Math.exp(-dt*4));
    const emphasis=(idle.reading ? .20 : .11)*n.focus*(.94+.06*br);
    for(const [mesh,index] of n.listening)mesh.morphTargetInfluences[index]=emphasis;
    const kk = Math.min(1, dt * 3);
    n.lookY += (wantY - n.lookY) * kk; n.lookX += (wantX - n.lookX) * kk;
    if (B.neck) B.neck.rotation.set(n.lookX * 0.4, n.lookY * 0.4, 0);
    if (B.head) B.head.rotation.set(n.lookX * 0.6, n.lookY * 0.6, 0);
    if(w)speak(n,w,attention);
  }
  function tick(dt, time, eye) {
    const t = time / 1000;
    const c=G.Play?.cur;
    if(c?.themeId==='19-dogura-magura'&&c.n===6)G.CastMotion?.yard?.(c,t);
    for (const h of live) {
      if (!h.parent) { if ((h.userData.gone = (h.userData.gone || 0) + dt) > 3) live.delete(h); continue; }
      h.userData.gone = 0;
      const n = h.userData.npc; if (!n) continue;
      const w=h.userData.witness;
      if(w){
        h.visible=w.current();
        if(!h.visible)continue;
        if(w.shadow)w.shadow.visible=true;
        if(w.still)continue;
        const done=w.doneNow();
        if(done&&!w.done)w.changed=0;
        w.done=done;
        const delta=Math.max(0,Math.min(.085,dt));
        w.time+=delta;w.met+=delta;w.respond+=delta;w.changed+=delta;
        pose(n,delta,w.time,eye,h);
      }else pose(n, dt, t, h.userData.npcPreview ? null : eye, h);
      n.blinkT -= dt; if (n.blinkT < 0) { n.blink = 0.16; n.blinkT = 2.4 + Math.random() * 3.5; }
      let bv = 0; if (n.blink > 0) { n.blink -= dt; bv = Math.sin(Math.max(0, n.blink) / 0.16 * Math.PI); }
      (h.userData.blink || []).forEach(([m, i]) => { m.morphTargetInfluences[i] = n.idle.doze?1:bv; });
    }
  }

  G.Npc3D = { preload, usable, make, tick, resolve, releasePreview, yellowWitness, fallback: null, all: () => [...live] };
})();
