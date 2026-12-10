// 〈봉인된 갱도〉 방 6: 봉쇄된 갱도 — 미끼로 앞서 들어간 감독이 탄괴에 깔려 있다. 들고 간 것 중 없어진 것, 탄괴가 온 곳, 친 자가 있을 곳을 기쿠치에게 답한다(선택형 3칸).
// 근거: design/puzzles/03-koki.md 「방 6」, design/themes/03-koki.md 「방 6」 배치표, 원작 4절(5절의 해석은 아직 드러내지 않는다).
// 수위: 짓뭉개진 얼굴과 가슴은 화면 밖. 시신은 거적과 탄괴로 가린 모습으로만 둔다.
// 검사: tools/puzzles/03-koki/room06.py
G.registerRoom('03-koki', 6, {
  title: '봉쇄된 갱도',
  intro: '14시. 감독이 단도를 들고 혼자 앞서 좌편반에 들어갔고, 우리는 방화문 안으로 뒤따랐다. 7번 막장 가까이에서 우리는 그것을 보았다.',
  cards: [
    { id: 'r6-carry', title: '단도와 켠 등', text: '오른손에 칼집째 든 단도, 왼손에 켠 등을 들고요.', at: 'women' },
    { id: 'r6-face', title: '알아볼 수 없는 얼굴', text: '얼굴로는 누구인지 알아볼 수 없다. 남은 것은 감독의 잠방이와, 곁에 떨어진 감독의 단도.', at: 'body', if: 'slab.moved' },
    { id: 'r6-nolamp', title: '없는 등', text: '둘레를 등불로 다 비춰 보았지만 감독이 들고 간 등은 어디에도 없었다.', at: 'body', if: 'slab.moved' },
    { id: 'r6-roof', title: '멀쩡한 천반', text: '천반은 멀쩡해. 널 하나 빠진 데 없네. 낙반이 아니야.', at: 'kakari' },
    { id: 'r6-scar', title: '탄벽의 새 단면', text: '시신 바로 옆 탄벽, 허리 높이쯤에 막 깨져 나간 번들거리는 새 단면이 있다. 크기도 생김도 시신 위의 평평한 탄괴의 깨진 면과 같다.', at: 'scar' },
    { id: 'r6-bar', title: '빗장 걸린 입구', text: '감독님이 들어가신 뒤로 이 문을 지나간 건 사람이고 탄차고 하나도 없습니다. 이제 제가 빗장을 풀기 전엔 아무것도 못 나갑니다.', at: 'door', if: 'barred' },
  ],
  place: '봉쇄된 편반',
  view: 'top',   // 폭 2.6 m 긴 갱도라 조감이 낫다
  size: [16.0, 2.6], height: 2.3, cut: 'n',
  floor: '#26231f', floorTile: 1.0, floorStyle: 'gravel',
  wall: '#1c1b1f', skirting: 0x111012,
  mood: 'lamp',
  ambience: ['drip'],
  lights: [   // QA 11/27: 방 조명이 쌓이던 엔진 버그를 고치니 화면이 거의 검어(평균 밝기 8~11/255) 늘 켜진 등의 세기 2배, 닿는 거리 1.8배
    { at: [3.0, 1.9, 2.2], color: '#d9b46c', power: 1.8, range: 9 },
    { at: [9.0, 1.9, 2.2], color: '#d9b46c', power: 1.8, range: 9 },
    { at: [14.0, 1.9, 2.2], color: '#d9b46c', power: 1.8, range: 9 },
  ],
  start: [1.5, 2.2],
  startItems: ['mylamp', 'lamp121', 'callnote'],
  items: {
    mylamp: {
      name: '예비 안전등 ‘예비 3호’', model: 'wolf-lamp', opts: { num: '예비 3호', lit: true },
      look: '감시소 번인이 켜 준 울프 안전등.',
    },
    lamp121: {
      name: '물 마시는 곳의 안전등 ‘하-121’', model: 'lamp-121',
      look: '미네키치의 울프 안전등. 기름은 반 넘게 남았고 심지는 올린 채 꺼졌다. 계장이 맡겨 두었다.',
    },
    callnote: {
      name: '전화 받은 메모', model: 'denpyo',
      look: '<div class="paper">13시 5분　갱외선\n삿포로 본사 서무계에서　아사카와 감독에게\n용건은 말하지 않음. 감독이 전화실에서 받음.</div><p>기쿠치가 이 메모를 한참 들여다보았다.</p>',
    },
    dosu: {
      name: '아사카와 감독의 단도', model: 'dosu',
      look: '검은 옻칠 칼집의 비수. 칼은 칼집에서 뽑힌 적이 없다.',
    },
  },
  props: [
    // ── 서쪽 끝: 편반 입구 방화문(안쪽 면) ──
    { id: 'door', model: 'fire-door-panban', at: [0, 1.3], rot: 90, opts: { inside: true }, name: '편반 입구 큰 방화문(안쪽)',
      look: '좌편반 입구의 쌍여닫이 철문. 빗장은 바깥, 수평갱 쪽에만 있다. 바깥에서 반장들이 지키고 있다.',
      looks: [
        { if: '!barred', text: '문짝이 아직 조금 벌어져 있다. 기쿠치가 바깥 반장에게 신호하기를 기다린다.' },
        { if: 'barred', text: '반장이 문틈으로 외친다. "감독님이 들어가신 뒤로 이 문을 지나간 건 사람이고 탄차고 하나도 없습니다. 이제 제가 빗장을 풀기 전엔 아무것도 못 나갑니다." 이 편반에서 바깥으로 나가는 길은 이 문 하나다.' },
      ],
      actions: [{ label: '반장에게 바깥에서 빗장을 걸게 한다', if: '!barred', set: 'barred', say: '기쿠치가 손짓하자 철문 두 짝이 마주 닫히고, 바깥에서 굵은 빗장이 걸렸다. 계장이 혀를 찬다. "편반 하나를 막으면 출탄이 얼마나 늦어지는지 아나?"' }] },

    // ── 편반 ──
    { model: 'rail-straight', at: [1.0, 1.3], rot: 90, deco: true },
    { model: 'rail-straight', at: [3.0, 1.3], rot: 90, deco: true },
    { model: 'rail-straight', at: [5.0, 1.3], rot: 90, deco: true },
    { model: 'rail-straight', at: [7.0, 1.3], rot: 90, deco: true },
    { model: 'rail-straight', at: [9.0, 1.3], rot: 90, deco: true },
    { model: 'rail-straight', at: [11.0, 1.3], rot: 90, deco: true },
    { model: 'rail-straight', at: [13.0, 1.3], rot: 90, deco: true },
    { model: 'rail-straight', at: [15.0, 1.3], rot: 90, deco: true },
    { model: 'vent-main', at: [2.0, 2.6], rot: 180, solid: false, deco: true },
    { model: 'vent-main', at: [6.0, 2.6], rot: 180, solid: false, deco: true },
    { model: 'vent-main', at: [10.0, 2.6], rot: 180, solid: false, deco: true },
    { model: 'wire-lamp', at: [3.0, 2.6], rot: 180, solid: false, deco: true },
    { model: 'wire-lamp', at: [9.0, 2.6], rot: 180, solid: false, deco: true },
    { model: 'wire-lamp', at: [14.0, 2.6], rot: 180, solid: false, deco: true },
    { id: 'tubs', model: 'tub', at: [3.2, 1.3], y: 0.156, rot: 90, opts: { load: true, no: '18' }, name: '멈춘 탄차 행렬',
      look: '통행금지로 멈춘, 석탄을 가득 실은 탄차들. 7번 막장 쪽까지 열 몇 대가 줄지어 서 있다. 탄차에는 번호가 하나씩 붙어 있다.' },
    { model: 'tub', at: [5.2, 1.3], y: 0.156, rot: 90, opts: { load: true, no: '22' }, deco: true },
    { model: 'tub', at: [7.2, 1.3], y: 0.156, rot: 90, opts: { load: true, no: '9' }, deco: true },
    { model: 'tub', at: [9.2, 1.3], y: 0.156, rot: 90, opts: { load: true, no: '31' }, deco: true },
    { id: 'women', model: 'common:person', at: [3.4, 2.25], rot: 0, solid: false, opts: { top: 'tshirt', topColor: '#6a5a48', bottom: 'skirt', bottomColor: '#4a3e32', skin: '#c99a76', hair: 'ponytail', hairColor: '#1a1410', height: 1.52 }, name: '탄차 곁의 운반부들',
      look: '"감독님이오? 20분쯤 전에 지나가셨어요. 오른손에 칼집째 든 단도, 왼손에 켠 등을 들고요. 등을 든 사람이 저쪽 7번 막장 앞까지 가는 걸 다들 봤어요. 그 뒤로 이쪽으로 돌아온 사람은 없고요. 저 끝은 물 마시는 곳, 막다른 데예요."' },
    { model: 'common:person', at: [5.4, 2.25], rot: 0, solid: false, opts: { top: 'tshirt', topColor: '#5e5246', bottom: 'skirt', bottomColor: '#3e352c', skin: '#c99a76', hair: 'bob', hairColor: '#1a1410', height: 1.5 }, deco: true },
    { model: 'common:person', at: [7.0, 0.4], rot: 180, solid: false, opts: { top: 'tshirt', topColor: '#6a5a48', bottom: 'skirt', bottomColor: '#4a3e32', skin: '#c99a76', hair: 'long', hairColor: '#1a1410', height: 1.48 }, deco: true },
    { model: 'common:person', at: [9.4, 2.25], rot: 0, solid: false, opts: { top: 'tshirt', topColor: '#54493e', bottom: 'skirt', bottomColor: '#3a3128', skin: '#c99a76', hair: 'ponytail', hairColor: '#2a1e16', height: 1.55 }, deco: true },

    // ── 동쪽 끝: 7번 막장 가까이 ──
    { id: 'kakari', model: 'common:person', at: [11.6, 2.25], rot: 90, solid: false, opts: { top: 'jacket', topColor: '#3a3a36', bottomColor: '#2e2d2a', height: 1.68 }, name: '갱내 계장',
      look: '계장이 잿빛 얼굴로 등을 들어 천반을 비춰 보인다. "천반은 멀쩡해. 널 하나 빠진 데 없네. 낙반이 아니야." 무기를 든 감독이 칼도 한 번 못 뽑고… 하고 중얼거린다.' },
    { id: 'body', model: 'covered-body', at: [14.4, 1.4], rot: 90, state: { slab: '!slab.moved' }, name: '"아사카와 감독"',
      look: '7번 막장 입구 가까운 길바닥. 사람 하나가 큰대자로 누웠고, 평평한 탄괴가 그 상반신을 짓누르고 있다. 아랫도리에 감독의 잠방이.',
      looks: [{ if: 'slab.moved', text: '탄괴를 치우자 계장이 얼른 거적을 덮었다. 얼굴로는 누구인지 알아볼 수 없다. 남은 것은 감독의 잠방이와, 곁에 떨어진 감독의 단도. 계장이 신음한다. "아사카와 감독이야…" 둘레를 등불로 다 비춰 보았지만 감독이 들고 간 등은 어디에도 없었다.' }],
      actions: [{ label: '계장과 함께 탄괴를 치운다', if: '!slab.moved', set: 'slab.moved', say: '탄괴는 둘이 겨우 들 만큼 무거웠다.' }] },
    { model: 'coal-slab', at: [12.9, 2.1], rot: 15, if: 'slab.moved', deco: true },
    { id: 'scar', model: 'coal-wall', at: [14.4, 2.6], rot: 180, opts: { scar: true }, name: '탄벽의 새 단면',
      look: '시신 바로 옆 탄벽, 허리 높이쯤에 막 깨져 나간 번들거리는 새 단면이 있다. 크기도 생김도 시신 위의 평평한 탄괴의 깨진 면과 같다. 탄괴는 다른 데서 가져온 것이 아니다.' },
    { id: 'dosu', model: 'dosu', at: [13.2, 0.6], rot: 70, take: 'dosu', name: '감독의 단도',
      look: '시신 곁에 칼집째 떨어진 단도. 칼은 한 번도 뽑히지 않았다. 계장이 나에게 맡긴다.' },
    { id: 'kikuchi', model: 'common:person', at: [15.6, 0.55], rot: -90, solid: false, opts: { top: 'jacket', topColor: '#5a4a3a', bottomColor: '#3a3128', skin: '#d79a7a', hair: 'short', hairColor: '#1d1712', height: 1.78 }, name: '기쿠치 기사',
      look: '방금 7번 철문을 보고 돌아온 기쿠치. "철문은 10시 30분 그대로요. 점토는 바른 채 말랐고, 쇠는 완전히 식었소." 그러고는 선 채로 조는 듯 눈을 가늘게 뜬다.',
      lock: {
        id: 'bait', log: '탄괴에 깔린 감독의 시신을 살폈다. 단도는 곁에 있고 잠방이는 입었는데 안전등만 없다. 탄괴는 바로 옆 탄벽에서 떨어져 나왔고, 빗장이 걸려 아무것도 나가지 못했으니 친 자는 이 편반 안에 있다.', type: 'choice', button: '기쿠치에게 답한다', labels: ['시신 곁에 없는 것', '탄괴가 온 곳', '친 자는 지금'],
        slotOptions: [
          ['단도', '안전등', '잠방이', '없음'],
          ['천반 낙반', '다른 데서', '바로 옆 탄벽'],
          ['편반 밖으로', '7번 막장 안', '편반 끝 너머', '이 편반 안'],
        ],
        answer: ['안전등', '바로 옆 탄벽', '이 편반 안'], maxTries: 3,
        cards: ['r6-carry', 'r6-nolamp', 'r6-roof', 'r6-scar', 'r6-bar'],
        aha: '단도와 켠 등을 들고 갔는데 등만 없다. 천반은 멀쩡하고 탄괴는 옆 탄벽에서 깼다. 입구는 빗장, 철문은 봉인, 끝은 막다른 곳이다.',
        prompt: '기쿠치가 눈을 뜨고 묻는다. "감독이 들고 들어간 것 중 <b>시신 곁에 없는 것</b>은? 저 탄괴는 <b>어디서 왔소</b>? 그리고 이렇게 한 자는 <b>지금 어디 있겠소</b>?"',
      } },
  ],
  solution: '안전등 / 바로 옆 탄벽 / 이 편반 안. 감독은 단도와 켠 등을 들고 들어갔는데, 단도는 칼집째 곁에, 잠방이는 시신이 입고, 등만 없다. 천반은 멀쩡하고 옆 탄벽에 같은 크기의 새 단면이 있다. 입구는 빗장이 걸려 아무것도 나가지 않았고, 7번 막장은 봉인 그대로, 편반 끝 물 마시는 곳은 막다른 곳이다.',
  hints: [
    '편반 입구 문의 빗장을 걸게 하고, 탄차 곁의 운반부들, 계장, 시신(탄괴를 치운 뒤), 탄벽, 단도, 기쿠치 기사를 조사하세요.',
    '감독이 들고 지나간 것은 운반부들이 봤습니다. 시신 곁에 무엇이 남고 무엇이 없는지 보세요. 탄괴는 천반(계장)과 탄벽의 새 단면으로 가립니다. 친 자가 나갈 수 있는 길은 편반 입구, 7번 철문, 편반 끝 셋뿐입니다.',
    '시신 곁에 있는 것과 없는 것을 감독이 들고 들어간 물건과 견주세요. 탄괴는 천반과 옆 탄벽의 새 단면 중 어느 쪽이 맞는지, 친 자가 빠져나갈 수 있는 길은 입구·철문·편반 끝 가운데 막힌 곳이 어디인지 따져 보세요. 세 칸을 이 순서로 채우면 됩니다.',
  ],
  fragment: {
    title: '세 번째 시신',
    text: '미끼를 잃었다. 한발 늦었다. 계장은 단도를 든 내 손을 보다가 7번 철문 쪽으로 눈을 돌렸다. 무기도 없이, 무기를 든 사내를 차례차례 해치우는 것. 철문 안에서 나올 수 없는 것. 그는 끝내 그 말을 입 밖에 내지 않았다.<br><br>기쿠치 기사가 7번 철문 위의 배기관에 손을 대 보았다. 가스는 거의 위험이 없을 만큼 묽어졌다. 쇠문은 완전히 식었다. "열어 봅시다. 뼈가 있는지 없는지만 보면 됩니다." 둘은 철문 틈의 마른 점토를 긁어내기 시작했다. 바스러진 점토가 내 발등에 떨어졌다.',
  },
});
