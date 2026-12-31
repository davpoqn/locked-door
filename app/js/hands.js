// The field journal is a record. Selecting evidence is an optional, separate task.
window.G=window.G||{};
G.Hands=(()=>{
  // A short question, independent of the discovered entries and of L.answer.
  // Keep the full testimony, rules, notes and illustrations in their original nodes.
  const questions={
    // The compact cue and the full source prompt share the same fold.
    '03.1.report':'운반부의 등과 행선지에서 무엇을 알 수 있나?',
    '03.2.statement':'그때 내 등불은 어디 있었고 곁에는 누가 있었나?',
    '03.3.lastSample':'기사가 마지막 시료를 뽑은 시각은?',
    '03.4.alibi':'두 사건이 일어날 때 가족들은 어디 있었나?',
    '03.5.lamp121':'누구의 등이고 왜 꺼졌나?',
    '03.6.bait':'감독이 가져간 것 중 무엇이 사라졌나?',
    '03.7.inside':'뼈가 놓인 자리와 틈이 생긴 때는?',
    '03.8.argument':'증언과 맞지 않는 후보를 지워 안은 사람과 시신, 숨은 곳을 가리세요.',
    '03.9.signal':'지상의 케이지를 불러 사람을 실어 올리려면 어떤 신호를 보낼까요?',
    '03.9.motive':'감독이 본 바다와 막장의 불은 어떻게 이어지나?',
    '07.0.call':'어디서 끊어 읽어야 이름의 세 소리가 될까요?',
    '07.0.books':'주판에서 가름대에 붙은 알만 세자. 천의 자리부터 적으면 모두 몇 엔인가?',
    '07.1.draw':'하쓰요가 선 곳부터 먼 풍경까지 차례로 놓자. 담 안은 왼쪽부터다.',
    '07.2.entry':'어느 집에서 들어와 어느 방을 거쳤을까요? 잠든 어머니를 피해 안방까지 이어요.',
    '07.3.out':'어떤 짐이 언제 나갔나요? 남은 짝의 목과 몸통을 재고 빠져나간 길을 짚어요.',
    '07.4.item':'협박자가 노린 물건은? 헌책방이 왔을 때부터 협박장을 받은 밤까지 행방을 짚자.',
    '07.5.sand':'칼은 어디로 들어갔나? 손이 닿는 무리와 눈에 안 띈 아이를 짚고 두 사건을 견주자.',
    '07.6.night':'소년은 두 집을 어떻게 오갔나요? 챙긴 것과 이튿날 나간 방법, 시킨 이를 가려요.',
    '07.7.cipher':'‘손방’은 어느 쪽인가요? ‘이익’과 ‘갈림길’의 뜻을 풀고 창 밑의 손님도 짚어요.',
    '07.8.house':'그림 속 집은 어디였나? 지팡이의 주인과 뜰을 판 이, 닫힌 방 안의 사정을 짚자.',
    '07.9.report':'책을 주운 이는? 새벽에 떼어 낸 기와의 자리와 속, 지붕 위로 솟은 높이도 적자.',
    '07.10.zu':'두 거리가 같아진 오후 시각은? 두 방위의 차와 높이에 견준 그림자 길이도 적자.',
    '07.10.kami':'오래전부터 마주 본 신과 부처는? 신의 발밑에서 부처까지 방향과 거리를 옮겨요.',
    '07.11.third':'기와를 되얹으면 그림자 끝은 어디일까? 돌 표시를 기준으로 방위와 거리를 고치자.',
    '07.11.uchi':'‘손방의 귀신’이 가리킨 곳에서 무엇을 깼나? 먼저 온 이와 그 너머 길도 짚자.',
    '07.12.cut':'줄이 어디서 어떻게 끊겼나? 두 단면과 되감은 길이로 무엇이 끊었는지 짚자.',
    '07.12.tide':'물은 어디까지 찰까요? 버틸 곳과 바닥이 다시 드러날 시각을 맞춰요.',
    '07.12.rokudo':'네 줄을 지나온 길에 맞춰 보자. 마지막 당부가 가리킨 것과 실을 자른 이는?',
    '12.0.exit':'신고자는 누구일까? 경찰이 오는 쪽과 나갈 길은?',
    '12.0.placard':'핀을 지나 홈에 맞물릴 열쇠 모양은?',
    '12.1.panel':'가볍게 울리고 빛도 새는 판은?',
    '12.1.room1':'빠진 판의 크기와 사라진 물건은?',
    '12.2.climber':'몇 층에서 멎었나? 문틈을 지날 몸집은?',
    '12.3.search':'수색표와 편지를 대조하면 어디에 어떻게 숨길 수 있을까?',
    '12.3.maryland':'두 띠를 포개면 어떤 상표가 될까?',
    '12.4.fourth':'칼을 든 이와 경고를 보낸 이는 같을까?',
    '12.5.sample':'어떤 마개가 어느 길로 돌아왔을까?',
    '12.6.word':'송장의 어느 낱말이 쪽지의 일곱 칸에 맞을까?',
    '12.6.order':'두 마개의 속과 겉은 어떻게 다를까?',
    '12.7.height':'강물에서 채광창까지 몇 m일까?',
    '12.7.route':'후작이 돌아올 때 어느 길로 고문실에 닿을까?',
    '12.8.bar':'어느 창살의 어느 끝을 갈아야 조용할까?',
    '12.8.letter':'누가 쓴 편지일까? 던져도 안전할까?',
    '12.9.where':'어느 서재일까? 물건 이름도 끝까지 들었나?',
    '12.10.south':'두 빈칸은 몇 글자씩일까? 꼬리 획이 남은 쪽은?',
    '12.11.stopper':'어떤 마개일까? 어디를 열면 무엇이 나올까?',
    '12.12.verdict':'명단의 네 가지 특징은 견본과 모두 일치할까?',
    '12.12.real':'진짜 마개는 어디에 숨었고 종이에 어떤 표지가 있나?',
    '13.1.crest':'고리를 복원하면 어느 장식과 일치할까?',
    '13.2.knights':'갑옷을 옮긴 까닭과 밤에 가려던 곳은?',
    '13.3.first':'부인의 시야와 걸쇠를 재현하면 무엇이 드러날까?',
    '13.4.dial':'보폭을 맞추면 몇 걸음 뒤 왼발이 문턱에 닿을까?',
    '13.4.doll':'문을 잠근 장치로 방울 소리와 칼질도 설명될까?',
    '13.5.arcade':'누가 투구를 바꿨나? 닫힌 문과 숨소리의 원인은?',
    '13.6.rose':'흰 화살표를 따라 기호를 영문으로 바꾸면?',
    '13.6.sounds':'방울 소리의 출처와 종의 음높이, 울림의 방향은?',
    '13.7.compass':'잠글 때를 거꾸로 짚으면 어느 방위에서 멈출까?',
    '13.7.clock':'무엇이 언제 문을 열었나? 끈은 누구 것일까?',
    '13.8.arrow':'무엇이 시위를 태웠나? 창과 분수는 누가 움직였나?',
    '13.9.holbein':'낱말의 첫 글자를 암호 줄에서 찾아 평문으로 옮기면?',
    '13.9.lawn':'두 신발을 누가 신었나? 왜 잔디를 뛰어넘었을까?',
    '13.10.concert':'핀의 빛깔은 왜 달라졌나? 암전과 기척의 원인은?',
    '13.11.kuss':'이 흔적과 닮은 명판은 어디에 붙었나?',
    '13.11.final':'누가 왜 꾸민 일일까? 관의 경보가 멎은 까닭은?',
    '14.1.clown':'광대가 끼어든 곡은? 그때 부인은 어디 있었고 광대는 어느 문을 썼을까?',
    '14.2.wound':'거울 속 상처를 보면 뒤에 선 사람은 어느 손을 뻗었을까?',
    '14.3.hide':'전속력으로 어디까지 갈까? 변장을 버린 뒤 어디서 돌아 나올까?',
    '14.3.sec':'순사가 ‘가’에서 ‘나’까지 뛰는 시간은 몇 초일까?',
    '14.4.face':'수배된 두 얼굴과 내 평소 모습에서 모두 벗어나려면?',
    '14.5.env':'네 통의 소인은 어느 우체국 것일까? 식 전날엔 무슨 일이 예고됐을까?',
    '14.5.white':'흰옷을 본 사람은? 빠져나간 길과 벗어 둔 옷의 흔적은?',
    '14.6.shadow':'사람을 옮겨 보세요. 남쪽 커튼에 그림자가 지는 자리는?',
    '14.6.night':'그림자가 없던 인원은? 누가 다시 불을 켰을까?',
    '14.7.hole':'어느 방에서 어디까지 보일까? 편지에 적힌 순간을 골라 보세요.',
    '14.7.when':'마지막 장면까지 쓰려면 빨라도 밤 몇 시였을까?',
    '14.8.trace':'둥근 자국과 길게 빈 줄은 같은 움직임일까?',
    '14.8.eye':'열쇠와 천장을 대조하면 편지 속 하루를 누가 볼 수 있었을까?',
    '14.9.drop':'어느 창에서 봉투가 떨어졌을까? 던진 사람은 어디로 갔을까?',
    '14.10.dagger':'창밖의 손이 등판에 닿았을까? 그때 사람들은 어디를 봤을까?',
    '14.11.safe':'압지에 남은 어느 번지가 금고의 번호일까?',
    '14.11.wire':'누구에게 어떤 관계를 물을까? 전보에 쓸 교장의 주소는?',
    '14.12.photo':'세 사진은 같은 얼굴일까? 촬영 시기는 언제일까?',
    '14.12.guest':'손님과 교장은 어떤 사이였을까? 교장의 과거와 손님의 표지는?',
    '14.13.eye':'딸은 어느 방석에 앉은 누구의 입술을 읽었을까?',
    '14.13.pil':'아이와 방문자에 관한 두 기록은 어디까지 일치할까?',
    '14.14.trapl':'흙이 끊긴 곳보다 멀리 디디면 어느 돌이 기울까?',
    '14.14.shot':'숲과 오상억의 자리에서 홍서방이 모두 보였을까?',
    '14.14.who':'해월과 사진 속 처녀는 누구일까? 문호의 글씨는 누구와 닮았을까?',
    '14.15.wait':'남북 신호가 멎은 때와 다시 열린 때를 맞추세요. 몇 초를 놓쳤을까요?',
    '14.15.swap':'오상억은 어느 차에 옮겨 탔을까? 그 차에 누가 있었을까?',
    '14.16.partner':'총알이 지난 방향은? 유서의 몫과 총을 쏜 사람은?',
    '14.17.seat':'얼굴을 숨긴 채 출입문을 볼 수 있는 자리는?',
    '14.17.och':'오첨지가 기다린 사람과 지닌 물건은? 오상억과는 어떤 사이일까?',
    '14.18.cut':'줄은 당겨져 끊겼을까, 누가 손을 댔을까?',
    '14.18.drift':'풍선이 버틸 시간은? 바람을 따라 어디까지 갈까?',
    '14.19.yuseo':'손끝이 스친 자리에서 유서를 찾으려면?',
    '14.19.final':'두 여인의 신원과 관계는? 네 사람을 죽인 자는?',
    '18.0.mukae':'고세는 역에서 바로 다음 버스를 탄다. 마중을 가려면 언제 저택을 나설까?',
    '18.1.guests':'가즈마는 표를 몇 장 청했나? 손님별 초대 경위는?',
    '18.2.ch1':'열쇠의 마지막 목격 시각은? 누가 편지를 바꿀 수 있었나?',
    '18.3.hide':'문을 잠그고 다시 연 쪽은? 그사이 어디에 숨었나?',
    '18.3.bell':'걸레와 방울 중 어느 쪽이 먼저였나? 방울은 누구 것인가?',
    '18.4.ch2':'약을 넣은 그릇과 시점은? 그때 주방 사람들은 뭘 했나?',
    '18.5.tamao':'물이 줄었나? 가루는 어디 있었나? 불은 누가 껐나?',
    '18.6.kazari':'누군가 보라고 남긴 물건을 오진 방과 다마오 방에서 하나씩 고르자.',
    '18.7.route':'화장터에서 신사 뒤를 거쳐 뒷문까지, 신사에 머문 5분을 합치면 최소 몇 분인가?',
    '18.7.ch3':'시계를 보정하면 돌아올 틈이 있었나? 쪽지의 행방과 범행 동기는?',
    '18.8.scene':'무엇을 신었고 칼은 어디서 났나? 우쓰미는 왜 등을 보였나?',
    '18.8.ch4a':'피카이치의 시야를 피해 내려올 수 있나? 알리바이가 확실한 둘은?',
    '18.9.path':'먼저 찍힌 발자국은? 어디서 돌아서 어느 문에 닿았나?',
    '18.9.ch4':'아야카의 편은 어디 있었나? 달아난 방향은 무엇을 뜻하나?',
    '18.10.cup':'앙금이 든 잔의 흠은 몇 개인가? 누구의 잔이었고 누가 옮겼나?',
    '18.10.ch5a':'7월 26일 밤 피카이치는 무슨 말을 듣고 어떻게 맞섰나? 앞선 싸움과 견주자.',
    '18.11.ch5b':'세 진술은 시각표와 맞나? 샛길 왕복은 몇 분인가?',
    '18.12.bellmean':'방울 때문에 경찰이 의심한 사람은? 누가 그 의심을 믿지 않았고 무엇이 달라졌나?',
    '18.12.final':'두 공범의 싸움은 진짜였나? 가즈마가 마신 것과 격투 흔적이 생긴 때를 밝히자.',
    '19.1.wake':'종소리로 깬 때와 동틀 무렵을 가려내자. 내 이름을 확인할 물건이 있나?',
    '19.2.corridor':'목소리가 난 방은? 문은 어디서 열리나? 깨어난 지 몇 시간인가?',
    '19.3.mirror':'보관품은 누구 것인가? 각모와 시곗줄의 흔적으로 내가 전에 여기 왔는지 알아내자.',
    '19.4.room6':'누구의 지시로 언제 옮겨 왔나? 이튿날 어느 방을 향해 벽을 두드렸나?',
    '19.5.genko':'괘종으로 시작하는 원고다. 각 권의 끝말과 다음 첫말을 이어 끈 색을 순서대로 놓자.',
    '19.5.morning':'제문을 받은 사람, 난로 안의 사람, 신문 속 청년은 각각 누구인가?',
    '19.6.field':'지금 모래밭에 몇 명이 있나? 눈앞의 장면은 언제 일이고 이마는 어디서 다쳤나?',
    '19.7.dozo':'누가 촛불을 켰나? 경상에 펼친 물건은 무엇이며 누구에게 빌렸나?',
    '19.7.statue':'불상 속에 남은 재는 사적기의 내용과 맞나?',
    '19.8.reizou':'대장에서 빠진 시체 번호는? 어느 서랍에 있었나?',
    '19.8.autopsy':'그날 밤 누가 살아 나갔나? 지금 있는 병실과 대장을 고친 사람을 짚자.',
    '19.9.date':'오늘은 며칠인가? 마사키가 말한 건 언제였나?',
    '19.9.name':'호외 속 내 이름은? 채석장에서 두루마리를 건넨 사람과 나의 관계를 밝히자.',
    '19.10.loop':'다음 종은 몇 시에 울리나? 눈뜰 자리와 다친 곳, 내 이름에 대한 기억을 되짚자.',
    '05.0.wire':'마중 나올 역에 몇 시에 닿을까?',
    '05.1.road':'역을 떠나 바다로 가는 순서대로 네 곳을 짚어요.',
    '05.2.habits':'서두른 차림과 공들인 차림을 평소와 견줘요.',
    '05.3.route':'총성이 난 곳과 시신을 옮긴 길을 짚어요.',
    '05.4.returned':'귀가 습관을 대조하고 마틴이 본 모습을 골라요.',
    '05.5.exit':'계단 소리와 두 문을 따져 출구를 찾아요.',
    '05.6.loan':'메이블이 내준 돈은 얼마일까?',
    '05.7.impostor':'구두와 방 안의 흔적으로 귀가한 사람을 가려요.',
    '05.8.balcony':'두 사람의 시야와 창에 남은 흔적을 대조해요.',
    '05.9.telegram':'사진 속 재주를 전보에 영어 여섯 자로 적어요.',
    '05.10.depart':'아침 6시 30분에 닿으려면 언제 떠나야 할까요?',
    '05.11.manuscript':'위장자와 사망 시각, 출구와 총, 목적을 첫 원고대로 남겨요.',
    '05.12.reread':'원고에서 반박된 말과 증거가 모자란 말을 나눠요.',
    '05.13.trap':'덫의 역할을 골라요. 같은 역할도 돼요. 끝엔 마로가 짐작한 사수를 짚어요.',
    '05.14.third':'손목과 총구의 거리로 그린의 상황을 재현해요.',
    '05.15.who':'누가 어디로 돌아왔나요? 총을 쏜 까닭도 추정해요.',
    '05.16.final':'행동을 모아 흔적을 남긴 사람에게 돌려줘요.',
    '06.1.rise':'지금 시각에서 불이 붙는 데 든 시간을 빼면 이모는 언제 일어났나?',
    '06.2.door4':'모틀레이크가 나간 문은 다시 열릴까요? 새벽 4시 25분 뒤 누가 남았나요?',
    '06.3.shut':'열쇠와 빗장은 어디에 걸렸나요? 거실에서 침실로 통하는 길도 찾으세요.',
    '06.4.win':'창턱은 얼마나 높나요? 붙잡을 곳과 사다리 흔적은 있었나요?',
    '06.5.sorted':'방 안의 여섯 흔적은 언제 지금 모습이 됐나요?',
    '06.6.board':'신문의 여섯 주장에 각각 어떤 흔적이 어긋나나요?',
    '06.7.denzil':'덴질은 아침에 어디로 왜 갔나? 책을 쓴 이와 덴질이 숨긴 사정은?',
    '06.8.heard':'톰의 ‘그녀’는 누구였나? 걱정한 이와 그 상대, 맥주를 산 손님을 가리자.',
    '06.9.window':'마차로 11번지에 가장 일찍 돌아와 가장 늦게 떠날 시각을 차례로 맞추자.',
    '06.10.dark':'누가 어느 꼭지를 잠갔나요? 불이 꺼진 사이 톰은 어느 문을 지났나요?',
    '06.11.door':'문을 부수기 전 잠금 상태는 어땠나요? 이모가 늦잠을 잔 사이 누가 들어갔을까요?',
    '06.12.judge':'전날 밤부터 문이 열린 순간까지 무슨 일이 있었나? 범행과 첫 투고를 함께 짚자.',
    '09.0.plan':'큰 창을 앞에 두고 양쪽 방에 문패를 놓자.',
    '09.1.rebut':'두 총성의 간격과 손의 위치가 맞아떨어지나?',
    '09.2.ada1':'에이다가 쓰러질 무렵 방 안에서 무슨 일이 있었나?',
    '09.3.report':'신발 치수와 젖은 길, 눈 자국의 순서는?',
    '09.4.chester':'쏜 자리와 몸짓, 눈에 찍힌 덧신의 주인은?',
    '09.5.inside':'아침에 자국을 낸 사람은 어느 길로 움직였나?',
    '09.6.panel':'장미는 위에서 몇째 줄, 왼쪽 몇째 칸인가?',
    '09.6.device':'렉스가 총에 맞았을 때 장치는 어떻게 움직였나?',
    '09.7.reader':'밤 손님의 흔적과 책 속 증상의 주인은?',
    '09.8.two':'소리와 불빛, 숄을 본 증언은 맞물리나?',
    '09.9.pages':'네 사건과 수법이 맞는 쪽은? 맞는 쪽이 없으면 ‘없음’.',
    '09.9.name':'창과 거울, 쪽지로 보아 부인이 감싼 이는?',
    '09.9.final':'유언과 연표로 약을 탄 이와 목적지를 찾자.',
    '10.0.log':'섬광 간격과 고정광은 각각 몇 초인가?',
    '10.1.roster':'증언에 따르면 그 시각 각자는 어디에 있었나?',
    '10.2.order':'두 증언을 겹쳐 다섯 소리를 순서대로 잇자.',
    '10.3.memo':'자국과 끊어진 밧줄은 그날의 일을 어떻게 설명하나?',
    '10.4.origin':'어느 돌을 어떻게 등실로 옮겼나?',
    '10.5.ledger':'밧줄과 끈을 자른 때와 남은 토막은?',
    '10.6.tsurube':'추와 바위를 움직이면 빛과 소리의 순서가 맞나?',
    '10.7.who':'땅이 울릴 때 누가 끈을 당겼을까?',
    '10.8.truth':'탑 위에서 본 것과 아래에서 들은 것은 무엇이었나?',
    '15.0.where':'노인은 어디서 내려 무엇을 하러 가나?',
    '15.1.down':'화환을 단 날부터 세어 마흔아흐레째는 언제인가요?',
    '15.2.what':'오늘 새벽 444호는 어디서 무엇을 쳤나?',
    '15.3.route':'새끼의 양 끝과 돼지의 위치는 어디였나?',
    '15.4.days':'사고가 난 아침과 돼지를 훔친 밤은 무슨 요일이었나?',
    '15.4.why':'B읍을 거듭 찾을 만한 행사는 어느 줄인가?',
    '15.5.how':'문고리와 발굽 자국을 보면 돼지를 어떻게 데려갔을까요?',
    '15.6.poison':'증상으로 보면 어떤 독이며, 왜 줄까지 맸을까요?',
    '15.7.fruit':'미끼의 열매는 무엇이고 어디에 쓰이나?',
    '15.7.train':'새벽 4시 49분 뒤, 그 선로를 처음 지난 열차는 무엇인가요?',
    '15.7.shop':'어느 장의사가 그 영수증을 발행했나?',
    '15.8.match':'미끼와 가게 물건은 어디까지 일치하나?',
    '15.8.flowers':'꽃은 어디서 왔고 언제 샀나?',
    '15.9.mood':'딸의 마음이 바뀐 때와 기다리던 기관사는?',
    '15.10.where':'편지와 기관고 기록을 견주면 딸은 어디로 갔나?',
    '15.11.train':'오늘 새벽 육교 밑을 지난 사고 열차는?',
    '15.12.truth':'누가 누구를 어느 요일에 불렀나요? 그 노인은 누구인가요?',
    '15.12.down':'마지막 화환을 단 날부터 세면 언제 내리나요?',
    '17.0.who':'그 신사는 누구며 무엇을 두고 갔나?',
    '17.1.amount':'한 다발에 100장입니다. 지급액과 잔액을 빼면 얼마가 비나요?',
    '17.2.yado':'어느 손님의 방에서 어디를 살펴야 할까?',
    '17.2.report':'그 사내는 언제 들어와 어떤 차림으로 돈을 옮겼나?',
    '17.3.up':'방금 2층에 다녀간 사람은 누구고 지금은 어디에 있나?',
    '17.4.kimi':'책상의 가벼운 동전은 누가 어디서 받았다고 했나요?',
    '17.4.count':'글자의 가짓수와 묶음 수, 묶음 안의 차례는?',
    '17.5.route':'종이가 옥중에서 왔다면 어떤 길을 거쳤나?',
    '17.6.first':'점자 묶음을 눌러 첫 지명 세 글자를 읽어 보세요.',
    '17.6.msg':'어디서 무엇을 누구 이름으로 받으라고 쓰였나요?',
    '17.7.henso':'그 가게 점원처럼 보이려면 어떻게 꾸며야 하나?',
    '17.7.plan':'지도에서 찾은 구와 내일 가게에서 댈 이름은 무엇인가요?',
    '17.8.shelf':'선반에서 아직 내주지 않은 꾸러미를 큰 것부터 짚으세요.',
    '17.8.name':'어떤 이름을 대고 어떻게 셈해야 하나?',
    '17.9.final':'친구의 이야기와 지폐를 대조하면 어디까지가 사실인가요?',
    '17.9.jodan':'띄어쓰기 없이 여덟째마다 읽으면 어떤 말이 되나요?',
    '02.1.gryce1':'총을 쏜 자리에서 무슨 일이 있었나?',
    '02.2.night':'식사 전부터 아침까지 일곱 사건을 이으세요. 빗장은 다시 걸린 때예요.',
    '02.3.third':'열쇠와 꼬인 띠는 어떻게 화격자에 들어갔나?',
    '02.4.chrono':'명함과 혼인 증명서는 누구의 이야기인가?',
    '02.4.glue':'띠 넷을 두 장에 나눠 붙이세요. 한 칸은 공백까지 여덟 글자예요.',
    '02.5.telegram':'고백서와 가루는 어떻게 한나에게 전해졌나?',
    '02.6.paper':'한 장이 모자란 묶음에서 두 줄을 포개세요. 옅은 줄은 원지의 몇째 줄인가요?',
    '02.7.final':'보고서에 적힌 여섯 가지 일은 실제로 누가 했나?',
    '04.0.note':'점의 위치와 얼굴 생김새를 수첩에 옮겨요.',
    '04.1.concl':'본명과 그 밤을 지켜본 눈, 마지막 주소를 짚어요.',
    '04.2.where':'침실이 보이는 자리와 닮은 소설 장면을 찾아요.',
    '04.3.up':'무슨 소리였나요? 판자가 휜 까닭과 올라갈 곳도 짚어요.',
    '04.4.peep':'어느 칸에서 엿봤나요? 시각과 소등 뒤 일을 안 방법도 골라요.',
    '04.5.trail':'두 방에서 머문 자리와 자국이 끊긴 곳을 이어요.',
    '04.6.plan':'밤에 지킬 곳과 잠자리를 정해요.',
    '04.7.pier':'검안과 증언을 대조하고 다리를 지난 시각을 짚어요.',
    '04.8.owner':'단추를 잃은 사람과 시신이 떠내려온 쪽을 짚어요.',
    '04.9.means':'로쿠로가 이름을 안 때와 본명·필체의 출처를 짚어요.',
    '04.10.iken':'초고에서 얼굴과 상처를 어떻게 설명했나요?',
    '04.11.days':'장갑을 건넨 날부터 청소한 날까지 며칠일까요?',
    '04.11.map':'증거마다 닮은 소설을 하나씩 연결해요. 같은 책은 한 번만 써요.',
    '04.11.planted':'단추가 떨어진 때와 놓인 때를 대조해 이유를 짚어요.',
    '04.12.accuse':'주소의 중심과 작가, 추락에 관한 내 의심을 적어요.',
    '04.12.excl':'기자가 방문하기 전의 두 주소를 이사 순서대로 빼요.',
    '04.12.henso':'각 소품으로 가릴 수 있는 특징을 골라요.',
    '04.13.last':'기록 세 줄과 사무카와의 추측 네 줄을 나눠요.',
    '08.0.note0':'어느 벤치였나요? 쪽지 세 줄을 풀고 누가 꺼내 본 흔적이 있는지 짚어요.',
    '08.1.sabo':'어느 판이 들리나요? 누르는 물건과 못이 없는 까닭을 짚고 몸 둘 곳을 정해요.',
    '08.2.walk':'내 방은 몇째 돌 아래였나요? 지요코는 누구 사진을 간직했나요? 분홍 편지를 받을 이는?',
    '08.3.knot3':'베개 곁 물건과 뚜껑은 어떤 모습인가요? 옹이를 끼우고 끈이 닿는 곳도 짚어요.',
    '08.4.pack':'엔도가 책을 포갠 버릇대로 옷가지를 돌려놓자. 접은 두 변을 견줘 맨 아래부터 고르자.',
    '08.5.gaku':'어느 밤이 구멍 안에 들었나요? 빗나간 거리 중 가장 짧은 값과 다음 밤도 짚어요.',
    '08.6.night6':'병은 어디에 닿았을까요? 비춰 본 흔적과 마개의 행방, 내 판의 차례도 짚어요.',
    '08.7.gossip':'문과 창은 잠겼나? 병의 위치와 주인, 경찰의 짐작, 직접 들은 시계 소리를 가리자.',
    '08.8.akechi8':'태엽을 감은 밤은? 병이 상자에 든 경위와 통로, 고다가 금연한 날도 짚자.',
    '08.9.last':'아케치의 첫 의심부터 단추와 숨은 자리까지 짚자. 내가 담배를 멀리한 까닭은?',
    '11.1.genkan1':'정오부터 네 시까지 누가 어디로 들어올 수 있었나?',
    '11.2.okuzashiki':'병풍과 방석에 흔적이 남을 때 무슨 일이 있었나?',
    '11.3.niwa':'발자국과 화분의 변화로 본 정원의 출입은?',
    '11.4.drawer':'사진과 편지로 조서 속 새 이름을 맞추자.',
    '11.4.saito4':'사이토는 은닉처를 어떻게 알았고 무엇을 두려워했나?',
    '11.5.ishigaki5':'검안과 수색에서 확인된 단서는 무엇인가?',
    '11.6.shokai':'띠지를 보고 한 꾸러미의 액수를 맞추자.',
    '11.7.sosaku7':'병풍과 방문객, 이틀의 행적과 사전의 흔적은?',
    '11.8.memo8':'두 사람의 반응 시간은 어떻게 달랐나?',
    '11.9.chosho9':'후키야가 병풍을 직접 볼 수 있던 때는 언제인가?',
    '11.9.wana':'병풍이 들어온 때와 진술의 모순을 어떻게 확인할까?',
    '16.1.when':'격자가 닫힌 시각과 그때 안방 불빛은?',
    '16.2.row':'헌책방을 가운데 두고 양옆 가게를 왼쪽부터 놓으세요.',
    '16.3.shoji':'격자를 닫은 뒤 누가 이 문을 지났나?',
    '16.4.report':'스위치의 지문과 평소 쓰던 사람은 일치하나?',
    '16.5.uraguchi':'밖에서 뒷문을 열 수 있나요? 문밖 자국은 뭘 알려 주나요?',
    '16.6.routes':'여덟 시 무렵 어느 길로 빠져나갈 수 있었나?',
    '16.7.nikai':'이층 창과 지붕에서 보고 들은 것은?',
    '16.8.doors':'서쪽에서 세면 가게마다 뒷문이 몇째인가?',
    '16.8.roji':'들어온 곳부터 떠난 곳까지 어떤 길을 거쳤나?',
    '16.9.accuse':'옷감과 지문을 함께 보면 어떤 설명이 가능한가?',
    '16.9.memory':'골목에서 본 고바야시의 윗옷과 바지는 각각 무슨 색이었나요?',
    '16.9.verdict':'전구 실험과 목격담을 바탕으로 고발의 네 대목을 고치세요.',
    '16.10.talk':'일손과 소음 탓을 뺀 세 반응의 번호를 작은 수부터 적으세요.',
    '16.10.final':'격자가 닫힌 그 밤 무슨 일이 있었나?'
  };
  const third=c=>/^(03|07|12|13|14|18|19)-/.test(c?.themeId||'');
  const volume=c=>third(c)||/^(05|06|09|10|15|17)-/.test(c?.themeId||'');
  const inWave=c=>volume(c)||/^(02|04|08|11|16)-/.test(c?.themeId||'');
  function arrangeVolume(work,paper,c,prop){
    const clean=[];
    const field=work.querySelector('.fw-field'),foot=work.querySelector('.fw-foot');
    // Keep free strokes on boards that fit. When the rows run below the
    // viewport, a vertical start should scroll rather than mark several
    // answers at once. Tapping a row or starting a drag sideways still works.
    const key=c.themeId.slice(0,2)+'.'+c.n+'.'+prop.lock.id;
    if(field&&['03.1.report','07.0.call','07.1.draw'].includes(key)){
      const boxes=[work.querySelector('.wb-tray'),work.closest('#modal-body')].filter(Boolean);
      const fit=()=>work.classList.toggle('case-pan',boxes.some(b=>b.scrollHeight>b.clientHeight+2));
      fit();
      if(typeof ResizeObserver==='function'){
        const resize=new ResizeObserver(fit);
        for(const el of [field,...boxes])resize.observe(el);
        clean.push(()=>resize.disconnect());
      }else work.classList.add('case-pan');
    }
    if(key==='05.13.trap')typesetTrentTrap(work,paper.querySelector('.wb-summary'));
    if(key==='14.7.when')work.classList.add('case-watch');
    // Re-opening a desk can restore an answer without a matching undo stack.
    // Never remove Clear when that happens, or when a model has its own state.
    const undo=foot?.querySelector('[data-undo]');
    if(undo&&work.dataset.tool!=='rebuild'){
      const state=c.st.locks?.[prop.lock.id];
      const filled=values=>Array.isArray(values)&&values.some(x=>x!=null&&x!=='');
      const sync=()=>{
        const used=filled(state?.hand)||filled(state?.draft)||
          state?.cross||state?.model186||state?.tower186||!undo.disabled;
        foot.classList.toggle('unused-actions',!used&&!work.querySelector('.i186,.f-lab,.fw-plan,.fw-links,.fw-stamp'));
      };
      const changes=new MutationObserver(sync);
      changes.observe(undo,{attributes:true,attributeFilter:['disabled']});
      const count=work.querySelector('.fw-top small');
      if(count)changes.observe(count,{childList:true});
      sync();clean.push(()=>changes.disconnect());
    }
    // The lighthouse is itself a playable instrument. Do not bury its handles
    // inside the question's scroll region on either orientation.
    const tower=paper.querySelector('.f-lab');
    if(tower){
      paper.after(tower);
      // Keep the numbered choices adjacent to the dial, then explain how
      // to retry below. Reuse the same live feedback and status elements.
      const tip=work.querySelector('.fw-tip');
      if(tip&&field)field.after(tip);
    }
    // A month redraw replaces both the arrows and the calendar. Put the
    // original, already-bound arrows on the reading leaf on a wide screen.
    if(field?.classList.contains('fw-calendar')&&field.querySelector('.w-month')){
      const landscape=matchMedia('(orientation:landscape) and (min-width:510px)');
      const controls=document.createElement('div');controls.className='case-month';
      paper.querySelector('.wb-fold').after(controls);
      const layout=()=>{
        if(!field.isConnected)return;
        const roller=field.querySelector('.fw-roller'),status=field.querySelector('.w-summary');
        const focused=document.activeElement;
        if(landscape.matches&&roller&&status){
          controls.replaceChildren(roller,status);
          G.Typeset?.apply(status);
        }else if(!landscape.matches&&controls.childElementCount){
          if(roller)controls.replaceChildren();
          else field.prepend(...controls.children);
        }
        if(focused?.isConnected&&focused!==document.activeElement)focused.focus({preventScroll:true});
      };
      const observer=new MutationObserver(layout);
      observer.observe(field,{childList:true});layout();
      if(landscape.addEventListener){
        landscape.addEventListener('change',layout);
        clean.push(()=>landscape.removeEventListener('change',layout));
      }else{
        landscape.addListener(layout);
        clean.push(()=>landscape.removeListener(layout));
      }
      clean.push(()=>observer.disconnect());
    }
    active.stopVolume=()=>clean.forEach(f=>f());
  }
  // The guide stays next to the evidence on short screens. Moving the
  // existing nodes preserves the live verdict, zoom and instrument state.
  function sideGuide(work,tray){
    if(!tray||work.classList.contains('side-guide'))return;
    const top=tray.querySelector(':scope>.fw-top'),tip=tray.querySelector(':scope>.fw-tip');
    if(!top||!tip)return;
    const side=document.createElement('div');side.className='wb-instructions';
    side.append(top,tip);tray.before(side);work.classList.add('side-guide');
  }
  // Split-view and browser chrome may leave a short, wide reading pane
  // before the general workbench grid takes over. Fit the actual pane,
  // keeping the original diagram, error, measurement and scroll positions.
  function fitRuler(work){
    const frame=work.closest('.modal-body'),tray=work.querySelector('.wb-tray');
    sideGuide(work,tray);
    const sheet=work.querySelector('.wb-file'),guide=work.querySelector('.wb-instructions');
    if(!frame||!sheet||!guide||!tray)return;
    const resets=[];
    const apply=(el,styles)=>{
      for(const [k,v] of Object.entries(styles)){
        const prev=el.style[k];resets.push(()=>{el.style[k]=prev});el.style[k]=v;
      }
    };
    const reset=()=>resets.splice(0).forEach(fn=>fn());
    function fit(){
      reset();
      if(!work.isConnected||getComputedStyle(work).display==='grid')return;
      const w=work.clientWidth,h=frame.clientHeight;
      const step=tray.querySelector('.fw-roller button');
      const minToolWidth=5*(step?.getBoundingClientRect().width||44);
      if(w<=h||w*.56<minToolWidth||work.scrollHeight<=h)return;
      const pad=getComputedStyle(frame);
      apply(work,{display:'grid',height:(h-parseFloat(pad.paddingTop)-parseFloat(pad.paddingBottom))+'px',
        gridTemplateColumns:'minmax(0,44fr) minmax(0,56fr)',gridTemplateRows:'minmax(0,1fr) auto'});
      const pane={overflowY:'auto',minWidth:'0',minHeight:'0'};
      apply(sheet,pane);apply(guide,{...pane,gridArea:'2 / 1',maxHeight:'35vh'});
      apply(tray,{...pane,gridArea:'1 / 2 / 3 / 3'});
    }
    fit();
    window.addEventListener('resize',fit);
    active.stopRuler=()=>{window.removeEventListener('resize',fit);reset()};
  }
  // The file heading is a fold button, so the prose pass leaves its sentences inline.
  // Keep the witness's inference separate from the preceding instructions.
  function typesetTrentTrap(work,heading){
    if(!heading)return;
    // This only affects the two-column desk. Give the longer phrases room at large type.
    work.style.gridTemplateColumns='minmax(min(15.5rem,52%),47fr) minmax(0,53fr)';
    heading.closest('button').style.paddingInline='4px';
    const parts=G.Typeset.sentences(heading.textContent);
    heading.replaceChildren();
    for(let i=0;i<parts.length;i+=3){
      const sentence=document.createElement('span');
      sentence.className='ko-group';
      const line=parts[i]+(parts[i+1]||'');
      for(const phrase of line.split(/ (?=사수를 짚어요\.$)/u)){
        if(sentence.firstChild)sentence.append(' ');
        const group=document.createElement('span');
        group.className='ko-group ko-unit';
        group.textContent=phrase;
        sentence.append(group);
      }
      heading.append(sentence,parts[i+2]||'');
    }
  }
  function prepareQuestion(modal,c,prop){
    const ruler=modal.querySelector('.wb-open[data-tool="scale"]');
    if(ruler)fitRuler(ruler);
    if(!inWave(c)||!prop?.lock||modal.classList.contains('wave-lab'))return;
    const title=questions[c.themeId.slice(0,2)+'.'+c.n+'.'+prop.lock.id];
    if(!title)return;
    const paper=modal.querySelector('.wb-file,.dial-paper');
    if(!paper)return;
    const work=paper.closest('.wb-open'),tray=work?.querySelector('.wb-tray');
    const full=paper.querySelector('.wb-content')||paper;
    const text=full.querySelector(':scope>p');
    if(!text)return;
    modal.classList.add('reading-desk');
    if(volume(c))modal.classList.add('case-volume');
    if(third(c))modal.classList.add('case-third');
    // The old short-prompt exception hides its fold when there are no pins.
    // These pages always use a question, including an empty notebook.
    paper.classList.remove('brief-question');
    const fold=paper.querySelector('.wb-fold,.dial-question')||document.createElement('button');
    const dial=!work;
    if(!fold.parentNode){fold.className='dial-question';fold.type='button';paper.prepend(fold)}
    const heading=document.createElement('span');
    heading.className='wb-summary';heading.textContent=title;
    text.id='case-question-full';text.classList.add('question-full');
    fold.setAttribute('aria-controls',text.id);
    const expand=open=>{
      paper.classList.toggle(dial?'read-full':'open',open);
      fold.setAttribute('aria-expanded',String(open));
      fold.setAttribute('aria-label',open?'원문 접기':'원문 펼치기 · '+title);
      fold.replaceChildren(open?'원문 접기':heading);
      paper.scrollTop=0;
      if(full!==paper)full.scrollTop=0;
    };
    fold.onclick=()=>expand(fold.getAttribute('aria-expanded')!=='true');
    expand(false);
    G.Typeset?.apply(heading);
    G.Typeset?.apply(text);
    if(!tray)return;
    // Keep the original controls, listeners and live error messages in the
    // same workbench. Paired models own the controls in their tray.
    if(!work.classList.contains('side-guide')&&!work.classList.contains('paired-desk')&&!work.classList.contains('wb-tower')&&
        !work.classList.contains('wb-comparison')&&work.dataset.tool!=='rebuild'){
      sideGuide(work,tray);
    }
    const tip=work.querySelector('.fw-tip');
    if(tip)G.Typeset?.apply(tip);
    if(volume(c))arrangeVolume(work,paper,c,prop);
    // A sketch and its legend need a single reading surface. Separate
    // scrollers on a short phone left just a sliver of the street visible.
    const legend=work.querySelector(':scope>.wb-instructions');
    if(legend&&work.classList.contains('wb-illustrated')&&work.dataset.tool==='timeline'){
      const spread=document.createElement('div');spread.className='case-spread';
      paper.before(spread);spread.append(paper,legend);
    }
    // On low screens leave the model and controls together. Put its original
    // instructions under the question, retaining the live node (skill level,
    // wrong-answer feedback, ARIA) and restoring its place on rotation.
    const guide=work.querySelector('.r187-instruction,.i186-help');
    const model=work.querySelector('.r187,.i186');
    if(guide&&model&&!work.classList.contains('wb-comparison')&&window.matchMedia){
      G.Typeset?.apply(guide);
      const landscape=matchMedia('(orientation:landscape) and (min-width:510px)');
      const arrange=()=>{
        if(!guide.isConnected)return;
        if(landscape.matches){
          if(fold.nextElementSibling!==guide)fold.after(guide);
        }else if(!model.contains(guide))model.prepend(guide);
      };
      const trial=work.layoutTrial;
      if(trial)work.layoutTrial=()=>{trial();arrange()};
      arrange();
      if(landscape.addEventListener){
        landscape.addEventListener('change',arrange);
        active.stopGuide=()=>landscape.removeEventListener('change',arrange);
      }else{
        landscape.addListener(arrange);
        active.stopGuide=()=>landscape.removeListener(arrange);
      }
    }
  }
  function bindLocation(){
    const title=document.getElementById('play-title'),place=document.getElementById('place-name');
    if(!title||!place)return;
    const refresh=()=>{
      const c=G.Play?.cur,enabled=inWave(c)&&c.metric;
      title.parentElement.classList.toggle('case-place',!!enabled);
      place.classList.toggle('case-place',!!enabled);
      let badge=title.parentElement.querySelector('.case-name');
      if(!enabled){badge?.remove();return}
      if(!badge){badge=document.createElement('strong');badge.className='case-name';title.before(badge)}
      badge.textContent=c.stage.place||c.stage.title||title.textContent;G.Typeset?.apply(badge);
      G.Typeset?.apply(place);
    };
    const observer=new MutationObserver(refresh);
    observer.observe(title,{childList:true});
    observer.observe(place,{childList:true});
    refresh();
  }
  if(typeof document!=='undefined'&&typeof MutationObserver==='function'){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindLocation,{once:true});
    else bindLocation();
  }
  function notes(){
    const c=G.Play.cur;
    if(!c)return;
    if(G.Post.isCase(c))return G.Post.notes(c);
    if(!c.metric)return G.Memo.show();
    return G.Inquiry.open(c);
  }

  // A separate sheet keeps the active object, item actions, camera, and
  // listeners on the live puzzle. Never derive records from the lock's needs.
  let active=null, sheet=null;
  const recent=new WeakMap();
  function attach(focus,desk){
    const c=G.Play?.cur;
    if(!c?.metric||G.Post?.isCase(c)||c.themeId===G.Tutorial?.id)return;
    const prop=c.stage.props?.find(p=>p===focus || (desk&&p._id===focus._id&&p.lock===focus.lock));
    const pen=document.getElementById('modal-pen');
    if(!prop||!pen)return;
    if(desk)recent.set(c,{prop,classic:desk.classic,phase:c.st.phase});
    const button=document.createElement('button');
    button.type='button';button.className='hand-open';button.textContent='수첩';
    button.setAttribute('aria-label','추리 수첩 열기');button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>unfold();
    pen.before(button);
    active={c,prop,desk,button};
    document.getElementById('modal').classList.add('has-hand');
    // G.UI attaches the notebook before the device is mounted in after().
    if(desk)Promise.resolve().then(()=>{
      if(active?.button===button&&c===G.Play.cur&&button.isConnected)prepareQuestion(document.getElementById('modal'),c,prop);
    });
  }
  function fold(resume=true){
    if(!sheet)return false;
    const {root,scrolls}=sheet;
    if(active&&resume&&inWave(active.c)){
      const tab=root.querySelector('[data-sheet]:not([hidden])');
      active.reading={tab:tab?.dataset.sheet,y:tab?.scrollTop||0,
        gallery:tab?.querySelector('.ev-gallery')?.scrollTop||0,
        opened:Array.from(tab?.querySelectorAll('details')||[]).map(el=>el.open)};
    }
    sheet=null;
    root.querySelector('.ev-detail[open]')?.close?.();
    root.close?.();root.remove();
    if(!resume||!active||active.c!==G.Play.cur)return true;
    for(const [el,x,y] of scrolls)if(el.isConnected){el.scrollLeft=x;el.scrollTop=y}
    active.button.focus({preventScroll:true});
    return true;
  }
  function detach(){
    fold(false);
    active?.stopGuide?.();
    active?.stopVolume?.();
    active?.stopRuler?.();
    if(active)document.getElementById('modal')?.classList.remove('reading-desk','case-volume','case-third');
    active?.button.remove();
    active=null;
  }
  function toggleBag(){
    if(!active)return false;
    if(!fold())unfold('items');
    return true;
  }
  function priorDesk(c,prop){
    const last=recent.get(c),p=last?.prop;
    if(!p||p===prop||last.phase!==c.st.phase||!c.stage.props.includes(p))return;
    if((p.if&&!G.Play.cond(p.if))||!G.Play.lockReady(p)||!G.Space.canInspect(p))return;
    return last;
  }
  function returnAction(c,prop){
    const last=priorDesk(c,prop);
    if(!last)return;
    const p=last.prop;
    return {label:'이전 장치로 · '+G.UI.esc(G.Space.nameOf(p)),onClick:()=>{
      if(c!==G.Play.cur||priorDesk(c,prop)!==last)return;
      G.Locks.open({id:p._id,_id:p._id,model:p.model,name:G.Space.nameOf(p),lock:p.lock},last.classic);
    }};
  }
  function unfold(initial){
    if(!active||sheet||active.c!==G.Play.cur)return;
    const {c,prop,desk}=active,esc=G.UI.esc,st=c.st;
    const rows=G.Inquiry.entries(c);
    const cards=G.Inquiry.cards(c,rows);
    const root=document.createElement('dialog');
    root.className='hand-sheet';
    if(inWave(c))root.classList.add('case-pages');
    if(volume(c))root.classList.add('case-volume');
    root.setAttribute('aria-label','추리 수첩');
    const scrolls=Array.from(document.querySelectorAll('#modal-body,.wb-tray,.wb-file,.fw-field,.modal-actions,.wb-instructions,.wb-content,.dial-paper,.dial-entry,.case-spread'))
      .map(el=>[el,el.scrollLeft,el.scrollTop]);
    sheet={root,scrolls};
    const tabs=[['notes','사진 보드']];
    if(cards.length)tabs.push(['cards','단서 카드']);
    if(st.inv.length)tabs.push(['items','가방']);
    if(volume(c)&&!rows.length&&tabs.length>1)tabs.shift();
    const back=!desk&&returnAction(c,prop);
    root.innerHTML='<header><button type="button" data-return>'+(desk?'‹ 문제로':'‹ 돌아가기')+'</button><strong tabindex="-1" autofocus>'+esc(G.Space.nameOf(prop))+'</strong></header>'+
      (tabs.length>1?'<nav>'+tabs.map(([id,title])=>'<button type="button" data-tab="'+id+'">'+title+'</button>').join('')+'</nav>':'')+
      '<section data-sheet="notes"><div class="inq-heading" hidden></div>'+
      (rows.length?'<div class="inq-leaves"></div><div class="inq-pages" hidden><button type="button">‹ 이전</button><output aria-live="polite"></output><button type="button">다음 ›</button></div>':'<p>직접 살펴본 기록이 이곳에 남아요.</p>')+'</section>'+
      '<section data-sheet="cards" class="journal-cards" hidden>'+cards+'</section>'+
      '<section data-sheet="items" hidden><p role="status"></p>'+st.inv.map((id,i)=>{
        const it=G.Play.item(id);
        return '<details><summary>'+esc(it.name)+'</summary><div>'+(it.look||it.desc||'')+'</div>'+
          (desk?'':'<button type="button" data-try="'+i+'">여기에 대 보기</button>')+'</details>';
      }).join('')+'</section>'+
      (back?'<button type="button" data-resume>'+back.label+'</button>':'');
    if(rows.length)G.Inquiry.board(root,rows);
    G.Inquiry.bindCards(root);
    function showTab(id){
      for(const btn of root.querySelectorAll('[data-tab]'))btn.setAttribute('aria-pressed',String(btn.dataset.tab===id));
      for(const el of root.querySelectorAll('[data-sheet]'))el.hidden=el.dataset.sheet!==id;
    }
    for(const b of root.querySelectorAll('[data-tab]'))b.onclick=()=>showTab(b.dataset.tab);
    const prior=active.reading;
    const target=initial||prior?.tab;
    showTab(tabs.some(([id])=>id===target)?target:tabs[0][0]);
    const inventory=st.inv.slice();
    for(const b of root.querySelectorAll('[data-try]'))b.onclick=()=>{
      if(c!==G.Play.cur||sheet?.root!==root||desk)return;
      if(!G.Play.tryItem(prop,inventory[b.dataset.try])){
        const msg=root.querySelector('[role=status]');
        msg.textContent='이렇게는 달라지는 게 없다.';
        msg.scrollIntoView({block:'nearest'});
      }
    };
    if(back)root.querySelector('[data-resume]').onclick=()=>{
      if(c!==G.Play.cur||sheet?.root!==root)return;
      G.UI.hide();
      back.onClick();
    };
    root.querySelector('[data-return]').onclick=()=>fold();
    root.oncancel=e=>{e.preventDefault();fold()};
    root.onkeydown=e=>{
      e.stopPropagation();
      if(e.key==='Escape'||e.code==='KeyI'){e.preventDefault();fold()}
    };
    root.onclick=e=>{
      if(e.target!==root)return;
      const b=root.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)fold();
    };
    document.body.append(root);G.UI.glue(root);
    if(root.showModal)root.showModal();else root.setAttribute('open','');
    if(prior&&prior.tab===target){
      const tab=root.querySelector('[data-sheet]:not([hidden])');
      if(tab){
        tab.querySelectorAll('details').forEach((el,i)=>{if(prior.opened[i])el.open=true});
        tab.scrollTop=prior.y;
        const gallery=tab.querySelector('.ev-gallery');
        if(gallery)gallery.scrollTop=prior.gallery;
      }
    }
  }
  return {notes,attach,detach,fold,toggleBag,returnAction,get attached(){return !!active}};
})();
