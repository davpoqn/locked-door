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
    return {style,start:performance.now(),duration:seen?360:quick?480:650,x:clamp(x,0,1),y:clamp(y,0,1)};
  }
  // Anatomical side offsets, positive away from midline. The support hand
  // arrives first and releases last. Phase is tied to time, not display FPS.
  function pose(g,t,aspect,mood){
    const fov=clamp(2*Math.atan(.62/aspect)*180/Math.PI,58,100);
    const spread=Math.tan(fov*Math.PI/360);
    const dx=clamp((g.x-.5)*.64*spread*aspect,-.126,.126),dy=clamp((.54-g.y)*.62*spread,-.125,.125);
    const mid=step(.32,.7,t),press=step(.25,.44,t)*(1-step(.68,.87,t)),drag=step(.4,.74,t),lift=step(.55,.78,t);
    const main=g.x<.38?'l':'r';
    const together=['leaf','seat','page','slide','fabric','lift','brace','shake','push'].includes(g.style);
    function wrist(side){
      const front=side===main,sign=side==='l'?-1:1;
      const approach=front?step(.025,.37,t)*(1-step(.72,1,t)):step(0,.29,t)*(1-step(.74,1,t));
      let a=front||together?approach:0;
      let out=.088,y=-.163,z=.407,roll=.52,inward=.24,bend=.14,thumb=.24;
      let curl=[.08,.15,.2,.25];
      const grip=(v,point=0)=>{
        thumb=.18+.52*v;curl=[.07+.53*v*(1-point),.1+.61*v,.14+.63*v,.2+.59*v];
      };
      if(!front){
        out=.137;y=-.19;z=.372;roll=.58;inward=.26;bend=.14;
        grip(.18*press);
        if(g.style==='seat'||g.style==='brace'){y+=.045;roll=.18;z+=.026*press;grip(.38*press)}
        if(g.style==='page'){out=.117;roll=.16;grip(.17*press,1);bend=.03}
        if(g.style==='lift'){roll=1.28;out=.116;y+=.053*lift;grip(.65*press)}
        if(g.style==='fabric'){roll=.8;grip(.63*press);out+=.03*drag}
      }
      if(g.style==='leaf'){
        out=.052+.092*mid;y=-.19+.029*mid;z=.4-.021*drag;roll=1.18-.78*mid;
        inward=.16-.35*mid;bend=.24;grip(.25*press);
      }else if(g.style==='shake'){
        out=.104+sign*.034*Math.sin(17*t)*press;y=-.17+.013*Math.cos(17*t)*press;
        roll=1.22;inward=.13;grip(.68*press);
      }else if(g.style==='push'){
        out=.114-.015*mid;roll=.23;z=.326+.108*mid;bend=.62;grip(.11*press);
      }else if(front)switch(g.style){
        case 'part':out=.025+.115*drag;z=.412-.018*lift;roll=1.37;inward=.08;grip(.54*press,.57);break;
        case 'survey':out=.16-.073*mid;y=-.216+.033*press;z=.355;roll=1.02;inward=.32;bend=.36;grip(.67,1);break;
        case 'dust':out=.036+.103*mid;y=-.182+.016*lift;z=.384+.032*press;roll=.14;bend=-.12;grip(.45*press,.82);break;
        case 'heat':out=.135-.046*mid;y=-.14;z=.357+.04*press-.052*lift;roll=1.27;bend=.46;grip(.06+.2*lift);break;
        case 'cord':out=.085+.035*drag;y=-.144-.063*drag;z=.41-.032*drag;roll=1.09;grip(.77*press);break;
        case 'knock':roll=1.05;z=.334+.066*press*Math.pow(Math.sin(12*t),2);grip(.87);bend=.03;break;
        case 'rub':roll=.24;out=.091+.047*Math.sin(15*t)*press;inward=.14;grip(.08);break;
        case 'speak':roll=1.72+.6*mid;y=-.231+.04*press;z=.34;out=.142;inward=.38;bend=.01;grip(.12);break;
        case 'trail':out=.036+.111*mid;roll=.34-.23*drag;y=-.158+.024*Math.sin(mid*Math.PI);bend=-.14;grip(.72,1);break;
        case 'seat':roll=.4+1.6*mid;out=.103-.045*mid;z=.38+.037*press;y=-.147-.076*mid;grip(.51*drag);break;
        case 'slide':roll=1.27-.56*mid;out=.078+.024*drag;z=.423-.113*drag;y=-.156-.043*drag;grip(.92*press);break;
        case 'page':roll=.28+.88*drag;out=.12-.072*drag;z=.413-.057*drag;y=-.174+.062*drag;bend=-.07+.17*drag;thumb=.18+.49*press;curl=[.11+.27*press,.16,.33,.4];break;
        case 'turn':roll=1.2-1.03*mid;out=.073-.013*mid;z=.422-.06*lift;y=-.138-.028*mid;bend=.03;grip(.78*press);break;
        case 'dial':roll=.89-.64*mid;z=.368+.06*press;inward=.31-.2*mid;bend=.19-.17*mid;grip(.75,1);break;
        case 'fabric':roll=.77+.55*drag;out=.074+.06*drag;y=-.195+.089*drag;z-=.063*drag;grip(.85*press);break;
        case 'glass':roll=.17;out=.035+.126*mid;y=-.188+.084*mid;inward=.28-.47*mid;bend=.42;curl=[.035,.025,.055,.12];break;
        case 'lift':roll=1.2+.18*drag;out=.116;y=-.182+.057*lift;z-=.032*lift;grip(.69*press);break;
        case 'pinch':out=.062+.042*lift;roll=.32+.66*drag;thumb=.2+.54*press;curl=[.12+.36*press,.29,.43,.47];z-=.067*drag;y+=.059*lift;break;
        case 'brace':out=.105-.054*drag;roll=.17+.41*drag;bend=.27-.26*mid;z+=.015*press;grip(.29*press,1);break;
        default:out=.13-.085*mid;roll=.98-.76*mid;y+=.022*press;z+=.014*press;grip(.36*press,.85);
      }
      const low=-.59-spread*.08;
      return {out:mix(.229,out+sign*dx*(together ? .59 : 1),a),y:mix(low,y+dy-.028,a),z:mix(.139,z,a),
        roll:mix(.94,roll,a),lift:mix(-.61,bend,a),inward:mix(.17,inward,a),thumb:mix(.34,thumb,a),
        curl:curl.map((v,i)=>mix(.23+i*.056,v,a))};
    }
    return {l:wrist('l'),r:wrist('r'),aspect,fov,light:({night:.31,dusk:.59,lamp:.63})[mood]||.87};
  }
  function render(renderer,g,t,aspect,mood){
    if(!(aspect>0)||!Number.isFinite(aspect))return false;
    const sex=G.Avatar?.sex?.()||'m';
    return G.Hero3D?.fpShot(sex,renderer,'r',0,880,pose(g,t,aspect,mood));
  }
  return {begin,pose,kind,render};
})();
