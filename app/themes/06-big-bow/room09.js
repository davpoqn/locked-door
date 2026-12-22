// 〈글로버 가 11번지〉 방 9: 모틀레이크의 방 — 변장한 윔프와 한밤에 방을 뒤져(소파 속 열쇠, 『Bradshaw』 속 편지, 면도칼 둘, 수표), 두 기차 사이 모틀레이크가 11번지에 있을 수 있었던 시간을 『Bradshaw』와 증언으로 계산한다(숫자 6칸).
// 근거: design/puzzles/06-big-bow.md ‘방 9’, design/themes/06-big-bow.md ‘9. 모틀레이크의 방’ 배치표(면도칼은 손이 닿게 벽난로 선반 앞쪽 끝으로), 원작 2·8·10장.
// 검사: tools/puzzles/06-big-bow/room09.py
G.registerRoom('06-big-bow', 9, {
  title: '모틀레이크의 방',
  intro: '1889년 1월 14일 밤, 모틀레이크 씨가 집을 비운 1층 앞방. 수염이 반쯤 떨어진 노신사가 돌아선다. "스코틀랜드 야드의 윔프다. 이 집을 아는 증인이 필요해."',
  place: '모틀레이크의 방',
  stand: [2.2, 1.2], face: 'w',   // 동쪽에서 문과 침대, 윔프가 있는 서쪽을 본다 (QA 11/27: 하숙인이 화면 가운데를 막아 창가 쪽으로 옮겼다. 하숙인은 왼쪽, 복도 문은 가운데)
  size: [2.7, 3.6], height: 2.75, cut: 's',
  floor: '#7a5c3a', floorTile: 0.6, floorStyle: 'boards', wall: '#b8a47e', skirting: 0x3e2a1a,
  finish: { model: 'papered-wall', step: 0.9, sides: ['n', 'e', 'w'], opts: { paper: 'sprig', h: 2.75 } },
  mood: 'night',
  ambience: ['gaslamp', 'clock'],
  lights: [
    { at: [1.2, 1.4, 1.4], color: '#ffcf7a', power: 0.9, range: 3.2, if: 'has:candle_lit' },
    { at: [2.5, 1.3, 2.6], color: '#ffcf7a', power: 0.6, range: 2.4 },
    { at: [1.3, 1.6, 0.3], color: '#9aa0b8', power: 0.25, range: 2.0 },
  ],
  start: [0.5, 1.2],
  startItems: ['candle_lit'],
  items: {
    candle_lit: { name: '켜진 손촛대', model: 'candlestick', look: '부엌에서 켜 들고 온 촛불. 벽 너머 이모가 깨지 않게 조심조심.' },
    sofakey: {
      name: '소파 속에서 나온 열쇠', model: 'sofa-key',
      look: '값싼 장부 자물쇠용 쇠 열쇠. 2층 앞방(침실) 열쇠와 똑같은 꼴이다. 다만 녹이 슬어 거무튀튀하고 말총과 보풀이 엉겨 붙었다. 이모가 그랬다 — 그 방 옛 열쇠는 모틀레이크 씨가 그 방을 쓸 때 잃어버려서 새로 깎았다고(방 3). 윔프: "복제 열쇠야. 밖에서 잠그려고."',
    },
    bradshaw: {
      name: '『Bradshaw』 1888년 12월호', model: 'bradshaw',
      look: `<div class="paper"><b>Bradshaw's General Railway Guide</b> — 연필 표시가 있는 면
<table><tr><th>노선</th><th>출발</th><th>도착</th></tr>
<tr><td>Paddington → Plymouth, Devonport</td><td>5.30 a.m. ✓</td><td>12.40 p.m.</td></tr>
<tr><td>Euston → Liverpool (Lime St.)</td><td>5.15 a.m. ✓</td><td>10.20 a.m.</td></tr>
<tr><td>Euston → Liverpool (Lime St.)</td><td>7.15 a.m.</td><td>12.10 p.m.</td></tr>
<tr><td>Euston → Liverpool (Lime St.)</td><td>9.00 a.m.</td><td>1.45 p.m.</td></tr></table>
패딩턴 5.30에 연필 표시가 있고, 그 위에 줄을 긋고 유스턴 5.15에 다시 표시했다. 마음을 바꾼 흔적이다.</div>`,
      actions: [{ label: '책장 사이에 끼인 편지를 꺼낸다', if: '!got_jletter', give: 'jletter, envelope', say: '책장 사이에서 접힌 편지와 찢어진 봉투가 미끄러져 나왔다. 윔프가 숨을 들이켠다.' }],
    },
    jletter: {
      name: '제시 다이먼드의 편지(날짜 없음)', model: 'jessie-letter',
      look: '<div class="paper">« Dear Tom-- » 이건 작별 인사예요. 나는 멀리 가요. 찾지 말아요. 물에 삼켜진 사람이라 여겨 줘요. 앞으로 당신이 겪을 수치와 굴욕을 면하게 하려고 떠나요. 이제 당신은 나와 결혼할 수 없을 것 같아요 — 몇 달 전부터 그렇게 느꼈어요. 콘스턴트 씨와는 늘 친구로 지내기를 바라요. 더 훌륭한 아내를 찾길. « Yours, till death, Jessie. »</div>윔프: "수치! 굴욕! 콘스턴트와 무슨 일이 있었던 게지. 질투 때문에 그랬다면 동기가 되겠어."',
    },
    envelope: {
      name: '데본포트 소인 봉투', model: 'devonport-envelope',
      look: '1페니 라일락 우표에 "DEVONPORT / DE 3 / 88" 소인. 위를 손가락으로 찢어 열었다. 12월 3일 밤 9시 마지막 우편으로 온 그 편지다(방 6 기록: 모틀레이크가 "잃어버렸다"던 편지). 다이먼드 양에게 데본포트에 이모가 있다고 했다.',
    },
    wfile: {
      name: '윔프의 수사 수첩', model: 'surgeon-deposition',
      look: `<div class="paper"><b>E. W. — 모틀레이크 행적</b>
· 마부 2,138: 12월 4일 새벽 4시 30분 보우 역 앞에서 태워 유스턴까지. "안개 때문에 천천히 몰아 55분쯤." 반대로 물으니 "안개가 그리 짙진 않아서 <b>제대로 달렸으면 35분</b>이면 갔다"고 시인.
· 유스턴 짐꾼 둘: 모틀레이크는 <b>5시 25분</b> 유스턴에 있었다 — "5시 15분 리버풀행이 막 떠난 뒤".
· 리버풀 경찰 전보: 12월 4일 <b>낮 12시 10분 라임 스트리트 도착 열차</b>로 내려 부두에서 미국행 배 출항 시각을 묻다가 1시 전 체포.
· 검시관은 사망 시각을 6시 30분쯤으로 가정했다.</div>`,
    },
    cheques: {
      name: '콘스턴트의 수표책(유족이 맡김)', model: 'cheque-book',
      look: '<div class="paper">11월 12일 — J. Dymond 25파운드. 은행원 몽고메리 씨: "아주 예쁜 처녀가 와서 전액 금화로 받아 갔다."</div>윔프: "J. Dymond — 제시 다이먼드. 콘스턴트가 남의 약혼녀에게 25파운드를. 모틀레이크가 알았다면?"',
    },
  },
  props: [
    { id: 'door', model: 'panel-door', at: [0, 1.38], rot: 90, name: '복도 쪽 문',
      look: '복도로 나가는 문. 벽 너머 뒷방에서 이모가 뒤척이는 소리가 들린다. 윔프는 늘 조용한 하숙인이었다.',
      looks: [{ if: 'window_open', text: '윔프가 수첩을 덮었다. 이제 나가야 한다.' }],
      actions: [{ label: '촛불을 들고 조용히 나온다', if: 'window_open', solve: true, say: '윔프가 수염을 도로 붙이며 손가락을 입술에 댔다. "1월 21일, 클럽 제막식에서 보자."' }] },
    { model: 'sash-window', at: [0.7, 0], rot: 0, opts: { locked: true, blind: 0.9 }, deco: true },
    { model: 'sash-window', at: [2.0, 0], rot: 0, opts: { locked: true, blind: 0.9 }, deco: true },
    { model: 'register-grate', at: [2.7, 2.4], rot: -90, deco: true },
    { model: 'gas-bracket', at: [0, 2.4], rot: 90, deco: true },
    { id: 'sofa', model: 'leather-sofa', at: [1.35, 0.37], rot: 0, state: { key: '!got_sofakey' }, name: '가죽 소파',
      look: '단추 박은 검은 가죽 소파. 가죽이 닳아 갈라졌다. 모틀레이크 씨는 덤벙대서 물건을 아무 데나 쑤셔 넣는다.',
      looks: [{ if: '!got_sofakey', text: '좌판과 팔걸이 틈 깊숙이, 촛불에 쇠고리 하나가 번득인다.' }],
      actions: [{ label: '좌판 틈에서 쇠고리를 끄집어낸다', if: '!got_sofakey', give: 'sofakey', say: '손가락을 틈에 쑤셔 넣어 끄집어냈다. 말총이 잔뜩 엉긴 열쇠다. 윔프가 촛불을 바짝 댄다. "콘스턴트 침실 열쇠다!"' }] },
    { id: 'heap', model: 'paper-heap', at: [1.75, 0.5], rot: 0, name: '소파 밑 서류 더미',
      look: '노동 운동 소책자, 집회 전단, 신문, 끈으로 묶은 회의록이 소파 밑에 뒤엉켜 쌓였다.',
      looks: [{ if: 'heap.up', text: '더미 밑바닥에서 담황색 표지의 철도 시간표가 나왔다.' }],
      actions: [{ label: '서류 더미를 들춘다', if: '!heap.up', set: 'heap.up', say: '서류를 한 움큼씩 들어냈다. 먼지가 촛불 앞에서 춤춘다.' }] },
    { id: 'brad', model: 'bradshaw', at: [1.05, 0.55], y: 0.02, rot: 20, opts: { letter: true }, if: 'heap.up&!got_bradshaw', take: 'bradshaw', name: '『Bradshaw』',
      look: '1888년 12월호 철도 시간표. 앞마구리로 접힌 종이가 삐죽 나와 있다. 모틀레이크 씨는 이걸 잃어버린 줄 알고 새로 샀다고 한다.' },
    { id: 'razors', model: 'two-razors', at: [2.5, 1.95], y: 1.11, rot: -90, name: '벽난로 선반의 면도칼 둘',
      look: '값싼 흰 뼈 손잡이 면도칼 둘, 하나는 펼친 채, 하나는 접힌 채 먼지를 쓰고 있다. 윔프: « There were two razors about. » 모틀레이크 씨는 수염을 깎는다. 12월 4일 아침 이 방에서 나갈 때도 이 둘은 여기 두고 갔다.' },
    { id: 'bed', model: 'iron-bedstead', at: [1.02, 2.95], rot: 90, opts: { state: 'lain' }, name: '모틀레이크의 침대',
      look: '정돈된 이불 위에 옷 입은 채 누웠던 자국. 오늘 밤도 모틀레이크 씨는 북부 순회로 집을 비웠다.' },
    { model: 'coal-scuttle', at: [2.45, 3.25], rot: -90, deco: true },
    { model: 'candlestick', at: [2.55, 2.6], y: 1.11, rot: -90, opts: { lit: true }, deco: true },

    // ── 윔프(결론) ──
    { id: 'wimp', model: 'common:person', at: [0.5, 2.0], rot: 90, opts: { top: 'coat', topColor: '#4a4a50', hair: 'long', hairColor: '#b8b4ac', glasses: true, height: 1.78 }, name: '회색 수염의 하숙인(윔프)',
      look: '회색 가짜 수염을 단 젊은 형사. 로마 코, 혈색 좋은 얼굴. 흩어진 사실들을 하나의 이론으로 꿰는 데 천재라고들 한다. "소파의 열쇠는 밖에서 잠근 수단, 편지는 동기, 수표는 질투. 남은 건 시간이야."',
      looks: [
        { if: 'got_wfile', text: '"검시관은 6시 반쯤이라 했지. 모틀레이크는 5시 25분에 유스턴에 있었고 리버풀엔 라임 스트리트 12시 10분 도착 열차로 갔어. 시간표를 보게. 마부는 제대로 달리면 35분이라 했고. 그 사이 언제부터 언제까지 그가 이 집에 돌아와 있을 수 있었나?"' },
        { if: 'window_open', text: '"6시부터 6시 40분. 검시관의 6시 반이 그 한가운데에 앉는다." 윔프의 눈이 빛난다. "두 기차 사이에 돌아와 latch-key로 들어와서, 소파 열쇠로 침실을 열고, 해치우고, 밖에서 다시 잠그고 나갔다. 빗장은 — 그건 내가 풀 거다. 영장을 청구하겠어."' },
      ],
      actions: [
        { label: '수사 수첩과 수표책을 받는다', if: '!got_wfile', give: 'wfile, cheques', say: '윔프가 품에서 수첩과 수표책을 꺼냈다. "유족이 보여 줬지. 은행에도 다녀왔다."' },
      ],
      lock: {
        id: 'window', need: { proof: 'has:bradshaw', say: '기차 시간표를 챙기자. 마차를 탄 시간만으로는 돌아올 때를 알 수 없다.' }, log: '유스턴에 5시 25분 도착, 다음 열차는 7시 15분 출발. 편도 35분을 빼고 나면 6시부터 6시 40분까지다. 귀가할 여유는 있었다.', type: 'digits', button: '윔프에게 답한다',
        labels: ['귀가 시', '분', '분', '출발 시', '분', '분'], answer: '600640', maxTries: 3,
        prompt: '“마차가 제때 달렸다면?” 윔프가 두 기차를 짚는다. 11번지에 돌아올 가장 이른 시각과 리버풀행을 타러 떠날 가장 늦은 시각을 3자리씩 쓰자.',
        then: { set: 'window.known', say: '6시부터 6시 40분. 검시관이 가정한 6시 반이 그 안에 들어간다.' },
      } },
  ],
  solution: '6 0 0 6 4 0. 5시 25분 유스턴 + 35분 = 6시 00분이 가장 이른 귀가. 라임 스트리트 12시 10분 도착은 유스턴 7시 15분 출발 열차이니 7시 15분 − 35분 = 6시 40분이 가장 늦은 출발. 그다음 문에서 "조용히 나온다".',
  hints: [
    '윔프에게서 수사 수첩과 수표책을 받고, 소파 틈과 소파 밑 서류 더미를 뒤지세요. 『Bradshaw』를 가져가 가방에서 끼인 편지를 꺼낼 수 있습니다.',
    '유스턴에 있던 시각, 리버풀 라임 스트리트에 12시 10분에 닿은 열차가 유스턴을 떠난 시각(『Bradshaw』), 마부가 시인한 "제대로 달렸으면"의 시간을 구하세요. 앞의 시각에는 걸린 시간을 더하고, 뒤의 시각에서는 빼서 가장 이른 귀가와 가장 늦은 출발을 얻습니다.',
    '가장 이른 귀가는 유스턴 시각에 이동 시간을 더한 것, 가장 늦은 출발은 라임 스트리트 도착 열차의 유스턴 출발 시각에서 같은 이동 시간을 뺀 것입니다. 두 시각을 시·분 세 칸씩 맞추세요. 칸을 채운 뒤 문에서 조용히 나옵니다.',
  ],
  fragment: {
    brief: '윔프가 따진 기차 시각 사이에 검시관이 짐작한 때가 들어갔다. 그 시간에 하숙집으로 돌아왔다는 증언도 있을까?',
    title: '윔프의 영장',
    text: '소파 속 열쇠는 밖에서 잠그는 수단, 『Bradshaw』 속 편지의 "수치"는 동기, 25파운드 수표는 질투. 데본포트라고 해 놓고 리버풀로 달아났고, 두 기차 사이 6시부터 6시 40분까지 이 집에 돌아와 있을 수 있었다. 검시관의 6시 반이 그 한가운데에 앉는다.<br><br>모든 것이 맞아떨어진다. 너무 잘 맞아떨어진다. 녹슬고 말총이 엉긴 열쇠, "콘스턴트 씨와 늘 친구로 지내길"이라는 편지, 줄을 긋고 고쳐 쓴 연필 표시가 마음에 걸렸지만, 윔프는 듣지 않았다.<br><br>"1월 21일. 모두가 보는 앞에서 잡겠다."',
  },
});
