// 〈화이트 게이블스〉 방 11: 호텔의 방들(트렌트의 거실과 아래층 암실) — 건판을 현상하고 종잇장에 램프블랙을 뿌려 지문을 대조한 뒤, 1막의 해답을 원고 다섯 줄로 세운다(선택형 5칸, 1막 결).
// 검시 법정(설계서 (c) 16×8 m)은 공간으로 만들지 않고 검시 기록(문서)으로 대신한다. 암실은 거실 동쪽에 칸막이로 붙였다.
// 근거: design/puzzles/05-trent.md ‘방 11’, design/themes/05-trent.md ‘방 11’, 원작 7·8·9·10·11장. 검사: tools/puzzles/05-trent/room11.py
G.registerRoom('05-trent', 11, {
  title: '호텔의 방들',
  intro: '수요일 6월 16일 초저녁, 말스톤 호텔 내 거실. 검시는 오후 4시 "신원 미상의 인물(들)에 의한 살인"으로 끝났다.',
  cards: [
    { id: 'r11-ridge', title: '건판 셋은 같은 손', text: '같은 사람의 손이다. 검지는 단일 나선형 와상문, 삼각주가 대칭. 중지는 단순 제상문, staple core, 융선 수 15.', at: 'neg', if: 'dev' },
    { id: 'r11-black', title: '종잇장의 손가락', text: '일기장 종잇장 한쪽 면에 같은 두 손가락, 다른 쪽 면에 엄지가 검게 떠올랐다. 마로가 양손에 한 장씩 쥐고 이리저리 뒤집던 그 종이다.', at: 'board', if: 'leaves.dust' },
    { id: 'r11-match', title: '종잇장과 같은 자국', text: '서랍 앞면(오른손 둘) 같다\n창 왼쪽 문짝(왼 둘, 오른 셋) 같다\n디캔터 어깨(오른손 둘) 같다', at: 'neg', if: 'dev&leaves.dust' },
    { id: 'r11-oxford', title: '연극회 회장 마로', text: '마로는 O.U.D.S.(옥스퍼드 대학 연극회)에서 3년을 보냈고 회장까지 지냈으며 바돌프·클레온·머큐쇼를 맡았다고 한다.', item: 'oxford' },
  ],
  place: '호텔 방',
  view: 'top',   // 거실과 암실 쪽이 칸막이로 나뉘어 조감이 낫다
  size: [7.4, 4.2], height: 3.0, cut: 's',
  floor: '#7a3028', floorTile: 0.7, floorStyle: 'boards', wall: '#6a5034', walls: { e: '#1e1c1a' }, skirting: 0x3a2a1c,
  mood: 'dusk',
  ambience: ['sea', 'crowd'],
  lights: [
    { at: [0.5, 1.6, 2.1], color: '#ffc890', power: 1.0, range: 5 },
    { at: [6.6, 1.0, 0.6], color: '#ff3020', power: 1.3, range: 3.2 },
  ],
  start: [3.9, 1.2],
  startItems: ['notebook', 'inquest', 'bowl', 'samples', 'leaves', 'boots', 'bullet', 'martin', 'exchange', 'print', 'celestine', 'marlowe1', 'mabel1', 'cupples', 'stock', 'wrists', 'lettercase', 'loan', 'desknote', 'orchard', 'bunner', 'powder'],
  partitions: [{ from: [5.0, 0], to: [5.0, 4.2], gaps: [[3.0, 3.8]], h: 3.0 }],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 2~3</b> 서두름과 공들임이 한 몸에, 틀니만 침실에. 총은 먼 곳에서, 시신은 흰 문으로 들어와 헛간 뒤에.
<b>방 4</b> 11시 15분 서재의 "맨더슨": 창으로, 모자를 쓴 채, 외투를 던지고, 위스키 반병. 마틴은 등과 모자만 보았다. 11시 19분 사우샘프턴에 장거리 통화.
<b>방 5</b> 11시 반에 올라간 사람은 계단으로 내려오지 않았다.
<b>방 7</b> 그날 밤 맨더슨 방에 든 사람은 맨더슨이 아니다(더 큰 발, 재킷, 그릇).
<b>방 8</b> 그는 잠든 부인의 방을 지나 발코니로 나갔다. 창의 큰 지문은 남자 손.
<b>방 9</b> 마로: 가깝고, 키·어깨가 같고, 발이 한 치수 크다. 연극 경력을 묻는 전보를 쳤다.
<b>방 10</b> 6시 30분 사우샘프턴에 닿으려면 늦어도 0시 12분에 떠나야 했다.</div>`,
    },
    inquest: {
      name: '검시 기록', model: 'will-copy',
      look: `<div class="paper"><b>검시</b> — 6월 16일 수요일, 호텔에 덧지은 무도회장
<b>메이블 맨더슨</b>: "연결문은 밤에 열어 둡니다. 남편 방 불이 켜질 때 늘 그렇듯 반쯤 깼어요. 남편은 11시 반이다, 드라이브는 마음을 바꿨다고 했어요. 평소엔 사업 이야기를 안 하는데, 그날은 마로 씨를 사우샘프턴에 보내 다음 날 배로 파리에 가는 사람에게서 정보를 받아 오게 했다고, 차로 나섰다가 1마일쯤 걸어 돌아왔다고 설명했어요. 밤새 아무 소리도 못 들었습니다." 남편이 변한 까닭은 모른다고 했다.
<b>스톡 의사</b>: 발견 6~8시간 전 사망. 총알은 왼쪽 눈으로 들어갔다. <b>총구를 대거나 가까이 댄 흔적은 없다.</b> 손목과 팔 아래쪽의 긁힘과 멍은 아주 최근의 것으로 폭력의 흔적.
<b>평결</b>: 신원 미상의 인물(들)에 의한 살인. 그날의 화제는 버너 씨의 "복수자" 이야기였다.</div>`,
    },
    plate_dec: { name: '건판: 디캔터의 지문', model: 'glass-negative', look: '서재 디캔터 어깨의 큰 손가락 자국. 암실에서 현상해야 한다.' },
    plate_chest: { name: '건판: 서랍 앞면의 지문', model: 'glass-negative', look: '맨더슨 방 서랍장 오른쪽 맨 윗서랍 앞면의 큰 손가락 자국 둘. 암실에서 현상해야 한다.' },
    plate_window: { name: '건판: 프랑스식 창의 지문', model: 'glass-negative', look: '부인 침실 프랑스식 창 왼쪽 문짝의 큰 손가락 자국 다섯. 암실에서 현상해야 한다.' },
    bowl: { name: '의치 그릇(빌려 옴)', model: 'teeth-glass-bowl', look: '맨더슨 방의 유리 그릇. 회색 가루로 떠오른 큰 손가락 자국 셋(한쪽 둘, 반대쪽 엄지). 밤 전에 돌려놓아야 한다.' },
    samples: { name: '마로 방에서 빌린 것', model: 'ivory-paper-knife', look: '상아 종이칼, 치분 병, 호두나무 케이스. 밤 전에 돌려놓아야 한다.' },
    leaves: { name: '일기장 종잇장 두 장', model: 'diary-leaves', look: '마로가 한 손에 한 장씩 쥐었던 깨끗한 새 종이 두 장. 핀셋으로만 다룬다. 흰 종이에는 회색 가루가 아니라 램프블랙을 쓴다.' },
    boots: { name: '구두와 키 치수', model: 'diary-leaves', look: '마로의 구두는 맨더슨 것보다 한 치수 크다. 키(약 5피트 11인치)와 어깨는 같다.' },
    bullet: {
      name: '탄두와 두 자루의 리볼버', model: 'bullet-in-dish',
      look: `<div class="paper">· 탄두: 작은 납탄. 강선은 "J. M." 리볼버와 같은 제조사·구경.
· 맨더슨의 리볼버(책상 서랍): 월요일 머치가 꺼낼 때 기름때와 먼지를 쓴 채, <b>여섯 발이 다 들어 있었다</b>.
· "J. M." 리볼버(마로 방 케이스): <b>빈 채로, 총열 안까지 공들여 닦였다</b>.
· 버너는 늘 더 무겁고 큰 구경의 권총을 재킷 뒷자락 아래 찬다 — 탄두와 구경이 다르다.
· 머치: 45 cm 안이면 그을음, 60 cm 남짓까지 화약 알갱이, 1야드를 넘어야 흔적 없음.</div>`,
    },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '10시쯤 <b>맨더슨과 마로가 함께</b> 차로 비숍스브리지 쪽으로 떠났다. 11시 15분 서재의 등과 모자, "마로는 내 일로 사우샘프턴에 갔다". 11시 반 위층. 12시 반까지 계단 발치를 지켰다.' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 12분 신청, 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓. "You\'re sure he isn\'t in the hotel?"(마틴이 들음)' },
    print: { name: '창 밖 발자국 치수', model: 'diary-leaves', look: '서재 창 밖 붉은 새 자갈: 맨더슨의 에나멜 구두. 그 구두를 더 큰 발이 신었다.' },
    celestine: { name: '셀레스틴의 말', model: 'diary-leaves', look: '아침 7시 연결문은 늘 열려 있고 문짝이 침대 쪽으로 젖혀져 옆방이 안 보인다.' },
    marlowe1: { name: '마로의 말(차고)', model: 'diary-leaves', look: '조지 해리스 명의 갑판 선실. 밤새 달려 월요일 아침 6시 30분 베드퍼드 호텔. 해리스는 오지 않았다.' },
    mabel1: { name: '메이블의 말(응접실)', model: 'diary-leaves', look: '10시 직전 남편이 지폐와 금화를 빌려 갔다. "마로 씨가 달빛 드라이브를 가자고 조른다."' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '틀니 없음(침실 그릇), 왼쪽 눈 총상 — 얼굴은 거의 상하지 않았다. 양 손목 긁힘과 멍. 사망 시각(경직)은 믿지 않는다.' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    lettercase: { name: '부서진 서류 지갑', model: 'broken-letter-case', look: '맞지 않는 조각: 고정쇠가 뜯긴 빈 가죽 서류 지갑.' },
    loan: { name: '빌려 간 돈(29파운드 10실링)', model: 'diary-leaves', look: '맞지 않는 조각: 맨더슨이 10시 직전 아내에게서 빌려 간 29파운드 10실링.' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 다이아몬드 두 주머니 — 책상 안에 그대로 있었다.' },
    orchard: { name: '과수원 길의 말(마틴)', model: 'diary-leaves', look: '"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul."' },
    bunner: { name: '버너의 말(차고)', model: 'diary-leaves', look: '몇 달 전부터 침울, 단둘일 때만 분노, 죽기 전 일주일 일을 놓음. 복수자설. 시중과 남의 손을 싫어하는 의심 많은 기벽.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓.' },
    oxford: {
      name: '옥스퍼드 회신 전보', model: 'oxford-telegram',
      look: '옥스퍼드 회신. 마로는 O.U.D.S.(옥스퍼드 대학 연극회)에서 3년을 보냈고 회장까지 지냈으며 바돌프·클레온·머큐쇼를 맡았다고 한다. <i>"…excelled in character acting and imitations…"</i> 흡연회에서 흉내로 인기가 높았다고.',
    },
    manuscript: {
      name: '트렌트의 원고', model: 'trent-manuscript',
      look: '몰로이 경에게 보내는 ‘Marlstone, June 16th’ 날짜의 마지막 특전과 확대 인화 열두 장. 빗속에서 맨더슨 부인의 거실 탁자 한가운데에 두고 나왔다 — 그녀가 읽고, 원하면 없애라고.',
    },
  },
  props: [
    // ── 거실 ──
    { id: 'win', model: 'mabel-sash-window', at: [0, 2.1], rot: 90, opts: { open: 0.2 }, name: '서쪽 창',
      look: '지는 해. 이 빛에 음화를 비춰 보면 손가락 자국의 융선이 또렷하다.' },
    { id: 'neg', model: 'glass-negative', at: [0.15, 2.1], y: 0.85, rot: 90, name: '창턱의 음화',
      look: '현상한 건판을 놓아둘 자리.',
      looks: [
        { if: 'dev', text: '디캔터의 오른손 둘, 서랍 앞면의 오른손 둘, 창 왼쪽 문짝의 다섯(왼손 둘, 오른손 셋). 같은 사람의 손이다. 검지는 <b>단일 나선형 와상문</b>, 삼각주가 대칭. 중지는 <b>단순 제상문</b>, staple core, 융선 수 <b>15</b>. 분기 하나와 <b>작은 흉터</b>. 부인의 손가락보다 갑절 크다. 의치 그릇의 셋도 같다.' },
        { if: 'dev&leaves.dust', text: `<b>대조</b><table><tr><th>자국</th><th>일기장 종잇장과</th></tr>
<tr><td>의치 그릇(왼손 검지·중지·엄지)</td><td>같다 — 와상문, 제상문 15, 분기, 흉터</td></tr>
<tr><td>서랍 앞면(오른손 둘)</td><td>같다</td></tr>
<tr><td>창 왼쪽 문짝(왼 둘, 오른 셋)</td><td>같다</td></tr>
<tr><td>디캔터 어깨(오른손 둘)</td><td>같다</td></tr>
<tr><td>상아 종이칼(엄지)</td><td>같다</td></tr>
<tr><td>치분 병(둘)</td><td>다르다 — 궁상문. 방을 치우는 하녀의 손일 것</td></tr></table>스무 개가 넘는 특징점이 맞는다. 법정에서 맹세할 수 있다.` },
      ] },
    { id: 'table', model: 'ink-stained-table', at: [2.0, 2.1], rot: 90, name: '잉크 얼룩 탁자',
      look: '어디서나 같은 호텔 거실의 잉크 얼룩.' },
    { id: 'board', model: 'drawing-board', at: [2.0, 2.1], y: 0.78, rot: 90, name: '제도판 위의 증거',
      look: '제도판 위에 의치 그릇, 상아 종이칼, 치분 병, 호두나무 케이스, 일기장 종잇장 두 장. 건판을 현상하고 종잇장의 손가락을 띄워 견준 뒤에 원고 용지를 편다.',
      looks: [{ if: 'leaves.dust', text: '일기장 종잇장 한쪽 면에 같은 두 손가락, 다른 쪽 면에 엄지가 검게 떠올랐다. 마로가 양손에 한 장씩 쥐고 이리저리 뒤집던 그 종이다.' }] },
    { id: 'ms', model: 'trent-manuscript', at: [1.75, 2.45], y: 0.8, rot: 90, if: 'dev&leaves.dust', state: { open: 'dev' }, name: '원고 용지',
      look: '대조를 마쳤다. 9시에 원고 용지를 폈다.',
      lock: {
        id: 'manuscript', log: '건판을 현상하고 램프블랙으로 지문을 대조해 1막의 해답을 원고 다섯 줄로 세웠다. 그 밤의 맨더슨은 마로였고, 진짜 맨더슨은 10시부터 11시 사이에 죽었다. 마로는 발코니로 나갔고 흉기는 마로의 총이며, 위장한 까닭은 알리바이였다.', type: 'choice', labels: ['그 밤의 맨더슨', '맨더슨이 죽은 때', '위장자가 나간 길', '흉기', '위장한 까닭'],
        slotOptions: [['맨더슨', '마로', '버너', '마틴'], ['10~11시', '자정 무렵', '새벽 2~4시'], ['계단', '발코니', '현관'], ['마로의 총', '맨더슨의 총', '버너의 총'], ['알리바이', '다이아몬드', '부인을 위해']],
        answer: ['마로', '10~11시', '발코니', '마로의 총', '알리바이'], maxTries: 3, button: '원고를 쓴다',
        cards: ['r11-black', 'r11-match', 'r11-oxford', 'r10-arrive'],
        aha: '그릇·서랍·창·디캔터의 손은 마로가 쥔 종잇장의 손. 연극회 회장이 맨더슨을 연기해 사우샘프턴 알리바이를 세웠다.',
        prompt: '‘Marlstone, June 16th’ — 몰로이 경에게 보내는 마지막 특전. 그날 밤의 일을 다섯 줄로 세운다.<br>11시에 서재에 앉아 11시 반에 맨더슨 방에 든 사람은 누구인가 · 맨더슨은 언제 죽었나 · 위장자는 어디로 나갔나 · 흉기는 · 왜 맨더슨을 연기했나<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { id: 'lampblack', model: 'lampblack-bottle', at: [2.4, 1.7], y: 0.8, rot: 0, name: '램프블랙 병',
      look: '짙은 검은 가루. 흰 종이와 상아에는 회색 가루 대신 이것을 쓴다.',
      actions: [{ label: '일기장 종잇장에 램프블랙을 뿌린다', if: 'has:leaves&!leaves.dust', set: 'leaves.dust', say: '핀셋으로 종잇장 양면에 램프블랙을 뿌리고 털었다. 검은 손가락 자국이 떠올랐다.' }] },
    { model: 'grey-powder-bottle', at: [2.15, 1.72], y: 0.8, deco: true },
    { model: 'camelhair-brush', at: [1.85, 1.75], y: 0.8, deco: true },
    { id: 'wire', model: 'oxford-telegram', at: [2.35, 2.6], y: 0.79, rot: 80, take: 'oxford', name: '오렌지색 전보 봉투',
      look: '오늘 아침 온 오렌지색 봉투. 옥스퍼드에서 온 회신이다.' },
    { model: 'inquisition-chair', at: [2.0, 1.15], rot: 0, deco: true },
    { model: 'inquisition-chair', at: [2.95, 2.1], rot: -90, deco: true },
    { model: 'drawing-room-settee', at: [2.4, 3.8], rot: 180, deco: true },
    { id: 'pic', model: 'silent-sympathy-print', at: [1.4, 0], rot: 0, name: '‘Silent Sympathy’',
      look: '어느 호텔에서 똑같은 그림에 구두를 던진 적이 있다.' },
    { model: 'flat-fireplace', at: [3.8, 0], rot: 0, opts: { lit: false }, deco: true },
    { model: 'bedroom-door', at: [4.3, 4.2], rot: 180, deco: true },
    { id: 'cupples', model: 'common:person', at: [3.6, 3.15], rot: 200, opts: { top: 'coat', topColor: '#1c1c1e', bottomColor: '#1c1c1e', hairColor: '#9a968e', height: 1.68 }, name: '컵플스 씨',
      look: '내가 부탁하자 컵플스 씨가 그릇 위에 회색 가루를 부어 주었다. "그럼 이건 남편 것이겠지." 나는 "Perhaps" 하고만 말했다. 더는 말하지 않기로 했다.' },
    // ── 아래층 암실(칸막이 동쪽) ──
    { id: 'sink', model: 'butler-pantry-sink', at: [6.2, 0.31], rot: 0, name: '납 댄 개수대(암실)',
      look: '검게 칠한 벽, 납을 댄 개수대. 루비색 안전등 아래에서만 건판을 꺼낸다.' },
    { model: 'ruby-safelight', at: [6.8, 0.3], y: 0.88, deco: true },
    { id: 'dishes', model: 'enamel-photo-dishes', at: [5.75, 0.3], y: 0.88, rot: 0, name: '법랑 현상 접시',
      look: '현상액, 정착액, 하이포 제거제. 건판을 하나씩 접시에서 흔든다.',
      looks: [
        { if: '!dev&!has:plate_dec', text: ' 디캔터 지문의 건판이 없다. 맨더슨의 서재에 돌아가 디캔터에 가루를 뿌리고 찍어 와야 한다.' },
        { if: '!dev&!has:plate_chest', text: ' 서랍 앞면 지문의 건판이 없다. 맨더슨의 방 서랍장을 찍어 와야 한다.' },
        { if: '!dev&!has:plate_window', text: ' 프랑스식 창 지문의 건판이 없다. 맨더슨 부인의 침실 창을 찍어 와야 한다.' },
        { if: 'dev', text: '건판 셋을 현상해 말렸다. 창빛에 비춰 보려면 위층 거실 창턱으로.' },
      ],
      actions: [{ label: '건판 셋을 현상한다', if: 'has:plate_dec&has:plate_chest&has:plate_window&!dev', set: 'dev', say: '붉은빛 아래서 디캔터, 서랍, 창의 건판을 차례로 현상해 말렸다.' }] },
  ],
  solution: '마로 / 10~11시 / 발코니 / 마로의 총 / 알리바이. 맨더슨은 10시에 마로와 떠나 11시 전에 먼 곳에서 죽었다. 마로가 그 옷과 구두와 틀니를 들고 돌아와 맨더슨을 연기하며 두 증인에게 "마로는 사우샘프턴에"를 심고, 발코니로 빠져나가 0시 12분 전에 떠났다. 공들여 닦인 "J. M." 총.',
  hints: [
    '건판(디캔터·서랍·창)이 모자라면 빠진 것을 찍으러 돌아가세요: 디캔터는 맨더슨의 서재, 서랍 앞면은 맨더슨의 방, 프랑스식 창은 부인의 침실입니다. 아래층 암실에서 건판 셋을 현상하고, 제도판 옆 램프블랙을 일기장 종잇장에 뿌리세요. 그다음 창턱의 음화로 대조합니다. 검시 기록, 옥스퍼드 전보, 탄두와 두 자루의 리볼버, 마틴의 증언을 다시 읽으세요.',
    '마로가 쥔 종잇장의 손과 그릇·서랍·창·디캔터의 손이 같은 사람인지 보세요. 11시에 그 사람이 맨더슨의 구두·재킷·모자와 틀니를 지녔다면 그때 맨더슨은 어디에 있었을까요. 10시에 맨더슨은 마로와 함께 떠났습니다. 흉기는 두 자루의 리볼버 가운데 구경과 닦인 흔적이 맞는 쪽입니다.',
    '그 밤의 맨더슨을 연기한 사람, 맨더슨이 죽은 시각대, 위장자가 나간 길, 흉기, 위장한 까닭 다섯 칸을 순서대로 채우세요. 마지막 칸은 "마로는 사우샘프턴에"라는 말을 두 증인에게 심은 이유를 0시 12분과 이어 따져 보면 나옵니다.',
  ],
  fragment: {
    title: '미공개 원고',
    text: '<i>It was not Manderson who was in the house that night.</i> 새벽 4시에 원고를 끝냈다. 맨더슨은 10시에 비서와 차로 떠나 11시 전에 먼 곳에서 죽었다. 비서는 그 옷과 구두와 틀니를 지니고 정원 쪽 창으로 돌아와, 등과 모자와 목소리로 맨더슨이 되었다. 두 증인에게 "마로는 사우샘프턴에"를 심었고, 잠든 부인의 방을 지나 발코니로 내려가 아침 6시 반 사우샘프턴에 닿았다. 손가락 자국이 그를 말한다. 동기는 쓰지 않았다.<br><br>목요일, 6월에 드문 비가 창을 두드렸다. 나는 그녀의 거실에서 물었다. 남편의 변화가 존 마로와 관계없다고 보증하겠느냐고. 그녀는 쿠션에 얼굴을 묻었다. 나는 봉투를 탁자 한가운데에 놓고 빗속으로 나갔다. <i>I have done with the Manderson mystery.</i><br><br>수첩에는 원고 어디에도 들어가지 않은 조각들이 붉게 남았다 — 부서진 서류 지갑, 29파운드 10실링, 책상의 1000파운드와 다이아몬드, 두 손목의 멍, 그리고 떠나기 전 맨더슨 자신이 한 "달빛 드라이브" 이야기.',
  },
});
