// 〈화이트 게이블스〉 방 10: 차고 — 도로 안내서와 운행 수첩, 사우샘프턴 도착 시각으로 차가 말스톤을 늦어도 언제 떠났어야 하는지 셈한다(숫자 4칸).
// 근거: design/puzzles/05-trent.md ‘방 10’, design/themes/05-trent.md ‘방 10’ 배치표, 원작 5·6·7·11장. 검사: tools/puzzles/05-trent/room10.py
G.registerRoom('05-trent', 10, {
  title: '차고',
  intro: '화요일 오후 4시, 집 뒤 차고. 마로의 알리바이는 월요일 아침 6시 반, 이 차로 사우샘프턴 베드퍼드 호텔에 닿았다는 것이다.',
  cards: [
    { id: 'r10-arrive', title: '6시 반 베드퍼드 호텔', text: '밤새 달려 월요일 아침 6시 반에 베드퍼드 호텔에 닿았습니다.', item: 'marlowe1' },
    { id: 'r10-route', title: '사우샘프턴까지 거리', text: '말스톤 → 비숍스브리지 5마일\n비숍스브리지 → 솔즈베리 99마일\n솔즈베리 → 사우샘프턴 22마일', at: 'book' },
    { id: 'r10-night', title: '밤길의 운행 기록', text: '6월 6일 밤 — 말스톤 → 엑서터 왕복 84마일, 달린 시간 4시간 12분. 램프 켜고.', item: 'carlog' },
    { id: 'r10-lamps', title: '그대로인 카바이드', text: '전조등의 카바이드 통을 열어 보니 거의 그대로다. 밤새 달렸다는 차인데.', at: 'car', if: 'car.lamps' },
    { id: 'r10-mirror', title: '방풍 유리의 후사경', text: '운전석 앞 방풍 유리 오른쪽에 작은 사각 후사경이 돌출해 있다.', at: 'car' },
    { id: 'r10-leaves', title: '마로가 쥔 종잇장', text: '암실에서 램프블랙을 뿌리면 그의 손가락이 나올 것이다.', item: 'leaves' },
  ],
  place: '차고',
  stand: [0.6, 0.65], face: 'e',   // 서쪽 구석에서 투어러 자동차와 궤짝이 놓인 동쪽을 본다 (QA 11/27: [2, 1.6]은 자동차 운전석 안이었다. 북쪽 통로 끝에서 차 옆면과 버너, 상자를 본다)
  size: [6.5, 4.2], height: 3.0, cut: 'w',
  floor: '#8a8478', floorTile: 1.0, floorStyle: 'tile', wall: '#d8d0bc', skirting: 0x8a8478,
  mood: 'day',
  ambience: ['wind'],
  lights: [{ at: [0.6, 1.8, 2.1], color: '#fff6e0', power: 1.2, range: 6 }],
  start: [0.8, 0.7],
  startItems: ['notebook', 'samples', 'boots', 'bullet', 'celestine', 'lettercase', 'bowl', 'print', 'martin', 'mabel1', 'loan', 'desknote', 'orchard', 'exchange', 'stock', 'wrists', 'powder', 'camera', 'cupples'],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 5</b> 11시 반에 올라간 사람은 계단으로 내려오지 않았다. 마틴은 <b>12시 반까지</b> 계단 발치를 지켰다.
<b>방 7·8</b> 그는 맨더슨이 아니었다. 잠든 부인의 방을 지나 발코니로 나갔다.
<b>방 9</b> 마로: 맨더슨과 가깝고, 키와 어깨가 같고, 발이 한 치수 크다. 옥스퍼드에 연극 경력을 묻는 전보를 쳤다. 리볼버는 아무것도 증명하지 않는다.
<b>맞지 않는 조각</b>: 부서진 서류 지갑, 1000파운드와 다이아몬드, 29파운드 10실링.</div>`,
    },
    samples: { name: '마로 방에서 빌린 것', model: 'ivory-paper-knife', look: '상아 종이칼, 치분 병, 호두나무 케이스. 암실의 비교 자료. 밤 전에 돌려놓아야 한다.' },
    boots: { name: '구두와 키 치수', model: 'diary-leaves', look: '마로의 구두는 맨더슨 것보다 길이도 폭도 대략 한 치수 크다. 키(약 5피트 11인치)와 어깨는 같다.' },
    bullet: { name: '탄두와 두 자루의 리볼버', model: 'bullet-in-dish', look: '강선은 "J. M." 리볼버와 같은 제조사·구경 — 맨더슨의 서랍 총도 똑같다. 머치: 45 cm 안이면 그을음, 60 cm 남짓까지 화약 알갱이, 1야드를 넘어야 흔적 없음. 시신 얼굴엔 흔적이 없었다.' },
    celestine: { name: '셀레스틴의 말', model: 'diary-leaves', look: '아침 7시 연결문은 늘 열려 있고 문짝이 침대 쪽으로 젖혀져 옆방이 안 보인다. 부인은 그 밤 반쯤 깨어 몇 마디 나눴다.' },
    plate_window: { name: '건판: 프랑스식 창의 지문', model: 'glass-negative', look: '부인 침실 프랑스식 창 왼쪽 문짝의 큰 손가락 자국 다섯. 아직 현상하지 않았다.' },
    lettercase: { name: '부서진 서류 지갑', model: 'broken-letter-case', look: '맞지 않는 조각: 고정쇠가 뜯긴 빈 가죽 서류 지갑.' },
    bowl: { name: '의치 그릇(빌려 옴)', model: 'teeth-glass-bowl', look: '맨더슨 방의 유리 그릇. 큰 손가락 자국 셋. 밤 전에 돌려놓아야 한다.' },
    plate_chest: { name: '건판: 서랍 앞면의 지문', model: 'glass-negative', look: '맨더슨 방 서랍 앞면의 큰 손가락 자국 둘. 아직 현상하지 않았다.' },
    plate_dec: { name: '건판: 디캔터의 지문', model: 'glass-negative', look: '서재 디캔터 어깨의 큰 손가락 자국. 아직 현상하지 않았다.' },
    print: { name: '창 밖 발자국 치수', model: 'diary-leaves', look: '서재 창 밖 붉은 새 자갈: 길이 10⅝인치, 맨더슨의 에나멜 구두.' },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '10시쯤 차가 비숍스브리지 쪽으로 떠났다. 11시 15분 서재 "마로는 사우샘프턴에", 11시 반 위층. 12시 반까지 식료품실에서 깨어 있었다.' },
    mabel1: { name: '메이블의 말(응접실)', model: 'diary-leaves', look: '10시 직전 남편이 지폐와 금화를 빌려 갔다. "마로 씨가 달빛 드라이브를 가자고 조른다."' },
    loan: { name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves', look: '맞지 않는 조각: 맨더슨이 10시 직전 아내에게서 빌려 간 29파운드 10실링.' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 다이아몬드 두 주머니.' },
    orchard: { name: '과수원 길의 말(마틴)', model: 'diary-leaves', look: '"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul."' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓.' },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '왼쪽 눈 총상 — 얼굴은 거의 상하지 않았다. 양 손목 긁힘과 멍. 사망 발견 6~8시간 전(경직).' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓.' },
    camera: { name: '접이식 건판 카메라', model: 'folding-plate-camera', look: '쿼터 플레이트 건판 카메라와 건판 한 상자.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    bunner: {
      name: '버너의 말(차고)', model: 'diary-leaves',
      look: `<div class="paper"><b>칼빈 C. 버너</b>, 코네티컷 출신 사업 비서.
· "몇 달 전부터 영감님이 침울했어요. 나랑 단둘일 때만 '그놈을 여기 데려오면…' 하고 날뛰고, 부인 앞에선 싸늘했죠."
· "죽기 전 일주일은 처음으로 일을 놓았어요."
· "내 생각? 펜실베이니아 탄광 사람들 같은 복수자들이에요."
· "남이 몸에 손대는 걸 질색했어요. 평생 이발사한테 면도를 맡긴 적이 없죠. 의심 많은 집안 내력이에요."
· "잭 말로는, 부부 사이에 아쉬운 건 오히려 부인 쪽이라나."</div>`,
    },
    marlowe1: {
      name: '마로의 말(차고)', model: 'diary-leaves',
      look: `<div class="paper"><b>존 마로</b>
· "해리스가 누군지는 저도 모릅니다. 맨더슨 씨 부탁으로 월요일 정오 사우샘프턴발 아브르행 배에 <b>조지 해리스</b> 이름으로 갑판 선실을 잡았습니다."
· "일요일 밤 맨더슨 씨가, 비밀이라 전보로는 안 되고 맞는 기차도 없으니 차로 가서 해리스에게 편지나 전언을 받아 오라고 했습니다. 그가 안 올 수도 있다고요."
· "밤새 달려 <b>월요일 아침 6시 반</b>에 베드퍼드 호텔에 닿았습니다. 해리스는 배에 타지 않았어요." (버너: "경찰도 확인했대요.")
· "달빛 드라이브요? 맨더슨 씨가 사람들 눈을 돌리려는 거였죠."</div>`,
    },
    leaves: {
      name: '일기장 종잇장 두 장', model: 'diary-leaves',
      look: '내 일기장에서 오린 깨끗한 새 종이 두 장. 마로가 한 손에 한 장씩 쥐고 뒤집어 보다 돌려주었다. 핀셋으로만 다룬다. 암실에서 램프블랙을 뿌리면 그의 손가락이 나올 것이다.',
    },
    carlog: {
      name: '차의 운행 수첩', model: 'diary-leaves',
      look: `<div class="paper">문 주머니의 운행 수첩(마로의 글씨)
· 5월 30일 <b>낮</b> — 런던 → 말스톤 172마일, 달린 시간 7시간 10분.
· 6월 6일 <b>밤</b> — 말스톤 → 엑서터 왕복 84마일, 달린 시간 4시간 12분. 램프 켜고.
· 6월 9일 낮 — 비숍스브리지 왕복 10마일.</div>`,
    },
  },
  props: [
    { id: 'car', model: 'northumberland-car', at: [3.0, 2.1], rot: -90, opts: { rug: true }, name: '노섬벌랜드 투어러',
      look: '15마력 4기통 노섬벌랜드, 아세틸렌 전조등. 운전석 앞 방풍 유리 오른쪽에 작은 사각 후사경이 돌출해 있다. 뒷좌석 바닥에 개어 둔 무릎 깔개. 문 주머니에 운행 수첩.',
      looks: [{ if: 'car.lamps', text: '전조등의 카바이드 통을 열어 보니 거의 그대로다. 밤새 달렸다는 차인데. 버너: "잭이 램프도 안 켜고 달렸다는 거요?"' }],
      actions: [
        { label: '운행 수첩을 꺼낸다', if: '!got_carlog', give: 'carlog', say: '문 주머니에서 얇은 운행 수첩을 꺼냈다.' },
        { label: '전조등의 카바이드 통을 연다', if: '!car.lamps', set: 'car.lamps', say: '전조등 아래 카바이드 통의 뚜껑을 돌려 열었다.' },
      ],
      lock: {
        id: 'depart', log: '도로 안내서와 운행 수첩으로 셈했다. 126마일을 시속 20마일로 가면 6시간 18분이라, 사우샘프턴에 6시 30분에 닿으려면 차는 말스톤을 늦어도 0시 12분에는 떠나야 했다.', type: 'digits', labels: ['시', '시', '분', '분'], answer: '0012', maxTries: 3, button: '수첩에 셈한다',
        cards: ['r10-arrive', 'r10-route', 'r10-night'],
        aha: '세 구간을 더하면 126마일, 밤길은 시속 20마일이라 6시간 18분. 6시 반에 닿으려면 늦어도 0시 12분에 떠났다.',
        prompt: '월요일 아침 <b>6시 30분</b> 사우샘프턴 베드퍼드 호텔 도착이 참이려면, 이 차는 말스톤을 <b>늦어도 몇 시 몇 분</b>에 떠났어야 하나. 밤길이다. (24시간제, 네 자리. 예: 밤 11시 5분 → 2305)',
      } },
    { id: 'book', model: 'will-copy', at: [6.1, 2.0], y: 0.9, rot: -90, name: '도로 안내서',
      look: `도로 안내서. 사우샘프턴 쪽 장에 연필 표시.<div class="paper"><b>말스톤 → 사우샘프턴</b>
말스톤 → 비숍스브리지 5마일
비숍스브리지 → 솔즈베리 99마일
솔즈베리 → 사우샘프턴 22마일</div>` },
    { model: 'garage-workbench', at: [6.16, 2.4], rot: -90, deco: true },
    { id: 'crate', model: 'packing-crate', at: [5.9, 0.6], rot: 0, name: '나무 상자',
      look: '버너가 권한 나무 상자. 시가 한 대를 받았다.' },
    { id: 'bunner', model: 'common:person', at: [3.0, 0.75], rot: 0, opts: { top: 'jacket', topColor: '#d8d2c0', bottomColor: '#c8c0ae', hairColor: '#141210', height: 1.62 }, name: '칼빈 버너',
      look: '차 발판에 걸터앉은 버너. "Say, 트렌트 씨, 시가 한 대 하쇼."',
      actions: [{ label: '맨더슨의 마지막 몇 달을 묻는다', if: '!got_bunner', give: 'bunner', say: '버너가 영감님의 마지막 몇 달을 이야기했다.' }] },
    { id: 'marlowe', model: 'common:person', at: [1.6, 3.7], rot: 90, opts: { top: 'jacket', topColor: '#5a5048', bottomColor: '#4a443c', hairColor: '#d8b868', height: 1.8 }, name: '존 마로',
      look: '차를 손보러 들른 마로. 창백하지만 침착하다.',
      looks: [{ if: 'got_leaves', text: '마로는 종잇장을 돌려주며 고개를 저었다. "그런 일기장을 쓰는 사람은 모르겠습니다."' }],
      actions: [
        { label: '해리스와 그 밤의 일을 묻는다', if: '!got_marlowe1', give: 'marlowe1', say: '마로가 해리스 선실과 사우샘프턴까지의 밤을 이야기했다.' },
        { label: '일기장 종잇장 두 장을 쥐여 보인다', if: '!got_leaves', give: 'leaves', say: '새 종이 두 장을 한 손에 한 장씩 쥐여 주었다. "이런 일기장을 쓰는 사람이 집에 있소?" 그가 뒤집어 보고 돌려주었다. 핀셋으로 받아 넣었다.' },
      ] },
  ],
  solution: '0012. 거리 5 + 99 + 22 = 126마일, 밤 평균 84마일 ÷ 4시간 12분 = 시속 20마일, 126 ÷ 20 = 6.3시간 = 6시간 18분. 6시 30분 − 6시간 18분 = 0시 12분. 마틴은 12시 반까지 계단을 지켰다.',
  hints: [
    '마로에게 그 밤의 일을 묻고, 차 문 주머니의 운행 수첩과 작업대의 도로 안내서를 보세요.',
    '도로 안내서의 세 구간은 합쳐서 총거리가 됩니다. 운행 수첩에는 낮과 밤의 평균 속도 기록이 따로 있으니 그 밤에 맞는 쪽을 쓰세요.',
    '총거리를 밤 평균 속도로 나누면 걸린 시간이 나옵니다. 그 시간을 6시 30분에서 거꾸로 빼면 출발 시각이 됩니다. 시·분을 네 칸에 24시간제로 맞추세요.',
  ],
  fragment: {
    title: '0시 12분',
    text: '밤길 126마일, 시속 20마일. 6시 30분에 베드퍼드 호텔에 닿으려면 이 차는 늦어도 0시 12분에 말스톤을 떠났어야 한다. 마틴이 계단 발치를 지킨 12시 반보다 18분 이르다. 그래서 계단이 아니라 발코니였다. 그래서 굳이 잠든 부인의 방을 지나야 했다.<br><br>마로는 내가 쥐여 준 종잇장 두 장을 이리저리 뒤집어 보고 돌려주었다. 깨끗한 종이였다 — 그의 손이 닿기 전까지는. 버너는 복수자들의 이야기를 늘어놓았다. 나는 시가를 끄고, 이것이 계획된 범죄, 그것도 비상하게 교활한 범죄라는 것을 이미 확신한다고만 말했다.',
  },
});
