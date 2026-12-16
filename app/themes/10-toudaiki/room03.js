// 〈등대의 귀신〉 방 3: 등실 — 상처·유리와 얼룩의 겹침·끊긴 로프·손도끼·방 2의 소리 차례로 東屋의 현장 메모를 채운다(선택형 4칸). 촛불을 당직 책상에 세우면 구석의 손도끼가 보이고, 손도끼를 로프 단면에 대어 본다.
// 근거: design/puzzles/10-toudaiki.md 「방 3」, design/themes/10-toudaiki.md 「방 3」 배치표, 원작 2·3·4절.
// 검사: tools/puzzles/10-toudaiki/room03.py
// 둥근 등실(안지름 3.5 m)에서 걸을 수 있는 곳은 등명기 둘레의 고리(북쪽 계단 구멍 제외)라, 보이지 않는 낮은 칸막이로 둘렀다.
(() => {
  const CX = 1.8, CZ = 1.8, rd = Math.PI / 180;
  const P = (r, a) => [CX + r * Math.sin(a * rd), CZ - r * Math.cos(a * rd)];
  const q = (v) => Math.round(v * 100) / 100;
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
  const walls = [...stair(arc(1.8, 0, 360, 6)), ...stair(arc(0.95, 0, 360, 8)), ...stair(ray(-40, 0.95, 1.8, 0.12)), ...stair(ray(30, 0.95, 1.8, 0.12))];

  const AZU = { top: 'coat', topColor: '#3b3a36', bottomColor: '#2a2a28', hat: 'hunting', hatColor: '#4a4238', hairColor: '#2a2420', glasses: true, height: 1.72 };
  const MITA = { top: 'jacket', topColor: '#3a3d44', bottomColor: '#2c2e33', hat: 'cap', hatColor: '#26282d', hairColor: '#1d1a17', glasses: true, height: 1.66 };

  G.registerRoom('10-toudaiki', 3, {
    title: '등실',
    intro: '탑 꼭대기 둥근 등실. 바다 쪽 유리 한 장에 큰 구멍이 뚫려 해무가 불어 들고, 도모다는 모포에 덮여 계단 구멍 옆에 눕혀졌다. 배 위에 얹혀 있던 바위는 선회기 옆 바닥에 내려져 있다.',
    place: '등실',
    view: 'fp', stand: [2.95, 2.8], face: 'w',   // 바깥 표시지만 실내에 가까워 1인칭. 동남쪽 고리에서 서쪽을 보면 깨진 유리, 三田村, 등명기 톱니, 석유 탱크가 한눈에 든다(QA 11/27: 조감은 등롱 지붕에 가려 검었다).
    size: [3.6, 3.6], height: 3.0, cut: 's', outdoor: true,
    floor: '#3a2c20', floorStyle: 'tile', floorTile: 1.0,
    mood: 'night',
    ambience: ['gaslamp', 'wind', 'sea'],
    lights: [
      { at: [2.8, 1.1, 0.9], color: '#ffd27a', power: 1.0, range: 3.2, if: '!candle_down' },   // QA 11/27: 1인칭으로 바꾸고 너무 어두워 올림
      { at: [0.45, 1.05, 1.7], color: '#ffd27a', power: 1.2, range: 4, if: 'candle_down' },
      { at: [1.8, 2.2, 3.4], color: '#8a98a8', power: 0.8, range: 4 },
    ],
    start: [2.8, 0.8],
    startItems: [],
    partitions: walls,
    items: {
      candle: { name: '손촛대', model: 'hand-candle', opts: { lit: true }, look: '깨진 창으로 바람이 들 때마다 불꽃이 지직 하고 안달하듯 흔들린다.' },
      axe: {
        name: '피 묻은 손도끼', model: 'hand-axe',
        look: '등대 잡일에 쓰는 무딘 손도끼. 날끝에 검붉은 피가 말라붙었다. 날에 이가 빠진 자리가 두 군데, 손가락 한 마디쯤 떨어져 나란하다.',
      },
    },
    props: [
      // ── 등롱과 데키(걸을 수 없는 큰 틀) ──
      { model: 'lantern-room', at: [CX, CZ], rot: 0, opts: { broken: true, vent: true }, solid: false, deco: true },
      { model: 'gallery-deck', at: [CX, CZ], rot: 0, opts: { antenna: 'cut', bent: true }, solid: false, deco: true },

      // ── 가운데: 등명기 ──
      { id: 'lamp', model: 'lamp-apparatus', at: [CX, CZ], rot: 0, opts: { broken: true }, solid: false, name: '회전 등명기',
        look: '방 한가운데 버티고 선 3면 프레넬 렌즈의 대형 램프. 미타무라 말로 램프와 받침틀만 1톤쯤 된다. 컵 모양 수은조에 받침틀이 떠 있고, 그 테두리의 큰 톱니바퀴가 선회기와 맞물려 렌즈를 돌린다. 바다 쪽 렌즈 한 면이 박살 났고 톱니는 이가 빠졌다. 선회기 뚜껑은 떨어져 찌그러졌고, 안의 윈치 드럼에 감긴 타르 로프는 끊겨 짧은 끝만 남았다. 버너 쪽 구리관이 꺾여 석유가스가 쉬이익 샌다. 아즈마야 소장: "렌즈를 돌리는 힘은 원통 속 추에서 온다. 이 윈치 로프가 추를 매달아 그 힘을 톱니로 전했지. 로프가 끊기면 렌즈는 그 자리에 선다."' },
      { id: 'cutrope', model: 'cut-rope', at: [1.95, 2.74], y: .03, rot: 10, name: '끊긴 추 로프의 끝',
        look: '선회기 드럼 쪽에 남은 타르 먹인 삼밧줄 끝을 풀어 바닥에 늘였다. 비스듬히 내리친 단면이다. 섬유가 짓뭉개졌고, 바위나 쇠에 쓸려 해어진 자국은 없다. 단면에 날이 두 번 들어간 홈이 있고, 두 홈 사이에 가는 등줄 두 개가 솟아 있다.',
        looks: [{ if: 'match', text: '손도끼의 이 빠진 두 자리가, 단면의 두 등줄에 꼭 맞는다. 이 날로 두 번 내리쳤다.' }],
        use: { axe: { set: 'match', say: '손도끼 날을 로프 단면의 홈에 대 보았다.' } } },

      // ── 서쪽: 당직 자리 ──
      { id: 'desk', model: 'duty-desk', at: [0.3, 1.8], rot: 90, solid: false, name: '당직 책상',
        look: '니스 칠 소나무 책상. 잉크병 둘, 예비 맨틀 상자, 기름 주전자, 그을음 닦는 헝겊. 위에 당직일지가 펼쳐져 있다.',
        looks: [{ if: 'candle_down', text: '책상 귀퉁이에 세운 촛불이 방 안을 둥글게 밝힌다. 그제야 북동쪽 구석의 어둠 속에 무언가 보인다.' }],
        use: { candle: { set: 'candle_down', consume: true, say: '손촛대를 책상 귀퉁이에 세웠다. 불꽃이 바로 서자 방 안이 한결 밝아졌다.' } } },
      { model: 'hand-candle', at: [0.4, 1.5], y: 0.72, rot: 0, opts: { lit: true }, if: 'candle_down', deco: true },
      { id: 'log', model: 'duty-log', at: [0.32, 1.9], y: 0.72, rot: 90, name: '당직일지',
        look: `<div class="paper">(오른쪽 면) 6월 19일  날씨 짙은 안개
점등 오후 7시 10분  추 감아올림 오후 3시
등질 이상 없음
<span style="color:#9a2a1e">체신성에서 등질에 관해 엄중 주의 있음</span>

(왼쪽 면) 6월 20일  짙은 안개  북동풍
추 감아올림  오후 3시
점등  오후 7시 12분
당직  도모다
10시  등질 이상 없음
────(펜이 미끄러진 줄, 잉크 번짐)</div><p>추는 하루에 한 번, 오후 3시에 원통 꼭대기까지 감아올린다. 10시 뒤로는 아무것도 적혀 있지 않다. 전날 면의 붉은 글씨는 한 달 전 좌초 뒤에 체신성이 보낸 경고다.</p>` },
      { model: 'bentwood-chair', at: [0.44, 2.43], rot: 60, solid: false, deco: true },
      { id: 'tank', model: 'vapour-tank', at: [0.74, 2.86], rot: 135, solid: false, name: '석유 탱크와 공기 펌프',
        look: '리벳 박은 석유 탱크와 T자 손잡이 공기 펌프. 압력계 바늘이 0 가까이 떨어졌다. 등명기로 가는 구리관이 꺾인 곳에서 가스가 샌다.',
        looks: [{ if: 'valve', text: '밸브를 잠그자 쉿쉿 새던 소리가 잦아들었다. 이제 바람 소리만 남았다.' }],
        actions: [{ label: '밸브를 잠근다', if: '!valve', set: 'valve', say: '놋쇠 밸브 핸들을 끝까지 돌렸다.' }] },

      // ── 남쪽(바다 쪽): 바위와 깨진 유리 ──
      { id: 'rock', model: 'rock-fragment', at: [2.48, 2.97], rot: 30, solid: false, name: '날아든 바위',
        look: '사람이 겨우 안을 만한 안산암 덩어리. 바닷물에 흠뻑 젖어 검게 번들거린다. 이 해안 바위라면 으레 다닥다닥 붙어 있을 따개비나 갈고둥 같은 바위 생물이 하나도 없다. 모난 덩어리이고, 한쪽 모서리에 새로 깨진 밝은 면이 있다. 둥글게 닳은 데는 없다.' },
      { id: 'glass', model: 'glass-shards', at: [1.8, 3.1], rot: 0, name: '깨진 유리와 바닥의 얼룩',
        look: '바다 쪽 창에 큰 구멍. 리놀륨 위에 창유리와 두꺼운 렌즈 조각이 섞였다.<br><br>유리를 들자 아래에 검게 굳은 핏자국이 보인다. 조각엔 묻어나지 않는다. 누런 잿빛 액체는 조각 <b>위에</b> 끈끈하게 엉겼다. 석유와 달리 비릿하고 바닷물처럼 맑지도 않다.<br><br>통풍공 일곱 중 깨진 창 아래 놋쇠 덮개만 열렸다. 모서리에 누런 마닐라 섬유 몇 가닥. 회랑의 바다 쪽 난간은 밖으로 휘었다.' },

      // ── 북동쪽 구석 ──
      { id: 'axeprop', model: 'hand-axe', at: [3.06, 1.08], rot: 150, if: 'candle_down', take: 'axe', name: '구석의 손도끼',
        look: '북동쪽 구석, 촛불이 겨우 닿는 바닥에 손도끼 한 자루가 굴러 있다. 무딘 날끝이 검붉다.' },

      // ── 사람 ──
      { id: 'mita', model: 'common:person', at: [1.49, 3.39], rot: 142, solid: false, opts: MITA, name: '미타무라',
        look: '"사오십 관은 되겠군요. 장정 둘이 달려들어도 이걸 30 m 위 등실까지 메고 올라오진 못합니다. 계단은 저렇게 좁고요." 그는 끊긴 안테나 이야기를 꺼낸다. "철주에서 회랑 난간까지 맨 안테나가 이 바위에 끊긴 모양입니다. 그래서 무전이 안 됐던 거예요."' },
      { id: 'azu', model: 'common:person', at: [3.07, 2.26], rot: -110, solid: false, opts: AZU, name: '아즈마야 소장',
        look: '"도모다 군을 살폈네. 오른쪽 귀 위에 무딘 날로 내리찍힌 상처가 하나. 짓눌린 상처도, 유리에 베인 상처도 아니야. 이것 하나로 그 자리에서 숨이 멎었을 걸세." 소장은 수첩을 내민다. "자, 메모를 채워 보세."',
        lock: {
          id: 'memo', log: '등실의 상처와 유리, 얼룩, 끊긴 로프를 살펴 현장 메모를 채웠다. 도모다를 죽인 것은 손도끼이고, 바닥에는 피, 유리, 액체 순으로 자국이 겹쳤다. 추 로프도 손도끼로 끊었으며, 꼭대기의 신음은 도모다가 아닌 누군가의 것이다.', type: 'choice', button: '현장 메모를 적는다', labels: ['도모다를 죽인 것', '바닥 자국의 차례', '추 로프를 끊은 것', '꼭대기의 신음'],
          slotOptions: [
            ['손도끼', '바위', '렌즈 조각'],
            ['피→유리→액체', '피→액체→유리', '유리→피→액체', '유리→액체→피', '액체→피→유리', '액체→유리→피'],
            ['손도끼', '렌즈 조각', '바위에 쓸려'],
            ['도모다', '도모다가 아닌 누군가'],
          ],
          answer: ['손도끼', '피→유리→액체', '손도끼', '도모다가 아닌 누군가'], maxTries: 3,
          prompt: '<b>무엇이</b> 도모다를 죽였나. 바닥의 핏자국·유리 조각·끈적한 액체는 <b>어떤 차례로</b> 생겼나. 추를 매단 윈치 로프는 <b>무엇에</b> 끊겼나. 미타무라가 입구에서 들은 꼭대기의 신음은 <b>누구의 것</b>인가.',
        } },
    ],
    solution: '손도끼 / 피→유리→액체 / 손도끼 / 도모다가 아닌 누군가. 무딘 날로 내리찍힌 상처 하나로 즉사. 피는 유리가 떨어지기 전에 이미 굳었고 액체는 유리 위로 번졌다. 로프는 내리쳐 끊겼고 등줄 둘이 도끼의 이 빠진 자리 둘과 맞는다. 도모다는 바위(유리)보다 먼저 죽었고 신음은 그 뒤에 났다.',
    hints: [
      '촛불을 당직 책상에 써서 세우면 구석이 보입니다. 아즈마야 소장의 말, 깨진 유리와 바닥의 얼룩, 끊긴 로프의 끝, 손도끼를 차례로 보세요. 방 2에서 맞춘 소리의 차례도 떠올리세요.',
      '유리 조각 밑의 피가 굳어 있었는지, 액체가 조각의 위에 있는지 밑에 있는지 보세요. 로프 단면의 두 등줄과 손도끼의 이 빠진 두 자리를 견줘 보세요(손도끼를 로프에 써 봐도 됩니다). 도모다는 즉사였고, 신음은 유리 소리보다 뒤였습니다.',
      '도모다를 죽인 것은 상처의 모양(무딘 날, 즉사)과 방 안의 도구를 견주세요. 바닥 자국의 차례는 유리 밑의 피가 굳었는지와 액체가 조각 위에 있는지 밑에 있는지로, 로프를 끊은 것은 단면의 등줄 둘과 손도끼의 이 빠진 자리로 정하세요. 신음은 유리 소리보다 뒤였고 도모다는 즉사였다는 점에서 마지막 칸이 나옵니다.',
    ],
    fragment: {
      title: '먼저 온 것',
      text: '"바위가 들어왔을 때 도모다 군은 이미 죽어 있었다. 그러면 미타무라 군이 들은 신음은 누구 것인가." 아즈마야 소장은 손도끼를 손수건에 싸며 낮게 말했다. "유령이 아니라면, 그때 여기 산 사람이 하나 더 있었던 게지."<br><br>소장은 미타무라에게 끊긴 안테나를 고쳐 보라 이르고, 예비등을 들고 올라온 가자마에게는 아무것도 건드리지 말라고 했다. 가자마는 그을린 렌즈를 보며 "이제부터 청소를 해야겠습니다"라고만 했다. 소장이 젖은 바위를 손바닥으로 쓸어 보더니 일어섰다. "이 바위가 어디서 왔는지 보러 가세. 탑 밑, 물가로."',
    },
  });
})();
