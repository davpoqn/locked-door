// 〈불연속〉 방 0: N村 버스 정류장(1947년 7월 16일 아침) — 주머니의 전보와 정류장 시각표판, 下男의 걸음으로 내일 巨勢 마중을 나설 시각을 셈한다(숫자 4칸).
// 근거: design/puzzles/18-furenzoku.md 「방 0」, design/themes/18-furenzoku.md 「방 0」, 원작 二(N村 하차, 1里 산길, 鎮守様 아래), 十八·十九(버스 사정). 검사: tools/puzzles/18-furenzoku/room00.py
// 되돌아가기 자리(5장 ← 1장): 방 11의 警部 진술 목록(alibi-list)을 들고 오면 시각표판에 「八月一日改正」 쪽지가 보이고, 베끼면 timetable → 방 11 결론.
// 공간 압축: 설계서의 0-A(16×10)와 0-B(8×12)를 16×12 한 마당으로 합쳤다. 鳥居는 북서쪽 비탈 위.
// 번역: 이름·용어 표는 design/translate/18-furenzoku.md (N村 → N무라, N町 → N마치, F町 → F마치).
G.registerRoom('18-furenzoku', 0, {
  title: '버스 정류장',
  place: 'N무라 정류장',
  intro: '1947년 7월 16일 아침. 시인 가즈마의 초대를 받은 나는 산골 정류장에 내렸다. 편지에 없던 손님들도 함께 내렸다.',
  view: 'top', outdoor: true,
  size: [16, 12], cut: 's',
  floor: '#7a6a52', floorStyle: 'earth',
  mood: 'day',
  ambience: ['wind'],
  start: [10.2, 10.4],
  startItems: ['kippu', 'denpo'],
  items: {
    kippu: {
      name: '기차표 석 장', model: 'tourist-tickets',
      look: '‘투어리스트 뷰로’ 봉투에 든 두꺼운 기차표 석 장. ‘도쿄→N마치’, ‘3등’. 일련번호 0412·0413·0414. 두 장은 우리 부부, 한 장은 고세 몫이다. 봉투 겉에 ‘우타가와 님 의뢰’.',
    },
    denpo: {
      name: '고세의 전보', icon: '📨',
      look: '<div class="paper">전보  도쿄 발\n내일 10시 N마치 도착 고세</div>고세는 하루 늦게, 내일 아침 10시에 N마치 역에 닿는다. 버스 종점은 역 앞이다.',
    },
    timetable: {
      name: '시각표와 8월 정정표', model: 'bus-timetable',
      look: `인쇄된 종이는 7월 표다. 위에 붙은 정정표까지 반영해 수첩에 옮겼다.<div class="paper"><b>8월 1일부터 적용</b>
N무라 정류장
N마치행 (N무라 출발)  <b>9:20</b>  10:40  12:40  15:00
F마치행 (N마치 출발 → N무라 도착)
  7:20→9:10  9:00→10:50  10:30→12:20
  14:30→16:20  17:00→18:50
※ N마치행 첫차만 변경. F마치행은 종전과 같음
※ 목탄차라 늦게 닿는 일이 있음</div>`,
    },
  },
  props: [
    { id: 'post', model: 'bus-stop-post', at: [8.0, 7.2], rot: 0, name: '정류장 표지와 시각표판',
      look: `녹슨 양철 표지 ‘N무라 정류장’.<div class="paper"><b>7월 인쇄본</b>
N마치행 (N무라 출발)  8:40  10:40  12:40  15:00
F마치행 (N마치 출발 → N무라 도착)
  7:20→9:10  9:00→10:50  10:30→12:20
  14:30→16:20  17:00→18:50
※ 목탄차라 늦게 닿는 일이 있음</div>`,
      looks: [{ if: 'has:alibi-list', text: '<div class="paper"><b>8월 1일 정정표</b><br>N마치행 첫차를 8:40에서 9:20으로 바꿈.<br>둘째 편부터는 종전과 같음. F마치행도 변경 없음.</div>' }],
      actions: [{ label: '시각표를 베낀다', if: 'has:alibi-list&!got_timetable', give: 'timetable', say: '수첩에 8월 시각표를 그대로 옮겨 적었다. 첫차 9:20, 개정 쪽지까지.' }] },
    { id: 'shed', model: 'waiting-shed', at: [11.6, 5.4], rot: 0, name: '대합실 판잣집', look: '삼나무 껍질 지붕의 판잣집과 긴 나무 의자. 버스가 30분씩 늦는 동안 앉아 기다리는 곳이다.',
      actions: [{ label: '의자 밑을 본다', say: '빈 ‘긴시’ 담뱃갑 하나와 새끼 토막. 기다림의 흔적뿐이다.' },
        { label: '벽에 붙은 노선도를 본다', say: `판자벽에 누렇게 바랜 노선도가 붙어 있다.<div class="paper">노선도
N마치(역 앞) ──F마치행──▶ N무라 ──▶ F마치
N무라 ──N마치행──▶ N마치(역 앞)
※ 역 앞에서 N무라까지 버스로 1시간 50분</div>역에서 이리로 오는 손님은 F마치행을 탄다. N마치행은 거꾸로, 여기서 역으로 나가는 버스다.` }] },
    { id: 'shoiko', model: 'shoiko-luggage', at: [9.7, 6.5], rot: 20, name: '머슴의 등짐', look: '지게에 파이버 트렁크 둘과 보자기 짐. 꼬리표마다 ‘우타가와 댁’.',
      actions: [{ label: '꼬리표를 넘겨 본다', say: '‘야시로’ 둘, 그리고 ‘가미야마’ ‘도이’. 가즈마의 편지엔 없던 이름이다. 머슴은 "저택에서 들은 건 야시로 님 부부뿐인데요" 하고 머리를 긁는다.' }] },
    { id: 'torii', model: 'chinju-torii', at: [3.6, 2.0], rot: 0, name: '수호신사의 돌 도리이', look: '마을 수호신사의 돌 도리이와 돌계단. 산길은 이 아래를 지나 1리 위 저택으로 오른다.' },
    { model: 'kumazasa-thicket', at: [1.2, 6.4], rot: 30, deco: true },
    { model: 'kumazasa-thicket', at: [14.6, 2.4], rot: -20, deco: true },
    { model: 'kumazasa-thicket', at: [7.0, 1.4], rot: 70, deco: true },
    { id: 'genan', model: 'common:person', at: [9.31, 8.19], rot: 0, solid: false,
      opts: { top: 'jacket', topColor: '#4a4438', bottom: 'pants', bottomColor: '#3a3630', hair: 'buzz', hairColor: '#151312', hat: 'cap', hatColor: '#3a342c', height: 1.62 },
      name: '우타가와 집안의 젊은 머슴', look: '짐을 지러 내려온 젊은 머슴. 손에 든 종이쪽에 ‘저택에서 정류장까지 걸어서 한 시간’이라고 적혀 있다.',
      actions: [
        { label: '저택까지 얼마냐고 묻는다', say: '"1리요. 수호신사 아래를 지나 산길로 꼭 한 시간이지요. 버스는 늦을 때는 있어도 일찍 오는 법은 없어서, 마중은 버스가 서기 전에만 닿으면 되오."' },
        { label: '내일 고세가 온다고 말한다', say: '"그 손님도 제가 모시러 나와야지요. 몇 시 차로 오신답니까?" 머슴이 종이쪽에 적을 채비를 한다.' },
        { label: '마중은 언제 나서느냐고 묻는다', say: '"손님 버스가 여기 서는 시각에 맞춰 정류장에 닿아 있으면 되오. 저택에서 여기까지 꼭 한 시간이니, 버스가 서는 시각보다 한 시간 앞서 저택을 나서면 되지요. 손님이 역에 몇 시에 닿는지만 알면 셈이 나오오."' },
      ],
      lock: {
        id: 'mukae', need: { anySeen: ['post'], say: '정류장 시각표를 확인하자. 어느 방향으로 가는 버스인가?' }, log: '행선지를 거꾸로 읽으면 다른 차다. N마치에서 10시 반에 떠나 N무라에 낮 12시 20분에 서는 버스다. 산길 한 시간을 빼면 출발은 11시 20분이다.', type: 'digits', labels: ['시', '시', '분', '분'], answer: '1120', maxTries: 4, button: '시각을 일러 준다',
        prompt: '머슴이 묻는다. “내일 고세 님은 역에 도착한 뒤 바로 다음 버스를 타신답니다. 정류장에 버스가 설 때 맞춰 가려면 몇 시 몇 분에 저택을 나서야 할까요?”',
      } },
    { id: 'kamiyama', model: 'common:person', at: [12.6, 8.7], rot: -90, solid: false,
      opts: { top: 'jacket', topColor: '#6b5a44', bottom: 'pants', bottomColor: '#5a4c3a', hair: 'short', hairColor: '#151312', hat: 'hunting', hatColor: '#5a4c3a', height: 1.8 },
      name: '변호사 가미야마 도요', look: '니커보커 바지에 지팡이를 짚은 큰 남자. 손목의 Movado를 자꾸 들여다본다.',
      actions: [{ label: '어떻게 왔느냐고 묻는다', say: '"가즈마 군이 부르지 않았소? 이 봉투로 표까지 보냈는데." 내 것과 똑같은 ‘투어리스트 뷰로’ 봉투, 겉에 ‘우타가와 님 의뢰’. 표 번호는 0415·0416.' }] },
    { id: 'kisono', model: 'common:person', at: [13.3, 9.2], rot: -90, solid: false,
      opts: { top: 'coat', topColor: '#7a4a5a', bottom: 'skirt', bottomColor: '#3a2a30', hair: 'bun', hairColor: '#151312', height: 1.55 },
      name: '가미야마의 아내 기소노', look: '도쿄 신바시 출신이라는 세련된 부인. 산골 흙길에 굽 높은 신을 조심스레 디딘다.' },
    { id: 'pika', model: 'common:person', at: [5.3, 8.9], rot: 90, solid: false,
      opts: { top: 'jacket', topColor: '#2a2a2e', bottom: 'pants', bottomColor: '#2a2a2e', hair: 'curly', hairColor: '#151312', height: 1.84 },
      name: '화가 도이 고이치(피카이치)', look: '거구의 화가. "자아, 여러분 주목!" 하고 혼자 떠들며 트렁크를 깔고 앉았다.',
      actions: [{ label: '누가 불렀느냐고 묻는다', say: '"편지가 왔지. 가즈마 선생 이름으로, 표까지 붙여서." 흔들어 보이는 봉투도 같은 여행사 것, 표 번호 0417.' }] },
    { id: 'akiko', model: 'common:person', at: [4.7, 3.9], rot: 0, solid: false,
      opts: { top: 'coat', topColor: '#5a6a7a', bottom: 'skirt', bottomColor: '#3a4652', hair: 'bun', hairColor: '#151312', height: 1.58 },
      name: '우쓰기 아키코', look: '수호신사 돌계단 아래로 마중 나온 여류 작가. 기모노에 조리. "아야카 씨도 함께 나왔는데, 저쪽 버스를 보더니 그만…" 하고 돌계단 위를 돌아본다.',
      actions: [{ label: '손님들은 어떻게 오느냐고 묻는다', say: '"역(N마치) 앞에서 F마치행을 타야 이리로 와요. 오늘 여러분이 타신 것도 9시에 역을 떠난 편이라 여기 10시 50분에 섰지요. 내일 오시는 분도 역에 닿은 다음 처음 떠나는 F마치행을 타시겠죠."' }] },
  ],
  solution: '1120. 10시 뒤 N마치를 떠나는 첫 F마치행은 10:30, N무라에는 12:20에 선다. 저택에서 1리 한 시간이니 11:20에 나서면 된다. 10:40은 N무라를 떠나는 반대쪽 버스, 10:50은 9:00 편이다.',
  hints: [
    '정류장 표지의 시각표판과 주머니 속 전보를 보고, 머슴에게 저택까지의 길을 물어보세요.',
    '고세는 N마치에 10시에 닿습니다. N마치를 떠나 N무라에 서는 쪽(F마치행) 버스 가운데 그 뒤의 첫 편, 그리고 저택에서 정류장까지의 걸음.',
    '전보대로 고세는 10시에 N마치 역에 닿습니다. 시각표판의 F마치행(N마치 출발 → N무라 도착)에서 10시 뒤 처음 떠나는 편은 10:30이고, N무라에는 12:20에 섭니다. 머슴 말대로 저택에서 정류장까지 꼭 한 시간이니, 그 시각에서 한 시간을 빼 네 자리(시시분분)로 적으세요. N마치행 10:40은 반대 방향, 10:50은 9:00 편입니다.',
  ],
  fragment: {
    brief: '마중 나갈 시각을 정했다. 저택으로 앞장선 머슴을 따라가면, 우리 말고도 이 산골까지 온 손님들의 사연을 들을 수 있겠다.',
    title: '수호신사 아래',
    text: '머슴이 등짐을 지고 앞장섰다. 돌계단 위에서 아야카가 내려다보고 있었다. 가즈마의 새 아내다. 그녀는 피카이치를 보자 막대처럼 굳더니 “악당!” 한마디를 던지고 숲으로 사라졌다. 피카이치는 웃기만 했다. 옛 연인이었다고 아키코가 귀띔했다. 1리 산길 끝에 흰 양관이 나타났다. 내 방은 2층 북쪽, 창 너머로 폭포 소리가 쏟아지는 방이었다.',
  },
});
