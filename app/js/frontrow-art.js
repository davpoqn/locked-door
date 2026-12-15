// 〈맨 앞줄〉. Folded decorations, cut paper in lamplight and the binder's desk.
// Every item uses its book's public cover motif. No room data, answers or portraits.
G.FrontArt=(()=>{
  const paths=(d,c='none',stroke='currentColor',sw=2)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const oval=(x,y,r,b=r,fill='currentColor',stroke='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const rot=(a,body,x=0,y=0)=>`<g transform="rotate(${a} ${x} ${y})">${body}</g>`;
  const at=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const ink=(d,c='currentColor')=>paths(d,c,'none');
  const ring=(x,y,r,c='currentColor',sw=2)=>oval(x,y,r,r,'none',c,sw);
  const note=ink('M-4 -10L11 -14V5C12 10 2 13 2 8Q2 4 8 4V-8L-1 -6V10C-1 15 -11 18 -11 12Q-11 8 -4 8Z');
  const flower=paths('M0 0Q1 -19 -5 -37M-1 -9Q-12 -9 -15 -22Q-5 -22 -1 -9M-2 -16Q0 -26 11 -26Q8 -17 -2 -16','currentColor','currentColor',2.5)+
    at(-5,-37,range(7,i=>rot(360*i/7,oval(0,-6,4,7)))+ring(0,0,4,'#f1dba6',1));
  const star=(x,y,s=1)=>at(x,y,ink('M0 -7L1 -1L6 0L1 1L0 7L-1 1L-6 0L-1 -1Z'),s);
  const rays=(r,n=36)=>range(n,i=>rot(i*360/n,paths(`M0 ${-r}v${i%3?3:7}`,'none','currentColor',1)));
  const arch=paths('M-39 28V-3a39 39 0 0 1 78 0V28ZM-34 28V-3a34 34 0 0 1 68 0V28M-33 -3H33');
  const parallel=range(7,i=>paths(`M${-24+8*i} -17v34`));
  const slant=range(7,i=>paths(`M${-31+8*i} -15l13 31`,'none','currentColor',3));
  const watch=ring(0,0,30)+ring(0,0,26)+rays(24,12)+ring(0,-34,5);
  const pin=ring(0,0,36)+ring(0,0,31)+rays(29,30);
  const tree=ink('M0 -32L-9 -12H-5L-14 7H-8L-17 19H-2V32H2V19H17L8 7H14L5 -12H9Z');
  const eye=paths('M-16 0Q0 -16 16 0Q0 16 -16 0Z')+oval(0,0,6)+oval(2,-2,2,2,'#f4e3bc');
  const mark=ink('M-3 -16V8Q-12 6 -12 12Q-10 19 0 12V-10Q9 -9 6 -1Q16 -6 -3 -16');
  const bulb=paths('M-9 18L-13 -11L-15 -17H15L12 -11L9 18ZM-12 19H12M-16 24H16M-6 -17V-22a6 6 0 1 1 12 0V-17')+ink('M0 10Q-8 7 1 -6Q0 0 4 4Q6 10 0 10Z');
  // Each edition removes entire lines, including the Korean rubbings.
  const pieces={
    '01':['노란 창살','창살을 밀어도 남은 선. 빛을 옮기니 창밖까지 따라온다.',arch+at(0,11,parallel,.85),slant,'translate(0 10)','translate(37 19)'],
    '02':['접히는 도면','도면을 포개자 두 방의 반원이 한 고리가 된다.',paths('M-42 -31H13V-12H40V28H-42ZM-15 -31V-8H-42M2 12H40M0 -30V-11')+paths('M0 -9A10 10 0 0 0 0 11'),paths('M0 -9A10 10 0 0 1 0 11M0 11V34H9M0 27H6'),'translate(26 -18) rotate(-40)',''],
    '03':['갱도의 등불','등이 꺾인 길 너머로 사라지자 바닥 틈이 먼저 밝아졌다.',paths('M-43 -35H7V0H42V34H-43ZM-20 -35V15H35')+at(-7,24,rays(15,16)),bulb,'translate(-6 -19) scale(.66)','translate(-6 22) scale(.66)'],
    '04':['속봉투의 눈','실 고리를 벗기니 단추 구멍 너머로 두 눈이 마주친다.',paths('M-42 -27H42V30H-42ZM-42 -27L0 4L42 -27M-42 30L-10 -3M42 30L10 -3')+at(-12,0,eye,.63)+at(12,0,eye,.63),ring(0,0,26)+oval(0,0,22,22,'#dac394')+ring(-11,0,8)+ring(11,0,8),'','translate(6 24) rotate(27) scale(.72)'],
    '05':['매듭 시계','구두끈과 함께 시계만 돌아간다. 구두는 제자리에 있다.',paths('M-47 17H-27L-14 24Q6 25 2 34H-47ZM-29 18L18 -7'),watch+paths('M0 -19V0L10 6'),'translate(14 -8) scale(.8)','translate(14 -8) rotate(86) scale(.8)'],
    '06':['안개 문패','안개 속에서도 가로등은 그 자리에 있었다.',arch+at(-39,-20,bulb,.72)+paths('M-39 -3V31M-47 31H-30M0 -3V28'),paths('M-37 0Q-8 -9 42 0M-43 9Q-20 1 43 9M-20 16H42','none','#b89c6c',5),'translate(0 3)','translate(0 -29)'],
    '07':['접힌 능선','양쪽 능선을 세우니 그 사이에 작은 물길이 남는다.',paths('M-46 22L-27 -23L-6 21ZM-46 29Q-39 26 -30 29T-12 29T6 29T24 29T42 29M-26 -23L-26 22L-17 11'),paths('M46 22L25 -30L0 22ZM25 -30V22L13 8'),'translate(-12 0)','translate(8 0)'],
    '08':['둥근 옹이','구멍으로는 방들이, 판자를 들면 복도 하나가 보인다.',paths('M-42 -32H42V23H-42ZM-42 6H42M-15 -32V6M15 -32V6')+at(0,-12,eye,.85),ring(0,0,20)+ring(0,0,16),'translate(-27 -8)','translate(0 -11)'],
    '09':['서리 낀 창','창을 들어 올리니 방금 남긴 손자국도 따라온다.',arch+paths('M0 -36V27M-32 8H32'),range(6,i=>rot(i*60,paths('M0 0V-21M-7 -17L0 -10L7 -17'))),'translate(15 4)','translate(15 -18) rotate(19)'],
    '10':['등대의 렌즈','렌즈의 금이 빛을 두 갈래로 갈랐다.',paths('M-22 27H22L11 -12H-11ZM-14 -14H14V-29H-14ZM-18 -29L0 -38L18 -29M-43 32H41'),paths('M0 0L44 -9M0 0L44 7M0 0L44 0'),'translate(0 -21)','translate(0 -21) rotate(48)'],
    '11':['병풍의 초침','사라진 초침이 병풍 너머에서 다시 나왔다.',paths('M-39 -28L-17 -33L14 -25L39 -32V30L14 37L-17 29L-39 36ZM-17 -33V29M14 -25V37')+at(0,1,watch,.73),paths('M0 0L7 -29M0 0L-8 11'),'rotate(-40)','rotate(80)'],
    '12':['수정 조각','두 선이 어긋났다. 조각 바깥에서는 꼿꼿한 선 그대로다.',paths('M-45 -11H45M-45 11H45'),paths('M-23 0L-11 -23H11L23 0L11 23H-11ZM-21 -1H21M-15 15H15M-11 -23L0 -1L11 23','#d6c9ac'),'translate(-15 0)','translate(18 0)'],
    '13':['장미창의 오선','불을 돌리자 오선 위에 점들이 맺힌다.',ring(0,0,36)+range(5,i=>paths('M-44 '+(i*7-14)+'h88','none','currentColor',1.2)),range(7,i=>rot(360*i/7,oval(0,17,5,14,'none','currentColor',2)))+oval(1,-19,5)+oval(19,6,4),'','rotate(126)'],
    '14':['공작 가면','가면을 내리니 눈구멍 속에 깃의 무늬가 들어왔다.',at(-16,0,eye,.66)+at(16,0,eye,.66)+paths('M-24 -5L-42 -32M24 -5L42 -32'),paths('M-42 -16Q-33 -17 0 -10Q24 -17 42 -16Q34 28 0 11Q-34 28 -42 -16Z')+oval(-16,0,12,7,'none','currentColor',3)+oval(16,0,12,7,'none','currentColor',3),'translate(0 -19)',''],
    '15':['돌아오는 나무','기관차는 움직이지 않는다. 같은 나무가 다시 나타난다.',paths('M-44 31H44M-29 12H26V-6H-4V-22H-29ZM15 -6V-16H25V-6')+ring(-18,20,8)+ring(2,20,8)+ring(19,20,8),tree,'translate(37 -6) scale(.69)','translate(-37 -6) scale(.69)'],
    '16':['찻잔 너머','찻잔을 옮기자 살대 뒤에 숨었던 책장이 보인다.',paths('M-43 -35H43V10H-43ZM-43 -13H43M-27 -35V9M-9 -35V9M9 -35V9M27 -35V9'),paths('M-26 0H20Q18 26 -3 25Q-24 24 -26 0ZM20 4Q39 0 32 13Q30 18 15 17M-29 28H23','#e9d2a6'),'translate(-16 -7)','translate(9 -3)'],
    '17':['겹친 점','동전을 굴리니 한 줄로 보이던 점이 두 겹으로 나뉜다.',range(6,i=>oval(i*14-35,0,3)),pin+paths('M-10 -9H9V9H-10Z')+range(3,i=>oval(i*14-15,0,2.4)),'translate(-12 0) scale(.77)','translate(12 -13) rotate(56) scale(.77)'],
    '18':['방울 끈','지도의 선을 들어 올렸다. 두 길은 이어져 있지 않았다.',paths('M-43 -24V1H-22M-42 -7H-1V-29M12 -28H38V-1H21V22H42M-29 29H-10V12'),paths('M-22 0Q-6 -3 14 -1M12 4H30L27 -2Q28 -17 21 -14Q14 -16 15 -2Z')+oval(21,6,3),'','translate(0 -18) rotate(-17)'],
    '19':['첫 문','안쪽 문을 열어도 첫 문에 난 작은 흠이 다시 나타난다.',arch+at(0,8,arch,.69)+at(0,13,arch,.4)+paths('M-33 9L-26 4M-24 14L-17 9'),paths('M0 -33V12')+oval(0,20,8),'rotate(-18 0 -33)','rotate(18 0 -33)'],
  };
  function item(id,raised){
    const [, ,fixed,moving,a,b]=pieces[id];
    return `<svg viewBox="-94 -48 188 96" aria-hidden="true">
      <path fill="#e8d3a4" stroke="#76552f" d="M-87 -43H87L92 -38V38L87 43H-87L-92 38V-38Z"/>
      <path stroke="#987744" fill="none" stroke-width=".8" d="M-83 -40H83L89 -34V34L83 40H-83L-89 34V-34ZM-86 -35H-63V35H-86ZM86 -35H63V35H86Z"/>
      <g color="#986234">${at(-74,0,star(0,0,1.4)+ring(0,0,9,'currentColor',.6))}${at(74,0,star(0,0,1.4)+ring(0,0,9,'currentColor',.6))}</g>
      <g color="#443022">${fixed}<g data-moving="" color="#903521" transform="${raised?b:a}">${moving}</g></g></svg>`;
  }
  const hat=ink('M-29 -6Q-16 -4 -13 -6L-11 -20Q-13 -26 -7 -26L9 -26Q14 -25 14 -22L16 -7Q24 -6 29 -8Q31 -3 17 -1Q-5 3 -26 -2Z')+paths('M-13 -10Q0 -7 15 -10','none','#9d7141',1.6);
  // The two projected actors are instances of a single cut-out. The separate
  // flower in the optical path is deliberately not parented to the silhouette.
  const actor=ink('M-16 -97Q-20 -95 -20 -84L-24 -69L-19 -67L-24 -62L-19 -57L-23 -47L-17 -45L-18 -42Q-21 -39 -18 -37L-14 -36L-11 -42L-10 -50L-7 -42L-8 -25L-10 -6L-15 -4L-17 0H-2L0 -26L4 -36L12 -3L14 0H31Q33 -3 28 -5L22 -7L16 -37L20 -39L12 -79L15 -92L20 -83L28 -71L40 -74L40 -81L33 -82L25 -96L15 -105L-6 -105Z')+
    ink('M-10 -105L-12 -112Q-18 -119 -12 -129Q-9 -140 7 -137L15 -132L14 -126L20 -120L15 -119L15 -113Q12 -109 6 -110L7 -100Z')+
    ink('M-19 -106L-6 -93L-6 -88L-20 -51L-29 -33L-3 -37L3 -53L9 -35L24 -37L13 -81L15 -105L3 -101L-1 -96L-7 -106Z')+
    ink('M-17 -102L-17 -109L1 -107L18 -112L15 -103L27 -95L16 -89L-2 -92L-20 -94Z')+
    paths('M-9 -98L-3 -87L-7 -82L-2 -70M13 -100L7 -90L11 -87L4 -72M-12 -68L13 -67M-9 -52L-17 -40','none','#95704d',1)+
    oval(-5,-64,1.5,1.5,'#e5b961')+oval(7,-64,1.5,1.5,'#e5b961')+
    ink('M-22 -76L-13 -73L-19 -71L-15 -68L-23 -69Z','#eac98b');
  function figure(x,h,raised,ghost=false){
    const lift=Number(raised);
    const layer=actor+(lift?paths(`M-14 -95L-28 -116L${-19+5*lift} ${-132-5*lift}`,'none','currentColor',7):'')+
      at(1,-130,rot(-21*lift,at(10*lift,-12*lift,hat)));
    return `<g color="${ghost?'#9f5934':'#21161a'}" opacity="${ghost?.4:.90}" style="mix-blend-mode:multiply">
      ${at(x,296,layer,h/156)}</g>`;
  }
  const cloth=ink('M0 0H242Q198 52 113 63Q110 103 68 173Q80 195 107 300Q73 310 13 299Z','url(#fr-fabric)')+
    range(9,i=>paths(`M${16+i*12} 1Q${24+i*7} 105 ${24+i*5} 173Q${18+i*7} 228 ${13+i*10} 299`,'none',i%2?'#431519':'#b6694c',i%2?6:1.2))+
    paths('M6 298Q58 319 108 300M5 293Q58 314 106 295M22 164Q58 173 75 158M21 176Q52 183 77 170','none','#cf9154',2)+
    ink('M14 0H270Q238 38 190 42Q150 91 104 67Q58 67 16 14Z','url(#fr-valance)')+
    paths('M17 2Q75 110 151 51Q226 67 268 0M14 -1Q74 102 150 45Q227 60 270 -6','none','#d3a365',1.8)+
    oval(69,167,9,10,'url(#fr-metal)')+paths('M69 178Q79 190 75 201M72 178Q88 192 86 208','none','#deb76e',2)+ink('M86 202L94 222L78 224Z','#e5ad56');
  const frame=`<defs>
    <radialGradient id="fr-light" cy="58%" r="62%"><stop stop-color="#fff6cf"/><stop offset=".46" stop-color="#f7d797"/><stop offset=".76" stop-color="#db9e59"/><stop offset="1" stop-color="#8d4c2a"/></radialGradient>
    <linearGradient id="fr-fabric"><stop stop-color="#190d11"/><stop offset=".29" stop-color="#57151c"/><stop offset=".44" stop-color="#30101a"/><stop offset=".6" stop-color="#8a3426"/><stop offset=".83" stop-color="#4e151d"/><stop offset="1" stop-color="#280e13"/></linearGradient>
    <linearGradient id="fr-valance" x2="0" y2="1"><stop stop-color="#130d17"/><stop offset=".55" stop-color="#6f2121"/><stop offset=".83" stop-color="#421217"/><stop offset="1" stop-color="#a4502d"/></linearGradient>
    <linearGradient id="fr-metal"><stop stop-color="#61371e"/><stop offset=".42" stop-color="#efc680"/><stop offset=".6" stop-color="#b78038"/><stop offset="1" stop-color="#744620"/></linearGradient>
    <pattern id="fr-linen" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M0 0V4M2 1H5M1 3H3" stroke="#38230c" opacity=".09"/></pattern>
    <clipPath id="fr-back"><rect width="600" height="301"/></clipPath></defs>
    <path fill="url(#fr-light)" d="M0 0H600V340H0Z"/>
    <path fill="#814925" opacity=".18" d="M40 265L102 239L140 239V225L159 210L187 225V251H213V230L244 202L281 230L284 256L340 256L391 208L436 236V221H463V202L495 178L521 208V246H561V295H40Z"/>
    <path fill="#4c311e" opacity=".18" d="M0 271Q148 240 280 277Q362 304 489 244L600 287V310H0Z"/>
    <g fill="#fce2a9" opacity=".65">${range(65,i=>oval(99+(i*131)%400,81+(i*i*139)%158,(1+i%3)/1.8))}</g>
    <path fill="url(#fr-linen)" d="M0 0H600V340H0Z"/>`;
  const archway=cloth+`<g transform="translate(600 0) scale(-1 1)">${cloth}</g>`+
    ink('M0 295H600V347H0Z','#4a251b')+paths('M0 296H600M0 302H600M0 340H600','none','#d6a65b',2)+
    range(2,i=>at(i?573:27,38,`<rect x="-11" width="22" height="262" fill="url(#fr-metal)"/>`+range(4,j=>paths('M'+(j*5-7)+' 22v222','none','#341610',2))+ink('M-22 -22H22L18 -3L13 14H-13L-17 -3ZM-12 235H12L21 252V267H-21V252Z','url(#fr-metal)')))+
    ink('M0 0H600V17H0Z','#412219')+paths('M0 3H600M0 12H600','none','#dca65d',2)+
    range(31,i=>oval(11+i*19,8,2,2,'#c7944c'))+
    at(300,35,oval(0,0,30,31,'#3c1412')+ring(0,0,27,'#d7a95b',2)+`<g color="#eec67e">${rays(23,24)}${at(0,-2,note,1.12)}</g>`);
  const svg=(content,label)=>`<svg viewBox="0 0 600 346" role="img" aria-label="${label}">${frame}${content}</svg>`;
  function stage({actors=[[-24,50],[24,30]],target=false,raised=false,flowers=[],guests='',extra='',tokens=[],label='종이 인형의 무대'}={}){
    // x,y are the optical units used by the lamp model.
    const x=a=>300+4*a;
    return svg(`<g clip-path="url(#fr-back)">${target?figure(x(-24),200,false,true)+figure(x(24),120,false,true):''}
      ${actors.map(([a,h])=>figure(x(a),4*h,raised)).join('')}
      <g color="#291c18">${flowers.map(([a,b,s])=>at(x(a),296-b*4,flower,s)).join('')}</g>${extra}</g>`+archway+
      range(tokens.length,i=>at(300+(i-(tokens.length-1)/2)*28,321,ring(0,0,12,'#b6894b',1.3)+at(-10,-10,tokens[i],20/48)))+guests,label);
  }
  const puppet=(child=false)=>ink('M-22 -49Q-33 -39 -42 0H42Q33 -39 22 -49L11 -54L12 -60Q30 -73 20 -97Q14 -112 -8 -108Q-31 -103 -25 -77Q-24 -66 -14 -60L-12 -54Z')+
    (child?ink('M-1 -80Q-9 -100 -33 -81L-44 -62L-36 -65L-48 -46Q-27 -47 -22 -59Q-18 -84 -1 -80M-22 -99Q-46 -113 -29 -91Q-42 -80 -17 -84Z')+at(-20,-90,star(0,0,1.8)):at(0,-94,hat,1.45))+
    paths('M-28 -42Q-4 -32 25 -46M-20 -40L-21 -6M23 -40L23 -6','none','#7c5141',1.8);
  const guests=`<g color="#241516">${at(294,348,puppet(true),.84)}${at(242,343,rot(-12,hat),1.14)}</g>`;
  const cord=paths('M431 238Q426 276 442 288Q451 311 434 312H365Q347 312 335 332L286 330','none','#b37239',4)+
    paths('M432 238Q427 276 443 288Q452 310 434 310H365Q347 310 335 330L286 328','none','#ffefb3',1.6)+
    at(406,309,rot(-9,ink('M-18 -8H18V8H-18Z','#e5c289')+paths('M-12 -8V8M-7 -8V8M8 -8L5 8','none','#632d22',1.4)));
  const drawings=[
    hat+at(7,-22,flower,.47),oval(0,0,18,23,'none','currentColor',2.6)+paths('M-16 -9L-8 -3L-2 -9L6 -3L14 -10')+at(0,-5,flower,.6),
    ink('M14 -16C-20 -14 -13 23 14 16Q-19 28 -26 -3Q-17 -29 14 -16Z')+star(9,-10,1.5)+star(16,6),at(0,3,tree,.88),
    at(-3,7,mark,1.5)+star(16,-19),at(0,2,bulb,.87),
  ];
  const letters=['I','II','III'];
  const edges=[[0,3,11,-8,3,7,-12,-3,7,1,0],[0,-4,6,-2,15,-12,7,-13,2,-3,0],[0,7,-12,4,0,-9,13,7,1,6,0]];
  function tickets(i,flipped,joined){
    const seam=e=>e.map((x,k)=>`L${300+x} ${76+18*k}`).join(' ');
    const stub=(side,j)=>ink(`M${side?496:104} 76${seam(edges[j])}H${side?496:104}Z`,side?'#e8d8b1':'#ecd1a0')+
      paths(`M${side?490:110} 82H${side?340:260}M${side?490:110} 250H${side?340:260}`,'none','#ad8954',2)+
      (side ? at(401,164,ring(0,0,65)+at(0,0,drawings[j],1.44)+`<text text-anchor="middle" y="53" fill="#553528" font-size="16">${letters[j]}</text>`) :
       at(200,166,ring(0,0,65)+ring(0,0,54,'#986437',1.5)+at(0,0,note,2)+rays(61)))+
      paths(`M300 ${side?145+j*18:163}h${side?36:-36}`,'none','#ac3326',4);
    return svg(`<g color="#71442e">${at(joined?0:-22,0,stub(false,1))}
       ${at(joined?0:22,0,rot(flipped?180:0,stub(true,i),398,166))}
       ${joined?at(300,166,ring(0,0,32,'#a03d2e',2)+at(0,0,note,1.3)):''}</g>`+archway,joined?'음표와 찢긴 면이 이어진 표':'꽃줄의 수선띠와 관객표');
  }
  function sketch(i){
    return `<svg viewBox="-40 -40 80 80" aria-hidden="true">${drawings[i]}</svg>`;
  }
  // The first-night hat is seen on stage. The next 18 proposals are original
  // private sketches in nine little envelopes, independent of the order of books.
  const guesses=[
    ['달걀에서 꽃이 깨어난 거야.',drawings[1]],
    ['초승달이 씨앗을 걸어 놓았지.',drawings[2]+at(0,10,flower,.4)],
    ['소나무 꼭대기에 있던 걸 따 왔구나.',drawings[3]+at(0,-21,flower,.44)],
    ['꽃잎이 음표로 변장한 게 틀림없어.',drawings[4]+at(10,8,flower,.43)],
    ['등잔에 물을 줬지?',drawings[5]+at(20,9,flower,.44)],
    ['모자 안에 작은 정원이 있어.',hat+at(-9,-20,flower,.48)+at(9,-18,flower,.42)],
    ['찻잔에 꽃차를 거꾸로 우렸어.',paths('M-20 -2H14Q15 20 -3 20Q-20 21 -20 -2ZM14 0Q36 0 12 13M-24 23H20')+at(0,-3,flower,.66)],
    ['시곗바늘에 봄이 걸려 버렸군.',at(0,0,watch,.83)+at(0,1,rot(59,flower),.64)],
    ['우편마차가 꽃을 한 장씩 배달했어.',paths('M-26 0H26V25H-26ZM-26 1L0 17L26 1')+at(0,0,flower,.7)],
    ['낚싯줄에 매달이니 꽃이 피었지.',paths('M-25 20Q-26 -27 8 -26L12 21')+at(12,20,flower,.52)],
    ['화분을 거꾸로 들고 있었구나.',rot(180,at(0,-6,flower,.57)+paths('M-15 -5H15L10 15H-10Z'))],
    ['단추 구멍에 줄기가 자랐나 봐.',at(-5,5,pin,.64)+at(-5,6,rot(28,flower),.78)],
    ['별 하나를 밤새 잘 갈았더니 꽃가루가 됐어.',star(-10,-13,2)+star(7,-7)+star(18,2,.6)+at(2,25,flower,.5)],
    ['꽃이 낮잠을 자다가 꿈에서 나왔어.',eye+at(0,-9,flower,.55)],
    ['비 대신 꽃잎이 내리는 날이야.',paths('M-29 -8Q0 -37 29 -8ZM0 -9V18Q0 29 -9 21')+at(18,20,flower,.49)],
    ['내 안경에서 피었나 보구나.',ring(-15,4,12)+ring(15,4,12)+paths('M-3 4H3')+at(13,-7,flower,.53)],
    ['종이 울릴 때마다 새 꽃이 나지.',paths('M-21 11Q-12 8 -12 -4C-12 -22 12 -22 12 -4Q12 8 21 11Z')+at(0,11,rot(180,flower),.41)],
    ['이번엔 책장을 넘기다가 발견했어.',paths('M0 25Q-15 14 -28 20V-9Q-14 -13 0 -4Q18 -15 28 -9V20Q16 14 0 25V-4')+at(0,-4,flower,.7)],
  ];
  function souvenir(i){
    return svg(at(300,174,rot(-4,ink('M-125 -93H125V93H-125Z','#ebd4ae')+
      paths('M-114 -83H114V83H-114ZM-106 -76H106V76H-106Z','none','#976c39',1.5)+
      '<g color="#5a3730">'+at(0,8,guesses[i][1],1.9)+'</g>'))+archway,'아버지의 오답 그림');
  }
  function work(){
    const sleeve=ink('M48 236L185 168L235 245L125 306L40 306Z','#2f2320')+paths('M155 184L167 195M162 179L174 190M169 174L181 185','none','#fff0c9',4);
    const fingers=ink('M190 179Q213 154 247 151L294 128Q310 126 306 137L271 159L309 149Q323 150 318 163L278 177L320 169Q337 177 317 186L269 207L212 232Z','#543325');
    return svg(at(396,154,rot(11,ink('M-58 -71H58V71H-58Z','#efd6a2')+ring(0,0,49,'#b8945d',1.5)+'<g color="#583a2c">'+at(0,0,drawings[1],1.55)+'</g>'))+
      paths('M106 120C173 106 320 255 300 210C270 174 337 153 304 184Q278 218 500 277','none','#89402b',4)+
      fingers+sleeve+at(302,190,rot(14,ink('M-13 -23H13V23H-13Z','#ffe3ad')+paths('M-13 3H13M-13 -1H13','none','#9e573d',2)))+archway,'제본사의 흰 세 땀, 새 매듭, 작업대에 그려 둔 그림');
  }
  function finale(){
    return svg(`<g color="#301f1a">${at(291,301,puppet(),1.32)}
      ${ink('M324 254L368 232L354 167L382 157L408 259L351 294H320Z')}
      ${paths('M368 215L383 211M365 208L380 204M362 201L377 197','none','#ffe6ac',3)}
      ${at(364,145,rot(-9,ink('M-38 -42H38V42H-38Z','#f6e6bb')+at(0,10,note,1.7)+at(5,-11,flower,.47)))}
      ${at(165,300,puppet(),.72)}${at(460,300,puppet(),.75)}</g>`+archway+
      ink('M175 352L190 288Q256 271 300 292Q365 271 409 289L429 352Z','#efdcaf')+
      range(5,i=>paths(`M200 ${299+i*7}q49 -11 90 1M310 ${300+i*7}q42 -11 90 0`,'none','#755944',1.1))+
      '<g color="#523b31">'+at(225,313,note,.72)+at(347,316,note,.64)+'</g>','첫 연주회의 악보 너머에서 그림을 들고 있는 아버지');
  }
  return {item,pieces,stage,guests,cord,tickets,work,finale,sketch,souvenir,guesses};
})();
