// 〈불연속〉 방 6: 母屋 多門의 書斎(7월 18일 저녁 5시 50분) — 탐정소설광 노정객의 물음: 두 방에 범인이 '보라고 둔 것'을 하나씩 고른다(선택 2칸, 결론 → 방 7).
// 근거: design/puzzles/18-furenzoku.md 「방 6」, design/themes/18-furenzoku.md 「방 6」, 원작 七(多門의 서가, 「同じ人間なら……」), 十二(書斎에서 諸井의 주사), 十·十一(諸井가 본 밀회 쪽지), 十二·十七(思わせぶりな何か). 검사: tools/puzzles/18-furenzoku/room06.py
// 수위: 諸井는 간호부 증인으로만 둔다. 쪽지의 첫 줄(멸칭)은 말하지 않는다.
G.registerRoom('18-furenzoku', 6, {
  title: '안채 서재',
  place: '多門의 서재',
  intro: '公職追放으로 물러난 노정객 多門이 탐정소설 더미 사이에서 바둑판을 마주하고 있다. 곧 王仁의 출관이다.',
  view: 'fp', stand: [2.4, 2.9], face: 'n',
  size: [3.64, 3.64], height: 2.6, cut: 's',
  floor: '#bba56b', floorStyle: 'tile', floorTile: 0.91, wall: '#b39874', skirting: 0x6d4b30,
  mood: 'dusk',
  ambience: ['clock', 'insects'],
  lights: [
    { at: [3.0, 1.2, 2.2], color: '#f2c27a', power: 0.7, range: 3 },
    { at: [1.8, 2.2, 1.8], color: '#ffe6b8', power: 0.5, range: 4 },
  ],
  start: [2.4, 2.9],
  props: [
    ...[0.455, 1.365, 2.275, 3.185].flatMap((x) => [0.91, 2.73].map((z) => ({ model: 'tatami-mat', at: [x, z], rot: 0, solid: false, deco: true }))),
    { id: 'toko', model: 'tokonoma', at: [0.91, 0], rot: 0, name: '床の間와 八大山人 小品', look: '床の間에 흰자위로 위를 노려보는 물고기 한 마리의 수묵. 北京에서 샀다는 八大山人 小品이다.' },
    { model: 'hachidai-scroll', at: [0.91, 0.1], rot: 0, deco: true },
    { id: 'books1', model: 'tamon-bookcase', at: [0.25, 1.6], rot: 90, name: '유리문 서가', look: '「巌窟王」 「噫無情」 「鉄仮面」, 「僧正殺人事件」 「グリーン家殺人事件」. 맨 앞줄은 「クリスチイ」.',
      actions: [{ label: '원서 칸을 훑어본다', say: '「CROFTS」 「THE RED REDMAYNES」 「ZIGOMAR」 「R. A. FREEMAN」. 多門: "범인은 언제나 제일 덜 의심받는 자리에 앉아 있지."' }] },
    { model: 'tamon-bookcase', at: [0.25, 2.9], rot: 90, deco: true },
    { id: 'desk', model: 'writing-desk', at: [3.0, 2.2], rot: -90, name: '多門의 책상', look: '정리된 서류철과 돋보기, 주사 상자.' },
    { model: 'oil-lamp', at: [3.1, 1.9], y: 0.74, rot: 0, opts: { lit: true }, deco: true },
    { id: 'kinko', model: 'kinko', at: [3.3, 0.45], rot: 0, name: '금고', look: '짙은 녹흑색 철판에 금선. 다이얼이 굳게 잠겨 있다.' },
    { id: 'goban', model: 'go-ban', at: [1.6, 2.1], rot: 0, name: '碁盤', look: '두다 만 판. 흑이 한 귀를 크게 내주고 가운데를 잡았다.' },
    { model: 'fusuma-pair', at: [1.82, 3.64], rot: 180, deco: true },
    { id: 'moroi', model: 'common:person', at: [3.0, 3.1], rot: 180, solid: false,
      opts: { top: 'coat', topColor: '#e8e6dc', bottom: 'skirt', bottomColor: '#e8e6dc', hair: 'bun', hairColor: '#151312', height: 1.65 },
      name: '간호부 諸井琴路', look: '마을 의원의 간호부. 비타민 주사를 놓으러 왔다. 차가운 눈으로 남의 일을 잘 안다.',
      actions: [{ label: '千草 이야기를 묻는다', say: '"千草さん이 아까 쪽지를 보여 주며 자랑하던걸요. 「本日、六時半より七時ごろ、三輪神社裏。」 보낸 남자 이름도 봤어요." 諸井는 이름은 말하지 않고 웃기만 한다.' }] },
    { id: 'tamon', model: 'common:person', at: [1.6, 1.3], rot: 0, solid: false,
      opts: { top: 'coat', topColor: '#3a3430', bottom: 'pants', bottomColor: '#2a2420', hair: 'short', hairColor: '#c8c4bc', glasses: true, height: 1.62 },
      name: '歌川多門', look: '이 집 당주. 탐정소설광. 바둑돌을 손끝에서 굴린다.',
      actions: [
        { label: '두 사건을 이야기한다', say: '"王仁의 방에도 珠緒의 방에도, 쓰지도 않을 것이 놓여 있었다지. 탐정소설이라면 그걸 「思わせぶり」라 하네. 같은 인간이라면……" 多門은 말을 삼킨다.' },
        { label: '千草 이야기를 묻는다', say: '"아침에 냄비 얘길 듣더니 千草가 「どうも、変ね」 하더군. 뭘 봤는지 물어도 웃기만 하고."' },
      ],
      lock: {
        id: 'kazari', log: '범인은 王仁 방에 방울을, 珠緒 방에 흰 가루를 보란 듯 놓아 두었다. 秋子가 제 손으로 두었다는 것들은 뺐다.', type: 'choice', labels: ['王仁 방에', '珠緒 방에'],
        slotOptions: [['방울', '라이터', '꽁초', '모기향 그릇'], ['흰 가루', '아이롱 코드', '꺼진 스탠드']],
        answer: ['방울', '흰 가루'], maxTries: 3, button: '多門에게 답한다',
        prompt: '多門: "두 방에 범인이 <b>보라고 놓아 둔 것</b>을 하나씩 대 보게. 秋子가 제 손으로 두었다고 한 것은 빼고."<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
  ],
  solution: '방울, 흰 가루. 라이터와 꽁초는 秋子가 두었고, 모기향은 그 손님이 원래 안 피웠다. 코드는 흉기, 스탠드는 끈 것이다. 남는 둘은 쓰이지도 않았는데 눈에 띄게 놓여 있었다.',
  hints: [
    '多門의 말을 듣고, 방 3과 방 5에서 본 것과 사람들이 한 말을 떠올려 보세요.',
    '王仁 방: 秋子가 일부러 두고 왔다고 한 것, 원래 쓰지 않던 것. 珠緒 방: 범행에 쓰인 것, 놓은 게 아니라 끈 것을 빼 보세요.',
    '두 방에 놓인 물건 가운데 범행에 쓰인 것, 놓은 사람이 밝혀진 것, 원래 쓰지 않던 것을 하나씩 지우세요. 쓰이지도 않았는데 눈에 띄게 놓인 물건이 각 방에 하나씩 남습니다.',
  ],
  fragment: {
    title: '同じ人間なら',
    text: '"같은 인간이라면……" 多門은 끝내 말을 맺지 않았다. 6시 6분, 神山의 Movado에 맞춰 大八車가 관을 싣고 화장터로 떠났다. 돌아오는 길, 맨 먼저 저택에 닿은 것은 ピカ一였다. 千草는 끝내 돌아오지 않았다. 이튿날 아침, 우리는 三輪神社 쪽으로 그녀를 찾으러 나섰다.',
  },
});
