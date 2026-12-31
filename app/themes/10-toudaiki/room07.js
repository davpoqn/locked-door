// 〈등대의 귀신〉 방 7: 난간 회랑 — 철사를 건네 안테나를 잇고, 바다 쪽 난간에 풀매듭을 매어 끈으로 풀어 본다. 계단은 지켜졌고, 넷의 손바닥은 깨끗하다. 끈을 당긴 사람의 이름을 적는다(글자 3칸).
// 근거: design/puzzles/10-toudaiki.md 「방 7」, design/themes/10-toudaiki.md 「방 7」 배치표, 원작 4절.
// 검사: tools/puzzles/10-toudaiki/room07.py
// 데키는 등롱 둘레의 폭 0.85 m 고리라, 유리 쪽과 난간 쪽을 보이지 않는 낮은 칸막이로 둘렀다.
(() => {
  const CX = 2.7, CZ = 2.7, rd = Math.PI / 180;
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
  const walls = [...stair(arc(1.8, 0, 360, 6)), ...stair(arc(2.62, 0, 360, 5))];

  const AZU = { top: 'coat', topColor: '#3b3a36', bottomColor: '#2a2a28', hat: 'hunting', hatColor: '#4a4238', hairColor: '#2a2420', glasses: true, height: 1.72 };

  G.registerRoom('10-toudaiki', 7, {
    title: '난간 회랑',
    intro: '등실 동쪽 철문 밖, 등롱을 도는 좁은 철판 회랑. 난간은 허리께까지이고 30 m 아래 바위곶에서 파도가 부서진다. "끈을 당긴 사람은 계단으로 내려오지 않았네. 어디로 나갔을까."',
    place: '난간 회랑',
    size: [5.4, 5.4], height: 3.0, cut: 's', outdoor: true,
    around: { style: 'plain', color: '#1d2c36' },   // QA 11/27: 탑 꼭대기 회랑이라 지도 밖은 땅이 아니라 밤바다 빛
    floor: '#1a1d1f', floorStyle: 'tile', floorTile: 1.0,
    mood: 'night',
    ambience: ['wind', 'sea', 'foghorn'],
    lights: [
      { at: [2.7, 1.3, 2.7], color: '#ffd27a', power: 0.7, range: 4 },
      { at: [5.0, 1.6, 2.7], color: '#9fb0c0', power: 0.35, range: 4 },
      { at: [2.7, 1.6, 5.1], color: '#9fb0c0', power: 0.3, range: 3 },
    ],
    start: [4.6, 1.6],
    startItems: ['wire', 'measured'],
    partitions: walls,
    items: {
      wire: { name: '아연 철사 묶음', model: 'wire-bundle', look: '끊긴 안테나를 다시 이을 철사와 애자. 미타무라가 기다리고 있다.' },
      measured: { name: '잰 밧줄과 끈', model: 'rope-and-cord', look: '<div class="paper">밧줄  26 m / 끈  26 m</div><p>물보라 바위의 밧줄과 끈. 끈은 밧줄 끝에 꼬아 이어져 있다.</p>' },
    },
    props: [
      { id: 'deck', model: 'gallery-deck', at: [CX, CZ], rot: 0, opts: { bent: true }, state: { antenna: (st) => (st.flags.fixed ? 'fixed' : 'cut'), knot: 'knot&!released' }, solid: false, deco: true },
      { model: 'lantern-room', at: [CX, CZ], rot: 0, opts: { broken: true, door: true }, solid: false, deco: true },
      { model: 'lamp-apparatus', at: [CX, CZ], rot: 0, opts: { broken: true }, solid: false, deco: true },

      // ── 동쪽 난간: 안테나 ──
      { id: 'mita', model: 'common:person', at: [4.87, 3.08], rot: 90, solid: false, opts: { top: 'jacket', topColor: '#3a3d44', bottomColor: '#2c2e33', hat: 'cap', hatColor: '#26282d', hairColor: '#1d1a17', glasses: true, height: 1.66 }, name: '무전 기사 미타무라',
        look: '동쪽 난간 사기 애자에 안테나 끝이 늘어졌다. 철주 쪽 줄은 바위에 맞아 끊겨 구내에 떨어졌다. <br><br>미타무라가 모자를 누른다. “땅울림에 무전실을 뛰쳐나오다 관사에서 나오던 가자마 씨와 부딪칠 뻔했지요. 그 뒤 전 탑 입구에 있었습니다. 가자마 씨가 촛불을 들고 올라갔다 내려오실 때까지 계단으로 내려온 사람은 없었어요. 제가 올라가 보니 등실엔 도모다 씨뿐이었고요.”',
        looks: [
          { if: '!fixed', text: '"철사를 이리 주시겠습니까. 손이 곱아서…"' },
          { if: 'fixed&!palm_m', text: '새 철사가 애자에 감겼다. 미타무라가 장갑을 벗고 손을 비빈다.' },
          { if: 'palm_m', text: '미타무라가 손바닥을 펴 보인다. 펜과 전건만 쥐던 손이다. 쓸린 자국도, 물집도, 굳은살도 없다.' },
        ],
        actions: [{ label: '손바닥을 보여 달라고 한다', if: 'fixed&!palm_m', set: 'palm_m', say: '"손바닥 말입니까?" 미타무라는 어리둥절해하면서도 두 손을 펴 보였다.' }],
        use: { wire: { set: 'fixed', consume: true, say: '철사 사리를 건네고, 바람에 날리지 않게 끝을 붙잡아 주었다. 미타무라가 애자에 철사를 감아 끊긴 줄을 이었다. "이제 무전실에서 체신성을 불러 보겠습니다."' } } },

      // ── 바다 쪽 난간: 휜 자리와 풀매듭 ──
      { id: 'knotspot', model: 'katawana-knot', at: [2.7, 5.02], rot: 0, name: '바다 쪽 난간(휜 자리)',
        look: '바다 쪽 난간 기둥 둘이 바깥으로 휘고, 회랑 철판에 무언가 무거운 것이 긁고 지나간 자국이 있다. 바로 안쪽이 깨진 유리, 그 밑이 통풍공이다. 바위가 넘어온 길이다. 난간에서 바다를 내려다보면 물보라 바위 꼭대기가 24 m쯤 아래로 희끗하다. 발치에는 아즈마야 소장이 매듭 모양을 보이려고 난간 토막에 매어 둔 풀매듭 견본 — 짧은 끝의 고리를 당기면 풀린다.',
        looks: [
          { if: 'knot&!released', text: '잰 밧줄을 난간에 두 번 감고 풀매듭으로 맸다. 매듭의 짧은 끝에 꼬아 이은 끈이 밧줄과 나란히 바다 쪽으로 늘어졌다. 밧줄 26 m면 물보라 바위 꼭대기까지 넉넉하다.' },
          { if: 'released', text: '끈을 당기자 매듭이 스르르 풀려, 밧줄이 난간을 미끄러져 바다 쪽으로 떨어졌다. 아즈마야 소장이 끈 끝을 붙잡아 끌어올린다. "아래에 내려간 뒤 끈만 당기면 난간의 매듭이 풀리고, 밧줄은 따라 떨어진다. 그다음엔 밧줄과 끈을 바다에 던지면 그만이지." 그러고는 내 손을 잡아 손바닥을 펴 본다. "그러나 이 굵기의 밧줄로 24 m를 내려갔다면, 손바닥이 성치 않을 걸세. 쓸리고 물집이 잡히고."' },
        ],
        actions: [{ label: '끈을 당겨 본다', if: 'knot&!released', set: 'released', say: '바다 쪽으로 몸을 내밀고, 늘어진 끈을 아래에서 당기듯 홱 잡아당겼다.' }],
        use: { measured: { set: 'knot', say: '아즈마야 소장이 시키는 대로 잰 밧줄을 난간에 감아 매었다. "추 손잡이에 맨 것과 같은 매듭이라고 생각하게."' } } },

      // ── 東屋 ──
      { id: 'azu1', model: 'common:person', at: [3.95, 4.55], rot: 210, solid: false, opts: AZU, if: '!azu_back', name: '아즈마야 소장',
        look: '"계단이 막혔다면 남는 건 이 회랑과 저 아래 바다야. 바다 쪽 난간에 밧줄을 매고 물보라 바위까지 내려갈 수 있었을까. 그 밧줄로 한번 매어 보게."',
        looks: [{ if: 'released&!fixed|released&!palm_m', text: '"미타무라 군의 안테나를 마저 거들고, 그의 손바닥도 봐 두게. 나는 아래에 내려가 나머지 사람들 손바닥을 보고 오겠네."' },
          { if: 'released&fixed&palm_m', text: '"그럼 다녀오지." 소장은 철문 안으로 사라졌다.' }],
        actions: [{ label: '소장을 보낸다', if: 'released&fixed&palm_m', set: 'azu_back', say: '소장이 계단을 내려갔다. 한참 뒤, 철문이 다시 열렸다.' }] },
      { id: 'azu2', model: 'common:person', at: [4.77, 1.95], rot: 90, solid: false, opts: AZU, if: 'azu_back', name: '돌아온 아즈마야 소장',
        look: '소장이 숨을 고른다. “가자마 씨, 사노, 도모다 씨 부인까지 손바닥을 봤네. 줄에 쓸린 자국은 없어. 물론 손만 봐서는 모르지.”<br>“들어올 길은 해변 하나야. 거센 조류에 배도 못 대. 오는 길에 만난 건 미타무라 군과 사노뿐이었어.” 소장이 처음 적은 여섯 줄을 펴 보인다.<div class="paper"><b>구내 명부 · 이름순</b><br>가자마 · 도모다 · 미도리<br>미타무라 · 사노 · 아키</div>그 시간에 계단을 지날 수 있었는지 한 사람씩 짚어 보았다.',
        lock: {
          id: 'who', log: '도모다는 이미 숨졌다. 두 사람은 탑 밑에서 마주쳤고 계단으로 내려온 이는 없다. 네 사람의 손에도 쓸린 자국이 없다. 남은 미도리의 행방을 확인해야 한다.', type: 'text', button: '이름을 적는다', labels: ['첫째', '둘째', '셋째'], answer: '미도리', maxTries: 3,
          prompt: '그 순간 등실에 닿을 수 있었나? 계단을 쓰지 않고 내려왔다면 손에 무엇이 남았을까? 소장이 돌아와 대조한 명부를 보고 이름을 한 글자씩 적자.',
        } },
    ],
    solution: '미도리. 도모다는 바위보다 먼저 죽었다. 가자마와 미타무라는 땅울림 직후 탑 밑에서 마주쳤다. 사노와 아키는 계단으로 내려올 수 없었고(미타무라가 지켰다) 밧줄로 내려왔다면 손바닥이 성치 않았을 텐데 깨끗하다. 바깥사람은 없다. 남는 것은 가자마의 말로만 "안방에 누워 있었다"는 그의 딸 미도리.',
    hints: [
      '가방의 철사를 미타무라에게 쓰고 그의 말과 손바닥을 보세요. 바다 쪽 난간에 잰 밧줄을 써서 매고 끈을 당겨 본 뒤, 아즈마야 소장을 아래로 보내세요. 방 1에서 적은 여섯 사람의 수첩을 떠올리세요.',
      '끈을 당긴 사람은 땅울림 때 등실에 있었고, 계단으로는 아무도 내려오지 않았습니다. 그때 탑 밑에 있던 사람, 이미 죽은 사람, 손바닥이 깨끗한(밧줄로 내려오지 않은) 사람, 바깥사람을 지워 보세요. 수첩에서 자리가 "누군가의 말"뿐인 사람은 누구였나요.',
    '도모다는 바위보다 먼저 죽었고, 가자마와 미타무라는 땅울림 직후 탑 밑에서 마주쳤으며, 미타무라가 지킨 계단으로는 아무도 내려오지 않았습니다. 가자마·사노·아키·미타무라의 손바닥은 깨끗하고 바깥사람도 없습니다. 방 1에서 소장이 연필 점을 찍은 사람, 자리가 아버지의 말로만 증명된 가자마의 딸 이름을 한글 세 글자로 적으세요.',
    ],
    fragment: {
      brief: '미도리가 방에 있었다는 말은 아버지에게서만 나왔다. 관사에서 돌아온 소장은 그 방에 미도리가 없었다고 했다.',
      title: '한 사람',
      text: '"실은, 내려간 김에 옆집 가자마 씨 관사에 잠깐 실례해 들어가 봤네." 아즈마야 소장의 목소리가 바람 속에서 떨렸다. "미도리 씨는 어느 방에도 없었어."<br><br>"없었다고요?"<br><br>"그 대신 —" 소장은 철문 너머 어두운 계단 쪽을 돌아보았다. "아까 노인이 여기서 봤다는, 그 빨갛고 흐물흐물한 유령을 만났지." 그는 그 이상 말하지 않고 내 소매를 끌었다. 30 m 아래, 관사의 창 하나가 노랗게 켜져 있었다.',
    },
  });
})();
