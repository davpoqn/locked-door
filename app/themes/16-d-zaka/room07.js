// 〈D언덕의 헌책방〉 방 7: 헌책방 2층 앞방·뒷방(9월 5일 밤) — 앞 창의 붙박이 格子, 뒤 창 밖 기와, 지붕 위 尺八의 방향(방 2 줄 순서)으로 2층으로는 나갈 수 없었음을 정한다(선택 3칸).
// 근거: design/puzzles/16-d-zaka.md 「방 7」, design/themes/16-d-zaka.md 「공간 7」, 원작 上(붙박이 格子, 物干の尺八). 방 구조는 원문에 없어 설계서 고증을 따른다. 두 방 사이 襖는 여름이라 걷어 두었다(칸막이 없음).
// 검사: tools/puzzles/16-d-zaka/room07.py
G.registerRoom('16-d-zaka', 7, {
  title: '2층',
  place: '헌책방 2층',
  intro: '가파른 계단 위, 맹장지를 걷어 둔 낮은 다다미 여섯 장 방 두 칸이다. 뒤 창은 열려 있고, 지붕 너머에서 퉁소 소리가 가깝다.',
  view: 'fp', stand: [2.3, 3.64], face: 'n',
  size: [4.55, 7.28], height: 2.3, cut: 's',
  floor: '#c2ae78', floorStyle: 'tile', floorTile: 0.88, wall: '#a8916c', skirting: 0x5a4232,
  mood: 'night',
  ambience: ['insects', 'crowd', 'shakuhachi'],
  lights: [
    { at: [2.275, 1.6, 0.4], color: '#c8cce0', power: 0.5, range: 4 },
    { at: [2.275, 1.2, 7.0], color: '#fff0c8', power: 0.6, range: 4 },
    { at: [4.0, 1.4, 0.8], color: '#ffd890', power: 0.4, range: 3 },
  ],
  start: [2.3, 3.64],
  props: [
    { model: 'tatami-6jo', at: [2.275, 1.82], rot: 0, deco: true },
    { model: 'tatami-6jo', at: [2.275, 5.46], rot: 0, deco: true },
    { id: 'uramado', model: 'nikai-uramado', at: [2.275, 0], rot: 0, name: '뒤 창',
      look: '더위로 열어 둔 허리 높이 창. 창 너머로 이웃 지붕들이 하늘을 등지고 검게 이어진다.',
      actions: [{ label: '몸을 내밀어 지붕을 본다', say: '처마 기와에 그을음과 먼지가 고르게 앉았다. 게다 자국 하나 없다. 퉁소는 북쪽을 보고 오른쪽(동), 한 집 건너 지붕 빨래대에서 울린다. 그 자리에선 이 창이 바로 눈앞이다.' }] },
    { id: 'degoushi', model: 'nikai-degoushi', at: [2.275, 7.28], rot: 180, name: '앞 창 격자',
      look: '촘촘한 세로 격자를 기둥에 못으로 박았다. 못대가리에 녹과 먼지가 그대로다. 격자 너머 길 건너 하쿠바이켄 창이 환하다.' },
    { id: 'tansu', model: 'tansu', at: [1.25, 3.92], rot: 0, state: { open: 'tan' }, name: '옷장', look: '삼나무 두 짝 옷장.',
      actions: [{ label: '가운데 서랍을 연다', if: '!tan', set: 'tan', say: '개어 둔 홑옷과 수건. 흐트러진 데가 없다.' }] },
    { id: 'oshi1', model: 'oshiire', at: [0, 1.82], rot: 90, state: { open: 'o1' }, name: '뒷방 벽장', look: '이불 넣는 벽장.',
      actions: [{ label: '연다', if: '!o1', set: 'o1', say: '곰팡내 나는 이불. 형사가 한 번 들춘 자국뿐, 사람은 없다.' }] },
    { id: 'oshi2', model: 'oshiire', at: [0, 5.46], rot: 90, state: { open: 'o2' }, name: '앞방 벽장', look: '고리짝 넣는 벽장.',
      actions: [{ label: '연다', if: '!o2', set: 'o2', say: '헌책 묶음과 고리짝. 천장널도 들어 보았지만 먼지뿐이다.' }] },
    { model: 'tsuri-dento', at: [2.275, 1.82], y: 1.52, rot: 0, opts: { lit: false, state: 'ok' }, deco: true },
    { id: 'keiji', model: 'common:person', at: [3.95, 2.6], rot: -90, solid: false,
      opts: { top: 'jacket', topColor: '#3a3530', bottom: 'pants', bottomColor: '#2b2722', hat: 'bowler', hatColor: '#1a1816', hair: 'short', height: 1.66 },
      name: '형사', look: '계단을 올라와 손전등으로 방을 훑는다. "앞으로든 뒤로든, 여기서 나갔다면 흔적이 남았을 텐데."',
      lock: {
        id: 'nikai', log: '2층 앞방과 뒷방을 살폈다. 앞 창 격자는 그대로이고 뒤 창 밖 기와에는 자국이 없으며, 지붕 위 퉁소는 과자 가게의 것이다.', type: 'choice', labels: ['앞 창 격자', '뒤 창 밖 기와', '지붕 위 퉁소'],
        slotOptions: [['그대로', '뜯겼다'], ['자국 없다', '자국 있다'], ['아사히야', '버선 가게', '시계방', '과자 가게']],
        answer: ['그대로', '자국 없다', '과자 가게'], maxTries: 3, button: '형사에게 말한다',
        prompt: '형사: "앞 창 <b>격자</b>는? 뒤 창 밖 <b>기와</b>는? 지붕 위에서 퉁소를 부는 건 <b>어느 집</b>이오?"<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
  ],
  solution: '그대로, 자국 없다, 과자 가게. 못대가리에 녹과 먼지가 그대로이고, 기와 그을음에 자국이 없다. 북쪽을 보고 오른쪽은 동쪽, 헌책방 동쪽 한 집 건너는 시계방 다음의 과자 가게다.',
  hints: [
    '앞 창 격자와 뒤 창을 보세요. 뒤 창에서는 몸을 내밀어 보세요.',
    '퉁소 소리가 오는 방향과 거리를, 방 2에서 본 줄 순서(카페에서 보아 왼쪽부터)와 맞추세요. 뒤 창은 북쪽을 봅니다.',
    '앞 창 격자의 못대가리와 뒤 창 밖 기와에 자국이 있는지 먼지와 녹으로 판단하세요. 퉁소 소리가 오는 쪽을 뒤 창이 북쪽을 본다는 점으로 방위로 바꾸고, 방 2에서 정한 줄 순서에 대 어느 가게 지붕인지 정하세요.',
  ],
  fragment: {
    title: '아래에서 부르는 소리',
    text: '2층으로는 아무도 나가지 않았다. 지붕 위 과자 가게 주인은 해 질 녘부터 줄곧 그 자리였다. 계단 아래서 고바야시의 목소리가 부른다. "뒷골목이오. 모퉁이 아이스크림 장수를 데려왔소."',
  },
});
