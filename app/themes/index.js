// 테마 목록. 방 데이터는 themes/<테마>/stageNN.js 에서 G.registerStage 로 등록한다.
window.G = window.G || {};
G.STAGES = {};
G.registerStage = (themeId, n, data) => { (G.STAGES[themeId] = G.STAGES[themeId] || {})[n] = data; };

G.THEMES = [
  {
    id: 'apartment13',
    title: '13동, 마지막 밤',
    icon: '🏢',
    color: 'linear-gradient(135deg,#2b2333,#14161d)',
    desc: '정전된 아파트. 관리소에서 혼자 깨어났다. 옥상까지 올라가야 한다.',
    difficulty: '★1 → ★5',
    intro: '대정전의 밤. 13동 1층 관리소에서 눈을 떴다. 건물에는 아무도 없다. 관리 AI 소장은 새벽 5시에 옥상으로 헬기가 온다고만 말한다. 주민 12명은 어디로 갔는가. 그리고 왜 나만 남았는가.',
    stages: [
      { n: 1, title: '관리소', diff: 1 },
      { n: 2, title: '경비실', diff: 2 },
      { n: 3, title: '우편함', diff: 2 },
      { n: 4, title: '무전실', diff: 3 },
      { n: 5, title: '엘리베이터 기계실', diff: 3 },
      { n: 6, title: '증언실', diff: 4 },
      { n: 7, title: '금고방', diff: 4 },
      { n: 8, title: '옥상', diff: 5 },
    ],
    ending: { title: '새벽 5시', text: '(엔딩은 모든 방이 완성되면 채워집니다.)' },
  },
  { id: 'school', title: '0교시', icon: '📝', color: 'linear-gradient(135deg,#1f3326,#121815)', soon: true,
    desc: '폐교를 앞둔 학교의 수험장. 문제지는 없고 답안지만 있다.', difficulty: '★2 → ★5', stages: new Array(7).fill(0) },
  { id: 'train', title: '종착역 없음', icon: '🚆', color: 'linear-gradient(135deg,#1d2a3d,#11151c)', soon: true,
    desc: '밤새 멈추지 않는 심야 열차. 객차마다 승객의 증언이 엇갈린다.', difficulty: '★2 → ★5', stages: new Array(8).fill(0) },
  { id: 'broadcast', title: '생방송 중', icon: '🎥', color: 'linear-gradient(135deg,#3a1f24,#170f12)', soon: true,
    desc: '두뇌 서바이벌 예능 세트장. 참가자는 모두 사라지고 카메라만 돌아간다.', difficulty: '★3 → ★5', stages: new Array(10).fill(0) },
  { id: 'hotel', title: '체크아웃 불가', icon: '🏨', color: 'linear-gradient(135deg,#33301f,#16150f)', soon: true,
    desc: '아무도 나가지 못하는 호텔. 객실마다 다른 사람의 하룻밤이 남아 있다.', difficulty: '★2 → ★4', stages: new Array(6).fill(0) },
];
