// 〈흑사관〉 방 2: 큰 홀과 대계단 — 갑옷 두 기를 옮긴 까닭이 Massacre가 아니라 「腑分図」 윗부분 가리기임을 등 실험으로 가린다(선택형 2칸).
// 黒鏡: 계단 밑 스위치의 수평등 하나만 남기면 그림 윗부분이 하얗게 일어나 古代時計室 철문에 얼굴이 뜬다($kokkyo, 방 7에서 보임).
// 1장 되돌아오기: 방 3의 감식 메모(smemo)를 들고 오면 旗太郎의 사진기에서 노란 필터를 빌린다. 4장 되돌아오기: 방 11의 KÜSS 메모(kussnote) 뒤 「接吻」 몸통 속 乾板.
// 근거: design/puzzles/13-kokushikan.md 「방 2」, design/themes/13-kokushikan.md 「방 2」(広間 8×13 + 大階段室 12×13로 줄임), 원작 一-一·四-一·八-一·八-三.
// 검사: tools/puzzles/13-kokushikan/room02.py
G.registerRoom('13-kokushikan', 2, {
  title: '큰 홀과 대계단',
  place: '큰 홀과 대계단실',
  intro: '현관 막다른 곳의 큰 홀, 그 오른쪽 아치 너머가 대계단실이다. 말굽 모양 계단 위 회랑에서 갑옷 두 기가 큰 그림을 막아서 있다.',
  size: [20, 13], height: 9, view: 'top',
  floor: '#644338', floorTile: 0.78, floorStyle: 'tile', wall: '#4a4a32', walls: { e: '#c9bfae', n: '#c9bfae' }, skirting: 0x3a2a1a,
  mood: 'lamp',
  ambience: ['clock', 'wind'],
  lights: [
    { at: [6, 3.2, 4], color: '#ffb35c', power: 1.6, range: 16 },   // 조감이 거의 검어(9/255) 안쪽으로 옮기고 올림(qa-1127)
    { at: [14.0, 5.0, 3.0], color: '#ffd8a0', power: 1.3, range: 9, if: 'l4' },
  ],
  flags: { l1: true, l2: true, l3: true, l4: true },
  start: [4.0, 11.6],
  startItems: ['kenshi'],
  partitions: [{ from: [8, 0], to: [8, 13], gaps: [[5.5, 9.5]], full: true }],
  items: {
    kenshi: { name: '검시 카드(구마시로)', icon: '📋', look: '관자놀이의 무늬는 현관 위 후리야기 가문 문장과 같다 — 28잎 올리브관. 사후 여덟 시간, 몸 위 한 치의 푸른 빛.' },
    yfilter: { name: '노란 K2 필터', model: 'yellow-filter', look: '하타타로에게 빌린 건판 촬영용 황색 필터. 손에 든 채 무엇을 조사하면 이 노란 유리 너머로 본다.' },
    plate: { name: '건판 파편', model: 'dry-plate-shards', look: '‘입맞춤’ 몸통에서 나온 감광된 유리판 조각들. 들여다보기 창에서 맞춰 볼 수 있다.',
      actions: [{ label: '파편을 맞춰 본다', if: '!has:plate_set', give: 'plate_set', drop: 'plate', say: '조각을 이어 붙이자 세 줄이 읽혔다.' }] },
    plate_set: { name: '맞춘 건판', model: 'dry-plate-shards', opts: { assembled: true },
      look: `<div class="paper">하나, 단　　베　　　　　비소의　　　　.
하나, 가와나베　　　　, 흉선사의 위　　　.
하나, 나는 내 자식을　제물로 삼는 것을 차마　　　　여, 태어난 여아를 남아로 바꾸고, 자란 뒤 나의 비서로 곁에　　　　　가미타니 노부코이다. 그러므로 하타타로는　　　　핏줄에는 전혀 닿지 않는 자이다.

산테쓰의 유언장. 가족 앞에서 태운 반쪽이 구리 가루에 감광되어 남았다. 비서 노부코는 산테쓰가 남아와 바꿔 내보낸 친딸이고, 하타타로는 후리야기의 피가 아니다.</div>` },
  },
  props: [
    // ── 広間 ──
    { id: 'hearth', model: 'salon-fireplace', at: [4.0, 0], rot: 0, name: '큰 홀 벽난로',
      look: '소나무 장작이 타는 벽난로. 선반에 물망초 단지 스무 개 남짓 — 이 성관과 인연 깊은 사람마다 손수 빚게 해 안쪽에 엄지 지문을 찍었다. 왼쪽 끝에 로댕 ‘입맞춤’의 청동 모형.' },
    { id: 'kiss', model: 'rodin-kiss-model', at: [3.1, 0.35], y: 1.45, rot: 10, state: { open: 'kopen' }, name: '로댕 ‘입맞춤’ 모형',
      look: '서로 껴안은 두 사람의 청동 모형. 받침 명판: LE BAISER — DER KUSS — RODIN. 등 쪽 판의 나사가 한 번 풀렸다 조여진 듯 반짝인다.',
      looks: [{ if: 'kopen', text: '등 판을 빼낸 몸통 속은 비어 있었다. 감광된 유리 조각을 거기서 꺼냈다.' }],
      actions: [{ label: '등 판을 연다', if: 'has:kussnote&!kopen', set: 'kopen', give: 'plate', say: '나사를 풀자 등 판이 빠졌다. 몸통 속에 깨진 사진 건판 조각이 수십 개. 노부코가 남긴 네 글자는 여기를 가리켰다.' }] },
    { id: 'pot', model: 'memory-pot', at: [4.6, 0.35], y: 1.45, name: '산테쓰의 물망초 단지',
      look: '굽에 ‘후리야기 산테쓰’. 스페인풍 푸른 유약, 서툰 손자국. 안쪽 가장자리 조금 아래 엄지 지문이 찍혀 있다.' },
    { model: 'gas-electric-bracket', at: [2.2, 0], rot: 0, deco: true },
    { model: 'gas-electric-bracket', at: [5.8, 0], rot: 0, deco: true },
    { model: 'monogram-desk', at: [6.6, 1.5], rot: 0, deco: true },
    { id: 'camera', model: 'yellow-filter', at: [6.6, 1.5], y: 0.86, rot: 0, name: '하타타로의 사진기 상자',
      look: '사이드테이블 위 가죽 사진기 상자. 하타타로가 건판 사진을 찍는다. 렌즈 앞에 끼우는 노란 K2 필터가 함께 들었다. 남의 물건이다.',
      actions: [{ label: '하타타로에게 노란 필터를 빌린다', if: 'has:smemo&!got_yfilter', give: 'yfilter', say: '"노랗게 보이는 게 필요하시다고요? 별난 탐정이시군." 하타타로가 필터를 건넸다.' }] },
    { model: 'twin-shutter-window', at: [0, 4.0], rot: 90, deco: true },
    { model: 'twin-shutter-window', at: [0, 9.0], rot: 90, deco: true },
    // 아치 왼편에 비켜 서서 큰 홀에서 대계단으로 이어지는 융단을 비워 둔다.
    { id: 'butler', model: 'common:person', at: [6.15, 5.44], rot: 120,
      opts: { top: 'jacket', topColor: '#1c1c20', bottom: 'pants', bottomColor: '#1c1c20', hair: 'short', hairColor: '#cfcfcf', height: 1.62 },
      name: '늙은 집사',
      look: '집사가 등불을 가리켰다. “갑옷은 일곱 시에 계단 발치, 여덟 시 넘어 회랑 그림 앞에 있었지요. 왼쪽은 미사, 오른쪽은 땅 그림입니다. 계단은 다닐 만했어요. 손질하는 에키스케는 밤새 부인을 간호했고요. 신사이 님 분부로 밤에는 계단 밑 등만 켭니다.”',
      lock: {
        need: { observe: { at: 'kn_l', action: 0, or: 'moved|face|$kokkyo', alsoSeen: 'anatomy' }, say: '갑옷을 옮기면 계단에서 보이는 풍경이 어떻게 달라질까?' },
        id: 'knights', log: '갑옷을 세워도 길은 열린다. 대신 등불이 닿지 않는 그림 윗부분이 생겼다. 고대 시계실로 가는 모습을 감출 수 있었다.', type: 'choice', labels: ['갑옷을 옮긴 까닭', '그 사람이 밤에 가려던 곳'], button: '수첩에 적는다',
        slotOptions: [['Massacre 경고', '그림 윗부분 가리기', '계단 길 막기', '갑옷 손질'], ['고대 시계실', '열지 않는 방', '종루', '예배당']],
        answer: ['그림 윗부분 가리기', '고대 시계실'], maxTries: 3,
        prompt: '“계단은 늘 다닐 수 있었지요.” 집사의 말처럼 등을 켜 보자. 무엇 때문에 갑옷을 올렸고 밤에 어디로 향하려 했을까?',
      } },

    // ── 大階段室 ──
    { model: 'horseshoe-stair-leg', at: [11.2, 9.0], rot: 180, deco: true },
    { model: 'horseshoe-stair-leg', at: [16.8, 9.0], rot: 180, opts: { mirror: true }, deco: true },
    { id: 'sisamnes', model: 'painting-sisamnes', at: [10.2, 0], rot: 0, state: { lit: 'l3' }, name: '‘시삼네스의 가죽 벗기는 형벌’',
      look: '왼쪽 그림. 그 옆에 붙은 막대등(③)은 이 그림이 아니라 가운데 ‘해부도’ 쪽으로 빛을 수평으로 쓸듯 비춘다.' },
    { id: 'anatomy', model: 'painting-anatomy', at: [14.0, 0], rot: 0, state: { lit: 'l1', halation: 'moved&l3&!l1&!l2&!l4', covered: '!moved' }, name: '‘해부도’',
      look: '가운데의 큰 복제화. 아래는 해부학자와 흰 천 덮은 탁자, 윗부분은 색 줄무늬가 어지러운 배경이다. 가까이 보면 작은 색점이 촘촘하다.',
      looks: [
        { if: '!moved', text: '두 갑옷의 깃발이 그림 윗부분의 줄무늬 띠를 꼭 맞게 가리고 있다.' },
        { if: 'moved&l3&!l1&!l2&!l4', text: '수평등 하나만 남자 윗부분 줄무늬가 하얗게 일어났다. 계단을 다 오른 정면, 복도 건너 고대 시계실의 옻칠 철문에 희끄무레한 여자 얼굴이 떴다.' },
      ],
      actions: [{ label: '계단 위 정면을 올려다본다', if: 'moved&l3&!l1&!l2&!l4&!face', set: 'face,$kokkyo', say: '검은 옻칠 문이 거울처럼 그림의 흰 점만 받아 흑백 얼굴을 만들었다. 곱슬머리, 반달 눈썹. 테레즈다. 깃발이 가렸던 것은 정확히 이 띠였다.' }] },
    { id: 'marseille', model: 'painting-marseille', at: [17.9, 0], rot: 0, state: { lit: 'l2' }, name: '‘1720년 마르세유의 흑사병’',
      look: '오른쪽 그림. 위에서 비스듬히 비추는 등(②)이 달렸다.' },
    { id: 'kn_l', model: 'armored-knight', at: [13.2, 1.3], rot: 0, if: '!moved', opts: { flag: 'mass', hand: 'right' }, name: '왼쪽 갑옷 무사',
      look: '장식용 가벼운 갑옷. 오른손에 깃대를 쥐었다 — 깃대가 안쪽(오른쪽)에 온다. 깃발은 로마 교회의 미사(Mass).',
      actions: [{ label: '두 기를 계단 발치로 되돌린다', set: 'moved', say: '가벼운 갑옷이라 혼자서도 옮겨진다. 깃발이 걷히자 그림 윗부분의 줄무늬 띠가 드러났다.' }] },
    { id: 'kn_r', model: 'armored-knight', at: [14.8, 1.3], rot: 0, if: '!moved', opts: { flag: 'acre', hand: 'left' }, name: '오른쪽 갑옷 무사',
      look: '왼손에 깃대 — 깃대가 안쪽(왼쪽)에 온다. 두 기 모두 바깥 손이 아니라 안쪽 손이니 좌우가 바뀌어 선 셈이다. 깃발은 에이커 자를 든 지주(acre). 왼쪽부터 이어 읽으면 Mass + acre = Massacre.' },
    { id: 'kn_l2', model: 'armored-knight', at: [9.4, 12.3], rot: 0, if: 'moved', opts: { flag: 'mass', hand: 'right' }, name: '계단 발치의 갑옷 무사(왼쪽)',
      look: '원래 자리. 바닥 융단에 받침 자국이 꼭 맞는다.',
      actions: [{ label: '다시 계단 위 회랑의 그림 앞으로 올린다', unset: 'moved', say: '갑옷을 그림 앞으로 되돌렸다. 깃발이 다시 줄무늬 띠를 가린다.' }] },
    { model: 'armored-knight', at: [18.6, 12.3], rot: 0, if: 'moved', opts: { flag: 'acre', hand: 'left' }, deco: true },
    { id: 'sw1', model: 'rotary-switch', at: [20, 1.8], rot: -90, state: { on: 'l1' }, name: '동쪽 기둥 스위치 ①',
      look: '‘해부도’ 위 그림등.', actions: [{ label: '돌린다', toggle: 'l1', say: '딸깍. ‘해부도’ 위 등.' }] },
    { id: 'sw2', model: 'rotary-switch', at: [20, 2.4], rot: -90, state: { on: 'l2' }, name: '동쪽 기둥 스위치 ②',
      look: '‘흑사병’ 위 비스듬한 등.', actions: [{ label: '돌린다', toggle: 'l2', say: '딸깍. 오른쪽 그림의 등.' }] },
    { id: 'sw4', model: 'rotary-switch', at: [20, 3.0], rot: -90, state: { on: 'l4' }, name: '동쪽 기둥 스위치 ④',
      look: '계단 위 회랑의 머리 위 등.', actions: [{ label: '돌린다', toggle: 'l4', say: '딸깍. 머리 위 등.' }] },
    { id: 'sw3', model: 'rotary-switch', at: [8.0, 11.2], rot: 90, state: { on: 'l3' }, name: '계단 밑 스위치 ③',
      look: '서쪽 계단 다리 밑 받침벽에 따로 붙은 스위치 하나. ‘시삼네스’ 옆 수평등 ③.', actions: [{ label: '돌린다', toggle: 'l3', say: '딸깍. 수평등.' }] },
    {model:'hall-arcade',at:[8,7.5],rot:90,deco:true,solid:false},
  ],
  solution: '그림 윗부분 가리기 / 고대 시계실. 수평등 ③만 켜진 밤에는 점묘 띠가 하얗게 일어나 계단 위 고대 시계실 옻칠 철문에 얼굴이 뜹니다. 깃발은 그 띠를 꼭 맞게 가렸습니다. 그 문으로 밤에 몰래 가려던 사람이 얼굴이 뜨지 않게 갑옷을 올린 것입니다.',
  hints: [
    '늙은 집사의 말과 갑옷 두 기가 깃대를 쥔 손을 보세요. 그리고 스위치 넷을 하나씩 돌려 보세요. 하나는 계단 밑에 따로 있습니다.',
    '깃발 순서는 갑옷이 아래 있을 때부터 같았으니 Massacre는 옮긴 까닭이 될 수 없습니다. 갑옷을 계단 발치로 되돌리고, 밤처럼 계단 밑 스위치 ③ 하나만 남긴 채 그림과 계단 위 정면을 보세요.',
    '깃발은 갑옷이 아래 있을 때부터 같은 순서였으니 깃발이 가리는 것은 다른 데 있습니다. 갑옷을 발치로 되돌리고 계단 밑 스위치 하나만 남긴 밤의 모습에서 그림의 어느 부분이 어떻게 보이는지, 계단 위 정면에 무엇이 뜨는지를 보세요. 그곳이 그 사람이 밤에 가려던 곳입니다.',
  ],
  fragment: {
    brief: '갑옷 사이로는 사람이 지날 수 있다. 길을 막을 게 아니라면 불빛에 드리운 그림자로 무엇을 가리려 했을까?',
    title: '휘장 너머',
    text: '2층 동쪽 끝 막다른 복도, 오른쪽 다섯 번째 문. 문 양면의 부조 속 인물 눈 뒤에 작은 구멍이 있다. 도서 담당 구가 시즈코가 문 앞에서 궐련을 끄며 말했다. "이 방은 30년 동안 세 번 열렸고, 세 번 다 사람이 죽었지요. 이번이 네 번째입니다."',
  },
});
