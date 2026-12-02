// 〈마인〉 방 16: 명수대 2층 응접실 — 파나마모의 구멍 방향, 거짓 유서의 「모든 권리」, 부부암의 총알 길로 홍서방을 쏜 사람을 적는다(선택 3칸, $dohwa 가 켜진 뒤).
// 근거: design/puzzles/14-main.md 「방 계획 16」, design/themes/14-main.md 「공간 16」, 원작 17·26·27·29장. 검사: tools/puzzles/14-main/room16.py
// 때: 마지막 날 오후 세 시 반. 경성역에서 남대문을 돌아 왔다. 오첨지는 이미 열차에서 붙잡았다(방 17이 그 장면을 되짚는다).
// 되돌아가기(6장 ← 1장): $dohwa — 방 15의 그물 베일 모자를 들고 방 2 화장실 옷장을 열어야 결론이 나온다.
G.registerRoom('14-main', 16, {
  title: '명수대 2층 응접실',
  place: '명수대 2층 응접실',
  intro: '어젯밤 아래층 침실에서 \'은몽\'이 죽고, 정문 밖에서 주홍 만또를 쓴 문학수가 총에 맞았다. 오상억은 "해월은 죽었습니다"라고 했고, 호외는 문학수를 살인귀라 불렀다.',
  view: 'fp', stand: [2.7, 3.0], face: 'n',
  size: [5.4, 4.5], height: 3.3, cut: 's',
  floor: '#8a6440', floorTile: 0.45, floorStyle: 'boards', wall: '#b9c0bb', skirting: 0xe8e2d4,
  mood: 'day',
  ambience: ['clock', 'wind'],
  lights: [{ at: [2.7, 2.6, 2.25], color: '#fff2d8', power: 0.7, range: 5 }],
  start: [2.7, 3.0],
  items: {
    will: {
      name: '은몽의 유서(오상억 앞)', model: 'geojit-yuseo',
      look: `<div class="paper">오상억 선생께. 각오하였습니다. 유 탐정의 "안전하다"는 말은 허황한 공상이었어요.
목단강 유역 오십만 평을 일구려면 십만 원이 있어야 한다 하셨지요. 제 명의의 명수대 집(현가 오만 원)을 만주 개발 자금으로 쓰십시오.
그리고 <b>저에게 속한 모든 권리</b>를 오 선생께 드립니다.
×월 ×일 주은몽</div>`,
    },
  },
  props: [
    { id: 'hat', model: 'panama-mo', at: [2.6, 2.1], y: 0.66, rot: 30, name: '총알 구멍 난 파나마모',
      look: '오상억이 ×천에서 "해월에게 습격당했다"며 내보인 하얀 파나마모. 꼭대기 손잡이(움푹 집는 자리)를 <b>옆으로</b> 꿰뚫은 구멍 둘. 등 뒤 숲에서 쏜 총알이 쓰고 있던 모자를 맞혔다면 뒤에서 앞으로 뚫렸을 것이다. 옆으로 뚫리려면 모자를 손에 들고 옆에서 쏘아야 한다.' },
    { id: 'case', model: 'eun-siga-case', at: [2.85, 2.25], y: 0.66, rot: 0, opts: { open: true }, name: '은 시가렛 케이스',
      look: '오상억의 은 시가렛 케이스. 고무줄 밑에 가지런한 「시끼시마(敷島)」. 무도회 밤에도 그는 이것을 손에 들고 있었다.' },
    { id: 'willp', model: 'geojit-yuseo', at: [2.4, 2.35], y: 0.66, rot: -10, take: 'will', name: '은몽의 유서', look: '어젯밤 침실 머리맡에서 나왔다는 유서 봉투. 오상억 앞이다.' },
    { model: 'side-table', at: [2.7, 2.2], rot: 0, deco: true },
    { model: 'hoeoe', at: [4.6, 3.8], y: 0.45, rot: 20, opts: { ho: 26 }, deco: true },
    { model: 'yang-sofa', at: [2.7, 3.95], rot: 180, opts: { color: 0x9aa8a4 }, deco: true },
    { model: 'palgeori-uija', at: [1.2, 2.2], rot: 90, deco: true },
    { model: 'syandeul-rie', at: [2.7, 2.25], y: 2.4, opts: { small: true }, deco: true },
    { id: 'win', model: 'yang-deulchang', at: [3.9, 0], rot: 0, opts: { open: true, view: 'dawn' }, name: '한강 쪽 들창',
      look: '들창 바로 밖에 높이 솟은 수양버들. 굵은 가지가 창틀까지 늘어졌다. 동틀 녘 이 창으로 오상억은 ×천 이야기를 마쳤다.' },
    { model: 'yang-deulchang', at: [1.5, 0], rot: 0, opts: { view: 'day' }, deco: true },
    { model: 'yang-panmun', at: [0, 3.6], rot: 90, deco: true },
    { id: 'oh0', model: 'common:person', at: [4.4, 2.2], rot: -90, if: '!$dohwa', opts: { top: 'jacket', topColor: '#1c1a1c', bottom: 'pants', bottomColor: '#1c1a1c', hair: 'short', hairColor: '#141210', glasses: true, height: 1.74 }, name: '오상억',
      look: '팔걸이 의자에 비스듬히 앉아 시끼시마를 문다. "증거가 있소, 유 선생?" 은몽이 해월이라는 것부터 물증이 없다. 그 물증을 쥐기 전에는 이 사람을 몰아세울 수 없다. 은몽의 무도회 화장실, 아래층의 그 방이 아직 남았다.' },
    { id: 'oh', model: 'common:person', at: [4.4, 2.2], rot: -90, if: '$dohwa', opts: { top: 'jacket', topColor: '#1c1a1c', bottom: 'pants', bottomColor: '#1c1a1c', hair: 'short', hairColor: '#141210', glasses: true, height: 1.74 }, name: '오상억',
      look: '대리석처럼 표정 없는 얼굴. "증거가 있소, 유 선생?" 이제 있다. 아래층 옷장의 주홍 도화복은 해월이 은몽이었다는 물증이다. 그리고 은몽은 홍서방이 죽던 밤 명수대에서 한 발짝도 나가지 않았다.',
      lock: {
        id: 'partner', log: '파나마모의 구멍과 거짓 유서, 부부암의 총알 길을 이었다. 총알은 손에 든 모자를 옆에서 꿰뚫었고, 「모든 권리」는 앞으로 굴러올 몫까지 넘기는 것이다. 홍서방을 쏜 사람은 오상억이다.', type: 'choice', labels: ['파나마모를 꿰뚫은 총알', '「모든 권리」', '홍서방을 쏜 사람'],
        slotOptions: [['등 뒤에서', '옆에서(손에 든 모자)'], ['명수대 집 한 채', '앞으로 굴러올 몫까지'], ['숲의 해월', '오상억']],
        answer: ['옆에서(손에 든 모자)', '앞으로 굴러올 몫까지', '오상억'], maxTries: 3, button: '임경부 앞에서 말한다',
        prompt: '해월은 은몽이고, 그 밤 은몽은 ×천에 없었다. <b>파나마모의 구멍은 어느 쪽에서 뚫렸고, 유서의 「모든 권리」는 무엇이며, 부부암에서 홍서방을 쏜 사람은 누구인가.</b><br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { id: 'lim', model: 'common:person', at: [1.0, 3.2], rot: 90, opts: { top: 'coat', topColor: '#3a3530', bottom: 'pants', bottomColor: '#3a3530', hair: 'short', hairColor: '#2a2420', height: 1.72 }, name: '임경부',
      look: '"유서에 집 이야기가 따로 있는데 \'모든 권리\'는 또 뭐요?" 정란이 죽은 지금 백영호의 백만 원은 상속 순서대로 은몽에게 굴러온다. 실종된 맏아들 백남철이 살아 돌아오지 않는 한.' },
  ],
  solution: '옆에서(손에 든 모자) / 앞으로 굴러올 몫까지 / 오상억. 구멍이 옆으로 났으니 모자를 벗어 들고 쏜 자작극이다. 집은 따로 적었으니 「모든 권리」는 백만 원이 굴러올 미래의 몫까지 넘기는 것이다. 숲에서는 부부암이 가로막고 총알 길이 트인 자리는 오상억이 섰던 바위 동쪽 끝뿐이었다.',
  hints: [
    '파나마모의 구멍 방향을 보고, 유서를 가져가 읽으세요. 오상억을 몰아세우려면 먼저 물증이 있어야 합니다. 그물 베일 모자를 들고 명수대 화장실과 침실(방 2)에 가 보세요.',
    '쓰고 있던 모자를 뒤에서 쏘면 구멍은 어느 쪽으로 나나요? 유서는 집을 따로 적고 "모든 권리"를 또 적었습니다. 임경부의 말로 상속 순서를 따져 보세요. 부부암에서 홍서방에게 총알 길이 트인 자리는 어디였나요(방 14)?',
    '모자의 구멍 방향과 쏜 자리를 대 보면 쓴 채 쏜 것인지 들고 있던 것인지 가려집니다. 유서에 집과 「모든 권리」가 따로 적힌 뜻은 임경부의 상속 순서 설명으로 풀고, 방 14에서 총알 길이 트인 자리에 섰던 사람이 홍서방을 쏜 사람입니다.',
  ],
  fragment: {
    title: '수양버들',
    text: '"오상억 씨, 당신은 부부암에서 홍서방을 쏘았고, 보고에 두 줄의 거짓을 섞었소. 해월을 여분의 아들로 만들려고." 오상억이 웃었다. "핫 핫 핫 핫. 그럼 증거를 보이시오, 그 두 줄을 왜 섞었는지."<br><br>증거는 오늘 낮 열차 안에 있었다. 나는 개성을 지난 노조미 이등객실을 처음부터 다시 떠올렸다.',
  },
});
