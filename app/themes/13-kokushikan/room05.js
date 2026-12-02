// 〈흑사관〉 방 5: 갑옷 회랑 — 투구를 되돌려 기포의 빛과 눈높이로 키를 재고(5尺4寸), 갑옷의 연쇄 회전과 2시의 숨을 가린다(선택형 3칸).
// 근거: design/puzzles/13-kokushikan.md 「방 5」, design/themes/13-kokushikan.md 「방 5」(fig07: 서쪽 吊具足·동쪽 据具足), 원작 一-一·二-一·二-三·四-一.
// 수위: 갑옷 안은 비어 있다(易介는 검시로 내렸다). 목의 상처는 쓰지 않는다. 검사: tools/puzzles/13-kokushikan/room05.py
G.registerRoom('13-kokushikan', 5, {
  title: '갑옷 회랑',
  place: '具足 拱廊',
  intro: '2층 円廊에서 들어서는 짧은 列柱 회랑, 양쪽 벽가에 和式 갑옷이 늘어섰다. 가운데 萌黄 갑옷 속에서 易介가 숨진 채 발견되었다.',
  size: [7, 16], height: 4.5, view: 'top',
  floor: '#5a4028', floorTile: 0.6, floorStyle: 'boards', wall: '#c9bfae', walls: { n: '#d8d2c4' }, skirting: 0xb0553a,
  mood: 'lamp',
  ambience: ['wind'],
  lights: [{ at: [3.5, 3.2, 1.2], color: '#ffe0b0', power: 1.0, range: 5 }, { at: [3.5, 2.6, 14.5], color: '#ffb35c', power: 0.7, range: 5 }],
  start: [3.5, 15.0],
  startItems: ['heights'],
  partitions: [{ from: [0, 2.6], to: [7, 2.6], gaps: [[2.55, 4.45]], h: 2.8 }],
  items: {
    heights: {
      name: '熊城의 메모(관 안 사람들)', icon: '📝',
      look: `<div class="paper">경찰의가 잰 키(1尺 = 30.3 cm, 1寸 = 3.03 cm)
旗太郎 5尺6寸 · 伸子 5尺1寸 · 鎮子 5尺2寸 · セレナ 5尺0寸 · クリヴォフ 5尺7寸 · レヴェズ 6尺0寸 · 易介 4尺6寸 · 真斎 바퀴의자
押鐘津多子 5尺4寸 — 真斎 말로는 27일 이른 아침 東京으로 떠났다.
乙骨: 눈높이는 키보다 11 cm쯤 낮다.</div>`,
    },
  },
  props: [
    // ── 円廊과 문 ──
    { id: 'fresco1', model: 'rotunda-fresco', at: [2.0, 0], rot: 0, opts: { subject: 'annunciation' }, name: '「処女受胎」',
      look: '円廊 맞은편 드럼 벽의 프레스코. 성모가 두 팔을 벌리고 서 있다.' },
    { id: 'fresco2', model: 'rotunda-fresco', at: [5.0, 0], rot: 0, opts: { subject: 'calvary' }, name: '「カルバリ山の翌朝」',
      look: '빈 십자가가 선 언덕의 새벽.' },
    { id: 'door', model: 'rotunda-double-door', at: [3.5, 2.6], rot: 0, if: '!dopen', opts: { open: 'none' }, name: '円廊 쪽 양여닫이 문',
      look: '두 짝 다 닫혔다. 庄十郎: "아침엔 왼쪽 한 짝만 열려 있었습니다. 1시 조금 넘어 보니 닫혀 있더군요." 문이 닫힌 회랑은 이상하게 조용하다. 테라스 쪽 프랑스창 너머로 카리용이 또렷이 들린다.',
      actions: [{ label: '왼쪽 문짝을 연다', set: 'dopen', say: '왼쪽 문짝을 아침처럼 열었다. 円廊의 둥근 천장 소리가 쏟아져 들어와 뒤섞인다.' }] },
    { id: 'door2', model: 'rotunda-double-door', at: [3.5, 2.6], rot: 0, if: 'dopen', opts: { open: 'left' }, name: '円廊 쪽 문(왼쪽 열림)',
      look: '왼쪽 한 짝이 회랑 쪽으로 열려 있다. 문짝 손잡이가 회랑 서쪽 갑옷 열을 향한다.' },
    { model: 'six-petal-sconce', at: [2.2, 2.6], y: 1.9, rot: 0, opts: { bubble: false }, deco: true },
    { id: 'sconce', model: 'six-petal-sconce', at: [4.8, 2.6], y: 1.9, rot: 0, state: { beam: 'restored' }, name: '六弁形 壁燈(동쪽)',
      look: '평면 弁과 볼록 弁이 번갈아 붙은 무광 유리 등. 평면 弁 하나에 기포가 있어, 볼록 弁이 모은 천장 샹들리에 빛을 가는 줄기로 서쪽 열 둘째 갑옷 쪽에 쏜다.',
      looks: [{ if: 'restored', text: '되돌린 투구의 前立 별이 빛줄기를 받아 문 쪽으로 튕긴다. 반사광이 닿는 높이에서 円廊 건너를 보면 어떻게 보일까.' }],
      actions: [
        { label: '눈높이 1.40 m에서 円廊 건너를 본다', if: 'restored', say: '반사광이 이마 위로 지나간다. 프레스코 둘은 따로 보인다.' },
        { label: '눈높이 1.52 m에서 본다', if: 'restored', say: '반사광이 눈에 꽂히자 두 그림이 겹쳤다. 두 팔 벌린 성모가 빈 십자가에 못 박힌 듯 — 성모 磔刑. 밤길에 이걸 본 사람은 걸음이 굳었으리라.' },
        { label: '내 눈높이 1.62 m에서 본다', if: 'restored', say: '반사광이 턱 아래로 지나간다. 그림은 따로 보인다.' },
        { label: '발돋움해 1.75 m에서 본다', if: 'restored', say: '빛줄기가 보이지도 않는다.' },
      ] },

    // ── 서쪽 吊具足 7기 ──
    { model: 'hanging-armor', at: [0.8, 4.0], y: 0.35, rot: 90, opts: { kind: 'hi', turn: -0.3 }, deco: true },
    { id: 'nameshi', model: 'hanging-armor', at: [0.8, 5.6], y: 0.35, rot: 90, if: '!restored', opts: { kind: 'nameshi', kabuto: 'kuroge', turn: 0.3 }, name: '서쪽 둘째 鞣革胴 갑옷',
      look: '가죽 몸통 갑옷에 黒毛三枚鹿角立 투구. 그런데 투구 뒤 錣의 끈이 진홍(緋)이다 — 가죽 갑옷과 짝이 아니다.',
      actions: [{ label: '동쪽 첫째와 투구를 맞바꿔 되돌린다', set: 'restored', say: '두 투구를 맞바꿨다. 緋 끈 투구는 緋縅 갑옷에, 별 前立의 獅子噛 투구는 가죽 갑옷에. 동쪽 등의 빛줄기가 별에 닿아 반짝 튀었다.' }] },
    { id: 'nameshi2', model: 'hanging-armor', at: [0.8, 5.6], y: 0.35, rot: 90, if: 'restored', opts: { kind: 'nameshi', kabuto: 'shishigami', turn: 0.3 }, name: '서쪽 둘째(되돌림)',
      look: '獅子噛台星前立脇細鍬 투구. 前立의 금 별이 동쪽 등의 빛줄기를 받아 문 쪽으로 튕긴다. 어젯밤 누군가 이 별을 치웠다.' },
    { model: 'hanging-armor', at: [0.8, 7.2], y: 0.35, rot: 90, opts: { kind: 'hi', turn: -0.3 }, deco: true },
    { id: 'moegi', model: 'hanging-armor', at: [0.8, 8.8], y: 0.35, rot: 90, opts: { kind: 'moegi', kabuto: 'kuwagata5', turn: 0.5 }, name: '가운데 萌黄匂 갑옷',
      look: '鍬形五枚立 투구, 등에 "南無日輪摩利支天" 母衣. 안은 비었다(易介는 검시로 내렸다). 갑옷이 옆으로 입혀져 母衣 쪽으로 비스듬히 돌았다. 좌우 갑옷들이 하나 걸러 같은 쪽으로 기울었다. 투구 턱끈 매듭이 작법에서 벗어났다 — 갑옷에 밝은 易介가 제 손으로 맨 것이 아니다. 乙骨: "1시 반 전에 숨졌소. 죽은 뒤 가슴에 고인 피가 폐를 눌러 남은 공기를 밀어낼 수 있소."',
      actions: [{ label: '가운데 갑옷을 母衣 쪽으로 밀어 돌린다', if: 'dopen', unset: 'dopen', set: 'domino',
        say: '갑옷이 돌자 소매판이 옆 갑옷을 밀고, 그것이 또 옆을 — 하나 걸러 도미노처럼. 마지막 소매가 열린 문짝 손잡이를 쳐서 문이 닫혔다. 회랑이 갑자기 조용해지고 테라스 쪽 카리용이 맑게 들린다.' }] },
    { model: 'hanging-armor', at: [0.8, 10.4], y: 0.35, rot: 90, opts: { kind: 'hi', turn: 0.3 }, deco: true },
    { model: 'hanging-armor', at: [0.8, 12.0], y: 0.35, rot: 90, opts: { kind: 'nameshi', turn: -0.3 }, deco: true },
    { model: 'hanging-armor', at: [0.8, 13.6], y: 0.35, rot: 90, opts: { kind: 'hi', turn: 0.3 }, deco: true },

    // ── 동쪽 据具足 6기 ──
    { id: 'hi', model: 'seated-armor', at: [6.2, 4.4], rot: -90, if: '!restored', opts: { kind: 'hi', kabuto: 'shishigami' }, name: '동쪽 첫째 緋縅錣 갑옷',
      look: '진홍 끈의 갑옷이 鎧櫃 위에 앉았다. 투구는 별 前立의 獅子噛 — 그런데 錣 끈이 가죽 빛이다. 짝이 바뀌었다.' },
    { model: 'seated-armor', at: [6.2, 4.4], rot: -90, if: 'restored', opts: { kind: 'hi', kabuto: 'kuroge' }, deco: true },
    ...[6.2, 8.0, 9.8, 11.6, 13.4].map((z, i) => ({ model: 'seated-armor', at: [6.2, z], rot: -90, opts: { kind: i % 2 ? 'hi' : 'nameshi', kabuto: 'kuwagata5' }, deco: true })),
    ...[6.0, 10.0, 14.0].map((z) => ({ model: 'arcade-column-bay', at: [3.5, z], rot: 0, solid: false, deco: true })),

    // ── 남쪽 끝 ──
    { id: 'shojuro', model: 'common:person', at: [2.4, 15.2], rot: 30,
      opts: { top: 'jacket', topColor: '#2a2a2e', bottom: 'pants', bottomColor: '#2a2a2e', hair: 'short', hairColor: '#2a2420', height: 1.64 },
      name: '召使 古賀庄十郎',
      look: '"1시 5분쯤 갑옷 사이에서 易介를 봤습니다. 열이 펄펄, 손이 불덩이였어요. 저는 그 뒤로 2시 10분까지 이 남쪽 끝에 서 있었는데 문 쪽으로 간 사람은 없습니다. 2시에 萌黄 갑옷 속에서 쉬익 하는 숨소리, 2시 10분에 손을 잡으니 얼음 같았습니다."' },
    { id: 'hazekura', model: 'common:person', at: [4.8, 15.0], rot: -30,
      opts: { top: 'coat', topColor: '#3a3634', bottom: 'pants', bottomColor: '#2e2b2a', hat: 'bowler', hatColor: '#2a2624', glasses: true, height: 1.70 },
      name: '支倉 검사',
      look: '"투구를 바꾼 놈, 문을 닫은 놈, 2시의 숨. 셋 다 설명해 보게."',
      lock: {
        id: 'arcade', log: '투구를 되돌려 눈높이로 키를 재고 회랑의 갑옷을 살폈다. 투구를 바꾼 사람은 떠났다던 押鐘津多子이고, 円廊 쪽 문은 갑옷의 연쇄 회전이 닫았다. 2시에 들린 숨은 죽은 뒤 밀려 나온 숨이다.', type: 'choice', labels: ['투구를 바꾼 사람', '円廊 쪽 문을 닫은 것', '2시에 들린 숨'], button: '수첩에 적는다',
        slotOptions: [['押鐘津多子', '伸子', '鎮子', '旗太郎', 'クリヴォフ', '易介'], ['갑옷의 연쇄 회전', '바람', '易介', '누군가의 손'], ['죽은 뒤 밀려 나온 숨', '살아 있던 易介의 숨', '갑옷 속 다른 사람', '바람 소리']],
        answer: ['押鐘津多子', '갑옷의 연쇄 회전', '죽은 뒤 밀려 나온 숨'], maxTries: 3,
        prompt: '어젯밤 <b>투구를 바꾼 사람</b>, 오늘 1시 넘어 <b>문을 닫은 것</b>, 그리고 2시에 庄十郎이 들은 <b>숨</b>.',
      } },
  ],
  solution: '押鐘津多子 / 갑옷의 연쇄 회전 / 죽은 뒤 밀려 나온 숨. 1.52 + 0.11 = 1.63 m ≈ 5尺4寸, 떠났다던 津多子의 키입니다. 庄十郎이 지키는 동안 문 쪽에 간 사람은 없었고 가운데 갑옷이 돌며 소매가 차례로 밀어 문을 닫았습니다. 易介는 1시 반 전에 숨졌고 2시의 숨은 가슴 속 피에 밀린 공기입니다.',
  hints: [
    '투구 뒤 錣 끈의 빛깔로 바뀐 두 갑옷을 찾아 되돌리고, 동쪽 등의 빛줄기를 보세요. 熊城의 메모와 庄十郎·乙骨의 말도 함께.',
    '되돌린 뒤 눈높이를 바꿔 円廊 건너를 보면 한 높이에서만 그림이 겹칩니다. 메모대로 눈높이에 11 cm를 더해 尺寸으로 바꾸세요. 문은 아침처럼 왼쪽을 열고 가운데 갑옷을 돌려 보세요.',
    '錣 끈의 빛깔로 투구가 바뀐 갑옷을 되돌리고, 눈높이에 11 cm를 더해 尺寸으로 바꾼 값에 맞는 사람을 찾으세요. 문은 庄十郎이 지키는 동안 사람이 간 일이 없었다는 점과 가운데 갑옷의 움직임으로, 2시의 숨은 易介가 숨진 시각과 가슴 속 공기로 정하면 됩니다.',
  ],
  fragment: {
    title: '여섯째 사람',
    text: '떠났다던 押鐘津多子는 관을 나가지 않았다. 어젯밤 이 회랑을 지나 어딘가로 가다, 성모 磔刑의 환영이 무서워 투구를 바꾼 사람이 있다.<br><br>2시 반, 머리 위 종루의 카리용이 한 옥타브 높은 소리를 끝으로 멎었다. 계단을 뛰어오르니 伸子가 건반 앞에 쓰러져 단도를 쥐고 있었다.',
  },
});
