// One short, non-interactive reaction per confirmed answer. No answer keys,
// text overlays, input interception, extra time on the critical path or save fields.
// Every close-up reuses the living, visible prop, including its current room state.
window.G=window.G||{};
G.Resonance=(()=>{
  // event -> preferred object(s), movement, sound, seconds from impact.
  // Only the solved object and already observed evidence are eligible.
  const cues={
    // These close-ups reuse the ordinary solve timing and audio.
    '07.0.books':['soro','countRails'],
    '15.7.train':['diagram','runLine'],
    '17.6.first':['yohaku','pencilPass'],
    '19.3.mirror':['kagami','mirrorLight'],
    // 191 · the motion bridges the submitted object and its actual next state.
    '08.4.pack':['kouC','retie','cloth',.08],
    '12.8.bar':['tunnel','bendBar','metal',.12],
    '14.19.yuseo':['house','matEnvelope','paper',.07],
    '15.7.fruit':['book','matchPod','book',.04],
    '16.9.accuse':['bojima','stripeGap','cloth',.1],
    '17.7.henso':['furugi','outfitSale','cloth',.06],
    '18.8.scene':['k1','handPlan','paper',.06],
    '19.5.genko':['genko','collate','strips',.09],
    // 190 · turning points and final deductions on already visible objects.
    '14.18.drift':['balloon','northwest','cloth',.06],
    '15.12.truth':['cab1','lastWreath','cloth',.1],
    '17.6.msg':['kekka','readDots','pencil',.07],
    '19.9.date':['hikaku','datelines','paper',.09],
    // 188 · a consequence on the inspected prop, before the notebook closes.
    '01.4.height':['hand','palmGauge','trace',.12],
    '02.6.paper':['quires','sheetRegister','strips',.08],
    '03.3.lastSample':['orsat','lastTube','glass',.16],
    '04.11.days':['cal','circledDays','pencil',.11],
    '05.10.depart':['car','nightWheel','wheel',.04],
    '06.1.rise':['range','newFlame','wood',.06],
    '07.12.cut':['cutend','cordEnds','rope',.08],
    '08.3.knot3':['kn3','reseat','wood',.19],
    '09.3.report':['walk','snowSpan','earth',.14],
    '10.7.who':['knotspot','slack','rope',.05],
    '11.6.shokai':['desk','pairedReceipts','paper',.12],
    '12.0.placard':['placard','brassKey','unlock',.05],
    '13.6.rose':['rose','zodiacIndex','compass',.08],
    '14.15.wait':['signal','quarterTurn','switch',.13],
    '15.5.how':['sty','unhook','hinge',.09],
    '16.1.when':['clock','rewindHalf','clockwork',.03],
    '17.1.amount':['soroban','carryBeads','wood',.12],
    '18.7.route':['kando','ford','water',.1],
    '19.1.wake':['grille','dawnPane','watch',.05],
    '01.10.yard':['lantern','yardLamp','hinge',.12],
    '02.4.glue':['ptable','splice','strips',.04],
    '02.5.telegram':['copy cwin','ruling','paper',.09],
    '03.1.report':['phone','magneto','bell',.2],
    '04.5.trail':['t_shed','attic','screen',.04],
    '05.4.returned':['chair','swivel','wood',.08],
    '06.10.dark':['meter','cutoff','switch',.19],
    '07.2.entry':['ag','hatch','hinge',.07],
    '08.7.gossip':['clocknoon','noon','clockwork',0],
    '09.6.panel':['mantel','rose','hinge',.05],
    '10.5.ledger':['tapeprop scraps','reel','wheel',.015],
    '11.4.saito4':['fusumaE','screenEast','screen',.05],
    '12.1.panel':['cdoor','loose','wood',.15],
    '13.4.dial':['doll2','escapement','clockwork',0],
    '14.11.safe':['safe','cashbox','unlock',.015],
    '15.7.shop':['phone1','railway','bell',.19],
    '15.11.train':['gate','punch','metal',.21],
    '16.5.uraguchi':['door','alley','screen',.05],
    '17.8.shelf':['tana2','parcels','paper',.09],
    '18.10.cup':['kayocup','rim','china',.24],
    '19.2.corridor':['tetsumon','iron','wheel',.05],
    '19.8.reizou':['reizou','cold','drawer',.07],
    '19.8.autopsy':['tokei','pulseWatch','watch',.025],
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
  const visible=e=>{
    if(!e?.visible||!e.group)return false;
    for(let o=e.group;o;o=o.parent)if(o.visible===false)return false;
    return true;
  };
  const reduced=()=>!!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const clamp=x=>Math.max(0,Math.min(1,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const pulse=x=>Math.sin(Math.PI*clamp(x)), near=(x,y)=>Math.abs(x-y)<.0002;
  let owner,scene,current,trial,last,done;
  function pick(c,d,p){
    const key=id(c,p),cue=cues[key],seen=c.st.seen||{},entries=d.entries;
    const source=entries.find(e=>e.p===p||e.p.lock?.id===p.lock.id);
    if(!visible(source))return null;
    // The vase is a return visit. The old, full vase is still the same
    // model, but only the two open sleeves belong to this later record.
    if(key==='12.3.maryland'&&source.id==='vase'&&source.p.model==='tobacco-vase'&&
        seen.vase&&c.st.inv?.includes('marie')&&/[A-Z]{4}····/.test(p.look)&&/····[A-Z]{4}/.test(p.look))
      return {key,e:source,kind:'packets',staged:true};
    const known=e=>visible(e)&&(e===source||!!seen[e.id]||!!(e.p.lock&&c.st.flags?.[e.p.lock.id+'_open']));
    let e=cue&&cue[0].split(' ').map(s=>entries.find(a=>a.id===s)).find(known);
    if(cue?.[1]==='mirrorLight'&&!e?.opts?.uncovered)e=null;
    // The desk alone isn't proof that both sets of figures were examined.
    if(cue?.[1]==='pairedReceipts'&&(!seen.hara||!(seen.daicho||seen.hyaku&&seen.juu)))e=null;
    // A taken item has no scene mesh. Answer through a related, still visible
    // prop in the same room. Do not put the collected item back on display.
    if(key==='02.5.telegram'&&e===source){
      if(c.st.flags.signal)return {key,e,kind:'signalCloth',sound:'cloth',delay:.09,staged:true};
      e=null;
    }
    if(key==='10.5.ledger'&&e?.id==='scraps')return {key,e,kind:'spliceCord',sound:'rope',delay:.11,staged:true};
    // A lock may be reached before the player inspects the preferred prop.
    // Keep the actual object they handled. Never unhide a prop or infer that
    // its contents are known just because a puzzle was submitted.
    if(!e){
      const use=(target,kind,sound,delay)=>({key,e:target,kind,sound,delay,staged:true});
      const familiar=(id,model)=>entries.find(x=>x.id===id&&x.p.model===model&&known(x));
      // A witness can refer back to a document/tool already in the bag.
      // Keep the witness as the live source. A private view borrows only the
      // inventory model; don't put it or the unexamined evidence in the room.
      const proof={
        '02.6.paper':['confession','forged-confession','unfoldSheet','paper'],
        '10.6.tsurube':['measured','rope-and-cord','takeStrain','rope'],
        '11.9.wana':['kashikin','kashikin-cho','pledgeDate','pencil'],
        '16.10.final':['chizu','kansoku-chizu','blindAlley','trace'],
      }[key];
      if(proof&&source.p.model==='common:person'&&seen[source.id]){
        const [item,model,kind,sound]=proof;
        const has=id=>c.st.inv?.includes(id);
        const held=has(item)&&G.Play.item?.(item);
        const ready=kind==='blindAlley'?c.st.flags.talk_open&&held?.opts?.blind:
          kind==='pledgeDate'?has('kyojutsu'):true;
        if(ready&&held?.model===model)
          return {...use(source,kind,sound,.07),item,held};
      }
      if(key==='02.7.final'&&source.p.model==='pine-table'&&c.st.flags.got_report&&c.st.inv?.includes('report')){
        // The held copy belongs to this desk. Don't read the separate 'report'
        // prop, which might still be unexamined.
        return use(source,'deskEdit','pencil',.09);
      }
      if(key==='06.1.rise'&&source.p.model==='panel-door'&&!source.opts?.open)
        return use(source,'threshold','hinge',.05);
      if(key==='06.11.door'&&source.p.model==='counsel-table')
        return use(source,'briefs','strips',.07);
      if(key==='09.9.final'&&c.st.flags.pages_open){
        const timeline=familiar('buhl','buhl-cabinet');
        if(timeline)return use(timeline,'completedTimeline','strips',.1);
      }
    }
    if(e&&cue[1]==='lastWreath'){
      // The last wreath has left the bag. Only the actual hanging one,
      // identified by the visited, decorated cab, can be the subject now.
      const wreath=entries.find(x=>x.p.model==='wreath-small'&&x.p.opts?.last&&x.p.opts.hang&&visible(x));
      if(!wreath)e=null;
      else return {key,e,kind:cue[1],sound:cue[2],delay:cue[3],staged:true,wreath};
    }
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

  // Same model and options as the bag inspector. Dispose its private
  // geometry only: prop textures and materials are shared with G.Inspect.
  function viewProof(a,take,c){
    if(take.wreath){
      a.wreath=take.wreath;a.g=take.wreath.group;
    }else if(take.held){
      const {model,opts}=take.held;
      const view=G.PropLib.build(c.themeId+':'+model,model==='forged-confession'?{...opts,folded:false}:opts);
      if(!view)return false;
      a.g=view;a.item=take.item;
      const geometry=new Set();
      view.traverse(o=>{if(o.geometry)geometry.add(o.geometry)});
      a.restore.push(()=>{for(const shape of geometry)shape.dispose()});
    }
    return true;
  }
  const stillHere=a=>visible(a.e)&&a.anchor===a.e.group&&
    (!a.wreath||a.g===a.wreath.group&&visible(a.wreath))&&(!a.item||owner.st.inv?.includes(a.item));

  // These two objects are the immediate reward of a confirmed action. The
  // actual transfer belongs to Play.unlocked. Do not pre-give the item or
  // read an unopened letter. Only the temporary camera sees this copy.
  function handoff(a,c,p){
    const letter=a.kind==='matEnvelope';
    const key=letter?'yuseo':'room-plan',held=c.stage.items?.[key];
    if(p.lock.then?.give!==key||held?.model!==(letter?'jinjja-yuseo':'room-plan'))return false;
    if(!viewProof(a,{held:{model:held.model,opts:letter?{open:false}:held.opts}},c))return false;
    mechanics(a);
    for(const tick of a.ticks)tick(0);
    return a.ticks.length>0;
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
    // Use the original pivots and travel limits. Setting the absolute angle
    // also works when we revisit a model rebuilt in its open configuration.
    const fixed=(nodes,axis,key,fn)=>{
      for(const node of nodes.filter(Boolean)){
        const value=node[axis][key];
        a.restore.push(()=>node[axis][key]=value);
        a.ticks.push(t=>node[axis][key]=fn(t));
      }
    };
    const travel=t=>smooth((t-.09)/.6)-.036*pulse((t-.69)/.17);
    const paper=(w,h,paint)=>{
      const cv=document.createElement('canvas');cv.width=384;cv.height=224;
      const pen=cv.getContext('2d');paint(pen);
      const m=own(a,new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({
        map:new THREE.CanvasTexture(cv),side:THREE.DoubleSide})));
      m.rotation.x=-Math.PI/2;return m;
    };
    const slab=(w,h,d,x,y,z,col)=>{
      const block=own(a,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshPhongMaterial({color:col})));
      block.position.set(x,y,z);return block;
    };
    // Close distances are model-space metres. Only moving pieces are owned by
    // the reaction; a rebuilt room keeps its own geometry and item flags.
    const ring=(x,y,z,r,thick,tint)=>{
      const m=own(a,new THREE.Mesh(new THREE.TorusGeometry(r,thick,6,48),
        new THREE.MeshBasicMaterial({color:tint})));
      m.position.set(x,y,z);return m;
    };
    const stain=(x,y,z,w,h,tint)=>{
      const m=own(a,new THREE.Mesh(new THREE.PlaneGeometry(w,h),
        new THREE.MeshBasicMaterial({color:tint,transparent:true,depthWrite:false,side:THREE.DoubleSide})));
      m.position.set(x,y,z);return m;
    };
    // A short return to what was just handled. Sound is supplied by the
    // existing solve path. No fresh evidence, body motion or extra beat.
    if(kind==='countRails'){
      // The bead coordinates and colouring come from the live soroban.
      // Settle only the last four occupied rods. Do not change the amount.
      const beads=parts.filter(m=>m.isMesh&&m.position.x>.085&&near(m.position.y,.011)&&
        m.geometry?.type==='LatheGeometry');
      const rods=[...new Set(beads.map(b=>b.position.x))].sort((x,y)=>x-y);
      if(rods.length!==4)return;
      for(const [i,x] of rods.entries()){
        const row=beads.filter(m=>m.position.x===x);
        const top=row.find(m=>m.position.z<-.015);
        if(row.length!==6||!top)continue;
        const engaged=top.position.z>-.024?[top]:[];
        for(const [j,b] of row.filter(m=>m!==top).sort((u,v)=>u.position.z-v.position.z).entries())
          if(b.position.z<-.004+.0074*j)engaged.push(b);
        for(const bead of engaged){
          const z=bead.position.z,shift=z<-.015?-.0085:.0085;
          fixed([bead],'position','z',t=>z+shift*(1-smooth((t-.055-i*.14)/.265)));
        }
      }
      a.detail=[g,.108,.012,0,.098];a.eye=[.003,1,.12];
    }else if(kind==='packets'){
      // Compare the two empty sleeves. Leave the room mesh and picking
      // untouched, especially the earlier full-vase variant.
      const packets=parts.filter(o=>o.isGroup&&near(Math.abs(o.position.x),.03)&&near(o.position.y,.18));
      if(packets.length!==2)return;
      const view=a.g=new THREE.Group();
      for(const model of packets){
        const packet=model.clone(),s=Math.sign(packet.position.x);
        const u=t=>smooth((t-(s>0?.18:.02))/.53);
        view.add(packet);
        packet.scale.z=.095;
        // Only the two halves already printed on the inspected bands.
        const fragment=e.p.look.match(s<0?/([A-Z]{4})····/:/····([A-Z]{4})/)[1];
        const band=paper(.055,.028,pen=>{
          const colour=pen.createLinearGradient(0,0,384,22);
          colour.addColorStop(0,'#c69754');colour.addColorStop(.12,'#f2dfb1');
          colour.addColorStop(.75,'#efdaa8');colour.addColorStop(1,'#d6af6b');
          pen.fillStyle=colour;pen.fillRect(0,0,384,224);
          pen.fillStyle='#784331';
          for(const y of [9,22,196,211])pen.fillRect(0,y,384,4);
          for(let i=0;i<61;i++){
            pen.fillStyle=i%2?'#fdeace44':'#9e6c3233';
            pen.fillRect(i*83%384,i*47%224,i%7+1,2);
          }
          pen.font='bold 116px Georgia,serif';pen.textAlign='center';pen.textBaseline='middle';
          pen.fillStyle='#432c20';pen.fillText(fragment,s<0?198:186,118,355);
        });
        packet.add(band);band.rotation.x=0;band.position.set(0,.0253,.028);
        fixed([packet],'position','x',t=>s*(.025+.014*(1-u(t))));
        fixed([packet],'position','y',t=>-.027+s*.009*(1-u(t)));
        fixed([packet],'position','z',()=>0);
        fixed([packet],'rotation','x',()=>-.22);
        fixed([packet],'rotation','z',t=>-s*.23*(1-u(t)));
        fixed([packet],'rotation','y',t=>s*.26*(1-u(t)));
      }
      a.detail=[view,0,0,0,.079];a.eye=[0,.07,1];
    }else if(kind==='runLine'){
      // Follow the existing uphill freight trace in diaTex (720 by 540).
      // Its junction is on the curve, not on the nearby down-line.
      const at=(hour,y)=>[1.18*((110+(hour-3.5)*580/3)/720-.5),1.5+.88*(.5-y/540)];
      const pts=[at(3.9,70),at(5.167,300),at(5.2,330)];
      for(let i=1;i<pts.length;i++){
        const [x,y]=pts[i-1],[x2,y2]=pts[i],dx=x2-x,dy=y2-y;
        const trace=stain(x,y,.023,Math.hypot(dx,dy),.009,0x204461);
        trace.rotation.z=Math.atan2(dy,dx);
        a.ticks.push(t=>{
          const f=i===1?smooth(t/.48):smooth((t-.48)/.16);
          trace.position.set(x+dx*f/2,y+dy*f/2,.023);
          trace.scale.x=Math.max(.001,f);trace.material.opacity=.56*f;
        });
      }
      const [x,y]=pts[2],mark=ring(x,y,.025,.041,.004,0xab4a29);
      a.ticks.push(t=>{
        // The lens collects visible meshes once, then follows their transforms.
        const s=smooth((t-.55)/.22);
        mark.scale.setScalar(Math.max(.001,s+.31*pulse(s)));
      });
      a.detail=[g,0,1.59,.022,.668];a.eye=[0,0,1];
    }else if(kind==='pencilPass'){
      const pencil=parts.find(o=>o.isGroup&&near(o.position.x,.08)&&near(o.position.z,.08));
      if(!pencil)return;
      // Keep the graphite in contact with the page until the pencil lifts.
      const tip=new THREE.Vector3(0,.060,0).applyQuaternion(pencil.quaternion).add(pencil.position);
      const stroke=stain(tip.x,.001,tip.z,.085,.0018,0x38312e);
      stroke.rotation.x=-Math.PI/2;
      const motion=t=>smooth((t-.12)/.48);
      at([pencil],'x',t=>.085*motion(t));
      at([pencil],'y',t=>.013*smooth((t-.6)/.19));
      a.ticks.push(t=>{
        const f=motion(t);stroke.scale.x=Math.max(.001,f);stroke.position.x=tip.x+.0425*f;
        stroke.material.opacity=.92*f;
      });
      a.detail=[g,.042,.001,.047,.172];a.eye=[0,1,.10];
    }else if(kind==='mirrorLight'){
      // The cloth is already pulled aside. Run a reflected strip of light
      // over the same glass without turning it into a new portrait.
      const edge=stain(0,1.11,.035,.013,1.5,0xfff4da);
      const haze=stain(0,1.11,.036,.092,1.5,0xc1dff1);
      edge.rotation.z=haze.rotation.z=-.102;
      a.ticks.push(t=>{
        const x=-.165+.28*smooth(t);
        edge.position.x=x;haze.position.x=x+.023;
        edge.material.opacity=.72*pulse(t);haze.material.opacity=.39*pulse(t);
      });
      a.detail=[g,0,1.58,.03,.766];a.eye=[-.29,.07,1];
    }else if(kind==='retie'){
      // The detached lid goes over the same basket. No second bottle in
      // the close-up once the original has been put in the player's bag.
      const lid=parts.find(o=>o.isGroup&&near(o.position.z,-.5));
      if(!lid||!e.opts?.open)return;
      if(owner.st.flags.got_bin){
        const empty=parts.find(o=>o.isGroup&&near(o.position.x,.3)&&near(o.position.z,-.16));
        if(empty){const v=empty.visible;empty.visible=false;a.restore.push(()=>empty.visible=v)}
      }
      const slide=t=>smooth((t-.12)/.41),lower=t=>smooth((t-.44)/.19);
      at([lid],'z',t=>.5*slide(t));
      at([lid],'y',t=>.31*smooth(t/.19)-.18*lower(t));
      for(const [i,x] of [-.2,.2].entries()){
        const strap=slab(.022,.004,.46,x,.302,0,0x39344e);
        a.ticks.push(t=>{const u=smooth((t-.55-i*.035)/.2);strap.scale.z=.001+u;strap.position.z=.23*(u-1)});
      }
      const cross=slab(.76,.004,.022,0,.305,0,0x39344e);
      a.ticks.push(t=>{const u=smooth((t-.69)/.17);cross.scale.x=.001+u;cross.position.x=.38*(u-1)});
      a.detail=[g,0,.213,-.044,.575];a.eye=[.12,.94,.63];
    }else if(kind==='bendBar'){
      // Match the two pieces of the open model. Keep the top end fixed.
      const bar=parts.find(o=>near(o.position.x,-.15)&&near(o.position.y,1.375)&&near(o.position.z,-1.62));
      if(!bar||e.opts?.cut)return;
      fixed([bar],'scale','y',()=>.27/.51);
      fixed([bar],'position','y',()=>1.465);
      const tip=own(a,new THREE.Mesh(new THREE.CylinderGeometry(.0125,.0125,.203,12),
        new THREE.MeshPhongMaterial({color:0xaa7551})));
      a.ticks.push(t=>{
        const angle=.9*smooth((t-.17)/.46)+.055*pulse((t-.57)/.24);
        tip.rotation.x=-angle;
        tip.position.set(-.15,1.33-.1015*Math.cos(angle),-1.62+.1015*Math.sin(angle));
      });
      a.detail=[g,-.08,1.334,-1.62,.49];a.eye=[-.46,.11,1];a.section=.36;
    }else if(kind==='matEnvelope'){
      // Only the sealed side of the actual inventory envelope is visible.
      const envelope=parts[0];
      if(!envelope)return;
      const mat=paper(.53,.37,x=>{
        x.fillStyle='#b68b5b';x.fillRect(0,0,384,224);
        for(let j=0;j<56;j++)for(let i=0;i<24;i++){
          x.fillStyle=(i+j)%2?'#cba375':'#9c744b';x.fillRect(i*16,j*4,15,3);
        }
        x.fillStyle='#51483a';x.fillRect(0,206,384,18);
        x.fillStyle='#ba9656';x.fillRect(0,209,384,2);x.fillRect(0,219,384,2);
      });
      mat.position.set(-.13,.021,-.18);
      // Follow the paper packet's own transform. Show its overlapping
      // folds, not the writing on its other face.
      const seam=paper(.119,.248,x=>{
        x.fillStyle='#c19662';x.fillRect(0,0,384,224);
        for(const [y,sign] of [[224,-1],[0,1]]){
          x.beginPath();x.moveTo(0,y);x.lineTo(192,y+sign*56);x.lineTo(384,y);
          x.strokeStyle='#80532f';x.lineWidth=4;x.stroke();
          x.fillStyle='#e1ba83';x.fill();
        }
        for(let i=0;i<700;i++){
          x.fillStyle=i%2?'#fff1bb33':'#73341522';
          x.fillRect((i*97)%384,(i*i*29+13*i)%223,3,.6);
        }
      });
      const face=seam.quaternion.clone();
      const reveal=t=>smooth((t-.09)/.68);
      at([envelope],'z',t=>-.11+.263*reveal(t));
      at([envelope],'x',t=>.042*reveal(t));
      turn([envelope],'y',t=>.12*reveal(t));
      a.ticks.push(t=>{
        mat.rotation.x=-Math.PI/2-.17*pulse(t);
        seam.position.copy(envelope.position);seam.position.y=.0166;
        seam.quaternion.copy(envelope.quaternion).multiply(face);
      });
      a.detail=[g,-.106,.013,.113,.33];a.eye=[.02,1,.28];
    }else if(kind==='matchPod'){
      // A split, hooked lobe of the bait settles on one eighth of the
      // engraved fruit. Never illustrate bait that hasn't been collected.
      if(!owner.st.inv?.includes('bait'))return;
      const shape=new THREE.Shape();
      shape.moveTo(0,0);shape.quadraticCurveTo(.008,.005,.018,.001);
      shape.quadraticCurveTo(.022,.001,.020,.005);
      shape.quadraticCurveTo(.025,-.001,.017,-.002);
      shape.quadraticCurveTo(.009,-.005,0,0);
      const lobe=own(a,new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.002,bevelEnabled:false}),
        new THREE.MeshPhongMaterial({color:0x713b20,side:THREE.DoubleSide})));
      lobe.rotation.x=-Math.PI/2;
      a.ticks.push(t=>{
        const u=smooth(t/.69);
        lobe.position.set(-.1344+.054*(1-u),.039+.013*pulse(u),-.065+.031*(1-u));
        lobe.rotation.z=-1.26*(1-u);
      });
      a.detail=[g,-.121,.04,-.063,.072];a.eye=[0,1,.17];
    }else if(kind==='stripeGap'){
      // Compare the actual indigo and white bands through a narrow gap.
      // No witness, face or location is revealed by the comparison.
      for(const side of [-1,1]){
        const slat=slab(.044,.21,.013,.04+side*.034,.745,.084,0x583927);
        at([slat],'x',t=>.081*smooth((t-.05)/.63));
        const rim=slab(.002,.21,.002,.04+side*.014,.745,.091,0x926448);
        at([rim],'x',t=>.081*smooth((t-.05)/.63));
      }
      const rule=paper(.277,.028,x=>{
        x.fillStyle='#cead77';x.fillRect(0,0,384,224);
        for(let i=0;i<44;i++){
          x.fillStyle=i%2?'#733d1619':'#ffffcc1a';x.fillRect(0,5*i,384,2);
        }
        x.fillStyle='#593e28';
        for(let i=0;i<46;i++)x.fillRect(i*8.4,1,i%5===0?2.4:1.5,i%5===0?136:75);
        x.fillRect(0,184,384,5);
      });
      rule.rotation.set(0,0,0);rule.position.set(.082,.694,.095);
      at([rule],'y',t=>-.06*(1-smooth(t/.35)));
      a.detail=[g,.082,.745,.067,.153];a.eye=[0,.03,1];
    }else if(kind==='outfitSale'){
      // Only the striped garment, apron and rolled belts removed by the
      // sold variant leave the stall. Keep the brown garment on the rail.
      for(const [i,x] of [-.45,.3,.15,.28].entries()){
        const acquired=parts.filter(o=>near(o.position.x,x)&&
          (i===0?near(o.position.y,1.12):i===1?near(o.position.y,1.33)||near(o.position.y,1.54):near(o.position.y,.7)));
        const u=t=>smooth((t-.06*i)/.63);
        at(acquired,'z',t=>.35*u(t));
        at(acquired,'x',t=>(i===0?.19:-.09)*u(t));
        at(acquired,'y',t=>.12*pulse(u(t))-1.2*u(t)**2);
      }
      a.detail=[g,-.077,1.18,.407,.94];a.eye=[.045,.27,1];
    }else if(kind==='handPlan'){
      // The inspector gives the floor plan, without adding a route or
      // a solution to the subsequent line-of-sight exercise.
      const sheet=parts.find(o=>o.isMesh&&o.material?.map);
      if(!sheet)return;
      const plane=new THREE.PlaneGeometry(.364,.257,24,1);
      sheet.geometry=plane;a.restore.push(()=>plane.dispose());
      sheet.rotation.set(-Math.PI/2,0,0);
      const p=plane.attributes.position,v=p.array.slice();
      a.ticks.push(t=>{
        const u=smooth(t/.7),angle=1.44*(1-u);
        for(let i=0;i<p.count;i++){
          const x=v[i*3];
          p.setXYZ(i,x<0?x*Math.cos(angle):x,v[i*3+1],Math.max(-x,0)*Math.sin(angle));
        }
        p.needsUpdate=true;plane.computeVertexNormals();
        sheet.position.z=-.16*(1-u);sheet.rotation.z=.27*(1-u);
      });
      a.detail=[g,0,.001,0,.242];a.eye=[0,1,.025];
    }else if(kind==='collate'){
      // Each volume owns its cover and both ties. Spread the stacks,
      // then bring the first volume to the top of the ordered pile.
      const order=e.opts?.order;
      if(!Array.isArray(order)||order.length!==5||parts.length<20)return;
      for(const [slot,vol] of order.entries()){
        const book=parts.slice(4*slot,4*slot+4);
        const ribbons=[0x262126,0xdd9d18,0xae3323,0xfffcf2,0x204777];
        // The ordinary cover texture bears a large Roman numeral. Turn
        // to the bound side here: it is the coloured strings, not printed
        // answers, that carry the continuation from one volume to the next.
        const face=book[1],angle=book[0].rotation.y;
        const visible=face.visible;face.visible=false;a.restore.push(()=>face.visible=visible);
        const bound=paper(.36,.254,x=>{
          x.fillStyle='#ede1c2';x.fillRect(0,0,384,224);
          x.fillStyle='#97674766';
          for(let i=0;i<16;i++)x.fillRect(114+i*14,26,1,174);
          for(let i=0;i<13;i++)x.fillRect(114,26+i*14,211,1);
          for(let i=0;i<11;i++)for(let j=0;j<12-(i%4);j++)x.fillRect(307-14*i,30+j*14,6,6);
          x.fillStyle='#563d29';x.fillRect(41,0,33,224);
          x.fillStyle='#'+ribbons[vol].toString(16).padStart(6,'0');x.fillRect(44,0,27,224);
          x.strokeStyle='#583a2c';x.lineWidth=3;
          for(const dir of [-1,1]){
            x.beginPath();x.ellipse(57+dir*18,62,20,11,-dir*.5,0,Math.PI*2);
            x.stroke();x.fill();
          }
        });
        bound.position.y=.03+.03*slot;bound.rotation.z=angle;
        const tie=slab(.028,.032,.01,-.126,.0145+.03*slot,.13,ribbons[vol]);
        tie.position.applyAxisAngle(new THREE.Vector3(0,1,0),angle);tie.rotation.y=angle;
        book.push(bound,tie);
        const start=slot%2?1:-1;
        const out=t=>smooth(t/.33),back=t=>smooth((t-.44-.035*(4-vol))/.29);
        at(book,'x',t=>(vol-2)*.368*(out(t)-back(t)));
        at(book,'y',t=>.03*(4-vol-slot)*smooth((t-.26)/.28)+.065*pulse(back(t)));
        at(book,'z',t=>start*.098*(out(t)-back(t)));
      }
      a.detail=[g,0,.084,0,.985];a.eye=[.02,1,.69];
    }else if(kind==='unfoldSheet'){
      // Flatten the fold of the exact copy in the bag. The upper edge
      // has been trimmed nearly to the ruling, leaving no maker's mark.
      let sheet;
      g.traverse(o=>{if(o.isMesh&&o.material?.map&&o.geometry?.attributes.position)sheet=o});
      if(!sheet)return;
      const p=sheet.geometry.attributes.position,before=p.array.slice();
      a.ticks.push(t=>{
        const u=smooth(t/.72),angle=1.63*(1-u);
        for(let i=0;i<p.count;i++){
          const y=before[3*i+1],z=before[3*i+2];
          p.setXYZ(i,before[3*i],y>0?y*Math.cos(angle):y,z*(1-.84*u)+Math.max(y,0)*Math.sin(angle));
        }
        p.needsUpdate=true;sheet.geometry.computeVertexNormals();
      });
      a.detail=[g,0,.002,-.065,.08];a.eye=[.005,1,.2];
    }else if(kind==='takeStrain'){
      // The thick manila and the thin cord are one rig. Draw its slack
      // outwards from the three turns of the splice, without breaking them.
      const loops=parts.filter(o=>o.geometry?.type==='TorusGeometry'&&near(o.geometry.parameters.radius,.016));
      if(loops.length!==3)return;
      const joint=loops[1].position;
      // The item has a 7 cm gap between the two tube endpoints. Continue
      // the braid through the existing wraps so that tension reads as a
      // continuous cord, not three rings floating between two cut ends.
      const splice=own(a,new THREE.Mesh(new THREE.CylinderGeometry(.005,.012,.075,12),
        new THREE.MeshPhongMaterial({color:0x8e6940})));
      splice.position.copy(joint);splice.rotation.z=-Math.PI/2;
      for(const node of parts){
        if(loops.includes(node)||node===splice)continue;
        const pos=node.geometry?.attributes.position;
        if(!pos)continue;
        const from=pos.array.slice(),dx=node.position.x-joint.x;
        a.ticks.push(t=>{
          const tension=smooth(t/.48)-.19*pulse((t-.48)/.46);
          for(let i=0;i<pos.count;i++){
            const x=from[i*3],u=x+dx;
            pos.setX(i,x+Math.sign(u)*smooth((Math.abs(u)-.036)/.14)*.054*tension);
          }
          pos.needsUpdate=true;
        });
      }
      a.detail=[g,joint.x,.015,joint.z-.03,.225];a.eye=[0,1,.37];
    }else if(kind==='pledgeDate'){
      // Bracket only the date in the existing left column of the ledger.
      const bracket=slab(.0018,.0003,.054,-.011,.0139,-.081,0x9f3222);
      const check=slab(.016,.0003,.0018,-.019,.0139,-.054,0x9f3222);
      a.ticks.push(t=>{
        const u=smooth(t/.47),v=smooth((t-.43)/.22);
        bracket.scale.z=Math.max(.001,u);bracket.position.z=-.108+.027*u;
        check.scale.x=Math.max(.001,v);check.position.x=-.011-.008*v;
      });
      a.detail=[g,-.034,.013,-.078,.068];a.eye=[.002,1,.1];
    }else if(kind==='blindAlley'){
      // Coordinates match the survey paper's 330x240 drawing. Trace only
      // the way between the two rear doors, outside the observers' cones.
      const path=new THREE.CurvePath();
      const pts=[[-.1,-.063],[-.1,-.082],[-.020,-.082],[-.020,-.063]]
        .map(([x,z])=>new THREE.Vector3(x,.002,z));
      pts.slice(1).forEach((v,i)=>path.add(new THREE.LineCurve3(pts[i],v)));
      const ink=own(a,new THREE.Mesh(new THREE.TubeGeometry(path,64,.0017,6,false),
        new THREE.MeshBasicMaterial({color:0x104450})));
      const nib=own(a,new THREE.Mesh(new THREE.SphereGeometry(.0038,12,8),new THREE.MeshBasicMaterial({color:0x104450})));
      a.ticks.push(t=>{
        const u=smooth(t/.74);
        ink.geometry.setDrawRange(0,36*Math.floor(64*u));nib.position.copy(path.getPoint(u));
      });
      a.detail=[g,-.064,.001,-.063,.095];a.eye=[.001,1,.08];
    }else if(kind==='northwest'||kind==='lastWreath'){
      // Keep all cords on the same pivot and restore the original
      // quaternion exactly, including the off-axis suspension lines.
      const free=kind==='northwest';
      const top=free?7.5:.115*2+.032+.385;
      const tilt=free?t=>.142*smooth(t/.66)+.024*pulse(t):
        t=>.145*Math.sin(t*5.4)*Math.exp(-1.43*t);
      for(const part of parts){
        const x=part.position.x,y=part.position.y-top;
        const q=part.quaternion.clone(),axis=new THREE.Vector3(0,0,1),rot=new THREE.Quaternion();
        a.restore.push(()=>part.quaternion.copy(q));
        a.ticks.push(t=>part.quaternion.copy(q).premultiply(rot.setFromAxisAngle(axis,tilt(t))));
        at([part],'x',t=>x*(Math.cos(tilt(t))-1)-y*Math.sin(tilt(t))-(free?1.19*smooth(t):0));
        at([part],'y',t=>y*(Math.cos(tilt(t))-1)+x*Math.sin(tilt(t))+(free?.78*smooth(t):0));
      }
      if(free){
        a.detail=[g,-.76,8.24,0,13.8];a.eye=[0,.13,1];
      }else{
        // The flower centres sit 24 mm above the backing, inside the
        // 32 mm tape. Bring the existing petals and centres to its face.
        const ring=parts.find(o=>o.isGroup&&near(o.position.y,.177));
        if(ring?.children.length>=6)at(ring.children.slice(1,4),'y',()=>.013);
        a.detail=[g,.014,.201,0,.39];a.eye=[-.04,.05,1];
      }
    }else if(kind==='readDots'){
      // Read the first seven cells down through all three registers. Marks
      // are fitted to the existing 1400×1000 evidence sheet, not new text.
      const x=i=>-.167+.334*(25+54*i)/1400;
      const z=i=>-.1215+.243*i/1000;
      const runner=stain(x(.5),.0014,z(180),.0128,.072,0xcf9527);
      const line=slab(x(7)-x(0),.0003,.0019,0,.0016,z(320),0x982721);
      runner.rotation.x=-Math.PI/2;
      a.ticks.push(t=>{
        const u=smooth(t/.75);
        runner.position.x=x(.5+6*u);runner.material.opacity=.28*(1-smooth((t-.72)/.16));
        line.scale.x=Math.max(.001,u);line.position.x=x(3.5*u);
      });
      a.detail=[g,x(4.8),.001,z(184),.081];a.eye=[0,1,.055];
    }else if(kind==='datelines'){
      // The inspected object is explicitly the two papers side by side.
      // The shared newspaper mesh has only the October issue printed on it.
      // Align the November wrapper header only when both copies are held.
      const both=['tsutsumi','gogai'].every(k=>owner.st.inv?.includes(k));
      const pen=slab(.05,.0004,.0015,-.121,.002,-.233,0x942713);
      const lines=[pen];
      if(both){
        const strip=paper(.19,.061,x=>{
          x.fillStyle='#e0d7bd';x.fillRect(0,0,384,224);
          x.fillStyle='#302519';x.fillRect(7,20,370,4);x.fillRect(7,183,370,6);
          x.save();x.scale(.55,1);
          x.font='bold 38px "Gowun Batang",serif';x.fillText('다이쇼 15년 11월 19일',51,119);
          x.restore();
        });
        strip.position.set(-.103,.003,-.191);
        const underline=slab(.05,.0004,.0015,-.12,.0035,-.181,0x942713);
        at([strip],'x',t=>.118*(1-smooth(t/.48)));
        lines.push(underline);
      }
      for(const [i,line] of lines.entries()){
        const width=line.geometry.parameters.width,base=line.position.x;
        a.ticks.push(t=>{
          const u=smooth((t-.43*i)/.32);
          line.scale.x=Math.max(.001,u);line.position.x=base-width*(1-u)*.5;
        });
      }
      a.detail=[g,-.132,.002,both?-.215:-.24,both?.105:.061];a.eye=[0,1,.02];
    }else if(kind==='deskEdit'){
      // Nothing from the unexamined document is copied onto this correction.
      const page=paper(.22,.272,x=>{
        x.fillStyle='#eadcb9';x.fillRect(0,0,384,224);
        x.fillStyle='#635749';x.fillRect(118,21,147,6);
        for(let j=0;j<11;j++)for(let i=0;i<8-j%3;i++)
          x.fillRect(34+i*39,44+j*14,19+(i*11+j*9)%17,3);
      });
      page.position.set(.107,.763,.095);
      const stroke=slab(.16,.001,.004,0,.764,.096,0x963825);
      a.ticks.push(t=>{const u=.01+.99*travel(t);stroke.scale.x=u;stroke.position.x=.026+.08*u});
      a.detail=[g,.105,.762,.09,.325];a.eye=[.02,1,.21];
    }else if(kind==='threshold'){
      // The corridor stays dark. The candle and the actual passage still
      // require their own actions, so the leaf comes back to its stop.
      const leaf=parts.find(o=>o.isGroup&&near(o.position.x,-.38)&&near(o.position.z,.0975));
      turn([leaf],'y',t=>-.34*pulse(t));
      a.detail=[g,.283,.94,.146,.399];a.eye=[.62,.24,1];
    }else if(kind==='briefs'){
      // Move the five paper bundles with their bindings. The exhibit itself
      // only gets a close-up if this version of it has actually been seen.
      const packets=parts.filter(o=>near(o.position.y,.78)&&o.position.z<0);
      for(const [i,bundle] of packets.entries()){
        const ribbon=parts.find(o=>near(o.position.x,bundle.position.x)&&near(o.position.y,.805));
        const motion=t=>smooth((t-.066*i)/.47),angle=bundle.rotation.y;
        at([bundle,ribbon],'z',t=>(i===2?.26:.067)*motion(t));
        turn([bundle],'y',t=>-angle*motion(t));
        at([ribbon],'y',()=>.008);
      }
      a.detail=[g,-.08,.78,.018,.643];a.eye=[.02,1,.28];
    }else if(kind==='completedTimeline'){
      // The four cards are already accounted for by the earlier pages lock.
      // Bring them into one line on the actual cabinet. No unseen wills.
      for(let i=0;i<4;i++){
        const card=paper(.165,.174,x=>{
          x.fillStyle=i%2?'#e2cf9f':'#f2e4bf';x.fillRect(0,0,384,224);
          x.fillStyle='#643727';x.fillRect(27,26,160,10);
          for(let j=0;j<5;j++)x.fillRect(28,55+24*j,303-((i+2*j)%4)*29,4);
          x.fillStyle='#a23c28';x.fillRect(0,184,384,6);
        });
        a.ticks.push(t=>{
          const u=smooth((t-.081*i)/.54);
          card.position.set((i-1.5)*(.184+.024*(1-u)),.962+i*.0005,.101*(i%2?1:-1)*(1-u));
          card.rotation.z=(i%2?.18:-.13)*(1-u);
        });
      }
      a.detail=[g,0,.956,0,.422];a.eye=[.015,1,.38];
    }else if(kind==='palmGauge'){
      // Stop the cross-piece on the palm. Nothing is painted into the
      // missing thumb position. The original transparent print needs a wall.
      slab(.98,.58,.005,0,1.62,-.004,0xe2bc6c);
      slab(.045,.47,.003,-.143,1.62,.008,0xf5dd99);
      for(let n=-21;n<=21;n++){
        const w=n%5?.011:.035;
        slab(w,.002,.001,-.122-w/2,1.62+n*.01,.011,0x41230a);
      }
      const cursor=slab(.115,.008,.006,-.121,1.62,.014,0x7f351e);
      at([cursor],'y',t=>-.186*(1-travel(t)));
      a.detail=[g,-.018,1.622,0,.427];a.eye=[0,0,1];
    }else if(kind==='sheetRegister'){
      // Aligned edges share a physical pitch: the cropped leaf lost four
      // lines. Keep one margin of the original visible as the two meet.
      const split=e.opts?.split;
      const shift=split?.123:0;
      for(let j=0;j<2;j++){
        const w=j?.122:.195,h=j?.151:.199;
        const page=paper(w,h,x=>{
          x.fillStyle=j?'#f9e9bd':'#e9deb9';x.fillRect(0,0,384,224);
          for(let n=1;n<=(j?17:23);n++){
            const l=n+(j?4:0);
            x.fillStyle=l===7?'#d5c7a9':l===16?'#34494f':'#6d7d84';
            x.fillRect(0,n*.008*224/h,384,l===16?3:1.2);
          }
          x.fillStyle='#a13e22';x.fillRect(29,1,2,222);
        });
        page.position.set(shift,.022+j*.003,-.1+h/2+(j?.032:0));
        if(j){
          at([page],'x',t=>.037+.104*(1-travel(t)));
          at([page],'z',t=>-.044*(1-travel(t)));
          turn([page],'z',t=>.12*(1-travel(t)));
        }
      }
      a.detail=[g,shift+.034,.015,0,.245];a.eye=[0,1,.099];
    }else if(kind==='lastTube'){
      // The fourth trace stops inside the graduated glass, before a fourth
      // completed entry. It is a sample meniscus, not a second gauge in air.
      const liquid=slab(.014,.2,.003,-.124,.17,.049,0x327d87);
      const level=slab(.024,.005,.004,-.12,.27,.051,0xb66b39);
      const fill=t=>.14+.84*travel(t);
      fixed([liquid],'scale','y',fill);
      fixed([liquid],'position','y',t=>.07+.1*fill(t));
      fixed([level],'position','y',t=>.07+.2*fill(t));
      a.detail=[g,-.066,.218,.02,.299];a.eye=[.18,.08,1];
    }else if(kind==='circledDays'){
      // Positions are derived from the same 1927 calendar as ryakurekiTex.
      for(const [index,[month,day]] of [[10,28],[11,25]].entries()){
        const p=new Date(1927,month,1).getDay()+day-1;
        const px=10+month%3*116+8+p%7*15,py=50+3*116+23+Math.floor(p/7)*14;
        const ink=ring((px-180)*.001,1.5+(.26-py*.001),.007,.008,.0013,0x9c2714);
        const radius=t=>.001+smooth((t-.05-.31*index)/.26);
        fixed([ink],'scale','x',radius);fixed([ink],'scale','y',radius);
      }
      a.detail=[g,.061,1.303,.009,.126];a.eye=[0,0,1];
    }else if(kind==='nightWheel'){
      // A departure without headlights, with the twelve real spokes turning.
      const wheels=parts.filter(o=>o.isGroup&&near(o.position.y,.405)&&near(Math.abs(o.position.z),1.45));
      turn(wheels,'x',t=>1.73*travel(t));
      const wheel=wheels.find(o=>o.position.x>0&&o.position.z>0);
      if(wheel){
        // The old tyre is an opaque cylinder covering all of its spokes.
        // Model its outer face on the actual axle, rotating at the same rate.
        const {x,y,z}=wheel.position;
        const rim=ring(x+.049,y,z,.347,.019,0x99703d);
        rim.rotation.y=Math.PI/2;
        for(let j=0;j<12;j++){
          const spoke=slab(.008,.265,.021,x+.049,y,z,j%3?0x99602e:0xe3b66b);
          a.ticks.push(t=>{
            const angle=j*Math.PI/6+1.73*travel(t);
            spoke.position.y=y+.213*Math.cos(angle);
            spoke.position.z=z+.213*Math.sin(angle);spoke.rotation.x=angle;
          });
        }
      }
      a.detail=[g,wheel?.position.x||.68,.626,(wheel?.position.z||1.45)+.15,1.23];a.eye=[1,.139,.5];
    }else if(kind==='newFlame'){
      const coals=parts.filter(o=>o.position.y>=.296&&o.position.y<.505&&o.position.z>=.32&&o.position.z<.49);
      for(const [j,coal] of coals.entries()){
        const grow=t=>.12+.88*travel(t)+.068*pulse(t)*Math.sin(j+t*21);
        const height=coal.scale.y;
        if(coal.isGroup||coal.position.y>=.48)fixed([coal],'scale','y',t=>height*grow(t));
        else at([coal],'y',t=>-.014*travel(t));
      }
      const flameTips=parts.flatMap(o=>o.isGroup?o.children:[]).filter(o=>o.position.y>.485&&o.position.y<.55&&Math.abs(o.position.x)<.1);
      for(const [j,tip] of flameTips.entries()){
        const height=tip.scale.y;
        const rise=t=>.04+2.12*travel(t)+.23*pulse(t)*Math.sin(j+21*t);
        fixed([tip],'scale','y',t=>height*rise(t));
        at([tip],'y',t=>.03*(rise(t)-1));
      }
      a.detail=[g,0,.47,.45,.399];a.eye=[.12,.08,1];
    }else if(kind==='cordEnds'){
      // Draw the intact length out under two flat brass dividers. Their
      // tips land on the cut face, leaving the straight end unobscured.
      for(const s of [-1,1]){
        const jaw=slab(.019,.002,.015,.109,.004,.011*s,0xb87c3a);
        at([jaw],'z',t=>s*.012*(1-travel(t)));
        const tip=slab(.002,.003,.009,.117,.005,.009*s,0xf3cb78);
        at([tip],'z',t=>s*.012*(1-travel(t)));
      }
      a.detail=[g,.104,.004,0,.048];a.eye=[.67,1,.15];
    }else if(kind==='reseat'){
      const plug=parts.find(o=>o.isGroup&&near(o.position.x,.02)&&near(o.position.z,.10));
      at([plug],'y',t=>.042*(1-travel(t)));
      turn([plug],'y',t=>-.59*(1-travel(t)));
      a.detail=[g,.02,.051,.10,.125];a.eye=[.32,1,.53];
    }else if(kind==='snowSpan'){
      // The jaws touch two different trails; there is no overlap to date.
      slab(1.6,.015,.036,0,.036,0,0x9a6833);
      for(const side of [-1,1]){
        const foot=slab(.035,.027,.26,0,.053,0,0x413329);
        fixed([foot],'position','x',t=>side*(.08+.572*travel(t)));
      }
      for(let i=0;i<17;i++)slab(.006,.006,i%5?.013:.032,(i-8)*.094,.046,0,0xf4e4b3);
      a.detail=[g,0,.024,0,1.04];a.eye=[0,1,.06];
    }else if(kind==='slack'){
      // The ring and the small loop slip first. The horizontal rail stays put.
      const ropes=parts.filter(o=>o.geometry?.type==='TubeGeometry');
      const loops=parts.filter(o=>o.geometry?.type==='TorusGeometry');
      const knot=parts.find(o=>near(o.position.y,.23)&&!o.isGroup);
      const fall=t=>smooth((t-.34)/.42);
      for(const [index,m] of ropes.entries()){
        const scale=t=>index===0?1-.68*smooth(t/.45):1;
        fixed([m],'scale','y',scale);
        const pin=.22-m.position.y;
        at([m],'y',t=>pin*(1-scale(t))-.061*fall(t)+(index===2?.062*smooth(t/.45):0));
        at([m],'x',t=>.044*fall(t));
      }
      at([knot,...loops],'y',t=>-.067*fall(t));
      at([knot],'x',t=>.044*fall(t));
      at(loops,'x',t=>.035*fall(t));
      a.detail=[g,.016,.183,0,.242];a.eye=[.34,.14,1];
    }else if(kind==='pairedReceipts'){
      // Consolidate the two receipts on the inspected desk. No third sum.
      for(let j=0;j<2;j++){
        const slip=paper(.175,.102,x=>{
          x.fillStyle=j?'#f8e5bd':'#e4debd';x.fillRect(0,0,384,224);
          x.strokeStyle='#735738';x.lineWidth=4;x.strokeRect(14,13,356,198);
          x.fillStyle='#432e23';x.textAlign='center';x.font='bold 44px "Gowun Batang", serif';
          x.fillText(j?'복대':'지갑',192,75);x.fillRect(32,94,320,3);
          x.font='bold 66px Georgia';x.fillText(j?'5,290':'5,240',192,172);
          x.strokeStyle='#a14728';x.beginPath();x.arc(330,55,21,0,Math.PI*2);x.stroke();
        });
        const s=j?1:-1;slip.position.set(s*.093,.749,0);
        at([slip],'z',t=>s*.103*(1-smooth(t/.66)));
        turn([slip],'z',t=>s*.16*(1-smooth(t/.66)));
      }
      a.detail=[g,0,.75,0,.23];a.eye=[0,1,.01];
    }else if(kind==='brassKey'){
      const hinge=parts.find(o=>o.isGroup&&near(o.position.x,.55)&&near(o.position.y,1.12));
      // Stop at the released latch. The actual open state belongs to the room.
      turn([hinge],'y',t=>.107*smooth((t-.25)/.45));
      const bow=ring(.11,1.13,.585,.034,.006,0xc69b4b);
      const bit=slab(.014,.014,.074,.11,1.13,.55,0xbb9146);
      turn([bow],'y',t=>1.38*smooth(t/.31));
      at([bow,bit],'z',t=>.047*smooth((t-.25)/.45));
      a.detail=[g,.036,1.134,.54,.245];a.eye=[.44,.1,1];
    }else if(kind==='zodiacIndex'){
      // Track the existing lead cames on the window. The centre is followed
      // by eleven visits to the outer medallions, including two repeats.
      const path=[-1,1,3,5,11,7,9,10,2,5,4,9].map(index=>{
        const theta=index*Math.PI/6;
        return index<0?[0,6.3]:[.753*Math.sin(theta),6.3+.753*Math.cos(theta)];
      });
      for(let i=1;i<path.length;i++){
        const [x,y]=path[i-1],[x2,y2]=path[i];
        const dx=x2-x,dy=y2-y,bar=slab(Math.hypot(dx,dy),.024,.005,x,y,.14,0xf4bd58);
        bar.rotation.z=Math.atan2(dy,dx);
        a.ticks.push(t=>{
          const len=.001+.999*smooth(t*14-(i-1));
          bar.scale.x=len;bar.position.set(x+dx*len/2,y+dy*len/2,.141+.001*i);
        });
      }
      a.detail=[g,0,6.3,.09,2.36];a.eye=[0,0,1];
    }else if(kind==='quarterTurn'){
      const sign=parts.find(o=>o.isGroup&&near(o.position.y,2.55));
      fixed([sign],'rotation','y',t=>Math.PI*.5*travel(t));
      a.detail=[g,0,2.55,0,.56];a.eye=[.28,.075,1];
    }else if(kind==='unhook'){
      // The latch rises first. The gate then swings on its own hinge.
      const gate=parts.filter(o=>o.isGroup&&o.children.length>=2).sort((a,b)=>b.position.x-a.position.x)[0];
      if(gate){
        const hook=slab(.19,.023,.031,gate.position.x-1.06,.8,gate.position.z+.051,0xb49055);
        const lift=t=>1.36*travel(Math.min(1,t*2.6));
        turn([hook],'z',lift);
        at([hook],'x',t=>.095*(Math.cos(lift(t))-1));
        at([hook],'y',t=>.095*Math.sin(lift(t)));
        fixed([gate],'rotation','y',t=>-1.33*travel((t-.17)/.89));
        a.detail=[g,gate.position.x-.71,.63,gate.position.z,.994];a.eye=[.052,.17,1];
      }
    }else if(kind==='rewindHalf'){
      // Hide the painted hands only within the inner track of the dial.
      const plate=document.createElement('canvas');plate.width=plate.height=256;
      const paint=plate.getContext('2d');
      paint.fillStyle='#efe9d8';paint.fillRect(0,0,256,256);
      paint.textAlign='center';paint.textBaseline='middle';paint.font='bold 23px Georgia';
      paint.fillStyle='#342a1d';
      for(const [n,label] of ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].entries()){
        const angle=n*Math.PI/6;
        paint.fillText(label,128+Math.sin(angle)*103,128-Math.cos(angle)*103);
      }
      const face=own(a,new THREE.Mesh(new THREE.CircleGeometry(.109,48),
        new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(plate)})));
      face.position.set(0,2.1,.086);
      const hand=(radius,w,hour)=>{
        const m=slab(w,radius,.002,0,2.1,hour?.088:.091,0x36251f);
        a.ticks.push(t=>{
          const mins=30-10*[0,.21,.42].reduce((u,delay)=>u+smooth((t-.04-delay)/.204),0);
          const phi=Math.PI*2*(hour?(8+mins/60)/12:mins/60);
          m.rotation.z=-phi;m.position.x=radius*.5*Math.sin(phi);
          m.position.y=2.1+radius*.5*Math.cos(phi);
        });
      };
      hand(.056,.008,true);hand(.093,.004,false);
      ring(0,2.1,.095,.006,.003,0x815a27);
      a.detail=[g,0,2.095,.071,.298];a.eye=[0,0,1];
    }else if(kind==='carryBeads'){
      // A Taisho soroban has one upper and five lower beads in each
      // column. Return the units, tens, hundreds and thousands, carry once.
      const beads=parts.filter(o=>o.geometry?.type==='CylinderGeometry'&&near(o.geometry.parameters.radiusTop,.0072));
      const rows=[...new Set(beads.map(m=>m.position.x))].sort((x,y)=>y-x);
      for(const [i,x] of rows.entries()){
        const col=beads.filter(o=>o.position.x===x).sort((a,b)=>a.position.z-b.position.z);
        for(const [j,m] of col.entries()){
          // Keep the fifth lower bead on its rod even when the original
          // scattered pose reaches past the outer rim.
          const end=j?.0023+(j-1)*.00666:i===4?-.0206:-.0264;
          const begin=j?-.007+(j-1)*.00666+(m.position.z>-.0002+(j-1)*.0085?.0093:0):m.position.z;
          fixed([m],'position','z',t=>begin+(end-begin)*smooth((t-.035*Math.min(i,6)-(!j&&i===4?.24:0))/.31));
          if(j){
            const scale=m.scale.z;
            fixed([m],'scale','z',()=>scale*.72);
          }
        }
      }
      a.detail=[g,.096,.01,0,.084];a.eye=[.024,1,.22];
    }else if(kind==='ford'){
      // Four stepping stones. Two ripples per contact, centred where the
      // stream cuts the stone, below the dry tread and never on the bank.
      for(const [i,[x,z]] of [[.05,-.55],[-.08,-.18],[.1,.2],[-.02,.56]].entries()){
        for(let j=0;j<2;j++){
          const wake=ring(x,.069,z,.16,.009,j?0x9fb6a8:0xdcdbc4);
          wake.rotation.x=-Math.PI/2;
          wake.material.transparent=true;wake.material.depthWrite=false;
          a.ticks.push(t=>{
            const u=clamp((t-.15*i-.075*j)/.43);
            wake.material.opacity=pulse(u)*.8;wake.scale.set(.35+1.41*u,.32+1.02*u,1);
          });
        }
      }
      a.detail=[g,0,.08,0,1.56];a.eye=[1,1.63,.031];
    }else if(kind==='dawnPane'){
      // The colour front runs up the frosted glass behind the seven bars.
      const night=stain(0,1.95,.064,.837,1.72,0x172339);
      const day=stain(0,1.95,.061,.837,1.72,0x92c7d2);
      night.renderOrder=1;day.renderOrder=2;
      a.ticks.push(t=>{
        const u=.001+.998*smooth(t/.76);
        night.material.opacity=.84;day.material.opacity=.88;
        day.scale.y=u;day.position.y=1.09+.86*u;
      });
      a.detail=[g,0,1.91,.029,1.79];a.eye=[.16,.02,-1];
    }else if(kind==='yardLamp'){
      // Lift the lamp by its ring and let its weight catch up.
      const flame=own(a,new THREE.Mesh(new THREE.SphereGeometry(.011,10,7),new THREE.MeshBasicMaterial({color:0xffc357})));
      flame.position.set(0,.119,0);flame.scale.y=2;
      const tilt=t=>.21*Math.sin(t*8.4)*pulse(t);
      for(const n of parts){
        const {x,y}=n.position;
        turn([n],'z',tilt);
        at([n],'x',t=>x*(Math.cos(tilt(t))-1)+(.34-y)*Math.sin(tilt(t)));
        at([n],'y',t=>.094*travel(t)+x*Math.sin(tilt(t))+(y-.34)*(Math.cos(tilt(t))-1));
      }
      a.detail=[g,0,.218,0,.46];a.eye=[-.65,.01,1];
    }else if(kind==='splice'){
      // Two backing sheets and the four strips, on the pine tabletop. A
      // continuous stroke crosses the join. Unrecovered spaces stay blank.
      for(const side of [-1,1]){
        const bed=slab(.286,.002,.28,.153*side,.762,0,0xd1ba8c);
        const ruled=paper(.279,.275,x=>{
          x.fillStyle='#ebdbb5';x.fillRect(0,0,384,224);
          x.fillStyle='#bfa77f';for(let j=1;j<4;j++)x.fillRect(j*96,8,1,208);
          x.fillStyle='#bea88c';for(let j=0;j<9;j++)x.fillRect(0,17+23*j,384,1);
        });ruled.position.set(bed.position.x,.7634,0);
      }
      for(let i=0;i<4;i++){
        const piece=paper(.065,.259,x=>{
          x.fillStyle=i%2?'#f6e6bf':'#f3deb0';x.fillRect(0,0,384,224);
          x.lineWidth=5.6;x.strokeStyle='#342418';
          for(let j=0;j<8;j++){
            x.beginPath();const y=12+24*j;
            for(let h=0;h<=355-(i*21+j*37)%138;h+=3)x.lineTo(h,y+3*Math.cos(h*.09+i)+Math.sin(h*.27)*3);
            x.stroke();
          }
          x.fillStyle='#804531';x.fillRect(0,203,384,2);
        });
        const dest=[-.257,-.049,.049,.187][i];
        a.ticks.push(t=>{
          const u=smooth((t-i*.099)/.51),v=1-u;
          piece.position.set(dest+v*(.04-i*.029),.765+.005*i*v+.023*pulse(u),v*(i%2?.125:-.1));
          piece.rotation.z=v*(i%2?.34:-.25);
        });
      }
      a.detail=[g,0,.766,0,.369];a.eye=[.005,1,.2];
    }else if(kind==='signalCloth'){
      for(const flap of parts.filter(n=>near(Math.abs(n.position.x),.46)&&near(n.position.y,1.52))){
        const sign=Math.sign(flap.position.x);
        at([flap],'x',t=>sign*(.084*travel(t)-.106));turn([flap],'y',t=>sign*.31*pulse(t));
      }
      // Keep the knot attached to the leading edge of the moving curtain.
      const edge=t=>-.25-(.084*travel(t)-.106);
      const loop=own(a,new THREE.Mesh(new THREE.SphereGeometry(.026,9,6),new THREE.MeshPhongMaterial({color:0xae2021})));
      loop.scale.set(1.36,.84,.76);loop.position.set(0,1.12,.167);
      const scarf=own(a,new THREE.Mesh(new THREE.PlaneGeometry(1,1,12,12),new THREE.MeshPhongMaterial({
        color:0xb92d29,side:THREE.DoubleSide,shininess:9})));
      scarf.position.set(0,1.116,.168);scarf.frustumCulled=false;
      const points=scarf.geometry.attributes.position;
      const wave=t=>{
        loop.position.x=scarf.position.x=edge(t);
        for(let y=0;y<=12;y++)for(let i=0;i<=12;i++){
          const u=i/6-1,v=y/12;
          const x=(.022+.058*v)*u+.058*v*Math.sin(9*t-2*v)*pulse(t);
          points.setXYZ(y*13+i,x,-v*(.228-.077*Math.abs(u+.17)),.011*Math.sin(9*u-2*v+t*5)+.015*v);
        }
        points.needsUpdate=true;scarf.geometry.computeVertexNormals();
      };
      wave(0);a.ticks.push(wave);
      a.detail=[g,-.22,1.09,.12,.61];
    }else if(kind==='ruling'){
      // Bring the cropped confession level with the surviving ruled leaf.
      const cut=paper(.095,.17,x=>{
        x.fillStyle='#c1cdd1';x.fillRect(0,0,384,224);
        x.fillStyle='#8294b1';for(let j=0;j<10;j++)x.fillRect(0,4+j*23,384,1.8);
        x.fillStyle='#2f3645';for(let j=0;j<9;j++)for(let i=0;i<14-(j%4);i++)x.fillRect(21+i*24,j*23+18,10+i%3*2,4);
      });
      a.ticks.push(t=>{cut.position.set(.16-.09*travel(t),.008,.072-.066*travel(t));cut.rotation.z=.32*(1-travel(t))});
      a.detail=[g,.032,.006,.005,.311];a.eye=[0,1,.18];
    }else if(kind==='magneto'||kind==='railway'){
      // The magneto crank turns before the two cups ring.
      const mine=kind==='magneto',x=mine?.145:.18,y=mine?1.66:1.45,z=mine?.07:.08;
      for(const m of parts.filter(m=>m.position.x>=x-.001&&m.position.y<y-.009)){
        const Y=m.position.y-y,Z=m.position.z-z;
        const arc=t=>Math.PI*2*smooth(t/.58);
        turn([m],'x',arc);
        at([m],'y',t=>Y*(Math.cos(arc(t))-1)-Z*Math.sin(arc(t)));
        at([m],'z',t=>Z*(Math.cos(arc(t))-1)+Y*Math.sin(arc(t)));
      }
      for(const m of parts.filter(m=>m.position.y>y+.001&&Math.abs(m.position.x)>.035&&Math.abs(m.position.x)<.09)){
        at([m],'x',t=>Math.sign(m.position.x)*.011*Math.sin(t*48)*pulse((t-.33)/.65));
      }
      a.detail=[g,0,1.59,.084,.461];a.eye=[.75,.22,1];
    }else if(kind==='attic'){
      const plank=parts.find(o=>near(o.position.y,.05)&&near(o.rotation.z,.12));
      at([plank],'x',t=>-.32*(1-travel(t)));at([plank],'y',t=>.089*pulse(t));
      turn([plank],'z',t=>-.12+.28*pulse(t));
      a.detail=[g,-.25,.05,0,.615];a.eye=[.29,1,.23];
    }else if(kind==='swivel'){
      const seat=parts.filter(n=>n.isGroup).at(-1);
      turn([seat],'y',t=>-1.21*(1-travel(t))+.073*pulse((t-.71)/.21));
      a.eye=[.39,.61,1];
    }else if(kind==='cutoff'){
      const tap=parts.find(o=>o.isGroup&&near(o.position.y,1.15));
      fixed([tap],'rotation','x',t=>-Math.PI*.5*smooth((t-.05)/.38));
      a.detail=[g,-.12,1.179,-.021,.236];a.eye=[.86,.23,1];
    }else if(kind==='hatch'){
      const cover=parts.find(n=>n.isGroup&&near(n.position.x,.2)&&near(n.position.y,.03));
      fixed([cover],'rotation','x',t=>-1.25*travel(t));
      a.detail=[g,.2,.13,-.03,.835];a.eye=[.46,.93,1];
    }else if(kind==='noon'){
      const hands=parts.filter(n=>near(n.position.z,.115)&&n.isGroup);
      turn([hands[1]],'z',t=>.53*(1-travel(t)));
      const bob=t=>.3*Math.sin(t*8.8);
      for(const n of parts.filter(n=>near(n.position.z,.08)&&near(n.position.y,1.66)||near(n.position.z,.082)&&near(n.position.y,1.55))){
        const arm=1.76-n.position.y;turn([n],'z',bob);
        at([n],'z',()=>.028);
        at([n],'x',t=>arm*Math.sin(bob(t)));at([n],'y',t=>arm*(1-Math.cos(bob(t))));
      }
      a.detail=[g,0,1.801,.11,.685];
    }else if(kind==='rose'){
      const rose=parts.find(n=>near(n.position.x,-.505)&&near(n.position.y,1.55));
      const mask=parts.find(n=>near(n.position.z,.155));
      if(mask){const v=mask.visible;mask.visible=false;a.restore.push(()=>mask.visible=v)}
      slab(.15,.15,.002,-.405,1.55,.126,0x1c160f);
      fixed([rose],'rotation','y',t=>-1.74*(travel(t)-smooth((t-.73)/.27)));
      a.eye=[.45,.15,1];a.detail=[g,-.401,1.58,.15,.354];
    }else if(kind==='spliceCord'){
      const wraps=parts.filter(n=>near(n.position.y,.012)&&n.geometry?.type==='TorusGeometry'&&near(n.geometry.parameters.radius,.016));
      for(const [i,m] of wraps.entries()){
        const u=t=>1-smooth((t-i*.12)/.54);
        at([m],'x',t=>(i-1)*.06*u(t));
        each([m],'scale','x',t=>1.55*u(t));each([m],'scale','y',t=>1.55*u(t));
      }
      if(wraps[1]){
        const {x,z}=wraps[1].position;
        const core=own(a,new THREE.Mesh(new THREE.CylinderGeometry(.005,.011,.079,9),new THREE.MeshPhongMaterial({color:0xbc955e})));
        core.rotation.z=-Math.PI/2;core.position.set(x+.003,.012,z);
        a.detail=[g,x,.012,z,.213];
      }
      a.eye=[.23,.7,1];
    }else if(kind==='reel'){
      const tape=parts.find(n=>n.geometry?.parameters?.width===.33)||parts.at(-2),end=parts.at(-1);
      const roll=t=>smooth((t-.035)/.62)-.08*pulse((t-.655)/.2);
      each([tape],'scale','x',t=>.1-.96*roll(t));
      at([tape],'x',t=>-.017-.1584*roll(t));at([end],'x',t=>-.3168*roll(t));
      turn([parts[3]],'y',t=>-6.283*roll(t));
      at([parts[4]],'x',t=>.025*Math.sin(-6.283*roll(t)));
      at([parts[4]],'z',t=>.025*(Math.cos(-6.283*roll(t))-1));
      a.eye=[.18,1,.57];
    }else if(kind==='screenEast'||kind==='alley'){
      const east=kind==='screenEast',panel=parts.find(o=>east?o.isGroup&&o.position.x>0&&o.position.y>.6:o.isGroup&&near(o.position.y,.025));
      at([panel],'x',t=>(east?-.63:-.5)*travel(t));
      a.detail=[g,east?.25:0,.92,.076,east?.96:.77];a.eye=[-.22,.06,1];
    }else if(kind==='loose'){
      const leaf=parts.filter(n=>n.position.x<-.15&&Math.abs(n.position.y-.4)<.04&&n.position.z>=.04);
      const tilt=t=>-.45*smooth(t/.38);
      turn(leaf,'x',tilt);at(leaf,'z',t=>.124*smooth(t/.42));at(leaf,'x',t=>.325*smooth((t-.34)/.48));
      if(leaf.length)slab(.206,.388,.006,-.26,.4,.028,0x231916);
      a.detail=[g,-.15,.4,.09,.54];a.eye=[-.36,.17,1];
    }else if(kind==='escapement'){
      const back=parts.find(m=>m.isGroup&&m.children.length===14);
      if(back){
        for(const [i,gear] of back.children.slice(1,4).entries()){
          const r=[.05,.03,.035][i],step=t=>Math.floor(t*8.95)+smooth((t*8.95%1)*2);
          for(let pin=0;pin<4;pin++){
            const dot=slab(.005,.005,.003,0,0,gear.position.z-.006,0x472611);
            a.ticks.push(t=>{const theta=pin*Math.PI*.5+(i?-1:1)*step(t)*.39*.05/r;
              dot.position.x=gear.position.x+Math.cos(theta)*r*.71;dot.position.y=gear.position.y+Math.sin(theta)*r*.71});
          }
          turn([gear],'y',t=>step(t)*.39*(i?-1:1));
        }
        for(const wing of back.children.slice(-2))turn([wing],'y',t=>-wing.position.x*3.35*(1-travel(t)));
      }
      a.eye=[-.13,.12,-1];a.detail=[g,0,1.119,-.15,.324];
    }else if(kind==='cashbox'){
      const lid=parts.find(n=>n.isGroup&&near(n.position.y,.1));
      fixed([lid],'rotation','x',t=>-1.7*smooth((t-.21)/.57)+.075*pulse((t-.78)/.17));
      slab(.231,.0008,.146,0,.1005,0,0x15170e);
      for(let i=0;i<4;i++){
        const doc=slab(.205,.0012,.098,0,.1016+i*.0013,0,i%2?0xf1deb2:0xbba87c);
        turn([doc],'y',t=>(i-1.5)*.076*travel(t));
        at([doc],'y',t=>.015*smooth((t-.41)/.42));
      }
      a.detail=[g,0,.119,0,.266];a.eye=[.38,.88,1];
    }else if(kind==='punch'){
      // Only after solving the timetable, clip the freight slip on the gate.
      const slip=paper(.203,.102,x=>{
        x.fillStyle='#ebcf88';x.fillRect(0,0,384,224);x.strokeStyle='#704020';x.lineWidth=3;x.strokeRect(12,12,360,200);
        x.fillStyle='#40271b';x.font='bold 104px Georgia,serif';x.fillText('444',78,144);
        for(let i=0;i<12;i++)x.fillRect(286,i*18,2,8);
        x.fillStyle='#934629';for(let i=0;i<7;i++)x.fillRect(302+i*8,66,i%2?3:5,75);
      });
      slip.position.set(.48,.995,-.032);const die=parts.find(n=>near(n.position.y,1)&&near(n.position.x,.45));
      const clip=t=>smooth(t/.4)-smooth((t-.5)/.29);
      at([die],'z',t=>-.129*clip(t));at([die],'x',t=>.121*clip(t));
      at([die],'y',t=>.035*pulse(t/.42)+.035*pulse((t-.5)/.29));
      const chip=slab(.023,.0005,.019,.574,.993,-.03,0x513119);
      a.ticks.push(t=>chip.position.y=t<.42?.993:.9965);
      a.detail=[g,.489,.996,.014,.178];a.eye=[.02,1,.2];
    }else if(kind==='parcels'){
      const stack=parts.filter(o=>o.isGroup&&near(o.position.x,-.25)&&o.position.y<.18);
      for(const [i,n] of stack.entries()){
        const u=t=>smooth((t-(1-i)*.24)/.46);
        at([n],'x',t=>i?.265*u(t):-.05*u(t));at([n],'z',t=>.126*u(t));
        at([n],'y',t=>i?.055*pulse(u(t))-.095*u(t):.012*pulse(u(t)));
        turn([n],'y',t=>(i?-.17:.18)*u(t));
      }
      a.detail=[g,-.095,.171,.146,.534];a.eye=[-.32,.63,1];
    }else if(kind==='rim'){
      // Turn only the chipped vessel on the saucer. Keep the chips, handle
      // and contents rigid in its local coordinates.
      const angle=t=>-2.36*(1-travel(t));
      const upright=new THREE.Vector3(0,1,0),rotation=new THREE.Quaternion();
      for(const n of parts.slice(e.opts?.saucer===false?0:2)){
        const {x,z}=n.position;
        const rest=n.rotation.clone(),base=n.quaternion.clone();
        a.restore.push(()=>n.rotation.copy(rest));
        a.ticks.push(t=>n.quaternion.copy(base).premultiply(rotation.setFromAxisAngle(upright,angle(t))));
        at([n],'x',t=>x*(Math.cos(angle(t))-1)+z*Math.sin(angle(t)));
        at([n],'z',t=>z*(Math.cos(angle(t))-1)-x*Math.sin(angle(t)));
        at([n],'y',t=>.014*pulse(t/.72));
      }
      a.eye=[-.45,1,.65];a.detail=[g,0,.042,0,.102];
    }else if(kind==='iron'){
      const leaf=parts.filter(n=>n.position.z>.17&&n.position.y<2.219||n.position.z>.22);
      at(leaf,'x',t=>1.08*(travel(t)-(e.opts?.open?1:0)));
      a.detail=[g,0,1.27,.2,1.91];a.eye=[.21,.1,1];
    }else if(kind==='cold'){
      const drawer=parts.filter(n=>n.position.x< -1.32&&n.position.y<.9&&n.position.z>.073);
      const latch=drawer.find(m=>m.isGroup&&near(m.position.y,.55));
      const pull=t=>.78*smooth((t-.23)/.59);
      if(drawer.length&&!e.opts?.open){
        const bed=slab(.54,.03,.1,-1.55,.383,.059,0xb4b6b2);
        slab(.579,.579,.007,-1.55,.61,.066,0x21252c);
        a.ticks.push(t=>{bed.scale.z=.04+10*pull(t);bed.position.z=.059+pull(t)*.5});
        at(drawer,'z',pull);turn([latch],'z',t=>-.78*smooth(t/.21)+.09*Math.sin(19*t)*pulse(t));
        at([latch],'y',t=>-.049*smooth(t/.195));
      }
      a.detail=[g,-1.51,.622,.476,1.062];a.eye=[.9,.69,1];
    }else if(kind==='pulseWatch'){
      // One beat, then a pause, then a second beat. Leave the dial's time intact.
      const dial=parts.find(n=>n.geometry?.type==='CircleGeometry')||parts[1];
      if(dial){
        const {x,y,z}=dial.position;
        const hand=slab(.00055,.0004,.022,x,y+.00026,z,0x941309);
        a.ticks.push(t=>{
          const theta=.76+.106*smooth((t-.07)/.075)+.106*smooth((t-.58)/.075);
          hand.rotation.y=-theta;hand.position.x=x+.009*Math.sin(theta);hand.position.z=z-.009*Math.cos(theta);
        });
        a.detail=[g,x,y,z,.065];a.eye=[.05,1,.19];
      }
    }else if(kind==='bolt'&&e.p.model==='oak-door'){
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
      if(a.kind==='cutoff'){
        const dark=smooth((t-.34)/.13);
        sun.intensity=.67-.46*dark;
        stage.children[0].intensity=.47-.25*dark;
      }
      r.render(stage,cam);
      surface.drawImage(cv,0,.2285*cv.height,cv.width,.543*cv.height,0,0,512,278);
      surface.fillStyle=shade;surface.fillRect(0,0,512,278);
    };
    draw(0);
    Object.assign(photo.style,{pointerEvents:'none',position:'fixed',zIndex:10000,boxSizing:'border-box',
      border:'1px solid #ba9762',borderRadius:'5px',boxShadow:'0 5px 14px #1e0f0999'});
    document.body.appendChild(photo);
    a.restore.push(()=>{photo.remove();stage.clear?.()});
    // Submitting expands the seal below the puzzle. Anchor to the visible
    // part of the workspace rather than hiding the new note or the controls.
    const result=body.querySelector('.lock-msg');
    const input=body.querySelector('.wb-tray,.dial-entry');
    const reading=body.querySelector('.wb-file,.dial-paper');
    const replaceField=['countRails','packets','runLine','pencilPass','mirrorLight'].includes(a.kind);
    const keepQuestion=replaceField||a.item||a.wreath||a.handoff||['northwest','readDots','datelines','retie','bendBar','matchPod','stripeGap','outfitSale','collate'].includes(a.kind);
    const question=keepQuestion&&(reading||body.querySelector(':scope > p'));
    // Exchange the inert input area for the close-up as a whole, so a row
    // of letters cannot be cut in half. The verdict and footer stay in place.
    const field=replaceField&&body.querySelector(a.kind==='runLine'?
      '.fw-work.fw-win .i186':'.fw-work.fw-win .fw-field');
    const original=field&&field.style.opacity;
    const reveal=()=>{if(field)field.style.opacity=original};
    if(field)a.restore.push(reveal);
    const place=()=>{
      const panel=body.getBoundingClientRect();
      const bounds=field&&field.getBoundingClientRect();
      const seal=result?.getBoundingClientRect();
      const tray=input?.getBoundingClientRect(),page=reading?.getBoundingClientRect();
      // Keep the evidence on the left readable through the entire animation.
      const dual=page?.width>0&&tray?.width>=150&&page.right<=tray.left+1;
      const left=Math.max(panel.left,dual?tray.left:panel.left,bounds?bounds.left:panel.left);
      const right=Math.min(panel.right,dual?tray.right:panel.right,bounds?bounds.right:panel.right);
      // In a stacked layout the printed question sits above the disabled
      // answer cells. Keep it clear even after the verdict expands.
      const skip=!dual&&question?question.getBoundingClientRect().bottom:0;
      const top=Math.max(0,panel.top,skip,bounds?bounds.top:0);
      const bottom=Math.min(panel.bottom,innerHeight,bounds?bounds.bottom:Infinity);
      const clear=seal?.height&&seal.top<bottom&&seal.bottom>top&&seal.left<right&&seal.right>left;
      const above=clear?seal.top-top:bottom-top,below=clear?bottom-seal.bottom:0;
      const room=Math.max(above,below),start=below>above?seal.bottom:top;
      const w=Math.min(326,right-left-12,(room-(clear?22:8))*1.84);
      if(w<(a.kind==='packets'?186:112)){photo.hidden=true;reveal();return false}
      photo.hidden=false;
      if(field)field.style.opacity='0';
      Object.assign(photo.style,{width:w+'px',height:w/1.84+'px',
        left:(left+(right-left-w)*.5)+'px',top:(start+(room-w/1.84)*.5)+'px'});
      return true;
    };
    if(!place()){photo.remove();return false}
    const start=performance.now();let prev=start,layout=0;
    a.capture=t=>{
      const now=performance.now();
      if(!body.isConnected||body.closest('[hidden]')||(result&&!body.contains(result))||now-start>duration||document.hidden){photo.remove();reveal();a.capture=null;return}
      if(now-prev<32)return;
      if(field||layout++<3||photo.hidden)place();
      prev=now;draw(t);photo.style.opacity=String(1-smooth((t-.91)/.09));
    };
    if(typeof ResizeObserver==='function'){
      const follow=new ResizeObserver(()=>{if(photo.isConnected)place()});
      follow.observe(body);if(result)follow.observe(result);
      a.restore.push(()=>follow.disconnect());
    }
    const timeout=setTimeout(()=>{photo.remove();reveal();a.capture=null},duration);
    a.restore.push(()=>clearTimeout(timeout));
    return true;
  }
  const make=(e,kind)=>({e,anchor:e.group,g:e.group,kind,owned:new Set(),restore:[],ticks:[],at:performance.now(),duration:550});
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
  // The three reconstruction desks finish on their own drawing, without
  // calling Mechanism.show. Trace the solved geometry in that space only.
  // A route keeps its original bends, and a contact settles on its own pin.
  // No labels, action buttons or artwork are replaced.
  function traceDesk(a,svg){
    if(!svg?.isConnected||!svg.parentElement.inert||svg.closest('[hidden]')||
        (svg.animate&&!svg.getAnimations))return;
    const box=svg.getBoundingClientRect();
    if(box.width<60||box.height<34||box.top>=innerHeight||box.bottom<=0)return;
    const hasInk=(el,ink)=>ink===el.getAttribute('stroke')||ink===el.getAttribute('fill');
    const shapes=Array.from(svg.querySelectorAll('path[stroke],line[stroke],polyline[stroke],circle,rect[stroke],ellipse[stroke]'))
      .filter(el=>!el.closest('defs,clipPath,mask,[display="none"],[opacity="0"]')&&
        !el.hasAttribute('stroke-dasharray')&&!el.hasAttribute('filter')&&el.getAttribute('stroke')!=='transparent');
    // Copper is the active reading, teal may also describe a static axis.
    // Do not animate unrelated neighbouring values when a reading exists.
    const active=shapes.filter(el=>hasInk(el,'#984525'));
    const marks=active.length?active:shapes.filter(el=>hasInk(el,'#174d50')||hasInk(el,'#3d7470')||hasInk(el,'#d39743'));
    const runs=marks.filter(el=>el.matches('path,line,polyline')&&el.getAttribute('fill')==='none');
    const pins=marks.filter(el=>el.matches('circle,rect,ellipse'));
    // Never extrapolate a missing stroke or infer a clue from the answer.
    const nodes=runs.slice(-5).concat(pins.slice(-4));
    if(!nodes.length)return;
    const glints=[];
    for(const [i,el] of nodes.entries()){
      const path=runs.includes(el);
      const edge=el.cloneNode(false);
      for(const k of [...edge.attributes].map(x=>x.name)){
        if(!/^(?:x|y|x1|x2|y1|y2|cx|cy|r|rx|ry|width|height|d|points|transform|clip-path)$/.test(k))edge.removeAttribute(k);
      }
      edge.setAttribute('pointer-events','none');
      edge.setAttribute('aria-hidden','true');
      edge.setAttribute('fill','none');
      edge.setAttribute('stroke',path?'#f7c577':'#e5ad56');
      edge.setAttribute('stroke-linecap','round');
      edge.setAttribute('stroke-linejoin','round');
      edge.setAttribute('stroke-width',String(path?Math.max(1.4,Math.min(3,+el.getAttribute('stroke-width')||2)):2.4));
      edge.setAttribute('opacity','0');
      if(path){edge.setAttribute('pathLength','1');edge.setAttribute('stroke-dasharray','.36 1.02')}
      el.after(edge);
      a.restore.push(()=>edge.remove());
      glints.push({edge,path,delay:i*.36/Math.max(1,nodes.length-1)});
    }
    // Replace just the old success fade. Never interrupt another animation.
    for(const fx of svg.getAnimations?.()||[]){
      const frames=fx.effect?.getKeyframes?.();
      if(frames?.length===2&&+frames[0].opacity<.7&&+frames[1].opacity===1&&
        [360,365,380].includes(fx.effect.getTiming().duration))fx.cancel();
    }
    a.board=svg;
    a.ticks.push(t=>{
      for(const {edge,path,delay} of glints){
        const u=clamp((t-delay)/.61);
        edge.setAttribute('opacity',String(.94*pulse(u)));
        if(path)edge.setAttribute('stroke-dashoffset',String(.36-1.36*smooth(u)));
      }
    });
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
      if(take.item)last.item=take.item;
      if(take.wreath)last.detail=take.wreath.id;
      // A successful sheet already has a replay. Do not also launch the
      // delayed Living burst. Keep the audio source and the actual close-up
      // eligibility (last.staged) independent of that scheduling signal.
      const modal=document.querySelector?.('#modal.lockbox:not([hidden])');
      const desk=modal?.querySelector?.('.wp-board');
      const board=desk?.inert&&desk.querySelector(':scope > svg');
      const yellow=modal?.querySelector?.('.yr-board.yr-replay');
      if(reduced()||yellow){response.staged=true;return response}
      if(board)response.staged=true;
      if(kind==='voice'&&!board)return response;
      current=make(e,kind);current.key=key;current.staged=staged;
      if(board){
        traceDesk(current,board);
        if(current.board)last.traced=true;
      }
      // There is no cutaway request from a sheet. It must not build a
      // private inventory model or lose its trace if that model is absent.
      if(kind==='voice'||(board&&take.held)){
        if(!current.board)stop();
        return response;
      }
      if(kind==='matEnvelope'||kind==='handPlan'){
        current.handoff=true;
        return response;
      }
      if(!viewProof(current,take,c)){stop();last.staged=response.staged=false;return response}
      if(kind==='projection'||kind==='testimony')curtain(current);
      else {
        const initial=current.ticks.length;
        mechanics(current);
        // These mechanisms signal the consequence with their own moving parts.
        // Don't duplicate all the scene materials in order to add a glint.
        if(current.ticks.length===initial||/^(bolt|exhibit|treasure|stain|supper|call|tide|furnace|radius|prism|codicil|bell|needle|slats|hoist|lens|coin|filament|rewrite|cabinet|summons|case|drawer)$/.test(kind))rake(current);
      }
      for(const fn of current.ticks)fn(0);
      return response;
    }catch(err){stop();console.warn('Room reaction',err);return null}
  }
  function show(body,c,p,duration){
    const a=current;
    if(!live(c)||!p?.lock||!a?.staged||a.key!==id(c,p)||a.shown||!stillHere(a)||reduced())return false;
    a.shown=true;a.duration=duration;
    try{
      if(a.handoff&&!handoff(a,c,p)){stop();return false}
      const ok=closeup(a,body,duration);a.at=performance.now();
      if(ok&&last)last.presented=true;
      return ok;
    }catch(err){console.warn('Room detail lens',err);return false}
  }
  function frame(c,d){
    if(trial&&(!trial.region.isConnected||trial.e.group!==trial.g||!visible(trial.e)))unproject(trial.region);
    const a=current;if(!a)return;
    const t=clamp((performance.now()-a.at)/a.duration);
    if(!live(c)||d!==scene||!stillHere(a)||t>=1||reduced()||
      (a.board&&(!a.board.isConnected||!a.board.parentElement?.inert||a.board.closest('[hidden]')))){stop();return}
    for(const fn of a.ticks)fn(t);
    a.capture?.(t);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  // A successful cutaway already did the job of the short still replay.
  // Preserve the opening route and the lighthouse's observation timeline.
  const presented=(c,L)=>c===owner&&last?.presented&&last.key===id(c,{lock:L})&&
    last.kind!=='track'&&last.kind!=='sweep';
  return {start,clear,hit,frame,show,project,unproject,presented,
    has:(c,l)=>c===owner&&!!done?.has(l.id),
    get state(){return {last:last&&{...last},running:!!current,experiment:!!trial}}};
})();
