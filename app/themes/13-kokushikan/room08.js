// 〈흑사관〉 방 8: 무구실 — 창 높이·기포·주석 잔으로 햇빛 초점을 시위에 맞추고 라미의 흰 가루로 저절로 쏜 활을 가린다(선택형 3칸).
// 3장 되돌아오기: 창유리 물방울(mistnote)을 들고 방 1 분수로 가 踏み石을 밟아야($rainbow) 支倉이 올라온다.
// 근거: design/puzzles/13-kokushikan.md 「방 8」, design/themes/13-kokushikan.md 「방 8」, 원작 五-二·六-一·七-一·七-二.
// 수위: 화살에 매달린 사람은 없다. 창살의 화살에 붉은 머리카락 몇 가닥만. 검사: tools/puzzles/13-kokushikan/room08.py
G.registerRoom('13-kokushikan', 8, {
  title: '무구실',
  place: '무구실',
  intro: '1월 30일 오후, 며칠 만에 갠 하늘. 본관 정면 2층 현무암 방에서 화살 한 대가 창살에 박혔다.',
  size: [8.4, 6], height: 4.5, view: 'fp', stand: [2.6, 2.2], face: 's',   // 서는 자리: 등 높은 의자가 가운데를 막아 옮김(qa-1127)
  floor: '#57534d', floorTile: 0.9, floorStyle: 'tile', wall: '#3e3d3b', skirting: 0x2e2c2a,
  mood: 'day',
  ambience: ['wind'],
  lights: [{ at: [2.6, 2.4, 5.4], color: '#fff2d0', power: 1.2, range: 5 }, { at: [5.8, 2.4, 5.4], color: '#fff2d0', power: 0.9, range: 4 }],
  start: [4.2, 2.0],
  items: {
    mistnote: { name: '창유리 물방울 메모', icon: '🗒️', look: '무구실 창유리와 창살에 물방울. 바람 한 점 없는데 아래 분수의 물안개가 9 m 위 2층 창까지 올라왔다. 분수 디딤돌을 보러 가자.' },
  },
  props: [
    // ── 남쪽 창 ──
    { id: 'win', model: 'sash-window-bubble', at: [2.6, 6], rot: 180, opts: { drops: true }, state: { open: 'sash6', focus: 'sash6' }, name: '서쪽 2단 오르내리창',
      look: '이 방 창만 18세기 말 오르내리창이다. 안쪽 유리 위쪽에 구울 때 생긴 기포 하나, 바깥 창틀에 주석 입힌 잔 모양 장식. 덧문은 창살을 수평으로 둔 채 반쯤 열렸다. 유리와 창살에 물방울이 맺혔다 — 오늘은 무풍인데.',
      looks: [{ if: 'sash6', text: '0.6 m 올리자 햇빛이 기포에서 한 번, 주석 잔에서 또 한 번 모여 가는 줄기가 되었다. 초점이 동쪽 벽 평두 못 자리, 시위가 걸렸던 높이에 꼭 맺힌다.' }],
      actions: [
        { label: '아래 창을 0.2 m 올린다', unset: 'sash6', say: '초점이 동쪽 벽 아래쪽 바닥에 떨어진다.' },
        { label: '0.4 m 올린다', unset: 'sash6', say: '초점이 못 자리보다 한 뼘 아래 돌에 맺힌다.' },
        { label: '0.6 m 올린다', set: 'sash6', say: '초점이 못 자리에 꼭 맞았다. 돌에 손톱만 한 그을음이 있는 바로 그 자리.' },
        { label: '0.8 m 올린다', unset: 'sash6', say: '기포가 주석 잔 위로 벗어나 빛이 모이지 않는다.' },
        { label: '창밖 분수를 내려다본다', if: '!got_mistnote', give: 'mistnote', say: '9 m 아래 앞뜰의 깜짝 분수. 무풍인데 물안개가 여기까지 왔다. 누가 분수를 밟았다. 내려가 디딤돌을 보자.' },
      ] },
    { model: 'sash-window-bubble', at: [5.8, 6], rot: 180, opts: { drops: true }, deco: true },
    { id: 'arrow', model: 'ogre-arrow', at: [2.6, 6.12], y: 1.9, rot: 0, name: '창살에 박힌 도깨비 화살',
      look: '청동 네 갈래 촉, 황새 깃. 덧문 창살에 비스듬히 박혔고 붉은 머리카락 몇 가닥이 감겼다. 크리보프는 머리채가 꿰인 채 창밖에 매달렸다가 구조되었다. 화살이 온 방향을 거슬러 가면 동쪽 벽 가슴 높이.' },

    // ── 방 안 ──
    { id: 'table', model: 'stone-table', at: [4.2, 4.9], rot: 0, name: '돌 탁자',
      look: '현무암의 큰 탁자. 햇빛이 들어 밝다.' },
    { model: 'high-back-chair', at: [4.2, 4.15], rot: 0, deco: true },
    { id: 'bow', model: 'fire-crossbow', at: [8.4, 3.2], rot: -90, opts: { fired: true }, state: { ramie: 'struck' }, name: '핀란드식 불화살 쇠뇌',
      look: '전장 석 자, 꼰 끈 시위. 가슴 높이 평두 못 셋(시위 매듭 두 곳과 손잡이 밑)에 화살을 메긴 채 걸려 있었다. 지금은 벽에서 20°쯤 벌어져 바닥에 떨어졌다. 못 자리 옆 돌에 손톱만 한 그을음.',
      looks: [{ if: 'struck', text: '활 밑동을 돌 탁자에 치자 시위 속에서 흰 가루가 쏟아졌다. 길이가 다른 라미 꼰줄 두 가닥이 짜여 있었고, 둘 다 끊겼다. 라미는 열에 약해 타면 흰 가루가 된다.' }],
      actions: [{ label: '활 밑동을 돌 탁자에 쳐 본다', if: '!struck', set: 'struck', say: '탁, 탁. 시위 속에서 하얀 가루가 쏟아졌다.' }] },
    { model: 'weapon-wall', at: [0, 3.0], rot: 90, deco: true },
    { model: 'weapon-wall', at: [6.4, 0], rot: 0, deco: true },
    { model: 'maximilian-armor', at: [7.6, 5.3], rot: -135, deco: true },
    { id: 'guard', model: 'common:person', at: [1.4, 1.2], rot: 140,
      opts: { top: 'coat', topColor: '#3a3a3e', bottom: 'pants', bottomColor: '#30303a', hat: 'cap', hatColor: '#26262a', height: 1.68 },
      name: '복도의 사복 형사',
      look: '"오전 11시쯤 크리보프 부인이 노부코 씨를 데리고 와서 창을 올려라 내려라 몇 번이나 시켰습니다. 움직인 건 매번 노부코 씨고, 마지막에 0.6 m쯤 올린 채 두었지요. 2시 40분에 부인 혼자 들어가 돌 탁자 앞에 앉았다가 비명. 문 앞엔 저 혼자였고 들어간 사람은 없습니다."' },
    // ── 방 1에서 무지개를 본 뒤 올라온다 ──
    { id: 'hazekura', model: 'common:person', at: [6.6, 1.6], rot: -140, if: '$rainbow',
      opts: { top: 'coat', topColor: '#3a3634', bottom: 'pants', bottomColor: '#2e2b2a', hat: 'bowler', hatColor: '#2a2624', glasses: true, height: 1.70 },
      name: '하제쿠라 검사',
      look: '"화살은 누가 쐈나. 이 방엔 크리보프 혼자였는데."',
      lock: {
        id: 'arrow', log: '무구실에서 활이 저절로 쏜 까닭을 가렸다. 활을 쏜 것은 햇빛의 초점이고, 그 높이로 창을 맞춘 사람은 노부코이며, 분수를 밟은 사람은 레베즈다.', type: 'choice', labels: ['활을 쏜 것', '창 높이를 맞춘 사람', '분수를 밟은 사람'], button: '수첩에 적는다',
        slotOptions: [['햇빛의 초점', '크리보프', '숨은 사람', '떨어진 충격'], ['노부코', '크리보프', '레베즈', '사복 형사'], ['레베즈', '노부코', '하타타로', '에키스케']],
        answer: ['햇빛의 초점', '노부코', '레베즈'], maxTries: 3,
        prompt: '불의 정령은 무엇으로 시위를 태웠나. 그 초점이 맺히게 <b>창 높이를 맞춘 사람</b>은 누구이고, 같은 시각 <b>분수를 밟아</b> 무지개를 띄운 사람은 누구인가.',
      } },
  ],
  solution: '햇빛의 초점 / 노부코 / 레베즈. 0.6 m 올린 창의 기포와 주석 잔이 햇빛을 시위의 라미에 모아 태워 끊었고, 활이 벽에서 벌어지며 저절로 쐈습니다. 그 높이로 창을 맞춘 사람은 사복 형사가 본 노부코. 분수 디딤돌의 27 cm 덧신은 레베즈뿐입니다.',
  hints: [
    '활과 창, 화살이 박힌 자리를 보세요. 활 밑동을 탁자에 쳐 보고, 창을 여러 높이로 올려 빛이 어디 맺히는지 보세요. 창유리의 물방울도.',
    '라미는 열에 약합니다. 초점이 못 자리에 맺히는 창 높이와 사복 형사의 말을 맞대 보세요. 무풍에 물안개가 2층까지 온 까닭은 앞뜰 분수의 디딤돌에 있습니다.',
    '활이 저절로 쏜 까닭은 라미가 열에 약하다는 데서 찾고, 창을 올려 초점이 시위의 한 점에 맺히는 높이를 확인하세요. 그 높이로 창을 맞춘 사람은 사복 형사의 말과 대 보고, 분수를 밟은 사람은 디딤돌의 덧신 크기와 무풍에 물안개가 2층까지 온 까닭으로 정하세요.',
  ],
  fragment: {
    title: '무지개의 편지',
    text: '레베즈는 분수를 다섯 번 밟아 무지개를 띄웠다. 나무껍질 정자에 있던 한 사람에게 보내는, 말 없는 편지였다. 덕분에 노부코에게는 2시 40분의 알리바이가 생겼다. 그런데 그 시각 활이 쏠 자리에 창을 맞춰 둔 사람도 노부코였다.<br><br>그날 저녁, 1층 도서실 안쪽 서고. 시즈코가 재장정을 기다리는 책 칸에서 이상한 책 한 권을 찾았다고 했다.',
  },
});
