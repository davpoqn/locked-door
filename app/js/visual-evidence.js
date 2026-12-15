// 현장에서 본 것만 다시 그린다. 그림은 조사 기록과 작업대가 공유하고,
// 조작은 Fieldwork의 기존 버튼을 사용한다. 판정이나 저장을 위한 별도 상태가 없다.
window.G=window.G||{};
G.VisualEvidence=(()=>{
  const ink='#253737',night='#183239',paper='#fff2d2',brass='#e5b964',red='#ab452d',blue='#36616a',olive='#637853',wood='#814128';
  const esc=s=>G.UI.esc(String(s));
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const rect=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const path=(d,f)=>`<path d="${d}" fill="${f}"/>`;
  const line=(d,s=ink,w=1.6)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
  const text=(x,y,t,size=15,f=ink)=>`<text x="${x}" y="${y}" fill="${f}" font-size="${size}" text-anchor="middle">${esc(t)}</text>`;
  const g=(x,y,art,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;
  const rotate=(x,y,angle,art)=>`<g transform="rotate(${angle} ${x} ${y})">${art}</g>`;
  const svg=(w,h,art,alt='')=>`<svg viewBox="0 0 ${w} ${h}" focusable="false" ${alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"'}>${art}</svg>`;
  const page=(h,art,alt)=>`<div class="ve-print">${svg(320,h,art,alt)}</div>`;
  const arrow=(x,y,dx,color=ink)=>g(x,y,line('M0 0H'+dx+'m-5 -5l5 5 -5 5',color,2));
  const crescent=(x,y)=>g(x,y,path('M-2 -11A11 11 0 1 0 11 4Q-5 5 -2 -11',brass));
  const rays=(x,y,r,c=brass)=>times(8,i=>rotate(x,y,45*i,line(`M${x} ${y-r}v-4`,c,2)));
  const sun=(x,y)=>dot(x,y,7,brass)+rays(x,y,10);
  const bell=dot(0,10,3,brass)+path('M-13 8Q-9 3 -9 -3Q-8 -12 0 -12Q9 -12 9 -3Q9 4 13 8Z',brass)+line('M-10 4H10M-15 -8q-4 5 -1 12M15 -8q4 5 1 12',paper,1.5);
  const clock=(x,y,h,m,r=26)=>g(x,y,dot(0,0,28,ink)+dot(0,0,25,brass)+dot(0,0,23,paper)+
    times(12,i=>rotate(0,0,i*30,line('M0 -21v'+(i%3?2:4),ink,i%3?1:2)))+
    (h==null?text(0,7,'?',22,red):rotate(0,0,h*30+m/2,line('M0 0v-11',ink,4))+rotate(0,0,m*6,line('M0 3v-20',red,2.4))+dot(0,0,3,ink)),r/28);
  const keyOf=c=>c?.themeId?.slice(0,2)+'.'+c?.n;
  const has=(c,id)=>!!(c.st?.inv?.includes(id)||c.st?.flags?.['got_'+id]);
  const seen=(c,id)=>!!c.st?.seen?.[id];

  // 첫 줄과 맺음말에 나온 사물. 끈색을 구별하지 않아도 장면의 이음새를 찾을 수 있다.
  const scenes={
    chime:['종소리',g(0,0,bell,.8)+line('M-16 -4q-2 4 0 8M16 -4q2 4 0 8',brass)],
    hall:['복도',line('M-15 -13L-6 -7H6L15 -13M-15 13L-6 7H6L15 13M-6 -7V7M6 -7V7M-11 -10V10M11 -10V10',paper)+rect(-3,-5,6,12,brass)],
    glass:['거울',rect(-10,-12,20,22,brass,10)+rect(-8,-10,16,18,'#96bdbe',8)+line('M-6 0L1 -8M-2 2L4 -5',paper,2)+line('M0 10v3m-6 0H6',brass,2)],
    light:['햇살',sun(0,0)],
    door:['밤의 방문',crescent(6,-1)+rect(-13,-9,14,20,brass)+path('M-11 -8L-2 -5V12L-11 11Z',wood)+dot(-4,3,1.4,paper)]
  };
  const manuscripts={
    '빨간 끈':[red,'glass','light'],'검은 끈':['#18191b','chime','hall'],'파란 끈':['#336c97','door','chime'],
    '누런 끈':['#d09a32','hall','glass'],'흰 끈':['#fffdf5','light','door']
  };
  function cover(label){
    const [ribbon,first,last]=manuscripts[label];
    const scene=(x,s)=>rect(x-19,7,38,34,night,4)+g(x,24,scenes[s][1]);
    return svg(106,52,rect(0,3,106,49,'#94663d',3)+rect(0,0,106,48,'#f7e7bf',3)+
      line('M4 50H102M1 44H105','#ba9465')+scene(23,first)+scene(83,last)+
      rect(47,0,12,48,ink)+rect(48,0,10,48,ribbon)+path('M46 16L60 24L46 32Z',ribbon==='#18191b'?paper:ink),
      scenes[first][0]+'에서 '+scenes[last][0]+'까지');
  }
  const volumes=()=>'<div class="ve-volumes">'+Object.keys(manuscripts).map(label=>'<div>'+cover(label)+esc(label)+'</div>').join('')+'</div>';
  function bookEnds(){
    const icon=g(0,0,bell,.9);
    return page(36,rect(1,1,318,34,night,4)+g(25,18,icon)+g(295,18,icon)+
      times(5,i=>rect(49+i*46,9,37,18,brass,2)+rect(51+i*46,11,33,14,night,1))+arrow(244,18,20,paper),'종소리로 시작해 다섯 권을 거쳐 종소리로 끝난다.');
  }

  // 두 번 조사한 문을 따로 그린다. 교집합은 표시하지 않는다.
  function doorPanels(c){
    const {sun:lit,tap,panel_open:open}=c.st?.flags||{};
    if(open||(!lit&&!tap))return '';
    const boards=(x,sound,known)=>g(x,0,rect(-49,9,98,130,'#482e24',2)+rect(-45,13,90,122,'#a56b44')+
      times(6,i=>{
        const mark=known&&(sound?[1,4]:[3,4]).includes(i);
        const trace=mark?(sound?line('M11 15q8 -3 0 -6m6 10q11 -7 0 -14m6 18q13 -11 0 -22',paper,2.2):
          line('M5 26V3H34','#ffe88b',3)+path('M7 6H27L7 22Z','#fff7b3')):'';
        return g(-40+(i%2)*42,34+Math.floor(i/2)*32,rect(0,0,38,29,'#442b21')+
          rect(2,2,34,25,'#c38d52')+rect(5,5,28,19,'#77442e')+line('M9 22H29V7','#985738')+trace);
      })+rect(-46,11,92,20,ink)+(sound?g(-2,21,line('M-10 0h4l2 -6 4 13 3 -10 2 3h5',paper,2)):g(0,21,sun(0,0),.64))+
      (!known?rect(-40,34,80,94,'#342a2299')+text(0,90,'?',27,paper):''));
    return page(148,boards(87,false,lit)+text(160,87,'∩',27)+boards(233,true,tap),
      (lit?'빛이 새는 패널은 가운데 오른쪽과 아래 왼쪽.':'빛은 미확인.')+(tap?'가볍게 울리는 패널은 위 오른쪽과 아래 왼쪽.':'소리는 미확인.'));
  }
  function roses(){
    const tile=(i)=>g(24+i%4*33,20+Math.floor(i/4)*33,rect(-16,-16,32,32,'#44382a',2)+rect(-14,-14,28,28,'#905539',1)+
      times(8,j=>rotate(0,0,j*45,dot(0,-6,4,'#582721')+dot(0,-6,3,'#ca734d')))+dot(0,0,4,brass)+
      (i===10?'':times(18,j=>g(0,0,rotate(0,0,j*20,dot(0,-12-(j%2),1.7+(j%3)*.25,'#ded0b4'))))));
    return page(106,times(12,tile)+line('M158 13H291M158 92H291M213 6V99M228 6V99',wood)+
      times(8,i=>line('M214 '+(13+i*11)+'l13 -7','#987e53'))+
      text(183,44,'에이다',13)+text(266,44,'렉스',13)+arrow(171,63,30)+rotate(265,63,180,arrow(250,63,30)),
      '에이다 방에서 본 장미 패널. 아래 줄 왼쪽 셋째만 홈에 먼지가 없다. 두 방은 벽을 사이에 두고 서로 마주 본다.');
  }

  // 광산의 신호표와 승강기의 현재 위치, 탑승, 목적지를 분리한다.
  function cage(){
    const person=(x,y,color=paper)=>g(x,y,dot(0,-9,4,color)+line('M-5 3V-3H5V3M0 -2V6M-2 5V11M2 5V11',color,2.6));
    const marks=[rect(-7,-7,14,14,brass),line('M0 11V-10l-8 8M0 -10l8 8',paper,3),
      line('M0 -11V10l-8 -8M0 10l8 -8',paper,3),person(0,0),line('M0 -11L-12 10H12ZM0 -4v6M0 6v1',brass,2)];
    const key=times(5,i=>g(32+i*64,23,marks[i]+times(i+1,j=>dot(-5*i+j*10,22,3,brass))+(i===4?dot(28,22,1,paper):'')));
    const stage=(x,level,inside)=>g(x,61,line('M-30 0V57H30V0M-23 0V57M23 0V57','#8b7854')+
      line('M0 0V'+level,ink,2)+rect(-18,level,36,29,night,2)+rect(-18,level,36,3,brass)+
      (inside?person(0,level+16):person(0,45,night))+line('M-32 58H32',wood,3));
    return page(127,rect(1,1,318,55,night,3)+key+stage(47,0,false)+arrow(91,91,26)+stage(160,28,true)+arrow(203,91,26)+stage(273,0,true),
      '신호종 한 번 정지, 두 번 올림, 세 번 내림, 네 번 탑승, 연타 위험. 빈 승강기는 위에 있고 사람은 아래에서 타고 위로 가야 한다.');
  }

  // 윗알은 5, 아랫알은 1. 가름대에 닿은 알과 떨어진 알 사이의 틈을 크게 둔다.
  function abacus(){
    const bead=(x,y,top)=>g(x,y,path('M-17 0L-11 -6H11L17 0L11 6H-11Z',top?'#be542f':'#d7a451')+
      path('M-14 1L-10 5H10L14 1Z','#63361f')+line('M-10 -4H9','#ffe9bc',1.4));
    const rods=[[false,1],[true,0],[false,2],[true,3]];
    const rod=([down,n],i)=>{
      const x=98+i*56;
      return rect(x-2,9,4,125,'#d4b07b')+bead(x,down?39:17,true)+times(5,j=>bead(x,(j<n?60:77)+j*13,false));
    };
    return page(150,rect(64,2,236,146,wood,6)+rect(70,9,224,130,night,2)+rods.map(rod).join('')+
      rect(69,45,226,9,'#a96738')+line('M69 45H295','#edc184')+dot(266,49.5,3.6,paper)+
      bead(25,22,true)+text(25,45,'× 5',17)+bead(25,88,false)+text(25,111,'× 1',17)+
      line('M49 22V40l-4 -4M49 40l4 -4M49 88V60l4 4M49 60l-4 4',red,2),
      '가름대에 붙은 윗알은 다섯, 아랫알은 하나씩 센다. 왼쪽부터 아랫알 한 개, 윗알 한 개, 아랫알 두 개, 윗알 한 개와 아랫알 세 개다. 오른쪽 끝이 일의 자리다.');
  }

  // 시각이 찍힌 관측 기록. 시각 차는 플레이어가 측정한다.
  function lightLog(c){
    const {count,out}=c.st?.flags||{};
    if(!count)return '';
    const flashes=[['50′47″',1],['51′02″',1],['51′17″',1]];
    if(out)flashes.push(['51′32″',2],['51′34″',0]);
    const tower=(x,light)=>g(x,11,path('M-18 52L-11 18H10L18 52Z','#bfc4ae')+path('M-13 29H13L15 39H-15Z',red)+
      rect(-8,8,16,11,light?'#fff3a2':ink)+path('M-13 8L0 -1L13 8Z','#b96544')+
      line('M-11 19H11M-8 19V8M8 19V8',ink,2)+(light?path('M4 12L28 0V24L4 16Z',light===1?'#fff6b6aa':'#fff6b6')+dot(0,14,4,paper):''));
    const step=320/flashes.length;
    return page(101,rect(0,0,320,99,night,3)+times(4,i=>line('M0 '+(37+i*10)+times(10,()=> 'q8 -4 16 0t16 0'),'#36535b'))+
      flashes.map(([when,light],i)=>tower(step*(i+.5),light)+text(step*(i+.5),86,when,15,paper)).join('')+
      (out?line('M224 66V70H288V66',brass,2):''),
      '23시 50분 47초, 51분 02초, 51분 17초에 섬광.'+(out?'51분 32초에 불빛이 멈추고 34초에 꺼진다.':''));
  }

  // 장미창의 같은 기호는 색과 모양이 함께 반복된다. 기호 띠는 창의 흰 틈을 따라 뜬 본이다.
  const signs={
    candle:['세 갈래 촛대','M0 12V-12M-5 12H5M-10 -9V-4Q-10 4 0 4T10 -4V-9'],
    hook:['갈고리','M-10 -6Q-8 -14 -1 -11T5 1Q4 12 -9 9L-5 3'],
    fork:['Y자','M-10 -11L0 1L10 -11M0 1V12'],
    sickle:['큰 낫','M-10 11Q15 8 6 -7Q1 -13 -9 -8Q8 -6 -10 11Z'],
    twins:['어깨동무한 둘','M-10 10V0Q0 -7 10 0V10M-6 -7a3 3 0 1 0 -.1 0M6 -7a3 3 0 1 0 -.1 0'],
    eye:['붉은 눈 하나','M-13 0Q0 -14 13 0Q0 14 -13 0Z'],
    fish:['물고기','M-13 -8L-13 8L-6 0Q3 -12 13 0Q3 12 -6 0Z'],
    jug:['물병','M-4 -10H5L4 -3Q15 3 5 10H-5Q-15 3 -4 -3ZM5 -5Q15 -11 12 -3L7 0'],
    corner:['ㄴ자','M-9 -10V9H10'],cap:['윗변과 양쪽 변','M-9 10V-9H9V10'],
    square:['네모','M-9 -9H9V9H-9Z'],middle:['점 찍은 네모','M-9 -9H9V9H-9Z']
  };
  function sign(key){
    const tint=['#1e6863','#724260','#374c80','#823f32'][Object.keys(signs).indexOf(key)%4];
    return path('M-19 -10L-10 -19H10L19 -10V10L10 19H-10L-19 10Z',brass)+
      path('M-17 -9L-9 -17H9L17 -9V9L9 17H-9L-17 9Z',tint)+line(signs[key][1],paper,2.6)+
      (key==='eye'?dot(0,0,5,'#ff705b'):key==='middle'?dot(0,0,3,paper):'');
  }
  function windowCode(c){
    const trail=['corner','cap','twins','sickle','fish','square','candle','jug','eye','sickle','middle','candle'];
    const letters=['S','L','Aa','I','H','A','N','T'];
    const panels=trail.map((s,i)=>'<g data-pane="'+i+'">'+g(i<6?31+51*i:31+51*(11-i),i<6?27:77,sign(s))+'</g>').join('');
    const wheel=times(12,i=>rotate(160,52,30*i,line('M160 52V-80','#375059')));
    const cipher=has(c,'zcard');
    const grid=(x,printed)=>g(x,124,line('M21 0V63M42 0V63M0 21H63M0 42H63',ink,2)+times(9,i=>{
      const tx=10+i%3*21,ty=10+Math.floor(i/3)*21;
      return text(tx,ty+5,printed[i],14)+(x>222?dot(tx+7,ty-6,1.6,red):'');
    }));
    return page(cipher?202:104,rect(0,0,320,104,night,4)+wheel+
      line('M4 27H286V77H26',paper,3)+
      line('M280 50l6 6 6 -6M156 71l-6 6 6 6M150 21l6 6 -6 6',paper,3)+panels+
      path('M1 20L10 27L1 34Z',paper)+
      (cipher?times(8,i=>g(19+i%4*40,125+Math.floor(i/4)*46,sign(Object.keys(signs)[i]),.64)+text(19+i%4*40,151+Math.floor(i/4)*46,letters[i],14))+
        grid(166,'AFBGDHIEC')+grid(246,'NQTSRUOVP'):''),
      '장미창의 흰 틈을 따라 뜬 본. '+trail.map(s=>signs[s][0]).join(', ')+(cipher?' 해독표는 소지품의 대조표와 같다.':''));
  }
  // 잠글 때 남긴 세 표식. 열리는 방향의 바늘은 사용자가 돌린다.
  function compass(c){
    if(!has(c,'shinsai'))return '';
    return page(134,rect(0,0,320,134,night,3)+dot(75,67,61,brass)+dot(75,67,58,ink)+
      times(32,i=>rotate(75,67,11.25*i,line('M75 12v'+(i%4?3:8),brass)))+
      ['Ⅴ','Ⅵ','Ⅷ','E'].map((s,i)=>text(75+35*Math.sin(i*Math.PI/2),73-35*Math.cos(i*Math.PI/2),s,16,paper)).join('')+
      path('M75 42L80 62L100 67L80 72L75 92L70 72L50 67L70 62Z',brass)+dot(75,67,4,red)+
      line('M156 22V15a8 8 0 0 1 16 0v7M156 109V99a8 8 0 0 1 16 0',brass,3)+
      rect(151,20,26,16,brass,2)+rect(151,107,26,16,brass,2)+
      ['↶ E','↷ Ⅷ','↶ ↗'].map((el,i)=>text(202+i*47,31,el,18,paper)).join('')+
      line('M198 51H287Q305 51 305 66T288 81H198l8 -7M198 81l8 7',brass,2)+
      times(3,i=>text(202+i*47,114,i===1?'↶ ?':'↷ ?',17,paper)),
      '문자반은 북쪽부터 시계 방향으로 헨리 5세, 헨리 6세, 헨리 8세, 엘리자베스. 잠글 때는 왼쪽으로 엘리자베스, 오른쪽으로 헨리 8세, 왼쪽으로 북동. 닫을 때의 끝이 열 때의 처음이다.');
  }
  function handprint(c){
    if(!c.st?.flags?.['hand.cmp'])return '';
    const silhouette=(x,k,f)=>g(x,141,dot(0,-103,12,f)+
      path('M-12 -90Q0 -95 12 -90L15 -51L13 -1H3L0 -43L-4 -1H-14L-15 -53Z',f)+
      line('M-10 -85L-18 -51M10 -85L26 -70L42 -103',f,8)+
      dot(42,-103,5,f)+line('M38 -103v-8m4 6v-10m4 12v-9',f,2),k);
    const ruler=(x,y,num,f,dx)=>line(`M${x} ${y}V141M${x-5} ${y}h10M${x-5} 141h10`,f)+
      text(x+dx,(y+141)/2+5,num,16,f);
    return page(165,silhouette(67,1,blue)+silhouette(215,1.125,'#9a704e')+
      ruler(40,26,'160',ink,-20)+ruler(124,38,'144',ink,20)+ruler(187,12,'?',red,-14)+ruler(277,25,'162',red,20)+
      line('M6 141H314',ink,2)+text(160,159,'cm',14),
      '같은 자세로 벽에 손을 댔다. 내 키는 160cm이고 손바닥 높이는 144cm다. 다른 사람의 손바닥 자국은 162cm 높이에 있다.');
  }
  function sample(c){
    if(!seen(c,'orsat'))return '';
    const readings=[38,46,54,null];
    return page(103,readings.map((m,i)=>clock(40+i*80,35,m==null?null:10,m)+
      text(40+i*80,84,m?'10:'+m:'__:__',17)+(i<3?arrow(71+80*i,36,17):'')).join(''),
      '연속 측정 기록. 10시 38분, 46분, 54분, 넷째 줄은 비어 있다.');
  }
  function morning(c){
    const f=c.st?.flags||{},known=seen(c,'range'),asked=f['ask.fire'];
    if(!known&&!asked&&!f.bell)return '';
    return page(105,clock(38,38,null,0,30)+
      line('M17 85v-17m0 9h43v11M17 83h43M26 77V71h30v6',wood,3)+
      arrow(79,42,83)+text(120,30,asked?'15 min':'?',16)+
      path('M117 89Q96 87 113 59Q115 68 120 71Q129 56 125 52Q151 87 117 89Z',red)+
      path('M119 89Q110 85 121 72Q135 86 119 89Z',brass)+
      clock(208,38,known?6:null,45,30)+(known?text(208,91,'06:45',16):'')+
      (f.bell?rect(254,8,59,87,night,4)+times(3,i=>g(282,25+26*i,bell,.8)):''),
      (asked?'일어난 지 15분 뒤에 불이 붙는다. ':'')+(known?'불이 막 붙었고 시계는 6시 45분이다. ':'')+(f.bell?'성당 종이 세 가락 울렸다.':''));
  }
  function road(c){
    const log=has(c,'carlog'),book=seen(c,'book');
    if(!log&&!book)return '';
    return page(116,rect(1,1,318,45,night,3)+crescent(24,21)+
      path('M51 30V20H62V10H85L89 20H102V30Z',brass)+dot(61,31,5,paper)+dot(91,31,5,paper)+
      (log?text(161,29,'84 mi',17,paper)+text(250,29,'4 h 12 min',17,paper):'')+
      (book?line('M27 83H290',ink,3)+[27,90,214,290].map((x,i)=>dot(x,83,5,red)+(i<3?text([58,152,252][i],70,[5,99,22][i]+' mi',16):'')).join('')+
        text(34,107,'__:__',16)+text(280,107,'06:30',16):''),
        (log?'야간 운행 기록. 84마일, 4시간 12분. ':'')+(book?'이동 구간은 순서대로 5마일, 99마일, 22마일이다. 도착은 6시 30분이다.':''));
  }
  function dates(c){
    const wall=keyOf(c)==='04.11',memo=seen(c,'note');
    const ranges=wall?[[11,30,2],[12,31,4]]:[[2,28,4],[3,31,4]];
    const marked=wall?['11/28','12/25']:memo?['2/11','2/18','2/25','3/4']:[];
    if(wall&&!c.st?.flags?.['cal.mark'])return '';
    return page(158,ranges.map(([m,n,offset],i)=>g(4+i*158,3,
      rect(0,0,154,21,ink,2)+text(77,16,m+'월',15,paper)+
      [...'일월화수목금토'].map((s,j)=>text(11+j*22,36,s,12,j?ink:red)).join('')+
      times(n,j=>{
        const pos=j+offset,x=11+22*(pos%7),y=55+19*Math.floor(pos/7),on=marked.includes(m+'/'+(j+1));
        return (on?dot(x,y-5,10,red):'')+text(x,y,j+1,14,on?paper:pos%7?ink:red);
      }))).join(''),wall?'11월은 30일까지. 11월 28일과 12월 25일에 원이 그려져 있다.':'2월과 3월은 목요일부터 시작한다.'+(memo?' 수첩에 적힌 2월 11, 18, 25일과 3월 4일을 표시했다.':''));
  }
  function wreath(c){
    const first=keyOf(c)==='15.1';
    return page(72,times(15,i=>rotate(37,36,i*24,dot(37,13,6,olive)+dot(38,14,3,!first&&i%3===1?'#e29384':paper)))+
      path('M37 54L22 67L26 50Z M37 54L53 67L49 50Z',red)+
      text(99,43,first?'2 / 11':'3 / 18',19)+arrow(143,42,96)+
      text(191,28,'7 × 7',17)+text(191,61,'① … 49',14)+text(277,43,'? / ?',19),
      '화환을 단 날 '+(first?'2월 11일':'3월 18일')+'이 첫날이다. 일곱 이레, 마흔아홉째 날에 내린다.');
  }
  function money(c){
    const bags=keyOf(c)==='17.1',f=seen(c,'hara'),w=seen(c,'daicho'),a=has(c,'denpyo'),b=seen(c,'kaban');
    const pay=c.st?.flags?.payrollRead;
    if(bags?!a&&!b&&!pay:!f&&!w&&!seen(c,'hyaku')&&!seen(c,'juu'))return '';
    const rows=bags?[[20,a?18:null,pay?3:null,b?0:null],[10,a?22:null,pay?2:null,b?0:null],[5,a?14:null,pay?4:null,b?10:null]]:
      [[100,w||seen(c,'hyaku')?48:null,f?45:null],[10,w||seen(c,'juu')?44:null,f?79:null]];
    const header=bags?['출금','급료 봉투','가방']:['제313호 지갑','압수품 복대'];
    const col=j=>80+(j+.5)*236/header.length;
    return page(37+rows.length*39,(bags?text(40,22,'100장씩',13):'')+header.map((title,j)=>text(col(j),22,title,13)).join('')+
      rows.map(([value,...values],i)=>g(6,30+i*39,rect(4,4,67,30,ink,2)+rect(2,2,67,30,brass)+rect(0,0,67,30,olive,2)+
      rect(4,3,59,24,paper)+text(33,21,'¥'+value,16)+
      values.map((count,j)=>text(col(j)-6,22,count==null?'—':'× '+count,18)).join('')+line('M80 33H308','#a38d62',1))).join(''),
      (bags?'한 다발은 100장이다. ':'')+rows.map(([v,...values])=>v+'엔권. '+values.map((n,j)=>header[j]+' '+(n??'미확인')).join(', ')).join('. '));
  }
  function routeMap(c){
    if(!has(c,'stopwatch'))return '';
    const shortcut=seen(c,'kando');
    const torii=path('M-18 -12Q0 -8 18 -12V-8H-18ZM-17 -4H17V0H-17Z',red)+line('M-10 -7l-2 20M10 -7l2 20',red,4);
    return page(142,line('M19 92H100L186 111L290 80M186 111L189 34L290 80',wood,2.5)+
      (shortcut?line('M100 92L189 34',blue,2.5)+text(127,52,'8',18):'')+
      g(189,23,torii)+text(189,53,'+5',15)+[19,100,186,290].map((x,i)=>dot(x,[92,92,111,80][i],5,red)).join('')+
      text(58,83,'10',16)+text(139,122,'10',16)+text(171,82,'15',16)+text(247,115,'24',16)+text(252,49,'18',16)+
      text(30,116,'화장터',13)+text(99,76,'골짜기',13)+text(281,72,'뒷문',13)+text(38,25,'min',14)+text(185,136,'갈림길',13),
      '화장터에서 골짜기 10분, 골짜기에서 갈림길 10분, 갈림길에서 뒷문 24분 또는 신사 15분. 신사에서 5분을 쓰고 뒷문까지 18분.'+(shortcut?' 골짜기에서 신사로 바로 가는 샛길은 8분.':''));
  }

  function alley(c){
    if(!has(c,'yakdo'))return '';
    const runner=(x,y,coat)=>g(x,y,dot(4,-13,4,coat)+line('M3 -6L-3 3',coat,7)+
      line('M-14 -4L-7 -9L8 -1L13 -7M-16 7L-6 9L-2 1L6 4L4 14',coat,3));
    return page(122,runner(31,32,blue)+runner(31,90,red)+text(86,24,'순사',14)+text(86,44,'3 m/s',15)+
      text(86,82,'나',14)+text(86,102,'6 m/s',15)+
      line('M165 98V19H280V93',wood,6)+line('M271 93H289',red,4)+
      text(132,64,'15 m',14)+text(222,43,'17 m',14)+text(255,68,'14 m',14)+
      text(147,108,'가',15)+text(147,22,'나',15)+text(297,22,'다',15)+text(297,107,'라',15)+
      runner(165,97,blue)+runner(165,22,red),'순사가 가 모퉁이까지 왔을 때 나는 나 모퉁이에 있다. 두 모퉁이의 거리는 15m이며 순사는 초속 3m, 나는 초속 6m로 달린다.');
  }
  const piles={
    '겨울 외투':[20,13,'#78432f'],'양복 저고리':[16,11,blue],'와이셔츠':[12,9,'#f8edcf'],'손수건':[8,8,'#b98543']
  };
  function clothes(label){
    const [w,h,tint]=piles[label],pen=label==='와이셔츠'?blue:paper;
    return svg(82,47,g(41,38,rect(-w*1.9,-h*2.6,w*3.8,h*2.6+6,ink,3)+
      rect(1-w*1.9,1-h*2.6,w*3.8-2,h*2.6-2,tint,2)+line('M'+(4-w*1.9)+' 2h'+(w*3.8-8),pen,1)+
      (label==='손수건'?line('M-10 -20v18M-6 -20v18M-14 -14h28M-14 -10h28',pen,1):
        g(0,-h*2.6,line('M-12 1L-8 10L0 3L8 10L12 1M0 3V18',pen,1.6)+dot(4,15,1.6,pen)))),label+' '+w+'치에 '+h+'치');
  }
  function packing(c){
    const cups=seen(c,'tray'),books=seen(c,'desk');
    if(!cups&&!books)return '';
    const dish=(x,y,w)=>g(x,y,path('M-25 0Q-22 20 0 20T25 0Z',wood)+line('M-25 0H25',brass,2.5),w);
    const book=(x,y,w)=>rect(x,y,w,20,blue,4)+rect(x+5,y+3,w-5,14,paper)+line('M'+(x+6)+' '+(y+10)+'h'+(w-9),'#c3a276');
    const offset=books&&cups?0:books?80:-80;
    return page(73,g(offset,0,(books?book(24,46,110)+book(24,25,74):'')+(cups?dish(236,36,1.6)+dish(236,23,1.14)+dish(236,13,.75):'')),
      (books?'책상 위, 큰 책 위에 놓인 작은 책. ':'')+(cups?'쟁반 위, 큰 잔이 아래에 오게 포갠 찻잔.':''));
  }
  const facades={
    '메밀국숫집':path('M-15 2H15Q9 15 0 15Q-9 15 -15 2Z',wood)+times(3,i=>line('M'+(-6+i*6)+' -1q-4 -3 0 -6t0 -6',blue,1.6)),
    '버선 가게':path('M-10 -13H4V1Q23 4 9 12H-10Z',ink)+line('M-7 -10H1M-5 -5V8H7',paper,2),
    '시계방':clock(0,0,8,58,16),'과자 가게':line('M-12 14L12 -14',wood,3)+dot(-6,6,6,olive)+dot(1,-2,6,'#b77c40')+dot(8,-9,6,red),
    '헌책방':path('M0 -6Q-8 -13 -16 -10V10Q-6 9 0 14Q6 9 16 10V-10Q8 -13 0 -6Z',wood)+line('M0 -6V10M-12 -5L-5 -3M5 -3L12 -5',paper,2)
  };
  const storeIcon=name=>svg(42,40,rect(0,0,42,40,'#f5e9c9',3)+g(21,20,facades[name]));
  function shops(c){
    // 말한 사람의 좌우를 그대로 제시한다. 배달꾼의 말에는 방향이 없다.
    const rows=[];
    const sign=name=>name?facades[name]:text(0,6,'?',18);
    if(seen(c,'tokeiya'))rows.push([['시계방','헌책방'],'시계방에서 길을 보면 헌책방이 오른쪽에 있다.']);
    if(seen(c,'tabiya'))rows.push([['헌책방','버선 가게'],'버선 가게에서 길을 보면 헌책방이 왼쪽에 있다.']);
    if(seen(c,'demae'))rows.push([['메밀국숫집',null,'헌책방'],'메밀국숫집과 헌책방은 한 집 건너다. 방향은 알 수 없다.']);
    if(!rows.length)return '';
    const note='가게 주인은 남쪽, 카페 손님은 북쪽을 본다. 그림은 가게 주인의 시점이다.';
    const banner=(y,label)=>rect(2,y,316,26,ink,3)+text(160,y+18,label,14,paper);
    return page(166,banner(2,'↓ 가게에서 길을 볼 때 · 남쪽')+
      rows.map(([names],i)=>g(160+(i-(rows.length-1)/2)*105,83,
      rect(-50,-50,100,100,'#dfcfad',3)+(names.length===3
        ?g(0,-30,sign(names[0]),.84)+text(0,5,'?',15)+g(0,30,sign(names[2]),.84)+
          line('M-24 -28V28m-5 -5 5 5 5 -5M-29 -23l5 -5 5 5',ink,1.6)
        :names.map((name,j)=>g((j-.5)*42,0,sign(name),.94)).join('')))).join('')+
      banner(138,'↑ 카페에서 가게를 볼 때 · 북쪽'),note+' '+rows.map(a=>a[1]).join(' '));
  }
  // 원문에서 확인된 잔존 글자와 재단면. 배치는 추리하기 전까지 비워 둔다.
  function strips(c){
    if(!has(c,'strips_flat'))return '';
    // Each signature strip spans eight character cells, including leading blanks.
    const signature=s=>times(8,j=>rect(3+8*j,102,7.6,17,'#ece1cd')+
      text(7+8*j,115,s[j]||'',12,ink));
    const tornSide=(x,y,dy)=>times(14,i=>'L'+(x+((i*11)%7)-3)+' '+(y+dy*i));
    return page(152,[['Mr. Hora','Dear','',''],['use,','1876.','',''],['charming','','yours,','He'],['is, tend','','','hie Clav']].map(([a,b,d,e],i)=>
      g(7+78*i,6,path('M-2 2H72V140H-2Z','#bba271')+
        path('M0 0H70'+(i===1?'V129':tornSide(70,0,10))+'L70 133H0'+(i===0||i===2?'V0':tornSide(0,130,-10))+'Z','#fff9e8')+
        times(6,n=>line('M6 '+(24+n*19)+'h58','#d5c3a7',1))+
        text(35,21,a,13)+text(35,40,b,14)+text(35,97,d,14)+(e?signature(e.padStart(8,' ')):'')+
        dot(35,66,13,ink)+text(35,71,'ABCD'[i],16,paper))).join(''),
        'A와 C는 왼쪽이 반듯하고 B는 오른쪽이 반듯하다. D는 양쪽 모두 찢어졌다. A는 Mr. Hora와 Dear, B는 use와 1876, C는 yours와 마지막 줄 여섯 칸을 비운 뒤 He, D는 마지막 줄 여덟 칸에 hie Clav가 남아 있다.');
  }
  const windowFrame=rect(-16,-18,32,36,wood)+rect(-13,-15,26,30,'#8fb3ba')+line('M0 -16V16M-14 0H14',wood,3);
  const pebbles=times(14,i=>dot((i*17)%44-20,(i*7)%30-14,i%3+2,i%2?'#877453':'#aa956e'));
  const bush=times(7,i=>dot((i*17)%36-16,(i*13)%22-10,8,i%2?olive:'#315843'))+dot(4,2,3,red)+dot(-10,6,3,brass);
  const hedge=rect(-24,-8,48,19,olive,3)+line('M-19 9l8 -15 6 10 9 -16 4 14 11 -8',ink);
  const pond=path('M-22 6Q-18 -10 0 -5Q20 -9 23 7Q2 19 -22 6',blue)+line('M-12 5H7M2 9H13',paper,1.6)+line('M-14 2V-14m0 13l7 -9',olive,3);
  const landmarks={'덤불':bush,'자갈길':pebbles,'현관 창':windowFrame,'산울타리':hedge,'연못 쪽':pond,
    '현관문':rect(-13,-18,26,36,wood)+dot(8,1,2,brass),'노란방 창':windowFrame+line('M-9 -15V15M9 -15V15',ink,3),
    '정문 쪽':line('M-18 17V-16L17 -16V17M-10 17V-14M0 17V-14M10 17V-14',ink,4),
    '떡갈나무':times(3,i=>g(-15+15*i,0,line('M0 15V0',wood,4)+dot(0,-6,9,olive)))};
  function garden(c,id){
    const shoe=(x,y,a)=>g(x,y,rotate(0,0,a,path('M-6 -1Q-11 -19 0 -19Q10 -19 6 -1L4 5H-4ZM-5 8H5V15H-5Z',wood)+
      times(4,i=>dot(i%2?-3:3,i<2?-12:-4,1.4,brass))),1.1);
    const scuff=(long)=>times(long?3:5,i=>shoe((long?92:77)+i*(long?70:39),i%2?53:32,90)+
      (long?dot(103+70*i,68,3,red)+dot(112+70*i,66,1.5,red):''));
    const left=g(34,42,windowFrame,1.4),right=g(285,42,windowFrame,1.4);
    if(id==='bush'&&c.st?.flags?.['bush.open'])return page(84,g(41,42,bush,1.5)+shoe(113,42,4)+shoe(138,42,3)+g(243,42,pebbles,2),'덤불의 흙에 발 두 짝이 나란히 찍혀 있고 바로 밖은 자갈이다.');
    if(id==='pin')return page(84,g(31,45,pebbles,1.2)+scuff(false)+right,'자갈이 끝나는 지점에서 촘촘한 발자국이 창을 향한다.');
    if(id==='pout')return page(84,left+scuff(true)+line('M291 6V77M298 6V77',ink,4),'창에서 담장까지 긴 보폭에 핏방울이 따른다.');
    if(id==='hedge')return page(84,g(41,42,pond,1.4)+line('M219 32Q155 20 89 42M219 37Q155 25 89 47','#a68459',3)+shoe(173,37,-74)+g(266,42,hedge,1.7)+dot(261,33,4,red),'산울타리의 얼룩. 발이 연못 쪽으로 미끄러진 흔적.');
    return '';
  }

  // 예약된 방과 소품에만 적용한다. 이 목록은 현장에 없는 단서를 추측해 보충하지 않는다.
  const exhibits={
    '01.4':['hand bwall','height',handprint],
    '02.4':['ptable','glue',strips],
    '03.3':['orsat','lastSample',sample],
    '03.9':['signal','signal',cage],
    '04.11':['cal','days',dates],
    '05.10':['book car','depart',road],
    '06.1':['range window aunt','rise',morning],
    '07.0':['soro','books',c=>seen(c,'soro')?abacus():''],
    '08.4':['desk tray','pack',packing],
    '09.6':['mantel','panel',c=>has(c,'adanote')&&has(c,'plan')?roses():''],
    '10.0':['window','log',lightLog],
    '11.6':['daicho hyaku juu hara','shokai',money],
    '12.1':['cdoor','panel',doorPanels],
    '13.6':['rose','rose',windowCode],
    '13.7':['dial','compass',compass],
    '14.3':['na','sec',alley],
    '15.1':['log','down',wreath],
    '15.4':['cal','days',dates],
    '15.12':['cab1','down',wreath],
    '16.2':['demae tabiya tokeiya','row',shops],
    '17.1':['shunin table kaban','amount',money],
    '18.7':['kose kando','route',routeMap],
    '19.5':['genko','genko',bookEnds]
  };
  function manuscriptMemory(c){
    // 교수실에서 이미 완성한 고리만 회상한다. 처음부터 다음 장면을 미리 보여 주지 않는다.
    const saved=G.Save?.theme?.(c.themeId);
    if(!saved?.states?.[5]?.flags?.genko&&!saved?.cleared?.[5])return '';
    const labels=Object.keys(manuscripts),order=[];
    let scene='chime';
    for(let n=0;n<labels.length;n++){
      const label=labels.find(key=>!order.includes(key)&&manuscripts[key][1]===scene);
      if(!label)return '';
      order.push(label);scene=manuscripts[label][2];
    }
    if(scene!=='chime')return '';
    return '<details class="ve-recall"><summary>교수실에서 이은 원고 다섯 권 펼치기</summary>'+
      '<ol>'+order.map(label=>{
        const [,a,b]=manuscripts[label];
        return '<li>'+cover(label)+'<span>'+esc(label)+'<br>'+esc(scenes[a][0]+' → '+scenes[b][0])+'</span></li>';
      }).join('')+'</ol></details>';
  }
  function clue(c,p){
    const k=keyOf(c),id=p.id||p._id;
    if(k==='19.10'&&id==='bed')return manuscriptMemory(c);
    if(k==='01.1')return garden(c,id);
    const entry=exhibits[k];
    if(!entry||!entry[0].split(' ').includes(id))return '';
    return k==='19.5'?volumes():entry[2](c);
  }
  function desk(c,id){
    if(keyOf(c)==='14.3'&&id==='hide'&&c.st?.flags?.sec5)return alley(c);
    const entry=exhibits[keyOf(c)];
    return entry?.[1]===id?entry[2](c):'';
  }
  // 얇은 장식만 얹는다. button의 textContent, data-*와 터치 좌표는 그대로 유지한다.
  function decorate(field,c,id,v,active){
    const key=keyOf(c)+'.'+id;
    const add=(b,icon)=>b.insertAdjacentHTML('afterbegin','<span class="ve-icon">'+icon+'</span>');
    if(key==='13.6.rose'){
      for(const pane of (field.closest?.('.fw-work')||field.parentElement).querySelectorAll('[data-pane]')){
        pane.classList.toggle('ve-active',+pane.dataset.pane===active);
      }
      return;
    }
    if(key==='12.1.panel'){
      field.classList.add('ve-panels');
      return;
    }
    if(key==='01.1.route'){
      for(const b of field.querySelectorAll('[data-node]')){
        const icon=landmarks[b.dataset.node];
        if(icon)add(b,svg(58,44,g(29,22,icon)));
      }
      return;
    }
    const render=({'19.5.genko':cover,'08.4.pack':clothes,'16.2.row':storeIcon})[key];
    if(!render)return;
    field.classList.add('ve-'+id);
    for(const b of field.querySelectorAll('button[data-slot],button[data-token]')){
      const label=b.dataset.slot!=null?v[b.dataset.slot]:b.textContent.trim();
      if(label)add(b,render(label));
    }
  }
  return {clue,desk,decorate};
})();
