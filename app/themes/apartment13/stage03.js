// 〈13동, 마지막 밤〉 3번 방: 우편함 (★2)
// 퍼즐 검증: tools/verify_room3.py (가능한 순서 1가지, 단서 7개 모두 필요)
(() => {
const LETTER = (stamp, from, to, body) => `<div class="paper">${body}</div>
  <p style="color:var(--dim);font-size:14px">봉투: ${from} → ${to}<br>소인: <b>${stamp}</b></p>`;

G.registerStage('apartment13', 3, {
  title: '우편함',
  intro: '계단을 올라가니 2층이 아니라 우편함이 늘어선 홀이 나왔다. 2층으로 가는 문에 소장의 쪽지가 붙어 있다.',
  start: { x: 7, y: 6 },
  darkness: 0.62,
  floor3d: '#3b3430', wall3d: '#8e877b',
  map: [
    '##############',
    '#............#',
    '#............#',
    '#............#',
    '#............#',
    '#............#',
    '#............#',
    '#............#',
    '##############',
  ],
  items: {
    cutter: { name: '커터칼', icon: '🔪', desc: '<p>날이 짧게 나와 있는 커터칼. 상자 테이프 정도는 쉽게 뜯을 수 있겠다.</p>' },
    masterkey: { name: '우편함 만능 열쇠', icon: '🗝️', desc: '<p>고리에 "관리용 · 전 세대 우편함"이라는 꼬리표가 달린 열쇠.</p>' },
    letterA: {
      name: '0702호 우편함의 편지', icon: '✉️',
      desc: LETTER('11/0<span class="smudge">0</span>', '1305 오태민', '0702 류미정',
        '미정 씨, 1305호 오태민입니다.\n다음 소장 정기 점검 때 옥상을 주민에게 개방할지\n투표를 한다고 하네요.\n저는 반대할 생각입니다.\n다른 분들 생각은 어떨지 모르겠어요.'),
    },
    letterB: {
      name: '1201호 우편함의 편지', icon: '✉️',
      desc: LETTER('11/1<span class="smudge">0</span>', '0702 류미정', '1201 윤서진',
        '서진 씨, 옥상 개방 투표 얘기 들으셨어요?\n저는 아직 마음을 못 정했어요.\n위층 분들은 다들 반대하는 것 같던데\n서진 씨 생각이 궁금해요.'),
    },
    letterC: {
      name: '0410호 우편함의 편지', icon: '✉️',
      desc: LETTER('11/<span class="smudge">00</span>', '1201 윤서진', '0410 김도윤',
        '도윤 씨, 미정 씨 편지를 받고 생각이 많아졌어요.\n오늘 게시판에 정전 예고문이 붙었더라고요.\n좀 무서워요.\n도윤 씨는 무전기 다룰 줄 아시죠?'),
    },
    letterD: {
      name: '1305호 우편함의 편지', icon: '✉️',
      desc: LETTER('11/<span class="smudge">0</span>8', '0410 김도윤', '1305 오태민',
        '태민 씨, 게시판의 정전 예고 보셨지요.\n점검 날 옥상 열쇠는 태민 씨가 맡아 주세요.\n저는 무전기를 챙기겠습니다.\n윗집 아랫집 할 것 없이 다들 불안해합니다.'),
    },
  },
  objects: [
    {
      id: 'door', model: 'door', name: '2층 문', icon: '🚪', x: 13, y: 3, w: 1, h: 2, color: '#5c4a33',
      lock: {
        id: 'floor2', type: 'digits', labels: ['첫째', '둘째', '셋째', '넷째'], answer: '2105', maxTries: 3,
        prompt: `문에 소장의 쪽지가 붙어 있다.<br><div class="paper">편지가 오간 순서를 아는 사람만 올라오시오.
보낸 순서대로, 편지를 받은 집 호실의 끝자리.</div>`,
      },
    },
    {
      id: 'board', model: 'board', name: '게시판', icon: '📌', x: 0, y: 2, w: 1, h: 2, color: '#4a3f2f',
      text: `<p>게시판에 공지가 몇 장 붙어 있다. 대부분 오래된 전단이고, 하나만 새것이다.</p>
        <div class="paper">[정전 예고]
전력망 점검으로 이번 주 중 야간 정전이 있을 수 있습니다.
비상용품은 관리소에서 받아 가십시오.

게시일: 11월 15일   — 13동 관리 AI 소장</div>`,
    },
    {
      id: 'toolbox', model: 'toolbox', name: '공구함', icon: '🧰', x: 1, y: 7, w: 1, h: 1, color: '#5a3a2e',
      text: '<p>뚜껑이 열린 공구함. 쓸 만한 건 거의 없다.</p>',
      gives: { item: 'cutter', text: '<p>바닥에 커터칼 하나가 남아 있다.</p>' },
      emptyText: '<p>나머지는 녹슨 나사와 끊어진 줄자뿐이다.</p>',
    },
    {
      id: 'parcel', model: 'crate', name: '택배 상자', icon: '📦', x: 9, y: 6, w: 1, h: 1, color: '#6a5232',
      needs: {
        item: 'cutter', flag: 'parcelOpen',
        lockedText: '<p>"관리소 앞"이라고 적힌 택배 상자. 테이프가 몇 겹으로 감겨 있어 손으로는 뜯기지 않는다.</p>',
        doneText: '커터칼로 테이프를 갈랐다.',
      },
      textAfter: '<p>상자 안에 완충재가 가득하다.</p>',
      gives: { item: 'masterkey', text: '<p>완충재 사이에 열쇠 하나가 숨어 있다.</p>' },
      emptyText: '<p>상자 안에는 완충재뿐이다.</p>',
    },
    {
      id: 'mb0410', model: 'mailbox', label: '0410', name: '우편함 0410', icon: '📮', x: 2, y: 0, w: 1, h: 1, color: '#3d4654',
      needs: { item: 'masterkey', flag: 'mb0410', lockedText: '<p>잠긴 우편함. 투입구 사이로 봉투 하나가 보인다.</p>', doneText: '만능 열쇠로 우편함을 열었다.' },
      textAfter: '<p>봉투 하나가 들어 있다.</p>',
      gives: { item: 'letterC' }, emptyText: '<p>이제 비어 있다.</p>',
    },
    {
      id: 'mb0702', model: 'mailbox', label: '0702', name: '우편함 0702', icon: '📮', x: 4, y: 0, w: 1, h: 1, color: '#3d4654',
      needs: { item: 'masterkey', flag: 'mb0702', lockedText: '<p>잠긴 우편함. 투입구 사이로 봉투 하나가 보인다.</p>', doneText: '만능 열쇠로 우편함을 열었다.' },
      textAfter: '<p>봉투 하나가 들어 있다.</p>',
      gives: { item: 'letterA' }, emptyText: '<p>이제 비어 있다.</p>',
    },
    {
      id: 'mb0905', model: 'mailbox', label: '0905', name: '우편함 0905', icon: '📮', x: 6, y: 0, w: 1, h: 1, color: '#3d4654',
      needs: { item: 'masterkey', flag: 'mb0905', lockedText: '<p>잠긴 우편함. 전단지가 삐져나와 있다.</p>', doneText: '만능 열쇠로 우편함을 열었다.' },
      textAfter: '<p>치킨집 전단과 가스 검침 안내문뿐이다.</p>',
    },
    {
      id: 'mb1201', model: 'mailbox', label: '1201', name: '우편함 1201', icon: '📮', x: 8, y: 0, w: 1, h: 1, color: '#3d4654',
      needs: { item: 'masterkey', flag: 'mb1201', lockedText: '<p>잠긴 우편함. 투입구 사이로 봉투 하나가 보인다.</p>', doneText: '만능 열쇠로 우편함을 열었다.' },
      textAfter: '<p>봉투 하나가 들어 있다.</p>',
      gives: { item: 'letterB' }, emptyText: '<p>이제 비어 있다.</p>',
    },
    {
      id: 'mb1305', model: 'mailbox', label: '1305', name: '우편함 1305', icon: '📮', x: 10, y: 0, w: 1, h: 1, color: '#3d4654',
      needs: { item: 'masterkey', flag: 'mb1305', lockedText: '<p>잠긴 우편함. 투입구 사이로 봉투 하나가 보인다.</p>', doneText: '만능 열쇠로 우편함을 열었다.' },
      textAfter: '<p>봉투 하나가 들어 있다.</p>',
      gives: { item: 'letterD' }, emptyText: '<p>이제 비어 있다.</p>',
    },
    { id: 'bench', model: 'bench', name: '벤치', icon: '🪑', x: 4, y: 5, w: 3, h: 1, color: '#3f3a35', deco: true },
    { id: 'plant', model: 'plant', name: '화분', icon: '🪴', x: 12, y: 7, w: 1, h: 1, color: '#2e3d2e', deco: true },
  ],
  hints: [
    '편지 네 통은 우편함 안에 있습니다. 공구함 → 택배 상자 → 우편함 순서로 열어 보세요. 편지를 다 모으면 소인과 내용, 게시판을 함께 보세요.',
    '윤서진의 편지는 "오늘" 정전 예고문이 붙었다고 합니다. 게시판에서 그 날짜를 확인하세요. 김도윤의 편지는 예고문을 이미 본 뒤에 쓴 것이고, 소인 끝자리가 8입니다.',
    '오태민(11월 초) → 류미정(11월 10일대, 15일 전) → 윤서진(15일) → 김도윤(18일). 받은 집 끝자리는 0702·1201·0410·1305 순으로 2105입니다.',
  ],
  fragment: {
    title: '옥상 개방 투표',
    text: '11월 초, 1305호 오태민은 옥상 개방에 반대한다는 편지를 보냈다. 편지는 0702호, 1201호, 0410호를 거쳐 다시 1305호로 돌아왔다.\n\n마지막 편지에서 김도윤은 이렇게 적었다.\n"점검 날 옥상 열쇠는 태민 씨가 맡아 주세요. 저는 무전기를 챙기겠습니다."\n\n네 사람은 정전이 오기 전부터 무언가를 함께 준비하고 있었다.',
  },
});
})();
