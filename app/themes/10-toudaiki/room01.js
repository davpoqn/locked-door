// 〈등대의 귀신〉 방 1: 바닷길과 등대 구내 — 당직패·관사 문패·네 사람의 말을 이어 "불이 꺼진 그때 여섯 사람이 있던 곳"을 東屋의 수첩에 적는다(선택형 6칸). 떨리는 손의 風間 대신 성냥으로 손촛대를 켠다.
// 근거: design/puzzles/10-toudaiki.md 「방 1」, design/themes/10-toudaiki.md 「방 1」 배치표(40×40 m 구내를 26×24 m로 줄임), 원작 1·2·3절.
// 검사: tools/puzzles/10-toudaiki/room01.py
G.registerRoom('10-toudaiki', 1, {
  title: '바닷길과 등대 구내',
  intro: '곶 끝에서 도움을 청하러 오던 무전 기사와 소사를 만나 시오마키 등대 구내로 돌아왔다. 30 m 백탑의 머리만 캄캄하고, 등대지기 가자마는 당직이던 도모다가 위에서 죽었다고 한다.',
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
  start: [8.1, 6.9], zoom: 0.22,
  partitions: [
    { from: [0, 2.4], to: [9.8, 2.4], h: 1.0, color: '#8d8a82' },
    { from: [16.2, 2.4], to: [26, 2.4], h: 1.0, color: '#8d8a82' },
  ],
  items: {
    matches: {
      name: '가자마의 성냥갑', model: 'matchbox',
      look: '‘안전성냥’ 상표의 성냥갑. 마찰면에 몇 번이고 그은 자국이 겹쳐 있다. 노인의 손이 어지간히 떨렸던 모양이다.',
    },
    candle: {
      name: '손촛대', model: 'hand-candle', opts: { lit: true },
      look: '놋쇠 접시에 고리 손잡이, 흰 양초. 탑 안에는 이것 말고 불빛이 없다고 한다. 가자마의 손이 떨려 내가 들고 가기로 했다.',
    },
  },
  props: [
    // ── 북쪽: 浜道와 콘크리트 문 ──
    { id: 'gate', model: 'concrete-gate', at: [13.0, 2.4], rot: 180, name: '콘크리트 문',
      look: '콘크리트 문기둥에 세로 문패 둘. ‘시오마키 등대’ ‘체신성 등대국’. 문 밖은 방금 달려온 어두운 해변 길, 그 너머는 해무뿐이다. 문등 아래로 안개가 소리 없이 흘러 들어온다.' },
    { model: 'shore-boulders', at: [4.0, 0.9], rot: 0, deco: true },
    { model: 'shore-boulders', at: [22.0, 0.8], rot: 40, deco: true },

    // ── 서쪽: 관사 세 동 ──
    { id: 'h1', model: 'kansha-house', at: [3.6, 6.2], rot: 90, opts: { name: '가자마' }, name: '북쪽 관사',
      look: '세 동 가운데 북쪽 끝 집. 현관 문패 ‘가자마’. 창에 전등이 켜져 있다. 늙은 등대지기 가자마와 딸이 둘이서 산다고 한다.' },
    { id: 'h2', model: 'kansha-house', at: [3.6, 12.9], rot: 90, opts: { name: '도모다' }, name: '가운데 관사',
      look: '가운데 집. 현관 문패 ‘도모다’. 북쪽 집과는 처마가 닿을 듯한 이웃이다. 창에 불이 켜져 있다.' },
    { id: 'h3', model: 'kansha-house', at: [3.6, 19.6], rot: 90, opts: { name: '미타무라' }, name: '남쪽 관사',
      look: '탑에 가장 가까운 집. 현관 문패 ‘미타무라’. 현관 옆에 작은 창이 하나 더 있다.' },
    { id: 'well', model: 'well-tsurube', at: [8.0, 23.0], rot: 90, state: { swap: 'well.swap' }, name: '관사 뒤 우물',
      look: '콘크리트 우물. 들보에 매단 나무 도르래 하나에 밧줄이 걸려 있고, 양 끝에 두레박이 하나씩. 한쪽을 내리면 다른 쪽이 올라온다.',
      actions: [{ label: '두레박을 내려 본다', toggle: 'well.swap', say: '한쪽 두레박을 우물 속으로 내리자, 다른 쪽 빈 두레박이 삐걱이며 도르래 밑까지 올라왔다. 무거운 쪽이 내려가면 가벼운 쪽이 올라온다.' }] },

    // ── 동쪽: 무전실, 창고, 鉄柱 ──
    { id: 'radio', model: 'radio-hut', at: [22.5, 6.4], rot: -90, name: '무전실',
      look: '흰 회벽의 단층. 문패 ‘무전실’. 창이 환하다. 지붕의 애자에서 안테나 인입선이 철주로, 철주에서 탑 꼭대기 회랑으로 길게 올라간다.' },
    { id: 'store', model: 'storehouse', at: [22.5, 13.0], rot: -90, name: '창고',
      look: '판자벽에 녹슨 함석지붕. 문패 ‘창고’. 등대에서 쓰는 밧줄과 석유와 소모품이 들어 있다고 한다.' },
    { model: 'antenna-mast', at: [25.0, 3.4], rot: 0, solid: false, deco: true },
    { model: 'yard-lamp', at: [9.2, 8.5], rot: 90, deco: true },
    { model: 'yard-lamp', at: [17.2, 10.2], rot: -90, deco: true },
    { model: 'yard-lamp', at: [9.2, 16.8], rot: 90, deco: true },

    // ── 남쪽: 백탑 ──
    { id: 'tower', model: 'lighthouse-tower', at: [13.0, 20.2], rot: 0, name: '시오마키 등대 입구',
      look: '안개 속에서 흰 탑이 우뚝하다. 지상 불빛을 받아 밑동은 희미하게 밝은데, 30 m 위 등실만 캄캄하다. 녹색 칠 나무문 옆 못에 나무 당직패 두 장이 걸려 있다.<div class="paper">6월 20일\n당직  도모다\n비번  가자마</div><p>등대지기 둘이 밤마다 번갈아 등실을 지킨다고 한다.</p>' },
    { id: 'horn', model: 'fog-horn', at: [19.5, 22.6], rot: 0, name: '안개 경적',
      look: '바다를 향한 주철 나팔. 발동기가 통통 돌고, 30초마다 5초씩 낮게 운다. 불이 꺼진 뒤에도 이것만은 따로 돌아간다.' },
    { model: 'shore-boulders', at: [2.6, 23.2], rot: 0, deco: true },
    { model: 'shore-boulders', at: [24.0, 22.8], rot: -30, deco: true },

    // ── 사람 ──
    { id: 'mitamura', model: 'common:person', at: [19.6, 6.6], rot: -90, solid: false, opts: { top: 'jacket', topColor: '#3a3d44', bottomColor: '#2c2e33', hat: 'cap', hatColor: '#26282d', hairColor: '#1d1a17', glasses: true, height: 1.66 }, name: '무전 기사 미타무라',
      look: '"무전 기사 미타무라입니다." 그때는 무전실에 있었다고 한다. "11시 반부터 체신성과 정시 교신이라 헤드폰을 끼고 있었습니다. 그런데 무전이 갑자기 먹통이 돼서… 그래서 사노 군을 깨워 시험소로 도움을 청하러 가던 길이었지요." 손을 비비며 몇 번이고 "큰일 났습니다, 큰일 났어요"라고 되뇐다.' },
    { id: 'sano', model: 'common:person', at: [8.2, 12.3], rot: 90, solid: false, opts: { top: 'jacket', topColor: '#5a4a3a', bottomColor: '#3a3028', hair: 'buzz', hairColor: '#2a241e', height: 1.52 }, name: '소사 사노',
      look: '작은 몸집의 소사. 사투리가 심하고 목소리가 떨린다. "예에… 지는 기사님 관사 골방에 얹혀 지냅니더. 그때는 자고 있었지예. 기사님이 흔들어 깨워서…" 그러고는 탑 꼭대기를 올려다보지도 못한 채 "……유, 유령이, 나왔십니더……"' },
    { id: 'aki', model: 'common:person', at: [8.2, 13.5], rot: 90, solid: false, opts: { top: 'coat', topColor: '#6a5a4c', bottom: 'skirt', bottomColor: '#3e3230', hair: 'bob', hairColor: '#241c18', skin: '#f3dcc8', height: 1.54 }, name: '도모다의 아내 아키',
      look: '살결이 흰 중년 여인. 남편이 어떻게 됐는지 아무도 똑바로 말해 주지 않아 몸을 떨고 있다. "집에서 줄곧 바느질을… 그이가 나간 뒤로는 혼자서…" 사노가 집으로 모셔다드리겠다며 팔을 잡는다.' },
    { id: 'kazama', model: 'common:person', at: [12.4, 16.2], rot: 180, solid: false, opts: { top: 'tshirt', topColor: '#dcd8cc', bottomColor: '#1f2633', hat: 'kepi', hatColor: '#1f2633', hairColor: '#cfcac2', height: 1.68 }, name: '등대지기 가자마 조로쿠',
      look: '예순 가까운 늙은 등대지기. 희끗한 수염에 꼿꼿한 등, 옛 무사 같은 얼굴. 이 해무의 밤에 제복 윗도리도 없이 셔츠 바람이다. "저는 비번이라 우리 집 거실에서 깜빡 졸고 있었습니다. 딸아이가 몸이 좀 좋지 않아 안방에 누워 있었고요…" 손촛대에 불을 붙이려 성냥을 긋지만, 손이 떨려 자꾸 꺼진다.' },
    { id: 'azumaya', model: 'common:person', at: [14.4, 16.0], rot: 180, solid: false, opts: { top: 'coat', topColor: '#3b3a36', bottomColor: '#2a2a28', hat: 'hunting', hatColor: '#4a4238', hairColor: '#2a2420', glasses: true, height: 1.72 }, name: '아즈마야 소장',
      look: '임해 시험소 소장. 외투 깃을 세우고 탑을 올려다본다. "자, 여섯 사람. 그때 저마다 어디 있었다고 하던가?" 수첩과 연필을 내민다.',
      lock: {
        need: { anySeen: ['tower', 'radio', 'h1', 'h2', 'h3', 'mitamura', 'sano', 'aki', 'kazama'], say: '사는 곳과 그때 머문 곳은 다를 수 있다. 당직 기록이나 현장의 목소리부터 짚어 보자.' },
        id: 'roster', log: '가자마는 불이 꺼졌을 때 자신과 딸 미도리가 북쪽 관사에 있었다고 말했다. 당직패와 문패, 나머지 증언으로 미루어 도모다는 등실에, 아키는 가운데 관사에, 미타무라는 무전실에, 사노는 남쪽 관사에 있었던 듯하다.', type: 'choice', button: '수첩에 적는다', labels: ['도모다', '가자마', '미도리', '아키', '미타무라', '사노'],
        options: ['등실', '북쪽 관사', '가운데 관사', '남쪽 관사', '무전실', '창고'],
        answer: ['등실', '북쪽 관사', '북쪽 관사', '가운데 관사', '무전실', '남쪽 관사'], maxTries: 3,
        prompt: '불이 꺼진 그때(유리 깨지는 소리가 난 때), 여섯 사람은 <b>저마다 어디에 있었다고 하는가.</b> 본인의 말이나 남의 말, 탑과 집에 걸린 것을 그대로 적는다. (미도리는 가자마의 딸.)',
      } },

    // ── 탑 입구 앞 ──
    { id: 'matchprop', model: 'matchbox', at: [12.0, 16.5], rot: 20, take: 'matches', name: '흙바닥의 성냥갑',
      look: '탑 입구 앞 흙바닥에 성냥갑 하나. 그 둘레에 그어 버린 성냥개비가 일곱. 가자마가 떨어뜨린 것이다.' },
    { id: 'candleprop', model: 'hand-candle', at: [13.2, 16.5], rot: 0, opts: { lit: false }, if: '!got_candle', name: '가자마의 손촛대',
      look: '가자마가 탑 입구 디딤돌에 내려놓은 손촛대. 심지가 그을기만 했다. "죄송합니다, 손이 말을 안 들어서…"',
      use: { matches: { give: 'candle', say: '성냥 한 개비를 그어 심지에 댔다. 불이 붙었다. 가자마가 고개를 숙인다. "고맙습니다." 촛불은 내가 들고 가기로 했다.' } } },
  ],
  solution: '도모다 등실 / 가자마 북쪽 관사 / 미도리 북쪽 관사 / 아키 가운데 관사 / 미타무라 무전실 / 사노 남쪽 관사. 당직패 ‘당직 도모다’, 가자마는 자기 집(문패 ‘가자마’ = 북쪽) 거실, 딸은 안방에 누워 있었다고 한다. 아키는 도모다의 집(가운데), 미타무라는 무전실, 사노는 "기사님(미타무라) 관사"(남쪽)의 골방.',
  hints: [
    '탑 입구의 당직패, 관사 세 동의 문패, 그리고 사람 넷(무전 기사·소사·도모다의 아내·가자마)의 말을 하나씩 들어 보세요. 탑 앞의 성냥갑을 주워 가자마의 손촛대에 쓰면 불을 켤 수 있습니다.',
    '사람들은 "우리 집" "기사님 관사"처럼 집을 이름 대신 말합니다. 문패로 그 집이 북쪽·가운데·남쪽 가운데 어디인지 바꾸고, "기사"가 누구인지는 무전 기사의 자기소개에서 찾으세요.',
    '당직패의 도모다는 등실, 무전 기사 미타무라는 무전실입니다. 가자마와 딸은 "우리 집", 아키는 남편 도모다의 집, 사노는 "기사님" 곧 미타무라의 관사에 있었다고 했으니, 그 이름이 걸린 문패가 북쪽·가운데·남쪽 가운데 어느 동인지 맞춰 보세요.',
  ],
  fragment: {
    title: '여섯 사람',
    text: '아즈마야 소장은 수첩을 덮고 한 줄에만 연필로 작은 점을 찍었다. "미도리 — 가자마의 말." 소사가 도모다의 아내를 데리고 관사 쪽으로 사라졌다.<br><br>가자마가 탑의 녹색 문을 열었다. 아즈마야 소장과 나, 무전 기사가 들어서자 그는 손수 문을 닫고, 그제야 촛불 너머로 목소리를 낮췄다. "실은… 저는 오늘 밤, 태어나서 처음으로 유령을 보았습니다."',
  },
});
