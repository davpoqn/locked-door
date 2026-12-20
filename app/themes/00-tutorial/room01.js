// 〈첫 출근〉 방 1: 사무소 — 걷기·둘러보기·조사(단서 도장)·손동작(흔들기·두드리기·들기)·다이얼 자물쇠·가방에서 꺼내 쓰기를 차례로 익힌다.
// 흐름: 선생님 쪽지(번호는 벽시계가 멈춘 시각) → 뻐꾸기시계 7시 15분 → 책상 서랍 번호 자물쇠 715 → 놋쇠 열쇠 → 문에 써서 연다 → 서재로 나간다.
// 단계 안내는 js/tutorial.js 가 맡는다. 소품은 다른 테마의 것을 빌려 쓴다(그 테마 소품 파일을 함께 불러온다).
G.registerRoom('00-tutorial', 1, {
  title: '사무소',
  intro: '수습 탐정으로 첫 출근한 날. 선생님은 보이지 않고, 책상 위에 쪽지 한 장이 놓여 있다.',
  stand: [0.9, 3.3], face: 'n',
  start: [0.9, 3.3],
  size: [4.4, 4.0], height: 3.0,
  floor: '#6b4a2e', floorTile: 0.5, floorStyle: 'boards', wall: '#55604f', skirting: 0x2a2016,
  mood: 'day',
  ambience: ['clock'],
  lights: [{ at: [2.2, 1.9, 1.7], color: '#ffd9a0', power: 1.1, range: 4.5 }],
  items: {
    key: { name: '놋쇠 열쇠', model: '01-yellow-room:brass-key', look: '손때 묻은 놋쇠 열쇠. 사무소 문에 맞을 것 같다.' },
  },
  props: [
    { model: '12-crystal-stopper:study-carpet', at: [2.2, 2.2], rot: 0, deco: true },
    { model: '12-crystal-stopper:study-bookcase', at: [1.2, 0], rot: 0, deco: true, name: '책장' },
    { id: 'clock', model: '01-yellow-room:cuckoo-clock', at: [3.3, 0], rot: 0, opts: { time: '07:15' }, name: '벽시계',
      look: '태엽이 다 풀려 멈춘 뻐꾸기시계. 바늘은 <b>7시 15분</b>을 가리킨다.' },
    { id: 'desk', model: '12-crystal-stopper:daubrecq-desk', at: [2.3, 1.5], rot: 180, state: { open: 'drawer' }, name: '선생님 책상',
      look: '두툼한 마호가니 책상. 가운데 서랍에 세 칸짜리 번호 자물쇠가 달려 있다.',
      looks: [{ if: 'drawer', text: '서랍이 열려 있다. 열쇠는 가방에 넣었다.' }],
      lock: {
        id: 'drawer', type: 'digits', labels: ['시', '분', '분'], answer: '715', maxTries: 5, button: '서랍 자물쇠 풀기',
        log: '선생님 쪽지대로 벽시계가 멈춘 시각 7시 15분으로 서랍을 열었다.',
        prompt: '서랍의 번호 자물쇠. 쪽지에 따르면 번호는 <b>벽시계가 멈춘 시각</b>이다.<br><small>다이얼을 손가락으로 위아래로 굴려 맞추고 「당겨 본다」를 누른다.</small>',
        then: { set: 'drawer', give: 'key', say: '철컥, 서랍이 열렸다. 안에 놋쇠 열쇠가 있다. 가방에 넣었다.' },
      } },
    { model: '12-crystal-stopper:desk-armchair', at: [2.3, 0.75], rot: 0, deco: true, name: '책상 의자' },
    { id: 'letter', model: '01-yellow-room:sealed-letter', at: [2.0, 1.75], y: 0.78, rot: 10, name: '선생님의 쪽지',
      look: '<div class="paper">첫 출근을 환영하네.\n오늘은 사건 대신 이 방에서 손부터 풀어 보게.\n\n사무소 문 열쇠는 책상 서랍에 넣고 잠가 두었네.\n번호는 <b>벽시계가 멈춘 시각</b>이야.\n\n나는 서재에서 기다리겠네. — 선생</div>' },
    { model: '12-crystal-stopper:gueridon', at: [0.75, 1.2], rot: 0, deco: true, name: '작은 탁자' },
    { id: 'vase', model: '12-crystal-stopper:tobacco-vase', at: [0.75, 1.2], y: 0.76, name: '도자기 단지',
      look: '찻잎 향이 희미하게 남아 있다. 유약을 바른 자리에 빛이 흐른다.' },
    { id: 'door', model: '12-crystal-stopper:six-panel-door', at: [4.4, 2.9], rot: -90, noDoor: true, name: '사무소 문',
      look: '잠긴 문. 놋쇠 열쇠 구멍이 있다.',
      looks: [{ if: 'door_open', text: '문이 열렸다. 복도 끝에 선생님의 서재가 보인다.' }],
      use: { key: { set: 'door_open', consume: true, say: '열쇠를 꽂아 돌리자 철컥, 문이 열렸다.' } },
      actions: [
        { label: '놋쇠 열쇠로 열기', if: 'has:key&!door_open', set: 'door_open', drop: 'key', primary: true, say: '열쇠를 꽂아 돌리자 철컥, 문이 열렸다.' },
        { label: '서재로 나간다', if: 'door_open', solve: true, primary: true, say: '문을 열고 복도로 나섰다.' }
      ] },
  ],
  hints: [
    '책상 위 쪽지를 읽어 보세요. 서랍 번호가 어디에 있는지 적혀 있습니다.',
    '벽의 뻐꾸기시계가 멈춘 시각이 서랍 번호입니다.',
    '다이얼 위의 시와 분을 나누어 읽어 보세요. 열쇠를 얻었다면 사무소 문에 써 보세요.',
  ],
});
