// 〈흑사관〉 방 7: 고대 시계실 — 真斎의 잠금 기록을 휘장과 역순 규칙으로 바꿔 문자반을 열고(선택형 3칸), 안에서 문을 연 장치와 끈의 주인을 가린다(선택형 3칸).
// 방 2의 등 실험($kokkyo)을 했으면 옻칠 철문에 테레즈 얼굴이 뜬다(기대는 단서).
// 근거: design/puzzles/13-kokushikan.md 「방 7」, design/themes/13-kokushikan.md 「방 7」, 원작 一-一·四-一·四-二·七-二.
// 검사: tools/puzzles/13-kokushikan/room07.py
G.registerRoom('13-kokushikan', 7, {
  title: '고대 시계실',
  place: '고대 시계실',
  intro: '대계단을 다 오른 정면, 철책문과 몇 단의 돌계단 너머에 옻칠한 검은 강철문이 거울처럼 서 있다. 오른쪽 손잡이 아래 쇠함 속에 문자반이 있다.',
  size: [7.2, 10.6], height: 4.2, view: 'top',
  floor: '#8a8680', floorTile: 0.9, floorStyle: 'tile', wall: '#8a8680', skirting: 0x2e2c2a,
  mood: 'night',
  ambience: ['clock', 'wind'],
  lights: [{ at: [3.6, 2.4, 0.6], color: '#ffd8a0', power: 0.9, range: 4 }, { at: [3.6, 3.6, 6.0], color: '#d8e0f0', power: 0.9, range: 7, if: 'opened' }],
  start: [1.4, 0.8],
  startItems: ['shinsai', 'boxkey'],
  partitions: [{ from: [0, 1.6], to: [7.2, 1.6], gaps: [[2.6, 4.6]], h: 2.6 }],
  items: {
    shinsai: { name: '신사이의 순회 수첩', icon: '📒',
      look: `<div class="paper">1월 27일 오후 8시 10분, 고대 시계실 잠금.
왼쪽으로 — 엘리자베스
오른쪽으로 — 헨리 8세
왼쪽으로 — 북동
(신사이: "이 늙은이는 밤마다 똑같이 잠그오. 여는 법? 그건 문자반에 새겨져 있소.")</div>` },
    boxkey: { name: '쇠함 열쇠', icon: '🗝️', look: '신사이가 마지못해 내준 작은 열쇠. 철문 오른쪽 손잡이 아래 쇠함을 연다.' },
  },
  props: [
    // ── 전실 ──
    { model: 'iron-grille-gate', at: [3.6, 0], rot: 0, opts: { open: 1 }, deco: true },
    { model: 'vault-stone-steps', at: [3.6, 0.85], rot: 0, solid: false, deco: true },
    { id: 'steel', model: 'lacquer-steel-door', at: [3.6, 1.6], rot: 180, state: { open: 'opened', boxOpen: 'box', face: '$kokkyo&!opened' }, name: '옻칠 강철문',
      look: '검은 옻칠이 거울처럼 손전등 빛을 되비춘다. 오른쪽 손잡이 아래 작은 쇠함, 열쇠로 연다.',
      looks: [{ if: '$kokkyo&!opened', text: '옻칠 위에 희끄무레한 여자 얼굴이 떠 있다. 아래층 ‘해부도’의 흰 띠가 비친 테레즈. 어젯밤 이 문으로 오려던 사람은 이 얼굴을 막으려 갑옷을 올렸다.' }],
      use: { boxkey: { set: 'box', say: '쇠함 뚜껑이 열리고 놋쇠 문자반이 드러났다.' } } },
    { id: 'dial', model: 'compass-dial', at: [4.15, 1.48], y: 1.0, rot: 180, if: 'box', name: '나침반식 문자반',
      look: '둘레에 32방위. 동서남북 자리엔 글자 대신 근위 용기병의 휘장이 새겨졌다 — 북 헨리 5세, 동 헨리 6세, 남 헨리 8세, 서 엘리자베스 여왕. 손잡이에 "the Right Hon\'ble. JOHN Lord CHURCHIL" 흉상. 테두리 각인: ‘닫을 때의 끝이 열 때의 처음’. 열 때는 오른쪽부터.',
      lock: {
        id: 'compass', log: '잠글 때는 서쪽에서 남쪽을 거쳐 북동쪽으로 갔다. 거꾸로 돌아오니 북동, 남, 서다.', type: 'choice', labels: ['오른쪽으로', '왼쪽으로', '오른쪽으로'], button: '문자반을 돌린다',
        options: ['북', '북동', '동', '남동', '남', '남서', '서', '북서'], answer: ['북동', '남', '서'], maxTries: 3,
        prompt: '수첩은 잠그던 순서다. 각인이 가리키는 출발점부터 휘장을 방위로 바꿔 오른쪽, 왼쪽, 오른쪽 차례로 기록하자.',
        then: { set: 'opened', say: '세 번째에 안에서 무거운 빗장이 물러나는 소리. 강철문이 바깥으로 열리고, 수십 개의 초침 소리가 쏟아져 나왔다.' },
      } },

    // ── 시계실 ──
    { id: 'dollclock', model: 'doll-clock', at: [3.6, 6.0], rot: 0, state: { open: 'dcopen', strike: 'struck' }, if: 'opened', name: '인형 시계',
      look: '상감 기둥 위 황동 탑. 문자반은 없고, 꼭대기 종을 사이에 두고 남녀 동자가 마주 섰다. 정각마다 오르골 미뉴에트 끝에 번갈아 종을 친다.',
      looks: [{ if: 'dcopen', text: '옆구리 양문 안: 위 칸 오르골의 가시 원통 하나가 시보 장치에서 한 번 빠졌다 다시 걸린 자국. 가시 하나에 보라색 꼰 비단 끈이 묶였고, 끈은 바닥을 기어 철문 안쪽 문자반 기계의 장식 돌기에 감겼다. 문 안쪽에 새긴 글: 오른쪽 동자의 한 팔은 사비에르 성인의 성유물함이라 한다. 안쪽엔 손잡이도 열쇠구멍도 없다.' }],
      actions: [
        { label: '옆구리 양문을 연다', if: '!dcopen', set: 'dcopen', say: '양문이 열리자 오르골과 기계실이 보였다.' },
        { label: '시보 바늘을 정각으로 돌려 본다', if: 'dcopen', set: 'struck', say: '미뉴에트가 끝나자 원통이 거꾸로 돌기 시작했다. 끈이 가시에서 가시로 옮겨 걸리며 문자반 돌기를 오른쪽, 왼쪽, 오른쪽으로 당긴다 — 잠글 때 기록된 그대로 거꾸로. 오른쪽 동자가 팔을 들어 종을 친 순간, 철문 빗장이 덜컥 물러났다.' },
      ] },
    ...[[0.35, 2.6, 90], [0.35, 5.6, 90], [0.35, 8.6, 90], [6.85, 2.6, -90], [6.85, 5.6, -90], [6.85, 8.6, -90]].map(([x, z, r], i) => ({ model: 'long-pendulum-clock', at: [x, z], rot: r, opts: { swing: (i % 2 ? -0.12 : 0.1) }, deco: true, if: 'opened' })),
    { model: 'clock-vitrine', at: [0.45, 4.1], rot: 90, deco: true, if: 'opened' },
    { model: 'clock-vitrine', at: [6.75, 7.1], rot: -90, deco: true, if: 'opened' },
    { id: 'chest', model: 'long-chest', at: [3.6, 10.0], rot: 180, if: 'opened', name: '긴 궤',
      look: '긴 궤 위에 담요가 반듯하게 개켜져 몸을 감쌌던 모양 그대로다. 포수클로랄의 단내. 누가 그녀를 감싸 주었나, 스스로 감았나.' },
    { id: 'tsutako', model: 'common:person', at: [5.4, 9.5], rot: -150, if: 'opened',
      opts: { top: 'coat', topColor: '#4a3a5a', bottom: 'skirt', bottomColor: '#3a2e44', hair: 'bun', hairColor: '#2a2422', height: 1.63 },
      name: '오시카네 쓰타코',
      look: '긴 궤 위에서 담요에 싸여 잠들어 있다가 옷코쓰가 깨웠다. "아무것도 기억나지 않아요." 연보라 하오리의 앞섶이 벌어져 있다 — 하오리 끈이 없다. 한쪽 눈이 흐리다.' },
    { id: 'hazekura', model: 'common:person', at: [1.6, 4.0], rot: 60, if: 'opened',
      opts: { top: 'coat', topColor: '#3a3634', bottom: 'pants', bottomColor: '#2e2b2a', hat: 'bowler', hatColor: '#2a2624', glasses: true, height: 1.70 },
      name: '하제쿠라 검사',
      look: '"바깥에서 잠긴 방에 산 사람이 갇혀 있었다. 누가 가뒀나, 스스로 들어왔나." 구마시로: "이 성관에서 하오리를 입는 여자는 시즈코와 쓰타코 둘이오. 시즈코의 검은 하오리엔 검은 끈이 그대로 달렸더군."',
      lock: {
        id: 'clock', log: '동자가 종을 칠 때 오르골 원통이 거꾸로 돌았다. 시즈코의 끈은 그대로다. 보라색 하오리 끈을 잃은 이는 쓰타코다.', type: 'choice', labels: ['안에서 문을 연 것', '문이 열리는 때', '끈의 주인'], button: '수첩에 적는다',
        slotOptions: [['오르골 원통', '열쇠', '안의 사람의 손', '바람'], ['동자가 종을 칠 때', '자정', '해 뜰 때', '아무 때나'], ['오시카네 쓰타코', '신사이', '노부코', '시즈코']],
        answer: ['오르골 원통', '동자가 종을 칠 때', '오시카네 쓰타코'], maxTries: 3,
        prompt: '문 안쪽에는 손잡이가 없다. 끈을 따라 힘이 시작된 곳을 짚자. 어느 순간 움직였고 끈은 누구 옷에서 빠졌을까?',
      } },
  ],
  solution: '북동 · 남 · 서 / 오르골 원통 / 동자가 종을 칠 때 / 오시카네 쓰타코. 잠금은 왼쪽 엘리자베스(서) → 오른쪽 헨리 8세(남) → 왼쪽 북동이니, 열 때는 오른쪽 북동 → 왼쪽 남 → 오른쪽 서. 안쪽엔 손잡이도 열쇠구멍도 없고, 원통이 기록한 조작을 정각에 거꾸로 돌려 동자가 종을 칠 때 열립니다. 보라색 하오리 끈은 끈이 없어진 쓰타코의 것, 시즈코의 끈은 그대로입니다.',
  hints: [
    '신사이의 수첩은 잠글 때의 기록입니다. 쇠함을 열고 문자반의 휘장과 테두리 각인을 보세요.',
    '"닫을 때의 끝이 열 때의 처음"이니 잠글 때의 수첩을 뒤집어 읽고, 문자반의 휘장은 방위로 바꾸세요. 안에서 문이 열리는 방법은 인형 시계의 옆구리 양문을 열고 시보 바늘을 돌려 보세요. 끈의 빛깔과 하오리를 입은 사람을 맞대세요.',
    '열 때의 세 방향은 잠글 때의 순서를 거꾸로 하고 방향(오른쪽·왼쪽)을 반대로 읽은 것입니다. 안쪽에 손잡이도 열쇠구멍도 없으니 안에서 문을 연 것은 정각에 도는 기록 장치이고, 열리는 때는 동자의 동작과 맞습니다. 끈의 주인은 색과 하오리를 입은 사람, 끈이 그대로인 사람을 가려 정하세요.',
  ],
  fragment: {
    brief: '문 안에 손잡이는 없었다. 그러나 한 번 돌려 둔 장치가 제때 움직일 수 있었다. 사라진 끈 한 가닥이 그곳에 남았다.',
    title: '세 번째 예고장',
    text: '쓰타코는 스스로 이 방에 들어와 스스로 문을 잠갔다. 무엇을 위해서인지는 입을 다물었다.<br><br>1월 30일 아침, 내 앞으로 속달이 왔다. 각진 고딕 글씨 한 줄 — ‘Salamander soll glühen’. 불의 정령이여 타올라라. 오후 2시 40분, 며칠 만에 갠 하늘 아래 본관 정면 2층 무구실에서 비명이 울렸다.',
  },
});
