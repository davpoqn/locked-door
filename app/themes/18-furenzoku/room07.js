// 〈불연속〉 방 7: 화장터 → 間道 → 三輪神社 뒤(7월 19일 아침) — 巨勢의 구간 표와 덤불 속 間道로 '신사에 들러 1등으로 돌아오는 길'을 셈하고(숫자 2칸), 쏟아진 핸드백과 千草의 수첩으로 3장 결론을 말한다(선택 3칸).
// 근거: design/puzzles/18-furenzoku.md 「방 7」, design/themes/18-furenzoku.md 「방 7」·0절 수위, 원작 九·十一(6시 6분 출발, 大八車, ピカ一 1등, 루주 → 짓밟힌 풀 → 핸드백 → 뿌리 그늘, 쪽지가 없음), 十二(스톱워치, 폭 1尺 間道), 二十五·二十六(千草는 냄비 곁을 본 목격자). 검사: tools/puzzles/18-furenzoku/room07.py
// 되돌아가기: 결론 자물쇠는 방 4의 sightline 이 있어야 나온다(3장 ← 2장). chigusa-techo(千草의 수첩)는 게임 추가.
// 공간 압축: 설계서 7-A·7-B·7-C 세 구역을 16×16 한 장면에 붙였다(서쪽 화장터 가장자리, 가운데 골짜기와 間道 들머리, 동쪽 三輪神社 뒤). 구간 시간은 게임 설정(원작: 보통 40~45분, 間道로 10~15분 단축).
// 수위: 시신 없음. 큰 나무 뿌리 그늘은 빈자리, 증거품은 경찰이 거두어 갔다.
G.registerRoom('18-furenzoku', 7, {
  title: '화장터 가는 길',
  place: '미와산 기슭',
  intro: '화장터에서 저택으로 돌아오는 산길, 미와 신사 뒤 밀림에 경찰이 줄을 쳤다. 짓밟힌 조릿대 앞에 루주 하나가 떨어져 있다.',
  view: 'top', outdoor: true,
  size: [16, 16], cut: 's',
  floor: '#5d4a37', floorStyle: 'earth',
  mood: 'day',
  ambience: ['wind', 'insects'],
  start: [4.5, 14.6],
  items: {
    stopwatch: {
      name: '고세의 구간 표', model: 'stopwatch',
      look: `<div class="paper">고세 — 스톱워치, 보통 걸음
화장터 → 골짜기 위            10분
골짜기 위 → 미와산 갈림길     10분
갈림길 → 뒷문                 24분 (합계 44분)
갈림길 → 미와 신사 (곁길)     15분
미와 신사 → 뒷문 (숲길)       18분
피카이치의 출발 기록　손목시계 6시 6분
도착 때 나란히 본 두 시계
　뻐꾸기시계 6시 46분
　손목시계 6시 50분</div>`,
    },
    'chigusa-techo': {
      name: '지구사의 수첩', icon: '📒',
      look: '<div class="paper">7월 16일  주방 소바 구경. 구렁이 소동 — 모두 창으로 우르르. 나는 안 갔다. 뱀 따위.\n(작업대 동쪽 끝에 ×, 화살표가 방 건너 문 가까운 구석을 가리킨다)\n7월 18일  우쓰미 씨한테서 편지. 6시 반.</div>쏟아진 핸드백에서 나온 작은 수첩. 쪽지는 없었다.',
    },
  },
  props: [
    { id: 'pyre', model: 'pyre-stack', at: [2.4, 3.0], rot: 0, opts: { burnt: true }, name: '화장터 장작더미', look: '밤새 탄 재와 숯 토막. 화장터지기가 아직 지키고 있다.' },
    { model: 'onbo-hut', at: [1.6, 7.2], rot: 60, deco: true },
    { id: 'cart', model: 'daihachi-guruma', at: [4.2, 11.4], rot: -30, name: '짐수레', look: '관을 싣고 갔던 빈 수레. 돌아올 땐 우쓰미를 태우고 셋이 밀고 끌어 앞서 달렸다고 한다. 골짜기 위까지 500 m 남짓만 밀고 그만두었다.' },
    { model: 'utsumi-stick', at: [4.4, 11.6], y: 0.9, rot: -30, deco: true },
    { id: 'sasa1', model: 'kumazasa-thicket', at: [8.0, 11.6], rot: 10, state: { trampled: 'kando' }, name: '골짜기 위의 조릿대',
      look: '큰길이 골짜기 위로 꺾이는 자리. 키만 한 조릿대가 빽빽하다.',
      looks: [{ if: 'kando', text: '덤불 가운데 폭 한 자쯤 풀이 눌린 줄이 개울 쪽으로 내려간다.' }],
      actions: [{ label: '덤불을 헤쳐 본다', if: '!kando', set: 'kando', say: '열 걸음쯤 헤치자 발밑에 폭 한 자의 눌린 풀 길이 나왔다. 개울로 내려가 돌을 디뎌 건너고, 밀림 속으로 꺾여 든다.' }] },
    { id: 'kando', model: 'kando-path', at: [8.6, 7.0], rot: 0, if: 'kando', name: '샛길',
      look: '폭 한 자의 소로. 개울의 디딤돌 넷을 건너 밀림을 지나면 미와 신사 옆으로 나온다. 고세의 연필 메모가 디딤돌에 끼워져 있다: ‘골짜기 위 → 신사 옆  8분’.' },
    { id: 'shrine', model: 'miwa-shrine', at: [12.6, 1.6], rot: 0, name: '미와 신사', look: '‘장난감처럼 작은’ 사당. 둘레는 거목 밀림뿐이다.' },
    { id: 'sasa2', model: 'kumazasa-thicket', at: [11.2, 4.6], rot: 0, opts: { trampled: true }, name: '짓밟힌 조릿대', look: '가운데가 한 줄로 짓밟혀 누웠다. 몸싸움 흔적은 없다. 경찰이 짙은 남색 보자기와 허리끈을 증거로 거두어 갔다.' },
    { model: 'kumazasa-thicket', at: [14.4, 4.0], rot: 40, deco: true },
    { model: 'kumazasa-thicket', at: [15.0, 6.8], rot: -30, deco: true },
    { model: 'kumazasa-thicket', at: [6.2, 4.2], rot: 80, deco: true },
    { id: 'rouge', model: 'rouge', at: [10.9, 6.0], rot: 30, name: '떨어진 루주', look: '놋쇠 립스틱 통. 뚜껑이 따로 굴렀다. 가미야마가 처음 주운 자리다.' },
    { id: 'bag', model: 'handbag-spilled', at: [12.6, 6.9], rot: -20, name: '쏟아진 핸드백', look: '다갈색 가죽 핸드백이 입을 벌린 채 엎어져 있다. 누가 급히 뒤진 듯하다.',
      actions: [{ label: '쏟아진 것을 하나씩 본다', if: '!got_chigusa-techo', give: 'chigusa-techo', say: '분첩, 손수건, 빗, 동전 지갑, 그리고 작은 수첩. 모로이가 봤다던 쪽지는 어디에도 없다. 수첩 마지막 장에 주방 그림이 있다.' }] },
    { id: 'root', model: 'big-tree-root', at: [14.2, 10.2], rot: 0, name: '큰 나무 뿌리 그늘', look: '짓밟힌 풀에서 열 걸음쯤 안쪽, 너도밤나무 판뿌리 사이의 그늘. 지금은 비어 있다.' },
    { id: 'kose', model: 'common:person', at: [6.0, 13.2], rot: 90, solid: false,
      opts: { top: 'jacket', topColor: '#4a4a3e', bottom: 'pants', bottomColor: '#3a3a30', hair: 'short', hairColor: '#151312', height: 1.55 },
      name: '고세 박사', look: '스톱워치를 쥐고 새벽부터 이 길을 오갔다.',
      actions: [{ label: '구간 표를 받는다', if: '!got_stopwatch', give: 'stopwatch', say: '"보통 걸음으로 잰 거요. 그런데 누군가는 6시 50분에 1등으로 닿았지. 이 숲에 좀 더 빠른 길이 없는지 보시구려."' }],
      lock: {
          id: 'route', if: 'got_stopwatch|route_open', log: '골짜기 위까지 10분, 샛길 8분, 신사 뒤 5분, 숲길 18분을 합쳐 41분이다. 큰길로는 58분이니 주어진 44분을 넘긴다.', type: 'digits', labels: ['십', '일'], answer: '41', maxTries: 4, button: '고세에게 말한다',
        prompt: '고세가 짚는다. “화장터에서 미와 신사 뒤를 거쳐 뒷문까지. 신사에서 보낸 5분을 합치면 아무리 서둘러도 몇 분이오?”',
        then: { say: '고세가 스톱워치를 딸깍 누른다. "41분. 6시 50분 1등 안에 들지요. 큰길로는 아무리 서둘러도 못 하고."' },
      } },
    { id: 'kami1', model: 'common:person', at: [10.4, 7.6], rot: 90, solid: false, if: '!has:sightline',
      opts: { top: 'jacket', topColor: '#6b5a44', bottom: 'pants', bottomColor: '#5a4c3a', hair: 'short', hairColor: '#151312', hat: 'hunting', hatColor: '#5a4c3a', height: 1.8 },
      name: '가미야마 도요', look: '루주를 처음 주운 변호사. 수첩에 무언가를 적는다.',
      looks: [{ if: 'has:chigusa-techo', text: '지구사의 수첩을 보더니 눈썹을 올린다. "주방 그림이군. 이 사람이 서 있던 자리에 가서 직접 서 보시오. 뭐가 보이는지."' }],
      actions: [{ label: '이 숲 이야기를 묻는다', say: '"연못 정자 일은 이 집에서 모르는 사람이 없소, 지구사 자신이 떠벌렸으니까. 광천 쪽 길은 반대편 골짜기라 1시간이 넘고."' }] },
    { id: 'kami2', model: 'common:person', at: [10.4, 7.6], rot: 90, solid: false, if: 'has:sightline',
      opts: { top: 'jacket', topColor: '#6b5a44', bottom: 'pants', bottomColor: '#5a4c3a', hair: 'short', hairColor: '#151312', hat: 'hunting', hatColor: '#5a4c3a', height: 1.8 },
      name: '가미야마 도요', look: '"그래, 무엇이 보였소?"',
      lock: {
        id: 'ch3', log: '지구사가 자랑한 쪽지가 핸드백에도 둘레에도 없다. 누가 가져갔나 보다. 뱀 소동에도 곤로 구석을 보던 증인을 노렸다면, 제시간에 돌아올 길은 샛길뿐이다.', type: 'choice', labels: ['쪽지는', '지구사가 죽은 까닭', '범인이 다닌 길'],
        slotOptions: [['핸드백 속에 있다', '누가 가져갔다', '지구사가 버렸다'], ['곤로 구석을 본 사람이라서', '연못 정자의 일 때문에', '유산 때문에'], ['큰길', '샛길', '광천 쪽 길']],
        answer: ['누가 가져갔다', '곤로 구석을 본 사람이라서', '샛길'], maxTries: 3, button: '가미야마에게 말한다',
        prompt: '가미야마가 묻는다. “모로이가 봤다는 쪽지는 어찌 됐소? 하필 지구사를 노릴 까닭과 그 시간 안에 오갈 길을 짚어 봅시다.”',
      } },
  ],
  solution: '41(골짜기 위 10 + 샛길 8 + 신사 5 + 숲길 18; 큰길로는 58). 결론: 누가 가져갔다(핸드백에도 둘레에도 없고, 지구사는 자랑하던 쪽지를 버릴 사람이 아니다), 곤로 구석을 본 사람이라서(뱀 소동 때 창에 가지 않고 곤로 쪽을 보던 자리, “아무래도 이상해”), 샛길(44분 안에 드는 길은 그것뿐).',
  hints: [
    '고세에게 구간 표를 받고, 골짜기 위의 조릿대 덤불을 헤쳐 보세요. 신사 뒤의 핸드백도 하나씩 살펴보세요.',
    '큰길로만 다니면 신사에 들러 뒷문까지 몇 분일까요. 샛길을 쓰면? 지구사의 수첩 그림은 주방(방 4)의 어느 자리를 가리키나요. 그 자리에 서 본 뒤 가미야마에게 돌아오세요.',
      '고세의 구간 표와 골짜기 위 조릿대 너머의 디딤돌을 대조하세요. 신사에서 보낸 5분을 넣어도 첫 도착 시각을 넘기지 않아야 해요. 핸드백 안팎을 살핀 뒤 수첩에 표시된 주방 자리에서 그날 무엇을 볼 수 있었는지 확인하세요.',
  ],
  fragment: {
    brief: '쪽지는 사라졌고 지구사가 보던 곳은 곤로였다. 샛길이면 시간을 댈 수 있다. 이번에는 복도에서 고함이 끊이지 않던 사이를 따져 보자.',
    title: '산길을 돌아온 손님',
    text: '폭 한 자의 소로는 이 산을 아는 사람의 길이다. 1등으로 돌아온 피카이치는 이 산골이 처음이었다. 모두 그렇게 말했고, 나도 그렇게 믿었다. 그날 아침 소식이 하나 더 있었다. 1층 우쓰미의 방에서 등이 굽은 시인이 숨져 있었다. 간밤 9시 무렵 모로이가 쪽지의 남자 이름을 안다고 말했고, 곧이어 홀에서 피카이치와 아야카의 끔찍한 격투가 벌어졌다. 그 뒤로 피카이치는 0시 18분까지 2층 복도에서 고함을 질렀다.',
  },
});
