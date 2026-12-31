// 〈D언덕의 헌책방〉 방 8: 一方口의 뒷골목(路地)과 아이스크림 노점(9월 5일 밤 11시 무렵) — 맞은편 長屋으로 헌책방 뒷문을 찾아 懐中電燈을 받고(선택 2칸), 부엌 진흙(방 5 되돌아가기)과 감시자들로 범인이 드나든 길과 사라진 곳을 정한다(선택 3칸, 3장 끝).
// 근거: design/puzzles/16-d-zaka.md 「방 8」, design/themes/16-d-zaka.md 「공간 8」·0절 배치도, 원작 上(一方口, アイスクリーム屋, 懐中電燈, 11채 수색, 尺八). 검사: tools/puzzles/16-d-zaka/room08.py
// 공간 압축: x 는 배치도 site 그대로(26 m), 앞줄 집 깊이 10.6 m를 4 m로 줄였다(路地口 통로 z 5.46~9.4, 큰길 모퉁이 z 9.4~10.6).
// 되돌아가기(3장 ← 2장): 결론(kobayashi2)은 방 5에서 懐中電燈으로 찾은 doro 가 있어야 나온다.
(() => {
  const fence = (cx, w) => ({ model: 'itabei', at: [cx, 5.46], rot: 180, opts: { w }, deco: true });
  const door = (id, x, name, look) => ({ id, model: 'koshidaka-shoji', at: [x, 5.46], rot: 180, opts: { lit: true }, name, look });
  G.registerRoom('16-d-zaka', 8, {
    title: '뒷골목',
    place: '출구가 하나뿐인 뒷골목',
    intro: '해가 들지 않는 뒷골목, 발밑이 질척하다. 출구는 동쪽 끝 하나뿐이고, 그 모퉁이에 노점의 카바이드 불꽃이 흔들린다.',
    view: 'fp', outdoor: true, stand: [14.2, 4.7], face: 'w',   // QA 11/28: 조감으로는 폭 2 m 골목이 양쪽 지붕(앞줄 용마루 7 m, 뒷줄 4.2 m)에 묻혀 보이지 않았다. 골목 안 1인칭으로 서쪽(판자 담의 문들·小林·진창·長屋)을 본다
    size: [26, 10.6], cut: 's',
    floor: '#5a4e40', floorStyle: 'earth',
    mood: 'night',
    ambience: ['crowd', 'gaslamp', 'insects'],
    buildings: [
      { rect: [0, 0, 16.38, 3.5], h: 3.0, roof: 'gable', axis: 'x', roofH: 1.2, wall: '#6e5a44', roofColor: '#4a4c50' },
      { rect: [0, 5.6, 21.84, 9.4], h: 5.4, roof: 'gable', axis: 'x', roofH: 1.6, wall: '#6e5a44', roofColor: '#4a4c50' },
    ],
    lights: [
      { at: [24.6, 1.8, 10.0], color: '#fff4d0', power: 1.4, range: 6 },
      { at: [12.3, 1.2, 4.4], color: '#ffb16e', power: 0.9, range: 3 },
      { at: [6.8, 1.2, 4.0], color: '#ffd890', power: 0.3, range: 2.5 },
      { at: [10.5, 1.2, 5.2], color: '#ffd890', power: 0.3, range: 2.5 },
    ],
    start: [14.2, 4.7],
    props: [
      ...[0, 1, 2, 4, 5].map((k) => ({ model: 'ura-nagaya', at: [1.365 + 2.73 * k, 3.64], rot: 0, opts: { lit: true }, deco: true })),
      { id: 'nagaya4', model: 'ura-nagaya', at: [9.555, 3.64], rot: 0, opts: { lit: false }, name: '뒷골목 셋집', look: '폭 9자, 깊이 2간짜리 셋집. 장지문이 어둡다. 공업학교 학생 둘이 셋방을 사는 집이라고 고바야시가 말한다.' },
      { id: 'benjo', model: 'kyodo-benjo', at: [17.6, 2.2], rot: 0, name: '공동 변소', look: '뒷줄 셋집 사람들이 함께 쓰는 변소. 함석 지붕, 반쪽 문.' },
      { model: 'kyoyo-sen', at: [19.7, 3.1], rot: 0, deco: true },
      { model: 'gomibako', at: [21.1, 3.2], rot: 0, deco: true },
      ...Array.from({ length: 13 }, (_, k) => ({ model: 'dobu-ita', at: [0.91 + 1.82 * k, 4.55], rot: 0, deco: true })),
      fence(1.595, 3.19), fence(3.645, 0.91),
      { id: 'kido', model: 'ura-kido', at: [4.555, 5.46], rot: 180, name: '나무 쪽문', look: '판자 쪽문. 바로 서쪽 판벽에 변소 퍼내는 구멍이 붙어 있고, 틈으로 맛국물 냄새가 샌다.' },
      fence(6.14, 2.26), door('d2', 7.7, '허리판 장지문', '판자 담에 난 허리판 장지문. 장지문 너머로 재봉틀 소리.'), fence(8.615, 0.97),
      fence(9.55, 0.9), door('d3', 10.465, '허리판 장지문', '판자 담에 난 허리판 장지문. 문 앞이 가장 질척하다.'), fence(12.27, 2.75),
      fence(14.11, 0.92), door('d4', 15.0, '허리판 장지문', '판자 담에 난 허리판 장지문. 안에서 시계 소리가 여럿 째깍인다.'), fence(16.36, 1.86),
      fence(17.93, 1.28), door('d5', 19.0, '허리판 장지문', '판자 담에 난 허리판 장지문. 머리 위 지붕에 빨래대가 걸렸다.'), fence(20.635, 2.41),
      { id: 'nukarumi', model: 'nukarumi', at: [10.4, 4.65], rot: 0, name: '진창', look: '검은 진흙과 물웅덩이. 두 줄 굽 자국 수십 개가 겹쳐 방향도 제각각이다.' },
      { model: 'monohoshi-dai', at: [19.6, 7.2], y: 6.45, rot: 0, deco: true },   // QA 11/28: 바닥(밑+0.6)이 용마루 7.0보다 위에 오게
      { model: 'common:person', at: [19.6, 7.3], y: 7.07, rot: 180,   // QA 11/28: 6.5면 허리까지 지붕에 묻혔다
        solid: false, deco: true,
        opts: { top: 'jacket', topColor: '#d9d4c4', bottom: 'pants', bottomColor: '#3a3530', hair: 'short', height: 1.6 } },
      { model: 'akichi-kakoi', at: [24.8, 7.4], rot: 90, deco: true },
      { id: 'yatai', model: 'icecream-yatai', at: [24.6, 10.0], rot: -90, opts: { lit: true }, name: '아이스크림 노점',
        look: '골목 어귀를 나간 모퉁이. 카바이드 불꽃 아래 얼음 통과 유리잔.',
        actions: [{ label: '장수 자리에서 골목을 본다', say: '보이는 건 골목 어귀 통로 끝, 골목이 꺾이는 데까지다. 꺾인 안쪽 골목은 과자 가게 담에 가려 하나도 보이지 않는다.' }] },
      { id: 'vendor', model: 'common:person', at: [25.4, 10.0], rot: -90, solid: false,
        opts: { top: 'jacket', topColor: '#d6d0bf', bottom: 'pants', bottomColor: '#8a7a52', hair: 'short', height: 1.62 },
        name: '아이스크림 장수',
        look: '크레이프 셔츠에 카키색 바지를 입은 마흔쯤의 장수다. “8시 전후로 여기서 골목 어귀를 드나드는 사람은 못 봤습니다. 손님들은 다 여기서 먹고 온 길로 돌아갔지요.”' },
      { id: 'kobayashi', model: 'common:person', at: [12.1, 4.2], rot: 180, solid: false, if: '!has:doro',
        opts: { top: 'jacket', topColor: '#151312', bottom: 'pants', bottomColor: '#eeeae0', hair: 'short', hairColor: '#151312', height: 1.64 },
        name: '고바야시 형사', look: '검은 알파카 상의에 흰 바지. 켜진 손전등을 들었다. "이 골목은 출구가 하나요. 앞뒤 11채는 지금 뒤지는 중이오."',
        lock: {
          id: 'doors', need: { seen: ['nagaya4', 'd5'], say: '부엌에서 본 셋집의 창을 찾아보자. 담을 따라가며 문 위의 지붕도 살피자.' }, log: '부엌에서 본 맞은편 셋집의 수와 지붕의 빨래대를 맞췄다. 헌책방 뒷문은 셋째, 과자 가게는 다섯째다.', type: 'choice', labels: ['헌책방 뒷문', '과자 가게 뒷문'],
          slotOptions: [['첫째', '둘째', '셋째', '넷째', '다섯째'], ['첫째', '둘째', '셋째', '넷째', '다섯째']],
          answer: ['셋째', '다섯째'], maxTries: 3, button: '뒷문을 짚는다',
          prompt: '“잘못 짚으면 엉뚱한 집을 뒤지게 되오.” 남쪽 담의 문 다섯을 서쪽부터 세자. 헌책방과 퉁소가 울린 집은 몇째인가?',
          then: { give: 'flashlight', say: '고바야시가 손전등을 건넨다. "부엌은 전등이 없어 캄캄했지. 진흙이 안까지 들어왔는지 이걸로 다시 보시오."' },
        } },
      { id: 'kobayashi2', model: 'common:person', at: [12.1, 4.2], rot: 180, solid: false, if: 'has:doro',
        opts: { top: 'jacket', topColor: '#151312', bottom: 'pants', bottomColor: '#eeeae0', hair: 'short', hairColor: '#151312', height: 1.64 },
        name: '고바야시 형사', look: '검은 알파카 상의에 흰 바지 차림인 고바야시 형사가 부엌 문턱의 진흙을 털었다. “안으로 들어온 자국인지, 밖으로 나간 자국인지 보시오.”',
        lock: {
          id: 'roji', need: { observe: { at: 'yatai', action: 0 }, seen: ['vendor'], say: '장수의 말을 듣고 노점 자리에서 골목을 보자. 시선이 어디까지 닿을까?' }, log: '진흙은 부엌 쪽으로 들었고 다른 출구는 막혔다. 같은 뒷문으로 나가 골목 안쪽만 움직였다면 노점에서는 보이지 않는다.', type: 'choice', labels: ['들어온 문', '나간 문', '그 뒤 간 곳'],
          slotOptions: [['가게 쪽', '부엌 뒷문'], ['가게 쪽 장지문', '부엌 뒷문', '2층 창', '마당 담'], ['골목 어귀로 큰길', '지붕 위', '골목 안쪽']],
          answer: ['부엌 뒷문', '부엌 뒷문', '골목 안쪽'], maxTries: 3, button: '고바야시에게 말한다',
          prompt: '“문지방의 흙과 장수의 눈이 닿는 데를 견줘 보시오.” 사내가 드나든 문과 밖으로 나온 뒤의 행선지를 추려 보자.',
        } },
    ],
    items: {
      flashlight: { name: '손전등', model: 'kaichu-dento', opts: { lit: true }, look: '고바야시에게 빌린 켜진 손전등. 둥근 불빛이 진창을 훑는다.' },
    },
    solution: '셋째·다섯째 → 부엌 뒷문, 부엌 뒷문, 골목 안쪽. 맞은편 셋집이 서쪽으로 셋 더 있는 문이 셋째, 빨래대 밑이 다섯째다. 진흙의 굽 자국이 안을 향했으니 뒷문으로 들어왔고, 장지문·담·2층은 막혔다. 골목 어귀는 장수가, 지붕은 과자 가게 주인이 지켰으니 범인은 골목 안쪽에서 사라졌다.',
    hints: [
      '문 다섯을 서쪽부터 세어 보세요. 부엌(방 5)에서 내다봤을 때 맞은편에 무엇이 보였는지, 과자 가게 지붕 빨래대가 어디인지가 열쇠입니다. 손전등을 받으면 부엌에 다시 가 보세요.',
      '노점 장수의 말과 "장수 자리에서 골목을 본다", 지붕 위 퉁소(방 7), 마당과 장지문(방 6), 부엌 문지방의 진흙을 함께 보세요.',
      '문 다섯을 서쪽부터 세고, 맞은편 셋집 문과의 위치 관계와 과자 가게 지붕 빨래대의 자리로 두 집 뒷문의 순번을 정하세요. 부엌 문지방의 진흙 자국이 어느 쪽을 향했는지로 들어온 문과 나간 문을 가리고, 골목 어귀와 지붕을 지킨 사람이 있는지로 그 뒤 간 곳을 정하세요.',
    ],
    fragment: {
      brief: '골목 어귀도 지붕도 지켜보는 눈이 있었다. 돌아서는 아케치의 줄무늬 옷이 유난히 눈에 밟혔다.',
      title: '연기처럼',
      text: '앞뒤 셋집 11채를 마루 밑에서 천장 속까지 뒤졌지만 수상한 사람은 없었다. 앞은 카페의 내가, 뒤 출구는 노점이, 지붕은 퉁소가 지켰다. 셋 다 골목을 나서는 사람을 못 봤다. 내 눈엔 그자가 연기처럼 사라진 것만 같았다.<br><br>새벽 1시가 넘어 우리는 풀려났다. 옆길 어귀에서 헤어질 때, 어깨를 흔들며 걷는 아케치의 굵은 줄무늬 유카타가 어둠 속에 또렷이 떠올랐다.',
    },
  });
})();
