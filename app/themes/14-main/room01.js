// 〈마인〉 방 1: 명수대 무도회 홀 — 악단장의 순서표와 공작부인의 춤 카드, 발코니 빗장으로 광대가 나타난 곡·그때 공작부인의 자리·광대가 드나든 문을 읽는다(선택 3칸).
// 근거: design/puzzles/14-main.md 「방 1」, design/themes/14-main.md 「공간 1」, 원작 1·2장. 검사: tools/puzzles/14-main/room01.py
G.registerRoom('14-main', 1, {
  title: '명수대 무도회 홀',
  place: '공작부인의 무도회 홀',
  intro: '1938년 3월 15일 밤, 명수대. 무용가 주은몽의 생일 무도회다. 손님 명단에 없는 주홍빛 광대가 잠깐 나타났다.',
  view: 'fp', stand: [4.5, 7.4], face: 's',
  size: [9.0, 13.5], height: 4.2, cut: 's',
  floor: '#8a6440', floorTile: 0.45, floorStyle: 'boards', wall: '#cdbf98', skirting: 0x5e4128,
  mood: 'lamp',
  ambience: ['crowd', 'hum'],
  lights: [
    { at: [4.5, 3.2, 4.5], color: '#ffd9a0', power: 1.3, range: 7 },
    { at: [4.5, 3.2, 9.0], color: '#ffd9a0', power: 1.3, range: 7 },
    { at: [0.6, 0.8, 6.75], color: '#ff9a50', power: 0.6, range: 3 },
  ],
  start: [4.5, 7.4],
  startItems: ['meishi'],
  items: {
    meishi: {
      name: '이선배의 명함', model: 'iseonbae-myeongham',
      look: '현관 안내인에게 내민 명함. 한 줄뿐이다. ‘화가 이선배’. 청년화가 김수일 군을 대신해 왔다고 둘러댔다. 서울에 그런 화가는 없다. 이 수염과 모노클 밑의 얼굴이 나, 유불란이니까.',
    },
    card: {
      name: '공작부인의 춤 카드', model: 'chodaejang',
      look: `<div class="paper">상아빛 카드에 금박 공작 깃. ‘주은몽 · 1938. 3. 15.’
곡마다 파트너가 미리 이름을 적어 예약했다. 춤을 마친 곡에는 부인이 손수 연필로 ✓를 그었다.

1 왈츠 ········ 오상억 ✓
2 폭스트롯 ···· 백남수
3 파소 도블레 · 문학수
4 왈츠 ········ 백남수 ✓
5 폭스트롯 ···· 이선배
6 블루스 ······ 백영호 ✓</div>`,
    },
  },
  props: [
    // ── 남쪽: 밴드 무대 ──
    { id: 'band', model: 'band-dan', at: [4.5, 11.95], rot: 180, name: '밴드 무대',
      look: '여섯 사람 악단. 드럼 옆 캐스터네츠 한 쌍이 엎어져 있다. 악단장이 보면대에 연필로 무언가를 적는다.' },
    { model: 'palgeori-uija', at: [1.7, 11.2], rot: 90, deco: true },   // 악단장 의자
    { id: 'prog', model: 'akbo-2', at: [1.7, 11.2], y: 0.45, rot: 90, name: '악단장의 연주 순서표',
      look: `<div class="paper"><b>명수대 생일 무도회 · 연주 순서</b>
9:30  1 왈츠
9:42  2 폭스트롯
9:54  3 파소 도블레 (캐스터네츠)
10:06 4 왈츠
10:18 5 폭스트롯
10:30 6 블루스

<i>연필 메모</i>: 캐스터네츠를 웬 주홍 광대가 드럼 옆에서 빼앗아 엇박으로 쳤다. 투우사 손님이 웃었다. 곡 끝나기 전에 사라짐. 무대에서는 종려수에 가려 문 쪽이 안 보인다.</div>` },
    { id: 'chair', model: 'palgeori-uija', at: [7.3, 11.0], rot: -90, name: '밴드 옆 의자',
      look: '밴드 바로 옆 팔걸이 의자. 비로드 팔걸이에 흰 분가루가 손바닥 모양으로 묻었다. 얼굴에 분을 떡칠한 누군가가 여기 기대 서 있었다.' },

    // ── 서쪽: 벽난로와 춤 카드 ──
    { id: 'fire', model: 'hall-byeongnallo', at: [0, 6.75], rot: 90, opts: { lit: true }, name: '대리석 벽난로',
      look: '3월이라 장작불을 약하게 지폈다. 선반 위에 공작 깃 장식의 카드 한 장이 놓여 있다. 공작부인이 화장을 고치러 나가며 내려놓은 것이다.' },
    { id: 'cardp', model: 'chodaejang', at: [0.32, 6.75], y: 1.15, rot: 90, take: 'card', name: '벽난로 선반의 카드',
      look: '상아빛 카드에 금박 공작 깃. 공작부인의 춤 카드다.' },

    // ── 북쪽: 발코니 ──
    { id: 'bal1', model: 'balcony-door', at: [3.0, 0], rot: 0, name: '발코니 문(서쪽)',
      look: '유리 쌍여닫이 너머 대리석 난간과 달빛에 녹은 한강, 멀리 서울의 네온. 놋쇠 빗장은 지금 벗겨져 있다.',
      actions: [{ label: '빗장을 만져 본다', if: '!bolt', set: 'bolt', say: '다섯째 곡 폭스트롯 때 내가 이 빗장을 벗기고 부인을 발코니로 데리고 나갔다. 그 전까지는 3월 밤바람이 차다고 안내인이 안에서 걸어 두었다. 빗장 쇠에 먼지가 그대로였다.' }] },
    { id: 'bal2', model: 'balcony-door', at: [6.0, 0], rot: 0, name: '발코니 문(동쪽)',
      look: '이쪽 빗장은 지금도 안에서 걸려 있다. 밤새 한 번도 열리지 않았다.' },
    { id: 'palm1', model: 'jongryeo-pacho', at: [0.55, 0.9], rot: 0, deco: true },
    { id: 'palm2', model: 'jongryeo-pacho', at: [1.6, 0.6], rot: 0, opts: { kind: 'pacho' }, deco: true },
    { id: 'sofa', model: 'yang-sofa', at: [1.3, 1.9], rot: 180, opts: { color: 0x8a6a3a }, name: '종려수 그늘의 소파',
      look: '파초 잎 그늘이 진 금갈색 소파. 홀이 한눈에 들어온다. 화장을 고치러 간 부인이 돌아오기 전에 수첩을 정리해 두자.',
      lock: {
        id: 'clown', need: { proof: 'got_card&bolt', seen: ['prog'], say: '순서표와 선반의 춤 카드를 견주자. 서쪽 발코니 빗장은 언제 풀렸을까?' }, log: '캐스터네츠가 울린 건 세 번째 파소도블레다. 그때 부인은 홀을 비웠다. 발코니의 빗장이 그대로라면 드나들 문은 동쪽 쌍문이다.', type: 'choice', labels: ['광대가 나타난 곡', '그때 공작부인', '광대가 드나든 문'],
        slotOptions: [['1 왈츠', '2 폭스트롯', '3 파소도블레', '4 왈츠', '5 폭스트롯', '6 블루스'], ['춤추고 있었다', '발코니에 있었다', '홀에 없었다'], ['발코니 문', '동쪽 쌍문']],
        answer: ['3 파소도블레', '홀에 없었다', '동쪽 쌍문'], maxTries: 3, button: '무도회를 재현한다',
        prompt: '지금 연주하는 곡과 광대가 끼어든 곡을 나누자. 몇째 곡이었고 부인은 어디 있었나? 광대가 드나든 문도 찾아보자.',
      } },

    // ── 동쪽: 복도 문 ──
    { id: 'door', model: 'yang-ssangmun', at: [9.0, 10.5], rot: -90, name: '동쪽 쌍여닫이 문',
      look: '넓고 긴 복도로 나가는 문. 복도 왼편 끝이 화장실, 오른편 끝이 현관이다. 공작부인은 좀 전에 이 문으로 나갔다.' },
    { id: 'usher', model: 'common:person', at: [8.2, 9.5], rot: -90, opts: { top: 'jacket', topColor: '#22201e', bottom: 'pants', bottomColor: '#22201e', hair: 'short', hairColor: '#1a1412', height: 1.68 }, name: '젊은 안내인',
      look: '머리를 곱게 가른 젊은 안내인. 명함 쟁반을 들고 있다. "광대 차림 손님은 현관으로 들어온 일이 없습니다. 명함도 받지 않았고요." 쟁반에는 이선배의 것을 비롯해 명함이 수북하다.' },
    { id: 'oh', model: 'common:person', at: [1.5, 8.7], rot: 90, opts: { top: 'coat', topColor: '#1c1a1c', bottom: 'pants', bottomColor: '#1c1a1c', hair: 'short', hairColor: '#141210', glasses: true, height: 1.74 }, name: '중국복 차림의 신사',
      look: '검은 모본단 중국복에 금테안경. 고문변호사 오상억이 은 시가렛 케이스를 연다. “첫 곡은 부인과 췄소. 상해에서 온 스텝이오. 그 뒤로는 저 벽가에서 줄곧 시가를 피웠지. 광대가 캐스터네츠를 칠 때도 말이오.”' },

    // ── 장식 ──
    { model: 'syandeul-rie', at: [4.5, 4.5], y: 2.9, opts: { lit: true }, deco: true },
    { model: 'syandeul-rie', at: [4.5, 9.0], y: 2.9, opts: { lit: true }, deco: true },
    { model: 'palgeori-uija', at: [0.7, 4.0], rot: 90, deco: true },
    { model: 'palgeori-uija', at: [0.7, 9.6], rot: 90, deco: true },
    // 음악이 쉬는 동안 벽가에 머문 손님들. 이동 가능한 마루 가운데와 두 문 앞은 비워 둔다.
    { model:'common:person', at:[7.41,2.84], rot:-64, deco:true, opts:{masque:'fan',height:1.61} },
    { model:'common:person', at:[6.53,3.12], rot:78, deco:true, opts:{masque:'white',height:1.78} },
    { model:'common:person', at:[1.33,3.51], rot:62, deco:true, opts:{masque:'dinner',height:1.71} },
    { model:'common:person', at:[2.22,3.58], rot:-66, deco:true, opts:{masque:'plum',height:1.65} },
    // 무대 양옆에서 노래를 듣는 하객. 무대 중앙과 계단은 열어 둔다.
    { model:'common:person', at:[3.34,10.02], rot:54, deco:true, opts:{masque:'fan',height:1.63,velvet:0x773448} },
    { model:'common:person', at:[5.70,10.36], rot:-46, deco:true, opts:{masque:'white',height:1.72,velvet:0x354557} },
  ],
  solution: '3 파소도블레 / 홀에 없었다 / 동쪽 쌍문. 캐스터네츠는 3번 곡뿐이다. 춤 카드의 ✓는 1·4·6번뿐이니 부인은 3번 곡을 추지 않았다. 발코니 빗장은 5번 곡까지 안에서 걸려 있었으니 발코니에도 없었고, 광대도 발코니로 드나들 수 없었다. 남는 것은 동쪽 복도 문이다.',
  hints: [
    '밴드 무대 앞의 순서표, 벽난로 선반의 카드, 발코니 문 두 짝을 보세요. 카드는 가져가서 펼쳐 보세요.',
    '광대가 캐스터네츠를 친 곡은 순서표에 하나뿐입니다. 그 곡에 공작부인은 ✓를 그었나요? 발코니 빗장은 언제까지 걸려 있었나요?',
    '순서표에서 캐스터네츠가 적힌 곡 번호를 찾고, 그 번호에 공작부인의 카드가 어떻게 표시되어 있는지 보세요. 발코니 빗장이 걸려 있던 시간과 그 곡의 시간을 견주면 광대가 발코니로 드나들었는지 가려집니다. 남는 문이 어느 쪽인지는 홀의 문 배치로 정하세요.',
  ],
  fragment: {
    brief: '광대가 나타난 곡을 찾았다. 그때 공작부인은 어디서 춤추고 있었나? 춤 카드에 남은 빈자리와 복도 끝의 비명이 마음에 걸린다.',
    title: '복도 끝의 비명',
    text: '광대는 파소 도블레 한 곡 동안만 밴드 옆에 있었다. 그동안 공작부인은 홀에 없었다. 광대는 현관이 아니라 동쪽 복도 문으로, 이 집 안쪽에서 드나들었다.<br><br>수첩을 덮으려는 때였다. 부인이 화장을 고치겠다며 나간 지 5분, 복도 끝에서 비명이 터졌다. "악! 아, 아, 아─ㅅ!" 나는 넓고 긴 복도를 왼편으로 내달렸다.',
  },
});
