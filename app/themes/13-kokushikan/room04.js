// 〈흑사관〉 방 4: 대계단 뒤 — 먼지 발자국을 재어 인형의 걸음 다이얼을 맞추고(숫자 2칸), 실 잠금을 재현해 인형이 미끼였음을 가린다(선택형 3칸).
// 2장 되돌아오기: 방 6의 円華窓 해독 메모(behindnote)를 들고 오면 빈방 판벽을 부숴 잘린 현($strings)과 『死の舞踏』.
// 근거: design/puzzles/13-kokushikan.md 「방 4」, design/themes/13-kokushikan.md 「방 4」, 원작 一-二·五-一·六-二.
// 검사: tools/puzzles/13-kokushikan/room04.py
G.registerRoom('13-kokushikan', 4, {
  title: '대계단 뒤',
  place: '테레즈 인형의 방',
  intro: '‘해부도’ 바로 뒤, 복도 끝의 두 방. 헤롯 부조 문은 안에서 잠겨 열쇠가 꽂힌 채다.',
  size: [10, 6.4], height: 4.5, view: 'top',
  floor: '#6a5038', floorTile: 0.6, floorStyle: 'boards', wall: '#c9bfae', skirting: 0x5a4028,
  mood: 'lamp',
  ambience: ['clock'],
  lights: [{ at: [7.4, 3.0, 2.2], color: '#ffaa5f', power: 0.8, range: 5 }, { at: [5.0, 2.5, 5.4], color: '#ffb35c', power: 0.8, range: 4 }],
  start: [8.6, 5.5],
  startItems: ['thread'],
  partitions: [
    { from: [4.6, 0], to: [4.6, 4.4], h: 2.4 },
    { from: [0, 4.4], to: [10, 4.4], gaps: [[2.4, 3.4], [5.7, 6.7]], h: 2.4 },
  ],
  items: {
    thread: { name: '실타래', icon: '🧵', look: '구마시로에게서 얻은 질긴 무명실. 손에 든 채 열쇠를 조사하면 감는다.' },
    tape: { name: '줄자', icon: '📏', look: '구마시로의 줄자. 손에 든 채 바닥을 조사하면 잰다.' },
    dance: { name: '홀바인 『죽음의 무도』(1538)', model: 'dance-of-death',
      look: `<div class="paper">갈색 송아지 가죽, 리옹 초판. 해골이 기사를 꿰는 그림 위 여백에 디그스비의 영문 자필:
<b>Quean locked in Kains. Jew yawning in knot. Knell karagoz! Jainists underlie below inferno.</b>

아래 여백에 같은 손의 표(평문 → 암호):
자음 b c d f g h j k l m n p q r s t v w x y z
　　 p q r s t v w x y z b n m l k j h g f d e
모음 a e i o u
　　 e i o u a</div>` },
  },
  props: [
    // ── 복도와 문 ──
    { id: 'door', model: 'herod-relief-door', at: [6.2, 4.4], rot: 0, state: { hole: 'hole' }, name: '헤롯 부조 문',
      look: '‘헤롯 왕의 베들레헴 영아 학살’ 부조. 꿈쩍도 않는다. 열쇠구멍 너머로 안쪽에 꽂힌 긴 자루 열쇠가 보인다.',
      looks: [{ if: 'hole', text: '부조를 살리려고 맨 아래 판자에 네모 구멍을 냈다. 기어서 드나든다.' }],
      actions: [{ label: '아래 판자를 잘라 기어 들어간다', if: '!hole', set: 'hole', say: '구마시로가 톱으로 맨 아래 판자를 네모나게 잘라 냈다. 엎드려 기어 들어갔다.' }] },
    { id: 'key', model: 'long-shank-key', at: [6.6, 4.28], y: 1.0, rot: 180, state: { thread: 'wound' }, if: 'hole', name: '안쪽에 꽂힌 긴 자루 열쇠',
      look: '장식 달린 긴 자루 열쇠, 걸쇠는 내려가 있다. 고리에 실이 쓸린 자국이 셋: 고리 왼쪽 바깥, 고리 아래, 오른쪽 위에서 왼쪽 뿌리로 비스듬히. 쓸린 자리마다 끊긴 무명 보풀이 걸렸다.',
      looks: [{ if: 'wound', text: '자국대로 실을 감았다. 왼쪽으로 한 바퀴, 아래로 떠서 오른쪽, 위에서 왼쪽 뿌리에 건다. 남은 실은 인형 몸통에, 끝은 열쇠구멍으로 복도에.' }],
      use: { thread: { set: 'wound', say: '고리의 쓸린 자국을 그대로 따라 실을 감고, 남은 실을 인형 몸통에 맨 뒤 끝을 열쇠구멍으로 복도에 내보냈다.' } } },
    { model: 'rotary-switch', at: [5.1, 4.4], rot: 180, deco: true },

    // ── 인형 방 ──
    { id: 'dust', model: 'dust-footprints', at: [7.3, 2.2], rot: 0, name: '먼지 위 발자국',
      look: '먼지가 얇게 앉은 마루. 보통의 세 배 되는 인형 발자국이 문과 창 사이를 두 번 오갔고(넷 줄), 한 줄은 문에서 지금 인형이 선 자리로 간다. 사람 발자국은 하나도 없다. 창 밑에 나란한 두 발 — 출발 자국.',
      looks: [{ if: 'measured', text: '줄자: 창 밑 출발 자국 앞끝에서 문지방까지 4.0 m. 걸음 간격은 오른발이든 왼발이든 50 cm로 고르다.' }],
      use: { tape: { set: 'measured', say: '출발 자국에서 문지방까지 줄자를 늘였다. 4.0 m, 걸음은 50 cm.' } } },
    { model: 'twin-shutter-window', at: [7.4, 0], rot: 0, deco: true },
    { id: 'doll', model: 'therese-automaton', at: [9.4, 3.4], rot: -90, if: '!back|!wound', state: { open: 'back' }, name: '테레즈 자동인형',
      look: '키 다섯 자 반, 밀랍 얼굴, 청람색 주름 스커트, 곱슬 금발. 발바닥이 보통의 세 배다.',
      looks: [{ if: 'back', text: '등판 양문 안: 톱니, 방향타 장치, 방사형 놋쇠 막대, 태엽, 제동기. 방울은 어디에도 없다. 할 수 있는 일은 걷기·멈추기·손 흔들기·쥐었다 놓기뿐, 손목은 돌지 않는다. 걸음 다이얼 명판: "첫걸음은 오른발. 정한 걸음 수만큼 걷고 멈춘다. 왼발로 멈추면 오른발 끝이 걸려 왼발을 축으로 돌아선다."' }],
      actions: [
        { label: '등판 양문을 연다', if: '!back', set: 'back', say: '등판이 양쪽으로 열렸다. 기계 냄새, 방울은 없다.' },
        { label: '구마시로에게 줄자를 빌린다', if: '!got_tape', give: 'tape', say: '"재 보시게."' },
      ] },
    { id: 'doll2', model: 'therese-automaton', at: [9.4, 3.4], rot: -90, if: 'back&wound', opts: { open: true }, name: '테레즈 자동인형(실험)',
      look: '실을 매단 채 창 밑 출발 자국에 세웠다. 등판 안 걸음 다이얼을 돌려 걸음 수를 정한다. 첫걸음은 오른발, 왼발로 멈춰야 돌아선다.',
      actions: [{ label: '구마시로에게 줄자를 빌린다', if: '!got_tape', give: 'tape', say: '"재 보시게."' }],
      lock: {
        id: 'dial', log: '문지방까지 4 m다. 보폭은 50 cm이니 여덟 걸음째 왼발이 닿는다. 이제 실을 걸고 다시 걸려 보자.', type: 'digits', labels: ['십', '일'], answer: '08', maxTries: 5, button: '걸음 수를 맞춘다',
        prompt: '먼지 위 보폭을 따라 다이얼을 맞추자. 인형이 문지방에 왼발을 디디고 멎으려면 몇 걸음일까?',
        then: { set: 'walked', say: '인형이 여덟 걸음을 걸어 문지방에서 왼발로 멈췄다. 오른발 끝이 문지방에 걸리자 몸이 돌며 문과 나란히 걸어간다. 실이 당겨지고 — 딸깍, 열쇠가 돌아 걸쇠가 내려갔다. 실은 그 순간 끊겼다. 복도에서 실 끝을 당기면 흔적도 없다.' },
      } },

    // ── 빈방(창 없음)과 이중벽 ──
    { id: 'wall', model: 'double-wall-strings', at: [4.6, 2.2], rot: -90, state: { broken: '$strings' }, name: '빈방 동쪽 판벽',
      look: '창 하나 없는 칠흑의 빈방. 인형 방과 맞댄 이 벽만 판벽 아래가 두드리면 통통 울린다.',
      looks: [{ if: '$strings', text: '뜯어낸 판벽 속 공동에 양금의 잘린 현이 수십 가닥 늘어졌다. 놋쇠·은 현이 서로 닿아 떨린다. 사람들이 들은 인형의 방울 소리는 이것이다.' }],
      actions: [
        { label: '벽가를 걸어 본다', say: '마루가 울릴 때마다 벽 속에서 리린, 리린. 방울 같은 소리.' },
        { label: '판벽을 뜯어낸다', if: 'has:behindnote&!$strings', set: '$strings', give: 'dance', say: 'Behind stairs. 판벽을 뜯자 잘린 현들이 미친 새처럼 울었다. 공동 바닥에 갈색 가죽 책 한 권 — 홀바인 『죽음의 무도』.' },
      ] },
    { id: 'kumashiro', model: 'common:person', at: [3.0, 5.6], rot: 90, if: 'walked',
      opts: { top: 'coat', topColor: '#2c2c30', bottom: 'pants', bottomColor: '#26262a', hat: 'bowler', hatColor: '#1e1e22', height: 1.72 },
      name: '구마시로 수사국장',
      look: '"인형이 잠갔다? 그럼 인형이 범인이오?"',
      lock: {
        id: 'doll', log: '인형이 걸으며 실을 당기면 잠긴다. 하지만 손목은 돌지 않아 칼을 쓸 수 없다. 등판을 열어 봐도 방울은 없다.', type: 'choice', labels: ['문을 잠근 것', '인형 속에 없는 것', '인형이 못 하는 일'], button: '수첩에 적는다',
        slotOptions: [['실과 걸어간 인형', '안에 있던 사람', '인형 혼자 손으로', '열쇠 장치'], ['방울', '태엽', '톱니', '제동기'], ['칼 쓰기', '걷기', '멈추기', '쥐었다 놓기']],
        answer: ['실과 걸어간 인형', '방울', '칼 쓰기'], maxTries: 3,
        prompt: '열쇠 고리의 보풀과 인형의 마지막 걸음을 연결하자. 등판 안에 없던 부품과 이 손으로 할 수 없는 일은 무엇일까?',
      } },
  ],
  solution: '08 / 실과 걸어간 인형 / 방울 / 칼 쓰기. 4.0 m ÷ 50 cm = 8걸음, 여덟째는 왼발입니다. 사람 발자국은 없고 손목은 돌지 않으며 열쇠는 평범하니, 바깥에서 실을 매고 인형을 걷게 해 잠갔습니다. 등판 안엔 방울이 없고, 할 수 있는 건 걷기·멈추기·손 흔들기·쥐었다 놓기뿐입니다.',
  hints: [
    '문 아래로 기어 들어가 먼지 발자국과 열쇠, 인형의 등을 보세요. 열쇠 고리의 쓸린 자국은 실이 지나간 길입니다.',
    '줄자로 출발 자국에서 문지방까지 재고, 인형 명판의 "첫걸음 오른발, 왼발로 멈추면 돌아선다"를 함께 보세요. 실을 감은 뒤 걸음 수를 맞추면 무엇이 잠갔는지 보입니다.',
    '다이얼은 출발 자국에서 문지방까지의 거리를 인형의 한 걸음 길이로 나눈 걸음 수를 두 자리로 적으세요. 인형은 오른발로 첫걸음을 내딛고 왼발로 멈추면 돌아섭니다. 문을 잠근 것은 사람 발자국이 없고 열쇠 고리가 쓸린 흔적에서, 인형 속에 없는 것과 못 하는 일은 명판의 설명과 등판 안쪽에서 정하세요.',
  ],
  fragment: {
    brief: '문은 재현한 대로 잠겼다. 그러나 방울 소리는 어디서 났나? 갑옷 회랑에서 숨소리가 들린다는 전갈이 왔다.',
    title: '방울 없는 인형',
    text: '인형은 누군가의 미끼였다. 그렇다면 그 밤 사람들이 들었다는 방울 소리는 어디서 났나. 빈방 벽가를 걸으면 리린, 리린 — 그 까닭은 아직 모른다.<br><br>그때 2층에서 하인 쇼주로가 뛰어 내려왔다. "에키스케가 안 보입니다. 갑옷 회랑 쪽에서 숨소리가…"',
  },
});
