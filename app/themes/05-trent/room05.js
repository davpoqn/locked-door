// 〈화이트 게이블스〉 방 5: 현관 홀·계단·식료품실 — 삐걱이는 계단을 몰래 내려갈 때의 최소 삐걱 수를 세고, 걸쇠와 빗장을 시험해 11시 반에 올라간 사람이 나갈 수 있었던 길을 하나로 좁힌다(선택형 4칸).
// 근거: design/puzzles/05-trent.md ‘방 5’, design/themes/05-trent.md ‘방 5’(홀 7.6×4.4 m 위에 식료품실 3.0×2.6 m를 붙이고, 응접실 자리는 막아 둠. 마틴의 방은 층계참 위라 문장으로만), 원작 4·5·11장.
// 검사: tools/puzzles/05-trent/room05.py
G.registerRoom('05-trent', 5, {
  title: '현관 홀과 하인 구역',
  intro: '화요일 오전 11시, 현관 홀. 11시 반에 위층으로 올라간 "맨더슨"은 아침에 정원 헛간 옆에 있었다.',
  cards: [
    { id: 'r5-creak', title: '우는 디딤판', text: '벽에 붙어 살금살금 디뎌도 3·5·6·8·9단은 운다. 다른 단은 소리가 없다. 어둠 속에서 한 번에 건너뛸 수 있는 것은 한 단까지(두 단씩)', at: 'stairs', if: 'creak.test' },
    { id: 'r5-watch', title: '계단을 지킨 귀', text: '저는 12시 반까지 이 의자에서 책을 읽다가 층계참의 제 방으로 올라갔지요. 잠귀가 아주 밝습니다. 밤새 계단 소리는 한 번도 없었습니다.', at: 'martin' },
    { id: 'r5-latch', title: '밖에서 못 거는 걸쇠', text: '안에서 단추를 올리고 나가 문을 당겨 닫아도 단추는 올라간 채다 — 밖에서 다시 걸 방법은 없다.', at: 'door', if: 'latch.test' },
    { id: 'r5-morning', title: '아침의 잠긴 집', text: '아침 6시 반에 내려와 보니 현관 걸쇠는 내려간 그대로, 뒷문 빗장도, 1층 창 걸쇠도, 서재 창도 다 제가 걸어 둔 그대로였습니다.', at: 'martin' },
    { id: 'r5-orchard', title: '과수원 길의 말', text: 'If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul.', item: 'orchard' },
  ],
  place: '현관 홀',
  view: 'top',   // 홀과 하인 구역이 칸막이로 이어져 조감이 낫다
  size: [7.6, 7.0], height: 3.2, cut: 's',
  floor: '#7a3a2a', floorTile: 0.35, floorStyle: 'tile', wall: '#a8b08a', skirting: 0x4e3a24,
  mood: 'day',
  ambience: ['clock'],
  lights: [{ at: [3.4, 2.8, 4.8], color: '#fff0d0', power: 0.9, range: 6 }, { at: [6.0, 2.4, 1.3], color: '#ffd9a0', power: 0.7, range: 3 }],
  start: [2.6, 5.6],
  startItems: ['notebook', 'martin', 'murch', 'print', 'exchange', 'desknote', 'stock', 'wrists', 'powder', 'camera', 'cupples'],
  partitions: [
    { from: [0, 2.6], to: [7.6, 2.6], gaps: [[5.2, 6.0]], h: 3.2 },
    { from: [4.6, 0], to: [4.6, 2.6], h: 3.2 },
  ],
  items: {
    notebook: {
      name: '트렌트의 수첩', model: 'diary-leaves',
      look: `<div class="paper"><b>방 2</b> 서두름과 공들임이 한 몸에, 틀니만 침실에.
<b>방 3</b> 총은 먼 곳에서. 시신은 흰 문 → 진달래 뒤 길 → 헛간 뒤.
<b>방 4</b> 그날 밤 서재의 "맨더슨"은 창으로 들어와 모자를 쓴 채, 외투를 던지고, 위스키 반병. 마틴은 등과 모자만 보았다. 11시 19분 사우샘프턴 통화.
<b>맞지 않는 조각</b>: 책상 속 1000파운드와 다이아몬드.</div>`,
    },
    martin: { name: '마틴의 증언', model: 'diary-leaves', look: '10시 "마로가 달빛 드라이브를 졸랐다", 11시 15분 벨·통화·"12시 반까지 깨어 있으라"·"마로는 사우샘프턴에", 사이펀 때 디캔터 거의 가득, 11시 반 위층. 버릇: 현관으로 들어와 홀에 모자·외투, 술은 조금, 잔은 손수, 지시는 짧게.' },
    murch: { name: '머치 경감의 수사 메모', model: 'will-copy', look: '마틴: 귀가 밝고 자정 반까지 깨어 있었다, 아무도 못 들었다. 정문은 밤 10시 사슬, 뒷문 둘은 11시 반 빗장 — 아침까지 그대로. 재갈 없음.' },
    print: { name: '창 밖 발자국 치수', model: 'diary-leaves', look: '서재 창 밖 붉은 새 자갈의 발자국: 길이 10⅝인치, 맨더슨의 에나멜 구두와 꼭 맞는다(월요일 아침 침실 문밖에 있었다).' },
    exchange: { name: '교환원의 통화 기록', model: 'diary-leaves', look: '일요일 밤 11시 12분 신청, 11시 19분 사우샘프턴 베드퍼드 호텔 연결, 4분 남짓.' },
    desknote: { name: '롤톱 책상 속의 것', model: 'diary-leaves', look: '맞지 않는 조각: 5파운드권 1000파운드와 섀미가죽 주머니 둘의 다이아몬드. 왜 집에 있나, 왜 아무도 건드리지 않았나.' },
    plate_dec: { name: '건판: 디캔터의 지문', model: 'glass-negative', look: '서재 디캔터 어깨의 큰 손가락 자국을 찍은 건판. 아직 현상하지 않았다.' },
    stock: { name: '스톡 의사의 검안 기록', model: 'will-copy', look: '날개 칼라·야회 셔츠에 낮 정장, 가르마 공들임, 틀니 없음(침실 그릇), 왼쪽 눈 총상, 양 손목 긁힘과 멍, 사망 발견 6~8시간 전(경직).' },
    wrists: { name: '손목 스케치', model: 'diary-leaves', look: '양쪽 손목에 같은 모양: 안쪽에 둥근 멍 하나, 바깥쪽에 나란한 멍 넷, 그 사이로 손톱 긁힘.' },
    powder: { name: '회색 가루와 낙타털 붓', model: 'grey-powder-bottle', look: '회색 가루(수은과 백묵)와 낙타털 붓.' },
    camera: { name: '접이식 건판 카메라', model: 'folding-plate-camera', look: '쿼터 플레이트 건판 카메라와 건판 한 상자.' },
    cupples: { name: '컵플스의 이야기', model: 'diary-leaves', look: '메이블은 컵플스의 조카. 일요일 아침 호텔 정문에서 말다툼. "그날 늦게 골프장 쪽에서 한 번 더 그를 보았소. 말은 섞지 않았소." 14호.' },
    orchard: {
      name: '과수원 길의 말(마틴)', model: 'diary-leaves',
      look: `<div class="paper">일요일 밤 9시 반쯤, 뒷문으로 들어오던 맨더슨이 마로에게 한 말(마틴이 들음):
<i>"If Harris is there, every minute is of importance. You want to start right away. And not a word to a soul."</i>
마로: "옷을 갈아입고 바로 준비하겠습니다."
마틴: 주인은 제게 "달빛 드라이브"라고 하셨지요. 눈속임이라고 생각했습니다.</div>`,
    },
  },
  props: [
    // ── 홀 ──
    { id: 'door', model: 'front-door-latch', at: [0, 4.8], rot: 90, state: { latched: 'latch.test' }, name: '현관문과 걸쇠 자물쇠',
      look: '걸쇠 자물쇠 하나뿐인 현관문. 마틴은 11시 반에 이 걸쇠를 걸었다.',
      looks: [{ if: 'latch.test', text: '걸쇠 단추는 <b>안쪽에만</b> 있다. 안에서 단추를 올리고 나가 문을 당겨 닫아도 단추는 올라간 채다 — <b>밖에서 다시 걸 방법은 없다</b>. 딸깍 소리는 식료품실까지 울린다.' }],
      actions: [{ label: '걸쇠를 시험해 본다', if: '!latch.test', set: 'latch.test', say: '단추를 올렸다 내렸다 하고, 밖에서 문을 당겨 닫아 보았다.' }] },
    { id: 'stand', model: 'hall-stand', at: [3.0, 2.79], rot: 0, name: '홀 스탠드',
      look: '맨더슨이 늘 모자와 외투를 걸던 걸이. 마틴: "일요일엔 저녁 내내 마로 군의 외투가 여기 걸려 있었습니다. 9시 반쯤 마로 군이 여기서 외투를 걸치고 차를 가지러 나갔지요."' },
    { model: 'bedroom-door', at: [1.6, 2.6], rot: 0, deco: true },
    { id: 'back', model: 'bedroom-door', at: [7.6, 3.1], rot: -90, name: '뒷복도로 가는 문',
      look: '뒷문 둘로 이어지는 복도 문. 마틴: "11시 반에 제가 빗장을 질렀고, 아침 6시 반에 내려와 보니 그대로였습니다."' },
    { id: 'stairs', model: 'creaking-staircase', at: [7.0, 5.28], rot: 0, state: { creak: 'creak.test' }, name: '삐걱이는 계단',
      look: '침실 층에서 내려오는 단 하나의 계단. 바닥에서 층계참까지 <b>열두 단</b>, 열셋째가 층계참이다. 층계참에 마틴의 방이 있다.',
      looks: [{ if: 'creak.test', text: '벽에 붙어 살금살금 디뎌도 <b>3·5·6·8·9단</b>은 운다. 다른 단은 소리가 없다. 어둠 속에서 한 번에 건너뛸 수 있는 것은 <b>한 단까지</b>(두 단씩) — 그 이상은 굴러떨어진다. 식료품실 의자에서 계단 발치가 곧장 보인다.' }],
      actions: [{ label: '벽에 붙어 살금살금 올라 본다', if: '!creak.test', set: 'creak.test', say: '벽에 붙어 한 단씩 디뎠다. 그래도 삐걱 소리가 연달아 났다. 식료품실의 마틴이 고개를 내밀었다.' }] },
    { model: 'bedroom-door', at: [4.6, 7.0], rot: 180, deco: true },
    // ── 식료품실 ──
    { id: 'board', model: 'bell-indicator-board', at: [4.6, 1.3], y: 1.4, rot: 90, opts: { drop: 'LIBRARY' }, name: '벨 표시판',
      look: '"LIBRARY" 칸의 깃발이 아직 떨어진 채다. 일요일 밤 11시 15분, 마틴은 이 깃발을 보고 서재로 갔다.' },
    { model: 'butler-pantry-sink', at: [6.1, 0.31], rot: 0, deco: true },
    { id: 'chair', model: 'windsor-chair', at: [5.6, 1.7], rot: 10, name: '마틴의 윈저 의자',
      look: '반쯤 연 문을 향한 윈저 의자. 여기서는 문틈으로 계단 발치와 현관이 보인다.' },
    { id: 'pwin', model: 'martin-sash-window', at: [7.6, 1.2], rot: -90, opts: { open: 0.3 }, name: '식료품실 창',
      look: '과수원에서 뒷문으로 오는 길을 향한 창. 일요일 밤 9시 반쯤, 맨더슨과 마로가 이 창 앞을 지나갔다.',
      actions: [{ label: '마틴에게 그때 들은 말을 묻는다', if: '!got_orchard', give: 'orchard', say: '마틴이 두 사람의 말을 또박또박 되풀이했다.' }] },
    { id: 'martin', model: 'common:person', at: [6.7, 1.9], rot: 200, opts: { top: 'jacket', topColor: '#1e1e22', bottomColor: '#1e1e22', hairColor: '#5a4e44', height: 1.74 }, name: '집사 마틴',
      look: '"11시 반, 주인이 위층으로 올라가시는 소리를 들었습니다. 저는 12시 반까지 이 의자에서 책을 읽다가 층계참의 제 방으로 올라갔지요. 잠귀가 아주 밝습니다. 밤새 계단 소리는 한 번도 없었습니다. 아침 6시 반에 내려와 보니 현관 걸쇠는 내려간 그대로, 뒷문 빗장도, 1층 창 걸쇠도, 서재 창도 다 제가 걸어 둔 그대로였습니다."' },
    {
      id: 'note', model: 'diary-leaves', at: [2.6, 3.4], y: 0.02, rot: 15, name: '수첩에 그리는 홀',
      look: '수첩에 1층 평면도를 그렸다. 11시 반 이후 이 집을 나갈 수 있었던 길을 하나씩 지운다.',
      lock: {
        id: 'exit', log: '계단은 몰래 내려가도 적어도 두 번은 삐걱인다. 현관 걸쇠는 밖에서 걸 수 없는데 아침에 걸려 있었고, 뒷문 빗장은 그대로였다. 11시 반에 올라간 사람이 나갈 수 있었던 길은 2층 창이다.', type: 'choice', labels: ['계단 삐걱(최소)', '밖에서 걸쇠', '아침의 뒷문', '나간 곳'],
        slotOptions: [['0번', '1번', '2번', '3번'], ['걸 수 있다', '걸 수 없다'], ['빗장 그대로', '빗장 풀림'], ['현관', '뒷문', '1층 창', '서재 창', '2층 창']],
        answer: ['2번', '걸 수 없다', '빗장 그대로', '2층 창'], maxTries: 3, button: '평면도에 적는다',
        cards: ['r5-creak', 'r5-watch', 'r5-latch', 'r5-morning'],
        aha: '우는 단을 아무리 피해도 두 번은 삐걱인다. 걸쇠는 밖에서 못 걸고 아침엔 다 잠겨 있었다. 남는 길은 2층 창.',
        prompt: '11시 반에 위층으로 올라간 "맨더슨"은 아침에 바깥에 있었다.<br>· 그가 어둠 속에서 계단을 몰래 내려왔다면 <b>적어도 몇 번</b> 삐걱 소리를 냈어야 하나<br>· 현관 걸쇠는 밖에서 다시 걸 수 있나 · 아침의 뒷문은 어땠나<br>· 그렇다면 그가 집을 나간 곳은<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
  ],
  solution: '2번 / 걸 수 없다 / 빗장 그대로 / 2층 창. 0→2→4 다음은 5나 6, 7 다음은 8이나 9를 피할 수 없어 적어도 두 번 운다. 12시 반까지는 마틴이 문틈으로 지켰고 그 뒤엔 층계참에서 잠귀 밝게 잤다. 현관 걸쇠는 밖에서 걸 수 없는데 아침에 걸려 있었고, 뒷문 빗장·1층 창·서재 창도 그대로였다. 남는 길은 2층 창뿐이다.',
  hints: [
    '계단을 벽에 붙어 올라 보고, 현관 걸쇠를 시험하고, 식료품실의 마틴에게 그 밤과 아침 이야기를 들으세요. 뒷복도 문도 보세요.',
    '삐걱이는 단은 3·5·6·8·9이고 한 번에 건너뛸 수 있는 것은 한 단까지입니다. 바닥에서 층계참까지 1단 또는 2단씩 오르며 삐걱이는 단을 밟는 횟수가 가장 적은 길을 찾으세요. 걸쇠는 안에서만 걸리고 아침에 마틴이 본 것은 모두 그대로였습니다.',
    '계단은 가장 적게 밟는 길에서 최소 횟수가 몇 번인지를 구하면 됩니다. 걸쇠는 밖에서 걸 수 있는지, 뒷문 빗장·1층 창·서재 창이 그대로였다면 남는 출구가 어디인지를 지워 가며 나머지 칸을 채우세요.',
  ],
  fragment: {
    title: '아무도 내려오지 않았다',
    text: '아무리 조심해도 이 계단은 두 번은 운다. 12시 반까지 마틴은 반쯤 연 문틈으로 계단 발치를 보고 있었고, 그 뒤엔 층계참의 제 방에서 잠귀 밝게 잤다. 아침의 집은 안에서 다 잠겨 있었다 — 밖에서는 다시 걸 수 없는 현관 걸쇠까지.<br><br>11시 반에 올라간 사람은 내려오지 않았다. 그런데 맨더슨은 아침에 정원 헛간 옆에 있었다. 그렇다면 그는 2층 창으로 나간 것이다. 자기 집 계단을 두고 창으로 나가는 집주인이 어디 있나.<br><br>마틴이 과수원 길에서 들었다는 말 — "not a word to a soul" — 도 수첩에 옮겨 두었다. 지금은 어디에도 들어맞지 않는다.',
  },
});
