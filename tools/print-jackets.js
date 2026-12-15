// 천 표지 원판. 브라우저에서 고운바탕 400·700을 로드한 다음 printJacket(권 번호)를 호출한다.
// 800×1120, 표제·시대·권 번호까지 인쇄한 뒤 canvas.toDataURL("image/jpeg", .94)로 저장한다.
function printJacket(n) {
  const canvas = document.createElement('canvas'), S = 2;
  const w = canvas.width = 400*S, h = canvas.height = 560*S;
  const g = canvas.getContext('2d', {willReadFrequently:true});
  g.scale(S,S);
  let seed = 5003+n*9371;
  const rnd = () => (seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 4294967296;
  const sym = () => rnd()*2-1;
  const pi = Math.PI;
  const fill=(c,x=0,y=0,a=400,b=560)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
  const path=(d,c,b=0)=>{const p=new Path2D(d);if(!b){g.fillStyle=c;g.fill(p)}else{g.strokeStyle=c;g.lineWidth=b;g.stroke(p)}};
  const line=(c,b,x,y,x2,y2)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.lineWidth=b;g.strokeStyle=c;g.stroke()};
  const dot=(c,x,y,a,b=a,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,2*pi);g.fill()};
  const move=(x,y,r,s,f)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
  const grad=(y,z,...cols)=>{const gr=g.createLinearGradient(0,y,0,z);cols.forEach((c,i)=>gr.addColorStop(i/(cols.length-1),c));return gr};
  const wash=(x,y,a,b,c)=>move(x,y,0,1,()=>{g.scale(a,b);const r=g.createRadialGradient(0,0,.01,0,0,1);r.addColorStop(0,c);r.addColorStop(1,c.slice(0,7)+'00');fill(r,-1,-1,2,2)});
  const crop=(d,f)=>{g.save();g.clip(new Path2D(d));f();g.restore()};
  // 물결, 바람에 눕는 풀과 하늘에 남긴 붓 자국
  function grain(c,y1,y2,count,len=22,thick=1.2){
    for(let i=0;i<count;i++){const x=rnd()*430-15,y=y1+rnd()*(y2-y1);dot(c,x,y,.2+rnd()**2*len,.15+rnd()*thick,sym()*.027)}
  }
  function ridge(c,y,amp,freq=1) {
    let s='M-4 600',p=rnd()*50,q=rnd()*33;
    for(let x=-4;x<408;x+=2){
      const u=x*freq;
      s+='L'+x+' '+(y+amp*(.6*Math.sin(p+u/69)+.25*Math.sin(q+u/21)+.13*Math.cos(p+q+u/9)+.08*sym()));
    }
    path(s+'V600Z',c);
  }
  function tuft(x,y,a,b,c){
    dot(c,x,y,a*.82,b*.77);
    for(let i=0;i<115;i++){
      const r=Math.sqrt(rnd()),t=pi*2*rnd();
      dot(c,x+r*a*Math.cos(t),y+b*r*Math.sin(t),a*(.035+rnd()*.13),b*(.08+rnd()*.2),-.24);
    }
  }
  function branch(x,y,a,len,depth,c,leaf=null,b=.08){
    const xx=x+len*Math.cos(a),yy=y+len*Math.sin(a);
    line(c,Math.max(.62,len*b),x,y,xx,yy);
    if(depth>0){
      branch(xx,yy,a+.23*sym(),len*(.63+.23*rnd()),depth-1,c,leaf,b*.9);
      const k=.58+.42*rnd();
      branch(x+(xx-x)*k,y+(yy-y)*k,a+(.34+.63*rnd())*(rnd()<.5?-1:1),len*(.48+.32*rnd()),depth-1,c,leaf,b*.89);
    }else if(leaf)tuft(xx,yy,7+len*.66,4+len*.3,leaf);
  }
  function pines(x,y,k,c){
    move(x,y,0,k,()=>{
      path('M-3 2Q6 -18 -1 -48L-15 -66Q11 -54 4 -18L2 4Z',c);
      for(const [u,v,w] of [[-30,-47,16],[19,-34,22],[10,-53,17],[-9,-65,23],[-13,-25,11]]){
        line(c,2.4,2,v+14,u,v);tuft(u,v,w,w*.32,c)
      }
    });
  }
  function birds(x,y,k,c) {
    for(let i=0;i<3;i++)move(x+i*15*k,y+[-3,7,0][i]*k,sym()*.3,k*(.5+rnd()*.5),()=>path('M-8 -3Q-2 -3 0 1Q3 -4 8 -3Q3 -2 0 4Z',c));
  }
  const bone='#f6efd9', ink='#242828';
  function roofs(y,c,v=20){
    for(let x=-12;x<420;){
      const a=21+rnd()*43,b=y+rnd()*v;
      fill(c,x,b,a+2,260);fill(c,x+3,b-11,4+rnd()*4,20);fill(c,x+2,b-11,8,2);
      if(rnd()<.68) path('M'+x+' '+b+'l'+a*.5+' -14l'+a*.5+' 14Z',c);
      x+=a;
    }
  }
  function boat(x,y,k,c){
    move(x,y,0,k,()=>{
      path('M-29 -6Q-6 -3 30 -8L19 1H-18Z',c);line(c,1.1,-4,-6,18,2);
      dot(c,-4,-16,2.4);path('M-10 -5L-6 -14L-2 -14L3 -5Z',c)
    });
  }
  function windowPane(x,y,a,b,c,s){
    fill(c,x,y,a,b);fill(s,x+a*.5-.85,y,1.7,b);
    fill(s,x,y+b*.42,a,1.6);fill(s,x-2,y+b,a+4,2)
  }
  function glassLamp(x,y,k,c,pane){
    move(x,y,0,k,()=>{
      path('M-5 12H5L7 174H-6ZM-11 6H11L6 21H-6ZM-22 -37L-5 -47L0 -60L5 -47L22 -37Z',c);
      path('M-18 -36H18L12 7H-12Z',c);path('M-15 -33H14L9 3H-10Z',pane);
      line(c,2,-6,-35,-4,4);line(c,2,7,-35,5,4);fill(c,-23,-38,46,3)
    });
  }

  const [title,stock,type,shade,light,accent,locale,style] = [
    ['노란 방','#bf8c37','#241e16','#30291e','#f0cb76','#764427','글랑디에 성   1892',0],
    ['레번워스 저택','#a95537','#211b16','#2b201d','#f2cf93','#49221a','뉴욕   1870년대',0],
    ['봉인된 갱도','#30434b','#e1d2ad','#151e24','#c5c4ac','#c57544','해저 탄광   1937',1],
    ['음수','#562c34','#e9cfaa','#24181c','#dfc5a5','#a95045','도쿄   1920년대',1],
    ['화이트 게이블스','#263f57','#e4c792','#101e2d','#d8c698','#7c9b93','잉글랜드 남부   1910년대',0],
    ['글로버 가 11번지','#82837a','#191c1c','#182323','#ddd1ab','#b37e44','런던   1888',0],
    ['외딴섬의 귀신','#315752','#ebd7ac','#112d2b','#d7caa5','#b16a49','기슈 앞바다   1924',1],
    ['천장 위의 산책자','#5c4432','#eddcba','#201813','#dfc297','#be744a','도쿄   1925',1],
    ['그린 저택','#223d34','#e3d6b6','#101c1a','#dedccb','#be8550','뉴욕   1928',0],
    ['등대의 귀신','#335368','#efdfb4','#122432','#eedeb9','#be6949','일본   1930년대',1],
    ['심리시험','#555338','#ede0b7','#28291e','#c3a770','#8d432d','도쿄   1924',1],
    ['수정 마개','#154945','#e5ce96','#142728','#b7d0bb','#af9157','파리   1911',0],
    ['흑사관','#312d34','#dac399','#14131b','#c6ae85','#984637','가나가와   쇼와 초기',0],
    ['마인','#813e35','#f2dcb3','#281a1c','#e5cc99','#2b5249','경성   1938',2],
    ['장례 기관차','#3c3f40','#eadab8','#1a1b1a','#d1c4a4','#9a493a','일본   1934',1],
    ['D언덕의 헌책방','#9a8968','#1e221c','#252825','#e2cc99','#813a31','도쿄   1924',0],
    ['2전 동화','#384539','#ebd7a9','#17251e','#d59b67','#c98451','도쿄   1922',1],
    ['불연속','#6c755a','#f5edce','#28342f','#dad4ad','#8f392c','일본   1947',1],
    ['도구라 마구라','#2a303d','#e2d5b7','#141520','#c6b698','#9e4b40','후쿠오카   1926',0]
  ][n-1];
  const arc=(c,b,x,y,r,s=0,e=2*pi)=>{g.beginPath();g.arc(x,y,r,s,e);g.lineWidth=b;g.strokeStyle=c;g.stroke()};
  const hatch=(c,step=4,b=.8,slope=0,x0=0,x1=400,y0=-100,y1=700)=>{
    for(let y=y0;y<y1;y+=step)line(c,b,x0,y+sym()*.54,x1,y+slope+sym()*1.4);
  };
  const typeAt=(s,x,y,size,c,font='Gowun Batang',weight=700,m=346)=>{
    g.font=weight+' '+size+'px "'+font+'",serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y,m)
  };
  function ticket(x,y,angle,k) {
    move(x,y,angle,k,()=>{
      fill(shade,4,5,154,84);fill(light,0,0,153,84);
      path('M0 84L76 25L153 84M0 0L74 58L153 0',shade,1.3);
      path('M0 0L74 56L153 0Z',light);dot(accent,74,51,9);
    });
  }
  function oldKey(x,y,r,k){
    move(x,y,r,k,()=>{
      arc(shade,7,0,0,23);arc(shade,4,0,0,15);dot(stock,0,0,12);for(let a=0;a<3;a++)move(0,0,a*2*pi/3,1,()=>{dot(shade,0,-22,8);dot(stock,0,-22,4)});
      fill(shade,-4,21,9,119);
      for(let a of [26,31,95,101,135])fill(shade,-8,a,17,3);
      path('M3 106H21V114H28V125H20V133H3V126H12V120H3Z',shade);
      line(light,1,-1,35,-1,94);arc(light,.9,0,0,23,2.4,5)
    });
  }
  const zone=(x,y,a,b)=>'M'+(x-a)+' '+y+'a'+a+' '+b+' 0 1 0 '+(a*2)+' 0a'+a+' '+b+' 0 1 0 -'+(a*2)+' 0Z';
  function beam(x,y,r){
    move(x,y,r,1,()=>{for(let i=0;i<150;i++){
      let a=sym()*.16;
      line(light+'6b',.54,0,0,(80+80*rnd())*Math.cos(a),140*Math.sin(a));
    }});
  }
  function pine(x,y,k,c){
    move(x,y,0,k,()=>{
      path('M-2 0L0 -79L3 0Z',c);
      for(let i=0;i<110;i++){
        const t=rnd(),a=(t*22+2)*sym();
        line(c,.5+rnd(),0,-84+t*68,a,-84+t*68+Math.abs(a*.68)+sym()*3);
      }
    });
  }
  fill(stock);
  // Printed silhouettes and negative lines
  switch(n) {
    case 1:{
      const p='M130 341V229A80 80 0 0 1 290 229V341Z';
      path(p,shade);
      path('M125 342V227A85 85 0 0 1 295 227V342',shade,1.3);
      path('M139 332V231A71 71 0 0 1 281 231V332Z',light);
      crop('M139 332V231A71 71 0 0 1 281 231V332Z',()=>{
        dot('#f8e0a1',253,221,20);
        ridge('#ad8140',281,37);
        ridge('#72522a',305,22);
        branch(153,356,-1.61,88,6,shade,null,.12);
        branch(302,286,-2.2,33,4,shade);
        hatch(shade+'84',2.3,.69,0,137,285,160,330);
      });
      for(let i=0;i<6;i++){const x=150+i*24;fill(shade,x-2,219,5,114);fill(shade,x-4,248,9,6)}
      fill(shade,134,216,153,7);fill(shade,134,248,153,5);
      for(let i=-2;i<=2;i++)line(shade,3,210,219,210+77*Math.sin(i*.57),222-70*Math.cos(i*.57));
      fill(shade,120,340,180,7);fill(shade,125,349,170,2);
      path('M139 355L280 355L186 451H48Z',light);
      for(let i=0;i<6;i++)path('M'+(148+i*24)+' 355h5l-90 96h-7Z',shade);
      path('M106 391H246L240 397H100Z',shade);
      crop('M48 451H200L245 397H99Z',()=>hatch(stock,2.5,1.2));
      break;
    }
    case 2:{
      move(198,296,-.13,1,()=>{
        for(let i=0;i<2;i++){
          fill(shade, -111+i*3,-90+i*3,227,176);
          fill(i?stock:shade, -109+i*4,-88+i*5,220,170);
        }
        fill('#bb704a',-101,-79,208,152);
        path('M-101 75V-77H107V73H-104ZM-40 -77V-5H-100M-40 -6H-27M-10 -6H26V-77M25 -7H73M86 -7H107M75 75V-8M-63 -7V21M-63 39V75M-13 38H-63M0 38H75',shade,3.5);
        for(let j=0;j<7;j++)line(shade,1.3,75,7+j*7,106,7+j*7);
        for(let i=0;i<3;i++)fill(light,-87+i*75,-79,24,3);
        for(let j=0;j<2;j++)arc(shade,.9,-40+j*114,-6,16,pi*.5,pi);
        line(shade,2,1,-76,1,75);
        hatch(shade+'40',3,.65,-10,-100,107,-72,71);
      });
      ticket(72,320,.25,1.1);
      move(286,234,.55,1.22,()=>{
        dot(stock,0,0,29);oldKey(0,0,0,1);
      });
      break;
    }
    case 3:{
      const p='M45 242L260 213V428L44 439Z';
      crop(p,()=>{
        fill(shade);
        for(let k=0;k<80;k++)line('#afa78f66',.3+rnd(),36,203+rnd()*241,178,342);
        for(let i=0;i<5;i++){
          const d=.76**i, a=114*d,b=151*d;
          move(164,343,0,d,()=>{
            path('M-106 133L-83 -70H71L102 124',stock,15);
            path('M-100 133L-79 -65H65L99 124',light,1.9);
            path('M-101 -72H81',light,3);
          })
        }
        path('M108 456L157 349L66 452M223 455L164 349L257 458',light,2.3);
        fill(shade,133,311,61,56);dot(accent,162,338,4);
      });
      move(98,290,0,.99,()=>{
        line(light,1.1,0,-18,0,3);
        arc(shade,3,0,13,14);fill(shade,-10,22,20,49);fill(light,-12,25,24,40);
        fill(accent,-9,26,15,38);path('M0 61Q-11 61 -1 43Q10 61 0 61',bone);
        for(const y of [20,66,71])fill(shade,-18,y,36,5);
        for(const j of [-1,1])fill(shade,j*12-1.6,23,3,44)
      });
      break;
    }
    case 4:{
      path('M54 347Q102 262 191 233Q201 277 254 326Q194 417 61 415Z',shade);
      path('M51 331Q76 220 155 175Q225 214 262 320Q145 257 51 331Z',shade);
      crop('M58 310Q99 203 155 186Q201 211 247 300Q151 247 58 310Z',()=>{
        for(let i=0;i<70;i++)path('M'+(i*3.5+20)+' 180Q'+(i*3+19)+' 256 '+(i*3+72)+' 318',stock,.95)
      });
      path('M83 340Q137 292 215 320Q160 355 83 340Z',light);
      dot(shade,145,326,19);dot(light,138,320,3);
      ticket(62,373,-.19,1.29);
      break;
    }
    case 5:{
      const p=zone(208,281,132,97);
      path(p,light,1.7);
      crop(p,()=>{
        fill('#859c99');hatch(stock,3,1.2,0);
        fill(light,40,290,300,90);
        grain(shade+'bf',290,380,780,22,.55);
        path('M40 255L334 317V410H40Z',shade);
        fill(light,112,254,91,38);path('M104 256L121 231H191L207 256Z',shade);
        for(let x of [129,169]){
          path('M'+(x-15)+' 258l15 -24l15 24Z',light);
          for(let y of [254,274])for(let u of [x-7,x+4])fill(shade,u,y,6,11)
        }
        for(let i=0;i<8;i++)pine(88+rnd()*24,293,.62+rnd()*.48,shade);
        birds(240,237,1.5,shade);
        for(let j=0;j<80;j++)line(light+'70',.69,61,306+j,308,343+j)
      });
      path('M262 394C270 357 312 371 289 404C264 436 212 370 151 415Q126 431 84 414M264 394L214 431Q195 439 193 426C192 402 269 382 268 395L316 423',light,2.1);
      break;
    }
    case 6:{
      const p='M68 193H348V411H68Z';
      crop(p,()=>{
        fill('#a49f88');roofs(295,'#747971');roofs(333,'#5d625c');
        path('M63 186L148 298V391H64ZM361 228L274 310V380H361Z','#414842');
        fill(grad(215,390,'#e1d5ad00','#cec8aa9c','#decfa9'),48,217,310,215);
        glassLamp(273,303,.42,'#5c6258',light);
        glassLamp(110,250,.94,shade,light);
        hatch(stock+'a0',2,.75,0,66,348,189,411);
        path('M71 399L156 386L64 422ZM369 394L245 383L339 416Z',shade);
        dot(shade,204,329,5);path('M192 376Q195 330 205 333T216 376L212 377V386H207V376H202V386H197V376Z',shade);
        fill(shade,193,325,20,3)
      });
      path(p,shade,2); arc(shade,2,273,235,34);arc(shade,1,273,235,31);for(let j=0;j<12;j++)move(273,235,j*pi/6,1,()=>fill(shade,-.7,-29,1.6,5));path('M258 244L273 235L268 211',shade,2);break;
    }

    case 7:{
      const map='M48 188L131 165L222 180V340L148 352L92 337L48 354Z';
      path(map,light);
      crop(map,()=>{
        fill('#c0ae81',48,199,50,172);
        fill('#b6a276',147,177,48,180);
        for(let x=59;x<210;x+=22)for(let j=0;j<2;j++){
          const y=225+48*j;
          for(let m=0;m<4;m++)fill(shade,x,y+m*5,5+sym()*2,3);
          path('M'+(x+2)+' '+(y-4)+'v-11h22v9',shade,1);
        }
        fill(shade,143,194,9,11);
        path('M171 366L154 288L169 251L141 219L158 228L181 259L166 292L190 339Z',stock);
      });
      path('M42 403L74 375L81 338L102 347L143 302L168 313L182 341L216 328L242 362L265 397Z',shade);
      pines(146,308,.58,shade);pines(79,351,.4,shade);pines(209,348,.62,shade);
      for(let i=0;i<120;i++){const x=150+sym()*95,y=386+rnd()*62;line(i%3?shade:light,.3+rnd(),x,y,x+rnd()*42,y)}
      boat(218,421,.93,light);break;
    }
    case 8:{
      const p='M50 138H250V442H50Z';
      crop(p,()=>{
        fill(shade);
        for(let k=-6;k<8;k++)move(142,295,-.31,1,()=>{
          const y=k*68;
          fill('#473225',-162,y,362,63);
          for(let i=0;i<160;i++){
            const u=rnd()*354-177,v=y+rnd()*63;
            const m=Math.abs(k)<1?12:2;
            path('M'+u+' '+v+' q'+(rnd()*39)+' '+(sym()*m)+' '+(rnd()*96)+' 0',i%5?shade:'#936743',.25+rnd()*.9)
          }
        });
        for(let j=0;j<10;j++)move(123,236,-.34,1,()=>{
          const b=25+sym()*10+j*5;
          path('M'+(-b*1.8)+' 0Q-15 '+(-b)+' '+b+' 0Q-14 '+b+' '+(-b*1.8)+' 0',shade,1.5)
        });
        path('M103 244L196 459H311L143 229Z','#deb77d64');
        dot(shade,119,235,37,21,-.37);dot(light,120,235,26,11,-.37);line(shade,3.3,98,226,140,247);
        path('M74 447V383H125V447ZM95 379V362M77 351Q95 327 113 351Z',shade,5);dot(light,96,352,6);
        for(let i=0;i<100;i++)dot(light+'99',155+sym()*58,244+rnd()*177,.5+rnd()*.58)
      });break;
    }
    case 9:{
      const p='M88 183H329V376H88Z';crop(p,()=>{
        fill('#799182');roofs(280,'#536d5f');fill(shade,122,224,255,170);fill('#172b27',122,253,242,150);
        for(let i=0;i<7;i++)line(light+'55',1,123,237+21*i,343,237+21*i);
        for(let x=139;x<340;x+=39)for(let y=245;y<345;y+=74){
          windowPane(x,y,23,44,x===217&&y===319?'#e2bb75':'#4a6357',shade);fill(light,x-2,y+44,27,1.5)
        }
        branch(78,391,-1.25,90,5,'#102222',null,.16);
        for(let i=0;i<500;i++)dot(light,88+244*rnd(),183+192*rnd(),rnd()*1.6);
      });
      path('M75 368Q120 365 190 370T342 358L321 394L132 387L240 393L130 401L232 406L203 415L328 414Q269 421 313 430L119 427L206 420L67 410L157 403L73 396L109 381Z',light);
      path('M137 396L291 386L260 435L145 427L118 442L299 452L266 419L330 415Z',light);
      for(let i=0;i<105;i++){const x=118+rnd()*167,y=377+rnd()*71;dot(light,x,y,15*rnd(),rnd()*1.4)}
      for(let i=0;i<7;i++)move(216+(i%2?4:-4)+i**1.7,379+i*10.6,-.4,.39+i*.109,()=>{
        dot(shade,0,0,3.2,4.5);dot(shade,0,7,2.4,1.7);
      });break;
    }
    case 10:{
      const p=zone(153,295,111,111);
      crop(p,()=>{
        fill(shade);
        for(let j=0;j<22;j++)arc(stock,1.3,122,287,16+j*7);
        path('M134 276L282 227L288 304Z',light);
        path('M100 380L110 266H132L145 380Z',light);
        path('M128 266L145 380H121V266Z','#8a998e');
        fill(shade,110,307,29,16);
        fill(light,106,252,29,12);fill(light,113,246,15,6);fill(light,119,238,3,9);
        fill(shade,117,254,3,13);
        ridge('#82948b',370,19);
        ridge(shade,385,18);
        grain(light+'9a',375,405,250,32,.45);
      });
      arc(light,1.3,153,295,115);
      path('M205 154L159 213L185 248L169 256L192 284L148 338M172 271L128 263L149 215L111 183M166 256L132 248L74 258L37 237M180 305L234 349L236 403M234 349L268 348M160 214L219 216L225 188',stock,4);
      path('M207 154L159 213L185 248L169 256L192 284L148 338M132 247L74 258L37 237M180 305L234 349L236 403M234 349L268 348',bone,1);
      break;
    }
    case 11:{
      const p='M46 215L137 170L257 212V393L137 372L46 417Z';
      path(p,shade);
      crop('M52 221L137 178L250 217V385L137 364L52 405Z',()=>{
        fill(light);fill('#907346',48,147,89,300);
        hatch(shade+'33',3,.58,-18);branch(35,322,-1.01,51,4,shade,shade,.09);
        for(let j=0;j<26;j++){
          const x=155+rnd()*94;line(shade,.95,x,400,x+sym()*29,310+rnd()*27)
        }
        path('M51 371Q72 319 149 318Q114 345 205 354L168 388L50 420Z','#7d412c');
        path('M69 354Q139 316 122 292C97 256 126 226 158 225Q186 224 198 250Q168 271 175 296Q184 327 198 352Q154 317 146 294Q133 338 69 354Z',shade);
        path('M159 240Q174 253 193 249Q194 262 197 266L192 268Q188 287 175 283L165 310L146 302L152 272Q146 254 159 240Z',bone);
        path('M178 257Q186 259 191 255M153 274Q144 303 133 315',shade,1.7);
        path('M184 275L192 273L187 277Z',accent);
        path('M116 307Q147 277 178 319L147 314L182 342Q160 355 148 347Z',accent);
        path('M127 291Q142 320 188 333L179 345Q142 331 121 297Z',light);
        for(let a=0;a<16;a++)path('M'+(132+a)+' 251 Q'+(152+a)+' 297 '+(56+a*3)+' 357','#493e29',1);
        path('M174 250L181 244L178 253L192 255L181 262L183 270L170 265L163 273L165 262L154 260L168 254L164 246Z',stock);
        line(shade,1,137,179,137,387);
      });
      move(218,402,.36,.75,()=>{
        arc(shade,5,0,-77,10);fill(shade,-7,-74,14,18);
        dot(shade,0,0,64);dot(light,0,0,56);dot('#e2d4b8',0,0,49);
        for(let j=0;j<60;j++)move(0,0,j*pi/30,1,()=>fill(shade,0,-49,j%5 ? .8 : 2,j%5?5:10));
        path('M-16 -26L0 0L34 -15',shade,3);dot(shade,0,0,5)
      });break;
    }
    case 12:{
      for(let j=0;j<27;j++)line(light+'a4',j%3 ? .74 : 1.5,209,305,209+126*Math.cos(j*2*pi/27),305+126*Math.sin(j*2*pi/27));
      const p='M141 222L172 185H238L269 222V301L234 338V418L208 431L176 418V338L141 301Z';
      path(p,stock);path(p,light,2.6);
      path('M172 185L185 222L207 193L227 221L237 186M142 223L186 222L205 296L226 222L269 222M176 338L186 301L142 301L184 222L185 301L207 335L227 301L269 301L227 222V301L236 337',light,1.9);
      path('M143 222L171 186L184 222ZM184 222L227 222L207 296ZM143 300L183 228V300ZM180 338L206 349L232 338L232 416L209 428L179 418Z',light);
      path('M143 223L184 224L143 291ZM250 265L268 229V301L230 299Z',shade);
      path('M227 227L267 300L229 299ZM174 186L237 186L227 217L209 190L187 215Z',accent);
      for(let i=0;i<7;i++)fill(stock,189,360+i*7,16+(i%3)*7,2);
      fill(stock,216,354,5,63);
      for(let j=0;j<9;j++)line(light,.75,146+j*3,229,146,231+4*j);
      break;
    }
    case 13:{
      const p='M109 413V285Q116 221 209 167Q312 227 312 285V413Z';
      path(p,shade);path(p,light,2.4);
      path('M119 410V287Q122 228 209 179Q298 234 302 287V410',light,.8);
      move(209,292,0,1,()=>{
        arc(light,2,0,0,78);arc(light,1,0,0,72);
        for(let i=0;i<12;i++)move(0,0,i*pi/6,1,()=>{
          dot(accent,0,-44,9.5,26);
          path('M0 -68Q-23 -49 0 -22Q23 -49 0 -68M0 -53V-23',light,1.35);
          dot(light,0,-56,4)
        });
        dot(light,0,0,15);dot(accent,0,0,10)
      });
      for(let i=0;i<5;i++)path('M62 '+(411+i*6)+'q50 -24 135 -10T348 '+(395+i*6),light,1.08);
      for(let i=0;i<7;i++)move(i*37+89,412+(i%3)*7-Math.cos(i)*10,0,1,()=>{dot(light,0,0,5.8,3.8,-.4);fill(light,4.2,-23,1.5,24)});
      break;
    }
    case 14:{
      // 가장무도회. 공작의 깃과 얼굴이 없는 가면.
      typeAt('마',151,101,78,type);typeAt('인',259,101,78,type);
      for(let j=0;j<3;j++)move(172+j*14,395,.22+j*.21,.88-j*.065,()=>{
        path('M1 0Q-8 -71 3 -228',shade,2.3);
        for(let k=0;k<96;k++)for(const f of [-1,1]){
          const y=-115-k*1.1,x=(36+sym()*5)*Math.sin(.021*(240+y));
          path('M1 '+y+'q'+(f*x)+' -19 '+(f*x)+' -46',k%5?shade:light,.93);
        }
        dot(shade,3,-227,24,31);dot(accent,3,-226,21,28);
        dot(light,3,-224,15,22);dot(shade,3,-220,11,13);
      });
      move(194,355,-.19,.94,()=>{
        path('M-110 -33C-134 -60 -176 44 -42 68S173 120 183 35Q163 18 149 -5T100 -36',shade,8);
        path('M-129 -42Q-52 -57 0 -28Q44 -65 135 -43Q115 57 30 34L0 66L-27 38Q-100 67 -129 -42Z',shade);
        path('M-127 -56Q-51 -71 0 -38Q44 -73 136 -57Q113 44 28 21L0 57L-27 24Q-101 52 -127 -56Z',light);
        path('M0 -38L16 7L0 57L27 20Q105 38 137 -56Q76 -9 0 -38Z','#ba9463');
        path('M-95 -32Q-54 -42 -24 0Q-70 8 -95 -32M24 -4Q49 -48 105 -39Q75 1 24 -4',shade);
        path('M-100 -43L-48 -35M95 -47L41 -38',shade,1.8)
      });
      break;
    }
    case 15:{
      const p=zone(149,298,103,103);
      path(p,shade);crop(p,()=>{
        fill('#a59780');ridge('#6a6b60',274,22);
        ridge('#514d48',294,28);
        path('M53 295Q298 328 83 396L159 421Q312 325 53 295',shade);
        path('M53 295Q298 328 83 396M153 421Q299 325 53 295',light,2.1);
        path('M-10 166Q206 159 202 287Q178 228 143 248T-10 166Z',light);
        for(const [x,y,a] of [[101,216,33],[135,226,32],[171,242,16],[189,257,10]])tuft(x,y,a,a*.78,light);
        for(let j=0;j<4;j++)move(155-35*j,299-j*7,.2,.68,()=>{
          fill(shade,-30,-19,58,41);
          for(let a=-21;a<=16;a+=13) fill(light,a,-10,8,10);
          fill(shade,-32,-21,62,4)
        });
        fill(shade,142,270,49,47);fill(light,148,276,12,12);fill(shade,192,257,10,44);fill(shade,190,256,14,5);dot(shade,201,302,24);arc(stock,2,201,302,20);dot('#e6c581',201,294,4.8);fill(shade,169,320,61,6);
        hatch(shade+'54',2.1,.64,0,35,255,175,412);
      });
      arc(light,1.5,149,298,110);
      for(let j=0;j<25;j++)move(149,298,pi*.5+j*pi/24,1,()=>{
        dot(light,6,111,8,3.3,-.38);dot('#79856a',-5,108,9,3,.75);
        if(j%3===0){for(let i=0;i<6;i++)move(1,112,i*pi/3,1,()=>dot(light,0,4,2.5,5));dot(accent,1,112,3)}
      });
      path('M132 405L113 442L130 431L133 448L151 408L159 440L168 428L182 436L169 400Z',accent);
      break;
    }
    case 16:{
      const p='M94 190H331V391H94Z';
      crop(p,()=>{
        fill(shade);fill('#c28b4f',130,240,182,147);
        for(let i=0;i<34;i++)fill('#6f442b',99+i*7,240,3,146);
        fill('#562d22',82,205,250,60);
        for(let j=0;j<4;j++)move(113+53*j,207,-.05,1,()=>{
          fill('#334844',0,0,49,76);fill(light,0,67,48,1);
          for(let k=0;k<24;k++)line('#a3ab8935',.6,k*2,0,k*2,70);
        });
        fill(shade,175,281,58,100);fill(shade,90,330,240,6);
        fill(shade,229,306,93,71);
        for(let l=0;l<2;l++)for(let j=0;j<14;j++)fill(j%5?light:accent,240+j*5,313+32*l+rnd()*5,4,22-rnd()*10);
        for(let x=100;x<334;x+=55)fill(shade,x,283,4,128);
        fill(shade,92,369,245,25);
        hatch(shade+'44',2,.84,0,93,338,217,399);
      });
      move(142,390,0,.87,()=>{
        dot(shade,6,24,91,12);dot(light,2,21,77,9);
        arc(shade,7,53,-14,20);arc(light,4,53,-14,20);
        path('M-52 -35Q-45 22 -17 23H15Q45 20 51 -35Z',light);
        dot(shade,0,-35,53,10);dot('#573925',0,-34,45,7);
        path('M-43 -26L-17 2L2 10L-24 9Z','#b7a588');
        path('M-21 -58Q-39 -84 -11 -106M4 -54C-31 -84 41 -78 9 -128',light,2.2);
      });break;
    }
    case 17:{
      move(124,342,-.34,.95,()=>{
        fill('#181e1c',-62,-12,195,112);fill('#cdbe92',-65,-16,191,109);
        for(let i=0;i<6;i++)for(let j=0;j<4;j++){
          const a= Math.floor(rnd()*57)+1;
          for(let k=0;k<6;k++)if(a&(1<<k))dot(shade,-45+26*i+8*(k%2),-4+24*j+6*Math.floor(k/2),2.3);
        }
      });
      move(143,249,-.31,1,()=>{
        dot(shade,3,9,91);dot(light,0,0,92);dot('#97613c',0,0,86);
        arc(shade,2.2,0,0,83);arc(light,2,0,0,52);
        for(let i=0;i<84;i++)move(0,0,i*pi/42,1,()=>dot(shade,0,79,1.75));
        for(let i=0;i<2;i++)for(let j=0;j<16;j++)move(0,0,(i?1:-1)*(.1+j*.163),1,()=>{
          dot(shade,0,65,6.8,3.2,.59);dot(light,0,60,6,2.8,.47);
        });
        path('M-27 -8H14L23 -15L31 -6H-28ZM-39 12H24L29 7L39 17H-36Z',shade);
        line(light,2,-27,-10,16,-10);line(light,2,-36,10,24,10);
        arc(shade,1.2,0,0,48)
      });
      break;
    }
    case 18:{
      const map='M48 187L118 167L178 181L244 169V356L172 372L112 357L48 374Z';
      path(map,light);
      crop(map,()=>{
        fill('#c2bd97',114,140,60,280);
        hatch(stock+'54',2.5,.75,27);
        for(let i=0;i<16;i++)path('M42 '+(188+i*4)+'Q76 '+(256+i*2)+' 122 214T261 '+(262-i*5),stock,.85);
        path('M57 351L113 265L192 314L212 251M96 206L113 265L184 221',shade,1.8);
        for(const [x,y] of [[57,351],[113,265],[192,314],[212,251],[96,206],[184,221]])dot(shade,x,y,4.5);
        path('M64 290L82 272L90 282L105 255L123 288L161 273L202 327L210 342L250 318V385H48Z','#435344');
        for(let j=0;j<18;j++)pine(46+j*13,319+rnd()*63,.47+rnd()*.46,shade);
      });
      path('M57 428C77 362 213 467 233 355S150 251 156 306Q164 336 193 337',shade,3.2);
      move(186,363,.38,1,()=>{
        dot(shade,5,6,36);arc(shade,5,0,-35,8);dot('#c99a56',0,0,34);
        path('M-30 3L33 -4M-12 5L15 17',shade,3);
        dot(shade,-13,6,5);dot(shade,15,17,4);path('M-26 -7Q-17 -33 4 -28',light,2.7)
      });
      break;
    }
    case 19:{
      const p='M97 450V256A111 111 0 0 1 319 256V450Z';
      crop(p,()=>{
        fill(shade);
        for(let j=0;j<7;j++) {
          const a=110-j*14,q=208-a,b=263+j*18;
          path('M'+q+' 463V'+b+'a'+a+' '+a+' 0 0 1 '+2*a+' 0V463',j%2?light:'#757776',j%2?1.3:6.3);
        }
        fill('#d3bfa0',190,367,36,83);
        path('M190 367L216 383V450H190Z',stock);
        move(206,146,-.32,1,()=>{
          fill(light,-2,-5,5,151);dot(shade,0,170,41);dot(accent,0,170,35);arc(light,2.4,0,170,37);
          arc('#e3bd86',2.2,0,170,26,-2.7,-1.1);
        });
        for(let j=0;j<17;j++)move(208,256,j*pi/16-pi/2,1,()=>fill(light,-1,-110,2,j%4?8:18));
      });break;
    }
  }
  if(style===0){
    const units=[...title].reduce((sum,c)=>sum+(c===' ' ? .36 : /[0-9]/.test(c) ? .63 : 1),0);
    typeAt(title,208,96,Math.min(58,313/units),type);

  }else if(style===1){
    const cs=[...title].filter(c=>c!==' ');
    const step=Math.min(60,339/cs.length),size=Math.min(53,step*.95);
    const off=cs.length<5?102:79;
    for(let i=0;i<cs.length;i++) typeAt(cs[i],315,off+i*step,size,type);
    line(type,1.1,276,off-24,276,off+step*(cs.length-1)+21);
  }
  typeAt(locale,207,495,18,type,'Gowun Batang',400,265);
  typeAt(String(n).padStart(2,'0'),208,38,17,type,'Georgia',400);
  // Ink sinks into a textured backing.
  const im=g.getImageData(0,0,w,h), data=im.data, base=data.slice();
  const table=Array.from({length:65536},sym),row=Array.from({length:h},sym),col=Array.from({length:w},sym);
  const fld=(x,y)=>{
    let u=Math.floor(x),v=Math.floor(y);x-=u;y-=v;
    const i=(u+v*256)&65535;
    return (table[i]*(1-x)+table[(i+1)&65535]*x)*(1-y)+(table[(i+256)&65535]*(1-x)+table[(i+257)&65535]*x)*y;
  };
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=4*(y*w+x);
    const X=x/S,Y=y/S,t= Math.min(X,400-X,Y,560-Y);
    const weave=(x%4<2?4:-4)+(y%4<2?3:-3)+Math.sin(x*1.62+y*1.54)*4+row[y]*3+col[x]*4;
    let lightness=weave+sym()*13+7*fld(X/3,Y/4)+5*fld(X/30,Y/40)+9*fld(X/159,Y/104)+4*fld(X/2,Y/35);
    const abr=(Math.max(0,1-t/3)**2*(17+rnd()*125))*(.62+.4*fld(x/23,y/26));
    const dist=Math.min(Math.hypot(X-2,Y),Math.hypot(X,560-Y),Math.hypot(400-X,Y),Math.hypot(400-X,560-Y));
    lightness+=abr+Math.max(0,1-dist/22)*(36+225*rnd()**9)-15*Math.max(0,1-t/13);
    lightness+=13*Math.exp(-(((X-8)/6)**2))-29*Math.exp(-(((X-19)/3.2)**2))+10*Math.exp(-(((X-24)/3)**2));
    const offset=4*(w+1),diff=(i>=offset&&i+offset<base.length)?base[i+offset]-base[i-offset]:0;
    const j=x>1&&x<w-2?i+(rnd()<.23?4*(rnd()>.5?1:-1):0):i;
    const mix=.65+.28*sym();
    for(let k=0;k<3;k++){
      const v=base[i+k]*mix+base[j+k]*(1-mix);
      data[i+k]=v+lightness*(.59+Math.min(v,115)/245)+diff*.22;
    }
  }
  g.putImageData(im,0,0);
  return canvas;
}
