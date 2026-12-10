// 〈화이트 게이블스〉 방 4: 서재 — 벽난로 시계로 일요일 23:15(마틴의 기억)와 화요일을 오가며, 그날 밤 서재의 '맨더슨'이 평소와 어디가 달랐는지 가른다(선택형 7칸).
// 근거: design/puzzles/05-trent.md ‘방 4’, design/themes/05-trent.md ‘방 4’ 배치표, 원작 4·11·15장. 검사: tools/puzzles/05-trent/room04.py
G.registerRoom('05-trent', 4, {
  title: '서재',
  intro: '화요일 오전 10시 반, 서재. 집사 마틴은 일요일 밤 11시 15분, 이 방 책상 앞의 주인을 마지막으로 보았다.',
  cards: [
    { id: 'r4-habit', title: '주인의 버릇', text: '늘 현관으로 들어와 홀 스탠드에 모자와 외투를 거셨습니다.', item: 'martin' },
    { id: 'r4-drink', title: '술은 아주 조금', text: '술은 아주 조금 — 만찬에 와인 한두 잔, 가끔 주무시기 전 위스키소다를 조금.', item: 'martin' },
    { id: 'r4-gravel', title: '창으로 든 발자국', text: '발자국이 또렷하다 — 정원 쪽에서 창으로 들어오는 방향이다.', at: 'gravel' },
    { id: 'r4-half', title: '반병 빈 디캔터', text: '절반 넘게 비었다. 반병 가까이 사라졌다.', at: 'decanter', if: '@tue' },
    { id: 'r4-back', title: '등과 모자뿐', text: '마틴의 눈에 들어온 것은 요란한 트위드 사냥 재킷의 등과 모자, 그리고 짧고 날카로운 목소리뿐이다.', at: 'ghost' },
    { id: 'r4-call', title: '11시 19분 통화', text: '11시 19분 연결 — 사우샘프턴 베드퍼드 호텔. 4분 남짓.', item: 'exchange' },
  ],
  place: '맨더슨의 서재',
  stand: [3.6, 4.8], face: 'n',   // 문 쪽에서 책상·전화·벽난로가 있는 북쪽을 본다
  size: [6.4, 5.6], height: 3.2, cut: 's',
  floor: '#5a4630', floorTile: 0.7, floorStyle: 'boards', wall: '#4e5a40', skirting: 0x33261a,
  mood: 'day', moodBy: { tue: 'day', 2315: 'lamp' },
  ambience: ['clock', 'sea'],
  lights: [
    { at: [3.2, 2.9, 2.8], color: '#ffb35c', power: 1.6, range: 7, if: '@2315' },
    { at: [0.4, 1.8, 2.8], color: '#e8eefc', power: 0.9, range: 5, if: '@tue' },
  ],
  start: [3.4, 4.6],
  startItems: ['notebook', 'stock', 'wrists', 'powder', 'cupples', 'murch', 'sketch'],
  phases: [
    { id: 'tue', label: '화요일', note: '— 지금, 조사' },
    { id: '2315', label: '일요일 23:15', note: '— 마틴의 기억: 벨을 받고 문을 열었을 때' },
  ],
  phase0: 'tue',
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 2</b> 서두른 흔적과 공들인 흔적이 한 몸에. 틀니만 침실에.
<b>방 3</b> 총은 먼 곳에서. 시신은 흰 문 → 진달래 뒤 길 → 헛간 뒤. 비서 마로: 일요일 밤 내내 사우샘프턴으로 차를 몰았다.</div>`,
    },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '날개 칼라·야회 셔츠에 낮 정장, 가르마 공들임, 세수·면도 안 함, 틀니 없음(침실 그릇), 왼쪽 눈 총상(피 적음), 양 손목과 팔 아래 긁힘과 멍, 사망 발견 6~8시간 전(경직).' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘. 팔 아래쪽까지. 아주 최근.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓. 손에 든 채 유리나 반들반들한 나무를 조사하면 뿌려 본다.' },
    camera: { name: '접이식 건판 카메라', model: 'folding-plate-camera', look: '쿼터 플레이트 건판 카메라와 건판 한 상자.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    murch: { name: '머치 경감의 수사 메모', model: 'will-copy', look: '마틴: 귀가 밝고 자정 반까지 깨어 있었다, 아무도 못 들었다. 정문은 밤 10시 사슬, 뒷문 둘은 11시 반 빗장 — 아침까지 그대로. 재갈 없음.' },
    sketch: { name: '맨더슨 드로잉', model: 'manderson-sketch', look: '배 위에서 그린 맨더슨. 커프스는 손등까지, 시계는 왼쪽 안감 주머니, 고른 나비매듭, 날개 칼라는 저녁에만, 금 박힌 틀니.' },
    martin: {
      name: '마틴의 증언', model: 'diary-leaves',
      look: `<div class="paper"><b>마틴(집사)</b> — 4년째 모심.
· 저녁 식사 뒤 주인은 서재에서 요란한 트위드 <b>사냥 재킷</b>으로 갈아입으십니다. 벽난로 옆 찬장에 겁니다.
· 10시쯤 "마로 군이 달빛 드라이브를 가자고 졸랐다"고 하셨고, 곧 차가 떠났습니다.
· 11시 15분쯤 서재 벨. 주인은 수화기를 귀에 대고 계셨습니다. 버너 씨가 자러 갔느냐(오래전에 올라가셨지요), 12시 반까지 깨어 전화를 받아 적어라, 마로 군은 내 일로 사우샘프턴에 갔다, 사이펀을 가져오라 — 짧고 날카롭게.
· 사이펀을 가져갔을 때 <i>"You're sure he isn't in the hotel?"</i> 디캔터는 <b>거의 가득</b>했습니다.
· 11시 반, 위층으로 올라가시는 소리. 저는 서재 창을 닫고 현관 걸쇠와 뒷문 빗장을 걸었습니다.

<b>주인의 버릇</b>
· 늘 <b>현관으로</b> 들어와 홀 스탠드에 <b>모자와 외투를 거셨습니다</b>. 그날은 현관 소리를 못 들었습니다.
· 술은 아주 조금 — 만찬에 와인 한두 잔, 가끔 주무시기 전 위스키소다를 조금. 아침 잔엔 탄산수만 남은 날이 많았습니다.
· 시중드는 걸 싫어하셔서 디캔터와 잔은 <b>늘 손수 꺼내셨습니다</b>.
· <b>지시는 언제나 짧았습니다</b>.</div>`,
    },
    exchange: {
      name: '교환원의 통화 기록', model: 'diary-leaves',
      look: `<div class="paper">비숍스브리지 전화국 교환원(전화로 물음)
· 일요일 밤 <b>11시 12분</b>, 말스톤 화이트 게이블스에서 장거리 통화 신청.
· <b>11시 19분</b> 연결 — 사우샘프턴 베드퍼드 호텔. 4분 남짓.
· 그 밤 이 번호로 걸려 온 전화는 없음.</div>`,
    },
    print: {
      name: '창 밖 발자국 치수', model: 'diary-leaves',
      look: `<div class="paper">서재 창 밖 새 자갈의 발자국.
· 길이 10⅝인치, 좁고 앞코 둥근 야회용 구두. 붉은 기 도는 새 자갈은 이 창 밖에만 깔았다.
· 맨더슨의 <b>에나멜 구두</b> 한 짝과 꼭 맞는다. 그 구두는 월요일 아침 침실 문밖에 있었고, 하녀가 닦았다.
· 안쪽 깔개에도 붉은 자갈 자국.</div>`,
    },
    desknote: {
      name: '롤톱 책상 속의 것', model: 'diary-leaves',
      look: `<div class="paper"><b>맞지 않는 조각</b> — 맨더슨의 롤톱 책상
· 5파운드권 지폐 묶음, 모두 1000파운드.
· 섀미가죽 주머니 둘 — 세팅하지 않은 다이아몬드. 버너 말로는 최근 사들이기 시작한 "새 놀이".
이 큰돈이 왜 집에 있나? 강도는 왜 건드리지 않았나?</div>`,
    },
    plate_dec: {
      name: '건판: 디캔터의 지문', model: 'glass-negative',
      look: '서재 디캔터 어깨의 큰 손가락 자국을 찍은 건판. 호텔 아래층 암실에서 현상해야 한다.',
    },
  },
  props: [
    // ── 북쪽 벽: 롤톱 책상, 책장, 안쪽 문 ──
    { id: 'desk', model: 'roll-top-desk', at: [1.25, 0.43], rot: 0, state: { open: 'desk.open' }, name: '맨더슨의 롤톱 책상',
      look: '골든 오크 롤톱 책상. 덮개는 잠겨 있다. 오른쪽 맨 윗서랍의 리볼버는 머치 경감이 외투 주머니에 넣어 두었다.',
      looks: [{ if: 'desk.open', text: '비둘기집에 사업 서류. 그 아래 칸에 지폐 묶음과 섀미가죽 작은 주머니 둘.' }],
      actions: [{ label: '머치에게 열어 달라고 한다', if: '!desk.open', set: 'desk.open', give: 'desknote', say: '머치 경감이 맨더슨의 열쇠로 덮개를 말아 올렸다.' }] },
    { id: 'phone', model: 'candlestick-telephone', at: [1.0, 0.55], y: 0.76, rot: 0, state: { lifted: '@2315' }, name: '이동식 전화',
      look: '책상 위의 캔들스틱 전화기. 장거리 통화는 비숍스브리지 전화국 교환원이 장부에 적는다.',
      looks: [{ if: '@2315', text: '수화기가 그의 귀에 가 있다. 연결을 기다리는 중이다.' }],
      actions: [{ label: '교환원에게 일요일 밤 통화를 묻는다', if: '@tue&!got_exchange', give: 'exchange', say: '교환원에게 물었다. 장부를 뒤지는 소리가 한참 들렸다.' }] },
    { id: 'chair', model: 'swivel-office-chair', at: [1.25, 1.15], rot: 180, state: { turn: (st) => (st.phase === '2315' ? 1.25 : 0) }, name: '회전 사무 의자',
      look: '그날 밤 그가 앉아 있던 회전 의자. 여기서 마틴의 증언과 이 방의 흔적을 수첩에 맞대 본다.',
      lock: {
        id: 'returned', log: '일요일 밤 서재의 맨더슨을 마틴의 기억과 맞댔다. 창으로 들어오고, 모자를 쓴 채, 외투를 탁자에 던지고, 위스키를 반병 마신 것이 평소와 달랐다. 잔을 꺼내고 지시하는 것은 평소대로였고, 마틴이 본 것은 등과 모자뿐이었다.', type: 'choice', labels: ['들어온 길', '모자', '외투', '위스키', '잔 꺼내기', '지시', '마틴이 본 것'],
        slotOptions: [['평소대로', '다름'], ['평소대로', '다름'], ['평소대로', '다름'], ['평소대로', '다름'], ['평소대로', '다름'], ['평소대로', '다름'], ['얼굴', '옆얼굴', '등과 모자']],
        answer: ['다름', '다름', '다름', '다름', '평소대로', '평소대로', '등과 모자'], maxTries: 3, button: '수첩에 맞대 본다',
        cards: ['r4-habit', 'r4-gravel', 'r4-drink', 'r4-half', 'r4-back'],
        aha: '늘 현관으로 와 모자와 외투를 걸고 술은 조금. 그 밤엔 창으로 와 모자를 쓴 채 반병을 비웠다. 마틴은 등과 모자만 봤다.',
        prompt: '일요일 밤 11시 무렵 서재의 "맨더슨"이 한 일을 <b>마틴이 말한 주인의 버릇</b>과 하나씩 맞댄다. 마지막 칸은 마틴이 문간에서 실제로 본 것.<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { model: 'classics-bookcase', at: [3.0, 0], rot: 0, deco: true },
    { model: 'bedroom-door', at: [4.6, 0], rot: 0, deco: true },
    // ── 동쪽 벽: 코너 찬장, 벨, 벽난로, 오목한 찬장 ──
    { id: 'corner', model: 'corner-cupboard', at: [6.24, 0.16], rot: -45, state: { open: 'corner.open' }, name: '조각한 코너 찬장',
      look: '위스키 디캔터와 사이펀, 잔을 두는 옛 코너 찬장.',
      looks: [{ if: 'corner.open', text: '잔 몇 개와 빈 사이펀. 디캔터는 머치가 손수건으로 감싸 탁자에 꺼내 두었다. 디캔터 자리 옆, 먼지 위에 작은 둥근 자국 하나.' }],
      actions: [{ label: '위 문을 연다', if: '!corner.open', set: 'corner.open', say: '조각한 문을 열었다.' }] },
    { id: 'bell', model: 'electric-bell-push', at: [6.4, 1.2], y: 1.2, rot: -90, name: '벨 누름단추',
      look: '누르면 식료품실 벨 표시판에 깃발이 떨어진다. 11시 15분, 마틴은 이 벨을 받았다.' },
    { id: 'fire', model: 'library-fireplace', at: [6.4, 2.6], rot: -90, state: { time: (st) => (st.phase === '2315' ? '11:15' : '10:35') }, name: '벽난로 선반의 시계',
      look: '선반에 시계와 시가 상자들. 바늘을 돌리면 마틴이 말한 그 시각의 서재가 그려진다.',
      looks: [{ if: '@2315', text: '11시 15분. 마틴이 벨을 받고 안쪽 문을 연 때. 프랑스식 창은 열려 있다.' }],
      actions: [
        { label: '바늘을 일요일 밤 11시 15분으로', if: '!@2315', phase: '2315', say: '바늘을 11시 15분에 맞췄다. 벨, 문, 책상 앞의 등.' },
        { label: '바늘을 지금으로', if: '!@tue', phase: 'tue', say: '화요일 아침의 서재로 돌아왔다.' },
      ] },
    { id: 'recess', model: 'recess-cupboard', at: [6.4, 4.3], rot: -90, state: { open: 'recess.open' }, name: '벽난로 옆 오목한 찬장',
      look: '굴뚝 남쪽 오목한 곳의 찬장.',
      looks: [{ if: 'recess.open', text: '빈 옷걸이 하나. 마틴: "주인의 사냥 재킷은 늘 여기 걸립니다. 위층으로 가져가신 적이 없어요. 그런데 지금은 침실 의자 위에 있습니다."' }],
      actions: [{ label: '문을 연다', if: '!recess.open', set: 'recess.open', say: '찬장 문을 열었다.' }] },
    // ── 서쪽 벽: 프랑스식 창과 자갈 ──
    { id: 'fwin', model: 'library-french-window', at: [0, 2.8], rot: 90, state: { open: (st) => (st.phase === '2315' ? 0.9 : 0.6) }, name: '정원 쪽 프랑스식 창',
      look: '정원으로 열리는 두 짝 유리문. 밤 11시 반에 마틴이 닫았다.' },
    { id: 'gravel', model: 'gravel-path', at: [-0.28, 2.8], rot: 90, name: '창 밖의 새 자갈',
      look: '창 바로 밖의 붉은 기 도는 새 자갈. 발자국이 또렷하다 — 정원 쪽에서 창으로 들어오는 방향이다.',
      actions: [{ label: '머치의 접이식 자로 잰다', if: '!got_print', give: 'print', say: '머치 경감이 접이식 자를 발자국에 댔다. "주인의 에나멜 구두와 꼭 맞소."' }] },
    { model: 'harunobu-print', at: [0, 1.0], rot: 90, deco: true },
    { model: 'harunobu-print', at: [0, 4.6], rot: 90, opts: { v: 1 }, deco: true },
    // ── 남쪽 벽(잘라 냄) ──
    { model: 'library-casement-window', at: [3.2, 5.6], rot: 180, deco: true },
    // ── 바닥과 가구 ──
    { id: 'rug', model: 'drugget-carpet', at: [3.2, 2.8], rot: 0, name: '카펫과 둘레의 평직 깔개',
      look: '창 가까운 평직 깔개에 붉은 자갈 알갱이가 몇 개 박혀 있다. 월요일 아침 하녀가 처음 보았다.' },
    { id: 'table', model: 'carved-oak-table', at: [3.2, 2.8], rot: 0, name: '조각 참나무 탁자',
      look: '오래된 조각 참나무 탁자. 위에 푸른 도자기 그릇.' },
    { model: 'blue-porcelain-bowl', at: [3.2, 2.8], y: 0.77, deco: true },
    { id: 'decanter', model: 'cut-glass-decanter', at: [2.6, 2.6], y: 0.77, state: { level: (st) => (st.phase === '2315' ? 'full' : 'half') }, name: '컷글라스 디캔터',
      look: '컷글라스 위스키 디캔터.',
      looks: [
        { if: '@2315', text: '거의 가득하다. 사이펀을 가져온 마틴이 본 그대로.' },
        { if: '@tue', text: '절반 넘게 비었다. 반병 가까이 사라졌다. 잔은 하녀가 씻었다. 머치가 손수건으로 감싸 꺼냈으니 그 뒤로는 누구의 손도 닿지 않았다.' },
        { if: 'dec.dusted', text: '어깨와 마개 아래에 크고 또렷한 손가락 자국이 떠올랐다. 마틴이 며칠 전 채우며 닦은 뒤에 남은, 새 자국이다.' },
        { if: 'dec.dusted&!has:camera', text: ' 건판에 찍어 둬야 한다. 카메라는 호텔 베란다의 내 여행 가방에 있다.' },
      ],
      actions: [{ label: '카메라로 지문을 찍는다', if: 'dec.dusted&has:camera&!got_plate_dec', give: 'plate_dec', say: '디캔터 뒤에 검은 종이를 대고 건판에 찍었다.' }],
      use: { powder: { set: 'dec.dusted', say: '회색 가루를 뿌리고 붓으로 털었다. 큰 손가락 자국이 떠올랐다.' } } },
    { model: 'soda-syphon', at: [2.9, 2.55], y: 0.77, if: '@2315', deco: true },
    { model: 'whisky-tumbler', at: [2.75, 2.85], y: 0.77, if: '@2315', deco: true },
    { id: 'coat', model: 'motor-greatcoat', at: [4.0, 2.8], y: 0.77, rot: 90, if: '@2315', name: '탁자 끝에 던진 외투',
      look: '맨더슨의 무거운 자동차 외투가 탁자 끝에 아무렇게나 던져져 있다.' },
    { model: 'carved-oak-chair', at: [2.6, 3.6], rot: 180, deco: true },
    { model: 'carved-oak-chair', at: [3.8, 3.6], rot: 180, deco: true },
    { model: 'carved-oak-chair', at: [0.7, 4.9], rot: 45, deco: true },
    { model: 'leather-armchair', at: [5.0, 3.6], rot: 125, deco: true },
    // ── 사람(화요일)과 재현 표지(일요일 23:15) ──
    { id: 'martin', model: 'common:person', at: [5.0, 1.2], rot: -120, if: '@tue', opts: { top: 'jacket', topColor: '#1e1e22', bottomColor: '#1e1e22', hairColor: '#5a4e44', height: 1.74 }, name: '집사 마틴',
      look: '마르고 면도한 중년 집사. "제가 귀가 유난히 밝습니다, 선생님."',
      actions: [{ label: '일요일 밤 이야기를 듣는다', if: '!got_martin', give: 'martin', say: '마틴이 일요일 밤을 차례로 이야기했다. 주인의 버릇까지.' }] },
    { id: 'ghost', model: 'common:person', at: [1.3, 1.25], rot: -70, if: '@2315', opts: { ghost: true, top: 'jacket', topColor: '#b39a6a', hat: 'bowler', height: 1.38 }, solid: false, name: '의자에 웅크린 등(마틴의 기억)',
      look: '등을 돌린 회전의자. 챙 넓은 검은 모자, 수화기를 든 손이 뺨을 가린다. 마틴의 눈에 들어온 것은 요란한 트위드 사냥 재킷의 등과 모자, 그리고 짧고 날카로운 목소리뿐이다.' },
    { id: 'mghost', model: 'common:person', at: [4.6, 0.5], rot: -80, if: '@2315', opts: { ghost: true, ghostColor: '#ffd9a0', top: 'jacket', height: 1.74 }, solid: false, name: '문간의 마틴(기억)',
      look: '안쪽 문을 반쯤 열고 선 마틴. 주인은 시중드는 걸 싫어하니 더 들어오지 않는다.' },
  ],
  solution: '들어온 길 다름(창으로) / 모자 다름(쓴 채) / 외투 다름(탁자에 던짐) / 위스키 다름(반병) / 잔 꺼내기 평소대로 / 지시 평소대로 / 마틴이 본 것: 등과 모자. 평소 같지 않은 것이 넷 — 그리고 마틴은 그의 얼굴을 보지 못했다.',
  hints: [
    '카메라가 없으면 호텔 베란다로 돌아가 내 여행 가방에서 카메라를 챙겨 오세요(지문은 가루를 뿌린 뒤 카메라로 찍습니다). 마틴에게 일요일 밤 이야기를 듣고, 벽난로 시계로 11시 15분의 서재를 떠올려 보세요. 창 밖 자갈, 깔개, 디캔터(두 시각 모두), 탁자 끝, 의자에 웅크린 등을 차례로 보세요.',
    '마틴이 말한 버릇: 늘 현관으로 들어와 홀에 모자와 외투를 건다, 술은 아주 조금, 디캔터와 잔은 손수 꺼낸다, 지시는 늘 짧다. 자갈의 발자국 방향, 11시 15분의 모자와 외투, 거의 가득했던 디캔터와 지금의 디캔터를 견주세요. 마지막 칸은 문간에서 보이는 것입니다.',
    '마틴이 말한 버릇(들어오는 길, 모자와 외투, 술의 양, 잔, 지시)을 그 밤의 흔적(자갈의 발자국, 11시 15분의 모자와 외투, 디캔터)과 하나씩 견주어 같으면 평소대로, 다르면 다름으로 가르세요. 마지막 칸은 마틴이 문간에서 실제로 본 것이 무엇인지로 정하면 됩니다.',
  ],
  fragment: {
    title: '등만 보았다',
    text: '마틴은 4년 동안 그를 모셨다. 그 밤의 주인은 현관 대신 정원 쪽 창으로 들어왔고, 모자를 쓴 채 앉았고, 외투를 탁자에 던졌고, 평생 조금씩만 마시던 위스키를 반병 가까이 비웠다. 그 밖의 것 — 손수 꺼낸 잔, 짧고 날카로운 지시 — 은 언제나의 맨더슨이었다.<br><br>그리고 마틴이 본 것은 요란한 트위드의 등과 챙 넓은 모자, 수화기를 든 손뿐이었다. 그는 얼굴을 보지 못했다. 교환원의 장부에는 11시 19분 사우샘프턴 베드퍼드 호텔이 적혀 있다. 창 밖 자갈에는 맨더슨의 에나멜 구두 자국이 남았다. 그 구두를 보러 위층으로 가야 한다.',
  },
});
