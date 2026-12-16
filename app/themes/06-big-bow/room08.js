// 〈글로버 가 11번지〉 방 8: 크롤의 구둣방 — 박싱 데이 가게에서 오간 세 마디(톰의 "She's dead!", 1년 전의 "That man'll do mischief", 맥주를 산 '편집자')가 누구를 가리키는지 가린다(선택형 3칸). 귀는 듣고 싶은 것을 듣는다.
// 근거: design/puzzles/06-big-bow.md ‘방 8’, design/themes/06-big-bow.md ‘8. 크롤의 구둣방’ 배치표(길 쪽 진열창 벽을 잘라 냄), 원작 5·6·7장.
// 검사: tools/puzzles/06-big-bow/room08.py
G.registerRoom('06-big-bow', 8, {
  title: '크롤의 구둣방',
  intro: '12월 26일, 가랑비 내리는 마일 엔드 로드의 크롤 구둣방. 덴질 캔터콧이 담배를 피우는 사이 비에 젖은 톰 모틀레이크 씨가 들어왔다.',
  place: '크롤의 구둣방',
  stand: [1.04, 2.48], face: 'n',   // 작업대 왼편에서 크롤 씨와 작업대가 함께 보이게 한다
  size: [4.2, 5.0], height: 3.0, cut: 'n',
  floor: '#6b5034', floorTile: 0.6, floorStyle: 'boards', wall: '#b8ae94', skirting: 0x3e2a1a,
  finish: { model: 'papered-wall', step: 1.0, sides: ['e', 's', 'w'], opts: { paper: 'lime', h: 3.0 } },
  mood: 'day',
  ambience: ['rain', 'crowd'],
  lights: [
    { at: [1.85, 0.9, 1.15], color: '#ffcf7a', power: 0.9, range: 3 },
    { at: [2.1, 2.0, 0.3], color: '#c8ccd0', power: 0.6, range: 5 },
  ],
  start: [1.9, 2.3],
  startItems: ['record'],
  items: {
    record: {
      name: '심리 증언 기록(서기의 사본)', model: 'surgeon-deposition',
      look: '<div class="paper">(방 6에서 받은 것 가운데)<br><b>에드워드 윔프</b>(스코틀랜드 야드 형사부, 로마 코에 혈색 좋은 젊은 신사): 고인의 편지와 서류에 단서 없음. 부서는 아무 이론도 세우지 않았다.<br><b>덴질 캔터콧</b>: 9시 반쯤 그로드먼 씨 집으로 가던 길, 작가 경련(오른손). 위층엔 올라가지 않았다.<br><b>톰 모틀레이크</b>: 3일 밤 9시 15분 고인을 마지막으로 봄, 마지막 우편으로 온 편지 일로 흥분해 이야기함(편지는 잃어버림).</div>',
    },
    ticket: {
      name: '초상화 제막식 입장권', model: 'club-ticket',
      look: '인쇄 판지 입장권. "BOW BREAK O\' DAY CLUB — 아서 콘스턴트 초상화 제막 — 1889년 1월 21일(월) 저녁 8시 — 좌석 번호 72". 톰이 크롤 씨에게 두 장을 보냈고, 크롤 씨가 한 장을 내게 주었다.',
    },
  },
  props: [
    // ── 작업대(결론) ──
    { id: 'bench', model: 'cobbler-bench', at: [1.4, 1.1], rot: 180, name: '크롤의 작업대',
      look: '진열창 쪽을 보고 앉는 낮은 구두장이 의자. 연장 칸에 못과 밀랍, 송곳. 무릎 돌 위에 반쯤 고친 장화. 그 옆에 크롤 씨가 아침에 보던 신문과 깨알 성경, 입장권 두 장.',
      looks: [{ if: 'heard_open', text: '수첩: "She\'s dead!"의 그녀는 그레이스 달링. "That man\'ll do mischief"는 1년 전 톰이 콘스턴트 씨를 두고 한 말(그 뒤 둘은 친구가 됐다). 맥주를 산 손님은 윔프 형사.' }],
      lock: {
        id: 'heard', log: '박싱 데이 가게에서 오간 세 마디가 누구를 가리키는지 가렸다. 톰이 소리친 그녀는 그레이스 달링이었고, 1년 전 해코지를 하리라던 말은 톰이 콘스턴트를 두고 한 것이었으며, 맥주를 산 편집자는 변장한 윔프 형사였다.', type: 'choice', button: '들은 것을 적는다',
        labels: ['"She\'s dead!"의 그녀', '"mischief" — 누가 누구를', '맥주 산 손님'],
        slotOptions: [['제시', '그레이스 달링', '루시 브렌트'], ['톰→콘스턴트', '크롤→덴질', '덴질→톰'], ['신문 편집자', '윔프 형사', '그로드먼']],
        answer: ['그레이스 달링', '톰→콘스턴트', '윔프 형사'], maxTries: 3,
        prompt: '작업대 곁에서 수첩을 편다. 오늘 들은 세 마디는 누구를 가리켰나.<br>① 톰의 « She\'s dead! » ② 크롤 씨가 옮긴 « That man\'ll do mischief » 는 누가 누구를 두고 한 말인가 ③ 맥주를 산 "편집자"는 누구인가.<br><small>칸을 누르면 보기가 바뀐다.</small>',
        then: { set: 'heard.known', give: 'ticket', say: '크롤 씨가 입장권 한 장을 내밀었다. "톰이 두 장 보냈어. 넌 그분을 마지막 아침까지 모신 집 아이니 와야지. I am only a plain man, and I want to know — 누가 그분을 죽였는지."' },
      } },
    { id: 'paper', model: 'pell-mell-press', at: [1.145, 1.08], y: 0.481, rot: 0, name: '작업대 위 신문',
      look: '크롤 씨가 아침에 보던 신문. 박싱 데이 특집 한 면이 펼쳐져 있다 — ‘구명정의 여걸들: 그레이스 달링’. 폭풍 치는 바다에서 아버지와 노를 저어 난파선 사람들을 구한 등대지기의 딸. 그녀는 그 뒤 몇 해 못 가 젊어서 죽었다는 대목에 크롤 씨가 손톱으로 줄을 그어 놓았다.' },
    { id: 'bible', model: 'crowl-bible', at: [1.616, 1.16], y: 0.442, name: '크롤의 깨알 성경',
      look: '무신론자 크롤 씨가 늘 지니고 다니는 깨알 성경. 서로 어긋나는 구절마다 귀를 접어 두었다 — 잠언 26장 4절과 5절("미련한 자에게 대답하지 말라" / "미련한 자에게 대답하라"). "나는 평범한 사람이야. 그래서 알고 싶은 거지. 둘 중 어느 게 맞는지."' },
    { model: 'cobbler-tools', at: [1.243, 1.495], y: 0.0125, deco: true },
    { model: 'paraffin-lamp', at: [1.015, 0.996], y: 0.486, opts: { lit: true }, deco: true },
    { model: 'red-handkerchief', at: [1.27, 1.01], y: 0.4825, rot: 90, deco: true },
    { model: 'club-ticket', at: [1.573, 1.258], y: 0.401, if: '!heard.known', deco: true },
    { model: 'shop-clock', at: [0, 2.6], rot: 90, opts: { h: 12, m: 0 }, deco: true },
    { id: 'shelves', model: 'boot-shelves', at: [4.2, 2.3], rot: -90, name: '고친 장화 선반',
      look: '종이 꼬리표를 단 장화와 구두가 세 단에 줄지어 있다. 맨 끝에 "Grodman"이라 적힌 꼬리표 자리가 비어 있다. 오늘 내가 가져온 장화가 들어갈 자리다.' },
    { id: 'placard', model: 'plots-placard', at: [0.35, 4.3], rot: 90, name: '"PLOTS FOR SALE." 팻말',
      look: '덴질이 베스널 그린 담뱃가게 창에서 1페니에 얻어 왔다는 손글씨 판지 팻말. « PLOTS FOR SALE. » 선정·유머·연애·종교·시적 플롯 팝니다. 덴질 — "영감을 주는 문구지. 팔 수 있는 건 무엇이든 팔 수 있어."' },
    { model: 'windsor-chair', at: [3.0, 3.7], rot: 0, deco: true },
    { model: 'panel-door', at: [2.1, 5.0], rot: 180, deco: true },
    { model: 'coal-scuttle', at: [3.8, 4.5], rot: 0, deco: true },

    // ── 사람 ──
    { id: 'crowl', model: 'common:person', at: [2.31, 1.66], rot: -66, opts: { top: 'jacket', topColor: '#4a3a2a', bottom: 'pants', bottomColor: '#2e2a26', hair: 'buzz', hairColor: '#5a4a3a', skin: '#d8b48a', height: 1.6 }, name: '피터 크롤',
      look: '작고 머리 큰 구두장이. 채식, 금주, 공화주의, 무신론 — 그런데 자기는 "유행(Fad)이 없다"고 자부한다. 입버릇 « I am only a plain man, and I want to know. »',
      looks: [{ if: 'talk2', text: '피터 크롤이 작업대를 짚는다. “꼭 1년 전, 톰이 여기서 콘스턴트 씨를 두고 이랬지.<br><br>« Crowl, that man’ll do mischief. I don’t like these kid-glove philanthropists… »<br>크롤, 저 사람 사고를 칠걸세. 난 저렇게 손에 흙 한 점 안 묻히는 자선가가 싫어…….<br><br>헌데 금방 마음을 바꿨지. 그 뒤론 둘도 없는 친구였어. 질투는 오래 안 갔다고.” 덴질이 낮게 휘파람을 분다.' }],
      actions: [
        { label: '톰이 콘스턴트 씨를 어떻게 여겼는지 묻는다', if: '!talk2', set: 'talk2', say: '크롤 씨가 망치를 내려놓는다.' },
        { label: '그로드먼 씨 장화를 맡기고 나온다', if: 'heard.known', solve: true, say: '장화를 맡기고 가게를 나섰다. 처마 밑에서 그 "편집자"가 덴질에게 무어라 속삭이는 게 보였다.' },
      ] },
    { id: 'tom', model: 'common:person', at: [3.2, 0.82], rot: -69, opts: { top: 'coat', topColor: '#262428', hair: 'long', hairColor: '#141210', height: 1.86 }, name: '톰 모틀레이크',
      look: '키 크고 넓은 이마 위로 검은 갈기 머리를 빗어 넘긴 노동 지도자. 비에 젖은 외투, 침울한 얼굴. 거만해졌다는 말을 제일 싫어한다. 1월 21일 클럽에서 콘스턴트 씨 초상화를 제막한다고 한다.',
      looks: [{ if: 'talk1', text: '덴질이 "제시 다이먼드 양은 그레이스 달링 같은 여자야, 잘 있나?" 하자 톰이 « She\'s dead! » 하고 내뱉었다. 덴질이 새파래졌다. 톰은 신문을 턱으로 가리켰다. "신문에 다 났잖아, 구명정 얘기. 그 여자 얘긴 꺼내지도 마. 고마워할 사람도 아니야." 그러고는 동전을 뿌려 아이들을 흩어 놓고 비 속으로 나갔다.' }],
      actions: [{ label: '덴질이 제시 이야기를 꺼내는 걸 듣는다', if: '!talk1', set: 'talk1', say: '덴질이 담배 연기를 뿜으며 톰 쪽으로 몸을 기울였다.' }] },
    { id: 'denzil', model: 'common:person', at: [2.6, 2.6], rot: 180, opts: { top: 'coat', topColor: '#3a2e26', hair: 'long', hairColor: '#2a2018', scarf: true, height: 1.82 }, name: '덴질 캔터콧',
      look: '길고 마른 시인. 모피 깃 외투, 다듬지 않은 뾰족 수염, 최면 걸 듯한 눈. "아름다움(the Beautiful)" 말고는 아무것도 믿지 않는다고 한다.',
      looks: [{ if: 'talk1', text: '덴질이 아직 하얗게 질린 얼굴로 속삭인다. "죽었다고? 다이먼드 양이? …아, 그레이스 달링 말이었나." 그는 그 말을 끝내 믿지 못하는 눈치다.' }] },
    { id: 'guest', model: 'common:person', at: [1.2, 3.9], rot: 90, opts: { top: 'coat', topColor: '#33404a', hair: 'short', hairColor: '#4a3220', skin: '#e8b49a', hat: 'bowler', height: 1.78 }, name: '"편집자"라는 손님',
      look: '옷을 잘 입은 젊은 신사. 혈색이 좋고 로마 코. 크롤 씨는 유명한 신문 편집자쯤으로 여겨 맥주를 사 오게 했다(크롤 부인이 "그 맥주값이면 애들 반 주 학비"라며 투덜댄다). 손님은 덴질에게 12월 4일 아침 9시에 어디 있었는지, 다이먼드 양이 스테프니 그린 어디에 살았는지를 슬쩍슬쩍 묻는다.',
      looks: [{ if: 'look.guest', text: '모자를 벗자 얼굴이 똑똑히 보였다. 검시 심리장에서 증언하던 그 젊은 신사다 — 스코틀랜드 야드 형사부, 에드워드 윔프. "부서는 아무 이론도 세우지 않았다"고 했던.' }],
      actions: [{ label: '손님 얼굴을 찬찬히 본다', if: '!look.guest', set: 'look.guest', say: '손님이 맥주잔을 들며 모자를 벗었다.' }] },
    { id: 'mrscrowl', model: 'common:person', at: [2.9, 4.55], rot: 180, opts: { top: 'jacket', topColor: '#5a3a44', bottom: 'skirt', bottomColor: '#2a2226', hair: 'bob', hairColor: '#4a3426', height: 1.58 }, name: '크롤 부인',
      look: '남편보다 반 인치 작은데도 늘 내려다보는 것 같은 크롤 부인이 뒤 응접실 문간에서 덴질을 노려본다. "일곱 주째야! 3파운드 14실링 8펜스! 온 마일 엔드 로드가 다 알게 떠들어 줄 테다!" 계단에서는 아이 아홉이 서로 때리며 몰려다닌다.' },
  ],
  solution: '그레이스 달링 / 톰→콘스턴트 / 윔프 형사. 그다음 크롤 씨에게 "장화를 맡기고 나온다".',
  hints: [
    '덴질이 톰에게 제시 이야기를 꺼낼 때를 듣고, 크롤 씨에게 톰이 콘스턴트 씨를 어떻게 여겼는지 물으세요. 작업대 위 신문과 구석 손님의 얼굴도 보세요. 가방의 심리 증언 기록(방 6)이 도움이 됩니다.',
    '덴질은 다이먼드 양을 누구에 빗댔나요? 신문 특집과 톰이 턱으로 가리킨 것. "mischief"는 언제, 어디서, 누구 이야기였나요? 로마 코의 젊은 신사는 심리장에서 무엇이라고 증언했나요?',
    '덴질이 다이먼드 양을 누구에 빗댔는지, 신문 특집과 톰이 턱으로 가리킨 것, "mischief"가 언제 어디서 누구를 두고 한 말인지, 로마 코의 젊은 신사가 심리장에서 한 증언을 견주세요. 칸을 채운 뒤 크롤 씨에게 장화를 맡기고 나오면 됩니다.',
  ],
  fragment: {
    title: '평범한 사람',
    text: '« She\'s dead! » 톰이 말한 그녀는 구명정의 그레이스 달링이었다. 그런데 덴질은 끝까지 다이먼드 양을 들었다. 귀는 듣고 싶은 것을, 더 자주는 들으리라 예상한 것을 듣는다.<br><br>크롤 씨가 옮긴 « That man\'ll do mischief »는 1년 전 일이고, 그 뒤 두 사람은 친구가 되었다. 하지만 덴질의 휘파람과 "편집자" 윔프의 맥주잔은 그 말의 앞부분만 챙겨 간 것 같았다.<br><br>"I am only a plain man, and I want to know." 크롤 씨는 1월 21일의 입장권을 내 손에 쥐여 주었다.',
  },
});
