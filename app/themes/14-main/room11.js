// 〈마인〉 방 11: 혜성전문학교 교장실 — 커튼을 내린 검은 유리에 압지를 비춰 은인의 번지를 읽어 손금고를 열고(숫자 3칸), 존 피터에게 칠 전보 문안을 고른다(선택 3칸, $address 가 켜진 뒤).
// 근거: design/puzzles/14-main.md 「방 계획 11」, design/themes/14-main.md 「공간 11」, 원작 3·12·13·15장. 검사: tools/puzzles/14-main/room11.py
// 되돌아가기(4장 ← 2장): 황세민의 명함(hwcard)을 들고 방 5 부민관 하객 명부 → $address(청운정 주소) → 전보 용지의 결론.
G.registerRoom('14-main', 11, {
  title: '교장실',
  place: '황세민의 교장실',
  intro: '오후 한 시, 폐교를 앞둔 효자동 혜성전문학교. 늙은 소사가 차를 두고 나가자 나는 응접실에서 교장실로 통하는 문을 열었다.',
  view: 'fp', stand: [3.2, 3.9], face: 'n',
  size: [6.3, 5.4], height: 3.3, cut: 's',
  floor: '#6b4a3a', floorTile: 0.5, floorStyle: 'tile', wall: '#c9cdb8', skirting: 0x5a4632,
  mood: 'day',
  ambience: ['clock'],
  lights: [{ at: [3.15, 2.8, 2.7], color: '#fff2d8', power: 0.7, range: 5, if: '!dark' }],
  start: [3.2, 3.9],
  startItems: ['peter'],
  items: {
    peter: { name: '존 피터의 명함', icon: '📇', look: '‘John Peter, Attorney-at-Law & Private Investigator, Los Angeles’. 『동양의 신비와 범죄』의 저자. 재작년 봄 미국에 갔을 때 사귄 사람이다. 샌프란시스코 쪽 일이라면 그가 가장 빨리 알아낸다.' },
    hwcard: { name: '황세민의 명함', model: 'iseonbae-myeongham', look: '‘혜성전문학교 교장 황세민’. 뒷면에 영문으로 Sei-Min Hwang. 집 주소는 없다.' },
    anderson: {
      name: '윌리엄 앤더슨의 영문 편지 두 통', model: 'yeongmun-pyeonji',
      look: `<div class="paper">같은 필적, 발신 ‘Rev. William Anderson, 357 The Embarcadero, San Francisco’.
<i>Dear Mr. Hwang,</i> … I regret I cannot send the sum you ask (about five hundred thousand yen) for your college … You know my heart is with you, as it has been since the night you first knocked at my door from the wharf. I have never asked about your years at sea, and I never shall …
<small>(뜻: 학교를 구할 50만원은 보낼 수 없다. 그러나 나는 늘 당신 편이다. 부두에서 처음 내 문을 두드린 그 밤부터. 바다에서 지낸 세월은 묻지 않았고, 앞으로도 묻지 않겠다.)</small>
둘째 편지에 한 줄 더. <i>… since the day you became an American citizen …</i> (…당신이 미국 시민이 된 그날부터…)</div>`,
    },
  },
  props: [
    { id: 'table', model: 'gyojang-teibeul', at: [3.15, 2.4], rot: 180, state: { open: 'drawer' }, name: '교장의 큰 테이블',
      look: '서류함과 압지철, 명함갑이 놓인 큰 테이블. 가운데 서랍은 잠기지 않았다.',
      actions: [{ label: '가운데 서랍을 연다', if: '!drawer', set: 'drawer', say: '서랍 안에 조그만 손금고. 숫자 바퀴 셋짜리 자물쇠가 달렸다.' }] },
    { id: 'blot', model: 'golmok-yakdo', at: [2.554, 2.295], y: 0.7605, rot: 180, name: '압지철',
      look: '편지를 쓰고 눌러 말린 압지에 잉크가 거꾸로 찍혀 있다. <span style="display:inline-block;transform:scaleX(-1)">Rev. William Anderson, 357 The Embarcadero</span>',
      actions: [{ label: '검은 유리창에 비추어 읽는다', if: 'dark&!mirror', set: 'mirror', say: '커튼을 내려 어두워진 유리창에 압지를 대니 글자가 바로 선다. ‘Rev. William Anderson, 357 The Embarcadero, San Francisco’. 교장이 가장 자주 쓰는 주소다.' }] },
    { id: 'cards', model: 'iseonbae-myeongham', at: [3.767, 2.614], y: 0.9665, rot: 180, take: 'hwcard', name: '명함갑', look: '교장의 명함이 한 갑. 하나쯤 없어져도 모를 것이다.' },
    { id: 'safe', model: 'songeumgo', at: [3.15, 2.1], y: 0.62, rot: 180, if: 'drawer', state: { open: 'safe_open' }, name: '서랍 속 손금고',
      look: '손바닥만 한 무쇠 수금고. 소사가 일러 주었다. “교장 선생님은 무슨 번호든 은인 댁 번지로 하시지요.”',
      lock: {
        id: 'safe', need: { proof: 'mirror', say: '운동장 쪽 커튼을 내리고 압지철의 뒤집힌 글씨를 유리창에 비춰 보자.' }, log: '압지에 뒤집혀 찍힌 숫자를 커튼 내린 유리에 비췄다. 은인의 번지 357이 손금고와 맞는다.', type: 'digits', labels: ['백', '십', '일'], answer: '357', maxTries: 4, button: '바퀴를 돌린다',
        prompt: '“교장 선생님은 무슨 번호든 은인 댁 번지로 하시지요.” 늙은 소사의 말을 따라 압지의 글씨로 금고 바퀴 셋을 맞추자.',
        then: { give: 'anderson', say: '3, 5, 7. 뚜껑이 열렸다. 끈으로 묶은 편지 뭉치 가운데 같은 필적의 영문 편지 두 통을 꺼냈다.' },
      } },
    { id: 'win', model: 'yang-deulchang', at: [2.0, 5.4], rot: 180, state: { curtain: 'dark' }, opts: { view: 'day' }, name: '뜰 쪽 유리창',
      look: '운동장 쪽 유리창. 매미 소리. 학생이 없는 학교는 조용하다.',
      actions: [{ label: '커튼을 내린다', if: '!dark', set: 'dark', say: '두 창의 커튼을 내렸다. 방이 어둑해지자 유리창이 거울처럼 검게 빛난다.' }] },
    { model: 'yang-deulchang', at: [4.3, 5.4], rot: 180, state: { curtain: 'dark' }, opts: { view: 'day' }, deco: true },
    { id: 'door', model: 'yang-panmun', at: [0, 1.2], rot: 90, name: '응접실로 통하는 문',
      look: '응접실 쪽에서 늙은 소사의 슬리퍼 소리. 아까 물었더니 교장 댁 주소는 모른다고 했다. "청운동 어디라던데요."' },
    { id: 'tel0', model: 'jeonbo', at: [3.6, 2.6], y: 0.9665, rot: 180, if: '!$address', name: '전보 용지',
      look: '서생에게 칠 전보의 빈 용지. 미국 쪽 기록과 맞춰 보려면 황세민의 경성 주소가 있어야 한다. 소사도 모르는 주소다. 교장이 하객으로 간 결혼식 명부라면 필적·주소·성명이 다 있을 텐데.' },
    { id: 'tel', model: 'jeonbo', at: [3.6, 2.6], y: 0.9665, rot: 180, if: '$address', name: '전보 용지',
      look: '서생에게 맡길 전보 용지. 명부에서 베낀 교장의 집 주소를 동봉하자. 학교 주소와는 달랐다.',
      lock: {
        id: 'wire', need: { proof: 'safe_open|got_anderson', say: '교장이 금고에 넣어 둔 미국 편지를 먼저 읽자.' }, log: '당사자에게 묻자니 교장이 눈치챈다. 청운정 주소를 적어 미국의 탐정 존 피터에게 두 사람의 옛 관계를 확인해 달라고 보냈다.', type: 'choice', labels: ['받는 사람', '물을 것', '적을 주소'],
        slotOptions: [['존 피터', '윌리엄 앤더슨'], ['앤더슨과의 관계', '해월의 행방', '백영호의 유산'], ['청운정', '효자동', '삼청동']],
        answer: ['존 피터', '앤더슨과의 관계', '청운정'], maxTries: 3, button: '서생에게 맡긴다',
        prompt: '서명 옆 경성 주소로 황세민을 식별해야 한다. 미국의 어느 인물에게 두 사람의 과거를 물어야 교장 귀에 들어가지 않을까?',
      } },
    { model: 'palgeori-uija', at: [3.15, 1.55], rot: 180, deco: true },
    { model: 'yang-panmun', at: [5.4, 0], rot: 0, deco: true },
  ],
  solution: '손금고 357. 전보: 존 피터 / 앤더슨과의 관계 / 청운정. 앤더슨은 황세민 편이라 물으면 황세민이 안다. 해월은 박태일이, 유산은 오상억이 맡았다. 샌프란시스코의 존 피터에게 앤더슨과 황세민의 관계를 묻고, 명부에서 찾은 청운정 주소를 적는다.',
  hints: [
    '서랍을 열면 손금고가 있습니다. 압지철의 거꾸로 된 글씨를 읽어 보세요. 커튼을 내리면 유리창이 검어집니다. 전보를 치려면 교장의 주소가 필요합니다. 부민관(방 5) 명부에 명함을 대 보세요.',
    '소사는 교장이 은인 댁 번지를 번호로 쓴다고 했습니다. 편지를 읽고, 앤더슨에게 직접 물으면 어떻게 될지 생각해 보세요. 존 피터가 알아낼 수 있는 것은 미국 쪽 일입니다.',
    '압지의 번지와 하객 명부의 번지는 주인이 달라요. 조사한다는 사실을 들키지 않고 미국의 일을 확인하려면 누구에게 무엇을 물어야 할까요? 주소는 방 5 하객 명부에서 황세민의 명함과 같은 필적으로 찾은 그의 집 주소입니다.',
  ],
  fragment: {
    brief: '황세민의 과거를 묻는 전보를 보냈다. 그런데 돌아온 글엔 서명도 주소도 없다. 오래된 얼굴 하나가 다시 나를 기다린다.',
    title: '미국 귀화인',
    text: '“로스안젤스, 존 피터. 샌프란시스코 해안통 357번지의 윌리엄 앤더슨과 경성 청운정의 혜전 교장 황세민의 관계를 상세히 보고하라. 유불란.” 서생이 광화문국으로 뛰었다. 부청 호적과에 들러 보니 황세민의 국적은 조선이 아니라 미국이었다.<br><br>저녁, 청운정 조그만 양옥 앞. 우편배달부가 나를 주인으로 알고 엽서 한 장을 내밀었다. “오늘밤 열시 정각에 귀하를 방문할 예정이오니 준비는 착실히 해 두었을 것으로 믿습니다.” 서명도 주소도 없었다.',
  },
});
