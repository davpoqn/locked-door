// 〈수정 마개〉 방 0: 앙기앵 빌라 — 레오나르의 열쇠 넷 중 벽장 열쇠를 가리고(선택 1칸), 신고한 사람·경찰이 오는 쪽·나갈 길을 읽는다(선택 3칸).
// 근거: design/puzzles/12-crystal-stopper.md 「방 0」, design/themes/12-crystal-stopper.md 「방 0」(x 0~7.8 범위), 원작 I·V. 검사: tools/puzzles/12-crystal-stopper/room00.py
// 수위(설계서 0절): 레오나르는 화면 밖. 넘어진 의자·노끈·떨어진 수화기만 둔다.
G.registerRoom('12-crystal-stopper', 0, {
  title: '앙기앵 빌라',
  place: '마리테레즈 빌라',
  intro: '1911년 9월 말, 앙기앵 호숫가. 도브레크 의원의 빈 별장에 불이 켜졌다. 질베르가 챙겨 달라던 게 있었지. 정찰 쪽지를 펴 보자.',
  view: 'top',   // 배선실·식당·현관홀 세 구역이 칸막이로 나뉜다
  size: [7.8, 6.0], height: 3.2, cut: 's',
  floor: '#6e5232', floorTile: 0.5, floorStyle: 'boards', wall: '#b89a6a', walls: { w: '#e6e2d6' }, skirting: 0x3e2a18,
  partitions: [
    { from: [0, 2.4], to: [4.6, 2.4], gaps: [[3.2, 4.05]] },     // 배선실 | 식당
    { from: [4.6, 0], to: [4.6, 6.0], gaps: [[2.75, 3.65]] },     // 식당 | 현관홀 (현관에서 네 걸음)
  ],
  mood: 'night',
  ambience: ['gaslamp', 'wind'],
  lights: [
    { at: [4.8, 2.0, 4.6], color: '#e4efd6', power: 1.2, range: 4 },   // 오어 맨틀 가스등
    { at: [2.3, 1.1, 4.2], color: '#ffb35c', power: 1.1, range: 3 },   // 식탁 석유 램프
  ],
  start: [5.6, 5.0],
  startItems: ['note0'],
  items: {
    note0: {
      name: '질베르의 정찰 쪽지', model: 'gilbert-letter',
      look: `<div class="paper">« 두목 — »
· 도브레크 의원은 오늘 저녁 7시 40분 기차로 파리에 간다(극장). 시종 레오나르도 따라간다.
· 이 빌라엔 관리인이 없다. 레오나르 혼자 지킨다.
· 양옆 빌라 두 채는 일주일째 빈집이다.
· 값나가는 가구는 도브레크가 2층 방들에 모아 쌓아 두었다.
· 현관 열쇠 둘(자물쇠, 안전 빗장)은 구해 두었다.
· 저는 따로 찾을 것이 있다. 배선실의 큰 자물쇠 벽장, 가운데 선반의 작은 물건 하나. 핑계는 "오래된 성물함".
— 질베르</div>`,
    },
    leo_keys: {
      name: '레오나르의 열쇠 꾸러미', model: 'placard-key',
      look: `<div class="paper">쇠고리에 꿴 열쇠 넷. 놋쇠 패에 « Léonard ».
가 — 놋쇠, 납작한 날(안전 자물쇠용)
나 — 무쇠, 끝이 빈 대롱, 날에 홈 하나
다 — 무쇠, 끝이 꽉 찬 대롱, 날에 홈 셋
라 — 무쇠, 끝이 빈 대롱, 날에 홈 셋</div>`,
    },
    stopper: {
      name: '작은 수정 마개', model: 'sample-stopper',
      look: '리큐어 병에 꽂는 작은 크리스털 마개. 여러 면으로 깎은 머리는 가운데 목까지 금박을 입혔고, 금빛은 바랬다. 손톱으로 줄기를 훑으니 밑동에 머리카락만 한 긁힘이 걸린다. 글자도 숫자도 없다.',
    },
  },
  props: [
    // ── 현관홀 ──
    { id: 'gas', model: 'gas-bracket', at: [4.6, 4.6], rot: 90, name: '현관홀 가스등',
      look: '놋쇠 브래킷에 젖빛 튤립 유리. 맨틀이 초록기 도는 흰빛으로 조용히 탄다. 호수에서 본 "움직이지 않는 불빛"은 손에 든 등불이 아니라 누가 켜 둔 이 가스등이었다.' },
    { id: 'stair', model: 'enghien-stair', at: [7.3, 3.1], rot: 180, state: { open: 'stair.up' }, name: '커튼 뒤의 계단',
      look: '현관홀 오른쪽, 녹색 태피스트리 커튼 뒤로 2층에 오르는 참나무 계단.',
      looks: [{ if: 'stair.up', text: '2층 복도와 방마다 안락의자, 책상, 장롱, 벽등이 천장까지 쌓였다. 창은 덧창으로 막혔다. 위로는 나갈 길이 없다.' }],
      actions: [{ label: '커튼을 걷고 올라가 본다', if: '!stair.up', set: 'stair.up', say: '계단 위는 가구로 꽉 찬 막다른 곳이다. 질베르 말대로 값나가는 것은 모두 여기 쌓였다.' }] },
    { id: 'back', model: 'six-panel-door', at: [6.2, 0], rot: 0, name: '뒷문(순환도로 쪽)',
      look: '집 뒷면의 문. 정원을 지나면 순환도로 쪽 쇠창살 문이다.',
      looks: [{ if: 'call', text: '쾅, 쾅, 쾅. « 문 여시오! » 문 너머 자갈을 밟는 발소리가 여럿이다. 순환도로 쪽에서 왔다.' }] },
    { id: 'front', model: 'garden-door', at: [6.2, 6.0], rot: 180, name: '현관문(호수 쪽 층계)',
      look: '유리 두 짝에 무쇠 격자를 댄 현관문. 질베르가 구한 두 열쇠로 자물쇠와 안전 빗장을 열고 들어왔다. 층계 아래는 정원, 그 끝은 썩은 지붕 밑 돌계단과 호수다.',
      looks: [
        { if: '!got_stopper&!has:stopper&!placard_open&!exit_open', text: '질베르가 맡긴 일이 남았다. 배선실 바닥에서 열쇠 꾸러미를 찾고, 큰 자물쇠가 달린 벽장을 열어 보자.' },
        { if: '!got_stopper&!has:stopper&placard_open&!exit_open', text: '벽장은 열었다. 가운데 선반에 놓인 작은 물건까지 챙긴 뒤 현관으로 돌아오자.' },
      ],
      lock: {
        if: 'got_stopper|has:stopper|exit_open',
        id: 'exit', log: '식지 않은 저녁상과 넘어진 의자. 기차를 탔어야 할 레오나르가 수화기를 떨어뜨려 도움을 청했다. 순환도로 쪽이 시끄럽다. 현관 층계로 가자.', type: 'choice', labels: ['신고한 사람', '경찰이 오는 쪽', '나갈 길'],
        slotOptions: [['레오나르', '이웃', '관리인', '질베르'], ['순환도로 쪽', '호수 쪽'], ['현관 층계', '뒷문', '배선실 창', '2층 계단']],
        answer: ['레오나르', '순환도로 쪽', '현관 층계'], maxTries: 3, button: '수첩에 적고 나간다',
        prompt: '비었어야 할 집에 저녁상과 늘어진 수화기가 남았다. 신고한 이를 가리고 두 문 밖의 인기척을 견줘 빠져나갈 길을 정하자.',
      } },

    // ── 식당 ──
    { id: 'table', model: 'enghien-dining-table', at: [2.3, 4.2], rot: 0, name: '먹다 남은 저녁',
      look: '식탁보 반쪽 위에 수프 접시 하나, 빵, 싸구려 포도주 반병. 수프는 아직 미지근하다. 은 식기가 아니라 부엌 그릇이다. 주인의 저녁이 아니라 하인 한 사람의 저녁이다.',
      actions: [{ label: '램프 심지를 살핀다', if: '!lamp', set: 'lamp', say: '심지가 짧게 탔다. 불을 붙인 지 한 시간이 안 된다. 7시 40분 기차를 탔어야 할 사람이 돌아와 저녁을 먹었다.' }] },
    { model: 'henri2-chair', at: [1.6, 3.55], rot: 0, deco: true },
    { model: 'henri2-chair', at: [3.0, 3.55], rot: 0, deco: true },
    { model: 'henri2-chair', at: [1.6, 4.85], rot: 180, deco: true },
    { model: 'henri2-chair', at: [3.0, 4.85], rot: 180, deco: true },
    { id: 'dwin', model: 'casement-window', at: [2.3, 6.0], rot: 180, name: '식당 창(정원 쪽)',
      look: '덧창 틈으로 안개 낀 정원. 그 끝 썩은 지붕 밑 돌계단에 우리가 타고 온 보트 두 척이 매여 있다. 호수 쪽은 고요하다.' },

    // ── 배선실 ──
    { id: 'fchair', model: 'henri2-chair', at: [2.7, 1.5], rot: 30, opts: { fallen: true }, name: '넘어진 의자',
      look: '뒤로 넘어진 식당 의자. 등받이와 다리에 잘린 노끈 토막이 감겨 있다. 누군가 여기 묶여 있다가 끌려 나갔다. 배선실 문 너머에서 신음이 들린다.' },
    { id: 'keys', model: 'placard-key', at: [3.3, 1.9], take: 'leo_keys', name: '바닥의 열쇠 꾸러미',
      look: '의자 곁 시멘트 타일 위에 떨어진 열쇠 꾸러미. 몸싸움 끝에 주머니에서 빠진 모양이다.' },
    { id: 'phone', model: 'wall-telephone', at: [3.6, 0], rot: 0, opts: { offhook: true }, name: '배선실 벽 전화',
      look: '호두나무 벽 전화. 수화기가 갈고리에서 빠져 줄 끝에 바닥까지 늘어져 있다. 회선은 열린 채다.',
      looks: [{ if: 'call', text: '묶인 몸으로 의자째 벽에 부딪쳐 수화기를 떨어뜨리고, 바닥에 대고 외친 것이다. 의자에서 수화기까지 두 걸음.' }],
      actions: [{ label: '수화기를 귀에 댄다', if: '!call', set: 'call', say: '« Allô ! Allô !… Êtes-vous là ?… Le secours est en marche… des agents… des soldats… » (여보세요! 거기 계세요? 도와줄 사람들이 가고 있어요… 순경들… 군인들…) 교환양이 아직 부르고 있다. 그 뒤로 웅성거림이 다가온다. 앙기앵 읍내 쪽, 순환도로를 따라서다.' }] },
    { id: 'placard0', model: 'office-placard', at: [1.4, 0], rot: 0, if: '!has:leo_keys&!placard_open', name: '큰 자물쇠 벽장',
      look: '참나무 붙박이 벽장. 오른쪽 문짝에 무쇠 상자 자물쇠가 달렸다. 열쇠 구멍 가운데에 가는 쇠 핀이 솟아 있고, 구멍 둘레에 홈이 셋 파였다. 열쇠가 없으면 열리지 않는다.' },
    { id: 'placard', model: 'office-placard', at: [1.4, 0], rot: 0, if: 'has:leo_keys|placard_open', opts: { separate: true }, state: { open: 'placard_open', empty: 'got_stopper' }, name: '큰 자물쇠 벽장',
      look: '무쇠 상자 자물쇠. 열쇠 구멍 가운데에 가는 쇠 핀이 솟아 있고, 구멍 둘레에 홈이 셋 파였다.',
      looks: [{ if: 'placard_open', text: '선반 넷. 은 식기 상자, 접은 리넨, 빈 병들. 가운데 선반에 작은 벨벳 받침이 있다. "오래된 성물함" 같은 것은 어디에도 없다.' }],
      lock: {
        id: 'placard', log: '속이 막힌 열쇠는 핀에 걸린다. 대롱이 비고 홈이 셋인 ‘라’가 맞는다. 벽장 안을 보자.', type: 'choice', labels: ['열쇠'], options: ['가', '나', '다', '라'], answer: ['라'], maxTries: 2, button: '열쇠를 골라 꽂는다',
        prompt: '배선실의 열쇠 꾸러미다. 벽장 자물쇠 가운데는 핀이 있고 둘레엔 홈이 셋이다. 무슨 열쇠라야 끝까지 들어갈까?',
        then: { set: 'placard_open', say: '열쇠가 핀에 끼워져 끝까지 들어가고, 홈 셋이 맞물리며 돌아간다. 벽장이 열렸다. 가운데 선반의 벨벳 받침 위에 작은 물건이 보인다. 챙겨서 현관으로 돌아가자.' },
      } },
    { id: 'stopperp', model: 'sample-stopper', at: [1.4, 0.28], y: 1.349, if: 'placard_open&!got_stopper', take: 'stopper', name: '가운데 선반의 작은 물건',
      look: '벨벳 받침 위의 작은 크리스털 마개 하나. 질베르가 찾던 "작은 물건"이다.' },
    { id: 'owin', model: 'casement-window', at: [0, 1.2], rot: 90, name: '배선실 창',
      look: '유리창은 열리지만 덧창이 꿈쩍도 하지 않는다. 바깥에서 쇠막대로 걸어 고정해 두었다.' },
    {model:'enghien-verriere',at:[2.3,2.4],deco:true,solid:false,opts:{width:4.6,gap:[3.2,4.05]}},
    {model:'enghien-verriere',at:[4.6,3],rot:-90,deco:true,solid:false,opts:{width:6,gap:[2.75,3.65]}},
  ],
  solution: '열쇠는 라(빈 대롱, 홈 셋). 결론은 레오나르 / 순환도로 쪽 / 현관 층계. 7시 40분 기차를 탔어야 할 레오나르가 돌아와 저녁을 먹다 묶였고, 의자째 수화기를 떨어뜨려 구조를 청했다. 경찰은 읍내에서 순환도로로 와 뒷문을 두드린다. 배선실 창은 막혔고 2층은 막다른 곳이니, 호수 쪽 현관 층계로 나간다.',
  hints: [
    '배선실 바닥의 열쇠 꾸러미로 벽장을 열고 가운데 선반의 물건을 가져가세요. 현관문으로 돌아가기 전에 질베르의 쪽지, 식탁과 의자, 벽 전화와 출입구를 살펴보세요.',
    '자물쇠 구멍 가운데의 쇠 핀은 끝이 빈 대롱 열쇠만 받고, 홈 셋에는 날의 홈 셋이 맞아야 합니다. 수화기를 귀에 대 본 뒤 뒷문 쪽 소리를 들어 보세요. 쪽지는 이웃과 관리인을, 덧창과 2층은 나머지 길을 지웁니다.',
    '열쇠는 구멍 가운데 쇠 핀이 받는 대롱의 모양과 날의 홈 개수를 맞추어 후보 가운데 하나를 고르세요. 결론은 신고한 사람이 누구인지(질베르의 쪽지, 식탁, 넘어진 의자, 벽 전화), 경찰이 어느 길로 오는지(수화기 너머 소리, 이웃과 관리인), 창·2층·뒷문을 지우고 남는 나갈 길을 순서대로 정합니다.',
  ],
  fragment: {
    brief: '나는 보트가 빈 것을 보고서야 손을 주머니에 넣었다. 그날 밤 파리의 벽난로 선반에 열쇠와 지갑, 금박 머리의 수정 마개를 올려놓았다.',
    title: '빈 보트의 웃옷',
    text: '현관 층계를 내려가 호숫가 돌계단으로 달렸다. 등 뒤에서 뒷문이 부서졌다. 질베르와 보슈레는 붙잡혔다. 나는 장물을 실은 보트에 웃옷과 중산모를 얹어 미끼로 띄워 보내고, 다른 배로 안개 속을 저었다. 그 웃옷 주머니에 내 명함이 들어 있었다는 것은 이튿날 신문을 보고서야 알았다. 신문은 시종이 숨졌다고 썼다.<br><br>새벽, 마티뇽 가의 침실. 나는 주머니를 벽난로 선반에 비웠다. 지갑, 열쇠 꾸러미, 그리고 금박 머리의 작은 수정 마개.',
  },
});
