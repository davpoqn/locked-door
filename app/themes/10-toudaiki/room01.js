// 〈등대의 귀신〉 방 1: 바닷길과 등대 구내 — 당직패·관사 문패·네 사람의 말을 이어 "불이 꺼진 그때 여섯 사람이 있던 곳"을 東屋의 수첩에 적는다(선택형 6칸). 떨리는 손의 風間 대신 성냥으로 손촛대를 켠다.
// 근거: design/puzzles/10-toudaiki.md 「방 1」, design/themes/10-toudaiki.md 「방 1」 배치표(40×40 m 구내를 26×24 m로 줄임), 원작 1·2·3절.
// 검사: tools/puzzles/10-toudaiki/room01.py
G.registerRoom('10-toudaiki', 1, {
  title: '바닷길과 등대 구내',
  intro: '곶 끝에서 도움을 청하러 오던 무전 기사와 소사를 만나 汐巻灯台 구내로 돌아왔다. 30 m 백탑의 머리만 캄캄하고, 看守 風間은 당직이던 友田이 위에서 죽었다고 한다.',
  place: '등대 구내',
  size: [26, 24], height: 3.0, cut: 's', outdoor: true,
  floor: '#5d564a', floorStyle: 'gravel', floorTile: 1.0,
  mood: 'night',
  ambience: ['sea', 'wind', 'foghorn'],
  lights: [
    { at: [13.0, 2.9, 2.6], color: '#ffe0a6', power: 1.0, range: 7 },
    { at: [9.2, 4.2, 8.5], color: '#ffe0a6', power: 1.3, range: 10 },
    { at: [17.2, 4.2, 10.2], color: '#ffe0a6', power: 1.3, range: 10 },
    { at: [9.2, 4.2, 16.8], color: '#ffe0a6', power: 1.3, range: 10 },
    { at: [7.2, 1.4, 6.2], color: '#ffd9a0', power: 0.5, range: 4 },
    { at: [7.2, 1.4, 12.9], color: '#ffd9a0', power: 0.5, range: 4 },
    { at: [7.2, 1.4, 19.6], color: '#ffd9a0', power: 0.5, range: 4 },
    { at: [20.2, 1.6, 6.4], color: '#ffd9a0', power: 0.6, range: 4 },
    { at: [13.2, 1.0, 16.4], color: '#ffd27a', power: 0.7, range: 3, if: 'got_candle' },
  ],
  start: [13.0, 5.6],
  partitions: [
    { from: [0, 2.4], to: [9.8, 2.4], h: 1.0, color: '#8d8a82' },
    { from: [16.2, 2.4], to: [26, 2.4], h: 1.0, color: '#8d8a82' },
  ],
  items: {
    matches: {
      name: '風間의 성냥갑', model: 'matchbox',
      look: '「安全燐寸」 상표의 성냥갑. 마찰면에 몇 번이고 그은 자국이 겹쳐 있다. 노인의 손이 어지간히 떨렸던 모양이다.',
    },
    candle: {
      name: '손촛대', model: 'hand-candle', opts: { lit: true },
      look: '놋쇠 접시에 고리 손잡이, 흰 양초. 탑 안에는 이것 말고 불빛이 없다고 한다. 風間의 손이 떨려 내가 들고 가기로 했다.',
    },
  },
  props: [
    // ── 북쪽: 浜道와 콘크리트 문 ──
    { id: 'gate', model: 'concrete-gate', at: [13.0, 2.4], rot: 180, name: '콘크리트 문',
      look: '콘크리트 문기둥에 세로 문패 둘. 「汐巻燈臺」 「遞信省燈臺局」. 문 밖은 방금 달려온 어두운 浜道, 그 너머는 해무뿐이다. 문등 아래로 안개가 소리 없이 흘러 들어온다.' },
    { model: 'shore-boulders', at: [4.0, 0.9], rot: 0, deco: true },
    { model: 'shore-boulders', at: [22.0, 0.8], rot: 40, deco: true },

    // ── 서쪽: 관사 세 동 ──
    { id: 'h1', model: 'kansha-house', at: [3.6, 6.2], rot: 90, opts: { name: '風間' }, name: '북쪽 관사',
      look: '세 동 가운데 북쪽 끝 집. 현관 문패 「風間」. 창에 전등이 켜져 있다. 늙은 看守 風間과 딸이 둘이서 산다고 한다.' },
    { id: 'h2', model: 'kansha-house', at: [3.6, 12.9], rot: 90, opts: { name: '友田' }, name: '가운데 관사',
      look: '가운데 집. 현관 문패 「友田」. 북쪽 집과는 처마가 닿을 듯한 이웃이다. 창에 불이 켜져 있다.' },
    { id: 'h3', model: 'kansha-house', at: [3.6, 19.6], rot: 90, opts: { name: '三田村' }, name: '남쪽 관사',
      look: '탑에 가장 가까운 집. 현관 문패 「三田村」. 현관 옆에 작은 창이 하나 더 있다.' },
    { id: 'well', model: 'well-tsurube', at: [8.0, 23.0], rot: 90, state: { swap: 'well.swap' }, name: '관사 뒤 우물',
      look: '콘크리트 우물. 들보에 매단 나무 도르래 하나에 밧줄이 걸려 있고, 양 끝에 두레박이 하나씩. 한쪽을 내리면 다른 쪽이 올라온다.',
      actions: [{ label: '두레박을 내려 본다', toggle: 'well.swap', say: '한쪽 두레박을 우물 속으로 내리자, 다른 쪽 빈 두레박이 삐걱이며 도르래 밑까지 올라왔다. 무거운 쪽이 내려가면 가벼운 쪽이 올라온다.' }] },

    // ── 동쪽: 무전실, 창고, 鉄柱 ──
    { id: 'radio', model: 'radio-hut', at: [22.5, 6.4], rot: -90, name: '無電室',
      look: '흰 회벽의 단층. 문패 「無電室」. 창이 환하다. 지붕의 애자에서 안테나 인입선이 鉄柱로, 鉄柱에서 탑 꼭대기 데키로 길게 올라간다.' },
    { id: 'store', model: 'storehouse', at: [22.5, 13.0], rot: -90, name: '倉庫',
      look: '판자벽에 녹슨 함석지붕. 문패 「倉庫」. 등대에서 쓰는 밧줄과 석유와 소모품이 들어 있다고 한다.' },
    { model: 'antenna-mast', at: [25.0, 3.4], rot: 0, solid: false, deco: true },
    { model: 'yard-lamp', at: [9.2, 8.5], rot: 90, deco: true },
    { model: 'yard-lamp', at: [17.2, 10.2], rot: -90, deco: true },
    { model: 'yard-lamp', at: [9.2, 16.8], rot: 90, deco: true },

    // ── 남쪽: 백탑 ──
    { id: 'tower', model: 'lighthouse-tower', at: [13.0, 20.2], rot: 0, name: '汐巻灯台 입구',
      look: '안개 속에서 흰 탑이 우뚝하다. 지상 불빛을 받아 밑동은 희미하게 밝은데, 30 m 위 등실만 캄캄하다. 녹색 칠 나무문 옆 못에 나무 당직패 두 장이 걸려 있다.<div class="paper">六月二十日\n當直　友田\n非番　風間</div><p>看守 둘이 밤마다 번갈아 등실을 지킨다고 한다.</p>' },
    { id: 'horn', model: 'fog-horn', at: [19.5, 22.6], rot: 0, name: '霧笛',
      look: '바다를 향한 주철 나팔. 발동기가 통통 돌고, 30초마다 5초씩 낮게 운다. 불이 꺼진 뒤에도 이것만은 따로 돌아간다.' },
    { model: 'shore-boulders', at: [2.6, 23.2], rot: 0, deco: true },
    { model: 'shore-boulders', at: [24.0, 22.8], rot: -30, deco: true },

    // ── 사람 ──
    { id: 'mitamura', model: 'common:person', at: [19.6, 6.6], rot: -90, solid: false, opts: { top: 'jacket', topColor: '#3a3d44', bottomColor: '#2c2e33', hat: 'cap', hatColor: '#26282d', hairColor: '#1d1a17', glasses: true, height: 1.66 }, name: '무전 기사 三田村',
      look: '"無電技手の三田村です." 그때는 무전실에 있었다고 한다. "11시 반부터 本省과 定時 交信이라 헤드폰을 끼고 있었습니다. 그런데 무전이 갑자기 먹통이 돼서… 그래서 佐野 군을 깨워 시험소로 도움을 청하러 가던 길이었지요." 손을 비비며 몇 번이고 "ひどいことになったです"라고 되뇐다.' },
    { id: 'sano', model: 'common:person', at: [8.2, 12.3], rot: 90, solid: false, opts: { top: 'jacket', topColor: '#5a4a3a', bottomColor: '#3a3028', hair: 'buzz', hairColor: '#2a241e', height: 1.52 }, name: '소사 佐野',
      look: '작은 몸집의 소사. 사투리가 심하고 목소리가 떨린다. "へえ… わしは技手さんの官舎の三畳さ、置いてもろうとりますだ. 그때는 자고 있었지요. 技手さん이 흔들어 깨워서…" 그러고는 탑 꼭대기를 올려다보지도 못한 채 "……ゆ、幽霊が、出ましただ……"' },
    { id: 'aki', model: 'common:person', at: [8.2, 13.5], rot: 90, solid: false, opts: { top: 'coat', topColor: '#6a5a4c', bottom: 'skirt', bottomColor: '#3e3230', hair: 'bob', hairColor: '#241c18', skin: '#f3dcc8', height: 1.54 }, name: '友田의 아내 あき',
      look: '살결이 흰 중년 여인. 남편이 어떻게 됐는지 아무도 똑바로 말해 주지 않아 몸을 떨고 있다. "うちでずっと繕いものを… 主人が出かけてからは、ひとりで…" 佐野가 집으로 모셔다드리겠다며 팔을 잡는다.' },
    { id: 'kazama', model: 'common:person', at: [12.4, 16.2], rot: 180, solid: false, opts: { top: 'tshirt', topColor: '#dcd8cc', bottomColor: '#1f2633', hat: 'kepi', hatColor: '#1f2633', hairColor: '#cfcac2', height: 1.68 }, name: '看守 風間丈六',
      look: '예순 가까운 老看守. 희끗한 수염에 꼿꼿한 등, 옛 무사 같은 얼굴. 이 해무의 밤에 제복 윗도리도 없이 셔츠 바람이다. "わたしは非番で、うちの茶の間でうとうとしておりました. 娘が少しばかり加減が悪くて、奥で寝ておりましたので…" 손촛대에 불을 붙이려 성냥을 긋지만, 손이 떨려 자꾸 꺼진다.' },
    { id: 'azumaya', model: 'common:person', at: [14.4, 16.0], rot: 180, solid: false, opts: { top: 'coat', topColor: '#3b3a36', bottomColor: '#2a2a28', hat: 'hunting', hatColor: '#4a4238', hairColor: '#2a2420', glasses: true, height: 1.72 }, name: '東屋 소장',
      look: '臨海試験所 소장. 외투 깃을 세우고 탑을 올려다본다. "자, 여섯 사람. 그때 저마다 어디 있었다고 하던가?" 수첩과 연필을 내민다.',
      lock: {
        id: 'roster', log: '당직패와 관사 문패, 네 사람의 말을 이어 불이 꺼진 그때 여섯 사람이 있던 곳을 적었다. 友田은 등실, 風間과 ミドリ는 북쪽 관사, あき는 가운데 관사, 三田村은 無電室, 佐野는 남쪽 관사에 있었다.', type: 'choice', button: '수첩에 적는다', labels: ['友田', '風間', 'ミドリ', 'あき', '三田村', '佐野'],
        options: ['등실', '북쪽 관사', '가운데 관사', '남쪽 관사', '無電室', '倉庫'],
        answer: ['등실', '북쪽 관사', '북쪽 관사', '가운데 관사', '無電室', '남쪽 관사'], maxTries: 3,
        prompt: '불이 꺼진 그때(유리 깨지는 소리가 난 때), 여섯 사람은 <b>저마다 어디에 있었다고 하는가.</b> 본인의 말이나 남의 말, 탑과 집에 걸린 것을 그대로 적는다. (ミドリ는 風間의 딸.)',
      } },

    // ── 탑 입구 앞 ──
    { id: 'matchprop', model: 'matchbox', at: [12.0, 16.5], rot: 20, take: 'matches', name: '흙바닥의 성냥갑',
      look: '탑 입구 앞 흙바닥에 성냥갑 하나. 그 둘레에 그어 버린 성냥개비가 일곱. 風間이 떨어뜨린 것이다.' },
    { id: 'candleprop', model: 'hand-candle', at: [13.2, 16.5], rot: 0, opts: { lit: false }, if: '!got_candle', name: '風間의 손촛대',
      look: '風間이 탑 입구 디딤돌에 내려놓은 손촛대. 심지가 그을기만 했다. "죄송합니다, 손이 말을 안 들어서…"',
      use: { matches: { give: 'candle', say: '성냥 한 개비를 그어 심지에 댔다. 불이 붙었다. 風間이 고개를 숙인다. "고맙습니다." 촛불은 내가 들고 가기로 했다.' } } },
  ],
  solution: '友田 등실 / 風間 북쪽 관사 / ミドリ 북쪽 관사 / あき 가운데 관사 / 三田村 無電室 / 佐野 남쪽 관사. 당직패 「當直 友田」, 風間은 자기 집(문패 「風間」 = 북쪽) 茶の間, 딸은 안방에 누워 있었다고 한다. あき는 友田의 집(가운데), 三田村은 무전실, 佐野는 "技手(三田村) 씨 관사"(남쪽)의 三畳.',
  hints: [
    '탑 입구의 당직패, 관사 세 동의 문패, 그리고 사람 넷(무전 기사·소사·友田의 아내·風間)의 말을 하나씩 들어 보세요. 탑 앞의 성냥갑을 주워 風間의 손촛대에 쓰면 불을 켤 수 있습니다.',
    '사람들은 "うち(우리 집)" "技手さんの官舎" 처럼 집을 이름으로 말합니다. 문패로 그 집이 북쪽·가운데·남쪽 가운데 어디인지 바꾸고, "技手"가 누구인지는 무전 기사의 자기소개에서 찾으세요.',
    '사람들은 집을 "うち"나 "技手さんの官舎"처럼 이름으로 말합니다. 문패로 그 집이 북쪽·가운데·남쪽 가운데 어디인지 바꾸고, 技手가 누구인지는 무전 기사의 자기소개에서 찾으세요. 당직패와 風間의 말, 友田의 아내 말을 이어 여섯 사람의 자리를 하나씩 정하세요.',
  ],
  fragment: {
    title: '여섯 사람',
    text: '東屋 소장은 수첩을 덮고 한 줄에만 연필로 작은 점을 찍었다. "ミドリ — 風間의 말." 소사가 友田의 아내를 데리고 관사 쪽으로 사라졌다.<br><br>風間이 탑의 녹색 문을 열었다. 東屋 소장과 나, 무전 기사가 들어서자 그는 손수 문을 닫고, 그제야 촛불 너머로 목소리를 낮췄다. "실은… 저는 오늘 밤, 태어나서 처음으로 幽霊을 보았습니다."',
  },
});
