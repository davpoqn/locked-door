// 〈2전 동화〉 방 3: 場末 下駄屋 1층 — 가게 土間·板の間·茶の間(몇 주 뒤, 늦은 오후 4시 20분) — お上さん의 말과 梯子段 옆 手拭い 못으로, 방금 2층에 다녀간 사람과 그가 간 곳을 수첩에 적고 올라간다(선택 2칸).
// 근거: design/puzzles/17-nisen-douka.md 「방 3」, design/themes/17-nisen-douka.md 「공간 3」, 원작 上(場末の貧弱な下駄屋)·中(ギシギシいう梯子段, 銭湯, 東京地図). 검사: tools/puzzles/17-nisen-douka/room03.py
// 2장부터 플레이어는 松村武. 板の間·茶の間의 높이(+0.45 m)는 엔진 바닥이 하나라 소품을 바닥에 두었다. 한국어판: 私 = '친구', お上さん = '안주인'.
// 되돌아가기 자리(3장 ← 2장): 방 6의 해독 결과표(kaidoku)를 들고 오면 밤의 1층 — お上さん이 東京地図(chizu)를 빌려준다 → 방 7 결론.
G.registerRoom('17-nisen-douka', 3, {
  title: '게다 가게 1층',
  place: '게다 가게 아래층',
  intro: '봄, 변두리의 초라한 게다 가게. 이 집 2층 다다미 여섯 장 방에 사는 나 마쓰무라는 이발소에서 막 돌아왔다.',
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
    zeni: { name: '내 잔돈', icon: '🪙', look: '이발소에서 받은 거스름돈. 묵직한 용 2전 한 닢과 오동 1전 하나. 용 2전은 메이지 때 동전이라 요즘은 드물다.' },
    chizu: {
      name: '도쿄 지도', model: 'tokyo-chizu',
      look: '<div class="paper">도쿄시 전도 ── 15구\n고지마치 간다 니혼바시 교바시 시바 아자부 아카사카 요쓰야 우시고메 고이시카와 혼고 시타야 아사쿠사 혼조 후카가와\n간다구: 소토칸다 … 사쿠마초 · <b>고켄초</b> · 스에히로초 …\n우시고메구: 가구라자카 · 야라이초 · 와세다 …\n시바구: 시바우라 · 다마치 …</div>접힌 자리가 찢어질 듯하다. 이이다바시에서 소토보리선 시내 전차를 타면 만세이바시, 거기서 걸어서 고켄초.',
    },
  },
  props: [
    { id: 'omote', model: 'getaya-omote', at: [1.82, 5.46], rot: 180, state: { night: 'has:kaidoku' }, name: '가게 앞 유리문', look: '유리 미닫이 네 짝.',
      looks: [{ if: '!has:kaidoku', text: '길 건너 장지문에 늦은 볕이 걸렸다.' }, { if: 'has:kaidoku', text: '밤. 유리 너머로 잿날 장에 가는 게다 소리가 이어진다.' }] },
    { id: 'tana', model: 'geta-dana', at: [3.25, 4.55], rot: -90, name: '게다 진열대', look: '끈을 아직 안 끼운 흰 나무 굽과 다 된 낮은 굽 게다가 층층이.' },
    { model: 'kiri-geta', at: [0.7, 4.3], rot: 20, deco: true },
    { id: 'hanao', model: 'hanao-dai', at: [1.2, 3.2], rot: 180, name: '게다 끈 일감 상자', look: '송곳, 작은 칼, 나무망치. 안주인이 등을 사다리 계단 쪽으로 두고 앉아 일하는 자리다.' },
    { id: 'okami', model: 'common:person', at: [2.05, 3.05], rot: 200, solid: false,
      opts: { top: 'coat', topColor: '#5a4a3e', bottom: 'skirt', bottomColor: '#3a2e26', hair: 'long', hairColor: '#2a2420', height: 1.48 },
      name: '안주인',
      look: '이 집 게다 가게 안주인.',
      looks: [{ if: '!has:kaidoku', text: '나무망치로 게다 끈을 두드리다 고개를 든다. "이제 오우?"' }, { if: 'has:kaidoku', text: '긴 화로 곁에서 바느질을 하고 있다. "어머, 이 밤에 무슨 일이우."' }],
      actions: [
        { label: '2층 이야기를 묻는다', if: '!has:kaidoku',
          say: '안주인이 망치를 내려놓는다. “삐걱삐걱 올라갔다가 금방 나가더군요. 끈을 끼우느라 얼굴은 못 봤수. 낯선 손님은 내가 세우지요. 난 위에 안 갔고요.”' },
        { label: '"도쿄 지도 없던가요?"', if: 'has:kaidoku&!got_chizu', give: 'chizu',
          say: '"지도? 긴 화로 위에 있수. 접은 데가 해졌으니 살살 펴요." 화로 귀퉁이 판 위의 지도를 건네준다.' },
      ] },
    { id: 'nagahibachi', model: 'chanoma-nagahibachi', at: [1.2, 1.1], rot: 0, state: { lit: 'has:kaidoku' }, name: '긴 화로', look: '안방의 느티나무 긴 화로. 쇠 주전자가 조용히 김을 낸다. 귀퉁이 판 위에 접힌 종이 한 장.' },
    { id: 'map', model: 'tokyo-chizu', at: [1.55, 1.12], y: 0.5, rot: 0, if: '!got_chizu', opts: { folded: true }, name: '접힌 종이', look: '여러 번 접은 큰 종이. 도쿄 지도인 듯하다. 남의 것이니 함부로 펴 보지는 않는다.' },
    { id: 'clock', model: 'hashira-dokei', at: [3.64, 1.2], y: 0.1, rot: -90, if: '!has:kaidoku', opts: { time: [4, 20] }, name: '기둥시계', look: '기둥의 태엽 괘종. 4시 20분. 째깍째깍.' },
    { id: 'clock2', model: 'hashira-dokei', at: [3.64, 1.2], y: 0.1, rot: -90, if: 'has:kaidoku', opts: { time: [8, 40] }, name: '기둥시계', look: '8시 40분. 곧 아홉 시를 칠 것이다.' },
    { id: 'stairs', model: 'hashigo-dan', at: [2.6, 0.45], rot: 90, name: '사다리 계단',
      look: '2층 방으로 오르는 가파른 판 계단. 밟을 때마다 삐걱삐걱. 옆 기둥의 못 둘은 우리 둘이 수건을 거는 자리인데, 친구 쪽 못이 비었다. 늘 그 밑에 두던 비누 상자도 없다.',
      lock: {
        id: 'up', need: { observe: { at: 'okami', action: 0 }, say: '내가 돌아오기 전에 누가 다녀갔는지 안주인에게 위층 이야기를 물어보자.' }, log: '낯선 이를 부르지 않은 안주인, 비어 있는 친구 쪽 못과 사라진 비누 상자. 친구는 방에 들렀다가 목욕탕에 간 듯하다.', type: 'choice', labels: ['방금 2층에 다녀간 사람', '그 사람이 간 곳'],
        slotOptions: [['친구', '안주인', '낯선 손님'], ['목욕탕', '밥집', '전당포']],
        answer: ['친구', '목욕탕'], maxTries: 3, button: '2층으로 올라간다',
        prompt: '누가 먼저 셋방에 들렀을까? 안주인이 들은 소리와 계단 곁에 없는 물건으로 짚어 보자. 지금은 어디에 있을까?',
      } },
    { model: 'teigaku-dentou', at: [1.82, 2.73], y: 2.43, rot: 0, state: { lit: 'has:kaidoku' }, deco: true },
  ],
  hints: [
    '안주인에게 2층 이야기를 묻고, 사다리 계단을 자세히 보세요.',
    '안주인의 말로 다녀간 사람을 둘 지우세요. 계단 옆 못에서 무엇이 함께 없어졌나요. 그것을 들고 가는 곳은 어디인가요.',
    '안주인은 2층에 올라가지 않았고, 낯선 사람이면 불러 세웠다고 했습니다. 그 둘을 지우면 누가 남나요. 계단 옆 못에서 함께 없어진 수건과 비누 상자를 들고 갈 곳을 밥집·전당포와 견주어 보세요.',
  ],
  fragment: {
    brief: '이제 나는 셋방에 사는 마쓰무라다. 계단에는 소리가 나고 친구의 수건은 없다. 얼마간 방을 혼자 쓰겠다.',
    title: '삐걱이는 계단',
    text: '사다리 계단이 한 칸마다 삐걱삐걱 운다. 이 소리면 2층에서도 누가 올라오는지 다 안다. 방의 장지문을 열자 늦은 볕이 다다미에 길게 누웠다. 내 옻칠한 종이 책상 위에, 아침엔 없던 동전 한 닢이 놓여 있다. 친구는 목욕탕에 갔으니 한동안은 나 혼자다. 나는 게다를 벗어 던지고 책상 앞에 무릎을 꿇었다.',
  },
});
