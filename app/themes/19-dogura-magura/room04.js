// 〈도구라 마구라〉 방 4: 6호실(아침 7시) — 若林의 "6개월 전, 그 뒤로 이 병원에"와 附添 일지·바닥의 새 자국을 견주어 그녀가 이 방에 든 때와 지시한 사람을, 두드림 자국으로 그녀가 부르는 방을 가린다(선택 3칸).
// 근거: design/puzzles/19-dogura-magura.md 「방 4」, design/themes/19-dogura-magura.md 「방 4」·0절(모요코는 인물 소품 없음, 목소리만), 원작 구간 1·2(「お兄さま」, 許嫁, 「ちょうど六個月以前」), 구간 10(正木: 어젯밤까지 빈방). 검사: tools/puzzles/19-dogura-magura/room04.py
// 되돌아가기 자리(3장 ← 방 8): 遺髪(ihatsu)을 들고 오면 칸막이 경첩의 머리카락과 견주어 kami 를 준다 → 방 8 결론.
// 수위: 칸막이 앞까지만. 침대는 놓지 않는다(엔진이 장식에 뒤지기 행동을 붙이므로). 그녀의 외모는 쓰지 않는다.
G.registerRoom('19-dogura-magura', 4, {
  title: '6호실',
  place: '6호실',
  intro: '7호실과 똑같은 콘크리트 방, 흰 무명 칸막이가 안쪽을 가렸다. 칸막이 너머에서 밤새 들리던 그 목소리가 잠꼬대처럼 흐느낀다.',
  view: 'fp', stand: [1.82, 2.6], face: 'n',
  size: [3.64, 3.64], height: 3.6, cut: 's',
  floor: '#8d8a82', floorStyle: 'tile', floorTile: 1.82, wall: '#56605f', skirting: 0x3f4847,
  mood: 'dusk',
  ambience: ['clock'],
  lights: [
    { at: [2.73, 2.4, 0.6], color: '#eef2f0', power: 0.8, range: 5 },
    { at: [1.82, 2.6, 2.6], color: '#f2efe6', power: 0.2, range: 4 },
  ],
  start: [1.82, 2.6],
  items: {
    kami: {
      name: '경첩의 머리카락', model: 'hanshi-tissues',
      look: '6호실 칸막이 경첩에 걸려 있던 긴 검은 머리카락을 한지에 싼 것. 유품 머리카락 꾸러미의 머리와 길이·빛깔·윤기, 칼로 자른 단면까지 같다.',
    },
  },
  props: [
    { model: 'jinzoseki-floor', at: [0.91, 0.91], rot: 0, deco: true },
    { model: 'jinzoseki-floor', at: [2.73, 0.91], rot: 0, deco: true },
    { model: 'jinzoseki-floor', at: [2.73, 2.73], rot: 0, deco: true },
    { id: 'yuka', model: 'jinzoseki-floor', at: [0.91, 2.73], rot: 0, name: '문에서 칸막이까지의 바닥',
      look: '옅은 먼지 위로 새 바퀴 자국 두 줄이 문에서 칸막이 너머로 이어진다. 칸막이 다리 자국도 갓 찍혔다.' },
    { model: 'ward7-wall', at: [0.91, 0], rot: 0, opts: { window: false }, deco: true },
    { model: 'ward7-wall', at: [2.73, 0], rot: 0, opts: { glass: 'day' }, deco: true },
    { model: 'ward7-wall', at: [3.64, 0.91], rot: -90, opts: { window: false, knock: true }, deco: true },
    { id: 'eastwall', model: 'ward7-wall', at: [3.64, 2.73], rot: -90, opts: { window: false, knock: true }, name: '동쪽 벽',
      look: '두꺼운 콘크리트 벽. 맨손으로 두드린 희뿌연 자국이 갓 생긴 듯 하얗다. 서쪽 벽과 북쪽 벽엔 그런 자국이 없다.' },
    { model: 'ward7-wall', at: [0, 0.91], rot: 90, opts: { window: false }, deco: true },
    { model: 'ward7-wall', at: [0, 2.73], rot: 90, opts: { window: false }, deco: true },
    { model: 'ward7-wall', at: [2.73, 3.64], rot: 180, opts: { window: false }, deco: true },
    { model: 'bare-bulb', at: [1.82, 1.82], y: 2.94, rot: 0, deco: true },
    { id: 'screen', model: 'attendant-screen', at: [1.04, 1.3], rot: 0, name: '흰 무명 칸막이',
      look: '너머에서 쉰 목소리가 잠꼬대처럼 부른다. “언니…… 미안해요……” 칸막이 너머로는 들어가지 않는다. 가운데 경첩에 긴 검은 머리카락 몇 올이 걸려 있다.',
      looks: [{ if: 'has:ihatsu', text: '해부실에서 가져온 유품 머리카락 꾸러미가 떠오른다. 경첩에는 그 긴 검은 머리카락 몇 올이 그대로 걸려 있다.' }],
      actions: [{ label: '유품 머리카락과 견주어 본다', if: 'has:ihatsu&!got_kami', give: 'kami', say: '길이도 빛깔도 윤기도 같다. 몇 올은 끝이 칼로 자른 듯 고르고, 유품 머리카락의 단면과 꼭 같은 높이에서 잘렸다.' }] },
    { id: 'screen2', model: 'attendant-screen', at: [2.6, 1.3], rot: 0, name: '칸막이 오른쪽',
      look: '흰 무명 칸막이. 그 너머로는 들어가지 않는다. 잠꼬대가 잦아들고 고른 숨소리만 남는다.' },
    { id: 'isu', model: 'rattan-chair', at: [3.0, 3.0], rot: -90, name: '간병인의 의자',
      look: '옥색 앞치마를 두른 간병 할멈이 앉았던 등의자. 일지 한 권이 놓여 있다.' },
    { id: 'nisshi', model: 'taiji-no-yume', at: [3.0, 3.0], y: 0.44, rot: -90, name: '간병 일지',
      look: '<div class="paper">6호 간병 일지<br>19일 밤　입실(와카바야시 선생 지시)　침대와 칸막이 들여놓음<br>20일 아침　눈뜨심　“오라버니” 하며 자주 옆방 벽을 두드리심</div>쓴 것은 이 두 줄뿐이다.' },
    { id: 'door', model: 'ward7-door', at: [0.91, 3.64], rot: 180, opts: { knob: true }, name: '문가의 와카바야시',
      look: '와카바야시가 문가에서 낮게 말한다. “당신의 단 하나뿐인 사촌 누이이자, 당신과 정혼한 사이입니다.” 다이쇼 15년 4월 26일, 혼례 전날 밤의 일. 꼭 6개월 전이고, 그 뒤로 내내 이 병원에 계셨다고.',
      lock: {
        id: 'room6', log: '6호실의 여인은 어젯밤에 들었고, 와카바야시의 지시로 옮겨졌다. 그녀가 부르는 사람은 7호실에 있었다.', type: 'choice', labels: ['그녀가 이 방에 든 때', '옮기라고 한 사람', '그녀가 부르는 사람이 있는 방'],
        slotOptions: [['반년 전', '한 달 전', '어젯밤'], ['와카바야시', '마사키', '간호부장'], ['5호실', '7호실', '8호실']],
        answer: ['어젯밤', '와카바야시', '7호실'], maxTries: 3, button: '와카바야시에게 답한다',
        prompt: '와카바야시: "이분이 언제부터 이 방에 계셨는지, 누가 이리로 모시라 했는지, 그리고 이분이 부르는 분이 어느 방에 있는지, 짐작이 가십니까?"<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
  ],
  hints: [
    '문가의 와카바야시가 한 말, 의자 위 일지, 바닥, 네 벽을 보세요.',
    '와카바야시는 "이 병원에"라고 했지 "이 방에"라고는 하지 않았습니다. 일지의 날짜 줄이 몇 줄이고 서로 며칠 떨어졌는지, 바닥 자국이 오래된 것인지 보세요. 두드린 자국은 어느 벽에만 있나요?',
    '일지 첫 줄의 날짜가 4월의 입원과 맞는지, 그다음 줄이 언제인지로 들어온 밤을 정하세요. 첫 줄 괄호 안이 지시한 사람입니다. 자국이 난 벽 너머가 복도의 문 줄에서 어느 방이었는지 떠올리세요.',
  ],
  solution: '어젯밤 · 와카바야시 · 7호실. 와카바야시는 4월 26일 뒤로 "이 병원에" 있었다고 했을 뿐이다. 일지 첫 줄 ‘19일 밤 입실’은 4월 27일 입원과 다르고, 바로 다음 줄이 ‘20일 아침’(오늘 아침)이며 바닥의 바퀴 자국도 새것이니 이 방에 든 것은 어젯밤이다. 괄호 안 ‘와카바야시 선생 지시’. 두드린 자국은 동쪽 벽에만 있고, 복도에서 6호실의 동쪽 이웃은 7호실이다.',
  fragment: {
    title: '출입 엄금',
    text: '와카바야시가 문을 조용히 닫는다. "가엾은 분입니다. 당신이 스스로 떠올리시기 전에는 뵈어도 소용이 없지요." 그는 본관 2층으로 앞장선다. 볕이 홍수처럼 드는 남향 복도 끝에 ‘출입 엄금…… 의학부장’ 종이를 붙인 다갈색 문이 있다.',
  },
});
