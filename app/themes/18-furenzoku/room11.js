// 〈불연속〉 방 11: 鉱泉宿 — 帳場·離れ·탕과 계류 쪽 間道(8월 4일 낮) — 베껴 온 8월 시각표로 버스 알리바이 셋을 가리고, 間道 왕복 시간과 혼자였던 사람으로 秋子 사건의 길을 말한다(선택 4칸, 결론 → 방 12).
// 근거: design/puzzles/18-furenzoku.md 「방 11」, design/themes/18-furenzoku.md 「방 11」·0절 수위, 원작 九·十八(鉱泉宿, 離れ, 창 아래 계류), 十九(「アリバイくらべ」, 丹後 12:20, 「燃料節約で、とてもぬるい湯」), 二十一(神山이 離れ 창에서 계류로 나가 시간을 잼). 검사: tools/puzzles/18-furenzoku/room11.py
// 되돌아가기: 결론 자물쇠는 방 0에서 베낀 timetable 이 있어야 나온다(5장 ← 1장). 8月一日改正과 진술 내용은 게임 설정(원작 시각표 삽화를 보지 못함).
// 공간 압축: 帳場·離れ·탕을 한 채로 붙이고 동쪽에 계류와 間道 들머리를 둔 10.5×7.3 조감. 滝壺는 만들지 않는다(수위: 빈 수면도 생략).
// 번역: 三宅木兵衛(木ベエ)는 화면에서 '미야케'로 통일했다(방 1·9·10과 같은 이름).
G.registerRoom('18-furenzoku', 11, {
  title: '광천 여관',
  place: '광천 여관',
  intro: '마을 반대편 골짜기의 낡은 광천 여관. 어제 아침 나는 이 별채에서 원고를 썼고, 아야카는 미지근한 흰 탕에 있었다.',
  view: 'top',
  size: [11.2, 7.28], height: 2.4, cut: 's',
  floor: '#7a6a52', floorStyle: 'boards', floorTile: 0.45, wall: '#b39874', skirting: 0x5a4232,
  partitions: [
    { from: [3.64, 0], to: [3.64, 2.73], full: true },
    { from: [0, 2.73], to: [7.28, 2.73], gaps: [[1.2, 2.2], [4.6, 5.6]], full: true, head: 1.9 },
    { from: [0, 3.64], to: [3.64, 3.64], gaps: [[1.4, 2.4]], full: true, head: 1.9 },
    { from: [3.64, 3.64], to: [3.64, 7.28], full: true },
    { from: [7.28, 0], to: [7.28, 7.28], gaps: [[5.2, 6.4]], full: true, head: 1.9 },
  ],
  mood: 'day',
  ambience: ['drip', 'insects'],
  lights: [{ at: [5.0, 2.2, 3.2], color: '#fff2dc', power: 0.8, range: 7 }],
  start: [5.4, 3.2],
  items: {
    'alibi-list': {
      name: '경부의 진술 목록', icon: '📋',
      look: `<div class="paper">8월 3일(일)  우쓰기 아키코  사망 10시 반~11시경  미와산 폭포 웅덩이
  9시 반~10시 조리 차림으로 식당에서 나감. 폭포 웅덩이 → N무라 정류장 걸어서 1시간 넘게.
단고  “10시 40분 F마치행을 탔다” / 마을 사람: “단고 씨가 탄 건 12시 20분 차”
미야케  “8시 40분 첫차로 N마치에. 9시 전에 마을을 떴다”
모로이  “10시 40분 N마치행(둘째 편)” / 차장: “탔소. N마치 도착 뒤 약국에”</div>"우리 시각표는 지난달 것이라 못 믿소. N무라 정류장 판의 여름 시각표를 베껴 오시오."`,
    },
  },
  props: [
    { id: 'shelf', model: 'medicine-shelf', at: [0, 1.365], rot: 90, name: '계산대의 약 선반', look: '판지 상자의 옛 약들. ‘칼모틴’ 자리는 비었다. 주인: "뭐든 백 배니까요."' },
    { id: 'hanare', model: 'hanare-window', at: [7.28, 1.365], rot: -90, opts: { open: true }, name: '별채의 창', look: '창턱 0.7 m. 창 밖이 곧 길이고 그 아래가 계류다. 넘어 나가면 아무 눈에도 띄지 않고 계류로 내려간다.' },
    { id: 'desk', model: 'low-desk', at: [6.6, 1.365], rot: -90, name: '앉은뱅이책상', look: '어제 내가 쓰던 원고지. 9시 40분부터 11시까지 여기 혼자 있었다. 나를 본 사람은 없다.' },
    { model: 'fishing-rod', at: [4.1, 0.4], rot: 90, deco: true },
    ...[4.1, 5.0, 5.9, 6.8].map((x) => ({ model: 'tatami-mat', at: [x, 1.365], rot: 0, solid: false, deco: true })),
    { id: 'yubune', model: 'kosen-yubune', at: [1.82, 5.46], rot: 0, opts: { steam: true }, name: '광천 탕', look: '주인 말로는 “연료를 아끼느라 아주 미지근한 물”. 흰 탁수. 씻는 곳 끝 쪽문이 계류 쪽 뒤뜰로 난다.' },
    { id: 'kando', model: 'kando-path', at: [9.15, 3.3], rot: 0, solid: false, name: '계류와 샛길 들머리', look: '디딤돌을 건너 숲으로 드는 폭 한 자의 소로. 미와 신사 옆을 지나 폭포 웅덩이 위로도 이어진다.' },
    { model: 'kumazasa-thicket', at: [10.2, 6.6], rot: 20, deco: true },
    { id: 'master', model: 'common:person', at: [1.8, 1.5], rot: 0, solid: false,
      opts: { top: 'coat', topColor: '#4a4a44', bottom: 'pants', bottomColor: '#3a3a34', hair: 'short', hairColor: '#151312', glasses: true, height: 1.66 },
      name: '광천 여관 주인', look: '마흔 남짓의 창백한 얼굴.',
      actions: [{ label: '어제 아침을 묻는다', say: '"야시로 씨는 9시 40분부터 11시까지 별채에 혼자 계셨지요. 아야카 씨는 10시 20분부터 30분 가까이 탕에 혼자. 나는 계산대에서 마을 사람들과 내내 바둑이었소."' }] },
    { id: 'kamiyama', model: 'common:person', at: [8.0, 6.7], rot: -90, solid: false,
      opts: { top: 'jacket', topColor: '#6b5a44', bottom: 'pants', bottomColor: '#5a4c3a', hair: 'short', hairColor: '#151312', hat: 'hunting', hatColor: '#5a4c3a', height: 1.8 },
      name: '가미야마 도요', look: 'Movado를 들여다보며 계류에서 올라온다.',
      actions: [{ label: '무엇을 쟀느냐고 묻는다', say: '"별채 창으로 나가 계류를 타고 샛길로 폭포 웅덩이 벼랑 위까지, 그리고 되돌아오기. 왕복 24분이오. 탕 쪽문으로 나가도 같소."' }] },
    { id: 'k1', model: 'common:person', at: [5.6, 3.2], rot: -42, solid: false, if: '!has:timetable',
      opts: { top: 'coat', topColor: '#3a3632', bottom: 'pants', bottomColor: '#2e2b28', hair: 'short', hairColor: '#7a7570', hat: 'bowler', hatColor: '#2a2724', height: 1.66 },
      name: '히라노 경부', look: '"아키코 씨는 핸드백을 든 채, 조리를 신은 채였소. 비가 벼랑 위 발자국을 다 지웠지."',
      actions: [{ label: '진술 목록을 받는다', if: '!got_alibi-list', give: 'alibi-list', say: '"버스로 마을을 떴다는 사람이 셋이오. 우리 시각표는 지난달 것이라 못 믿소. N무라 정류장 판의 여름 시각표를 베껴 와 주시오."' }] },
    { id: 'k2', model: 'common:person', at: [5.6, 3.2], rot: -42, solid: false, if: 'has:timetable',
      opts: { top: 'coat', topColor: '#3a3632', bottom: 'pants', bottomColor: '#2e2b28', hair: 'short', hairColor: '#7a7570', hat: 'bowler', hatColor: '#2a2724', height: 1.66 },
      name: '히라노 경부', look: '베껴 온 시각표를 진술 목록 옆에 펼친다.',
      lock: {
        id: 'ch5b', log: '10시 40분 차는 단고가 말한 방향과 반대다. 미야케의 첫차는 7월 표에만 있다. 모로이는 차장이 봤다. 샛길 왕복 24분보다 오래 혼자 있던 사람은 나와 아야카였다.', type: 'choice', labels: ['단고의 버스 알리바이', '미야케의 버스 알리바이', '모로이의 버스 알리바이', '샛길로 폭포 웅덩이에 다녀올 수 있던 사람'],
        slotOptions: [['선다', '무너진다'], ['선다', '무너진다'], ['선다', '무너진다'], ['나와 아야카', '나뿐', '여관 주인', '아무도']],
        answer: ['무너진다', '무너진다', '선다', '나와 아야카'], maxTries: 3, button: '경부에게 말한다',
        prompt: '경부가 시간표를 폈다. “단고와 미야케와 모로이의 버스 얘기는 각각 맞소? 열 시 반부터 열한 시 사이, 여관에서 샛길로 폭포 웅덩이를 다녀올 수 있던 이는?”',
      } },
  ],
  solution: '무너진다, 무너진다, 선다, 나와 아야카. 10시 40분은 N마치행이라 단고의 말은 틀렸고 그는 12시 20분 차를 탔다. 8월부터 첫차는 9시 20분이니 미야케의 8시 40분은 없는 차다. 모로이는 10시 40분 N마치행에 탔다(차장). 나는 80분, 아야카는 30분 혼자였고 샛길 왕복은 24분.',
  hints: [
    '경부에게 진술 목록을 받아 N무라 정류장(방 0)의 시각표판을 베껴 오세요. 여관 주인과 가미야마에게도 물어보세요.',
    'N무라에 10시 40분에 서는 F마치행이 있나요. 8월 3일에 8시 40분 차가 있었나요. 샛길 왕복 24분 동안 혼자였던 사람은 누구인가요.',
    'N무라에서 10:40에 떠나는 것은 N마치행이고, F마치행은 10:50·12:20에 섭니다. 단고의 말은 틀렸고 마을 사람 말대로 12:20 차입니다. 8월 1일부터 첫차는 9:20이라 미야케가 말한 8:40 차는 없습니다. 모로이의 10:40 N마치행은 둘째 편이 맞고 차장도 봤습니다. 여관 주인 말로 나는 9:40~11:00, 아야카는 10:20부터 30분 가까이 혼자였고, 가미야마가 잰 샛길 왕복은 24분입니다.',
  ],
  fragment: {
    brief: '버스 방향과 바뀐 첫차 시각을 대조하니 셋의 말이 갈렸다. 가즈마 부부 방에는 날짜를 적은 쪽지가 남았다. 그날 방 안에서 무슨 일이 있었을까?',
    title: '숙명의 날',
    text: '버스는 아무도 가려 주지 않았다. 그날 저녁 잠가 둔 가즈마 부부 방 책상 위에 쪽지 한 장이 놓여 있었다. ‘8월 9일, 숙명의 날’. 오카지의 1주기다. 고세는 물증을 찾겠다며 도쿄로 떠났다. 8월 8일 밤엔 홀 가운데 기둥에 같은 글씨의 벽보가 붙었다. 그리고 9일 새벽 4시, 가즈마 부부의 방에서 비명이 터졌다. 문은 안에서 잠겨 있었고, 경찰은 사다리를 걸고 창을 깼다.',
  },
});
