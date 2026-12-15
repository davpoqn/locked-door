// First person inspection. Figure out the action from the visible prop only.
// Never inspect answer keys, hidden clues or future state to decide how to move.
window.G = window.G || {};
G.FieldHands=(()=>{
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const mix=(a,b,t)=>a+(b-a)*t;
  function step(a,b,t){
    const u=clamp((t-a)/(b-a),0,1);
    return u*u*(3-2*u);
  }
  const groups=[
    ['speak',/person|witness|human|red-beard|사람|경관|집사|목격자|사내|할멈/],
    ['part',/fusuma|shoji|amado|미닫이|장지문|맹장지|병풍|덧문/],
    ['survey',/yaneura-(bay|corner)|-house|veranda|ceiling|fushiana|열차|기관차|집터|구간|관사|천장|구멍|계단|통로|틈새|갱도|거적 밑|인형|조각상|시신|사당|바다|골목길/],
    ['dust',/tile|gravel|steps|floor|path|sand|타일|자갈|바닥|흙먼지|마룻바닥|먼지|모래|진흙|발판/],
    ['heat',/fireplace|hibachi|가스등|벽난로|촛대|양초|화로|불꽃|불빛|야간등|촛불|작업등|전등|등잔/],
    ['cord',/rope|cord|끈|새끼줄|밧줄|실타래|노끈|로프|도르래|줄 끝/],
    ['trail',/footprint|boot-print|track|shoe-print|발자|발끝|흔적|자국|핏방울|혈흔|흙길|바퀴 자국/],
    ['leaf',/bush|shrub|hedge|ivy|flower|grass|leaf|plant|수풀|풀숲|화단|넝쿨|덤불|잎|화분|갈대|꽃밭/],
    ['seat',/bench|chair|sofa|seat|의자|벤치|긴의자|소파|평상|좌석/],
    ['slide',/drawer|cupboard|desk|chest|cabinet|shelf|서랍|책상|옷장|찬장|서가|장롱|진열장|문갑/],
    ['page',/letter|newspaper|paper|photo|diary|record|file|note|book|map\b|envelope|card|편지|봉투|종이|문서|일기|장부|쪽지|악보|사진|신문|수첩|엽서|계약서|지도|원고|기록|초대장/],
    ['turn',/door|gate|handle|knob|valve|latch|keyhole|현관|창문|출입|대문|쇠문|손잡이|수도꼭지|빗장|자물쇠|문짝|방문|뒷문/],
    ['dial',/clock|watch|button|switch|dial|radio|시계|다이얼|전화|스위치|단추|버튼|계기판/],
    ['fabric',/cloth|pillow|bed|rug|carpet|curtain|hat\b|coat|이불|천막|손수건|모포|장갑|베개|침대|카펫|커튼|외투|모자/],
    ['glass',/mirror|glass|window|유리|거울|창틀|창가|창살|창고리|액자|그림/],
    ['lift',/bottle|vase|jar|pot\b|mug|cup|lantern|lamp|도자기|단지|항아리|물병|찻잔|유리병|화병|접시|등불|램프/],
    ['pinch',/coin|ring|key\b|thread|chain|jewel|pin\b|열쇠|동전|반지|목걸이|보석|실오라기|성냥|머리카락|바늘|조각/],
    ['page',/scroll|hanshi|log\b|전보|서류|달력|우편|책자|편람|잡지|지폐|장부|차림표|화선지|두루마리|압지|약도|일지|협박장|안내서|지갑|유서|수표|서신|봉함|증서|필사본|원서|증거물 판/],
    ['fabric',/beret|shawl|vest\b|zabuton|가방|양복|치마|숄|방석|베레모|목도리|구두|나막신|베일|신발|양말/],
    ['turn',/panmun|doa\b|hiraki-do|여닫이|판문|쪽문|쪽 문|방 문|문$|장치|금고/],
    ['glass',/창$|들창|문살|mado\b|화상|초상|그림자/],
    ['slide',/oshiire|bako|dansu|벽장|화장대|책장|찻장|선반|탁자|밥상|찬합/],
    ['brace',/tree|stone|wall|fence|pillar|wood|crate|cart|plank|나무|바위|기둥|담장|울타리|벽돌|돌담|판자|상자|수레|탄차|갑옷|불단|벽감|수납함|마차|함석벽/],
  ];
  function kind(p){
    if(p.model==='common:person')return 'speak';
    const title=String(p.name||'').toLowerCase(),model=String(p.model||'').split(':').pop().toLowerCase();
    const semantic=groups.find(([,re])=>re.test(title))||groups.find(([,re])=>re.test(model));
    return semantic?.[0]||(p.take?'pinch':p.lock?'dial':'feel');
  }
  function begin(p,x,y,seen){
    const style=kind(p), quick=style==='speak'||style==='dial'||style==='pinch';
    return {style,start:performance.now(),duration:style==='speak'?90:seen?400:quick?540:650,x:clamp(x,0,1),y:clamp(y,0,1)};
  }
  // One arm comes in from its own side. Settle before loading the fingers,
  // then let go before the elbow leads the return. Never reach at a person.
  function pose(g,t,aspect,mood){
    const fov=clamp(2*Math.atan(.62/aspect)*180/Math.PI,58,100);
    const spread=Math.tan(fov*Math.PI/360);
    const dx=clamp((g.x-.5)*.65*spread*aspect,-.126,.126),dy=clamp((.54-g.y)*.58*spread,-.1,.11);
    const mid=step(.37,.69,t),press=step(.32,.47,t)*(1-step(.65,.81,t)),drag=step(.42,.7,t),lift=step(.53,.77,t);
    const main=g.x<.43?'l':'r';
    const approach=step(0,.38,t)*(1-step(.69,1,t));
    const follow=step(.06,.4,t)*(1-step(.73,1,t));
    const release=step(.7,1,t);
    function wrist(side){
      const front=side===main,sign=side==='l'?-1:1;
      if(!front||g.style==='speak')return {out:.28,y:-.68,z:.1,roll:.83,inward:.1,lift:-.6,thumb:.35,curl:[.21,.26,.32,.38]};
      let out=.088,y=-.163,z=.407,roll=.52,inward=.24,bend=.14,thumb=.24;
      let curl=[.08,.15,.2,.25];
      const grip=(v,point=0)=>{
        thumb=.18+.52*v;curl=[.07+.53*v*(1-point),.1+.61*v,.14+.63*v,.2+.59*v];
      };
      if(g.style==='leaf'){
        out=.055+.104*mid;y=-.196+.038*Math.sin(mid*Math.PI);z=.387-.019*drag;roll=.29-.34*mid;
        inward=.19-.22*mid;bend=.56+.054*mid;thumb=.24+.045*press;
        curl=[.035,.045+.034*press,.07+.052*press,.11+.064*press];
      }else if(g.style==='shake'){
        out=.104+sign*.034*Math.sin(17*t)*press;y=-.17+.013*Math.cos(17*t)*press;
        roll=1.22;inward=.13;grip(.68*press);
      }else if(g.style==='push'){
        out=.114-.015*mid;roll=.23;z=.326+.108*mid;bend=.62;grip(.11*press);
      }else switch(g.style){
        case 'part':out=.025+.115*drag;z=.412-.018*lift;roll=1.37;inward=.08;grip(.54*press,.57);break;
        case 'survey':out=.16-.073*mid;y=-.216+.033*press;z=.355;roll=1.02;inward=.32;bend=.36;grip(.67,1);break;
        case 'dust':out=.036+.103*mid;y=-.182+.016*lift;z=.384+.032*press;roll=.14;bend=-.12;grip(.45*press,.82);break;
        case 'heat':out=.135-.046*mid;y=-.14;z=.357+.04*press-.052*lift;roll=1.27;bend=.46;grip(.06+.2*lift);break;
        case 'cord':out=.085+.035*drag;y=-.144-.063*drag;z=.41-.032*drag;roll=1.09;grip(.77*press);break;
        case 'knock':roll=1.05;z=.334+.066*press*Math.pow(Math.sin(12*t),2);grip(.87);bend=.03;break;
        case 'rub':roll=.24;out=.091+.047*Math.sin(15*t)*press;inward=.14;grip(.08);break;
        case 'trail':out=.036+.111*mid;roll=.34-.23*drag;y=-.158+.024*Math.sin(mid*Math.PI);bend=-.14;grip(.72,1);break;
        case 'seat':roll=.18-.17*mid;out=.102-.045*mid;z=.32+.016*press;y=-.152-.015*mid;
          inward=.13;bend=.63-.065*press;thumb=.25;curl=[.044,.059,.086,.132];break;
        case 'slide':roll=1.27-.56*mid;out=.078+.024*drag;z=.423-.113*drag;y=-.156-.043*drag;grip(.92*press);break;
        case 'page':roll=.28+.88*drag;out=.12-.072*drag;z=.413-.057*drag;y=-.174+.062*drag;bend=-.07+.17*drag;thumb=.18+.49*press;curl=[.11+.27*press,.16,.33,.4];break;
        case 'turn':roll=.67-.69*step(.45,.65,t);out=.066-.019*mid;z=.386-.041*lift;y=-.142-.011*mid;
          inward=.16;bend=.56-.04*press;thumb=.27+.46*press;curl=[.095+.28*press,.12+.41*press,.19+.42*press,.24+.39*press];break;
        case 'dial':roll=.89-.64*mid;z=.368+.06*press;inward=.31-.2*mid;bend=.19-.17*mid;grip(.75,1);break;
        case 'fabric':roll=.77+.55*drag;out=.074+.06*drag;y=-.195+.089*drag;z-=.063*drag;grip(.85*press);break;
        case 'glass':roll=-.18;out=.035+.126*mid;y=-.188+.084*mid;inward=.28-.34*mid;bend=.62;thumb=.26;curl=[.035,.025,.055,.12];break;
        case 'lift':roll=1.2+.18*drag;out=.116;y=-.182+.057*lift;z-=.032*lift;grip(.69*press);break;
        case 'pinch':out=.062+.042*lift;roll=.32+.66*drag;thumb=.2+.54*press;curl=[.12+.36*press,.29,.43,.47];z-=.067*drag;y+=.059*lift;break;
        case 'brace':out=.105-.054*drag;roll=.17+.41*drag;bend=.27-.26*mid;z+=.015*press;grip(.29*press,1);break;
        default:out=.13-.085*mid;roll=.98-.76*mid;y+=.022*press;z+=.014*press;grip(.36*press,.85);
      }
      const arc=4*approach*(1-approach);
      return {out:mix(.246,out+.006+sign*dx*.83,approach)+arc*.008,
        y:mix(-.48-.065*spread,y+dy-.041,approach)+arc*(.056-.102*release),
        z:mix(.13,z,approach)-arc*.023,
        roll:mix(.83,roll,follow),lift:mix(-.19,bend,follow),inward:mix(.53,inward+.3,follow),
        thumb:mix(.34,thumb,follow),curl:curl.map((v,i)=>mix(.23+i*.056,v,step(.035+i*.016,.38,t)*(1-release)))};
    }
    const grip=['turn','cord','pinch','slide','lift','fabric','knock'].includes(g.style);
    const sweep=({seat:-.116,leaf:.189,part:.17,trail:.18,dust:.163,glass:.162,rub:.13})[g.style]||0;
    const across=g.style==='rub'?Math.sin(15*t)*press:mid-.5;
    const aim={side:main,grip,weight:step(.225,.38,t)*(1-step(.69,.815,t)),
      x:clamp(g.x+(main==='l'?-1:1)*across*sweep,.17,.83),
      y:clamp(g.y+(g.style==='glass'?-.08*across:g.style==='seat'?.032:0),.39,.76)};
    return {l:wrist('l'),r:wrist('r'),aspect,fov,aim,
      light:({night:.16,dusk:.32,lamp:.39})[mood]||.5};
  }
  function render(renderer,g,t,aspect,mood){
    if(!(aspect>0)||!Number.isFinite(aspect))return false;
    if(g.style==='speak')return true;
    const sex=G.Avatar?.sex?.()||'m';
    return G.Hero3D?.fpShot(sex,renderer,'r',0,880,pose(g,t,aspect,mood));
  }
  return {begin,pose,kind,render};
})();
