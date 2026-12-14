// 〈장례 기관차〉(오시타 우다루, 1929, 일본 국철) 등장인물 차림표 — 원작 묘사·방 대사에 맞춘다. npc3d.js 가 읽는다
(function () {
  const OSADA = {
    sex: 'm', old: 0.45,
    top: ['rail', 'shirt'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: 'moustache', hat: ['cap'], glasses: false,
    colors: { npc_top: '#1f2330', npc_top2: '#2a2f40', npc_bottom: '#1f2330', npc_white: '#d8d4c8', npc_trim: '#8a7a4a', npc_hair: '#1e1a18', npc_skin: '#dcb892', npc_hat: '#1f2330', npc_shoes: '#1c1a18' },
    morph: { npc_broad: 0.7, npc_square: 0.5, npc_belly: 0.3 },
    height: 1.8, want: 'rail',
    note: '기관수 오사다(오사센), 서른일곱 덩치 큰 사내, 코밑 짧은 콧수염, 감청 작업복에 제모',
  };
  const SUGI = {
    sex: 'm', old: 0.25,
    top: ['rail', 'shirt'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: 'stubble', hat: ['cap'], glasses: false,
    colors: { npc_top: '#1f2330', npc_top2: '#2a2f40', npc_bottom: '#1f2330', npc_white: '#d0ccc0', npc_trim: '#6a6a50', npc_hair: '#2a2420', npc_skin: '#e0c0a0', npc_hat: '#1f2330', npc_shoes: '#1c1a18' },
    morph: { npc_thin: 0.7, npc_slim: 0.6 },
    height: 1.58, want: 'rail',
    note: '조수 스기모토, 서른이 안 된 작고 마른 사내, 코밑에 그을음',
  };
  const POLICE = {
    sex: 'm', old: 0.45,
    top: ['police'], bottom: 'trousers', shoes: 'boots', hair: ['short'], beard: 'moustache', hat: ['police'], glasses: false,
    colors: { npc_top: '#24283a', npc_top2: '#2e3248', npc_bottom: '#24283a', npc_white: '#e8e4da', npc_trim: '#b89a4a', npc_hair: '#2a2420', npc_skin: '#e0c0a0', npc_hat: '#1e2230' },
    morph: { npc_square: 0.5, npc_brow_thick: 0.4 },
    height: 1.72, want: 'police',
    note: '안도 순사, 팔자수염이 엄한 시골 순사, 감청 제복에 제모',
  };
  const YOSHI = {
    sex: 'm', old: 0.4,
    top: ['rail', 'coat', 'shirt'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: null, hat: ['cap'], glasses: false,
    colors: { npc_top: '#3a3530', npc_top2: '#4a4238', npc_bottom: '#2e2b28', npc_white: '#d8d4c8', npc_trim: '#6a5a3a', npc_hair: '#221e1a', npc_skin: '#dcbc9a', npc_hat: '#2e2b28', npc_shoes: '#1c1a18' },
    morph: { npc_long: 0.4, npc_eye_narrow: 0.5, npc_thin: 0.3 },
    height: 1.7, want: 'rail',
    note: '기관고 직원 요시오카, 외투에 제모 쓴 철도 직원',
  };
  const FARMER = {
    sex: 'm', old: 0.6,
    top: ['happi', 'kimono'], bottom: 'trousers', shoes: 'zori', hair: ['crop'], beard: null, hat: null, glasses: false,
    colors: { npc_top: '#5a4a3a', npc_top2: '#4a3c30', npc_bottom: '#3a3028', npc_white: '#d8d0bc', npc_trim: '#6a5a40', npc_hair: '#2a241e', npc_skin: '#cca47e' },
    morph: { npc_heavy: 0.6, npc_broad: 0.6, npc_belly: 0.4 },
    height: 1.78, want: 'happi',
    note: '농가 주인, 쉰 줄의 덩치 큰 농부(방 묘사), 무명 작업복',
  };
  const SEN = {
    sex: 'm', old: 0.5,
    top: ['rail', 'happi', 'shirt'], bottom: 'trousers', shoes: 'boots', hair: ['crop'], beard: null, hat: ['cap'], glasses: false,
    colors: { npc_top: '#4a4436', npc_top2: '#3a3428', npc_bottom: '#3a3428', npc_white: '#d0ccbc', npc_trim: '#6a6040', npc_hair: '#3a342c', npc_skin: '#d4b08c', npc_hat: '#3a3428' },
    morph: { npc_broad: 0.3 },
    height: 1.68, want: 'rail',
    note: '보선 직원, 철길 보수 인부, 갈색 작업복에 납작모자',
  };
  const L = (window.G.NpcLooks = window.G.NpcLooks || {});
  L['15-tomurai'] = {
    osada: OSADA, sugimoto: SUGI, junsa: POLICE, ando: POLICE, yoshioka: YOSHI, farmer: FARMER, sen0: SEN, sen1: SEN,
    oldman: {
      sex: 'm', old: 0.8,
      top: ['coat', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['receding', 'short'], beard: 'moustache', hat: ['bowler'], glasses: false,
      colors: { npc_top: '#3a3632', npc_top2: '#4a4640', npc_bottom: '#2e2b28', npc_white: '#eeeae0', npc_trim: '#5a3a30', npc_hair: '#b8b4ac', npc_skin: '#e6c6a6', npc_hat: '#2a2724' },
      morph: { npc_old: 0.7, npc_heavy: 0.8, npc_belly: 0.8 },
      height: 1.78, want: 'coat',
      note: '맞은편 노인, 뚱뚱하고 덩치 큰 노인, 짧은 콧수염, 외투에 중절모(방 묘사)',
    },
    yakuin: {
      sex: 'm', old: 0.35,
      top: ['rail', 'police'], bottom: 'trousers', shoes: 'boots', hair: ['short'], beard: null, hat: ['cap', 'police'], glasses: false,
      colors: { npc_top: '#2a2e3a', npc_top2: '#323646', npc_bottom: '#22252e', npc_white: '#e8e4da', npc_trim: '#b89a4a', npc_hair: '#221e1a', npc_skin: '#e4c4a2', npc_hat: '#22252e' },
      height: 1.68, want: 'rail',
      note: '역 조역, 손등불을 든 감청 제복의 역무원',
    },
    hirata: {
      sex: 'm', old: 0.5,
      top: ['rail', 'shirt'], bottom: 'trousers', shoes: 'boots', hair: ['crop'], beard: 'stubble', hat: ['cap'], glasses: false,
      colors: { npc_top: '#3a3d44', npc_top2: '#2c2e33', npc_bottom: '#2c2e33', npc_white: '#d0ccc0', npc_trim: '#6a6a60', npc_hair: '#4a463e', npc_skin: '#d4b490', npc_hat: '#26282d' },
      morph: { npc_square: 0.4, npc_brow_thick: 0.4 },
      height: 1.66, want: 'rail',
      note: '검차원 히라타, 검차 망치를 든 차량 점검원, 회청색 작업복',
    },
    owner: {
      sex: 'm', old: 0.6,
      top: ['kimono', 'happi'], bottom: null, shoes: 'zori', hair: ['bald', 'crop'], beard: null, hat: null, glasses: false,
      colors: { npc_top: '#3a332c', npc_top2: '#4a4036', npc_white: '#d8d0c0', npc_trim: '#6a5a4a', npc_hair: '#7a6a5a', npc_skin: '#d0987a' },
      morph: { npc_heavy: 0.6, npc_old: 0.5 },
      height: 1.66, want: 'kimono',
      note: '짓포샤 주인, 쉰 줄, 목이 굵고 붉은 얼굴에 정수리 뾰족한 대머리(방 묘사), 우울한 꽃집 주인',
    },
    student: {
      sex: 'm', old: 0.05,
      top: ['gakuran'], bottom: 'trousers', shoes: 'boots', hair: ['crop'], beard: null, hat: ['student', 'cap'], glasses: false,
      colors: { npc_top: '#2c3a5a', npc_top2: '#34446a', npc_bottom: '#2c3a5a', npc_white: '#eeeae0', npc_trim: '#b89a4a', npc_hair: '#1a1816', npc_skin: '#efd3b6', npc_hat: '#1f2330' },
      morph: { npc_soft: 0.8, npc_slim: 0.3 },
      height: 1.62, want: 'gakuran',
      note: '농과 당번 학생, 감색 학생복·학생모',
    },
    ekiin: {
      sex: 'm', old: 0.3,
      top: ['rail'], bottom: 'trousers', shoes: 'boots', hair: ['short'], beard: null, hat: ['cap'], glasses: false,
      colors: { npc_top: '#22252e', npc_top2: '#2c303c', npc_bottom: '#22252e', npc_white: '#e8e4da', npc_trim: '#b89a4a', npc_hair: '#221e1a', npc_skin: '#ecd0b2', npc_hat: '#1e2230' },
      morph: { npc_thin: 0.4 },
      height: 1.66, want: 'rail',
      note: '개찰구 역무원, 개찰 가위를 쥔 감청 제복',
    },
    '다른 승객': { sex: 'm', old: 0.5, ghost: true, top: ['coat','happi'], bottom: 'trousers', shoes: 'zori', hair: ['crop'], hat: ['cap'], colors: { npc_top: '#4a4238', npc_bottom: '#2e2b28', npc_hat: '#3a342c', npc_skin: '#d4b08c', npc_hair: '#4a463e' }, height: 1.62, want: 'happi', note: '앞쪽 칸의 행상, 꾸벅꾸벅 조는 장사꾼(재현 표지)' },
    '구경꾼': { sex: 'm', old: 0.5, ghost: true, top: ['coat','suit'], bottom: 'trousers', shoes: 'boots', hair: ['short'], hat: ['cap','bowler'], colors: { npc_top: '#1c1c1e', npc_bottom: '#1c1c1e', npc_hat: '#1c1c1e', npc_skin: '#8a8478', npc_hair: '#1c1c1e' }, height: 1.64, want: 'coat', note: '웅성거리는 검은 무리(재현 표지, 5명 같은 차림)' },
    figure: {
      sex: 'm', old: 0.4, ghost: true,
      top: ['coat'], bottom: 'trousers', shoes: 'boots', hair: ['short'], beard: null, hat: ['cap'], glasses: false,
      colors: { npc_top: '#141416', npc_bottom: '#141416', npc_white: '#2a2a2e', npc_trim: '#1c1c20', npc_hair: '#141416', npc_skin: '#8a8478', npc_hat: '#141416' },
      height: 1.66, want: 'coat',
      note: '선로 위의 검은 외투 사내(재현 표지, 얼굴은 어둠에 묻힘)',
    },
  };
})();
