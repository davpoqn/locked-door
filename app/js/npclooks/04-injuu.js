// 〈음울한 짐승(陰獸)〉(에도가와 란포, 1928, 일본) 등장인물 차림표 — 원작·방 묘사에 맞춘다. npc3d.js 가 읽는다
(function () {
  const shizuko = { sex: 'f', old: 0.25, top: ['kimono'], hair: ['nihon', 'bun'], hat: null, shoes: 'zori', colors: { npc_top: '#4e4560', npc_top2: '#8a6a7a', npc_bottom: '#3a3448', npc_white: '#f2eee4', npc_hair: '#161413', npc_skin: '#f4e2d0' }, morph: { npc_long: 0.7, npc_soft: 0.4, npc_slim: 0.6 }, height: 1.55, want: 'kimono', note: '시즈코: 창백하고 오이씨 같은 갸름한 얼굴의 젊은 부인(원작), 연보라 기모노' };
  const maid = { sex: 'f', old: 0.1, top: ['kappogi', 'kimono'], hair: ['bun', 'bob'], hat: null, shoes: 'zori', colors: { npc_top: '#6a5a44', npc_top2: '#4a3e30', npc_white: '#f2eee4', npc_hair: '#201a16', npc_skin: '#ecc9a6' }, morph: { npc_soft: 0.9 }, height: 1.42, want: 'kappogi', note: '시골에서 올라온 어린 하녀: 소매 짧은 기모노에 흰 갓포기' };
  const aoki = { sex: 'm', old: 0.45, top: ['coat', 'shirt'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: null, hat: ['cap', null], glasses: false, colors: { npc_top: '#2b3242', npc_bottom: '#22242a', npc_white: '#e6e0d0', npc_hair: '#1e1a16', npc_skin: '#d2a984' }, morph: { npc_broad: 0.8, npc_heavy: 0.5 }, height: 1.78, want: 'coat', note: '운전수 아오키: 덩치 큰 새우등, 낡은 감색 외투를 와이셔츠 위에 걸침(room08)' };
  (window.G.NpcLooks = window.G.NpcLooks || {})['04-injuu'] = {
    woman: Object.assign({}, shizuko, { note: '둥근 쪽머리의 여인(room00): 시즈코와 같은 갸름한 미인, 노란 기모노', colors: Object.assign({}, shizuko.colors, { npc_top: '#a8823c', npc_bottom: '#7a5a2a' }), old: 0.2 }),
    honda: { sex: 'm', old: 0.3, top: ['suit'], bottom: 'trousers', shoes: 'boots', hair: ['short', 'slick'], beard: null, hat: ['fedora', 'bowler', null], glasses: false, colors: { npc_top: '#3d3b40', npc_top2: '#2f2d32', npc_bottom: '#2c2b2e', npc_white: '#ece6d8', npc_trim: '#5a3a30', npc_hair: '#222', npc_skin: '#e6c9a8' }, morph: { npc_heavy: 0.6, npc_soft: 0.4 }, height: 1.62, want: 'suit', note: '혼다: 복신 인형 같은 둥근 얼굴의 출판사 외근 기자, 양복' },
    shizuko,
    maid,
    ghostS: Object.assign({}, shizuko, { ghost: true, note: '재현: 그 밤의 시즈코(ghost)' }),
    ghostR: { sex: 'm', old: 0.4, top: ['kimono', 'suit'], bottom: null, shoes: 'zori', hair: ['crop', 'short'], beard: null, hat: null, glasses: false, ghost: true, colors: { npc_top: '#3a3a44', npc_top2: '#2a2a32', npc_white: '#e6e0d0', npc_hair: '#4a4540', npc_skin: '#dcb792' }, height: 1.66, want: 'kimono', note: '재현: 돌아온 주인 로쿠로(ghost), 집에서 입는 기모노' },
    oldman: { sex: 'm', old: 0.9, top: ['happi', 'kimono'], bottom: null, shoes: 'zori', hair: ['crop', 'short'], beard: ['stubble', null], hat: ['cap', null], glasses: false, colors: { npc_top: '#4a4238', npc_top2: '#3a332a', npc_white: '#d8d0c0', npc_hat: '#2a2a2a', npc_hair: '#b8b2a6', npc_skin: '#d2a984' }, morph: { npc_old: 0.9, npc_thin: 0.6 }, height: 1.55, want: 'happi', note: '표 끊는 노인: 선착장 매표소의 늙은 사내, 핫피에 납작 모자' },
    police: { sex: 'm', old: 0.35, top: ['police'], bottom: 'trousers', shoes: 'boots', hair: ['crop', 'short'], beard: 'moustache', hat: ['police'], glasses: false, colors: { npc_top: '#1e2230', npc_bottom: '#1a1d28', npc_trim: '#b89a4a', npc_hat: '#1a1d28', npc_hair: '#1a1612', npc_skin: '#d2a984' }, morph: { npc_square: 0.6 }, height: 1.68, want: 'police', note: '하나카와도 파출소 순경: 감색 제복·정모' },
    driver: aoki,
    aoki,
  };
})();
