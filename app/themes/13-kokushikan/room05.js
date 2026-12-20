// 〈흑사관〉 방 5: 갑옷 회랑 — 투구를 되돌려 기포의 빛과 눈높이로 키를 재고(5尺4寸), 갑옷의 연쇄 회전과 2시의 숨을 가린다(선택형 3칸).
// 근거: design/puzzles/13-kokushikan.md 「방 5」, design/themes/13-kokushikan.md 「방 5」(fig07: 서쪽 吊具足·동쪽 据具足), 원작 一-一·二-一·二-三·四-一.
// 수위: 갑옷 안은 비어 있다(易介는 검시로 내렸다). 목의 상처는 쓰지 않는다. 검사: tools/puzzles/13-kokushikan/room05.py
G.registerRoom('13-kokushikan', 5, {
  title: '갑옷 회랑',
  place: '갑옷 회랑',
  intro: '2층 원형 회랑에서 들어서는 짧은 열주 회랑, 양쪽 벽가에 일본식 갑옷이 늘어섰다. 가운데 연두 끈 갑옷 속에서 에키스케가 숨진 채 발견되었다.',
  size: [7, 16], height: 4.5, view: 'top',
  floor: '#5a4028', floorTile: 0.6, floorStyle: 'boards', wall: '#c9bfae', walls: { n: '#d8d2c4' }, skirting: 0xb0553a,
  mood: 'lamp',
  ambience: ['wind'],
  lights: [{ at: [3.5, 3.2, 1.2], color: '#ffe0b0', power: 1.0, range: 5 }, { at: [3.5, 2.6, 14.5], color: '#ffb35c', power: 0.7, range: 5 }],
  start: [3.5, 15.0],
  startItems: ['heights'],
  partitions: [{ from: [0, 2.6], to: [7, 2.6], gaps: [[2.55, 4.45]], h: 2.8 }],
  items: {
    heights: {
      name: '구마시로의 메모(성관 안 사람들)', icon: '📝',
      look: `<div class="paper">경찰의가 잰 키(1자 = 30.3 cm, 1치 = 3.03 cm)
하타타로 5자 6치 · 노부코 5자 1치 · 시즈코 5자 2치 · 세레나 5자 0치 · 크리보프 5자 7치 · 레베즈 6자 0치 · 에키스케 4자 6치 · 신사이 바퀴의자
오시카네 쓰타코 5자 4치 — 신사이 말로는 27일 이른 아침 도쿄로 떠났다.
옷코쓰: 눈높이는 키보다 11 cm쯤 낮다.</div>`,
    },
  },
  props: [
    // ── 円廊과 문 ──
    { id: 'fresco1', model: 'rotunda-fresco', at: [2.0, 0], rot: 0, opts: { subject: 'annunciation' }, name: '‘처녀 수태’',
      look: '원형 회랑 맞은편 드럼 벽의 프레스코. 성모가 두 팔을 벌리고 서 있다.' },
    { id: 'fresco2', model: 'rotunda-fresco', at: [5.0, 0], rot: 0, opts: { subject: 'calvary' }, name: '‘갈보리 산의 이튿날 아침’',
      look: '빈 십자가가 선 언덕의 새벽.' },
    { id: 'door', model: 'rotunda-double-door', at: [3.5, 2.6], rot: 0, if: '!dopen', opts: { open: 'none' }, name: '원형 회랑 쪽 양여닫이 문',
      look: '두 짝 다 닫혔다. 쇼주로: "아침엔 왼쪽 한 짝만 열려 있었습니다. 1시 조금 넘어 보니 닫혀 있더군요." 문이 닫힌 회랑은 이상하게 조용하다. 테라스 쪽 프랑스창 너머로 카리용이 또렷이 들린다.',
      actions: [{ label: '왼쪽 문짝을 연다', set: 'dopen', say: '왼쪽 문짝을 아침처럼 열었다. 원형 회랑의 둥근 천장 소리가 쏟아져 들어와 뒤섞인다.' }] },
    { id: 'door2', model: 'rotunda-double-door', at: [3.5, 2.6], rot: 0, if: 'dopen', opts: { open: 'left' }, name: '원형 회랑 쪽 문(왼쪽 열림)',
      look: '왼쪽 한 짝이 회랑 쪽으로 열려 있다. 문짝 손잡이가 회랑 서쪽 갑옷 열을 향한다.' },
    { model: 'six-petal-sconce', at: [2.2, 2.6], y: 1.9, rot: 0, opts: { bubble: false }, deco: true },
    { id: 'sconce', model: 'six-petal-sconce', at: [4.8, 2.6], y: 1.9, rot: 0, state: { beam: 'restored' }, name: '여섯 잎 벽등(동쪽)',
      look: '평평한 잎과 볼록한 잎이 번갈아 붙은 젖빛 유리 등. 평평한 잎 하나에 기포가 있어, 볼록한 잎이 모은 천장 샹들리에 빛을 가는 줄기로 서쪽 열 둘째 갑옷 쪽에 쏜다.',
      looks: [{ if: 'restored', text: '되돌린 투구의 앞장식 별이 빛줄기를 받아 문 쪽으로 튕긴다. 반사광이 닿는 높이에서 원형 회랑 건너를 보면 어떻게 보일까.' }],
      actions: [
        { label: '눈높이 1.40 m에서 원형 회랑 건너를 본다', if: 'restored', say: '반사광이 이마 위로 지나간다. 프레스코 둘은 따로 보인다.' },
        { label: '눈높이 1.52 m에서 본다', if: 'restored', say: '반사광이 눈에 꽂히자 두 그림이 겹쳤다. 두 팔 벌린 성모가 빈 십자가에 못 박힌 듯 — 십자가에 매달린 성모. 밤길에 이걸 본 사람은 걸음이 굳었으리라.' },
        { label: '내 눈높이 1.62 m에서 본다', if: 'restored', say: '반사광이 턱 아래로 지나간다. 그림은 따로 보인다.' },
        { label: '발돋움해 1.75 m에서 본다', if: 'restored', say: '빛줄기가 보이지도 않는다.' },
      ] },

    // ── 서쪽 吊具足 7기 ──
    { model: 'hanging-armor', at: [0.8, 4.0], y: 0.35, rot: 90, opts: { kind: 'hi', turn: -0.3 }, deco: true },
    { id: 'nameshi', model: 'hanging-armor', at: [0.8, 5.6], y: 0.35, rot: 90, if: '!restored', opts: { kind: 'nameshi', kabuto: 'kuroge', turn: 0.3 }, name: '서쪽 둘째 가죽 몸통 갑옷',
      look: '무두질한 가죽 몸통 갑옷에 검은 털과 사슴뿔 셋을 세운 투구. 그런데 투구 뒤 드림의 끈이 진홍이다 — 가죽 갑옷과 짝이 아니다.',
      actions: [{ label: '동쪽 첫째와 투구를 맞바꿔 되돌린다', set: 'restored', say: '두 투구를 맞바꿨다. 진홍 끈 투구는 진홍 끈 갑옷에, 별 앞장식의 사자 머리 투구는 가죽 갑옷에. 동쪽 등의 빛줄기가 별에 닿아 반짝 튀었다.' }] },
    { id: 'nameshi2', model: 'hanging-armor', at: [0.8, 5.6], y: 0.35, rot: 90, if: 'restored', opts: { kind: 'nameshi', kabuto: 'shishigami', turn: 0.3 }, name: '서쪽 둘째(되돌림)',
      look: '사자 머리 받침에 금 별 앞장식, 양옆에 가는 뿔을 세운 투구. 앞장식의 금 별이 동쪽 등의 빛줄기를 받아 문 쪽으로 튕긴다. 어젯밤 누군가 이 별을 치웠다.' },
    { model: 'hanging-armor', at: [0.8, 7.2], y: 0.35, rot: 90, opts: { kind: 'hi', turn: -0.3 }, deco: true },
    { id: 'moegi', model: 'hanging-armor', at: [0.8, 8.8], y: 0.35, rot: 90, opts: { kind: 'moegi', kabuto: 'kuwagata5', turn: 0.5 }, name: '가운데 연두 끈 갑옷',
      look: '뿔 다섯 달린 투구와 등에 ‘나무 일륜 마리지천’이라 쓴 망토. 검시로 에키스케를 내린 뒤라 속은 비었다.<br><br>갑옷은 옆으로 입혀져 망토 쪽으로 기울었다. 양옆 갑옷도 하나 걸러 같은 방향이다. 투구 턱끈 매듭은 법식에 어긋난다. 에키스케는 갑옷에 밝았다.<br><br>옷코쓰　“1시 반 전에 숨졌소. 그 뒤에도 가슴에 고인 피가 폐를 눌러 남은 공기를 밀어낼 수 있소.”',
      actions: [{ label: '가운데 갑옷을 망토 쪽으로 밀어 돌린다', if: 'dopen', unset: 'dopen', set: 'domino',
        say: '갑옷이 돌자 소매판이 옆 갑옷을 밀고, 그것이 또 옆을 — 하나 걸러 도미노처럼. 마지막 소매가 열린 문짝 손잡이를 쳐서 문이 닫혔다. 회랑이 갑자기 조용해지고 테라스 쪽 카리용이 맑게 들린다.' }] },
    { model: 'hanging-armor', at: [0.8, 10.4], y: 0.35, rot: 90, opts: { kind: 'hi', turn: 0.3 }, deco: true },
    { model: 'hanging-armor', at: [0.8, 12.0], y: 0.35, rot: 90, opts: { kind: 'nameshi', turn: -0.3 }, deco: true },
    { model: 'hanging-armor', at: [0.8, 13.6], y: 0.35, rot: 90, opts: { kind: 'hi', turn: 0.3 }, deco: true },

    // ── 동쪽 据具足 6기 ──
    { id: 'hi', model: 'seated-armor', at: [6.2, 4.4], rot: -90, if: '!restored', opts: { kind: 'hi', kabuto: 'shishigami' }, name: '동쪽 첫째 진홍 끈 갑옷',
      look: '진홍 끈의 갑옷이 갑옷 궤 위에 앉았다. 투구는 별 앞장식의 사자 머리 — 그런데 드림 끈이 가죽 빛이다. 짝이 바뀌었다.' },
    { model: 'seated-armor', at: [6.2, 4.4], rot: -90, if: 'restored', opts: { kind: 'hi', kabuto: 'kuroge' }, deco: true },
    ...[6.2, 8.0, 9.8, 11.6, 13.4].map((z, i) => ({ model: 'seated-armor', at: [6.2, z], rot: -90, opts: { kind: i % 2 ? 'hi' : 'nameshi', kabuto: 'kuwagata5' }, deco: true })),
    ...[6.0, 10.0, 14.0].map((z) => ({ model: 'arcade-column-bay', at: [3.5, z], rot: 0, solid: false, deco: true })),

    // ── 남쪽 끝 ──
    { id: 'shojuro', model: 'common:person', at: [2.4, 15.2], rot: 30,
      opts: { top: 'jacket', topColor: '#2a2a2e', bottom: 'pants', bottomColor: '#2a2a2e', hair: 'short', hairColor: '#2a2420', height: 1.64 },
      name: '하인 고가 쇼주로',
      look: '“1시 5분쯤 갑옷 사이에서 본 에키스케 손은 불덩이였어요. 그 뒤 2시 10분까지 줄곧 남쪽 끝을 지켰는데 문 쪽으론 아무도 안 갔습니다.<br><br>2시에 연두 끈 갑옷에서 쉬익, 숨소리가 났죠. 2시 10분에 잡은 손은 얼음 같았어요.”' },
    { id: 'hazekura', model: 'common:person', at: [4.8, 15.0], rot: -30,
      opts: { top: 'coat', topColor: '#3a3634', bottom: 'pants', bottomColor: '#2e2b2a', hat: 'bowler', hatColor: '#2a2624', glasses: true, height: 1.70 },
      name: '하제쿠라 검사',
      look: '"투구를 바꾼 놈, 문을 닫은 놈, 2시의 숨. 셋 다 설명해 보게."',
      lock: {
        id: 'arcade', log: '눈높이를 보태면 쓰타코의 키와 맞는다. 문은 갑옷이 잇따라 돌며 닫혔다. 2시에 들린 건 에키스케가 숨진 뒤 밀려 나온 공기였다.', type: 'choice', labels: ['투구를 바꾼 사람', '원형 회랑 쪽 문을 닫은 것', '2시에 들린 숨'], button: '수첩에 적는다',
        slotOptions: [['오시카네 쓰타코', '노부코', '시즈코', '하타타로', '크리보프', '에키스케'], ['갑옷의 연쇄 회전', '바람', '에키스케', '누군가의 손'], ['죽은 뒤 밀려 나온 숨', '살아 있던 에키스케의 숨', '갑옷 속 다른 사람', '바람 소리']],
        answer: ['오시카네 쓰타코', '갑옷의 연쇄 회전', '죽은 뒤 밀려 나온 숨'], maxTries: 3,
        prompt: '밤에 투구를 바꾼 이와 오후 1시 넘어 문을 닫은 것은 같을까? 투구의 높이와 소매가 닿는 길을 보고 쇼주로가 2시에 들은 숨도 설명하자.',
      } },
  ],
  solution: '오시카네 쓰타코 / 갑옷의 연쇄 회전 / 죽은 뒤 밀려 나온 숨. 1.52 + 0.11 = 1.63 m ≈ 5자 4치, 떠났다던 쓰타코의 키입니다. 쇼주로가 지키는 동안 문 쪽에 간 사람은 없었고 가운데 갑옷이 돌며 소매가 차례로 밀어 문을 닫았습니다. 에키스케는 1시 반 전에 숨졌고 2시의 숨은 가슴 속 피에 밀린 공기입니다.',
  hints: [
    '투구 뒤 드림 끈의 빛깔로 바뀐 두 갑옷을 찾아 되돌리고, 동쪽 등의 빛줄기를 보세요. 구마시로의 메모와 쇼주로·옷코쓰의 말도 함께.',
    '되돌린 뒤 눈높이를 바꿔 원형 회랑 건너를 보면 한 높이에서만 그림이 겹칩니다. 메모대로 눈높이에 11 cm를 더해 자·치로 바꾸세요. 문은 아침처럼 왼쪽을 열고 가운데 갑옷을 돌려 보세요.',
    '투구를 되돌린 뒤 그림이 겹쳐 보이는 눈높이는 1.52 m입니다. 11 cm를 더하면 1.63 m ≈ 5자 4치, 메모에서 이 키는 떠났다던 한 사람뿐입니다. 쇼주로가 지키는 동안 문 쪽에 간 사람은 없으니 문은 가운데 갑옷이 돌며 닫았고, 에키스케는 1시 반 전에 숨졌으니 2시의 숨은 산 사람의 숨이 아닙니다.',
  ],
  fragment: {
    brief: '들었다는 숨소리를 곧이곧대로 믿고 사망 시각을 정할 뻔했다. 그 순간 위층 건반 소리가 끊겼다.',
    title: '여섯째 사람',
    text: '떠났다던 오시카네 쓰타코는 성관을 나가지 않았다. 어젯밤 이 회랑을 지나 어딘가로 가다, 십자가에 매달린 성모의 환영이 무서워 투구를 바꾼 사람이 있다.<br><br>2시 반, 머리 위 종루의 카리용이 한 옥타브 높은 소리를 끝으로 멎었다. 계단을 뛰어오르니 노부코가 건반 앞에 쓰러져 단도를 쥐고 있었다.',
  },
});
