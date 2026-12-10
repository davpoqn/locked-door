// 〈화이트 게이블스〉 방 1: 말스톤 호텔 베란다 — 지배인·컵플스·풍경의 말로 비숍스브리지에서 바다까지 길가의 순서를 세운다(순서 자물쇠 4칸).
// 근거: design/puzzles/05-trent.md ‘방 1’, design/themes/05-trent.md ‘방 1’(베란다 12×3 m에 앞 잔디 6 m를 붙여 12×9 m), 원작 3장.
// 검사: tools/puzzles/05-trent/room01.py
G.registerRoom('05-trent', 1, {
  title: '호텔 베란다',
  intro: '화요일 아침 7시 20분, 말스톤 호텔 앞. 바위투성이 해안 너머로 바다가 펼쳐진다.',
  cards: [
    { id: 'r1-pass', title: '지배인이 지나온 길', text: '역에서 오는 길에 화이트 게이블스 앞을 지나 여기까지 왔지요.', at: 'manager' },
    { id: 'r1-golf', title: '골프장은 그 너머', text: '쓰리 턴스는 골프장 옆이오. 여기서 가자면 화이트 게이블스를 지나 4분의 1마일 더 가야 하지.', item: 'cupples' },
    { id: 'r1-village', title: '마을은 호텔 아래', text: '길은 호텔 정문 앞에서 굽어 아래쪽 틈새의 작은 마을로 내려간다.', at: 'bayE' },
    { id: 'r1-seen', title: '골프장 쪽에서 본 그', text: '그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소.', item: 'cupples' },
    { id: 'r1-hurry', title: '지배인의 가설', text: '커프스도 구두끈도 엉망이고 틀니까지 두고 나가셨다니까요.', at: 'manager', if: 'mgr.theory' },
  ],
  place: '호텔 베란다',
  size: [12, 9], height: 4.0, outdoor: true,
  floor: '#5e7a3a', floorTile: 1.2, floorStyle: 'grass',
  mood: 'day',
  ambience: ['sea', 'wind'],
  start: [5.4, 6.6],
  startItems: ['notebook', 'figgis', 'sketch'],
  // 호텔 본관의 남쪽 벽(베란다가 붙은 벽) z 1.5. 흰 칠 회벽에 슬레이트 지붕.
  buildings: [
    { rect: [0, 0, 12, 1.5], h: 7.2, roof: 'hip', roofH: 2.2, axis: 'x', wall: '#e9e4d6', roofColor: '#5a5e64', plinth: '#9a9284', chimneys: [[2.5, 0.7], [9.5, 0.7]] },
  ],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 0</b> 자정 완행으로 07:00 비숍스브리지. 지배인이 마중.
첫 사실: 헛간 옆 시신, 왼쪽 눈 총상, 손목에 긁힘과 멍, 강도 흔적 없음.
가설: 떠돌이의 짓? — 그렇다면 왜 아무것도 가져가지 않았나.</div>`,
    },
    figgis: {
      name: '피기스의 받아쓰기', model: 'diary-leaves',
      look: '6월 14일 월요일 버너의 제보. 일요일 밤 11시 반 취침, 월요일 아침 10시 정원 헛간 옆에서 정원사가 발견, 왼쪽 눈 총상, 손목에 긁힘과 멍, 강도 흔적 없음. 부검은 화요일 아침 9시.',
    },
    sketch: {
      name: '맨더슨 드로잉', model: 'manderson-sketch',
      look: '배 위에서 그린 맨더슨. 여백 메모: 커프스는 손등까지, 금시계는 왼쪽 섀미가죽 안감 주머니, 구두끈은 고른 나비매듭, 날개 칼라는 저녁 정장에만, 위 앞니에 금(틀니).',
    },
    camera: {
      name: '접이식 건판 카메라', model: 'folding-plate-camera',
      look: '쿼터 플레이트 건판 카메라와 건판 한 상자. 가방에서 손에 든 채 물건을 조사하면 찍는다.',
    },
    cupples: {
      name: '컵플스의 이야기', model: 'diary-leaves',
      look: `<div class="paper">너새니얼 버턴 컵플스, 60세 가까움. 은퇴한 은행가. 이 호텔 14호에 묵음.
· 메이블 맨더슨은 그의 조카(죽은 아내의 오빠 존 피터 도메크의 딸). 결혼 5년.
· 몇 달 전부터 맨더슨이 까닭 없이 아내를 멀리했다. 일주일 전 메이블이 편지로 그를 불렀다. 그는 그 집이 아니라 호텔에 묵는다.
· 일요일 아침 이 호텔 정문에서 맨더슨과 마주침: <i>"See here, Cupples, you don't want to butt in. My wife can look after herself."</i> 컵플스는 화가 나 베란다 손님 여섯이 다 듣도록 "그런 사람은 살 자격이 없다"고 소리쳤다.
· <b>"그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소."</b>
· 월요일 아침, 시신을 옮기기 전에 가서 보았다. "당신이 올 줄 반쯤 알았소."
· 길: "쓰리 턴스는 골프장 옆이오. 여기서 가자면 화이트 게이블스를 지나 4분의 1마일 더 가야 하지."</div>`,
    },
  },
  props: [
    // ── 베란다(호텔에 붙은 세 칸) ──
    { id: 'bayW', model: 'hotel-veranda-bay', at: [1.8, 3.0], rot: 0, solid: false, name: '베란다 서쪽 칸',
      look: '진입로와 호텔 정문이 한눈에 보인다. 일요일 아침의 말다툼을 손님 여섯이 여기서 들었다.' },
    { model: 'hotel-veranda-bay', at: [5.4, 3.0], rot: 0, solid: false, deco: true },
    { id: 'bayE', model: 'hotel-veranda-bay', at: [9.0, 3.0], rot: 0, solid: false, name: '베란다 동쪽 끝 난간',
      look: '길은 호텔 정문 앞에서 굽어 <b>아래쪽 틈새의 작은 마을</b>로 내려간다. 반대쪽, 길이 올라가는 내륙으로는 300야드쯤 떨어진 포플러 사이에 붉은 지붕 하나 — 마을과 떨어진 유일한 집이다.' },
    { model: 'bedroom-door', at: [5.4, 1.5], rot: 0, deco: true },
    { id: 'table', model: 'veranda-breakfast-set', at: [5.4, 2.85], y: 0.12, rot: 0, state: { eaten: 'cup.talk' }, name: '컵플스의 아침 식탁',
      look: '토스트와 달걀, 홍차. 접시 밑에 끼운 계산 쪽지: <b>14호</b> — 토스트, 달걀, 우유와 소다수.' },
    { id: 'cupples', model: 'common:person', at: [6.55, 2.6], rot: -90, opts: { top: 'coat', topColor: '#1c1c1e', bottomColor: '#1c1c1e', hairColor: '#9a968e', height: 1.68 }, name: '너새니얼 버턴 컵플스',
      look: '검은 옷의 마른 노신사, 런던의 오랜 친구다. "반쯤 기다리고 있었소" 하고 일어섰다.',
      looks: [{ if: 'cup.talk', text: '컵플스 씨는 몽테뉴 문고본을 펼쳤다가, 전화를 걸러 안으로 들어갔다.' }],
      actions: [{ label: '아침을 함께하며 이야기를 듣는다', if: '!cup.talk', set: 'cup.talk', give: 'cupples', say: '컵플스 씨가 조카 메이블과 맨더슨 이야기, 일요일 아침 정문의 말다툼을 털어놓았다.' }] },
    { id: 'manager', model: 'common:person', at: [9.0, 5.3], rot: 180, opts: { top: 'jacket', topColor: '#3a3e4a', bottomColor: '#2a2c30', hairColor: '#4a3a2a', height: 1.76 }, name: '호텔 지배인',
      look: '역에서 차로 나를 데려온 지배인. "역에서 오는 길에 <b>화이트 게이블스 앞을 지나</b> 여기까지 왔지요. 진료소는 마을에 있습니다."',
      looks: [{ if: 'mgr.theory', text: '지배인의 생각: "맨더슨 씨는 새벽에 무언가에 쫓겨 허둥지둥 나가신 겁니다. 커프스도 구두끈도 엉망이고 틀니까지 두고 나가셨다니까요."' }],
      actions: [{ label: '지배인의 생각을 묻는다', if: '!mgr.theory', set: 'mgr.theory', say: '지배인의 가설: 맨더슨은 새벽에 허둥지둥 나갔다.' }] },
    { id: 'camP', model: 'folding-plate-camera', at: [3.9, 2.1], y: 0.12, rot: 30, take: 'camera', name: '내 여행 가방과 카메라',
      look: '내 가방 위에 접이식 건판 카메라를 얹어 두었다.' },
    // ── 앞 잔디와 정문 ──
    { id: 'gate', model: 'small-white-gate', at: [10.5, 8.6], rot: 0, name: '호텔 정문',
      look: '진입로 끝의 흰 정문. 일요일 아침 컵플스 씨와 맨더슨이 여기서 마주쳤다.' },
    { model: 'road-hedge', at: [2.0, 8.6], rot: 0, deco: true },
    { model: 'road-hedge', at: [6.0, 8.6], rot: 0, deco: true },
    {
      id: 'map', model: 'drawing-board', at: [7.6, 2.4], y: 0.12, rot: 0, name: '수첩에 그리는 약도',
      look: '진료소로 가기 전에 이 바닷가의 길을 수첩에 한 줄로 그려 둔다.',
      lock: {
        id: 'road', log: '지배인과 컵플스, 풍경의 말을 모아 길가의 순서를 세웠다. 역에서 바다 쪽으로 골프장, 화이트 게이블스, 호텔, 마을 차례다.', type: 'choice', labels: ['역 쪽', '둘째', '셋째', '바다 쪽'],
        options: ['골프장', '화이트 게이블스', '호텔', '마을'], answer: ['골프장', '화이트 게이블스', '호텔', '마을'], distinct: true, maxTries: 3, button: '약도를 그린다',
        cards: ['r1-pass', 'r1-golf', 'r1-village'],
        aha: '역에서 오면 화이트 게이블스를 지나 호텔이다. 골프장은 그 너머 역 쪽, 마을은 호텔 아래 바다 쪽.',
        prompt: '비숍스브리지(역)에서 오는 길을 따라 바다 쪽 끝까지, 길가에 있는 것을 <b>차례대로</b> 적는다. 골프장에는 쓰리 턴스 여관이 붙어 있다.<br><small>칸을 누르면 보기가 바뀐다. 같은 것은 한 번만.</small>',
      } },
  ],
  solution: '골프장 → 화이트 게이블스 → 호텔 → 마을. 역에서 오면 화이트 게이블스를 지나 호텔에 닿고(지배인), 골프장은 호텔에서 보아 화이트 게이블스 너머(컵플스), 마을은 호텔 아래 바다 쪽 틈새(난간)다.',
  hints: [
    '컵플스 씨의 이야기, 지배인의 말, 베란다 동쪽 끝 난간에서 보이는 풍경을 함께 보세요.',
    '지배인은 역에서 오며 무엇 앞을 지났나요? 컵플스 씨는 쓰리 턴스(골프장)가 화이트 게이블스의 어느 쪽에 있다고 했나요? 길은 호텔에서 어느 쪽으로 마을에 내려가나요?',
    '지배인이 역에서 올 때 지나친 순서, 컵플스가 말한 골프장의 위치, 난간에서 본 마을의 위치를 한 줄로 이어 보세요. 역에서 바다까지 길을 따라 놓이는 순서가 네 칸의 순서입니다.',
  ],
  fragment: {
    title: '정문의 말다툼',
    text: '컵플스 씨는 그 아침을 부끄러워했다. 일요일, 정문 앞에서 맨더슨은 이마의 핏줄을 부풀리며 말했다고 한다. "My wife can look after herself. I’ve found that out, along with other things." 그리고 덧붙였다. "This thing has gone far enough, I guess." 실증주의 협회의 점잖은 노신사는 그 자리에서 손님 여섯이 다 듣도록, 그런 사람은 살 자격이 없다고 외쳤다.<br><br>그날 늦게 골프장 쪽에서 한 번 더 그를 보았지만 말은 섞지 않았다고 했다. 다음 날 아침 맨더슨은 정원 헛간 옆에서 발견되었다. 지배인은 그가 새벽에 허둥지둥 나갔다고 믿는다. 나는 그 허둥지둥이 정말 맨더슨의 것이었는지 진료소에서 보기로 했다.',
  },
});
