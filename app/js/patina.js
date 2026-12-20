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
  // 테마별 도배 안료와 금박. 별도 오브젝트를 만들지 않고 기존 표면에 구워 낸다.
  const ink=['#654636','#5d4233','#592638','#384752','#264744','#3a493c','#61442c','#185456','#564634','#32435d','#264453','#522f46','#6e2928','#362a40','#702e3b','#284241','#5c4028','#224039','#40435b','#385951'];
  function joinery(x,w,b,len,h,rm){
    if(!rm||h<1.7)return;
    const k=parseInt(rm.theme)||0;
    const sterile=/병실|병동|실험|해부|연구실|세면|욕실|치료|부엌|주방|진료/.test(rm.title);
    const work=/갱도|갱내|광산|권양|막장|터널|지하|옥상|동굴|통로|펌프|공장|다락|천장 위|창고|축사|종유|우물|감방/.test(rm.title);
    const eastern=/다다미|다실|안방|일본식|일식|불당|여관|행랑|일본방/.test(rm.title);
    const silk=!sterile&&!work&&!eastern&&/응접|서재|침실|호텔|손님|객실|홀|무도|살롱|저택|식당|거실|귀빈|부인|사무실|사주실|공작|라운지|별장|양실|서양관/.test(rm.title);
    const tint=ink[k]||ink[0], base=b*(1-Math.min(.39,(sterile?1.24:.89)/h));
    const r=random(rm.theme+' / '+rm.title);
    x.save();
    if(silk){
      const tw=w/Math.max(3,Math.round(len/.49)),th=b/h*.57;
      const t=canvas(80,100);
      t.translate(40,50);
      for(const sign of [1,-1]){
        t.save();t.scale(sign,1);t.strokeStyle='#eedbbb50';t.lineWidth=1.5;
        t.beginPath();t.moveTo(0,-49);t.bezierCurveTo(5,-29,39,-30,39,0);t.bezierCurveTo(39,29,6,30,0,49);t.stroke();
        t.fillStyle=tint+'63';
        t.beginPath();t.moveTo(0,32);t.bezierCurveTo(4,7,32,22,28,-9);t.bezierCurveTo(20,4,6,-7,0,24);t.fill();
        t.beginPath();t.moveTo(0,3);t.quadraticCurveTo(17,-12,0,-31);t.fill();
        t.fillStyle='#f1d29e72';t.beginPath();t.arc(19,-12,3,0,TAU);t.fill();t.restore();
      }
      x.globalAlpha=.48;
      for(let a=0;a<w-.01;a+=tw)for(let y=0;y<base;y+=th)x.drawImage(t.canvas,a,y,tw,th);
      x.globalAlpha=1;
    }
    const cap=work?b*.12:base;
    x.fillStyle=sterile?'#54797589':work?'#241f1b42':silk?'#28160f96':tint+'52';
    x.fillRect(0,cap,w,b-cap);
    const step=w/Math.max(1,Math.round(len/(sterile?.28:work?1.5:eastern?.92:.8)));
    for(let a=0;a<w-.01;a+=step){
      x.fillStyle='#150e1263';x.fillRect(a,cap,1.8,b-cap);
      x.fillStyle='#ffebc657';x.fillRect(a+1.8,cap,1,b-cap);
      if(silk&&step>12){
        x.fillStyle=tint+'59';x.fillRect(a+4,cap+8,step-8,b-cap-28);
        x.strokeStyle='#160f0ead';x.lineWidth=2;x.strokeRect(a+4,cap+8,step-8,b-cap-28);
        x.strokeStyle='#ebbe7c5c';x.lineWidth=1;x.strokeRect(a+5,cap+9,step-10,b-cap-30);
      }
      if(work)for(let i=0;i<3;i++)wash(x,a+4,cap+(b-cap)*r(),2+6*r(),6+r()*44,'#24161038');
    }
    if(sterile)for(let y=cap;y<b;y+=b/h*.16){
      x.fillStyle='#13271f75';x.fillRect(0,y,w,1);
      x.fillStyle='#e3ece880';x.fillRect(0,y+1,w,1);
    }
    for(const y of [cap,b/h*.13]){
      x.fillStyle='#20110864';x.fillRect(0,y-3,w,8);
      x.fillStyle='#f4dfaa93';x.fillRect(0,y-3,w,1.5);
      x.fillStyle='#120d0ba8';x.fillRect(0,y+3,w,2);
      if(silk){x.fillStyle='#c89d579c';x.fillRect(0,y,w,1)}
    }
    x.restore();
  }

  // 창틀에 걸린 빛, 책상과 의자 밑에서 닳은 마루. 고정된 사물에만 적용한다.
  function wear(x,w,h,rm,soil){
    const [m,d]=rm.size, r=random(rm.theme+rm.title+' wear');
    const night=/night|dark|dusk/.test(rm.mood||'');
    const cold=night||[3,9,10,13,15,19].includes(parseInt(rm.theme));
    x.save();x.scale(w/m,h/d);
    for(const p of rm.props||[]){
      if(!p.at||p.if||p.take||p.finish)continue;
      const [a,b]=p.at, kind=p.model||'';
      if(!Number.isFinite(a+b))continue;
      if(!rm.outdoor&&/window|shoji|casement/.test(kind)&&!p.state&&!p.opts?.closed){
        const distance=[b,m-a,d-b,a],side=distance.indexOf(Math.min(...distance));
        if(distance[side]>.45)continue;
        x.save();x.translate(a,b);x.rotate(side*Math.PI/2);
        x.transform(1,0,.31,1,0,.12);
        wash(x,0,.83,1.65,2.8,cold?'#b0cfe735':'#ffe3a743');
        const g=x.createLinearGradient(0,0,0,2.5);
        g.addColorStop(0,cold?'#d1e7fa3e':'#fff1bd58');g.addColorStop(1,'#eddac400');
        x.fillStyle=g;
        for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)x.fillRect(i*.46-.215,.13+j*.77,.426,.729);
        x.restore();
      }
      if(!soil&&/chair|desk|dresser|stool|cabinet|wardrobe|bench/.test(kind)){
        x.save();x.translate(a,b);x.rotate(-(p.rot||0)*Math.PI/180);
        wash(x,0,.52,.79,.51,'#f3c38426');
        for(let i=0;i<14;i++){
          const u=(i%2?1:-1)*(.16+.16*r()),v=.21+r()*.55;
          x.lineWidth=.006+r()*.009;x.strokeStyle=i%3?'#27171363':'#ffedd357';
          x.beginPath();x.moveTo(u,v);x.lineTo(u+r()*.08-.04,v+.06+r()*.3);x.stroke();
        }
        x.restore();
      }
      if(soil&&/tree|oak|shrub|bush/.test(kind)){
        for(let i=0;i<33;i++){
          const u=a-.74+(r()+r()-1)*2,v=b+.32+(r()+r()-1)*2;
          wash(x,u,v,.12+r()*.42,.09+r()*.32,'#1c241d5f',-.42);
        }
      }
      if(soil&&/door|gate|steps|entry/.test(kind)){
        wash(x,a,b,1.38,.78,'#c5a57858');
        for(let i=0;i<70;i++){
          const u=a+(r()+r()-1)*1.28,v=b+(r()+r()-1)*.96;
          x.fillStyle=i%3?'#221d1854':'#eed8a39b';x.fillRect(u,v,.012+r()*.05,.018);
        }
      }
    }
    x.restore();
  }
  const industrial = title => /갱도|갱내|권양장|막장|펌프장|기관고|지하|광산|공장|터널|창고|발전실|석탄|차고/.test(title);
  const stately = title => /무도|저택|호텔|서재|응접|사무실|사주실|경의 방|거실|부인|객실|살롱|서양관|식당/.test(title);
  // Preserve the existing ceiling plane and collision surface. The soft diffuse
  // material avoids the sharp unmotivated light discs of a toon ramp overhead.
  function ceiling(rm){
    const [m,d]=rm.size, metal=industrial(rm.title)||/인쇄소|기관실/.test(rm.title), elegant=stately(rm.title);
    const timber=/다다미|안방|일본식|일식|다실|다락|여관|신사|툇마루/.test(rm.title);
    const w=m>=d?512:Math.max(192,Math.round(m/d*512)),h=d>=m?512:Math.max(192,Math.round(d/m*512));
    const x=canvas(w,h),r=random(rm.theme+rm.title+' soffit');
    x.fillStyle=css(rm.ceiling??(metal?'#796d60':timber?'#937252':'#d5cbb8'));
    x.fillRect(0,0,w,h);
    const cell=metal?1.38:timber?.39:elegant?1.5:1.16;
    const du=w/Math.max(2,Math.round(m/cell)),dv=h/Math.max(2,Math.round(d/(timber?1.78:cell)));
    function panel(a,b,c,e,l){
      x.fillStyle='#160f0b88';x.fillRect(a,b,c,e);
      x.fillStyle='#fff0c8aa';x.fillRect(a+l,b+l,c-l,e-l);
      x.fillStyle=metal?'#281d19bf':'#987c5f7a';x.fillRect(a+l,b+l,c-2*l,e-2*l);
    }
    const base=x.fillStyle;
    for(let i=0;i<w-.01;i+=du)for(let j=0;j<h-.01;j+=dv){
      x.save();x.translate(i,j);
      const l=Math.min(1.9,du/12,dv/12);
      if(metal||elegant||timber){
        panel(0,0,du,dv,l);
        x.fillStyle=base;x.fillRect(2*l,2*l,du-4*l,dv-4*l);
      }
      x.fillStyle=r()>.45?'#4e392313':'#ffdaa213';x.fillRect(0,0,du,dv);
      if(elegant){
        x.strokeStyle='#76523478';x.lineWidth=1.4;x.strokeRect(l*4,l*4,du-8*l,dv-8*l);
        x.strokeStyle='#fff1c887';x.strokeRect(l*4+1,l*4+1,du-8*l-2,dv-8*l-2);
      }
      if(metal)for(const u of [.1,.9])for(const v of [.1,.9]){
        x.fillStyle='#201715aa';x.beginPath();x.arc(du*u,dv*v,l,0,TAU);x.fill();
      }
      x.restore();
    }
    if(metal||timber)for(let y=dv;y<h-.01;y+=dv){
      x.fillStyle='#1f130eb0';x.fillRect(0,y-4,w,8);
      x.fillStyle='#1d181670';x.fillRect(0,y-8,w,4);
      x.fillStyle='#ddb78765';x.fillRect(0,y+3,w,1.3);
    }
    // The recessed ceiling panels stay on the existing plane, above the pendants.
    if(metal||timber||elegant){
      for(let i=0;i<w;i+=du){
        const t=x.createLinearGradient(i,0,i+du,0);
        for(const [u,c] of [[0,'#24140987'],[.05,'#321d102b'],[.18,'#321d1000'],[.90,'#f4d9a810'],[1,'#e9cf9b50']])t.addColorStop(u,c);
        x.fillStyle=t;x.fillRect(i,0,du,h);
      }
      for(let j=0;j<h;j+=dv){
        x.fillStyle=metal?'#271e19cb':'#38210faa';x.fillRect(0,j,w,metal?4:2.4);
        x.fillStyle='#eed7a766';x.fillRect(0,j+(metal?3:1.8),w,.8);
        const t=x.createLinearGradient(0,j,0,j+dv*.3);
        t.addColorStop(0,'#2a180d8f');t.addColorStop(1,'#2a180d00');x.fillStyle=t;x.fillRect(0,j,w,dv*.3);
      }
      if(metal)for(let u=5;u<w;u+=13)for(let v=0;v<h;v+=dv){
        x.fillStyle='#0f0f11cc';x.fillRect(u,v+1,2.3,2);
        x.fillStyle='#d1c5b097';x.fillRect(u,v+1,1,1);
      }
    }
    // Plaster cornices and the cast shadow along the perimeter.
    for(const [inset,weight,col] of [[0,21,'#100d0b42'],[6,3,'#37241f77'],[9,2,'#fff4c890'],[13,1.5,'#41332489']]){
      x.strokeStyle=col;x.lineWidth=weight;x.strokeRect(inset,inset,w-inset*2,h-inset*2);
    }
    for(let i=0;i<44;i++)wash(x,r()*w,r()*h,3+r()*50,1+r()*31,metal?'#23150635':'#4e351217');
    for(let i=0;i<1450;i++){x.fillStyle=i%3?'#2a170d17':'#fff9d952';x.fillRect(w*r(),h*r(),.5+r()*2,.9)}
    const map=texture(x);
    return new THREE.MeshLambertMaterial({map,emissiveMap:map,emissive:metal?0x050403:0x15120c,userData:{fieldwork:true}});
  }
  // Wall relief follows actual positions of windows and doors. All detail is
  // baked, with no new handles, silhouettes, floor objects or raycast targets.
  function relief(x,w,b,len,h,rm,side){
    if(!rm||h<1.7)return;
    const [m,d]=rm.size, r=random(rm.theme+rm.title+side+' relief');
    const metal=industrial(rm.title);
    if(metal){
      const span=w/Math.max(2,Math.round(len/1.54));
      for(let a=0;a<w;a+=span){
        x.fillStyle='#160f1161';x.fillRect(a,0,span*.13,b);
        x.fillStyle='#b4987a60';x.fillRect(a+1,0,2,b);
        x.fillStyle='#1b151593';x.fillRect(a+span*.1,0,2,b);
        for(let y=17;y<b;y+=41){
          x.fillStyle='#170e0dd8';x.beginPath();x.arc(a+span*.055,y,2.9,0,TAU);x.fill();
          x.fillStyle='#e2b58994';x.fillRect(a+span*.055-1,y-2,2,1.6);
          if(r()<.5)wash(x,a+span*.055,y+11,2,19,'#78341263');
        }
      }
      for(const y of [b*.2,b*.79]){
        x.fillStyle='#180e0e73';x.fillRect(0,y,w,8);
        x.fillStyle='#caae8969';x.fillRect(0,y,w,1.6);
      }
    }
    for(const p of rm.props||[]){
      if(!p.at||p.if||p.take||!/window|shoji|casement|door|cabinet|shelf|wardrobe/.test(p.model||''))continue;
      const [a,c]=p.at, gap={n:c,s:d-c,w:a,e:m-a}[side],u={n:a,s:m-a,w:d-c,e:c}[side];
      if(!(gap<.48)||!Number.isFinite(u))continue;
      const center=u*w/len, isWindow=/window|shoji|casement/.test(p.model);
      wash(x,center,b*.59,w/len*1.16,b*.59,'#160e0c75');
      if(isWindow){
        wash(x,center,b*.38,w/len*1.29,b*.46,rm.mood==='night'?'#b7dce244':'#ffe5b575');
        for(let i=0;i<10;i++)wash(x,center+(r()-.5)*w/len,b*.81,1+r()*4,r()*44+9,'#3323112d');
      }
    }
    const border=b/h*.31;
    x.save();x.translate(0,border);
    x.fillStyle='#22151256';x.fillRect(0,0,w,3);
    x.fillStyle='#f6dfbb73';x.fillRect(0,3,w,1.2);
    if(stately(rm.title))for(let i=0;i<w;i+=11){
      x.fillStyle='#321b166a';x.fillRect(i,-10,6,9);
      x.fillStyle='#edd4a96b';x.fillRect(i,-10,1,9);
    }
    x.restore();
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
    if(!outside)joinery(x,w,b,len,h,G.Play?.cur?.stage);
    finish(x,r,outside?'stucco':'paper');
    for(let i=0;i<(outside?9:2);i++)crack(x,r,r()*w,i%2?0:r()*b,6+Math.floor(r()*29),outside?.95:.55);
    for(let i=0;i<650;i++){
      const u=r()*w,v=r()<.6?b-r()**2*65:r()*b;
      x.fillStyle=i%4?'#4c36243b':'#fff2d878';x.fillRect(u,v,r()*2+.3,r()*1.4+.5)
    }
    if(!outside)relief(x,w,b,len,h,G.Play?.cur?.stage,key.slice(-1));
    const shade=x.createLinearGradient(0,0,w,0);
    [[0,.34],[.05,.13],[.25,0],[.78,0],[.96,.15],[1,.38]].forEach(([a,b])=>shade.addColorStop(a,'rgba(24,22,23,'+b+')'));
    x.fillStyle=shade;x.fillRect(0,0,w,b);
    return texture(x);
  }
  function boards(x,r,w,h,m,d,loft){
    const unit=h/Math.max(5,Math.round(d/.23));
    for(let y=0,i=0;y<h-.1;y+=unit,i++){
      // Repaired boards of varying length under the eaves. Independent
      // seed keeps the dust, light pools and other rooms unchanged.
      const l=w/Math.max(1,m/(loft?1.72+loft()*1.32:1.95));
      for(let u=loft?-loft()*l:-(i%3)*l/3;u<w;u+=l){
        x.save();x.beginPath();x.rect(u,y,l,unit);x.clip();
        x.fillStyle=r()>.5?'#efb1751a':'#2d160f2a';x.fillRect(u,y,l,unit);
        const knot=u+l*(.15+r()*.7),cy=y+unit*.45;
        if(r()>(loft ? .83 : .52))wash(x,knot,cy,unit*.45,unit*.15,loft?'#35221571':'#25170cc7');
        for(let j=0;j<19;j++){
          const yy=y+r()*unit,bend=(yy>cy?1:-1)*unit*.21;
          x.lineWidth=.25+r()*.8;x.strokeStyle=j%3?'#27160f42':'#f9d29636';x.beginPath();x.moveTo(u,yy);
          x.bezierCurveTo(knot-unit,yy,knot-unit*.44,yy+bend,knot,yy+bend);
          x.bezierCurveTo(knot+unit*.5,yy+bend,knot+unit,yy,u+l,yy+unit*.07);x.stroke();
        }
        x.strokeStyle=loft?'#20191971':'#1c120ca6';x.lineWidth=loft?1.42:1.8;x.strokeRect(u,y,l,unit);
        x.fillStyle='#ffe5bc42';x.fillRect(u+1,y+1,l-1,.8);
        x.fillStyle='#251712b5';x.fillRect(u+3,y+unit*.26,1.6,1.6);x.fillRect(u+3,y+unit*.78,1.6,1.6);
        x.restore()
      }
    }
  }
function archivalFloor(x,rm,style,r){
  // Millimetre-scale highlights and joints are drawn into the existing level
  // texture, not into the raycast/collision layer. Coordinates are room metres.
  const [w,h]=rm.size,book=parseInt(rm.theme,10);
  if(!book)return;
  const outside=rm.outdoor,wood=style==='boards',tile=style==='tile',tau=Math.PI*2;
  const metal=['#c49761','#bc9762','#959e99','#aa916c','#c39b62','#a3886a','#aaa58b','#aa907b','#c7ab69','#a69875','#af9066','#b7a367','#bd9265','#ba8655','#9a8872','#b79565','#cca765','#a78b65','#879990'][book-1];
  x.save();x.scale(x.canvas.width/w,x.canvas.height/h);
  const box=(a,b,m,n,c)=>{x.fillStyle=c;x.fillRect(a,b,m,n)};
  const stroke=(a,b,c,d,color,width)=>{x.strokeStyle=color;x.lineWidth=width;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
  const moss=(a,b,u,v,color)=>{
    x.save();x.translate(a,b);x.scale(u,v);
    const g=x.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore();
  };
  const ring=(u,v,rad,color,width)=>{x.strokeStyle=color;x.lineWidth=width;x.beginPath();x.arc(u,v,rad,0,tau);x.stroke()};
  function grate(u,v,len){
    x.save();x.translate(u,v);
    moss(0,.08,len*.73,.42,'#10161ab0');
    box(-len/2,-.13,len,.26,'#171a18');
    for(let i=-len/2;i<len/2-.04;i+=.072){
      box(i,-.12,.031,.24,'#5b5344');box(i,-.12,.012,.24,'#c3a882b0');
      box(i+.03,-.11,.009,.22,'#0e0d0c');
    }
    for(const y of [-.15,.11]){
      box(-len/2,y,len,.044,'#353833');box(-len/2,y,len,.012,'#b5a488');
      for(let i=.08;i<len;i+=.4)ring(i-len/2,y+.022,.012,'#171614',.012);
    }
    x.restore();
  }
  function flag(u,v,m,n){
    x.save();x.translate(u,v);x.rotate((r()-.5)*.018);
    box(0,0,m,n,'#282525a8');
    const k=r()*20|0;
    box(.013,.018,m-.025,n-.037,'rgba('+(118+k)+','+(111+k)+','+(99+k)+',.94)');
    stroke(.022,.026,m-.02,.026,'#f6e7c27d',.017);
    stroke(.026,.025,.026,n-.025,'#e5d9b67a',.012);
    stroke(.03,n-.037,m-.02,n-.037,'#211d194f',.025);
    for(let i=0;i<80;i++)box(.03+r()*(m-.06),.04+r()*(n-.08),r()*.032,.015,r()<.46?'#2e2a2445':'#e8e5c940');
    if(r()<.33){
      let a=.1+r()*.3,b=0;
      for(let j=0;j<9;j++){let c=a+r()*.09-.036,d=b+r()*.044;stroke(a,b,c,d,'#171a1b83',.012);a=c;b=d}
    }
    moss(m*r(),n*.82,.42,.24,'#2831275f');x.restore();
  }
  if(tile&&['지하 방','큰 홀과 대계단','대합실'].includes(rm.title)){
    if(book===12&&rm.title==='지하 방'){
      for(let v=0,j=0;v<h;v+=.48,j++)for(let u=j%2?-.33:0;u<w;u+=.66)flag(u,v,.66,.48);
      for(let i=0;i<48;i++)moss(r()*w,r()*h,r()*.71,r()*.37,'#1b282682');
    }else if((book===13&&rm.title==='큰 홀과 대계단')||(book===15&&rm.title==='대합실')){
      // Ochre octagonal tiles with dark corner inserts in the station.
      // Variegated red quarry stone in the great hall.
      const station=book===15,step=station ? .6 : .5;
      for(let u=0;u<w-.01;u+=step)for(let v=0;v<h-.01;v+=step){
        const c=station?['#99826b68','#756e634a','#ad9a8063']:['#59293582','#954d39a6','#571d2483'];
        box(u+.01,v+.01,step-.02,step-.02,c[Math.floor(3*r())]);
        stroke(u,v,u+step,v,'#1d1a18a1',.015);
        stroke(u,v+.02,u+step,v+.02,'#f1c7958a',.008);
        if(station){
          x.save();x.translate(u,v);x.rotate(Math.PI/4);
          box(-.075,-.075,.15,.15,'#3a3530');box(-.062,-.062,.124,.124,'#4e5755');x.restore();
        }else{
          for(let i=0;i<7;i++){
            const u0=u+r()*.42,v0=v+r()*.44;
            stroke(u0,v0,u0+r()*.071,v0+r()*.033,'#edc19a42',.012);
          }
        }
      }
    }
  }
  if(book===1&&rm.title==='별채 다락'){
    // Dust survives under the low eaves. Keep the paper pair legible,
    // with no drawn tracks or stand-in evidence.
    for(const [a,b,u,v] of [[.55,2,.8,3],[4.6,.48,3,1.2],[.54,7.1,2.8,3.7],[5.1,8.7,4.5,3.3]]){
      moss(a,b,u,v,'#37242dba');
      for(let i=0;i<165;i++){
        const t=a+(r()-.5)*u*1.4,z=b+(r()-.5)*v*1.4;
        moss(t,z,.1+r()*.54,.03+r()*.1,i%3?'#3825213b':'#efd59c24');
      }
    }
    // Shaded side of the stairwell and patina where the trunks sit.
    moss(1.06,4.83,1.45,1.85,'#1e17209a');moss(5.05,.63,1.04,.72,'#221a19ce');
    for(let i=0;i<120;i++){
      const z=5.63+r()*3.89;
      stroke(.53+r(),z,4.5+r()*1.6,z+.04*r(),i%3?'#22192515':'#d6b36b1c',r()*.018);
    }
  }
  if(book===8&&rm.title==='이튿날 아침의 복도'){
    // Reflected glazing below the two north-facing sliding panels.
    // The narrow corridor and the closed room have different exposures.
    box(0,.91,3.64,3.64,'#2323396e');
    const fall=x.createLinearGradient(0,.91,0,4.55);
    fall.addColorStop(0,'#28223827');fall.addColorStop(.58,'#1a1a2c12');fall.addColorStop(1,'#101527a1');
    box(0,.91,3.64,3.64,fall);
    x.save();x.beginPath();x.rect(0,.91,3.64,3.64);x.clip();x.transform(1,0,-.37,1,.46,0);
    const shine=x.createLinearGradient(0,1.21,0,3.66);
    shine.addColorStop(0,'#98a5b000');shine.addColorStop(.28,'#e3c99587');shine.addColorStop(1,'#deb77a00');
    for(let i=0;i<4;i++){
      box(.2+i*.86,1.21,.795,2.48,shine);
      for(let j=0;j<2;j++)box(.2+i*.86+(j+1)*.26,1.52,.021,1.69,'#22222b32');
    }
    x.restore();
    moss(.49,1.29,.91,1.77,'#1c152087');moss(3.44,2.8,.54,2.12,'#28182a80');
  }
  if(book===18&&rm.title==='2층 복도'){
    // The two rooms behind the closed doors do not receive the direct
    // light of the landing. Let the runner carry the sightline.
    for(const north of [true,false]){
      const z=north?0:6.37;
      const shade=x.createLinearGradient(0,z,0,z+4.55);
      for(const [f,c] of [[0,'#191524c6'],[.18,'#23203279'],[.75,'#34283455'],[1,'#161722cb']])shade.addColorStop(f,c);
      box(0,z,3.64,4.55,shade);
      moss(.23,z+2.17,1.47,3.26,'#17182a9c');moss(3.45,z+2.26,.66,3,'#16172989');
    }
    moss(5.34,3.36,1.84,2.16,'#33202198');
  }
  if(book===12&&rm.title==='지하 방'){
    // Damp chalk and worn paving, strongest at the column feet and
    // broken at the joints. This does not draw over the trap itself.
    box(0,0,w,h,'#15232d52');
    for(const p of rm.props)if(p.model==='vault-pillar'){
      const [a,b]=p.at;
      moss(a,b,1.38,1.38,'#0d1f24dc');
      for(let i=0;i<74;i++){
        const t=r()*tau,l=.58+r()*.42;
        moss(a+Math.cos(t)*l,b+Math.sin(t)*l,.21,.13,i%4?'#13232a6e':'#9da4984e');
      }
    }
    for(let i=0;i<76;i++){
      const a=.91+2.65*r(),b=3.42+1.98*r();
      moss(a,b,.26+r()*.26,.014+r()*.04,i%3?'#b3bdb542':'#38443d4d');
    }
  }
  if(wood||tile){
    for(let i=0;i<Math.floor(w*h*.92);i++){
      const u=r()*w,v=r()*h,angle=r()*tau,length=.028+r()**3*.19;
      for(let j=0;j<2;j++){
        stroke(u+j*.011,v,u+j*.011+length*Math.cos(angle),v+length*Math.sin(angle),j?'#ffe2b140':'#281c1838',.008);
      }
    }
    if(!outside&&w>3&&h>3&&!/갱도|철로|다다미|목욕|욕실|병실|병동|감방|호실|객차|객실/.test(rm.title)){
      // Thin, worn inlay follows the baseboard; it never points at a lock.
      for(let edge=0;edge<4;edge++){
        x.save();x.translate([0,w,w,0][edge],[0,0,h,h][edge]);x.rotate(edge*Math.PI/2);
        const len=edge%2?h:w;
        for(const z of [.103,.158,.184]){
          box(.18,z,len-.36,.013,'#281c1766');box(.18,z+.011,len-.36,.009,metal+'99');
        }
        for(let j=.32;j<len-.31;j+=.38){
          box(j,.111,.006,.047,'#170d0777');
          if(r()<.5)box(j+.009,.111,.008,.047,'#ffe3b558');
        }
        x.translate(.17,.17);x.rotate(Math.PI/4);
        box(-.06,-.06,.12,.12,'#3e271cc9');box(-.042,-.042,.084,.084,metal+'b0');
        ring(0,0,.024,'#2b211b',.014);x.restore();
      }
    }
  }
  for(const p of rm.props||[]){
    if(!p.at||p.if||p.deco||!p.model)continue;
    const [a,b]=p.at,mod=p.model;
    if(/door|genkan|entrance|gate|threshold/.test(mod)){
      x.save();x.translate(a,b);x.rotate((p.rot||0)*-Math.PI/180);
      moss(0,.22,1.04,.64,outside?'#34332669':'#eed29a29');
      for(let i=0;i<42;i++){
        const u=(r()+r()-1)*.7,v=r()*.57;
        stroke(u,v,u+r()*.036,v+r()*.12,i%3?'#35251b26':'#f6dbbb54',.006+r()*.011);
      }
      x.restore();
    }else if(/stove|fireplace|grate|furnace|hearth/.test(mod)){
      moss(a,b,.96,.78,'#120e0ca0');
      for(let j=0;j<75;j++)box(a+r()-.5,b+r()*.86,.008+r()*.022,.012,j%3?'#312f2d94':'#b0a59082');
    }else if(outside&&/well|fountain|pump|sink|water/.test(mod)){
      moss(a,b,1.84,1.38,'#192828a0');moss(a+.8,b+.5,.78,.53,'#5f79723c');
    }
  }
  if(outside&&!wood&&book!==1){
    for(const b of rm.buildings||[]){
      const [a,,end,z]=b.rect;
      for(let j=a+.08;j<end;j+=.19){
        moss(j,z+.05,.14+r()*.5,.21+r()*.35,'#25332670');
        for(let n=0;n<4;n++)stroke(j+.06*n,z+.14,j+.06*n+r()*.1-.05,z+.14-r()*.13,'#475232bd',.017);
      }
      if(book!==13&&end-a>3&&z+.48<h)grate(end-.76,z+.28,.97);
    }
    for(let j=0;j<Math.floor(w+h);j++){
      const u=j%2?r()*w:r()*.34,v=j%2?h-r()*.46:r()*h;
      moss(u,v,.4,.31,'#322a1e3b');
      for(let i=0;i<8;i++){
        const a=u+.25*(r()-.5),b=v+.21*(r()-.5);
        x.save();x.translate(a,b);x.rotate(tau*r());
        x.fillStyle=['#70502f9c','#6d672e94','#a8854998'][i%3];
        x.beginPath();x.ellipse(0,0,.022,.05,0,0,tau);x.fill();stroke(0,-.052,0,.056,'#e6c59178',.009);x.restore();
      }
    }
  }
  if(book===3&&rm.title==='갱내 사무소'){
    // Coal settles between the outer planks, not in isolated footprints.
    for(const a of [0,w])for(let j=0;j<48;j++){
      moss(a,r()*h,.4+r()*1.54,.52+r(),j%2?'#201b1956':'#1921292e');
    }
    for(let j=0;j<1600;j++){
      const side=j%2?0:w,px=side+(side?-1:1)*r()**2*1.6;
      box(px,r()*h,.02+r()*.07,.008+r()*.017,'#1716175b');
    }
  }
  if(book===13&&rm.title==='도서실과 약품실'){
    // Continue the narrow band through the transverse corridor.
    for(const z of [2.46,7.19,8.82]){
      box(0,z-.066,w,.132,'#291813c7');
      for(const gap of [-.057,.043])box(0,z+gap,w,.014,'#e3b77eb4');
      for(let i=0;i<w;i+=.29){
        stroke(i,z-.028,i+.15,z+.028,'#ca935fb3',.038);
        stroke(i+.15,z+.028,i+.29,z-.028,'#925332b3',.038);
      }
    }
    // Walnut and maple marquetry parallel to the stacks.
    for(const u of [.30,w-.30]){
      box(u-.073,0,.146,h,'#2e1914ad');
      for(const gap of [-.056,.046])box(u+gap,0,.014,h,'#daad6fab');
      for(let j=.18;j<h;j+=.225){
        stroke(u-.036,j,u+.036,j+.104,'#98633c97',.033);
        stroke(u+.036,j+.104,u-.036,j+.21,'#e5b5716d',.033);
      }
    }
  }
  if(book===14&&rm.title==='태평동 막다른 골목'){
    // The centre yard is inaccessible. The drain follows the foot of
    // the interior wall and never crosses the detective's path.
    for(const u of [.36,3.03,w-3.03,w-.36]){
      const start=u<1||u>w-1?0:3;
      box(u-.14,start,.28,h-start,'#312e2d7a');
      for(let j=start;j<h;j+=.48){
        box(u-.128,j,.258,.456,'#90827355');
        box(u-.09,j+.014,.171,.424,'#302b2843');
        if(j%1.44<.49)moss(u,j,.31,.52,'#232d30a0');
      }
    }
  }
  if(book===9&&rm.title==='돌 발코니'){
    // A settled frost. Only the separate snow-walk prop carries footprints.
    box(0,0,w,h,'#9da9bba1');
    for(let i=0;i<160;i++){
      const a=r()*w,b=r()*h;
      moss(a,b,.2+r()*.87,.18+r()*.36,i%4?'#c5d1dd49':'#45516931');
    }
    for(let i=0;i<900;i++){
      const a=r()*w,b=r()*h;
      box(a,b,.013+r()*.035,.012,i%4?'#e0e9f58f':'#49596752');
    }
  }
  if(book===13&&rm.title==='고대 시계실'){
    // Dark basalt expansion strips on the vestibule side of the iron wall.
    // Cool honed marble, with seams aligned to the existing 90 cm tile.
    // No symbols, numerals or traces inside the sealed part of the vault.
    for(let j=2;j*.9<h;j++)for(let i=0;i*.9<w;i++){
      const a=i*.9,b=j*.9;
      box(a+.015,b+.015,.87,.87,(i+j)%2?'#3437436b':'#ede5d332');
      for(let k=0;k<12;k++){
        moss(a+r()*.9,b+r()*.9,.08+r()*.29,.04+r()*.16,k%2?'#211f2a27':'#fff3d71c');
      }
      stroke(a+.028,b+.035,a+.865,b+.035,'#fffbde45',.009);
      stroke(a+.035,b+.028,a+.035,b+.86,'#fffbde35',.009);
      for(const side of [-1,1]){
        const u=a+.45+.43*side;
        stroke(u,b+.02,u-.13*side,b+.14,'#85755d80',.012);
        stroke(u,b+.88,u-.13*side,b+.76,'#85755d80',.012);
      }
    }
    for(const y of [.17,1.38,1.72]){
      box(0,y,w,.078,'#343542cf');
      box(0,y+.009,w,.014,'#b599717d');
      box(0,y+.06,w,.009,'#efd4aa89');
    }
    for(let j=0;j<130;j++)moss(r()*w,1.57+(r()-.5)*.23,.12+r()*.28,.04+r()*.17,'#17141834');
    for(const a of [.31,w-.48]){
      box(a,1.8,.17,h-2,'#403b3795');
      box(a+.012,1.8,.018,h-2,'#ae91706e');
    }
  }
  if(book===14&&rm.title==='부민관 강당'){
    // Terrazzo aisle inlaid between the fixed seat rows. No new prop,
    // line of travel or carpet sound surface is created.
    const c=w/2;
    box(c-1.35,2.7,2.7,h-3.2,'#612d2846');
    for(const sign of [-1,1]){
      const u=c+sign*1.44;
      box(u-.095,2.7,.19,h-3.2,'#4e3232b8');
      for(const dx of [-.084,-.046,.046,.084])box(u+dx,2.7,.017,h-3.2,'#dbb57aab');
      for(let j=2.78;j<h-.6;j+=.23){
        stroke(u-.039,j,u+.039,j+.064,'#d2b781ba',.016);
        stroke(u+.039,j+.064,u-.039,j+.127,'#d2b781ba',.016);
      }
      for(const v of [5,6.4,7.8,9.2])moss(c+sign*4.2,v,1.99,.57,'#30232177');
    }
    for(let j=0;j<3000;j++){
      const a=c+(r()-.5)*5.1,b=2.7+r()*(h-3.2);
      box(a,b,.01+r()*.041,.01+r()*.019,j%3?'#c8ad8a54':'#25171359');
    }
  }
  if(book===13&&rm.title==='앞뜰과 분수'){
    // Rainwater drains on the east side of the chapel, interrupted pavers
    // follow the elevation of the rose window and ring the existing fountain.
    for(let z=2.48;z<13.15;z+=.48)for(let i=0;i<3;i++)flag(12.76+i*.69,z,.69,.48);
    for(let i=0;i<6;i++)for(let j=0;j<2;j++)flag(9.46+i*.55,8.24+j*.48,.55,.48);
    for(let j=0;j<36;j++){
      x.save();x.translate(9,8.6);x.rotate(j*Math.PI/18);
      flag(-.17,1.64,.34,.66);x.restore();
    }
    box(14.83,2.6,.23,10.94,'#3638369a');
    box(14.869,2.6,.148,10.94,'#333a43a0');
    box(14.87,2.6,.012,10.94,'#c7c1af7d');
    for(let j=0;j<34;j++){
      box(14.88+r()*.08,2.66+r()*10.82,.009,r()*.24,'#d4dacf70');
      box(15.06,2.6+j*.32,.05,.29,'#95917a75');
    }
    for(const z of [4.2,11.85]){
      x.save();x.translate(14.943,z);x.rotate(Math.PI/2);grate(0,0,1.03);x.restore();
    }
    for(let j=0;j<120;j++){
      const z=3.3+r()*9.8,u=12.76+(j%2?2.07:0);
      moss(u,z,.12+r()*.26,.21,'#202f2357');
      box(u+(r()-.5)*.32,z,.05,.03,'#62723aa8');
    }
    for(let j=0;j<27;j++){
      const u=11.8+r()*4,z=3.8+r()*9;
      moss(u,z,.64,.42,'#2129364f');
      stroke(u,z,u+.05+r()*.18,z-.012,'#b1c8e36b',.013);
    }
  }
  x.restore();
}

  function ground(rm,style,old){
    const [m,d]=rm.size,w=m>10?1024:768,h=d>10?1024:768;
    const r=random(rm.title+' ground'),x=canvas(w,h),soil=style==='earth'||style==='gravel'||style==='grass';
    x.fillStyle=css(rm.floor||'#544734');x.fillRect(0,0,w,h);
    if(style==='boards')boards(x,r,w,h,m,d,rm.theme==='01-yellow-room'&&rm.title==='별채 다락'?random('loft-boards'):null);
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
    wear(x,w,h,rm,soil);
    archivalFloor(x,rm,style,r);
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
  function bootShadow(){
    const c=canvas(128,128);
    wash(c,64,66,63,51,'#0e0b0ab3');
    for(const x of [51,77])wash(c,x,66,17,29,'#0a0806ba');
    const m=new THREE.Mesh(new THREE.PlaneGeometry(.82,.78),new THREE.MeshBasicMaterial({
      map:texture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,userData:{fieldwork:true}
    }));
    m.name='Shoe contact';m.rotation.x=-Math.PI/2;m.position.y=.004;
    m.userData.noPick=true;m.userData.noMeasure=true;
    return m;
  }
  function contacts(floor,group,entries,rm){
    const [w,d]=rm.size;
    const visible=entries.filter(e=>e.visible&&e.box&&!e.p.finish&&e.box.min.y<.18&&e.box.max.y>.16&&(e.foot||e.box.max.x-e.box.min.x<Math.min(w*.91,5)));
    const key=visible.map(e=>[e.id,e.box.min.x,e.box.min.z,e.box.max.x,e.box.max.z].join(':')).join('/');
    if(floor.userData.contactKey===key)return;
    floor.userData.contactKey=key;
    let plane=floor.userData.contact;
    if(!plane){
      const c=canvas(512,512);
      plane=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
      const terrazzo=entries.some(e=>e.p.model==='jinzoseki-floor');
      // The judge's tatami and rug sit above the original floor sheet.
      const study=rm.theme==='11-shinri-shiken'&&rm.title==='판사의 서재';
      plane.position.set(w/2,study ? .069 : terrazzo ? .031 : .002,d/2);plane.rotation.x=-Math.PI/2;
      floor.userData.contact=plane;group.add(plane);
    }
    const ctx=plane.material.map.image.getContext('2d');
    ctx.clearRect(0,0,512,512);
    // Small wall bounce shadow with soft corners, under all contact marks.
    if(!rm.outdoor)for(let i=0;i<4;i++){
      const edge=ctx.createLinearGradient(0,0,0,Math.min(46,160/(i%2?w:d)));
      edge.addColorStop(0,'#1d141074');edge.addColorStop(.29,'#1d141033');edge.addColorStop(1,'#1d141000');
      ctx.fillStyle=edge;ctx.fillRect(0,0,512,48);ctx.rotate(Math.PI/2);ctx.translate(0,-512);
    }
    ctx.setTransform(1,0,0,1,0,0);
    if(rm.theme==='19-dogura-magura'&&rm.title==='병동 복도'){
      // Worn terrazzo scatters the four existing lights along the run.
      // Leave the hard highlight to Phong. Keep the sheen behind contacts.
      const r=random('ward-polish');
      ctx.save();ctx.scale(512/w,512/d);
      for(const light of rm.lights){
        const [u,,v]=light.at;
        const warm=light.color.startsWith('#f');
        const tint=warm?'#f3c48c':'#a7cfda';
        wash(ctx,u,v,2.18,.82,tint+'42');
        wash(ctx,u,v,1.61,.31,tint+'45');
        for(let j=0;j<97;j++){
          const a=(r()-.5)*2.6,b=(r()-.5)*.61;
          wash(ctx,u+a,v+b,.19+r()*.63,.007+r()*.018,j%4?tint+'2a':'#151f271a',.036*r()-.018);
        }
      }
      // Dark, broken falloff from the foot of the iron cage.
      wash(ctx,17.51,1.37,.9,.58,'#141c23a9');
      for(let i=0;i<70;i++)wash(ctx,17.52-.58*r(),1.07+.6*r(),r()*.52,.008+r()*.03,'#0e181e27');
      ctx.restore();
    }
    const inv=group.matrixWorld.clone().invert(),m4=new THREE.Matrix4(),bb=new THREE.Box3();
    for(const e of visible){
      if(e.p.model==='common:person'&&e.group){
        const theta=e.group.rotation.y, [dx,dz]=e.group.userData.stance||[0,0];
        const u=e.group.position.x+dx*Math.cos(theta)+dz*Math.sin(theta);
        const v=e.group.position.z-dx*Math.sin(theta)+dz*Math.cos(theta);
        ctx.save();ctx.scale(512/w,512/d);ctx.translate(u,v);ctx.rotate(-theta);
        if(rm.title==='갱내 사무소'||rm.title==='역 구내'){
          // Perpendicular to the shoe, a small contact core and a broad
          // low-contrast penumbra. No extra light or free-standing decal.
          wash(ctx,0,.015,.55,.42,'#1a12108f');
          wash(ctx,0,.028,.33,.23,'#19110f8e');
          for(const side of [-1,1]){
            wash(ctx,side*.092,.021,.108,.211,'#0f0d0aa3');
            wash(ctx,side*.091,.024,.075,.142,'#120f0dee');
          }
        }else{
          wash(ctx,0,0,.48,.38,'#100b08a1');
          for(const side of [-1,1])wash(ctx,side*.09,.029,.115,.201,'#100905de');
        }
        ctx.restore();continue;
      }
      const {min:a,max:b}=e.foot||e.box,dx=(b.x-a.x),dz=(b.z-a.z);
      if(!Number.isFinite(dx+dz)||dx*dz<.004||dz>5)continue;
      const x=256*(a.x+b.x)/w,y=256*(a.z+b.z)/d;
      wash(ctx,x,y,512*(dx*.78+.13)/w,512*(dz*.78+.13)/d,'#0b080693');
      wash(ctx,x,y,512*(dx*.55+.04)/w,512*(dz*.55+.04)/d,'#120d0b6a');
      // Ground every table/chair leg at its own footprint, not the furniture centre.
      if(!e.group||e.group.userData.npc||!/(chair|bench|bed|piano|table|desk|stool|shelf|cabinet|stair|wardrobe|chest|sofa|crate|toisu|sakutaku|shosai-tsukue)/.test(e.p.model))continue;
      let left=12;
      e.group.traverse(m=>{
        if(!left||!m.isMesh||!m.visible||m.userData.hull||!m.geometry.boundingBox)return;
        bb.copy(m.geometry.boundingBox).applyMatrix4(m4.multiplyMatrices(inv,m.matrixWorld));
        if(bb.min.y>plane.position.y+.043||bb.max.y<.04)return;
        const a=bb.max.x-bb.min.x,b=bb.max.z-bb.min.z;
        if(a*b>.45||a*b<.0001)return;
        const u=(bb.min.x+bb.max.x)*256/w,v=(bb.min.z+bb.max.z)*256/d;
        wash(ctx,u,v,512*(a*.72+.055)/w,512*(b*.72+.055)/d,'#0d0805b5');
        wash(ctx,u+15/w,v-10/d,512*(a*.78+.10)/w,512*(b*.78+.08)/d,'#0d080559',-.4);
        left--;
      });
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
    const roll=x.createLinearGradient(0,0,w,0);
    for(const [at,col] of [[0,'#27160c87'],[.009,'#fae7ae5d'],[.023,'#3b281621'],[.12,'#f8c86412'],[.68,'#6e391314'],[.98,'#5633181f'],[1,'#4020168a']])roll.addColorStop(at,col);
    x.fillStyle=roll;x.fillRect(0,0,w,h);
    for(let i=0;i<520;i++){
      x.fillStyle=i%3?'#562d1335':'#fff8ca29';x.fillRect(r()*w,r()*h,.5+r()*.68,1+r()*24);
    }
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
  return {ceiling,wall,ground,roof,architecture,contacts,paper,straw,bootShadow};
})();
