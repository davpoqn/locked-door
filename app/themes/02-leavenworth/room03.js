// 〈레번워스 저택〉 방 3: 3층의 방들 — 메리 방 화격자의 석탄 층을 들어내 열쇠와 꼬인 편지 띠의 내력을 읽고, 손님방 벽장 환기구로 아래 말소리가 새는 것을 확인한다(선택형 4칸).
// 근거: design/puzzles/02-leavenworth.md ‘방 3’, design/themes/02-leavenworth.md ‘방 3’ 배치표(엘리너 방은 복도 서쪽 문으로만 남김), 원작 5·6·9·10·22·38장.
// 검사: tools/puzzles/02-leavenworth/room03.py
G.registerRoom('02-leavenworth', 3, {
  title: '3층의 방들',
  intro: '휴정 중. 폽스 경관이 전했다. 쓰러졌다 깨어난 엘리너가 3층 파란 방 화격자에 무언가를 떨어뜨리고 석탄통을 쏟았다고.',
  // 단서 카드: 조사하면 가방에 들어가고, 답하는 화면에서 꺼내 볼 수 있다(글은 방 안 문장 그대로).
  cards: [
    { id: 'r3-dent', title: '의자 밑 열쇠 자국', text: '의자 밑 파란 카펫의 결이 손가락 길이만 한 열쇠 모양으로 눌렸다. 고리 한쪽이 끊긴 모양이다. 눌린 자리에 놋쇠빛 가는 가루 몇 알이 떨어져 있다.', at: 'mchair', if: 'chair.under' },
    { id: 'r3-ash', title: '정오 재 위의 띠', text: '맨 아래는 정오에 넣은 석탄이 다 타서 남은 잿빛 재. 그 재 위에 꼬아 만든 종이 띠 넷이 누웠다.', at: 'mfire', if: 'grate.2' },
    { id: 'r3-blood', title: '글씨 면의 핏방울', text: '흔한 상업용 편지지(가로 13 cm, 세로 20 cm)를 한 장에 넷씩 찢은 것이다. 한쪽 면에만 잉크 글씨가 있고, 그 글씨 면에 핏방울이 튀어 말랐다.', item: 'strips_flat' },
    { id: 'r3-strips-ab', title: '띠 A·B의 가장자리', text: 'A 왼쪽 가장자리가 기계로 자른 곧은 선. 맨 위 줄 ‘Mr. Hora—’, 둘째 줄 ‘Dear—’.\nB 오른쪽 가장자리가 기계로 자른 곧은 선. 맨 위 두 줄 ‘—use,’ ‘—1876.’', item: 'strips_flat' },
    { id: 'r3-strips-cd', title: '띠 C·D의 가장자리', text: 'C 왼쪽 가장자리가 기계로 자른 곧은 선. 맨 위 줄 ‘charming—’, 끝에서 둘째 줄 ‘yours,’, 맨 아래 줄은 빈칸 여섯 자 뒤에 ‘He—’.\nD 양쪽 가장자리가 모두 찢긴 선. 맨 위 줄 ‘—is, tend—’, 맨 아래 줄 ‘—hie Clav—’.', item: 'strips_flat' },
    { id: 'r3-vent', title: '벽장 격자의 말소리', text: '격자에 귀를 대면 아래층 통로의 말소리가, 그 너머 서재 탁자 쪽 소리까지 옆방에서처럼 들린다.', at: 'closet', if: 'vent.heard' },
    { id: 'r3-violet', title: '같은 제비꽃 향', text: '기름 냄새 밑의 희미한 향이 이 병의 제비꽃 향과 같다.', at: 'perfume', use: 'hanky' },
  ],
  place: '3층 방들',
  view: 'top',   // 칸막이로 방이 나뉜 3층이라 조감이 낫다
  size: [15.6, 7.8], height: 3.4, cut: 's',
  floor: '#46618e', floorTile: 1.0, floorStyle: 'boards', wall: '#9fb6d4', walls: { e: '#d9c2b4', s: '#8a6a5a' }, skirting: 0x3a3028,
  mood: 'day',
  ambience: ['fire', 'wind'],
  lights: [{ at: [11.6, 2.4, 2.4], color: '#efe6dc', power: 0.5, range: 7 }],
  start: [3.2, 6.6],
  startItems: ['fobbs', 'hanky', 'record'],
  // 메리의 파란 방(x0~6.48, z0~4.9) · 손님방 벽장(x6.48~7.93, z0~1.72, 붙박이 소품) · 손님방(x7.93~15.6, z0~4.9) · 하웰 방(x11.0~15.6, z4.9~7.8) · 복도(x0~11.0)
  partitions: [
    { from: [6.48, 0], to: [6.48, 4.9], h: 2.4, color: '#9fb6d4' },
    { from: [7.93, 1.72], to: [7.93, 4.9], h: 2.4, color: '#d9c2b4' },
    { from: [0, 4.9], to: [15.6, 4.9], gaps: [[5.15, 6.05], [8.95, 9.85]], color: '#8a6a5a' },
    { from: [11.0, 4.9], to: [11.0, 7.8], gaps: [[5.9, 6.8]], h: 2.4, color: '#d8d2c2' },
  ],
  items: {
    fobbs: {
      name: '폽스 경관의 보고', model: 'gryce-report',
      look: `<div class="paper"><b>폽스 경관</b>
"엘리너 양이 깨어나시자 하녀 둘이 부축해 곧장 계단 머리 첫 방, 메리 양의 방으로 모셨습니다. 올라오시는 내내 두 손은 하녀들 어깨에 걸쳐 있었고, 당신 방엔 들르지 않으셨습니다.
아가씨는 들어서자마자 안락의자 곁에 주저앉으셨다가, 일어나시며 드레스 허리춤을 여미셨습니다. 그러고 물 한 잔을 청하셨습니다. 물은 큰 거울 뒤 구석 스탠드에 있었습니다. 제가 거울 뒤로 돌아간 사이 무언가 화격자에 떨어지는 쨍그랑 소리가 났습니다. 제가 돌아서자 아가씨는 석탄통을 통째로 잔불에 쏟으셨습니다. 종이를 넣으시는 건 보지 못했습니다. 그 뒤로 그 화격자엔 아무도 손대지 않았습니다."</div>`,
    },
    hanky: {
      name: '엘리너 이니셜 손수건', model: 'eleanore-handkerchief', opts: { folded: true },
      look: '‘E. L.’ 자수, 총신을 닦은 기름과 그을음, 날카로운 다림 금, 희미한 제비꽃 향.',
    },
    record: {
      name: '기자의 속기록(사본)', model: 'gryce-report',
      look: '엘리너: 하웰이 올라온 뒤 서재 문 닫히는 소리, 이어 11시. 열쇠는 손잡이가 부러졌다. 탁자에서 가져간 종이에 대해선 답을 거부. 여백: 메리 양은 오후 내내 자리에, 손수건이 나오자 하웰 씨가 잠시 자리를 떴다.',
    },
    key: {
      name: '손잡이 부러진 열쇠', model: 'broken-key', opts: { sooty: true },
      look: '손잡이 고리가 한쪽에서 부러져 반달만 남았다. 엘리너 양이 말한 서재 열쇠의 생김새 그대로다. 석탄 검댕을 닦아 내니 홈 사이에 놋쇠빛 가는 가루가 끼어 있다.',
    },
    strips: {
      name: '꼬인 종이 띠 넷', model: 'twisted-lighters',
      look: '화격자 재 위에서 나온 종이 띠 넷. 불쏘시개처럼 단단히 꼬였고 끝만 검게 탔다.',
      actions: [{ label: '띠를 풀어 펴 본다', give: 'strips_flat', drop: 'strips', say: '꼬인 띠를 풀어 수첩 사이에 눌러 폈다.' }],
    },
    strips_flat: {
      name: '편 편지 띠 넷', model: 'twisted-lighters', opts: { flat: true },
      look: `<div class="paper">세로로 고르게 찢은 띠 넷. 흔한 상업용 편지지(가로 13 cm, 세로 20 cm)를 한 장에 넷씩 찢은 것이다. 한쪽 면에만 잉크 글씨가 있고, <b>그 글씨 면에 핏방울</b>이 튀어 말랐다. 줄마다 여덟 글자쯤 남았다.
<b>A</b> 왼쪽 가장자리가 기계로 자른 곧은 선. 맨 위 줄 ‘Mr. Hora—’, 둘째 줄 ‘Dear—’.
<b>B</b> 오른쪽 가장자리가 기계로 자른 곧은 선. 맨 위 두 줄 ‘—use,’ ‘—1876.’
<b>C</b> 왼쪽 가장자리가 기계로 자른 곧은 선. 맨 위 줄 ‘charming—’, 끝에서 둘째 줄 ‘yours,’, 맨 아래 줄은 빈칸 여섯 자 뒤에 ‘He—’.
<b>D</b> 양쪽 가장자리가 모두 찢긴 선. 맨 위 줄 ‘—is, tend—’, 맨 아래 줄 ‘—hie Clav—’.</div>`,
    },
  },
  props: [
    // ── 메리의 파란 방 ──
    { id: 'mfire', model: 'mary-fireplace', at: [0, 2.45], rot: 90, state: { spilled: '!grate.2', key: 'grate.1&!got_key', strips: 'grate.2&!got_strips&!got_strips_flat' }, name: '파란 방 벽난로와 화격자',
      look: '화격자와 바닥돌 위에 석탄이 통째로 쏟아져 수북하다. 쏟기 전 화격자엔 꺼져 가는 재뿐이었다고 폽스가 말했다.',
      looks: [
        { if: 'grate.1', text: '쏟아진 석탄 사이에 손잡이 고리가 부러진 쇠 열쇠가 걸려 있었다.' },
        { if: 'grate.2', text: '맨 아래는 정오에 넣은 석탄이 다 타서 남은 잿빛 재. 그 재 <b>위에</b> 꼬아 만든 종이 띠 넷이 누웠다. 재의 남은 열에 끝만 검게 탔다. 그 위를 쏟아진 새 석탄이 덮었다.' },
      ],
      actions: [
        { label: '석탄을 한 덩이씩 들어낸다', if: '!grate.1', set: 'grate.1', say: '석탄을 한 덩이씩 석탄통에 되담았다. 몇 덩이 만에 쇠붙이가 손끝에 걸렸다.' },
        { label: '열쇠를 집는다', if: 'grate.1&!got_key', give: 'key', say: '석탄 사이에서 열쇠를 집어 냈다.' },
        { label: '남은 석탄을 끝까지 덜어 낸다', if: 'grate.1&!grate.2', set: 'grate.2', say: '석탄을 끝까지 덜어 내자 그 밑에서 꼬인 종이가 드러났다.' },
        { label: '종이 띠를 집는다', if: 'grate.2&!got_strips&!got_strips_flat', give: 'strips', say: '재 위의 띠 넷을 부서지지 않게 집어 올렸다.' },
      ] },
    { model: 'coal-scuttle', at: [0.45, 3.55], rot: 90, state: { empty: '!grate.2', tipped: '!grate.1' }, deco: true },
    { id: 'mirror', model: 'pier-mirror', at: [0.85, 0.95], rot: 45, name: '천장까지 닿는 화장 거울',
      look: '천장에 닿을 듯한 화장 거울이 구석을 비스듬히 가로질렀다. 그 뒤에 물 스탠드가 숨어 있다.',
      looks: [{ if: 'mirror.test', text: '거울 뒤에 서면 화격자도, 그 앞에 무릎 꿇은 사람도 보이지 않는다. 폽스는 바로 여기 서 있었다.' }],
      actions: [{ label: '거울 뒤 물 스탠드로 돌아가 본다', if: '!mirror.test', set: 'mirror.test', say: '거울 뒤로 돌아가 보니 거울 판이 방의 서쪽 절반을 가린다.' }] },
    { model: 'water-stand', at: [0.30, 0.30], rot: 45, deco: true },
    { id: 'mchair', model: 'satin-armchair', at: [2.8, 2.6], rot: 90, name: '수놓은 공단 안락의자',
      look: '공단 안락의자. 오전, 이 방 앞에서 « I do not accuse your hand… » 하는 목소리가 들렸다. 문을 열자 메리가 여기서 일어서며 방 저편을 가리켰다.',
      looks: [{ if: 'chair.under', text: '의자 밑 파란 카펫의 결이 손가락 길이만 한 열쇠 모양으로 눌렸다. 고리 한쪽이 끊긴 모양이다. 눌린 자리에 놋쇠빛 가는 가루 몇 알이 떨어져 있다.' }],
      actions: [{ label: '의자 밑을 들여다본다', if: '!chair.under', set: 'chair.under', say: '무릎을 꿇고 의자 밑 카펫을 쓸어 보았다.' }] },
    { id: 'mtable', model: 'small-round-table', at: [4.8, 2.3], rot: 0, name: '작은 원탁',
      look: '오전에 엘리너가 한 손을 짚고 섰던 작은 탁자. 이 방은 바로 아래가 서재다.',
      looks: [{ if: 'listen.m', text: '방 한가운데서는 아래층 말소리가 들리지 않는다.' }],
      actions: [{ label: '방 한가운데서 귀를 기울인다', if: '!listen.m', set: 'listen.m', say: '폽스의 목소리는 한 마디도 들리지 않는다.' }] },
    { id: 'dress', model: 'dressing-table', at: [6.20, 3.4], rot: -90, name: '메리의 화장대',
      look: '은 손거울과 빗, 향수병 셋.' },
    { id: 'perfume', model: 'perfume-flacon', at: [6.02, 3.78], y: 0.79, name: '연보랏빛 향수병',
      look: '라벨에 ‘Violette’. 마개를 여니 진한 제비꽃 향이 퍼진다.',
      use: { hanky: { say: '손수건을 병에 대어 보았다. 기름 냄새 밑의 희미한 향이 이 병의 제비꽃 향과 같다.' } } },
    { model: 'sash-window', at: [2.2, 0], rot: 0, opts: { color: '#5d7fae' }, deco: true },
    { model: 'sash-window', at: [5.0, 0], rot: 0, opts: { color: '#5d7fae' }, deco: true },
    { model: 'connecting-door', at: [5.6, 4.84], rot: 180, opts: { open: true, locked: false }, deco: true },
    { id: 'molly', model: 'common:person', at: [4.3, 4.25], rot: 0, opts: { top: 'jacket', topColor: '#6a6f80', bottom: 'skirt', bottomColor: '#3a3a44', hair: 'long', hairColor: '#1e1a18', height: 1.58 }, name: '위층 하녀 몰리',
      look: '"정오에 제가 이 방 불에 석탄을 새로 넣었어요. 아가씨들이 심리에 내려가시고 난 뒤로는 아무도 이 방 불을 보지 않았고요."<br>"한나가 쓰던 머리 마는 종이요? 그건 얇은 박엽지예요."' },

    // ── 손님방과 벽장 ──
    { id: 'closet', model: 'spare-closet', at: [7.20, 0.86], rot: 90, state: { open: 'closet.open', ventOpen: 'vent.open' }, name: '손님방 붙박이 벽장',
      look: '손님방 구석의 붙박이 벽장. 아래층 서재와 침실을 잇는 통로 바로 위에 있다.',
      looks: [
        { if: 'closet.open', text: '옆벽 귀 높이에 무쇠 환기 격자가 박혔다. 바닥 먼지 위에 누군가 격자 앞에 서 있었던 자국이 있다. 그 위에 먼지가 아직 덜 앉았다.' },
        { if: 'vent.heard', text: '격자에 귀를 대면 아래층 통로의 말소리가, 그 너머 서재 탁자 쪽 소리까지 옆방에서처럼 들린다.' },
      ],
      actions: [
        { label: '벽장 문을 연다', if: '!closet.open', set: 'closet.open', say: '삐걱이는 문을 열었다.' },
        { label: '격자 덧판을 연다', if: 'closet.open&!vent.open', set: 'vent.open', say: '덧판을 젖히자 차가운 바람이 아래에서 올라온다.' },
        { label: '격자에 귀를 댄다', if: 'vent.open&!vent.heard', set: 'vent.heard', say: '폽스의 목소리가 바로 옆에 선 것처럼 또렷하다. "…들리면 내려와서 말해 주시오." 의자를 끄는 소리까지 들린다.' },
      ] },
    { model: 'walnut-bed', at: [11.5, 1.03], rot: 0, deco: true },
    { model: 'marble-mantel', at: [7.99, 3.2], rot: 90, opts: { white: true, fire: false }, deco: true },
    { id: 'vase', model: 'spare-vase', at: [8.2, 3.2], y: 1.28, name: '손님방 꽃병',
      look: '꽃이 꽂혀 있지 않은 자기 꽃병.',
      looks: [{ if: 'vase.look', text: '목 안쪽에 꼬아 만든 종이 끝 한 조각이 걸려 있다. 박엽지가 아니라 빳빳한 편지지다.' }],
      actions: [{ label: '꽃병 속을 들여다본다', if: '!vase.look', set: 'vase.look', say: '꽃병을 기울여 목 안을 들여다보았다.' }],
      use: {
        strips: { set: 'vase.match', say: '꽃병 목의 꼬투리와 같은 종이, 같은 방향의 꼬임이다. 이 띠들은 불쏘시개로 꼬여 한동안 이 꽃병에 꽂혀 있었다.' },
        strips_flat: { set: 'vase.match', say: '꽃병 목의 꼬투리와 같은 종이다. 이 띠들은 불쏘시개로 꼬여 한동안 이 꽃병에 꽂혀 있었다.' },
      } },
    { id: 'cdoor', model: 'connecting-door', at: [12.0, 4.84], rot: 180, opts: { locked: true }, name: '하웰 방과의 연결문',
      look: '손님방과 하웰의 방을 잇는 연결문. 잠겨 있다. 손님방 쪽 열쇠 구멍은 비었고, 하웰 방 쪽에서 보면 열쇠가 자물쇠에 꽂혀 있다.' },
    { model: 'sash-window', at: [15.6, 1.2], rot: -90, deco: true },
    { model: 'sash-window', at: [15.6, 3.6], rot: -90, deco: true },
    { model: 'sash-window', at: [10.5, 0], rot: 0, deco: true },
    { model: 'connecting-door', at: [9.4, 4.96], rot: 0, opts: { open: true, locked: false }, deco: true },

    // ── 하웰의 방 ──
    { id: 'hbed', model: 'walnut-bed', at: [14.6, 6.77], rot: 180, name: '하웰의 방',
      look: '침대는 반듯하고 책 몇 권이 줄을 맞춰 섰다. 지나치게 깔끔한 사람의 방이다.',
      looks: [{ if: 'listen.h', text: '아래층 말소리는 들리지 않는다.' }],
      actions: [{ label: '벽과 바닥에 귀를 대 본다', if: '!listen.h', set: 'listen.h', say: '벽에 귀를 댔다. 아무 소리도 없다.' }] },
    { id: 'pulp', model: 'chewed-pulp', at: [15.3, 5.2], name: '구석의 종이 뭉치',
      look: '구석 바닥에 종이 뭉치 셋. 씹어서 뭉친 것처럼 이빨 자국이 났다. 글자는 읽을 수 없다. 원고 용지보다 얇은 흔한 편지지다.' },
    { model: 'sash-window', at: [15.6, 6.35], rot: -90, deco: true },
    { model: 'connecting-door', at: [11.06, 6.35], rot: 90, opts: { open: true, locked: false }, deco: true },

    // ── 복도와 계단 머리 ──
    { id: 'edoor', model: 'connecting-door', at: [0, 6.35], rot: 90, opts: { locked: false }, name: '엘리너 방 문',
      look: '엘리너의 방. 그 밤 이 문은 열려 있었다. 지금은 닫혀 있다.' },
    { id: 'shead', model: 'hall-gas-fixture', at: [7.0, 7.8], rot: 180, opts: { lit: false }, name: '계단 머리',
      look: '아래층으로 내려가는 계단 머리의 가스등. 그 밤 10시 뒤로 꺼져 있었다.',
      looks: [{ if: 'listen.s', text: '웅얼거림만 올라올 뿐 알아들을 수 없다.' }],
      actions: [{ label: '계단 아래로 귀를 기울인다', if: '!listen.s', set: 'listen.s', say: '난간 너머로 몸을 숙였다. 목소리가 웅얼거린다.' }] },
    { id: 'gryce', model: 'common:person', at: [8.2, 6.6], rot: -90, opts: { top: 'coat', topColor: '#3d3830', bottomColor: '#2e2b28', hat: 'bowler', hatColor: '#2a2622', hair: 'short', hairColor: '#6b5a48', height: 1.72 }, name: '그라이스 형사',
      look: '그라이스가 복도 가스등을 바라본다. "아침에 서재와 침실은 양탄자 밑까지 뒤졌소. 열쇠는 없었지. 화격자에서 무엇이 나오든, 그게 언제 어떻게 거기 들어갔는지를 말해 주시오."',
      lock: {
        id: 'third', log: '메리 방 화격자 재를 헤쳐 보았다. 열쇠는 메리 의자 밑에서 엘리너가 주워 숨겼다가 화격자에 묻은 것이고, 꼬인 띠는 오후 재 위에 던져진 고인의 편지였다. 손님방 벽장 환기구로는 아래 방의 말소리가 샌다.', type: 'choice', button: '보고한다', labels: ['열쇠를 주운 곳', '띠가 들어온 때', '띠는 무엇', '말소리가 새는 곳'],
        slotOptions: [
          ['서재 탁자 밑', '2층 복도', '메리 의자 밑', '엘리너 방'],
          ['정오 전', '오후 재 위에', '석탄 쏟은 뒤'],
          ['엘리너의 종이', '고인의 편지', '머리 마는 종이'],
          ['메리 방', '손님방 벽장', '하웰 방', '계단 머리'],
        ],
        answer: ['메리 의자 밑', '오후 재 위에', '고인의 편지', '손님방 벽장'], maxTries: 3,
        cards: ['r3-dent', 'r3-ash', 'r3-blood', 'r1-square', 'r3-vent'],
        aha: '의자 밑에 열쇠 자국. 띠는 정오의 재 위, 쏟은 석탄 밑. 핏방울 묻은 편지지는 16×9 네모가 아니니 고인의 편지다. 말소리는 벽장으로 샌다.',
        prompt: '그라이스에게 넷을 보고한다.<br>① 엘리너는 화격자에 떨어뜨린 열쇠를 <b>어디서 주웠나</b>.<br>② 꼬인 띠는 <b>언제</b> 화격자에 들어갔나(정오에 새 석탄을 넣기 전 / 오후, 꺼져 가는 재 위에 / 엘리너가 석탄을 쏟은 뒤).<br>③ 그 띠는 <b>무엇</b>이었나(엘리너가 서재 탁자에서 가져간 종이 / 고인의 탁자에 있던 다른 편지 / 하녀가 쓰던 머리 마는 종이).<br>④ 아래층 통로의 말소리가 그대로 들리는 곳은.',
      } },
  ],
  solution: '메리 의자 밑 / 오후 재 위에 / 고인의 편지 / 손님방 벽장. 엘리너는 이 방 의자 밑에 떨어져 있던 열쇠를 주워 허리춤에 숨겼다가, 폽스가 거울 뒤에 간 사이 화격자에 떨어뜨리고 석탄을 쏟아 덮었다. 띠는 정오의 석탄이 다 탄 뒤, 엘리너가 오기 전 오후에 꺼져 가는 재 위에 던져졌다. 글씨 면에 핏방울이 튄 ‘Mr. Hora—’ 편지는 총성의 순간 고인의 탁자에 펴져 있던 편지이고, 엘리너가 가져간 봉투 크기 종이도 박엽지 머리 종이도 아니다. 손님방 벽장의 격자에서만 아래 통로의 말소리가 또렷이 들린다.',
  hints: [
    '폽스의 보고를 다시 읽고, 화격자의 석탄을 끝까지 들어내 층을 보세요. 거울 뒤에 서 보고, 안락의자 밑을 보세요. 몰리에게 불 이야기를 들으세요. 꼬인 띠는 가방에서 펴 보고 꽃병에도 대 보세요. 메리 방, 하웰 방, 계단 머리, 손님방 벽장에서 차례로 귀를 기울여 보세요.',
    '엘리너는 두 손을 하녀들 어깨에 걸친 채 곧장 이 방에 왔고, 오자마자 의자 곁에 주저앉았다 일어나며 허리춤을 여몄습니다. 아침에 서재와 침실엔 열쇠가 없었습니다. 띠는 정오에 넣은 석탄의 재 위, 쏟은 석탄 밑에 있습니다. 띠의 크기와 글씨 면의 핏방울을, 서재 탁자 피 얼룩 속의 깨끗한 네모(16×9 cm)와 박엽지 머리 종이와 견주세요.',
    '열쇠는 엘리너가 이 방에서 주워 숨겼다가 폽스가 자리를 비운 틈에 처리했습니다. 띠가 들어온 때는 재와 석탄의 층 순서가, 띠의 정체는 글씨 면의 핏방울과 종이의 크기가 말해 줍니다. 말소리는 층마다 귀를 대 보고 가장 또렷한 곳을 고르세요. 네 칸을 이 근거대로 채우면 됩니다.',
  ],
  fragment: {
    title: '두 사촌의 목소리',
    text: '그라이스는 부러진 열쇠를 손바닥에 올려놓고 잉크병이라도 보듯 한참 바라보았다. 응접실로 불려 간 엘리너는 열쇠를 숨기려 한 것만 인정하고, 그 밖에는 한마디도 하지 않겠다며 나갔다.<br><br>나는 혐의 목록 여섯째 줄에 열쇠를 적었다. 이번엔 뒷장에 반박을 적지 못했다. 그녀는 메리의 방에서 그것을 주웠다. 누구를 위해 숨겼는가.<br><br>오전에 파란 방 문 앞에서 들은 목소리가 다시 떠올랐다. 마음과 머리와 뜻을 고발한다던 목소리. 나는 그것이 메리의 목소리라고 믿었다. 두 사촌의 목소리가 그토록 닮았다는 것을 그때는 대수롭지 않게 여겼다.<br><br>그리고 화격자의 띠. 엘리너보다 먼저, 오후의 꺼져 가는 재 위에, 누군가 고인의 탁자에 있던 편지를 던졌다.',
  },
});
