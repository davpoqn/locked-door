// The 1938 masquerade. Stage coordinates are metres above the parquet of band-dan.
// One indexed, coloured mesh per moving section. No rig, texture or per-frame geometry.
window.G.CastMotion=(()=>{
  const T=THREE, V=T.Vector3, PI=Math.PI;
  const ink=0x19141c, wool=0x282332, satin=0x47404c, ivory=0xffefd1, brass=0xc49442, gold=0xffdb87;
  const yAxis=new V(0,1,0);
  function sculpt(){
    const xyz=[], rgb=[], indices=[];
    // Each row is a horizontal ellipse. Connect neighbouring rings and close the ends.
    function shape(col,rows,n=10,q){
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
    }else{
      oval(hair,0,.655,-.074,.12,.102,.076,10);
      oval(hair,-.06,.733,.079,.058,.044,.051,10);
      oval(hair,.042,.744,.054,.091,.04,.073);
      shape(ivory,[[0,.24,.118,.01,.008],[0,.43,.077,.074,.047],[0,.478,0,.074,.074]],10);
      for(let i=0;i<3;i++)oval(brass,0,.038+i*.072,.109,.009,.01,.009,6);
      oval(brass,.126,.351,.09,.018,.018,.014,6);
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
    }else if(kind==='drum'){
      rod(ivory,hands[0],[-.288,.303,.497],.008,.005);
      rod(ivory,hands[1],[.312,.146,.501],.008,.005);
    }else if(kind==='fan'){
      for(let j=-6;j<=6;j++){
        const a=j*.162;
        rod(j%2?0x366c63:0x274340,hands[0],[-.066+.21*Math.sin(a),.246+.21*Math.cos(a),.211],.004,.02,5);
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
    const upper=top.finish(mat);
    upper.position.y=.842;
    h.add(base.finish(mat),upper);h.scale.setScalar(o.height/(style%2===0?1.78:1.67));
    h.userData.sway=t=>{
      const beat=t*1.12+style*2+(o.velvet?1.43:0);
      upper.rotation.set(.025+.023*sin(beat),.14*sin(beat*.51),.016*cos(beat));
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
      run?.push(t=>{
        const beat=t*3.8+i*.21;
        upper.rotation.x=.045+.022*sin(beat)+(i===4?.032*sin(beat*2):0);
        upper.rotation.z=.029*cos(beat*.5);
        upper.rotation.y=a+.037*sin(beat*.25);
      });
    }
    if(run)for(const e of d.entries)if(e.group?.userData.sway)run.push(e.group.userData.sway);
  }
  return {guest,stage};
})();
