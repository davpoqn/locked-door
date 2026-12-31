// 〈외딴섬의 귀신〉 방 0: 회사 사무실 — 주판의 알을 읽어 장부를 마감하고(숫자 4칸), 初代가 무늬처럼 친 로마자 HIGUCHI를 가나로 옮겨 그 이름으로 부른다(선택형 3칸).
// 근거: design/puzzles/07-kotou-no-oni.md 「방 0」, design/themes/07-kotou-no-oni.md 「방 0」, 원작 思出の一夜·古道具屋の客. 검사: tools/puzzles/07-kotou-no-oni/room00.py
G.registerRoom('07-kotou-no-oni', 0, {
  title: '회사 사무실',
  intro: '1924년 9월 25일 오후 다섯 시. 나는 회계원 미노우라다. 같은 회사에서 일하는 하쓰요에게 아홉 달째 말을 못 걸고 있다.',
  place: '회사 사무실',
  stand: [6.85, 3.52], face: 'w',   // 동쪽 트인 바닥에서 창가 타자기와 장부 책상이 있는 서쪽을 본다
  size: [8.0, 6.0], height: 3.3, cut: 's',
  floor: '#6a5a48', floorTile: 0.6, floorStyle: 'tile', wall: '#d8d0bc', skirting: 0x5a4532,
  mood: 'dusk',
  ambience: ['crowd', 'hum', 'tram'],
  lights: [
    { at: [2.0, 3.0, 2.0], color: '#ffd9a0', power: 0.9, range: 6 },
    { at: [5.6, 3.0, 3.6], color: '#ffd9a0', power: 0.9, range: 6 },
  ],
  start: [6.6, 5.0],
  items: {},
  props: [
    // ── 북쪽 창 셋(丸の内 빌딩) ──
    { model: 'parlor-window', at: [1.5, 0], rot: 0, opts: { open: false }, deco: true },
    { id: 'win', model: 'parlor-window', at: [4.0, 0], rot: 0, opts: { open: false }, name: '오르내리창',
      look: '창밖은 해가 진 마루노우치. 빌딩 창마다 불이 하나둘 켜지고, 아래 길로 노면전차가 종을 울리며 지나간다. 엘리베이터 벨이 복도에서 울린다. 퇴근 시각이다.' },
    { model: 'parlor-window', at: [6.5, 0], rot: 0, opts: { open: false }, deco: true },

    // ── 初代의 자리(창가) ──
    { id: 'hdesk', model: 'typist-desk', at: [1.5, 1.3], rot: 0, name: '하쓰요의 책상',
      look: '창가의 타이피스트 책상. 서랍 위에 영문 타자 교본이 꽂혀 있다. 교본의 연습 글은 모두 영어 문장이다(THE QUICK BROWN FOX…). 사람 이름을 치는 연습은 없다.' },
    { id: 'tw', model: 'typewriter', at: [1.5, 1.2], y: 0.71, rot: 0, name: '영문 타자기',
      look: `<p>끼워 둔 레터페이퍼에 같은 일곱 글자가 줄마다 되풀이되어 있다. 편지도 연습 글도 아니고, 그냥 무늬처럼.</p><div class="paper">HIGUCHI HIGUCHI HIGUCHI HIGUCHI HIGUCHI
HIGUCHI HIGUCHI HIGUCHI HIGUCHI HIGUCHI
HIGUCHI HIGUCHI HIGUCHI HIGU…</div>
<p>자판 위에는 일본 말을 로마자로 칠 때 보는 소리 대조표(헵번식)가 붙어 있다.</p>
<table><tr><td>하 HA</td><td>히 HI</td><td>후 FU</td><td>헤 HE</td><td>호 HO</td></tr>
<tr><td>사 SA</td><td>시 SHI</td><td>스 SU</td><td>세 SE</td><td>소 SO</td></tr>
<tr><td>카 KA</td><td>키 KI</td><td>쿠 KU</td><td>케 KE</td><td>코 KO</td></tr>
<tr><td>가 GA</td><td>기 GI</td><td>구 GU</td><td>게 GE</td><td>고 GO</td></tr>
<tr><td>타 TA</td><td>치 CHI</td><td>쓰 TSU</td><td>테 TE</td><td>토 TO</td></tr></table>` },
    { id: 'crumple', model: 'higuchi-letterpaper', at: [0.75, 1.85], rot: 30, opts: { crumpled: true }, name: '책상 밑의 구겨진 종이',
      look: '책상 밑에 떨어진 종이 뭉치. 펴 보니 어제 날짜의 업무 편지 밑에 또 HIGUCHI, HIGUCHI… 그녀는 어제도 이 글자를 쳤다가 구겨 버렸다. 회사의 거래처 명부에는 HIGUCHI라는 이름이 없다.' },
    { id: 'bag', model: 'tesage-bag', at: [1.875, 1.145], y: 0.71, rot: -12, name: '갈색 손가방',
      look: '하쓰요가 늘 곁에 두는 놋쇠 틀의 갈색 가죽 손가방. 출근해서도 책상 밑에 내려놓지 않고 꼭 손 닿는 곳에 둔다. 안에 얇은 책 같은 것이 든 듯 한쪽이 각져 있다.' },
    { id: 'hatsuyo', model: 'common:person', at: [1.5, 2.05], rot: 180, if: '!books_done',
      opts: { top: 'jacket', topColor: '#9a86b0', bottom: 'skirt', bottomColor: '#4e4660', hair: 'ponytail', hairColor: '#1d1714', height: 1.53 },
      name: '기자키 하쓰요',
      look: '연보라 서지 작업복에 손수 묶은 머리. 높고 흰 이마. 조금 등을 굽히고 타자를 친다. 계장이 장부를 마감하기 전엔 아무도 먼저 나가지 않는 것이 이 사무실의 버릇이라, 그녀도 아직 자리를 뜨지 않는다. 내 장부부터 끝내야 한다.' },
    { id: 'hatsuyo2', model: 'common:person', at: [1.5, 2.05], rot: 180, if: 'books_done',
      opts: { top: 'jacket', topColor: '#9a86b0', bottom: 'skirt', bottomColor: '#4e4660', hair: 'ponytail', hairColor: '#1d1714', height: 1.53 },
      name: '기자키 하쓰요',
      look: '장부가 마감되자 사무실 사람들이 하나둘 모자를 집어 든다. 하쓰요는 아직 타자기 앞에서 그 일곱 글자를 치고 있다. 사원 명부에 적힌 그녀의 이름은 ‘기자키 하쓰요’다. 그런데 종이 위의 HIGUCHI는 거래처도 연습 글도 아니다.',
      lock: {
        id: 'call', need: { seen: ['tw'], say: '하쓰요의 타자기에 끼운 종이와 소리 대조표를 먼저 보자.' }, log: 'HIGUCHI를 히, 구, 치로 읽었다. 명부의 성은 기자키인데 그녀는 히구치라는 부름에도 주저 없이 돌아봤다.', type: 'choice', labels: ['첫 소리', '둘째 소리', '셋째 소리'], button: '그 이름으로 불러 본다',
        slotOptions: [['하', '히', '후', '호', '시'], ['쿠', '구', '고', '기', '가'], ['쓰', '키', '치', '시', '테']],
        answer: ['히', '구', '치'], maxTries: 3,
        prompt: '퇴근 전에 한 번만 불러 보자. 하쓰요가 친 로마자를 대조표에서 소리대로 옮기면 어떤 이름일까?',
      } },

    // ── 다른 책상(분위기) ──
    { model: 'typist-desk', at: [3.9, 1.3], rot: 0, deco: true },
    { model: 'typist-desk', at: [6.5, 1.3], rot: 0, deco: true },

    // ── 내 자리 ──
    { id: 'mdesk', model: 'typist-desk', at: [5.0, 3.7], rot: 0, name: '내 책상',
      look: '회계 클러크의 책상. 오늘 마감할 수출 송장 철이 놓여 있다. 첫 장은 ‘칠보 꽃병 한 쌍’ — 노란 바탕에 검은 나비가 날던 그 무늬를 송장 그림으로만 보았다. 셈은 이미 끝났고, 답은 주판 위에 놓여 있다.' },
    { id: 'soro', model: 'soroban', at: [5.275, 3.788], y: 0.71, rot: -40, name: '주판(다섯 알)',
      look: `<p>윗알 하나, 아랫알 다섯인 주판. <b>가름대 쪽으로 붙은 알만 센다. 윗알 하나는 5, 아랫알 하나는 1.</b> 점이 찍힌 자리가 일의 자리다.</p>
<div class="paper">천의 자리 — 윗알은 위에 그대로, 아랫알 하나가 가름대에 붙었다
백의 자리 — 윗알이 가름대로 내려왔고, 아랫알은 모두 아래에
십의 자리 — 윗알은 위에, 아랫알 둘이 가름대에
일의 자리 — 윗알이 내려왔고, 아랫알 셋이 가름대에</div>` },
    { id: 'ledger', model: 'sales-ledger', at: [4.776, 3.746], y: 0.71, rot: 82, name: '출납장',
      look: '오늘 치 수출 송장의 합계를 옮겨 적는 칸만 비어 있다. "주판 그대로 장부에 옮겨 적고 퇴근하게." 계장의 말이다.',
      looks: [{ if: 'books_done', text: '합계 칸에 ‘금 일천오백이십팔 엔’을 적고 도장을 찍었다. 장부를 덮었다.' }],
      lock: {
        id: 'books', need: { anySeen: ['soro'], say: '책상에 놓인 주판을 읽고 출납장에 옮기자. 어느 쪽이 일의 자리일까?' }, log: '왼쪽부터 천, 백, 십, 일의 자리다. 1,528엔을 적고서야 책상을 떠날 수 있었다.', type: 'digits', labels: ['천', '백', '십', '일'], answer: '1528', maxTries: 3, button: '합계를 적는다',
        prompt: '가름대에 붙은 알만 세자. 점이 찍힌 자리를 일의 자리로 읽으면 모두 몇 엔인가?',
        then: { set: 'books_done', say: '장부를 덮었다. 계장이 모자를 집어 들며 "수고했네" 한다. 창가의 타자 소리는 아직 그치지 않았다.' },
      } },
    { id: 'techo', model: 'techo-notebook', at: [5.084, 3.502], y: 0.71, rot: 18, name: '내 수첩',
      look: '갈색 가죽 수첩. 소설 줄거리와 연극 표, 그리고 쓰다 만 시 몇 줄. 그녀에 관해 적은 것은 아직 이름 하나뿐이다 — 기자키 하쓰요.' },
  ],
  solution: '출납장 1528(1·5·2·8). 부르는 이름은 히·구·치 — 히구치. 그녀는 명부의 성(기자키)이 아닌 이 이름에 망설임 없이 대답한다.',
  hints: [
    '먼저 내 책상의 주판을 읽어 출납장에 합계를 적으세요. 장부를 덮으면 하쓰요에게 말을 걸 수 있습니다. 그다음 하쓰요 자리의 타자기와 책상 밑의 구겨진 종이를 보세요.',
    '주판은 가름대에 붙은 알만 세고, 윗알 하나가 5, 아랫알 하나가 1입니다. HIGUCHI는 영어가 아니라 로마자로 친 일본 이름입니다. 타자기의 대조표에서 한 소리에 붙는 글자 수가 언제 달라지는지 살펴보세요.',
    '장부는 주판의 가름대에 붙은 알만 읽어 윗알은 5, 아랫알은 1로 세어 네 자리 숫자로 적으세요. 부르는 이름은 HIGUCHI를 소리 단위로 나눈 세 소리를 타자기 대조표에서 하나씩 찾아 순서대로 채웁니다. 그녀가 망설임 없이 대답하는 이름이 명부의 성인지 아닌지도 단서입니다.',
  ],
  fragment: {
    brief: '출납장은 닫았지만 타자기 소리가 마음에 남았다. 내가 종이에 찍힌 대로 부르니 그녀가 고개를 들었다.',
    title: '“왜요?”',
    text: '"히구치 씨."<br><br>그 이름을 입속으로 굴려 보다가 나도 모르게 소리 내어 불렀다. 그녀는 고개도 들지 않고 대답했다. “왜요?”<br><br>그러고는 퍼뜩 손을 멈추었다. 얼굴이 귀까지 붉어졌다. 그녀는 종이를 홱 뽑아 구겨 버리고, 나는 무슨 짓을 했는지 몰라 서 있었다. 명부의 성은 기자키. 그런데 그녀는 다른 성에, 오래 불려 온 이름처럼 대답했다.<br><br>그날 저녁 우리는 처음으로 같은 엘리베이터를 타고 내려가 전차 정류장까지 걸었다. 그녀는 스가모 쪽, 나는 와세다 쪽. 이날부터 꼭 아홉 달 뒤에 모든 것이 끝난다는 것을, 나는 아직 몰랐다.',
  },
});
