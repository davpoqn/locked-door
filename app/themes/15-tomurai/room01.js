// 〈장례 기관차〉 방 1: H駅 화물 홈과 444호 운전실(1934년 2월 11일 05:30) — 杉本의 신호를 보고, 새 화환을 내릴 날을 乗務日誌에 적는다(숫자 4칸 0331).
// 근거: design/puzzles/15-tomurai.md 「방 1」, design/themes/15-tomurai.md 「방 1」, 원작 B·C. 검사: tools/puzzles/15-tomurai/room01.py
// 되돌아가기 자리(2장 ← 1장): 방 3의 藁縄 끄트머리(ropepost·ropenail·ropes)를 들고 오면 444호 前頭 연결기 틈의 짚 부스러기(straw)가 보인다 → 방 3 里程標.
// 화물 홈(높이 1.52 m)은 올라설 수 없으므로 홈 반대편(기관수 쪽, 북) 선로 옆 땅을 걷는다. 선로를 남쪽으로 옮겨 설계서 배치를 2 m 내렸다.
G.registerRoom('15-tomurai', 1, {
  title: '화물 홈과 운전실',
  place: 'H역 화물 홈',
  intro: '1934년 2월 11일 새벽 5시 30분, 서리 낀 H역 화물 홈에 444호가 닿는다. 조수 스기모토가 담배를 물고 바퀴를 보러 내려가려 한다.',
  view: 'top', outdoor: true,
  size: [26, 11.2], cut: 'n', zoom: 0.215,
  floor: '#5f5a52', floorStyle: 'gravel',
  mood: 'night',
  ambience: ['train', 'wind', 'steam'],
  lights: [
    { at: [4.5, 4.6, 6.5], color: '#ffe0a6', power: 1.4, range: 7 },
    { at: [13.0, 4.6, 6.5], color: '#ffe0a6', power: 1.4, range: 7 },
    { at: [21.5, 4.6, 6.5], color: '#ffe0a6', power: 1.4, range: 7 },
    { at: [11.4, 2.6, 4.5], color: '#ff8a2a', power: 1.6, range: 4, if: 'fire' },
    { at: [14.3, 1.0, 2.3], color: '#fff0c8', power: 0.8, range: 3 },
  ],
  start: [9.25, 1.6],
  items: {
    oilcan: { name: '기름통', model: 'oil-can', look: '긴 주둥이의 기름통. 스기모토가 바퀴를 볼 때 들고 내려가는 것이다.' },
    staffcard: {
      name: '운전 시각표 카드', model: 'staff-timetable',
      look: '<div class="paper">상행 제824열차(화물)\nY 발 … B 5.10 통과 … H 착 5.30\nD50 444　오사다</div>',
    },
    straw: { name: '짚 부스러기', icon: '🌾', look: '444호 앞머리 연결기 틈에서 집어낸 짚 부스러기. 꼬인 결이 그대로 남았다. 끊긴 새끼의 한 토막이다.' },
  },
  props: [
    ...[3, 8, 13, 18, 23].map((x) => ({ model: 'track-straight', at: [x, 4.5], rot: 0, opts: { frost: true }, solid: false, deco: true })),
    ...[3, 8, 13, 18, 23].map((x) => ({ model: 'freight-platform', at: [x, 8.6], rot: 0, deco: true })),
    ...[3, 8, 13, 18, 23].map((x) => ({ model: 'freight-shed', at: [x, 8.85], y: 1.52, rot: 0, opts: { lamp: true, open: x === 13 }, deco: true })),
    { model: 'cargo-stack', at: [6.5, 7.6], y: 1.52, rot: 0, deco: true },
    { model: 'cargo-stack', at: [19.5, 7.8], y: 1.52, rot: 180, deco: true },
    ...[4.5, 13.0, 21.5].map((x) => ({ model: 'platform-lamp', at: [x, 6.5], y: 1.52, rot: 180, deco: true })),
    { id: 'tender', model: 'd50-tender', at: [5.95, 4.5], y: 0.424, rot: 0, name: '탄수차', look: '석탄이 반쯤 남은 탄수차. 물이 넘쳐 서리 위로 김이 오른다.' },
    { id: 'loco', model: 'd50-loco', at: [16.15, 4.5], y: 0.424, rot: 0, opts: { lit: true, steam: true }, name: 'D50 444호',
      look: '검게 그을린 큰 몸. 맷돌 같은 동륜 넷, 서리보다 흰 배기 증기. 운전실 옆판에 ‘D50 444’.',
      looks: [{ if: 'has:ropepost&!got_straw|has:ropenail&!got_straw|has:ropes&!got_straw', text: '전조등 아래 앞머리 연결기 틈에 누런 것이 끼어 있다. 손에 든 새끼와 같은 빛이다.' }],
      actions: [{ label: '앞머리 연결기 틈을 들여다본다', if: 'has:ropepost&!got_straw|has:ropenail&!got_straw|has:ropes&!got_straw', give: 'straw', say: '연결기 틈에서 짚 부스러기를 집어냈다. 커브의 새끼와 꼬인 결이 같다. 기관차가 지나며 새끼를 끊은 것이다.' }] },
    { id: 'backhead', model: 'd50-backhead', at: [11.75, 4.5], y: 1.924, rot: -90, state: { open: 'fire' }, opts: { watch: true }, name: '화실 후판',
      look: '압력계 12.5. 시계 걸이에 오사다의 회중시계가 걸렸다. 유리에 7시 자리에서 가운데로 비스듬한 흠집.',
      actions: [{ label: '화구 문을 연다', if: '!fire', set: 'fire', say: '화구 문을 열자 붉은 불빛이 쏟아졌다. 스기모토가 허리를 굽혀 골든 배트 담배에 불을 붙인다.' }] },
    { id: 'card', model: 'staff-timetable', at: [11.7, 3.01], y: 2.18, rot: 228, opts: { clipped: true }, take: 'staffcard', name: '운전 시각표 카드', look: '후판 옆에 끼운 셀룰로이드 카드. 그을음 손자국이 났다.' },
    { id: 'can', model: 'oil-can', at: [10.6, 3.6], y: 1.924, rot: 30, take: 'oilcan', name: '기름통', look: '운전실 바닥의 기름통. 스기모토는 이것을 들고 바퀴를 보러 내려간다.' },
    { id: 'gloves', model: 'cap-gloves', at: [11.1, 5.3], y: 2.57, rot: 0, if: 'signal', name: '스기모토의 모자와 장갑', look: '그을린 감색 제모와 기름에 전 면장갑. 방금 스기모토가 말없이 벗어 놓았다.' },
    { id: 'log0', model: 'run-log', at: [11.1, 3.45], y: 2.57, rot: 90, if: '!signal', opts: { upto: '02-11' }, name: '승무 일지',
      look: '오늘 줄이 반쯤 적혔다. ‘쇼와 9년 2월 11일 상행 화물 D50 444 H 착 5.30’. 화환 칸은 비어 있다.' },
    { id: 'log', model: 'run-log', at: [11.1, 3.45], y: 2.57, rot: 90, if: 'signal', opts: { upto: '02-11' }, name: '승무 일지',
      look: `<div class="paper">쇼와 9년 2월 11일　상행 화물　D50 444
기관수 오사다 센조　조수 스기모토 후쿠타로　H 착 5.30
<b>화환　단 날 2월 11일　내릴 날 __월 __일</b>
───
(뒷장, 지난해) 쇼와 8년 11월 20일　인명 사고
화환　단 날 11월 20일　내릴 날 1월 7일
───
(표지 안쪽 인쇄 달력, 달마다 마지막 날) 쇼와 9년　1월 31일 · 2월 28일 · 3월 31일 · 4월 30일</div>`,
      lock: {
        id: 'down', log: '지난 화환은 단 날부터 셌다. 2월 11일에 달면 이달 말이 열여드레째다. 3월 31일에 내린다.', type: 'digits', labels: ['월', '월', '일', '일'], answer: '0331', maxTries: 4, button: '화환 칸을 적는다',
        prompt: '“조역 양반, 이번 화환은 언제 내리오?” 예전 꼬리표를 보고 마흔아흐레를 세자. 월과 일을 두 자리씩 적는다.',
      } },
    { id: 'sugimoto', model: 'common:person', at: [11.4, 2.3], rot: 180, solid: false,
      opts: { top: 'jacket', topColor: '#1f2330', bottom: 'pants', bottomColor: '#1f2330', hat: 'cap', hatColor: '#1f2330', hair: 'short', height: 1.58 },
      name: '조수 스기모토',
      look: '서른이 안 된 작고 마른 사내. 코밑에 오사센의 수염처럼 그을음이 붙었다.',
      looks: [
        { if: 'fire&!signal', text: '화구 불로 붙인 담배를 물고 콧노래를 부른다. 손이 비었다. 기름통이 없으면 바퀴를 보러 내려가지 않는다.' },
        { if: 'signal', text: '모자와 장갑을 벗은 스기모토가 손등에 입김을 불어 코밑 그을음을 닦는다. 아무 말도 하지 않는다.' },
      ],
      use: { oilcan: { set: 'signal', consume: true, say: '스기모토가 기름통을 받아 쇠사다리를 내려갔다. 바퀴를 한 바퀴 돌아보고는 말없이 돌아와 모자와 장갑을 벗고, 손등으로 코밑 그을음을 닦았다.' } } },
    { id: 'osada', model: 'common:person', at: [10.5, 3.7], y: 1.924, rot: 180, solid: false,
      opts: { top: 'jacket', topColor: '#1f2330', bottom: 'pants', bottomColor: '#1f2330', hat: 'cap', hatColor: '#1f2330', hair: 'short', height: 1.8 },
      name: '기관수 오사다(오사센)',
      look: '서른일곱, 나이보다 젊어 보이는 덩치 큰 사내. 코밑에 짧은 콧수염.',
      looks: [{ if: 'signal', text: '오사다가 운전실 천장의 빈 화환 막대를 올려다본다. "또인가." 승무 일지를 펴서 화환 칸을 가리킨다.' }] },
    { id: 'bar', model: 'golden-bat', at: [11.0, 5.4], y: 1.924, rot: 0, opts: { lit: true }, if: 'fire', deco: true },
    { id: 'yakuin', model: 'common:person', at: [14.2, 2.2], rot: 180, solid: false,
      opts: { top: 'coat', topColor: '#2a2e3a', bottom: 'pants', bottomColor: '#22252e', hat: 'kepi', hatColor: '#22252e', height: 1.68 },
      name: '역 조역', look: '손등불을 들고 열차를 따라 걷는 역 조역. "화물 하역 시작! 444호는 떼어 기관고로."' },
    { model: 'hand-lantern', at: [14.55, 2.1], y: 0.85, rot: 180, opts: { lit: true }, deco: true },
    { id: 'frost', model: 'grass-verge', at: [3.0, 1.0], rot: 0, opts: { frost: true }, name: '서리 낀 풀', look: '하얗게 언 풀. 서리가 몹시 내린 어느 아침 — 숨이 하얗다.' },
  ],
  solution: '0331. 단 날을 첫날로 쳐서 49일째에 내린다(11/20 → 1/7). 2월 11일이 1일째이면 2월 28일이 18일째, 3월 31일이 49일째다.',
  hints: [
    '운전실의 후판(화구 문), 바닥의 기름통, 스기모토를 차례로 보세요. 스기모토는 빈손으로는 바퀴를 보러 내려가지 않습니다.',
    '스기모토의 신호 뒤에 승무 일지가 열립니다. 뒷장의 지난해 줄은 11월 20일에 달아 1월 7일에 내렸습니다. 단 날을 며칠째로 셌는지, 그리고 표지 안쪽 달력의 2월 날수를 보세요.',
    '단 날을 첫날로 세는 방식을 지난해 줄(11/20에서 1/7)로 확인하고, 올해 단 날인 2월 11일에서 같은 일수만큼 세세요. 표지 안쪽 달력의 2월 날수를 넣어 월과 일을 두 자리씩 적으세요.',
  ],
  fragment: {
    brief: '조수는 코밑 그을음을 닦았다. 오사다는 화환 막대를 보았다. 사람을 쳤을 때 하던 일이다. 바퀴엔 무엇이 남았을까?',
    title: '전차대로',
    text: '교대 기관차가 화물을 끌고 떠나자 444호는 홀로 기관고 쪽으로 기어간다. 스기모토가 타월에 싸구려 향수를 뿌려 입을 가린다. "재 구덩이 청소입니다, 조역님." 오사다는 말없이 빈 화환 막대를 올려다본다.',
  },
});
