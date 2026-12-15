// 서재(테마 목록). 원작 19편 + 연습 사건.
// 방 목록은 design/themes/<테마>.md 의 공간 목록(게임 순서)에서 가져왔다. 제목은 스포일러가 없게 다듬었다.
// act: 기·승·전·결. 실제로 들어갈 수 있는 방은 G.ROOMS(새 방 데이터) 또는 G.STAGES(연습 사건)에 등록된 것이다.
window.G = window.G || {};
G.ROOMS = {};
G.registerRoom = (themeId, n, data) => { G.attachFieldNotes?.(themeId, n, data); (G.ROOMS[themeId] = G.ROOMS[themeId] || {})[n] = data; };

// 테마마다 themes/<테마>/index.js 가 만들어 둔 방 번호를 알린다: G.roomIndex('01-yellow-room', [1, 2, 3]).
// 방 파일(themes/<테마>/roomNN.js)은 사건 파일을 열 때 불러온다.
G.ROOM_INDEX = {};
G.roomIndex = (themeId, list) => { G.ROOM_INDEX[themeId] = list; };
// 장(스테이지) 묶음: index.js 의 roomIndex 다음 줄에 G.themeStages('<테마>', [{ title: '…', rooms: [1, 2, 3] }, …]).
// roomIndex 의 모든 방이 순서대로 정확히 한 장에 들어간다. 없는 테마는 장 없이(방 하나씩) 돈다.
G.THEME_STAGES = {};
G.themeStages = (id, list) => { G.THEME_STAGES[id] = list; };
(() => {
  const loaded = {}, waiting = {};
  const script = (src, done) => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = () => done(); document.head.appendChild(s); };
  const once = (key, run, done) => {
    if (loaded[key] === 'done') return done && done();
    (waiting[key] = waiting[key] || []).push(done);
    if (loaded[key] === 'loading') return;
    loaded[key] = 'loading';
    run(() => { loaded[key] = 'done'; waiting[key].forEach((f) => f && f()); waiting[key] = []; });
  };
  const pad = (n) => String(n).padStart(2, '0');
  G.loadRoomIndex = (id, done) => once('i:' + id, (fin) => script(`themes/${id}/index.js?v=10`, fin), done);
  G.loadRooms = (id, done) => once('r:' + id, (fin) => G.loadRoomIndex(id, () => {
    const list = G.ROOM_INDEX[id] || [];
    let left = list.length;
    if (!left) return fin();
    list.forEach((n) => script(`themes/${id}/room${pad(n)}.js?v=185`, () => { if (--left === 0) fin(); }));
  }), done);
  G.loadAllRoomIndexes = (done) => {
    const ids = (G.CATALOG || []).map((t) => t.id);
    let left = ids.length;
    ids.forEach((id) => G.loadRoomIndex(id, () => { if (--left === 0 && done) done(); }));
  };
})();

(() => {
  // 표지 문양(가는 선). viewBox 0 0 48 48, 선 색은 표지 잉크색.
  const ICON = {
    window: '<rect x="11" y="7" width="26" height="34" rx="1"/><path d="M17.5 7v34M24 7v34M30.5 7v34M11 24h26"/>',
    key: '<circle cx="15" cy="24" r="7"/><circle cx="15" cy="24" r="2.5"/><path d="M22 24h18M34 24v6M39 24v5"/>',
    lamp: '<path d="M19 11h10M21 11V7h6v4M17 17l2-6h10l2 6M17 17h14v15H17zM15 32h18v5H15zM24 21c-2 3-2 5 0 7 2-2 2-4 0-7z"/>',
    button: '<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="10"/><circle cx="21" cy="21" r="1.5"/><circle cx="27" cy="21" r="1.5"/><circle cx="21" cy="27" r="1.5"/><circle cx="27" cy="27" r="1.5"/>',
    watch: '<circle cx="24" cy="27" r="12"/><circle cx="24" cy="27" r="1.2"/><path d="M24 15v-4M21 9h6M24 27v-7M24 27l5 3M14 39l-3 3M34 39l3 3"/>',
    door: '<rect x="13" y="6" width="22" height="36" rx="1"/><path d="M17 10h14v12H17zM17 26h14v12H17zM29 24h9M33 21v6"/>',
    island: '<path d="M7 33c4-3 8-3 12 0s8 3 12 0 6-2 10-1M7 39c4-3 8-3 12 0s8 3 12 0 6-2 10-1M15 30l6-14 5 6 3-4 5 12"/>',
    eye: '<path d="M6 11h36M6 37h36M6 24c5-7 31-7 36 0-5 7-31 7-36 0z"/><circle cx="24" cy="24" r="4"/>',
    mansion: '<path d="M7 41h34M10 41V20l14-11 14 11v21M20 41v-8h8v8M14 24h5v6h-5zM29 24h5v6h-5zM22 18h4v4h-4z"/>',
    lighthouse: '<path d="M19 41l3-25h4l3 25zM18 16h12l-1.5-5h-9zM24 11V7M7 13l9 3M41 13l-9 3M14 41h20M21 27h6"/>',
    stopwatch: '<circle cx="24" cy="27" r="13"/><path d="M24 14V9M20 8h8M34 17l3-3M24 27v-8M24 27h5"/>',
    stopper: '<path d="M24 7l7 9-7 9-7-9zM17 16h14M21 25h6v4h-6zM19 29h10l3 12H16z"/>',
    rose: '<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="4"/><path d="M24 9v11M24 28v11M9 24h11M28 24h11M13.4 13.4l7.8 7.8M26.8 26.8l7.8 7.8M34.6 13.4l-7.8 7.8M21.2 26.8l-7.8 7.8"/>',
    mask: '<path d="M7 17c6-4 12-4 17 0 5-4 11-4 17 0-1 10-5 15-9 15-3 0-5-3-8-3s-5 3-8 3c-4 0-8-5-9-15z"/><path d="M13 21c2-2 5-2 7 0M28 21c2-2 5-2 7 0"/>',
    wheel: '<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="3"/><path d="M24 13v8M24 27v8M13 24h8M27 24h8M16.2 16.2l5.7 5.7M26.1 26.1l5.7 5.7M31.8 16.2l-5.7 5.7M21.9 26.1l-5.7 5.7"/>',
    lattice: '<rect x="10" y="7" width="28" height="34"/><path d="M10 15.5h28M10 24h28M10 32.5h28M19.3 7v34M28.7 7v34"/>',
    coin: '<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="11"/><path d="M19 24h10M24 19v10"/>',
    bell: '<path d="M24 8v5"/><circle cx="24" cy="26" r="12"/><path d="M12.5 23h23M24 30v5"/><circle cx="24" cy="30" r="1.6"/><path d="M20 8h8"/>',
    clock: '<rect x="15" y="5" width="18" height="38" rx="2"/><circle cx="24" cy="15" r="6"/><path d="M24 15l3-3M24 21v12"/><circle cx="24" cy="35" r="2.5"/>',
    building: '<path d="M12 41V9h24v32M8 41h32M17 14h4v4h-4zM27 14h4v4h-4zM17 22h4v4h-4zM27 22h4v4h-4zM21 41v-8h6v8"/>',
  };
  G.ICON = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON[name] || ICON.key}</svg>`;

  const R = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const [n, act, title] = l.split('|').map((x) => x.trim());
    return { n: +n, act, title };
  });

  // 나라: fr 프랑스, us 미국, uk 영국, jp 일본, kr 한국 / diff: 1~5 / script: 표지 글씨(latin, jp, kr)
  G.CATALOG = [
    {
      id: '01-yellow-room', caption: '쇠창살은 그대로다. 방 밖으로 뻗어 나가는 것은 그림자뿐이다.', title: '노란 방', original: 'Le Mystère de la chambre jaune', author: 'Gaston Leroux', authorKo: '가스통 르루', year: 1907,
      country: 'fr', script: 'latin', diff: 3, icon: 'window', cover: { bg: '#b7862c', ink: '#2a1b0b', accent: '#f6df9b' },
      era: '1892년 10월, 파리 근교 글랑디에 성', hook: '안에서 잠기고 빗장까지 걸린 노란 방. 비명과 총성 뒤 문을 부수자, 쓰러진 사람 말고는 아무도 없었다.',
      teaser: '젊은 기자는 범인이 사라진 길을 찾기 위해 정원에 찍힌 발자국부터 되짚는다. 문밖의 증인들이 확신한 그 시각, 방 안에서는 무슨 일이 있었을까?',
      rooms: R(`1|기|정원과 떡갈나무 숲
        2|기|별채 현관과 세면실
        3|기|실험실
        4|승|노란 방
        5|승|별채 다락
        6|승|연못가
        7|승|동종 여관
        8|전|숲속 오두막
        9|전|성 2층 갤러리
        10|결|안뜰 끝과 망루`),
    },
    {
      id: '02-leavenworth', caption: '도면 위에 열쇠를 비스듬히 놓았다. 어느 방의 문이었을까.', title: '레번워스 저택', original: 'The Leavenworth Case', author: 'Anna Katharine Green', authorKo: '애나 캐서린 그린', year: 1878,
      country: 'us', script: 'latin', diff: 3, icon: 'key', cover: { bg: '#5b1f22', ink: '#f0d9a6', accent: '#d8a64e' },
      era: '1870년대, 뉴욕 5번가 저택', hook: '서재 책상 앞에서 숨진 부호. 집 안의 누구도 총소리를 듣지 못했다고 말한다.',
      teaser: '거액의 유산을 물려받을 두 조카에게 의심이 쏠린다. 한쪽이 침묵을 지킬수록 다른 한쪽을 향한 증거가 늘어난다.',
      rooms: R(`1|기|2층 서재와 침실
        2|기|1층 큰 객실
        3|승|3층의 방들
        4|승|계단 꼭대기 방
        5|전|시골 오두막과 헛간
        6|전|빈 거실
        7|결|다락의 방`),
    },
    {
      id: '03-koki', caption: '등불 하나가 갱도 끝에서 깜박인다. 저 아래에 누가 남았을까.', title: '봉인된 갱도', original: '坑鬼', author: '大阪圭吉', authorKo: '오사카 게이키치', year: 1937,
      country: 'jp', script: 'jp', diff: 2, icon: 'lamp', cover: { bg: '#1d1d20', ink: '#e7c77a', accent: '#c4542f' },
      era: '1937년, 바다 밑까지 뻗은 탄광', hook: '불이 난 갱도를 철문과 점토로 봉인했다. 그 안에 남은 사람이 있었다.',
      teaser: '불길이 잦아들자 철문을 막았던 이들에게 차례로 죽음이 찾아온다. 갱도에서 돌아온 것은 사람일까, 원한일까?',
      rooms: R(`1|기|권양장과 감시소
        2|기|일곱 번째 막장
        3|승|방화문 앞
        4|승|갱내 사무소
        5|승|물 마시는 곳
        6|전|봉쇄된 갱도
        7|전|불탄 갱도 안
        8|결|덤프장
        9|결|펌프장과 수직갱`),
    },
    {
      id: '04-injuu', caption: '봉투 뒤의 시선이 편지를 받는 사람을 먼저 알아본다.', title: '음수', original: '陰獣', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1928,
      country: 'jp', script: 'jp', diff: 4, icon: 'button', cover: { bg: '#231d33', ink: '#e6d3ef', accent: '#b55a7a' },
      era: '1920년대 말, 도쿄', hook: '얼굴 없는 탐정소설가가 옛 연인을 협박한다. 편지는 그녀의 남편도 모르는 일까지 알고 있다.',
      teaser: '편지를 받은 여인에게 매혹된 작가는 소설 속 범행과 현실 사이에서 협박범의 흔적을 좇는다.',
      rooms: R(`0|기|박물관 진열실
        1|기|하숙 2층
        2|승|서양관 응접실
        3|승|시즈코의 거실
        4|승|부부 침실
        5|승|천장 위
        6|승|헛간과 담
        7|승|기선 발착소
        8|전|자동차 안
        9|전|서양관 서재
        10|전|서양관 2층 침실
        11|전|복도와 현관
        12|결|흙벽 창고 2층
        13|결|반년 뒤의 하숙`),
    },
    {
      id: '05-trent', caption: '해안의 저택 아래로 풀어진 구두끈 하나가 흘러나왔다.', title: '화이트 게이블스', original: "Trent's Last Case", author: 'E. C. Bentley', authorKo: 'E. C. 벤틀리', year: 1913,
      country: 'uk', script: 'latin', diff: 5, icon: 'watch', cover: { bg: '#24392c', ink: '#efe6cf', accent: '#c9a45a' },
      era: '1910년대 초 여름, 잉글랜드 남부 해안', hook: '정원 헛간 옆에서 발견된 재벌. 구두끈은 엉뚱하게 묶였고, 틀니는 침실에 남아 있었다.',
      teaser: '사건을 맡은 화가 트렌트는 죽은 남자의 마지막 아침을 그려 본다. 완벽하게 들어맞는 그림에 딱 한 사람이 어긋난다.',
      rooms: R(`0|기|신문사 사주실
        1|기|호텔 베란다
        2|기|진료소
        3|기|정원과 연장 헛간
        4|승|서재
        5|승|현관 홀과 하인 구역
        6|승|응접실
        7|승|맨더슨의 방
        8|승|부인의 침실과 발코니
        9|전|비서의 방
        10|전|차고
        11|전|호텔의 방들
        12|전|햄스테드 응접실
        13|전|세인트 제임스 아파트
        14|결|골프장 8번 그린
        15|결|호텔 필기실
        16|결|셰퍼드 식당`),
    },
    {
      id: '06-big-bow', caption: '안개로 골목의 윤곽이 흐려졌다. 시계와 지나가는 사람의 모습만 또렷하다.', title: '글로버 가 11번지', original: 'The Big Bow Mystery', author: 'Israel Zangwill', authorKo: '이즈리얼 장윌', year: 1891,
      country: 'uk', script: 'latin', diff: 3, icon: 'door', cover: { bg: '#3a4044', ink: '#e8e2d4', accent: '#c8873c' },
      era: '1888년 12월, 런던 이스트엔드 보우', hook: '안개 낀 아침, 안에서 잠긴 하숙방. 아무리 두드려도 대답이 없었다.',
      teaser: '집주인과 이웃이 함께 방문을 부순 순간, 런던을 떠들썩하게 할 수수께끼가 시작된다. 가장 먼저 방을 본 두 사람의 말에 귀를 기울여 보자.',
      rooms: R(`1|기|11번지 부엌
        2|기|1층 복도와 현관
        3|기|계단과 2층 거실
        4|기|글로버 가
        5|승|2층 앞 침실
        6|승|검시 심리장
        7|승|그로드먼의 서재
        8|승|크롤의 구둣방
        9|전|모틀레이크의 방
        10|전|클럽 홀
        11|전|중앙형사법원
        12|결|내무장관의 서재`),
    },
    {
      id: '07-kotou-no-oni', caption: '찢어진 계보의 빈자리에 외딴섬의 능선이 겹친다.', title: '외딴섬의 귀신', original: '孤島の鬼', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1930,
      country: 'jp', script: 'jp', diff: 4, icon: 'island', cover: { bg: '#123033', ink: '#d9ece4', accent: '#d99a4e' },
      era: '1924~25년, 도쿄와 기슈 앞바다의 외딴섬', hook: '약혼녀가 문도 창도 잠긴 방에서 숨졌다. 남은 것은 그녀가 맡긴 낡은 계보 한 권.',
      teaser: '그녀가 남긴 가문의 비밀을 따라 두 남자는 외딴섬으로 향한다. 계보에서 지워진 이름들이 그곳에서 기다린다.',
      rooms: R(`0|기|회사 사무실
        1|기|변두리 호텔 방
        2|기|기자키의 집
        3|기|골동품상과 마루 밑
        4|승|가마쿠라 서양관
        5|승|가마쿠라 해안
        6|승|이케부쿠로 응접실
        7|승|간다의 셋방
        8|전|섬의 저택
        9|전|흙벽 창고
        10|전|서쪽 해안
        11|결|오래된 우물
        12|결|종유동 미로`),
    },
    {
      id: '08-yaneura', caption: '판자에 난 옹이구멍 하나. 그 아래 방까지 빛이 이어진다.', title: '천장 위의 산책자', original: '屋根裏の散歩者', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1925,
      country: 'jp', script: 'jp', diff: 2, icon: 'eye', cover: { bg: '#2b2118', ink: '#ead8b6', accent: '#b88a4a' },
      era: '1925년 봄, 도쿄의 하숙집', hook: '벽장 천장판 하나가 들렸다. 그 위로 하숙집 전체가 이어져 있었다.',
      teaser: '남들의 일상을 몰래 들여다보던 남자는 어느 날 천장 틈 아래로 잠든 얼굴 하나를 발견한다. 이제 그 좁은 틈이 사건의 유일한 목격자다.',
      rooms: R(`0|기|아사쿠사 뒷골목
        1|기|사부로의 방
        2|승|천장 위 서쪽 동
        3|승|옹이구멍
        4|승|엔도의 방
        5|승|사부로의 방, 밤
        6|전|그날 밤의 천장 위
        7|전|이튿날 아침의 복도
        8|전|엔도의 방 현장 검증
        9|결|사부로의 방, 마지막`),
    },
    {
      id: '09-greene', caption: '눈 내린 저택 앞에 발자국이 찍혔다. 한 사람의 것일까.', title: '그린 저택', original: 'The Greene Murder Case', author: 'S. S. Van Dine', authorKo: 'S. S. 반 다인', year: 1928,
      country: 'us', script: 'latin', diff: 4, icon: 'mansion', cover: { bg: '#2c3532', ink: '#e4e1d6', accent: '#9fb3a5' },
      era: '1928년 겨울, 뉴욕 동 53번가', hook: '유언에 묶여 한 집에 사는 가족. 첫 총성이 울린 뒤, 한 사람씩 사라진다.',
      teaser: '눈 위에 남은 발자국과 각자의 증언을 맞춰 가는 동안에도 다음 희생자의 방문은 열려 있다.',
      rooms: R(`0|기|중앙 계단과 복도
        1|기|줄리아의 방
        2|기|에이다의 방
        3|기|돌 발코니
        4|승|체스터의 방
        5|승|리넨 벽장
        6|전|렉스의 방
        7|전|잠긴 서재
        8|전|드레싱룸
        9|결|그린 부인의 방`),
    },
    {
      id: '10-toudaiki', caption: '등대의 빛을 렌즈에 가뒀다. 금이 간 자리를 따라 빛이 갈라진다.', title: '등대의 귀신', original: '燈台鬼', author: '大阪圭吉', authorKo: '오사카 게이키치', year: 1936,
      country: 'jp', script: 'jp', diff: 1, icon: 'lighthouse', cover: { bg: '#102033', ink: '#dfe9f2', accent: '#f0c85a' },
      era: '1930년대, 외딴 곶의 등대', hook: '한밤중 등대의 불빛이 멎었다. 그리고 바위 하나가 창을 깨고 들어왔다.',
      teaser: '등대지기들의 증언 속에는 바다에서 솟구친 기묘한 형체가 있다. 빛이 끊긴 순간부터 파도가 밀려든 순서까지 되짚어야 한다.',
      rooms: R(`0|기|시험소 연구실
        1|기|바닷길과 등대 구내
        2|기|나선계단
        3|승|등실
        4|승|물보라 바위
        5|전|창고
        6|전|무전실
        7|전|난간 회랑
        8|결|관사`),
    },
    {
      id: '11-shinri-shiken', caption: '두 폭 병풍에서 찢어진 자리는 손톱만 하다. 시계는 그 앞에 놓였다.', title: '심리시험', original: '心理試験', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1925,
      country: 'jp', script: 'jp', diff: 3, icon: 'stopwatch', cover: { bg: '#1b232d', ink: '#e9e4d8', accent: '#c0392b' },
      era: '1924년 가을, 도쿄', hook: '완벽했던 범행. 남은 마지막 관문은 판사가 준비한 단어 시험이었다.',
      teaser: '질문도 대답도 미리 연습한 학생이 판사 앞에 앉는다. 평범한 낱말 하나가 두 사람의 심리전을 뒤집는다.',
      rooms: R(`1|기|길과 현관
        2|기|안방과 다실
        3|승|툇마루와 정원
        4|승|사이토의 셋방
        5|승|신사 돌담길
        6|승|경찰서 창구
        7|전|후키야의 하숙
        8|전|심리시험실
        9|결|판사의 서재`),
    },
    {
      id: '12-crystal-stopper', caption: '마개의 반듯한 면 안으로 종이 한 장의 윤곽이 어렴풋이 보인다.', title: '수정 마개', original: 'Le Bouchon de cristal', author: 'Maurice Leblanc', authorKo: '모리스 르블랑', year: 1912,
      country: 'fr', script: 'latin', diff: 4, icon: 'stopper', cover: { bg: '#163029', ink: '#e7efe9', accent: '#9fd3c7' },
      era: '1911~1912년, 파리·앙기앵·니스', hook: '스물일곱 명의 이름이 적힌 명단. 그것을 숨긴 수정 마개 하나를 두고 쫓고 쫓긴다.',
      teaser: '도둑맞은 물건을 되찾아야 동료를 구할 수 있다. 손안에 들어온 듯한 마개는 번번이 한발 앞서 사라진다.',
      rooms: R(`0|기|앙기앵 빌라
        1|기|파리의 침실
        2|승|라마르틴 저택 현관
        3|승|도브레크의 서재
        4|승|하인 방
        5|승|도브레크의 침실
        6|전|앙기앵 서재
        7|전|모르트피에르 성채
        8|전|절벽과 채광창
        9|전|지하 방
        10|전|호텔 객실
        11|결|니스의 호텔
        12|결|경찰청 사무실`),
    },
    {
      id: '13-kokushikan', caption: '색유리 위에 오선이 겹친다. 저 창에서는 어떤 곡이 들릴까.', title: '흑사관', original: '黒死館殺人事件', author: '小栗虫太郎', authorKo: '오구리 무시타로', year: 1934,
      country: 'jp', script: 'jp', diff: 5, icon: 'rose', cover: { bg: '#24090f', ink: '#ead2b2', accent: '#b8202e' },
      era: '쇼와 초기, 가나가와의 서양식 성관', hook: '열지 않는 방에서 시체가 빛을 낸다. 성관의 시계와 종이 차례로 울리기 시작한다.',
      teaser: '기괴한 장치로 가득 찬 저택에서 탐정은 서로 다른 시각을 가리키는 소리들을 하나의 밤으로 맞춰야 한다.',
      rooms: R(`1|기|앞뜰과 분수
        2|기|큰 홀과 대계단
        3|기|열지 않는 방
        4|승|대계단 뒤
        5|승|갑옷 회랑
        6|승|종루
        7|전|고대 시계실
        8|전|무구실
        9|전|도서실과 약품실
        10|결|예배당
        11|결|지하 묘소`),
    },
    {
      id: '14-main', caption: '공작 깃은 위를 향하고 가면의 눈은 텅 비어 있다.', title: '마인', original: '魔人', author: '金來成', authorKo: '김내성', year: 1939,
      country: 'kr', script: 'kr', diff: 4, icon: 'mask', cover: { bg: '#3a1414', ink: '#f2dcb6', accent: '#d6a64a' },
      era: '1938년 봄~여름, 경성과 평안남도', hook: '가장무도회의 밤. 어릿광대 가면을 쓴 사내가 신부를 노린다.',
      teaser: '축제의 불빛이 꺼진 뒤에도 가면 뒤의 얼굴은 드러나지 않는다. 신부를 둘러싼 사람들의 오래된 인연이 하나씩 밝혀진다.',
      rooms: R(`1|기|명수대 무도회 홀
        2|기|명수대 저택 침실
        3|기|태평동 막다른 골목
        4|기|탐정 사무소
        5|승|부민관 강당
        6|승|삼청동 아뜨리에
        7|승|삼청동 침실
        8|승|미술품 수집실
        9|승|삼청동 정원
        10|승|관철동 응접실
        11|전|교장실
        12|전|청운동 서재
        13|전|시골 술집
        14|전|부부암
        15|결|남대문 앞 네거리
        16|결|명수대 2층 응접실
        17|결|특급 열차 객실
        18|결|백화점 옥상
        19|결|홍제리 초가`),
    },
    {
      id: '15-tomurai', caption: '굽이를 도는 검은 기관차. 오늘도 그 앞에 화환이 걸렸다.', title: '장례 기관차', original: 'とむらい機関車', author: '大阪圭吉', authorKo: '오사카 게이키치', year: 1934,
      country: 'jp', script: 'jp', diff: 2, icon: 'wheel', cover: { bg: '#1c1c1c', ink: '#dcdcd6', accent: '#8fa0a8' },
      era: '1934년 이른 봄, 지방 철도', hook: '같은 기관차가 같은 커브에서 자꾸 무언가를 친다. 꼭 새벽에.',
      teaser: '기관사들은 선로를 따라 작은 마을에 도착한다. 그곳의 누군가는 열차가 오는 시각을 너무나 잘 알고 있다.',
      rooms: R(`0|기|열차 객실
        1|기|화물 홈과 운전실
        2|기|기관고
        3|승|커브 현장
        4|승|파출소
        5|승|돼지 축사
        6|승|소나무 숲 잠복
        7|전|기관고 사무실
        8|전|장의사 가게
        9|전|온실
        10|결|장의사 안방
        11|결|대합실
        12|결|역 구내`),
    },
    {
      id: '16-d-zaka', caption: '커피잔은 이쪽에, 격자 너머 책방은 맞은편에 있다.', title: 'D언덕의 헌책방', original: 'D坂の殺人事件', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1925,
      country: 'jp', script: 'jp', diff: 2, icon: 'lattice', cover: { bg: '#2b2216', ink: '#ecdcbc', accent: '#c58b3c' },
      era: '1924년 9월, 도쿄의 언덕길', hook: '찻집 창가에서 지켜보던 헌책방. 가게를 비운 사이, 불 켜진 안방에서 일이 벌어졌다.',
      teaser: '건너편에서 가게를 지켜본 두 사람의 기억이 결정적인 순간에 갈린다. 익숙한 거리의 풍경에서 저마다 무엇을 놓쳤을까?',
      rooms: R(`1|기|찻집 창가
        2|기|D언덕 큰길
        3|기|헌책방 가게
        4|승|안방
        5|승|부엌과 뒷문
        6|승|툇마루와 마당
        7|승|2층
        8|승|뒷골목
        9|전|아케치의 하숙
        10|결|메밀국숫집`),
    },
    {
      id: '17-nisen-douka', caption: '작은 동전 하나가 종이에 찍힌 점들을 가린다.', title: '2전 동화', original: '二銭銅貨', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1923,
      country: 'jp', script: 'jp', diff: 3, icon: 'coin', cover: { bg: '#3b2719', ink: '#f1dcc0', accent: '#d08a4a' },
      era: '1922년 봄, 도쿄 변두리', hook: '담뱃가게 거스름돈으로 받은 2전짜리 동전. 무게가 조금 이상했다.',
      teaser: '동전 속에 숨은 암호가 사라진 거액의 행방을 가리킨다. 단서를 손에 넣은 두 친구 사이에 기묘한 두뇌 싸움이 시작된다.',
      rooms: R(`0|기|공장 지배인실
        1|기|임시 계산실
        2|기|여관 앞
        3|기|게다 가게 1층
        4|승|2층 셋방, 오후
        5|승|담배 가게
        6|승|2층 셋방, 밤
        7|승|축제 밤거리
        8|전|인쇄소
        9|결|2층 셋방, 아침`),
    },
    {
      id: '18-furenzoku', caption: '약도 위에서 길들이 끊어진다. 떨어진 방울의 끈만 곡선으로 남는다.', title: '불연속', original: '不連続殺人事件', author: '坂口安吾', authorKo: '사카구치 안고', year: 1947,
      country: 'jp', script: 'jp', diff: 5, icon: 'bell', cover: { bg: '#232c25', ink: '#e2e6d8', accent: '#b9a25a' },
      era: '1947년 여름, 산골 명가의 저택', hook: '문인과 화가들이 모인 산골 저택. 그 여름, 죽음은 이어지지 않는 듯 이어졌다.',
      teaser: '모두에게 원한이 있고 누구에게나 목격자가 있다. 흩어진 사건들을 한 줄로 이을 수 있는 사람은 누구일까?',
      rooms: R(`0|기|버스 정류장
        1|기|2층 북향 객실
        2|기|1층 홀
        3|승|2층 복도
        4|승|주방
        5|승|안채 침실
        6|승|안채 서재
        7|승|화장터에서 돌아오는 길
        8|전|1층 안쪽 방들
        9|전|밤의 정원
        10|전|식당
        11|전|광천 여관
        12|결|2층 부부의 방`),
    },
    {
      id: '19-dogura-magura', caption: '추가 한 번 흔들릴 때마다 같은 문이 한 겹씩 더 생긴다.', title: '도구라 마구라', original: 'ドグラ・マグラ', author: '夢野久作', authorKo: '유메노 규사쿠', year: 1935,
      country: 'jp', script: 'jp', diff: 5, icon: 'clock', cover: { bg: '#1e2622', ink: '#e3e6dc', accent: '#a8322d' },
      era: '1926년 가을, 후쿠오카의 대학 병원', hook: '괘종시계 소리에 눈을 떴다. 자기 이름도, 여기가 어디인지도 모른다.',
      teaser: '낯선 병실에 찾아온 두 의사는 서로 다른 과거를 들려준다. 기억을 되찾을수록 자신의 정체가 더 낯설어진다.',
      rooms: R(`1|기|7호실
        2|기|병동 복도
        3|기|본관 1층
        4|기|6호실
        5|승|교수실, 아침
        6|승|해방치료장
        7|전|흙벽 창고와 절
        8|전|해부실
        9|결|교수실, 밤
        10|결|7호실, 밤`),
    },
  ];

  G.COUNTRY = { fr: '프랑스', us: '미국', uk: '영국', jp: '일본', kr: '한국' };
  G.ACTS = { 기: '기 · 시작', 승: '승 · 전개', 전: '전 · 뒤집힘', 결: '결 · 결말' };
  // 조작 연습(튜토리얼): 서재 목록·크레딧·훈장에는 넣지 않고, 이름으로만 찾는다(js/tutorial.js)
  G.TUTORIAL = {
    id: '00-tutorial', title: '첫 출근', tutorial: true, original: '첫 출근', author: '연습', authorKo: '연습', year: 2026, country: 'kr', script: 'kr', diff: 1,
    icon: 'key', cover: { bg: '#2c3a2e', ink: '#f0e6cc', accent: '#e6b04a' }, era: '탐정 사무소', hook: '조작 연습',
    rooms: [{ n: 1, act: '기', title: '사무소' }, { n: 2, act: '기', title: '우체국 앞마당' }, { n: 3, act: '결', title: '분류실' }],
  };
  G.catalog = (id) => G.CATALOG.find((t) => t.id === id) || (id === G.TUTORIAL.id ? G.TUTORIAL : null);
})();
