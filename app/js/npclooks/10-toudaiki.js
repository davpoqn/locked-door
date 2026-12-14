// 〈등대의 귀신〉(일본 다이쇼~쇼와 초기 등대 괴담 추리) 등장인물 차림표 — 방 대사·묘사에 맞춘다. npc3d.js 가 읽는다
(function () {
  const KAZAMA = {
    sex: 'm', old: 0.85,
    top: ['rail', 'police', 'shirt', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: 'stubble', hat: ['cap', 'bowler'], glasses: false,
    colors: { npc_top: '#232a3a', npc_top2: '#2c3446', npc_bottom: '#1f2633', npc_white: '#dcd8cc', npc_trim: '#b89a4a', npc_hair: '#cfcac2', npc_skin: '#d8b896', npc_hat: '#1f2633', npc_shoes: '#1c1a18' },
    morph: { npc_old: 0.8, npc_thin: 0.5, npc_square: 0.3 },
    height: 1.68, want: 'rail',
    note: '등대지기 가자마 조로쿠, 백발의 노인, 감청 제복에 제모(방 묘사)',
  };
  const MITA = {
    sex: 'm', old: 0.3,
    top: ['rail', 'police', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: null, hat: ['cap', 'bowler'], glasses: true,
    colors: { npc_top: '#3a3d44', npc_top2: '#2c2e33', npc_bottom: '#2c2e33', npc_white: '#e8e4da', npc_trim: '#8a7a4a', npc_hair: '#1d1a17', npc_skin: '#efd3b6', npc_hat: '#26282d', npc_shoes: '#1c1a18' },
    morph: { npc_thin: 0.5, npc_long: 0.4, npc_eye_narrow: 0.4 },
    height: 1.66, want: 'rail',
    note: '무전 기사 미타무라, 30대 안경 쓴 마른 기사, 짙은 회청색 제복·제모',
  };
  const AZU = {
    sex: 'm', old: 0.55,
    top: ['coat', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['slick', 'short'], beard: 'moustache', hat: ['hunting', 'bowler'], glasses: true,
    colors: { npc_top: '#3b3a36', npc_top2: '#4a4238', npc_bottom: '#2a2a28', npc_white: '#eeeae0', npc_trim: '#5a3a30', npc_hair: '#2a2420', npc_skin: '#ecd0b2', npc_hat: '#4a4238', npc_shoes: '#26221e' },
    morph: { npc_square: 0.5, npc_brow_thick: 0.4, npc_heavy: 0.3 },
    height: 1.72, want: 'coat',
    note: '아즈마야 소장, 사냥모에 외투 차림의 사무적인 50줄 신사(방 묘사), 안경',
  };
  const SANO = {
    sex: 'm', old: 0.2,
    top: ['happi', 'shirt', 'kimono'], bottom: 'trousers', shoes: 'zori', hair: ['crop', 'short'], beard: null, hat: null, glasses: false,
    colors: { npc_top: '#5a4a3a', npc_top2: '#4a3c30', npc_bottom: '#3a3028', npc_white: '#d8d2c4', npc_trim: '#6a5a46', npc_hair: '#2a241e', npc_skin: '#e2c09c' },
    morph: { npc_soft: 0.7, npc_slim: 0.4 },
    height: 1.52, want: 'happi',
    note: '소사 사노, 키 작은 앳된 사환, 까까머리에 작업복',
  };
  const AKI = {
    sex: 'f', old: 0.3,
    top: ['kappogi', 'kimono'], hair: ['nihon', 'bun'], hat: null, shoes: 'zori',
    colors: { npc_top: '#6a5a4c', npc_top2: '#8a6a58', npc_white: '#f0ece2', npc_trim: '#7a3a3a', npc_hair: '#241c18', npc_skin: '#f3dcc8' },
    morph: { npc_soft: 0.3, npc_slim: 0.3 },
    height: 1.54, want: 'kappogi',
    note: '도모다의 아내 아키, 등대 관사의 안주인, 기모노에 갓포기',
  };
  const L = (window.G.NpcLooks = window.G.NpcLooks || {});
  L['10-toudaiki'] = {
    mitamura: MITA, mita: MITA, mita0: MITA, mita2: MITA,
    sano: SANO, aki: AKI,
    kazama: KAZAMA, kazama0: KAZAMA, kazama1: KAZAMA, kazama2: KAZAMA,
    azumaya: AZU, azu: AZU, azu0: AZU, azu1: AZU, azu2: AZU,
  };
})();
