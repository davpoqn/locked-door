// Two layers: the player's test specimen and marks earned at the scene.
// Touching a specimen never discovers a prop, records an answer or consumes a try.
window.G=window.G||{};
G.Studies186=(()=>{
  const scenes={
    '07.10.kami':['서쪽 해안 · 마주 선 표지','양쪽 표지를 옮겨 자리를 지킨 흔적을 대조하세요.','각 표지의 재료와 세워진 시기를 비교한 뒤 약도에 남기세요.','신','부처'],
    '12.8.letter':['절벽 · 필적 대조','쓴 사람을 골라 영수증의 글씨를 편지 위에 겹쳐 보세요.','검은 획과 붉은 획을 견주고 편지를 어떻게 할지 기록하세요.','쓴 사람','행동'],
    '17.0.who':['사무실 · 신원 조회','윗줄에서 신원을, 아래에서 남긴 물건을 짚어 보세요.','명함과 대답이 맞는지, 원래 이 방에 있던 물건인지 따져 보세요.','신원','물건'],
    '17.4.kimi':['하숙방 · 잔돈 셈','금액을 짚어 내고 받은 돈을 맞춰 보세요. 다시 짚으면 취소돼요.','남은 돈과 물건값을 확인하고 사람과 출처를 기록하세요.','사람','출처'],
    '12.0.placard':['벽장 · 열쇠 단면','열쇠를 짚어 입구와 끝 모양을 마주 놓으세요.','가운데와 테두리를 따로 비교한 뒤 한 개를 기록하세요.','열쇠'],
    '12.8.bar':['채광창 · 울림과 녹','창살의 위나 아래를 짚어 두드린 소리와 손끝의 감촉을 대조하세요.','창살과 높이를 각각 바꿀 수도 있어요.','창살','높이'],
    '14.8.trace':['다락 · 비스듬한 빛','빛을 옮겨 두 곳을 살피고 자국을 구분하세요.','구멍 둘레와 문 앞의 흔적을 따로 기록하세요.','구멍','문 앞'],
    '14.12.photo':['사진관 · 타원틀','틀을 옮겨 사진 속 머리와 턱선을 견주어 보세요.','얼굴과 촬영 시기를 각각 기록하세요.','얼굴','시기'],
    '14.13.eye':['층층대 · 등잔 아래','두 방석을 번갈아 짚어 계단에서 보이는 모습을 떠올려 보세요.','방석과 사람을 따로 정한 뒤 기록하세요.','방석','사람'],
    '14.17.seat':['객차 · 신문 구멍','좌석을 옮기며 구멍 너머의 시야와 문까지의 거리를 견주어 보세요.','앉아 본 곳의 풍경을 확인하고 자리를 기록하세요.','좌석'],
    '14.18.cut':['옥상 · 섬유 확대경','두 가지 견본을 번갈아 윈치에 남은 줄 끝과 맞대세요.','가닥마다 어디서 끝나는지 살펴보세요.','견본'],
    '14.19.yuseo':['안방 · 등잔 아래','등잔을 옮겨 손끝이 향한 쪽을 더듬어 보세요.','그림에서 한 곳을 짚거나 등잔을 옮긴 뒤 기록하세요.','등잔'],
    '15.4.why':['B읍 · 토요일의 간격','정일표를 밀어 네 주 동안 어떤 날에 표시가 생기는지 보세요.','날짜와 요일 중 어느 쪽이 반복되는지 살펴보세요.','정일표'],
    '15.7.shop':['전화번호부 · 주소 대조','번호부를 넘기며 주소를 영수증 인장과 맞대세요.','도장을 읽은 뒤 두 곳의 주소를 대조하세요.','번호부'],
    '15.10.where':['H역 · 오래된 기록','약도를 짚어 장소를 옮기며 편지와 사고 기록을 대조하세요.','어머니와 기차를 함께 설명할 장소를 기록하세요.','행선지'],
    '15.11.train':['개찰구 · 운행 대조','시각선을 밀어 역에 보고가 들어온 때와 열차 시각을 대조하세요.','열차의 방향과 대기 여부도 살펴보세요.','열차'],
    '19.7.statue':['미륵상 · 재의 단면','꾸러미와 마개를 바꿔 대며 빈자리의 윤곽을 살피세요.','기록의 진위와 빈자리의 물건을 따로 기록하세요.','사적기','물건'],
    '19.9.date':['연구실 · 두 신문','날짜를 옮겨 두 신문의 발행일과 방에 남은 흔적을 비교하세요.','오늘 날짜와 목소리의 출처를 따로 기록하세요.','오늘','목소리'],
  };
  const info=k=>scenes[k];
  // Stable stored option values keep pre-186 saves readable. The brand is
  // only printed after the player has actually examined the collected butt.
  function label(k,inv,value){
    if(k==='17.0.who'&&!inv?.includes('figaro')){
      if(value==='FIGARO 꽁초')return '외국 담배 꽁초';
      if(value==='시키시마 꽁초')return '국산 담배 꽁초';
    }
    return value;
  }
  const modeOf=(c,l)=>info(c.themeId.slice(0,2)+'.'+c.n+'.'+l.id)&&'study';
  function view({k,p,opt,seen,f,prior,inv,has,box,path,dot,text,at,seq,rail,scale,mod,clamp,
    gold,ink,paper,teal,dark,metal,record}){
    const names=info(k).slice(3),rows=names.map((_,i)=>opt(i));
    // Zero is a parked cursor, never option 0. A draft saved in an older
    // version remains in the notebook until the player explicitly replaces it.
    const pos=rows.map((r,i)=>p[i]>0&&p[i]<=r.length?p[i]-1:-1);
    const [a,b]=pos,A=Math.max(0,a),B=Math.max(0,b||0);
    const select=(i,j)=>{p[i]=clamp(j,rows[i].length-1)+1};
    const band=(x,n)=>clamp(Math.floor(x*n/320),n-1);
    const ring=(x,y,r)=>dot(x,y,r,'none',gold)+dot(x,y,r+3,'none','#e4c99377');
    const halo=(x,y,r)=>dot(x,y,r,'url(#i186glow)','none');
    const card=(x,y,w,h)=>box(x,y,w,h,'#efddb5','#a57c44');
    const etch=(x,y,t)=>text(x,y,t,15,ink);
    const shade='#754733';
    // Engraved linework, shared proportions, different crops. The sitter's
    // identity is never labelled or supplied to the drawing routine.
    const printFace=(braid=false)=>path('M-10 15L-23 24L23 24L9 15Z',ink,1,shade)+
      path('M-6 11L-6 18L0 24L6 18L6 11Z',ink,1,'#d5b287')+
      path('M-15 0Q-16 -20 0 -20Q17 -19 14 0Q13 11 2 16Q-2 18 -8 12Q-14 8 -15 0Z',ink,1.3,'#e5c997')+
      path('M-15 2Q-23 -11 -10 -20Q0 -26 11 -20Q21 -14 15 4Q11 -6 2 -14Q-3 -9 -13 -6Z',ink,1,ink)+
      path('M-11 -4q4 -3 8 -1M4 -5q4 -2 7 1M-10 -1q3 -2 6 0M4 -1q3 -2 6 0M0 0l-2 5h3M-4 9q4 1 8 0',ink,1.15)+
      dot(-7,-1,1,ink)+dot(7,-1,1,ink)+path('M-13 16l12 8l-6 -7M13 16L1 24l6 -7',paper,1.4)+
      (braid?seq(5,j=>at(15+j%2*2,3+j*5,path('M-3 -3l6 4l-4 4l-4 -4Z',shade,1,ink),j%2?35:-35)):'');
    let art='',status='',touch=(x,y)=>select(0,band(x,rows[0].length));
    const buttons=names.map((name,i)=>[name+' · '+(label(k,inv,rows[i][pos[i]])||'—'),()=>select(i,mod(pos[i]+1,rows[i].length))]);
    switch(k){
      case '07.10.kami': {
        const known=[[seen.shrineMemo,seen.eboshi||seen.shrineMemo,seen.hokora||seen.shrineMemo],
          [seen.jizo||seen.shrineMemo,seen.pedestal||seen.shrineMemo,seen.shrineMemo]];
        const sketches=[[path('M-29 4L0 -17L29 4H-29M-20 5V24H20V5',gold,2,shade),
          path('M-24 -13Q0 -8 24 -13M-20 -4H20M-14 -10L-17 23M14 -10L17 23',gold,4),
          path('M-21 3L0 -15L21 3H-21M-15 4V24H15V4',paper,2,shade)],
          [box(-24,18,48,10,shade)+path('M-16 17Q0 -39 16 17Z',gold,1,shade)+dot(0,-9,10,metal),
           box(-24,18,48,10,shade),box(-24,-19,48,46,shade)+box(-16,-14,32,35,ink)+dot(0,1,8,metal)]];
        const notes=[['메이지 연호','해묵은 이끼','새 못'],['닳은 얼굴','빈 받침','해마다 옮김']];
        art=seq(5,i=>path('M99 '+(40+i*8)+'q12 -6 24 0t24 0t24 0t24 0t24 0',teal))+
          seq(2,i=>at(54+i*212,47,(known[i][pos[i]]?sketches[i][pos[i]]:text(0,6,'?'))+
            text(0,53,known[i][pos[i]]?notes[i][pos[i]]:'—')))+
          (a>=0&&b>=0?path('M76 26H244',paper,1.4):'');
        touch=(x,y)=>{const i=x<160?0:1;select(i,band(x*2-i*320,3))};
        status='두 표지가 그 시절에도 같은 자리에 있었을까요?';break;
      }
      case '12.8.letter': {
        // Only compare letters present in both samples. No capital A in Euphrasie.
        const stroke=(loop,color)=>path(loop?'M0 9C29 0 15 -17 6 -4C-4 12 6 27 26 9Q39 0 41 -8':'M0 9C23 -3 9 -15 3 -4Q-8 19 26 14',color,2.4)+
          path(loop?'M55 -15Q46 14 57 14Q64 14 68 6M44 -3H65':'M55 -15V16M44 -3H65',color,2.4);
        const offset=clamp(p[2]||220,220,43);
        art=card(10,6,300,99)+path('M17 69H302M17 83H302','#bb9874')+
          etch(72,27,'편지')+etch(236,27,'영수증')+
          (seen.bush?at(43,58,stroke(true,ink)):etch(74,62,'?'))+
          (seen.bush&&a>=0&&a<2?at(offset,58,stroke(a===1,'#a84936')):etch(237,64,'—'))+
          text(160,99,a>=2?'비교할 서명이 없다':'끝 획과 세로획',15,ink);
        touch=x=>{p[2]=Math.round(clamp(x-30,220,43))};
        buttons.unshift(['겹쳐 보기',()=>{p[2]=p[2]===43?220:43}]);
        status='영수증의 글씨를 골라 편지 위에 밀어 보세요.';break;
      }
      case '17.0.who': {
        const lamp=(x,y,lit)=>dot(x,y,8,lit?metal:ink,gold)+(lit?halo(x,y,18):'');
        art=card(8,5,144,62)+etch(80,28,seen.card?'사회부 기자':'명함')+
          etch(80,51,seen.card?'사와다 신키치':'—')+box(170,5,142,62)+
          seq(5,j=>lamp(189+j*26,21,f.called&&j===1))+
          text(241,52,f.called?'명단에 없음':'전화 교환대')+
          (has('figaro')?at(72,79,box(0,0,172,25,paper)+box(14,0,97,25,metal)+etch(62,18,'FIGARO')+box(159,0,16,25,'#695748')):path('M42 90H278','#98794f'));
        touch=(x,y)=>select(y<65?0:1,band(x,3));
        status=[seen.ashtray?'성냥은 원래 이 방 물건':'',seen.shihainin?'지배인은 회사 사람을 안다':''].filter(Boolean).join(' / ')||'명함과 통화 내용을 대조하세요.';break;
      }
      case '17.4.kimi': {
        const checks=[seen.shichi,seen.bat,seen.bat,seen.coin||has('nisen')];
        const amounts=[10,7,1,2],selected=clamp(p[2],15);
        let total=0;
        art=seq(4,i=>{
          const x=40+i*80,on=checks[i]&&(selected&(1<<i));
          if(on)total+=(i?-1:1)*amounts[i];
          return dot(x,34,25,on?metal:dark)+text(x,40,checks[i]?amounts[i]+'전':'—',16,on?ink:paper)+
            text(x,80,['지불','값','잔돈','동전'][i]);
        })+text(160,104,'남는 돈 '+total+'전',16,gold);
        touch=x=>{const j=band(x,4);if(checks[j])p[2]=selected^(1<<j)};
        buttons.unshift(['셈해 보기',()=>{
          const next=checks.findIndex((known,j)=>known&&!(selected&(1<<j)));
          p[2]=next<0?0:selected|(1<<next);
        }]);
        status=!seen.shichi||!seen.bat?'두 책상과 전당표를 살펴보세요.':'첫 금액에서 오른쪽 금액들을 빼 보세요.';break;
      }
      case '12.0.placard': {
        const keys=has('leo_keys'),door=seen.placard||seen.placard0;
        const wards=n=>seq(n,j=>at(0,0,box(-3,-27,6,13,ink,ink,0),360*j/n));
        const profile=i=>i===0?box(-6,-20,12,40,metal):dot(0,0,23,metal)+wards(i===1?1:3)+dot(0,0,9,i===2?metal:dark);
        art=box(15,6,128,70,'#594637')+seq(4,i=>dot(26+i%2*106,16+Math.floor(i/2)*51,3,metal))+
          at(79,41,door?dot(0,0,27,dark)+wards(3)+dot(0,0,8,metal):text(0,5,'?'))+
          path('M151 41h17',paper,2)+at(232,41,keys&&a>=0?profile(a):ring(0,0,22))+
          seq(4,i=>box(3+i*80,81,74,27,i===a?metal:dark)+text(40+i*80,100,rows[0][i],16,i===a?ink:paper));
        status=!keys?'열쇠 꾸러미를 살펴보세요.':!door?'입구를 먼저 살펴보세요.':a<0?'왼쪽은 자물쇠의 입구예요.':['납작한 놋쇠 날','빈 대롱 · 홈 하나','막힌 대롱 · 홈 셋','빈 대롱 · 홈 셋'][a];break;
      }
      case '12.8.bar': {
        art=box(8,5,304,13,'#947e62')+box(8,93,304,14,'#6a5545')+
          seq(3,i=>at(53+i*107,0,box(-8,10,16,89,metal)+
          (f.feel?seq(9,j=>dot(j*7%18-9,95-j%4*3,1.8,shade,shade)):'')+
          (f.tap?seq(17,j=>{const h=(i===0?8:17)*Math.exp(-j/(i===0?3:11));return path('M'+(j*5-40)+' '+(56-h)+'v'+(2*h),teal,2)}):'')+
          (a===i&&b>=0?ring(0,23+b*63,17):'')));
        touch=(x,y)=>{select(0,band(x,3));select(1,y<56?0:1)};
        status=[f.tap&&a>=0?(a===0?'툭':'쨍……'):'두드린 소리 대조',f.feel&&b>=0?(b?'손끝에 녹이 묻는다':'돌에 깊이 박혔다'):'양 끝의 감촉 대조'].join(' · ');break;
      }
      case '14.8.trace': {
        const x=clamp(p[2]||85,285,35);
        art=box(7,7,306,96,'#513b2e')+seq(6,j=>path('M9 '+(13+j*16)+'h302','#322820'))+
          dot(66,52,10,dark)+box(286,24,21,57,ink)+halo(x,56,90)+
          (f.lit?seq(9,j=>{let u=30+(j*31)%93;return Math.abs(u-x)<65?dot(u,24+j*19%62,j%2?9:6,'#493731','#ad946b'):''})+
            seq(9,j=>path('M140 '+(37+j*5)+'l143 -5',x>140?'#dabb83':'#89674d',1.2)):'')+ring(x,55,35);
        touch=x=>{p[2]=Math.round(x)};
        buttons.unshift(['빛 옮기기',()=>{p[2]=x<145?223:66}]);
        status=f.lit?(x<145?'둥근 자국들이 서로 겹쳤다.':'가느다란 결이 나란히 드러났다.'):'먼지를 비스듬히 비춰 본 곳을 되짚으세요.';break;
      }
      case '14.12.photo': {
        const i=clamp(p[2],2),plates=[has('locket'),has('photo2'),f.wopen];
        const face=printFace(true);
        art=seq(3,j=>at(53+j*107,43,(j===1?card(-35,-37,70,74):dot(0,0,34,metal))+
          (plates[j]?dot(0,0,30,j===1?'#927655':'#654c39',ink)+at(0,-2,face,j===0?-10:0)+
            seq(14,k=>path('M-18 '+(k*3-20)+'h38','#edd5af36',.8))+
            (j===1?path('M-23 -28l14 3l5 9M27 22l-5 7','#e8d6b7',1.2):''):text(0,6,'?',18,ink))+
          (j===i?ring(0,0,36):'')+text(0,59,['로켓','명함판','시계'][j])));
        touch=x=>{p[2]=band(x,3)};
        buttons.unshift(['틀 옮기기',()=>{p[2]=(i+1)%3}]);
        status=!plates[i]?'틀에 넣을 사진을 살펴보세요.':['머리 뒤로 길게 내린 땋은 머리','빛바랜 인화지 · 평양 사진관','타원으로 오려 낸 인화지'][i];break;
      }
      case '14.13.eye': {
        const portrait=i=>path('M-32 35Q0 -3 32 35Z',gold,1,shade)+
          (i===0?printFace()+path('M-6 7q3 -2 6 0q3 -2 6 0M-4 14l4 5l4 -5',ink,1.8):
            dot(0,-1,18,ink,shade)+path('M-10 16Q0 24 10 16M-13 2Q-18 -13 -2 -15M-9 4Q-12 -10 1 -15',shade,1));
        art=box(5,5,310,102)+seq(2,i=>at(83+154*i,41,box(-50,38,100,13,'#814e36')+
          (f.sat?portrait(i):text(0,9,'?'))+(a===i?ring(0,6,40):'')))+path('M160 7v98')+halo(160,48,42);
        status=!f.sat?'맨 위 칸에서 본 시야를 대조하세요.':a<0?'왼쪽은 창 쪽, 오른쪽은 계단 쪽이에요.':(a?'뒤통수와 어깨':'입술에 비친 등불')+(seen.table?' · 창 쪽에 합죽선과 곰방대':'');break;
      }
      case '14.17.seat': {
        const tried=[f.s1,f.s2,f.s3],points=[[30,79],[78,79],[140,49]];
        art=box(8,6,163,100,'#453732')+seq(3,i=>box(15+i*55,13,45,16,teal)+box(15+i*55,68,45,25,'#643935'))+
          seq(3,i=>at(...points[i],dot(0,0,10,i===a?metal:dark)+text(0,5,i+1,14,i===a?ink:paper)))+
          card(184,6,127,100)+seq(9,j=>path('M191 '+(15+j*10)+'h113','#a48c65',2))+
          dot(247,56,40,dark,ink)+(tried[a]?(a===2?dot(246,46,23,'#bb895a')+path('M220 82q25 -26 51 0',gold,6):
            box(227,26,39,62,shade)+box(231,31,31,32,'#89a9ab')+path('M236 76h5',gold,3)+
            (a===0?box(212,40,44,39,'#623d2e')+box(219,56,54,28,'#48322d'):'')):text(247,62,'?',19));
        touch=(x,y)=>{if(x<=180)select(0,points.map(([u,v],i)=>[Math.hypot(x-u,y-v),i]).sort((r,s)=>r[0]-s[0])[0][1])};
        status=a<0?'왼쪽 약도에서 좌석을 짚어 보세요.':tried[a]?['겹친 등받이가 앞을 가린다.','멀리 유리문이 보인다.','사람과 바로 눈이 마주친다.'][a]:'이 자리에는 아직 앉아 보지 않았어요.';break;
      }
      case '14.18.cut': {
        const rope=(x,y,fray)=>at(x,y,seq(10,j=>{
          const stop=fray?72+j*31%49:101+(j%2);
          return path('M0 '+(j*4)+'Q42 '+(j*4-5)+' '+stop+' '+(j*4+(fray?(j-5)*2:0)),j%2?'#ad844e':'#ebd29b',3);
        })+seq(5,j=>path('M'+(j*13)+' 1l13 34','#896b45',2)));
        art=box(6,5,149,100)+box(165,5,149,100)+text(80,26,'윈치')+text(240,26,'견본')+
          (seen.winch?rope(19,46,false):text(81,65,'?'))+(a>=0?rope(179,46,a===0):text(240,65,'?'))+
          ring(120,64,29)+(a>=0?ring(280,64,29):'');
        status=a<0?'왼쪽을 누르면 견본 하나, 오른쪽을 누르면 다른 하나가 놓여요.':a?'가닥 끝이 한 선에 모인 견본':'가닥마다 길이가 다른 견본';break;
      }
      case '14.19.yuseo': {
        const x=53+A*107;
        art=box(8,7,304,97,'#3e2f23')+box(15,32,77,53,'#a67c45')+seq(11,j=>path('M'+(22+j*6)+' 35v47','#775636',2))+
          box(122,30,75,54,shade)+box(127,34,65,24,'#643b26')+dot(160,59,5,metal)+
          box(230,31,67,53,'#706254')+path('M242 82V66a21 21 0 0 1 42 0V82Z',ink,1,dark)+
          (a>=0?halo(x,57,65)+ring(x,57,37):'')+
          (f.in?path('M106 22q-16 7 -27 15l7 -1l-12 8',paper,3)+path('M36 83l-12 -9v9Z',gold,1,paper):'');
        status=f.in?'손끝 너머 한 귀퉁이가 들렸다.':'안방 문을 열고 손짓을 살펴보세요.';break;
      }
      case '15.4.why': {
        // Four weeks, Monday to Sunday. First cell is 5 February 1934.
        const days=[0,1,2,3,4,5,6],marked=(day,j)=>[j===6,day===1||day===15,day%10===7,day%10===5,day%5===1,false,j===5][a];
        art=card(8,3,304,87)+days.map(j=>etch(39+j*40,21,'월화수목금토일'[j])).join('')+
          seq(4,i=>seq(7,j=>{
            const day=(i*7+j+4)%28+1,x=39+40*j,y=31+i*16;
            return (seen.sched1&&marked(day,j)?box(x-13,y-6,26,13,'#7a372b','none'):dot(x,y,2,'#ab9e7e','none'))+
              (seen.note&&j===6?dot(x,y,7,'none',shade):'');
          }))+rail(A,6);
        status=seen.sched1&&a>=0?['매주 일요일','매달 1일과 15일','끝자리가 7인 날','끝자리가 5인 날','1일부터 닷새마다','아직 서지 않는 장','매주 토요일 오후'][a]:'2월 5일부터 네 주 동안의 정일표';break;
      }
      case '15.7.shop': {
        const receipt=seen.receipt||seen.ledger;
        art=card(7,7,141,98)+etch(78,30,'화환 대금')+
          (receipt?at(77,66,box(-55,-20,110,40,'none','#a24232')+box(-50,-16,100,32,'none','#a24232')+text(0,5,'기관고 뒤',16,'#9d382b'),-6):etch(78,70,'—'))+
          seq(3,i=>box(162+i*5,13-i*3,133,91,'#e1cea5',ink))+
          (seen.phone1&&a>=0?etch(238,39,rows[0][a])+path('M184 52h111',shade)+etch(238,79,['기관고 뒤','역 앞','혼마치'][a]):etch(238,57,'번호부'));
        status=receipt?'영수증에서 읽은 주소와 대조하세요.':'전화번호부만으로는 거래처를 알기 어려워요.';break;
      }
      case '15.10.where': {
        art=path('M8 78H312M8 91H312',gold,2)+seq(31,j=>path('M'+(9+j*10)+' 75v19',teal,2))+
          path('M19 102V40H86V102',metal,8)+seq(3,j=>box(125+j*26,38,17,26,'#617069'))+
          box(217,55,90,18,'#956e45')+box(233,28,54,27,shade)+path('M226 28l37 -20l31 20Z',gold,1,ink)+
          (a>=0?ring(53+107*a,56,40):'');
        status=[has('rubbing')?'편지 · 어머니가 계신 곳으로':'',prior.ledger?'사고 기록 · 쇼와 6년 가을, H역 서쪽':'',seen.butsudan?'위패 · 쇼와 6년 10월':''].filter(Boolean).join(' / ')||'편지지에 남은 눌린 자국을 되짚어 보세요.';break;
      }
      case '15.11.train': {
        const known=[seen.window||seen.table,prior.diagram||prior.runlog,seen.window||seen.table,seen.table];
        const xs=[26,126,174,270];
        art=path('M10 53H310M10 62H310',paper,1.5)+seq(30,j=>path('M'+(14+j*10)+' 50v15','#966d46',2))+
          (seen.window?path('M139 72V87','#e9906f',2)+text(139,108,'보고 5:35',15,'#ffd9af'):'')+
          seq(4,j=>at(xs[j],0,box(-21,38,42,26,j===a?metal:dark)+seq(2,i=>dot(i*23-11,65,5))+
            text(0,28,known[j]?['4:52','5:30','5:48','6:24'][j]:'—',15)+text(0,56,j+1,15,j===a?ink:paper)));
        touch=x=>select(0,xs.map((u,i)=>[Math.abs(x-u),i]).sort((r,s)=>r[0]-s[0])[0][1]);
        status=[a===0&&seen.window?'도착 · 이상 없음':a===1&&known[1]?'상행 화물 · H역 도착':a===2&&seen.window?'하행 · 대기':a===3&&seen.table?'상행 · 출발 예정':'시각은 확인한 기록에만 표시돼요.',seen.ekiin?'역무원 · 상행선':''].filter(Boolean).join(' / ');break;
      }
      case '19.7.statue': {
        const open=f.neck;
        art=box(6,5,145,101,'#4a3930')+box(169,5,145,101)+
          (open?seq(65,i=>dot(19+i*37%117,14+i*13%85,3,'#afa18f','#71685a'))+box(58,15,39,83,dark,teal,12):text(78,62,'?'))+
          (b===0?box(196,29,89,56,'#b1a18a',gold,14):b===1?box(223,15,39,83,'#b0a17c',gold,12)+path('M223 44h38M223 73h38',ink,3):
           b===2?box(209,34,65,47,shade,gold,14):text(241,62,'?'));
        touch=x=>select(1,band(x,3));
        status=open?'재 속에 금실이 보이지 않는다.':'목과 옷깃 사이의 이음매를 살펴보세요.';break;
      }
      case '19.9.date': {
        art=seq(2,j=>at(80+160*j,35,card(-72,-29,144,58)+path('M-62 0H62',ink)+
          etch(0,-8,j?'포장지':'호외')+etch(0,21,seen.hikaku?(j?'11월 19일':'10월 20일'):'—')))+
          seq(3,i=>box(4+106*i,73,100,34,i===a?metal:dark)+text(54+106*i,95,rows[0][i],15,i===a?ink:paper));
        status=[seen.cal?'일력 · 10월 19일':'',seen.yuka?'방금 난 발자국 한 줄':'',seen.yuigon?'유언장 · 마른 잉크':''].filter(Boolean).join(' / ')||'발행일과 방에 남은 흔적을 함께 살펴보세요.';break;
      }
    }
    const complete=pos.every(i=>i>=0);
    buttons.push(['가설 기록',complete?()=>record(rows.map((r,i)=>[i,r[pos[i]]])):null,true]);
    return {art,status,buttons,touch};
  }
  return {info,modeOf,view,label};
})();
