// 〈D언덕의 헌책방〉 방 5: 板の間 二畳·流し場·裏口(9월 5일 밤) — 걸쇠 없는 腰高障子를 조금 열고 내다보아, 뒷문이 밖에서도 열리는지·문밖이 어디인지·발자국을 가릴 수 있는지 정한다(선택 3칸).
// 근거: design/puzzles/16-d-zaka.md 「방 5」, design/themes/16-d-zaka.md 「공간 5」, 원작 上(腰高障子は閉まっていた, 진창의 下駄 자국 판별 불가). 검사: tools/puzzles/16-d-zaka/room05.py
// 되돌아가기 자리(3장 ← 2장): 방 8의 懐中電燈(flashlight)을 들고 오면 문지방 안쪽 土間의 진흙(doro)이 보인다 → 방 8 결론.
G.registerRoom('16-d-zaka', 5, {
  title: '부엌과 뒷문',
  place: '헌책방 부엌',
  intro: '여닫이문 안은 다다미 두 장 넓이의 마루방과 좁은 개수대 자리, 전등이 없어 안방 불빛만 새어 든다. 맞은편 뒷문의 허리판 장지문은 닫혀 있다.',
  view: 'fp', stand: [1.2, 2.75], face: 'n',
  size: [1.82, 3.32], height: 2.3, cut: 's',
  floor: '#5f574b', floorStyle: 'earth', wall: '#8a7a62', skirting: 0x3e2e23,
  mood: 'night',
  ambience: ['insects'],
  lights: [
    { at: [1.365, 1.3, 3.1], color: '#ffd890', power: 0.5, range: 3 },
    { at: [1.0, 0.6, 0.4], color: '#fff4d0', power: 0.6, range: 1.6, if: 'has:flashlight' },
  ],
  start: [1.2, 2.75],
  items: {
    doro: { name: '진흙 부스러기', icon: '🟫', look: '문지방 안쪽 흙바닥에서 쓸어 담은 마른 진흙. 게다 굽 자국 두 줄이 안쪽을 향했다. 문밖 진창을 밟은 누군가가 이 문으로 들어왔다.' },
  },
  props: [
    { id: 'door', model: 'koshidaka-shoji', at: [1.365, 0], rot: 0, state: { open: 'peek' }, name: '허리판 장지문(뒷문)',
      look: '아랫도리를 판자로 막은 싸구려 미닫이 한 짝. 걸쇠도 버팀목 자리도 없어, 밖에서 손을 넣어도 스르르 열린다.',
      actions: [
        { label: '조금 열고 내다본다', if: '!peek', set: 'peek', say: '어둠 속 맞은편 셋집의 장지문. 서쪽엔 셋집 셋, 동쪽엔 둘 너머로 공동 변소 지붕이 보인다.<br><br>문 앞 진창에 게다 자국이 사방으로 수십 겹이다.' },
        { label: '닫는다', if: 'peek', unset: 'peek', say: '문을 도로 닫았다.' },
        { label: '손전등으로 문지방 안쪽을 비춘다', if: 'has:flashlight&!got_doro', give: 'doro',
          say: '둥근 불빛 속, 문지방 바로 안쪽 흙바닥에 마른 진흙 부스러기 두 무더기. 게다 굽 자국이 안쪽을 향했다. 아까는 캄캄해 보이지 않던 것이다.' },
      ],
      lock: {
        need: { observe: { at: 'door', action: 0, or: 'peek' }, say: '문 안쪽만 봐서는 맞은편이 어떤 곳인지 모른다. 문틈으로 밖을 내다보자.' },
        id: 'uraguchi', log: '마루방과 뒷문을 살폈다. 뒷문은 밖에서 열 수 있고 문밖은 뒷골목이며, 문밖 발자국은 겹쳐 누구 것인지 가릴 수 없다.', type: 'choice', labels: ['밖에서 열 수 있나', '문밖', '문밖 발자국'],
        slotOptions: [['있다', '없다'], ['뒷골목', '마당', '큰길'], ['가릴 수 있다', '가릴 수 없다']],
        answer: ['있다', '뒷골목', '가릴 수 없다'], maxTries: 3, button: '주임에게 알린다',
        prompt: '주임: "뒷문은 <b>밖에서도</b> 열리오? 문밖은 <b>어디</b>요? 발자국으로 <b>누구 것인지</b> 가릴 수 있겠소?"<br><small>칸을 누르면 보기가 바뀐다.</small>',
      } },
    { id: 'nagashi', model: 'nagashi', at: [0.3, 0.62], rot: 90, opts: { wet: true }, name: '개수대', look: '함석을 댄 나무 개수대. 수도꼭지에서 물방울이 똑똑 떨어진다.' },
    { id: 'hettsui', model: 'hettsui', at: [0.32, 1.2], rot: 90, name: '아궁이', look: '한 구멍짜리 흙 아궁이. 재가 식어 있다. 저녁밥을 지은 뒤 불을 껐다.' },
    { id: 'itanoma', model: 'itanoma', at: [0.91, 2.41], rot: 180, solid: false, name: '마루방', look: '닳은 송판 마루. 걸레질 자국 위로 먼지가 얇게 앉았다. 신 자국은 없다.' },
    { id: 'tana', model: 'shokki-dana', at: [0, 2.45], rot: 90, name: '그릇 선반', look: '포갠 밥공기와 간장 됫병. 하나도 흐트러지지 않았다.' },
    { id: 'hiraki', model: 'hiraki-do', at: [1.365, 3.32], rot: 180, opts: { open: true }, name: '여닫이문', look: '안방으로 통하는 문. 열어 둔 틈으로 불빛이 든다.' },
  ],
  solution: '있다, 뒷골목, 가릴 수 없다. 걸쇠도 버팀목 자리도 없어 밖에서 열린다. 맞은편이 뒷골목 셋집이니 문밖은 뒷골목이다. 게다 자국이 수십 겹 겹쳐 누구 것인지 가릴 수 없다.',
  hints: [
    '허리판 장지문을 살피고 "조금 열고 내다본다"를 해 보세요.',
    '걸쇠가 있는지, 맞은편에 무엇이 보이는지, 문 앞 진창의 자국이 어떤지 보세요.',
    '걸쇠나 버팀목 자리가 있는지로 밖에서 열릴지 정하고, 맞은편에 무엇이 보이는지로 문밖을 정하세요. 진창의 게다 자국이 몇 겹인지 보고 한 사람의 것을 가릴 수 있는지 판단하세요.',
  ],
  fragment: {
    title: '툇마루 쪽으로',
    text: '뒷문은 뒷골목으로 열리고, 걸쇠도 없다. 그렇다면 마당은. 아케치가 턱짓으로 안방 안쪽 오른편, 활짝 열린 툇마루를 가리킨다.',
  },
});
