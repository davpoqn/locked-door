// 〈음수〉 방 9: 서양관 서재 — 단 하나 잠긴 책장을 부수고, 일기의 빨간 잉크·판권면·『新青年』의 손톱자국으로 六郎이 무엇을 알고 무엇을 익혔는지 가린다(선택형 3칸).
// 근거: design/puzzles/04-injuu.md 「방 9」, design/themes/04-injuu.md 「공간 9」, 원작 九.
// 검사: tools/puzzles/04-injuu/room09.py
G.registerRoom('04-injuu', 9, {
  title: '서양관 서재',
  intro: '4월 25일 낮, 서양관 1층 로쿠로의 서재. 단 한 칸만 잠긴 책장의 열쇠는 로쿠로가 시곗줄에 달고 다니다 그 밤 시곗줄째 사라졌다.',
  cards: [
    { id: 'r9-red', title: '혼례 전의 빨간 글씨', text: '나는 히라타 이치로라는 청년과 시즈코의 관계를 알았노라. …그것으로 족하다. 나는 지난 일을 캐묻지 않을 작정이다 운운', at: 'diary', if: 'nk.open' },
    { id: 'r9-secret', title: '말하지 않은 비밀', text: '히라타 일은 주인에게 한 번도 말하지 않았어요. 결혼할 때 숨겼고, 그 뒤로도요.', at: 'shizuko', if: 's.talk' },
    { id: 'r9-honda', title: '혼다를 모르는 주인', text: '주인은 잡지 기자 같은 분은 몰라요. 혼다 씨도 만난 적이 없을 거예요.', at: 'shizuko', if: 's.talk' },
    { id: 'r9-colophon', title: '손때 묻은 판권면', text: '판권면: ‘저자 히라타 이치로’, 검인 ‘히라타’. 슌데이의 본명이 여기 인쇄되어 있다.', at: 'yyR2' },
    { id: 'r9-groove', title: '화보의 가는 홈', text: '비스듬한 빛에 두꺼운 아트지 위로 가로세로 손톱자국 같은 가는 홈이 떠오른다. 글자의 획을 따라 나 있다. 얇은 종이를 대고 연필로 몇 번이고 덧그린 자국이다.', at: 'snR', if: 'sn.light' },
    { id: 'r9-smooth', title: '내 책은 매끈하다', text: '같은 빛에 비춘 내 책의 같은 화보는 매끈하다. 홈은 인쇄가 아니라 이 한 권에만 난 것이다.', at: 'snR', if: 'sn.cmp' },
  ],
  place: '로쿠로의 서재',
  stand: [2.4, 0.8], face: 's',   // 북창 곁에서 책상과 서랍, 잠긴 책장이 있는 남쪽을 본다
  size: [4.5, 5.4], height: 2.7, cut: 's',
  floor: '#7b5634', floorTile: 0.6, floorStyle: 'boards', wall: '#e2d6bc', skirting: 0x4a3420,
  mood: 'day',
  ambience: ['clock'],
  lights: [
    { at: [2.25, 1.6, 0.6], color: '#eef0f2', power: 0.7, range: 5 },
    { at: [2.75, 1.0, 2.45], color: '#fff0c8', power: 0.8, range: 1.8, if: 'sn.light' },
  ],
  start: [2.25, 4.8],
  startItems: ['tebukuro_fit'],   // 『新青年』(shinseinen_s)은 방 1 寒川의 방에서 꺼낸다(되돌아가기 단서)
  items: {
    shinseinen_s: {
      name: '『신청년』 제6권 제12호(내 책)', model: 'shinseinen', opts: { open: true },
      look: '하숙에서 가져온 내 『신청년』. 같은 호, 같은 권두 화보. 아트지는 매끈하다. 손에 든 채 책상 위 로쿠로의 잡지를 조사하면 나란히 놓고 견준다.',
    },
    tebukuro_fit: {
      name: '단추를 끼운 장갑', model: 'unten-tebukuro', opts: { fitted: true },
      look: '아오키에게 산 영국제 겨울 장갑. 오른손에 천장 위의 단추가 꼭 맞는다.',
    },
  },
  props: [
    { model: 'garasu-hondana', at: [0.8, 0.23], rot: 0, deco: true },
    { id: 'gcase', model: 'garasu-hondana', at: [3.7, 0.23], rot: 0, name: '유리문 책장',
      look: '양서와 실무서, 소설. 잠겨 있지 않아 다 뒤져 보았다. 특별한 것은 없다.' },
    { model: 'yokan-mado', at: [2.25, 0], rot: 0, opts: { blind: 'up' }, deco: true },
    { id: 'case', model: 'jouzen-hondana', at: [4.27, 1.6], rot: -90, state: { broken: 'case.broken' }, name: '단 하나 잠긴 책장',
      look: '판문 두 짝의 떡갈나무 책장. 서재에서 이 한 칸만 놋쇠 자물쇠로 엄중히 잠겨 있다.',
      looks: [
        { if: 'case.broken', text: '문이 부서져 열렸다. 안에 일기장, 서류 봉투, 편지 다발, 책 몇 권.' },
        { if: 'out', text: '안의 것을 모두 책상 위에 꺼내 놓았다.' },
      ],
      actions: [
        { label: '책장 문을 부순다', if: 'permit&!case.broken', set: 'case.broken', say: '편지칼을 자물쇠 틈에 끼워 비틀고, 어깨로 문짝을 밀었다.' },
        { label: '책장 문을 부순다', if: '!permit', say: '남의 집 책장이다. 먼저 부인의 허락을 얻어야 한다.' },
        { label: '안의 것을 책상에 꺼내 놓는다', if: 'case.broken&!out', set: 'out', say: '일기장, 단편집, 잡지, 편지 다발을 책상 위에 늘어놓았다.' },
      ] },
    { model: 'garasu-hondana', at: [4.27, 2.95], rot: -90, deco: true },
    { id: 'desk', model: 'ryousode-tsukue', at: [2.25, 2.6], rot: 180, name: '로쿠로의 양수 책상',
      look: '녹색 가죽 상판의 떡갈나무 책상.',
      looks: [{ if: 'out', text: '책장에서 꺼낸 것들을 펼쳐 놓았다.' }],
      lock: {
        id: 'means', log: '잠긴 책장을 부수고 로쿠로의 일기를 읽었다. 그는 결혼 전에 히라타의 일을 이미 알았고, 본명은 단편집 판권면에서 알았다. 화보의 필적은 덧그리기로 익혔다.', type: 'choice', button: '수첩에 적는다',
        labels: ['히라타를 안 때', '본명을 안 길', '필적을 익힌 길'],
        slotOptions: [['결혼 전', '귀국 뒤', '몰랐다'], ['판권면', '혼다', '시즈코'], ['화보 덧그리기', '인쇄 흠집', '슌데이의 편지']],
        answer: ['결혼 전', '판권면', '화보 덧그리기'], maxTries: 3,
        cards: ['r9-red', 'r9-honda', 'r9-colophon', 'r9-groove', 'r9-smooth'],
        aha: '빨간 글씨는 혼례 사흘 전 쪽. 시즈코는 말하지 않았고 로쿠로는 혼다를 모르니 본명은 판권면에서. 내 책엔 없는 홈은 덧그린 자국이다.',
        prompt: '책상 앞에서 수첩에 세 줄. 로쿠로가 시즈코와 히라타의 일을 <b>언제 알았나</b>, 오에 슌데이의 <b>본명을 어디서 알았나</b>, 슌데이의 <b>필적을 어떻게 익혔나</b>.<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { model: 'kaiten-isu', at: [2.25, 1.95], rot: 0, deco: true },
    { id: 'lamp', model: 'takujo-lamp', at: [2.85, 2.42], y: 0.78, rot: 180, state: { lit: 'sn.light' }, name: '녹색 갓 탁상 전등',
      look: '놋쇠 받침에 녹색 유리 갓.',
      actions: [{ label: '불을 켜고 갓을 기울여 비스듬히 비춘다', if: 'out&sn.open&!sn.light', set: 'sn.light', say: '갓을 기울여 화보 위로 빛을 비스듬히 흘렸다.' }] },

    // ── 책장에서 꺼낸 것(책상 위) ──
    { id: 'diary', model: 'kekkon-nikki', at: [1.8, 2.5], y: 0.79, rot: 180, if: 'out', state: { open: 'nk.open' }, name: '결혼한 해의 일기장',
      look: '로쿠로의 수년 치 일기 가운데 7년 전, 결혼한 해의 것. 본문은 검은 잉크의 단정한 펜글씨다.',
      looks: [{ if: 'nk.open', text: '<div class="paper"><b>혼례 사흘 전</b> 쪽 윗난에 <b>빨간 잉크</b> 세로글씨:\n“나는 히라타 이치로라는 청년과 시즈코의 관계를 알았노라. …그것으로 족하다. 나는 지난 일을 캐묻지 않을 작정이다 운운”</div>로쿠로는 혼례 사흘 전에 이미 히라타와 시즈코의 일을 알았다.' }],
      actions: [{ label: '빨간 글씨가 보이는 쪽을 편다', if: '!nk.open', set: 'nk.open', say: '붉은 것이 눈에 띄어 손을 멈췄다.' }] },
    { id: 'yyR', model: 'yaneura-no-yugi', at: [2.2, 2.82], y: 0.79, rot: 180, if: 'out&!yy.open', opts: { open: 'portrait' }, name: '오에 슌데이 『천장 위의 유희』(로쿠로의 책)',
      look: '내 책과 같은 단편집. 권두 초상은 덥수룩한 흑발의 젊은 사내. 모서리가 닳고 손때가 많다. 몇 번이고 읽은 책이다.',
      actions: [{ label: '판권면을 편다', set: 'yy.open', say: '맨 뒤 판권면을 폈다.' }] },
    { id: 'yyR2', model: 'yaneura-no-yugi', at: [2.2, 2.82], y: 0.79, rot: 180, if: 'out&yy.open', opts: { open: 'colophon' }, name: '오에 슌데이 『천장 위의 유희』(로쿠로의 책)',
      look: '판권면: ‘저자 히라타 이치로’, 검인 ‘히라타’. 슌데이의 본명이 여기 인쇄되어 있다.' },
    { id: 'snR', model: 'shinseinen', at: [2.65, 2.78], y: 0.79, rot: 180, if: 'out', state: { open: 'sn.open', light: 'sn.light' }, name: '『신청년』 제6권 제12호(로쿠로의 책)',
      look: '슌데이의 소설은 실리지 않은 호다.',
      looks: [
        { if: 'sn.open', text: '권두 화보: 슌데이의 원고 사진판이 원래 크기대로. 여백에 ‘오에 슌데이 씨의 필적’.' },
        { if: 'sn.light', text: '비스듬한 빛에 두꺼운 아트지 위로 <b>가로세로 손톱자국 같은 가는 홈</b>이 떠오른다. 글자의 획을 따라 나 있다. 얇은 종이를 대고 연필로 몇 번이고 덧그린 자국이다.' },
        { if: 'sn.light&!has:shinseinen_s&!sn.cmp', text: '이 홈이 인쇄 탓인지는 같은 호와 나란히 비춰 봐야 안다. 내 『신청년』 제6권 제12호는 하숙(사무카와의 방) 책장에 있다.' },
        { if: 'sn.cmp', text: '수첩: 같은 빛에 비춘 <b>내 책</b>의 같은 화보는 매끈하다. 홈은 인쇄가 아니라 이 한 권에만 난 것이다.' },
      ],
      actions: [{ label: '화보를 편다', if: '!sn.open', set: 'sn.open', say: '권두 화보를 펼쳤다.' }],
      use: { shinseinen_s: { set: 'sn.cmp', say: '내 『신청년』을 같은 화보로 펼쳐 나란히 놓고 같은 빛에 비춰 보았다.' } } },
    { id: 'letters', model: 'shorui-tegami', at: [1.6, 2.82], y: 0.79, rot: 180, if: 'out', name: '서류 봉투와 편지 다발',
      look: '회사 서류와 사업 편지뿐이다. 슌데이나 히라타에게서 온 편지는 한 통도 없다.' },
    { model: 'pendant-3', at: [2.25, 2.7], y: 1.85, opts: { n: 1 }, deco: true },
    { model: 'armchair', at: [1.0, 4.4], rot: 45, opts: { color: 0x5b3a26 }, deco: true },
    { id: 'gloves', model: 'yakata-tebukuro', at: [1.0, 4.4], y: 0.47, rot: 45, if: 'gl.found', name: '저택에서 나온 같은 장갑',
      look: '영국제 겨울 장갑 한 켤레. 양손 단추가 다 붙어 있다. 아오키에게 산 것과 똑같다.' },
    { model: 'chikyugi', at: [3.6, 4.5], rot: 0, deco: true },
    { model: 'yokan-doa', at: [0, 4.6], rot: 90, deco: true },
    { id: 'edoor', model: 'yokan-doa', at: [4.5, 4.6], rot: -90, name: '뜰로 나가는 판문',
      look: '서재에서 뜰로 나가는 판문. 서재 열쇠도 로쿠로의 시곗줄에 달려 있었다.' },

    // ── 시즈코 ──
    { id: 'shizuko', model: 'common:person', at: [1.2, 3.6], rot: 90,
      opts: { top: 'coat', topColor: '#3a3440', bottom: 'skirt', bottomColor: '#2e2a34', hair: 'bob', hairColor: '#161413', skin: '#f2dcc8', height: 1.55 },
      name: '시즈코',
      look: '상복 차림. 잠긴 책장을 불안하게 바라본다.',
      looks: [{ if: 's.talk', text: '<div class="paper"><b>시즈코</b>: "히라타 일은 주인에게 한 번도 말하지 않았어요. 결혼할 때 숨겼고, 그 뒤로도요." / "주인은 잡지 기자 같은 분은 몰라요. 혼다 씨도 만난 적이 없을 거예요." / "책장 열쇠도 서재 열쇠도 시곗줄에 달아 띠에 감고 다녔어요. 그날 밤도."</div>' }],
      actions: [
        { label: '책장을 열어도 되는지 묻는다', if: '!permit', set: 'permit', say: '시즈코는 한참 망설이다 고개를 끄덕였다. "…부수셔도 좋아요."' },
        { label: '주인과 히라타의 일을 묻는다', if: '!s.talk', set: 's.talk', say: '시즈코는 눈을 내리깔았다.' },
        { label: '주인이 외국에서 가져온 장갑을 찾아 달라고 한다', if: '!gl.found', set: 'gl.found', say: '시즈코가 양복장에서 장갑 한 켤레를 찾아와 의자에 놓았다. "이상하네요. 분명 한 켤레가 더 있었는데."' },
      ] },
  ],
  solution: '결혼 전 / 판권면 / 화보 덧그리기. 일기 혼례 사흘 전 쪽에 빨간 잉크로 히라타의 일을 안다고 적었다. 시즈코는 말하지 않았고 로쿠로는 혼다를 모르니, 본명은 손때 묻은 단편집 판권면 ‘저자 히라타 이치로’에서 알았다. 화보의 홈은 내 책에는 없고, 편지 다발에 슌데이의 편지는 없다. 얇은 종이를 대고 화보의 필적을 덧그려 익혔다.',
  hints: [
    '내 『신청년』이 가방에 없으면 사무카와의 방(하숙)에 돌아가 책장에서 제6권 제12호를 꺼내 오세요. 시즈코에게 허락을 받아 잠긴 책장을 부수고, 안의 것을 책상에 꺼내세요. 일기의 붉은 글씨, 단편집의 판권면, 『신청년』의 권두 화보를 펴 보세요. 탁상등을 비스듬히 비추고, 가방의 내 『신청년』을 손에 들고 견주어 보세요.',
    '빨간 글씨는 어느 날 쪽에 있나요? 시즈코는 히라타 일을 남편에게 말했나요, 로쿠로는 혼다를 아나요? 홈이 인쇄 흠집이라면 내 책에도 있어야 합니다. 편지 다발에는 누구의 편지가 있나요?',
    '일기의 붉은 글씨가 어느 날 쪽에 있는지, 시즈코가 남편에게 말했는지, 로쿠로가 혼다를 아는지를 견주어 히라타를 안 때를 정하세요. 본명은 손때 묻은 책의 어느 쪽에서 알 수 있는지, 필적은 내 책과 화보의 홈을 견주어 인쇄 흠집인지 아닌지 가려서 익힌 방법을 정하세요.',
  ],
  fragment: {
    title: '잠긴 책장',
    text: '로쿠로는 처음부터 알고 있었다. 혼례 사흘 전에, 히라타 이치로라는 이름까지. 그는 슌데이의 단편집을 손때가 묻도록 읽었고, 판권면에서 그 이름을 다시 만났다. 그리고 『신청년』의 권두 화보에 얇은 종이를 대고 슌데이의 글씨를 몇 번이고 덧그렸다.<br><br>시즈코가 찾아온 장갑은 아오키의 것과 똑같았다. 한 켤레가 더 있었을 텐데, 하고 그녀는 고개를 갸웃했다. 그 한 켤레는 지금 내 가방 속에 있다.<br><br>그렇다면 협박장을 쓴 손은. 천장 위를 기어 다닌 사람은. 나는 그 생각을 끝까지 밀고 가기 위해, 서양관 2층 침실의 창을 보러 계단을 올랐다.',
  },
});
