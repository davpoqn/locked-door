// 〈흑사관〉 방 1: 앞뜰과 분수 — 검시 카드의 상처 도해(잎 수)를 앞뜰의 관 무늬와 맞대어 현관 위 降矢木 문장을 찾는다(선택형 2칸).
// 3장 되돌아오기: 방 8의 창유리 메모(mistnote)를 들고 오면 踏み石에 진흙 套靴 자국이 보이고, 그 짙기대로 다섯 번 밟아 무지개($rainbow). 자물쇠 대신 踏み石 행동의 차례로 푼다(틀리면 처음부터).
// 근거: design/puzzles/13-kokushikan.md 「방 1」, design/themes/13-kokushikan.md 「방 1」(30×26 m를 18×14 m로 잘라 냄), 원작 一-一·五-二·六-一.
// 검사: tools/puzzles/13-kokushikan/room01.py
G.registerRoom('13-kokushikan', 1, {
  title: '앞뜰과 분수',
  place: '흑사관 앞뜰',
  intro: '1932년 1월 28일 아침, 흑사관. 어젯밤 숨진 바이올린 연주자 단네베르크 부인의 몸에서 푸른빛이 났다고 한다.',
  size: [18, 14], height: 6, outdoor: true, view: 'top',
  floor: '#5e5346', floorTile: 1.2, floorStyle: 'earth',
  mood: 'day',
  ambience: ['wind', 'bell'],
  start: [13.8, 12.2],
  startItems: ['kenshi'],
  buildings: [
    { rect: [0, 0, 18, 2.4], h: 9.9, roof: 'gable', roofH: 4.2, axis: 'x', wall: '#3e3d3b', roofColor: '#3a3c40', plinth: '#57534d', trim: '#57534d', chimneys: [[2.5, 1.0], [15.5, 1.0]] },
    { rect: [6.4, 2.4, 11.6, 3.8], h: 9.9, roof: 'hip', roofH: 3.0, wall: '#b98a7a', roofColor: '#3a3c40', plinth: '#8a6a5e', trim: '#cbbba5' },
  ],
  items: {
    kenshi: {
      name: '검시 카드(구마시로)', icon: '📋',
      look: `<div class="paper"><b>그레테 단네베르크</b> — 1월 28일 새벽 5시 반, 열지 않는 방 침대 위에서 발견. 사후 여덟 시간쯤.
· 발견 때 몸 위 한 치 높이에 푸르스름한 빛. 창을 열자 거의 보이지 않았다.
· 오른쪽 관자놀이에 화상 같은 무늬. 지름 한 치의 고리, 둘레에 짧은 선이 고르게 돋아 있다.

<b>도해</b>: 고리의 오른쪽 위 4분의 1만 또렷하다. 거기 짧은 선이 7개, 간격이 모두 같다. 나머지는 부어올라 흐릿하다.</div>`,
    },
  },
  props: [
    // ── 본관 정면 ──
    { id: 'genkan', model: 'chapel-great-door', at: [4.0, 2.4], rot: 0, name: '현관 큰 문',
      look: '예배당 왼편의 오크 큰 문. 두드리는 쇠고리가 달렸다. 문 위 돌에 후리야기 가문 문장이 새겨져 있다. 올리브 잎을 엮은 둥근 관이 ‘FRCO’ 네 글자를 감싼다. 잎을 세어 보면 스물여덟 장, 간격이 고르다.' },
    { model: 'twin-shutter-window', at: [1.6, 2.4], rot: 0, deco: true },
    { model: 'twin-shutter-window', at: [14.4, 2.4], rot: 0, deco: true },
    { model: 'twin-shutter-window', at: [16.6, 2.4], rot: 0, deco: true },
    { id: 'rose', model: 'zodiac-rose-window', at: [9.0, 3.8], y: 6.9, rot: 0, name: '황도 12궁 장미창(바깥)',
      look: '예배당 정면 높이 걸린 황도 12궁 스테인드글라스. 열두 칸이 둥글게 돌아간다. 관은 없고, 가운데 칸이 이상하게도 양자리가 아니다.' },

    // ── 앞뜰 ──
    { id: 'fountain', model: 'surprise-fountain', at: [9.0, 8.6], rot: 0, scale: 0.75, state: { prints: 'has:mistnote', mist: '$rainbow' }, name: '깜짝 분수',
      look: '다듬은 산울타리 앞의 장난 분수. 꼭대기에 황동 군상, 수반 사방에 디딤돌이 하나씩 있다. 밟은 쪽 상의 머리 위로 물줄기가 열 초쯤 솟는다. 수반 둘레 띠에는 월계수 관이 둘러 새겨졌다. 잎은 스물넷.',
      looks: [
        { if: 'has:mistnote', text: '1월 30일 오후, 해가 나고 바람 한 점 없다. 디딤돌마다 서리 녹은 진흙 덧신 자국이 남았다. 북쪽 돌에만 자국이 둘 겹쳤는데, 아래 것이 다섯 자국 가운데 가장 짙고 위 것이 가장 옅다. 남쪽 돌은 짙고, 동쪽은 그보다 옅고, 서쪽은 더 옅다. 진흙은 길에서 묻혀 와 밟을 때마다 덜어진다. 자국 길이는 27 cm 남짓.' },
        { if: '$rainbow', text: '다섯 번째로 북쪽 돌을 밟자 물보라가 한쪽으로 기울어 본관 2층으로 흘렀다. 무풍인데도. 무구실 창살 위에 무지개가 걸렸다.' },
      ],
      actions: [
        { label: '북쪽(본관 쪽) 디딤돌을 밟는다', if: '!has:mistnote', say: '쉿, 하는 기묘한 소리와 함께 북쪽 상의 머리 위로 물줄기가 솟았다. 열 초쯤 뒤 가라앉는다.' },
        { label: '남쪽 디딤돌을 밟는다', if: '!has:mistnote', say: '남쪽 상 위로 물줄기. 탄환 같은 물방울이 외투 자락에 튀었다.' },
        { label: '동쪽 디딤돌을 밟는다', if: '!has:mistnote', say: '동쪽 상 위로 물줄기가 솟고, 물보라가 잠시 허공에 머문다.' },
        { label: '서쪽 디딤돌을 밟는다', if: '!has:mistnote', say: '서쪽 상 위로 물줄기. 어디를 밟든 열 초면 그친다.' },
        // ── 3장 되돌아오기: 진흙 套靴 자국의 차례대로 다섯 번(북·남·동·서·북). 틀리면 물보라가 흩어져 처음부터 ──
        { label: '북쪽(본관 쪽) 디딤돌을 밟는다', if: 'has:mistnote&!p1&!p2&!p3&!p4', set: 'p1', say: '북쪽 상 위로 물줄기. 진흙 자국 위에 발을 얹었다.' },
        { label: '북쪽(본관 쪽) 디딤돌을 밟는다', if: 'has:mistnote&p4', unset: 'p4', set: '$rainbow', say: '다섯 번째 발에 남은 물보라가 한쪽으로 기울어 본관 2층으로 흘렀다. 무구실 창살 위에 무지개가 걸렸다. 27 cm 덧신 — 구마시로 말로는 이 집에서 그만한 발은 거구의 첼리스트 레베즈뿐이다.' },
        { label: '북쪽(본관 쪽) 디딤돌을 밟는다', if: 'has:mistnote&p1|has:mistnote&p2|has:mistnote&p3', unset: 'p1,p2,p3', say: '물보라가 엉켜 흩어졌다. 처음부터 다시.' },
        { label: '남쪽 디딤돌을 밟는다', if: 'has:mistnote&p1', unset: 'p1', set: 'p2', say: '맞은편 남쪽 상 위로 물줄기. 앞의 물보라가 아직 공중에 떠 있다.' },
        { label: '남쪽 디딤돌을 밟는다', if: 'has:mistnote&!p1', unset: 'p2,p3,p4', say: '물보라가 엉켜 흩어졌다. 처음부터 다시.' },
        { label: '동쪽 디딤돌을 밟는다', if: 'has:mistnote&p2', unset: 'p2', set: 'p3', say: '동쪽 상 위로 물줄기. 물보라의 높이가 갈고리처럼 휘어 남는다.' },
        { label: '동쪽 디딤돌을 밟는다', if: 'has:mistnote&!p2', unset: 'p1,p3,p4', say: '물보라가 엉켜 흩어졌다. 처음부터 다시.' },
        { label: '서쪽 디딤돌을 밟는다', if: 'has:mistnote&p3', unset: 'p3', set: 'p4', say: '서쪽 상 위로 물줄기. 네 줄기의 물보라가 물음표 모양으로 허공에 걸렸다.' },
        { label: '서쪽 디딤돌을 밟는다', if: 'has:mistnote&!p3', unset: 'p1,p2,p4', say: '물보라가 엉켜 흩어졌다. 처음부터 다시.' },
      ] },
    { id: 'gate', model: 'thistle-vine-gate', at: [9.0, 14.0], rot: 180, name: '정문 철문',
      look: '성벽 망루 아래의 단철문. 엉겅퀴와 포도 잎 덩굴이 문살을 덮었다. 둥근 관 같은 장식은 없다. 지나온 자동차 길 끝에 경찰 자동차가 서 있다.' },
    { id: 'bark', model: 'bark-house', at: [2.4, 6.0], rot: 30, name: '나무껍질 정자',
      look: '본관 서쪽 끝 가까이, 남오미자 덩굴 울타리에 둘러싸인 나무껍질 정자. 안쪽 틀에 독일어 시구가 새겨져 있다. ‘Dann, Nebel-loh-guckten’ — 그때 안개는 빛나며 들어왔다.',
      looks: [{ if: 'has:mistnote', text: '정자 안 걸상에 아직 온기가 남은 무릎 담요와 여자 가죽 장갑 한 짝. 구마시로: "노부코 씨 것이오. 2시 40분쯤엔 여기 혼자 있었다더군." 남오미자 덩굴 틈으로 2층 무구실 창이 겨우 보인다.' }] },
    { id: 'kumashiro', model: 'common:person', at: [5.4, 4.4], rot: 200,
      opts: { top: 'coat', topColor: '#2c2c30', bottom: 'pants', bottomColor: '#26262a', hat: 'bowler', hatColor: '#1e1e22', height: 1.72 },
      name: '구마시로 수사국장',
      look: '연필 꽁무니의 고무를 씹으며 현관 앞에 서 있다. "관자놀이의 그 무늬 말이오. 이 집 어딘가에 같은 게 새겨져 있다는 소문이 돌아서 말이지."',
      lock: {
        id: 'crest', log: '현관 큰 문 위 후리야기 집안 문장이다. 올리브관을 한 바퀴 돌며 잎을 세니 도해처럼 28장이다.', type: 'choice', labels: ['같은 무늬가 새겨진 곳', '잎 수'], button: '수첩에 적는다',
        slotOptions: [['정문 철문', '분수 수반', '현관 큰 문 위', '나무껍질 정자', '장미창'], ['12', '24', '28', '32']],
        answer: ['현관 큰 문 위', '28'], maxTries: 3,
        prompt: '구마시로가 검시 카드를 두드린다. “관자놀이에 찍힌 관을 찾아보시오. 어디에 있소? 잎 수도 일치하오?”',
      } },
    {model:'chapel-plinth',at:[9,3.8],deco:true,solid:false},
  ],
  solution: '현관 큰 문 위 / 28. 4분의 1에 7개이니 한 바퀴 28. 현관 위 돌의 올리브관이 28잎으로 FRCO를 감쌉니다. 분수 띠는 월계수 24잎, 장미창은 12궁, 정문과 나무껍질 정자에는 관이 없습니다.',
  hints: [
    '검시 카드의 상처 도해를 다시 보고, 앞뜰에서 둥근 관 무늬가 있는 것을 하나씩 살펴보세요. 현관, 분수, 정문, 정자, 높은 창.',
    '도해는 오른쪽 위 4분의 1만 또렷하고 간격이 고릅니다. 한 바퀴면 몇 개인지 세고, 같은 잎 수의 관을 찾으세요.',
    '도해의 4분의 1에 짧은 선이 7개이니 한 바퀴는 7×4 = 28입니다. 앞뜰에서 잎이 28장인 관은 현관 큰 문 위의 가문 문장(올리브관)뿐입니다. 분수 띠의 월계수는 24잎입니다.',
  ],
  fragment: {
    brief: '앞뜰에서 부인의 상처와 같은 무늬를 찾았다. 그제야 집사는 갑옷들이 밤사이 자리를 바꿨다고 털어놓았다.',
    title: '계단 위의 갑옷',
    text: '늙은 집사가 큰 문을 열었다. 현관 막다른 곳이 큰 홀, 그 오른쪽이 대계단실이다. 노인은 계단 위를 올려다보다 몸을 움츠렸다. "어젯밤 일곱 시엔 저 갑옷 두 기가 계단 발치에 있었습니다. 여덟 시 넘어 보니 위에 올라가 있더군요. 아무도 옮겼다는 사람이 없습니다."',
  },
});
