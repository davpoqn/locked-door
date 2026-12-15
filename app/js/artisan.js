// Woodwork, pressed earth and foliage, in room metres. Batches belong to the
// room (or the prop being hidden) and do not add investigation or walking targets.
window.G = window.G || {};
G.Artisan = (() => {
  const T=THREE, V=T.Vector3, PI=Math.PI, TAU=2*PI;
  const garden=rm=>rm.theme==='01-yellow-room' && rm.title==='정원과 떡갈나무 숲';
  function seed(n) {
    return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
  }
  function paint(w,h) {
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    return cv.getContext('2d');
  }
  function map(x){
    const m=new T.CanvasTexture(x.canvas);m.anisotropy=2;return m;
  }
  function pool(x,u,v,a,b,col,angle=0) {
    x.save();x.translate(u,v);x.rotate(angle);x.scale(a,b);
    const g=x.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,col);g.addColorStop(1,'transparent');
    x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore();
  }

  // Single draw for many independent profiles. Tapered cylinders are also
  // used for rootlets and for the ironwork around the lamps.
  function relief(parent,name,cast=false) {
    const pos=[],color=[],c=new T.Color(),v=new V(),o=new T.Object3D();
    const cube=new T.BoxGeometry(),stem=new T.CylinderGeometry(.62,1,1,6),up=new V(0,1,0);
    function emit(g,tint,k) {
      o.updateMatrix();c.set(tint).multiplyScalar(k);
      const p=g.attributes.position;
      for (const i of g.index.array) {
        v.fromBufferAttribute(p,i).applyMatrix4(o.matrix);
        pos.push(v.x,v.y,v.z);color.push(c.r,c.g,c.b);
      }
    }
    function box(x,y,z,w,h,d,tint,rz=0,ry=0,k=1) {
      o.position.set(x,y,z);o.rotation.set(0,ry,rz);o.scale.set(w,h,d);emit(cube,tint,k);
    }
    function line(x,y,z,a,b,d,w,tint,k=1) {
      v.set(a-x,b-y,d-z);
      o.position.set((x+a)/2,(y+b)/2,(z+d)/2);o.scale.set(w,v.length(),w);
      o.quaternion.setFromUnitVectors(up,v.normalize());emit(stem,tint,k);
    }
    function finish() {
      cube.dispose();stem.dispose();
      if(!pos.length)return;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('color',new T.Float32BufferAttribute(color,3));
      g.computeVertexNormals();
      const m=new T.Mesh(g,new T.MeshPhongMaterial({vertexColors:true,specular:0x171614,shininess:19,userData:{fieldwork:true}}));
      m.name=name;m.userData.noPick=true;m.userData.noMeasure=true;
      m.castShadow=cast;m.receiveShadow=true;parent.add(m);
    }
    return {box,line,finish};
  }

  // Four little watercolour sprays share a cutout atlas. The lower leaves are
  // in shade. Each spray has a different stem direction, edge and vein pattern.
  function sprigs() {
    const x=paint(512,512),r=seed(918);
    for(let row=0;row<2;row++) for(let col=0;col<2;col++){
      x.save();x.translate(col*256,row*256);
      x.strokeStyle='#574936';x.lineWidth=4;
      x.beginPath();x.moveTo(127,251);x.quadraticCurveTo(90,174,141,63);x.stroke();
      for(let j=0;j<68;j++){
        const angle=r()*TAU,d=Math.sqrt(r())*95,u=128+Math.cos(angle)*d,v=128+Math.sin(angle)*d;
        const l=10+r()*24,w=l*(row?.52:.76);
        const hue=Math.min(255,Math.floor((.83-v*.0017+r()*.42)*240));
        x.save();x.translate(u,v);x.rotate(angle+r()*1.6-.8);
        x.fillStyle='rgb('+hue+','+hue+','+Math.floor(hue*.91)+')';
        x.beginPath();x.moveTo(-l*.82,0);x.quadraticCurveTo(-l*.26,w,l,0);
        x.quadraticCurveTo(l*.15,-w,-l*.82,0);x.fill();
        x.fillStyle='#3f372450';x.beginPath();x.moveTo(-l*.82,0);
        x.quadraticCurveTo(-l*.26,w,l,0);x.fill();
        if(col){x.fillStyle='#fffad685';x.fillRect(-l*.68,-1,l*1.3,1.6)}
        x.restore();
      }
      x.restore();
    }
    return map(x);
  }
  function leaves(parent,r,name,shade,canopy=false) {
    const pos=[],uv=[],color=[],normal=[],idx=[],c=new T.Color();
    // Tilt leaf cards individually, with rounded normals following the crown.
    function leaf(x,y,z,w,h,tint,light=1,yaw=r()*TAU,tilt=.25+r()*1.1,nx=0,ny=1,nz=0) {
      const n=pos.length/3,a=Math.cos(yaw),b=Math.sin(yaw),f=Math.sin(tilt),e=Math.cos(tilt);
      const i=r()>.5?.5:0,j=r()>.5?.5:0;
      c.set(tint).multiplyScalar(light);
      for(let p=0;p<4;p++) {
        const l=p===1||p===2?.5:-.5,t=p>1?.5:-.5;
        pos.push(x+l*w*a-t*h*b*f,y+t*h*e,z-l*w*b-t*h*a*f);
        uv.push(i+.25+l*.497,j+.25+t*.497);
        const k=1+t*.46;
        color.push(k*c.r,k*c.g,k*c.b);normal.push(nx,ny,nz);
      }
      idx.push(n,n+1,n+2,n,n+2,n+3);
    }
    function finish() {
      if(!pos.length)return;
      const g=new T.BufferGeometry();
      for(const [key,src] of [['position',pos],['uv',uv],['color',color],['normal',normal]])
        g.setAttribute(key,new T.Float32BufferAttribute(src,key==='uv'?2:3));
      g.setIndex(idx);
      const mat=new T.MeshLambertMaterial({map:sprigs(),alphaTest:.44,side:T.DoubleSide,vertexColors:true,userData:{fieldwork:true,sprigs:true}});
      const m=new T.Mesh(g,mat);
      m.name=name;m.userData.noPick=true;m.userData.canopy=canopy;
      m.castShadow=shade;m.receiveShadow=true;parent.add(m);
    }
    return {leaf,finish};
  }

  function verge(group,rm){
    const n=parseInt(rm.theme,10)||0,r=seed(7119+47*n);
    const bed=leaves(group,r,'Roadside shrubs, grasses and autumn leaves',false);
    const autumn=[0,1,8,16,19].includes(n);
    const cols=autumn?[0x535839,0x707039,0x827536,0x777a3b,0x9d6230]:[0x324940,0x465f3c,0x495332,0x6b7743,0x85734a];
    function strip(start,end,at){
      const phase=r()*TAU;
      for(let u=start;u<end;u+=.29+r()*.19){
        const height=.55+.18*Math.cos(phase+u*1.9)+.19*r();
        // Mounded sprays share a slow colour drift. Varying their tilt keeps
        // the ground covered when the viewing angle changes on rotation.
        for(let j=0;j<25;j++){
          const v=j<5?2.43+r()*.53:j<19?2.94+r()*2.56:5.61+r()*6.45;
          const [x,z]=at(u+r()*.44,v);
          const k=j<5?.33:.65+r()*.77;
          const h=(j<5?.16:height)*(.61+.63*r());
          const tone=cols[j%7===0?4:Math.floor((.5+.47*Math.sin(u*2+phase)+r())*2)];
          const angle=r()*TAU;
          bed.leaf(x,h,z,k,k*.91,tone,(.73+.61*r())*(1-.044*(v-2.43)),angle,.61+.88*r(),.27*Math.cos(angle),.96,.27*Math.sin(angle));
        }
      }
    }
    return {strip,finish:bed.finish};
  }
  function foliage(group,p,opts){
    const hedge=p.model.split(':').pop()==='hedge-ditch';
    const sources=[];
    group.traverse(m=>{
      if(m.isMesh&&!m.userData.hull&&(m.userData.canopy||(hedge&&m.geometry.type==='SphereGeometry')))sources.push(m);
    });
    if(!sources.length)return;
    const oak=p.model.endsWith('oak-tree'),r=seed(738+Math.round(77*p.at[0])+17*(+opts.seed||0));
    const out=leaves(group,r,'Layered leaf sprays',true,!hedge);
    const proxy=new T.MeshBasicMaterial({visible:false,userData:{fieldwork:true}});
    group.updateMatrixWorld(true);
    const bb=new T.Box3(),v=new V(),s=new V();
    if(hedge){
      for(let i=0;i<167;i++){
        const x=4*r()-2,z=.73+r()*.56;
        out.leaf(x,.384+r()*.131,z,.36,.34,[0x676025,0x4d5325,0x9f6329,0x695527][i%4],.77+r()*.42);
      }
    }
    for(const m of sources) {
      if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
      bb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
      bb.getCenter(v);bb.getSize(s).multiplyScalar(.45);
      const material=m.material;
      const tint=material.color || new T.Color(0x526732);
      // Keep each original mesh as a bounds and picking proxy, including after
      // the bush is parted. The new foliage never changes the collision hull.
      m.material=proxy;
      for(const ch of m.children)if(ch.userData.hull)ch.visible=false;
      const count=hedge?48:sources.length>20?18:34;
      for(let j=0;j<count;j++){
        const b=r()*TAU,h=r()*2-1,d=Math.sqrt(1-h*h)*(.52+r()*.42);
        const dx=d*Math.cos(b),dz=d*Math.sin(b);
        const k=(.69+.56*r())*(.91+h*.21);
        const col=oak&&r()<.42?[0xe1a039,0xb3581e,0xae742b,0xedb74a][Math.floor(r()*4)]:tint;
        const size=(s.x+s.z)*(.32+r()*.31);
        out.leaf(v.x+dx*s.x,v.y+s.y*h*.79,v.z+dz*s.z,size,size*.97,col,k*1.35,b+.5,.44+r()*.9,dx,.68+h*.65,dz);
      }
    }
    out.finish();
    const crown=group.children[group.children.length-1];
    crown.userData.noMeasure=true;
    // Photographs use the leaves themselves, while navigation still uses the proxies.
    crown.userData.portrait=true;
  }

  function pavilion(group,b,roof,wall) {
    const [x,z,X,Z]=b.rect,h=b.h,over=b.overhang??.35;
    const ox=(X+x)/2,oz=(Z+z)/2,span=(X-x)/2+over;
    const r=seed(233),m=relief(group,'Cut limestone, copper and cast iron',true);
    const {box,line}=m, metal=0x32443f, copper=0x88704c, gilt=0xca9954;
    // Darker moss at the bottom courses, a lifted cold edge on irregular slates.
    const sx=roof.map.image.getContext('2d'),w=sx.canvas.width,d=sx.canvas.height;
    for(let i=0;i<124;i++){
      const a=w*r(),b=d*(1-r()**3);
      pool(sx,a,b,9+r()*40,2+r()*20,i%3?'#273a33a6':'#8277448c',-.27);
      for(let j=0;j<10;j++){
        sx.fillStyle=j%4?'#2e362ef5':'#b6ad818a';
        sx.fillRect(a+(r()-.5)*32,b+r()*10,.5+r()*4,r()*2);
      }
    }
    roof.map.needsUpdate=true;roof.color.setHex(0x838f98);
    roof.specular.setHex(0x242c36);roof.shininess=24;
    roof.bumpMap=roof.map;roof.bumpScale=.038;
    const wx=wall.image.getContext('2d');
    pool(wx,wall.image.width*1.525/(X-x),183,175,206,'#2519138c');
    wall.needsUpdate=true;
    // Rolled zinc hips, folded seams and a finial on each end of the ridge.
    for(const side of [-1,1]){
      const z0=oz+side*((Z-z)/2+over-span);
      for(const sign of [-1,1]){
        const ax=ox+sign*span,bz=z0+side*span;
        line(ax,h,bz,ox,h+b.roofH,z0,.088,metal);
        for(let j=0;j<13;j++){
          const t=(j+.25)/13,e=t+.012;
          line(ax-sign*span*t,h+b.roofH*t,bz-side*span*t,ax-sign*span*e,h+b.roofH*e,bz-side*span*e,.108,j%4?0x58615e:copper);
        }
      }
      const Y=h+b.roofH;
      line(ox,Y,z0,ox,Y+.49,z0,.045,metal);
      for(const [dy,wide] of [[.01,.119],[.09,.087],[.27,.073],[.4,.039]])
        line(ox,Y+dy,z0,ox,Y+dy+.067,z0,wide,copper);
      box(ox,h-.092,z0+side*span,X-x+over*2+.12,.114,.113,metal);
      box(ox,h-.033,z0+side*(span+.046),X-x+over*2+.12,.022,.05,0x827c66);
      box(ox+side*span,h-.09,oz,.113,.114,Z-z+2*over,metal);
      for(let u=x;u<X;u+=.48) box(u,h-.095,z0+side*(span+.055),.034,.134,.045,copper);
    }
    // A segmental pediment above a solid door. There must be no extra
    // openings in the facade of the locked room.
    const door=7.85;
    for(let i=-6;i<=6;i++){
      const a=.167*i,co=Math.cos(a),si=Math.sin(a);
      box(door+si*.812,2.067+co*.812,Z+.109,.128,i===0?.378:.236,i===0?.254:.167,i===0?0xdfc297:0xb7a78c,-a,0,.86+.13*r());
      box(door+si*.971,2.067+co*.971,Z+.105,.157,.05,.223,0xcbba99,-a);
      box(door+si*.70,2.067+co*.70,Z+.098,.12,.052,.174,0x6d5b4a,-a);
    }
    for(const [y,width,height,deep,col] of [[2.454,1.69,.068,.256,0xab9b81],[2.516,1.53,.053,.21,0xd5c39d],[2.33,1.44,.047,.17,0x938264]])
      box(door,y,Z+.084,width,height,deep,col);
    for(const dir of [-1,1]){
      const a=door+dir*.58;
      for(let j=0;j<6;j++)box(a,.265+j*.339,Z+.094,.182,.326,.088,0xb4a994,0,0,.86+r()*.2);
      for(const y of [.58,2.21,2.27]) box(a,y,Z+.122,.254,.053,.17,0x90846c);
      const u=door+dir*.915;
      for(const offset of [-1,1])for(const dz of [-1,1]){
        line(u+offset*.108,1.765,10.76+dz*.107,u+offset*.108,2.13,10.76+dz*.107,.019,metal);
        line(u+offset*.139,2.17,10.76+dz*.135,u,2.31,10.76,.027,metal);
      }
      line(u,2.27,10.76,u,2.39,10.76,.04,copper);
      line(u,1.66,10.76,u,1.76,10.76,.043,copper);
      for(const y of [1.81,2.099])box(u,y,10.873,.235,.014,.018,copper);
    }
    for(const y of [.95,1.55]){
      for(const dir of [-1,1]){
        box(door+.314*dir,y,Z+.088,.023,.487,.033,0x697259);
        box(door,y+.242*dir,Z+.088,.621,.023,.033,0x697259);
      }
    }
    box(door,1.533,Z+.12,.115,.115,.05,gilt,PI/4);
    box(door,1.533,Z+.16,.075,.075,.045,0x8c643a,PI/4);
    for(const [x1,z1] of b.chimneys){
      for(let j=0;j<14;j++){
        const y=h+b.roofH+.79-j*.167;
        for(let k=0;k<2;k++)box(x1-.15+.30*k,y,z1+.246,.29,.15,.041,0x9c5030,0,0,.64+.41*r());
      }
      for(const dir of [-1,1]){
        const a=x1+.147*dir,base=h+b.roofH+1.16;
        line(a,base,z1,a,base+.358,z1,.128,0x9d5333);
        line(a,base+.345,z1,a,base+.446,z1,.123,0x5f4034);
        line(a,base+.44,z1,a,base+.46,z1,.085,0x221912);
      }
    }
    for(const [y,len,thick,depth] of [[.846,1.58,.095,.231],[2.52,1.68,.105,.201],[2.614,1.76,.071,.246]])
      box(x-depth/2,y,7.22,depth,thick,len,0xaf9c7e);
    for(const dir of [-1,1]){
      box(x-.075,.75,7.22+dir*.55,.14,.137,.15,0x897b69);
      box(x-.044,1.68,7.22+dir*.728,.092,1.55,.126,0xcfc3a7);
    }
    line(x-.135,.15,9.86,x-.135,3.62,9.86,.068,metal);
    line(x-.135,3.62,9.86,x-.359,3.83,9.86,.061,metal);
    for(const y of [.16,.65,1.87,3.55])line(x-.135,y,9.86,x-.135,y+.063,9.86,.092,copper);
    m.finish();

    // Virginia creeper climbs the corner, frames the entrance and overtakes
    // the original trellis. All ivy hangs off the masonry when it fades.
    const ivy=leaves(group,r,'Virginia creeper',false);
    for(let i=0;i<152;i++){
      const z=2+r()*8.2;
      const amount=z>6.49&&z<8.04?.5:1.89;
      ivy.leaf(x-.119,3.66-r()**3*amount,z,.394,.445,
        [0x6e7333,0x784721,0x475b2e][i%3],1.34,-1.47,.11,-1,.48,.1);
    }
    for(const [a,y,z0,num,drift] of [[6.47,3.68,10.644,11,.08],[9.69,3.69,10.676,13,.48],[11.06,3.7,10.68,8,.42],[13.86,3.73,10.60,12,.13]]){
      for(let i=0;i<num;i++){
        const u=a+(r()-.5)*drift*2,h=.18+r()**2*2.51;
        for(let v=0;v<h;v+=.086){
          ivy.leaf(u+Math.sin(v*6+i)*.088,y-v,z0+r()*.13,.247,.278,
            [0x4a6134,0x8b8634,0x6e3024,0xae5429,0x31462c][i%5],1.25+r()*.52,(r()-.5)*1.2,.3,0,.37,1);
        }
      }
    }
    for(let i=0;i<160;i++)ivy.leaf(9.51+r()*1.91,.52+r()*2,10.83,.26,.245,
      i%5?0x4b652d:0xad5829,.68+r(),r()-.55,.23,0,.5,1);
    ivy.finish();
  }

  // Earth and gravel share one colour map. Composite in ground coordinates so
  // paths receive sunlight, tree shadows and footprints in the same order.
  function lane(rm,group,floor) {
    const [W,D]=rm.size,mat=floor.material,x=mat.map.image.getContext('2d');
    const a=x.canvas.width/W,b=x.canvas.height/D,r=seed(68472);
    const wet=mat.specularMap?.image.getContext('2d');
    group.traverse(o=>{
      if(o.geometry?.type==='PlaneGeometry'&&o.position.y===.003&&o.material?.opacity===.68)o.visible=false;
    });
    mat.color.setHex(0xeae4dd);
    x.save();x.scale(a,b);
    x.fillStyle='#88664630';x.fillRect(0,0,W,D);
    if(wet){wet.save();wet.scale(wet.canvas.width/W,wet.canvas.height/D)}
    for(const [u,v,w,h] of [[5.4,5.4,.61,.35],[3.75,8.7,1.15,.62],[6.5,11.69,.58,.29],
      [9.33,13.85,.71,.34],[3.4,11.56,.64,.36],[4.53,14.38,.66,.24],[12.24,12.6,.59,.44],[2.38,4.76,.55,.24]]){
      x.save();x.translate(u,v);
      x.beginPath();
      for(let i=0;i<74;i++){
        const t=i*TAU/74,rho=.85+r()*.17+.117*Math.sin(t*5)+Math.sin(t*9)*.073;
        x.lineTo(Math.cos(t)*w*rho+Math.sin(t)*w*.28,Math.sin(t)*h*rho);
      }
      x.closePath();x.lineWidth=.062;x.strokeStyle='#302319bb';x.stroke();
      x.lineWidth=.018;x.strokeStyle='#907a56';x.stroke();x.clip();
      const light=x.createLinearGradient(0,-h,0,h);
      light.addColorStop(0,'#1a2120cc');light.addColorStop(.62,'#9caeafa3');light.addColorStop(1,'#716a5177');
      x.fillStyle=light;x.fillRect(-w*2,-h*2,4*w,4*h);
      for(let j=0;j<7;j++){
        x.beginPath();x.moveTo((r()-.6)*w*2,h);x.lineTo((r()-.5)*w*2,-h);
        x.strokeStyle='#1b251f6b';x.lineWidth=.012+r()*.035;x.stroke();
      }
      for(let j=0;j<65;j++){
        const px=w*(r()-.5)*2,pz=h*(r()-.5)*2;
        if(j<26)pool(x,px,pz,.041+r()*.18,.036+r()*.1,'#101e18c9');
        else {x.fillStyle=j%2?'#eadacb77':'#171b1585';x.fillRect(px,pz,.018+r()*.16,.013)}
      }
      x.restore();
      if(wet) pool(wet,u,v,w*1.35,h*1.35,'#fffffff0');
    }
    // One continuous Y-shaped path, shouldered with compacted stones.
    const stone=relief(group,'Worn kerbstones');
    for(const ctx of [x,wet])if(ctx){
      ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(7.85,10.98);ctx.quadraticCurveTo(7.76,12.88,7.94,15.65);
      ctx.moveTo(7.82,13.35);ctx.bezierCurveTo(5.62,13.34,4.31,13.53,5.48,10.69);
      for(const [width,col] of [[1.63,'#3c301d8a'],[1.48,'#877359'],[1.22,'#9c8b71'],[.96,'#a69478']]){
        ctx.lineWidth=width;ctx.strokeStyle=ctx===wet?'#000':col;ctx.stroke();
      }
    }
    for(let j=0;j<5300;j++){
      const branch=j%2, t=r(),falloff=(r()-.5)*1.72;
      const u=branch?7.85+.11*t*t+falloff:7.82*(1-t)**3+3*5.62*t*(1-t)**2+3*4.31*t*t*(1-t)+5.48*t**3+falloff*Math.sin(t*PI*.65);
      const v=branch?10.91+4.25*t:13.35*(1-t)**3+3*13.34*t*(1-t)**2+3*13.53*t*t*(1-t)+10.69*t**3+falloff*Math.cos(t*PI*.65);
      const size=.01+r()**3*.044;
      x.fillStyle=['#4e3c2e87','#d8bf997d','#968264a0','#463827ac','#d6c29dbc'][j%5];
      x.beginPath();x.ellipse(u,v,size,size*.74,r()*PI,0,TAU);x.fill();
      if(j%4===0){x.fillStyle='#f8e9b886';x.fillRect(u-size*.6,v,size,.009)}
    }
    for(const sign of [-1,1])for(let i=0;i<16;i++){
      const v=11.24+i*.255;
      if(sign<0&&v>12.5&&v<14.22)continue;
      const u=7.84+sign*.773+.095*((v-11)/4)**2;
      stone.box(u,.011,v,.123,.049+r()*.02,.235,0x958369,0,r()*.23-.14,.62+r()*.39);
      pool(x,u,v,.184,.327,'#181407b3');
    }
    for(const [u,v] of [[5.83,8.7],[4.65,5.35],[9.6,12.4]])pool(x,u,v,.75,1.73,'#98734952',u>8?1.4:u<5?-.69:0);
    // Pockets of ferns and litter in the lee of the low wall.
    const plants=leaves(group,r,'Bracken and leaf litter',false);
    for(let i=0;i<310;i++){
      const u=r()*14,v=r()*15;
      if(u>6.18&&v<10.97||u>=3.96&&v>9.19&&u<10.7||u>2.9&&u<6.24&&v<9.58)continue;
      pool(x,u,v,.25+r()*.6,.26+r()*.4,'#4653209e');
      for(let j=0;j<5;j++){
        const q=.18+r()*.32;
        plants.leaf(u+r()*.37,q*.23,v+r()*.32,q,q,j%3?0x66702f:0xb08c35,.73+r()*.39);
      }
    }
    for(let i=0;i<28;i++){
      const u=3.2+r()*7,v=10.81+r()*4;
      if(u>4.14&&u<8.93 || u>=8.93&&v<13.75)continue;
      for(let j=0;j<12;j++) {
        const angle=j*2.4,u1=u+Math.cos(angle)*.19,v1=v+Math.sin(angle)*.19;
        plants.leaf(u1,.077,v1,.2,.326,0x828841,.8+r()*.54,angle,.53);
      }
    }
    for(let i=0;i<820;i++){
      const u=r()*14,v=r()*15;
      if((u>6.33&&v<10.5)||(v<=10.3&&u>=3.4))continue;
      x.save();x.translate(u,v);x.rotate(r()*TAU);x.scale(.52+r()*.66,.59+r()*.73);
      x.fillStyle='#25180a7c';x.fillRect(-.072,-.018,.12,.057);
      x.fillStyle=['#9e601d','#c68b27','#8c5022','#6d5d24','#da9944'][i%5];
      x.beginPath();x.moveTo(-.1,0);x.lineTo(-.028,-.03);x.lineTo(.02,-.047);x.lineTo(.067,-.015);
      x.lineTo(.08,.024);x.lineTo(0,.046);x.closePath();x.fill();
      x.fillStyle='#e5b465a1';x.fillRect(-.1,0,.17,.009);x.restore();
    }
    x.restore();mat.map.needsUpdate=true;
    if(wet){wet.restore();mat.specularMap.needsUpdate=true}
    park(group,plants,stone,r);
    plants.finish();stone.finish();
  }

  function park(group,plants,stone,r) {
    const floor=paint(512,512);
    floor.fillStyle='#23332c';floor.fillRect(0,0,512,512);
    for(let i=0;i<164;i++)pool(floor,r()*512,r()*512,8+r()*45,9+r()*47,i%2?'#121921cf':'#7460349f');
    for(let i=0;i<3200;i++){
      const u=512*r(),v=512*r();
      floor.fillStyle=['#b9934761','#9f582c6d','#392f2080','#141a18a7'][i%4];
      floor.beginPath();floor.ellipse(u,v,1+r()*4,1+r()*1.78,r()*PI,0,TAU);floor.fill();
    }
    const tex=map(floor);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(8,8);
    const ground=new T.Mesh(new T.PlaneGeometry(48,48),new T.MeshLambertMaterial({map:tex,userData:{fieldwork:true}}));
    ground.rotation.x=-PI/2;ground.position.set(7,-.011,7.5);ground.receiveShadow=true;group.add(ground);
    // Beyond the gravel path a low retaining wall and a cast iron rail.
    const {box,line}=stone,iron=0x273234;
    for(let i=-24;i<48;i++){
      const a=.48*i;
      for(let j=0;j<3;j++)box(a+.24*(j%2),.022,15.174+.338*j,.467,.074,.332,0x8b7961,0,0,.67+.29*r());
      box(a,.116,16.17,.475,.228,.31,0x685748,0,0,.72+r()*.24);
      box(a,.25,16.17,.473,.06,.356,0x918168);
      for(const u of [a-.12,a+.12]){
        box(u,.537,16.17,.025,.536,.025,iron);
        box(u,.802,16.17,.067,.067,.05,0x7d6944,PI/4);
      }
      if(i%5===0){
        box(a,.421,16.17,.343,.814,.416,0x776754);
        box(a,.86,16.17,.435,.093,.498,0x978671);
        box(a,.951,16.17,.324,.089,.349,0x726048);
        line(a,.996,16.17,a,1.159,16.17,.109,iron);
      }
      for(let j=0;j<28;j++){
        const u=a+r()*.51,v=16.56+r()*4.35;
        const size=.41+r()*1.19;
        plants.leaf(u,.23+r()*.49,v,size,size,[0x4e622f,0x485a35,0x735028,0x29391e][j%4],(.61+r()*.38)*(1-(v-16.4)*.113));
      }
      for(let j=0;j<2;j++){
        const u=a+r(),z=-1-r()*4,h=2.7+r()*4;
        line(u,0,z,u-.4,h,z,.165,0x423829);
        for(let k=0;k<10;k++) {
          const size=1.46+r()*2;
          plants.leaf(u+(r()-.5)*2,h+r()*1.82,z-.11,size,size,[0x354332,0x886230,0x3d4e2e][k%3],.87);
        }
      }
      for(const side of [-1,1])for(let k=0;k<8;k++){
        const size=.71+r()*1.42;
        plants.leaf(7+side*(7.53+r()*2.9),.14+r()*.57,a,size,size,0x516133,.64+r()*.49);
      }
    }
    for(const y of [.364,.696])box(5,y,16.17,34.46,.031,.045,iron);
  }

  function cornice(rm,group,H,fp) {
    if(H<2.2)return;
    const [W,D]=rm.size,cut=fp?null:rm.cut||'s';
    const industrial=/갱도|갱내|권양장|막장|펌프장|기관고|지하|광산|공장|터널|창고|발전실|석탄|차고|다락/.test(rm.title);
    const formal=/무도|저택|호텔|서재|응접|사무실|사주실|경의 방|거실|부인|객실|살롱|서양관|식당|현관|노란 방/.test(rm.title);
    const frame=relief(group,'Perimeter joinery');
    const dark=industrial?0x343232:0x473329,trim=industrial?0x796a59:formal?0xc7b18b:0x886849;
    for(const [side,x,z,len] of [['n',W/2,0,W],['e',W,D/2,D],['s',W/2,D,W],['w',0,D/2,D]]){
      if(cut===side)continue;
      const along=side==='n'||side==='s',direction=side==='n'||side==='w'?1:-1;
      function rail(y,h,d,col,width=len,off=0) {
        const k=direction*d*.5;
        frame.box(x+(along?off:k),y,z+(along?k:off),along?width:d,h,along?d:width,col);
      }
      rail(H-.061,.074,.106,dark);rail(H-.096,.028,.094,trim);
      rail(H-.14,.062,.043,dark);rail(H-.163,.03,.062,trim);
      if(formal) rail(H-.185,.015,.054,0x856539);
      if((formal||industrial)&&len<22){
        const n=Math.round(len/(industrial?.71:.168));
        for(let i=0;i<n;i++)rail(H-.131,.049,.074,trim,.066,len*((i+.5)/n-.5));
      }
    }
    frame.finish();
  }

  // Period surfaces are painted onto the existing room maps. A finish prop,
  // inscription or clue always renders in front of these layers.
  function styleOf(rm){
    const title=rm.title||'';
    if(/박물관|진열실|미술관/.test(title))return 'museum';
    if(rm.theme==='03-koki'||/갱도|갱내|권양장|막장|펌프장|기관고|지하실|광산|공장|터널|창고|발전실|석탄|차고|기계실/.test(title))return 'steel';
    if(/병실|병동|실험|해부|연구실|세면|욕실|치료|부엌|주방|진료/.test(title))return 'glaze';
    if(/다락|천장 위|여관|툇마루|다다미|안방|다실|일본|일식|오두막|신사|행랑|불당|다다미/.test(title))return 'cedar';
    if(/무도|저택|호텔|서재|응접|사무실|사주실|경의 방|거실|부인|객실|살롱|서양관|식당|현관|침실|홀|갤러리|양실/.test(title))return 'silk';
    return 'wood';
  }
  const tones=['583d2d','794531','693749','384852','30504a','384c40','734a34','265354','665238','354960',
               '335160','693b55','843834','4d3857','762e40','3b4d49','705440','285045','4a4b6a','385b55'];

  function panel(x,a,y,w,h,shade,gold) {
    for(const [inset,col,weight] of [[0,'#21130e78',2],[2,gold,1.6],[5,shade,1],[7,'#120f1157',1]]){
      x.strokeStyle=col;x.lineWidth=weight;
      x.strokeRect(a+inset,y+inset,w-2*inset,h-2*inset);
    }
  }
  // Leaf-and-dart border. Japanese gallery bays instead use a gilded fan.
  function frieze(x,width,y,height,spacing,col,gilt,fan) {
    const n=Math.max(2,Math.min(80,Math.round(width/spacing))),pitch=width/n;
    x.fillStyle=col;x.fillRect(0,y,width,height);
    for(const [v,c,h] of [[y,'#150f0bb5',2],[y+2,gilt,1],[y+height-3,gilt,1],[y+height-2,'#0a090a85',2]]){
      x.fillStyle=c;x.fillRect(0,v,width,h);
    }
    for(let j=0;j<n;j++){
      x.save();x.translate((j+.5)*pitch,y+height*.5);x.scale(pitch,height);
      x.fillStyle=gilt;
      if(fan) {
        for(let i=-3;i<=3;i++){
          x.save();x.translate(0,.26);x.rotate(i*.34);x.beginPath();
          x.moveTo(-.008,0);x.lineTo(-.064,-.51);x.quadraticCurveTo(0,-.58,.064,-.51);
          x.lineTo(.008,0);x.fill();x.restore();
        }
      } else {
        for(const dir of [-1,1]){
          x.save();x.scale(dir,1);x.beginPath();x.moveTo(0,.32);
          x.bezierCurveTo(.16,-.14,.37,.19,.47,-.16);
          x.bezierCurveTo(.13,-.22,.13,-.03,0,.32);x.fill();x.restore();
        }
        x.beginPath();x.moveTo(0,.1);x.lineTo(-.075,-.14);x.lineTo(0,-.34);x.lineTo(.075,-.14);x.fill();
      }
      x.restore();
    }
  }

  function wall(rm,texture,len,H,side) {
    const style=styleOf(rm),k=parseInt(rm.theme)||0,steel=style==='steel',silk=style==='silk';
    const x=texture.image.getContext('2d'),{width:w,height:h}=x.canvas;
    const r=seed((k+1)*773+Math.round(len*71)+side.charCodeAt(0));
    const color='#'+(tones[k]||tones[0]),gold='#edc785aa';
    const bay=(pitch)=>w/Math.max(1,Math.round(len/pitch));
    const band=(v,size,tint)=>{x.fillStyle=tint;x.fillRect(0,h*v,w,h*size)};
    if(H<1.8)return;
    x.save();
    if(steel){
      // Tide marks at the footing, iron oxide below each seam and cold
      // vertical seepage catching the mine lamps.
      for(let i=0;i<128;i++){
        const u=w*r(),v=h*r(),t=r()**2;
        pool(x,u,v,1+r()*13,h*(.07+t*.32),i%4?'#25191550':'#a55b324e');
        if(i%4===0){
          x.fillStyle='#c5d2c439';x.fillRect(u,v,.5+r(),12+r()*h*.36);
        }
      }
      for(let i=0;i<52;i++)pool(x,w*r(),h,2+r()*42,r()*h*.32,'#0f1b1cc9');
      const step=bay(1.54);
      for(let u=0;u<w-1;u+=step)for(const y of [h*.2,h*.79]){
        const a=step*.27,b=12;
        x.fillStyle='#141d1dcf';x.fillRect(u,y-b*.5,a,b*1.8);
        x.fillStyle='#968069a0';x.fillRect(u,y-b*.5,a,1.6);
        for(const shift of [.24,.76])for(const v of [y-1,y+10]){
          x.fillStyle='#0d0e0f';x.beginPath();x.arc(u+a*shift,v,2.4,0,TAU);x.fill();
          x.fillStyle='#ebbf7baf';x.fillRect(u+a*shift-1.2,v-1.6,2,1.5);
          pool(x,u+a*shift,v+7,3,11+r()*36,'#ab512b73');
        }
      }
    }else if(style==='glaze'){
      // Enamel dado and hairline crazing between glazed ceramic tiles.
      const cap=1-Math.min(.39,1.24/H),unit=bay(.28);
      frieze(x,w,cap*h-13,18,unit,'#254649bc','#f4d6a5be',false);
      band(cap-.055,.007,'#17363088');band(cap+.031,.009,'#f2e6c7a8');
      for(let j=0;j<54;j++)pool(x,w*r(),h*(cap+r()*(1-cap)),r()*unit,r()*18,'#cee5d431');
      const step=bay(.98);
      for(let u=0;u<w-1;u+=step)panel(x,u+3,h*.135,step-6,h*(cap-.215),'#60736d6e','#fff6d374');
      frieze(x,w,h*.067,18,bay(.22),'#29474483','#ffebbd97',false);
    }else if(style==='museum'){
      const step=bay(2.56);
      band(.12,.37,'#254b4acd');
      for(let u=0;u<w-1;u+=step){
        panel(x,u+3,h*.139,step-6,h*.334,'#704a2e8c','#f9d087c8');
        pool(x,u+step*.5,h*.27,step*.52,h*.22,'#b2d1cc67');
        for(let i=0;i<3;i++) {
          x.strokeStyle=i%2?'#160d0790':'#ffcf7bd2';x.lineWidth=1;
          x.beginPath();x.arc(u+step/2,.31*h,step*(.195+i*.016),0,TAU);x.stroke();
        }
        x.save();x.translate(u+step/2,.31*h);x.fillStyle='#f9d499ad';
        for(let j=0;j<14;j++) {
          x.beginPath();x.ellipse(0,step*.095,step*.017,step*.082,0,0,TAU);x.fill();x.rotate(TAU/14);
        }
        x.restore();
      }
      frieze(x,w,h*.474,22,bay(.49),'#39271eee','#ffd789d5',true);
      // The only source is the south clerestory. Keep the pendant lamps dark.
      if(side==='n')for(const cx of [2.5,6,9.5]){
        const px=cx*w/len;
        pool(x,px,h*.45,1.96*w/len,h*.58,'#d9ecfe88',.12);
        for(let i=-1;i<=1;i++){
          x.fillStyle='#d3edff22';x.fillRect(px+(i-.46)*w/len*.48,h*.16,.42*w/len,h*.37);
        }
      }
    }else if(style==='cedar'){
      const pitch=bay(.93);
      for(let u=0;u<w-.1;u+=pitch){
        x.fillStyle='#39251795';x.fillRect(u,0,pitch*.071,h);
        x.fillStyle='#e2be825d';x.fillRect(u+1,0,1.6,h);
        for(let j=0;j<10;j++)pool(x,u+r()*pitch,h*r(),r()*4,.24*h,'#3821091e');
      }
      band(.162,.034,'#352114a5');band(.193,.003,'#f4d6a69a');
      for(let u=0;u<w;u+=pitch*.2){
        x.fillStyle='#30201587';x.fillRect(u,h*.064,2.1,h*.1);
      }
    }else {
      const cap=1-Math.min(.39,.89/H),pitch=bay(silk?1.37:1.11);
      for(let u=0;u<w-1;u+=pitch){
        panel(x,u+5,h*.147,pitch-10,h*(cap-.18),color+'86',silk?gold:'#ebd4b464');
        if(!silk)continue;
        for(const side of [-1,1])for(const end of [-1,1]){
          x.save();x.translate(u+pitch*.5+side*(pitch*.5-16),end===1?h*(cap-.033)-11:h*.147+11);
          x.scale(-side,-end);x.strokeStyle='#daba7fa3';x.lineWidth=1.35;
          x.beginPath();x.moveTo(0,28);x.bezierCurveTo(0,-4,18,20,17,5);x.quadraticCurveTo(14,-3,8,5);x.stroke();
          x.restore();
        }
      }
      if(silk||H>2.48)frieze(x,w,h*.067,17,bay(.27),color+'ab',silk?gold:'#e0c39e7f',false);
      band(cap-.015,.014,'#1f100c8d');band(cap-.009,.004,'#dfb57699');
    }
    // Raking illumination and corner shadows vary with the existing practicals.
    const [W,D]=rm.size;
    for(const l of rm.lights||[]){
      if(l.if)continue;
      const [u,y,v]=l.at,distance={n:v,s:D-v,e:W-u,w:u}[side];
      if(distance>1.7)continue;
      const px={n:u,s:W-u,e:v,w:D-v}[side]*w/len;
      pool(x,px,h*(1-y/H),w/len*1.56,h/H*1.8,steel?'#efb06283':'#f9e6b450');
    }
    const grad=x.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,'#160f139e');grad.addColorStop(.18,'#0e0d1100');
    grad.addColorStop(.76,'#18101700');grad.addColorStop(1,'#160c0b6e');
    x.fillStyle=grad;x.fillRect(0,0,w,h);x.restore();texture.needsUpdate=true;
  }

  // Short partition walls are visible from both sides and have exposed ends.
  function partition(rm,original,L,H) {
    const glaze=styleOf(rm)==='glaze',x=paint(Math.max(80,Math.min(512,Math.round(225*L))),256);
    const {width:w,height:h}=x.canvas,r=seed(Math.round(L*113));
    x.drawImage(original.image,0,0,w,h);
    const cols=Math.max(1,Math.round(L/(glaze?.211:.65))),rows=glaze?Math.max(2,Math.round(H/.154)):1;
    const pitch=w/cols,tile=(h-42)/rows;
    if(glaze){
      x.fillStyle='#80978d68';x.fillRect(0,0,w,h);
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
        const a=i*pitch,b=24+tile*j;
        x.fillStyle=r()>.5?'#f5ecd135':'#5c85752f';x.fillRect(a,b,pitch,tile);
        x.strokeStyle='#13281c87';x.lineWidth=1.8;x.strokeRect(a,b,pitch,tile);
        x.fillStyle='#f7f8dfce';x.fillRect(a+2,b+2,pitch-4,1.8);x.fillRect(a+2,b+2,1.8,tile-3);
        pool(x,a+pitch*.43,b+tile*.31,pitch*.54,tile*.38,'#ffffff75');
      }
      frieze(x,w,0,24,pitch,'#254944','#f0d5a4ca',false);
    }else{
      x.fillStyle='#49281838';x.fillRect(0,0,w,h);
      for(let i=0;i<cols;i++)panel(x,i*pitch+5,17,pitch-10,h-48,'#332112af','#e6c98e7d');
      x.fillStyle='#2613098e';x.fillRect(0,0,w,13);
      x.fillStyle='#e8bf8687';x.fillRect(0,11,w,2);
    }
    x.fillStyle='#251a15ad';x.fillRect(0,h-19,w,19);x.fillStyle='#ceb88a97';x.fillRect(0,h-18,w,2);
    return map(x);
  }

  // All water on the rail bed shares a single specular mask.
  function railbed(rm,group,floor) {
    const rails=(rm.props||[]).filter(p=>p.model==='rail-straight'&&!p.if);
    const mat=floor.material;
    if(!rails.length||!mat?.isMeshPhongMaterial||!mat.map||rm.voids?.length)return;
    const x=mat.map.image.getContext('2d'),[W,D]=rm.size,r=seed(Math.round(W*D*723));
    const spec=paint(512,512),stone=relief(group,'Scattered coal and oxidised spikes');
    spec.fillStyle='#080808';spec.fillRect(0,0,512,512);spec.scale(512/W,512/D);
    x.save();x.scale(x.canvas.width/W,x.canvas.height/D);
    x.fillStyle='#11151940';x.fillRect(0,0,W,D);
    for(const [i,p] of rails.slice(0,54).entries()){
      const [u,v]=p.at,angle=-(p.rot||0)*PI/180;
      for(const c of [x,spec]){c.save();c.translate(u,v);c.rotate(angle)}
      pool(x,0,0,1.19,2.5,'#0a1013b5');
      if(!p.opts?.twisted)for(let j=0;j<4;j++){
        const z=j*.5-.75;
        pool(x,0,z,.83,.192,'#080808e9');
        x.fillStyle='#0f0f0ddd';x.fillRect(-.45,z-.085,.90,.17);
      }
      for(let j=0;j<195;j++){
        const side=j%2?1:-1,a=side*(.27+r()**1.7*.93),z=r()*2-1;
        const s=.009+r()**3*.064;
        x.fillStyle='#100f10da';x.fillRect(a-s,z-s*.42,s*2,s);
        x.fillStyle=['#383635','#20222a','#464740','#393434','#29262a'][j%5];
        x.beginPath();x.moveTo(a-s,z);x.lineTo(a-s*.43,z-s*.82);x.lineTo(a+s*.42,z-s*.69);
        x.lineTo(a+s,z);x.lineTo(a,z+s*.33);x.fill();
        x.fillStyle='#d1bea164';x.fillRect(a-.39*s,z-.65*s,s*.7,s*.2);
        if(j<14&&i<24&&Math.abs(a)>.45)stone.box(u+a*Math.cos(angle)-z*Math.sin(angle),.011,v+z*Math.cos(angle)+a*Math.sin(angle),s+.025,s*.85,s*1.66,0x292935,r()*.73,r()*TAU);
      }
      if(!p.opts?.twisted&&i%3!==1){
        const a=i%2?-.84:.82,b=r()*.42-.22;
        const edge=new Path2D();
        for(let j=0;j<62;j++){
          const t=j*TAU/62,d=.87+r()*.17+.12*Math.cos(t*9)+.19*Math.sin(t*5);
          edge.lineTo(a+.54*Math.cos(t)*d+.15*Math.sin(t),b+.83*Math.sin(t)*d);
        }
        edge.closePath();spec.fillStyle='#ededed';spec.fill(edge);
        x.lineWidth=.047;x.strokeStyle='#0a0f10d9';x.stroke(edge);
        x.lineWidth=.013;x.strokeStyle='#89745394';x.stroke(edge);
        x.save();x.clip(edge);x.fillStyle='#172124cc';x.fill(edge);
        pool(x,a,b,.54,.88,'#899c9d98');
        for(let j=0;j<58;j++){
          const y=b+(r()-.5)*1.38;
          x.fillStyle=j%3?'#161d2382':'#b7c9ca95';x.fillRect(a+(r()-.5)*.73,y,.031+r()*.37,.005+r()*.011);
        }
        for(const sign of [-1,1]){
          const t=a+.19*sign;
          x.strokeStyle='#0e1619b1';x.lineWidth=.036;x.beginPath();x.moveTo(t,b-.8);x.lineTo(t+.18,b+.85);x.stroke();
        }
        if(i%2){
          pool(x,a,b,.079,.72,'#ffbf63c9');
          for(let j=0;j<23;j++){
            x.fillStyle='#ffd99798';x.fillRect(a-.03+r()*.035,b+(r()-.5)*.87,.014+r()*.082,.009);
          }
        }
        for(let j=0;j<3;j++){
          x.beginPath();x.strokeStyle='#c2d5d478';x.lineWidth=.008;
          x.ellipse(a-.108,b-.25,.081+.054*j,.065+.047*j,0,.14*j,4.26+j*.6);x.stroke();
        }
        x.restore();
      }
      x.restore();spec.restore();
    }
    x.restore();mat.map.needsUpdate=true;mat.specularMap?.dispose();
    mat.specularMap=map(spec);mat.shininess=21;mat.specular.setHex(0xa4b5b6);stone.finish();
  }

  function rafters(rm,group,H,fp){
    if(!fp||H<2.22)return;
    const [W,D]=rm.size,style=styleOf(rm),steel=style==='steel',wood=style==='cedar';
    if(!steel&&!wood&&style!=='glaze'&&style!=='silk')return;
    if(!steel&&!wood&&H<2.89)return;
    const frame=relief(group,'Ceiling beams and brackets'),{box,line}=frame;
    const along=W>D,length=along?D:W,depth=along?W:D;
    const n=Math.min(13,Math.max(2,Math.round(depth/(steel?2.48:wood?1.43:2.64))));
    const tint=steel?0x3e4444:wood?0x54382b:style==='glaze'?0x7a7869:0x6c5037;
    const edge=steel?0x796c56:wood?0x8d6945:0xc7ad78;
    const beam=(v,h,w,l,col)=>box(along?v:W/2,h,along?D/2:v,along?w:length,l,along?length:w,col);
    for(let j=1;j<n;j++){
      const v=j*depth/n;
      beam(v,H-.081,.133,.16,tint);beam(v,H-.164,.173,.023,edge);
      beam(v,H-.176,.126,.017,tint);
      if(steel||wood){
        for(const end of [-1,1]){
          const a=length/2+end*(length/2-.063),b=a-end*.65;
          const A=along?[v,H-.71,a]:[a,H-.71,v],B=along?[v,H-.138,b]:[b,H-.138,v];
          line(...A,...B,.061,tint);
          box(A[0],H-.425,A[2],.145,.659,.145,tint);
          for(const y of [H-.68,H-.224])box(A[0],y,A[2],.176,.065,.176,edge);
        }
      }
    }
    if(steel){
      for(const side of [-1,1]) {
        const a=W/2+side*(W/2-.11);
        line(a,H-.284,0,a,H-.284,D,.067,0x5c4938);
        for(let i=.51;i<D;i+=1.47)box(a,H-.289,i,.156,.147,.058,0x766249);
      }
      if(H>3.2){
        for(let t=0;t<2;t++){
          const y=H-.38-t*.078;
          let v=y;
          for(let k=1;k<=28;k++){
            const cy=y-Math.sin(PI*k/28)*(.63+t*.25);
            line(W*(k-1)/28,v,.23,W*k/28,cy,.23,.021,0x1c1b1a);v=cy;
          }
        }
      }
    }
    frame.finish();
  }

  function gallery(rm,group,floor){
    const mat=floor.material;
    if(!mat?.map||!mat.isMeshPhongMaterial)return;
    const x=mat.map.image.getContext('2d'),[W,D]=rm.size;
    x.save();x.scale(x.canvas.width/W,x.canvas.height/D);
    const frame=relief(group,'Mahogany pilasters and gallery brass'),{box}=frame;
    for(const p of rm.props||[]) {
      const [u,v]=p.at;
      if(p.model==='museum-window'){
        x.save();x.translate(u,v-.04);
        const g=x.createLinearGradient(0,-.35,0,-7.51);
        g.addColorStop(0,'#b9d9f36d');g.addColorStop(.53,'#d7e9f659');g.addColorStop(1,'#eef6ff00');
        x.fillStyle=g;
        for(let j=-1;j<=1;j++)for(let i=0;i<4;i++)x.fillRect(j*.45-.204,-i*1.73-.3,.41,-1.67);
        x.restore();
      }
      if(p.model==='museum-center-case'){
        x.save();x.translate(u,v);
        for(const [a,line,col] of [[1.83,.19,'#1c2022ac'],[1.92,.014,'#edc583'],[1.75,.021,'#dcc49e'],[1.39,.04,'#493328']]){
          x.beginPath();x.strokeStyle=col;x.lineWidth=line;x.arc(0,0,a,0,TAU);x.stroke();
        }
        for(let i=0;i<64;i++){
          x.rotate(TAU/64);x.fillStyle=i%4?'#c69e5a':'#f8dca4';
          x.beginPath();x.moveTo(-.055,1.83);x.lineTo(0,1.78);x.lineTo(.055,1.83);x.lineTo(0,1.88);x.fill();
        }
        x.restore();
      }
    }
    for(const a of [1.51,4.88,7.12,10.49]){
      box(a,2.79,.09,.173,5.58,.177,0x59382a);
      for(const t of [-1,1])box(a+t*.059,2.79,.188,.022,5.58,.022,0xa37842);
      for(const y of [.23,2.74,2.81,5.49])box(a,y,.146,.279,.073,.291,0xb19462);
    }
    for(const y of [2.835,3.146])box(W/2,y,.09,W,.064,.179,0x915e3d);
    frame.finish();x.restore();mat.map.needsUpdate=true;
    mat.specular.setHex(0x393531);mat.shininess=28;
  }

  // The prop library shares solid swatches across chapters. Give large
  // unpainted surfaces room-local finishes, including replacement states.
  // Decals, letters, indicators, portraits, clothing and glass are left alone.
  function finishes(rm){
    const stock=new Map(),sheets=new Map(),theme=parseInt(rm.theme,10)||0;
    const place=styleOf(rm),cool=place==='steel'||place==='glaze';
    const dye=new T.Color('#'+tones[theme]),dusty=rm.outdoor||place==='steel';
    const identity=Array.from(rm.title||'').reduce((n,c)=>Math.imul(n,33)^c.charCodeAt(0),theme+9173);
    function paintSurface(kind){
      if(sheets.has(kind))return sheets.get(kind);
      const n=kind==='oak'||kind==='upright'?512:256,x=paint(n,n),r=seed(identity+kind.length*7);
      x.fillStyle='#f6f4f0';x.fillRect(0,0,n,n);
      if(kind==='oak'||kind==='upright'){
        if(kind==='upright'){x.translate(n,0);x.rotate(PI/2)}
        // Grain bends around two small knots; edge polish follows the cut.
        const knots=[[.17+r()*.19,.14+r()*.24],[.61+r()*.26,.59+r()*.28]];
        for(let i=-12;i<n+12;i+=.52+r()*.52){
          x.lineWidth=.42+1.78*r();
          x.strokeStyle=i%6<1?'#fff7d591':r()<.65?'#40221138':'#7e542719';
          const u0=r()<.3?r()*n:0,len=n*(.13+r()*1.55);
          x.beginPath();
          for(let u=u0;u<=Math.min(n+4,u0+len);u+=4){
            let v=i+Math.sin(.02*u+.09*i)*2.45+Math.sin(u*.047+i*.023)*1.28+r()*.6;
            for(const [a,b] of knots){
              const du=(u-a*n)/51,dv=(v-b*n)/16;
              v+=dv*17*Math.exp(-(du*du+dv*dv));
            }
            x.lineTo(u,v);
          }
          x.stroke();
        }
        for(const [a,b] of knots)pool(x,a*n,b*n,19,4,'#3318048e',-.11);
      }else if(kind==='cloth'){
        for(let i=1;i<n;i+=3){
          x.fillStyle='#54363036';x.fillRect(i,0,.82,n);x.fillRect(0,i,n,.74);
          x.fillStyle='#fffacccc';x.fillRect(i+1,0,.9,n);
        }
        for(let i=0;i<n;i+=14)pool(x,i,139,12,232,'#50332737',.04);
      }else{
        for(let i=0;i<142;i++){
          const l=.8+r()*25;
          pool(x,r()*n,r()*n,l,l*(kind==='brass'?.46:.91),i%3?'#4733251c':'#31493932',r()*TAU);
        }
        if(kind==='brass'||kind==='iron')for(let i=0;i<490;i++){
          x.fillStyle=i%3?'#25191542':'#fff8e6ab';x.fillRect(r()*n,r()*n,r()*47,.28+.51*r());
        }
      }
      for(let j=0;j<4;j++){
        const shade=x.createLinearGradient(0,0,0,n*.17);
        shade.addColorStop(0,'#24150b96');shade.addColorStop(.055,'#f6dd9e89');
        shade.addColorStop(.12,'#4a2e1c43');shade.addColorStop(1,'#4a2e1c00');
        x.fillStyle=shade;x.fillRect(0,0,n,n*.17);
        for(let i=0;i<(dusty?159:75);i++){
          x.fillStyle=i%3?'#5c321952':'#fff1c89d';x.fillRect(r()*n,r()**3*9,1+r()*7,.55+r());
        }
        x.translate(n,0);x.rotate(PI/2);
      }
      const t=map(x);sheets.set(kind,t);return t;
    }
    // Width and height select the grain direction in the model's local frame.
    const size=new V();
    function apply(root,p){
      const id=p.model.split(':').pop();
      const joinery=/(desk|draw|bench|chair|table|door|shelf|case|cabinet|chest|cupboard|wardrobe|frame|stair|window|crate|rail|clock|fence|trunk|gate|stove|sofa|piano|organ|stand|pillar|post|altar|curtain|counter|ladder|dresser|ward|lattice|plank|platform|book|screen|shutter|tansu|lounge|radio-set|band-dan|pipe|column|cart|beam|bed|rack|hatch|mantel|stool|mirror|bunk|locker|boat|panel|sconce|machine|pump|fountain|stone|statue|timber|brick|balcony|bamboo|shrine|fireplace)/.test(id);
      const fittings=/(oshii?re|zabuton|futon|buton|shoji|fusuma|tokonoma|hibachi|fuzukue|tsukue|zakue|chabudai|honbako|hondana|hashira|engawa|mado|iriguchi|saobuchi|dokei|shinkabe|denchu|dansu|byobu|dana|tana|koushido|yotaku|butsudan|tokowaki|genkan|kaidan|yaneura|ishigaki|ishidoro|yatai|omote|kinko|(-|^)isu|(-|^)doa|(-|^)dai)/.test(id);
      const joseon=/(teibeul|chaeksang|uija|jang$|jang-|ot-jang|deulchang|panmun|chimdae|meorimat-tak|jwasang|bulsang|seokgo-sang|golmok-dam|ondol-bang|cheungcheungdae|sulsang|yang-gwan|anbang|choga|ssarimun|namdaemun|jeoncha|nanggan|sigye|gwedo)/.test(id);
      const structures=/(tenjo-ura|koya-bari|tsurigi-ne|terrace-front|pavement|street-lamp|diving-tower|cream-stall|onigawara|dobei-wall|well-grove|old-well|gallery-deck|lantern-room|lucarne-tunnel|coach-bay|box-seat|pigsty|pig-trough|hon-dote|hon-yama)/.test(id);
      const machine=/rail|radio|stove|pump|machine|sconce|clock|iron|pipe|gate|beam|locker|hatch|winch|lamp-apparatus|elevator-soe|jeondeung|deungjan|street-lamp|tamjodeung|gwedo|nanggan|kinko/.test(id);
      const stone=/stone|plinth|fountain|statue|pillar|column|brick|ishigaki|ishidoro|rock|boulder|well-bottom|old-well|lighthouse-tower|bubuam|bawi|byeorang|cave-|pavement|seokgo-sang|golmok-dam/.test(id);
      if(p.finish||!(joinery||fittings||joseon||structures||machine||stone))return;
      const soft=/chair|sofa|bed|curtain|lounge|band-dan|zabuton|buton|futon|(-|^)isu|uija|chimdae/.test(id);
      root.traverse(m=>{
        const src=m.material,g=m.geometry;
        if(!m.isMesh||m.isSkinnedMesh||m.userData.hull||m.userData.canopy||m.userData.npcShared||!src?.isMeshToonMaterial||src.map||src.transparent||src.alphaMap||src.opacity<1||src.visible===false||src.emissive?.getHex()||src.vertexColors||src.side!==T.FrontSide||!g?.attributes?.uv)return;
        if(!g.boundingBox)g.computeBoundingBox();
        g.boundingBox.getSize(size);
        const long=Math.max(size.x,size.y,size.z);
        if(long<.12||Math.min(size.x,size.y,size.z)<.009)return;
        const {r,g:green,b}=src.color,hi=Math.max(r,green,b),lo=Math.min(r,green,b);
        const wood=r>green*1.1&&green>b*1.06,painted=green>r&&green>b;
        let kind;
        const blanket=id==='guest-bed'&&src.color.getHex()===0x7a6e5e;
        if(soft&&(blanket||(r>green*1.65&&b>green*.67)||green>r*1.28||b>r*1.24||lo>.62||/buton|futon/.test(id)))kind='cloth';
        else if(wood&&r>.52&&green>.27&&r<green*1.39&&green>b*1.56&&long<.45)kind='brass';
        else if(stone&&hi-lo<.24)kind='stone';
        else if(machine&&hi-lo<.095&&hi<.56)kind='iron';
        else if((wood||painted)&&lo>.038&&hi<.86)kind=size.y>size.x*1.28?'upright':'oak';
        else return;
        const key=kind+'-'+src.color.getHex();
        if(!stock.has(key)){
          const metal=kind==='brass'||kind==='iron',matte=kind==='cloth'||kind==='stone';
          const tex=paintSurface(kind);
          const color=src.color.clone();
          const neutral=(.28*r+.60*green+.12*b);
          const grey=new T.Color(neutral,neutral,neutral);
          color.lerp(grey,metal?.05:painted?.085:cool?.19:.13);
          color.lerp(dye,.047);
          const mtl=new T.MeshPhongMaterial({color,map:tex,specular:metal?0x605442:matte?0x060605:0x20170f,
            shininess:metal?54:matte?8:32,userData:{studio:true,surface:kind}});
          stock.set(key,mtl);
        }
        m.material=stock.get(key);
      });
    }
    function dispose(){
      for(const m of stock.values())m.dispose();
      for(const t of sheets.values())t.dispose();
      stock.clear();sheets.clear();
    }
    return {apply,dispose};
  }

  function dress(rm,group,floor,scene,H,fp){
    if(rm.theme==='13-kokushikan'&&rm.title==='앞뜰과 분수'){
      const stone=relief(group,'Carved dripstones and rain chains');
      const {box,line}=stone;
      const rand=seed(1301);
      for(const u of [1.6,14.4,16.6]){
        for(const side of [-1,1]){
          const px=u+side*.858;
          for(let i=0;i<12;i++){
            box(px,.63+i*.327,2.449,.137,.317,.099,0x706960,0,0,.72+rand()*.31);
            box(px-side*.043,.63+i*.327,2.506,.019,.312,.022,0xa79b79);
          }
          for(const y of [.54,4.17])box(px,y,2.50,.212,.095,.17,0x968768);
          line(px,4.21,2.492,u,4.86,2.492,.067,0x84795f);
          line(px,4.28,2.48,u,4.93,2.48,.034,0xa59978);
        }
        for(const [y,m,d] of [[.485,1.95,.246],[.39,1.79,.153],[4.18,1.93,.16]]){
          box(u,y,2.467,m,.07,d,0x8e8067);
          box(u,y+.032,2.475,m+.018,.021,d+.018,0xb4a88e);
        }
        for(let i=0;i<22;i++){
          const t=(i-10.5)*.075;
          line(u+t,.36,2.54,u+t+.015*rand(),.35-rand()*.176,2.54,.008+rand()*.009,0x535139);
        }
      }
      for(const px of [12.04,17.82]){
        box(px,4.58,2.47,.11,9.03,.105,0x413c36);
        for(let y=.29;y<9;y+=1.39)box(px,y,2.486,.174,.07,.142,0x947450);
        box(px,.11,2.572,.136,.12,.24,0x544539);
      }
      stone.finish();
    }
    if(garden(rm)){
      scene.fog=new T.Fog(0x9caca8,15,30);
      lane(rm,group,floor);
    } else if(!rm.outdoor) {
      cornice(rm,group,H,fp);
      rafters(rm,group,H,fp);
      if(rm.theme==='03-koki')railbed(rm,group,floor);
      if(rm.theme==='04-injuu'&&rm.title==='박물관 진열실')gallery(rm,group,floor);
    }
    const mat=floor.material;
    if(mat?.isMeshPhongMaterial&&mat.map&&['earth','gravel','boards','tile'].includes(rm.floorStyle)){
      mat.bumpMap=mat.map;
      mat.bumpScale=rm.floorStyle==='boards'?.014:rm.floorStyle==='tile'?.009:.023;
    }
  }
  return {garden,pavilion,foliage,dress,wall,partition,verge,finishes};
})();
