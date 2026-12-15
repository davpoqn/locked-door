G.registerRoom('00-tutorial', 3, {
  title: '마지막 우편마차 · 분류실',
  intro: '책상 서랍에 작은 음표가 새겨져 있다.',
  size: [4.8, 4.6], start: [2.4, 3.95], stand: [2.4, 3.95], face: 'n', height: 3,
  floor: '#6b4a2e', floorTile: 0.5, floorStyle: 'boards', wall: '#53625a', skirting: 0x2a2016,
  mood: 'day', ambience: ['clock'],
  lights: [{ at: [2.5, 2.2, 1.8], color: '#ffd9a0', power: 1.15, range: 4.5 }],
  props: [
    { model: '12-crystal-stopper:study-carpet', at: [2.4, 2.45], deco: true },
    { model: '12-crystal-stopper:study-bookcase', at: [1, 0], deco: true },
    { model: '12-crystal-stopper:desk-armchair', at: [2.4, 0.68], deco: true },
    { id: 'clock', model: '01-yellow-room:cuckoo-clock', at: [3.5, 0], opts: { time: '08:00' }, name: '벽시계',
      look: '벽시계가 여덟 번 울린다. 곧 연주회가 시작된다.' },
    { id: 'ledger', model: '12-crystal-stopper:daubrecq-desk', at: [2.4, 1.55], rot: 180, name: '책상 서랍',
      look: '열쇠 구멍 옆에 같은 음표가 새겨져 있다.' },
  ],
});
