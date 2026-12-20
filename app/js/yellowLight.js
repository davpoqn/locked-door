/* The Yellow Room. Environmental light only. No inventory, interactive meshes,
   or state transitions. The room owns its existing lights and finishes. */
window.G=window.G||{};
G.YellowLight=(()=>{
  'use strict';
  const T=THREE,theme='01-yellow-room';
  let active=null;

  // Sky, ground bounce, sun, and relative sky / diffuse / sun intensity.
  // Practical point lights (including the candle and hand lantern) keep
  // their authored colour, range, position and switch conditions.
  const rooms={
    1:[0xc1d7df,0x764d32,0xffdaa1,.97,1.04,.97],
    2:[0xd7e4ed,0x955843,0xffe6ca,1.14,1.09,.91],
    3:[0xd2e8f2,0x976e58,0xfff1db,1.16,1.09,.91],
    4:[0xc3daed,0x8b5837,0xffe0a6,1.03,1.02,.90],
    5:[0xa3bad5,0x684735,0xe8caac,1.12,1.06,.83],
    6:[0xb5d5d6,0x475444,0xffdeae,1.07,1.12,.90],
    7:[0xb7ced9,0x9f6040,0xffd19a,1.13,1.04,.92],
    8:[0xc3d5cc,0x706044,0xfed7a3,1.16,1.08,.91],
    9:[0xcbdcea,0x895944,0xffe4be,1.12,1.07,.91],
    10:[0x9cbbd8,0x4b4754,0xb3cceb,1.13,1.04,.87]
  };
  const evening={
    dusk:[0xadb6d1,0x785541,0xffb278,1.04,1.08,.89],
    lamp:[0x8791ad,0x795036,0xeab47a,1.03,1.06,.80],
    night:[0x8197be,0x46455c,0xa5bedb,1.13,1.09,.78]
  };

  // These are the engine's three shared lights. Refresh resets them before
  // each phase, including searches which leave the time unchanged.
  function grade(state,profile){
    for(const row of state.rig){
      const {light,index}=row;
      if(row.profile===profile&&light.intensity===row.level&&light.color.equals(row.tint)&&
         (!row.bounce||light.groundColor.equals(row.bounce)))continue;
      if(light.intensity!==row.level)row.initial=light.intensity;
      if(!row.tint||!light.color.equals(row.tint))row.source=light.color.clone();
      if(index===0&&(!row.bounce||!light.groundColor.equals(row.bounce)))row.ground=light.groundColor.clone();
      row.profile=profile;
      row.tint=row.source.clone().lerp(new T.Color(profile[index]),[.55,.18,.48][index]);
      if(index===0){
        row.bounce=row.ground.clone().lerp(new T.Color(profile[1]),.39);
        light.groundColor.copy(row.bounce);
      }
      row.level=row.initial*profile[3+index];
      light.intensity=row.level;light.color.copy(row.tint);
    }
  }

  // Use only room-local finishes. In particular, leave painted evidence,
  // text, NPC materials and the shared Toon palette alone. Working on the
  // existing room material keeps the static render batches intact.
  const furnishing={
    1:['pavilion-door'],2:['attic-stair','wall-fountain'],
    3:['lab-bench','iron-cabinet','glass-cabinet','lab-armchair','professor-desk'],
    4:['iron-bed','night-table','round-table','toilette-table'],
    5:['jacques-bed','attic-trunk'],6:['pond-edge'],7:['inn-table','inn-counter'],
    8:['hut-table','straw-pallet'],9:['stair-balustrade','mathilde-desk'],10:['donjon-door']
  };
  function finish(state,e){
    e.group.traverse(m=>{
      const mt=m.material,kind=mt?.userData?.surface;
      if(!m.isMesh||!mt?.isMeshPhongMaterial||!mt.userData.studio||!kind||mt.transparent||
         m.userData.hull||m.isSkinnedMesh||state.saved.has(mt))return;
      const metal=kind==='iron',wood=kind==='oak'||kind==='upright',cloth=kind==='cloth';
      if(!metal&&!wood&&!cloth)return;
      state.saved.set(mt,[mt.color.clone(),mt.specular.clone(),mt.shininess]);
      if(metal){
        mt.color.lerp(new T.Color(0x55626d),.25);
        mt.specular.setHex(0x333c47);mt.shininess=36;
      }else if(cloth){
        mt.specular.setHex(0x060606);mt.shininess=7;
        if(state.n===5)mt.color.lerp(new T.Color(0xb8b8b1),.32);
      }else{
        const counter=state.n===7&&e.p.model==='inn-counter'&&mt.color.r>.24;
        if(counter){
          // Pewter counter under the cool side window.
          mt.color.lerp(new T.Color(0x728693),.32);mt.specular.setHex(0x384556);mt.shininess=21;
        }else{
          const worn=state.n===5||state.n===8;
          mt.color.multiplyScalar(kind==='upright'?1.2:1.08);
          mt.specular.setHex(worn?0x110e0b:0x271d14);
          mt.shininess=worn?14:26;
        }
      }
    });
  }

  // A single, bounded floor wash per room. All coordinates are metres in
  // the authored floor plan. Colour is baked on entry / time change only.
  function paint(state,mood,candle){
    const {n,canvas,width,depth}=state,x=canvas.getContext('2d');
    const day=mood==='day',night=mood==='night',lamplit=mood==='lamp';
    let seed=9217+n;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    x.setTransform(canvas.width/width,0,0,canvas.height/depth,0,0);
    x.clearRect(0,0,width,depth);
    const wash=(u,v,a,b,colour,angle=0)=>{
      x.save();x.translate(u,v);x.rotate(angle);x.scale(a,b);
      const grad=x.createRadialGradient(0,0,0,0,0,1);
      grad.addColorStop(0,colour);grad.addColorStop(1,colour.slice(0,7)+'00');
      x.fillStyle=grad;x.fillRect(-1,-1,2,2);x.restore();
    };
    function sash(u,v,w,h,tilt,colour,cols,rows){
      x.save();x.translate(u,v);x.transform(1,0,tilt,1,0,0);
      const g=x.createLinearGradient(0,0,0,h);
      g.addColorStop(0,colour.slice(0,7)+'00');g.addColorStop(.19,colour);
      g.addColorStop(.61,colour);g.addColorStop(1,colour.slice(0,7)+'00');
      x.fillStyle=g;
      for(let j=0;j<cols;j++)for(let k=0;k<rows;k++)
        x.fillRect(w*(j/cols-.5),h*k/rows,w/cols-.038,h/rows-.052);
      x.restore();
    }
    function canopy(u,v,a,b){
      wash(u,v,a,b,'#14212b42');
      for(let i=0;i<140;i++){
        const t=random()*6.283,len=Math.sqrt(random());
        wash(u+Math.cos(t)*a*len,v+Math.sin(t)*b*len,.07+random()*.27,
          .04+random()*.1,i%4?'#24312238':'#ffdda532',t+.7);
      }
    }
    const shade='#1d172778',gold='#ffc27555',sky='#b7d8f443';
    switch(n){
      case 1:
        canopy(4.85,10.65,2.6,2);canopy(10.64,11.39,2.1,1.82);
        wash(7.8,11.65,1.25,.31,shade);wash(8.32,12.36,1.6,.9,'#ffdc9226',-.34);
        break;
      case 2:
        wash(.65,.86,1.2,1.26,shade);
        x.save();x.translate(0,3.05);x.rotate(-Math.PI/2);
        sash(0,.15,1.24,2.76,-.28,day?'#deeee939':'#ffb1704b',2,3);x.restore();
        wash(3.3,4.9,1.1,1.7,'#31203938');
        break;
      case 3:
        wash(3.6,4.62,1.7,.94,shade);wash(3.45,1.02,1.58,.73,shade);
        if(day){
          sash(3.38,.28,1.95,3.72,.27,'#def6ff3e',3,3);
          wash(5.65,3,1.56,2,sky);
        }else wash(3.1,4.74,2.32,1.76,gold);
        break;
      case 4:
        if(day||mood==='dusk'){
          // Only through open shutters, never through the closed ones.
          sash(1.84,.14,1.06,2.27,.26,day?'#fff0cd3e':'#ffb4694f',4,2);
          wash(.26,2.1,.88,1.7,'#43302d43');
        }else if(lamplit)wash(2,1.75,1.11,1.06,'#ffaf5c4b');
        else wash(3.5,1.8,1.15,.94,'#91b7df23');
        break;
      case 5:
        wash(3,.55,1.03,.55,shade);wash(5,.67,1.06,.67,shade);
        wash(1.78,.98,1.16,2.6,'#abc7e552',-.43);
        wash(1,2.49,1.67,.95,shade);
        if(candle)wash(3.22,1.08,1.82,1.24,'#ffac5c73');
        break;
      case 6:
        canopy(3.56,7.05,2.94,2.24);canopy(10,7.45,2.4,1.66);
        for(let i=0;i<75;i++){
          const t=random()*6.283;
          wash(7+Math.cos(t)*3.8,4.8+Math.sin(t)*3.4,.43+random()*.55,.34,'#19272a28',t);
        }
        wash(7,8.18,2.5,.71,'#9cc6c122');break;
      case 7:
        wash(.74,2.96,2.32,2.34,'#ff9d455d');
        wash(8,2.2,.98,1.67,shade);
        for(const z of [2.4,4.6])wash(3.44,z,1.43,.75,shade);
        x.save();x.translate(3,6.5);x.rotate(Math.PI);
        sash(0,.04,1.34,2.55,-.4,'#c3d7ea3c',2,3);x.restore();
        break;
      case 8:
        wash(1.73,1.07,1.66,1.49,'#f29d5b5e');
        wash(1.9,2.77,.87,.58,shade);
        canopy(8.72,5.52,2.9,1.76);break;
      case 9:
        if(day){
          x.save();x.translate(0,5.5);x.rotate(-Math.PI/2);
          sash(0,.14,1.42,3.52,.12,'#d0e1ed37',3,3);x.restore();
          wash(11.87,5.83,1.24,1.26,sky);
        }else{
          wash(.44,4.74,1.93,1.3,gold);wash(5.8,4.47,1.6,1.74,gold);
        }
        break;
      case 10:
        // Broken, short reflections parallel to the paving. The warm path
        // belongs to the kitchen lantern and disappears at daybreak.
        if(night){
          wash(4.71,5.31,1.32,1.67,'#ffbf762e');
          for(let i=0;i<145;i++){
            const v=random(),u=4.7+(random()-.5)*(.28+1.62*v);
            wash(u,5+v*2.9,.035+random()*.22,.023+random()*.039,
              v>.61?'#e6aa6234':'#ffda9353',-.06);
          }
        }else wash(5.21,6.02,2.7,1.33,'#c6dfec28');
        break;
    }
    state.texture.needsUpdate=true;
  }

  function clear(){
    const state=active;if(!state)return;
    active=null;
    for(const row of state.rig){
      const l=row.light;
      if(l.intensity===row.level)l.intensity=row.initial;
      if(row.tint&&l.color.equals(row.tint))l.color.copy(row.source);
      if(row.bounce&&l.groundColor.equals(row.bounce))l.groundColor.copy(row.ground);
    }
    for(const [mt,[base,gloss,shine]] of state.saved){
      mt.color.copy(base);mt.specular.copy(gloss);mt.shininess=shine;
    }
    if(state.plane){
      state.plane.parent?.remove(state.plane);state.plane.geometry.dispose();
      state.plane.material.dispose();state.texture.dispose();
    }
  }

  function frame(c,d){
    const s=active;if(!s||c!==s.c||d.roomG!==s.root)return;
    const mood=d.room.moodBy?.[c.st?.phase]||d.room.mood;
    const candle=s.n===5&&!!c.st?.flags?.candle;
    const profile=d.room.moodBy&&mood!=='day'&&s.n!==10&&s.n!==7?evening[mood]:null;
    grade(s,profile||rooms[s.n]);
    for(const item of s.furniture)if(item.e.visible&&item.e.group!==item.last){
      item.last=item.e.group;if(item.last)finish(s,item.e);
    }
    if(s.plane&&(s.mood!==mood||s.candle!==candle))paint(s,mood,candle);
    s.mood=mood;s.candle=candle;
  }

  function start(c,d){
    clear();
    if(c?.themeId!==theme||!rooms[c.n]||!d?.roomG||!d.scene||d.room?.theme!==theme)return;
    const n=Number(c.n),[width,depth]=d.room.size;
    const state=active={n,c,width,depth,root:d.roomG,rig:[],saved:new Map(),
      furniture:d.entries.filter(e=>furnishing[n].includes(e.p.model)).map(e=>({e,last:null}))};
    for(const light of d.scene.children){
      const index=light.isHemisphereLight?0:light.isAmbientLight?1:light.isDirectionalLight?2:-1;
      if(index>=0)state.rig.push({light,index});
    }
    if(!d.room.voids?.length){
      const cv=document.createElement('canvas');cv.width=cv.height=Math.max(width,depth)>8?512:256;
      state.canvas=cv;state.texture=new T.CanvasTexture(cv);
      const mt=new T.MeshBasicMaterial({map:state.texture,transparent:true,depthWrite:false,fog:false});
      const q=state.plane=new T.Mesh(new T.PlaneGeometry(width,depth),mt);
      q.name='Yellow Room reflected light';q.userData.noPick=q.userData.noMeasure=true;
      q.raycast=()=>{};q.position.set(width/2,({2:.032,4:.011,9:.015})[n]||.003,depth/2);
      q.rotation.x=-Math.PI/2;d.roomG.add(q);
    }
    frame(c,d);
  }
  return {start,frame,clear};
})();
