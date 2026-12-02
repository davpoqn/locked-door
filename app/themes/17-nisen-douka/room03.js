// 〈2전 동화〉 방 3: 場末 下駄屋 1층 — 가게 土間·板の間·茶の間(몇 주 뒤, 늦은 오후 4시 20분) — お上さん의 말과 梯子段 옆 手拭い 못으로, 방금 2층에 다녀간 사람과 그가 간 곳을 수첩에 적고 올라간다(선택 2칸).
// 근거: design/puzzles/17-nisen-douka.md 「방 3」, design/themes/17-nisen-douka.md 「공간 3」, 원작 上(場末の貧弱な下駄屋)·中(ギシギシいう梯子段, 銭湯, 東京地図). 검사: tools/puzzles/17-nisen-douka/room03.py
// 2장부터 플레이어는 松村武. 板の間·茶の間의 높이(+0.45 m)는 엔진 바닥이 하나라 소품을 바닥에 두었다.
// 되돌아가기 자리(3장 ← 2장): 방 6의 해독 결과표(kaidoku)를 들고 오면 밤의 1층 — お上さん이 東京地図(chizu)를 빌려준다 → 방 7 결론.
G.registerRoom('17-nisen-douka', 3, {
  title: '게타 가게 1층',
  place: '下駄屋 아래층',
  intro: '봄, 場末의 초라한 下駄屋. 이 집 2층 六畳에 사는 나 松村는 床屋에서 막 돌아왔다.',
  view: 'fp', stand: [1.6, 4.75], face: 'n',
  size: [3.64, 5.46], height: 3.05, cut: 's',
  floor: '#7d6a52', floorStyle: 'boards', wall: '#b8a07a', walls: { s: '#8a6a4c' }, skirting: 0x6e5238,
  mood: 'day',
  ambience: ['crowd', 'clock'],
  lights: [
    { at: [1.82, 2.0, 5.0], color: '#f2e6cc', power: 0.9, range: 5, if: '!has:kaidoku' },
    { at: [1.82, 2.3, 2.73], color: '#ffd890', power: 1.1, range: 5, if: 'has:kaidoku' },
  ],
  start: [1.6, 4.75],
  startItems: ['zeni'],
  items: {
    zeni: { name: '내 잔돈', icon: '🪙', look: '床屋에서 받은 거스름돈. 묵직한 竜二銭 한 닢과 桐一銭 하나. 竜二銭은 明治 때 동전이라 요즘은 드물다.' },
    chizu: {
      name: '東京地図', model: 'tokyo-chizu',
      look: '<div class="paper">東京市全圖 ── 十五區\n麴町 神田 日本橋 京橋 芝 麻布 赤坂 四谷 牛込 小石川 本鄕 下谷 淺草 本所 深川\n神田區: 外神田 … 佐久間町 · <b>五軒町</b> · 末廣町 …\n牛込區: 神樂坂 · 矢來町 · 早稻田 …\n芝區: 芝浦 · 田町 …</div>접힌 자리가 찢어질 듯하다. 飯田橋에서 外濠線 市電을 타면 萬世橋, 거기서 걸어서 五軒町.',
    },
  },
  props: [
    { id: 'omote', model: 'getaya-omote', at: [1.82, 5.46], rot: 180, state: { night: 'has:kaidoku' }, name: '가게 앞 유리문', look: '유리 미닫이 네 짝. 길 건너 장지에 늦은 볕이 걸렸다.',
      looks: [{ if: 'has:kaidoku', text: '밤. 유리 너머로 縁日 가는 下駄 소리가 이어진다.' }] },
    { id: 'tana', model: 'geta-dana', at: [3.25, 4.55], rot: -90, name: '下駄 진열대', look: '鼻緒를 아직 안 끼운 白木 台와 다 된 日和下駄가 층층이.' },
    { model: 'kiri-geta', at: [0.7, 4.3], rot: 20, deco: true },
    { id: 'hanao', model: 'hanao-dai', at: [1.2, 3.2], rot: 180, name: '鼻緒 일감 상자', look: '송곳, 작은 칼, 나무망치. お上さん이 등을 梯子段 쪽으로 두고 앉아 일하는 자리다.' },
    { id: 'okami', model: 'common:person', at: [2.05, 3.05], rot: 200, solid: false,
      opts: { top: 'coat', topColor: '#5a4a3e', bottom: 'skirt', bottomColor: '#3a2e26', hair: 'long', hairColor: '#2a2420', height: 1.48 },
      name: 'お上さん',
      look: '나무망치로 鼻緒를 두드리다 고개를 든다. "お帰んなさい."',
      looks: [{ if: 'has:kaidoku', text: '長火鉢 곁에서 바느질을 하고 있다. "あら, 이 밤에 무슨 일이우."' }],
      actions: [
        { label: '2층 이야기를 묻는다', if: '!has:kaidoku',
          say: '"아까 누가 삐걱삐걱 올라갔다가 금방 내려와 나갔어요. 鼻緒 끼우느라 얼굴은 못 봤지만, 낯선 사람이면 내가 불러 세웠지요. 나는 오늘 2층에 안 올라갔어요."' },
        { label: '「東京地図はなかったかしら」', if: 'has:kaidoku&!got_chizu', give: 'chizu',
          say: '"地図? 長火鉢 위에 있수. 접은 데가 해졌으니 살살 펴요." 猫板 위의 지도를 건네준다.' },
      ] },
    { id: 'nagahibachi', model: 'chanoma-nagahibachi', at: [1.2, 1.1], rot: 0, state: { lit: 'has:kaidoku' }, name: '長火鉢', look: '茶の間의 느티 長火鉢. 鉄瓶이 조용히 김을 낸다. 猫板 위에 접힌 종이 한 장.' },
    { id: 'map', model: 'tokyo-chizu', at: [1.55, 1.12], y: 0.5, rot: 0, if: '!got_chizu', opts: { folded: true }, name: '접힌 종이', look: '여러 번 접은 큰 종이. 東京地図인 듯하다. 남의 것이니 함부로 펴 보지는 않는다.' },
    { id: 'clock', model: 'hashira-dokei', at: [3.64, 1.2], y: 0.1, rot: -90, if: '!has:kaidoku', opts: { time: [4, 20] }, name: '柱時計', look: '기둥의 태엽 괘종. 4시 20분. 째깍째깍.' },
    { id: 'clock2', model: 'hashira-dokei', at: [3.64, 1.2], y: 0.1, rot: -90, if: 'has:kaidoku', opts: { time: [8, 40] }, name: '柱時計', look: '8시 40분. 곧 아홉 시를 칠 것이다.' },
    { id: 'stairs', model: 'hashigo-dan', at: [2.6, 0.45], rot: 90, name: '梯子段',
      look: '2층 六畳으로 오르는 가파른 판 계단. 밟을 때마다 「ギシギシ」. 옆 기둥의 못 둘은 우리 둘이 手拭い를 거는 자리인데, 친구 쪽 못이 비었다. 늘 그 밑에 두던 비누 상자도 없다.',
      lock: {
        id: 'up', log: '방금 2층에 다녀간 사람은 친구였고, 지금은 銭湯에 가 있었다.', type: 'choice', labels: ['방금 2층에 다녀간 사람', '그 사람이 간 곳'],
        slotOptions: [['친구(私)', 'お上さん', '낯선 손님'], ['銭湯', '飯屋', '質屋']],
        answer: ['친구(私)', '銭湯'], maxTries: 3, button: '2층으로 올라간다',
        prompt: '올라가기 전에 수첩에 적어 둔다. 방금 <b>2층에 다녀간 사람</b>은 누구고, 지금 <b>어디</b>에 갔나?<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { model: 'teigaku-dentou', at: [1.82, 2.73], y: 2.43, rot: 0, state: { lit: 'has:kaidoku' }, deco: true },
  ],
  hints: [
    'お上さん에게 2층 이야기를 묻고, 梯子段을 자세히 보세요.',
    'お上さん의 말로 다녀간 사람을 둘 지우세요. 梯子段 옆 못에서 무엇이 함께 없어졌나요. 그것을 들고 가는 곳은 어디인가요.',
    'お上さん은 2층에 올라가지 않았고, 낯선 사람이면 불러 세웠다고 했습니다. 그 둘을 지우면 누가 남나요. 梯子段 옆 못에서 함께 없어진 手拭い와 비누 상자를 들고 갈 곳을 飯屋·質屋와 견주어 보세요.',
  ],
  fragment: {
    title: '삐걱이는 梯子段',
    text: '梯子段이 한 칸마다 「ギシギシ」 운다. 이 소리면 2층에서도 누가 올라오는지 다 안다. 六畳의 장지를 열자 늦은 볕이 다다미에 길게 누웠다. 내 一閑張 책상 위에, 아침엔 없던 동전 한 닢이 놓여 있다. 친구는 銭湯에 갔으니 한동안은 나 혼자다. 나는 下駄를 벗어 던지고 책상 앞에 무릎을 꿇었다.',
  },
});
