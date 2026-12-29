// 〈수정 마개〉 방 11: 니스의 호텔 129·130호 — 다 뒤져도 꽝, 피울 것은 벽난로 선반으로. 국가 띠를 찢어($maryland) 마개를 꺼내고, 그 마개를 판정한다(선택 3칸).
// 근거: design/puzzles/12-crystal-stopper.md 「방 11」, design/themes/12-crystal-stopper.md 「방 11」(10.0 × 5.6), 원작 X·XI. 검사: tools/puzzles/12-crystal-stopper/room11.py
// 되돌아가기 읽는 곳: $maryland(방 3′) → 봉지 띠를 찢는 행동. 수위: 클로로포름은 암전 뒤, 도브레크는 담요 속 숨소리로만(설계서 0절).
G.registerRoom('12-crystal-stopper', 11, {
  title: '니스의 호텔',
  place: '니스 언덕 호텔 129·130호',
  intro: '3월 10일 정오, 니스 언덕의 큰 호텔 129호. 클라리스가 아침에 뒤진 방이다. 클로로포름에 잠든 도브레크를 담요에 말아 두고, 이번엔 내가 처음부터 다시 살핀다.',
  view: 'top',   // 129호와 130호, 이중문으로 이어진 두 방
  size: [10.0, 5.6], height: 3.5, cut: 's',
  floor: '#b07a6a', floorTile: 0.6, floorStyle: 'boards', wall: '#e8dcc0', skirting: 0xc9a44a,
  partitions: [{ from: [4.65, 0], to: [4.65, 5.6], gaps: [[1.3, 2.7]], t: 0.5, h: 2.6 }],
  mood: 'day',
  ambience: ['sea', 'crowd'],
  lights: [{ at: [7.3, 2.0, 5.2], color: '#fff4dc', power: 1.0, range: 6 }],
  start: [6.3, 4.6],
  startItems: ['memo11'],
  items: {
    memo11: {
      name: '클라리스의 메모', model: 'theatre-telegram',
      look: `<div class="paper">오늘 아침 도브레크가 나간 사이 129호를 뒤지며 적은 것(클라리스).
· 여행 가방, 칸 있는 트렁크, 서류 가방 주머니 — 없음
· 옷장, 책상, 욕실, 옷방 — 없음
· 발코니 문턱의 구겨진 종이 — 빈 종이(미끼)
돌아온 그는 내가 뒤진 자리마다 웃었다. « Vous ne brûlez pas… » (아직 멀었소…)
소탁자 앞에서만 웃음을 멈추고 말했다. « Sur ce petit guéridon… de quoi lire, de quoi écrire, de quoi fumer, de quoi manger… » (이 작은 소탁자에… 읽을 것, 쓸 것, 피울 것, 먹을 것이…)
그러고는 점심상을 차리게 하며 소탁자 위의 것들을 치웠다.</div>`,
    },
    hstopper: {
      name: '담뱃잎 속의 수정 마개', model: 'hollow-stopper',
      look: '노란 봉지의 담뱃잎 사이에서 나온 크리스털 마개. 여러 면으로 깎은 머리, 가운데 목까지 금박. 앙기앵의 그것과 꼭 같은 모양이다.',
      actions: [
        { label: '줄기를 손톱으로 훑는다', if: '!stem', set: 'stem', say: '줄기 밑동까지 매끈하다. 긁힘이 없다.' },
        { label: '줄기 밑동을 쥐고 돌려 본다', if: '!base', set: 'base', say: '꿈쩍도 하지 않는다. 통짜 줄기다.' },
        { label: '금박이 끝나는 선을 쥐고 돌려 본다', if: '!opened', set: 'opened', give: 'fakelist', say: '금박 면이 끝나는 높이에 머리카락만 한 선이 마개를 가로로 가른다. 돌렸다. 돌아간다! 머리가 빠지고, 속 빈 자리에 공처럼 뭉친 박엽지 한 장.' },
      ],
    },
    fakelist: {
      name: '27인 명단', model: 'list-27',
      look: `<div class="paper">박엽지 한 장을 펴니 위에서 아래로 이름 스물일곱. 회계원의 반듯한 필체.
Langeroux · Dechaumont · Vorenglade · d’Albufex · Laybach · … · Victorien Mergy — 15 000 fr. · …
(나머지 줄과 액수는 흐린 잉크.)
맨 아래, 피 색깔의 서명. 왼쪽 위 모서리 한 조각이 찢겨 나갔다.</div>`,
    },
  },
  props: [
    // ── 129호 ──
    { id: 'gueridon', model: 'gueridon', at: [7.3, 3.4], rot: 0, opts: { cleared: true }, name: '원형 소탁자',
      look: '대리석 상판의 둥근 소탁자. 지금은 2인분 찬 점심과 얼음통의 샴페인, 파란 전보뿐이다. 메모에 적힌 네 가지 가운데 읽을 것, 쓸 것, 먹을 것은 곁 의자와 점심상에 있다. 피울 것만 보이지 않는다.' },
    { model: 'champagne-lunch', at: [7.3, 3.4], y: 0.75, rot: 0, deco: true },
    { id: 'tele', model: 'blue-telegram', at: [7.05, 3.25], y: 0.76, rot: 30, name: '파란 전보',
      look: '« Exécution aura lieu mardi matin. » 처형은 화요일 아침. 오늘은 일요일이다.' },
    { id: 'mantel', model: 'nice-mantel', at: [10.0, 3.6], rot: -90, opts: { packet: false }, name: '벽난로 선반',
      look: '흰 대리석 벽난로와 금테 거울. 선반에 파이프 둘과 노란 담배 봉지 하나. 소탁자에서 옮겨 온 피울 것이다.' },
    { id: 'packet2', model: 'maryland-packet', at: [9.82, 3.78], y: 1.12, rot: -90, if: 'torn', opts: { torn: true }, state: { stopper: '!got_hstopper' }, name: '찢은 봉지와 담뱃잎',
      look: '국가 띠를 찢고 펼친 노란 종이 위의 갈색 담뱃잎 더미.',
      actions: [{ label: '담뱃잎을 헤친다', if: '!got_hstopper', give: 'hstopper', say: '엄지와 검지로 담뱃잎 가닥 사이를 더듬었다. 딱딱하고 매끄러운 것. 수정 마개다.' }],
      lock: {
        id: 'stopper', log: '밑동에 긁힘이 없는 주문품이다. 금박 끝선을 열자 박엽지를 말아 뭉친 공이 나왔다. 이제 종이를 검증할 차례다.', type: 'choice', labels: ['이 마개는', '여는 곳', '속에 든 것'],
        slotOptions: [['견본', '주문품'], ['금박 끝선', '줄기 밑동', '머리 꼭대기'], ['박엽지 공', '아무것도']],
        answer: ['주문품', '금박 끝선', '박엽지 공'], maxTries: 3, button: '수첩에 적는다',
        prompt: '담뱃잎 속의 마개를 전에 본 것과 대조하자. 견본인지 주문품인지 가리고 열리는 자리와 속에 든 것을 찾자.',
      } },
    { id: 'packet', model: 'maryland-packet', at: [9.82, 3.78], y: 1.12, rot: -90, if: '!torn', name: '뜯지 않은 노란 봉지',
      look: '노란 종이로 싼 작은 정육면체. 국가가 붙인 띠: « MANUFACTURES DE L’ÉTAT / MARYLAND — 40 GR. / CONTRIBUTIONS INDIRECTES » (국영 담배 공장 / 메릴랜드 40그램 / 간접세 납부), 풀칠과 붉은 봉인, 날짜 도장. 국가가 봉한 것을 누가 뜯겠는가.',
      looks: [
        { if: '!$maryland&!has:marie', text: '봉인을 뜯기 전에 후작이 남긴 기록부터 확인하자. 지하 방의 걸상 곁에 떨어진 수첩 쪽을 챙겨야 한다.' },
        { if: '!$maryland&has:marie', text: '후작의 수첩 쪽을 챙겼다. 도브레크의 서재로 돌아가 책상을 수색표와 견주고, 벽난로 선반 화병에서 그 낱말을 마저 확인하자.' },
        { if: '$maryland&!torn', text: 'MARYLAND. "마리…" 도브레크가 3월 6일 아침 서재에서 20초 만에 챙겨 간 그 봉지다.' },
      ],
      actions: [
        { label: '수첩을 찾으러 지하 방으로', if: '!$maryland&!has:marie', revisit: 9 },
        { label: '도브레크의 서재로', if: '!$maryland&has:marie', revisit: 3 },
        { label: '국가 띠를 찢는다', if: '$maryland&!torn', set: 'torn', say: '« Rien dans les mains, rien dans les poches… » (손에도 없고, 주머니에도 없고…) 엄지로 띠를 찢고 노란 종이를 펼쳤다. 갈색 담뱃잎 더미.' },
      ] },
    { id: 'trunk', model: 'malle-cabine', at: [8.3, 3.0], rot: 0, state: { open: 'trunk.open' }, name: '칸 있는 트렁크',
      look: '캔버스에 너도밤나무 띠를 두른 트렁크.',
      actions: [{ label: '칸마다 뒤진다', if: '!trunk.open', set: 'trunk.open', say: '쟁반 칸, 바닥 칸, 안감 뒤까지. 셔츠와 양말뿐이다. 클라리스 말대로 없다.' }] },
    { id: 'bags', model: 'valise-sac', at: [9.3, 2.5], rot: -20, state: { open: 'bags.open' }, name: '서류 가방과 여행 가방',
      look: '소가죽 서류 가방과 카펫 천 여행 가방.',
      actions: [{ label: '주머니마다 뒤집는다', if: '!bags.open', set: 'bags.open', say: '의회 서류, 신문, 갈아입을 옷. 없다.' }] },
    { id: 'wallet', model: 'daubrecq-wallet', at: [9.53, 5.0], y: 1.385, rot: -90, opts: { open: true }, name: '도브레크의 지갑',
      look: '웃옷에서 꺼낸 검은 모로코가죽 지갑. 클럽에서 딴 지폐 뭉치, 보랑글라드의 주소, 가구 보관소 영수증, 파리행 침대권 둘, 의원증. 명단은 없다.' },
    { model: 'nice-secretaire', at: [9.75, 5.0], rot: -90, deco: true },
    { id: 'armoire', model: 'nice-armoire', at: [6.4, 0.33], rot: 0, state: { open: 'arm.open' }, name: '거울 옷장',
      look: '흰 칠에 금박, 거울 문.',
      actions: [{ label: '문을 열고 뒤진다', if: '!arm.open', set: 'arm.open', say: '외투, 셔츠, 모자 상자. 주머니와 상자 바닥까지. 없다.' }] },
    { id: 'balcony', model: 'nice-balcony-window', at: [7.3, 5.6], rot: 180, name: '발코니 창',
      look: '천사의 만이 내려다보이는 발코니. 문턱 너머 구겨진 종이 뭉치. 펴 보니 빈 종이다. 일부러 굴려 둔 미끼다.' },
    { id: 'bed', model: 'nice-bed', at: [8.3, 1.1], rot: 0, opts: { noBlanket: true }, name: '129호 침대',
      look: '이불이 벗겨진 침대. 담요는 도브레크를 마는 데 썼다. 담요 속 거친 숨소리. 그는 안경을 쓴 채다.' },
    { model: 'bergere', at: [5.45, 2.45], rot: 100, deco: true },
    { model: 'chloroform-mask', at: [7.7, 3.68], rot: 0, deco: true },
    // ── 이중문과 130호 ──
    { model: 'double-door-nice', at: [4.65, 2.0], rot: 90, opts: { open: true, through: true }, solid: false, deco: true },
    { model: 'nice-bed', at: [1.3, 1.1], rot: 0, deco: true },
    { model: 'wicker-trunk', at: [2.2, 3.6], rot: 0, deco: true },
    { model: 'nice-balcony-window', at: [2.2, 5.6], rot: 180, opts: { bait: false }, deco: true },
  ],
  solution: '주문품 / 금박 끝선 / 박엽지 공. 소탁자의 피울 것은 벽난로 선반의 노란 메릴랜드 봉지다. 띠를 찢고 담뱃잎을 헤치면 마개가 나온다. 줄기에 긁힘이 없으니 견본이 아니라 주문품이고, 줄기 밑동은 꿈쩍도 하지 않으며 금박 면이 끝나는 선에서 머리가 돌아가 열린다. 속에는 공처럼 뭉친 박엽지.',
  hints: [
    '클라리스의 메모를 읽고 소탁자를 보세요. 피울 것은 어디로 갔나요? 노란 봉지를 찢을 생각이 들지 않는다면, 도브레크가 3월 6일 아침 파리 서재에서 20초 만에 무엇을 가져갔는지 먼저 알아야 합니다(방 3).',
    '후작의 수첩 쪽을 들고 라마르틴 서재에 가 책상을 수색표와 견주면, 빠진 것과 그 이름이 나옵니다. 봉지에서 나온 마개는 줄기, 줄기 밑동, 금박 끝선을 차례로 만져 보세요. 방 6에서 적은 주문품의 표지를 떠올리세요.',
    '소탁자의 피울 것이 어디에서 왔는지 벽난로 선반의 봉지를 찾아 띠를 찢어 보세요. 나온 마개는 줄기의 긁힘 유무로 견본인지 주문품인지, 줄기 밑동과 금박 끝선을 차례로 만져 열리는 곳을, 열어 본 속에 든 것으로 마지막 칸을 정하면 됩니다.',
  ],
  fragment: {
    brief: '며칠을 쫓은 종이가 눈앞에 있다. 프라스빌은 돋보기를 집어 들었다. 질베르의 특사가 걸린 일이다.',
    title: '엑스트라 드라이',
    text: '박엽지를 펼쳤다. 이름 스물일곱, 맨 아래 피 색깔의 서명. 빅토리앵 메르지의 이름 앞에서 클라리스가 울음을 터뜨렸다. 나는 그제야 질베르를 살릴 수 있다고 믿었다. 도브레크를 고리버들 트렁크에 넣어 자동차로 보내고, 우리는 2시 반 기차로 파리를 향했다.<br><br>3월 11일 오후 5시, 경찰청 사무총장실. 프라스빌이 문을 잠그고 돋보기를 꺼냈다. "질베르의 특사는, 이 종이가 진짜일 때의 이야기요."',
  },
});
