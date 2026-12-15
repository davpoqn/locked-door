// One short, non-interactive reaction per confirmed answer. No answer keys,
// text overlays, input interception, extra time on the critical path or save fields.
// Every close-up reuses the living, visible prop, including its current room state.
window.G=window.G||{};
G.Resonance=(()=>{
  // event -> preferred object(s), movement, sound, seconds from impact.
  // Only the solved object and already observed evidence are eligible.
  const cues={
    '01.1.route':['pin pout pdoor','track','earth',.05],
    '01.3.gap':['ydoor','bolt','bolt',0],
    '01.4.sort':['door','bolt','bolt',0],
    '01.10.final':['letter','seal','paper',.04],
    '02.7.final':['report','rewrite','pencil',.03],
    '03.9.signal':['signal','bell','bell',0],
    '03.9.motive':['signal phone map','echo','clockwork',.06],
    '04.12.excl':['map','radius','trace',0],
    '04.12.henso':['henso mirror','silver','glass',.14],
    '04.13.last':['nikki','pages','book',.02],
    '05.16.final':['corner','supper','china',.13],
    '06.11.door':['exN exW','exhibit','metal',.18],
    '06.12.judge':['bell cable desk','summons','bell',0],
    '07.12.tide':['pocket','tide','water',0],
    '07.12.rokudo':['jars','treasure','metal',.2],
    '08.9.last':['shiki desk win','stain','paper',.04],
    '09.9.pages':['buhl','cabinet','drawer',0],
    '09.9.final':['wills citro phone','codicil','strips',0],
    '10.0.log':['watchprop bench','sweep','watch',0],
    '10.3.memo':['lamp','lens','glass',.18],
    '10.6.tsurube':['model plan','hoist','wheel',0],
    '10.8.truth':['jacket babyfuton sewing','hem','cloth',.02],
    '11.4.drawer':['desk','drawer','drawer',0],
    '11.9.chosho9':['chosho','impression','pencil',.04],
    '11.9.wana':['chosho shuniku lamp','impression','verdict',0],
    '12.11.stopper':['packet2','packet','paper',.01],
    '12.12.verdict':['cassette','case','metal',.19],
    '12.12.real':['specs eye desk','prism','glass',.16],
    '13.7.compass':['dial','needle','compass',0],
    '13.11.final':['alarm mask cata','toll','bell',0],
    '14.6.shadow':['curtain','projection','cloth',.05],
    '14.6.night':['curtain','testimony','switch',.29],
    '14.19.final':['book note house','braille','trace',0],
    '15.12.down':['cab1','furnace','metal',.15],
    '16.3.shoji':['shoji','slats','screen',0],
    '16.10.final':['memo menu ura','ledger','book',.01],
    '17.9.final':['coin2','coin','metal',.19],
    '17.9.jodan':['yohaku','margin','pencil',.04],
    '18.12.bellmean':['phone switch','call','bell',0],
    '18.12.final':['genko button phone','erased','paper',.03],
    '19.10.loop':['bulb grille bed','filament','switch',.14],
  };
  const id=(c,p)=>c.themeId.slice(0,2)+'.'+c.n+'.'+p.lock.id;
  const visible=e=>!!(e?.visible&&e.group&&e.group.visible!==false);
  const reduced=()=>!!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const clamp=x=>Math.max(0,Math.min(1,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const pulse=x=>Math.sin(Math.PI*clamp(x)), near=(x,y)=>Math.abs(x-y)<.0002;
  let owner,scene,current,trial,last,done;
  function pick(c,d,p){
    const key=id(c,p),cue=cues[key],seen=c.st.seen||{},entries=d.entries;
    const source=entries.find(e=>e.p===p||e.p.lock?.id===p.lock.id);
    if(!visible(source))return null;
    const known=e=>visible(e)&&(e===source||!!seen[e.id]||!!(e.p.lock&&c.st.flags?.[e.p.lock.id+'_open']));
    let e=cue&&cue[0].split(' ').map(s=>entries.find(a=>a.id===s)).find(known);
    if(e)return {key,e,kind:cue[1],sound:cue[2],delay:cue[3],staged:true};
    // Ordinary testimony can refer back to a handled object. Never choose an
    // uninspected prop because its name looks like the correct clue.
    const person=a=>a?.p.model==='common:person';
    const refs=person(source)&&new Set([...(source.p.lock.need?.seen||[]),
      ...(c.stage.cards||[]).filter(k=>source.p.lock.cards?.includes(k.id)).map(k=>k.at)]);
    e=(refs&&entries.find(a=>known(a)&&refs.has(a.id)&&!person(a)))||source;
    const mat=person(e)?'voice':G.Foley?.material?.(e.p)||'wood';
    const kind=({water:'tide',glass:'silver',pane:'silver',paper:'seal',book:'pages',cloth:'hem',
      door:'latch',drawer:'cabinet',clockwork:'echo',metal:'prism',leaves:'hem',voice:'voice'})[mat]||'rake';
    return {key,e,kind,staged:false};
  }

  // Model-local movement. Store a precise rest transform, even for an already
  // opened cabinet. Collision meshes, room transforms and state flags never move.
  function mechanics(a){
    const {kind,e,g}=a;
    const each=(nodes,axis,key,fn)=>{
      for(const o of nodes.filter(Boolean)){
        const base=o[axis][key];a.restore.push(()=>o[axis][key]=base);
        a.ticks.push(t=>o[axis][key]=base+fn(t));
      }
    };
    const at=(nodes,key,fn)=>each(nodes,'position',key,fn);
    const turn=(nodes,key,fn)=>each(nodes,'rotation',key,fn);
    const parts=g.children;
    if(kind==='bolt'&&e.p.model==='oak-door'){
      const leaf=parts.find(o=>near(o.position.x,-.4)&&near(o.position.z,.03)&&o.isGroup);
      if(!leaf)return;
      const pins=leaf.children.filter(o=>near(o.position.z,.045)&&near(o.position.y,1.4)||near(o.position.z,.05)&&near(o.position.y,1.42));
      const base=e.opts?.locked?-.078:e.opts?.broken?.034:0;
      const end=e.opts?.locked||e.opts?.broken?0:.078;
      at(pins,'x',t=>base+(end-base)*(smooth((t-.13)/.56)-.055*pulse((t-.69)/.14)));
      a.detail=[leaf,.706,1.39,.057,.34];
    }else if(kind==='exhibit'&&e.p.model==='lock-exhibit'){
      const bolt=parts.filter(o=>near(o.position.x,.17)&&near(o.position.z,-.08)||near(o.position.x,.12)&&near(o.position.z,-.055));
      at(bolt,'x',t=>-.046*(1-smooth(t/.55)));
      const keeper=parts.find(o=>o.isGroup&&near(o.position.z,.08));
      turn([keeper],'y',t=>.38*(1-smooth((t-.22)/.48)));
    }else if(kind==='treasure'&&e.p.model==='treasure-jars'){
      const coins=[];g.traverse(o=>{if(o.isMesh&&o.geometry?.type==='CylinderGeometry'&&near(o.position.y% .003,.0015))coins.push(o)});
      coins.slice(-14).forEach((coin,i)=>{
        const u=t=>clamp((t-i*.021)/.62);
        at([coin],'y',t=>.06*pulse(u(t)));turn([coin],'x',t=>1.46*pulse(u(t)));
        at([coin],'z',t=>-.12*(1-smooth(u(t))));
      });
      a.eye=[-.19,.91,.63];
    }else if(kind==='stain'&&e.p.model==='shikishima'){
      const inner=[];g.traverse(o=>{if(o.isMesh&&o.position.z>.051)inner.push(o)});
      at(inner,'z',t=>-.022*(1-smooth(t/.57)));
      a.eye=[.05,.78,.6];
    }else if(kind==='supper'&&e.p.model==='sheppard-table'){
      const glass=parts.find(o=>near(o.position.x,.12)&&near(o.rotation.z,1.5));
      // The foot catches first. Tilt back from its actual resting angle.
      turn([glass],'z',t=>-1.34*(1-smooth(t/.52))-.13*pulse((t-.52)/.24));
      at([glass],'x',t=>.054*(1-smooth(t/.52)));
      a.detail=[g,.08,.77,-.015,.54];a.eye=[-.27,.89,1];
    }else if(kind==='call'&&e.p.model==='naisen-phone'){
      for(const bell of parts.filter(o=>near(o.position.y,1.6))){
        const side=Math.sign(bell.position.x);
        at([bell],'x',t=>side*.01*Math.sin(t*31)*pulse(t));
      }
      a.detail=[g,0,1.5,.06,.247];
    }else if(kind==='tide'&&e.p.model==='cave-pocket'){
      const water=own(a,new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({
        color:0x6d9d9d,opacity:.66,transparent:true,depthWrite:false,side:THREE.DoubleSide})));
      water.rotation.x=-Math.PI/2;
      a.ticks.push(t=>{
        const h=.12+.48*pulse(t);water.position.y=h;water.scale.set(2.1*(1-h/3),1.89*(1-h/3),1);
      });
      a.detail=[g,0,.33,-.54,1.55];a.eye=[.06,.53,1];a.section=.89;
    }else if(kind==='furnace'&&e.p.model==='d50-backhead'){
      const doors=parts.filter(o=>near(o.position.y,.75)&&(near(o.position.z,.115)||near(o.position.z,.15)));
      for(const rail of doors)at([rail],'x',t=>Math.sign(rail.position.x)*(e.opts?.open?-.09:.093)*pulse(t));
      const coals=own(a,new THREE.Mesh(new THREE.PlaneGeometry(.43,.39),new THREE.MeshBasicMaterial({color:0xe78232})));
      coals.position.set(0,.75,.1015);
      a.ticks.push(t=>coals.material.color.setRGB(.63+.36*pulse(t),.23+.26*pulse(t),.048));
      a.detail=[g,0,.786,.111,.68];
    }else if(kind==='radius'&&e.p.model==='tokyo-chizu'){
      // Trace the same seven stops as the physical map, only after the map lock commits.
      const stops=[[370,74],[480,117],[490,248],[332,282],[292,214],[282,164],[312,111],[370,74]];
      const path=new THREE.CurvePath();
      const v=([x,y])=>new THREE.Vector3((x-275)*.001,.011,(y-200)*.001);
      for(let i=1;i<stops.length;i++)path.add(new THREE.LineCurve3(v(stops[i-1]),v(stops[i])));
      const thread=own(a,new THREE.Mesh(new THREE.TubeGeometry(path,105,.002,5,false),new THREE.MeshBasicMaterial({color:0x99262b})));
      a.ticks.push(t=>thread.geometry.setDrawRange(0,30*Math.floor(105*smooth(t/.83))));
      a.detail=[g,.092,.01,-.024,.25];a.eye=[0,1,.08];
    }else if(kind==='prism'&&e.p.model==='daubrecq-spectacles'){
      a.detail=[g,0,.022,-.012,.09];a.eye=[.12,.33,1];
      for(const stem of parts.filter(o=>near(Math.abs(o.position.x),.064)||near(Math.abs(o.position.x),.069))){
        const offset=-.016*Math.sign(stem.position.x);
        at([stem],'x',()=>offset);
      }
      const lenses=parts.filter(o=>near(Math.abs(o.position.x),.022));
      turn(lenses,'x',t=>.19*pulse(t));
    }else if(kind==='codicil'&&e.p.model==='two-wills'){
      for(const m of parts)at([m],'x',t=>-.032*Math.sign(m.position.x)*(1-smooth(t/.78)));
    }else if(kind==='bell'){
      const hammer=parts.filter(o=>near(o.position.z,.15)||near(o.position.z,.19));
      at(hammer,'x',t=>-.031*(pulse((t-.08)/.25)+.57*pulse((t-.36)/.26)));
      a.detail=[g,.026,1.825,.1,.23];
    }else if(kind==='needle'){
      turn([parts.filter(o=>o.isGroup).at(-1)],'y',t=>-1.18*(1-smooth(t/.62))+.115*pulse((t-.62)/.19));
    }else if(kind==='slats'){
      const pieces=parts.find(o=>o.isGroup&&o.children.length>=66)?.children||[];
      at(pieces.filter(o=>near(o.position.z,-.004)&&near(o.position.y,.73)),'x',
        t=>(e.opts?.open?1:-1)*.8/66*smooth((t-.11)/.48));
      a.detail=[g,0,.91,.05,.52];
    }else if(kind==='hoist'&&e.p.model==='tsurube-model'){
      // Re-enact the descent and the delayed fall with the model's own pieces.
      const weight=parts[7],ring=parts[8],stone=parts[9];
      if(!weight||!near(weight.position.x,.19)||!stone)return;
      const base=weight.position.y;
      at([weight,ring],'y',t=>.47-base-.36*smooth(t/.53)-.06*smooth((t-.76)/.15));
      const sy=stone.position.y,sx=stone.position.x;
      at([stone],'y',t=>.1-sy+.45*smooth(t/.53));
      at([stone],'x',t=>-.24-sx+.035*smooth(t/.53));
      const strings=parts.slice(10,12);
      for(const part of strings){const v=part.visible;a.restore.push(()=>part.visible=v);part.visible=false}
      const thread=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(15),3));
      const line=new THREE.Line(thread,new THREE.LineBasicMaterial({color:0xeee1b6}));
      own(a,line);line.frustumCulled=false;
      a.ticks.push(t=>{
        const p=thread.attributes.position;
        p.setXYZ(0,stone.position.x,stone.position.y+.008,-.03);p.setXYZ(1,-.205,.548,-.01);p.setXYZ(2,.03,.551,0);
        p.setXYZ(3,.19,.551,0);p.setXYZ(4,.19,weight.position.y+.033,0);p.needsUpdate=true;
      });
    }else if(kind==='lens'&&e.p.model==='lamp-apparatus'){
      const prism=parts.find(o=>o.isGroup&&o.children.filter(x=>near(x.position.y,1.8)).length>=3);
      turn([prism],'y',t=>-.48*(1-smooth(t/.6)));
      a.detail=[g,0,1.75,0,1.3];
    }else if(kind==='coin'){
      const halves=parts.filter(o=>o.isGroup);
      turn(halves.length>=2?[halves[1]]:parts,'y',t=>-.94*(1-smooth(t/.73)));
      if(halves.length>1)at([halves[1]],'x',t=>-.008*(1-smooth(t/.7)));
    }else if(kind==='filament'&&e.p.model==='bare-bulb'){
      a.detail=[g,0,.061,0,.125];
    }else if(kind==='rewrite'){
      const ink=own(a,new THREE.Mesh(new THREE.PlaneGeometry(.00155,.16),new THREE.MeshBasicMaterial({color:0x6d2b20})));
      ink.rotation.x=-Math.PI/2;
      a.ticks.push(t=>{
        const r=smooth((t-.07)/.68);
        ink.position.set(.008,.0125,.08-r*.08);ink.scale.y=.004+.996*r;
      });
    }else if(kind==='cabinet'&&e.p.model==='buhl-cabinet'){
      const clasp=parts.find(o=>near(o.position.y,.62)&&near(o.position.z,.214));
      turn([clasp],'z',t=>-1.52*smooth(t/.45));a.detail=[g,0,.57,.2,.42];
    }else if(kind==='summons'&&e.id==='bell'){
      turn(parts.slice(),'z',t=>Math.sin(15*t)*.13*pulse(t));
    }else if(kind==='case'){
      const lid=parts.find(o=>o.isGroup&&o.position.y>0);
      turn([lid],'x',t=>-.61*(1-smooth(t/.53)));
    }else if(kind==='drawer'&&e.p.model==='tsukue-saito'){
      const drawer=parts.filter(o=>near(o.position.x,-.2)&&near(o.position.y,.28));
      const liner=own(a,new THREE.Mesh(new THREE.PlaneGeometry(.361,.37),new THREE.MeshBasicMaterial({color:0x35231b})));
      liner.position.set(-.2,.3155,-.009);liner.rotation.x=-Math.PI/2;drawer.push(liner);
      at(drawer,'z',t=>.14*smooth((t-.31)/.46));
      a.detail=[g,-.2,.275,.21,.29];a.eye=[.71,.33,1];
    }
    // Sweep, brake, hold and then lose the light. No timers or game flags.
    if(kind==='hoist'&&e.p.model==='tsurube-model'||kind==='lens'&&e.p.model==='lamp-apparatus'||kind==='filament'&&e.p.model==='bare-bulb'){
      const scale=kind==='hoist'?.2:kind==='filament'?.074:1;
      const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
      const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(64,64,1,64,64,64);
      gradient.addColorStop(0,'#fff6c9');gradient.addColorStop(.24,'#ffd485b8');gradient.addColorStop(1,'#fa973900');
      ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
      const halo=own(a,new THREE.Mesh(new THREE.PlaneGeometry(scale*2.3,scale*1.9),new THREE.MeshBasicMaterial({
        transparent:true,map:new THREE.CanvasTexture(canvas),depthWrite:false,blending:THREE.AdditiveBlending})));
      halo.position.set(0,kind==='hoist'?.49:kind==='lens'?1.78:.052,kind==='hoist'?.057:kind==='lens'?.82:.056);
      a.ticks.push(t=>{
        if(kind==='filament'){halo.material.opacity=.62*(1-pulse(t));return}
        halo.position.x=scale*(-.96+1.23*smooth(t/.36));
        halo.material.opacity=.95*smooth(t/.22)*(1-smooth((t-.61)/.25));
      });
    }
  }
  function own(a,obj){
    obj.userData.noPick=obj.userData.noMeasure=true;obj.raycast=()=>{};
    a.owned.add(obj);a.g.add(obj);a.restore.push(()=>{obj.parent?.remove(obj);obj.geometry.dispose();obj.material.map?.dispose();obj.material.dispose()});
    return obj;
  }
  // Keep the cutout aligned to the folds of the cotton curtain in world space.
  // The live experiment projects exactly one person. The reconstruction with
  // two silhouettes is built only after the separate testimony lock succeeds.
  function curtain(a){
    const T=THREE,canvas=document.createElement('canvas');canvas.width=480;canvas.height=560;
    const g=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);
    if(a.kind==='trial'){
      const note=a.region.querySelector('.i186-note');
      if(note){
        const strip=document.createElement('div');strip.style.cssText='display:flex;align-items:center;justify-content:center;gap:5px';
        canvas.style.cssText='width:40px;height:43px;flex:none;box-shadow:0 0 0 1px #bf9963;border-radius:1px';
        canvas.setAttribute('role','img');canvas.setAttribute('aria-label','남쪽 커튼에 비친 모습');
        note.before(strip);strip.append(canvas,note);
        a.restore.push(()=>strip.replaceWith(note));
      }
    }
    map.generateMipmaps=false;map.minFilter=T.LinearFilter;
    const cloth=own(a,new T.Mesh(new T.PlaneGeometry(1.77,2.08),
      new T.MeshBasicMaterial({transparent:true,map,depthWrite:false,side:T.DoubleSide})));
    cloth.position.set(0,1.55,.204);cloth.renderOrder=3;
    a.detail=[a.g,0,1.62,.204,1.07];
    const pair=a.kind==='testimony';
    const figure=(x,y,flip,hat)=>{
      g.save();g.translate(x,y);g.scale(flip,1);g.fillStyle='#201819';
      g.beginPath();
      g.moveTo(-24,60);g.quadraticCurveTo(-20,48,-26,27);
      g.bezierCurveTo(-49,-5,-26,-43,7,-39);g.quadraticCurveTo(34,-37,32,-10);
      g.lineTo(39,4);g.lineTo(32,7);g.lineTo(30,22);
      g.quadraticCurveTo(28,31,14,29);g.lineTo(14,49);g.lineTo(47,62);
      g.bezierCurveTo(78,76,66,160,80,211);
      g.lineTo(hat?113:74,370);g.lineTo(-93,370);
      g.quadraticCurveTo(-80,210,-79,109);g.quadraticCurveTo(-80,67,-24,60);g.fill();
      if(hat){
        g.beginPath();g.ellipse(0,-21,58,7,-.07,0,Math.PI*2);g.fill();
        g.beginPath();g.moveTo(-34,-22);g.lineTo(-30,-55);g.lineTo(29,-59);g.lineTo(34,-26);g.fill();
      }
      g.restore();
    };
    let cache;
    a.paint=(light,x,count)=>{
      const k=[Math.round(light*35),Math.round(x*60),count].join(':');
      if(cache===k)return;cache=k;
      g.clearRect(0,0,480,560);
      const halo=g.createRadialGradient(222,214,12,222,214,359);
      halo.addColorStop(0,'rgba(255,239,173,.73)');halo.addColorStop(.74,'rgba(190,111,33,.18)');halo.addColorStop(1,'rgba(94,46,24,.72)');
      g.fillStyle=halo;g.fillRect(0,0,480,560);
      g.save();g.filter='blur(4px)';g.globalAlpha=.79;
      if(count===1)figure(240+215*x,251,1,true);
      if(count===2){figure(134+x*24,227,1,true);figure(324-x*19,261,-1,false)}
      g.restore();
      for(let j=0;j<16;j++){
        const shade=g.createLinearGradient(j*30,0,(j+1)*30,0);
        shade.addColorStop(0,'rgba(46,26,15,.26)');shade.addColorStop(.52,'rgba(255,238,185,.12)');shade.addColorStop(1,'rgba(51,23,10,.24)');
        g.fillStyle=shade;g.fillRect(j*30,0,30,560);
      }
      g.fillStyle='rgba(47,25,14,.38)';g.fillRect(238,0,4,560);
      for(let i=0;i<560;i+=4)g.fillRect(0,i,480,.17);
      g.fillStyle='rgba(21,24,32,'+(.88*(1-light))+')';g.fillRect(0,0,480,560);map.needsUpdate=true;
    };
    if(a.kind!=='trial')a.ticks.push(t=>{
      const light=pair?1-.85*(smooth((t-.34)/.18)-smooth((t-.54)/.23)):1;
      a.paint(light,pair?smooth(t/.4):-.52*(1-smooth(t/.59)),pair?2:1);
    });
  }

  // A reflected light crossing actual materials. Only clone the affected
  // material, never its shared maps. No new real-time lights or shader passes.
  function rake(a){
    const T=THREE,{kind,e,g}=a;
    const hot=/supper|furnace|filament|treasure|bell|toll|seal|cabinet|lamp|summons/.test(kind);
    const cool=/tide|lens|hoist|prism|coin|silver|echo|call|track|slats/.test(kind);
    const color=new T.Color(hot?0xffad53:cool?0x89d9eb:0xffdf9d);
    const band=[],toLocal=new T.Matrix4(),point=new T.Vector3();
    g.updateWorldMatrix(true,true);toLocal.copy(g.matrixWorld).invert();
    let lo=Infinity,hi=-Infinity;
    g.traverseVisible(m=>{
      if(!m.isMesh||m.userData.noMeasure||m.userData.hull||m.isSkinnedMesh||band.length>=62)return;
      const old=m.material;
      if(!old?.color||!old.clone||old.wireframe||old.opacity<.14)return;
      const lit=old.clone();m.material=lit;
      a.restore.push(()=>{if(m.material===lit)m.material=old;lit.dispose()});
      point.setFromMatrixPosition(m.matrixWorld).applyMatrix4(toLocal);
      const x=(kind==='tide'||kind==='furnace')?point.y:point.x+.26*point.z;
      lo=Math.min(lo,x);hi=Math.max(hi,x);
      band.push({lit,old,x});
    });
    const run=t=>kind==='filament'?.12+.8*(1-smooth((t-.08)/.23)+smooth((t-.48)/.46)):
     kind==='furnace'?.21+.67*pulse(t)+.095*Math.sin(t*31):
     kind==='lens'||kind==='sweep'?Math.min(.73,smooth(t/.4)):kind==='tide'?pulse(t):smooth(t);
    a.ticks.push(t=>{
      const u=run(t);
      for(const {lit,old,x} of band){
        const k=(x-lo)/(hi-lo||1);
        let s=Math.max(0,1-Math.abs(k-u*1.6+.3)*2.7);
        if(kind==='filament'||kind==='furnace')s=u;
        if(kind==='toll'||kind==='echo'||kind==='call')s=.85*pulse(t*2)+.52*pulse(t*2-1);
        if(kind==='tide')s=.6*s+.31*u;
        if(kind==='supper')s=.6*s+.4*pulse(t);
        if(kind==='impression'||kind==='stain'||kind==='rewrite'||kind==='erased'||kind==='braille')s=.35*u+.54*s;
        if(kind==='filament')lit.color.copy(old.color).multiplyScalar(.26+.74*s);
        else lit.color.copy(old.color).lerp(color,.15*s);
        if(lit.emissive)lit.emissive.copy(old.emissive).lerp(color,.17*s);
      }
    });
  }

  // This is the same group that the player just handled. The second camera
  // borrows the existing magnifier renderer. It does not reparent a prop,
  // create a third context, change the player camera or draw an unseen room.
  function closeup(a,body,duration){
    const r=scene.lensRenderer,cv=r?.domElement,T=THREE;
    if(!cv||cv.width<16||cv.height<16||r.getContext().isContextLost())return false;
    const rect=body.getBoundingClientRect();
    const width=Math.min(326,rect.width-12,(rect.height-8)*1.84);
    if(width<140)return false;
    const photo=document.createElement('canvas');
    photo.className='scene-detail';photo.ariaHidden='true';
    photo.width=512;photo.height=278;
    const surface=photo.getContext('2d');
    if(!surface)return false;
    const stage=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.001,1000);
    const sun=new T.DirectionalLight(0xffe2b4,.67);
    stage.add(new T.HemisphereLight(0xe3e6f6,0x96765b,.47),sun);
    stage.background=new T.Color(a.kind==='tide'||a.kind==='hoist'||a.kind==='filament'?0x233138:0x463526);
    const inv=new T.Matrix4(),box=new T.Box3(),links=[];
    a.g.updateWorldMatrix(true,true);inv.copy(a.g.matrixWorld).invert();
    a.g.traverseVisible(o=>{
      if((!o.isMesh&&!o.isLine)||!o.geometry||o.isSkinnedMesh||o.userData.hull||o.userData.npcBox||o.userData.noMeasure&&!a.owned.has(o))return;
      const layer=o.isMesh?new T.Mesh(o.geometry,o.material):o.isLineSegments?new T.LineSegments(o.geometry,o.material):new T.Line(o.geometry,o.material);
      layer.matrixAutoUpdate=false;layer.renderOrder=o.renderOrder;layer.matrix.multiplyMatrices(inv,o.matrixWorld);
      if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
      box.union(o.geometry.boundingBox.clone().applyMatrix4(layer.matrix));
      stage.add(layer);links.push([o,layer]);
    });
    if(box.isEmpty()||links.length>650)return false;
    const center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3());
    const flat=size.y<Math.max(size.z,size.x)*.47&&a.e.def?.kind!=='wall';
    const axis=flat?new T.Vector3(.01,1,.19):a.detail||a.e.def?.kind==='wall'?new T.Vector3(.058,.06,1):new T.Vector3(.26,.42,1);
    if(a.eye)axis.fromArray(a.eye);
    if(a.kind==='rewrite'){axis.set(.06,1,.004);cam.up.set(-1,.01,.04)}
    if(a.kind==='hoist')axis.set(.03,.04,1);
    if(a.detail){
      const [part,x,y,z]=a.detail;
      center.set(x,y,z).applyMatrix4(part.matrixWorld).applyMatrix4(inv);
      if(part!==a.g)axis.applyQuaternion(part.quaternion);
    }
    cam.position.copy(center).addScaledVector(axis.normalize(),Math.max(3,size.length()*2.4));cam.lookAt(center);cam.updateMatrixWorld();
    if(a.section)cam.near=cam.position.distanceTo(center)-a.section;
    const span=box.clone().applyMatrix4(cam.matrixWorldInverse).getSize(new T.Vector3());
    const half=a.detail?.[4]||Math.max(span.x,span.y*1.84,.01)*.555;
    // A shallow, grained mounting surface below the optical cutaway. It is
    // private to the borrowed camera, never added to the room or pick list.
    const mount=document.createElement('canvas');mount.width=256;mount.height=256;
    const paper=mount.getContext('2d');
    const cold=/lens|tide|hoist|filament|sweep|call|echo|toll/.test(a.kind);
    paper.fillStyle=cold?'#293a3f':'#523726';paper.fillRect(0,0,256,256);
    paper.fillStyle='#1b100a2c';
    for(let i=0;i<175;i++)paper.fillRect(0,1.46*i,256,.7+.26*Math.sin(i*2));
    paper.scale(1,.55);
    const shadeAt=paper.createRadialGradient(134,246,0,134,246,108);
    shadeAt.addColorStop(0,'#100908b0');shadeAt.addColorStop(1,'#10090800');
    paper.fillStyle=shadeAt;paper.fillRect(0,0,256,466);
    stage.background=new T.CanvasTexture(mount);
    a.restore.push(()=>stage.background.dispose());
    cam.left=cam.bottom=-half;cam.right=cam.top=half;cam.updateProjectionMatrix();
    const shade=surface.createRadialGradient(246,110,68,256,136,299);
    shade.addColorStop(0,'rgba(255,236,173,.018)');shade.addColorStop(.76,'rgba(21,14,12,.19)');shade.addColorStop(1,'rgba(8,6,5,.73)');
    const draw=t=>{
      a.g.updateWorldMatrix(true,true);inv.copy(a.g.matrixWorld).invert();
      for(const [o,m] of links)m.matrix.multiplyMatrices(inv,o.matrixWorld);
      sun.position.set(-3.6+7.2*smooth(t),3,3);
      if(a.kind==='filament')sun.intensity=.76-.7*pulse(t);
      r.render(stage,cam);
      surface.drawImage(cv,0,.2285*cv.height,cv.width,.543*cv.height,0,0,512,278);
      surface.fillStyle=shade;surface.fillRect(0,0,512,278);
    };
    draw(0);
    Object.assign(photo.style,{pointerEvents:'none',position:'fixed',zIndex:10000,width:width+'px',height:width/1.84+'px',
      left:(rect.left+(rect.width-width)*.5)+'px',top:(rect.top+(rect.height-width/1.84)*.5)+'px',
      border:'1px solid #ba9762',borderRadius:'5px',boxShadow:'0 5px 14px #1e0f0999'});
    document.body.appendChild(photo);
    a.restore.push(()=>{photo.remove();stage.clear?.()});
    const start=performance.now();let prev=start;
    a.capture=t=>{
      const now=performance.now();
      if(!body.isConnected||now-start>duration||document.hidden){photo.remove();a.capture=null;return}
      if(now-prev<32)return;
      prev=now;draw(t);photo.style.opacity=String(1-smooth((t-.91)/.09));
    };
    const timeout=setTimeout(()=>{photo.remove();a.capture=null},duration);
    a.restore.push(()=>clearTimeout(timeout));
    return true;
  }
  const make=(e,kind)=>({e,g:e.group,kind,owned:new Set(),restore:[],ticks:[],at:performance.now(),duration:550});
  function dispose(a){
    if(!a)return;
    for(const reset of a.restore.reverse())try{reset()}catch(err){console.warn('Restore room detail',err)}
    a.restore.length=0;a.capture=null;
  }
  function stop(){
    dispose(current);dispose(trial);current=trial=null;
  }
  function clear(){stop();owner=scene=last=done=null}
  function start(c,d){clear();owner=c;scene=d;done=new Set()}
  function live(c){return !!owner&&c===owner&&c===G.Play.cur&&!document.hidden}
  function unproject(region){
    if(trial?.region!==region)return;
    dispose(trial);trial=null;
  }
  function project(c,region,lit,x,south){
    if(!live(c)||current||c.themeId.slice(0,2)!=='14'||c.n!==6)return;
    try{
      const e=scene.entries.find(o=>o.id==='curtain');
      if(!visible(e))return;
      if(trial&&(trial.region!==region||trial.g!==e.group)){dispose(trial);trial=null}
      if(!trial){trial=make(e,'trial');trial.region=region;curtain(trial)}
      // The actual fabric, not the entire south wall, is the receiver.
      trial.paint(lit?1:0,(160-x)/65,south&&Math.abs(x-160)<69?1:0);
    }catch(err){unproject(region);console.warn('Curtain projection',err)}
  }
  function hit(c,p){
    if(!live(c)||!p?.lock||c.st.flags?.[p.lock.id+'_open']||done.has(p.lock.id))return null;
    try{
      const take=pick(c,scene,p);
      if(!take)return null;
      done.add(p.lock.id);stop();
      const {key,kind,e,staged,sound,delay}=take;
      const response={source:e.p,staged,sound,delay,level:/bell|pane|switch/.test(sound)?.64:.83};
      last={key,kind,target:e.id,staged,sound,delay};
      if(reduced()||kind==='voice')return response;
      current=make(e,kind);current.key=key;current.staged=staged;
      if(kind==='projection'||kind==='testimony')curtain(current);
      else {mechanics(current);rake(current)}
      for(const fn of current.ticks)fn(0);
      return response;
    }catch(err){stop();console.warn('Room reaction',err);return null}
  }
  function show(body,c,p,duration){
    const a=current;
    if(!live(c)||!p?.lock||!a?.staged||a.key!==id(c,p)||a.shown||!visible(a.e)||a.g!==a.e.group||reduced())return false;
    a.shown=true;a.duration=duration;
    try{
      const ok=closeup(a,body,duration);a.at=performance.now();
      if(ok&&last)last.presented=true;
      return ok;
    }catch(err){console.warn('Room detail lens',err);return false}
  }
  function frame(c,d){
    if(trial&&(!trial.region.isConnected||trial.e.group!==trial.g||!visible(trial.e)))unproject(trial.region);
    const a=current;if(!a)return;
    const t=clamp((performance.now()-a.at)/a.duration);
    if(!live(c)||d!==scene||!visible(a.e)||a.e.group!==a.g||t>=1||reduced()){stop();return}
    for(const fn of a.ticks)fn(t);
    a.capture?.(t);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  // A successful cutaway already did the job of the short still replay.
  // Preserve the opening route and the lighthouse's observation timeline.
  const presented=(c,L)=>c===owner&&last?.presented&&last.key===id(c,{lock:L})&&
    last.kind!=='track'&&last.kind!=='sweep';
  return {start,clear,hit,frame,show,project,unproject,presented,
    get state(){return {last:last&&{...last},running:!!current,experiment:!!trial}}};
})();
