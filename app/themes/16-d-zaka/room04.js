// 〈D언덕의 헌책방〉 방 4: 奥の間 六畳(9월 5일 밤 10시 무렵) — 지문 가루로 스위치의 渦 지문을 드러내 拇印과 맞추고, 定額燈 領收證으로 평소 스위치를 만지는 사람을 가려 조서 끝줄을 채운다(선택 2칸).
// 근거: design/puzzles/16-d-zaka.md 「방 4」, design/themes/16-d-zaka.md 「공간 4」·수위 처리, 원작 上(검은 エボナイト 스위치, 흰 가루, 警察医, 학생 증언). 검사: tools/puzzles/16-d-zaka/room04.py
// 되돌아가기: 조서(report)는 방 3에서 받은 teigaku 가 있어야 나온다(2장 ← 1장).
// 되돌아가기 자리(4장 ← 2장): 방 9의 낡은 전구(oldbulb)를 들고 오면 갈아 끼워 비틀고 흔들어 본다 → bulbtest → 방 9 결론.
// 수위: 시신은 만들지 않는다. 경찰이 옮긴 뒤의 방(비뚤어진 방석, 떨어진 부채, 개어 둔 浴衣)만 보인다.
G.registerRoom('16-d-zaka', 4, {
  title: '안방',
  place: '헌책방 안방',
  intro: '경찰이 닿았고, 다다미 여섯 장짜리 단칸 안방에는 검사가 진을 쳤다. 안주인은 옮겨졌고, 비뚤어진 방석과 떨어진 부채만 남았다.',
  view: 'fp', stand: [2.4, 2.5], face: 'n',
  size: [3.64, 3.64], height: 2.42, cut: 's',
  floor: '#c2ae78', floorStyle: 'tile', floorTile: 0.88, wall: '#a8916c', skirting: 0x5a4232,
  mood: 'lamp',
  ambience: ['clock', 'insects'],
  lights: [
    { at: [2.275, 1.5, 1.82], color: '#ffd890', power: 1.1, range: 4, if: '!oldin|rejoin' },
    { at: [3.185, 0.9, 3.5], color: '#ffe0a0', power: 0.3, range: 2 },
  ],
  start: [2.4, 2.5],
  items: {
    techou: {
      name: '주임의 수첩 쪽지', model: 'shunin-techou',
      look: `<div class="paper">9월 5일 밤  D언덕 헌책방 안방
발견자 2명  엄지 지장: 아케치 오른 엄지 <b>소용돌이무늬</b> / 나 오른 엄지 <b>말굽무늬</b>
경찰 의사: 손으로 목을 졸렸다. 오른손. 사후 1시간 이내. 저항 흔적 없음
도난품 없음(계산대 돈궤 손대지 않음)
공업학교 학생 2명: 8시쯤 잡지대에서 격자 틈의 남자를 봄. 허리 아래만, 허리띠로 보아 남자
  A "옷은 검은 것이었습니다"  B "분명히 흰 옷을 입고 있었습니다"
  두 사람은 어깨를 붙이고 나란히(눈 사이 1자 5치쯤), 남자는 격자에서 1자쯤 안쪽
───
주인이 야시장에서 돌아와 가게에 있음. 안방 전등을 평소 누가 켜고 끄는지 물어 올 것.</div>`,
    },
    powder: { name: '지문 가루', model: 'shimon-ko', look: '흰 가루 통과 솔. 고바야시 형사가 빌려주었다. "문지르지 말고, 털듯이."' },
    nankou: { name: '연고 통', icon: '🫙', look: '경대 서랍의 작은 양철 연고 통. 뚜껑에 ‘언덕 위 고토부키 약방’ 상표, 반쯤 썼다.' },
    bulbtest: {
      name: '다시 붙은 전구', model: 'furui-denkyu', opts: { state: 'rejoined' },
      look: '안쪽이 검게 그을린 낡은 텅스텐 전구. 필라멘트 한 토막이 꺾여 붙었다. 스위치로는 안 켜지고, 흔들자 지직 하고 켜졌다.',
    },
  },
  props: [
    { model: 'tatami-6jo', at: [2.275, 1.82], rot: 0, deco: true },
    { id: 'toko', model: 'tokonoma', at: [0, 0.91], rot: 90, name: '벽감', look: '값싼 산수 족자와 대나무 꽃병에 도라지꽃. 먼지가 고르다.' },
    { id: 'oshiire', model: 'oshiire', at: [0, 2.73], rot: 90, state: { open: 'oshi' }, name: '벽장', look: '이불이 개어 쌓인 벽장.',
      actions: [{ label: '연다', if: '!oshi', set: 'oshi', say: '이불과 고리짝뿐. 사람이 숨을 틈은 없다.' }] },
    { id: 'hiraki', model: 'hiraki-do', at: [1.365, 0], rot: 0, name: '여닫이문', look: '안쪽 왼쪽, 폭 반 간의 여닫이문. 너머는 마루방과 부엌, 캄캄하다.' },
    { id: 'engawa', model: 'engawa-shoji', at: [2.73, 0], rot: 0, name: '툇마루 쪽', look: '여름이라 활짝 열어 둔 한 간. 좁은 툇마루 너머 마당과 변소, 그 건너 판자 담이 다 보인다.' },
    { model: 'fusuma-4', at: [3.64, 1.82], rot: -90, if: 'fusu', opts: { open: [0, 2] }, deco: true },
    { id: 'fusuma', model: 'fusuma-4', at: [3.64, 1.82], rot: -90, if: '!fusu', name: '맹장지 네 짝', look: '오른쪽 벽의 닫힌 맹장지 네 짝. 안은 2층 계단과 광.',
      actions: [{ label: '모두 열어 본다', if: '!fusu', set: 'fusu', say: '앞 두 짝 뒤는 가파른 계단 발치, 뒤 두 짝 뒤는 캄캄한 광. 아무도 없다. 계단은 2층으로 이어진다.' }] },
    { model: 'muso-shoji', at: [3.185, 3.64], rot: 180, deco: true },
    { id: 'lamp', model: 'tsuri-dento', at: [2.275, 1.82], y: 1.64, rot: 0, if: '!oldin', opts: { lit: true, state: 'ok' }, name: '전등',
      look: '천장 코드에 매단 전등 하나. 놋쇠 소켓에 검은 에보나이트 손잡이를 비트는 키 스위치. 아케치가 비틀어 켠 그대로다.',
      looks: [{ if: 'has:oldbulb', text: '경찰에게서 돌려받아 주인이 다시 단 전등. 새 전구가 끼워져 있다.' }, { if: 'dusted', text: '검은 손잡이에 흰 가루. 소용돌이 모양 지문 셋이 또렷하다. 손잡이 홈의 그을음은 그 자리 말고는 고르게 그대로다.' }],
      use: { powder: { set: 'dusted', say: '솔로 흰 가루를 털자 손잡이에 소용돌이 지문 셋이 떠올랐다. 셋 다 같은 손가락이다.' } },
      actions: [{ label: '낡은 전구로 갈아 끼운다', if: 'has:oldbulb&!oldin', set: 'oldin', say: '주인의 허락을 받고 새 전구를 빼 그 낡은 전구를 끼웠다. 스위치는 ‘켬’ 쪽 그대로다. 방이 캄캄해졌다.' }] },
    { id: 'lamp2', model: 'tsuri-dento', at: [2.275, 1.82], y: 1.64, rot: 0, if: 'oldin&!rejoin', opts: { lit: false, state: 'broken' }, name: '낡은 전구를 끼운 전등',
      look: '어둠 속에 갓만 희끄무레하다. 유리 속 필라멘트 한 토막이 벌어져 있다.',
      actions: [
        { label: '스위치를 비튼다', if: '!twisted', set: 'twisted', say: '딸깍, 딸깍. 몇 번을 비틀어도 켜지지 않는다.' },
        { label: '전등을 흔든다', if: 'twisted', set: 'rejoin', give: 'bulbtest', say: '갓이 달그락 흔들리는 순간 지직 — 깜빡이더니 불이 들어왔다. 그 밤 아케치가 당황해 전등을 건드리며 스위치를 비틀었을 때처럼.' },
      ] },
    { id: 'lamp3', model: 'tsuri-dento', at: [2.275, 1.82], y: 1.64, rot: 0, if: 'rejoin', opts: { lit: true, state: 'rejoined', swing: 0.2 }, name: '다시 켜진 전등',
      look: '전등이 코드째 흔들리며 빛을 낸다. 아무도 스위치를 끄지 않았다.' },
    { id: 'chadansu', model: 'chadansu', at: [1.35, 3.42], rot: 180, state: { open: 'cha' }, name: '찻장', look: '찻잔과 차 통. 흐트러진 데가 없다.',
      actions: [{ label: '위 미닫이를 연다', if: '!cha', set: 'cha', say: '찻잎 통과 사탕 단지. 손댄 흔적이 없다.' }] },
    { id: 'kyodai', model: 'kyodai', at: [2.15, 3.38], rot: 180, name: '경대', look: '안주인의 작은 경대. 거울을 덮은 꽃무늬 천이 반쯤 걷혀 있다.',
      actions: [{ label: '서랍을 연다', if: '!got_nankou', give: 'nankou', say: '빗, 머릿기름, 작은 양철 연고 통. 뚜껑에 ‘언덕 위 고토부키 약방’.' }] },
    { id: 'zabuton', model: 'zabuton', at: [1.85, 2.3], rot: 25, opts: { askew: true }, name: '방석', look: '한 귀가 접혀 젖혀진 채 밀려나 있다.' },
    { id: 'uchiwa', model: 'uchiwa', at: [1.25, 1.2], rot: 40, name: '부채', look: '금붕어 그림 부채가 다다미에 떨어져 있다. 무더운 밤이었다.' },
    { id: 'kayari', model: 'kayari', at: [2.6, 0.45], rot: 0, name: '모기향 그릇', look: '흙 돼지 안에서 모기향이 가늘게 탄다.' },
    { id: 'yukata', model: 'yukata-chugata', at: [1.1, 2.95], rot: 0, name: '개어 둔 유카타', look: '안주인이 입었던 큼직한 무늬의 유카타. 경찰이 개어 보자기 위에 두었다. 검지도 희지도 않은 굵은 무늬다.' },
    { id: 'shunin', model: 'common:person', at: [3.1, 2.75], rot: -90, solid: false,
      opts: { top: 'jacket', topColor: '#1f2a44', bottom: 'pants', bottomColor: '#1f2a44', hat: 'kepi', hatColor: '#1f2a44', hair: 'short', height: 1.68 },
      name: 'K경찰서 사법 주임', look: '정복 차림. 연필로 수첩에 받아 적는다.',
      actions: [{ label: '본 대로 진술한다', if: '!got_techou', give: 'techou',
        say: '나는 사법 주임에게 “8시쯤 격자가 닫혔습니다. 그때 불이 켜져 있었지요” 하고 말했다.<br><br>주임은 내 엄지 지장을 받고 쪽지 한 장을 찢어 주었다. “주인이 돌아왔소. 전등을 평소 어떻게 쓰는지 물어봐 주시오.”' }] },
    { id: 'kobayashi', model: 'common:person', at: [1.35, 1.6], rot: 90, solid: false,
      opts: { top: 'jacket', topColor: '#151312', bottom: 'pants', bottomColor: '#eeeae0', hair: 'short', hairColor: '#151312', height: 1.64 },
      name: '고바야시 형사', look: '검은 알파카 상의에 흰 바지. 말단 회사원 같은 차림인데, 검사도 서장도 안중에 없다.',
      actions: [{ label: '지문 가루를 빌린다', if: '!got_powder', give: 'powder', say: '"유일한 물건은 저 검은 스위치요. 끈 건 범인, 켠 건 아케치 군이지."' }] },
    { id: 'ishi', model: 'common:person', at: [3.0, 0.85], rot: 180, solid: false,
      opts: { top: 'jacket', topColor: '#5a5a58', bottom: 'pants', bottomColor: '#4a4a48', hair: 'short', glasses: true, height: 1.66 },
      name: '경찰 의사', look: '양복 차림. "손으로 목을 졸렸소. 오른손. 한 시간이 안 됐소."' },
    { id: 'report', model: 'shunin-techou', at: [1.35, 3.42], y: 0.9, rot: 180, if: 'has:teigaku', name: '조서',
      look: '검사에게 올릴 조서. 끝줄 두 칸이 비어 있다.',
      lock: {
        id: 'report', log: '지문 가루로 스위치의 지문을 드러냈다. 드러난 지문은 아케치의 것이고, 평소 스위치를 만지는 사람은 아무도 없다.', type: 'choice', labels: ['가루에 드러난 지문', '평소 스위치를 만지는 사람'],
        slotOptions: [['아케치의 것', '내 것', '아케치와 내 것', '처음 보는 것'], ['안주인', '주인', '아무도']],
        answer: ['아케치의 것', '아무도'], maxTries: 3, button: '끝줄을 채운다',
        prompt: '주임: "스위치에 드러난 <b>지문</b>은 누구 것이오? 그리고 이 집에서 평소 그 스위치를 <b>만지는 사람</b>은?"<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
  ],
  solution: '아케치의 것, 아무도. 소용돌이 셋은 아케치의 소용돌이무늬이고 내 지문은 말굽무늬, 다른 손가락 자국은 그을음에 없다. 정액등이라 해 질 녘 켜서 아침까지 두고 스위치는 손대지 않았다.',
  hints: [
    '주임에게 진술하고, 고바야시에게 지문 가루를 빌려 전등에 써 보세요. 주임의 쪽지 끝줄이 시키는 일도 있습니다.',
    '가루에 드러난 소용돌이를 쪽지의 엄지 지장 둘과 맞대 보세요. 가게(방 3)에 돌아가 주인에게 쪽지를 보이면 받는 종이가 둘째 칸을 채웁니다. 조서는 그 종이가 있어야 나옵니다.',
    '가루에 드러난 소용돌이무늬를 쪽지의 엄지 지장 둘, 나의 지문 모양과 대 보세요. 다른 손가락 자국이 그을음에 있는지, 정액등은 해 질 녘 켜서 언제까지 두는지로 평소 스위치를 만지는 사람을 정하세요.',
  ],
  fragment: {
    title: '떼어 간 전등',
    text: '형사가 전등을 코드째 떼어 간다. 안방은 다시 가게 불빛만 받는다. 고바야시는 아케치 군의 지문이 범인의 것을 덮었다고 본다. 범인이 불을 끄고 나간 거라고. 아케치는 대꾸 없이 머리만 긁는다. 여닫이문 너머가 캄캄하다.',
  },
});
