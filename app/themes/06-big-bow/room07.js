// 〈글로버 가 11번지〉 방 7: 46번지 그로드먼의 서재 — 그로드먼의 부탁으로 덴질 캔터콧을 캐어(일정 수첩·원고·책·소버린·키티의 쪽지), 그날 아침의 행선지와 까닭, 책의 진짜 글쓴이, 그가 숨기는 것을 적는다(선택형 4칸).
// 근거: design/puzzles/06-big-bow.md ‘방 7’, design/themes/06-big-bow.md ‘7. 46번지 그로드먼의 서재’ 배치표(책상은 창 쪽으로 당기고 안락의자는 벽난로 앞 통로를 남겨 둠), 원작 1·5·6·7·11·12장.
// 검사: tools/puzzles/06-big-bow/room07.py
G.registerRoom('06-big-bow', 7, {
  title: '그로드먼의 서재',
  intro: '12월 17일 저녁, 길 건너 46번지의 앞방. 그로드먼 씨가 덴질 캔터콧이 무엇을 숨기는지 찾아 달라며 책상을 마음대로 보라 한다.',
  place: '그로드먼의 서재',
  stand: [0.7, 1.9], face: 'n',   // 문 쪽에서 책상과 서가가 있는 북쪽을 본다
  size: [2.7, 3.6], height: 2.75, cut: 's',
  floor: '#7a5c3a', floorTile: 0.6, floorStyle: 'boards', wall: '#6e5a44', skirting: 0x3e2a1a,
  finish: { model: 'papered-wall', step: 0.9, sides: ['n', 'e', 'w'], opts: { paper: 'stripe', h: 2.75 } },
  mood: 'lamp',
  ambience: ['fire', 'gaslamp', 'clock'],
  lights: [
    { at: [2.4, 1.9, 3.2], color: '#ffd68a', power: 1.0, range: 4 },
    { at: [2.3, 0.6, 2.4], color: '#ff7a2a', power: 0.9, range: 3 },
    { at: [1.35, 1.3, 0.6], color: '#ffcf7a', power: 0.5, range: 2.2 },
  ],
  start: [0.6, 1.4],
  startItems: ['record'],
  items: {
    record: {
      name: '심리 증언 기록(서기의 사본)', model: 'surgeon-deposition',
      look: '<div class="paper">(방 6에서 받은 것 가운데)<br><b>모틀레이크</b>: 4일 새벽 4시 25분 나가며 큰 자물쇠의 고리를 풀었다 — latch-key로도 아무도 못 들어온다.<br><b>덴질 캔터콧</b>: 9시 반쯤 그로드먼 씨 집으로 가던 길 — 작가 경련(오른손)으로 맡은 글을 못 쓴다고 말하러. 11번지 창에서 불려 경찰을 데려옴. 위층엔 올라가지 않았다.<br><b>그로드먼</b>: 문을 부쉈을 때 몸이 아직 따뜻했다. 고인을 안 지 한 달쯤, 지난 토요일 뒤로는 만나지 못했다.<br><b>드랩덤프 부인</b>: 고인은 9시 45분쯤 나갔다가 10시 조금 지나 들어왔다.</div>',
    },
    kitty: {
      name: '키티의 쪽지', model: 'elton-letter',
      look: '<div class="paper">그로드먼 씨께 — 윔프 씨 댁 하녀 키티올시다. 지난 화요일 그 캔터콧 씨가 주인 나리를 찾아와 한참 있다 가는 길에 문간에서 저헌테 소버린 한 닙을 주길래 고마워요 여보 했읍니다. 그 사람이 제 정식 남편이니께요. 나리가 궁금해하시던 거 이걸로 다 말씀드림니다. 키티.</div>철자가 엉망이다. "정식 남편"이라고 분명히 썼다.',
    },
  },
  props: [
    // ── 벽과 문 ──
    { id: 'door', model: 'panel-door', at: [0, 1.38], rot: 90, name: '복도 쪽 문',
      look: '복도로 나가는 문. 우리 집 1층 앞방 문과 꼭 같은 자리다. 복도에서 제인의 콧노래가 들린다.',
      looks: [{ if: 'denzil_open', text: '할 일은 끝났다. 그로드먼 씨에게 인사하고 나가자.' }],
      actions: [{ label: '인사하고 나간다', if: 'denzil_open', solve: true, say: '"또 오게." 그로드먼 씨가 소리 없이 웃었다. 제인이 문을 열어 주며 « Oh, here we are again! »' }] },
    { model: 'sash-window', at: [0.7, 0], rot: 0, opts: { blind: 0.5 }, deco: true },
    { model: 'sash-window', at: [2.0, 0], rot: 0, opts: { blind: 0.5 }, deco: true },
    { model: 'register-grate', at: [2.7, 2.4], rot: -90, opts: { lit: true }, deco: true },
    { model: 'gas-bracket', at: [2.7, 3.2], rot: -90, opts: { lit: true }, deco: true },
    { id: 'shelf', model: 'medicine-shelf', at: [0, 2.6], rot: 90, opts: { gap: true }, name: '약병 선반',
      look: '마호가니 벽걸이 선반에 약병들. 갈색 병, 만지지 말라는 파란 골진 독약병, 그리고 한 칸이 비어 먼지 고리만 남았다. 옆 병들과 같은 약국 라벨 자국이 남아 있다 — « The Sleeping Draught. »',
      looks: [{ if: 'ask.shelf', text: '그로드먼 씨: "아, 그건 다 먹었지. 새로 나온 수면제인데 소화를 해치지 않고 오래 재워 준다네. 나도 쓰지. 늙으면 잠이 안 오거든. 또 사 와야겠군."' }],
      actions: [{ label: '빈 자리에 대해 묻는다', if: '!ask.shelf', set: 'ask.shelf', say: '그로드먼 씨가 어깨를 으쓱한다.' }] },

    // ── 책상(자물쇠: 결론) ──
    { id: 'desk', model: 'grodman-desk', at: [1.35, 0.6], rot: 0, name: '그로드먼의 책상',
      look: '초록 가죽 상판의 양수 서랍 책상. 놋쇠 잉크 받침과 돋보기, 편지 더미. 탁상 일정 수첩이 펼쳐져 있다.<br><div class="paper">12월 3일(월) — (비어 있음)<br>12월 4일(화) — <b>10시, D.C. — 9장 원고 가져올 것</b><br>12월 6일(목) — 심리. 증언.</div>',
      looks: [{ if: 'denzil_open', text: '수첩: 덴질은 그날 아침 46번지로 원고 못 쓴다는 말을 하러 오던 길이었다. 그로드먼 씨 책은 덴질이 썼다. 덴질이 숨기는 것은 두 아내 — 제인과 키티.' }],
      lock: {
        id: 'denzil', log: '덴질 캔터콧을 캐어 보았다. 그날 아침 그는 46번지에서 경련 일으킨 일을 알리러 갔을 뿐이고, 살인과는 상관이 없다. 그가 숨기는 것은 두 아내다.', type: 'choice', button: '덴질에 대해 적는다',
        labels: ['그날 아침 가던 곳', '가던 까닭', '그로드먼 책의 글', '숨기는 것'],
        slotOptions: [['46번지', '11번지', '크롤의 집', '경찰서'], ['경련 알리러', '돈 꾸러', '제인 보러'], ['그로드먼', '덴질', '신문 기자'], ['두 아내', '살인', '하숙비', '없음']],
        answer: ['46번지', '경련 알리러', '덴질', '두 아내'], maxTries: 3,
        prompt: '그로드먼 씨의 책상에서 덴질 캔터콧에 대해 적는다.<br>① 12월 4일 아침 그가 <b>가던 곳</b> ② 그 <b>까닭</b> ③ 『Criminals I Have Caught』의 <b>글을 쓴 사람</b> ④ 그가 <b>숨기는 것</b>.<br><small>칸을 누르면 보기가 바뀐다.</small>',
        then: { set: 'denzil.known', say: '덴질 캔터콧은 살인과 아무 상관이 없다. 그가 숨기는 것은 두 아내다.' },
      } },
    { model: 'windsor-chair', at: [1.35, 1.2], rot: 180, solid: false, deco: true },
    { id: 'book', model: 'criminals-book', at: [0.95, 0.5], y: 0.82, name: '『Criminals I Have Caught』 24판',
      look: '붉은 천 장정에 "TWENTY-FOURTH EDITION" 종이 띠. 이 사건 덕에 23판에서 24판이 됐다. 아무 데나 펼치니 화려한 문장이 굽이친다 — "범죄는 어둠 속에 피는 독버섯, 나는 그 포자를 한 올씩 쫓았노라." 그로드먼 씨의 전보식 말투와는 딴판이다.',
      looks: [{ if: 'ask.book', text: '그로드먼 씨: "범인 요리는 내가 했지. 양념이야 아무 기자나 칠 수 있는 거고."' }],
      actions: [{ label: '책을 누가 썼는지 묻는다', if: '!ask.book', set: 'ask.book', say: '그로드먼 씨가 책등을 톡톡 친다.' }] },
    { id: 'ms', model: 'denzil-manuscript', at: [1.45, 0.55], y: 0.82, name: '덴질의 원고 더미',
      look: '풀스캡 원고지 여러 장. 아래 장들은 고친 자국투성이인데, 고친 끝에 남은 문장이 24판에 그대로 인쇄돼 있다 — "범죄는 어둠 속에 피는 독버섯…". 글씨는 덴질의 것이다(서명 D.C.).<br>맨 위 장은 "12월 3일" 날짜에 9장 첫머리가 떨리는 글씨로 이어지다 잉크 얼룩과 함께 문장 중간에서 끊겼다. 그 밑에 덴질의 "서사시" 석 줄 — « Brought death into the world-- » (밀턴을 제 것인 양).<br>여백에 그로드먼 씨의 연필: <b>"12/4 아침 — D.C. 9장 대신 ‘경련’(오른손)만 들고 옴. 웬일로 돈 얘기는 없음."</b>' },
    { id: 'sov', model: 'sovereigns', at: [1.8, 0.7], y: 0.82, name: '소버린 금화 두 닢',
      look: '즉위 50주년 초상 소버린 두 닢. 그로드먼 씨: "덴질에게 준 것과 똑같은 놈들이지. 지난번 하나 쥐여 줬더니, 나가면서 문간에서 제인한테 바로 넘기더군. 제인이 \'새 옷은 언제 사 줄 거야, dear?\' 하고. 귀가 밝아서 다 들었네. 그 뒤로 제인을 딱 한 번 \'캔터콧 부인\'이라고 불러 봤지. 눈도 깜짝 안 하더군." 그는 쪽지 하나를 내민다. "이건 윔프네 집 하녀가 보낸 걸세. 윔프도 덴질에게 소버린을 줬다더군."',
      actions: [{ label: '쪽지를 받는다', if: '!got_kitty', give: 'kitty', say: '그로드먼 씨가 철자가 엉망인 쪽지를 건넸다.' }] },
    { id: 'lucy', model: 'lucy-letter', at: [0.6, 0.75], y: 0.82, name: '루시 브렌트가 맡긴 편지',
      look: '<div class="paper">FIRENZE 소인, 런던으로 회송된 봉투. 12월 3일 월요일, 콘스턴트 씨가 피렌체의 약혼녀 루시 브렌트에게 쓴 마지막 편지. 그로드먼 씨가 신문에 인용했다.<br>"…이 근처에는 훌륭한 사람들이 있어요, 특히 여자들 가운데, 자기희생만이 아니라 섬세한 마음을 지닌 이들이…"<br>"…블라바츠키 부인의 신간을 침대에서 읽는데, 잠을 깨우는 데는 신지학이 치통만큼 나쁘더군요."</div>' },

    // ── 안락의자와 책장 ──
    { id: 'chair', model: 'grodman-armchair', at: [1.55, 2.45], rot: 90, name: '그로드먼의 안락의자',
      look: '단추 박은 짙은 초록 가죽 안락의자. 팔걸이에 흰 면 나이트캡이 걸쳐 있다. 그날 아침 2층 창에서 내다보던 그 모자다.' },
    { model: 'nightcap', at: [1.55, 2.45], y: 0.62, rot: 90, deco: true },
    { id: 'razors', model: 'razor-case', at: [2.5, 1.95], y: 1.11, rot: -90, opts: { missing: true }, name: '벽난로 선반의 면도칼 상자',
      look: '가죽 싼 면도칼 한 쌍 상자. 붉은 벨벳 칸 둘 가운데 하나에 흑단 손잡이 셰필드 면도칼, 다른 칸은 비었다. 그로드먼 씨는 현역 때부터 턱을 말끔히 밀고, 요즘 구레나룻만 기른다.',
      looks: [{ if: 'ask.razor', text: '그로드먼 씨: "하나는 칼갈이에 맡겼네. 무디면 살갗이 상하거든."' }],
      actions: [{ label: '빈 칸에 대해 묻는다', if: '!ask.razor', set: 'ask.razor', say: '그로드먼 씨가 턱을 쓰다듬는다.' }] },
    { id: 'books', model: 'logic-bookcase', at: [1.2, 3.375], rot: 180, state: { open: 'bc.open' }, name: '유리문 책장',
      look: '베이컨, 밀의 『논리학』, 웨이틀리, 테일러와 베스트의 『증거론』. 소설은 한 권도 없다. 맨 아랫단에 자기 책 『Criminals I Have Caught』가 판마다 한 권씩, 23판까지.',
      looks: [{ if: 'bc.open', text: '밀의 『논리학』을 펼치니 소거법(method of residues) 대목에 연필 줄이 그어져 있다. 그로드먼 씨: "증거학은 과학 중의 과학이지. 겉에 놓인 것은 거짓말을 해(what lies on the surface does lie)."' }],
      actions: [{ label: '유리문을 열고 책을 꺼내 본다', if: '!bc.open', set: 'bc.open', say: '유리문이 삐걱 열린다. 손때가 묻은 것은 증거론 책들뿐이다.' }] },
    { id: 'stove', model: 'gas-stove', at: [2.45, 0.95], rot: -90, opts: { lit: true }, name: '가스 스토브',
      look: '파란 불꽃이 낮게 타는 무쇠 가스 스토브. 그로드먼 씨는 하녀를 두느니 가스 스토브를 두는 사람이다. 체면 때문에 아침 10시부터 밤 10시까지만 제인을 쓰고, 밤 10시부터 아침 10시까지 이 집엔 그 혼자다.' },

    // ── 사람 ──
    { id: 'jane', model: 'common:person', at: [0.45, 3.1], rot: 90, opts: { top: 'coat', topColor: '#6a3a30', bottom: 'skirt', bottomColor: '#2e2420', hair: 'bob', hairColor: '#7a4a2a', skin: '#e0a080', height: 1.6 }, name: '가정부 제인',
      look: '곰보 자국에 벽돌가루처럼 붉은 얼굴, 눈웃음이 헤프다. « Oh, here we are again! »',
      looks: [
        { if: 'ask.jane', text: '“난 아침 10시부터 밤 10시까지야. 화요일도 아침 10시 전엔 여기 없었어. 덴질 씨야 내 시간을 빤히 알지.”<br><br>제인이 목소리를 낮춘다. “월요일엔 밤 10시 조금 전에 나갔어. 나리야 신경도 안 쓰셔.”' },
      ],
      actions: [{ label: '근무 시간을 묻는다', if: '!ask.jane', set: 'ask.jane', say: '제인이 앞치마에 손을 닦는다.' }] },
    { id: 'grodman', model: 'common:person', at: [0.4, 1.95], rot: 90, opts: { top: 'jacket', topColor: '#3a3028', hair: 'curly', hairColor: '#8a8580', height: 1.76 }, name: '그로드먼 씨',
      look: '슬리퍼 차림의 그로드먼 씨가 약병 선반 곁에 서서 시가를 굴린다. "덴질이 수상한 놈 칸에 들어가는 건 천재라서지. 서사시를 읽어 주는데 셋째 줄에 \'죽음\'이 나오더군. 참 병적인 주제를 고르는 놈이야."',
      looks: [
        { if: 'denzil_open', text: '"두 아내라." 그로드먼 씨가 소리 없이 웃는다. "중혼죄면 포틀랜드 감옥행이지. 이제 그놈은 내 손안이야." 그러고는 혼잣말처럼 덧붙였다. « I can lay my hand on him now. » 누구 말이냐고 물었지만 그는 웃기만 했다.' },
        { if: 'ask.mortlake', text: '"모틀레이크가 4시 25분에 고리를 풀고 나갔다고 했지. 그 뒤론 밖에서 아무도 못 들어왔다고 자네가 확인했고. 덴질은 9시 반에 밖에 있었어. 그러니 덴질이 숨기는 건 다른 거야. 밀린 하숙비? 그건 크롤 부인이 거리에다 대고 떠들어 대니 비밀도 아니지."' },
      ],
      actions: [{ label: '덴질이 그날 아침 살인과 얽혔을지 묻는다', if: '!ask.mortlake', set: 'ask.mortlake', say: '그로드먼 씨가 증언 기록을 톡 친다.' }] },
  ],
  solution: '46번지 / 경련 알리러 / 덴질 / 두 아내. 그다음 복도 쪽 문에서 "인사하고 나간다".',
  hints: [
    '책상의 일정 수첩, 덴질의 원고와 24판, 소버린과 키티의 쪽지를 살피고, 제인에게 근무 시간을, 그로드먼 씨에게 덴질과 살인의 관계를 물어보세요. 가방의 증언 기록도 다시 읽으세요.',
    '12월 4일 10시의 약속과 원고 여백의 연필 메모가 가던 곳과 까닭을, 제인의 시간이 "제인 보러"를 지웁니다. 24판의 문장은 원고 어디에 있나요? 키티와 제인은 덴질을 뭐라고 부르나요? 4시 25분 뒤의 현관과 크롤 부인의 고함을 떠올리세요.',
    '12월 4일 10시의 약속과 원고 여백의 메모가 그날 아침 간 곳과 까닭을, 제인의 근무 시간이 "제인 보러"를 지웁니다. 24판의 문장이 원고 어디에 있는지로 그로드먼 책의 글을 정하고, 키티와 제인이 덴질을 뭐라 부르는지와 4시 25분 뒤의 현관을 이어 숨기는 것을 정하세요. 칸을 채우면 복도 쪽 문에서 인사하고 나갑니다.',
  ],
  fragment: {
    title: '쥐고 흔드는 법',
    text: '덴질 캔터콧은 그날 아침 9장 원고 대신 경련 난 오른손을 들고 46번지로 오던 길이었다. 그로드먼 씨의 명성 높은 책을 쓴 것도 그였다. 그리고 그는 두 여자 — 제인과 키티 — 의 남편이었다.<br><br>"사람은 누구나 숨기는 게 있네. 그걸 알면 쥐고 흔들 수 있지." 그로드먼 씨는 중혼죄라는 칼자루를 쥐고 흡족해했다.<br><br>나오는 길에 그가 중얼거렸다. « I can lay my hand on him now. » 누구 말이냐고 물었지만 그는 소리 없이 웃기만 했다.',
  },
});
