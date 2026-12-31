// Six case books. The models can inspect a recorded observation and a draft.
// They never read a solution. The only verdict is still in G.Locks.open.
window.G=window.G||{};
G.Wave2Puzzles=(()=>{
  const pages={
    '05.2.habits':['아침의 옷매무새','서두른 흔적과 공들인 흔적, 평소 습관을 나눠요.','wardrobe',
      '손보기 전 차림을 묶어 아래에 도장을 찍어요.','단정함과 익숙함은 같은 뜻일까요?','서두른 옷차림에 공들인 부분이 섞여 있다.'],
    '05.4.returned':['마틴의 기억','귀가 습관은 같았나요? 마틴의 시야도 짚어요.','habits',
      '평소와 같은 행동끼리 묶고 다른 행동도 모아요.','직접 본 것과 늘 그랬던 일을 나눠요.','익숙한 행동만으로 얼굴까지 확인할 수는 없다.'],
    '05.7.impostor':['벌어진 갑피','구두와 방 안의 흔적으로 귀가한 사람을 가려요.','leather',
      '발 너비와 밑창을 맞추고 그릇과 재킷을 살펴요.','발을 빼면 벌어진 틈이 어떻게 될까요?','자갈의 빛깔과 가죽의 틈이 이어졌다.'],
    '05.12.reread':['원고의 여백','반박된 말과 아직 근거가 없는 말을 구별해요.','reread',
      '주장을 묶어 세 도장 중 하나를 찍어요.','근거가 빈 곳과 반박된 곳을 구별해요.','위장의 증거로 방아쇠를 당긴 손까지 밝혀지진 않는다.'],
    '05.16.final':['식탁의 냅킨','열두 행동을 실제로 한 사람은 누구일까요?','napkin',
      '같은 사람의 행동을 묶은 뒤 아래 이름을 눌러요.','물건을 가진 사람과 쓴 사람이 같은가요?','덫을 놓은 손과 위장한 손 사이에 한 사람이 더 있었다.'],
    '06.2.door4':['문을 닫은 뒤','모틀레이크가 나간 문은 다시 열릴까요?','keyring',
      '고리와 큰 열쇠를 맞춰요.','고리를 묶어 둔 평소와 오늘 새벽이 같았나요? 젖은 우산도 살펴요.','걸쇠만 풀리고 큰 빗장은 버틴다. 이모와 나 외에 한 사람이 남았다.'],
    '06.6.board':['배심원의 증거판','주장마다 어긋난 흔적을 짝지어요.','board',
      '같은 흔적을 또 써도 돼요.','그 주장이 맞다면 어디에 어떤 자국이 남을까요? 목격자의 자리에서도 보였을까요?','여섯 투고에 줄이 그어진다. 일곱째 투고는 아직 남았다.'],
    '06.11.door':['법정의 문틀','문을 부수기 전 누가 들어갔을까요?','trial',
      '열쇠와 나사, 창을 맞춰요.','나사가 뽑힌 때와 창을 연 때를 구별해요. 차를 마신 사람과 늦잠을 잔 사람은 같았나요?','안쪽의 열쇠와 휜 나사, 두 창의 걸쇠가 같은 시간을 가리킨다. 문을 부수기 전이다.'],
    '09.1.rebut':['총성 사이','총성의 간격과 당시 상황은?','shots',
      '재연 시간과 쏜 자리를 짚고 문과 불, 자세를 맞춰요.','재연의 시작과 끝은 어느 동작이었나요? 잠옷의 자국과 베개도 견줘요.','체스터의 걸음으로 두 총성 사이가 채워졌다. 열쇠와 불빛은 손님을 맞은 흔적이다.'],
    '09.9.pages':['그로스의 책갈피','네 사건과 수법이 같은 책의 쪽수는?','indexer',
      '쪽수가 두 자리면 앞에 0을 붙여요.','책에 같은 물건이 나와도 쓰인 방법까지 같을까요?','쪽수가 맞물리자 별개의 사건들이 한 권에서 빌려 온 수법으로 이어졌다.'],
    '10.8.truth':['젖은 제복','창에 보인 것과 제복에 싼 것은 같았을까요?','jacket',
      '두 모습을 잇고 두 소리와 액체, 뛰어든 이를 짚어요.','계단에서 두 팔이 무엇을 감쌌는지 떠올려요.','가자마가 안고 간 것과 바다로 뛰어든 사람이 갈렸다. 두 소리가 한 사건이 됐다.'],
    '15.0.where':['검표원의 펀치','노인의 차표와 보따리는 어떤 여정을 말해 주나요?','ticketPunch',
      '출발역과 도착역을 잇고, 짐에서 짐작한 용무를 고르세요.','표의 ‘발’과 ‘행’을 구별하고, 해마다 챙긴 짐을 떠올려요.','차표의 행선지에 흰 초와 선향을 챙긴 이유가 더해졌다.'],
    '15.2.what':['재 구덩이의 표본','어떤 짐승을 어느 구간에서 쳤을까요?','hair',
      '발굽의 갈래와 털빛을 맞춘 뒤, 선로공이 본 곳을 짚으세요.','털끝과 발굽 중 무엇을 세었나요? 선로공의 위치도 확인하세요.','재에 남은 털과 선로공이 본 발굽이 한 짐승을 가리켰다.'],
    '15.4.why':['정일표의 바퀴','네 번의 도난 날짜와 모두 겹치는 행사는 무엇인가요?','market',
      '정일표에서 행사를 하나 골라 2월의 첫 날짜와 간격을 맞추세요.','달이 바뀌면 날짜가 다시 시작되는 행사도 있어요.','달이 바뀌어도 네 날짜가 모두 겹친다. 그날 읍에 올 이유가 있었다.'],
    '15.7.fruit':['식물지의 표본','미끼의 열매는 어떤 나무에서 나며 어디에 쓰이나요?','pod',
      '확대경으로 본 갈래와 끝을 맞추고 도감에서 쓰임을 찾으세요.','갈래 수가 같아도 끝이 다릅니다. 냄새도 비교하세요.','갈고리처럼 휜 끝과 가루향 냄새가 장례용 가지와 이어졌다.'],
    '15.7.shop':['번진 영수증','화환 영수증에 도장을 찍은 집은 어디인가요?','seal',
      '도장의 위아래 주소를 맞춰 번호부에서 상호를 찾으세요.','역 이름과 도시 이름은 한 글자 차이예요. 번지지 않은 행을 보세요.','번진 상호 대신 도장의 주소로 장의사를 찾았다.'],
    '15.8.flowers':['꽃표와 고깔','주인은 어디서 언제 꽃을 사 오나요?','hothouse',
      '꽃표의 지붕과 포장지의 요일을 짚고, 증언에 맞춰 해를 옮기세요.','포장을 푼 때와 사 온 때를 구별하세요.','유리 지붕이 그려진 꽃표와 장이 끝날 때의 증언이 맞아떨어졌다.'],
    '15.9.mood':['빈 영수증 자리','도요는 누구를 기다렸고 언제 들떴다 풀이 죽었나요?','receipt',
      '두 날짜를 영수증에 맞춘 뒤, 도요가 기다린 기관사를 짚으세요.','수소문한 날과 영수증이 끊긴 날을 구별하세요.','기관사가 꽃을 사러 오지 않은 날부터 도요의 웃음이 멎었다.'],
    '15.10.where':['화환의 자리','편지의 ‘어머니가 계신 곳’은 어디인가요?','wreath',
      '위패 뒷면의 연월을 맞추고, 첫 화환 기록에 따라 자리를 짚으세요.','묘소와 사고 장소 중 어느 곳이 편지의 부탁과 이어지나요?','위패의 날짜와 첫 화환 기록이 겹친다. 편지가 가리킨 선로를 찾았다.'],
    '17.0.who':['놋쇠 재떨이','전화로 확인한 신사의 정체와 그가 남긴 흔적은 무엇인가요?','ash',
      '지배인의 꽁초만 재떨이에서 빼고, 전화로 확인한 신분을 고르세요.','처음부터 방에 있던 사람의 물부리 모양을 보세요.','지배인의 담배를 빼니 전화로 신분이 탄로 난 손님의 꽁초가 남았다.'],
    '17.2.report':['비어 있던 응접실','응접실이 빈 사이, 돈을 어디에 넣고 어떤 차림으로 나왔나요?','lunch',
      '시작 시각과 소요 시간을 맞추고, 돈을 숨긴 곳과 나갈 때의 옷을 짚으세요.','남은 옷의 안감과 가방 속 띠지는 어디에 있었나요?','반 시간의 공백에 가방 속 띠지와 안감의 숨은 주머니가 이어졌다.'],
    '17.2.yado':['마쓰바야 숙박부','어느 방 손님이 무엇을 건드리지 말라고 했나요?','inn',
      '숙박부로 묵은 밤과 짐을 맞추고, 하녀의 말로 수색할 곳을 짚으세요.','같은 날 도착한 두 손님의 짐과 담배를 구별하세요.','숙박부로 방을 좁혔다. 봄인데도 재를 갈지 말라던 부탁이 마음에 걸린다.'],
    '17.3.up':['사다리 옆 못','내가 돌아오기 직전, 누가 위층에 들렀다 어디로 갔을까요?','hooks',
      '윗줄에서 비어 있는 못을, 아랫줄에서 사라진 물건을 짚으세요.','안주인이 세웠을 손님인지 살펴보고 못 아래의 빈자리도 보세요.','빈 수건걸이와 사라진 비누 상자가 같은 행선지를 가리킨다.'],
    '17.8.name':['활판소 주문장','누구의 주문으로 찾으러 왔고 셈은 어떻게 하나요?','invoice',
      '이번 주문의 수량과 지난달의 결제 방식을 맞추고 상호를 고르세요.','받으러 온 점원의 이름과 장부의 주문 명의를 구별하세요.','두 꾸러미의 장수와 거래 방식이 장부에 맞자 주인이 손을 내저었다.'],
    '05.0.wire':['서부선 야간표','마중 시간에 맞춰 역에 닿을 열차는 무엇인가요?','western',
      '열차를 고르면 도착 시각이 찍혀요.',
      '출발을 놓치지는 않았나요? 지선이 다니는 요일과 역에서 걸리는 시간을 견줘요.','전보에 도착 시각이 찍혔다.'],
    '05.5.exit':['층계참에서','계단 소리와 두 문의 잠금을 따지면 출구는 어디일까요?','stair',
      '건너뛸 단을 짚어요. 바로 옆을 짚으면 자리가 바뀌어요.',
      '조용한 단을 찾고 마틴이 아침에 확인한 문과 창을 떠올려요.','밤새 울리지 않은 계단 너머로 출구가 좁혀졌다.'],
    '05.6.loan':['가죽 지갑','메이블이 남겨 둔 돈을 빼면 얼마를 건넸나요?','purse',
      '건넨 돈은 오른쪽으로, 돌려놓을 돈은 왼쪽으로 밀어요.',
      '가계부의 헌금과 지금 지갑에 남은 돈을 구별하세요.','은화가 남은 이유와 빌린 돈이 맞아떨어졌다.'],
    '06.10.dark':['어두워진 홀','누가 불을 끄고 톰은 어디로 갔나요?','gas',
      '꼭지와 출구를 짚어요.',
      '한 손이 움직인 거리와 꺼진 불의 수를 견줘요. 문턱의 흙은 어느 쪽으로 이어졌나요?','불 하나 남지 않은 홀에서 문턱의 흙이 톰의 길을 일러 준다.'],
    '09.2.ada1':['에이다의 방','쓰러진 곳에서 어디로 달아났다고 했나요?','witness',
      '두 곳을 잇고 쏜 거리와 점등 시점을 짚어요.',
      '거울에 비친 위치와 옷감의 그을음을 견줘요. 불빛을 처음 본 사람은 누구죠?','이 진술대로라면 어둠 속에 다가간 사람이 총을 쏜 뒤 불까지 켜야 한다.'],
    '10.5.ledger':['선반 아래','두 줄을 언제 잘랐고 어떤 토막이 남았나요?','spliceRope',
      '끝의 먼지를 견줘 번호표를 줄에 붙여요.',
      '길이와 굵기가 같아도 본래 끝이 남았는지 살펴요.','길이와 끝매듭이 두 줄의 짝을 가렸다. 잘린 면에도 먼지가 내려앉았다.'],
    '10.6.tsurube':['등탑 단면','어느 쪽이 내려가고 누가 남았나요?','hoist',
      '저울을 맞춘 뒤 빛과 소리를 이어요.',
      '추가 처음 멈춘 높이와 끈을 풀었을 때의 높이를 비교해요.','빛이 꺼졌을 때 추는 아직 떠 있었다. 끈이 풀려야 바닥에 닿는다.'],
    '15.4.days':['순찰부와 달력','사고가 난 아침과 그 전날 밤은 각각 무슨 요일인가요?','patrol',
      '수첩에서 사고일을 하나 골라 달력에 짚고, 도난일도 짚으세요.',
      '수첩에는 아침을 적었어요. 밤을 앞뒤 어느 쪽에 놓았나요?','도난 다음 날 아침, 같은 간격으로 사고가 되풀이됐다.'],
    '15.11.train':['육교 통과표','무사 확인부터 사고 보고까지, 어느 열차만 지나갔나요?','viaduct',
      '위 눈금은 무사 확인, 아래 눈금은 보고 시각에 맞추세요.',
      '예정대로 출발하지 못한 열차를 창구 기록에서 확인하세요.','안전이 확인된 열차와 대기 중인 열차 사이에 화물 한 대가 남았다.'],
    '17.7.henso':['야시장의 거울','점원으로 보이려면 무엇을 입고 얼굴은 어떻게 바꿀까요?','tailor',
      '옷과 변장을 맞추고 보자기 값까지 뺀 거스름돈을 표시하세요.',
      '신문에 실린 변장인지, 이 동네 점원의 옷차림인지 나눠 보세요.','신문 속 도둑과 다른 인상이 거울에 비쳤다. 보자기 값까지 셈이 맞는다.'],
    '05.3.route':['헛간까지','총성은 어디서 났고 시신은 어느 길로 옮겼나요?','garden',
      '창에서 소리 쪽으로 끌고 문부터 헛간까지 이어요.',
      '열린 창에 닿는 소리와 짓밟힌 풀의 폭을 함께 살펴요.','누군가 지나간 길과 다툰 자리가 갈라졌다.'],
    '05.14.third':['그린의 거리','손목과 총구의 거리로 그린에 있던 사람을 가려요.','span',
      '총구를 밀어 거리를 재고 차에서 안 보일 곳을 짚어요.',
      '손목을 움켜쥔 순간과 발사 순간이 꼭 같아야 할까요? 차에서 보이는 곳도 살펴요.','손목의 멍과 거리가 사건을 두 순간으로 나눴다.'],
    '06.5.sorted':['달라진 방','어느 때 어떤 물건이 달라졌나요?','rewind',
      '그대로면 맨 처음에 놓아요.',
      '부서진 조각과 창 안팎의 습기를 살펴요. 화로의 그을음과 장화 자국은 어느 쪽이 위였나요?','우리 손과 경찰이 남긴 흔적을 걷어 내니 밤새 그대로인 곳이 둘 남는다.'],
    '05.8.balcony':['문 너머','두 사람의 시야와 창의 손자국으로 출구를 찾아요.','hinge',
      '침대에서 보일 가구를 짚고 아침처럼 문을 열어요.',
      '베개에서 보는 밤과 복도에서 들어오는 아침은 시선이 달라요. 창의 흔적도 대조해요.','문 하나가 두 시야를 갈랐다.'],
    '06.3.shut':['잠긴 문','열쇠와 빗장은 둘 다 걸렸나요?','latch',
      '판자 위아래도 눌러 봐요.',
      '휘는 곳만으로 열쇠가 꽂힌 쪽을 알 수 있을까요? 촛불을 댄 구멍과 옆방 벽을 떠올려요.','위는 버티고 아래만 휜다. 거실 벽에도 문은 없다.'],
    '06.4.win':['창턱까지','창턱까지 닿을까요? 발판도 살펴요.','reach',
      '벽돌 줄 수로 높이를 맞춰요.',
      '홈통에서 창까지 손이 닿을까요? 더 긴 사다리를 댔다면 보도에는 무엇이 남을까요?','짧은 사다리는 창에 못 미친다. 긴 사다리를 세웠다면 그을음에 자국이 남았을 것이다.'],
    '09.5.inside':['눈 위의 길','덧신이 도착한 때와 숨긴 곳은?','snow',
      '문을 짚고 자국을 따라 안팎을 가려요.',
      '자국이 시작된 곳과 계단을 오른 방향을 견줘요.','걸쇠 소리가 숨긴 곳을 짚었다. 대문에서 이어지지 않는 길은 집 안에서 시작됐다.'],
    '09.6.device':['장미 패널','렉스가 다가가자 왜 아래층에 소리가 났나요?','mantel',
      '판을 당겨 소리가 간 길을 짚어요.',
      '손끝이 닿는 곳과 소리가 통할 빈 곳을 따로 따라가요.','판을 여는 힘이 끈을 당겼다. 통로가 소리를 아래층으로 보냈다.'],
    '10.1.roster':['불이 꺼진 때','유리가 깨질 때 여섯 사람은 어디에 있었을까요?','post',
      '건물마다 증언한 사람들의 명패를 놓아요.',
      '자기 자리와 남이 대신 말해 준 자리를 구별해요.','같은 지붕 아래 있던 두 사람 중 한 사람만 그때 일을 말했다.'],
    '10.3.memo':['유리 아래','상처와 로프에 쓰인 도구는 같나요?','layers',
      '바닥부터 쌓아 신음의 주인을 찾아요.',
      '파편과 함께 들리는 얼룩은 어느 쪽인가요? 날의 흠도 견줘요.','유리가 피를 덮은 뒤에도 신음이 났다. 등실에는 다른 사람이 있었다.'],
    '15.3.route':['끊긴 짚새끼','짚의 두 끝을 이으면 돼지는 어디에 놓이나요?','twine',
      '매듭과 눌린 자국을 이은 뒤, 고리를 선로에 놓으세요.',
      '짚이 걸릴 턱이 있나요? 줄이 휘어야 닿는 곳도 살펴보세요.','매듭에서 못 자국까지 줄을 당기자 한쪽 선로만 가로질렀다.'],
    '15.8.match':['두 전병','가게의 전병과 미끼에는 무엇이 다르게 붙어 있나요?','wafer',
      '전병을 포개 얼룩과 열매를 비교한 뒤, 약연의 가루를 짚으세요.',
      '열매가 반죽 속에 있나요? 약연에 남은 잎도 비벼 보세요.','반죽은 같아도 열매는 가게의 전병에 없다. 미끼에 따로 붙인 것이다.'],
    '17.4.count':['쉼표 사이','쉼표로 나눈 묶음은 몇 개이며 어떤 순서가 반복되나요?','script',
      '글자 종류를 모으고, 쉼표 사이 묶음 수와 글자의 차례를 기록하세요.',
      '글자가 빠진 묶음에서도 앞뒤 순서가 바뀌는지 보세요.','빠진 글자는 달라도 차례는 같다. 글자마다 자리가 정해진 셈이다.'],
    '17.5.route':['담뱃값','담뱃값을 치른 돈과 옥중 쪽지의 경로를 설명할 수 있나요?','change',
      '동전을 위로 밀어 값을 치른 뒤, 거스름돈과 쪽지의 경로를 맞추세요.',
      '셈이 맞아도 쪽지의 출처는 아직 가설이에요. 체포 전 행적을 보세요.','거스름돈의 셈은 맞는다. 쪽지를 누가 건넸는지는 여전히 추측이다.']
  };
  const key=(c,L)=>(c?.themeId||'').slice(0,2)+'.'+c?.n+'.'+L.id;
  const page=(c,L)=>pages[key(c,L)];
  const esc=v=>G.UI.esc(String(v));
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink='#352b24',blue='#174d50',teal='#3d7470',copper='#984525',parchment='#fff1cf',gold='#d39743';
  const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const dot=(x,y,r=4,f=copper,s=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
  const rect=(x,y,w,h,f=parchment,s=ink,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'"/>';
  const line=(d,s=ink,w=2,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const word=(x,y,v,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="700" fill="'+c+'">'+esc(v)+'</text>';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const nearest=(points,x,y)=>points.reduce((a,p,i)=>{
    const d=Math.hypot(x-p[0],y-p[1]);return d<a.d?{d,i}:a;
  },{d:Infinity,i:-1});
  const button=(id,v,cls='',extra='')=>'<button type="button" data-wp="'+id+'" class="'+cls+'" '+extra+'>'+v+'</button>';
  const html=()=>G.WavePuzzles.html();
  function blocked(k,st){
    const seen=(...names)=>names.some(id=>st.seen?.[id]),f=st.flags||{};
    switch(k){
      case 'wardrobe':return !seen('collar','shoes','jacket','waist','stock')&&'방에서 옷매무새를 먼저 살펴요.';
      case 'habits':return !seen('martin','coat','decanter')&&'마틴에게 밤에 본 일을 물어보세요.';
      case 'leather':return !seen('shoes')&&!f['shoe.mag']&&'선반의 야회용 구두를 꺼내 살펴요.';
      case 'reread':return !seen('mabel','esc','will')&&'메이블을 만나 서류를 살펴요.';
      case 'napkin':return !seen('cupples','usual','trolley')&&'식탁에서 컵플스의 말을 들어요.';
      case 'keyring':return !seen('sdoor','pegs')&&'현관의 잠금장치와 열쇠를 먼저 살펴요.';
      case 'board':return !seen('board','plan','coroner')&&'투고 글이 붙은 판을 확인해요.';
      case 'trial':return !seen('exN','ctable','wbox','exW')&&'증거물 판에서 문틀을 확인해요.';
      case 'shots':return !f.reenact&&'마크햄과 체스터의 걸음을 재어 봐요.';
      case 'indexer':return !seen('buhl','cook','chair')&&'방에 놓인 연표와 책갈피를 살펴요.';
      case 'jacket':return !seen('mita','babyfuton','jacket')&&'관사에 남은 제복과 이불을 먼저 살펴요.';
      case 'ticketPunch':return !seen('ticket','oldman')&&!f.untied&&'승차권과 노인의 짐을 살펴요.';
      case 'hair':return !f.report&&!seen('phone1')&&'기관고 전화에 들어온 보고를 들어요.';
      case 'market':return !seen('sched1')&&!f.days&&'달력과 수첩에서 사고일을 짚어요.';
      case 'pod':return !seen('book','sprig')&&'책갈피가 꽂힌 식물지를 살펴요.';
      case 'seal':return !seen('receipt','ledger')&&!st.inv?.includes('receipts')&&'영수증에 남은 주소를 살펴요.';
      case 'hothouse':return !seen('wrap','tub')&&!f.match&&'꽃표와 포장을 살펴요.';
      case 'receipt':return !seen('table1','ledger')&&!f.link&&'온실에서 영수증과 탐문 메모를 견줘요.';
      case 'wreath':return !st.inv?.includes('rubbing')&&'연필로 편지지를 문질러요.';
      case 'ash':return !seen('ashtray')&&!st.inv?.includes('figaro')&&'탁상 재떨이를 살펴요.';
      case 'lunch':return !f.otoshi&&!seen('kaban')&&'여관에서 가방과 옷을 대조해요.';
      case 'inn':return !st.inv?.includes('yado')&&'지배인에게 숙박부를 부탁해요.';
      case 'hooks':return !seen('stairs','okami')&&'계단 옆 못과 안주인의 말을 대조해요.';
      case 'invoice':return !seen('chumon','choba')&&'계산대에서 주문 장부를 먼저 펼쳐요.';
      case 'western':return !f['brad.open']&&'서부선 시간표를 먼저 펼쳐 보세요.';
      case 'stair':return !f['creak.test']&&'계단을 걸으며 어느 단에서 소리가 나는지 살펴요.';
      case 'purse':return !f['esc.open']&&'책상 경사판을 열어 가계부를 살펴요.';
      case 'gas':return !f['lit.again']&&'연단에서 불이 다시 켜질 때까지 지켜보세요.';
      case 'witness':return !st.inv?.includes('stmt')&&'침대에서 간밤의 일을 들어요.';
      case 'spliceRope':return !seen('scraps')&&'선반 밑 상자에서 자투리의 번호표를 확인하세요.';
      case 'hoist':return !seen('model')&&'탁자 위 모형을 살펴요.';
      case 'patrol':return !seen('note')&&'수첩에 적힌 날짜를 확인해요.';
      case 'viaduct':return !seen('window')&&'매표 창구에서 운행 소식을 들어요.';
      case 'tailor':return !seen('kinba')&&'거리의 노점에서 변장 도구 값을 확인해요.';
      case 'garden':return !seen('gate','rhodo','grass','shed','drive')&&'정원에서 사람이 지나간 자리를 살펴보세요.';
      case 'span':return !seen('gun','green','hat','car','furze')&&'그린에서 남은 물건과 길까지의 거리를 살펴보세요.';
      case 'rewind':return !seen('door','lwin','rwin','grate')&&'방 안에서 누군가 손을 댄 자리를 먼저 찾아보세요.';
      case 'hinge':return !seen('bed','cdoor')&&!f.lay&&'침대 쪽에서 연결문을 살펴보세요.';
      case 'latch':return !seen('bdoor')&&!f['h.peek']&&'침실 문을 가까이에서 살펴보세요.';
      case 'reach':return !seen('f11')&&!f.bricks&&'집 앞에서 창 아래 벽을 살펴보세요.';
      case 'snow':return !seen('dSib','dChe','dMrs','closet','dAda','baize')&&!f['l.lift']&&'복도에서 문을 닫아 보세요.';
      case 'mantel':return !f.pan_open&&!f.p1&&!f.p2&&!f.p3&&'벽난로 위의 패널 안을 먼저 살펴보세요.';
      case 'post':return !seen('tower','radio','h1','h2','h3','mitamura','sano','aki','kazama')&&'탑과 집에 걸린 표식이나 당직자의 말을 확인해요.';
      case 'layers':return !seen('glass')&&'파편과 바닥이 맞닿은 자리를 먼저 살펴보세요.';
      case 'twine':return !seen('post','chock','postend','nailend')&&!st.inv?.includes('ropes')&&'선로 근처에 남은 짚을 살펴보세요.';
      case 'wafer':return !f.boxopen&&'상자를 열어 가게의 과자를 살펴보세요.';
      case 'script':return !f.got_angou&&!st.inv?.includes('angou')&&!f.musume&&'동전에 남은 자국을 먼저 살펴보세요.';
      case 'change':return !seen('hako')&&!f.got_bat2&&!st.inv?.includes('bat2')&&'가게에서 담뱃값을 먼저 확인해요.';
    }
  }
  // No candidate, distance, light or response depends on correctness.
  const olive='#748456',honey='#c39a5a',wash='#efdbb0';
  const tag=(x,y,s,on,w=62)=>rect(x-w/2,y-14,w,28,on?blue:parchment,on?ink:honey,5)+word(x,y,s,on?parchment:ink);
  const thread=(pts,w=4,c=copper)=>line('M'+pts.map(p=>p.join(' ')).join('L'),c,w);
  const rim=(x,y)=>dot(x,y,8,parchment,ink)+dot(x,y,4,copper);
  const dashed=(pts)=>'<g stroke-dasharray="5 5">'+thread(pts,2,blue)+'</g>';
  const region=(x,n,extent=320)=>clamp(Math.floor(x*n/extent),0,n-1);
  const sequence=['피','유리','액체'];
  const people=['도모다','가자마','미도리','아키','미타무라','사노'];
  const buildings=['등실','북','중앙','남','무전실','창고'];
  const doors=['시벨라','체스터','부인','벽장','에이다','베이즈'];
  const anchors=[[46,23],[46,165],[46,103]],bolts=[[269,89],[269,50],[269,155]];
  const point=(x,y,pts)=>nearest(pts,x,y).i;
  const shelf=[40,120,200,280];
  const group=(x,y,s='',rotate=0)=>'<g transform="translate('+x+' '+y+') rotate('+rotate+')">'+s+'</g>';
  const shrub=(x,y)=>group(x,y,each(5,i=>dot(9*Math.sin(1.26*i),7*Math.cos(1.26*i),7,i%2?'#889864':olive,'#4c6549')));
  const coin=(x,y,n,live=false)=>group(x,y,dot(0,2,21,honey)+dot(0,0,21,live?blue:n===50?'#cbcec7':'#edc278')+dot(0,0,17,'none',live?parchment:copper)+word(0,0,n,live?parchment:ink));
  const palette=['#97432e','#678c90','#b98b3b'];
  const bills=[5,10,50];
  const cost=7;
  const roomAt=i=>[53+(i%3)*107,31+Math.floor(i/3)*61];
  const labelAt=i=>[[27,81,135,183,240,296][i],150];
  const findRoom=(x,y)=>region(x,3)+(y>=61?3:0);
  function getScript(c){
    const txt=c.stage.items?.angou?.look||'';
    return (txt.match(/[나무아미타불]+(?=\s*,)/g)||[]);
  }
  const asLayer=v=>v?.split('→').map(x=>sequence.indexOf(x));
  const loadViews=(s,i,m,groups,st)=>{
    const [a,b,d]=i;
    switch(s){
      case 'span':return b<0?'':b===2?'손끝 밖에 놓인 총구':b===0?'사이에 틈이 없어요.':'손끝에 닿는 거리';
      case 'rewind':return ['문을 부수기 전','문을 부술 때','문을 연 뒤부터 경찰이 오기 전','경찰이 온 뒤'][m.time??0];
      case 'latch':return a<0&&b<0?'':(a<0||b<0?'열쇠와 빗장을 모두 맞춰요.':(m.push??92)<90?(b===0?'위 판자가 버텨요.':'위 판자가 휘어요.'):a===2&&b===1?'문 전체가 밀려요.':'아래 판자가 휘어요.');
      case 'reach':return a<0||d<0?'':d===2?'발판을 쓰지 않음':d===1?'긴 사다리를 놓은 가정':!st.seen?.lighter?'사다리의 길이는 아직 몰라요.':'창턱과 발판 차이 '+([9,14.5,20][a]-8)+'피트';
      case 'change':return a<0?'':bills[a]<cost?(cost-bills[a])+'전 모자람':(bills[a]-cost-(m.taken||0))+'전 남음';
      case 'layers':return b>=0?'쌓인 층을 끌어 순서를 바꿀 수 있어요.':m.stack?.length?'층을 짚으면 맨 위부터 걷어 내요.':'아래 재료를 짚어 차례로 쌓아요.';
      case 'script':return m.at==null?'':groups[m.at]+' · '+(m.at%15+1)+'번째 묶음';
      case 'post':return m.card!=null?['도모다','가자마','미도리','아키','미타무라','사노'][m.card]+'의 위치를 짚어요.':i.some(n=>n>=0)?'명패를 놓은 건물 '+new Set(i.filter(n=>n>=0)).size+'곳':'';
      case 'twine':return a<0||b<0||d<0?'':Math.abs((anchors[a][1]+bolts[b][1])/2-[54,96,139][d])<12?'줄이 고리에 걸쳐요.':'고리까지 줄이 휘어요.';
    }
    return '';
  };
  // Diagrams are deliberately schematic. Rust denotes the player's marks,
  // teal the movable parts. No highlight is reserved for a matching hypothesis.
  // Positions on the sound sketch are deliberately relative. No distances
  // or audibility thresholds have been supplied by the witness.
  const soundSites=[[258,48],[270,156],[73,141],[68,44]];
  function paint(k,idx,v,m,groups,c,listening=false){
    const [a,b,d,e]=idx;
    switch(k){
      case 'garden':{
        const entry=[[40,40],[40,116],[40,78],[40,155]],road=[[154,42],[154,80],[154,116],[154,154]],barn=[[274,104],[274,41],[274,74]];
        const runs=[[entry[b],road[d]],[road[d],barn[e]]].filter(pair=>pair.every(Boolean));
        const tread=pair=>{
          const [[x,y],[u,v]]=pair,angle=Math.atan2(v-y,u-x)*180/Math.PI;
          const marks=[.4,.53,.66].map((n,i)=>'<g transform="translate('+(x+(u-x)*n)+' '+(y+(v-y)*n)+') rotate('+angle+')">'+
            '<path d="M-4 -4L1 0L-4 4" fill="none" stroke="'+parchment+'" stroke-width="2"/></g>').join('');
          return thread(pair,10,parchment)+thread(pair,7,copper)+marks;
        };
        if(listening){
          const [x,y]=soundSites[a];
          return rect(0,0,320,192,'#e4d8af','none')+each(8,j=>shrub(137,12+j*24))+
            line('M146 3V189M8 24H104M8 31H104',ink,2)+
            rect(224,11,75,52,'#917155')+thread([[216,30],[261,9],[304,30]],4)+
            rect(224,128,80,59,blue)+each(3,i=>rect(230+22*i,136,16,16,wash))+
            runs.map(pair=>thread(pair,4,'#ae8359')).join('')+
            line('M'+x+' '+y+'L270 156',copper,3)+
            each(5,n=>dot(x,y,24+n*19,'none',copper))+
            soundSites.map(([x,y],i)=>tag(x,y,['헛간 옆','집 안','산울타리 밖','먼 곳'][i],a===i,[85,82,115,81][i])).join('');
        }
        const beds=each(4,j=>shrub(79+j*37,18))+each(3,j=>shrub(88+j*26,97))+shrub(214,80)+shrub(229,76);
        return rect(0,0,320,192,'#e4d8af','none')+beds+line('M2 5V188M8 5V188',ink,2)+
          line('M13 42C120 46 203 34 229 145',honey,13)+each(9,i=>line('M'+(64+7*i)+' 36v11',ink,.7))+
          rect(242,58,65,34,'#917155')+each(8,i=>line('M'+(245+i*8)+' 58v34','#70523b',1))+
          thread([[237,59],[274,45],[311,59]],4)+rect(246,141,58,45,blue)+each(3,i=>rect(252+16*i,148,11,19,wash))+
          runs.map(tread).join('')+
          (a<0?'':each(3,i=>{const [x,y]=[[295,99],[276,164],[4,135],[-9,8]][a],r=16+i*19;return dot(x,y,r,'none',copper)}))+
          entry.map(([x,y],i)=>tag(x,y,['정문','흰 문','뒷문','울타리'][i],b===i)).join('')+
          road.map(([x,y],i)=>tag(x,y,['자갈','잔디','진달래','과수원'][i],d===i,72)).join('')+
          barn.map(([x,y],i)=>tag(x,y,['앞','뒤','안'][i],e===i,41)).join('')+
          word(161,179,'정원',ink)+word(275,177,'창',parchment);
      }
      case 'span':{
        const pos=m.distance??196;
        return rect(7,7,306,111,wash,honey,8)+
          line('M57 44H287M57 38V50M154 38V50M248 38V50',ink,1)+
          each(22,j=>line('M'+(58+10*j)+' 41v6',ink,1))+
          word(152,24,'팔 길이')+word(254,24,'1야드 밖')+
          dot(47,82,21,blue)+line('M65 79L89 86L129 79',blue,11)+
          line('M129 78L149 77M132 81L149 82M134 75L147 73M133 85L145 86',honey,4)+
          line('M'+pos+' 57V108',copper,2)+rim(pos,61)+
          rect(pos,72,29,10,ink)+line('M'+(pos+22)+' 76l9 20',ink,10)+
          line('M13 177Q153 115 304 177',honey,7)+
          each(3,j=>tag(55+105*j,147,['돌담','덤불','클럽'][j],e===j,80))+
          (e>=0?dashed([[55+105*e,162],[145,184]]):'');
      }
      case 'rewind':{
        const t=m.time??0;
        const visible=j=>idx[j]>=0&&idx[j]<=t;
        const inspected=j=>!!c.st.seen?.[['door','door','door','lwin','rwin','grate'][j]];
        return each(6,j=>{
          const x=53+j%3*107,y=32+64*Math.floor(j/3);
          let figure='';
          if(j<2)figure=rect(-29,-23,58,23,'#aa7944')+
            (visible(j)?line('M-29 -9L-15 -18L-9 -4L7 -21L11 -7L28 -16',parchment,4):'')+
            (j===1?rect(17,-21,13,19,gold):'');
          if(j===2)figure=dot(-19,-10,9,gold)+dot(-19,-10,4,ink)+line('M-9 -10H25V-3H19V-8',honey,5);
          if(j===3||j===4)figure=rect(-22,-23,44,25,blue)+
            line('M0 -23V2M-21 -12H21',wash,2)+(visible(j)&&j===3?rect(-21,-8,42,10,parchment):'');
          if(j===5)figure=rect(-23,-23,46,25,ink)+(visible(j)?each(12,h=>dot(-18+h*3,-8+Math.sin(h)*4,3,'#a69e90')):'');
          if(!inspected(j))figure=word(0,-10,'?');
          return group(x,y,rect(-48,-28,96,60,visible(j)?'#ccd6bc':parchment,idx[j]===t?copper:honey,3)+
            '<g opacity="'+(visible(j)?1:.28)+'">'+figure+'</g>'+
            word(0,15,['장부','받이쇠','열쇠','왼쪽 창','오른쪽 창','화로'][j]));
        })+line('M40 160H280',blue,2)+each(4,j=>tag(40+j*80,160,['전','파손','직후','경찰'][j],j===t,64));
      }
      case 'hinge':{
        const target=shelf[[0,2,1,3][a]]||152,angle=[180,102,87][b]||135;
        const rad=angle*Math.PI/180,edge=[188+83*Math.cos(rad),87+83*Math.sin(rad)];
        const crossing=62+(target-62)*(128-87)/(128-52);
        const rayEnd=b===0||(c.st.flags?.lay&&(crossing<105||crossing>188))?[crossing,87]:[target,52];
        return each(4,j=>rect(9+79*j,8,65,45,[0,2,1,3][j]===a?blue:wash,ink,3)+
          word(41+79*j,30,['침대','선반','옷장','서랍'][j],a===[0,2,1,3][j]?parchment:ink))+
          rect(25,115,77,66,'#eeeddf')+rect(32,121,63,18,parchment,ink,6)+word(64,157,'침대')+
          line('M0 87H105M188 87H320M297 135V185H250',ink,7)+word(260,164,'복도')+
          line('M105 87A83 83 0 0 0 188 170',honey,1.5)+
          (a>=0?dashed([[62,128],rayEnd]):'')+
          (b>=0?dashed([[282,151],b===1?edge:[145,87]]):'')+
          (b===2?each(6,i=>line('M'+(111+12*i)+' 62v48',copper,7)):'')+
          thread([[188,87],edge],9,teal)+rim(188,87)+rim(...edge)+
          dot(62,128,5,copper)+dot(282,151,5,copper);
      }
      case 'latch':{
        const y=m.push??92,pinned=b===0,lock=a===0||a===1;
        const top=pinned?0:lock?(y<90?22:4):26,base=lock?(y<90?4:24):30;
        const mid=lock?0:pinned?base*.43:26;
        const bend=y<96?top+(mid-top)*(y-20)/76:mid+(base-mid)*(y-96)/74,tip=230+bend;
        return rect(17,10,139,172,'#ac7951',ink,3)+each(4,i=>rect(26+i%2*64,20+Math.floor(i/2)*81,55,69,'#875335','#533525',4))+
          rect(150,9,16,174,'#734935')+rect(150,32,17,22,ink)+
          rect(55,33,89,19,'#b08a4b',ink,5)+rect(b===0?89:62,37,75,10,'#edc570')+rim(b===0?110:83,42)+
          word(90,71,'빗장',parchment)+rect(34,111,108,27,wash,ink,10)+
          each(3,i=>dot(48+40*i,125,5,ink))+
          (a>=0?group([47,128,88][a],125,dot(0,0,11,gold)+dot(0,0,6,ink)+line('M0 9V26h7v-4',gold,5)):'')+
          word(85,166,['안쪽','바깥','풀림'][a]||'열쇠',parchment)+
          line('M230 20V170',honey)+line('M'+(230+top)+' 20Q'+(230+(top+mid)/2+(y<90?6:0))+' 55 '+(230+mid)+' 96Q'+(230+(mid+base)/2+(y>=90?5:0))+' 130 '+(230+base)+' 170',blue,7)+
          (pinned?rect(221,11,23,13,gold):'')+(lock?dot(230,96,6,gold):'')+
          line('M185 '+y+'H'+(tip-12)+'l-8 -6m8 6l-8 6',copper,4)+word(194,177,'밀기');
      }
      case 'reach':{
        const length=[9,14.5,20][a],y=length?169-length*6.65:66;
        return rect(91,11,215,158,'#c39460')+each(18,i=>line('M91 '+(15+i*9)+'h215','#8f6743',.8))+
          each(2,i=>group(128+95*i,y,rect(0,-33,55,33,'#3b595a')+line('M28 -32V-2M1 -18H54',wash)+rect(-7,-3,69,6,wash)))+
          line('M12 171H309',ink,4)+rect(49,14,28,155,'#e1b863')+each(21,i=>line('M49 '+(169-i*6.65)+'h'+(i%5?8:17),ink,1))+
          each(3,i=>word(25,169-[9,14.5,20][i]*6.65,[9,'14½',20][i]))+
          (a>=0?thread([[54,y],[116,y]],3,blue)+rim(63,y):rim(63,165))+
          (b===0?line('M108 10V165',blue,7):b===1?rect(94,126,212,7,wash):'')+
          (d===0&&c.st.seen?.lighter||d===1?group(203,166,line('M-17 0v-'+(d?136:53)+'M17 0v-'+(d?136:53),ink,5)+each(d?10:4,i=>line('M-17 '+(-9-i*13)+'h34',honey,5)),12):'')+
          word(164,179,'보도');
      }
      case 'snow':{
        const head=d===1?44:274;
        return rect(0,76,320,116,'#e4e5de','none')+
          each(6,i=>group(26+53*i,9,rect(-25,1,50,53,a===i?blue:'#886042',ink,1)+line('M-19 8H19M-19 44H9',honey,1)+word(0,25,doors[i],parchment)+dot(15,42,3,gold)))+
          each(3,i=>rect(5+i*5,87+10*i,68-10*i,11,wash)+rect(246+i*5,87+10*i,68-10*i,11,wash))+
          word(40,78,'현관')+word(280,78,'발코니')+word(160,178,'거리')+
          (d<0?dashed([[42,128],[278,128]]):
            each(10,i=>{
              const u=i/9,x=d===1?head+232*(1-u):head-232*(1-u);
              const y=d===2?166-40*Math.sin(Math.PI*u):134;
              return group(x,y+(i%2?7:-7),rect(-7,-4,12,8,copper,ink,4)+rect(7,-3,4,6,blue,ink,1),d===1?180:d===2?-30*Math.cos(Math.PI*u):0);
            }));
      }
      case 'mantel':{
        const lift=m.lift||0,face=[[208,85],[251,122],[257,65]][d]||[236,78];
        const pane=81+lift,origin=[[195,125],[89,80],[289,37],[305,125]][a];
        return rect(17,15,142,161,'#926540')+each(4,i=>rect(24+i*33,50,28,18,wash)+dot(38+i*33,59,5,copper))+word(26,26,'총',parchment)+each(4,i=>tag(65+i*50,26,['손','통로','창밖','문간'][i],a===i,48))+
          rect(26,77,140,30,ink)+line('M42 169V131Q86 86 131 131V169',ink,4,'#573c28')+
          rect(284,6,30,55,blue)+line('M299 7V61M285 34H313',wash,2)+
          (e>=0?dashed([[100,90],[[248,168],[77,166],[299,29]][e]]):'')+
          (origin?thread([origin,face],2,copper)+rim(...origin):'')+
          (b===1?thread([[52,90],[pane,90]],3,gold):'')+
          rect(pane,71,19,44,teal,ink,3)+rim(pane+8,91)+
          group(face[0],face[1],'<g transform="scale('+(d===2?-1:1)+' 1)">'+group(0,0,
            line(d===1?'M-13 12L-21 37H-44L-50 55H-40L-34 44L14 48L10 13Z':'M-13 12Q-21 26 -14 65L14 65Q23 35 9 13Z',ink,1,blue)+
            line('M-9 10L2 28L8 10Z',honey,1,wash)+
            line(d===0?'M-9 22L-27 26L-51 14':d===1?'M-8 23L-15 38L-33 31':'M11 20L13 41L9 52',blue,10)+
            dot(d===0?-53:d===1?-35:8,d===0?13:d===1?30:54,4,wash)+
            line('M-10 -10Q5 -16 11 -6L7 10L-5 12L-9 10L-10 5L-14 4Z',ink,1,wash)+
            line('M-14 -8Q-3 -20 9 -12Q17 -7 9 6L3 7L1 -5L-10 -3Z',ink,1,ink)+dot(-7,0,1.5,ink),d===0?-17:0)+'</g>')+
          word(92,150,'맨틀',parchment)+word(293,174,'렉스');
      }
      case 'post':{
        return each(6,i=>{
          const [x,y]=roomAt(i),ids=idx.map((n,j)=>n===i?j:-1).filter(j=>j>=0);
          const span=86/Math.max(1,ids.length);
          return group(x,y,rect(-48,-22,96,48,wash,ink)+line('M-48 -22L0 -29L48 -22',teal,3)+word(0,-9,buildings[i])+
            ids.map((j,h)=>rect((h-(ids.length-1)/2)*span-span/2,2,span,21,blue,ink,3)+word((h-(ids.length-1)/2)*span,13,ids.length>1?j+1:people[j],parchment)).join(''));
        })+each(6,j=>group(...labelAt(j),rect(-[26,26,26,20,35,20][j],-21,[52,52,52,40,70,40][j],43,m.card===j?gold:idx[j]>=0?blue:parchment,ink,4)+word(0,0,people[j],idx[j]>=0&&m.card!==j?parchment:ink)+word(0,28,j+1)));
      }
      case 'layers':{
        const stack=asLayer(v[1])||m.stack||[];
        const film=(i,y)=>group(160,y,rect(-130,-14,260,28,wash,honey,3)+
          (i===1?each(7,j=>group(-108+j*34,0,line('M-17 10L-6 -9L17 3Z',blue,1,'#96c8c7'))):
            each(14,j=>dot(-115+17*j,4*Math.sin(j),5+2*Math.sin(j),palette[i],palette[i])))+
          tag(0,0,sequence[i],false,56));
        return each(3,j=>rect(30,8+34*j,260,30,'none',honey,4))+
          stack.map((i,j)=>film(i,91-34*j)).join('')+line('M19 112H301',ink,4)+word(160,125,'바닥')+
          each(3,i=>tag(53+107*i,160,sequence[i],stack.includes(i),78));
      }
      case 'twine':{
        const w=anchors[a],z=bolts[b],ring=[156,[54,96,139][d]||97];
        return each(2,i=>group(0,54+i*85,each(15,j=>rect(9+j*21,-26,10,52,'#a8855d',ink,1))+
          each(2,j=>line('M0 '+(j?16:-16)+'h320','#3e494a',6)+line('M0 '+(j?17:-15)+'h320','#dfdfcb',1))))+
          (w&&z&&d>=0?dashed([w,z]):'')+
          (w||z?thread([w,d>=0||!(w&&z)?ring:null,z].filter(Boolean),8,ink)+thread([w,d>=0||!(w&&z)?ring:null,z].filter(Boolean),5,gold):'')+
          each(2,i=>tag(107,54+i*85,i?'하행':'상행',false,50))+
          (d>=0?rim(...ring):each(3,i=>dot(156,54+i*42,9,parchment,copper)))+
          anchors.map(([x,y],i)=>tag(x,y,['이정표','전신주','소나무'][i],i===a,69)).join('')+
          bolts.map(([x,y],i)=>tag(x,y,['버팀목','볼트','침목'][i],i===b,68)).join('');
      }
      case 'wafer':{
        const x=m.slide??65;
        const piece=(x,offset,berries)=>group(x,80,each(8,j=>group(0,0,dot(39,0,17,'#dfbd78','#926135'),j*45))+
          dot(0,0,39,'#dfbd78','#dfbd78')+
          each(5,j=>group(0,0,dot(27,0,6,j%2?blue:copper),60*j+offset))+
          (berries?each(7,j=>group(0,0,line('M27 10l15 -9l3 10Z',ink,1,'#72502e'),j*51)):''));
        return (a<0&&b<0?dot(191,80,51,wash,honey)+word(191,80,'?'):piece(191,a===1?27:0,b===1))+'<g opacity=".68">'+piece(x,0,true)+'</g>'+
          thread([[43,146],[196,146]],3)+rim(x,146)+
          word(65,172,'미끼')+word(193,172,'가게')+
          each(3,j=>group(284,32+60*j,line(['M0 16Q-24 -2 1 -19Q24 -2 0 16','M0 16L-11 7l4 -1l-8 -7l6 1l-5 -6l14 -15l14 15l-5 6l6 -1l-8 7l4 1Z','M0 16L-15 5L-4 3L-18 -8L-6 -7L0 -21L6 -7L18 -8L4 3L15 5Z'][j],ink,1,d===j?blue:olive)+line('M0 18V-11',wash,1)));
      }
      case 'change':{
        const paid=bills[a],rest=paid-cost-(m.taken||0);
        return rect(12,12,296,89,'#ab8053',ink,15)+rect(20,19,280,73,'#674831',ink,12)+
          rect(31,27,74,57,wash)+word(68,43,'배트')+word(68,68,cost+'전')+
          (paid?coin(151,55,paid):dot(151,55,24,'none',wash))+
          (rest>=0?(rest>=2?coin(217,55,2,true):'')+(rest>=1?coin(271,55,1,true):word(246,55,'빈 접시',parchment)):word(243,55,'거스름',parchment))+
          each(3,j=>coin(52+108*j,146,bills[j],a===j));
      }
      case 'script':{
        const at=m.at??0,entry=groups[at]||'',lineNo=Math.floor(at/15);
        return each(5,j=>each(15,i=>rect(9+i*20,8+j*16,17,13,at===j*15+i?copper:j===lineNo?teal:wash,honey,2)))+
          tag(160,109,entry,false,146)+
          word(160,158,m.letters?.join('  ')||'모은 글자');
      }
    }
  }
  // These instruments express a hypothesis as the position of its moving
  // parts. Both pointer and button controls use the same measurement code.
  const dial2=n=>String(n).padStart(2,'0');
  const timeOf=n=>dial2(Math.floor(n/60)%24)+':'+dial2(n%60);
  const panel=(i,label,value,list,active=-1)=>G.WavePuzzles.part(i,label,value,list,'rig',active);
  const keycap=(i,j,label,pressed,disabled=false)=>button('rig:'+i+':'+j,esc(label),'wp-key',
    (pressed==null?'':'aria-pressed="'+pressed+'" ')+(disabled?'disabled':''));
  const ticket=(x,y,value,active,w=38)=>rect(x-w/2,y-18,w,36,active?blue:parchment,active?ink:honey,3)+word(x,y,value,active?parchment:ink);
  const runner=(x,y,w,stops,j,interval=1)=>line('M'+x+' '+y+'h'+w,ink,2)+
    each(stops,i=>line('M'+(x+i*w/(stops-1))+' '+(y-4)+'v'+(i%interval?8:13),i%interval?honey:ink,1.4))+
    (j<0?'':dot(x+j*w/(stops-1),y,10,copper,ink)+dot(x+j*w/(stops-1),y,4,parchment,copper));
  const slideTo=(x,start,width,count)=>clamp(Math.round((x-start)*(count-1)/width),0,count-1);
  const shift=(n,d,max)=>((n<0?(d>0?-1:0):n)+d+max)%max;

  // Departure and arrival use the same timetable the player can unfold.
  // Moving the arrival arms writes an unrestricted time, not a train index.
  const services=[['14:40','19:55','급행'],['17:30','23:58','환승 S'],['19:50','06:40','환승 M'],
    ['21:15','09:40','침대차 ‡'],['00:00','07:00','완행'],['05:30','11:20','우편']];
  function western({m,v,c,state}){
    const open=c.st.flags?.['brad.open'];
    const recorded=services.findIndex(s=>s[1].replace(':','')===v.join(''));
    const row=m.row??(recorded>=0?recorded:clamp(state.model186?.[0]||0,0,5));
    const [depart,arrive,train]=services[row];
    const num=i=>v[i]===null||v[i+1]===null?-1:+v[i]*10+(+v[i+1]);
    const hour=num(0),minute=num(2);
    const write=(i,t)=>{const value=dial2(t);v[i]=value[0];v[i+1]=value[1]};
    function move(i,j){
      m.row=i===0?shift(row,j,6):row;
      if(i===0)v.splice(0,4,...services[m.row][1].replace(':',''));
      if(i===1)write(0,shift(hour,j,24));
      if(i===2)write(2,shift(minute,j,60));
    }
    return {
      trace(x,y,start){
        m.row=row;
        if(start.y<70){m.row=slideTo(x,27,266,6);v.splice(0,4,...services[m.row][1].replace(':',''))}
        else if(start.y<132)write(0,slideTo(x,47,250,24));
        else write(2,slideTo(x,47,250,60));
      },
      move,
      art:()=>rect(5,6,310,62,blue,ink,5)+
        (open?word(48,25,depart,parchment)+word(159,25,train,parchment)+word(271,25,arrive,parchment)+
          line('M82 25h27l-6 -4m6 4l-6 4M207 25h27l-6 -4m6 4l-6 4',gold,2):word(160,24,'철도 시간표',parchment))+
        line('M26 51H294',honey,3)+each(6,j=>dot(27+53.2*j,51,j===row?8:4,j===row?parchment:honey))+
        word(20,108,'시')+runner(47,108,250,24,hour,3)+each(5,j=>word(47+250*[0,6,12,18,23][j]/23,86,[0,6,12,18,23][j]))+
        word(20,167,'분')+runner(47,167,250,60,minute,5)+each(5,j=>word(47+250*[0,15,30,45,59][j]/59,145,[0,15,30,45,59][j])),
      valid:m.row==null||arrive===dial2(hour)+':'+dial2(minute),
      miss:arrive!==dial2(hour)+':'+dial2(minute)?'선택한 열차의 도착 시각과 전보를 비교해요.':'',
      info:'전보  '+(hour<0?'—':dial2(hour))+':'+(minute<0?'—':dial2(minute)),
      controls:()=>fold(0,'열차와 시각 미세 조정',keycap(0,-1,'이전 열차')+keycap(0,1,'다음 열차')+
        keycap(1,-1,'시 −')+keycap(1,1,'시 ＋')+keycap(2,-1,'분 −')+keycap(2,1,'분 ＋'))+
        (open?'<div class="wp-evidence">S 토요일만 · M 월요일 제외 · ‡ 지선 대기</div>':'')
    };
  }

  // In the dark one tread can be skipped, never two adjacent treads.
  // Count the actually trodden boards, including totals outside the old dial.
  const creaks=[3,5,6,8,9];
  function stair({m,v,meaning}){
    const gaps=m.skip||[];
    const tile=j=>[29+(j<6?j:11-j)*52,j<6?143:64];
    function move(i,j){
      const step=j+1;
      m.skip=gaps.includes(step)?gaps.filter(a=>a!==step):
        gaps.filter(a=>Math.abs(a-step)>1).concat(step).sort((a,b)=>a-b);
      v[0]=creaks.filter(a=>!m.skip.includes(a)).length+'번';
    }
    return {
      move,
      trace(x,y){const j=region(x-3,6,312);move(0,y<101?11-j:j)},
      art:()=>word(52,17,'층계참')+word(229,17,'빗금은 소리')+
        line('M16 30H303V175H16',honey,2)+line('M83 29h125l-8 -4m8 4l-8 4M238 175H87l8 -4m-8 4l8 4',blue,2)+
        each(12,j=>{
          const [x,y]=tile(j),u=j+1,off=gaps.includes(u),loud=creaks.includes(u);
          return rect(x-22,y-27,44,54,off?'#cbb895':loud?'#c8905d':parchment,ink,2)+
            (loud?each(4,n=>line('M'+(x-18+10*n)+' '+(y-16)+'l7 -8',ink,1.5)):'')+
            word(x,y,u)+ (off?line('M'+(x-14)+' '+(y+10)+'l28 -20',copper,3):
              dot(x,y+18,4,loud?copper:teal));
        })+word(61,102,'왼쪽으로')+line('M167 102h-49l7 -4m-7 4l7 4',blue,2),
      miss:'이 길에서는 '+(v[0]||'—')+' 울려요. 연달아 삐걱대는 곳과 밤에 닫힌 문을 견줘요.',
      info:(m.skip?'건너뛴 단 '+(gaps.join('·')||'없음')+' · ':'')+'삐걱 '+(v[0]||'—'),
      controls:()=>panel(0,'건너뛸 단',gaps.join('·'),Array.from({length:12},(_,j)=>(j+1)+'단'))+
        meaning(1,'밖에서 걸쇠')+meaning(2,'뒷문 상태')+meaning(3,'나간 곳')
    };
  }

  const monies=[100,20,10,1],limits=[5,4,1,8],moneyNames=['5파운드권','소버린','반소버린','은화'];
  const account=counts=>counts.reduce((s,q,i)=>s+q*monies[i],0);
  function purse({m,v}){
    const whole=v.some(x=>x===null)?null:v.join('');
    let legacy=whole?Number(whole.slice(0,2))*20+Number(whole.slice(2)):0;
    const counts=m.paid||monies.map((unit,i)=>{
      const amount=Math.min(limits[i],Math.floor(legacy/unit));
      legacy-=amount*unit;
      return amount;
    });
    function move(i,j){
      const n=clamp(counts[i]+j,0,limits[i]);
      if(n===counts[i])return;
      m.paid=counts.slice();m.paid[i]=n;
      const total=account(m.paid);
      v.splice(0,4,...(dial2(Math.floor(total/20))+dial2(total%20)));
    }
    return {
      move,
      trace(x,y,start,drag){
        const i=region(start.y,4,192);
        const delta=drag?Math.round((x-start.x)/32)||(x>start.x?1:-1):x<139?-1:1;
        move(i,delta);
      },
      art:()=>each(4,i=>{
        const y=24+48*i;
        return rect(4,y-21,312,42,i%2?'#e5cea1':wash,honey,4)+
          word(58,y,moneyNames[i])+line('M114 '+y+'h168',honey,2)+
          each(limits[i],j=>{
            const moved=j>=limits[i]-counts[i],x=(moved?284-(limits[i]-j-1)*15:119+j*15);
            if(!i)return rect(x-11,y-14,22,28,moved?blue:'#7a906c',ink)+word(x,y,'5',parchment);
            return dot(x,y,i===2?9:11,i===3?'#c9caca':gold,moved?blue:ink)+dot(x,y,5,'none',moved?blue:ink);
          })+word(306,y,counts[i],blue);
      }),
      info:whole?'빌려준 돈  '+(+whole.slice(0,2))+'파운드 '+(+whole.slice(2))+'실링':'지갑  →  건넨 돈',
      controls:()=>moneyNames.map((name,i)=>'<div class="wp-counter">'+keycap(i,-1,'−',null,counts[i]===0)+
        '<span>'+name+' · '+counts[i]+'</span>'+keycap(i,1,'＋',null,counts[i]===limits[i])+'</div>').join(''),
      miss:'건넨 금액과 지갑에 남아 있는 은화가 가계부와 맞나요?'
    };
  }

  // Gas flows from the meter to four chandeliers and the wall light.
  // The witnesses and exits stay independent of the test lever.
  function gas({v,m,idx,pick,meaning}){
    const [,shut,door]=idx;
    const mask=m.closed??(shut<0?0:1<<shut);
    const valves=[[34,94],[153,94],[273,94]];
    const exits=[[159,168],[42,168],[275,168]];
    const light=n=>!(mask&1)&&!(mask&(n===4?4:2));
    function move(i,j){
      if(i===1){
        m.closed=mask^(1<<j);
        // A pair of closed branches also darkens the room, but it leaves
        // two separate handles turned. Do not silently treat it as the main.
        if(!m.closed)v[1]=null;
        else if(m.closed===6)v[1]='분기 두 곳';
        else if(m.closed&1&&m.closed!==1)v[1]='주관과 분기';
        else pick(1,[1,2,4].indexOf(m.closed));
      }
      else pick(i,j);
    }
    return {
      move,
      trace(x,y,start,drag){
        if(start.y<111)move(1,point(start.x,start.y,valves));
        else move(2,point(x,y,exits));
      },
      art:()=>rect(4,4,312,119,'#313b38',ink,5)+
        line('M34 121V60H94V116H273V29M153 116V21H82M153 21H232',honey,6)+
        line('M82 21V41M132 21V41M182 21V41M232 21V41',honey,3)+
        each(5,j=>{
          const x=j===4?273:82+50*j,y=j===4?29:42;
          return (light(j)?dot(x,y,16,'#775638','none'):'')+
            dot(x,y,9,light(j)?'#fff3ad':'#544d3d',honey)+line('M'+(x-10)+' '+(y-6)+'h20l-3 -4h-14Z',gold,1,honey);
        })+word(31,24,'가스',parchment)+
        valves.map(([x,y],j)=>group(x,y,dot(0,0,20,'#634732',honey)+
          group(0,0,rect(-6,-21,12,42,mask&(1<<j)?copper:gold,parchment,4)+rim(0,0),mask&(1<<j)?90:0))).join('')+
        line('M7 142H313',honey,2)+
        (door>=0?thread([[162,126],[162,142],[exits[door][0],142],[exits[door][0],166]],4,blue):'')+
        tag(162,128,'톰',true,48)+exits.map(([x,y],j)=>ticket(x,y,['정문','뒤뜰','연단 뒤'][j],door===j,80)).join(''),
      info:'잠긴 곳 '+[1,2,4].filter(b=>mask&b).length+' / 켜진 불 '+[0,1,2,3,4].filter(light).length+'개',
      controls:()=>meaning(0,'꼭지를 잠근 이')+fold(1,'가스관 · '+(v[1]||'열림'),each(3,i=>keycap(1,i,['계량기','샹들리에','벽등'][i],!!(mask&(1<<i)))))+
        panel(2,'톰의 출구',v[2],['정문','뒤뜰','연단 뒤'],door),
      miss:mask===6||mask&1&&mask!==1?'여러 꼭지를 잠갔어요. 마지막 불빛에서 본 손이 그곳들을 다 거쳤나요?':[0,1,2,3,4].some(light)?'이대로면 불이 '+[0,1,2,3,4].filter(light).length+'곳에 남아요. 눈앞이 얼마나 어두웠나요?':'모든 불이 꺼졌어요. 톰이 지나갔다면 문턱에 무엇이 남을까요?'
    };
  }

  // Four landmarks and four exits, in the same order and orientation as
  // Ada's room. The lower ruler measures the separation of the silhouettes.
  function witness({m,v,idx,pick}){
    const [spot,when,door,range]=idx;
    const falls=[[171,36],[145,83],[243,103],[60,101]],exits=[[31,56],[77,20],[276,24],[293,75]];
    const distance=m.distance??(range===0?0:range===1?4:null);
    function move(i,j){
      if(i!==3)return pick(i,j);
      m.distance=clamp(j,0,4);
      if(!m.distance)pick(3,0);
      else if(m.distance===4)pick(3,1);
      else v[3]=m.distance+'걸음';
    }
    return {
      move,
      trace(x,y,start,drag){
        if(start.y>129){
          if(start.x<186)return move(3,slideTo(x,52,116,5));
          return move(1,x<253?0:1);
        }
        const p=nearest(falls,start.x,start.y),e=nearest(exits,start.x,start.y);
        if(drag&&p.d<=e.d){
          move(0,p.i);
          const near=nearest(exits,x,y);
          if(near.d<=39)move(2,near.i);
        }else if(p.d<e.d)move(0,point(x,y,falls));
        else move(2,point(x,y,exits));
      },
      art:()=>rect(5,4,310,121,when===0?'#fbeac1':'#c2b79d',ink,4)+
        line('M49 47V18H111M230 32H283V108H221',honey,2)+
        (spot>=0?thread([[171,36],[145,83],falls[spot]],4,copper):'')+
        (spot>=0&&door>=0?dashed([falls[spot],exits[door]]):'')+
        falls.map(([x,y],i)=>tag(x,y,['침대','탁자','화장대','문 옆'][i],i===spot,i===2?72:62)).join('')+
        exits.map(([x,y],i)=>tag(x,y,['복도','드레싱룸','프렌치 문','창'][i],i===door,[52,84,76,34][i])).join('')+
        line('M24 167H176',honey,2)+each(5,j=>line('M'+(52+j*29)+' 164v9',ink,2))+
        dot(24,146,10,blue)+line('M24 156V169',blue,9)+
        (distance==null?word(100,147,'두 사람'):dot(52+distance*29,146,10,copper)+line('M'+(52+distance*29)+' 156V169',copper,9))+
        tag(219,160,'총성 전',when===0,63)+tag(286,160,'총성 뒤',when===1,63),
      miss:distance===0?'이렇게 가까웠다면 옷감에 어떤 흔적이 남을까요? 불이 들어온 때도 짚어요.':'총구가 이만큼 떨어져 있다면 옷이 그을릴까요? 문간이 밝아진 때도 살펴요.',
      info:'거리 '+(v[3]||'—')+' · 점등 '+(v[1]||'—'),
      controls:()=>panel(0,'쓰러진 위치',v[0],['침대','탁자','화장대','문 옆'],spot)+
        panel(2,'나간 자리',v[2],['복도','드레싱룸','프렌치 도어','창'],door)+
        panel(3,'두 사람의 거리',v[3],['바짝 붙이기','한 걸음','두 걸음','세 걸음','방 건너'],distance)+
        panel(1,'전등 켜기',v[1],['총성 전','총성 뒤'],when)
    };
  }

  // Number, length, gauge, undamaged end and dust are observations from the
  // six tags in room 5. No verdict depends on the colour of a highlight.
  const scraps=[[4,6,'매듭','깨끗함'],[4,24,'감침','먼지 한 겹'],[6,24,'감침','먼지 한 겹'],
    [4,6,'매듭','먼지 한 겹'],[4,18,'감침','먼지 한 겹'],[4,6,'절단','먼지 한 겹']];
  function spliceRope({v,m,idx,pick,c}){
    const known=c.st.inv?.includes('measured');
    const placed=idx.slice(0,2),active=m.ticket??-1;
    const dust=[0,3,6][idx[2]]??-1;
    function move(i,j){
      if(i<2){
        if(j===placed[1-i])v[1-i]=v[i]||null;
        pick(i,j);m.ticket=j;
      }else if(i===2)pick(2,j);
      else m.ticket=j;
    }
    const rope=(x,y,len,mm,tone)=>line('M'+x+' '+y+'h'+len,ink,mm/3+2)+
      line('M'+x+' '+y+'h'+len,tone,mm/3)+each(Math.floor(len/8),j=>
        line('M'+(x+j*8+2)+' '+(y+mm/6)+'l4 -'+mm/3,ink,1));
    return {
      move,
      trace(x,y,start,drag){
        if(start.y>=130){
          const tag=region(start.x,6);
          if(drag&&y<96)move(y<47?0:1,tag);else move(3,tag);
        }else if(start.y>=94)move(2,region(x,3));
        else if(active>=0)move(start.y<47?0:1,active);
        else if(placed[start.y<47?0:1]>=0)move(3,placed[start.y<47?0:1]);
      },
      art:()=>rect(5,4,310,87,parchment,honey)+
        each(2,i=>{
          const y=25+i*44,j=placed[i],l=known?26:0;
          return word(34,y,i?'끈':'밧줄')+line('M63 '+(y-13)+'h217',honey,1)+
            each(7,n=>line('M'+(64+n*36)+' '+(y-13)+'v6',ink,1))+
            (known?rope(64,y,l*7.2,i?6:24,i?teal:honey):dashed([[64,y],[202,y]]))+
            (j<0?word(265,y,'＋',blue):rope(known?251:203,y,scraps[j][0]*7.2,scraps[j][1],copper)+word(304,y,j+1,blue));
        })+
        line('M280 4V90',blue,1.4)+
        each(3,n=>tag(53+107*n,111,['방금','며칠','수개월'][n],dust===n*3,96))+
        each(6,n=>{
          const x=27+53*n;
          return rect(x-23,133,46,55,n===active?'#f0ce82':placed.includes(n)?'#c1d0bc':parchment,ink,4)+
            word(x,148,n+1)+rope(x-17,171,scraps[n][0]*5.5,scraps[n][1],n===active?copper:teal);
        }),
      miss:placed.every(i=>i>=0)&&scraps[placed[0]][1]===scraps[placed[1]][1]?'자투리의 굵기가 같아요. 현장에서 잰 두 줄도 굵기가 같았나요?':'자투리의 먼지를 살펴요. 자른 끝과 감친 끝을 구별했나요?',
      info:active<0?(known?'한 타래 30 m · 실측 26 m':'줄자로 재면 눈금에 길이가 나타나요.'):
        (active+1)+'번 · '+(known?'합계 '+(26+scraps[active][0]):scraps[active][0])+' m · '+scraps[active][1]+' mm · '+scraps[active].slice(2).join(' · '),
      controls:()=>[0,1].map(i=>panel(i,i?'가는 끈':'굵은 밧줄',v[i]&&v[i]+'번',scraps.map((_,j)=>(j+1)+'번 옮기기'),placed[i])).join('')+
        panel(2,'먼지가 쌓인 기간',v[2],['방금','며칠','수개월'],idx[2])
    };
  }

  // Reference cross section, dimensioned in metres. The counterweight only
  // takes up slack if it is heavier. Releasing the knot frees the last span.
  const stops=[[0,1,3],[1,3,2],[0,2,1,3]];
  function hoist({v,idx,m,pick,meaning}){
    const tilt=[2,0,1][idx[0]]??-1;
    const event=m.phase??-1,travel=idx[0]===0&&event>=1?26:0;
    const depth=event>=2&&travel?30:travel;
    const handle=71+42*([-1,0,1][tilt]||0);
    const xAt=j=>[183,220,257,294][j];
    const title=['절단','파손','풀기','바닥'];
    const order=idx.slice(1,4).map((j,i)=>j<0?title.findIndex(t=>v[i+1]===t+' 때'):stops[i][j]);
    function move(i,j){
      if(i===0)pick(0,[1,2,0][j]);
      else if(i<4){
        const index=stops[i-1].indexOf(j);
        if(index<0)v[i]=title[j]+' 때';else pick(i,index);
        m.phase=j;
      }else m.phase=j;
    }
    return {
      move,
      trace(x,y,start,drag){
        if(start.x<139){
          if(start.y>131)move(0,region(x,3,139));
          else move(5,slideTo(y,29,92,4));
        }else if(start.y>147)move(5,slideTo(x,183,111,4));
        else move(1+region(start.y-23,3,117),slideTo(x,183,111,4));
      },
      art:()=>rect(5,5,128,129,'#253e40',ink,3)+
        rect(82,26,42,98,'#40423b',gold)+line('M18 121H71M31 19H118',parchment,3)+
        (event<2?line('M35 '+(108-2.6*travel)+'V23H104V'+(35+depth*2.6),gold,2):
          line('M35 '+(108-2.6*travel)+'V23H66L77 33',gold,2))+
        line('M65 21V49l9 6',event===2?parchment:teal,3)+
        group(35,108-2.6*travel,line('M-16 4L-7 -10L13 -7L18 9H-17Z',ink,2,'#b1a184'))+
        rect(91,29+depth*2.6,24,15,'#909689',ink)+
        (event>=1&&travel?word(43,80,depth===30?'바닥':'4 m',parchment):'')+
        line('M8 168H133',honey,3)+word(29,148,'바위')+word(113,148,'추')+
        (tilt<0?word(71,175,'저울'):rim(handle,168))+
        each(4,j=>word(xAt(j),14,title[j]))+
        each(3,i=>{
          const y=47+39*i;
          return word(154,y,['멎음','소등','울림'][i])+line('M182 '+y+'H294',ink,2)+
            each(4,j=>dot(xAt(j),y,order[i]===j?10:4,order[i]===j?copper:parchment));
        })+line('M183 164H294',blue,3)+each(4,j=>dot(xAt(j),164,event===j?11:5,event===j?blue:parchment))+
        word(154,164,'재생'),
      miss:'저울을 그대로 두고 파손과 풀기 때의 추 높이를 견줘요. 어느 순간에 바닥이 울릴까요?',
      info:event<0?'추가 든 통 30 m · 끈 26 m':title[event]+' · '+(event===0?'윈치 해제':event===1&&travel?'바위가 올라옴':event>=2?'끈이 풀림':'끈이 멈춤'),
      controls:()=>panel(0,'무거운 쪽',v[0],['바위 쪽','수평','추 쪽'],tilt)+
        order.map((j,i)=>panel(i+1,['빛이 멎음','소등과 유리','땅울림'][i],v[i+1],title,j)).join('')+
        meaning(4,'마지막에 등실에 남은 이')+panel(5,'다시 재생',title[event],title,event)
    };
  }

  // Four full weeks around the patrol entries. Both months start on Thursday.
  const weekdays=['목','금','토','일','월','화','수'];
  const issueDate=j=>j<21?'2월 '+(j+8)+'일':'3월 '+(j-20)+'일';
  function patrol({m,v}){
    const dates=m.dates||v.map(d=>d?weekdays.indexOf(d):-1),focus=m.row??0;
    const measure=j=>weekdays[j%7];
    function move(i,j){
      if(i===2){m.row=j;return}
      const at=i===3?focus:i;
      const next=i===3?shift(dates[at],j,28):j;
      m.dates=dates.slice();m.dates[at]=next;
      v[at]=measure(next);
      m.row=i===3||v[1-at]?at:1-at;
    }
    return {
      move,
      trace(x,y,start){
        if(start.y<44)move(2,region(x,2));
        else move(focus,region(y-44,4,148)*7+region(x-33,7,287));
      },
      art:()=>each(2,i=>ticket(80+160*i,22,(i?'도난 밤':'사고 아침')+' '+(v[i]?v[i]+'요일':'—'),focus===i,151))+
        word(17,94,'2월',blue)+word(17,172,'3월',blue)+line('M31 155H319',honey,2)+
        each(28,j=>{
          const x=53+41*(j%7),y=61+37*Math.floor(j/7),a=dates[0]===j,b=dates[1]===j;
          return rect(x-19,y-16,38,32,a?blue:b?copper:parchment,b?copper:honey,4)+
            word(x,y,(j<21?j+8:j-20),a||b?parchment:ink)+(b&&a?dot(x+12,y-9,5,copper):'');
        }),
      valid:!m.dates||dates[0]-dates[1]===1,
      miss:dates[0]-dates[1]===1?'아침과 밤이 이어졌어요. 수첩의 나머지 사고도 이날부터 이레마다 이어지나요?':'밤과 아침의 순서가 달력에서 바로 이어지나요?',
      info:m.dates?dates.map((d,i)=>(i?'밤 ':'아침 ')+(d<0?'—':issueDate(d))).join(' · '):
        v.some(Boolean)?'이전 기록 · '+v.map(u=>u?u+'요일':'—').join(' · '):'사고와 도난 날짜를 맞춰요.',
      controls:()=>keycap(2,0,'아침 표시',focus===0)+keycap(2,1,'밤 표시',focus===1)+
        keycap(3,-1,'전날')+keycap(3,1,'다음 날')
    };
  }

  // Times are minutes after midnight. Include the held service in the
  // schedule, so it can still be tested against the report at the window.
  const times=[292,330,348,384];
  function viaduct({m,pick,v,idx}){
    const [left,right]=m.window||[-1,-1];
    const xFor=t=>28+264*(t-280)/110;
    const within=t=>left>=0&&right>=0&&t>left&&t<=right;
    function move(i,j){
      const edge=i%2,range=[left,right];
      range[edge]=clamp(i<2?(range[edge]<0?(edge?390:280):range[edge])+j:j,280,390);
      m.window=range;
      const valid=times.filter(t=>t>range[0]&&t<=range[1]);
      if(!range.includes(-1)&&valid.length===1)pick(0,times.indexOf(valid[0]));
      else v[0]=null;
    }
    const shown=t=>t<0?'—':timeOf(t);
    const count=times.filter(within).length;
    return {
      move,
      trace(x,y,start){
        const t=280+slideTo(x,28,264,111);
        const ticketTime=times.find(n=>Math.abs(n-t)<=2);
        move(start.y<95?2:3,ticketTime??Math.round(t/5)*5);
      },
      // A service merely isolated by chance does not corroborate the two
      // clock readings at the window. Old drafts contain only the train.
      valid:!m.window||(left===292&&right===335),
      art:()=>rect(6,5,308,182,wash,honey,5)+
        (left>=0&&right>left?rect(xFor(left),43,xFor(right)-xFor(left),109,'#bed0bd',blue):'')+
        line('M14 93H306M14 101H306',ink,2)+each(29,i=>line('M'+(20+i*10)+' 89v16',ink,2))+
        each(2,i=>{
          const t=i?right:left,y=i?153:41;
          return runner(28,y,264,23,t<0?-1:(t-280)/5,4)+
            word(160,i?174:19,(i?'보고 시각  ':'무사 확인  ')+shown(t),blue);
        })+
        times.map((t,j)=>{
          const x=xFor(t),y=j%2?124:69,on=within(t);
          return line('M'+x+' 97V'+y,ink,2)+rect(x-26,y-13,52,26,on?blue:parchment,honey,4)+
            word(x,y,timeOf(t),on?parchment:ink)+dot(x,97,5,on?copper:blue);
        }).join(''),
      miss:left<0||right<0?'어떤 열차가 홈에 대기 중이었나요?':'‘'+(v[0]||'—')+'’만 남았어요. 시각도 창구 기록과 맞나요?',
      info:left<0||right<0?(v[0]?'이전 기록 · '+v[0]:'04:40 ~ 06:30'):left>=right?'두 시각의 앞뒤를 살펴요.':
        count!==1?'시간대에 든 열차 '+count+'대':v[0]+(idx[0]===2?' · 대기':''),
      controls:()=>each(2,i=>'<div class="wp-counter">'+keycap(i,-1,'−')+'<span>'+(i?'보고 ':'확인 ')+shown(i?right:left)+'</span>'+keycap(i,1,'＋')+'</div>')+
        keycap(0,-5,'확인 −5분')+keycap(0,5,'확인 ＋5분')+keycap(1,-5,'보고 −5분')+keycap(1,5,'보고 ＋5분')
    };
  }

  // Amounts are in sen. The fixed wrapping cloth goes on the same ticket as
  // the four layers. Cost changes with the outfit, never with its verdict.
  const clothCost=[[380,450,800],[90,160],[0,50,70],[150,80,20]];
  const apparel=['옷','띠','앞치마'];
  function tailor({v,m,idx,pick,options}){
    const [cloth,belt,apron,face]=idx;
    const price=m.face??clothCost[3][face]??null;
    const tracing=m.settle!=null;
    const account=n=>{m.settle=clamp(n,0,1000)};
    const left=1000-60-(price||0)-idx.slice(0,3).reduce((n,j,i)=>n+(clothCost[i][j]||0),0);
    const bill=n=>(n<0?'−':'')+Math.floor(Math.abs(n)/100)+'엔 '+Math.abs(n)%100+'전';
    const fill=['#816150','#405766','#986556'][cloth]||'#b7ac90';
    function pattern(x,y,j,n){
      const fabric=j===0?['#816150','#405766','#986556'][n]:j===1?'#554533':['#c2b892','#fff8de','#243745'][n];
      if(j===3){
        if(!n)return group(x,y,dot(-8,0,7,'none')+dot(8,0,7,'none')+line('M-2 0h4',ink,2));
        if(n===1)return group(x,y,line('M-15 5Q-7 -9 0 -3Q9 -9 15 5Q6 2 0 3Q-6 2 -15 5',ink,1,ink));
        return rect(x-5,y-6,10,13,gold,ink,3)+line('M'+(x-2)+' '+(y-3)+'v6',parchment,2);
      }
      if(j===1)return rect(x-16,y-(n?6:3),32,n?13:7,fabric);
      const swatch=rect(x-14,y-14,28,28,fabric,ink,2);
      if(j===2)return swatch+(n?'':line('M'+(x-12)+' '+(y+12)+'l24 -24',copper,2));
      return swatch+(n===0?each(9,h=>dot(x+(h%3-1)*7,y+(Math.floor(h/3)-1)*7,1.5,wash,'none')):
        n===1?each(4,h=>line('M'+(x-9+6*h)+' '+(y-13)+'v26',wash,2)):'');
    }
    function place(price){
      m.face=clamp(price,0,200);
      pick(3,clothCost[3].indexOf(m.face));
    }
    function move(i,j){
      if(i===4)return account((m.settle||0)+j);
      if(m.settle==null)m.checkout=true;
      if(i===3)place((price||0)+j);
      else pick(i,j);
    }
    return {
      move,
      trace(x,y,start,drag){
        const i=region(start.y,4,192);
        if(start.x>=150){if(start.y>143)account(10*slideTo(x,168,132,101));return}
        if(m.settle==null)m.checkout=true;
        if(i===3)place(10*slideTo(x,16,118,21));
        else move(i,region(drag&&x>=150?start.x:x,clothCost[i].length,150));
      },
      art:()=>each(3,i=>each(clothCost[i].length,j=>{
        const x=(j+.5)*150/clothCost[i].length,y=24+i*48;
        return rect(x-22,y-21,44,42,idx[i]===j?'#dfb368':parchment,idx[i]===j?copper:honey,4)+pattern(x,y,i,j);
      }))+
        word(75,154,price===null?'노점':price+'전')+runner(16,173,118,21,price===null?-1:price/10,5)+
        rect(153,3,164,186,'#6d5441',ink,72)+rect(160,9,150,174,'#bec9bf',gold,72)+
        group(235,0,
          line('M-23 58L-51 73L-56 126L-34 129L-28 106L-35 170H35L28 106L34 129L56 126L51 73L23 58Z',ink,2,fill)+
          (cloth===1?each(9,i=>line('M'+(-23+i*5.75)+' 62v106',wash,1)):cloth===0?
            each(63,i=>dot(-23+(i%7)*7.6,68+Math.floor(i/7)*12,1.5,wash,'none')):'')+
          line('M-21 59L3 92M20 59L-10 106',wash,4)+
          (belt>=0?rect(-30,97,60,belt?16:7,'#503728'):'')+
          (apron>0?rect(-27,110,54,44,apron===1?'#fff8de':'#263955')+line('M-22 148H22',gold,1):'')+
          dot(0,38,21,'#efc699',ink)+line('M-21 34Q-19 7 6 17Q23 19 21 37L12 29Q-6 37 -21 34Z',ink,2,ink)+
          dot(-8,40,2,ink)+dot(8,40,2,ink)+line('M-7 50H7',ink,1)+
          (face<0?'':face===2?rect(-3,48,5,5,gold,ink,1):pattern(0,face?50:40,3,face)))+
          rect(154,143,161,46,parchment,honey,6)+word(234,154,tracing?bill(m.settle):'거스름돈',blue)+
          runner(168,175,132,21,tracing?m.settle/50:-1,5),
      pending:m.checkout&&!tracing,valid:!tracing||m.settle===left,
      info:'보자기 포함 '+bill(1000-left)+' / '+(v[3]||'노점'),
      controls:()=>apparel.map((s,i)=>panel(i,s,v[i],options(i).map((item,j)=>item+' '+bill(clothCost[i][j])),idx[i])).join('')+
        '<div class="wp-counter">'+keycap(3,-10,'−',null,!price)+'<span>노점 · '+(price??'—')+'전</span>'+keycap(3,10,'＋',null,price===200)+'</div>'+
        fold(4,'거스름돈 · '+(tracing?bill(m.settle):'—'),[-100,-10,10,100].map(d=>
          keycap(4,d,(d<0?'−':'＋')+(Math.abs(d)===100?'1엔':'10전'),null,d<0?!m.settle:m.settle===1000)).join('')),
      miss:tracing&&m.settle!==left?'건넨 지폐와 물건값, 거스름돈을 다시 합쳐요.':left<0?'가진 돈을 넘겼어요. 가게에서 본 차림과 값표를 대조해요.':'‘'+(v[3]||'—')+'’에 눈길이 가요. 신문에 실린 사람과 점원의 차림을 구별했나요?'
    };
  }
  // The measuring instruments keep raw readings in the draft. On an old
  // save there may only be an interpreted entry, with no gauge reading.
  const fold=(id,label,inner)=>'<details class="wp-part" data-part="rig:'+id+'"><summary>'+esc(label)+'</summary><div>'+inner+'</div></details>';
  const control=(id,label,num,lo,hi,fast=0)=>fold(id,label,
    (fast?keycap(id,-fast,'−'+fast,null,num===lo):'')+keycap(id,-1,'−',null,num===lo)+
    keycap(id,1,'＋',null,num===hi)+(fast?keycap(id,fast,'＋'+fast,null,num===hi):''));
  const knob=(label,lo,hi,format=n=>n,fast=0)=>({label,lo,hi,format,fast});
  const pct=(n,a,b)=>(n-a)/(b-a);
  const op=(x,labels)=>x==null?'—':labels[x];
  const combine=(arr,cut=3)=>arr.filter(Boolean).slice(0,cut).join(' / ')||'—';
  const bg=()=>rect(4,4,312,100,wash,honey,6);

  const rail=(x,y,w)=>line('M'+x+' '+(y-6)+'h'+w+'m0 12h-'+w,ink,2)+
    each(Math.floor(w/12),i=>line('M'+(x+6+12*i)+' '+(y-10)+'v20',ink,2));
  const register=(s,i,j)=>s.pick(i,j==null?-1:j);
  const ready=(...a)=>a.every(x=>x!=null);
  function bench(s,knobs,read,display,summary,miss,more=()=>'',valid=true,custom=null){
    const a=s.m.values||[],n=knobs.length;
    const at=i=>192-(n-.5-i)*43;
    function put(i,num){
      const t=knobs[i];
      if(!t)return;
      const after=a.slice();after[i]=clamp(num,t.lo,t.hi);
      s.m.values=after;
      read(after,i);
    }
    function change(i,j){
      const t=knobs[i];
      if(t)put(i,(a[i]??(j>0?t.lo-j:t.hi-j))+j);
      else if(custom?.move)custom.move(i,j);
    }
    const name=(t,i)=>a[i]==null?'—':t.format(a[i]);
    return {
      move:change,
      trace(x,y,start,drag){
        const top=192-n*43;
        if(start.y<top&&custom?.trace)return custom.trace(x,y,start,drag,put);
        const i=region(start.y-top,n,43*n),t=knobs[i];
        if(start.y<top)return;
        if(start.x<85)return;
        put(i,t.lo+slideTo(x,101,196,t.hi-t.lo+1));
      },
      pending:!!s.m.values&&knobs.some((_,i)=>a[i]==null),
      art:()=>display(a)+knobs.map((t,i)=>{
        const y=at(i),steps=t.hi-t.lo,divisions=Math.min(steps,20);
        const mark=a[i]==null?-1:pct(a[i],t.lo,t.hi)*divisions;
        return rect(4,y-20,312,40,i%2?'#f4e1bd':parchment,honey,3)+word(47,y-9,t.label,blue)+
          word(47,y+9,name(t,i))+runner(101,y,196,divisions+1,mark,steps>10?5:1);
      }).join(''),
      info:summary(a),miss:miss(a),
      controls:()=>knobs.map((t,i)=>control(i,t.label+' · '+name(t,i),a[i],t.lo,t.hi,t.fast)).join('')+more(a),
      valid
    };
  }

  // One owner may account for several observations. Keep the stack selected
  // until a stamp is chosen. Moving any single sheet never clears the others.
  const stacks={
    wardrobe:[['소매','구두','시계','칼라','머리','속옷','주머니'],['공들임','평소대로','서두름'],'매무새와 주머니의 익숙한 자리를 대조해요.'],
    habits:[['입구','모자','외투','술','잔','지시'],['평소대로','다름'],'잔을 꺼낸 손과 술을 따른 양을 따로 견줘요.'],
    reread:[['위장','발코니','사격','연정','가담'],['선다','무너짐','근거 없음'],'반박된 주장과 아직 비어 있는 증거를 구분해요.'],
    napkin:[['열쇠','지갑','권총','구두','거짓말','술병','창틀','빌린 돈','손목','소매','총성','틀니'],['맨더슨','마로','컵플스'],'주인의 지시와 지시를 실행한 행동을 나눠요.'],
    board:[['원숭이','사다리','판자','옷장','문 뒤','칼'],['문간','수색','검댕','두 손','칠','퍼티','유보'],'행동보다 먼저 생긴 흔적도 있나요?']
  };
  function sheets(s){
    const {k,m,v,idx,pick,meaning,L,options}=s;
    const [captions,groups,question]=stacks[k],n=captions.length,N=groups.length;
    const col=n>9?6:n<=6?3:4,w=312/col;
    const rowCount=Math.ceil(n/col),dy=116/rowCount;
    const chosen=m.bundle||[],groupW=312/N;
    const card=p=>region(p.y-4,rowCount,116)*col+region(p.x-4,col,312);
    const bot=x=>region(x-4,N,312);
    function stamp(j,items=chosen){
      if(j<0||j>=N)return;
      for(const i of items)pick(i,j);
      m.bundle=[];
    }
    function move(i,j){
      if(i===1)return stamp(j);
      if(i!==0||j<0||j>=n)return;
      m.bundle=chosen.includes(j)?chosen.filter(x=>x!==j):chosen.concat(j);
    }
    const recent=idx.slice(0,n),counts=groups.map((_,j)=>recent.filter(y=>j===y).length);
    const many=counts.indexOf(Math.max(...counts));
    const holder=recent.findIndex(y=>y===many);
    const marked=(i)=>chosen.includes(i);
    return {
      move,
      trace(x,y,start,drag){
        if(start.y>122){if(y>122)stamp(bot(x));return}
        const i=card(start);if(i>=n)return;
        if(drag&&y>=127)return stamp(bot(x),marked(i)?chosen:[i]);
        if(!drag||card({x,y})===i)move(0,i);
      },
      art:()=>each(n,i=>{
        const x=5+w*(i%col),y=5+Math.floor(i/col)*dy;
        return rect(x,y,w-3,dy-4,marked(i)?blue:parchment,marked(i)?blue:honey,4)+
          word(x+(w-3)/2,y+dy/2-10,captions[i],marked(i)?parchment:ink)+
          word(x+(w-3)/2,y+dy/2+9,groups[idx[i]]||'—',marked(i)?parchment:copper);
      })+each(N,j=>{
        const x=4+j*groupW;
        return rect(x+1,126,groupW-3,61,'#4c3425',ink,5)+word(x+groupW/2,144,groups[j],parchment)+
          each(counts[j],i=>line('M'+(x+groupW/2+(i-(counts[j]-1)/2)*6)+' 166v12',gold,3));
      }),
      controls:()=>fold(0,'묶을 기록 · '+chosen.length,each(n,i=>keycap(0,i,L.labels[i],marked(i))))+
        fold(1,'묶음에 찍을 도장',each(N,j=>keycap(1,j,options(0)[j],null,!chosen.length)))+
        (k==='habits'?meaning(6,'마틴의 시야'):''),
      info:chosen.length?combine(chosen.map(i=>L.labels[i]),2)+(chosen.length>2?' 외 '+(chosen.length-2)+'개':''):
        '분류 '+recent.filter(y=>y>=0).length+' / '+n,
      miss:holder<0?question:'‘'+L.labels[holder]+'’와 같은 도장이 '+counts[many]+'곳에 있어요. '+question
    };
  }

  function leather(s){
    const {v,meaning}=s;
    const read=([width,dust])=>{
      register(s,0,width==null?null:width<3?0:width>3?1:2);
      register(s,1,dust==null?null:dust<3?1:dust>5?0:2);
    };
    return bench(s,[knob('발 너비',0,7,n=>['좁음','좁음','좁음','골과 같음','넓음','넓음','넓음','넓음'][n]),
      knob('밑창',0,8,n=>n<3?'회색':n>5?'붉은색':'흙빛')],read,([width,dust])=>{
      const x=48+4*(width??3),tear=Math.max(0,x-60);
      return bg()+group(86,55,
        line('M-60 -8Q-68 -42 -31 -42H33Q60 -40 60 -3V24Q48 43 -22 42Q-60 43 -60 -8Z',ink,3,'#5c4537')+
        rect(-x,-17,x*2,38,'#c3955b',ink,9)+each(4,j=>line('M'+(-39+j*26)+' -25v'+(21-tear)+'m0 '+tear*2+'v26',parchment,3))+
        line('M-52 -17H52',ink,2))+
        group(234,52,rect(-54,-40,108,80,'#735445',ink,22)+each(5,i=>line('M-42 '+(-30+i*15)+'h84',ink,3))+
          (dust==null?'':each(7,i=>dot(-20+(i*23)%47,-17+(i*31)%42,5,dust<3?'#b8b5a6':dust>5?'#e47f57':'#9b793d',ink))));
    },([width])=>width==null?'구두골과 발등':width>3?'실밥이 벌어져요.':'가죽이 붙어 있어요.',
      ([width])=>width>3?'힘을 빼면 틈은 붙어요. 물 자국과 재킷이 남은 자리도 맞나요?':'가죽이 붙었어요. 이 상태에서 끊긴 실밥은 어떻게 생겼을까요?',
      ()=>meaning(2,'의치 그릇')+meaning(3,'재킷')+meaning(4,'침실에 들어온 이'));
  }
  function keyring(s){
    const read=([ring,key])=>register(s,0,ready(ring,key)?ring===1?0:key===1?1:2:null);
    return bench(s,[knob('고리',0,1,n=>n?'묶음':'풀림'),knob('큰 열쇠',0,1,n=>n?'바깥':'못')],read,([ring,key])=>{
      const off=ring===1;
      return bg()+rect(17,10,140,87,'#70422e',ink,6)+rect(165,10,24,88,'#5f584e',ink)+
        rect(58,37,74,28,blue,ink,4)+rect(off?70:119,44,61,14,gold)+
        line(off?'M41 50Q30 9 88 35L92 65Q28 91 41 50':'M44 50Q20 90 58 93Q93 90 44 50',copper,6)+
        dot(43,48,6,gold)+group(key===1?225:269,39,dot(0,0,13,'none',ink)+line('M0 13v32h14v-9',gold,7))+
        word(245,16,key==null?'열쇠':key?'문밖':'나무못');
    },([ring,key])=>!ready(ring,key)?'현관의 빗장':ring?'작은 열쇠가 돌아가요.':key?'큰 열쇠가 필요해요.':'걸쇠만 풀렸어요.',
      ([ring,key])=>ring?'고리를 묶었어요. 이모가 마지막에 본 모습도 같았나요?':key?'큰 열쇠를 밖에 뒀어요. 집을 나선 뒤 누가 못에 걸었나요?':'빗장이 남아요. 나간 문과 새벽에 남은 사람을 다시 세어 봐요.',
      ()=>s.meaning(1,'모틀레이크의 길')+s.meaning(2,'집에 남은 사람'));
  }
  function trial(s){
    // Keep the chosen window and the physical positions in drafts from 196.
    if(s.m.values&&!s.m.frameSteps){
      const [key,screw,win]=s.m.values;
      s.m.values=[key==null?null:key<2?0:key<5?1:2,screw==null?null:+(screw>2),win??null];
    }
    s.m.frameSteps=true;
    const read=([key,screw,win])=>{
      register(s,0,key==null?null:[1,2,0][key]);
      register(s,1,screw==null?null:1-screw);
      register(s,2,win==null?null:win?1:0);
    };
    return bench(s,[knob('열쇠',0,2,n=>['바닥','헐거움','잠김'][n]),knob('나사',0,1,n=>n?'박힘':'빠짐'),
      knob('창',0,2,n=>['둘 잠김','왼쪽 엶','오른쪽 엶'][n])],read,([key,screw,win])=>
      rect(5,5,310,52,'#82543a',ink,5)+dot(46,29,16,blue)+
        (key==null?'':group(46,key===0?49:29,line('M0 0h31v6',gold,5)+dot(0,0,8,parchment),[-10,0,90][key]))+
        rect(128,10,35,43,gold)+each(2,i=>line('M'+(91+26*(screw??0))+' '+(22+i*20)+'l32 '+(screw===1?6:0),ink,5))+
        each(2,i=>rect(185+i*62,9,55,44,'#c8d4c8')+line('M'+(212+62*i)+' 9v44m-27 -20h54',ink,2)+
          line('M'+(212+62*i)+' 31l'+(win===i+1?'0 -15':'16 0'),copper,6)),
      ([,screw,win])=>!ready(screw,win)?'법정 증거물':(screw?'휜 나사':'곧은 나사')+(win?' / 열린 창':' / 잠긴 창'),
      ([key,screw])=>screw===0?'이대로면 나사가 곧게 빠져요. 토막에 남은 상처도 같나요?':key===0?'열쇠가 바닥에 있어요. 그렇다면 촛불을 댄 구멍을 막은 것은 무엇일까요?':key===1?'문을 부술 때 헐거운 열쇠가 어느 쪽으로 돌아갔을까요?':'이모가 마신 차만으로 두 사람의 늦잠을 설명할 수 있나요?',
      ()=>s.meaning(3,'늦잠')+s.meaning(4,'들어간 이'));
  }
  const seconds=t=>Math.floor(t/60)+'분 '+t%60+'초';
  function shots(s){
    const read=([clock,place])=>{
      register(s,4,clock==null?null:clock<6?0:clock>=60?2:1);
      register(s,3,place==null?null:place<3?0:place<=6?1:2);
    };
    return bench(s,[knob('간격',0,66,n=>seconds(n*10),6),knob('쏜 곳',0,9,n=>n<3?'문':n<=6?'침대':'창')],read,
      ([clock,place])=>bg()+dot(57,54,40,parchment)+each(12,i=>group(57,54,line('M0 -36v6',honey,2),' '+30*i))+
        (clock==null?word(57,54,'간격'):group(57,54,line('M0 0V-31',copper,3),clock*60)+group(57,54,line('M0 0V-20',ink,4),clock)+dot(57,54))+
        rect(120,22,22,56,ink)+rect(177,12,65,49,'#c9bfa5')+rect(182,17,19,38,parchment)+rect(276,18,28,39,'#c4d4d1')+
        line('M122 84H292',honey,3)+(place==null?'':dot(122+place*18.8,84,9,copper)),
      ([clock])=>(clock==null?'10초 단위로 조정':seconds(clock*10))+' / '+(s.v[3]||'쏜 곳을 짚어요.'),
      ([clock])=>clock==null?'체스터의 걸음을 재어 봐요.':'재연도 '+seconds(clock*10)+'였나요? 잠옷과 베개에 남은 자국도 견줘요.',
      ()=>s.meaning(0,'문을 연 손')+s.meaning(1,'불을 켠 손')+s.meaning(2,'줄리아의 자세'),!s.m.values||s.m.values[0]===20,
      {trace(x,y,start,drag,put){if(start.x>108)put(1,slideTo(x,122,169,10))}});
  }

  // The bookmark is a real entered page, including intermediate numbers.
  function indexer({m,v}){
    const names=['상처','총','덧신','렉스'],i=m.leaf??0;
    const digits=m.leaves?.[i]||(/쪽$/.test(v[i])?[...v[i].slice(0,-1).padStart(3,'0')].map(Number):v[i]==='없음'?[0,0,0]:[]);
    function put(row,n){
      (m.leaves??={})[i]=digits.slice();m.leaves[i][row]=n;
      const d=m.leaves[i];
      v[i]=!ready(d[0],d[1],d[2])?null:+d.join('')?Number(d.join(''))+'쪽':'없음';
      if(v[i]&&digits[row]==null){
        const next=[1,2,3].map(step=>(i+step)%4).find(j=>!v[j]);
        if(next!=null)m.leaf=next;
      }
    }
    function move(row,j){
      if(row===3)m.leaf=j;
      else put(row,shift(digits[row]??-1,j,10));
    }
    return {move,trace(x,y,start){
      if(start.y<53)move(3,region(x,4));
      else put(region(start.y-53,3,139),slideTo(x,61,235,10));
    },
      art:()=>each(4,j=>rect(80*j+3,4,74,44,j===i?blue:wash)+word(80*j+40,17,names[j],j===i?parchment:ink)+
        word(80*j+40,36,v[j]||'—',j===i?parchment:copper))+
        each(3,j=>word(24,75+j*46,['백','십','일'][j])+each(10,d=>{
          const y=75+j*46,x=61+235*d/9;
          return rect(x-12,y-20,24,40,d===digits[j]?blue:parchment,honey,4)+word(x,y,d,d===digits[j]?parchment:ink);
        })),
      info:'책갈피 '+names[i]+' / '+[0,1,2].map(j=>digits[j]??'–').join('')+'  (000은 없음)',
      controls:()=>panel(3,'사건',names[i],names,i)+each(3,j=>control(j,['백의 자리','십의 자리','일의 자리'][j]+' · '+(digits[j]??'—'),digits[j],-1,10)),
      miss:'‘'+names[i]+'’에 끼운 '+(v[i]||'기록')+'에서 물건이 쓰인 방법도 같나요?'};
  }
  function jacket(s){
    const things=['문어','아기','도끼','빈손'],{v,pick,meaning,idx}=s;
    const seen=idx[3]<0?-1:idx[3],bundle=[1,2,3][idx[5]]??-1;
    function move(i,j){pick(i===0?3:5,j)}
    return {
      move,trace(x,y,start,drag){
        const j=region(x-131,3,177);
        if(start.y<75){if(start.x<160)move(0,region(start.x,2,160));if(drag&&start.x<160&&x>=131&&x<=308&&y>=105)move(1,j)}
        else if(x>=131&&x<=308&&y>=105)move(1,j);
      },
      art:()=>bg()+word(239,33,'계단')+each(2,j=>ticket(45+78*j,36,things[j],seen===j,71))+
        line('M13 91h294',honey,2)+line('M18 129L54 100L73 107L94 101L125 126L105 143L96 133L96 182H40V133L31 145Z',ink,2,blue)+
        line('M70 109V179',gold,2)+word(69,155,bundle<0?'제복':things[bundle],parchment)+
        each(3,j=>ticket(160+58*j,140,things[j+1],j+1===bundle,53))+
        (seen>=0&&bundle>=0?line('M'+(45+78*seen)+' 56L'+(160+58*(bundle-1))+' 118',copper,3):''),
      controls:()=>panel(0,'창에 보인 것',v[3],things.slice(0,2),seen)+panel(1,'윗도리에 싼 것',v[5],things.slice(1),idx[5])+
        meaning(0,'신음')+meaning(1,'피리 소리')+meaning(2,'유리의 액체')+meaning(4,'뛰어든 사람'),
      info:'창 · '+(things[seen]||'—')+' / 제복 · '+(things[bundle]||'—'),
      miss:'창에서 계단까지 무엇이 이어졌나요? 윗도리를 벗은 때와 소리가 난 때를 견줘요.'};
  }

  function ticketPunch({v,m,idx,pick,meaning}){
    const stations=['Y','B','H','N'];
    const a=m.from??(v[0]?0:-1),b=m.to??[2,1,3][idx[0]]??-1;
    function route(from,to){
      m.from=from;m.to=to;
      pick(0,from===to?-1:[-1,1,0,2][to]);
    }
    function move(i,j){route(i?a:j,i?j:b)}
    return {move,trace(x,y,start,drag){
      if(drag&&start.y<94&&y>95)route(region(start.x,4),region(x,4));
      else move(start.y<95?0:1,region(x,4));
    },
      art:()=>rect(5,4,310,184,'#e7c089',copper,6)+word(160,19,'출발')+word(160,173,'도착')+
        line('M8 96H311',copper,3)+
        (a>=0&&b>=0?line('M'+(43+78*a)+' 72L'+(43+78*b)+' 120',ink,4):'')+
        each(2,i=>each(4,j=>{
          const x=43+j*78,y=i?137:54;
          return dot(x,y,24,(i?b:a)===j?blue:parchment,ink)+word(x,y,stations[j],(i?b:a)===j?parchment:ink);
        })),
      pending:a<0||b<0,valid:a===0&&b>0,
      controls:()=>panel(0,'출발',stations[a],stations,a)+panel(1,'도착',stations[b],stations,b)+meaning(1,'여행의 목적'),
      info:(stations[a]||'—')+' → '+(stations[b]||'—'),
      miss:a!==0?'표에서 발과 행은 어느 쪽에 적혀 있나요?':'이 표에서 내리는 역과 보따리의 쓰임이 이어지나요?'};
  }
  // These case files store continuous readings. Give each distinct clue
  // one stop without invalidating an old reading or a restored undo frame.
  function clueStops(s,indices,knobs,read,...rest){
    const project=(a,toGauge)=>a?.map((n,i)=>{
      const rows=indices[i];
      if(!rows||n==null)return n;
      return toGauge?rows.findIndex(([lo,hi])=>lo<=n&&n<=hi):rows[n][0];
    });
    return bench({...s,m:{values:project(s.m.values,true)}},knobs,(a,i)=>{
      const raw=project(a,false);
      s.m.values=raw;
      read(raw,i);
    },...rest);
  }
  function hair(s){
    const read=([toe,colour,rail])=>{
      const animal=toe===2?(colour?2:1):toe===1?0:3;
      register(s,0,ready(toe,colour)?animal:null);
      register(s,1,rail==null?null:rail<3?1:rail<6?0:2);
    };
    return clueStops(s,{2:[[0,2],[3,5],[6,8]]},
      [knob('발끝',1,4,n=>n+'갈래'),knob('털빛',0,1,n=>n?'희다':'검다'),knob('선로',0,2,n=>['B 쪽','육교','H 구내'][n])],
      read,([toe,colour,p])=>rect(4,5,312,50,wash,honey,4)+each(toe||0,i=>group(39+12*(i-(toe-1)/2),26,
       line('M0 18Q-10 4 0 -14Q10 4 0 18',ink,1,'#6d4c34')))+
       each(4,i=>line('M'+(83+9*i)+' 48l5 -24l-4 -12m4 12l5 -10',colour?'#fffef5':ink,3))+
       rail(151,36,147)+word(156,15,'B')+word(289,15,'H')+(p==null?'':dot(159+p*65,36,7,copper)),
       ()=>combine(s.v)||'비교할 표본',
       ([n])=>n===2?'발끝만 같아도 털빛과 선로가 다를 수 있어요. 선로공은 어느 역에 가까웠나요?':'찍힌 발굽과 털끝을 서로 바꿔 세지는 않았나요?');
  }

  // Patrol entries are the mornings. The dates to match are the preceding
  // nights. Monthly rules start over on the first, weekly ones never reset.
  const fairs=[[4,7],[1,14],[7,10],[5,10],[1,5],[0,0],[3,7]];
  function market(s){
    const notes=[10,17,24,31];
    const slots=([first,period])=>Array.from({length:36},(_,i)=>i+1).filter(n=>{
      const d=period===7?n:(n-1)%28+1;
      return period>0&&first>0&&d>=first&&(d-first)%period===0&&!(period===14&&d>15);
    });
    const read=([first,period])=>{
      register(s,0,fairs.findIndex(([a,b])=>a===first&&b===period));
      if(ready(first,period)&&!s.v[0])s.v[0]='표 밖의 일정';
    };
    const explanation=([first,period])=>!ready(first,period)?'도난 밤과 행사일을 포개요.':
      (s.v[0]||'표에 없는 일정')+' / '+notes.filter(n=>slots([first,period]).includes(n)).length+'곳 겹침';
    return bench(s,[knob('2월 시작',0,7,n=>n?n+'일':'없음'),knob('간격',0,14,n=>n?n+'일':'없음',5)],read,
      a=>bg()+word(43,25,'도난')+word(43,61,'행사')+each(36,i=>{
        const n=i+1,x=79+i*6.5;
        return line('M'+x+' 36v'+(n===29?58:11),n===29?copper:honey,n===29?2:1)+
          (notes.includes(n)?dot(x,22,6,copper):'')+
          (slots(a).includes(n)?dot(x,61,6,blue):'');
      })+word(107,86,'2월')+word(286,86,'3월'),
      explanation,a=>'겹치는 밤은 '+notes.filter(n=>slots(a).includes(n)).length+'곳이에요. 날마다의 장과 요일마다의 장을 구별해요.');
  }
  function pod(s){
    const read=([arms,curl])=>{
      register(s,0,arms===1?2:arms===8&&curl!=null?(curl>=2?1:0):null);
      if(ready(arms,curl)&&!s.v[0])s.v[0]=arms+'갈래';
    };
    return clueStops(s,{1:[[0,0],[1,1],[2,3]]},
      [knob('갈래',1,12,n=>n+'개'),knob('끝',0,2,n=>['둥글게','곧게','갈고리'][n])],
      read,([arms,curl])=>bg()+dot(90,54,47,'#e2bd86',honey)+(arms===1?dot(90,54,22,copper,ink):
       each(arms||0,i=>group(90,53,line('M0 0Q-12 -23 0 -35Q14 -21 0 0Z',ink,1,'#89613c')+
         line('M0 -34q'+((curl||0)*2)+' -9 '+((curl||0)*4)+' '+(curl>=2?1:-6),ink,2)+dot(0,-22,4,gold),i*360/arms)))+
       group(228,53,dot(0,0,43,parchment,ink)+line('M30 30l15 15',ink,6)+
         line('M-12 31Q-25 -3 -8 -17Q'+(curl>=2?'28 -38 22 -1Q13 -16 3 -9':'-6 -31 0 -23')+'L6 31',ink,3,'#90633c')),
      ([arms])=>s.v[0]||(!arms?'식물지와 대조':'표본의 갈래와 끝을 살펴요.'),
      ([arms,curl])=>arms===1?'둥근 열매라면 바닥에서 주운 조각의 모양이 나올까요?':curl<2?'곧게 뻗은 끝을 가지의 표본에 대 봐요.':'굽은 부분과 묘지에서 본 가지의 냄새가 이어지나요?',
      ()=>s.meaning(1,'주로 쓰는 곳'));
  }
  function seal(s){
    // Rebuild the two surviving parts of the stamp independently.
    const words=['H시','H역'],roads=['혼마치','앞','기관고 뒤'];
    const read=([place,street])=>{
      register(s,0,place===0&&street===2?0:place===1&&street===1?1:place===0&&street===0?2:null);
      if(ready(place,street)&&!s.v[0])s.v[0]='번호부 밖의 주소';
    };
    return bench(s,[knob('도장 위',0,1,j=>words[j]),knob('도장 밑',0,2,j=>roads[j])],read,
      ([place,street])=>bg()+rect(19,12,103,84,parchment,copper)+rect(23,16,95,76,'none',copper)+
        word(70,37,op(place,words),copper)+line('M25 54H117',copper,2)+word(70,74,op(street,roads),copper)+
        each(3,i=>rect(141,10+30*i,164,27,s.idx[0]===i?blue:parchment,honey)+
          word(223,24+30*i,s.options(0)[i],s.idx[0]===i?parchment:ink)),
      a=>s.v[0]||(ready(...a)&&a.length===2?'번호부에 없는 주소':'붉은 도장의 주소'),
      ([place])=>place?'역과 도시를 가리키는 글자가 같았나요?':'잉크가 번진 곳의 앞뒤 글자를 다시 견줘요.');
  }
  function hothouse(s){
    const read=([roof,day,hour])=>{
      register(s,0,roof==null?null:roof<=1?2:roof<=3?1:0);
      register(s,1,ready(day,hour)?day===5&&hour>=16?0:day===6&&hour<9?1:day===0&&hour>=9&&hour<16?2:null:null);
      if(ready(day,hour)&&!s.v[1])s.v[1]='월화수목금토일'[day]+'요일 '+hour+'시';
    };
    return clueStops(s,{0:[[0,1],[2,3],[4,5]],2:[[5,8],[9,15],[16,20]]},
      [knob('지붕',0,2,n=>['천막','목조','유리'][n]),knob('요일',0,6,n=>'월화수목금토일'[n]+'요일'),
      knob('해의 높이',0,2,n=>['새벽','낮','저녁'][n])],read,
      ([roof,day,hour])=>rect(4,4,312,54,hour===2?'#e8b376':'#dddbc0',honey)+
        (hour==null?'':dot(126+80*hour,hour===1?18:41,10,gold,copper))+
        line('M18 51V28L59 8L100 28V51Z',ink,2,roof===2?'#b3d3d3':roof===1?'#946847':'#e5cc98')+
        each((roof??0)+1,i=>line('M'+(19+80*i/((roof??0)+1))+' 29v22',ink,1.5)),
      ()=>combine(s.v),
      ([,day,hour])=>hour===0?'해가 떠오를 무렵이에요. 주인이 장터에 간 때와 맞나요?':'지붕의 재료와 장이 선 날까지 같은 곳인가요?');
  }
  const diary=d=>(d<18?'2월 '+(11+d):'3월 '+(d-17))+'일';
  function receipt(s){
    const read=([a,b])=>{
      register(s,0,[0,14,22].indexOf(a));register(s,1,[21,28,30].indexOf(b));
      if(a!=null&&!s.v[0])s.v[0]=diary(a);
      if(b!=null&&!s.v[1])s.v[1]=diary(b);
    };
    return bench(s,[knob('들뜸',0,30,diary,7),knob('실망',0,30,diary,7)],read,
      ([a,b])=>bg()+each(5,i=>rect(12+61*i,10,52,52,i===4?'none':parchment,honey)+
        word(38+61*i,24,['2/11','2/18','2/25','3/4','3/11'][i])+
        (i===4?line('M262 40h34',honey,2):dot(38+61*i,46,9,'none',copper)))+
        line('M38 81H299',ink,2)+each(2,i=>[a,b][i]==null?'':dot(38+[a,b][i]*8.7,81,i?6:10,i?blue:copper)),
      a=>ready(a[0],a[1])?(a[1]-a[0])+'일 차이 / '+'영수증과 대조':'영수증이 있던 자리',
      ([a,b])=>(b-a<10?'간격이 짧아요.':'도장이 끊어진 자리를 짚어요.')+' 여러 주에 걸쳐 누가 꽃을 샀나요?',
      ()=>s.meaning(2,'기관사'));
  }
  function wreath(s){
    const read=([year,month,spot])=>register(s,0,spot==null?null:spot<=2?1:spot<=5?0:2);
    return clueStops(s,{2:[[0,2],[3,5],[6,8]]},
      [knob('쇼와',1,9,n=>n+'년'),knob('달',1,12,n=>n+'월'),knob('자리',0,2,n=>['묘지','육교','승강장'][n])],
      read,([y,m,p])=>rect(4,5,312,50,wash,honey)+rail(108,38,192)+rect(226,12,69,16,blue)+
        each(3,i=>rect(21+i*24,20,17,28,'#858071'))+line('M105 52V14H195V52M101 14H202',ink,5)+
        (p==null?'':group([53,151,262][p],32,each(8,j=>dot(13*Math.cos(j*.785),13*Math.sin(j*.785),5,parchment,copper)))),
      a=>!ready(a[0],a[1])?'화환이 처음 달린 해와 달':a[0]+'년 '+a[1]+'월 / '+(s.v[0]||'화환의 자리'),
      a=>a[2]===0?'그곳에 기차가 지나가나요?':'기록부에 화환이 생긴 때와 위패 뒤 날짜가 맞나요?',
      ()=>'',!s.m.values||(s.m.values[0]===6&&s.m.values[1]===10));
  }

  function ash({m,v,idx,pick,meaning}){
    const out=m.out??(idx[1]===1?[0,1]:idx[1]===2?[0,1,2]:idx[1]===0?[1,2]:[]);
    const bits=['종이 물부리 왼쪽','종이 물부리 오른쪽','납작한 타원'];
    function move(_,i){
      m.out=out.includes(i)?out.filter(n=>n!==i):out.concat(i);
      pick(1,m.out.length===3?2:m.out.length===2?(m.out.includes(2)?0:1):-1);
    }
    return {
      move,trace(x,y,start){move(0,region(start.x,3))},
      art:()=>rect(6,5,308,117,'#876444',ink,48)+rect(14,13,292,100,'#453d34',honey,44)+
        rect(6,130,308,56,parchment,honey,3)+each(3,j=>{
          const dest=out.includes(j);
          return group(55+105*j,dest?158:56,
            rect(-30,-8,60,16,'#f6e6c5',ink,6)+rect(15,-8,16,16,j===2?gold:'#c8ba92')+
            rect(-31,-8,13,16,'#96938c',ink,2)+
            (j===2?line('M10 -8V7',copper,3):line('M15 -8V7',ink,1)),dest?0:(j-1)*39);
        })+word(160,98,'재떨이',parchment),
      controls:()=>fold(0,'밖으로 옮긴 꽁초 · '+out.length,each(3,j=>keycap(0,j,bits[j],out.includes(j))))+meaning(0,'손님의 신분'),
      info:'재떨이에 남은 꽁초 '+(3-out.length)+'개',
      miss:out.includes(2)?'금띠 꽁초를 치웠어요. 지배인이 쓰던 물부리의 모양이 같나요?':'남은 꽁초와 전화 교환수가 확인한 소속을 대조해요.'};
  }
  function lunch(s){
    const read=([start,end,bag])=>{
      register(s,0,ready(start,end)?start<12?0:start>15?2:1:null);
      register(s,1,bag==null?null:bag===0?2:bag===5?0:1);
    };
    const moved=s.m.values;
    return clueStops(s,{2:[[0,0],[1,4],[5,5]]},
      [knob('시작',9,18,n=>n+'시'),knob('소요',1,12,n=>n*5+'분'),knob('돈의 위치',0,2,n=>['창밖','두 곳','가방'][n])],
      read,([start,end,bag])=>rect(4,5,312,50,wash,honey,5)+
        line('M17 29H131',ink,2)+each(10,i=>line('M'+(17+12*i)+' 22v14',honey,2))+
        (start==null?'':dot(17+12*(start-9),30,6,copper))+
        rect(158,17,65,34,'#654c3b')+rect(176,10,29,8,ink)+
        line('M241 14H305V40L272 52L241 40Z',ink,2,blue)+
        (bag===0?word(131,16,'밖',copper):'')+each(bag===1||bag===2?1:0,i=>rect(173,22,34,22,parchment))+
        (bag===1?rect(257,19,30,18,parchment):''),
      ([t,h,n])=>ready(t,h)?timeOf(t*60)+' ~ '+timeOf(t*60+h*5)+' / '+(s.v[1]||'가방과 주머니'):'응접실이 빈 시간',
      ([t,h,n])=>n===0?'꾸러미를 창밖으로 건넬 수 있었나요?':n===2?'전부 가방에 넣었다면 방에 남은 가방은 누구 것일까요?':'사이렌과 다음 작업 사이에 이만큼 시간이 있었을까요?',
      ()=>s.meaning(2,'나갈 때 차림'),!moved||(moved[0]===12&&moved[1]===6));
  }
  function inn(s){
    const read=([n,bag,spot])=>{
      register(s,0,ready(n,bag)?n===1?3:n===7?(bag===0?1:2):n>17?0:null:null);
      if(ready(n,bag)&&!s.v[0])s.v[0]='숙박부 밖의 날짜';
      register(s,1,spot);
    };
    const positions=['벽장','화로','벽감','천장'];
    return bench(s,[knob('숙박',1,20,n=>n+'박',5),knob('손님',0,1,n=>n?'곰방대':'서류 가방'),knob('수색',0,3,n=>positions[n])],
      read,([n,b,spot])=>rect(5,4,310,53,wash,honey)+
        rect(19,13,50,38,'#bc8f53')+line('M44 14V51',ink,2)+
        rect(88,35,64,16,'#573c2f')+rect(95,29,50,9,'#b6aa8e')+
        rect(183,19,48,32,'#9a7743')+line('M174 16H240M252 15H304',ink,4)+
        (spot==null?'':dot([44,120,206,277][spot],[32,36,34,20][spot],9,parchment,copper)),
      ([n])=>n==null?'오늘은 18일':(n>17?'지난달':(18-n)+'일 도착')+' / '+(s.v[0]||'도착 기록 대조'),
      ([n,b])=>n===7?'같은 날에 도착한 손님의 담배가 같았나요? 치우지 말라던 물건도 짚어요.':'계산대의 도착일에 머문 밤을 더하면 오늘이 되나요?');
  }
  function hooks({m,v,idx,pick}){
    const who=m.hook??idx[0],item=m.item??idx[1];
    const labels=['수건','망치','문단속'],pieces=['비누','그릇','전당표'];
    function move(i,j){if(i)m.item=j;else m.hook=j;pick(i,j)}
    return {
      move,trace(x,y,start){move(start.y<96?0:1,region(start.x,3))},
      art:()=>rect(5,4,310,184,'#b38a60',ink,4)+line('M6 94h308',ink,4)+
        each(3,j=>{
          const x=58+102*j;
          return word(x,20,labels[j])+dot(x,41,5)+
            (who===j?line('M'+(x-15)+' 51l30 26m0 -26l-30 26',parchment,3):
              j===1?line('M'+x+' 44v37m-18 -29h36',ink,7):
              j===2?rect(x-20,49,40,30,blue)+line('M'+(x-10)+' 48v-4a10 10 0 0 1 20 0v5',ink,3):
              line('M'+(x-18)+' 80l3 -34q15 -10 30 0l3 34Z',ink,2,j===0?blue:parchment))+
            (item===j?rect(x-32,113,64,30,'none',parchment):j===0?rect(x-28,115,56,25,'#f5e2bc',blue,9):
              j===1?line('M'+(x-28)+' 116q28 55 56 0Z',ink,2,parchment):rect(x-23,112,46,31,parchment,honey))+
            word(x,166,pieces[j]);
        }),
      controls:()=>panel(0,'사라진 흔적',labels[who],labels,who)+panel(1,'챙긴 물건',pieces[item],pieces,item),
      info:(v[0]||'누가')+' / '+(v[1]||'어디로'),
      miss:'‘'+(pieces[item]||'물건')+'’ 자리가 비었어요. 아래층에서 들은 소리와도 맞나요?'};
  }
  function invoice(s){
    const read=([big,small,pay])=>{
      if(pay!=null)register(s,1,pay===0?1:pay===1?0:2);
    };
    const raw=s.m.values;
    return bench(s,[knob('20단',0,20,n=>n*100+'장',5),knob('10단',0,20,n=>n*100+'장',5),knob('셈',0,2,n=>['외상','현금','익월'][n])],read,
      ([a,b,p])=>rect(5,4,310,54,wash,honey)+
        each(2,i=>each((i?b:a)??0,j=>rect(12+i*104+j*3,11+j%3,34-i*6,39-i*8,parchment,ink)))+
        word(260,30,p==null?'장부':['외상','현금','익월'][p],copper),
      ([a,b])=>!ready(a,b)?'장부와 꾸러미':'합계 '+(a+b)*100+'장',
      ([a,b])=>a===b?'수량이 같아요. 전표의 상호와 지난달 셈은 어떤가요?':'종이 크기가 달라도 주문한 장수까지 다를까요?',
      ()=>s.meaning(0,'손님으로 댈 이름'),!raw||(raw[0]===10&&raw[1]===10));
  }

  const machines={western,stair,purse,gas,witness,spliceRope,hoist,patrol,viaduct,tailor,
    wardrobe:sheets,habits:sheets,reread:sheets,napkin:sheets,board:sheets,leather,keyring,trial,shots,indexer,jacket,
    ticketPunch,hair,market,pod,seal,hothouse,receipt,wreath,ash,lunch,inn,hooks,invoice};

  function bind(root,c,L,state,action){
    const [title,question,k,tip,retry,finish]=page(c,L);
    const q=s=>root.querySelector(s),board=q('.wp-board'),svg=q('svg'),tool=q('.wp-tool'),notice=q('.wp-notice'),readout=q('.wp-readout');
    const options=i=>L.slotOptions?.[i]||L.options||[...'0123456789'];
    const initial=state.hand||state.draft;
    const device=machines[k];
    // Physical trials outside the former menu remain editable after reopening.
    const extra=(i,x)=>typeof x==='string'&&(
      k==='gas'&&i===1&&['분기 두 곳','주관과 분기'].includes(x)||
      k==='indexer'&&/^\d{1,3}쪽$/.test(x)||
      k==='market'&&x==='표 밖의 일정'||
      k==='pod'&&i===0&&/^\d{1,2}갈래$/.test(x)||
      k==='seal'&&x==='번호부 밖의 주소'||
      k==='hothouse'&&i===1&&/^[월화수목금토일]요일 \d{1,2}시$/.test(x)||
      k==='receipt'&&i<2&&/^[23]월 \d{1,2}일$/.test(x)||
      k==='inn'&&i===0&&x==='숙박부 밖의 날짜'||
      k==='stair'&&i===0&&/^[45]번$/.test(x)||
      k==='witness'&&i===3&&/^[1-3]걸음$/.test(x)||
      k==='hoist'&&i>0&&i<4&&/^(절단|파손|풀기|바닥) 때$/.test(x));
    const clean=a=>L.labels.map((_,i)=>options(i).includes(a?.[i])||extra(i,a?.[i])?a[i]:null);
    let v=clean(initial),m=JSON.parse(JSON.stringify(state.wp2Trial||{})),pointer=null,inactive=false;
    const history=[],snapshot=()=>JSON.stringify({v,m});
    const block=device&&v.some(Boolean)?false:blocked(k,c.st);
    const restore=s=>{const a=JSON.parse(s);v=clean(a.v);m=a.m||{}};
    if(state.wp2Previous?.to===snapshot())history.push(state.wp2Previous.from);
    const groups=k==='script'&&!block?getScript(c):[];
    q('.wp-question').textContent=question;
    const undo=document.createElement('button');
    undo.type='button';undo.className='btn wp-undo';undo.textContent='되돌리기';action.before(undo);
    action.textContent='추리 확인';
    const canEdit=()=>!block&&!inactive&&G.Play.cur===c&&root.isConnected;
    const index=()=>v.map((x,i)=>options(i).indexOf(x));
    function pick(i,j){v[i]=options(i)[j]??null}
    const machine=()=>device({m,v,pick,options,c,state,k,L,idx:index(),
      meaning:(i,label)=>G.WavePuzzles.part(i,label,v[i],options(i),'set',index()[i])});
    function cycle(i,d=1){
      const j=index()[i],n=options(i).length;
      let seed=i+1;
      for(const ch of key(c,L))seed=(seed*31+ch.charCodeAt(0))%65521;
      pick(i,(j<0?seed:j+d+n)%n);
      if(k==='mantel'&&i===1)m.lift=index()[1]===1?72:0;
      if(k==='wafer'&&i===0)m.slide=index()[0]===0?191:146;
      if(k==='post')m.card=null;
    }
    function alter(id,d=1){
      const [op,value]=id.split(':'),i=Number(value);
      if(device&&op==='rig')return machine().move(i,Number(id.split(':')[2]));
      manual(id,perform,pick);
      if(op==='scan')scan(((m.at||0)+i+groups.length)%groups.length);
      if(op==='time')m.time=((m.time??0)+3)%4;
      if(op==='press')m.push=m.push>90?40:143;
      if(op==='take')take(i);
      if(op==='grain')layer(-1);
    }
    function layer(j){
      let stack=(asLayer(v[1])||m.stack||[]).filter(i=>i!==j);
      if(j>=0)stack.push(j);else stack.pop();
      m.stack=stack;
      const text=stack.map(j=>sequence[j]).join('→');
      v[1]=options(1).includes(text)?text:null;
    }
    function scan(at){
      m.at=at;
      const known=new Set(m.letters||[]);
      for(const ch of groups[at]||'')known.add(ch);
      m.letters=[...known];
      const count=m.letters.length+'가지';
      v[0]=options(0).includes(count)?count:null;
    }
    function take(n){
      const remaining=bills[index()[0]]-cost-(m.taken||0);
      if(remaining>=n)m.taken=(m.taken||0)+n;
    }
    function project(x,y,start,move){
      const sx=start.x,sy=start.y,drag=Math.hypot(x-sx,y-sy)>9;
      if(device)return machine().trace(x,y,start,drag);
      switch(k){
        case 'garden':{
          const entry=y=>point(0,y,[[0,40],[0,116],[0,78],[0,155]]);
          const road=y=>point(0,y,[[0,42],[0,80],[0,116],[0,154]]);
          const barn=y=>point(0,y,[[0,104],[0,41],[0,74]]);
          // The house is a sound source, not a fourth barn position.
          // A skipped column stays blank, unless the stroke crossed it.
          if(sx>=228&&sy>=130){
            // Start at the listener. Sliding in the sound sketch must
            // never move a body, change the path or create an extra turn.
            move.listening=drag;
            pick(0,drag?point(x,y,soundSites):1);
            break;
          }
          const zone=x=>x<93?1:x>=228?3:2;
          if(sx<93)pick(1,entry(sy));
          else if(sx>=228)pick(3,barn(sy));
          else if(move.bend==null)move.bend=road(sy);
          if(x<93)pick(1,entry(y));
          else if(x<228){
            // Keep the trace closest to the centre line instead of the
            // last sample above the boundary, even in the reverse direction.
            const distance=Math.abs(x-154);
            if(move.bend==null||distance<=(move.distance??Infinity)||zone(sx)===2){
              move.bend=road(y);move.distance=distance;
            }
          }else if(y<130)pick(3,barn(y));
          if(move.bend!=null)pick(2,move.bend);
          else if(Math.abs(zone(sx)-zone(x))===2)pick(2,road(sy+(y-sy)*(154-sx)/(x-sx)));
          break;
        }
        case 'span':
          if(sy>=121)pick(3,region(x,3));
          else {const band=x<110?0:x<218?1:2;m.distance=[68,154,262][band];pick(1,band)}
          break;
        case 'rewind':{
          if(sy>=130)m.time=region(x,4);
          else{
            const j=region(sx,3)+(sy<64?0:3);
            if(y>=130)m.time=region(x,4);
            pick(j,m.time??0);
          }
          break;
        }
        case 'hinge':
          if(sy<=58)pick(0,[0,2,1,3][region(x,4)]);
          else if(!drag)cycle(1);
          else pick(1,x>206?2:y<110?0:1);
          break;
        case 'latch':
          if(sx>=172)m.push=clamp(y,25,157);
          else if(sy<86){if(drag)pick(1,x>94?0:1);else cycle(1)}
          else if(drag)pick(0,[0,2,1][region(x,3,168)]);
          else cycle(0);
          break;
        case 'reach':
          if(sx<92)pick(0,point(0,y,[[0,109],[0,73],[0,36]]));
          else if(sx<163)cycle(1);
          else if(!drag)cycle(2);
          else pick(2,y<81?1:y<150?0:2);
          break;
        case 'snow':
          if(sy<72)pick(0,region(x,6));
          else if(y>=166)pick(2,2);
          else if(drag)pick(2,x>sx?0:1);
          else pick(2,x>=160?0:1);
          break;
        case 'mantel':
          if(sy<46&&sx>=40&&sx<240)pick(0,region(x-40,4,200));
          else if(sx>=185)pick(2,y>115?1:x>249?2:0);
          else if(sy<67)return;
          else if(!drag){m.lift=x>106?72:0;pick(1,m.lift?1:0)}
          else {m.lift=clamp(Math.round(x-83),0,73);pick(1,m.lift>23?1:0)}
          break;
        case 'post':{
          const j=sy>=127?nearest(people.map((_,n)=>labelAt(n)),sx,sy).i:m.card;
          if(j==null)return;
          if(y<127){pick(j,findRoom(x,y));m.card=null}
          else m.card=m.card===j?null:j;
          break;
        }
        case 'layers':
          if(drag&&sy<115&&y<115){
            const stack=(asLayer(v[1])||m.stack||[]).slice();
            const from=Math.round((91-sy)/34),to=clamp(Math.round((91-y)/34),0,stack.length-1);
            if(stack[from]!=null&&from!==to){
              stack.splice(to,0,stack.splice(from,1)[0]);m.stack=stack;
              const text=stack.map(j=>sequence[j]).join('→');
              v[1]=options(1).includes(text)?text:null;
            }
          }else layer(sy>123?region(sx,3):-1);
          break;
        case 'twine':{
          const slot=u=>u<101?0:u>209?1:2;
          const place=(u,t)=>{
            const n=slot(u);
            pick(n,n===0?point(46,t,anchors):n===1?point(269,t,bolts):region(t-32,3,126));
          };
          if(slot(sx)!==2)place(sx,sy);
          place(x,y);break;
        }
        case 'wafer':
          if(sx>=245)pick(2,region(y,3));
          else if(sy>130||drag){m.slide=clamp(Math.round(x),43,191);pick(0,m.slide>=178?0:1)}
          else if(sx<128){m.slide=m.slide===191?65:191;pick(0,m.slide===191?0:1)}
          else cycle(1);
          break;
        case 'script':{
          if(!groups.length)break;
          const n=clamp(Math.floor((y-8)/16),0,4)*15+region(x-9,15,300);
          if(y<110){
            if(!move.found)move.found=new Set(m.letters||[]);
            for(const ch of groups[n]||'')move.found.add(ch);
            m.letters=[...move.found];scan(n);
          }
          else cycle(2);
          break;
        }
        case 'change':
          if(sy>=104){pick(0,region(sx,3));m.taken=0}
          else if(sx>=190)take(sx<244?2:1);
          else m.taken=0;
          break;
      }
    }
    const captions={
      span:['손목의 멍','발사 거리','발사한 이','숨은 곳'],
      garden:['총성','문','길','놓은 곳'],hinge:['부인의 시야','하녀의 시야','큰 지문','나간 길'],
      change:['낸 돈','종이의 경로','직접 못 알린 이유'],
      latch:['열쇠','위 빗장','다른 길'],reach:['창턱 높이','붙잡을 곳','사다리'],
      mantel:['총의 위치','방아쇠','자세','소리','들여온 쪽'],
      snow:['들은 문','덧신 도착','발자국','신분'],
      layers:['상처를 낸 것','바닥부터 쌓인 순서','로프를 끊은 것','신음의 주인'],
      twine:['기둥','쇠붙이','묶인 자리'],wafer:['모양과 얼룩','열매','잎가루'],
      script:['글자 종류','묶음 수','글자 순서']
    };
    const {part,present,manual,contrast}=G.WavePuzzles;
    const controls2={
      garden:{1:['정문','흰 문','뒷문','울타리'],2:['자갈','잔디','진달래','과수원'],3:['앞','뒤','안']},
      span:{1:['붙이기','팔 길이','바깥쪽'],3:['왼쪽','가운데','오른쪽']},
      hinge:{0:['침대','옷장','선반','서랍장'],1:['닫기','절반 열기','커튼까지']},
      latch:{0:['안쪽','바깥쪽','비우기'],1:['빗장 밀기','빗장 빼기']},
      reach:{0:['낮은 눈금','가운데','높은 눈금'],2:['짧게 세우기','길게 세우기','치우기']},
      snow:{0:options(0),2:['발코니로','현관으로','거리로']},
      mantel:{1:['손으로 당기기','패널로 당기기'],2:['패널 쪽','의자 쪽','문 쪽']},
      twine:{0:options(0),1:options(1),2:['위','가운데','아래']},
      wafer:{0:['겹치기','비껴 놓기']},
      change:{0:['5전','10전','50전']}
    };
    function perform(i,j){
      const touch=(x,y,s=x,t=y)=>project(x,y,{x:s,y:t},{});
      switch(k){
        case 'garden':return i===1?touch(40,[40,116,78,155][j]):i===2?touch(153,[42,80,116,154][j]):touch(283,[104,41,74][j]);
        case 'span':return i===1?touch([68,154,262][j],75):touch(50+106*j,164);
        case 'rewind':return touch(43+80*j,160,50+106*(i%3),i<3?30:93);
        case 'hinge':return i?touch([152,152,248][j],[85,154,125][j],52,111):touch(40+[0,2,1,3][j]*80,29);
        case 'latch':return i?touch(j?41:120,50,83,33):touch([26,142,82][j],136,20,100);
        case 'reach':return i?touch(236,[106,34,162][j],191,75):touch(54,[109,73,36][j]);
        case 'snow':return i?touch([261,55,96][j],j===2?177:121,164,95):touch(26+53*j,39);
        case 'mantel':return i===1?touch(j?155:85,136,55,99):touch([211,209,269][j],j===1?155:69,249,120);
        case 'post':return touch(...roomAt(j),...labelAt(i));
        case 'layers':return layer(j);
        case 'twine':return i===2?touch(157,53+j*42):touch(...(i===0?anchors:bolts)[j]);
        case 'wafer':return touch(j?146:191,142,70,141);
        case 'change':return touch(125,42,52+108*j,146);
        case 'script':
          // A row scan accumulates exactly the characters printed on it.
          for(let n=15*j;n<15*(j+1)&&n<groups.length;n++)scan(n);
          return;
      }
    }
    const heading=i=>captions[k]?.[i]||L.labels[i];
    function slot(i){
      if(k==='layers'&&i===1){
        const layers=(asLayer(v[1])||m.stack||[]);
        return part(i,heading(i),layers.map(n=>sequence[n]).join(' → '),sequence);
      }
      if(k==='script'&&i===0)return part(i,'글자 모으기',m.letters?.join(' ')||v[0],['첫 줄','둘째 줄','셋째 줄','넷째 줄','다섯째 줄']);
      const strokes=k==='post'||k==='rewind'?options(i):controls2[k]?.[i];
      return part(i,heading(i),v[i],strokes||options(i),strokes?'move':'set',index()[i]);
    }
    function controls(){
      if(device){
        const model=machine();
        present(tool,model.controls());
        readout.textContent=model.info;
        return;
      }
      const idx=index();
      const info=loadViews(k,idx,m,groups,c.st);
      let more='';
      if(k==='rewind')more=button('time:0','시간 되감기','wp-extra');
      if(k==='latch')more=button('press:0',m.push>90?'위쪽 밀기':'아래쪽 밀기','wp-extra');
      if(k==='script')more=button('scan:-1','이전 묶음')+button('scan:1','다음 묶음');
      if(k==='change'&&idx[0]>=0&&bills[idx[0]]>cost){
        const left=bills[idx[0]]-cost-(m.taken||0);
        more=button('take:2','2전 덜기','',left<2?'disabled':'')+button('take:1','1전 덜기','',left<1?'disabled':'');
      }
      if(k==='layers'&&m.stack?.length)more=button('grain:-1','맨 위 벗기기');
      present(tool,v.map((_,i)=>slot(i)).join('')+more);
      readout.textContent=info;
    }
    function draw(){
      G.WavePuzzles.artwork(svg,device?machine().art():paint(k,index(),v,m,groups,c,pointer?.listening));
      if(k==='garden'){
        const idx=index();v.forEach((value,i)=>G.WavePuzzles.preview(tool,i,value,idx[i]));
      }
      svg.setAttribute('aria-label',title+' · '+v.map(x=>x||'미정').join(' · '));
    }
    // A playback scrub, highlighted scrap or calendar focus is not a new answer.
    // Respond to the latest manipulation. Two incompatible hypotheses
    // can have the same conclusion, so retain the experiment itself.
    const response=()=>{
      const prior=history.length?JSON.parse(history[history.length-1]):null;
      const changed=prior?v.findIndex((value,i)=>value!==prior.v[i]):-1;
      const a=m.values||[];
      switch(k){
        case 'wardrobe':return '구두끈과 커프스에서 보인 손길이 머리와 속옷에도 남았나요?';
        case 'habits':return changed===6?'마틴이 문간에서 본 모습만으로 얼굴을 알아볼 수 있었나요?':'찬장에서 잔을 꺼낸 손과 술을 따른 양을 따로 견줘요.';
        case 'reread':return '메이블이 직접 부정한 말과 방아쇠를 당긴 손에 관한 추측은 같은가요?';
        case 'napkin':return '외투 주인과 열쇠를 넣은 사람, 총의 주인과 방아쇠를 당긴 사람을 구분해요.';
        case 'western':
          if(machine().valid===false)return '전보에 찍은 '+v[0]+v[1]+':'+v[2]+v[3]+'에 그 열차가 도착하나요?';
          break;
        case 'leather':
          if(changed===2)return '의치 그릇을 ‘'+v[2]+'’으로 봤어요. 세면대에 물 자국이 왜 남았을까요?';
          if(changed===4)return '‘'+v[4]+'’에게 구두가 맞을까요? 평소의 구두골과 견줘요.';
          break;
        case 'trial':
          if(changed===2)return '창을 열었다면 안쪽 걸쇠가 나중에 어떻게 걸리나요?';
          if(changed===3)return '‘'+v[3]+'’이라면 차를 마시지 않은 사람의 증언도 들어맞나요?';
          break;
        case 'jacket':
          if(changed===3)return '‘'+v[3]+'’처럼 보인 것이 창에서 바다까지 이어졌나요?';
          if(changed===5)return '‘'+v[5]+'’이라면 제복을 끌어안은 모양과 맞나요?';
          break;
        case 'market':
          if(ready(a[0],a[1]))return a[1]===0?'열리지 않는 장이라면 도난과 어떤 관련이 있나요?':
            '간격은 '+a[1]+'일이에요. 월말을 지나서도 도난과 포개지나요?';
          break;
        case 'hothouse':
          if(a[0]!=null)return (a[0]<2?'천막':a[0]<4?'목조':'유리')+' 지붕에 '+(a[1]==null?'미정':'월화수목금토일'[a[1]]+'요일')+'로 표시했어요. 꽃표와 포장지, 주인이 본 해의 높이까지 맞나요?';
          break;
        case 'receipt':
          if(changed===2)return '‘'+v[2]+'’의 방문이 멎은 날도 장부가 비었나요?';
          break;
        case 'wreath':
          if(ready(a[0],a[1]))return '쇼와 '+a[0]+'년 '+a[1]+'월에 놓은 화환이에요. 위패와 기록부를 함께 확인해요.';
          break;
        case 'inn':
          if(changed===1)return '‘'+v[1]+'’이라면 하녀가 갈아 주는 것은 무엇일까요?';
          break;
        case 'lunch':
          if(ready(a[0],a[1]))return timeOf(a[0]*60)+'부터 '+a[1]*5+'분 동안 응접실이 계속 비어 있었나요? 가방의 띠지와 옷 안감도 견줘요.';
          break;
        case 'tailor':
          if(m.settle!=null&&machine().valid===false)return '물건값과 '+Math.floor(m.settle/100)+'엔 '+m.settle%100+'전을 합치면 낸 돈과 같나요?';
          break;
      }
      return machine().miss||retry;
    };
    const missKey=()=>JSON.stringify([v,k==='western'?machine().valid:k==='viaduct'?m.window:k==='patrol'?m.dates:k==='tailor'?m.settle:k==='ticketPunch'?m.from:m.values]);
    function render(){
      undo.disabled=!!block||!history.length;
      const repeated=state.wp2Miss===missKey();
      action.disabled=!!block||v.includes(null)||repeated||!!(device&&machine().pending);
      notice.classList.remove('wp-miss');
      notice.textContent=block||tip;
      if(repeated&&!block){
        notice.textContent=(device?response():rethink())||retry;
        notice.classList.add('wp-miss');
      }
      board.hidden=!!block;
      if(!block){draw();controls()}else tool.hidden=true;
      G.Typeset?.apply(root);
    }
    function commit(prev,revert=false){
      const now=snapshot();
      if(now===prev){draw();return}
      if(!revert){history.push(prev);if(history.length>30)history.shift()}
      state.hand=v.slice();state.draft=v.slice();
      state.wp2Trial=JSON.parse(JSON.stringify(m));

      if(history.length)state.wp2Previous={to:now,from:history[history.length-1]};
      else delete state.wp2Previous;
      delete state.cross;
      G.Save.persist();G.FX?.tick?.();render();
    }
    undo.onclick=()=>{
      if(!canEdit()||pointer||!history.length)return;
      const prev=snapshot();restore(history.pop());commit(prev,true);
    };
    tool.onclick=e=>{
      const id=e.target.closest('[data-wp]')?.dataset.wp;
      if(!id||!canEdit()||pointer)return;
      const prev=snapshot();alter(id);commit(prev);
    };
    G.WavePuzzles.anchor(svg,()=>pointer);
    const xy=e=>G.WavePuzzles.spot(svg,e,pointer);
    function cancel(e){
      if(!pointer||e?.pointerId!=null&&e.pointerId!==pointer.id)return;
      restore(pointer.before);pointer=null;draw();
    }
    svg.onpointerdown=e=>{
      if(!canEdit()||pointer||e.button!==0||e.isPrimary===false)return;
      pointer=G.WavePuzzles.begin(svg,e,snapshot());
    };
    function drag(e,stop=false){
      if(pointer?.id!==e.pointerId||!canEdit())return;
      const {start,before}=pointer,{x,y}=xy(e);
      restore(before);
      if(x<0||x>320||y<0||y>192){if(stop)cancel();else draw();return}
      project(x,y,start,pointer);
      if(stop){pointer=null;commit(before)}else draw();
    }
    svg.onpointermove=e=>drag(e);
    svg.onpointerup=e=>drag(e,true);
    svg.onpointercancel=svg.onlostpointercapture=cancel;
    const keyboard=e=>{if(e.key==='Escape'&&pointer){e.preventDefault();e.stopImmediatePropagation();cancel()}};
    window.addEventListener('keydown',keyboard,true);
    window.addEventListener('resize',cancel);
    window.addEventListener('blur',cancel);
    function dispose(){
      cancel();inactive=true;
      window.removeEventListener('keydown',keyboard,true);
      window.removeEventListener('resize',cancel);
      window.removeEventListener('blur',cancel);
    }
    if(device)root.classList.add('wp-apparatus');
    root.dataset.model=board.dataset.model=k;
    render();
    function rethink(){
      const [a,b,d]=index();
      switch(k){
        case 'garden':{
          const prev=history.length?JSON.parse(history[history.length-1]).v:null;
          if(v[0]!==prev?.[0])return [
            '창가에서는 무엇이 들릴까요?',
            '집 안에서 쏘았다면 깨어 있던 사람들은 무엇을 들었을까요?',
            '울타리가 소리도 막을까요?',
            '어디서부터 풀이 눌렸나요?'
          ][a];
          if(v[1]!==prev?.[1])return '그 문 앞에 무게가 실렸나요?';
          return '놓은 자리까지 발자국이 이어지나요?';
        }
        case 'span':return '‘'+v[1]+'’의 거리에서 손목을 잡을 수 있는지 먼저 재 봐요. 차에서 보인 것과도 비교해요.';
        case 'rewind':return '같은 순간에 생겼다고 놓은 흔적이 '+v.filter(x=>x===v[3]).length+'곳이에요. 왼쪽 창에 맺힌 습기와 비교해요.';
        case 'hinge':return b===0?'밤과 아침에 문이 모두 닫혀 있어야 가능한 장면인가요?':retry;
        case 'latch':return a===2&&b===1?'이대로면 문짝 전체가 밀려요. 위 판자도 움직였나요?':a===1?'안팎 어디에 꽂아도 문은 버텨요. 촛불을 댄 구멍 안쪽은 어땠나요?':b===1?'위 판자가 이렇게 휘었나요? 손으로 밀어 본 자리를 견줘요.':d===1?'거실 굴뚝은 침실 굴뚝과 이어져 있었나요?':retry;
        case 'reach':return d===0?'그 길이의 사다리에서 닿는 곳과 실제로 짚을 곳을 따로 살펴요.':retry;
        case 'snow':return d===2?'거리를 왕복한다면 눈 위에 남을 방향과 줄 수를 생각해요.':retry;
        case 'mantel':return '‘'+v[2]+'’ 자세라면 손끝이 어디에 닿을까요? 소리가 갈 길도 따라가 봐요.';
        case 'post':return '서로 다른 건물 '+new Set(v).size+'곳에 놓았어요. 집이 같은 사람과 함께 당직을 선 사람을 구별해요.';
        case 'layers':return '마지막에 놓은 ‘'+v[1].split('→').pop()+'’부터 걷어 보세요. 조각에 묻는 것과 밑에 남는 것이 달라요.';
        case 'twine':return '‘'+v[0]+'’에서 팽팽히 당긴 줄이 ‘'+v[2]+'’까지 올까요? 반대쪽 턱도 살펴요.';
        case 'wafer':return b===1?'두 곳 다 열매가 있다면 상자 안에서는 어디에 붙어 있어야 할까요?':retry;
        case 'script':return '묶음 수를 '+v[1]+'로 보았어요. 줄이 바뀌는 곳에서 쉼표를 빠뜨리지 않았나요?';
        case 'change':return bills[a]<cost?'지금 낸 돈으로는 담뱃값이 모자라요. 돈을 받은 때를 다시 살펴요.':'동전을 덜고도 '+(bills[a]-cost-(m.taken||0))+'전이 남아요. 종이가 돈을 건넨 손에 닿을까요?';
        default:return retry;
      }
    }
    return {
      dispose,read:()=>v.includes(null)?null:v.slice(),
      check:()=>canEdit()&&!pointer&&!action.disabled,
      consistent:()=>!device||machine().valid!==false,
      reject(){
        state.wp2Miss=missKey();action.disabled=true;
        notice.textContent=device?response():k==='garden'?rethink():contrast(history[history.length-1],v,v.map((_,i)=>heading(i)),rethink());
        notice.classList.add('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:1},{opacity:.64},{opacity:1}],{duration:350});
        notice.scrollIntoView({block:'nearest'});
      },
      win(){
        dispose();delete state.wp2Trial;delete state.wp2Previous;delete state.wp2Miss;
        if(device){delete state.trial187;delete state.model186;delete state.priorHand190}
        board.inert=true;undo.disabled=true;
        notice.textContent=finish;notice.classList.remove('wp-miss');
        G.Typeset?.apply(root);
        if(!still())svg.animate?.([{opacity:.66},{opacity:1}],{duration:365});
        return still()?0:720;
      }
    };
  }
  const reviews={
    '05.11.manuscript':['현상한 세 지문과 비교한 손은 누구의 손인가요?','그동안 엇갈리지 않고 돌아올 길이 있나요?','창에 남은 지문이 어느 길과 이어지나요?','구경이 같은 두 자루 중 원고가 지목한 것은 누구의 총인가요?','위장한 사람이 얻고 싶었던 시간을 따져요.'],
    '05.13.trap':['후사경을 본 뒤 가죽끈을 뜯자 안에서 무엇이 나왔나요?','책상에 있어야 할 돈과 돌주머니는 어디서 나왔나요?','경찰이 그 외투를 뒤졌다면 누구를 의심했을까요?','선실에 탄 흔적과 표만 있는 경우를 구별해요.','실제로 본 일과 남에게 하려던 말을 나눠요.','경비를 꺼내려던 손이 왜 주머니에서 멈췄나요?','마로가 총성을 들은 때와 발치의 총을 본 때를 구분해요.'],
    '05.15.who':['벨 기록부의 시각과 방 번호를 함께 확인해요.','젖은 바짓단과 가시가 모두 설명되는 길인가요?','그곳이 그 시각에도 열려 있었나요?','먼저 노린 사람도 양손으로 상대의 손목을 붙들었을까요?'],
    '06.7.denzil':['집을 떠난 방향과 우편물 주소를 견줘요.','그 사정이 아침부터 급했나요?','책에 적힌 이름과 원고를 쓴 손을 구별해요.','당사자가 오히려 숨기고 싶을 사정인가요?'],
    '06.8.heard':['그녀라는 말을 듣기 직전의 이야기를 떠올려요.','화를 낸 쪽과 걱정한 쪽이 같은가요?','대화를 들을 만큼 가까운 자리였나요?'],
    '06.12.judge':['문이 부서지는 순간부터 순서를 짚어요.','마지막에 찾아간 방의 증언과 맞나요?','그날 밤 잠드는 데 영향을 줄 물건이 있었나요?','그 시각까지 방에 들어간 사람은 누구였나요?','맨 처음 방을 볼 수 있었나요?','현장에 남지 않아도 되는 물건인지 생각해요.','글을 쓴 사람이 직접 본 내용을 구분해요.'],
    '09.4.chester':['책을 내려놓을 틈이 있었나요?','의자와 책이 놓인 상태를 다시 봐요.','발자국 무늬가 같아도 같은 물건일까요?','소유자와 그날 신은 사람을 구별해요.'],
    '09.7.reader':['열쇠의 홈과 자물쇠에 같은 자국이 있나요?','커튼과 램프의 상태로 그 빛이 가능할까요?','하룻밤이면 팔걸이의 접시가 얼마나 찰까요?','먼지 없는 판본의 언어도 맞나요?','지구본 밑에 들어갈 크기인가요?','책을 읽은 이와 책에 나온 증상을 보인 이를 구별했나요?'],
    '09.8.two':['그 틈으로 소리가 통했을까요?','누가 어느 소리를 들었는지 나눠요.','복도를 지났다면 다른 방에서도 들렸을까요?','불이 들어온 방과 실제로 누른 시점을 구별해요.','바퀴와 침대 사이 자국을 다시 봐요.','서재 앞에서 목격한 사람이 얼굴도 봤나요?'],
    '09.9.final':['그 조항의 예외를 다시 읽어요.','남이 이미 알고 있던 사실도 감추려 했을까요?','늘 그 잔을 다루던 손인가요?','남은 사람이 향할 길을 짚어요.'],
    '15.6.poison':['처음 걸을 때와 나중에 떨기 시작한 때를 나눠요.','줄을 놓았을 때 달라지는 일을 생각해요.'],
    '15.12.truth':['돈을 냈다는 것과 꽃을 준비한 일을 구별해요.','누가 찾아오기를 기다렸나요?','사고가 끊긴 때에도 같은 간격이 유지됐나요?','봉투의 줄인 이름과 회중시계를 견줘요.'],
    '17.4.kimi':['두 동전 가운데 눈앞의 책상에 남은 쪽을 짚으세요.','이발소에 간 사람과 담배를 샀다는 사람은 같나요?'],
    '17.6.first':['첫 두 묶음에서 첫소리와 모음을 하나씩 읽어 보세요.','가운데 글자는 받침까지 살펴보세요.','마지막 모음의 점과 앞에서 본 같은 묶음을 대조하세요.'],
    '17.6.msg':['먼저 읽은 지명과 첫 글자부터 견줘 보세요.','가게 이름에서 모양이 비슷한 첫소리의 점 번호를 확인하세요.','받을 물건에서 받침과 마지막 모음의 점 번호를 비교하세요.','맨 끝에 붙은 상호까지 읽었나요? 첫소리와 받침을 구분하세요.'],
    '17.7.plan':['구의 이름과 그 안의 동네를 나눠요.','가게 이름을 댈 때 자신은 누구의 심부름꾼인가요?'],
    '17.9.final':['편지가 누구 앞으로 왔나요?','직접 본 일과 친구에게 전해 들은 일을 나눠요.','보자기에서 직접 만져 본 물건을 떠올려요.','증명한 일과 아직 모르는 일을 가려요.'],
    '17.9.jodan':['맨 앞의 지명도 포함해 첫 글자부터 세세요.','줄이 바뀌어도 여덟 칸마다 같은 간격을 유지했나요?','띄어쓰기와 문장 부호를 빼고 세세요.','맨 끝에 남는 짧은 줄도 한 묶음으로 셌나요?'],
  };
  // Pick the current argument from the player's edit history. No answer
  // values or hidden hint text enter this path.
  function objection(c,L,words,last){
    if(!last&&key(c,L)==='17.6.first')return '첫소리와 모음을 차례로 읽고, 받침이 붙는 글자에서 묶음 하나를 더 셌나요?';
    if(!last&&key(c,L)==='17.6.msg')return '앞서 읽은 지명부터 낱말마다 점을 대조하세요. 비슷해 보이는 글자도 점 하나가 다릅니다.';
    const ask=reviews[key(c,L)];
    if(!ask||!Array.isArray(words)||!words.length)return '';
    const i=Math.max(0,words.findIndex((word,j)=>word!==last?.[j]));
    return '‘'+words[i]+'’ 기록 / '+(ask[i]||ask[0]);
  }
  return {page,html,bind,objection};
})();
