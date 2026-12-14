// 〈갱내의 귀신〉(오사카 게이키치, 1930년대 일본 탄광) 등장인물 차림표 — 방 묘사에 맞춘다. npc3d.js 가 읽는다
(function () {
  const skin = '#c99a76';
  const miner = (o) => Object.assign({ sex: 'm', old: 0.4, top: ['miner', 'happi', 'shirt', 'suit'], bottom: 'trousers', shoes: ['zori', 'boots'], hair: ['crop', 'short'], beard: null, hat: ['miner', 'cap', null], glasses: false, want: 'miner' }, o);
  const kakari = { sex: 'm', old: 0.45, top: ['rail', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: null, hat: ['cap', null], glasses: false, colors: { npc_top: '#3a3a36', npc_bottom: '#2e2d2a', npc_white: '#e6e0d0', npc_trim: '#6a5a3a', npc_hair: '#4a4540', npc_skin: '#dcb792', npc_hat: '#2a2926' }, morph: { npc_square: 0.4, npc_thin: 0.3 }, height: 1.68, want: 'rail', note: '갱내 계장: 갱 사무를 보는 관리직, 낡은 제복풍 윗옷' };
  const kogashira = miner({ old: 0.45, colors: { npc_top: '#4a4036', npc_bottom: '#33302b', npc_white: '#d8d0c0', npc_hat: '#2c2822', npc_hair: '#1d1712', npc_skin: skin }, morph: { npc_broad: 0.6, npc_square: 0.5, npc_brow_thick: 0.5 }, height: 1.7, note: '좌편반 반장: 탄광 갱부 우두머리, 건장한 작업복' });
  const banin = { sex: 'm', old: 0.8, top: ['rail', 'suit'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: ['stubble', null], hat: ['cap', null], glasses: false, colors: { npc_top: '#2f3340', npc_bottom: '#2a2c33', npc_white: '#d8d4c8', npc_hat: '#23252c', npc_hair: '#8a8580', npc_skin: '#d2a984' }, morph: { npc_old: 0.7, npc_thin: 0.5 }, height: 1.6, want: 'rail', note: '감시소 번인: 깃 세운 헐렁한 제복, 희끗한 머리의 노인(방 묘사)' };
  const kikuchi = { sex: 'm', old: 0.3, top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['short'], beard: null, hat: null, glasses: true, colors: { npc_top: '#5a4a3a', npc_top2: '#4a3c2e', npc_bottom: '#3a3128', npc_white: '#ece6d8', npc_trim: '#3a2a24', npc_hair: '#1d1712', npc_skin: '#d79a7a' }, morph: { npc_long: 0.4, npc_slim: 0.3 }, height: 1.78, want: 'suit', note: '기쿠치 기사: 탄광 기사, 양복 차림의 젊은 기술자' };
  const asakawa = miner({ old: 0.5, top: ['miner', 'suit', 'shirt'], hat: ['cap', null], colors: { npc_top: '#1e1c1c', npc_bottom: '#1a1818', npc_white: '#cfc8b8', npc_hair: '#111', npc_skin: '#4a423c', npc_hat: '#1d1c1a' }, morph: { npc_broad: 0.9, npc_heavy: 0.5, npc_square: 0.7 }, height: 1.76, note: '아사카와 감독: 남다른 완력, 검게 그을린 큰 사내' });
  const shina = { sex: 'f', old: 0.15, top: ['kappogi', 'kimono'], hair: ['nihon', 'bun'], hat: null, shoes: 'zori', colors: { npc_top: '#d8cfc0', npc_top2: '#8a6a4a', npc_bottom: '#cfc6b6', npc_white: '#f2eee4', npc_hair: '#1a1410', npc_skin: '#ecd0b4' }, morph: { npc_soft: 0.5, npc_slim: 0.5 }, height: 1.52, want: 'kappogi', note: '오시나: 갱부 오누이의 젊은 여동생, 소박한 하얀 앞치마 차림' };
  const women = (c, hair, h, o) => Object.assign({ sex: 'f', old: 0.35, top: ['kappogi', 'kimono'], hair, hat: null, shoes: 'zori', colors: Object.assign({ npc_white: '#d8d0c0', npc_hair: '#1a1410', npc_skin: skin }, c), height: h, want: 'kappogi', note: '탄차를 미는 여성 운반부, 광부 아내풍 작업 기모노·앞치마' }, o);
  const T = (window.G.NpcLooks = window.G.NpcLooks || {})['03-koki'] = {
    banin,
    kantoku: miner({ old: 0.45, top: ['rail', 'miner', 'suit'], want: 'rail', colors: { npc_top: '#2b2a28', npc_bottom: '#24221f', npc_white: '#d8d0c0', npc_hat: '#1d1c1a', npc_hair: '#2a2420', npc_skin: '#4a423c' }, morph: { npc_broad: 0.8, npc_square: 0.7 }, height: 1.74, note: '철문을 닫는 아사카와 감독(room02)' }),
    man: { sex: 'm', old: 0.4, top: ['miner'], bottom: 'trousers', shoes: 'boots', hair: ['crop'], hat: null, height: 1.66, want: 'miner', note: '어둠 속의 그이(ghost): 정체 모를 갱부 차림 그림자' , ghost: true },
    shadow: { sex: 'm', old: 0.4, top: ['miner'], bottom: 'trousers', shoes: 'boots', hair: ['crop'], hat: null, height: 1.66, want: 'miner', note: '등 뒤의 발소리(ghost): 갱부 그림자', ghost: true },
    kakari,
    iwa: miner({ old: 0.3, top: ['happi', 'miner', 'shirt'], want: 'happi', hat: null, hair: ['crop'], colors: { npc_top: '#5a4a3a', npc_bottom: '#3a3128', npc_white: '#d8d0c0', npc_hair: '#1d1712', npc_skin: skin }, morph: { npc_broad: 0.8, npc_square: 0.6, npc_brow_thick: 0.6 }, height: 1.8, note: '이와타로: 오시나의 오빠, 건장한 젊은 갱부' }),
    shina,
    father: miner({ old: 0.85, top: ['happi', 'shirt'], want: 'happi', hat: null, beard: ['stubble', null], colors: { npc_top: '#6a5a48', npc_bottom: '#3a3128', npc_white: '#d8d0c0', npc_hair: '#8a8580', npc_skin: skin }, morph: { npc_old: 0.8, npc_thin: 0.6 }, height: 1.6, note: '미네키치의 아버지: 늙은 갱부, 백발' }),
    mother: { sex: 'f', old: 0.8, top: ['kappogi', 'kimono'], hair: ['bun', 'nihon'], hat: null, shoes: 'zori', colors: { npc_top: '#5e5246', npc_top2: '#4a3e32', npc_white: '#d8d0c0', npc_hair: '#9a948c', npc_skin: skin }, morph: { npc_old: 0.8, npc_thin: 0.4 }, height: 1.48, want: 'kappogi', note: '미네키치의 어머니: 노모, 허름한 기모노에 앞치마' },
    junsa: { sex: 'm', old: 0.35, top: ['police'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: 'moustache', hat: ['police'], colors: { npc_top: '#1f2433', npc_bottom: '#1f2433', npc_trim: '#b89a4a', npc_hat: '#1a1e2a', npc_hair: '#1a1612', npc_skin: '#dcb792' }, morph: { npc_square: 0.5 }, height: 1.7, want: 'police', note: '청원 순사: 일본 순사 감색 제복·정모' },
    nurse: { sex: 'f', old: 0.3, top: ['nurse', 'kappogi'], hair: ['bun'], hat: ['nursecap', null], shoes: 'zori', colors: { npc_top: '#e8e4d8', npc_white: '#f2f0e8', npc_hair: '#1a1410', npc_skin: '#ecd0b4' }, morph: { npc_soft: 0.3 }, height: 1.66, want: 'nurse', note: '간호부: 갱 병원의 흰 간호복' },
    kogashira,
    young: miner({ old: 0.1, hat: null, hair: ['crop'], colors: { npc_top: '#5a4c3e', npc_bottom: '#3a3128', npc_white: '#d8d0c0', npc_hair: '#1d1712', npc_skin: skin }, morph: { npc_soft: 0.6, npc_slim: 0.4 }, height: 1.7, note: '젊은 갱부: 앳된 얼굴, 작업복' }),
    women: women({ npc_top: '#6a5a48', npc_bottom: '#4a3e32', npc_top2: '#8a7a68' }, ['bun', 'nihon'], 1.52),
    kikuchi,
    asakawa,
    manA: { sex: 'm', old: 0.4, top: ['miner'], bottom: 'trousers', shoes: 'boots', hair: ['crop'], hat: null, height: 1.7, want: 'miner', note: '어둠 속에 세운 사람(A): 재현 인물, 갱부 그림자', ghost: true },
    manB: kogashira,
    kikuchi2: kikuchi,
  };
  // 이름으로 찾는 이름 없는 자리(운반부 deco)는 열쇠가 없어 표에 넣지 않는다.
  void T;
})();
