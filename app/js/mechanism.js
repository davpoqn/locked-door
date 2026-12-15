// Small sectional drawings. The ordinary deduction stamp stays in the action bar.
// Only a literal mechanical action receives a cutaway, in the already solved work area.
window.G=window.G||{};
G.Mechanism=(()=>{
  const devices={'signal-board':'bell','muso-shoji':'screen','compass-dial':'compass','cold-storage-drawers':'drawer',
    'songeumgo':'wheel','tsukue-saito':'bolt','office-placard':'bolt'};
  const inks=['9e452f','285c54','415569','8e304a','824325','264558','266560','625081','783445','265e77',
    '685028','365a47','69426a','952f3d','40534a','485681','794738','884a58','40416c'];
  const tools={trail:'trace',clock:'watch',switches:'lever',faceprint:'portrait',shutter:'lens',
    eclipse:'beam',scale:'measure',strike:'strike',panel:'screen',calendar:'date',weekday:'date',
    file:'compare',place:'compare',stamp:'compare',ledger:'measure',code:'strips',cipher:'strips',
    doors:'screen',cloth:'portrait',wheel:'cipherWheel'};
  function type(c,p,mode){
    if(devices[p.model])return devices[p.model];
    if(Object.prototype.hasOwnProperty.call(tools,mode))return tools[mode];
    const m=mode+' '+p.model+' '+(p.lock?.button||'');
    if(/route|tracks|chizu|diagram|sketch|경로|실을 잇/.test(m))return 'trace';
    if(/timeline|sigye|pocketwatch|dokei|시각|시간표|분을/.test(m))return 'watch';
    if(/글자|해독|띠를|조각|붙인다|연표|쪽지|순서|manuscript|shinbun|link/.test(m))return 'strips';
    // Read only question and source labels. Never display extracted text, choices or inferred numbers.
    const q=[p.name,p.lock?.prompt,p.lock?.button].join(' ').replace(/<[^>]*>/g,'');
    if(/지문|손자국|발자국|흔적|자국|손잡이|돋보기|먼지/.test(q))return 'lens';
    if(/그림자|등대|불빛|전등|스탠드|어둠|등실|랜턴|조명|비추/.test(q))return 'beam';
    if(/필적|위조|전보|명함|원고|신문|편지|글씨|유서|일기|서명|문자|잉크/.test(q))return 'hand';
    if(/비교|대조|사본|견주|일치|같은|둘 중|서로|맞대/.test(q))return 'compare';
    if(/시계|시각|[0-9]시|몇 시|[0-9]분|시간|언제/.test(q))return 'watch';
    if(/옷차림|얼굴|변장|차림|머리카락|인상착의/.test(q))return 'portrait';
    if(/며칠|요일|날짜|[0-9]일|일력|달력/.test(q))return 'date';
    if(/경로|어디로|어디까지|통로|지도|행선지|동선|약도/.test(q))return 'trace';
    if(/금액|얼마|길이|합계|높이|무게|거리|걸음|몇 번|몇 개/.test(q))return 'measure';
    if(/아닌|틀린|거짓|모순|불가능/.test(q))return 'strike';
    return p.model==='common:person'?'witness':'seal';
  }
  const sequence=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const g=(id,art)=>'<g data-part="'+id+'">'+art+'</g>';
  const box=(x,y,w,h,f,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
  const disc=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
  const path=(d,f)=>'<path d="'+d+'" fill="'+f+'"/>';
  const gold='url(#solveOre)',paper='#efe1bd',ink='#261e18',rim='#ac874f';
  function plate(kind,num){
    const dye='#'+(inks[num-1]||inks[0]);
    const wheel=kind==='wheel'||kind==='compass'||kind==='watch'||kind==='cipherWheel';
    const screw=(x,y)=>disc(x,y,2.6,rim)+path('M'+(x-1.7)+' '+(y+1.3)+'l3.4 -2.6',ink);
    let art='';
    if(wheel){
      art=disc(60,30,29,gold)+disc(60,30,26,ink)+disc(60,30,21,kind==='compass'?paper:dye)+
        sequence(36,i=>'<g transform="rotate('+i*10+' 60 30)">'+box(59.5,5,1,i%3?2:4,paper)+'</g>')+
        g('turn',kind==='wheel'?sequence(3,i=>'<g transform="rotate('+i*120+' 60 30)">'+box(57,9,6,23,gold,3)+disc(60,12,4,gold)+'</g>'):
          kind==='compass'?path('M60 10L65 30H55Z',dye)+path('M60 50L65 30H55Z',ink):
          path('M58 30L60 9L62 30L48 39L47 36Z',paper))+disc(60,30,5,gold)+screw(60,30);
      if(kind==='cipherWheel')art+=path('M55 1H65L60 10Z',dye)+sequence(8,i=>'<g transform="rotate('+i*45+' 60 30)">'+disc(60,14,2,gold)+'</g>');
      else if(kind!=='watch')art+=g('bolt',box(82,25,32,10,gold))+box(87,17,9,26,rim)+screw(91,21);
    }else if(kind==='lens'){
      art=box(11,5,92,48,paper)+sequence(4,i=>box(16,12+i*11,27,2,rim))+
        sequence(5,i=>'<ellipse cx="66" cy="29" transform="rotate(-24 66 29)" rx="'+(2+3*i)+'" ry="'+(4+3*i)+'" fill="none" stroke="'+dye+'" stroke-width="1.65"/>')+
        g('focus',path('M78 42L85 36L110 53L102 60Z',gold)+'<circle cx="66" cy="28" r="22" stroke="'+ink+'" stroke-width="5" fill="#ffffff25"/><path d="M51 29Q51 15 64 13" fill="none" stroke="white" stroke-width="3"/>');
    }else if(kind==='beam'){
      art=box(7,5,106,49,ink)+g('light',path('M28 26L115 2V50Z','#ffe6a8')+box(83,18,9,20,dye))+path('M11 52L20 18H33L44 52Z',rim)+box(17,18,20,14,paper)+path('M13 18L27 7L41 18Z',dye);
    }else if(kind==='hand'||kind==='strike'){
      art=box(7,3,106,54,paper)+sequence(4,i=>box(14,10+i*12,87-i*4,1,rim))+
        '<path data-part="thread" d="'+(kind==='hand'?'M14 37Q52 -4 40 12T28 45Q30 37 51 24Q61 17 52 33T67 30T79 32L101 18':'M16 16H97L17 39H92')+'" pathLength="120" stroke="'+dye+'" stroke-width="4" fill="none" stroke-dasharray="120"/>';
    }else if(kind==='measure'){
      art=box(8,7,104,46,paper)+box(15,14,64,6,dye)+box(15,25,40,5,rim)+box(10,35,100,15,gold)+
        sequence(19,i=>box(14+i*5,35,1,i%3?5:10,ink))+g('gauge',box(78,9,3,38,ink)+path('M72 7H86L79 15Z',dye));
    }else if(kind==='compare'||kind==='portrait'){
      const half=kind==='portrait'?path('M0 8Q19 8 18 23T9 41L21 46V54H0Z',dye)+disc(8,24,3,paper):
        sequence(4,i=>box(0,11+i*10,24-i*3,4,i===1?dye:ink));
      art=box(17,4,86,52,paper)+'<g transform="translate(60 0)"><g transform="scale(-1 1)">'+half+'</g>'+g('align',half)+'</g>';
    }else if(kind==='date'){
      art=box(25,4,70,52,paper)+box(25,4,70,12,dye)+sequence(15,i=>box(31+(i%5)*12,20+Math.floor(i/5)*12,9,8,i===8?dye:rim))+
        g('leaf',box(25,16,70,40,'#ccc2a0')+box(44,24,32,21,ink));
    }else if(kind==='lever'){
      art=box(10,4,100,52,ink)+disc(92,18,10,rim)+g('bulb',disc(92,18,8,'#ffeca2'))+
        box(24,38,60,8,gold)+box(62,19,12,20,rim)+g('switch',box(29,16,7,27,gold)+disc(32,15,9,dye))+screw(32,41);
    }else if(kind==='bolt'){
      art=box(8,7,104,46,gold,4)+box(11,10,98,40,ink)+
        g('bolt',box(15,25,99,11,gold)+box(36,27,56,3,rim))+
        sequence(3,i=>g('pin'+i,box(28+21*i,9,9,22,gold,3)+box(30+21*i,13,5,4,rim)))+
        box(96,13,10,36,rim)+screw(101,18)+screw(101,44);
    }else if(kind==='drawer'){
      art=box(16,1,88,51,'#a5a299')+box(20,5,80,43,ink)+
        g('pull',path('M26 10H94L99 38H21Z','#938f82')+path('M29 11H91L94 34H26Z','#494137')+
          box(21,30,78,25,'#ddd8c8')+box(44,39,32,6,ink,2)+box(46,39,28,3,rim))+g('bolt',box(91,34,17,6,gold));
    }else if(kind==='screen'){
      const panel=box(0,0,56,56,ink)+box(3,3,50,50,paper)+sequence(4,i=>box(11+i*11,2,2,52,'#704426'))+
        sequence(3,i=>box(2,13+i*14,52,2,'#704426'));
      art=box(4,2,112,56,dye)+'<g transform="translate(4 2)">'+panel+'</g><g transform="translate(60 2)">'+g('slide',panel)+'</g>';
    }else if(kind==='bell'){
      art=box(27,4,66,5,gold)+g('swing',disc(60,46,6,gold)+path('M56 6H64V12Q77 15 77 29L84 44H36L43 29Q43 15 56 12Z',gold)+box(36,39,48,3,rim));
    }else if(kind==='strips'){
      art=sequence(4,i=>g('strip'+i,box(16+i*22,9,21,42,paper)+sequence(4,j=>box(18+i*22,15+j*8,16,1,ink))+box(16+i*22,27,21,4,dye)));
    }else if(kind==='trace'){
      art=box(8,5,104,50,paper)+path('M25 5H28V55H25ZM71 5H74V55H71ZM8 26H112V30H8Z','#c0b493')+
        '<path data-part="thread" d="M17 42 L40 15 L72 40 L100 18" fill="none" stroke="'+dye+'" stroke-width="4" stroke-dasharray="120"/>'+
        disc(17,42,5,dye)+disc(40,15,5,dye)+disc(72,40,5,dye)+disc(100,18,5,dye);
    }else{
      art=box(12,7,92,49,paper)+sequence(4,i=>box(18,16+i*10,41-i*3,2,'#83755a'))+
        (kind==='witness'?box(17,12,29,38,dye)+disc(31,25,8,paper)+path('M20 47Q20 33 31 33Q43 33 43 47Z',paper):'')+
        g('mark',disc(80,32,20,dye)+disc(80,32,17,gold)+disc(80,32,15,dye)+path('M69 32L77 38L90 22L78 43Z',paper))+
        g('stamp',box(58,21,44,13,gold)+box(66,0,28,24,'#6c3728',8));
    }
    return '<svg viewBox="0 0 120 60" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="solveOre" x2="0" y2="1"><stop stop-color="#fff0be"/><stop offset=".38" stop-color="#be8e48"/><stop offset=".54" stop-color="#eed392"/><stop offset="1" stop-color="#91632f"/></linearGradient></defs>'+art+'</svg>';
  }
  function show(body,bar,c,p,phys){
    if(!p||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return 0;
    const kind=type(c,p,G.Fieldwork?.modeOf?.(c,p.lock));
    const cut=!!devices[p.model]&&body.clientHeight>=90;
    const duration=cut?850:phys?750:550;
    if(G.Resonance?.show(body,c,p,duration))return duration;
    const target=cut?body:bar.querySelector('.bt-notches');
    if(!target)return 0;
    const frame=document.createElement('span');
    frame.setAttribute('aria-hidden','true');
    frame.style.cssText='pointer-events:none;display:block;overflow:hidden;'+(cut?
      'position:fixed;z-index:5;border:1px solid #a58853;border-radius:6px;background:radial-gradient(#483521,#140f0b);box-shadow:0 4px 16px #10090077;':
      'width:58px;height:29px;flex:none;');
    if(cut){
      const r=body.getBoundingClientRect(),w=Math.min(302,r.width-12,r.height*1.85);
      Object.assign(frame.style,{width:w+'px',height:w*.5+'px',top:(r.top+(r.height-w*.5)/2)+'px',left:(r.left+(r.width-w)/2)+'px'});
    }
    frame.innerHTML=plate(kind,Number(c.themeId.slice(0,2)));
    if(cut){
      // Portal avoids positioning relative to a transformed modal ancestor.
      document.body.appendChild(frame);
      frame.style.zIndex='10000';
      setTimeout(()=>frame.remove(),duration);
      frame.animate([{opacity:0},{opacity:1,offset:.07},{opacity:1,offset:.9},{opacity:0}],{duration});
    }else target.replaceWith(frame);
    const move=(id,frames,start,length,origin='60px 30px')=>{
      const e=frame.querySelector('[data-part="'+id+'"]');if(!e)return;
      e.style.transformOrigin=origin;
      e.animate(frames.map(transform=>({transform})),{delay:start,duration:length,easing:'ease-in-out',fill:'both'});
    };
    move('turn',['rotate(-128deg)','rotate(5deg)','rotate(0deg)'],0,cut?480:410);
    move('switch',['rotate(-18deg)','rotate(62deg)'],0,245,'32px 41px');
    move('bulb',['scale(0)','scale(1)'],245,95,'92px 18px');
    move('focus',['translateX(-37px)','translateX(3px)','translateX(0)'],0,390);
    move('gauge',['translateX(-58px)','translateX(0)'],0,350);
    move('leaf',['scaleY(1)','scaleY(0)'],0,320,'60px 16px');
    move('align',['translate(20px,12px)','translate(0,0)'],0,345);
    move('light',['rotate(-40deg)','rotate(8deg)','rotate(0deg)'],0,420,'28px 26px');
    move('bolt',['translateX(0)','translateX(-23px)'],320,200);
    move('slide',['translateX(0)','translateX(-33px)','translateX(-31px)'],95,530);
    move('pull',['translateY(-22px)','translateY(0)'],400,340);
    move('swing',['rotate(0)','rotate(21deg)','rotate(-15deg)','rotate(9deg)','rotate(-4deg)','rotate(0)'],0,730,'60px 6px');
    move('mark',['scale(0)','scale(1)'],320,35,'80px 32px');
    move('stamp',['translateY(-38px)','translateY(0)','translateY(-38px)'],210,280);
    for(let i=0;i<4;i++){
      move('pin'+i,['translateY(0)','translateY(-8px)'],50+i*80,105);
      move('strip'+i,['translateY('+(i%2?27:-27)+'px)','translateY(0)'],i*48,230);
    }
    frame.querySelector('[data-part="thread"]')?.animate([{strokeDashoffset:120},{strokeDashoffset:0}],{duration:400,fill:'both'});
    return duration;
  }
  return {type,plate,show};
})();
