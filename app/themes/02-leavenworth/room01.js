// 〈레번워스 저택〉 방 1: 2층 서재와 침실 — 의자의 방향·거리·권총(총신과 실린더 따로)·문단속으로 범인이 쏜 자리와 빠져나간 길을 가린다(선택형 4칸).
// 근거: design/puzzles/02-leavenworth.md ‘방 1’, design/themes/02-leavenworth.md ‘방 1’ 배치표(평면도 1단위 = 0.1 m), 원작 1·2·3·5·8장, 미주 평면도.
// 검사: tools/puzzles/02-leavenworth/room01.py
G.registerRoom('02-leavenworth', 1, {
  title: '2층 서재와 침실',
  intro: '1876년 3월 5일 아침, 뉴욕 5번가의 레번워스 저택. 어젯밤 주인이 2층 서재 탁자에 앉은 채 뒤통수에 총을 맞았다.',
  // 단서 카드: 조사하면 가방에 들어가고, 답하는 화면에서 꺼내 볼 수 있다(글은 방 안 문장 그대로).
  cards: [
    { id: 'r1-chair', title: '통로를 등진 의자', text: '등이 동벽의 통로 입구를 정면으로 향한다. 고인은 여기 앉은 채 앞으로 쓰러졌다. 의자에서 일어나지도, 돌아보지도 않았다.', at: 'arm' },
    { id: 'r1-reach', title: '문턱에서 0.9 m', text: '문턱에서 서재 쪽으로 한 걸음(30 cm) 들어선 자리에서 의자 등받이 위, 고인의 뒤통수가 있었을 자리까지 0.9 m. 의자의 등이 정확히 이쪽을 향한다.', at: 'pdoor', if: 'measured' },
    { id: 'r1-soot', title: '한 약실의 그을음', text: '약실 일곱 개 모두 장전되어 있다. 앞면을 창빛에 비추니 한 약실의 가장자리에만 희미한 그을음 줄이 둥글게 남았다.', item: 'cylinder' },
    { id: 'r1-ammo', title: '50발들이에 42발', text: '탄약 상자의 탄을 하나하나 세었다. 42발.', at: 'stand', if: 'counted' },
    { id: 'r1-door', title: '열쇠 없는 자물쇠', text: '자물쇠의 혀는 튀어나온 채다. 잠겨 있었다는 뜻이다. 열쇠 구멍은 비어 있다. 이 자물쇠는 안에서도 밖에서도 같은 열쇠로 잠근다.', at: 'ldoor' },
    { id: 'r1-square', title: '피 얼룩 속 네모', text: '얼룩 한가운데에 손바닥만 한 네모 하나가 깨끗하다. 가로 16 cm, 세로 9 cm쯤. 피가 튀던 순간 거기 무언가가 놓여 있다가 나중에 치워졌다.', at: 'tbl' },
  ],
  place: '저택 2층',
  view: 'top',   // 서재·통로·침실·복도가 칸막이로 이어진 긴 층이라 조감이 낫다
  size: [15.6, 7.8], height: 3.8, cut: 's',
  floor: '#6a4a32', floorTile: 1.0, floorStyle: 'boards', wall: '#4f4a32', walls: { e: '#b8b48a', s: '#6a2a24' }, skirting: 0x2f1e15,
  mood: 'day',
  ambience: ['clock', 'fire', 'wind'],
  lights: [
    { at: [3.1, 2.6, 1.0], color: '#dfe6f0', power: 0.9, range: 7, if: 'shut.open' },
    { at: [11.8, 2.4, 3.9], color: '#e8e2d0', power: 0.6, range: 8 },
  ],
  start: [3.2, 6.5],
  startItems: ['gnote'],
  // 서재(x0~6.48, z0~4.9) · 통로(x6.48~7.93, z1.70~2.77, 북쪽 와인 벽장·남쪽 옷장) · 침실(x7.93~15.6) · 2층 복도(x0~7.93, z4.9~7.8)
  partitions: [
    { from: [6.48, 0], to: [6.48, 4.9], gaps: [[1.70, 2.77]], h: 3.0, color: '#4f4a32' },
    { from: [7.93, 0], to: [7.93, 7.8], gaps: [[1.70, 2.77]], h: 3.0, color: '#b8b48a' },
    { from: [6.48, 1.12], to: [7.93, 1.12], t: 0.1, h: 3.8, color: '#4f4a32' },
    { from: [6.48, 3.42], to: [7.93, 3.42], t: 0.06, color: '#4f4a32' },
    { from: [0, 4.9], to: [7.93, 4.9], gaps: [[1.55, 3.68]], color: '#6a2a24' },
  ],
  items: {
    gnote: {
      name: '그라이스의 아침 메모', model: 'gryce-report',
      look: `<div class="paper"><b>토머스(집사)</b>
"아침 6시에 내려가 보니 정문, 뒷문, 지하 출입구, 1층과 2층 창이 모두 제가 잠근 그대로였습니다. 서재 문도 침실 문도 잠겨 있어 하웰 씨와 제가 서재 문을 부쉈습니다. 시계와 지갑은 주머니에 그대로였습니다."
"주인님은 침대 머리맡 면도대 서랍에 작은 권총을 두셨습니다. 사신 날 상자에서 일곱 발을 넣으시고는 그 뒤로 한 번도 쏘신 적이 없습니다."

<b>메이너드 박사(첫 검안)</b>
"상처는 하나, 뒤통수 한가운데. 총알은 뒤에서 곧장 앞으로, 45도쯤 위로 올라갔소. 1 m 안팎에서 쏘았소. 즉사요. 고개를 돌린 흔적이 없소."

<b>그라이스</b>
"탁자 위엔 책 두 권, 원고 더미, 잉크가 마른 펜, 디캔터와 잔 둘. 편지 같은 건 없었소. 열쇠는 서재에도 침실에도 없었소."</div>`,
    },
    hanky: {
      name: '엘리너 이니셜 손수건', model: 'eleanore-handkerchief', opts: { folded: true },
      look: '‘E. L.’ 자수. 한쪽이 기름과 그을음으로 더럽혀졌다. 총신을 감싸 쥐고 닦은 자국이다. 다림 금이 아직 날카롭다. 기름 냄새 밑으로 희미하게 제비꽃 향이 난다.',
    },
    revolver: {
      name: 'S&W 32구경 리볼버', model: 'sw-revolver',
      look: '총신은 안팎이 닦여 반짝인다. 약실 일곱 개에 모두 탄이 들어 있다. 탄을 넣으려면 걸쇠를 눌러 총신을 젖히고 실린더를 통째로 빼내야 한다.',
      actions: [
        { label: '걸쇠를 눌러 총신을 젖히고 실린더를 빼낸다', if: '!got_cylinder', give: 'cylinder', say: '걸쇠를 누르자 총신이 젖혀지고 실린더가 빠져나왔다.' },
      ],
    },
    cylinder: {
      name: '리볼버 실린더', model: 'revolver-cylinder',
      look: '약실 일곱 개 모두 장전되어 있다. 앞면을 창빛에 비추니 한 약실의 가장자리에만 희미한 그을음 줄이 둥글게 남았다. 총알이 나가면 그 약실 앞에 반드시 남는 그을음이다. 총신은 반짝이는데 실린더는 닦이지 않았다.',
    },
  },
  props: [
    // ── 서재 ──
    { id: 'tbl', model: 'library-table', at: [3.12, 2.15], rot: 0, state: { open: 'tbl.open' }, name: '서재 바이즈 탁자',
      look: '초록 바이즈 탁자. 고인이 앉았던 동쪽 끝 앞에 검붉은 얼룩이 번졌다. 얼룩 한가운데에 손바닥만 한 네모 하나가 깨끗하다. 가로 16 cm, 세로 9 cm쯤. 피가 튀던 순간 거기 무언가가 놓여 있다가 나중에 치워졌다.',
      looks: [{ if: 'tbl.open', text: '서랍에 원고 용지가 가득하다. 편지 크기(가로 20 cm, 세로 25 cm) 괘선지를 열두 장씩 묶은 것이 열두 묶음. 탁자 위 원고와 같은 종이다.' }],
      actions: [{ label: '탁자 서랍을 연다', if: '!tbl.open', set: 'tbl.open', say: '묵직한 서랍이 미끄러져 나온다.' }] },
    { id: 'arm', model: 'library-armchair', at: [5.30, 2.40], rot: -90, state: { handkerchief: '!got_hanky' }, name: '고인의 안락의자',
      look: '서쪽을 보고 놓인 가죽 안락의자. 등이 동벽의 통로 입구를 정면으로 향한다. 고인은 여기 앉은 채 앞으로 쓰러졌다. 의자에서 일어나지도, 돌아보지도 않았다.',
      looks: [{ if: '!got_hanky', text: '쿠션 뒤 깊숙이 흰 천 모서리가 비죽 보인다.' }],
      actions: [{ label: '쿠션 뒤를 더듬는다', if: '!got_hanky', give: 'hanky', say: '누군가 일부러 깊이 쑤셔 넣은 손수건이다. 그라이스가 "증거물이니 잠시 맡아 두시오" 한다.' }] },
    { model: 'library-side-chair', at: [2.3, 1.35], rot: 0, deco: true },
    { model: 'library-side-chair', at: [3.9, 1.35], rot: 0, deco: true },
    { model: 'library-side-chair', at: [2.3, 2.95], rot: 180, deco: true },
    { model: 'library-side-chair', at: [3.9, 2.95], rot: 180, deco: true },
    { model: 'library-side-chair', at: [1.05, 2.15], rot: 90, deco: true },
    { model: 'marble-mantel', at: [0, 2.45], rot: 90, opts: { fire: false }, deco: true },
    { model: 'library-bookcase', at: [4.95, 4.84], rot: 180, deco: true },
    { id: 'win', model: 'sash-window', at: [1.4, 0], rot: 0, state: { shutters: '!shut.open' }, name: '서재 북창',
      look: '옆길로 난 창. 덧문이 닫혀 있어 서재가 어둑하다.',
      looks: [{ if: 'shut.open', text: '창 걸쇠는 안에서 걸려 있다. 창턱 먼지도 흐트러지지 않았다. 서재 창 둘과 침실 창 다섯이 모두 이렇다.' }],
      actions: [{ label: '덧문을 연다', if: '!shut.open', set: 'shut.open', say: '덧문을 젖히자 서재가 밝아진다.' }] },
    { model: 'sash-window', at: [4.9, 0], rot: 0, state: { shutters: '!shut.open' }, deco: true },
    { id: 'ldoor', model: 'library-door', at: [2.6, 4.84], rot: 180, opts: { forced: true }, name: '서재 복도 문',
      look: '아침에 하웰과 토머스가 부숴 연 문. 자물쇠의 혀는 튀어나온 채다. 잠겨 있었다는 뜻이다. 열쇠 구멍은 비어 있다. 이 자물쇠는 안에서도 밖에서도 같은 열쇠로 잠근다.' },
    { id: 'pdoor', model: 'passage-doorway', at: [6.42, 2.24], rot: -90, name: '통로 입구(문턱)',
      look: '좁은 문턱 너머 짧은 통로가 침실로 이어진다. 침실에서 권총을 들고 통로를 지나온 사람은 이 문턱에 서기 전까지 의자에 앉은 사람에게 보이지 않는다.',
      looks: [{ if: 'measured', text: '문턱에서 서재 쪽으로 한 걸음(30 cm) 들어선 자리에서 의자 등받이 위, 고인의 뒤통수가 있었을 자리까지 0.9 m. 의자의 등이 정확히 이쪽을 향한다. 의자 옆 창 쪽 곁은 1 m, 탁자 모서리 고인 맞은편은 0.9 m, 통로 너머 침실은 3 m가 넘는다.' }],
      actions: [{ label: '줄자로 의자까지 재 본다', if: '!measured', set: 'measured', say: '그라이스가 문턱 안쪽을 짚었다. "여기 서면 손을 뻗어 닿을 거리요."' }] },
    { model: 'gasolier', at: [3.12, 2.15], y: 2.32, opts: { lit: false }, deco: true },
    { id: 'ms', model: 'manuscript-pile', at: [3.6, 2.0], y: 0.77, rot: 8, name: '레번워스의 원고 더미',
      look: '비서가 날마다 받아쓰기를 정서해 쌓은 원고. 맨 위 장의 반듯한 필체가 어젯밤 받아쓰기에서 끊겼다. 서랍 속 괘선지와 같은 종이다.' },
    { id: 'sherry', model: 'sherry-decanter', at: [4.35, 1.95], y: 0.77, opts: { half: true }, name: '셰리 디캔터와 잔 둘',
      look: '디캔터와 와인잔 둘. 한 잔은 비었고, 고인 자리 쪽 잔은 반쯤 남았다. 고인은 그 한 잔을 다 마시지 못했다.' },
    { id: 'ink', model: 'inkstand-pen', at: [4.5, 2.4], y: 0.77, opts: { open: true }, name: '잉크스탠드와 펜',
      look: '펜촉에 잉크가 말라붙었다. 고인은 쓰러지는 순간까지 무언가를 쓰고 있었다. 그런데 쓰던 종이는 탁자 어디에도 없다.' },
    { id: 'knife', model: 'penknife-shavings', at: [4.25, 2.55], y: 0.77, rot: 20, name: '주머니칼과 나뭇조각',
      look: '펼쳐진 주머니칼. 의자 곁 바닥에 탁자 다리에서 막 깎여 나온 호두나무 부스러기 셋. 어젯밤 누군가 여기 앉아 손을 가만두지 못했다.' },

    // ── 통로 ──
    { id: 'wine', model: 'wine-closet', at: [6.93, 1.44], rot: 0, state: { open: 'wine.open' }, name: '통로 와인 벽장',
      look: '통로의 붙박이 와인 벽장.',
      looks: [{ if: 'wine.open', text: '잔 줄에 두 자리가 비었다. 디캔터 자리도 비었다. 탁자 위의 디캔터와 두 잔이 여기서 나갔다.' }],
      actions: [{ label: '벽장 문을 연다', if: '!wine.open', set: 'wine.open', say: '셰리 냄새가 확 풍긴다.' }] },
    { id: 'vent', model: 'passage-ventilator', at: [7.64, 1.17], rot: 0, name: '통로 높은 곳의 환기 격자',
      look: '천장 가까이에 박힌 무쇠 격자. 손을 대 보니 찬 바람이 위로 빨려 올라간다. 환기통이 벽 속을 타고 위층 어딘가로 이어져 있다.' },
    { model: 'towel-rack', at: [7.87, 1.45], rot: -90, deco: true },
    { model: 'clothes-closet', at: [6.88, 3.08], rot: 180, deco: true },
    { model: 'set-washstand', at: [7.58, 3.03], rot: 180, deco: true },

    // ── 침실 ──
    { id: 'bed', model: 'half-tester-bed', at: [11.60, 6.76], rot: 180, opts: { closed: true }, name: '커튼 친 침대',
      look: '커튼을 친 침대. 서재에서 옮겨 온 고인이 누워 있다. 이불은 어젯밤 잠자리에 든 흔적 없이 반듯했다고 한다.' },
    { id: 'stand', model: 'shaving-stand', at: [14.05, 7.52], rot: 180, state: { open: 'stand.open', empty: 'got_revolver' }, name: '면도대',
      look: '침대 머리맡의 면도대. 맨 위 서랍이 잠겨 있고 열쇠가 꽂힌 채다. 고인은 이 서랍에 작은 권총을 두었다.',
      looks: [
        { if: 'stand.open', text: '서랍 속에 자주색 벨벳 케이스와 판지 탄약 상자(‘No. 32’, 50발들이).' },
        { if: 'counted', text: '탄약 상자의 탄을 하나하나 세었다. 42발.' },
      ],
      actions: [
        { label: '열쇠를 돌려 서랍을 연다', if: '!stand.open', set: 'stand.open', say: '꽂힌 열쇠를 돌리니 서랍이 열린다. 누구든 이 열쇠만 돌리면 열 수 있었다.' },
        { label: '벨벳 케이스에서 권총을 꺼낸다', if: 'stand.open&!got_revolver', give: 'revolver', say: '케이스에서 권총을 꺼냈다.' },
        { label: '탄약 상자의 탄을 센다', if: 'stand.open&!counted', set: 'counted', say: '판지 칸에 꽂힌 탄을 한 줄씩 세었다.' },
      ] },
    { id: 'bdoor', model: 'bedroom-door', at: [7.99, 6.2], rot: 90, opts: { bolted: true }, name: '침실 복도 문',
      look: '침실의 복도 문. 안쪽 빗장이 걸려 있고 열쇠도 안쪽 자물쇠에 꽂힌 채다. 빗장은 방 안에서만 지를 수 있다.' },
    { model: 'sash-window', at: [9.9, 0], rot: 0, deco: true },
    { model: 'sash-window', at: [13.4, 0], rot: 0, deco: true },
    { model: 'sash-window', at: [15.6, 1.45], rot: -90, deco: true },
    { id: 'bwin', model: 'sash-window', at: [15.6, 4.05], rot: -90, name: '침실 창(5번가 쪽)',
      look: '5번가로 난 창. 걸쇠가 안에서 걸려 있다. 침실 창 다섯이 다 같다.' },
    { model: 'sash-window', at: [15.6, 6.75], rot: -90, deco: true },
    { model: 'marble-mantel', at: [9.3, 7.8], rot: 180, opts: { white: true, fire: false }, deco: true },
    { model: 'gasolier', at: [11.75, 3.9], y: 2.32, opts: { lit: false }, deco: true },
    { model: 'library-side-chair', at: [9.3, 6.2], rot: 0, deco: true },

    // ── 2층 복도 ──
    { id: 'hgas', model: 'hall-gas-fixture', at: [5.0, 4.96], rot: 0, opts: { lit: false }, name: '2층 복도 가스등',
      look: '2층 복도의 놋쇠 벽등. 받침 둘레를 투각 세공 바구니가 감쌌다. 하인들이 밤 10시에 끈 뒤로 이 복도는 밤새 캄캄했다.' },
    { model: 'hall-gas-fixture', at: [7.4, 7.8], rot: 180, opts: { lit: false }, deco: true },
    { id: 'gryce', model: 'common:person', at: [6.7, 6.7], rot: -90, opts: { top: 'coat', topColor: '#3d3830', bottomColor: '#2e2b28', hat: 'bowler', hatColor: '#2a2622', hair: 'short', hairColor: '#6b5a48', height: 1.72 }, name: '그라이스 형사',
      look: '그라이스가 사람 대신 문손잡이를 바라보며 말한다. "무언가를 잡으면 나한테 오시오. 떠들지 말고."',
      lock: {
        id: 'gryce1', log: '의자의 방향과 거리, 권총을 따져 서재의 일을 되짚었다. 범인은 통로 문턱에서 고개 숙인 고인의 뒤통수를 쏜 뒤 총신만 닦고 다시 장전해 서랍에 넣었고, 서재 문을 밖에서 잠그고 열쇠를 가져갔다. 권총 자리를 아는 집안사람의 짓이다.', type: 'choice', button: '결론을 말한다', labels: ['쏜 자리', '쏜 뒤 권총', '서재 문', '범인은'],
        slotOptions: [
          ['통로 문턱', '침실 안', '의자 옆', '탁자 앞'],
          ['가져갔다', '모두 닦음', '총신만 닦음', '총신 닦고 장전'],
          ['창으로 나감', '침실 문으로', '안에서 잠금', '밖에서 잠금'],
          ['밖의 강도', '스스로', '집을 아는 이'],
        ],
        answer: ['통로 문턱', '총신 닦고 장전', '밖에서 잠금', '집을 아는 이'], maxTries: 3,
        cards: ['r1-chair', 'r1-reach', 'r1-soot', 'r1-ammo', 'r1-door'],
        aha: '등진 의자 뒤 문턱에서 0.9 m. 쏜 한 발은 상자 탄으로 다시 채웠다. 열쇠 없이 잠긴 문은 밖에서 잠근 것이다. 총 자리를 아는 사람.',
        prompt: '그라이스가 문손잡이를 바라본 채 묻는다. "본 걸 말해 보시오. 나한테만."<br>수첩에 네 줄을 적는다.<br>① 범인은 <b>어디서 쐈나</b>(의자 옆 = 창 쪽 곁, 탁자 앞 = 고인 맞은편).<br>② 쏜 뒤 <b>권총을 어떻게 했나</b>(가져갔다 / 모두 닦아 서랍에 / 총신만 닦아 서랍에 / 총신만 닦고 다시 장전해 서랍에).<br>③ 서재를 <b>어떻게 나갔나</b>(창 / 침실 문 / 서재 문을 열쇠째 안에서 잠금 / 서재 문을 밖에서 잠그고 열쇠를 가져감).<br>④ 범인은 <b>어떤 사람인가</b>(밖에서 숨어든 강도 / 스스로 쏨 / 이 집과 이 방을 아는 사람).',
      } },
  ],
  solution: '통로 문턱 / 총신 닦고 장전 / 밖에서 잠금 / 집을 아는 이. 범인은 침실 면도대에서 권총을 꺼내 통로를 지나 문턱에서 고개 숙인 고인의 뒤통수를 1 m 거리에서 쐈다. 총신만 닦고 상자의 탄 한 발로 다시 채워 서랍에 넣었다. 창과 침실 문은 안에서 잠겼으니 서재 문으로 나가 밖에서 잠그고 열쇠를 가져갔다. 아무것도 훔치지 않았고, 권총 자리와 쓰는 법을 알았고, 고인은 돌아보지도 않았다.',
  // 힌트(2026-12-10 매니아 시험 뒤 다시 씀): 1 = 어디로·무엇을, 2 = 어떻게, 3 = 거의 답. 답을 넣는 곳은 엔진이 힌트 1 밑에 붙인다.
  hints: [
    '서재와 침실을 오가며 물증을 모으는 방입니다. 고인의 의자, 서재 문과 통로 문턱, 침실 면도대 서랍, 탄약 상자, 창과 침실 문을 살펴보세요. 가방의 그라이스 메모도 다시 읽으세요. 결론은 복도의 그라이스 형사에게 말합니다.',
    '통로 문턱에서 의자까지 줄자로 재 보세요. 권총은 총신과 실린더를 따로 빛에 비춰 보고, 탄약은 하나하나 세어 보세요. 메모의 “상자에서 일곱 발을 넣었다”와 상자에 남은 탄 수를 맞대면 몇 발이 비는지 나옵니다. 창과 침실 문이 어느 쪽에서 잠겼는지, 서재 열쇠가 어디 있는지도 맞대 보세요.',
    '상처는 1 m 안팎에서 곧장 뒤에서, 의자의 등은 통로 입구를 향합니다. 총신은 반짝이는데 실린더 한 약실에만 그을음, 일곱 발이 다 들어 있는데 상자는 50 − 7 = 43발이어야 할 것이 42발입니다. 창과 침실 문은 안에서 잠겼고 서재 열쇠는 어디에도 없습니다. 훔친 것이 없고 고인은 돌아보지 않았습니다. 이것으로 네 칸을 채우세요.',
  ],
  fragment: {
    title: '열쇠 없는 문',
    text: '그라이스는 내 수첩을 들여다보지도 않고 문손잡이만 바라보며 고개를 끄덕였다. "흔한 악당 짓이 아니오. 머리 좋은 자가 한 일이지."<br><br>밀실은 아니었다. 문을 잠근 손이 열쇠를 주머니에 넣고 나갔을 뿐이다. 그 손은 면도대 서랍이 어디 있는지, 그 총에 탄을 어떻게 넣는지 알았다. 고인이 등을 보인 채 돌아보지도 않을 만큼 익숙한 발소리를 가졌다.<br><br>계단을 내려가다 아침에 사무소로 소식을 전하러 왔던 비서와 마주쳤다. 조카딸들 이야기를 꺼내자 그의 눈이 잠깐 굳었다. 오후 3시, 1층 큰 객실에서 검시가 열린다.',
  },
});
