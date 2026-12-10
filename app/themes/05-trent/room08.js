// 〈화이트 게이블스〉 방 8: 부인의 침실과 발코니 — 침대에서 보이는 것, 셀레스틴의 아침, 프랑스식 창의 큰 지문, 나간 길을 가린다(선택형 4칸).
// 방 크기는 설계서 4.6×5.6 m에 발코니 띠 1.0 m를 붙였다(칸막이 z 5.6에 프랑스식 창, 틈으로 발코니에 나설 수 있다).
// 근거: design/puzzles/05-trent.md ‘방 8’, design/themes/05-trent.md ‘방 8’ 배치표, 원작 5·8·9·11·15장. 검사: tools/puzzles/05-trent/room08.py
G.registerRoom('05-trent', 8, {
  title: '부인의 침실과 발코니',
  intro: '화요일 오후 2시, 서재 위의 부인 침실. 11시 반에 맨더슨 방에 든 "다른 사람"은 계단으로 내려오지 않았다.',
  cards: [
    { id: 'r8-view', title: '침대에서 보이는 것', text: '베개에 머리를 두고 누우면, 열린 연결문 틈으로 보이는 것은 저쪽 방 침대 머리맡의 붙박이장 앞면 하나뿐이다.', at: 'bed', if: 'lay' },
    { id: 'r8-door', title: '침대 쪽으로 연 문짝', text: '밤엔 늘 열려 있고, 문짝이 침대 쪽으로 열려 있어서 저한테는 옆방이 안 보여요.', item: 'celestine' },
    { id: 'r8-big', title: '갑절 큰 손가락', text: '크고 새로운 자국 다섯이 떠올랐다. 왼손 둘, 오른손 셋. 화장대 거울의 부인 손가락보다 갑절은 크다.', at: 'fwin', if: 'fw.dust' },
    { id: 'r8-hall', title: '막힌 복도', text: '복도로 나가면 계단 머리와 하인 복도뿐이고, 복도 끝의 키 큰 창은 열리지 않는 붙박이 창이다.', at: 'hdoor' },
    { id: 'r8-sash', title: '창 아래 새 자갈', text: '바로 아래가 서재 프랑스식 창, 그 밖의 부드러운 붉은 새 자갈이다. 여기서 뛰어내렸다면 자갈에 깊게 패인 자국이 남았을 것이다.', at: 'sash' },
    { id: 'r8-drop', title: '발코니에서 잔디로', text: '난간을 넘어 매달리면 발끝에서 잔디까지 1.3 m쯤 — 몇 피트만 떨어지면 된다. 화단 가장자리 흙에 얕게 눌린 자리 둘.', at: 'balc' },
  ],
  place: '맨더슨 부인의 침실',
  view: 'top',   // 침실과 발코니가 칸막이로 나뉘어 조감이 낫다
  size: [4.6, 6.6], height: 2.9, cut: 's',
  floor: '#7a8a6a', floorTile: 0.6, floorStyle: 'boards', wall: '#c4ccb8', skirting: 0xcfc8b6,
  mood: 'day', moodBy: { tue: 'day', 2330: 'night' },
  ambience: ['sea', 'wind'],
  lights: [
    { at: [3.0, 1.8, 0.4], color: '#ffb35c', power: 1.1, range: 3.5, if: '@2330' },
    { at: [2.3, 1.6, 5.2], color: '#b8c8e8', power: 0.5, range: 4, if: '@2330' },
    { at: [2.3, 1.8, 4.8], color: '#fff4dc', power: 1.0, range: 6, if: '@tue' },
  ],
  start: [2.6, 3.1],
  startItems: ['notebook', 'lettercase', 'bowl', 'print', 'martin', 'mabel1', 'loan', 'desknote', 'orchard', 'exchange', 'stock', 'wrists', 'powder', 'camera', 'cupples'],
  partitions: [{ from: [0, 5.6], to: [4.6, 5.6], gaps: [[1.5, 3.1]], h: 2.9 }],
  phases: [
    { id: 'tue', label: '화요일', note: '— 지금, 조사' },
    { id: '2330', label: '일요일 23:30', note: '— 연결문은 열려 있고, 커튼을 친 창은 열린 채. 맨더슨 방에 불이 켜진다' },
  ],
  phase0: 'tue',
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 4</b> 그날 밤 서재의 "맨더슨"은 평소와 달랐다. 마틴은 등과 모자만 보았다.
<b>방 5</b> 11시 반에 올라간 사람은 계단으로 내려오지 않았다. 1층은 아침까지 잠김 → 2층 창으로 나갔다.
<b>방 7</b> 맨더슨의 에나멜 구두를 <b>더 큰 발</b>이 신고 서재 창 밖 붉은 자갈을 밟았다. 사냥 재킷을 입고 올라와 벗어 두고, 틀니 그릇을 침대 옆으로 옮겼다 → 그날 밤 그 방에 든 사람은 <b>맨더슨이 아니다</b>.
<b>맞지 않는 조각</b>: 부서진 서류 지갑, 1000파운드와 다이아몬드, 29파운드 10실링.</div>`,
    },
    lettercase: { name: '부서진 서류 지갑', model: 'broken-letter-case', look: '맞지 않는 조각: 자물쇠 끈의 고정쇠가 뜯겨 나간 빈 가죽 서류 지갑(8×6인치). 맨더슨 방 서랍장 위에 있었다.' },
    bowl: { name: '의치 그릇(빌려 옴)', model: 'teeth-glass-bowl', look: '맨더슨 방의 유리 그릇. 회색 가루로 떠오른 큰 손가락 자국 셋(한쪽 둘, 반대쪽 엄지). 밤 전에 돌려놓아야 한다.' },
    plate_chest: { name: '건판: 서랍 앞면의 지문', model: 'glass-negative', look: '맨더슨 방 서랍장 오른쪽 맨 윗서랍 앞면의 큰 손가락 자국 둘. 아직 현상하지 않았다.' },
    plate_dec: { name: '건판: 디캔터의 지문', model: 'glass-negative', look: '서재 디캔터 어깨의 큰 손가락 자국. 아직 현상하지 않았다.' },
    print: { name: '창 밖 발자국 치수', model: 'diary-leaves', look: '서재 창 밖 붉은 새 자갈: 정원 쪽에서 창으로 <b>걸어 들어오는</b> 발자국뿐(길이 10⅝인치, 에나멜 구두). 다른 자국은 없다.' },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '11시 15분 서재, 11시 반 위층. 12시 반까지 식료품실에서 깨어 있었고 그 뒤엔 층계참의 방에서 잠귀 밝게 잤다. 밤새 계단 소리 없음.' },
    mabel1: { name: '메이블의 말(응접실)', model: 'diary-leaves', look: '10시 직전 남편이 지폐와 금화를 빌려 갔다. "마로 씨가 달빛 드라이브를 가자고 조른다."' },
    loan: { name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves', look: '맞지 않는 조각: 맨더슨이 10시 직전 아내에게서 빌려 간 29파운드 10실링.' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 섀미가죽 주머니 둘의 다이아몬드.' },
    orchard: { name: '과수원 길의 말(마틴)', model: 'diary-leaves', look: '"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul."' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 12분 신청, 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓.' },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '틀니 없음(침실 그릇), 왼쪽 눈 총상, 양 손목 긁힘과 멍, 사망 발견 6~8시간 전(경직).' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓.' },
    camera: { name: '접이식 건판 카메라', model: 'folding-plate-camera', look: '쿼터 플레이트 건판 카메라와 건판 한 상자. 검은 종이 몇 장.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    celestine: {
      name: '셀레스틴의 말', model: 'diary-leaves',
      look: `<div class="paper"><b>셀레스틴</b>, 부인의 레이디스 메이드.
· "아침 7시에 차를 들고 <b>복도 문</b>으로 들어오면 오른쪽에 연결문이 있어요. 밤엔 <b>늘 열려 있고</b>, 문짝이 <b>침대 쪽으로</b> 열려 있어서 저한테는 옆방이 안 보여요. 들여다보지 않고 닫아요. 월요일 아침에도 그랬어요."
· "쟁반을 놓고 커튼을 걷고 나왔어요. 마님은 곤히 주무셨고요."
· "마님은 그 밤 주인님 방에 불이 켜질 때 반쯤 깨셨대요. 몇 마디 나누고 다시 잠드셨고, 밤새 아무 소리도 못 들으셨대요. 주인님이 그렇게 말씀을 많이 하신 건 처음이었다고요."</div>`,
    },
    plate_window: {
      name: '건판: 프랑스식 창의 지문', model: 'glass-negative',
      look: '부인 침실 프랑스식 창 왼쪽 문짝의 큰 손가락 자국 다섯(왼손 둘, 오른손 셋)을 찍은 건판. 아직 현상하지 않았다.',
    },
  },
  props: [
    // ── 북쪽 벽: 연결문과 침대 ──
    { id: 'cdoor', model: 'connecting-door', at: [3.0, 0], rot: 0, state: { open: 'cdoor.open|@2330' }, name: '맨더슨 방으로 통하는 연결문',
      look: '맨더슨 방과 이어지는 문. 이 방 쪽으로, 침대 쪽으로 열린다. 밤에는 늘 열어 둔다.',
      looks: [{ if: '@2330', text: '활짝 열린 문틈으로 옆방 천장 등의 귤빛이 새어 든다.' }],
      actions: [{ label: '문을 활짝 연다', if: '@tue&!cdoor.open', set: 'cdoor.open', say: '연결문을 밤처럼 침대 쪽으로 활짝 젖혔다.' }] },
    { id: 'bed', model: 'mabel-bed', at: [1.25, 1.0], rot: 0, state: { slept: '@2330' }, name: '부인의 침대',
      look: '머리판이 맨더슨 방과의 칸막이벽에 붙어 있다. 연결문은 머리맡 조금 너머.',
      looks: [{ if: 'lay', text: '베개에 머리를 두고 누우면, 열린 연결문 틈으로 보이는 것은 저쪽 방 침대 머리맡의 <b>붙박이장 앞면 하나뿐</b>이다. 침대도 서랍장도 구두 선반도 보이지 않는다. 그를 보려면 일어나 문까지 가야 했다.' }],
      actions: [{ label: '침대에 누워 연결문 쪽을 본다', if: '!lay&cdoor.open|!lay&@2330', set: 'lay', say: '부인의 베개에 머리를 두고 누웠다.' }] },
    { model: 'draped-bedside-table', at: [0.27, 0.3], rot: 0, deco: true },
    { model: 'draped-bedside-table', at: [2.22, 0.3], rot: 0, deco: true },
    { id: 'lamp', model: 'copper-electric-lamp', at: [0.27, 0.3], y: 0.71, rot: 0, name: '구리 전기 스탠드',
      look: '침대 양쪽 탁자 가운데 <b>문에서 먼 쪽</b>의 구리 스탠드. 침대에서 닿는 불은 이것 하나뿐이다.' },
    // ── 동쪽 벽: 복도 문, 스위치, 빈 장 ──
    { id: 'hdoor', model: 'bedroom-door', at: [4.6, 0.65], rot: -90, name: '복도로 나가는 문',
      look: '셀레스틴이 아침에 들어오는 복도 문. 복도로 나가면 계단 머리와 하인 복도뿐이고, 복도 끝의 키 큰 창은 열리지 않는 붙박이 창이다. 계단으로는 아무도 내려오지 않았다(방 5).' },
    { id: 'switch', model: 'tumbler-switch-plate', at: [4.6, 1.45], y: 1.3, rot: -90, name: '문 안쪽의 텀블러 스위치',
      look: '놋쇠 텀블러 스위치. 천장 등을 켜고 끈다. 침대에서는 손이 닿지 않는다.',
      actions: [
        { label: '불을 끄고 일요일 밤 11시 반을 떠올린다', if: '!@2330', phase: '2330', say: '불을 끄고 커튼을 쳤다. 일요일 밤, 열린 연결문 너머로 맨더슨 방의 불이 켜진다.' },
        { label: '불을 켜고 지금으로', if: '!@tue', phase: 'tue', say: '스위치를 올렸다. 화요일 오후다.' },
      ] },
    { model: 'built-in-wardrobe', at: [4.6, 3.4], rot: -90, deco: true },
    // ── 서쪽 벽: 내리닫이 창과 화장대 ──
    { id: 'sash', model: 'mabel-sash-window', at: [0, 2.8], rot: 90, opts: { open: 0.3 }, name: '내리닫이 창',
      look: '바로 아래가 서재 프랑스식 창, 그 밖의 부드러운 붉은 새 자갈이다. 여기서 뛰어내렸다면 자갈에 깊게 패인 자국이 남았을 것이다.' },
    { id: 'dress', model: 'mabel-dressing-table', at: [0.26, 4.4], rot: 90, state: { open: 'dress.dust' }, name: '부인의 화장대',
      look: '거울을 접어 둔 화장대. 셀레스틴: "이 거울은 마님 말고는 아무도 안 만져요."',
      looks: [{ if: 'dress.dust', text: '거울 테두리에 작고 가는 손가락 자국이 떠올랐다. 부인의 손이다.' }],
      use: { powder: { set: 'dress.dust', say: '거울 테두리에 회색 가루를 뿌리고 털었다.' } } },
    // ── 남쪽: 프랑스식 창(칸막이 위)과 발코니 ──
    { id: 'fwin', model: 'mabel-french-window', at: [2.3, 5.6], rot: 180, state: { drawn: '@2330', prints: 'fw.dust', blackPaper: 'fw.photo', open: (st) => (st.phase === '2330' ? 0.35 : 0.6) }, name: '프랑스식 창과 두꺼운 커튼',
      look: '연결문 맞은편의 프랑스식 창. 밤에는 늘 열어 두고 두꺼운 벨벳 커튼을 친다. 커튼은 스쳐도 바스락거리지 않고, 유리문은 더 밀어도 소리가 없다.',
      looks: [
        { if: 'fw.dust', text: '<b>왼쪽 문짝 안쪽 면</b>, 작고 오래된 자국들 사이에 <b>크고 새로운 자국 다섯</b>이 떠올랐다. 왼손 둘, 오른손 셋. 화장대 거울의 부인 손가락보다 갑절은 크다.' },
        { if: '@2330', text: '커튼이 쳐져 있고, 그 뒤 유리문은 한 뼘쯤 열려 있다. 바깥은 달빛.' },
      ],
      actions: [{ label: '검은 종이를 대고 카메라로 찍는다', if: 'fw.dust&has:camera&!got_plate_window', set: 'fw.photo', give: 'plate_window', say: '반대편 유리에 검은 종이를 붙이고 건판 카메라로 지문을 찍었다.' }],
      use: { powder: { set: 'fw.dust', say: '왼쪽 문짝 안쪽 면에 회색 가루를 뿌리고 털었다.' } } },
    {
      id: 'balc', model: 'iron-balcony', at: [2.3, 6.07], y: -0.12, rot: 0, solid: false, name: '철제 난간의 발코니',
      look: '창 밖의 작은 발코니. 난간 아래로 좁은 화단, 그 너머 넓은 잔디. 난간을 넘어 매달리면 발끝에서 잔디까지 1.3 m쯤 — 몇 피트만 떨어지면 된다. 화단 가장자리 흙에 얕게 눌린 자리 둘.',
      lock: {
        id: 'balcony', log: '부인의 침실에서 침대에서 보이는 것은 붙박이장 하나뿐이고, 셀레스틴은 문짝이 가려 못 보았다. 프랑스식 창의 큰 지문은 남자 손이었다. 그 사람은 잠든 부인의 방을 가로질러 발코니로 나갔다.', type: 'choice', labels: ['침대에서 보이는 것', '셀레스틴이 못 본 까닭', '창의 큰 지문', '나간 길'],
        slotOptions: [['맨더슨 침대', '붙박이장 하나', '구두 선반', '서랍장'], ['문이 닫힘', '문짝이 가림', '커튼이 가림'], ['메이블', '셀레스틴', '남자 손'], ['복도 문', '내리닫이 창', '발코니']],
        answer: ['붙박이장 하나', '문짝이 가림', '남자 손', '발코니'], maxTries: 3, button: '수첩에 적는다',
        cards: ['r8-view', 'r8-door', 'r8-big', 'r8-drop'],
        aha: '침대에선 붙박이장만 보이고, 셀레스틴은 문짝에 가렸다. 창의 큰 손은 남자 것. 그는 발코니에서 잔디로 내려갔다.',
        prompt: '부인이 침대에서 연결문 너머로 <b>볼 수 있었던 것</b>, 셀레스틴이 아침에 옆방을 <b>보지 못한 까닭</b>, 프랑스식 창의 <b>큰 지문</b>, 그리고 그 "다른 사람"이 이 방에서 <b>나간 길</b>.<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { id: 'celestine', model: 'common:person', at: [3.8, 2.2], rot: -100, opts: { top: 'coat', topColor: '#18181c', bottom: 'skirt', bottomColor: '#18181c', hair: 'bob', hairColor: '#2a1e18', height: 1.55 }, name: '셀레스틴',
      look: '검은 옷의 레이디스 메이드. 자기 일의 순서를 정확히 기억하고 있다.',
      actions: [{ label: '아침 7시의 일을 묻는다', if: '!got_celestine', give: 'celestine', say: '셀레스틴이 복도 문에서 침대까지 걸으며 그날 아침을 재연해 보였다.' }] },
  ],
  solution: '붙박이장 하나 / 문짝이 가림 / 남자 손 / 발코니. 그 사람은 불을 끄고 기다렸다가, 양말 바람으로 잠든 부인의 방을 가로질러 소리 없는 커튼 뒤 유리문을 밀고, 발코니 난간을 넘어 잔디로 내려갔다.',
  hints: [
    '연결문을 활짝 열고 부인의 침대에 누워 보세요(스위치로 그 밤을 떠올려도 됩니다). 셀레스틴에게 아침 일을 묻고, 화장대 거울과 프랑스식 창 왼쪽 문짝에 회색 가루를 써 보세요. 복도 문과 내리닫이 창, 발코니도 살피세요.',
    '문은 침대 쪽으로 열리고 셀레스틴은 복도 문에서 다가옵니다. 창의 새 자국은 부인의 손가락보다 갑절 크고, 셀레스틴의 손도 작습니다. 복도는 계단과 붙박이 창뿐, 내리닫이 창 아래는 걸어 들어온 발자국만 있는 새 자갈입니다.',
    '침대에서 보이는 것과 문의 열리는 방향, 셀레스틴이 다가오는 길을 그려 보세요. 창의 큰 지문은 부인과 셀레스틴의 손 크기와 견주고, 나간 길은 복도와 내리닫이 창 아래의 새 자갈 자국이 말해 줍니다. 네 칸을 이 근거대로 채우세요.',
  ],
  fragment: {
    title: '왜 하필 이 방인가',
    text: '부인의 베개에서는 열린 연결문 너머로 붙박이장 하나만 보인다. 스위치는 문 옆에 있고, 아침의 셀레스틴은 침대 쪽으로 젖혀진 문짝에 가려 옆방을 보지 못한다. 그 사람은 맨더슨의 목소리로 그녀와 몇 마디를 나누고 불을 끄고 기다렸다가, 그녀가 다시 잠들자 이 방을 가로질러 커튼 뒤로, 발코니로, 잔디로 내려갔다. 왼쪽 문짝에 남은 것은 남자의 큰 손이다.<br><br>그런데 왜 하필 이 방이었을까. 같은 쪽에 빈 손님방이 둘이나 있는데. 그녀가 깨어 있었다면? 그녀가 처음부터 알고 있었다면? 절벽 아래에서 두 팔을 벌리던 모습이 자꾸 떠오른다. 나는 그 생각을 수첩에 적지 않았다.',
  },
});
