// 〈마인〉 방 17: 경의선 특급 「노조미」 이등객실 — 신문 구멍과 삼등 도어가 일직선이 되는 자리를 고르고(선택 1칸), 오첨지의 질문·포켓에서 나온 것·오상억과의 사이를 적는다(선택 3칸).
// 근거: design/puzzles/14-main.md 「방 계획 17」, design/themes/14-main.md 「공간 17」(객차 안 2.8 × 12 m), 원작 26·27·29장. 검사: tools/puzzles/14-main/room17.py
// 때: 같은 날 오후 두 시 가까이(방 16에서 되짚는 장면). 수위: 권총은 압수품으로만, 겨누는 장면은 조각 글로.
(() => {
  const seats = [];
  [0.9, 2.6, 4.3, 6.0, 7.7, 9.4].forEach((z) => {
    seats.push({ model: 'ideung-jwaseok', at: [0.65, z], rot: 0, deco: true });
    // The two interactable seats are built below. A second, reversed copy
    // in this bay makes the upholstery flicker and intercepts the centre ray.
    if (z !== 0.9 && z !== 6.0) seats.push({ model: 'ideung-jwaseok', at: [2.15, z], rot: 0, deco: true });
    seats.push({ model: 'gaekcha-chang', at: [0, z], rot: 90, state: { curtain: 'och_open' }, opts: { view: 'country' }, deco: true });
    seats.push({ model: 'gaekcha-chang', at: [2.8, z], rot: -90, opts: { view: 'country' }, deco: true });
  });

  G.registerRoom('14-main', 17, {
    title: '특급 열차 객실',
    place: '노조미 이등객실',
    intro: '신경발 경성행 특급 ‘노조미’, 개성을 지난 이등객실 맨 구석. 나는 해월 기사로 가득한 신문 한복판에 일 전짜리만 한 구멍을 뚫었다.',
    view: 'top',   // 길쭉한 객차 안
    size: [2.8, 12.0], height: 2.6, cut: 'e',
    floor: '#6b4a3a', floorTile: 0.5, floorStyle: 'tile', wall: '#7a5233', skirting: 0x4a3020,
    mood: 'day',
    ambience: ['train', 'crowd'],
    lights: [{ at: [1.4, 2.3, 6.0], color: '#fff4e0', power: 0.6, range: 8 }],
    start: [1.4, 11.0],
    startItems: ['fakewire', 'sreply'],
    items: {
      fakewire: { name: '내가 친 가짜 전보', model: 'jeonbo', look: '오늘 아침 명수대로 들어가도록 쳐 둔 전보. “하르빈에서 우연히 아버지와 남수 군의 횡사 소식을 듣고 놀랐다. 오늘 오후 두 시 오십 분 차로 경성역 도착. ─ 백남철”. 8년 전 실종선고를 받은 맏아들이다. 백남철이 살아 돌아오면 손해를 보는 자가 이 차로 나올 것이다.' },
      sreply: { name: 'S읍 주재소의 회답 전보', model: 'jeonbo', look: '“평북 S읍 오만복: 왼뺨에 칼자국, 이가 크고 누렇다. 20년 전 고향을 떠나 행방 모름. 외아들 상억은 그보다 앞서 아버지의 돈을 들고 고향을 떠나 경성에서 출세하였다 함.”' },
    },
    props: [
      ...seats,
      { id: 'corner', model: 'ideung-jwaseok', at: [2.15, 0.9], rot: 0, name: '맨 구석 칸',
        look: '삼등칸으로 통하는 문에서 다섯 번째 줄. 이등객실 맨 구석, 마주 보는 2인석. 통로 쪽 자리에서 앞을 보면 통로가 끝벽의 삼등 도어까지 곧게 뻗었다.',
        actions: [
          { label: '창가 자리에 앉아 본다', if: '!s1', set: 's1', say: '창가에 앉으니 앞 칸들의 높은 등받이가 겹쳐 도어가 반도 안 보인다.' },
          { label: '통로 쪽 자리에 앉아 신문을 세워 든다', if: '!s2', set: 's2', say: '통로 쪽 자리에서 신문을 얼굴 높이에 세우니, 한복판 구멍과 끝벽 삼등 도어의 유리가 일직선으로 겹친다. 들어오는 사람은 신문만 본다.' },
        ] },
      { id: 'mid', model: 'ideung-jwaseok', at: [2.15, 6.0], rot: 180, name: '가운데 칸',
        look: '객실 가운데 칸. 도어까지 다섯 걸음.',
        actions: [{ label: '가운데 칸 통로 쪽에 앉아 본다', if: '!s3', set: 's3', say: '도어가 코앞이다. 들어오는 사람과 얼굴이 정면으로 마주친다. 신문으로 가린다 해도 너무 가깝다.' }] },
      { id: 'paper', model: 'sinmun-gumeong', at: [1.75, 1.3], y: 0.9, rot: 180, opts: { held: true }, name: '구멍 뚫린 신문',
        look: '‘해월의 최후의 발악!’ ‘살인귀 의학박사 문학수!’ 호외가 실린 신문. 한복판에 일 전짜리만 한 구멍.',
        lock: {
          need: { anySeen: ['corner'], orProof: 's1|s2|s3', say: '신문 구멍으로 보이는 범위는 앉는 곳마다 다르다. 좌석에서 문 쪽을 살펴보자.' },
          id: 'seat', log: '맨 구석 통로 쪽이면 문을 비스듬히 흘겨볼 필요가 없다. 신문 뒤에서 들어오는 얼굴을 보자.', type: 'choice', labels: ['신문을 들고 앉을 자리'], options: ['맨 구석 창가', '맨 구석 통로 쪽', '가운데 칸'], answer: ['맨 구석 통로 쪽'], maxTries: 2, button: '자리를 잡는다',
          prompt: '신문을 내리지 않고도 삼등실에서 들어오는 얼굴을 보려 한다. 신문 구멍과 출입문이 곧게 이어지는 자리에 앉자.',
          then: { set: 'seated', say: '맨 구석 통로 쪽. 구멍과 삼등 도어가 일직선이다. 개성역의 혼잡한 플랫폼에서 캡을 눌러쓴 키 작은 사나이가 올라탔다. 그는 빈자리를 다 지나쳐 내 맞은편에 앉았다.' },
        } },
      { id: 'door', model: 'samdeung-doa', at: [1.4, 12.0], rot: 180, opts: { open: true }, name: '삼등실로 통하는 도어', look: '유리 끼운 미닫이. 너머 삼등칸은 입추의 여지가 없다.' },
      { id: 'och', model: 'common:person', at: [1.75, 0.45], rot: 0, if: 'seated', opts: { top: 'jacket', topColor: '#3a3428', bottom: 'pants', bottomColor: '#3a3428', hat: 'cap', hatColor: '#2a2420', skin: '#9a6a44', height: 1.5 }, name: '맞은편의 사나이',
        look: '볕에 탄 까만 얼굴, 왼뺨의 지렁이 같은 칼자국. 팔뚝시계를 보더니 묻는다. "이 차가 경성역에 닿는 것은 두 시 몇 분입니까?" 그 손이 양복저고리 속으로 들어가려는 순간, 신문 구멍으로 총구가 나갔다. "오첨지! 손을 움직여서는 안 된다!"',
        lock: {
          id: 'och', need: { seen: ['seized'], say: '오첨지 옆에 놓인 압수품을 열차 시각이 적힌 전보와 견주자.' }, log: '가짜 전보의 도착 시각을 묻던 오첨지에게서 모젤과 단도가 나왔다. 흉터와 누런 이는 주재소가 적어 보낸 오상억의 아버지와 맞는다.', type: 'choice', labels: ['"두 시 몇 분?"이 말하는 것', '포켓에서 나온 것', '오첨지와 오상억'],
          slotOptions: [['백남철을 기다렸다', '갈아탈 차를 찾았다'], ['모젤과 단도', '돈다발'], ['아버지와 아들', '남남']],
          answer: ['백남철을 기다렸다', '모젤과 단도', '아버지와 아들'], maxTries: 3, button: '압수품을 대조한다',
          prompt: '오첨지가 물은 도착 시각은 전보와, 얼굴의 표지는 주재소 회신과 대조하자. 압수품을 지니고 그가 기다린 사람은 누구였을까?',
        } },
      { id: 'seized', model: 'mauser', at: [1.0, 1.0], y: 0.45, rot: 30, if: 'seated', name: '압수한 것', look: '오첨지의 양복저고리에서 꺼낸 ‘모─젤’ 권총 한 자루와 예리한 외날 단도 하나. 돈은 몇 푼 없었다.' },
      { model: 'bisu', at: [0.5, 1.2], y: 0.45, rot: -20, if: 'seated', opts: { kind: 'dando' }, deco: true },
    ],
    solution: '자리: 맨 구석 통로 쪽. 결론: 백남철을 기다렸다 / 모젤과 단도 / 아버지와 아들. 가짜 전보의 "두 시 오십 분 경성역"을 노리고 개성에서 탔다. 포켓에서는 모젤과 단도. 주재소 회답의 칼자국과 누런 이는 오만복, 그 외아들이 상억이다.',
    hints: [
      '맨 구석 칸과 가운데 칸에 차례로 앉아 보고, 신문 구멍으로 도어가 보이는 자리를 고르세요. 그다음 맞은편 사나이와 두 장의 전보를 보세요.',
      '사나이가 묻는 "두 시 몇 분"은 내 가짜 전보의 무엇과 맞나요? S읍 주재소의 회답에 나오는 얼굴은 누구의 얼굴인가요? 외아들의 이름도 읽어 보세요.',
      '신문 구멍으로 도어가 보이는 자리를 맨 구석과 가운데 칸에서 직접 앉아 확인하세요. 사나이가 묻는 시각을 내 가짜 전보 내용과 맞대고, 포켓에서 나온 물건은 사나이를 조사해 보세요. 주재소 회답의 얼굴 특징과 외아들 이름으로 두 사람의 관계를 이으세요.',
    ],
    fragment: {
      brief: '오첨지의 질문은 손님 하나를 기다리는 말이었다. 오상억에게 닿은 그 인연을 좇다가 백화점으로 뛰어가는 등을 보았다.',
      title: '두 시 몇 분',
      text: '백남철이 살아 돌아오면 은몽이 넘긴 "모든 권리"는 빈 종이가 된다. 그래서 아버지가 아들 대신 두 시 오십 분을 기다렸다.<br><br>응접실로 돌아와 나는 말했다. "자, 오상억! ××서로 가서 오래간만에 아버지를 만나 보지. 저 싯누런 이빨의 오첨지 말이야." 그 순간 그는 임경부를 한 주먹에 쓰러뜨리고 들창을 넘어 수양버들 가지를 잡았다. 그네처럼 잔디밭에 내려앉아 현관 옆 경찰차를 몰고 한강인도교로. 한 시간 뒤 그는 본정 입구 M백화점으로 뛰어들었다.',
    },
  });
})();
