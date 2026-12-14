// 〈심리시험〉(에도가와 란포, 1925, 일본) 등장인물 차림표 — 원작 묘사·방 대사에 맞춘다. npc3d.js 가 읽는다
(function () {
  const POLICE = {
    sex: 'm', old: 0.35,
    top: ['police'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: 'moustache', hat: ['police'], glasses: false,
    colors: { npc_top: '#1f2430', npc_top2: '#2a3040', npc_bottom: '#1f2430', npc_white: '#e8e4da', npc_trim: '#b89a4a', npc_hair: '#1a1816', npc_skin: '#e8c8a8', npc_hat: '#1f2430' },
    morph: { npc_square: 0.4 },
    height: 1.68, want: 'police',
    note: '다이쇼 말 순사: 감청 제복에 제모, 칼깃(원작 순사 묘사)',
  };
  const OLD = {
    sex: 'f', old: 0.95,
    top: ['kimono'], hair: ['nihon', 'bun'], hat: null, shoes: 'zori',
    colors: { npc_top: '#5a4a44', npc_top2: '#4a3c38', npc_white: '#e8e0d4', npc_trim: '#6a5a50', npc_hair: '#b8b2a8', npc_skin: '#e8cdb0' },
    morph: { npc_old: 0.9, npc_thin: 0.4 },
    height: 1.42, want: 'kimono',
    note: '전당포 노파, 늘 앉는 자리의 은발 노파, 수수한 기모노(방 묘사)',
  };
  const JOCHU = {
    sex: 'f', old: 0.2,
    top: ['kappogi', 'kimono'], hair: ['nihon', 'bun'], hat: null, shoes: 'zori',
    colors: { npc_top: '#4a5a6a', npc_top2: '#2e3440', npc_white: '#f4f0e6', npc_trim: '#3a4a5a', npc_hair: '#1e1814', npc_skin: '#f0d0b0' },
    morph: { npc_soft: 0.5 },
    height: 1.48, want: 'kappogi',
    note: '하녀 오타케, 남색 기모노에 흰 갓포기',
  };
  const FUKIYA = {
    sex: 'm', old: 0.1,
    top: ['gakuran', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: null, hat: ['student', 'cap'], glasses: false,
    colors: { npc_top: '#1d1d20', npc_top2: '#26262a', npc_bottom: '#1d1d20', npc_white: '#eeeae0', npc_trim: '#b89a4a', npc_hair: '#1a1816', npc_skin: '#efd3b6', npc_hat: '#18181b' },
    morph: { npc_soft: 0.6, npc_slim: 0.3 },
    height: 1.66, want: 'gakuran',
    note: '사이토의 친구 학생 후키야, 제복에 학생 망토·사각모(방 묘사)',
  };
  const KASA = {
    sex: 'm', old: 0.3,
    top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['slick', 'short'], beard: null, hat: null, glasses: true,
    colors: { npc_top: '#3a3530', npc_top2: '#4a4036', npc_bottom: '#2a2622', npc_white: '#f2efe8', npc_trim: '#4a2a2e', npc_hair: '#1a1816', npc_skin: '#efd3b6' },
    morph: { npc_thin: 0.4, npc_square: 0.5, npc_eye_narrow: 0.5 },
    height: 1.66, want: 'suit',
    note: '예심 판사 가사모리, 젊은 수재, 지기 싫어하는 성미, 단정한 짙은 양복에 안경',
  };
  const AKECHI = {
    sex: 'm', old: 0.25,
    top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['curly', 'short'], beard: null, hat: null, glasses: false,
    colors: { npc_top: '#4a4238', npc_top2: '#5a5040', npc_bottom: '#3a342c', npc_white: '#f2efe8', npc_trim: '#6a3a2a', npc_hair: '#1e1814', npc_skin: '#efd3b6' },
    morph: { npc_long: 0.4, npc_slim: 0.4 },
    height: 1.72, want: 'suit',
    note: '아케치 고고로, 곱슬머리 청년 탐정, 갈색 양복에 느긋한 인상(원작 속 아케치)',
  };
  const MUSUME = {
    sex: 'f', old: 0.1,
    top: ['kimono'], hair: ['nihon', 'bob'], hat: null, shoes: 'zori',
    colors: { npc_top: '#7a4a5a', npc_top2: '#a0607a', npc_white: '#f4ece4', npc_trim: '#c8a04a', npc_hair: '#1e1814', npc_skin: '#f3dcc8' },
    morph: { npc_soft: 0.7 },
    height: 1.5, want: 'kimono',
    note: '옆집 딸, 젊은 처녀, 분홍빛 기모노',
  };
  const L = (window.G.NpcLooks = window.G.NpcLooks || {});
  L['11-shinri-shiken'] = {
    junsa: POLICE, junsa5: POLICE, kakari: Object.assign({}, POLICE, { glasses: true, note: '유실물계 순사, 안경 낀 제복 순사' }),
    musume: MUSUME,
    otake: JOCHU, g3jochu: JOCHU, g4jochu: JOCHU,
    otoyo: Object.assign({}, JOCHU, { colors: { npc_top: '#6a4a3a', npc_top2: '#3a2e28', npc_white: '#f4f0e6', npc_trim: '#5a3a2a', npc_hair: '#1e1814', npc_skin: '#f0d0b0' }, height: 1.46, note: '하숙 하녀 오토요, 갈색 기모노에 갓포기' }),
    g3old: OLD, g4old: OLD,
    g3guest: FUKIYA, fukiya: FUKIYA,
    g4man: {
      sex: 'm', old: 0.5,
      top: ['kimono', 'suit'], bottom: 'hakama', shoes: 'zori', hair: ['crop', 'short'], beard: null, hat: ['bowler'], glasses: false,
      colors: { npc_top: '#4a4238', npc_top2: '#3a342c', npc_bottom: '#3a342c', npc_white: '#e0d8c8', npc_trim: '#5a4a3a', npc_hair: '#2a2420', npc_skin: '#dcba98', npc_hat: '#2a2420' },
      morph: { npc_heavy: 0.4, npc_nose: 0.4 },
      height: 1.64, want: 'kimono',
      note: '병풍을 맡긴 사람, 중절모에 수수한 기모노 차림의 사연 있는 돈 빌리러 온 남자',
    },
    shonin: {
      sex: 'm', old: 0.5,
      top: ['happi', 'kimono'], bottom: null, shoes: 'zori', hair: ['crop', 'short'], beard: null, hat: ['cap'], glasses: false,
      colors: { npc_top: '#3a3028', npc_top2: '#4a3c30', npc_white: '#e8e2d4', npc_trim: '#8a6a4a', npc_hair: '#2a241e', npc_skin: '#d8b290', npc_hat: '#d8d2c0' },
      morph: { npc_heavy: 0.3 },
      height: 1.6, want: 'happi',
      note: '노점 방물 상인, 머리에 수건 동여맨 장사꾼, 핫피 차림(방 묘사)',
    },
    kyaku1: {
      sex: 'f', old: 0.35,
      top: ['kimono'], hair: ['nihon'], hat: null, shoes: 'zori',
      colors: { npc_top: '#5a4a3a', npc_top2: '#7a5a4a', npc_white: '#f0e8dc', npc_trim: '#8a4a3a', npc_hair: '#1e1814', npc_skin: '#f0d4b8' },
      height: 1.5, want: 'kimono',
      note: '장터 손님 여인, 갈색 기모노',
    },
    kyaku2: {
      sex: 'm', old: 0.2,
      top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['slick', 'short'], beard: null, hat: ['boater', 'bowler'], glasses: false,
      colors: { npc_top: '#2e3440', npc_top2: '#3a4050', npc_bottom: '#262a32', npc_white: '#f2efe8', npc_trim: '#6a2a30', npc_hair: '#1a1816', npc_skin: '#efd3b6', npc_hat: '#d8c8a0' },
      height: 1.66, want: 'suit',
      note: '장터 손님 모던 청년, 청회색 양복에 밀짚 보터모',
    },
    kyaku3: {
      sex: 'm', old: 0.4,
      top: ['gakuran', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: null, hat: ['student', 'cap'], glasses: false,
      colors: { npc_top: '#1d1d20', npc_top2: '#26262a', npc_bottom: '#1d1d20', npc_white: '#e8e4da', npc_trim: '#b89a4a', npc_hair: '#1a1816', npc_skin: '#e8c8a8', npc_hat: '#18181b' },
      height: 1.64, want: 'gakuran',
      note: '장터 손님, 검은 외투에 학생모 비슷한 모자 쓴 남자',
    },
    shoki: {
      sex: 'm', old: 0.8,
      top: ['suit', 'shirt'], bottom: 'trousers', shoes: 'boots', hair: ['receding', 'short'], beard: null, hat: null, glasses: true,
      colors: { npc_top: '#3a3d44', npc_top2: '#4a4d54', npc_bottom: '#2c2e33', npc_white: '#e8e4da', npc_trim: '#5a4a3a', npc_hair: '#b0aca4', npc_skin: '#dcc0a0' },
      morph: { npc_old: 0.7, npc_thin: 0.5 },
      height: 1.64, want: 'suit',
      note: '판사실의 늙은 서기, 펜을 귀에 꽂은 백발 노인, 안경(방 묘사)',
    },
    kasa1: KASA, kasa2: KASA,
    akechi1: AKECHI, akechi2: AKECHI,
  };
})();
