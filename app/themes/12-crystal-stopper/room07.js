// 〈수정 마개〉 방 7: 모르트피에르 성채(성벽 안) — 1824년 소책자 단면도로 채광창의 높이를 셈하고(숫자 2칸), 들어갈 길과 때를 고른다(선택 2칸).
// 근거: design/puzzles/12-crystal-stopper.md 「방 7」, design/themes/12-crystal-stopper.md 「방 7」(28 × 30 m 가운데 성벽 안만 18 × 16 m로 잘라 냄), 원작 VII. 검사: tools/puzzles/12-crystal-stopper/room07.py
G.registerRoom('12-crystal-stopper', 7, {
  title: '모르트피에르 성채',
  place: '모르트피에르 성채',
  intro: '피카르디, 리지에 강이 고리처럼 휘감는 절벽 위의 폐성. 사냥 날 오후, 나는 성벽 틈으로 숨어들었다.',
  view: 'top', outdoor: true,
  size: [18, 16], height: 4.0, cut: 'n',   // QA 11/27: 남쪽 끝의 정문(높이 9 m)이 카메라 앞을 가려 반투명해지고 그림자로 마당을 덮었다. 북쪽에서 보면 정문과 두 탑이 화면 위쪽 배경이 된다
  floor: '#4f5a3a', floorTile: 1.2, floorStyle: 'grass',
  buildings: [{ rect: [2, 7, 7, 11], h: 3.0, roof: 'gable', roofH: 1.8, axis: 'x', wall: '#c9c3b2', roofColor: '#5a4a3a', plinth: '#9a948a', chimneys: [[6.2, 8.0]] }],   // 몰이꾼 세바스티아니의 별장
  mood: 'dusk',
  ambience: ['wind', 'bell'],
  start: [9.0, 12.4],
  startItems: ['booklet'],
  items: {
    booklet: {
      name: '1824년 소책자', model: 'booklet-1824',
      look: `<div class="paper">« Une visite à Mortepierre, 1824, avec dessins et plans » (모르트피에르 방문기, 1824년, 그림과 도면 수록) — 르 발뤼가 오말 신문 가판대에서 10수에 산 낡은 소책자.
<b>망루 단면도</b>: 지상 3층은 깎여 없어졌다. 바위를 파서 만든 지하 2층. 위층은 잔해로 메워졌고, 아래층이 고문실.
길: 담쟁이 밑 계단 → 문 → 작은 방 → 아주 두꺼운 문 → 고문실. 고문실 벽 높은 곳에 강 쪽 절벽면으로 뚫린 채광창 하나.
<b>옛 측량</b>: 망루 발치 평지는 강물에서 66 m. 고문실 바닥은 평지 아래 21.5 m. 채광창은 고문실 바닥 위 5.5 m.
전설: « La Tour des Deux-Amants » (두 연인의 탑).</div>`,
    },
  },
  props: [
    { id: 'donjon', model: 'ivy-stair', at: [13.5, 2.2], rot: 180, state: { open: 'ivy.open' }, name: '망루 잔해와 담쟁이 커튼',
      look: '거의 땅까지 깎인 망루. 담쟁이가 커튼처럼 늘어져 입구를 가렸다. 그 너머 순찰로 끝은 곧장 절벽, 60 m 넘게 아래로 리지에 강이 돈다.',
      looks: [
        { if: 'ivy.open', text: '담쟁이 뒤로 어두운 계단이 내려간다. 아래에서 사내들의 낮은 목소리, 총 개머리가 돌바닥에 닿는 소리. 세바스티아니의 세 아들이 작은 방을 지킨다.' },
        { if: 'h50', text: '채광창은 강물에서 50 m. 절벽면 오른쪽 위, 망루 바로 밑이다.' },
      ],
      actions: [{ label: '담쟁이를 살짝 걷어 본다', if: '!ivy.open', set: 'ivy.open', say: '잎을 손가락 하나만큼 젖혔다. 계단 아래 어둠에서 총을 든 사내 셋의 그림자. 곧 담쟁이를 놓았다.' }],
      lock: {
        id: 'height', log: '66 m에서 21.5 m를 빼고 5.5 m를 더한다. 강물 위 50 m라면 저 빛의 자리다.', type: 'digits', labels: ['십', '일'], answer: '50', maxTries: 3, button: '단면도와 맞춰 본다',
        prompt: '단면도에서 강물을 기준으로 평지를 놓자. 고문실 바닥은 평지에서, 채광창은 방바닥에서 잰다. 마지막 높이는 강물에서 몇 m인가?',
        then: { set: 'h50', say: '66 − 21.5 + 5.5 = 50. 강물에서 50 m. 사다리로 첫 턱까지 오르고, 나머지는 절벽을 손으로 기어오를 높이다.' },
      } },
    { id: 'gate', model: 'mortepierre-gate', at: [9.0, 16.0], rot: 180, name: '정문과 두 탑',
      look: '철판을 두르고 못을 박은 육중한 문. 안쪽에 녹슨 빗장, 그 위에 새 사슬과 자물쇠. 사냥 손님 말고는 아무도 드나들지 못한다. 오른쪽 탑 곁 성벽 틈으로는 이 마당까지만 들어올 수 있다.' },
    { id: 'bush', model: 'laurel-bush', at: [8.0, 9.6], rot: 30, name: '별장 곁 월계수 덤불',
      look: '세바스티아니 별장 곁의 짙은 월계수·회양목 덤불. 몸을 숨기기 좋다.',
      looks: [{ if: 'heard', text: '사냥 날 오후, 덤불에서 들은 후작의 말이다. 그날 밤 열 시에 다시 오겠다고 했다.<br><br>« Ce soir… à dix heures, je reviendrai… »<br>« La trappe est là… »<br>(오늘 밤 열 시에 다시 오지… 바닥 문은 저기…)' }],
      actions: [{ label: '덤불에 숨어 기다린다', if: '!heard', set: 'heard', say: '키 크고 창백한 신사가 세바스티아니와 걷는다.<br><br>« Ce soir… à dix heures, je reviendrai… »<br>« La trappe est là… »<br>(오늘 밤 열 시에 다시 오지… 바닥 문은 저기…)<br><br>낮엔 절벽 길까지 몰이꾼과 사냥개로 찬다.' }],
      lock: {
        need: { after: 'height', proof: 'heard', say: '단면도에서 창까지의 거리를 재고 덤불에 숨어 후작의 이야기를 들어 보자.' },
        id: 'route', log: '정문은 사슬, 샛길은 아들 셋이 막는다. 사냥이 끝나고 후작이 돌아올 밤 10시에 강 쪽 절벽으로 간다.', type: 'choice', labels: ['들어갈 길', '때'],
        slotOptions: [['정문', '성벽 틈', '담쟁이 계단', '강 쪽 절벽'], ['사냥하는 낮', '밤 열 시']],
        answer: ['강 쪽 절벽', '밤 열 시'], maxTries: 3, button: '계획을 정한다',
        prompt: '열린 틈만 보고 가면 마당에서 막힌다. 후작의 말과 사냥개, 몰이꾼이 지키는 자리를 맞춰 고문실로 갈 길과 때를 고르자.',
      } },
    { model: 'laurel-bush', at: [1.5, 12.6], rot: 120, deco: true },
    { model: 'laurel-bush', at: [15.6, 11.8], rot: 200, deco: true },
    { id: 'citerne', model: 'citerne', at: [10.5, 9.0], rot: 0, name: '저수조',
      look: '백악으로 쌓은 저수조. 녹슨 창살 밑 검은 물. 돌을 떨어뜨리니 한참 뒤 퐁 소리.' },
    { model: 'chapel-arcade', at: [4.6, 3.2], rot: 15, deco: true },
    { model: 'tether-borne', at: [12.4, 12.6], rot: 20, deco: true },
  ],
  solution: '높이는 50(66 − 21.5 + 5.5). 결론은 강 쪽 절벽 / 밤 열 시. 정문은 사슬로 잠겼고 성벽 틈은 이 마당까지만, 담쟁이 계단 아래 작은 방은 총을 든 세 아들이 지킨다. 후작은 밤 열 시에 돌아오고, 낮의 절벽 길은 몰이꾼과 사냥개로 가득하다.',
  hints: [
    '가방의 소책자를 읽고 망루 잔해를 조사하세요. 덤불에 숨어 기다리면 누가 지나갑니다. 담쟁이 뒤도 살짝 걷어 보세요.',
    '단면도의 세 수치를 이어 보세요. 평지의 높이에서 고문실의 깊이를 빼고 채광창의 높이를 더하면 됩니다. 길은 정문(사슬), 성벽 틈(마당까지), 담쟁이 계단(세 아들)을 하나씩 지워 보세요.',
    '높이는 세 수치를 단면도에서 읽어 계산해 두 자리로 적으세요. 길은 정문, 성벽 틈, 담쟁이 계단이 막히거나 지켜지고 있다는 점에서 남는 길을, 때는 후작이 돌아오는 시각과 낮의 절벽 길이 어떤지에서 정하면 됩니다.',
  ],
  fragment: {
    brief: '물 위로 빛 한 줄기가 샌다. 단면도의 높이와 맞는다. 후작이 돌아올 때에 맞춰 강 쪽으로 돌아가자.',
    title: '사냥 날',
    text: '밤 아홉 시가 넘어 우리는 강으로 내려갔다. 르 발뤼와 그로냐르가 사다리 넷을 이어 15 m짜리를 만들어 강 한가운데 세우고, 보트 앞머리를 가로대 사이에 끼워 고정했다. 나는 허리에 가는 밧줄을 감고 올랐다. 첫 턱까지는 사다리, 그다음은 백악의 작은 홈과 뿌리 덤불뿐이다.<br><br>얼음 같은 안개가 골짜기에서 올라왔다. 오른쪽 위, 강물에서 50 m쯤 되는 곳에 빛 한 줄기가 새어 나왔다.',
  },
});
