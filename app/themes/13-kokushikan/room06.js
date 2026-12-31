// 〈흑사관〉 방 6: 종루 — 十二宮 円華窓을 해독표로 풀고(글자 12칸 → behindnote), 소리 셋의 정체를 가린다(선택형 3칸, 2장 결론).
// 2장 되돌아오기: behindnote 를 들고 방 4 빈방 판벽을 부숴야($strings) 支倉이 올라온다.
// 근거: design/puzzles/13-kokushikan.md 「방 6」, design/themes/13-kokushikan.md 「방 6」, 원작 二-二·二-三·三-一·五-一(fig29·fig32)·七-二.
// 검사: tools/puzzles/13-kokushikan/room06.py
G.registerRoom('13-kokushikan', 6, {
  title: '종루',
  place: '카리용실',
  intro: '가리비처럼 오목한 타원 벽, 측백나무 판자 바닥, 남쪽 벽을 파낸 칸 속의 건반. 천장 둥근 구멍 위 긴 공간 양 끝에 12궁 장미창이 빛난다.',
  size: [8, 6], height: 7, view: 'fp', stand: [4.0, 2.2], face: 's',
  floor: '#b08a5a', floorTile: 0.5, floorStyle: 'boards', wall: '#b8b2a4', skirting: 0x7a6a50,
  mood: 'dusk',
  ambience: ['bell', 'wind'],
  lights: [{ at: [4.0, 6.0, 5.6], color: '#c8a0d8', power: 0.8, range: 6 }, { at: [4.0, 6.0, 0.4], color: '#a0b0d8', power: 0.5, range: 5 }],
  start: [4.0, 2.2],
  startItems: ['zcard'],
  items: {
    zcard: { name: '해독 카드(내 수첩)', model: 'zodiac-cipher-card',
      look: `<div class="paper"><b>별 무리 모양 → 헤브라이 문자 → 라틴 글자</b>
세 갈래 촛대 ש = S · 갈고리 ל = L · Y자 ע = Aa · 큰 낫 י = I
어깨동무한 둘 ה = H · 붉은 눈 하나 א = A · 물고기 נ = N · 물병 ת = T

<b>선 기호(프리메이슨 피그펜)</b> — 칸을 두른 선만 그린다
격자 ┼ 하나:  A F B / G D H / I E C
점 찍은 격자:  N Q T / S R U / O V P
(X자 칸 J K L M · W X Y Z 는 이번엔 쓰지 않는다)</div>` },
    fiber: { name: '용설란 섬유', model: 'agave-fiber', look: '가운데 문 경첩께에 떨어져 있던 연갈색 섬유. 물을 먹으면 크게 오그라든다. 손에 든 채 틈이나 손잡이를 조사하면 끼우거나 감는다.' },
    sig: { name: '노부코의 서명(구마시로의 수첩)', model: 'nobuko-signature', look: '정신이 든 노부코에게 이름을 쓰게 한 수첩. 흔들린 연필 세로쓰기: ‘후리야기 노부코’. 가미타니가 아니다.' },
    behindnote: { name: '장미창 해독 메모', icon: '🗒️', look: 'BEHIND STAIRS — 계단 뒤. 대계단 뒤 인형 방 옆 빈방, 걸으면 리린 울리던 그 벽.' },
  },
  props: [
    // ── 북쪽 타원 벽 ──
    { id: 'cdoor', model: 'tower-center-door', at: [4.0, 0], rot: 0, state: { open: 'copen' }, opts: { fiber: true }, name: '가운데 큰 문',
      look: '나중에 벽을 잘라 낸 높이 3 m 남짓의 달걀빛 문. 문 끝과 문틀을 용설란 섬유가 잇고 있다 — 젖은 섬유가 오그라들며 문을 서서히 끌어 닫았다. 높은 곳에 흰 종이.',
      actions: [{ label: '문을 연다 / 닫는다', toggle: 'copen', say: '무거운 문이 경첩에서 삐걱였다.' }] },
    { id: 'sylph', model: 'elemental-warning', at: [4.0, 0.08], y: 2.6, rot: 0, opts: { kind: 'sylphus' }, name: '흰 종이',
      look: '각진 고딕 글씨: ‘Sylphus Verschwinden’ — 바람의 정령은 사라져라. 원래 여성형 Sylphe를 남성형으로 바꿔 썼다.' },
    { model: 'zodiac-rose-window', at: [4.0, 0], rot: 0, deco: true },
    { id: 'agave', model: 'agave-fiber', at: [3.3, 0.15], rot: 0, take: 'fiber', name: '경첩께의 섬유 부스러기', look: '연갈색 섬유가 몇 가닥 떨어져 있다.' },

    // ── 남쪽: 건반과 창 ──
    { id: 'rose', model: 'zodiac-rose-window', at: [4.0, 6.0], rot: 180, state: { sealed: 'sealed' }, name: '12궁 장미창(앞)',
      look: `가운데 칸이 양자리가 아니라 <b>염소자리</b>이다. 그림 칸마다 본판과 떨어진 가는 틈이 있어 종이 울리면 떨린다.
· 별 무리 칸: 궁수자리 세 갈래 촛대 · 전갈자리 갈고리 · 처녀자리 Y자 · 사자자리 큰 낫 · 쌍둥이자리 어깨동무한 둘 · 황소자리 붉은 눈 하나 · 물고기자리 물고기 · 물병자리 물병
· 선 기호 칸: 염소자리 └ 꺾쇠 · 천칭자리 □ 네모 · 게자리 점 찍은 □ · 양자리 Π
· 흰 지그재그 틈: 가운데 염소자리에서 나와 양자리 → 쌍둥이자리 → 사자자리 → 물고기자리 → 천칭자리 → 궁수자리 → 물병자리 → 황소자리 → 다시 사자자리 → 게자리 → 궁수자리에서 끝난다.`,
      looks: [{ if: 'sealed', text: '틈마다 용설란 섬유를 끼워 막았다. 그림 칸이 더는 떨리지 않는다.' }],
      use: { fiber: { set: 'sealed', say: '그림 칸의 틈에 섬유를 끼워 막았다. 오후 2시 반에 누군가 한 일과 같다.' } },
      lock: {
        id: 'rose', log: '별자리마다 흰 틈을 따라가면 BEHINDSTAIRS가 된다. 계단 뒤를 살펴보라는 말이다.', type: 'text', labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], answer: 'BEHINDSTAIRS', maxTries: 5, button: '창을 읽는다',
        prompt: '본의 왼쪽 위에서 출발해 흰 선을 따라가자. 선 기호는 점의 유무와 테두리 모양을 보고, 별 무리는 그림을 보고 한 칸씩 영문으로 옮긴다.',
        then: { give: 'behindnote', say: 'Behind stairs — 계단 뒤. 대계단 뒤, 인형 방 옆 빈방의 울리는 벽이다.' },
      } },
    { id: 'clavier', model: 'carillon-clavier', at: [4.0, 5.55], rot: 180, state: { played: 'played' }, name: '카리용 건반',
      look: '벽 칸 속 막대 건반 25개와 페달 8개, 종 33개. 음역은 두 옥타브뿐이다. 2시 반에는 이 건반으로 칠 수 없는, 가장 높은 종보다 한 옥타브 위의 소리가 났다. 칸 천장에 겨울잠 자는 박쥐.',
      actions: [
        { label: '시편 91편을 친다', if: '!sealed&copen', set: 'played', say: '가장 높은 종도 두 옥타브 안. 문이 열려 있으니 굉음이 방 안에 흩어진다.' },
        { label: '시편 91편을 친다 (문 닫힘)', if: '!copen', set: 'played', say: '가운데 문이 닫히자 오목한 타원 벽이 오목거울처럼 굉음을 건반 앞 오른쪽 귀로 모았다. 귀가 먹먹하고 몸이 저절로 왼쪽으로 기운다.' },
        { label: '창 틈을 막고 다시 친다', if: 'sealed', say: '같은 건반인데 한 옥타브 위 소리! 각기둥 공간의 한쪽 끝이 막혀 한쪽 닫힌 관이 되자 배음이 울린다.' },
      ] },
    { model: 'carillon-bells', at: [4.0, 4.4], y: 2.3, rot: 180, deco: true },
    { id: 'stool', model: 'swivel-stool', at: [4.0, 4.75], rot: 180, name: '둥근 회전의자',
      look: '오른나사가 끝까지 조여져 가장 낮다. 왼쪽으로 돌았다면 나사가 풀려 올라와 있어야 한다. 그런데 노부코는 왼쪽으로 기울며 뒤로 쓰러져 있었다.' },
    { id: 'dagger', model: 'yoroidoshi', at: [3.6, 4.3], rot: 40, name: '갑옷뚫이 단도',
      look: '노부코가 쓰러진 채 쥐고 있던 기름기 뜬 단도. 성관에 하나뿐인 것. 옷코쓰: "노부코 씨 몸엔 상처가 없소. 약 흔적도 없고. 발작과 피로요."' },
    { id: 'kumashiro', model: 'common:person', at: [6.6, 2.0], rot: -100,
      opts: { top: 'coat', topColor: '#2c2c30', bottom: 'pants', bottomColor: '#26262a', hat: 'bowler', hatColor: '#1e1e22', height: 1.72 },
      name: '구마시로 수사국장',
      look: '“노부코를 방으로 옮겼소. 깨자마자 제 이름을 쓰랬더니, 보시오.” 국장이 수첩을 내민다. 카리용은 무거워 그녀 힘으론 세 번만 울려도 녹초가 된단다.',
      actions: [{ label: '수첩을 받아 본다', if: '!got_sig', give: 'sig', say: '‘후리야기 노부코’. 비서 가미타니 노부코가 주인집 성을 썼다.' }] },
    // ── 빈방의 현을 확인한 뒤 올라온다 ──
    { id: 'hazekura', model: 'common:person', at: [1.6, 2.4], rot: 100, if: '$strings',
      opts: { top: 'coat', topColor: '#3a3634', bottom: 'pants', bottomColor: '#2e2b2a', hat: 'bowler', hatColor: '#2a2624', glasses: true, height: 1.70 },
      name: '하제쿠라 검사',
      look: '"벽 속에서 현이 나왔다지. 오늘 이 성에서 울린 것들을 정리해 주게."',
      lock: {
        id: 'sounds', log: '방울처럼 운 건 벽 속 잘린 현이다. 창틈을 막자 같은 건반이 한 옥타브 높게 울렸다. 오른쪽 귀에 굉음이 모이면 몸은 왼쪽으로 기운다.', type: 'choice', labels: ['인형의 방울 소리', '두 옥타브를 넘은 종소리', '노부코가 왼쪽으로 쓰러진 까닭'], button: '수첩에 적는다',
        slotOptions: [['벽 속 잘린 현', '인형 속 방울', '카리용', '빗방울'], ['창 틈을 막았다', '종을 더 달았다', '다른 사람이 쳤다', '바람'], ['오른쪽 귀에 모인 굉음', '단도에 찔려서', '의자가 왼쪽으로 돌아서', '약 기운']],
        answer: ['벽 속 잘린 현', '창 틈을 막았다', '오른쪽 귀에 모인 굉음'], maxTries: 3,
        prompt: '방울 없는 인형, 가장 높은 종보다 한 옥타브 높은 소리, 왼쪽으로 쓰러진 노부코. 벽 속과 창틈과 귀에 각각 무슨 일이 있었나?',
      } },
  ],
  solution: 'BEHINDSTAIRS / 벽 속 잘린 현 / 창 틈을 막았다 / 오른쪽 귀에 모인 굉음. 염소자리 └=B, 양자리 Π=E, 쌍둥이자리 H, 사자자리 I, 물고기자리 N, 천칭자리 □=D, 궁수자리 S, 물병자리 T, 황소자리 A, 사자자리 I, 게자리 점□=R, 궁수자리 S. 인형엔 방울이 없고 빈방 벽 속 현이 울렸습니다. 틈을 막으면 한 옥타브 위가 납니다. 문이 닫히면 오목 벽이 굉음을 오른쪽 귀로 모아 몸이 왼쪽으로 기웁니다(의자는 끝까지 조여져 돌지 않았고, 상처도 약도 없었다).',
  hints: [
    '장미창 그림 칸마다 해독 카드의 두 표로 글자를 찾고, 가운데 칸에서 시작하는 흰 틈의 차례대로 이으세요. 소리 문제는 건반, 회전의자, 가운데 문의 섬유, 단도를 보세요.',
    '선 기호는 격자 칸을 두른 선이니 칸의 어느 변에 선이 있는지가 글자를 정합니다(└ 는 격자 오른쪽 위 칸). 별 무리 칸은 헤브라이 문자 줄을 그대로 쓰세요. 창을 읽은 뒤 그 말이 가리키는 곳의 벽을 확인하고 오면 하제쿠라가 올라옵니다.',
    '흰 틈 차례로 염소 └=B, 양 Π=E, 쌍둥이 H, 사자 I, 물고기 N, 천칭 □=D — BEHIND, 이어서 STAIRS(계단)입니다. 소리: 인형 속엔 방울이 없고 벽 속 현이 울렸습니다. 섬유로 창 틈을 막고 치면 한 옥타브 위가 나고, 문을 닫고 치면 오목 벽이 굉음을 오른쪽 귀로 모읍니다.',
  ],
  fragment: {
    brief: '벽과 창과 문이 소리를 바꿨다. 그중에는 없는 방울을 들은 일도 있었다. 집사는 시계실 철책의 열쇠를 지녔다.',
    title: '소리 셋',
    text: '벽 속의 현, 막힌 창의 배음, 오목 벽이 모은 굉음. 오늘 이 성에서 울린 것은 모두 사람이 꾸민 소리였다. 그리고 그 소리들 한가운데에 매번 노부코가 있었다. 깨어난 그녀는 제 이름을 ‘후리야기 노부코’라고 썼다.<br><br>밤 여덟 시. 떠났다던 오시카네 쓰타코를 찾아 대계단을 다 오른 정면, 고대 시계실의 철책문 앞에 섰다. 순회 열쇠는 집사 다고 신사이만이 갖고 있다.',
  },
});
