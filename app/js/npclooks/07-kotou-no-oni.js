// 〈고도의 귀신(孤島の鬼)〉(에도가와 란포, 1929~30, 일본) 등장인물 차림표 — 원작·방 묘사에 맞춘다. npc3d.js 가 읽는다
(function () {
  const hatsuyoLook = (top, note) => ({ sex: 'f', old: 0.15, top, hair: ['bun', 'nihon'], hat: null, shoes: 'zori', colors: { npc_top: '#9a86b0', npc_top2: '#6a5a78', npc_bottom: '#4e4660', npc_white: '#f4f0e8', npc_hair: '#1d1714', npc_skin: '#f4e2d0' }, morph: { npc_soft: 0.4, npc_slim: 0.6 }, height: 1.53, want: top[0], note });
  const moroto = { sex: 'm', old: 0.3, top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['slick', 'short'], beard: null, hat: null, glasses: false, colors: { npc_top: '#2a2a30', npc_top2: '#3a3a42', npc_bottom: '#24242a', npc_white: '#f2efe8', npc_trim: '#6a2a30', npc_hair: '#1a1612', npc_skin: '#f3dcc6' }, morph: { npc_soft: 0.5, npc_slim: 0.5, npc_long: 0.4 }, height: 1.74, want: 'suit', note: '모로토 미치오: 서른쯤, 하얀 얼굴·오른뺨의 점·긴 속눈썹의 미남, 맵시 있는 양복(원작)' };
  (window.G.NpcLooks = window.G.NpcLooks || {})['07-kotou-no-oni'] = {
    hatsuyo: hatsuyoLook(['modern', 'kimono'], '기자키 하쓰요: 사무실 직원, 연보라 서지 작업복(방 묘사), 높고 흰 이마'),
    hatsuyo2: hatsuyoLook(['modern', 'kimono'], '기자키 하쓰요(장부 마감 뒤, 같은 차림)'),
    miyamagi: { sex: 'm', old: 0.65, top: ['suit', 'kimono'], bottom: 'trousers', shoes: 'boots', hair: ['long'], beard: ['stubble', null], hat: null, glasses: false, colors: { npc_top: '#5a5448', npc_top2: '#4a463e', npc_bottom: '#4a463e', npc_white: '#d8d0c0', npc_trim: '#3a3228', npc_hair: '#2a2420', npc_skin: '#d2a984' }, morph: { npc_broad: 0.9, npc_heavy: 0.6, npc_square: 0.6, npc_brow_thick: 0.6 }, height: 1.76, want: 'suit', note: '미야마기 고키치: 마흔 넘은 덩치 큰 사내, 칼라·넥타이 없는 구겨진 양복, 흐트러진 긴 머리' },
    oldman: { sex: 'm', old: 0.9, top: ['kimono'], bottom: null, shoes: 'zori', hair: ['crop', 'bald'], beard: null, hat: null, glasses: false, colors: { npc_top: '#4a4038', npc_top2: '#3a342e', npc_hair: '#b8b4aa', npc_skin: '#d2a984' }, morph: { npc_old: 0.9, npc_thin: 0.5 }, height: 1.6, want: 'kimono', note: '골동품상 노주인: 가게를 지키는 노인, 수수한 기모노' },
    oldwoman: { sex: 'f', old: 0.9, top: ['kappogi', 'kimono'], hair: ['bun', 'nihon'], hat: null, shoes: 'zori', colors: { npc_top: '#5a4e48', npc_top2: '#3a3530', npc_white: '#e6e0d0', npc_hair: '#a29e98', npc_skin: '#d9b896' }, morph: { npc_old: 0.9, npc_thin: 0.4 }, height: 1.45, want: 'kappogi', note: '골동품상 노부인: 부엌에서 차를 끓이는 안주인, 기모노에 갓포기' },
    moroto,
    toku: { sex: 'm', old: 0.9, top: ['happi', 'kimono'], bottom: null, shoes: 'zori', hair: ['crop'], beard: ['stubble', 'full'], hat: ['cap', null], glasses: false, colors: { npc_top: '#3a4048', npc_top2: '#2e3238', npc_hat: '#4a4a44', npc_hair: '#cfcac0', npc_skin: '#b88a68' }, morph: { npc_old: 0.9, npc_thin: 0.8 }, height: 1.6, want: 'happi', note: '도쿠 영감: 섬에서 게를 깨 먹고 산 어부 노인, 낡은 핫피(원작 결말)' },
    youths: { sex: 'm', old: 0.1, top: ['shirt'], bottom: 'trousers', shoes: 'zori', hair: ['crop'], hat: null, ghost: true, height: 1.72, want: 'shirt', note: '멀리 누워 있던 청년들(재현, ghost)' },
    me: { sex: 'm', old: 0.15, top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['short'], hat: null, ghost: true, height: 1.6, want: 'suit', note: '둔덕의 나(재현, ghost): 화자 미노우라 청년의 양복' },
  };
})();
