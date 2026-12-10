// 〈레번워스 저택〉 방 2: 1층 큰 객실 — 검시 심리의 증언과 증거물로 그 밤에 일어난 일곱 가지를 차례로 잇는다(순서 자물쇠).
// 근거: design/puzzles/02-leavenworth.md ‘방 2’, design/themes/02-leavenworth.md ‘방 2’ 배치표, 원작 2~5·7·8장.
// 검사: tools/puzzles/02-leavenworth/room02.py
G.registerRoom('02-leavenworth', 2, {
  title: '1층 큰 객실',
  intro: '같은 날 오후, 큰 객실에서 검시 심리가 열렸다. 지금은 휴정 중이고, 대리석 원탁에 증거물이 놓여 있다.',
  // 단서 카드: 조사하면 가방에 들어가고, 답하는 화면에서 꺼내 볼 수 있다(글은 방 안 문장 그대로).
  cards: [
    { id: 'r2-basket', title: '저녁 전의 빨래 바구니', text: '어제 오후 저녁 식사 바로 전에 다른 빨래랑 바구니에 담아 엘리너 아가씨 방에 갖다 놨어요.', at: 'kate' },
    { id: 'r2-slam', title: '정문이 쾅', text: '토머스 아저씨랑 부엌에 있을 때 정문이 쾅 닫혔어요. 그땐 저도 아직 아래층에 있었어요.', at: 'molly' },
    { id: 'r2-ten', title: '10시의 소등', text: '10시 종이 칠 때 몰리, 한나랑 셋이 같이 올라갔어요. 몰리가 복도 가스를 끄면서 올라갔고요.', at: 'kate' },
    { id: 'r2-howell', title: '10시 반의 하웰', text: '10시 반에 인사드리고 3층으로 올라갔습니다.', item: 'record' },
    { id: 'r2-libdoor', title: '서재 문, 그리고 11시', text: '문을 닫기 전에 아래층에서 서재 문이 닫히는 소리를 들었습니다. 그러고 문을 닫고 누우니 홀 시계가 11시를 쳤어요.', item: 'record' },
    { id: 'r2-candle', title: '11시의 맨 양초', text: '복도 가스가 다 꺼져 있어서 촛대도 없이 맨 양초에 불을 붙였어요. 불을 붙일 때 아래층 시계가 막 11시를 다 쳤고요.', at: 'molly' },
    { id: 'r2-bolt', title: '그대로인 뒷문 빗장', text: '문단속은 11시 조금 전에 마쳤습니다. 뒷문 빗장까지 지르고 지하 제 방에서 잤지요. 아침 6시에 보니 뒷문 빗장도 제가 지른 그대로 걸려 있었습니다.', at: 'thomas' },
    { id: 'r2-margin', title: '자리를 뜬 사람', text: '오후 심리 동안 메리 양은 증인석 옆자리를 한 번도 뜨지 않았다. 하인들은 내내 북쪽 구석에 모여 있었다. 손수건이 제시되자 비서 하웰 씨가 물 한 잔을 청하고 잠시 자리를 떴다.', item: 'record' },
  ],
  place: '큰 객실',
  stand: [9.6, 4.4], face: 'w',   // 동쪽 트인 바닥에서 원탁·피아노·증인들이 있는 서쪽을 본다
  size: [11.0, 7.6], height: 4.6, cut: 'e',
  floor: '#cdbb98', floorTile: 1.2, floorStyle: 'boards', wall: '#e2d6b8', skirting: 0x3b2019,
  mood: 'day', moodBy: { day: 'day', night: 'night' },
  ambience: ['clock', 'fire', 'gaslamp'],
  lights: [
    { at: [8.2, 3.0, 3.8], color: '#ffbf62', power: 1.3, range: 6, if: '@night' },
    { at: [5.6, 3.2, 3.8], color: '#fff3dc', power: 0.6, range: 10, if: '@day' },
  ],
  start: [9.2, 6.2],
  startItems: ['gnote', 'hanky', 'cylinder'],
  phases: [
    { id: 'day', label: '3월 5일 오후', note: '— 검시 심리, 휴정 중' },
    { id: 'night', label: '3월 4일 밤', note: '— 가스 분출구 하나만 켠 객실(토머스의 기억)' },
  ],
  phase0: 'day',
  items: {
    photos: {
      name: '사진 두 장', model: 'cabinet-photos',
      look: '캐비닛 카드 두 장. 왼쪽은 <b>짙은 머리</b>를 단정히 묶은 엘리너, 오른쪽은 <b>아주 연한 금발</b>, 거의 은빛에 가까운 머리의 메리.',
    },
    gnote: {
      name: '그라이스의 아침 메모', model: 'gryce-report',
      look: `<div class="paper"><b>토머스</b>: 아침 6시에 문과 창이 모두 잠근 그대로. 시계와 지갑 그대로. 권총은 산 날 일곱 발을 넣은 뒤 쏜 적 없다.
<b>메이너드 박사</b>: 뒤통수 한가운데, 뒤에서 곧장 45도 위로, 1 m 안팎. 즉사.
<b>그라이스</b>: 탁자 위에 편지는 없었다. 서재 열쇠는 어디에도 없다.
<b>방 1의 결론</b>: 통로 문턱에서 쐈고, 총신만 닦고 다시 장전해 서랍에 넣었고, 서재 문을 밖에서 잠그고 열쇠를 가져갔다. 이 집을 아는 사람.</div>`,
    },
    hanky: {
      name: '엘리너 이니셜 손수건', model: 'eleanore-handkerchief', opts: { folded: true },
      look: '‘E. L.’ 자수, 총신을 닦은 기름과 그을음, 희미한 제비꽃 향. 오후 심리에 증거물로 제시되었다가 다시 맡았다.',
      actions: [{ label: '펼쳐서 다림 금을 살핀다', say: '다린 금이 칼날처럼 서 있다. 구겨진 것은 기름에 전 한쪽 귀퉁이뿐이다. 빨아 다린 뒤 이 손수건이 쓰인 것은 그 한 번뿐이다.' }],
    },
    cylinder: {
      name: '리볼버 실린더', model: 'revolver-cylinder',
      look: '면도대 권총에서 빼낸 실린더. 일곱 약실 모두 장전, 한 약실 가장자리에만 그을음.',
    },
    bullet: {
      name: '빼낸 총알', model: 'bullet',
      look: '연수에서 빼낸 작은 납 총알. 옆면에 강선 홈이 다섯 줄.',
    },
    caliber: {
      name: '구경 대조 메모', model: 'bullet',
      look: '총알이 그을음 난 약실 입구에 꼭 맞는다. 면도대 권총이 쏜 No. 32 탄이다.',
    },
    robbins: {
      name: '로빈스 명함', model: 'robbins-card',
      look: '‘Mr. Le Roy Robbins’. 인쇄가 아니라 그 자리에서 펜으로 흘려 쓴 명함이다. 그라이스가 "필체는 언젠가 쓸모가 있소" 한다.',
    },
    record: {
      name: '기자의 속기록(사본)', model: 'gryce-report',
      look: `<div class="paper"><b>검시 심리 속기록 — 3월 5일, 고인 댁 큰 객실</b>

<b>메이너드 박사</b> 연수에서 빼낸 총알을 배심에 냄.

<b>비서 하웰</b> "9시 반부터 서재에서 받아쓰기를 했습니다. 끝에 셰리를 한 잔씩 했는데, 그분은 반쯤 드시고 내려놓으셨습니다. 10시 반에 인사드리고 3층으로 올라갔습니다. 엘리너 아가씨 방문이 반쯤 열려 있었습니다. 잠들 무렵 복도에서 옷 스치는 소리를 들은 것 같습니다."
(배심원: 반 잔이 남았다면 증인이 나간 직후에 무슨 일이 있었다는 말인가.)
"최근 두 주 동안 이 일과 관계있는 편지는 없었습니다."

<b>Bohn & Co. 점원</b> "No. 32 탄, 스미스 앤드 웨슨 소형 권총용입니다." (권총을 보고) "총신은 닦았는데 실린더는 잊었군요."

<b>하웰(다시)</b> "그분이 이 권총을 보여 주신 적이 있습니다. 3주쯤 전, 엘리너 아가씨가 이 권총을 들고 장전하고 쏘는 법을 물으셔서 설명해 드렸습니다."

<b>메리 양</b> "그 밤엔 제 방에 붙잡혀 있었어요. 권총은 산 날 이후 본 적도 없습니다."

<b>엘리너 양</b> "저녁 식탁을 떠난 뒤 토머스가 로빈스라는 분의 명함을 가져왔지만 만나지 않겠다고 했습니다. 방문을 열어 두었고, 하웰 씨가 서재에서 올라오는 소리를 들었어요. 그 뒤로도 10분, 어쩌면 20분 넘게 열어 두었습니다. 총소리는 듣지 못했어요. 문을 닫기 전에 아래층에서 서재 문이 닫히는 소리를 들었습니다. 그러고 문을 닫고 누우니 홀 시계가 11시를 쳤어요. 한나는 오지 않았습니다."
"어제 정오쯤 면도대 서랍을 열었다가 열쇠를 돌려 잠그고, 꽂아 둔 채 나왔습니다."
"서재 열쇠는 손잡이가 부러져 다른 열쇠와 조금 달라요."
(탁자에서 종이를 가져갔느냐는 물음에는 답을 거부.)
(손수건을 보고) "제 것이에요. 며칠 전에 삼촌 방에 두고 왔는지도…"
(요리사 케이트의 세탁 증언 뒤 엘리너 양 실신. 하녀 둘이 위층으로 부축해 갔고 폽스 경관이 뒤따랐다. 휴정.)

<small>여백 메모: 오후 심리 동안 메리 양은 증인석 옆자리를 한 번도 뜨지 않았다. 하인들은 내내 북쪽 구석에 모여 있었다. 손수건이 제시되자 비서 하웰 씨가 물 한 잔을 청하고 잠시 자리를 떴다.</small></div>`,
    },
  },
  combos: [
    { a: 'bullet', b: 'cylinder', result: 'caliber', text: '<p>총알을 그을음 난 약실 입구에 맞대 보았다. 꼭 맞는다. 면도대의 그 권총이 쏜 총알이다.</p>' },
  ],
  props: [
    // ── 벽 ──
    { model: 'bow-window', at: [8.2, 0], rot: 0, state: { closed: '@night', night: '@night' }, deco: true },
    { model: 'sash-window', at: [1.6, 0], rot: 0, opts: { color: '#8b2027' }, state: { closed: '@night', night: '@night' }, deco: true },
    { model: 'sash-window', at: [4.3, 0], rot: 0, opts: { color: '#8b2027' }, state: { closed: '@night', night: '@night' }, deco: true },
    { model: 'sash-window', at: [11.0, 2.0], rot: -90, opts: { color: '#8b2027' }, state: { closed: '@night', night: '@night' }, deco: true },
    { model: 'sash-window', at: [11.0, 5.6], rot: -90, opts: { color: '#8b2027' }, state: { closed: '@night', night: '@night' }, deco: true },
    { model: 'marble-mantel', at: [0, 3.8], rot: 90, opts: { white: true }, deco: true },
    // 되돌아가기 단서(방 4 → 방 2): 그라이스의 책상에서 빈 판지 틀이 나오면 이 사진을 가지러 온다
    { id: 'mphotos', model: 'cabinet-photos', at: [0.15, 3.5], y: 1.282, rot: 90, if: '!got_photos', name: '벽난로 선반의 사진', take: 'photos',
      look: '선반에 두 조카딸, 엘리너와 메리의 사진이 나란히 놓여 있다.' },
    { id: 'paint', model: 'empire-painting', at: [8.6, 7.6], rot: 180, name: '제1제정기 드레스의 소녀 그림',
      look: '이 집의 조카딸 하나를 닮은 소녀 그림. 눈길은 손짓하는데 손은 막는다.' },
    { id: 'port', model: 'satin-portiere', at: [1.8, 7.6], rot: 180, state: { closed: '@night' }, name: '공단 문커튼(응접실 쪽)',
      look: '진홍 공단 커튼을 친 문. 너머는 현관 가까운 응접실이다. 그 밤 로빈스라는 손님은 저 응접실에 앉아 물을 기다렸다.',
      looks: [{ if: '@night', text: '가스 하나만 켠 객실 구석은 사람 하나쯤 숨어도 모를 어스름이다. 그 손님이 나가는 것을 본 사람은 없다.' }] },

    // ── 가구 ──
    { id: 'psyche', model: 'psyche-statue', at: [10.3, 0.65], rot: 0, name: '프시케 대리석상',
      look: '나비 날개를 단 프시케가 기둥 받침 위에 섰다.',
      looks: [{ if: '@night', text: '흰 대리석이 어스름 속에서 번득인다.' }] },
    { id: 'piano', model: 'square-piano', at: [4.6, 7.03], rot: 180, state: { closed: '@night' }, name: '스퀘어 피아노',
      look: '열린 건반 위 악보를 숙녀용 부채가 눌러 놓았다. 어제 저녁 그대로다.' },
    { model: 'crimson-sofa', at: [10.55, 3.8], rot: -90, deco: true },
    { id: 'ctable', model: 'parlor-center-table', at: [5.6, 3.8], rot: 0, name: '검시관의 대리석 원탁',
      look: '검시관이 증거물을 늘어놓은 원탁. 총알, 반쯤 탄 양초, 손으로 쓴 명함.',
      looks: [{ if: '@night', text: '그 밤 이 탁자 위엔 아무것도 없었다.' }] },
    { id: 'bullet', model: 'bullet', at: [5.35, 3.72], y: 0.78, rot: 30, if: '@day', take: 'bullet', name: '빼낸 총알',
      look: '연수에서 빼낸 작은 납 총알. 점원은 No. 32, 스미스 앤드 웨슨용이라고 했다.' },
    { id: 'candle', model: 'paraffin-candle', at: [5.75, 3.66], y: 0.78, rot: -20, if: '@day', name: '반쯤 탄 파라핀 양초',
      look: '촛대 없이 들고 다니는 맨 양초. 그라이스가 아침에 마차 마당 풀밭에서 주웠다. 부엌문과 옆길 철문 사이 한가운데, 뒷문으로 나간 사람이 반드시 지나는 자리다.' },
    { id: 'card', model: 'robbins-card', at: [5.6, 4.02], y: 0.78, rot: 10, if: '@day', take: 'robbins', name: '로빈스 명함',
      look: '그 밤의 손님이 남긴 명함. 그 자리에서 펜으로 쓴 이름 ‘Mr. Le Roy Robbins’.' },
    { model: 'parlor-chair', at: [3.6, 2.6], rot: 90, deco: true },
    { model: 'parlor-chair', at: [3.6, 3.4], rot: 90, deco: true },
    { model: 'parlor-chair', at: [3.6, 4.2], rot: 90, deco: true },
    { model: 'parlor-chair', at: [3.6, 5.0], rot: 90, deco: true },
    { model: 'parlor-chair', at: [2.9, 3.0], rot: 90, deco: true },
    { model: 'parlor-chair', at: [2.9, 4.6], rot: 90, deco: true },
    { model: 'parlor-chair', at: [6.6, 3.8], rot: -90, deco: true },
    { id: 'rtable', model: 'small-round-table', at: [7.4, 5.6], rot: 0, name: '기자의 작은 탁자',
      look: '기자가 받아 적던 작은 원탁. 베껴 둔 사본 한 부가 놓여 있다.' },
    { id: 'rec', model: 'gryce-report', at: [7.42, 5.58], y: 0.72, rot: 15, if: '@day', take: 'record', name: '속기록 사본',
      look: '기자가 오전과 오후 심리를 받아 적어 베낀 사본.' },
    { id: 'gasA', model: 'gasolier', at: [3.0, 3.8], y: 3.12, opts: { crystal: true }, state: { one: '@night' }, name: '크리스털 가스 샹들리에',
      look: '크리스털 가스 샹들리에. 그 밤 이 객실엔 분출구 하나만 켜 두었다.',
      actions: [
        { label: '그 밤처럼 분출구 하나만 남기고 끈다', if: '@day', phase: 'night', say: '커튼을 치고 불꽃 하나만 남겼다. 그 밤의 객실이다.' },
        { label: '다시 모두 켠다', if: '@night', phase: 'day', say: '불을 다시 켜고 커튼을 걷었다.' },
      ] },
    { model: 'gasolier', at: [8.2, 3.8], y: 3.12, opts: { crystal: true }, state: { lit: '!@night' }, deco: true },

    // ── 사람(심리 날 오후에만) ──
    { id: 'hammond', model: 'common:person', at: [5.6, 2.9], rot: 0, if: '@day', opts: { top: 'coat', topColor: '#1f1f24', bottomColor: '#1f1f24', glasses: true, hair: 'short', hairColor: '#8a8580', height: 1.76 }, name: '검시관 해먼드',
      look: '검시관이 말한다. "평결은 증거로 내리오. 엘리너 양이 깨어나면 다시 묻겠소."' },
    { id: 'thomas', model: 'common:person', at: [2.6, 0.9], rot: 0, if: '@day', opts: { top: 'jacket', topColor: '#26262c', bottomColor: '#26262c', hair: 'short', hairColor: '#4a3626', height: 1.76 }, name: '집사 토머스',
      look: '"문단속은 11시 조금 전에 마쳤습니다. 뒷문 빗장까지 지르고 지하 제 방에서 잤지요. 아침 6시에 보니 뒷문 빗장도 제가 지른 그대로 걸려 있었습니다."<br>"로빈스 씨가 물을 청하셔서 부엌에 내려가 물을 뜨는데 정문이 쾅 닫혔습니다. 올라와 보니 아무도 없었습니다."' },
    { id: 'kate', model: 'common:person', at: [3.4, 0.85], rot: 0, if: '@day', opts: { top: 'jacket', topColor: '#5a4a3a', bottom: 'skirt', bottomColor: '#3a3028', hair: 'ponytail', hairColor: '#7a4a2a', height: 1.6 }, name: '요리사 케이트',
      look: '"10시 종이 칠 때 몰리, 한나랑 셋이 같이 올라갔어요. 몰리가 복도 가스를 끄면서 올라갔고요. 한나는 엘리너 아가씨께 치통 약을 얻어 오겠다고 했지요."<br>"그 손수건은 어제 아침 다려서, 어제 오후 저녁 식사 바로 전에 다른 빨래랑 바구니에 담아 엘리너 아가씨 방에 갖다 놨어요."<br>"아침엔 엘리너 아가씨가 서재에서 나오시며 종이 한 장을 주머니에 넣으시는 걸 봤어요."' },
    { id: 'molly', model: 'common:person', at: [4.15, 0.9], rot: 0, if: '@day', opts: { top: 'jacket', topColor: '#6a6f80', bottom: 'skirt', bottomColor: '#3a3a44', hair: 'long', hairColor: '#1e1a18', height: 1.58 }, name: '위층 하녀 몰리',
      look: '"토머스 아저씨랑 부엌에 있을 때 정문이 쾅 닫혔어요. 그땐 저도 아직 아래층에 있었어요."<br>"한나는 옷을 다 차려입었어요. 복도 가스가 다 꺼져 있어서 촛대도 없이 맨 양초에 불을 붙였어요. 불을 붙일 때 아래층 시계가 막 11시를 다 쳤고요. 한나는 돌아오지 않았어요."' },
    { id: 'mary', model: 'common:person', at: [7.3, 3.0], rot: -90, if: '@day', opts: { top: 'coat', topColor: '#efe4c8', bottom: 'skirt', bottomColor: '#e6dcc4', hair: 'long', hairColor: '#ead9a6', height: 1.68 }, name: '메리 레번워스',
      look: '아주 연한 금발의 메리. 사촌이 실려 나간 뒤에도 증인석 옆자리를 지켰다. "엘리너는 결백해요. 정황은 증거가 아니라고 전해 주세요."' },
    { id: 'reporter', model: 'common:person', at: [7.4, 6.25], rot: 180, if: '@day', opts: { top: 'jacket', topColor: '#4a4640', bottomColor: '#3a3632', hair: 'short', hairColor: '#5a4a3a', height: 1.7 }, name: '기자',
      look: '기자가 연필 끝을 핥는다. "사본은 탁자 위에 한 부 베껴 뒀습니다. 여백에 제 눈에 띈 것도 적어 뒀고요."' },
    { id: 'gryce', model: 'common:person', at: [2.5, 6.8], rot: 180, if: '@day', opts: { top: 'coat', topColor: '#3d3830', bottomColor: '#2e2b28', hat: 'bowler', hatColor: '#2a2622', hair: 'short', hairColor: '#6b5a48', height: 1.72 }, name: '그라이스 형사',
      look: '그라이스가 커튼 술을 만지작거린다. "증인들 말만으로 그 밤을 차례로 세워 보시오. 시계가 친 때를 기둥으로 삼고."',
      lock: {
        id: 'night', log: '검시 심리의 증언을 이어 그 밤의 일곱 가지를 순서대로 놓았다. 손수건 배달, 정문 쾅, 하녀들 소등, 하웰 퇴실, 서재 문 닫힘, 한나의 양초, 뒷문 빗장이다. 총성은 하웰이 나선 때와 서재 문이 닫힌 때 사이에 있었고, 한나는 범인이 서재를 나간 뒤에야 내려갔다.', type: 'choice', button: '순서를 내민다', labels: ['1', '2', '3', '4', '5', '6', '7'],
        options: ['손수건 배달', '정문 쾅', '하녀들 소등', '하웰 퇴실', '서재 문 닫힘', '한나 양초', '뒷문 빗장'],
        answer: ['손수건 배달', '정문 쾅', '하녀들 소등', '하웰 퇴실', '서재 문 닫힘', '한나 양초', '뒷문 빗장'], distinct: true, maxTries: 3,
        cards: ['r2-basket', 'r2-slam', 'r2-libdoor', 'r2-candle', 'r2-bolt'],
        aha: '손수건은 저녁 전, 정문은 하녀들이 오르기 전. 서재 문은 하웰이 나간 뒤 11시 전에 닫혔다. 한나는 11시에 내려갔고, 빗장은 그 뒤에 다시 질렀다.',
        prompt: '그 밤에 일어난 일곱 가지를 <b>일어난 차례대로</b> 적는다(칸을 누르면 보기가 바뀐다. 같은 일은 한 번만).<br>손수건 배달 = 깨끗한 빨래 바구니가 엘리너 방에 놓였다 · 정문 쾅 = 로빈스가 다녀가고 정문이 닫혔다 · 하녀들 소등 = 하녀 셋이 복도 가스를 끄며 올라갔다 · 하웰 퇴실 = 하웰이 인사하고 서재를 나섰다 · 서재 문 닫힘 = 아래층에서 서재 문이 닫혔다 · 한나 양초 = 한나가 맨 양초를 켜고 내려갔다 · 뒷문 빗장 = 누군가 안에서 뒷문 빗장을 다시 질렀다',
      } },
  ],
  solution: '손수건 배달 → 정문 쾅 → 하녀들 소등 → 하웰 퇴실 → 서재 문 닫힘 → 한나 양초 → 뒷문 빗장. 총성은 하웰이 나선 10시 반과 서재 문이 닫힌 때 사이에 있었다. 한나는 범인이 서재를 나간 뒤에야 양초를 들고 내려갔고, 뒷문으로 나갔다. 토머스는 11시 전에 빗장을 질렀으니, 누군가 그녀를 위해 빗장을 열고 그녀가 나간 뒤 안에서 다시 질렀다.',
  hints: [
    '기자의 탁자에서 속기록 사본을 집어 읽고, 북쪽 구석의 하인 셋(토머스, 케이트, 몰리)에게 말을 걸어 보세요. 검시관 원탁의 양초도 보세요. 시계가 친 10시와 11시를 기둥으로 삼으세요.',
    '케이트: 손수건은 저녁 식사 직전. 엘리너: 로빈스의 명함은 식탁을 떠난 뒤. 토머스와 몰리: 정문이 닫힐 때 몰리는 아직 부엌에, 하녀들은 10시에 올라감. 하웰: 10시 반. 엘리너: 하웰이 올라온 뒤 서재 문, 그다음 문을 닫자 11시. 몰리: 11시를 다 친 뒤 한나의 양초. 양초는 마차 마당에 떨어졌는데 아침의 뒷문 빗장은 토머스가 지른 그대로였다.',
    '일곱 사건을 증언의 시각에 하나씩 꽂으세요. 하웰이 나선 10시 반과 서재 문이 닫힌 때 사이에 총성이 있었습니다. 한나의 양초는 범인이 서재를 나간 뒤 일이고, 토머스는 11시 전에 빗장을 질렀습니다. 증언끼리 앞뒤가 모순되지 않게 일곱 칸을 순서대로 놓으면 됩니다.',
  ],
  fragment: {
    title: '손수건의 주름',
    text: '엘리너는 손수건을 보더니 "제 것이에요" 하고는 말을 잃었다. 케이트가 빨래 이야기를 마치자 그녀는 의자에서 미끄러지듯 쓰러졌다. 메리는 사촌에게 가지 않았다.<br><br>나는 수첩 한 장에 엘리너에게 불리한 것들을 적었다. 삼촌과의 불화, 사라진 하녀, 권총 수업, 탁자에서 가져간 종이, 다림 금이 선 손수건. 뒷장에 반박을 하나씩 적었다.<br><br>그리고 그 밤의 순서를 다시 보았다. 서재 문이 닫힌 뒤에야 한나는 양초를 켜고 내려갔다. 누군가 그녀를 위해 뒷문을 열고, 그녀가 나간 뒤 안에서 빗장을 질렀다. 그녀는 비명도 지르지 않았다. 폽스가 위층에서 내려와 그라이스에게 무언가를 속삭였다.',
  },
});
