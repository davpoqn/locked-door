// 〈레번워스 저택〉 방 2: 1층 큰 객실 — 검시 심리의 증언과 증거물로 그 밤에 일어난 일곱 가지를 차례로 잇는다(순서 자물쇠).
// 근거: design/puzzles/02-leavenworth.md ‘방 2’, design/themes/02-leavenworth.md ‘방 2’ 배치표, 원작 2~5·7·8장.
// 검사: tools/puzzles/02-leavenworth/room02.py
G.registerRoom('02-leavenworth', 2, {
  title: '1층 큰 객실',
  intro: '같은 날 오후, 큰 객실에서 검시 심리가 열렸다. 지금은 휴정 중이고, 대리석 원탁에 증거물이 놓여 있다.',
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
      look: '큰 객실 벽난로 선반에서 가져온 캐비닛 카드 두 장. 왼쪽은 <b>짙은 머리</b>를 단정히 묶은 엘리너, 오른쪽은 <b>아주 연한 금발</b>, 거의 은빛에 가까운 머리의 메리.',
    },
    gnote: {
      name: '그라이스의 아침 메모', model: 'gryce-report',
      look: '<div class="paper"><b>토머스</b>: 아침 6시에 정문·뒷문·지하 출입구·1층과 2층 창이 모두 잠근 그대로. 2층에서 자는 사람은 주인뿐. 시계와 지갑 그대로. 권총은 산 날 일곱 발을 넣은 뒤 쏜 적 없다.\n<b>메이너드 박사</b>: 뒤통수 한가운데, 뒤에서 곧장 45도 위로, 1 m 안팎. 즉사.\n<b>그라이스</b>: 탁자 위엔 책, 원고, 마른 펜, 디캔터와 잔 둘. 편지는 없었다. 서재 열쇠는 어디에도 없다.\n<b>서재에서 확인한 일</b>: 통로 문턱에서 쐈고, 총신만 닦고 다시 장전해 서랍에 넣었고, 서재 문을 밖에서 잠그고 열쇠를 가져갔다. 이 집을 아는 사람.</div>',
    },
    hanky: {
      name: '엘리너 이니셜 손수건', model: 'eleanore-handkerchief', opts: { folded: true },
      look: '서재 안락의자 쿠션 뒤에서 찾은 손수건. ‘E. L.’ 자수, 총신을 닦은 기름과 그을음, 희미한 제비꽃 향. 오후 심리에 증거물로 제시되었다가 다시 맡았다.',
      actions: [{ label: '펼쳐서 다림 금을 살핀다', say: '네 겹으로 다린 금이 칼날처럼 서 있다. 기름에 절어 구겨진 것은 한쪽 귀퉁이뿐이다. 빨아 다린 뒤 이 손수건이 쓰인 것은 그 한 번뿐이다.' }],
    },
    cylinder: {
      name: '리볼버 실린더', model: 'revolver-cylinder',
      look: '면도대 권총에서 빼낸 실린더. 일곱 약실 모두 장전, 한 약실 가장자리에만 그을음.',
    },
    bullet: {
      name: '빼낸 총알', model: 'bullet',
      look: '메이너드 박사가 연수에서 빼낸 작은 납 총알. 코끝이 조금 찌그러졌고 옆면에 강선 홈이 다섯 줄.',
    },
    caliber: {
      name: '구경 대조 메모', model: 'bullet',
      look: '총알을 실린더 약실 입구에 맞대 보았다. 꼭 맞는다. 점원의 감정대로 No. 32, 면도대 권총의 탄이다. 그을음 난 약실이 이 총알이 나간 자리다.',
    },
    robbins: {
      name: '로빈스 명함', model: 'robbins-card',
      look: '‘Mr. Le Roy Robbins’. 인쇄가 아니라 그 자리에서 펜으로 쓴 명함이다. 시원하게 흘려 쓴 필체. 토머스가 그 밤 엘리너 양에게 가져갔다가 거절당했다. 그라이스가 "가져가 두시오. 필체는 언젠가 쓸모가 있소" 한다.',
    },
    record: {
      name: '기자의 속기록(사본)', model: 'gryce-report',
      look: '<div class="paper"><b>검시 심리 속기록 — 3월 5일, 고인 댁 큰 객실</b>\n\n<b>메이너드 박사</b> 뒤통수의 상처 하나. 45도 위로, 3~4피트. 즉사. 빼낸 총알을 배심에 냄.\n\n<b>비서 하웰</b> “9시 반부터 한 시간 서재에서 받아썼습니다. 늘 하던 대로 통로 벽장에서 셰리를 꺼냈죠. 잔을 더 가져오라시더니 제게도 따라 주셨습니다. 저는 비웠고 그분은 반쯤 드셨지요.<br>10시 반에 인사드리고 3층에 오르니 엘리너 양 방문이 반쯤 열려 있었습니다. 잠결에 옷자락과 발소리를 들은 듯해요. 놀라 깼다가 다시 잠들었지요.”\n(배심원: 반 잔이 남았다면 증인이 나간 직후에 무슨 일이 있었다는 말인가. — 증인의 얼굴이 질렸다.)\n"최근 두 주 동안 이 일과 관계있는 편지는 없었습니다."\n\n<b>Bohn & Co. 점원</b> "No. 32 탄, 스미스 앤드 웨슨 소형 권총용입니다." (권총을 보고) "쏜 사람이 그걸 기억하고 총신은 닦았는데 실린더는 잊었군요."\n\n<b>경관</b> 권총은 면도대 맨 위 서랍의 벨벳 케이스에. 서랍은 잠겼고 열쇠는 꽂힌 채. 침실 문으로 들어와 침대 발치를 돌아 면도대에서 꺼내면, 통로 쪽으로 반쯤 올 때까지 서재 의자에서 보이지 않는다.\n\n<b>하웰(다시)</b> "몇 달 전 그분이 이 권총을 보여 주셨습니다. 3주쯤 전, 서재 벽난로 선반에 두고 온 주머니칼을 가지러 갔다가 침실에서 엘리너 아가씨가 이 권총을 들고 계신 걸 봤습니다. 장전하고 겨누고 쏘는 법을 물으셔서 설명해 드렸습니다."\n\n<b>메리 양</b> "시신이 있는 방엔 들어가지 않았습니다. 그 밤엔 제 방에 붙잡혀 있었어요. 권총은 산 날 이후 본 적도 없습니다. 의심 가는 사람은 없습니다."\n\n<b>엘리너 양</b> "저녁 식탁을 떠난 뒤 제게 온 사람은 토머스뿐이었어요. 로빈스라는 분의 명함을 가져왔지만 만나지 않겠다고 했습니다. 더워서 방문을 열어 두었고, 하웰 씨가 서재에서 올라오는 소리를 들었어요. 그 뒤로도 10분, 어쩌면 20분 넘게 열어 두었습니다. 총소리는 듣지 못했어요. 문을 닫기 전에 아래층에서 서재 문이 닫히는 소리를 들었습니다. 그러고 문을 닫고 누우니 홀 시계가 11시를 쳤어요. 한나는 오지 않았습니다."\n"어제 정오쯤 면도대 서랍을 열었다가 열쇠를 돌려 잠그고, 꽂아 둔 채 나왔습니다."\n"아침에 서재 문 앞에 갔을 때 열쇠는 꽂혀 있지 않았어요. 그 열쇠는 손잡이가 부러져 다른 열쇠와 조금 달라요."\n(탁자에서 종이를 가져갔느냐는 물음에는 답을 거부.)\n(손수건을 보고) "제 것이에요. 며칠 전에 삼촌 방에 두고 왔는지도…"\n(요리사 케이트의 세탁 증언 뒤 엘리너 양 실신. 하녀 둘이 위층으로 부축해 갔고 폽스 경관이 뒤따랐다. 휴정.)\n\n<small>여백 메모: 오후 심리 동안 메리 양은 증인석 옆자리를 한 번도 뜨지 않았다. 하인들은 내내 북쪽 구석에 모여 있었다. 손수건이 제시되자 비서 하웰 씨가 물 한 잔을 청하고 잠시 자리를 떴다.</small></div>',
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
      look: '흰 대리석 선반에 캐비닛 카드 두 장이 나란히 놓여 있다. 이 집의 두 조카딸, 엘리너와 메리의 사진이다.' },
    { id: 'paint', model: 'empire-painting', at: [8.6, 7.6], rot: 180, name: '제1제정기 드레스의 소녀 그림',
      look: '아마빛 머리, 파란 눈. 겨드랑이 밑까지 올라간 허리선, 이마에 짧게 자른 앞머리. 숲길에서 어깨 너머로 뒤따르는 누군가를 돌아본다. 눈길은 손짓하는데 손은 막는다. 이 집의 조카딸 하나를 닮았다.' },
    { id: 'port', model: 'satin-portiere', at: [1.8, 7.6], rot: 180, state: { closed: '@night' }, name: '공단 문커튼(응접실 쪽)',
      look: '바닥까지 늘어진 진홍 공단 커튼을 친 문. 너머는 현관 가까운 응접실과 그 앞 오목한 공간이다. 그 밤 로빈스라는 손님은 저 응접실에 앉아 물을 기다렸다.',
      looks: [{ if: '@night', text: '커튼이 드리워 문틈마저 어둡다. 가스 하나만 켠 이 객실 구석은 사람 하나쯤 숨어도 모를 어스름이다. 토머스는 그 손님이 나가는 것을 본 사람이 없다고 했다.' }] },

    // ── 가구 ──
    { id: 'psyche', model: 'psyche-statue', at: [10.3, 0.65], rot: 0, name: '프시케 대리석상',
      look: '진홍 커튼 퇴창 옆, 나비 날개를 단 프시케가 기둥 받침 위에 섰다.',
      looks: [{ if: '@night', text: '가스 불빛 하나에 흰 대리석이 어스름 속에서 번득인다.' }] },
    { id: 'piano', model: 'square-piano', at: [4.6, 7.03], rot: 180, state: { closed: '@night' }, name: '스퀘어 피아노',
      look: '로즈우드 피아노. 열린 건반 위 악보를 숙녀용 부채가 눌러 놓았다. 어제 저녁의 흔적이 그대로다.' },
    { model: 'crimson-sofa', at: [10.55, 3.8], rot: -90, deco: true },
    { id: 'ctable', model: 'parlor-center-table', at: [5.6, 3.8], rot: 0, name: '검시관의 대리석 원탁',
      look: '검시관 해먼드가 증거물을 늘어놓은 흰 대리석 원탁. 총알, 반쯤 탄 양초, 손으로 쓴 명함. 손수건은 레이먼드가 맡아 두었다가 제시했다.',
      looks: [{ if: '@night', text: '그 밤 이 탁자 위엔 아무것도 없었다.' }] },
    { id: 'bullet', model: 'bullet', at: [5.35, 3.72], y: 0.78, rot: 30, if: '@day', take: 'bullet', name: '빼낸 총알',
      look: '연수에서 빼낸 작은 납 총알. 강선 홈 다섯 줄. 점원은 No. 32, 스미스 앤드 웨슨용이라고 했다.' },
    { id: 'candle', model: 'paraffin-candle', at: [5.75, 3.66], y: 0.78, rot: -20, if: '@day', name: '반쯤 탄 파라핀 양초',
      look: '촛대 없이 들고 다니는 맨 양초. 반쯤 탔고 촛농이 흘러내린 채 굳었다. 그라이스가 아침에 마차 마당 풀밭에서 주웠다. 부엌문과 옆길 철문 사이 한가운데, 뒷문으로 나간 사람이 반드시 지나는 자리다. 정문 쪽이 아니다. 풀잎과 흙이 붙어 있다.' },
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
      look: '창백한 기자가 쉴 새 없이 받아 적던 작은 원탁. 휴정 동안 베껴 둔 사본 한 부가 놓여 있다.' },
    { id: 'rec', model: 'gryce-report', at: [7.42, 5.58], y: 0.72, rot: 15, if: '@day', take: 'record', name: '속기록 사본',
      look: '기자가 오전과 오후 심리를 받아 적어 베낀 사본.' },
    { id: 'gasA', model: 'gasolier', at: [3.0, 3.8], y: 3.12, opts: { crystal: true }, state: { one: '@night' }, name: '크리스털 가스 샹들리에',
      look: '크리스털 장식이 달린 가스 샹들리에. 토머스 말로는 그 밤 이 객실엔 분출구 하나만 켜 두었다.',
      actions: [
        { label: '그 밤처럼 분출구 하나만 남기고 끈다', if: '@day', phase: 'night', say: '커튼을 치고 불꽃 하나만 남겼다. 공단과 대리석이 어스름 속에서 번득인다. 그 밤의 객실이다.' },
        { label: '다시 모두 켠다', if: '@night', phase: 'day', say: '불을 다시 켜고 커튼을 걷었다. 휴정 중인 오후의 객실이다.' },
      ] },
    { model: 'gasolier', at: [8.2, 3.8], y: 3.12, opts: { crystal: true }, state: { lit: '!@night' }, deco: true },

    // ── 사람(심리 날 오후에만) ──
    { id: 'hammond', model: 'common:person', at: [5.6, 2.9], rot: 0, if: '@day', opts: { top: 'coat', topColor: '#1f1f24', bottomColor: '#1f1f24', glasses: true, hair: 'short', hairColor: '#8a8580', height: 1.76 }, name: '검시관 해먼드',
      look: '금테 안경을 쓴 검시관. 형식을 엄격히 따진다. "평결은 증거로 내리오. 엘리너 양이 깨어나면 다시 묻겠소."' },
    { id: 'thomas', model: 'common:person', at: [2.6, 0.9], rot: 0, if: '@day', opts: { top: 'jacket', topColor: '#26262c', bottomColor: '#26262c', hair: 'short', hairColor: '#4a3626', height: 1.76 }, name: '집사 토머스',
      look: '집사 토머스가 어젯밤 일을 말한다. 구레나룻이 단정한 아일랜드인이다. 그라이스 쪽으론 눈을 못 든다.<br><br>“응접실에 앉은 로빈스 씨가 물을 청하셨습니다. 부엌에서 물을 뜨는데 정문이 쾅 닫혔지요. 몰리도 곁에서 들었습니다. 올라가 보니 빈방이었고요. 그분이 나가는 걸 본 사람은 없습니다.<br><br>11시 조금 전에 제가 안에서 뒷문 빗장을 걸었습지요. 지하에서 자고 아침 6시에 다시 보니 그때도 잠겨 있었습니다. 밤새 그랬는지는 모르죠.”' },
    { id: 'kate', model: 'common:person', at: [3.4, 0.85], rot: 0, if: '@day', opts: { top: 'jacket', topColor: '#5a4a3a', bottom: 'skirt', bottomColor: '#3a3028', hair: 'ponytail', hairColor: '#7a4a2a', height: 1.6 }, name: '요리사 케이트',
      look: '혈색 좋은 요리사 케이트가 앞치마를 손에 감았다 푼다. “그 손수건은 그저께 제가 빨아 어제 아침에 다렸어요. 저녁 식사 바로 전, 다른 빨래와 함께 엘리너 아가씨 방에 갖다 놨지요. 바구니 맨 위에요. 그 무늬는 이 집에 딱 하나예요.<br><br>밤 10시 종이 칠 때 몰리, 한나랑 셋이 올라갔어요. 몰리가 복도 가스등을 끄고요. 한나는 이틀째 이가 아파 얼굴이 퉁퉁 부었어요. 엘리너 아가씨께 약을 얻어 오겠댔지요.<br><br>오늘 아침엔 엘리너 아가씨가 서재에서 나오시며 종이 한 장을 주머니에 넣으시는 걸 봤어요.”' },
    { id: 'molly', model: 'common:person', at: [4.15, 0.9], rot: 0, if: '@day', opts: { top: 'jacket', topColor: '#6a6f80', bottom: 'skirt', bottomColor: '#3a3a44', hair: 'long', hairColor: '#1e1a18', height: 1.58 }, name: '위층 하녀 몰리',
      look: '열여덟 살 하녀 몰리가 어젯밤 일을 또박또박 말한다. “정문이 쾅 닫힐 땐 저도 아직 아래층에 있었어요. 토머스 아저씨랑 부엌에요.<br><br>나중에 우리 방에서 한나가 옷을 다 차려입었어요. 옷깃이랑 리본까지요. 복도 가스등이 다 꺼져서 촛대도 없이 맨 양초에 불을 붙이더군요. 그때 아래층 시계가 막 11시를 다 쳤어요. 전 종소리를 세다 잠들었고요. 한나는 돌아오지 않았어요.”' },
    { id: 'mary', model: 'common:person', at: [7.3, 3.0], rot: -90, if: '@day', opts: { top: 'coat', topColor: '#efe4c8', bottom: 'skirt', bottomColor: '#e6dcc4', hair: 'long', hairColor: '#ead9a6', height: 1.68 }, name: '메리 레번워스',
      look: '아주 연한 금발, 바이올렛 눈, 크림빛 옷. 사촌이 실려 나간 뒤에도 증인석 옆자리를 지켰다. 다들 들으라는 듯 낮게 말한다. "엘리너는 결백해요. 정황은 증거가 아니라고 전해 주세요."' },
    { id: 'reporter', model: 'common:person', at: [7.4, 6.25], rot: 180, if: '@day', opts: { top: 'jacket', topColor: '#4a4640', bottomColor: '#3a3632', hair: 'short', hairColor: '#5a4a3a', height: 1.7 }, name: '기자',
      look: '창백하고 초라한 기자가 연필 끝을 핥는다. "사본이요? 탁자 위에 한 부 베껴 뒀습니다. 여백에 제 눈에 띈 것도 적어 뒀고요."' },
    { id: 'gryce', model: 'common:person', at: [2.5, 6.8], rot: 180, if: '@day', opts: { top: 'coat', topColor: '#3d3830', bottomColor: '#2e2b28', hat: 'bowler', hatColor: '#2a2622', hair: 'short', hairColor: '#6b5a48', height: 1.72 }, name: '그라이스 형사',
      look: '문커튼 곁에 선 그라이스가 커튼 술을 만지작거린다. "증인들 말만으로 그 밤을 차례로 세워 보시오. 시계가 친 때를 기둥으로 삼고."',
      lock: {
        need: { anySeen: ['thomas', 'kate', 'molly'], orProof: 'has:record', say: '같은 밤이라도 들은 시각은 제각각이다. 목격자의 말이나 속기록에서 기준이 될 때를 찾아보자.' },
        aha: '몰리는 정문 소리를 부엌에서, 열한 시 종을 위층에서 들었다. 그사이에 자리를 옮긴 한 사람이 두 증언을 잇는다.',
        id: 'night', log: '하웰이 올라간 뒤 서재 문이 닫혔다. 토머스가 빗장을 건 건 열한 시 전, 한나가 양초를 켠 건 종이 울린 뒤다. 한나가 나갔다면 누군가 다시 빗장을 질렀다.', type: 'choice', button: '순서를 내민다', labels: ['1', '2', '3', '4', '5', '6', '7'],
        options: ['뒷문 빗장', '손수건 배달', '한나 양초', '서재 문 닫힘', '하웰 퇴실', '하녀들 소등', '정문 쾅'],
        answer: ['손수건 배달', '정문 쾅', '하녀들 소등', '하웰 퇴실', '서재 문 닫힘', '한나 양초', '뒷문 빗장'], distinct: true, maxTries: 3,
        prompt: '식사 전부터 아침까지 일곱 사건을 이으세요. 빗장은 다시 걸린 때예요.<br><details><summary>기록의 뜻 · 가나다순</summary><br>뒷문 빗장 — 토머스가 처음 건 때 말고, 아침까지 안에서 다시 잠근 때<br>서재 문 닫힘 — 아래층 서재 문이 닫힌 소리<br>손수건 배달 — 엘리너 방에 빨래 바구니를 둔 일<br>정문 쾅 — 로빈스가 물을 청했을 때 부엌에서 들은 소리<br>하녀들 소등 — 세 하녀가 복도 가스를 끄고 올라감<br>하웰 퇴실 — 하웰이 인사하고 서재를 나섬<br>한나 양초 — 한나가 불을 붙여 들고 내려감<br></details>',
      } },
  ],
  solution: '손수건 배달 → 정문 쾅 → 하녀들 소등 → 하웰 퇴실 → 서재 문 닫힘 → 한나 양초 → 뒷문 빗장. 총성은 하웰이 나선 10시 반과 서재 문이 닫힌 때 사이에 있었다. 한나는 범인이 서재를 나간 뒤에야 양초를 들고 내려갔고, 뒷문으로 나갔다. 토머스는 11시 전에 빗장을 질렀으니, 누군가 그녀를 위해 빗장을 열고 그녀가 나간 뒤 안에서 다시 질렀다.',
  hints: [
    '기자의 탁자에서 속기록 사본을 집어 읽고, 북쪽 구석의 하인 셋(토머스, 케이트, 몰리)에게 말을 걸어 보세요. 검시관 원탁의 양초도 보세요. 시계가 친 10시와 11시를 기둥으로 삼으세요.',
    '케이트: 손수건은 저녁 식사 직전. 엘리너: 로빈스의 명함은 식탁을 떠난 뒤. 토머스와 몰리: 정문이 닫힐 때 몰리는 아직 부엌에, 하녀들은 10시에 올라감. 하웰: 10시 반. 엘리너: 하웰이 올라온 뒤 서재 문, 그다음 문을 닫자 11시. 몰리: 11시를 다 친 뒤 한나의 양초. 양초는 마차 마당에 떨어졌는데 아침의 뒷문 빗장은 토머스가 지른 그대로였다.',
    '일곱 사건을 증언의 시각에 하나씩 꽂으세요. 하웰이 나선 10시 반과 서재 문이 닫힌 때 사이에 총성이 있었습니다. 한나의 양초는 범인이 서재를 나간 뒤 일이고, 토머스는 11시 전에 빗장을 질렀습니다. 증언끼리 앞뒤가 모순되지 않게 일곱 칸을 순서대로 놓으면 됩니다.',
  ],
  fragment: {
    brief: '“제 것이에요.” 손수건을 알아본 엘리너가 빨래 이야기를 듣고 쓰러졌다. 메리는 사촌에게 다가가지 않았다.',
    title: '손수건의 주름',
    text: '엘리너는 손수건을 보더니 "제 것이에요" 하고는 말을 잃었다. 케이트가 빨래 이야기를 마치자 그녀는 의자에서 미끄러지듯 쓰러졌다. 메리는 사촌에게 가지 않았다.<br><br>나는 수첩 한 장에 엘리너에게 불리한 것들을 적었다. 삼촌과의 불화, 사라진 하녀, 권총 수업, 탁자에서 가져간 종이, 다림 금이 선 손수건. 뒷장에 반박을 하나씩 적었다.<br><br>그리고 그 밤의 순서를 다시 보았다. 서재 문이 닫힌 뒤에야 한나는 양초를 켜고 내려갔다. 누군가 그녀를 위해 뒷문을 열고, 그녀가 나간 뒤 안에서 빗장을 질렀다. 그녀는 비명도 지르지 않았다. 폽스가 위층에서 내려와 그라이스에게 무언가를 속삭였다.',
  },
});
