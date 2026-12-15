// Low relief beyond the playable boundary. Batched in one mesh; never add these
// details to the prop, raycast or navigation lists.
window.G = window.G || {};
G.surround = function (group, room, w, d) {
  const title = room.title || '', out = room.outdoor;
  const mine = /갱도|갱내|막장|방화문|동굴|종유동/.test(title);
  const coast = /해안|물보라|바닷|부두|발착소|호숫|연못가|바위|절벽|선착장/.test(title);
  const garden = out && !mine && !coast;
  const wood = !out && !mine && !coast;
  let seed = Array.from(title).reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,37);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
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
