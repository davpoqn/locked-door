// 〈불연속〉 방 0: N村 버스 정류장(1947년 7월 16일 아침) — 주머니의 전보와 정류장 시각표판, 下男의 걸음으로 내일 巨勢 마중을 나설 시각을 셈한다(숫자 4칸).
// 근거: design/puzzles/18-furenzoku.md 「방 0」, design/themes/18-furenzoku.md 「방 0」, 원작 二(N村 하차, 1里 산길, 鎮守様 아래), 十八·十九(버스 사정). 검사: tools/puzzles/18-furenzoku/room00.py
// 되돌아가기 자리(5장 ← 1장): 방 11의 警部 진술 목록(alibi-list)을 들고 오면 시각표판에 「八月一日改正」 쪽지가 보이고, 베끼면 timetable → 방 11 결론.
// 공간 압축: 설계서의 0-A(16×10)와 0-B(8×12)를 16×12 한 마당으로 합쳤다. 鳥居는 북서쪽 비탈 위.
G.registerRoom('18-furenzoku', 0, {
  title: '버스 정류장',
  place: 'N村 정류장',
  intro: '1947년 7월 16일 아침, 목탄 버스가 산골 N村 정류장에 섰다. 「怖るべき犯罪が行われようとしている」 — 一馬의 편지를 받고 왔는데, 부르지 않은 얼굴들이 함께 내렸다.',
  view: 'top', outdoor: true,
  size: [16, 12], cut: 's',
  floor: '#7a6a52', floorStyle: 'earth',
  mood: 'day',
  ambience: ['wind'],
  start: [10.2, 10.4],
  startItems: ['kippu', 'denpo'],
  items: {
    kippu: {
      name: '기차표 석 장', model: 'tourist-tickets',
      look: '「ツーリストビュロオ」 봉투에 든 硬券 석 장, 「東京→Ｎ町」 「三等」. 일련번호 0412·0413·0414. 두 장은 우리 부부, 한 장은 巨勢 몫이다. 봉투 겉에 「歌川様御依頼」.',
    },
    denpo: {
      name: '巨勢의 전보', icon: '📨',
      look: '<div class="paper">電報　トウキヤウ 發\nアス 一〇ジ Ｎマチ ツク　コセ</div>巨勢는 하루 늦게, 내일 아침 10시에 N町 역에 닿는다. 버스 종점은 역 앞이다.',
    },
    timetable: {
      name: '베껴 온 시각표(8월)', model: 'bus-timetable',
      look: `<div class="paper">N村 停留所　夏ノ時刻（八月一日改正 반영）
Ｎ町行（N村發）　<b>九・二〇</b>　一〇・四〇　一二・四〇　一五・〇〇
Ｆ町行（Ｎ町發 → N村着）
　七・二〇→九・一〇　九・〇〇→一〇・五〇　一〇・三〇→一二・二〇
　一四・三〇→一六・二〇　一七・〇〇→一八・五〇
※ 八月一日ヨリ Ｎ町行 第一便 八・四〇 ヲ 九・二〇 ニ改ム
※ 木炭車ニツキ 延着アリ</div>`,
    },
  },
  props: [
    { id: 'post', model: 'bus-stop-post', at: [8.0, 7.2], rot: 0, name: '정류장 표지와 시각표판',
      look: `녹슨 양철 표지 「Ｎ村 停留所」. 차양 밑 종이 시각표:<div class="paper">Ｎ町行（N村發）　八・四〇　一〇・四〇　一二・四〇　一五・〇〇
Ｆ町行（Ｎ町發 → N村着）
　七・二〇→九・一〇　九・〇〇→一〇・五〇　一〇・三〇→一二・二〇
　一四・三〇→一六・二〇　一七・〇〇→一八・五〇
※ 木炭車ニツキ 延着アリ</div>`,
      looks: [{ if: 'has:alibi-list', text: '8월의 정류장. 종이 시각표 아래에 새 쪽지가 붙었다: 「八月一日ヨリ Ｎ町行 第一便 八・四〇 ヲ 九・二〇 ニ改ム」. 7월에 보던 첫차 8:40은 이제 없다.' }],
      actions: [{ label: '시각표를 베낀다', if: 'has:alibi-list&!got_timetable', give: 'timetable', say: '수첩에 8월 시각표를 그대로 옮겨 적었다. 첫차 9:20, 改正 쪽지까지.' }] },
    { id: 'shed', model: 'waiting-shed', at: [11.6, 5.4], rot: 0, name: '待合 판잣집', look: '杉皮 지붕의 판잣집과 긴 나무 의자. 버스가 30분씩 늦는 동안 앉아 기다리는 곳이다.',
      actions: [{ label: '의자 밑을 본다', say: '빈 「金鵄」 갑 하나와 새끼 토막. 기다림의 흔적뿐이다.' }] },
    { id: 'shoiko', model: 'shoiko-luggage', at: [9.7, 6.5], rot: 20, name: '下男의 등짐', look: '背負子에 화이버 트렁크 둘과 보자기 짐. 꼬리표마다 「歌川家行」.',
      actions: [{ label: '꼬리표를 넘겨 본다', say: '「矢代」 둘, 그리고 「神山」 「土居」. 一馬의 편지엔 없던 이름이다. 下男은 "저택에서 들은 건 矢代 님 부부뿐인데요" 하고 머리를 긁는다.' }] },
    { id: 'torii', model: 'chinju-torii', at: [3.6, 2.0], rot: 0, name: '鎮守 돌 鳥居', look: '마을 鎮守의 돌 鳥居와 돌계단. 산길은 이 아래를 지나 1里 위 저택으로 오른다.' },
    { model: 'kumazasa-thicket', at: [1.2, 6.4], rot: 30, deco: true },
    { model: 'kumazasa-thicket', at: [14.6, 2.4], rot: -20, deco: true },
    { model: 'kumazasa-thicket', at: [7.0, 1.4], rot: 70, deco: true },
    { id: 'genan', model: 'common:person', at: [8.9, 8.3], rot: 0, solid: false,
      opts: { top: 'jacket', topColor: '#4a4438', bottom: 'pants', bottomColor: '#3a3630', hair: 'buzz', hairColor: '#151312', hat: 'cap', hatColor: '#3a342c', height: 1.62 },
      name: '歌川家의 젊은 下男', look: '짐을 지러 내려온 젊은 下男. 손에 짧은 연필과 종이쪽.',
      actions: [
        { label: '저택까지 얼마냐고 묻는다', say: '"1里요. 鎮守様 아래를 지나 산길로 꼭 한 시간이지요. 버스는 늦을 때는 있어도 일찍 오는 법은 없어서, 마중은 버스가 서기 전에만 닿으면 되오."' },
        { label: '내일 巨勢가 온다고 말한다', say: '"그 손님도 제가 모시러 나와야지요. 몇 시 차로 오신답니까?" 下男이 종이쪽에 적을 채비를 한다.' },
      ],
      lock: {
        id: 'mukae', log: '마중 시각을 일러 주었다. 10시 뒤 첫 버스가 N村에 12시 20분에 서고 저택에서 한 시간 거리라, 11시 20분에 나서기로 했다.', type: 'digits', labels: ['시', '시', '분', '분'], answer: '1120', maxTries: 4, button: '시각을 일러 준다',
        prompt: '下男: "내일 巨勢 님 마중은 <b>몇 시</b>에 저택을 나서면 되겠소?"<br><small>네 칸, 24시간제(예: 0905).</small>',
      } },
    { id: 'kamiyama', model: 'common:person', at: [12.6, 8.7], rot: -90, solid: false,
      opts: { top: 'jacket', topColor: '#6b5a44', bottom: 'pants', bottomColor: '#5a4c3a', hair: 'short', hairColor: '#151312', hat: 'hunting', hatColor: '#5a4c3a', height: 1.8 },
      name: '변호사 神山東洋', look: '「ニッカー」에 스틱을 짚은 큰 남자. 손목의 Movado를 자꾸 들여다본다.',
      actions: [{ label: '어떻게 왔느냐고 묻는다', say: '"一馬 군이 부르지 않았소? 이 봉투로 표까지 보냈는데." 내 것과 똑같은 「ツーリストビュロオ」 봉투, 겉에 「歌川様御依頼」. 표 번호는 0415·0416.' }] },
    { id: 'kisono', model: 'common:person', at: [13.3, 9.2], rot: -90, solid: false,
      opts: { top: 'coat', topColor: '#7a4a5a', bottom: 'skirt', bottomColor: '#3a2a30', hair: 'bun', hairColor: '#151312', height: 1.55 },
      name: '神山의 아내 木曾乃', look: '新橋 출신이라는 세련된 부인. 산골 흙길에 굽 높은 신을 조심스레 디딘다.' },
    { id: 'pika', model: 'common:person', at: [5.3, 8.9], rot: 90, solid: false,
      opts: { top: 'jacket', topColor: '#2a2a2e', bottom: 'pants', bottomColor: '#2a2a2e', hair: 'curly', hairColor: '#151312', height: 1.84 },
      name: '화가 土居光一(ピカ一)', look: '거구의 화가. "東西東西" 하고 혼자 떠들며 트렁크를 깔고 앉았다.',
      actions: [{ label: '누가 불렀느냐고 묻는다', say: '"편지가 왔지. 一馬 선생 이름으로, 표까지 붙여서." 흔들어 보이는 봉투도 같은 ビュロオ 것, 표 번호 0417.' }] },
    { id: 'akiko', model: 'common:person', at: [4.7, 3.9], rot: 0, solid: false,
      opts: { top: 'coat', topColor: '#5a6a7a', bottom: 'skirt', bottomColor: '#3a4652', hair: 'bun', hairColor: '#151312', height: 1.58 },
      name: '宇津木秋子', look: '鎮守 돌계단 아래로 마중 나온 여류 작가. 和服에 草履. "あやか 씨도 함께 나왔는데, 저쪽 버스를 보더니 그만…" 하고 돌계단 위를 돌아본다.' },
  ],
  solution: '1120. 10시 뒤 N町을 떠나는 첫 F町行은 10:30, N村에는 12:20에 선다. 저택에서 1里 한 시간이니 11:20에 나서면 된다. 10:40은 N村을 떠나는 반대쪽 버스, 10:50은 9:00 편이다.',
  hints: [
    '정류장 표지의 시각표판과 주머니 속 전보를 보고, 下男에게 저택까지의 길을 물어보세요.',
    '巨勢는 N町에 10시에 닿습니다. N町을 떠나 N村에 서는 쪽(F町行) 버스 가운데 그 뒤의 첫 편, 그리고 저택에서 정류장까지의 걸음.',
    'N町에 10시에 닿은 뒤 처음 떠나는 F町行이 몇 시 편인지 시각표판에서 읽고, 그 편이 N村에 서는 시각을 구하세요. 저택에서 정류장까지의 거리와 걷는 속도로 걸리는 시간을 빼 나설 시각을 네 자리로 적으세요. 반대 방향 편과 아침 편은 지웁니다.',
  ],
  fragment: {
    title: '鎮守様 아래',
    text: '下男이 등짐을 지고 앞장섰다. 돌계단 위에서 あやか가 내려다보고 있었다. 一馬의 새 아내다. 그녀는 ピカ一를 보자 막대처럼 굳더니 「悪党！」 한마디를 던지고 숲으로 사라졌다. ピカ一는 웃기만 했다. 옛 연인이었다고 秋子가 귀띔했다. 1里 산길 끝에 흰 洋館이 나타났다. 내 방은 2층 북쪽, 창 너머로 폭포 소리가 쏟아지는 방이었다.',
  },
});
