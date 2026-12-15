// 〈장례 기관차〉 방 10: 十方舎 안방과 뒤 작업장(1934년 3월 18일 새벽 5시 50분) — 便箋의 눌린 연필 자국을 문질러 딸이 간 곳을 맞힌다(선택 1칸).
// 근거: design/puzzles/15-tomurai.md 「방 10」, design/themes/15-tomurai.md 「방 10」, 원작 L(편지와 맺음)·I·J. 검사: tools/puzzles/15-tomurai/room10.py
// 원작은 陸橋 → 十方舎 순이지만 카탈로그 순서에 맞춰 자동차로 十方舎에 먼저 온다(설계서 「원작에서 바꾼 점」). 아버지는 덮인 관으로만, 송곳은 종이 위에 거둔 것만(수위).
// 여기서 얻는 문지른 便箋(rubbing)은 방 0 노인의 가슴께(5장 되돌아가기)를 연다.
G.registerRoom('15-tomurai', 10, {
  title: '장의사 안방',
  place: '짓포샤 안방',
  intro: '새벽 5시 50분, 짓포샤 장지 너머 안방. 전구가 밤새 켜진 채이고, 먼저 들어간 순사가 작업장의 관에 흰 천을 덮었다.',
  view: 'fp', stand: [1.82, 4.7], face: 'n', eye: 2.05,
  size: [3.64, 5.46], height: 2.8, cut: 's',
  floor: '#5e5242', floorTile: 0.5, floorStyle: 'earth', wall: '#b8ab90', skirting: 0x3b2c20,
  mood: 'lamp',
  ambience: ['hum', 'clock'],
  lights: [{ at: [1.82, 2.2, 4.1], color: '#ffe0a6', power: 0.9, range: 4 }, { at: [1.82, 2.3, 1.3], color: '#ffe0a6', power: 0.8, range: 4 }],
  start: [1.82, 4.7],
  items: {
    sheet: { name: '편지지 맨 윗장', model: 'toyo-letter', look: '붉은 괘선 편지지 묶음의 맨 윗장. 비어 있지만 비스듬히 비추면 앞 장의 연필 자국이 눌려 있다.' },
    pencil: { name: '몽당 연필', icon: '✏', look: '앉은뱅이책상에 굴러다니던 몽당 연필. 심이 뭉툭하다.' },
    rubbing: {
      name: '문지른 편지지', model: 'toyo-letter',
      look: '<div class="paper">(연필로 옅게 문지르자 하얗게 떠오른 자국)\n… “어머니가 계신 곳으로” …\n… “부디 그 화환을, 가엾은 저를 위해 기차에 달아 주세요.” …\n‘3월 17일 밤’　‘짓포샤의 도요가’\n(받는 이는 첫머리에 ‘오사센’. 나머지는 흐려 읽히지 않는다)</div>',
    },
    lastwreath: { name: '급히 만든 화환', model: 'wreath-small', opts: { last: true }, look: '테이프가 느슨한 작은 화환. 흰 조화 사이에 분홍 카네이션이 섞였다. 어제 온실에서 사 온 꽃이다.' },
  },
  combos: [{ a: 'sheet', b: 'pencil', result: 'rubbing', text: '<p>연필을 눕혀 편지지를 옅게 문질렀다. 앞 장에 꾹꾹 눌러 쓴 글자가 하얗게 떠오른다.</p>' }],
  props: [
    { model: 'tatami-room', at: [1.82, 4.095], rot: 0, solid: false, deco: true },
    { model: 'shoji-door', at: [1.365, 5.46], rot: 180, opts: { gap: 0.12, lit: true }, deco: true },
    { id: 'seat', model: 'toyo-seat', at: [1.4, 5.05], y: 0.45, rot: 0, name: '장지 곁의 빈자리',
      look: '장지 틈 바로 안쪽의 방석. 낮게 앉아 틈으로 가게와 골목을 내다보던 자리다. 비어 있다.' },
    { id: 'desk', model: 'low-desk', at: [0.55, 3.4], y: 0.45, rot: 90, name: '앉은뱅이책상',
      look: '붉은 괘선 편지지 묶음, 몽당 연필, 구겨 버린 종이 셋, 남은 흰 조화 몇 송이. 맨 윗장이 뜯겨 나갔다.',
      actions: [
        { label: '편지지 맨 윗장을 집는다', if: '!got_sheet', give: 'sheet', say: '맨 윗장을 집어 들었다. 불빛에 비스듬히 비추니 앞 장에 쓴 연필 자국이 눌려 있다.' },
        { label: '몽당 연필을 집는다', if: '!got_pencil', give: 'pencil', say: '몽당 연필을 집었다.' },
      ] },
    { id: 'songs', model: 'song-book', at: [0.5, 3.6], y: 0.78, rot: 90, name: '노래책', look: '귀퉁이가 닳은 싸구려 노래책. 차례에 ‘카추샤의 노래’ ‘침종’. 한 달 전부터 아이처럼 부르던 노래다.' },
    { id: 'hibachi', model: 'hibachi', at: [2.6, 3.8], y: 0.45, rot: 0, name: '화로', look: '재가 식었다. 밤사이 아무도 숯을 넣지 않았다.' },
    { id: 'butsudan', model: 'butsudan', at: [3.25, 2.98], y: 0.45, rot: 180, name: '불단',
      look: '검은 위패 하나와 붓순나무 가지. 위패 뒤에 ‘쇼와 6년 10월’. 3년 전 가을비 오는 밤, 이 집 안주인이 맨발로 뛰쳐나갔다.' },
    { id: 'wreath', model: 'wreath-small', at: [2.6, 5.0], y: 0.45, rot: 0, opts: { last: true }, take: 'lastwreath', name: '급히 만든 화환', look: '장지 곁에 놓인 작은 화환. 테이프가 느슨하고 분홍 카네이션이 섞였다.' },
    { model: 'hanging-bulb', at: [1.82, 4.1], y: 2.25, rot: 0, opts: { lit: true }, deco: true },
    { model: 'hanging-bulb', at: [1.82, 1.3], y: 2.4, rot: 0, opts: { lit: true, shade: true }, deco: true },
    { id: 'coffin', model: 'coffin-unfinished', at: [1.9, 1.3], rot: 0, opts: { cloth: true }, name: '만들다 만 관', look: '흰 천이 평평하게 덮였다. 순사가 고개를 젓는다. 보지 않는 것이 좋다.' },
    { model: 'coffin-boards', at: [0.4, 1.2], rot: 90, deco: true },
    { id: 'kiri', model: 'yotsume-kiri', at: [2.0, 2.15], rot: 20, name: '네모 송곳', look: '관 판자에 구멍을 내는 큰 송곳. 순사가 종이 위에 거둬 두었다.' },
    { id: 'wrap', model: 'flower-bundle', at: [3.0, 2.3], rot: 60, name: '빈 꽃 포장지', look: '신문지 고깔과 짚 끈, 종이표 ‘농잠학교’. 어젯밤 사 온 꽃은 다 화환에 들어갔다.' },
    { id: 'junsa', model: 'common:person', at: [2.9, 1.9], rot: 0, solid: false,
      opts: { top: 'coat', topColor: '#24283a', bottom: 'pants', bottomColor: '#24283a', hat: 'kepi', hatColor: '#1e2230', height: 1.72 },
      name: 'H서 순사',
      look: '"보지 마십시오, 조역님. 아버지는 이미 식었습니다. 딸은 없습니다. 2~3년 집 밖에 나간 적이 없다는 사람이."',
      lock: {
        id: 'where', log: '편지지의 눌린 연필 자국을 문질러 읽었다. 간 곳은 육교 밑이다.', type: 'choice', labels: ['간 곳'],
        slotOptions: [['육교 밑', '공동묘지', 'H역 홈']],
        answer: ['육교 밑'], maxTries: 2, button: '간 곳을 말한다',
        prompt: '딸은 <b>어디로</b> 갔는가. 기관고에서 본 사고 기록부의 3년 전 줄을 떠올린다.<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
  ],
  solution: '육교 밑. 화환을 기차에 달아 달라는 것은 기차에 치이겠다는 뜻이라 묘지가 아니다. “어머니가 계신 곳”은 어머니가 444호에 치인 곳, 기록부의 ‘H역 서쪽 육교 밑 부인(마흔 살쯤)’이다. 역 홈은 어머니와 이어지지 않는다.',
  hints: [
    '앉은뱅이책상에서 편지지 맨 윗장과 몽당 연필을 집어 가방에서 맞대 보세요. 불단의 위패 뒤도 보세요.',
    '문지른 자국의 두 문장을 따로 읽으세요. 화환을 "기차에" 달아 달라는 것은 444호가 누군가를 칠 때마다 하던 일입니다. 어머니가 있는 곳은 두 군데로 읽힙니다. 사고 기록부의 ‘쇼와 6년 가을’ 줄을 떠올리세요.',
    '편지지 문지른 자국의 두 문장을 따로 읽고, 화환을 기차에 달아 달라는 부탁이 444호가 무엇을 칠 때마다 하던 일인지 보세요. 어머니가 있는 곳을 두 군데로 읽어 보고 기록부의 ‘쇼와 6년 가을’ 줄로 어느 쪽인지 가리세요.',
  ],
  fragment: {
    title: '기적 소리',
    text: '가타야마는 뒷골목을 달린다. 기관고 담을 끼고 돌면 H역이다. 444호는 5시 30분에 들어왔다. 멀리 입환 기관차의 기적이 짧게 운다. 6시 5분, 역사 대합실 유리문을 민다.',
  },
});
