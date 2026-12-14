// 〈흑사관 살인사건〉(오구리 무시타로, 1934, 일본) 등장인물 차림표 — 원작 묘사·방 대사에 맞춘다. npc3d.js 가 읽는다
(function () {
  const KUMA = {
    sex: 'm', old: 0.55,
    top: ['suit', 'coat'], bottom: 'trousers', shoes: 'boots', hair: ['short', 'slick'], beard: 'moustache', hat: ['bowler'], glasses: false,
    colors: { npc_top: '#2c2c30', npc_top2: '#3a3a40', npc_bottom: '#26262a', npc_white: '#eeeae0', npc_trim: '#5a2a2e', npc_hair: '#3a3632', npc_skin: '#e4c4a4', npc_hat: '#1e1e22', npc_shoes: '#1c1a18' },
    morph: { npc_heavy: 0.6, npc_belly: 0.5, npc_square: 0.6, npc_brow_thick: 0.5 },
    height: 1.72, want: 'suit',
    note: '구마시로 수사국장, 연필 고무를 씹는 거칠고 덩치 좋은 경찰 간부, 중절모에 짙은 양복',
  };
  const HAZE = {
    sex: 'm', old: 0.35,
    top: ['suit', 'coat'], bottom: 'trousers', shoes: 'boots', hair: ['slick', 'short'], beard: null, hat: ['bowler'], glasses: true,
    colors: { npc_top: '#3a3634', npc_top2: '#4a4440', npc_bottom: '#2e2b2a', npc_white: '#f2efe8', npc_trim: '#3a4a5a', npc_hair: '#1e1a18', npc_skin: '#efd3b6', npc_hat: '#2a2624', npc_shoes: '#1c1a18' },
    morph: { npc_thin: 0.5, npc_long: 0.5, npc_eye_narrow: 0.5 },
    height: 1.7, want: 'suit',
    note: '하제쿠라 검사, 냉철한 검사, 안경에 중절모, 단정한 양복',
  };
  const CHIZUKO = {
    sex: 'f', old: 0.6,
    top: ['dress', 'kimono'], hair: ['bun'], hat: null, shoes: 'boots',
    colors: { npc_top: '#151214', npc_top2: '#241e22', npc_white: '#d8d2d0', npc_trim: '#3a3432', npc_hair: '#3a3632', npc_skin: '#ecd6c0' },
    morph: { npc_thin: 0.6, npc_soft: 0.2 },
    height: 1.58, want: 'dress',
    note: '구가 시즈코, 성관 안주인 격인 검은 상복 차림의 중년 부인, 검은 하오리(7장 대사)',
    accs: ['cane'],
  };
  const L = (window.G.NpcLooks = window.G.NpcLooks || {});
  L['13-kokushikan'] = {
    kumashiro: KUMA,
    hazekura: HAZE,
    chizuko: CHIZUKO,
    butler: {
      sex: 'm', old: 0.85,
      top: ['tailcoat', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['short'], beard: null, hat: null, glasses: false,
      colors: { npc_top: '#1c1c20', npc_top2: '#2a2a2e', npc_bottom: '#1c1c20', npc_white: '#f2efe8', npc_trim: '#d8d2c4', npc_hair: '#cfcfcf', npc_skin: '#e4c8aa' },
      morph: { npc_old: 0.8, npc_thin: 0.5 },
      height: 1.62, want: 'tailcoat',
      note: '늙은 집사, 백발 연미복의 노인, 성관을 오래 지킨 하인',
    },
    shojuro: {
      sex: 'm', old: 0.3,
      top: ['shirt', 'tailcoat', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['short'], beard: null, hat: null, glasses: false,
      colors: { npc_top: '#2a2a2e', npc_top2: '#38383c', npc_bottom: '#2a2a2e', npc_white: '#e8e4da', npc_trim: '#4a4a50', npc_hair: '#2a2420', npc_skin: '#e2c4a2' },
      morph: { npc_square: 0.3, npc_broad: 0.4 },
      height: 1.64, want: 'shirt',
      note: '하인 고가 쇼주로, 갑옷 복도를 지키는 서양식 성관의 하인, 짙은 제복 상의',
    },
    tsutako: {
      sex: 'f', old: 0.3,
      top: ['kimono', 'dress'], hair: ['nihon', 'bun'], hat: null, shoes: 'zori',
      colors: { npc_top: '#4a3a5a', npc_top2: '#8a7aa0', npc_white: '#f0e8f0', npc_trim: '#c8b8d8', npc_hair: '#2a2422', npc_skin: '#f0dcc8' },
      morph: { npc_soft: 0.4, npc_slim: 0.4 },
      height: 1.63, want: 'kimono',
      note: '오시카네 쓰타코, 연보라 하오리 차림(방 묘사), 한쪽 눈이 흐리다',
    },
    guard: {
      sex: 'm', old: 0.4,
      top: ['coat', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: null, hat: ['cap'], glasses: false,
      colors: { npc_top: '#3a3a3e', npc_top2: '#4a4a50', npc_bottom: '#30303a', npc_white: '#e0dcd0', npc_trim: '#6a6a70', npc_hair: '#2a2622', npc_skin: '#dcbc9a', npc_hat: '#26262a' },
      morph: { npc_broad: 0.4 },
      height: 1.68, want: 'coat',
      note: '복도의 사복 형사, 눈에 띄지 않는 회색 외투에 납작모자',
    },
    critic: {
      sex: 'm', old: 0.45,
      top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['slick', 'short'], beard: 'goatee', hat: null, glasses: true,
      colors: { npc_top: '#2a2a2e', npc_top2: '#3a3a40', npc_bottom: '#2a2a2e', npc_white: '#f2efe8', npc_trim: '#5a2a3a', npc_hair: '#3a3632', npc_skin: '#ecd0b2' },
      morph: { npc_thin: 0.6, npc_long: 0.5, npc_nose: 0.5 },
      height: 1.66, want: 'suit',
      note: '평론가 시카쓰네 미쓰루, 예민한 음악 평론가, 연미복풍 짙은 양복에 안경',
    },
  };
})();
