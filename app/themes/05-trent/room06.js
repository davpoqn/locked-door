// 〈화이트 게이블스〉 방 6: 응접실 — 메이블의 escritoire 속 가계부와 지갑, 그녀의 말로 일요일 밤 맨더슨이 빌려 간 돈을 셈한다(숫자 4칸: 파운드·실링).
// 근거: design/puzzles/05-trent.md ‘방 6’, design/themes/05-trent.md ‘방 6’ 배치표, 원작 4·7·15장. 검사: tools/puzzles/05-trent/room06.py
G.registerRoom('05-trent', 6, {
  title: '응접실',
  intro: '화요일 정오, 응접실. 일요일 밤 드라이브 직전 맨더슨은 여기서 아내를 몇 분 만났다. 검은 상복의 부인이 창가에 서 있다.',
  cards: [
    { id: 'r6-hundred', title: '늘 100파운드', text: '남편은 늘 지갑에 100파운드쯤 지니는 사람이거든요.', item: 'mabel1' },
    { id: 'r6-borrow', title: '있는 대로 다', text: 'escritoire를 열고 지폐와 금화는 있는 대로 다 드렸어요. 은화는 두었고요. 거의 30파운드였을 거예요.', item: 'mabel1' },
    { id: 'r6-purse', title: '토요일 저녁 지갑', text: '6월 12일 토 저녁 — 지갑: 5파운드권 다섯 장, 소버린 금화 넷, 반소버린 하나, 은화 8실링.', at: 'esc', if: 'esc.open' },
    { id: 'r6-coins', title: '남은 은화', text: '동전 지갑에는 지금 은화 6실링뿐이다.', at: 'esc', if: 'esc.open' },
    { id: 'r6-rate', title: '돈의 값', text: '1파운드 = 20실링. 소버린 = 1파운드, 반소버린 = 10실링.', at: 'esc', if: 'esc.open' },
    { id: 'r6-shadow', title: '비단에 비친 그림자', text: '밤이면 책상 앞에 선 사람의 그림자가 이 비단에 비쳐 바깥 잔디에서 보일 것이다.', at: 'curtain' },
  ],
  place: '응접실',
  stand: [4, 2], face: 'w',   // 동쪽 트인 바닥에서 부인과 escritoire가 있는 서쪽을 본다
  size: [6.0, 5.0], height: 3.2, cut: 's',
  floor: '#7a5a36', floorTile: 0.5, floorStyle: 'boards', wall: '#e8dcc0', skirting: 0xcfc8b6,
  mood: 'day',
  ambience: ['clock', 'sea'],
  lights: [{ at: [0.6, 1.8, 2.6], color: '#fff3dc', power: 1.0, range: 5 }],
  start: [1.4, 3.9],
  startItems: ['notebook', 'martin', 'orchard', 'desknote', 'exchange', 'print', 'stock', 'wrists', 'powder', 'camera', 'cupples'],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 3</b> 총은 먼 곳에서. 시신은 흰 문 → 진달래 뒤 길 → 헛간 뒤.
<b>방 4</b> 그날 밤 서재의 "맨더슨"은 평소와 달랐다. 마틴은 등과 모자만 보았다. 11시 19분 사우샘프턴 통화.
<b>방 5</b> 11시 반에 올라간 사람은 계단도 1층 문도 쓰지 않았다 → 2층 창으로 나갔다.
<b>맞지 않는 조각</b>: 책상 속 1000파운드와 다이아몬드. 과수원 길의 "not a word to a soul".</div>`,
    },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '10시 "마로가 달빛 드라이브를 졸랐다", 11시 15분 벨·통화·"마로는 사우샘프턴에", 11시 반 위층. 주인은 올해 응접실에 들어간 적이 없다. 늘 왼쪽 엉덩이 주머니의 지갑에 100파운드쯤.' },
    orchard: { name: '과수원 길의 말(마틴)', model: 'diary-leaves', look: '"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul." 마로: "옷을 갈아입고 바로 준비하겠습니다."' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 섀미가죽 주머니 둘의 다이아몬드.' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 12분 신청, 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓.' },
    print: { name: '창 밖 발자국 치수', model: 'diary-leaves', look: '서재 창 밖 새 자갈: 길이 10⅝인치, 맨더슨의 에나멜 구두 한 짝과 꼭 맞는다.' },
    plate_dec: { name: '건판: 디캔터의 지문', model: 'glass-negative', look: '서재 디캔터 어깨의 큰 손가락 자국을 찍은 건판. 아직 현상하지 않았다.' },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '틀니 없음(침실 그릇), 왼쪽 눈 총상, 양 손목 긁힘과 멍, 사망 발견 6~8시간 전(경직).' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓.' },
    camera: { name: '접이식 건판 카메라', model: 'folding-plate-camera', look: '쿼터 플레이트 건판 카메라와 건판 한 상자.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    mabel1: {
      name: '메이블의 말(응접실)', model: 'diary-leaves',
      look: `<div class="paper"><b>메이블 맨더슨</b>, 26세.
· "일요일 밤 10시 조금 전, 남편이 이 방에 왔어요. 올해 들어 처음이었지요. <b>내일까지 빌려 줄 지폐나 금화가 있느냐</b>고 물었어요."
· "이상했어요. 남편은 늘 지갑에 100파운드쯤 지니는 사람이거든요."
· "escritoire를 열고 <b>지폐와 금화는 있는 대로 다</b> 드렸어요. 은화는 두었고요. 거의 30파운드였을 거예요."
· "남편은 마로 씨가 달빛 드라이브를 가자고 조른다고 하고 나갔어요."</div>`,
    },
    loan: {
      name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves',
      look: `<div class="paper"><b>맞지 않는 조각</b> — 일요일 밤 10시, 맨더슨이 아내의 escritoire에서 빌려 간 돈: <b>29파운드 10실링</b>(5파운드권 다섯 장, 소버린 넷, 반소버린 하나).
늘 100파운드를 지니는 사람이 왜 돈을 빌렸나? 그 돈은 어디로 갔나?</div>`,
    },
  },
  props: [
    { id: 'mabel', model: 'common:person', at: [1.2, 2.3], rot: 120, opts: { top: 'coat', topColor: '#141416', bottom: 'skirt', bottomColor: '#141416', hair: 'long', hairColor: '#141210', skin: '#e8cdb0', height: 1.68 }, name: '맨더슨 부인',
      look: '검은 상복, 거의 맞닿은 검은 눈썹. 오늘 새벽, 호텔 아래 절벽의 풀밭 턱에서 바다를 향해 두 팔을 벌리던 여인이 바로 이 사람이다.',
      looks: [{ if: 'got_mabel1', text: '"사건이 다 갖춰지면, 발표하기 전에 당신과 의논하겠습니다." 그녀는 고개만 끄덕였다.' }],
      actions: [{ label: '일요일 밤 이야기를 청한다', if: '!got_mabel1', give: 'mabel1', say: '맨더슨 부인이 그 밤 남편이 왔던 몇 분을 이야기했다.' }] },
    { id: 'esc', model: 'escritoire', at: [0.24, 1.0], rot: 90, state: { open: 'esc.open' }, name: '메이블의 escritoire',
      look: '마호가니 사무용 책상. 경사판에 작은 자물쇠.',
      looks: [{ if: 'esc.open', text: `경사판 안에 동전 지갑과 가죽 가계부. 동전 지갑에는 지금 <b>은화 6실링</b>뿐이다.<div class="paper"><b>가계부</b>(메이블의 글씨)
6월 12일 토 저녁 — 지갑: 5파운드권 다섯 장, 소버린 금화 넷, 반소버린 하나, 은화 8실링.
6월 13일 일 — 교회 헌금 2실링(은화).
<small>1파운드 = 20실링. 소버린 = 1파운드, 반소버린 = 10실링.</small></div>` }],
      actions: [{ label: '부인의 허락을 받아 경사판을 연다', if: '!esc.open', set: 'esc.open', say: '맨더슨 부인이 작은 열쇠를 건넸다.' }] },
    { id: 'curtain', model: 'silk-curtain-window', at: [0, 2.6], rot: 90, name: '열린 창과 얇은 비단 커튼',
      look: '앞 잔디밭 쪽 창. 일요일 밤에도 열려 있었다. 얇은 비단 커튼. 스탠드 등이 escritoire 뒤에 서 있으니, 밤이면 책상 앞에 선 사람의 그림자가 이 비단에 비쳐 바깥 잔디에서 보일 것이다.' },
    { id: 'lamp', model: 'standard-lamp', at: [2.0, 0.5], rot: 0, name: '스탠드 등', look: 'escritoire 뒤쪽의 전기 스탠드.' },
    { model: 'drawing-room-settee', at: [3.4, 4.5], rot: 180, deco: true },
    { model: 'flat-fireplace', at: [6.0, 2.5], rot: -90, opts: { lit: false }, deco: true },
    { model: 'bedroom-door', at: [1.6, 5.0], rot: 180, deco: true },
    {
      id: 'tally', model: 'diary-leaves', at: [3.2, 2.6], y: 0.02, rot: -10, name: '수첩의 셈',
      look: '러그 위에 수첩을 펴고 셈을 한다. 계산기는 없다.',
      lock: {
        id: 'loan', log: '메이블의 가계부와 지갑, 그녀의 말로 일요일 밤 맨더슨이 빌려 간 돈을 셈했다. 5파운드권 다섯 장과 소버린 넷, 반소버린 하나로 29파운드 10실링이며, 거의 30파운드라던 말과 맞는다.', type: 'digits', labels: ['파운드', '파운드', '실링', '실링'], answer: '2910', maxTries: 3, button: '수첩에 셈한다',
        cards: ['r6-borrow', 'r6-purse', 'r6-coins', 'r6-rate'],
        aha: '지폐와 금화는 다 주고 은화만 남겼다. 25파운드에 소버린 넷, 반소버린 하나 — 29파운드 10실링.',
        prompt: '일요일 밤 10시 조금 전, 맨더슨이 아내의 escritoire에서 가져간 돈은 <b>몇 파운드 몇 실링</b>인가. (예: 12파운드 5실링 → 1205)',
        then: { give: 'loan', set: 'loan.done', say: '29파운드 10실링. "거의 30파운드"와 맞는다.' },
      } },
    { id: 'leave', model: 'bedroom-door', at: [4.4, 0], rot: 0, name: '2층으로 가는 문',
      look: '계단을 올라가면 침실 층이다. 셈을 끝내고 맨더슨의 방으로 가자.',
      looks: [{ if: 'loan.done', text: '29파운드 10실링. 늘 100파운드를 지니는 사람이 드라이브 직전에 아내에게 돈을 빌렸다. 맞지 않는 조각이다.' }],
      actions: [{ label: '위층 맨더슨의 방으로 간다', if: 'loan.done', solve: true, say: '수첩을 덮고 계단으로 갔다.' }] },
  ],
  solution: '2910. 5파운드권 다섯 장 25파운드 + 소버린 넷 4파운드 + 반소버린 하나 10실링 = 29파운드 10실링. 은화는 두었다.',
  hints: [
    '맨더슨 부인에게 일요일 밤 이야기를 청하고, 그녀의 escritoire 경사판을 열어 가계부와 동전 지갑을 보세요.',
    '토요일 저녁 지갑에 있던 것(지폐·금화·은화)에서 부인이 "있는 대로 다" 준 것과 두고 간 것을 가르세요. 지금 동전 지갑의 은화가 그 셈을 확인해 줍니다.',
    '준 것은 지폐와 금화이고 두고 간 것은 은화입니다. 지폐의 장수와 금액, 소버린과 반소버린의 값(반소버린은 10실링)을 합산해 파운드와 실링으로 환산하세요. 그 값을 파운드 두 자리, 실링 두 자리로 칸에 맞추면 됩니다.',
  ],
  fragment: {
    title: '검은 옷의 여인',
    text: '오늘 새벽 바위 웅덩이에서 헤엄치고 올라오다가, 무너진 절벽면 아래 큰 방만 한 풀밭 턱에 앉은 여인을 보았다. 무릎을 끌어안고 먼 정기선의 연기를 보던 그녀가 고양이처럼 몸을 펴더니, 고개를 들고 손가락을 둥글게 편 채 바다를 향해 두 팔을 벌렸다. 자유의 몸짓이었다. 남편이 죽은 다음 날 아침에.<br><br>그 여인이 지금 내 앞에서 낮고 고른 목소리로 29파운드 10실링 이야기를 한다. 늘 100파운드를 지니던 남편이 드라이브 직전에 아내의 지폐와 금화를 털어 갔다. 마로가 달빛 드라이브를 조른다면서. 나는 그 몸짓을 수첩에 적지 않았다. 적지 않아도 잊히지 않을 것이다.',
  },
});
