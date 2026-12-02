// 〈글로버 가 11번지〉 방 1: 11번지 부엌 — 선반 시계와 세인트 던스턴 종으로 지금이 6시 45분임을 확인하고, 불 피우는 15분을 빼서 부인이 일어난 시각을 답한다(숫자 3칸).
// 근거: design/puzzles/06-big-bow.md 「방 1」, design/themes/06-big-bow.md 「1. 11번지 부엌」 배치표, 원작 1·2·10장.
// 검사: tools/puzzles/06-big-bow/room01.py
G.registerRoom('06-big-bow', 1, {
  title: '11번지 부엌',
  intro: '1888년 12월 4일 화요일, 동트기 전, 글로버 가 11번지 부엌. 이모가 흔들어 깨워서야 눈을 떴다. "얘야, 내가 대체 몇 시에 일어난 거니?"',
  place: '부엌',
  stand: [0.8, 0.8], face: 'e',   // 북서쪽 구석에서 창·찬장·싱크가 있는 동쪽을 본다
  size: [3.0, 3.0], height: 2.5, cut: 's',
  floor: '#8f8a7e', floorTile: 0.6, floorStyle: 'tile', wall: '#d6ccb0', skirting: 0x4a3426,
  finish: { model: 'papered-wall', step: 1.0, sides: ['n', 'e', 'w'], opts: { paper: 'lime', h: 2.5 } },
  mood: 'night',
  ambience: ['fire', 'clock'],
  lights: [
    { at: [0.7, 0.6, 1.6], color: '#ff7a2a', power: 1.3, range: 3.2 },
    { at: [1.45, 1.2, 1.45], color: '#ffcf7a', power: 0.8, range: 2.6 },
    { at: [1.3, 1.5, 0.7], color: '#ffcf7a', power: 0.6, range: 2.2, if: 'has:candle_lit' },
  ],
  start: [1.3, 0.8],
  items: {
    candle: {
      name: '손촛대(불 꺼짐)', model: 'candlestick',
      look: '흰 에나멜 양철 손촛대에 반쯤 탄 수지 양초. 계단도 층계참도 캄캄하니 불을 붙여 들고 가야 한다. 손에 든 채 불이 있는 곳을 조사하면 불을 옮겨 붙인다.',
    },
    candle_lit: {
      name: '켜진 손촛대', model: 'candlestick',
      look: '레인지 불에서 옮겨 붙인 촛불. 손가락 고리를 쥐면 불꽃이 흔들리며 벽에 그림자를 던진다. 2층으로 들고 올라간다.',
    },
  },
  props: [
    // ── 벽 ──
    { id: 'door', model: 'panel-door', at: [1.28, 0], rot: 0, name: '복도로 나가는 문',
      look: '본채 복도로 나가는 칠한 전나무 문. 문 너머가 현관과 계단이다. 이모가 부엌 안에서 다시 묻는다. "내가 몇 시에 일어났는지 그것부터 알아야 콘스턴트 씨한테 둘러대지."',
      looks: [
        { if: 'rise.known&!has:candle_lit', text: '계단은 캄캄하다. 촛불부터 켜 들어야 한다.' },
        { if: 'rise.known&has:candle_lit', text: '촛불을 들었다. 이제 올라가 콘스턴트 씨를 깨울 차례다.' },
      ],
      lock: {
        id: 'rise', log: '부엌 선반 시계와 세인트 던스턴 종으로 지금이 6시 45분임을 확인했다. 불이 서기까지 15분이 걸리니 부인은 6시 30분에 일어난 것이다.', type: 'digits', labels: ['시', '분', '분'], answer: '630', maxTries: 3, button: '이모에게 답한다',
        prompt: '이모가 묻는다. "내가 대체 <b>몇 시에 일어난</b> 거니?"<br><small>시 한 자리, 분 두 자리.</small>',
        then: { set: 'rise.known', say: '"여섯 시 반이에요. 시계가 맞아요. 종이 세 가락에서 멈췄거든요." 이모가 입술을 깨문다. "삼십 분이나! 평생 이런 적이 없는데. 이 안개가 사람을 짓누르는 거야."' },
      },
      actions: [{ label: '촛불을 들고 2층으로 올라간다', if: 'rise.known&has:candle_lit', solve: true, say: '이모가 주전자를 불 위에 올려놓고 내 뒤를 따라 나섰다. 촛불이 복도 벽에 흔들린다.' }] },
    { id: 'range', model: 'kitchen-range', at: [0, 1.6], rot: 90, opts: { lit: true }, name: '레인지와 선반 시계',
      look: '굴뚝 오목에 끼운 무쇠 레인지. 가운데 쇠살 위에서 석탄이 이제 막 붙어 불꽃이 낮게 핥는다. 화덕판의 무쇠 주전자는 아직 미지근하다.<br><br>위 선반의 미국제 코티지 시계는 <b>7시 15분 전</b>(6시 45분)을 가리킨다. 옆에 붉은 차통 둘 — 콘스턴트 씨 몫의 "superfine" 고급 차, 이모와 모틀레이크 씨가 마시는 홍차·녹차 섞은 싼 차.',
      looks: [
        { if: 'kettle.on', text: '주전자를 불 한가운데로 옮겨 놓았다. 김이 오르려면 한참 걸린다. 원작의 말마따나 주전자가 끓는 것과 하숙인이 옷을 입는 것의 경주에서 주전자가 질 판이다.' },
      ],
      actions: [{ label: '주전자를 불 한가운데로 옮긴다', if: '!kettle.on', set: 'kettle.on', say: '무거운 무쇠 주전자를 불 위로 끌어다 놓았다.' }],
      use: {
        candle: { give: 'candle_lit', consume: true, say: '촛심을 쇠살 틈에 대자 불이 옮겨 붙었다. 촛불이 흔들리며 부엌이 조금 밝아진다.' },
        candle_lit: { say: '촛불은 이미 켜져 있다.' },
      } },
    { model: 'mantel-clock', at: [0.3, 1.6], y: 1.46, rot: 90, opts: { h: 6, m: 45 }, deco: true },
    { model: 'iron-kettle', at: [0.32, 1.25], y: 0.74, rot: 90, state: { steam: 'kettle.on' }, deco: true },
    { model: 'tea-canister', at: [0.3, 2.1], y: 1.46, rot: 90, deco: true },
    { id: 'window', model: 'sash-window', at: [3.0, 1.5], rot: -90, opts: { sill: 1.15, blind: 0 }, state: { open: 'bell' }, name: '옆마당 쪽 창',
      look: '개수대 위 작은 오르내리창. 유리 바깥에 안개가 들러붙어 옆마당 벽돌담도 보이지 않는다. 아직 캄캄하다. 해는 8시 가까이 되어야 뜬다.',
      looks: [{ if: 'bell', text: '창을 조금 올리자 목이 따가운 찬 공기가 밀려든다. 멀리 보우 역의 기적. 그리고 세인트 던스턴 성당 종이 안개를 뚫고 울렸다. 한 가락, 두 가락, 세 가락 — 거기서 멈췄다. 시를 치는 소리는 없다.' }],
      actions: [{ label: '창을 조금 올리고 귀를 기울인다', if: '!bell', set: 'bell', say: '안개 속에서 성당 종이 울린다. 한 가락… 두 가락… 세 가락. 그리고 조용해졌다. 시는 치지 않는다.' }] },
    { id: 'backdoor', model: 'panel-door', at: [2.3, 3.0], rot: 180, name: '뒷마당으로 나가는 뒷문',
      look: '뒷마당으로 나가는 문. 안쪽 빗장이 어젯밤 이모가 지른 그대로 걸려 있다. 밤사이 이 문으로 드나든 사람은 없다. 문틈으로 안개가 차갑게 스민다.' },

    // ── 가구와 사람 ──
    { id: 'aunt', model: 'common:person', at: [1.15, 2.62], rot: 90, opts: { top: 'coat', topColor: '#7e7c74', bottom: 'skirt', bottomColor: '#3a3430', hair: 'long', hairColor: '#6f6a64', scarf: true, height: 1.74 }, name: '이모(드랩덤프 부인)',
      look: '키 크고 마른 이모가 회색 숄을 여미며 석탄 통 곁에 서 있다. 머리는 아플 만큼 단정하게 빗어 넘겼다. 미래는 늘 회색이라고 믿는 사람이다.',
      looks: [
        { if: 'ask.fire', text: '"나는 침대에서 나오면 곧장 저 화덕 앞이야. 불은 내가 과학적으로 피우지. 쇠살에 불이 살 때까지 꼭 15분. 보렴, 이제 막 붙었잖니. 평소엔 6시에 일어나 6시 15분이면 불이 사는데."' },
        { if: 'ask.clock', text: '"저 시계는 스노펫네서 산 거라 믿을 수가 없어. 그래도 5분 넘게 틀린 적은 없긴 하다. 세인트 던스턴 종은 정직하지 — 15분엔 한 가락, 30분엔 두 가락, 45분엔 세 가락, 정시엔 네 가락을 다 치고 나서 시를 친단다."' },
        { if: 'ask.lodgers', text: '"콘스턴트 씨는 잠귀가 밝아서 내가 문을 한 번만 두드려도 졸린 목소리로 \'All right\' 하신다. 7시 반을 넘겨 누워 계신 걸 본 적이 없어. 모틀레이크 씨는 첫 기차로 시골에 간다고 4시 좀 넘어 나갔을 거야. 아침도 안 드시고."' },
      ],
      actions: [
        { label: '불 피우는 데 얼마나 걸리는지 묻는다', if: '!ask.fire', set: 'ask.fire', say: '이모가 쇠살을 부지깽이로 툭 친다.' },
        { label: '시계와 종에 대해 묻는다', if: '!ask.clock', set: 'ask.clock', say: '이모가 시계를 흘겨본다.' },
        { label: '하숙인들 이야기를 묻는다', if: '!ask.lodgers', set: 'ask.lodgers', say: '이모가 천장을 올려다본다.' },
      ] },
    { id: 'table', model: 'kitchen-table', at: [1.45, 1.75], rot: 90, name: '문질러 닦은 부엌 탁자',
      look: '하얗게 문질러 닦은 전나무 탁자. 이모가 어젯밤 자기 전에 마신 찻잔이 그대로 있다. 바닥에 진한 차가 말라붙었다. 이모는 늘 설탕 없이 진하게 우린 차를 마시고 잔다. 모틀레이크 씨가 "첫 기차로 시골에 간다"고 말하러 들어왔을 때도 이모는 이 차를 마시고 있었다.<br><br>나도 오늘 늦잠을 잤다. 그런데 나는 이모의 쓴 차를 마시지 않는다. 어젯밤에도 물만 마셨다.' },
    { model: 'paraffin-lamp', at: [1.45, 1.45], y: 0.74, opts: { lit: true }, deco: true },
    { id: 'dresser', model: 'kitchen-dresser', at: [2.3, 0.25], rot: 0, name: '부엌 찬장',
      look: '버들 무늬 접시가 늘어선 갈색 찬장. 옆에 걸린 석판에 어젯밤 내가 분필로 적어 둔 것이 있다.<br><div class="paper">· 콘스턴트 씨 — 6시 45분에 꼭 깨울 것. 7시 아침(고급 차, 토스트, 반숙 달걀 둘). 7시 15분 전차 노동자 집회.<br>· 모틀레이크 씨 — 첫 기차로 시골. 아침 안 드심.</div>' },
    { id: 'candlestick', model: 'candlestick', at: [2.7, 0.3], y: 0.87, take: 'candle', name: '찬장 위 손촛대',
      look: '찬장 턱에 놓인 손촛대. 초는 반쯤 탔다. 불은 꺼져 있다.' },
    { id: 'sink', model: 'stone-sink', at: [2.745, 1.5], rot: -90, name: '돌 개수대',
      look: '얕은 갈색 돌 개수대와 놋쇠 꼭지 하나. 바닥에 물기가 없다. 오늘 아침엔 아직 아무도 물을 쓰지 않았다.' },
    { model: 'coal-scuttle', at: [0.35, 2.7], rot: 60, deco: true },
  ],
  solution: '6 3 0. 종이 세 가락에서 멈췄으니 정확히 45분, 시계와 합쳐 지금은 6시 45분. 이모는 일어나자마자 불을 피우고 불이 살기까지 15분이 걸리는데 불이 이제 막 살았으니 6시 30분에 일어났다. 촛대를 들고 레인지 불에 대어 켠 뒤 복도로 나가세요.',
  hints: [
    '레인지 선반의 시계를 보고, 이모에게 시계와 종, 불 피우는 데 걸리는 시간을 물어보세요. 옆마당 쪽 창을 조금 올리면 성당 종소리가 들립니다.',
    '시계는 5분 넘게 틀리지 않고, 세인트 던스턴 종은 가락 수로 15분 단위를 알려 줍니다(세 가락 = 45분). 둘을 합쳐 지금 시각을 정한 뒤, 불이 막 살았다는 것과 불 피우기에 걸리는 15분을 거꾸로 빼세요.',
    '종소리의 가락 수에서 15분 단위를 정해 시계와 맞추면 지금 시각이 나옵니다. 불이 막 살았다는 것과 불 피우는 데 걸리는 시간을 거꾸로 빼면 이모가 일어난 시각이 됩니다. 시, 분 두 자리를 칸에 맞추세요. 답을 넣고 나면 촛대를 레인지 불에 대어 켠 뒤 복도로 나가면 됩니다.',
  ],
  fragment: {
    title: '난간 너머의 부탁',
    text: '어젯밤 10시 무렵, 이모와 나는 부엌에 있었다. 현관에서 latch-key 도는 소리, 가벼운 발소리가 계단을 올랐다. 그러고는 난간 너머로 콘스턴트 씨의 목소리가 내려왔다. « Be extra sure to wake me at a quarter to seven, Mrs. Drabdump… » 전차 노동자 집회에 늦으면 안 된다고 했다.<br><br>한 시간쯤 뒤 모틀레이크 씨가 들어와 첫 기차로 시골에 간다고 말하고는 옷을 입은 채 방으로 들어갔다. 이모는 진한 차를 홀짝이며 혀를 찼다. "안개가 끼겠어. 나쁜 일은 혼자 오지 않는 법이지."<br><br>지금, 촛불이 계단의 어둠을 한 칸씩 밀어 올린다.',
  },
});
