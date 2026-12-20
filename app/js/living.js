// Ambient motion is local to the active room. Only live speakers have a hit
// surface, which belongs to the same investigation as the object they attend.
window.G.Living=(()=>{
  const T=THREE,{sin,cos,PI}=Math,TAU=2*PI;
  let active=null;
  const model=e=>e.p.model.split(':').pop();
  const profile=(id,r)=>{
    const name=r.title||'',n=parseInt(id,10);
    if(n===3&&!/감시소|사무소|덤프장/.test(name))return 'pit';
    if(n===19&&/병동|호실|해부실|욕실/.test(name))return 'ward';
    if(n===10&&/등대 구내|등실|물보라|회랑/.test(name))return 'beacon';
    if(/해안|물보라|기선 발착소|절벽/.test(name))return 'coast';
    if(/연못가|분수/.test(name))return 'water';
    if(/화물 홈|기관고$|역 구내|커브 현장/.test(name))return 'rail';
    if(r.outdoor)return /정원|숲|오두막|헛간|안뜰|골프장|신사|망루/.test(name)?'garden':'street';
    if(/종유동|묘소|지하 방/.test(name))return 'cellar';
    return 'interior';
  };
  // Small analytic alpha maps, with no external image loads or canvas readback.
  function map(kind){
    const n=64,b=new Uint8Array(n*n*4);
    for(let i=0;i<n*n;i++){
      const x=(i%n+.5)/n*2-1,z=(Math.floor(i/n)+.5)/n*2-1;
      const q=x*x+z*z;
      let a=Math.max(0,1-q)**3;
      if(kind==='ripple')a=Math.exp(-((Math.sqrt(q)-.89)**2)*520);
      if(kind==='shade'){
        const curl=sin(15*x+3*sin(6*z))*cos(11*z+2*cos(8*x));
        a=Math.max(0,1-q)**1.3*Math.min(1,Math.max(0,.46+curl*.65+.3*sin(27*z-21*x)));
      }
      if(kind==='haze')a*=.68+.14*sin(x*5+z*8)+.11*cos(x*15-z*4)+.07*sin(x*19+z*16);
      if(kind==='beam')a=Math.max(0,1-Math.abs(x)/(.025+(1-z)*.46))**2*Math.max(0,1-z*z);
      if(kind==='lattice')a*=(Math.abs(x)<.042||Math.abs(z+.14)<.042) ? .06:1;
      b[i*4]=b[i*4+1]=b[i*4+2]=255;b[i*4+3]=Math.round(255*a);
    }
    const t=new T.DataTexture(b,n,n);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;
  }
  function clear(){
    if(!active)return;
    const s=active;active=null;
    s.root.parent?.remove(s.root);
    for(const reset of s.reset)reset();
    for(const resource of s.resources)resource.dispose();
  }
  function start(c,d){
    clear();
    if(!c||!d?.roomG||c.themeId==='00-tutorial')return;
    const still=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const ballroom=c.themeId==='14-main'&&c.n===1;
    const witness=c.themeId==='01-yellow-room'&&G.Npc3D?.yellowWitness;
    if(still&&!witness&&(!ballroom||!G.CastMotion))return;
    const room=d.room, W=d.W,D=d.D, key=profile(c.themeId,room),title=room.title||'';
    const root=new T.Group(),run=[],reset=[],resources=new Set(),textures=new Map();
    root.name='Room weather';d.roomG.add(root);
    const s=active={room,root,run,reset,resources,t:0,key,burst:-1};
    const own=v=>{resources.add(v);return v};
    if(ballroom)G.CastMotion?.stage(d,root,own,still?null:run);
    if(c.themeId==='12-crystal-stopper'&&c.n===5){
      // Daubrecq is only implied under the wine-coloured duvet. Place a
      // flexible top surface above the existing cover, leaving the pillow,
      // drawer and original bed pick mesh alone. No face or new clue.
      const bed=d.entries.find(e=>e.id==='bed'&&model(e)==='daubrecq-bed');
      if(bed?.group){
        const cloth=own(new T.PlaneGeometry(1.095,1.36,26,24));
        cloth.rotateX(-PI/2);
        const p=cloth.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),z=p.getZ(i),u=x/1.095+.5;
          const rise=Math.exp(-((z+.064*cos(4*x))**2)/.108);
          const fold=.021*cos(21*z+3*x)+.012*sin(43*x+11*z);
          const edge=Math.pow(Math.max(0,sin(u*PI)*cos(z*PI/1.36)),.43);
          p.setY(i,-.005+edge*(.034+rise*(.16-.081*x)+fold));
        }
        cloth.computeVertexNormals();
        const cover=new T.Mesh(cloth,own(new T.MeshLambertMaterial({color:0x6a1e22})));
        cover.name='Daubrecq duvet';cover.userData.noPick=true;cover.userData.noMeasure=true;
        cover.position.set(.32,.79,0).applyQuaternion(bed.group.quaternion).add(bed.group.position);
        cover.quaternion.copy(bed.group.quaternion);root.add(cover);
        run.push(t=>{
          cover.visible=bed.visible;
          const phase=t*1.54+.19*sin(.42*t);
          cover.scale.y=.966+.074*(.5+.5*sin(phase+.34*sin(phase)));
        });
      }
    }
    if(witness){
      s.witness=witness(c,d,root,still);
      if(s.witness)reset.push(s.witness.close);
    }
    if(still)return;
    let seed=(parseInt(c.themeId,10)*907+Number(c.n)*271+11)>>>0;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const find=re=>d.entries.find(e=>e.visible&&re.test(model(e)));
    const plane=own(new T.PlaneGeometry(1,1));plane.rotateX(-PI/2);
    function patch(kind,color,alpha,width,depth,x,z,y=.018,add=true){
      if(!textures.has(kind))textures.set(kind,own(map(kind)));
      const material=own(new T.MeshBasicMaterial({color,map:textures.get(kind),transparent:true,
        opacity:alpha,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,side:T.DoubleSide}));
      const mesh=new T.Mesh(plane,material);mesh.scale.set(width,1,depth);mesh.position.set(x,y,z);
      mesh.renderOrder=3;root.add(mesh);return mesh;
    }
    // One draw per particle family, no per-frame allocation.
    function scatter(geometry,num,move,color){
      const m=new T.InstancedMesh(own(geometry),own(new T.MeshBasicMaterial({side:T.DoubleSide,color:0xffffff})),num);
      const o=new T.Object3D(),items=[];
      own(m);root.add(m);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      for(let i=0;i<num;i++){
        items.push([rand(),rand(),rand(),rand(),rand()]);
        m.setColorAt(i,new T.Color(color[i%color.length]));
      }
      run.push(t=>{
        for(let i=0;i<num;i++){move(o,t,items[i],i);o.updateMatrix();m.setMatrixAt(i,o.matrix)}
        m.instanceMatrix.needsUpdate=true;
      });
    }
    const mist=(x,z,width,depth,cold=true)=>{
      for(let i=0;i<3;i++){
        const f=patch('haze',cold?0xaccfe1:0x988570,.11,width,depth,x,z,.1+i*.07);
        run.push(t=>{
          f.position.x=x+width*.22*sin(.23*t+2*i);
          f.position.z=z+depth*.33*cos(.36*t+2*i);
          f.material.opacity=.065+.042*sin(.57*t+i);
        });
      }
    };
    if(key==='garden'||key==='street'){
      const crowns=d.entries.filter(e=>e.visible&&/oak-tree|pine-tree|paulownia-tree/.test(model(e)));
      const tree=crowns[0]||find(/hedge|bush/);
      // The tree models pivot at the root. Sway the canopy without moving the solid base.
      for(const e of crowns.slice(0,5)){
        const g=e.group,base=g?.rotation.z||0;
        const phase=e.center.x*.61+e.center.z*.24;
        const width=Math.min(6,Math.max(2.1,(e.top||3)*1.3));
        const shade=patch('shade',0x170f09,.25,width,width*.84,e.center.x+.6,e.center.z,.021,false);
        run.push(t=>{
          shade.visible=e.visible;
          if(!e.visible)return;
          const wind=sin(t*1.4+phase)*(.52+.35*cos(t*.67))+.19*sin(2.7*t+.9*phase);
          if(g&&e.group===g)g.rotation.z=base+.017*wind;
          shade.position.x=e.center.x+.6+.15*wind;
          shade.position.z=e.center.z+.06*sin(t+phase);
          shade.rotation.y=.04*wind;
        });
        if(g)reset.push(()=>g.rotation.z=base);
      }
      const x=tree?.center.x??W*.32,z=tree?.center.z??D*.48;
      const leaf=new T.BufferGeometry();
      const garden=c.themeId==='01-yellow-room'&&c.n===1;
      const eye=garden&&d.camera?new T.Vector3():null;
      if(garden){
        // A tapered blade with a crease and a short petiole. Keep the
        // original instancing, flight paths, per-leaf seeds and draw count.
        leaf.setAttribute('position',new T.Float32BufferAttribute([
          -.39,.01,0, -.28,.056,.112, -.125,.085,.165, .06,.071,.168, .27,.06,.101,
          .5,.052,0, .26,.018,-.111, .02,.056,-.169, -.17,.036,-.147, -.3,.045,-.094,
          -.015,-.022,.008, -.51,.032,.019, -.35,.009,-.021
        ],3));
        leaf.setIndex([0,1,10,1,2,10,2,3,10,3,4,10,4,5,10,5,6,10,6,7,10,7,8,10,8,9,10,9,0,10,0,11,12]);
        if(eye)run.push(()=>d.roomG.worldToLocal(d.camera.getWorldPosition(eye)));
      }else leaf.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.03,.16,.26,.5,0,0,-.5,0,0,.5,0,0,.01,.14,-.25],3));
      const autumn=parseInt(c.themeId,10)===1;
      scatter(leaf,key==='garden'?36:8,(o,t,[a,b,h,k,l],i)=>{
        const anchor=crowns.length?crowns[i%Math.min(3,crowns.length)].center:null;
        const f=(a+t*(.105+.048*b))%1,v=Math.min(1,f*1.48);
        o.position.set((anchor?.x??x)+(.5-k)*4+v*(1.65+.6*sin(2*t+9*h)),.035+(1-v)*(2.6+2*b),(anchor?.z??z)+(.5-l)*5-v*.9*cos(1.4*t+21*a));
        o.rotation.set((1-v)*sin(t*4+7*b)*2,k*9+v*6,(1-v)*cos(t*3+h)*2);
        let size=garden ? .058+b*.047 : .108+b*.092;
        if(eye){
          // In room coordinates even when the entire level is translated.
          // Collapse before reaching the near plane, without opacity sorting.
          const a=Math.max(0,Math.min(1,(eye.distanceTo(o.position)-.62)/1.15));
          size*=a*a*(3-2*a);
        }
        o.scale.setScalar(size*Math.min(1,f*10,(1-f)*7));
      },garden?[0x965933,0xba873c,0x766038,0xa86531]:autumn?[0xbb7134,0xe3ae52,0x8f7136,0xca8c31]:[0x718445,0x8b914e,0x647338]);
      if(tree&&key==='garden'){
        // A small flock leaves the shrubs once. Fold the two wings independently on takeoff.
        const birds=new T.BufferGeometry();
        birds.setAttribute('position',new T.Float32BufferAttribute([0,0,.085,-.14,0,0,-.29,.02,.095,0,0,.085,-.29,.02,.095,-.11,0,.136,0,0,.085,.29,.02,.095,.14,0,0,0,0,.085,.11,0,.136,.29,.02,.095,-.032,0,.045,.032,0,.045,0,0,.23],3));
        let launch=-1;
        const windowProp=find(/vestibule-window/);
        // A remote inspection no longer walks the detective past the tree.
        // Delay flight until the notebook closes, so the player can actually see it.
        s.inspect=p=>{if(p&&(p===windowProp?.p||p===tree.p))s.startled=true};
        const takeX=windowProp?windowProp.center.x-2.35:x;
        const takeZ=windowProp?windowProp.center.z+2.45:z;
        run.push(t=>{
          if(launch!==-1||t<.35||G.UI?.blocking?.())return;
          const pos=windowProp?.center||tree.center;
          if(s.startled||Math.hypot(c.st.px-pos.x,c.st.py-pos.z)<2.56){
            launch=t;G.Foley?.event?.('birds');
          }
        });
        scatter(birds,3,(o,t,[a,b],i)=>{
          const age=t-launch-i*.14;
          if(launch<0||age<0||age>2.7){o.scale.setScalar(0);return}
          const f=age/2.7;
          o.position.set(takeX+i*.18+age*1.45,1.2+a*.5+age*1.42+.1*sin(age*8),takeZ-i*.26-age*(2.15+b));
          o.rotation.set(.23,-.49,.16*cos(age*3+i));
          const m=Math.min(1.18,(1-f)*4,age*10);
          o.scale.set(m,m,m);
        },[0x2c2725,0x1c2028]);
        const pos=birds.attributes.position;
        run.push(t=>{
          if(launch<0||t-launch>3.1)return;
          const f=sin(32*t);
          for(let i=0;i<12;i++)pos.setY(i,Math.abs(pos.getX(i))*f*.77);
          pos.needsUpdate=true;
        });
      }
    }
    const mine=key==='pit'||key==='cellar';
    if(mine){
      const X=room.start?.[0]??W*.5,Z=room.start?.[1]??D*.5;
      scatter(new T.OctahedronGeometry(.009),38,(o,t,[a,b,h,k])=>{
        o.position.set((a*W+.12*t)%W,2.8*(1-((h+t*.048)%1)),b*D+.08*cos(t+10*a));o.rotation.x=t+k*3;o.scale.setScalar(.55+k);
      },[0x66554b,0x413933,0x241f1b]);
      for(let i=0;i<2;i++){
        const x=Math.min(W-.28,Math.max(.3,X+(i?1.25:-1.2))),z=Math.max(.4,Z-1.4-i*.55);
        const drop=patch('glow',0xb7ddff,.85,.055,.19,x,z);drop.rotation.x=PI/2;
        const ring=patch('ripple',0xadc3cd,.32,.1,.1,x,z,.026);
        run.push(t=>{
          const a=(t+i*.94)%(2.45+.32*i);
          drop.visible=a<.7;drop.position.y=2.4-4.89*a*a;
          const f=(a-.7)/.77;ring.visible=f>=0&&f<1;
          if(ring.visible){ring.scale.setScalar(.04+f*.39);ring.material.opacity=.37*(1-f)}
        });
      }
    }
    if(key==='coast'||key==='beacon'){
      const rock=find(/spray-rock|diving-tower|shore-boulders/);
      const x=rock?.center.x??W*.58,z=rock?.center.z??D*.2;
      if(room.outdoor||key==='coast')mist(x,z,W*.84,D*.35);
      if(key==='coast'||/물보라/.test(title)){
        scatter(new T.OctahedronGeometry(.019),34,(o,t,[a,b,h,k])=>{
          const age=(t+2.1-.41*a)%3.24,vy=2+3*k;
          o.position.set(x+(b-.5)*(2+age),.04+age*vy-4.9*age*age,z+age*(.4+h));
          o.scale.setScalar(age<=vy/4.9 ? .38+a*.65:0);
        },[0xc5d6d9,0x8fb4c3,0xe6edf1]);
      }
      if(key==='beacon'){
        const tower=find(/lighthouse-tower|lamp-apparatus/);
        const ox=tower?.center.x??W*.5,oz=tower?.center.z??D*.5;
        const length=Math.max(W,D)*.88;
        const sweep=patch('beam',0xffdf98,.22,length*.27,length,ox,oz,.052);
        run.push(t=>{
          const a=.5*t+1;
          sweep.position.set(ox+sin(a)*length*.5,.052,oz+cos(a)*length*.5);
          sweep.rotation.y=a;
          sweep.visible=tower?.opts?.lit!==false;
        });
      }
    }

    if(key==='water'){
      const pool=find(/pond-edge|surprise-fountain/);
      if(pool)for(let i=0;i<3;i++){
        const x=pool.center.x+(rand()-.5)*.44,z=pool.center.z+(rand()-.5)*.44;
        const ripple=patch('ripple',0xb3d4e0,.2,.1,.1,x,z,pool.p.model==='pond-edge' ? .025:.36);
        run.push(t=>{
          const f=(t*.29+i*.33)%1;
          ripple.visible=pool.visible&&(!pool.p.model.includes('fountain')||!!pool.opts?.mist);
          ripple.scale.setScalar(.08+f*.71);ripple.material.opacity=.24*(1-f);
        });
      }
    }
    if(key==='rail'){
      const train=find(/d50-tender|d50-loco/);
      if(train){
        for(let i=0;i<4;i++){
          const f=patch('haze',0xe2e0d6,.15,1,1,0,0);
          f.rotation.x=PI/2;
          run.push(t=>{
            const k=(t*.23+i*.25)%1;
            f.position.set(train.center.x+1.5*k,train.top-.1+k*1.42,train.center.z+.36*sin(k*TAU+i));
            f.scale.setScalar(.6+2*k);f.material.opacity=.18*sin(k*PI);
          });
        }
      }
    }
    // Keep all clue-bearing clock hands still. Move only known pendulum and fabric pivots.
    for(const e of d.entries){
      const m=model(e);
      if(!/^(silk-curtain-window|velvet-curtain|long-pendulum-clock|hachikaku-dokei|cuckoo-clock)$/.test(m))continue;
      const fabric=m.includes('curtain'),silk=m.startsWith('silk'),cuckoo=m==='cuckoo-clock';
      const phase=rand()*TAU;
      let owner,parts=[];
      function restore(){
        for(const [a,x,z,r] of parts){a.position.x=x;a.position.z=z;a.rotation.z=r}
      }
      reset.push(restore);
      run.push(t=>{
        if(owner!==e.group){
          restore();owner=e.group;parts=[];
          for(const a of owner?.children||[]){
            const {x,y,z}=a.position;
            const match=fabric?(silk?y===1.66:y===2.24):cuckoo?(x===0&&Math.abs(z-.07)<.001&&y<1.8):
              Math.abs(y-(m==='hachikaku-dokei'?1.83:1.62))<.001&&a.isGroup;
            if(match)parts.push([a,x,z,a.rotation.z,y]);
          }
        }
        if(!e.visible)return;
        for(const [a,x,z,r,y] of parts){
          if(fabric){
            const breeze=.013*sin(t*1.08+phase+x)*(.65+.35*cos(t*.41));
            a.position.z=z+breeze;a.rotation.z=r+breeze*.64;a.position.x=x-breeze*(silk ? .7:1.35);
          }else{
            const w=(cuckoo ? .1:.067)*sin(t*(cuckoo?5.1:3.08)+phase);
            a.rotation.z=w;
            if(cuckoo)a.position.x=x+(1.88-y)*sin(w);
          }
        }
      });
    }
    if(key==='interior'||key==='ward'){
      const win=find(/window|sash|shoji|shutter/),lamp=find(/bulb|lamp|lantern|candl|light|electric/);
      const origin=key==='ward'?lamp||win:win||lamp;
      const x=origin?origin.center.x*.68+W*.16:W*.48,z=origin?origin.center.z*.68+D*.16:D*.47;
      const ward=key==='ward',tint=ward?0xa8c4c2:win?0xdbd7bf:0xf9c47d;
      const light=patch(win&&!ward?'lattice':'glow',tint,.06,Math.min(W*.72,3.5),Math.min(D*.85,4.4),x,z,.022);
      light.rotation.y=.3;
      run.push(t=>{
        const flicker=ward?1-.24*Math.exp(-(((t%8.7)-4.12)**2)*18):1;
        light.visible=(!origin||origin.visible)&&(!lamp||origin!==lamp||lamp.opts?.lit!==false);
        light.position.x=x+.05*sin(t*.56);
        light.material.opacity=(ward ? .14:win ? .085:.055)*flicker*(1+.13*sin(t*.84)+.08*sin(t*1.76));
      });
    }
    const flash=patch('glow',0xf2c576,0,1,1,0,0);flash.visible=false;
    s.flash=flash;
    // Disturbed dust in the light, or spray at the waterline. Single draw, no
    // selection targets, no added colliders. Source follows the solved prop.
    const spray=['water','coast','beacon'].includes(key);
    const motes=48,xyz=new Float32Array(motes*3),phases=[];
    const grain=own(new T.BufferGeometry());
    const coords=new T.BufferAttribute(xyz,3);grain.setAttribute('position',coords);
    const color=spray?0xc2e9e9:key==='ward'?0xb7d6d4:key==='pit'?0xe6b776:0xffe4a2;
    const dust=own(new T.PointsMaterial({color,size:spray?.052:.04,depthWrite:false,
      opacity:0,transparent:true,blending:T.AdditiveBlending,map:textures.get('glow')}));
    const shower=new T.Points(grain,dust);shower.visible=false;shower.frustumCulled=false;
    shower.userData.noPick=true;shower.userData.noMeasure=true;root.add(shower);
    for(let i=0;i<motes;i++)phases.push([rand()*TAU,rand(),rand(),rand()]);
    run.push(t=>{
      const age=t-s.burst;
      if(s.burst<0||age>1.4){shower.visible=false;return}
      shower.visible=true;dust.opacity=.58*sin(PI*age/1.4);
      for(let i=0;i<motes;i++){
        const [a,start,rise,pace]=phases[i],u=Math.max(0,age-start*.16);
        const radius=(.07+.55*pace)*(1-Math.exp(-u*2.6));
        xyz[i*3]=radius*cos(a)+.08*sin(u*2.3+a)*u;
        xyz[i*3+1]=spray?Math.max(-.04,u*(1.45+rise)-2.8*u*u):(.18+.56*rise)*u+.06*sin(a+u*4);
        xyz[i*3+2]=radius*sin(a);
      }
      coords.needsUpdate=true;
    });
    s.shower=shower;
    s.spray=spray;
    run.push(t=>{
      if(s.burst<0)return;
      const age=t-s.burst;
      flash.visible=age<1.45;
      if(!flash.visible){s.burst=-1;return}
      flash.material.opacity=.29*(1-Math.exp(-age*22))*Math.exp(-age*2.8);
      flash.scale.setScalar(.85+age*3.1);
    });
    for(const fn of run)fn(0);
  }
  function frame(c,d,dt){
    const s=active;if(!s||s.room!==d.room)return;
    s.t+=Math.min(.09,Math.max(0,dt));
    for(const fn of s.run)fn(s.t);
  }
  function solve(c,d,p){
    const s=active;if(!s||s.room!==d.room||!s.flash)return;
    const e=p&&d.entries.find(x=>x.p===p||x.p.lock===p||(p?.id&&(x.id===p.id||x.p.lock?.id===p.id)));
    const x=e?.center.x??c.st.fpx??c.st.px,z=e?.center.z??c.st.fpz??c.st.py;
    if(!Number.isFinite(x+z))return;
    s.burst=s.t;s.flash.position.set(x,.042,z);
    s.shower.position.set(x,s.spray?.13:Math.min(1.5,Math.max(.22,e?.center?.y||.48)),z);
  }
  function inspect(p){
    active?.inspect?.(p);
    active?.witness?.listen(p);
  }
  return {start,frame,clear,solve,inspect};
})();
