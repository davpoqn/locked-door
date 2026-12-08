// 〈글로버 가 11번지〉 방 2: 1층 복도와 현관 — 현관문의 잠금 넷(latch-key 자물쇠·큰 자물쇠와 고리·빗장·체인)을 만져 보고 latch-key로 시험해, 4시 25분 뒤 이 집에 드나들 수 있었던 사람을 가린다(선택형 3칸).
// 근거: design/puzzles/06-big-bow.md ‘방 2’, design/themes/06-big-bow.md ‘2. 1층 복도와 현관’ 배치표(옷걸이·가스등은 잘라 낸 왼벽에서 오른벽으로 옮김), 원작 1·2·3장.
// 검사: tools/puzzles/06-big-bow/room02.py
G.registerRoom('06-big-bow', 2, {
  title: '1층 복도와 현관',
  intro: '6시 47분, 촛불을 들고 복도로 나섰다. 이모가 뒤에서 중얼거린다. "4시 반 좀 못 돼서 현관문 닫히는 소리를 들었어. 모틀레이크 씨가 나간 게지."',
  place: '현관 복도',
  view: 'top',   // 폭 1.8 m 길이 7.8 m의 좁고 긴 복도라 조감이 낫다
  size: [1.8, 7.75], height: 2.75, cut: 'w',
  floor: '#7a5c3a', floorTile: 0.6, floorStyle: 'boards', wall: '#8a6e4a', skirting: 0x4a3426,
  finish: { model: 'papered-wall', step: 1.0, sides: ['n', 'e', 's'], opts: { paper: 'granite', h: 2.75 } },
  // 계단(x 0~0.86)과 부엌 가는 옆 통로(x 0.86~1.8)는 계단 소품이 나눈다.
  mood: 'night',
  ambience: ['clock', 'wind'],
  lights: [
    { at: [1.0, 1.6, 1.2], color: '#ffcf7a', power: 0.7, range: 3.0, if: 'has:candle_lit' },
    { at: [1.2, 1.6, 5.6], color: '#ffcf7a', power: 0.7, range: 3.0, if: 'has:candle_lit' },
    { at: [0.6, 1.4, 0.4], color: '#9a9a92', power: 0.35, range: 2.0, if: 'test.locked|test.tied' },
  ],
  start: [1.3, 7.2],
  startItems: ['candle_lit'],
  items: {
    candle_lit: {
      name: '켜진 손촛대', model: 'candlestick',
      look: '부엌 레인지 불에서 옮겨 붙인 촛불. 복도의 가스등은 아직 켜지 않았다.',
    },
    latchkey: {
      name: '이모의 latch-key', model: 'latch-key',
      look: '6.5 cm 강철 나이트 래치 열쇠. 현관문의 latch-key 자물쇠(걸쇠)를 바깥에서 연다. 하숙인들도 저마다 하나씩 갖고 있다. 손에 든 채 현관문을 조사하면 밖에서 시험해 볼 수 있다.',
    },
  },
  props: [
    // ── 현관 ──
    { id: 'sdoor', model: 'street-door', at: [0.6, 0], rot: 0, state: { bigLock: '!loop.tied', bolt: 'try.bolt', chain: 'try.chain' }, name: '현관문(안쪽)',
      look: '길에 바로 면한 현관문. 잠금 장치가 넷이다.<br>① <b>latch-key 자물쇠</b>(나이트 래치): 문이 닫히면 저절로 걸린다. 안에서는 손잡이로, 밖에서는 latch-key로 연다.<br>② <b>큰 자물쇠</b>: 평소엔 가죽 고리로 빗장을 뒤로 묶어 두어 걸리지 않는다. 고리를 풀면 문이 닫힐 때 빗장이 튀어나와 걸린다. 큰 자물쇠는 안쪽 손잡이나 큰 열쇠로만 열린다.<br>③ <b>빗장</b>과 ④ <b>체인</b>: 안쪽에만 있다. 바깥에는 손댈 곳이 없다.',
      looks: [
        { if: '!loop.tied', text: '지금: 걸쇠는 걸려 있다. 가죽 고리는 풀려 손잡이에 늘어졌고, 큰 자물쇠의 빗장이 문틀 받이에 들어가 있다. 빗장은 물려 있고 체인은 늘어져 있다. 이모 — "어젯밤 모틀레이크 씨가 그랬지. 새벽에 나가면서 고리를 풀어 두겠다고, 내가 겁이 많으니까."' },
        { if: 'loop.tied', text: '고리를 다시 걸었다. 큰 자물쇠의 빗장이 뒤로 묶여 걸리지 않는다. 평소 밤의 모습이다.' },
        { if: 'try.bolt|try.chain', text: '빗장이나 체인을 걸어 보았다. 이것들은 안쪽에서만 걸고 풀 수 있다. 걸어 둔 채로는 문을 나설 수조차 없다.' },
        { if: 'test.locked', text: '시험 결과: 고리를 풀어 둔 문은 latch-key로 걸쇠가 열려도 큰 자물쇠가 버틴다. 이 문을 밖에서 열려면 큰 열쇠가 있어야 한다. 그 큰 열쇠는 지금 어디 있지?' },
        { if: 'test.tied', text: '시험 결과: 고리를 걸어 둔(평소) 문은 latch-key 하나로 밖에서 열린다.' },
      ],
      actions: [
        { label: '가죽 고리를 다시 걸어 본다', if: '!loop.tied', set: 'loop.tied', say: '가죽 고리를 빗장 손잡이에 감아 뒤로 당겨 묶었다. 큰 자물쇠의 빗장이 쑥 들어간다.' },
        { label: '고리를 풀어 아침 그대로 둔다', if: 'loop.tied', unset: 'loop.tied', say: '고리를 풀자 빗장이 스프링 힘으로 튀어나와 받이에 들어갔다.' },
        { label: '빗장을 질러 본다', if: '!try.bolt', set: 'try.bolt', say: '위아래 빗장을 질렀다. 안에서만 손이 닿는다.' },
        { label: '빗장을 도로 뺀다', if: 'try.bolt', unset: 'try.bolt', say: '빗장을 도로 뺐다. 처음 그대로다.' },
        { label: '체인을 걸어 본다', if: '!try.chain', set: 'try.chain', say: '체인을 걸쇠 홈에 걸었다. 바깥에는 이것을 벗길 데가 없다.' },
        { label: '체인을 도로 벗긴다', if: 'try.chain', unset: 'try.chain', say: '체인을 벗겼다. 처음 그대로다.' },
        { label: '밖으로 나가 문을 닫고 latch-key로 열어 본다', if: 'has:latchkey&!loop.tied&!try.bolt&!try.chain', set: 'test.locked', say: '안개 속으로 나가 문을 닫았다. latch-key를 꽂아 돌리자 걸쇠는 철컥 열렸다. 그런데 문은 한 치도 밀리지 않는다. 큰 자물쇠가 버틴다. 이모가 안에서 손잡이를 돌려 열어 주었다. "거 봐라, 밖에선 아무도 못 들어와."' },
        { label: '밖으로 나가 문을 닫고 latch-key로 열어 본다', if: 'has:latchkey&loop.tied&!try.bolt&!try.chain', set: 'test.tied', say: '고리를 걸어 둔 채 밖에서 latch-key를 돌리니 문이 스르르 열렸다. 평소엔 하숙인 누구나 이렇게 들어온다.' },
        { label: '밖으로 나가 본다', if: 'try.bolt|try.chain', say: '빗장이나 체인이 걸려 있어 문이 열리지 않는다. 안에서 풀어야만 나갈 수 있다.' },
      ] },
    { model: 'floor-patch', at: [0.9, 0.7], opts: { kind: 'oilcloth' }, deco: true },
    { model: 'floor-patch', at: [0.9, 1.7], opts: { kind: 'oilcloth' }, deco: true },
    { model: 'floor-patch', at: [0.9, 2.7], opts: { kind: 'oilcloth' }, deco: true },

    // ── 오른벽: 앞방·옷걸이·가스등·뒷방 ──
    { id: 'mortdoor', model: 'panel-door', at: [1.8, 1.38], rot: -90, state: { open: 'mort.open' }, name: '모틀레이크 씨 방(1층 앞방) 문',
      look: '현관에서 몇 걸음 안쪽의 앞방 문. 잠겨 있지 않다.',
      looks: [{ if: 'mort.open', text: '촛불로 비춰 보니 방은 비었고 차갑다. 침대 이불은 정돈된 그대로인데 그 위에 사람이 옷을 입은 채 누웠다 일어난 자국이 깊게 남았다. 첫 기차를 놓칠까 봐 잠깐 눈만 붙인 것이다. 장화도 모자도 목도리도 없다. 길 쪽 창 둘은 안에서 빗장이 걸려 있다.' }],
      actions: [{ label: '문을 열고 촛불로 비춰 본다', if: '!mort.open', set: 'mort.open', say: '"모틀레이크 씨?" 대답이 없다. 문을 밀자 찬 공기가 얼굴에 닿는다.' }] },
    { id: 'pegs', model: 'hall-pegs', at: [1.8, 2.6], rot: -90, name: '복도 옷걸이',
      look: '나무못 넷에 이모의 회색 숄과 갈색 보닛. 셋째 못에 이모의 열쇠 꾸러미가 걸려 있다 — 그중 묵직한 큰 열쇠가 <b>큰 자물쇠 열쇠, 이 집에 하나뿐</b>이다. 이모는 이 열쇠를 집 밖으로 가지고 나간 적이 없다.<br><br>넷째 못(모틀레이크 씨 것)은 비었다. 모자도 목도리도 없다. 옷걸이 밑 구석에는 콘스턴트 씨의 우산이 아직 젖은 채 기대어 있다. 어젯밤 10시쯤 안개 속에서 들어오며 세워 둔 그대로, 다시 들고 나간 흔적이 없다.' },
    { id: 'latchkey', model: 'latch-key', at: [1.74, 2.35], y: 1.62, rot: -90, take: 'latchkey', name: '못에 걸린 latch-key',
      look: '이모의 여벌 latch-key가 못에 걸려 있다.' },
    { model: 'gas-bracket', at: [1.8, 3.3], rot: -90, opts: { globe: false }, deco: true },
    { id: 'auntdoor', model: 'panel-door', at: [1.8, 4.58], rot: -90, name: '1층 뒷방(이모와 내 방) 문',
      look: '이모와 내가 쓰는 뒷방. 모틀레이크 씨 방과 벽 하나를 맞대고 있다. 오늘 아침 이모가 나를 흔들어 깨울 때까지 우리 둘 다 이 방에서 잤다. 방문은 이 복도로만 나 있다. 이 집은 가난한 사람들을 위해 지어서 방끼리 통하는 문이 하나도 없다.' },
    { id: 'kdoor', model: 'panel-door', at: [1.28, 7.75], rot: 180, name: '부엌 문',
      look: '방금 나온 부엌. 부엌 뒷문은 이모가 어젯밤 안에서 지른 빗장이 그대로 걸려 있었다. 밤사이 뒷마당 쪽으로 드나든 사람은 없다.' },

    // ── 계단(결론을 적는 곳) ──
    { id: 'stairs', model: 'staircase', at: [0.4, 4.93], rot: 180, opts: { rail: 'left' }, name: '2층으로 오르는 계단',
      look: '좁고 가파른 전나무 계단이 복도에서 곧장 뒤쪽으로 올라간다. 위는 캄캄하다. 2층은 두 방 다 콘스턴트 씨가 쓴다.',
      looks: [{ if: 'door4_open', text: '수첩에 적었다. 4시 25분 뒤 이 집에는 밖에서 아무도 들어올 수 없었다. 이제 콘스턴트 씨를 깨우러 올라가자.' }],
      lock: {
        id: 'door4', log: '현관문의 잠금 넷을 만져 보고 latch-key로 시험했다. 모틀레이크 씨는 4시 25분 무렵 현관으로 나가며 고리를 풀었고, 그 뒤로는 latch-key로도 열리지 않는다. 뒷문은 안에서 빗장이 걸려 있었으니 외부인은 들어올 수 없었고, 집 안에는 이모와 나와 2층의 콘스턴트 씨뿐이었다.', type: 'choice', button: '수첩에 적는다',
        labels: ['밖에서 열 방법', '모틀레이크가 나간 문', '4시 25분 뒤 집 안'],
        slotOptions: [['latch-key', '큰 열쇠', '없음'], ['현관', '부엌 뒷문', '안 나감'], ['이모와 나', '+콘스턴트', '+모틀레이크까지']],
        answer: ['없음', '현관', '+콘스턴트'], maxTries: 3,
        prompt: '계단 첫 단에 촛불을 내려놓고 수첩을 편다. 모틀레이크 씨가 나간 4시 25분 무렵부터 지금까지,<br>① 그동안 바깥에 있던 누군가가 이 현관을 <b>밖에서 열 방법</b>은?(그 열쇠가 그때 어디 있었는지도 따질 것) ② 모틀레이크 씨가 <b>나간 문</b>은? ③ 그 뒤 <b>집 안에 있던 사람</b>은?<br><small>칸을 누르면 보기가 바뀐다.</small>',
        then: { set: 'concluded', say: '외부인은 latch-key로도 들어올 수 없었다. 집 안에는 이모와 나, 그리고 2층의 콘스턴트 씨뿐.' },
      },
      actions: [{ label: '촛불을 들고 2층으로 올라간다', if: 'concluded', solve: true, say: '계단이 발밑에서 삐걱거린다. 이모가 바짝 따라붙는다.' }] },

    // ── 사람 ──
    { id: 'aunt', model: 'common:person', at: [0.5, 7.2], rot: 90, opts: { top: 'coat', topColor: '#7e7c74', bottom: 'skirt', bottomColor: '#3a3430', hair: 'long', hairColor: '#6f6a64', scarf: true, height: 1.74 }, name: '이모',
      look: '이모가 숄을 여미며 현관 쪽을 흘겨본다. "모틀레이크 씨는 4시 반 좀 못 돼서 나갔어. 문 닫히는 소리에 깨서 누워 있는데 세인트 던스턴이 반을 쳤거든. 큰 열쇠? 그건 늘 저 못에 걸려 있지. 내가 그걸 들고 나갈 일이 뭐 있니."' },
  ],
  solution: '없음 / 현관 / +콘스턴트. 모틀레이크 씨는 4시 25분 무렵 현관으로 나가며 고리를 풀었다. 그 뒤로는 latch-key로도 열리지 않고 하나뿐인 큰 열쇠는 집 안 못에 걸려 있다. 부엌 뒷문은 안에서 빗장이 걸렸고 그의 방은 비었다. 어젯밤 들어온 콘스턴트 씨의 우산은 젖은 채 그대로다. 집 안에는 이모, 나, 콘스턴트 씨 셋.',
  hints: [
    '현관문을 조사해 고리·빗장·체인을 직접 만져 보세요. 옷걸이에서 latch-key를 가져가 손에 든 채 현관문을 조사하면 밖에서 열어 볼 수 있습니다. 옷걸이, 모틀레이크 씨 방, 부엌 문도 살펴보세요.',
    '고리를 풀어 둔 문은 latch-key로 열리지 않습니다. 큰 자물쇠의 열쇠는 어디에 걸려 있나요? 부엌 뒷문의 빗장, 모틀레이크 씨 방의 침대와 빈 못, 젖은 우산을 함께 보세요.',
    '고리를 풀어 둔 문은 latch-key로 열리는지, 큰 자물쇠의 열쇠가 어디에 걸려 있는지, 부엌 뒷문과 모틀레이크 씨의 방, 젖은 우산이 각각 무엇을 말하는지 이어 보세요. 모틀레이크 씨가 나간 문과 4시 25분 뒤 집 안에 있던 사람이 누구인지는 그 근거에서 나옵니다.',
  ],
  fragment: {
    title: '고리 하나',
    text: '모틀레이크 씨는 겁 많은 이모를 생각해 새벽에 나가면서 가죽 고리를 풀어 두었다. 그 순간부터 이 집 현관은 안에서만 열리는 문이 되었다. latch-key를 가진 하숙인도, 안개 속을 지나던 누구도 들어올 수 없다.<br><br>4시 25분 무렵부터 이 집 안에는 세 사람뿐이었다. 뒷방에서 잠든 이모와 나, 그리고 2층의 콘스턴트 씨.<br><br>계단을 오르는데 이모가 내 소매를 붙잡았다. "얘, 위가 왜 이렇게 조용하니."',
  },
});
