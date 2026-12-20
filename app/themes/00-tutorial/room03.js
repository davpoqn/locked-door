G.registerRoom('00-tutorial', 3, {
  title: '마지막 우편마차 · 분류실',
  intro: '벽시계가 멈춘 시각에 마지막 우편마차가 도착했다.',
  size: [4.8, 4.6], start: [3.62, 2.91], stand: [3.62, 2.91], face: 'e', height: 3,
  floor: '#6b4a2e', floorTile: 0.5, floorStyle: 'boards', wall: '#53625a', skirting: 0x2a2016,
  mood: 'day', ambience: ['clock'],
  lights: [{ at: [2.5, 2.2, 1.8], color: '#ffd9a0', power: 1.15, range: 4.5 }],
  props: [
    { model: '12-crystal-stopper:study-carpet', at: [2.4, 2.45], deco: true },
    { model: '12-crystal-stopper:study-bookcase', at: [1, 0], deco: true },
    { model: '12-crystal-stopper:desk-armchair', at: [2.4, 0.68], deco: true },
    { id: 'clock', model: '01-yellow-room:cuckoo-clock', at: [4.8, 2.46], rot: -90, opts: { time: '08:00' }, name: '벽시계',
      look: '바늘은 8시에 멈췄다. 시계 밑에 “마지막 마차가 닿으면 시계를 멈출 것”이라고 적혀 있다.' },
    { id: 'ledger', model: '12-crystal-stopper:daubrecq-desk', at: [2.4, 1.55], rot: 180, name: '책상 서랍',
      look: '서랍에는 우편 도장과 운행 노선을 맞추는 황동 바퀴가 있다.' },
  ],
});
