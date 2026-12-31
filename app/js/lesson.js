// Independent practice plates. Never read the lock answer or touch the player's draft.
window.G = window.G || {};
G.Lesson = (()=>{
function plateFor(c,gate,classic=false,manual=false,comparison=null){
  const L = gate.lock, field = !classic&&G.Fieldwork?.modeOf(c, L), mode = field || L.type;
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const brass = '#edc17c', ivory = '#ffefc9', copper = '#fa9665', teal = '#234842';
  const seq = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const label = (x,y,s,size=14,col=ivory) => `<text x="${x}" y="${y+size*.34}" font-size="${size}" text-anchor="middle" fill="${col}" stroke="none">${s}</text>`;
  const dot = (x,y,r,bg=teal,edge=brass) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${bg}" stroke="${edge}"/>`;
  const line = (d,col=brass,w=2) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
  const box = (x,y,s,w=64,h=33,on=false) => `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="4" stroke="${on?brass:'#7a9680'}" fill="${on?brass:teal}"/>${label(x,y,s,14,on?'#202c2a':ivory)}`;
  // Each motion runs once. The unanimated SVG always shows the complete operation.
  const move = (art,dx,dy,delay=.4,rotate=false) => {
    const type=rotate?'rotate':'translate', a=rotate?'0 88 85':'0 0', b=rotate?dx+' 88 85':dx+' '+dy;
    return `<g transform="${type}(${b})">${art}${still?'':`<animateTransform attributeName="transform" type="${type}" values="${a};${a};${b}" keyTimes="0;${delay/(delay+.86)};1" dur="${delay+.86}s" fill="freeze"/>`}</g>`;
  };
  const show = (s,t) => still?s:`<g opacity="0">${s}<animate attributeName="opacity" from="0" to="1" begin="${t}s" dur=".22s" fill="freeze"/></g>`;
  const tap = (x,y,n=1,t=.25) => show(dot(x,y,11,copper,'#ffe0ab')+label(x,y,n,13,'#281e15'),t);
  const slider = (y,dx,t) => line('M36 '+y+'H268','#729080',5)+move(dot(63,y,9,brass,'#ffe3af'),dx,0,t);
  const row = (y,words,w=78) => words.map((s,i)=>box(64+i*86,y,s,w)).join('');
  let name,one,two,art;
  const plate = (title,a,b,s) => {name=title;one=a;two=b;art=s};
  const key=field&&c?.themeId&&G.Instruments186?.key(c,L);
  const yellow=G.Yellow?.page(c,L)?.[2];
  const instrument=!yellow&&!manual&&key&&(G.Recon187?.info(key)||G.Studies186?.info(key)||G.Instruments186.info(key));
  const exclusive=mode==='shadow'||mode==='rail'||mode==='study'||mode==='rebuild';
  if(!classic&&c.themeId==='17-nisen-douka'&&c.n===6&&['first','msg'].includes(L.id)){
    // Practice a different syllable from the recovered place name.
    plate('점자 읽기','묶음을 누르면 점 번호 아래에 소리가 나타나요.',
      '나미의 ㄴ과 나무불의 ㅏ를 붙이면 ‘나’가 돼요. 아래에서 읽은 글자나 낱말을 고르세요.',
      box(78,32,'나미 ①④',108)+box(222,32,'나무불 ①②⑥',118)+
      tap(126,18)+show(label(78,76,'첫소리 ㄴ',17),.55)+
      tap(274,18,2,.88)+show(label(222,76,'모음 ㅏ',17),1.2)+
      show(line('M78 91v8h144v-8M150 99v14')+box(150,136,'나',88,36,true),1.55));
  }else if(yellow==='film'){
    plate('필름 맞추기','시간선에서 시작과 끝을 짚거나 이어요.',
      '무늬와 순서를 대 보고 ‘이 장면 확인’을 눌러요. 앞 장면은 그대로 남아요.',
      line('M18 30H282M18 108H282')+seq(4,i=>box(51+i*66,68,['가','나','다','라'][i],60,60,i===1))+
      move(dot(117,89,8,copper),66,0)+box(150,138,'이 장면 확인',138,32,true)+tap(217,127,2,1.3));
  }else if(yellow==='record'||yellow==='stamps'){
    plate('기록 바꾸기',yellow==='stamps'?'도장을 고르고 해당 기록을 눌러요.':'기록을 펼쳐 사람과 시각을 짚어요.',
      '기록을 모두 채우고 ‘추리 확인’을 눌러요. 한 줄만 바꿔도 나머지는 그대로 남아요.',
      seq(2,i=>box(110,40+i*48,'기록',144,38)+box(216,40+i*48,'◇',60,38,!i))+
      tap(229,27)+show(box(216,40,'○',60,38,true),.65)+box(150,139,'추리 확인',128,30)+tap(212,129,2,1.4));
  }else if(instrument&&exclusive){
    // A blank practice device uses neither the player's draft nor the evidence.
    const [title,a,b]=instrument;
    let scene;
    if(mode==='rebuild'){
      // Keep the scene-specific illustration, but do not demonstrate with
      // a real date, a candidate measurement or a list of route landmarks.
      const rehearsal={
        '01.3.gap':['시작','끝'], '02.6.paper':['묶음'],
        '03.3.lastSample':['시각 가','시각 나'], '05.10.depart':['출발','도착'],
        '06.9.window':['출발','도착','간격'], '07.12.cut':['가','나'],
        '08.8.akechi8':['가','나','다'], '09.3.report':['길이'],
        '12.7.height':['높이'], '13.4.dial':['거리'], '14.15.wait':['간격'],
        '16.1.when':['분'], '17.1.amount':['가','…','나','…','다','…'],
        '18.7.route':['가','나','다','라','마','휴식'], '19.1.wake':['가','나','다','라']
      }[key];
      let i=0;
      const plateArt=G.Recon187.lesson(key,slider(140,120,.25));
      scene=(rehearsal?plateArt.replace(/(<text\b[^>]*>)[^<]*(<\/text>)/g,
        (_,open,close)=>open+(rehearsal[i++]??'·')+close):plateArt);
    }else if(mode==='study'){
      scene=row(47,['가','나','다'])+move(dot(64,69,7,brass),86,0,.35)+
        row(99,['갑','을','병'])+tap(148,100,2,1.4)+box(150,145,'가설 기록',132,30);
    }else if(mode==='shadow'){
      scene=box(150,79,'',264,131)+dot(150,35,12,brass)+line('M64 137H236',teal,5)+
        move(dot(196,71,9,copper)+line('M196 80v22',copper,8),-99,9,.35)+show(line('M150 35L97 80L25 125',ivory),1.3);
    }else{
      scene=line('M18 45H282M18 66H282M150 20V91',brass,2)+move(box(45,55,'가',51,26),105,0,.3)+slider(130,89,.3);
    }
    plate(title,a,b,scene);
  }else switch(mode){
    case 'route':
    case 'trail':
    case 'cipher':
    case 'tracks': {
      const route=mode==='route', tracks=mode==='tracks', cipher=mode==='cipher';
      if(cipher && c.themeId==='11-shinri-shiken' && c.n===4 && L.id==='drawer'){
        const rings=seq(3,i=>seq(3,j=>box(72+i*78,43+j*42,['◇','△','○'][(i+j)%3],60,36,j===1)));
        plate('글자 맞춤 자물쇠','세 바퀴를 위아래로 밀어 가운데 줄에 글자를 맞춰요. 위나 아래 글자를 눌러도 돼요.',
          '가운데 칸을 누르면 그 바퀴의 글자판이 열려요. 원하는 글자를 바로 고를 수 있어요.',
          rings+line('M27 114V51m-7 8 7-9 7 9',copper,3)+move(dot(27,117,6,copper),0,-61)+tap(96,26)+tap(249,71,2,1.42));break;
      }
      const points=route?[[49,120],[122,54],[166,112],[208,74],[257,39]]:[[150,40],[65,87],[235,134]];
      const grid=route?line('M23 50L113 137L149 81L215 120L278 92','#486762',8)+dot(54,41,8)+dot(255,129,8):
        seq(3,i=>seq(3,j=>box(65+85*j,40+47*i,cipher?['라','미','솔'][j]:['가','나','다'][j],57,29)));
      const wire=points.map(([x,y],i)=>i?show(line('M'+points[i-1].join(' ')+'L'+x+' '+y,brass,3),i*.5):'').join('');
      plate(route?'약도 그리기':tracks?'갈림길 선택':cipher?'소리 잇기':'단서 잇기',
        route?'출발점에서 다섯 지점을 차례로 이어요. 손을 떼고 하나씩 눌러도 돼요.':
        tracks?'맨 위 갈림길에서 한 곳을 누르면 다음 줄이 열려요.':
        '위에서 아래로 손가락을 움직여 각 줄에서 '+(cipher?'소리':'단서')+' 하나씩을 이어요.',
        route?'중간에 이은 점을 다른 곳으로 끌면 그 자리만 바뀌어요. 한 점을 누르면 그곳부터 지워져요.':tracks?'앞줄을 다시 고르면 그 뒤의 선택만 사라져요.':'하나씩 눌러도 돼요. 이미 고른 칸을 다시 누르면 선택이 풀려요.',
        grid+wire+points.map(([x,y],i)=>tap(x,y,i+1,.2+i*.5)).join(''));break;
    }
    case 'clock':
    case 'wheel':
    case 'compass': {
      const wheel=mode==='wheel',clock=mode==='clock';
      const ticks=seq(48,i=>`<g transform="rotate(${7.5*i} 88 85)">${line('M88 34v'+(i%4?4:9),brass,1.4)}</g>`);
      const dial=dot(88,85,57,'#654729')+dot(88,85,53,'#152f30')+
        (wheel?move(ticks+label(54,85,'◇',20,copper),90,0,.3,true)+line('M82 19L88 30L94 19',copper,4):
        ticks+(clock?line('M88 85l-16 22',ivory,4):'')+move(line('M88 87V46',copper,4)+dot(88,46,5,copper),90,0,.3,true)+dot(88,85,5,brass));
      plate(wheel?'단어 고리':clock?'회중시계':'나침반',
        wheel?'바깥 고리를 돌려 원하는 단어 번호를 위쪽 금빛 표시에 맞춰요.':clock?'시침 칸부터 골라 바늘을 돌려요. 오전과 오후가 보이면 함께 확인하세요.':'기록할 칸을 고르고 원 위를 끌어 방향을 정해요.',
        wheel?'가운데 ‘새기기’를 누르세요. 아래 단어를 바로 눌러도 돼요.':clock?'‘고정’을 누른 뒤 분침도 맞춰 고정해요. −와 ＋로 미세 조정할 수 있어요.':'‘고정’을 눌러 한 방향씩 남겨요. −와 ＋로 한 눈금씩 옮길 수도 있어요.',
        dial+label(218,56,wheel?'‹    ◇    ›':'−   ·   ＋',18)+box(218,108,wheel?'새기기':'고정',92,37,true)+tap(47,45)+tap(264,91,2,1.45));break;
    }
    case 'scale':
    case 'shutter':
    case 'eclipse': {
      const double=mode==='eclipse', scale=mode==='scale';
      plate(double?'등대 파형':scale?'눈금자':'관찰창',
        double?'위 손잡이로 섬광 간격을, 아래 손잡이로 고정광의 길이를 맞춰요.':scale?'손잡이를 밀어 원하는 눈금을 가운데로 옮겨요. −와 ＋로 한 칸씩 바꿔 보세요.':'채울 칸을 고르고 손잡이를 밀어 단서를 창 가운데에 놓아요.',
        double?'위 파형은 100초, 아래는 10초예요. 두 값이 맞으면 ‘두 눈금 기록’을 누르세요.':scale?'‘눈금 기록’을 눌러 값을 남겨요. 다시 움직이면 새 값도 기록해야 해요.':'화살표로 한 칸씩 옮겨도 돼요. ‘이 위치에 고정’을 눌러야 기록돼요.',
        (double?label(150,26,'섬광 간격')+slider(45,144,.2)+label(150,73,'고정광'):
        scale?seq(25,i=>line('M'+(30+10*i)+' 58v-'+(i%4?10:24),brass,1.5))+line('M150 28v40',copper,3):
        box(150,47,'단서',108,36)+label(49,47,'‹',25)+label(251,47,'›',25))+
        slider(94,87,double?1.2:.35)+box(150,136,double?'두 눈금 기록':scale?'눈금 기록':'이 위치에 고정',154,32,true)+tap(225,120,double?3:2,double?2.35:1.45));break;
    }
    case 'timeline':
    case 'file':
    case 'place': {
      const file=mode==='file',place=mode==='place';
      plate(file?'문서 복원':place?'도면 배치':'순서 맞추기',
        place?'쪽지를 한 장 고르고 그 쪽지가 들어갈 자리를 눌러요.':file?'문서 조각을 위쪽 빈칸으로 끌어 올려요.':'아래 조각을 빈자리에 끌어 놓아요. 조각을 순서대로 눌러도 돼요.',
        place?'자리를 먼저 누른 다음 쪽지를 고르는 방법도 있어요.':file?'빈칸을 먼저 누르고 조각을 골라도 돼요. 항목마다 들어갈 수 있는 조각이 달라요.':'순서를 바꾸려면 놓아 둔 조각을 다른 조각 위에 끌어 놓아요.',
        row(42,['·','·','·'])+row(123,['◇','○','△'])+(place?tap(91,107)+tap(180,26,2,1.2)+show(box(150,42,'◇',78,33,true),1.45):
        move(box(64,123,'◇',75,32,true),86,-81)));break;
    }
    case 'press':
      plate('기록에 도장 찍기','먼저 위쪽에서 판단할 기록을 하나 골라요.','아래에서 도장을 눌러 기록에 찍어요. 바꾸려면 그 기록을 다시 고르고 다른 도장을 찍으세요.',
        box(150,35,'기록 가',224)+box(150,78,'기록 나',224,33,true)+row(132,['◇','○','△'])+
        tap(45,76)+tap(180,117,2,1.1)+show(dot(232,77,12,'none','#913a2b'),1.35));break;
    case 'splice':
      plate('필름 이어 붙이기','위쪽에서 채울 칸을 고르고 필름을 옆으로 밀어요. 양쪽 화살표로 한 장씩 넘길 수도 있어요.',
        '원하는 장면이 보일 때 ‘이어 붙이기’를 눌러 그 칸에 기록해요.',
        row(28,['가','나','다'])+label(40,69,'‹',24)+box(150,69,'장면',154)+label(260,69,'›',24)+
        slider(104,91,.25)+box(150,139,'이어 붙이기',138,32,true)+tap(94,16)+tap(222,125,2,1.36));break;
    case 'thread':
      plate('실로 잇기','왼쪽 기록을 고른 뒤 가운데 붉은 핀에서 오른쪽 쪽지까지 실을 끌어요.','실을 끌지 않고 기록과 쪽지를 차례로 눌러도 돼요.',
        seq(2,i=>box(62,51+i*68,'기록',86,33,!i)+box(238,51+i*68,'쪽지',86))+
        dot(146,85,9,'#ac4330')+tap(98,32)+show(line('M146 85L193 119',copper,3),.75)+tap(197,119,2,1));break;
    case 'link':
      plate('증거 연결','왼쪽 단서를 짚고 짝이 되는 오른쪽 근거까지 끌어요.','양쪽을 한 번씩 눌러도 돼요. 선택한 두 칸을 잇는 실을 확인하세요.',
        seq(2,i=>box(68,51+i*68,'단서 '+(i?'나':'가'),90)+box(232,51+i*68,'근거 '+(i?'나':'가'),90))+
        tap(113,51)+show(line('M113 51L187 119',copper,3),.75)+tap(187,119,2,1));break;
    case 'strike':
      plate('모순 지우기','기록과 맞지 않는 진술을 하나씩 눌러 지워요.','마지막 한 줄이 자동으로 채택돼요. 바꾸려면 지운 진술을 다시 눌러 살리세요.',
        seq(3,i=>box(150,39+i*46,'진술 '+['가','나','다'][i],191,33))+
        show(line('M71 39H229',copper,3),.35)+show(line('M71 131H229',copper,3),1.25)+show(box(150,85,'진술 나  ✓',191,33,true),1.72));break;
    case 'signal':
      plate('신호종','종을 눌러 횟수를 맞춰요. 다섯 번부터는 ‘연타’로 표시돼요.','‘한 묶음 기록’을 눌러 횟수를 남긴 뒤 다음 신호를 시작하세요.',
        line('M43 109Q59 96 59 66Q84 15 109 66Q109 96 125 109ZM78 116H90',brass,5)+tap(84,82)+show(line('M36 45l12 8M122 53l12-8',ivory),.5)+box(214,92,'한 묶음 기록',116,35,true)+tap(269,74,2,1.35));break;
    case 'switches': {
      const tower=c.themeId.slice(0,2)==='10' && c.n===6 && L.id==='tsurube';
      const tabs=tower?5:3, spacing=240/tabs;
      plate(tower?'두레박 실험':'레버 맞추기','번호를 눌러 바꿀 항목을 고르세요. 손잡이를 밀거나 아래 보기를 눌러요.',
        tower?'‘재생’을 눌러 모형을 관찰하세요. 시간 막대를 천천히 움직이면 순간마다 달라지는 모습을 볼 수 있어요.':
        '다른 번호를 눌러 다음 항목을 맞춰요. 앞에서 고른 번호로 돌아가면 그 항목만 바꿀 수 있어요.',
        seq(tabs,i=>box(30+(i+.5)*spacing,38,i+1,spacing-8,33,i===1))+tap(30+2*spacing-5,20)+
        line('M55 84h190')+seq(3,j=>dot(55+95*j,84,7))+move(dot(55,84,11,brass),95,0,.45)+
        (tower?box(64,130,'재생',74,34,true)+line('M122 130H268')+move(dot(122,130,6,brass),104,0,1.5)+tap(98,115,2,1.4):
          seq(3,i=>box(70+i*80,130,['◇','△','○'][i],70,33,i===1))+tap(182,116,2,1.4)));break;
    }
    case 'calendar':
    case 'panel': {
      const cal=mode==='calendar',bar=L.id==='bar',rose=L.type!=='choice';
      plate(cal?'달력 넘기기':'위치 짚기',cal?'양쪽 화살표로 달을 먼저 맞춰요.':bar?'창살 세 개 중 하나를 골라 위쪽과 아래쪽을 구분해요.':rose?'벽난로를 마주 보고 위에서 아래로 줄을 세어요.':'판을 마주 보고 줄과 칸을 확인해요.',
        cal?'날짜를 눌러 표시해요. 다른 달을 펼치면 날짜도 새로 눌러 주세요.':'해당 위치를 한 번 누르면 돼요. 다른 위치를 누르면 표시가 그곳으로 옮겨져요.',
        label(150,31,cal?'‹      월      ›':'위',17)+seq(2,i=>row(74+44*i,cal?(i?['4','5','6']:['1','2','3']):Array(3).fill(bar?'┃':rose?'✿':'◇')))+
        (cal?tap(211,30):'')+show(dot(150,118,14,'none',copper),.96));break;
    }
    case 'choice':
    case 'digits': {
      const items=mode==='digits'?['3','4','5','6']:['가','나','다','라'];
      plate('다이얼',mode==='choice'&&L.labels?.length>=3?'바꿀 칸을 먼저 누르고 다이얼을 위아래로 밀어 가운데 줄에 맞춰요.':'한 칸을 위아래로 밀어 고른 보기를 가운데 줄에 맞춰요.','위쪽을 짧게 누르면 이전 보기, 가운데나 아래쪽을 누르면 다음 보기로 한 칸씩 움직여요.',
        box(124,85,'',93,129)+'<rect x="78" y="69" width="92" height="32" stroke="#edc17c" fill="#8a462b"/>'+
        move(seq(4,i=>label(124,55+i*30,items[i],17,'#fff4df')),0,-30)+
        line('M202 115V52l-9 11M202 52l9 11',copper,3)+move(dot(202,115,9,brass),0,-63));break;
    }
    case 'text':
      plate('글자 입력','첫 칸을 누르고 키보드로 한 글자를 입력해요.','다음 칸으로 자동으로 넘어가요. 수정하려면 해당 칸을 다시 누르세요.',
        row(46,['·','·','·'])+row(123,['A','B','C'])+tap(64,46)+tap(95,109,2,.94)+show(box(64,46,'A',78,33,true),1.2));break;
    default: {
      const options={
        faceprint:['몽타주','그림 아래에서 복원할 얼굴 부위를 고르고 어울리는 특징을 눌러요.','인물을 마주 보고 있어요. 점처럼 좌우가 갈리는 특징은 누구의 시점인지 확인하세요.','머리',['긴 머리','단발','곱슬']],
        cloth:['의상 복원','그림 아래에서 바꿀 옷의 부위를 고른 다음 특징을 눌러요.','인물을 마주 본 그림과 증언을 대조해요. 수정할 부위를 다시 고를 수 있어요.','모자',['짙은색','밝은색','없음']],
        stamp:['분류 도장','윗줄에서 도장을 고르고 해당하는 기록을 모두 눌러 찍어요.','같은 도장으로 다시 찍으면 그 표시가 지워져요.','도장',['기록 가','기록 나','기록 다']],
        weekday:['요일 대조','먼저 사건 기록을 고르고 해당 요일을 눌러요.','요일에 남은 번호와 기록의 순서를 대조한 뒤 다른 기록에도 요일을 지정하세요.','기록',['월','화','수']],
        doors:['문패 걸기','가게 이름을 고른 다음 해당하는 문을 눌러요.','서쪽에서부터 세어요. 두 번째 가게도 같은 방식으로 문을 정하세요.','가게',['가 문','나 문','다 문']],
        ledger:['숫자 기록','채울 칸을 고르고 아래 숫자판에서 숫자를 눌러요.','수정할 자리를 다시 고르고 새 숫자를 누르면 그 칸만 바뀌어요.','빈칸',['1','2','3']],
        code:['활자 조판','채울 칸을 고르고 아래 활자판에서 글자를 눌러요.','수정할 자리를 먼저 누르면 그 글자만 다시 찍을 수 있어요.','빈칸',['A','B','C']]
      };
      const [title,a,b,slot,opts]=options[mode]||['기록 대조','채울 칸을 고르세요.','현장에서 확인한 내용을 떠올려 기록해요.','기록',['가','나','다']];
      plate(title,a,b,box(150,42,slot,110,37,true)+row(119,opts)+tap(202,25)+tap(184,102,2,1.22)+show(line('M124 144h52',copper,3),1.46));
    }
  }
  // Demonstrate only gestures, using blank practice parts. A supplementary
  // experiment (footprints, rubbing or playback) still needs its primary tool.
  const id=key&&key.slice(0,2);
  if(instrument&&!exclusive&&!['01','09','10','11','19'].includes(id)){
    const dial=(x,hand)=>dot(x,61,35)+line('M'+x+' 36v25l'+hand+' 10',ivory,3)+dot(x,61,3,brass);
    const press=(label)=>box(220,139,label,122,34,true)+tap(274,122,2,1.52);
    const guide=()=>line('M30 56H270','#748b7d',6)+seq(5,i=>dot(30+i*60,56,6,brass))+move(dot(30,56,11,copper),120,0);
    const pieces=(labels)=>row(54,labels)+tap(180,38)+show(line('M121 76h58',copper,3),.9);
    switch(id){
      case '02':
        art=seq(8,i=>box(48+i%4*68,33+Math.floor(i/4)*46,'',63,40))+
          move(box(48,33,'띠',60,35,true)+line('M76 17l-4 7 4 7 -4 7 4 7','#614424',2),136,46)+
          tap(208,58)+box(70,139,'다음 띠',100)+press('한 띠 붙이기');break;
      case '05':
        art=dial(52,-15)+dial(248,14)+line('M98 61H201l-7 -5m7 5l-7 5')+
          label(52,13,'출발')+label(248,13,'도착')+slider(108,107,.3)+tap(63,108)+press('시각 찍기');break;
      case '03':art=move(box(88,85,'등',52,88),27,0,.3,true)+box(210,61,'명부',104,70)+tap(251,64)+press('주인 기록');break;
      case '04':case '08':case '16':
        art=seq(4,i=>box(54+i*64,49,'',60,65))+move(line('M47 12V90',copper,4),130,0)+slider(105,130,.3)+
          press(({'04':'경로 기록','08':'간격 기록','16':'통과 기록'})[id]);break;
      case '06':art=guide()+row(98,['걸쇠','판자','열쇠'])+tap(178,84)+press('두 칸 기록');break;
      case '07':art=dot(88,85,63)+move(line('M88 85V28',copper,3)+dot(88,28,6,brass),74,0,.3,true)+box(220,42,'각도')+box(220,87,'거리')+press('축도 기록');break;
      case '12':art=pieces(['◇','△','○'])+box(74,139,'옆빛')+press('판자 누르기');break;
      case '13':art=pieces(['X','Y','Z'])+slider(99,90,.4)+press('활자 찍기');break;
      case '17':art=dot(189,57,44)+move(dot(57,57,21,brass)+label(57,57,'전',15,teal),132,0)+tap(77,36)+press('동전 기록');break;
      case '18':art=dot(88,85,48)+move(line('M88 53V38',copper,5),134,0,.3,true)+dot(218,60,39)+tap(92,32)+press('두 칸 기록');break;
    }
    [name,one,two]=instrument;
  }
  const second=instrument&&comparison!==null&&['01','09','11','19'].includes(id);
  if(instrument&&!second)name=instrument[0];
  if(second&&comparison){
    // These diagrams describe hand motion on the second face of the board.
    // Never copy evidence, arrangement, timing or letters from the case.
    const scenes={
      '01':()=>line('M44 81L146 35L253 71',brass,3)+[44,146,253].map((x,i)=>dot(x,[81,35,71][i],10)).join('')+
        show(seq(6,i=>dot(54+i*15,77-i*6.7,3,ivory)),.7)+slider(129,79,.35)+tap(63,129),
      '09':()=>seq(3,i=>box(65,30+54*i,'◇')+box(235,30+54*i,'○'))+
        move(line('M30 30H270',copper,3),0,54,.35)+tap(146,84),
      '11':()=>box(150,70,'',250,95)+show(row(70,['◇','○','△'],60),.92)+
        move(box(44,70,'',13,119,true),211,0)+tap(44,139),
      '19':()=>row(47,['가','나','다'])+tap(153,43)+show(box(80,118,'끝 줄',94)+
        line('M130 118h40l-7 -6m7 6l-7 6')+box(220,118,'첫 줄',94),.86)
    };
    plate(...instrument.slice(0,3),scenes[id]());
    if(id==='01')two='‘약도’를 누르면 그린 길로 돌아가요. 중간 지점을 끌어서 바꿔 보세요.';
  }
  const base=instrument&&!exclusive&&!second?'<details><summary>'+(['01','10','11','09','19'].includes(id)?'추가 실험':'입력표로 수정하기')+'</summary><p>'+
    (['01','10','11','09','19'].includes(id)?instrument.slice(1,3).join(' '):'입력표에서 직접 바꾸려면 ‘직접 기록’을 누르세요. 두 방식은 같은 기록을 사용해요.')+'</p></details>':'';
  const drawing=`<svg viewBox="0 0 300 170" style="width:100%;display:block;max-height:32vh;background:#142f2e;border:4px double #a37b46" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" role="img" aria-label="${name} 연습 예시">${art}</svg>`;
  const html=drawing+'<div class="lesson-steps"><p><b>①</b> '+one+'</p><p><b>②</b> '+two+'</p>'+base+'</div>';
  return {name,html,still};
}

function lesson(c,gate,back){
  const {name,html,still}=plateFor(c,gate);
  G.UI.modal({title:'조작 시범 · '+name,
    html:html+'<p class="shop-note">연습용 예시입니다. 입력한 답과 평점은 그대로예요.</p>',
    actions:[...(still?[]:[{label:'다시 보기',quiet:true,keep:true,onClick:()=>document.querySelector('#modal-body svg')?.setCurrentTime?.(0)}]),{label:'힌트로',primary:true,onClick:back}]});
}

// Keep the live puzzle mounted. This preserves unsaved film positions, a
// partially assembled letter, undo, and nested scroll positions without a save.
let launcher=null,sheet=null;
function fold(resume=true){
  if(!sheet)return false;
  const {root,box,scrolls}=sheet;
  sheet=null;
  root.close?.();root.remove();
  box.classList.remove('lesson-covered');
  if(resume&&launcher?.isConnected){
    launcher.focus({preventScroll:true});
    for(const [el,x,y] of scrolls)if(el.isConnected){el.scrollLeft=x;el.scrollTop=y}
  }
  return true;
}
function detach(){
  fold(false);
  launcher?.remove();launcher=null;
}
function attach(body,c,gate,classic,canOpen){
  const modal=body.closest?.('#modal'),pen=modal?.querySelector?.('#modal-pen');
  if(!pen||!body.ownerDocument)return;
  detach();
  const btn=launcher=document.createElement('button');
  btn.type='button';btn.className='lesson-open';btn.textContent='시범';
  btn.setAttribute('aria-label','조작 시범 보기');btn.setAttribute('aria-haspopup','dialog');
  (modal.querySelector('.hand-open')||pen).before(btn);
  btn.onclick=()=>{
    if(sheet||!canOpen())return;
    const box=modal.querySelector('.modal-box');
    const {name,html,still}=plateFor(c,gate,classic,!!body.querySelector('.wb-open.manual-input'),!!body.querySelector('.wb-open.comparing'));
    const scrolls=Array.from(box.querySelectorAll('.modal-body,.wb-tray,.wb-file,.fw-field,.modal-actions,.wb-content,.wb-instructions,.dial-paper,.dial-entry')).map(el=>[el,el.scrollLeft,el.scrollTop]);
    const root=document.createElement('dialog');
    root.className='lesson-sheet';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
    root.setAttribute('aria-labelledby','lesson-caption');
    root.innerHTML='<header id="lesson-caption">조작 시범 · '+name+'</header><div class="lesson-paper" tabindex="0" role="region" aria-label="연습 예시">'+html+
      '</div><footer>'+(still?'':'<button type="button" class="lesson-again">다시 보기</button>')+
      '<button type="button" class="lesson-back" autofocus>문제로 돌아가기</button></footer>';
    sheet={root,box,scrolls};modal.append(root);
    if(!still)root.querySelector('.lesson-again').onclick=()=>root.querySelector('svg').setCurrentTime?.(0);
    const back=root.querySelector('.lesson-back');
    back.onclick=()=>fold();
    root.oncancel=e=>{e.preventDefault();fold()};
    root.onkeydown=e=>{
      e.stopPropagation();
      if(e.key==='Escape'){e.preventDefault();fold()}
      if(e.key==='Tab'){
        const first=root.querySelector('.lesson-paper');
        if(e.target===back&&!e.shiftKey){e.preventDefault();first.focus()}
        else if(e.target===first&&e.shiftKey){e.preventDefault();back.focus()}
      }
    };
    if(root.showModal)root.showModal();else root.setAttribute('open','');
    box.classList.add('lesson-covered');
    back.focus({preventScroll:true});
  };
}
return Object.assign(lesson,{attach,fold,detach,isOpen:()=>!!sheet});
})();
