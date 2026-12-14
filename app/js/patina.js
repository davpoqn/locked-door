// 방을 만들 때만 그리는 표면. 방 크기에 맞춰 한 장으로 굽고 방과 함께 폐기한다.
window.G = window.G || {};
G.Patina=(()=>{
  const clamp=x=>Math.max(0,Math.min(1,x));
  function random(key){
    let n=137;
    for(const c of String(key))n=Math.imul(n^c.charCodeAt(0),16777619);
    return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
  }
  const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
  const texture=x=>{const t=new THREE.CanvasTexture(x.canvas);t.anisotropy=4;t.userData={fieldwork:true};return t};
  const css=c=>typeof c==='number'?'#'+c.toString(16).padStart(6,'0'):c;
  const TAU=Math.PI*2;
  function wash(x,cx,cy,rx,ry,color,angle=0){
    x.save();x.translate(cx,cy);x.rotate(angle);x.scale(rx,ry);
    const g=x.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');
    x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore();
  }
  // 저주파 얼룩, 입자, 번진 가장자리에 같은 좌표계 사용
  function cloud(w,h,r){
    const f=canvas(w,h);
    f.fillStyle='#888';f.fillRect(0,0,w,h);
    for(const n of [6,14,34,86,194]){
      const a=canvas(n,n),d=a.createImageData(n,n);
      for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}
      a.putImageData(d,0,0);f.globalAlpha=n===6?1:n===14?.4:n===34?.28:.13;
      f.drawImage(a.canvas,0,0,w,h);
    }
    return f.getImageData(0,0,w,h).data;
  }
  function finish(x,r,type){
    const {width:w,height:h}=x.canvas,d=x.getImageData(0,0,w,h),a=d.data,f=cloud(w,h,r);
    const wall=type==='stucco'||type==='paper',soil=type==='earth',outside=type==='stucco';
    for(let y=0,i=0;y<h;y++){
      const t=y/h;
      for(let j=0;j<w;j++,i+=4){
        const n=(f[i]-128)/100,grain=(r()+r()-1), damp=wall?clamp((t-.82+n*.18+grain*.02)*7):0;
        let l=n*(soil?42:outside?29:14)+grain*(soil?20:outside?18:9);
        if(wall)l-=damp*(outside?59:26)+38*clamp(1-t*8)+20*clamp((t-.9)*10);
        if(soil)l-=clamp((-n-.11)*4)*12;
        a[i]+=l-damp*10;a[i+1]+=l*.95;a[i+2]+=l*.77-damp*6;
      }
    }
    x.putImageData(d,0,0);
    return f;
  }
  function crack(x,r,a,b,len,weight){
    let dir=r()*1.1-.55;
    x.beginPath();x.moveTo(a,b);
    for(let i=0;i<len;i++){
      if(i%4===0)dir=dir*.36+r()*1.5-.75;
      a+=dir*4+r()*4-2;b+=r()*4+.8;
      x.lineTo(a,b);
      if(r()<.09){x.lineTo(a+5,b+3);x.lineTo(a+9,b+9);x.moveTo(a,b)}
    }
    x.lineWidth=weight;x.strokeStyle='#321c1377';x.stroke();
    x.save();x.translate(1,0);x.lineWidth=.75;x.strokeStyle='#fff6dc8a';x.stroke();x.restore();
  }
  function wall(col,len,h,key,outside=false){
    const r=random(key+':'+col),w=len>5?768:512,b=384,x=canvas(w,b);
    x.fillStyle=css(col);x.fillRect(0,0,w,b);
    for(let i=0;i<(outside?80:17);i++){
      const u=r()*w,v=r()**3*b;
      wash(x,u,v,1+r()**3*12,25+r()*125,'#3c26151e');
      if(i%3===0)wash(x,u,b,10+r()*50,18+r()*94,'#33452d53');
    }
    if(!outside){
      const width=w/Math.max(2,Math.round(len/.76));
      for(let u=0;u<w;u+=width){
        x.fillStyle='#1c100e20';x.fillRect(u,0,1.2,b);
        x.fillStyle='#fff0c321';x.fillRect(u+1.2,0,1,b)
      }
    }
    finish(x,r,outside?'stucco':'paper');
    for(let i=0;i<(outside?9:2);i++)crack(x,r,r()*w,i%2?0:r()*b,6+Math.floor(r()*29),outside?.95:.55);
    for(let i=0;i<650;i++){
      const u=r()*w,v=r()<.6?b-r()**2*65:r()*b;
      x.fillStyle=i%4?'#4c36243b':'#fff2d878';x.fillRect(u,v,r()*2+.3,r()*1.4+.5)
    }
    const shade=x.createLinearGradient(0,0,w,0);
    [[0,.34],[.05,.13],[.25,0],[.78,0],[.96,.15],[1,.38]].forEach(([a,b])=>shade.addColorStop(a,'rgba(24,22,23,'+b+')'));
    x.fillStyle=shade;x.fillRect(0,0,w,b);
    return texture(x);
  }
  function boards(x,r,w,h,m,d){
    const unit=h/Math.max(5,Math.round(d/.23));
    for(let y=0,i=0;y<h-.1;y+=unit,i++){
      const l=w/Math.max(1,m/1.95);
      for(let u=-(i%3)*l/3;u<w;u+=l){
        x.save();x.beginPath();x.rect(u,y,l,unit);x.clip();
        x.fillStyle=r()>.5?'#efb1751a':'#2d160f2a';x.fillRect(u,y,l,unit);
        const knot=u+l*(.15+r()*.7),cy=y+unit*.45;
        if(r()>.52)wash(x,knot,cy,unit*.45,unit*.15,'#25170cc7');
        for(let j=0;j<19;j++){
          const yy=y+r()*unit,bend=(yy>cy?1:-1)*unit*.21;
          x.lineWidth=.25+r()*.8;x.strokeStyle=j%3?'#27160f42':'#f9d29636';x.beginPath();x.moveTo(u,yy);
          x.bezierCurveTo(knot-unit,yy,knot-unit*.44,yy+bend,knot,yy+bend);
          x.bezierCurveTo(knot+unit*.5,yy+bend,knot+unit,yy,u+l,yy+unit*.07);x.stroke();
        }
        x.strokeStyle='#1c120ca6';x.lineWidth=1.8;x.strokeRect(u,y,l,unit);
        x.fillStyle='#ffe5bc42';x.fillRect(u+1,y+1,l-1,.8);
        x.fillStyle='#251712b5';x.fillRect(u+3,y+unit*.26,1.6,1.6);x.fillRect(u+3,y+unit*.78,1.6,1.6);
        x.restore()
      }
    }
  }
  function ground(rm,style,old){
    const [m,d]=rm.size,w=m>10?1024:768,h=d>10?1024:768;
    const r=random(rm.title+' ground'),x=canvas(w,h),soil=style==='earth'||style==='gravel'||style==='grass';
    x.fillStyle=css(rm.floor||'#544734');x.fillRect(0,0,w,h);
    if(style==='boards')boards(x,r,w,h,m,d);
    else if(!soil){
      const n=Math.max(1,Math.round(m/(rm.floorTile||1))),k=Math.max(1,Math.round(d/(rm.floorTile||1)));
      for(let a=0;a<n;a++)for(let b=0;b<k;b++){
        const u=a*w/n,v=b*h/k;
        x.drawImage(old.image,u,v,w/n,h/k);
        x.fillStyle=r()<.5?'#15152414':'#edd6a610';x.fillRect(u,v,w/n,h/k);
        if(r()<.045)crack(x,r,u+w/n*.4,v,7,.6);
      }
    } else if(style==='grass'){x.globalAlpha=.5;x.drawImage(old.image,0,0,w,h);x.globalAlpha=1}
    const noise=finish(x,r,soil?'earth':'floor');
    let specularMap=null;
    if(soil){
      const wet=canvas(w/2,h/2),pixels=wet.createImageData(w/2,h/2);
      const a=pixels.data;
      for(let j=0,i=0;j<h;j+=2)for(let u=0;u<w;u+=2,i+=4){
        const v=style==='earth'?Math.round(170*clamp((108-noise[4*(j*w+u)])/45)):0;
        a[i]=a[i+1]=a[i+2]=v;a[i+3]=255;
      }
      wet.putImageData(pixels,0,0);
      if(style==='earth')specularMap=texture(wet);
      const tint=['#6a563f','#a98c67','#826b55','#554c40','#3b352b','#bba58b'];
      for(let i=0;i<(style==='gravel'?25500:11200);i++){
        const u=r()*w,v=r()*h,p=r()**3*(style==='gravel'?4:2.8)+.45;
        const wetness=noise[4*(Math.floor(v)*w+Math.floor(u))];
        if(wetness<102&&r()<.77){
          if(i%21===0){x.fillStyle='#b4c1ac37';x.fillRect(u,v,2+r()*6,.7)}
          continue;
        }
        x.fillStyle='#1a16128a';x.fillRect(u-p,v,p*2,p*.84);
        x.beginPath();x.ellipse(u,v-p*.4,p,p*(.4+.45*r()),r()*3,0,TAU);
        x.fillStyle=tint[Math.floor(r()*tint.length)];x.fill();
        x.fillStyle='#e4cea660';x.fillRect(u-p*.6,v-p,p,.6);
      }
      // 지난 계절의 낙엽은 울타리·수목 근처에만 쌓인다.
      for(const p of rm.props||[]){
        if(!p.at||!/hedge|tree|bush|oak|shrub|ivy/.test(p.model||''))continue;
        const cx=p.at[0]/m*w,cy=p.at[1]/d*h;
        wash(x,cx,cy,w/m*2.5,h/d*2.1,'#18271499');
        for(let k=0;k<95;k++){
          const u=cx+(r()+r()-1)*w/m*2.3,v=cy+(r()+r()-1)*h/d*2.1;
          x.save();x.translate(u,v);x.rotate(r()*TAU);x.scale(.5+r(),.5+r());
          x.fillStyle=['#79502b','#b58343','#756631','#413d1e'][k%4];x.beginPath();x.moveTo(-5,0);
          x.quadraticCurveTo(0,-5,6,0);x.quadraticCurveTo(0,6,-5,0);x.fill();
          x.fillStyle='#efd39574';x.fillRect(-4,0,11,.5);x.restore();
        }
      }
    }
    const edge=x.createLinearGradient(0,0,0,h);
    edge.addColorStop(0,'#090e1766');edge.addColorStop(.09,'#100f1400');edge.addColorStop(.93,'#100f1400');edge.addColorStop(1,'#100f1455');
    if(!rm.outdoor){x.fillStyle=edge;x.fillRect(0,0,w,h)}
    for(const b of rm.buildings||[]){
      const [a,z,bx,bz]=b.rect;
      x.save();x.shadowBlur=28;x.shadowColor='#0c0905';x.fillStyle='#19140c';x.fillRect(a*w/m,z*h/d,(bx-a)*w/m,(bz-z)*h/d);x.restore()
    }
    const map=texture(x);
    return new THREE.MeshPhongMaterial({color:0xd8d2c7,map,specular:specularMap?0x96a6ac:style==='boards'?0x21180e:0x090807,shininess:specularMap?17:32,specularMap});
  }

  function roof(color){
    const x=canvas(768,384),r=random(color);
    x.fillStyle=css(color);x.fillRect(0,0,768,384);
    for(let y=0;y<384;y+=24){
      for(let u=y%48?-18:0;u<768;u+=36){
        x.fillStyle=r()>.4?'#161e32'+(22+(r()*72|0)).toString(16):'#9db1ba28';
        x.fillRect(u,y,36,24);
        x.fillStyle='#10171ecc';x.fillRect(u,y,1.5,24);x.fillRect(u,y+21,36,3);
        x.fillStyle='#ebecdb50';x.fillRect(u+1,y+19,34,1.5);
        x.fillStyle='#01030930';x.fillRect(u,y,36,4+r()*4);
        if(r()<.1)wash(x,u,y+17,18,11,'#93844285')
      }
    }
    finish(x,r,'slate');const t=texture(x);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t
  }
  function architecture(g,b,T){
    const [x,z,X,Z]=b.rect,h=b.h||3,w=X-x,d=Z-z;
    if(w<2||d<2||h<1.8)return;
    const parts=[];
    const piece=(a,y,c,ww,hh,dd)=>{const geo=new THREE.BoxGeometry(ww,hh,dd);geo.translate(a,y,c);parts.push(geo)};
    for(const a of [x,X])for(const c of [z,Z]){
      const dx=a===x?1:-1,dz=c===z?1:-1;
      const count=Math.floor((h-.6)/.33);
      for(let i=0;i<count;i++){
        const l=i%2?.34:.22,k=i%2?.2:.38;
        piece(a+dx*(l/2-.032),.47+(i+.5)*.33,c+dz*(k/2-.032),l,.308,k);
      }
    }
    piece((x+X)/2,h-.18,(z+Z)/2,w+.2,.062,d+.2);
    for(let a=x+.24;a<X;a+=.46)for(const c of [z-.08,Z+.08])piece(a,h-.25,c,.105,.1,.16);
    // 모서리 석재와 처마 받침을 한 번에 그린다.
    const geo=new THREE.BufferGeometry();
    for(const attr of ['position','normal']){
      const a=[];
      for(const p of parts){const t=p.attributes[attr];for(const i of p.index.array)a.push(t.getX(i),t.getY(i),t.getZ(i))}
      geo.setAttribute(attr,new THREE.Float32BufferAttribute(a,3));
    }
    parts.forEach(p=>p.dispose());
    g.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({userData:{fieldwork:true},color:new THREE.Color(b.trim||b.wall||'#cfc6b4').multiplyScalar(.71)})));
    const metal=new THREE.MeshPhongMaterial({userData:{fieldwork:true},color:0x384441,specular:0x9d8054,shininess:23});
    for(const c of [z-.11,Z+.11]){
      const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.048,.048,h-.22,10),metal);
      pipe.position.set(X-.43,(h-.22)/2,c);g.add(pipe);
      for(const y of [.35,h*.53,h-.34]){
        const collar=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.065,10),metal);
        collar.position.set(pipe.position.x,y,c);g.add(collar)
      }
    }
    const rh=b.roofH??Math.min(w,d)*.45;
    for(const [a,c] of b.chimneys||[]){
      for(let i=0;i<3;i++)g.add(T.box(.67+i*.045,.09,.57+i*.045,0x543d33,a,h+rh+.86+i*.105,c,{edges:false}));
      g.add(T.box(.54,.045,.44,0x211c19,a,h+rh+1.15,c,{edges:false}));
    }
  }
  // 소품을 옮기면 다음 refresh에서 접촉 그림자만 한 장 다시 그린다.
  function contacts(floor,group,entries,rm){
    const [w,d]=rm.size;
    const visible=entries.filter(e=>e.visible&&e.box&&!e.p.finish&&e.box.min.y<.18&&e.box.max.y>.16&&e.box.max.x-e.box.min.x<Math.min(w*.91,5));
    const key=visible.map(e=>[e.id,e.box.min.x,e.box.min.z,e.box.max.x,e.box.max.z].join(':')).join('/');
    if(floor.userData.contactKey===key)return;
    floor.userData.contactKey=key;
    let plane=floor.userData.contact;
    if(!plane){
      const c=canvas(512,512);
      plane=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
      plane.position.set(w/2,.002,d/2);plane.rotation.x=-Math.PI/2;
      floor.userData.contact=plane;group.add(plane);
    }
    const ctx=plane.material.map.image.getContext('2d');
    ctx.clearRect(0,0,512,512);
    for(const e of visible){
      const {min:a,max:b}=e.box,dx=(b.x-a.x),dz=(b.z-a.z);
      if(!Number.isFinite(dx+dz)||dx*dz<.004||dz>5)continue;
      const x=256*(a.x+b.x)/w,y=256*(a.z+b.z)/d;
      wash(ctx,x,y,512*(dx*.78+.13)/w,512*(dz*.78+.13)/d,'#0b080693');
      wash(ctx,x,y,512*(dx*.55+.04)/w,512*(dz*.55+.04)/d,'#120d0b6a');
    }
    plane.material.map.needsUpdate=true;
  }
  function paper(x,w,h){
    const r=random('saffron');
    x.fillStyle='#bf9037';x.fillRect(0,0,w,h);
    for(let i=0;i<w;i+=8){x.fillStyle='#5530100e';x.fillRect(i,0,2,h)}
    for(let y=0;y<h+80;y+=128)for(let a=0;a<=w;a+=160){
      x.save();x.translate(a,y);x.strokeStyle='#6c411e82';x.lineWidth=1.7;x.fillStyle='#85531f96';
      for(const k of [-1,1]){
        x.save();x.scale(k,1);
        x.beginPath();x.moveTo(0,-64);x.bezierCurveTo(68,-45,16,30,80,0);x.bezierCurveTo(16,-30,68,45,0,64);x.stroke();
        for(const dir of [-1,1]){
          x.save();x.scale(1,dir);
          x.beginPath();x.moveTo(0,20);x.bezierCurveTo(16,2,28,43,12,44);x.bezierCurveTo(26,29,4,21,0,29);x.fill();
          x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(5,-19,24,-16);x.quadraticCurveTo(14,-2,0,0);x.fill();x.restore()
        }
        x.restore();
      }
      x.fillStyle='#e8c265';x.beginPath();x.arc(0,0,4,0,TAU);x.fill();x.restore()
    }
    for(const y of [40,h-86]){
      x.fillStyle='#57321ea6';x.fillRect(0,y,w,3);x.fillRect(0,y+6,w,1.5);x.fillRect(0,y+17,w,3);
      x.fillStyle='#5e401f9c';for(let i=0;i<w;i+=10){x.beginPath();x.arc(i,y+12,2,0,TAU);x.fill()}
    }
    finish(x,r,'paper');
    for(let i=0;i<27;i++)wash(x,r()*w,h-80,r()*55+9,r()*130+18,'#3a271a22');
    for(let i=0;i<100;i++){x.fillStyle='#f5dd9b50';x.fillRect(r()*w,h*r(),1+r()*2,r()*6)}
  }
  function straw(x,w,h){
    const r=random('wicker');
    x.fillStyle='#ac874d';x.fillRect(0,0,w,h);
    for(let j=0;j<h;j+=4)for(let i=-(j%8);i<w;i+=8){
      x.fillStyle=r()>.48?'#c8a36b':'#b59258';x.fillRect(i,j,7,3);
      x.fillStyle='#614d3657';x.fillRect(i,j,7,1)
    }
    finish(x,r,'mat');
    for(const i of [4,8,14,16,23]){x.strokeStyle='#684324';x.lineWidth=i===8?4:1;x.strokeRect(i,i,w-i*2,h-i*2)}
    wash(x,w*.5,h*.6,w*.63,h*.52,'#ffdc8d35');
  }
  return {wall,ground,roof,architecture,contacts,paper,straw};
})();
