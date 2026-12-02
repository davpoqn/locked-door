// 〈불연속〉 만들어 둔 방 번호와 장 묶음. 방 파일: room00.js 처럼 두 자리. 근거: design/puzzles/18-furenzoku.md
G.roomIndex('18-furenzoku', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
G.themeStages('18-furenzoku', [
  { title: '초대받지 않은 손님', rooms: [0, 1, 2] },
  { title: '고양이 방울', rooms: [3, 4] },
  { title: '폭포 소리', rooms: [5, 6, 7] },
  { title: '그 밤의 고함', rooms: [8, 9] },
  { title: '8월 9일', rooms: [10, 11, 12] },
]);
