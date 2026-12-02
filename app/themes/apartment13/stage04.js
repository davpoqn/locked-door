// 〈13동, 마지막 밤〉 4번 방: 무전실 (★3)
// 퍼즐 검증: tools/verify_room4.py (램프 값 배정 1가지, 마지막 송신 해석 1가지, 기록 5개 모두 필요)
(() => {
  // '01001' -> 램프 그림(켜짐/꺼짐)
  const L = (p) => `<span class="lamps">${[...p].map((c) => `<i class="${c === '1' ? 'on' : ''}"></i>`).join('')}</span>`;

  G.registerStage('apartment13', 4, {
    title: '무전실',
    intro: '4층 계단참 옆 무전실. 주민 비상 채널(CH 4)을 쓰던 곳이다. 위층으로 가는 문은 또 잠겨 있다.',
    start: { x: 6.5, y: 7.5 },
    floor3d: '#2d3a36', wall3d: '#7f8a84',
    map: [
      '#############',
      '#...........#',
      '#...........#',
      '#...........#',
      '#...........#',
      '#...........#',
      '#...........#',
      '#...........#',
      '#...........#',
      '#############',
    ],
    items: {
      smallkey: { name: '작은 열쇠', icon: '🔑', desc: '<p>사물함에나 맞을 법한 작은 열쇠. 고리에 "무전실"이라고 적혀 있다.</p>' },
      battery: { name: '예비 배터리', icon: '🔋', desc: '<p>관리소 충전 거치대에 있던 것과 같은 예비 배터리. 옆면에 매직으로 <b>0702</b>.</p>' },
      manual: {
        name: '무전 교본 조각', icon: '📘',
        desc: `<div class="paper">무전 교본 p.12 (찢김)

[숫자 신호]
램프 다섯 개 중 두 개를 켠다.
램프마다 값이 정해져 있고,
켜진 두 램프의 값을 더한 것이 그 숫자다.
단, 0은 예외로 따로 약속한다.</div>`,
      },
      note: {
        name: '김도윤의 쪽지', icon: '📝',
        desc: '<div class="paper">태민 씨가 마지막에 보낸 네 자리는\n바뀐 계단 문 번호다.\n따라 올라오라는 뜻이겠지.\n나는 먼저 올라간다.\n— 0410 김도윤</div>',
      },
    },
    objects: [
      {
        id: 'door', model: 'door', name: '5층 문', icon: '🚪', x: 6, y: 0, w: 2, h: 1,
        lock: {
          id: 'floor5', type: 'digits', labels: ['1', '2', '3', '4'], answer: '9682', maxTries: 3,
          prompt: '네 자리 숫자 키패드. 누군가 바꿔 놓은 번호다.',
        },
      },
      {
        id: 'lamps', model: 'lamps', lit: [1, 3], name: '신호 램프판', icon: '💡', x: 2, y: 0, w: 3, h: 1,
        text: `<p>벽에 달린 램프 다섯 개. 아래에 왼쪽부터 1~5 번호가 붙어 있다. 지금은 1번과 3번이 희미하게 켜져 있다.</p>
          <p>${L('10100')}</p><p style="color:var(--dim);font-size:14px">콘솔 전원이 들어오면 수신 기록을 볼 수 있을 것 같다.</p>`,
      },
      {
        id: 'console', model: 'radio', name: '무전 콘솔', icon: '📻', x: 4, y: 3, w: 3, h: 1,
        needs: {
          item: 'battery', flag: 'consoleOn',
          lockedText: '<p>무전 콘솔. 전원이 들어오지 않는다. 뒷면 배터리 칸이 비어 있다.</p>',
          doneText: '배터리를 끼우자 콘솔에 불이 들어왔다. 화면에 수신 기록이 뜬다.',
        },
        textAfter: `<div class="screen-text">수신 기록 — CH 4 (비상)
23:05   ${L('01001')}
23:12   ${L('00011')} ${L('00110')} ${L('11000')} ${L('01010')}
23:31   ${L('10001')}
23:58   ${L('10100')} ${L('01100')} ${L('10010')} ${L('00101')}</div>
          <p>화면 옆에 연필로 적은 메모가 붙어 있다.</p>
          <div class="paper">23:05 → 4   (CH 4 호출)
23:12 → 1305   (태민 씨 응답)
23:31 → 7   (7층 미정 씨 확인)
23:58 → ?</div>`,
      },
      {
        id: 'chair', model: 'chair', name: '의자', icon: '🪑', x: 5, y: 4, w: 1, h: 1,
        text: '<p>콘솔 앞 의자. 방석 아래가 불룩하다.</p>',
        gives: { item: 'smallkey', text: '<p>방석 밑에 작은 열쇠가 있다.</p>' },
        emptyText: '<p>평범한 의자다.</p>',
      },
      {
        id: 'locker', model: 'locker', name: '사물함', icon: '🧥', x: 10, y: 1, w: 1, h: 2,
        needs: { item: 'smallkey', flag: 'lockerOpen', lockedText: '<p>잠긴 사물함. 작은 자물쇠가 걸려 있다.</p>', doneText: '작은 열쇠로 사물함을 열었다.' },
        textAfter: '<p>안에 우비와 장갑, 그리고 배터리 하나.</p>',
        gives: { item: 'battery' },
        emptyText: '<p>우비와 장갑뿐이다.</p>',
      },
      {
        id: 'shelf', model: 'shelf', name: '책장', icon: '📚', x: 0, y: 5, w: 1, h: 2,
        text: '<p>무전 장비 설명서와 주민 회의록이 꽂힌 책장. 교본 한 권이 뜯겨 있다.</p>',
        gives: { item: 'manual', text: '<p>바닥에 떨어진 교본 한 장을 주웠다.</p>' },
        emptyText: '<p>나머지 책은 장비 설명서뿐이다.</p>',
      },
      {
        id: 'bin', model: 'bin', name: '휴지통', icon: '🗑️', x: 10, y: 7, w: 1, h: 1,
        text: '<p>휴지통 안에 반으로 접힌 쪽지.</p>',
        gives: { item: 'note' },
        emptyText: '<p>비어 있다.</p>',
      },
      { id: 'map', model: 'poster', paper: 'diagram', name: '13동 단면도', icon: '🗺️', x: 9, y: 0, w: 2, h: 1,
        text: '<p>13동 단면도. 옥상 헬기장에 빨간 동그라미가 쳐져 있다.</p>' },
      { id: 'crate', model: 'crate', name: '상자', icon: '📦', x: 1, y: 1, w: 1, h: 1, deco: true },
      { id: 'plant', model: 'plant', name: '화분', icon: '🪴', x: 1, y: 8, w: 1, h: 1, deco: true },
    ],
    hints: [
      '콘솔에 전원을 넣어야 합니다. 배터리는 사물함에, 사물함 열쇠는 의자에 있습니다. 책장의 교본 조각이 신호를 읽는 규칙입니다.',
      '해석된 기록부터 램프 값을 구하세요. 1 = ④+⑤, 4 = ②+⑤, 5 = ②+④ 에서 ⑤ = 0, ④ = 1, ② = 4. 3 = ③+④ 에서 ③ = 2. 7 = ①+⑤ 에서 ① = 7.',
      '23:58 신호는 ①+③ = 9, ②+③ = 6, ①+④ = 8, ③+⑤ = 2. 비밀번호는 9682입니다.',
    ],
    fragment: {
      title: '자정 2분 전의 무전',
      text: '23시 58분, 1305호 오태민이 비상 채널로 숫자 넷을 보냈다. 바뀐 계단 문 번호였다. 김도윤은 쪽지를 남기고 먼저 올라갔다.\n\n수신 기록 맨 끝에는 한 줄이 더 있었다.\n00:04  램프 다섯 개가 한꺼번에 켜졌다가 꺼짐.\n\n다섯 개가 모두 켜지는 숫자는 없다.',
    },
  });
})();
