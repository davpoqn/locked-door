// 〈13동, 마지막 밤〉 2번 방: 경비실 (★2)
// 퍼즐 검증: tools/verify_room2.py (5040가지 중 답 1개, 수첩 기록 4줄과 포스트잇 규칙 모두 필요)
G.registerStage('apartment13', 2, {
  title: '경비실',
  intro: '관리소 문을 나서자 바로 옆이 경비실이다. 위층으로 가는 계단 문은 경비실 안쪽에 있다. 문에 달린 키패드가 붉게 깜빡인다.',
  start: { x: 6, y: 6.2 },
  darkness: 0.6,
  floor3d: '#30353f', wall3d: '#868b94',
  map: [
    '############',
    '#..........#',
    '#..........#',
    '#..........#',
    '#..........#',
    '#..........#',
    '#..........#',
    '#..........#',
    '############',
  ],
  items: {
    notebook: {
      name: '경비원 수첩', icon: '📒',
      desc: `<div class="paper">11/19 23:50
소장이 계단 문 비번을 바꿨다.
나한테는 알려 주지도 않고.
기억나는 대로 눌러 봤다.

1234  ┃
9012  ┃
0369  ┃
1470  ┃</div><p style="color:var(--dim);font-size:14px">페이지 오른쪽 절반이 찢겨 나갔다.</p>`,
    },
    torn: {
      name: '찢긴 수첩 조각', icon: '📃',
      desc: `<div class="paper">┃ 0S 0B
┃ 0S 2B
┃ 0S 3B
┃ 0S 1B

네 번 틀리니 키패드가 과열됐다. 포기.</div><p style="color:var(--dim);font-size:14px">어느 수첩에서 찢겨 나온 것 같다.</p>`,
    },
    notebookFull: {
      name: '붙인 수첩', icon: '📒',
      desc: `<div class="paper">11/19 23:50
소장이 계단 문 비번을 바꿨다.
나한테는 알려 주지도 않고.
기억나는 대로 눌러 봤다.

1234 → <span class="s">0S</span> <span class="b">0B</span>
9012 → <span class="s">0S</span> <span class="b">2B</span>
0369 → <span class="s">0S</span> <span class="b">3B</span>
1470 → <span class="s">0S</span> <span class="b">1B</span>

네 번 틀리니 키패드가 과열됐다. 포기.</div>`,
    },
  },
  combos: [
    { a: 'notebook', b: 'torn', result: 'notebookFull', text: '<p>찢긴 조각을 수첩에 맞춰 보니 찢긴 자리가 꼭 맞는다. 시도한 번호와 키패드의 응답이 나란히 이어진다.</p>' },
  ],
  objects: [
    {
      id: 'door', model: 'door', name: '계단 문', icon: '🚪', x: 5, y: 0, w: 2, h: 1, color: '#5c4a33',
      lock: {
        id: 'stairs', type: 'digits', labels: ['1', '2', '3', '4'], answer: '5906', maxTries: 3,
        distinct: true, feedback: 'sb',
        prompt: `위층으로 가는 계단 문의 키패드. 네 자리 숫자를 넣는다.<br>
          틀리면 <b class="sb-s">S</b> <b class="sb-b">B</b>로 알려 준다.<br>
          <span style="color:var(--dim);font-size:14px">S(스트라이크): 숫자와 자리가 모두 맞음 · B(볼): 숫자는 있지만 자리가 다름</span>`,
      },
    },
    {
      id: 'monitor', model: 'screen', screenText: 'CCTV  13F', name: 'CCTV 모니터', icon: '🖥️', x: 1, y: 0, w: 2, h: 1, color: '#2f3a4a',
      text: `<p>비상 전원으로 켜진 CCTV 모니터. 화면 대부분은 "신호 없음"이다. 13층 복도 화면만 살아 있는데, 아무도 없다.</p>
        <p>모니터 테두리에 포스트잇이 붙어 있다.</p>
        <div class="paper">새 비밀번호 지침 (소장)
① 같은 숫자를 두 번 쓰지 말 것
② 첫 자리에 짝수 금지 (0도 짝수)</div>`,
    },
    {
      id: 'desk', model: 'desk', name: '경비 책상', icon: '🗂️', x: 2, y: 3, w: 3, h: 1, color: '#4a3d2e',
      text: '<p>책상 위에 컵라면 용기와 펜 한 자루. 펜 옆에 수첩이 펼쳐진 채 놓여 있다.</p>',
      gives: { item: 'notebook', text: '<p>마지막으로 쓴 페이지의 오른쪽 절반이 거칠게 찢겨 있다.</p>' },
      emptyText: '<p>책상 위에는 컵라면 용기와 펜뿐이다.</p>',
    },
    {
      id: 'chair', model: 'chair', name: '의자', icon: '🪑', x: 3, y: 4, w: 1, h: 1, color: '#3f3a35',
      text: '<p>바퀴 달린 경비 의자. 방석이 삐뚤게 놓여 있다.</p>',
      gives: { item: 'torn', text: '<p>방석을 들어 보니 아래에 구겨진 종이 조각이 끼어 있다.</p>' },
      emptyText: '<p>방석 밑에는 이제 아무것도 없다.</p>',
    },
    {
      id: 'locker', model: 'locker', name: '사물함', icon: '🧥', x: 10, y: 1, w: 1, h: 2, color: '#3a4652',
      text: '<p>근무복 한 벌과 우비가 걸려 있다. 근무복 명찰에 <b>박경수</b>. 안주머니에 사원증이 있는데, 사진 부분이 젖어서 얼굴을 알아볼 수 없다.</p>',
    },
    {
      id: 'charger', model: 'charger', name: '무전기 충전대', icon: '📻', x: 11, y: 4, w: 1, h: 1, color: '#3e4d4a',
      text: '<p>무전기 충전 칸 두 개 중 하나가 비어 있다. 충전대에 테이프로 붙인 메모: <b>"비상 채널 CH 4"</b></p>',
    },
    {
      id: 'calendar', model: 'calendar', name: '달력', icon: '📅', x: 8, y: 0, w: 1, h: 1, color: '#4a3f3f',
      text: '<p>11월 달력. 19일에 빨간 동그라미와 메모: <b>"소장 정기 점검 23:00"</b></p>',
    },
    { id: 'cooler', model: 'cooler', name: '정수기', icon: '🚰', x: 9, y: 7, w: 1, h: 1, color: '#2f4150', deco: true },
    { id: 'box', model: 'crate', name: '상자', icon: '📦', x: 1, y: 7, w: 1, h: 1, color: '#4a4030', deco: true },
  ],
  hints: [
    '책상과 의자에서 찾은 두 종이를 가방에서 조합해 보세요. 그리고 1234가 0S 0B라는 것은 1, 2, 3, 4가 하나도 없다는 뜻입니다.',
    '9012의 2B에서 9와 0이 들어 있고, 0369의 3B에서 0·6·9가 들어 있습니다. 1470의 1B는 0이니 7은 없습니다. 이제 0과 9가 갈 수 없는 자리를 지워 보세요. 남은 한 숫자는 포스트잇이 정해 줍니다.',
    '0은 셋째 자리, 9는 둘째 자리, 6은 넷째 자리, 첫 자리는 5. 비밀번호는 5906입니다.',
  ],
  fragment: {
    title: '경비원 박경수의 수첩',
    text: '23시, 소장의 정기 점검. 네 사람이 차례로 관리소에 내려와 비상용품을 챙겨 위로 올라갔다.\n23시 50분, 소장이 계단 문 비밀번호를 바꿨다. 경비원 박경수는 끝내 문을 열지 못했다.\n\n수첩의 마지막 줄.\n"관리소로 내려가 잠깐 눈을 붙인다. 아침이 오면 다시 해 보자."\n\n관리소에서 깨어난 사람은 누구였을까.',
  },
});
