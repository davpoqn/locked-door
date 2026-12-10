// 〈봉인된 갱도〉 방 2: 일곱 번째 막장 — 오시나의 기억. 꽁무니 못에 등을 걸고, 갈림길 레버를 넘기고, 어둠 속에 안긴 뒤 폭발에서 달아난다. 마지막에 그 기억을 조서 다섯 칸으로 적는다(선택형 5칸).
// 근거: design/puzzles/03-koki.md 「방 2」, design/themes/03-koki.md 「방 2」 배치표, 원작 1절(5절 오시나 재심문, 6절 곡괭이).
// 수위: 포옹은 성적으로 보이지 않게, 감독의 따귀와 기사의 내동댕이침은 말과 소리로만(정독 노트 10-4). 어둠 속 남자는 얼굴 없는 검은 그림자 표지로만 세운다.
// 검사: tools/puzzles/03-koki/room02.py
G.registerRoom('03-koki', 2, {
  title: '일곱 번째 막장',
  intro: '10시 조금 전, 두 번째 전표를 받고 빈 탄차를 끌고 좌편반으로 돌아왔다. 급커브 너머가 7번, 우리 부부의 막장이다.',
  cards: [
    { id: 'r2-nail', title: '꽁무니의 못', text: '꽁무니 끝보에 등을 거는 못이 하나 박혀 있다. 앞 끝보에는 못이 없다.', at: 'tub' },
    { id: 'r2-dark', title: '앞을 못 비추는 등', text: '빛은 탄차 틀에 가려 앞으로는 나가지 못하고, 꽁무니 뒤의 땅 — 내 발밑과 지나온 레일만 둥글게 비춘다.', at: 'tub', if: 'lamp.hung' },
    { id: 'r2-arms', title: '등 없는 그이', text: '그이의 두 팔이 나를 감쌌다. 손에도 허리에도 등은 없었다.', at: 'man', if: 'kick' },
    { id: 'r2-clang', title: '막장 가까이 쇳소리', text: '막장 가까이, 작은 점이 된 등불 쪽에서 레일 위의 무언가에 부딪힌 듯 챙그랑! 날카로운 쇳소리.', at: 'man', act: '멀어지는 등불을 바라본다' },
    { id: 'r2-shadow', title: '쓰러진 그림자', text: '뒤의 그림자가 갑자기 털썩 쓰러졌다. 7번 막장 안, 철문 안쪽에서였다.', at: 'shadow' },
    { id: 'r2-fall', title: '철문 앞의 감독', text: '넘어지며 돌아본 그때, 전등 빛은 7번 철문 앞까지 환히 닿아 있었다. 문 앞의 감독 말고는 레일과 침목뿐이었다.', at: 'pts', if: 'fell' },
  ],
  place: '7번 막장',
  view: 'top',   // 긴 갱도와 칸막이로 나뉜 구간이라 조감이 낫다
  size: [12.0, 18.0], height: 2.3, cut: 'w',
  floor: '#26231f', floorTile: 1.0, floorStyle: 'gravel',
  wall: '#1c1b1f', skirting: 0x111012,
  mood: 'lamp',
  ambience: ['drip'],
  // 편반 띠(z 0~3.6)와 7번 채탄갱(x 5.9~8.1). 나머지는 탄층.
  partitions: [
    { from: [0, 3.6], to: [12, 3.6], gaps: [[6.35, 7.65]], h: 1.2, t: 0.2, color: '#1c1b1f' },
    { from: [5.9, 3.6], to: [5.9, 18], h: 1.2, t: 0.2, color: '#1c1b1f' },
    { from: [8.1, 3.6], to: [8.1, 18], h: 1.2, t: 0.2, color: '#1c1b1f' },
  ],
  lights: [   // QA 11/27: 방 조명이 쌓이던 엔진 버그를 고치니 화면이 거의 검어(평균 밝기 8~11/255) 늘 켜진 등의 세기 2배, 닿는 거리 1.8배
    { at: [3.0, 1.9, 0.4], color: '#d9b46c', power: 1.6, range: 9 },
    { at: [10.0, 1.9, 0.4], color: '#d9b46c', power: 1.6, range: 9 },
    { at: [1.2, 0.3, 1.2], color: '#ffd27a', power: 0.7, range: 2.5, if: 'lamp.hung&!push' },
    { at: [7.0, 0.3, 3.9], color: '#ffd27a', power: 0.7, range: 2.5, if: 'push&!kick' },
    { at: [7.0, 0.3, 13.4], color: '#ffd27a', power: 0.5, range: 2.2, if: 'kick&!boom' },
    { at: [7.0, 1.2, 14.6], color: '#ff7a2a', power: 2.8, range: 9, if: 'boom&!fell' },
    { at: [7.0, 1.0, 9.0], color: '#ff6a1e', power: 1.6, range: 6, if: 'boom&!fell' },
    { at: [7.0, 1.0, 4.4], color: '#ff5a1a', power: 0.5, range: 2.5, if: 'fell' },
  ],
  start: [0.9, 2.7],
  startItems: ['denpyo', 'olamp'],
  items: {
    denpyo: {
      name: '오늘 두 번째 전표', model: 'denpyo',
      look: '<div class="paper">운반 전표　<b>좌편반 7번 막장</b>　<b>2회</b>　(‘권양장’ 도장)　№ 3418</div><p>권양장에서 받은 두 번째 전표. 오늘은 한 번 더 다녀와야 한다.</p>',
    },
    olamp: {
      name: '내 안전등 ‘하-122’', model: 'wolf-lamp', opts: { num: '하-122', lit: true },
      look: '내 울프 안전등 ‘하-122’. 불은 내 손으로 끌 수도 다시 켤 수도 없다. 늘 탄차 꽁무니 못에 걸고 다닌다.',
    },
  },
  props: [
    // ── 편반(북쪽 띠) ──
    { model: 'vent-main', at: [1.5, 0], rot: 0, solid: false, deco: true },
    { model: 'vent-main', at: [3.5, 0], rot: 0, solid: false, deco: true },
    { model: 'vent-main', at: [10.5, 0], rot: 0, solid: false, deco: true },
    { model: 'wire-lamp', at: [3.0, 0], rot: 0, solid: false, deco: true },
    { model: 'wire-lamp', at: [10.0, 0], rot: 0, solid: false, deco: true },
    { model: 'rail-straight', at: [1.0, 1.2], rot: 90, deco: true },
    { model: 'rail-straight', at: [3.0, 1.2], rot: 90, deco: true },
    { model: 'rail-straight', at: [7.0, 1.2], rot: 90, deco: true },
    { model: 'rail-straight', at: [9.0, 1.2], rot: 90, deco: true },
    { model: 'rail-straight', at: [11.0, 1.2], rot: 90, deco: true },
    { model: 'rail-curve', at: [6.2, 2.4], rot: -90, deco: true },
    { id: 'pts', model: 'rail-points', at: [5.0, 1.2], rot: -90, solid: false, state: { thrown: 'pts.thrown' }, name: '마지막 갈림길(전철기)',
      look: '7번 막장으로 갈라지는 마지막 분기점의 손 전철기. 여기서 급커브를 꺾으면 7번 막장이다.',
      looks: [
        { if: '!pts.thrown', text: '레버가 곧은 쪽에 누워 있다. 이대로 밀면 탄차는 편반 끝 물 마시는 곳까지 곧장 굴러간다.' },
        { if: 'pts.thrown&!boom', text: '레버를 갈래 쪽으로 넘겼다. 레일이 7번 막장 쪽으로 물렸다.' },
        { if: 'boom&!fell', text: '편반 전등 빛이 여기까지 닿는다.' },
        { if: 'fell', text: '여기서 레일에 발이 걸려 넘어졌다. 넘어지며 돌아본 그때, 전등 빛은 7번 철문 앞까지 환히 닿아 있었다. 문 앞의 감독 말고는 레일과 침목뿐이었다.' },
      ],
      actions: [
        { label: '레버를 갈래 쪽으로 넘긴다', if: '!pts.thrown', set: 'pts.thrown', say: '쇠공 추를 넘기자 레일이 철컥 하고 7번 막장 쪽으로 물렸다.' },
        { label: '편반 전등 밑으로 뛰어나간다', if: 'boom&!fell', set: 'fell', say: '편반 전등 빛 속으로 굴러 나오다 엉킨 레일에 발이 걸려 넘어졌다. 돌아보니 폭음을 듣고 달려온 감독이 7번 철문을 벌써 닫기 시작하고 있었다. 미네키치는 아직 나오지 않았다.' },
      ] },
    { id: 'tub', model: 'tub', at: [2.2, 1.2], y: 0.156, rot: 90, if: '!push', state: { lamp: (st) => (st.flags['lamp.hung'] ? 'rear' : '') }, opts: { no: '34' }, name: '빈 탄차',
      look: '앞(동쪽)으로 밀고 가는 빈 탄차. 꽁무니 끝보에 등을 거는 못이 하나 박혀 있다. 앞 끝보에는 못이 없다.',
      looks: [{ if: 'lamp.hung', text: '빛은 탄차 틀에 가려 앞으로는 나가지 못하고, 꽁무니 뒤의 땅 — 내 발밑과 지나온 레일만 둥글게 비춘다. 탄차 앞쪽은 어둡다.' }],
      use: { olamp: { set: 'lamp.hung', consume: true, say: '늘 하던 대로 등을 꽁무니 끝보의 못에 걸었다.' } },
      actions: [
        { label: '탄차를 민다', if: '!lamp.hung|!pts.thrown', say: '아직이다. 등을 꽁무니에 걸고, 갈림길 레버도 7번 막장 쪽으로 넘겨 두어야 한다.' },
        { label: '탄차를 밀고 7번 막장으로 들어간다', if: 'lamp.hung&pts.thrown', set: 'push', say: '탄차를 밀고 급커브를 꺾어 7번 막장 입구로 들어선다. 안은 캄캄하다. 막장 쪽에도 불빛 하나 없다.' },
      ] },

    // ── 7번 철문(편반 남쪽 벽) ──
    { id: 'doorOpen', model: 'fire-door-kiriha', at: [7.0, 3.6], rot: 180, opts: { open: true, seal: 'none', through: true }, solid: false, if: '!fell', name: '7번 철문',
      look: '7번 막장 입구의 철 방화문. 지금은 활짝 열려 있다. 빗장은 바깥(편반 쪽)에만 달렸다.' },
    { id: 'doorShut', model: 'fire-door-kiriha', at: [7.0, 3.6], rot: 180, opts: { seal: 'none' }, if: 'fell', name: '닫힌 7번 철문',
      look: '감독이 빗장을 걸었다. 팔에 매달리자 따귀가 날아왔고, 뒤이어 달려온 기사에게 갱도 위로 내던져졌다. 공수가 달려오고, 남편의 부모가 달려왔다. 누군가 나를 안아 올렸다. 오빠였다. 거기서 기억이 끊긴다.',
      lock: {
        id: 'statement', log: '오시나의 기억을 따라 조서를 채웠다. 등은 탄차 꽁무니 못에 걸었고, 7번 막장의 그 사람은 두 팔이 빈 채 등이 없었다. 쇳소리는 막장 가까이에서 났고, 돌아봤을 때 철문 앞에는 문을 닫는 감독뿐, 나와 문 사이에는 아무도 없었다.', type: 'choice', button: '조서를 채운다', labels: ['내 등불', '그 사람의 등', '쇳소리 난 곳', '철문 앞', '나와 문 사이'],
        slotOptions: [
          ['내 손에', '탄차 앞', '탄차 꽁무니', '동바리 못'],
          ['들고 있었다', '가려 두었다', '없었다'],
          ['급커브', '입구 안쪽', '막장 가까이'],
          ['미네키치', '감독', '아무도 없음'],
          ['미네키치', '그림자 하나', '아무도 없음'],
        ],
        answer: ['탄차 꽁무니', '없었다', '막장 가까이', '감독', '아무도 없음'], maxTries: 3,
        cards: ['r2-nail', 'r2-arms', 'r2-clang', 'r2-fall', 'r2-shadow'],
        aha: '등은 꽁무니 못에 걸었고, 그이의 손엔 등이 없었다. 쇳소리는 막장 가까이. 돌아보니 철문 앞엔 감독뿐, 그림자는 문 안쪽에서 쓰러졌다.',
        prompt: '사무소. 사무원이 조서를 펴고 묻는다. 그때 <b>내 등불은 어디에</b> 있었나. 어둠 속의 그 사람은 <b>등을 어떻게</b> 하고 있었나. 쇳소리는 <b>어디서</b> 났나. 넘어져 돌아봤을 때 <b>철문 앞</b>에는 누가 있었나. 그때 <b>나와 철문 사이</b>에는 무엇이 있었나.',
      } },

    { id: 'kantoku', model: 'common:person', at: [7.0, 2.35], rot: 0, opts: { top: 'jacket', topColor: '#2b2a28', bottomColor: '#24221f', hat: 'cap', hatColor: '#1d1c1a', height: 1.74 }, solid: false, if: 'fell', name: '철문을 닫는 감독',
      look: '아사카와 감독. 남다른 완력의 사내가 빗장에 손을 걸고 철문을 밀어 닫고 있다. 폭음을 듣고 달려왔다고 했다.' },

    // ── 7번 채탄갱 ──
    { model: 'rail-straight', at: [7.0, 4.6], rot: 0, deco: true },
    { model: 'rail-straight', at: [7.0, 6.6], rot: 0, deco: true },
    { model: 'rail-straight', at: [7.0, 8.6], rot: 0, deco: true },
    { model: 'rail-straight', at: [7.0, 10.6], rot: 0, deco: true },
    { model: 'rail-straight', at: [7.0, 12.6], rot: 0, deco: true },
    { model: 'rail-straight', at: [7.0, 14.6], rot: 0, deco: true },
    { model: 'rail-straight', at: [7.0, 16.6], rot: 0, deco: true },
    { model: 'coal-wall', at: [7.0, 18.0], rot: 180, deco: true },
    { model: 'pick', at: [7.0, 15.5], rot: 90, if: '!boom', deco: true },
    { id: 'tub1', model: 'tub', at: [7.0, 4.9], y: 0.156, rot: 0, opts: { lamp: 'rear', no: '34' }, if: 'push&!kick', name: '7번 막장 입구의 탄차',
      look: '꽁무니 등불은 내 발밑과 지나온 레일만 비춘다. 탄차 앞은 캄캄하다. 그래도 안다. 입구 안쪽, 늘 그 자리에 그이가 서 있다.',
      actions: [{ label: '꽁무니를 걷어차고 그이에게 뛰어든다', set: 'kick', say: '꽁무니를 힘껏 걷어차고, 어둠 속의 그이 품으로 뛰어들었다. 빈 탄차는 혼자 덜컹덜컹 안쪽으로 굴러간다.' }] },
    { id: 'man', model: 'common:person', at: [6.45, 6.9], rot: 180, opts: { ghost: true, ghostColor: '#0b0b10', height: 1.66 }, solid: false, if: 'push&!boom', name: '어둠 속의 그이',
      look: '등불 하나 없는 어둠. 늘 그 자리에서 나를 기다리는 그이. 얼굴은 보이지 않는다.',
      looks: [
        { if: 'kick', text: '그이의 두 팔이 나를 감쌌다. 손에도 허리에도 등은 없었다. 안긴 채, 혼자 멀어져 가는 빈 탄차와 꽁무니의 희미한 등불을 보았다. 등불은 점점 작아져 막장 가까이에서 한 점이 되었다. 그이는 그 불빛을 등지고 서 있어 검은 그림자였다.' },
      ],
      actions: [{ label: '멀어지는 등불을 바라본다', if: 'kick&!boom', set: 'boom', say: '막장 가까이, 작은 점이 된 등불 쪽에서 레일 위의 무언가에 부딪힌 듯 챙그랑! 날카로운 쇳소리. 탄차가 크게 흔들리고 등불이 못에서 빠져 레일 위로 떨어졌다. 순간, 섬광. 안쪽 네 벽에 불이 옮겨붙는다. 나는 입구 쪽으로 뛰었다.' }] },
    { id: 'shadow', model: 'common:person', at: [7.0, 8.4], rot: 180, opts: { ghost: true, ghostColor: '#141016', height: 1.66 }, solid: false, if: 'boom&!fell', name: '등 뒤의 발소리',
      look: '등 뒤에서 남자 발소리. 불길을 등진 땅 위에 그림자가 둘 — 내 것과 또 하나. 그이도 따라 나온다. 입구에 닿기 전, 뒤의 그림자가 갑자기 털썩 쓰러졌다. 7번 막장 안, 철문 안쪽에서였다.' },
  ],
  solution: '탄차 꽁무니 / 없었다 / 막장 가까이 / 감독 / 아무도 없음. 등은 꽁무니 못에 걸었다(앞 끝보엔 못이 없다). 7번 막장은 캄캄했고 그이의 두 팔은 비어 있었으며 불빛은 멀어지는 내 등불뿐이었다. 쇳소리는 등불이 막장 가까이에서 한 점이 되었을 때 났다. 돌아봤을 때 전등 빛은 철문 앞까지 닿았고 거기엔 문을 닫는 감독뿐, 뒤따르던 그림자는 철문 안쪽에서 쓰러졌다.',
  hints: [
    '손에 든 등을 탄차에 써서 꽁무니 못에 걸고, 마지막 갈림길 레버를 넘긴 뒤 탄차를 미세요. 7번 막장 안에서는 탄차, 어둠 속의 그이, 등 뒤의 발소리, 갈림길을 차례로 조사하세요. 기억이 끊기면 닫힌 철문에서 조서를 채웁니다.',
    '탄차에는 꽁무니에만 못이 있습니다. 그이 곁에서 본 불빛, 쇳소리가 나기 직전 등불이 있던 곳, 뒤의 그림자가 쓰러진 곳, 넘어진 갈림길에서 돌아봤을 때 전등 빛이 닿은 곳을 함께 떠올리세요.',
    '탄차에서 등을 걸 수 있는 자리는 정해져 있고, 쇳소리가 난 순간 내 등불과 그이의 두 팔이 어디에 있었는지는 기억이 말해 줍니다. 돌아봤을 때 전등 빛이 닿은 곳에 누가 있었는지, 내 뒤의 그림자는 어느 쪽에서 쓰러졌는지를 이어서 다섯 칸을 채우세요.',
  ],
  fragment: {
    title: '안에 갇힌 사람',
    text: '오시나의 이야기는 처음부터 끝까지 한 치도 어긋나지 않았다. 몇 번을 물어도 같은 자리에서 같은 말로 끝났다. "그이가 아직 안에 있는데, 감독님이 문을 닫았습니다."<br><br>10시 30분, 공수 후루이가 흙손으로 철문 틈을 다 발랐을 때 안은 이미 불바다였고, 쇠문은 소리 없이 달아올랐다. 채탄갱은 탄층 속에 옆으로 판 우물 같은 것이어서, 철문을 닫은 입구 말고는 개미 한 마리 기어 나올 구멍도 없다.<br><br>나는 조서 끝에 적었다. 7번 막장 채탄부 미네키치, 발화갱 안에 남음. 그 한 줄을 적는 동안 계장은 주판을 놓고 있었다.',
  },
});
