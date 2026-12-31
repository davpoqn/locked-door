// 〈천장 위의 산책자〉 방 6: 그날 밤의 천장 위 — 병을 구멍으로 떨어뜨리고(소리로 떨어진 곳을 읽음) 옹이로 막고 흔적을 살핀 뒤, 어둠 속 ㄷ자를 돌아 약도로 내 판을 찾고, 주머니의 코르크 마개를 되돌아가 떨어뜨린다(선택형 4칸).
// 근거: design/puzzles/08-yaneura.md 「방 6」, design/themes/08-yaneura.md 「방 6」, 원작 六·八(끝).
// 수위: 투약과 죽음은 소개 문구의 몇 마디로만. 아래 방은 내려다보지 않는다(설계서 1-4).
// 좌표: 동쪽 동 x 14.56~18.2, 북쪽 동 z 0~3.64, 서쪽 동 x 0~3.64. 중정(x 3.64~14.56, z 3.64~)은 막은 빈 곳. 천장 위 소품은 Y(0.53 m) 올려 놓았다.
// 번역(12-03): 소리 コトリ → 달각, カチン → 쨍. 보기 押入에 숨긴다 → 벽장에 숨긴다.
// 검사: tools/puzzles/08-yaneura/room06.py
(() => {
  const Y = 0.53;
  const L = { lit: true };
  const W = (id, z, opts, extra) => Object.assign({ id, model: 'yaneura-bay', at: [1.82, z], y: Y, rot: 0, solid: false, opts: Object.assign({}, L, opts) }, extra);
  const N = (id, x, opts, extra) => Object.assign({ id, model: 'yaneura-bay', at: [x, 1.82], y: Y, rot: -90, solid: false, opts: Object.assign({}, L, opts) }, extra);
  const E = (id, z, opts, extra) => Object.assign({ id, model: 'yaneura-bay', at: [16.38, z], y: Y, rot: 180, solid: false, opts: Object.assign({}, L, opts) }, extra);
  const CHECK = (flag, where) => ({ label: '손전등으로 흔적을 살핀다', if: `!${flag}`, set: flag, say: `${where} 손전등을 낮게 비추며 판 위를 한 뼘씩 훑었다. 신축이라 먼지가 없으니 발자국도 없다. 장갑과 버선 덕에 손자국도 없다. 떨어진 것도 없다. 아무것도.` });
  const OTHER = (who) => ({ label: '돌 얹힌 판을 들어 본다', say: `돌을 비키고 판을 한 치 들었다. 아래에서 콜록, 기침 소리. ${who}의 벽장이다. 숨을 멈추고 얼른 덮었다. 돌도 제자리에.` });
  const KNOT = [16.78, 6.29];

  G.registerRoom('08-yaneura', 6, {
    title: '그날 밤의 천장 위',
    intro: '4월 26일 일요일 밤, 옹이를 열자 엔도의 입이 구멍 바로 밑에 있었다. 끈으로 겨누고 스무 분이 채 안 되어 코골이가 멎었다. 이제 남은 것은 흔적이다.',
    place: '그날 밤의 천장 위',
    view: 'top',   // 칸막이로 나뉜 가로 18 m의 넓은 천장 위라 조감이 낫다
    size: [18.2, 10.92], height: 1.75, cut: 's',
    floor: '#120e0b', floorTile: 1.82, floorStyle: 'boards', wall: '#2e231a', skirting: 0x140e0a,
    mood: 'night',
    ambience: ['clock'],
    partitions: [
      { from: [3.64, 3.64], to: [3.64, 10.92], h: 0.35, color: '#221a14' },
      { from: [14.56, 3.64], to: [14.56, 10.92], h: 0.35, color: '#221a14' },
      { from: [3.64, 3.64], to: [14.56, 3.64], h: 0.35, color: '#221a14' },
    ],
    lights: [
      { at: [16.8, 0.8, 6.39], color: '#ffe6b0', power: 0.7, range: 2.0, if: '!plugged' },
      { at: [16.4, 1.1, 5.6], color: '#fff3d0', power: 0.4, range: 3.0 },
      { at: [16.4, 1.1, 1.8], color: '#fff3d0', power: 0.3, range: 3.0 },
      { at: [9.1, 1.1, 1.8], color: '#fff3d0', power: 0.3, range: 4.5 },
      { at: [1.8, 1.1, 1.8], color: '#fff3d0', power: 0.3, range: 3.0 },
      { at: [1.8, 1.1, 7.3], color: '#fff3d0', power: 0.35, range: 4.0 },
    ],
    start: [15.6, 6.4],
    startItems: ['bin2', 'fushi', 'himo', 'dento', 'zu', 'techo8'],
    items: {
      bin2: {
        name: '갈색 병(마개 뺀 것)', model: 'morphine-bin', opts: { fill: 'drops', cork: false },
        look: '엔도의 갈색 병. 마개는 아까 뺐다. 바닥에 몇 방울이 남았다. 라벨에는 그의 글씨 ‘MORPHINUM HYDROCHLORICUM<wbr>(o.g.)’. 이것이 그의 머리맡에 있으면 누구나 그가 스스로 마셨다고 볼 것이다. 이 병이 그의 것이라는 건 그날 밤 함께 자랑을 들은 하숙인이 말해 줄 것이다.',
      },
      fushi: { name: '떼어 낸 옹이', model: 'fushi-sen', look: '위가 넓고 아래가 좁은 술잔꼴 옹이. 넓은 쪽을 위로 끼우면 걸려서 아래로 빠지지 않는다.' },
      himo: { name: '잠방이 끈', model: 'sarumata-himo', look: '내 잠방이의 무명 끈. 겨눌 때 썼다. 이것은 내 것이다.' },
      dento: { name: '손전등', model: 'kaichu-dento', opts: { lit: true }, look: '니켈 원통 손전등. 빛이 닿는 데만 보인다.' },
      zu: {
        name: '도에이칸 2층 약도', model: 'geshuku-zu',
        look: 'ㅁ자 하숙의 약도. 돌 얹힌 판 ●은 3간마다. 서쪽 동에서는 <b>북서 모서리에서 남쪽으로 둘째 ●</b>가 내 벽장. 첫째 ●는 북쪽 이웃 회사원의 벽장. 북쪽 동에도 ●이 둘.',
      },
      techo8: {
        name: '잠자리 기록(여덟 밤)', model: 'nezou-chou',
        look: '<table class="paper"><tr><th>밤</th><th>입</th></tr><tr><td>첫째 밤 4/19</td><td>○ 바로 밑</td></tr><tr><td>둘째 밤 4/20</td><td>북으로 눈 12</td></tr><tr><td>셋째 밤 4/21</td><td>서로 눈 3</td></tr><tr><td>넷째 밤 4/22</td><td>남으로 눈 7</td></tr><tr><td>다섯째 밤 4/23</td><td>(엔도의 방에 감)</td></tr><tr><td>여섯째 밤 4/24</td><td>모로 누움, 동으로 눈 9</td></tr><tr><td>일곱째 밤 4/25</td><td>북으로 눈 5</td></tr><tr><td>여덟째 밤 4/26</td><td>○ 바로 밑</td></tr></table>여덟째 밤. 우연이 다시 왔다.',
      },
      cork: { name: '작은 코르크 마개', model: 'cork-sen', look: '갈색 병의 작은 코르크 마개. 주둥이에 눌린 자국이 둥글게 났다. 떨어뜨릴 때 잃어버릴까 봐 셔츠 주머니에 넣어 두고는 그만 잊었다. 병은 구멍 밑에, 마개는 내 주머니에.' },
    },
    props: [
      // ── 서쪽 동(내 押入이 있는 곳) ──
      W('w1', 4.55, { nuke: true }, { name: '서쪽 동 첫째 돌 판', look: '북서 모서리에서 남쪽으로 첫째 돌 얹힌 판. 어둠 속에서는 다른 돌 판과 똑같아 보인다.', actions: [OTHER('북쪽 이웃 회사원')] }),
      W('w2', 6.37, {}, { deco: true }),
      W('w3', 8.19, {}, { deco: true }),
      W('w4a', 10.01, { nuke: true }, {
        if: '!cork_dropped', name: '서쪽 동의 돌 판',
        look: '내 벽장 쪽의 돌 얹힌 판. 덮어 둔 가장자리가 반 푼쯤 어긋나 있다. 북서 모서리에서부터 여기까지 더듬어 온 판을 떠올렸다.',
        looks: [{ if: 'home', text: '내 벽장이다. 아래에 이불 침대.' }],
        actions: [
          { label: '돌 얹힌 판을 들어 본다', if: '!home', set: 'home', say: '판을 들자 아래에 내 이불 침대가 보였다. 내 벽장이다. 내려가 벽장 안에서 산책 차림을 벗었다.' },
          { label: '옷을 갈아입으며 주머니를 뒤진다', if: 'home&!cork_found', set: 'cork_found', give: 'cork', say: '잠방이 끈과 손전등을 꺼내려다 딱딱한 것이 손끝에 걸렸다. 갈색 병의 <b>코르크 마개</b>. 주머니에 따로 넣어 둔 걸 잊었다. 아까 그 자리로 돌아가야겠다.' },
        ] }),
      W('w4b', 10.01, { nuke: true }, {
        if: 'cork_dropped&plugged', name: '내 벽장으로 내려가는 판',
        look: '내 벽장으로 내려가는 판. 손을 얹고 숨을 골랐다.',
        looks: [{ if: '!bin_dropped', text: '갈색 병이 아직 만져진다. 막아 둔 옹이는 손끝으로 다시 들 수 있다.' }, { if: 'bin_dropped&!ck1&!ck2&!ck3', text: '돌아오는 길에 불빛을 비춰 본 적이 없다. 옹이 둘레나 그 북쪽 판은 어땠을까?' }],
        lock: {
          need: { proof: 'bin_dropped&ck1|bin_dropped&ck2|bin_dropped&ck3', say: '손에 남은 물건이 없는지 보자. 내가 손전등으로 살핀 판도 있어야 지난 일을 적을 수 있다.' },
          id: 'night6', log: '유리처럼 길게 울리지도, 이불처럼 소리를 삼키지도 않았다. 옻칠 상자에 닿은 듯하다. 비춰 본 판엔 아무것도 없었다. 마개를 구멍으로 떨군 뒤 둘째 돌 판으로 돌아왔다.', type: 'choice', button: '새벽 세 시, 되짚는다',
          labels: ['소리로 짚은 자리', '손전등으로 살핀 흔적', '코르크 마개', '내 판'],
          slotOptions: [
            ['이불 위', '다다미', '담배 상자', '재떨이'],
            ['단추 하나', '아무것도 없었다', '실밥 한 올'],
            ['가지고 와 버린다', '벽장에 숨긴다', '병과 함께 구멍으로'],
            ['모서리에서 첫째', '둘째', '셋째'],
          ],
          answer: ['담배 상자', '아무것도 없었다', '병과 함께 구멍으로', '둘째'], maxTries: 3,
          prompt: '소리만 듣고 짚은 자리와 손전등으로 확인한 흔적을 구별하자. 마개를 어디로 보냈고, 북서 모서리에서 남쪽으로 몇째 돌 판을 찾아왔나?',
        } }),
      W('w4c', 10.01, { nuke: true }, {
        if: 'cork_dropped&!plugged', name: '서쪽 동의 돌 판',
        look: '내 벽장으로 내려가는 판. 그런데 옹이구멍을 열어 둔 채 왔다. 돌아가서 막아야 한다.' }),
      { id: 'cNW', model: 'yaneura-corner', at: [1.82, 1.82], y: Y, rot: -90, solid: false, opts: L, name: '북서 모서리',
        look: '두 마룻대가 만나는 북서 모서리. 여기서 남쪽으로 꺾으면 서쪽 동, 내 벽장이 있는 동이다.' },

      // ── 북쪽 동 ──
      N('n1', 4.55, {}, { deco: true }),
      N('n2', 6.37, { nuke: true }, { name: '북쪽 동의 돌 판', look: '북쪽 동의 돌 얹힌 판. 약도로는 내 동이 아니다.', actions: [OTHER('북쪽 동 하숙인')] }),
      N('n3', 8.19, {}, { deco: true }),
      N('n4', 10.01, {}, { deco: true }),
      N('n5', 11.83, { nuke: true }, { name: '북쪽 동의 돌 판', look: '북쪽 동의 돌 얹힌 판. 약도로는 내 동이 아니다.', actions: [OTHER('북쪽 동 하숙인')] }),
      N('n6', 13.65, {}, { deco: true }),
      { id: 'cNE', model: 'yaneura-corner', at: [16.38, 1.82], y: Y, rot: 180, solid: false, opts: L, name: '북동 모서리',
        look: '어둠 속에서 괴물처럼 얽힌 마룻대와 들보. 그 밑에 도마뱀붙이처럼 천장에 달라붙어 있는 나. 목덜미가 서늘하다. 어디선가 누가 내 이름을 천천히 부르는 것 같다.',
        actions: [CHECK('ck3', '모서리까지')] },

      // ── 동쪽 동(遠藤의 방 위) ──
      E('e1', 4.55, {}, { name: '엔도 방 위 북쪽 구간', look: '엔도의 방 위. 천장판은 모두 못 박혀 있다.', actions: [CHECK('ck1', '구멍 북쪽 구간을')] }),
      E('e2', 6.37, {}, { name: '옹이가 있는 구간', look: '옹이구멍이 있는 구간. 구멍을 오래 들여다본 탓에 어둠으로 눈을 돌리면 크고 작은 노란 고리가 나타났다 사라진다.', actions: [CHECK('ck2', '구멍 둘레를')] }),
      E('e3', 8.19, {}, { name: '기타무라 방 위', look: '엔도의 옆방 기타무라의 방 위. 고른 숨소리. 아무것도 모르고 잔다.' }),
      E('e4', 10.01, {}, { deco: true }),

      // ── 옹이구멍(열림 → 막힘) ──
      { id: 'knA', model: 'fushiana-ita', at: KNOT, y: Y - 0.035, rot: 0, if: '!plugged', opts: { plug: 'out', lit: true }, name: '옹이구멍',
        look: '열어 둔 옹이구멍. 아래 방 전등 빛이 기둥처럼 올라온다. 아래는 고요하다. 나는 그쪽을 오래 보지 않았다. 구멍 바로 밑에는 베개 모서리, 그리고 그 곁에 뚜껑을 벗긴 채 놓인 상자의 붉은 안쪽이 빛 가장자리에 걸려 있다.',
        looks: [
          { if: 'bin_dropped', text: '수첩: 병을 떨어뜨리자 달각. 가볍고 속이 빈, 단단한 것에 닿는 소리. 이불이었다면 소리가 나지 않았을 것이고, 유리 재떨이였다면 쨍 하고 울렸을 것이다.' },
          { if: 'cork_dropped', text: '마개가 떨어질 때 가벼운 소리가 났다.' },
        ],
        use: {
          bin2: { set: 'bin_dropped', consume: true, say: '병을 구멍 위에 들고 손을 놓았다. 달각. 가볍고 속 빈, 단단한 것에 닿는 소리. 유리의 쨍한 끝소리 없이 금세 잦아들었다. 나는 그쪽을 보지 않았다. 보지 않았다고 생각했다.' },
          cork: { set: 'cork_dropped', consume: true, say: '손가락 사이를 빠져나간 마개가 어둠 속으로 사라졌다. 달각. 나는 한동안 숨을 죽였다.' },
          fushi: { set: 'plugged', consume: true, say: '옹이를 넓은 쪽을 위로 도로 끼웠다. 술잔꼴 구멍에 걸려 빠지지 않는다. 아래에서 보면 그냥 옹이다. 빛기둥이 사라졌다.' },
        } },
      { id: 'knB', model: 'fushiana-ita', at: KNOT, y: Y - 0.035, rot: 0, if: 'plugged', opts: { plug: 'in', lit: true }, name: '막은 옹이',
        look: '도로 끼운 옹이. 둘레에 머리카락 같은 빛 한 줄.',
        looks: [{ if: 'cork_found&!cork_dropped', text: '마개를 떨어뜨리려면 옹이를 다시 빼야 한다.' }, { if: 'cork_dropped&!bin_dropped', text: '마개 소리만 들었다. 주머니 속에 아직 병이 남았다.' }],
        actions: [{ label: '옹이를 다시 뺀다', unset: 'plugged', give: 'fushi', say: '넓은 쪽을 손끝으로 집어 소리 없이 뽑았다. 다시 빛기둥이 오른다.' }] },
    ],
    solution: '담배 상자 / 아무것도 없었다 / 병과 함께 구멍으로 / 둘째. 이불이면 소리가 없고 유리 재떨이면 쨍하다. 구멍 밑은 베개 모서리와 뚜껑 연 옻칠 상자였고, 그 상자의 달각 소리는 엔도의 방에서 들었다. 신축이라 먼지가 없어 흔적은 없었다. 병만 있고 마개가 없으면 이상하고, 내 주머니의 마개는 들키면 끝이니 되돌아가 떨어뜨렸다. 내 벽장은 북서 모서리에서 남쪽으로 둘째 돌 판이다(첫째는 회사원).',
    hints: [
      '옹이구멍에 가방의 병을 쓰고, 옹이를 끼우고, 동쪽 동 구간들과 모서리에서 손전등으로 흔적을 살피세요. 약도를 보고 ㄷ자를 돌아 서쪽 동의 돌 판을 들어 보세요. 벽장에 내려가면 주머니를 뒤지세요.',
      '‘달각’은 가볍고 속 빈 단단한 소리입니다. 방 4에서 엔도가 담배 상자 뚜껑을 열 때 무슨 소리가 났나요? 구멍 바로 밑에 무엇이 있었나요? 마개는 병과 함께 있어야 하고, 주머니의 마개는 증거입니다. 내 판은 약도의 어느 ●인가요?',
      '‘달각’이 어떤 소리인지 방 4의 기억과 맞대어 구멍 바로 밑의 것을 정하세요. 흔적이 없는 까닭은 신축이라는 점에서, 마개가 어디 있어야 하는지는 병과 내 주머니의 마개를 견주어 정하세요. 내 판은 약도에서 모서리부터 세어 몇째 ●인지 확인하세요.',
    ],
    fragment: {
      brief: '새벽 세 시. 이불을 끌어올려도 잠이 오지 않았다. 마개 말고 또 무엇을 잊었을까?',
      title: '새벽 세 시',
      text: '그날 밤 내가 이불에 든 것은 새벽 세 시쯤이었다. 조심하려고 벽장에서 자는 일은 얼마 전에 그만두었다. 눈은 감기지 않았다. 마개를 잊을 만큼 들떠 있었다면 다른 실수도 있지 않을까. 나는 그 밤의 일을 차례로 되짚었다. 실수는 없었다.<br><br>병이 어디로 떨어졌는지는 보지 않았다. 그렇게 생각했다.<br><br>날이 밝자 일찍 일어난 하숙인들이 세면장으로 가는 발소리가 복도를 지나가기 시작했다.',
    },
  });
})();
