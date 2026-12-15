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
    list.forEach((n) => script(`themes/${id}/room${pad(n)}.js?v=187`, () => { if (--left === 0) fin(); }));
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
      era: '1892년 10월, 파리 근교 글랑디에 성', hook: '안에서 빗장까지 걸린 노란 방. 문을 부수자 마틸드 혼자 쓰러져 있었다.',
      teaser: '문밖에 있던 아버지는 분명히 들었다. 딸이 누군가에게 살려 달라고 외치는 소리를.',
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
      era: '1870년대, 뉴욕 5번가 저택', hook: '한밤중 서재에서 총에 맞은 레번워스 씨. 같은 집에서 그 소리를 들은 사람은 없다.',
      teaser: '두 조카딸 메리와 엘리너는 사촌 사이다. 한쪽이 입을 다물 때마다 다른 쪽에 불리한 증거가 늘어난다.',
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
      era: '1937년, 바다 밑까지 뻗은 탄광', hook: '갱도에 불이 났다. 오시나는 남편이 아직 안에 있다며 철문을 두드린다.',
      teaser: '불길을 막으려 문틈에 바른 점토는 그대로다. 이번엔 문 바깥에서 사람이 죽었다.',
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
      id: '04-injuu', caption: '우표 위의 소인은 편지가 올 때마다 달라진다.', title: '음수', original: '陰獣', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1928,
      country: 'jp', script: 'jp', diff: 4, icon: 'button', cover: { bg: '#231d33', ink: '#e6d3ef', accent: '#b55a7a' },
      era: '1920년대 말, 도쿄', hook: '시즈코에게 협박장이 왔다. 그날 밤 집 안에서 그녀가 한 일이 분 단위로 적혀 있다.',
      teaser: '편지를 읽은 탐정소설가 사무카와는 얼굴을 본 적 없는 동료 작가를 떠올린다.',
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
      era: '1910년대 초 여름, 잉글랜드 남부 해안', hook: '집사는 밤늦게 서재에서 주인을 보았다. 아침에 그를 발견한 곳은 정원 헛간 옆이었다.',
      teaser: '화가이자 기자인 트렌트는 맨더슨의 차림새를 살핀다. 매일 신던 구두인데 끈을 왜 이렇게 맸을까?',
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
      era: '1888년 12월, 런던 이스트엔드 보우', hook: '아침 일찍 깨워 달라던 하숙인이 대답이 없다. 문은 안에서 잠겨 있다.',
      teaser: '하숙집 주인은 길 건너 은퇴한 형사를 불러온다. 안개 낀 런던의 작은 골목에 곧 온 도시의 눈이 쏠린다.',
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
      id: '07-kotou-no-oni', caption: '낡은 계보의 붉은 선을 따라 외딴섬의 능선이 이어진다.', title: '외딴섬의 귀신', original: '孤島の鬼', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1930,
      country: 'jp', script: 'jp', diff: 4, icon: 'island', cover: { bg: '#123033', ink: '#d9ece4', accent: '#d99a4e' },
      era: '1924~25년, 도쿄와 기슈 앞바다의 외딴섬', hook: '약혼녀 하쓰요가 잠긴 집에서 숨졌다. 그녀가 내게 맡긴 낡은 계보 한 권이 남았다.',
      teaser: '남들은 훔쳐 간 월급 이야기를 한다. 나는 그 방에서 사라진 초콜릿 깡통이 마음에 걸린다.',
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
      era: '1924년 가을부터 이듬해 봄까지, 도쿄 아사쿠사', hook: '하숙집 벽장 안에서 자던 사부로의 머리 위로 천장판 하나가 들썩인다.',
      teaser: '그 위에선 복도에 나설 필요도 없다. 몇 걸음만 기어가면 옆방 사람의 잠든 얼굴이 내려다보인다.',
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
      era: '1928년 겨울, 뉴욕 동 53번가', hook: '아버지의 유언 때문에 한집에 사는 다섯 남매. 눈이 그친 밤, 두 방에서 총성이 울렸다.',
      teaser: '줄리아는 숨졌고 에이다는 살아남았다. 눈 위에 남은 두 줄의 발자국은 현관 앞까지 이어진다.',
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
      era: '1930년대, 외딴 곶의 등대', hook: '한밤중, 바다를 훑던 등댓불이 멎었다. 어둠 속에서 유리 깨지는 소리가 났다.',
      teaser: '탑 꼭대기에 바닷물에 젖은 바위가 놓여 있다. 늙은 등대지기는 거기서 유령을 봤다고 한다.',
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
      id: '11-shinri-shiken', caption: '접어 세운 병풍 앞에 작은 시계가 놓였다.', title: '심리시험', original: '心理試験', author: '江戸川乱歩', authorKo: '에도가와 란포', year: 1925,
      country: 'jp', script: 'jp', diff: 3, icon: 'stopwatch', cover: { bg: '#1b232d', ink: '#e9e4d8', accent: '#c0392b' },
      era: '1924년 가을, 도쿄', hook: '노파의 돈을 지닌 채 붙잡힌 하숙생. 판사는 낱말을 부르고 대답이 돌아올 때까지 시간을 잰다.',
      teaser: '그 청년의 벗도 시험을 받는다. 두 사람이 입을 여는 짧은 틈에 무엇이 드러날까?',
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
      id: '12-crystal-stopper', caption: '금빛이 도는 작은 마개 하나. 왜 다들 이것을 찾는 걸까?', title: '수정 마개', original: 'Le Bouchon de cristal', author: 'Maurice Leblanc', authorKo: '모리스 르블랑', year: 1912,
      country: 'fr', script: 'latin', diff: 4, icon: 'stopper', cover: { bg: '#163029', ink: '#e7efe9', accent: '#9fd3c7' },
      era: '1911~1912년, 파리·앙기앵·니스', hook: '호숫가 빈 별장에 불이 켜져 있다. 부하 질베르는 작은 마개 하나만은 꼭 챙겨 달라고 했다.',
      teaser: '이튿날 아침, 잠긴 침실에서 그 마개가 사라졌다. 도둑맞은 쪽은 신출귀몰한 도둑 뤼팽이다.',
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
      era: '쇼와 초기, 가나가와의 서양식 성관', hook: '수십 년을 함께 연주한 네 악사. 첫 바이올린을 맡은 여인이 잠긴 방에서 숨졌다.',
      teaser: '휘장 너머로 시신이 푸른빛을 낸다. 늙은 집사는 밤새 계단 아래의 갑옷 두 벌이 자리를 옮겼다고 한다.',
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
      era: '1938년 봄~여름, 경성과 평안남도', hook: '무용가 주은몽의 생일 무도회에 초대받지 않은 광대가 나타났다. 잠시 뒤 들려온 비명.',
      teaser: '약혼자 백영호와 춤추던 은몽이 어깨를 감싸 쥐고 있다. 그녀가 가리킨 들창 너머엔 아무도 없다.',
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
      era: '1936년 봄, 기차에서 듣는 두 해 전 이야기', hook: '일요일 새벽이면 같은 굽잇길에서 같은 기관차가 사고를 낸다.',
      teaser: '맞은편 노인은 그날의 기적 소리까지 기억한다. 이야기가 끝나기 전에 노인이 내릴 역을 알아낼 수 있을까?',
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
      era: '1924년 9월, 도쿄의 언덕길', hook: '찻집 창가에서 길 건너 헌책방을 보고 있었다. 안쪽 격자가 닫히더니 아무도 가게를 보러 나오지 않는다.',
      teaser: '학생 둘이 그 안에서 한 남자를 보았다고 한다. 한 명은 흰옷을, 한 명은 검은 옷을 봤다.',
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
      era: '1922년 봄, 도쿄 변두리', hook: '공장 급료 5만 엔을 훔친 도둑은 잡혔다. 돈은 아직 한 푼도 찾지 못했다.',
      teaser: '현상금 이야기를 하던 두 친구. 어느 날 한 사람의 책상 위에 조금 가벼운 2전짜리 동전이 놓인다.',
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
      era: '1947년 여름, 산골 명가의 저택', hook: '시인 가즈마의 산골 저택에 낯선 손님들이 찾아왔다. 주인은 그들을 부른 적이 없다고 한다.',
      teaser: '손님들은 저마다 같은 봉투에서 꺼낸 차표를 내민다. 이튿날 아침, 작가 오진의 방에 봉인이 붙는다.',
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
      era: '1926년 가을, 후쿠오카의 대학 병원', hook: '종소리에 눈을 떴다. 낯선 병실 바닥에 누워 있다. 내 이름이 생각나지 않는다.',
      teaser: '옆방에서 누군가 나를 부른다. 문을 열고 들어온 의사는 내 이름을 알면서도 가르쳐 주지 않는다.',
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
