// 〈13동, 마지막 밤〉 1번 방: 관리소 (★1)
// 퍼즐 검증: tools/verify_room1.py (576가지 중 답 1개, 단서 5개 모두 필요)
G.registerStage('apartment13', 1, {
  title: '관리소',
  intro: '눈을 뜨니 관리소 바닥이었다. 정전이다. 문은 안쪽에서 잠겨 있고, 문 옆 패널에 호실 번호 네 개가 희미하게 떠 있다.',
  start: { x: 7.5, y: 7.5 },
  darkness: 0.6,
  freeHints: true,
  map: [
    '################',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '################',
  ],
  items: {
    screwdriver: { name: '십자 드라이버', icon: '🪛', desc: '<p>평범한 십자 드라이버. 손잡이에 "관리소"라고 적혀 있다.</p>' },
    note: { name: '구겨진 쪽지', icon: '📄', desc: '<div class="paper">배터리는 누가 벌써 가져갔네.\n할 수 없지, 다른 거 들고 감.\n— 13층</div>' },
  },
  objects: [
    {
      id: 'door', model: 'door', name: '관리소 문', icon: '🚪', x: 7, y: 0, w: 2, h: 1, color: '#5c4a33',
      lock: {
        id: 'door', model: 'door', type: 'digits', labels: ['0410', '0702', '1201', '1305'], answer: '4213', maxTries: 3,
        prompt: '패널에 문구가 떠 있다.<br><b>"각 호실 주민이 어젯밤 관리소에 온 시각의 끝자리를 입력하시오."</b>',
      },
    },
    {
      id: 'roster', model: 'poster', paper: 'table', name: '입주자 명부', icon: '📋', x: 2, y: 0, w: 2, h: 1, color: '#3f4a5a',
      text: `<p>벽에 붙은 입주자 명부. 어젯밤 관리소에 들른 사람들에게 형광펜이 칠해져 있다.</p>
        <table><tr><th>호실</th><th>이름</th></tr>
        <tr><td>0410</td><td>김도윤</td></tr><tr><td>0702</td><td>류미정</td></tr>
        <tr><td>1201</td><td>윤서진</td></tr><tr><td>1305</td><td>오태민</td></tr></table>
        <p style="color:var(--dim);font-size:14px">13동은 13층 건물이다.</p>`,
    },
    {
      id: 'desk', model: 'desk', name: '경비 책상', icon: '📓', x: 5, y: 4, w: 3, h: 2, color: '#4a3d2e',
      text: `<p>책상 위에 경비 일지가 펼쳐져 있다.</p>
        <div class="paper">경비 일지 — 11월 19일 야간

어젯밤 관리소 방문 4건.
21시, 22시, 23시, 24시 정각에 한 명씩.
각자 비상용품을 하나씩 가져감.
(손전등, 예비 배터리, 옥상 열쇠, 무전기)

1201호 다녀감.
정확히 한 시간 뒤 7층 분 오심. 우산 두고 감.</div>`,
    },
    {
      id: 'drawer', model: 'cabinet', name: '서랍장', icon: '🗄️', x: 2, y: 8, w: 2, h: 1, color: '#4a4237',
      text: '<p>서랍 하나가 살짝 열려 있다.</p>',
      gives: { item: 'screwdriver', text: '<p>안에 십자 드라이버가 굴러다닌다.</p>' },
      emptyText: '<p>서랍은 비어 있다.</p>',
    },
    {
      id: 'elevator', model: 'elevator', name: '엘리베이터', icon: '🛗', x: 0, y: 3, w: 1, h: 2, color: '#4b5160',
      text: '<p>정전으로 멈춘 엘리베이터. 문이 꿈쩍도 하지 않는다. 바로 아래 벽에 운행 기록지가 붙어 있다.</p>',
    },
    {
      id: 'elevlog', model: 'poster', paper: 'text', name: '운행 기록지', icon: '🧾', x: 0, y: 6, w: 1, h: 1, color: '#55606e',
      text: `<p>물에 젖어 잉크가 번진 엘리베이터 운행 기록지.</p>
        <div class="screen-text">11/19 운행 기록
21:00  출발 <span class="smudge">00</span>F → 1F
22:00  출발 <span class="smudge">00</span>F → 1F
23:00  출발 1<span class="smudge">0</span>F → 1F
24:00  출발 <span class="smudge">00</span>F → 1F</div>
        <p style="color:var(--dim);font-size:14px">번진 자리는 모두 같은 폭이다. 23시 줄만 출발층이 두 자리이고 첫 자리가 "1"인 것이 보인다.</p>`,
    },
    {
      id: 'keybox', model: 'keybox', name: '옥상 열쇠함', icon: '🔑', x: 12, y: 0, w: 2, h: 1, color: '#5a4b2e',
      text: `<p>비어 있는 열쇠함. 고리 위에 "옥상"이라고 적혀 있다.</p>
        <div class="screen-text">매일 00:00 자동 잠금
잠금 해제: 소장 승인 필요

11/19 승인 기록: 없음</div>`,
    },
    {
      id: 'panel', model: 'panel', name: '분전반', icon: '⚡', x: 15, y: 3, w: 1, h: 2, color: '#4d4a3a',
      needs: {
        item: 'screwdriver', flag: 'panelOpen',
        lockedText: '<p>분전반 덮개가 나사 네 개로 단단히 고정되어 있다. 손으로는 열 수 없다.</p>',
        doneText: '드라이버로 나사 네 개를 풀었다. 덮개 안쪽 작은 화면에 비상 전원으로 기록이 떠 있다.',
      },
      textAfter: `<div class="screen-text">차단기 기록 — 11/19 야간
합선 감지: 없음
차단 이력: 없음</div>`,
    },
    {
      id: 'charger', model: 'charger', name: '충전 거치대', icon: '🔌', x: 15, y: 6, w: 1, h: 1, color: '#3e4d4a',
      text: `<p>손전등 칸과 예비 배터리 칸, 두 칸 모두 비어 있다. 거치대에 경고문이 붙어 있다.</p>
        <div class="paper">⚠ 주의
예비 배터리를 먼저 빼면
손전등 거치대에 합선이 납니다.
반드시 손전등을 먼저 꺼내세요.</div>`,
    },
    {
      id: 'trash', model: 'bin', name: '휴지통', icon: '🗑️', x: 14, y: 9, w: 1, h: 1, color: '#3d3d3d',
      text: '<p>휴지통 바닥에 구겨진 종이가 하나 있다.</p>',
      gives: { item: 'note', text: '<p>펴 보니 누군가 급하게 쓴 쪽지다.</p>' },
      emptyText: '<p>휴지통은 이제 비어 있다.</p>',
    },
    {
      id: 'umbrella', model: 'umbrella', name: '우산꽂이', icon: '☂️', x: 10, y: 1, w: 1, h: 1, color: '#2f3e4f',
      text: '<p>우산 하나가 꽂혀 있다. 손잡이에 이름표: <b>0702 류미정</b></p>',
    },
    { id: 'sofa', model: 'sofa', name: '소파', icon: '🛋️', x: 10, y: 8, w: 3, h: 1, color: '#4a3540', deco: true },
    { id: 'plant', model: 'plant', name: '화분', icon: '🪴', x: 1, y: 1, w: 1, h: 1, color: '#2e3d2e', deco: true },
  ],
  hints: [
    '경비 일지와 운행 기록지를 함께 보세요. 23시에 관리소에 올 수 있는 사람은 두 명뿐입니다.',
    '경비 일지에 따르면 류미정은 윤서진의 바로 다음 시각에 왔습니다. 윤서진이 22시라면 23시엔 누가 오게 될까요? 윤서진이 23시인 경우는 휴지통 쪽지와 충전 거치대 경고문(그리고 분전반 기록)이 막아 줍니다.',
    '21시 윤서진(손전등), 22시 류미정(배터리), 23시 오태민(옥상 열쇠), 24시 김도윤(무전기). 호실 순서대로 끝자리를 넣으면 4213입니다.',
  ],
  fragment: {
    title: '어젯밤 관리소에 온 네 사람',
    text: '21시 윤서진은 손전등을, 22시 류미정은 예비 배터리를, 23시 오태민은 옥상 열쇠를, 24시 김도윤은 무전기를 가져갔다.\n\n네 사람 모두 경비 일지 맨 아래에 같은 말을 적어 두었다.\n"소장이 불렀다."\n\n옥상 열쇠는 오태민에게 있다. 그런데 1305호는 비어 있다.',
  },
});
