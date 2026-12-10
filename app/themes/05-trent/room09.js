// 〈화이트 게이블스〉 방 9: 비서 마로의 방 — "J. M." 리볼버, 구두 줄, 벽난로 선반의 사진들을 읽고, 위장자에게 꼭 필요했던 재주를 옥스퍼드에 묻는 전보를 친다(글자 6칸).
// 근거: design/puzzles/05-trent.md ‘방 9’, design/themes/05-trent.md ‘방 9’ 배치표, 원작 5·6·9·11장. 검사: tools/puzzles/05-trent/room09.py
G.registerRoom('05-trent', 9, {
  title: '비서의 방',
  intro: '화요일 오후 3시, 맨더슨 방 맞은편의 비서 마로의 방. 물건이 어지럽게 널려 있다.',
  cards: [
    { id: 'r9-size', title: '한 치수 큰 발, 같은 키', text: '맨더슨 것보다 길이도 폭도 대략 구두 한 치수(⅓인치) 크다. 옷장의 외투를 대 보니 마로와 맨더슨은 키(약 5피트 11인치)와 어깨 폭이 같다.', item: 'boots' },
    { id: 'r9-voice', title: '아무 목소리나', text: '잭은 아무 목소리나 다 내요. 나도 한 번 속았죠.', at: 'bunner' },
    { id: 'r9-stage', title: '옥스퍼드의 무대', text: '대지 아래에 인쇄된 글씨 "The Merry Wives" — 폴스타프를 따라다니는 부하들이다. 대지 귀퉁이에 사진관 각인 OXFORD. 연극 무대다.', at: 'photo' },
    { id: 'r9-gun', title: '"J. M." 리볼버', text: '개머리 은판에 "J. M." 각인. 최근에 아주 공들여 닦았다 — 총열 안까지 반짝인다.', at: 'case' },
    { id: 'r9-twin', title: '똑같은 리볼버 둘', text: '그러나 맨더슨의 책상 서랍에도 똑같은 리볼버가 있었다(머치의 외투 주머니).', item: 'bullet' },
    { id: 'r9-range', title: '흔적 없는 거리', text: '한 자 반(45 cm) 안이면 살갗이 그을리고, 두 자(60 cm) 남짓까지도 화약 알갱이가 살갗에 박히오. 1야드를 넘어야 아무 흔적도 남지 않지.', item: 'bullet' },
  ],
  place: '마로의 방',
  stand: [3.2, 0.8], face: 'w',   // 북동쪽 구석에서 벽난로 선반과 화장대가 있는 서쪽을 본다
  size: [4.0, 3.4], height: 2.9, cut: 's',
  floor: '#6e5434', floorTile: 0.6, floorStyle: 'boards', wall: '#c8b48a', skirting: 0x4e3a24,
  mood: 'day',
  ambience: ['sea', 'clock'],
  lights: [{ at: [3.6, 1.6, 1.7], color: '#fff0d0', power: 0.9, range: 5 }],
  start: [1.8, 1.3],
  startItems: ['notebook', 'celestine', 'lettercase', 'bowl', 'print', 'martin', 'mabel1', 'loan', 'desknote', 'orchard', 'exchange', 'stock', 'wrists', 'powder', 'camera', 'cupples'],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 7</b> 그날 밤 맨더슨 방에 든 사람은 맨더슨이 아니다 — 맨더슨의 발에 맞춘 구두를 더 큰 발이 신었다.
<b>방 8</b> 그는 잠든 부인의 방을 지나 발코니로 나갔다. 창의 큰 지문은 남자 손. (왜 하필 그 방을?)
<b>위장자의 조건</b>: ① 맨더슨과 가까운 사람 ② 키 약 5피트 11인치, 넓은 어깨(마틴이 본 등) ③ 맨더슨보다 큰 발 ④ 이 집의 밤(마틴의 대기, 부인의 잠)을 아는 사람 ⑤ 마틴과 부인을 속인 목소리와 몸짓 ⑥ 자정 넘어 맨더슨이 살아 있어야 득을 보는 사람.</div>`,
    },
    celestine: { name: '셀레스틴의 말', model: 'diary-leaves', look: '아침 7시 연결문은 늘 열려 있고 문짝이 침대 쪽으로 젖혀져 옆방이 안 보인다. 부인은 그 밤 반쯤 깨어 몇 마디 나눴다 — 주인이 그렇게 말이 많은 건 처음.' },
    plate_window: { name: '건판: 프랑스식 창의 지문', model: 'glass-negative', look: '부인 침실 프랑스식 창 왼쪽 문짝의 큰 손가락 자국 다섯. 아직 현상하지 않았다.' },
    lettercase: { name: '부서진 서류 지갑', model: 'broken-letter-case', look: '맞지 않는 조각: 고정쇠가 뜯긴 빈 가죽 서류 지갑.' },
    bowl: { name: '의치 그릇(빌려 옴)', model: 'teeth-glass-bowl', look: '맨더슨 방의 유리 그릇. 큰 손가락 자국 셋. 밤 전에 돌려놓아야 한다.' },
    plate_chest: { name: '건판: 서랍 앞면의 지문', model: 'glass-negative', look: '맨더슨 방 서랍 앞면의 큰 손가락 자국 둘. 아직 현상하지 않았다.' },
    plate_dec: { name: '건판: 디캔터의 지문', model: 'glass-negative', look: '서재 디캔터 어깨의 큰 손가락 자국. 아직 현상하지 않았다.' },
    print: { name: '창 밖 발자국 치수', model: 'diary-leaves', look: '서재 창 밖 붉은 새 자갈: 길이 10⅝인치, 맨더슨의 에나멜 구두.' },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '11시 15분 서재: 등과 모자, 짧고 날카로운 목소리 — "마로는 내 일로 사우샘프턴에 갔다". 맨더슨의 목소리는 강하고 금속성이라 멀리까지 간다.' },
    mabel1: { name: '메이블의 말(응접실)', model: 'diary-leaves', look: '10시 직전 남편이 지폐와 금화를 빌려 갔다. "마로 씨가 달빛 드라이브를 가자고 조른다."' },
    loan: { name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves', look: '맞지 않는 조각: 맨더슨이 10시 직전 아내에게서 빌려 간 29파운드 10실링.' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 다이아몬드 두 주머니.' },
    orchard: { name: '과수원 길의 말(마틴)', model: 'diary-leaves', look: '"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul."' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓.' },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '왼쪽 눈 총상 — 얼굴은 거의 상하지 않았고 피도 적다. 양 손목 긁힘과 멍.' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓.' },
    camera: { name: '접이식 건판 카메라', model: 'folding-plate-camera', look: '쿼터 플레이트 건판 카메라와 건판 한 상자.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    samples: {
      name: '마로 방에서 빌린 것', model: 'ivory-paper-knife',
      look: '마로의 화장대에서 빌린 상아 종이칼, 치분 병, 호두나무 작은 케이스. 암실에서 지문을 견줄 비교 자료다. 밤 전에 제자리에 돌려놓아야 한다.',
    },
    boots: {
      name: '구두와 키 치수', model: 'diary-leaves',
      look: `<div class="paper">줄자로 잰 마로의 구두 네 켤레: 맨더슨 것보다 <b>길이도 폭도 대략 구두 한 치수</b>(⅓인치) 크다.
옷장의 외투를 대 보니 마로와 맨더슨은 키(약 5피트 11인치)와 어깨 폭이 같다.</div>`,
    },
    bullet: {
      name: '탄두와 두 자루의 리볼버', model: 'bullet-in-dish',
      look: `<div class="paper"><b>머치 경감</b>: 정오에 스톡 의사가 두개골 뒤쪽에서 꺼낸 작은 납탄.
· 강선 자국은 이 "J. M." 리볼버와 같은 제조사, 같은 구경.
· 그러나 맨더슨의 책상 서랍에도 똑같은 리볼버가 있었다(머치의 외투 주머니). 미국에서 흔한 모델이다.
· 머치: "이런 주머니 리볼버는 <b>한 자 반(45 cm) 안</b>이면 살갗이 그을리고, <b>두 자(60 cm)</b> 남짓까지도 화약 알갱이가 살갗에 박히오. <b>1야드</b>를 넘어야 아무 흔적도 남지 않지. 시신 얼굴엔 아무 흔적이 없었다지."</div>`,
    },
  },
  props: [
    { model: 'bedroom-door', at: [0, 0.9], rot: 90, deco: true },
    { id: 'mantel', model: 'marlowe-mantelpiece', at: [2.0, 0], rot: 0, name: '벽난로 선반',
      look: '마로와 맨더슨이 나란히 말을 탄 사진, 알프스 사진 두 장, 노부인의 초상, 누더기 군복 차림 청년 셋의 사진. 담배 상자 옆에 납작한 가죽 케이스.' },
    { id: 'case', model: 'revolver-case', at: [2.34, 0.15], y: 1.33, rot: 0, name: '납작한 가죽 리볼버 케이스',
      look: '작고 정교한 리볼버 한 자루와 탄약 스무 발 남짓. 개머리 은판에 <b>"J. M."</b> 각인. <b>최근에 아주 공들여 닦았다</b> — 총열 안까지 반짝인다.' },
    { id: 'photo', model: 'falstaff-photo', at: [1.6, 0.13], y: 1.35, rot: 0, name: '누더기 군복의 청년 셋',
      look: '누더기 군복을 걸친 청년 셋, 가운데가 마로다. 대지 아래에 인쇄된 글씨 <i>"The Merry Wives"</i> — 폴스타프를 따라다니는 부하들이다. 대지 귀퉁이에 사진관 각인 <b>OXFORD</b>. 연극 무대다.' },
    { model: 'etching-frame', at: [0.6, 0], rot: 0, deco: true },
    { model: 'etching-frame', at: [3.4, 0], rot: 0, opts: { v: 1 }, deco: true },
    { model: 'etching-frame', at: [0, 2.4], rot: 90, opts: { v: 2 }, deco: true },
    { id: 'corner', model: 'corner-sticks-books', at: [3.55, 0.3], rot: -135, name: '구석의 지팡이와 책 더미',
      look: '지팡이, 낚싯대, 칼리지 보트 클럽 이름이 새겨진 낡은 노. 책 더미 위에 체스 문제집.' },
    { model: 'mabel-sash-window', at: [4.0, 1.7], rot: -90, opts: { open: 0.3 }, deco: true },
    { id: 'boots', model: 'marlowe-boot-row', at: [3.82, 1.7], rot: -90, name: '창 아래 구두 줄',
      look: '마로의 구두와 부츠가 한 줄로 놓여 있다.',
      actions: [{ label: '몇 켤레를 줄자로 잰다', if: '!got_boots', give: 'boots', say: '줄자로 구두 길이와 폭을 재고, 옷장의 외투도 어깨에 대 보았다.' }] },
    { model: 'narrow-wooden-bed', at: [2.9, 2.42], rot: 180, opts: { tumbled: false }, deco: true },
    { id: 'table', model: 'marlowe-dressing-table', at: [1.0, 3.15], rot: 180, state: { borrowed: 'got_samples' }, name: '마로의 화장대',
      look: '어지러운 화장대. 상아 종이칼, 치분 병, 호두나무 작은 케이스, 빗, 연필.',
      looks: [{ if: 'got_samples', text: '종이칼·치분 병·호두 케이스 자리에 먼지 없는 자국만 남았다. 밤 전에 돌려놓아야 한다.' }],
      actions: [{ label: '날마다 손이 닿는 것 셋을 빌린다', if: '!got_samples', give: 'samples', say: '손수건으로 싸서 종이칼, 치분 병, 호두 케이스를 가방에 넣었다.' }] },
    { id: 'murch', model: 'common:person', at: [0.8, 1.9], rot: 70, opts: { top: 'coat', topColor: '#4a4238', bottomColor: '#3a342e', hairColor: '#8a8880', height: 1.92 }, name: '머치 경감',
      look: '머치가 손바닥 위에 콩팥 모양 접시를 들고 들어왔다. "정오에 의사가 꺼낸 거요."',
      actions: [{ label: '탄두를 리볼버와 견준다', if: '!got_bullet', give: 'bullet', say: '머치가 탄두를 보여 주고, 외투 주머니에서 맨더슨의 리볼버를 꺼냈다. 똑같은 총이다.' }] },
    { id: 'bunner', model: 'common:person', at: [0.55, 0.45], rot: 120, opts: { top: 'jacket', topColor: '#d8d2c0', bottomColor: '#c8c0ae', hair: 'short', hairColor: '#141210', height: 1.62 }, name: '칼빈 버너',
      look: '소리 없이 문간에 나타난 맨더슨의 미국인 비서. "그거요? Little Arthur죠. 올해 영국 오기 직전에 맨더슨 씨가 권해서 잭이 샀어요. 지난 한 달 내가 사격을 가르쳤는데, 이제 pretty good이에요. 들고 다니진 않아요." 버너가 웃었다. "잭은 아무 목소리나 다 내요. 나도 한 번 속았죠."' },
    {
      id: 'wire', model: 'oxford-telegram', at: [1.4, 3.0], y: 0.78, rot: 180, name: '회신료 선불 전보 용지',
      look: '옥스퍼드 칼리지의 펠로인 오랜 친구에게 회신료 선불로 치는 전보. 위장자에게 꼭 필요했던 재주를 이 방의 주인이 가졌는지 묻는다.',
      lock: {
        id: 'telegram', log: '리볼버와 구두 줄, 벽난로 선반의 사진을 읽고 옥스퍼드에 전보를 쳤다. 누더기 군복 사진은 옥스퍼드 연극 무대였고, 위장자에게 꼭 필요했던 재주는 ACTING이다.', type: 'text', labels: ['1', '2', '3', '4', '5', '6'], answer: 'ACTING', maxTries: 3, button: '전보를 친다',
        cards: ['r9-size', 'r9-voice', 'r9-stage'],
        aha: '발은 한 치수 크고 키와 어깨는 같다. 남은 조건은 목소리와 몸짓. 아무 목소리나 내는 그는 옥스퍼드 무대에 섰다.',
        prompt: '<i>"Please wire John Marlowe\'s record in connection with ______ at Oxford. Reply paid. Trent."</i><br>빈칸에 들어갈 영어 한 단어(6자). 위장자의 조건 가운데 아직 확인하지 못한 하나를, 이 방에서 본 옥스퍼드 시절의 흔적으로 묻는다.',
      } },
  ],
  solution: 'ACTING. 누더기 군복의 사진은 옥스퍼드 연극 무대(The Merry Wives, 사진관 각인 OXFORD)다. 위장자에게 꼭 필요했던 것은 맨더슨의 목소리와 몸짓을 흉내 내는 재주였다.',
  hints: [
    '수첩의 위장자 조건을 다시 읽고, 이 방에서 무엇이 확인되는지 보세요. 구두 줄을 재고, 벽난로 선반의 사진들과 구석의 물건을 살피세요. 버너의 말도 들어 보세요.',
    '친밀함(말 탄 사진), 키와 어깨, 큰 발(줄자), 이 집의 밤은 이미 맞습니다. 남은 것은 마틴과 부인을 속인 목소리와 몸짓입니다. 옥스퍼드 시절의 흔적(칼리지 보트 클럽의 노, 누더기 군복의 사진) 가운데 그 재주와 이어지는 것은 하나입니다.',
    '위장자의 조건 가운데 이 방과 이 집의 밤이 이미 채운 것을 지우고, 마틴과 부인을 속이려면 반드시 필요했던 재주가 무엇인지 남기세요. 벽난로 선반의 사진들 가운데 옥스퍼드 시절의 것, 그 재주와 이어지는 사진의 대지 글씨와 각인을 보면 됩니다. 답은 영어 한 단어로 칸에 적습니다.',
  ],
  fragment: {
    title: '누더기 군복의 청년',
    text: '"J. M."이 새겨진 작은 리볼버는 총열 안까지 공들여 닦여 있었다. 탄두의 강선은 이 총과 같은 제조사, 같은 구경. 그러나 맨더슨의 서랍에도 똑같은 총이 있었다. 총은 아무것도 증명하지 않는다.<br><br>마로의 구두는 맨더슨 것보다 한 치수 크고, 키와 어깨는 꼭 같다. 그는 4년 동안 그 사람 곁에서 말을 타고 체스를 두었고, 이 집의 밤을 누구보다 잘 안다. 그리고 벽난로 선반에서 폴스타프의 부하로 분장한 그가 비장한 얼굴로 나를 보고 있다. 비숍스브리지 우체국에서 회신료 선불 전보를 쳤다. 답은 내일 아침 오렌지색 봉투로 올 것이다.',
  },
});
