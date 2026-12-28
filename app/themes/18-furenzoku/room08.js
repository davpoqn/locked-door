// 〈불연속〉 방 8: 洋館 1층 안쪽 — 복도·1층 변소·内海의 방·日本間(7월 19일 아침) — 슬리퍼·단도·엎어 둔 책으로 현장을 읽고(선택 3칸), 2층 복도 끝에서 본 시선으로 "알리바이가 가장 단단한 둘"을 가린다(선택 3칸, 결론 → 방 9).
// 근거: design/puzzles/18-furenzoku.md 「방 8」, design/themes/18-furenzoku.md 「방 8」·0절 수위, 원작 五·十二(内海만 1층, 日本間엔 자물쇠 없음), 十一(씻긴 단도는 化粧台에, 변소 슬리퍼, 엎어 둔 「危険な関係」, ピカ一의 고함 0시 18분), 二十(神山: 확실히 불가능한 둘). 검사: tools/puzzles/18-furenzoku/room08.py
// 되돌아가기: 결론 자물쇠는 방 3의 shisen 이 있어야 나온다(4장 ← 2장). room-plan 은 관문 1을 풀면 警部가 준다.
// 수위: 시신과 피는 만들지 않는다. 봉인됐던 문, 씻긴 단도, 벗어 둔 슬리퍼, 흩어진 실내화만.
G.registerRoom('18-furenzoku', 8, {
  title: '1층 안쪽 방들',
  place: '양관 1층 안쪽',
  intro: '1층 변소 바로 옆, 등이 굽은 시인 우쓰미가 혼자 쓰던 방. 문 안쪽에 남의 슬리퍼 한 켤레가 가지런히 벗어져 있다.',
  view: 'top',
  size: [10.92, 6.37], height: 3.0, cut: 's',
  floor: '#8a6440', floorStyle: 'boards', floorTile: 0.45, wall: '#e4dcc8', skirting: 0x74522f,
  partitions: [
    { from: [0, 1.82], to: [10.92, 1.82], gaps: [[0.5, 1.3], [2.0, 2.9], [7.3, 9.1]], full: true, head: [2.07, 2.07, 1.81] },
    { from: [1.82, 1.82], to: [1.82, 6.37], full: true },
    { from: [6.37, 1.82], to: [6.37, 6.37], full: true },
  ],
  mood: 'day',
  ambience: ['clock'],
  lights: [
    { at: [4.1, 2.4, 4.1], color: '#fff2dc', power: 0.8, range: 5 },
    { at: [5.0, 2.2, 0.9], color: '#ffe6b8', power: 0.6, range: 6 },
  ],
  start: [5.0, 0.9],
  items: {
    'room-plan': {
      name: '경부의 도면', model: 'room-plan',
      look: `<div class="paper">양관 2층  7월 18일 밤
북: 계단B·변소 / 야시로 / 빈방 / 광 / 히토미 / 계단A / 고세 ┐
    ─────────── 복도 ───────────  아야카
남:          / 우쓰기 / 미야케 / 가미야마 / 단고 / 모치즈키 / 우타가와 ┘
● 피카이치: 아야카 방 문 앞. 22시~23시 서서, 이후 문에 등을 대고 앉아 0시 18분까지 고함.</div>`,
    },
  },
  props: [
    { id: 'westend', model: 'yokan-door', at: [0, 0.91], rot: 90, name: '복도 서쪽 끝', look: '계단 B 아래로 이어지는 문. 2층 서쪽 끝 계단이 여기로 내려온다. 변소가 바로 옆이다.' },
    { id: 'benjo', model: 'toilet-wa', at: [0.91, 4.9], rot: 180, name: '1층 변소', look: '우쓰미 방 바로 옆 변소. 여자 손님들은 일부러 피했다고 한다.' },
    { id: 'rack', model: 'benjo-slippers', at: [0.91, 2.3], rot: 0, name: '변소 문 앞 슬리퍼 자리', look: '갈색 가죽 슬리퍼 두 켤레 자리 가운데 한 켤레가 비었다. 야에: "늘 두 켤레를 나란히 두는데요."' },
    { id: 'utsumidoor', model: 'yokan-door', at: [2.45, 1.82], rot: 0, opts: { open: true }, name: '우쓰미 방 문', look: '주재 순경의 봉인이 뜯긴 자국. 안쪽 돌림쇠는 열려 있다.' },
    { id: 'slippers', model: 'benjo-slippers', at: [2.1, 2.25], rot: 0, name: '문 안쪽의 슬리퍼', look: '갈색 가죽 슬리퍼 한 켤레가 문 바로 안쪽에 가지런히 벗어져 있다. 변소 문 앞의 것과 똑같은 슬리퍼다.' },
    { model: 'utsumi-stick', at: [3.0, 2.05], rot: 0, deco: true },
    { id: 'kesho', model: 'kesho-dai', at: [2.12, 4.1], rot: 90, opts: { dagger: true, wet: true }, name: '화장대',
      look: '호두나무 경대 상판에 물 자국, 그 위에 씻긴 단도 한 자루. 날밑 없는 단도의 검은 옻칠 칼집에 흰 끈 자루. 홀 담화실 장식장(방 2)의 것과 같은 짝이다. 경부: "장식장 받침이 하나 더 비었소."' },
    { id: 'bed', model: 'guest-bed', at: [5.32, 4.42], rot: -90, opts: { turned: true }, name: '우쓰미의 침대', look: '모포가 걷혀 있다. 베개맡이 움푹하다. 읽다 일어난 자리다.' },
    { model: 'nightstand', at: [6.07, 3.22], rot: -90, deco: true },
    { id: 'book', model: 'kiken-book', at: [5.12, 4.52], y: 0.62, rot: 15, name: '엎어 둔 책', look: '『위험한 관계』. 읽던 쪽을 펼친 채 엎어 두었다. 우쓰미는 침대에서 내려와 문 쪽으로 걸어갔다. 경부: "찔린 건 뒤에서였소."' },
    { id: 'rslip', model: 'room-slippers', at: [4.02, 4.42], rot: 40, opts: { scattered: true }, name: '우쓰미의 실내화', look: '회청색 펠트 실내화. 한 짝이 두 자쯤 떨어져 뒤집혀 있다.' },
    { model: 'yokan-window', at: [4.09, 6.37], rot: 180, deco: true },
    ...[6.82, 7.73, 8.64, 9.55, 10.46].map((x) => ({ model: 'tatami-mat', at: [x, 3.5], rot: 0, solid: false, deco: true })),
    { id: 'nihonma', model: 'fusuma-pair', at: [8.2, 1.82], rot: 0, opts: { open: true }, name: '피카이치의 다다미방', look: '맹장지로 막은 일본식 방. 자물쇠가 없다. 그 밤 주인 피카이치는 2층 복도에 있었다. 방석 위에 바둑돌 몇 알.' },
    { model: 'tokonoma', at: [8.2, 6.37], rot: 180, deco: true },
    { id: 'k1', model: 'common:person', at: [5.0, 0.95], rot: 180, solid: false, if: '!scene_open',
      opts: { top: 'coat', topColor: '#3a3632', bottom: 'pants', bottomColor: '#2e2b28', hair: 'short', hairColor: '#7a7570', hat: 'bowler', hatColor: '#2a2724', height: 1.66 },
      name: '히라노 경부', look: '"23시에서 24시 사이요. 이번엔 쓰지도 않을 걸 두고 가지 않았소. 방울도 가루도 없소."',
      lock: {
        id: 'scene', log: '변소 슬리퍼와 담화실 장식장의 칼이다. 책을 읽다 문 쪽으로 간 우쓰미는 뒤에서 찔렸다. 손님에게 안심하고 등을 보인 거라면, 서로 알던 사이였으리라.', type: 'choice', labels: ['범인이 신고 온 것', '흉기의 출처', '우쓰미와 범인은'],
        slotOptions: [['변소 슬리퍼', '맨발', '자기 구두'], ['담화실 장식장', '주방 칼', '오진 방'], ['모르는 사이', '아는 사이']],
        answer: ['변소 슬리퍼', '담화실 장식장', '아는 사이'], maxTries: 3, button: '경부에게 말한다',
        prompt: '경부가 묻는다. “찾아온 이는 무엇을 신었고 칼은 어디서 가져왔소? 우쓰미에겐 낯선 사람이었을까?”',
        then: { give: 'room-plan', say: '경부가 연필 도면을 내민다. "그 밤 2층은 피카이치가 지켰다고들 하지. 그가 앉았던 자리, 아야카 방 문 앞에 가서 직접 앉아 보시오."' },
      } },
    { id: 'k2', model: 'common:person', at: [5.0, 0.95], rot: 180, solid: false, if: 'scene_open&!has:shisen',
      opts: { top: 'coat', topColor: '#3a3632', bottom: 'pants', bottomColor: '#2e2b28', hair: 'short', hairColor: '#7a7570', hat: 'bowler', hatColor: '#2a2724', height: 1.66 },
      name: '히라노 경부', look: '"2층 복도 끝, 아야카 방 문 앞이오. 앉아 보고 오시오."' },
    { id: 'k3', model: 'common:person', at: [5.0, 0.95], rot: 180, solid: false, if: 'has:shisen',
      opts: { top: 'coat', topColor: '#3a3632', bottom: 'pants', bottomColor: '#2e2b28', hair: 'short', hairColor: '#7a7570', hat: 'bowler', hatColor: '#2a2724', height: 1.66 },
      name: '히라노 경부', look: '히라노 경부가 짚는다. “간밤에 고함이 5초도 안 끊겼다는 건 여럿이 들었소.<br><br>다들 제 방에 있었다, 아무도 안 나왔다고 본 건 피카이치요. 야시로 씨 부부는 서로가 증인이고.”',
      lock: {
        id: 'ch4a', log: '두 계단도 문도 다 보인다. 피카이치 말대로라면 아무도 내려가지 않았다. 그와 그가 등을 기댄 문 안의 아야카, 둘의 알리바이가 가장 단단해 보인다.', type: 'choice', labels: ['피카이치 자리에서 안 보이는 다른 문·계단', '그의 말이 맞다면 2층에서 내려간 사람', '알리바이가 가장 단단한 둘'],
        slotOptions: [['없다', '계단 B', '변소 문', '가즈마 방 문'], ['아무도', '단고', '가즈마'], ['피카이치와 아야카', '가즈마와 아야카', '피카이치와 단고', '나와 교코']],
        answer: ['없다', '아무도', '피카이치와 아야카'], maxTries: 3, button: '경부에게 말한다',
        prompt: '경부가 복도를 둘러봤다. “저 자리에서 놓칠 문이나 계단이 있소? 피카이치 말대로라면 누가 내려갔소? 어느 두 사람의 알리바이가 가장 단단해 보이오?”',
      } },
  ],
  solution: '관문 1: 변소 슬리퍼, 담화실 장식장, 아는 사이. 결론: 없다(곧은 복도라 두 계단과 모든 문이 보인다), 아무도, 피카이치와 아야카(피카이치의 고함은 모두가 들었고, 아야카의 문엔 그가 등을 대고 있었다. 다른 손님은 피카이치의 말, 나와 교코는 서로의 말뿐).',
  hints: [
    '우쓰미 방 문 안쪽의 슬리퍼와 변소 문 앞 슬리퍼 자리, 화장대의 단도, 침대의 책을 보고 경부에게 답하세요. 관문을 풀면 받는 도면을 들고 2층 복도(방 3)에 가 보세요.',
    '슬리퍼는 어디 것이고, 단도는 어느 장식장의 짝인가요. 책을 엎어 두고 일어나 문 쪽으로 걸어가다 뒤에서 찔렸다면. 2층 복도 끝에 앉으면 무엇이 보이나요. 다른 손님들의 알리바이는 누구의 눈에 기대나요.',
    '문 안쪽 슬리퍼는 변소 문 앞에서 빈 한 켤레와 같은 것, 단도는 홀 담화실 장식장의 짝입니다. 우쓰미가 책을 엎어 두고 일어나 문 쪽으로 걷다 뒤에서 찔렸다면, 등을 보여도 괜찮던 상대입니다. 아야카 방 문에 등을 대고 앉으면 두 계단과 모든 문이 보이니, 그의 말대로라면 2층에서는 아무도 내려가지 않았습니다. 다른 손님은 피카이치의 말에, 나와 교코는 서로의 말에 기대니, 남는 둘은 고함치던 그와 그가 등을 댄 문 안의 사람입니다.',
  ],
  fragment: {
    brief: '고함은 여럿이 들었다. 복도에 아무도 나오지 않았다는 건 피카이치의 말이다. 말다툼이 시작된 때로 돌아가 식당 밖 진흙에 찍힌 발을 따라가자.',
    title: '복도에 울린 고함',
    text: '가미야마가 수첩에 굵게 적었다. “우쓰미를 죽일 수 없었던 사람은 둘. 문 앞에서 고함치던 피카이치와 그 문 안에 틀어박힌 아야카.” 그 밤 9시의 격투는 홀에서 식당을 지나 정원까지 이어졌다고 한다. 식당 문 밖, 비 갠 젖은 흙에 그 밤의 발자국이 아직 남아 있다.',
  },
});
