// 〈글로버 가 11번지〉 방 4: 글로버 가 — 46번지 문을 두드려 놓고 그로드먼을 기다리는 7분 동안, 길에서 11번지 침실 창을 올려다보며 창으로 드나들 수 있었는지 가린다(선택형 3칸).
// 근거: design/puzzles/06-big-bow.md ‘방 4’, design/themes/06-big-bow.md ‘4. 글로버 가’ 배치표(14.4×9.2 m), 원작 1·2·3장.
// 집들은 정면(terrace-front)을 길 쪽에 세우고, 뒤쪽 몸채는 buildings 로 막았다. 검사: tools/puzzles/06-big-bow/room04.py
G.registerRoom('06-big-bow', 4, {
  title: '글로버 가',
  intro: '8시 35분, 안개 낀 글로버 가. 46번지 그로드먼 씨 집은 닫혀 있고, 11번지 2층 오른쪽 두 창이 콘스턴트 씨 침실 창이다.',
  place: '글로버 가',
  size: [14.4, 9.2], height: 8.0, outdoor: true,
  floor: '#5c5a58', floorTile: 0.4, floorStyle: 'tile',
  mood: 'dusk',
  ambience: ['bell', 'crowd', 'wind'],
  lights: [
    { at: [0.5, 3.2, 1.95], color: '#ffd68a', power: 0.9, range: 5 },
    { at: [14.0, 3.2, 6.8], color: '#ffd68a', power: 0.9, range: 5 },
  ],
  start: [7.0, 3.2],
  phases: [
    { id: '0835', label: '8:35', note: '— 46번지는 블라인드와 덧문이 닫혔다' },
    { id: '0838', label: '8:38', note: '— 46번지 문을 두드렸다(부엌 시계)' },
    { id: '0845', label: '8:45', note: '— 세인트 던스턴의 45분 종' },
  ],
  phase0: '0835',
  // 길 북쪽(9·11·13번지)과 남쪽(42·44·46번지) 셋집 줄의 몸채. 정면 판은 terrace-front 소품.
  buildings: [
    { rect: [-0.1, -3.4, 14.5, -0.26], h: 6.8, roof: 'gable', roofH: 1.6, axis: 'x', wall: '#8a7a5c', roofColor: '#4b5058', plinth: '#5e5446', trim: '#a69e8e', overhang: 0.2, chimney: '#5e5446', chimneys: [[0.0, -1.8], [4.8, -1.8], [9.6, -1.8], [14.4, -1.8]] },
    { rect: [-0.1, 9.46, 14.5, 12.6], h: 6.8, roof: 'gable', roofH: 1.6, axis: 'x', wall: '#8a7a5c', roofColor: '#4b5058', plinth: '#5e5446', trim: '#a69e8e', overhang: 0.2, chimney: '#5e5446', chimneys: [[0.0, 11.0], [4.8, 11.0], [9.6, 11.0], [14.4, 11.0]] },
  ],
  props: [
    // ── 북쪽 줄: 9 · 11 · 13번지 ──
    { model: 'terrace-front', at: [2.4, 0], rot: 0, opts: { num: '9' }, deco: true },
    { id: 'f11', model: 'terrace-front', at: [7.2, 0], rot: 0, opts: { num: '11' }, name: '11번지 정면',
      look: '그을린 런던 노란 벽돌의 2층 셋집. 왼쪽이 현관, 오른쪽 위아래로 창이 둘씩. <b>2층 오른쪽 두 창이 콘스턴트 씨의 침실</b>이다. 블라인드가 조금 내려와 있고 창은 둘 다 닫혀 있다. 그 아래 1층 두 창은 모틀레이크 씨 방.',
      looks: [
        { if: 'bricks', text: '벽돌 줄: 보도에서 2층 창턱 밑까지 <b>58줄</b>. 이모부가 벽돌공이었던 이모 말로는 런던 벽돌은 줄눈까지 쳐서 <b>네 줄이 꼭 한 자(1피트)</b>다.' },
        { if: 'pipe', text: '홈통: 빗물 홈통은 11번지와 13번지 경계선을 타고 내려온다. 가까운 침실 창 가장자리에서 1.6 m 떨어졌다. 홈통에 매달린 채 팔을 뻗어도 70 cm가 고작이다.' },
        { if: 'band', text: '띠 돌림: 1층 창 위로 지나는 시멘트 띠는 폭이 8 cm, 발끝도 올려놓을 수 없다. 게다가 그 띠에서도 침실 창턱까지 1 m가 더 남는다.' },
        { if: 'win_open', text: '수첩: 창턱은 보도에서 14피트 반. 붙잡을 것도, 세울 사다리도 없었다. 저 창으로는 아무도 드나들지 못했다.' },
      ],
      actions: [
        { label: '보도에서 창턱까지 벽돌 줄을 센다', if: '!bricks', set: 'bricks', say: '안개 속에서 눈을 가늘게 뜨고 한 줄씩 셌다. 쉰여덟.' },
        { label: '홈통까지 거리를 어림한다', if: '!pipe', set: 'pipe', say: '홈통 앞에 서서 창 쪽으로 팔을 뻗어 보았다. 어림도 없다.' },
        { label: '1층 창 위의 띠를 살핀다', if: '!band', set: 'band', say: '좁은 시멘트 띠. 비둘기나 앉을 자리다.' },
      ],
      lock: {
        id: 'win', need: { proof: 'bricks', seen: ['pv11'], say: '11번지의 벽돌 줄을 세고 창 바로 밑 보도에 자국이 있는지 보자.' }, log: '벽돌 58줄이면 14피트 반. 손에 잡힐 곳도 없다. 가로등지기의 사다리는 짧고 창 밑 그을음엔 긴 사다리를 댄 자국이 없다.', type: 'choice', button: '수첩에 적는다',
        labels: ['창턱 높이', '붙잡을 것', '사다리'],
        slotOptions: [['약 9피트', '약 14½피트', '약 20피트'], ['홈통', '띠 돌림', '없음'], ['가로등지기 것', '긴 사다리', '없음']],
        answer: ['약 14½피트', '없음', '없음'], maxTries: 3,
        prompt: '문을 부수기 전에 바깥에서 길을 찾자. 창턱 높이와 벽에서 붙들 곳, 밤새 창 밑에 사다리를 세운 흔적을 확인하자.',
        then: { set: 'win.known', say: '네 줄에 한 자씩 58줄. 창턱은 14피트 반이나 된다. 붙잡을 데도 없고 창 밑 그을음에는 사다리 발자국도 없다.' },
      } },
    { model: 'terrace-front', at: [12.0, 0], rot: 0, opts: { num: '13' }, deco: true },

    // ── 남쪽 줄: 42 · 44 · 46번지 ──
    { model: 'terrace-front', at: [2.4, 9.2], rot: 180, opts: { num: '42' }, deco: true },
    { model: 'terrace-front', at: [7.2, 9.2], rot: 180, opts: { num: '44' }, deco: true },
    { id: 'f46', model: 'terrace-front', at: [12.0, 9.2], rot: 180, opts: { num: '46' }, state: { shut: '!knocked', open: 'knocked&!grod.out' }, name: '46번지(그로드먼 씨 집)',
      look: '11번지와 똑같은 꼴의 셋집. 은퇴한 스코틀랜드 야드 형사 그로드먼 씨가 혼자 산다. 가정부 제인은 아침 10시에야 온다. 그로드먼 씨는 이 거리에 집을 여러 채 가진 집주인이기도 하다.',
      looks: [
        { if: '!knocked', text: '블라인드가 내려오고 1층 덧문까지 닫혔다. 아직 자는 모양이다. 문에 무쇠 문고리가 달렸다.' },
        { if: 'knocked&!grod.out', text: '2층 창이 올라가 있다. 나이트캡을 쓴 그로드먼 씨가 내려다보고 "기다려라" 하고는 창을 닫지도 않은 채 들어갔다. 노크한 것이 부엌 시계로 8시 38분이었다.' },
        { if: 'grod.out', text: '문이 열리고 그로드먼 씨가 나왔다.' },
      ],
      actions: [
        { label: '무쇠 문고리로 두드린다', if: '!knocked', set: 'knocked', phase: '0838', say: '쾅, 쾅, 쾅. 안개 속에 문고리 소리가 둔하게 퍼진다. 두 번째 쾅에 벌써 2층 창이 덜컥 올라가고 나이트캡 쓴 둥근 얼굴이 내밀었다. "무슨 일이냐." 사정을 외치자 짧게 "기다려라."<br><small>(나중에 부엌 시계와 맞춰 보니 8시 38분이었다.)</small>' },
        { label: '창을 살피며 그로드먼 씨를 기다린다', if: 'knocked&win.known&!grod.out', set: 'grod.out', phase: '0845', say: '세인트 던스턴이 45분을 쳤다. 세 번째 가락이 안개 속으로 사라질 때 46번지 문이 열렸다. 일곱 분. 그로드먼 씨는 외투 단추를 끝까지 채우고 넥타이를 매고 장화 끈까지 단단히 묶었는데, 머리만은 빗질도 하지 않아 부스스했다. "일곱 분이다. 나이트캡 바람으로 나올 수야 없지."' },
        { label: '기다린다', if: 'knocked&!win.known&!grod.out', say: '아직 나오지 않는다. 그동안 11번지 침실 창을 살펴 두자.' },
      ] },

    // ── 보도와 가로등 ──
    { model: 'pavement', at: [0.2, 1.3], rot: 0, deco: true },
    { model: 'pavement', at: [2.2, 1.3], rot: 0, deco: true },
    { model: 'pavement', at: [4.2, 1.3], rot: 0, deco: true },
    { model: 'pavement', at: [6.2, 1.3], rot: 0, deco: true },
    { id: 'pv11', model: 'pavement', at: [8.2, 1.3], rot: 0, name: '침실 창 밑 보도',
      look: '11번지 침실 창 바로 밑의 요크 판석. 안개에 젖은 석탄 그을음이 기름 막처럼 얇게 덮여 번들거린다. 무엇이든 디디면 자국이 남는 막이다. 그런데 창 밑에는 아무 자국이 없다. 사다리 발 자국도, 긁힌 자국도. 자국이라곤 현관 앞에 이모와 내가 방금 낸 발자국뿐이다.' },
    { model: 'pavement', at: [10.2, 1.3], rot: 0, deco: true },
    { model: 'pavement', at: [12.2, 1.3], rot: 0, deco: true },
    { model: 'pavement', at: [14.2, 1.3], rot: 0, deco: true },
    { model: 'pavement', at: [0.2, 7.9], rot: 180, deco: true },
    { model: 'pavement', at: [2.2, 7.9], rot: 180, deco: true },
    { model: 'pavement', at: [4.2, 7.9], rot: 180, deco: true },
    { model: 'pavement', at: [6.2, 7.9], rot: 180, deco: true },
    { model: 'pavement', at: [8.2, 7.9], rot: 180, deco: true },
    { model: 'pavement', at: [10.2, 7.9], rot: 180, deco: true },
    { model: 'pavement', at: [12.2, 7.9], rot: 180, deco: true },
    { model: 'pavement', at: [14.2, 7.9], rot: 180, deco: true },
    { model: 'street-lamp', at: [0.5, 1.95], rot: 0, deco: true },
    { id: 'lamp', model: 'street-lamp', at: [14.0, 6.8], rot: 180, name: '동쪽 끝 가스 가로등',
      look: '무쇠 기둥 위 네모난 등이 안개 속에서 노랗게 번진다. 등까지 10피트. 기둥에 가로등지기의 짧은 사다리가 기대어 있다.' },
    { id: 'lighter', model: 'common:person', at: [13.2, 6.3], rot: -90, opts: { top: 'jacket', topColor: '#3e3a34', hat: 'cap', hatColor: '#2a2622', height: 1.68 }, name: '가로등지기',
      look: '긴 장대를 멘 가로등지기가 아침 소등을 돌고 있다. "사다리요? 이건 8피트짜리요. 등이 10피트니 이 위에 서면 손이 닿지. 이 거리에 다른 사다리는 없소. 밤새 안개 속을 돌았지만 누가 사다리를 끌고 다니는 건 못 봤수다."' },

    // ── 사람 ──
    { id: 'aunt', model: 'common:person', at: [5.5, 1.3], rot: 0, opts: { top: 'coat', topColor: '#7e7c74', bottom: 'skirt', bottomColor: '#3a3430', hair: 'long', hairColor: '#6f6a64', scarf: true, height: 1.74 }, name: '11번지 문간의 이모',
      look: '이모가 문간 돌계단에 서서 46번지 쪽을 애타게 본다. "어서, 어서 그로드먼 씨를!"' },
    { id: 'grodman', model: 'common:person', at: [13.0, 7.7], rot: 180, if: 'grod.out', opts: { top: 'coat', topColor: '#2e2a26', hair: 'curly', hairColor: '#8a8580', height: 1.76 }, name: '조지 그로드먼',
      look: '살집 있는 얼굴에 구슬 같은 작은 눈, 최근 기르기 시작한 회색 구레나룻. 젊어서는 운동선수였다는 어깨가 아직 단단하다. 옷은 빈틈없이 다 입었는데 머리만 헝클어졌다.',
      looks: [{ if: 'told', text: '"잠갔다고? 빗장까지?" 그로드먼 씨가 이모 쪽을 보고 혀를 찬다. "실없는 양반. 어제 그렇게 돌아다녔으니 녹초가 됐겠지. 곯아떨어진 게야." 그러고는 성큼성큼 길을 건넌다.' }],
      actions: [
        { label: '무슨 일인지 말한다', if: '!told', set: 'told', say: '6시 50분부터 두드려도 대답이 없다고, 문은 안에서 잠기고 빗장도 걸렸다고 숨 가쁘게 말했다. 그로드먼 씨는 안도한 얼굴로 웃었다.' },
        { label: '그로드먼 씨와 함께 11번지로 간다', if: 'told', solve: true, say: '그로드먼 씨가 계단을 두 칸씩 올라간다. 이모와 나는 뒤를 쫓았다.' },
      ] },
  ],
  solution: '약 14½피트 / 없음 / 없음. 58 ÷ 4 = 14½피트. 홈통은 팔이 닿지 않고 띠는 발을 올릴 수 없다. 8피트 사다리로는 모자라고, 긴 사다리를 세웠다면 창 밑 그을음 막에 자국이 남았을 것이다. 그다음 46번지에서 "창을 살피며 그로드먼 씨를 기다린다", 그로드먼 씨에게 말하고 함께 11번지로.',
  hints: [
    '46번지 문고리로 두드려 그로드먼 씨를 불러 두고, 기다리는 동안 11번지 정면에서 벽돌 줄을 세고 홈통과 띠를 살피세요. 침실 창 밑 보도와 가로등지기의 사다리도 확인하세요.',
    '벽돌 58줄, 네 줄이 한 자. 홈통은 창에서 1.6 m, 띠는 8 cm. 가로등지기의 사다리는 8피트이고, 창 밑 그을음 막에는 자국이 없습니다.',
    '벽돌 줄 수와 한 자에 드는 줄 수로 창턱 높이를 환산하세요. 홈통과 띠로 몸을 올릴 수 있는지, 8피트 사다리로 닿는지, 창 밑 그을음 막에 자국이 있는지로 나머지 두 칸을 정합니다. 칸을 채우면 46번지에서 창을 살피며 그로드먼 씨를 기다렸다가 함께 11번지로 가면 됩니다.',
  ],
  fragment: {
    brief: '이모가 46번지를 두드린 뒤 일곱 분 만에 그로드먼 씨가 나왔다. 길에서는 창턱에 닿을 길을 못 찾았다.',
    title: '일곱 분',
    text: '8시 38분에 두드렸고, 세인트 던스턴이 45분을 칠 때 그가 나왔다. 일곱 분. 외투 단추는 끝까지, 넥타이는 반듯하게, 장화 끈은 단단히. 머리만 빗지 않았다. "나이트캡 바람으로 나올 수야 없지."<br><br>이모가 횡설수설하자 그는 오히려 마음을 놓은 얼굴이었다. "어제 그렇게 돌아다녔으니 녹초가 됐겠지." 그러고는 길을 건너 계단을 두 칸씩 올랐다.<br><br>믿음직한 사람이었다. 이 거리에서 가장 가깝고, 가장 이런 일을 잘 아는 남자.',
  },
});
