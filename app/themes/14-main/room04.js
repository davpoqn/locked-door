// 〈마인〉 방 4: 태평동 유불란의 서재 — 서생이 거둔 변장 일곱 가지에서 빠진 모노클을 골목(방 3)에서 되찾고, 결혼식에 갈 노인 변장을 고른다(선택 4칸).
// 근거: design/puzzles/14-main.md 「방 4」, design/themes/14-main.md 「공간 4」, 원작 8·10장. 검사: tools/puzzles/14-main/room04.py
// 되돌아가기(2장 ← 1장): 회중전등(torch)을 들고 방 3 라의 도랑 → 모노클(monocle, 방 3 items) → 진열장에 두면 mono → 경대의 결론 자물쇠.
G.registerRoom('14-main', 4, {
  title: '탐정 사무소',
  place: '유불란의 서재',
  intro: '이튿날 아침, 태평동 내 서재. 서생이 담 안 마당에서 거둔 변장을 보자기에 펼쳐 놓았다.',
  view: 'fp', stand: [4.0, 2.7], face: 'w',
  size: [5.4, 4.5], height: 3.0, cut: 's',
  floor: '#7a5838', floorTile: 0.4, floorStyle: 'boards', wall: '#6b6a4f', skirting: 0x3f2a1c,
  mood: 'day',
  ambience: ['clock', 'crowd'],
  lights: [{ at: [2.7, 2.6, 2.2], color: '#fff0d0', power: 0.8, range: 5 }],
  start: [4.0, 2.7],
  items: {
    torch: { name: '회중전등', icon: '🔦', look: '책상 서랍에 넣어 두는 니켈 회중전등. 밤 골목의 도랑 바닥까지 비출 만하다.' },
    cane: { name: '흑칠 단장', model: 'heukchil-danjang', look: '이선배가 짚던 검은 옻칠 단장. 은빛 손잡이에 긁힌 자국이 있다.' },
    wanted: {
      name: '박태일의 수배 메모', model: 'jigeopbyeol-jangbu',
      look: `<div class="paper">(박태일 부장이 "선생님만 보십시오" 하고 두고 간 쪽지)
· <b>이선배</b>: 실크햇, 택시도, 흰 장갑, 귀밑에서 턱까지 검은 수염, 검은 모노클, 흑칠 단장. 명수대에서 증발.
· <b>김수일</b>: 서린정 중앙아파─트 7호실. 33세 화가, 머리를 기름 발라 길게 길렀음. 숙박부 본적 ‘평안부 남문동’은 없는 땅이름.
· 경성시민 직업별 장부 화가란에 김수일도 이선배도 없음. 임경부: "둘 다 가짜 화가다."
· 임경부는 내일 부민관 결혼식장 앞뒷문을 사복으로 지킨다.</div>`,
    },
    redcopy: {
      name: '붉은 명령서 사본', model: 'bulgeun-bongtu',
      look: `<div class="paper">(박태일이 베껴 온 것. 원본은 경찰서에. 새빨간 봉투, 핏빛 편지지, 발신인 없음, 광화문국 소인)
백정란 앞.
초열흘 오후 두 시 부민관 결혼식. 입장 때는 웨딩마치를, 퇴장 때는 쇼팽의 ‘퓨─네랄·마─치(장송행진곡)’를 쳐라. 거역하면 너의 목숨은 없다. 다른 피아니스트를 세워도 소용없다.
─ 공작부인에게 칼을 던진 ‘도화역자’로부터</div>`,
    },
  },
  props: [
    { id: 'cloth', model: 'byeonjang-ilche', at: [2.7, 1.8], rot: 0, name: '보자기에 펼친 변장',
      look: '실크햇, 흑칠 단장, 흰 장갑, 붙인 수염, 칼라, 넥타이, 택시도. 서생이 말한다. "마당에서 주운 건 이게 다입니다, 선생님." 일곱 가지다. 나는 여덟 가지를 던졌다.',
      looks: [{ if: 'mono', text: '모노클까지 여덟 가지가 모두 돌아왔다.' }],
      actions: [{ label: '흑칠 단장을 집어 든다', if: '!got_cane', give: 'cane', say: '흑칠 단장을 집어 들었다. 단장장의 빈자리로 돌려보내야겠다.' }] },
    { id: 'show', model: 'gajangpum-jinyeoljang', at: [2.7, 0.3], rot: 0, name: '가장품 진열장',
      look: '가발, 수염, 안경, 모자 수백 가지. 가장술·의성학 책이 진열장 위까지 쌓였다. 외알 안경 칸에 하나가 비었다. 검은 모노클 자리다.',
      looks: [{ if: 'mono', text: '검은 모노클이 제 칸에 돌아왔다.' }],
      use: { monocle: { set: 'mono', consume: true, say: '도랑에서 건진 모노클을 닦아 진열장 칸에 넣었다. 이선배의 물건은 이제 하나도 바깥에 없다.' } } },
    { id: 'canes', model: 'danjang-jang', at: [0.3, 3.2], rot: 90, state: { open: 'canein', full: 'canein' }, name: '단장장',
      look: '양복장처럼 생긴 유리문 장. 단장 스무 개가 가지런한데 한 자리가 비었다.',
      looks: [{ if: 'canein', text: '스무 자리가 다 찼다.' }],
      use: { cane: { set: 'canein', consume: true, say: '유리문을 열고 흑칠 단장을 빈자리에 걸었다. 꼭 맞는다.' } } },
    { id: 'desk', model: 'yuburan-chaeksang', at: [2.7, 3.7], rot: 180, state: { open: 'drawer' }, opts: { lit: true }, name: '양수 책상',
      look: '녹색 갓 탁상등을 얹은 양수 책상. 가운데 서랍은 열쇠로 잠근다.',
      actions: [{ label: '서랍을 연다', if: '!drawer', set: 'drawer', give: 'torch', say: '서랍을 열었다. 서류함 곁에 회중전등이 있다. 마당에 없다면, 담 머리에 맞고 골목 쪽으로 튀었을지도 모른다. 라 막다른 끝의 도랑은 밤에도 낮에도 캄캄하다.' }] },
    { id: 'sofa', model: 'yang-sofa', at: [4.9, 1.6], rot: -90, name: '암록색 소파',
      look: '박태일 부장이 새벽에 다녀갔다. 소파에 봉투 둘을 두고 갔다. 수배 메모와 붉은 명령서 사본이다.' },
    { id: 'wantedp', model: 'jigeopbyeol-jangbu', at: [4.85, 1.2], y: 0.45, rot: -90, take: 'wanted', name: '수배 메모', look: '박태일의 쪽지. 경찰이 찾는 두 사내의 인상이 적혔다.' },
    { id: 'redp', model: 'bulgeun-bongtu', at: [4.85, 2.1], y: 0.45, rot: -90, take: 'redcopy', name: '붉은 명령서 사본', look: '새빨간 봉투를 그대로 베낀 사본. 정란 앞으로 온 것이다.' },
    { id: 'mirror0', model: 'gyeongdae-big', at: [0.3, 1.3], rot: 90, if: '!mono', name: '커다란 경대',
      look: '분장용 커다란 경대. 내일 결혼식에 갈 얼굴을 만들어야 한다. 그러나 모노클 하나라도 경찰 손에 들어가면 이선배가 이 집 담 너머로 사라졌다는 것이 드러난다. 그것을 거두기 전에는 손이 가지 않는다.' },
    { id: 'mirror', model: 'gyeongdae-big', at: [0.3, 1.3], rot: 90, if: 'mono', opts: { lit: true }, name: '커다란 경대',
      look: '거울 양옆 전등을 켰다. 내일 부민관에서 임경부와 사복들 사이를 지나갈 얼굴을 고른다.',
      lock: {
        id: 'face', need: { proof: 'got_wanted', seen: ['hat'], say: '수배 메모의 두 인상과 문 옆 체경에 비친 내 차림을 비교하자.' }, log: '긴 머리와 모노클은 수배 메모에, 검은 안경과 등나무 스틱은 평소 얼굴에 남았다. 가발과 수염을 바꾸고 지팡이를 짚자 세 얼굴이 모두 사라졌다.', type: 'choice', labels: ['머리', '눈', '턱', '지팡이'],
        slotOptions: [['희끗한 가발', '긴 가발', '맨머리'], ['누런 노안경', '검은 모노클', '검은 안경'], ['흰 수염', '검은 수염', '맨턱'], ['노인 지팡이', '흑칠 단장', '등나무 스틱']],
        answer: ['희끗한 가발', '누런 노안경', '흰 수염', '노인 지팡이'], maxTries: 3, button: '분장을 시작한다',
        prompt: '수배 메모에서 이선배와 김수일의 특징을 지우자. 맨얼굴과 늘 짚는 지팡이까지 임경부가 알아본다. 네 부위를 어떻게 바꿀까?',
      } },
    { model: 'palgeori-uija', at: [2.7, 2.95], rot: 180, deco: true },
    { model: 'takusang-jeonhwa', at: [3.25, 3.75], y: 0.78, rot: 180, deco: true },
    { id: 'hat', model: 'common:person', at: [4.9, 3.9], rot: -90, opts: { top: 'coat', topColor: '#2a2622', bottom: 'pants', bottomColor: '#2a2622', hat: 'bowler', hatColor: '#2a2622', glasses: true, ghost: true, ghostColor: '#9aa0a6', height: 1.8 }, name: '거울에 비친 평소의 나',
      look: '문 옆 체경에 비친 평소의 유불란. 중절모, 검은 안경, 등나무 스틱. 임경부는 모자를 벗었을 때 드러나는 내 머리와 수염 없는 턱까지 안다. 작년 M데파─트 사건 때 나를 "황구지작"이라 비웃던 그 사람이다.' },
    { model: 'yang-deulchang', at: [2.7, 4.5], rot: 180, opts: { view: 'day' }, deco: true },
    { model: 'yang-panmun', at: [5.4, 3.4], rot: -90, deco: true },
  ],
  solution: '희끗한 가발 / 누런 노안경 / 흰 수염 / 노인 지팡이. 긴 가발은 김수일, 모노클·검은 수염·흑칠 단장은 이선배, 검은 안경·등나무 스틱은 평소의 나다. 맨머리와 맨턱은 임경부가 아는 내 얼굴이 드러난다.',
  hints: [
    '보자기의 변장을 세어 보고, 진열장에서 빈 칸을 찾으세요. 책상 서랍에 회중전등이 있습니다. 골목(방 3)의 라 막다른 끝에 가 보세요.',
    '모노클을 진열장에 돌려놓으면 경대가 켜집니다. 소파의 수배 메모와 체경 속 평소의 내 차림을 견주어, 이선배·김수일·유불란 어느 쪽에도 걸리는 것을 지워 보세요.',
    '소파의 수배 메모 셋(이선배·김수일·유불란)에 나오는 차림과 체경 속 평소 내 차림을 칸마다 견주어 하나라도 걸리는 것을 지우세요. 머리·눈·턱·지팡이 네 칸 각각 남는 것을 고르고, 맨머리와 맨턱은 임경부가 아는 얼굴이 드러난다는 점에서 피하세요.',
  ],
  fragment: {
    brief: '이번엔 정란의 결혼식이다. 경부도 알아보지 못할 얼굴을 하고 명령서 사본을 안주머니에 넣었다. 퇴장할 때 무슨 일이 일어날까?',
    title: '붉은 명령서',
    text: '거울 속에는 희끗한 머리에 누런 노안경을 걸치고 흰 수염을 늘어뜨린 중늙은이가 섰다. 허리를 조금 굽히고 지팡이를 짚었다. 서생이 웃었다. "모자를 쓰시면 더구나 못 알아보겠습니다."<br><br>5월 10일 오후 두 시. 부민관 앞뜰에 자동차가 까마귀 떼처럼 몰려든다. 나는 화환 행렬 사이로 2층 중강당 계단을 올랐다. 품속의 사본이 묻는다. 퇴장 때 무엇이 울릴 것인가.',
  },
});
