// 〈화이트 게이블스〉 방 16: 셰퍼드 식당(에필로그) — 컵플스의 고백을 듣고, 세 해답을 묶어 그 밤의 흔적 열둘이 각각 누구의 손에서 나왔는지 가른다(선택형 12칸, 테마의 마지막 방).
// 근거: design/puzzles/05-trent.md ‘방 16’, design/themes/05-trent.md ‘방 E’(14×6 m 그대로), 원작 16장. 검사: tools/puzzles/05-trent/room16.py
G.registerRoom('05-trent', 16, {
  title: '셰퍼드 식당',
  intro: '런던, 겨울 저녁 7시 반, 셰퍼드 식당. 컵플스 씨가 맞은편에 앉아 이야기를 시작하려 한다.',
  place: '셰퍼드 식당',
  stand: [6, 3.6], face: 'e',   // 가운데 트인 바닥에서 손수레와 구석 탁자가 있는 동쪽을 본다
  size: [14.0, 6.0], height: 3.6, cut: 's',
  floor: '#8a6a42', floorTile: 0.8, floorStyle: 'boards', wall: '#3e2c1c', skirting: 0x2a1e14,
  mood: 'lamp',
  ambience: ['crowd', 'fire'],
  lights: [{ at: [7.0, 0.7, 0.6], color: '#ff9a4a', power: 1.6, range: 6 }, { at: [3.5, 3.0, 3.0], color: '#ffe8b8', power: 0.9, range: 7 }, { at: [10.5, 3.0, 3.0], color: '#ffe8b8', power: 0.9, range: 7 }],
  start: [7.0, 4.8],
  startItems: ['notebook', 'flashA', 'flashB', 'flashC', 'casekey', 'loan', 'wrists', 'bellbook', 'waiter', 'cupples'],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>1막(방 0~11) 나의 해답</b>: 그 밤 서재에 앉고 맨더슨 방에 든 "맨더슨"은 마로였다 — 지문, 한 치수 큰 구두, O.U.D.S. 그는 잠든 부인의 방을 지나 발코니로 나갔고, 0시 12분 전에 사우샘프턴으로 떠났다. 그리고 나는 그가 쐈다고 썼다.
<b>2막(방 12~13) 마로의 해답</b>: 맨더슨은 질투 망상으로 마로에게 도둑 누명을 씌우는 덫을 놓았다(잠근 서류 지갑, 1000파운드와 다이아몬드, 외투 속 열쇠, 해리스 선실표, "달빛 드라이브"). 8번 그린의 총성 뒤 마로는 시신과 자기 총을 보고 "맨더슨을 살아 돌아오게" 했다.
<b>3막(방 14~15)</b>: 그린에는 세 번째 사람이 있었다. 두 손목을 움켜쥔 손, 1야드 넘는 총구, 가시금작화 뒤, 들길, 23:05 필기실의 14호 — 컵플스. 총을 막다가 쏘았다.</div>`,
    },
    flashA: { name: '마로의 이야기 ① 응접실 창', model: 'diary-leaves', look: '경비 이야기에 맨더슨의 손이 엉덩이 주머니로 가다 멈췄다 — 자기 지갑은 이미 잠근 서류 지갑 속. 응접실 커튼의 그림자: 아내에게서 금화와 지폐를 빌리며 "Marlowe has persuaded me to go for a moonlight run in the car." 4년 만에 처음 들은 말의 거짓말.' },
    flashB: { name: '마로의 이야기 ② 후사경', model: 'diary-leaves', look: '8번 홀 문 앞 작별, 후사경 속 얼굴. 250야드 가서 마로가 <b>끈의 고정쇠를 뜯어</b> 서류 지갑을 열었다 — 1000파운드, 맨더슨의 주머니 지갑, 다이아몬드 두 주머니.' },
    flashC: {
      name: '마로의 이야기 ③ 8번 그린과 그 밤', model: 'diary-leaves',
      look: `<div class="paper">· 그린의 시신 곁 모자, 발치에 <b>마로의 총</b> — 차를 가지러 간 사이 맨더슨이 마로 방에서 가져간 것.
· 흰 문 안에서 자기 구두를 벗고 <b>맨더슨의 에나멜 구두</b>를 억지로 신었다 — 내내 아팠지만 터진 줄은 몰랐다.
· 서재: 위스키 독한 한 잔, 나머지는 찬장의 휴대용 술병에 채웠다(<b>반병 빈 디캔터</b>).
· 맨더슨 방: 구두를 문밖에, 옷을 의자에, <b>틀니를 그릇에 넣고 세면대에서 침대 옆으로</b>.
· 시신에 옷을 입힌 것도 그였다. "커프스를 당겨 내릴 생각을 했더라면, 구두끈을 단정히 맸더라면… 시계를 엉뚱한 주머니에 넣은 건 큰 실수였지요. 너무 서둘렀습니다."</div>`,
    },
    casekey: { name: '열쇠와 서류 지갑', model: 'broken-letter-case', look: '분홍 테이프 열쇠가 부서진 서류 지갑의 자물쇠에 꼭 맞는다. 그 밤 홀에 걸린 마로의 외투 왼쪽 옆주머니에 들어 있었다 — 맨더슨이 넣었을 것.' },
    loan: { name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves', look: '맨더슨이 10시 직전 아내의 escritoire에서 빌려 간 29파운드 10실링. 마로의 경비로 은행 종이봉투에 넣어 주었다.' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목 모두 안쪽에 엄지 하나, 바깥쪽에 손가락 넷 — 움켜쥔 손. 그 사이로 손톱 긁힘.' },
    bellbook: { name: '벨 기록부(6월 13일)', model: 'will-copy', look: '23:05 필기실 — 우유 한 잔, 1페니 우표 한 장 — 14호.' },
    waiter: { name: '웨이터의 말', model: 'diary-leaves', look: '숨이 찬 노신사, 무릎까지 이슬에 젖은 바짓단, 소매의 가시금작화 가시, 활짝 열린 필기실 창.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '"그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호, 우유와 소다수.' },
    confession: {
      name: '컵플스의 고백', model: 'diary-leaves',
      look: `<div class="paper">포크로 식탁보 가장자리를 1인치씩 짚어 가며.
· "그 일요일 밤 9시 45분, 취침 전 산책을 나섰소. 들길로 화이트 게이블스 뒤를 지나 8번 홀 문 거의 맞은편에서 도로로 나와, 잔디를 따라 절벽 끝까지 갔다 올 생각으로 문 안에 몇 걸음 들어섰지. 차 소리. 문 앞에 멈춘 차에서 맨더슨이 내렸소. 나는 돌담 옆 나무 그늘에 있었고 두 사람의 말을 다 들었소 — 마로 군의 이야기 그대로요."
· "차가 떠나자 그는 왼손 등을 차를 향해 사납게 흔들었소. 그린에 들어가 고개를 숙이고 섰다가, <b>오른손으로 외투 주머니에서 총을 꺼내</b> 달빛에 얼굴을 쳐들고 이를 드러내더니 — 자기 가슴을 겨누었소. 정말 죽으려 했는지, 상처만 내고 마로 군을 살인미수와 강도로 몰려 했는지 나는 지금도 모르오."
· "뛰쳐나가 그 팔을 잡았소. 그가 으르렁대며 뿌리치고 내 가슴을 치고 총을 내 머리에 겨누었소. 나는 그의 <b>두 손목</b>을 붙들고 매달렸지. 말 한마디 없이 엉켰소. 어떻게 했는지 모르게 총을 낚아채 몇 걸음 물러섰는데, 그가 내 목을 향해 덤볐소. <b>1야드쯤</b>에서, 얼굴을 향해, 무작정 쏘았소."
· "총을 던지고 맥을 짚었소. 차 소리에 9번 티 가시금작화 그늘에 웅크렸소. 아침에 정문에서 다툰 것을 여섯이 들었으니까. 마로 군이 자살로 알리리라 여겼소. 그가 시신을 안아 올리자 담을 따라 빠져나와 들길을 달려 <b>필기실 창</b>으로 넘어 들어갔소. 우유 한 잔과 우표를 청했지. 11시 조금 넘어서였소."
· "마로 군이 기소되었다면 증인석에 섰을 것이오."</div>`,
    },
  },
  props: [
    // ── 판자벽과 벽난로 ──
    { model: 'chophouse-panelling', at: [1.0, 0], rot: 0, deco: true },
    { model: 'chophouse-panelling', at: [3.0, 0], rot: 0, deco: true },
    { model: 'chophouse-panelling', at: [5.0, 0], rot: 0, deco: true },
    { model: 'chophouse-panelling', at: [9.0, 0], rot: 0, deco: true },
    { model: 'chophouse-panelling', at: [11.0, 0], rot: 0, deco: true },
    { model: 'chophouse-panelling', at: [13.0, 0], rot: 0, deco: true },
    { model: 'chophouse-panelling', at: [0, 1.0], rot: 90, deco: true },
    { model: 'chophouse-panelling', at: [0, 3.0], rot: 90, deco: true },
    { model: 'chophouse-panelling', at: [0, 5.0], rot: 90, deco: true },
    { model: 'chophouse-panelling', at: [14.0, 1.0], rot: -90, deco: true },
    { model: 'chophouse-panelling', at: [14.0, 3.0], rot: -90, deco: true },
    { model: 'chophouse-panelling', at: [14.0, 5.0], rot: -90, deco: true },
    { id: 'fire', model: 'library-fireplace', at: [7.0, 0], rot: 0, opts: { lit: true, time: '19:30' }, name: '큰 벽난로',
      look: '셰퍼드의 큰 벽난로. 석탄불이 판자벽을 붉게 물들인다. 선반의 시계는 7시 반.' },
    // ── 탁자들 ──
    { id: 'usual', model: 'sheppard-table', at: [1.2, 1.3], rot: 0, opts: { spilled: false }, name: '내 단골 탁자',
      look: '오늘은 마권업자 셋이 차지했다. 돼지고기 접시와 경마 신문. 반대편 구석으로 간다.' },
    { model: 'common:person', at: [1.2, 0.55], rot: 0, opts: { top: 'jacket', topColor: '#6a4a2e', hat: 'bowler', height: 1.72 }, deco: true },
    { model: 'common:person', at: [0.45, 1.3], rot: 90, opts: { top: 'jacket', topColor: '#4a5a3a', hat: 'bowler', height: 1.7 }, deco: true },
    { model: 'sheppard-table', at: [4.0, 1.3], rot: 0, opts: { spilled: false }, deco: true },
    { model: 'sheppard-table', at: [10.0, 1.3], rot: 0, opts: { spilled: false }, deco: true },
    { model: 'sheppard-table', at: [12.8, 1.3], rot: 0, opts: { spilled: false }, deco: true },
    { model: 'sheppard-table', at: [1.2, 4.4], rot: 0, opts: { spilled: false }, deco: true },
    { model: 'sheppard-table', at: [4.4, 4.4], rot: 0, opts: { spilled: false }, deco: true },
    { model: 'sheppard-table', at: [9.6, 4.4], rot: 0, opts: { spilled: false }, deco: true },
    { id: 'trolley', model: 'mutton-trolley', at: [7.0, 3.0], rot: 0, state: { open: 'mutton' }, name: '양고기 안장살 수레',
      look: '은 덮개를 씌운 수레. 셰퍼드의 자랑, 양고기 안장살.',
      actions: [{ label: '안장살을 청한다', if: '!mutton', set: 'mutton', say: '웨이터가 은 덮개를 젖히고 안장살을 두툼하게 저몄다. 감자와 함께.' }] },
    { id: 'waiter', model: 'common:person', at: [8.2, 3.4], rot: -60, opts: { top: 'jacket', topColor: '#f0ece0', bottomColor: '#1e1e22', height: 1.75 }, name: '셰퍼드의 웨이터',
      look: '웨이터가 계산대 아가씨에게 무언가 속삭인다. 구석 자리 노신사가 우유와 소다수를 시켰다는 이야기일 것이다.' },
    {
      id: 'corner', model: 'sheppard-table', at: [12.8, 4.6], rot: 0, state: { spilled: 'got_confession' }, name: '반대편 구석 탁자',
      look: '컵플스 씨와 마주 앉은 구석 탁자. 나는 들떠서 메이블과의 약혼을 이야기하고, 캠든 사건과 정황증거로 사람을 교수대에 보내는 일을 떠들었다. 그는 이미 눈치채고 있었다고 했다.',
      looks: [
        { if: '!got_confession', text: '컵플스 씨가 내 수첩을 가리킨다. “맨 마지막 장을 좀 보여 주겠소?” 맞은편의 그에게 수첩을 내밀어 보자.' },
        { if: 'got_confession', text: '와인 잔을 들다 절반을 식탁보에 쏟았다. 붉은 얼룩이 번진다. 컵플스 씨는 마지막 한 입을 먹고 수염을 닦았다. 냅킨을 두 번 접었다 펼치고 주름을 따라 세 칸을 그었다.' },
      ],
      lock: {
        if: 'got_confession',
        id: 'final', log: '컵플스의 고백을 듣고 세 해답을 묶어 그 밤의 흔적 열둘을 가렸다. 덫인 총과 거짓말, 29파운드 10실링, 외투 속 열쇠는 맨더슨의 손에서, 두 손목과 1야드, 필기실 창은 컵플스의 손에서, 살아 돌아온 맨더슨의 부순 지갑과 터진 구두, 틀니, 디캔터, 커프스는 마로의 손에서 나왔다.', type: 'choice',
        sections: [
          { at: 0, title: '소지품과 옷', notes: [
            ['casekey', '분홍 테이프 열쇠는 외투 왼쪽 주머니에서 나왔다.'],
            ['flashB', '자동차가 8번 홀 문에서 250야드쯤 멀어졌을 때 끈의 고정쇠가 뜯겼다.'],
            ['flashC', '차를 가지러 간 사이 방에서 물건 하나가 사라졌다. 흰 문 안에서는 구두를 바꿔 신었다.'],
          ] },
          { at: 4, title: '증언과 장부', notes: [
            ['flashA', '경비 이야기가 나오자 손이 엉덩이 주머니로 가다 멈췄다. 부인이 들은 드라이브 이야기를 떠올린다.'],
            ['flashC', '서재에서 한 잔을 마신 뒤, 남은 위스키를 휴대용 술병에 채웠다.'],
            ['bellbook', '23시 5분, 필기실. 우유 한 잔과 우표 한 장을 14호 앞으로 달았다.'],
          ] },
          { at: 8, title: '몸에 남은 흔적', notes: [
            ['wrists', '양쪽 손목에 엄지 하나와 손가락 넷의 자국이 마주 보였다.'],
            ['flashC', '서두른 사람은 침실에서 그릇을 옮겼고, 옷을 입히면서 소맷부리를 잊었다.'],
            ['confession', '“말 한마디 없이 엉켰소.” 그린의 두 사람 중 누구의 말이었나?'],
          ] },
        ],
        from181: [3, 7, 0, 8, 1, 10, 6, 2, 4, 11, 5, 9],
        labels: ['외투에 열쇠 넣기', '서류 지갑 부수기', '마로 방에서 총 꺼내기', '구두 터뜨리기', '드라이브 이야기 꾸미기', '디캔터 반병 비우기', '필기실 창 넘기', '29파운드 10실링 빌리기', '두 손목 붙잡기', '커프스 정돈 잊기', '1야드의 총성', '침실 틀니 옮기기'],
        options: ['맨더슨', '마로', '컵플스'],
        answer: ['맨더슨', '마로', '맨더슨', '마로', '맨더슨', '마로', '컵플스', '맨더슨', '컵플스', '마로', '컵플스', '마로'], maxTries: 3, button: '냅킨에 표를 그린다',
        prompt: '냅킨의 세 칸에 그 밤의 흔적을 나눠 적었다. 각각 <b>누구의 손</b>에서 나왔을까?',
      } },
    { id: 'cupples', model: 'common:person', at: [13.6, 4.6], rot: -90, opts: { top: 'coat', topColor: '#1c1c1e', bottomColor: '#1c1c1e', hairColor: '#b0aca4', height: 1.68 }, name: '컵플스 씨',
      look: '우유와 소다수 잔을 앞에 둔 컵플스 씨. 사건이 "본질적으로는 평범하다"고 한다 — 한쪽은 미친 사람의 망상, 한쪽은 무고한 사람의 대담한 속임수. 내가 말했다. 배심석에 앉았다면 당신도 마로를 유죄라 했을 거라고. "나는 배심석이 아니라 증인석에 있었을 것이오. 마로 군의 이야기를 뒷받침할 증거가 하나 있소. 내 증언이오."',
      looks: [{ if: 'got_confession', text: '<i>"It\'s very simple," he said. "I shot Manderson myself."</i>' }],
      actions: [{ label: '수첩의 마지막 장을 보인다', if: '!got_confession', give: 'confession', say: '14호, 23시 5분, 우유 한 잔. 컵플스 씨는 그 글씨를 오래 들여다보다 포크를 내려놓았다. “내가 직접 겪은 일을 말해 주겠소.” 나는 고백을 받아 적고 구석 탁자 위에 냅킨을 펼쳤다.' }] },
  ],
  solution: '소지품과 옷 — 맨더슨 · 마로 · 맨더슨 · 마로.<br>증언과 장부 — 맨더슨 · 마로 · 컵플스 · 맨더슨.<br>몸에 남은 흔적 — 컵플스 · 마로 · 컵플스 · 마로.<br><br>맨더슨은 출발 전에 덫을 놓았다. 마로는 그 덫을 알아차리고 주인이 살아 돌아온 것처럼 꾸몄다. 그린의 몸싸움과 필기실 창을 이은 것은 컵플스의 발걸음이었다.',
  hints: [
    '컵플스 씨에게 수첩의 마지막 장을 보이고 고백을 들으세요. 그다음 마로의 이야기 셋, 열쇠와 서류 지갑, 빌려 간 돈, 손목 스케치, 벨 기록부를 다시 읽으세요. 수첩에는 세 막의 해답이 정리되어 있습니다.',
    '덫을 놓은 사람은 총을 가져가고 거짓말을 하고 돈을 빌리고 열쇠를 넣었습니다. 그를 연기한 사람은 지갑을 부수고, 그의 구두를 신고, 그의 방과 서재에서 그가 되었고, 시신에 옷을 입혔습니다. 그를 쏜 사람은 두 손목을 붙들었고, 1야드에서 쏘았고, 들길로 달아났습니다.',
    '열두 칸은 덫을 놓은 사람, 맨더슨을 연기한 사람, 총을 쏜 사람 세 몫으로 나뉩니다. 총을 가져가고 돈을 빌리고 열쇠를 넣은 쪽, 지갑을 부수고 구두를 신고 틀니를 옮긴 쪽, 두 손목을 붙들고 들길로 달아난 쪽을 방 1~15의 수첩에서 하나씩 갈라 칸을 채우세요.',
  ],
  fragment: {
    title: '트렌트 최후의 사건',
    text: '<i>"It\'s very simple," he said. "I shot Manderson myself."</i> 나는 잔을 들다 와인 절반을 식탁보에 쏟았다.<br><br>세 번이었다. 나는 마로가 쐈다고 썼고, 마로는 맨더슨이 자기를 쐈다고 믿었고, 쏜 사람은 그 밤 산책을 나섰던 노신사였다. 내 수첩은 마지막 장에서 그의 이름에 닿았다. 그러나 그것을 확인해 준 것은 내 이성이 아니라, 거짓말을 하지 않으려던 한 사람의 고백이었다. 1년 반 전 나는 바로 그 손에게 지문 가루를 부어 달라고 부탁했다.<br><br>"Cupples, I am cured. I will never touch a crime-mystery again." 맨더슨 사건은 필립 트렌트의 마지막 사건이 될 것이다. 인간 이성의 무력함을 이토록 밝히 보여 준 사건이니, 저녁값은 당신이 내시오.',
  },
  ending: {
    title: '화이트 게이블스의 그 밤',
    text: '시그스비 맨더슨은 아무 근거 없이 아내와 비서 존 마로를 의심했다. 그는 그 의심을 아무에게도 말하지 않고, 평생 시장에서 쓰던 수로 덫을 놓았다. 무일푼인 비서에게 1000파운드를 찾아오게 하고, 다이아몬드를 사 모으고, 조지 해리스라는 이름으로 파리행 선실을 잡게 했다. 일요일 밤 그는 장물을 담아 잠근 서류 지갑을 마로에게 들려 사우샘프턴으로 보내고, 열쇠는 그의 외투에 넣고, 아내와 집사에게는 처음으로 말로 거짓말을 했다. 마로가 달빛 드라이브를 졸랐다고.<br><br>골프장 8번 홀 문에서 차를 내린 그는 마로의 총으로 자기 가슴을 겨누었다. 돌담 그늘에서 그 모습을 본 사람은 산책을 나온 너새니얼 컵플스였다. 노인은 뛰어들어 두 손목을 붙들었고, 엉킨 끝에 빼앗은 총이 1야드 앞에서 터졌다. 따지러 돌아온 마로는 자기 총 곁에 쓰러진 주인을 보았다. 사실대로 말하면 교수대였다. 그는 맨더슨을 살아 돌아오게 했다 — 에나멜 구두와 사냥 재킷과 모자로 서재에 앉아, 두 증인에게 사우샘프턴을 심고, 잠든 부인의 방을 지나 발코니로 내려갔다.<br><br>트렌트는 그 연기를 구두와 지문으로 꿰뚫었지만, 질투에 사로잡힌 남자의 망상을 그대로 물려받아 마로를 살인자로 적었다. 원고는 발표되지 않았고, 1년 반 뒤 불 속으로 들어갔다. 공식 기록은 지금도 "신원 미상의 인물(들)"이다. 진실을 아는 사람은 셋뿐이다. 그리고 트렌트는 다시는 범죄 수수께끼에 손대지 않기로 했다.',
  },
});
