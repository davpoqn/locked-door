// 〈장례 기관차〉 방 11: H駅 待合室(1934년 3월 18일 아침 6시 5분) — 역 시계·발차 시각표·着發 칠판·운전 시각표 카드로 陸橋 밑을 지난 열차를 가린다(선택 1칸).
// 근거: design/puzzles/15-tomurai.md 「방 11」, design/themes/15-tomurai.md 「방 11」, 원작 K·G·C. 검사: tools/puzzles/15-tomurai/room11.py
// 역 시계는 원작의 6:24(B駅에서 탄 旅客列車) 대신 6:05로 둔다(자동차로 먼저 왔다 — 설계서 「원작에서 바꾼 점」).
G.registerRoom('15-tomurai', 11, {
  title: '대합실',
  place: 'H역 대합실',
  intro: '아침 6시 5분, H역 대합실. 개찰구 너머 구내 쪽으로 역무원들이 뛰어간다.',
  view: 'fp', stand: [3.4, 3.9], face: 'e',
  size: [9, 6], height: 3.6, cut: 's',
  floor: '#8f8a80', floorTile: 0.6, floorStyle: 'tile', wall: '#d8ceb4', skirting: 0x6a4529,
  mood: 'dusk',
  ambience: ['crowd', 'train', 'clock'],
  lights: [2.0, 4.5, 7.0].map((x) => ({ at: [x, 2.8, 3.0], color: '#ffe0a6', power: 0.8, range: 5 })),
  start: [3.4, 3.9],
  startItems: ['staffcard'],
  items: {
    staffcard: {
      name: '운전 시각표 카드', model: 'staff-timetable',
      look: '<div class="paper">상행 제824열차(화물)\nY 발 … B 5.10 통과 … H 착 5.30\nD50 444　오사다</div>',
    },
  },
  props: [
    { id: 'window', model: 'ticket-window', at: [9.0, 3.0], rot: -90, name: '매표 창구',
      look: '창구 안 칠판: ‘4.52 야간 착 이상 없음’ ‘5.48 하행 대기’. 매표원: "5시 35분에 육교 밑에서 사람이… 하는 보고가 와서 5시 48분 하행은 아직 홈에 세워 두었습니다. 어느 열차였는지는 아직."' },
    { id: 'table', model: 'station-timetable', at: [6.6, 0], rot: 0, name: '발차 시각표',
      look: '머리글 ‘발차 시각표’. 상행(N 방면) 4.52 야간 · 6.24 · 8.40 …, 하행(Y 방면) 5.48 · 7.30 …. 화물은 여객 시각표에 없다.' },
    { id: 'clock', model: 'station-clock', at: [4.5, 6.0], rot: 180, opts: { time: '06:05' }, name: '역 시계', look: '개찰구 위의 둥근 시계. 6시 5분.' },
    { id: 'gate', model: 'ticket-gate', at: [4.5, 5.75], rot: 0, name: '개찰구',
      look: '구내로 나가는 개찰구. 역무원이 손짓한다. "조역님, 육교 쪽입니다."',
      lock: {
        need: { seen: ['window'], say: '시각표대로 운행했는지 매표 창구에 들어온 소식과 견줘 보자.' },
        todo: '창구의 기록을 운전 시각표와 견줘 보자.',
        id: 'train', log: '역 시계와 발차 시각표, 도착·발차 칠판으로 따져 보았다. 육교 밑을 지난 열차는 444호 화물뿐이다.', type: 'choice', labels: ['육교 밑을 지난 열차'],
        slotOptions: [['4.52 야간', '444호 화물', '5.48 하행', '6.24 여객']],
        answer: ['444호 화물'], maxTries: 2, button: '구내로 나간다',
        prompt: '오늘 새벽 육교 밑에서 사람을 친 <b>열차</b>는.<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { model: 'waiting-bench', at: [2.0, 1.2], rot: 0, deco: true },
    { model: 'waiting-bench', at: [2.0, 3.9], rot: 180, deco: true },
    { model: 'waiting-bench', at: [7.6, 4.4], rot: -90, deco: true },
    { model: 'daruma-stove', at: [4.5, 2.4], rot: 180, opts: { lit: true }, deco: true },
    ...[2.0, 4.5, 7.0].map((x) => ({ model: 'hanging-bulb', at: [x, 3.0], y: 2.8, rot: 0, opts: { lit: true, shade: true }, deco: true })),
    { id: 'ekiin', model: 'common:person', at: [5.7, 5.2], rot: 180, solid: false,
      opts: { top: 'jacket', topColor: '#22252e', bottom: 'pants', bottomColor: '#22252e', hat: 'kepi', hatColor: '#1e2230', height: 1.66 },
      name: '개찰구 역무원', look: '개찰 가위를 쥔 채 얼굴이 하얗다. "상행선입니다. 육교 바로 밑."' },
  ],
  solution: '444호 화물. 4.52 야간은 ‘이상 없음’으로 들어왔고, 5.48 하행은 보고 때문에 홈에 서 있으며, 6.24는 아직 오지 않았다(6:05). 그 사이 상행선으로 육교 밑을 지나 5.30에 닿은 것은 444호뿐이다.',
  hints: [
    '역 시계, 벽의 발차 시각표, 매표 창구의 칠판과 매표원의 말, 가방의 운전 시각표 카드(방 1)를 보세요.',
    '보고가 온 것은 5시 35분입니다. 그 전에 육교 밑을 지난 열차 가운데 아무 일 없이 들어온 것, 아직 떠나지 않은 것, 아직 오지 않은 것을 지우세요.',
    '보고가 온 5시 35분 전에 육교 밑을 지나간 열차를 시각표에서 모두 뽑고, 아무 일 없이 들어온 것·아직 떠나지 않은 것·아직 오지 않은 것을 지우세요. 남은 열차의 방향이 사고가 난 선로와 맞는지 확인하세요.',
  ],
  fragment: {
    title: '개찰구 너머',
    text: '구내는 날이 훤히 밝았다. 화물 홈 쪽에서 두 사람이 기관고로 걸어온다. 오사다와 스기모토다. 가타야마는 걸음을 멈춘다. 스기모토의 얼굴을 먼저 본다.',
  },
});
