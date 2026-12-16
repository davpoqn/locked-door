// Feedback on an explicit selection. Only visible geometry and its public
// name participate. Never read puzzles, available actions or future state.
window.G=window.G||{};
G.Contact194=(()=>{
  const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
  const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
  const reduced=()=>!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const groups=[
    ['part',/fusuma|shoji|amado|미닫이|장지문|맹장지|병풍|덧문/],
    ['survey',/yaneura-(bay|corner)|-house|veranda|ceiling|fushiana|열차|기관차|집터|구간|관사|천장|구멍|계단|통로|틈새|갱도|거적 밑|인형|조각상|시신|사당|바다|골목길/],
    ['dust',/tile|gravel|steps|floor|path|sand|타일|자갈|바닥|흙먼지|마룻바닥|먼지|모래|진흙|발판/],
    ['heat',/fireplace|hibachi|가스등|벽난로|촛대|양초|화로|불꽃|불빛|야간등|촛불|작업등|전등|등잔/],
    ['cord',/rope|cord|끈|새끼줄|밧줄|실타래|노끈|로프|도르래|줄 끝/],
    ['trail',/footprint|boot-print|track|shoe-print|발자|발끝|흔적|자국|핏방울|혈흔|흙길|바퀴 자국/],
    ['leaf',/bush|shrub|hedge|ivy|flower|grass|leaf|plant|수풀|풀숲|화단|넝쿨|덤불|잎|화분|갈대|꽃밭/],
    ['seat',/bench|chair|sofa|seat|의자|벤치|긴의자|소파|평상|좌석/],
    ['slide',/drawer|cupboard|desk|chest|cabinet|shelf|서랍|책상|옷장|찬장|서가|장롱|진열장|문갑/],
    ['page',/letter|newspaper|paper|photo|diary|record|file|note|book|map\b|envelope|card|편지|봉투|종이|문서|일기|장부|쪽지|악보|사진|신문|수첩|엽서|계약서|지도|원고|기록|초대장/],
    ['turn',/door|gate|handle|knob|valve|latch|keyhole|현관|창문|출입|대문|쇠문|손잡이|수도꼭지|빗장|자물쇠|문짝|방문|뒷문/],
    ['dial',/clock|watch|button|switch|dial|radio|시계|다이얼|전화|스위치|단추|버튼|계기판/],
    ['fabric',/cloth|pillow|bed|rug|carpet|curtain|hat\b|coat|이불|천막|손수건|모포|장갑|베개|침대|카펫|커튼|외투|모자/],
    ['glass',/mirror|glass|window|유리|거울|창틀|창가|창살|창고리|액자|그림/],
    ['lift',/bottle|vase|jar|pot\b|mug|cup|lantern|lamp|도자기|단지|항아리|물병|찻잔|유리병|화병|접시|등불|램프/],
    ['pinch',/coin|ring|key\b|thread|chain|jewel|pin\b|열쇠|동전|반지|목걸이|보석|실오라기|성냥|머리카락|바늘|조각/],
    ['page',/scroll|hanshi|log\b|전보|서류|달력|우편|책자|편람|잡지|지폐|장부|차림표|화선지|두루마리|압지|약도|일지|협박장|안내서|지갑|유서|수표|서신|봉함|증서|필사본|원서|증거물 판/],
    ['fabric',/beret|shawl|vest\b|zabuton|가방|양복|치마|숄|방석|베레모|목도리|구두|나막신|베일|신발|양말/],
    ['turn',/panmun|doa\b|hiraki-do|여닫이|판문|쪽문|쪽 문|방 문|문$|장치|금고/],
    ['glass',/창$|들창|문살|mado\b|화상|초상|그림자/],
    ['slide',/oshiire|bako|dansu|벽장|화장대|책장|찻장|선반|탁자|밥상|찬합/],
    ['brace',/tree|stone|wall|fence|pillar|wood|crate|cart|plank|나무|바위|기둥|담장|울타리|벽돌|돌담|판자|상자|수레|탄차|갑옷|불단|벽감|수납함|마차|함석벽/],
  ];
  // Internal prop keys are stable across repeated visits and localisation.
  // Each row covers devices or surfaces whose translated name is ambiguous.
  const cues=[
    {},
    {turn:'pavilion-door oak-door donjon-door',glass:'lavatory-door',leaf:'laurel-bush',water:'pond-edge',drawer:'professor-desk mathilde-desk night-table',seat:'garden-bench',lid:'attic-trunk',fabric:'yellow-mat straw-pallet',frame:'vermouth-chromo'},
    {lift:'sherry-decanter inkstand-pen perfume-flacon',keys:'square-piano',heat:'gasolier base-burner-stove',drawer:'pine-washstand',lid:'writing-box',water:'fish-tank',page:'gryce-report'},
    {dial:'rail-points turbine-pump pump-panel',plate:'signal-board rail-straight',cord:'shimenawa',survey:'lookout-booth roof-crack',water:'drain-ditch',fabric:'covered-body',dust:'fire-debris'},
    {frame:'kakefuda',glass:'sugatami',fabric:'futon-2 amimono nure-katsura',leaf:'shakuyaku',heat:'mantel-gasstove',page:'shinseinen ikensho shizuoka-houkoku'},
    {leaf:'rhododendron-bank hay-stack',keys:'boudoir-grand-piano',dial:'bell-indicator-board',drawer:'escritoire built-in-wardrobe',page:'will-copy harris-ticket',fabric:'evening-collar-blue-tie brown-jacket-cuff'},
    {book:'secret-doctrine crowl-bible',frame:'clerks-poster reward-bill',page:'surgeon-deposition grodman-will',lift:'sulfonal-phial',water:'hip-bath',heat:'gas-stove',dust:'pavement'},
    {keys:'typewriter soroban',leaf:'well-grove',water:'old-well',fabric:'futon-set foil-wrappers',lift:'hotel-inkstand',survey:'cave-hall cave-step',lid:'okamochi'},
    {fabric:'tatami-6 futon-toko',water:'senmen-nagashi',book:'hanzai-sho',turn:'iriguchi-to',lid:'kouri',lift:'ocha-bon'},
    {dial:'library-globe',seat:'ottoman',heat:'crystal-chandelier',book:'gross-handbuch',page:'two-wills',trail:'snow-walk'},
    {plate:'fog-horn vapour-tank weight-tube',page:'light-list tower-plan',fabric:'kazama-jacket futon',lid:'sewing-box',survey:'lighthouse-tower shore-boulders',cord:'tsurube-model'},
    {dial:'galvanometer chronoscope',page:'uketorisho meishi',book:'jirin yosho shutoku-daicho',leaf:'niwa-matsu',water:'chozubachi',cord:'buranko',fabric:'haramaki mantle-kakubo'},
    {page:'loot-list-113',glass:'daubrecq-spectacles',lift:'wine-cognac',lid:'malle-cabine cave-a-liqueur',water:'citerne',fabric:'grabat'},
    {frame:'painting-sisamnes painting-anatomy painting-marseille',keys:'carillon-clavier concert-harp violin-and-bow',water:'surprise-fountain washstand-row',heat:'electric-heater',glass:'dry-plate-shards',plate:'hanging-armor'},
    {keys:'grand-piano',page:'akbo-2 golmok-yakdo hoesin',book:'bangmyeong-chaeksang',part:'common:astra-screen',turn:'ssarimun',drawer:'danjang-jang',heat:'golmok-jeondeung',glass:'gyeongdae-big',leaf:'hwahwan'},
    {cord:'water-hose',dial:'turntable d50-backhead',page:'coach-ticket town-schedule jippousha-receipt station-timetable',book:'sales-ledger',dust:'ash-pit',plate:'rail-chock d50-loco d50-tender',leaf:'dry-branch'},
    {lift:'hiyashi-coffee suzuri',dial:'takujo-senpuki',book:'furuhon-taba hon-dote hon-yama',fabric:'yukata-chugata uchiwa',water:'nagashi',heat:'hettsui kamaba',part:'nikai-degoushi'},
    {keys:'soroban kumihan-dai',page:'kisha-meishi shichi-fuda',book:'koudan-bon',pinch:'nisen-douka kinba',fabric:'furoshiki-zutsumi',plate:'dansaiki',dust:'mikage-shikiishi'},
    {leaf:'kumazasa-thicket',heat:'corridor-sconce andon-stand',water:'kosen-yubune wash-basin shimizu-sink',lift:'flask yakan',fabric:'kaya room-slippers',lid:'ice-box',pinch:'dunhill-lighter'},
    {heat:'bare-bulb incinerator-stove',plate:'ward-nameplate nickel-sterilizer',glass:'specimen-showcase',fabric:'uniform-furoshiki blue-merinos-furoshiki nurse-uniform-set',book:'shitai-daicho nyogetsuji-engi',page:'masaki-testament wakabayashi-report saito-calendar',dust:'eaves-paving'}
  ].map(row=>new Map(Object.entries(row).flatMap(([k,s])=>s.split(' ').map(name=>[name,k]))));
  function kind(p,theme=G.Play?.cur?.themeId){
    if(p.model==='common:person'||/(^|:)red-beard$/.test(p.model))return 'speak';
    const title=String(p.name||'').toLowerCase(),raw=String(p.model||'').toLowerCase(),model=raw.split(':').pop();
    const table=cues[parseInt(raw.includes(':')&&!raw.startsWith('common:')?raw:theme,10)||0];
    const specific=table?.get(raw)||table?.get(model);
    if(specific)return specific;
    const both=model+' '+title;
    for(const [s,re] of [
      ['trail',/boot-print|footprint|shoe-print|발자국|발자취|자국|흔적/],
      ['frame',/painting|portrait|picture-frame|wall-art|액자|유화|초상화|벽걸이|족자/],
      ['glass',/window|mirror|glass-door|창문|유리문|유리창|거울/],
      ['drawer',/drawer|desk\b|chest-of|bureau|dansu|cabinet|서랍|책상|장롱|약장|문갑/],
      ['lid',/\bbox\b|trunk|suitcase|상자|함짝|뚜껑|금고함/],
      ['book',/bookshelf|bookcase|shelf|책장|책꽂이|책더미|서가|고서|장부|책자|수첩|일기장|\bbook\b|ledger|diary/],
      ['keys',/typewriter|piano|organ\b|피아노|타자기|주판/],
      ['water',/pond|fountain|basin|water-surface|개울|연못|분수|수면|우물|대야/],
      ['plate',/rail-|plate\b|배전반|명판|철판|철로|간판|쇠창살/],
      ['fabric',/tatami|futon|다다미|방석|이불/],
    ])if(re.test(both))return s;
    const match=groups.find(([,re])=>re.test(title))||groups.find(([,re])=>re.test(model));
    if(match)return match[0];
    const mat=G.Foley?.material?.(p,null,theme);
    return ({paper:'page',glass:'glass',cloth:'fabric',leaves:'leaf',clockwork:'dial',metal:'plate',
      water:'water',drawer:'drawer',rope:'cord',door:'turn',china:'lift',stone:'brace',earth:'dust',wood:'wood'})[mat]||'survey';
  }

  // This clock is independent of the walk clock and of puzzle animations.
  const times={speak:0,turn:282,drawer:298,part:248,slide:220,leaf:310,frame:274,
    trail:336,water:284,page:265,book:303,lid:254,glass:236,keys:218,dial:222,
    fabric:206,cord:262,heat:204,seat:196,plate:192,wood:178,survey:155,brace:158,
    lift:185,dust:209,pinch:177};
  function begin(p,root,point,options={}){
    const style=kind(p,options.theme);
    const quiet=reduced(),cmd=options.cmd;
    const duration=style==='speak'?0:quiet?94:options.detail?366:
      Math.round((times[style]||180)*(options.seen?.62:1));
    return {style,root,point:point?.clone(),duration,start:performance.now(),quiet,cmd,
      detail:!!options.detail,plan:null};
  }
  function end(a){
    if(!a?.plan)return;
    for(const g of a.plan.privateGeo)g.dispose();
    a.plan=null;
  }
  // Render-only transforms. Nothing is reparented, no shared material is
  // edited, and all picking, collisions and scripted states use the rest pose.
  function plan(a){
    const T=THREE,V=T.Vector3,M=T.Matrix4,root=a.root,k=a.style;
    root.updateWorldMatrix(true,true);
    const inv=root.matrixWorld.clone().invert(),whole=new T.Box3(),parts=[],privateGeo=[];
    const skip=m=>!m.visible||!m.isMesh||m.isSkinnedMesh||m.isInstancedMesh||m.userData.hull||
      m.userData.npcShared||!m.geometry?.attributes?.position||!m.material||
      (Array.isArray(m.material)?m.material.some(x=>!x?.visible||x.opacity===0):!m.material.visible||m.material.opacity===0);
    root.traverseVisible(m=>{
      if(skip(m)||parts.length>=850)return;
      const geom=m.geometry;
      if(!geom.boundingBox)geom.computeBoundingBox();
      const local=inv.clone().multiply(m.matrixWorld),box=geom.boundingBox.clone().applyMatrix4(local);
      if(!Number.isFinite(box.min.x+box.max.x))return;
      const c=box.getCenter(new V()),s=box.getSize(new V());
      parts.push({m,c,s,box,local,area:s.x*s.y+s.z*(s.x+s.y)});
      whole.union(box);
    });
    if(whole.isEmpty())return {privateGeo,parts:[],skins:[],moves:[],hit:new V(),scale:.1,overlay:null};
    const centre=whole.getCenter(new V()),size=whole.getSize(new V()),span=Math.max(.035,size.x,size.y,size.z);
    const hit=a.point?whole.clampPoint(a.point.clone().applyMatrix4(inv),new V()):centre.clone();
    if(!a.point)hit.z=whole.max.z;
    for(const f of parts)f.distance=f.box.distanceToPoint(hit)+.18*f.c.distanceTo(hit);
    parts.sort((l,r)=>l.distance-r.distance);
    const moves=[],skins=[],chosen=new Set();
    const scale=clamp(span*.38,.035,.85),side=hit.x<centre.x?-1:1;
    // Store the rest transform immediately before rendering, so independent
    // room animation (including a moving chair) survives the contact.
    function add(node,position,axis,angle,pivot,type='load',lag=0){
      if(!node||chosen.has(node))return;
      chosen.add(node);
      const parent=node===root?null:inv.clone().multiply(node.parent.matrixWorld);
      moves.push({node,position,axis,angle,pivot,type,lag,parent,back:parent?.clone().invert(),
        saved:new M(),auto:true});
    }
    const spin=(part,axis,angle,pivot,type,delta,lag)=>add(part.m,delta,axis,angle,pivot,type,lag);
    const v=(x=0,y=0,z=0)=>new V(x,y,z);
    const near=fn=>parts.find(fn),largest=fn=>parts.filter(fn).sort((x,y)=>y.area-x.area)[0];
    const flat=f=>f.s.x>.04&&f.s.y<Math.max(.02,f.s.z*.26)&&f.s.z>.044;
    const leaf=f=>f.m.material.userData?.sprigs||f.m.userData.canopy;
    const metal=f=>f.m.material.metalness>.24||/Sphere|Torus|Cylinder/.test(f.m.geometry.type);
    const small=f=>Math.max(f.s.x,f.s.y,f.s.z)<span*.22;
    function bend(f,how){
      const src=f.m.geometry.attributes.position;
      if(src.count>75000||src.isInterleavedBufferAttribute||src.count<3)return;
      const geom=f.m.geometry.clone(),attr=geom.attributes.position;
      privateGeo.push(geom);
      const diff=new Float32Array(attr.count*3),back=f.local.clone().invert(),q=v();
      const width=Math.max(.02,f.s.x),depth=Math.max(.02,f.s.z);
      for(let j=0;j<attr.count;j++){
        q.fromBufferAttribute(src,j).applyMatrix4(f.local);
        const u=(q.x-f.box.min.x)/width,w=(q.z-f.box.min.z)/depth;
        if(how==='leaf'){
          const x=q.x-hit.x,y=q.y-hit.y,z=q.z-hit.z;
          const fall=1/(1+3*(x*x+y*y+z*z)/(scale*scale));
          const strength=clamp((q.y-whole.min.y)/(.39*span))*(.38+fall)*Math.min(.23,span*.145);
          q.x+=strength*Math.tanh(x*12/scale);q.y+=strength*(.28+.13*Math.sin(18*q.x));q.z-=strength*.52;
        }else if(how==='paper'){
          const fold=clamp(((side>0?u:1-u)+w-.86)/1.14);
          const curl=fold*fold*Math.min(width,depth);
          q.y+=curl*.38;q.x-=side*curl*.112;q.z-=curl*.056;
        }else{
          const mass=.17+.83/(1+8*q.distanceToSquared(hit)/(scale*scale));
          const lift=clamp((q.y-whole.min.y)/(.45*Math.max(size.y,.01)));
          q.y-=Math.min(.028,span*.046)*lift*mass;
          q.z-=Math.min(.035,span*.038)*mass*lift;
        }
        q.applyMatrix4(back);diff[3*j]=q.x-src.getX(j);diff[3*j+1]=q.y-src.getY(j);diff[3*j+2]=q.z-src.getZ(j);
      }
      skins.push({node:f.m,src,geom,attr,diff,how});
    }
    const rigid=span>1.85||/^(turn|drawer|glass|part|frame|brace|survey|trail|plate|water|dust|seat|heat)$/.test(k);
    if(!a.quiet){
      if(k==='leaf'){
        for(const f of parts.filter(leaf).slice(0,4))bend(f,'leaf');
        for(const f of parts.filter(f=>!leaf(f)&&f.c.y>whole.min.y+.21*size.y&&small(f)).slice(0,42)){
          const dir=f.c.x<hit.x?-1:1;
          spin(f,'z',-.14*dir,f.c,'leaf',v(scale*.105*dir,.012,-.018),Math.abs(f.c.x-hit.x)*.025);
        }
      }else if(k==='turn'||k==='dial'){
        const dial=k==='dial';
        const handle=near(f=>small(f)&&metal(f)&&f.c.y>whole.min.y+size.y*.21&&
          f.c.y<whole.max.y-size.y*.21&&f.c.z>=centre.z&&f.area>.00022)||
          near(f=>small(f)&&f.c.z>centre.z&&f.area>.00025);
        if(handle){
          const pivot=handle.c.clone();
          if(!a.point||k==='turn')hit.copy(pivot);
          for(const f of parts.filter(f=>small(f)&&f.c.distanceTo(pivot)<Math.min(.094,span*.075)).slice(0,12)){
            spin(f,'z',dial?-.19:-.33,pivot,'catch',v(0,-Math.min(.021,span*.012),-.008));
          }
        }
        // A closed leaf strains against its stop. Never swing through a
        // locked entrance or advance a dial, even when it has no handle.
        const panel=largest(f=>f.s.z<span*.16&&f.s.y>.38*size.y&&f.s.x>.4*size.x);
        if(panel&&!dial&&panel.m!==root)add(panel.m,v(0,0,-.004),null,0,null,'catch');
      }else if(k==='drawer'||k==='slide'){
        const front=nearestFront();
        function nearestFront(){
          return near(f=>f.s.x>.085&&f.s.y>.042&&f.s.y<.41&&f.s.z<.061&&
            f.s.x>1.22*f.s.y&&Math.abs(f.c.z-centre.z)>size.z*.31&&
            f.s.x<size.x*.98&&f.c.y>whole.min.y+.06);
        }
        if(front){
          const dir=front.c.z>=centre.z?1:-1,dist=Math.min(.054,size.z*.105,front.s.y*.53);
          for(const f of parts.filter(f=>f===front||Math.abs(f.c.x-front.c.x)<front.s.x*.54&&
            Math.abs(f.c.y-front.c.y)<front.s.y*.53&&Math.abs(f.c.z-front.c.z)<.059&&
            f.s.x<=front.s.x&&f.s.y<=front.s.y).slice(0,16))
            add(f.m,v(0,0,dir*dist),null,0,null,'slide');
          hit.copy(front.c);
          // Short dark side lips join a thin facade to the original body.
          // The gap never shows an invented drawer interior.
          if(dist>.007&&front.s.z<dist)skins.push({lip:true,front,dir,dist});
        }
      }else if(k==='page'||k==='book'||k==='lid'){
        const top=near(f=>flat(f)&&f.c.y>centre.y&&f.s.x<size.x*1.01);
        if(top){
          const hinge=top.c.clone();hinge.z=top.box.min.z;
          if(k==='book'){hinge.z=top.c.z;hinge.x=top.box.min.x}
          if(k==='page')bend(top,'paper');
          else spin(top,k==='book'?'z':'x',k==='book'?.31:-.18,hinge,'page');
        }else if(k==='book'){
          const spine=near(f=>f.s.x<.155&&f.s.y>f.s.x*1.35&&f.s.y<.52&&f.s.z>.05);
          if(spine)spin(spine,'x',.13,v(spine.c.x,spine.box.min.y,spine.c.z),'page',v(0,0,.021));
        }
        if(!moves.length&&!skins.length&&span<1.1)add(root,v(0,.003,.003),'z',.04,centre,'page');
      }else if(k==='frame'&&span<3.6){
        add(root,v(0,0,.009),'z',side*.046,v(centre.x,whole.max.y,centre.z),'sway');
      }else if(k==='part'){
        const panel=near(f=>f.s.y>size.y*.7&&f.s.x>size.x*.22&&f.s.z<.16);
        if(panel)for(const f of parts.filter(f=>panel.box.containsPoint(f.c)||f===panel).slice(0,48))
          add(f.m,v(-side*Math.min(.044,span*.019),0,0),null,0,null,'slide');
      }else if(k==='cord'){
        const anchor=v(centre.x,whole.max.y,centre.z);
        if(span<2.8)add(root,null,'z',side*.051,anchor,'sway');
      }else if(k==='fabric'){
        for(const f of parts.filter(f=>!metal(f)&&f.area>.013&&f.box.max.y>=centre.y).slice(0,5))bend(f,'cloth');
      }else if(k==='keys'){
        for(const [i,f] of parts.filter(f=>small(f)&&f.c.z>=centre.z).slice(0,3).entries())
          add(f.m,v(0,-.007,-.003),null,0,null,'key',i*.114);
      }else if(k==='seat'){
        const seat=near(f=>flat(f)&&f.c.y>whole.min.y+.17*size.y);
        if(seat)add(seat.m,v(0,-.009,0),null,0,null,'tap');
        if(!seat&&span<2.3)add(root,null,'x',.009,v(centre.x,whole.min.y,centre.z),'tap');
      }else if(!rigid&&span<1.18){
        const light=k==='pinch'||k==='lift';
        add(root,v(0,light?Math.min(.036,.105*span):.003,0),'y',side*(light?.12:.023),centre,'load');
      }
    }
    return {privateGeo,moves,skins,hit,scale,parts,overlay:null};
  }
  const inks=new WeakMap();
  function ink(renderer){
    if(inks.has(renderer))return inks.get(renderer);
    const T=THREE;
    const mat=new T.ShaderMaterial({
      transparent:true,depthTest:true,depthWrite:false,blending:T.AdditiveBlending,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:T.DoubleSide,
      uniforms:{origin:{value:new T.Matrix4()},hit:{value:new T.Vector3()},span:{value:1},
        phase:{value:0},power:{value:0},mode:{value:0},masked:{value:0},mask:{value:null}},
      vertexShader:`
        uniform mat4 origin;
        uniform vec3 hit;
        uniform float span;
        varying vec2 coord;
        varying vec3 v;
        varying float rim;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          coord=uv;
          v=((origin*modelMatrix*vec4(position,1.)).xyz-hit)/span;
          rim=1.-abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)));
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader:`
        varying vec2 coord;
        uniform float masked;
        uniform sampler2D mask;
        varying vec3 v;
        varying float rim;
        uniform float phase,power,mode;
        void main(){
          float r=length(v);
          float edge=pow(max(0.,rim),3.);
          float s=v.x+.36*v.y+.14*v.z+.78-1.61*phase;
          float ray=exp(-s*s*190.)+.38*exp(-pow(abs(s-.12),2.)*900.);
          float warm=.1+.13*edge, light=.15*exp(-7.*r*r);
          vec3 color=vec3(1.,.70,.32);
          if(mode==1.){color=vec3(.73,.88,1.);light+=.54*ray;}
          if(mode==2.){color=vec3(.47,.80,.94);
            float f=fract((r-phase*1.14)*3.5)-.5;
            light+=.41*exp(-100.*f*f)*smoothstep(-.05,.21,phase-r*.64);}
          if(mode==3.){color=vec3(1.,.44,.13);light+=.25+.06*sin(phase*14.);}
          if(mode==4.){light+=.38*ray+.12*edge;}
          if(mode==5.){light+=.18*exp(-8.*abs(r-phase*.82));}
          if(mode==6.){light+=.17*exp(-16.*abs(v.z-phase+.5));}
          float coverage=masked>0.?texture2D(mask,coord).a:1.;
          gl_FragColor=vec4(color,coverage*min(.83,(warm+light)*power*(1.-smoothstep(.13,1.27,r))));
        }`});
    inks.set(renderer,mat);
    return mat;
  }
  function prepare(a,renderer){
    const p=plan(a);
    a.plan=p;
    if(!p.parts.length)return;
    const T=THREE,mat=ink(renderer),overlay=p.overlay=new T.Group();
    p.lights=[];
    p.mode=({glass:1,water:2,heat:3,turn:4,plate:4,keys:4,dial:4,pinch:4,drawer:4,
      trail:5,dust:5,brace:5,book:6,page:6,fabric:6})[a.style]||0;
    for(const f of p.parts){
      if(p.lights.length>=24)break;
      const m=f.m.material;
      if(m.userData?.sprigs||m.transparent&&m.opacity<.28&&p.mode!==1)continue;
      // A label tap on a hollow or very large prop can land in empty space.
      // Anchor the contact to the nearest visible face instead.
      if(!p.lights.length&&f.box.distanceToPoint(p.hit)>p.scale*.62)
        f.box.clampPoint(p.hit,p.hit);
      if(f.box.distanceToPoint(p.hit)>1.3*p.scale)continue;
      const copy=new T.Mesh(f.m.geometry,mat);
      const alpha=(m.alphaTest>0||m.transparent)&&m.map&&f.m.geometry.attributes.uv?m.map:null;
      copy.onBeforeRender=()=>{
        mat.uniforms.masked.value=alpha?1:0;
        mat.uniforms.mask.value=alpha;
        mat.uniformsNeedUpdate=true;
      };
      copy.matrixAutoUpdate=false;copy.renderOrder=8;
      overlay.add(copy);
      p.lights.push({copy,source:f.m});
    }
    for(const l of p.skins)if(l.lip){
      const geo=new T.BoxGeometry(l.front.s.x*.96,l.front.s.y*.93,l.dist);
      const side=new T.MeshBasicMaterial({color:0x351e12});
      p.privateGeo.push(geo,side);
      l.node=new T.Mesh(geo,side);
      overlay.add(l.node);
    }
  }
  function amount(type,t,lag){
    const x=clamp((t-lag)/(1-lag));
    const w=ease(x/.32)*(1-ease((x-.44)/.56));
    switch(type){
      case 'slide':return ease(x/.51)*(1-ease((x-.6)/.4));
      case 'page':return ease(x/.47)*(1-ease((x-.52)/.48));
      case 'catch':return w*(.20+.80*Math.pow(Math.sin(x*8.35),2));
      case 'sway':return Math.sin(x*7.5)*Math.pow(1-x,1.8);
      case 'leaf':return w*(1+.15*Math.sin(x*9));
      case 'key':case 'tap':return Math.sin(Math.PI*x)*(1-x)*1.35;
      default:return w;
    }
  }
  // Called once per frame instead of the renderer's regular draw. The extra
  // surface pass only exists for the selected prop and lasts a fraction of a second.
  function draw(a,renderer,scene,camera,phase){
    if(!a?.root||phase>=1||a.style==='speak'||a.failed)return renderer.render(scene,camera);
    const T=THREE,root=a.root,t=clamp(phase);
    let count=0;
    try{
      if(!a.plan)prepare(a,renderer);
      const p=a.plan;
      if(p.overlay){
        const delta=new T.Matrix4(),temp=new T.Matrix4();
        for(const q of p.moves){
          const m=q.node,w=amount(q.type,t,clamp(q.lag,0,.4));
          if(m.matrixAutoUpdate)m.updateMatrix();
          q.saved.copy(m.matrix);q.auto=m.matrixAutoUpdate;m.matrixAutoUpdate=false;count++;
          const b=q.pivot,h=q.position;
          delta.makeTranslation((h?.x||0)*w,(h?.y||0)*w,(h?.z||0)*w);
          if(q.axis){
            delta.multiply(temp.makeTranslation(b.x,b.y,b.z));
            delta.multiply(q.axis==='x'?temp.makeRotationX(q.angle*w):q.axis==='y'?temp.makeRotationY(q.angle*w):temp.makeRotationZ(q.angle*w));
            delta.multiply(temp.makeTranslation(-b.x,-b.y,-b.z));
          }
          if(m===root)m.matrix.copy(q.saved).multiply(delta);
          else m.matrix.copy(q.back).multiply(delta).multiply(q.parent).multiply(q.saved);
          m.matrixWorldNeedsUpdate=true;
        }
        for(const sk of p.skins){
          if(sk.lip){
            const w=amount('slide',t,0);
            sk.node.visible=w>.008;sk.node.scale.z=Math.max(w,.001);
            sk.node.position.copy(sk.front.c);sk.node.position.z+=sk.dir*(w*sk.dist*.5-.002);
          }else{
            const w=amount(sk.how==='leaf'?'leaf':'page',t,0);
            const from=sk.src.array,dest=sk.attr.array;
            for(let j=0;j<sk.diff.length;j++)dest[j]=from[j]+sk.diff[j]*w;
            sk.attr.needsUpdate=true;sk.rest=sk.node.geometry;sk.node.geometry=sk.geom;
          }
        }
        root.updateWorldMatrix(true,true);
        const u=ink(renderer).uniforms;
        u.origin.value.copy(root.matrixWorld).invert();
        u.hit.value.copy(p.hit);u.span.value=p.scale;u.phase.value=a.quiet?.5:t;
        u.power.value=a.quiet?.46:Math.min(1,amount('load',t,0)+.17*(1-t));
        u.mode.value=p.mode;
        for(const l of p.lights){
          l.copy.geometry=l.source.geometry;
          l.copy.matrix.copy(u.origin.value).multiply(l.source.matrixWorld);
          l.copy.matrixWorldNeedsUpdate=true;
        }
        root.add(p.overlay);
      }
    }catch(err){
      a.failed=true;
      console.warn('Object contact',err);
    }
    try{return renderer.render(scene,camera);}
    finally{
      const p=a.plan;
      if(p?.overlay){
        root.remove(p.overlay);
        ink(renderer).uniforms.mask.value=null;
        for(const sk of p.skins)if(sk.rest){sk.node.geometry=sk.rest;sk.rest=null;}
        for(let i=0;i<count;i++){
          const q=p.moves[i];q.node.matrix.copy(q.saved);q.node.matrixAutoUpdate=q.auto;
          q.node.matrixWorldNeedsUpdate=true;
        }
        root.updateWorldMatrix(true,true);
      }
    }
  }
  return {begin,end,draw,kind};
})();
