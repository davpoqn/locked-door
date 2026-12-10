// 〈봉인된 갱도〉 방 9: 펌프장과 수직갱 — 오타루 거래소에 전화해 주가 메모를 얻고 삿포로 전화 메모와 맞춘다(조합). 신호종으로 케이지를 부르고(순서 3칸), 마지막으로 기쿠치의 문답에 답해 동기를 확정한다(선택형 5칸). 테마 엔딩.
// 근거: design/puzzles/03-koki.md 「방 9」, design/themes/03-koki.md 「방 9」 배치표, 원작 1·4·5·6절.
// 검사: tools/puzzles/03-koki/room09.py
G.registerRoom('03-koki', 9, {
  title: '펌프장과 수직갱',
  intro: '15시 20분, 광장의 펌프장. 갱부들은 수직갱으로 몰려가고 케이지는 지상에 올라가 있다. 기쿠치가 케이지가 내려오기 전에 오타루에 한 번 더 전화를 걸어 달라고 한다.',
  cards: [
    { id: 'r9-cage', title: '올라간 케이지', text: '케이지는 사람을 가득 싣고 막 올라갔다.', at: 'cage', if: '!signal_open' },
    { id: 'r9-signal', title: '신호표', text: '1타　정지\n2타　올림\n3타　내림\n4타　사람 탐\n연타　위험', at: 'signal' },
    { id: 'r9-rule', title: '사람이 탈 때', text: '사람이 탈 때는 먼저 4타로 사람이 탔다고 알리고, 그다음에 올리든 내리든 치는 겁니다.', at: 'signal' },
    { id: 'r9-stock', title: '오타루의 매도', text: '주에쓰 탄광 주식　오전 11시경부터　대량 매도\n매도 측은 삿포로 쪽\n후장 개장(오후 1시)에 대량 매도 그침', item: 'stocknote' },
    { id: 'r9-hide', title: '보여선 안 될 것', text: '그 막장 안에는 어느 시기까지 절대 보여서는 안 될 것이 있었어요.', at: 'kikuchi' },
    { id: 'r9-roof', title: '그 전부터 움직인 천반', text: '발화로 더 빨라졌겠지만, 천반은 그 전부터 움직이고 있었습니다.', at: 'kakari' },
  ],
  place: '펌프장',
  stand: [8.6, 5.0], face: 'e',   // 트인 바닥 가운데서 수직갱 케이지와 신호종이 있는 동쪽을 본다 (QA 11/27: 기쿠치가 눈앞을 막아 1 m 물렸다)
  size: [14.0, 10.0], height: 5.0, cut: 's',
  floor: '#3a3631', floorTile: 1.0, floorStyle: 'gravel',
  wall: '#76402d', walls: { e: '#55524c' }, skirting: 0x2a201a,
  mood: 'dusk',
  ambience: ['hum', 'drip', 'crowd'],
  lights: [
    { at: [3.0, 2.9, 0.7], color: '#ffe0a6', power: 1.2, range: 8 },
    { at: [11.0, 2.9, 0.7], color: '#ffe0a6', power: 1.2, range: 8 },
    { at: [0.7, 2.9, 7.0], color: '#ffe0a6', power: 1.0, range: 8, if: '!signal_open' },
    { at: [0.7, 2.9, 7.0], color: '#ff9a6a', power: 0.6, range: 7, if: 'signal_open' },
    { at: [4.5, 1.2, 2.2], color: '#ff5a2a', power: 0.7, range: 4 },
  ],
  start: [6.0, 8.3],
  startItems: ['mylamp', 'callnote'],
  items: {
    mylamp: { name: '예비 안전등 ‘예비 3호’', model: 'wolf-lamp', opts: { num: '예비 3호', lit: true }, look: '감시소 번인이 켜 준 울프 안전등. 올라가면 번인에게 돌려줘야 한다.' },
    callnote: {
      name: '전화 받은 메모', model: 'denpyo',
      look: '<div class="paper">(쓰다 남은 전표 뒷면)\n13시 5분　갱외선\n삿포로 본사 서무계에서　아사카와 감독에게\n용건은 말하지 않음. 감독이 전화실에서 받음.</div>',
    },
    stocknote: {
      name: '오타루 거래소 메모', model: 'denpyo',
      look: `<div class="paper">(연필로 받아 적음)
오타루 거래소　중매점 점원의 말
주에쓰 탄광 주식　오전 11시경부터　대량 매도
매도 측은 삿포로 쪽
후장 개장(오후 1시)에 대량 매도 그침</div>`,
    },
    jiki: {
      name: '"어느 시기" 메모', model: 'denpyo',
      look: '<div class="paper">(두 메모를 나란히 놓고 수첩에 옮겨 적음)\n11시경　오타루 — 삿포로 쪽 대량 매도 시작\n12시 5분~20분　후루이 피살(편반)\n오후 1시　대량 매도 그침\n13시 5분　삿포로 본사 → 아사카와 감독(용건 말하지 않음)\n13시 40분　기쿠치 기사 도착\n14시 30분　7번 막장 개방 — 아무도 막지 않음</div>',
    },
  },
  combos: [
    { a: 'callnote', b: 'stocknote', result: 'jiki',
      text: '<p>삿포로에서 감독을 찾은 전화 메모와 오타루 거래소 메모를 나란히 놓았다. 오늘의 시각을 차례로 수첩에 옮겨 적었다.</p>' },
  ],
  props: [
    // ── 펌프 ──
    { id: 'pump', model: 'turbine-pump', at: [1.5, 2.2], rot: 90, opts: { hot: true }, name: '다단식 터빈 펌프',
      look: '갱 안의 물을 퍼 올리는 펌프 네 대. 전동기가 달아올랐다. 다 돌려도 7번 막장 천반의 바닷물을 막을 수는 없다고 계장이 말한다.' },
    { model: 'turbine-pump', at: [3.4, 2.2], rot: 90, opts: { hot: true }, deco: true },
    { model: 'turbine-pump', at: [5.3, 2.2], rot: 90, opts: { hot: true }, deco: true },
    { model: 'turbine-pump', at: [7.2, 2.2], rot: 90, opts: { hot: true }, deco: true },
    { id: 'panel', model: 'pump-panel', at: [10.0, 0], rot: 0, state: { level: (st) => (st.flags.signal_open ? 0.95 : 0.72), hot: 'signal_open' }, name: '배수 펌프 배전반',
      look: '배수 펌프 배전반. 전류계 넷의 바늘이 떨고, 집수정 수위계의 흙탕물 기둥이 눈금 위쪽으로 기어오른다.',
      looks: [{ if: 'signal_open', text: '수위가 빨간 눈금에 닿았다. 전류계 바늘이 끝까지 넘어간다.' }] },
    { id: 'map', model: 'mine-map', at: [8.8, 0], rot: 0, opts: { marked: true }, name: '다키구치갱 갱내도',
      look: '기쿠치가 7번 막장에 빨간 동그라미를 쳐 두었다. 해안선 너머 ‘바다’ 밑으로 갱도들이 뻗었다.' },
    { id: 'phone', model: 'magneto-phone', at: [12.0, 0], rot: 0, opts: { label: '장거리' }, name: '장거리 전화',
      look: '오타루까지 이어지는 장거리 전화. 기쿠치는 아까 이 전화로 10분쯤 이야기하고 돌아왔다.',
      looks: [{ if: 'got_stocknote', text: '수화기를 걸었다.' }],
      actions: [{ label: '손잡이를 돌려 오타루 거래소를 부른다', if: '!got_stocknote', give: 'stocknote', say: '교환을 두 번 거쳐 오타루 거래소의 중매점이 나왔다. 기쿠치가 아까 물은 것을 되묻자 점원이 귀찮은 듯 대답했다. 받아 적었다.' }] },
    { model: 'aux-fan', at: [11.8, 2.6], rot: 0, deco: true },
    { id: 'clock', model: 'wall-clock', at: [0, 2.0], rot: 90, opts: { time: '15:20' }, name: '팔각 괘종시계', look: '오후 3시 20분. 아침 10시의 불에서 다섯 시간 남짓.' },
    { model: 'bracket-lamp', at: [3.0, 0], rot: 0, solid: false, deco: true },
    { model: 'bracket-lamp', at: [11.0, 0], rot: 0, solid: false, deco: true },
    { model: 'bracket-lamp', at: [0, 7.0], rot: 90, solid: false, deco: true },

    // ── 배수로 ──
    { model: 'drain-ditch', at: [1.0, 9.6], rot: 90, state: { flood: 'signal_open' }, deco: true },
    { model: 'drain-ditch', at: [3.0, 9.6], rot: 90, state: { flood: 'signal_open' }, deco: true },
    { model: 'drain-ditch', at: [5.0, 9.6], rot: 90, state: { flood: 'signal_open' }, deco: true },
    { id: 'ditch', model: 'drain-ditch', at: [7.0, 9.6], rot: 90, state: { flood: 'signal_open' }, name: '배수로',
      look: '갱 옆을 따라 흐르는 콘크리트 배수로. 흙탕물이 턱 밑까지 찼다.',
      looks: [{ if: 'signal_open', text: '땅울림과 함께 흙탕물이 턱을 넘어 바닥으로 번진다.' }] },
    { model: 'drain-ditch', at: [9.0, 9.6], rot: 90, state: { flood: 'signal_open' }, deco: true },
    { model: 'drain-ditch', at: [11.0, 9.6], rot: 90, state: { flood: 'signal_open' }, deco: true },
    { model: 'drain-ditch', at: [13.0, 9.6], rot: 90, state: { flood: 'signal_open' }, deco: true },

    // ── 수직갱 ──
    { id: 'cage', model: 'shaft-cage', at: [14.0, 5.0], rot: -90, state: { cage: 'signal_open', gateOpen: 'signal_open' }, name: '제1수직갱 승강구',
      look: '아침에 내려온 그 수직갱의 광장 쪽 출구.',
      looks: [
        { if: '!signal_open', text: '케이지는 사람을 가득 싣고 막 올라갔다. 승강구엔 젖은 와이어로프만 늘어져 흔들린다.' },
        { if: 'signal_open', text: '케이지가 내려와 섰다. 차단봉이 올라갔다.' },
      ] },
    { id: 'signal', model: 'signal-board', at: [14.0, 7.4], rot: -90, name: '권양 신호판과 신호종',
      look: `<div class="paper"><b>신호</b>
1타　정지
2타　올림
3타　내림
4타　사람 탐
연타　위험</div><p>권양부가 징 망치를 쥐여 준다. "사람이 탈 때는 먼저 4타로 사람이 탔다고 알리고, 그다음에 올리든 내리든 치는 겁니다. 연타를 치면 위에서는 케이지를 세워 버려요."</p>`,
      lock: {
        id: 'signal', log: '신호종을 3타, 4타, 2타로 쳤다. 케이지가 내려와 서고 사람들이 올라탔다.', type: 'choice', button: '신호종을 친다', labels: ['첫째', '둘째', '셋째'],
        options: ['1타', '2타', '3타', '4타', '연타'],
        answer: ['3타', '4타', '2타'], maxTries: 3,
        cards: ['r9-cage', 'r9-signal', 'r9-rule'],
        aha: '케이지는 위에 있으니 먼저 3타로 내린다. 우리가 타면 4타로 사람이 탔다고 알리고, 2타로 올린다.',
        prompt: '케이지는 지금 지상에 올라가 있다. 케이지를 불러 내리고, 우리가 타서 올라가려면 신호종을 <b>어떤 차례로</b> 쳐야 하나?',
        then: { set: 'cageDown', say: '징이 세 번, 네 번, 두 번 울렸다. 젖은 로프가 우르르 감기며 케이지가 내려와 서고, 사람들이 몰려 탄다. 그 순간 갱 전체에 우르릉 땅울림이 퍼졌다.' },
      } },
    { model: 'common:person', at: [12.6, 8.2], rot: -90, solid: false, opts: { top: 'jacket', topColor: '#2f3340', bottomColor: '#2a2c33', hat: 'cap', hatColor: '#23252c', height: 1.66 }, deco: true },

    // ── 사람 ──
    { id: 'kakari', model: 'common:person', at: [4.2, 6.6], rot: 0, solid: false, opts: { top: 'jacket', topColor: '#3a3a36', bottomColor: '#2e2d2a', height: 1.68 }, name: '갱내 계장',
      look: '계장이 묻는다. "발화 때만 해도 천반엔 아무 이상이 없지 않았나?" 기쿠치가 대답한다. "발화로 더 빨라졌겠지만, 천반은 그 전부터 움직이고 있었습니다."' },
    { id: 'asakawa', model: 'common:person', at: [2.4, 7.2], rot: 0, solid: false, opts: { top: 'tshirt', topColor: '#1e1c1c', bottomColor: '#1a1818', skin: '#4a423c', hair: 'buzz', hairColor: '#111', height: 1.76 }, name: '묶인 아사카와 감독',
      look: '탄진투성이로 손이 묶인 감독. 아무 말도 하지 않고 펌프 소리만 듣고 있다. 이따금 사무소 쪽 불빛을 본다.' },
    { id: 'kikuchi', model: 'common:person', at: [10.6, 6.2], rot: 90, solid: false, if: '!cageDown', opts: { top: 'jacket', topColor: '#5a4a3a', bottomColor: '#3a3128', skin: '#d79a7a', hair: 'short', hairColor: '#1d1712', height: 1.78 }, name: '기쿠치 기사',
      look: '"마루야마 기사도, 공수도, 미네키치도 이 사람이 죽였습니다. 그 막장 안에는 어느 시기까지 절대 보여서는 안 될 것이 있었어요. 그 시기가 언제 끝났는지는, 당신이 받은 메모와 오타루가 말해 줄 겁니다. 케이지를 부르시오."' },
    { id: 'kikuchi2', model: 'common:person', at: [11.4, 5.0], rot: 90, solid: false, if: 'cageDown', opts: { top: 'jacket', topColor: '#5a4a3a', bottomColor: '#3a3128', skin: '#d79a7a', hair: 'short', hairColor: '#1d1712', height: 1.78 }, name: '케이지 앞의 기쿠치 기사',
      look: '마지막으로 탈 사람들을 밀어 넣으며 기쿠치가 돌아선다.',
      lock: {
        id: 'motive', log: '기쿠치의 문답에 동기를 확정했다. 감독은 균열이 불보다 먼저 있었음을 감추려고 7번 막장에 불을 냈고, 마루야마와 후루이는 철문을 열어 개방을 늦추려는 데 방해가 되어 당했다. "어느 시기"의 끝은 13시 5분 전화였고, 먼저 안 사람들은 회사 중역들이었다.', type: 'choice', button: '기쿠치에게 답한다', labels: ['감독이 바다를 본 때', '7번 막장에 불을 낸 까닭', '마루야마·후루이가 죽은 까닭', '"어느 시기"의 끝', '먼저 안 사람들'],
        slotOptions: [
          ['불 나기 전', '봉인 뒤', '개방 때'],
          ['미네키치를 죽이려고', '균열을 감추려고', '사고였다'],
          ['생매장의 원한', '개방을 늦추려고', '가스 사고'],
          ['11시의 주가', '13시 5분 전화', '기쿠치의 도착'],
          ['감독국', '회사 중역들', '다테야마갱 사람들'],
        ],
        answer: ['불 나기 전', '균열을 감추려고', '개방을 늦추려고', '13시 5분 전화', '회사 중역들'], maxTries: 3,
        cards: ['r7-crack', 'r9-hide', 'r8-work', 'r9-stock', 'r4-call'],
        aha: '균열은 불보다 먼저였고, 불은 그것을 가렸다. 빨리 열려던 둘은 막혔다. 1시에 매도가 그친 뒤 13시 5분 본사 전화. 먼저 안 건 중역들이다.',
        prompt: '케이지 문이 닫히기 직전, 기쿠치가 묻는다. 감독은 <b>언제</b> 바다를 보았나. 7번 막장에 <b>왜</b> 불을 냈나. 마루야마와 후루이는 <b>왜</b> 죽었나. 감독이 기다린 "어느 시기"가 <b>끝났다는 소식</b>은 무엇이었나. 그리고 이 갱의 운명을 현장보다 <b>먼저 안 사람들</b>은 누구인가.',
      } },
  ],
  solution: '신호: 3타 / 4타 / 2타. 문답: 불 나기 전 / 균열을 감추려고 / 개방을 늦추려고 / 13시 5분 전화 / 회사 중역들. 균열 안쪽까지 탔으니 갈라진 것이 먼저이고, 감독은 그것을 감추려고 미네키치의 곡괭이를 레일에 놓고 어둠 속에서 오시나를 안아 불을 냈다(미네키치는 그 전에 물 마시는 곳에서 죽었다). 마루야마와 후루이는 철문을 열려고 가스를 재고 빼던 중에 탄괴로 당했다. 11시에 매도가 시작된 뒤에도 후루이는 죽었고, 1시에 매도가 그치자 13시 5분 삿포로 본사가 감독을 찾았다. 그 뒤 아무도 개방을 막지 않았다. 현장보다 몇 시간 먼저 안 것은 삿포로의 회사 중역들이다.',
  hints: [
    '장거리 전화로 오타루 거래소를 부르고, 그 메모를 가방의 전화 메모와 조합하세요. 신호판의 권양부 말과 승강구를 보고 케이지를 부르세요. 마지막 물음은 방 3(두 사람이 하던 일), 방 4(흑판과 후루이의 시각), 방 7(균열과 곡괭이), 방 8(어둠 속의 그 사람과 시신)의 단서 수첩과 이야기 조각을 묶어야 풀립니다.',
    '신호: 케이지가 지금 어디에 있는지, 사람이 탄 뒤 어느 신호가 먼저인지 권양부의 말에서 찾으세요. 문답: 균열과 불의 선후, 곡괭이가 놓인 방식, 미네키치가 죽은 때, 두 사람이 하던 일, 매도가 시작되고 그친 시각과 삿포로 전화가 온 때를 방 3·4·7·8의 수첩에서 모으세요.',
    '신호는 권양부가 말한 순서 규칙을 케이지의 현재 위치에 적용하면 세 칸이 정해집니다. 문답은 균열이 먼저였다는 것에서 감독의 행동 동기가, 두 사람의 일과 죽은 때에서 그들이 죽은 까닭이, 매도가 그친 시각과 전화 시각에서 "어느 시기"의 끝이, 누가 현장보다 먼저 알았는지에서 마지막 칸이 나옵니다.',
  ],
  fragment: {
    title: '몇 시간 먼저',
    text: '케이지가 흔들리며 오르기 시작했다. 젖은 콘크리트 벽이 아래로 미끄러지고, 발밑 광장의 불빛이 작아진다. 기쿠치가 혼잣말처럼 말했다. "현장의 우리보다 회사 중역들이 몇 시간이나 먼저 다키구치갱의 운명을 알고 있었던 겁니다."<br><br>계장은 대답하지 않았다. 묶인 감독은 눈을 감았다. 그때 저 아래에서 우르릉 땅이 울었고, 달아오른 펌프 네 대를 비웃듯 배수로의 흙탕물이 한 치, 두 치 넘쳐 올랐다. 나는 예비 안전등을 꼭 쥐었다. ‘예비 3호’. 위에 닿으면 감시소에 돌려주어야 한다.',
  },
  ending: {
    title: '바다 밑의 문',
    text: '그날 아침보다 먼저, 7번 막장의 천반이 갈라져 짠물이 스미기 시작했다. 누구보다 먼저 그것을 본 사람은 아사카와 감독이었다. 그는 그 일을 "모 방면"에 알렸고, 어느 시기까지 새어 나가지 않게 막아 주는 대가로 보수를 약속받았다.<br><br>9시 20분, 오시나가 실은 탄차를 끌고 권양장으로 간 사이 미네키치는 등을 들고 편반 끝 물 마시는 곳으로 갔다. 물항아리 옆에 등을 내려놓은 그를 감독은 그 자리에서 죽여 움에 던져 넣었다. 감독은 미네키치의 곡괭이를 7번 막장 레일 위에 굴려 두고, 불 없이 입구 안쪽 어둠, 남편이 늘 아내를 기다리던 자리에 섰다.<br><br>돌아온 오시나는 늘 하던 대로 탄차를 걷어차고 어둠 속 남자의 품에 뛰어들었다. 꽁무니의 등불은 끝내 그 얼굴을 비추지 않았다. 곡괭이에 부딪힌 탄차에서 등이 떨어져 탄진이 터지자, 감독은 그녀 뒤를 따라 나와 폭음을 듣고 달려온 사람처럼 철문을 닫았다. 불의 책임은 오시나의 등에 돌아갔고, 7번 막장은 아무도 들어갈 수 없는 갱이 되었다.<br><br>철문을 빨리 열려고 가스를 재던 마루야마와 가스를 빼던 후루이는 탄괴에 맞아 죽었다. 11시, 오타루에서 주에쓰 탄광 주식에 삿포로 쪽의 큰 매도가 쏟아졌다. 1시에 매도가 그쳤고, 13시 5분 삿포로 본사가 감독을 찾았다. 기쿠치가 "다음은 당신 차례"라고 하자, 그는 움에서 미네키치를 꺼내 제 잠방이를 입히고 탄괴로 얼굴을 지운 뒤 석탄 속에 숨었다.<br><br>현장의 사람들보다 회사 중역들이 몇 시간 먼저 이 갱의 운명을 알았다. 케이지가 오르는 동안 발밑에서 땅이 울었고, 흙탕물이 펌프를 넘었다. 500자 위, 무로우곶의 산 주름에는 아직 4월의 눈이 남아 있었다.',
  },
});
