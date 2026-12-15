// First-person finishes. All distances are room local, all generated assets
// belong to a single room. Never attach scenery to a clickable hierarchy.
G.Scenery192 = (() => {
  const T=THREE, tau=2*Math.PI;
  let active=null;
  function random(key){
    let v=2733;
    for(const c of key)v=Math.imul(v^c.charCodeAt(0),16777619);
    return ()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296;
  }
  function own(o){active.assets.add(o);return o}
  function canvas(w,h){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    return c.getContext('2d');
  }
  function surface(x,tile=false){
    const t=own(new T.CanvasTexture(x.canvas));
    if(tile)t.wrapS=t.wrapT=T.RepeatWrapping;
    t.anisotropy=4;
    return t;
  }
  function add(g,m,name){
    const o=new T.Mesh(own(g),own(m));
    o.name=name;o.userData.noPick=o.userData.noMeasure=true;
    o.raycast=()=>{};
    active.group.add(o);return o;
  }
  function clear(){
    const b=active;
    if(!b)return;
    active=null;
    b.group.parent?.remove(b.group);
    for(const [o,original] of b.swaps)o.material=original;
    for(const a of b.assets){
      a.dispose();
      // A renderer can retain the previous frame's object list until the
      // next draw. Drop the private canvas backing store immediately.
      if(a.isTexture&&a.image?.getContext)a.image.width=a.image.height=1;
    }
    b.swaps.clear();b.assets.clear();
  }
  // Ordinary depth-tested triangles share one draw per finish.
  function batch(){
    const pos=[],color=[],uv=[],idx=[];
    function quad(a,b,c,d,low,high=low,s=0,t=0,u=1,v=1){
      const i=pos.length/3;
      pos.push(...a,...b,...c,...d);
      color.push(...low,...low,...high,...high);
      uv.push(s,t,u,t,u,v,s,v);
      idx.push(i,i+1,i+2,i,i+2,i+3);
    }
    function flush(m,name){
      if(!pos.length){m.dispose();return}
      const g=new T.BufferGeometry();
      for(const [k,data,n] of [['position',pos,3],['color',color,3],['uv',uv,2]])
        g.setAttribute(k,new T.Float32BufferAttribute(data,n));
      g.setIndex(idx);if(m.isMeshLambertMaterial)g.computeVertexNormals();
      m.vertexColors=true;m.side=T.DoubleSide;
      return add(g,m,name);
    }
    return {quad,flush};
  }
  const rgb=(hex,k=1)=>[(hex>>16)*k/255,((hex>>8)&255)*k/255,(hex&255)*k/255];
  function cloud(x,a,b,u,v,color){
    x.save();x.translate(a,b);x.scale(u,v);
    const g=x.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
    x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore();
  }
  function path(x,pts,col){
    x.beginPath();for(const [a,b] of pts)x.lineTo(a,b);x.closePath();x.fillStyle=col;x.fill();
  }
  function stroke(x,a,b,u,v,w,c){
    x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(u,v);x.stroke();
  }
  // Position the horizon according to the story. "outside" also includes
  // a fog-bound lantern room, a steamer pier and an elevated city rooftop.
  function habitat(key){
    if(key.startsWith('10.'))return 'cape';
    if(key==='4.7')return 'river';
    if(['7.5','7.10'].includes(key))return 'beach';
    if(['15.1','15.2','15.12'].includes(key))return 'rail';
    if(['6.4','8.0','11.1','14.3','14.15','16.2','16.6','16.8','17.2','17.7'].includes(key))return 'street';
    if(key==='14.18')return 'roof';
    if(['14.14','12.8','12.7'].includes(key))return 'bluff';
    if(key==='9.3')return 'snow';
    if(key.startsWith('1.'))return 'oak';
    if(['15.3','15.6','18.0','18.7','7.11'].includes(key))return 'pine';
    return 'grove';
  }
  // Colours below are in the same space as Space.skyTex. The top of the
  // panorama dissolves into that sky. Weather changes reuse the same canvas.
  const weather={
    day:['#bed0da','#efe6d0','#a2afb1','#8c9c94','#65786c','#455645','#414a40','#333d36','#d1c7a2'],
    dusk:['#765c7e','#ebab85','#b7827a','#875f66','#56475a','#313443','#47353d','#2f2936','#edb980'],
    night:['#121b31','#303c53','#263149','#1b273a','#141e30','#0a121e','#121827','#0b111a','#a28c67']
  };
  function skyline(rm,scene,sky,key,kind,W,D){
    const w=2048,h=384,x=canvas(w,h),map=surface(x);
    const sea=['cape','beach','river'].includes(kind),elevated=kind==='roof';
    const urban=['rail','street','roof','river'].includes(kind);
    const rad=65,scale=tau*rad/w;
    const obj=add(new T.CylinderGeometry(rad,rad,h*scale,96,1,true),
      new T.MeshBasicMaterial({map,side:T.BackSide,fog:false,transparent:true,depthWrite:false}),'Distant ridges');
    obj.renderOrder=-12;obj.position.set(W*.5,scale*(302-h/2),D*.5);
    let previous=null;
    function draw(mode){
      const p=weather[mode],r=random('sky'+key);
      x.clearRect(0,0,w,h);
      const grd=x.createLinearGradient(0,0,0,302);
      grd.addColorStop(0,p[0]+'00');grd.addColorStop(.36,p[0]+'7b');
      grd.addColorStop(.91,p[1]);grd.addColorStop(1,p[2]);
      x.fillStyle=grd;x.fillRect(0,0,w,h);
      function wrap(u,span,paint){
        paint(u);if(u<span)paint(u+w);if(u>w-span)paint(u-w);
      }
      for(let i=0;i<38;i++){
        const a=r()*w,b=88+r()*171,L=55+r()*127;
        for(let j=0;j<10;j++){
          const v=(a+(r()-.5)*L+w)%w,y=b+r()*21,l=L*(.32+r()*.42),q=1+r()*9;
          wrap(v,l,z=>cloud(x,z,y,l,q,j%3?p[1]+'26':p[2]+'30'));
        }
      }
      // Harmonics wrap the join even at the low grazing angle from a dock.
      for(let j=0;j<3;j++){
        const phase=r()*tau,amp=sea?14:kind==='bluff'||kind==='pine'?78:42;
        x.fillStyle=p[j+2];x.beginPath();x.moveTo(0,h);
        for(let i=0;i<=w;i+=2){
          const t=(i%w)*tau/w;
          const a=1+.39*Math.sin(t*5+phase)+.25*Math.sin(t*9+phase)+.12*Math.sin(t*18)+.035*Math.sin(t*43);
          const y=302-amp*a*(1-j*.26)+(i%w?r():0)*3+(sea?10:0);
          x.lineTo(i,y);
        }
        x.lineTo(w,h);x.fill();
      }
      if(urban){
        const base=kind==='river'?305:elevated?344:320;
        for(let row=0;row<2;row++){
          for(let a=-8;a<w;){
            const width=12+r()*(kind==='rail'?69:38),b=base-(row?20:39)-r()*(elevated?81:36);
            const roof=kind==='rail'||elevated||key==='6.4'||key==='14.15';
            x.fillStyle=p[4+row];x.fillRect(a,b,width,h-b);
            x.fillStyle=p[5+row];x.fillRect(a,b,width*.33,h-b);
            if(roof){
              x.fillStyle=p[7];x.fillRect(a-1,b-2,width+2,3);
              if(r()<.39)x.fillRect(a+4,b-10,3,10);
              if(kind==='rail'&&r()<.34){
                x.fillRect(a+6,b-40,5,40);x.fillRect(a+5,b-40,7,2);
              }
            }else{
              path(x,[[a-4,b],[a+width*.28,b-10],[a+width*.8,b-10],[a+width+4,b],[a,b+2]],p[7]);
              stroke(x,a-4,b-1,a+width+4,b-1,.8,p[3]);
            }
            for(let y=b+6;y<base;y+=10)for(let u=a+3;u<a+width-3;u+=6){
              x.fillStyle=r()<(mode==='day'?.015:.09)?p[8]+'a0':p[7]+'b9';x.fillRect(u,y,2.8,4);
            }
            a+=width-1;
          }
        }
      }
      if(!sea&&!elevated){
        for(let j=0;j<2;j++){
          const col=kind==='snow'?p[2+j]:p[4+j];
          for(let i=0;i<w;i+=3){
            const f=.54+.32*Math.cos(tau*i/w*9+j*2)+.14*Math.cos(tau*i/w*17);
            const top=306-(urban?27:kind==='bluff'?17:64)*f*(j?.58:1)-r()*10;
            const a=2+r()*5;
            wrap(i,a+1,u=>{
              x.fillStyle=col;x.fillRect(u-a*.7,top,a*1.4,h-top);
              if(kind==='pine')path(x,[[u-a,top+6],[u,top-a*2.4],[u+a,top+6]],col);
              else{x.beginPath();x.arc(u,top,a,0,tau);x.fill()}
            });
          }
        }
      }
      if(sea)cloud(x,w*.5,299,w*.55,10,p[1]+'63');
      if(!sea&&!elevated){
        for(let i=0;i<2200;i++){
          const u=w*r(),a=r()*1.3+.3,t=276+r()*26;
          x.fillStyle=i%2?p[7]+'27':p[3]+'2e';
          x.fillRect(u,t,a,311-t);
        }
        const g=x.createLinearGradient(0,253,0,303);
        g.addColorStop(0,p[2]+'00');g.addColorStop(1,p[2]+'80');
        x.fillStyle=g;x.fillRect(0,253,w,56);
      }
      map.needsUpdate=true;
    }
    obj.onBeforeRender=()=>{
      if(previous===sky?.material.map)return;
      previous=sky?.material.map;
      const bg=scene.background?.getHex?.();
      draw(bg===0x6f95bd?'day':bg===0x3b3760?'dusk':bg?'night':weather[rm.mood]?rm.mood:'night');
    };
  }

  // A single cutout atlas. Branches divide into overlapping tufts, with
  // different outer contours for a conifer, a bare crown and broad leaves.
  function boughs(kind,key){
    const x=canvas(1024,512),r=random('twig'+key),fir=kind==='pine',bare=kind==='snow';
    x.lineCap='round';
    for(let k=0;k<4;k++){
      x.save();x.translate(k*256,0);x.beginPath();x.rect(2,2,252,508);x.clip();
      function fork(a,b,c,d,level){
        const v=(a+c)/2+(r()-.5)*20,w=(b+d)/2;
        const tint=level<1?'#83847b':'#525049';
        stroke(x,a,b,v,w,.62+level*1.13,tint);
        stroke(x,v,w,c,d,.63+level*.85,tint);
        if(level){
          for(let i=0;i<3;i++){
            const du=(i-1)*level*(4+r()*10);
            fork(c,d,Math.min(214,Math.max(42,c+du)),d-level*(12+r()*14),level-1);
          }
        }else if(!bare){
          for(let j=0;j<57;j++){
            const vx=c+(r()+r()-1)*34,vy=d+(r()+r()-1)*53;
            x.fillStyle=['#64645c','#76776a','#858573','#949583','#aaa990','#c2bfa3','#ded9b0'][Math.min(6,Math.max(0,Math.round((d-vy)*.074+r()*4)))];
            x.beginPath();x.ellipse(vx,vy,1+r()*4,2+r()*7,r()*3,0,tau);x.fill();
          }
        }
      }
      if(fir){
        stroke(x,128,510,130,45,5,'#564f46');
        for(let j=0;j<25;j++){
          const h=57+j*17;
          for(const s of [-1,1]){
            const side=s*(h*(.16+r()*.06)),drop=5+r()*29;
            stroke(x,128,h,128+side,h+drop,2,'#4d5742');
            for(let q=0;q<93;q++){
              const t=r(),a=128+side*t,b=h+drop*t-17*r();
              stroke(x,a,b,a+s*(3+6*r()),b-2-r()*15,.9+r()*2.2,
                  ['#505f52','#65745e','#8f957a','#acad93'][q%4]);
            }
          }
        }
      }else{
        stroke(x,128,511,127,392,4.3,'#554837');
        for(let j=0;j<5;j++)fork(128,413,71+j*27,211+(j-2)**2*21+r()*69,3);
        // The leaves taper in all directions before the atlas boundary.
        x.globalCompositeOperation='destination-in';
        const edge=x.createRadialGradient(128,193,52,128,193,126);
        edge.addColorStop(0,'#fff');edge.addColorStop(.76,'#ffffffbc');edge.addColorStop(1,'#ffffff00');
        x.translate(0,-116);x.scale(1,1.73);
        x.fillStyle=edge;x.fillRect(0,0,256,400);
        x.setTransform(1,0,0,1,k*256,0);x.globalCompositeOperation='source-over';
        stroke(x,128,512,127,362,2.5,'#534c3a');
      }
      x.restore();
    }
    return surface(x);
  }
  function rim(W,D,cb){
    // Positive offsets go *outward*, including at corners.
    for(const [a,b,v,z,L] of [[0,0,1,0,W],[W,0,0,1,D],[W,D,-1,0,W],[0,D,0,-1,D]])
      cb(L,(u,h,t)=>[a+u*v+t*z,h,b+u*z-t*v]);
  }
  function woods(rm,W,D,key,kind){
    const r=random('root'+key),oak=kind==='oak',pine=kind==='pine',bare=kind==='snow';
    const tall=oak||pine,trees=batch(),brush=batch();
    const tones=oak?[0x8f905d,0xaa8e5c,0x728251,0x757e4c,0x926040]:
      pine?[0x477369,0x355f55,0x406156]:bare?[0x686766,0x60594c]:[0x697d47,0x607949,0x496951,0x546044];
    const map=boughs(kind,key);
    function limb(a,b,s,t){
      const shade=.8+r()*.26;
      for(let i=0;i<6;i++){
        const angle=tau*i/6;
        const v=(p,l,f)=>[p[0]+l*Math.cos(f),p[1],p[2]+l*Math.sin(f)];
        const tone=shade*(1+.32*Math.cos(angle+2));
        trees.quad(v(a,s,angle),v(a,s,angle+tau/6),v(b,t,angle+tau/6),v(b,t,angle),rgb(0x332f29,tone),rgb(0x5c5445,tone));
      }
    }
    function crown([x,y,z],width,h,a,tint,light){
      const s=Math.floor(r()*4)*.25,dx=width*.5*Math.cos(a),dz=width*.5*Math.sin(a);
      const off=(r()-.5)*width*.13;
      brush.quad([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx+off,y+h,z+dz],[x-dx+off,y+h,z-dz],
        rgb(tint,.65*light),rgb(tint,1.65*light),s,0,s+.25,1);
    }
    rim(W,D,(L,at)=>{
      // A deep stand and a broken near edge, both well clear of the room.
      for(let row=0;row<2;row++){
        for(let u=-1.5+r()*2;u<L+2;u+=.95+r()*(row?4.85:2.6)){
          const dist=row?3.7+r()*2.85:7.8+r()*6.2;
          const foot=at(u,-.08,dist),mid=at(u+r()*.45-.2,0,dist+r()-.5);
          const h=(tall?5.6:3.7)*(1+r()*.72)*(row?.85:1.18);
          mid[1]=h*(pine?.15:.23+r()*.18);
          const rad=(.011+r()*.014)*h;
          const tone=tones[Math.floor(r()*tones.length)],shade=row?1:.87;
          limb(foot,mid,rad*1.27,rad*.75);
          for(let i=0;i<(pine?1:3);i++){
            const a=i*2.12+r()*2,d=i?(.09+r()*.1)*h:.025*h;
            const upper=[mid[0]+Math.cos(a)*d,h*(pine?.73:i?.42+r()*.16:.56+r()*.12),mid[2]+Math.sin(a)*d];
            const knot=mid.map((a,k)=>.4*a+.6*upper[k]+(r()-.5)*rad*1.64);
            limb(mid,knot,rad*(i?.56:.88),rad*.44);
            limb(knot,upper,rad*.44,rad*.25);
            const origin=pine?mid:upper;
            // Interlock the bough base and trunk even in the last mip level.
            const k=pine?.92:.43+r()*.29;
            for(let j=0;j<2;j++)crown(origin,h*(pine?.48:.61),h*k,a+j*1.45,tone,shade);
          }
        }
      }
      if(!bare)for(let u=-7;u<L+7;u+=.45+r()*.9){
        const p=at(u,-.56,9+r()*7.7);
        for(let i=0;i<2;i++)crown(p,4+r(),2.8+r()*3.1,1.5*i+r()*.4,tones[Math.floor(r()*tones.length)],.75);
      }
      if(!bare)for(let u=-1;u<L+1;u+=.49+r()*.55){
        const p=at(u,-.36,2.2+r()*2.9),h=.8+r()*1.6;
        for(let i=0;i<3;i++)crown(p,1.9,h,1.04*i+r()*.54,tones[Math.floor(r()*tones.length)],.69);
      }
    });
    trees.flush(new T.MeshBasicMaterial(),'Distant trunks');
    brush.flush(new T.MeshBasicMaterial({map,alphaTest:.38}),'Crown clusters');
  }
  // Replace bare exposed water beyond the deck, never the floor or pick map.
  function water(W,D,key,kind){
    const x=canvas(512,512),r=random('ripple'+key);
    x.fillStyle=kind==='cape'?'#304456':'#608694';x.fillRect(0,0,512,512);
    for(let i=0;i<2900;i++){
      const a=r()*512,b=r()*512,span=r()**2*69+3;
      const color=r()<.42?'#141e3080':r()<.92?'#839d9f64':'#d0d9cb77';
      const thickness=.35+r()**4*2;
      for(const u of [a,a-512]){
        x.beginPath();x.moveTo(u,b);x.quadraticCurveTo(u+span*.5,b-2,u+span,b+.25);
        x.strokeStyle=color;x.lineWidth=thickness;x.stroke();
      }
    }
    const map=surface(x,true),g=batch(),light=rgb(0xffffff),far=rgb(0xabb3b7);
    const high=key==='10.3'||key==='10.7';
    if(high){
      // Far below the parapet. The outer rings compress towards the fog
      // bank. Map wave crests across the line of sight in all directions.
      const x=W*.5,z=D*.5;
      const rings=[[0,-30,0,1.12],[18,-30,.86,1.21],[34,-30,1.65,1.13],
        [47,-25,2.49,1.04],[55,-17,3.56,1.01],[61,-9,4.88,1.08],[64,-.35,7.45,1.22]];
      for(let i=0;i<96;i++){
        const point=(j,[radius,y])=>[x+Math.cos(tau*j/96)*radius,y,z+Math.sin(tau*j/96)*radius];
        for(let k=1;k<rings.length;k++){
          const a=rings[k-1],b=rings[k];
          g.quad(point(i,a),point(i+1,a),point(i+1,b),point(i,b),
            rgb(0xe1eaef,a[3]),rgb(0xedf3ff,b[3]),i/8,a[2],(i+1)/8,b[2]);
        }
      }
    }else rim(W,D,(L,at)=>{
      const corners=[at(0,-.055,0),at(L,-.055,0),at(L+94,-.055,94),at(-94,-.055,94)];
      g.quad(...corners,light,far);
    });
    const m=g.flush(new T.MeshBasicMaterial({map}),'Water past the quay');
    const {position,uv}=m.geometry.attributes;
    if(!high)for(let i=0;i<uv.count;i++)uv.setXY(i,position.getX(i)/11,position.getZ(i)/9);
  }
  // Transition from authored floor to off-stage terrain. A skirt outside the
  // footprint follows the coastline unevenly, or darkens beneath the trees.
  function edge(env,key,kind){
    const {W,D,rm}=env;
    if(['river','roof'].includes(kind)||kind==='bluff'&&key!=='12.7'||key==='10.3'||key==='10.7')return;
    const sea=kind==='beach'||kind==='cape',snow=kind==='snow',street=kind==='street'||kind==='rail';
    const x=canvas(512,128),r=random(key+' margin'),g=batch();
    const soil=snow?'#bebec2':rm.floor||'#5a4435';
    const grad=x.createLinearGradient(0,0,0,128);
    grad.addColorStop(1,soil);grad.addColorStop(.63,sea?'#242d30':snow?'#a9b0b6':street?'#433d39':'#373624');
    grad.addColorStop(0,sea?'#709093':snow?'#a4acaf':street?'#363439':'#282b24');x.fillStyle=grad;x.fillRect(0,0,512,128);
    for(let i=0;i<1670;i++){
      const a=r()*512,b=r()*128;
      x.fillStyle=i%3?'#15161661':'#f9f3d938';
      if(b>7)x.fillRect(a,b,.4+4*r()**3,.4+2*r());
    }
    if(sea){
      for(let i=0;i<580;i++){
        const a=r()*512,b=29+10*Math.sin(tau*a/256)+5*Math.sin(tau*a/64)+r()*16;
        stroke(x,a,b,a+r()*12,b-r()*2,.5+2*r(),'#b7d3d88a');
      }
    }
    const mid=rgb(0xffffff,snow?1:street?1.1:1.35);
    const base=rgb(0xffffff,key==='1.1'?.39:rm.mood==='day'?.8:1);
    rim(W,D,(len,at)=>{
      const step=Math.ceil(len*3);
      let last;
      for(let i=0;i<=step;i++){
        const u=len*i/step;
        const [x,,z]=at(u,0,0);
        const beach=key==='7.5';
        const beachRun=1.36+.71*(1+Math.sin(.69*x+1.53*z))+z*(.89+.1*Math.cos(.91*x));
        const t=(sea?(kind==='cape'?.52:beach?beachRun:1.4+1.1*Math.sin(i/step*Math.PI)):4.5)
          +(i===0||i===step?0:(sea?.14:.6)*(Math.sin(i*.5)+r()));
        const pt=at(u+t*(2*i/step-1),sea?-.009:street?-.006:.055+.055*Math.sin(Math.PI*i/step),t);
        if(i){
          const before=u-len/step;
          g.quad(at(before,-.002,0),at(u,-.002,0),pt,last,base,sea?base:mid,before/4,0,u/4,1);
          if(!sea){
            const far=v=>at(v+76*(2*v/len-1),-.002,76);
            const haze=snow?rgb(0xf1f1f1):rgb(0xffffff,street?2.24:3);
            g.quad(last,pt,far(u),far(before),mid,haze,before/4,1,u/4,1);
          }
        }
        last=pt;
      }
    });
    const m=g.flush(new T.MeshBasicMaterial({map:surface(x,true),fog:false}),'Soil beyond boundary');
    m.material.map.wrapT=T.ClampToEdgeWrapping;
  }
  // Building masses off the playable street. Unlike the skyline these
  // have depth, cast-iron eaves, bay reveals and an oblique end wall.
  function blocks(W,D,key,kind){
    const rail=kind==='rail',roof=kind==='roof',g=batch(),r=random(key+' blocks');
    const c=canvas(512,512);
    c.fillStyle='#dad9d4';c.fillRect(0,0,512,512);
    for(let v=0;v<512;v+=16){
      c.fillStyle=v%32?'#4f444228':'#312f321b';c.fillRect(0,v,512,1.7);
      for(let u=v%32?15:0;u<512;u+=32)c.fillRect(u,v,.9,16);
    }
    for(let i=0;i<120;i++)cloud(c,r()*512,512*r(),18+r()*56,12+r()*83,i%3?'#827b6930':'#fff8ce43');
    for(const a of [34,158,282,406]){
      const b=rail?45:84,Q=rail?116:268;
      c.fillStyle='#766d68';c.fillRect(a-8,b-14,88,Q+54);
      c.fillStyle='#41474d';c.fillRect(a,b,72,Q);
      c.fillStyle='#6a767c';c.fillRect(a+5,b+7,67,Q-7);
      c.fillStyle='#242937';c.fillRect(a+1,b,71,14);
      c.fillStyle='#363f45';c.fillRect(a+34,b,4,Q);
      for(let y=b+48;y<b+Q;y+=67)c.fillRect(a,y,71,5);
      c.fillStyle='#ddd6bc';c.fillRect(a-11,b+Q,94,12);
    }
    c.fillStyle='#fff8e1';c.fillRect(0,0,512,8);
    c.fillStyle='#554f49';c.fillRect(0,8,512,28);
    c.fillStyle='#454c52';c.fillRect(0,492,512,20);
    const side=rgb(0x657075),dark=rgb(0x3b454b),tint=rgb(0x9ba5a0);
    rim(W,D,(len,at)=>{
      const far=roof?26:rail?16:11;
      for(let u=-far-2;u<len+far;){
        const width=(rail?12:6)+r()*7,depth=far+r()*5;
        const n=rail?1:1+Math.floor(r()*(roof?4:2)),height=(rail?4.2:2.9)*n;
        const y=roof?-4:-.04,v=u+width;
        const light=rgb([0x969690,0x878a84,0xaaa79e,0x9b9e9d][Math.floor(r()*4)]);
        g.quad(at(u,y,depth),at(v,y,depth),at(v,y+height,depth),at(u,y+height,depth),side,light,0,0,Math.round(width/5),n);
        for(const k of [u,v])
          g.quad(at(k,y,depth),at(k,y,depth+6),at(k,y+height,depth+6),at(k,y+height,depth),dark,side,0,0,1,n);
        const b=y+height,peak=b+(rail?1.2:.55+r());
        if(key==='14.15'){
          const lip=depth-1.32;
          g.quad(at(u,.03,lip),at(v,.03,lip),at(v,.03,depth),at(u,.03,depth),side,dark,0,.08,1,.09);
          g.quad(at(u,.01,depth-.04),at(v,.01,depth-.04),at(v,.46,depth-.04),at(u,.46,depth-.04),dark,side,0,.09,1,.13);
          for(const k of [u,v-.15]){
            g.quad(at(k,.1,depth-.07),at(k+.15,.1,depth-.07),at(k+.15,b,depth-.07),at(k,b,depth-.07),side,tint,0,0,.03,n);
            g.quad(at(k,b,depth),at(k,b,depth+2),at(k,peak,depth+1.8),at(k,peak,depth+1.45),side,side,0,0,.05,.2);
          }
        }
        g.quad(at(u-.3,b,depth-.46),at(v+.3,b,depth-.46),at(v,peak,depth+1.45),at(u,peak,depth+1.45),dark,side,0,.13,1,.14);
        if(!rail&&r()<.4)g.quad(at(v-1,b,depth+1),at(v-.38,b,depth+1),at(v-.38,peak+1,depth+1),at(v-1,peak+1,depth+1),side,tint,0,0,.04,1);
        u+=width+r()*(rail?4:.9);
      }
    });
    g.flush(new T.MeshBasicMaterial({map:surface(c,true)}),'Street beyond the yard');
  }
  function outdoors(env,key){
    const {rm,W,D,scene,sky}=env,kind=habitat(key);
    skyline(rm,scene,sky,key,kind,W,D);edge(env,key,kind);
    if(['oak','grove','snow','pine'].includes(kind)||key==='12.7')woods(rm,W,D,key,kind);
    if(['street','rail','roof'].includes(kind))blocks(W,D,key,kind);
    if(['cape','beach','river'].includes(kind)){
      // Preserve ray hits on the original walking plane. The opaque sand
      // continuation was only 8 mm below the water and could win the depth
      // test at grazing angles. Let the water alone write depth and colour.
      const outer=env.roomG.children.find(m=>m.userData.outer);
      if(outer){
        active.swaps.set(outer,outer.material);
        outer.material=own(outer.material.clone());
        outer.material.colorWrite=false;outer.material.depthWrite=false;
      }
      water(W,D,key,kind);
    }
    // Colour all background geometry from the same phase as the live sky.
    // There is no additional lamp, shadow map, or per-frame texture upload.
    for(const o of active.group.children){
      if(!o.isMesh||o.material.transparent)continue;
      let prev;
      o.onBeforeRender=()=>{
        if(prev===sky?.material.map)return;
        prev=sky?.material.map;
        const c=scene.background?.getHex?.();
        o.material.color.setHex(c===0x6f95bd?0xffffff:c===0x3b3760?0xc69583:kind==='cape'?0x8891a3:0x454e69);
      };
    }
  }

  // Horizontal profiles sit on the existing 25 mm skirting. Skip the part
  // of each wall occupied by a doorway or movable fitting, including jambs.
  function indoors({rm,roomG,entries,W,D,H,floorMesh},key){
    const r=random(key+' plaster'),trim=batch();
    const ceramic=/부엌|병실|복도|욕실|병동|연구실|진료|실험|주방/.test(rm.title);
    const iron=/갱내|폭약|터널|선로|기계실|지하|탄광|창고|권양|광산|기관고/.test(rm.title);
    const warm=!iron&&!ceramic;
    const fixed=entries.filter(e=>!e.p.if&&!e.p.take&&!e.p.finish&&!e.p.state&&!e.p.move&&e.box&&e.p.model!=='common:person');
    const windows=fixed.filter(e=>/window|(^|-)mado|shoji|changmun|deulchang/.test(e.p.model)&&!/table/.test(e.p.model));
    const lights=(rm.lights||[]).filter(l=>!l.if&&l.at?.length===3);
    const color=new T.Color(rm.skirting||0x443122),tint=iron?0x655e51:ceramic?0x746e62:color.getHex();
    const ceiling=roomG.children.find(m=>m.userData.wall&&m.geometry?.type==='PlaneGeometry');
    const boards=floorMesh?.material?.map;
    function paint(tex,fn){
      if(!tex?.image?.getContext)return;
      const x=tex.image.getContext('2d');
      x.save();fn(x,x.canvas.width,x.canvas.height);x.restore();tex.needsUpdate=true;
    }
    const projected=windows.map(e=>{
      const b=e.box,px=(b.min.x+b.max.x)/2,pz=(b.min.z+b.max.z)/2;
      const axis=Math.min(px,W-px)<Math.min(pz,D-pz)?'x':'z';
      return {px,pz,axis,span:Math.min(2.5,axis==='x'?b.max.z-b.min.z:b.max.x-b.min.x)};
    }).filter(v=>v.span>.35);
    paint(ceiling?.material.map,(x,w,h)=>{
      if(key==='1.2'){
        // Lime plaster between the existing transverse joists. Follow the
        // eaves and wall returns. No ceiling feature is made pickable.
        const rr=random('loft soffit');
        for(let j=0;j<430;j++)cloud(x,w*rr(),h*rr(),2+rr()*19,2+rr()*7,j%3?'#59433325':'#ffefcf66');
        const sx=w/W,sy=h/D;
        for(const [inset,thickness,tint] of [[.146,.076,'#35231262'],[.184,.036,'#fff9edda'],[.212,.013,'#73583da6'],[.251,.009,'#72503870']]){
          x.lineWidth=thickness*(sx+sy)*.5;
          x.strokeStyle=tint;x.strokeRect(inset*sx,inset*sy,w-2*inset*sx,h-2*inset*sy);
        }
        const g=x.createLinearGradient(0,0,w*.73,h*.47);
        g.addColorStop(0,'#fff1c454');g.addColorStop(1,'#5754473d');x.fillStyle=g;x.fillRect(0,0,w,h);
      }
      x.scale(w/W,h/D);
      // The ceiling plane is rotated +90° about X, so image top is south.
      for(const l of lights){
        const [u,y,v]=l.at,R=Math.max(.7,Math.min(2.5,H-y+1));
        cloud(x,u,D-v,R*1.35,R,'#ffddb973');
        cloud(x,u,D-v,R*.55,R*.5,'#fff3d967');
      }
      for(const {px,pz} of projected)cloud(x,px,D-pz,2.4,2.4,'#d7e2eb5b');
      for(let i=0;i<18;i++)cloud(x,W*r(),D*r(),.35+r()*1.7,.2+r()*.87,i%3?'#47332810':'#ffffef14');
      const v=x.createLinearGradient(0,0,W,D);
      v.addColorStop(0,'#2e23202c');v.addColorStop(.55,'#fbdfb513');v.addColorStop(1,'#2018124d');
      x.fillStyle=v;x.fillRect(0,0,W,D);
    });
    for(const m of roomG.children){
      if(!m.userData.wall||m.geometry?.type!=='BoxGeometry'||!m.material.map)continue;
      const {x,z}=m.position;
      const side=z<0?0:z>D?2:x>W?1:x<0?3:-1;
      if(side<0)continue;
      const len=side%2?D:W;
      // Coordinates follow BoxGeometry UVs as seen from inside the room.
      const along=(a,b)=>[a,D-b,W-a,b][side],depth=(a,b)=>[b,W-a,D-b,a][side];
      const point=(u,y,d)=>[[u,y,d],[W-d,y,D-u],[W-u,y,D-d],[d,y,u]][side];
      const near=[];
      for(const e of entries){
        if(!e.box||e.p.finish||e.p.model==='common:person')continue;
        const {min:a,max:b}=e.box;
        const gap=Math.min(depth(a.x,a.z),depth(b.x,b.z));
        if(gap>.106||gap<-.5||b.y<.035)continue;
        const s=along(a.x,a.z),t=along(b.x,b.z);
        near.push({a:Math.min(s,t),b:Math.max(s,t),low:a.y,high:b.y,fixed:fixed.includes(e)});
      }
      paint(m.material.map,(ctx,w,h)=>{
        ctx.scale(w/len,h/H);
        const shade=ctx.createLinearGradient(0,0,0,H);
        shade.addColorStop(0,'#110f0c80');shade.addColorStop(.12,'#19161520');shade.addColorStop(.39,'#fffce90e');
        shade.addColorStop(.76,'#130e0f0b');shade.addColorStop(1,'#100d135c');
        ctx.fillStyle=shade;ctx.fillRect(0,0,len,H);
        for(const l of lights){
          const [u,y,v]=l.at,d=depth(u,v);
          if(d>3)continue;
          ctx.globalAlpha=Math.min(1,1.05-d/3.2);
          cloud(ctx,along(u,v),H-y,1.92,1.6,'#ffcf9162');
          ctx.globalAlpha=1;
        }
        for(const {px,pz,span} of projected){
          if(depth(px,pz)<.42){
            cloud(ctx,along(px,pz),H*.45,span*1.3,1.8,'#cbdbe34a');
          }
        }
        for(const a of near){
          if(!a.fixed||a.b-a.a<.32||a.high-a.low<.24)continue;
          for(const u of [a.a,a.b]){
            const g=ctx.createLinearGradient(u-.115,0,u+.115,0);
            g.addColorStop(0,'#150e0c00');g.addColorStop(.53,'#130e134a');g.addColorStop(1,'#150e0c00');
            ctx.fillStyle=g;ctx.fillRect(u-.115,H-a.high,.23,a.high-a.low);
          }
        }
        // Filtered plaster mottling, no lettering, pictograms or hard-edged
        // stains which could read as a number in a small field of view.
        for(let j=0;j<58;j++)
          cloud(ctx,r()*len,r()*H,.05+r()*.63,.12+r()*.91,j%2?'#31282411':'#ffefdc14');
      });
      const gaps=near.filter(q=>q.low<.2).sort((a,b)=>a.a-b.a);
      let from=.045;
      for(const gap of gaps.concat({a:len,b:len})){
        const to=Math.min(len-.045,gap.a-.045);
        if(to-from>.13){
          // Cove, worn bead, foot. The original ink hull reaches 34 mm.
          const profile=[[.026,.16,.78],[.041,.148,1.63],[.043,.136,1.24],[.037,.117,.64],[.037,.042,.99],[.046,.028,1.23],[.046,.004,.5]];
          for(let j=1;j<profile.length;j++){
            const [a,b,k]=profile[j-1],[c,d,l]=profile[j];
            trim.quad(point(from,b,a),point(to,b,a),point(to,d,c),point(from,d,c),rgb(tint,k),rgb(tint,l));
          }
        }
        from=Math.max(from,gap.b+.045);
      }
    }
    trim.flush(new T.MeshLambertMaterial(),'Skirting profile');
    if(!rm.voids?.length&&boards?.image?.getContext){
      paint(boards,(x,w,h)=>{
        x.scale(w/W,h/D);
        for(const {px,pz,axis,span} of projected){
          const u=axis==='x'?(px<W/2?1:-1):0,v=axis==='z'?(pz<D/2?1:-1):0;
          x.save();x.translate(px,pz);x.rotate(Math.atan2(v,u));x.transform(1,.13,0,1,0,0);
          const shade=rm.mood==='day'&&!rm.moodBy?'#fff1be48':'#b3cfe920';
          cloud(x,.62,0,1.75,span*.82,shade);
          x.restore();
        }
        for(const l of lights){
          const [u,y,v]=l.at;
          cloud(x,u,v,Math.max(.65,y*.62),Math.max(.7,y*.8),warm?'#ffcf982d':'#efefff20');
        }
      });
    }
  }
  // Keep the authored outer contours, ink and object hierarchy. Stone
  // blocks with baked coordinates have no UVs, so project in metres along
  // the two tangent axes. Do not edit a material shared by another room.
  function surfaces({rm,roomG,entries},key){
    const stock=new Map(),r=random('surfaces'+key);
    function relief(kind){
      if(stock.has(kind))return stock.get(kind);
      const x=canvas(256,256),stone=kind==='stone',bark=kind==='bark';
      x.fillStyle=stone?'#e6e6e4':'#e5e4e2';x.fillRect(0,0,256,256);
      for(let i=0;i<125;i++){
        const u=r()*256,v=r()*256;
        cloud(x,u,v,stone?2+r()*59:2+r()*14,9+r()*67,i%3?'#4d473619':'#fff8dc67');
      }
      if(bark)for(let i=0;i<42;i++){
        let a=r()*256,b=r()*175+91;
        for(let j=0;j<32;j++){
          const u=a+r()*5-2.5,v=b-3-r()*5;
          stroke(x,a,b,u,v,1+r()*2,'#322113b6');
          stroke(x,a+2,b,u+2,v,1,'#ebddbc9c');a=u;b=v;
        }
      }
      if(!stone)for(let i=0;i<159;i++){
        const u=r()*256,v=r()*256,span=12+r()*187;
        x.beginPath();x.moveTo(u,v);
        x.bezierCurveTo(u+(r()-.5)*13,v-span*.42,u+(r()-.5)*6,v-span*.62,u+2,v-span);
        x.strokeStyle=i%3?bark?'#352e2a66':'#3c271b32':'#ffede86d';
        x.lineWidth=r()*(bark?3.4:1.6);x.stroke();
      }
      for(let j=0;j<3900;j++){
        const u=256*r(),v=256*r(),h=r()**5;
        x.fillStyle=j%3?'#110e0830':'#fffaf6a8';
        x.fillRect(u,v,.65+1.3*h,stone?.75+h:.82+4*h);
      }
      const tex=surface(x,true);
      if(bark)tex.repeat.set(2,1);
      stock.set(kind,tex);return tex;
    }
    const stockMaterials=new Map();
    function face(o,kind){
      const mat=o.material,g=o.geometry;
      if(!mat||!mat.color||mat.map||mat.transparent||mat.opacity!==1||mat.vertexColors||
         o.userData.hull||!g?.attributes.normal||o.isSkinnedMesh||o.isInstancedMesh||
         !(mat.isMeshLambertMaterial||mat.isMeshPhongMaterial||mat.isMeshToonMaterial))return;
      if(!g.attributes.uv){
        if(!o.userData.wall||!mat.userData.fieldwork)return;
        const {position:p,normal:n}=g.attributes,uv=new Float32Array(2*p.count);
        for(let i=0;i<p.count;i++){
          uv[i*2]=(Math.abs(n.getX(i))>.65?p.getZ(i):p.getX(i))*1.45;
          uv[i*2+1]=(Math.abs(n.getY(i))>.65?p.getZ(i):p.getY(i))*1.45;
        }
        g.setAttribute('uv',new T.BufferAttribute(uv,2));
      }
      const tag=kind+mat.id;
      if(!stockMaterials.has(tag)){
        const copy=own(mat.clone());
        copy.map=relief(kind);
        copy.color.multiplyScalar(kind==='bark'?1.24:1.11);
        if(copy.isMeshPhongMaterial){copy.bumpMap=copy.map;copy.bumpScale=.012}
        stockMaterials.set(tag,copy);
      }
      active.swaps.set(o,mat);o.material=stockMaterials.get(tag);
    }
    if(rm.outdoor)for(const m of roomG.children){
      if(!m.isGroup||!m.userData.wall||m.userData.spaceEntry)continue;
      for(const o of m.children){
        if(!o.isMesh||!o.userData.wall)continue;
        if(!o.geometry.attributes.uv||o.geometry.type==='BoxGeometry')face(o,'stone');
      }
    }
    if(key==='1.1')for(const group of roomG.children){
      if(!group.isGroup||group.userData.spaceEntry||group.userData.wall)continue;
      // This side of the annex has no opening. Texture the existing
      // corner blocks and trellis in place, never paint on the footprint.
      for(const m of group.children){
        if(m.geometry?.type!=='BoxGeometry'||m.userData.hull)continue;
        if(m.position.x===6.54&&m.position.z===10.51)face(m,'stone');
        else if(m.position.x>9.19&&m.position.x<11.82&&m.position.z>10.5&&m.position.z<11)face(m,'wood');
      }
    }
    if(key==='14.15'){
      const track=entries.find(e=>e.p.model==='jeoncha-gwedo'&&e.p.deco);
      if(track){
        // Replace only the two low-resolution granite sheets, keeping the
        // original rail gauge, heads, joints and the roadway under them.
        const x=canvas(256,1024);
        x.fillStyle='#302e2b';x.fillRect(0,0,256,1024);
        for(let j=0;j<64;j++){
          for(let i=-1;i<6;i++){
            const u=i*51.2+(j%2)*25.6+1,v=j*16+1;
            const k=Math.round(73+r()*32);
            x.fillStyle='rgb('+(k+5)+','+(k+3)+','+k+')';x.fillRect(u,v,49.5,15.2);
            stroke(x,u+.6,v+.3,u+48,v+.3,1.1,'#d4c7b45f');
            for(let m=0;m<24;m++){
              x.fillStyle=m%2?'#15192152':'#f1e1c74a';x.fillRect(u+48*r(),v+14*r(),.45+r()*1.86,1);
            }
          }
        }
        for(const u of [18,237])cloud(x,u,512,22,1700,'#170e0868');
        const map=surface(x);
        for(const m of track.group.children){
          if(m.geometry?.type!=='PlaneGeometry'||m.geometry.parameters.width!==1.25||!m.material.map)continue;
          active.swaps.set(m,m.material);
          m.material=own(new T.MeshPhongMaterial({map,bumpMap:map,bumpScale:.013,shininess:13,specular:0x10110e,side:T.DoubleSide}));
        }
      }
    }
    for(const e of entries){
      const p=e.p;
      if((!p.deco&&p.model!=='oak-tree')||p.state||p.if||p.move||p.take||p.lock||p.actions||p.finish||!e.group)continue;
      const tree=/^(oak-tree|pine-tree|garden-pine|sup-namu|eunhaeng-namu|paulownia-tree)$/.test(p.model);
      const stone=/pavement|ishigaki|slab|wall|dobei|kabe|golmok-dam|pier|facade/.test(p.model);
      if(!tree&&!stone&&!/bench|chair|seat|panelling|itabei|sash-window|deulchang|door|bookcase|pew|table|koya-bari|hagaek-uija|desk|shoji/.test(p.model))continue;
      // The static surface pass batches equal materials under a common
      // parent. Never split such a batch for a small texture gain.
      e.group.traverse(group=>{
        if(!group.isGroup)return;
        const freq=new Map();
        for(const o of group.children)if(o.isMesh)freq.set(o.material,(freq.get(o.material)||0)+1);
        for(const o of group.children){
          if(!o.isMesh||o.userData.hull||freq.get(o.material)>1)continue;
          const q=o.geometry?.parameters;
          if(tree){
            if(o.geometry.type==='LatheGeometry'||(o.geometry.type==='CylinderGeometry'&&q.height>.48&&q.radiusBottom>.055))face(o,'bark');
          }else if(o.geometry.type==='BoxGeometry'&&Math.max(q.width,q.height,q.depth)>.3&&
            Math.max(q.height*q.width,q.depth*q.width,q.height*q.depth)>.047)face(o,stone?'stone':'wood');
        }
      });
    }
  }
  function dress(env){
    clear();
    const {rm,roomG,n}=env;
    if(!roomG||!rm?.theme||!Number.isFinite(parseInt(rm.theme)))return;
    const group=new T.Group();group.name='Scenery192';
    active={group,assets:new Set(),swaps:new Map()};
    roomG.add(group);
    const key=parseInt(rm.theme)+'.'+n;
    if(rm.outdoor)outdoors(env,key);else indoors(env,key);
    surfaces(env,key);
  }
  return {dress,clear};
})();
