// Independent practice plates. Never read the lock answer or touch the player's draft.
window.G = window.G || {};
G.Lesson = (c, gate, back) => {
  const L = gate.lock, field = G.Fieldwork?.modeOf(c, L), mode = field || L.type;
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
  switch(mode){
    case 'route':
    case 'trail':
    case 'cipher':
    case 'tracks': {
      const route=mode==='route', tracks=mode==='tracks', cipher=mode==='cipher';
      const points=route?[[49,120],[122,54],[166,112],[208,74],[257,39]]:[[150,40],[65,87],[235,134]];
      const grid=route?line('M23 50L113 137L149 81L215 120L278 92','#486762',8)+dot(54,41,8)+dot(255,129,8):
        seq(3,i=>seq(3,j=>box(65+85*j,40+47*i,cipher?['라','미','솔'][j]:['가','나','다'][j],57,29)));
      const wire=points.map(([x,y],i)=>i?show(line('M'+points[i-1].join(' ')+'L'+x+' '+y,brass,3),i*.5):'').join('');
      plate(route?'약도 그리기':tracks?'갈림길 선택':cipher?'소리 잇기':'단서 잇기',
        route?'출발점에서 다섯 지점을 차례로 이어요. 손을 떼고 하나씩 눌러도 돼요.':
        tracks?'맨 위 갈림길에서 한 곳을 누르면 다음 줄이 열려요.':
        '위에서 아래로 손가락을 움직여 각 줄에서 '+(cipher?'소리':'단서')+' 하나씩을 이어요.',
        route?'잘못 이은 지점을 누르면 그 직전까지 되돌아가요.':tracks?'앞줄을 다시 고르면 그 뒤의 선택만 사라져요.':'하나씩 눌러도 돼요. 이미 고른 칸을 다시 누르면 선택이 풀려요.',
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
    case 'switches':
      plate('레버 맞추기','같은 줄 안에서 레버를 원하는 홈까지 밀어요.','홈을 바로 눌러도 돼요. 각 줄의 표시가 어디에 남았는지 살펴보세요.',
        seq(3,i=>line('M55 '+(40+45*i)+'h190')+seq(3,j=>dot(55+95*j,40+45*i,7))+move(dot(55,40+45*i,11,brass),i===1?190:95,0,.2+i*.7)));break;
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
      plate('다이얼','한 칸을 위아래로 밀어 고른 보기를 가운데 줄에 맞춰요.','위쪽을 짧게 누르면 이전 보기, 가운데나 아래쪽을 누르면 다음 보기로 한 칸씩 움직여요.',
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
        doors:['문패 걸기','가게 이름을 고른 다음 해당하는 문을 눌러요.','서쪽에서부터 세어요. 두 번째 가게도 같은 방식으로 문을 정하세요.','가게',['첫째 문','둘째 문','셋째 문']],
        ledger:['숫자 기록','채울 칸을 고르고 아래 숫자판에서 숫자를 눌러요.','수정할 자리를 다시 고르고 새 숫자를 누르면 그 칸만 바뀌어요.','빈칸',['1','2','3']],
        code:['활자 조판','채울 칸을 고르고 아래 활자판에서 글자를 눌러요.','수정할 자리를 먼저 누르면 그 글자만 다시 찍을 수 있어요.','빈칸',['A','B','C']]
      };
      const [title,a,b,slot,opts]=options[mode]||options.code;
      plate(title,a,b,box(150,42,slot,110,37,true)+row(119,opts)+tap(202,25)+tap(184,102,2,1.22)+show(line('M124 144h52',copper,3),1.46));
    }
  }
  const drawing=`<svg viewBox="0 0 300 170" style="width:100%;display:block;max-height:32vh;background:#142f2e;border:4px double #a37b46" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" role="img" aria-label="${name} 연습 예시">${art}</svg>`;
  G.UI.modal({title:'조작 시범 · '+name,
    html:drawing+'<p><b>①</b> '+one+'</p><p><b>②</b> '+two+'</p><p class="shop-note">연습용 예시입니다. 입력한 답과 평점은 그대로예요.</p>',
    actions:[...(still?[]:[{label:'다시 보기',quiet:true,keep:true,onClick:()=>document.querySelector('#modal-body svg')?.setCurrentTime?.(0)}]),{label:'힌트로',primary:true,onClick:back}]});
};
