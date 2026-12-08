// 〈화이트 게이블스〉 방 7: 맨더슨의 방 — 터진 에나멜 구두, 밑창의 붉은 자갈, 옮겨진 의치 그릇, 의자 위 사냥 재킷을 읽어 "그날 밤 이 방에 든 사람"을 가린다(선택형 5칸).
// 근거: design/puzzles/05-trent.md ‘방 7’, design/themes/05-trent.md ‘방 7’ 배치표, 원작 4·5·11·15장. 검사: tools/puzzles/05-trent/room07.py
G.registerRoom('05-trent', 7, {
  title: '맨더슨의 방',
  intro: '화요일 오후 1시, 계단 오른쪽 첫 방. 흰 회칠 벽에 좁은 나무 침대뿐인 "수도사의 방"이다. 서재 창 밖에 찍힌 것은 이 방 구두 선반의 에나멜 구두였다.',
  place: '맨더슨의 방',
  stand: [0.8, 1.6], face: 'e',   // 서쪽 창 곁에서 침대와 옷장이 있는 동쪽을 본다
  size: [4.6, 3.4], height: 2.9, cut: 's',
  floor: '#6a4e30', floorTile: 0.6, floorStyle: 'boards', wall: '#ece8dc', skirting: 0x8a6a42,
  mood: 'day',
  ambience: ['wind', 'sea'],
  lights: [{ at: [0.5, 1.6, 1.95], color: '#fff0c8', power: 1.2, range: 5 }],
  start: [2.25, 1.65],
  startItems: ['notebook', 'print', 'martin', 'mabel1', 'loan', 'desknote', 'orchard', 'exchange', 'stock', 'wrists', 'powder', 'camera', 'cupples'],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 4</b> 그날 밤 서재의 "맨더슨"은 평소와 달랐다(창, 모자, 외투, 위스키). 마틴은 등과 모자만 보았다. 11시 19분 사우샘프턴에 장거리 통화.
<b>방 5</b> 11시 반에 올라간 사람은 계단으로 내려오지 않았다 → 2층 창으로 나갔다.
<b>방 6</b> 맨더슨은 10시 직전 아내에게서 29파운드 10실링을 빌렸다. "마로가 달빛 드라이브를 조른다."
<b>맞지 않는 조각</b>: 1000파운드와 다이아몬드, 29파운드 10실링, "not a word to a soul".</div>`,
    },
    print: { name: '창 밖 발자국 치수', model: 'diary-leaves', look: '서재 창 밖 새 자갈: 길이 10⅝인치, 좁고 앞코 둥근 야회용 구두. <b>붉은 기 도는 새 자갈은 이 집에서 서재 창 밖에만 깔았다</b>(진입로는 묵은 회색 자갈). 맨더슨의 에나멜 구두 한 짝과 꼭 맞는다. 그 구두는 월요일 아침 침실 문밖에 있었다.' },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '사냥 재킷은 저녁 식사 뒤 서재에서 갈아입는 옷, <b>벽난로 옆 찬장에 겁니다. 위층으로 가져가신 적이 없어요.</b> 11시 15분 서재, 11시 반 위층.' },
    mabel1: { name: '메이블의 말(응접실)', model: 'diary-leaves', look: '10시 직전 남편이 지폐와 금화를 빌려 갔다(늘 100파운드를 지니는 사람인데). "마로 씨가 달빛 드라이브를 가자고 조른다."' },
    loan: { name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves', look: '맞지 않는 조각: 일요일 밤 10시, 맨더슨이 아내에게서 빌려 간 29파운드 10실링. 왜? 어디로?' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 섀미가죽 주머니 둘의 다이아몬드.' },
    orchard: { name: '과수원 길의 말(마틴)', model: 'diary-leaves', look: '"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul."' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 12분 신청, 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓.' },
    plate_dec: { name: '건판: 디캔터의 지문', model: 'glass-negative', look: '서재 디캔터 어깨의 큰 손가락 자국. 아직 현상하지 않았다.' },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '날개 칼라·야회 셔츠에 낮 정장, 틀니 없음(침실 그릇), 왼쪽 눈 총상, 양 손목 긁힘과 멍.' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓.' },
    camera: { name: '접이식 건판 카메라', model: 'folding-plate-camera', look: '쿼터 플레이트 건판 카메라와 건판 한 상자.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    lettercase: {
      name: '부서진 서류 지갑', model: 'broken-letter-case',
      look: '<b>맞지 않는 조각</b> — 서랍장 위 잡동사니 사이에 있던 두꺼운 가죽 서류 지갑. 8×6인치쯤, 작은 자물쇠가 달린 끈으로 채우게 되어 있는데, 끈의 고정쇠가 가죽째 뜯겨 나갔다. 속은 비었다. 무엇을 담았던 것인지, 누가 왜 부쉈는지 모르겠다.',
    },
    bowl: {
      name: '의치 그릇(빌려 옴)', model: 'teeth-glass-bowl',
      look: '맨더슨 방 침대 옆의 얕은 유리 그릇. 틀니는 머치에게 맡기고 그릇만 빌려 왔다. 회색 가루로 떠오른 큰 손가락 자국 셋 — 한쪽에 둘, 반대쪽에 엄지 하나. 손바닥이 축축했던 사람이 쥐었다. 밤 전에 돌려놓아야 한다.',
    },
    plate_chest: {
      name: '건판: 서랍 앞면의 지문', model: 'glass-negative',
      look: '서랍장 오른쪽 맨 윗서랍의 반들반들한 앞면에 떠오른 크고 새로운 손가락 자국 둘을 찍은 건판. 아직 현상하지 않았다.',
    },
  },
  props: [
    // ── 북쪽 벽: 복도 문과 구두 선반 ──
    { model: 'bedroom-door', at: [4.0, 0], rot: 0, deco: true },
    { id: 'shelves', model: 'shoe-shelves', at: [1.75, 0], rot: 0, name: '구두 선반 두 단',
      look: '길고 낮은 두 단에 구두가 열여덟 켤레, 하나하나 구두골을 끼워 두었다. 부츠는 하나도 없다. 모두 같은 구두골로 지은 좁고 앞코 둥근 구두 — 작고 잘생긴 발을 자랑하던 사람이다. 위 선반 창 쪽 끝에 에나멜 구두가 한 켤레뿐.',
      looks: [{ if: 'shelf.all', text: '열여덟 켤레를 하나하나 다 보았다. 맨더슨의 발에 맞춰 지은 구두들은 하나같이 멀쩡하다. 터지거나 늘어난 데가 있는 것은 에나멜 구두 한 켤레뿐이다.' }],
      actions: [{ label: '구두를 하나하나 살핀다', if: '!shelf.all', set: 'shelf.all', say: '선반의 구두를 모두 내려 갑피와 밑창을 살피고 다시 올렸다.' }] },
    { id: 'shoes', model: 'patent-leather-shoes', at: [0.55, 0.17], y: 0.51, rot: 0, state: { magnify: 'shoe.mag', trees: '!shoe.trees' }, name: '에나멜 구두 한 켤레',
      look: '가장 가벼운 끈 달린 야회용 구두. 아주 얇은 밑창, 토캡 없음. 많이 신어 낡았지만 아주 최근에 닦았다. 갑피에 무언가 눈에 걸린다.',
      looks: [
        { if: 'shoe.mag', text: '돋보기로 보니, 두 짝 모두 두 끈 날개가 갑피에서 솟는 자리(vamp)의 가로 보강 땀이 끊어지고 가죽이 1/8인치도 안 되게 터졌다. 힘이 빠지면 가장자리가 다시 붙어 감정가가 아니면 보이지 않는다. <b>터진 가장자리가 아주 신선하다.</b> 갑피와 밑창을 잇는 땀이 앞코와 바깥쪽에서 당겨져 이음선에 드러났다. 뒤축과 발등 사이 밑창 허리에 <b>붉은 자갈 알갱이</b>.' },
        { if: 'shoe.trees', text: '구두골을 빼 보니 다른 구두와 똑같은 구두골이다. 헐겁지도 빡빡하지도 않다 — 구두골이 가죽을 터뜨린 것이 아니다.' },
      ],
      actions: [
        { label: '돋보기로 갑피를 본다', if: '!shoe.mag', set: 'shoe.mag', say: '두 짝을 창빛에 대고 돋보기로 이음선을 따라갔다. 나도 모르게 멘델스존의 ‘무언가’를 아주 작게 휘파람으로 불고 있었다.' },
        { label: '구두골을 빼 본다', if: '!shoe.trees', set: 'shoe.trees', say: '구두골을 뽑아 다른 구두의 것과 견주었다.' },
      ] },
    // ── 서쪽 벽: 창과 세면대 ──
    { id: 'cwin', model: 'creeper-window', at: [0, 1.95], rot: 90, opts: { open: 0.4 }, name: '넝쿨 두른 창',
      look: '바깥 창틀 둘레로 두꺼운 넝쿨이 자랐다. 바람에 잎이 바스락거리고 나무 위에서 새가 운다. 창 아래는 현관 포치 지붕과 회색 진입로다.' },
    { id: 'wash', model: 'washing-stand', at: [0.24, 0.85], rot: 90, name: '대리석 세면대',
      look: '대리석 상판 세면대. 물병과 대야, 비누. 세수한 흔적이 없다. 상판 한가운데에 둥근 물 자국 고리 — 무언가 작은 그릇이 오래 놓여 있던 자리다. 지름이 침대 옆 유리 그릇과 꼭 같다.' },
    // ── 남쪽 벽: 서랍장과 연결문 ──
    { id: 'chest', model: 'dressing-chest', at: [0.75, 3.13], rot: 180, state: { open: 'chest.open', prints: 'chest.dusted' }, name: '서랍장(화장대로 씀)',
      look: '위에 빗, 솔, 칼라 단추, 시가 칼, 작은 물건들이 서두른 사람처럼 흐트러져 있다. 그 잡동사니 사이에 가죽 서류 지갑 하나.',
      looks: [
        { if: 'chest.open', text: '오른쪽 맨 윗서랍에는 넥타이들. 검은 것, 파란 것, 회색 것. 파란 것 하나 자리가 비었다.' },
        { if: 'chest.dusted', text: '오른쪽 맨 윗서랍의 반들반들한 앞면에 크고 새로운 손가락 자국 둘이 회색으로 떠올랐다. 서랍을 닫은 오른손이다.' },
      ],
      actions: [
        { label: '오른쪽 맨 윗서랍을 연다', if: '!chest.open', set: 'chest.open', say: '손수건으로 손잡이를 감싸 서랍을 열었다.' },
        { label: '서랍 앞면을 카메라로 찍는다', if: 'chest.dusted&has:camera&!got_plate_chest', give: 'plate_chest', say: '서랍 앞면에 건판 카메라를 바짝 대고 찍었다.' },
      ],
      use: { powder: { set: 'chest.dusted', say: '서랍 앞면에 회색 가루를 뿌리고 붓으로 털었다.' } } },
    { id: 'case', model: 'broken-letter-case', at: [0.55, 3.05], y: 0.86, rot: 160, take: 'lettercase', name: '가죽 서류 지갑',
      look: '두꺼운 가죽 서류 지갑. 자물쇠 끈의 고정쇠가 가죽째 뜯겨 나갔고 속은 비었다. 어디에도 맞지 않는 물건이다.' },
    { id: 'cdoor', model: 'connecting-door', at: [3.0, 3.4], rot: 180, name: '부인 침실로 통하는 연결문',
      look: '메이블 침실과 이어지는 문. 메이블의 말로는 이 방은 사실 그녀 침실에 딸린 드레싱 룸이고, 문은 밤에 늘 열어 둔다. 문은 저쪽 방 쪽으로 열린다.' },
    // ── 동쪽 벽: 붙박이장과 침대 ──
    { model: 'built-in-wardrobe', at: [4.6, 1.25], rot: -90, opts: { w: 0.6 }, deco: true },
    { id: 'wardB', model: 'built-in-wardrobe', at: [4.6, 2.95], rot: -90, state: { open: 'ward.open', taken: 'ward.open' }, name: '연결문 옆 붙박이장',
      look: '침대 머리맡, 칸막이벽 옆의 키 큰 붙박이장.',
      looks: [{ if: 'ward.open', text: '낮 정장 여섯 벌 자리 중 <b>갈색 정장 한 벌 자리가 비었다</b>. 시신이 입고 있던 그것이다. 구두 상자 하나도 비었다.' }],
      actions: [{ label: '문을 연다', if: '!ward.open', set: 'ward.open', say: '붙박이장 문을 열었다.' }] },
    { id: 'bed', model: 'narrow-wooden-bed', at: [3.62, 2.05], rot: -90, name: '좁은 나무 침대',
      look: '칠하지 않은 참나무 침대. 시트와 담요가 흐트러졌다. 누군가 누웠다 일어난 자리. 베개는 거의 눌리지 않았다.' },
    { model: 'plain-bedside-table', at: [3.3, 1.33], rot: 0, deco: true },
    { id: 'bowlP', model: 'teeth-glass-bowl', at: [3.25, 1.35], y: 0.70, rot: 0, state: { prints: 'bowl.dusted' }, name: '침대 옆 유리 그릇의 틀니',
      look: '침대 옆 작고 수수한 탁자 위, 얕은 유리 그릇의 물속에 틀니. 위턱의 보이는 이가 다 달렸고 금 입천장판이 반짝인다. 섬세한 치과 솜씨다. 몇 해 동안 날마다 끼던 것.',
      looks: [{ if: 'bowl.dusted', text: '그릇 바깥에 큰 손가락 자국 셋 — 한쪽에 둘, 반대쪽에 엄지 하나. 손바닥이 꽤 축축한 사람이 쥐었다.' }],
      actions: [{ label: '틀니는 머치에게 맡기고 그릇을 빌린다', if: 'bowl.dusted&!got_bowl', give: 'bowl', say: '틀니를 꺼내 머치 경감에게 맡기고, 그릇은 손수건에 싸서 빌렸다. 밤 전에 돌려놓아야 한다.' }],
      use: { powder: { set: 'bowl.dusted', say: '그릇 바깥에 회색 가루를 뿌리고 붓으로 털었다.' } } },
    { model: 'wrought-iron-candlestick', at: [3.42, 1.25], y: 0.70, deco: true },
    { id: 'chair', model: 'rush-chair', at: [1.6, 1.0], rot: 150, name: '골풀 의자',
      look: '에나멜 구두 두 짝을 이 의자에 올려놓고 마주 앉아 30분을 생각했다. 수첩을 편다.',
      lock: {
        id: 'impostor', log: '맨더슨의 방에서 터진 구두와 붉은 자갈, 옮겨진 의치 그릇, 의자 위 재킷을 읽었다. 맨더슨보다 발이 큰 사람이 서재 창으로 들어온 구두를 신고 사냥 재킷을 입고 올라와 틀니를 옮겨 놓았다. 그날 밤 이 방에 든 사람은 맨더슨이 아닌 다른 사람이다.', type: 'choice', labels: ['구두의 터짐', '밑창의 자갈', '의치 그릇', '의자 위 재킷', '이 방에 든 이'],
        slotOptions: [['오래 신음', '큰 발', '구두골 탓'], ['서재 창 밖', '진입로', '헛간 흙'], ['늘 두던 곳', '누가 옮김', '하녀가 옮김'], ['늘 두던 곳', '입고 올라옴', '하녀가 옮김'], ['맨더슨', '다른 사람']],
        answer: ['큰 발', '서재 창 밖', '누가 옮김', '입고 올라옴', '다른 사람'], maxTries: 3, button: '수첩에 적는다',
        prompt: '이 방에서 찾은 평소와 다른 것 넷은 각각 무엇을 말하나. 그리고 그날 밤 11시 반에 이 방에 든 사람은 누구였나.<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { id: 'chair2', model: 'rush-chair', at: [1.5, 2.3], rot: 60, opts: { clothes: true }, name: '옷을 걸쳐 둔 골풀 의자',
      look: '요란한 밝은 트위드 <b>사냥 재킷</b>, 검은 바지와 조끼, 검은 넥타이가 단정치 않게 걸쳐 있다. 주머니는 모두 비었다. 일요일 저녁의 옷이다.' },
    { id: 'maid', model: 'common:person', at: [3.2, 0.7], rot: 200, opts: { top: 'coat', topColor: '#2a2a30', bottom: 'skirt', bottomColor: '#2a2a30', hair: 'bob', hairColor: '#6a4a30', height: 1.6 }, name: '하녀',
      look: '구두를 닦는 하녀. "월요일 아침 8시쯤, 주인님 방 <b>문밖</b>에 에나멜 구두가 나와 있어서 늘 하던 대로 닦았어요. 주인님은 밤에 신은 구두를 늘 문밖에 내놓으세요. 소식을 듣고 선반에 올려 두었고요. 구두골은 다 같은 거예요, 주인님 발에 맞춰 지은. <br>의치 그릇은 <b>늘 세면대 위</b>에 있었어요. 저는 이 방을 건드리지 않았어요, 경찰이 손대지 말라고 해서요. <br>사냥 재킷이요? 그건 서재 찬장에 거는 거예요. 제가 아침마다 위로 가져오는 건 턱시도 재킷뿐이에요. <b>저는 사냥 재킷을 올려 온 적이 없어요.</b>"' },
  ],
  solution: '큰 발 / 서재 창 밖 / 누가 옮김 / 입고 올라옴 / 다른 사람. 맨더슨의 발에 맞춘 구두를 맨더슨보다 발이 큰 사람이 신었다. 그 구두가 서재 창으로 들어왔고, 그 사람이 사냥 재킷을 입고 올라와 의자에 벗어 두고, 틀니를 그릇에 넣어 침대 옆으로 옮겼다. 그날 밤 이 방에 든 사람은 맨더슨이 아니다.',
  hints: [
    '에나멜 구두를 돋보기로 보고 구두골도 빼 보세요. 선반의 다른 구두, 세면대, 침대 옆 그릇, 의자 위 옷, 하녀의 말을 보고, 가방의 발자국 치수와 마틴의 증언을 다시 읽으세요.',
    '터진 가장자리가 신선하고 구두골은 다른 구두와 같습니다. 붉은 새 자갈은 이 집에서 서재 창 밖에만 있습니다. 그릇은 늘 세면대 위(물 자국), 사냥 재킷은 늘 서재 찬장 — 그리고 하녀는 둘 다 건드리지 않았습니다. 이 방의 구두는 모두 맨더슨의 발에 맞춘 것입니다.',
    '구두는 터진 가장자리와 구두골로 신은 사람의 발이 큰지 작은지 가리고, 밑창의 붉은 자갈이 이 집 어디에만 있는지 보세요. 틀니 그릇과 사냥 재킷은 늘 있던 자리와 비교해 누가 옮겼는지, 하녀가 건드렸는지를 따지세요. 이 방에 든 사람이 맨더슨 본인일 수 있는지로 마지막 칸을 정합니다.',
  ],
  fragment: {
    title: '너무 작은 구두',
    text: '나는 구두 두 짝을 의자에 올려놓고 30분 동안 마주 보았다. 맨더슨의 발에 맞춰 지은 열여덟 켤레 가운데, 이 한 켤레만 갑피가 터지고 땀이 당겨졌다. 가장자리가 아직 신선하다. <i>The shoes had been worn by someone for whom they were too small.</i><br><br>그 구두가 일요일 밤 서재 창 밖 붉은 자갈을 밟았다. 그 구두를 신은 사람이 서재 찬장의 사냥 재킷을 입고 이 방에 올라와 의자에 벗어 두었고, 틀니를 그릇에 넣어 세면대에서 침대 옆으로 옮겼다. 마틴이 본 등과 모자, 짧고 날카로운 목소리 — 11시에 돌아와 11시 반에 이 방에 든 사람은 맨더슨이 아니었다. 그렇다면 맨더슨은 그때 이미 어디에 있었나.',
  },
});
