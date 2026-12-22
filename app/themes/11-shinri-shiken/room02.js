// 〈심리시험〉 방 2: 안방과 다실 — 검증 약도의 ×印, 茶の間의 차 도구, 女中의 진술로 본 3일·4일의 방, 찢어진 小町의 얼굴, 방석의 구멍으로 그날 이 방의 일을 적는다(선택형 4칸).
// 근거: design/puzzles/11-shinri-shiken.md 「방 2」, design/themes/11-shinri-shiken.md 「방 2」 배치표, 원작 1절(床の間 화분), 2절(襖·屏風·座蒲団·「あいにく女中が居りませんので」), 6절(屏風은 抵当, 4일 저녁 반입).
// 시각 셋: 지금(11월 7일) / 3일 오후 / 4일 저녁 — 가방의 검증 약도 綴り에 묶인 女中 진술을 읽어 바꾼다.
// 검사: tools/puzzles/11-shinri-shiken/room02.py
(() => {
  const GHOST = (id, at, rot, opts, name, look, cond) => ({ id, model: 'common:person', at, rot, solid: false, if: cond, opts: Object.assign({ ghost: true, ghostColor: '#cfd8ff' }, opts), name, look });
  const OLD = { top: 'coat', topColor: '#5a4a44', bottom: 'skirt', bottomColor: '#3e3430', hair: 'bob', hairColor: '#b8b2a8', skin: '#e8cdb0', height: 1.42 };
  const JOCHU = { top: 'coat', topColor: '#4a5a6a', bottom: 'skirt', bottomColor: '#2e3440', hair: 'bob', hairColor: '#1e1814', skin: '#f0d0b0', height: 1.48 };
  const NOW = '@now';

  G.registerRoom('11-shinri-shiken', 2, {
    title: '안방과 다실',
    intro: '가운데 복도를 지나 안방에 들었다. 다다미 여덟 장. 그날 저녁 검증이 끝난 뒤 봉인된 채라 숯도 찻잎도 그날 오후의 것이다.',
    place: '노파의 안방',
    view: 'top',   // 奥座敷와 茶の間이 칸막이·襖로 이어져 조감이 낫다
    size: [7.28, 4.55], height: 2.6, cut: 's',
    floor: '#8a6a48', floorStyle: 'boards', floorTile: 0.91, wall: '#b9a17a', skirting: 0x5a4630,
    mood: 'day', moodBy: { d4: 'lamp' },
    ambience: ['clock'],
    phases: [
      { id: 'now', label: '11월 7일', note: '— 지금, 봉인을 뗀 방' },
      { id: 'd3', label: '11월 3일 오후', note: '— 하녀의 진술' },
      { id: 'd4', label: '11월 4일 저녁', note: '— 하녀의 진술' },
    ],
    phase0: 'now',
    lights: [
      { at: [4.6, 1.6, 4.1], color: '#fff3dc', power: 0.6, range: 4 },
      { at: [4.55, 1.9, 2.73], color: '#ffd9a0', power: 1.2, range: 4.5, if: '@d4' },
    ],
    start: [4.6, 2.4],
    startItems: ['kenshozu'],
    partitions: [
      { from: [0, 0.89], to: [4.55, 0.89], h: 2.6, t: 0.04, color: '#b9a17a' },
      { from: [2.71, 0.91], to: [2.71, 2.73], h: 2.6, t: 0.04, color: '#b9a17a' },
    ],
    items: {
      kenshozu: {
        name: '검증 약도 묶음', model: 'kensho-zu',
        look: '<div class="paper"><b>검증 약도</b> — 다이쇼 13년 11월 5일 (북을 위로)<svg class="sketch" viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;margin:4px 0 2px" font-size="11" fill="#3a3226"><g stroke="#3a3226" fill="none" stroke-width="2"><path d="M40 40 H150 M205 40 H250 V220 H40 V40"/></g><rect x="40" y="40" width="110" height="22" fill="#efe6d2" stroke="#3a3226" stroke-width="1.2"/><text x="95" y="55" text-anchor="middle">벽장</text><text x="178" y="33" text-anchor="middle">가운데 복도</text><path d="M178 37 V58" stroke="#3a3226" stroke-width="1" marker-end="url(#ar)"/><rect x="222" y="62" width="28" height="56" fill="#efe6d2" stroke="#3a3226" stroke-width="1.2"/><text x="236" y="80" text-anchor="middle">벽감</text><circle cx="236" cy="100" r="6" fill="none" stroke="#3a3226" stroke-width="1.4"/><text x="236" y="132" text-anchor="middle" font-size="9">화분</text><rect x="222" y="138" width="28" height="44" fill="#f6f0e2" stroke="#3a3226" stroke-width="1.2"/><text x="236" y="158" text-anchor="middle" font-size="9">벽감</text><text x="236" y="170" text-anchor="middle" font-size="9">옆 칸</text><g stroke="#3a3226" stroke-width="1"><path d="M60 220 V226 M90 220 V226 M120 220 V226 M150 220 V226 M180 220 V226 M210 220 V226 M40 226 H250"/></g><text x="145" y="242" text-anchor="middle">장지문</text><path d="M40 92 V212" stroke="#3a3226" stroke-width="5" stroke-opacity=".35"/><text x="26" y="152" text-anchor="middle" transform="rotate(-90 26 152)">맹장지 (다실 쪽)</text><path d="M45 52 L58 64 L45 76 L58 88" stroke="#7a5a1e" stroke-width="2.2" fill="none"/><text x="64" y="74" fill="#7a5a1e">병풍</text><rect x="134" y="118" width="22" height="22" rx="3" fill="#d9cdb4" stroke="#3a3226" stroke-width="1.2"/><text x="145" y="154" text-anchor="middle" font-size="10">화로</text><rect x="112" y="98" width="16" height="16" rx="3" fill="#e8dcc4" stroke="#3a3226"/><rect x="162" y="98" width="16" height="16" rx="3" fill="#e8dcc4" stroke="#3a3226"/><rect x="137" y="164" width="16" height="16" rx="3" fill="#e8dcc4" stroke="#3a3226"/><text x="182" y="111" font-size="9">방석</text><circle cx="60" cy="106" r="13" fill="none" stroke="#a3322a" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M54 100 L66 112 M66 100 L54 112" stroke="#a3322a" stroke-width="2.2"/><text x="47" y="135" fill="#a3322a" font-weight="700">× 쓰러진 자리</text><text x="47" y="147" fill="#a3322a" font-size="9">병풍 끝에서 한 자 남짓</text><text x="14" y="22" font-weight="700">북 ↑</text><defs><marker id="ar" markerWidth="6" markerHeight="6" refX="3" refY="5" orient="auto"><path d="M0 0 L3 6 L6 0" fill="#3a3226"/></marker></defs></svg><small>○ 화분 · 지그재그 병풍 · 점선 동그라미와 × = 피해자가 쓰러진 자리(<b>왼쪽 맹장지 바로 앞</b>)</small></div><p>뒤에 하녀(오타케, 열아홉, 시골 출신이라 말이 서툴지만 정직하다)의 진술 발췌가 묶여 있다. 11월 3일 오후와 4일 저녁 대목에 선생의 붉은 줄이 있다.</p>',
        actions: [
          { label: '하녀 진술: 11월 3일 오후 대목을 읽는다', if: '!@d3', phase: 'd3', say: '진술: 3일 오후 세 시쯤, 사이토 씨의 친구 후키야 씨가 와서 마님께 인사드리겠다며 안방에 드셨다. 반 시간쯤 이야기하셨다. 차는 제가 냈다.' },
          { label: '하녀 진술: 11월 4일 저녁 대목을 읽는다', if: '!@d4', phase: 'd4', say: '진술: 4일 저녁 다섯 시 반쯤, 돈을 빌리러 온 분이 금병풍을 짊어지고 와서 저당으로 두고 갔다. 마님은 전등 아래서 구석구석 살피시고 “흠 하나 없네” 하셨다. 제가 거들어 다실 맹장지 곁에 세웠다.' },
          { label: '지금(11월 7일)으로 돌아온다', if: '!@now', phase: 'now', say: '묶음을 덮었다. 봉인을 뗀 방의 냄새가 돌아온다. 꺼진 숯과 화분 흙.' },
        ],
      },
      kashikin: {
        name: '노파의 대금 장부', model: 'kashikin-cho',
        look: '<div class="paper">다이쇼 13년 대금 장부<br>…<br>10월 28일 · 금 오십 엔정 · 증서 · ――<br>11월 4일 저녁 · 금 삼백 엔정 · <b>저당 금병풍 두 폭 한 짝(육가선)</b> · ―― · 제17호 · <i>(곁에 작은 글씨로) 흠 없음</i></div><p>노파가 확실한 지인에게 푼돈을 빌려주고 적어 둔 장부. 마지막 기입이 4일 저녁의 병풍이다. 빌린 사람 이름은 ‘――’. 선생이 증거로 가져오라 했다.</p>',
      },
      aburagami: {
        name: '빈 기름종이', model: 'aburagami', opts: { state: 'empty' },
        look: '기름 먹인 누런 종이 한 장과 삼끈. 펼쳐 보면 네모난 접힌 자국이 깊게 배어 있다. 지폐 묶음을 오래 싸 두었던 자국이다. 속은 비었다. 사이토는 이 꾸러미에서 지폐를 꺼내 복대에 넣었다고 했다.',
      },
    },
    props: [
      { model: 'tatami-6', at: [1.365, 2.73], rot: 90, deco: true },
      { model: 'tatami-8', at: [4.55, 2.73], rot: 0, deco: true },

      // ── 북쪽: 押入와 中廊下 쪽 襖 ──
      { id: 'oshi', model: 'oshiire', at: [5.46, 0], rot: 0, name: '벽장',
        look: '안방 북쪽 벽장. 이부자리와 고리짝이 가지런하다. 경찰 기록에도 ‘뒤진 흔적 없음’. 손님용 방석 몇 장이 위 칸에 쌓여 있다.' },
      { model: 'fusuma', at: [3.64, 0.91], rot: 0, deco: true },
      { model: 'fusuma', at: [0.91, 0.91], rot: 0, deco: true },
      { model: 'kabe', at: [2.275, 0.91], rot: 0, opts: { w: 0.91 }, deco: true },
      { model: 'kabe', at: [6.825, 0], rot: 0, opts: { w: 0.91 }, deco: true },

      // ── 奥座敷 서쪽: 병풍과 茶の間 쪽 襖 ──
      { model: 'kabe', at: [2.73, 1.82], rot: 90, deco: true },
      { id: 'byobu', model: 'byobu-rokkasen', at: [3.05, 1.82], y: 0.055, rot: 90, if: '!@d3', state: { torn: '!@d4' }, name: '육가선 금병풍',
        look: '두 폭짜리 금병풍. 금박이 오래되어 칙칙하다. 오른쪽(북쪽) 폭에 소조 헨조·아리와라노 나리히라·훈야노 야스히데, 왼쪽(남쪽) 폭에 기센 법사·오토모노 구로누시·오노노 고마치. 가인마다 이름을 적은 네모 칸이 있다.',
        looks: [
          { if: NOW, text: '왼쪽 폭 바깥 끝, <b>오노노 고마치의 얼굴</b>이 한 치쯤 찢어져 종이가 들떴다. 종이 끝이 손톱 폭으로 들쭉날쭉 뜯겼다. 높이는 허리께. 왼쪽 폭 남쪽 끝은 다실 쪽 맹장지에서 팔 하나 거리다.' },
          { if: '@d4', text: '하녀의 진술: 등불 아래 노파가 구석구석 살피고 “흠 하나 없네.” 고마치의 얼굴도 말끔하다.' },
          { if: 'byoback', text: '뒷면 테두리에 붙은 종이 쪽지: ‘11월 4일 맡음’.' },
        ],
        actions: [{ label: '병풍 뒤를 들여다본다', if: '!byoback', set: 'byoback', say: '병풍을 조금 당겨 뒤를 보았다. 테두리에 종이 쪽지가 붙어 있다. ‘11월 4일 맡음’. 노파의 물건이 아니라 맡아 둔 물건이다.' }] },
      { id: 'chafusuma', model: 'fusuma', at: [2.73, 3.64], rot: 90, opts: { ranma: true }, state: { open: 'chaopen' }, name: '다실 쪽 맹장지',
        look: '안방 서쪽, 다실로 가는 맹장지. 위에 살 교창. 바로 북쪽 곁에 병풍이 서 있다.',
        looks: [{ if: 'mapped', text: '수첩: 약도의 ×표가 바로 이 맹장지 앞이다. 노파는 다실로 가려고 이 맹장지를 열려던 참이었다.' }],
        actions: [{ label: '맹장지를 연다', if: '!chaopen', set: 'chaopen', say: '맹장지를 옆으로 밀었다. 스르륵. 다실의 긴 화로가 보인다.' }],
        use: { kenshozu: { set: 'mapped', say: '약도를 펴 들고 방을 맞춰 보았다. 위가 북, 오른쪽이 벽감. 그렇다면 왼쪽 맹장지는 이 다실 쪽 맹장지다. 점선 동그라미와 ×표는 <b>바로 이 맹장지 앞</b>, 병풍 남쪽 끝에서 한 자 남짓. 다다미에는 아무 흔적도 없다.' } } },

      // ── 동쪽: 床脇와 床の間 ──
      { id: 'tokowaki', model: 'tokowaki', at: [7.28, 1.82], rot: -90, state: { open: 'jibukuro' }, name: '벽감 옆 칸',
        look: '벽감 옆 칸. 위에 작은 붙박이장, 가운데 엇갈린 선반, 아래 낮은 붙박이장.',
        actions: [{ label: '아래 붙박이장을 열어 본다', if: '!jibukuro', set: 'jibukuro', say: '아래 붙박이장의 작은 미닫이를 열었다. 감물 먹인 종이 표지의 세로 장부 한 권.' }] },
      { id: 'kashiprop', model: 'kashikin-cho', at: [6.55, 2.05], y: 0.08, rot: -90, if: 'jibukuro', take: 'kashikin', name: '붙박이장 속 장부',
        look: '감물 먹인 종이 표지에 ‘다이쇼 13년 대금 장부’. 노파의 장부다.' },
      { model: 'tokonoma', at: [7.28, 3.64], rot: -90, deco: true },
      { id: 'pot', model: 'uekibachi', at: [6.85, 3.64], y: 0.205, rot: -90, opts: { cash: false }, state: { pulled: 'pulled' }, name: '벽감의 큰 화분',
        look: '흰 바탕에 남빛 그림을 올린 큰 세토 도자기 화분, 흑송 분재. 사이토가 말한 은닉처다. 이끼가 엉성하게 덮였다. 한 번 뽑혔다 서둘러 다시 심긴 흙이다.',
        looks: [{ if: 'pulled', text: '흙째 뽑힌 소나무가 옆에 눕고 화분 밑바닥이 드러났다. 밑바닥에 빈 기름종이 한 장.' }],
        actions: [
          { label: '소나무를 흙째 뽑아 본다', if: '!pulled', set: 'pulled', say: '소나무 밑동을 잡고 들었다. 뿌리흙이 통째로 쑥 빠진다. 화분 밑바닥에 누런 기름종이 한 장이 깔려 있다. 그 위에 아무것도 없다.' },
          { label: '소나무를 도로 심는다', if: 'pulled', unset: 'pulled', say: '뿌리흙을 화분에 도로 앉히고 이끼를 덮었다. 누가 그랬든, 이렇게 하면 겉으로는 아무도 모른다.' },
        ] },
      { id: 'abura', model: 'aburagami', at: [6.85, 3.25], y: 0.205, rot: -90, opts: { state: 'empty' }, if: 'pulled', take: 'aburagami', name: '빈 기름종이',
        look: '화분 밑바닥에서 나온 빈 기름종이와 삼끈.' },

      // ── 남쪽: 縁側 쪽 障子 ──
      { id: 'shojiS', model: 'shoji', at: [3.64, 4.55], rot: 180, opts: { lit: true }, name: '툇마루 쪽 장지문',
        look: '툇마루로 나가는 장지문. 바깥 해가 종이를 희게 밝힌다.',
        lock: {
          id: 'okuzashiki', need: { anySeen: ['chaki', 'zabu1', 'zabu2', 'byobu'], say: '방석이나 찻그릇에 손님을 맞던 자취가 남았는지 보자.' }, log: '마른 찻잔 둘과 물을 담은 주전자가 다실로 가던 길을 말해 준다. 손 닿는 병풍은 뜯겼고 방석만 칼날처럼 얇게 갈라졌다.', type: 'choice', button: '수첩에 적고 툇마루로',
          labels: ['노파가 쓰러진 곳', '그때 하려던 일', '병풍의 상처', '방석의 구멍을 낸 것'],
          slotOptions: [
            ['벽감 앞', '다실 쪽 맹장지 앞', '툇마루 장지문 앞', '가운데 복도 맹장지 앞'],
            ['차를 끓이러', '손님을 배웅하러'],
            ['들여올 때부터', '노파의 손끝', '범인의 칼'],
            ['칼', '부젓가락', '송곳'],
          ],
          answer: ['다실 쪽 맹장지 앞', '차를 끓이러', '노파의 손끝', '칼'], maxTries: 3,
          prompt: '“손님에게 차는 냈던가?” 쓰러진 자리와 하려던 일부터 짚자. 병풍과 방석의 상처는 같은 물건이 낸 것일까?',
        } },
      { model: 'shoji', at: [5.46, 4.55], rot: 180, opts: { lit: true }, deco: true },

      // ── 奥座敷 가운데 ──
      { id: 'zabu1', model: 'zabuton', at: [3.45, 3.95], y: 0.055, rot: 20, opts: { pierced: true }, if: NOW, name: '맹장지 앞의 방석',
        look: '다실 쪽 맹장지 앞에 비뚜름히 놓인 손님용 자줏빛 명주 방석. 가운데에 <b>한 치 남짓 납작하게 갈라진 구멍</b> 하나, 둘레에 마른 흑갈색 얼룩. 벌어진 양끝으로 갈수록 명주 올이 가늘게 끊겼다.' },
      { id: 'zabu2', model: 'zabuton', at: [5.75, 3.55], y: 0.055, rot: -90, name: '벽감 앞 윗자리의 방석',
        look: '벽감을 등진 윗자리의 손님용 방석. 누군가 이 자리에 앉았다.' },
      { model: 'zabuton', at: [4.6, 3.3], y: 0.055, rot: 90, opts: { color: 'b' }, deco: true },
      { id: 'hibachi', model: 'hibachi', at: [5.15, 3.05], y: 0.055, rot: 0, opts: { lit: false }, name: '오동나무 화로',
        look: '오동나무 화로. 재 위에 부젓가락 한 쌍이 나란히 꽂혀 있다. 둥근 쇠막대에 끝이 뭉툭하다. 경찰 기록에도 ‘부젓가락 두 개 이상 없음’.' },
      { model: 'denki-kasa', at: [4.55, 2.73], y: 1.98, state: { lit: '@d4' }, deco: true },

      // ── 茶の間 ──
      { id: 'naga', model: 'nagahibachi', at: [1.4, 2.6], y: 0.055, rot: 0, opts: { lit: false }, name: '긴 화로',
        look: '다실의 느티나무 긴 화로. 쇠주전자에 물이 그득하다. 재 속의 숯은 그날 오후에 묻어 둔 채 다 사위었다. 경찰 말로는 그날 저녁 쇠주전자가 아직 미지근했다고 한다.' },
      { id: 'chaki', model: 'chaki-bon', at: [1.21, 2.6], y: 0.425, rot: 0, opts: { used: false }, name: '화로 귀퉁이 판 위의 찻그릇',
        look: '둥근 쟁반에 붉은 흙 찻주전자와 흰 찻잔 둘. 찻주전자 뚜껑을 열어 보니 <b>마른 찻잎</b>이 들어 있을 뿐 물을 부은 적이 없다. 찻잔도 둘 다 말라 있다. 손님에게 낼 차를 막 끓이려던 참이다. 그날 하녀는 심부름으로 집에 없었다.' },
      { id: 'tansu', model: 'chadansu', at: [0.24, 3.75], y: 0.055, rot: 90, state: { open: 'tansuopen' }, name: '찻장',
        look: '뽕나무 찻장. 찻잎 통과 과자 그릇.',
        looks: [{ if: 'tansuopen', text: '아래 칸에 바느질 상자와 송곳 하나. 끝이 둥글고 가늘다. 송곳이라면 동그란 구멍이 났을 것이다.' }],
        actions: [{ label: '아래 문을 열어 본다', if: '!tansuopen', set: 'tansuopen', say: '아래 여닫이를 열었다. 바느질 상자와 송곳이 보인다.' }] },
      { id: 'butsu', model: 'butsudan', at: [0.3, 1.55], y: 0.055, rot: 90, name: '불단',
        look: '흑단 불단. 금빛 잔글씨의 위패 하나. 관리였던 남편의 것이다. 자식이 없다는 노파는 이 앞에서 “이제 믿을 건 돈뿐이야” 하고 말하곤 했다고 한다.' },
      { model: 'shoji', at: [1.365, 4.55], rot: 180, opts: { sill: 0.75, lit: true }, deco: true },
      { model: 'denki-kasa', at: [1.365, 2.73], y: 1.88, opts: { lit: false }, deco: true },

      // ── 女中의 진술 속 사람들 ──
      GHOST('g3old', [4.6, 3.1], 90, OLD, '노파(3일, 진술)', '하녀의 진술 속 노파. 늘 앉는 자리에서 손님을 맞는다. “사이토가 신세를….”', '@d3'),
      GHOST('g3guest', [5.75, 3.35], -90, { top: 'coat', topColor: '#1d1d20', bottomColor: '#1d1d20', hat: 'cap', hatColor: '#18181b', hair: 'short', hairColor: '#1a1816', height: 1.66 }, '사이토의 친구 학생(3일, 진술)',
        '하녀의 진술 속 손님. “사이토 씨 친구 후키야 씨.” 제복에 학생 망토, 사각모. 벽감 앞 윗자리에 앉아 반 시간쯤 세상 이야기를 했다. 이 날 이 방에 <b>병풍은 없었다</b>. 다실 쪽 맹장지 곁은 맨 모래벽이다.', '@d3'),
      GHOST('g3jochu', [3.3, 3.6], 90, JOCHU, '하녀 오타케(3일, 진술)', '다실 쪽 맹장지를 열고 찻쟁반을 들여왔다. 그날은 하녀가 집에 있었다.', '@d3'),
      GHOST('g4jochu', [3.4, 2.7], 0, JOCHU, '하녀 오타케(4일, 진술)', '병풍을 다실 맹장지 곁에 세우는 것을 거들었다. 세운 자리는 지금과 같다.', '@d4'),
      GHOST('g4man', [3.6, 1.6], 90, { top: 'coat', topColor: '#4a4238', bottomColor: '#3a342c', hat: 'bowler', hatColor: '#2a2420', hair: 'short', hairColor: '#2a2420', height: 1.64 }, '병풍을 맡긴 사람(4일, 진술)',
        '돈을 빌리러 온 사람. 하녀는 이름을 모른다. 금병풍을 짊어지고 와서 저당으로 두고 300엔을 빌려 갔다. 노파가 등불 아래 구석구석 살피고 “흠 하나 없네.”', '@d4'),
      GHOST('g4old', [4.4, 2.2], -90, OLD, '노파(4일, 진술)', '전등 아래 병풍을 한 치 한 치 살핀다. “흠 하나 없네.”', '@d4'),
    ],
    solution: '다실 쪽 맹장지 앞 / 차를 끓이러 / 노파의 손끝 / 칼. ×표는 다실 쪽 맹장지 바로 앞이다. 다실엔 물 담긴 쇠주전자, 마른 찻잎만 든 찻주전자, 마른 찻잔 둘 — 손님에게 차를 내려던 참이고, 손님은 아직 차를 마시지도 않았다. 병풍은 4일 저녁 “흠 하나 없네” 하던 상태로 들어왔고(대금 장부에도 ‘흠 없음’), 지금의 상처는 들쭉날쭉 뜯긴 모양으로 쓰러진 자리에서 팔 하나 거리다. 방석 구멍은 납작하게 갈라졌고 부젓가락·송곳은 둥글다.',
    hints: [
      '가방의 검증 약도 묶음을 들고 방 안의 맞는 자리에 써 보세요. 묶음에 붙은 하녀 진술(3일·4일)을 읽어 그날의 방을 보세요. 다실의 긴 화로와 찻그릇, 병풍(앞과 뒤), 맹장지 앞 방석, 화로의 부젓가락, 찻장 안을 보세요.',
      '약도는 위가 북, 오른쪽이 벽감입니다. ×표가 있는 맹장지 너머에는 무엇이 준비되어 있었나요. 병풍은 4일 저녁 들여올 때 어땠고, 지금 상처는 어떤 모양이며 쓰러진 자리와 얼마나 떨어졌나요. 방석 구멍의 모양과 부젓가락·송곳의 끝을 견주세요.',
      '약도에서 ×표가 가리키는 자리의 맹장지 너머에는 무엇이 준비되어 있었는지, 그것이 노파가 하려던 일을 말합니다. 병풍은 4일 저녁에 들어올 때의 상태와 지금의 상처 모양, 쓰러진 자리와의 거리를 견주세요. 방석의 구멍은 그 모양과 부젓가락·송곳의 끝 모양을 대어 무엇이 낸 것인지 정하세요.',
    ],
    fragment: {
      brief: '차는 아직 잔에 오지도 않았다. 고마치의 얼굴에서 종이 한 조각이 들떠 있었다.',
      title: '여섯 가인',
      text: '“공교롭게도 하녀가 없어서요.” — 노파는 그렇게 말하고 차를 끓이러 일어섰을 것이다. 다실 쪽 맹장지를 열려고 몸을 굽힌 그때.<br><br>나는 고마치의 들뜬 종이를 손끝으로 눌러 보려다 그만두었다. 이 병풍은 사건 전날 저녁, 상처 하나 없이 이 방에 들어왔다. 그리고 다음 날 낮, 쓰러지는 손끝이 이 얼굴을 뜯었다.<br><br>화분 밑은 비어 있다. 사이토가 가져간 것은 얼마였을까. 처음부터 얼마가 있었는지는 노파 말고 아무도 모른다.',
    },
  });
})();
