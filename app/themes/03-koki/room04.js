// 〈봉인된 갱도〉 방 4: 갱내 사무소 — 번인·순사·반장·간호부의 기록으로 미네키치의 피붙이 넷이 두 살인 때 어디 있었는지 흑판에 채운다(선택형 5칸). 삿포로 전화를 받는다.
// 근거: design/puzzles/03-koki.md 「방 4」, design/themes/03-koki.md 「방 4」 배치표, 원작 1·2·3·4절.
// 검사: tools/puzzles/03-koki/room04.py
G.registerRoom('03-koki', 4, {
  title: '갱내 사무소',
  intro: '판자 사무소 대기실에 미네키치의 피붙이 넷이 순사의 감시를 받으며 앉아 있다. 계장은 마루야마와 후루이를 죽인 자가 그중에 있다고 본다.',
  cards: [
    { id: 'r4-time', title: '마루야마의 때', text: '마루야마 군　마지막 채취　11시 2분.\n11시 5분경　사무원, 마루야마 군의 시신 발견.', at: 'kakari' },
    { id: 'r4-banin', title: '11시 35분까지 밖', text: '그 뒤로 두 사람은, 순사 나리께서 11시 35분에 데리고 내려오실 때까지 한 번도 내려오지 않았습니다.', at: 'banin' },
    { id: 'r4-nlog', title: '구호실의 아버지', text: '10시 40분경　좌편반 미네키치 아버지, 다리가 풀려 주저앉아 수용. 반장 2명 따라옴.\n11시 10분경　좌편반 반장, 거적 1장 가져감. 이때 환자 겨우 일어섬.', at: 'nlog' },
    { id: 'r4-junsa', title: '순사 수첩', text: '어머니의 11시 25분까지의 소재는 본 사람 없음.\n11시 35분　사택에서 이와타로·오시나를 데리고 입갱. 11시 40분 사무소 도착.\n이후 4명은 대기실에서 본관과 반장 3명이 감시. 한 명도 방을 나가지 않음.', at: 'junsa' },
    { id: 'r4-furui', title: '12시 5분의 후루이', text: '12시 5분쯤 우리 탄차 행렬을 통과시킬 때, 발판에 올라서서 관 이음매를 들여다보고 있었습니다.', at: 'kogashira' },
    { id: 'r4-call', title: '13시 5분 전화', text: '13시 5분　갱외선\n삿포로 본사 서무계에서　아사카와 감독에게\n용건은 말하지 않음.', item: 'callnote' },
  ],
  place: '갱내 사무소',
  view: 'top',   // 칸막이로 대기실·심문실이 나뉜 곳이라 조감이 낫다
  size: [12.0, 8.0], height: 2.7, cut: 's',
  floor: '#6a5038', floorTile: 1.0, floorStyle: 'boards',
  wall: '#7a5434', skirting: 0x3a2818,
  mood: 'dusk',
  ambience: ['hum', 'drip'],
  // 대기실 x 0~4.5 · 심문실 x 4.5~9 (z 0~5), 전화실 x 9~12 z 0~2.5, 구호실 x 9~12 z 2.5~8, 복도 x 0~9 z 5~8
  partitions: [
    { from: [4.5, 0], to: [4.5, 5.0], gaps: [[1.9, 2.9]], color: '#7a5434' },
    { from: [0, 5.0], to: [9.0, 5.0], gaps: [[1.6, 2.6], [5.8, 6.8]], color: '#7a5434' },
    { from: [9.0, 0], to: [9.0, 8.0], gaps: [[0.9, 1.7], [5.8, 6.8]], color: '#7a5434' },
    { from: [9.0, 2.5], to: [12.0, 2.5], color: '#7a5434' },
  ],
  lights: [
    { at: [2.2, 2.5, 2.5], color: '#ffe9c4', power: 0.9, range: 5 },
    { at: [6.75, 2.5, 2.5], color: '#ffe9c4', power: 1.0, range: 5 },
    { at: [10.5, 2.5, 1.2], color: '#ffe9c4', power: 0.7, range: 3.5 },
    { at: [10.5, 2.5, 5.2], color: '#f4f4ee', power: 1.0, range: 5 },
    { at: [4.5, 2.5, 6.5], color: '#ffe9c4', power: 0.8, range: 5 },
  ],
  start: [2.2, 7.3],
  startItems: ['mylamp'],
  items: {
    mylamp: {
      name: '예비 안전등 ‘예비 3호’', model: 'wolf-lamp', opts: { num: '예비 3호', lit: true },
      look: '감시소 번인이 켜 준 울프 안전등.',
    },
    callnote: {
      name: '전화 받은 메모', model: 'denpyo',
      look: `<div class="paper">(쓰다 남은 전표 뒷면에 연필로)
13시 5분　갱외선
삿포로 본사 서무계에서　아사카와 감독에게
용건은 말하지 않음. 감독이 전화실에서 받음.</div><p>감독은 전화실 문을 닫고 몇 마디 하지 않고 끊었다.</p>`,
    },
  },
  props: [
    // ── 대기실: 피붙이 넷 ──
    { model: 'bench', at: [2.3, 0.4], rot: 0, deco: true },
    { model: 'bench', at: [0.4, 2.6], rot: 90, deco: true },
    { id: 'iwa', model: 'common:person', at: [1.3, 1.15], rot: 0, opts: { top: 'tshirt', topColor: '#5a4a3a', bottomColor: '#3a3128', skin: '#c99a76', hair: 'buzz', hairColor: '#1d1712', height: 1.8 }, name: '이와타로(오시나의 오빠)',
      look: '진흙투성이 갱부. 계장 쪽을 노려보며 굴처럼 입을 다물고, 겨우 한마디 했다고 한다. "곧장 갔어." — 누이를 안고 곧장 사택으로 갔다는 말이다.' },
    { id: 'shina', model: 'common:person', at: [2.7, 1.15], rot: 0, opts: { top: 'coat', topColor: '#d8cfc0', bottom: 'skirt', bottomColor: '#cfc6b6', hair: 'long', hairColor: '#1a1410', height: 1.52 }, name: '오시나',
      look: '잠옷 차림으로 판자벽에 기대어 헐떡인다. 무엇을 물어도 아침의 그 이야기를 한 치도 다르지 않게 되풀이할 뿐이다.' },
    { id: 'father', model: 'common:person', at: [1.15, 2.9], rot: 90, opts: { top: 'tshirt', topColor: '#6a5a48', bottomColor: '#3a3128', skin: '#c99a76', hair: 'buzz', hairColor: '#8a8580', height: 1.6 }, name: '미네키치의 아버지',
      look: '죽은 물고기 같은 눈으로 한곳만 본다. "그건, 반장님께, 물어보십시오."' },
    { id: 'mother', model: 'common:person', at: [1.15, 3.95], rot: 90, opts: { top: 'tshirt', topColor: '#5e5246', bottom: 'skirt', bottomColor: '#3e352c', skin: '#c99a76', hair: 'ponytail', hairColor: '#9a948c', height: 1.48 }, name: '미네키치의 어머니',
      look: '아들이 갇힌 뒤로 넋이 나갔다. 이따금 일그러진 얼굴로 웃는다. 아무것도 묻지 않기로 했다.' },
    { id: 'junsa', model: 'common:person', at: [3.9, 3.9], rot: -90, opts: { top: 'coat', topColor: '#1f2433', bottomColor: '#1f2433', hat: 'kepi', hatColor: '#1a1e2a', height: 1.7 }, name: '청원 순사',
      look: `<p>회사 요청으로 상주하는 순사가 수첩을 펼쳐 보인다.</p><div class="paper">(순사 수첩)
11시 25분　편반갱 입구에서 미네키치의 부모를 붙잡아 사무소로 동행.
　아버지는 구호실을 빠져나와 어머니와 함께 배회하고 있었음.
　어머니의 11시 25분까지의 소재는 본 사람 없음.
11시 35분　사택에서 이와타로·오시나를 데리고 입갱. 11시 40분 사무소 도착.
이후 4명은 대기실에서 본관과 반장 3명이 감시. 한 명도 방을 나가지 않음.</div>` },

    // ── 심문실 ──
    { model: 'office-desk', at: [6.75, 2.0], rot: 0, deco: true },
    { model: 'gata-chair', at: [6.75, 1.25], rot: 0, deco: true },
    { model: 'gata-chair', at: [6.75, 3.3], rot: 180, deco: true },
    { id: 'kakari', model: 'common:person', at: [8.2, 1.4], rot: -90, opts: { top: 'jacket', topColor: '#3a3a36', bottomColor: '#2e2d2a', height: 1.68 }, name: '갱내 계장',
      look: `<p>"생매장에 원한을 품을 사람은 피붙이뿐이야. 넷 중 누가 했는지만 가리면 되네."</p><div class="paper">(현장 기록의 사본)
마루야마 군　마지막 채취　11시 2분.
11시 5분경　사무원, 마루야마 군의 시신 발견.
11시 15분　후루이에게 관 재접속과 배기 감시를 명함.
12시 20분　아사카와 감독, 후루이의 시신 보고.</div>` },
    { id: 'board', model: 'alibi-board', at: [5.6, 0], rot: 0, name: '흑판(출탄 성적과 시간표)',
      look: '계장이 분필로 적다 만 시간표. ‘10시경 발화’ ‘10시 20분~10시 반 이와타로·오시나 출갱’ ‘10시 30분 도포 완료, 마루야마 기사 생존’ ‘마루야마 기사 ?’ ‘후루이 공수 ?’. 물음표 밑에 넷의 이름을 적을 자리가 비어 있다.',
      lock: {
        id: 'alibi', log: '흑판에 미네키치의 피붙이 넷이 두 살인 때 어디 있었는지 채웠다. 이와타로와 오시나는 갱 밖 사택에, 아버지는 구호실에 누워 있었고, 어머니는 마루야마 때에는 행방을 아는 이가 없지만 후루이 때에는 사무소에 있었다. 피붙이 누구에게도 두 살인을 다 할 수 있는 자리는 없었다.', type: 'choice', button: '흑판을 채운다', labels: ['이와타로·마루야마 때', '오시나·마루야마 때', '아버지·마루야마 때', '어머니·마루야마 때', '어머니·후루이 때'],
        options: ['갱 밖(사택)', '구호실', '사무소', '좌편반', '알 수 없음'],
        answer: ['갱 밖(사택)', '갱 밖(사택)', '구호실', '알 수 없음', '사무소'], maxTries: 3,
        cards: ['r4-time', 'r4-banin', 'r4-nlog', 'r4-junsa', 'r4-furui'],
        aha: '마루야마는 11시 2~5분. 남매는 갱 밖, 아버지는 구호실, 어머니는 행방 모름. 12시 5분 넘어 당한 후루이 때는 넷 다 대기실이었다.',
        prompt: '분필을 든다. <b>마루야마 기사가 당할 때</b> 이와타로·오시나·아버지·어머니는 각각 어디 있었나. 그리고 <b>후루이 공수가 당할 때</b> 어머니는 어디 있었나. 기록으로 정할 수 없으면 ‘알 수 없음’.',
      } },
    { id: 'clock', model: 'wall-clock', at: [7.2, 0], rot: 0, opts: { time: '13:00' }, name: '팔각 괘종시계', look: '오후 1시. 발화에서 세 시간이 지났다.' },
    { id: 'map', model: 'mine-map', at: [8.2, 0], rot: 0, name: '다키구치갱 갱내도',
      look: '좌편반의 막다른 끝에 ‘물 마시는 곳’, 그 바로 앞 마지막 갈래가 ‘7번’이다. 갱도는 바다 밑 반 마일까지 뻗었다.' },

    // ── 전화실 ──
    { id: 'phone1', model: 'magneto-phone', at: [10.0, 0], rot: 0, opts: { label: '갱외선' }, name: '갱외선 전화',
      look: '다테야마갱과 삿포로 본사로 이어지는 전화. 11시 50분쯤 감독이 여기서 다테야마갱의 기쿠치 기사를 불러 달라고 했다고 한다.',
      looks: [{ if: 'got_callnote', text: '13시 5분, 삿포로 본사 서무계에서 감독을 찾는 전화가 왔다. 감독은 몇 마디 하지 않고 끊었다.' }],
      actions: [{ label: '울리는 전화를 받는다', if: '!got_callnote', give: 'callnote', say: '삿포로 본사 서무계라며 아사카와 감독을 찾는다. 용건은 직접 말하겠다고 한다. 감독은 전화실 문을 닫고 짧게 통화한 뒤 다시 순시를 나갔다. 나는 전표 뒷면에 적어 두었다.' }] },
    { model: 'magneto-phone', at: [11.2, 0], rot: 0, opts: { label: '장거리' }, deco: true },
    { model: 'gata-chair', at: [10.6, 1.7], rot: 180, deco: true },

    // ── 구호실 ──
    { model: 'cot', at: [11.5, 3.6], rot: 0, deco: true },
    { model: 'cot', at: [11.5, 5.9], rot: 0, deco: true },
    { model: 'medicine-cabinet', at: [9.25, 4.2], rot: 90, deco: true },
    { id: 'nlog', model: 'nurse-log', at: [9.62, 4.2], y: 0.9, rot: 90, name: '구호실 일지',
      look: `<div class="paper"><b>구호실 일지</b>　4월　일
10시 40분경　좌편반 미네키치 아버지, 다리가 풀려 주저앉아 수용. 반장 2명 따라옴.
11시 10분경　좌편반 반장, 거적 1장 가져감. 이때 환자 겨우 일어섬.
정오　의사 입갱.</div><p>둘째 줄의 거적은 마루야마 기사의 시신에 덮을 것이었다.</p>` },
    { id: 'nurse', model: 'common:person', at: [10.3, 3.2], rot: 0, opts: { top: 'coat', topColor: '#e8e4d8', bottomColor: '#3a3a3a', height: 1.66 }, name: '간호부',
      look: '"영감님이 다리가 풀려서 반장 둘이 업고 왔지요. 반장이 거적을 가지러 왔을 때야 겨우 일어나기 시작했고요. 그다음 제가 약을 가지러 간 사이에 슬그머니 나가 버렸습니다."' },
    { model: 'stretcher', at: [10.2, 7.3], rot: 90, deco: true },
    { model: 'ampera', at: [11.3, 7.45], rot: 0, opts: { stack: true }, deco: true },

    // ── 복도와 기구 보관소 ──
    { model: 'drafting-table', at: [5.0, 7.2], rot: 0, deco: true },
    { id: 'kogashira', model: 'common:person', at: [4.2, 6.1], rot: 0, opts: { top: 'tshirt', topColor: '#4a4036', bottomColor: '#33302b', skin: '#c99a76', hat: 'cap', hatColor: '#2c2822', height: 1.7 }, name: '좌편반 반장',
      look: '점심을 먹다 불려 온 반장. "영감님은 철문 바르기가 끝나자마자 둘이서 업어다 구호실에 눕혔지요."<br><br>"후루이 씨요? 12시 5분쯤 우리 탄차 행렬을 통과시킬 때, 발판에 올라서서 관 이음매를 들여다보고 있었습니다. 그게 마지막이었지요."' },
    { id: 'banin', model: 'common:person', at: [3.3, 6.4], rot: 0, opts: { top: 'jacket', topColor: '#2f3340', bottomColor: '#2a2c33', hat: 'cap', hatColor: '#23252c', hairColor: '#8a8580', height: 1.6 }, name: '감시소 번인',
      look: '번인이 이와타로와 오시나를 두고 말한다. "10시 20분쯤부터 10시 반 사이에 케이지로 갱 밖에 나갔습니다. 그 뒤로 두 사람은, 순사 나리께서 11시 35분에 데리고 내려오실 때까지 한 번도 내려오지 않았습니다."' },
    { id: 'trowel', model: 'trowel', at: [8.55, 7.45], rot: 30, name: '기구 보관소의 흙손',
      look: '후루이가 철문 틈을 바른 흙손. 날에 마른 점토가 엉겨 붙었다. 감독이 순시를 나간 뒤 후루이는 이것을 여기 갖다 두러 왔고, 그사이 마루야마 기사가 당했다.' },
    { model: 'ampera', at: [8.4, 7.65], rot: 90, opts: { rolled: true }, deco: true },
  ],
  solution: '갱 밖(사택) / 갱 밖(사택) / 구호실 / 알 수 없음 / 사무소. 이와타로·오시나는 10시 20분~30분에 올라가 11시 35분까지 내려오지 않았다. 아버지는 10시 40분부터 11시 10분 거적을 가져갈 때까지 구호실에 누워 있었다. 어머니는 11시 25분까지 본 사람이 없지만, 그 뒤로는 넷 다 대기실에 갇혀 있었고 후루이는 12시 5분에도 살아 있었다. 같은 탄괴, 같은 까닭의 두 살인을 둘 다 할 수 있었던 피붙이는 없다.',
  hints: [
    '대기실의 순사, 심문실의 계장, 구호실의 일지와 간호부, 복도의 반장과 감시소 번인을 차례로 조사하세요. 마루야마 기사가 당한 때는 계장의 현장 기록에, 후루이 공수가 당한 때는 반장의 말과 계장의 메모에 있습니다.',
    '마루야마 기사는 11시 2분과 11시 5분 사이에 당했습니다. 그때 이와타로·오시나는 번인의 말로, 아버지는 구호실 일지로 정해집니다. 어머니는 순사 수첩을 보세요. 후루이 공수는 12시 5분과 12시 20분 사이에 당했고, 그때 넷은 어디 있었는지 순사 수첩이 말해 줍니다.',
    '마루야마와 후루이가 당한 시각 구간을 각각 잡고, 다섯 사람이 그 구간에 어디에 있었는지를 번인의 말, 구호실 일지, 순사 수첩에서 하나씩 확인하세요. 구간 내내 자리가 증명되는 사람과 증명되지 않는 사람을 가르면 됩니다. 둘 다 할 수 있었던 피붙이가 있는지도 보세요.',
  ],
  fragment: {
    title: '막다른 길',
    text: '분필 가루를 털며 계장이 흑판 앞에 섰다. "마루야마 군 때 행방이 없는 건 노파 하나다…" 순사가 벌떡 일어나 대기실로 가려 했다. 계장이 그 팔을 잡았다. 후루이 때 노파는 이 방에 있었다.<br><br>같은 탄괴, 같은 까닭이다. 범인은 하나인데, 그 하나가 넷 중에 없다. 남이 남을 위해 원한을 이어 회사 사람을 차례로 죽이는 연극 같은 미치광이가 요즘 갱부 중에 있을 리도 없다. 계장은 쇠문 같은 생각의 어둠 앞에서 입을 다물었다.<br><br>그때 젊은 갱부 하나가 유리문을 확 열고 뛰어 들어왔다. "물 마시는 곳에 등이 하나 굴러 있습니다. 불이 꺼진 채로요." 손대지 말고 기다리라고 하고, 계장은 나를 먼저 보냈다.',
  },
});
