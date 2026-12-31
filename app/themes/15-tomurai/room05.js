// 〈장례 기관차〉 방 5: 네 번째 피해 농가의 豚舎(1934년 3월 5일 오후 4시 반) — 문·발자국·부스러기로 훔쳐 간 법을 맞힌다(선택 3칸).
// 근거: design/puzzles/15-tomurai.md 「방 5」, design/themes/15-tomurai.md 「방 5」, 원작 F. 검사: tools/puzzles/15-tomurai/room05.py
// 돼지 모델은 쓰지 않는다(수위): 옆 우리의 콧소리와 짚 바스락, 발굽 자국, 주인의 말로만.
G.registerRoom('15-tomurai', 5, {
  title: '돼지 축사',
  place: '넷째 피해 농가',
  intro: '해 지기 전, 삼나무 껍질 지붕의 돼지우리에서 숨이 턱 막히는 냄새가 난다. 오른쪽 우리가 비었고 낮은 울타리 문이 열린 채다.',
  view: 'top', outdoor: true,
  size: [10, 8], cut: 's',
  floor: '#3e3428', floorStyle: 'earth',
  mood: 'dusk',
  ambience: ['wind', 'train'],
  start: [5.2, 7.0],
  items: {
    crumbs: { name: '붉고 푸른 부스러기', icon: '🍘', look: '울타리 문 앞 진흙에서 주운 부스러기. 구운 과자에 붉고 푸른 물을 들였다. 쌀겨나 콩이 아니다.' },
  },
  props: [
    { id: 'sty', model: 'pigsty', at: [5.0, 2.5], rot: 0, opts: { open: true }, solid: false, name: '돼지우리',
      look: '삼나무 껍질 지붕의 우리 둘. 왼쪽에선 콧소리와 짚 바스락. 오른쪽 빈 우리의 낮은 여닫이 문이 밖으로 열렸다.',
      actions: [{ label: '여닫이 문을 살핀다', say: '빗장이 없다. 쇠고리 하나만 벗겨져 있을 뿐, 부서진 데도 비튼 자국도 없다. 울타리는 허리 높이도 안 되지만 60관 돼지를 안고 넘을 수는 없다.' }] },
    { id: 'trough1', model: 'pig-trough', at: [4.1, 1.9], rot: 0, name: '왼쪽 먹이통', look: '쌀겨 죽이 반쯤 남았다. 옆 우리의 돼지가 코를 박는 소리.' },
    { id: 'trough2', model: 'pig-trough', at: [5.9, 1.9], rot: 0, name: '빈 우리의 먹이통', look: '저녁에 준 쌀겨 죽이 그대로 말라붙었다. 그 밤 돼지는 이 먹이에 손도 대지 않고 나갔다.' },
    { id: 'prints', model: 'hoof-prints', at: [7.0, 4.6], rot: 0, name: '진흙의 자국',
      look: '문 앞에서 동쪽 들길로 발굽 자국과 구두 자국이 나란히 간다. 수레바퀴 자국도, 무언가를 끈 자국도 없다.' },
    { id: 'crumbp', model: 'poison-candy-scatter', at: [6.2, 4.1], rot: 0, take: 'crumbs', name: '문 앞의 부스러기', look: '진흙에 붉고 푸른 것이 흩어졌다.' },
    { model: 'mulberry-patch', at: [2.0, 6.5], rot: 0, deco: true },
    { model: 'mulberry-patch', at: [8.4, 6.5], rot: 0, deco: true },
    { id: 'farmer', model: 'common:person', at: [3.0, 4.6], rot: 90, solid: false,
      opts: { top: 'jacket', topColor: '#5a4a3a', bottom: 'pants', bottomColor: '#3a3028', hair: 'buzz', hairColor: '#2a241e', height: 1.78 },
      name: '농가 주인',
      look: '쉰 줄의 덩치 큰 농부. 겁먹은 듯 몇 번이나 고개를 숙이며 콧소리로 푸념한다.',
      actions: [
        { label: '어떤 돼지였느냐고 묻는다', say: '“요크셔 대백종 암퇘지, 60관입죠. 장정 넷으론 어림없어요.”' },
        { label: '밤에 문을 열면 어떻게 되느냐고 묻는다', say: '“자다가도 벌떡 일어나요. 과자 부스러기만 줘도 졸졸. 딴 세 집도 그랬답니다.”' },
      ],
      lock: {
        id: 'how', need: { observe: { at: 'sty', action: 0 }, seen: ['prints', 'crumbp'], say: '여닫이 문이 어떻게 열렸을까? 문 앞에 떨어진 것과 들길로 이어지는 자국도 살피자.' }, log: '문고리는 멀쩡하고 수레 자국도 없다. 고리만 벗기고 과자로 꾀어 제 발로 걷게 했다. 농부가 말한 버릇과도 맞는다.', type: 'choice', labels: ['문', '데려간 법', '꾄 것'],
        slotOptions: [['고리만 벗겼다', '빗장을 부쉈다', '울타리를 넘었다'], ['제 발로 걸렸다', '짊어졌다', '수레에 실었다'], ['과자', '쌀겨 죽', '콩']],
        answer: ['고리만 벗겼다', '제 발로 걸렸다', '과자'], maxTries: 3, button: '정리해 말한다',
        prompt: '무거운 돼지를 혼자 어떻게 데려갔을까? 우리 문을 연 방법과 발굽 자국이 말하는 이동 방식, 꾀는 데 쓴 것을 짚자.',
      } },
    { id: 'ando', model: 'common:person', at: [1.5, 3.4], rot: 90, solid: false,
      opts: { top: 'coat', topColor: '#24283a', bottom: 'pants', bottomColor: '#24283a', hat: 'kepi', hatColor: '#1e2230', height: 1.72 },
      name: '안도 순사', look: '안도가 수첩을 넣는다. "넷 다 진술이 같소. 개도 안 짖었다더군요."' },
  ],
  solution: '고리만 벗겼다 / 제 발로 걸렸다 / 과자. 빗장 없이 고리만 벗겨졌고, 발굽 자국과 구두 자국이 나란히(수레·끈 자국 없음), 먹이는 그대로이고 부스러기는 물들인 구운 과자다.',
  hints: [
    '돼지우리의 여닫이 문, 문 앞 진흙의 자국과 부스러기, 두 먹이통을 보고 주인에게 두 가지를 물어 보세요.',
    '문에는 부서진 데가 없고, 자국은 사람과 돼지가 나란히 걸었습니다. 빈 우리의 쌀겨 죽은 그대로 남았습니다. 60관을 누가 짊어질 수 있을까요.',
    '문은 부서졌는지 빗장이 풀렸는지, 진흙의 자국이 수레·끈 흔적인지 나란히 걸은 흔적인지 보세요. 빈 우리의 먹이통이 그대로인 점과 구두 자국 곁의 부스러기가 무엇인지를 이어 꾄 것을 정하세요.',
  ],
  fragment: {
    brief: '60관이나 되는 돼지 옆으로 구두 자국이 나란하다. 가타야마가 붉고 푸른 부스러기를 챙겼다. 다음 일요일 새벽을 기다리기로 했다.',
    title: '60관',
    text: '가타야마는 붉고 푸른 부스러기를 종이에 싸 넣는다. 토요일 밤 누군가 과자로 돼지를 꾀어 뽕밭 사이 들길을 걸려 커브까지 가서 상행선 한가운데 묶었다. 그는 H로 돌아와 닷새를 아무 일 없다는 듯 보낸다. 부하가 따지자 한마디 한다. “할 일이 없으니 어쩔 수 없지 않나.” 그 토요일 밤 3시, 가타야마는 요시오카를 깨워 대기시킨 자동차에 오른다. 3월 11일 일요일 새벽이다.',
  },
});
