// 〈2전 동화〉 방 1: 電気工場 応接間 = 임시 賃銀計算室(급료일 낮 1시 무렵) — 은행 出金票, 午前 袋詰め 장부, 털린 支那鞄로 도난액을 셈해 会計主任에게 말한다(숫자 5칸).
// 근거: design/puzzles/17-nisen-douka.md 「방 1」, design/themes/17-nisen-douka.md 「공간 1」, 원작 上(鍵もかけない部屋, 一番の支那鞄, 二十円札と十円札の束だけ, 約五万円, レーンコートとハンチング, 違った出口). 검사: tools/puzzles/17-nisen-douka/room01.py
// 出金票·장부의 숫자와 守衛의 증언은 게임 설정. 날짜 「十一日」은 방 2 宿帳과 맞춘다. 支那鞄는 한국어판에서 '가죽 가방'.
G.registerRoom('17-nisen-douka', 1, {
  title: '임시 계산실',
  place: '임시 임금 계산실',
  intro: '개축 중이라 응접실을 비우고 들인 긴 탁자 위에 급료 봉투가 산더미다. 방 끝의 가장 큰 가죽 가방이 입을 벌리고 있다.',
  view: 'fp', stand: [2.7, 3.6], face: 'n',
  size: [5.4, 4.5], height: 3.0, cut: 's',
  floor: '#6b4a3a', floorStyle: 'tile', floorTile: 1.5, wall: '#ddd3bd', walls: { e: '#cfc4aa' }, skirting: 0x4f3524,
  mood: 'day',
  ambience: ['clock', 'crowd'],
  lights: [
    { at: [1.5, 2.0, 3.9], color: '#f4efe2', power: 0.9, range: 5 },
    { at: [3.9, 2.0, 3.9], color: '#f4efe2', power: 0.9, range: 5 },
  ],
  start: [2.7, 3.6],
  items: {
    denpyo: {
      name: '은행 출금표', icon: '🧾',
      look: '<div class="paper">출금표    11일\n  20엔권  100장 다발  18\n  10엔권  100장 다발  22\n  5엔권   100장 다발  14\n위와 같이 받음 ── 회계 주임</div>오늘 아침 은행에서 찾아와 가죽 가방에 넣은 그대로의 내역.',
    },
  },
  props: [
    { id: 'table', model: 'keisan-dai', at: [2.7, 2.1], rot: 0, opts: { lunch: true }, name: '임시 계산 탁자',
      look: '흰 천을 깐 긴 탁자 둘. 의자는 뒤로 밀려 있고 펜이 놓인 채다. 12시 사이렌에 모두 식당으로 갔다고 한다.',
      actions: [{ label: '봉투 채우기 장부를 펼친다', set: 'payrollRead',
        say: '‘오전 봉투 채우기 사용 — 20엔 3다발, 10엔 2다발, 5엔 4다발.’ 나머지 다발은 가방에 둔 채 점심을 먹으러 갔다.' }] },
    { id: 'kaban', model: 'shina-kaban', at: [4.6, 2.1], rot: -90, opts: { open: true, robbed: true }, name: '가장 큰 가죽 가방',
      look: '돈을 넣어 두던 가장 큰 가죽 가방. 20엔·10엔 다발이 들어 있던 칸은 텅 비었다. 5엔 다발만 남았다 — 세어 보니 열 개.',
      actions: [{ label: '남은 다발을 들어 본다', say: '5엔권 100장 다발, 은행 띠지 그대로. 무거운 것은 두고 값나가는 것만 골라 갔다.' }] },
    { id: 'bukuro', model: 'kyuryo-bukuro', at: [1.9, 2.3], y: 0.86, rot: 0, name: '급료 봉투',
      look: '크라프트 봉투에 직공 번호·이름·지급액. 오전에 채운 봉투들은 손대지 않았다.' },
    { id: 'card', model: 'time-card', at: [3.3, 2.2], y: 0.86, rot: 0, name: '출근 카드',
      look: '1만 명 가까운 직공의 출퇴근 카드 묶음. 보라색 각인이 줄지어 찍혔다.' },
    { id: 'soroban', model: 'soroban', at: [2.2, 1.95], y: 0.86, rot: 0, name: '주판', look: '위 한 알, 아래 다섯 알. 계산하다 만 자리에 알이 올라가 있다.' },
    { id: 'sofa', model: 'ousetsu-sofa', at: [2.7, 0.42], rot: 0, name: '밀어 둔 응접 소파', look: '응접실 가구를 벽 쪽으로 밀어 두고 의자 하나를 거꾸로 얹었다.' },
    { id: 'win', model: 'jimusho-mado', at: [1.5, 4.5], rot: 180, name: '창', look: '아래 창의 걸쇠가 안에서 걸려 있다. 창밖은 공장의 톱날 지붕. 누가 창으로 넘나든 흔적은 없다.' },
    { model: 'jimusho-mado', at: [3.9, 4.5], rot: 180, deco: true },
    { id: 'door', model: 'jimusho-doa', at: [0, 3.3], rot: 90, opts: { open: true }, name: '지배인실 쪽 문',
      look: '열쇠 구멍만 있고 열쇠는 없다. 열쇠도 채우지 않는 방이었다. 문 너머가 지배인실, 그 앞 복도 끝이 변소다.' },
    { model: 'jimusho-pendant', at: [1.8, 2.25], y: 2.15, rot: 0, deco: true },
    { model: 'jimusho-pendant', at: [3.6, 2.25], y: 2.15, rot: 0, deco: true },
    { id: 'shunin', model: 'common:person', at: [1.2, 3.3], rot: 60, solid: false,
      opts: { top: 'jacket', topColor: '#2f3236', bottom: 'pants', bottomColor: '#2b2c2e', hair: 'short', hairColor: '#2a2420', glasses: true, height: 1.64 },
      name: '회계 주임',
      look: '팔토시를 낀 채 떨고 있다. "12시 사이렌에 계산 담당 열댓이 다 식당에 갔다가, 반 시간 뒤 돌아와 보니…"',
      actions: [
        { label: '오늘 들어온 돈을 묻는다', if: '!got_denpyo', give: 'denpyo', say: '주임이 안주머니에서 은행 출금표를 꺼낸다. "아침에 찾은 것은 이게 전부요."' },
        { label: '수상한 사람을 묻는다', say: '"뒷문 수위가 12시 20분쯤 비도 안 오는데 레인코트를 입고 사냥모를 쓴 사내가 나가는 걸 봤답니다. 들어올 땐 못 봤다고요."' },
      ],
      lock: {
        id: 'amount', need: { proof: 'payrollRead&has:denpyo', seen: ['kaban'], say: '주임의 출금표에서 오전에 채운 봉투와 가방에 남은 다발을 빼자. 장부는 탁자에 있다.' }, log: '20엔권은 18다발 중 셋, 10엔권은 22다발 중 둘을 오전에 썼다. 남아야 할 3만 엔과 2만 엔이 없다. 5엔권은 맞는다.', type: 'digits', labels: ['만', '천', '백', '십', '일'],
        answer: '50000', maxTries: 3, button: '주임에게 말한다',
        prompt: '“본서에 액수를 알려야 하오.” 출금표와 오전에 채운 봉투, 가방에 남은 돈을 대조하자. 몇 엔이 비는가? 한 다발에 100장이다.',
      } },
  ],
  hints: [
    '회계 주임에게 오늘 들어온 돈을 묻고, 계산 탁자의 장부와 가죽 가방 안을 보세요.',
    '출금표는 아침에 가방에 넣은 다발 수, 장부는 오전에 봉투로 나간 다발 수입니다. 가방에 남은 것은 어느 권종이고 몇 다발인가요. 다발 하나는 100장.',
    '권종마다 출금표의 다발 수에서 장부에 적힌, 봉투로 나간 다발 수를 빼면 가방에서 사라진 다발이 나옵니다. 다발 하나는 100장이니 액면에 100을 곱하면 한 다발 값입니다. 가방에 손대지 않은 채 그대로 남은 권종은 셈에서 빼세요.',
  ],
  fragment: {
    brief: '사라진 건 20엔권과 10엔권뿐. 두툼한 5엔권은 놔두고 갔다. 이제 금띠 담배를 물고 다니는 손님을 찾을 차례다.',
    title: '일주일째',
    text: '범인은 20엔·10엔 다발만 챙겨 다른 출구로 사라졌다. 비상선도 정거장 감시도 허탕이었다. 내 수첩엔 금띠 꽁초 하나. 시내의 수입 담배 가게를 하나씩 돌며 요즘 FIGARO를 사 간 손님을 물었다. 이레째, 우시고메·요쓰야를 도는 마지막 날 해 질 녘, 이이다바시 쪽으로 걸었다.',
  },
});
