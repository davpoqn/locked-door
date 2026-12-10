// 〈봉인된 갱도〉 방 1: 권양장과 감시소 — 떨어진 전표·전표 부본·입갱부·걸이대·번인의 말을 등 번호로 이어 살아 나온 7번 막장 운반부를 찾는다(선택형 4칸).
// 근거: design/puzzles/03-koki.md 「방 1」, design/themes/03-koki.md 「방 1」 배치표, 원작 1·2·3절.
// 검사: tools/puzzles/03-koki/room01.py
G.registerRoom('03-koki', 1, {
  title: '권양장과 감시소',
  intro: '오전 10시 50분, 수직갱 바닥. 20분 전 7번 막장의 불을 철문과 점토로 봉인했고, 채탄부 하나가 안에 갇혔다. 계장이 살아 나온 운반부 여자를 데려오라고 한다.',
  cards: [
    { id: 'r1-slip', title: '떨어진 전표', text: '좌편반 7번 막장　2회\n(빨간 둥근 도장 ‘권양장’)　№ 3418', item: 'denpyo' },
    { id: 'r1-stub', title: '부본의 №3418', text: '№3418　하-122　9시 40분　2회', at: 'tally', if: 'stub.open' },
    { id: 'r1-log', title: '입갱부의 하-122', text: '하-122　오시나　6시　10시 20분 넘어\n등 없음', at: 'log' },
    { id: 'r1-log97', title: '입갱부의 하-97', text: '하-97　이와타로　6시　10시 20분 넘어', at: 'log' },
    { id: 'r1-rack', title: '걸이대의 빈 칸', text: '빈 칸: 118·119·120·121·122·123·124.', at: 'rack' },
    { id: 'r1-banin', title: '내려오지 않은 둘', text: '둘을 태워 올려 보낸 뒤로 그 두 사람은 한 번도 내려오지 않았습니다.', at: 'banin', if: 'w.talk' },
  ],
  place: '권양장',
  stand: [4.9, 8.2], face: 'n',   // 권양장 가운데 레일 곁에서 북쪽을 보면 케이지, 감시소, 전표 창구, 떨어진 종이가 한눈에 든다(QA 11/27: [4.4, 0.8]은 케이지 안이었다)
  size: [8.0, 16.0], height: 5.0, cut: 's',
  floor: '#3a3631', floorTile: 1.0, floorStyle: 'gravel',
  wall: '#76402d', walls: { n: '#55524c' }, skirting: 0x2a201a,
  mood: 'dusk',
  ambience: ['hum', 'drip'],
  lights: [
    { at: [1.8, 2.9, 0.7], color: '#ffe0a6', power: 1.4, range: 8 },
    { at: [7.3, 2.9, 6.0], color: '#ffe0a6', power: 1.3, range: 8 },
    { at: [7.3, 2.9, 12.0], color: '#ffe0a6', power: 1.1, range: 8 },
    { at: [0.7, 2.9, 12.0], color: '#ffe0a6', power: 1.1, range: 8 },
    { at: [1.3, 2.0, 4.2], color: '#ffe0a6', power: 0.5, range: 3 },
  ],
  start: [3.0, 13.6],
  items: {
    denpyo: {
      name: '떨어져 있던 운반 전표', model: 'denpyo',
      look: `<div class="paper">주에쓰 탄광 주식회사　운반 전표　다키구치갱 권양장
<b>좌편반 7번 막장</b>　　<b>2회</b>
(빨간 둥근 도장 ‘권양장’)　　　　　　№ 3418</div><p>운반부가 실은 탄차를 권양장에 넘길 때마다 받는 쪽지다. 누가 받았는지는 어디에도 없다.</p>`,
    },
    mylamp: {
      name: '예비 안전등 ‘예비 3호’', model: 'wolf-lamp', opts: { num: '예비 3호', lit: true },
      look: '감시소 번인이 켜 준 울프 안전등 ‘예비 3호’. 기름통은 번인의 자석으로만 열린다. 이 등이 없으면 편반에 들어갈 수 없다.',
    },
  },
  props: [
    // ── 북벽: 수직갱 ──
    { id: 'cage', model: 'shaft-cage', at: [4.0, 0], rot: 0, name: '제1수직갱 케이지',
      look: '‘제1수직갱’. 지상까지 500자. 사람도 탄차도 이 케이지 하나로 오르내린다. 흰 띠를 칠한 차단봉이 내려져 있다.' },
    { id: 'signal', model: 'signal-board', at: [6.4, 0], rot: 0, name: '권양 신호판과 신호종',
      look: `<div class="paper"><b>신호</b>
1타　정지
2타　올림
3타　내림
4타　사람 탐
연타　위험</div><p>놋쇠 징을 치는 수로 지상 권양실에 알린다. 번인 말로는, 사람을 태울 때는 먼저 4타를 쳐서 사람이 탔다고 알리고 그다음 올리거나 내리는 신호를 친다.</p>` },
    { model: 'bracket-lamp', at: [1.8, 0], rot: 0, solid: false, deco: true },
    { model: 'bracket-lamp', at: [8.0, 6.0], rot: -90, solid: false, deco: true },
    { model: 'bracket-lamp', at: [8.0, 12.0], rot: -90, solid: false, deco: true },
    { model: 'bracket-lamp', at: [0, 12.0], rot: 90, solid: false, deco: true },

    // ── 레일과 탄차 ──
    { model: 'rail-straight', at: [4.0, 3.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [4.0, 5.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [4.0, 7.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [4.0, 9.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [4.0, 11.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [4.0, 13.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [4.0, 15.0], rot: 0, deco: true },
    { model: 'rail-points', at: [4.6, 5.0], rot: 0, solid: false, deco: true },
    { model: 'rail-straight', at: [5.8, 9.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [5.8, 11.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [5.8, 13.0], rot: 0, deco: true },
    { model: 'rail-straight', at: [5.8, 15.0], rot: 0, deco: true },
    { model: 'tub', at: [4.0, 3.2], y: 0.156, rot: 180, opts: { load: true, no: '41' }, deco: true },
    { id: 'empties', model: 'tub', at: [5.8, 10.5], y: 0.156, rot: 0, opts: { no: '34' }, name: '비워져 내려온 빈 탄차',
      look: '운반부는 여기서 빈 탄차를 받아 자기 막장으로 끌고 돌아간다. 꽁무니 끝보에 안전등을 거는 못이 하나 박혀 있다. 앞 끝보에는 못이 없다.' },
    { model: 'tub', at: [5.8, 12.4], y: 0.156, rot: 0, opts: { no: '27' }, deco: true },

    // ── 감시소 ──
    { id: 'booth', model: 'lookout-booth', at: [1.3, 4.2], rot: 90, name: '감시소',
      look: '세로 간판 ‘감시소’. 입갱할 때마다 번인이 이 창에서 번호 붙은 안전등을 검사해 내주고, 나갈 때 돌려받아 걸이대에 건다. 창 선반에 입갱부와 자석 개폐기가 놓였다.' },
    { id: 'banin', model: 'common:person', at: [1.4, 6.15], rot: 90, opts: { top: 'jacket', topColor: '#2f3340', bottomColor: '#2a2c33', hat: 'cap', hatColor: '#23252c', hairColor: '#8a8580', height: 1.6 }, name: '감시소 번인',
      look: '희끗희끗한 머리의 감시소 번인. 사람은 이름이 아니라 등 번호로 기억한다고 한다.',
      looks: [{ if: 'w.talk', text: '<div class="paper">번인의 말 — "10시 20분을 조금 넘긴 무렵이었습지요. 큰 사내 하나가 등도 없는 여자를 안고 케이지 앞으로 왔습니다. 여자는 등을 갖고 있지 않아 그 칸에 ‘등 없음’이라고 적어 두었지요. 둘을 태워 올려 보낸 뒤로 그 두 사람은 한 번도 내려오지 않았습니다."</div>' }],
      actions: [{ label: '10시 넘어 올라간 사람을 묻는다', if: '!w.talk', set: 'w.talk', say: '번인이 모자를 고쳐 쓰고 기억을 더듬는다.' }] },
    { id: 'log', model: 'entry-log', at: [2.3, 4.0], y: 1.04, rot: 90, name: '입갱부',
      look: `<p>감시소 창 선반의 장부. ‘쇼와 12년 4월　일　1번 교대’</p><table>
<tr><th>번호</th><th>이름</th><th>입갱</th><th>출갱</th></tr>
<tr><td>하-95</td><td>도메키치</td><td>6시</td><td></td></tr>
<tr><td>하-96</td><td>겐지</td><td>6시</td><td></td></tr>
<tr><td>하-97</td><td>이와타로</td><td>6시</td><td>10시 20분 넘어</td></tr>
<tr><td>하-118</td><td>도메</td><td>6시</td><td></td></tr>
<tr><td>하-119</td><td>다쓰고로</td><td>6시</td><td></td></tr>
<tr><td>하-120</td><td>쓰네키치</td><td>6시</td><td></td></tr>
<tr><td>하-121</td><td>미네키치</td><td>6시</td><td></td></tr>
<tr><td>하-122</td><td>오시나</td><td>6시</td><td>10시 20분 넘어<br><span style="color:#9a2a1e">등 없음</span></td></tr>
<tr><td>하-123</td><td>요시</td><td>6시</td><td></td></tr>
<tr><td>하-124</td><td>간타</td><td>6시</td><td></td></tr>
</table><p>출갱 칸이 빈 사람은 아직 갱 안에 있다.</p>` },
    { id: 'magnet', model: 'magnet-key', at: [2.3, 4.65], y: 1.04, rot: 90, name: '안전등 자석 개폐기',
      look: '울프 안전등은 기름통 속 빗장을 이 자석으로 당겨야만 열린다. 그러니 갱부는 제 손으로 등을 열어 불을 다시 켜지도, 맨불을 만들지도 못한다.',
      looks: [{ if: 'got_mylamp', text: '방금 내 예비등도 이 받침 위에서 열렸다 닫혔다.' }] },
    { id: 'spare', model: 'wolf-lamp', at: [2.3, 3.45], y: 1.04, rot: 90, opts: { num: '예비 3호' }, if: '!got_mylamp', name: '예비 안전등',
      look: '선반의 꺼진 예비 안전등 ‘예비 3호’. 사무원이라도 편반에 들어가려면 등이 있어야 한다.',
      actions: [{ label: '번인에게 켜 달라고 한다', give: 'mylamp', say: '번인이 자석 받침에서 빗장을 풀어 심지에 불을 붙이고 다시 잠갔다. 이제 자석 없이는 아무도 이 등을 열 수 없다.' }] },
    { id: 'rack', model: 'lamp-rack', at: [0, 7.5], rot: 90, opts: { hung: [0, 1, 2, 10, 11, 12, 13, 14, 15] }, name: '안전등 걸이대(번호판)',
      look: '번호판 ‘하-115’~‘하-130’의 걸이대. 입갱할 때 번인이 등을 내주고, 갱 밖으로 나가는 사람이 등을 돌려주면 다시 그 칸에 건다.<br><br>걸린 칸: 115·116·117, 125~130(오후에 들어올 2번 교대의 등).<br>빈 칸: 118·119·120·<b>121</b>·<b>122</b>·123·124. (90번대는 감시소 안쪽의 다른 걸이대에 있다.)' },
    { id: 'clock', model: 'wall-clock', at: [0, 9.4], rot: 90, opts: { time: '10:50' }, name: '팔각 괘종시계',
      look: '10시 50분. 7번 막장의 철문 틈을 다 바른 지 20분이 지났다.' },

    // ── 동벽: 전표 창구와 전화 ──
    { id: 'tally', model: 'tally-desk', at: [7.1, 3.4], rot: -90, name: '권양장 전표 창구',
      look: '운반부가 실은 탄차를 케이지에 넘기면 계원이 여기서 전표를 한 장 떼어 준다. 떼어 준 장마다 남는 부본이 묶여 있다.',
      looks: [{ if: 'stub.open', text: `<div class="paper"><b>운반 전표 부본</b>　좌편반　4월　일
일련번호　등 번호　시각　　　회차
№3401　하-122　7시 40분　1회
№3403　하-118　7시 55분　1회
№3406　하-123　8시 15분　1회
№3411　하-118　9시 10분　2회
№3414　하-123　9시 25분　2회
№3418　하-122　9시 40분　2회
　　　　10시부터 좌편반 운반 중지</div><p>계원 말: "부본에는 막장 이름을 안 적습니다. 막장은 운반부에게 주는 쪽에만 붓으로 쓰지요."</p>` }],
      actions: [{ label: '계원에게 전표 부본을 보여 달라고 한다', if: '!stub.open', set: 'stub.open', say: '계원이 부본 묶음을 풀어 책상에 펼쳤다. 오늘 아침 좌편반 몫이다.' }],
      use: {
        denpyo: { set: 'stub.open', say: '전표를 내밀자 계원이 부본에서 일련번호를 찾았다. "3418번이라… 9시 40분, 하-122 등을 든 운반부한테 준 두 번째 장이군요."' },
      } },
    { model: 'common:person', at: [7.72, 3.4], rot: -90, opts: { top: 'jacket', topColor: '#4a4238', bottomColor: '#3a3530', hat: 'cap', hatColor: '#3a3530', height: 1.65 }, deco: true },
    { id: 'phone', model: 'magneto-phone', at: [8.0, 5.2], rot: -90, opts: { label: '갱내선' }, name: '갱내선 전화',
      look: '사무소로 이어지는 벽걸이 전화. 손잡이를 돌리면 계장이 받는다.',
      lock: {
        id: 'report', log: '떨어진 전표와 입갱부, 걸이대, 번인의 말을 등 번호로 이었다. 7번 막장에서 살아 나온 오시나의 등은 하-122이고, 그녀는 등도 없이 이와타로에게 안겨 올라가 지금 갱 밖 사택에 있다. 그녀의 등은 갱 안에 남았다.', type: 'choice', button: '계장에게 보고한다', labels: ['등 번호', '지금 있는 곳', '그 여자의 등', '함께 올라간 사람'],
        slotOptions: [
          ['하-118', '하-120', '하-121', '하-122', '하-123'],
          ['7번 철문 앞', '구호실', '수평갱 어딘가', '갱 밖(사택)'],
          ['갖고 나갔다', '걸이대에 있다', '갱 안에 남았다'],
          ['도메키치', '겐지', '이와타로', '미네키치', '혼자 올라갔다', '올라가지 않았다'],
        ],
        answer: ['하-122', '갱 밖(사택)', '갱 안에 남았다', '이와타로'], maxTries: 3,
        cards: ['r1-stub', 'r1-log', 'r1-rack', 'r1-log97', 'r1-banin'],
        aha: '№3418은 하-122, 오시나의 등이다. 그녀는 등 없이 나갔고 122 칸은 비었다. 같은 때 나간 이와타로와 올라가 내려오지 않았다.',
        prompt: '손잡이를 돌리자 계장이 받는다. "그래, 7번 막장 운반부 여자는 찾았나?"<br>수첩을 보며 네 가지를 말한다. 그 여자의 <b>등 번호</b>, <b>지금 있는 곳</b>, 그 여자의 <b>등은 어떻게 됐는지</b>, 그리고 <b>누구와 함께 올라갔는지</b>.',
      } },

    // ── 바닥 ──
    { id: 'slip', model: 'denpyo', at: [3.1, 2.4], rot: 30, take: 'denpyo', name: '바닥에 떨어진 종이',
      look: '케이지 앞 차단봉 밑에 운반 전표 한 장이 떨어져 있다.' },
    { model: 'aux-fan', at: [6.8, 14.6], rot: 0, deco: true },
  ],
  solution: '하-122 / 갱 밖(사택) / 갱 안에 남았다 / 이와타로. 전표 №3418은 부본에서 ‘하-122’(9시 40분, 2회)다. 입갱부에는 오시나가 ‘10시 20분 넘어’ 나갔고 ‘등 없음’, 같은 때 나간 사람은 이와타로뿐이며 번인은 "큰 사내가 등 없는 여자를 안고 탔다, 그 뒤로 내려오지 않았다"고 한다. 걸이대의 122 칸은 비어 있으니 그녀의 등은 돌아오지 않았다.',
  hints: [
    '케이지 앞에 떨어진 전표를 주워 보세요. 그리고 전표 창구, 감시소 창 선반의 입갱부, 감시소 옆 벽의 걸이대, 감시소 번인의 말을 차례로 보세요.',
    '전표를 손에 들고 전표 창구를 조사하면 계원이 부본에서 그 일련번호를 찾아 줍니다. 그렇게 얻은 등 번호를 입갱부에서 찾고, 같은 시각에 나간 사람과 ‘등 없음’, 걸이대의 빈 칸을 함께 보세요.',
    '전표를 부본에서 찾아 얻은 등 번호를 입갱부와 걸이대에 대 보세요. 같은 시각에 나간 사람은 누구인지, ‘등 없음’은 무슨 뜻인지, 걸이대의 그 번호 칸이 비어 있는 것은 무엇을 말하는지 번인의 말과 이어 보세요. 네 칸을 그 순서대로 채우면 됩니다.',
  ],
  fragment: {
    title: '7번 막장의 여자',
    text: '"사택인가. 알았네, 순사를 올려 보내지." 계장은 그 말만 하고 전화를 끊었다. 번인이 입갱부를 덮으며 알려 주었다. 오시나 — 올봄 7번 막장 채탄부 미네키치에게 시집온 운반부다. 그녀를 안고 올라간 사내는 부모를 여읜 그녀의 하나뿐인 혈육, 오빠 이와타로. 그리고 미네키치는 6시에 내려와 아직 올라오지 않았다. 지금 저 철문 안에 있다.<br><br>한 시간쯤 지나 순사가 두 사람을 데리고 내려왔다. 잠옷 바람의 오시나는 사무소 판자벽에 기대어 풀어 헤친 머리로 얼굴을 가린 채, 같은 이야기를 몇 번이고 되풀이했다. 나는 그 말을 한 자도 빼지 않고 받아 적었다.',
  },
});
