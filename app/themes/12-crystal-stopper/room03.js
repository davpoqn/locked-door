// 〈수정 마개〉 방 3: 도브레크의 서재(①대수색, 3′ 틀린 그림) — 다 뒤져도 없는 방에서 편지와 수색표로 숨긴 곳을 좁힌다(선택 3칸).
// 되돌아가기 셋: 술병 마개 ← 방 6 쪽지($twisted), 연금 영수증 ← 방 8 루슬로 편지($hand), 3′ 빠진 봉지 ← 방 9 후작의 수첩 쪽(글자 8칸 → $maryland).
// 근거: design/puzzles/12-crystal-stopper.md 「방 3」, design/themes/12-crystal-stopper.md 「방 3」, 원작 II·III·VI·IX·XI. 검사: tools/puzzles/12-crystal-stopper/room03.py
G.registerRoom('12-crystal-stopper', 3, {
  title: '도브레크의 서재',
  place: '도브레크의 서재',
  intro: '형사들이 빈손으로 돌아간 밤, 도브레크는 웃으며 침실로 올라갔다. 커튼 뒤에서 나오니 서재에는 나 혼자다.',
  view: 'fp', stand: [2.4, 4.5], face: 'n',
  size: [6.0, 6.0], height: 4.0, cut: 's',
  floor: '#6e5232', floorTile: 0.5, floorStyle: 'boards', wall: '#6e2a26', skirting: 0x3d1b12,
  mood: 'lamp',
  ambience: ['gaslamp', 'clock'],   // 불 소리는 불이 실제로 탈 때 space.js 가 얹는다
  lights: [{ at: [2.4, 1.3, 3.0], color: '#ffe2a0', power: 1.0, range: 4 }],
  start: [2.4, 4.6],
  startItems: ['sheet'],
  items: {
    sheet: {
      name: '수색표', model: 'notebook-981',
      look: `<div class="paper"><b>수색표</b> — 프라스빌의 수색(여섯 번)과 빅투아르와 나의 구역 수색
· 마루판, 몰딩, 벽 두드림: 형사들. 없음
· 천장 전등, 전구 구리 소켓까지: 나. 없음
· 서가: 책마다 흔들고 제본 안쪽까지: 형사들. 없음
· 액자, 시계, 조각 받침, 커튼 단, 전화기, 스위치: 나와 빅투아르. 없음
· 술병 세트: 병 넷, 마개 넷을 뽑아 봄: 프라스빌. 모두 통짜. 없음
· 책상 서랍 셋(가짜 열쇠): 프라스빌. 서류철, 연금 영수증. 없음
· <b>책상 위</b>: 프라스빌이 직접 앉아 하나하나 손에 들었다. 장부 셋, 잉크병, 우표 상자, 해포석 파이프 둘, 메릴랜드 봉지 셋(뜯은 것 둘, 뜯지 않은 노란 새 봉지 하나), 수화기 둘인 전화기, 흩어진 종이와 단검, 세워 둔 공책, 금빛 머리 마개 유리병, 초록 갓 탁상 등. 없음
· 찾는 것(프라스빌의 말): 운하 회사 편지지, 박엽지 한 장.</div>`,
    },
    note6: { name: '구겨진 쪽지', model: 'english-note', look: '앙기앵 서재 휴지통에서 클라리스가 주운 쪽지. « Évidez le ███████ à l’intérieur… » (…의 속을 파내라.) 낱말 하나가 잉크에 덮였다.' },
    rousselot: { name: '루슬로 자매의 편지', model: 'rousselot-letter', look: '연보라 편지지. « Il faut avoir toute confiance dans le porteur de ce mot… » (이 쪽지를 가져가는 사람을 전적으로 믿으세요.) 서명은 Euphrasie Rousselot.' },
    marie: { name: '후작의 수첩 한 쪽', model: 'notebook-981', look: '모르트피에르 지하 방에서 주운 수첩 한 쪽. « Marie… Marie… » 그리고 « sur la table même de votre cabinet » (바로 당신 서재 책상 위).' },
  },
  props: [
    { id: 'desk', model: 'daubrecq-desk', at: [3.0, 2.8], rot: 0, opts: { lit: true }, state: { open: 'drawer', missing: 'has:marie' }, name: '도브레크의 책상',
      look: '마호가니 평판 책상에 녹색 가죽 상판, 초록 갓 탁상 등. 책상 위는 수색표에 적힌 그대로다. 끝에 세운 공책에 굵게 « 9 — 8 = 1 ». 아홉이 들어와 여덟이 나갔으니 하나가 남았다는 셈, 커튼 뒤의 나다.',
      looks: [
        { if: 'drawer', text: '서랍에는 서류철과, 매달 루슬로 자매에게 주는 연금 영수증 묶음.' },
        { if: 'has:marie', text: '책상 위가 지난번과 어딘가 다르다. 경비 형사 블랑숑은 오늘 아침 도브레크가 이 방에 20초 들렀다 갔다고 했다. 수색표와 하나하나 견주어 보자.' },
        { if: 'has:marie&cmp', text: '메릴랜드 봉지가 둘뿐이다. 뜯은 것 둘. <b>뜯지 않은 노란 새 봉지</b>가 놓였던 자리에 먼지 없는 네모 자국이 남았다.' },
      ],
      actions: [
        { label: '서랍을 연다', if: '!drawer', set: 'drawer', say: '가짜 열쇠로 서랍 셋을 열었다. 서류철과 영수증 묶음. 프라스빌이 뒤진 그대로다.' },
        { label: '뜯지 않은 노란 봉지를 들어 본다', if: '!has:marie&!held', set: 'held', say: '국가 띠가 풀칠, 봉인, 날짜 도장까지 그대로다. 손바닥에 올려 흔들어 보니 담뱃잎 속에서 무언가 아주 작게 구른 것도 같다. 기분 탓일까. 국가가 봉한 것을 누가 뜯겠는가. 제자리에 놓았다.' },
        { label: '수색표와 책상 위를 하나하나 견준다', if: 'has:marie&!cmp', set: 'cmp', say: '장부 셋, 잉크병, 우표 상자, 파이프 둘, 전화기, 단검, 공책, 금빛 마개 유리병, 탁상 등. 그리고 메릴랜드 봉지는 둘. 하나가 없다. 벽난로 선반의 화병에서 같은 봉지의 띠를 읽어 보자.' },
      ],
      lock: {
        id: 'search', need: { anySeen: ['letter'], say: '도브레크가 프라스빌에게 남긴 편지를 읽자. 수색할 때 놓친 일이 있을까?' }, log: '직접 하나씩 들어 본 건 책상 위 물건뿐이다. 편지대로면 프라스빌도 만졌다. 그대로 드러난 마개라면 놓치기 어렵다. 무언가에 넣었을까?', type: 'choice', labels: ['숨긴 곳', '그 물건은', '프라스빌은'],
        slotOptions: [['마루·벽 속', '천장·전등', '서가', '책상 위'], ['마개 그대로', '다른 것 속에'], ['만졌다', '손도 못 댔다']],
        answer: ['책상 위', '다른 것 속에', '만졌다'], maxTries: 3, button: '수첩에 적는다',
        prompt: '수색표에서 프라스빌이 직접 조사한 범위를 먼저 짚자. 편지대로라면 무엇을 어디에 어떻게 감춰야 들키지 않을까?',
      } },
    { id: 'letter', model: 'daubrecq-letter', at: [3.55, 3.0], y: 0.79, rot: 10, name: '프라스빌에게 남긴 편지',
      look: `<div class="paper">겉봉: « Monsieur Prasville, secrétaire général » (경찰청 사무총장 프라스빌 귀하). 봉하지 않았다. 일부러 읽으라는 듯이.

« À portée de ta main, mon bon Prasville ! Tu l’as touché !… »
(네 손 닿는 곳에 있다, 프라스빌. 너는 그걸 만졌다!)
— Daubrecq</div>` },
    { id: 'receipts', model: 'loot-list-113', at: [3.9, 2.55], y: 0.79, rot: -15, if: 'drawer', name: '루슬로 자매의 연금 영수증',
      look: '도브레크가 사촌 루슬로 자매에게 매달 주는 연금 영수증 묶음. 두 자매가 저마다 제 이름으로 서명했다. 외프라지(Euphrasie)는 성의 끝 글자 t를 곧게 내리긋는다. 아델라이드(Adélaïde)는 e의 끝을 말아 올리고 t의 밑을 오른쪽으로 굽힌다.',
      looks: [{ if: '$hand', text: '편지와 영수증에서 같은 소문자 둘을 얇은 종이에 본떴다.' }],
      use: { rousselot: { set: '$hand', say: '편지를 영수증 옆에 나란히 놓았다. « Euphrasie Rousselot ». 편지 끝의 e와 t를 영수증의 같은 글자 위에 포개 본다. 이름과 손버릇이 엇갈렸다면, 이 편지는 무엇을 뜻할까?' } } },
    { id: 'cave', model: 'cave-a-liqueur', at: [5.3, 1.1], y: 0.75, rot: -30, state: { unstoppered: 'cave.open' }, name: '오래된 술병 세트',
      look: '흑단 칠에 놋쇠 상감, 크리스털 병 넷과 마개 넷. 프라스빌이 마개를 하나씩 뽑아 보았다. 모두 통짜 크리스털이다.',
      looks: [{ if: '$twisted', text: '마개 넷과 책상 끝 금빛 머리 마개는 돌려도 돌아가지 않는다. 이 방에 마개 모양으로 숨긴 것은 없다.' }],
      actions: [{ label: '마개를 뽑아 본다', if: '!cave.open', set: 'cave.open', say: '마개 넷을 차례로 뽑아 불빛에 비춰 보았다. 맑은 통짜다. 병 속도 비었다.' }],
      use: { note6: { set: '$twisted', say: '"속을 파내라"는 쪽지를 떠올리며, 마개 넷과 책상 끝 금빛 머리 마개를 하나씩 쥐고 돌려 보았다. 어느 것도 돌아가지 않는다. 이음도 없다. 명단이 든 마개는 이 방에 마개 모양으로는 없다.' } } },
    { model: 'gueridon', at: [5.3, 1.1], rot: 0, deco: true },
    { id: 'vase0', model: 'tobacco-vase', at: [2.1, 5.72], y: 1.2, if: '!has:marie', name: '담배 봉지를 말리는 화병',
      look: '벽난로 선반의 청화 자기 화병. 뜯은 담배 봉지들을 꽂아 말린다. 접힌 두 노란 띠에 각각 ‘MARY····’와 ‘····LAND — 40 GR.’가 보인다.' },
    { id: 'vase', model: 'tobacco-vase', at: [2.1, 5.72], y: 1.2, if: 'has:marie', name: '담배 봉지를 말리는 화병',
      look: '뜯은 봉지 둘을 나란히 뒀다. 한 띠엔 ‘····LAND — 40 GR.’, 다른 띠엔 ‘MARY····’. 점 하나는 가려진 활자 한 자리다. 도브레크는 늘 같은 담배만 피운다.',
      looks: [{ if: '$maryland', text: 'Mary-land. 마리는 사람 이름이 아니었다. 도브레크가 20초 만에 가져간 것은 뜯지 않은 노란 봉지 하나다.' }],
      actions: [{ label: '니스의 호텔로 돌아간다', if: '$maryland', revisit: 11 }],
      lock: {
        id: 'maryland', log: '화병의 빈 봉지 두 장에서 앞과 뒤를 읽었다. MARYLAND. 이제 그 이름의 물건이 어디로 갔는지 찾아야 한다.', type: 'text', labels: ['1', '2', '3', '4', '5', '6', '7', '8'], answer: 'MARYLAND', maxTries: 5, button: '낱말을 맞춘다',
        reference(c) {
          if (!c?.st?.seen?.vase || !c.st.inv?.includes('marie')) return '';
          return '<details class="f-notes"><summary>화병에서 본 두 띠</summary><p>····LAND — 40 GR.</p><p>MARY····</p></details>';
        },
        prompt: '후작이 들은 말은 중간에 끊겼다. 노란 띠 두 장의 첫 칸을 맞추고 상표의 영문을 왼쪽부터 옮기자. 무게 표시는 뺀다.',
        then: { set: '$maryland', say: 'MARYLAND. "마리…"는 메릴랜드였다. 국가 띠를 두른 뜯지 않은 노란 봉지, 프라스빌이 열 번은 들었다 놓은 그것. 도브레크는 오늘 아침 그것을 챙겨 떠났다.' },
      } },
    { id: 'mirror', model: 'study-fireplace', at: [1.5, 6.0], rot: 180, name: '벽난로와 위 거울',
      look: '카라라 대리석 벽난로 위 금테 거울. 조금 전 이 거울에 도브레크의 얼굴이 비쳤다. 안경 위에 검은 알 코안경을 겹쳐 써서, 그의 눈은 한 번도 보이지 않았다.' },
    { id: 'curtain', model: 'glass-partition', at: [4.2, 6.0], rot: 180, name: '유리 칸막이와 벨벳 커튼',
      look: '식당과 나누는 유리 칸막이. 식당 쪽에 석류색 벨벳 커튼. 나는 저 뒤에 숨어 있었다. 도브레크는 들어오는 사람과 나가는 사람을 셌고, 하나가 모자랐다.' },
    { id: 'books', model: 'study-bookcase', at: [0, 1.6], rot: 90, opts: { searched: true }, name: '마호가니 서가',
      look: '송아지 가죽 제본이 빽빽하다. 형사들이 한 권씩 흔들고 제본 안쪽까지 갈랐다. 책 몇 권이 비스듬히 빠진 채다.' },
    { model: 'study-bookcase', at: [0, 4.4], rot: 90, opts: { searched: true }, deco: true },
    { model: 'round-window', at: [1.5, 0], rot: 0, opts: { night: true }, deco: true },
    { model: 'round-window', at: [4.5, 0], rot: 0, opts: { night: true }, deco: true },
    { model: 'desk-armchair', at: [3.0, 2.05], rot: 0, deco: true },
    { model: 'bergere', at: [3.7, 3.95], rot: 180, deco: true },
    { model: 'bergere', at: [0.7, 5.0], rot: 135, deco: true },
    { model: 'study-carpet', at: [3.0, 3.0], rot: 0, deco: true },
    { model: 'rotary-switch', at: [6.0, 4.1], rot: -90, deco: true },
    { model: 'electric-ceiling-light', at: [3.0, 3.0], y: 3.35, deco: true },
  ],
  solution: '책상 위 / 다른 것 속에 / 만졌다. 마루·벽·천장·서가는 형사들과 내가 뒤졌고, 프라스빌이 직접 앉아 하나하나 손에 든 것은 책상 위뿐이다. 편지대로라면 그는 그것을 만졌다. 마개 모양 그대로라면 마개 넷을 뽑아 본 그가 놓쳤을 리 없으니, 책상 위의 무언가 속에 들어 있다.',
  hints: [
    '수색표를 읽고 책상 위의 편지를 펴 보세요. 술병 세트와 서가도 직접 뒤져 보세요. 이 방에서 뒤지지 않은 곳이 있었나요?',
    '편지는 프라스빌에게 "네 손 닿는 곳에 있다, 너는 그걸 만졌다"고 말합니다. 수색표에서 프라스빌이 제 손으로 하나하나 만진 곳은 어디였나요? 이 방의 마개는 모두 뽑아 보았고 통짜였습니다.',
    '편지는 프라스빌이 손으로 만진 곳에 있다고 말합니다. 수색표에서 프라스빌이 직접 하나하나 손에 든 곳과 다른 사람이 뒤진 곳을 가르고, 마개는 이미 모두 뽑아 통짜였다는 점으로 숨긴 곳과 그 물건의 모양을 정하세요. (나중에 모르트피에르 지하 방에서 후작의 수첩 한 쪽을 얻어 돌아오면, 책상 위를 수색표와 다시 견주어 사라진 것을 찾고, 벽난로 선반 화병의 노란 띠에서 가려진 자리를 대조하세요.)',
  ],
  fragment: {
    brief: '도브레크의 말대로라면 프라스빌이 손에 들고도 그냥 내려놓은 게 있다. 탁자에 놓인 것이 모두 겉보기와 같았을까?',
    title: '손 닿는 곳',
    text: '책상 위, 무언가의 속. 가장 단순한 은신처가 가장 안전하다. 그러나 그 무언가가 무엇인지 나는 끝내 집어내지 못했다.<br><br>나는 4층 빅투아르의 방에 자리를 잡았다. 낮에는 안락의자에서 자고, 밤에는 집을 뒤졌다. 사흘째 저녁, 빅투아르가 하얗게 질려 돌아왔다. 과일가게에서 낯선 남자가 편지 한 통을 쥐여 주었다고 했다. 겉봉에는 아무것도 없었다.',
  },
});
