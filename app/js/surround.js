// Low relief beyond the playable boundary. Batched in one mesh; never add these
// details to the prop, raycast or navigation lists.
window.G = window.G || {};
G.surround = function (group, room, w, d) {
  const title = room.title || '', out = room.outdoor;
  const mine = /갱도|갱내|막장|방화문|동굴|종유동/.test(title);
  const lanternWalk=room.theme==='10-toudaiki' && title==='난간 회랑';
  const coast = /해안|물보라|바닷|부두|발착소|호숫|연못가|바위|절벽|선착장/.test(title);
  const garden = out && !mine && !coast;
  const wood = !out && !mine && !coast;
  let seed = Array.from(title).reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,37);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  const entry=(room.theme==='07-kotou-no-oni'&&title==='기자키의 집')||
    (room.theme==='08-yaneura'&&title==='이튿날 아침의 복도');
  if(room.theme==='19-dogura-magura'&&title==='병동 복도'){
    // Through the cutaway, continue the cool clinic stone. No hotel
    // runner, furniture or doorknob-like bright marks outside the ward.
    const c=document.createElement('canvas');c.width=c.height=512;
    const x=c.getContext('2d');
    x.fillStyle='#2f383a';x.fillRect(0,0,512,512);
    for(let j=0;j<8;j++)for(let i=0;i<8;i++){
      const u=i*64,v=j*64;
      x.fillStyle=['#2a3233','#313837','#3c4140','#343837'][Math.floor(rand()*4)];x.fillRect(u,v,63,63);
      x.fillStyle='#181e20';x.fillRect(u,v,1.5,64);x.fillRect(u,v,64,1.5);
      x.fillStyle='#66706a';x.fillRect(u+2,v+2,60,.65);
    }
    for(let j=0;j<6100;j++){
      x.fillStyle=j%3?'#0d191d35':'#b2b4a428';x.fillRect(rand()*512,rand()*512,1.3,1.1);
    }
    const edge=x.createLinearGradient(0,0,0,360);
    for(const [v,col] of [[0,'#111116e0'],[.18,'#0d141888'],[.37,'#0f16175c'],[1,'#100f13']])edge.addColorStop(v,col);
    x.fillStyle=edge;x.fillRect(0,0,512,512);
    return perimeter(c,false);
  }
  if(room.theme==='03-koki'&&(title==='갱내 사무소'||title==='일곱 번째 막장')){
    // Keep the narrow railway outside the office. All four strips share
    // one ballast bed, including sleepers, fishplates and opposing rails.
    const c=document.createElement('canvas');c.width=c.height=512;
    const x=c.getContext('2d');
    const fill=(u,v,a,b,col)=>{x.fillStyle=col;x.fillRect(u,v,a,b)};
    fill(0,0,512,512,'#1e1a19');
    for(let i=0;i<14800;i++){
      const u=rand()*512,v=rand()*416,a=1+rand()*4;
      x.fillStyle=['#635747','#493c30','#3d3833','#27231f','#514a43'][i%5];
      x.beginPath();x.moveTo(u-a,v);x.lineTo(u,v-a);x.lineTo(u+a,v);x.lineTo(u+a*.42,v+a*.65);x.fill();
      fill(u-a*.4,v-a*.36,a,.64,i%2?'#c4ac8b80':'#0f0e0f86');
    }
    for(let i=0;i<14;i++){
      const u=(i+.5)*512/14,delta=rand()*3;
      fill(u-9,68,19,137,'#110f0ec9');fill(u-7,66+delta,13,132,'#5a4332');
      fill(u-7,67+delta,1,131,'#9f7955');
      for(let j=0;j<65;j++)fill(u+rand()*11-6,67+rand()*118,.6,rand()*14,'#22171971');
      for(const v of [93,179]){
        fill(u-7,v-10,16,21,'#292526');
        for(const e of [-7,5])fill(u-2,v+e,3,3,'#847968');
      }
    }
    for(const v of [93,179]){
      fill(0,v-4,512,12,'#110e0ec8');fill(0,v-4,512,7,'#644936');
      fill(0,v-3,512,4,'#746b60');fill(0,v-3,512,1,'#aa9f8c');
    }
    fill(0,0,512,23,'#302925');fill(0,20,512,3,'#726352');
    const fade=x.createLinearGradient(0,0,0,460);
    for(const [y,v] of [[0,'#0c0b0dc2'],[.22,'#110d0d38'],[.51,'#100e1145'],[1,'#100f13']])fade.addColorStop(y,v);
    x.fillStyle=fade;x.fillRect(0,0,512,512);
    return perimeter(c,true);
  }
  // Cedar planks run beneath the eaves, separate from the playable area.
  if(entry||room.theme==='11-shinri-shiken'&&title==='판사의 서재'){
    const cv=document.createElement('canvas');cv.width=cv.height=512;
    const x=cv.getContext('2d');
    const box=(a,b,c,e,col)=>{x.fillStyle=col;x.fillRect(a,b,c,e)};
    box(0,0,512,512,'#110f11');
    for(let i=0;i<26;i++){
      const z=i*20;
      box(0,z,512,19,['#513830','#614537','#553c2e','#49352b'][i%4]);
      box(0,z,512,1,'#cca2735a');box(0,z+18,512,1,'#170f0c77');
      for(let j=0;j<72;j++){
        const u=rand()*512,v=z+1.5+rand()*16;
        x.strokeStyle=j%3?'#25171238':'#dba86e2a';x.lineWidth=.3+rand();
        x.beginPath();x.moveTo(u,v);x.quadraticCurveTo(u+43,v+rand()*2-1,u+121*rand(),v);x.stroke();
      }
      const joint=(i*167)%512;
      box(joint,z,1,19,'#180f0ae6');
      for(const v of [4,14])for(const u of [-4,4])box(joint+u,z+v,1.3,1.3,'#170c08b3');
    }
    for(const z of [0,132,430]){
      box(0,z,512,11,'#211617');box(0,z+2,512,6,'#3b2921');box(0,z+2,512,1,'#d5b483a3');
    }
    const shade=x.createLinearGradient(0,0,0,512);
    for(const [v,c] of [[0,'#0b090bc3'],[.14,'#1f192247'],[.28,'#14111a55'],[.36,'#080c1885'],[1,'#100f13']])shade.addColorStop(v,c);
    x.fillStyle=shade;x.fillRect(0,0,512,512);
    if(!entry){
      // The west window overlooks bare winter branches. Fine branch
      // silhouettes fall on the cedar veranda, well outside the cut.
      x.save();x.beginPath();x.rect(0,0,512,430);x.clip();
      const branch=(u,v,a,len,depth)=>{
        const U=u+Math.cos(a)*len,V=v+Math.sin(a)*len;
        x.beginPath();x.moveTo(u,v);
        x.quadraticCurveTo((u+U)/2+rand()*10-5,(v+V)/2+rand()*14-7,U,V);
        x.lineCap='round';x.lineWidth=.19+depth*depth*.36;x.strokeStyle='#171721a0';x.stroke();
        if(depth>0){
          branch(U,V,a-.16-rand()*.57,len*(.60+.24*rand()),depth-1);
          branch(U,V,a+.09+rand()*.61,len*(.61+.22*rand()),depth-1);
        }
      };
      branch(90,332,-1.03,115,6);branch(365,405,-1.87,132,6);
      x.restore();
      const low=x.createLinearGradient(0,116,0,343);
      low.addColorStop(0,'#17151b00');low.addColorStop(1,'#100f13');
      x.fillStyle=low;x.fillRect(0,116,512,396);
      return perimeter(cv,false);
    }
    x.save();x.transform(1,0,.27,1,0,0);
    for(let k=0;k<24;k++){
      box(k*32,0,7,330,'#0c0d18a1');
      if(k%4===0)box(k*32,0,18,330,'#100f157e');
      box(k*32+7,18,25,114,'#d8b07713');
    }
    x.restore();
    for(let j=0;j<88;j++){
      const a=rand()*512,b=90+rand()*220;
      for(let i=0;i<12;i++){
        x.save();x.translate(a+rand()*38,b+rand()*25);x.rotate(rand()*3);
        x.fillStyle='#13172072';x.beginPath();x.ellipse(0,0,3+rand()*9,2+rand()*2,0,0,Math.PI*2);x.fill();x.restore();
      }
    }
    const falloff=x.createLinearGradient(0,235,0,412);
    falloff.addColorStop(0,'#100f1300');falloff.addColorStop(1,'#100f13');x.fillStyle=falloff;x.fillRect(0,235,512,277);
    return perimeter(cv,false);
  }
  function perimeter(cv,lit){
    const pos=[],uv=[];
    for(const [u,z,a,b,len] of [[0,0,1,0,w],[w,0,0,1,d],[w,d,-1,0,w],[0,d,0,-1,d]]){
      for(const [side,t] of [[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){
        const along=side*len+(side?1:-1)*t*14;
        pos.push(u+a*along+b*t*14,-.012,z+b*along-a*t*14);
        uv.push(along/6.4,1-t*14/6.4);
      }
    }
    const geom=new THREE.BufferGeometry();
    geom.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geom.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    const map=new THREE.CanvasTexture(cv);map.wrapS=THREE.RepeatWrapping;
    if(lit)geom.computeVertexNormals();
    const Surface=lit?THREE.MeshLambertMaterial:THREE.MeshBasicMaterial;
    const apron=new THREE.Mesh(geom,new Surface({map,userData:{fieldwork:true}}));
    apron.receiveShadow=lit;
    apron.userData.noPick=apron.userData.noMeasure=true;
    group.add(apron);return;
  }
  if(lanternWalk){
    // The gallery deck radius is 2.62 m. Its horizontal perimeter should
    // read as a circle over water, not a square lot with a garden fence.
    // A single plane with a circular opening covers the unused corners.
    const cv=document.createElement('canvas');cv.width=cv.height=1024;
    const x=cv.getContext('2d');
    const sky=x.createLinearGradient(0,0,0,1024);
    sky.addColorStop(0,'#101f31');sky.addColorStop(.4,'#284450');
    sky.addColorStop(.62,'#233b4c');sky.addColorStop(1,'#071725');
    x.fillStyle=sky;x.fillRect(0,0,1024,1024);
    for(let j=0;j<7800;j++){
      const u=rand()*1024,v=rand()*1024,d=3+rand()*43,k=rand()*5-2.5;
      x.lineWidth=.4+rand()*1.3;
      x.strokeStyle=['#6f8f9727','#13212f75','#50657881','#abe0df2b'][j%4];
      x.beginPath();x.moveTo(u,v);x.quadraticCurveTo(u+d*.62,v-k,u+d,v+k);x.stroke();
    }
    for(let j=0;j<580;j++){
      const v=rand()*560+215,u=630-68*Math.sin(v*.007)+(rand()+rand()-1)*76;
      x.fillStyle=j%3?'#93b7bb37':'#d5c99d55';x.fillRect(u,v,1+rand()*13,.3+rand()*1.4);
    }
    // Low broken swells in the lee of the gallery. Paint the existing
    // sea sheet once, without a second alpha plane or an animated glint.
    for(let j=0;j<32;j++){
      const u=332+rand()*302,v=307+rand()*404,len=51+rand()*118,h=6+rand()*20;
      const wave=t=>v+h*(t*t-t*1.7)+1.3*Math.sin(9*t+j);
      for(let i=0;i<17;i++){
        if(rand()>.73)continue;
        const t=i/17,end=t+(rand()*.4+1)/17;
        for(const [dy,c,w] of [[2.4,'#0a1c2d48',2.2],[0,'#92babb4a',1.3],[-1,'#c7cebf2e',.63]]){
          x.strokeStyle=c;x.lineWidth=w;x.beginPath();
          x.moveTo(u+t*len,wave(t)+dy);x.lineTo(u+end*len,wave(end)+dy);x.stroke();
        }
      }
    }
    const geo=new THREE.RingGeometry(2.627,18,192,1);
    // Make the two copies of the seam coincident, including the final
    // sine coordinate. An axis-aligned sample otherwise misses the join.
    for(const key of ['position','uv']){
      const attr=geo.attributes[key];
      for(const i of [0,193])attr.copyAt(i+192,attr,i);
    }
    const map=new THREE.CanvasTexture(cv);
    const mat=new THREE.MeshBasicMaterial({map,userData:{fieldwork:true}});
    const water=new THREE.Mesh(geo,mat);
    water.position.set(w/2,.043,d/2);water.rotation.x=-Math.PI/2;
    water.userData.noPick=water.userData.noMeasure=true;water.name='Below the lantern';
    group.add(water);
    return;
  }
  const verge=garden && G.Artisan?.verge?.(group,room);
  const pos=[], col=[], obj=new THREE.Object3D(), v=new THREE.Vector3(), tint=new THREE.Color();
  const flat=new THREE.PlaneGeometry().rotateX(-Math.PI/2), block=new THREE.BoxGeometry(), rock=new THREE.IcosahedronGeometry(1,0);
  function place(geo,x,y,z,a,b,c,color,ang=0,light=1) {
    if(geo===block && b<=.018){geo=flat;y+=b/2;}
    obj.position.set(x,y,z); obj.scale.set(a,b,c); obj.rotation.y=ang; obj.updateMatrix();
    tint.setHex(color).multiplyScalar(light);
    const p=geo.attributes.position, idx=geo.index;
    for(let i=0;i<(idx?idx.count:p.count);i++){
      v.fromBufferAttribute(p,idx?idx.getX(i):i).applyMatrix4(obj.matrix);
      pos.push(v.x,v.y,v.z); col.push(tint.r,tint.g,tint.b);
    }
  }
  // Each strip faces away from the playing field, including the two side strips.
  // Extend just the apron, keeping rocks and paths near the playable edge.
  const pad=out ? Math.max(16,Math.max(w,d)*2.5) : 13;
  for(let side=0;side<4;side++){
    const horizontal=side<2, length=horizontal?w:d;
    const start=horizontal?-13:0, end=horizontal?length+13:length;
    const at=(x,z,y,a,c,b,color,angle=0,light=1,geo=block)=>{
      const across=side===0?-z:side===1?d+z:side===2?-z:w+z;
      place(geo,horizontal?x:across,y,horizontal?across:x,horizontal?a:c,b,horizontal?c:a,color,angle,light);
    };
    const strip=(z,a,h,color)=>at(length/2,z,h/2-.019,end-start,a,h,color);
    const lip=wood?0x32241d:mine?0x403830:coast?0x424943:0x74654e;
    at(length/2,pad/2,-.016,length+(horizontal?pad*2:0),pad,.006,wood?0x171519:mine?0x191716:coast?0x223b40:0x29291f);
    if(wood){
      // Shadowed adjoining floor, brass inlaid runner and threshold boards.
      for(let i=0;i<29;i++){
        const depth=.43+i*.39;
        at(length/2,depth,-.01,end-start,.381,.005,i%3?0x302320:0x392c28,0,Math.max(.28,1-i*.032));
      }
      strip(1.74,1.58,.018,/和|다실|툇마루|신사|천장/.test(title)?0x30322b:0x391f20);
      for(const z of [1,1.08,2.4,2.48])strip(z,.024,.021,0x826342);
      for(let x=start+.38;x<end;x+=.68){
        at(x,1.74,.003,.22,.22,.007,0x4b3027,.785);
        at(x,1.74,.01,.14,.14,.004,0x2c2023,.785);
      }
      for(let j=0;j<3;j++){
        const depth=2.83+j*3.35;
        strip(depth,.21,.14,0x1a1313);
        strip(depth-.1,.035,.15,0x493328);
        for(let x=start+.6;x<end;x+=2.25){
          at(x,depth+1.46,.018,2.17,2.55,.04,0x271d1a);
          at(x,depth+1.46,.043,2,2.37,.02,0x19161a);
          for(let k=-2;k<=2;k++)at(x+k*.35,depth+1.46,.07,.04,2.37,.05,0x342722);
        }
      }
    } else if(coast) {
      for(let i=0;i<180;i++){
        const z=.4+rand()*12;
        at(start+rand()*(end-start),z,-.008,.1+rand()*.95,.018+rand()*.05,.008,i%5?0x406263:0x85968a,rand()*.12,1-z*.046);
      }
    } else if(mine) {
      for(let x=start+.25;x<end;x+=.46)at(x,1.7,.008,.17,1.62,.06,0x513a28,rand()*.07);
      for(const z of [1.16,2.24])strip(z,.077,.126,0x665d50);
    } else {
      // Broken-joint paving along the verge, storm drains and swept leaves.
      for(let i=0;i<5;i++)for(let x=start+.34+i%2*.34;x<end;x+=.68)
        at(x,.48+i*.33,-.006,.665,.317,.014,0x837665,0,.56+rand()*.31);
      for(let x=start+1;x<end;x+=4.7){
        at(x,1.8,.009,.62,.28,.018,0x211f1b);
        for(let k=-3;k<=3;k++)at(x+.078*k,1.8,.023,.027,.26,.014,0x625b4e);
      }
      for(let i=0;i<100;i++)at(start+rand()*(end-start),.38+rand()*1.55,.019,.055,.025,.007,i%3?0x936336:0xb28a42,rand()*6);
    }
    for(let x=start+.32;x<end;x+=.64)at(x,.155,.018,.629,.298,.077,lip,0,.78+rand()*.27);
    if(wood) continue;
    if(garden){
      // Low dry stone retaining wall and an iron fence behind the footpath.
      strip(2.11,.21,.155,0x43382b);
      strip(2.11,.23,.19,0x534d40);
      for(let x=start+.15; x<end; x+=.315) {
        at(x,2.11,.285,.028,.028,.23,0x26271f);
        if(Math.floor((x-start)/.315)%6===0){
          at(x,2.11,.25,.091,.091,.35,0x343229);
          at(x,2.11,.437,.104,.104,.045,0x847051);
        }
      }
      at(length/2,2.11,.39,end-start,.04,.038,0x24241d);
      for(let j=0;j<260;j++){
        const z=2.35+rand()*7;
        at(start+rand()*(end-start),z,.002,.13+rand()*.3,.09,.009,j%3?0x28251c:0x4d452a,rand()*6,1-z*.046);
      }
      if(verge){
        // All planting stays behind the rail, with a low edge nearest the walk.
        verge.strip(start,end,(u,v)=>{
          const edge=side===0?-v:side===1?d+v:side===2?-v:w+v;
          return horizontal?[u,edge]:[edge,u];
        });
        continue;
      }
    }
    for(let row=0;row<4;row++){
      for(let x=start+.55;x<end;x+=.76+rand()*.66){
        const z=(coast ? 1.18 : mine ? 3.1 : 2.99)+row*2.25+rand()*(garden?1.35:.58);
        if(coast && row>0 && rand()<.85)continue;
        if(garden && rand()<.18)continue;
        const a=.48+rand()*.46, b=.22+rand()*.28, yaw=rand()*6;
        at(x,z,.02,a*1.14,a*1.06,.031,0x21221c,yaw,.9,rock);
        const hue=garden?[0x333b2a,0x4c4831,0x424632,0x26352a][Math.floor(rand()*4)]:0x524f47;
        at(x,z,.06,a,a*.9,b,hue,yaw,1-row*.13,rock);
        at(x-.17,z+.12,.12+b*.55,a*.65,a*.61,b*.6,hue,yaw+1,1.18-row*.17,rock);
        if(garden && row<2){
          for(let j=0;j<4;j++){
            const theta=rand()*6.28, r=a*(.75+rand()*.45);
            at(x+Math.cos(theta)*r,z+Math.sin(theta)*r,.075,.18+rand()*.16,.23,.16,j%2?0x343a23:0x574530,theta,.77,rock);
          }
        }
      }
    }
  }
  flat.dispose();block.dispose();rock.dispose();
  if(verge)verge.finish();
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  g.computeVertexNormals();
  const mat=new THREE.MeshLambertMaterial({vertexColors:true});
  mat.userData.fieldwork=true;
  const mesh=new THREE.Mesh(g,mat);mesh.name='beyond-boundary';mesh.receiveShadow=true;
  group.add(mesh);
};
