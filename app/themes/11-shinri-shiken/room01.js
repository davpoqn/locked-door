// 〈심리시험〉 방 1: 길과 현관 — 勝手口·縁側의 잠금, 옆집 딸의 琴과 格子戸 소리, 안쪽에 숨은 방울로 "그날 오후의 손님"이 어떻게 드나들었는지 적는다(선택형 3칸).
// 근거: design/puzzles/11-shinri-shiken.md 「방 1」, design/themes/11-shinri-shiken.md 「방 1」 배치표, 원작 2절(生垣, 콘크리트 담, 格子戸의 金属性の音, 漆喰 土間, 琴).
// 검사: tools/puzzles/11-shinri-shiken/room01.py
(() => {
  const PERSON = (id, at, rot, opts, name, look, extra) => Object.assign({ id, model: 'common:person', at, rot, solid: false, opts, name, look }, extra);
  const HEDGE = (x) => ({ model: 'ikegaki', at: [x, 4.28], rot: 0, deco: true });
  const OUTER = (x) => ({ model: 'kabe', at: [x, 7.8], rot: 180, opts: { outer: true }, deco: true });

  G.registerRoom('11-shinri-shiken', 1, {
    title: '길과 현관',
    intro: '다이쇼 13년 11월 7일 오후 두 시. 그저께 낮, 야마노테 저택가의 이 집 안방에서 노파가 살해되었고, 하숙하던 학생 사이토 이사무가 화분 밑의 돈을 복대에 넣었다가 붙잡혔다. 예심 판사 가사모리 선생이 서생인 내게 쪽지를 건넸다. “노파의 집에 가서 그날의 출입을 다시 한번 보고 오게.”',
    place: '노파의 집 앞',
    size: [10.92, 11.4], height: 2.6, cut: 'n', outdoor: true,
    floor: '#a08a66', floorStyle: 'earth', floorTile: 1.0,
    mood: 'day',
    ambience: ['wind'],
    start: [6.4, 2.6],
    partitions: [
      { from: [0, 7.8], to: [10.92, 7.8], gaps: [[5.46, 7.28]], h: 0.4, t: 0.1, color: '#6f6256' },
      { from: [4.55, 7.85], to: [4.55, 9.6], h: 1.1, color: '#b9a17a' },
      { from: [4.55, 9.6], to: [5.46, 9.6], h: 1.1, color: '#b9a17a' },
      { from: [5.46, 9.6], to: [5.46, 11.4], h: 1.1, color: '#b9a17a' },
      { from: [7.28, 7.85], to: [7.28, 11.4], h: 1.1, color: '#b9a17a' },
    ],
    items: {
      kenshozu: {
        name: '검증 약도 묶음', model: 'kensho-zu',
        look: '<div class="paper"><b>검증 약도</b> — 다이쇼 13년 11월 5일 (북을 위로)<svg class="sketch" viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;margin:4px 0 2px" font-size="11" fill="#3a3226"><g stroke="#3a3226" fill="none" stroke-width="2"><path d="M40 40 H150 M205 40 H250 V220 H40 V40"/></g><rect x="40" y="40" width="110" height="22" fill="#efe6d2" stroke="#3a3226" stroke-width="1.2"/><text x="95" y="55" text-anchor="middle">벽장</text><text x="178" y="33" text-anchor="middle">가운데 복도</text><path d="M178 37 V58" stroke="#3a3226" stroke-width="1" marker-end="url(#ar)"/><rect x="222" y="62" width="28" height="56" fill="#efe6d2" stroke="#3a3226" stroke-width="1.2"/><text x="236" y="80" text-anchor="middle">벽감</text><circle cx="236" cy="100" r="6" fill="none" stroke="#3a3226" stroke-width="1.4"/><text x="236" y="132" text-anchor="middle" font-size="9">화분</text><rect x="222" y="138" width="28" height="44" fill="#f6f0e2" stroke="#3a3226" stroke-width="1.2"/><text x="236" y="158" text-anchor="middle" font-size="9">벽감</text><text x="236" y="170" text-anchor="middle" font-size="9">옆 칸</text><g stroke="#3a3226" stroke-width="1"><path d="M60 220 V226 M90 220 V226 M120 220 V226 M150 220 V226 M180 220 V226 M210 220 V226 M40 226 H250"/></g><text x="145" y="242" text-anchor="middle">장지문</text><path d="M40 92 V212" stroke="#3a3226" stroke-width="5" stroke-opacity=".35"/><text x="26" y="152" text-anchor="middle" transform="rotate(-90 26 152)">맹장지 (다실 쪽)</text><path d="M45 52 L58 64 L45 76 L58 88" stroke="#7a5a1e" stroke-width="2.2" fill="none"/><text x="64" y="74" fill="#7a5a1e">병풍</text><rect x="134" y="118" width="22" height="22" rx="3" fill="#d9cdb4" stroke="#3a3226" stroke-width="1.2"/><text x="145" y="154" text-anchor="middle" font-size="10">화로</text><rect x="112" y="98" width="16" height="16" rx="3" fill="#e8dcc4" stroke="#3a3226"/><rect x="162" y="98" width="16" height="16" rx="3" fill="#e8dcc4" stroke="#3a3226"/><rect x="137" y="164" width="16" height="16" rx="3" fill="#e8dcc4" stroke="#3a3226"/><text x="182" y="111" font-size="9">방석</text><circle cx="60" cy="106" r="13" fill="none" stroke="#a3322a" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M54 100 L66 112 M66 100 L54 112" stroke="#a3322a" stroke-width="2.2"/><text x="47" y="135" fill="#a3322a" font-weight="700">× 쓰러진 자리</text><text x="47" y="147" fill="#a3322a" font-size="9">병풍 끝에서 한 자 남짓</text><text x="14" y="22" font-weight="700">북 ↑</text><defs><marker id="ar" markerWidth="6" markerHeight="6" refX="3" refY="5" orient="auto"><path d="M0 0 L3 6 L6 0" fill="#3a3226"/></marker></defs></svg><small>○ 화분 · 지그재그 병풍 · 점선 동그라미와 × = 피해자가 쓰러진 자리(<b>왼쪽 맹장지 바로 앞</b>)</small></div><p>그날 저녁 경찰이 안방을 검증하며 그린 약도의 사본. 뒤에 하녀의 진술 발췌가 묶여 있다. 순사가 "안에서 맞춰 보시라"며 건네주었다. 방 안에서 손에 들고 그 자리를 찾아보면 된다.</p>',
      },
    },
    props: [
      // ── 북쪽: 부호 저택의 콘크리트 담과 길 ──
      { id: 'hei', model: 'concrete-hei', at: [1.0, 0], rot: 0, name: '콘크리트 담',
        look: '맞은편 부호 저택의 높은 콘크리트 담. 창 하나 없이 동쪽으로 백 미터 넘게 이어진다. 이쪽 길을 내려다볼 눈은 없다. 낮에도 개 한 마리 지나지 않는다는 말이 과장이 아니다.' },
      { model: 'concrete-hei', at: [3.0, 0], rot: 0, deco: true },
      { model: 'concrete-hei', at: [5.0, 0], rot: 0, deco: true },
      { model: 'concrete-hei', at: [7.0, 0], rot: 0, deco: true },
      { model: 'concrete-hei', at: [9.0, 0], rot: 0, deco: true },
      { model: 'concrete-hei', at: [10.4, 0], rot: 0, opts: { tree: false }, deco: true },
      { id: 'pole', model: 'denchu', at: [2.2, 3.7], rot: 0, opts: { lit: false }, name: '전봇대 밑 길바닥',
        look: '전봇대 밑에서 길바닥을 내려다본다. 맑은 날이 이어져 흙이 바싹 말라 있다. 구두로 밟아도 먼지만 일 뿐 자국이 남지 않는다. 그날도 날이 맑았다고 한다.' },

      // ── 생울타리와 木戸 ──
      HEDGE(0.91), HEDGE(2.73),
      { id: 'hedge', model: 'ikegaki', at: [4.55, 4.28], rot: 0, name: '애기동백 생울타리',
        look: '분홍 애기동백 생울타리. 속에 푸른 대나무 살을 종려 끈으로 촘촘히 묶어 사람이 빠져나갈 틈이 없다. 양옆 집과도 이 생울타리로 갈라져 있다.' },
      HEDGE(8.19), HEDGE(10.01),
      { id: 'kido', model: 'kido', at: [6.37, 4.28], rot: 180, opts: { open: true }, solid: false, name: '나무 쪽문',
        look: '생울타리 사이의 간소한 나무 쪽문. 순사가 열어 두었다. 문짝에는 소리 나는 것이 아무것도 달려 있지 않다. 기둥의 문패는 비바람에 바래 글자를 읽을 수 없다.' },

      // ── 집 앞면 ──
      OUTER(0.91), OUTER(2.73), OUTER(4.55), OUTER(8.19), OUTER(10.01),
      { id: 'gate', model: 'koushido', at: [6.37, 7.8], rot: 0, state: { open: 'gate_open', ring: 'loud&!quiet' }, name: '현관 격자문',
        look: '가는 삼나무 살에 간유리를 댄 미닫이. 길 쪽에서 보면 어느 집에나 있는 평범한 격자문이다.',
        looks: [
          { if: 'loud', text: '수첩: 보통으로 열면 <b>‘드르륵, 딸랑’</b>. 쇠바퀴가 쇠 레일을 긁고 방울이 울린다. 생울타리 너머 옆집까지 들릴 소리다.' },
          { if: 'quiet', text: '수첩: 문짝을 조금 들어 올린 채 천천히 끌면 쇠바퀴가 레일에 닿지 않고, 방울도 거의 흔들리지 않는다. <b>소리를 아는 사람만</b> 이렇게 연다.' },
          { if: 'loud|quiet', text: '안으로 들어서서 올려다보니 문 위 상인방 안쪽에 놋쇠 방울이 매달려 있다. 문짝 아래에는 쇠바퀴와 쇠 레일. <b>길 쪽에서는 방울도 레일도 보이지 않는다.</b>' },
        ],
        actions: [
          { label: '보통으로 열어 본다', if: '!loud', set: 'loud,gate_open', say: '손잡이를 잡고 여느 집 문처럼 열었다. ‘드르르륵, 딸랑’. 생각보다 훨씬 큰 쇳소리에 나도 모르게 손을 멈췄다. 순사가 웃는다. "다들 그럽니다. 처음엔 저도 놀랐지요."' },
          { label: '들어 올리듯 천천히 끌어 본다', if: 'loud&!quiet', set: 'quiet', say: '문짝을 닫고, 이번에는 손잡이를 조금 들어 올린 채 한 치씩 끌었다. 살금, 살금. 쇠바퀴가 레일에서 뜨고 방울은 몸을 떨 뿐 울지 않는다. 이렇게 열려면 이 문에 무엇이 달려 있는지 미리 알아야 한다.' },
        ] },

      // ── 玄関 안 ──
      { id: 'doma', model: 'genkan', at: [6.37, 8.7], rot: 180, solid: false, name: '현관 봉당',
        look: '회반죽을 단단히 다져 굳힌 봉당과 느티나무 디딤마루, 마루 귀틀. 경찰 말로는 그날 저녁 봉당에서 발자국을 하나도 찾지 못했다고 한다. 손님은 여기서 구두를 벗고 올라갔을 것이다.',
        actions: [{ label: '봉당을 구두 뒤꿈치로 눌러 본다', if: '!pressed', set: 'pressed', say: '뒤꿈치로 힘주어 비벼 보았다. 돌처럼 단단해서 흙먼지조차 묻어나지 않는다. 바깥의 마른 길에서 들어온 신발이 무슨 자국을 남기겠는가.' }] },
      { id: 'geta', model: 'getabako', at: [5.05, 8.45], rot: 90, state: { open: 'getaopen' }, name: '신발장',
        look: '봉당 옆의 삼나무 신발장.',
        looks: [{ if: 'getaopen', text: '노파의 게다와 조리, 하녀의 게다. 순사 말로는 노파는 거의 바깥에 나가지 않고 하루 종일 안방에 웅크리고 지냈다고 한다.' }],
        actions: [{ label: '문을 열어 본다', if: '!getaopen', set: 'getaopen', say: '널문을 열었다. 신발 몇 켤레가 가지런하다.' }] },
      { model: 'denki-kasa', at: [6.37, 9.4], y: 1.98, opts: { lit: false }, deco: true },
      { id: 'fusumaW', model: 'fusuma', at: [5.46, 10.5], rot: 90, name: '현관방 서쪽 맹장지',
        look: '현관방 서쪽 맹장지. 이 너머가 사이토가 1년째 세 들어 사는 다다미 여섯 장짜리 방이다. 경찰의 가택수색이 끝난 뒤 그대로 두었다고 한다.' },
      { id: 'fusumaS', model: 'fusuma', at: [6.37, 11.4], rot: 180, name: '안으로 가는 맹장지',
        look: '현관방 남쪽 맹장지. 가운데 복도를 지나면 노파의 안방과 다실이다. 맹장지 틈에 경찰의 봉인 종이를 뗀 자국이 있다. 그날 저녁 검증이 끝난 뒤로 안방은 봉인되어 있었고, 오늘 선생의 허락으로 처음 연다.',
        lock: {
          id: 'genkan1', log: '부엌 뒷문과 툇마루의 잠금, 옆집 딸의 거문고 소리를 따져 보았다. 그날 오후 드나들 수 있었던 길은 현관 격자문뿐이고, 사이토 말고 다른 손님이 있었다면 격자문을 소리 없이 여닫았을 것이다. 그 손님은 이 집에 와 본 적이 있는 사람이다.', type: 'choice', button: '수첩에 적고 안으로',
          labels: ['그날 오후 드나들 수 있었던 길', '사이토 말고 다른 손님이 있었다면, 격자문을', '그 손님은 이 집에'],
          slotOptions: [
            ['현관 격자문', '부엌 뒷문', '툇마루 유리문'],
            ['보통으로 열었다', '소리 없이 여닫았다'],
            ['처음 왔다', '와 본 적이 있다'],
          ],
          answer: ['현관 격자문', '소리 없이 여닫았다', '와 본 적이 있다'], maxTries: 3,
          prompt: '11월 5일 <b>정오부터 사이토가 돌아온 네 시까지</b>, 바깥에서 이 집 안으로 들어올 수 있었던 길은 어디였나. 사이토 말고 다른 손님이 있었다면 그는 격자문을 어떻게 지났고, 이 집에 와 본 사람이었나.',
        } },

      // ── 사람 ──
      PERSON('junsa', [7.9, 6.0], 180, { top: 'jacket', topColor: '#1f2430', bottomColor: '#1f2430', hat: 'kepi', hatColor: '#1f2430', hair: 'short', hairColor: '#1a1816', height: 1.68 }, '순사',
        '관할 경찰서의 젊은 순사. 그저께 저녁부터 번갈아 이 집을 지킨다. 수첩을 꺼내 들고 있다.', {
          looks: [
            { if: 'q_back', text: '수첩: <b>부엌 뒷문</b> — 정오에 술가게 사환이 주문을 받고 돌아갈 때 노파가 손수 버팀막대를 걸었다. 경찰이 왔을 때도 그대로 걸려 있었다.' },
            { if: 'q_engawa', text: '수첩: <b>툇마루 유리문</b> 넉 짝 — 모두 안쪽 나사 잠금쇠가 잠겨 있었다. 정원 쪽 검증 때 순사가 안에서 풀었다.' },
            { if: 'q_saito', text: '수첩: 사이토는 <b>아침 여덟 시</b>에 학교에 가서 <b>네 시쯤</b> 돌아와 안방에서 노파를 보았고, 네 시 이십 분께 파출소로 달려왔다. 그 뒤로는 경찰이 집을 지켰다.' },
          ],
          actions: [
            { label: '검증 약도를 받는다', if: '!got_kenshozu', give: 'kenshozu', say: '"판사님께서 보시고 싶어 하던 약도입니다. 저녁에 현장에서 그린 것이지요. 안에 들어가시면 맞춰 보십시오." 순사가 접힌 미농지를 건넨다.' },
            { label: '부엌 쪽 문단속을 묻는다', if: '!q_back', set: 'q_back', say: '"부엌 뒷문 말씀이지요. 그날 정오에 술가게 사환이 주문을 받으러 왔습니다. 할멈이 손수 주문을 받고, 사환이 나가자마자 안에서 버팀막대를 걸더랍니다. 우리가 왔을 때도 그대로였습니다. 그 뒤로 거기로 드나든 사람은 없어요."' },
            { label: '정원 쪽 문단속을 묻는다', if: '!q_engawa', set: 'q_engawa', say: '"툇마루 유리문은 넉 짝 다 안쪽 나사가 잠겨 있었습니다. 정원을 보려고 제가 안에서 풀었으니 틀림없습니다. 이 집은 생울타리라 담을 넘을 데도 없고요."' },
            { label: '사이토가 돌아온 때를 묻는다', if: '!q_saito', set: 'q_saito', say: '"아침 여덟 시에 학교에 가서 네 시쯤 돌아왔다고 합니다. 학교 일로 저녁까지 있을 참이었는데 일이 일찍 끝났다나요. 옆집 따님도 그 무렵 문소리를 들었다더군요. 사이토는 안방에서 할멈을 보고 네 시 이십 분께 파출소로 뛰어왔습니다. 복대 얘기는 아시지요?" 순사가 어깨를 으쓱한다.' },
          ],
        }),
      PERSON('musume', [1.8, 3.0], 90, { top: 'coat', topColor: '#7a4a5a', bottom: 'skirt', bottomColor: '#3a2a30', hair: 'bob', hairColor: '#1e1814', skin: '#f3dcc8', height: 1.5 }, '옆집 딸',
        '서쪽 옆집의 딸. 생울타리 너머가 그 집 툇마루다. 순사에게 불려 나와 몇 번째인지 모를 이야기를 또 한다.', {
          looks: [{ if: 'q_koto', text: '수첩: 옆집 딸 — 그날 <b>한 시부터 네 시 가까이</b> 툇마루에서 거문고. 노파 집 격자문은 열 때마다 ‘드르륵, 딸랑’ 하고 옆집까지 들린다. 정오 뒤로 그 소리는 <b>네 시쯤 사이토 때 한 번뿐</b>. 처음 오는 손님은 하나같이 그 소리에 놀라 멈칫한다.' }],
          actions: [{ label: '그날 오후의 일을 묻는다', if: '!q_koto', set: 'q_koto', say: '"그날은 한 시 무렵부터 툇마루에서 거문고를 탔어요. 발표회가 가까워서요. 저 댁 격자문은 열 때마다 드르륵, 딸랑 하고 우리 집 툇마루까지 울려요. 거문고를 타면서도 다 들려요."<br>"정오 뒤로는요?" "네 시 조금 전에 한 번뿐이에요. 사이토 씨가 학교에서 돌아오셨나 했지요. 그 전에는 한 번도…."<br>"처음 오는 손님은 다들 그 소리에 깜짝 놀라 멈춰 서세요. 주문받으러 오는 가게 사환들도 처음엔 그랬어요. 저 댁 할머니는 그래서 기름도 안 치셨다나 봐요. 도둑이 들면 알 수 있게."' }],
        }),
    ],
    solution: '현관 격자문 / 소리 없이 여닫았다 / 와 본 적이 있다. 부엌 뒷문은 정오에 노파가 버팀막대를 걸었고, 툇마루 유리문은 모두 안에서 잠겨 있었다. 사이토 말고 다른 손님이 격자문을 지났다면 옆집 딸이 들었어야 하는데 듣지 못했다 — 들어 올리듯 천천히 끌었다는 뜻이다. 그러려면 방울과 쇠바퀴를 미리 알아야 하는데, 그것들은 안쪽에 있어 처음 온 사람은 모른다.',
    hints: [
      '순사에게 부엌 뒷문과 툇마루 유리문의 문단속을 묻고, 옆집 딸에게 그날 오후에 들은 소리를 물으세요. 격자문은 직접 열어 보세요. 열어 본 뒤에는 문을 다시 조사해 안쪽을 보세요.',
      '정오 뒤로 부엌 뒷문과 툇마루는 안에서 잠겨 있었습니다. 격자문은 보통으로 열면 옆집까지 들리는데, 옆집 딸은 네 시쯤 사이토 때 한 번만 들었습니다. 방울은 안쪽에 있어 길에서는 보이지 않고, 처음 온 사람은 다 소리에 놀랍니다.',
      '부엌 뒷문과 툇마루는 정오 뒤 안에서 잠겨 있었으니 남는 길을 정하세요. 옆집 딸은 4시쯤 사이토 때 한 번만 소리를 들었다고 했습니다. 다른 손님이 같은 문을 지났다면 어떻게 열었어야 하는지, 그러려면 안쪽에 있는 방울과 쇠바퀴를 알고 있어야 하는지를 이어 세 칸을 채우세요.',
    ],
    fragment: {
      title: '소리 없는 손님',
      text: '수첩을 덮고 격자문을 다시 한 번 천천히 끌어 보았다. 방울은 끝내 울지 않았다.<br><br>그날 오후 이 문을 소리 없이 지난 사람이 있다면, 그는 이 문을 전에도 지나 본 사람이다. 어쩌면 몇 번이고. 순사는 "그야 사이토겠지요" 했다. 사이토는 이 집 하숙인이다. 그러나 그는 네 시에 이 문을 크게 울리며 들어왔다.<br><br>나는 맹장지 앞에 서서 봉인을 뗀 자국을 보았다. 이 너머가 노파의 안방이다.',
    },
  });
})();
