// 〈등대의 귀신〉 방 2: 나선계단 — 계단 밑·중간·꼭대기에서 나뉘어 나오는 風間과 三田村의 증언을 모아 그날 밤 소리의 차례를 맞춘다(선택형 5칸, 같은 것 두 번 불가). 촛불로 계단을 밝히고, 分銅筒 점검구를 열어 바닥에 떨어진 추를 본다.
// 근거: design/puzzles/10-toudaiki.md 「방 2」, design/themes/10-toudaiki.md 「방 2」 배치표, 원작 2절.
// 검사: tools/puzzles/10-toudaiki/room02.py
// 탑 안은 둥글어서, 걸을 수 있는 곳(입구 안쪽 북쪽 부채꼴)을 보이지 않는 낮은 칸막이로 둘렀다. 오르는 것은 행동으로 하고, 층이 바뀌면 벽·원통 소품을 그 층의 것으로 바꾼다.
(() => {
  const CX = 2.2, CZ = 2.2, rd = Math.PI / 180;
  const P = (r, a) => [CX + r * Math.sin(a * rd), CZ - r * Math.cos(a * rd)];
  const q = (v) => Math.round(v * 100) / 100;
  // 점들을 축과 나란한 계단 선분으로 잇는다(보이지 않는 낮은 칸막이)
  const stair = (pts) => {
    const out = [];
    for (let i = 0; i + 1 < pts.length; i++) {
      const [x1, z1] = pts[i].map(q), [x2, z2] = pts[i + 1].map(q);
      if (x1 !== x2) out.push({ from: [x1, z1], to: [x2, z1], h: 0.001 });
      if (z1 !== z2) out.push({ from: [x2, z1], to: [x2, z2], h: 0.001 });
    }
    return out;
  };
  const arc = (r, a0, a1, step) => { const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / step)); return Array.from({ length: n + 1 }, (_, i) => P(r, a0 + (a1 - a0) * i / n)); };
  const ray = (a, r0, r1, step) => { const n = Math.max(1, Math.ceil(Math.abs(r1 - r0) / step)); return Array.from({ length: n + 1 }, (_, i) => P(r0 + (r1 - r0) * i / n, a)); };
  const walls = [...stair(arc(1.55, -70, 25, 5)), ...stair(ray(-70, 0.38, 1.55, 0.12)), ...stair(ray(25, 0.38, 1.55, 0.12))];

  const KAZAMA = { top: 'tshirt', topColor: '#dcd8cc', bottomColor: '#1f2633', hat: 'kepi', hatColor: '#1f2633', hairColor: '#cfcac2', height: 1.68 };
  const MITA = { top: 'jacket', topColor: '#3a3d44', bottomColor: '#2c2e33', hat: 'cap', hatColor: '#26282d', hairColor: '#1d1a17', glasses: true, height: 1.66 };
  const AZU = { top: 'coat', topColor: '#3b3a36', bottomColor: '#2a2a28', hat: 'hunting', hatColor: '#4a4238', hairColor: '#2a2420', glasses: true, height: 1.72 };

  G.registerRoom('10-toudaiki', 2, {
    title: '나선계단',
    intro: '탑 문이 닫히자 바깥 소리가 뚝 끊겼다. 등실까지 150단, 손촛대 하나로 나선계단을 오르는 동안 가자마가 자초지종을 말한다.',
    place: '나선계단',
    view: 'top',   // 원통을 감아 오르는 계단이라 조감이 낫다
    size: [4.4, 4.4], height: 3.0, cut: 'n',
    floor: '#2a2826', floorTile: 1.0, wall: '#1b1d22', skirting: 0x141518,
    mood: 'lamp',
    ambience: ['clock'],
    lights: [
      { at: [2.0, 2.4, 1.6], color: '#ffd27a', power: 1.0, range: 4.5, if: '!lit' },   // QA 11/27: 조감에서 화면이 거의 검어(평균 밝기 7/255) 계단과 사람이 보이게 올림
      { at: [2.0, 1.7, 1.3], color: '#ffd27a', power: 1.1, range: 4, if: 'lit' },
      { at: [2.2, 1.8, 0.5], color: '#9fb0c0', power: 0.25, range: 2.5, if: 'mid&!top' },
    ],
    start: [2.0, 1.3],
    startItems: [],
    partitions: walls,
    items: {
      candle: {
        name: '손촛대', model: 'hand-candle', opts: { lit: true },
        look: '흰 양초가 반쯤 남았다. 탑 안의 찬 바람에 불꽃이 기울 때마다, 벽에 내 그림자가 크게 흔들린다.',
      },
    },
    props: [
      // ── 탑 안(층마다 바뀐다) ──
      { model: 'tower-wall', at: [CX, CZ], rot: 0, opts: { level: 0 }, if: '!mid', solid: false, deco: true },
      { model: 'tower-wall', at: [CX, CZ], rot: 0, opts: { level: 5 }, if: 'mid&!top', solid: false, deco: true },
      { model: 'tower-wall', at: [CX, CZ], rot: 0, opts: { level: 9, top: false }, if: 'top', solid: false, deco: true },
      { model: 'spiral-stair', at: [CX, CZ], rot: 0, state: { blood: 'top' }, solid: false, deco: true },
      { model: 'weight-tube', at: [CX, CZ], rot: 0, if: 'mid', deco: true },
      { id: 'tube', model: 'weight-tube', at: [CX, CZ], rot: 0, opts: { base: true, weight: true }, state: { open: 'hatch' }, if: '!mid', name: '추 원통의 점검구',
        look: '탑 한가운데를 꼭대기까지 꿰뚫는 리벳 강판 원통의 밑동. 렌즈를 돌리는 추가 이 안을 천천히 내려온다고 한다. 입구 쪽에 작은 쇠문 ‘추 원통 점검구’.',
        looks: [
          { if: '!hatch', text: '가자마가 말한다. "땅울림은 이 밑에서 났습니다."' },
          { if: 'hatch', text: '촛불을 들이밀자 원통 바닥의 완충 모래에 맷돌 같은 주철 원반이 비스듬히 박혀 있다. 윗면에 체신성 표장. 손잡이에 타르 먹인 로프 토막이 늘어져 있고 끝이 벌어져 있다. 가자마: "어제 오후에 꼭대기까지 감아올린 추입니다. 하루에 한 번 감습니다. 그게 여기까지 떨어져 있다니…" 아즈마야 소장이 모래를 한 줌 쥐었다 놓는다. "아까 그 땅울림이 이거로군."' },
        ],
        actions: [{ label: '점검구를 열어 본다', if: '!hatch&has:candle', set: 'hatch', say: '빗장을 풀고 쇠문을 당기자 안에서 찬 쇠 냄새와 모래 냄새가 올라왔다.' }] },

      // ── 계단 밑 ──
      { id: 'kazama0', model: 'common:person', at: [1.42, 1.42], rot: 135, solid: false, opts: KAZAMA, if: '!mid', name: '가자마',
        look: '노인은 문에 등을 기댄 채 목소리를 낮춘다. "저는 태어나서 처음으로 유령을 보았습니다." 촛불 빛에 수염 끝이 떨린다. "올라가면서 처음부터 말씀드리지요. 위는… 보시면 압니다."',
        looks: [{ if: '!lit', text: '계단실은 캄캄하다. 촛불을 앞으로 내밀어 발밑을 밝혀야 오를 수 있겠다.' }, { if: '!lit&!has:candle', text: ' 그런데 내 손엔 촛불이 없다. 등대 구내에서 흙바닥의 성냥갑을 주워 가자마의 손촛대에 불을 붙여 왔어야 했다.' }],
        actions: [{ label: '가자마를 따라 오른다', if: 'lit', set: 'mid', say: '주철 디딤판이 발밑에서 깡, 깡 울린다. 목소리가 높은 탑 안에 부딪혀 웅얼거리는 메아리가 뒤를 따라온다. 50단쯤 올랐을 때 가자마가 걸음을 늦추며 입을 열었다.' }],
        use: { candle: { set: 'lit', say: '촛불을 가자마의 발밑으로 내밀었다. 첫 디딤판의 미끄럼막이 무늬가 번들거리며 떠오른다. 그 위는 어둠 속으로 감겨 올라간다.' } } },
      { id: 'mita0', model: 'common:person', at: [2.5, 1.09], rot: 180, solid: false, opts: MITA, if: '!mid', name: '미타무라',
        look: '무전 기사가 계단 밑에서 꼭대기 쪽 어둠을 올려다본다. "저는 그 땅울림에 놀라 무전실을 뛰쳐나왔습니다. 관사에서 뛰어나오던 가자마 씨와 마주쳤고, 이 입구까지 왔을 때 꼭대기 쪽에서 가느다란 신음 소리가 들렸어요. 바람 소리가 아니라 분명히 사람 목소리였습니다."' },
      { id: 'azu0', model: 'common:person', at: [1.51, 1.85], rot: 90, solid: false, opts: AZU, if: '!mid', name: '아즈마야 소장',
        look: '"사람이 다치면 그 소리가 날 수도 있지." 소장은 원통에 손을 대 본다. "속이 빈 쇠통이로군. 추가 다니는 길이야."' },

      // ── 중간쯤(5층) ──
      { id: 'kazama1', model: 'common:person', at: [1.42, 1.42], rot: 135, solid: false, opts: KAZAMA, if: 'mid&!top', name: '가자마(50단쯤)',
        look: '작은 창으로 해무가 잿빛으로 비친다. 가자마가 숨을 고르며 말한다. "저는 비번이라 선잠이 들어 있었는데, 지붕 쪽에서 유리 깨지는 큰 소리가 나서 눈을 떴습니다. 거의 동시에, 아니 바로 뒤에 기계가 부서지는 듯한 쇳소리가… 현관으로 뛰어나가 올려다보니 등실이 캄캄했습니다. 도모다 군! 하고 두 번 불렀지요. 대답 대신 탑 밑동에서 쿵, 하는 큰 땅울림이 났습니다. 그래서 뛰쳐나간 겁니다."',
        actions: [
          { label: '꼭대기까지 오른다', if: 'mid&!top', set: 'top', say: '계단이 좁아지고 벽이 얇아진다. 위에서 찬 바람이 내려오고, 무언가 쉿쉿 새는 소리가 들린다. 마지막 바퀴에 접어들었을 때 발밑이 미끈거렸다.' },
          { label: '계단 밑으로 돌아간다', if: 'mid&!top', unset: 'mid', say: '촛불을 가리고 입구까지 내려왔다. 미타무라에게 그때 들은 소리를 물어보자.' },
        ] },
      { model: 'common:person', at: [2.5, 1.09], rot: 180, solid: false, opts: MITA, if: 'mid&!top', deco: true },
      { model: 'common:person', at: [1.51, 1.85], rot: 90, solid: false, opts: AZU, if: 'mid&!top', deco: true },

      // ── 꼭대기(10층) ──
      { id: 'kazama2', model: 'common:person', at: [1.42, 1.42], rot: 135, solid: false, opts: KAZAMA, if: 'top', name: '가자마(꼭대기)',
        look: '디딤판에 검붉은 피가 고여, 챌판을 타고 한 칸씩 아래로 뚝, 뚝 떨어진다. 바로 위가 등실이다. 가자마는 그 위를 보지 않으려 한다. "제가 등실에 들어섰을 때… 깨진 창 밖 회랑에, 큰 삶은 문어 같은 것이 있었습니다. 물에 젖어 끈적끈적한, 빨갛고 흐물흐물한 것이요. 그것이 난간을 넘어 바다 쪽으로 뛰어들었습니다."' },
      { id: 'mita2', model: 'common:person', at: [2.5, 1.09], rot: 180, solid: false, opts: MITA, if: 'top', name: '미타무라(꼭대기)',
        look: '위에서 새어 드는 바람이 깨진 유리 틈에서 쉬지 않고 휘파람처럼 운다. 미타무라가 고개를 젓는다. "아니요, 그때 들은 건 이런 소리가 아니었습니다. 땅울림에 놀라 무전실을 뛰쳐나와 계단 밑에 이르니 꼭대기에서 신음이 들렸어요. 그 신음이 잦아들고 나서, 이번엔 웃는 것도 같고 우는 것도 같은… 꼭 장난감 풍선 피리 같은 소리였어요. 끊겼다 이어졌다 했지요. 안개 경적처럼 낮은 소리도 아니었고요. 발정 난 고양이 소리 같기도 했지만, 등대엔 고양이가 없습니다."' },
      { id: 'azu2', model: 'common:person', at: [1.51, 1.85], rot: 90, solid: false, opts: AZU, if: 'top', name: '아즈마야 소장(꼭대기)',
        look: '소장이 가자마의 말을 곱씹는다. "이 바다엔 큰 물문어가 있긴 하지. 하지만 물문어는 빨갛지 않아. 문어가 빨개지는 건 삶은 다음이야." 그리고 나를 돌아본다. "들어가기 전에 차례를 맞춰 보세. 그날 밤 무엇이 먼저 울렸나?"',
        actions: [{ label: '중간 계단으로 돌아간다', if: 'top', unset: 'top', say: '계단을 되짚어 내려갔다. 작은 창 앞에서 가자마가 기다린다.' }],
        lock: {
          if: 'top',
          id: 'order', log: '계단 곳곳에서 가자마와 미타무라의 증언을 모아 그날 밤 소리의 차례를 맞췄다. 유리 깨지는 소리, 쇳소리, 땅울림, 신음, 풍선 피리 소리 순이다.', type: 'choice', button: '소리의 차례를 말한다', labels: ['첫째', '둘째', '셋째', '넷째', '다섯째'],
          options: ['풍선 피리 소리', '유리 깨지는 소리', '신음', '땅울림', '쇳소리'], distinct: true,
          answer: ['유리 깨지는 소리', '쇳소리', '땅울림', '신음', '풍선 피리 소리'], maxTries: 3,
          prompt: '가자마와 미타무라가 들은 <b>사건 당시의 소리 다섯 가지</b>를 시간순으로 놓는다. 두 사람이 모두 들은 소리도 한 번만 놓는다. 증언은 꼭대기에서 다시 들을 수 있다.',
        } },
    ],
    solution: '유리 깨지는 소리 / 쇳소리 / 땅울림 / 신음 / 풍선 피리 소리. 가자마: 유리 소리에 깼고 바로 뒤 쇳소리, 현관에서 도모다를 부르자 땅울림. 미타무라: 땅울림에 뛰어나와 입구에서 신음, 신음이 잦아든 뒤 풍선 피리.',
    hints: [
      '손촛대가 없으면 등대 구내로 돌아가 흙바닥의 성냥갑을 줍고, 가자마의 손촛대에 성냥을 써서 불을 붙여 오세요. 손촛대를 가자마에게 써서 계단을 밝히고, 계단 밑에서 가자마·미타무라·아즈마야의 말을 들은 뒤 오르세요. 점검구도 열어 보세요. 중간쯤과 꼭대기에서 각각 다시 말을 들으세요.',
      '미타무라는 계단 밑에서 "땅울림 다음 신음"을, 꼭대기에서 "신음 다음 풍선 피리"를 말합니다. 가자마는 중간쯤에서 자기가 깬 소리부터 땅울림까지를 말합니다. 세 토막을 이어 보세요. 지금 새는 바람 소리는 그때의 소리가 아닙니다.',
    '가자마의 토막은 "유리 깨지는 소리 → 쇳소리 → 땅울림"입니다. 미타무라의 두 토막은 "땅울림 → 신음"(계단 밑)과 "신음 → 풍선 피리 소리"(꼭대기)입니다. 겹치는 땅울림과 신음을 이음매로 삼아 셋을 한 줄로 이으세요. 지금 새는 바람 소리는 그때의 소리가 아닙니다.',
    ],
    fragment: {
      title: '유령을 보았습니다',
      text: '마지막 디딤판을 딛고 머리를 내밀자, 찬 바닷바람이 촛불을 낚아채듯 흔들었다. 둥근 등실의 바다 쪽 유리에 큰 구멍이 뚫려 있고, 거미줄 같은 금이 사방으로 뻗었다. 한가운데 커다란 렌즈가 깨진 채 비스듬히 서 있고, 어둠 속 버너에서 석유가스가 쉬이 새는 소리.<br><br>그 곁에 도모다가 쓰러져 있었고, 젖은 큰 바위 하나가 그 위를 누르고 있었다.<br><br>"장정 둘이 달려들어도 이런 바위를 30 m 위까지 올릴 수는 없습니다." 미타무라가 중얼거렸다. 가자마는 입구에서 더는 들어오지 않았다.',
    },
  });
})();
