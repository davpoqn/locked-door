/* Local reflected light, practicals and projected sash shadows, in room metres.
   Added meshes are unlit and never count towards the renderer's light budget. */
window.G=window.G||{};
G.AtmosLight=(()=>{
  const T=THREE, TAU=Math.PI*2;
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  let live;
  function rng(s){
    let n=73;for(const ch of s)n=Math.imul(16777619,n^ch.charCodeAt(0));
    return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
  }
  function clear(){
    if(!live)return;
    const {layer,owned,swaps}=live;
    live=null;
    layer.parent?.remove(layer);
    for(const [mesh,base,patina] of swaps)if(mesh.material===patina)mesh.material=base;
    for(const res of owned)res.dispose();
  }
  function start(c,d){
    clear();
    if(!c||!d?.roomG||!d.room?.size||!d.entries||c.themeId==='00-tutorial')return;
    const {roomG,room,entries}=d,[w,z]=room.size;
    const layer=new T.Group(),owned=new Set(),swaps=[],beams=[],lamps=[];
    layer.name='Diffuse light';roomG.add(layer);
    const r=rng(c.themeId+'/'+c.n);
    const own=o=>{owned.add(o);return o};
    live={layer,owned,swaps,beams,lamps,roomG,reduced:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
    function texture(size,paint){
      const cv=document.createElement('canvas');cv.width=cv.height=size;
      const x=cv.getContext('2d');
      paint(x,size);
      const t=own(new T.CanvasTexture(cv));t.anisotropy=2;return t;
    }
    function halo(){
      return texture(128,x=>{
        const g=x.createRadialGradient(64,64,0,64,64,64);
        for(const [at,a] of [[0,1],[.05,.76],[.14,.39],[.35,.16],[.68,.045],[1,0]])
          g.addColorStop(at,'rgba(255,255,255,'+a+')');
        x.fillStyle=g;x.fillRect(0,0,128,128);
      });
    }
    // Age only opaque, unpainted joinery. Never replace lettering, illustrated props,
    // rig materials, or shared original materials in the toon library.
    const maps={},copies=new Map();
    function wear(metal){
      return texture(256,(x,n)=>{
        x.fillStyle=metal?'#f6f5ee':'#f8f3e9';x.fillRect(0,0,n,n);
        for(let i=0;i<90;i++){
          const u=r()*n,v=r()*n,k=r()*22+2;
          const g=x.createRadialGradient(u,v,0,u,v,k);
          g.addColorStop(0,metal?'#33584938':'#75391e20');g.addColorStop(1,'#65402b00');
          x.fillStyle=g;x.fillRect(u-k,v-k,2*k,2*k);
        }
        for(let i=0;i<360;i++){
          const y=r()*n,a=r()*n,b=metal?3+r()*17:10+r()*164;
          x.strokeStyle=i%3?'#46231120':'#fff9eb96';x.lineWidth=.3+r()*.9;
          x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a+b*.4,y+r()*4,a+b,metal?y+r()*6:y);x.stroke();
        }
        for(let j=0;j<4;j++){
          x.rotate(TAU/4);x.translate(0,-n);
          for(let i=0;i<115;i++){
            x.fillStyle=i%4?'#fff6dca0':'#57301988';
            x.fillRect(n*r(),r()**4*7,1+r()*5,.5+r()*2);
          }
        }
      });
    }
    for(const e of entries){
      if(!e.group||e.faded||!e.visible||!/(desk|draw|bench|chair|table|door|shelf|cabinet|chest|cupboard|wardrobe|frame|stair|window|crate|rail|clock|fence|trunk|gate|lamp|latch|knob|stove)/i.test(e.p.model))continue;
      e.group.traverse(m=>{
        const old=m.material;
        if(!m.isMesh||m.isSkinnedMesh||m.userData.hull||!old?.isMeshToonMaterial||old.map||old.transparent||old.emissive?.getHex()||!m.geometry?.attributes?.uv)return;
        const {r:red,g,b}=old.color;
        const brass=red>.4&&g>.22&&red>g&&g>b*1.45;
        const wood=red>.055&&red>g*1.16&&g>b*1.05;
        if(!(wood||brass))return;
        if(!copies.has(old)){
          const aged=own(old.clone());
          aged.map=maps[+brass]||(maps[+brass]=wear(brass));
          copies.set(old,aged);
        }
        m.material=copies.get(old);swaps.push([m,old,m.material]);
      });
    }
    // La Mortepierre: only the shelf below the lantern is gravel. The
    // extra terrain beyond its edges is a night valley seen from 50 m up.
    // Keep the same ray surface and avoid another transparent layer.
    if(c.themeId==='12-crystal-stopper'&&c.n===8){
      const land=roomG.children.find(m=>m.userData.outer);
      if(land?.material.colorWrite && land.geometry.type==='PlaneGeometry'){
        const tile=texture(512,(x,n)=>{
          const grad=x.createLinearGradient(0,0,0,n);
          grad.addColorStop(0,'#202c42');grad.addColorStop(.5,'#131b2a');grad.addColorStop(1,'#202d46');
          x.fillStyle=grad;x.fillRect(0,0,n,n);
          for(let i=0;i<1400;i++){
            const y=r()*n;
            x.fillStyle=i%3?'#0d19246a':'#46526536';
            x.beginPath();x.ellipse(r()*n,y,2+r()*16,2+r()*9,-.3,0,TAU);x.fill();
          }
          // A narrow moonlit bend beyond the rock ledge.
          for(let i=0;i<n;i++){
            const y=296+19*Math.sin(i*.025)-i*.086;
            x.fillStyle='#32435b';x.fillRect(i,y,1,7);
            x.fillStyle='#909db668';x.fillRect(i,y+r()*6,1,1.2);
          }
        });
        const ravine=own(new T.MeshBasicMaterial({map:tile}));
        swaps.push([land,land.material,ravine]);land.material=ravine;
      }
    }
    // The cemetery's limestone wall is behind the railings, in the
    // shade of the trees. Preserve its block pattern and the aisle.
    if(c.themeId==='13-kokushikan'&&c.n===11){
      for(const wall of roomG.children){
        if(!wall.userData.wall||wall.position.z!==5||wall.geometry?.parameters?.height!==1.2||!wall.material?.map)continue;
        const shaded=own(wall.material.clone());
        shaded.color.setHex(0x5a606b);
        swaps.push([wall,wall.material,shaded]);wall.material=shaded;
      }
    }
    // Sash pattern is projected toward the interior with an oblique penumbra.
    // Avoid floor holes, closed blinds and internal partitions.
    const add={transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false};
    let mask,glow;
    if(!room.outdoor&&!room.voids?.length){
      for(const e of entries){
        if(beams.length>=3)break;
        if(!e.visible||!e.center||!e.box||e.top<.65||!/window|casement|창문|유리창|채광창/.test(e.p.model+' '+e.p.name))continue;
        const {x,z:y}=e.center;
        const sides=[[x,1,0],[w-x,-1,0],[y,0,1],[z-y,0,-1]].sort((a,b)=>a[0]-b[0]);
        const [gap,dx,dz]=sides[0];
        if(Math.abs(gap)>.65)continue;
        const wide=dx?z:w,u=dx?y:x;
        const width=Math.min(clamp(dx?e.box.max.z-e.box.min.z:e.box.max.x-e.box.min.x,.65,2.45)*1.25,2*Math.min(u,wide-u)-.1);
        const depth=Math.min((dx?w:z)-.48,clamp(e.top*1.22,1.2,3.9));
        if(width<.45||depth<.65)continue;
        if(!mask)mask=texture(256,ctx=>{
          ctx.save();ctx.transform(.75,0,.19,1,7,0);
          ctx.shadowBlur=7;ctx.shadowColor='white';
          const g=ctx.createLinearGradient(0,0,0,256);
          g.addColorStop(0,'#ffffff08');g.addColorStop(.25,'#ffffff94');
          g.addColorStop(.83,'#ffffffbd');g.addColorStop(1,'#ffffff12');
          ctx.fillStyle=g;
          for(let i=0;i<2;i++)for(let j=0;j<3;j++)ctx.fillRect(4+i*129,8+j*82,116,73);
          ctx.restore();
        });
        const mat=own(new T.MeshBasicMaterial({...add,map:mask}));
        const plane=new T.Mesh(own(new T.PlaneGeometry(width,depth)),mat);
        plane.rotation.order='YXZ';plane.rotation.x=-Math.PI/2;plane.rotation.y=Math.atan2(dx,dz);
        plane.position.set(x+dx*(depth/2+.16),.005,y+dz*(depth/2+.16));plane.renderOrder=1;
        layer.add(plane);
        const pos=new Float32Array(28*3);
        for(let j=0;j<pos.length;j+=3){
          const t=r(),a=(r()-.5)*width*.72;
          pos[j]=dx*t*depth*.83+a*dz;pos[j+1]=.12+r()*e.top*.87*(1-t*.73);pos[j+2]=dz*t*depth*.83-a*dx;
        }
        const geo=own(new T.BufferGeometry());
        geo.setAttribute('position',new T.BufferAttribute(pos,3));
        const dust=new T.Points(geo,own(new T.PointsMaterial({...add,size:.03,map:glow||(glow=halo()),color:0xffe6b7})));
        dust.position.set(x,.03,y);layer.add(dust);beams.push({e,plane,dust,x,y,seed:r()*TAU});
      }
    }
    // Follow actual lights, including switches, without changing their intensities.
    for(const light of [...roomG.children,...(roomG.parent?.children||[])]){
      if(!light.isPointLight||lamps.length>=8)continue;
      const associated=entries.find(e=>e.lamp===light);
      const def=light.userData.def;
      if(!associated&&!def)continue;
      const origin=light.position.clone();
      if(light.parent!==roomG)origin.sub(roomG.position);
      const practical=associated||entries.find(e=>e.visible&&e.center&&/lamp|lantern|candle|sconce|fireplace|등불|촛대/.test(e.p.model+' '+e.p.name)&&e.center.distanceTo(origin)<1.15);
      if(!practical)continue;
      const dot=new T.Sprite(own(new T.SpriteMaterial({...add,map:glow||(glow=halo()),color:light.color})));
      dot.scale.setScalar(1.65);layer.add(dot);
      lamps.push({dot,light,practical,seed:r()*TAU});
    }
    frame(c,d,0,0);
  }
  function frame(c,d,dt,time){
    if(!live||d.roomG!==live.roomG||!c)return;
    const {lamps,beams,reduced}=live,t=reduced?0:(time||0)*.001;
    const day=(d.room.moodBy?.[c.st?.phase]||d.room.mood)==='day';
    for(const {e,plane,dust,x,y,seed} of beams){
      const on=e.visible&&!(e.opts?.closed||e.opts?.shut||e.opts?.shutters||e.opts?.boarded);
      plane.visible=dust.visible=on;
      if(!on)continue;
      plane.material.color.setHex(day?0xffdfad:0xb7cdfc);
      plane.material.opacity=(day?.137:.056)*(.96+.04*Math.cos(seed+t*.45));
      dust.position.set(x+.048*Math.sin(seed+t*.38),.05+.049*Math.sin(seed+t*.52),y+.059*Math.sin(t*.45));
      dust.material.opacity=(day?.48:.23)*(.86+.14*Math.cos(seed+t*.63));
    }
    for(const {light,dot,practical,seed} of lamps){
      dot.visible=light.visible&&light.intensity>.01&&practical.visible;
      if(!dot.visible)continue;
      dot.position.copy(light.position);
      if(light.parent!==d.roomG)dot.position.sub(d.roomG.position);
      dot.material.opacity=clamp(light.intensity*.2,.02,.4)*(.96+.04*Math.sin(t*4+seed));
    }
  }
  return {start,frame,clear};
})();
