// 표지 원판. 게임에 실리는 것은 글자를 얹기 전의 종이와 그림뿐이다.
// 브라우저에서 printJacket(권 번호)로 5:7 원화를 그린다. 재인쇄해도 같은 결이 남는다.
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
  switch(n) {
    case 1: { // 노란 방. 빛이 문턱을 지난 자리.
      fill(grad(0,464,'#f4e8c9','#ecdbaf','#c8a060'));
      const room='#3a3931';
      fill('#b68032',0,415,400,145);
      fill(grad(442,555,'#bfa978','#807357'),0,438,400,122);
      fill('#71552e',0,416,400,3);fill('#644a31',0,432,400,7);
      for(let i=-3;i<9;i++)line('#38271640',1,175+i*68,439,120+i*99,565);
      path('M171 438V206H316V438Z','#906123');
      fill('#69471e',167,200,155,11);fill('#deae57',167,199,155,4);
      fill('#463119',179,212,129,226);
      fill('#ffefb8',185,217,119,221);
      path('M183 438H301L161 562H-104Z','#fae6a2');
      path('M303 214L212 232V439L304 438Z','#bb7921');
      path('M210 232L218 231V438L210 440Z','#794811');
      path('M226 245L294 232V327L226 333ZM226 353L294 349V424L226 425Z','#d2942e');
      path('M227 332V245L294 232M227 424V354L294 349','#8f5b1b',3);
      path('M290 234V327L227 332M291 349V424L226 425','#f0c466',1.7);
      dot(room,226,342,4.2);line(room,2.4,226,342,237,341);
      path('M211 438L15 563H174L304 438Z','#635034');
      crop('M0 0H400V438H317V203H174V438H0Z',()=>{
        g.globalAlpha=.26;branch(-25,452,-.99,113,5,'#685734','#82662f',.14);
      });
      grain('#54402b26',442,560,330,22,.6);
      break;
    }
    case 2: { // 뉴욕, 켜진 창 하나
      fill(grad(0,525,'#c0cbc6','#869698','#657578'));
      roofs(391,'#647171',48);
      fill('#303d42',137,327,275,240);
      path('M123 330L160 240H365L413 299V345H124Z','#202d32');
      for(const x of [175,247,319,392]){
        fill('#29373c',x-13,284,29,38);path('M'+(x-20)+' 288l22 -28l19 28Z','#172328');
        windowPane(x-7,289,15,23,'#657272',ink);
        for(const y of [353,436,518]){
          fill('#1f2a2e',x-20,y-6,41,61);
          windowPane(x-14,y,29,48,x===247&&y===353?'#e5b384':'#536269','#202b2e');
          fill('#637071',x-22,y-9,46,3);
        }
      }
      fill('#324045',290,206,24,62);fill('#223036',287,204,30,8);
      for(const y of [327,338,420,498])fill('#18272d',126,y,285,5);
      for(let y=349;y<555;y+=6)line('#989a8b1b',.9,139,y,400,y);
      branch(-15,590,-1.29,130,6,'#263135',null,.18);
      branch(-9,399,-.6,70,5,'#263135');
      for(let x=-6;x<405;x+=11){line(ink,2,x,494,x,560);dot(ink,x,496,2,5)}
      fill(ink,0,507,400,4);fill(ink,0,532,400,3);
      break;
    }
    case 3: { // 바다 위 갱목
      fill(grad(0,422,'#ddcbbb','#d4b69c','#c1896b'));
      dot('#ba6041',130,302,49);
      ridge('#997a68',366,37);ridge('#715e55',401,26);
      fill('#a77a5c',0,413,400,155);
      grain('#fad5a45d',414,558,680,16,.5);
      path('M-5 411H104V390H177L216 406H343L405 389V465L294 458L248 440L0 443Z','#313333');
      for(const [x,y] of [[47,336],[95,390],[312,373]]){
        fill('#393735',x,y,11,428-y);fill('#393735',x-1,y,14,4)
      }
      path('M52 338C65 296 11 324 -17 274L-14 242C29 306 92 289 52 338','#574a424f');
      move(263,419,0,1,()=>{
        for(let j=0;j<5;j++){
          const x=54-j*8.3,y=-j*32;
          line(ink,2.8,-x,y,x-8,y-32);line(ink,2.8,x,y,8-x,y-32);line(ink,3,-x,y,x,y)
        }
        path('M-55 0L-14 -162H14L53 0M-42 0L-7 -162M-16 -158L-116 -14',ink,6);
        fill(ink,-25,-164,48,9);dot(ink,0,-171,13);dot('#bb9378',0,-171,8);
        for(let j=0;j<4;j++)move(0,-171,j*pi/4,1,()=>fill(ink,-1,-10,2,20))
      });
      ridge('#313033',522,21);ridge(ink,540,31,1.7);break;
    }
    case 4: { // 편지와 동백
      fill(grad(0,560,'#3d3a3d','#29282d','#262326'));
      move(186,403,-.31,1,()=>{
        fill('#19171d',-117,-51,261,148);fill('#d6c7b1',-126,-63,256,143);
        path('M-126 80L5 -35L130 80Z','#c9b9a0');
        path('M-126 -60L4 38L130 -60Z','#aa9781');
        path('M-126 -63L4 30L130 -63Z','#e6dac6');
        dot('#873b2e',3,24,13);
        dot('#a04c3a',3,24,10);
      });
      path('M415 507Q288 379 287 310Q278 276 216 244','#78704f',4);
      for(const [x,y,r] of [[285,305,-2.95],[291,330,-.93],[313,388,.02],[335,421,2.05],[268,282,-1.28]]){
        move(x,y,r,1,()=>{
          path('M0 0Q21 -31 83 1Q45 24 0 0','#47544a');path('M0 0Q55 -3 84 0','#837b51',1.2)
        });
      }
      move(230,261,.3,1,()=>{
        for(let i=0;i<17;i++)move(0,0,2.4*i,1-i*.039,()=>dot(['#973b34','#b7523d','#822d28'][i%3],22,0,29,25,.15));
        for(let i=0;i<25;i++)dot('#deac5f',sym()*10,sym()*8,1.9,1);
      });
      dot('#a2493a',87,514,14,7,.35);dot('#933629',113,502,9,6,-.6);
      break;
    }
    case 5: { // 바람을 등진 집과 여름 풀
      fill(grad(0,390,'#e2ddc7','#efdfbd'));
      fill('#77958f',0,324,400,120);
      grain('#ffffdf78',328,435,450,25,.5);
      path('M430 292Q283 290 170 328L110 335L417 343Z','#8d9981');
      birds(106,263,1.3,'#4e5c52');
      ridge('#828456',424,22);
      const wall='#efe5c8', shade='#cbbf9f',tile='#51574b';
      move(253,393,0,1,()=>{
        fill(shade,-61,-64,172,69);
        path('M-91 -60L-48 -98H94L118 -60Z',tile);
        fill(tile,10,-119,10,40);fill(tile,75,-124,11,32);
        for(let i=0;i<2;i++)move(i?56:-42,i?-7:0,0,i ? .91 : 1,()=>{
          path('M-37 21V-68L0 -110L37 -68V20Z',wall);
          path('M-40 -65L0 -114L40 -65',tile,5);
          windowPane(-7,-77,14,20,tile,wall);
          for(const y of [-44,-11])for(const u of [-24,9])windowPane(u,y,15,23,tile,wall)
        });
      });
      fill('#645a42',249,367,18,35);fill('#ded2ae',245,363,27,5);tuft(360,401,95,24,'#4d603f');tuft(176,406,81,14,'#536647');
      path('M-20 346Q129 385 428 410V561H-20Z','#778343');
      path('M249 399Q225 422 167 447T94 570H185Q131 492 195 458T249 399Z','#c8b97c');
      branch(-42,464,-1.23,100,5,'#373d2b','#3f513b',.16);tuft(22,296,57,33,'#364b33');tuft(43,222,37,18,'#405439');
      branch(-25,371,-.25,60,4,'#373d2b','#4b613d');
      for(let j=0;j<2000;j++){
        const x=rnd()*412,y=430+rnd()*135;if((x>73&&x<187&&y>458)||x>158&&x<210&&y<470) continue;
        line(j%3?'#35452945':'#fff8bb59',.4+rnd(),x,y,x+sym()*2+6,y-rnd()*13);
        if(j%26===0)dot('#eee6c6',x,y,2,1.2);
      }
      break;
    }
    case 6: { // 안개 낀 골목
      fill(grad(0,546,'#aeb8b6','#d0ccba','#e3ceb0'));
      roofs(319,'#8f948d',51);
      path('M-10 211L144 328V465H-12ZM410 277L265 361V465H411Z','#656d69');
      for(let j=0;j<11;j++){
        const x=rnd()*100;fill('#727975',x,212+x*.72,8,50);fill('#686f68',369-x,303+x*.6,6,44)
      }
      fill(grad(228,470,'#dfd4bb00','#e1d6c159','#e4d7bd'),0,228,400,256);
      fill(grad(449,560,'#c4b9a0','#686b5f'),0,449,400,120);
      path('M0 463L160 449L-9 514ZM400 458L261 449L404 510Z','#65685e');
      grain('#3e4a4438',472,560,600,16,.8);
      glassLamp(169,387,.36,'#8b8874','#eee4c7');
      glassLamp(330,344,.7,'#626759','#f4e2b6');
      wash(83,249,70,86,'#fbe9b7c2');
      glassLamp(83,286,1.42,'#333d39','#f7dfa8');
      fill('#343938',67,491,32,46);fill('#343938',60,529,47,10);
      path('M58 537L132 562H213L104 531Z','#454a42');
      move(230,471,0,.86,()=>{
        path('M-10 -66Q-13 -78 -4 -79H3L9 -64Q17 -61 16 -44L21 -9H11L8 1H3L-1 -25L-6 0H-11L-13 -14L-20 -16L-15 -59Z','#42463f');
        fill('#42463f',-14,-73,28,3);dot('#434940a6',4,1,18,2)
      });
      break;
    }
    case 7: { // 기슈의 잔물결
      fill(grad(0,390,'#c6d1c7','#d2d6c6','#f6e2bf'));
      dot('#bf7051',277,282,38);
      ridge('#98aea2',389,47,.85);
      path('M-10 342Q106 244 166 377L210 421H-10Z','#6f8c83');
      fill(grad(396,560,'#73968f','#30555a'),0,396,400,165);
      grain('#ecdcb961',398,550,690,28,.55);
      for(let j=0;j<100;j++)dot('#f1c9955a',274+sym()*24,400+rnd()*132,rnd()*18,.65);
      path('M-7 391Q30 389 45 373L76 350L85 309L111 292L128 314L136 333L144 319L163 358L195 365L211 394L251 401L267 415H-10Z','#294a48');
      path('M93 315L110 292L132 338L123 331L125 361L98 339L85 384Z','#51635a');
      for(const [x,y,s] of [[45,378,.63],[101,307,.44],[136,344,.63],[181,387,.42],[73,358,.65]])pines(x,y,s,'#243f3c');
      grain('#c9dfca9f',412,432,140,31,.45);
      boat(287,475,.98,'#192e31');dot('#14293090',287,479,18,1);
      birds(209,244,.7,'#36433b');break;
    }
    case 8: { // 판자 사이, 한 줄기 빛
      fill(grad(40,515,'#483832','#392d27','#211c19'));
      const dark='#201c1a';
      move(209,395,-.42,1,()=>{
        for(let j=0;j<5;j++){
          const y=-120+62*j;
          fill(dark,-350,y,700,4);
          for(let i=0;i<95;i++){
            dot(i%3?'#1915125b':'#b182551f',sym()*290,y+4+rnd()*58,2+rnd()*65,.7+rnd()*1.3,.012*sym());
          }
          for(const x of [-110,178])dot('#211817',x,12+y,3)
        }
        path('M-136 3V-58H133V-2Z','#151617');
        path('M-136 3L131 -14L132 4Z','#ebba77');path('M-135 3L130 4V54Z','#a360355c');
        dot('#ffd695',80,-6,12,4);
        move(-53,-96,-.1,1,()=>{dot(dark,0,0,27,7);dot('#80593c',2,0,19,4);dot(dark,2,0,13,4)});
      });
      path('M218 405L323 349L396 562H214Z','#f3b55b26');
      for(let i=0;i<90;i++)dot('#ecce9477',225+rnd()*97,406+rnd()*151,.2+rnd());
      break;
    }
    case 9: { // 雪
      fill(grad(25,411,'#d5dcd6','#abbfbb','#809892'));
      roofs(378,'#788983');
      path('M-19 420V272H80L124 215L193 301H273V434Z','#233f3c');
      path('M-2 270H73L122 206L197 296H280V309H190L123 228L83 284H-5Z','#e5e5da');
      fill('#27413e',36,220,22,48);fill('#edf0e6',33,217,28,5);
      for(let x=12;x<263;x+=49)for(let y=317;y<408;y+=54){
        windowPane(x,y,22,34,x===110&&y===317?'#dfb37b':'#152d2f','#485653');fill('#ced5c8',x-3,y+34,29,3)
      }
      dot('#142d2e',122,281,12);fill('#627267',121,268,2,25);
      ridge('#f0eee0',427,12);
      path('M-10 491Q96 437 172 447T415 422L411 560H-10Z','#d6dcd4');
      path('M405 479L0 545L128 495L332 467L148 476L399 449Z','#9fb3af9e');
      branch(387,464,-1.93,106,6,'#293d3a',null,.16);dot('#a1b4af',387,465,20,3);
      branch(358,340,-1.08,68,5,'#293d3a');
      for(let j=0;j<11;j++)dot('#536561',116+j*8+(j%2)*13,435+j*6+j*j*.56,1.4+j*.15,2+j*.39,-.38);
      for(let j=0;j<650;j++)dot('#fcfff2aa',400*rnd(),210+273*rnd(),.2+1.25*rnd());
      break;
    }
    case 10: { // 바람이 지난 곶
      fill(grad(0,422,'#273949','#3a5364','#889699'));
      fill(grad(398,562,'#516d74','#1f3947'),0,398,400,165);
      grain('#bcc5b884',404,559,670,28,.7);
      path('M266 265L-12 219V294Z','#efe2b7bd');
      move(279,393,0,.92,()=>{
        path('M-31 0L-14 -121H14L29 0Z',bone);
        path('M14 -119L28 0H5V-119Z','#999e94');
        fill('#252e34',-19,-153,38,36);fill('#f5e7a8',-15,-150,27,23);
        fill(ink,-25,-123,50,6);
        path('M-26 -154L0 -177L23 -154Z',ink);fill(ink,-1,-185,2,18);
        fill(ink,-3,-153,3,35);fill(ink,-5,-83,6,14);fill(ink,-5,-42,6,14);
      });
      path('M74 483L117 471L127 445L164 443L189 402L241 399L256 376L318 373L342 398L372 376L405 370V566L260 562L258 524Z','#222f36');
      path('M189 402L238 400L205 434L145 469ZM259 379L308 375L269 409L243 470L231 415Z','#455355');
      for(let j=0;j<35;j++)tuft(73+rnd()*81,470+rnd()*11,6,1.5,'#e7ebd9');
      birds(94,340,1.1,'#293d48');
      break;
    }
    case 11: { // 벽시계 대신, 말이 멎은 한순간
      fill(grad(0,520,'#dfcbb4','#ebd9ba','#cda781'));
      path('M-4 285L407 447V566H-5Z','#bc8868');
      move(213,371,.38,1,()=>{
        path('M-78 -57L-278 183L-123 269L67 55Z','#795446');
        const brass='#8a6544';
        dot('#51463b',0,-113,24);dot('#e4caa8',0,-113,20);
        fill('#4d4134',-7,-114,14,28);fill('#554735',-14,-119,28,12);
        fill('#665037',-4,-143,8,12);
        dot('#4e4031',0,4,102);dot(brass,0,0,100);dot(ink,0,0,95);dot('#efe2c8',0,0,89);
        for(let i=0;i<60;i++)move(0,0,i*pi/30,1,()=>fill(ink,-1,-83,i%5?1:2.6,i%5?5:12));
        for(let i=1;i<=12;i++){
          const a=i*pi/6;
          g.fillStyle=ink;g.font='17px Georgia, serif';g.textAlign='center';
          g.fillText(String(i*5),Math.sin(a)*60,5-Math.cos(a)*60)
        }
        dot('#755844',0,19,19);dot('#e9dabf',0,19,18);
        line(ink,1.8,0,19,6,7);
        line('#a13d2b',2.7,-17,-4,75,14);dot(ink,0,0,5.5);
      });
      break;
    }
    case 12: { // 마개만 남은 물병
      fill(grad(0,450,'#d8e0d6','#d2dacc','#b2c0b5'));
      path('M0 353L400 329V560H0Z','#829e98');
      path('M50 560L277 338L400 331V508L289 560Z','#d9d7b5');
      path('M260 436L349 365L404 409V522L337 493Z','#a6b497');
      dot('#3e645d',149,456,113,20,-.24);
      move(233,423,-.26,1,()=>{
        path('M-37 9V-72L-68 -102L-69 -171L-36 -202H33L66 -173V-102L36 -72V9Z','#7da79b');
        path('M-37 -72L-68 -103H66L36 -72ZM-34 5H2V-69H-33Z','#acc6ab');
        path('M-68 -102L-30 -118L-22 -167L-69 -171Z','#487e79');
        path('M-30 -118L18 -171L38 -114Z','#dbe2c6');
        path('M-68 -172L-16 -164L30 -201H-37ZM-32 -112L-12 -87L-65 -105Z','#f4eed7');
        path('M30 -201L64 -173L16 -170ZM-23 -115L54 -117L39 -96Z','#638d7e');
        path('M65 -171L64 -103L38 -114L21 -167Z','#87bcb4');
        path('M-35 3V-71L-67 -104L-67 -166L-34 -200L34 -200L64 -173V-102L35 -72L36 3Z','#fbf6e8',3.5);
        path('M-21 -57V-4M-5 -195L-19 -173L-27 -130M-36 -73H31','#fffee7',5);
        dot('#4f8074',0,6,36,5);dot('#d3e4cf',-6,4,25,2);
      });
      path('M24 508L171 462L107 478L94 453L143 453L155 461L225 441L144 481Z','#efe7c2aa');
      break;
    }
    case 13: { // 종루와 장미창
      fill(grad(0,471,'#bcb2a6','#cabbad','#d9b59c'));
      ridge('#98877e',413,66,.54);
      path('M-20 485L83 378L167 429L271 365L415 456V560H-20Z','#504748');
      path('M-9 592V397H72V303L102 208L130 302V362L227 255L327 371V304L385 336V593Z','#393438');
      path('M22 425L69 381L76 329L106 302L130 325V420L226 290L340 392V571H-4Z','#24232a');
      fill('#2d2a2e',96,194,3,44);
      for(let x=80;x<124;x+=15)fill('#a58f78',x,318,6,22);
      for(let j=-2;j<=2;j++)move(227+j*23,464,0,1,()=>{
        path('M-7 48V0Q-6 -8 0 -16Q7 -8 7 0V48Z',j===-1?'#b78267':'#13191b');
      });
      move(227,383,0,1,()=>{
        dot('#15181d',0,0,52);dot('#995046',0,0,44);
        for(let i=0;i<12;i++)move(0,0,i*pi/6,1,()=>{dot('#322b2d',0,-26,8,17);dot('#b46350',0,-26,5,12)});
        dot(ink,0,0,14);dot('#cc8a65',0,0,9);
      });
      for(const [x,y] of [[28,374],[56,336],[348,406],[379,359]])tuft(x,y+128,22,139,'#181d20');
      ridge('#1b1c23',518,12);birds(155,239,.86,'#484145');break;
    }
    case 14: { // 가면극이 끝난 뒤
      fill(grad(0,560,'#833f36','#964e44','#673332'));
      path('M-6 397Q88 444 189 354T431 236M215 393Q379 300 396 460T125 541','#3c2627',14);
      move(209,361,-.3,1,()=>{
        path('M-159 36Q-216 25 -239 -79Q-192 -8 -138 4ZM146 0Q199 37 196 -128Q217 38 156 42Z','#302225');
        path('M-142 -69Q-33 -18 0 -9Q44 -70 139 -54Q154 85 32 74L-8 104L-28 84Q-130 97 -142 -69Z','#532c2b');
        path('M-138 -72Q-43 -70 0 -34Q48 -76 146 -72Q143 69 37 50L0 88L-36 51Q-133 71 -138 -72Z','#e9d4af');
        path('M0 -34Q48 -76 146 -72Q144 69 37 50L0 88Q25 17 0 -34Z','#bb9f80');
        path('M0 -34Q-8 -5 -13 66L0 87L24 41Z','#f6e3c5');
        for(const k of [-1,1]){
          g.save();g.scale(k,1);
          path('M25 3Q46 -33 110 -27Q77 19 25 3Z','#241f24');
          path('M31 -21Q76 -59 120 -45Q78 -47 31 -21Z','#574437');
          g.restore();
        }
        path('M-72 14Q-54 39 -70 41Q-83 40 -72 14','#683632');
      });
      break;
    }
    case 15: { // 새벽 첫 굽이
      fill(grad(0,412,'#e9d6bc','#e8d3bb','#cfaaa0'));
      ridge('#9a9190',344,47,.9);ridge('#736f72',390,53);
      path('M0 361Q163 409 232 414T411 390V563H0Z','#cfb797');
      path('M-12 379Q94 391 251 439L259 424Q119 385 -12 361Z','#484342');
      path('M218 437Q360 485 -12 529L-6 573H246Q420 477 263 431Z','#675851');
      path('M209 424Q380 485 -17 549M252 436Q405 491 136 571','#28272b',6);
      path('M212 424Q387 485 -10 550M254 436Q412 491 144 571','#ecd6b3',2);
      for(let j=0;j<4;j++)move(172-j*54,391-j*12,.2,.9-.035*j,()=>{
        fill('#393737',-46,-15,64,32);fill('#302f31',-48,-19,69,6);fill('#29282b',-48,16,70,6);dot(ink,-36,21,4.8);dot(ink,7,21,4.8);
        for(let u=-41;u<17;u+=11)fill('#c19168',u,-8,6,9)
      });
      path('M227 352C183 328 190 283 62 312Q-2 331 -41 230C115 211 193 229 227 352Z','#e8e0d0');
      for(const [x,y,a,b] of [[-5,237,53,46],[78,262,75,40],[144,276,37,33],[184,311,29,17],[212,328,11,17]])tuft(x,y,a,b,'#ede2d0');
      fill('#26262b',176,362,49,58);fill('#28282a',173,358,54,8);
      fill('#c98b66',182,369,13,15);
      fill(ink,215,344,12,43);fill(ink,212,344,18,6);
      dot('#22212a',236,393,32);dot('#424142',238,392,27);dot('#282829',238,392,22);dot('#e9c38a',237,383,6);
      fill('#242527',180,412,95,12);dot(ink,200,424,8);dot(ink,255,427,8);
      for(let i=0;i<3;i++){const x=327+i*33,y=347-i*35;line('#373436',2+i,x,y,x,452+i*10);fill('#373436',x-16,y+7,32,4)}
      path('M318 355Q355 368 360 320Q384 332 396 284','#373436',1.3);break;
    }
    case 16: { // 헌책방의 남색 포렴
      fill(grad(0,358,'#c6ccc0','#b8bbb0','#c4a98a'));
      path('M-10 237L417 201V567H-10Z','#573f33');
      path('M-8 268L400 228V565H-9Z','#2b2826');
      fill('#d4a865',268,341,99,175);
      path('M-3 224L409 191L407 215L-1 250Z','#273337');
      for(let i=0;i<21;i++)fill('#302e2a',271+i*12,321,3,214);
      fill('#302e2a',254,446,160,6);fill('#302e2a',254,403,160,5);
      for(let j=0;j<4;j++){
        fill('#634835',3,383+j*46,237,8);
        for(let x=0;x<223;){
          const a=4+rnd()*8, b=21+rnd()*16;
          fill(['#ab8357','#b6a27e','#8b573a','#837858'][Math.floor(4*rnd())],x,383+46*j-b,a,b);
          fill('#e7ca8c99',x,387+46*j-b,a,2);
          x+=a+1.7
        }
      }
      for(let j=0;j<5;j++){
        move(43+85*j,258-j*7,-.08,1,()=>{
          const a=116+rnd()*17;
          path('M-40 0H40L37 '+(a-6)+'Q-7 '+(a+4)+' -44 '+(a-7)+'Z',j%2?'#233a44':'#2c454f');
          fill('#72817c',-37,3,69,2);fill('#5c706e',-40,a-12,75,1);
          fill('#2d4049',-31,-9,12,14);fill('#2d4049',19,-9,12,14)
        })
      }
      fill('#282725',0,521,400,40);
      fill('#987252',0,529,213,6);
      for(let j=0;j<6;j++)move(70+sym()*9,518-j*13,sym()*.05,1,()=>{
        fill('#d5c69e',-38,-10,90,11);fill(j%2?'#68382a':'#343632',-43,-12,96,3);fill('#604739',-43,-12,11,13)
      });
      break;
    }
    case 17: { // 동전 속 한 조각의 종이
      fill(grad(0,560,'#e3d6b7','#cbba99'));
      move(190,373,-.18,1,()=>{
        fill('#9b8864',-118,8,240,73);
        fill('#ece2c9',-130,0,249,69);fill('#e2d6b9',26,0,93,69);
        for(let j=0;j<36;j++)dot('#9e916f',39+(j%6)*13,8+Math.floor(j/6)*10,1.6,1.5);
        path('M-131 0L-113 -30H70L105 1Z','#f1e7d1');
        path('M64 0L69 -30L104 0Z','#c9bb98');
        for(let j=0;j<5;j++)line('#9d876a',.74,-112,17+j*8,15-rnd()*63,17+j*8)
      });
      move(169,330,-.25,1,()=>{
        dot('#7f5b3f',-6,12,87);dot('#433d30',0,4,86);
        dot('#ac7049',0,0,86);dot('#785136',0,0,80);
        dot('#a96c44',0,0,74);dot('#65422e',0,0,55);dot('#ab734b',0,0,53);
        for(let i=0;i<64;i++)move(0,0,i*pi/32,1,()=>dot('#d9a46b',0,77,1.8,1.6));
        for(let i=0;i<2;i++)for(let j=0;j<14;j++)move(0,0,(i?1:-1)*(.19+j*.169),1,()=>{
          dot('#70412c',1,65,7,3,.57);dot('#be8b5b',-2,63,5,2,.6)
        });
        // 「二」와 닳은 이삭
        path('M-26 -16L19 -16L26 -21L33 -13H-29ZM-40 16L25 16L32 10L40 20H-38Z','#573c2a');
        line('#da9a62',2,-27,-19,21,-19);line('#da9a62',2,-39,13,24,13);
        for(let j=0;j<900;j++){const a=pi*2*rnd(),r=85*Math.sqrt(rnd());dot(j%2?'#59533675':'#c28e5066',r*Math.cos(a),r*Math.sin(a),rnd()*2,rnd()*2)}
      });
      break;
    }
    case 18: { // 유리 풍경의 종이 꼬리
      fill(grad(0,466,'#c6d4c7','#dbe2d0','#f9eace'));
      ridge('#a7b6a6',407,50);ridge('#788f7d',456,59,.87);ridge('#476459',514,49);
      for(const [x,y] of [[73,514],[88,524],[54,544],[315,561]])pines(x,y,.57,'#334e41');
      path('M420 77Q414 168 265 223Q183 245 117 217M396 132Q350 206 308 303','#394435',3);
      for(const [x,y,r] of [[356,190,2.01],[327,200,1.72],[269,222,2.85],[284,216,-2.78],[192,229,2.13],[160,226,2.41],[374,183,-.03],[323,266,1.1]]){
        move(x,y,r,1,()=>{
          path('M0 0Q29 -21 71 2Q45 15 0 0',rnd()>.5?'#3c5b44':'#6d8459');
          path('M0 0Q40 -4 68 2','#bac18b',.68)
        })
      }
      line('#575443',1.35,222,228,222,338);
      dot('#ffffff40',222,319,57,56);
      path('M180 355C143 325 169 266 222 266S301 324 264 355Z','#648681',2.4);
      path('M181 355C144 319 183 260 225 269M179 320Q174 306 193 286M263 291Q277 308 270 328','#fffcee',3.8);
      dot('#869f96',222,353,44,5);dot('#d5dec8',222,352,41,3);
      path('M203 344L187 335L206 340Q220 324 236 338Q224 346 211 343L195 349Z','#b55740');
      dot('#6b3528',227,337,1.34);dot('#85523d',222,355,6);line('#785d42',1.5,222,354,205,395);
      path('M202 373Q174 460 108 498L133 516Q193 451 218 381Z','#b05741');
      break;
    }
    case 19: { // 시계추가 그리는 호
      fill(grad(0,560,'#383d44','#262b35','#1f232b'));
      path('M45 593V345A155 155 0 0 1 355 345V593Z','#171d23');
      path('M59 582V345A141 141 0 0 1 341 345V582Z','#635a50');
      path('M73 582V345A127 127 0 0 1 327 345V582Z','#121a20');
      crop('M73 582V345A127 127 0 0 1 327 345V582Z',()=>{
        fill(grad(219,542,'#263139','#596569'),82,212,250,366);
        path('M89 410Q209 524 336 408M81 425Q208 548 346 429','#d0c19849',2);
        path('M104 587V365A96 96 0 0 1 296 365V587Z','#121a2266');
        for(let k=0;k<4;k++){
          const m=k*14;
          path('M'+(135+m)+' 560V400a'+(65-m)+' '+(65-m)+' 0 1 1 '+(130-m*2)+' 0V560Z', k%2?'#73827c':'#3b4c50');
        }
        move(199,210,-.27,1,()=>{
          fill('#a48153',-4,0,8,187);
          fill('#ebd09a',-3,0,2,201);dot('#553e31',0,210,49);
          dot('#b68953',0,208,47);dot(grad(158,259,'#dec596','#ac7850','#68432e'),0,209,43);
          path('M-36 205Q-31 179 -10 177','#e9ce97',4);
        });
      });
      break;
    }
    default: throw new RangeError('No plate for volume '+n);
  }
  // 엷은 물감 얼룩, 목판 가장자리의 번짐과 섬유. 글자는 게임이 별도로 조판한다.
  const pixels=g.getImageData(0,0,w,h),a=pixels.data,raw=a.slice();
  const field=new Float32Array(65536);
  for(let i=0;i<field.length;i++)field[i]=sym();
  const noise=(x,y)=>{
    const u=Math.floor(x),v=Math.floor(y),dx=x-u,dy=y-v;
    const q=(v&255)*256,r=((v+1)&255)*256,s=u&255,t=(u+1)&255;
    return (field[q+s]*(1-dx)+field[q+t]*dx)*(1-dy)+(field[r+s]*(1-dx)+field[r+t]*dx)*dy;
  };
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4;
    const fleck=sym(),d=18*fleck+11*sym()+10*noise(x/4,y/4)+6*noise(x/10,y/14)+6*noise(x/32,y/53)+5*noise(x/133,y/143);
    const dx=Math.round(noise(x/19,y/11)*1.4+sym()*1.2),dy=Math.round(noise(y/25,x/21)*1.4+sym()*1.15);
    const src=4*(Math.min(h-1,Math.max(0,y+dy))*w+Math.min(w-1,Math.max(x+dx,0)));
    const f=.65+.3*sym();
    const scratch=rnd()<.012?rnd()*61:0;
    for(let c=0;c<3;c++){
      const p=raw[src+c]*f+(1-f)*raw[i+c];
      a[i+c]=p+d*(.8-(p-100)/550)+scratch*(1-p/256);
    }
  }
  g.putImageData(pixels,0,0);
  for(let j=0;j<5200;j++){
    const x=400*rnd(),y=560*rnd();
    line(j%2?'#442b1a19':'#fff9ed26',rnd()*.64,x,y,x+sym()*3,y+sym()*6);
  }
  return canvas;
}
