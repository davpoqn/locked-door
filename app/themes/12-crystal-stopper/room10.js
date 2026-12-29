// 〈수정 마개〉 방 10: 호텔 객실(클라리스의 방, 프랭클린 호텔) — 가위로 오린 두 구멍의 폭과 남은 획으로 역과 행선지를 가린다(선택 2칸).
// 근거: design/puzzles/12-crystal-stopper.md 「방 10」, design/themes/12-crystal-stopper.md 「방 10」, 원작 IX. 둘째 구멍 "Nice"는 게임 추가. 검사: tools/puzzles/12-crystal-stopper/room10.py
G.registerRoom('12-crystal-stopper', 10, {
  title: '호텔 객실',
  place: '클라리스의 방',
  intro: '3월 6일 밤, 트로카데로 근처 프랭클린 호텔. "오드랑 부인"의 방은 비었고, 탁자에 개봉된 편지 한 통이 남았다.',
  view: 'fp', stand: [2.6, 2.4], face: 'n',   // 첫 방향: 북쪽(창과 글쓰기 탁자). 동쪽은 벽만 보였다(qa-1127)
  size: [3.6, 4.2], height: 3.1, cut: 's',
  floor: '#7a2a24', floorTile: 0.5, floorStyle: 'boards', wall: '#c9b48a', skirting: 0x4e3524,
  mood: 'lamp',
  ambience: ['gaslamp', 'crowd'],
  lights: [{ at: [3.2, 1.3, 1.3], color: '#ffd9a0', power: 0.9, range: 3.5 }],
  start: [2.6, 2.4],
  props: [
    { id: 'letter', model: 'cut-letter', at: [3.25, 1.45], y: 0.76, rot: -90, name: '가위로 오린 편지',
      look: `<div class="paper">클라리스가 내게 남긴 편지. 누군가 개봉해 낱말 두 군데를 가위로 오려 냈다. 호텔 하인을 매수한 도브레크의 짓이다.

« Daubrecq a passé la semaine à l’hôtel Central. Ce matin il a fait porter ses bagages à la gare de <b>[　　]</b> et il a téléphoné qu’on lui réserve une place de sleeping-car pour <b>[　　]</b>… »
(그는 오늘 아침 짐을 [　　]역으로 보내고, [　　]행 침대차 자리를 전화로 잡았다.) — C.</div>`,
      looks: [{ if: 'measured', text: '첫 구멍: 같은 손글씨 네 글자 폭, 아래 가장자리에 내리긋는 꼬리 반쪽. 둘째 구멍: 네 글자 폭, 아래 가장자리에 남은 꼬리 없음.' }],
      actions: [{ label: '구멍 폭을 같은 손글씨에 대 본다', if: '!measured', set: 'measured', say: '편지의 "gare"를 쓴 폭에 대 보니 첫 구멍은 꼭 네 글자 폭이다. 아래 가장자리에 y나 g처럼 아래로 내리긋는 꼬리가 반쯤 남았다. 둘째 구멍도 네 글자 폭인데, 아래 가장자리에는 아무 꼬리도 없다.' }] },
    { id: 'chaix', model: 'booklet-1824', at: [3.2, 0.94], y: 0.745, rot: -90, name: '철도 시간표',
      look: `<div class="paper">호텔 비치용 철도 시간표 겨울호. 파리의 큰 역과 침대차(sleeping-car) 행선지:
· Gare de Lyon<wbr>(리옹역): Marseille, Toulon, Cannes, Nice, Menton
· Gare de l’Est<wbr>(동역): Nancy, Metz, Strasbourg
· Gare du Nord<wbr>(북역): Calais, Bruxelles, Cologne
· Gare d’Austerlitz<wbr>(오스테를리츠역): Bordeaux, Toulouse
· Gare Montparnasse<wbr>(몽파르나스역): Rennes, Brest</div>` },
    { id: 'table', model: 'franklin-writing-table', at: [3.3, 1.3], rot: -90, name: '글쓰기 탁자',
      look: '호두나무 탁자에 녹색 압지와 놋쇠 촛대. 압지에 거꾸로 찍힌 글씨 자국은 너무 흐리다.',
      lock: {
        need: { proof: 'measured', say: '편지의 빈자리에 남은 획과 글자의 폭을 같은 필적으로 재 보자.' },
        id: 'south', log: '짐을 맡긴 곳은 리옹역이다. 시간표에 남은 침대차가 가는 곳은 니스다. 역 이름과 목적지를 바꿔 읽을 뻔했다.', type: 'choice', labels: ['짐을 보낸 역', '침대차 행선지'],
        slotOptions: [['리옹역', '동역', '북역', '오스테를리츠', '몽파르나스'], ['마르세유', '메스', '칸', '니스', '브레스트']],
        answer: ['리옹역', '니스'], maxTries: 3, button: '수첩에 적는다',
        prompt: '오려 낸 자리엔 서로 다른 지명이 있었다. 잘린 획과 구멍 너비로 짐을 보낸 역과 침대차가 닿을 도시를 따로 찾자.',
      } },
    { id: 'mantilla', model: 'mantilla', at: [1.2, 2.8], y: 0.66, rot: 20, name: '침대 위의 만티야',
      look: '검은 비단 레이스 만티야. 옅은 제비꽃 향. 빅투아르가 받아 온 경고 편지의 향과 같다.' },
    { model: 'franklin-bed', at: [1.0, 2.6], rot: 90, deco: true },
    { model: 'henri2-chair', at: [2.75, 1.3], rot: 90, deco: true },
    { model: 'washstand', at: [3.4, 3.2], rot: -90, deco: true },
    { model: 'paris-window', at: [1.8, 0], rot: 0, opts: { night: true }, deco: true },
  ],
  solution: '리옹역 / 니스. 네 글자 역은 Lyon과 Nord, 꼬리(y·p)가 있는 역은 Lyon과 Montparnasse, 둘 다 맞는 것은 Lyon뿐이다. 네 글자 행선지는 Nice와 Metz, 그중 리옹역 침대차는 Nice다.',
  hints: [
    '편지의 두 구멍을 같은 손글씨에 대어 폭을 재 보세요. 탁자 위 철도 시간표에 역마다 침대차 행선지가 있습니다.',
    '구멍은 둘 다 네 글자 폭입니다. 첫 구멍 아래 가장자리에 남은 꼬리가 어떤 글자의 것인지 보세요. 시간표에서 네 글자 역 이름 가운데 아래로 내리긋는 글자가 있는 것, 그 역의 침대차 행선지 가운데 네 글자인 것을 찾으세요.',
    '네 글자 역과 꼬리 있는 글자를 가진 역의 교집합을 구하면 역이 하나로 정해지고, 그 역의 침대차 행선지 가운데 네 글자이면서 아래로 내리긋는 꼬리가 없는 것이 두 번째 칸입니다.',
  ],
  fragment: {
    brief: '가위로 지운 두 자리가 남쪽을 가리킨다. 먼저 떠난 클라리스를 따라가야 한다.',
    title: '남쪽 열차',
    text: '리옹역, 니스. 나는 그날 밤 열차를 탔다. 그러나 리옹역에서부터 도브레크의 사설탐정 자코브가 가짜 전보로 나를 몬테카를로로, 산레모로, 제노바로 끌고 다녔다. 사흘을 버린 뒤에야 속은 줄 알았다.<br><br>3월 10일 정오, 니스 북쪽 언덕의 큰 호텔. 클라리스는 130호, 도브레크는 이중문 하나 너머 129호. 샴페인 점심이 차려지고 파란 전보가 펼쳐졌다. « Exécution aura lieu mardi matin. » (처형은 화요일 아침에 집행됨.) 이중문 사이 틈에 숨은 내가 클로로포름 솜을 들고 뛰어든 것은 그녀가 고개를 끄덕이려던 순간이었다.',
  },
});
