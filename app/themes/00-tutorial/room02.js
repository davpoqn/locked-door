// 서재 밖에서만 시작하는 짧은 독립 사건. 수첩에는 벤치의 기록 하나만 실내로 따라간다.
G.registerRoom('00-tutorial', 2, {
  title: '튜토리얼 · 마지막 우편마차',
  intro: '“오늘이 첫 연주회예요. 아버지가 부친 악보를 찾아 주세요.”<br>마지막 마차가 떠난 뒤, 초록 벤치에 접힌 운행표만 남았다.',
  outdoor: true, size: [8, 8], start: [4, 6.6], height: 3,
  floor: '#977b57', floorStyle: 'earth', floorTile: 1, mood: 'day', ambience: ['birds'],
  buildings: [{ rect: [1.6, 0, 6.4, 2.6], h: 2.8, roof: 'hip', roofH: 1.1, wall: '#ead8bb', plinth: '#70604f', roofColor: '#544840' }],
  props: [
    { id: 'slip', model: '08-yaneura:kouen-bench', at: [2.7, 4.65], rot: 0, opts: { note: true }, name: '초록 벤치의 운행표',
      look: '운행표를 펼치자 음표가 새겨진 황동 열쇠가 떨어졌다.' },
    { id: 'entry', model: '01-yellow-room:pavilion-door', at: [4, 2.62], rot: 0, noDoor: true, name: '분류실 문',
      look: '문틈으로 잉크 냄새가 난다. 안쪽에 우편물 보관용 책상이 보인다.' },
    { model: '01-yellow-room:laurel-bush', at: [6.4, 3.5], deco: true },
    { model: '01-yellow-room:oak-tree', at: [0.65, 3.2], opts: { seed: 3 }, scale: 0.35, solid: false, deco: true },
  ],
});
