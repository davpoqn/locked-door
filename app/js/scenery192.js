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
    return {quad,flush,uv};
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
      if(kind==='beach'){
        // Broken silhouettes of headlands, leaving open water between them.
        // Paint in the panorama itself so the coast can't obscure the trail.
        const rim=random(key+' shoreline');
        for(let row=0;row<2;row++){
          const peaks=row?4:6;
          for(let i=0;i<peaks;i++){
            const mid=(i+.35+rim()*.22)*w/peaks;
            const half=w/peaks*(.18+rim()*.17);
            const ht=(key==='7.5'?23:31)*(row?.78:1)*(.68+rim()*.56);
            wrap(mid,half,u=>{
              const pts=[[u-half,306]];
              for(let j=0;j<=90;j++){
                const t=j/90,f=Math.sin(t*Math.PI);
                const crest=f*(.78+.14*Math.cos(t*13+i)+.09*Math.sin(28*t))+rim()*.08;
                pts.push([u-half+2*t*half,302-ht*crest]);
              }
              pts.push([u+half,306]);path(x,pts,p[3+row]+'cc');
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
    if(key==='7.11'){
      // Finish the high outline of the grove on the existing atlas. Keep
      // the sightline from the courtyard to the stone frame open.
      for(let j=0;j<8;j++){
        const a=tau*j/8+.2,x=31.35+2.32*Math.cos(a),z=4.49+2.32*Math.sin(a);
        const h=1.94+.2*r();
        for(let i=0;i<6;i++){
          const b=tau*i/6+a,tip=[x+.56*Math.cos(b),h+.52+r()*.36,z+.56*Math.sin(b)];
          limb([x,h-.38,z],tip,.039,.012);
          crown([tip[0],h-.17,tip[2]],1.17+r()*.43,1.56+r()*.42,b+.83,0x4f6c47,.89);
        }
      }
    }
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
  // Beyond the two panes of the 1920s car. The actual windscreen, mirror,
  // wheel, driver, seats and doors retain their own depth and picking.
  // Share one unlit mesh for the silhouettes and the dim roof lining.
  function nightDrive(){
    const g=batch(),r=random('night-drive');
    function pane(a,b,c,d,z,col,top=col){
      g.quad([a,b,z],[c,b,z],[c,d,z],[a,d,z],rgb(col),rgb(top));
    }
    pane(.046,.904,1.374,1.405,.024,0xa19274,0x1a2736);
    pane(.047,.904,1.373,1.018,.026,0x514944,0x24262a);
    // Two rows of receding eaves frame the narrow strip of sky. No
    // markings, readable addresses or extra objects to mistake for clues.
    for(const side of [-1,1]){
      const p=(u,h,z)=>[.689+side*u,1.017+h*u,z];
      for(let i=0,u=.066;i<8;i++){
        const v=Math.min(.63,u*1.329),h=.292+r()*.28;
        const col=i%2?0x302928:0x222329;
        g.quad(p(u,-.106,.027),p(v,-.106,.027),p(v,h,.027),p(u,h,.027),rgb(0x17181c),rgb(col));
        g.quad(p(u,h,.029),p(v,h,.029),p(v,h+.039,.029),p(u,h+.039,.029),rgb(0x121723));
        const a=u*.81+v*.19,b=u*.19+v*.81;
        if(r()<.67)g.quad(p(a,.05,.029),p(b,.05,.029),p(b,.18,.029),p(a,.18,.029),rgb(0x69452a),rgb(0xd49750));
        u=v;
      }
      g.quad(p(.08,-.2,.031),p(.55,-.2,.031),p(.55,-.179,.031),p(.08,-.179,.031),rgb(0x99816a));
      for(const u of [.144,.393]){
        const lamp=.689+side*u,y=1.017+.73*u;
        pane(lamp-.011*u,1.017-.16*u,lamp+.011*u,y,.033,0x10131a);
        pane(lamp-.049*u,y-.115*u,lamp+.049*u,y,.035,0xd48c3f,0xffefb2);
        pane(lamp-.073*u,y,lamp+.073*u,y+.032*u,.035,0x191920);
      }
    }
    // Curved, warm mohair above the rear bench. The three seams are
    // attached to its underside, never the mirror or the driver's cap.
    const liner=(u,z,d=0)=>[.71+u,1.444-.037*(u/.674)**6-d,z];
    for(let i=0;i<14;i++){
      const l=(i/7-1)*.674,t=((i+1)/7-1)*.674;
      const light=1-.45*((l+t)/1.35)**4;
      g.quad(liner(l,1.31),liner(t,1.31),liner(t,2.27),liner(l,2.27),rgb(0x51423c,light),rgb(0x90735c,light));
      for(const z of [1.32,1.69,2.107]){
        g.quad(liner(l,z,.002),liner(t,z,.002),liner(t,z+.013,.006),liner(l,z+.013,.006),rgb(0x221e20),rgb(0x8f7866));
        g.quad(liner(l,z+.013,.006),liner(t,z+.013,.006),liner(t,z+.017),liner(l,z+.017),rgb(0x493c36));
      }
    }
    for(const side of [-1,1]){
      const x=.71+side*.65;
      pane(x-.022,.85,x+.022,1.415,.142,0x191b21);
      const sideWindow=(z,y)=>[.71+side*.659,y,z];
      g.quad(sideWindow(.13,.852),sideWindow(1.297,.852),sideWindow(1.297,1.411),sideWindow(.13,1.411),rgb(0x28262c),rgb(0x1e2b38));
      for(let j=0;j<6;j++){
        const z=.194+j*.177,h=.968+r()*.089;
        g.quad([.71+side*.657,.916,z],[.71+side*.657,.916,z+.11],[.71+side*.657,h,z+.11],[.71+side*.657,h,z],rgb(0x453329),rgb(j%3?0x745236:0xa07345));
      }
    }
    g.flush(new T.MeshBasicMaterial(),'Street through the windscreen');
  }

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
    if(key==='7.9'||key==='7.11'){
      // Use the existing plaster faces. Vary the weathering from bay to
      // bay without covering the roof, loose rubble or the broken opening.
      const erode=random('dobei rain');
      for(const e of entries){
        if(e.p.model!=='dobei-wall'||e.p.opts?.collapsed)continue;
        e.group.traverse(o=>{
          const m=o.material,p=o.geometry?.parameters;
          if(!m?.map||!(Math.abs(p?.height-1.85)<.001&&p.width>1.8&&p.width<1.83))return;
          const x=canvas(256,256),shade=x.createLinearGradient(0,0,0,256);
          [[0,'#807970'],[.095,'#b7aea4'],[.44,'#c7c0b4'],[.82,'#b4a999'],[1,'#786e57']].forEach(([u,c])=>shade.addColorStop(u,c));
          x.fillStyle=shade;x.fillRect(0,0,256,256);
          for(let i=0;i<110;i++){
            const u=erode()*256,v=erode()*270;
            cloud(x,u,v,1+erode()*26,9+erode()*74,i%3?'#70574120':'#fff8df37');
          }
          for(let i=0;i<30;i++){
            const u=erode()*256,v=erode()**2*80;
            stroke(x,u,v,u+erode()*2,v+erode()*107,erode()*3+.1,'#5b4c3925');
          }
          for(let j=0;j<5;j++){
            let u=erode()*256,v=j===0?erode()*179+35:249-erode()*29;
            const n=j===0?14:32;
            for(let i=0;i<n;i++){
              const a=u+erode()*10-5,b=v+erode()*10-6;
              stroke(x,u,v+1.4,a,b+1.4,erode()*7+1,'#ede7ca96');
              stroke(x,u,v,a,b,erode()*6+2,i%3?'#785839bb':'#988267ce');u=a;v=b;
            }
          }
          for(let j=0;j<4200;j++){
            x.fillStyle=j%3?'#442d1728':'#fcf6d967';
            x.fillRect(256*erode(),256*erode(),1.2,.6+erode());
          }
          const mat=own(m.clone());mat.map=surface(x);
          active.swaps.set(o,m);o.material=mat;
        });
      }
    }
    if(key==='7.11'){
      // Each granite member is a single stone. Keep the well throat,
      // rope and all contact faces untouched, including the lowered state.
      const beam=entries.find(e=>e.id==='well'&&e.p.model==='old-well');
      let granite;
      beam?.group.traverse(o=>{
        const p=o.geometry?.parameters,m=o.material;
        if(!m?.map||!(Math.abs(p?.height-.18)<.001&&Math.abs(Math.max(p.width,p.depth)-1.4)<.001))return;
        if(!granite){
          const x=canvas(512,128),rand=random('shadow of the sill');
          const ink=x.createLinearGradient(0,0,0,128);
          [[0,'#736c54'],[.05,'#999381'],[.1,'#b1ac9e'],[.6,'#a39c8c'],[.95,'#89836f'],[1,'#706554']].forEach(([v,c])=>ink.addColorStop(v,c));
          x.fillStyle=ink;x.fillRect(0,0,512,128);
          for(let j=0;j<185;j++)cloud(x,512*rand(),128*rand(),7+52*rand(),3+27*rand(),j%2?'#eee3bf41':'#564e3738');
          // Narrow lichen patches darken only the rain-catching edges.
          for(let j=0;j<16;j++){
            const u=512*rand(),v=j%2?128:0;
            cloud(x,u,v,19+44*rand(),23+16*rand(),'#3b421eda');
            for(let i=0;i<66;i++){
              const a=u+rand()*62-31,b=v+(j%2?-1:1)*(1+rand()*rand()*31);
              x.fillStyle=i%2?'#5a622da0':'#29351f72';x.fillRect(a,b,rand()*6,rand()*7);
            }
          }
          for(let j=0;j<8000;j++){
            x.fillStyle=j%3?'#332b215c':'#fff7c48a';x.fillRect(512*rand(),128*rand(),.5+2*rand(),.6+3*rand());
          }
          granite=own(m.clone());granite.map=surface(x);
        }
        active.swaps.set(o,m);o.material=granite;
      });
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
  // Joinery fitted to existing walls. All panels are room-local and outside
  // clickable groups. One solid batch per room regardless of profile count.
  // Rock skins live on the room, not in the entries used for picking or
  // route finding. One mottled limestone texture and one draw per location.
  function geology({rm,entries},key,plane){
    const cliff=key==='12.8';
    if(!cliff&&key!=='7.12')return;
    const rock=batch(),r=random(key+' veins'),tx=canvas(512,512);
    tx.fillStyle='#dad4ca';tx.fillRect(0,0,512,512);
    for(let i=0;i<315;i++){
      const y=r()*512,f=Math.floor(r()*4)+1,p=r()*tau,h=.46+r()*1.8;
      tx.beginPath();
      for(let x=0;x<=512;x+=4){
        const q=tau*x/512;
        tx.lineTo(x,y+6*Math.sin(3*q)+12*Math.sin(q+p)+Math.sin(f*q)*h);
      }
      tx.lineWidth=.32+r()**5*8;tx.strokeStyle=i%3?'#655d5114':'#fffbe32a';tx.stroke();
    }
    for(let i=0;i<8500;i++){
      tx.fillStyle=i%3?'#322c2546':'#fffdf289';
      tx.fillRect(512*r(),512*r(),.2+r()**5*3.7,.3+r()**3*1.8);
    }
    // Dissolution pockets, hairline joints and calcite runs break up the
    // long horizontal strata. Seed separately from the geometry.
    const grain=random('weathered '+key);
    for(let i=0;i<95;i++){
      const a=grain()*512,b=grain()*512;
      const pocket=tx.createRadialGradient(a,b,.1,a,b,4+grain()*32);
      pocket.addColorStop(0,i%3?'#55433246':'#fff7de48');
      pocket.addColorStop(1,'#50433000');
      tx.fillStyle=pocket;tx.fillRect(a-38,b-38,76,76);
    }
    for(let i=0;i<36;i++){
      let a=grain()*512,b=grain()*512;
      const length=4+Math.floor(grain()*13),s=grain()-.5;
      for(let j=0;j<length;j++){
        const u=a+12*(grain()-.5+s),v=b+grain()*11;
        stroke(tx,a+.8,b,u+.8,v,1.3,'#fff3ce58');
        stroke(tx,a,b,u,v,.5+grain()*2.1,'#44392988');a=u;b=v;
      }
    }
    for(let i=0;i<2600;i++){
      const a=grain()*512,b=grain()*512,len=.5+grain()**4*41;
      stroke(tx,a,b,a+len*.11,b+len,.45+grain()**4*3,i%4?'#51493c2d':'#ffffed3b');
    }
    // World-space mapping keeps veins together across adjacent facets.
    function face(a,b,c,d,tone,shade=1,f=1){
      const A=(p)=>p[0]*.56+p[2]*.48, B=(p)=>p[1]*.72-p[0]*.075+p[2]*.11;
      rock.quad(a,b,c,d,rgb(tone,shade),rgb(tone,shade*f));
      const uvs=rock.uv;
      let i=uvs.length-8;
      for(const p of [a,b,c,d]){uvs[i++]=A(p);uvs[i++]=B(p)}
    }
    // Broken planar joints, with the wet base darker than the upper facets.
    function knuckle(x,y,z,w,h,d,tone=0x776f61,n=6){
      const a=r(),dx=(r()-.5)*.84,dz=(r()-.5)*.78;
      let prev;
      for(let j=0;j<=3;j++){
        const l=[0,.32,.76,1][j],s=[.94,1,.65,.35][j],row=[];
        for(let i=0;i<n;i++){
          const ang=tau*i/n+a,D=s*(.87+r()*.23);
          row.push([x+w*(D*Math.cos(ang)+l*dx),y+h*(l+(j===0?0:r()*.14)),z+d*(D*Math.sin(ang)+l*dz)]);
        }
        if(prev)for(let i=0;i<n;i++){
          const k=(i+1)%n;
          face(prev[k],prev[i],row[i],row[k],tone,(.49+.14*j)*(.81+r()*.23),1.16);
        }
        prev=row;
      }
      for(let i=1;i<n-1;i++)face(prev[0],prev[i+1],prev[i],prev[0],tone);
    }
    if(!cliff){
      // A slumped, skewed opening. Several returns shade the crawlways
      // progressively while keeping a sightline through each centre.
      function mouth(q,w,h,z){
        const n=16;
        let prev;
        const toe=.19+r()*.17;
        for(let i=0;i<=n;i++){
          const t=i/n,a=Math.PI*t,c=Math.cos(a),s=Math.sin(a),ir=.83+r()*.14,lip=.07+r()*.15;
          const u=c*w*ir*(1+.15*s),v=h*s*ir*(1-.14*c);
          const outer=w*c*(1.51+r()*.48),top=h*s*(1.24+r()*.27);
          const row=[q(u*.95,v*.94,z-.83),q(u*.95,v*.91,z-.32),q(u,v,z+lip),
            q(c*w*(1.25+.2*r()),h*s*(1.13+.2*r()),z+lip+.08*r()),
            q(outer,top,z-.25-r()*.25),q(outer*1.24,top*1.06,z-1.11),q(outer*1.47,top*1.14,z-1.67)];
          if(prev)for(let j=0;j<row.length-1;j++){
            const col=[0x221f21,0x423c39,0x887763,0x9b8a71,0x837361,0x7d6e5e][j];
            face(prev[j],row[j],row[j+1],prev[j+1],col,.79+r()*.2,j===1?1.49:1.02);
          }
          if(i>2&&i<n-2&&i%2===0){
            const [x,y,b]=row[2],l=h*(.026+r()*.134);
            const tip=[x+.015,y-l,b-.02];
            face([x-.039,y+.08,b-.064],[x+.031,y+.04,b-.071],tip,[x+.025,y+.06,b+.026],0x938670,.87,.79);
          }
          prev=row;
        }
        for(const side of [-1,1]){
          for(let i=0;i<5;i++){
            const [x,,b]=q(side*w*(1.49+r()*.58),0,z+.13-i*.34);
            knuckle(x,-.03,b,w*toe*1.32,h*(.11+r()*.58),w*.47);
          }
        }
      }
      for(const p of rm.props){
        if(p.model==='cave-hall'){
          for(const a of [.3,1.5,2.6,3.7,5]){
            const radius=1/Math.hypot(Math.cos(a)/3.2,Math.sin(a)/2.8);
            mouth(plane(...p.at,90-a*360/tau).point,.55,1.3,radius+1.25);
          }
          for(let i=0;i<50;i++){
            const a=i*tau/50;
            if([.3,1.5,2.6,3.7,5].some(phi=>Math.abs(phi-a)<.265))continue;
            const x=p.at[0]+Math.cos(a)*3.13,z=p.at[1]+Math.sin(a)*2.75;
            knuckle(x,-.03,z,.24+r()*.21,.16+1.39*r()**1.45,.24+r()*.33,0x81735e);
          }
          // Small calcite fans on the roof, kept above head height.
          for(let i=0;i<18;i++){
            const a=tau*r(),u=Math.cos(a)*3.14,v=Math.sin(a)*2.72;
            knuckle(p.at[0]+u,3.42,p.at[1]+v,.32,-.38-r()*.82,.36,0x564d43,5);
          }
        }
        if(p.model==='cave-crawlway'||p.model==='cave-passage'){
          const crawl=p.model==='cave-crawlway';
          for(const angle of [0,180]){
            const q=plane(...p.at,(p.rot||0)+angle).point;
            mouth(q,crawl?.36:.65,crawl?.62:1.45,1);
          }
        }
      }
      // A band of pale flowstone beside dark joints. Draperies grow
      // downward into the entrance, with the centre kept open.
      const flow=random('calcite');
      for(const a of [.3,1.5,2.6,3.7,5]){
        const radius=1/Math.hypot(Math.cos(a)/3.2,Math.sin(a)/2.8);
        const q=plane(9,5.2,90-a*360/tau).point;
        for(let i=0;i<16;i++){
          const u=i/15-.5,h=1.49-.91*u*u,l=.18+flow()**2*.37,z=radius+1.27+flow()*.054;
          const lower=q(u+.016,h-l,z-.002);
          face(q(u-.042,h,z-.109),q(u+.043,h,z-.118),lower,q(u+.003,h-.17,z+.05),0xa09278,.73,.93);
          face(q(u+.003,h-.17,z+.05),q(u+.043,h,z-.118),lower,lower,0x756957,.97,.78);
        }
      }
      for(let i=0;i<52;i++){
        const a=flow()*tau,u=9+Math.cos(a)*(3.8+flow()*.53),v=5.2+Math.sin(a)*(3.5+flow()*.4);
        knuckle(u,3.4,v,.15+flow()*.13,-.16-flow()*.69,.22,0x504337,4);
      }
    }else{
      const {point:p}=plane(5,3.55),slate=0x626361;
      // A broken limestone face wraps the solid on all sides. The tapered
      // shaft and its three stateful bars remain the original scene model.
      function escarpment(q,xs,front){
        const ys=[-.05,.25,.68,1,1.34,1.8,2.19,2.62,3.38,4.15,5.1];
        let last;
        for(const [j,y] of ys.entries()){
          const row=xs.map((x,i)=>{
            const border=i===0||i===xs.length-1;
            const inner=front&&Math.abs(x)<=.51&&j<=5;
            const z=inner?.021+r()*.026:.047+r()*.099+Math.max(0,1.3-y)*.085;
            return q(x+(border||inner?0:(r()-.5)*.19),y+(j===0||inner?0:(r()-.5)*(j>7?.92:.21)),z+(border?.081:0));
          });
          if(last)for(let i=1;i<row.length;i++){
            if(front&&j>=4&&j<=5&&xs[i]<=.5&&xs[i-1]>=-.5)continue;
            const light=.8+r()*.31;
            face(last[i-1],last[i],row[i],row[i-1],j<=2?0x484942:slate,light,1.06);
          }
          last=row;
        }
      }
      const xx=[-1.69,-1.38,-.86,-.5,.0,.5,.97,1.36,1.7];
      escarpment(p,xx,true);escarpment(plane(5,.15,180).point,xx,false);
      for(const side of [-1,1]){
        const q=plane(5+side*1.5,1.85,90*side).point;
        escarpment(q,[-1.9,-1.39,-1.04,-.49,.07,.41,1,1.44,1.9],false);
        for(let i=0;i<11;i++){
          const [x,,z]=q(-1.7+i*.34,0,.15);
          knuckle(x,-.04,z,.16+r()*.17,.45+r()*2.49,.33+r()*.25,0x67675c);
        }
        for(let i=0;i<7;i++){
          const [x,,z]=p(side*(.85+r()*.77),0,.09);
          knuckle(x,-.035,z,.19+r()*.1,.26+r()*.52,.15+r()*.17,0x62645b);
        }
        for(let i=0;i<6;i++)knuckle(5+side*(1.18+r()*.33),2.47,.55+i*.52,.42,2.15+r()*1.57,.71,0x55595a);
      }
      for(let i=0;i<13;i++){
        const x=2.95+i*.35;
        knuckle(x,-.25,-.42,.52,4.39+r()*2.16,1.04,0x515452);
      }
      // Return the chipped stone surround into the throat on all four sides.
      for(const side of [-1,1]){
        const x=side*.5;
        face(p(x,1,.09),p(x,1,-.25),p(x,1.8,-.25),p(x,1.8,.09),0x413c38);
        face(p(x,1,.09),p(x+side*.21,.87,.14),p(x+side*.19,1.94,.17),p(x,1.8,.09),0x8c897d);
      }
      for(const y of [1,1.8]){
        const t=y===1?-.12:.16;
        face(p(-.5,y,.1),p(.5,y,.1),p(.5,y,-.15),p(-.5,y,-.15),0x494139);
        face(p(-.5,y,.1),p(.5,y,.1),p(.71,y+t,.153),p(-.71,y+t,.153),0x837e6c);
      }
      // The shaft narrows towards the warm cell. Leave the clear span
      // and its original bars unpainted in both the cut and uncut state.
      const throat=batch();
      for(const side of [-1,1]){
        const f=side*.458,v=side*.206;
        throat.quad(p(f,1.065,-.004),p(f,1.743,-.004),p(v,1.552,-3.24),p(v,1.19,-3.24),
          rgb(0x372f2b),rgb(0x9c7143));
      }
      throat.quad(p(-.462,1.066,-.005),p(.462,1.066,-.005),p(.207,1.205,-3.24),p(-.207,1.205,-3.24),rgb(0x48392a),rgb(0xba8a4a));
      throat.quad(p(-.46,1.735,-.005),p(.46,1.735,-.005),p(.207,1.54,-3.24),p(-.207,1.54,-3.24),rgb(0x181716),rgb(0x694933));
      throat.flush(new T.MeshBasicMaterial(),'Amber light inside the shaft');

      // Root systems track the six original twig endpoints on the model.
      const vine=batch();
      function shoot(a,b,w){
        const vec=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize();
        const u=vec.clone().cross(new T.Vector3(0,0,1)).normalize();
        const v=vec.clone().cross(u);
        function at(pt,i,scale){return pt.map((x,k)=>x+(u.getComponent(k)*Math.cos(i*tau/5)+v.getComponent(k)*Math.sin(i*tau/5))*scale)}
        for(let j=0;j<5;j++)vine.quad(at(a,j,w),at(a,j+1,w),at(b,j+1,w*.64),at(b,j,w*.64),rgb(0x3a2b1c),rgb(0x716043));
      }
      function leaves([x,y,z],w,n){
        for(let i=0;i<n;i++){
          const a=i*2.4,s=r()*.85+.5,dx=Math.cos(a)*w*s,dy=Math.sin(a)*w*.6*s;
          const end=[x+dx,y+dy,z+.02+r()*.084],m=[x+dx*.54,y+dy*.52,end[2]+.02];
          vine.quad([x,y,z],[m[0]+dy*.24,m[1]-dx*.2,m[2]],end,[m[0]-dy*.24,m[1]+dx*.2,m[2]],rgb(0x232b19),rgb([0x666b38,0x494e2f,0x758044,0x515e35][i%4]));
        }
      }
      const tunnel=entries.find(e=>e.p.id==='tunnel');
      tunnel?.group.traverse(o=>{
        if(!o.isMesh||o.userData.hull||o.geometry.type!=='CylinderGeometry'||Math.abs(o.position.z-1.75)>.01)return;
        const h=o.geometry.parameters.height/2;
        const end=s=>p(o.position.x-s*Math.sin(o.rotation.z)*h,o.position.y+s*Math.cos(o.rotation.z)*h,.05);
        const a=end(-1),b=end(1),joint=[a[0]-.09,a[1]-.18,a[2]+.12];
        shoot(joint,a,.026);shoot([joint[0]+.14,joint[1]-.26,3.555],joint,.042);
        const c=[b[0]+.08,b[1]+.12,3.795];
        shoot(b,c,.023);
        if(Math.abs(c[0]-5)>.57||c[1]>1.91||c[1]<.88)leaves(c,.14,11);
        if(Math.abs(joint[0]-5)>.57||joint[1]>1.91||joint[1]<.88)leaves(joint,.102,8);
      });
      for(const [x,y,z,w] of [[6.05,.75,3.66,.43],[4,2.1,3.64,.36]]){
        shoot([x-.22,y-.58,z-.09],[x,y,z+.045],.047);
        for(let i=0;i<35;i++){
          const a=i*2.4,s=Math.sqrt(i/35);
          const node=[x+Math.cos(a)*s*w,y+Math.sin(a)*w*.69*s,z+w*(.2+.35*Math.sqrt(1-s*s))];
          leaves(node,.112+r()*.095,8);
        }
      }
      // Two stems trace the fractured edge of the opening rather than
      // crossing its bars. The offset follows the near edge of the stone.
      for(const [sgn,base] of [[-1,4.08],[1,6.09]]){
        let a=[base,.014,3.674];
        for(let i=1;i<=22;i++){
          const b=[base+.115*Math.sin(i*.49)+sgn*.04*Math.sin(.94*i),.013+i*.136,3.744+.028*Math.sin(i*.6)];
          shoot(a,b,.049-i*.00186);
          if(i%2||i<3){
            const j=[b[0]+sgn*(.083+r()*.18),b[1]+.04+r()*.127,b[2]+.06];
            shoot(b,j,.018);
            leaves(j,.097,8);leaves(b,.132,10);
          }
          a=b;
        }
      }

      vine.flush(new T.MeshLambertMaterial(),'Cliff creepers');
    }
    rock.flush(new T.MeshLambertMaterial({map:surface(tx,true)}),'Limestone bedding');
  }

  function joinery({rm,W,D,H,entries},key){
    const g=batch(), oak=0x553923,light=0x966c45,foot=0x36251c,bronze=0x89683f;
    // Local origin on a wall face, +x along it, +z towards the viewer.
    function plane(x,z,deg=0){
      const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
      const point=(u,y,v)=>[x+u*c+v*s,y,z-u*s+v*c];
      const box=(u,y,v,w,h,d,tone)=>{
        if(Math.min(w,h,d)<=0)return;
        const corners=[[u-w/2,v+d/2],[u+w/2,v+d/2],[u+w/2,v-d/2],[u-w/2,v-d/2]];
        const b=corners.map(([i,j])=>point(i,y-h/2,j)),t=corners.map(([i,j])=>point(i,y+h/2,j));
        for(let j=0;j<4;j++){
          const k=(j+1)%4;
          g.quad(b[j],b[k],t[k],t[j],rgb(tone,j%2?.76:.88),rgb(tone));
        }
        g.quad(...t,rgb(tone,1.1));g.quad(...b.reverse(),rgb(tone,.59));
      };
      return {point,box};
    }
    if(key==='7.12'||key==='12.8')geology({rm,entries},key,plane);
    const world=plane(0,0).box;
    if(key==='11.9'){
      // A pull-out reading slide supported by two folding stays. Books
      // occupy x=2.354..2.746, z=.383..617, bottom=.900, glass z=.41.
      const {point:p,box}=plane(2.55,.403);
      box(0,.881,.12,.552,.038,.266,oak);
      box(0,.878,.255,.565,.039,.017,foot);
      box(0,.889,.264,.548,.005,.004,bronze);
      for(const s of [-1,1]){
        box(s*.231,.778,.016,.038,.175,.031,foot);
        box(s*.231,.851,.125,.032,.021,.202,light);
        for(const offset of [-.01,.01]){
          const x=s*.231+offset;
          g.quad(p(x,.708,.022),p(x,.734,.022),p(x,.852,.198),p(x,.84,.217),rgb(0x42311c),rgb(0xac8550));
        }
        box(s*.231,.724,.033,.028,.023,.013,bronze);
        box(s*.25,.9,.117,.013,.014,.24,light);
      }
    }
    if(key==='7.11'){
      // Mountain shoulder beyond the old well, never a second clue on the
      // playable side of the grove. The upper edge falls into the tree line.
      const r=random('well ridge'),far=batch();
      for(let j=0;j<2;j++){
        const z=j?-12:-22,top=j?7.5:10.7;
        let prev;
        for(let i=0;i<=120;i++){
          const t=i/120,px=-40+t*W*4,crest=.77+.15*Math.sin(13*t+j)+.1*Math.cos(21*t-j)+.05*r();
          const y=top*crest*Math.sin(t*Math.PI);
          if(prev)far.quad([prev[0],0,z],[px,0,z],[px,y,z],prev,rgb(0x3b3634),rgb(j?0x423d40:0x735961));
          prev=[px,y,z];
        }
      }
      far.flush(new T.MeshBasicMaterial(),'Ridge behind the pines');
    }
    if(key==='7.12'){
      // Keep the hotel-style skirting and cornice behind a continuous,
      // non-interactive bed of wet rock. No open ledge over the clue trail.
      const r=random('grotto');
      for(const [x,z,a,w] of [[0,0,0,W],[W,0,-90,D],[W,D,180,W],[0,D,90,D]]){
        const {point:q}=plane(x,z,a);
        let prev;
        const n=Math.ceil(w/.48);
        for(let i=0;i<=n;i++){
          const u=i*w/n;
          const row=[q(u,0,.16),q(u,.46+r()*.32,.09+r()*.095),q(u,H-.73+r()*.3,.08+r()*.1),q(u,H-.04,.21+r()*.1),q(u,H-.04,.01)];
          if(prev)for(let j=1;j<row.length;j++)
            g.quad(prev[j-1],row[j-1],row[j],prev[j],rgb(0x362f2c,.85+r()*.21),rgb(0x211f1e));
          prev=row;
        }
      }
      g.quad([0,H-.035,0],[W,H-.035,0],[W,H-.035,D],[0,H-.035,D],rgb(0x2d2823));
    }
    // Half-height partitions in the floor plans have very different jobs.
    // Retain openings, landing parapets and sight lines at standing height.
    const screens=['2.5','3.4','4.11','6.3','7.2','7.3','9.0','9.5','12.0','12.6','13.4','13.9','18.3','18.11'];
    if(screens.includes(key)){
      const stair=key==='9.0'||key==='9.5',villa=key.startsWith('12.'),library=key.startsWith('13.');
      for(const wall of rm.partitions){
        const [x,z]=wall.from,[a,b]=wall.to,len=Math.hypot(a-x,b-z);
        const {box}=plane(x,z,x===a?-90:0);
        const start=x===a?z:x,depth=(wall.t||.12),y=wall.h||1.1;
        const gaps=(wall.gaps||[]).map(([i,j])=>[i-start,j-start]);
        if(!stair&&!villa&&y<=1.1){
          // A common head rail, projecting cornice and undercut. Leave a
          // clear band at eye level instead of erasing the next room.
          const beam=Math.min(2.22,H-.22);
          box(len/2,beam,0,len,.124,depth+.046,oak);
          box(len/2,beam-.068,0,len,.019,depth+.064,light);
          box(len/2,H-.068,0,len,.136,depth+.012,foot);
          if(H-beam>.35&&key!=='2.5'){
            const n=Math.ceil(len/.84);
            for(let j=0;j<n;j++)box((j+.5)*len/n,(H+beam-.074)/2,0,.026,H-beam-.198,.044,oak);
          }
        }
        let from=0;
        for(const [to,end] of [...gaps,[len,len]]){
          const w=to-from,u=(from+to)/2;
          if(w>.06){
            box(u,.066,0,w,.13,depth+.035,foot);
            box(u,.138,0,w,.021,depth+.048,library?0x65533b:oak);
            if(!villa){
              box(u,y+.026,0,w,.053,depth+.044,oak);
              box(u,y+.054,0,w,.012,depth+.024,light);
            }
            if(stair){
              // The Greene corridor is open over the stair, never glazed.
              const n=Math.ceil(w/1.85);
              for(let i=0;i<=n;i++){
                const q=from+.06+(w-.12)*i/n;
                box(q,.533,0,.097,1.062,.186,oak);
                box(q,1.052,0,.126,.051,.206,foot);
                box(q,1.084,0,.105,.018,.18,bronze);
              }
            }else if(!villa){
              const height=library?y+.06:Math.min(H,2.28);
              for(const q of [from+.034,to-.034]){
                box(q,height/2,0,.066,height,depth+.028,oak);
                box(q,.123,0,.085,.246,depth+.054,foot);
              }
            }
          }
          if(end>to){
            const mid=(to+end)/2;
            if(villa){
              box(mid,.008,0,end-to,.016,.213,oak);
              for(const s of [-1,1])box(mid,.016,.084*s,end-to,.005,.015,bronze);
            }
            if(library){
              box(mid,2.238,0,end-to+.15,.155,.166,oak);
              box(mid,2.31,0,end-to+.206,.039,.193,light);
            }
          }
          from=end;
        }
      }
      if(key==='4.11'){
        // Back of the wall calendar stands at x=1.20. The two millimetre
        // clearance keeps the page and pin exposed from the corridor.
        const {box}=plane(1.2,8.6,-90);
        box(0,1.625,-.027,.594,1.038,.05,oak);
        for(const side of [-1,1])box(side*.298,1.625,0,.036,1.057,.087,foot);
        box(0,1.88,.009,.548,.023,.035,light);
      }
      if(key==='12.0'){
        const {box}=plane(6.2,0);
        box(0,2.42,.053,1.29,.056,.104,oak);
        box(0,2.46,.057,1.31,.029,.118,light);
        box(0,.012,.056,1.11,.023,.141,foot);
        for(const s of [-1,1]){
          box(s*.547,1.191,.058,.041,2.379,.024,foot);
          box(s*.521,1.193,.057,.011,2.366,.026,light);
          box(s*.53,.119,.059,.105,.236,.079,oak);
        }
      }
      if(key==='13.9'){
        // Shallow header above the glazed entrance, clear of the door.
        world(8,2.61,7,15.96,.073,.2,foot);
        world(8,2.665,7,15.96,.047,.222,light);
      }
    }
    if(key==='12.2'){
      // Lamartine vestibule. Continue the dado and break the blank end
      // into three raised panels, with no new door or handle.
      const {box}=plane(W,D,180);
      box(W/2,1.076,.054,W,.079,.113,oak);
      box(W/2,1.125,.057,W,.02,.126,light);
      box(W/2,.113,.065,W,.22,.132,foot);
      for(let i=0;i<3;i++){
        const center=(i+.5)*W/3;
        for(const s of [-1,1]){
          box(center+s*.677,2.329,.06,.038,1.954,.113,0x997852);
          box(center,2.329+s*.96,.06,1.331,.035,.113,0x997852);
        }
      }
    }
    if(key==='12.11'){
      const {box}=plane(10,3.6,-90);
      for(const s of [-1,1]){
        box(s*.627,1.878,.055,.042,1.46,.061,bronze);
        box(s*.646,1.878,.048,.025,1.459,.049,foot);
        box(s*.62,2.602,.06,.083,.08,.073,light);
      }
      box(0,2.626,.065,1.387,.052,.11,bronze);
    }
    if(key==='13.1'){
      // The central chapel projects 1.4 m beyond the two wings.
      // Keep the recessed strip under the big arch clear of the door.
      for(const [a,b] of [[0,2.66],[5.35,6.4],[11.6,18]]){
        const w=b-a,x=(a+b)/2;
        world(x,.133,2.509,w,.266,.188,0x594c40);
        world(x,.297,2.509,w,.072,.231,0x938670);
        world(x,.362,2.487,w,.061,.161,0x756551);
        if(w>2.6){
          for(const end of [a+.158,b-.158]){
            world(end,2.435,2.505,.175,4.25,.214,0x6b6051);
            world(end,.537,2.532,.294,.402,.256,0x89806b);
            world(end,.787,2.542,.316,.083,.262,0xa19981);
          }
        }
      }
      // The bays end at different distances from the chapel. Stop at
      // their actual reveals, so the masonry never crosses a shutter.
      for(const [a,b] of [[5.345,6.402],[11.598,13.574]]){
        const x=(a+b)/2,w=b-a;
        for(let row=0;row<10;row++){
          world(x,.601+.427*row,2.463,w,.419,.089,row%2?0x574d43:0x5c5247);
        }
        world(x,4.69,2.495,w,.1,.172,0x55483b);
        world(x,4.828,2.516,w,.176,.214,0x85755e);
        world(x,4.95,2.502,w,.066,.192,0x584a3b);
      }
      for(const x of [1.6,14.4,16.6]){
        world(x,.557,2.472,1.732,.353,.144,0x675b4d);
        world(x,.714,2.515,1.735,.065,.224,0x887962);
      }
    }
    if(key==='13.2'){
      // A projecting cornice ties the partition leaves to the arch.
      const {box}=plane(8,0,-90);
      for(const [a,b] of [[0,5.49],[9.51,13]]){
        const x=(a+b)*.5,w=b-a;
        box(x,.145,0,w,.287,.183,foot);
        box(x,.3,0,w,.042,.212,0x94774d);
        box(x,4.68,0,w,.182,.25,0x91744f);
        box(x,4.55,0,w,.044,.21,foot);
        box(x,4.821,0,w,.108,.34,0xb69565);
      }
    }
    if(key==='14.17'){
      // Luggage racks above the carriage blinds. Slats leave room for the
      // original daylight, the central aisle and the folds of each curtain.
      for(const s of [-1,1]){
        const {box}=plane(s>0?W:0,D/2,s>0?-90:90);
        box(0,1.693,.066,D-.22,.068,.122,oak);
        for(const v of [.068,.149,.23,.31])box(0,1.835,v,D-.33,.029,.039,bronze);
        box(0,1.861,.362,D-.3,.074,.049,oak);
        for(let z=.2;z<D;z+=1.7){
          box(z-D/2,1.804,.181,.034,.042,.375,foot);
          box(z-D/2,1.758,.067,.032,.068,.125,bronze);
        }
      }
    }
    if(key==='15.11'){
      const {box}=plane(W,3,-90);
      for(const x of [-1.253,1.253]){
        box(x,1.278,.059,.11,2.556,.112,oak);
        box(x,.158,.082,.143,.316,.166,foot);
        box(x,2.49,.084,.135,.134,.147,light);
      }
      box(0,2.608,.099,2.68,.118,.208,oak);
      box(0,2.69,.117,2.76,.05,.249,foot);
      for(const [l,v] of [[-3,-1.31],[1.31,3]]){
        const a=(l+v)/2,w=v-l;
        box(a,1.13,.065,w,.082,.111,oak);
        box(a,1.186,.064,w,.026,.15,light);
        box(a,.14,.05,w,.28,.102,foot);
      }
      // Thin tile band aligned to the rear wall. Wayfinding only, no
      // new markings or questions on the floor.
      for(const z of [.59,.718,D-.59,D-.718])world(W/2,.003,z,W-.12,.003,.036,0x655544);
    }
    if(key==='19.5'||key==='19.9'){
      for(const p of rm.props)if(p.model==='prof-window'){
        const {box}=plane(...p.at,p.rot||0);
        box(0,.802,.197,1.18,.062,.173,0x665441);
        box(0,.756,.173,1.12,.035,.079,0x483a2d);
        box(0,3.167,.182,1.23,.076,.109,0x635340);
        for(const s of [-1,1])box(s*.558,1.95,.156,.032,2.253,.062,0x725a41);
      }
      for(const [x,z,r,w] of [[0,0,0,W],[W,0,-90,D],[W,D,180,W],[0,D,90,D]]){
        const {box}=plane(x,z,r);
        box(w/2,3.39,.118,w,.077,.25,0x675440);
        box(w/2,3.48,.139,w,.105,.287,0x867259);
      }
      // The "desk" is a demonstration table on a vast terrazzo floor.
      // Use a period inlaid rectangular border, never a raised obstacle.
      for(const s of [-1,1])for(const [off,w,c] of [[0,.062,0x6d674f],[.1,.022,0x9c8b6d]]){
        const dx=2.61+off,dz=3.53+off;
        world(11.6,.022,5.46+s*dz,2*dx+w,.002,w,c);
        world(11.6+s*dx,.022,5.46,w,.002,2*dz-w,c);
      }
    }
    if(key==='19.6'){
      for(const p of rm.props)if(p.model==='red-brick-wall'){
        const {box}=plane(...p.at,p.rot||0);
        box(0,.144,.345,1.818,.288,.048,0x544d43);
        box(0,.307,.348,1.818,.043,.061,0x887965);
        if(p.opts?.pier){
          box(0,.246,.422,.508,.489,.082,0x675548);
          box(0,.512,.425,.53,.049,.09,0x8d806c);
        }
      }
    }
    if(key==='14.15'){
      // Two storeys of bracket sets and swept tiled hip roofs. The panel
      // bearing the original lettering sits at z=1.071 on the upper storey.
      // Keep its bay clear and the arch silhouette unchanged.
      const court=batch();
      const relief=(xx,y,z,w,h,tone)=>{
        court.quad([8+xx-w/2,y,z],[8+xx+w/2,y,z],[8+xx+w/2,y+h,z],[8+xx-w/2,y+h,z],rgb(tone,.83),rgb(tone,1.06));
      };
      for(const [base,width,depth,height,rise,over] of [[7.75,18,8,3.4,2.4,2.2],[13.2,15,6,2.6,3,2]]){
        const y=base*.35,h=height*.35,b=width*.175,z=depth*.175;
        const W=b+over*.35,D=z+over*.35,H=y+h+.2975,L=b*.62;
        // Each tile course is bowed upward at the corners. The hip ridges
        // wrap around all four faces instead of terminating at the front.
        for(const side of [1,-1])for(const end of [false,true]){
          const roof=(u,t,v=0)=>{
            const a=W*(1-t)+L*t,B=D*(1-t)+.053*t;
            const camber=.225*(1-t)*Math.pow(Math.abs(u),3.2);
            return [8+side*a*(end?1:u),H+.018+rise*.35*t+camber+v,side*B*(end?u:1)];
          };
          const rows=end?30:64;
          for(let j=0;j<rows;j++){
            const i=2*j/rows-1,k=i+2/rows;
            court.quad(roof(i,0),roof(k,0),roof(k,1),roof(i,1),rgb(j%2?0x202830:0x353944),rgb(j%2?0x3e434c:0x565864));
            court.quad(roof(i,0,-.093),roof(k,0,-.093),roof(k,0),roof(i,0),rgb(0x252023),rgb(0x3d4b49));
            court.quad(roof(i,0,.003),roof(i+.008,0,.009),roof(i+.008,1,.01),roof(i,1,.006),rgb(0x656965),rgb(0x898478));
            court.quad(roof(i,0,-.129),roof(k,0,-.129),roof(k,0,-.094),roof(i,0,-.094),rgb(0x803427),rgb(0xb58158));
            if(j%2===0) court.quad(roof(i,.004,-.108),roof(k,.004,-.108),roof(k,.29,-.12),roof(i,.29,-.12),rgb(0x47605a),rgb(0x23352e));
          }
          for(const s of [1,-1]){
            const ridge=(t,a)=>roof(s,t,-.026+a*(.119+.141*(1-t)**9));
            for(let j=0;j<8;j++){
              const l=j/8,r=(j+1)/8;
              court.quad(ridge(l,0),ridge(r,0),ridge(r,1),ridge(l,1),rgb(0x24272c),rgb(0x777569));
            }
          }
        }
        const step=2*b/5;
        for(let i=0;i<5;i++){
          const x=-b+step*(i+.5);
          for(const s of [-1,1]){
            const u=x+s*(step*.5-.14);
            relief(u,y+.06,z-.069,.059,h-.145,0x8e3528);
            relief(u+s*.033,y+.059,z-.064,.014,h-.144,0xb97945);
          }
          // Dense wooden lattices are recessed behind the plaque.
          for(let j=1;j<12;j++)relief(x+step*(j/12-.5),y+.18,z-.095,.012,h-.36,0x865039);
          for(let j=0;j<=4;j++)relief(x,y+.17+j*(h-.35)/4,z-.091,step-.22,.023,0x39231e);
        }
        for(const [dy,H,col] of [[-.095,.067,0x823527],[-.029,.053,0x286057],[.036,.048,0x9f6948],[.103,.045,0x4c8878]]){
          relief(0,y+h+dy,z+.117,2*b+.28,H,col);
        }
        for(let i=0;i<=10;i++){
          const x=-b+i*step/2;
          for(let row=0;row<3;row++){
            const len=.14+row*.086,tip=z+.116+.124*row;
            relief(x,y+h-.066+row*.075,tip,len,.076,row===1?0x834533:0x30544b);
            relief(x,y+h-.056+row*.075,tip+.004,len*.8,.015,0xc59054);
          }
          if(i%2===0){
            for(const [dy,dH,col] of [[.025,.09,0x64564a],[.115,.023,0xb28553],[h-.25,.067,0x2e7566],[h-.176,.026,0xb88450]])
              relief(x,y+dy,z+.109,.226,dH,col);
            relief(x-.033,y+.15,z+.111,.041,h-.42,0xa04231);
          }
        }
      }
      for(const s of [-1,1]){
        for(let j=0;j<10;j++){
          const u=s*(1.24+j*.394);
          relief(u,2.627,2.197,.31,.124,0x8d7c64);
          relief(u,2.751,2.201,.332,.029,0xb7ad92);
        }
        for(let j=0;j<8;j++){
          const z=2.285-j*.012;
          relief(3.093*s,.098+.309*j,z,3.836,.016,0x574c3f);
          for(let i=1;i<5;i++)relief(s*(1.13+(i-j%2*.5)*.84),.098+.309*j,z,.017,.31,0x5b5144);
        }
      }
      court.flush(new T.MeshBasicMaterial(),'Painted gate brackets and tile courses');

      // Stone voussoirs around the paired dark planes of the old gate.
      // The model is staged at 35% scale behind the tram signal.
      const {box,point:p}=plane(8,2.296);
      for(let i=0;i<17;i++){
        const q=(angle,r)=>p(Math.cos(angle)*r,1.82+Math.sin(angle)*r,.002);
        const a=Math.PI*(i+.01)/17,b=Math.PI*(i+.99)/17,r=i===8?1.154:1.096;
        g.quad(q(a,.874),q(b,.874),q(b,r),q(a,r),rgb(0x675e54),rgb(i%2?0x90857a:0xa19789));
        const mid=p(0,1.82,0);
        g.quad(mid,q(Math.PI*i/17,.877),q(Math.PI*(i+.5)/17,.877),q(Math.PI*(i+1)/17,.877),rgb(0x120f0e));
      }
      for(const s of [-1,1]){
        for(let j=0;j<6;j++)box(s*.984,.15+j*.303,.001,.226,.297,.03,j%2?0x867d70:0x928a7a);
        box(s*.999,1.81,.005,.286,.078,.041,0xa69b81);
      }
    }
    if(key==='14.18'){
      // Mount the balustrade in a parapet rather than on a floating edge.
      for(const [x,z,w,d] of [[W/2,.15,W,.25],[.15,D/2,.25,D-.4],[W-.15,D/2,.25,D-.4]]){
        world(x,.07,z,w,.14,d,0x564c4a);world(x,.152,z,w+.04,.032,d+.04,0x948378);
      }
    }
    if(key==='5.3'){
      const {box}=plane(9.6,8.8,50);
      for(const s of [-1,1]){
        box(0,1.941,s*.95,2.62,.114,.062,0x343e32);
        box(0,1.884,s*.959,2.62,.021,.065,0x798069);
        for(const x of [-1.16,1.16]){
          box(x,1.014,.91*s,.067,1.784,.047,0x333e2e);
          box(x,.19,.916*s,.073,.114,.05,0x777655);
        }
        for(let j=0;j<10;j++)
          box(1.207*s,.226+.191*j,0,.022,.017,1.78,0x384330);
        for(let j=0;j<5;j++){
          const z=(j+.5)*.17;
          box(1.217,2.515-z*.61,z*s,.055,.118,.185,0x333e2e);
        }
      }
    }
    if(key==='19.1'||key==='19.10'||key==='19.4'){
      // Cast-in-place floor cove with a dark return into the two corners.
      // Stop short of both the serving hatch and the rear iron bedposts.
      const {box}=plane(0,D,90);
      box(D/2,.121,.156,D-.32,.026,.025,0x3c4543);
      box(D/2,.025,.158,D-.32,.043,.034,0x222c2a);
      for(const x of [.176,D-.176]){
        box(x,H*.5,.16,.023,H,.02,0x394240);
      }
    }
    if(key==='12.2'){
      // The fixed landscape panel catches light from the garden door.
      const {box,point:q}=plane(W/2,D,180);
      const panel=canvas(512,640);
      panel.fillStyle='#483f37';panel.fillRect(0,0,512,640);
      const art=panel.createLinearGradient(0,0,0,640);
      art.addColorStop(0,'#466468');art.addColorStop(.48,'#aeb2a1');art.addColorStop(.51,'#978e6e');art.addColorStop(1,'#43402f');
      panel.fillStyle=art;panel.fillRect(17,17,478,606);
      // Hand-cut landscape in the fixed panel. No readable letters or
      // numerals that could be mistaken for a lock hint.
      const r=random('estampe');
      panel.fillStyle='#d7c79f';panel.beginPath();panel.arc(291,218,54,0,tau);panel.fill();
      for(let i=0;i<5;i++){
        panel.beginPath();panel.moveTo(18,496);
        for(let j=18;j<=494;j+=4)panel.lineTo(j,283+Math.cos(j*.015+i)*19+Math.sin(j*.056+i)*8+i*21+r()*6);
        panel.lineTo(494,497);panel.fillStyle=['#778578','#6d7866','#5b6450','#526151','#415248'][i];panel.fill();
      }
      panel.fillStyle='#969379';panel.fillRect(18,395,476,176);
      for(let i=0;i<185;i++){
        const a=18+r()*452,b=395+r()*170;
        stroke(panel,a,b,a+6+r()*19,b,.6+r()*3,i%3?'#535f5766':'#e1d5a477');
      }
      for(const side of [-1,1]){
        const base=256+side*159;
        for(let j=0;j<6;j++){
          const u=base+side*(j-2)*15,h=135+r()*130;
          stroke(panel,u,490,u+side*12,h,4,'#403828');
          for(let k=0;k<82;k++){
            const a=u+side*10+(r()-.5)*62,b=h-8+r()*144;
            panel.fillStyle=['#444e35','#697041','#545936','#86743b'][Math.floor(r()*4)];
            panel.beginPath();panel.ellipse(a,b,11+r()*13,8+r()*16,0,0,tau);panel.fill();
          }
        }
        panel.fillStyle='#414834';panel.beginPath();panel.ellipse(base+side*35,569,221,96,side*-.18,0,tau);panel.fill();
      }
      panel.lineWidth=10;panel.strokeStyle='#b59a64';panel.strokeRect(13,13,486,614);
      panel.lineWidth=6;panel.strokeStyle='#61563e';panel.strokeRect(24,24,464,592);
      const print=batch(),white=rgb(0xffffff);
      print.quad(q(-.41,1.74,.051),q(.41,1.74,.051),q(.41,2.77,.051),q(-.41,2.77,.051),white);
      print.flush(new T.MeshLambertMaterial({map:surface(panel)}),'Landscape in the vestibule');
      for(const s of [-1,1]){
        for(const [u,w,d,c] of [[0,.059,.092,0x473223],[.026,.023,.122,0x99673b],[.045,.015,.118,0xc2a46b]]){
          box(s*(.429+u),2.255,.06,w,1.134,d,c);
          box(0,2.255+s*(.536+u),.06,.974,w,d,c);
        }
        box(1.67*s,2.41,.076,.112,2.49,.116,0x765335);
        box(1.67*s,1.2,.092,.228,.165,.138,0x5f402b);
        box(1.67*s,3.56,.098,.25,.078,.162,0xa38458);
      }
      box(0,3.613,.085,4.91,.069,.152,0x735741);
      box(0,3.682,.115,4.91,.082,.198,0xb99769);
      // Border inlaid into the cold vestibule tiles.
      for(const a of [.31,.354]){
        box(0,.0045,a,W-.58,.004,.026,0x684e3a);
        for(const side of [-1,1])box(side*(2.5-a),.0045,3.18,.026,.004,5.74,0x684e3a);
      }
    }
    if(key==='13.11'){
      // Separate the carved body from the moving lid and the rubbing
      // on top. Nothing attached here crosses the opening at y=.8.
      for(const [y,w,d,h,c] of [[.062,2.54,1.34,.124,0x504d49],[.135,2.43,1.21,.044,0x96918a],
        [.186,2.36,1.14,.058,0x726b60],[.234,2.295,1.06,.041,0x9d9588],
        [.693,2.254,1.017,.029,0x827b71],[.738,2.3,1.055,.054,0x9f958a],[.777,2.28,1.028,.022,0x554e48]]){
        world(8,y,9,w,h,d,c);
      }
      for(const side of [-1,1]){
        const {box,point:q}=plane(8,9,side===1?0:180);
        for(const u of [-1.029,0,1.029]){
          box(u,.465,.49,.09,.448,.072,0x8e857a);
          box(u,.655,.502,.151,.056,.09,0xae9e8c);
          box(u,.292,.502,.144,.069,.091,0x655c54);
          box(u,.417,.532,.024,.17,.014,0xc2b6a3);
        }
        for(const u of [-.53,.53]){
          for(let i=0;i<14;i++){
            const a=i*Math.PI/14,b=(i+1)*Math.PI/14;
            const P=(t,f)=>q(u+Math.cos(t)*(.427+f),.47+(.184+f)*Math.sin(t),.483);
            g.quad(P(a,.029),P(b,.029),P(b,0),P(a,0),rgb(0x6c655d),rgb(0xb5a88e));
          }
        }
        for(const u of [-.97,.97])box(u,.011,1.1,.017,.012,.36,0x776f64);
      }
    }
    if(key==='19.6'){
      // Drainage channel at the brick perimeter. The open side of the
      // yard and both states of the sand, tools and trees stay clear.
      for(const [u,v,a,len] of [[0,D,90,D],[W,0,-90,D],[W,D,180,W]]){
        const {box}=plane(u,v,a);
        const right=u===W&&a===-90;
        const intervals=right?[[0,1.82],[3.64,len]]:[[0,len]];
        for(const [lo,hi] of intervals){
          const mid=(lo+hi)/2,L=hi-lo;
          box(mid,.025,.507,L,.05,.225,0x372e27);
          box(mid,.066,.612,L,.082,.056,0x736d57);
          box(mid,3.68,.405,L,.09,.071,0x5e4235);
          box(mid,3.75,.407,L,.042,.083,0x9e7152);
          for(let i=lo+.24;i<hi-.23;i+=.46){
            box(i,.043,.503,.429,.028,.158,0x6a604a);
            if(Math.floor(i*2)%6===0)for(let j=0;j<6;j++)
              box(i+(j-2.5)*.069,.061,.493,.031,.011,.135,0x342e28);
          }
        }
      }
      for(const p of rm.props)if(p.model==='red-brick-wall'&&p.opts?.pier){
        const {box}=plane(...p.at,p.rot||0);
        box(0,3.685,.404,.624,.179,.194,0x654436);
        box(0,3.794,.416,.667,.051,.228,0x9e8163);
        box(0,3.556,.397,.541,.089,.181,0x864e38);
        for(const y of [.86,1.9,3.18])box(0,y,.476,.398,.051,.033,0x9d704d);
      }
      // Fixed, shallow root collars. Their silhouette is independent of
      // whether the playable tree has lost its leaves.
      const r=random('paulownia');
      for(const p of rm.props)if(/^kiri\d+$/.test(p.id)){
        const [x,z]=p.at;
        for(let j=0;j<9;j++){
          const a=tau*j/9,len=.39+r()*.32;
          const {point:q}=plane(x,z,a*360/tau);
          const tip=q(.012,.007,len),knob=q(0,.086,.238);
          const u=q(-.049,.014,.1),v=q(.058,.014,.1);
          g.quad(u,tip,knob,q(-.036,.189,.087),rgb(0x41372e),rgb(0x796955));
          g.quad(v,tip,knob,q(.031,.213,.083),rgb(0x352e28),rgb(0x726652));
        }
      }
    }
    if(key==='14.18'){
      // Low masonry service plinths tie the metal rail into the roof.
      // Do not put decorative vents in the open walking area.
      for(const [u,v,a,len] of [[0,D,90,D],[W,0,-90,D],[0,0,0,W]]){
        const {box}=plane(u,v,a);
        box(len/2,.196,.192,len,.036,.155,0x705545);
        for(let j=.48;j<len;j+=2.74){
          box(j,.218,.153,.282,.43,.302,0x6b564d);
          box(j,.445,.15,.323,.041,.352,0x9a8173);
          box(j,.411,.151,.309,.023,.327,0x3f3838);
          box(j,.113,.168,.323,.213,.32,0x776057);
        }
        for(let j=1.08;j<len-.4;j+=5.53){
          box(j,.009,.537,.64,.011,.357,0x352d2f);
          for(let n=0;n<9;n++)box(j-.276+n*.069,.022,.537,.032,.014,.322,0x665a55);
        }
      }
    }

    g.flush(new T.MeshLambertMaterial(),'Architectural returns');
  }

  // Horizontal marks are painted as a continuous room-space wash. Keep
  // footprints, loose stones, notes, tools and all puzzle imagery untouched.
  function groundFinish({W,D},key){
    const sand=key==='7.5',coast=key==='7.10',well=key==='7.11',grotto=key==='7.12';
    const ward=key==='19.6',roof=key==='14.18',stone=key==='13.11';
    const street=key==='14.15',shingle=key==='10.4';
    if(!(sand||coast||well||grotto||ward||roof||stone||street||shingle))return;
    const seed=random('surface'+key),x=canvas(1024,768),leaves=batch();
    x.scale(1024/W,768/D);
    function wash(u,v,a,b,c,tilt=0){
      x.save();x.translate(u,v);x.rotate(tilt);x.scale(a,b);
      const fade=x.createRadialGradient(0,0,.001,0,0,1);fade.addColorStop(0,c);fade.addColorStop(1,c.slice(0,7)+'00');
      x.fillStyle=fade;x.fillRect(-1,-1,2,2);x.restore();
    }
    function line(a,b,u,v,w,c){
      x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(u,v);x.stroke();
    }
    function grass(u,v,n,ht){
      for(let j=0;j<n;j++){
        const a=u+(seed()-.5)*.36,b=v+(seed()-.5)*.33,l=(.52+.64*seed())*ht;
        for(let i=0;i<4;i++){
          const s=(seed()-.5)*l,r=(seed()-.5)*l,c=seed()>.46?0x837044:0x59502b;
          leaves.quad([a-.014,.007,b-.01],[a+.014,.007,b+.01],[a+s,l,b+r],[a+s*.48-.012,l*.68,b+r*.4],rgb(0x403721),rgb(c,1.24));
        }
      }
    }
    // No figural or directional marks in these surfaces.
    if(shingle){
      // A thin, low contrast film of water between the actual boulders.
      // Leave the dry rubble by the tower and the loose shards alone.
      const wet=x.createLinearGradient(0,2,0,D);
      wet.addColorStop(0,'#28313500');wet.addColorStop(.31,'#2a3033a9');wet.addColorStop(1,'#172434d9');
      x.fillStyle=wet;x.fillRect(0,0,W,D);
      for(const [u,v,a,b] of [[8.4,7.4,3.68,2.67],[12.2,10.6,1.82,1.52],[2.4,9.4,2.91,2.12]]){
        wash(u,v,a,b,'#0a0c14da');
      }
      for(let j=0;j<200;j++){
        const u=W*seed(),v=3+seed()*(D-3);
        if(Math.hypot(u-5,v-4.8)<1.08)continue;
        wash(u,v,.29+seed()*.53,.05+seed()*.22,j%3?'#6271854e':'#16161c79',-.16+seed()*.32);
        for(let i=0;i<9;i++){
          const a=u+seed()*.58-.29,b=v+seed()*.2-.1;
          line(a,b,a+.014+seed()*.074,b+seed()*.009,.008+seed()*.01,i%2?'#a2afc363':'#181a1e77');
        }
      }
    }
    if(street){
      // Graded macadam beyond the original setts. Grade towards the edge
      // of the ground plane, keeping the two rails and all lamp bases clear.
      x.fillStyle='#46413bf4';x.fillRect(0,0,W,D);
      for(let j=0;j<130;j++)wash(W*seed(),D*seed(),.38+seed()*2,.24+seed()*1.1,j%2?'#8f8b763b':'#221f2247',seed()-.5);
      for(const u of [5.64,10.36]){
        wash(u,D/2,.76,D*.95,'#211d1cba');
        wash(u+(u<8?-.72:.72),D/2,.81,D*.9,'#88756173');
      }
      for(const u of [3,13])for(const v of [6,14])wash(u,v,.54,.38,'#151314b0');
      wash(8,2.23,6.67,.82,'#161415da');
      for(let i=0;i<18000;i++){
        x.fillStyle=i%3?'#1f1a1648':'#aca4905e';
        x.fillRect(W*seed(),D*seed(),.014+.042*seed(),.013+.019*seed());
      }
    }
    if(coast||sand){
      // Wet sand recedes back to dry shell grit and the raised grass bank.
      const wet=u=>.92+.31*Math.sin(.78*u)+.24*Math.cos(1.4*u);
      for(let i=0;i<=100;i++){
        const u=i*W/100;
        wash(u,.1,.72,wet(u)+1.12,sand?'#39545b68':'#49433871');
        wash(u,wet(u)+.41,.78,.29,'#dec8a145');
      }
      for(let i=0;i<350;i++){
        const u=seed()*W,v=.12+wet(u)*seed()*1.12;
        line(u,v,u+.04+seed()*.29,v+.025*(seed()-.5),.012,seed()>.43?'#c4ccc08f':'#514b4374');
      }
      for(let i=0;i<(sand?130:270);i++){
        const u=seed()*W,v=seed()*D;
        if(sand&&Math.hypot(u-10,v-4)<2.42||coast&&Math.hypot(u-13,v-2.6)<1.6)continue;
        const green=coast&&v>2&&seed()>.38;
        wash(u,v,.6+seed()*1.73,.22+seed()*.77,green?'#50522270':sand?'#f6d29157':'#b78d5852',-.43+seed()*.89);
        for(let n=0;n<20;n++){
          const a=u+(seed()-.5)*1.28,b=v+seed()*.33;
          line(a,b,a+.025+seed()*.071,b+.008,.008+seed()*.024,green?'#98905499':seed()>.5?'#ffdfb08b':'#4b3c337a');
        }
        if(green&&i%4===0&&v<8&&Math.hypot(u-4,v-7)>2)grass(u,v,7,.11+seed()*.17);
      }
      if(sand){
        // Wind-scoured ripples run parallel to the high-water line.
        for(let j=0;j<66;j++){
          const u=.7+seed()*(W-2),v=1.1+seed()*(D-2);
          if(Math.hypot(u-10,v-4)<2.68)continue;
          for(let n=0;n<5;n++){
            const h=v+n*.064,t=u+n*.073;
            x.beginPath();x.moveTo(t,h);x.quadraticCurveTo(t+.42,h-.11,t+.51+seed()*.66,h-.21);
            x.lineWidth=.016;x.strokeStyle=n%2?'#523d2c36':'#fbdda253';x.stroke();
          }
        }
        for(let i=0;i<15;i++)grass(.51+seed()*.92,1+i*.73,9,.22);
      }else{
        for(let i=0;i<19;i++)grass(1+i*1.28,1.3+.39*Math.sin(i*.68),8,.14+seed()*.18);
        wash(13,2.6,1.96,1.44,'#1e1b179b');
      }
    }
    if(well){
      // Dappled ground falls off towards the pine stand. No marks point
      // towards the stone positions used by the timed survey.
      for(let i=0;i<190;i++){
        const u=seed()*W,v=seed()*D;
        if(u<10&&v>12)continue;
        wash(u,v,.8+seed()*2.38,.59+seed()*1.14,i%3?'#38351e60':'#71643f60',.55);
        if(i%3||u>12&&u<28&&v<4)continue;
        grass(u,v,8,.11+seed()*.21);
        for(let j=0;j<36;j++){
          const a=u+(seed()-.5)*1.91,b=v+(seed()-.5)*.85;
          line(a,b,a+seed()*.12,b+.039,.018,seed()>.55?'#ac874e96':'#2e271cb4');
        }
      }
      for(let i=0;i<32;i++){
        const a=tau*seed();
        wash(31.35+Math.cos(a)*2.25,4.49+Math.sin(a)*2.4,1.46,1.07,'#23351c74');
      }
      for(let i=0;i<30;i++)grass(13+seed()*15,4.5+seed()*2,8,.22+seed()*.22);
      wash(31.35,4.49,1.32,1.35,'#1c1b14e8');
    }
    if(grotto){
      for(let j=0;j<98;j++){
        const a=seed()*W,b=seed()*D;
        wash(a,b,.61+seed()*2,.43+seed()*.7,'#2219179e',seed()-.5);
        for(let i=0;i<13;i++){
          const u=a+(seed()-.5)*1.8,v=b+seed()*.7;
          line(u,v,u+seed()*.11,v+.029,.008+seed()*.03,seed()>.7?'#9684778b':'#16141aaa');
        }
      }
      for(const [a,b] of [[5.23,7.34],[9.27,10.87],[14.74,7.3],[3.7,11.1],[21.13,9.1]]){
        wash(a,b,2.42,.87,'#10181cc8',-.13);
        for(let i=0;i<78;i++){
          const u=a+(seed()-.5)*2,v=b+seed()*.27;
          line(u,v,u+seed()*.26,v-.021,.016,seed()>.64?'#aba38d58':'#18232b7c');
        }
      }
    }
    if(ward){
      // Scoured sand and damp edges suit both states of the courtyard.
      wash(W/2,D/2,W*.91,D*.92,'#f5dbab98');
      for(let j=0;j<145;j++){
        const u=W*seed(),v=D*seed();
        wash(u,v,.45+seed()*.93,.36+seed()*.52,seed()>.4?'#deca9e42':'#7c695343');
      }
      for(const [a,b] of [[7.5,7.2],[10.4,7.9],[8.6,10.4]]){
        wash(a,b,1.38,.96,'#362512c8');
        for(let j=0;j<9;j++){
          const ang=j*.7+seed()*.26;
          wash(a+.4*Math.cos(ang),b+.4*Math.sin(ang),.74,.11,'#58442c8e',ang);
        }
      }
      for(let i=0;i<72;i++){
        const a=i/71;
        wash(a*W,D-.46,.8,.92,'#34332161');
        wash(.42,a*D,.75,.84,'#34332147');
        wash(W-.43,a*D,.93,.87,'#34332161');
        if(i%4===0)grass(.5+a*(W-1),D-.63,4,.17);
      }
    }
    if(roof){
      for(let i=0;i<67;i++){
        const u=seed()*W,v=seed()*D;
        wash(u,v,1.27,.52,i%3?'#53302b32':'#f6cfab3d',-.54);
      }
      for(const a of [1,5,10,15,19]){
        line(a,0,a,D,.044,'#3f3635a6');line(a+.024,0,a+.024,D,.02,'#f1d3afaf');
      }
      for(const b of [1,5,10,13]){
        line(0,b,W,b,.039,'#402d2fa6');line(0,b+.024,W,b+.024,.02,'#f6d6b4a3');
      }
      for(let i=0;i<7;i++)wash(10-i*.72,7-i*.94,.68+i*.11,.72,'#3924239c');
      wash(10,7,1.86,1.26,'#231a1bb8');wash(12.4,8.6,.58,.48,'#231a1b85');
    }
    if(stone){
      // The stone path ends at the resting place, leaving the movable
      // lid, rubbing and carved figure independent of the ground.
      for(let j=0;j<10;j++)for(let i=0;i<5;i++){
        const u=6.28+i*.69,v=6.32+j*.52;
        x.fillStyle=['#3a383add','#3d3b39dd','#353333e8'][Math.floor(seed()*3)];
        x.fillRect(u,v,.675,.506);
        line(u,v,u+.67,v,.015,'#1a181bcc');line(u,v+.49,u+.67,v+.49,.022,'#93877388');
        for(let n=0;n<41;n++)x.fillRect(u+.66*seed(),v+.49*seed(),.02,.02);
      }
      wash(8,9,2.06,1.25,'#1d181aea');
      for(let j=0;j<26;j++){
        const u=j%2?5.55+seed()*.72:9.81+seed()*.75,v=6.4+seed()*4.7;
        wash(u,v,.59,.62,'#3d412688');grass(u,v,6,.095+seed()*.15);
      }
    }
    const floor=new T.PlaneGeometry(W,D);floor.rotateX(-Math.PI/2);floor.translate(W/2,.0026,D/2);
    add(floor,new T.MeshBasicMaterial({map:surface(x),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),'Site-specific ground wash');
    leaves.flush(new T.MeshLambertMaterial(),'Grass under the wall line');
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
    if(key==='4.8')nightDrive();
    surfaces(env,key);
    joinery(env,key);
    groundFinish(env,key);
  }
  return {dress,clear};
})();
