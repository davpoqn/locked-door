// The 1938 masquerade and the treatment yard. Stage coordinates are metres
// above the parquet of band-dan. Yard coordinates use the room origin.
// One indexed, coloured mesh per moving section. No rig, texture or per-frame geometry.
window.G.CastMotion=(()=>{
  const T=THREE, V=T.Vector3, PI=Math.PI;
  const ink=0x19141c, wool=0x282332, satin=0x47404c, ivory=0xffefd1, brass=0xc49442, gold=0xffdb87;
  const yAxis=new V(0,1,0);
  function sculpt(limit=Infinity){
    const xyz=[], rgb=[], indices=[];
    // Each row is a horizontal ellipse. Connect neighbouring rings and close the ends.
    function shape(col,rows,n=10,q){
      n=Math.min(limit,n);
      const base=xyz.length/3,C=new T.Color(col),v=new V();
      for(let j=0;j<rows.length;j++){
        const [x,y,z,w,d]=rows[j];
        for(let i=0;i<n;i++){
          const u=2*PI*i/n;
          v.set(w*Math.sin(u),0,d*Math.cos(u));
          if(q)v.applyQuaternion(q);
          xyz.push(x+v.x,y+v.y,z+v.z); rgb.push(C.r,C.g,C.b);
          const a=base+j*n+i,b=base+j*n+(i+1)%n;
          if(j)indices.push(a-n,b-n,a,b-n,b,a);
          if(i>0&&i<n-1) {
            if(!j)indices.push(base,b,a);
            if(j===rows.length-1)indices.push(base+j*n,a,b);
          }
        }
      }
    }
    function oval(c,x,y,z,w,h,d,n=8){
      shape(c,[-.96,-.58,0,.58,.96].map(t=>[x,y+h*t,z,w*Math.sqrt(1-t*t),d*Math.sqrt(1-t*t)]),n);
    }
    function rod(c,a,b,w,r=w,n=7){
      const q=new T.Quaternion().setFromUnitVectors(yAxis,new V().fromArray(b).sub(new V().fromArray(a)).normalize());
      shape(c,[[...a,w,w],[...b,r,r]],n,q);
    }
    function finish(mat){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      g.setIndex(indices);g.computeVertexNormals();
      const m=new T.Mesh(g,mat);mat.userData.fieldwork=true;
      m.userData.noPick=true;
      return m;
    }
    return {shape,rod,oval,finish};
  }
  function fabric(){
    return new T.MeshLambertMaterial({vertexColors:true,emissive:0x070407});
  }
  // The pivot of the jacket is the waist, shoulders at .43 and eyes at .65.
  function player(g,kind,coat,skin,style){
    const {shape,rod,oval}=g;
    const lady=kind==='fan'||kind==='plum', guest=lady||kind==='white'||kind==='dinner';
    const hair=style%2?0x35202a:0x1b1620, lip=lady?0x8a3845:0x804737;
    const arm=kind==='fan'?ivory:coat;
    shape(coat,[[0,-.065,0,.145,.112],[0,.10,0,lady?.115:.145,.1],[0,.33,0,.177,.121],[0,.421,0,lady?.172:.205,.084],[0,.469,0,.071,.066]],14);
    rod(skin,[0,.425,0],[0,.59,0],.057);
    shape(skin,[[0,.5,.061,.034,.044],[0,.533,.027,.079,.09],[0,.604,.006,.112,.122],[0,.695,0,.12,.124],[0,.773,0,.088,.09]],14);
    oval(hair,0,.703,-.026,.136,.129,.139,12);
    if(lady){
      oval(hair,0,.633,-.124,.129,.109,.093);
      for(let i=0;i<3;i++)oval(hair,-.085+.05*i,.727+.019*i,.084,.046,.05,.046);
      for(let i=0;i<7;i++){
        const a=i*PI/6;
        oval(ivory,.091*Math.cos(a),.44-.052*Math.sin(a),.092+.02*Math.sin(a),.011,.011,.011,6);
      }
      for(let i=0;i<3;i++)rod(i===1?brass:coat,[.112,.717,0],[.124+i*.061,.96-.047*i,-.067],.028,.002);
      oval(gold,.116,.745,.022,.032,.031,.029);
      // Satin folds and the clasp of the necklace read from the entrance
      // even when the guest is turned towards the orchestra.
      for(const sign of [-1,1]){
        rod(ink,[sign*.142,.411,-.047],[0,.26,-.121],.008,.004,5);
        rod(brass,[sign*.061,.457,-.048],[0,.397,-.094],.004,.005,5);
      }
      oval(ivory,0,.392,-.095,.011,.021,.01,5);
    }else{
      oval(hair,0,.655,-.074,.12,.102,.076,10);
      oval(hair,-.06,.733,.079,.058,.044,.051,10);
      oval(hair,.042,.744,.054,.091,.04,.073);
      shape(ivory,[[0,.24,.118,.01,.008],[0,.43,.077,.074,.047],[0,.478,0,.074,.074]],10);
      for(let i=0;i<3;i++)oval(brass,0,.038+i*.072,.109,.009,.01,.009,6);
      oval(brass,.126,.351,.09,.018,.018,.014,6);
      if(guest){
        rod(ivory,[.081,.362,.106],[.13,.367,.085],.006,.013,5);
        for(const s of [-1,1])rod(satin,[s*.059,.447,-.065],[s*.166,.41,-.044],.011,.006,5);
      }
    }
    // Angular black domino masks and narrow gilded edges distinguish guests from witnesses.
    for(const s of [-1,1]){
      const p=(x,y,z)=>[s*x,y,z];
      oval(skin,...p(.115,.603,.003),.019,.039,.021);
      oval(hair,...p(.11,.677,.014),.019,.055,.054);
      if(lady)oval(gold,...p(.123,.562,.014),.01,.026,.011);
      if(guest){
        oval(ink,...p(.052,.646,.116),.066,.045,.019);
        rod(gold,p(.006,.664,.135),p(.129,.694,.075),.006);
        rod(ink,p(.032,.644,.129),p(.143,.695,.058),.032,.002);
      }else rod(hair,p(.025,.673,.126),p(.083,.676,.102),.006);
      const eye=guest?.136:.123;
      oval(ivory,...p(.047,.638,eye),.022,.009,.005,6);
      oval(ink,...p(.049,.638,eye+.004),.009,.01,.004,6);
      if(!lady){
        rod(satin,p(.098,.437,.084),p(.011,.21,.117),.023,.007);
        rod(ink,p(.006,.435,.13),p(.054,.435,.124),.011,.026);
      }
    }
    rod(skin,[0,.622,.12],[0,.584,.144],.01,.015);
    oval(lip,0,.552,.12,.024,.005,.007);
    if(style===1||style===3)oval(hair,0,.563,.121,.042,.008,.011);
    const hands={
      horn:[[-.053,.508,.303],[.038,.511,.253]],
      reed:[[-.045,.32,.224],[.04,.431,.177]],
      drum:[[-.14,.211,.24],[.184,.267,.238]],
      bass:[[-.20,.624,.239],[-.226,-.054,.325]],
      fan:[[-.058,.245,.176],[.17,.06,.107]],
      dinner:[[-.125,.192,.19],[.218,-.092,.047]],
      plum:[[-.074,.094,.168],[.081,.076,.17]],
      white:[[-.153,.03,-.127],[.132,.208,.216]]
    }[kind];
    for(let j=0;j<2;j++){
      const sign=j?1:-1,a=[sign*.17,.397,0],b=[sign*.215,kind==='horn'?.222:.131,kind==='horn'?.13:.012],h=hands[j];
      if(kind==='bass'&&!j)b.splice(0,3,-.304,.353,.109);
      const wrist=h.map((x,i)=>x*.82+b[i]*.18);
      oval(arm,...a,.074,.069,.078);rod(arm,a,b,.069,.052);oval(arm,...b,.051,.053,.052,6);
      rod(arm,b,wrist,.052,.041);rod(ivory,wrist,h,.041,.029);
      oval(lady?ivory:skin,...h,.04,.043,.05);
    }
    if(kind==='horn'){
      rod(brass,[0,.55,.122],[0,.55,.48],.011,.021);
      rod(brass,[0,.55,.462],[0,.55,.57],.018,.083,12);
      rod(gold,[0,.55,.569],[0,.55,.577],.084,.084,12);
      rod(0x542e18,[0,.55,.577],[0,.55,.578],.069,.069,12);
      rod(brass,[0,.5,.18],[0,.5,.398],.009);
      for(let j=0;j<3;j++)rod(gold,[0,.48,.24+.034*j],[0,.58,.24+.034*j],.01);
    }else if(kind==='reed'){
      rod(ink,[0,.553,.117],[0,.095,.324],.012,.027);
      rod(ink,[0,.11,.321],[0,.046,.347],.024,.056);
      for(let j=0;j<8;j++)oval(gold,0,.464-j*.044,.178+.021*j,.011,.008,.01,5);
    }else if(kind==='fan'){
      for(let j=-6;j<=6;j++){
        const a=j*.162;
        const edge=[-.066+.21*Math.sin(a),.246+.21*Math.cos(a),.211];
        rod(j%2?0x366c63:0x274340,hands[0],edge,.004,.02,5);
        if(j%3===0)oval(gold,...edge,.009,.012,.009,5);
      }
    }else if(kind==='dinner'||kind==='white'){
      const [x,y,z]=hands[kind==='white'?1:0];
      rod(brass,[x,y-.052,z],[x,y+.054,z],.006);
      rod(gold,[x,y+.054,z],[x,y+.127,z],.015,.047,10);
    }
  }

  function legs(g,coat,skirt,seated){
    const {shape,rod,oval}=g;
    if(skirt){
      shape(coat,[[0,.035,0,.278,.226],[0,.134,0,.268,.218],[0,.724,0,.165,.165],[0,.876,0,.121,.093]],18);
      shape(brass,[[0,.786,0,.156,.14],[0,.813,0,.155,.139]],14);
      for(let i=-4;i<=4;i++){
        const a=i*.31;
        rod(0x382133,[.275*Math.sin(a),.038,.225*Math.cos(a)],[.146*Math.sin(a),.72,.162*Math.cos(a)],.008,.001,5);
      }
    }else for(const k of [-1,1]){
      const knee=[k*.099,.466,seated?.306:.021],foot=[k*.102,.091,seated?.346:.002];
      rod(wool,[k*.09,seated?.539:.845,0],knee,.094,.074);
      rod(wool,knee,foot,.079,.065);
      oval(ink,foot[0],.064,foot[2]+.05,.077,.063,.148);
    }
    oval(0x382724,0,.009,seated?.149:0,.23,.007,seated?.342:.162,12);
  }
  function guest(o){
    const h=new T.Group(),mat=fabric(),k=o.masque,style=['fan','white','plum','dinner'].indexOf(k);
    const coat=o.velvet||[0x265049,0xe3d5ba,0x723450,0x2b2b3c][style];
    const base=sculpt(),top=sculpt();
    legs(base,coat,style%2===0,false);
    player(top,k,coat,style===3?0xc38b65:0xf2c093,style);
    const upper=top.finish(mat),lower=base.finish(mat);
    upper.position.y=.842;
    h.add(lower,upper);h.scale.setScalar(o.height/(style%2===0?1.78:1.67));
    // Keep the middle of the sofa clear between the two western guests.
    if(k==='plum'){
      lower.position.set(.12,0,-.19);
      upper.position.set(.12,.842,-.19);
    }
    const direction=style%2?1:-1;
    h.userData.sway=(t,bar)=>{
      const beat=t*1.12+style*2+(o.velvet?1.43:0);
      const accent=Number.isFinite(bar)?bar+.24*style:beat;
      const whisper=(.5+.5*cos(.61*t+style*2.3))**5;
      // A pair trades glances, then follows the waltz with shoulders only.
      upper.rotation.set(.014+.056*whisper+.014*sin(accent),
        direction*(.067-.19*whisper)+.047*sin(beat*.51),.026*cos(accent)*direction);
    };
    return h;
  }
  const {sin,cos}=Math;
  function stage(d,root,own,run){
    const band=d.entries.find(e=>e.id==='band');if(!band)return;
    const section=new T.Group(),cloth=own(fabric());
    section.position.copy(band.group.position);section.position.y+=.45;
    section.rotation.copy(band.group.rotation);root.add(section);
    const make=(g,x,y,z,rot=0)=>{
      const mesh=g.finish(cloth);own(mesh.geometry);
      mesh.position.set(x,y,z);mesh.rotation.y=rot;section.add(mesh);return mesh;
    };
    // Read the sound player's clock once for the whole ensemble. It already
    // accounts for the recorded pickup, seeks and crossfades.
    let phase=0,playing=false;
    run?.push(()=>{
      const beat=G.Sound?.bandBeat?.();
      playing=Number.isFinite(beat);
      phase=playing?beat*2*PI:0;
    });
    // Four seated wind players, a drummer behind the snare, and a standing bassist.
    for(const [i,[x,z,k,a]] of [
      [-1.28,.14,'horn',-.47],[-.58,.28,'reed',.205],[.012,.14,'reed',-.32],[.94,.28,'horn',.44],
      [.64,-1.005,'drum',.055],[1.799,-.855,'bass',-.11]
    ].entries()){
      const low=sculpt(),body=sculpt();
      legs(low,wool,false,i!==5);
      if(i===4){
        low.oval(ink,0,.446,0,.17,.037,.17);
        low.rod(satin,[0,.014,0],[0,.446,0],.045);
      }
      player(body,k,i%2?0x313345:0x282732,[0xdda984,0xb17755,0xeaaf80][i%3],i);
      make(low,x,0,z,a);
      const upper=make(body,x,i===5?.848:.569,z,a);
      let snare,cymbal;
      if(k==='drum'){
        // The hand is the pivot. At full stroke the tips reach the snare
        // and the cymbal on the existing stage, whose y values are .62/.96.
        const stick=(at,tip,name)=>{
          const g=sculpt();g.rod(ivory,[0,0,0],tip,.008,.0045);
          const m=g.finish(cloth);own(m.geometry);
          upper.add(m);m.position.fromArray(at);m.name=name;return m;
        };
        snare=stick([.184,.267,.238],[.092,-.183,.298],'Snare stick');
        cymbal=stick([-.14,.211,.24],[-.343,.204,.034],'Cymbal stick');
        snare.rotation.x=-.22;cymbal.rotation.z=-.18;
      }
      run?.push(t=>{
        const bar=playing?phase/3:t*.74;
        const sway=bar+i*.19;
        upper.rotation.x=.028+(playing?.014:.005)*cos(sway)+(playing&&i===4?.012*cos(phase):0);
        upper.rotation.z=(playing?.029:.008)*sin(sway);
        upper.rotation.y=a+.029*sin(sway*.5);
        if(snare){
          snare.rotation.x=playing?-.36*(1-Math.pow(.5+.5*cos(phase),5)):-.22;
          cymbal.rotation.z=playing?-.27*(1-Math.pow(.5+.5*cos(bar),14)):-.18;
        }
      });
    }
    if(run)for(const e of d.entries)if(e.group?.userData.sway){
      const sway=e.group.userData.sway;
      run.push(t=>sway(t,playing?phase/3:null));
    }
  }
  // The treatment yard is the narrator's remembered scene only. Motions
  // have no hit targets, shadows on the sand, sounds or persistent state.
  const courtyards=new WeakMap();
  function makeYard(c){
    const d=G.Space?.debug;
    if(!d?.roomG||d.room!==c.stage)return;
    const furrows=d.entries.find(e=>e.id==='une');
    if(!furrows)return;
    const root=new T.Group(),cloth=fabric(),parts=[];
    root.name='Treatment yard recollection';
    const figure=(x,z,angle,h,role,colour,seed)=>{
      const lower=sculpt(7),body=sculpt(9),{shape,oval,rod}=body;
      const person=new T.Group();
      const ground=(z>13.9||x>15.7||x<.6) ? .062 : (x<2 ? .034 : .007);
      person.name='Yard '+role;person.position.set(x,ground,z);
      person.scale.setScalar(h/1.65);person.rotation.y=angle;root.add(person);
      const skin=[0xca9777,0xd6ac86,0xb98266,0xcc9e82][seed%4];
      const hair=role==='tiller'||role==='watch'?0x86827c:seed%2?0x352d28:0x2b2628;
      const sash=role==='raker'?0xe9e2cf:seed%2?0x53453f:0x394450;
      const seam=seed%2?0xccc0aa:0xb6ad99;
      const wide=role==='dance'||role==='watch'||role==='crown';
      const clothEnd=wide?.144:.316;
      for(const sign of [-1,1]){
        const foot=sign*(wide?.086:.115);
        lower.rod(0xa49c8a,[foot,.061,.006],[sign*.099,.39,0],.052,.079,5);
        lower.oval(0x4a3c30,foot,.035,.041,.061,.033,.116,6);
        if(!wide)lower.rod(colour,[foot,.206,0],[sign*.09,.577,0],.082,.108,6);
      }
      lower.shape(colour,[[0,clothEnd,0,.209,.142],[0,.63,0,.169,.125],[0,.91,0,.146,.118]],12);
      lower.shape(sash,[[0,.80,0,.161,.128],[0,.89,0,.161,.127]],12);
      lower.rod(sash,[-.118,clothEnd,.126],[.068,.835,.119],.009,.009,4);
      shape(colour,[[0,-.039,0,.154,.117],[0,.22,0,.174,.126],[0,.408,0,.191,.102],[0,.456,0,.085,.073]],12);
      rod(skin,[0,.398,0],[0,.564,.006],.06);
      rod(seam,[.062,.436,.083],[-.094,.151,.113],.019,.011,5);
      rod(seam,[-.062,.436,.083],[.002,.326,.118],.019,.012,5);
      shape(skin,[[0,.488,.056,.044,.045],[0,.54,.025,.09,.096],[0,.624,.01,.114,.122],[0,.724,0,.102,.107],[0,.762,0,.058,.063]],12);
      oval(hair,0,.686,-.025,.121,.121,.128,12);
      oval(hair,-.034,.719,.07,.08,.047,.064);
      if(role==='tiller'){
        shape(0xd6c7a7,[[0,.665,-.008,.125,.134],[0,.701,-.01,.127,.132]],10);
        rod(0xd6c7a7,[.02,.686,-.115],[.082,.56,-.173],.032,.014,5);
      }
      if(role==='raker'){
        oval(hair,.014,.634,-.124,.093,.084,.089);
        for(const s of [-1,1])for(let i=0;i<3;i++)
          oval(0xa3654d,s*(.04+.014*i),.595+.004*(i%2),.131-i*.007,.004,.003,.004,4);
      }
      if(wide)oval(hair,0,.707,-.127,.09,.077,.082);
      for(const sign of [-1,1]){
        oval(skin,.108*sign,.599,.001,.022,.032,.026,6);
        oval(hair,.101*sign,.674,.027,.019,.056,.05,6);
        rod(ink,[.028*sign,.615,.128],[.061*sign,.619,.116],.005,.006,4);
        rod(hair,[.025*sign,.648,.128],[.067*sign,.652,.112],.004,.007,4);
      }
      rod(skin,[0,.587,.119],[0,.57,.141],.015,.008);
      oval(0x733f39,0,.536,.116,.023,.004,.005,6);
      if(role==='crown'){
        shape(0x8a4536,[[0,.703,0,.132,.133],[0,.769,0,.14,.138]],12);
        for(let i=0;i<8;i++){
          const a=i*PI/4;
          rod(0x9c503b,[sin(a)*.128,.758,cos(a)*.128],[sin(a)*.153,.845,cos(a)*.153],.041,.002,5);
        }
      }
      const hands={
        tiller:[[-.084,.233,.29],[.089,.087,.401]],
        raker:[[-.056,.105,.271],[.179,-.041,.265]],
        dance:[[-.453,.523,.074],[.432,.645,.046]],
        crown:[[-.173,.556,.166],[.165,.562,.172]],
        watch:[[-.128,.118,.159],[.042,.641,.191]],
        fold:[[-.038,.047,.226],[.042,.105,.218]]
      }[role];
      hands.forEach((hand,i)=>{
        const sign=i?1:-1;
        const shoulder=[.173*sign,.384,0];
        const elbow=[sign*(role==='dance'?.337:.231),hand[1]>.44?.365:.139,.082];
        rod(colour,shoulder,elbow,.079,.068);
        oval(colour,...shoulder,.081,.067,.081,6);
        oval(colour,...elbow,.068,.073,.068,6);
        const edge=hand.map((n,k)=>n*.77+.23*elbow[k]);
        rod(colour,elbow,edge,.071,.057);rod(skin,edge,hand,.033,.03);
        oval(skin,...hand,.038,.043,.047,6);
      });
      if(role==='tiller'){
        rod(0x826344,[-.173,.301,.238],[.305,-.41,.80],.016);
        rod(0x4b4643,[.305,-.41,.80],[.305,-.505,.91],.044,.074);
      }
      for(const [g,level] of [[lower,0],[body,.86]]){
        const m=g.finish(cloth);m.position.y=level;m.userData.noMeasure=true;
        person.add(m);
        if(level)parts.push({m,role,seed});
      }
    };
    // Keep the cast inside existing obstacle footprints. The bare path to
    // the trees, entrance, cigar and holes must stay open.
    // Stand on the flat sand beside the short last ridge. Feet are not
    // buried in a 15 cm furrow, and the row of planted objects stays clear.
    figure(1.68,7.53,1.48,1.54,'tiller',0x716553,0);
    figure(1.66,8.69,1.13,1.53,'raker',0x343449,1);
    figure(11.08,.697,-.39,1.54,'crown',0x73524d,2);
    figure(6.18,14.014,2.31,1.59,'fold',0x536263,3);
    figure(3.87,14.014,2.71,1.58,'watch',0x665a52,4);
    figure(7.55,14.014,2.67,1.48,'dance',0x674d55,5);
    figure(11.67,14.014,-2.59,1.61,'dance',0x6a735f,6);
    figure(.545,3.77,1.31,1.65,'fold',0x3d4c58,7);
    figure(15.835,10.93,-1.66,1.55,'watch',0x76594b,8);
    figure(15.835,7.9,-1.14,1.62,'fold',0x48595a,9);
    // finish marks materials as individually owned. This one is shared by
    // the cast, so release it once with the root via Space.disposeTree.
    cloth.userData.fieldwork=false;root.userData.fieldMaterials=[cloth];
    d.roomG.add(root);
    const record={root,parts,furrows,still:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
    courtyards.set(c,record);return record;
  }
  function yard(c,time){
    let record=courtyards.get(c);
    if(!record?.root.parent){
      if(c.st.flags.real)return;
      record=makeYard(c);if(!record)return;
    }
    const {root,parts,furrows,still}=record;
    root.visible=!c.st.flags.real&&furrows.visible;
    if(!root.visible)return;
    const t=still?0:time;
    for(const {m,role,seed} of parts){
      const p=t*(.78+.047*seed)+seed*1.13;
      if(role==='tiller'){
        // Slow lift, short downward stroke and a pause to pull back the sand.
        const lift=(.5+.5*sin(1.72*t+.28*sin(1.72*t)))**2;
        m.rotation.set(.428-.281*lift,.072*sin(p),.017);
      }
      else if(role==='raker'){
        // Briefly look up from the furrows towards the south window.
        const look=Math.pow(.5+.5*cos(t*.89+1.71),6);
        m.rotation.set(.18+.155*cos(p)-.46*look,.21*sin(p*.72)+1.05*look,-.04);
      }
      else if(role==='dance')m.rotation.set(.05+.07*cos(p),.36*sin(p),.146*sin(p*1.47));
      else if(role==='watch')m.rotation.set(-.081+.036*sin(p),.17*sin(p*.7),.043);
      else m.rotation.set(.084+.061*sin(p),.103*cos(p*.5),.026*sin(p));
    }
  }
  return {guest,stage,yard};
})();
