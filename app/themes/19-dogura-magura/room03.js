// 〈도구라 마구라〉 방 3: 본관 1층 욕실(아침 6시 반) — 보자기 쪽지 「御預リ品」과 각모 띠·시곗줄·구두 뒤축의 길든 흔적, 간호부의 한마디로 이 옷과 물건이 누구 것인지, 내가 전에도 여기 있었는지 가린다(선택 3칸).
// 근거: design/puzzles/19-dogura-magura.md 「방 3」, design/themes/19-dogura-magura.md 「방 3」 욕실 배치표, 원작 구간 2(김, 간호부 셋, 浅黄色 보자기의 제복 상자, 유카타로 가린 거울, 「以前よりもズット色が白くなられて」). 검사: tools/puzzles/19-dogura-magura/room03.py
// 되돌아가기 자리(4장 ← 방 9): 호외(gogai)를 들고 오면 편상화를 싼 신문지의 날짜가 읽히고 tsutsumi 를 준다 → 방 9 날짜 자물쇠.
// 수위: 거울엔 얼굴을 그리지 않는다(소품 규칙). 간호부는 목소리로만.
G.registerRoom('19-dogura-magura', 3, {
  title: '본관 1층 욕실',
  place: '본관 욕실',
  intro: '볼 붉은 간호부 셋이 김 속에서 나를 씻기고 옥색 보자기 꾸러미를 내민다. 벽에는 유카타를 걸어 가린 전신 거울이 서 있다.',
  view: 'fp', stand: [2.6, 2.6], face: 'w',
  size: [4.55, 3.64], height: 3.3, cut: 's',
  floor: '#7e7a70', floorStyle: 'tile', floorTile: 0.3, wall: '#b9b7ad', skirting: 0xa9a69b,
  mood: 'dusk',
  ambience: ['drip'],
  lights: [
    { at: [2.3, 2.6, 1.8], color: '#f6f4ee', power: 0.55, range: 6 },
  ],
  start: [2.6, 2.6],
  items: {
    tsutsumi: {
      name: '편상화를 싼 신문지', model: 'saikai-gogai', opts: { folded: true },
      look: '<div class="paper">사이카이 신문　<b>다이쇼 15년 11월 19일</b>　제2면<br>(물가·날씨·연예 소식)</div>오늘 아침 편상화를 싸 온 신문이다. 날짜는 바로 어제.',
    },
  },
  props: [
    { model: 'bath-window-wall', at: [1.37, 0], rot: 0, deco: true },
    { model: 'bath-window-wall', at: [3.19, 0], rot: 0, deco: true },
    { model: 'bath-window-wall', at: [4.55, 0.91], rot: -90, deco: true },
    { model: 'bath-window-wall', at: [4.55, 2.73], rot: -90, deco: true },
    { model: 'bath-window-wall', at: [3.64, 3.64], rot: 180, deco: true },
    { model: 'wash-place', at: [2.0, 1.0], rot: 0, deco: true },
    { model: 'bath-kit', at: [1.4, 1.0], y: 0.38, rot: 0, deco: true },
    { id: 'yubune', model: 'stone-bathtub', at: [3.55, 1.4], rot: 90, opts: { steam: true }, name: '석조 욕조',
      look: '창가의 화강암 욕조에 김이 오른다. 간호부들이 소금으로 등을 문지르며 수군거린다. “전보다 훨씬 살결이 희어지셨네.”' },
    { id: 'box', model: 'uniform-furoshiki', at: [0.5, 2.4], rot: 90, state: { open: 'boxopen' }, name: '옥색 보자기',
      look: '옥색 큰 보자기로 싼 상자. 매듭에 쪽지가 꽂혀 있다.',
      actions: [
        { label: '쪽지를 읽는다', say: '‘정신과 동1 7호 보관품 일체’. 사 온 물건이 아니라 7호실 사람에게서 맡아 둔 물건이라는 뜻이다.' },
        { label: '보자기를 풀고 입어 본다', if: '!boxopen', set: 'boxopen', say: '검은 나사 대학 제복과 흰 셔츠. 입어 보니 어깨도 소매 길이도 꼭 맞는다.' },
      ] },
    { id: 'boushi', model: 'kakubo', at: [0.5, 3.15], rot: 0, if: 'boxopen', name: '각모',
      look: '대학 각모와 놋쇠 모표. 겉은 새로 솔질했지만 안쪽 가죽 띠에 땀이 배어 검게 길이 들었다. 써 보니 내 머리에 꼭 맞는다.' },
    { id: 'tokei', model: 'student-wristwatch', at: [1.15, 2.4], rot: 0, opts: { h: 6, m: 23 }, if: 'boxopen', name: '손목시계',
      look: '검은 리본 줄의 은색 손목시계, 6시 23분. 줄 구멍 다섯 가운데 셋째만 닳아 늘어났다. 차 보니 꼭 그 셋째 구멍이 내 손목에 맞는다.' },
    { id: 'kutsu', model: 'amiage-boots', at: [1.15, 3.15], rot: 0, opts: { wrapped: true }, if: 'boxopen', name: '신문지에 싼 편상화',
      look: '신문지에 싼 편상화. 새로 기름을 먹였지만 뒤축 바깥쪽이 닳았다. 신어 보니 발에 꼭 맞는다.',
      looks: [{ if: 'has:gogai', text: '호외와 견주려고 싼 신문지를 다시 편다. 아침엔 지나친 머리 칸에 날짜가 또렷하다.' }],
      actions: [{ label: '싼 신문지의 날짜를 읽고 챙긴다', if: 'has:gogai&!got_tsutsumi', give: 'tsutsumi', say: '‘사이카이 신문 다이쇼 15년 11월 19일’. 오늘 아침 구두를 싼 것은 어제 신문이다.' }] },
    { id: 'saifu', model: 'gamaguchi', at: [0.95, 1.85], rot: 0, if: 'boxopen', name: '동전지갑',
      look: '매끈하게 부푼 똑딱이 지갑. 동전뿐, 이름도 쪽지도 없다.' },
    { id: 'kagami', model: 'sugami-mirror', at: [0, 0.6], rot: 90, state: { uncovered: 'mirror' }, name: '유카타로 가린 거울',
      look: '빨아 바랜 유카타를 걸어 가린 전신 거울.',
      actions: [{ label: '유카타를 걷는다', if: '!mirror', set: 'mirror', say: '거울 속에 스무 살쯤의 낯선 얼굴. 아무리 들여다봐도 이름은 떠오르지 않는다.' }],
      lock: {
        need: { proof: 'boxopen', say: '보자기를 풀고 몸에 맞는지 살펴보자. 손이 자주 닿던 곳은 어디일까?' },
        id: 'mirror', log: '보관품 쪽지는 7호실을 가리킨다. 각모의 땀 자국도 시곗줄 셋째 구멍도 내 몸에 맞는다. 간호부가 기억하는 예전의 나도 여기 있었구나.', type: 'choice', labels: ['이 옷과 물건', '길든 흔적', '나는 이 병원에'],
        slotOptions: [['새로 지은 것', '다른 환자의 것', '맡겨 두었던 내 것'], ['하나도 없다', '내 몸에 맞게 들었다', '남의 몸에 맞게 들었다'], ['오늘 처음 왔다', '전에도 있었다']],
        answer: ['맡겨 두었던 내 것', '내 몸에 맞게 들었다', '전에도 있었다'], maxTries: 3, button: '거울 앞에 선다',
        prompt: '거울 속 얼굴은 낯설다. 제복과 각모는 어디서 났나? 오래 닳은 자리가 누구 몸에 맞나? 병원에 온 건 처음일까?',
      } },
  ],
  hints: [
    '보자기의 쪽지를 읽고, 보자기를 풀어 나온 물건을 하나씩 보세요. 욕조 곁 간호부들의 말도 들으세요.',
    '새로 손질한 물건에도 쓴 흔적이 남습니다. 각모의 띠, 시곗줄의 구멍, 구두의 뒤축. 그 흔적을 내 몸에 대어 보세요.',
    '쪽지의 낱말이 "사 온 것"인지 "맡아 둔 것"인지, 길든 흔적이 맞는 몸의 주인이 곧 물건의 주인이라는 것, 간호부가 "전보다"라며 견주었다는 것을 이으세요.',
  ],
  solution: '맡겨 두었던 내 것 · 내 몸에 맞게 들었다 · 전에도 있었다. 쪽지 ‘정신과 동1 7호 보관품 일체’는 7호실 사람에게서 맡아 둔 물건이라는 뜻이라 새로 지은 것이 아니다. 각모 띠의 땀 자국, 셋째 구멍만 닳은 시곗줄, 바깥쪽이 닳은 뒤축이 모두 내 머리·손목·발에 꼭 맞으니 길든 몸의 주인, 곧 물건의 주인은 나다. 간호부의 “전보다 훨씬 살결이 희어지셨네”는 전에 나를 본 적이 있다는 말이다.',
  fragment: {
    brief: '낯선 얼굴과 달리 몸은 이 옷에 익숙하다. 전에 나를 봤다는 이도 있다. 그 쉰 목소리가 흐느끼는 6호실 문 앞에 섰다.',
    title: '놋쇠 손잡이의 문',
    text: '거울 속 낯선 청년이 각모를 고쳐 쓴다. 이 옷은 나를 기다리고 있었다. 나는 전에도 여기 있었고, 그때의 나를 아는 사람들이 있다. 와카바야시가 욕실 문 앞에서 정중히 고개를 숙인다. "교수실로 가시기 전에 꼭 한 분을 뵈어야 합니다." 그는 나를 다시 병동 복도로 데려가, 7호실 바로 서쪽 이웃, 큰 놋쇠 손잡이가 달린 문 앞에 선다. 문 너머에서 밤새 들리던 그 쉰 목소리가 낮게 흐느낀다.',
  },
});
